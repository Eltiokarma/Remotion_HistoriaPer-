"""Arma fusion/narracion.json desde guion-fusion-v1.md (Ep. 3 fusionado, 15 escenas; 12 de diciembre de 2026).

    python3 historia/videos/003-la-deuda-defraudada/fusion/narracion_construir_fusion.py

Vive aparte de la versión vigente (v7) a pedido de Gerson: no lee ni escribe narracion.json, narracion_tiempos.json,
voz_palabras.json ni public/videos/003-la-deuda-defraudada/voz/ de la v7. Todo lo de la fusión está en esta carpeta
(`fusion/`) y su audio va a `public/videos/003-la-deuda-defraudada/voz-fusion/`; las tomas crudas, a
`voz-pruebas/fusion/tomas/` (fuera de git). Esas rutas van escritas en el propio narracion.json («rutas»), y
`scripts/narracion.py --config` las usa: ninguna toma nueva pisa ni hereda una vieja.

Formato (el de narracion.py, como el Ep. 1 y el Ep. 2): cada escena es una lista de frases [texto con etiquetas, pausa
después en s]. Una frase por oración o por marca `[PAUSA n s]` / `[SILENCIO n s]`. Sin marca: 0,35 s dentro del párrafo y
0,8 s al cerrarlo (los valores de los constructores del Ep. 2 y la v7). Las etiquetas del comentario
`<!-- {tono … | etiquetas: [calm] …} -->` que abre cada párrafo van delante de su primera frase (así está dirigido el
guion fusionado: un tono por párrafo). Una pausa de 1 s o más se escribe además `[pause]` al final de la frase
(«Formato para los scripts y para la voz» de guion-v7.md); la frase que cierra un tramo antes de un corte no lo lleva.
Los dos `[SILENCIO 2s]` (s04 y s14) son **cortes**: la toma se parte ahí y narracion.py une los tramos con 2,0 s del aire
de la propia toma, como el Ep. 1 (s07) y el Ep. 2 (s03).

Al texto de voz no llega nada más: se quitan los comentarios HTML (tono, NUEVA, FE PENDIENTE, respiros de montaje) y el
script se niega a escribir si queda algún corchete que no sea etiqueta, un `<!--`, un `-->`, un dígito o una marca de fe
(`[VERIFICAR]`, `[INF]`, `FE PENDIENTE`). Los `respiro de montaje +n s` no van a la voz: se guardan aparte en
«respiros_montaje» (por frase, como en el Ep. 2) para el constructor del animatic.
"""
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent          # videos/003-la-deuda-defraudada/fusion
EP = AQUI.parent
GUION = "guion-fusion-v1.md"
VIDEO = "003-la-deuda-defraudada"
PAUSA_FIN_PARRAFO, PAUSA_DENTRO = 0.8, 0.35
MARCA = re.compile(r"\[(PAUSA|SILENCIO) ([\d,\.]+)\s*s[^\]]*\]")
ETIQUETA = re.compile(r"\[[a-z ]+\]")
# Grafía solo para la toma (el guion no cambia). Probado el 2026-12-12 con la API y devuelto a texto con
# scribe_v1: «Hegan» se oye «Higgins»; «Jígan» se oye «Heegan», la pronunciación del apellido. `[pause]` dio 1,56 s.
GRAFIA_TOMA = {"Hegan": "Jígan"}
PAUSE_TAG = True     # `[pause]` en las pausas de 1 s o más (formato de la v7); en False, como el Ep. 1 y el Ep. 2


def bloques_vo(texto):
    """{sNN: (título, texto crudo del bloque VO)} desde `## ESC n — título` y `**VO:**`."""
    b = re.split(r"^## ESC (\d+) — (.+)$", texto, flags=re.M)
    out = {}
    for i in range(1, len(b), 3):
        v = re.search(r"\*\*VO:\*\*\n(.*?)(?:\n\n\*\*|\n---|\Z)", b[i + 2], re.S)
        if v:
            out[f"s{int(b[i]):02d}"] = (b[i + 1].strip(), v.group(1))
    return out


def escena(crudo):
    """Frases [texto, pausa], los índices de corte (silencios) y los respiros de montaje {índice: segundos}."""
    fr, cortes, respiros = [], {}, {}
    for p in [p.strip() for p in crudo.split("\n\n") if p.strip()]:
        et = re.search(r"etiquetas:\s*((?:\[[a-z ]+\]\s*)+)", p)
        et = " ".join(ETIQUETA.findall(et.group(1))) + " " if et else ""
        resp = sum(float(x.replace(",", ".")) for x in re.findall(r"respiro de montaje \+([\d,\.]+)\s*s", p))
        p = re.sub(r"<!--.*?-->", "", p, flags=re.S)
        p = re.sub(r"[ \t]*\n[ \t]*", " ", p).strip()
        if not p:
            continue
        inicio = len(fr)
        trozos = MARCA.split(p)          # texto, tipo, segundos, texto, tipo, segundos, …
        for k in range(0, len(trozos), 3):
            txt = trozos[k].strip()
            tipo = trozos[k + 1] if k + 1 < len(trozos) else None
            pausa = float(trozos[k + 2].replace(",", ".")) if k + 2 < len(trozos) else None
            if not txt:
                if fr and pausa is not None:
                    fr[-1][1] = pausa
                    if tipo == "SILENCIO":
                        cortes[len(fr) - 1] = pausa
                continue
            sents = [s for s in re.split(r"(?<=[.?!])\s+", txt) if s]
            for n, s in enumerate(sents):
                ultima = n == len(sents) - 1
                pa = (pausa if pausa is not None else PAUSA_FIN_PARRAFO) if ultima else PAUSA_DENTRO
                s = s.replace("*", "").strip()
                for a, b in GRAFIA_TOMA.items():
                    s = re.sub(rf"\b{a}\b", b, s)
                fr.append([s, pa])
                if ultima and tipo == "SILENCIO":
                    cortes[len(fr) - 1] = pausa
        if et and len(fr) > inicio:
            fr[inicio][0] = et + fr[inicio][0]
        if resp and len(fr) > inicio:
            respiros[len(fr) - 1] = resp
    for i, f in enumerate(fr):
        if PAUSE_TAG and f[1] >= 1 and i not in cortes and i != len(fr) - 1:
            f[0] += " [pause]"
    return fr, cortes, respiros


def limpio(t):
    return ETIQUETA.sub("", t).replace("  ", " ").strip()


def comprobar(frases):
    """Nada que no sea voz: ni comentarios, ni corchetes ajenos, ni marcas de fe, ni dígitos."""
    malos = []
    for s, fr in frases.items():
        for i, (t, _) in enumerate(fr):
            resto = re.sub(r"\[(calm|serious|slowly|thoughtful|warm|softly|pause)\]", "", t)
            for patron, que in [(r"<!--|-->", "comentario HTML"), (r"\[|\]", "corchete que no es etiqueta"),
                                (r"VERIFICAR|\bINF\b|FE PENDIENTE|NUEVA", "marca de fe o de autoría"),
                                (r"\d", "dígito"), (r"[|`{}]", "resto de tabla o de código")]:
                if re.search(patron, resto):
                    malos.append(f"{s} frase {i}: {que}: «{t[:80]}»")
    return malos


def main():
    guion = (EP / GUION).read_text(encoding="utf-8")
    frases, cortes, respiros, titulos = {}, {}, {}, {}
    for s, (titulo, crudo) in bloques_vo(guion).items():
        fr, co, re_ = escena(crudo)
        frases[s], titulos[s] = fr, titulo
        if co:
            cortes[s] = {str(i): v for i, v in co.items()}
        if re_:
            respiros[s] = {str(i): v for i, v in re_.items()}
    malos = comprobar(frases)
    if malos:
        raise SystemExit("texto de voz con restos:\n  " + "\n  ".join(malos))
    cfg = {
        "voz": "sku3dGbfu1taqEDqvHsQ",
        "nombre": "Joder Jolines",
        "tipo": "clon de la voz de Gerson",
        "modelo": "eleven_v4",
        "voice_settings": {"stability": 0.65, "similarity_boost": 0.8},
        "nota": f"Generado por fusion/narracion_construir_fusion.py desde {GUION}; no se edita a mano. Una toma por escena "
                "(scripts/narracion.py --config); cada frase es [texto con etiquetas de emoción, pausa después en segundos]. "
                "Ep. 3 fusionado (v7 + Ep. 4 v3), con eleven_v4 como el Ep. 1 y el Ep. 2. La versión vigente (v7) no se toca: "
                "esta configuración escribe solo en las rutas de «rutas».",
        "guion": GUION,
        "respiro_minimo": 1.0,
        "nota_respiro": "v4 encadena los párrafos (las pausas de 1 a 1,2 s salían de ~0,45 s): desde 1 s se garantizan con el "
                        "aire de la toma, para que cada párrafo tenga su corte al editar.",
        "cortes": cortes,
        "nota_cortes": "Los dos [SILENCIO 2s] del guion (s04 y s14): la toma se parte después de esa frase y los tramos se unen "
                       "con 2,0 s del aire de la propia toma.",
        "rutas": {
            "provisional": f"videos/{VIDEO}/fusion/voz_provisional_tiempos.json",
            "tomas": f"public/videos/{VIDEO}/voz-pruebas/fusion/tomas",
            "voz": f"public/videos/{VIDEO}/voz-fusion",
            "tiempos": f"videos/{VIDEO}/fusion/narracion_tiempos.json",
        },
        "nota_rutas": "Relativas a historia/. Separadas de la v7 (voz/, voz-pruebas/tomas/, voz-provisional/, "
                      "narracion_tiempos.json), que no se tocan.",
        "titulos": titulos,
        "nota_respiros_montaje": "Imagen sin voz que se agrega al cortar (comentarios «respiro de montaje +n s» del guion), "
                                 "en segundos después de la frase indicada. No van a la voz.",
        "respiros_montaje": respiros,
        "frases": frases,
    }
    (AQUI / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    pal = {s: sum(len(limpio(t).split()) for t, _ in fr) for s, fr in frases.items()}
    print(f"fusion/narracion.json: {len(frases)} escenas, {sum(len(f) for f in frases.values())} frases, "
          f"{sum(pal.values())} palabras")
    for s, fr in frases.items():
        car = len(" ".join(t for t, _ in fr))
        print(f"  {s} {titulos[s][:28]:28} {len(fr):3} frases {pal[s]:4} palabras {car:5} caracteres"
              + (f"  corte después de la frase {list(cortes[s])}" if s in cortes else ""))
    return 0


if __name__ == "__main__":
    sys.exit(main())
