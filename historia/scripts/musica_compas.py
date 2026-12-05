"""Compases de una pista y empalmes que caen en compás (biblioteca común de música, 5 de diciembre de 2026).

Lo usa el montaje de música de cada video (primero: `videos/005-la-plata-y-el-mercurio/musica_construir.py`, música v3). Resuelve dos cosas
que un fundido cruzado de tiempo fijo no resuelve:

- **Dónde cae el pulso.** `rejilla()` detecta los pulsos de una pista (librosa), estima el compás (3 o 4 pulsos) y su primer tiempo por la
  energía grave de cada pulso. Todo es **inferido** de la señal: el tempo de Suno viene a veces doblado, y la fase del compás es la más
  probable, no una certeza. Se guarda en `historia/musica/rejillas.json` para no recalcular.
- **Dónde empalmar.** `mejor_cruce()` busca, en una ventana, el instante en que el pulso (o el compás) de la pista que sale y el de la
  que entra quedan más cerca el uno del otro; `salto_de_bucle()` busca el par (salida, regreso) de una misma pista tal que el salto sea un
  número entero de compases, para que un bucle no cambie de fase.

Las funciones trabajan en segundos de pista; el llamador pasa el desfase `k` de cada pista (segundo de pista = segundo del episodio + k).
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np

SR_A = 22050
HOP = 256


def _lee(ruta: Path) -> np.ndarray:
    import subprocess
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ruta), "-ac", "1", "-ar", str(SR_A), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


def rejilla(clave: str, ruta: Path, bpm_hint: float, cache: Path) -> dict:
    """{beats: [s], compas: 3|4, fase: 0..compas-1, bpm, contraste, bares: [s]} de una pista; con caché por `clave`."""
    datos = json.loads(cache.read_text(encoding="utf-8")) if cache.exists() else {}
    if clave in datos:
        return datos[clave]
    import librosa
    from scipy.signal import butter, sosfilt
    y = _lee(ruta)
    oenv = librosa.onset.onset_strength(y=y, sr=SR_A, hop_length=HOP)
    _, fr = librosa.beat.beat_track(onset_envelope=oenv, sr=SR_A, hop_length=HOP, start_bpm=bpm_hint, tightness=300)
    beats = librosa.frames_to_time(fr, sr=SR_A, hop_length=HOP)
    grave = sosfilt(butter(4, 200, "lowpass", fs=SR_A, output="sos"), y)
    og = librosa.onset.onset_strength(y=grave, sr=SR_A, hop_length=HOP)
    fuerza = np.array([og[min(len(og) - 1, f)] for f in fr])
    mejor = None
    for m in (4, 3):
        for p in range(m):
            sel = fuerza[p::m]
            otros = np.concatenate([fuerza[q::m] for q in range(m) if q != p])
            c = (sel.mean() - otros.mean()) / (fuerza.std() + 1e-9)
            c *= 1.0 if m == 4 else 0.9          # sin otra evidencia, el 4 gana al 3
            if mejor is None or c > mejor[0]:
                mejor = (c, m, p)
    c, m, p = mejor
    ibi = np.diff(beats)
    d = {"beats": [round(float(b), 3) for b in beats], "compas": m, "fase": p, "bpm": round(60 / float(np.median(ibi)), 1),
         "contraste": round(float(c), 2), "bares": [round(float(b), 3) for b in beats[p::m]]}
    datos[clave] = d
    cache.write_text(json.dumps(datos, ensure_ascii=False) + "\n", encoding="utf-8")
    return d


def _dist(ts: np.ndarray, grid: np.ndarray) -> np.ndarray:
    i = np.searchsorted(grid, ts)
    a = np.abs(ts - grid[np.clip(i - 1, 0, len(grid) - 1)])
    b = np.abs(ts - grid[np.clip(i, 0, len(grid) - 1)])
    return np.minimum(a, b)


def mejor_cruce(sale: dict, k_sale: float, entra: dict, k_entra: float, lo: float, hi: float, paso: float = 0.02) -> tuple[float, float]:
    """Instante x (s del episodio) en [lo, hi] donde empieza el fundido: el compás de la pista que sale y el compás de la que entra quedan
    lo más juntos posible. Devuelve (x, desfase_residual_s), donde el residual es la suma de la distancia de x al pulso de cada pista."""
    xs = np.arange(lo, hi + 1e-9, paso)
    ga = np.array(sale["bares"]) - k_sale
    gb = np.array(entra["bares"]) - k_entra
    # pulso con peso menor que compás: si el compás no cae, el pulso al menos
    pa, pb = np.array(sale["beats"]) - k_sale, np.array(entra["beats"]) - k_entra
    # el compás pesa según la confianza de su fase (`contraste`): con una fase dudosa manda el pulso
    wa, wb = min(1.0, max(0.0, sale["contraste"] / 0.5)), min(1.0, max(0.0, entra["contraste"] / 0.5))
    costo = wa * _dist(xs, ga) + wb * _dist(xs, gb) + 0.6 * (_dist(xs, pa) + _dist(xs, pb))
    i = int(np.argmin(costo))
    return float(xs[i]), float(_dist(np.array([xs[i]]), pa)[0] + _dist(np.array([xs[i]]), pb)[0])


def salto_de_bucle(r: dict, t_sale: float, t_vuelve: float) -> tuple[float, float]:
    """Par (salida, regreso) de una misma pista, en s de pista, cerca de lo pedido, con un salto de compases enteros: el pulso y el compás
    siguen en fase. Los dos caen en el primer tiempo de un compás."""
    bares = np.array(r["bares"])
    i = int(np.argmin(np.abs(bares - t_sale)))
    j = int(np.argmin(np.abs(bares - t_vuelve)))
    if j >= i:
        raise SystemExit(f"el regreso del bucle ({t_vuelve:.1f} s) debe quedar antes de la salida ({t_sale:.1f} s)")
    return float(bares[i]), float(bares[j])


def compas_cercano(r: dict, t: float) -> float:
    """El primer tiempo de compás más cercano a `t` (s de pista)."""
    b = np.array(r["bares"])
    return float(b[int(np.argmin(np.abs(b - t)))])


def pulso_cercano(r: dict, k: float, x: float, ventana: float = 2.0, compas: bool = False) -> float:
    """El instante (s del episodio) del pulso, o del primer tiempo del compás si `compas`, de la pista `r` más cercano a `x`, dentro de
    ±`ventana`. Si no hay ninguno, devuelve `x` (la pista no tiene pulso claro ahí)."""
    g = (np.array(r["bares"] if compas else r["beats"]) - k)
    i = int(np.argmin(np.abs(g - x)))
    return float(g[i]) if abs(g[i] - x) <= ventana else x


def pulso_en(r: dict, k: float, lo: float, hi: float, compas: bool = True) -> float:
    """El instante (s del episodio) del compás (o del pulso) de la pista `r` más cercano al centro de [lo, hi] y dentro de ese intervalo.
    Si ninguno cae dentro, devuelve el centro (la pista no tiene pulso claro ahí)."""
    g = np.array(r["bares"] if compas else r["beats"]) - k
    g = g[(g >= lo) & (g <= hi)]
    if not len(g):
        return (lo + hi) / 2
    return float(g[int(np.argmin(np.abs(g - (lo + hi) / 2)))])
