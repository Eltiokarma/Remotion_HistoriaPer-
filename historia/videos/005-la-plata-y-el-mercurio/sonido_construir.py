"""Sonido v2 del Ep. 1 (3 de diciembre de 2026): efectos y ambientes de Higgsfield montados sobre la música v2.

    python3 historia/videos/005-la-plata-y-el-mercurio/sonido_construir.py            → arma el plan, escribe sonido_v2.json y escenas.json
    python3 historia/videos/005-la-plata-y-el-mercurio/sonido_construir.py --medir    → además reconstruye la mezcla, la mide y saca los extractos

Es el plan de §3 y §4 de `auditoria_sonido_2026-12-03.md` («El expediente se oye seco; el mundo se oye cuando entramos en él; la
música llega cuando la historia se decide»), con los sonidos que bajó o generó `recursos_sonido_2026-12-03.md` §4. Lo común (las
ventanas, el reemplazo de los genéricos, los niveles, los bucles) está en `scripts/sonido_spotting.py`; aquí está el plan, escena por
escena, como datos. Las anclas son TEXTO de la voz (`narracion_tiempos.json`, `voz_palabras.json`), la entrada y la salida de la
cámara de una ventana (las tomas del motor del riel), una capa de la ventana (la llama, la gota, el barco) o la clave de una mascota:
nunca un segundo escrito a mano. Si un ancla ya no está, el script se detiene y dice cuál. Los tiempos de la auditoría son del A5 y
ya no valen (la voz cambió en v6, v6.2 y v6.3).

El resultado va a `sonido_v2.json` (lo lee `animatic_construir.py`, que lo aplica al regenerar `escenas.json`) y, para no tener que
regenerar todo, se aplica aquí mismo al `escenas.json` actual: solo `audio.ambientes`, los beats `ambN_*` y `props.sfx`.
Qué suena, dónde y por qué: `sonido_v2_2026-12-03.md`. No se usa ningún `e2-…` (son del Ep. 2: la licencia es una descarga por video).
"""
import json
import os
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
HIST = AQUI.parent.parent
sys.path.insert(0, str(HIST / "scripts"))
import musica_spotting as MS  # noqa: E402
import sonido_spotting as SS  # noqa: E402
from sonido_spotting import Amb, Efe, PlanEscena, H, MESA, J_S, RAMPA  # noqa: E402

VIDEO = "005-la-plata-y-el-mercurio"
PUB = HIST / "public" / "videos" / VIDEO
# se parte siempre de lo que escribe el motor (los efectos genéricos, sin el sonido v2): así el constructor es idempotente
subprocess.run([sys.executable, str(AQUI / "animatic_construir.py")], check=True, capture_output=True, env={**os.environ, "SIN_SONIDO_V2": "1"})
ESC = MS.carga_escenas(AQUI, PUB)
DATOS = {e["id"]: e for e in json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))["escenas"]}
VENT = {s: SS.ventanas(e) for s, e in DATOS.items()}
MUSICA = json.loads((AQUI / "musica_v2.json").read_text(encoding="utf-8"))

# los ambientes que se usan (los e2-… son del Ep. 2 y no se tocan)
A = {
    "puna": H + "01-viento-puna", "aves": H + "02-cielo-altura-aves", "lima": H + "03-plaza-lima-1707", "pisco": H + "04-costa-pisco",
    "playa": H + "05-playa-noche", "mina": H + "06-interior-mina", "horno": H + "07-horno-desazogar", "fuego": H + "08-fuego-clandestino",
    "ingenio": H + "09-ingenio-amalgamacion", "sala": H + "10-sala-consejo-indias", "obraje": H + "11-patio-obraje", "imprenta": H + "12-imprenta-londres-b",
    "murmullo": H + "14-murmullo-juicio",
}


# ───────────────────────── anclas ─────────────────────────
def F(s, texto, n=0):
    return ESC[s].frase(texto, n)


def W(s, texto, n=0):
    return ESC[s].palabra(texto, n)


def calla(s, t, umbral=-45.0, sosten=0.2):
    """El primer instante después de `t` en que la voz de la escena calla de verdad (bajo `umbral` dBFS durante `sosten` s): el
    alineado de palabras corta la última sílaba antes de que se apague."""
    v = SS._n100(ESC[s].voz_audio.mean(1))
    k, n = int(t / 0.05), int(sosten / 0.05)
    while k + n < len(v) and not (v[k:k + n] < umbral).all():
        k += 1
    return round(k * 0.05, 2)


def R(s, k):
    return ESC[s].respiro(k)


def V(s, vid):
    if vid not in VENT[s]:
        raise SystemExit(f"{s}: no encuentro la ventana {vid} entre las tomas (¿cambió el motor?)")
    return VENT[s][vid]


def capa(s, vid, src=None, tipo=None, n=0):
    """La n-ésima capa de la ventana `vid` cuyo src contiene `src` (o del `tipo` dado)."""
    v = next(p for p in DATOS[s]["props"]["piezas"] if p.get("id") == vid)
    hall = [c for c in v["mesa"]["capas"] if (src is None or src in str(c.get("src", ""))) and (tipo is None or c.get("tipo") == tipo)]
    if len(hall) <= n:
        raise SystemExit(f"{s}: la ventana {vid} no trae la capa {src or tipo} n.º {n}")
    return hall[n]


def pieza(s, pid):
    hall = [p_ for p_ in DATOS[s]["props"]["piezas"] if p_.get("id") == pid]
    if not hall:
        raise SystemExit(f"{s}: no encuentro la pieza {pid}")
    return hall[0]


def aterriza(c):
    """Segundo en que una capa que entra «cae» toca la mesa (Mesa/Escena.tsx: `tramo(t, en, dura)`, dura 0,6 por defecto)."""
    return round(c["en"] + (c.get("dura") or 0.6), 2)


def respiro_de(s, t):
    """El respiro de la escena que contiene el segundo `t`."""
    for k in range(len(ESC[s].respiros)):
        a, b = R(s, k)
        if a <= t <= b:
            return a, b
    raise SystemExit(f"{s}: el segundo {t:.2f} no cae en un respiro")


def lentes(s, pid, motivo):
    """Los lentes de la exageración caen DESPUÉS de los gestos (Recorte.tsx: `Pegado` toca en `lentesEn`, el segundo par 0,95 s
    después si la cadena es grande, 0,65 si no): un clic de plástico por par, alternando las dos tomas."""
    x = pieza(s, pid)["exagera"]
    n = min(x.get("lentes") or 1, len(x.get("puesta") or [1]))
    paso = 0.95 if x.get("nivel") == 3 else 0.65
    return [Efe(H + f"48-lentes-{'ab'[k % 2]}", x["lentesEn"] + k * paso, "mascota", motivo if k == 0 else "el segundo par", db=-2) for k in range(n)]


def mascota(s, especie, pose, n=0, donde=None):
    """Segundo de la n-ésima clave `pose` de la mascota (las de props.mascotas o las del cierre en negro)."""
    ms = list(DATOS[s]["props"].get("mascotas", []))

    def busca(o):
        if isinstance(o, dict):
            if "especie" in o and "claves" in o:
                ms.append(o)
            for x in o.values():
                busca(x)
        elif isinstance(o, list):
            for x in o:
                busca(x)
    busca(DATOS[s]["props"].get("encima", []))
    hall = [c["en"] for m in ms if m["especie"] == especie for c in m["claves"] if c.get("pose") == pose and (c.get("dura") or 0) >= 0]
    hall = sorted(set(round(h, 2) for h in hall))
    if len(hall) <= n:
        raise SystemExit(f"{s}: no hay {especie} «{pose}» n.º {n}")
    return hall[n]


def gen(s, nombre, k=0):
    """Segundo del k-ésimo efecto genérico `nombre` del motor en la escena (para comprobar que sigue donde el plan lo espera)."""
    xs = sorted(x["en"] for x in DATOS[s]["props"].get("sfx", []) if x.get("de", x["nombre"]) == nombre and x.get("de") != "sonido")
    if len(xs) <= k:
        raise SystemExit(f"{s}: el motor no trae el {nombre} n.º {k}")
    return xs[k]


def mundo(s, vid, clave, nivel=1.0, desde=None, hasta=None, rampa=RAMPA, motivo=""):
    """El ambiente de una ventana: entra 12 cuadros antes que la cámara (corte J) y empieza a irse 0,2 s después de que la cámara
    sale, para terminar 0,7 s después (corte L): el mundo se queda un poco más que la imagen."""
    a, b = V(s, vid)
    d = (a - J_S) if desde is None else desde
    h = (None if b is None else b + 0.2 + rampa) if hasta is None else hasta
    return Amb(A[clave], None if a <= 0.01 and desde is None else d, h, nivel, rampa, motivo)


def baja_en(amb, a, b, factor=0.4, motivo="respiro protagonista de la música: el mundo se queda a su nivel bajo la voz"):
    """Parte un ambiente para que, en un respiro donde la música es protagonista, se quede a su nivel de bajo la voz (−8 dB) en vez
    de subir. Las tres piezas suenan alineadas (mismo archivo, mismo reloj): las rampas complementarias no dejan costura."""
    r = amb.rampa
    return [Amb(amb.nombre, amb.desde, a + r, amb.nivel, r, amb.motivo),
            Amb(amb.nombre, a, b + r, amb.nivel * factor, r, motivo),
            Amb(amb.nombre, b, amb.hasta, amb.nivel, r, amb.motivo)]


def con_mesa(s, mundos, inicio=0.0, cortes=(), hasta_el_final=True, motivo="la mesa: tono de sala muy bajo en el corcho"):
    """Completa la escena con la mesa en los huecos entre mundos, con rampas complementarias (la mesa se va mientras el mundo entra
    y vuelve mientras se va). `inicio`: 0.0 empieza con el corte (complementaria al corte L de la escena anterior); None, con el corte
    J. `cortes`: tramos (a, b) donde la mesa calla (el silencio de «y perdió»). `hasta_el_final`: False si la escena termina sin mesa."""
    grupos = []
    for m in mundos:
        ps = m if isinstance(m, list) else [m]
        grupos.append((ps[0].desde, ps[-1].hasta, ps[0].rampa, ps))
    grupos.sort(key=lambda g: -1e9 if g[0] is None else g[0])
    huecos, t, libre = [], inicio, True
    for d, h, r, _ in grupos:
        if d is not None:
            huecos.append((t, d + r))
        if h is None:
            libre = False
            break
        t = h - r
    if libre and hasta_el_final:
        huecos.append((t, None))
    mesa = []
    for a, b in huecos:
        if a is not None and b is not None and b <= a + 0.05:
            continue
        for ca, cb in cortes:
            if (a is None or a < ca) and (b is None or b > cb):
                mesa.append(Amb(MESA, a, ca, 1.0, 0.35, motivo))
                a = cb
        mesa.append(Amb(MESA, a, b, 1.0, RAMPA, motivo))
    return mesa + [x for g in grupos for x in g[3]]


PLAN: dict[str, PlanEscena] = {}

# ───────────────────────── ESC 0 · Huancavelica, 1758 ─────────────────────────
s = "s00"
p = PlanEscena(motivo="El viento de la puna sobre el mapa y la villa hasta que la cámara vuelve al corcho; la mesa, seca. El cuervo llega "
                      "y la moneda cae en la pausa DESPUÉS de «doscientos»: la cifra la dice la voz.")
p.ambientes = con_mesa(s, [mundo(s, "V_HUANCA", "puna", motivo="Huancavelica, 1758: viento de puna sobre el mapa y la villa (la escena empieza adentro)")], inicio=None)
dos = W(s, "unos 200")
llega, roba, vuela = mascota(s, "cuervo", "vuela", 1), mascota(s, "cuervo", "roba"), mascota(s, "cuervo", "vuela-moneda")
p.efectos = [
    Efe(H + "38-cuervo-aleteo-b", llega, "mascota", "el cuervo llega volando al pie de la barra", db=-3),
    Efe(H + "38-cuervo-aleteo-a", vuela, "mascota", "se va con la moneda", db=-4),
    Efe(H + "39-cuervo-pico-moneda", calla(s, dos["h"]) + 0.05, "mascota", "la moneda suena en la pausa, cuando se apaga «doscientos» (nunca encima de la cifra)", db=2),
    # sin pasos: el gato cruza mientras la voz dice «cuánto dinero se llevó y qué le pasó» (los pasos la tapaban aun 12 dB más bajos, y
    # después de la voz ya está sentado); queda el roce del papel cuando se sienta
    Efe(H + "43-gato-roce-papel", mascota(s, "gato", "sienta"), "mascota", "y se sienta sobre los papeles"),
]
p.reglas = {("tic", 1): None, ("monedas", 0): None}
p.quitados = {("tic", 1): "el pico del cuervo: lo reemplaza la moneda en la pausa después de «doscientos»",
              ("monedas", 0): "caía encima de «doscientos» (auditoría §2.4): la moneda va en la pausa"}
assert abs(gen(s, "tic", 1) - roba) < 0.6 and abs(gen(s, "monedas", 0) - vuela) < 0.6
PLAN[s] = p

# ───────────────────────── ESC 1 · El informe secreto ─────────────────────────
s = "s01"
p = PlanEscena(motivo="Quito: viento de altura con un pájaro lejano mientras la cámara está en la foto. El informe secreto es mesa (seca). "
                      "El gato roba y come: foley, no música (la música le da su motivo; el foley, el cuerpo).")
barco = pieza(s, "NAVU")["en"]
fin_mar = pieza(s, "MAR44")["en"] + 3.0
# v6.2 (apunte H4): el regreso de 1744 ya tiene voz; el mar acompaña desde que entran los barcos hasta los papeles al agua
mar = Amb(A["pisco"], barco - 0.5, fin_mar, 0.7, 0.8, "el regreso de 1744: barcos separados, la captura y los papeles al mar (Q, pp. 65-66)")
p.ambientes = con_mesa(s, [mundo(s, "V_QUITO", "aves", motivo="Quito, 1735: viento de altura y aves lejanas (las aves y nubes de la imagen)"), mar])
p.efectos = [
    Efe(H + "41-gato-pasos-b", mascota(s, "gato", "camina", 1), "mascota", "el gato llega"),
    Efe(H + "42-gato-come", mascota(s, "gato", "roba-pescado"), "mascota", "muerde y come (croquetas, no pescado: aproximación)", db=-2),
    Efe(H + "42-gato-ronroneo", mascota(s, "gato", "satisfecho"), "mascota", "un ronroneo corto al quedar satisfecho", db=-2),
]
PLAN[s] = p

# ───────────────────────── ESC 2 · Cargos en venta ─────────────────────────
s = "s02"
p = PlanEscena(motivo="Escena de mecanismo: toda mesa. El martillo de remate cae en las micro pausas después de lo que se vende (nunca "
                      "encima de «1633» ni de «doscientos cincuenta mil»). El cuervo arranca la etiqueta en el respiro.")
p.ambientes = con_mesa(s, [])
remate = F(s, "la Corona vendía en el Perú los puestos de su tesoro")
canete = F(s, "el conde de Cañete lo compró")
p.efectos = [
    Efe(H + "29-martillo-remate-a", remate["hasta"] + 0.05, "mundo", "el remate: la Corona vende los puestos de su tesoro (después de la frase)", db=-2),
    Efe(H + "29-martillo-remate-b", canete["hasta"] + 0.08, "mundo", "el cargo de virrey, rematado (después de «pesos»)", db=-2),
    Efe(H + "38-cuervo-aleteo-b", mascota(s, "cuervo", "vuela", 1), "mascota", "el cuervo aterriza", db=-3),
    Efe(H + "33-hoja-c", mascota(s, "cuervo", "etiqueta"), "mascota", "arranca la etiqueta del precio (papel)"),
    Efe(H + "38-cuervo-aleteo-a", mascota(s, "cuervo", "despega"), "mascota", "y despega", db=-4),
]
PLAN[s] = p

# ───────────────────────── ESC 3 · El virrey que llegó endeudado ─────────────────────────
s = "s03"
p = PlanEscena(motivo="Lima, Pisco y Madrid se oyen cuando la cámara entra en cada foto. Un crujido de casco por barco; los remos de la "
                      "lancha; la cadena del gato «thug» cae justo antes de que la música se corte. Las barras de Madrid, después de "
                      "«cien millones de pesos».")
p.ambientes = con_mesa(s, [mundo(s, "V_LIMA", "lima", motivo="Lima, 1707: plaza de época (murmullo, cascos, campana lejana)"),
                           mundo(s, "V_PISCO", "pisco", motivo="la costa de Pisco de día: oleaje y viento"),
                           mundo(s, "V_MADRID", "sala", motivo="Madrid, el Consejo de Indias: sala de piedra")])
thug = gen(s, "golpe", 0)
brillo = gen(s, "monedas", 0)
# el destello: la cadena le cae al pecho y brilla (el cuadro del brillo), en el respiro donde la música se corta; el archivo llega a su
# tintineo a los 0,15 s
p.reglas = {("golpe", 0): {"nombre": H + "30-cadena-oro", "cat": "mundo", "esperado": thug, "en": thug},
            ("monedas", 0): {"nombre": H + "50-destello-oro", "cat": "mundo", "esperado": brillo, "en": brillo - 0.15, "db": -4}}
plata = W(s, "millones de pesos en plata")
gorra = next(u["en"] for u in pieza(s, "CASTELL")["utileria"]["piezas"] if u["cual"] == "gorra")
p.efectos = [
    Efe(H + "14-crujido-casco-a", capa(s, "V_PISCO", "fragata-francesa-costado")["en"] + 0.4, "mundo", "entra el primer barco (bajo «franceses»: −6 dB para no tapar la voz)", db=-6),
    Efe(H + "14-crujido-casco-b", capa(s, "V_PISCO", "fragata-francesa-tres-cuartos")["en"] + 0.4, "mundo", "el segundo"),
    Efe(H + "14-crujido-casco-c", capa(s, "V_PISCO", "navio-frances")["en"] + 0.4, "mundo", "el tercero"),
    Efe(H + "15-remos-a", capa(s, "V_PISCO", "lancha-fardos")["mueve"][0]["en"], "mundo", "la lancha va a la costa", db=-2),
    # la pila de barras de Madrid: el golpe de metal (lo más fuerte del archivo, recortado) en el hueco de 0,3 s después de «plata»
    Efe(H + "56-barras-plata-pila", calla(s, plata["h"], sosten=0.15) + 0.02, "mundo", "las barras de Madrid: el golpe de la pila (0,28 s), en el hueco de 0,3 s después de «plata»"),
    *lentes(s, "CASTELL", "Castelldosrius exagerado: los lentes caen sobre la cara (un clic de plástico)"),
    Efe(H + "49-gorra", gorra + 0.03, "mascota", "y la gorra", db=-3),
]
PLAN[s] = p

# ───────────────────────── ESC 4 · Lo que se sacaba desde abajo ─────────────────────────
s = "s04"
p = PlanEscena(motivo="El pueblo (viento de puna), el patio del obraje, la mina y la sala del juicio. En la mita, el goteo y las piedras; "
                      "el primer crujido de la roca. Cuando la lámpara se apaga, la llama se ahoga y la mina se retira: queda el tono de "
                      "sala (suspensión, no silencio).")
lamp = capa(s, "V_MINA", tipo="luz")["apaga"][0]["en"]
rachas = capa(s, "V_MINA", tipo="caida")["datos"]["rachas"]
mina = mundo(s, "V_MINA", "mina", hasta=lamp + 0.35, rampa=0.6, motivo="la mita: aire de galería y goteo; se retira cuando se apaga la lámpara (suspensión)")
p.ambientes = con_mesa(s, [mundo(s, "V_PUEBLO", "puna", motivo="el pueblo andino: viento de puna con ráfagas"),
                           mundo(s, "V_REPARTO", "obraje", nivel=0.55, motivo="el patio del obraje: cascos y un burro (no mula: aproximación); más bajo por los rebuznos"),
                           mina,
                           [mundo(s, "V_JUICIO", "sala", nivel=0.6, motivo="la sala del juicio de residencia"),
                            mundo(s, "V_JUICIO", "murmullo", nivel=0.55, motivo="el murmullo de la sala del juicio (generado, sin palabras)")]])
# la mina se va con la lámpara; la mesa vuelve ahí mismo (no espera a la cámara)
for m in p.ambientes:
    if m.nombre == MESA and m.desde is not None and abs(m.desde - (mina.hasta - mina.rampa)) < 0.01:
        m.desde = lamp
mita = F(s, "Y estaba la mita")
ex = gen(s, "monedas", 0)
sob = gen(s, "golpe", 0)
fajos = [capa(s, "V_JUICIO", "fajo-billetes", n=k)["en"] for k in range(3)]
# la barreta del mitayo: el golpe es el cuadro 5 de 8 (índice 4: la barra contra la roca, con esquirlas). `pasoCiclo` (Mesa/ciclo.ts):
# índice = ⌊(t − arranca)·cps⌋ + desfase, módulo 8 → golpea cuando ⌊(t − arranca)·cps⌋ ≡ 4 − desfase (mód 8). Un golpe por ciclo,
# mientras la lámpara está prendida
cu = capa(s, "V_MINA", "mitayo-barreta")["cuadros"]
golpes = [round(cu["arranca"] + ((4 - cu.get("desfase", 0)) % 8 + 8 * m) / cu["cps"], 2) for m in range(60)]
golpes = [g for g in golpes if V(s, "V_MINA")[0] < g < lamp - 0.2 and not any(a <= g <= b for a, b in cu.get("pausas", []))]
p.reglas = {("monedas", 0): {"nombre": H + "17-monedas-bolsa-b", "cat": "mundo", "esperado": ex, "en": ex, "db": -4},
            ("golpe", 0): {"nombre": H + "31-fajos-a", "cat": "mundo", "esperado": sob, "en": fajos[0] + 0.35}}
p.efectos = [
    Efe(H + "17-monedas-madera-a", R(s, 1)[0] + 0.05, "mundo", "la lluvia de monedas llega a la mesa en el respiro (dos capas: un puñado sobre la bolsa)"),
    Efe(H + "18-piedritas-c", rachas[0], "mundo", "primera racha de piedras, bajo la voz", db=-4),
    Efe(H + "18-piedritas-d", rachas[1], "mundo", "segunda racha", db=-4),
    Efe(H + "18-piedritas-a", rachas[2], "mundo", "tercera racha", db=-5),
    Efe(H + "20-llama-ahoga", lamp, "mundo", "la lámpara se apaga: la llama se ahoga (en la pausa)"),
    # la frase de la mita no deja aire (0,3 s entre «minas» y «Ya en 1622»): el crujido va en la única pausa larga de la ventana,
    # en lo oscuro, después de que la llama se ahoga; se corta con fundido antes de «Unos años antes»
    Efe(H + "19-crujido-roca-a", lamp + 0.55, "motivo", "PRIMER crujido de la roca: el motivo del episodio, en lo oscuro, cuando la lámpara ya se apagó", db=-2,
        dura=round(W(s, "Unos años antes")["d"] + 0.1 - (lamp + 0.55), 2)),
    *[Efe(H + f"53-barreta-{'abc'[k % 3]}", g, "mundo", "la barreta del mitayo contra la roca, con el cuadro del golpe (bajo la voz)", db=-4) for k, g in enumerate(golpes)],
    Efe(H + "31-fajos-b", fajos[1] + 0.35, "mundo", "el segundo fajo del soborno"),
    Efe(H + "31-fajos-c", fajos[2] + 0.35, "mundo", "el tercero"),
]
PLAN[s] = p

# ───────────────────────── ESC 5 · La mina del rey ─────────────────────────
s = "s05"
p = PlanEscena(motivo="El camino del mercurio, una ventana tras otra: la boca de la mina (puna), el ingenio (muela), el horno (el fuego "
                      "entra con la llama), la fundición (el punzón sobre la barra), el fuego clandestino de noche, la playa (remos, el "
                      "único graznido del cuervo) y la roca (el segundo crujido). En los respiros donde la chacona es protagonista, el "
                      "mundo se queda a su nivel bajo la voz.")
rs = [R(s, k) for k in range(6)]
boca = baja_en(mundo(s, "V_BOCA", "puna", motivo="la boca de la mina: viento de puna"), *rs[0])
ingenio = baja_en(mundo(s, "V_INGENIO", "ingenio", motivo="el ingenio: la muela de piedra que gira (sin mula: aproximación)"), *rs[1])
fuego = capa(s, "V_HORNO", tipo="fuego")["en"]
horno = baja_en(mundo(s, "V_HORNO", "horno", desde=fuego - 0.15, rampa=0.4, motivo="el horno de desazogar: el rugido entra con la llama"), *rs[2])
golpe5 = capa(s, "V_FUNDICION", "barra-marcada")["en"] + 0.05      # el punzón toca la barra (entra «arriba» en 0,25 s)
# el fuego de la fundición se baja desde un poco antes del golpe del punzón y durante el respiro: el golpe se oye solo
fundi = baja_en(mundo(s, "V_FUNDICION", "horno", nivel=0.7, motivo="la fundición: el mismo fuego, más bajo (no se puede hacer más grave en el motor)"),
                golpe5 - 0.4, rs[3][1], factor=0.3, motivo="el golpe del punzón y el respiro protagonista: el fuego se aparta")
p.ambientes = con_mesa(s, [boca, ingenio, horno, fundi,
                           mundo(s, "V_NOCHE", "fuego", motivo="a escondidas, de noche: fuego chico y cercano"),
                           mundo(s, "V_PLAYA", "playa", motivo="una playa de noche: olas chicas (el respiro de 5 s es del mar)"),
                           mundo(s, "V_ROCA", "mina", motivo="la roca que sostiene la mina: goteo y aire de galería")])
gota = capa(s, "V_INGENIO", "gota-mercurio", n=1)["en"]
merc = W(s, "con mercurio")
punz = gen(s, "golpe", 0)
roca = capa(s, "V_ROCA", tipo="caida")["datos"]["rachas"]
lancha = capa(s, "V_PLAYA", "lancha-pinas-noche")
# el punzón golpea la barra en la pausa después de «salía con su sello» (el motor lo mueve ahí desde el 3 de diciembre): un golpe seco
# con eco de taller, al tope de pico (−6 dBFS)
p.reglas = {("golpe", 0): {"nombre": H + "46-punzon-golpe-eco", "cat": "golpe", "esperado": punz, "en": golpe5, "db": 6}}
p.efectos = [
    Efe(H + "17-monedas-madera-a", capa(s, "V_BOCA", "bolsa-monedas")["en"] + 0.35, "mundo", "la bolsa del adelanto cae en el almacén", db=-5),
    Efe(H + "52-quintales-azogue", aterriza(capa(s, "V_BOCA", "quintales-azogue")) - 0.5, "mundo", "los quintales de azogue se apoyan en el almacén (el golpe grande cuando tocan, en la pausa)", db=-3),
    Efe(H + "55-muela-molienda", aterriza(capa(s, "V_INGENIO", "mineral-molido")) - 0.3, "tenue", "la muela muele el mineral («se molía»), bajo la voz"),
    Efe(H + "54-pella-pano", aterriza(capa(s, "V_HORNO", "pella-en-pano")) - 0.1, "tenue", "la pella se exprime en el paño, bajo la voz", db=2),
    Efe(H + "23-mercurio", max(gota - 0.05, merc["h"] + 0.05), "mundo", "el mercurio: gotas de metal pesado, con la gota que aparece (después de la palabra)"),
    Efe(H + "25-llama-prende", fuego, "tenue", "la llama del horno prende, bajo «y después se calentaba»: tenue y corta (no tapa la voz)", dura=1.0),
    Efe(H + "24-vapor-siseo", capa(s, "V_HORNO", tipo="particulas")["en"], "tenue", "el vapor del mercurio bajo la campana de barro"),
    Efe(H + "15-remos-b", lancha["mueve"][0]["en"], "mundo", "la lancha se acerca al barco de noche", db=-3),
    Efe(H + "38-cuervo-aleteo-b", mascota(s, "cuervo", "vuela", 1), "mascota", "el cuervo llega tarde a la playa", db=-3),
    Efe(H + "40-cuervo-graznido-a", mascota(s, "cuervo", "pico-abierto"), "mascota", "el ÚNICO graznido del episodio: pico abierto, llegó tarde", db=-1),
    Efe(H + "38-cuervo-aleteo-a", mascota(s, "cuervo", "despega"), "mascota", "y se va", db=-5),
    Efe(H + "41-gato-pasos-a", mascota(s, "gato", "camina", 1), "mascota", "pasos del gato en la mesa"),
    Efe(H + "38-cuervo-aleteo-b", mascota(s, "cuervo", "vuela-moneda", 1), "mascota", "el cuervo vuelve con la moneda", db=-4),
    Efe(H + "39-cuervo-pico-moneda", mascota(s, "cuervo", "deja-moneda"), "mascota", "la deja en la casilla del quinto (un tintineo chico)"),
    Efe(H + "38-cuervo-aleteo-a", mascota(s, "cuervo", "despega", 1), "mascota", "y despega", db=-5),
    Efe(H + "18-piedritas-c", roca[0], "mundo", "piedritas en la roca, bajo la voz", db=-4),
    Efe(H + "18-piedritas-a", roca[1], "mundo", "otra racha", db=-5),
    Efe(H + "19-crujido-roca-b", F(s, "Algunos sacaban mineral de la misma roca")["hasta"] + 0.05, "motivo",
        "SEGUNDO crujido de la roca, más largo, en la pausa después de «tapaban el hueco con desmonte»"),
]
PLAN[s] = p

# ───────────────────────── ESC 6 · Ulloa contra la red ─────────────────────────
s = "s06"
p = PlanEscena(motivo="Toda mesa. La reja se cierra con los veedores presos y se abre con el juez que los suelta. Nada en el pico de la "
                      "música ni en el silencio de «y perdió»: ni mesa, ni mundo, ni efectos. La cola de Alasta, solo mesa.")
sil_a, sil_b = ESC[s].silencio
cita = F(s, "Quiroz lo resume así")["desde"]
p.sin_efectos = [(cita - 0.6, sil_b + 0.3, "el pico de ep1-golpe bajo la cita de Quiroz y el silencio de «y perdió»")]
p.ambientes = con_mesa(s, [], cortes=[(sil_a, sil_b)])
p.efectos = [
    Efe(H + "27-reja-cierra", F(s, "Ulloa metió presos a los veedores")["hasta"] + 0.05, "mundo", "la reja se cierra sobre los veedores (en la pausa)", db=-2),
    Efe(H + "27-reja-abre", R(s, 0)[0] + 0.15, "mundo", "el juez de Lima los suelta: la reja se abre en el respiro", db=-3),
]
PLAN[s] = p

# ───────────────────────── ESC 7 · La rebelión y la reforma ─────────────────────────
s = "s07"
p = PlanEscena(motivo="El Cuzco (viento de altura y aves) y la puna de 1784. Las dos equis son tachones de corrector, no golpes. Ningún "
                      "efecto pisa el golpe final de la rebelión, después de «en la plaza del Cuzco».")
ejec = F(s, "La ejecución fue en mayo")["hasta"]
p.sin_efectos = [(ejec - 0.3, ejec + 3.0, "el golpe final de ep1-rebelion, en la pausa tras «en la plaza del Cuzco»")]
p.ambientes = con_mesa(s, [mundo(s, "V_CUZCO", "aves", nivel=0.8, motivo="el Cuzco, 1780: viento de altura y aves (bajo la rebelión que sube)"),
                           mundo(s, "V_ABOLIDO", "puna", motivo="1784: el pueblo de la puna, viento")])
eq = [capa(s, "V_ABOLIDO", tipo="equis", n=k)["en"] for k in range(2)]
p.reglas = {("golpe", 0): {"nombre": H + "28-tachon-a", "cat": "mesa", "esperado": gen(s, "golpe", 0), "en": eq[0], "db": -3},
            ("golpe", 1): {"nombre": H + "28-tachon-b", "cat": "mesa", "esperado": gen(s, "golpe", 1), "en": eq[1], "db": -7}}
mula = capa(s, "V_ABOLIDO", "mula-terca")["cuadros"]
p.efectos = [
    # el rebuzno de la mula terca: la boca se abre en el cuadro 4 de 8 (pasoCiclo, sin bucle), en la pausa después de «siguió»
    Efe(H + "47-mula-rebuzno", round(mula["arranca"] + 3 / mula["cps"], 2), "mundo", "la mula terca se planta y rebuzna: la venta forzada siguió (remate con humor); por encima de la música de la rebelión", db=6),
]
PLAN[s] = p

# ───────────────────────── ESC 8 · Residencias que no castigaban ─────────────────────────
s = "s08"
p = PlanEscena(motivo="La máquina que no castiga: todos los sellos son el mismo, secos, sin eco y al mismo nivel, también el de SIN PENA "
                      "REGISTRADA (anempatía). La mascota 8: pasos, roce de patas, aleteo, el ala que tapa los ojos. Una reja con los tres presos. El "
                      "derrumbe de 1786 (decisión de Gerson del 3 de diciembre: «estrepitoso y fuerte»): el tercer crujido cuando la roca "
                      "cede, como anuncio; en el respiro, las rocas que caen y rebotan, con cuerpo en graves, lo más fuerte del episodio; "
                      "después, bajo la voz, el polvo y las piedritas, y el goteo de la mina.",
               sello_seco=True)
# el sello SIN PENA REGISTRADA suena cuando cae en la imagen, en la pausa entre «terminó» y «Quiroz advierte» (antes pisaba el final de la palabra)
p.reglas[("sello", 0)] = {"nombre": H + "37-sello-d-seco", "cat": "sello", "en": pieza(s, "AMAT_R")["sello"]["en"]}
der = V(s, "V_DERRUMBE")
cede = capa(s, "V_DERRUMBE", "derrumbe-2-cede")["en"]
polvo = capa(s, "V_DERRUMBE", "derrumbe-3-polvo")["en"]
escombro = capa(s, "V_DERRUMBE", "derrumbe-4-escombro")["en"]
abajo, vuelve = W(s, "se vino abajo")["h"], W(s, "Un viejo minero")["d"]
cae = max(calla(s, abajo), capa(s, "V_DERRUMBE", tipo="particulas")["en"])   # el polvo de la imagen y el fin de «se vino abajo»
p.ambientes = con_mesa(s, [mundo(s, "V_DERRUMBE", "mina", hasta=der[1] + 2.6, rampa=1.5,
                                 motivo="el derrumbe y después el goteo de la mina de la ESC 4, que se queda 2 s más que la imagen (decisión: el eco del derrumbe)")])
p.efectos = [
    Efe(H + "41-gato-pasos-b", mascota(s, "gato", "camina", 1), "mascota", "el gato llega a la mesa"),
    Efe(H + "38-cuervo-aleteo-b", mascota(s, "cuervo", "vuela", 1), "mascota", "el cuervo aterriza", db=-3),
    Efe(H + "43-gato-roce-papel", mascota(s, "gato", "sienta"), "mascota", "el gato se sienta sobre el papel"),
    Efe(H + "43-gato-roce-papel", mascota(s, "gato", "patas-adelante"), "mascota", "estira las patas sobre el papel", db=1),
    Efe(H + "27-reja-cierra", R(s, 2)[0] + 0.1, "mundo", "los tres empleados presos: la reja, en el respiro", db=-3),
    Efe(H + "51-ala-cuervo", mascota(s, "cuervo", "tapa-ojos"), "mascota", "el cuervo se tapa los ojos con un ala", db=-2),
    *lentes(s, "AMAT_R", "Amat exagerado: los lentes caen (un clic de plástico)"),
    # decisión de Gerson del 3 de diciembre (cambia la de la auditoría, «sin golpe de efecto»): el derrumbe se siente. El tercer crujido
    # anuncia con la imagen que cede (bajo «se vino abajo»: cuida_voz lo deja bajo la voz) y empalma con la caída; las rocas caen y
    # rebotan en el respiro, con el golpe grande sobre el escombro de la imagen (0,95 s después del comienzo del archivo); se apagan
    # antes de «Un viejo minero» y la cola de polvo y piedritas sigue debajo de la voz
    Efe(H + "19-crujido-roca-c", cede, "motivo", "TERCER crujido, el anuncio: la roca cede en la imagen, bajo «se vino abajo» (cuida_voz lo deja bajo la voz; −14 dB para que no tape la palabra)", db=-14, dura=round(cae + 0.3 - cede, 2)),
    Efe(H + "19-crujido-roca-c", cae, "motivo", "y se quiebra entero cuando la voz calla: el crujido abre la caída", dura=0.4),
    Efe(H + "45-derrumbe-1786", cae, "derrumbe", "el derrumbe: rocas que caen y rebotan, avalancha de piedra, cuerpo en graves; lo más fuerte del episodio"),
    Efe(H + "45-derrumbe-cola", cae + 1.4, "mundo", "la cola: polvo y piedritas que se asientan, bajo la voz", db=-2),
    Efe(H + "18-piedritas-d", escombro + 1.6, "mundo", "piedritas después del derrumbe", db=-6),
    Efe(H + "18-piedritas-c", escombro + 2.8, "mundo", "y otras, más lejos", db=-9),
]
if abs(cae + 0.95 - escombro) > 0.4:
    raise SystemExit(f"s08: el golpe grande del derrumbe ({cae + 0.95:.2f} s) ya no cae sobre el escombro de la imagen ({escombro:.2f} s)")
PLAN[s] = p

# ───────────────────────── ESC 9 · La cuenta de la colonia ─────────────────────────
s = "s09"
p = PlanEscena(motivo="Remanso: la cuenta es mesa. La cifra la dice la voz: las monedas y las siluetas que entran con las cifras no "
                      "suenan. Un clic de madera por cada caja que sube con «las otras décadas», donde la voz no dice cifras.")
cajas = [c["en"] for c in next(p_ for p_ in DATOS[s]["props"]["piezas"] if p_.get("id") == "V_CUENTA")["mesa"]["capas"]
         if c.get("tipo") == "caja" and c.get("entra") == "abajo"]
p.ambientes = con_mesa(s, [])
fam = SS.FAMILIAS["clic"]
p.efectos = [Efe(fam[k % len(fam)], t + 0.35, "mesa", "una caja de otra década que sube a la mesa", db=-3) for k, t in enumerate(cajas)]
PLAN[s] = p

# ───────────────────────── ESC 10 · Lo que hereda la república ─────────────────────────
s = "s10"
falta = F(s, "Falta saber quién pagó")["desde"]
negro = falta - 0.9                                   # t_neg de animatic_escenas.py: después del buque, todo en negro
p = PlanEscena(motivo="Londres (la imprenta de época) y la misma playa de 1825: remos, el buque. El mar se va en 1,5 s con el negro; en "
                      "el negro solo quedan los pasos del gato y el aleteo del cuervo, bajo el tema.")
cruce = next(c["en"] for c in DATOS[s]["props"].get("cruces", []) if "buque" in str(c.get("src", "")))
playa = mundo(s, "V_PLAYA2", "playa", hasta=negro + 1.5, rampa=1.5, motivo="la misma playa, 1825: olas chicas; se va en 1,5 s con el negro")
amb = con_mesa(s, [mundo(s, "V_LONDRES", "imprenta", motivo="Londres, 1826: imprenta de mano de época (generada) y calle con carruajes"), playa],
               hasta_el_final=False)
p.ambientes = amb
lancha = capa(s, "V_PLAYA2", "lancha-pinas-noche")
buque = capa(s, "V_PLAYA2", "buque-britanico")
gato_n = mascota(s, "gato", "camina", 1)
p.efectos = [
    Efe(H + "38-cuervo-aleteo-b", mascota(s, "cuervo", "vuela", 1), "mascota", "el cuervo llega", db=-3),
    Efe(H + "44-roce-tela", mascota(s, "cuervo", "banda"), "mascota", "se pone la banda del oficial (roce de tela)"),
    *lentes(s, "PEZUELA", "Pezuela exagerado: los lentes caen (un clic de plástico)"),
    Efe(H + "38-cuervo-aleteo-a", mascota(s, "cuervo", "despega"), "mascota", "y se va", db=-5),
    Efe(H + "15-remos-a", lancha["en"] + 0.3, "mundo", "la lancha entra con las piñas", db=-4),
    Efe(H + "32-casco-grande", buque["en"], "mundo", "el buque británico entra (velero chico: aproximación; −9 dB, cae bajo «la guerra de la independencia»)", db=-9),
    Efe(H + "15-remos-b", lancha["mueve"][0]["en"], "mundo", "la lancha va al buque", db=-4),
    Efe(H + "32-casco-grande", cruce, "mundo", "el buque cruza el cuadro y tapa (transición); se va antes de «Falta saber»", db=-1,
        dura=round(W(s, "Falta saber")["d"] + 0.1 - cruce, 2)),
    Efe(H + "41-gato-pasos-a", gato_n, "mascota", "en el negro, el gato cruza caminando", db=-2),
    Efe(H + "38-cuervo-aleteo-a", mascota(s, "cuervo", "vuela-cono", 1), "mascota", "el cuervo vuela por arriba con su conito", db=-5),
]
PLAN[s] = p


# ───────────────────────── montaje ─────────────────────────
def arma():
    for nombre in sorted({a.nombre for p in PLAN.values() for a in p.ambientes}):
        SS.prepara_bucle(nombre, 1.5 if SS.mide(SS.ruta_amb(nombre))["dura"] < 40 else 2.0)
    data = json.loads((AQUI / "escenas.json").read_text(encoding="utf-8"))
    sonido, previo, inf = {}, {}, {}
    inicio = 0
    for e in data["escenas"]:
        s = e["id"]
        t_ini, inicio = inicio / 30, inicio + round(ESC[s].dur * 30)   # segundo del episodio donde empieza la escena (en cuadros)
        p = PLAN[s]
        amb, beats = SS.ambientes_json(s, p, ESC[s].dur, ESC[s].j)
        sfx, informe = SS.mapea(s, e["props"].get("sfx", []), p, previo)
        ajustes, malos = SS.cuida_voz(ESC[s], sfx, t_ini)   # ningún efecto encima de una palabra: se baja lo justo (y se guarda)
        for m in malos:
            print(f"  ⚠ {s}: {m['nombre']} en {m['en']} s sigue encima de la voz ({m['exceso_db']} dB): moverlo")
        sonido[s] = {
            "motivo": p.motivo,
            "ambientes": amb, "beats": beats,
            "ambientes_plan": [{"nombre": a.nombre, "desde": None if a.desde is None else round(a.desde, 2), "hasta": None if a.hasta is None else round(a.hasta, 2),
                                "nivel": round(a.nivel, 2), "rampa": a.rampa, "motivo": a.motivo} for a in p.ambientes],
            "efectos": [{"nombre": f.nombre, "en": round(f.en, 2), "cat": f.cat, "motivo": f.motivo, "db": f.db, **({"dura": f.dura} if f.dura else {})} for f in p.efectos],
            "reglas": {g: {str(k): v for (g2, k), v in p.reglas.items() if g2 == g} for g in sorted({g for g, _ in p.reglas})},
            "quitados": {g: {str(k): v for (g2, k), v in p.quitados.items() if g2 == g} for g in sorted({g for g, _ in p.quitados})},
            "sello_seco": p.sello_seco, "sin_efectos": [list(z) for z in p.sin_efectos],
            "genericos": informe, "ajustes_voz": ajustes,
        }
        e["props"]["sfx"] = sfx
        for b in [b for b in e.get("beats", {}) if b.startswith("amb")]:
            del e["beats"][b]
        e.setdefault("beats", {}).update(beats)
        e.setdefault("audio", {})["ambientes"] = amb
        n_gen = sum(1 for x in informe if x["queda"])
        print(f"{s}: {len(amb)} ambientes ({', '.join(sorted({a['nombre'].split('/')[-1] for a in amb}))}); {len(sfx)} efectos "
              f"({n_gen} genéricos reemplazados, {sum(1 for x in informe if not x['queda'])} quitados, {len(p.efectos)} de sincronía)")
        inf[s] = informe
    sonido["_biblioteca"] = {k.split("/audio/")[-1]: v for k, v in sorted(SS._MED.items())}
    sonido["_bucles"] = json.loads(SS.BUCLES.read_text(encoding="utf-8")) if SS.BUCLES.exists() else {}
    (AQUI / "sonido_v2.json").write_text(json.dumps(sonido, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    (AQUI / "escenas.json").write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return data


def extractos(data):
    """Inicio de cada extracto de 30 s, en segundos del episodio (anclado a sus ventanas, no a minutos escritos a mano)."""
    ini, t = {}, 0.0
    for e in data["escenas"]:
        ini[e["id"]] = t
        t += ESC[e["id"]].dur
    mita = V("s04", "V_MINA")[0]
    punzon = next(x["en"] for x in data["escenas"][5]["props"]["sfx"] if x["nombre"].endswith("46-punzon-golpe-eco"))
    der = V("s08", "V_DERRUMBE")[0]
    mula = next(x["en"] for x in data["escenas"][7]["props"]["sfx"] if x["nombre"].endswith("47-mula-rebuzno"))
    return {"sonido-2b-mita": round(ini["s04"] + mita - 4.0, 2), "sonido-3b-horno-barra": round(ini["s05"] + punzon - 24.0, 2),   # el horno, la fundición y el punzón
            "sonido-4b-derrumbe": round(ini["s08"] + der - 12.0, 2), "sonido-5-mula": round(ini["s07"] + mula - 23.0, 2)}   # las equis y la mula


if __name__ == "__main__":
    d = arma()
    if "--medir" in sys.argv:
        subprocess.run([sys.executable, str(HIST / "scripts" / "mezcla_audio.py"), VIDEO, "--medir", "--exportar", str(HIST / "out" / "ep1-a7"),
                        "--nombre", "medidas-sonido-v2", "--extractos", json.dumps(extractos(d))], check=True)
