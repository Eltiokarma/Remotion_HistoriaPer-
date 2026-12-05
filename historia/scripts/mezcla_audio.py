"""Reconstruye el audio de un episodio sin renderizar video, como lo mezcla el motor, y lo mide.

    python3 historia/scripts/mezcla_audio.py 005-la-plata-y-el-mercurio --medir --exportar historia/out/ep1-a7
    python3 historia/scripts/mezcla_audio.py 005-la-plata-y-el-mercurio --escenas <otro escenas.json> --medir   (p. ej. el de antes)

Copia `VideoLargo.tsx` (cortes J y L de 12 y 15 cuadros), `MezclaEscena.tsx` (la voz partida por sus `voz_respiros`; la música
en modo «motor», con el ducking por palabra que calcula `useActividadVoz`, o en modo «pista», puesta tal cual en su `desde_s`; el
`silencio`) y `Sfx.tsx` (los efectos de `props.sfx`). No incluye los efectos de los rótulos (teclas de las fichas, cartón de las
tiras): son pocos y no cambian la medida. El método es el de la auditoría de sonido del Ep. 1 (§1 y §10), que comparó esta clase
de reconstrucción con un render real de Remotion: 0,05 LU de diferencia.

Desde el sonido v2 del Ep. 1 (3 de diciembre de 2026) también copia los ambientes de `audio.ambientes` (en bucle, con su ventana de
beats y su `rampa_s`, el silencio y el ducking de −8 dB sin escalón en los respiros, como `volumenAmbiente` de MezclaEscena.tsx), y los
efectos con subcarpeta (`higgsfield/33-hoja-a`).

Mide: sonoridad integrada y rango (ffmpeg ebur128), voz y música por escena (LUFS de la música en los momentos con voz y sin voz),
el ambiente por escena (con y sin voz), los efectos (pico sobre −6 dBFS; encima de una palabra a menos de 6 dB de la voz),
las subidas de la música de 8 dB o más en menos de 1,5 s, la cobertura de música por escena, los huecos (mezcla bajo −55 dBFS
durante 0,3 s o más), la tarjeta final y el silencio declarado.
"""
from __future__ import annotations

import json
import math
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from musica_spotting import SR, decodifica, lufs  # noqa: E402
from sonido_spotting import ruta_amb, ruta_sfx  # noqa: E402

HIST = Path(__file__).resolve().parent.parent
FPS_DEF = 30
J_FRAMES, L_FRAMES = 12, 15


def dur_mp3(p: Path) -> float:
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout)


def actividad_motor(voz_mp3: Path, fps: int, frames: int) -> np.ndarray:
    """`useActividadVoz` de MezclaEscena.tsx: RMS por cuadro a 8 kHz, normalizado, sostén 0,9 s, suelta 1,1 s, 3 cuadros de anticipo."""
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", str(voz_mp3), "-ac", "1", "-ar", "8000", "-f", "f32le", "-"], capture_output=True, check=True)
    ch = np.frombuffer(r.stdout, np.float32)
    sr = 8000
    rms = np.zeros(frames)
    for i in range(frames):
        a = max(0, int(((i - 0.5) / fps) * sr))
        b = min(len(ch), int(((i + 1.5) / fps) * sr))
        rms[i] = math.sqrt(float((ch[a:b] ** 2).mean())) if b > a else 0
    mx = max(1e-6, rms.max())
    crudo = np.clip((rms / mx - 0.06) / 0.14, 0, 1)
    sosten = round(0.9 * fps)
    sost = np.array([crudo[max(0, i - sosten):i + 1].max() for i in range(frames)])
    soltar = math.exp(-1 / (1.1 * fps))
    y, suave = 0.0, np.zeros(frames)
    for i, v in enumerate(sost):
        y = max(v, y * soltar)
        suave[i] = y
    return np.array([suave[i:i + 4].max() for i in range(frames)])


def reconstruye(video: str, escenas_json: Path):
    data = json.loads(escenas_json.read_text(encoding="utf-8"))
    fps = data.get("fps", FPS_DEF)
    pub = HIST / "public" / "videos" / video
    esc = data["escenas"]
    filas = []
    inicio = 0
    for i, e in enumerate(esc):
        mp3 = pub / "voz" / f"{e['id']}.mp3"
        d = dur_mp3(mp3)
        rs = sorted((r["en"], r["dura"]) for r in e.get("voz_respiros", []) or [])
        ret = e.get("voz_retraso_s", 0) or 0
        frames = math.ceil((ret + d + sum(x for _, x in rs) + e.get("cola_s", 0.8)) * fps)
        j = 0 if i == 0 or esc[i - 1].get("transicion_salida") == "duro" else J_FRAMES
        l = 0 if i == len(esc) - 1 or e.get("transicion_salida") == "duro" else L_FRAMES
        filas.append(dict(e=e, mp3=mp3, d=d, rs=rs, ret=ret, frames=frames, j=j, l=l, inicio=inicio))
        inicio += frames
    total = inicio
    n = int(total / fps * SR) + SR
    capas = {k: np.zeros((n, 2), np.float32) for k in ("voz", "musica", "ambiente", "sfx")}
    sfx_cache: dict[str, np.ndarray] = {}
    amb_cache: dict[str, np.ndarray] = {}
    eventos = []                                    # cada efecto puesto: (segundo del episodio, escena, nombre, audio ya escalado)
    for f in filas:
        e, j, l, frames = f["e"], f["j"], f["l"], f["frames"]
        a0 = (f["inicio"] - j) / fps                   # segundo del episodio donde empieza el audio de la escena
        win = (frames + j + l) / fps
        # ── voz
        v = decodifica(f["mp3"])
        cortes = [0.0] + [en for en, _ in f["rs"]] + [f["d"]]
        acum = 0.0
        for k in range(len(cortes) - 1):
            if k > 0:
                acum += f["rs"][k - 1][1]
            a, b = cortes[k], cortes[k + 1]
            ultimo = k == len(cortes) - 2
            seg = v[int(a * SR):int(b * SR)].copy()
            # fundidos: 6 cuadros al empezar y al terminar la toma, 3 en los cortes de los respiros
            fi = int((6 if k == 0 else 3) / fps * SR)
            fo = int((6 if ultimo else 3) / fps * SR)
            if len(seg) > fi + fo:
                seg[:fi] *= np.linspace(0, 1, fi)[:, None]
                seg[-fo:] *= np.linspace(1, 0, fo)[:, None]
            o = int(((f["inicio"]) / fps + f["ret"] + a + acum) * SR)
            capas["voz"][o:o + len(seg)] += seg[: max(0, n - o)]
        # ── música
        au = e.get("audio") or {}
        mus = au.get("musica")
        mus = [] if not mus else (mus if isinstance(mus, list) else [mus])
        beats = e.get("beats", {})
        sil = au.get("silencio")
        t_win = np.arange(int(win * SR)) / SR - j / fps   # tiempo de escena de cada muestra de la ventana
        def ventana(t, desde, hasta, rampa=0.5):
            w = np.ones_like(t)
            if desde is not None:
                w = np.minimum(w, np.clip((t - desde) / rampa, 0, 1))
            if hasta is not None:
                w = np.minimum(w, np.clip((hasta - t) / rampa, 0, 1))
            return w
        silf = 1 - ventana(t_win, beats[sil["desde_beat"]], beats[sil["hasta_beat"]], 0.35) if sil else np.ones_like(t_win)
        # frame de la escena → frame de la voz (−1 dentro de un respiro): `aVoz` de MezclaEscena.tsx
        tramos = []
        corre = 0.0
        desde = 0.0
        for en, du in f["rs"]:
            tramos.append((round(desde * fps), round(min(en, f["d"]) * fps), round(corre * fps)))
            desde = min(en, f["d"])
            corre += du
        tramos.append((round(desde * fps), round(f["d"] * fps), round(corre * fps)))
        def a_voz(g):
            for de, ha, co in tramos:
                vv = g - co
                if de <= vv < ha:
                    return vv
            de, ha, co = tramos[-1]
            return g - co if g - co >= ha else -1
        act_cache = []
        def actividad():
            if not act_cache:
                act_cache.append(actividad_motor(f["mp3"], fps, frames))
            return act_cache[0]
        for m in mus:
            x = decodifica(pub / "musica" / m["archivo"])
            if m.get("mezcla") == "pista":
                ini = max(0, round(j + m["desde_s"] * fps)) / fps
                o = int((a0 + ini) * SR)
                largo = min(len(x), int((win - ini) * SR))
                g = m["nivel"] * silf[int(ini * SR):int(ini * SR) + largo]
                capas["musica"][o:o + largo] += x[:largo] * g[:, None]
            else:
                duck = 10 ** ((au.get("duck_db", -14)) / 20)
                ini_f = 0
                if m.get("desde_beat") and m["desde_beat"] in beats:
                    ini_f = max(0, round(j + beats[m["desde_beat"]] * fps - 0.5 * fps))
                act = actividad()
                total_f = frames + j + l
                vol_f = np.zeros(total_f)
                for fr in range(total_f):
                    t = (fr - j) / fps
                    bordes = min(1, fr / max(6, j), (total_f - fr) / max(6, l))
                    tramo = ventana(np.array([t]), beats.get(m.get("desde_beat")) if m.get("desde_beat") else None,
                                    beats.get(m.get("hasta_beat")) if m.get("hasta_beat") else None)[0]
                    s_ = (1 - ventana(np.array([t]), beats[sil["desde_beat"]], beats[sil["hasta_beat"]], 0.35)[0]) if sil else 1
                    fv = a_voz(fr - j - round(f["ret"] * fps))
                    habla = act[min(len(act) - 1, fv)] if fv >= 0 else 0
                    vol_f[fr] = max(0, m["nivel"] * bordes * tramo * s_ * (1 - (1 - duck) * habla))
                # Remotion aplica el volumen por cuadro
                largo = min(len(x), int((win - ini_f / fps) * SR))
                fr_idx = np.minimum(total_f - 1, (ini_f + np.arange(largo) * fps / SR).astype(int))
                o = int((a0 + ini_f / fps) * SR)
                capas["musica"][o:o + largo] += x[:largo] * vol_f[fr_idx][:, None]
        # ── ambientes (MezclaEscena.tsx, `volumenAmbiente`): en bucle desde el comienzo del audio de la escena; ventana por beats
        # con su rampa; silencio; ducking de −8 dB con la actividad de la voz suavizada en los respiros (sin escalón)
        ambs = au.get("ambientes") or []
        if ambs:
            total_f = frames + j + l
            act = actividad()
            crudo = np.array([(act[min(len(act) - 1, fv)] if (fv := a_voz(fr - j - round(f["ret"] * fps))) >= 0 else 0.0) for fr in range(total_f)])
            soltar = math.exp(-1 / (1.1 * fps))
            y, suelto = 0.0, np.zeros(total_f)
            for i_, v_ in enumerate(crudo):
                y = max(v_, y * soltar)
                suelto[i_] = y
            ANT = 6
            habla_amb = np.array([max(suelto[fr + k] * (1 - k / (ANT + 1)) for k in range(ANT + 1) if fr + k < total_f) for fr in range(total_f)])
            duck_a = 10 ** ((au.get("duck_ambiente_db", -8)) / 20)
            largo = int(win * SR)
            fr_idx = np.minimum(total_f - 1, (np.arange(largo) * fps / SR).astype(int))
            o = int(a0 * SR)
            for am in ambs:
                if am["nombre"] not in amb_cache:
                    amb_cache[am["nombre"]] = decodifica(ruta_amb(am["nombre"]))
                src = amb_cache[am["nombre"]]
                rampa0 = am.get("rampa_s", 0.5)
                ini_f = max(0, round(j + (beats[am["desde_beat"]] - rampa0) * fps)) if am.get("desde_beat") and am["desde_beat"] in beats else 0
                ini = int(ini_f / fps * SR)                  # el bucle empieza cuando abre su ventana (MezclaEscena.tsx)
                reps = int(math.ceil(max(1, largo - ini) / len(src)))
                x = np.zeros((largo, 2), np.float32)
                x[ini:] = np.tile(src, (reps, 1))[:largo - ini]   # `loop`: el archivo vuelve a empezar al terminar
                vol_f = np.zeros(total_f)
                rampa = am.get("rampa_s", 0.5)
                for fr in range(total_f):
                    t = (fr - j) / fps
                    bordes = min(1, fr / max(6, j), (total_f - fr) / max(6, l))
                    tramo = ventana(np.array([t]), beats.get(am["desde_beat"]) if am.get("desde_beat") else None,
                                    beats.get(am["hasta_beat"]) if am.get("hasta_beat") else None, rampa)[0]
                    s_ = (1 - ventana(np.array([t]), beats[sil["desde_beat"]], beats[sil["hasta_beat"]], 0.35)[0]) if sil else 1
                    vol_f[fr] = max(0, am["nivel"] * bordes * tramo * s_ * (1 - (1 - duck_a) * habla_amb[fr]))
                capas["ambiente"][o:o + largo] += x * vol_f[fr_idx][:, None]
        # ── efectos (Sfx.tsx): en segundos de escena; con `dura`, fundidos de 6 cuadros
        for s_ in (e.get("props") or {}).get("sfx", []) or []:
            if s_["en"] < 0:
                continue
            nombre = s_["nombre"]
            if nombre not in sfx_cache:
                ruta = ruta_sfx(nombre)
                sfx_cache[nombre] = decodifica(ruta) if ruta.exists() else np.zeros((1, 2), np.float32)
            y = sfx_cache[nombre].copy() * s_.get("volumen", 0.7)
            if s_.get("dura") is not None:
                fr = max(12, round(s_["dura"] * fps))
                y = y[: int(fr / fps * SR)]
                k = int(6 / fps * SR)
                if len(y) > 2 * k:
                    y[:k] *= np.linspace(0, 1, k)[:, None]
                    y[-k:] *= np.linspace(1, 0, k)[:, None]
            o = int((f["inicio"] + round(s_["en"] * fps)) / fps * SR)
            capas["sfx"][o:o + len(y)] += y[: max(0, n - o)]
            eventos.append((o / SR, e["id"], nombre, round(s_["en"], 2), y))
    fin = int(total / fps * SR)
    for k in capas:
        capas[k] = capas[k][:fin]
    capas["_eventos"] = eventos
    return capas, filas, fps, total


def nivel_db(x: np.ndarray, ventana: float = 0.4, paso: float = 0.1) -> np.ndarray:
    m = x.mean(1)
    w, h = int(ventana * SR), int(paso * SR)
    n = max(0, (len(m) - w) // h)
    c = np.concatenate([[0], np.cumsum(m.astype(np.float64) ** 2)])
    e = (c[np.arange(n) * h + w] - c[np.arange(n) * h]) / w
    return 10 * np.log10(e + 1e-12)


def subidas(db: np.ndarray, umbral=8.0, en_s=1.5, paso=0.1, piso=-60.0) -> list[float]:
    """Instantes en que la música sube `umbral` dB o más en menos de `en_s` s (y llega a oírse: sobre `piso`). Cada subida cuenta una vez."""
    k = int(en_s / paso)
    out, i = [], 0
    while i < len(db) - 1:
        fut = db[i + 1:i + 1 + k]
        if len(fut) and fut.max() - db[i] >= umbral and fut.max() > piso and db[i] > -90:
            out.append(i * paso)
            i += k + int(np.argmax(fut))
        else:
            i += 1
    return out


def ebur(path: Path) -> tuple[float, float]:
    r = subprocess.run(["ffmpeg", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    li = [l for l in r.splitlines() if l.strip().startswith("I:")][-1].split()[1]
    lr = [l for l in r.splitlines() if l.strip().startswith("LRA:")][-1].split()[1]
    return float(li), float(lr)


def mmss(t: float) -> str:
    return f"{int(t // 60)}:{t % 60:04.1f}".replace(".", ",")


def mide(capas, filas, fps, total, escenas_json: Path, tmp: Path) -> dict:
    mezcla = capas["voz"] + capas["musica"] + capas["ambiente"] + capas["sfx"]
    tmp.mkdir(parents=True, exist_ok=True)
    wav = tmp / "mezcla.wav"
    import soundfile as sf
    sf.write(wav, mezcla, SR, subtype="FLOAT")
    I, LRA = ebur(wav)
    data = json.loads(escenas_json.read_text(encoding="utf-8"))
    db_m = nivel_db(capas["musica"])
    db_v = nivel_db(capas["voz"])
    db_x = nivel_db(mezcla)
    db_a = nivel_db(capas["ambiente"])
    t_db = np.arange(len(db_m)) * 0.1 + 0.2
    sube = subidas(db_m)
    por = []
    for f in filas:
        e = f["e"]
        a, b = f["inicio"] / fps, (f["inicio"] + f["frames"]) / fps
        ia, ib = int(a * SR), int(b * SR)
        voz = capas["voz"][ia:ib]
        mus = capas["musica"][ia:ib]
        sel = (t_db >= a) & (t_db < b)
        hay_voz = db_v[sel] > -45
        hay_mus = db_m[sel] > -60
        # LUFS de la música en las ventanas de 0,4 s con voz (y sin voz)
        def lufs_donde(mask):
            idx = np.where(mask)[0]
            if not len(idx):
                return None
            partes = [mus[int((t_db[sel][k] - 0.2 - a) * SR):int((t_db[sel][k] + 0.2 - a) * SR)] for k in idx[::4]]
            partes = [p for p in partes if len(p)]
            if not partes:
                return None
            x = np.concatenate(partes)
            v_ = lufs(x)
            return None if v_ <= -69 else round(v_, 1)
        lv = lufs(voz)
        m_voz = lufs_donde(hay_voz & hay_mus)
        m_sin = lufs_donde(~hay_voz & hay_mus)
        # el ambiente (mesa o mundo), con y sin voz, medido igual que la música
        amb = capas["ambiente"][ia:ib]
        hay_amb = db_a[sel] > -75
        def lufs_amb(mask):
            idx = np.where(mask)[0]
            if not len(idx):
                return None
            partes = [amb[int((t_db[sel][k] - 0.2 - a) * SR):int((t_db[sel][k] + 0.2 - a) * SR)] for k in idx[::2]]
            partes = [p for p in partes if len(p)]
            if not partes:
                return None
            x = np.concatenate(partes)
            v_ = lufs(x)
            return None if v_ <= -69 else round(v_, 1)
        a_voz_l, a_sin_l = lufs_amb(hay_voz & hay_amb), lufs_amb(~hay_voz & hay_amb)
        por.append({"escena": e["id"], "empieza": mmss(a), "dura": round(b - a, 1), "voz_lufs": round(lv, 1),
                    "musica_bajo_voz_lufs": m_voz, "musica_sin_voz_lufs": m_sin,
                    "voz_sobre_musica_db": None if m_voz is None else round(lv - m_voz, 1),
                    "cobertura_musica": round(float(hay_mus.mean()) * 100), "subidas_8db": sum(1 for s in sube if a <= s < b),
                    "ambiente_bajo_voz_lufs": a_voz_l, "ambiente_sin_voz_lufs": a_sin_l, "cobertura_ambiente": round(float(hay_amb.mean()) * 100),
                    "efectos": sum(1 for ev in capas.get("_eventos", []) if ev[1] == e["id"]),
                    "estado": e.get("estado_musica")})
    # huecos: mezcla bajo −55 dBFS durante 0,3 s o más
    bajo = db_x < -55
    huecos, i = [], 0
    while i < len(bajo):
        if bajo[i]:
            k = i
            while k < len(bajo) and bajo[k]:
                k += 1
            if (k - i) * 0.1 >= 0.3:
                t = t_db[i]
                esc = next(f["e"]["id"] for f in filas if f["inicio"] / fps <= t < (f["inicio"] + f["frames"]) / fps + 1)
                huecos.append({"desde": mmss(t), "dura_s": round((k - i) * 0.1, 1), "escena": esc})
            i = k
        else:
            i += 1
    # tarjeta final: los últimos 10 s
    ult = capas["musica"][-int(10 * SR):]
    tarjeta = {"musica_ultimos_10s_lufs": round(lufs(ult), 1), "musica_ultimo_segundo_dbfs": round(float(nivel_db(capas["musica"][-SR:], 0.4, 0.1).max()), 1)}
    # silencio declarado
    sil = []
    for f in filas:
        au = f["e"].get("audio") or {}
        if au.get("silencio"):
            bts = f["e"]["beats"]
            a = f["inicio"] / fps + bts[au["silencio"]["desde_beat"]]
            b = f["inicio"] / fps + bts[au["silencio"]["hasta_beat"]]
            x = mezcla[int(a * SR):int(b * SR)]
            antes = capas["musica"][int((a - 3) * SR):int(a * SR)]
            sil.append({"escena": f["e"]["id"], "desde": mmss(a), "dura_s": round(b - a, 2), "mezcla_max_dbfs": round(float(nivel_db(x).max()), 1),
                        "musica_3s_antes_lufs": round(lufs(antes), 1)})
    # cada subida, con su causa: una entrada desde la ausencia, un respiro o una pausa larga de la voz (decididas), o la dinámica de la pista
    detalle = []
    for t in sube:
        k = int((t - 0.2) / 0.1)
        previo = db_m[max(0, k - 10):k + 1]
        f = next(f for f in filas if f["inicio"] / fps - f["j"] / fps <= t < (f["inicio"] + f["frames"]) / fps + 0.6)
        ts = t - f["inicio"] / fps
        resp = []
        acum = 0.0
        for en, du in f["rs"]:
            resp.append((f["ret"] + en + acum, f["ret"] + en + acum + du))
            acum += du
        sin_voz = db_v[int(t / 0.1):int((t + 1.5) / 0.1)]
        if previo.min() < -60:
            causa = "entrada"
        elif any(a - 1.5 <= ts <= b for a, b in resp):   # la pausa que desemboca en un respiro de montaje es parte de él
            causa = "respiro"
        elif len(sin_voz) and (sin_voz < -45).all():
            causa = "pausa larga"
        else:
            causa = "dentro de la frase"
        detalle.append({"t": mmss(t), "escena": f["e"]["id"], "s_escena": round(ts, 1), "causa": causa})
    # los efectos: ningún pico sobre −6 dBFS; ninguno encima de una palabra a menos de 6 dB de la voz (ventanas de 100 ms)
    # (salvo las excepciones declaradas en `sonido_spotting.PICO_EXCEPCION`, que se informan aparte mientras no pasen de su pico)
    from sonido_spotting import PICO_EXCEPCION
    picos, excepciones, tapan = [], [], []
    db_v100 = nivel_db(capas["voz"], 0.1, 0.05)
    for t0, sid, nombre, en, y in capas.get("_eventos", []):
        pk = 20 * math.log10(float(np.abs(y).max()) + 1e-9)
        if nombre in PICO_EXCEPCION and pk > -6:
            tope, motivo = PICO_EXCEPCION[nombre]
            (excepciones if pk <= tope + 0.3 else picos).append({"escena": sid, "en": en, "efecto": nombre, "pico_dbfs": round(pk, 1), "tope": tope, "motivo": motivo})
        elif pk > -6:
            picos.append({"escena": sid, "en": en, "efecto": nombre, "pico_dbfs": round(pk, 1)})
        d_e = nivel_db(y, 0.1, 0.05)
        k0 = int(t0 / 0.05)
        peor = None
        for k_, v_ in enumerate(d_e):
            kk = k0 + k_
            if kk >= len(db_v100):
                break
            if db_v100[kk] > -40 and v_ > db_v100[kk] - 6:
                m_ = round(float(v_ - db_v100[kk]), 1)
                if peor is None or m_ > peor[1]:
                    peor = (round(en + k_ * 0.05 + 0.05, 2), m_)
        if peor:
            tapan.append({"escena": sid, "en": en, "efecto": nombre, "s_escena": peor[0], "efecto_sobre_voz_db": peor[1]})
    return {"efectos_pico_sobre_6db": picos, "efectos_pico_excepcion": excepciones, "efectos_tapan_voz": tapan, "efectos_total": len(capas.get("_eventos", [])),
            "subidas_detalle": detalle, "lufs_integrado": I, "lra": LRA, "duracion": mmss(total / fps), "subidas_8db": len(sube),
            "subidas_por_minuto": round(len(sube) / (total / fps / 60), 2), "subidas_en": [mmss(s) for s in sube],
            "escenas": por, "huecos": huecos, "tarjeta_final": tarjeta, "silencio": sil}


def exporta_mp3(x: np.ndarray, ruta: Path, kbps: int = 192):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", f"{kbps}k", str(ruta)],
                   input=np.clip(x, -1, 1).astype(np.float32).tobytes(), check=True)


if __name__ == "__main__":
    args = sys.argv[1:]
    video = args[0]
    ej = Path(args[args.index("--escenas") + 1]) if "--escenas" in args else HIST / "videos" / video / "escenas.json"
    capas, filas, fps, total = reconstruye(video, ej)
    out = Path(args[args.index("--exportar") + 1]) if "--exportar" in args else None
    if "--medir" in args:
        tmp = (out or HIST / "out" / "mezcla_tmp")
        r = mide(capas, filas, fps, total, ej, tmp)
        nombre = args[args.index("--nombre") + 1] if "--nombre" in args else "medidas"
        (tmp / f"{nombre}.json").write_text(json.dumps(r, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"{video}: {r['lufs_integrado']} LUFS, LRA {r['lra']} LU, {r['duracion']}; subidas de 8 dB o más: {r['subidas_8db']} ({r['subidas_por_minuto']}/min)")
        for e in r["escenas"]:
            print(f"  {e['escena']} {e['empieza']:>8} voz {e['voz_lufs']:6.1f}  música bajo voz {e['musica_bajo_voz_lufs']}  sin voz {e['musica_sin_voz_lufs']}"
                  f"  voz/música {e['voz_sobre_musica_db']} dB  cobertura {e['cobertura_musica']} %  subidas {e['subidas_8db']}")
        from collections import Counter
        print("  subidas por causa:", dict(Counter(d["causa"] for d in r["subidas_detalle"])))
        for e in r["escenas"]:
            print(f"  {e['escena']} ambiente bajo voz {e['ambiente_bajo_voz_lufs']}  sin voz {e['ambiente_sin_voz_lufs']}  cobertura {e['cobertura_ambiente']} %  efectos {e['efectos']}")
        print(f"  efectos: {r['efectos_total']}; pico sobre −6 dBFS: {r['efectos_pico_sobre_6db']}; excepciones declaradas: {[(x['escena'], x['en'], x['efecto'], x['pico_dbfs']) for x in r['efectos_pico_excepcion']]}; encima de la voz (< 6 dB): {r['efectos_tapan_voz']}")
        print("  huecos (< −55 dBFS, ≥ 0,3 s):", r["huecos"])
        print("  tarjeta final:", r["tarjeta_final"])
        print("  silencio:", r["silencio"])
        (tmp / "mezcla.wav").unlink(missing_ok=True)
    if out and "--exportar" in args and "--sin-mp3" not in args:
        out.mkdir(parents=True, exist_ok=True)
        mezcla = capas["voz"] + capas["musica"] + capas["ambiente"] + capas["sfx"]
        exporta_mp3(mezcla, out / "mezcla-audio.mp3")
        print("  →", out / "mezcla-audio.mp3")
        if "--extractos" in args:
            for nombre, a in json.loads(args[args.index("--extractos") + 1]).items():
                exporta_mp3(mezcla[int(a * SR):int((a + 30) * SR)], out / f"{nombre}.mp3")
                print("  →", out / f"{nombre}.mp3")
