"""Cuadros clave de un animatic de la escena `Riel`, por escena: después de cada toma de cámara, en cada acta y con cada mascota.
    python3 scripts/cuadros_clave.py 005-la-plata-y-el-mercurio [s03 s04 …] [--max 12]     → out/cuadros/<escena>.jpg (hoja de contactos)
"""
import json
import subprocess
import sys
from pathlib import Path

H = Path(__file__).resolve().parents[1]
video = sys.argv[1]
solo = [a for a in sys.argv[2:] if a.startswith("s")]
mx = int(sys.argv[sys.argv.index("--max") + 1]) if "--max" in sys.argv else 12
d = json.loads((H / "videos" / video / "escenas.json").read_text(encoding="utf-8"))
for e in d["escenas"]:
    if solo and e["id"] not in solo:
        continue
    p = e["props"]
    dur = e["duracion_s"] + sum(r["dura"] for r in e.get("voz_respiros", [])) + e["cola_s"]
    ts = [t["en"] + t["dura"] + 0.9 for t in p["tomas"]] + [(a["en"] + a["hasta"]) / 2 for a in p["actas"]] + [m["claves"][-1]["en"] + 0.6 for m in p["mascotas"]] + [s["en"] + 0.5 for s in p["sorpresas"]] + [dur - 0.5]
    ts = sorted(set(round(min(dur - 0.2, t), 1) for t in ts))
    while len(ts) > mx:       # quita el más cercano a su vecino
        i = min(range(1, len(ts)), key=lambda i: ts[i] - ts[i - 1])
        ts.pop(i)
    cuadros = [str(round(t * d["fps"])) for t in ts]
    subprocess.run(["node", "scripts/cuadros.mjs", f"v{video}-{e['id']}", "out/cuadros", "0.5", *cuadros], cwd=H, check=True, capture_output=True)
    fs = [f"out/cuadros/{e['id']}-{int(c):05d}.jpg" for c in cuadros]
    subprocess.run(["python3", "scripts/hoja_cuadros.py", f"out/cuadros/{e['id']}.jpg", *fs, "--col", "4", "--ancho", "480"], cwd=H, check=True)
    print(e["id"], " ".join(f"{t:.1f}" for t in ts))
