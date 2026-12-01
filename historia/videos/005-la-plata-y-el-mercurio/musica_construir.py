"""Música continua del Ep. 1 (A1, 29 de noviembre de 2026): una pista por escena que cubre toda la escena.

    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py

Gerson notó huecos y cortes secos: tres escenas no tenían pista y otras pistas duraban menos que su escena. Cada pista
sale de la biblioteca del canal (REGLAS_SUNO, regla 16), se encadena con fundidos cruzados de 3 s si hace falta, y entra y
sale con fundido. Es provisional hasta que estén las pistas de Suno del Prólogo.
"""
import json
import subprocess
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PUB = AQUI.parent.parent / "public" / "videos"
T = json.loads((AQUI / "narracion_tiempos.json").read_text(encoding="utf-8"))
E = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
M1, M0, M3 = "001-el-hombre/musica/", "000-quiroz/musica/", "003-la-deuda-defraudada/musica/"
PLAN = {
    "s00": [M0 + "s04-mecanismo.mp3"],
    "s01": [M1 + "s03-epoca.mp3"],
    "s02": [M0 + "s03-generacion.mp3"],
    "s03": [M3 + "s04-animatic.mp3"],
    "s04": [M0 + "s07-objeciones.mp3"],
    "s05": [M3 + "s02-animatic.mp3"],
    "s06": [M3 + "s03-animatic.mp3"],
    "s07": [M0 + "s08-cuenta.mp3"],
    "s08": [M0 + "s06-pregunta.mp3", M0 + "s09-circulos.mp3"],
    "s09": [M1 + "s05-medir.mp3"],
    "s10": [M0 + "s10-serie.mp3"],
}


def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


for s, fuentes in PLAN.items():
    L = T[s]["duracion"] + (E[s].get("cola_s") or 0) + 1.0
    ins, total = [], 0.0
    while total < L:
        for f in fuentes:
            ins.append(PUB / f)
            total += dur(PUB / f) - 3
            if total >= L:
                break
    args = []
    for f in ins:
        args += ["-i", str(f)]
    # las pistas de la biblioteca traen silencios hechos para los cortes de la versión anterior (Braudel empezaba con 10 s
    # mudos; la de la cuenta, con un hueco de 4,5 s): se quitan antes de unir, para que no quede ningún vacío
    SIN_SILENCIO = "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.5:stop_threshold=-45dB"
    fc = "".join(f"[{i}]{SIN_SILENCIO}[s{i}];" for i in range(len(ins)))
    cadena = "[s0]"
    for i in range(1, len(ins)):
        fc += f"{cadena}[s{i}]acrossfade=d=3:c1=tri:c2=tri[x{i}];"
        cadena = f"[x{i}]"
    fc += f"{cadena}atrim=0:{L:.2f},afade=t=in:d=1.0,afade=t=out:st={L - 0.8:.2f}:d=0.8"
    out = PUB / "005-la-plata-y-el-mercurio" / "musica" / f"{s}-a1.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args, "-filter_complex", fc, "-b:a", "128k", str(out)], check=True)
    print(s, f"{L:.1f} s", out.name, f"{out.stat().st_size / 1e6:.1f} MB")
