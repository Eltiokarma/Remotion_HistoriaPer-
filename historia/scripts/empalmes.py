"""Detecta saltos de cámara en un animatic del expediente (escena `Riel`), en los datos y en el MP4 (DIRECCION_EXPEDIENTE §22.6).

    python3 scripts/empalmes.py videos/<ep>/escenas.json [out/<ep>.mp4] [--json salida.json]

1. **Empalmes entre escenas**: la cámara en el último cuadro de sNN contra la del primero de sNN+1 (posición, escala, y la deriva:
   punto de fuga y giro). Es salto si el cuadro se corre más de 6 px de pantalla, la escala cambia más de 1 %, el giro más de
   0,15° o la fuga más de 12 px.
2. **Dentro de la escena**: tomas de 3 cuadros o menos (un corte: tiene que ser una transición declarada del catálogo, §17.5) y
   tomas que otra interrumpe antes de 0,6 s (un tirón: la cámara corre a un sitio y se va).
3. **En el MP4** (si se da): la diferencia media entre el cuadro anterior y el posterior a cada empalme, comparada con la de los
   cuadros vecinos (un corte de cámara se ve como un pico).
Es una copia en Python de `camara3D` (src/components/expediente/Camara3D.tsx) y de la deriva de `Riel/Escena.tsx`.
"""
import json
import math
import subprocess
import sys

PESO = {"solemne": (0.65, 0, 0.35, 1), "pesado": (0.7, 0, 0.2, 1), "natural": (0.33, 0, 0.2, 1), "ligero": (0.2, 0.6, 0.3, 1), "tenso": (0.8, 0, 0.9, 0.4)}


def bezier(u, p):
    x1, y1, x2, y2 = p
    a, b = 0.0, 1.0
    for _ in range(30):
        m = (a + b) / 2
        x = 3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3
        a, b = (m, b) if x < u else (a, m)
    m = (a + b) / 2
    return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3


def tramo(t, desde, dura, peso="natural"):
    u = (t - desde) / dura
    return 0.0 if u <= 0 else 1.0 if u >= 1 else bezier(u, PESO[peso])


def camara(t, p):
    c = {"x": 960, "y": 540, "escala": 1, "fugaX": 0, "fugaY": 0, "giroY": 0, "giroX": 0, **p["inicio"]}
    for m in p.get("tomas", []):
        k = tramo(t, m["en"], m["dura"], m.get("peso", "pesado"))      # (la anticipación de un viaje, < 1,2 % del recorrido, no se copia)
        if k == 0:
            continue
        for q in ("x", "y"):
            if q in m:
                c[q] += (m[q] - c[q]) * k
        if "escala" in m:
            c["escala"] = math.exp(math.log(c["escala"]) + (math.log(m["escala"]) - math.log(c["escala"])) * k)
    for m in p.get("tomas", []):
        if m.get("viaje"):
            k = tramo(t, m["en"], m["dura"] * 0.3, "natural") * (1 - tramo(t, m["en"] + m["dura"] * 0.55, m["dura"] * 0.45, "pesado"))
            c["giroY"] += m["viaje"] * k; c["fugaX"] += m["viaje"] * 24 * k; c["giroX"] += 2 * k
    d = max(0.0, min(1.0, (2.4 - c["escala"]) / 0.9)) * p.get("deriva", 1)
    td = t + p.get("derivaFase", 0)
    c["fugaX"] += d * 130 * math.sin(2 * math.pi * td / 17); c["fugaY"] += d * 70 * math.sin(2 * math.pi * td / 11 + 1)
    c["giroY"] += d * 1.5 * math.sin(2 * math.pi * td / 23 + 2); c["giroX"] += d * 0.8 * math.sin(2 * math.pi * td / 19 + 0.5)
    return c


def cuadros_de(e):
    return math.ceil(round((e["duracion_s"] + sum(r["dura"] for r in e.get("voz_respiros", [])) + e["cola_s"]) * 30, 3))


def analizar(video, mp4=None):
    esc = [e for e in video["escenas"]]
    fps = video["fps"]
    out = {"empalmes": [], "cortes": [], "tirones": []}
    f0 = 0
    for i, e in enumerate(esc):
        n = cuadros_de(e)
        p = e["props"]
        if e["componente"] == "Riel":
            ts = sorted(p.get("tomas", []), key=lambda t: t["en"])
            for a, b in zip(ts, ts[1:] + [None]):
                if a["dura"] * fps <= 3.01:
                    out["cortes"].append({"escena": e["id"], "en": a["en"], "cuadros": round(a["dura"] * fps), "motivo": a.get("motivo", "(sin motivo)")})
                elif b and b["en"] - a["en"] < 0.6 and ("x" in a or "escala" in a) and not a.get("viaje"):
                    out["tirones"].append({"escena": e["id"], "en": a["en"], "dura_s": round(b["en"] - a["en"], 2), "motivo": a.get("motivo", "")})
            if i + 1 < len(esc) and esc[i + 1]["componente"] == "Riel":
                c0, c1 = camara((n - 1) / fps, p), camara(0, esc[i + 1]["props"])
                e_ = c0["escala"]
                r = {"corte": f"{e['id']}→{esc[i + 1]['id']}", "cuadro": f0 + n, "t": round((f0 + n) / fps, 2), "dx_px": round((c1["x"] - c0["x"]) * e_, 1), "dy_px": round((c1["y"] - c0["y"]) * e_, 1),
                     "escala": round(c1["escala"] / e_, 4), "giroY": round(c1["giroY"] - c0["giroY"], 2), "giroX": round(c1["giroX"] - c0["giroX"], 2),
                     "fugaX": round(c1["fugaX"] - c0["fugaX"], 1), "fugaY": round(c1["fugaY"] - c0["fugaY"], 1)}
                r["salto"] = abs(r["dx_px"]) > 6 or abs(r["dy_px"]) > 6 or abs(r["escala"] - 1) > 0.01 or abs(r["giroY"]) > 0.15 or abs(r["giroX"]) > 0.15 or abs(r["fugaX"]) > 12 or abs(r["fugaY"]) > 12
                out["empalmes"].append(r)
        f0 += n
    if mp4:
        for r in out["empalmes"]:
            f = r["cuadro"]
            raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{(f - 4) / fps:.4f}", "-i", mp4, "-frames:v", "8", "-vf", "scale=160:90,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
            fr = [raw[k * 14400:(k + 1) * 14400] for k in range(len(raw) // 14400)]
            dif = [sum(abs(a - b) for a, b in zip(x, y)) / 14400 for x, y in zip(fr, fr[1:])]
            if len(dif) >= 7:
                vec = sorted(dif[:3] + dif[4:])
                r["mp4_dif_corte"], r["mp4_dif_vecinos"] = round(dif[3], 2), round(vec[len(vec) // 2], 2)
    return out


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    sal = sys.argv[sys.argv.index("--json") + 1] if "--json" in sys.argv else None
    if sal:
        args.remove(sal)
    r = analizar(json.load(open(args[0], encoding="utf-8")), args[1] if len(args) > 1 else None)
    for x in r["empalmes"]:
        print(("SALTO " if x["salto"] else "ok    ") + f"{x['corte']} · {x['t']} s · corre ({x['dx_px']}, {x['dy_px']}) px · escala × {x['escala']} · giro ({x['giroY']}°, {x['giroX']}°) · fuga ({x['fugaX']}, {x['fugaY']}) px"
              + (f" · MP4: {x['mp4_dif_corte']} en el corte, {x['mp4_dif_vecinos']} en los vecinos" if "mp4_dif_corte" in x else ""))
    for x in r["cortes"]:
        print(f"corte  {x['escena']} · {x['en']} s · {x['cuadros']} cuadros · {x['motivo'][:90]}")
    for x in r["tirones"]:
        print(f"TIRÓN  {x['escena']} · {x['en']} s · interrumpida a los {x['dura_s']} s · {x['motivo'][:80]}")
    print(f"{sum(x['salto'] for x in r['empalmes'])} saltos en {len(r['empalmes'])} empalmes; {len(r['cortes'])} cortes declarados; {len(r['tirones'])} tirones")
    if sal:
        json.dump(r, open(sal, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
