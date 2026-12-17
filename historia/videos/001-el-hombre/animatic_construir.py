"""Arma escenas.json del Prólogo (animatic P3, 29 de noviembre de 2026) con la Mesa ilustrada.

    python3 historia/videos/001-el-hombre/animatic_construir.py

Pedido de Gerson: el Prólogo con las imágenes de Higgsfield y la biblioteca (el barco, las islas, el Estado, las
siluetas), en el mismo mundo ilustrado del Ep. 3. Se conservan como tramos solo los gráficos de datos que ya
funcionaban: la regresión (AprenderAMedir) y el gráfico de niveles (LaCuenta), y el cierre. Del escenas.json anterior
se conservan el audio, las excepciones y los cambios de cada escena.

Reglas de pantalla aplicadas (auditoría con estructura-visual-motion, 29 de noviembre de 2026):
- Una etiqueta va pegada al objeto que nombra (no a una esquina) y entra con su palabra.
- Un texto se queda hasta que termina su párrafo: se lee y se retiene; no se va antes de la pausa.
- En las pausas de párrafo no entra nada nuevo y la cámara está quieta: la imagen terminada respira.
- Corrección de color pareja en toda la mesa (grado de la escena `Mesa`).
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent.parent / "scripts"))
from mesa_lib import CELDA, Voz, ajustar_fuentes, cam, celdas, eti, fondo, img, medallon, mover, rot, tiza, txt, vivo  # noqa: E402

V = Voz(AQUI)
W, FIN = V.W, V.FIN
import expediente_lib as XL  # noqa: E402  (el lector de linea.json del motor del riel)
import math  # noqa: E402
import random  # noqa: E402

# el giro de cámara en los paneos (Gerson, 2026-12-12: «como si la cámara girara sobre su eje»): ver `giro` en esquema.ts
GIRO = {"max": 6, "v0": 60, "persp": 1660}

H = "imagenes/higgsfield/"
G3 = "videos/003-la-deuda-defraudada/imagenes/chatgpt/"
H3 = "videos/003-la-deuda-defraudada/imagenes/higgsfield/"
R3 = "videos/003-la-deuda-defraudada/imagenes/retratos/"
VC3 = "videos/003-la-deuda-defraudada/vectorcraft/"
QUIROZ = H + "medallon-quiroz-a.png"  # camisa celeste: de Lima a la tesis (redibujo de la foto que dio Gerson)
QUIROZ_B = H + "medallon-quiroz-b.png"  # saco: de Nueva York en adelante


# los libros reales, cada uno con su portada (Higgsfield, de frente y sin texto) y su título escrito grande, en tinta oscura
# sobre la etiqueta clara (contraste alto; auditoría de diseño y animación, 29 nov. 2026). (cx, cy) es el centro de la
# etiqueta en fracción de la portada; la portada mide 3:4.
LIBROS = {
    "historia": ("libros/libro-historia-corrupcion.png", 0.5, 0.25),
    "deuda": ("libros/libro-deuda-defraudada.png", 0.5, 0.44),
    "banqueros": ("libros/libro-banqueros.png", 0.5, 0.38),
    "homenaje": ("libros/libro-homenaje.png", 0.5, 0.37),
    "tesis": ("libros/libro-tesis.png", 0.53, 0.28),
}


def libro(cual, x, y, w, en, titulo, pie=None, **kw):
    src, cx, cy = LIBROS[cual]
    h = w * 4 / 3
    lineas = titulo if isinstance(titulo, list) else [titulo]
    size = w * kw.pop("escala_titulo", 0.095 if len(lineas) <= 2 else 0.075)
    hijos = [txt(lineas, w * cx, h * cy - (size * 0.2 if pie else 0), w * 0.72, en + 0.2, round(size), "tinta", "titulo", dura=0.4)]
    if pie:
        hijos.append(txt(pie, w * cx, h * cy + size * 0.62 * len(lineas) + size * 0.15, w * 0.72, en + 0.4, round(size * 0.5), "#6b4a2e", "mono", dura=0.4))
    return img(H + src, x, y, w, en, hijos=hijos + kw.pop("hijos", []), **kw)


def mesa(nivel=0.55):
    return fondo(G3 + "fondo-mesa-expediente.png", apaga=[{"en": 0, "nivel": nivel, "dura": 0.01}])


V9 = H + "v9/"  # imágenes de la ronda estética de Gerson del 2026-12-08 (puentes, París y Nueva York de 1980, s03 vertical)
S2 = 2 * CELDA  # con puentes, los lugares van a 4000 px: entre dos lugares cabe una imagen de transición


def celdas_puente(grupos, puentes):
    """Los lugares a 4000 px y, entre cada par, un puente: una ilustración ancha que une lo que se ve a los dos lados
    (Gerson, 2026-12-08: «generar imágenes intermedias cuando el movimiento de cámara sea de izquierda a derecha»).
    El puente aparece solo durante su paneo (`en` → `sale`), para no velar el borde de los lugares cuando la cámara descansa.
    puentes = [(archivo en v9/, en, sale)]; las celdas de cam() se cuentan de a dos (el lugar k es la celda 2k)."""
    out = []
    for k, g in enumerate(grupos):
        out += mover(g, S2 * k)
    for k, (src, en, sale) in enumerate(puentes):
        # v11 (2026-12-12): opaco solo entre las dos vistas en reposo, con costuras que siguen la imagen justo fuera del cuadro
        # (diseno/costuras_s05_s06.py): ya no vela el lugar ni queda una baranda en el borde con la cámara quieta
        # salvo París → Nueva York: ahí el puente es cielo y Nueva York empieza con edificios; el fundido ancho de v9 se lee como
        # bruma y el corte quedaba como una pared (comparado cuadro a cuadro, 2026-12-12)
        # biblioteca → mar, de v12 (diseno/biblioteca_mar_v12.py): el balcón termina en un pilar que tapa la junta de horizontes
        # París → Nueva York, de v13 (diseno/paris_ny_v13.py): sin fundidos; la fachada de París y el árbol de Nueva York tapan
        v = H + "v13/" if src == "puente-paris-ny-cielo.png" else H + ("v12/" if src == "puente-biblioteca-mar.png" else "v11/")
        out.append(img(v + src, 960 + S2 * k + CELDA, 540, 2600, round(en, 2), sombra=False, entra="aparece", dura=0.35, sale=round(sale, 2)))
    return out


# ───────── el riel de la serie (revisión de Gerson del 2026-12-09, punto 1) ─────────
# La misma tira de los episodios (RielCuadro, la de riel_motor y la escena Riel), arriba del cuadro y fija: la escena Mesa la
# dibuja con `props.riel`. La línea es `linea.json` (los tramos de la serie, de mapa-serie.md), leída con el lector del motor.
# El cursor nunca llega a un año antes de que la voz lo diga (el `ancla_voz` de cada hito; se comprueba abajo).
LINEA = XL.leer_linea(AQUI / "linea.json")
LINEA_R = {k: LINEA[k] for k in ("desde", "hasta", "px_por_ano", "tramos", "hitos")}
ANO_HITO = {h["id"]: XL.ano_de(h["fecha"]) for h in LINEA["hitos"]}


def riel(cursor, mueve=(), en=-1, sale=None, rotulos=(), marcas=(), tenue=(), oculto=()):
    """Props del riel de cuadro. mueve = [(en, dura, año)]; rotulos = [(desde, hasta, texto)]; marcas = [(año, texto, en, sale)]."""
    r = {"linea": LINEA_R, "en": round(en, 2), "cursor": {"ano": cursor, "mueve": [{"en": round(a, 2), "dura": d, "ano": an, "peso": "solemne"} for a, d, an in mueve]},
         "rotulos": [{"desde": round(a, 2), "hasta": round(b, 2), "texto": t_} for a, b, t_ in rotulos],
         "memoria": {"marcas": [dict({"ano": an, "texto": t_, "en": round(a, 2)}, **({"sale": round(b, 2)} if b is not None else {})) for an, t_, a, b in marcas], "cuentas": []},
         "tenue": [[round(a, 2), round(b, 2)] for a, b in tenue], "oculto": [[round(a, 2), round(b, 2)] for a, b in oculto]}
    if sale is not None:
        r["sale"] = round(sale, 2)
    return r


def riel_comprueba(s_, r):
    """Ningún movimiento del cursor llega al año de un hito antes de que la voz lo nombre (±0,5 s; §17.3 del expediente)."""
    fr = V.T[s_]["frases"]
    for m in r["cursor"]["mueve"]:
        for h in LINEA["hitos"]:
            if abs(ANO_HITO[h["id"]] - m["ano"]) < 0.01:
                if not any(h["ancla_voz"].lower() in f["texto"].lower() for f in fr):
                    continue
                t_, _, _ = XL.tiempo_de_ancla(h["ancla_voz"], fr, None)
                if m["en"] < t_ - 0.5:
                    raise SystemExit(f"{s_}: el cursor va a {m['ano']} a los {m['en']} s, antes de «{h['ancla_voz']}» ({t_:.2f} s)")


def velo(color="#14110e", **kw):
    return {"tipo": "velo", "id": "fondo", "w": 2040, "color": color, "en": kw.pop("en", 0), "entra": kw.pop("entra", "corte"), **kw}


# ───────── s00 · el gancho: lo que cuesta, contra qué se mide, desde cuándo, y quién lo midió ─────────
# P7 (Gerson, 1 dic. 2026, auditoría YouTube §3): las dos cifras tienen bases distintas y los mismos números. Cada una va
# con su base como objeto propio (la barra de lo que produce el país; las diez monedas del presupuesto), rotulada, y nunca
# las dos a la vez: la barra y su cifra salen con «Medida» y las monedas llegan con «presupuesto». Los segundos de las
# palabras están medidos en la toma (faster-whisper, diseno/palabras_P7.json), no estimados por letras.
PAL = json.loads((AQUI / "diseno" / "palabras_P7.json").read_text(encoding="utf-8"))


def P(s_, palabra, n=1):
    """Inicio medido de la n-ésima palabra que empieza con `palabra` en la toma de la escena `s_`."""
    hits = [w["desde"] for w in PAL[s_] if w["p"].lower().strip(",.:;«»").startswith(palabra.lower())]
    if len(hits) < n:
        raise SystemExit(f"{s_}: no está «{palabra}» ({n}) en palabras_P7.json")
    return hits[n - 1]


s = "s00"
fig1, medida, pres, fig2 = P(s, "3", 1), P(s, "medida"), P(s, "presupuesto"), P(s, "3", 2)
sis_en, his_en = W(s, 2, "sistema"), W(s, 3, "historiador")
AMBAR = "#f3d58a"
ROJO_SUBRAYA = "#e0553f"  # el rojo de corrector, aclarado para pasar 3:1 sobre la madera (auditoría de color H6, 2026-12-08)
BX0 = 260  # borde izquierdo de las dos bases: la barra y la fila de monedas empiezan en el mismo lugar
monedas = []
for k in range(10):
    x = BX0 + 70 + k * 140
    roja = k < 4
    monedas.append(img(G3 + "obj-12-monedas.png", x, 500, 140, pres + 0.06 * k, entra="cae", dura=0.35,
                       apaga=[{"en": fig2, "nivel": 1 if roja else 0.3, "dura": 0.6}]))
    if roja:  # la cuarta va a media tinta: «tres o cuatro»
        monedas.append({"tipo": "caja", "x": x, "y": 572, "w": 120, "h": 9, "color": ROJO_SUBRAYA, "en": fig2 + 0.1 * k, "entra": "izq", "dura": 0.3,
                        "opacidad": 1 if k < 3 else 0.45})
cadena = [("obj-barras-plata.png", "COLONIA", H), ("obj-02-saco-guano-cerrado.png", "GUANO", G3), ("obj-riel.png", "FERROCARRILES", H), ("obj-vhs.png", "2000", H)]
# la regla de arriba (1820–2000) la reemplaza el riel de la serie (Gerson, 2026-12-09, punto 1); la de abajo, 1740–2000 con
# los cuatro botines, se queda: explica su segmento
g0 = [mesa(),
      # base 1: todo lo que producía el país (el PBI), una barra entera; la cifra es su rebanada
      {"tipo": "barra", "x": 960, "y": 420, "w": 1400, "h": 80, "valor": 3.5, "llena": fig1 - 0.1, "en": 2.0, "color": AMBAR, "fondo": "#5a4636", "sale": medida,
       "hijos": [txt("TODO LO QUE PRODUCÍA EL PAÍS (PBI)", 700, -50, 1300, 2.2, 36, "papel", "imprenta")]},
      txt("3–4 %", BX0 + 300, 530, 600, fig1, 96, AMBAR, "titulo", alinea="izquierda", sale=medida),
      txt("DEL PBI · CADA AÑO, EN PROMEDIO", BX0 + 400, 610, 800, fig1 + 0.4, 32, "ocre", "imprenta", alinea="izquierda", sale=medida),
      # base 2: el presupuesto del Estado, diez monedas; la cifra son cuatro de ellas
      txt("EL PRESUPUESTO DEL ESTADO", 960, 380, 1300, pres, 36, "papel", "imprenta", sale=sis_en - 0.3),
      *[dict(m, sale=sis_en - 0.3) for m in monedas],
      txt("3–4 DE CADA 10", BX0 + 400, 660, 800, fig2 - 0.05, 96, AMBAR, "titulo", alinea="izquierda", sale=sis_en - 0.3),
      txt("SOLES QUE GASTABA EL ESTADO", BX0 + 400, 740, 800, fig2 + 0.4, 32, "ocre", "imprenta", alinea="izquierda", sale=sis_en - 0.3)]
# los cuatro botines en fila y, debajo, la regla de tiempo con su año: cada uno baja a su fecha con una guía fina
CAD_X = [420, 820, 1220, 1620]
CAD_ANIO = [1750, 1850, 1870, 2000]
RX0, RW, RA = 210, 1500, (1740, 2000)
xa = lambda an: RX0 + (an - RA[0]) / (RA[1] - RA[0]) * RW
for k, (src, nombre, base) in enumerate(cadena):
    en = sis_en + 0.3 * k
    g0.append(img(base + src, CAD_X[k], 480, 260, en, entra="cae", dura=0.4, sale=his_en - 0.3, piso=True,
                  etiqueta=eti(nombre, en + 0.2, "arriba", hasta=his_en - 0.4)))
    g0.append({"tipo": "flecha", "puntos": [[CAD_X[k], 600], [xa(CAD_ANIO[k]), 742]], "en": en + 0.3, "dura": 0.5, "color": "papel", "grosor": 2,
               "punteada": True, "punta": False, "opacidad": 0.6, "sale": his_en - 0.3})
g0 += [{"tipo": "regla", "x": RX0 + RW / 2, "y": 760, "w": RW, "h": 120, "anios": list(RA), "en": sis_en - 0.2, "dura": 1.6, "sale": his_en - 0.3,
        "marcas": [{"anio": a_, "en": sis_en + 0.3 * k + 0.3, "arriba": False} for k, a_ in enumerate(CAD_ANIO)]},
       medallon(QUIROZ, 640, 540, 420, his_en, etiqueta=eti("UN HISTORIADOR LIMEÑO", his_en + 0.3)),
       libro("historia", 1280, 540, 300, W(s, 4, "libro"), ["HISTORIA DE LA", "CORRUPCIÓN", "EN EL PERÚ"], entra="der", etiqueta=eti("SU LIBRO EN ESPAÑOL", W(s, 4, "libro") + 0.2))]
s00 = {"capas": g0, "sfx": [{"en": pres + 0.06 * k, "nombre": "monedas", "volumen": 0.12} for k in range(0, 10, 3)]
       + [{"en": sis_en + 0.25 * k + 0.3, "nombre": n_, "volumen": 0.2} for k, n_ in enumerate(["metal", "saco", "metal", "carpeta"])],
       # la fuente, sin cifra (las cifras ya están con su base): una sola tira para las dos
       "rotulos": [rot(fig1 + 0.6, "tira", "QUIROZ, APÉNDICE, PP. 548–554", 110, 110, hasta=sis_en - 0.2)]}
# el riel: baja con la primera palabra; «Desde 1820» pone el cursor en 1820 y la cuenta lo lleva hasta 2000 (el contador del gancho
# aprobado el 31/10/2026); «desde la colonia» lo devuelve a 1750, mientras abajo la regla secundaria reparte los botines. Se
# retira cuando llega el libro: la escena siguiente es el estudio de Nueva York
col = W(s, 2, "colonia")
s00["riel"] = riel(1820, en=0.3, sale=W(s, 4, "libro") - 0.3,
                   mueve=[(2.2, 4.6, 2000), (col - 0.2, 2.2, 1750)],
                   rotulos=[(0, 2.2, "DESDE 1820"), (6.9, col - 0.2, "1820–2000"), (col + 2.0, 99, "COLONIA")],
                   marcas=[(1820, "1820", 2.6, sis_en - 0.2)], tenue=[(sis_en - 0.2, 99)])
# segunda opinión (2026-12-09): cuando entra la regla secundaria hay dos líneas de tiempo; el riel queda atenuado arriba y la
# regla de los botines es la protagonista. Encendidos a la vez: los cuatro botines y el rótulo del cursor (la marca de 1820 sale)
riel_comprueba(s, s00["riel"])

# ───────── s01 · Nueva York: las pruebas, el tiempo que queda, la muerte, el libro ─────────
# Gerson, 2026-12-09 (revision_gerson_2026-12-09.md, punto 2): de 0 a «Murió» la escena es un solo video a cuadro completo.
# Quiroz corrige las pruebas de noche, con una manta sobre la espalda y a la luz de la lámpara, sin que se le vea el rostro;
# levanta la cabeza y la cámara va a la ventana: la ciudad a oscuras, las estrellas a la izquierda y el amanecer que gana el
# cielo desde la derecha. El reflejo de su rostro en el vidrio lo quitó Gerson ese mismo día (el rostro no mantenía la
# consistencia del personaje): el vidrio queda limpio y él nunca muestra la cara. Son tres clips encadenados por
# su último cuadro (14 + 5 s) y un tercero de 6 s al que se llega con un fundido de 1 s (`estudio_video.py` los une y les
# da el grado de la Mesa). La cámara de la Mesa no se
# mueve: la del video ya tiene su motivo (va a donde él mira). El paso a la ventana cae en «para que pudiera terminar el
# trabajo» y el amanecer, en «celebra el nacimiento de su hijo».
# En pantalla, solo rótulos chicos en los carriles de abajo, cada uno con su palabra: el objeto de las pruebas y los
# zapatitos salieron, para que nada compita con el video. Desde «Murió»: la mesa y el riel (punto 3), la fecha y el libro.
s = "s01"
mur = W(s, 6, "murió")
sal = W(s, 7, "libro")
V10 = H + "v10/"  # el video del estudio (Gerson, 2026-12-09)
DUR_ESTUDIO = 25.21  # lo que mide estudio-quiroz.mp4 (ffprobe); v23: el amanecer pintado en la misma ventana (estudio_video.py)
# el estudio dibujado que quedaba debajo del video se quitó (lo propuso la conversación del estudio): el video va de 0 a
# mur + 1,1 y la mesa lo cubre desde mur − 0,2, así que nunca se veía
g1 = [mesa(0.5),
      # el video, a cuadro completo, hasta que la mesa de «Murió» ya entró; se va debajo de ella
      {"tipo": "video", "src": V10 + "estudio-quiroz.mp4", "x": 960, "y": 540, "w": 1920, "h": 1080, "bucle": DUR_ESTUDIO, "ritmo": 1,
       "en": 0, "entra": "corte", "sombra": False, "sale": round(mur + 1.1, 2)},
      # cierre de s01 (revisión 2026-12-09, punto 3): con «Murió» se vuelve a la mesa de madera y al riel de la serie (antes,
      # un velo negro). La mesa entra encima del video, despacio, y el video se va debajo de ella
      img(G3 + "fondo-mesa-expediente.png", 960, 540, 2040, mur - 0.2, entra="aparece", dura=0.8, peso="solemne", sombra=False,
          apaga=[{"en": 0, "nivel": 0.5, "dura": 0.01}]),
      txt("ENERO DE 2013", 960, 540, 900, mur + 1.0, 44, "papel", "maquina", sale=sal - 0.6, respaldo=True),
      libro("historia", 960, 560, 380, sal, ["HISTORIA DE LA", "CORRUPCIÓN", "EN EL PERÚ"], "ALFONSO W. QUIROZ", entra="aparece", peso="solemne", dura=1.2,
          etiqueta=eti(["IEP · IDL · LIMA", "MAYO DE 2013"], sal + 0.6)),
      medallon(QUIROZ_B, 1450, 520, 260, W(s, 8, "hombre"), etiqueta=eti("ESE HOMBRE", W(s, 8, "hombre") + 0.2))]
assert mur + 1.1 < DUR_ESTUDIO, "el video del estudio tiene que durar hasta que la mesa de «Murió» haya entrado"
s01 = {"capas": g1, "camara": [{"en": sal - 0.6, "dura": 0.01, "x": 960, "y": 540, "escala": 1, "peso": "natural"}],
       "sfx": [{"en": W(s, 1, "pruebas") + 0.2, "nombre": "hoja", "volumen": 0.3}, {"en": sal + 0.6, "nombre": "golpe", "volumen": 0.2}],
       "rotulos": [rot(W(s, 0, "nueva"), "ficha", "NUEVA YORK · 2012", 110, 110, hasta=W(s, 3) - 0.2),
                   rot(W(s, 1, "pruebas"), "tira", ["PRUEBAS DE IMPRENTA", "LA TRADUCCIÓN AL ESPAÑOL"], 110, 110, hasta=W(s, 4) - 0.6),
                   rot(W(s, 4, "médicos"), "tira", ["AGRADECIMIENTOS:", "A SUS MÉDICOS"], 110, 110, hasta=W(s, 5) - 0.3),
                   # entra con «celebra» (no con «hijo», 1,3 s después): si no, queda 1,5 s en pantalla y no se alcanza a leer
                   rot(W(s, 5, "celebra"), "tira", "EL NACIMIENTO DE SU HIJO", 110, 110, hasta=mur - 0.4)]}
# el riel vuelve con la mesa, en 2012 (Nueva York), y el cursor llega a 2013 con «enero de dos mil trece»; s02 lo recibe ahí
s01["riel"] = riel(2012, en=mur, mueve=[(W(s, 6, "enero") - 0.1, 1.2, 2013)])
riel_comprueba(s, s01["riel"])

# ───────── s02 · quién era: Lima 1956, la piscina, Cueto, «inagotable» ─────────
# Revisión de Gerson del 2026-12-09 (puntos 4, 5 y 6):
# - Lima: la Plaza San Martín recreada desde una foto real (c. 1951, Commons, dominio público) cae a la mesa bajo el riel cuando
#   el cursor va a 1956, y la cámara entra en ella. Sin corte: la foto ya es el lugar (2040 px en el centro del mundo) y la
#   cámara empieza alejada a 0,52 sobre una mesa ampliada en la misma proporción, que se ve igual que la de s01. Al final del
#   acercamiento la cámara está en 1: la foto llena el cuadro a resolución completa (un primer intento con una foto chica y
#   un corte a 1,92 dejaba un salto de nitidez medido: diferencia media 10,3 en el cuadro del corte, contra 0 y 1,2 al lado).
# - Lima → piscina: tres puentes encadenados (la avenida con tranvía; Miraflores y el malecón; el acantilado de la Costa Verde,
#   que llega a las tribunas). Cada uno se solapa 960 px con su vecino y se funde en los 260 px de su borde (PNG); el paneo
#   recorre 6000 px en 4,6 s (antes, 4000 px en 1,8 s con un solo puente).
# - El archivo: la sala de lectura de la Biblioteca Nacional del Perú (fotos de Commons) recreada en el estilo.
s = "s02"
lima, cue = W(s, 1, "lima"), W(s, 3, "cueto")
V10 = H + "v10/"
FPS = 30
E0 = 0.52                                # la escala de la cámara sobre la mesa: la foto se ve de 1062 px
FX, FY = 1280, 600                       # dónde se ve la foto en la pantalla, sobre la mesa (punto fuerte de la derecha)
CX0, CY0 = 960 - (FX - 960) / E0, 540 - (FY - 540) / E0   # el centro de la cámara que pone la foto ahí
mundo = lambda x, y: (round(CX0 + (x - 960) / E0, 1), round(CY0 + (y - 540) / E0, 1))   # de pantalla (a 0,52) al mundo
Z0, ZD = lima + 0.6, 1.9                 # el acercamiento: empieza cuando la foto ya se asentó y el cursor va llegando a 1956
J = Z0 + ZD                              # la cámara llega a 1: desde aquí es el lugar
P0, PD = J + 0.25, 4.6                   # el paneo largo a la piscina
P1 = P0 + PD
PIS_X = 3 * CELDA                        # la piscina, a 6000 px de Lima; el archivo, 4000 px más allá
ARC_X = PIS_X + 2 * CELDA
NIVEL_LIMA = [{"en": 0, "nivel": 0.8, "dura": 0.01}]
MX, MY = mundo(960, 470)
MX2, MY2 = mundo(400, 600)
g2a = [fondo(G3 + "fondo-mesa-expediente.png", x=round(CX0, 1), y=round(CY0, 1), w=round(2040 / E0), apaga=[{"en": -1, "nivel": 0.5, "dura": 0.01}], sale=J),  # 0,5 como la mesa al final de s01, desde el primer cuadro
       *vivo(V10 + "lima-1956.png", en=lima - 0.15, nivel=0.8, z=0, entra="cae", dura=0.6, sombra=True),
       medallon(QUIROZ, MX, MY, round(420 / E0), 0.2, mueve=[{"en": lima - 0.45, "dura": 0.8, "x": MX2, "y": MY2, "escala": 0.62}], sale=Z0 + 0.8,
                etiqueta=eti(["ALFONSO W. QUIROZ NORRIS", "HISTORIADOR · 1956–2013"], 0.6, hasta=lima - 0.5, size=round(24 / E0), margen=round(14 / E0))),
       ]
# v12 (2026-12-12): la piscina sin paralaje (z = 0): con z −0,35 se corría por debajo del puente de la Costa Verde y la junta
# se deslizaba en el paneo (el «rectángulo que patina»); quieta, el puente v12 la continúa por la izquierda
# y extendida 510 px a la izquierda (bria/expand en fal.ai): la tribuna termina en un muro y el puente llega a su esquina
g2b = [*vivo(H + "v12/piscina-recinto-ext.png", cielo=H + "capas/cielo-lima.png", aves=(3, 120, 120, 30, 11), z=0, x=960 - 255, w=2550),
       txt(["NADADOR DE COMPETENCIA", "PERÚ · INFANTIL Y JUVENIL"], 1350, 300, 640, P1 + 0.05, 30, "papel", "mono", respaldo=True),
       ]
# el archivo a 0,62 (el de antes iba a 0,5, que dejaba gris la sala nueva junto al puente): bajo, para que Cueto, el libro
# e «inagotable» se lean encima (segunda opinión); los textos llevan su caja. Es una sala de archivo de la época compuesta desde
# fotos de la Biblioteca Nacional; nada en pantalla dice que sea esa biblioteca
g2c = [fondo(V10 + "archivo-lima.png", apaga=[{"en": 0, "nivel": 0.62, "dura": 0.01}]),
       # Marcos Cueto con su rostro: redibujo de su foto libre (Mike Dickison, CC BY 4.0; fuentes.md), junto a su prólogo
       # composición sobre el fondo nuevo (esquema C, alineacion-visual): la etiqueta de Cueto va debajo (arriba salía del margen
       # izquierdo, x ≈ 4) y empieza en la banda de 96; el libro, 56 px a la derecha de la etiqueta; «inagotable», a 60 px del
       # libro y con su borde derecho en la banda de 1824
       medallon(V9 + "medallon-cueto.png", 400, 540, 260, cue - 0.1, etiqueta=eti(["MARCOS CUETO", "HISTORIADOR · AMIGO DESDE LOS 15"], cue + 0.4)),
       libro("historia", 900, 540, 300, cue - 0.2, ["HISTORIA DE LA", "CORRUPCIÓN", "EN EL PERÚ"], "PRÓLOGO DE M. CUETO"),
       txt("inagotable", 1460, 540, 700, W(s, 6, "inagotable"), 110, "papel", "libro", peso="solemne", dura=0.9, respaldo=True),
       txt("M. CUETO, PRÓLOGO, P. 15", 1460, 650, 700, W(s, 6, "inagotable") + 0.7, 24, "papel", "mono", respaldo=True)]
# los tres puentes, con 960 px de solape con el vecino (Lima termina en 1980; la piscina empieza en PIS_X + 960 − 1020)
PW, SOL = 2600, 960
cx1 = 1980 - SOL + PW / 2
PUENTES = [("puente-lima-avenida.png", cx1, J - 0.2, 0.7, P1), ("puente-miraflores.png", cx1 + PW - SOL, P0, 0.35, P1),
           ("puente-costa-verde.png", cx1 + 2 * (PW - SOL), P0, 0.35, P1)]
assert abs(cx1 + 2 * (PW - SOL) + PW / 2 - SOL - (PIS_X + 960 - 1020)) < 1, "los puentes no llegan a la piscina"
ARC0, ARCD = cue - 1.75, 1.75             # el paneo al archivo: llega con Cueto
# v11 (2026-12-12): los mismos puentes con costuras que siguen la imagen (diseno/costuras_s02.py) en vez de la rampa de 960 px
# que dejaba edificios fantasma; el puente al archivo lleva horneada la luz del 0,8 de la piscina al 0,62 del archivo, así que
# su filtro queda en 0,8 como la piscina (antes, 0,68 parejo: un escalón de luz en cada borde)
V11 = H + "v11/"
capas2 = (mover(g2a, 0) + mover(g2b, PIS_X) + mover(g2c, ARC_X)
          # la Costa Verde, de v12 (diseno/costa_verde_v12.py): la junta con el malecón retocada en fal.ai, un solo acantilado
          + [img((H + "v12/" if f == "puente-costa-verde.png" else V11) + f, round(x), 540, PW, round(en, 2), sombra=False, entra="aparece",
                 dura=d, sale=round(sa, 2), apaga=NIVEL_LIMA) for f, x, en, d, sa in PUENTES]
          + [img(V11 + "puente-piscina-archivo.png", 960 + PIS_X + CELDA, 540, 2600, round(ARC0 - 0.05, 2), sombra=False, entra="aparece", dura=0.35,
                 sale=round(ARC0 + ARCD, 2), apaga=NIVEL_LIMA)])
# v13 (2026-12-12, Gerson: «Sí, tápalas a mano»): una columna de concreto en primer plano tapa la junta Costa Verde → piscina
# (mundo x ≈ 5435), con el concreto del muro de la piscina (diseno/costa_piscina_v13.py); como el pilar de s05, sin créditos
capas2.append(img(H + "v13/columna-costa-piscina.png", 5432, 540, 150, round(P0, 2), sombra=False, entra="aparece", dura=0.35,
                  sale=round(P1, 2), apaga=NIVEL_LIMA))
assert ARC0 - P1 - 0.3 > 0.4, f"no queda respiro en la piscina: {ARC0 - P1:.2f} s"
s02 = {"capas": capas2,
       "inicio": {"x": round(CX0, 1), "y": round(CY0, 1), "escala": E0},
       # el obturador (Gerson, 2026-12-12: «más frames»): el paneo a la piscina pasa por 124 px por cuadro y el del archivo por
       # 301; cada cuadro en movimiento se compone con submuestras intermedias: obturador de 90° (un cuarto del recorrido, para que
       # la ciudad se siga leyendo), una submuestra cada 3 px, hasta 24
       "obturador": {"angulo": 90, "umbral": 16, "paso": 3, "max": 24}, "giro": GIRO,
       "camara": [dict(cam(Z0, 0, ZD, peso="solemne"), log=True),
                  cam(P0, 3, PD, peso="solemne"),
                  # en la piscina la cámara queda quieta: el rótulo del nadador entra con ella asentada (segunda opinión)
                  cam(ARC0, 5, ARCD)],
       "sfx": [{"en": round(P0 + 1.2, 2), "nombre": "soplo", "volumen": 0.2}],
       "rotulos": [rot(lima, "ficha", "LIMA · 1956", 110, 110, hasta=P0),
                   rot(W(s, 4, "piscina"), "tira", "LA DISCIPLINA DE LA PISCINA, A LOS ARCHIVOS", 110, 900, hasta=W(s, 5) + 2.1)]}
# el riel: el cursor deja 2013 con «Lima» y llega a 1956 con el año; queda tenue mientras la cámara entra en la foto, y sube
# cuando arranca el paneo (el viaje a la piscina es de lugar, no de tiempo)
s02["riel"] = riel(2013, mueve=[(lima - 0.2, 2.0, 1956)], sale=P0, marcas=[(2013, "2013", -1, P0)], tenue=[(Z0, 99)])
riel_comprueba(s, s02["riel"])

# ───────── s03 · 1974: la Católica, el gobierno militar, la pregunta ─────────
s = "s03"
afi = W(s, 3, "régimen")
# v15 (Gerson, 2026-12-13): «todas las imágenes parecen imágenes genéricas hechas con inteligencia artificial. Hay que quitarlas
# todas… Usar imágenes que existan… perdemos credibilidad». Cinco fotos de la época (fuentes.md, s03; Gerson aceptó usar fotos con
# derechos por ser una recreación de menos de 3 s cada una, contra §1.1·3), en el sepia del canal y unidas como antes: de abajo
# arriba, cada una pisa a la de abajo 150 px y corta por una costura que sigue la imagen (diseno/fotos_s03.py). Van en el orden en
# que las nombra la voz: la junta («gobierno militar»), el chorro de agua («en contra de él»), Velasco con la ley de Reforma Agraria
# («el régimen de Velasco»), la asamblea de La Huaca («reforma agraria») y la toma de La Brea y Pariñas («empresas extranjeras
# nacionalizadas»). No hay foto libre de la Católica de 1974 (el archivo de la PUCP no respondía): la ficha de ingreso va sobre la
# junta, que es el contexto de la frase siguiente. El cuadro intermedio de la hacienda (fal) sale.
# v16–v17: las fotos, redibujadas en el estilo del canal (fal); abajo, la fachada de la Católica en la Plaza Francia (de dos fotos
# del archivo de la PUCP, 1954 y 1967), y la junta pasa al final (fuentes.md, s03).
FS = json.loads((AQUI / "diseno" / "fotos_s03.json").read_text(encoding="utf-8"))["fotos"]
YT = [f["centro_y"] for f in FS]
g3 = [img(f["src"], 960, round(f["centro_y"], 1), 1920, 0, sombra=False, entra="corte") for f in FS]
# los afiches, en pantalla (fijos), en escalón sobre la pared blanca a la derecha del balcón
# cada afiche cae con su palabra, medida en la toma (palabras_P7.json), 0,12 s antes
JUNTA_EN = 17.0   # arranca el último tramo del viaje: la junta
AF = [(1440, 330, "REFORMA AGRARIA", P(s, "reforma") - 0.12), (1440, 480, "NACIONALIZACIÓN", P(s, "empresas") - 0.12), (1440, 630, "UN PAÍS NUEVO", P(s, "país") - 0.12)]
for x, y, t3, en in AF:
    # v18 (auditoría de color): salen cuando arranca el viaje a la junta: rojo sobre el rojo de la bandera medía 1,11:1 y 0,058 en
    # OKLab (0,032 en deuteranopía simulada): se perdían, y tapaban a la derecha a la junta y a Velasco
    g3.append({"tipo": "caja", "x": x, "y": y, "w": 380, "h": 120, "color": "#a3322a", "en": en, "entra": "cae", "dura": 0.35, "fija": True,
               "sale": JUNTA_EN, "sale_dura": 0.5,
               "hijos": [txt(t3, 190, 60, 360, en, 34, "papel", "afiche", negrita=True)]})
# v18: el volante va abajo a la izquierda (tercio izquierdo, x 480), de contrapeso de Velasco, que queda en el tercio derecho (esquema C);
# a la derecha le tapaba las piernas. La etiqueta, arriba del volante: a su derecha caía pegada a Velasco y le competía
# v20 (Gerson, 2026-12-13): el medallón de la PUCP (diseno/medallon_pucp.py) en el tercio derecho, a la altura de la ficha del
# tercio izquierdo: la ficha (texto en caja de tinta) y el medallón (disco de tinta en papel) pesan parecido y en el mismo par de
# colores, a los dos lados del portal (esquema C), con el borde de arriba en la línea del de la ficha (y 148, banda de 140). Entra tras la ficha y sale con ella, antes de que arranque el viaje
g3.append(medallon(H + "medallon-pucp.png", 1280, 272, 250, W(s, 0, "universidad") + 0.5, fija=True, sale=P(s, "puestos") + 0.5, sale_dura=0.4))
g3 += [img(H + "obj-volantes.png", 480, 860, 380, W(s, 4, "trotskista"), entra="cae", fija=True, etiqueta=eti(["MILITANTE", "PARTIDO TROTSKISTA"], W(s, 4, "trotskista") + 0.3, "arriba")),
       {"tipo": "velo", "color": "#0e0c0a", "w": 2400, "en": W(s, 6) - 0.3, "dura": 0.6, "opacidad": 0.96, "fija": True},
       {**txt("¿El país estaba cambiando de verdad?", 1040, 517, 1300, W(s, 6), 56, "papel", "libro"), "fija": True},
       {**txt("¿O repetía lo de siempre?", 1040, 612, 1300, W(s, 7), 56, "papel", "libro"), "fija": True}]
# la cámara: quieta en la junta mientras se lee la ficha; desde 6,2 s sube en cuatro tirones `natural` que se pisan (cada uno
# hacia el centro de la foto siguiente) y el último `solemne` asienta en La Brea y Pariñas. Simulado con las curvas de easings.ts:
# cada foto queda centrada con su palabra (el chorro 8,9 s ↔ «contra» 8,8; Velasco 11,3 ↔ «Velasco» 11,36; La Huaca 13,8 ↔
# «reforma agraria» 13,4–14,3; Talara entra con «empresas» y se asienta a 16,7). Pico ~960 px/s, con el obturador de 90°.
VIAJE = [(6.2, YT[1], "natural"), (8.6, YT[2], "natural"), (11.0, YT[3], "natural"), (13.3, YT[4], "natural"), (JUNTA_EN, YT[5], "solemne")]
# v17 (Gerson, 2026-12-13): la Católica abajo, quieta hasta el segundo 5 con su ficha de ingreso; la junta, con el rojo-blanco-rojo
# detrás, cierra el viaje: llega con «el fin del pasado oligárquico» y se queda, el plano más largo (~10 s), bajo el volante
# trotskista y hasta las preguntas (el régimen al que él se oponía).
s03 = {"capas": g3,
       # el viaje llega a ~31 px por cuadro: el mismo obturador que el paneo de s02
       "obturador": {"angulo": 90, "umbral": 16, "paso": 3, "max": 24}, "giro": GIRO,
       "camara": [cam(W(s, 0), 0, round(6.2 - W(s, 0), 2), 960, round(YT[0] + 10), 1.08, "solemne"),
                  *[cam(en_, 0, 3.4, 892 if en_ == JUNTA_EN else 960, round(y_, 1), 1.08, p_) for en_, y_, p_ in VIAJE]],
       # v18: en la junta la cámara se corre 68 px a la izquierda (lo más que deja el borde de la imagen a 1,08): Velasco (x 1129 en
       # el mundo) queda en x ≈ 1220 de la pantalla, sobre el tercio derecho (1280 ± 64)
       "sfx": [{"en": en + 0.5, "nombre": "afiche", "volumen": 0.35} for _, _, _, en in AF] + [{"en": W(s, 4, "trotskista") + 0.5, "nombre": "hoja", "volumen": 0.3}],
       "rotulos": [rot(W(s, 0, "universidad"), "ficha", ["PUCP · INGRESO 1974", "ENTRE LOS PRIMEROS PUESTOS"], 110, 110, hasta=P(s, "puestos") + 0.5),  # sale al cerrar su frase: no queda sobre la refinería ni las tanquetas
                   rot(W(s, 1, "gobierno"), "tira", "GOBIERNO MILITAR · 1968–1980", 1810, 110, alinea="derecha", hasta=afi - 0.2, carril="der"),  # v15: sale antes de la tira de Velasco (se pisaban a la misma altura)  # sale antes del primer afiche (quedan 4 piezas con texto, no 5); a la derecha, para que Velasco quede a la izquierda, bajo su balcón
                   # tira (cartón opaco) y no ficha: sobre la reja de Palacio la caja translúcida de la ficha no se leía (segunda opinión, 2026-12-09)
                   rot(afi, "tira", "JUAN VELASCO ALVARADO · PRESIDENTE DE FACTO", 110, 110, hasta=13.4)]}  # sale cuando la foto de Velasco deja el cuadro

# ───────── s04 · Braudel: tres velocidades, una sobre otra ─────────
# P8 (Gerson, 1 dic. 2026: «Yo nunca dije que lo de Braudel iba a ser un corte del mar. Tiene que mantenerse como lo que
# estaba. Pero se necesita que cada uno de esos tres segmentos tengan vida y movimiento»). Vuelven las tres franjas del P6
# (el mar, la calle de Lima, los andenes), con sus rótulos, y cada franja es una ventana a su propio mundo que vive a su
# velocidad, sin mover la cámara: el mar con olas de verdad (un clip de Higgsfield hecho de la misma pintura, cerrado en
# bucle), la calle con gente y mulas que cruzan despacio y nubes que pasan, los andenes casi quietos (sombras de nubes que
# apenas se corren y el brillo del río). Cada franja se enciende y despierta con su palabra, medida en la toma (P7).
s = "s04"
c1, c2, c3 = P(s, "arriba"), P(s, "debajo"), P(s, "fondo")
e1, e2, e3 = P(s, "acontecimientos"), P(s, "economía"), P(s, "tierra")
vel_en = P(s, "velocidad")
pal = P(s, "larga", 1)
gobs = P(s, "hay")
BW, BH = 1700, 300  # cada franja, como en el P6
FIN4 = V.dur(s) + 3.5  # hasta dónde dura un movimiento lento: toda la escena con su cola (3,0 s) y un margen
M5 = "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/"


def franja(y, en, nombre, hijos, extra_apaga=(), antes=0.45, despues=0.6):
    """Una franja del P6: una caja que recorta su mundo; apagada desde el comienzo, se enciende cuando la voz la nombra."""
    ap = sorted([{"en": 0, "nivel": antes, "dura": 0.01}, {"en": en, "nivel": 1, "dura": 0.6}, {"en": en + 4.2, "nivel": despues, "dura": 0.8}, *extra_apaga],
                key=lambda a: a["en"])  # la Mesa los aplica en orden: van por tiempo
    return {"tipo": "caja", "x": 960, "y": y, "w": BW, "h": BH, "color": "#14110e", "en": 0.4, "entra": "aparece", "dura": 0.8, "sombra": True,
            "recorta": True, "apaga": ap, "hijos": hijos, "etiqueta": eti(nombre, en + 0.0, "der", hasta=pal - 0.4, size=28, margen=-1680)}


def cruza(src, w, y, x0, x1, en, dura, **kw):
    """Una figura recortada que cruza la franja de lado a lado, despacio (arranca y frena suave: peso `natural`)."""
    return img(src, x0, y, w, en, entra="corte", sombra=False, mueve=[{"en": en, "dura": dura, "x": x1, "peso": "natural"}], **kw)


# 1 · el mar (rápido): la misma pintura del P6 (encuadrada abajo, donde las olas son más grandes), y encima el clip con
#     las olas a 1,5 × su velocidad, que despierta con «Arriba»
mar = [img(H + "bg-mar-panoramico.png", BW / 2, BH / 2, BW, 0, h=BH, encuadre="50% 100%", sombra=False, entra="corte"),
       {"tipo": "video", "src": H + "mar-olas-bucle.mp4", "x": BW / 2, "y": BH / 2, "w": BW, "h": BH, "encuadre": "50% 100%", "bucle": 5.0, "ritmo": 1.5,
        "en": round(c1 - 0.2, 2), "entra": "aparece", "dura": 0.7, "sombra": False}]
# 2 · la calle de Lima (lento). Revisión de Gerson del 2026-12-09, punto 8: «un video de casi 1 minuto, lento», con gente que
#     camina despacio, la fachada que cambia despacio y los vehículos que cambian en movimiento. Es un solo clip de 56,5 s que
#     dura toda la escena: la misma calle de lima-calles.png, con la cámara quieta, pasa por cinco estados (hacia 1955, 1968,
#     1980, 1992 y 2000; cuadros clave de Higgsfield) encadenados por cuatro clips de 14 s, unidos sin costura y corregidos de
#     color (fuentes.md). Empieza con la escena, apagado como su franja, para que al encenderse con «economía» (20,4 s) ya
#     esté en marcha y el cambio ocupe el minuto entero. El encuadre baja a la calle (del 60 al 92 % del alto del cuadro, en
#     vez del 52–83 % de antes): entran la calzada, los autos y la gente, que son lo que cambia; las casonas se leen por sus
#     portadas y balcones bajos. Reemplaza al cielo, a lima-calles.png, al clip de 10 s y a lima-2000.png.
LIMA_H = round(BW * 1080 / 1920)  # 956: el clip a lo ancho de la franja
LIMA_Y = round(BH / 2 + LIMA_H * (0.5 - 0.76))  # el centro de la franja cae en el 76 % del alto del cuadro
lima = [{"tipo": "video", "src": H + "s04/lima-1955-2000.mp4", "x": BW / 2, "y": LIMA_Y, "w": BW, "h": LIMA_H, "bucle": 60.0, "ritmo": 1.0,
         "en": 0, "entra": "corte", "sombra": False}]  # `bucle` mayor que el clip: no se repite
# 3 · los andenes (casi no se mueve): la pintura quieta; solo pasan sombras de nubes, muy lento, y brilla el río
SOMBRA = "radial-gradient(ellipse at center, rgba(22,15,8,0.5) 0%, rgba(22,15,8,0.28) 42%, rgba(22,15,8,0) 70%)"
andes = [{**img(H + "bg-andes.png", BW / 2, BH / 2, BW, 0, h=BH, encuadre="50% 55%", sombra=False, entra="corte"),
          "agua": [{"y0": 120, "y1": 300, "x0": 950, "x1": 1700, "vx": -6, "fuerza": 3, "frec": [0.03, 0.09], "octavas": 1, "suave": 12, "en": c3, "dura": 2.0, "semilla": 4}]},
         *[{"tipo": "caja", "x": x, "y": y, "w": 760, "h": 260, "color": SOMBRA, "en": c3, "entra": "aparece", "dura": 5.0, "sombra": False,
            "mueve": [{"en": c3, "dura": FIN4 - c3, "x": x + 3 * (FIN4 - c3), "peso": "natural"}]} for x, y in [(260, 110), (1180, 210)]]]

g4 = [velo("#1a1612"),
      txt("FERNAND BRAUDEL · LA HISTORIA CORRE A TRES VELOCIDADES", 960, 38, 1700, vel_en, 30, "papel", "imprenta", opacidad=0.9),
      franja(220, c1, "LOS ACONTECIMIENTOS · RÁPIDO", mar),
      # la calle corre el minuto entero (punto 8, 2026-12-09): a 0,45 casi todo el cambio se vería apagado. A 0,7 le ganaba al mar
      # cuando habla (13 s): queda en 0,6 y 0,8, más alta que las
      # otras dos, pero sin ganarle a la que se nombra (segunda opinión, 2026-12-09)
      # Hacia los 6,5–7,2 s el clip provisional (Seedance 2.5) disuelve 1955 en 1968 y la gente se ve translúcida unos 0,7 s:
      # la franja baja a 0,38, como si pasara una nube, y vuelve (atenuado sin generar, hasta rehacerlo con Happy Wan)
      franja(540, c2, "ECONOMÍA Y SOCIEDAD · LENTO", lima, [{"en": 5.6, "nivel": 0.38, "dura": 0.8}, {"en": 7.3, "nivel": 0.6, "dura": 1.6}],
             antes=0.6, despues=0.8),
      franja(860, c3, "LA TIERRA, EL CLIMA · CASI NO SE MUEVE", andes, [{"en": pal - 0.2, "nivel": 1.0, "dura": 0.8}])]
# el rótulo de cada franja entra con su palabra (P7: «acontecimientos», «economía», «tierra»), no con la de la franja
for cap, e_ in zip(g4[2:5], (e1, e2, e3)):
    cap["etiqueta"]["en"] = round(e_, 2)
# los gobiernos pasan sobre el mar, rápido, mientras la tierra sigue igual. Una sola fila que se mueve entera (P7): ningún
# nombre pisa a otro
GOB = ["VIRREINATO", "CASTILLA", "PIÉROLA", "LEGUÍA", "ODRÍA", "VELASCO", "GARCÍA", "FUJIMORI"]
PASO, FILA = 400, 400 * len(GOB)
g4.append({"tipo": "caja", "x": 1960 + FILA / 2, "y": 220, "w": FILA, "h": 56, "color": "#00000000", "sombra": False, "en": gobs - 0.4,
           "mueve": [{"en": gobs - 0.4, "dura": 9.6, "x": -60 - FILA / 2, "peso": "natural"}],
           "hijos": [txt(g_, PASO / 2 + PASO * k, 28, 340, gobs - 0.4, 30, "papel", "imprenta", respaldo=True) for k, g_ in enumerate(GOB)]})
g4 += [txt("la larga duración", 960, 860, 900, pal, 84, "papel", "libro", peso="solemne", dura=0.9, respaldo=True)]
s04 = {"capas": g4, "sfx": [{"en": round(e_ + 0.1, 2), "nombre": "tic", "volumen": 0.35} for e_ in (c1, c2, c3)], "grado": {"contraste": 1.04, "saturacion": 0.8, "brillo": 0.95, "calidez": 0.16, "negros": 0.05},
       "rotulos": [rot(W(s, 0, "franklin"), "ficha", ["FRANKLIN PEASE", "PROFESOR DE LA PUCP"], 110, 110, hasta=W(s, 0, "fernand") - 0.1),
                   rot(W(s, 0, "fernand"), "ficha", ["FERNAND BRAUDEL", "HISTORIADOR FRANCÉS · 1902–1985"], 110, 110, hasta=c1 - 0.3),
                   rot(pal + 1.0, "pie", "F. BRAUDEL, «LA LONGUE DURÉE», ANNALES, 1958", 960, 960, alinea="centro", hasta=W(s, 8) + 2),
                   rot(W(s, 8, "estructuras"), "tira", "QUIROZ: MIRAR LO QUE PERSISTE", 110, 110, hasta=W(s, 10) - 0.2)]}

# ───────── s05 · Denegri, el guano, los lujos que no fueron, la deuda inflada ─────────
s = "s05"
gua, luj, deu, peo, tes = W(s, 2, "guano"), W(s, 3, "lujos"), W(s, 4, "deuda"), W(s, 5, "peor"), W(s, 7, "tesis")
# v14 (Gerson, 2026-12-12: «alguien mira por una puerta a Quiroz joven estudiando en una biblioteca, sin que se le vea la
# cara»; «corta al libro en primer plano: una página con cuentas, la otra con Torrico sellando alegremente solicitudes»).
# Cuadro a cuadro (fal.ai, nano-banana/edit: cada vista es una edición de la anterior, para que sea el mismo lugar y el mismo
# libro), sin clips de IA. La cámara queda quieta: cada cuadro se acerca solo (si los elementos se mueven, la cámara no) y
# el siguiente entra fundido antes de que salga el anterior, así nunca queda un hueco negro. Los datos van en carteles junto a
# lo que nombran y los años en el riel de arriba, no en rótulos tipeados (alineacion-visual).
V14 = H + "v14/"


def plano(src, en, sale, escala=1.07, dx=0, dy=0, dura_entra=0.8):
    """Un cuadro de la secuencia, a pantalla completa, que se acerca despacio mientras está (peso «natural», que frena)."""
    m = {"en": round(en, 2), "dura": round(sale - en + 0.45, 2), "escala": escala, "peso": "natural"}
    if dx or dy:
        m.update(x=960 + dx, y=540 + dy)
    return img(V14 + src, 960, 540, 1920, round(en, 2), sombra=False, entra="aparece", dura=dura_entra, sale=round(sale, 2), mueve=[m])


def cartel(texto, x, y, en, hasta, size=30, **kw):
    return txt(texto, x, y, kw.pop("w", 900), round(en, 2), size, "papel", kw.pop("fuente", "mono"), respaldo=True, sale=round(hasta, 2), **kw)


fel, sig, eur, fun, och = W(s, 0, "félix"), W(s, 1, "siglo"), W(s, 2, "europa"), W(s, 6, "funcionarios"), W(s, 7, "ochenta")
inf = W(s, 6, "inflado")
T = [0.0, 3.7, 8.0, gua - 0.5, V.f(s, 3)["desde"] + 0.2, deu - 0.9, peo - 0.8, inf - 0.55, fun - 0.5, 38.0, tes - 0.3]
g5 = [plano("s05-01-pasillo.png", T[0], T[1] + 0.8, 1.10, 20, -10),      # el pasillo: un hombre mira por la puerta entreabierta
      plano("s05-02-puerta.png", T[1], T[2] + 0.8, 1.08, 40, 0),         # más cerca: adentro, un joven estudia
      plano("s05-03-sala.png", T[2], T[3] + 0.8, 1.07, -30, 10),         # adentro, por detrás del joven: su cara no se ve
      plano("s05-04-libro-guano.png", T[3], T[4] + 0.8, 1.06),          # el libro: las islas del guano
      plano("s05-05-libro-lujos.png", T[4], T[5] + 0.8, 1.06),          # la página siguiente: los lujos
      plano("s05-06-libro-cuentas.png", T[5], T[6] + 0.8, 1.08, -60, 0), # las cuentas de la deuda, cifras encerradas
      plano("s05-07-libro-torrico.png", T[6], T[7] + 0.8, 1.05),        # «algo peor»: el libro entero, la otra página
      plano("s05-08-grabado-torrico.png", T[7], T[8] + 0.8, 1.06, 40, 0),
      plano("s05-09-grabado-sellos.png", T[8], T[9] + 0.8, 1.07, 30, -20),
      plano("s05-10-manos-notas.png", T[9], T[10] + 0.8, 1.05),         # Quiroz toma notas (solo sus manos)
      plano("s05-11-tesis.png", T[10], 99, 1.06, 0, 20),                # la tesis escrita a máquina
      # carteles junto a lo que nombran (x en la rejilla de tercios; arriba la tira del riel)
      cartel(["FÉLIX DENEGRI LUNA", "SU BIBLIOTECA · LIMA"], 640, 160, fel + 0.3, T[2] + 0.2, 30),
      cartel("1980", 1280, 170, 0.5, T[2] + 0.2, 64, fuente="titulo", w=300),  # Gerson: «con un cartel «1980» arriba»
      cartel("SIGLO XIX", 640, 360, sig, T[3] + 0.3, 56, fuente="titulo", w=420),
      cartel(["GUANO", "EXCREMENTO DE AVES MARINAS"], 640, 900, gua + 0.3, T[4] + 0.2),
      cartel("ABONO PARA EUROPA", 1280, 900, eur, T[4] + 0.2),
      cartel("LO QUE SE DECÍA: SE DERROCHÓ EN LUJOS", 960, 900, luj + 0.2, deu + 0.9, 30, w=1100, tacha=deu - 0.2),
      cartel("EL ESTADO PAGA SU DEUDA · 1850", 640, 160, deu + 0.3, T[6] + 0.3),
      cartel("DEUDA INFLADA", 1280, 900, inf + 0.3, T[8] + 0.2, 40, ref="M. CUETO, PRÓLOGO, P. 18", w=600),
      cartel(["JUAN CRISÓSTOMO TORRICO", "MINISTRO · 1851–1854"], 640, 900, fun, T[9] + 0.6, 30, ref="QUIROZ, PP. 159 Y 171", w=760),
      cartel(["LA CONSOLIDACIÓN DE LA DEUDA", "INTERNA PERUANA"], 1280, 360, tes + 0.2, 99, 34, fuente="titulo", w=760),
      cartel("TESIS · PUCP · 1980", 1280, 470, tes + 0.6, 99, 26, w=760)]
s05 = {"capas": g5, "camara": [cam(0, 0, 1.0, 960, 540, 1.0)],
       "sfx": [{"en": T[3] + 0.1, "nombre": "hoja", "volumen": 0.25}, {"en": T[4] + 0.1, "nombre": "hoja", "volumen": 0.2},
               {"en": peo + 0.1, "nombre": "lapiz", "volumen": 0.35}, {"en": fun + 0.15, "nombre": "golpe", "volumen": 0.3},
               {"en": tes + 0.2, "nombre": "hoja", "volumen": 0.3}],
       "rotulos": []}
# el riel: el joven está en 1980; la voz lo manda al siglo XIX (1850, la deuda) y la tesis lo devuelve a 1980
s05["riel"] = riel(1980, en=0.3, mueve=[(sig - 0.1, 1.6, 1850), (och - 0.9, 1.4, 1980)],
                   marcas=[(1980, "1980", 0.3, None), (1850, "1850", deu + 0.3, None)])
riel_comprueba(s, s05["riel"])

# Cuadros intermedios (Gerson, 2026-12-12: «hay que inventarse frames intermedios… repetir esos pasos aumentando frames
# intermedios»). Cada uno es la vista de la cámara en un cuadro del paneo, redibujada en fal.ai (nano-banana/edit) para que la
# junta sea un solo lugar, y recortada a una franja alrededor de la junta (alfa con borde suave). Va en el mundo, sin
# profundidad, donde la cámara miraba en ese cuadro (x, y = centro de la vista; w = 1920 / escala), y solo se ve en su
# ventana. Las otras nueve vistas pedidas no cambiaron la junta o metieron errores (un segundo Sacré-Cœur): no se usan.
def cuadro(src, t, cx, cy, ce, antes=0.45, despues=0.45):
    return {"tipo": "imagen", "src": H + "v13/" + src, "x": round(cx, 2), "y": round(cy, 2), "w": round(1920 / ce, 2),
            "sombra": False, "ventana": {"desde": round(t - antes, 3), "pico": round(t, 3), "hasta": round(t + despues, 3)}}
# s03: la junta hacienda / PUCP (cuadro 164 = 1,067 s después de que arranca el carrusel); va debajo de las fichas
# (v15: el cuadro intermedio de la hacienda y la PUCP salió con las ilustraciones de s03; el carrusel es de fotos reales)
# s05 ya no viaja por la mesa (v14, cuadro a cuadro): sus cuadros intermedios de v13 quedan sin uso

# ───────── s06 · París o Nueva York; la regresión (tramo de datos); la máxima autoridad ─────────
s = "s06"
ny, kl, reg = W(s, 2, "nueva york"), W(s, 3, "herbert"), V.f(s, 5)["desde"] - 0.25
# el viaje París → Nueva York (Gerson, 2026-12-12: «sigue siendo muy corta. Debería tener más frames»; «necesita más cielo,
# un frame más de cielo»; y luego: «no le pongas un segundo de duración ahí… y congeles la imagen… para que se genere
# movimiento»). Dos tramos solapados: hacia el cielo («natural», que frena largo) y, antes de que llegue, hacia Nueva York
# («pesado»). La cámara nunca se detiene. Gerson: «quiero el cielo un 30% más rápido»: sobre el cielo baja a ~17 px por cuadro
# (era 13; en v13c pasaba a 147) y le da ~29 cuadros (eran 38; en v13c, 4); el resto del viaje, hasta 96 px por cuadro.
# Calculado con los mismos bezier de la cámara. 4,35 s; la voz no se mueve
VIAJE0 = 0.3 + 9.0 + 0.02
CIELO = [(VIAJE0, 2.5, 2800, 540, 1.08, "natural")]
LLEGA0 = VIAJE0 + 1.35                      # el tramo a Nueva York arranca mientras el primero todavía se mueve
LLEGA = LLEGA0 + 3.0
assert 13.5 < LLEGA < V.f(s, 3)["desde"] - 1.0, "el viaje a Nueva York choca con la frase de Klein"
max_en = W(s, 10)
# París y Nueva York como eran en 1980 (Gerson, 2026-12-08): la Torre Eiffel y el Sacré-Cœur; las Torres Gemelas y los taxis Checker
# París de v13 (diseno/paris_ny_v13.py): el último edificio de la calle sube un piso y tapa la junta con el puente
g6a = [fondo(H + "v13/paris-1980.png", nivel=0.85, w=2000),
       txt(["SUS PROFESORES", "SE FORMARON EN PARÍS"], 719, 316, 600, W(s, 1, "profesores"), 28, "papel", "mono", respaldo=True)]
g6b = [fondo(V9 + "ny-1980.png", nivel=0.85, w=2000),
       # entra cuando la cámara ya llegó (LLEGA): durante el paneo nada más se mueve (§4)
       medallon(QUIROZ_B, 600, 700, 220, LLEGA + 0.05, etiqueta=eti(["COLUMBIA UNIVERSITY", "NUEVA YORK"], LLEGA + 0.45)),
       medallon(H3 + "medallon-silueta-anciano.png", 1300, 700, 200, kl, etiqueta=eti(["HERBERT S. KLEIN", "HISTORIADOR · LE OFRECE UNA BECA"], kl + 0.3)),
       ]
s06_main = {"obturador": {"angulo": 90, "umbral": 16, "paso": 3, "max": 24}, "giro": GIRO, "capas": celdas_puente([g6a, g6b], [("puente-paris-ny-cielo.png", VIAJE0 - 0.05, LLEGA)]),
            "camara": [cam(0.3, 0, 9.0, 1000, 500, 1.14, "solemne"), *[cam(e, 0, d, x, y, k, pe) for e, d, x, y, k, pe in CIELO], cam(LLEGA0, 2, 3.0), cam(LLEGA + 0.1, 2, round(ny + 9.6 - LLEGA - 0.1, 2), 960, 560, 1.12, "solemne")],
            "rotulos": [rot(W(s, 0, "comienzos"), "ficha", "COMIENZOS DE LOS AÑOS OCHENTA", 110, 110, hasta=VIAJE0 + 0.3),
                        rot(W(s, 4, "cuantitativa"), "tira", ["HISTORIA CUANTITATIVA", "EL PASADO CON NÚMEROS"], 110, 110, hasta=reg)]}
# v13 (2026-12-12, Gerson: «Sí, tápalas a mano»): el árbol de otoño del borde de Nueva York, al frente del puente de cielo
# (diseno/paris_ny_v13.py); el puente termina detrás de su tronco. Solo durante el paneo: en reposo queda fuera del cuadro
s06_main["capas"].append(img(H + "v13/arbol-ny-primer-plano.png", 4213.0, 540, 833.3, round(VIAJE0 - 0.05, 2), sombra=False, entra="aparece",
                             dura=0.35, sale=round(LLEGA, 2), apaga=[{"en": 0, "nivel": 0.85, "dura": 0.01}]))
g6c = [mesa(),
       libro("deuda", 560, 560, 320, 0.2, ["LA DEUDA", "DEFRAUDADA"], "1987"),
       libro("banqueros", 900, 580, 300, 0.5, ["BANQUEROS", "EN CONFLICTO"], "1989", rot=4),
       img(H + "obj-volantes.png", 1300, 520, 360, W(s, 11, "trotskista") - max_en, etiqueta=eti("DE TROTSKISTA…", W(s, 11, "trotskista") - max_en + 0.2, "arriba"),
           apaga=[{"en": W(s, 11, "liberal") - max_en, "nivel": 0.4}]),
       txt("… A LIBERAL", 1300, 780, 500, W(s, 11, "liberal") - max_en, 30, "papel", "mono"),
       txt(["CONTAR,", "Y CONTRASTAR CADA CIFRA", "CON LOS DOCUMENTOS"], 960, 220, 1200, W(s, 12, "contar") - max_en, 40, "papel", "libro")]
T6 = lambda i, w=None: round(W(s, i, w) - reg, 2)
g6r = [mesa(),
       # Gerson (2026-12-13): «al menos tiene que ser una hoja cuadriculada… ahora no tiene ningún eje y no explica nada… no se
       # entiende». Hoja cuadriculada, ejes con nombre (años → deuda, el ejemplo que él propuso) y el sello EJEMPLO: los puntos son
       # inventados para enseñar la herramienta, no datos de Quiroz, y así lo dice la hoja.
       {"tipo": "caja", "x": 960, "y": 560, "w": 1400, "h": 820, "color": "#e9dfc8", "cuadricula": 40, "en": 0.1, "entra": "abajo", "dura": 0.7, "peso": "pesado", "sombra": True, "hijos": [
           txt("REGRESIÓN", 280, 80, 360, T6(5, "regresión"), 40, "tinta", "imprenta", alinea="izquierda"),
           txt("EJEMPLO", 280, 128, 360, T6(5, "regresión") + 0.3, 22, "#6b4a2e", "mono", alinea="izquierda"),
           {"tipo": "dispersion", "x": 700, "y": 470, "w": 1040, "h": 500, "n": 30, "semilla": 11, "en": T6(6, "puntos"), "dura": 2.4,
            "recta": T6(8, "traza"), "residuos": T6(9, "tendencia"), "ejes": {"x": "AÑOS", "y": "DEUDA", "marcas": 6}},
           txt("CADA PUNTO: LA DEUDA DE UN AÑO", 1050, 80, 620, T6(6, "cada"), 30, "rojo", "mono", sale=T6(7)),
           txt("A SIMPLE VISTA: RUIDO", 1050, 80, 560, T6(7), 30, "rojo", "mono", sale=T6(8)),
           txt("LA RECTA QUE MEJOR PASA", 1050, 80, 560, T6(8), 30, "rojo", "mono", sale=T6(9)),
           txt("LA TENDENCIA Y SU FUERZA", 1050, 80, 560, T6(9, "tendencia"), 30, "rojo", "mono")]}]
s06_reg = {"capas": g6r, "sfx": [{"en": 0.5, "nombre": "hoja", "volumen": 0.35}, {"en": T6(8, "traza"), "nombre": "lapiz", "volumen": 0.3}]}
s06_fin = {"capas": g6c, "sfx": [{"en": 0.4, "nombre": "carpeta", "volumen": 0.3}, {"en": 0.7, "nombre": "carpeta", "volumen": 0.25}],
           "rotulos": [rot(0.3, "cita", "«la máxima autoridad en la historia financiera peruana»", 110, 880, pie="M. CUETO, PRÓLOGO", hasta=W(s, 11) - max_en - 0.2)]}

# ───────── s07 · 1995, el ensayo de 2000, la caída; la cuenta (tramo de datos); el prefacio; «Entonces» ─────────
# Gerson (2026-12-13): «Después del guano vinieron otros escándalos» se quita y el prefacio («no esporádica, sino sistémica»;
# «la mayoría pensaba otra cosa») va después de la cuenta, tras «estimados preliminares, sujetos a revisión» y antes de «Entonces,
# la pregunta de 1974…»: en su lugar de antes no cuadraba en el tiempo y se sentía desconectado. Es la misma toma de ElevenLabs,
# cortada en sus silencios y reordenada (voz/s07.mp3): las frases 3–15 de antes son ahora 0–12; el prefacio, 13–14.
s = "s07"
ens, cai = W(s, 1, "dos mil"), W(s, 3, "cayó")
cta = round(W(s, 4) - 0.15, 2)  # la cuenta entra con «Con todo ese material»
PREF = round(V.FIN(s, 12) + 0.6, 2)  # el prefacio: en la pausa que sigue a «sujetos a revisión»
VUELVE = round(W(s, 15) - 0.1, 2)  # «Entonces»: vuelve la cuenta, ya dibujada, y se abre con su capa
# los beats de la cuenta, que estaban cuadrados a mano sobre la toma de antes: corridos lo mismo que su frase (−18,08 s; «Entonces»,
# −2,84 s)
CUENTA_ANTES = {"niveles": 42.59, "moderada": 50.56, "alta": 51.56, "muy_alta": 52.34, "vacia": 53.9, "baja": 55.8, "ni": 57.76, "volante": 63.1,
                "vara": 68.04, "corchete": 72.96, "picos": 76.42, "nota": 85.98}
CUENTA_BEATS = {k: round(v - 18.08, 2) for k, v in CUENTA_ANTES.items()}
CUENTA_BEATS["capa"] = round(W(s, 15) + 0.02, 2)
# 1995: los estudios nuevos, solos y al centro (esquema A); el año va al riel y el dato a la etiqueta
g7a = [mesa(),
       img(H + "obj-periodicos.png", 960, 540, 560, 0.2,
           etiqueta=eti(["ESTUDIOS NUEVOS · 1995", "LA CORRUPCIÓN DAÑA EL CRECIMIENTO"], W(s, 0, "cinco") + 0.3))]
s07_main = {"capas": g7a, "sfx": [{"en": 0.3, "nombre": "carpeta", "volumen": 0.3}],
            # la cita del prefacio vive en la capa de rótulos de la escena (segundos de la escena): entra con «SISTÉMICA», junto con la etiqueta del libro,
            # antes de «La mayoría…», para que dure lo que pide su lectura (8,5 s a 17 c/s)
            "rotulos": [rot(W(s, 13, "sistémica") + 0.15, "cita", "«…la mayoría de estudiosos consideraba anecdótico, intratable por lo espinoso y hasta de cierta utilidad práctica»", 960, 150, alinea="centro", pie="A. W. QUIROZ, PREFACIO, P. 31", ancho=1400, hasta=VUELVE - 0.15)]}
s07_main["riel"] = riel(1995, en=W(s, 0, "cinco") + 0.2, marcas=[(1995, "1995", W(s, 0, "cinco") + 0.2, None)])
# 5:14–5:30 (Gerson, 2026-12-12: «quitar el fondo de biblioteca; madera y timeline»): la mesa de madera de las otras escenas y el
# riel arriba, que lleva de 1995 a 2000
g7b = [mesa(),
       libro("homenaje", 700, 600, 360, 0.2, ["¿ES FACTIBLE", "SU ESTUDIO?"], "ENSAYO · 2000",
           etiqueta=eti(["ENSAYO · 2000", "HOMENAJE A FÉLIX DENEGRI LUNA"], W(s, 2, "homenaje") - ens)),
       img(H + "obj-vhs.png", 1350, 640, 460, cai - ens, entra="cae", etiqueta=eti(["CAE EL RÉGIMEN · NOV. DE 2000", "ABUNDANTES PRUEBAS"], cai - ens + 0.4))]
s07_b = {"capas": g7b, "sfx": [{"en": cai - ens + 0.35, "nombre": "golpe", "volumen": 0.25}],
         "rotulos": []}
s07_b["capas"].append(txt(["ALBERTO FUJIMORI, PRESIDENTE", "VLADIMIRO MONTESINOS, ASESOR"], 1350, 330, 760, W(s, 3, "fujimori") - ens, 28, "papel", "mono", respaldo=True, sale=cta - ens - 0.1))
# el tramo empieza en ens − 0,3: «dos mil» cae a los 0,3 s; el cursor sigue donde lo dejó la escena anterior (1995)
s07_b["riel"] = riel(1995, mueve=[(0.3, 1.2, 2000)], marcas=[(1995, "1995", -1, None), (2000, "2000", 1.0, None)])
# el prefacio, sobre la mesa: el libro solo, al centro, bajo la cita (esquema A). Segundos contados desde PREF
g7p = [mesa(),
       libro("historia", 960, 640, 330, W(s, 13, "prefacio") - PREF, ["HISTORIA DE LA", "CORRUPCIÓN", "EN EL PERÚ"], "PREFACIO", entra="der",
             etiqueta=eti("NO ESPORÁDICA: SISTÉMICA", W(s, 13, "sistémica") + 0.1 - PREF))]
s07_pref = {"capas": g7p, "sfx": [{"en": W(s, 13, "prefacio") - PREF + 0.3, "nombre": "carpeta", "volumen": 0.3},
                                  {"en": W(s, 13, "sistémica") - PREF + 0.1, "nombre": "golpe", "volumen": 0.25}], "rotulos": []}

# ───────── s08 · la serie: la pregunta, los tramos por botín, los denunciantes, las cinco preguntas ─────────
s = "s08"
# las cinco preguntas («En cada video responderemos cinco preguntas…», «Y si hubo castigo.») las quitó Gerson el 2026-12-08: se
# cortaron de la toma (36,40–45,05 s) y de la imagen; las frases de después corren dos lugares
tra, bot, cif, den, cue = W(s, 2, "tramos"), W(s, 2, "botín"), W(s, 4, "cifra"), W(s, 5, "denunció"), W(s, 7, "marcos")
TR = [("obj-barras-plata.png", H, ["PLATA Y MERCURIO", "I · 1750–1820"], W(s, 3, "plata"), 0.747),
      ("obj-10-bono-deuda-externa.png", G3, ["PRÉSTAMOS DE LONDRES", "II · 1821–1849"], W(s, 3, "préstamos"), 0.667),
      ("obj-02-saco-guano-cerrado.png", G3, ["GUANO", "III · 1840–1859"], W(s, 3, "guano"), 1.0),
      ("obj-riel.png", H, ["FERROCARRILES", "IV · 1860–1879"], W(s, 3, "ferrocarriles"), 0.566),
      ("obj-vhs.png", H, ["ESTADO CAPTURADO", "X · 1990–2000"], W(s, 3, "dos mil"), 0.747)]
g8 = [mesa(),
      txt(["¿Por qué el Perú nunca", "logró controlarla?"], 960, 170, 1500, W(s, 0, "por qué"), 52, "papel", "libro", sale=den - 0.4),
      {"tipo": "regla", "x": 960, "y": 330, "w": 1600, "h": 110, "anios": [1750, 2000], "en": W(s, 1, "orden"), "dura": 2.0, "sale": den - 0.4,
       "marcas": [{"anio": a_, "en": en_, "arriba": False} for a_, en_ in [(1750, W(s, 1, "mil setecientos")), (1821, W(s, 3, "préstamos")), (1840, W(s, 3, "guano")),
                                                                         (1860, W(s, 3, "ferrocarriles")), (2000, W(s, 3, "dos mil"))]]}]
# auditoría del Prólogo (2026-12-08, arbitraje cambio 2): las cinco placas a una misma altura (tope en y 740) y a paso parejo de
# separación (ninguna se pisa: antes se escalonaban a cinco alturas); «+ SU CIFRA» debajo de su placa, sin
# tocarla; los hilos salen del borde del objeto y terminan 14 px bajo los años, sin cruzarlos. La imagen se ancla por su
# centro (y 600, ancho 230): el margen de cada etiqueta compensa el alto de cada objeto (alto/ancho del archivo).
ROJO_CLARO = "#f3a08c"  # el rojo de la paleta aclarado para pasar contraste sobre la madera (C1); solo para «+ SU CIFRA»
ETI_TOPE, OBJ_Y, OBJ_W = 740, 600, 230
# anchos de las cinco placas con la línea 1 a 20 px (medidos en un still de 1080p; la X, como las otras: botín y tramo con
# sus años, de mapa-serie.md): se reparten de 96 a 1824 con el mismo
# espacio entre placas, y cada objeto va sobre el centro de su placa. A 22 px no caben (suman 1670 de 1728 px).
ANCHO_ETI = [325, 400, 298, 284, 330]
hueco = (1728 - sum(ANCHO_ETI)) / 4
CX = [round(96 + sum(ANCHO_ETI[:k]) + k * hueco + ANCHO_ETI[k] / 2) for k in range(5)]
for k, (src, base, nom, en, prop) in enumerate(TR):
    x = CX[k]
    medio = OBJ_W * prop / 2
    g8.append(img(base + src, x, OBJ_Y, OBJ_W, en, entra="cae", dura=0.4, sale=den - 0.4, piso=True,
                  etiqueta=eti(nom, en + 0.25, size=20, margen=round(ETI_TOPE - (OBJ_Y + medio)))))
    g8.append({"tipo": "flecha", "puntos": [[x, round(OBJ_Y - medio - 10)], [160 + (( [1750, 1821, 1840, 1860, 2000][k] - 1750) / 250) * 1600, 392]], "en": en + 0.2, "dura": 0.5,
               "color": "papel", "grosor": 2, "punteada": True, "punta": False, "opacidad": 0.55, "sale": den - 0.4})
    g8.append(txt("+ SU CIFRA", x, 870, 300, W(s, 4, "cada") + 0.4 + 0.2 * k, 24, ROJO_CLARO, "mono", sale=den - 0.4))
g8.append(txt("EL BOTÍN: LO QUE SE REPARTÍA EN CADA ÉPOCA", 960, 940, 1400, bot, 28, "ocre", "imprenta", sale=W(s, 4, "cada") - 0.6))
# Gerson (2026-12-12): «adelantar el cartel del 7:00 al 6:55, precedido por un cartel "Quiroz calcula cuánto se robaron"». Va donde
# estaba el del botín, al empezar «Cada tramo trae la cifra…»; «+ SU CIFRA» entra enseguida (antes, con «cifra», 0,6 s después)
CADA = W(s, 4, "cada")
g8.append(txt("QUIROZ CALCULA CUÁNTO SE ROBARON", 960, 940, 1400, CADA - 0.3, 30, "papel", "imprenta", respaldo=True, sale=den - 0.4))
for k in range(5):
    g8.append(medallon([H3 + "medallon-silueta-coronel.png", H3 + "medallon-silueta-anciano.png", QUIROZ, H3 + "medallon-silueta-mariscal.png", H + "medallon-silueta-marino.png"][k],
                       400 + k * 280, 380, 170, den + 0.2 * k, sale=cue - 0.4))
g8.append(txt("EN CADA CAPÍTULO, ALGUIEN QUE DENUNCIÓ", 960, 580, 1500, den + 0.4, 40, "papel", "imprenta", sale=cue - 0.4))
# Cueto (arbitraje cambio 18): libro y retrato a la misma altura, sobre los tercios (640 y 1280); la cita, debajo de la etiqueta
# del libro, de un ancho que la deja en una línea y termina antes de 984
g8 += [libro("historia", 640, 500, 260, cue, ["HISTORIA DE LA", "CORRUPCIÓN", "EN EL PERÚ"], "PRÓLOGO DE M. CUETO",
           etiqueta=eti(["MARCOS CUETO", "RÍO DE JANEIRO · FEBRERO DE 2013"], cue + 0.4)),
       medallon(QUIROZ_B, 1280, 500, 260, cue + 0.6, apaga=[{"en": cue + 0.6, "nivel": 0.55, "dura": 0.01}])]
# 6:28 → 6:55 (Gerson: «transicionar como fotografía en el timeline… movimiento de cámara 3D hacia la madera con el timeline»).
# El último cuadro de la cuenta (s07) es una foto con su borde que yace en la mesa: s08 arranca con la cámara tan cerca que la
# foto llena el cuadro (el corte no se ve) y se aleja girando sobre su eje hasta la mesa, donde la foto queda a la derecha;
# con «en orden» se achica y se prende junto al año 2000 de la regla. Sale antes de que caigan los objetos.
FOTO_X, FOTO_Y, FOTO_W = 1500, 640, 480
g8.insert(1, img(V14 + "foto-cuenta.png", FOTO_X, FOTO_Y, FOTO_W, 0, entra="corte", sale=tra + 2.0,
                 mueve=[{"en": 0.3, "dura": 2.2, "rot": -5, "peso": "natural"}, {"en": W(s, 1, "orden") + 1.4, "dura": 1.4, "x": 1640, "y": 560, "escala": 0.62, "peso": "pesado"}]))
s08 = {"capas": g8, "giro": GIRO, "inicio": {"x": FOTO_X, "y": FOTO_Y, "escala": round(1920 / (FOTO_W * 1920 / 2016), 3)},
       "camara": [dict(cam(0.25, 0, 2.3, 960, 540, 1.0, "solemne"), log=True)],
       "sfx": [{"en": en + 0.3, "nombre": n_, "volumen": 0.2} for (_, _, _, en, _), n_ in zip(TR, ["metal", "carpeta", "saco", "metal", "carpeta"])],
       "rotulos": [rot(W(s, 8, "escribió"), "cita", "«Únicamente nos queda leer y estudiar sus publicaciones»", 960, 836, alinea="centro", pie="M. CUETO, PRÓLOGO, P. 29", ancho=1100)]}
# 7:08 (Gerson: «buena transición en el timeline hacia 2013»): el riel entra con Cueto en 2000 y recorre hasta 2013 con «prólogo»
s08["riel"] = riel(2000, en=cue - 0.2, mueve=[(W(s, 7, "prólogo") - 0.3, 1.6, 2013)], marcas=[(2000, "2000", cue - 0.2, None), (2013, "PRÓLOGO · 2013", W(s, 7, "prólogo") + 1.2, None)])
riel_comprueba(s, s08["riel"])

# ───────── s09 · Huancavelica, 1758: la mina, el mercurio, Ulloa ─────────
s = "s09"
ul = W(s, 2, "antonio")
# auditoría del Prólogo (2026-12-08, arbitraje cambio 3): con la cámara a ×1,2 sobre x 1060, la etiqueta del mercurio salía por la
# izquierda (x≈40) y la de la plata quedaba debajo de la de Ulloa («…LA PLAT»). El mercurio y la plata se corren a la derecha y la
# plata lleva su etiqueta a su lado, a la altura de las barras, lejos de la de Ulloa.
# v14 (Gerson, 2026-12-12: «foto de Huancavelica real, la más antigua posible, con nuestro formato»): el grabado de 1854 de
# Herndon y Gibbon (dominio público), en sepia del canal y con borde de papel, sobre la madera, como la foto de s08. El mercurio,
# la plata y Ulloa caen a su derecha; la luz baja con «perdió», como antes.
# Alineación (Gerson, 2026-12-12: «analizarla con el skill de alineación»). Esquema C, cámara quieta: antes la cámara empujaba ×1,1
# durante 16 s mientras caían el mercurio y la plata (dos movimientos a la vez, §4) y arrastraba el grabado y los objetos lejos de los
# carteles fijos. Ahora: columna del tercio izquierdo (eje x 640) con el cartel HUANCAVELICA, el grabado y su pie, centrados en el mismo
# eje; columna del tercio derecho (eje x 1280) con Ulloa arriba (y 360) y la fila de la mesa abajo (y 720): el mercurio y la plata, cada
# uno con su etiqueta debajo, que nunca están a la vez (la del mercurio sale cuando cae la plata).
g9 = [fondo(G3 + "fondo-mesa-expediente.png", apaga=[{"en": 0, "nivel": 0.55, "dura": 0.01}, {"en": W(s, 4, "perdió"), "nivel": 0.35, "dura": 1.0}]),
      img(V14 + "grabado-huancavelica-1854.png", 640, 540, 520, 0.0, entra="aparece", dura=0.8,
          etiqueta=eti(["MATRIZ DE SAN ANTONIO · HUANCAVELICA", "GRABADO DE HERNDON Y GIBBON, 1854"], 1.2, "abajo", hasta=W(s, 1, "mercurio") - 0.3, size=20)),
      img(H + "obj-mercurio.png", 1270, 705, 300, W(s, 1, "mercurio"), entra="cae", piso=True, z=0.1, etiqueta=eti(["MERCURIO", "LA ÚNICA MINA IMPORTANTE DE AMÉRICA"], W(s, 1, "mercurio") + 0.3, "abajo", hasta=W(s, 1, "plata") + 0.1)),
      img(H + "obj-barras-plata.png", 1440, 760, 260, W(s, 1, "plata"), entra="cae", piso=True, z=0.15, etiqueta=eti("SIRVE PARA REFINAR LA PLATA", W(s, 1, "plata") + 0.2, "abajo")),
      medallon(H + "medallon-silueta-marino.png", 1280, 330, 240, ul, etiqueta=eti(["ANTONIO DE ULLOA", "MARINO · GOBERNADOR, 1758–1764"], ul + 0.3))]
s09 = {"capas": g9, "sfx": [{"en": W(s, 1, "mercurio") + 0.35, "nombre": "gota", "volumen": 0.35}, {"en": W(s, 1, "plata") + 0.35, "nombre": "metal", "volumen": 0.25}], "camara": [],
       "rotulos": [rot(W(s, 0, "huancavelica"), "ficha", "HUANCAVELICA · 1758", 110, 110, hasta=ul - 0.3)]}

# ───────── s10 · el Virreinato que se parte, hasta quedar en puntitos; y el próximo episodio ─────────
# Gerson (2026-12-12): «mapa del Virreinato del Perú en Sudamérica fraccionándose por los territorios perdidos con vecinos, hasta
# quedar en puntitos desunidos. Mantener carteles finales y ajustar color con teoria-del-color». Aprobó las dos etapas con la
# fecha de cada pérdida. Las piezas salen de diseno/mapa_virreinato.py (esquema aproximado, fronteras de hoy; fuentes.md).
# Cada pérdida: su versión roja entra sobre la ocre, las dos se alejan del Perú y quedan apagadas (fragmentos, no borradas).
# El tarjetón del próximo episodio (los carteles finales del Cierre) queda a la izquierda desde la voz; el mapa, a la derecha.
MAPA = "imagenes/mapa/"
MJ = json.loads((AQUI.parent.parent / "public" / "videos" / "001-el-hombre" / "imagenes" / "mapa" / "mapa.json").read_text(encoding="utf-8"))
PC = MJ["centros"]["peru"]


def capa_mapa(src, en=0.2, **kw):
    return img(MAPA + src, 960, 540, 1920, en, sombra=False, entra=kw.pop("entra", "aparece"), dura=kw.pop("dura", 1.0), **kw)


# (pieza, segundo, año, nombre, distancia de deriva)
PERDIDAS = [("nueva-granada", 1.8, 1739, ["1739 · NUEVA GRANADA", "NUEVO VIRREINATO"], 80),
            ("rio-de-la-plata", 3.4, 1776, ["1776 · RÍO DE LA PLATA", "NUEVO VIRREINATO"], 80),
            ("chile", 5.0, 1798, ["1798 · CHILE", "SE SEPARA DEL VIRREINATO"], 70),
            ("tarapaca", 7.6, 1883, ["1883 · TARAPACÁ, A CHILE", "TRATADO DE ANCÓN"], 50),
            ("brasil-1909", 9.0, 1909, ["1909 · TRATADO CON BRASIL", "EL PURÚS Y EL YURÚA"], 45),
            ("colombia-1922", 10.4, 1922, ["1922 · TRATADO CON COLOMBIA", "ENTRE EL PUTUMAYO Y EL CAQUETÁ"], 45),
            ("arica", 11.8, 1929, ["1929 · ARICA, A CHILE", "TRATADO DE LIMA"], 45)]
FIN_P = 13.4  # el Perú de hoy se rompe por departamentos
# Desaparecer (Gerson, 2026-12-12): del segundo 13 al 17, lo perdido se desvanece hasta 0 (ya estaba apagado al 30 %); Brasil y
# las Guayanas, que nunca fueron del Virreinato, se suman al desvanecerse desde el 14, cuando el Perú ya empezó a agrietarse, y
# también se van para el 17 («para que no se sienta tan solitario cuando empiezan a desaparecer los departamentos»). Del 16 al 18, los pedazos del Perú que se separan se desvanecen también, primero los del borde: queda
# el tarjetón del próximo episodio.
APAGA_PERDIDO, APAGA_VECINOS, APAGA_PERU = 13.0, 14.0, 16.0
g10 = [capa_mapa("vecinos.svg", 0.1, apaga=[{"en": 0, "nivel": 1, "dura": 0.01}], sale=APAGA_VECINOS, sale_dura=3.0)]
lab = []
for k, (pz, en_, ano, nom, d) in enumerate(PERDIDAS):
    cx, cy = MJ["centros"][pz]
    vx, vy = cx - PC[0], cy - PC[1]
    n = math.hypot(vx, vy) or 1
    dx, dy = round(960 + vx / n * d), round(540 + vy / n * d)
    # Los principios de la animación (Gerson, 2026-12-12). La anticipación es la grieta que se anuncia: desde que empieza la
    # escena, cada pieza que se va a perder ya se aleja despacio (el 12 % del camino, mínimo 8 px) y la grieta se ve antes de que
    # se separe; nada se rompe de golpe. Sin contramovimiento ni rebote hacia el Perú (Gerson: «parece que el terreno entra otra
    # vez»). El viaje, largo (2,4 s) y `solemne`, empalma con la grieta sin pausa y llega sin frenar en seco.
    ux, uy = vx / n, vy / n
    c_ = max(0.12, 8 / d)
    p1 = round(960 + ux * d * c_), round(540 + uy * d * c_)
    sale_ = round(en_ + 0.45, 2)
    se_va = [{"en": 0.3, "dura": round(sale_ - 0.3, 2), "x": p1[0], "y": p1[1], "peso": "natural"},
             {"en": sale_, "dura": 2.4, "x": dx, "y": dy, "peso": "solemne"}]
    g10.append(capa_mapa(pz + ".svg", mueve=se_va, apaga=[{"en": round(en_ + 2.0, 2), "nivel": 0.3, "dura": 1.4}], sale=APAGA_PERDIDO, sale_dura=4.0))
    g10.append(capa_mapa(pz + "-roja.svg", round(en_, 2), dura=0.5, mueve=se_va, apaga=[{"en": round(en_ + 2.0, 2), "nivel": 0.3, "dura": 1.4}], sale=APAGA_PERDIDO, sale_dura=4.0))
    sig_ = PERDIDAS[k + 1][1] if k + 1 < len(PERDIDAS) else FIN_P
    # una etiqueta a la vez (sale cuando entra la siguiente), a la altura de su pieza
    lab.append(txt(nom, 1640, min(max(cy, 190), 960), 560, round(en_ + 0.2, 2), 24, "papel", "mono", respaldo=True, sale=round(sig_ + 0.1, 2)))
# El Perú de hoy también se rompe, por sus 24 departamentos (Gerson, 2026-12-12: «no me gustaría que se desintegre por puntos; se
# tiene que seguir rompiendo, en cada departamento»). Mismo lenguaje que las pérdidas: primero se dibujan las grietas (los
# departamentos entran sobre el Perú entero, del mismo ocre, y solo se nota su borde de papel) recién cuando se fue Arica; durante
# unos 2,5 s se abren despacio, todas a la vez (la anticipación), y luego cada departamento se aparta del centro por su cuenta, primero los del borde, con su retraso y su distancia
# (más lejos cuanto más afuera), `solemne`, sin volver atrás.
DEPS = MJ["departamentos"]
GRIETA = PERDIDAS[-1][1] + 0.6   # las grietas: recién cuando Arica ya se fue (Gerson: «después de que se pierde Arica y Chile»)
ROMPE = GRIETA + 2.6      # tras unos 2,5 s de separarse despacio, empiezan a irse
g10.append(capa_mapa("peru.svg", sale=GRIETA + 1.0))
mx, my = (sum(d_["centro"][0] for d_ in DEPS) / len(DEPS), sum(d_["centro"][1] for d_ in DEPS) / len(DEPS))
rnd = random.Random(1758)
orden = sorted(range(len(DEPS)), key=lambda i: -math.hypot(DEPS[i]["centro"][0] - mx, DEPS[i]["centro"][1] - my))
for r_, i in enumerate(orden):
    cx_, cy_ = DEPS[i]["centro"]
    vx_, vy_ = cx_ - mx, cy_ - my
    dist = math.hypot(vx_, vy_) or 1
    ux_, uy_ = vx_ / dist, vy_ / dist
    viaje = 26 + 0.45 * dist + rnd.uniform(0, 14)
    grieta = 6 + 0.07 * dist
    parte = round(ROMPE + 0.06 * r_ + rnd.uniform(0, 0.1), 2)
    mv_ = [{"en": round(GRIETA + 0.2, 2), "dura": round(parte - GRIETA - 0.2, 2), "x": round(960 + ux_ * grieta), "y": round(540 + uy_ * grieta), "peso": "natural"},
           {"en": parte, "dura": 1.9, "x": round(960 + ux_ * viaje), "y": round(540 + uy_ * viaje), "peso": "solemne"}]
    sale_ = dict(sale=round(APAGA_PERU + 0.3 + 0.025 * r_, 2), sale_dura=1.5)
    g10.append(capa_mapa(DEPS[i]["src"], round(GRIETA, 2), dura=1.0, mueve=mv_, **sale_))
    # desde el 16 (Gerson): el Perú también enrojece, como las pérdidas de antes, mientras se aparta y se desvanece
    g10.append(capa_mapa(DEPS[i]["src"].replace(".svg", "-roja.svg"), round(APAGA_PERU, 2), dura=0.6, mueve=mv_, **sale_))
g10 += lab
g10 += [txt("EL VIRREINATO DEL PERÚ", 1640, 190, 560, 0.5, 24, "papel", "mono", respaldo=True, sale=1.9),
        txt(["LA REPÚBLICA", "DESDE 1821"], 1640, 190, 560, 6.4, 24, "papel", "mono", respaldo=True, sale=7.8)]
# el tarjetón del próximo episodio (los carteles finales, como en el Cierre): a la izquierda, centrado en el tercio
VZ = 2.5
# Gerson (2026-12-17): el próximo es el Ep. 1, «El Perú en venta» (1560–1749), ya no Huancavelica («La plata y el mercurio»).
# El título grande es el tema; abajo, el número del episodio y sus años, como antes el lugar y el año.
g10 += [txt("PRÓXIMO", 560, 380, 500, VZ, 26, "ocre", "mono"),
        {"tipo": "caja", "x": 560, "y": 412, "w": 170, "h": 2, "color": "ocre", "en": VZ + 0.1, "entra": "izq", "dura": 0.5},
        txt(["El Perú", "en venta"], 560, 540, 760, VZ + 0.2, 96, "papel", "titulo"),
        txt("Ep. 1 · 1560–1749", 560, 690, 700, VZ + 0.4, 38, "papel", "libro")]
s10 = {"capas": g10, "camara": [], "fondo": "#1c1b19"}
# s10 sin riel (Gerson, 2026-12-12): el riel es para la explicación, no para el cierre; cada pérdida lleva su año en su cartel.

# ───────── rótulos tipeados → riel y carteles (Gerson, 2026-12-12: «todo el video: usar el timeline y carteles en vez del
# texto inferior tipeado a la izquierda», con alineacion-visual) ─────────
# La ficha y la tira de la gramática de la serie (§1.3) salían abajo a la izquierda, lejos de lo que nombran. En el Prólogo, por
# pedido de Gerson, el año va al riel de arriba y el resto a un cartel en la rejilla de tercios, cerca de lo que nombra. Las citas
# y los pies (con su página) se quedan como estaban.
s03["riel"] = riel(1956, mueve=[(0.3, 1.8, 1974)], marcas=[(1974, "1974", 1.4, None)])
s06_main["riel"] = riel(1980, en=0.3, sale=VIAJE0 + 0.3, marcas=[(1980, "1980", 0.3, None)])
s09["riel"] = riel(2013, en=0.2, mueve=[(W("s09", 0, "mil") - 0.2, 2.2, 1758)], marcas=[(1758, "1758", W("s09", 0, "mil") + 2.0, None)])
for s_, r_ in (("s03", s03), ("s06", s06_main), ("s09", s09)):
    riel_comprueba(s_, r_["riel"])
# texto del cartel (sin el año, que ya está en el riel) y su lugar: (x, y, ancho)
CARTEL = {
    "QUIROZ, APÉNDICE, PP. 548–554": (None, 1280, 984, 700),
    "NUEVA YORK · 2012": ("NUEVA YORK", 640, 170, 500),
    "PRUEBAS DE IMPRENTA": (None, 640, 170, 760),
    "AGRADECIMIENTOS:": (None, 640, 170, 760),
    "EL NACIMIENTO DE SU HIJO": (None, 640, 170, 760),
    "LIMA · 1956": ("LIMA", 1280, 190, 400),
    "LA DISCIPLINA DE LA PISCINA, A LOS ARCHIVOS": (None, 960, 984, 1200),
    "PUCP · INGRESO 1974": (["PUCP · INGRESO", "ENTRE LOS PRIMEROS PUESTOS"], 640, 190, 700),
    "GOBIERNO MILITAR · 1968–1980": (None, 1280, 170, 700),
    "JUAN VELASCO ALVARADO · PRESIDENTE DE FACTO": (None, 640, 190, 1000),
    "FRANKLIN PEASE": (None, 640, 984, 640),
    "FERNAND BRAUDEL": (None, 1280, 984, 700),
    "QUIROZ: MIRAR LO QUE PERSISTE": (None, 960, 984, 900),
    "COMIENZOS DE LOS AÑOS OCHENTA": ("COMIENZOS DE LOS OCHENTA", 640, 170, 700),
    "HISTORIA CUANTITATIVA": (None, 1280, 190, 700),
    "HUANCAVELICA · 1758": ("HUANCAVELICA", 640, 190, 520),  # el ancho del grabado: bordes iguales
}


def a_carteles(props):
    quedan = []
    for r in props.get("rotulos", []):
        if r["forma"] not in ("ficha", "tira"):
            quedan.append(r)
            continue
        clave = r["texto"] if isinstance(r["texto"], str) else r["texto"][0]
        texto, x, y, w = CARTEL[clave.replace("\u00a0", " ")]
        props["capas"].append(txt(texto or r["texto"], x, y, w, r["en"], 28, "papel", "mono", respaldo=True, fija=True, **({"sale": r["hasta"]} if "hasta" in r else {})))
    props["rotulos"] = quedan


for p_ in (s00, s01, s02, s03, s04, s05, s06_main, s06_reg, s06_fin, s07_main, s07_b, s07_pref, s08, s09):
    a_carteles(p_)

AJ_G3 = {"brillo": 1.0, "contraste": 0.97, "saturacion": 0.86, "tono": -4, "sepia": 0.14}
for p_ in (s00, s01, s02, s03, s04, s05, s06_main, s06_reg, s06_fin, s07_main, s07_b, s07_pref, s08, s09):
    ajustar_fuentes(p_["capas"], G3, AJ_G3)

# ───────── armado: se reemplaza la imagen de cada escena, se conserva lo demás ─────────
# la base es siempre el escenas.json de la versión P2 (guardado una vez): así el script se puede correr de nuevo
P2 = AQUI / "diseno" / "escenas-P2.json"
if not P2.exists():
    P2.write_text((AQUI / "escenas.json").read_text(encoding="utf-8"), encoding="utf-8")
viejo = json.loads(P2.read_text(encoding="utf-8"))
esc = {e["id"]: e for e in viejo["escenas"]}
# el silencio de la muerte se acortó 4,84 s en la voz de s01 (Gerson, 29 nov. 2026): los beats de después se corren igual
QUITA_S01, DESDE_S01 = 4.84, 26.14
esc["s01"]["beats"] = {k: (round(v - QUITA_S01, 2) if v > DESDE_S01 else v) for k, v in esc["s01"]["beats"].items()}
esc["s01"]["beats"]["linea"] = round(esc["s01"]["beats"]["fecha"] + 1.5, 2)  # el silencio queda en 1,5 s, el mínimo del canal
for e in viejo["escenas"]:
    if e["id"] in V.T:
        e["duracion_s"] = V.dur(e["id"])
# P7: el respiro después de Braudel pasa de 2,3 a 3,0 s. Cierra el párrafo con el agua moviéndose sola (§8, «respiro»:
# la imagen terminada a la vista) y deja el Prólogo en 8:00,7, con margen sobre el umbral de anuncios intermedios
# (antes medía 14 400 cuadros justos: 8:00,0). La música de s04 se rehace con `musica_construir.py s04`.
esc["s04"]["cola_s"] = 3.0
# los beats de la pizarra vieja de s08 (pz_*) no los usa la Mesa y, sin las cinco preguntas, caían fuera de la escena
esc["s08"]["beats"] = {k: v for k, v in esc["s08"]["beats"].items() if not k.startswith("pz_")}
NUEVO = {"s00": s00, "s01": s01, "s02": s02, "s03": s03, "s04": s04, "s05": s05, "s08": s08, "s09": s09, "s10": s10}
for sid, props in NUEVO.items():
    e = esc[sid]
    props.setdefault("fondo", "#1c1b19")
    e["componente"], e["props"] = "Mesa", props
    e.pop("tramos", None)
    e["beats_ajustados"] = True

# s10: el mapa que se parte en vez de las pruebas de imprenta que se cierran (Gerson, 2026-12-12); el tarjetón se conserva
e = esc["s10"]
e["intencion"] = ("el Virreinato del Perú se parte en dos etapas (las reformas borbónicas y las pérdidas de la república), cada pérdida "
                  "con su año en el riel, hasta quedar en puntitos desunidos; a la izquierda, el próximo episodio · Esquema C")
e["camara"] = []
# s06: Mesa → regresión (el tramo de datos que ya existía) → Mesa
e = esc["s06"]
reg_beats = {k: v for k, v in e["beats"].items() if k in ("regresion", "caen", "recta", "pendiente")}
reg_beats.update({"mapa": reg, "puntos": reg, "discursos": reg, "estante": 59.5, "balanza": 59.5, "temas": 59.5, "brujula": 59.5, "izquierda": 59.5, "giro": 59.5})
reg_props = dict(e["props"])
reg_props.pop("rotulos", None)
e["componente"], e["props"] = "Mesa", dict(s06_main, fondo="#1c1b19")
e["tramos"] = [{"desde_s": reg, "componente": "Mesa", "beats": {}, "props": dict(s06_reg, fondo="#1c1b19"), "nota": "la regresión, dibujada en tinta sobre la mesa"},
               {"desde_s": max_en - 0.2, "componente": "Mesa", "beats": {}, "props": dict(s06_fin, fondo="#1c1b19"), "nota": "la máxima autoridad; de trotskista a liberal; contar y contrastar"}]

# s07: Mesa → Mesa (ensayo y caída) → LaCuenta (el gráfico de niveles que ya existía)
e = esc["s07"]
cuenta = [t for t in e.get("tramos", []) if t["componente"] == "LaCuenta"][0]
e["componente"], e["props"] = "Mesa", dict(s07_main, fondo="#1c1b19")
cuenta = dict(cuenta, desde_s=cta, beats=CUENTA_BEATS)
e["tramos"] = [{"desde_s": ens - 0.3, "componente": "Mesa", "beats": {}, "props": dict(s07_b, fondo="#1c1b19"), "nota": "el ensayo de 2000 y la caída del régimen"}, cuenta,
               {"desde_s": PREF, "componente": "Mesa", "beats": {}, "props": dict(s07_pref, fondo="#1c1b19"), "nota": "el prefacio, después de la cuenta (Gerson, 2026-12-13)"},
               dict(cuenta, desde_s=VUELVE, retoma=True, nota="vuelve la cuenta ya dibujada: «Entonces»")]
# el silencio deliberado tras «Ninguna de corrupción baja» (frase 6 de la toma reordenada)
e["beats"] = {"sil_desde": round(V.FIN("s07", 6) + 0.15, 2), "sil_hasta": round(W("s07", 7) - 0.1, 2)}

viejo["excepciones"] = [x for x in viejo.get("excepciones", []) if not (x["regla"] == "texto-repite-voz" and x.get("escenas") == ["s08"])]
viejo["excepciones"] += [
    {"regla": "texto-repite-voz", "escenas": ["s03"], "motivo": "las dos preguntas de 1974 se escriben mientras se dicen: son la pregunta que la serie responde"},
    {"regla": "texto-repite-voz", "escenas": ["s08"], "motivo": "la pregunta de la serie se escribe mientras se dice: es la frase que la gente anota (Gerson, 29 de noviembre de 2026; las cinco preguntas se quitaron el 2026-12-08)"},
    {"regla": "ducking", "escenas": ["s10"], "motivo": "el tema del canal es protagonista del cierre: bajo las tres frases finales baja 8 dB, para que la quena se oiga en cuanto calla la voz (auditoría del Prólogo, 2026-12-08)"},
    {"regla": "paleta", "escenas": ["s00", "s01", "s02", "s03", "s04", "s05", "s06", "s07", "s08", "s09"], "motivo": "ilustraciones de Higgsfield y de la galería del Ep. 3, con un mismo grado de color (Mesa)"},
]
for e in esc.values():
    if e["id"] in NUEVO or e["id"] in ("s06", "s07"):
        for r in e["props"].get("rotulos", []) + [r for t in e.get("tramos", []) if t["componente"] == "Mesa" for r in t["props"].get("rotulos", [])]:
            r["caja"] = True
# audio limpio (Gerson, 29 nov. 2026: «estática en todo el video; a veces se corta de golpe»): fuera los ambientes sintetizados
# «cuarto» y «ciudad» (el siseo), música continua en cada escena (musica_construir.py) y sin el silencio de la muerte
for e in esc.values():
    a_ = e.setdefault("audio", {})
    if e["id"] != "s10":
        nivel = (a_.get("musica") or {}).get("nivel", 0.34)
        a_["musica"] = {"archivo": f"{e['id']}-p6.mp3", "nivel": nivel}
        a_.setdefault("duck_db", -15)
    # todos los ambientes de la biblioteca son sintetizados (ruido filtrado): suenan a estática; fuera hasta tener grabaciones reales
    a_["ambientes"] = []
    if not a_["ambientes"]:
        a_.pop("ambientes")
esc["s01"]["audio"].pop("silencio", None)
# auditoría del Prólogo (2026-12-08, arbitraje cambios 5–7):
# - la música bajo la voz va a 20–24 dB (Mu3, Gerson 5-dic): medida en las pausas quedaba a 25–29 dB en s04–s09. Valores de
#   partida del árbitro; se re-miden después del render (con el tope de +5 dB de MezclaEscena, las colas ya no suben de más);
# - en las pausas la música sube como máximo 5 dB (Mu2, en MezclaEscena); solo son libres la cola de s05 (el acorde después de
#   la pregunta que no se dice, Mu4) y el tema del cierre;
# - s10: el tema llega a su acorde final (cae a los 15,0 s del archivo): la cola pasa de 6,5 a 12,5 s y la música se funde en
#   `fin_musica`; la quena se oye al callar la voz (duck de −12 a −8 dB).
# s04–s09: 22 dB bajo la voz, calculado (no a ojo) con la sonoridad integrada de cada pista p6 y de su voz (ebur128):
# nivel = 10^((voz − 22 − pista + 20)/20) con duck −20. Se aplica después del paso de duck de abajo, que no los toca.
NIVEL_22DB = {"s04": 0.966, "s05": 1.047, "s06": 1.175, "s07": 1.084, "s08": 0.822, "s09": 0.881}
# duck_db al rango del canal (−20 dB, Mu3; el validador lo exige) sin cambiar lo que se oye bajo la voz: el nivel sube lo mismo
# que baja el duck (nivel·10^((duck+20)/20)). Con el tope de +5 dB, la pausa queda donde la dejaba el árbitro. La cola de s05
# no se declara libre: con el duck nuevo, su nivel entero quedaría ~20 dB sobre el de la voz; el acorde suena con el tope.
for e_ in esc.values():
    if e_["id"] == "s10":
        continue
    a_ = e_["audio"]
    d_ = a_.get("duck_db", -14)
    a_["musica"]["nivel"] = round(a_["musica"]["nivel"] * 10 ** ((d_ + 20) / 20), 3)
    a_["duck_db"] = -20
for sid, n_ in NIVEL_22DB.items():
    esc[sid]["audio"]["musica"]["nivel"] = n_
e10 = esc["s10"]
e10["cola_s"] = 12.5
e10["beats"]["fin_musica"] = round(e10.get("voz_retraso_s", 0) + e10["duracion_s"] + e10["cola_s"] - 0.6, 2)
e10["audio"]["duck_db"] = -8
e10["audio"]["musica"]["hasta_beat"] = "fin_musica"
e10["audio"]["respiros_libres"] = [{"desde_s": 0, "hasta_s": 999}]
e10["estado_musica"] = ("protagonista: el tema del canal entra con el negro (tras 0,5 s de silencio propio del archivo), se oye la "
                        "quena al callar la voz y llega a su acorde final sobre la tarjeta")
# arbitraje cambio 21: el estado de la música dice lo que suena (las pistas existen desde la P6; la excepción «estados-musica» ya
# no tiene motivo) — bajo · presente · protagonista
ESTADO_MUS = {
    "s00": "presente: el pulso frío de «tajadas» marca cada cifra → se apaga sobre el libro",
    "s01": "bajo: «nadador» (biblioteca del canal) desde la muerte hasta las pruebas de imprenta",
    "s02": "presente: el retrato en re menor; con la piscina, «nadador» sigue sin corte",
    "s03": "presente: «país nuevo», pareja y abierta, hasta que el afiche se despega y queda en suspenso",
    "s04": "presente: las tres capas entran de a una con las capas de Braudel; bajo en la palabra",
    "s05": "presente (tensión, «la deuda») → el acorde sin resolver queda solo después de la pregunta",
    "s06": "presente: «aprender a medir», calma medida para la regresión",
    "s07": "presente: vuelve el pulso frío del gancho (re frigio) para la cuenta; silencio deliberado de 2 s tras «Ninguna de corrupción baja»",
    "s08": "bajo: las capas de «tres velocidades» bajo la pizarra que acumula",
    "s09": "presente: el puente quieto en re menor; se corta en seco con «Y perdió»",
}
for sid, t_ in ESTADO_MUS.items():
    esc[sid]["estado_musica"] = t_
viejo["excepciones"] = [x for x in viejo["excepciones"] if x["regla"] != "estados-musica"]
viejo["excepciones"].append({"regla": "paleta", "escenas": ["s08"], "motivo": f"ROJO_CLARO {ROJO_CLARO} y el subrayado {ROJO_SUBRAYA} de s00: el rojo del corrector aclarado para pasar contraste sobre la madera oscura (auditoría de color, 2026-12-08)"})
viejo["excepciones"][-1]["escenas"] = ["s00", "s08"]
# arbitraje cambio 37: cada escena declara su esquema de composición (COMPOSICION_PANTALLA: A simetría, B escalones, C asimetría)
ESQUEMA = {"s00": "C", "s01": "A", "s02": "C", "s03": "A", "s04": "B", "s05": "C", "s06": "A/C", "s07": "C", "s08": "B", "s09": "C", "s10": "A"}
NOMBRE_ESQ = {"A": "simetría sobre 960", "B": "escalones", "C": "asimetría equilibrada", "A/C": "simetría en la regresión, asimetría en el viaje"}
for sid, k_ in ESQUEMA.items():
    i_ = esc[sid]["intencion"].split(" · Esquema ")[0]
    esc[sid]["intencion"] = f"{i_} · Esquema {k_} ({NOMBRE_ESQ[k_]})"
# los rótulos de fondo oscuro (ficha, tira, pie) van a un carril fijo abajo, a la izquierda o a la derecha; si dos coinciden en el
# tiempo, cada uno en su carril: así no tapan lo que ya está escrito arriba (auditoría de diseño y animación, 29 nov. 2026)
def a_carriles(rotulos, fin):
    ocupado = {"izq": [], "der": []}
    for r in sorted(rotulos, key=lambda r: r["en"]):
        if r["forma"] not in ("ficha", "tira", "pie"):
            continue
        hasta = r.get("hasta", fin)
        carril = r.pop("carril", None) or ("izq" if all(h <= r["en"] for (_, h) in ocupado["izq"]) else "der")
        ocupado[carril].append((r["en"], hasta))
        n = len(r["texto"]) if isinstance(r["texto"], list) else 1
        # anclado por abajo: el borde inferior de la caja en y 996 deja el texto dentro de 984 (zona de texto) sea cual sea el
        # número de renglones; antes `y = 1040 − 44·n` dejaba la caja en y 1040–1079 (auditoría del Prólogo, 2026-12-08)
        r["y"] = 996 - 44 * n
        r["abajo"] = 996
        r["x"], r["alinea"] = (110, "izquierda") if carril == "izq" else (1810, "derecha")
        r["caja"] = r["forma"] != "tira"
for e in esc.values():
    if e["componente"] == "Mesa":
        a_carriles(e["props"].get("rotulos", []), e["duracion_s"] + 5)
    for t_ in e.get("tramos", []):
        if t_["componente"] == "Mesa":
            a_carriles(t_["props"].get("rotulos", []), 999)
# s09 fuera (Gerson, 2026-12-17): «El libro empieza en Huancavelica, en 1758» engañaba. El cap. 1 abre con Ulloa (p. 59), pero el
# mismo capítulo vuelve a los corregidores «desde el establecimiento mismo de su cargo en la década de 1560» (p. 68), a la venta de
# cargos de 1633 (p. 70), a Guamán Poma hacia 1615 (p. 77) y al cuadro 1.1 desde 1584 (p. 124); y el Ep. 1 cubre 1560–1749. Se quita
# la escena entera (voz e imagen); su construcción de arriba queda como registro.
QUITADAS = {"s09"}
viejo["escenas"] = [esc[e["id"]] for e in viejo["escenas"] if e["id"] not in QUITADAS]
for x in viejo["excepciones"]:
    x["escenas"] = [i for i in x.get("escenas", []) if i not in QUITADAS]
viejo["excepciones"] = [x for x in viejo["excepciones"] if x["escenas"]]
(AQUI / "escenas.json").write_text(json.dumps(viejo, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("escenas.json del Prólogo:", sum(len(e["props"].get("capas", [])) + sum(len(t["props"].get("capas", [])) for t in e.get("tramos", [])) for e in viejo["escenas"]), "capas")
