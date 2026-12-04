"""Efectos y ambientes con spotting: el mundo entra con la cámara, la mesa se oye seca, los efectos genéricos del motor se vuelven
sonidos reales. Lo usa el constructor de sonido de cada video (el primero: `videos/005-la-plata-y-el-mercurio/sonido_construir.py`,
sonido v2 del 3 de diciembre de 2026) y `animatic_construir.py` del mismo video, que lo aplica al regenerar `escenas.json`.

Es el mismo método que `musica_spotting.py` (la música v2): el plan de cada escena es DATOS anclados al texto de la voz
(`narracion_tiempos.json`, `voz_palabras.json`) o a la entrada y la salida de la cámara de una ventana (las `tomas` que escribe el
motor del riel), nunca a un segundo escrito a mano. Si un ancla ya no está, el constructor falla en vez de adivinar.

Tres capas (concepto de `auditoria_sonido_2026-12-03.md` §3: «El expediente se oye seco; el mundo se oye cuando entramos en él»):

- **La mesa**: el tono de sala (`13-tono-sala-mesa`) a −45 LUFS, en todo el corcho; se aparta cuando entra el mundo.
- **El mundo**: un ambiente de Higgsfield por ventana (−30 LUFS, CLAUDE.md §6), que entra 12 cuadros antes que la cámara (corte J) y
  sale 15 cuadros después de que la cámara empieza a salir (corte L). Va en `audio.ambientes` con sus beats (`ambN_d`, `ambN_h`) y lo
  reproduce el motor (`MezclaEscena.tsx`) en bucle, con el ducking de −8 dB bajo la voz (`duck_ambiente_db`).
- **Los efectos**: `props.sfx` de cada escena. Los genéricos del motor (`tic`, `hoja`, `pluma`, `golpe`, `sello`, `monedas`) se
  reemplazan aquí por las variantes de Higgsfield (nunca dos iguales seguidas, con semilla); los de sincronía los pide el plan.

Los niveles de los efectos se fijan por categoría (`OBJETIVO`: el máximo del nivel en ventanas de 400 ms, en dBFS) con el archivo
medido, y ningún efecto pasa de −6 dBFS de pico. Los ambientes se preparan como bucles sin costura (fundido cruzado de su cola sobre
su cabeza) y se normalizan a −30 LUFS: el motor los repite con `loop`.
"""
from __future__ import annotations

import hashlib
import json
import math
import random
import re
import subprocess
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

from musica_spotting import SR, decodifica, lufs

HIST = Path(__file__).resolve().parent.parent
AUDIO = HIST / "public" / "compartido" / "audio"
SFX_DIR, AMB_DIR = AUDIO / "sfx", AUDIO / "ambiente"
FPS = 30
J_S, L_S = 12 / FPS, 15 / FPS            # los cortes J y L del canal (CLAUDE.md §6)
RAMPA = 0.5                               # rampa por defecto de un ambiente (la de MezclaEscena.tsx: 15 cuadros)
AMB_LUFS = -30.0                          # los ambientes del mundo (CLAUDE.md §6)
MESA_LUFS = -45.0                         # el tono de sala de la mesa (auditoría §5, pedido 13)
MESA = "higgsfield/13-tono-sala-mesa"
PICO_MAX = -6.2                           # ningún efecto pasa de −6 dBFS de pico (0,2 dB de margen por el redondeo del volumen)
VOL_MAX = 1.0                             # Remotion: volumen de 0 a 1
# las excepciones declaradas al tope de −6 dBFS: nombre del efecto → (pico máximo, motivo). La medición del episodio
# (`mezcla_audio.py --medir`) las informa aparte, como decisión y no como error, mientras no pasen de su pico
PICO_EXCEPCION = {
    "higgsfield/45-derrumbe-1786": (-3.2, "el derrumbe de 1786 (ESC 8) es lo más fuerte del episodio en efectos: «estrepitoso y fuerte», "
                                          "pico hasta −3 dBFS (decisión de Gerson del 3 de diciembre de 2026)"),
}

GENERICOS = ("tic", "hoja", "pluma", "golpe", "carpeta", "sello", "monedas")
H = "higgsfield/"
FAMILIAS = {
    "hoja": [H + f"33-hoja-{c}" for c in "abcdef"],
    "chinche": [H + f"34-chinche-{c}" for c in "abcde"],
    "clic": [H + f"35-clic-madera-{c}" for c in "abcd"],
    "pluma": [H + f"36-pluma-{c}" for c in "abcd"],
    "sello": [H + f"37-sello-{c}" for c in "abc"],
    "monedas": [H + "17-monedas-madera-a"],
}
SELLO_SECO = H + "37-sello-d-seco"
GOLPE = H + "35-clic-madera-d"            # el genérico `golpe` del motor
E3 = "@003-la-deuda-defraudada/higgsfield/"
# Las variantes propias de cada episodio (recursos_sonido_2026-12-04.md §2.3 del Ep. 3). El Ep. 1 es el de por defecto;
# `usa_video("003-…")` cambia las familias, el sello seco y el golpe antes de construir el sonido de ese episodio.
FAMILIAS_VIDEO = {
    "003-la-deuda-defraudada": {
        "familias": {
            "hoja": [E3 + "hoja-fina-limpio", E3 + "folio-abre", E3 + "carta-desdobla"],
            "chinche": [H + f"34-chinche-{c}" for c in "abcde"],
            "clic": [H + f"35-clic-madera-{c}" for c in "abcd"],
            "pluma": [E3 + "pluma-firma-limpio"],
            "sello": [E3 + "sello-acta"],
            "monedas": [H + "17-monedas-madera-a"],
        },
        "sello_seco": E3 + "sello-acta",
        "golpe": E3 + "e3-03-pila-asienta",
    },
}
_FAMILIAS_EP1 = {k: list(v) for k, v in FAMILIAS.items()}
VIDEO = None


def usa_video(video: str | None) -> None:
    """Elige las familias de genéricos del episodio (None o uno sin entrada: las del Ep. 1). Se llama al empezar su `sonido_construir.py`."""
    global SELLO_SECO, GOLPE, VIDEO
    cfg = FAMILIAS_VIDEO.get(video or "")
    FAMILIAS.clear()
    FAMILIAS.update({k: list(v) for k, v in (cfg["familias"] if cfg else _FAMILIAS_EP1).items()})
    SELLO_SECO = cfg["sello_seco"] if cfg else H + "37-sello-d-seco"
    GOLPE = cfg["golpe"] if cfg else H + "35-clic-madera-d"
    VIDEO = video
# el nivel de cada categoría: el máximo del nivel en ventanas de 400 ms, en dBFS (la voz, mientras habla, anda en −20 de mediana)
OBJETIVO = {
    "mesa": -35.0,      # papel, chinche, clic, pluma: la gramática seca del expediente (las genéricas andaban en −33 a −37)
    "sello": -29.0,     # los sellos de las actas (los genéricos, −30)
    "mundo": -28.0,     # los efectos de sincronía del mundo de una ventana
    "mascota": -32.0,   # foley de las mascotas: chico, cercano
    "motivo": -26.0,    # el crujido de la roca (el motivo del episodio)
    "golpe": -26.0,     # los puntos de sincronización fuertes (el punzón en el respiro, el retumbo)
    "tenue": -36.0,     # lo que casi no se oye (el roce de las siluetas, el vapor de fondo)
    "derrumbe": -14.0,  # el derrumbe de 1786, en el respiro: lo más fuerte del episodio (su pico, en PICO_EXCEPCION)
}
JITTER_DB = 1.5        # variación con semilla de la gramática de la mesa (auditoría §5, 33: ±2 dB como máximo)


# ───────────────────────── archivos ─────────────────────────
_MED: dict[str, dict] = {}


def _del_video(nombre: str) -> Path | None:
    """`@<video>/<ruta>` → public/videos/<video>/sonido/<ruta>.mp3 (los efectos y ambientes propios de un episodio). Misma convención
    que `src/estilo/recursos.ts`. Sin `@`, el nombre es de la biblioteca compartida."""
    if not nombre.startswith("@"):
        return None
    video, _, ruta = nombre[1:].partition("/")
    if not video or not ruta:
        raise SystemExit(f"nombre de sonido mal formado: {nombre!r} (se espera @<video>/<ruta>)")
    return HIST / "public" / "videos" / video / "sonido" / f"{ruta}.mp3"


def ruta_sfx(nombre: str) -> Path:
    return _del_video(nombre) or SFX_DIR / f"{nombre}.mp3"


def ruta_amb(nombre: str) -> Path:
    return _del_video(nombre) or AMB_DIR / f"{nombre}.mp3"


def nivel400(x: np.ndarray) -> float:
    """Máximo del nivel RMS en ventanas de 400 ms (dBFS); un archivo más corto cuenta como una ventana con ceros."""
    m = x.mean(1).astype(np.float64)
    w = int(0.4 * SR)
    if len(m) < w:
        m = np.concatenate([m, np.zeros(w - len(m))])
    c = np.concatenate([[0], np.cumsum(m ** 2)])
    e = (c[w:] - c[:-w]) / w
    return float(10 * math.log10(e.max() + 1e-12))


def mide(ruta: Path) -> dict:
    k = str(ruta)
    if k not in _MED:
        x = decodifica(ruta)
        _MED[k] = {"dura": round(len(x) / SR, 3), "nivel400": round(nivel400(x), 2), "pico": round(20 * math.log10(float(np.abs(x).max()) + 1e-9), 2),
                   "lufs": round(lufs(x), 2) if len(x) >= SR * 0.5 else None}
    return _MED[k]


def volumen(nombre: str, categoria: str, db: float = 0.0) -> float:
    """Volumen de un efecto para que llegue al nivel de su categoría (+ `db`), sin pasar de −6 dBFS de pico ni de 1."""
    if nombre in GENERICOS or not ruta_sfx(nombre).exists():
        raise SystemExit(f"no existe el efecto {nombre} ({ruta_sfx(nombre).relative_to(HIST)})")
    m = mide(ruta_sfx(nombre))
    g = OBJETIVO[categoria] + db - m["nivel400"]
    g = min(g, PICO_EXCEPCION.get(nombre, (PICO_MAX,))[0] - m["pico"], 20 * math.log10(VOL_MAX))
    return round(10 ** (g / 20), 3)


def nivel_ambiente(nombre: str, objetivo: float = AMB_LUFS) -> float:
    m = mide(ruta_amb(nombre))
    return round(10 ** ((objetivo - m["lufs"]) / 20), 3)


_AMB: dict[str, np.ndarray] = {}


def nivel_tramo(nombre: str, desde: float, hasta: float, objetivo: float = AMB_LUFS) -> float:
    """Como `nivel_ambiente`, pero medido en el pedazo del archivo que de verdad suena (`desde`/`hasta` en segundos del ARCHIVO; el
    bucle arranca cuando abre su ventana: ver `ambientes_json`). Un ambiente parejo da lo mismo; uno
    desparejo (las aves de Quito: −25 LUFS a los 10 s y −44 a los 55 s) queda a −30 donde se oye, no en promedio."""
    if nombre not in _AMB:
        _AMB[nombre] = decodifica(ruta_amb(nombre))
    x = _AMB[nombre]
    n = len(x)
    a, b = int(desde * SR), int(hasta * SR)
    if b - a < 3 * SR:
        return nivel_ambiente(nombre, objetivo)
    idx = np.arange(a, b) % n
    return round(10 ** ((objetivo - lufs(x[idx])) / 20), 3)


# ───────────────────────── bucles sin costura ─────────────────────────
BUCLES = AMB_DIR / "higgsfield" / "bucles.json"


def _bucles_de(nombre: str) -> Path:
    """El registro de bucles: el compartido, o el de la carpeta de sonido del video si el ambiente es suyo (`@<video>/…`)."""
    return HIST / "public" / "videos" / nombre[1:].partition("/")[0] / "sonido" / "bucles.json" if nombre.startswith("@") else BUCLES


def prepara_bucle(nombre: str, cruce_s: float = 2.0) -> dict:
    """Deja el ambiente listo para el `loop` del motor: su cola se funde (potencia constante) sobre su cabeza, así el final empalma
    con el principio sin salto; se recorta lo que sobra y se normaliza a −30 LUFS. Se hace una sola vez por archivo (registro en
    `ambiente/higgsfield/bucles.json`, con la huella del resultado: si el archivo cambia, se vuelve a hacer)."""
    registro = _bucles_de(nombre)
    reg = json.loads(registro.read_text(encoding="utf-8")) if registro.exists() else {}
    ruta = ruta_amb(nombre)
    huella = hashlib.sha1(ruta.read_bytes()).hexdigest()[:16]
    if nombre in reg and reg[nombre].get("huella") == huella:
        return reg[nombre]
    x = decodifica(ruta, 44100).astype(np.float64)
    sr = 44100
    n = int(cruce_s * sr)
    if len(x) < 4 * n:
        n = len(x) // 6
    cuerpo = x[: len(x) - n].copy()
    cola = x[len(x) - n:]
    t = np.linspace(0, math.pi / 2, n)[:, None]
    cuerpo[:n] = cuerpo[:n] * np.sin(t) + cola * np.cos(t)          # potencia constante (señales no correlacionadas)
    import pyloudnorm as pyln
    L = pyln.Meter(sr).integrated_loudness(cuerpo)
    cuerpo *= 10 ** ((AMB_LUFS - L) / 20)                            # todos a −30: la mesa la baja con su `nivel`
    pk = float(np.abs(cuerpo).max())
    if pk > 0.95:
        raise SystemExit(f"{nombre}: el bucle normalizado pasa de −0,4 dBFS de pico; revisar")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f64le", "-ar", str(sr), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "128k", str(ruta)],
                   input=cuerpo.astype(np.float64).tobytes(), check=True)
    _MED.pop(str(ruta), None)
    m = mide(ruta)
    reg[nombre] = {"cruce_s": round(n / sr, 2), "dura_antes": round(len(x) / sr, 2), "dura": m["dura"], "lufs": m["lufs"], "pico": m["pico"],
                   "huella": hashlib.sha1(ruta.read_bytes()).hexdigest()[:16]}
    registro.write_text(json.dumps(reg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return reg[nombre]


# ───────────────────────── ventanas (entrada y salida de la cámara) ─────────────────────────
def ventanas(e: dict) -> dict[str, tuple[float, float]]:
    """Cuándo está la cámara dentro de cada ventana de la escena: {id: (entra, sale)} en segundos de escena. Entra con la toma
    «entra en la foto «pie»» que escribe el motor del riel; sale con la toma siguiente (la cámara deja la foto). Una ventana en la
    que la escena empieza adentro (`ya`) va desde 0 hasta la primera toma que la nombra al volver."""
    p = e["props"]
    tomas = sorted(p.get("tomas", []), key=lambda t: t["en"])
    out = {}
    for v in p.get("piezas", []):
        if v.get("tipo") != "ventana":
            continue
        pie = v["pie"]
        k = next((i for i, t in enumerate(tomas) if f"«{pie}»" in t.get("motivo", "") and ("entra en la foto" in t["motivo"] or "corte por coincidencia" in t["motivo"])), None)
        if k is not None:
            sig = next((t for t in tomas[k + 1:] if t["en"] > tomas[k]["en"] + 0.05), None)
            out[v["id"]] = (tomas[k]["en"], sig["en"] if sig else None)
        elif v.get("en", 0) < 0 and tomas and tomas[0].get("motivo", "").startswith("vuelve de la foto") and v["id"] in tomas[0]["motivo"].split(":")[-1].split(",")[0]:
            out[v["id"]] = (0.0, tomas[0]["en"])
    return out


# ───────────────────────── el plan ─────────────────────────
@dataclass
class Amb:
    """Un ambiente en la escena: `desde`/`hasta` en segundos de escena (None = desde el corte J / hasta el corte L)."""
    nombre: str
    desde: float | None
    hasta: float | None
    nivel: float = 1.0           # sobre el nivel que lo deja a −30 LUFS (o −45 la mesa)
    rampa: float = RAMPA
    motivo: str = ""


@dataclass
class Efe:
    """Un efecto de sincronía: `en` en segundos de escena."""
    nombre: str
    en: float
    cat: str
    motivo: str = ""
    db: float = 0.0
    dura: float | None = None


@dataclass
class PlanEscena:
    ambientes: list[Amb] = field(default_factory=list)
    efectos: list[Efe] = field(default_factory=list)
    # reemplazo de un genérico por su orden de aparición en la escena: (nombre genérico, k) → dict(nombre=…, cat=…, en=…, esperado=…)
    # o None para quitarlo (con su motivo en `quitados`)
    reglas: dict = field(default_factory=dict)
    quitados: dict = field(default_factory=dict)
    sello_seco: bool = False                 # ESC 8: todos los sellos iguales, secos y al mismo nivel (la anempatía)
    sin_efectos: list[tuple[float, float, str]] = field(default_factory=list)   # zonas donde no suena ningún efecto (golpes de la música, silencio)
    motivo: str = ""


def _baraja(familia: list[str], semilla: str, previo: str | None):
    """Elige de la familia sin repetir el anterior, con semilla."""
    rnd = random.Random(semilla)
    ops = [x for x in familia if x != previo] or familia
    return rnd.choice(ops)


def mapea(sid: str, sfx: list[dict], plan: PlanEscena, previo: dict | None = None) -> tuple[list[dict], list[dict]]:
    """Los efectos genéricos del motor → sonidos reales. Devuelve (efectos, informe). `previo` lleva, de una escena a otra, la
    última variante usada de cada familia (nunca dos iguales seguidas)."""
    previo = previo if previo is not None else {}
    gen = sorted([s for s in sfx if s.get("de", s["nombre"]) in GENERICOS and s.get("de") != "sonido"], key=lambda s: s["en"])
    vistos: dict[str, int] = {}
    out, inf = [], []
    tics = [s["en"] for s in gen if s.get("de", s["nombre"]) == "tic"]
    for s in gen:
        g = s.get("de", s["nombre"])
        k = vistos.get(g, 0)
        vistos[g] = k + 1
        en = s["en"]
        regla = plan.reglas.get((g, k), "—")
        if regla is None:
            inf.append({"de": g, "k": k, "en": en, "queda": None, "motivo": plan.quitados.get((g, k), "")})
            continue
        if isinstance(regla, dict):
            esp = regla.get("esperado")
            if esp is not None and abs(esp - en) > 0.6:
                raise SystemExit(f"{sid}: el {g} n.º {k} está en {en:.2f} s y el plan lo esperaba en {esp:.2f} s (¿cambió el motor?)")
            nombre, cat, en = regla["nombre"], regla["cat"], regla.get("en", en)
            db, dura = regla.get("db", 0.0), regla.get("dura")
        else:
            dura = None
            db = (random.Random(f"{sid}-{g}-{k}").random() * 2 - 1) * JITTER_DB
            if g == "hoja":
                fam, cat = "hoja", "mesa"
            elif g == "pluma":
                fam, cat = "pluma", "mesa"
            elif g == "tic":
                rafaga = any(t != en and abs(t - en) < 1.2 for t in tics)
                fam, cat = ("clic", "mesa") if rafaga else ("chinche", "mesa")
            elif g == "sello":
                fam, cat = "sello", "sello"
            elif g == "monedas":
                fam, cat = "monedas", "mundo"
            elif g == "golpe":
                fam, cat = None, "mesa"
            else:
                fam, cat = None, None
            if g == "sello" and plan.sello_seco:
                nombre, db = SELLO_SECO, 0.0
            elif g == "carpeta":
                # no hay carpeta de Higgsfield: queda la genérica (la carpeta que cruza el cuadro con el acta), a su volumen
                out.append({"en": en, "nombre": "carpeta", "volumen": s.get("volumen", 0.45), "de": "carpeta"})
                inf.append({"de": g, "k": k, "en": en, "queda": "carpeta"})
                continue
            elif g == "golpe":
                nombre, db = GOLPE, 0.0
            else:
                nombre = _baraja(FAMILIAS[fam], f"{sid}-{g}-{k}", previo.get(fam))
                previo[fam] = nombre
        if any(a <= en <= b for a, b, _ in plan.sin_efectos):
            z = next(m for a, b, m in plan.sin_efectos if a <= en <= b)
            inf.append({"de": g, "k": k, "en": en, "queda": None, "motivo": f"zona sin efectos: {z}"})
            continue
        e = {"en": round(en, 2), "nombre": nombre, "volumen": volumen(nombre, cat, db), "de": g}
        if dura:
            e["dura"] = dura
        out.append(e)
        inf.append({"de": g, "k": k, "en": en, "queda": nombre})
    for f in plan.efectos:
        if any(a <= f.en <= b for a, b, _ in plan.sin_efectos):
            raise SystemExit(f"{sid}: el efecto {f.nombre} ({f.en:.2f} s) cae en una zona sin efectos")
        e = {"en": round(f.en, 2), "nombre": f.nombre, "volumen": volumen(f.nombre, f.cat, f.db), "de": "sonido"}
        if f.dura:
            e["dura"] = f.dura
        out.append(e)
    out.sort(key=lambda s: s["en"])
    return out, inf


def ambientes_json(sid: str, plan: PlanEscena, dur: float, j: float = 0.0) -> tuple[list[dict], dict]:
    """`audio.ambientes` y los beats que usan (`ambN_d`, `ambN_h`): un beat por borde que cae dentro de la escena. El nivel se mide
    en el tramo del archivo que suena en esa ventana (`nivel_tramo`)."""
    amb, beats = [], {}
    for k, a in enumerate(plan.ambientes):
        d_, h_ = max(0.0, a.desde or 0.0), min(dur, a.hasta if a.hasta is not None else dur)
        # el bucle arranca cuando abre su ventana, menos la rampa (MezclaEscena.tsx y mezcla_audio.py): segundo `t` de la escena =
        # segundo `t + j − arranque` del archivo; sin `desde`, arranca con la escena (arranque 0)
        arranque = max(0.0, j + (round(a.desde, 2) if a.desde > 0.01 else 0.0) - a.rampa) if a.desde is not None else 0.0
        base = nivel_tramo(a.nombre, d_ + j - arranque, h_ + j - arranque, MESA_LUFS if a.nombre == MESA else AMB_LUFS)
        x = {"nombre": a.nombre, "nivel": round(min(VOL_MAX, base * a.nivel), 3)}
        if a.desde is not None and a.desde > 0.01:
            beats[f"amb{k}_d"] = round(a.desde, 2)
            x["desde_beat"] = f"amb{k}_d"
        elif a.desde is not None:
            beats[f"amb{k}_d"] = 0.0
            x["desde_beat"] = f"amb{k}_d"
        if a.hasta is not None and a.hasta < dur - 0.01:
            beats[f"amb{k}_h"] = round(max(0.0, a.hasta), 2)
            x["hasta_beat"] = f"amb{k}_h"
        if abs(a.rampa - RAMPA) > 1e-3:
            x["rampa_s"] = round(a.rampa, 2)
        amb.append(x)
    return amb, beats


# ───────────────────────── que ningún efecto tape una palabra ─────────────────────────
TAPA_MARGEN_DB = 8.0   # sobre una palabra, el efecto queda 8 dB o más bajo la voz (la medición avisa desde 6; 2 dB de margen)
TAPA_MAX_DB = 12.0     # no se baja más que esto: si hiciera falta más, el efecto está mal puesto y se informa


def _n100(m: np.ndarray, paso: float = 0.05) -> np.ndarray:
    """Nivel RMS (dBFS) en ventanas de 100 ms cada `paso`, como `nivel_db(x, 0.1, 0.05)` de mezcla_audio.py."""
    w, h = int(0.1 * SR), int(paso * SR)
    n = max(0, (len(m) - w) // h)
    c = np.concatenate([[0], np.cumsum(m.astype(np.float64) ** 2)])
    return 10 * np.log10((c[np.arange(n) * h + w] - c[np.arange(n) * h]) / w + 1e-12)


_DEC: dict[str, np.ndarray] = {}


def cuida_voz(esc, sfx: list[dict], inicio: float = 0.0, fps: int = 30) -> tuple[dict, list[dict]]:
    """Baja cada efecto que quedaría a menos de TAPA_MARGEN_DB de la voz mientras ella habla (ventanas de 100 ms con la voz sobre
    −40 dBFS), con la misma rejilla que la medición del episodio (`mezcla_audio.py`: ventanas del efecto desde su comienzo, de la
    voz cada 50 ms desde el comienzo del episodio; `inicio` = segundo del episodio donde empieza la escena). Toca `volumen` en
    `sfx` y devuelve ({"nombre@en": dB o "quitado"}, [los que ni bajando TAPA_MAX_DB quedan bien])."""
    P = 0.01
    v = _n100(esc.voz_audio.mean(1), P)   # voz en segundos de escena, cada 10 ms
    ajustes, malos = {}, []
    for s in sfx:
        r = ruta_sfx(s["nombre"])
        if s["nombre"] in GENERICOS or not r.exists():
            continue
        if s["nombre"] not in _DEC:
            _DEC[s["nombre"]] = decodifica(r).mean(1)
        y = _DEC[s["nombre"]] * s["volumen"]
        if s.get("dura") is not None:
            y = y[: int(max(12, round(s["dura"] * fps)) / fps * SR)]
        d = _n100(y)
        t0 = round(inicio * fps + round(s["en"] * fps)) / fps   # segundo del episodio
        k0 = int(t0 / 0.05)
        exceso = -99.0
        for k, x in enumerate(d):
            iv = int(round(((k0 + k) * 0.05 - inicio) / P))
            if iv >= len(v):
                break
            if iv >= 0 and v[iv] > -40:
                exceso = max(exceso, x - (v[iv] - TAPA_MARGEN_DB))
        if exceso > TAPA_MAX_DB and any(s["nombre"] in FAMILIAS[f] for f in ("hoja", "pluma", "chinche", "clic")):
            # un efecto de mesa del motor (hoja, pluma, tic) que cae encima de la voz y ni bajando 12 dB deja de taparla: sobra
            ajustes[f"{s['nombre']}@{s['en']:.2f}"] = "quitado"
            continue
        if exceso > 0:
            g = round(-min(exceso, TAPA_MAX_DB), 1)
            s["volumen"] = round(s["volumen"] * 10 ** (g / 20), 3)   # la misma cuenta que hace `aplica`
            ajustes[f"{s['nombre']}@{s['en']:.2f}"] = g
            if exceso > TAPA_MAX_DB:
                malos.append({"en": s["en"], "nombre": s["nombre"], "exceso_db": round(exceso, 1)})
    sfx[:] = [s for s in sfx if ajustes.get(f"{s['nombre']}@{s['en']:.2f}") != "quitado"]
    return ajustes, malos


def aplica(e: dict, sonido: dict, previo: dict | None = None) -> None:
    """Vuelca el sonido v2 de una escena en su dict de `escenas.json`: los ambientes (con sus beats) y los efectos (los genéricos
    del motor que traiga `props.sfx`, mapeados de nuevo con las reglas guardadas, más los de sincronía). Idempotente: los efectos
    que ya se habían mapeado traen `de` con su nombre genérico, y los de sincronía (`de: "sonido"`) se reponen desde el plan."""
    s = sonido.get(e["id"])
    if not s:
        return
    plan = PlanEscena(reglas={(g, int(k)): v for g, d in s["reglas"].items() for k, v in d.items()},
                      quitados={(g, int(k)): v for g, d in s.get("quitados", {}).items() for k, v in d.items()},
                      sello_seco=s.get("sello_seco", False), sin_efectos=[tuple(z) for z in s.get("sin_efectos", [])])
    plan.efectos = [Efe(**f) for f in s["efectos"]]
    sfx, _ = mapea(e["id"], e["props"].get("sfx", []), plan, previo)
    # lo que cuida_voz bajó (o quitó) al construir, para no tapar una palabra (sonido_construir.py lo guarda en `ajustes_voz`)
    aj = s.get("ajustes_voz", {})
    sfx = [x for x in sfx if aj.get(f"{x['nombre']}@{x['en']:.2f}") != "quitado"]
    for x in sfx:
        g = aj.get(f"{x['nombre']}@{x['en']:.2f}")
        if g is not None:
            x["volumen"] = round(x["volumen"] * 10 ** (g / 20), 3)
    e["props"]["sfx"] = sfx
    for b in [b for b in e.get("beats", {}) if b.startswith("amb")]:
        del e["beats"][b]
    e.setdefault("beats", {}).update(s["beats"])
    e.setdefault("audio", {})["ambientes"] = s["ambientes"]
