"""Subtítulos en español (.srt) desde los tiempos reales de la voz, sin whisper.

    python3 -I historia/scripts/subtitulos.py 001-el-hombre                → escribe videos/<video>/subtitulos.es.srt
    python3 -I historia/scripts/subtitulos.py 001-el-hombre --comprobar    → solo revisa el .srt que ya está

De dónde sale cada cosa:
- El texto: videos/<video>/narracion_tiempos.json, que es lo que dijo la voz (narracion.py lo cotejó
  con la toma). Se escribe tal cual, con los números en letras como los dice la voz. Lo único que se
  toca es la grafía de los nombres de glosario.txt (tilde o mayúscula), y se avisa.
- Los tiempos: el inicio de cada escena es el que usa Remotion (src/direction/timing.ts): por escena,
  ceil((voz_retraso_s + duración del MP3 + cola_s) × fps) frames. La duración del MP3 se mide con
  ffprobe; si no hay MP3 ni ffprobe, se usa la de narracion_tiempos.json. Cada frase empieza en
  inicio de escena + voz_retraso_s + «desde».
- Dentro de una frase larga no hay tiempos por palabra: el corte se reparte por caracteres y, si
  ffmpeg encuentra un silencio cerca del corte (una coma dicha), se mueve a ese silencio.

Reglas de cada bloque: líneas de 42 caracteres o menos, 2 líneas como máximo, de 1 a 7 s, sin pisarse,
cortes de preferencia después de un signo o antes de una conjunción, y nunca dejando al final de una
línea un artículo o una preposición. Sale con código 1 si algo no cumple o si el texto del .srt no
coincide con la narración. Solo usa la biblioteca estándar (ffprobe y ffmpeg, si están).
"""
import json
import math
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MAX_LINEA = 42
MAX_LINEAS = 2
MIN_S, MAX_S = 1.0, 7.0
CPS = 17            # caracteres por segundo que el canal da para leer (CLAUDE.md §5)
HUECO = 0.04        # aire mínimo entre dos bloques
COLA_S = 0.8        # src/direction/voz.ts

# palabras que no cierran una línea ni un bloque (no se separan de lo que sigue)
DEBILES = set("""
el la los las lo un una unos unas al del de a en con por para sin sobre entre hasta desde hacia
y e o u ni que se su sus mi tu le les me te nos no ya muy más tan cada como cuando donde si pero
este esta estos estas ese esa esos esas aquel otro otra otros otras mil dos tres cuatro cinco seis
siete ocho nueve diez cien doscientos trescientos cuatrocientos quinientos seiscientos setecientos
ochocientos novecientos
""".split())
# delante de estas palabras se corta bien (empieza un miembro nuevo)
CONJ = set("y e o u pero sino porque aunque que cuando donde como para mientras si ni pues".split())


def sin_tildes(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def medir_mp3(archivo):
    if not archivo.exists() or not shutil.which("ffprobe"):
        return None
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(archivo)],
                             capture_output=True, text=True, check=True).stdout
        return float(out.strip())
    except (subprocess.CalledProcessError, ValueError):
        return None


def silencios(archivo):
    """Silencios de la toma (inicio, fin) en segundos, con ffmpeg silencedetect."""
    if not archivo.exists() or not shutil.which("ffmpeg"):
        return []
    r = subprocess.run(["ffmpeg", "-v", "info", "-nostats", "-i", str(archivo), "-af", "silencedetect=noise=-38dB:d=0.12",
                        "-f", "null", "-"], capture_output=True, text=True)
    ini = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    fin = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    return list(zip(ini, fin))


# —— glosario: la grafía de los nombres
def cargar_glosario(carpeta):
    f = carpeta / "glosario.txt"
    if not f.exists():
        return []
    return [l.strip() for l in f.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]


def aplicar_glosario(texto, glosario, avisos, donde):
    for termino in glosario:
        patron = re.compile(r"(?<!\w)" + r"\s+".join(re.escape(sin_tildes(p)) for p in termino.split()) + r"(?!\w)", re.I)
        base = sin_tildes(texto)   # misma longitud que texto (las tildes se combinan en NFC)
        if len(base) != len(texto):
            continue
        for m in reversed(list(patron.finditer(base))):
            dicho = texto[m.start():m.end()]
            if dicho == termino:
                continue
            # una mayúscula de inicio de oración no es un error; una tilde o un nombre en minúscula, sí
            if dicho.lower() == termino.lower() and (not termino[0].isupper() or dicho[0].isupper()):
                continue
            avisos.append(f"{donde}: «{dicho}» → «{termino}» (glosario.txt)")
            texto = texto[:m.start()] + termino + texto[m.end():]
    return texto


# —— cortes
def envolver(palabras, con_costo=False):
    """Reparte un bloque en 1 o 2 líneas de MAX_LINEA o menos. None si no cabe."""
    t = " ".join(palabras)
    if len(t) <= MAX_LINEA:
        return (0, [t]) if con_costo else [t]
    mejor = None
    for i in range(1, len(palabras)):
        a, b = " ".join(palabras[:i]), " ".join(palabras[i:])
        if len(a) > MAX_LINEA or len(b) > MAX_LINEA:
            continue
        ultima = palabras[i - 1]
        costo = abs(len(a) - len(b))
        if ultima.lower().strip("«»\"") in DEBILES | CONJ:
            costo += 60
        if re.search(r"[,;:.?!»]$", ultima):
            costo -= 12
        elif palabras[i].lower().strip("«¿¡") in CONJ:
            costo -= 6
        if mejor is None or costo < mejor[0]:
            mejor = (costo, [a, b])
    if not mejor:
        return None
    return mejor if con_costo else mejor[1]


def costo_corte(palabras, i):
    """Costo de terminar un bloque después de palabras[i-1]."""
    ultima, siguiente = palabras[i - 1], palabras[i]
    if re.search(r"[.?!…]»?$", ultima):
        return 0
    if re.search(r"[,;:]»?$", ultima):
        return 1
    c = 10
    if siguiente.lower().strip("«¿¡") in CONJ:
        c = 5
    if ultima.lower().strip("«»\"") in DEBILES:
        c += 30
    return c


def peso(t):
    """Peso de lectura de un trozo: sus letras y un poco de aire por cada signo de pausa."""
    return len(t.replace(" ", "")) + 4 * len(re.findall(r"[,;:]", t))


def partir_frase(texto, dur):
    """Trozos de la frase (listas de palabras) por programación dinámica: pocos bloques, cortes en pausas."""
    palabras = texto.split()
    n = len(palabras)
    total = peso(texto) or 1
    INF = float("inf")
    mejor = [INF] * (n + 1)
    desde = [0] * (n + 1)
    mejor[0] = 0
    for j in range(1, n + 1):
        for i in range(j):
            if mejor[i] == INF:
                continue
            trozo = palabras[i:j]
            env = envolver(trozo, con_costo=True)
            if env is None:
                continue
            t = " ".join(trozo)
            est = dur * peso(t) / total
            if est > MAX_S - 0.3 and j - i > 1:
                continue
            c = mejor[i] + 20 + max(0, env[0]) / 4 + (costo_corte(palabras, j) if j < n else 0)
            if est < 1.3 and n > 1:
                c += 40         # bloque muy corto: no alcanza a leerse; mejor juntarlo con el vecino
            elif len(t) / est > 20:
                c += 10         # se lee demasiado rápido
            if c < mejor[j]:
                mejor[j], desde[j] = c, i
    if mejor[n] == INF:
        raise SystemExit(f"no se pudo partir la frase «{texto}»")
    cortes, j = [], n
    while j > 0:
        cortes.append((desde[j], j))
        j = desde[j]
    return [palabras[a:b] for a, b in reversed(cortes)]


# —— armado
def bloques_del_video(video):
    carpeta = RAIZ / "videos" / video
    voz = RAIZ / "public" / "videos" / video / "voz"
    esc = json.loads((carpeta / "escenas.json").read_text(encoding="utf-8"))
    tiempos = json.loads((carpeta / "narracion_tiempos.json").read_text(encoding="utf-8"))
    glosario = cargar_glosario(carpeta)
    fps = esc["fps"]
    avisos, bloques, narrado = [], [], []
    inicio_frames = 0
    for e in esc["escenas"]:
        sid = e["id"]
        retraso = e.get("voz_retraso_s", 0) or 0
        cola = e.get("cola_s", COLA_S)
        mp3 = voz / f"{sid}.mp3"
        d = medir_mp3(mp3)
        if d is None:
            d = tiempos[sid]["duracion"] if sid in tiempos else e["duracion_s"]
            avisos.append(f"{sid}: sin MP3 medible; uso la duración de narracion_tiempos.json")
        t0 = inicio_frames / fps + retraso
        # respiros de montaje dentro de la toma (voz_respiros): lo que viene después de cada uno se corre su duración
        respiros = sorted((r["en"], r["dura"]) for r in e.get("voz_respiros", []) or [])
        corre = lambda x: x + sum(d for en, d in respiros if en <= x)  # noqa: E731
        sil = silencios(mp3)
        for k, f in enumerate(tiempos.get(sid, {}).get("frases", [])):
            texto = aplicar_glosario(f["texto"], glosario, avisos, f"{sid} frase {k + 1}")
            narrado.append(texto)
            a, b = f["desde"], f["hasta"]
            trozos = partir_frase(texto, b - a)
            total = sum(peso(" ".join(t)) for t in trozos)
            acum, limites = 0, [a]
            for i, t in enumerate(trozos[:-1]):
                acum += peso(" ".join(t))
                est = a + (b - a) * acum / total
                corte = est
                # si el trozo termina en un signo y hay un silencio dicho cerca del corte estimado, el
                # corte va a ese silencio, siempre que los dos bloques vecinos sigan siendo legibles
                if re.search(r"[,;:.?!]»?$", t[-1]):
                    sig = a + (b - a) * (acum + peso(" ".join(trozos[i + 1]))) / total
                    for _, medio in sorted((abs((s0 + s1) / 2 - est), (s0 + s1) / 2) for s0, s1 in sil
                                           if a < s0 and s1 < b and abs((s0 + s1) / 2 - est) < 0.6):
                        izq, der = medio - limites[-1], sig - medio
                        if izq >= MIN_S and der >= MIN_S and len(" ".join(t)) / izq <= 22 \
                                and len(" ".join(trozos[i + 1])) / der <= 22:
                            corte = medio
                            break
                limites.append(corte)
            limites.append(b)
            for t, x, y in zip(trozos, limites, limites[1:]):
                bloques.append({"desde": t0 + corre(x), "hasta": t0 + corre(y), "lineas": envolver(t), "escena": sid})
        inicio_frames += math.ceil((retraso + d + sum(dd for _, dd in respiros) + cola) * fps)
    fin_video = inicio_frames / fps
    # tiempo para leer: se alarga el final hacia el silencio siguiente (sin pisar al vecino ni pasar de 7 s)
    for i, bl in enumerate(bloques):
        sig = bloques[i + 1]["desde"] - HUECO if i + 1 < len(bloques) else fin_video
        chars = sum(len(l) for l in bl["lineas"])
        quiere = max(MIN_S, chars / CPS, bl["hasta"] - bl["desde"])
        bl["hasta"] = min(bl["desde"] + quiere, bl["desde"] + MAX_S, max(sig, bl["hasta"]))
        # el corte entre dos bloques de una misma frase no deja hueco
    for i, bl in enumerate(bloques[:-1]):
        if bloques[i + 1]["desde"] < bl["hasta"]:
            bl["hasta"] = bloques[i + 1]["desde"]
    # si quedó por debajo de 1 s, se adelanta el inicio hacia el silencio anterior
    for i, bl in enumerate(bloques):
        if bl["hasta"] - bl["desde"] < MIN_S:
            antes = bloques[i - 1]["hasta"] + HUECO if i else 0
            bl["desde"] = max(antes, bl["hasta"] - MIN_S)
    return bloques, narrado, avisos, fin_video


def ts(s):
    ms = int(round(s * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def escribir_srt(bloques, archivo):
    partes = []
    for n, bl in enumerate(bloques, 1):
        partes.append(f"{n}\n{ts(bl['desde'])} --> {ts(bl['hasta'])}\n" + "\n".join(bl["lineas"]) + "\n")
    archivo.write_text("\n".join(partes), encoding="utf-8")


def leer_srt(archivo):
    def seg(x):
        h, m, r = x.split(":")
        s, ms = r.split(",")
        return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000
    out = []
    for bloque in re.split(r"\n\s*\n", archivo.read_text(encoding="utf-8").strip()):
        filas = bloque.splitlines()
        a, b = filas[1].split(" --> ")
        out.append({"desde": seg(a), "hasta": seg(b), "lineas": filas[2:]})
    return out


def comprobar(bloques, narrado):
    errores = []
    for n, bl in enumerate(bloques, 1):
        dur = bl["hasta"] - bl["desde"]
        if len(bl["lineas"]) > MAX_LINEAS:
            errores.append(f"bloque {n}: {len(bl['lineas'])} líneas")
        for l in bl["lineas"]:
            if len(l) > MAX_LINEA:
                errores.append(f"bloque {n}: línea de {len(l)} caracteres «{l}»")
        if dur < MIN_S - 0.0005 or dur > MAX_S + 0.0005:
            errores.append(f"bloque {n}: dura {dur:.2f} s «{' '.join(bl['lineas'])}»")
        if n > 1 and bl["desde"] < bloques[n - 2]["hasta"] - 0.0005:
            errores.append(f"bloque {n}: pisa al anterior")
    srt = " ".join(" ".join(bl["lineas"]) for bl in bloques).split()
    voz = " ".join(narrado).split()
    if srt != voz:
        i = next((k for k, (x, y) in enumerate(zip(srt, voz)) if x != y), min(len(srt), len(voz)))
        errores.append(f"el texto no coincide con la narración desde la palabra {i + 1}: srt «{' '.join(srt[i:i + 8])}» / voz «{' '.join(voz[i:i + 8])}»")
    return errores, len(voz)


def main(argv):
    pedidos = [a for a in argv if not a.startswith("--")]
    if len(pedidos) != 1:
        raise SystemExit(__doc__)
    video = pedidos[0]
    destino = RAIZ / "videos" / video / "subtitulos.es.srt"
    bloques, narrado, avisos, fin = bloques_del_video(video)
    if "--comprobar" in argv:
        bloques = leer_srt(destino)
    else:
        escribir_srt(bloques, destino)
        bloques = leer_srt(destino)   # se comprueba lo que quedó escrito, no lo que estaba en memoria
    errores, palabras = comprobar(bloques, narrado)
    durs = [b["hasta"] - b["desde"] for b in bloques]
    cps = max(sum(len(l) for l in b["lineas"]) / (b["hasta"] - b["desde"]) for b in bloques)
    print(f"{destino.relative_to(RAIZ.parent)}: {len(bloques)} bloques, {palabras} palabras · "
          f"de {min(durs):.2f} a {max(durs):.2f} s · línea más larga {max(len(l) for b in bloques for l in b['lineas'])} · "
          f"hasta {cps:.1f} c/s · último bloque termina en {ts(bloques[-1]['hasta'])} (video {ts(fin)})")
    for a in avisos:
        print(f"  ! {a}")
    for e in errores:
        print(f"  ✗ {e}")
    if not errores:
        print("  ✓ el texto coincide con la narración y cada bloque cumple las reglas")
    print("  Los cortes dentro de una frase son estimados (no hay tiempos por palabra): revisar a mano contra el render (CLAUDE.md §10).")
    return 1 if errores else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
