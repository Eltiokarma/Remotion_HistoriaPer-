#!/usr/bin/env python3
"""
Arma un short de foja montado por TRAMOS MEDIDOS (S6 v3 en adelante) desde su `fuente.json`.

    python3 scripts/shorts_foja_tramos.py videos/shorts/ep1/S06/v3

A diferencia de `shorts_foja_construir.py` (tomas del banco abiertas hasta la frase vecina y aires insertados), aquí cada
toma trae su tramo medido del MP3 (`desde`/`hasta`, en s) y el cuadro del short donde cae su `desde` (`c`): es la tabla §2 del
guion, tal cual. No hay aires: los cuadros del guion son los del short.

- Voz: `src` del banco, `en_c` = `c`, recorte = tramo medido; `entra_c`/`sale_c` (fundidos en cuadros) si la toma los pide.
- Subtítulos: palabras de whisper (`voz_palabras.json`) dentro del tramo, llevadas al cuadro del short.
- Beats: cuadros del guion; con `palabra` («id:palabra») se compara con la palabra medida y se avisa si cae a más de ±15.
- Música: piezas explícitas (cuadro, recorte, bordes) y su curva de nivel; efectos y ambientes, tal cual.

Salida: `<carpeta>/<salida>` (p. ej. `s06_v3.json`). No se edita a mano.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import shorts_construir as sc  # noqa: E402

FPS = 30


def main(carpeta: Path) -> None:
    f = json.loads((carpeta / "fuente.json").read_text())
    avisos: list[str] = []
    total = f["duracion_c"]
    voz, subs, por_toma = [], [], {}
    for v in f["voz"]:
        b = sc.BANCO[v["toma"]]
        d, h = float(v["desde"]), float(v["hasta"])
        entrada = {"id": v["id"], "src": f"videos/{b['video']}/voz/{b['escena']}.mp3", "en_c": v["c"], "recorte_desde": d, "recorte_hasta": h}
        for k in ("entra_c", "sale_c", "ganancia_db"):
            if k in v:
                entrada[k] = v[k]
        voz.append(entrada)
        medidas = sc.palabras_de(b["video"])[b["escena"]]
        pals = [{"p": w["p"], "d": v["c"] + (max(w["d"], d) - d) * FPS, "h": v["c"] + (min(w["h"], h) - d) * FPS}
                for w in medidas if w["h"] > d + 0.12 and w["d"] < h - 0.05]
        por_toma[v["id"]] = pals
        subs.extend(pals)

    claves = [sc.norm(k) for k in f.get("claves", [])]
    subs.sort(key=lambda w: w["d"])
    g, n, chars, prev = 0, 0, 0, None
    for w in subs:
        if prev is not None and ((w["d"] - prev["h"]) / FPS > 0.32 or n >= 3 or chars + len(w["p"]) > 18 or re.search(r"[.,;:?!»]$", prev["p"])):
            g, n, chars = g + 1, 0, 0
        w["g"] = g
        n += 1
        chars += len(w["p"]) + 1
        nw = sc.norm(w["p"])
        if any(k and (nw == k or (len(k) > 4 and nw.startswith(k))) for k in claves):
            w["clave"] = True
        w["d"], w["h"] = round(w["d"], 2), round(w["h"], 2)
        prev = w

    beats, desvios = {}, {}
    for nombre, b in f["beats"].items():
        c = b["c"] if isinstance(b, dict) else b
        beats[nombre] = c
        if isinstance(b, dict) and "palabra" in b:
            tid, pal = b["palabra"].split(":")
            hits = [w for w in por_toma[tid] if sc.norm(w["p"]).startswith(sc.norm(pal))]
            if not hits:
                avisos.append(f"beat {nombre}: no encuentro «{pal}» en la toma {tid}")
                continue
            medido = min(hits, key=lambda w: abs(w["d"] - c))["d"]
            desvios[nombre] = round(medido - c, 1)
            if abs(medido - c) > 15:
                avisos.append(f"beat {nombre}: guion c {c}, palabra medida en c {medido:.0f} (> ±15)")

    m = f["musica"]
    musica = [{"src": p["src"], "en_c": p["en_c"], "hasta_c": p["hasta_c"], "recorte_desde": p["recorte_desde"], "ganancia_db": p.get("ganancia_db", 0),
               "entra_c": p["entra_c"], "sale_c": p["sale_c"], "origen": p.get("origen")} for p in m["piezas"]]
    ambientes = [{"nombre": a["nombre"], "duck_db": a.get("duck_db", -8), "puntos": a["puntos"], **({"suelta_c": a["suelta_c"]} if "suelta_c" in a else {})}
                 for a in f.get("ambientes", [])]
    sfx = [{"nombre": s["nombre"], "c": s["c"], "db": s["db"]} for s in f.get("sfx", [])]

    voz_s = sum(v["recorte_hasta"] - v["recorte_desde"] for v in voz)
    for a, b in zip(voz, voz[1:]):
        fin = a["en_c"] + (a["recorte_hasta"] - a["recorte_desde"]) * FPS
        if fin > b["en_c"]:
            avisos.append(f"la toma {a['id']} se pisa con la {b['id']} ({fin:.1f} > {b['en_c']})")
    fin = voz[-1]["en_c"] + (voz[-1]["recorte_hasta"] - voz[-1]["recorte_desde"]) * FPS
    if fin > total:
        avisos.append(f"la voz pasa del final ({fin:.1f} > {total})")
    out = {"id": f["id"], "titulo": f["titulo"], "folio": f["folio"], "fps": FPS, "ancho": 1080, "alto": 1920, "duracion_c": total,
           "master_db": f.get("master_db", 0), "riel": f["riel"], "voz": voz, "musica": musica, "nivel_musica": m["nivel"], "sfx": sfx,
           "ambientes": ambientes, "subtitulos": subs, "beats": beats, "textos": f["textos"],
           "_medidas": {"voz_s": round(voz_s, 2), "duracion_s": round(total / FPS, 3), "voz_pct": round(100 * voz_s / (total / FPS), 1),
                        "beats_palabra_desvio_c": desvios}}
    (carpeta / f["salida"]).write_text(json.dumps(out, ensure_ascii=False, indent=1))
    print(f"{f['id']}: {total} cuadros ({total / FPS:.2f} s) · voz {voz_s:.2f} s ({out['_medidas']['voz_pct']} %) · {len(subs)} palabras · {f['salida']}")
    peor = sorted(desvios.items(), key=lambda kv: -abs(kv[1]))[:6]
    print("beats más corridos respecto de la palabra (c):", peor)
    for a in avisos + sc.avisos:
        print("aviso:", a)


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve())
