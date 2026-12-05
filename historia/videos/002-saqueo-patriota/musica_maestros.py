"""Maestros WAV de las pistas de la biblioteca que vienen de los Suno Pro del Prólogo (5-dic-2026).

    python3 historia/videos/002-saqueo-patriota/musica_maestros.py

Gerson pasó los WAV de `V01_mus-*` (carpeta de Drive, `historia/musica/suno/drive/`, fuera de git). Los MP3 de `public/videos/001-el-hombre/musica/`
son recortes de ellos. Aquí se DEMUESTRA cuál es cuál, no se supone:

- Se busca el desfase por correlación cruzada de la forma de onda (ffmpeg → 44,1 kHz mono) entre el MP3 y cada WAV. `lag` es tal que
  `segundo del WAV = segundo del MP3 + lag`; el WAV puede ser más largo que el MP3 (cola) o el MP3 llevar silencio delante (lag < 0).
- Pista simple (un WAV): se da por demostrada si la correlación normalizada, medida en ventanas de 3 s a lo largo de todo el MP3, pasa de 0,95
  en casi todas (un fundido de salida del MP3 puede bajarla en la última). `ganancia` = MP3 / WAV (el MP3 salió a otro nivel).
- Pista compuesta («tres velocidades», y el montaje de s04 del Prólogo): el MP3 es la SUMA de varias capas WAV (E01, E02, E03), cada una
  con su desfase y encendida o apagada por tramos. Se ajusta, por mínimos cuadrados en ventanas de 0,25 s, cuánto de cada capa hay en cada instante
  (`gate`: la ganancia MP3/WAV de cada capa, 0 = apagada) y se mide el residuo de la reconstrucción contra el MP3 (el códec MP3 deja un piso de ≈ −30 dB).
  Se da por demostrada si el residuo es ≤ −24 dB en casi todas las ventanas con música.

Salida: `musica_maestros.json`, que lee `musica_construir.py`. Lo que no está aquí no tiene maestro demostrado y sigue con su MP3.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.signal import fftconvolve

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
DRIVE = HIST / "musica" / "suno" / "drive"
MP3S = HIST / "public" / "videos" / "001-el-hombre" / "musica"
SR = 44100
HOP = 0.125     # s entre muestras del gate
VENT = 0.25     # s de la ventana de mínimos cuadrados

# pista del constructor → (MP3, capas [(WAV sin extensión, desfase aproximado, ventana [a, b] s del MP3 donde esa capa suena casi sola o domina)])
# Los desfases aproximados salen de la búsqueda gruesa (correlación de 8 kHz, ventanas de 3 s); aquí solo se afinan.
SPEC = {
    "tajadas": ("s00-tajadas.mp3", [("V01_mus01_ver03", -0.29, (2, 30))], False),
    "pais": ("s03-pais-nuevo.mp3", [("V01_mus03_ver01_5", 6.05, (2, 36))], False),
    "ladeuda": ("s06-la-deuda.mp3", [("V01_mus-G_ver01_3", -1.87, (3, 28))], False),
    "hombre": ("s02-el-hombre.mp3", [("V01_mus02_ver02", 8.57, (1, 22))], False),
    "tres": ("s04-tres-velocidades.mp3", [("V01_mus-E01_ver01_2", -10.42, (12, 18)), ("V01_mus-E02_ver01_2", -17.80, (21, 23)),
                                          ("V01_mus-E03_ver01_5", -24.17, (34, 37.5))], True),
    "p6s04": ("s04-p6.mp3", [("V01_mus-E01_ver01_2", 1.50, (0, 5.5)), ("V01_mus-E02_ver01_2", -5.89, (8.5, 10.5)),
                             ("V01_mus-E03_ver01_5", -12.26, (21, 26.5))], True),
}


def lee(p, sr=SR):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)


def afina(x, y, a, b, l0, ancho=0.08):
    """Desfase fino y correlación normalizada de y[a:b] contra x (wav_t = mp3_t + lag), buscando en l0 ± ancho s."""
    seg = y[int(a * SR):int(b * SR)]
    c = int((a + l0) * SR)
    lo, hi = max(0, c - int(ancho * SR)), min(len(x), c + len(seg) + int(ancho * SR))
    ref = x[lo:hi]
    cc = fftconvolve(ref, seg[::-1], mode="valid")
    e = np.sqrt(fftconvolve(ref ** 2, np.ones(len(seg)), mode="valid") * (seg ** 2).sum()) + 1e-12
    r = cc / e
    i = int(np.argmax(r))
    return (lo + i) / SR - a, float(r[i]), float(cc[i] / (seg ** 2).sum())


def desplazada(x, lag, n):
    idx = np.arange(n) + int(round(lag * SR))
    v = np.zeros(n)
    ok = (idx >= 0) & (idx < len(x))
    v[ok] = x[idx[ok]]
    return v


def ventanas_simple(x, y, lag, w=3.0):
    """Correlación normalizada (Pearson, sin media) por ventanas de 3 s del MP3 contra el WAV desplazado."""
    out = []
    X = desplazada(x, lag, len(y))
    for a in np.arange(0, len(y) / SR - w + 1e-9, w):
        s = slice(int(a * SR), int((a + w) * SR))
        if (y[s] ** 2).mean() < 1e-7 or (X[s] ** 2).mean() < 1e-9:
            out.append((round(float(a), 1), None))
            continue
        out.append((round(float(a), 1), round(float((X[s] * y[s]).sum() / np.sqrt((X[s] ** 2).sum() * (y[s] ** 2).sum())), 4)))
    return out


def analiza(nombre):
    mp3, capas, compuesta = SPEC[nombre]
    y = lee(MP3S / mp3)
    cap = []
    X = []
    for wav, l0, (a, b) in capas:
        x = lee(DRIVE / f"{wav}.wav")
        lag, r, g = afina(x, y, a, b, l0)
        cap.append({"wav": wav, "lag_s": round(lag, 5), "r_ventana_de_ajuste": round(r, 4), "ventana_de_ajuste_s": [a, b], "dur_wav_s": round(len(x) / SR, 2)})
        X.append(desplazada(x, lag, len(y)))
    X = np.array(X)
    res = {"pista": nombre, "mp3": mp3, "dur_mp3_s": round(len(y) / SR, 3), "capas": cap, "compuesta": compuesta}
    if not compuesta:
        W = ventanas_simple(lee(DRIVE / f"{capas[0][0]}.wav"), y, cap[0]["lag_s"])
        val = [r for _, r in W if r is not None]
        res["ventanas_3s"] = W
        res["r_min"], res["r_mediana"] = round(min(val), 4), round(float(np.median(val)), 4)
        res["ventanas_sobre_0_95"] = f"{sum(r > 0.95 for r in val)}/{len(val)}"
        # ganancia MP3/WAV por ventana (la mediana): el MP3 salió a otro nivel que el WAV
        gs = []
        for a in np.arange(1, len(y) / SR - 4, 3.0):
            s = slice(int(a * SR), int((a + 3) * SR))
            if (X[0][s] ** 2).sum() > 0:
                gs.append(float((X[0][s] * y[s]).sum() / (X[0][s] ** 2).sum()))
        cap[0]["ganancia_mp3_sobre_wav"] = round(float(np.median(gs)), 4)
        res["demostrada"] = bool(sum(r > 0.95 for r in val) >= len(val) - 1)
        return res
    # compuesta: mínimos cuadrados por ventanas, ganancias nominales y gate
    w = int(VENT * SR)
    h = int(HOP * SR)
    t0s = list(range(0, len(y) - w, h))
    G = np.zeros((len(t0s), len(capas)))
    E = []
    for i, a in enumerate(t0s):
        A = X[:, a:a + w].T
        b = y[a:a + w]
        if (b ** 2).mean() < 1e-7:
            G[i] = 0
            E.append(None)
            continue
        act = [k for k in range(len(capas)) if (A[:, k] ** 2).mean() > 1e-9]
        g = np.zeros(len(capas))
        if act:
            g[act] = np.linalg.lstsq(A[:, act], b, rcond=None)[0]
        G[i] = g
    # ganancia de cada capa en cada ventana (mediana de 3 ventanas contra los saltos de la estimación); lo que queda bajo 0,05 es capa apagada
    from scipy.ndimage import median_filter
    gate = median_filter(np.clip(G, 0, 2.0), size=(3, 1), mode="nearest")
    gate[gate < 0.05] = 0
    nominal = [round(float(np.median(gate[:, k][gate[:, k] > 0])), 4) if (gate[:, k] > 0).any() else 0.0 for k in range(len(capas))]
    # reconstrucción en el eje de tiempo del MP3
    centros = np.array([(a + w / 2) / SR for a in t0s])
    t = np.arange(len(y)) / SR
    M = np.zeros(len(y))
    for k in range(len(capas)):
        M += np.interp(t, centros, gate[:, k]) * X[k]
    # residuo por ventanas de 0,5 s sobre las partes con música
    r_db = []
    for a in np.arange(int(10 * SR) if nombre == "tres" else 0, len(y) - SR // 2, SR // 2):
        a = int(a)
        b = y[a:a + SR // 2]
        if (b ** 2).mean() < 1e-6 or (M[a:a + SR // 2] ** 2).mean() < 1e-8:
            continue
        r_db.append(10 * np.log10(((b - M[a:a + SR // 2]) ** 2).sum() / (b ** 2).sum()))
    res["residuo_db_mediana"] = round(float(np.median(r_db)), 1)
    res["residuo_db_peor"] = round(float(np.max(r_db)), 1)
    res["ventanas_bajo_-24_db"] = f"{sum(v <= -24 for v in r_db)}/{len(r_db)}"
    res["r_global"] = round(float((M * y).sum() / np.sqrt((M ** 2).sum() * (y ** 2).sum())), 4)
    res["demostrada"] = bool(np.median(r_db) <= -24 and sum(v <= -24 for v in r_db) >= 0.85 * len(r_db))
    for k, c in enumerate(cap):
        c["ganancia_mediana_mp3_sobre_wav"] = nominal[k]
    res["gate"] = {"hop_s": HOP, "centro0_s": round(centros[0], 4), "capas": [[round(float(v), 3) for v in gate[:, k]] for k in range(len(capas))]}
    return res


if __name__ == "__main__":
    out = {}
    for n in SPEC:
        r = analiza(n)
        out[n] = r
        print(f"{n:8s} {r['mp3']:26s} demostrada={r['demostrada']}  " + "  ".join(f"{c['wav']} lag {c['lag_s']:+.4f} s" for c in r["capas"]) +
              (f"  r_mediana={r['r_mediana']} r_min={r['r_min']} ({r['ventanas_sobre_0_95']} ventanas de 3 s > 0,95)  ganancia {r['capas'][0]['ganancia_mp3_sobre_wav']}" if not r["compuesta"]
               else f"  residuo mediana {r['residuo_db_mediana']} dB, peor {r['residuo_db_peor']} dB ({r['ventanas_bajo_-24_db']} ventanas ≤ −24 dB), r={r['r_global']}"))
    (AQUI / "musica_maestros.json").write_text(json.dumps(out, ensure_ascii=False) + "\n", encoding="utf-8")
