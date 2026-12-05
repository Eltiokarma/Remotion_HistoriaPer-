"""Música v3 del Ep. 2 (5 de diciembre de 2026): continua, de punta a punta, con la biblioteca común de la serie.

    python3 historia/videos/002-saqueo-patriota/musica_construir.py            → monta todo y actualiza escenas.json
    python3 historia/videos/002-saqueo-patriota/musica_construir.py --medir    → además reconstruye la mezcla y la mide (huecos, ducking, LUFS, repetidos)
    python3 historia/videos/002-saqueo-patriota/musica_construir.py --v4 [--medir]
        → MÚSICA v4 (5-dic-2026, pedido de Gerson): la familia A de la biblioteca con `ep2-recorrido_v1` de columna (plan: `musica_v4_2026-12-05.md`).
          Escribe sNN-m4*.mp3, musica_v4.json, musica_v4_piezas.json (mismo formato que musica_v2.json) y musica_v4_medidas.json. NO toca musica_v2.json
          ni escenas.json (el animatic sigue leyendo la v3 hasta que Gerson decida), y la v3 se sigue construyendo sin la bandera.

Mismo método que el Ep. 1 (`005-…/musica_construir.py`, nivel de `producir-episodio/NIVEL_EP1.md`, A10–A12):

- La música es UNA línea de tiempo del episodio (cada tramo es una pista con su segundo de pista en cada instante: `tp = G + k`, G =
  segundo del episodio) y `reparte()` la corta por escenas. Lo que cruza un corte entre dos escenas sale en la A y entra en la B al mismo
  estado (suma constante); ninguna envolvente cambia a menos de 0,6 s de un corte y ningún fundido cruzado pisa un corte.
- Los empalmes entre pistas son fundidos cruzados de potencia constante de 4 a 6 s que empiezan en un compás de la pista que sale, y la
  que entra pone en ese instante uno de sus propios compases (`scripts/musica_compas.py`): el pulso no se rompe. Todo es inferido de la
  señal; nadie lo ha oído.
- Las anclas son TEXTO de la voz (`narracion_tiempos.json` y `voz_palabras.json`, a través de `scripts/musica_spotting.py`): si la voz
  se regraba (s09 va a regrabarse con una frase nueva sobre la ley de Castilla), se vuelve a correr y todo cae en su lugar; si un texto
  ya no está, o una pista se queda corta para su tramo, el constructor falla en vez de adivinar.
- Ningún tramo de una pista suena dos veces en el episodio (se comprueba al construir) y no se toman dos pistas que son recortes de la
  misma música (tabla `FAMILIA`).
- Ducking por frase, tope de 5 dB en las pausas, fundidos, silencio declarado y piezas ≤ 2 MB: `scripts/musica_spotting.py`.
  Bajo la voz la música queda de 21 a 23 dB por debajo de ella; `escenas.json` lleva `duck_db: -22` solo como declaración (las piezas son
  `mezcla: pista` y el motor no las vuelve a bajar).
- El único silencio es el de s03 (tras «y más cara»), que declara el animatic con `sil_desde`/`sil_hasta` (anclados al texto en
  `animatic_escenas.py`); la música está presente justo antes y vuelve con otra pista al terminar.

DE DÓNDE SALE LA MÚSICA: de los recortes MP3 de la biblioteca que viven en git (los Suno Pro del Prólogo, familia B de `musica/BIBLIOTECA.md`, y las pistas
sintetizadas del Prólogo y del 000, familia C, provisionales) y, DONDE EL MAESTRO QUEDÓ DEMOSTRADO, del WAV de Suno que Gerson pasó (`V01_mus-*`, en
`historia/musica/suno/drive/`, fuera de git y de R2). `musica_maestros.py` demuestra por correlación cruzada de la forma de onda qué WAV es el maestro de
qué MP3 y en qué desfase (`musica_maestros.json`); aquí esas pistas se leen del WAV puesto en el eje de tiempo de su MP3 (mismo segundo de pista que antes:
las rejillas de compás y los `tp` de las anclas siguen valiendo) y el resto sigue con su MP3. Los WAV de la familia A (`ep1-tension_v2`, `ep1-respiro_v1`,
`ep1-recorrido_v1`, `ep1-golpe_v1`, `ep1-rebelion_v1`, `ep1-cierre_v1`, `ep2-recorrido_v1`…) también están en esa carpeta pero ESTA pasada no los usa: el plan es
el mismo y cambiar una pista por otra sería rehacerlo. Sin los WAV a mano, todo cae a los MP3 con un aviso.

Orden de los constructores cuando cambia el animatic: `animatic_construir.py` → `musica_construir.py`.
"""
import json
import math
import subprocess
import sys
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import musica_compas as C  # noqa: E402
import musica_spotting as MS  # noqa: E402
from musica_spotting import Capa  # noqa: E402

VIDEO = "002-saqueo-patriota"
PUBV = HIST / "public" / "videos"
PUB = PUBV / VIDEO
SALIDA = PUB / "musica"
V4 = "--v4" in sys.argv             # música v4: familia A de la biblioteca (ver el plan al final de este archivo)
VERSION = "m4" if V4 else "m3"      # sNN-m3.mp3 (o sNN-m3a.mp3, sNN-m3b.mp3 si la escena lleva varias piezas)
DRIVE = HIST / "musica" / "suno" / "drive"
REJILLAS = AQUI / ("musica_rejillas_v4.json" if V4 else "musica_rejillas.json")   # caché propia (la común, musica/rejillas.json, es de las pistas de Suno)

# nombre → (archivo dentro de public/videos, BPM aproximado para el detector de pulsos, familia de material)
PISTAS = {
    "tajadas":   ("001-el-hombre/musica/s00-tajadas.mp3", 70, "tajadas"),                  # Suno Pro, Prólogo: pulso frío, acorde grave que crece
    "pais":      ("001-el-hombre/musica/s03-pais-nuevo.mp3", 100, "pais"),                 # Suno Pro: pareja, abierta (sol mayor)
    "anim01":    ("003-la-deuda-defraudada/musica/s01-animatic.mp3", 100, "anim01"),       # montaje provisional de la biblioteca: cama de explicación
    "mecan":     ("000-quiroz/musica/s04-mecanismo.mp3", 100, "mecanismo"),                # sintetizada, 000: el mecanismo
    "ladeuda":   ("001-el-hombre/musica/s06-la-deuda.mp3", 75, "ladeuda"),                 # Suno Pro: la deuda (re mayor)
    "gener":     ("000-quiroz/musica/s03-generacion.mp3", 100, "generacion"),
    "puente":    ("001-el-hombre/musica/s06-puente.mp3", 50, "puente"),                    # Suno Pro: muy quieto
    "epoca":     ("001-el-hombre/musica/s03-epoca.mp3", 100, "epoca"),                     # colchón sostenido (meseta de 30 s)
    "cuenta":    ("000-quiroz/musica/s08-cuenta.mp3", 86, "cuenta"),                       # sintetizada: lenta, de cuenta
    "objec":     ("000-quiroz/musica/s07-objeciones.mp3", 86, "objeciones"),               # sintetizada: crece durante 70 s
    "aprend":    ("001-el-hombre/musica/s05-aprender-a-medir.mp3", 72, "aprender"),        # Suno Pro: calma, medida
    "medir":     ("001-el-hombre/musica/s05-medir.mp3", 100, "medir-p"),                   # sintetizada: pulsos parejos
    "capas":     ("001-el-hombre/musica/s04-capas.mp3", 75, "capas"),                      # Suno Pro: entran capas hasta una meseta fuerte
    "p6s07":     ("001-el-hombre/musica/s07-p6.mp3", 86, "p6s07"),                         # montaje del Prólogo: cama lenta con un pico
    "p6s08":     ("001-el-hombre/musica/s08-p6.mp3", 75, "p6s08"),
    "qmedir":    ("000-quiroz/musica/s05-medir.mp3", 100, "medir-q"),
    "p6s04":     ("001-el-hombre/musica/s04-p6.mp3", 67, "p6s04"),
    "pregunta":  ("000-quiroz/musica/s06-pregunta.mp3", 60, "pregunta"),                   # lenta; abre alta, baja y vuelve a subir
    "tres":      ("001-el-hombre/musica/s04-tres-velocidades.mp3", 67, "tres"),            # Suno Pro: sus primeros 10 s están mudos
    "serie":     ("000-quiroz/musica/s10-serie.mp3", 75, "serie"),
    "nadador":   ("001-el-hombre/musica/s02-nadador.mp3", 60, "nadador-p"),                # Suno Pro, Prólogo: abre baja y sostiene una meseta
    "hombre":    ("001-el-hombre/musica/s02-el-hombre.mp3", 80, "hombre"),                      # Suno Pro: continua, sin huecos (cierre de círculo)
    "tema":      ("001-el-hombre/musica/s07-tema.mp3", 75, "tema"),                        # el tema del canal (provisional): solo al final
}
if V4:
    # v4: la familia A (WAV de Suno en Drive; fuera de git) + tres pistas de apoyo de la v3 (`ladeuda` del Prólogo, `aprend` y el `tema` provisional)
    _A = {"tension": ("ep1-tension_v2.wav", 64, "ep1-tension_v2"), "respiro": ("ep1-respiro-v1.wav", 68, "ep1-respiro_v1"),
          "recorr": ("ep1-recorrido v1.wav", 76, "ep1-recorrido_v1"), "golpe": ("ep1-golpe_v1.wav", 61, "ep1-golpe_v1"),
          "rebel": ("ep1-rebelion_v1.wav", 56, "ep1-rebelion_v1"), "cierre": ("ep1-cierre_v1.wav", 58, "ep1-cierre_v1"),
          "ep2": ("ep2-recorrido_v1.wav", 76, "ep2-recorrido_v1")}
    PISTAS = {n: (str(DRIVE / f), bpm, n) for n, (f, bpm, _) in _A.items()} | {k: PISTAS[k] for k in ("ladeuda", "aprend", "tema")}
    if not REJILLAS.exists():       # siembra la caché con las rejillas ya medidas (común, para la familia A; la de la v3, para el resto): nada se recalcula
        _comun = json.loads((HIST / "musica" / "rejillas.json").read_text(encoding="utf-8"))
        _v3 = json.loads((AQUI / "musica_rejillas.json").read_text(encoding="utf-8"))
        _sem = {n: _comun[o] for n, (_, _, o) in _A.items()} | {k: v for k, v in _v3.items() if k in ("ladeuda", "ladeuda@wav", "aprend", "tema")}
        REJILLAS.write_text(json.dumps(_sem, ensure_ascii=False) + "\n", encoding="utf-8")
RUTA = {n: PUBV / v[0] for n, v in PISTAS.items()}
BPM = {n: v[1] for n, v in PISTAS.items()}
FAMILIA = {n: v[2] for n, v in PISTAS.items()}
assert len(set(FAMILIA.values())) == len(FAMILIA), "dos pistas del mismo material"
# Pares que son recortes de la misma música (huella de croma y timbre, 5-dic-2026): no se usan los dos en el episodio.
IGUALES = [("cuenta", "003-s04-animatic"), ("objec", "003-s03-animatic"), ("mecan", "003-s02-animatic"), ("aprend", "003-s06-animatic"),
           ("serie", "003-s07-animatic"), ("pais", "p6-s03"), ("tajadas", "p6-s00")]   # solo documentan lo que se descartó; ninguna de las del lado derecho está en PISTAS

ESC = MS.carga_escenas(AQUI, PUB)
FU = MS.Fuentes(DRIVE, RUTA)


def carga_maestros():
    """Pistas cuyo maestro WAV está demostrado (`musica_maestros.json`) y a mano: {pista: audio estéreo a 48 kHz en el eje de tiempo de su MP3, con la
    ganancia MP3/WAV, y para las compuestas con la ganancia de cada capa en cada instante}. Las que no, siguen con su MP3."""
    ruta = AQUI / "musica_maestros.json"
    if not ruta.exists():
        print("AVISO: no hay musica_maestros.json (python3 musica_maestros.py): todas las pistas salen de sus MP3")
        return {}, {}
    datos = json.loads(ruta.read_text(encoding="utf-8"))
    audios, info = {}, {}
    for n, d in datos.items():
        if n not in PISTAS or not d["demostrada"]:
            continue
        falta = [c["wav"] for c in d["capas"] if not (DRIVE / f"{c['wav']}.wav").exists()]
        if falta:
            print(f"AVISO: {n}: faltan los WAV {falta}; sigue con su MP3")
            continue
        n_mp3 = int(round(d["dur_mp3_s"] * MS.SR))
        if d["compuesta"]:
            g = d["gate"]
            t = np.arange(n_mp3) / MS.SR
            cen = g["centro0_s"] + np.arange(len(g["capas"][0])) * g["hop_s"]
            y = np.zeros((n_mp3, 2), np.float32)
            for c, env in zip(d["capas"], g["capas"]):
                x = FU.audio_wav(DRIVE / f"{c['wav']}.wav")
                idx = np.arange(n_mp3) + int(round(c["lag_s"] * MS.SR))
                ok = (idx >= 0) & (idx < len(x))
                y[ok] += (x[idx[ok]] * np.interp(t[ok], cen, env)[:, None]).astype(np.float32)
            largo = n_mp3
        else:
            c = d["capas"][0]
            x = FU.audio_wav(DRIVE / f"{c['wav']}.wav")
            lag = int(round(c["lag_s"] * MS.SR))
            largo = len(x) - lag                       # el WAV sigue más allá del MP3 (cola); nada se inventa
            idx = np.arange(max(largo, n_mp3)) + lag
            ok = (idx >= 0) & (idx < len(x))
            y = np.zeros((len(idx), 2), np.float32)
            y[ok] = x[idx[ok]] * np.float32(c["ganancia_mp3_sobre_wav"])
        audios[n] = y
        info[n] = {"mp3": d["mp3"], "wav": [c["wav"] for c in d["capas"]], "lag_s": [c["lag_s"] for c in d["capas"]], "dur_maestro_s": round(len(y) / MS.SR, 2),
                   "dur_mp3_s": d["dur_mp3_s"], "compuesta": d["compuesta"]}
    return audios, info


def _wav(self, ruta):
    if ruta not in self._cache:
        self._cache[ruta] = MS.decodifica(ruta)
    return self._cache[ruta]


MS.Fuentes.audio_wav = _wav
MAESTRO_AUDIO, MAESTRO_INFO = carga_maestros()
for _n, _y in MAESTRO_AUDIO.items():
    FU._cache[(_n, None)] = _y
    print(f"maestro WAV: {_n} ← {MAESTRO_INFO[_n]['wav']} (lag {MAESTRO_INFO[_n]['lag_s']}), {MAESTRO_INFO[_n]['dur_maestro_s']} s (el MP3 duraba {MAESTRO_INFO[_n]['dur_mp3_s']} s)")


def ruta_de_rejilla(n):
    """Para medir el compás: el MP3, o, si la pista sale de un WAV, el maestro ya puesto en el eje del MP3 y cortado donde acaba el MP3 (misma música que
    midió la rejilla de antes; la cola extra del WAV movería la fase del compás sin que la música cambie). WAV mono en out/, fuera de git."""
    if n not in MAESTRO_AUDIO:
        return n, RUTA[n]
    from scipy.io import wavfile
    carpeta = HIST / "out" / ("ep2-m4" if V4 else "ep2-m3")
    carpeta.mkdir(parents=True, exist_ok=True)
    f = carpeta / f"maestro-{n}.wav"
    wavfile.write(f, MS.SR, MAESTRO_AUDIO[n][:int(round(MAESTRO_INFO[n]["dur_mp3_s"] * MS.SR))].mean(1).astype(np.float32))
    return n + "@wav", f
DATOS = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
ORDEN = list(ESC)
START, _a = {}, 0.0
for _s in ORDEN:
    START[_s] = _a
    _a += ESC[_s].dur
TOTAL = _a
REJ = {n: C.rejilla(ruta_de_rejilla(n)[0], ruta_de_rejilla(n)[1], BPM[n], REJILLAS) for n in PISTAS}


# ───────────────────────── anclas ─────────────────────────
def F(s, texto, n=0):
    return ESC[s].frase(texto, n)


def W(s, texto, n=0):
    return ESC[s].palabra(texto, n)


def G(s, t):
    """Segundo del episodio de un segundo de escena."""
    return START[s] + t


def FG(s, texto, n=0, fin=False):
    """Segundo del episodio en que empieza (o termina) la frase que contiene `texto`."""
    f = F(s, texto, n)
    return G(s, f["hasta" if fin else "desde"])


def escena_de(g):
    for s in ORDEN:
        if START[s] <= g < START[s] + ESC[s].dur:
            return s
    return ORDEN[-1]


# ───────────────────────── la línea de tiempo ─────────────────────────
LINEA = []          # tramos: {pista, stems, k, env [(G, estado)], motivo, grupo}
EMPALMES = []       # para el informe
SEGS = []           # los tramos en orden, antes de armar su envolvente
USOS = {}           # pista → [(tp_desde, tp_hasta)]: los tramos de pista que suenan (no se repiten)
L_ENTRA = 1.4       # s de la entrada tras el silencio


def anexa(env, pts):
    out = list(env)
    for p in pts:
        if not out or p[0] > out[-1][0] + 0.05:
            out.append(p)
    return out


def sale(x0, x1, st, modo="ep", n=8):
    if modo == "lin":
        return [(x0, st), (x1, None)]
    return [(x0, st)] + [(x0 + (x1 - x0) * i / n, (st, math.cos(math.pi / 2 * i / n))) for i in range(1, n)] + [(x1, None)]


def entra(x0, x1, st, modo="ep", n=8):
    if modo == "lin":
        return [(x0, None), (x1, st)]
    return [(x0, None)] + [(x0 + (x1 - x0) * i / n, (st, math.sin(math.pi / 2 * i / n))) for i in range(1, n)] + [(x1, st)]


def barra_cerca(n, tp, tol=2.5):
    """El primer tiempo de compás de la pista `n` más cercano a `tp` (si no hay ninguno a menos de `tol` s, `tp`)."""
    b = np.array(REJ[n]["bares"])
    i = int(np.argmin(np.abs(b - tp)))
    return float(b[i]) if abs(b[i] - tp) <= tol else float(tp)


def empieza(n, g0, tp=0.4, x_in=None, L_in=None, modo="lin"):
    """El primer tramo de una pista nueva SIN pista que salga (comienzo del episodio o vuelta tras el silencio): su segundo `tp` cae en g0."""
    SEGS.append({"pista": n, "k": tp - g0, "x_in": x_in, "L_in": L_in, "modo_in": modo, "x_out": None, "L_out": None, "marcas": [], "motivo": ""})
    return SEGS[-1]


def junta(que, B, ancla, o0, o1, L, tp=0.4):
    """La pista B entra con un fundido cruzado de L s sobre la que suena. Empieza en un compás de la que sale, dentro de [ancla+o0, ancla+o1]
    (ancla = segundo del episodio de un texto de la voz); B pone ahí uno de sus compases, el más cercano a su segundo `tp`."""
    A = SEGS[-1]
    lo, hi = ancla + o0, ancla + o1
    x = C.pulso_en(REJ[A["pista"]], A["k"], lo, hi, compas=True)
    tpB = barra_cerca(B, tp)
    for s in ORDEN:                           # ningún fundido pisa un corte entre escenas
        c = START[s]
        if s != ORDEN[0] and x - 0.7 < c < x + L + 0.7:
            raise SystemExit(f"{que}: el fundido [{x:.1f}, {x + L:.1f}] pisa el corte de {s} (G={c:.1f}); mover la ventana ({lo:.1f}–{hi:.1f})")
    A["x_out"], A["L_out"] = x, L
    EMPALMES.append({"que": que, "episodio_s": round(x, 2), "de": A["pista"], "a": B, "L_s": L, "compas_de_B_en_pista_s": round(tpB, 2)})
    SEGS.append({"pista": B, "k": tpB - x, "x_in": x, "L_in": L, "modo_in": "ep", "x_out": None, "L_out": None, "marcas": [], "motivo": que})
    return SEGS[-1]


def marcas(seg, *pts):
    """Estados del tramo: pares (G, estado); el estado vale desde G hasta el siguiente par."""
    seg["marcas"] += list(pts)


def cierra(seg, g_fin, L=1.2):
    seg["x_out"], seg["L_out"] = g_fin, L


def arma():
    """Convierte cada tramo en su envolvente [(G, estado)] y lo anota en LINEA."""
    for i, sg in enumerate(SEGS):
        ini = sg["x_in"] if sg["x_in"] is not None else 0.0
        if sg["modo_in"] == "ep":
            env = entra(ini, ini + sg["L_in"], sorted(sg["marcas"], key=lambda p: p[0])[0][1] if sg["marcas"] else "presente")
        else:
            env = entra(ini, ini + sg["L_in"], sorted(sg["marcas"], key=lambda p: p[0])[0][1], "lin")
        pts = sorted(sg["marcas"], key=lambda p: p[0])
        # guardas: un tramo que cruza un corte entre escenas sale de una y entra a la otra al mismo estado, y ningún punto cae a menos de 0,6 s del corte
        for c in [START[x] for x in ORDEN[1:]]:
            antes = [p_ for p_ in pts if p_[0] <= c - 0.7]
            despues = [p_ for p_ in pts if p_[0] >= c + 0.7]
            if antes and despues and sg["x_in"] is not None and sg["x_in"] + sg["L_in"] < c - 0.7 and (sg["x_out"] is None or sg["x_out"] > c + 0.7):
                st = antes[-1][1]
                pts = [p_ for p_ in pts if p_[0] <= c - 0.7 or p_[0] >= c + 0.7] + [(c - 0.7, st), (c + 0.7, st)]
                pts.sort(key=lambda p_: p_[0])
        fin_in = env[-1][0]
        fin = sg["x_out"]
        ult = pts[-1][1] if pts else "presente"
        for g, st in pts:
            if g > fin_in + 0.05 and (fin is None or g < fin - 0.05):
                env.append((g, st))
        if fin is not None:
            env += sale(fin, fin + sg["L_out"], env[-1][1] if env[-1][1] is not None else ult) if sg["L_out"] > 1.5 else [(fin, env[-1][1]), (fin + sg["L_out"], None)]
        for a, b in zip(env, env[1:]):
            if b[0] < a[0] - 1e-6:
                raise SystemExit(f"tramo {sg['pista']}: los puntos no van en orden ({a[0]:.2f} → {b[0]:.2f}; ¿un ancla cambió de lugar?)")
        tp0, tp1 = env[0][0] + sg["k"], env[-1][0] + sg["k"]
        dur = len(FU.audio(sg["pista"])) / MS.SR
        if sg["pista"] in MAESTRO_INFO and tp0 < max(0.0, -MAESTRO_INFO[sg["pista"]]["lag_s"][0]) - 0.05:
            raise SystemExit(f"{sg['pista']}: el tramo empieza en el segundo {tp0:.2f}, antes de donde empieza el WAV maestro ({-MAESTRO_INFO[sg['pista']]['lag_s'][0]:.2f} s)")
        if tp0 < -0.01:
            raise SystemExit(f"{sg['pista']}: el tramo empieza en el segundo de pista {tp0:.2f} (antes del principio)")
        if tp1 > dur - 0.3:
            raise SystemExit(f"{sg['pista']}: el tramo pide hasta el segundo {tp1:.1f} y la pista dura {dur:.1f} s: falta {tp1 - dur + 0.3:.1f} s "
                             f"(entre G={env[0][0]:.1f} y G={env[-1][0]:.1f}); acortar el tramo o poner otra pista")
        sg["holgura_s"] = round(dur - 0.3 - tp1, 1)
        USOS.setdefault(sg["pista"], []).append((round(tp0, 2), round(tp1, 2)))
        LINEA.append({"pista": sg["pista"], "stems": None, "k": sg["k"], "env": env, "motivo": sg["motivo"] or "", "grupo": f"t{i}"})
    for n, us in USOS.items():
        us = sorted(us)
        for (a0, a1), (b0, b1) in zip(us, us[1:]):
            if b0 < a1 - 0.05:
                raise SystemExit(f"{n}: el mismo tramo de la pista suena dos veces ({a0:.1f}–{a1:.1f} y {b0:.1f}–{b1:.1f})")


def estado_en(env, g):
    for (a, sa), (b, sb) in zip(env, env[1:]):
        if a - 1e-6 <= g <= b + 1e-6:
            if sa != sb:
                raise SystemExit(f"un cambio de estado ({sa} → {sb}) cae sobre el corte en G={g:.2f}; poner un punto a más de 0,6 s del corte")
            return sa
    raise SystemExit(f"G={g:.2f} está fuera de la envolvente")


def ref_de(t):
    partes = []
    for u in LINEA:
        if u["grupo"] == t["grupo"]:
            tp0, tp1 = u["env"][0][0] + u["k"], u["env"][-1][0] + u["k"]
            x = FU.audio(u["pista"])
            partes.append(x[max(0, int(tp0 * MS.SR)):int(tp1 * MS.SR)])
    return MS.lufs(np.concatenate(partes))


def reparte():
    """Corta la línea de tiempo en capas por escena (con el empalme de 0,5 s en los cortes) y devuelve PLAN {escena: [Capa]}."""
    PLAN = {s: [] for s in ORDEN}
    for t in LINEA:
        env, k = t["env"], t["k"]
        g0, g1 = env[0][0], env[-1][0]
        ref = ref_de(t)
        for i, s in enumerate(ORDEN):
            e = ESC[s]
            T0, T1 = START[s], START[s] + e.dur
            if g1 <= T0 - e.j or g0 >= T1 + e.l:
                continue
            ultima = i == len(ORDEN) - 1
            hay_antes = g0 < T0 - 1e-6 and i > 0
            hay_despues = g1 > T1 + 1e-6 and not ultima
            for corte in ([T0] if hay_antes else []) + ([T1] if hay_despues else []):
                raros = [g for g, _ in env if abs(g - corte) < 0.6]
                if raros:
                    raise SystemExit(f"{t['pista']}: un punto de la envolvente cae a menos de 0,6 s del corte {s} (G={corte:.2f}): {[round(r, 2) for r in raros]}")
            pts = []
            lo, hi = -1e9, 1e9
            if hay_antes:
                S = estado_en(env, T0)
                pts += [(-e.j, None), (0.0, None), (ESC[ORDEN[i - 1]].l, S)]
                lo = T0 + 0.6
            if hay_despues:
                hi = T1 - 0.6
            for g, st in env:
                if lo <= g <= hi and (g - T0) > (pts[-1][0] if pts else -1e9) + 1e-6:
                    pts.append((g - T0, st))
            if hay_despues:
                S = estado_en(env, T1)
                pts += [(e.dur, S), (e.dur + e.l, None)]
            if len(pts) < 2 or pts[-1][0] <= pts[0][0]:
                continue
            PLAN[s].append(Capa(t["pista"], k + pts[0][0] + T0, pts[0][0], pts, t["stems"], t["motivo"], ref_lufs=ref))
    return PLAN


# ───────────────────────── el plan ─────────────────────────
MOTIVO, ESTADO, LIBRES = {}, {}, {}
Lc = 5.0          # s de un fundido cruzado entre dos pistas
fin_voz = lambda s: MS.bloques_voz(ESC[s])[-1][1]   # noqa: E731  (segundo de escena en que acaba la voz)

if not V4:
    # ESC 0 · tensión: «tajadas» (Suno, Prólogo: un pulso frío por cada tajada, acorde grave que crece) desde el primer cuadro, muy baja; la pregunta central
    # la sube un escalón; cruza el corte hacia s01 con «país nuevo» (la independencia).
    s = "s00"
    q = FG(s, "Cuán endeudado")
    seg = empieza("tajadas", 0.0, 0.4, 0.0, 1.2)
    marcas(seg, (1.2, "bajo"), (2.6, "bajo"))
    # el arranque de «tajadas» tiene un hueco mudo hacia su segundo 5.2–6.8: se salta con un empalme corto sobre un compás (sin repetir ni un tramo de la pista)
    seg = junta("tajadas → tajadas (s00, salta su hueco mudo)", "tajadas", 3.4, -0.9, 0.9, 1.0, tp=7.0)
    marcas(seg, (seg["x_in"] + 1.0, "bajo"), (q - 2.0, "bajo"), (q + 1.5, "presente"))
    seg["motivo"] = "tensión: la música ya suena en el primer cuadro (muy baja); la pregunta central la sube un escalón"
    MOTIVO[s] = "Música desde el primer cuadro, sin cortar: pulso frío bajo la cifra del préstamo («setenta y cinco» por cien); la pregunta central sube un escalón; sigue por el corte hacia s01."
    ESTADO[s] = "bajo → presente desde la pregunta central → sigue por el corte"

    # ESC 1 · exposición del marco y de las dos deudas. «país nuevo» (abierta, sol mayor) para la independencia; «p6s07» (cama lenta que sube a un pico) como hilo bajo
    # las definiciones, con su pico en «heredó más de catorce millones» (la cifra de Quiroz).
    s = "s01"
    seg = junta("tajadas → país nuevo (s00, «Y afuera…»)", "pais", FG("s00", "Y afuera, sumando"), -5.6, -3.2, 4.5, tp=0.4)
    marcas(seg, (seg["x_in"] + 4.5, "presente"), (START["s01"] - 1.1, "presente"), (START["s01"] + 0.8, "presente"), (START["s01"] + 3.5, "bajo"))
    seg = junta("país nuevo → cama lenta (s01, «En Lima mandaba el virrey»)", "p6s07", FG(s, "En Lima mandaba el virrey"), -7.0, -4.3, Lc, tp=12.4)
    marcas(seg, (seg["x_in"] + Lc, "bajo"),
           (FG(s, "De ahí salen las dos deudas") - 1.0, "presente"), (FG(s, "La deuda de adentro es la que") + 0.5, "bajo"),
           (FG(s, "heredó más de catorce millones") - 1.0, "presente"), (FG(s, "Los primeros años de la república sumaron") + 3.0, "bajo"),
           (FG(s, "Entonces, el país nació con dos deudas") - 0.5, "presente"))
    seg["motivo"] = "hilo bajo las definiciones; sube un escalón en «las dos deudas» y en la cifra heredada"
    MOTIVO[s] = "Explicación de mesa: la música es un hilo (país nuevo para la independencia, una cama lenta para las dos deudas) y sube un escalón solo donde la voz dice «las dos deudas» y la cifra de Quiroz."
    ESTADO[s] = "presente (país nuevo) → bajo → presente en «las dos deudas» y en la cifra → bajo → presente en «el país nació con dos deudas»"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 2 · el saqueo: «mecanismo» (sintetizada, 000) acumula; sube en «secuestro»; «la deuda» (Suno, re mayor) para el reclamo del dueño; «generación» para el
    # premio y para Cochrane; «Saqueo patriota» cae en el último respiro con la música un escalón arriba.
    s = "s02"
    seg = junta("cama lenta → mecanismo (s01, «Vamos a seguirlas año por año»)", "mecan", FG("s01", "Vamos a seguirlas año por año"), -5.2, -2.8, Lc, tp=2.4)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "El método tenía nombre") - 1.5, "presente"), (FG(s, "Se valoraron en unos dos millones") + 1.5, "bajo"))
    seg = junta("mecanismo → la deuda (s02, «Se valoraron en unos dos millones»)", "ladeuda", FG(s, "Se valoraron en unos dos millones"), -6.0, -3.5, Lc, tp=2.0)
    marcas(seg, (seg["x_in"] + Lc, "presente"), (FG(s, "Pero el secuestro espantó") - 0.5, "presente"), (FG(s, "Con los años, la mayor parte se entregó") + 1.0, "bajo"))
    seg = junta("la deuda → generación (s02, «La cuenta queda así»)", "gener", FG(s, "La cuenta queda así"), -5.5, -3.0, Lc, tp=0.4)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "Ahora el premio era una hacienda") - 0.5, "presente"), (FG(s, "Tampoco se salvó la plata") - 0.5, "bajo"),
           (FG(s, "Quiroz le puso un nombre") - 0.8, "presente"), (G("s03", 3.0), "presente"))
    MOTIVO[s] = "Mecanismo de robo: la música acumula en lugar de comentar; sube un escalón con «secuestro» y con «premio»; al decir «Saqueo patriota» (palabra del episodio) la música queda presente y sigue por el corte, sin acorde."
    ESTADO[s] = "bajo (mecanismo) → presente en «secuestro» → presente (la deuda) → bajo → presente en «premio» y en «Quiroz le puso un nombre»"
    LIBRES[s] = list(ESC[s].respiros) + [(fin_voz(s), ESC[s].dur + 0.2)]

    # ESC 3 · lo tomado se vuelve deuda: «generación» hasta Bolívar, «puente» (Suno, muy quieto) para el reclamo; «época» (colchón sostenido de 30 s) crece bajo el
    # billete sin respaldo y llega presente justo antes del silencio (tras «y más cara»); tras el silencio vuelve otra pista.
    s = "s03"
    seg = junta("generación → puente (s03, «Para entonces mandaba Simón Bolívar»)", "puente", FG(s, "Para entonces mandaba Simón Bolívar"), -5.0, -2.5, Lc, tp=1.2)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "En mil ochocientos veintiséis, con el Estado") - 0.5, "presente"), (FG(s, "En mil ochocientos veintiséis, con el Estado") + 7.0, "bajo"))
    sil_a, sil_b = G(s, ESC[s].silencio[0]), G(s, ESC[s].silencio[1])
    seg = junta("puente → colchón (s03, «Falta ver qué pasó con los que perdieron algo»)", "epoca", FG(s, "Falta ver qué pasó con los que perdieron algo"), -5.8, -3.0, Lc, tp=1.2)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "A veces le daban un billete") - 0.5, "presente"), (FG(s, "Quiroz ve ahí el primer ejemplo") - 0.8, "presente"), (sil_a - 0.7, "presente"))
    cierra(seg, sil_a, 0.01)
    MOTIVO[s] = "La escena que lleva el silencio: la música crece bajo el billete sin respaldo, está presente en «y más cara», se corta en seco y vuelve con otra pista."
    ESTADO[s] = "bajo (puente) → presente → presente justo antes del silencio (se corta) → bajo (cuenta) al volver"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 4 · el primer préstamo, con una cuenta (setenta y cinco de cien): «cuenta» (sintetizada, lenta) entra al volver del silencio y queda como hilo medido bajo
    # el bono y la usura; sube un escalón en «setenta y cinco»; «objeciones» (crece sin parar) lleva al Congreso y a la acusación.
    s = "s04"
    seg = empieza("cuenta", sil_b, 0.96, sil_b, L_ENTRA)
    marcas(seg, (sil_b + L_ENTRA, "bajo"), (FG(s, "Un bono es un papel de deuda") - 0.5, "presente"), (FG(s, "Quien lo compraba le prestaba al Perú") + 6.0, "bajo"),
           (FG(s, "El abuso estaba en lo que se entregaba") - 1.0, "presente"), (FG(s, "Por eso un abogado de la Corona británica") - 0.5, "bajo"))
    seg["motivo"] = "vuelve la música tras el silencio con otra pista: la cuenta, lenta y medida"
    seg = junta("cuenta → objeciones (s04, «Mientras negociaba con Kinder»)", "objec", FG(s, "Mientras negociaba con Kinder"), -5.8, -3.0, Lc, tp=0.4)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "El Congreso aprobó el préstamo") - 0.5, "presente"), (FG("s05", "En enero de mil ochocientos veinticinco") - 8.0, "presente"))
    MOTIVO[s] = "Una cuenta que se oye: «cuenta» mide sin comentar; sube un escalón en «setenta y cinco» (el abuso); el Congreso y la acusación a Riva-Agüero entran sobre una música que crece."
    ESTADO[s] = "bajo (cuenta, vuelve tras el silencio) → presente en el bono y en «setenta y cinco» → bajo en la usura → presente en el Congreso (objeciones)"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 5 · el segundo préstamo y el impago: «objeciones» llega a su parte alta justo con «se desplomó la bolsa de Londres»; después «aprender a medir» (Suno) sostiene la
    # cuenta de la deuda y la pregunta (sin acorde sobre ella, Mu4). Los respiros de montaje son de la música.
    s = "s05"
    marcas(seg, (FG(s, "En enero de mil ochocientos veinticinco") + 6.0, "presente"))
    seg = junta("objeciones → aprender a medir (s05, «A fines de mil ochocientos veinticinco se desplomó»)", "aprend", FG(s, "A fines de mil ochocientos veinticinco se desplomó"), -1.0, 1.0, Lc, tp=1.4)
    M5 = [(seg["x_in"] + Lc, "presente"), (FG(s, "Sin sueldo, esos diplomáticos") - 0.5, "bajo"), (FG(s, "Entonces, quedó en Londres una deuda") - 0.5, "presente"),
          (FG(s, "¿Con qué iba a pagar el Perú") - 1.5, "bajo"), (FG(s, "¿Con qué iba a pagar el Perú") + 7.0, "bajo")]
    # «aprender a medir» tiene un hueco mudo hacia su segundo 45.8–46.4: se salta con un empalme corto sobre un compás (sin repetir ningún tramo)
    seg1 = seg
    seg = junta("aprender a medir → aprender a medir (s05, salta su hueco mudo)", "aprend", seg1["x_in"] + 43.0 - 1.4, -1.0, 1.0, 1.0, tp=47.0)
    xs = seg["x_in"]
    est = [e for g, e in M5 if g <= xs - 0.7][-1]
    marcas(seg1, *[m for m in M5 if m[0] <= xs - 0.7])
    marcas(seg, (xs + 1.0, est), *[m for m in M5 if m[0] > xs + 1.7])
    MOTIVO[s] = "La bolsa de Londres se desploma sobre la parte más alta de «objeciones»; «aprender a medir» sostiene la cuenta de la deuda y no comenta la pregunta de la segunda mitad."
    ESTADO[s] = "presente (objeciones crece) → presente en «se desplomó la bolsa» → bajo (aprender a medir) → presente en la deuda de Londres → bajo bajo la pregunta"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 6 · la plata que se iba por mar: «medir» (pulsos parejos) como un camino de pulso continuo (el barco, el despacho, la noche); el contrabando se cuenta sobre una música que no se detiene
    s = "s06"
    seg = junta("aprender a medir → pulso del mar (s06, «El contrabando funcionaba así»)", "medir", FG(s, "El contrabando funcionaba así"), -5.5, -2.5, Lc, tp=1.0)
    marcas(seg, (seg["x_in"] + Lc, "presente"), (FG(s, "Un comerciante alemán, Heinrich Witt") - 0.5, "bajo"), (FG(s, "Se hizo esa noche") - 0.5, "presente"),
           (FG(s, "En tierra, el contrabando tenía protectores") - 0.5, "bajo"), (FG(s, "Era el mismo La Fuente que había acusado") - 0.5, "presente"))
    MOTIVO[s] = "Un pulso que no se detiene mientras la plata sale por mar; baja cuando la voz lee el diario de Witt y sube con «Se hizo esa noche»."
    ESTADO[s] = "presente (pulso del mar) → bajo en el diario de Witt → presente → bajo → presente en la protección del prefecto"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 7 · el guano (pico del episodio): «capas» (Suno: entran capas hasta una meseta fuerte) crece desde el comienzo de la escena y está en su meseta con el contrato; los respiros
    # largos son de la música (protagonista); «qmedir» (pulsos parejos) la sostiene hasta el contrato y los sobornos.
    s = "s07"
    seg = junta("pulso del mar → capas (s07, «Lo que iba a pagar la deuda estaba en las islas»)", "capas", FG(s, "Lo que iba a pagar la deuda estaba en las islas"), 1.2, 3.5, Lc, tp=24.0)
    r7 = ESC[s].respiros
    marcas(seg, (seg["x_in"] + Lc, "presente"))
    for k in (0, 1):                                   # los respiros de 1,8 s y de 2 s: la música es protagonista
        a, b = G(s, r7[k][0]), G(s, r7[k][1])
        marcas(seg, (a - 0.7, "presente"), (a + 0.4, "protagonista"), (b - 0.2, "protagonista"), (b + 0.8, "presente"))
    seg = junta("capas → pulsos parejos (s07, «A cambio, la sociedad pagó solo noventa mil pesos»)", "qmedir", FG(s, "A cambio, la sociedad pagó solo noventa mil pesos"), -8.0, -5.5, Lc, tp=0.4)
    a, b = G(s, r7[2][0]), G(s, r7[2][1])
    marcas(seg, (seg["x_in"] + Lc, "presente"), (a - 0.7, "presente"), (a + 0.4, "protagonista"), (b - 0.2, "protagonista"), (b + 0.8, "presente"),
           (FG(s, "El general Francisco de Vidal recordó") - 0.5, "bajo"), (FG(s, "Entonces, el Perú por fin tenía con qué pagar") - 0.5, "presente"),
           (G("s08", 1.5), "presente"))
    MOTIVO[s] = "El pico del episodio: la música es protagonista en los respiros largos del guano y llega a su meseta con el contrato; no es una fanfarria: nadie ganó."
    ESTADO[s] = "presente (capas) → protagonista en los respiros → presente (pulsos) → bajo (Vidal) → presente"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 8 · los adelantos: «p6s08» (seria, sin gracia) sostiene el papel que valía la quinta parte; después una cama larga («anim01») lleva el cierre de la escena y el comienzo del balance
    s = "s08"
    seg = junta("pulsos parejos → seria (s08, «Siguió siendo el dueño»)", "p6s08", FG(s, "Siguió siendo el dueño"), -2.9, 0.4, Lc, tp=0.4)
    marcas(seg, (seg["x_in"] + Lc, "presente"), (FG(s, "Según Quiroz, esos adelantos llegaron") - 0.8, "presente"), (FG(s, "Y las consignaciones iban a casas dispuestas") - 0.5, "bajo"))
    seg = junta("seria → cama larga (s08, «Para Quiroz, así los consignatarios»)", "anim01", FG(s, "Para Quiroz, así los consignatarios"), -6.0, -3.0, Lc, tp=2.0)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "Un diplomático de Estados Unidos contó") - 0.5, "presente"), (FG(s, "Entonces, el guano se gastaba antes de venderse") - 0.5, "presente"))
    MOTIVO[s] = "Los adelantos con interés se cuentan sobre una música seria, sin gracia; la cama larga entra en el diplomático que cuenta el préstamo y sostiene el cierre de la escena."
    ESTADO[s] = "presente (seria) → presente en «el uno por ciento al mes» → bajo → bajo (cama) → presente en el diplomático y en «el guano se gastaba antes de venderse»"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 9 · el arreglo de 1849 y el balance: la cama larga sigue hasta la comisión; «p6s04» para el premio no revelado; «pregunta» abre alta en la cuenta de Quiroz y vuelve a subir con la
    # última pregunta; «tres» y «serie» llevan los desenlaces; el tema del canal (provisional) entra con «Próximo episodio» y llena la tarjeta.
    s = "s09"
    marcas(seg, (FG(s, "El arreglo fue un canje") - 0.5, "presente"), (FG(s, "Así, la deuda reconocida llegó") - 0.5, "bajo"))
    seg = junta("cama larga → comisión (s09, «Los comisionados tenían que elegir una casa»)", "p6s04", FG(s, "Los comisionados tenían que elegir una casa"), -6.2, -3.6, Lc, tp=0.4)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "Terminaron eligiendo a otra casa") - 0.5, "presente"), (FG(s, "Además recibieron una comisión en bonos nuevos") + 6.0, "bajo"))
    seg = junta("comisión → la cuenta de Quiroz (s09, «Falta la cuenta que sacó Alfonso Quiroz»)", "pregunta", FG(s, "Falta la cuenta que sacó Alfonso Quiroz"), -6.0, -3.4, Lc, tp=0.9)
    marcas(seg, (seg["x_in"] + Lc, "presente"), (FG(s, "Pasa de diez porque Quiroz cuenta también") - 0.5, "bajo"), (FG(s, "Queda la última pregunta") - 1.5, "presente"))
    seg = junta("la cuenta → los desenlaces (s09, «Contra Kinder, los diplomáticos peruanos»)", "tres", FG(s, "Contra Kinder, los diplomáticos peruanos"), -6.0, -3.4, Lc, tp=10.4)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "A La Fuente lo sacaron de la vicepresidencia") + 1.0, "bajo"))
    seg = junta("los desenlaces → la excepción (s09, «Hubo excepciones, pero pocas»)", "serie", FG(s, "Hubo excepciones, pero pocas"), -6.0, -3.2, Lc, tp=7.0)
    marcas(seg, (seg["x_in"] + Lc, "presente"), (FG(s, "José de La Mar devolvió") + 6.0, "presente"))
    eco = FG(s, "Entonces, ¿cuán endeudado nace")
    seg = junta("la excepción → el eco en negro (s09, «Entonces, ¿cuán endeudado nace un país…?»)", "nadador", eco, -6.4, -4.0, Lc, tp=3.0)
    marcas(seg, (seg["x_in"] + Lc, "presente"), (eco + 3.0, "presente"), (FG(s, "Londres quedó arreglado") - 0.8, "bajo"))
    seg = junta("el eco → el cierre de círculo (s09, «Eran reclamos que casi no valían nada»)", "hombre", FG(s, "Eran reclamos que casi no valían nada"), -3.0, -1.0, Lc, tp=0.0)
    marcas(seg, (seg["x_in"] + Lc, "bajo"), (FG(s, "Un año después, en marzo de mil ochocientos cincuenta") - 0.5, "presente"))
    prox = F(s, "Próximo episodio")
    g_pr = G(s, prox["desde"])
    dur9 = ESC[s].dur
    seg = junta("el cierre de círculo → tema del canal (s09, «Próximo episodio»)", "tema", g_pr, -4.4, -2.2, 4.0, tp=0.5)
    seg["marcas"] = [(seg["x_in"] + 4.0, "presente"), (G(s, prox["hasta"]) + 0.3, "protagonista"), (START[s] + dur9 - 1.5, "protagonista")]
    cierra(seg, START[s] + dur9 - 1.2, 1.2)
    seg["motivo"] = "el tema del canal (provisional) entra con «Próximo episodio» y cubre la tarjeta hasta el último cuadro"
    MOTIVO[s] = "El tema llega como respuesta anclado por texto a «Próximo episodio» y llena la tarjeta; antes, la música lleva cada tramo del balance sin subrayar las cifras."
    ESTADO[s] = "bajo → presente → bajo (cuenta de Quiroz) → presente en la última pregunta → bajo → presente → tema protagonista hasta el final"
    LIBRES[s] = list(ESC[s].respiros) + [(fin_voz(s), dur9 + 1.0)]


else:
    # ═════════════ MÚSICA v4 (5-dic-2026): la familia A de la biblioteca, con ep2-recorrido_v1 de columna ═════════════
    # Dos familias de croma (BIBLIOTECA.md): MI MENOR (tensión, recorrido) y PLANA-SOL/DO (respiro, golpe, rebelión, cierre, ep2-recorrido, aprender, tema).
    # El episodio cruza de una a otra UNA sola vez (s03, en la pausa de 4,5 s antes de «Falta ver qué pasó…», con el final natural de la tensión).
    # Ningún tramo de ninguna pista suena dos veces (se comprueba en arma()). Las pistas de apoyo de otras familias (la deuda, aprender a medir, el tema)
    # solo entran porque la familia A, sin repetir, no alcanza para 18 minutos (1151 s de pista contra 1081 s de episodio + fundidos).
    def etapa(que, B, s_, texto, o0, o1, L, tp, marcas_=(), motivo=""):
        """junta() con un ancla de texto y las marcas de estado ya dadas como (texto, desfase, estado) o (G, estado)."""
        seg = junta(que, B, FG(s_, texto), o0, o1, L, tp=tp)
        seg["motivo"] = motivo or que
        return seg


    def m(s_, texto, d, st):
        """Marca de estado anclada a un texto de la voz: el estado empieza `d` s después de que arranca la frase que lo contiene."""
        return (FG(s_, texto) + d, st)


    # ESC 0 · tensión desde el primer cuadro: ep1-tension_v2 (mi menor; madera y arpa, el pedal grave en mi llega hacia su segundo 21). Muy baja bajo la cifra del préstamo;
    # la pregunta central la sube un escalón.
    s = "s00"
    q = FG(s, "Cuán endeudado")
    seg = empieza("tension", 0.0, 0.4, 0.0, 1.2)
    marcas(seg, (1.2, "bajo"), (q - 2.0, "bajo"), (q + 1.0, "presente"), m("s00", "Y afuera, sumando", 0.0, "presente"), (START["s01"] + 3.5, "bajo"))
    seg["motivo"] = "tensión: la música ya suena en el primer cuadro (muy baja); la pregunta central la sube un escalón; sigue por el corte hacia s01"
    MOTIVO[s] = "Música desde el primer cuadro, sin cortar: la tensión (arpa y madera, pedal grave) bajo la cifra del préstamo; la pregunta central sube un escalón; sigue por el corte hacia s01."
    ESTADO[s] = "bajo → presente desde la pregunta central → sigue por el corte"

    # ESC 1 · exposición del marco y de las dos deudas. La tensión sigue como hilo bajo (San Martín, el virrey) y, con «Y una guerra hay que pagarla», entra la
    # chacona (ep1-recorrido_v1: un bajo que se repite y pasa de un gobierno a otro) hasta el saqueo.
    s = "s01"
    seg = etapa("tensión → chacona (s01, «Y una guerra hay que pagarla»)", "recorr", s, "Y una guerra hay que pagarla", -3.0, -0.5, 5.0, 0.4,
                motivo="la chacona (un bajo que se repite) llega con la guerra que hay que pagar: el sistema pasa de un gobierno a otro")
    marcas(seg, (seg["x_in"] + 5.0, "bajo"), m(s, "De ahí salen las dos deudas", -1.0, "presente"), m(s, "La deuda de adentro es la que", 0.5, "bajo"),
           m(s, "heredó más de catorce millones", -1.0, "presente"), m(s, "Los primeros años de la república sumaron", 3.0, "bajo"),
           m(s, "Entonces, el país nació con dos deudas", -0.5, "presente"), m(s, "Vamos a seguirlas año por año", 2.5, "bajo"))
    MOTIVO[s] = "Explicación de mesa: la tensión es un hilo bajo San Martín y el virrey; la chacona entra con «una guerra hay que pagarla» y sube un escalón solo en «las dos deudas» y en la cifra de Quiroz."
    ESTADO[s] = "bajo (tensión) → chacona baja → presente en «las dos deudas» y en la cifra → bajo → presente en «el país nació con dos deudas»"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 2 · el saqueo: la chacona acumula (nada la comenta); sube con «secuestro» y con «premio»; cede a la tensión (el pedal) con «Quiroz le puso un nombre».
    s = "s02"
    marcas(seg, m(s, "El método tenía nombre", -1.5, "presente"), m(s, "Se valoraron en unos dos millones", 1.5, "bajo"),
           m(s, "Ahora el premio era una hacienda", -0.5, "presente"), m(s, "Tampoco se salvó la plata", -0.5, "bajo"), m(s, "Se la llevó el almirante Thomas Cochrane", 0.0, "presente"))
    seg = etapa("chacona → tensión (s02, «Quiroz le puso un nombre a todo esto»)", "tension", s, "Quiroz le puso un nombre a todo esto", -3.0, 1.0, 4.8, 93.0,
                motivo="la tensión vuelve (otro tramo, con su pedal grave) para «Saqueo patriota»: la palabra del episodio cae sobre una nota grave, sin acorde")
    marcas(seg, (seg["x_in"] + 4.8, "presente"), m("s03", "Para entonces mandaba Simón Bolívar", -0.5, "presente"), m("s03", "Siguió el mismo camino", 0.0, "presente"),
           m("s03", "Y ordenó tomar los adornos", 0.0, "bajo"))
    MOTIVO[s] = "Mecanismo de robo: la chacona acumula en lugar de comentar; sube un escalón con «secuestro» y con «premio»; al decir «Saqueo patriota» entra la tensión con su nota grave y sigue por el corte."
    ESTADO[s] = "presente (chacona) → bajo → presente en «secuestro» y en «premio» → bajo → tensión presente en «Saqueo patriota»"
    LIBRES[s] = list(ESC[s].respiros) + [(fin_voz(s), ESC[s].dur + 0.2)]

    # ESC 3 · lo tomado se vuelve deuda. La tensión se acaba sola (su final natural cae en la pausa de 4,5 s) y el GOLPE (do menor, la pista más pesada) lleva el billete sin
    # respaldo hasta el silencio: la música está presente y en su tramo más pesado justo antes del corte. Tras el silencio vuelve ep2-recorrido (el préstamo que cruza el mar).
    s = "s03"
    sil_a, sil_b = G(s, ESC[s].silencio[0]), G(s, ESC[s].silencio[1])
    seg = etapa("tensión → golpe (s03, pausa antes de «Falta ver qué pasó con los que perdieron algo»)", "golpe", s, "Falta ver qué pasó con los que perdieron algo", -9.8, -8.4, 5.0, 55.0,
                motivo="único cruce de familia (mi menor → do menor): la tensión llega a su final natural y el golpe entra bajo, en la pausa; pesa hasta el silencio")
    marcas(seg, (seg["x_in"] + 5.0, "bajo"), m(s, "Falta ver qué pasó con los que perdieron algo", 0.0, "bajo"), m(s, "A veces le daban un billete", -0.5, "presente"),
           m(s, "Quiroz ve ahí el primer ejemplo", -0.8, "presente"), (sil_a - 0.7, "presente"))
    cierra(seg, sil_a, 0.01)
    MOTIVO[s] = "La escena del silencio: la tensión muere en su cola, el golpe (la pista más pesada) sube con el billete sin respaldo, está presente en «y más cara», se corta en seco y vuelve con otra pista."
    ESTADO[s] = "tensión presente → golpe bajo (cruce de familia en la pausa) → presente → presente justo antes del silencio (se corta) → bajo (ep2-recorrido) al volver"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 4 · el préstamo que llega por el Atlántico: ep2-recorrido (la columna), su comienzo quieto, entra tras el silencio con «se volvió deuda» y viaja a Londres; el resto de la escena
    # (los negocios de Paroissien, el Congreso) los lleva el respiro (arpa barroca, hilo bajo).
    s = "s04"
    seg = empieza("ep2", sil_b, 1.2, sil_b, 1.0)      # entra más cerca del comienzo audible de la pista y con 1 s de fundido: el hueco queda en lo declarado
    marcas(seg, (sil_b + 1.0, "bajo"), m(s, "Volvamos a mil ochocientos veintidós", -0.5, "presente"), m(s, "Quien lo compraba le prestaba al Perú", 2.0, "bajo"),
           m(s, "El abuso estaba en lo que se entregaba", -1.0, "presente"))
    seg["motivo"] = "vuelve la música tras el silencio con la pista del episodio: ep2-recorrido (su comienzo quieto) y el préstamo cruza el Atlántico"
    seg = etapa("ep2-recorrido → respiro (s04, «El abogado habló de usura»)", "respiro", s, "El abogado habló de usura", -2.8, -1.5, 5.0, 0.6,
                motivo="el arpa barroca como hilo bajo los tratos de Paroissien y el Congreso")
    marcas(seg, (seg["x_in"] + 5.0, "bajo"), m(s, "Mientras negociaba con Kinder", -0.5, "presente"), m(s, "Quiroz llama a esos tratos", 2.5, "bajo"),
           m(s, "El Congreso aprobó el préstamo", -0.5, "presente"), m(s, "Uno de sus acusadores fue el general La Fuente", 0.0, "bajo"))
    MOTIVO[s] = "Una cuenta que se oye: ep2-recorrido lleva el préstamo a Londres y se aparta del bono y de la usura; sube un escalón en «setenta y cinco» (el abuso); el arpa sostiene los tratos de Paroissien y el Congreso."
    ESTADO[s] = "bajo (ep2, vuelve tras el silencio) → presente en Londres y en «el abuso» → bajo → presente en los tratos privados (respiro) → bajo en la acusación"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 5 · el segundo préstamo y el impago: el arpa lo cuenta hasta «se desplomó la bolsa de Londres»; entonces el GOLPE (su tramo alto, 100–146 s de la pista) cae sobre la bolsa, y su
    # cola grave (do y sol) es la nota bajo «una deuda de cerca de un millón ochocientas mil libras».
    s = "s05"
    seg = etapa("respiro → golpe (s05, «A fines de mil ochocientos veinticinco se desplomó»)", "golpe", s, "A fines de mil ochocientos veinticinco se desplomó", -2.5, -0.5, 4.0, 103.0,
                motivo="el golpe cae sobre la bolsa de Londres; su cola grave es la nota bajo la deuda de un millón ochocientas mil libras")
    marcas(seg, (seg["x_in"] + 4.0, "presente"), m(s, "A fines de mil ochocientos veinticinco se desplomó", 0.0, "pico"), m(s, "Ese año, según los diplomáticos peruanos", 0.0, "presente"),
           m(s, "Sin sueldo, esos diplomáticos", -0.5, "presente"), m(s, "Entonces, quedó en Londres una deuda", -0.5, "nota"), m(s, "Y esa bolsa no volvió a abrirse", 0.0, "nota"))
    # el arpa (tramo anterior) lleva sus marcas hasta el golpe
    marcas(SEGS[-2], m(s, "En enero de mil ochocientos veinticinco", 1.0, "presente"), m(s, "Kinder no entregó el dinero", 0.0, "bajo"))
    MOTIVO[s] = "El golpe cae con la bolsa de Londres y su cola grave sostiene la cifra de la deuda; el arpa lo cuenta antes sin comentar."
    ESTADO[s] = "bajo → presente (arpa) → pico en «se desplomó la bolsa» → presente → nota grave en la deuda de Londres"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 6 · la plata que se va por el Pacífico: ep2-recorrido vuelve (su tramo del medio) bajo la pregunta y abre con «salían por mar»; la chacona cansada (cierre) lleva el diario de Witt y al prefecto.
    s = "s06"
    seg = etapa("golpe → ep2-recorrido (s05, «Y esa bolsa no volvió a abrirse»)", "ep2", "s05", "Entonces, quedó en Londres una deuda", 3.0, 5.0, 3.5, 68.0,
                motivo="ep2-recorrido (la columna) vuelve bajo la pregunta y abre el viaje de la plata por mar")
    marcas(seg, (seg["x_in"] + 4.0, "bajo"), m(s, "En esos mismos años, la plata y el oro", -0.5, "presente"), m(s, "Según Quiroz, una parte salía de contrabando", 0.5, "bajo"))
    seg = etapa("ep2-recorrido → chacona cansada (s06, «El contrabando funcionaba así»)", "cierre", s, "El contrabando funcionaba así", -1.5, 0.5, 4.5, 0.4,
                motivo="el contrabando se cuenta sobre una música cansada y pareja que no se detiene")
    marcas(seg, (seg["x_in"] + 4.5, "presente"), m(s, "Un comerciante alemán, Heinrich Witt", -0.5, "bajo"), m(s, "Se hizo esa noche", -0.5, "presente"),
           m(s, "En tierra, el contrabando tenía protectores", -0.5, "bajo"), m(s, "Era el mismo La Fuente que había acusado", -0.5, "presente"),
           m(s, "Entonces, mientras el Perú dejaba de pagar", -0.5, "presente"))
    MOTIVO[s] = "La plata sale por mar: ep2-recorrido abre el viaje; la chacona cansada sostiene el contrabando, baja cuando la voz lee el diario de Witt y sube con «Se hizo esa noche»."
    ESTADO[s] = "bajo (ep2 bajo la pregunta) → presente en «salían por mar» → bajo → presente (chacona cansada) → bajo en el diario de Witt → presente → bajo → presente en la protección del prefecto"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 7 · el guano (el pico): la REBELIÓN (protagonista; su comienzo quieto, sube hacia el 102 y cierra con un golpe grave a 138 s) se pone para que su subida caiga en «a cambio, la sociedad pagó
    # solo noventa mil pesos», sus respiros largos sean de la música y el golpe grave caiga en «el primer contrato fue a parar a un antiguo socio». Después ep2-recorrido (su final) cubre la cola.
    s = "s07"
    seg = etapa("chacona cansada → rebelión (s07, «Lo que iba a pagar la deuda estaba en las islas»)", "rebel", s, "Lo que iba a pagar la deuda estaba en las islas", 0.8, 2.5, 5.0, 59.5,
                motivo="la rebelión crece con el guano: el pico del episodio es un derrumbe, no una fanfarria; nadie ganó")
    r7 = ESC[s].respiros
    marcas(seg, (seg["x_in"] + 5.0, "bajo"), m(s, "En noviembre de mil ochocientos cuarenta", -0.5, "presente"))
    for k in (0, 2):                                   # el respiro de 1,8 s y el de 4 s: la música es protagonista
        a, b = G(s, r7[k][0]), G(s, r7[k][1])
        marcas(seg, (a - 0.7, "presente"), (a + 0.4, "protagonista"), (b - 0.2, "protagonista"), (b + 0.8, "presente"))
    marcas(seg, m(s, "Según Quiroz, fuentes independientes", -0.5, "presente"), m(s, "El general Francisco de Vidal recordó", -0.5, "bajo"),
           m(s, "Entonces, el Perú por fin tenía con qué pagar", -1.5, "presente"))
    seg = etapa("rebelión → ep2-recorrido (s07, «Entonces, el Perú por fin tenía con qué pagar»)", "ep2", s, "Entonces, el Perú por fin tenía con qué pagar", -3.5, -3.0, 4.0, 120.0,
                motivo="tras el golpe grave de la rebelión, el final de ep2-recorrido cubre la cola del guano: música sola, protagonista")
    marcas(seg, (seg["x_in"] + 4.0, "protagonista"), (G("s08", 0.9), "presente"))
    MOTIVO[s] = "El pico del episodio: la rebelión crece desde el comienzo de la escena, es protagonista en los respiros largos y su golpe grave cae en «un antiguo socio del banquero»; el final de ep2-recorrido cubre la cola, sin fanfarria."
    ESTADO[s] = "bajo → presente → protagonista en los respiros → presente → bajo (Vidal) → presente (golpe grave) → protagonista (cola, ep2)"
    LIBRES[s] = list(ESC[s].respiros) + [(fin_voz(s), ESC[s].dur + 0.2)]

    # ESC 8 · los adelantos: el arpa (segundo tramo del respiro) lleva a los consignatarios, el hilo de mesa del mecanismo; el GOLPE (su comienzo, otro tramo) cae en el papel que valía la quinta parte.
    s = "s08"
    seg = etapa("ep2-recorrido → respiro (s08, «Siguió siendo el dueño»)", "respiro", s, "Siguió siendo el dueño", -2.8, -1.3, 4.5, 93.0,
                motivo="el arpa es el hilo de mesa de los consignatarios y del uno por ciento al mes")
    marcas(seg, (seg["x_in"] + 4.5, "bajo"), m(s, "Según Quiroz, esos adelantos llegaron", -0.5, "presente"), m(s, "Y las consignaciones iban a casas dispuestas", -0.5, "bajo"),
           m(s, "Desde mil ochocientos cuarenta y dos", -0.5, "presente"))
    seg = etapa("respiro → golpe (s08, «Desde mil ochocientos cuarenta y dos, el consignatario más importante»)", "golpe", s, "Desde mil ochocientos cuarenta y dos", 0.5, 3.0, 4.5, 0.4,
                motivo="el golpe (su comienzo) cae sobre el papel que valía la quinta parte")
    marcas(seg, (seg["x_in"] + 4.5, "bajo"), m(s, "Un diplomático de Estados Unidos contó", -0.5, "bajo"), m(s, "Esos papeles valían en la calle", -0.5, "presente"),
           m(s, "Es decir: de cada cien pesos de guano", -0.5, "presente"))
    MOTIVO[s] = "Los adelantos con interés se cuentan sobre un arpa pareja; el golpe cae en el papel que valía unos cinco; la escena termina presente."
    ESTADO[s] = "presente (ep2, cola del guano) → bajo (arpa) → presente en «el uno por ciento al mes» → bajo → presente → golpe bajo → presente en el papel que valía cinco"
    LIBRES[s] = list(ESC[s].respiros)

    # ESC 9 · el arreglo de 1849 y el balance: «la deuda» (Prólogo) para el canje; aprender a medir para la cuenta de Quiroz; la rebelión (su comienzo quieto) para los desenlaces y la excepción;
    # la chacona cansada para el cierre de círculo (su bordón grave a 138–148 s cae justo antes de «Próximo episodio»); el tema del canal (provisional) llena la tarjeta.
    s = "s09"
    seg = etapa("golpe → la deuda (s08, «Entonces, el guano se gastaba antes de venderse»)", "ladeuda", "s08", "Entonces, el guano se gastaba antes de venderse", -5.1, -4.1, 4.5, 2.0,
                motivo="la deuda (Prólogo) lleva el cierre de s08 y el canje de 1849")
    marcas(seg, (seg["x_in"] + 4.5, "presente"), m("s08", "Entonces, el guano se gastaba antes de venderse", 0.0, "presente"), m(s, "Quedaba arreglar la deuda vieja", 1.0, "bajo"),
           m(s, "El arreglo fue un canje", -0.5, "presente"), m(s, "Así, la deuda reconocida llegó", -0.5, "bajo"))
    seg = etapa("la deuda → aprender a medir (s09, «El arreglo fue un canje»)", "aprend", s, "El arreglo fue un canje", -0.8, 0.6, 4.5, 1.4,
                motivo="aprender a medir (calma, medida) sostiene las cuentas: el canje y la cuenta de Quiroz")
    seg1 = seg
    M9 = [(seg["x_in"] + 4.5, "bajo"), m(s, "Los comisionados tenían que elegir una casa", -0.5, "bajo"), m(s, "Terminaron eligiendo a otra casa", -0.5, "presente"),
          m(s, "Además recibieron una comisión en bonos nuevos", 6.0, "bajo"), m(s, "Falta la cuenta que sacó Alfonso Quiroz", -0.5, "presente"),
          m(s, "Pasa de diez porque Quiroz cuenta también", -0.5, "bajo"), m(s, "Queda la última pregunta", -1.5, "presente")]
    seg = junta("aprender a medir → aprender a medir (s09, salta su hueco mudo)", "aprend", seg1["x_in"] + 43.0 - 1.4, -1.0, 1.0, 1.0, tp=47.0)
    xs = seg["x_in"]
    est = [e for g_, e in M9 if g_ <= xs - 0.7][-1]
    marcas(seg1, *[mm for mm in M9 if mm[0] <= xs - 0.7])
    marcas(seg, (xs + 1.0, est), *[mm for mm in M9 if mm[0] > xs + 1.7])
    seg["motivo"] = "salta el hueco mudo de aprender a medir sobre un compás"
    seg = etapa("aprender a medir → rebelión (s09, «Contra Kinder, los diplomáticos peruanos»)", "rebel", s, "Pasa de diez porque Quiroz cuenta también", -1.0, 1.0, 4.5, 0.4,
                motivo="la rebelión, en su comienzo quieto, lleva los desenlaces (La Fuente, el peculado) y crece hacia la excepción de La Mar")
    marcas(seg, (seg["x_in"] + 4.5, "bajo"), m(s, "Contra Kinder, los diplomáticos peruanos", 0.0, "bajo"), m(s, "Hubo excepciones, pero pocas", -0.5, "presente"),
           m(s, "José de La Mar devolvió", 0.0, "presente"))
    eco = FG(s, "Entonces, ¿cuán endeudado nace")
    seg = etapa("rebelión → chacona cansada (s09, «Entonces, ¿cuán endeudado nace un país…?»)", "cierre", s, "Entonces, ¿cuán endeudado nace", -7.5, -6.0, 5.0, 95.5,
                motivo="el eco de la pregunta central cae sobre la chacona cansada: el sistema sigue")
    marcas(seg, (seg["x_in"] + 5.0, "presente"), (eco + 3.0, "presente"), m(s, "Afuera, el Perú terminó debiendo", -0.5, "bajo"), m(s, "Eran reclamos que casi no valían nada", -0.5, "presente"),
           m(s, "Un año después, en marzo de mil ochocientos cincuenta", -0.5, "bajo"))
    prox = F(s, "Próximo episodio")
    g_pr = G(s, prox["desde"])
    dur9 = ESC[s].dur
    seg = junta("la chacona cansada → tema del canal (s09, «Próximo episodio»)", "tema", g_pr, -4.4, -2.2, 4.0, tp=0.5)
    seg["marcas"] = [(seg["x_in"] + 4.0, "presente"), (G(s, prox["hasta"]) + 0.3, "protagonista"), (START[s] + dur9 - 1.5, "protagonista")]
    cierra(seg, START[s] + dur9 - 1.2, 1.2)
    seg["motivo"] = "el tema del canal (provisional) entra con «Próximo episodio» y cubre la tarjeta hasta el último cuadro"
    MOTIVO[s] = "El balance sin subrayar las cifras: la deuda y aprender a medir sostienen el canje y la cuenta de Quiroz; la rebelión, quieta, lleva los desenlaces; la chacona cansada cierra el círculo y el tema llega como respuesta anclado a «Próximo episodio»."
    ESTADO[s] = "presente (la deuda) → bajo → presente → bajo (cuenta de Quiroz) → presente en la última pregunta → bajo (rebelión) → presente en la excepción → chacona presente en el eco → bajo → presente → tema protagonista hasta el final"
    LIBRES[s] = list(ESC[s].respiros) + [(fin_voz(s), dur9 + 1.0)]


if V4 and "--plan" in sys.argv:
    for _e in EMPALMES:
        print(f"  {_e['episodio_s']:8.2f} s · {_e['de']} → {_e['a']} (compás de la entrante en su s {_e['compas_de_B_en_pista_s']}) · {_e['que']}")
arma()


# ───────────────────────── montaje ─────────────────────────
def monta():
    SALIDA.mkdir(parents=True, exist_ok=True)
    for viejo in SALIDA.glob(f"s??-{VERSION}*.mp3"):
        viejo.unlink()
    PLAN = reparte()
    resumen = {}
    for s in ORDEN:
        capas = PLAN[s]
        esc = ESC[s]
        if not capas:
            raise SystemExit(f"{s}: la escena no tiene música (la música nunca falta)")
        mix, t0, inf = MS.render_escena(esc, capas, FU, LIBRES.get(s, []))
        ps = MS.piezas(esc, mix, t0, f"{s}-{VERSION}")
        for p in ps:
            MS.escribe_mp3(p["audio"], SALIDA / p["archivo"])
        resumen[s] = {"piezas": [{"archivo": p["archivo"], "desde_s": p["desde_s"], "dura_s": round(len(p["audio"]) / MS.SR, 2),
                                  "mb": round((SALIDA / p["archivo"]).stat().st_size / 1e6, 2)} for p in ps],
                      "capas": inf, "motivo": MOTIVO[s], "estado": ESTADO[s], "voz_lufs": round(esc.voz_lufs, 1), "dur": round(esc.dur, 2)}
        print(s, f"{esc.dur:6.1f} s", " · ".join(f"{p['archivo']} desde {p['desde_s']:.2f} ({len(p['audio']) / MS.SR:.1f} s, "
                                                 f"{(SALIDA / p['archivo']).stat().st_size / 1e6:.2f} MB)" for p in ps))
    holguras = {f"{sg['pista']} (G {sg['x_in'] if sg['x_in'] is not None else 0:.0f})": sg["holgura_s"] for sg in SEGS}
    out = {"version": "v4" if V4 else "v3", "fecha": "2026-12-05", "escenas": resumen, "empalmes": EMPALMES, "usos_de_pista_s": USOS, "holgura_de_pista_s": holguras,
           "maestros_wav": MAESTRO_INFO}
    if V4:
        # la v4 NO pisa musica_v2.json ni escenas.json (los lee el animatic): queda aparte, con el mismo formato que musica_v2.json
        (AQUI / "musica_v4.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        (AQUI / "musica_v4_piezas.json").write_text(json.dumps(resumen, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        escenas_v4(resumen)
    else:
        (AQUI / "musica_v3.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        # musica_v2.json lleva lo mismo que el v3 para `animatic_construir.py` (mismo nombre que en el Ep. 1)
        (AQUI / "musica_v2.json").write_text(json.dumps(resumen, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        actualiza_escenas(resumen)
    print("\nempalmes:")
    for e in EMPALMES:
        print(f"  {e['episodio_s']:8.2f} s · {e['que']} · {e['de']} → {e['a']} ({e['L_s']} s)")
    print("\nholgura de cada pista (s que sobran al final del tramo):", holguras)


DUCK_NOMINAL = -22
DUCKING_V3 = ('música v3 mezclada en la pista (mezcla «pista», musica_v3_2026-12-05.md): continua, de la biblioteca común, sin estado «ausente»; '
              'bajo la voz queda de 21 a 23 dB por debajo de ella (rango del canal, 20–24 dB); en las pausas no sube más de 5 dB, salvo en los respiros '
              'de montaje que el plan da a la música')


def audio_de(s, resumen, silencio):
    a = {}
    ps = resumen.get(s, {}).get("piezas", [])
    if ps:
        a["musica"] = [{"archivo": p["archivo"], "nivel": 1.0, "desde_s": p["desde_s"], "mezcla": "pista"} for p in ps]
        a["duck_db"] = DUCK_NOMINAL
    if silencio:
        a["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    return a


def actualiza_escenas(resumen):
    """escenas.json lo genera animatic_construir.py; aquí se reescribe solo el audio y el estado de la música (los ambientes, si los hay, se conservan)."""
    ruta = AQUI / "escenas.json"
    data = json.loads(ruta.read_text(encoding="utf-8"))
    for e in data["escenas"]:
        amb = (e.get("audio") or {}).get("ambientes")
        e["audio"] = audio_de(e["id"], resumen, (e.get("audio") or {}).get("silencio"))
        if amb:
            e["audio"]["ambientes"] = amb
        e["estado_musica"] = resumen[e["id"]]["estado"]
    data["excepciones"] = [x for x in data.get("excepciones", []) if x["regla"] not in ("estados-musica", "ducking")]
    ruta.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


ESCENAS_V4 = HIST / "out" / "ep2-m4" / "escenas_musica_v4.json"      # copia de escenas.json con la música v4 (solo para medir; fuera de git)


def escenas_v4(resumen):
    """Copia de escenas.json con el bloque `audio` de la v4 (sin tocar el original) para que `mezcla_audio` reconstruya la mezcla con las piezas m4."""
    data = json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))
    for e in data["escenas"]:
        amb = (e.get("audio") or {}).get("ambientes")
        e["audio"] = audio_de(e["id"], resumen, (e.get("audio") or {}).get("silencio"))
        if amb:
            e["audio"]["ambientes"] = amb
        e["estado_musica"] = resumen[e["id"]]["estado"]
    ESCENAS_V4.parent.mkdir(parents=True, exist_ok=True)
    ESCENAS_V4.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def repetidos(ventana_s=3.0, umbral=0.985):
    """¿Algún tramo de música suena dos veces? Compara, sobre la música SECA (sin ducking) de la línea de tiempo, todas las ventanas de 3 s entre sí
    (huella de croma y timbre); lista los pares de ventanas casi idénticas separadas por más de 6 s."""
    import librosa
    sr = 16000
    hop = 1600
    frames = []
    for t in LINEA:
        a, b = t["env"][0][0], t["env"][-1][0]
        x = FU.audio(t["pista"]).mean(1)
        seg = x[int((a + t["k"]) * MS.SR):int((b + t["k"]) * MS.SR)]
        y = librosa.resample(seg.astype(np.float32), orig_sr=MS.SR, target_sr=sr)
        ch = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=hop)
        mf = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13, hop_length=hop)[1:]
        v = np.vstack([ch, mf / (np.abs(mf).max() + 1e-9)])
        frames.append((a, v))
    n = int(ventana_s * 10)
    W, T = [], []
    for a, v in frames:
        for i in range(0, v.shape[1] - n, 5):
            w = v[:, i:i + n].flatten()
            W.append(w / (np.linalg.norm(w) + 1e-9))
            T.append(a + i / 10)
    W, T = np.array(W), np.array(T)
    sim = W @ W.T
    pares = []
    for i in range(len(W)):
        for j in range(i + 1, len(W)):
            if sim[i, j] > umbral and abs(T[i] - T[j]) > 6.0:
                pares.append((round(float(T[i]), 1), round(float(T[j]), 1), round(float(sim[i, j]), 3)))
    return pares


def mide():
    """Reconstruye la mezcla como la arma el motor y mide: huecos de música (más de 0,5 s bajo −60 dBFS), voz sobre música por escena, cobertura,
    sonoridad integrada y tramos repetidos. Escribe musica_v3_medidas.json."""
    import mezcla_audio as MA
    esc_json = ESCENAS_V4 if V4 else AQUI / "escenas.json"
    capas, filas, fps, total = MA.reconstruye(VIDEO, esc_json)
    mus = capas["musica"]
    db = MA.nivel_db(mus, 0.1, 0.05)
    t = np.arange(len(db)) * 0.05 + 0.05
    silencios = []
    for f in filas:
        au = f["e"].get("audio") or {}
        if au.get("silencio"):
            b = f["e"]["beats"]
            silencios.append((f["inicio"] / fps + b[au["silencio"]["desde_beat"]], f["inicio"] / fps + b[au["silencio"]["hasta_beat"]]))
    UMBRAL = -60.0
    huecos, i = [], 0
    while i < len(db):
        if db[i] < UMBRAL:
            k = i
            while k < len(db) and db[k] < UMBRAL:
                k += 1
            a, b = t[i] - 0.05, t[k - 1] + 0.05
            if b - a > 0.5:
                dentro = any(a >= sa - 0.6 and b <= sb + 0.6 for sa, sb in silencios)
                huecos.append({"desde_s": round(a, 2), "dura_s": round(b - a, 2), "silencio_declarado": dentro})
            i = k
        else:
            i += 1
    tmp = HIST / "out" / ("ep2-m4" if V4 else "ep2-m3")
    m = MA.mide(capas, filas, fps, total, esc_json, tmp)
    nivel_min = float(np.min(db[(t > 0.3) & (t < total / fps - 0.3)]))
    rep = repetidos()
    out = {"duracion_s": round(total / fps, 2), "umbral_hueco_dbfs": UMBRAL, "huecos_mayores_de_0_5_s": huecos,
           "nivel_minimo_musica_dbfs_100ms": round(nivel_min, 1), "lufs_integrado": m["lufs_integrado"], "lra": m["lra"],
           "subidas_8db": m["subidas_8db"], "subidas_por_minuto": m["subidas_por_minuto"], "tarjeta_final": m["tarjeta_final"], "silencio": m["silencio"],
           "ventanas_de_3s_repetidas": rep, "escenas": m["escenas"]}
    (AQUI / ("musica_v4_medidas.json" if V4 else "musica_v3_medidas.json")).write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"\nduración {out['duracion_s']} s · LUFS integrado {out['lufs_integrado']} · LRA {out['lra']} · subidas de 8 dB: {out['subidas_8db']} ({out['subidas_por_minuto']}/min)")
    print("huecos de música > 0,5 s:", huecos or "ninguno")
    if rep:
        ini = sorted({round(r[0]) // 10 * 10 for r in rep})
        print(f"ventanas de 3 s con huella parecida (> 0,985): {len(rep)} · en decenas de segundos de la primera ventana: {ini[:30]}  (los drones estacionarios la dan por falsa; la lista completa está en musica_v3_medidas.json)")
    else:
        print("ventanas de 3 s repetidas: ninguna")
    print("nivel mínimo de la música (100 ms, sin los bordes):", out["nivel_minimo_musica_dbfs_100ms"], "dBFS")
    print("tarjeta final:", m["tarjeta_final"], "· silencio:", m["silencio"])
    for e in out["escenas"]:
        print(f"  {e['escena']}: voz {e['voz_lufs']} · música bajo voz {e['musica_bajo_voz_lufs']} · voz sobre música {e['voz_sobre_musica_db']} dB · cobertura {e['cobertura_musica']} %")


if __name__ == "__main__":
    monta()
    if "--medir" in sys.argv:
        mide()
