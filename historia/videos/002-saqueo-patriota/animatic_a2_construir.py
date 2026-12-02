"""Arma escenas.json del Ep. 2, Saqueo patriota (animatic A2, 1 de diciembre de 2026): el corcho como eje.

    python3 historia/videos/002-saqueo-patriota/animatic_construir.py

Sale de `guion-v4.md` (bloques «Corcho:», con la fe del escribano y las decisiones cerradas de Gerson, DIRECCION_EXPEDIENTE
§15) sobre los tiempos reales de la voz (`narracion_tiempos.json`) y los respiros de montaje de `narracion.json`
(`respiros_montaje`: las pausas que el v4 alarga sin regrabar; el motor parte la toma, `voz_respiros`). El A1 queda en git.

Cómo está armado (DIRECCION_EXPEDIENTE §1): el corcho es la celda 0 de cada escena (un tablero de 4160 × 2160 px del mundo:
a la izquierda, en penumbra, el tablero del Ep. 1; a la derecha, el panel nuevo del Ep. 2). Lo clavado en escenas anteriores
vuelve con tiempos negativos (ya estaba). Las **salidas** entran en una pieza y cortan a las celdas de siempre (la mesa, la
pizarra, el mapa, el puerto: los grupos del A1, desde la celda 4); las **vueltas** cortan a la pieza y se abren al tablero,
donde se clava lo explicado con su flecha (tipo, estado y rótulo del reparto). La celda 3 es la del acta grande (la que se
lee a cuadro completo mientras se llena). El corcho y sus piezas: `scripts/expediente_lib.py` y `src/escenas/Mesa/expediente.tsx`
(la integración del Ep. 1 A3: aquí se reutiliza, no se duplica).

El tablero del Ep. 1 se reconstruye aquí desde su guion vigente (`005…/guion-v3.md`), con las piezas que el Ep. 2 retoma,
hasta que el A3 del Ep. 1 deje su corcho final en datos: entonces se lee de allí.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PUB = AQUI.parent.parent / "public"
sys.path.insert(0, str(AQUI.parent.parent / "scripts"))
from mesa_lib import (Voz, a_carriles, ajustar_fuentes, cam as _cam, celdas as _celdas, eti as _eti, fondo, img, libro as _libro,  # noqa: E402
                      medallon, mover, rot, tiza, txt, vivo)
import expediente_lib as XL  # noqa: E402

NARR = json.loads((AQUI / "narracion.json").read_text(encoding="utf-8"))
RESPIROS = {s: [(int(k), d) for k, d in v.items()] for s, v in NARR.get("respiros_montaje", {}).items()}
V = Voz(AQUI, RESPIROS)
RETRASO = {"s00": 1.0}   # la ESC 0 abre 1 s en el corcho antes de la voz (guion v4): `voz_retraso_s`
_s_actual = ["s00"]


def W(s, i, palabra=None, n=1, antes=0.12):
    return round(V.W(s, i, palabra, n, antes) + RETRASO.get(s, 0), 2)


def FIN(s, i):
    return round(V.FIN(s, i) + RETRASO.get(s, 0), 2)


BASE = 4     # las salidas (los grupos del A1) van desde la celda 4; el corcho ocupa las celdas 0 a 2 y el acta grande, la 3


def celdas(*grupos):
    return _celdas(*([[]] * BASE), *grupos)


def cam(en, celda=0, dura=1.4, x=960, y=540, escala=1, peso="pesado"):
    return _cam(en, celda + BASE, dura, x, y, escala, peso)
E3 = "videos/003-la-deuda-defraudada/imagenes/"
G3, R3, H3 = E3 + "chatgpt/", E3 + "retratos/", E3 + "higgsfield/"
H1 = "videos/001-el-hombre/imagenes/higgsfield/"
H5 = "videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/"
CORAL, AMARILLO = "#f6b3a2", "#f3d58a"  # sobre la mesa el rojo da 1,7:1 (LECCIONES, 13); coral medido: 4,6:1 en la veta más clara
OSCURO = "#2b2018"

SUSTITUTOS = {}


def pieza(nombre, sustituto, nota=""):
    """La pieza del inventario si ya llegó a la galería; si no, su sustituto (y queda anotado para cambiarlo)."""
    for carpeta in (G3, R3, H3):
        if (PUB / carpeta / f"{nombre}.png").exists():
            return carpeta + f"{nombre}.png"
    SUSTITUTOS[nombre] = {"sustituto": sustituto, "nota": nota}
    return sustituto


SIL_CIVIL = R3 + "medallon-silueta-civil-1830.png"
SIL_CORONEL, SIL_MARISCAL, SIL_ANCIANO = H3 + "medallon-silueta-coronel.png", H3 + "medallon-silueta-mariscal.png", H3 + "medallon-silueta-anciano.png"
CHISTERA = pieza("medallon-silueta-civil-1830-chistera", SIL_CIVIL, "silueta de banquero o comerciante británico")
MEDALLON = {k: pieza(f"medallon-{k}", s, "retrato redibujado de dominio público; mientras, silueta sin cara") for k, s in [
    ("san-martin", SIL_MARISCAL), ("monteagudo", SIL_CIVIL), ("bolivar", SIL_MARISCAL), ("sucre", SIL_CORONEL),
    ("garcia-del-rio", SIL_CIVIL), ("paroissien", SIL_CIVIL), ("riva-aguero", SIL_CORONEL), ("la-fuente", SIL_CORONEL),
    ("gamarra", SIL_MARISCAL)]}
MEDALLON["castilla"], MEDALLON["echenique"] = R3 + "medallon-castilla.png", R3 + "medallon-echenique.png"
CONTRATO = pieza("obj-22-contrato-emprestito", G3 + "obj-10-bono-deuda-externa.png")
FOLIO, MONEDA = G3 + "obj-09-folio-sencillo.png", pieza("obj-27-moneda-plata", G3 + "obj-12-monedas.png", "la moneda sola; mientras, el puñado")
LEGAJO = pieza("obj-26-legajo-atado", G3 + "obj-17-informe-junta.png")
VALE = G3 + "obj-04-vale.png"
BILLETES = pieza("obj-51-fajo-billetes", G3 + "obj-21-vale-reverso.png")
FOLLETO = pieza("obj-23-folleto-cerrado", FOLIO)
CARTA = G3 + "obj-13-carta-elias.png"  # la carta de Tudor: un papel de carta sin texto legible (sustituto de forma)
PERIODICO = G3 + "obj-11-pagina-periodico.png"
BONO = G3 + "obj-10-bono-deuda-externa.png"
DIARIO = pieza("obj-25-cuaderno-manuscrito-abierto", FOLIO)
HOJA_LEY = pieza("obj-18-hoja-ley", FOLIO)
CARTA_MURRIETA = pieza("obj-19-carta-echenique-murrieta", FOLIO)
BALANZA = pieza("obj-31-balanza", None, "sin balanza: la equivalencia va escrita")
LIBRA = pieza("obj-43-moneda-oro-libra", MONEDA, "la libra de oro; mientras, la moneda de plata")
COFRE = pieza("obj-50-cofre-caudales", None, "sin cofre: la caja del ejército va escrita")
HUESO = pieza("obj-60-hueso-harina-sangre", None, "sin hueso ni sangre seca: solo el frasco")
CAJON = pieza("obj-65-cajon-escritorio", None, "sin cajón: la ley se queda en la mesa")
CALIZ = pieza("obj-49-caliz-candelero", None, "sin cáliz: la plata de las iglesias va escrita")
FRAGATA = pieza("obj-52-fragata-guerra", G3 + "obj01-07-barco.png", "barco de la galería del Ep. 3, sin bandera")
BOTE = pieza("obj-53-bote-remos", None, "sin bote: la carga viaja sola al barco")
FRASCO = pieza("obj-54-frasco-laboratorio", None, "sin frasco: N y P escritos")
SE_VENDE = pieza("obj-61-letrero-se-vende", None, "sin letrero: caja de papel con «SE VENDE»")
FAROL = pieza("obj-59-farol", None, "sin farol: luces que respiran")
BARRAS = pieza("obj-29-barra-plata", H1 + "obj-barras-plata.png")
PINA = pieza("obj-30-plata-pina", H5 + "obj-plata-pina.png")
CALLAO_NOCHE = pieza("fondo-callao-noche", H5 + "callao-puerto.png", "el Callao de día del Ep. 1, apagado como noche")
MAR, ISLAS = G3 + "obj01-06-mar.png", G3 + "obj01-06-islas.png"
NOTA_SOLES = "* CONVERSIÓN APROXIMADA · VÍA DEL PESO (Q, pp. 165 Y 546)"


def eti(texto, en, lado="abajo", hasta=None, size=26, margen=14, estilo=None):
    """Etiqueta pegada al objeto, a 26 (nombre a 34 px; LECCIONES, 14)."""
    return _eti(texto, en, lado, hasta, size, margen, estilo)


def mesa(nivel=0.55):
    return fondo(G3 + "fondo-mesa-expediente.png", apaga=[{"en": 0, "nivel": nivel, "dura": 0.01}])


def pizarra():
    return {"tipo": "pizarra", "x": 960, "y": 540, "en": 0, "entra": "corte", "id": "fondo"}


def velo(en, sale=None, opacidad=0.85):
    v = {"tipo": "velo", "color": "#0e0c0a", "w": 2400, "en": en, "dura": 0.6, "opacidad": opacidad, "fija": True}
    if sale is not None:
        v["sale"] = sale
    return v


def grande(texto, en, sale=None, size=60, y=540, pie=None):
    """Una frase a pantalla completa sobre el velo (la pregunta, la palabra del episodio)."""
    out = [velo(en - 0.3, sale), txt(texto, 960, y, 1500, en, size, "papel", "libro", fija=True, peso="solemne", dura=0.8, **({"sale": sale} if sale else {}))]
    if pie:
        out.append(txt(pie, 960, y + size * (len(texto) if isinstance(texto, list) else 1) * 0.7 + 40, 1000, en + 0.6, 24, "ocre", "mono", fija=True,
                       **({"sale": sale} if sale else {})))
    return out


def dato(cifra, soles, x, y, en, w=900, sale=None, size=56, respaldo=False):
    """Una cifra grande en amarillo y, debajo, su equivalente en soles de hoy (con asterisco). Sobre una ilustración,
    con placa oscura (`respaldo`, LECCIONES 13)."""
    k = {"sale": sale} if sale else {}
    if respaldo:
        k["respaldo"] = True
    out = [txt(cifra, x, y, w, en, size, AMARILLO, "titulo", peso="solemne", dura=0.7, **k)]
    if soles:
        extra = 18 * (len(soles) - 1) if isinstance(soles, list) else 0
        out.append(txt(soles, x, y + size * 0.62 + (40 if respaldo else 26) + extra, w, en + 0.5, 30, "papel", "imprenta", **k))
    return out


def nota_soles(en, sale=None):
    return txt(NOTA_SOLES, 1890, 1052, 900, en, 22, "ocre", "mono", alinea="derecha", fija=True, **({"sale": sale} if sale else {}))


def papel(texto, x, y, w, en, size=30, color="tinta", fuente="imprenta", src=FOLIO, rot_=0, sale=None, **kw):
    """Un folio con su texto escrito encima (el texto viaja con el papel)."""
    h = w * 1448 / 1086
    hijos = [txt(texto, w / 2, h * 0.42, w * 0.8, en + 0.15, size, color, fuente, **{k: v for k, v in kw.items() if k in ("subraya", "tacha")})]
    extra = {k: v for k, v in kw.items() if k not in ("subraya", "tacha")}
    return img(src, x, y, w, en, entra=extra.pop("entra", "cae"), rot=rot_, hijos=hijos, **({"sale": sale} if sale else {}), **extra)


def pila(x, y, en, n0, pasos, w=230, src=FOLIO, **kw):
    return {"tipo": "pila", "src": src, "x": x, "y": y, "w": w, "n": n0, "pasos": pasos, "dy": -16, "en": en, "entra": "corte", **kw}


def tablero(en, adentro, afuera, titulos=True):
    """La mesa de las dos deudas (firma del episodio): ADENTRO a la izquierda, AFUERA a la derecha, siempre."""
    out = [mesa(0.6)]
    if titulos:
        out += [txt("ADENTRO", 470, 205, 500, en, 44, AMARILLO, "imprenta"), txt("CON SU PROPIA GENTE", 470, 258, 600, en + 0.2, 26, "papel", "mono"),
                txt("AFUERA", 1450, 205, 500, en, 44, AMARILLO, "imprenta"), txt("CON ACREEDORES EXTRANJEROS", 1450, 258, 600, en + 0.2, 26, "papel", "mono"),
                {"tipo": "caja", "x": 960, "y": 600, "w": 3, "h": 700, "color": "#6b5442", "en": en, "entra": "aparece", "sombra": False}]
    out.append(pila(470, 800, en, *adentro))
    out.append(pila(1450, 800, en, *afuera, src=CONTRATO, w=230))
    return out


def ruta(en, corte=None, cose=None):
    """La ruta Londres–Lima sobre el mar: Lima a la izquierda, Londres a la derecha (A1: sin el mapa de Natural Earth)."""
    out = [*vivo(MAR, z=-0.5, nivel=0.7), txt("LIMA", 260, 640, 300, en, 40, "papel", "imprenta", respaldo=True),
           txt("LONDRES", 1660, 360, 360, en, 40, "papel", "imprenta", respaldo=True),
           {"tipo": "flecha", "puntos": [[330, 600], [960, 160], [1560, 380]], "en": en + 0.3, "dura": 1.6, "color": "#5b4a3a", "grosor": 4, "punta": False}]
    if corte is not None:
        out.append({"tipo": "caja", "x": 1100, "y": 250, "w": 14, "h": 120, "rot": 30, "color": CORAL, "en": corte, "entra": "crece", "dura": 0.3, "sombra": False})
    if cose is not None:
        out.append({"tipo": "flecha", "puntos": [[330, 600], [960, 160], [1560, 380]], "en": cose, "dura": 2.0, "color": AMARILLO, "grosor": 6, "punta": False, "peso": "pesado"})
    return out


# ───────── s00 · Gancho: Londres, 1822 ─────────
s = "s00"
lon, mil, est, abo, cie, set_, seg, mit, dej, preg = (W(s, 0), W(s, 1, "un millón"), W(s, 1, "esterlinas"), W(s, 2, "abogado"), W(s, 3, "cien"),
                                                     W(s, 3, "setenta"), W(s, 4, "segundo"), W(s, 4, "mitad"), W(s, 4, "dejó"), W(s, 5))
g0a = [mesa(0.45),
       {"tipo": "luz", "id": "fondo", "x": 1500, "y": 260, "w": 520, "color": "#ffcf7a", "en": 0, "entra": "corte", "opacidad": 0.35},
       img(CONTRATO, 1330, 560, 400, 0.4, entra="cae", piso=True, etiqueta=eti(["PRIMER PRÉSTAMO EXTRANJERO", "6 % ANUAL · 30 AÑOS"], mil + 1.6, "abajo", hasta=abo - 0.3)),
       *dato("£1 200 000*", "≈ 690 MILLONES DE SOLES DE HOY*", 640, 380, mil, w=900, size=84)]
if BALANZA:
    # la balanza nivelada: una libra de oro a la izquierda, cinco pesos de plata a la derecha (pesado); no se deforman
    g0a += [img(BALANZA, 640, 740, 380, est + 0.2, entra="cae", piso=True, etiqueta=eti("£1 ≈ 5 PESOS · Q, p. 165", est + 0.8, "abajo")),
            img(LIBRA, 380, 800, 110, est + 0.5, entra="cae", piso=True, peso="pesado"),
            *[img(MONEDA, 860 + 34 * (k % 3), 812 - 26 * (k // 3), 80, est + 0.6 + 0.06 * k, entra="cae", piso=True, peso="pesado") for k in range(5)]]
else:
    g0a += [img(MONEDA, 520, 760, 150, est + 0.2, entra="cae", piso=True), txt("=", 640, 760, 80, est + 0.4, 56, "papel", "titulo"),
            *[img(MONEDA, 720 + 70 * k, 760, 110, est + 0.5 + 0.06 * k, entra="cae", piso=True) for k in range(3)],
            txt("£1 ≈ 5 PESOS · Q, p. 165", 640, 880, 700, est + 0.9, 32, AMARILLO, "imprenta")]
g0b = [mesa(0.45),
       medallon(SIL_CIVIL, 430, 420, 280, abo, etiqueta=eti(["SOLICITOR GENERAL", "ABOGADO DE LA CORONA BRITÁNICA"], abo + 0.3)),
       img(PERIODICO, 1150, 600, 380, abo + 0.4, entra="izq", rot=-2, etiqueta=eti(["LINCOLN'S SUN", "20 DE FEBRERO DE 1823"], abo + 0.9, "der"))]
FILA = 20  # cada moneda, 5 libras: 100 libras en la fila
g0c = [mesa(0.5)]
for k in range(FILA):
    x = 280 + k * 72
    c = img(MONEDA, x, 560, 70, cie + 0.04 * k, entra="cae", dura=0.3, piso=True)
    mv = []
    if k >= 15:  # las 25 de cada 100 se apartan, en cascada (tenso); no se deforman
        mv.append({"en": set_ + 0.6 + 0.08 * (k - 15), "dura": 0.6, "x": x + 90, "y": 650, "peso": "tenso"})
        c["apaga"] = [{"en": set_ + 0.6, "nivel": 0.35, "dura": 0.6}]
    if k >= 10:  # la mitad de todo lo prestado sale del cuadro (pesado)
        mv.append({"en": mit + 0.05 * (k - 10), "dura": 1.3, "x": x + 1500, "y": 650 if k >= 15 else 560, "peso": "pesado"})
    if mv:
        c["mueve"] = mv
    g0c.append(c)
    if k < 10:
        g0c.append(img(MONEDA, x, 440, 70, seg + 0.04 * k, entra="cae", dura=0.3, piso=True,
                       mueve=[{"en": mit + 0.4, "dura": 0.01, "x": x, "peso": "natural"}]))
g0c += [txt("+ 1825", 160, 440, 200, seg + 0.3, 34, AMARILLO, "imprenta"),
        txt("AL PERÚ LLEGÓ LA MITAD", 640, 300, 900, mit + 0.4, 40, "papel", "imprenta"),
        papel("IMPAGO · 1826", 1300, 820, 300, dej, size=40, color="rojo", fuente="titulo", entra="crece", rot_=-6)]
s00 = {"capas": celdas(g0a, g0b, g0c) + [nota_soles(mil + 0.6, abo)],
       "camara": [cam(abo - 0.5, 1, 1.4), cam(cie - 0.5, 2, 1.4)],
       "sfx": [{"en": cie + 0.2, "nombre": "monedas", "volumen": 0.25}, {"en": set_ + 0.6, "nombre": "tic", "volumen": 0.3},
               {"en": dej + 0.2, "nombre": "sello", "volumen": 0.4}],
       "rotulos": [rot(lon, "ficha", ["LONDRES", "OCTUBRE DE 1822"], 0, 0, hasta=abo - 0.4),
                   rot(mil + 0.4, "tira", "£ = LIBRA ESTERLINA, MONEDA BRITÁNICA", 0, 0, hasta=abo + 1.0),
                   rot(abo + 2.2, "cita", "«virtualmente nulo por motivo de usura»", 0, 0, pie="QUIROZ, p. 138", hasta=cie + 0.8),
                   rot(set_, "tira", ["SE ENTREGABAN 75 DE CADA 100", "100 LIBRAS ≈ 57 500 SOLES DE HOY*"], 0, 0, hasta=mit + 0.6)]}

# ───────── s01 · Nacer debiendo ─────────
s = "s01"
afu, ade, col, cat, leg, rec, ent = (W(s, 0, "afuera"), W(s, 1, "adentro"), W(s, 2, "crédito"), W(s, 3, "catorce"), W(s, 3, "legítima"), W(s, 4, "reclamos"), W(s, 5))
g1a = [pizarra(),
       tiza(["DEUDA DE AFUERA (EXTERNA)", "CON ACREEDORES EXTRANJEROS"], 1440, 420, 860, afu, 40, alinea="centro", foco=[{"en": afu, "hasta": ade}]),
       tiza(["DEUDA DE ADENTRO (INTERNA)", "CON SU PROPIA GENTE"], 480, 420, 860, ade, 40, alinea="centro", foco=[{"en": ade}])]
RECLAMOS = ["SUELDOS IMPAGOS", "PROVEEDORES", "BIENES EXPROPIADOS", "PAGOS QUE DEBÍAN SALIR DE LONDRES"]
g1b = tablero(col - 1.4, (0, [{"en": cat, "n": 6, "dura": 1.4}, {"en": rec + 0.6, "n": 10, "dura": 1.6}]), (1, []))
g1b += [img(LEGAJO, -200, 800, 300, col, entra="izq", piso=True, mueve=[{"en": col + 0.2, "dura": 1.2, "x": 470, "y": 800, "peso": "pesado"}],
            sale=cat + 0.2, etiqueta=eti(["CRÉDITO PÚBLICO · 1777", "REESTRUCTURADO EN 1815"], col + 1.2, "arriba", hasta=cat)),
        *dato("+ 14 000 000 DE PESOS", "≈ 1600 MILLONES DE SOLES DE HOY*", 470, 360, cat, w=760, size=46, sale=rec - 0.3),
        papel(["«legítimamente debida", "a acreedores locales»", "Q, p. 136"], 960, 560, 300, leg, size=26, fuente="libro", subraya=leg + 0.5, sale=rec - 0.3)]
for k, r in enumerate(RECLAMOS):
    en = rec + 0.5 + 0.35 * k
    g1b.append({"tipo": "caja", "x": 960, "y": 380 + k * 92, "w": 520, "h": 70, "color": OSCURO, "en": en, "entra": "cae", "dura": 0.35,
                "hijos": [txt(r, 260, 35, 500, en + 0.1, 30 if len(r) < 25 else 24, "papel", "imprenta")]})
g1b += [{"tipo": "flecha", "puntos": [[1220, 656], [1300, 640], [1340, 620]], "en": rec + 2.0, "dura": 0.5, "color": AMARILLO, "grosor": 3},
        *dato("≈ 7 000 000 DE PESOS", "≈ 800 MILLONES DE SOLES DE HOY*", 960, 790, rec + 2.4, w=700, size=42)]
s01 = {"capas": celdas(g1a, g1b) + [nota_soles(cat + 0.5)],
       "camara": [cam(col - 1.4, 1, 1.4, peso="natural"), cam(ent - 0.2, 1, 2.0, 960, 560, 0.94, "pesado")],
       "sfx": [{"en": cat + 0.2, "nombre": "carpeta", "volumen": 0.35}, {"en": rec + 0.6, "nombre": "hoja", "volumen": 0.3}],
       "rotulos": [rot(col + 2.0, "cita", "«un legado prominente para el Perú republicano»", 0, 0, pie="Q, p. 119", hasta=cat - 0.3)]}

# ───────── s02 · Saqueo patriota ─────────
s = "s02"
sm, mon, exp_, ind, igl, expu, rea, dos, vend, ofi, pre1, pre2, ech, nom, saq = (
    W(s, 2, "san martín"), W(s, 2, "monteagudo"), W(s, 2, "expropiaron"), W(s, 3, "indignados"), W(s, 4, "iglesias"), W(s, 5, "expulsaron"),
    W(s, 6, "realistas"), W(s, 6, "dos millones"), W(s, 7, "vender"), W(s, 8, "oficiales"), W(s, 9, "premio"), W(s, 10, "premio"),
    W(s, 11, "echenique"), W(s, 12), W(s, 13))
g2a = [*vivo(H5 + "lima-plaza-colonial.png", cielo=H1 + "capas/cielo-lima.png", aves=(4, 140, 140, 20, 12), nivel=0.7),
       medallon(MEDALLON["san-martin"], 560, 380, 250, sm, z=0.05, etiqueta=eti(["JOSÉ DE SAN MARTÍN", "PROTECTOR DEL PERÚ"], sm + 0.3)),
       medallon(MEDALLON["monteagudo"], 1060, 380, 250, mon, z=0.05, etiqueta=eti(["BERNARDO MONTEAGUDO", "SU MINISTRO"], mon + 0.3, hasta=expu),
                mueve=[{"en": expu + 0.1, "dura": 1.0, "y": -400, "peso": "tenso"}])]
for k in range(3):  # tres casas de comerciantes marcadas con lacre, una por vez
    g2a.append({"tipo": "caja", "x": 1250 + k * 190, "y": 640 + (k % 2) * 60, "w": 46, "h": 46, "color": "#8c2a1e", "en": exp_ + 0.3 * k, "entra": "crece", "dura": 0.25,
                "rot": 45, "z": 0.02, "foco": [{"en": exp_ + 0.3 * k, "hasta": exp_ + 0.3 * k + 0.5}]})
g2b = [mesa(),
       img(FOLLETO, 640, 560, 380, ind, entra="cae", piso=True, etiqueta=eti(["«LIMA JUSTIFICADA", "EN EL SUCESO DEL 25 DE JULIO»", "MUNICIPALIDAD DE LIMA, 1822"], ind + 0.3, "der", hasta=expu - 0.2)),
       medallon(MEDALLON["monteagudo"], 1450, 420, 220, expu - 1.0, mueve=[{"en": expu + 0.1, "dura": 0.9, "y": -300, "peso": "tenso"}])]
HAC = [(470, 470, rea + 0.6), (760, 500, rea + 1.0), (1050, 470, rea + 1.4)]
g2c = [mesa()]
for k, (x, y, en) in enumerate(HAC):
    g2c.append(papel(["HACIENDA" if k != 1 else "CASA", "CONFISCADA"], x, y, 230, en, size=30, rot_=(-3, 2, -1)[k],
                     mueve=[{"en": ofi + 0.3 + 0.25 * k, "dura": 1.0, "x": 1420, "y": 230 + 240 * k, "escala": 0.72, "peso": "natural"}]))
g2c += [*dato("≈ 2 000 000 DE PESOS", "≈ 230 MILLONES DE SOLES DE HOY*", 760, 790, dos + 0.6, w=800, size=46, sale=ofi),
        (img(SE_VENDE, 1300, 620, 300, vend, entra="cae", piso=True, sale=ofi, hijos=[txt("SE VENDE", 150, 140, 260, vend + 0.2, 44, "tinta", "afiche")]) if SE_VENDE else
         {"tipo": "caja", "x": 1300, "y": 600, "w": 260, "h": 90, "color": "#e9dfc8", "en": vend, "entra": "cae", "dura": 0.4, "sale": ofi,
          "hijos": [txt("SE VENDE", 130, 45, 240, vend + 0.1, 40, "tinta", "afiche")]}),
        *[medallon(SIL_CORONEL, 1700, 230 + 240 * k, 140, ofi + 0.2 * k) for k in range(3)],
        txt(["SUCRE · O'HIGGINS · ECHENIQUE", "REYES · CERDEÑA · PLAZA, «ENTRE OTROS»"], 700, 800, 1000, ofi + 1.2, 32, "papel", "imprenta", sale=pre1 - 0.2),
        txt("PREMIO", 1100, 470, 400, pre1 + 0.2, 64, AMARILLO, "libro", peso="solemne", dura=0.8, foco=[{"en": pre2}]),
        txt(["EP. 1: LO QUE SE LLEVABA EL VIRREY", "AHORA: UNA HACIENDA"], 700, 800, 1000, pre2, 30, AMARILLO, "imprenta", sale=ech - 0.2),
        medallon(MEDALLON["echenique"], 560, 640, 240, ech, etiqueta=eti(["JOSÉ RUFINO ECHENIQUE", "OFICIAL PREMIADO"], ech + 0.3)),
        txt("→ PRESIDENTE EN 1851", 560, 470, 500, ech + 1.4, 32, AMARILLO, "imprenta")]
s02 = {"capas": celdas(g2a, g2b, g2c) + grande("Saqueo patriota", saq, size=130, pie="EL NOMBRE DE QUIROZ · Q, p. 130") + [nota_soles(dos + 1.0, ofi)],
       "camara": [cam(0.3, 0, 12.0, 1000, 540, 1.1, "solemne"), cam(ind - 0.5, 1, 1.4), cam(rea - 0.5, 2, 1.4)],
       "sfx": [{"en": exp_ + 0.3 * k, "nombre": "sello", "volumen": 0.25} for k in range(3)] + [{"en": ind + 0.3, "nombre": "hoja", "volumen": 0.3}],
       "rotulos": [rot(W(s, 0), "ficha", ["LIMA", "1821–1822"], 0, 0, hasta=ind - 0.4),
                   rot(exp_ + 0.8, "tira", "CAUDALES → REDES DE ESPÍAS · Q, p. 131", 0, 0, hasta=ind - 0.4),
                   rot(igl, "cita", "«no para salvar a la patria sino para pagar a espías y obras públicas inútiles»", 0, 0, pie="Q, p. 131", hasta=expu - 0.2),
                   # Delgado sale de la pantalla y pasa a la descripción (guion v4, «Quién entra y cómo»)
                   rot(rea, "tira", "REALISTAS · ESPAÑOLES Y CRIOLLOS FIELES AL REY", 0, 0, hasta=ofi - 0.2),
                   rot(ofi + 2.2, "tira", ["COMO EN LA VENTA DE LAS HACIENDAS JESUITAS, 1767–1780:", "«IRREGULARIDADES, FAVORITISMO Y PATRONAZGO» · Q, p. 131"], 0, 0, hasta=ofi + 9.0)]}

# ───────── s03 · Lo tomado se vuelve deuda ─────────
s = "s03"
tud, bol, cal, igl3, mil3, suc, ade3, tap, gen, ent3 = (W(s, 0, "cónsul"), W(s, 1, "bolívar"), W(s, 2, "callao"), W(s, 3, "plata"), W(s, 4, "un millón"),
                                                       W(s, 5, "sucre"), W(s, 6), W(s, 7, "tapar"), W(s, 8), W(s, 9))
g3a = [mesa(),
       medallon(SIL_CIVIL, 420, 400, 260, tud, etiqueta=eti(["WILLIAM TUDOR", "CÓNSUL DE EE. UU. · CALLAO, 3 DE MAYO DE 1824"], tud + 0.3)),
       img(CARTA, 1250, 560, 400, tud + 0.3, entra="der", rot=2,
           hijos=[txt(["«los", "invasores…»"], 200, 260, 340, W(s, 0, "invasores"), 46, "tinta", "libro", subraya=W(s, 0, "invasores") + 0.4)],
           etiqueta=eti("A JOHN QUINCY ADAMS", tud + 1.0, "abajo"))]
g3b = [*vivo(H5 + "callao-puerto.png", cielo=H1 + "capas/cielo-lima.png", nivel=0.6),  # el Callao de día, con el Real Felipe
       medallon(MEDALLON["bolivar"], 420, 380, 280, bol, z=0.05, etiqueta=eti(["SIMÓN BOLÍVAR", "DICTADOR, 1824–1826"], bol + 0.3)),
       txt(["LA FORTALEZA DEL REAL FELIPE", "EL ÚLTIMO BASTIÓN REALISTA"], 1300, 300, 900, cal, 32, "papel", "imprenta", respaldo=True, sale=igl3 - 0.2),
       *([img(CALIZ, 1080, 800, 300, igl3, entra="cae", piso=True, z=0.08, sale=mil3 + 1.0,
              mueve=[{"en": igl3 + 1.4, "dura": 1.0, "x": 1450, "y": 760, "escala": 0.5, "peso": "natural"}])] if CALIZ else []),
       (img(COFRE, 1500, 800, 300, igl3 + 0.4, entra="cae", piso=True, z=0.08, etiqueta=eti(["PLATA DE LAS IGLESIAS", "→ CAJA DEL EJÉRCITO"], igl3 + 0.8, "arriba", hasta=mil3 - 0.2)) if COFRE else
        txt(["PLATA DE LAS IGLESIAS", "→ CAJA DEL EJÉRCITO"], 1300, 300, 900, igl3, 32, AMARILLO, "imprenta", respaldo=True, sale=mil3 - 0.2)),
       *dato("+ 1 000 000 DE PESOS", "≈ 115 MILLONES DE SOLES DE HOY*", 1350, 560, mil3, w=760, size=48, respaldo=True),
       medallon(MEDALLON["sucre"], 900, 300, 200, suc, z=0.05, etiqueta=eti(["ANTONIO JOSÉ DE SUCRE", "MARISCAL"], suc + 0.3))]
g3c = tablero(ade3 - 1.2, (10, [{"en": ade3 + 0.8, "n": 13, "dura": 1.2}, {"en": tap, "n": 19, "dura": 3.0}]), (1, []))
g3c += [pila(470, 860, ade3 + 0.6, 0, [{"en": ade3 + 0.8, "n": 3, "dura": 1.0}], w=200, src=VALE),
        img(BILLETES, 760, 820, 240, W(s, 6, "billetes"), entra="cae", piso=True, apaga=[{"en": W(s, 6, "billetes") + 1.0, "nivel": 0.45, "dura": 1.2}],
            etiqueta=eti("BILLETES SIN RESPALDO", W(s, 6, "billetes") + 0.3, "arriba", hasta=tap)),
        txt("DEUDA PÚBLICA", 470, 322, 500, tap + 1.0, 40, AMARILLO, "titulo")]
s03 = {"capas": celdas(g3a, g3b, g3c) + [nota_soles(mil3 + 0.5, suc)],
       "camara": [cam(bol - 0.6, 1, 1.4), cam(ade3 - 1.2, 2, 1.4)],
       "sfx": [{"en": tap + 0.2, "nombre": "hoja", "volumen": 0.3}],
       "rotulos": [rot(W(s, 0, "invasores") + 0.6, "cita", "«crueles, rapaces, carentes de principios e incapaces»", 0, 0, pie="TUDOR, SEGÚN Q, p. 135", hasta=bol + 1.6),
                   rot(mil3, "ficha", ["CONGRESO · 1826", "«UN CONGRESO SERVIL» · Q, p. 133"], 0, 0, hasta=suc - 0.2),
                   rot(FIN(s, 4) + 0.1, "tira", ["GAMARRA, PREFECTO DEL CUZCO, LE PRESENTA", "80 MEDALLAS DE ORO Y 500 DE PLATA", "12 DE SEPTIEMBRE DE 1825 · Q, p. 134"], 0, 0, hasta=ade3 - 0.4),
                   rot(suc + 1.5, "tira", "LA PRIMERA GENERACIÓN DE CAUDILLOS", 0, 0, hasta=ade3 - 0.4),
                   rot(ade3 + 1.5, "tira", ["PRÉSTAMOS DE EMERGENCIA: ≈ 3 000 000 DE PESOS, 1821–1845", "MUCHOS, IMPAGOS HASTA LOS AÑOS SESENTA · V, p. 20"], 0, 0, hasta=tap - 0.2)]}

# ───────── s04 · El primer préstamo ─────────
s = "s04"
afu4, env, par, kin, bon, def_, neg, imp, rag, cie4, acu, lf = (W(s, 0, "afuera"), W(s, 1, "enviados"), W(s, 1, "paroissien"), W(s, 2, "kinder"), W(s, 4, "bono"),
                                                               W(s, 4, "precio"), W(s, 5, "negocios"), W(s, 6, "impropios"), W(s, 7, "riva"), W(s, 8, "cien mil"),
                                                               W(s, 9), W(s, 10, "la fuente"))
g4a = [*ruta(0.3),
       img(FRAGATA, 300, 600, 260, 0.3, entra="aparece", flota={"amp": 4, "vel": 0.22, "giro": 0.6}, piso=True,
           mueve=[{"en": 0.8, "dura": 2.4, "x": 960, "y": 250, "peso": "pesado"}, {"en": 3.2, "dura": 2.4, "x": 1420, "y": 480, "peso": "pesado"}]),
       medallon(MEDALLON["garcia-del-rio"], 520, 700, 200, env, etiqueta=eti(["JUAN GARCÍA DEL RÍO", "«EL COLOMBIANO»"], env + 0.3, "abajo", hasta=kin)),
       medallon(MEDALLON["paroissien"], 1060, 700, 200, par, etiqueta=eti(["JAMES PAROISSIEN", "MÉDICO BRITÁNICO"], par + 0.3, "abajo", hasta=kin)),
       medallon(CHISTERA, 1660, 640, 200, kin, etiqueta=eti(["THOMAS KINDER", "BANQUERO · CONTRATISTA DE LA EMISIÓN"], kin + 0.3, "izq"))]
g4b = [pizarra(), tiza("UN BONO", 960, 140, 800, bon, 54, alinea="centro"),
       img(BONO, 960, 520, 620, bon + 0.2, entra="cae", hijos=[txt("£100", 310, 150, 400, bon + 0.6, 64, "tinta", "titulo")]),
       tiza("PRECIO: __ DE CADA 100", 960, 820, 1200, def_, 46, alinea="centro")]
g4c = [mesa(),
       medallon(MEDALLON["paroissien"], 420, 520, 260, neg - 1.2, etiqueta=eti(["JAMES PAROISSIEN", "GENERAL · PARTE DE UNA HACIENDA CONFISCADA"], imp + 0.4, "abajo")),
       medallon(CHISTERA, 1500, 520, 260, neg - 1.0, etiqueta=eti("THOMAS KINDER", neg - 0.6, "abajo")),
       {"tipo": "flecha", "puntos": [[580, 440], [960, 260], [1340, 440]], "en": neg, "dura": 0.8, "color": AMARILLO, "grosor": 4},
       {"tipo": "flecha", "puntos": [[580, 600], [960, 780], [1340, 600]], "en": neg + 0.2, "dura": 0.8, "color": CORAL, "grosor": 4},
       txt("EN NOMBRE DEL PERÚ", 960, 230, 700, neg + 0.3, 34, AMARILLO, "imprenta"),
       txt("NEGOCIOS PRIVADOS", 960, 830, 700, neg + 0.5, 34, CORAL, "imprenta")]
g4d = [mesa(),
       medallon(MEDALLON["riva-aguero"], 480, 420, 280, rag, etiqueta=eti(["JOSÉ DE LA RIVA-AGÜERO", "PRIMER PRESIDENTE DEL PERÚ · 1823"], rag + 0.3, hasta=lf - 0.2)),
       papel(["ACUSACIÓN", "100 000 PESOS", "+ TIERRAS DEL ESTADO"], 1000, 520, 300, cie4, size=28),
       txt("≈ 11 MILLONES DE SOLES DE HOY*", 1000, 790, 700, cie4 + 0.6, 30, "papel", "imprenta"),
       medallon(MEDALLON["la-fuente"], 1500, 420, 280, lf, etiqueta=eti(["ANTONIO GUTIÉRREZ DE LA FUENTE", "LO DEPUSO EN 1823 · LO ACUSÓ, TRUJILLO, 1824"], lf + 0.3, "abajo"))]
s04 = {"capas": celdas(g4a, g4b, g4c, g4d) + [nota_soles(cie4 + 0.6, lf)],
       "camara": [cam(bon - 0.5, 1, 1.4), cam(neg - 1.4, 2, 1.4), cam(rag - 0.6, 3, 1.4)],
       "sfx": [{"en": neg + 0.2, "nombre": "lapiz", "volumen": 0.25}, {"en": cie4 + 0.2, "nombre": "hoja", "volumen": 0.3}],
       "rotulos": [rot(0.4, "ficha", ["LONDRES", "1822"], 0, 0, hasta=env - 0.3),
                   rot(FIN(s, 2) + 0.1, "tira", "SAN MARTÍN LES DIO 40 000 PESOS PARA SUELDOS Y LEGACIÓN · Q, p. 137", 0, 0, hasta=FIN(s, 2) + 4.2),
                   rot(imp, "cita", "«impropias e incompatibles con su misión»", 0, 0, pie="Q, p. 137", hasta=rag - 0.4),
                   rot(acu + 0.2, "cita", "«la increíble y espantosa dilapidación de los caudales públicos»", 0, 0, pie="LA FUENTE, SEGÚN Q, p. 138, n. 27"),
                   rot(W(s, 10, "acusadores"), "tira", ["FRANCISCO QUIRÓS (CON S)", "SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822–1825"], 0, 0)]}

# ───────── s05 · El segundo préstamo y el impago ─────────
s = "s05"
rob, dosp, kin5, mit5, ofi5, bol5, tre, sue, enr, ent5, abr, pq = (W(s, 1, "robertson"), W(s, 1, "dos por ciento"), W(s, 2, "kinder"), W(s, 3, "mitad"), W(s, 4, "oficiales"),
                                                                  W(s, 5, "se desplomó"), W(s, 6, "treinta"), W(s, 7, "sueldo"), W(s, 8, "enriquecerse"), W(s, 9),
                                                                  W(s, 10), W(s, 11))
g5a = [*ruta(0.0),
       medallon(CHISTERA, 1660, 640, 200, rob, etiqueta=eti(["JOHN PARISH ROBERTSON", "AGENTE DEL PERÚ · COMISIÓN: 2 %"], rob + 0.3, "izq", hasta=kin5)),
       *dato("£616 000*", "6 % · ≈ 354 MILLONES DE SOLES DE HOY*", 760, 820, W(s, 0, "segundo"), w=900, size=64, sale=kin5, respaldo=True),
       img(FRAGATA, 1500, 420, 240, kin5, entra="aparece", flota={"amp": 4, "vel": 0.22, "giro": 0.6}, piso=True,
           mueve=[{"en": kin5 + 0.2, "dura": 2.6, "x": 1000, "y": 200, "peso": "tenso"}])]
g5b = [mesa(0.5)]
for k in range(FILA):
    x = 280 + k * 72
    c = img(MONEDA, x, 440 if k < 10 else 560, 70, mit5 - 0.8 + 0.03 * k, entra="cae", dura=0.3, piso=True)
    if k % 2:  # la mitad se queda en Londres, en tres montones
        dest = (k // 7)
        c["mueve"] = [{"en": mit5 + 1.4 + 0.05 * k, "dura": 1.0, "x": 520 + dest * 440 + (k % 3) * 30, "y": 820, "peso": "pesado"}]
    g5b.append(c)
g5b += [*dato("£1 816 000*", "LOS DOS PRÉSTAMOS · ≈ 1040 MILLONES DE SOLES DE HOY*", 960, 200, mit5 - 0.6, w=1300, size=56),
        *[txt(m, 520 + k * 440, 920, 420, mit5 + 2.2 + 0.4 * k, 28, CORAL, "imprenta") for k, m in enumerate(["COMISIONES", "GASTOS", "INTERESES DE ENTRADA"])]]
g5c = [pizarra(), tiza("LA BOLSA DE LONDRES", 960, 300, 1000, bol5 - 0.6, 46, alinea="centro"),  # A1: en y = 120 lo tapaba la cita de arriba
       {"tipo": "flecha", "puntos": [[400, 300], [800, 320], [1500, 700]], "en": bol5, "dura": 1.0, "color": CORAL, "grosor": 6, "peso": "tenso"},
       tiza("PRECIO: 30 DE CADA 100", 960, 830, 1200, tre, 52, alinea="centro", foco=[{"en": tre}])]
g5d = [mesa(),
       _libro(H5 + "libro-londres-1826.png", 0.5, 0.31, 480, 520, 300, FIN(s, 6) + 0.1, ["NOTICIAS", "SECRETAS", "DE AMÉRICA"], "LONDRES · 1826", entra="cae",
              etiqueta=eti(["JORGE JUAN Y ANTONIO DE ULLOA", "ED. DAVID BARRY · EL «DISCURSO» DE 1749"], FIN(s, 6) + 0.6, "abajo", hasta=sue)),
       {"tipo": "caja", "x": 720, "y": 520, "w": 2, "h": 420, "color": "#8b7355", "en": FIN(s, 6) + 0.4, "entra": "aparece", "sombra": False},
       papel("IMPAGO · 1826", 920, 520, 240, FIN(s, 6) + 0.3, size=36, color="rojo", fuente="titulo", rot_=-4),
       medallon(SIL_CIVIL, 1250, 440, 200, sue, etiqueta=eti(["JOSÉ J. OLMEDO", "LONDRES, 1826"], sue + 0.3, hasta=enr - 0.2), apaga=[{"en": enr - 0.3, "nivel": 0.35, "dura": 0.6}]),
       medallon(SIL_CIVIL, 1640, 440, 200, sue + 0.2, etiqueta=eti(["JOSÉ GREGORIO PAREDES", "LONDRES, 1826"], sue + 0.5, hasta=enr - 0.2), apaga=[{"en": enr - 0.3, "nivel": 0.35, "dura": 0.6}]),
       txt("«ACREEDORES» DEL ESTADO", 1500, 220, 800, W(s, 7, "acreedores"), 40, AMARILLO, "imprenta"),
       medallon(SIL_CIVIL, 1500, 800, 200, enr, etiqueta=eti(["JUAN MANUEL ITURREGUI", "LEGACIÓN EN LONDRES, 1827–1838"], enr + 0.3, "izq"))]
g5e = tablero(ent5 - 1.0, (19, []), (1, [{"en": ent5 + 0.3, "n": 5, "dura": 1.6}])) + [
       *dato("≈ £1 800 000", "QUEDÓ EN LONDRES, SIN PAGAR", 960, 400, ent5 + 0.4, w=640, size=50),
       txt("LONDRES CERRADA HASTA FINES DE LOS AÑOS CUARENTA", 960, 1010, 1500, abr, 32, "papel", "imprenta", respaldo=True, sale=pq - 0.4)]
s05 = {"capas": celdas(g5a, g5b, g5c, g5d, g5e)
       + [nota_soles(W(s, 0, "segundo"), bol5 - 0.6)],
       "camara": [cam(mit5 - 1.0, 1, 1.4), cam(bol5 - 0.8, 2, 1.4), cam(FIN(s, 6) - 0.2, 3, 1.4), cam(ent5 - 1.0, 4, 1.4), cam(ent5 + 0.4, 4, 2.0, 960, 560, 0.94, "pesado")],
       "sfx": [{"en": mit5 + 1.4, "nombre": "monedas", "volumen": 0.25}, {"en": bol5 + 0.4, "nombre": "golpe", "volumen": 0.35}],
       "rotulos": [rot(W(s, 0), "ficha", ["LONDRES", "ENERO DE 1825"], 0, 0, hasta=kin5 - 0.3),
                   rot(FIN(s, 1) + 0.1, "tira", ["BOLÍVAR ESPERABA «ANSIOSAMENTE» LOS FONDOS", "40 000 LIBRAS PARA 25 000 «RIFLES»", "≈ 23 MILLONES DE SOLES DE HOY*"], 0, 0, hasta=FIN(s, 1) + 6.8),
                   rot(kin5 + 0.4, "tira", ["SEGÚN OLMEDO Y PAREDES, KINDER SE NEGÓ", "A DEVOLVER LOS BONOS NO VENDIDOS", "15 DE MAYO DE 1826 · Q, p. 140, n. 30"], 0, 0, hasta=kin5 + 7.0),
                   rot(bol5 + 0.6, "ficha", ["IMPAGO", "1826"], 0, 0, hasta=FIN(s, 6)),
                   rot(tre + 0.8, "cita", "«los fondos del Perú que algún día han descendido a 30»", 0, 0,
                       pie="OLMEDO Y PAREDES, LONDRES, 2 DE MARZO DE 1826 · Q, p. 140, n. 30", hasta=tre + 8.0),
                   rot(enr + 0.4, "tira", ["ITURREGUI, 1827: COMPRAR LOS BONOS", "«CONSULTANDO EL MAYOR SECRETO» · Q, n. 32"], 0, 0, hasta=enr + 5.2)]}

# ───────── s06 · La plata que se iba por mar ─────────
s = "s06"
cue, vei, con6, wit, ses, gib, pin, qui6, pil, noc, tie, pre6, mis, ent6 = (W(s, 1, "cónsul"), W(s, 2, "veintisiete"), W(s, 3, "contrabando"), W(s, 4, "witt"),
                                                                           W(s, 5, "sesenta"), W(s, 5, "gibbs"), W(s, 6, "piña"), W(s, 6, "quinta"), W(s, 7, "piloto"),
                                                                           W(s, 8, "noche"), W(s, 9), W(s, 10, "prefecto"), W(s, 11, "mismo"), W(s, 12))
g6a = [*vivo(CALLAO_NOCHE, nivel=0.85, luces=[(620, 640, 90, "#ffcf7a"), (980, 660, 70, "#ffcf7a")]),
       img(FRAGATA, 1350, 640, 560, 0, entra="corte", flota={"amp": 4, "vel": 0.2, "giro": 0.5}, z=0.1, piso=True, ajuste={"saturacion": 0.4, "brillo": 0.8}),
       medallon(SIL_CIVIL, 380, 330, 220, cue, z=0.05, etiqueta=eti(["CHARLES RICKETTS", "CÓNSUL BRITÁNICO EN LIMA"], cue + 0.3)),
       img(BARRAS, 700, 800, 200, vei + 0.4, entra="cae", piso=True, z=0.12, sale=vei + 3.6,
           mueve=[{"en": vei + 1.4, "dura": 1.8, "x": 1180, "y": 740, "escala": 0.6, "peso": "natural"}]),
       *dato("27 000 000 DE DÓLARES", "EN PLATA Y ORO · ≈ 3100 MILLONES DE SOLES DE HOY*", 1000, 180, vei, w=1300, size=60, sale=wit - 0.3, respaldo=True)]
g6b = [mesa(),
       medallon(CHISTERA, 400, 380, 230, wit, etiqueta=eti(["HEINRICH WITT", "COMERCIANTE ALEMÁN · SU DIARIO"], wit + 0.3, hasta=pin - 0.2)),
       img(DIARIO, 1000, 420, 520, wit + 0.4, entra="cae", piso=True),
       *dato("60 000 DÓLARES", "≈ 7 MILLONES DE SOLES DE HOY*", 1000, 760, ses, w=800, size=50, sale=pin - 0.2),
       img(PINA, 520, 800, 220, pin, entra="izq", piso=True, etiqueta=eti(["PLATA PIÑA", "SIN QUINTAR"], pin + 0.3, "der")),
       medallon(SIL_ANCIANO, 1500, 760, 200, pil, etiqueta=eti("EL PILOTO", pil + 0.3, "izq"))]
g6c = [*vivo(MAR, z=-0.5, nivel=0.35),
       img(FRAGATA, 1300, 560, 600, 0, entra="corte", flota={"amp": 4, "vel": 0.2, "giro": 0.5}, piso=True, ajuste={"saturacion": 0.4, "brillo": 0.7}),
       {"tipo": "luz", "id": "fondo", "x": 1220, "y": 470, "w": 110, "color": "#ffcf7a", "en": 0, "entra": "corte", "opacidad": 0.5},
       *([img(FAROL, 260, 760, 120, 0, entra="corte", piso=True, z=0.1)] if FAROL else []),
       *([img(BOTE, 420, 820, 380, noc - 0.6, entra="aparece", piso=True, flota={"amp": 3, "vel": 0.3, "giro": 0.8},
              mueve=[{"en": noc + 0.2, "dura": 3.0, "x": 1000, "y": 700, "peso": "tenso"}])] if BOTE else []),
       img(BARRAS, 420, 790, 140, noc - 0.6, entra="aparece", mueve=[{"en": noc + 0.2, "dura": 3.0, "x": 1000, "y": 670, "peso": "tenso"},
                                                                       {"en": noc + 3.3, "dura": 1.0, "x": 1220, "y": 560, "peso": "pesado"}], sale=noc + 4.4)]
g6d = [mesa(),
       medallon(MEDALLON["la-fuente"], 450, 420, 280, tie, etiqueta=eti(["ANTONIO GUTIÉRREZ DE LA FUENTE", "PREFECTO DE AREQUIPA · FINES DE LOS AÑOS VEINTE"], tie + 0.6)),
       *dato("≥ 200 000 PESOS", "≈ 23 MILLONES DE SOLES DE HOY*", 1250, 300, W(s, 10, "doscientos"), w=800, size=56),
       txt(["«ESPANTOSA DILAPIDACIÓN»", "LA FUENTE CONTRA RIVA-AGÜERO, 1824"], 1250, 500, 900, mis, 28, CORAL, "imprenta", foco=[{"en": mis}]),
       *([img(CAJON, 1650, 880, 300, FIN(s, 11) + 0.1, entra="der", piso=True)] if CAJON else []),
       img(HOJA_LEY, 1250, 800, 300, FIN(s, 11) + 0.1, entra="cae", piso=True,
           **({"mueve": [{"en": FIN(s, 11) + 3.6, "dura": 0.9, "x": 1650, "y": 860, "escala": 0.4, "peso": "pesado"}], "sale": FIN(s, 11) + 4.4} if CAJON else {}),
           hijos=[txt(["PENA DE MUERTE", "AL ADUANERO", "CÓMPLICE"], 150, 180, 260, FIN(s, 11) + 0.3, 28, "tinta", "imprenta", subraya=FIN(s, 11) + 0.8)])]
s06 = {"capas": celdas(g6a, g6b, g6c, g6d) + [nota_soles(vei + 0.5, wit), nota_soles(W(s, 10, "doscientos") + 0.5)],
       "camara": [cam(wit - 0.6, 1, 1.4), cam(noc - 0.6, 2, 1.4), cam(tie - 0.4, 3, 1.6)],
       "sfx": [{"en": FIN(s, 11) + 4.4, "nombre": "golpe", "volumen": 0.3}],  # la carga de contrabando sube sin efecto: solo el agua (guion)
       "rotulos": [rot(0.3, "ficha", ["CALLAO", "1819–1825"], 0, 0, hasta=vei - 0.3),
                   rot(vei + 0.6, "tira", "1 PESO = 1 DÓLAR · QUIROZ, CUADRO A.3, p. 546", 0, 0, hasta=wit - 0.3),
                   rot(gib, "ficha", ["ANTONY GIBBS & SONS", "CASA INGLESA"], 0, 0, hasta=noc - 0.6),
                   rot(qui6, "tira", "QUINTO = IMPUESTO DE 1/5 (20 %) SOBRE LA PLATA", 0, 0, hasta=noc - 0.6),
                   rot(noc, "cita", "«lo que se llevó a cabo sin contratiempos»", 0, 0, pie="WITT, 4 DE JULIO DE 1825 · Q, p. 142, n. 33", hasta=noc + 5.4),
                   rot(W(s, 10, "doscientos") + 0.8, "tira", "SEGÚN EL DIPLOMÁTICO FRANCÉS BARRÈRE, 4 DE ABRIL DE 1831", 0, 0, hasta=FIN(s, 11)),
                   rot(FIN(s, 11) + 0.6, "tira", "«ESTAS MEDIDAS RARA VEZ ERAN APLICADAS» · Q, p. 144", 0, 0)]}

# ───────── s07 · Un tesoro de excremento ─────────
s = "s07"
isl, exc, nit, nov, gam, cas7, nue, fra, soc, nov7, bolv, pic, fue, vid, mil7, ent7 = (
    W(s, 0, "islas"), W(s, 0, "excremento"), W(s, 1, "nitrógeno"), W(s, 2, "noviembre"), W(s, 2, "gamarra"), W(s, 2, "castilla"), W(s, 3, "nueve"),
    W(s, 4, "franceses"), W(s, 5, "socio"), W(s, 6, "noventa"), W(s, 7, "bolivia"), W(s, 8, "diplomático"), W(s, 9, "fuentes"), W(s, 10, "vidal"),
    W(s, 11, "millonario"), W(s, 12))
g7a = [*vivo(ISLAS, cielo=H1 + "capas/cielo-lima.png", z=-0.3, nivel=0.85, aves=(6, 200, 180, 16, 16)),
       img(MAR, 960, 900, 2040, 0, entra="corte", id="fondo", sombra=False, z=-0.6, h=360, encuadre="50% 100%", deriva={"vx": 0.15}),
       txt("¿CON QUÉ IBA A PAGAR?", 500, 160, 800, 0.2, 34, AMARILLO, "imprenta", respaldo=True, mueve=[{"en": isl, "dura": 1.6, "x": 1100, "y": 420, "escala": 0.6, "peso": "natural"}],
           sale=isl + 1.6),
       *([img(HUESO, 1180, 860, 260, nit + 0.6, entra="cae", piso=True, apaga=[{"en": nit + 0.6, "nivel": 0.45, "dura": 0.01}])] if HUESO else []),
       *([txt("N · P", 1500, 560, 300, nit + 0.3, 56, AMARILLO, "titulo", respaldo=True)] if FRASCO else []),
       (img(FRASCO, 1500, 800, 200, nit, entra="cae", piso=True) if FRASCO else
        {"tipo": "caja", "x": 1500, "y": 780, "w": 320, "h": 120, "color": OSCURO, "en": nit, "entra": "cae", "dura": 0.35,
         "hijos": [txt("N · P", 160, 60, 300, nit + 0.1, 56, AMARILLO, "titulo")]})]
g7b = [mesa(),
       img(CONTRATO, 960, 560, 360, nov, entra="cae", piso=True, hijos=[txt(["CONTRATO", "DEL GUANO", "1840"], 180, 150, 300, nov + 0.2, 30, "tinta", "imprenta", tacha=FIN(s, 7) + 0.3)]),
       medallon(MEDALLON["gamarra"], 400, 330, 220, gam, etiqueta=eti(["AGUSTÍN GAMARRA", "PRESIDENTE · NOV. DE 1840"], gam + 0.3, hasta=soc - 0.3)),
       medallon(MEDALLON["castilla"], 1520, 330, 220, cas7, etiqueta=eti(["RAMÓN CASTILLA", "MINISTRO DE HACIENDA"], cas7 + 0.3, hasta=soc - 0.3)),
       txt(["AQUILES ALLIER · CARLOS BARROILHET", "M. DUTEY → QUIRÓS, ALLIER & CO."], 1520, 880, 760, fra + 0.3, 28, "papel", "imprenta", sale=nov7 - 0.2),
       # la yuxtaposición del episodio: la ficha de Quirós viaja en arco desde Londres (izquierda) al contrato de 1840
       {"tipo": "caja", "x": -400, "y": 700, "w": 520, "h": 110, "color": "#e9dfc8", "en": fra - 0.4, "entra": "aparece", "dura": 0.3,
        "mueve": [{"en": soc, "dura": 1.2, "x": 300, "y": 520, "peso": "natural"}, {"en": soc + 1.2, "dura": 1.4, "x": 520, "y": 820, "peso": "pesado"}],
        "foco": [{"en": soc + 2.6}],
        "hijos": [txt("FRANCISCO QUIRÓS (CON S)", 260, 36, 500, fra - 0.3, 30, "tinta", "imprenta"),
                  txt("LONDRES, 1822–1825", 260, 80, 500, fra - 0.3, 24, "#6b4a2e", "mono")]},
       txt("LIMA, 1840", 960, 820, 400, soc + 2.6, 34, AMARILLO, "imprenta", foco=[{"en": soc + 2.6}]),
       *dato("90 000 PESOS", ["(18 000 LIBRAS) · 9 AÑOS", "≈ 10 MILLONES DE SOLES DE HOY*"], 1450, 840, nov7, w=760, size=56, sale=pic - 0.4)]
g7c = [mesa(),
       medallon(SIL_CIVIL, 420, 400, 240, pic, etiqueta=eti(["J. C. PICKETT", "DIPLOMÁTICO DE EE. UU. · LIMA, 27 DE NOV. DE 1841"], pic + 0.3, hasta=fue - 0.2)),
       *dato("≥ 50 %", "GANANCIA NETA EN INGLATERRA", 1300, 400, W(s, 8, "cincuenta"), w=700, size=90, sale=fue - 0.2),
       img(G3 + "obj-12-monedas.png", 1300, 760, 260, vid + 0.5, entra="cae", piso=True, apaga=[{"en": mil7, "nivel": 0.35, "dura": 0.8}])]
g7d = [mesa(0.45),
       medallon(CHISTERA, 420, 420, 240, 0, entra="corte", apaga=[{"en": 0, "nivel": 0.4, "dura": 0.01}]),
       txt(["THOMAS KINDER", "LONDRES, 1822"], 420, 640, 500, 0, 30, "papel", "imprenta"),
       img(ISLAS, 1450, 380, 700, 0, entra="corte", sombra=False),
       img(CONTRATO, 1450, 740, 180, 0, entra="corte", piso=True),
       txt(["EL GUANO", "LIMA, 1840"], 1450, 930, 500, 0, 30, AMARILLO, "imprenta"),
       {"tipo": "flecha", "puntos": [[620, 520], [960, 360], [1200, 520]], "en": ent7 + 0.6, "dura": 1.4, "color": "ocre", "grosor": 3, "punteada": True}]
s07 = {"capas": celdas(g7a, g7b, g7c, g7d) + [nota_soles(nov7 + 0.5, pic - 0.4)],
       "camara": [cam(0.3, 0, 9.0, 1060, 520, 1.12, "solemne"), cam(nov - 0.6, 1, 1.4), cam(pic - 0.6, 2, 1.4), cam(ent7 - 0.3, 3, 1.6)],
       "sfx": [{"en": nov + 0.2, "nombre": "hoja", "volumen": 0.3}, {"en": FIN(s, 7) + 0.3, "nombre": "sello", "volumen": 0.35},
               {"en": vid + 0.6, "nombre": "monedas", "volumen": 0.2}],
       "rotulos": [rot(isl + 0.2, "ficha", ["ISLAS GUANERAS", "COSTA DEL PERÚ"], 0, 0, hasta=nov - 0.4),
                   rot(exc + 0.4, "cita", "«generalmente se supone que el huano es el excremento de aves marinas»", 0, 0, pie="PICKETT, 1841, SEGÚN Q, p. 165", hasta=exc + 6.6),
                   rot(nit, "tira", "EXPERIMENTOS · AÑOS 1830 · V, p. 18", 0, 0, hasta=nov - 0.4),
                   rot(FIN(s, 2) + 0.1, "tira", ["CASTILLA: SUBPREFECTO DE TARAPACÁ, 1829", "ACUSADO DE COMPLICIDAD EN EL CONTRABANDO DE LICOR · Q, p. 160"], 0, 0, hasta=fra - 0.4),
                   rot(nov7 + 1.0, "cita", "«extremadamente rentable contrato monopólico»", 0, 0, pie="Q, p. 165", hasta=FIN(s, 7)),
                   rot(FIN(s, 7) + 0.4, "tira", ["RESCINDIDO EN 1841", "QUIRÓS, ALLIER & CO. SIGUIÓ EN EL NEGOCIO DEL GUANO"], 0, 0, hasta=FIN(s, 7) + 4.8),
                   rot(fue, "cita", "«Fuentes independientes dan fe del pago de sobornos a las más altas autoridades»", 0, 0, pie="Q, p. 165", hasta=vid - 0.2),
                   rot(vid, "ficha", ["GENERAL FRANCISCO DE VIDAL", "MEMORIA ESCRITA EN 1855 · EL AGENTE: LUCAS FONSECA"], 0, 0, hasta=ent7 - 0.3)]}

# ───────── s08 · La década de los adelantos ─────────
s = "s08"
due, con8, com, ade8, uno, sob, gib8, inc, cla, qui8, viz, may, ent8 = (W(s, 1, "dueño"), W(s, 1, "consignatarias"), W(s, 2, "comisión"), W(s, 3, "adelantos"),
                                                                       W(s, 4, "uno por ciento"), W(s, 5, "sobornar"), W(s, 6, "gibbs"), W(s, 7, "incentivos"),
                                                                       W(s, 8, "diplomático"), W(s, 9, "quinta"), W(s, 10, "vizcarra"), W(s, 11), W(s, 12))
CAJA_T = {"tipo": "caja", "color": "#2c3a33", "entra": "aparece", "dura": 0.4, "sombra": False}
g8a = [pizarra(),
       tiza(["ESTADO", "(DUEÑO)"], 330, 300, 460, W(s, 0, "estado"), 44, alinea="centro", foco=[{"en": due, "hasta": con8}]),
       {"tipo": "flecha", "puntos": [[560, 360], [740, 360]], "en": con8, "dura": 0.5, "color": "tiza", "grosor": 4},
       tiza(["CONSIGNATARIO", "VENDE Y COBRA COMISIÓN"], 960, 300, 620, con8, 40, alinea="centro", foco=[{"en": con8, "hasta": ade8}]),
       {"tipo": "flecha", "puntos": [[1200, 360], [1380, 360]], "en": com, "dura": 0.5, "color": "tiza", "grosor": 4},
       tiza(["COMPRADORES", "EN EL EXTRANJERO"], 1620, 300, 520, com, 40, alinea="centro"),
       {"tipo": "flecha", "puntos": [[900, 480], [620, 620], [360, 480]], "en": ade8, "dura": 0.8, "color": AMARILLO, "grosor": 5},
       tiza(["ADELANTO = PRÉSTAMO A CUENTA", "DEL GUANO QUE AÚN NO SE VENDE"], 620, 660, 900, ade8 + 0.4, 34, alinea="centro", foco=[{"en": ade8}]),
       tiza("HASTA 1 % AL MES", 620, 820, 700, uno, 44, alinea="centro"),
       {"tipo": "flecha", "puntos": [[1100, 480], [1300, 620], [1500, 660]], "en": sob, "dura": 0.6, "color": CORAL, "grosor": 4},
       tiza("FUNCIONARIOS", 1560, 680, 500, sob + 0.3, 38, alinea="centro")]
g8b = [mesa(),
       img(DIARIO, 1500, 380, 360, gib8 + 0.4, entra="der", piso=True, sale=cla, apaga=[{"en": gib8 + 0.4, "nivel": 0.6, "dura": 0.01}],
           etiqueta=eti("EL DIARIO DE WITT, 1825", gib8 + 0.8, "abajo", hasta=cla - 0.3)),
       medallon(SIL_CIVIL, 420, 420, 240, cla, etiqueta=eti(["JOHN RANDOLPH CLAY", "DIPLOMÁTICO DE EE. UU. · LIMA, 11 DE ENERO DE 1848"], cla + 0.3, hasta=viz - 0.3)),
       {"tipo": "barra", "x": 1250, "y": 560, "w": 900, "h": 60, "valor": 25, "llena": W(s, 8, "porción"), "en": cla + 0.8, "color": AMARILLO, "fondo": "#5a4636", "sale": viz - 0.3,
        "hijos": [txt("1/4 DE LO QUE DEJÓ LA VENTA DEL GUANO, EN PAPELES", 450, -46, 1000, cla + 1.0, 28, "papel", "imprenta")]},
       {"tipo": "barra", "x": 1250, "y": 760, "w": 900, "h": 60, "valor": 20, "llena": qui8, "en": qui8 - 0.4, "color": CORAL, "fondo": "#5a4636", "sale": viz - 0.3,
        "hijos": [txt("LO QUE VALÍAN: ALREDEDOR DE 1/5", 450, -46, 1000, qui8 - 0.2, 28, "papel", "imprenta")]},
       *dato("≈ 5 500 000 DE PESOS", "AÑOS 1840 · LA MAYOR PARTE EN ADELANTOS", 1250, 400, viz + 0.6, w=1000, size=56)]
s08 = {"capas": celdas(g8a, g8b),
       "camara": [cam(gib8 - 0.6, 1, 1.4), cam(ent8 - 0.4, 0, 1.6)],
       "sfx": [{"en": e + 0.1, "nombre": "tic", "volumen": 0.25} for e in (due, con8, com, ade8)],
       "rotulos": [rot(gib8, "ficha", ["ANTONY GIBBS & SONS", "CONSIGNATARIO PRINCIPAL · 1842–1861"], 0, 0, hasta=cla - 0.3),
                   rot(FIN(s, 6) + 0.1, "tira", ["1846: EL GOBIERNO ORDENA INVESTIGAR", "SUS COMISIONES · Q, p. 168", "MONTANÉ & CO., SOCIO DE GIBBS · V, n. 42"], 0, 0, hasta=cla - 0.3),
                   rot(cla + 1.4, "cita", "«Las condiciones de este contrato son tan extraordinarias…»", 0, 0, pie="CLAY · PRÉSTAMO DE 850 000 DÓLARES DE GIBBS Y MONTANÉ · Q, p. 167", hasta=cla + 9.0),
                   rot(qui8 + 0.6, "tira", "«UN DESCUENTO DE ALREDEDOR DE 80 POR CIENTO DEL VALOR NOMINAL»", 0, 0, hasta=viz - 0.3),
                   rot(viz, "ficha", ["CATALINA VIZCARRA", "INVESTIGADORA · ECONOMÍA (PUCP), 2011"], 0, 0, hasta=ent8 - 0.4),
                   rot(may + 0.6, "tira", ["CUBRIERON «UN DÉCIMO DE LOS", "REQUERIMIENTOS PRESUPUESTARIOS» · V, p. 23"], 0, 0, hasta=may + 4.9)]}

# ───────── s09 · El arreglo de 1849, la cuenta y el balance ─────────
s = "s09"
(vie, cas9, fir, mit9, tre9, cas_, pre9, dup, cue9, col9, ind9, pas, alg, lf9, pec, vol, exc9, lam, lon9, pil9, gar, gua9, pro) = (
    W(s, 0, "deuda vieja"), W(s, 1, "castilla"), W(s, 2, "firmó"), W(s, 3, "mitad"), W(s, 4, "tres millones"), W(s, 5, "casa"), W(s, 6, "premio"), W(s, 7, "duplicaron"),
    W(s, 8), W(s, 9, "colonia"), W(s, 10, "independencia"), W(s, 11), W(s, 12), W(s, 16, "la fuente"), W(s, 17), W(s, 18), W(s, 19), W(s, 20, "la mar"),
    W(s, 21), W(s, 22), W(s, 23), W(s, 24), W(s, 25))   # v4: tres frases nuevas (13 a 15) corren el resto
g9a = [*ruta(0.0, corte=0.0, cose=fir + 0.2),
       papel(["DECRETO · ENERO DE 1842", "LA MITAD DEL GUANO", "PARA LOS BONISTAS"], 420, 300, 300, 0.4, size=24, tacha=vie + 0.6, recreacion="arriba-der"),
       medallon(MEDALLON["castilla"], 960, 820, 220, cas9, etiqueta=eti(["RAMÓN CASTILLA", "PRESIDENTE · 1845–1851"], cas9 + 0.3, "der", hasta=mit9))]
g9b = tablero(mit9 - 1.0, (19, []), (5, [{"en": tre9, "n": 10, "dura": 2.0}])) + [
       {"tipo": "caja", "x": 960, "y": 560, "w": 660, "h": 330, "color": OSCURO, "en": tre9, "entra": "cae", "dura": 0.4, "sale": cas_ - 0.4,
        "hijos": [txt(["PRINCIPAL: £1 759 100", "INTERESES ATRASADOS: £1 854 700"], 330, 70, 640, tre9 + 0.4, 28, "papel", "imprenta"),
                  txt("TOTAL: £3 613 800", 330, 175, 640, tre9 + 1.4, 48, AMARILLO, "titulo"),
                  txt(["CASI EL DOBLE DE LO PRESTADO", "(£1 816 000)"], 330, 265, 640, tre9 + 2.0, 28, "ocre", "imprenta")]}]
g9c = [mesa(),
       img(CARTA_MURRIETA, 1300, 480, 360, cas_, entra="cae", piso=True,
           hijos=[txt("«PREMIO»", 190, 300, 340, pre9, 52, "rojo", "libro", peso="solemne", dura=0.8)],
           etiqueta=eti(["CRISTÓBAL DE MURRIETA & CO.", "«DE DUDOSO PRESTIGIO» · Q, p. 178"], cas_ + 0.4, "abajo", hasta=dup + 0.6)),
       txt(["COMISIONADOS:", "JOAQUÍN JOSÉ DE OSMA", "FELIPE BARREDA", "ASISTIDOS POR FRANCISCO DE RIVERO"], 520, 520, 700, cas_ + 0.8, 32, "papel", "imprenta")]
BASE_X0, ESCALA = 360, 85  # barras de la cuenta: 10 = gasto del Estado (850 px)
g9d = [pizarra(), tiza("LA CUENTA · CUADRO A.7, p. 551", 960, 110, 1300, cue9, 40, alinea="centro"),
       {"tipo": "caja", "x": BASE_X0 + 10 * ESCALA, "y": 470, "w": 4, "h": 420, "color": "tiza", "en": cue9 + 0.6, "entra": "aparece", "sombra": False},
       txt("GASTO DEL ESTADO = 10", BASE_X0 + 10 * ESCALA, 230, 600, cue9 + 0.8, 30, "papel", "imprenta"),
       {"tipo": "barra", "x": BASE_X0 + 4 * ESCALA / 2, "y": 380, "w": 4 * ESCALA, "h": 70, "valor": 100, "llena": col9 + 0.4, "en": col9, "color": AMARILLO, "fondo": "#2c3a33"},
       txt("COLONIA TARDÍA, 1810–1820: 4", BASE_X0 + 350, 320, 700, col9 + 0.3, 30, "papel", "imprenta", alinea="izquierda"),
       {"tipo": "barra", "x": BASE_X0 + 14 * ESCALA / 2, "y": 570, "w": 14 * ESCALA, "h": 70, "valor": 100, "llena": ind9 + 1.2, "en": ind9, "color": CORAL, "fondo": "#2c3a33"},
       txt("INDEPENDENCIA TEMPRANA, 1821–1829: 14", BASE_X0 + 450, 510, 900, ind9 + 0.3, 30, "papel", "imprenta", alinea="izquierda"),
       tiza("INCLUYE COSTOS INDIRECTOS: CONTRABANDO E INVERSIÓN PERDIDA", 960, 720, 1600, pas, 32, alinea="centro"),
       txt("CUADRO A.3 · MILLONES DE PESOS POR DÉCADA: 1820–1829: 27 · 1830–1839: 22 · 1840–1849: 25", 960, 900, 1700, pas + 2.0, 28, "ocre", "mono")]
FILAS = [("OFICIALES PREMIADOS", "NINGUNO REGISTRADO", alg + 0.8), ("KINDER", "SIN PLEITO EN 1826 («UN MAL MAYOR»)", alg + 1.6),
         ("LA FUENTE", "DESTITUIDO EN 1831 → MINISTRO DE HACIENDA EN 1843", lf9), ("ADUANEROS", "«RARA VEZ»", FIN(s, 18) + 0.1),
         ("OSMA, BARREDA Y RIVERO", "«CRECIENTE SOSPECHA», SIN SANCIÓN", FIN(s, 18) + 0.6)]
g9e = [pizarra(), tiza("CASO", 520, 110, 600, alg, 44, alinea="centro"), tiza("CASTIGO", 1360, 110, 700, alg, 44, alinea="centro"),
       {"tipo": "caja", "x": 960, "y": 520, "w": 3, "h": 760, "color": "tiza", "en": alg, "entra": "aparece", "sombra": False}]
for k, (caso, cast, en) in enumerate(FILAS):
    g9e += [tiza(caso, 520, 210 + k * 105, 760, en, 32, alinea="centro", foco=[{"en": en, "hasta": en + 1.6}]),
            tiza(cast, 1420, 210 + k * 105, 860, en + 0.4, 28, alinea="centro")]
g9e += [{"tipo": "caja", "x": 960, "y": 770, "w": 1600, "h": 3, "color": "ocre", "en": exc9, "entra": "izq", "dura": 0.5, "sombra": False},
        txt("LA MAR", 520, 840, 600, lam, 40, AMARILLO, "imprenta"),
        txt(["DEVOLVIÓ OCUCAJE · «UNA ACCIÓN CORRECTA", "IGNORADA POR OTROS LÍDERES REPUBLICANOS»"], 1360, 850, 900, lam + 0.5, 28, AMARILLO, "imprenta")]
g9f = tablero(lon9 - 1.0, (19, []), (10, [])) + [
       papel("ARREGLADO · 1849", 1450, 640, 240, lon9 + 0.2, size=30, color="#6b4a2e", fuente="titulo", entra="crece", rot_=-5),
       img(ISLAS, 960, 180, 420, gua9 - 0.6, entra="aparece", sombra=False),
       {"tipo": "flecha", "puntos": [[860, 260], [700, 330], [620, 420]], "en": gua9, "dura": 1.6, "color": "ocre", "grosor": 4, "punteada": True, "punta": False, "peso": "solemne"}]
s09 = {"capas": celdas(g9a, g9b, g9c, g9d, g9e, g9f)
       + [velo(pro - 0.4), txt("PRÓXIMO EPISODIO · 1850", 960, 430, 900, pro, 30, "ocre", "mono", fija=True),
          txt("La deuda defraudada", 960, 530, 1300, pro + 0.3, 80, "papel", "libro", fija=True, peso="solemne", dura=0.8),
          txt("¿Y QUÉ PASÓ CUANDO SE PAGÓ LA DE ADENTRO?", 960, 680, 1300, pro + 2.0, 32, AMARILLO, "imprenta", fija=True)],
       "camara": [cam(mit9 - 1.0, 1, 1.4), cam(cas_ - 0.6, 2, 1.4), cam(cue9 - 0.6, 3, 1.4), cam(alg - 0.5, 4, 1.4), cam(lon9 - 1.0, 5, 1.6)],
       "sfx": [{"en": fir + 0.4, "nombre": "pluma", "volumen": 0.3}, {"en": pre9 + 0.2, "nombre": "sello", "volumen": 0.3},
               *[{"en": en + 0.1, "nombre": "lapiz", "volumen": 0.18} for *_, en in FILAS], {"en": lon9 + 0.3, "nombre": "sello", "volumen": 0.35}],
       "rotulos": [rot(vie + 0.6, "tira", ["«EL DECRETO NUNCA FUE CUMPLIDO»", "V, p. 22, n. 22"], 0, 0, hasta=vie + 3.8),
                   rot(cas9 + 1.2, "ficha", ["DOS COMISIONADOS", "NOMBRADOS EN DICIEMBRE DE 1848 · Q, p. 178"], 0, 0, hasta=mit9 - 1.0),
                   rot(cas9 + 0.6, "cita", "«revivir el crédito que la República perdió en Europa»", 0, 0,
                       pie="CASTILLA, SEGÚN V, pp. 22–23", hasta=cas9 + 5.6),
                   rot(fir, "ficha", ["LONDRES", "31 DE ENERO DE 1849"], 0, 0, hasta=mit9 - 1.0),
                   rot(mit9, "tira", "LA MITAD DEL GUANO VENDIDO EN GRAN BRETAÑA → BONISTAS", 0, 0, hasta=tre9 + 1.4),
                   rot(dup + 0.8, "tira", ["SEGÚN MENDIBURU, EN 1871: LOS TOMARON «A 33 Y LOS VENDIERON A 108»", "ACUSACIÓN DE UN RIVAL · Q, p. 179, n. 138"], 0, 0, hasta=dup + 7.4),
                   rot(pec, "tira", "PECULADO = ROBAR FONDOS PÚBLICOS A SU CARGO", 0, 0, hasta=FIN(s, 17) + 0.5),
                   rot(FIN(s, 17) + 0.6, "tira", ["LA FUENTE, 1843: «SE SOSPECHABA»", "QUE HUYÓ CON 23 000 DÓLARES · Q, p. 158"], 0, 0, hasta=FIN(s, 17) + 5.0)]}

# ═════════ A2 · el corcho (guion v4, bloques «Corcho:») ═════════
from PIL import Image as _PIL  # noqa: E402

CW, CH = 4160, 2160                 # el corcho en el mundo: celdas 0 a 2
IW, IH = CW - 2 * XL.MARCO, CH - 2 * XL.MARCO
TODO = (IW / 2, IH / 2, min(1920 / CW, 1080 / CH))
XL_TIPOS = {"corcho", "pieza", "relacion", "hilo", "acta", "mascota", "recorte", "sorpresa"}
REC = "compartido/imagenes/expediente/recortes/"
MAS = "compartido/imagenes/expediente/mascotas/"
RET = R3
PALETA_OCRE = "#c2a878"
_TAM = {}


def proporcion(src):
    """alto / ancho de una imagen (para anclar flechas y chinches)."""
    if src not in _TAM:
        with _PIL.open(PUB / src) as im:
            _TAM[src] = im.size
    w, h = _TAM[src]
    return h / w


def origen(src):
    proporcion(src)
    return list(_TAM[src])


def bw(bx, by):
    """Punto del tablero → mundo."""
    return bx + XL.MARCO, by + XL.MARCO


def tc(en, bx, by, esc, dura=1.2, peso="solemne"):
    """Cámara sobre el tablero, sin salirse del corcho."""
    x, y = bw(bx, by)
    mx, my = 960 / esc, 540 / esc
    x = min(max(x, mx), CW - mx) if CW > 2 * mx else CW / 2
    y = min(max(y, my), CH - my) if CH > 2 * my else CH / 2
    return {"en": round(en, 2), "dura": dura, "x": round(x, 1), "y": round(y, 1), "escala": round(esc, 3), "peso": peso, "log": True}


def corte(en, celda, x=960, y=540, escala=1.0):
    return {"en": round(en, 2), "dura": 0.034, "x": x + 2000 * celda, "y": y, "escala": escala, "peso": "natural"}


def caja_mundo(ex, pid):
    x, y, w, h = ex.cajas[pid]
    wx, wy = bw(x, y)
    return wx, wy, w, h


def entra(ex, en, pid, celda, dura=1.0, cuanto=0.85, x=960, y=540, escala=1.0):
    """Salida: la cámara entra `pesado` en la pieza y corta a la celda de la explicación."""
    wx, wy, w, h = caja_mundo(ex, pid)
    esc = min(1920 / w, 1080 / h) * cuanto
    return [{"en": round(en, 2), "dura": dura, "x": wx, "y": wy, "escala": round(esc, 3), "peso": "pesado", "log": True},
            corte(en + dura + 0.02, celda, x, y, escala)]


def vuelve(ex, en, pid, zona, dura=1.3, cuanto=0.85):
    """Vuelta: corte a la pieza llenando el cuadro y la cámara se abre `solemne` a la zona."""
    wx, wy, w, h = caja_mundo(ex, pid)
    esc = min(1920 / w, 1080 / h) * cuanto
    return [{"en": round(en, 2), "dura": 0.034, "x": wx, "y": wy, "escala": round(esc, 3), "peso": "natural"},
            tc(en + 0.08, *zona, dura=dura)]


def fotop(ex, id, pid, x, y, en, ancho=180, pie=None, rot=0.0, chinche="roja", silueta=False, **kw):
    """Foto de expediente desde el medallón del reparto (programación: recorte del medallón, DIRECCION_EXPEDIENTE §5)."""
    src = None if silueta else FOTO[pid]
    o = origen(src) if src else [1024, 1024]
    rc = {"cx": 0.5, "cy": 0.45, "ancho": 0.5}
    return ex.pieza(id, "foto", x, y, ancho, en, rot, (chinche, 0, None) if chinche else None, src=src, origen=o, recorte=rc, pie=pie, estilo="instantanea", **kw)


def imagen(ex, id, src, x, y, ancho, en, rot=0.0, chinche="roja", **kw):
    ch = None if chinche is None else (chinche, 0, None)
    return ex.pieza(id, "imagen", x, y, ancho, en, rot, ch, src=src, proporcion=proporcion(src), **kw)


def documento(ex, id, src, x, y, ancho, en, titulo, pie=None, rot=0.0, recreacion=False, chinche="crema"):
    """Un documento clavado: el papel (imagen) con su ficha a máquina pegada debajo (nombre del autor y fecha)."""
    imagen(ex, id, src, x, y, ancho, en, rot, chinche, **({"recreacion": "arriba-der"} if recreacion else {}))
    h = ancho * proporcion(src)
    ex.tarjeta(id + "-f", titulo, x, y + h / 2 + 28, ancho * 1.25, en + 0.25, pie=pie, tam=17, chinche=None)
    return id


def tarjeta(ex, id, texto, x, y, ancho, en, titulo=None, pie=None, chinche="crema", **kw):
    return ex.tarjeta(id, texto, x, y, ancho, en, titulo=titulo, pie=pie, chinche=(chinche, 0, None) if chinche else None, **kw)


def nota(ex, id, texto, x, y, ancho, en, chinche="verde"):
    return ex.nota(id, texto, x, y, ancho, en, chinche=(chinche, 0, None))


def recorte(ex, id, src, x, y, ancho, en, pega, rot=0.0):
    return ex.recorte(id, REC + src if "/" not in src else src, x, y, ancho, en, pega, rot)


def acta(ex, id, x, en, foto, nombre, cargo, filas, ancho=360, y=1915):
    """El acta chica en la fila de abajo. `filas` = [(etiqueta, valor, en, nota)]: valor vacío = pendiente."""
    def c(et, v, t, nota=None):
        d = {"etiqueta": et, "valor": v, "en": round(t, 2)}
        if nota:
            d["nota"] = nota
        return d
    datos = {"encabezado": "ACTA DEL EXPEDIENTE", "sub": "EP. 2 · SAQUEO PATRIOTA", "cps": 40,
             "foto": foto, "nombre": c(*nombre), "cargo": c(*cargo), "filas": [c(*f) for f in filas]}
    return ex.acta(id, x, y, ancho, en, datos)


def foto_acta(pid, silueta=False):
    if silueta or pid not in FOTO:
        return {"src": None, "ancho": 280, "estilo": "clip", "aspecto": 0.8}
    src = FOTO[pid]
    return {"src": src, "origen": origen(src), "recorte": {"cx": 0.5, "cy": 0.45, "ancho": 0.5}, "ancho": 280, "estilo": "clip", "aspecto": 0.8}


def fl(ex, id, de, a, tipo, texto, en, **kw):
    return ex.flecha(id, de, a, tipo, texto, en, **kw)


REPARTO = json.loads((AQUI.parent / "expediente" / "reparto.json").read_text(encoding="utf-8"))
FOTO = {p["id"]: p["imagen"]["ruta"] for p in REPARTO["personas"] if p.get("imagen") and p["imagen"].get("ruta") and not p.get("colectivo")}
FOTO["pezuela"], FOTO["la_serna"] = RET + "medallon-pezuela.png", RET + "medallon-la-serna.png"
MAPA = "videos/003-la-deuda-defraudada/imagenes/chatgpt/fondo-mapa-ruta-1825.png"
QUIROZ = "videos/001-el-hombre/imagenes/higgsfield/medallon-quiroz-b.png"

ex = XL.Expediente(celda=0)
ACTAS_X = {"monteagudo": 1530, "bolivar": 1915, "kinder": 2300, "la_fuente": 2685, "quiros": 3070, "comisionados": 3455, "la_mar": 3900}
ESC_IDS = ["s00", "s01", "s02", "s03", "s04", "s05", "s06", "s07", "s08", "s09"]
CAM, EXTRA, GRANDE = {}, {}, {}   # cámara sobre el corcho, capas de una escena (mundo o fijas) y actas grandes por escena


def quiroz(en, hasta):
    """El medallón de Quiroz con su ficha, en el carril de abajo y fuera del corcho (§14): el que investiga."""
    return [img(QUIROZ, 150, 930, 190, en, fija=True, entra="crece", peso="ligero", dura=0.45, sale=hasta),
            txt(["ALFONSO W. QUIROZ · HISTORIADOR", "HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)"], 270, 930, 900, en + 0.2, 28, "papel", "imprenta",
                fija=True, alinea="izquierda", respaldo=True, sale=hasta)]


# ───── el tablero del Ep. 1 (ya estaba: en = −1, en penumbra) ─────
ex.escena(0)
P1 = -1.0
tarjeta(ex, "e1-titulo", ["LA PLATA Y EL MERCURIO"], 620, 70, 470, P1, titulo="EP. 1", tam=24)
tarjeta(ex, "e1-preg", ["¿QUIÉN PODÍA PARARLO?"], 620, 300, 440, P1, tam=30, chinche="ocre")
imagen(ex, "e1-pagare", REC + "pagare.png", 270, 640, 300, P1)
tarjeta(ex, "e1-1822", ["1822 →"], 1080, 640, 170, P1, tam=30, chinche="crema")
fl(ex, "e1-f-credito", "e1-pagare", "e1-1822", "deuda", "CRÉDITO PÚBLICO, 1777", P1, escala=0.55)
tarjeta(ex, "e1-premio", ["PREMIO DEL VIRREY"], 700, 990, 380, P1, titulo="LA PIRÁMIDE DEL BOTÍN", tam=24, chinche="verde")
tarjeta(ex, "e1-huanca", ["HUANCAVELICA"], 200, 1300, 260, P1, tam=24)
tarjeta(ex, "e1-fundicion", ["LA FUNDICIÓN"], 720, 1300, 240, P1, tam=24)
fl(ex, "e1-f-pina", "e1-huanca", "e1-fundicion", "flujo", "PLATA PIÑA", P1, escala=0.55)   # la punta vacía: el cuervo del Ep. 1 se llevó el conito
tarjeta(ex, "e1-discurso", ["«DISCURSO» SECRETO", "JUAN Y ULLOA, 1749"], 250, 1600, 320, P1, tam=20)
imagen(ex, "e1-noticias", H5 + "libro-londres-1826.png", 560, 1610, 190, P1, chinche="ocre")
fotop(ex, "e1-pezuela", "pezuela", 880, 1080, P1, ancho=160, pie="PEZUELA")
fotop(ex, "e1-laserna", "la_serna", 880, 1500, P1, ancho=160, pie="LA SERNA")
fl(ex, "e1-f-depone", "e1-laserna", "e1-pezuela", "cargo", "LO DEPONE, 1821", P1, escala=0.5)
tarjeta(ex, "e1-cuadro", ["1810-19: 41 %", "PRIMERA FILA DEL CUADRO A.7", "SIGUE EN EL EP. 2"], 820, 1930, 400, P1, titulo="EL CUADRO DE QUIROZ", tam=19)
acta(ex, "e1-acta-ulloa", 300, P1, foto_acta("ulloa"), ("NOMBRE", "ANTONIO DE ULLOA", P1), ("CARGO", "GOBERNADOR DE HUANCAVELICA · 1758–1764", P1),
     [("QUÉ HIZO", "DENUNCIÓ A VEGA; ESCRIBIÓ EL «DISCURSO» CON JORGE JUAN", P1)], ancho=380, y=1930)
ex.continua("e1-acta-ulloa", "CONTINÚA EN EL EP. 2", P1)
E1 = [i for i in ex.orden]
for i in E1:
    if ex.piezas[i]["tipo"] != "relacion":
        ex.apaga(i, -0.6, 0.45, 0.01)
    else:
        ex.piezas[i].setdefault("apaga", []).append({"en": -0.6, "nivel": 0.5, "dura": 0.01})
tarjeta(ex, "e1-proximo", ["LONDRES, 1822", "SAQUEO PATRIOTA"], 1150, 1290, 230, P1, titulo="PRÓXIMO", tam=22, chinche="roja")


def ilumina(pid, en, hasta):
    """La pieza vieja se ilumina un instante (sube de la penumbra) y vuelve a la penumbra."""
    p = ex.piezas[pid]
    p.setdefault("apaga", []).extend([{"en": ex.g(en), "nivel": 1.0, "dura": 0.35}, {"en": ex.g(hasta), "nivel": 0.45, "dura": 0.5}])
    if p["tipo"] != "relacion":
        ex.foco(pid, en, hasta)


# ───────── s00 ─────────
s = "s00"
ex.escena(0)
lon0, preg0, dej0 = W(s, 0), W(s, 5), W(s, 4, "dejó")
ex.tacha("e1-proximo", 0.35)   # lo anunciado ya llegó: el corrector la marca (la tarjeta queda: el corcho acumula)
imagen(ex, "mapa", MAPA, 2750, 330, 880, 0.9, chinche="negra")   # la ruta Lima–Londres, arriba al centro del panel
imagen(ex, "contrato", CONTRATO, 3230, 1020, 230, lon0 + 0.1, chinche="negra")
tarjeta(ex, "contrato-f", ["LONDRES · OCTUBRE DE 1822"], 3230, 1205, 300, lon0 + 0.4, tam=19, chinche=None)
ex.sello("contrato", "IMPAGO · 1826", "apagado", preg0 - 0.4, ancho=200, y=0.55)
tarjeta(ex, "preg2", ["¿CÓMO NACE ENDEUDADO UN PAÍS", "QUE ACABA DE LIBERARSE?"], 1620, 300, 460, preg0 + 0.2, tam=24, chinche="ocre")
CAM[s] = [tc(0, 1150, 1290, 1.3, 0.01), tc(0.55, 2100, 1040, 0.62, 1.3, "pesado"), tc(lon0 - 0.3, 3230, 1080, 1.25, 1.0, "pesado"),
          *entra(ex, lon0 + 1.2, "contrato", BASE + 0, 1.2),
          *vuelve(ex, preg0 - 0.6, "contrato", (2420, 650, 0.78), 1.4)]

# ───────── s01 ─────────
s = "s01"
ex.escena(1)
cre1, ent1, segq1 = W(s, 2, "crédito"), W(s, 5), W(s, 3)
ilumina("e1-pagare", cre1, cre1 + 2.0)
imagen(ex, "erario", COFRE or G3 + "obj-50-cofre-caudales.png", 2700, 1000, 300, ent1 + 0.4, chinche="negra")
tarjeta(ex, "erario-f", ["EL ERARIO · ESTADO PERUANO"], 2700, 1165, 330, ent1 + 0.6, tam=19, chinche=None)
imagen(ex, "bonistas", BONO, 3560, 1020, 250, ent1 + 0.9, chinche="azul")
tarjeta(ex, "bonistas-f", ["LOS BONISTAS DE LONDRES"], 3560, 1150, 300, ent1 + 1.1, tam=19, chinche=None)
fl(ex, "f-bonistas", "bonistas", "erario", "deuda", "£1 200 000, 1822", ent1 + 1.8, lado=-1)
fl(ex, "f-credito", "e1-1822", "erario", "deuda", "+14 MILLONES DE PESOS", ent1 + 3.0, curva=0.08)
EXTRA[s] = quiroz(segq1 + 0.2, segq1 + 3.2)
CAM[s] = [tc(0, 1620, 400, 1.0, 0.01), *entra(ex, 0.3, "preg2", BASE + 0, 1.0, x=960, y=540),
          tc(cre1 - 0.6, 270, 640, 1.3, 0.034, "natural"), *entra(ex, cre1 + 1.4, "e1-pagare", BASE + 1, 0.9),
          *vuelve(ex, ent1 - 0.2, "erario", (2900, 900, 0.62), 1.5)]

# ───────── s02 ─────────
s = "s02"
ex.escena(2)
gue2, ent2, ind2, igl2, expu2, rea2, ofi2, pre2, ech2, saq2 = (W(s, 0), W(s, 2), W(s, 3), W(s, 4, "iglesias"), W(s, 5, "expulsaron"), W(s, 6),
                                                              W(s, 8, "oficiales"), W(s, 9, "premio"), W(s, 11, "echenique"), W(s, 13))
fotop(ex, "san_martin", "san_martin", 1450, 730, gue2 + 0.2, pie="SAN MARTÍN")
fotop(ex, "monteagudo", "monteagudo", 1700, 730, gue2 + 0.7, pie="MONTEAGUDO")
fl(ex, "f-sm-mont", "san_martin", "monteagudo", "cargo", "SU MINISTRO", gue2 + 1.5)
imagen(ex, "folleto", FOLLETO, 1420, 1000, 150, ind2 - 0.3, recreacion="arriba-der")
tarjeta(ex, "folleto-f", ["«ALGUNOS PERUANOS INDIGNADOS»", "FOLLETO MUNICIPAL, LIMA, 1822"], 1420, 1135, 260, ind2, tam=15, chinche=None)
imagen(ex, "iglesias", CALIZ or REC + "barra-plata.png", 1625, 1000, 150, igl2 + 0.2, chinche="ocre")
tarjeta(ex, "iglesias-f", ["LAS IGLESIAS"], 1625, 1110, 170, igl2 + 0.3, tam=18, chinche=None)
nota(ex, "elite", "LA ÉLITE COMERCIAL DE LIMA", 1825, 1010, 165, igl2 + 0.6)
fl(ex, "f-folleto", "folleto", "monteagudo", "denuncia", "«PAGAR A ESPÍAS»", igl2 + 1.4, lado=-1)
fl(ex, "f-mont-igl", "monteagudo", "iglesias", "despojo", "TESOROS DE IGLESIAS", igl2 + 2.6, rotulos=[{"texto": "SEGÚN EL FOLLETO", "pos": 0.62, "lado": 1}])
fl(ex, "f-sm-elite", "san_martin", "elite", "despojo", "EXPROPIA, 1821-1822", expu2 + 0.6, curva=-0.15)
fy = 0
acta(ex, "a-monteagudo", ACTAS_X["monteagudo"], expu2 + 1.2, foto_acta("monteagudo"),
     ("NOMBRE", "BERNARDO DE MONTEAGUDO", expu2 + 1.6), ("CARGO", "MINISTRO DE SAN MARTÍN · 1821–1822", expu2 + 2.0),
     [("QUÉ HIZO", "EXPROPIÓ A LA ÉLITE DE LIMA Y CONFISCÓ CAUDALES PARA REDES DE ESPÍAS", expu2 + 2.6),
      ("CUÁNTO", "SIN CIFRA EN EL LIBRO", expu2 + 4.2),
      ("LO DENUNCIÓ", "«ALGUNOS PERUANOS INDIGNADOS» · FOLLETO MUNICIPAL, 1822", expu2 + 4.8),
      ("A QUIÉN PERJUDICÓ", "LA ÉLITE COMERCIAL DE LIMA · LAS IGLESIAS (SEGÚN EL FOLLETO)", expu2 + 6.0),
      ("FUENTE", "Q, PP. 130–131, N. 4–5", expu2 + 7.2)])
ex.sello("a-monteagudo", "EXPULSADO DE LIMA · 1822", "tinta", expu2 + 7.8)
nota(ex, "realistas", "REALISTAS · FIELES AL REY", 2025, 1010, 165, ofi2 - 0.2)
recorte(ex, "se-vende", SE_VENDE or REC + "lupa.png", 2025, 1130, 120, ofi2 - 0.1, ofi2 + 1.2, rot=-4)
nota(ex, "premiados", "OFICIALES PREMIADOS", 2225, 1010, 165, ofi2 + 0.3, chinche="ocre")
fl(ex, "f-er-real", "erario", "realistas", "despojo", "CONFISCA ≈ 2 MILLONES", ofi2 + 1.0, curva=0.12)
fl(ex, "f-er-prem", "erario", "premiados", "flujo", "HACIENDAS COMO PREMIO", ofi2 + 2.2, lado=-1)
ilumina("e1-premio", pre2, pre2 + 2.4)
ex.hilo("h-premio", "e1-premio", "premiados", pre2 + 0.6, crudo=True)
fotop(ex, "echenique", "echenique", 2410, 990, ech2 + 0.1, ancho=115, pie="ECHENIQUE")
tarjeta(ex, "echenique-n", ["→ PRESIDENTE EN 1851 · EP. 3"], 2410, 1130, 190, ech2 + 0.9, tam=15, chinche=None)
tarjeta(ex, "titulo2", ["SAQUEO PATRIOTA"], 1620, 80, 470, saq2 + 2.6, titulo="EP. 2", tam=24, chinche="roja")
GRANDE[s] = "a-monteagudo"
CAM[s] = [tc(0, 1600, 760, 1.25, 0.01), tc(gue2 + 1.6, 1600, 820, 1.15, 1.0, "natural"),
          *entra(ex, ent2 - 0.2, "monteagudo", BASE + 0, 1.0),
          *vuelve(ex, ind2 - 0.4, "folleto", (1700, 900, 1.0), 1.2),
          *entra(ex, expu2 + 0.6, "a-monteagudo", 3, 0.6),
          *vuelve(ex, rea2 - 1.0, "a-monteagudo", (1800, 1300, 0.62), 1.0),
          *entra(ex, rea2 - 0.1, "realistas", BASE + 2, 0.8),
          *vuelve(ex, ofi2 - 0.5, "premiados", (1700, 1000, 0.62), 1.2),
          tc(ech2 - 0.3, 2400, 1150, 1.2, 1.0, "natural"),
          tc(saq2 + 2.5, 1620, 300, 0.95, 1.4)]

# ───────── s03 ─────────
s = "s03"
ex.escena(3)
may3, bol3, conf3, mil3b, suc3, ade3b, ent3b = W(s, 0), W(s, 1), W(s, 2), W(s, 4, "recompensó"), W(s, 5, "sucre"), W(s, 6), W(s, 9)
documento(ex, "tudor", CARTA, 1960, 470, 150, may3 + 0.2, ["WILLIAM TUDOR", "CÓNSUL DE EE. UU., 1824"], recreacion=True)
fotop(ex, "bolivar", "bolivar", 1960, 730, bol3 + 0.3, pie="BOLÍVAR")
fl(ex, "f-tudor", "tudor", "bolivar", "denuncia", "«INVASORES»", bol3 + 1.0, lado=-1)
nota(ex, "congreso", "CONGRESO · 1826", 2215, 470, 150, mil3b + 0.2, chinche="azul")
fl(ex, "f-bol-real", "bolivar", "realistas", "despojo", "CONFISCA EN EL CALLAO", mil3b + 1.0, curva=0.1)
fl(ex, "f-bol-igl", "bolivar", "iglesias", "despojo", "PLATA DE LAS IGLESIAS", mil3b + 1.6, curva=-0.1)
fl(ex, "f-congreso", "congreso", "bolivar", "dinero", "+1 MILLÓN DE PESOS", mil3b + 2.8, lado=-1)
acta(ex, "a-bolivar", ACTAS_X["bolivar"], mil3b + 3.0, foto_acta("bolivar"),
     ("NOMBRE", "SIMÓN BOLÍVAR", mil3b + 3.3), ("CARGO", "DICTADOR, CABEZA DE LA CAMPAÑA FINAL · 1824–1826", mil3b + 3.7),
     [("QUÉ HIZO", "CONFISCÓ BIENES EN EL CALLAO Y TOMÓ LA PLATA DE LAS IGLESIAS PARA EL EJÉRCITO", mil3b + 4.2,
       "CON SU MINISTRO SÁNCHEZ CARRIÓN, QUE «RECIBIÓ VARIAS PROPIEDADES»"),
      ("CUÁNTO", "RECOMPENSA DEL CONGRESO: + 1 000 000 DE PESOS (1826)", mil3b + 6.2, "≈ 115 MILLONES DE SOLES DE HOY*"),
      ("LO DENUNCIÓ", "WILLIAM TUDOR, CÓNSUL DE EE. UU., 1824: «INVASORES»", mil3b + 7.4),
      ("A QUIÉN PERJUDICÓ", "LOS REALISTAS · LAS IGLESIAS · UN ERARIO EN «EXTREMA PENURIA»", mil3b + 8.4),
      ("FUENTE", "Q, PP. 133–135", mil3b + 9.4)])
ex.sello("a-bolivar", "RECOMPENSADO · 1826", "ocre", mil3b + 9.9)
fotop(ex, "sucre", "sucre", 2215, 740, suc3 + 0.3, ancho=160, pie="SUCRE")
fl(ex, "f-bol-suc", "bolivar", "sucre", "parentesco_negocio", "SU FIEL MARISCAL", suc3 + 0.9, escala=0.55)
ilumina("e1-laserna", suc3 + 1.0, suc3 + 3.0)
ex.hilo("h-laserna", "e1-laserna", "sucre", suc3 + 1.2, crudo=True)
nota(ex, "gente", "LA GENTE COMÚN", 2335, 1290, 150, ent3b - 0.2, chinche="crema")
fl(ex, "f-elite-er", "elite", "erario", "deuda", "PRÉSTAMOS SIN PAGAR", ent3b + 0.4, curva=-0.12)
fl(ex, "f-gente-er", "gente", "erario", "dinero", "PAGARÁN MÁS CARO", ent3b + 1.4, lado=-1)
tarjeta(ex, "resp2", ["LO TOMADO EN NOMBRE DE", "LA PATRIA SE VOLVIÓ DEUDA"], 1620, 470, 420, FIN(s, 9) - 0.6, tam=21, chinche=None)
GRANDE[s] = "a-bolivar"
CAM[s] = [tc(0, 1960, 520, 1.2, 0.01), *entra(ex, may3 + 0.2, "tudor", BASE + 0, 0.8),
          *vuelve(ex, bol3 - 0.3, "bolivar", (1990, 700, 1.15), 1.0),
          *entra(ex, conf3 - 0.4, "bolivar", BASE + 1, 0.8),
          *vuelve(ex, mil3b - 0.2, "congreso", (2000, 800, 0.85), 1.0),
          *entra(ex, mil3b + 2.9, "a-bolivar", 3, 0.6),
          *vuelve(ex, suc3 - 0.4, "a-bolivar", (2150, 800, 1.0), 0.9),
          *entra(ex, ade3b - 0.6, "erario", BASE + 2, 0.8),
          *vuelve(ex, ent3b - 0.2, "erario", (2200, 900, 0.7), 1.3),
          tc(FIN(s, 9) + 0.5, 1900, 900, 0.5, 2.0)]   # el corcho completo de la primera parte (la mitad de Lima)

# ───────── s04 ─────────
s = "s04"
ex.escena(4)
ya4, env4, kin4, bon4, neg4, imp4, rag4, acu4, lf4 = (W(s, 0), W(s, 1, "enviados"), W(s, 2, "kinder"), W(s, 3), W(s, 5, "negocios"), W(s, 6),
                                                      W(s, 7), W(s, 8, "acusaron"), W(s, 10, "la fuente"))
fotop(ex, "enviados", "garcia_del_rio", 3050, 720, env4 + 0.2, ancho=170, pie="LOS DOS ENVIADOS")
fotop(ex, "paroissien", "paroissien", 3090, 760, env4 + 0.5, ancho=140, rot=5, chinche=None)
fotop(ex, "kinder", "kinder", 3380, 720, kin4 + 0.3, pie="KINDER")
fl(ex, "f-sm-env", "san_martin", "enviados", "cargo", "ENVIADO A LONDRES", FIN(s, 2) + 0.3, curva=0.06)
fl(ex, "f-kin-er", "kinder", "erario", "dinero", "SOLO 75 DE CADA 100", FIN(s, 2) + 1.3, lado=-1)
acta(ex, "a-kinder", ACTAS_X["kinder"], FIN(s, 2) + 1.8, foto_acta("kinder"),
     ("NOMBRE", "THOMAS KINDER", FIN(s, 2) + 2.0), ("CARGO", "BANQUERO DE LONDRES, CONTRATISTA DE LOS PRÉSTAMOS · 1822–1826", FIN(s, 2) + 2.3),
     [("QUÉ HIZO", "ENTREGABA 75 DE CADA 100 LIBRAS", FIN(s, 2) + 2.8), ("CUÁNTO", "", 0), ("LO DENUNCIÓ", "", 0), ("A QUIÉN PERJUDICÓ", "", 0),
      ("FUENTE", "Q, PP. 137–138, N. 25", FIN(s, 2) + 3.4)])
fl(ex, "f-par-kin", "enviados", "kinder", "parentesco_negocio", "NEGOCIOS PRIVADOS", neg4 + 0.2, escala=0.55, curva=-0.25)
ex.foco("f-sm-env", neg4 + 0.2, imp4 + 1.5)
recorte(ex, "r-apreton", "apreton-manos.png", 3230, 560, 160, neg4 + 0.8, imp4 + 0.6, rot=-6)
fotop(ex, "riva", "riva_aguero", 1450, 1300, acu4 - 0.6, pie="RIVA-AGÜERO")
tarjeta(ex, "riva-n", ["ACUSADO: 100 000 PESOS + TIERRAS"], 1450, 1455, 230, acu4 + 0.6, tam=15, chinche=None)
fotop(ex, "la_fuente", "la_fuente", 1700, 1300, lf4, pie="LA FUENTE")
fl(ex, "f-er-riva", "erario", "riva", "dinero", "100 000 + TIERRAS", FIN(s, 10) + 0.3, estado="acusada", segunAcusacion="SEGÚN LA ACUSACIÓN", curva=0.18)
fl(ex, "f-lf-riva-c", "la_fuente", "riva", "cargo", "LO DEPONE, 1823", FIN(s, 10) + 0.6, lado=-1)
fl(ex, "f-lf-riva-d", "la_fuente", "riva", "denuncia", "«DILAPIDACIÓN»", FIN(s, 10) + 2.0, curva=0.35)
acta(ex, "a-la_fuente", ACTAS_X["la_fuente"], FIN(s, 10) + 2.4, foto_acta("la_fuente"),
     ("NOMBRE", "ANTONIO GUTIÉRREZ DE LA FUENTE", FIN(s, 10) + 2.6), ("CARGO", "GENERAL · DEPUSO A RIVA-AGÜERO EN 1823", FIN(s, 10) + 2.9),
     [("QUÉ HIZO", "ACUSÓ A RIVA-AGÜERO DE «ESPANTOSA DILAPIDACIÓN»", FIN(s, 10) + 3.3), ("CUÁNTO", "", 0), ("LO DENUNCIÓ", "", 0),
      ("A QUIÉN PERJUDICÓ", "", 0), ("FUENTE", "Q, P. 138, N. 27", FIN(s, 10) + 3.9)])
ex.cartulina("quiros", "FRANCISCO QUIRÓS (CON S)", "SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822–1825", 3930, 720, 240, FIN(s, 10) + 3.5, variante="b")
ex.apaga("quiros", FIN(s, 10) + 4.0, 0.5, 0.6)
CAM[s] = [tc(0, 2750, 330, 1.6, 0.01), *entra(ex, ya4 + 0.2, "mapa", BASE + 0, 0.8),
          *vuelve(ex, env4 + 0.1, "enviados", (3200, 760, 1.15), 1.0),
          tc(FIN(s, 2) + 0.2, 2800, 900, 0.62, 1.2),
          *entra(ex, bon4 - 0.2, "bonistas", BASE + 1, 0.7),
          *vuelve(ex, neg4 - 0.5, "kinder", (3200, 760, 1.1), 1.0),
          *entra(ex, imp4 + 1.6, "riva", BASE + 3, 0.8),
          *vuelve(ex, lf4 - 0.2, "la_fuente", (1650, 1250, 1.0), 1.0),
          tc(FIN(s, 10) + 1.5, 2400, 1300, 0.55, 1.6)]

# ───────── s05 ─────────
s = "s05"
ex.escena(5)
ene5, kin5b, ofi5b, bol5b, tre5, sue5, ent5b, pq5 = W(s, 0), W(s, 2), W(s, 4, "oficiales"), W(s, 5, "se desplomó"), W(s, 6, "treinta"), W(s, 7), W(s, 9), W(s, 11)
fotop(ex, "robertson", "robertson", 3680, 720, ene5 + 0.6, pie="ROBERTSON")
tarjeta(ex, "robertson-n", ["AGENTE DEL PERÚ · COMISIÓN: 2 %", "POR SU CONEXIÓN CON PROCTOR,", "AGENTE DE KINDER EN LIMA"], 3700, 900, 280, ene5 + 1.0, tam=14, chinche=None)
ex.piezas["f-bonistas"]["datos"]["rotulos"] = [{"texto": "£616 000, 1825", "pos": 0.7, "lado": -1, "en": ex.g(FIN(s, 1) + 0.3)}]
fl(ex, "f-er-rob", "erario", "robertson", "dinero", "COMISIÓN DEL 2 %", FIN(s, 1) + 0.9, curva=-0.12)
fl(ex, "f-rob-kin", "robertson", "kinder", "parentesco_negocio", "CONTRATA CON KINDER", FIN(s, 1) + 2.2, escala=0.55)
nota(ex, "of-bol", "OFICIALES DEL EJÉRCITO DE BOLÍVAR", 2135, 1290, 160, ofi5b + 0.6, chinche="azul")
fl(ex, "f-er-ofb", "erario", "of-bol", "dinero", "PAGOS EXAGERADOS", ofi5b + 1.2, curva=0.1)
tarjeta(ex, "mapa-impago", ["IMPAGO · 1826"], 2860, 380, 200, bol5b + 0.8, tam=22, chinche="roja")
ilumina("e1-noticias", tre5 + 1.2, tre5 + 4.4)
ilumina("e1-acta-ulloa", tre5 + 1.6, tre5 + 4.4)
ex.piezas["e1-acta-ulloa"]["datos"]["continua"]["tachaEn"] = ex.g(tre5 + 2.6)
recorte(ex, "r-exclama", "exclamacion.png", 2620, 190, 90, tre5 + 0.6, tre5 + 1.6)
documento(ex, "olmedo", CARTA, 3920, 1080, 140, sue5 + 0.2, ["OLMEDO Y PAREDES", "LONDRES, 1826"], recreacion=True)
nota(ex, "diplo", "LOS DIPLOMÁTICOS EN LONDRES · ITURREGUI", 3930, 1330, 150, sue5 + 0.8, chinche="crema")
fl(ex, "f-dip-er", "diplo", "erario", "deuda", "SUELDOS IMPAGOS", FIN(s, 8) + 0.3, curva=0.1)
fl(ex, "f-olm-kin", "olmedo", "kinder", "denuncia", "NO DEVUELVE LOS BONOS", FIN(s, 8) + 1.3, curva=0.15)
for i, (v, t, n) in enumerate([("£1 816 000 CONTRATADAS; LLEGÓ LA MITAD", 2.0, "≈ 1040 MILLONES DE SOLES DE HOY*"),
                               ("OLMEDO Y PAREDES, LONDRES, 1826", 3.0, None), ("EL ERARIO · LOS BONISTAS", 3.6, None)]):
    ex.campo("a-kinder", i + 1, v, FIN(s, 8) + t)
    if n:
        ex.piezas["a-kinder"]["datos"]["filas"][i + 1]["nota"] = n
tarjeta(ex, "preg-mitad", ["¿CON QUÉ IBA A PAGAR EL PERÚ?", "¿QUIÉN IBA A COBRAR POR ARREGLAR LA DEUDA?"], 2750, 560, 470, pq5 + 0.1, tam=21, chinche="ocre")
GRANDE[s] = "a-kinder"
CAM[s] = [tc(0, 3600, 760, 1.15, 0.01), tc(FIN(s, 1) + 0.2, 3000, 850, 0.7, 1.2),
          *entra(ex, kin5b - 0.6, "mapa", BASE + 0, 0.8),
          *vuelve(ex, ofi5b + 0.2, "of-bol", (2400, 1100, 0.9), 1.0),
          *entra(ex, W(s, 5) - 0.6, "erario", BASE + 2, 0.8),
          tc(bol5b + 0.4, 2750, 380, 1.3, 0.034, "natural"),
          *entra(ex, bol5b + 1.4, "mapa", BASE + 2, 0.6),
          tc(FIN(s, 6) + 0.3, 700, 1650, 1.0, 0.034, "natural"), tc(FIN(s, 6) + 0.6, 900, 1500, 0.8, 1.2),
          *vuelve(ex, sue5 - 0.3, "olmedo", (3700, 1150, 1.0), 1.0),
          *entra(ex, FIN(s, 8) + 1.6, "a-kinder", 3, 0.6),
          *entra(ex, ent5b - 0.6, "erario", BASE + 4, 0.6),
          *vuelve(ex, pq5 - 0.4, "preg-mitad", (3100, 800, 0.55), 1.5)]

# ───────── s06 ─────────
s = "s06"
ex.escena(6)
cue6, wit6, tie6, doc6, ent6b = W(s, 1, "cónsul"), W(s, 4), W(s, 9), W(s, 10, "doscientos"), W(s, 12)
documento(ex, "ricketts", FOLIO, 1400, 1580, 120, cue6 + 0.2, ["CHARLES RICKETTS", "CÓNSUL BRITÁNICO EN LIMA"])
imagen(ex, "contrab", REC + "barra-plata.png", 1595, 1580, 150, cue6 + 0.6, chinche="ocre")
tarjeta(ex, "contrab-f", ["LOS CONTRABANDISTAS"], 1595, 1680, 200, cue6 + 0.8, tam=16, chinche=None)
fl(ex, "f-ric-con", "ricketts", "contrab", "denuncia", "$27 000 000 EN PLATA", FIN(s, 3) + 0.4, escala=0.5)
documento(ex, "witt", DIARIO, 1800, 1590, 170, wit6, ["HEINRICH WITT", "COMERCIANTE ALEMÁN · DIARIO"], recreacion=True)
ex.cartulina("gibbs", "ANTONY GIBBS & SONS", "CASA INGLESA · MONTANÉ & CO.", 2020, 1590, 220, FIN(s, 8) + 0.2, variante="a")
fl(ex, "f-witt-gibbs", "witt", "gibbs", "flujo", "DESPACHO DE $60 000", FIN(s, 8) + 0.8, escala=0.5)
recorte(ex, "r-pluma", "pluma-tintero.png", 1800, 1450, 100, FIN(s, 8) + 1.0, FIN(s, 8) + 1.9, rot=8)
ilumina("e1-f-pina", FIN(s, 8) + 0.8, FIN(s, 8) + 2.4)
ex.hilo("h-pina", "e1-fundicion", "contrab", FIN(s, 8) + 1.2, crudo=True)
documento(ex, "barrere", FOLIO, 1930, 1260, 110, tie6 + 0.4, ["BARRÈRE · DIPLOMÁTICO", "FRANCÉS · 4 DE ABRIL DE 1831"])
fl(ex, "f-lf-con", "la_fuente", "contrab", "proteccion", "PROTEGE EL CONTRABANDO", doc6 - 0.6, escala=0.5)
fl(ex, "f-er-lf", "erario", "la_fuente", "dinero", "FORTUNA DE ≥ 200 000", doc6 + 0.4, curva=-0.15)
ex.exagera("la_fuente", doc6 + 1.6, 2)
fl(ex, "f-bar-lf", "barrere", "la_fuente", "denuncia", "INFORME DE 1831", FIN(s, 11) + 0.3, escala=0.5)
for i, (campo, v, t, n) in enumerate([("cargo", "GENERAL · PREFECTO DE AREQUIPA, FINES DE LOS AÑOS VEINTE", 0.4, None)]):
    ex.campo("a-la_fuente", campo, v, FIN(s, 11) + t)
for i, (v, t, n) in enumerate([("UNA FORTUNA DE AL MENOS 200 000 PESOS", 0.9, "≈ 23 MILLONES DE SOLES DE HOY*"), ("BARRÈRE, DIPLOMÁTICO FRANCÉS, 1831", 1.8, None),
                               ("EL ERARIO", 2.4, None)]):
    ex.campo("a-la_fuente", i + 1, v, FIN(s, 11) + t)
    if n:
        ex.piezas["a-la_fuente"]["datos"]["filas"][i + 1]["nota"] = n
ex.piezas["a-la_fuente"]["datos"]["filas"][0]["valor"] = "PROTEGÍA EL CONTRABANDO Y DESVIABA FONDOS (SEGÚN BARRÈRE); ACUSÓ A RIVA-AGÜERO DE «DILAPIDACIÓN»"
nota(ex, "aduaneros", "LOS ADUANEROS", 2415, 1580, 140, ent6b + 0.6, chinche="crema")
fl(ex, "f-er-adu", "erario", "aduaneros", "castigo", "PENA RARA VEZ APLICADA", ent6b + 1.2, estado="tachada", tachaEn=ent6b + 3.4, curva=-0.1)
CAM[s] = [tc(0, 1600, 1550, 1.15, 0.01), *entra(ex, W(s, 2) - 0.4, "ricketts", BASE + 0, 0.8),
          *vuelve(ex, FIN(s, 3) + 0.1, "ricketts", (1600, 1550, 1.15), 0.9),
          *entra(ex, wit6 + 0.6, "witt", BASE + 1, 0.8),
          *vuelve(ex, FIN(s, 8) + 0.1, "gibbs", (1700, 1450, 0.75), 1.0),
          *entra(ex, W(s, 8) - 0.8, "witt", BASE + 2, 0.6),
          *vuelve(ex, tie6 - 0.2, "la_fuente", (2000, 1400, 0.95), 1.0),
          tc(FIN(s, 11) + 0.2, 2250, 1400, 0.75, 1.2),
          tc(ent6b + 0.4, 2000, 1350, 0.62, 1.6)]

# ───────── s07 ─────────
s = "s07"
ex.escena(7)
isl7, nov7b, una7, soc7, nov7c, pic7, cin7, fue7, vid7, ent7b = (W(s, 0), W(s, 2), W(s, 3), W(s, 5, "socio"), W(s, 6, "noventa"), W(s, 8), W(s, 8, "cincuenta"),
                                                                 W(s, 9), W(s, 10, "vidal"), W(s, 12))
imagen(ex, "islas", ISLAS, 2620, 1590, 230, isl7 + 0.3, chinche="verde")
tarjeta(ex, "islas-f", ["ISLAS GUANERAS"], 2620, 1690, 200, isl7 + 0.5, tam=16, chinche=None)
fotop(ex, "gamarra", "gamarra", 2560, 1290, nov7b + 0.4, ancho=150, pie="GAMARRA")
fotop(ex, "castilla", "castilla", 2800, 1290, nov7b + 1.0, ancho=150, pie="CASTILLA")
fl(ex, "f-gam-cas", "gamarra", "castilla", "cargo", "MINISTRO DE HACIENDA", FIN(s, 2) + 0.3, escala=0.5)
imagen(ex, "c-guano", CONTRATO, 2800, 1590, 100, una7 + 0.2, chinche="negra")
ex.piezas["quiros"]["mueve"] = [{"en": ex.g(soc7 + 0.2), "dura": 0.9, "x": 3500, "y": 360, "peso": "natural"},
                                {"en": ex.g(soc7 + 1.1), "dura": 1.3, "x": 2980, "y": 1700, "peso": "pesado"}]
ex.foco("quiros", soc7, soc7 + 3.0)
ex.cajas["quiros"] = (2980, 1700, 240, ex.cajas["quiros"][3])
fl(ex, "f-qui-kin", "quiros", "kinder", "parentesco_negocio", "SOCIOS EN LONDRES", soc7 + 2.4, escala=0.5, curva=0.1)
fl(ex, "f-qui-rob", "quiros", "robertson", "parentesco_negocio", "", soc7 + 2.6, escala=0.45, curva=0.05)
fl(ex, "f-gam-qui", "gamarra", "quiros", "contrato", "GUANO: 9 AÑOS, 1840", soc7 + 3.0, escala=0.5, curva=0.3)
fl(ex, "f-qui-er", "quiros", "erario", "dinero", "SOLO 90 000 PESOS", nov7c + 0.2, escala=0.55, curva=-0.12)
recorte(ex, "r-saco", "saco-guano.png", 2700, 1450, 110, nov7c + 0.5, nov7c + 1.6, rot=-5)
ex.tacha("c-guano", FIN(s, 7) + 0.3)
documento(ex, "pickett", FOLIO, 3230, 1600, 100, pic7 + 0.2, ["J. C. PICKETT", "LIMA, 27 DE NOV. DE 1841"], recreacion=True)
fl(ex, "f-pic-qui", "pickett", "quiros", "denuncia", "GANANCIA ≥ 50 %", cin7 + 0.6, escala=0.5)
recorte(ex, "r-sobre", "sobre-apreton.png", 3120, 1560, 100, fue7 + 0.3, FIN(s, 9) - 0.2, rot=4)
recorte(ex, "q-cadena", REC + "cadena-oro.png", 2900, 1775, 90, FIN(s, 9) - 0.3, FIN(s, 9) + 0.2)
recorte(ex, "q-lentes", REC + "lentes-oscuros.png", 3070, 1628, 70, FIN(s, 9) - 0.2, FIN(s, 9) + 0.3)
fotop(ex, "vidal", "vidal", 3420, 1680, vid7 + 0.2, ancho=130, pie="VIDAL")
tarjeta(ex, "vidal-n", ["MEMORIA ESCRITA EN 1855", "EL AGENTE: LUCAS FONSECA"], 3640, 1690, 190, vid7 + 0.8, tam=14, chinche=None)
fl(ex, "f-fon-vid", "quiros", "vidal", "dinero", "SOBORNO OFRECIDO", FIN(s, 10) + 0.2, estado="no_paso", escala=0.5, curva=-0.2)
acta(ex, "a-quiros", ACTAS_X["quiros"], ent7b + 0.6, foto_acta("quiros", silueta=True),
     ("NOMBRE", "FRANCISCO QUIRÓS (CON S)", ent7b + 0.9), ("CARGO", "CAPITALISTA · SOCIO DE KINDER Y ROBERTSON EN LONDRES, 1822–1825", ent7b + 1.2),
     [("QUÉ HIZO", "RECIBIÓ CON TRES FRANCESES EL PRIMER CONTRATO DEL GUANO: VENTA EN EUROPA POR NUEVE AÑOS", ent7b + 1.8),
      ("CUÁNTO", "PAGÓ 90 000 PESOS EN CUOTAS · GANANCIA EN INGLATERRA ≥ 50 % (PICKETT)", ent7b + 3.6, "≈ 10 MILLONES DE SOLES DE HOY*"),
      ("LO DENUNCIÓ", "PICKETT, DIPLOMÁTICO DE EE. UU., 1841 · VIDAL (MEMORIA DE 1855)", ent7b + 5.0),
      ("A QUIÉN PERJUDICÓ", "EL ERARIO", ent7b + 6.2), ("FUENTE", "Q, P. 154, N. 69; PP. 165, 167", ent7b + 6.8)])
ex.sello("a-quiros", "SIN PENA REGISTRADA", "apagado", ent7b + 7.6)
GRANDE[s] = "a-quiros"
EXTRA[s] = [{"tipo": "sorpresa", "fija": True, "en": round(cin7 + 1.2, 2), "datos": {"dura": 1.4, "fondo": "ocre"}}]
CAM[s] = [tc(0, 2640, 1560, 1.4, 0.01), *entra(ex, isl7 + 0.8, "islas", BASE + 0, 1.0),
          *vuelve(ex, nov7b - 0.3, "gamarra", (2700, 1400, 1.0), 1.0),
          *entra(ex, W(s, 3) - 0.2, "c-guano", BASE + 1, 0.6),
          tc(soc7 - 0.4, 3000, 1100, 0.5, 0.034, "natural"),   # el arco de Quirós: el corcho entero, la cámara quieta
          tc(nov7c - 0.3, 2900, 1450, 0.85, 1.2),
          tc(pic7 - 0.3, 3150, 1500, 0.95, 1.0),
          tc(cin7 + 2.7, 3000, 1450, 1.0, 0.034, "natural"),   # vuelta seca de la sorpresa a la cifra
          *entra(ex, vid7 - 0.3, "vidal", BASE + 2, 0.6),
          *vuelve(ex, FIN(s, 10) - 0.2, "vidal", (3300, 1450, 0.9), 0.8),
          *entra(ex, ent7b + 0.4, "a-quiros", 3, 0.6),
          *vuelve(ex, ent7b + 8.6, "a-quiros", TODO, 1.6)]

# ───────── s08 ─────────
s = "s08"
ex.escena(8)
gib8b, cla8, ent8b = W(s, 6, "gibbs"), W(s, 8), W(s, 12)
fl(ex, "f-er-gibbs", "erario", "gibbs", "contrato", "CONSIGNATARIO 1842-61", FIN(s, 6) + 0.3, escala=0.5, curva=0.12)
nota(ex, "funcion", "FUNCIONARIOS DE SUCESIVOS GOBIERNOS", 2480, 1415, 130, FIN(s, 6) + 0.9, chinche="crema")
fl(ex, "f-gib-fun", "gibbs", "funcion", "dinero", "SOBORNOS", FIN(s, 6) + 1.5, escala=0.5)
documento(ex, "clay", FOLIO, 2225, 1570, 100, cla8 + 0.2, ["JOHN RANDOLPH CLAY", "LIMA, 11 DE ENERO DE 1848"], recreacion=True)
fl(ex, "f-clay-gib", "clay", "gibbs", "denuncia", "«EXTRAORDINARIAS»", FIN(s, 9) + 0.2, escala=0.5)
recorte(ex, "r-papeles", "papeles-deuda.png", 2230, 1440, 110, FIN(s, 9) + 0.5, FIN(s, 9) + 1.5, rot=-6)
fl(ex, "f-gib-er", "gibbs", "erario", "deuda", "ADELANTOS: 1 % AL MES", ent8b + 0.4, escala=0.55, curva=-0.2)
recorte(ex, "r-bolsa", "bolsa-monedas.png", 2440, 1190, 100, ent8b + 0.8, ent8b + 1.7)
tarjeta(ex, "gibbs-cont", ["CONTINÚA EN EL EP. 4"], 2020, 1715, 190, ent8b + 6.0, tam=15, chinche="negra", papel="#e6dcf3")
# el cuervo (§4, §16): se posa en la ficha de Gibbs, ladea la cabeza, mira a cámara, baja a la bolsa y se lleva una moneda
gx, gy = bw(2020, 1500)
c0 = ent8b + 2.2
EXTRA[s] = [
    img(MAS + "cuervo/cuervo-chinche-frente.png", gx, gy - 120, 120, c0, entra="aparece", sombra=False, sale=c0 + 1.3),
    img(MAS + "cuervo/cuervo-ladeado.png", gx, gy - 120, 105, c0 + 1.3, entra="corte", sombra=False, sale=c0 + 2.6),
    img(MAS + "cuervo/cuervo-picotea-moneda.png", *bw(2420, 1215), 200, c0 + 2.6, entra="corte", sombra=False, sale=c0 + 3.5),
    img(MAS + "cuervo/cuervo-vuela-moneda.png", *bw(2420, 1170), 220, c0 + 3.5, entra="corte", sombra=False,
        mueve=[{"en": c0 + 3.6, "dura": 1.2, "x": bw(3400, 700)[0], "y": bw(3400, 700)[1], "peso": "tenso"}], sale=c0 + 4.8)]
CAM[s] = [tc(0, 2300, 1500, 1.0, 0.01), *entra(ex, 0.3, "gibbs", BASE + 0, 0.8),
          *vuelve(ex, gib8b - 0.3, "gibbs", (2250, 1500, 1.05), 1.0),
          *entra(ex, cla8 + 1.0, "clay", BASE + 1, 0.6),
          *vuelve(ex, FIN(s, 9) - 0.1, "clay", (2300, 1450, 1.05), 0.8),
          *entra(ex, W(s, 10) - 0.3, "erario", BASE + 1, 0.6),
          *vuelve(ex, ent8b - 0.2, "gibbs", (2350, 1380, 1.0), 1.0),
          tc(c0 + 5.0, 1900, 1150, 0.62, 1.6)]   # el corcho completo de la tercera parte (Lima)

# ───────── s09 ─────────
s = "s09"
ex.escena(9)
(vie9, cas9b, fir9, mit9b, cas9c, pre9b, dup9, cue9b, alg9, kin9, mal9, can9, lf9b, vol9, exc9b, lam9b, lon9b, gua9b, pro9) = (
    W(s, 0), W(s, 1, "castilla"), W(s, 2, "firmó"), W(s, 3, "mitad"), W(s, 5, "casa"), W(s, 6, "premio"), W(s, 7, "duplicaron"), W(s, 8), W(s, 12),
    W(s, 13), W(s, 14, "mal mayor"), W(s, 15, "canje"), W(s, 16), W(s, 18, "ministro"), W(s, 19), W(s, 20), W(s, 21), W(s, 24), W(s, 25))
tarjeta(ex, "castilla-n", ["PRESIDENTE · 1845–1851"], 2820, 1440, 170, cas9b + 0.3, tam=14, chinche=None)
imagen(ex, "comis", REC + "cuerpo-levita.png", 3520, 1380, 120, cas9b + 0.8, chinche="crema")
recorte(ex, "comis-cabeza", BONO, 3520, 1265, 110, cas9b + 0.9, cas9b + 1.6, rot=-4)
tarjeta(ex, "comis-f", ["COMISIONADOS: OSMA · BARREDA", "ASISTIDOS POR RIVERO"], 3520, 1530, 240, cas9b + 1.2, tam=14, chinche=None)
fl(ex, "f-cas-com", "castilla", "comis", "cargo", "COMISIONADO, 1848", cas9b + 2.0, escala=0.5, curva=-0.1)
tarjeta(ex, "mapa-cose", ["ARREGLADO · 31 DE ENERO DE 1849"], 3020, 110, 320, fir9 + 0.4, tam=18, chinche="ocre")
fl(ex, "f-er-bon", "erario", "bonistas", "flujo", "MITAD DEL GUANO", mit9b + 0.5, escala=0.5, curva=0.25)
ex.piezas["f-bonistas"]["datos"]["rotulos"].append({"texto": "£3 613 800, 1849", "pos": 0.35, "lado": -1, "en": ex.g(FIN(s, 4) - 0.3)})
ex.cartulina("murrieta", "CRISTÓBAL DE MURRIETA & CO.", "«DE DUDOSO PRESTIGIO»", 3180, 1380, 240, cas9c + 0.4, variante="b")
fl(ex, "f-com-mur", "comis", "murrieta", "contrato", "ELIGE A MURRIETA", cas9c + 1.2, escala=0.5)
fl(ex, "f-mur-com", "murrieta", "comis", "dinero", "«PREMIO» NO REVELADO", pre9b + 0.6, escala=0.5, curva=0.4)
recorte(ex, "r-sobre2", "sobre-apreton.png", 3350, 1270, 100, pre9b + 0.8, pre9b + 1.8)
recorte(ex, "c-cadena", REC + "cadena-oro.png", 3520, 1340, 90, FIN(s, 7) + 0.6, FIN(s, 7) + 1.1)
recorte(ex, "c-lentes", REC + "lentes-oscuros.png", 3520, 1262, 80, FIN(s, 7) + 0.8, FIN(s, 7) + 1.3)
documento(ex, "mendiburu", FOLIO, 3900, 1560, 100, FIN(s, 7) + 1.6, ["MENDIBURU, 1871", "«A 33 Y LOS VENDIERON A 108»"], recreacion=True)
fl(ex, "f-men-com", "mendiburu", "comis", "denuncia", "«A 33 Y A 108»", FIN(s, 7) + 2.4, escala=0.5)
acta(ex, "a-comis", ACTAS_X["comisionados"], FIN(s, 7) + 2.6, foto_acta("osma"),
     ("NOMBRE", "JOAQUÍN JOSÉ DE OSMA · FELIPE BARREDA", FIN(s, 7) + 2.8), ("CARGO", "COMISIONADOS DEL PERÚ PARA LA CONVERSIÓN · 1848–1849", FIN(s, 7) + 3.1),
     [("QUÉ HIZO", "ELIGIERON A MURRIETA, «DE DUDOSO PRESTIGIO», EN UN CONTRATO CON UN «PREMIO» NO REVELADO PARA ELLOS", FIN(s, 7) + 3.5),
      ("CUÁNTO", "COMISIÓN EN BONOS NUEVOS, CON UN BENEFICIO QUE «MÁS QUE DUPLICARON»", FIN(s, 7) + 5.0),
      ("LO DENUNCIÓ", "MENDIBURU, EN EL BORRADOR DE UNA CARTA DE 1871", FIN(s, 7) + 6.0),
      ("A QUIÉN PERJUDICÓ", "EL ERARIO", FIN(s, 7) + 6.8), ("FUENTE", "Q, PP. 178–179, N. 138", FIN(s, 7) + 7.2)])
EXTRA[s] = quiroz(cue9b, cue9b + 4.0)
ilumina("e1-cuadro", cue9b + 1.0, alg9 + 1.0)
tarjeta(ex, "cuenta", ["COLONIA TARDÍA, 1810–1820: 4 DE CADA 10", "INDEPENDENCIA TEMPRANA, 1821–1829: 14 DE CADA 10"], 1150, 1780, 330, alg9 - 0.4, titulo="LA CUENTA · CUADRO A.7",
        tam=13, chinche="ocre")
ex.hilo("h-cuadro", "e1-cuadro", "cuenta", alg9 - 0.2, crudo=True)
# la lluvia de sellos
ex.foco("a-monteagudo", alg9 + 0.3, alg9 + 1.1)
ex.foco("a-bolivar", alg9 + 0.6, alg9 + 1.4)
ex.sello("a-kinder", "SIN PENA REGISTRADA", "apagado", mal9 + 0.4)
ex.campo("a-kinder", 4, "«UN LITIS QUE DEBE REPUTARSE COMO UN MAL MAYOR» · OLMEDO Y PAREDES, 1826 · LITIS = PLEITO", mal9 + 0.8)
fl(ex, "f-olm-kin-c", "olmedo", "a-kinder", "castigo", "NO LO LLEVAN A JUICIO", mal9 + 1.4, estado="tachada", tachaEn=mal9 + 2.6, escala=0.5, curva=0.15)
ex.sello("a-comis", "SIN PENA REGISTRADA", "apagado", can9 + 0.3)
ex.sello("a-la_fuente", "DESTITUIDO · 1831", "tinta", lf9b + 1.2)
fl(ex, "f-er-lf-c", "erario", "a-la_fuente", "castigo", "DESTITUIDO, 1831", lf9b + 1.6, escala=0.5, curva=0.1)
ex.sello("a-la_fuente", "→ MINISTRO DE HACIENDA · 1843", "ocre", vol9 + 0.4)
ex.campo("a-la_fuente", 4, "EN EL GOBIERNO DE VIDAL · «SE SOSPECHABA» QUE HUYÓ CON 23 000 DÓLARES (P. 158)", vol9 + 0.8)
ex.sello("premiados", "SIN PENA REGISTRADA", "apagado", FIN(s, 18) + 1.0, ancho=170)
ex.sello("aduaneros", "PENA «RARA VEZ» APLICADA", "apagado", FIN(s, 18) + 1.8, ancho=160)
ex.foco("a-quiros", FIN(s, 18) + 2.4, FIN(s, 18) + 3.6)
acta(ex, "a-la_mar", ACTAS_X["la_mar"], exc9b + 0.2, foto_acta("la_mar"),
     ("NOMBRE", "JOSÉ DE LA MAR", exc9b + 0.4), ("CARGO", "MILITAR DE LA INDEPENDENCIA · PRESIDENTE DESDE 1827", exc9b + 0.7),
     [("QUÉ HIZO", "DEVOLVIÓ A SU LEGÍTIMO PROPIETARIO LA HACIENDA OCUCAJE CON QUE LO PREMIARON", lam9b + 0.2),
      ("QUÉ LE PASÓ", "«UNA ACCIÓN CORRECTA IGNORADA POR OTROS LÍDERES REPUBLICANOS»", lam9b + 2.8), ("FUENTE", "Q, P. 146, N. 48", lam9b + 4.0)], ancho=320)
ex.sello("a-la_mar", "DEVOLVIÓ LA HACIENDA", "ocre", FIN(s, 20) + 0.6)
fl(ex, "f-lamar", "a-la_mar", "a-la_mar", "flujo", "DEVOLVIÓ OCUCAJE", FIN(s, 20) + 1.2, de_pt=[3900, 1790], a_pt=[4050, 1660], escala=0.45)
for pid, txt_, t in [("a-la_fuente", "CONTINÚA EN EL EP. 3", 0.3), ("a-bolivar", "CONTINÚA EN EL EP. 4", 0.7)]:
    ex.continua(pid, txt_, gua9b + t)
tarjeta(ex, "ech-cont", ["CONTINÚA EN EL EP. 3"], 2410, 1185, 160, gua9b + 1.1, tam=13, chinche="negra", papel="#e6dcf3")
GRANDE[s] = "a-comis"
CAM[s] = [tc(0, 2750, 330, 1.6, 0.01), *entra(ex, 0.4, "mapa", BASE + 0, 0.8),
          *vuelve(ex, cas9b + 0.1, "castilla", (3200, 1100, 0.7), 1.2),
          *entra(ex, mit9b - 0.8, "erario", BASE + 1, 0.6),
          *vuelve(ex, FIN(s, 4) + 0.2, "bonistas", (3200, 900, 0.75), 1.0),
          *entra(ex, cas9c - 0.3, "murrieta", BASE + 2, 0.6),
          *vuelve(ex, pre9b + 0.3, "murrieta", (3500, 1350, 1.05), 0.9),
          *entra(ex, FIN(s, 7) + 2.4, "a-comis", 3, 0.6),
          *entra(ex, cue9b - 0.4, "e1-cuadro", BASE + 3, 0.6),
          *vuelve(ex, alg9 - 0.5, "cuenta", (2700, 1880, 0.55), 1.2),
          # la lluvia de sellos: la cámara va de acta en acta (solo brilla el que cae) y al final se abre a la fila entera
          tc(mal9 - 0.3, ACTAS_X["kinder"], 1880, 1.7, 1.0, "natural"),
          tc(can9 - 0.4, ACTAS_X["comisionados"], 1880, 1.7, 0.9, "natural"),
          tc(lf9b + 0.4, ACTAS_X["la_fuente"], 1880, 1.7, 0.9, "natural"),
          tc(FIN(s, 18) + 0.6, 2320, 1250, 1.1, 1.0, "natural"),
          tc(FIN(s, 18) + 2.3, 2650, 1830, 0.75, 1.0, "solemne"),
          tc(exc9b - 0.2, ACTAS_X["la_mar"], 1860, 1.6, 1.0, "natural"),
          tc(FIN(s, 20) + 1.4, 2700, 1800, 0.62, 1.4, "solemne"),
          *entra(ex, lon9b - 0.3, "erario", BASE + 5, 0.6),
          tc(gua9b + 0.4, *TODO, dura=0.034, peso="natural"), tc(gua9b + 0.5, TODO[0], TODO[1], TODO[2] * 1.02, 3.0, "solemne")]


# ───────── las mascotas (DIRECCION_EXPEDIENTE §4, §14, §16) ─────────
# El cuervo vive en el corcho: posado en una chinche cerca de lo que se mira, quieto, y reacciona una vez (≤ 1,5 s) después de
# que termina de escribirse un rótulo, nunca mientras se escribe. No aparece en las ESC 2 y 3 (la gente común, las iglesias,
# los realistas, el silencio) ni cerca de una nota de perjudicados. Función de tono de cada aparición en MASCOTAS (revisión A2).
MASCOTAS = []


def cuervo(k, bx, by, desde, hasta, reacciones=(), funcion="mantiene", alto=120):
    ex.escena(k)
    poses = [(desde, "chinche-frente")]
    for t, pose in reacciones:
        poses += [(t, pose, {"cabecea": 1}), (t + 1.4, "chinche-frente")]
    ex.mascota("cuervo", bx, by, alto, poses, en=desde, enChinche=True)
    ex.extra[-1][1]["sale"] = round(hasta, 2)
    MASCOTAS.append((ESC_IDS[k], "cuervo", round(desde, 1), round(hasta, 1), [p for _, p in reacciones], funcion))


def gato(k, bx, by, desde, hasta, poses, funcion, alto=150):
    ex.escena(k)
    ex.mascota("gato", bx, by, alto, poses, en=desde)
    ex.extra[-1][1]["sale"] = round(hasta, 2)
    MASCOTAS.append((ESC_IDS[k], "gato", round(desde, 1), round(hasta, 1), [p[1] for p in poses], funcion))


cuervo(0, 3420, 905, preg0 - 0.2, 99, [(preg0 + 1.6, "ladeado")], "mantiene: mira el contrato recién sellado y el tablero queda quieto")
cuervo(1, 2900, 860, ent1 + 0.2, 99, [(ent1 + 2.6, "ladeado")], "mantiene: gira hacia la primera flecha, del cofre a los bonistas")
cuervo(4, 3530, 600, FIN("s04", 2) + 0.2, 99, [(imp4 + 0.4, "ladeado")], "potencia: ladea la cabeza ante «negocios privados»")
gato(5, 720, 1790, tre5 + 0.8, sue5 - 0.4, [(tre5 + 0.8, "orejas-abajo"), (tre5 + 2.4, "reojo")],
     "relaja: el gato baja las orejas ante los bonos a 30 y mira de reojo el libro de 1826 (sin víctimas en cuadro)")
cuervo(6, 1560, 1180, doc6 + 1.0, 99, [(doc6 + 2.2, "ladeado")], "potencia: mira la cadena que se le pega a La Fuente")
cuervo(9, 3700, 1700, can9 - 0.4, 99, [(can9 + 0.9, "ladeado")], "mantiene: mira caer el sello de los comisionados")
MASCOTAS += [("s07", "gato", round(cin7 + 1.2, 1), round(cin7 + 2.6, 1), ["sorpresa sobre ocre"], "potencia: el robo asombra hasta al ladrón (90 000 pesos por nueve años)"),
             ("s08", "cuervo", round(c0, 1), round(c0 + 4.8, 1), ["chinche-frente", "ladeado", "picotea-moneda", "vuela-moneda"],
              "relaja: respiro después del pico; se lleva una moneda de la bolsa de los adelantos (travesura)")]


# ═════════ armado de cada escena ═════════
A1 = {"s00": s00, "s01": s01, "s02": s02, "s03": s03, "s04": s04, "s05": s05, "s06": s06, "s07": s07, "s08": s08, "s09": s09}
# s09: el libro mayor CASO / CASTIGO del A1 (g9e) lo reemplaza la lluvia de sellos en la fila de actas del corcho
_fuera = {id(c) for c in g9e}   # las capas de g9e ya están movidas a su celda (mover cambia en el lugar): se quitan, no se vuelven a mover
A1["s09"]["capas"] = [c for c in s09["capas"] if id(c) not in _fuera]
ES_SALIDA = lambda c: c["x"] > 2000 * BASE - 1000   # noqa: E731


def camara(sid, k):
    """Las tomas del corcho (CAM) y, dentro de cada salida, las del A1 que pasan de un grupo a otro."""
    mias = sorted(CAM[sid], key=lambda c: c["en"])
    ventanas, abierta = [], None
    for c in mias:
        if ES_SALIDA(c) and abierta is None:
            abierta = c["en"] + c["dura"]
        elif not ES_SALIDA(c) and abierta is not None:
            ventanas.append((abierta, c["en"]))
            abierta = None
    if abierta is not None:
        ventanas.append((abierta, 1e9))
    del_a1 = [c for c in A1[sid].get("camara", []) if any(a + 0.1 < c["en"] < b - 0.2 for a, b in ventanas)]
    return sorted(mias + del_a1, key=lambda c: c["en"])


DOCS_RECREACION = {PERIODICO, CARTA, DIARIO, HOJA_LEY, CARTA_MURRIETA, FOLLETO, CONTRATO}


def marcar_recreacion(capas):
    """§14: todo papel generado con IA que lleva encima un texto real (cita, título o fecha de la fuente) lleva RECREACIÓN.
    En las salidas, los papeles de la galería que llevan escrito un texto de la fuente (o su fecha en la etiqueta)."""
    for c in capas:
        if c.get("tipo") == "imagen" and c.get("src") in DOCS_RECREACION and (c.get("hijos") or c.get("etiqueta")):
            c["recreacion"] = "arriba-der"
        marcar_recreacion(c.get("hijos", []))


def escena_a2(k, sid):
    corcho = ex.capa(k, x_mundo=CW / 2)
    corcho["w"], corcho["h"], corcho["y"] = CW, CH, CH / 2
    capas = [corcho]
    if sid in GRANDE:
        g = ex.acta_grande(GRANDE[sid], 2000 * 3 + 960)
        g["datos"]["chinche"] = None
        capas = mover([mesa(0.5)], 2000 * 3) + capas + [g]
    marcar_recreacion(A1[sid]["capas"])
    capas += A1[sid]["capas"] + EXTRA.get(sid, [])
    props = {**A1[sid], "capas": capas, "camara": camara(sid, k), "sfx": A1[sid].get("sfx", []) + ex.sonidos(k)}
    corcho_inicio = props["camara"][0]
    props["inicio"] = {"x": corcho_inicio["x"], "y": corcho_inicio["y"], "escala": corcho_inicio["escala"]}
    return props


# ───────── el video ─────────
ESC = [
    ("s00", "gancho: Londres, 1822", 3, "de «la independencia trajo libertad» a «también trajo una deuda mal hecha»"),
    ("s01", "nacer debiendo", 2, "de «un país nuevo empieza de cero» a «empieza con deudas de la colonia y de la guerra»"),
    ("s02", "saqueo patriota", 3, "de «los libertadores» a «los libertadores también expropiaron y repartieron»"),
    ("s03", "lo tomado se vuelve deuda", 4, "de «lo que se llevaron se perdió» a «lo pagará después la gente común, y más caro»"),
    ("s04", "el primer préstamo", 3, "de «el préstamo era la salida» a «los que lo negociaron hacían negocio propio»"),
    ("s05", "el segundo préstamo y el impago", 4, "de «llegó el dinero» a «llegó la mitad, los diplomáticos terminaron siendo acreedores y la deuda quedó sin pagar»"),
    ("s06", "la plata que se iba por mar", 3, "de «el problema era la deuda» a «la riqueza también salía, con autoridades que lo protegían»"),
    ("s07", "un tesoro de excremento", 5, "de «no hay con qué pagar» a «hay con qué, y el primer contrato va a un antiguo socio del banquero de los préstamos»"),
    ("s08", "la década de los adelantos", 3, "de «el guano es del Estado» a «el Estado lo empeña antes de venderlo»"),
    ("s09", "el arreglo de 1849 y el balance", 3, "de «se arregla Londres» a «se arregla, los comisionados cobran, caen los sellos y casi ninguno es una pena; la deuda de adentro sigue ahí»"),
]
INTENCION = {
    "s00": "el episodio abre en el corcho como lo dejó el Ep. 1: la tarjeta PRÓXIMO se marca y la cámara pasa al panel nuevo, vacío",
    "s02": "la palabra del episodio, SAQUEO PATRIOTA, a pantalla completa y quieta; después queda clavada como título del panel",
    "s03": "el único silencio del episodio, después de «y más cara»: la pila de adentro termina de crecer y nada se mueve",
    "s07": "el pico: la ficha de Quirós es la única pieza que cruza el corcho, de Londres a Lima, con la cámara abierta y quieta",
    "s09": "la lluvia de sellos: la fila de actas es la columna de las penas; de ocho sellos, dos son una pena",
}
COLA = {"s09": 10.0, "s02": 2.4, "s05": 2.0, "s00": 2.0, "s07": 1.6, "s08": 1.6}
AJ_G3 = {"brillo": 1.0, "contraste": 0.97, "saturacion": 0.86, "tono": -4, "sepia": 0.14}
escenas = []
for k, (sid, sec, intens, cambio) in enumerate(ESC):
    props = escena_a2(k, sid)
    ajustar_fuentes([c for c in props["capas"] if c.get("tipo") not in XL_TIPOS], G3, AJ_G3)
    for r in props.get("rotulos", []):
        if r["forma"] == "cita":
            r["x"], r["ancho"] = 960, 1500
    a_carriles(props.get("rotulos", []), V.total(sid) + 5)
    props.setdefault("fondo", "#1c1b19")
    e = {"id": sid, "seccion": sec, "componente": "Mesa", "duracion_s": V.dur(sid), "cola_s": COLA.get(sid, 1.6),
         "intensidad": intens, "cambio": cambio, "transicion_salida": "corte", "beats_ajustados": True, "beats": {},
         "intencion": INTENCION.get(sid, ""), "props": props, "audio": {"musica": {"archivo": f"{sid}-a2.mp3", "nivel": 0.34}, "duck_db": -15}}
    if V.voz_respiros(sid):
        e["voz_respiros"] = V.voz_respiros(sid)
    if RETRASO.get(sid):
        e["voz_retraso_s"] = RETRASO[sid]
    escenas.append(e)


def revisar_rotulos(sid, rotulos, fin):
    """LECCIONES 12 y 15: como máximo dos rótulos de fondo oscuro a la vez (uno por carril) y cada uno, 17 caracteres por segundo."""
    abajo = [r for r in rotulos if r["forma"] in ("ficha", "tira", "pie")]
    for r in abajo:
        a, b = r["en"], r.get("hasta", fin)
        juntos = [o for o in abajo if o is not r and o["en"] < b and o.get("hasta", fin) > a and o["en"] <= a]
        if len(juntos) >= 2:
            print(f"  ! {sid}: tres rótulos a la vez en {a:.1f} s: {r['texto']}")
    for r in rotulos:
        n = sum(len(x) for x in (r["texto"] if isinstance(r["texto"], list) else [r["texto"]]))
        if r.get("hasta", fin) - r["en"] < n / 17 - 0.05:
            print(f"  ! {sid}: «{str(r['texto'])[:40]}» dura {r.get('hasta', fin) - r['en']:.1f} s y pide {n / 17:.1f} s")


for e in escenas:
    revisar_rotulos(e["id"], e["props"].get("rotulos", []), V.total(e["id"]) + e["cola_s"] + RETRASO.get(e["id"], 0))
escenas[3]["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
escenas[3]["beats"] = {"sil_desde": round(FIN("s03", 8) + 0.05, 2), "sil_hasta": round(W("s03", 9) - 0.1, 2)}
video = {
    "id": "002-saqueo-patriota", "titulo": "Ep. 2 · Saqueo patriota", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "¿Cómo nace endeudado un país que acaba de liberarse?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "pregunta-tardia", "motivo": "la pregunta central suena hacia los 0:32 (el corcho abre un segundo antes que la voz); el bucle se abre a los 4 s («el Perú ya firma su primer préstamo extranjero») (guion v4)"},
        {"regla": "paleta", "motivo": "la paleta de relaciones del expediente (once flechas, DIRECCION_EXPEDIENTE §8) y las ilustraciones de la galería del Ep. 3 y de Higgsfield, con un mismo grado de color; coral y amarillo sobre la madera, donde el rojo no se lee"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s02", "s05", "s09"], "motivo": "las preguntas del episodio, la palabra del episodio y las citas textuales se escriben mientras se dicen"},
        {"regla": "intensidad-plana", "motivo": "la curva es la del guion v4 (3·2·3·4·3·4·3·5·3·3): sube, baja y tiene un solo pico en la ESC 7"},
        {"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"},
        {"regla": "largo-silencio", "motivo": "respiros de montaje sin voz (hasta 6 s) para leer actas y flechas: manda DIRECCION_EXPEDIENTE §12 sobre LECCIONES n.º 3; la música sigue debajo"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("escenas.json del Ep. 2 (A2):", sum(len(e["props"]["capas"]) for e in escenas), "capas;",
      sum(len(e["props"]["capas"][0 if e["props"]["capas"][0]["tipo"] == "corcho" else 1].get("hijos", [])) for e in escenas), "piezas de corcho en total por escena sumadas")
print("duración estimada:", round(sum(V.total(e["id"]) + e["cola_s"] + RETRASO.get(e["id"], 0) for e in escenas), 1), "s")
print(f"piezas con sustituto: {len(SUSTITUTOS)}", list(SUSTITUTOS))
(AQUI / "mascotas_A2.json").write_text(json.dumps([dict(zip(("escena", "mascota", "desde", "hasta", "poses", "funcion"), m)) for m in MASCOTAS],
                                                  ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
