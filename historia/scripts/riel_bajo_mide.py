"""Mide, toma por toma, qué pieza del corcho asoma bajo el riel de cuadro (NIVEL_EP1 A17, «Corcho bajo el riel»).

    python3 scripts/riel_bajo_mide.py 005-la-plata-y-el-mercurio [salida.json] [--top 15]

Corre el constructor del episodio (`videos/<carpeta>/animatic_construir.py`, que reescribe su escenas.json igual que siempre),
toma las cajas de las piezas con texto de cada escena y las compara con las tomas finales de escenas.json. Una toma cuenta si
está en el corcho con el riel de cuadro arriba (no dentro de una foto, ni con la cinta en cuadro). Una pieza asoma si su caja
cae en la franja de pantalla 0–BAJO_RIEL (`riel_motor._franja_riel`), la misma que penaliza el motor.

Total: segundos-pieza = lo que dura cada toma quieta × las piezas que asoman. Es una medida geométrica: no sabe si un acta a
pantalla completa tapa el corcho ni mira las etiquetas del propio riel. Lo que marca se revisa con cuadros
(`scripts/cuadros_episodio.mjs`). Se escribió en la ronda de la muestra v8 del Ep. 1 (2026-12-05): 309,0 → 228,0.
"""
import contextlib
import io
import json
import os
import runpy
import sys
from pathlib import Path

H = Path(__file__).resolve().parent.parent          # historia/
args = [a for a in sys.argv[1:] if not a.startswith("--")]
top = int(sys.argv[sys.argv.index("--top") + 1]) if "--top" in sys.argv else 15
if not args:
    sys.exit(__doc__)
carpeta = args[0]
salida = args[1] if len(args) > 1 and not args[1].isdigit() else None
video = H / "videos" / carpeta
sys.path.insert(0, str(H / "scripts"))
sys.path.insert(0, str(video))
os.chdir(H)

import riel_compone as C  # noqa: E402
import riel_motor as M  # noqa: E402

CAJAS = {}
_cierra = M.Esc.cierra


def cierra(self):
    d = {}
    for pid, (k, p, mods, _) in M.EP.piezas.items():
        if k <= self.k and p["tipo"] in C.CON_TEXTO:
            sale = None
            for km, kw in mods:
                if kw.get("sale") is not None:
                    sale = (km, kw["sale"])
            d[pid] = {"caja": C.caja_pieza(p, M.MARCO), "k": k, "en": p.get("en", -1), "sale": sale}
    CAJAS[self.s] = (self.k, d)
    return _cierra(self)


M.Esc.cierra = cierra
sys.argv = [str(video / "animatic_construir.py")]
with contextlib.redirect_stdout(io.StringIO()):
    runpy.run_path(str(video / "animatic_construir.py"), run_name="__main__")

E = json.loads((video / "escenas.json").read_text(encoding="utf-8"))
tomas, total, t_esc = [], 0.0, 0.0
for esc in E["escenas"]:
    dur = esc["duracion_s"] + sum(r["dura"] for r in esc.get("voz_respiros", [])) + esc.get("cola_s", 0)
    if esc["id"] in CAJAS:
        k, d = CAJAS[esc["id"]]
        ts = esc["props"].get("tomas", [])
        for i, t in enumerate(ts):
            e = t["escala"]
            if e > 1.6 or t["y"] <= 540 / e - C.CUADRO["cinta"] + 5:      # dentro de una foto, o con la cinta en cuadro
                continue
            t1 = t["en"] + t["dura"]
            quieta = max(0.0, (ts[i + 1]["en"] if i + 1 < len(ts) else dur) - t1)
            asoman = []
            for pid, v in d.items():
                if (v["k"] == k and v["en"] > t1 + 0.5) or (v["sale"] and (v["sale"][0] < k or v["sale"][1] < t1)):
                    continue
                if M._franja_riel(t, v["caja"], M.BAJO_RIEL) > 0:
                    asoman.append([pid, round((v["caja"][3] - (t["y"] - 540 / e)) * e)])     # hasta qué y de pantalla llega
            total += quieta * len(asoman)
            tomas.append({"s": esc["id"], "en": t["en"], "episodio_s": round(t_esc + t1, 1), "quieta": round(quieta, 2),
                          "x": t["x"], "y": t["y"], "escala": e, "asoman": asoman})
    t_esc += dur

print(f"segundos-pieza bajo el riel: {total:.1f}")
peores = sorted((t for t in tomas if t["asoman"]), key=lambda t: -t["quieta"] * len(t["asoman"]))[:top]
for t in peores:
    s = t["episodio_s"]
    print(f"  {t['s']} {int(s // 60)}:{s % 60:04.1f} · quieta {t['quieta']:.1f} s · escala {t['escala']} · "
          + ", ".join(f"{p} (hasta y = {y})" for p, y in t["asoman"]))
if salida:
    Path(salida).write_text(json.dumps({"segundos_pieza": round(total, 1), "tomas": tomas}, ensure_ascii=False, indent=1), encoding="utf-8")
