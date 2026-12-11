#!/usr/bin/env python3
"""
Arma los shorts verticales desde lo que se decide a mano.

    python3 scripts/shorts_construir.py            # todos los videos/shorts/shNN/fuente.json
    python3 scripts/shorts_construir.py sh01 sh03  # solo esos

Entrada: `videos/shorts/shNN/fuente.json`. Las frases de voz son tomas YA GRABADAS de los episodios (ids del banco
`videos/shorts/banco_tomas.json`, como «ep2·s00·f2»); los tiempos de planos, beats, efectos y silencios se escriben como
referencias a la voz:

    "a"            comienzo de la frase del clip a          "a.fin"       su final
    "a:setenta"    la palabra «setenta» dentro del clip a   "a:de#2"      la segunda «de»
    "a.fin+0.4"    con desplazamiento en segundos           "fin"         el final del short    "0", "1.5"  segundos

Campos opcionales por clip: `recorte_desde` (segundo de la escena donde empieza el recorte, medido a mano: reemplaza la
corrección automática del inicio), `mas_cola` (segundos de más al final del recorte) y `ganancia_db` (la toma más fuerte o
más suave en el short).

Salida: `videos/shorts/shNN/short.json` (resuelto, en segundos; no se edita a mano) y `src/shorts/registro.ts`.
Los subtítulos salen de las palabras medidas de cada episodio (`voz_palabras.json`, whisper) alineadas con el texto del
guion; las cifras se quedan en dígitos («1822»), el resto toma la grafía del guion. Si un episodio no tiene palabras
medidas, se reparten por largo dentro de la frase (aviso).
"""
import difflib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

HIST = Path(__file__).resolve().parent.parent
SHORTS = HIST / "videos" / "shorts"
BANCO = json.loads((SHORTS / "banco_tomas.json").read_text())
PAD = 0.2           # aire de la toma antes y después de la frase (si la frase vecina deja lugar)
PALETA = {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"}
avisos: list[str] = []


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ]", "", s)


_palabras_cache: dict[str, dict] = {}


def palabras_de(video: str) -> dict | None:
    if video not in _palabras_cache:
        f = HIST / "videos" / video / "voz_palabras.json"
        propio = SHORTS / f"palabras_{video}.json"   # medidas para los shorts cuando el episodio no las tiene (whisper small)
        _palabras_cache[video] = json.loads(f.read_text()) if f.exists() else json.loads(propio.read_text()) if propio.exists() else None
    return _palabras_cache[video]


def duracion_mp3(ruta: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ruta)],
                       capture_output=True, text=True)
    return float(r.stdout.strip())


def lufs(ruta: Path, desde: float, dura: float) -> float:
    """Sonoridad integrada (LUFS) de un tramo de un archivo."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-ss", f"{desde}", "-t", f"{dura}", "-i", str(ruta), "-af", "ebur128", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = re.findall(r"I:\s*(-?[0-9.]+) LUFS", r.stderr)
    return float(m[-1]) if m else -30.0


# la voz va a −16 LUFS; la música queda a −26 en las pausas y 10 dB más abajo cuando habla (−36: 20 dB bajo la voz, §6)
MUSICA_PAUSA_LUFS = -26.0
MUSICA_DUCK_DB = -10.0


def vecinas(toma: str) -> tuple[float, float]:
    """Hasta dónde se puede abrir la toma sin meter la frase anterior o la siguiente de la misma escena."""
    b = BANCO[toma]
    misma = sorted((v for v in BANCO.values() if v["video"] == b["video"] and v["escena"] == b["escena"]), key=lambda v: v["desde"])
    i = next(k for k, v in enumerate(misma) if v["desde"] == b["desde"])
    antes = (b["desde"] - misma[i - 1]["hasta"]) / 2 if i > 0 else b["desde"]
    despues = (misma[i + 1]["desde"] - b["hasta"]) / 2 if i + 1 < len(misma) else PAD
    return max(0.0, min(PAD, antes - 0.02)), max(0.0, min(PAD, despues - 0.02))


def limites_medidos(toma: str) -> tuple[float, float] | None:
    """Dónde empieza y termina de verdad la frase según whisper (el banco puede estar corrido: en ep2·s06·f12 empezaba
    dentro de «Gibbs», la última palabra de la frase anterior). Devuelve (desde, hasta) en el tiempo de la escena."""
    b = BANCO[toma]
    medidas = palabras_de(b["video"])
    if not medidas or b["escena"] not in medidas:
        return None
    todas = medidas[b["escena"]]
    texto = [norm(w) for w in b["texto"].split()]
    ws = [w for w in todas if b["desde"] - 0.6 <= (w["d"] + w["h"]) / 2 <= b["hasta"] + 0.6]
    m = [norm(w["p"]) for w in ws]
    sm = difflib.SequenceMatcher(a=texto, b=m, autojunk=False)
    iguales = [blk for blk in sm.get_matching_blocks() if blk.size]
    if not iguales:
        return None
    w0 = ws[iguales[0].b]
    w1 = ws[iguales[-1].b + iguales[-1].size - 1]
    # solo se corrige si la primera o la última palabra del guion casan (si no, el banco manda)
    d = w0["d"] if iguales[0].a == 0 else b["desde"]
    h = w1["h"] if iguales[-1].a + iguales[-1].size == len(texto) else b["hasta"]
    antes = [w for w in todas if w["h"] <= d + 0.01 and w is not w0]
    despues = [w for w in todas if w["d"] >= h - 0.01 and w is not w1]
    tope_antes = max((w["h"] for w in antes), default=None)
    tope_despues = min((w["d"] for w in despues), default=None)
    return d, h, tope_antes, tope_despues


NUMEROS = set("""cero uno una un dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis
diecisiete dieciocho diecinueve veinte veinti veintiuno veintidos veintitres veinticuatro veinticinco veintiseis veintisiete
veintiocho veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento doscientos trescientos
cuatrocientos quinientos seiscientos setecientos ochocientos novecientos doscientas trescientas cuatrocientas quinientas
seiscientas setecientas ochocientas novecientas mil millon millones y coma por ciento""".split())


def palabras_clip(toma: str, sub: str | None) -> list[dict]:
    """Palabras de una frase, con tiempos relativos al comienzo de la frase."""
    b = BANCO[toma]
    texto = (sub or b["texto"]).split()
    medidas = palabras_de(b["video"])
    if sub or not medidas or b["escena"] not in medidas:
        if not sub:
            avisos.append(f"{toma}: sin palabras medidas; subtítulos repartidos por largo")
        largo = b["hasta"] - b["desde"]
        pesos = [len(norm(w)) + 1 for w in texto]
        tot = sum(pesos)
        out, acc = [], 0.0
        for w, p in zip(texto, pesos):
            d = acc / tot * largo
            acc += p
            out.append({"p": w, "d": d, "h": acc / tot * largo})
        return out
    # una palabra es de la frase si su centro cae dentro (con solapes, la primera de la frase vecina se colaba)
    ws = [w for w in medidas[b["escena"]] if b["desde"] - 0.05 <= (w["d"] + w["h"]) / 2 <= b["hasta"] + 0.05]
    a = [norm(w) for w in texto]
    m = [norm(w["p"]) for w in ws]
    out = []
    sm = difflib.SequenceMatcher(a=a, b=m, autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            for k in range(i2 - i1):
                w = ws[j1 + k]
                out.append({"p": texto[i1 + k], "d": w["d"] - b["desde"], "h": w["h"] - b["desde"]})
        elif op in ("replace", "insert") and j2 > j1:
            bloque = ws[j1:j2]
            if any(re.search(r"\d", w["p"]) for w in bloque):
                # cifra: whisper la escribe en dígitos y se queda así (más corta de leer que «mil ochocientos…»); las
                # demás palabras del bloque salen del guion (whisper oye mal los nombres: «Juancavelica»)
                cifras = [w for w in bloque if re.search(r"[\d%]", w["p"])]
                otras_w = [w for w in bloque if not re.search(r"[\d%]", w["p"])]
                otras_g = [texto[k] for k in range(i1, i2) if norm(texto[k]) not in NUMEROS]
                nuevas = [{"p": w["p"], "d": w["d"] - b["desde"], "h": w["h"] - b["desde"]} for w in cifras]
                if otras_g:
                    if len(otras_g) == len(otras_w):
                        nuevas += [{"p": g, "d": w["d"] - b["desde"], "h": w["h"] - b["desde"]} for g, w in zip(otras_g, otras_w)]
                    else:
                        base = otras_w or bloque
                        d0, h0 = base[0]["d"] - b["desde"], base[-1]["h"] - b["desde"]
                        n = len(otras_g)
                        nuevas += [{"p": g, "d": d0 + (h0 - d0) * k / n, "h": d0 + (h0 - d0) * (k + 1) / n} for k, g in enumerate(otras_g)]
                nuevas.sort(key=lambda x: x["d"])
                # la puntuación del guion que cierra el bloque se queda en la cifra («1758.»): corta el grupo y se lee
                punto = re.search(r"[.,;:?!»]+$", texto[i2 - 1])
                if nuevas and punto and not re.search(r"[.,;:?!»%]$", nuevas[-1]["p"]):
                    nuevas[-1]["p"] += punto.group(0)
                out.extend(nuevas)
            elif op == "replace":
                d0, h0 = bloque[0]["d"] - b["desde"], bloque[-1]["h"] - b["desde"]
                n = i2 - i1
                for k in range(n):
                    out.append({"p": texto[i1 + k], "d": d0 + (h0 - d0) * k / n, "h": d0 + (h0 - d0) * (k + 1) / n})
        elif op == "delete":
            # palabras del guion que whisper no oyó: se pegan a la anterior
            prev = out[-1]["h"] if out else 0.0
            for k in range(i2 - i1):
                out.append({"p": texto[i1 + k], "d": prev, "h": prev + 0.12})
                prev += 0.12
    return out


def construir(carpeta: Path) -> dict:
    f = json.loads((carpeta / "fuente.json").read_text())
    clips = {}
    t = float(f.get("inicio", 0.3))
    voz, subs = [], []
    for c in f["clips"]:
        toma = c["toma"]
        b = BANCO[toma]
        pa, pd = vecinas(toma)
        corrido = 0.0               # cuánto empieza después la frase real que lo que dice el banco
        lm = limites_medidos(toma)
        if "recorte_desde" in c:
            # recorte medido a mano (RMS de la toma): manda sobre la corrección automática
            pa = b["desde"] - float(c["recorte_desde"])
            corrido = max(0.0, -pa, (lm[0] - b["desde"]) if lm else 0.0)
        elif lm:
            d_real, h_real, tope_a, tope_d = lm
            # si el recorte mete una palabra de la frase vecina, se cierra justo después (o antes) de ella
            # solo una palabra vecina que entra claramente (≥ 0,15 s): los bordes de whisper bailan unas décimas
            if tope_a is not None and tope_a > b["desde"] - pa + 0.15:
                pa = b["desde"] - min(tope_a + 0.04, d_real - 0.03)
                corrido = max(0.0, d_real - b["desde"])
                avisos.append(f"{toma}: el banco empezaba dentro de la frase anterior; recorte desde {b['desde'] - pa:.2f}")
            # el final no se corrige: whisper alarga cada palabra hasta la siguiente, y cortaría la última sílaba
        en = t                      # comienzo del recorte en el short
        habla = en + pa             # comienzo de la frase
        pd += float(c.get("mas_cola", 0))
        largo = (b["hasta"] - b["desde"]) + pa + pd
        src = f"videos/{b['video']}/voz/{b['escena']}.mp3"
        voz.append({"src": src, "en": round(en, 3), "recorte_desde": round(b["desde"] - pa, 3),
                    "recorte_hasta": round(b["hasta"] + pd, 3), "id": c["id"],
                    **({"ganancia_db": float(c["ganancia_db"])} if "ganancia_db" in c else {})})
        ps = palabras_clip(toma, c.get("sub"))
        clips[c["id"]] = {"d": habla + corrido, "h": habla + (b["hasta"] - b["desde"]),
                          "palabras": [{**w, "d": w["d"] + habla, "h": w["h"] + habla} for w in ps]}
        subs.extend(clips[c["id"]]["palabras"] if not c.get("sin_subtitulo") else [])
        t = en + largo + float(c.get("pausa", 0.35))
    total = round(t - float(f["clips"][-1].get("pausa", 0.35)) + float(f.get("cola", 1.6)), 3)

    def ref(s) -> float:
        if isinstance(s, (int, float)):
            return float(s)
        s = str(s).strip()
        mo = re.match(r"^(.*?)([+-]\d+(?:\.\d+)?)?$", s)
        base, off = mo.group(1), float(mo.group(2) or 0)
        if base in ("", "inicio"):
            return off
        if base == "fin":
            return total + off
        if re.match(r"^\d+(\.\d+)?$", base):
            return float(base) + off
        if ":" in base:
            cid, pal = base.split(":", 1)
            n = 1
            if "#" in pal:
                pal, n = pal.split("#")[0], int(pal.split("#")[1])
            hits = [w for w in clips[cid]["palabras"] if norm(w["p"]).startswith(norm(pal))]
            if len(hits) < n:
                raise SystemExit(f"{carpeta.name}: no encuentro «{pal}» (#{n}) en el clip {cid}: "
                                 + " ".join(w["p"] for w in clips[cid]["palabras"]))
            return hits[n - 1]["d"] + off
        if base.endswith(".fin"):
            return clips[base[:-4]]["h"] + off
        return clips[base]["d"] + off

    planos = []
    for p in f["planos"]:
        d, h = ref(p["desde"]), ref(p.get("hasta", "fin"))
        beats = {k: round(ref(v) - d, 3) for k, v in p.get("beats", {}).items()}
        planos.append({"tipo": p["tipo"], "desde": round(d, 3), "hasta": round(h, 3), "entra": p.get("entra", "funde"),
                       **({"oculta_subtitulos": p["oculta_subtitulos"]} if "oculta_subtitulos" in p else {}),
                       **({"peso": p["peso"]} if "peso" in p else {}), "beats": beats, "props": p.get("props", {})})
    planos.sort(key=lambda p: p["desde"])
    for p in planos:
        # una cifra que cuenta desde un valor que no es ni 0 ni el final muestra un número que no existe (arbitraje C1)
        pr = p["props"]
        if p["tipo"] == "cifra" and "de" in pr and pr["de"] not in (0, pr.get("a")):
            avisos.append(f"{carpeta.name}: la cifra cuenta desde {pr['de']}, que no es 0 ni {pr.get('a')}: ese número no existe")
    # huecos sin plano y solapes largos: se avisan (un plano tapa al anterior desde que entra)
    cubierto = 0.0  # hasta dónde llega lo ya cubierto (un sello encima no deja hueco si el plano de abajo sigue)
    for p in planos:
        if p["desde"] - cubierto > 0.05:
            avisos.append(f"{carpeta.name}: hueco sin plano de {cubierto:.2f} a {p['desde']:.2f}")
        cubierto = max(cubierto, p["hasta"])
    for p in planos:
        p["hasta"] = min(p["hasta"], total)

    # subtítulos: grupos cortos que se leen de un golpe
    claves = [norm(k) for k in f.get("claves", [])]
    subs.sort(key=lambda w: w["d"])
    g, n_en_g, chars, prev = 0, 0, 0, None
    for w in subs:
        corta = prev is not None and (w["d"] - prev["h"] > 0.32 or n_en_g >= 4 or chars + len(w["p"]) > 22
                                      or re.search(r"[.,;:?!»]$", prev["p"]))
        if corta:
            g, n_en_g, chars = g + 1, 0, 0
        w["g"] = g
        n_en_g += 1
        chars += len(w["p"]) + 1
        nw = norm(w["p"])
        if re.search(r"\d", w["p"]) or any(k and (nw == k or (len(k) > 4 and nw.startswith(k))) for k in claves):
            w["clave"] = True
        w["d"], w["h"] = round(w["d"], 3), round(w["h"], 3)
        prev = w

    musica = []
    for m in f.get("musica", []):
        src = f"videos/{m['pista']}"
        ruta = HIST / "public" / src
        if not ruta.exists():
            raise SystemExit(f"{carpeta.name}: falta la pista {ruta}")
        en = ref(m.get("desde", 0))
        hasta = ref(m.get("hasta", "fin"))
        dispon = duracion_mp3(ruta) - float(m.get("recorte_desde", 0))
        if hasta - en > dispon:
            avisos.append(f"{carpeta.name}: la pista {m['pista']} se acaba {hasta - en - dispon:.1f} s antes del final")
        rd = float(m.get("recorte_desde", 0))
        # cama propia del short: el tramo recortado y llevado a −26 LUFS (en las pausas), en MP3 chico en git (§1.1·5)
        largo = min(hasta - en, dispon)
        destino = HIST / "public" / "videos" / "shorts" / carpeta.name / f"musica-{len(musica)}.mp3"
        destino.parent.mkdir(parents=True, exist_ok=True)
        medido = lufs(ruta, rd, largo)
        ganancia = MUSICA_PAUSA_LUFS - medido if m.get("nivel_db", "auto") == "auto" else float(m["nivel_db"])
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{rd}", "-t", f"{largo + 0.5}", "-i", str(ruta),
                        "-af", f"volume={ganancia:.2f}dB,alimiter=limit=0.89", "-ac", "2", "-ar", "44100", "-b:a", "160k", str(destino)],
                       check=True)
        musica.append({"src": f"videos/shorts/{carpeta.name}/{destino.name}", "en": round(en, 3), "hasta": round(hasta, 3),
                       "recorte_desde": 0.0, "nivel_db": 0.0, "duck_db": float(m.get("duck_db", MUSICA_DUCK_DB)),
                       "origen": m["pista"], "origen_desde": rd, "ganancia_db": round(ganancia, 1)})

    sfx = [{"nombre": s["nombre"], "en": round(ref(s["en"]), 3), "db": float(s.get("db", -8)),
            **({"dura": float(s["dura"])} if "dura" in s else {})} for s in f.get("sfx", [])]
    ambientes = [{"nombre": a["nombre"], "en": round(ref(a.get("desde", 0)), 3), "hasta": round(ref(a.get("hasta", "fin")), 3),
                  "db": float(a.get("db", -32)), "en_silencio": bool(a.get("en_silencio", True))} for a in f.get("ambientes", [])]
    silencios = [{"desde": round(ref(s["desde"]), 3), "hasta": round(ref(s["hasta"]), 3)} for s in f.get("silencios", [])]

    return {"id": f["id"], "titulo": f["titulo"], "serie": f.get("serie", "Historia de la corrupción"), "episodio": f["episodio"],
            "fps": 30, "ancho": 1080, "alto": 1920, "duracion_s": total, "paleta": {**PALETA, **f.get("paleta", {})},
            "voz": voz, "musica": musica, "sfx": sfx, "ambientes": ambientes, "silencios": silencios, "subtitulos": subs, "planos": planos}


def registro():
    hechos = sorted(p.parent.name for p in SHORTS.glob("sh*/short.json"))
    lineas = ["/** GENERADO por scripts/shorts_construir.py: los shorts resueltos. No se edita a mano. */",
              "import type { ShortData } from './tipos';"]
    ident = lambda s: re.sub(r"[^A-Za-z0-9]", "_", s)
    lineas += [f"import {ident(s)} from '../../videos/shorts/{s}/short.json';" for s in hechos]
    lineas += ["", "export const SHORTS: ShortData[] = [" + ", ".join(f"{ident(s)} as unknown as ShortData" for s in hechos) + "];", ""]
    (HIST / "src" / "shorts" / "registro.ts").write_text("\n".join(lineas))


def main():
    pedidos = sys.argv[1:]
    for c in sorted(SHORTS.glob("sh*/fuente.json")):
        if pedidos and c.parent.name not in pedidos:
            continue
        s = construir(c.parent)
        (c.parent / "short.json").write_text(json.dumps(s, ensure_ascii=False, indent=1))
        print(f"{s['id']}: {s['duracion_s']:.1f} s · {len(s['voz'])} frases · {len(s['planos'])} planos · {len(s['subtitulos'])} palabras")
    registro()
    for a in avisos:
        print("aviso:", a)


if __name__ == "__main__":
    main()
