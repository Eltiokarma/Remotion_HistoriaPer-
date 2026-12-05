"""Música con spotting: entradas, salidas y estados por escena, con el ducking por frase dentro del archivo.

Lo usa el constructor de música de cada video (el primero: `videos/005-la-plata-y-el-mercurio/musica_construir.py`, música v2
del 3 de diciembre de 2026). Arregla tres cosas de los constructores de la biblioteca (auditoría de sonido del Ep. 1, §2.3 y §8,
decisiones 6 y 9):

- **Ducking por frase, no por palabra.** El motor bajaba la música con cada palabra y la soltaba en cada pausa de 1 s (88 subidas
  de 8 dB o más en el Ep. 1) y, dentro de un respiro de montaje, la soltaba de golpe. Aquí la voz se mide en la toma real, ya
  puesta en el reloj de la escena (con sus respiros), y las frases separadas por menos de `PAUSA_LARGA` segundos cuentan como un
  solo bloque: la música se queda baja dentro del bloque y en sus pausas cortas, y solo sube en las pausas largas y en los
  respiros, con una rampa de `SUBE_S` (y baja en `BAJA_S` antes de la frase siguiente).
- **Las duraciones se miden en el audio ya decodificado y recortado**, nunca antes de quitarle silencios.
- **Nada se ancla por número de frase:** las anclas buscan el TEXTO de la frase (o de la palabra) en `narracion_tiempos.json` y
  `voz_palabras.json`. Si el texto no aparece, el constructor falla en vez de poner la música en otro lugar.

Niveles (sobre la sonoridad de la voz de la escena, que va a −16 LUFS): cada estado dice a qué nivel suena el fragmento sin voz y a
qué nivel queda bajo la voz. «presente» bajo la voz queda a −21 dB de ella (la auditoría pedía −20 a −22).

El archivo de cada pieza ya trae todo (fundidos, ducking, silencio): en `escenas.json` va con `"mezcla": "pista"` y el motor solo lo
pone en su lugar (`desde_s`). Una escena con música más larga que `MAX_S` se parte en varias piezas con un fundido coherente de 0,5 s,
para que ningún MP3 pase de 2 MB a 128 kb/s (CLAUDE.md §1.1·5).
"""
from __future__ import annotations

import io
import json
import math
import re
import subprocess
import unicodedata
import zipfile
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

SR = 48000
FPS = 30
J_FRAMES, L_FRAMES = 12, 15          # los del motor (VideoLargo.tsx)
PAUSA_LARGA = 1.5                    # s: una pausa más corta no suelta el ducking
SUBE_S, BAJA_S = 0.75, 0.5           # rampas de la música al salir y al volver la voz
ANTES_S, DESPUES_S = 0.1, 0.2        # la música ya está baja 0,1 s antes de la frase y espera 0,2 s después
# Tope en las pausas de la voz (nota de Gerson del 3 de diciembre, extracto del clímax de s06: «en los silencios deberías bajarle
# un poco el volumen a la música»). Fuera de las ventanas «libres» del plan (por defecto, los respiros de montaje y lo que hay
# antes de la primera frase y después de la última), la música no sube más de TOPE_DB sobre su nivel bajo la voz, y sube en
# SUBE_LENTA_S en vez de SUBE_S.
TOPE_DB = 5.0
SUBE_LENTA_S = 1.5
MAX_S = 122.0                        # 128 kb/s · 122 s ≈ 1,95 MB
KBPS = 128

# estado → (dB sin voz, dB bajo la voz), relativos a la sonoridad de la voz de la escena
ESTADOS = {
    "presente": (-15.0, -21.0),
    "bajo": (-19.0, -23.0),
    "protagonista": (-9.0, -21.0),
    "pico": (-11.0, -18.0),
    "nota": (-14.0, -21.0),
}


def _palabras(s: str) -> list[str]:
    s = unicodedata.normalize("NFKD", s.lower())
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9 ]+", " ", s).split()


def decodifica(ruta: Path | str | bytes, sr: int = SR) -> np.ndarray:
    """Audio → float32 estéreo a `sr` (ffmpeg)."""
    if isinstance(ruta, bytes):
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", "pipe:0", "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"], input=ruta, capture_output=True, check=True)
    else:
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ruta), "-ac", "2", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2).copy()


def lufs(x: np.ndarray, sr: int = SR) -> float:
    import pyloudnorm as pyln
    if len(x) < sr * 0.5:
        return -70.0
    v = pyln.Meter(sr).integrated_loudness(x)
    return float(v) if np.isfinite(v) else -70.0


class Fuentes:
    """Pistas de Suno (WAV) y sus stems (dentro del zip), decodificadas una vez. `stems` = lista de nombres de stem
    («Keyboard», «Guitar»…), que se suman alineados (son partes de la misma mezcla)."""

    def __init__(self, carpeta: Path, extra: dict[str, Path] | None = None):
        self.carpeta, self.extra, self._cache = carpeta, extra or {}, {}

    def audio(self, pista: str, stems: tuple[str, ...] | None = None) -> np.ndarray:
        clave = (pista, stems)
        if clave in self._cache:
            return self._cache[clave]
        if pista in self.extra:
            x = decodifica(self.extra[pista])
        elif stems:
            z = zipfile.ZipFile(self.carpeta / f"{pista}-stems.zip")
            x = None
            for nombre in z.namelist():
                if any(re.fullmatch(rf"\d+ {re.escape(s)}\.wav", nombre) for s in stems):
                    y = decodifica(z.read(nombre))
                    x = y if x is None else x[: min(len(x), len(y))] + y[: min(len(x), len(y))]
            if x is None:
                raise SystemExit(f"{pista}: el zip no trae los stems {stems}")
        else:
            x = decodifica(self.carpeta / f"{pista}.wav")
        self._cache[clave] = x
        return x


@dataclass
class Escena:
    """El reloj de una escena: su voz puesta en su lugar (respiros y retraso), sus frases y palabras en segundos de escena."""
    id: str
    dur: float            # s de imagen (frames / fps)
    j: float              # s de audio antes del corte de entrada
    l: float              # s de audio después del corte de salida
    voz: np.ndarray       # voz mono a 100 Hz (RMS) en tiempo de escena
    voz_lufs: float
    frases: list[dict]
    palabras: list[dict]
    respiros: list[tuple[float, float]]
    silencio: tuple[float, float] | None
    voz_audio: np.ndarray = field(repr=False, default=None)  # voz estéreo a SR en tiempo de escena

    def frase(self, texto: str, n: int = 0) -> dict:
        q = _palabras(texto)
        hall = [f for f in self.frases if _contiene(_palabras(f["texto"]), q)]
        if len(hall) <= n:
            raise SystemExit(f"{self.id}: no encuentro la frase «{texto}» en narracion_tiempos.json (¿cambió el guion?)")
        return hall[n]

    def palabra(self, texto: str, n: int = 0) -> dict:
        """Una palabra o un grupo de palabras seguidas: {d, h} en segundos de escena."""
        q = _palabras(texto)
        ps = [_palabras(p["p"]) for p in self.palabras]
        planas = [(i, w) for i, pal in enumerate(ps) for w in pal]
        hall = []
        for k in range(len(planas) - len(q) + 1):
            if [w for _, w in planas[k:k + len(q)]] == q:
                hall.append((planas[k][0], planas[k + len(q) - 1][0]))
        if len(hall) <= n:
            raise SystemExit(f"{self.id}: no encuentro «{texto}» en voz_palabras.json (¿cambió la toma?)")
        a, b = hall[n]
        return {"d": self.palabras[a]["d"], "h": self.palabras[b]["h"]}

    def respiro(self, k: int) -> tuple[float, float]:
        return self.respiros[k]


def _contiene(h: list[str], q: list[str]) -> bool:
    return any(h[i:i + len(q)] == q for i in range(len(h) - len(q) + 1))


def carga_escenas(video_dir: Path, pub_video: Path) -> dict[str, Escena]:
    """Lee escenas.json, narracion_tiempos.json, voz_palabras.json y la voz de cada escena, y pone todo en el reloj de la escena
    como lo hace el motor (`direction/timing.ts`, `direction/voz.ts`, `MezclaEscena.tsx`)."""
    data = json.loads((video_dir / "escenas.json").read_text(encoding="utf-8"))
    tiempos = json.loads((video_dir / "narracion_tiempos.json").read_text(encoding="utf-8"))
    pal = json.loads((video_dir / "voz_palabras.json").read_text(encoding="utf-8")) if (video_dir / "voz_palabras.json").exists() else {}
    fps = data["fps"]
    escenas = data["escenas"]
    out = {}
    for i, e in enumerate(escenas):
        s = e["id"]
        mp3 = pub_video / "voz" / f"{s}.mp3"
        d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)], capture_output=True, text=True).stdout)
        rs = sorted((r["en"], r["dura"]) for r in e.get("voz_respiros", []) or [])
        ret = e.get("voz_retraso_s", 0) or 0
        frames = math.ceil((ret + d + sum(x for _, x in rs) + (e.get("cola_s", 0.8))) * fps)
        dur = frames / fps
        duro_antes = i > 0 and escenas[i - 1].get("transicion_salida") == "duro"
        j = 0 if i == 0 or duro_antes else J_FRAMES / fps
        l = 0 if i == len(escenas) - 1 or e.get("transicion_salida") == "duro" else L_FRAMES / fps
        corre = lambda x: ret + x + sum(dd for en, dd in rs if en <= x)  # noqa: E731
        # la voz en el reloj de la escena: tramos de la toma corridos por los respiros (como `tramosVoz`)
        v = decodifica(mp3)
        voz = np.zeros((int(dur * SR) + 1, 2), np.float32)
        cortes = [0.0] + [en for en, _ in rs] + [d]
        acum = 0.0
        for k in range(len(cortes) - 1):
            a, b = cortes[k], cortes[k + 1]
            if k > 0:
                acum += rs[k - 1][1]
            ia, ib = int(a * SR), min(len(v), int(b * SR))
            o = int((ret + a + acum) * SR)
            seg = v[ia:ib][: max(0, len(voz) - o)]
            voz[o:o + len(seg)] += seg
        mono = voz.mean(1)
        hop = SR // 100
        n = len(mono) // hop
        rms = np.sqrt((mono[: n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
        frs = [{**f, "desde": corre(f["desde"]), "hasta": corre(f["hasta"])} for f in tiempos[s]["frases"]]
        pals = [{**p, "d": corre(p["d"]), "h": corre(p["h"])} for p in pal.get(s, [])]
        b = e.get("beats", {})
        sil = (b["sil_desde"], b["sil_hasta"]) if e.get("audio", {}).get("silencio") and "sil_desde" in b else None
        antes = lambda en: ret + en + sum(dd for en2, dd in rs if en2 < en)  # noqa: E731  (donde empieza el respiro)
        out[s] = Escena(s, dur, j, l, rms, lufs(voz), frs, pals, [(antes(en), antes(en) + dd) for en, dd in rs], sil, voz)
    return out


def bloques_voz(esc: Escena, umbral_db: float = -32.0) -> list[tuple[float, float]]:
    """Bloques de voz (s de escena): donde la toma habla, con las pausas de menos de PAUSA_LARGA s rellenas (por frase)."""
    r = esc.voz
    ref = np.percentile(r[r > 1e-4], 95) if (r > 1e-4).any() else 1.0
    act = r > ref * 10 ** (umbral_db / 20)
    t = np.arange(len(r)) / 100.0
    bl = []
    i = 0
    while i < len(act):
        if act[i]:
            k = i
            while k < len(act) and act[k]:
                k += 1
            if k - i >= 4:  # menos de 40 ms: un clic, no una palabra
                bl.append([t[i], t[min(k, len(t) - 1)]])
            i = k
        else:
            i += 1
    unidos = []
    for a, b in bl:
        if unidos and a - unidos[-1][1] < PAUSA_LARGA:
            unidos[-1][1] = b
        else:
            unidos.append([a, b])
    return [(a, b) for a, b in unidos]


def curva_voz(esc: Escena, t: np.ndarray, sube_s: float = SUBE_S) -> np.ndarray:
    """0 → 1: cuánto manda la voz en cada instante (1 dentro de un bloque; rampas `sube_s` y BAJA_S en las pausas largas)."""
    v = np.zeros_like(t)
    for a, b in bloques_voz(esc):
        sube = np.clip((t - (a - ANTES_S - BAJA_S)) / BAJA_S, 0, 1)          # la música baja antes de la frase
        baja = np.clip(((b + DESPUES_S + sube_s) - t) / sube_s, 0, 1)        # y sube despacio después del bloque
        v = np.maximum(v, np.minimum(sube, baja))
    return v


@dataclass
class Capa:
    """Un fragmento de una pista puesto en la escena. `t_pista` es el segundo de la pista que suena en el segundo `t_escena`.
    `env` son puntos (segundo de escena, estado | None): entre dos puntos el nivel se interpola; None es fuera (amplitud 0)."""
    pista: str
    t_pista: float
    t_escena: float
    env: list[tuple[float, str | tuple[str, float] | None]]
    stems: tuple[str, ...] | None = None
    motivo: str = ""
    db: float = 0.0            # ajuste fino sobre el estado
    ref_lufs: float | None = None  # sonoridad de referencia del fragmento (si no, se mide en el tramo usado)
    ref: str = "mezcla"            # stems: «mezcla» mide la mezcla completa en el mismo tramo (los stems conservan su balance); «propio», el stem solo

    def tramo(self) -> tuple[float, float]:
        ts = [t for t, _ in self.env]
        return min(ts), max(ts)


def libres_por_defecto(esc: Escena) -> list[tuple[float, float]]:
    """Donde la música puede subir sin tope: los respiros de montaje, antes de la primera frase y después de la última."""
    bl = bloques_voz(esc)
    if not bl:
        return [(-esc.j - 1.0, esc.dur + esc.l + 1.0)]
    return [(-esc.j - 1.0, bl[0][0]), *esc.respiros, (bl[-1][1], esc.dur + esc.l + 1.0)]


def render_escena(esc: Escena, capas: list[Capa], fuentes: Fuentes, libres: list[tuple[float, float]] | None = None) -> tuple[np.ndarray, float, list[dict]]:
    """Mezcla las capas de la escena en el reloj del audio de la escena (de −j a dur + l). Devuelve (audio, t0, informe).
    `libres`: ventanas donde el plan decide que la música sube sin tope (si no se dice, `libres_por_defecto`); en las demás pausas
    de la voz, la música sube como mucho TOPE_DB y en SUBE_LENTA_S."""
    t0 = -esc.j
    n = int(round((esc.dur + esc.l - t0) * SR))
    mix = np.zeros((n, 2), np.float32)
    t = t0 + np.arange(n) / SR
    v_libre = curva_voz(esc, t)
    v_tope = curva_voz(esc, t, SUBE_LENTA_S)
    m = np.zeros_like(t)                        # 1 dentro de una ventana libre (con rampas de 0,3 s), 0 en las pausas con tope
    for a, b in (libres_por_defecto(esc) if libres is None else libres):
        m = np.maximum(m, np.clip((t - (a - 0.3)) / 0.3, 0, 1) * np.clip(((b + 0.3) - t) / 0.3, 0, 1))
    v = m * v_libre + (1 - m) * v_tope
    tope = 10 ** (TOPE_DB / 20)
    informe = []
    for c in capas:
        src = fuentes.audio(c.pista, c.stems)
        a, b = c.tramo()
        ia, ib = max(0, int((a - t0) * SR)), min(n, int((b - t0) * SR))
        if ib <= ia:
            continue
        tt = t[ia:ib]
        idx = np.round((tt - c.t_escena + c.t_pista) * SR).astype(int)
        ok = (idx >= 0) & (idx < len(src))
        frag = np.zeros((ib - ia, 2), np.float32)
        frag[ok] = src[idx[ok]]
        if (~ok).any() and ok.any():
            # una pista que se acaba antes de su ventana es un error del plan, no un hueco silencioso
            falta = (~ok).sum() / SR
            if falta > 0.05:
                raise SystemExit(f"{esc.id}: la capa {c.pista} se queda sin audio {falta:.1f} s (pista {c.t_pista:.1f} s en escena {c.t_escena:.1f} s)")
        # sonoridad del fragmento usado, medida en lo que de verdad suena (sin el silencio del principio y del final)
        if c.ref_lufs is not None:
            ref = c.ref_lufs
        elif c.stems and c.ref == "mezcla":
            todo = fuentes.audio(c.pista)
            okm = ok & (idx < len(todo))
            fm = np.zeros_like(frag)
            fm[okm] = todo[idx[okm]]
            ref = lufs(fm)
        else:
            ref = lufs(frag)
        # niveles en amplitud, sin voz y bajo la voz, en cada punto; interpolados en amplitud
        pts = np.array([p for p, _ in c.env])
        if (np.diff(pts) < 0).any():
            raise SystemExit(f"{esc.id}: los puntos de la capa {c.pista} no van en orden: {[round(p, 2) for p in pts]} (¿un ancla cambió de lugar?)")
        sin_a, bajo_a = [], []
        for _, s in c.env:
            if s is None:
                sin_a.append(0.0); bajo_a.append(0.0)
            else:
                # un punto puede ser («estado», g): el estado por una ganancia en amplitud g (0–1); así se hacen los fundidos cruzados
                # de potencia constante entre dos pistas distintas (v3 del Ep. 1)
                g_ = 1.0
                if isinstance(s, tuple):
                    s, g_ = s
                ds, db_ = ESTADOS[s]
                sin_a.append(g_ * 10 ** ((esc.voz_lufs + ds + c.db - ref) / 20))
                bajo_a.append(g_ * 10 ** ((esc.voz_lufs + min(db_, ds) + c.db - ref) / 20))
        gs = np.interp(tt, pts, sin_a)
        gb = np.interp(tt, pts, bajo_a)
        mm = m[ia:ib]
        gs = mm * gs + (1 - mm) * np.minimum(gs, gb * tope)
        vv = v[ia:ib]
        g = gs * (1 - vv) + gb * vv
        mix[ia:ib] += frag * g[:, None]
        informe.append({"pista": c.pista + (f" [{'+'.join(c.stems)}]" if c.stems else ""), "pista_desde": round(c.t_pista + (a - c.t_escena), 2),
                        "pista_hasta": round(c.t_pista + (b - c.t_escena), 2), "escena_desde": round(a, 2), "escena_hasta": round(b, 2),
                        "estados": sorted({(s[0] if isinstance(s, tuple) else s) for _, s in c.env if s}), "motivo": c.motivo, "lufs_fragmento": round(ref, 1)})
    # el silencio declarado: corte con 6 cuadros de fundido al entrar, y nada hasta su final
    if esc.silencio:
        a, b = esc.silencio
        f = 6 / FPS
        k = np.clip((t - (a - f)) / f, 0, 1) * np.clip((b - t) / f, 0, 1)
        mix *= (1 - k)[:, None]
    return mix, t0, informe


def piezas(esc: Escena, mix: np.ndarray, t0: float, base: str) -> list[dict]:
    """Parte la música de la escena en piezas: una por tramo sonoro (separados por ≥ 0,5 s de nada) y, si un tramo pasa de MAX_S,
    en varias con un fundido coherente de 0,5 s en el punto donde la música está más baja. Cada pieza empieza en un cuadro."""
    amp = np.abs(mix).max(1)
    hop = SR // 100
    nh = len(amp) // hop
    on = amp[: nh * hop].reshape(nh, hop).max(1) > 10 ** (-80 / 20)
    tramos, i = [], 0
    while i < nh:
        if on[i]:
            k = i
            while k < nh and (on[k] or (k + 50 < nh and on[k:k + 50].any())):
                k += 1
            tramos.append((i / 100, k / 100))
            i = k
        else:
            i += 1
    out = []
    for a, b in tramos:
        a = max(0.0, math.floor((a) * FPS) / FPS)      # en el reloj del archivo (0 = −j)
        b = min(len(mix) / SR, b + 0.05)
        cortes = [a]
        while b - cortes[-1] > MAX_S:
            lo, hi = cortes[-1] + MAX_S * 0.6, cortes[-1] + MAX_S - 1
            seg = amp[int(lo * SR):int(hi * SR)]
            w = SR // 2
            en = np.convolve(seg ** 2, np.ones(w) / w, mode="valid")
            p = lo + int(np.argmin(en)) / SR
            cortes.append(math.floor(p * FPS) / FPS)
        cortes.append(b)
        for k in range(len(cortes) - 1):
            ia, ib = int(cortes[k] * SR), int(min(len(mix) / SR, cortes[k + 1] + (0.5 if k + 2 < len(cortes) else 0)) * SR)
            x = mix[ia:ib].copy()
            if k > 0:      # entra con la rampa complementaria de la pieza anterior (señal idéntica: suma = 1)
                r = np.linspace(0, 1, SR // 2)[:, None]
                x[: SR // 2] *= r
            if k + 2 < len(cortes):
                r = np.linspace(1, 0, SR // 2)[:, None]
                x[-SR // 2:] *= r
            nombre = f"{base}{'' if len(cortes) == 2 and len(tramos) == 1 else chr(ord('a') + len(out))}.mp3"
            out.append({"archivo": nombre, "desde_s": round(t0 + cortes[k], 4), "audio": x})
    return out


def escribe_mp3(x: np.ndarray, ruta: Path) -> None:
    pk = float(np.abs(x).max()) if len(x) else 0
    if pk > 0.98:
        raise SystemExit(f"{ruta.name}: pico {20 * math.log10(pk):.1f} dBFS; bajar el estado de alguna capa")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", f"{KBPS}k", str(ruta)],
                   input=x.astype(np.float32).tobytes(), check=True)
    if ruta.stat().st_size > 2_000_000:
        raise SystemExit(f"{ruta.name}: {ruta.stat().st_size / 1e6:.2f} MB, pasa de 2 MB (CLAUDE.md §1.1·5)")
