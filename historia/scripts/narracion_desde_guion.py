"""Arma videos/<video>/narracion.json desde un guion, con la voz, el modelo y los ajustes del Ep. 2 y el Ep. 3.

    python3 historia/scripts/narracion_desde_guion.py 004-el-lavado guion-v3.md
    python3 historia/scripts/narracion_desde_guion.py 004-el-lavado guion-v3.md --contar   → solo cuenta caracteres

Escrito el 11 de diciembre de 2026 para grabar el Ep. 4 (guion v3) y el Ep. 5 (guion v2) en ElevenLabs.
Junta los dos métodos ya usados, sin cambiar las reglas:

- **Voz, modelo y ajustes** del Ep. 2 (`002-saqueo-patriota/narracion.json`): «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`),
  `eleven_v4`, estabilidad 0,65 y similitud 0,8. El Ep. 3 usó el mismo motor con la copia del clon en Higgsfield.
- **Frases y pausas** como `narracion_construir.py` del Ep. 2 y del Ep. 3: `## ESC n` → sNN, la voz bajo `**VO:**`, una frase
  por oración o por marca; los comentarios HTML no se leen.
- **Etiquetas** como el guion v6 del Ep. 3 (toma B, «calmado y lento», elegida por Gerson el 4 de diciembre): cada párrafo
  abre con `[calm] [serious]`, el tono base, sin picos (LECCIONES n.º 2; lo fuerte se dice más bajo, `direccion-historia`
  §3); una `[PAUSA]` de 1 s o más se escribe `[pause]` en el texto. Los guiones del Ep. 4 y del Ep. 5 no traen etiquetas
  por párrafo: si un párrafo trae `<!-- {tono: … | etiquetas: […]} -->`, manda ese.
- **`[SILENCIO n s]`** en medio de una escena corta la toma ahí (los «cortes» del Ep. 2): `narracion.py` pone el silencio con
  el aire de la propia toma, de la medida exacta. Al final de una escena queda como la cola de la escena (montaje).
- Las pausas de 1 s o más quedan garantizadas con el aire de la toma (`respiro_minimo` 1,0, como el Ep. 2 y el Ep. 3).
"""
import json, re, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BASE = "[calm] [serious]"
CFG = {
    "voz": "sku3dGbfu1taqEDqvHsQ",
    "nombre": "Joder Jolines",
    "tipo": "clon de la voz de Gerson",
    "modelo": "eleven_v4",
    "voice_settings": {"stability": 0.65, "similarity_boost": 0.8},
    "respiro_minimo": 1.0,
}


def leer(video, archivo):
    t = (RAIZ / "videos" / video / archivo).read_text(encoding="utf-8")
    b = re.split(r"^## ESC (\d+) — (.+)$", t, flags=re.M)
    frases, cortes, colas = {}, {}, {}
    for i in range(1, len(b), 3):
        s = f"s{int(b[i]):02d}"
        v = re.search(r"\*\*VO:\*\*\n(.*?)(?:\n\n\*\*|\n---|\n## |\Z)", b[i + 2], re.S)
        if not v:
            continue
        fr = []
        parrafos = [p.strip() for p in v.group(1).split("\n\n") if p.strip()]
        for p in parrafos:
            et = re.search(r"etiquetas:\s*((?:\[[a-z ]+\]\s*)+)", p)
            et = " ".join(re.findall(r"\[[a-z ]+\]", et.group(1))) if et else BASE
            p = re.sub(r"<!--.*?-->", "", p, flags=re.S).strip()
            if not p:
                continue
            inicio = len(fr)
            trozos = re.split(r"\[(PAUSA|SILENCIO) ([\d,]+)\s?s[^\]]*\]", p)
            for k in range(0, len(trozos), 3):
                txt = trozos[k].strip()
                tipo = trozos[k + 1] if k + 1 < len(trozos) else None
                pausa = float(trozos[k + 2].replace(",", ".")) if k + 2 < len(trozos) else None
                sents = [x for x in re.split(r"(?<=[.?!»])\s+(?=[¿«A-ZÁÉÍÓÚÑ])", txt) if x] if txt else []
                if not sents:
                    if fr and pausa:
                        fr[-1][1] = pausa
                        if tipo == "SILENCIO":
                            fr[-1].append("silencio")
                    continue
                for n, x in enumerate(sents):
                    ultima = n == len(sents) - 1
                    pa = (pausa if pausa is not None else 0.8) if ultima else 0.35
                    fr.append([x.replace("*", ""), pa] + (["silencio"] if ultima and tipo == "SILENCIO" else []))
            fr[inicio][0] = f"{et} {fr[inicio][0]}"
        if not fr:
            continue
        colas[s] = fr[-1][1]
        cortes[s] = {str(j): f[1] for j, f in enumerate(fr[:-1]) if len(f) > 2}
        out = []
        for j, f in enumerate(fr):
            # [pause] dentro de la toma solo donde la toma sigue (no antes de un corte ni al final de la escena)
            dentro = j < len(fr) - 1 and str(j) not in cortes[s]
            out.append([f[0] + (" [pause]" if dentro and f[1] >= 1 else ""), f[1]])
        frases[s] = out
    return frases, {s: c for s, c in cortes.items() if c}, colas


def tomas(frases, cortes):
    """(escena, n.º de toma, texto) tal como los pedirá narracion.escena()."""
    out = []
    for s, fr in frases.items():
        ini = 0
        for n, fin in enumerate(sorted(int(k) for k in cortes.get(s, {})) + [len(fr) - 1]):
            out.append((s, n, " ".join(f[0] for f in fr[ini:fin + 1])))
            ini = fin + 1
    return out


def main(video, archivo, contar=False):
    frases, cortes, colas = leer(video, archivo)
    t = tomas(frases, cortes)
    total = sum(len(x) for _, _, x in t)
    limpio = sum(len(re.sub(r"\[[a-z ]+\]\s*", "", x)) for _, _, x in t)
    print(f"{video} ({archivo}): {len(frases)} escenas, {sum(len(f) for f in frases.values())} frases, {len(t)} tomas")
    for s, n, x in t:
        print(f"  {s} toma{n}: {len(x):5d} car.")
    print(f"  total: {total} caracteres enviados ({limpio} sin etiquetas) · cortes: {cortes}")
    if contar:
        return
    cfg = dict(CFG, nota=f"Generado por scripts/narracion_desde_guion.py desde {archivo}; no se edita a mano. Una toma por "
                         "escena (scripts/narracion.py, con faster-whisper: scripts/narracion_eleven.py); cada frase es "
                         "[texto con etiquetas, pausa después en segundos].",
               guion=archivo, cortes=cortes, colas=colas,
               nota_colas="Pausa del guion al final de cada escena: no va en la toma, se da en el montaje (cola).",
               frases=frases)
    (RAIZ / "videos" / video / "narracion.json").write_text(json.dumps(cfg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], "--contar" in sys.argv)
