"""Música continua del Prólogo (P6, 29 de noviembre de 2026): una pista por escena que cubre toda la escena.

    python3 historia/videos/001-el-hombre/musica_construir.py

Gerson notó huecos y cortes secos: tres escenas no tenían pista y otras pistas duraban menos que su escena. Cada pista
sale de la biblioteca del canal (REGLAS_SUNO, regla 16), se encadena con fundidos cruzados de 3 s si hace falta, y entra y
sale con fundido. Es provisional hasta que estén las pistas de Suno del Prólogo.
"""
import json
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PUB = AQUI.parent.parent / "public" / "videos"
T = json.loads((AQUI / "narracion_tiempos.json").read_text(encoding="utf-8"))
E = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
M1, M0 = "001-el-hombre/musica/", "000-quiroz/musica/"
PLAN = {
    "s00": [M1 + "s00-tajadas.mp3"],
    "s01": [M0 + "s02-nadador.mp3"],
    "s02": [M1 + "s02-el-hombre.mp3", M1 + "s02-nadador.mp3"],
    "s03": [M1 + "s03-pais-nuevo.mp3"],
    "s04": [M1 + "s04-tres-velocidades.mp3", M1 + "s04-capas.mp3"],
    "s05": [M1 + "s06-la-deuda.mp3", M1 + "s06-puente.mp3"],
    "s06": [M1 + "s05-aprender-a-medir.mp3"],
    # auditoría del Prólogo (2026-12-08, arbitraje cambio 4): las pistas del video 000 traían quena (s07, s08) y bombo (s09), que
    # son del tema del canal y suenan solo al final (§1.3, Mu9). Se reemplazan por recortes del propio Prólogo sin quena ni
    # percusión (prompts en musicalizacion.md). Provisional: la elección final se hace de oído ([Gerson] 3 del arbitraje).
    "s07": [M1 + "s00-tajadas.mp3", M1 + "s06-la-deuda.mp3"],  # la cuenta: vuelve el pulso frío del gancho (re frigio)
    "s08": [M1 + "s04-tres-velocidades.mp3"],  # la serie de tramos: las capas que entran de a una
    "s09": [M1 + "s06-puente.mp3"],  # Huancavelica: el puente quieto en re menor, hacia el tema en la menor
}


def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


# con argumentos, solo esas escenas (P7: `musica_construir.py s04`, al alargar la cola de Braudel)
SOLO = set(sys.argv[1:]) or set(PLAN)
# las pistas de la biblioteca traen silencios hechos para los cortes de la versión anterior (Braudel empezaba con 10 s
# mudos; la de la cuenta, con un hueco de 4,5 s): se quitan antes de unir, para que no quede ningún vacío
SIN_SILENCIO = "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.5:stop_threshold=-45dB"


def construir(s, ins, L, out):
    args = []
    for f in ins:
        args += ["-i", str(f)]
    fc = "".join(f"[{i}]{SIN_SILENCIO}[s{i}];" for i in range(len(ins)))
    cadena = "[s0]"
    for i in range(1, len(ins)):
        fc += f"{cadena}[s{i}]acrossfade=d=3:c1=tri:c2=tri[x{i}];"
        cadena = f"[x{i}]"
    # s00 abre el video: el pulso frío tiene que estar con la primera cifra, no subir durante un segundo (arbitraje cambio 25)
    fin_ = 0.2 if s == "s00" else 1.0
    fc += f"{cadena}atrim=0:{L:.2f},afade=t=in:d={fin_},afade=t=out:st={L - 0.8:.2f}:d=0.8"
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args, "-filter_complex", fc, "-b:a", "128k", str(out)], check=True)
    return dur(out)


for s, fuentes in PLAN.items():
    if s not in SOLO:
        continue
    L = T[s]["duracion"] + (E[s].get("cola_s") or 0) + 1.0
    out = PUB / "001-el-hombre" / "musica" / f"{s}-p6.mp3"
    # se suman pistas hasta cubrir la escena; silenceremove acorta cada una, así que se mide el resultado y, si no alcanza,
    # se agrega otra (auditoría del Prólogo, 2026-12-08: s08 salía de 41,6 s para una escena de 48,6 s)
    n = 0
    while True:
        ins, total = [], 0.0
        while total < L or len(ins) < n:
            ins.append(PUB / fuentes[len(ins) % len(fuentes)])
            total += dur(ins[-1]) - 3
        largo = construir(s, ins, L, out)
        if largo >= L - 0.1:
            break
        n = len(ins) + 1
    print(s, f"{L:.1f} s", f"{largo:.1f} s", out.name, f"{out.stat().st_size / 1e6:.1f} MB")
