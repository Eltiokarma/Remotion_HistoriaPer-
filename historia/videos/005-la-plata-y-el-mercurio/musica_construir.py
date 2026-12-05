"""Música v3 del Ep. 1 (5 de diciembre de 2026): música continua, de principio a fin, con la biblioteca común de la serie.

    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py            → monta todo y actualiza escenas.json
    python3 historia/videos/005-la-plata-y-el-mercurio/musica_construir.py --medir    → además reconstruye la mezcla y la mide (huecos, ducking, LUFS)

Pedido de Gerson (5-dic-2026): «Todo el video tiene que tener música… no segmentemos la música para un episodio.» Regla de la serie
(`historia/musica/BIBLIOTECA.md`): la música es continua y sale de la biblioteca común; puede cambiar de estado (bajo, presente,
protagonista, pico) y de pista, pero nunca falta. El único silencio es el declarado en s06, 2,35 s tras «y perdió» (**a confirmar con Gerson**).

Cómo está hecho:

- La música se piensa como UNA línea de tiempo del episodio, no escena por escena: cada tramo es una pista (o unos stems) con su segundo de
  pista en cada instante (`tp = G + k`, G = segundo del episodio) y su envolvente de estados. `reparte()` lo corta por escenas; si un tramo
  cruza el corte entre dos escenas, la escena que sale lo apaga y la que entra lo enciende en el mismo 0,5 s (suma constante: la misma música
  sigue de largo, sin doble nivel). Ningún cambio de estado cae a menos de 0,6 s de un corte.
- Los empalmes entre pistas son fundidos cruzados de potencia constante de 3 a 7 s que empiezan en un pulso (o compás) de la pista que sale
  y de la que entra (`scripts/musica_compas.py`: pulsos de librosa, compás inferido por la energía grave). Los bucles saltan un número entero
  de compases. Todo es inferido de la señal: nadie lo ha oído.
- Las anclas son TEXTO de la voz (frases de `narracion_tiempos.json`, palabras de `voz_palabras.json`), respiros de montaje o claves de
  mascotas: si la voz se regraba, se vuelve a correr y todo cae en su lugar; si un texto ya no está, falla en vez de adivinar.
- El ducking por frase, el tope de 5 dB en las pausas y las piezas de 2 MB o menos están en `scripts/musica_spotting.py`.

Qué pista va en cada escena y por qué, y las medidas: `musica_v3_2026-12-05.md`. La v2 (`sNN-m2*.mp3`, con «ausente») sigue en `musica/`; su
constructor está en `musica_construir_v2.py`.

Orden de los constructores cuando cambia el animatic: `animatic_construir.py` → `musica_construir.py` → `sonido_construir.py`.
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

VIDEO = "005-la-plata-y-el-mercurio"
PUB = HIST / "public" / "videos" / VIDEO
SALIDA = PUB / "musica"
VERSION = "m3"                      # sNN-m3.mp3 (o sNN-m3a.mp3, sNN-m3b.mp3 si la escena lleva varias piezas)
DRIVE = HIST / "musica" / "suno" / "drive"
PRO = HIST / "public" / "videos" / "001-el-hombre" / "musica"
REJILLAS = HIST / "musica" / "rejillas.json"

TENSION, RESPIRO, RECORRIDO = "ep1-tension_v2", "ep1-respiro_v1", "ep1-recorrido_v1"
GOLPE, REBELION, CIERRE, MASCOTAS = "ep1-golpe_v1", "ep1-rebelion_v1", "ep1-cierre_v1", "serie-mascotas_v1"
EP2_REC = "ep2-recorrido_v1"                       # Suno de Gerson, pista del Ep. 2 («el mar»)
APRENDER = "prologo-s05-aprender-a-medir"           # Suno de Gerson (Pro, 10-nov), Prólogo
TEMA_P = "tema-provisional"                         # sintetizado, Prólogo; hasta que exista el tema definitivo
# stems de ep1-tension (inferido por espectro, `musica_v2_2026-12-03.md` §1): «Keyboard» es el pedal grave en mi; el resto, sumado, completa la mezcla
PEDAL = ("Keyboard",)
RESTO = ("Bass", "Guitar", "Strings", "Synth", "Woodwinds")

EXTRA = {TEMA_P: PRO / "s07-tema.mp3", APRENDER: PRO / "s05-aprender-a-medir.mp3"}
RUTA = {n: DRIVE / f"{n}.wav" for n in (TENSION, RESPIRO, RECORRIDO, GOLPE, REBELION, CIERRE, MASCOTAS, EP2_REC)} | EXTRA
BPM = {TENSION: 64, RESPIRO: 68, RECORRIDO: 76, GOLPE: 61, REBELION: 56, CIERRE: 58, MASCOTAS: 103, EP2_REC: 76, APRENDER: 72, TEMA_P: 80}

ESC = MS.carga_escenas(AQUI, PUB)
FU = MS.Fuentes(DRIVE, EXTRA)
DATOS = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
ORDEN = list(ESC)
START, _a = {}, 0.0
for _s in ORDEN:
    START[_s] = _a
    _a += ESC[_s].dur
TOTAL = _a
REJ = {n: C.rejilla(n, RUTA[n], BPM[n], REJILLAS) for n in BPM if n != TEMA_P}


# ───────────────────────── anclas ─────────────────────────
def F(s, texto, n=0):
    return ESC[s].frase(texto, n)


def W(s, texto, n=0):
    return ESC[s].palabra(texto, n)


def R(s, k):
    return ESC[s].respiro(k)


def G(s, t):
    """Segundo del episodio de un segundo de escena."""
    return START[s] + t


def mascota(s, especie):
    """Primer segundo en que la mascota está a la vista (su primera clave con opacidad 1)."""
    for m in DATOS[s]["props"].get("mascotas", []):
        if m["especie"] == especie:
            for c in m["claves"]:
                if c.get("opacidad", 1) > 0:
                    return c["en"]
    raise SystemExit(f"{s}: no hay {especie}")


def golpes_graves(pista, desde, hasta):
    """Ataques fuertes bajo 150 Hz (el frame drum) en un tramo de la pista: lista de (segundo, fuerza)."""
    x = FU.audio(pista).mean(1)
    sr = MS.SR
    seg = x[int(desde * sr):int(hasta * sr)]
    from scipy.signal import butter, sosfilt
    lo = sosfilt(butter(4, 150, "lowpass", fs=sr, output="sos"), seg)
    hop = sr // 100
    n = len(lo) // hop
    e = np.sqrt((lo[: n * hop].reshape(n, hop) ** 2).mean(1))
    d = np.maximum(0, np.diff(20 * np.log10(e + 1e-6)))
    picos = [(desde + i / 100, float(d[i])) for i in range(1, len(d) - 1) if d[i] > d[i - 1] and d[i] >= d[i + 1] and d[i] > 6]
    return sorted(picos, key=lambda p: -p[1])


# ───────────────────────── la línea de tiempo ─────────────────────────
LINEA = []          # tramos: {pista, stems, k, env [(G, estado)], motivo, grupo}
EMPALMES = []       # para el informe: qué se empalmó, dónde y con qué desfase de pulso


def anexa(env, pts):
    """Añade puntos a una envolvente descartando los que quedarían antes de su último punto (un fundido más largo que lo previsto)."""
    out = list(env)
    for p in pts:
        if not out or p[0] > out[-1][0] + 0.05:
            out.append(p)
    return out


def tramo(pista, k, env, stems=None, motivo="", grupo=None):
    """Una pista con `tp = G + k` (G, segundo del episodio) y su envolvente `[(G, estado)]`. estado: None (fuera), «bajo», «presente»,
    «protagonista», «pico», «nota» o (estado, ganancia) para los fundidos de potencia constante."""
    for a, b in zip(env, env[1:]):
        if b[0] < a[0] - 1e-6:
            raise SystemExit(f"tramo {pista}: los puntos no van en orden ({a[0]:.2f} → {b[0]:.2f}; ¿un ancla cambió de lugar?)")
    LINEA.append({"pista": pista, "stems": stems, "k": k, "env": env, "motivo": motivo, "grupo": grupo or f"t{len(LINEA)}"})
    return LINEA[-1]


def sale(x0, x1, st, modo="ep", n=8):
    """Fundido de salida de x0 a x1 desde el estado `st`. «ep»: potencia constante (dos pistas distintas); «lin»: lineal (la misma pista)."""
    if modo == "lin":
        return [(x0, st), (x1, None)]
    return [(x0, st)] + [(x0 + (x1 - x0) * i / n, (st, math.cos(math.pi / 2 * i / n))) for i in range(1, n)] + [(x1, None)]


def entra(x0, x1, st, modo="ep", n=8):
    if modo == "lin":
        return [(x0, None), (x1, st)]
    return [(x0, None)] + [(x0 + (x1 - x0) * i / n, (st, math.sin(math.pi / 2 * i / n))) for i in range(1, n)] + [(x1, st)]


def informa(que, x, resid, a, b):
    EMPALMES.append({"que": que, "episodio_s": round(x, 2), "resid_pulso_s": round(resid, 3), "de": a, "a": b})


def primer_pulso(n, desde=0.4):
    return next(b for b in REJ[n]["beats"] if b >= desde)


def cruce_entrando_al_comienzo(que, sale_n, k_sale, entra_n, lo, hi, desde=0.4):
    """La pista `entra_n` entra por su primer pulso (≥ `desde`) y lo pone en el compás de la que sale más cercano al centro de [lo, hi].
    Devuelve (x, k_entra)."""
    x = C.pulso_en(REJ[sale_n], k_sale, lo, hi, compas=True)
    informa(que, x, 0.0, sale_n, entra_n)
    return x, primer_pulso(entra_n, desde) - x


def cruce_en_mitad(que, sale_n, k_sale, entra_n, k_entra, lo, hi):
    x, res = C.mejor_cruce(REJ[sale_n], k_sale, REJ[entra_n], k_entra, lo, hi)
    informa(que, x, res, sale_n, entra_n)
    return x


def bucle(que, nombre, k, tp_sale_deseado, tp_vuelve_deseado, despues_de=None):
    """El salto de un bucle de la misma pista: devuelve (x, k_nuevo). Sale en un compás cercano a `tp_sale_deseado` (no antes de `despues_de`,
    un G) y vuelve a otro compás cercano a `tp_vuelve_deseado`."""
    bares = np.array(REJ[nombre]["bares"])
    cand = bares[np.argsort(np.abs(bares - tp_sale_deseado))]
    sal = next(float(b) for b in cand if despues_de is None or b - k >= despues_de)
    vuel = float(bares[int(np.argmin(np.abs(bares - tp_vuelve_deseado)))])
    x = sal - k
    informa(que, x, 0.0, nombre, nombre + " (bucle)")
    return x, vuel - x


def estado_en(env, g):
    """El estado de una envolvente en g, si es el mismo a los dos lados (si no, el plan debe poner un punto lejos del corte)."""
    for (a, sa), (b, sb) in zip(env, env[1:]):
        if a - 1e-6 <= g <= b + 1e-6:
            if sa != sb:
                raise SystemExit(f"un cambio de estado ({sa} → {sb}) cae sobre el corte en G={g:.2f}; poner un punto a más de 0,6 s del corte")
            return sa
    raise SystemExit(f"G={g:.2f} está fuera de la envolvente")


def ref_de(t):
    """Sonoridad de referencia del tramo (o de su grupo: los dos lados de un bucle comparten referencia): la del audio usado, mezcla completa."""
    partes = []
    for u in LINEA:
        if u["grupo"] == t["grupo"]:
            tp0, tp1 = u["env"][0][0] + u["k"], u["env"][-1][0] + u["k"]
            if tp0 < -0.01:
                raise SystemExit(f"{u['pista']}: el tramo empieza en el segundo de pista {tp0:.2f} (antes del principio)")
            x = FU.audio(u["pista"])
            if tp1 * MS.SR > len(x) + MS.SR * 0.05:
                raise SystemExit(f"{u['pista']}: el tramo pide el segundo {tp1:.1f} y la pista dura {len(x) / MS.SR:.1f} s")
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
L_LARGO = 6.0      # s de un fundido cruzado entre dos pistas distintas
L_REC = 5.5

# ESC 0 · tensión (mi menor) desde el segundo 0: sin el pedal, la madera y los pulsos del arpa, muy bajos; el pedal entra con el final de la pregunta
# («durante el virreinato?»); la pista sigue de largo por el corte hacia s01.
s = "s00"
q = W(s, "durante el virreinato")
g_q = G(s, q["d"])
k_t0 = 20.8 - (g_q - 0.3)               # el pedal de ep1-tension (stem «Keyboard») empieza a sonar en el segundo 20,8 de la pista
# bucle de la tensión en s01: la pista se acaba a los 142,7 s; sale hacia 128 y vuelve hacia 55, en compases enteros
x_b1, k_t1 = bucle("tensión: bucle en s01", TENSION, k_t0, k_t0 + G("s01", 22.0), 55.0, despues_de=G("s01", 21.0))
L_B = 7.0
cita_a = G("s01", F("s01", "Hacia el final, lo dijeron en una línea")["desde"])
cita_b = G("s01", F("s01", "Empieza el abuso del Perú")["hasta"])
x_r, k_r = cruce_entrando_al_comienzo("tensión → respiro (s02, respiro de montaje)", TENSION, k_t1, RESPIRO, G("s02", 1.0), G("s02", 3.2), desde=0.6)
FIN_T = x_r + L_LARGO
for stems, nombre, ini_env in (
    (RESTO, "resto", [(0.0, None), (1.2, "bajo"), (g_q - 1.5, "bajo"), (g_q + 1.5, "presente")]),
    (PEDAL, "pedal", [(g_q - 0.8, None), (g_q + 1.5, "presente")]),
):
    tramo(TENSION, k_t0, ini_env + sale(x_b1, x_b1 + L_B, "presente", "lin"), stems, f"la tensión ({nombre}) abre el episodio; el pedal entra con la pregunta", grupo="ten")
    cita = [(cita_a - 0.2, "presente"), (cita_a + 0.8, "bajo"), (cita_b + 0.3, "bajo"), (cita_b + 1.8, "presente")]
    tramo(TENSION, k_t1, entra(x_b1, x_b1 + L_B, "presente", "lin") + cita + sale(x_r, FIN_T, "presente"), stems,
          f"bucle de la tensión ({nombre}) en s01; baja en la cita y se funde con el arpa en s02", grupo="ten")
LIBRES["s00"] = list(ESC["s00"].respiros)
MOTIVO["s00"] = "Música desde el primer cuadro: madera y arpa muy bajas; la pregunta central sube el pedal de mi, y la tensión sigue de largo por el corte (s01 no abre en silencio)."
ESTADO["s00"] = "bajo (madera y arpa) → presente (con el pedal, desde la pregunta) → sigue por el corte"

# ESC 1 · la tensión sigue (bucle); baja en la cita («Hacia el final…»); el gato roba el pescado y su motivo (serie-mascotas) suena una vez
s = "s01"
gato = G(s, mascota(s, "gato"))
tramo(MASCOTAS, 0.0 - (gato - 0.1), [(gato - 0.1, None), (gato + 0.15, "presente"), (gato + 5.0, "presente"), (gato + 5.8, None)],
      None, "el gato roba y come el pescado: el motivo pícaro de las mascotas, una vez, sobre la tensión")
LIBRES["s01"] = list(ESC["s01"].respiros)
MOTIVO["s01"] = "La tensión de s00 sigue de largo (con un bucle por compases); en la cita la palabra-texto manda y la música baja, no se va; el gato tiene su motivo."
ESTADO["s01"] = "presente → bajo en la cita → presente; mascotas presente en el gato"

# ESC 2 · mecanismo, de mesa: el arpa (ep1-respiro) entra en el respiro de montaje y queda como un hilo bajo; una nota grave (la quinta del final de
# ep1-golpe) en «premio»
s = "s02"
p = W(s, "su premio")
g_p = G(s, p["h"])
r2_1 = R(s, 1)
s3 = "s03"
rs3 = [R(s3, k) for k in range(3)]
lima = G(s3, F(s3, "llegó a Lima el virrey")["desde"])
# el arpa dura 137 s y s03 llega a la chacona hacia el segundo 55 de la escena: un bucle por compases en s03 (hacia el 20)
x_b0, k_r2 = bucle("arpa: bucle en s03", RESPIRO, k_r, k_r + G(s3, 20.0), 38.0, despues_de=G(s3, 19.0))
L_B0 = 5.0
x_rec, k_rec = cruce_entrando_al_comienzo("arpa → chacona (s03, contrabando en barcos franceses)", RESPIRO, k_r2, RECORRIDO, G(s3, rs3[0][0] - 3.0), G(s3, rs3[0][0] - 0.5), desde=0.0)
env_a = entra(x_r, x_r + L_LARGO, "presente")
env_a = anexa(env_a, [(G(s, 9.0), "presente"), (G(s, 12.0), "bajo"), (G(s, r2_1[0]) - 0.2, "bajo"), (G(s, r2_1[0]) + 0.6, "presente"),
                      (G(s, r2_1[1]) - 0.1, "presente"), (G(s, r2_1[1]) + 1.5, "bajo"), (lima - 0.5, "bajo"), (lima + 1.5, "presente")])
tramo(RESPIRO, k_r, anexa(env_a, [(G(s3, 12.0), "presente")]) + sale(x_b0, x_b0 + L_B0, "presente", "lin"), None,
      "el arpa: un hilo bajo las explicaciones de mesa; sube con el virrey que llega a Lima", grupo="arpa")
tramo(RESPIRO, k_r2, entra(x_b0, x_b0 + L_B0, "presente", "lin") + sale(x_rec, x_rec + L_REC, "presente"), None,
      "el arpa vuelve a lanzarse por compases enteros y se funde con la chacona al entrar el contrabando", grupo="arpa")
tramo(GOLPE, 140.0 - g_p - 0.1, [(g_p + 0.1, None), (g_p + 0.3, "nota"), (g_p + 3.2, "nota"), (g_p + 5.4, None)], None,
      "la palabra del episodio se oye sobre una sola nota grave (el final de ep1-golpe), encima del arpa")
LIBRES["s02"] = list(ESC["s02"].respiros)
MOTIVO["s02"] = "Escena de mecanismo: el arpa es un hilo, no un comentario; «premio» pesa por la nota grave que se suma, no por el vacío."
ESTADO["s02"] = "bajo (arpa) → presente en los respiros → nota grave en «premio»"

# ESC 3 · el arpa sube con el virrey; la chacona (ep1-recorrido, tema del episodio) entra con el contrabando en barcos franceses y baja un escalón en el
# gato sin cortarse; protagonista en el respiro de 14 s; baja con «Lo grueso se sacaba más abajo» y sigue de largo
s = s3
grueso = G(s, F(s, "Lo grueso se sacaba más abajo")["desde"])
k_ch = k_rec
env_ch = entra(x_rec, x_rec + L_REC, "presente")
env_ch = anexa(env_ch, [(G(s, rs3[0][1]) + 0.3, "presente"), (G(s, rs3[1][0]) - 0.4, "presente"), (G(s, rs3[1][0]) + 0.4, "bajo"), (G(s, rs3[1][1]) - 0.3, "bajo"),
                        (G(s, rs3[1][1]) + 1.0, "presente"), (G(s, rs3[2][0]) - 0.5, "presente"), (G(s, rs3[2][0]) + 1.0, "protagonista"), (G(s, rs3[2][1]) - 0.4, "protagonista"),
                        (G(s, rs3[2][1]) + 0.6, "presente"), (grueso, "presente"), (grueso + 1.5, "bajo")])
LIBRES[s] = list(ESC[s].respiros)
MOTIVO[s] = "La chacona se planta con el contrabando francés; en el gag la música baja un escalón en vez de callarse; el respiro largo es de la música."
ESTADO[s] = "bajo (arpa) → presente (virrey) → chacona presente → bajo en el gato → protagonista (respiro largo) → bajo"

# ESC 4 · la chacona sigue como cimiento bajo el corregidor, la mita y la residencia (el sistema que se repite); sube un escalón en los respiros del reparto
s = "s04"
juicio = G(s, F(s, "Al terminar su mandato")["desde"])
mita = G(s, F(s, "estaba la mita")["desde"])
rs4 = [R(s, k) for k in range(4)]
# el bucle de la chacona (la pista llega a 190 s): sale hacia el final de s04 y vuelve hacia el segundo 83, para que la parte alta (102–108 s) caiga en el
# primer respiro de s05
x_b2, k_ch2 = bucle("chacona: bucle en s04 (pausa del ciclo de tres pasos)", RECORRIDO, k_ch, k_ch + G(s, 80.0), 83.0, despues_de=G(s, 78.0))
L_B2 = 3.4
env_ch = anexa(env_ch, [(G(s, 1.0), "bajo"), (G(s, 6.0), "presente"), (G(s, rs4[0][0]) - 0.1, "presente"), (mita - 1.5, "presente"), (mita + 0.5, "bajo"),
                        (juicio - 0.4, "bajo"), (juicio + 1.2, "presente")])
tramo(RECORRIDO, k_ch, [p_ for p_ in env_ch if p_[0] < x_b2] + sale(x_b2, x_b2 + L_B2, "presente", "lin"), None,
      "la chacona: tema del episodio; desde el contrabando francés hasta el cierre de s04, cimiento bajo el sistema", grupo="chacona")
LIBRES[s] = list(ESC[s].respiros)
MOTIVO[s] = "La mita se cuenta con el mundo de la mina y la chacona muy baja debajo: la música no sale, se agacha. El ciclo de tres pasos se oye como un bajo que vuelve."
ESTADO[s] = "presente → bajo en la mita y Guamán Poma → presente en el juicio de residencia"

# ESC 5 · la chacona vuelve a su parte alta (bucle) y es protagonista en los respiros del recorrido del mercurio (boca de mina, piña, horno, barra);
# se funde con la tensión en «Ahí entraba el fraude»; baja en la playa y en la roca; presente con «Entonces…» y sigue por el corte
s = "s05"
rs = [R(s, k) for k in range(6)]
fraude = F(s, "Ahí entraba el fraude")["desde"]
playa_desde = F(s, "Y una piña sin quintar servía para comprar")["hasta"]
entonces = F(s, "el virrey cobraba su premio, el corregidor")["desde"]
x_t5 = C.pulso_en(REJ[RECORRIDO], k_ch2, G(s, rs[3][1] + 0.3), G(s, rs[3][1] + 2.5), compas=True)
L_T5 = G(s, fraude) + 0.8 - x_t5
k_t5 = primer_pulso(TENSION, 40.0) - x_t5      # la tensión entra hacia su segundo 40; se pega al pulso
informa("chacona → tensión (s05, «Ahí entraba el fraude»)", x_t5, 0.0, RECORRIDO, TENSION)
env2 = entra(x_b2, x_b2 + L_B2, "presente", "lin")
env2 = anexa(env2, [(G(s, rs[0][0]) - 0.1, "presente"), (G(s, rs[0][0]) + 0.8, "protagonista"), (G(s, rs[0][1]) - 0.3, "protagonista"), (G(s, rs[0][1]) + 0.3, "presente")])
for kk in (1, 2, 3):
    a, b = rs[kk]
    env2 = anexa(env2, [(G(s, a) - 0.1, "presente"), (G(s, a) + 0.8, "protagonista"), (G(s, b) - 0.3, "protagonista"), (G(s, b) + 0.3, "presente")])
tramo(RECORRIDO, k_ch2, env2 + sale(x_t5, x_t5 + L_T5, "presente"), None,
      "el camino del mercurio: la chacona vuelve a su parte alta, protagonista en los respiros (boca de mina, la piña, el horno, la barra)", grupo="chacona")
env_t = entra(x_t5, x_t5 + L_T5, "presente")
env_t = anexa(env_t, [(G(s, playa_desde) + 1.5, "presente"), (G(s, playa_desde) + 3.0, "bajo"), (G(s, rs[4][1]) + 1.0, "bajo"), (G(s, rs[4][1]) + 2.5, "presente"),
                      (G(s, rs[5][0]) - 0.3, "presente"), (G(s, rs[5][0]) + 1.5, "bajo"), (G(s, entonces) - 1.0, "bajo"), (G(s, entonces) + 0.8, "presente")])
s6 = "s06"
solto = W(s6, "soltó a los presos")["d"]
acus = W(s6, "lo acusaron")["d"]
r6 = [R(s6, k) for k in range(2)]
cita6 = F(s6, "Quiroz lo resume así")["desde"]
sil_a, sil_b = ESC[s6].silencio
carta = W(s6, "una última carta")["d"]
# el golpe: su zona más pesada (78-90 s de la pista) bajo la cita; dentro de ±3 s, el desfase que pone un golpe grave sobre «acusaron»
base = 82.0 - cita6
cands = golpes_graves(GOLPE, acus + base - 3, acus + base + 3)
tg = base if not cands else cands[0][0] - acus      # segundo de la pista en el segundo 0 de la escena
k_g = tg - START[s6]
x_g = cruce_en_mitad("tensión → golpe (s06, «soltó a los presos»)", TENSION, k_t5, GOLPE, k_g, G(s6, solto - 3.5), G(s6, solto - 1.5))
L_G = 5.0
tramo(TENSION, k_t5, env_t + sale(x_g, x_g + L_G, "presente"), None,
      "la tensión desde el desvío del mercurio; baja en la playa y en la roca; vuelve con «Entonces…» y cede a la marcha del golpe", grupo="tension2")
LIBRES[s] = list(ESC[s].respiros)
MOTIVO[s] = "La secuencia propia del episodio: la chacona con el camino del mercurio; en «Ahí entraba el fraude» la chacona cede a la tensión, que baja en la playa y en la roca."
ESTADO[s] = "presente → protagonista en los respiros (chacona) → presente (tensión) → bajo en la playa y la roca → presente con «Entonces…»"

# ESC 6 · la tensión sigue; el golpe entra cuando el juez suelta a los presos; un golpe del tambor cae con «lo acusaron»; presente en el respiro del
# soborno (con tope); PICO bajo la cita de Quiroz y corte en seco en «y perdió» (el silencio, confirmado por Gerson el 2026-12-05); tras el silencio vuelve la música:
# ep2-recorrido (el mar, del Ep. 2) bajo «una última carta», que se despide de Panamá, y bajo la cola de Alasta
s = s6
tramo(GOLPE, k_g, anexa(entra(x_g, x_g + L_G, "bajo"), [(G(s, r6[0][1]) + 0.3, "bajo"), (G(s, r6[0][1]) + 2.0, "presente"), (G(s, cita6) - 0.6, "presente"), (G(s, cita6) + 0.4, "pico"),
                                                          (G(s, sil_a), "pico"), (G(s, sil_a) + 0.01, None)]), None,
      "el veredicto acumula peso desde la reja; golpe del tambor con «lo acusaron»; pico bajo la cita y corte en seco en el silencio")
LIBRES[s] = []     # nota de Gerson (3-dic): en las pausas la música subía demasiado; en s06 ningún respiro es de la música
MOTIVO[s] = "Para que el silencio de «y perdió» se sienta, la música tiene que estar presente justo antes; y tiene que volver después, sin dejar un hueco: vuelve a los 2,35 s."
ESTADO[s] = "presente (tensión) → bajo/presente (golpe) → pico → silencio de 2,35 s (confirmado por Gerson el 2026-12-05) → bajo (ep2-recorrido)"

# ESC 7 · ep2-recorrido sigue bajo hasta «estalló»; la rebelión entra y sube; protagonista en el respiro de los denunciantes; el derrumbe en el golpe
# final de la pista, tras la fecha de la ejecución; después, el comienzo quieto de la pista, bajo, con «lo abolido»
s = "s07"
est = F(s, "estalló una gran rebelión")["desde"]
r7 = R(s, 0)
ejec = F(s, "La ejecución fue en mayo")["hasta"]            # la pausa larga quedó tras la frase de la fecha, no tras «ejecutado»
abol = F(s, "la Corona abolió dos de las cosas")["desde"]
tr = 138.0 - (ejec + 0.15)                                  # el golpe final de ep1-rebelion (138 s) cae en la pausa larga tras «en la plaza del Cuzco»
k_rb = tr - START[s]
k_e2 = primer_pulso(EP2_REC, 0.4) - G(s6, sil_b)
x_rb = cruce_en_mitad("ep2-recorrido → rebelión (s07, «estalló»)", EP2_REC, k_e2, REBELION, k_rb, G(s, est - 4.5), G(s, est - 2.5))
L_RB = 4.5
env_e = entra(G(s6, sil_b), G(s6, sil_b) + 1.4, "bajo")
env_e = anexa(env_e, [(G(s6, carta) - 0.3, "bajo"), (G(s6, carta) + 2.0, "presente"), (G(s, 8.0), "presente")])
tramo(EP2_REC, k_e2, env_e + sale(x_rb, x_rb + L_RB, "presente"), None,
      "el mar de ep2-recorrido (del Ep. 2): Ulloa sale del Perú y escribe desde Panamá; sigue bajo la cola de Alasta y las reformas de Areche")
env_r = entra(x_rb, x_rb + L_RB, "presente")
env_r = anexa(env_r, [(G(s, r7[0]) - 0.1, "presente"), (G(s, r7[0]) + 0.8, "protagonista"), (G(s, r7[1]) - 0.2, "protagonista"), (G(s, r7[1]) + 0.2, "presente"),
                      (G(s, ejec), "presente"), (G(s, ejec) + 0.1, "protagonista"), (G(s, ejec) + 3.0, "protagonista"), (G(s, ejec) + 4.2, None)])
tramo(REBELION, k_rb, env_r, None, "sube con la rebelión; protagonista en el respiro; el tutti se derrumba en el golpe final, en la pausa tras la fecha de la ejecución")
k_rb2 = 1.5 - G(s, abol - 0.5)
s8 = "s08"
qcita = F(s8, "Alfonso Quiroz lo dice así")
k_ci = 138.0 - G(s8, qcita["desde"])                       # el bordón grave de ep1-cierre (138 s) cae al empezar la cita final
x_c8 = cruce_en_mitad("rebelión → cierre (s08)", REBELION, k_rb2, CIERRE, k_ci, G(s8, 30.0), G(s8, 31.8))
L_C8 = 5.5
tramo(REBELION, k_rb2, entra(G(s, abol - 0.5), G(s, abol + 2.0), "bajo") + sale(x_c8, x_c8 + L_C8, "bajo"), None,
      "lo abolido: el comienzo quieto de la pista, bajo, que sigue por el corte hasta s08")
LIBRES[s] = list(ESC[s].respiros) + [(ejec, ejec + 4.2)]
MOTIVO[s] = "No es un triunfo: la vía legal terminó en una ejecución. El protagonismo es un derrumbe, no una fanfarria; lo abolido queda bajo, sin vacío."
ESTADO[s] = "bajo (mar) → presente → protagonista → derrumbe (protagonista) → bajo con lo abolido"

# ESC 8 · rebelión bajo hasta la primera mitad; ep1-cierre (la chacona cansada) presente en el respiro largo del gato (la seriedad sostiene el
# absurdo) y su bordón grave baja la cita final; sigue por el corte hacia s09 con el Prólogo
s = s8
x_ap = C.pulso_en(REJ[CIERRE], k_ci, G(s, qcita["hasta"] - 3.0), G(s, qcita["hasta"] - 0.5), compas=True)
k_ap = primer_pulso(APRENDER, 0.4) - x_ap
informa("cierre → aprender-a-medir (s08, cola de la cita)", x_ap, 0.0, CIERRE, APRENDER)
L_AP = 5.5
env_c = entra(x_c8, x_c8 + L_C8, "presente")
env_c = anexa(env_c, [(G(s, 40.0), "presente"), (G(s, R(s, 1)[0]) + 0.5, "presente"), (G(s, R(s, 1)[1]) + 1.0, "bajo"),
                      (G(s, qcita["desde"]) - 6.0, "bajo"), (G(s, qcita["desde"]) - 0.5, "presente")])
tramo(CIERRE, k_ci, env_c + sale(x_ap, x_ap + L_AP, "presente"), None, "la chacona cansada sostiene el absurdo del gato; su bordón grave baja la cita final de Quiroz")
LIBRES[s] = list(ESC[s].respiros)
MOTIVO[s] = "Sin hueco: la seriedad de la chacona cansada es la anempatía de la máquina que no castiga; el bordón grave baja la cita."
ESTADO[s] = "bajo (rebelión) → presente (cierre, respiro del gato) → bajo → presente en la cita (bordón)"

# ESC 9 · «aprender a medir» (Prólogo): la cuenta se entiende sin comentario; bucle de compases enteros en una pausa de la voz; se funde con ep1-cierre en s10
s = "s09"
x_b3, k_ap2 = bucle("aprender a medir: bucle en s09 (pausa tras «casi seis»)", APRENDER, k_ap, k_ap + G(s, 59.0), 20.0, despues_de=G(s, 57.0))
L_B3 = 3.4
s10 = "s10"
anio = F(s10, "Para ese año, el Perú ya se había prestado")["desde"]
r10 = [R(s10, k) for k in range(3)]
negro = r10[2][0] + 2.4
k_ci10 = 138.0 - G(s10, negro)                               # el bordón de ep1-cierre cae con el negro
x_ci = C.pulso_en(REJ[APRENDER], k_ap2, G(s10, 1.0), G(s10, 4.0), compas=True)
informa("aprender-a-medir → cierre (s10)", x_ci, 0.0, APRENDER, CIERRE)
L_CI = 5.5
env_p = entra(x_ap, x_ap + L_AP, "bajo")
env_p = anexa(env_p, [(G(s, 3.0), "bajo"), (G(s, 9.0), "presente"), (G(s, 49.0), "presente")])
tramo(APRENDER, k_ap, env_p + sale(x_b3, x_b3 + L_B3, "presente", "lin"), None, "remanso para la cuenta: la música no comenta; mide con ella", grupo="aprender")
tramo(APRENDER, k_ap2, anexa(entra(x_b3, x_b3 + L_B3, "presente", "lin"), [(G(s, ESC[s].dur) - 4.0, "presente")]) + sale(x_ci, x_ci + L_CI, "presente"), None,
      "el mismo remanso, vuelto a lanzar por compases enteros; entrega a ep1-cierre en el comienzo de s10", grupo="aprender")
LIBRES[s] = list(ESC[s].respiros)
MOTIVO[s] = "Remanso: la cifra la dice la voz; la música no comenta. Es el «aprender a medir» del Prólogo, que dice lo mismo que la cuenta de Quiroz."
ESTADO[s] = "bajo → presente"

# ESC 10 · ep1-cierre (la chacona cansada: el sistema sigue) baja con «Para ese año» y deja su bordón con el negro; el motivo de las mascotas
# (su final) con el gato, que se funde en el tema del canal (provisional), protagonista hasta el último cuadro
s = s10
falta = F(s, "Falta saber quién pagó")
prox = F(s, "Próximo episodio")
dur = ESC[s].dur
tramo(CIERRE, k_ci10, anexa(entra(x_ci, x_ci + L_CI, "presente"), [(G(s, anio) - 1.0, "presente"), (G(s, anio) + 1.0, "bajo"), (G(s, negro) - 1.0, "bajo"),
                                                                    (G(s, negro) + 5.0, "bajo"), (G(s, negro) + 9.0, None)]), None,
      "la chacona cansada: el sistema sigue; con «Para ese año» baja y su bordón grave termina con el negro")
tramo(MASCOTAS, 81.0 - G(s, negro - 0.8), [(G(s, negro - 0.8), None), (G(s, negro), "protagonista"), (G(s, falta["desde"]) + 1.5, "presente"), (G(s, falta["desde"]) + 3.0, None)], None,
      "el gato cruza en negro: el final del motivo de las mascotas (la grave), que se funde con la entrada del tema")
tramo(TEMA_P, 0.0 - G(s, falta["desde"] - 0.3), [(G(s, falta["desde"] - 0.3), None), (G(s, falta["desde"]) + 1.2, "presente"), (G(s, prox["hasta"]), "presente"),
                                                (G(s, prox["hasta"]) + 1.2, "protagonista"), (START[s] + dur - 1.2, "protagonista"), (START[s] + dur, None)], None,
      "el tema del canal (provisional) entra con el gato y la última pregunta; protagonista en la tarjeta final hasta el último cuadro")
LIBRES[s] = list(ESC[s].respiros) + [(MS.bloques_voz(ESC[s])[-1][1], dur + 1.0)]
MOTIVO[s] = "El tema llega como respuesta, anclado por texto a «Falta saber…» y «Próximo episodio», y cubre la tarjeta hasta el final; la chacona cansada baja con «Para ese año»."
ESTADO[s] = "presente → bajo → mascotas protagonista (breve) → tema protagonista hasta el final"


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
        mix, t0, inf = MS.render_escena(esc, capas, FU, LIBRES.get(s))
        ps = MS.piezas(esc, mix, t0, f"{s}-{VERSION}")
        for p in ps:
            MS.escribe_mp3(p["audio"], SALIDA / p["archivo"])
        resumen[s] = {"piezas": [{"archivo": p["archivo"], "desde_s": p["desde_s"], "dura_s": round(len(p["audio"]) / MS.SR, 2),
                                  "mb": round((SALIDA / p["archivo"]).stat().st_size / 1e6, 2)} for p in ps],
                      "capas": inf, "motivo": MOTIVO[s], "estado": ESTADO[s], "voz_lufs": round(esc.voz_lufs, 1), "dur": round(esc.dur, 2)}
        print(s, f"{esc.dur:6.1f} s", " · ".join(f"{p['archivo']} desde {p['desde_s']:.2f} ({len(p['audio']) / MS.SR:.1f} s, "
                                                 f"{(SALIDA / p['archivo']).stat().st_size / 1e6:.2f} MB)" for p in ps))
    out = {"version": "v3", "fecha": "2026-12-05", "escenas": resumen, "empalmes": EMPALMES}
    # musica_v3.json es el vigente; musica_v2.json lleva lo mismo porque `animatic_construir.py` y `sonido_construir.py` lo leen por ese nombre
    (AQUI / "musica_v3.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (AQUI / "musica_v2.json").write_text(json.dumps(resumen, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    actualiza_escenas(resumen)
    print("\nempalmes:")
    for e in EMPALMES:
        print(f"  {e['episodio_s']:8.2f} s · {e['que']} · residual de pulso {e['resid_pulso_s'] * 1000:.0f} ms")


def audio_de(s, resumen, silencio):
    """El bloque `audio` de una escena."""
    a = {}
    ps = resumen.get(s, {}).get("piezas", [])
    if ps:
        a["musica"] = [{"archivo": p["archivo"], "nivel": 1.0, "desde_s": p["desde_s"], "mezcla": "pista"} for p in ps]
    if silencio:
        a["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
    return a


DUCKING_V3 = ('música v3 mezclada en la pista (mezcla «pista», musica_v3_2026-12-05.md): continua, sin estado «ausente» (regla de la serie, historia/musica/BIBLIOTECA.md); '
              'bajo la voz queda de 21 a 23 dB por debajo de ella (más hondo que los 12–18 dB de CLAUDE §6, como pidió auditoria_sonido_2026-12-03.md §4, para que la voz mande sin que la música bombee); '
              'en las pausas no sube más de 5 dB sobre ese nivel salvo en los respiros que el plan da a la música (nota de Gerson del 3 de diciembre)')


def actualiza_escenas(resumen):
    """escenas.json es generado por animatic_construir.py, que lee musica_v2.json (el nombre se conserva); aquí se reescribe solo el audio y
    el estado de la música para que un solo comando deje todo montado sin regenerar el resto (mismo resultado que regenerar)."""
    ruta = AQUI / "escenas.json"
    data = json.loads(ruta.read_text(encoding="utf-8"))
    for e in data["escenas"]:
        amb = (e.get("audio") or {}).get("ambientes")   # los ambientes del sonido v2 (sonido_construir.py) no son de la música: se conservan
        e["audio"] = audio_de(e["id"], resumen, (e.get("audio") or {}).get("silencio"))
        if amb:
            e["audio"]["ambientes"] = amb
        e["estado_musica"] = resumen[e["id"]]["estado"]
    exc = [x for x in data.get("excepciones", []) if x["regla"] not in ("estados-musica", "ducking")]
    k = next((i for i, x in enumerate(exc) if x["regla"] == "camara-con-motivo"), len(exc))
    exc.insert(k, {"regla": "ducking", "motivo": DUCKING_V3})
    data["excepciones"] = exc
    ruta.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def mide():
    """Reconstruye la mezcla como la arma el motor y mide: huecos de música (más de 0,5 s sin música, salvo el silencio declarado), voz sobre
    música por escena y sonoridad integrada. Escribe musica_v3_medidas.json."""
    import mezcla_audio as MA
    capas, filas, fps, total = MA.reconstruye(VIDEO, AQUI / "escenas.json")
    mus = capas["musica"]
    db = MA.nivel_db(mus, 0.1, 0.05)                 # ventanas de 100 ms cada 50 ms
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
                dentro = any(a >= sa - 0.4 and b <= sb + 0.4 for sa, sb in silencios)
                huecos.append({"desde_s": round(a, 2), "dura_s": round(b - a, 2), "silencio_declarado": dentro})
            i = k
        else:
            i += 1
    tmp = HIST / "out" / "ep1-m3"
    m = MA.mide(capas, filas, fps, total, AQUI / "escenas.json", tmp)
    nivel_min = float(np.min(db[(t > 0.3) & (t < total / fps - 0.3)]))
    out = {"duracion_s": round(total / fps, 2), "umbral_hueco_dbfs": UMBRAL, "huecos_mayores_de_0_5_s": huecos,
           "nivel_minimo_musica_dbfs_100ms": round(nivel_min, 1), "lufs_integrado": m["lufs_integrado"], "lra": m["lra"],
           "subidas_8db": m["subidas_8db"], "subidas_por_minuto": m["subidas_por_minuto"], "tarjeta_final": m["tarjeta_final"], "silencio": m["silencio"],
           "escenas": m["escenas"]}
    (AQUI / "musica_v3_medidas.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"\nduración {out['duracion_s']} s · LUFS integrado {out['lufs_integrado']} · LRA {out['lra']}")
    print("huecos de música > 0,5 s:", huecos or "ninguno")
    print("nivel mínimo de la música (100 ms, sin los bordes):", out["nivel_minimo_musica_dbfs_100ms"], "dBFS")
    for e in out["escenas"]:
        print(f"  {e['escena']}: voz {e['voz_lufs']} · música bajo voz {e['musica_bajo_voz_lufs']} · voz sobre música {e['voz_sobre_musica_db']} dB · cobertura {e['cobertura_musica']} %")


if __name__ == "__main__":
    monta()
    if "--medir" in sys.argv:
        mide()
