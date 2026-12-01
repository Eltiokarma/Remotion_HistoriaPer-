"""Arma escenas.json del Ep. 2, Saqueo patriota (animatic A1, 1 de diciembre de 2026), con la Mesa ilustrada.

    python3 historia/videos/002-saqueo-patriota/animatic_construir.py

Sale de `guion-v3.md` (con las decisiones de Gerson del 1 de diciembre de 2026) y de `storyboard-v2.md`, sobre los tiempos
reales de la voz (`narracion_tiempos.json`). Modelo: el Ep. 1 (`005-…/animatic_construir.py`) y `scripts/mesa_lib.py`.
Sigue `videos/LECCIONES_ANIMATIC.md`: capas separadas y nada de máscaras; profundidad con motivo; etiquetas pegadas al
objeto, con jerarquía; rótulos de fondo oscuro en el carril de abajo; citas arriba; rojo solo sobre papel (sobre la madera,
coral o amarillo); textos de 30 px o más; sin ambientes; música continua.

Imágenes: la galería del Ep. 3 (`003-…/imagenes/chatgpt/` y `retratos/`), donde otro agente deja las piezas que faltan
(lista en `imagenes_ep2.md`). `pieza()` busca cada una por su nombre del inventario (`recursos/generar-ep1-a-ep4.json`) y,
si todavía no está, usa el sustituto que dice la revisión del manuscrito (o una silueta) y lo anota: al volver a correr
este script, lo que ya llegó entra solo. La lista de sustitutos se escribe en `sustitutos_A1.json`.
"""
import json
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PUB = AQUI.parent.parent / "public"
sys.path.insert(0, str(AQUI.parent.parent / "scripts"))
from mesa_lib import (Voz, a_carriles, ajustar_fuentes, cam, celdas, eti as _eti, fondo, img, libro as _libro,  # noqa: E402
                      medallon, rot, tiza, txt, vivo)

V = Voz(AQUI)
W, FIN = V.W, V.FIN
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
s00 = {"capas": celdas(g0a, g0b, g0c) + grande("¿Cómo nace endeudado un país que acaba de liberarse?", preg, size=58) + [nota_soles(mil + 0.6, abo)],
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
                   rot(FIN(s, 5), "ficha", ["SAYÁN, OCTUBRE DE 1821", "CAPITÁN JUAN DELGADO · 58 TESTIGOS", "CONFIRMAN LOS CARGOS · Q, p. 132"], 0, 0, hasta=FIN(s, 5) + 5.6),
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
g5c = [pizarra(), tiza("LA BOLSA DE LONDRES", 960, 120, 1000, bol5 - 0.6, 46, alinea="centro"),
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
       + grande(["¿Con qué iba a pagar?", "¿Quién iba a cobrar por arreglarla?"], pq, size=64) + [nota_soles(W(s, 0, "segundo"), bol5 - 0.6)],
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
    W(s, 8), W(s, 9, "colonia"), W(s, 10, "independencia"), W(s, 11), W(s, 12), W(s, 13, "la fuente"), W(s, 14), W(s, 15), W(s, 16), W(s, 17, "la mar"),
    W(s, 18), W(s, 19), W(s, 20), W(s, 21), W(s, 22))
g9a = [*ruta(0.0, corte=0.0, cose=fir + 0.2),
       papel(["DECRETO · ENERO DE 1842", "LA MITAD DEL GUANO", "PARA LOS BONISTAS"], 420, 300, 300, 0.4, size=24, tacha=vie + 0.6),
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
         ("LA FUENTE", "DESTITUIDO EN 1831 → MINISTRO DE HACIENDA EN 1843", lf9), ("ADUANEROS", "«RARA VEZ»", FIN(s, 15) + 0.1),
         ("OSMA, BARREDA Y RIVERO", "«CRECIENTE SOSPECHA», SIN SANCIÓN", FIN(s, 15) + 0.6)]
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
                   rot(pec, "tira", "PECULADO = ROBAR FONDOS PÚBLICOS A SU CARGO", 0, 0, hasta=FIN(s, 14) + 0.5),
                   rot(FIN(s, 14) + 0.6, "tira", ["LA FUENTE, 1843: «SE SOSPECHABA»", "QUE HUYÓ CON 23 000 DÓLARES · Q, p. 158"], 0, 0, hasta=FIN(s, 14) + 5.0)]}

# ───────── el video ─────────
ESC = [
    ("s00", "gancho: Londres, 1822", s00, 3, "de «la independencia trajo libertad» a «también trajo una deuda mal hecha»"),
    ("s01", "nacer debiendo", s01, 2, "de «un país nuevo empieza de cero» a «empieza con deudas de la colonia y de la guerra»"),
    ("s02", "saqueo patriota", s02, 3, "de «los libertadores» a «los libertadores también expropiaron y repartieron»"),
    ("s03", "lo tomado se vuelve deuda", s03, 4, "de «lo que se llevaron se perdió» a «lo pagará después la gente común, y más caro»"),
    ("s04", "el primer préstamo", s04, 3, "de «el préstamo era la salida» a «los que lo negociaron hacían negocio propio»"),
    ("s05", "el segundo préstamo y el impago", s05, 4, "de «llegó el dinero» a «llegó la mitad y la deuda quedó sin pagar»; abre la pregunta de la segunda mitad"),
    ("s06", "la plata que se iba por mar", s06, 3, "de «el problema era la deuda» a «la riqueza también salía, con autoridades que lo protegían»"),
    ("s07", "un tesoro de excremento", s07, 5, "de «no hay con qué pagar» a «hay con qué, y el primer contrato va a un antiguo socio del banquero»"),
    ("s08", "la década de los adelantos", s08, 3, "de «el guano es del Estado» a «el Estado lo empeña antes de venderlo»"),
    ("s09", "el arreglo de 1849, la cuenta y el balance", s09, 3, "de «se arregla Londres» a «los comisionados cobran, nadie paga y la deuda de adentro sigue ahí»"),
]
INTENCION = {
    "s02": "la palabra del episodio, SAQUEO PATRIOTA, a pantalla completa y quieta: conclusión del párrafo",
    "s03": "el único silencio del episodio, después de «y más cara»: la pila de adentro termina de crecer y nada se mueve",
    "s07": "yuxtaposición deliberada: la ficha de Quirós viaja de Londres, 1822–1825, al contrato de Lima, 1840, y las dos fechas brillan juntas",
}
COLA = {"s09": 10.0, "s02": 2.4, "s05": 2.0, "s00": 2.0}
AJ_G3 = {"brillo": 1.0, "contraste": 0.97, "saturacion": 0.86, "tono": -4, "sepia": 0.14}
escenas = []
for sid, sec, props, intens, cambio in ESC:
    ajustar_fuentes(props["capas"], G3, AJ_G3)
    for r in props.get("rotulos", []):
        if r["forma"] == "cita":
            r["x"], r["ancho"] = 960, 1500
    a_carriles(props.get("rotulos", []), V.dur(sid) + 5)
    props.setdefault("camara", [])
    props.setdefault("fondo", "#1c1b19")
    escenas.append({"id": sid, "seccion": sec, "componente": "Mesa", "duracion_s": V.dur(sid), "cola_s": COLA.get(sid, 1.6),
                    "intensidad": intens, "cambio": cambio, "transicion_salida": "corte", "beats_ajustados": True, "beats": {},
                    "intencion": INTENCION.get(sid, ""), "props": props, "audio": {"musica": {"archivo": f"{sid}-a1.mp3", "nivel": 0.34}, "duck_db": -15}})
def revisar_rotulos(sid, rotulos, fin):
    """LECCIONES 12 y 15: como máximo dos rótulos de fondo oscuro a la vez (uno por carril) y cada uno, 17 caracteres por segundo."""
    abajo = [r for r in rotulos if r["forma"] in ("ficha", "tira", "pie")]
    for r in abajo:
        a, b = r["en"], r.get("hasta", fin)
        juntos = [o for o in abajo if o is not r and o["en"] < b and o.get("hasta", fin) > a and o["en"] <= a]
        if len(juntos) >= 2:
            print(f"  ! {sid}: tres rótulos a la vez en {a:.1f} s: {r['texto']}")
    def ancho(r):
        lin = r["texto"] if isinstance(r["texto"], list) else [r["texto"]]
        return max(len(x) for x in lin) * (17.5 if r["forma"] == "tira" else 18.5) + 60
    for i, r in enumerate(abajo):
        for o in abajo[i + 1:]:
            if o["en"] < r.get("hasta", fin) and o.get("hasta", fin) > r["en"] and ancho(r) + ancho(o) > 1700:
                print(f"  ! {sid}: dos rótulos largos a la vez ({r['en']:.1f} s y {o['en']:.1f} s): {str(r['texto'])[:30]} / {str(o['texto'])[:30]}")
    for r in rotulos:
        n = sum(len(x) for x in (r["texto"] if isinstance(r["texto"], list) else [r["texto"]]))
        if r.get("hasta", fin) - r["en"] < n / 17 - 0.05:
            print(f"  ! {sid}: «{str(r['texto'])[:40]}» dura {r.get('hasta', fin) - r['en']:.1f} s y pide {n / 17:.1f} s")


for e in escenas:
    revisar_rotulos(e["id"], e["props"].get("rotulos", []), e["duracion_s"] + e["cola_s"])
escenas[3]["audio"]["silencio"] = {"desde_beat": "sil_desde", "hasta_beat": "sil_hasta"}
escenas[3]["beats"] = {"sil_desde": round(FIN("s03", 8) + 0.05, 2), "sil_hasta": round(W("s03", 9) - 0.1, 2)}
video = {
    "id": "002-saqueo-patriota", "titulo": "Ep. 2 · Saqueo patriota", "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1c1b19", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "¿Cómo nace endeudado un país que acaba de liberarse?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "pregunta-tardia", "motivo": "el bucle se abre a los 3 s («el Perú ya firma su primer préstamo extranjero»); la pregunta necesita antes la usura y el impago (guion v3)"},
        {"regla": "paleta", "motivo": "ilustraciones de la galería del Ep. 3 y de Higgsfield, con un mismo grado de color (Mesa); coral y amarillo sobre la madera, donde el rojo no se lee"},
        {"regla": "texto-repite-voz", "escenas": ["s00", "s02", "s05", "s09"], "motivo": "las preguntas del episodio, la palabra del episodio y las citas textuales se escriben mientras se dicen"},
        {"regla": "intensidad-plana", "motivo": "la curva es la del guion v3 (3·2·3·4·3·4·3·5·3·3): sube, baja y tiene un solo pico en la ESC 7; da 0,78 porque el episodio expone mecanismos y reserva el contraste para el silencio, la pregunta de la ESC 5 y el arco de Quirós"},
        {"regla": "estados-musica", "motivo": "animatic: música provisional de la biblioteca del canal, continua (LECCIONES_ANIMATIC, 21)"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
(AQUI / "sustitutos_A1.json").write_text(json.dumps(SUSTITUTOS, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("escenas.json del Ep. 2:", sum(len(e["props"]["capas"]) for e in escenas), "capas;", sum(len(e["props"].get("rotulos", [])) for e in escenas), "rótulos")
print(f"piezas con sustituto: {len(SUSTITUTOS)} → sustitutos_A1.json")
