"""Arma escenas.json del Ep. 1, La plata y el mercurio (animatic A1, 29 de noviembre de 2026), con la Mesa ilustrada.

    python3 historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py

Sigue `videos/LECCIONES_ANIMATIC.md` (lo aprendido en el Prólogo, P1 → P6): capas separadas de Higgsfield y nada de
máscaras; profundidad y acercamientos con motivo; etiquetas pegadas al objeto con jerarquía; rótulos en el carril de abajo;
citas arriba; contraste medido; regla de tiempo; libros con su portada; sin ambientes sintetizados; música continua.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent.parent / "scripts"))
from mesa_lib import (Voz, a_carriles, ajustar_fuentes, cam, celdas, eti, fondo, img, libro as _libro,  # noqa: E402
                      medallon, rot, tiza, txt, vivo)

V = Voz(AQUI)
W, FIN = V.W, V.FIN
H = "imagenes/higgsfield/"
H1 = "videos/001-el-hombre/imagenes/higgsfield/"
H3 = "videos/003-la-deuda-defraudada/imagenes/higgsfield/"
G3 = "videos/003-la-deuda-defraudada/imagenes/chatgpt/"
ULLOA = H1 + "medallon-silueta-marino.png"
QUIROZ = H1 + "medallon-quiroz-b.png"  # redibujo del Prólogo (fuentes.md de 001, «Medallón de Quiroz»)
REY, VIRREY, JUEZ, CACIQUE = H + "medallon-silueta-rey.png", H + "medallon-silueta-virrey.png", H + "medallon-silueta-juez.png", H + "medallon-silueta-cacique.png"
CORAL, AMARILLO = "#f3a08c", "#f3d58a"  # sobre la mesa: el rojo daba 1,8:1 (LECCIONES, 13)


def libro(cual, x, y, w, en, titulo, pie=None, **kw):
    src, cx, cy = {"manuscrito": (H + "libro-manuscrito.png", 0.5, 0.27), "londres": (H + "libro-londres-1826.png", 0.5, 0.31),
                   "historia": (H1 + "libros/libro-historia-corrupcion.png", 0.5, 0.25)}[cual]
    return _libro(src, cx, cy, x, y, w, en, titulo, pie, **kw)


def mesa(nivel=0.55):
    return fondo(G3 + "fondo-mesa-expediente.png", apaga=[{"en": 0, "nivel": nivel, "dura": 0.01}])


def velo(en, sale=None, opacidad=0.85):
    v = {"tipo": "velo", "color": "#0e0c0a", "w": 2400, "en": en, "dura": 0.6, "opacidad": opacidad, "fija": True}
    if sale is not None:
        v["sale"] = sale
    return v


def grande(texto, en, sale=None, size=60, y=540, pie=None):
    """Una frase a pantalla completa sobre el velo (la pregunta, la cita que responde, la palabra del episodio)."""
    out = [velo(en - 0.3, sale), txt(texto, 960, y, 1500, en, size, "papel", "libro", fija=True, peso="solemne", dura=0.8, **({"sale": sale} if sale else {}))]
    if pie:
        out.append(txt(pie, 960, y + size * (len(texto) if isinstance(texto, list) else 1) * 0.7 + 40, 900, en + 0.6, 22, "ocre", "mono", fija=True, **({"sale": sale} if sale else {})))
    return out


def monedas_fila(y, en, n=10, rojas=(), x0=330, paso=140, cuando_rojas=None):
    out = []
    for k in range(n):
        x = x0 + k * paso
        c = img(G3 + "obj-12-monedas.png", x, y, 130, en + 0.06 * k, entra="cae", dura=0.35, piso=True)
        if cuando_rojas is not None:
            c["apaga"] = [{"en": cuando_rojas, "nivel": 1 if k in rojas else 0.4, "dura": 0.6}]
        out.append(c)
        if k in rojas and cuando_rojas is not None:
            out.append({"tipo": "caja", "x": x, "y": y + 95, "w": 110, "h": 8, "color": AMARILLO, "en": cuando_rojas + 0.08 * k, "entra": "izq", "dura": 0.3})
    return out


# ───────── s00 · Huancavelica, 1758: la mina sin cuentas ─────────
s = "s00"
GIRO = ["1758 · LLEGA A LIMPIAR LA MINA", "ANTES DE 1764 · EL ACUSADO ES ÉL"]
ul, az, inte, cue, gan, tra, acu, preg = W(s, 1, "antonio"), W(s, 2, "azogue"), W(s, 3, "interino"), W(s, 4), W(s, 5, "treinta"), W(s, 6, "doscientos"), W(s, 8, "acusado"), W(s, 9)
g0a = [*vivo(H1 + "capas/huancavelica-montes.png", cielo=H1 + "capas/cielo-andino.png", aves=(2, 160, 160, 14, 22)),
       medallon(ULLOA, 1500, 400, 300, ul, etiqueta=eti(["ANTONIO DE ULLOA", "MARINO Y HOMBRE DE CIENCIA · GOBERNADOR, 1758"], ul + 0.3, hasta=W(s, 2, "plata") - 0.1), z=0.05,  # A2: la tapaba «SIRVE PARA REFINAR LA PLATA»
                mueve=[{"en": inte - 0.4, "dura": 0.8, "x": 1650, "y": 250, "escala": 0.6}]),
       img(H1 + "obj-mercurio.png", 700, 790, 340, W(s, 1, "mercurio"), entra="cae", piso=True, z=0.1,
           etiqueta=eti(["MERCURIO · AZOGUE", "LA ÚNICA MINA IMPORTANTE DE AMÉRICA"], az, "arriba")),
       img(H1 + "obj-barras-plata.png", 1110, 830, 280, W(s, 2, "plata"), entra="cae", piso=True, z=0.1, etiqueta=eti("SIRVE PARA REFINAR LA PLATA", W(s, 2, "plata") + 0.2, "arriba", margen=60))]
CUENTAS = [("EL TESORO", W(s, 4, "tesoro")), ("LOS MINEROS", W(s, 4, "mineros")), ("EL MERCURIO", W(s, 4, "mercurio"))]
g0b = [mesa(),
       medallon(H3 + "medallon-silueta-anciano.png", 360, 420, 260, inte, etiqueta=eti(["EL GOBERNADOR INTERINO", "PROVISIONAL, HASTA 1758"], inte + 0.3))]
for k, (n, en) in enumerate(CUENTAS):
    g0b.append(img(G3 + "obj-09-folio-sencillo.png", 820 + k * 330, 420, 250, en, entra="cae", rot=(-3, 2, -1)[k], hijos=[
        txt(["CUENTAS DE", n], 125, 120, 220, en + 0.1, 24, "tinta", "imprenta"),
        txt("NO ENTREGADAS", 125, 250, 220, en + 0.5, 22, "rojo", "mono", rot=-8)]))
g0b += [{"tipo": "barra", "x": 1150, "y": 740, "w": 1000, "h": 60, "valor": 100, "llena": gan + 0.3, "en": gan, "color": AMARILLO, "fondo": "#5a4636",
         "hijos": [txt("EL INTERINO: MÁS DE 30 000 PESOS AL AÑO, POR MEDIOS ILÍCITOS", 500, -46, 1000, gan + 0.2, 30, "papel", "imprenta")]},
        {"tipo": "barra", "x": 1150, "y": 880, "w": 1000, "h": 60, "valor": 0.7, "llena": tra + 0.3, "en": tra, "color": AMARILLO, "fondo": "#5a4636",
         "hijos": [txt("UN TRABAJADOR LIBRE DE LA MINA: UNOS 200", 500, -46, 1000, tra + 0.2, 30, "papel", "imprenta")]},
        medallon(ULLOA, 360, 800, 220, W(s, 7), etiqueta=eti("INTENTÓ LIMPIAR LA MINA", W(s, 7) + 0.2, hasta=acu - 0.1)),
        txt("EN MENOS DE 6 AÑOS: EL ACUSADO", 360, 945, 640, acu, 30, CORAL, "imprenta")]
s00 = {"capas": celdas(g0a, g0b) + grande(["Si los que debían corregir el abuso eran los mismos que abusaban,", "¿quién podía pararlo?"], preg, size=50),
       "camara": [cam(0.3, 0, 12.0, 1040, 560, 1.15, "solemne"), cam(inte - 0.5, 1, 1.4)],
       "sfx": [{"en": en + 0.3, "nombre": "hoja", "volumen": 0.3} for _, en in CUENTAS],
       # A2 (1 dic. 2026, auditoría de YouTube §3): la ficha del giro adelanta la promesa desde el primer segundo, en el carril
       # derecho; con su palabra («acusado») la cierra el rótulo coral pegado a Ulloa. «ANTES DE 1764» y no «1764»: el libro no
       # fecha la acusación (después de fines de 1761, p. 88) y sí la salida del Perú (1764, p. 84). Sale antes de que la mesa
       # llene el carril de abajo.
       "rotulos": [rot(W(s, 0, "huancavelica"), "ficha", ["HUANCAVELICA", "NOVIEMBRE DE 1758"], 0, 0, hasta=ul - 0.2),
                   rot(W(s, 0, "huancavelica") + 0.6, "ficha", GIRO, 0, 0, hasta=inte - 0.7)]}

# ───────── s01 · el informe secreto ─────────
s = "s01"
qui, fr_, inf, cit, vir, fun = W(s, 1, "quito"), W(s, 2, "científicos"), W(s, 4, "informe"), W(s, 6), W(s, 7, "virrey"), W(s, 8, "fundador")
g1a = [*vivo(H + "quito-volcan.png", cielo=H1 + "capas/cielo-andino.png", aves=(3, 150, 150, 18, 14)),
       medallon(REY, 300, 300, 200, W(s, 1, "rey"), etiqueta=eti("EL REY LOS MANDA · 1735", W(s, 1, "rey") + 0.2)),
       medallon(ULLOA, 1240, 420, 230, qui, etiqueta=eti(["ANTONIO DE ULLOA", "MARINO"], qui + 0.2)),
       medallon(ULLOA, 1600, 420, 230, W(s, 1, "jorge"), etiqueta=eti(["JORGE JUAN", "MARINO"], W(s, 1, "jorge") + 0.2)),
       img(H + "obj-cuadrante.png", 760, 760, 360, fr_, entra="abajo", piso=True, z=0.12,
           etiqueta=eti(["MEDIR LA FORMA DE LA TIERRA", "CON CIENTÍFICOS FRANCESES"], fr_ + 0.3, "der")),
       txt(["ORDEN APARTE:", "INFORMAR AL REY SOBRE LOS LUGARES Y SU GENTE"], 1350, 900, 860, W(s, 3, "orden"), 30, "papel", "imprenta", respaldo=True)]
g1b = [mesa(),
       libro("manuscrito", 520, 560, 420, inf, ["INFORME", "SECRETO"], "ULLOA Y JUAN · 1749", entra="cae"),
       txt(["«Empieza el abuso del Perú", "desde aquellos que debieran corregirlo»"], 1250, 420, 1000, cit, 50, "papel", "libro"),
       txt("ULLOA Y JUAN, SEGÚN Q, p. 72", 1250, 560, 800, cit + 0.6, 22, "ocre", "mono"),
       medallon(VIRREY, 1250, 800, 220, vir, etiqueta=eti(["EL VIRREY", "GOBIERNA EN NOMBRE DEL REY,", "CON LOS PODEROSOS DE AQUÍ"], vir + 0.3, "der")),
       # A2: primera mención de Quiroz en el episodio (1:31 del A1). Quien llega por búsqueda no vio el Prólogo: su medallón
       # (el del Prólogo, desde Nueva York) sobre su ficha, en el carril de abajo a la izquierda (auditoría de YouTube, §1)
       medallon(QUIROZ, 200, 770, 210, W(s, 8, "quiroz"))]
s01 = {"capas": celdas(g1a, g1b), "camara": [cam(0.3, 0, 14.0, 980, 560, 1.12, "solemne"), cam(inf - 0.5, 1, 1.4)],
       "sfx": [{"en": inf + 0.3, "nombre": "carpeta", "volumen": 0.35}],
       "rotulos": [rot(W(s, 8, "quiroz"), "ficha", ["ALFONSO W. QUIROZ · HISTORIADOR", "HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)"], 0, 0),
                   rot(fun, "tira", ["TEXTO FUNDADOR DE LA TRADICIÓN ANTICORRUPCIÓN", "SEGÚN QUIROZ"], 0, 0)]}

# ───────── s02 · cargos en venta; la palabra del episodio ─────────
s = "s02"
t33, juez_, cri, ven, gue, can, mur, car, abo, pre, ent = (W(s, 1, "mil seiscientos"), W(s, 2, "juez"), W(s, 3, "criollos"), W(s, 4, "venal"), W(s, 5, "guerras"),
                                                         W(s, 6, "cañete"), W(s, 7), W(s, 8, "carta"), W(s, 9, "abolió"), W(s, 10, "premio"), W(s, 11))
g2 = [mesa(),
      {"tipo": "regla", "x": 960, "y": 170, "w": 1500, "h": 110, "anios": [1620, 1820], "en": t33 - 0.3, "dura": 1.6,
       "marcas": [{"anio": 1633, "texto": "EL REY VENDE CARGOS", "en": t33 + 0.4}, {"anio": 1812, "texto": "SE ABOLIÓ", "en": abo}]},
      medallon(REY, 330, 520, 240, W(s, 1, "rey"), etiqueta=eti("EL REY VENDE", W(s, 1, "rey") + 0.2)),
      img(G3 + "obj-09-folio-sencillo.png", 760, 520, 230, W(s, 1, "puestos"), entra="cae", hijos=[txt(["CARGO DEL", "TESORO"], 115, 140, 200, W(s, 1, "puestos") + 0.1, 26, "tinta", "imprenta")]),
      img(G3 + "obj-09-folio-sencillo.png", 1060, 540, 230, juez_, entra="cae", rot=3, hijos=[txt(["CARGO DE", "JUEZ"], 115, 140, 200, juez_ + 0.1, 26, "tinta", "imprenta")]),
      img(G3 + "comprador-a-toma-folio.png", 1500, 560, 380, cri, entra="der", etiqueta=eti(["CRIOLLOS RICOS", "NACIDOS AQUÍ · LOS COMPRADORES"], cri + 0.3)),
      txt(["CARGO VENAL:", "UN CARGO QUE SE PAGABA PARA OBTENERLO"], 900, 860, 1100, ven, 34, AMARILLO, "imprenta"),
      txt("PARA PAGAR SUS GUERRAS EN EUROPA, SIN MÁS IMPUESTOS A LAS ÉLITES", 900, 960, 1500, gue, 28, "papel", "imprenta", sale=can - 0.3)]
g2b = [mesa(),
       medallon(VIRREY, 500, 460, 320, can, etiqueta=eti(["EL CONDE DE CAÑETE", "COMPRA EL CARGO DE VIRREY"], can + 0.3), apaga=[{"en": mur, "nivel": 0.35, "dura": 0.8}]),
       img(G3 + "obj-12-monedas.png", 500, 800, 200, W(s, 6, "doscientos"), entra="cae", piso=True, etiqueta=eti("250 000 PESOS", W(s, 6, "doscientos") + 0.2, estilo="dato")),
       txt("MURIÓ ANTES DE LLEGAR A LIMA", 500, 230, 700, mur, 30, CORAL, "imprenta", sale=ent - 0.3),
       img(H3 + "obj-19-carta-1852.png", 1320, 520, 380, car, entra="der", hijos=[
           txt(["«El que compraba", "un cargo", "también vendía»"], 190, 200, 340, car + 0.4, 30, "tinta", "libro")],
           etiqueta=eti(["UNA CARTA ANÓNIMA", "SEGÚN QUIROZ"], car + 0.3))]
s02 = {"capas": celdas(g2, g2b) + grande("premio", pre + 0.6, ent - 0.3, size=130, pie="LA PALABRA DE QUIROZ · Q, p. 122"),
       "camara": [cam(can - 0.5, 1, 1.4)],
       "sfx": [{"en": W(s, 6, "doscientos") + 0.3, "nombre": "monedas", "volumen": 0.25}, {"en": car + 0.3, "nombre": "carta", "volumen": 0.35}],
       "rotulos": [rot(ent, "tira", "PAGAR POR EL CARGO → SACAR DE ÉL LO PAGADO", 0, 0)]}

# ───────── s03 · el virrey que llegó endeudado ─────────
s = "s03"
cas, deu, con, cua, den, mad, bur, sep, chi = (W(s, 1, "castelldosrius"), W(s, 3, "endeudado"), W(s, 4, "contrabando"), W(s, 5, "cuarta"), W(s, 6), W(s, 7, "madrid"),
                                               W(s, 8, "burdel"), W(s, 9, "separado"), W(s, 10))
g3a = [*vivo(H + "lima-plaza-colonial.png", cielo=H1 + "capas/cielo-lima.png", aves=(4, 140, 140, 20, 12)),
       medallon(VIRREY, 1480, 380, 300, cas, etiqueta=eti(["MARQUÉS DE CASTELLDOSRIUS", "VIRREY, 1707 · EL REY LE DIO EL CARGO"], cas + 0.3), z=0.05),
       txt("«FUERTEMENTE ENDEUDADO» · Q, p. 61", 1480, 700, 720, deu, 30, AMARILLO, "imprenta", respaldo=True)]
g3b = [*vivo(H1 + "bg-mar-panoramico.png", z=-0.8, w=2700, mueve=[{"en": 0, "dura": 60, "x": 760, "peso": "natural"}]),
       img(H + "callao-puerto.png", 960, 560, 2040, 0, sombra=False, z=-0.2, id="fondo"),
       img(G3 + "obj01-07-barco.png", 1850, 700, 520, con - 0.4, entra="aparece", flota={"amp": 4, "vel": 0.22, "giro": 0.6}, z=0.12, piso=True,
           mueve=[{"en": con - 0.4, "dura": 6.0, "x": 1350, "peso": "pesado"}], etiqueta=eti(["BARCOS FRANCESES", "CONTRABANDO, CONTRA UN DECRETO DEL REY"], con + 1.5, "arriba")),
       {"tipo": "barra", "x": 760, "y": 280, "w": 900, "h": 60, "valor": 25, "llena": cua + 0.2, "en": W(s, 5), "color": AMARILLO, "fondo": "#5a4636",
        "hijos": [txt("CONTRABANDO: ≈ 3 MILLONES DE PESOS · EL VIRREY, LA CUARTA PARTE", 450, -46, 1000, W(s, 5) + 0.2, 28, "papel", "imprenta")]}]
g3c = [mesa(),
       medallon(JUEZ, 420, 460, 280, mad, etiqueta=eti(["EL FISCAL, EN MADRID", "CALCULA EL DAÑO"], mad + 0.3)),
       txt("≈ 100 MILLONES DE PESOS EN PLATA", 1250, 380, 1000, W(s, 7, "cien"), 48, AMARILLO, "titulo"),
       txt("SE LOS LLEVARON LOS FRANCESES, EN 10 AÑOS", 1250, 460, 1000, W(s, 7, "cien") + 0.6, 28, "papel", "imprenta"),
       txt("EL PALACIO DEL VIRREY: UN «BURDEL»", 1250, 600, 1000, bur, 32, "papel", "imprenta"),
       medallon(VIRREY, 1250, 800, 200, sep, etiqueta=eti(["SEPARADO DEL CARGO", "MURIÓ EN LIMA ESPERANDO SU APELACIÓN"], sep + 0.3, "der"), apaga=[{"en": sep + 2.5, "nivel": 0.35, "dura": 1.0}])]
s03 = {"capas": celdas(g3a, g3b, g3c) + grande("Lo grueso se sacaba más abajo.", W(s, 11), None, size=56),
       "camara": [cam(0.3, 0, 10.0, 1000, 520, 1.12, "solemne"), cam(con - 0.6, 1, 1.4), cam(mad - 0.6, 2, 1.4)],
       "rotulos": [rot(den, "tira", "LO DENUNCIARON COMERCIANTES RIVALES", 0, 0, hasta=sep - 0.2),
                   rot(chi, "tira", "EN LAS CUENTAS DE QUIROZ, LO DEL VIRREY ERA DE LO MÁS CHICO", 0, 0)]}

# ───────── s04 · lo que se sacaba desde abajo ─────────
s = "s04"
cor, tri, dob, rep, mit, mue, gua, res, sob, ent = (W(s, 0, "corregidor"), W(s, 1, "tributo"), W(s, 3, "doble"), W(s, 4, "reparto"), W(s, 6, "mita"), W(s, 7, "mataban"),
                                                    W(s, 8, "guamán"), W(s, 10, "residencia"), W(s, 11, "sobornaban"), W(s, 12))
g4a = [*vivo(H + "pueblo-andino.png", cielo=H1 + "capas/cielo-andino.png", aves=(3, 150, 150, 16, 14)),
       medallon(VIRREY, 1520, 360, 260, cor, etiqueta=eti(["EL CORREGIDOR", "LA AUTORIDAD DEL REY EN LA PROVINCIA"], cor + 0.3), z=0.05),
       img(G3 + "obj-09-folio-sencillo.png", 520, 760, 220, tri, entra="cae", z=0.1, hijos=[txt(["TRIBUTO", "INDIOS VARONES", "ADULTOS"], 110, 150, 200, tri + 0.1, 22, "tinta", "imprenta")]),
       img(G3 + "obj-09-folio-sencillo.png", 790, 770, 220, dob, entra="cae", z=0.1, rot=4, hijos=[txt(["DOBLE", "CUENTA"], 110, 120, 200, dob + 0.1, 26, "tinta", "imprenta"),
                                                                                                txt(["REPORTA MENOS", "SE QUEDA LA DIFERENCIA"], 110, 230, 200, dob + 0.6, 16, "rojo", "mono")]),
       img(H + "obj-mulas.png", 1900, 820, 620, rep - 0.3, entra="izq", z=0.15, piso=True, mueve=[{"en": rep - 0.3, "dura": 7.0, "x": 1350, "peso": "natural"}]),
       img(H + "obj-reparto.png", 1250, 900, 330, rep + 0.4, entra="cae", z=0.15, piso=True,
           etiqueta=eti(["EL REPARTO", "MERCANCÍAS Y MULAS A PRECIOS EXORBITANTES"], rep + 0.6, "arriba", margen=24))]
g4b = [fondo(H + "bg-mina-interior.png", z=-0.3),
       {"tipo": "luz", "id": "fondo", "x": 1010, "y": 330, "w": 220, "color": "#ffcf7a", "en": 0, "entra": "corte", "opacidad": 0.5, "z": -0.3},
       img(H + "fig-mitayos.png", 200, 760, 900, mit - 0.6, entra="aparece", z=0.15, sombra=False, mueve=[{"en": mit - 0.6, "dura": 12.0, "x": 760, "peso": "natural"}],
           etiqueta=eti(["LA MITA", "TRABAJO FORZADO EN LAS MINAS"], mit + 0.3, "arriba")),
       txt(["1622: LOS DERRUMBES DE HUANCAVELICA", "MATABAN A MUCHOS INDIOS"], 1420, 300, 820, mue, 32, "papel", "imprenta", respaldo=True)]
g4c = [mesa(),
       libro("manuscrito", 470, 520, 380, gua, ["NUEVA", "CORÓNICA"], "GUAMÁN POMA · c. 1615", entra="cae",
             etiqueta=eti(["EL PRIMER TRATADO CONTRA LA CORRUPCIÓN", "QUE MALTRATABA A LOS INDIOS · SEGÚN QUIROZ"], W(s, 9) + 0.2, hasta=res - 0.2)),
       medallon(JUEZ, 1150, 420, 240, res, etiqueta=eti(["JUICIO DE RESIDENCIA", "LA REVISIÓN AL TERMINAR EL CARGO"], res + 0.3)),
       img(G3 + "obj-12-monedas.png", 1650, 420, 200, sob, entra="izq", piso=True, mueve=[{"en": sob + 0.2, "dura": 1.2, "x": 1300, "y": 450, "peso": "natural"}],
           etiqueta=eti("SOBORNO AL JUEZ", sob + 0.4, "abajo", margen=30))]
CICLO = [("PAGAR", "POR EL CARGO", W(s, 12, "pagar")), ("RECUPERARLO", "DESDE ABAJO", W(s, 12, "recuperarlo")), ("COMPRAR", "AL JUEZ", W(s, 12, "comprar"))]
for k, (a, b, en) in enumerate(CICLO):
    g4c.append({"tipo": "caja", "x": 560 + k * 400, "y": 900, "w": 330, "h": 120, "color": "#2b2018", "en": en, "entra": "cae", "dura": 0.35, "hijos": [
        txt(a, 165, 42, 320, en + 0.1, 34, AMARILLO, "imprenta"), txt(b, 165, 86, 320, en + 0.2, 22, "papel", "mono")]})
    if k:
        g4c.append({"tipo": "flecha", "puntos": [[560 + (k - 1) * 400 + 175, 900], [560 + k * 400 - 175, 900]], "en": en, "dura": 0.4, "color": "papel", "grosor": 3})
s04 = {"capas": celdas(g4a, g4b, g4c), "camara": [cam(0.3, 0, 14.0, 1000, 560, 1.12, "solemne"), cam(mit - 0.6, 1, 1.4), cam(mit + 1.0, 1, 9.0, 960, 560, 1.15, "solemne"), cam(gua - 0.6, 2, 1.4)],
       "sfx": [{"en": en + 0.3, "nombre": "golpe", "volumen": 0.2} for *_, en in CICLO],
       "rotulos": [rot(W(s, 5, "quejas"), "tira", "QUEJAS DESDE LA DÉCADA DE 1560", 0, 0, hasta=mit - 0.4)]}

# ───────── s05 · la mina del rey ─────────
s = "s05"
mon, ade, par, qui_, pin, con_, dos, deu_, roc, ent = (W(s, 1, "monopolio"), W(s, 2, "adelantaba"), W(s, 3, "particulares"), W(s, 4, "quinto"), W(s, 5, "piña"),
                                                      W(s, 6, "contrabando"), W(s, 7, "dos veces"), W(s, 8, "deudas"), W(s, 9, "roca"), W(s, 10))
g5a = [mesa(),
       medallon(REY, 360, 380, 260, W(s, 0, "rey"), etiqueta=eti(["LA CORONA", "EL MERCURIO ERA SU MONOPOLIO"], mon)),
       img(H1 + "obj-mercurio.png", 900, 420, 360, mon, entra="cae", piso=True, mueve=[{"en": par, "dura": 1.4, "x": 1500, "y": 440, "peso": "natural"}],
           etiqueta=eti("SE VENDÍA POR SU CUENTA A PARTICULARES", par + 1.2, "abajo", hasta=qui_ - 0.2)),
       img(G3 + "obj-12-monedas.png", 360, 700, 200, ade, entra="cae", piso=True, sale=qui_ - 0.3, mueve=[{"en": ade + 0.3, "dura": 1.2, "x": 900, "y": 720, "peso": "natural"}],
           etiqueta=eti("ADELANTO A LOS MINEROS", ade + 0.6, "abajo", hasta=par - 0.2)),
       img(H1 + "obj-barras-plata.png", 480, 860, 300, qui_, entra="cae", piso=True, etiqueta=eti(["EL QUINTO REAL", "BARRAS SELLADAS · 1/5 PARA EL REY"], qui_ + 0.3, "arriba")),
       img(H + "obj-plata-pina.png", 1260, 860, 200, pin, entra="cae", piso=True, etiqueta=eti(["PLATA PIÑA", "SIN SELLAR, SIN QUINTAR"], pin + 0.3, "arriba")),
       txt("EL REY PERDÍA DOS VECES: EL QUINTO Y EL IMPUESTO DEL CONTRABANDO", 1150, 180, 1300, dos, 30, CORAL, "imprenta")]
g5b = [fondo(H + "bg-mina-interior.png", z=-0.3),
       txt("DEUDAS DE LOS MINEROS: AÑOS SIN COBRARSE", 960, 200, 1300, deu_, 34, "papel", "imprenta", respaldo=True),
       txt(["SACABAN MINERAL DE LA ROCA QUE SOSTENÍA LA MINA", "Y TAPABAN EL HUECO CON DESMONTE"], 960, 860, 1500, roc, 32, AMARILLO, "imprenta", respaldo=True)]
s05 = {"capas": celdas(g5a, g5b), "camara": [cam(deu_ - 0.6, 1, 1.4), cam(deu_ + 1.0, 1, 10.0, 960, 560, 1.18, "solemne")],
       "sfx": [{"en": ade + 0.3, "nombre": "monedas", "volumen": 0.25}],
       "rotulos": [rot(con_, "tira", "CON PLATA PIÑA SE PAGABA EL CONTRABANDO", 0, 0, hasta=dos + 1.5),
                   rot(ent, "tira", ["EL VIRREY, SU PREMIO · EL CORREGIDOR, LOS INDIOS", "EL MERCURIO DEL REY, PLATA PARA OTROS"], 0, 0)]}

# ───────── s06 · Ulloa contra la red ─────────
s = "s06"
vee, sol, hol, ama, sob6, pur, dej, quo, alas, loc = (W(s, 1, "veedores"), W(s, 4, "soltó"), W(s, 5, "holgado"), W(s, 7, "amat"), W(s, 8, "diez"),
                                                     W(s, 10, "purgatorio"), W(s, 11), W(s, 12), W(s, 15, "alasta"), W(s, 16))
g6a = [fondo(H + "bg-carcel.png", z=-0.3),
       {"tipo": "siluetas", "x": 760, "y": 700, "w": 520, "h": 220, "n": 4, "en": vee, "color": "#3a2e24"},
       txt(["LOS VEEDORES, PRESOS", "OCTUBRE DE 1760"], 760, 470, 600, vee + 0.3, 32, "papel", "imprenta", respaldo=True),
       medallon(JUEZ, 1450, 420, 240, sol, etiqueta=eti(["UN JUEZ DE LIMA", "LOS SUELTA · FINES DE 1761"], sol + 0.3))]
g6b = [mesa(),
       medallon(ULLOA, 960, 520, 300, hol - 0.2),
       medallon(JUEZ, 420, 420, 240, hol, etiqueta=eti(["DIEGO DE HOLGADO", "FISCAL · LE ABRE UN JUICIO"], hol + 0.3)),
       medallon(VIRREY, 1500, 420, 260, ama, etiqueta=eti(["MANUEL DE AMAT", "EL NUEVO VIRREY"], ama + 0.3)),
       {"tipo": "flecha", "puntos": [[560, 470], [700, 420], [810, 500]], "en": W(s, 7, "acusaron"), "dura": 0.6, "color": CORAL, "grosor": 4},
       {"tipo": "flecha", "puntos": [[1360, 470], [1220, 420], [1110, 500]], "en": W(s, 7, "acusaron") + 0.2, "dura": 0.6, "color": CORAL, "grosor": 4},
       txt("LO ACUSAN DE LO MISMO QUE ÉL DENUNCIÓ", 960, 760, 1200, W(s, 7, "acusaron") + 0.6, 32, CORAL, "imprenta", sale=sob6 - 0.2),
       img(G3 + "obj-12-monedas.png", 1500, 760, 200, sob6, entra="cae", piso=True, etiqueta=eti("10 000 PESOS · EL SOBORNO ACOSTUMBRADO", sob6 + 0.3, "abajo")),
       txt("«UN PURGATORIO DE CONTINUOS DESABRIMIENTOS»", 960, 920, 1500, pur, 30, "papel", "libro", sale=dej - 0.2)]
g6c = [fondo(H + "bg-carcel.png", z=-0.3, nivel=0.6),
       img(H3 + "obj-19-carta-1852.png", 600, 560, 330, W(s, 14), entra="cae", etiqueta=eti(["LA ÚLTIMA CARTA A AMAT", "LOS DELITOS SIN CASTIGO"], W(s, 14) + 0.3)),
       medallon(H3 + "medallon-silueta-anciano.png", 1350, 480, 280, alas, etiqueta=eti(["JUAN DE ALASTA", "SU FIADOR · PRESO POR VENGANZA"], alas + 0.3),
                apaga=[{"en": loc, "nivel": 0.35, "dura": 1.5}])]
s06 = {"capas": celdas(g6a, g6b, g6c)
       + grande(["«Ulloa se enfrentó a un bastión de intereses corruptos,", "coludidos con las más altas autoridades coloniales,", "y perdió»"], quo, W(s, 14) - 0.3, size=44, pie="Q, pp. 83-84"),  # A2: decía p. 78 (fuentes.md, ESC 6)
       "camara": [cam(hol - 0.6, 1, 1.4), cam(W(s, 14) - 0.4, 2, 1.4)],
       "sfx": [{"en": vee, "nombre": "golpe", "volumen": 0.25}, {"en": sob6 + 0.3, "nombre": "monedas", "volumen": 0.25}],
       "rotulos": [rot(dej, "ficha", ["1764", "ULLOA DEJA EL PERÚ"], 0, 0, hasta=quo - 0.4)]}

# ───────── s07 · la rebelión y la reforma ─────────
s = "s07"
are, cop, ren, reb, tup, deb, eje, abo7, int_, rec, des, dur = (W(s, 1, "areche"), W(s, 2, "copia"), W(s, 3, "rentas"), W(s, 4, "rebelión"), W(s, 5, "condorcanqui"),
                                                               W(s, 7, "pedía"), W(s, 9), W(s, 10, "abolió"), W(s, 11, "intendencias"), W(s, 12), W(s, 13, "despótica"), W(s, 14))
g7a = [mesa(),
       medallon(JUEZ, 420, 440, 260, are, etiqueta=eti(["JOSÉ ANTONIO DE ARECHE", "VISITADOR · UN ENVIADO DE MADRID, 1777"], are + 0.3)),
       libro("manuscrito", 1000, 560, 340, cop, ["INFORME", "SECRETO"], "COPIA DE ARECHE", entra="der"),
       txt("LA META: MÁS RENTAS PARA LA CORONA", 1450, 860, 800, ren, 30, AMARILLO, "imprenta")]
DEM = [("CORREGIDOR", W(s, 7, "corregidor"), True), ("REPARTO", W(s, 7, "reparto"), True), ("TRIBUTO", W(s, 7, "tributo"), False), ("MITA", W(s, 7, "mita"), False)]
g7b = [*vivo(H + "cuzco-1780.png", cielo=H1 + "capas/cielo-andino.png", aves=(2, 150, 150, 14, 18)),
       medallon(CACIQUE, 1480, 380, 300, tup, etiqueta=eti(["JOSÉ GABRIEL CONDORCANQUI", "TÚPAC AMARU II · CACIQUE DEL CUZCO"], tup + 0.3), z=0.05,
                apaga=[{"en": eje, "nivel": 0.3, "dura": 1.2}])]
for k, (n, en, _) in enumerate(DEM):
    g7b.append({"tipo": "caja", "x": 330 + k * 340, "y": 860, "w": 300, "h": 90, "color": "#2b2018", "en": en, "entra": "cae", "dura": 0.35, "z": 0.1,
                "hijos": [txt(n, 150, 45, 280, en + 0.1, 32, "papel", "imprenta")]})
g7c = [mesa()]
for k, (n, _, abolido) in enumerate(DEM):
    g7c.append({"tipo": "caja", "x": 330 + k * 340, "y": 300, "w": 300, "h": 90, "color": "#2b2018", "en": 0.0 if False else abo7 - 1.0, "entra": "aparece", "dura": 0.3,
                "hijos": [txt(n, 150, 45, 280, abo7 - 1.0, 32, "papel", "imprenta", **({"tacha": abo7 + 0.6 + 0.4 * k} if abolido else {}))]})
g7c += [txt("1784: LA CORONA ABOLIÓ DOS DE LAS COSAS QUE PEDÍA", 960, 450, 1500, abo7 + 0.3, 32, AMARILLO, "imprenta"),
        medallon(VIRREY, 520, 700, 220, int_, etiqueta=eti(["EL INTENDENTE", "MANEJA LAS RENTAS SIN EL VIRREY"], int_ + 0.3)),
        txt("AL PRINCIPIO, LA RECAUDACIÓN CRECIÓ", 1300, 660, 900, rec, 30, "papel", "imprenta"),
        txt(["«LA MISMA AUTORIDAD DESPÓTICA", "QUE LOS CORREGIDORES» · Q, p. 112"], 1300, 780, 900, des, 30, CORAL, "imprenta")]
s07 = {"capas": celdas(g7a, g7b, g7c), "camara": [cam(reb - 0.6, 1, 1.4), cam(reb + 1.0, 1, 10.0, 1000, 560, 1.14, "solemne"), cam(abo7 - 1.2, 2, 1.4)],
       "sfx": [{"en": en + 0.3, "nombre": "golpe", "volumen": 0.2} for _, en, _ in DEM] + [{"en": abo7 + 0.6, "nombre": "lapiz", "volumen": 0.3}],
       "rotulos": [rot(reb, "ficha", ["1780", "UNA GRAN REBELIÓN"], 0, 0, hasta=tup - 0.2),
                   rot(eje, "tira", "FUE APRESADO Y EJECUTADO", 0, 0, hasta=abo7 - 1.2),
                   rot(dur, "tira", "ARECHE SE FUE IMPOPULAR · LLAMARON A MADRID A SU SUCESOR", 0, 0)]}

# ───────── s08 · residencias que no castigaban ─────────
s = "s08"
pro, abs_, vir8, cas8, his, pre8, tres, ven = (W(s, 1), W(s, 2), W(s, 3), W(s, 4), W(s, 5), W(s, 6), W(s, 7), W(s, 8))
g8 = [mesa(),
      medallon(JUEZ, 960, 420, 300, 0.3, etiqueta=eti(["JUICIOS DE RESIDENCIA", "«DE PROMINENTE INEFICACIA» · Q"], pro + 0.2)),
      txt(["«ABSUELTOS O REPRENDIDOS", "LEVEMENTE»"], 960, 720, 1300, abs_, 40, "papel", "libro", sale=vir8 - 0.2),
      txt(["VIRREYES: NINGUNA PENA POR CORRUPCIÓN", "EN SU RESIDENCIA, QUE REGISTRE EL LIBRO"], 960, 720, 1400, vir8, 34, AMARILLO, "imprenta", sale=his - 0.2),
      txt(["LOS CASTIGADOS: FUNCIONARIOS MEDIANOS", "Y LOS QUE DENUNCIABAN"], 960, 860, 1400, cas8, 34, CORAL, "imprenta", sale=his - 0.2),
      txt("EL HISTORIADOR NO ES UN JUEZ · Q, p. 43", 960, 760, 1300, his, 34, "papel", "imprenta", sale=pre8 - 0.2),
      medallon(ULLOA, 520, 720, 220, tres, apaga=[{"en": tres + 0.6, "nivel": 0.35, "dura": 0.6}], etiqueta=eti("PERDIÓ", tres + 0.2)),
      medallon(CACIQUE, 960, 720, 220, tres + 0.8, apaga=[{"en": tres + 1.4, "nivel": 0.35, "dura": 0.6}], etiqueta=eti("EJECUTADO", tres + 1.0)),
      medallon(JUEZ, 1400, 720, 220, tres + 1.8, apaga=[{"en": tres + 2.4, "nivel": 0.35, "dura": 0.6}], etiqueta=eti("RELEVADOS", tres + 2.0))]
s08 = {"capas": g8 + grande(["«A pesar de serios intentos por efectuar reformas,", "la corrupción profundamente arraigada venció»"], ven, None, size=48, pie="Q, p. 126"),
       "rotulos": [rot(pre8, "tira", "¿QUIÉN PODÍA PARARLO?", 0, 0, hasta=ven - 0.4)]}

# ───────── s09 · la cuenta de la colonia ─────────
s = "s09"
sum_, gas, pbi, pro9, tres9, dos9, die, cin = (W(s, 1, "suma"), W(s, 2, "gastaba"), W(s, 3, "pbi"), W(s, 4, "provisional"), W(s, 5, "tres"), W(s, 6, "dos"), W(s, 7, "diez mil"), W(s, 8))
LIS = [("EL PREMIO DEL VIRREY", W(s, 1, "premio")), ("LO QUE SACABAN LOS CARGOS", W(s, 1, "cargos")), ("LAS DEUDAS SIN COBRAR", W(s, 1, "deudas")),
       ("LOS IMPUESTOS PERDIDOS POR EL CONTRABANDO", W(s, 1, "impuestos"))]
hoja = {"tipo": "caja", "x": 960, "y": 540, "w": 1400, "h": 800, "color": "#e9dfc8", "en": 0.2, "entra": "abajo", "dura": 0.7, "peso": "pesado", "sombra": True,
        "sale": tres9 - 0.4, "hijos": [txt("LA CUENTA DE QUIROZ", 380, 70, 600, W(s, 0, "cuenta"), 40, "tinta", "imprenta", alinea="izquierda")]}
for k, (n, en) in enumerate(LIS):
    hoja["hijos"].append(txt(f"+ {n}", 120 + 520, 170 + k * 62, 1040, en, 30, "tinta", "imprenta", alinea="izquierda"))
hoja["hijos"] += [{"tipo": "caja", "x": 700, "y": 430, "w": 1100, "h": 3, "color": "tinta", "en": gas - 0.2, "entra": "izq", "dura": 0.5},
                  txt("÷ LO QUE GASTABA EL VIRREINATO", 640, 490, 1040, gas, 32, "rojo", "imprenta", alinea="izquierda"),
                  txt("÷ EL PBI, ESTIMADO DESDE LA PLATA", 640, 560, 1040, pbi, 32, "rojo", "imprenta", alinea="izquierda"),
                  txt("PROVISIONAL Y CONSERVADOR", 700, 680, 900, pro9, 28, "#6b4a2e", "mono")]
g9 = [mesa(), hoja,
      txt("DE CADA 10 PESOS DEL GASTO", 960, 230, 1400, tres9, 40, "papel", "imprenta"),
      *monedas_fila(430, tres9 + 0.2, 10, rojas=(0, 1, 2), cuando_rojas=tres9 + 1.4),
      *[{"tipo": "caja", "x": 330 + k * 140, "y": 525, "w": 110, "h": 8, "color": "#c9a24f", "en": tres9 + 2.4 + 0.08 * k, "entra": "izq", "dura": 0.3} for k in (3, 4, 5)],
      txt("ENTRE 3 Y 6 · SEGÚN LA DÉCADA", 960, 600, 1200, tres9 + 2.2, 34, AMARILLO, "imprenta"),
      txt("≈ 2 MILLONES DE PESOS AL AÑO", 960, 730, 1200, dos9, 44, AMARILLO, "titulo"),
      {"tipo": "siluetas", "x": 960, "y": 880, "w": 1300, "h": 120, "n": 20, "en": die, "color": "#cdb58a"},
      txt("= EL SUELDO DE UN AÑO DE 10 000 TRABAJADORES LIBRES DE LA MINA · CUENTA NUESTRA", 960, 975, 1600, die + 0.3, 26, "papel", "imprenta", sale=cin - 0.2)]
s09 = {"capas": g9,
       "sfx": [{"en": tres9 + 0.3, "nombre": "monedas", "volumen": 0.2}],
       "rotulos": [rot(cin, "tira", ["FRENTE A TODA LA ECONOMÍA: ENTRE 2 Y 5 DE CADA 100", "Q, CUADROS 1.1 Y 1.2"], 0, 0)]}

# ───────── s10 · lo que hereda la república ─────────
s = "s10"
pez, ser, cre, cau, lon, ing, deb10, ent10, pro10 = (W(s, 1, "pezuela"), W(s, 2, "serna"), W(s, 3, "crédito"), W(s, 5, "caudillos"), W(s, 6, "londres"), W(s, 7, "inglés"),
                                                    W(s, 8, "debía"), W(s, 9), W(s, 10))
g10 = [mesa(),
       {"tipo": "regla", "x": 960, "y": 150, "w": 1500, "h": 110, "anios": [1810, 1830], "en": pez - 0.3, "dura": 1.5,
        "marcas": [{"anio": 1821, "texto": "PEZUELA, DEPUESTO", "en": pez + 0.3}, {"anio": 1826, "texto": "EL INFORME, EN LONDRES", "en": lon, "arriba": False}]},
       medallon(VIRREY, 420, 450, 260, pez, etiqueta=eti(["VIRREY PEZUELA", "«FALENCIAS, DEFECTOS MILITARES Y VENALIDAD»"], pez + 0.3, hasta=lon - 0.2), apaga=[{"en": ser + 0.5, "nivel": 0.4, "dura": 0.6}]),
       medallon(H3 + "medallon-silueta-mariscal.png", 900, 450, 260, ser, etiqueta=eti(["GENERAL LA SERNA", "¿EL PRIMER GOLPE MILITAR MODERNO?"], ser + 0.3, hasta=lon - 0.2)),
       img(G3 + "obj-12-monedas.png", 1450, 430, 220, cre, entra="cae", piso=True, etiqueta=eti(["CRÉDITO PÚBLICO", "PRÉSTAMOS DE LA ÉLITE AL TESORO"], cre + 0.3, hasta=lon - 0.2)),
       medallon(H3 + "medallon-silueta-coronel.png", 1450, 760, 200, cau, etiqueta=eti(["LOS CAUDILLOS", "HEREDAN LA INFLUENCIA MILITAR"], cau + 0.3, hasta=lon - 0.2)),
       libro("londres", 520, 800, 300, lon, ["NOTICIAS", "SECRETAS", "DE AMÉRICA"], "LONDRES · 1826", entra="cae", etiqueta=eti("UN COMERCIANTE INGLÉS LO PUBLICA", ing, "der")),
       img(G3 + "obj-10-bono-deuda-externa.png", 960, 860, 300, deb10, entra="cae", etiqueta=eti("EL PERÚ YA DEBÍA A LONDRES", deb10 + 0.3, "arriba"))]
s10 = {"capas": g10 + [velo(pro10 - 0.4), txt("PRÓXIMO EPISODIO", 960, 470, 900, pro10, 30, "ocre", "mono", fija=True),
                       txt("Saqueo patriota", 960, 560, 1200, pro10 + 0.3, 80, "papel", "libro", fija=True, peso="solemne", dura=0.8)],
       "rotulos": [rot(ent10, "tira", ["LA COLONIA SE FUE Y DEJÓ:", "SUS MILITARES, SUS PRÉSTAMOS, SUS REDES DE FAVORES"], 0, 0, hasta=pro10 - 0.5)]}

# ───────── el video ─────────
ESC = [
    ("s00", "gancho: Huancavelica, 1758", s00, 3, "de «una mina lejana» a «el que quiso limpiarla terminó acusado»"),
    ("s01", "el informe secreto", s01, 1, "de «un marino de ciencia» a «un informe que dice que el abuso empieza arriba»"),
    ("s02", "cargos en venta", s02, 3, "de «autoridades del rey» a «cargos que se compraban y se cobraban»"),
    ("s03", "el virrey que llegó endeudado", s03, 3, "de «un virrey» a «un virrey socio del contrabando; y era lo más chico»"),
    ("s04", "lo que se sacaba desde abajo", s04, 4, "de «el abuso arriba» a «el ciclo: pagar el cargo, sacar desde abajo, comprar al juez»"),
    ("s05", "la mina del rey", s05, 3, "de «exprimir a los indios» a «robarle también al rey en su mina»"),
    ("s06", "Ulloa contra la red", s06, 5, "de «Ulloa denuncia» a «Ulloa pierde»"),
    ("s07", "la rebelión y la reforma", s07, 4, "de «la Corona reforma» a «la reforma también se corrompe»"),
    ("s08", "residencias que no castigaban", s08, 3, "de «¿quién podía pararlo?» a «nadie: la corrupción venció»"),
    ("s09", "la cuenta de la colonia", s09, 3, "de «casos» a «una cifra: entre 3 y 6 de cada 10 pesos del gasto»"),
    ("s10", "lo que hereda la república", s10, 1, "de «la colonia se acaba» a «su sistema sigue»"),
]
INTENCION = {"s00": "yuxtaposición: 30 000 pesos del interino junto a los 200 del trabajador libre, en dos barras de la misma escala",
             "s06": "el único silencio del episodio, después de «y perdió»; la cámara queda quieta"}
AJ_G3 = {"brillo": 1.0, "contraste": 0.97, "saturacion": 0.86, "tono": -4, "sepia": 0.14}
escenas = []
for sid, sec, props, intens, cambio in ESC:
    ajustar_fuentes(props["capas"], G3, AJ_G3)
    a_carriles(props.get("rotulos", []), V.dur(sid) + 5)
    props.setdefault("camara", [])
    props.setdefault("fondo", "#1c1b19")
    escenas.append({"id": sid, "seccion": sec, "componente": "Mesa", "duracion_s": V.dur(sid), "cola_s": 1.6 if sid != "s10" else 12.0,
                    "intensidad": intens, "cambio": cambio, "transicion_salida": "corte", "beats_ajustados": True, "beats": {},
                    "intencion": INTENCION.get(sid, ""), "props": props, "audio": {"musica": {"archivo": f"{sid}-a1.mp3", "nivel": 0.34}, "duck_db": -15}})
escenas[6]["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
escenas[6]["beats"] = {"sil_desde": round(FIN("s06", 13) + 0.05, 2), "sil_hasta": round(W("s06", 14) - 0.1, 2)}
video = {
    "id": "005-la-plata-y-el-mercurio", "titulo": "Ep. 1 · La plata y el mercurio", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "paleta", "motivo": "ilustraciones de Higgsfield y de la galería del Ep. 3, con un mismo grado de color (Mesa)"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s01", "s06", "s08"], "motivo": "la pregunta central y las citas textuales se escriben mientras se dicen"},
        {"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("escenas.json del Ep. 1:", sum(len(e["props"]["capas"]) for e in escenas), "capas;", sum(len(e["props"].get("rotulos", [])) for e in escenas), "rótulos")
