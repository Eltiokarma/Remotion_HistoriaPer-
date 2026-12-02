"""Música continua del Ep. 2 (A3, 2 de diciembre de 2026; igual que el A1 y el A2): una pista por escena que cubre toda la escena (modelo: el Ep. 1).

    python3 historia/videos/002-saqueo-patriota/musica_construir.py            → todas las escenas
    python3 historia/videos/002-saqueo-patriota/musica_construir.py s01 s09    → solo esas

Como en el Ep. 1 (LECCIONES_ANIMATIC, 21): ninguna escena sin pista y ninguna pista más corta que su escena. Cada pista
sale de la biblioteca del canal (REGLAS_SUNO, regla 16), se encadena con fundidos cruzados de 3 s si hace falta, y entra y
sale con fundido. A2: la escena dura la voz más sus respiros de montaje (`voz_respiros`), el segundo de corcho
antes de la voz (`voz_retraso_s`) y la cola. Es provisional hasta que lleguen las pistas de Suno del Ep. 2 (`musica/prompts-suno-ep1-a-ep4.md`, §4). Sin ambientes (LECCIONES, 20).
"""
import json
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PUB = AQUI.parent.parent / "public" / "videos"
T = json.loads((AQUI / "narracion_tiempos.json").read_text(encoding="utf-8"))
E = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
M1, M0, M3 = "001-el-hombre/musica/", "000-quiroz/musica/", "003-la-deuda-defraudada/musica/"
PLAN = {  # tensión al abrir, respiro en la exposición, pico en la ESC 7, cierre bajo (prompts de Suno del Ep. 2, tabla de uso)
    "s00": [M1 + "s00-gancho.mp3"],
    "s01": [M1 + "s03-pais-nuevo.mp3"],
    "s02": [M0 + "s03-generacion.mp3"],
    "s03": [M3 + "s04-animatic.mp3"],
    "s04": [M1 + "s04-tres-velocidades.mp3"],
    "s05": [M3 + "s02-animatic.mp3"],
    "s06": [M3 + "s03-animatic.mp3"],
    "s07": [M0 + "s08-cuenta.mp3"],
    "s08": [M1 + "s06-puente.mp3", M1 + "s06-la-deuda.mp3"],
    "s09": [M1 + "s05-medir.mp3"],
}


# El tema del canal suena solo al final (CLAUDE §1.3): entra con «Próximo episodio» (s09, frase 22) sobre la cola de 10 s.
TEMA = {"s09": {"pista": M1 + "s07-tema.mp3", "frase": 29, "antes": 1.5, "db": 2.0}}   # v5 con recortes (A3): «Próximo episodio» es la frase 29


def dur(f):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout)


for s, fuentes in PLAN.items():
    if sys.argv[1:] and s not in sys.argv[1:]:
        continue
    extra = (E[s].get("voz_retraso_s") or 0) + sum(r["dura"] for r in E[s].get("voz_respiros", []))
    L = T[s]["duracion"] + extra + (E[s].get("cola_s") or 0) + 1.0
    tema = TEMA.get(s)
    if tema:
        # la pista de la escena llega hasta donde termina el fundido al tema; el tema llena el resto
        t_tema = T[s]["frases"][tema["frase"]]["desde"] + extra - tema["antes"]   # s09 no tiene respiros: la toma ya trae sus pausas
        L_tema, L = L, t_tema + 3.0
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
    if not tema:
        fc += f"{cadena}atrim=0:{L:.2f},afade=t=in:d=1.0,afade=t=out:st={L - 0.8:.2f}:d=0.8"
    else:
        k = len(ins)
        args += ["-i", str(PUB / tema["pista"])]
        resto = L_tema - t_tema
        fc += (f"{cadena}atrim=0:{L:.2f},afade=t=in:d=1.0[base];"
               f"[{k}]silenceremove=start_periods=1:start_threshold=-45dB,volume={tema['db']}dB,atrim=0:{resto:.2f},"
               f"afade=t=out:st={resto - 2.5:.2f}:d=2.5[tema];[base][tema]acrossfade=d=3:c1=tri:c2=tri,alimiter=limit=0.95")
        L = L_tema
    out = PUB / "002-saqueo-patriota" / "musica" / f"{s}-a3.mp3"
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args, "-filter_complex", fc, "-b:a", "128k", str(out)], check=True)
    print(s, f"{L:.1f} s", out.name, f"{out.stat().st_size / 1e6:.1f} MB")
