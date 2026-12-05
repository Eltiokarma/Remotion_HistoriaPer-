"""Música v3 del Ep. 2 (5 de diciembre de 2026): continua, de punta a punta, con la biblioteca común de la serie.

    python3 historia/videos/002-saqueo-patriota/musica_construir.py            → monta todo y actualiza escenas.json
    python3 historia/videos/002-saqueo-patriota/musica_construir.py --medir    → además reconstruye la mezcla y la mide (huecos, ducking, LUFS, repetidos)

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
VERSION = "m3"                      # sNN-m3.mp3 (o sNN-m3a.mp3, sNN-m3b.mp3 si la escena lleva varias piezas)
REJILLAS = AQUI / "musica_rejillas.json"   # caché propia (la común, musica/rejillas.json, es de las pistas de Suno)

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
RUTA = {n: PUBV / v[0] for n, v in PISTAS.items()}
BPM = {n: v[1] for n, v in PISTAS.items()}
FAMILIA = {n: v[2] for n, v in PISTAS.items()}
assert len(set(FAMILIA.values())) == len(FAMILIA), "dos pistas del mismo material"
# Pares que son recortes de la misma música (huella de croma y timbre, 5-dic-2026): no se usan los dos en el episodio.
IGUALES = [("cuenta", "003-s04-animatic"), ("objec", "003-s03-animatic"), ("mecan", "003-s02-animatic"), ("aprend", "003-s06-animatic"),
           ("serie", "003-s07-animatic"), ("pais", "p6-s03"), ("tajadas", "p6-s00")]   # solo documentan lo que se descartó; ninguna de las del lado derecho está en PISTAS

ESC = MS.carga_escenas(AQUI, PUB)
DRIVE = HIST / "musica" / "suno" / "drive"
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
    carpeta = HIST / "out" / "ep2-m3"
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
    out = {"version": "v3", "fecha": "2026-12-05", "escenas": resumen, "empalmes": EMPALMES, "usos_de_pista_s": USOS, "holgura_de_pista_s": holguras,
           "maestros_wav": MAESTRO_INFO}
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
    capas, filas, fps, total = MA.reconstruye(VIDEO, AQUI / "escenas.json")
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
    tmp = HIST / "out" / "ep2-m3"
    m = MA.mide(capas, filas, fps, total, AQUI / "escenas.json", tmp)
    nivel_min = float(np.min(db[(t > 0.3) & (t < total / fps - 0.3)]))
    rep = repetidos()
    out = {"duracion_s": round(total / fps, 2), "umbral_hueco_dbfs": UMBRAL, "huecos_mayores_de_0_5_s": huecos,
           "nivel_minimo_musica_dbfs_100ms": round(nivel_min, 1), "lufs_integrado": m["lufs_integrado"], "lra": m["lra"],
           "subidas_8db": m["subidas_8db"], "subidas_por_minuto": m["subidas_por_minuto"], "tarjeta_final": m["tarjeta_final"], "silencio": m["silencio"],
           "ventanas_de_3s_repetidas": rep, "escenas": m["escenas"]}
    (AQUI / "musica_v3_medidas.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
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
