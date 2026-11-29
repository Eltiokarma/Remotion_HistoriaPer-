"""Arma escenas.json del Ep. 3 (animatic v2, 29 de noviembre de 2026) sobre la voz real.

    python3 historia/videos/003-la-deuda-defraudada/animatic_construir.py

Cada capa entra con la palabra que la nombra: el segundo sale de narracion_tiempos.json (inicio y fin de cada
frase de la toma) y, dentro de la frase, de la posición de la palabra (proporcional a las letras: ±0,3 s).
Todo se dibuja con la escena `Mesa` del catálogo y el material que ya existía: la galería del episodio
(imagenes/chatgpt), los retratos y medallones, los grabados de 1855, las láminas de VectorCraft de la muestra 15
(vectorcraft/) y siete piezas nuevas de Higgsfield (imagenes/higgsfield, registradas en fuentes.md).
"""
import json
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
T = json.loads((AQUI / "narracion_tiempos.json").read_text(encoding="utf-8"))

G = "imagenes/chatgpt/"
H = "imagenes/higgsfield/"
R = "imagenes/retratos/"
V = "vectorcraft/"
CELDA = 2000  # cada «lugar» de una escena está a 2000 px del anterior: la cámara recorre la mesa


def f(s, i):
    return T[s]["frases"][i]


def W(s, i, palabra=None, n=1, antes=0.12):
    """Segundo en que la voz dice `palabra` (su n-ésima aparición) en la frase i de la escena s."""
    fr = f(s, i)
    if palabra is None:
        return round(fr["desde"], 2)
    txt = fr["texto"].lower()
    pos = -1
    for _ in range(n):
        pos = txt.find(palabra.lower(), pos + 1)
    if pos < 0:
        raise SystemExit(f"{s}[{i}]: no está «{palabra}» en «{fr['texto']}»")
    k = pos / max(1, len(txt))
    return round(max(0, fr["desde"] + (fr["hasta"] - fr["desde"]) * k - antes), 2)


def FIN(s, i):
    return round(f(s, i)["hasta"], 2)


def img(src, x, y, w, en=0, **kw):
    return {"tipo": "imagen", "src": src, "x": x, "y": y, "w": w, "en": en, **kw}


def txt(texto, x, y, w=600, en=0, size=34, color="tinta", fuente="libro", **kw):
    return {"tipo": "texto", "texto": texto, "x": x, "y": y, "w": w, "en": en, "size": size, "color": color, "fuente": fuente, **kw}


def tiza(texto, x, y, w=1400, en=0, size=40, **kw):
    return {"tipo": "tiza", "texto": texto, "x": x, "y": y, "w": w, "en": en, "size": size, "color": "tiza", "fuente": "imprenta", **kw}


def mover(capas, dx=0, dy=0):
    """Corre un grupo de capas (un «lugar» de la mesa) en el mundo."""
    for c in capas:
        c["x"] = c.get("x", 960) + dx
        c["y"] = c.get("y", 540) + dy
        for m in c.get("mueve", []):
            if "x" in m:
                m["x"] += dx
            if "y" in m:
                m["y"] += dy
        if c.get("tipo") == "flecha":
            c["puntos"] = [[p[0] + dx, p[1] + dy] for p in c["puntos"]]
            c["x"], c["y"] = 960, 540
    return capas


def cam(en, celda=0, dura=1.4, x=960, y=540, escala=1, peso="pesado"):
    return {"en": round(en, 2), "dura": dura, "x": x + CELDA * celda, "y": y, "escala": escala, "peso": peso}


def rot(en, forma, texto, x, y, hasta=None, **kw):
    r = {"en": round(en, 2), "forma": forma, "texto": texto, "x": x, "y": y, **kw}
    if hasta is not None:
        r["hasta"] = round(hasta, 2)
    return r


def mesa(dx=0, w=2040, nivel=0.55):
    """La mesa del sistema de la escena 3: madera, desaturada para que los papeles manden."""
    return img(G + "fondo-mesa-expediente.png", 960 + dx, 540, w, id="fondo", sombra=False, entra="corte", apaga=[{"en": 0, "nivel": nivel, "dura": 0.01}])


def medallon(src, x, y, w=150, en=0, **kw):
    return img(src, x, y, w, en, entra="crece", peso="ligero", dura=0.45, **kw)


# ───────────────────────────── ESC 0 · el gancho ─────────────────────────────
s = "s00"
GOLPE = W(s, 1, "veinticuatro") + 2.6
s00 = {
    "fondo": "#241c16",
    "capas": [
        mesa(),
        txt("LA DEUDA DEFRAUDADA", 960, 90, 1400, 0.2, 30, "papel", "mono", entra="aparece", dura=1.2, opacidad=0.55),
        {"tipo": "pila", "src": G + "obj-04-vale.png", "x": 620, "y": 700, "w": 380, "n": 0, "dy": -9, "en": 0,
         "pasos": [{"en": W(s, 0, "cinco millones"), "n": 5, "dura": 1.4}, {"en": W(s, 1, "veinticuatro"), "n": 24, "dura": 2.6}]},
        img(G + "obj01-06-mar.png", 1440, 420, 820, W(s, 2, "guano"), dura=1.0, peso="solemne"),
        img(G + "obj01-06-islas.png", 1470, 430, 760, W(s, 2, "guano") + 0.2, dura=1.0, sombra=False, flota={"amp": 1.5, "vel": 0.12}),
        txt(["¿Cómo se infla la deuda de un país", "que, por fin, puede pagarla?"], 1380, 760, 900, W(s, 3), 44, "papel", "libro", entra="abajo", peso="solemne", dura=1.0),
        img(G + "obj-07-carpeta-cerrada.png", 1100, 960, 230, W(s, 4, "expedientes"), entra="cae", dura=0.45, peso="ligero"),
        img(G + "obj-04-vale.png", 1400, 960, 230, W(s, 4, "vales"), entra="cae", dura=0.45, peso="ligero"),
        img(H + "obj-19-carta-1852.png", 1700, 950, 150, W(s, 4, "cartas"), entra="cae", dura=0.45, peso="ligero"),
    ],
    "sfx": [{"en": W(s, 0, "cinco millones") + 0.3, "nombre": "hoja", "volumen": 0.35},
            {"en": GOLPE, "nombre": "golpe", "volumen": 0.55},
            {"en": W(s, 4, "expedientes") + 0.4, "nombre": "carpeta", "volumen": 0.3},
            {"en": W(s, 4, "vales") + 0.4, "nombre": "hoja", "volumen": 0.3},
            {"en": W(s, 4, "cartas") + 0.4, "nombre": "carta", "volumen": 0.3}],
    "rotulos": [
        rot(W(s, 0, "deuda"), "ficha", ["DEUDA INTERNA CONSOLIDADA · 1851", "≈ 5 MILLONES DE PESOS"], 110, 150, hasta=W(s, 1, "veinticuatro") - 0.2),
        rot(W(s, 1, "veinticuatro") + 1.2, "tira", ["24 MILLONES DE PESOS · 1852", "CASI 5 VECES MÁS · Q, p. 170"], 110, 150, hasta=W(s, 3) - 0.3),
        rot(W(s, 2, "guano") + 0.6, "tira", "EL GUANO: CON QUÉ PAGAR", 1080, 120, hasta=W(s, 3) + 3),
    ],
}

# ───────────────────────────── ESC 1 · los papeles viejos ─────────────────────────────
s = "s01"
c0 = [{"tipo": "velo", "id": "fondo", "color": "#3f6470", "w": 2040, "en": 0, "entra": "corte"}, img(V + "mapa-peru.svg", 960, 540, 1920, 0, sombra=False, entra="corte"),
      {"tipo": "flecha", "puntos": [[1080, 780], [1010, 720], [925, 692]], "en": W(s, 2, "pisco"), "dura": 0.8, "color": "ocre", "grosor": 4},
      txt("PISCO", 1120, 800, 200, W(s, 2, "pisco") + 0.3, 30, "papel", "imprenta")]
mar_en = W(s, 2, "islas")
c1 = [img(G + "obj01-06-mar.png", 960, 540, 2040, 0, id="fondo", sombra=False, entra="corte"),
      img(G + "obj01-06-islas.png", 1180, 560, 1250, 0, sombra=False, flota={"amp": 1.0, "vel": 0.1}),
      img(G + "obj01-07-barco.png", 330, 720, 420, 0, flota={"amp": 4, "vel": 0.22, "giro": 0.6}),
      img(V + "08_mapa_gran_bretana.svg", 960, 540, 1920, W(s, 3, "gran bretaña"), sombra=False, entra="izq", dura=0.9),
      img(V + "13_flujo_comercial.svg", 960, 540, 1920, W(s, 3, "gran bretaña") + 0.6, sombra=False, dura=1.0)]
trabajo_en = W(s, 4)
c2 = [img(G + "fondo-limpio-chincha.png", 960, 540, 2040, 0, id="fondo", sombra=False, entra="corte"),
      img(G + "trabajador-grupo-1-pala.png", 380, 760, 260, W(s, 5, "jornaleros"), entra="izq"),
      img(G + "trabajador-grupo-2-saco-sombrero.png", 700, 760, 230, W(s, 5, "presos"), entra="izq"),
      img(G + "trabajador-grupo-3-saco-chullo.png", 1000, 760, 230, W(s, 5, "esclavizadas"), entra="izq"),
      img(G + "trabajador-grupo-4-carretilla.png", 1360, 760, 380, W(s, 5, "chinos"), entra="izq"),
      img(G + "obj01-07-barco.png", 1700, 520, 420, FIN(s, 5) + 0.2, entra="der", dura=1.4, peso="pesado", flota={"amp": 3, "vel": 0.2, "giro": 0.5}),
      img(G + "obj-02-saco-guano-cerrado.png", 1380, 820, 120, FIN(s, 5) + 0.4,
          mueve=[{"en": FIN(s, 5) + 0.6, "dura": 1.3, "x": 1690, "y": 560, "escala": 0.6, "peso": "pesado"}])]
estado_en = W(s, 6)
c3 = [mesa(),
      img(V + "estado.svg", 960, 470, 1920, 0, sombra=False, entra="aparece"),
      img(G + "obj-07-carpeta-cerrada.png", 1460, 300, 300, W(s, 6, "londres") - 0.6,
          mueve=[{"en": W(s, 7, "adentro"), "dura": 1.1, "x": 2300, "y": 260, "peso": "pesado"}], sale=W(s, 7, "adentro") + 0.9),
      txt("ARREGLADA · 1849", 1460, 300, 260, W(s, 6, "londres"), 26, "rojo", "mono", entra="crece", peso="tenso", dura=0.3,
          mueve=[{"en": W(s, 7, "adentro"), "dura": 1.1, "x": 2300, "y": 260, "peso": "pesado"}], sale=W(s, 7, "adentro") + 0.9),
      img(H + "obj-17-reclamos-viejos.png", 1520, 760, 460, W(s, 7, "adentro"), entra="abajo")]
ejem_en = W(s, 8)
c4 = [mesa(),
      img(G + "comprador-a-toma-folio.png", 600, 560, 520, W(s, 9, "comerciante"), entra="izq"),
      img(H + "hacendado-reclama.png", 1330, 560, 470, W(s, 10, "hacendado"), entra="der"),
      txt("DEUDA INTERNA", 960, 120, 900, W(s, 8, "deuda"), 54, "papel", "titulo")]
ley_en = W(s, 11)
c5 = [mesa(),
      img(G + "obj-08-libro-ley-abierto.png", 620, 520, 820, 0, entra="abajo", peso="pesado"),
      img(G + "obj-03-folio-reclamo-pestana-roja.png", 1440, 500, 400, W(s, 11, "revisar"), entra="der", hijos=[
          txt("RECLAMO", 200, 120, 340, W(s, 11, "revisar"), 34, "tinta", "imprenta"),
          txt("POR REVISAR", 200, 400, 320, W(s, 11, "revisar") + 0.3, 30, "tinta", "mono", sale=W(s, 11, "pagarlo")),
          txt("RECONOCIDO", 200, 400, 320, W(s, 11, "pagarlo"), 38, "rojo", "imprenta", entra="crece", peso="tenso", dura=0.3, rot=-8)]),
      {"tipo": "caja", "x": 960, "y": 960, "w": 1500, "h": 120, "color": "#26392f", "en": W(s, 12, "consolidación"), "hijos": [
          tiza("CONSOLIDAR: RECONOCER UN RECLAMO VIEJO Y DARLE UN VALE", 750, 62, 1400, W(s, 12, "consolidación") + 0.3, 36, alinea="centro")]}]
vale_en = W(s, 13)
c6 = [mesa(),
      img(G + "obj-04-vale.png", 760, 470, 760, 0, entra="abajo", peso="pesado", hijos=[
          txt("VALE DE CONSOLIDACIÓN", 380, 120, 640, W(s, 13, "vale") + 0.4, 34, "tinta", "imprenta"),
          txt("OBLIGACIÓN DEL ESTADO", 380, 230, 640, W(s, 13, "comprometía"), 40, "tinta", "imprentaItalica"),
          txt("6 % DE INTERÉS", 380, 320, 640, W(s, 13, "intereses"), 32, "rojo", "mono")],
          mueve=[{"en": W(s, 14, "vender"), "dura": 1.0, "x": 1380, "y": 540, "escala": 0.8, "rot": 4, "peso": "ligero"}]),
      img(G + "obj-12-monedas.png", 1500, 820, 300, W(s, 14, "plata"), hijos=[
          txt("NO ES EFECTIVO", 150, 115, 300, W(s, 14, "promesa"), 26, "rojo", "mono", entra="crece")],
          sale=W(s, 14, "vender") - 0.3)]
viejos_en = W(s, 15)
c7 = [mesa(),
      img(H + "obj-17-reclamos-viejos.png", 700, 560, 640, 0, apaga=[{"en": 0, "nivel": 0.3, "dura": 0.01}, {"en": W(s, 16, "vales") - 0.3, "nivel": 1, "dura": 1.2}]),
      img(G + "obj-04-vale.png", 640, 380, 300, W(s, 16, "garantizando"), entra="cae", rot=-8),
      img(G + "obj-04-vale.png", 790, 430, 300, W(s, 16, "garantizando") + 0.35, entra="cae", rot=6),
      {"tipo": "caja", "x": 1450, "y": 560, "w": 760, "h": 330, "color": "#26392f", "en": FIN(s, 16) - 0.4, "hijos": [
          tiza(["«EL TOQUE DE MIDAS", "DE LA CONSOLIDACIÓN»", "Q, p. 170"], 380, 165, 720, FIN(s, 16), 46, alinea="centro")]}]
eche_en = W(s, 17, "josé")
c8 = [{"tipo": "velo", "id": "fondo", "w": 2040, "color": "#1d1813", "en": 0, "entra": "corte"},
      img(G + "fondo-archivo.png", 960, 540, 2040, 0, id="fondo", sombra=False, entra="corte", apaga=[{"en": 0, "nivel": 0.35, "dura": 0.01}]),
      {"tipo": "caja", "x": 1450, "y": 330, "w": 620, "h": 130, "color": "#3b2a20", "en": W(s, 18, "premiados"), "entra": "der", "hijos": [
          txt(["EP. 2 · OFICIALES PREMIADOS", "CON BIENES CONFISCADOS"], 310, 65, 600, W(s, 18, "premiados"), 28, "papel", "mono")]},
      medallon(R + "medallon-echenique.png", 760, 470, 520, 0)]
tab_en = W(s, 21)
c9 = [mesa(),
      img(G + "obj01-06-islas.png", 420, 300, 560, tab_en, sombra=False),
      img(H + "obj-17-reclamos-viejos.png", 1000, 300, 360, W(s, 21, "reclamos")),
      img(G + "obj-08-libro-ley-abierto.png", 1520, 300, 460, W(s, 21, "ley")),
      img(G + "obj-04-vale.png", 640, 760, 400, W(s, 21, "vales")),
      medallon(R + "medallon-echenique.png", 1300, 760, 300, W(s, 21, "presidente"))]

capas01 = (mover(c0, 0) + mover(c1, CELDA) + mover(c2, 2 * CELDA) + mover(c3, 3 * CELDA) + mover(c4, 4 * CELDA)
           + mover(c5, 5 * CELDA) + mover(c6, 6 * CELDA) + mover(c7, 7 * CELDA) + mover(c8, 8 * CELDA) + mover(c9, 9 * CELDA))
s01 = {
    "fondo": "#1d1813",
    "capas": capas01,
    "camara": [cam(W(s, 2, "pisco") - 0.2, 0, 1.6, 980, 720, 2.0), cam(mar_en - 0.5, 1, 1.4), cam(trabajo_en - 0.4, 2, 1.2),
               cam(estado_en - 0.4, 3, 1.2), cam(W(s, 7, "adentro") - 0.2, 3, 1.4, 1500, 600, 1.15), cam(ejem_en - 0.3, 4, 1.2), cam(ley_en - 0.4, 5, 1.2),
               cam(vale_en - 0.4, 6, 1.2), cam(viejos_en - 0.4, 7, 1.2), cam(eche_en - 0.6, 8, 1.0), cam(tab_en - 0.3, 9, 1.4)],
    "sfx": [{"en": FIN(s, 5) + 0.6, "nombre": "saco", "volumen": 0.5}, {"en": FIN(s, 5) + 1.6, "nombre": "saco", "volumen": 0.4},
            {"en": W(s, 6, "londres"), "nombre": "sello", "volumen": 0.45}, {"en": W(s, 11, "revisar"), "nombre": "pluma", "volumen": 0.3},
            {"en": W(s, 11, "pagarlo"), "nombre": "sello", "volumen": 0.4}, {"en": W(s, 14, "vender"), "nombre": "hoja", "volumen": 0.4},
            {"en": W(s, 16, "garantizando") + 0.3, "nombre": "hoja", "volumen": 0.3}, {"en": FIN(s, 16), "nombre": "lapiz", "volumen": 0.25}],
    "rotulos": [
        rot(W(s, 0, "perú"), "ficha", "PERÚ · HACIA 1850", 110, 120, hasta=W(s, 1, "castilla") - 0.3),
        rot(W(s, 1, "castilla"), "ficha", ["RAMÓN CASTILLA", "PRESIDENTE · 1845–1851"], 110, 120, hasta=mar_en - 0.3),
        rot(mar_en, "tira", ["ISLAS DE CHINCHA", "FRENTE A PISCO"], 110, 120, hasta=W(s, 3, "gran bretaña") - 0.2),
        rot(W(s, 3, "gran bretaña"), "tira", "EN GRAN BRETAÑA: ABONO", 110, 120, hasta=trabajo_en - 0.3),
        rot(W(s, 5, "jornaleros"), "tira", ["JORNALEROS · PRESOS · PERSONAS ESCLAVIZADAS", "INMIGRANTES CHINOS EN TRABAJO FORZOSO"], 110, 120, hasta=FIN(s, 5) + 1.5),
        rot(W(s, 6, "plata"), "tira", "LA DEUDA DE LONDRES: ARREGLADA EN 1849", 110, 120, hasta=W(s, 7, "adentro") + 0.3),
        rot(W(s, 7, "ciudadanos"), "tira", ["LA DEUDA DE ADENTRO", "DESDE LA INDEPENDENCIA, Y A VECES DESDE LA COLONIA"], 110, 120, hasta=ejem_en - 0.3),
        rot(W(s, 9, "comerciante"), "tira", "EJEMPLO: PRESTÓ EN UN APURO", 160, 900, hasta=FIN(s, 10) + 0.8, size=22),
        rot(W(s, 10, "hacendado"), "tira", "EJEMPLO: GANADO Y COSECHAS PARA LAS TROPAS", 1000, 900, hasta=FIN(s, 10) + 0.8, size=22),
        rot(W(s, 11, "ley"), "ficha", "LEY DEL 16 DE MARZO DE 1850", 110, 120, hasta=vale_en - 0.3),
        rot(W(s, 12, "consolidación") + 0.1, "tira", "CONSOLIDACIÓN", 1250, 120, hasta=vale_en - 0.3),
        rot(W(s, 15, "casi"), "tira", "CASI SIN VALOR", 110, 120, hasta=W(s, 16, "fines") - 0.2),
        rot(W(s, 16, "fines"), "tira", ["DESDE FINES DE LOS AÑOS 1840", "ANTES DE LA LEY"], 110, 120, hasta=eche_en - 0.6),
        rot(eche_en, "ficha", ["JOSÉ RUFINO ECHENIQUE", "PRESIDENTE · 1851–1855"], 1150, 560, hasta=W(s, 19, "campaña") - 0.3),
        rot(W(s, 19, "campaña"), "tira", ["GASTÓ EN LA CAMPAÑA", "MÁS DE LO QUE PODÍA GANAR · Q, p. 168"], 1150, 560, hasta=W(s, 20, "diplomático") - 0.2),
        rot(W(s, 20), "cita", "«Asegurar la influencia del nuevo presidente mediante préstamos personales»", 1150, 560,
            hasta=tab_en + 0.6, pie="J. RANDOLPH CLAY, DIPLOMÁTICO DE EE. UU., SEGÚN Q, p. 168", ancho=680),
    ],
}

# ───────────────────────────── ESC 2 · la ley de los dos huecos ─────────────────────────────
s = "s02"
a = [mesa(), img(V + "estado.svg", 1100, 470, 1920, 0, sombra=False),
     img(G + "comprador-a-toma-folio.png", 250, 600, 420, 0.4, mueve=[{"en": 1.5, "dura": 3.0, "x": 520, "peso": "natural"}])]
huecos_en = W(s, 2)
b = [mesa(), img(G + "obj-08-libro-ley-abierto.png", 960, 560, 1300, 0, entra="abajo", hijos=[
    txt("RECLAMOS MAL SUSTENTADOS: ________", 340, 300, 540, W(s, 3, "sustentados"), 30, "tinta", "maquina", subraya=W(s, 3, "sustentados") + 0.5),
    txt("TRASPASO DE VALES: ________", 960, 300, 540, W(s, 3, "traspasar"), 30, "tinta", "maquina", subraya=W(s, 3, "traspasar") + 0.5)])]
negocio_en = W(s, 4)
c = [mesa(), img(G + "reclamante-a-ofrece-folio.png", 420, 580, 460, 0, entra="izq"),
     img(G + "comprador-a-toma-folio.png", 1500, 580, 460, 0.2, entra="der"),
     img(G + "obj-03-folio-reclamo-pestana-roja.png", 640, 520, 170, W(s, 5, "compraban"),
         mueve=[{"en": W(s, 5, "compraban") + 0.3, "dura": 1.2, "x": 1300, "y": 520, "peso": "natural"}])]
ayuda_en = W(s, 6)
d = [mesa(), img(G + "intermediario-explica-tramite.png", 500, 580, 470, W(s, 7, "capitalistas"), entra="izq"),
     img(G + "funcionario-revisa-reclamo.png", 1420, 580, 470, W(s, 7, "funcionarios"), entra="der"),
     img(H + "obj-19-carta-1852.png", 960, 760, 260, W(s, 8, "falsificaron"), entra="cae", hijos=[
         txt("firma", 175, 300, 160, W(s, 8, "firmas"), 34, "rojo", "caligrafia", tacha=W(s, 8, "firmas") + 0.6)])]
manos_en = W(s, 9)
X4 = [300, 760, 1200, 1640]
e = [mesa(),
     img(G + "reclamante-a-ofrece-folio.png", X4[0], 560, 330, W(s, 9, "vende")),
     img(G + "comprador-a-toma-folio.png", X4[1], 560, 330, W(s, 9, "compra")),
     img(G + "intermediario-explica-tramite.png", X4[2], 560, 330, W(s, 9, "tercero")),
     img(G + "funcionario-revisa-reclamo.png", X4[3], 560, 330, W(s, 9, "aprueba"))]
for k, (pal, x) in enumerate(zip(["vende", "compra", "tercero", "aprueba"], X4)):
    e.append(txt(["VENDE BARATO", "COMPRA", "MUEVE EL EXPEDIENTE", "APRUEBA"][k], x, 860, 400, W(s, 9, pal) + 0.2, 26, "papel", "mono"))
    if k:
        e.append({"tipo": "flecha", "puntos": [[X4[k - 1] + 130, 360], [x - 130, 360]], "en": W(s, 9, pal), "dura": 0.5, "color": "ocre", "grosor": 4})
def_en = W(s, 10)
pz = [{"tipo": "pizarra", "x": 960, "y": 540, "en": 0, "entra": "corte"},
      tiza("CORRUPCIÓN, SEGÚN QUIROZ", 960, 170, 1500, W(s, 10, "nombre"), 54, alinea="centro"),
      tiza("QUIÉNES: CAMARILLAS + INTERESES PRIVADOS", 960, 330, 1500, W(s, 11, "camarillas"), 42, alinea="centro", foco=[{"en": W(s, 11, "camarillas"), "hasta": W(s, 12)}]),
      tiza("CÓMO: DESVÍAN RECURSOS, TUERCEN REGLAS", 960, 450, 1500, W(s, 12, "desvían"), 42, alinea="centro", foco=[{"en": W(s, 12, "desvían"), "hasta": W(s, 12, "contra")}]),
      tiza("CONTRA QUÉ: EL DESARROLLO", 960, 570, 1500, W(s, 12, "contra"), 42, alinea="centro", foco=[{"en": W(s, 12, "contra"), "hasta": FIN(s, 12)}]),
      tiza("NO SOLO «EL TOSCO SAQUEO DE LOS FONDOS PÚBLICOS» · Q, p. 38", 960, 740, 1600, W(s, 13, "tosco"), 34, alinea="centro")]
s02 = {
    "fondo": "#1d1813",
    "capas": a + mover(b, CELDA) + mover(c, 2 * CELDA) + mover(d, 3 * CELDA) + mover(e, 4 * CELDA) + mover(pz, 5 * CELDA),
    "camara": [cam(huecos_en - 0.4, 1, 1.2), cam(negocio_en - 0.4, 2, 1.2), cam(ayuda_en - 0.4, 3, 1.2), cam(manos_en - 0.4, 4, 1.2),
               cam(def_en - 0.6, 5, 1.6), cam(FIN(s, 13) + 0.2, 4, 2.2, 1960, 540, 0.5)],
    "sfx": [{"en": W(s, 3, "sustentados") + 0.5, "nombre": "lapiz", "volumen": 0.3}, {"en": W(s, 3, "traspasar") + 0.5, "nombre": "lapiz", "volumen": 0.3},
            {"en": W(s, 5, "compraban") + 0.3, "nombre": "hoja", "volumen": 0.35}, {"en": W(s, 8, "falsificaron"), "nombre": "carta", "volumen": 0.3}]
           + [{"en": W(s, 9, p), "nombre": "tic", "volumen": 0.4} for p in ["vende", "compra", "tercero", "aprueba"]]
           + [{"en": W(s, 11, "camarillas"), "nombre": "lapiz", "volumen": 0.25}, {"en": W(s, 12, "desvían"), "nombre": "lapiz", "volumen": 0.25},
              {"en": W(s, 12, "contra"), "nombre": "lapiz", "volumen": 0.25}, {"en": W(s, 13, "tosco"), "nombre": "lapiz", "volumen": 0.25}],
    "rotulos": [
        rot(W(s, 0, "estado"), "tira", "QUIEN PAGA SUS DEUDAS RECUPERA LA CONFIANZA", 110, 120, hasta=W(s, 1)),
        rot(W(s, 1, "fundamento"), "cita", "«Fundamento importante del crédito público moderno»", 110, 120, pie="Q, p. 169", ancho=900, hasta=huecos_en - 0.3),
        rot(W(s, 2, "dos huecos"), "tira", "DOS HUECOS EN LA LEY", 110, 120, hasta=negocio_en - 0.3),
        rot(W(s, 5, "barato"), "tira", "PRECIO DE COMPRA: MUY BAJO", 160, 900, hasta=ayuda_en - 0.3),
        rot(W(s, 5, "muchas veces"), "tira", "VALOR RECONOCIDO: MUCHAS VECES MAYOR", 1020, 900, hasta=ayuda_en + 0.5),
        rot(W(s, 7, "capitalistas"), "ficha", ["INTERMEDIARIO", "MUEVE EL EXPEDIENTE"], 110, 120, hasta=manos_en - 0.3),
        rot(W(s, 7, "funcionarios"), "ficha", ["FUNCIONARIO", "PARTICIPACIONES Y COMISIONES ILEGALES"], 1100, 120, hasta=manos_en - 0.3),
        rot(W(s, 9, "cuatro"), "tira", "UN RECLAMO, CUATRO MANOS", 110, 120, hasta=def_en - 0.5),
        rot(W(s, 11, "camarillas") + 1.0, "pie", "Definición completa: Q, p. 38", 960, 950, alinea="centro", hasta=W(s, 13, "tosco") - 0.2),
    ],
}

# ───────────────────────────── ESC 3 · el expediente de Novoa ─────────────────────────────
s = "s03"
DIAS = W(s, 10)
CIFRA = W(s, 11, "novecientos")
APAGA = [{"en": DIAS, "nivel": 0.25, "dura": 0.9}, {"en": FIN(s, 15) + 1.6, "nivel": 1, "dura": 1.2}]
nov_en = W(s, 1, "ignacia")
eli_en = W(s, 4, "domingo")
ech_en = W(s, 9, "echenique")
tor_en = W(s, 13, "torrico")
s03 = {
    "fondo": "#1d1813",
    "capas": [
        mesa(nivel=0.5),
        img(G + "obj-07-carpeta-abierta.png", 960, 560, 900, 0, entra="abajo", peso="pesado", sale=nov_en - 0.1),
        # presentación de Novoa: medallón grande, luego vuela a su papel (sistema de la escena 3, versión F)
        medallon(R + "medallon-novoa.png", 960, 470, 440, nov_en, mueve=[{"en": nov_en + 1.6, "dura": 0.8, "x": 250, "y": 250, "escala": 0.36, "peso": "natural"}], apaga=APAGA),
        img(G + "obj-03-folio-reclamo-pestana-roja.png", 420, 600, 430, nov_en + 1.6, entra="izq", apaga=APAGA, hijos=[
            txt(["HACIENDA EXPROPIADA"], 215, 230, 380, W(s, 1, "hacienda"), 28, "tinta", "maquina"),
            txt(["500 PERSONAS", "ESCLAVIZADAS"], 215, 330, 380, W(s, 2, "quinientas"), 28, "tinta", "maquina"),
            txt(["LUCRO CESANTE", "32 AÑOS"], 215, 450, 380, W(s, 2, "treinta"), 28, "tinta", "maquina")]),
        img(G + "obj-07-carpeta-cerrada.png", 1050, 300, 300, W(s, 6, "único"), entra="arriba", apaga=[{"en": 0, "nivel": 0.45, "dura": 0.01}, *APAGA[:1]], rot=-5),
        img(G + "obj-07-carpeta-cerrada.png", 1150, 340, 300, W(s, 6, "único") + 0.3, entra="arriba", apaga=[{"en": 0, "nivel": 0.45, "dura": 0.01}, *APAGA[:1]], rot=4),
        medallon(R + "medallon-elias.png", 960, 470, 440, eli_en, mueve=[{"en": eli_en + 1.6, "dura": 0.8, "x": 830, "y": 250, "escala": 0.36}], apaga=APAGA),
        img(G + "obj-13-carta-elias.png", 960, 640, 400, eli_en + 2.6, entra="abajo", apaga=APAGA, hijos=[
            txt(["PIDE: 500 000", "A 600 000 PESOS"], 200, 250, 360, W(s, 7, "quinientos"), 30, "tinta", "maquina"),
            txt(["SU COMISIÓN:", "200 000"], 200, 400, 360, W(s, 8, "doscientos"), 28, "rojo", "maquina")]),
        medallon(R + "medallon-echenique.png", 1500, 250, 160, ech_en, apaga=APAGA),
        img(G + "obj-14-oficio-echenique.png", 1500, 640, 380, ech_en, entra="der", apaga=APAGA, hijos=[
            txt("FUERA DE PLAZO", 190, 280, 360, W(s, 9, "plazo"), 34, "rojo", "imprenta", entra="crece", peso="tenso", dura=0.3, rot=-6)]),
        # «Días después»: la mesa se apaga y el vale cae solo
        img(G + "obj-04-vale.png", 960, 520, 980, CIFRA, entra="cae", dura=0.7, peso="solemne", sale=FIN(s, 15) + 1.4, hijos=[
            txt("948 500", 490, 260, 800, CIFRA + 0.3, 120, "tinta", "titulo"),
            txt("PESOS EN VALES", 490, 380, 800, CIFRA + 0.6, 40, "tinta", "mono")],
            mueve=[{"en": W(s, 12), "dura": 0.9, "x": 960, "y": 360, "escala": 0.62, "peso": "natural"}]),
        medallon(R + "medallon-torrico.png", 420, 760, 260, tor_en, sale=FIN(s, 15) + 1.4),
        img(G + "obj-15-recibo-novoa.png", 1560, 640, 190, W(s, 15, "ella"), entra="der", sale=FIN(s, 15) + 1.4, hijos=[
            txt(["PROBABLE-", "MENTE", "≈ 180 000", "PESOS", "EN VALES"], 95, 300, 180, W(s, 15, "ciento"), 22, "tinta", "maquina")]),
    ],
    "camara": [cam(FIN(s, 15) + 1.6, 0, 2.0, 960, 560, 0.92)],
    "sfx": [{"en": nov_en + 1.6, "nombre": "hoja", "volumen": 0.35}, {"en": eli_en + 1.6, "nombre": "carta", "volumen": 0.35},
            {"en": W(s, 9, "plazo"), "nombre": "sello", "volumen": 0.45}, {"en": ech_en, "nombre": "hoja", "volumen": 0.3},
            {"en": W(s, 15, "ella"), "nombre": "hoja", "volumen": 0.3}],
    "rotulos": [
        rot(W(s, 0, "dos de las cuatro"), "tira", "2 DE LAS 4 MANOS: INTERMEDIARIO Y FUNCIONARIO", 110, 110, hasta=nov_en - 0.2),
        rot(nov_en + 0.3, "ficha", ["IGNACIA NOVOA DE ARREDONDO", "RECLAMANTE"], 960, 760, alinea="centro", hasta=nov_en + 2.7),
        rot(W(s, 3, "abolió"), "ficha", ["ABOLICIÓN DE LA ESCLAVITUD", "HUANCAYO · 3 DE DICIEMBRE DE 1854"], 110, 960, hasta=eli_en - 0.2),
        rot(eli_en + 0.3, "ficha", ["DOMINGO ELÍAS", "INTERMEDIARIO · CAPITALISTA"], 960, 760, alinea="centro", hasta=eli_en + 2.7),
        rot(W(s, 5, "legítimo"), "tira", "COMISIÓN LEGÍTIMA, SEGÚN QUIROZ", 110, 960, hasta=W(s, 7) + 0.5),
        rot(W(s, 7, "quinientos") + 0.6, "pie", "≈ 70–85 MILLONES DE SOLES DE HOY* · Q, p. 171", 960, 990, alinea="centro", hasta=ech_en - 0.2),
        rot(ech_en, "ficha", ["ECHENIQUE", "PRESIDENTE"], 1640, 150, hasta=DIAS),
        rot(W(s, 12, "vez y media"), "tira", "1,6 A 1,9 VECES LO QUE PEDÍA ELÍAS", 960, 640, alinea="centro", hasta=tor_en - 0.2),
        rot(tor_en, "ficha", ["JUAN CRISÓSTOMO TORRICO", "MINISTRO DE GUERRA"], 600, 660, hasta=W(s, 15, "ella") - 0.1),
        rot(W(s, 14, "aseguró"), "cita", "Le aseguró a Novoa que el reclamo «solamente podría ser aprobado con su intervención»", 600, 820,
            pie="Q, p. 171", ancho=820, hasta=W(s, 15, "ella") - 0.1),
        rot(FIN(s, 15) + 2.2, "tira", "DOCUMENTADO: QUIÉN DIJO «FUERA DE PLAZO», QUIÉN INTERVINO, CUÁNTO SE APROBÓ", 960, 990, alinea="centro", size=22),
    ],
}

# ───────────────────────────── ESC 4 · «me los firmara de preferencia» ─────────────────────────────
s = "s04"
lf_en = W(s, 1, "mariscal")
men_en = W(s, 1, "manuel")
c1_en = W(s, 3, "me haría")
c2_en = W(s, 5, "estos")
cor_en = W(s, 7, "coroneles")
tri_en = W(s, 9, "pío")
gra_en = W(s, 10, "grabado")
tab_en = W(s, 12)
OSC = [{"en": gra_en - 0.3, "nivel": 0.2, "dura": 0.8}, {"en": tab_en - 0.3, "nivel": 1, "dura": 1.0}]
GX, GY, GW = 960, 520, 1100
CIG = (GX - GW / 2 + 0.484 * GW, GY - GW * 404 / 620 / 2 + 0.453 * GW * 404 / 620)
s04 = {
    "fondo": "#1d1813",
    "capas": [
        mesa(nivel=0.5),
        img(G + "obj-07-carpeta-cerrada.png", 960, 560, 600, 0, sale=1.4, mueve=[{"en": 0.6, "dura": 0.8, "x": 1500, "y": 1100, "peso": "natural"}]),
        medallon(H + "medallon-silueta-mariscal.png", 960, 460, 420, lf_en, mueve=[{"en": lf_en + 1.8, "dura": 0.8, "x": 260, "y": 230, "escala": 0.45}], apaga=OSC),
        medallon(H + "medallon-silueta-coronel.png", 960, 460, 420, men_en, mueve=[{"en": men_en + 1.8, "dura": 0.8, "x": 1660, "y": 230, "escala": 0.45}], apaga=OSC),
        img(H + "obj-19-carta-1852.png", 560, 640, 470, c1_en - 0.3, entra="izq", peso="tenso", dura=0.4, apaga=OSC, hijos=[
            txt(["«Me haría U. un distinguido", "servicio si U. me los firmara", "de preferencia»"], 235, 300, 440, c1_en + 0.2, 28, "tinta", "libro",
                subraya=W(s, 3, "preferencia") + 0.1),
            txt("LIMA, 7 DE ENERO DE 1852", 235, 520, 440, c1_en + 0.6, 18, "tinta", "mono")]),
        img(H + "obj-19-carta-1852.png", 1000, 680, 470, c2_en - 0.3, entra="der", peso="tenso", dura=0.4, rot=3, apaga=OSC, hijos=[
            txt(["«Estos 40 mil y pico de pesos", "me pertenecen a mí", "exclusivamente»"], 235, 300, 440, c2_en + 0.2, 28, "tinta", "libro"),
            txt("LIMA, 3 DE JUNIO DE 1852", 235, 520, 440, c2_en + 0.6, 18, "tinta", "mono")]),
        img(G + "obj-04-vale.png", 1520, 520, 330, W(s, 6, "nombre"), entra="cae", apaga=OSC, hijos=[txt("CARRIÓN", 165, 110, 300, W(s, 6, "nombre"), 30, "tinta", "maquina", sale=W(s, 6, "suyos")),
                                                                         txt("LA FUENTE", 165, 110, 300, W(s, 6, "suyos") + 0.1, 30, "rojo", "maquina", entra="crece")]),
        img(G + "obj-04-vale.png", 1600, 640, 330, W(s, 6, "otros"), entra="cae", rot=5, apaga=OSC, hijos=[txt("ALBERTINI", 165, 110, 300, W(s, 6, "otros"), 30, "tinta", "maquina", sale=W(s, 6, "suyos") + 0.3),
                                                                                      txt("LA FUENTE", 165, 110, 300, W(s, 6, "suyos") + 0.4, 30, "rojo", "maquina", entra="crece")]),
        medallon(R + "medallon-torrico.png", 960, 860, 170, cor_en, apaga=OSC),
        medallon(H + "medallon-silueta-coronel.png", 720, 900, 120, cor_en + 0.2, apaga=OSC),
        medallon(H + "medallon-silueta-coronel.png", 1200, 900, 120, cor_en + 0.4, apaga=OSC, foco=[{"en": W(s, 7, "felipe coz")}]),
        medallon(H + "medallon-silueta-coronel.png", 960, 1010, 110, cor_en + 0.6, apaga=OSC),
        medallon(R + "medallon-echenique.png", 300, 860, 160, tri_en, apaga=OSC),
        medallon(H + "medallon-silueta-anciano.png", 300, 600, 150, tri_en + 0.2, apaga=OSC),
        {"tipo": "flecha", "puntos": [[300, 680], [300, 775]], "en": tri_en + 0.4, "dura": 0.4, "color": "papel", "grosor": 3, "punta": False, "apaga": OSC},
        # el grabado de 1855 entra como un papel más; la cámara va al cigarro
        img("imagenes/grabado-1855-gratitud-de-los-gallinazos.png", GX, GY, GW, gra_en, entra="abajo", dura=0.8, peso="pesado", sale=tab_en - 0.5),
    ],
    "camara": [cam(W(s, 10, "cigarro") - 0.3, 0, 2.4, CIG[0], CIG[1], 2.2), cam(tab_en - 0.5, 0, 1.6, 960, 560, 0.95)],
    "sfx": [{"en": c1_en - 0.1, "nombre": "carta", "volumen": 0.45}, {"en": W(s, 3, "preferencia") + 0.1, "nombre": "pluma", "volumen": 0.3},
            {"en": c2_en - 0.1, "nombre": "carta", "volumen": 0.45}, {"en": W(s, 6, "suyos"), "nombre": "hoja", "volumen": 0.35},
            {"en": tab_en, "nombre": "golpe", "volumen": 0.25}],
    "rotulos": [
        rot(lf_en + 0.3, "ficha", ["MARISCAL ANTONIO GUTIÉRREZ DE LA FUENTE", "«EN ALGÚN MOMENTO» MINISTRO DE GUERRA · Q, p. 174"], 110, 340, hasta=c1_en - 0.4, size=22),
        rot(men_en + 0.3, "ficha", ["MANUEL DE MENDIBURU", "MINISTRO DE HACIENDA · 1852"], 1810, 340, alinea="derecha", hasta=c1_en + 0.4),
        rot(W(s, 2, "otras dos"), "tira", "VALES A NOMBRE DE OTRAS DOS PERSONAS", 110, 960, hasta=c1_en + 2.5),
        rot(c1_en + 2.5, "pie", "LA CARTA PIDE FIRMAR 98 000 PESOS EN VALES · Q, n. 121", 110, 990, hasta=c2_en - 0.3),
        rot(W(s, 6, "suyos") + 0.6, "pie", "ADEMÁS, A SU NOMBRE: 82 500 PESOS EN VALES · Q, n. 121", 1100, 990, hasta=cor_en + 1.8),
        rot(cor_en + 1.8, "cita", "«Figuras satélites intermediarias»", 1320, 990, pie="Q, p. 175", hasta=tri_en - 0.3),
        rot(W(s, 7, "felipe coz"), "tira", ["CNEL. FELIPE COZ", "731 200 PESOS EN VALES · EL 5.º MONTO MÁS GRANDE"], 1320, 850, hasta=tri_en - 0.3, size=22),
        rot(tri_en + 0.3, "ficha", ["PÍO TRISTÁN · SUEGRO DE ECHENIQUE", "«REPENTINAMENTE» · 124 000 PESOS EN VALES"], 420, 560, hasta=gra_en - 0.3, size=22),
        rot(FIN(s, 9) + 0.1, "pie", "LA VIUDA DEL MINISTRO PIÉROLA: UN VALE DE 50 000 PESOS EN SU TESTAMENTO · 1857 · Q, p. 175", 110, 1010, hasta=gra_en + 2.2),
        rot(gra_en + 0.5, "ficha", ["«GRATITUD DE LOS GALLINAZOS»", "CÁNDIDO, «ADEFESIOS», LIMA, 1855 · BNP"], 110, 110, hasta=W(s, 10, "cigarro") + 1),
        rot(tab_en + 1.2, "pie", "ECHENIQUE: 13 800 PESOS EN VALES, OFICIALMENTE · Q, n. 126", 110, 1000, size=18),
        rot(tab_en + 2.2, "pie", "TORRICO: 23 100 OFICIALMENTE, «PERO TUVO UNA PARTICIPACIÓN MUCHO MAYOR» · Q, n. 120", 1810, 1040, alinea="derecha", size=18),
    ],
}

# ───────────────────────────── ESC 5 · de cinco a veinticuatro millones ─────────────────────────────
s = "s05"
pila_en = W(s, 1)
pal_en = W(s, 8, "consolidados")
gr_en = W(s, 9)
JUN, OCT = 620, 1300
lin = [mesa(),
       {"tipo": "caja", "x": 960, "y": 820, "w": 1500, "h": 6, "color": "papel", "en": 0.3},
       txt("1852", 960, 880, 300, 0.3, 32, "papel", "mono"),
       txt("JUNIO", JUN, 770, 200, W(s, 0, "junio"), 30, "rojo", "mono"),
       txt("OCTUBRE", OCT, 770, 200, W(s, 0, "octubre"), 30, "rojo", "mono"),
       {"tipo": "pila", "src": G + "obj-07-carpeta-cerrada.png", "x": JUN - 120, "y": 690, "w": 220, "n": 0, "dy": -18, "dx": 1,
        "pasos": [{"en": W(s, 0, "fraudulentos"), "n": 8, "dura": 2.6}]},
       {"tipo": "pila", "src": G + "obj-07-carpeta-cerrada.png", "x": OCT - 120, "y": 690, "w": 220, "n": 0, "dy": -18, "dx": -1,
        "pasos": [{"en": W(s, 0, "octubre") - 0.5, "n": 11, "dura": 2.2}]}]
pila = [mesa(),
        {"tipo": "pila", "src": G + "obj-04-vale.png", "x": 620, "y": 760, "w": 400, "n": 5, "dy": -12, "en": 0, "dura": 0.3,
         "pasos": [{"en": W(s, 1, "veinticuatro"), "n": 24, "dura": 2.4}]},
        img(G + "obj-07-carpeta-cerrada.png", 1350, 560, 520, W(s, 3, "abrir") - 0.4, sale=W(s, 3, "uno por uno")),
        img(G + "obj-07-carpeta-abierta.png", 1350, 560, 520, W(s, 3, "uno por uno"), entra="corte", sale=W(s, 5) - 0.4),
        {"tipo": "barra", "x": 1350, "y": 430, "w": 760, "h": 56, "valor": 16, "llena": W(s, 5, "dieciséis"), "en": W(s, 5, "dieciséis") - 0.3, "color": "rojo",
         "hijos": [txt("≈ 16 % · DIRECTO A FUNCIONARIOS Y SUS SECUACES", 380, -34, 760, W(s, 5, "dieciséis"), 22, "papel", "mono")]},
        {"tipo": "barra", "x": 1350, "y": 600, "w": 760, "h": 56, "valor": 30, "llena": FIN(s, 5) + 0.2, "en": FIN(s, 5), "color": "ocre",
         "hijos": [txt("MÁS DEL 30 % · POR COMISIONES ILEGALES", 380, -34, 760, FIN(s, 5), 22, "papel", "mono")]},
        txt(["ESTAS CIFRAS NO SE SUMAN:", "SON ESTIMADOS DE QUIROZ QUE SE SUPERPONEN"], 1350, 730, 800, FIN(s, 5) + 0.8, 22, "papel", "mono", opacidad=0.8),
        medallon(R + "medallon-echenique.png", 1200, 930, 130, W(s, 6, "pocas")),
        medallon(R + "medallon-torrico.png", 1380, 930, 130, W(s, 6, "pocas") + 0.2),
        medallon(H + "medallon-silueta-mariscal.png", 1560, 930, 130, W(s, 6, "pocas") + 0.4),
        {"tipo": "velo", "color": "#0e0c0a", "en": pal_en - 0.3, "dura": 0.6, "sale": gr_en - 0.2, "fija": True},
        txt("los consolidados", 960, 500, 1600, pal_en, 120, "papel", "libro", peso="solemne", dura=0.9, sale=gr_en - 0.2, fija=True),
        txt("Q, p. 174", 960, 630, 600, pal_en + 0.6, 26, "papel", "mono", sale=gr_en - 0.2, fija=True, opacidad=0.7),
        img("imagenes/grabado-1855-gratitud-de-los-gallinazos.png", 2700, 520, 1100, gr_en - 0.2, entra="corte")]
s05 = {
    "fondo": "#1d1813",
    "capas": lin + mover(pila, CELDA),
    "inicio": {"x": 960, "y": 540, "escala": 1},
    "camara": [cam(pila_en - 0.5, 1, 1.4), cam(gr_en - 0.2, 0, 0.01, CIG[0] + 1740, CIG[1], 2.2, "natural"),
               cam(gr_en + 0.2, 0, 3.5, 2700, 560, 1.0, "solemne"), cam(W(s, 10) - 0.2, 1, 1.8, 1700, 560, 0.62)],
    "sfx": [{"en": W(s, 0, "fraudulentos") + 0.3 * k, "nombre": "tic", "volumen": 0.3} for k in range(8)]
           + [{"en": W(s, 0, "octubre") - 0.5 + 0.2 * k, "nombre": "tic", "volumen": 0.3} for k in range(11)]
           + [{"en": W(s, 1, "veinticuatro") + 2.4, "nombre": "golpe", "volumen": 0.45}, {"en": W(s, 3, "uno por uno"), "nombre": "carpeta", "volumen": 0.35}],
    "rotulos": [
        rot(W(s, 0, "fraudulentos"), "cita", "«Los expedientes más fraudulentos»", 110, 110, pie="Q, p. 170", hasta=pila_en - 0.4),
        rot(W(s, 1, "cinco"), "tira", "1851: ≈ 5 MILLONES", 110, 110, hasta=W(s, 1, "veinticuatro") + 0.6),
        rot(W(s, 1, "veinticuatro") + 0.8, "tira", ["1852: 24 MILLONES DE PESOS", "DEUDA RECONOCIDA EN VALES"], 110, 110, hasta=W(s, 3, "abrir") - 0.4),
        rot(W(s, 4, "documentación"), "ficha", ["EL ESTUDIO DE QUIROZ", "LA DOCUMENTACIÓN OFICIAL DE LA CONSOLIDACIÓN"], 110, 110, hasta=W(s, 6) - 0.3, size=22),
        rot(W(s, 7, "docenas"), "tira", "VARIAS DOCENAS DE PERSONAS · Q, p. 174", 110, 110, hasta=pal_en - 0.4),
        rot(gr_en + 1.0, "cita", "«Cabecilla de los consolidados»", 110, 110, pie="Q, fig. 3 (pie del grabado de Torrico)", hasta=W(s, 10) - 0.3),
    ],
}

# ───────────────────────────── ESC 6 · miles de familias ─────────────────────────────
s = "s06"
lib_en = W(s, 2, "caído")
fuera_en = W(s, 5)
pz_en = W(s, 6)
cta_en = W(s, 9)
fin_en = W(s, 11)
red = [mesa(),
       medallon(R + "medallon-echenique.png", 960, 380, 300, 0.3, foco=[{"en": W(s, 1, "echenique"), "hasta": lib_en}]),
       medallon(R + "medallon-torrico.png", 620, 560, 200, W(s, 1, "ministros")),
       medallon(H + "medallon-silueta-mariscal.png", 1300, 560, 200, W(s, 1, "ministros") + 0.2),
       medallon(H + "medallon-silueta-coronel.png", 800, 760, 150, W(s, 1, "ministros") + 0.4),
       medallon(H + "medallon-silueta-coronel.png", 1120, 760, 150, W(s, 1, "ministros") + 0.6)]
libro = [mesa(),
         img(H + "obj-18-libro-1855.png", 520, 540, 560, 0, entra="abajo", hijos=[txt(["VINDICACIÓN", "NUEVA YORK, 1855"], 300, 200, 360, 0.5, 24, "tinta", "imprenta")]),
         img(G + "obj-08-libro-ley-abierto.png", 1330, 540, 900, W(s, 3, "sostenía"), entra="der", hijos=[
             txt("MILES DE FAMILIAS", 650, 300, 380, W(s, 3, "miles"), 36, "tinta", "caligrafia"),
             txt(["«CÍNICA", "PRETENSIÓN»", "Q, p. 173"], 260, 300, 300, W(s, 4, "cínica"), 30, "rojo", "caligrafia", rot=-6)])]
fuera = [mesa(),
         {"tipo": "siluetas", "x": 600, "y": 620, "w": 820, "h": 170, "n": 14, "en": W(s, 5, "reclamantes"), "color": "#8a7a66"},
         {"tipo": "caja", "x": 1100, "y": 560, "w": 6, "h": 520, "color": "papel", "en": W(s, 5, "fuera")},
         {"tipo": "pila", "src": G + "obj-04-vale.png", "x": 1360, "y": 720, "w": 260, "n": 18, "dy": -10, "en": W(s, 5, "reclamantes") + 0.3},
         {"tipo": "pila", "src": G + "obj-04-vale.png", "x": 1640, "y": 720, "w": 260, "n": 14, "dy": -10, "en": FIN(s, 5) + 0.2},
         txt("QUEDARON FUERA", 600, 800, 700, W(s, 5, "fuera"), 30, "papel", "mono")]
grava = [{"tipo": "pizarra", "x": 960, "y": 540, "en": 0, "entra": "corte"},
         {"tipo": "engranaje", "x": 560, "y": 470, "radio": 170, "dientes": 16, "en": 0, "traba": W(s, 7, "grava") + 0.1},
         tiza(["«ACEITE» QUE LUBRICA", "OBSTÁCULOS BUROCRÁTICOS", "ASÍ LO VEÍAN ALGUNOS · Q, p. 40"], 560, 840, 760, 0.3, 30, alinea="centro", sale=W(s, 7, "grava")),
         tiza(["MÁS CORRUPCIÓN →", "MENOS INVERSIÓN Y CRECIMIENTO", "Q, p. 536"], 1340, 330, 900, W(s, 6, "más corrupción"), 40, alinea="centro"),
         tiza("«GRAVA» · Q, p. 537", 560, 840, 760, W(s, 7, "grava") + 0.2, 52, alinea="centro"),
         tiza("«UNA TRANSPARENTE DEUDA PÚBLICA» · Q, p. 173", 1340, 640, 900, W(s, 8, "transparente"), 34, alinea="centro")]
cuenta = [mesa(),
          {"tipo": "caja", "x": 520, "y": 330, "w": 680, "h": 170, "color": "#3b2a20", "en": W(s, 9, "cuenta"), "entra": "izq", "hijos": [
              txt(["EL MÉTODO · EP. 1", "FONDOS DESVIADOS, DIRECTOS E INDIRECTOS", "÷ GASTO DEL ESTADO"], 340, 85, 640, W(s, 9, "cuenta"), 24, "papel", "mono")]},
          {"tipo": "caja", "x": 520, "y": 660, "w": 560, "h": 220, "color": "#00000000", "en": W(s, 9, "inversión"), "hijos": [
              {"tipo": "flecha", "puntos": [[0, 0], [560, 0]], "en": W(s, 9, "inversión"), "dura": 0.6, "punteada": True, "punta": False, "color": "papel", "grosor": 3},
              {"tipo": "flecha", "puntos": [[0, 220], [560, 220]], "en": W(s, 9, "inversión"), "dura": 0.6, "punteada": True, "punta": False, "color": "papel", "grosor": 3},
              txt("LA INVERSIÓN QUE NO LLEGÓ", 280, 110, 520, W(s, 9, "inversión") + 0.4, 26, "papel", "mono", opacidad=0.8)]},
          {"tipo": "barra", "x": 1360, "y": 470, "w": 820, "h": 80, "valor": 65, "llena": W(s, 10, "sesenta"), "en": W(s, 10) , "color": "rojo",
           "hijos": [txt("DE CADA 100 PESOS DE GASTO", 410, -40, 820, W(s, 10), 22, "papel", "mono")]},
          {"tipo": "barra", "x": 1360, "y": 640, "w": 820, "h": 34, "valor": 41, "llena": FIN(s, 10) - 0.5, "en": FIN(s, 10) - 0.8, "color": "#6d655a"}]
s06 = {
    "fondo": "#1d1813",
    "capas": red + mover(libro, CELDA) + mover(fuera, 2 * CELDA) + mover(grava, 3 * CELDA) + mover(cuenta, 4 * CELDA),
    "camara": [cam(lib_en - 0.4, 1, 1.3), cam(fuera_en - 0.5, 2, 1.3), cam(pz_en - 0.6, 3, 1.5), cam(cta_en - 0.5, 4, 1.4),
               cam(fin_en - 0.3, 2, 2.4, 1960 + 1000, 540, 0.42)],
    "sfx": [{"en": W(s, 3, "miles"), "nombre": "pluma", "volumen": 0.3}, {"en": W(s, 4, "cínica"), "nombre": "lapiz", "volumen": 0.35},
            {"en": pz_en + 0.2, "nombre": "engranaje", "volumen": 0.25, "dura": W(s, 7, "grava") - pz_en},
            {"en": W(s, 7, "grava") + 0.05, "nombre": "grava", "volumen": 0.5}, {"en": W(s, 7, "grava") + 0.12, "nombre": "traba", "volumen": 0.55}],
    "rotulos": [
        rot(W(s, 1), "cita", "«Las más altas autoridades, entre ellas Echenique y la mayoría de sus ministros […], encabezaban obscuros intereses»", 960, 900,
            alinea="centro", pie="Q, p. 174", ancho=1300, hasta=lib_en + 0.4),
        rot(lib_en + 0.4, "ficha", ["«EL GENERAL ECHENIQUE, PRESIDENTE DESPOJADO DEL PERÚ, EN SU VINDICACIÓN»", "NUEVA YORK, 1855 · Q, n. 117"], 110, 110, hasta=W(s, 4, "cínica") - 0.2, size=20),
        rot(W(s, 5, "pequeños"), "tira", "CONCENTRADOS «ENTRE UNOS CUANTOS COMERCIANTES Y ESPECULADORES» · Q, p. 173", 110, 110, hasta=pz_en + 0.6, size=20),
        rot(W(s, 10, "sesenta"), "tira", ["ECHENIQUE (1851–1855): ≈ 65 % DEL GASTO PÚBLICO", "ESTIMADO · Q, CUADRO A.7, p. 551"], 950, 200, hasta=fin_en + 0.6, size=22),
        rot(W(s, 10, "sesenta") + 1.2, "pie", "CASTILLA 1.º (1845–1851): 41 % · EL COSTO INCLUYE LA INVERSIÓN QUE NO LLEGÓ · 5,0 % DEL PBI", 950, 700, hasta=fin_en + 2.4),
    ],
}

# ───────────────────────────── ESC 7 · el primer caso de Quiroz ─────────────────────────────
s = "s07"
tes_en = W(s, 1, "tesis")
lib_en = W(s, 4, "libro")
via_en = W(s, 6)
LIMA, LON = (420, 760), (1500, 330)
tesis = [mesa(),
         {"tipo": "caja", "x": 960, "y": 300, "w": 900, "h": 110, "color": "#3b2a20", "en": 0.3, "sale": tes_en, "hijos": [
             txt("¿ADÓNDE FUE A PARAR ESA PLATA?", 450, 55, 880, 0.3, 40, "papel", "libro")]},
         img(G + "obj-09-folio-sencillo.png", 620, 560, 520, tes_en, entra="abajo", hijos=[
             txt(["ALFONSO W. QUIROZ", "TESIS DE BACHILLER · 1980"], 260, 180, 460, tes_en + 0.3, 24, "tinta", "maquina"),
             txt(["«La consolidación de la deuda", "interna peruana, 1850-1858»"], 260, 330, 460, tes_en + 0.9, 26, "tinta", "libro")]),
         {"tipo": "caja", "x": 1380, "y": 420, "w": 820, "h": 330, "color": "#26392f", "en": W(s, 2, "derrochado") - 0.4, "hijos": [
             tiza(["LA RIQUEZA DEL GUANO", "SE DERROCHÓ EN LUJOS"], 410, 95, 760, W(s, 2, "derrochado"), 36, alinea="centro", opacidad=0.65,
                  apaga=[{"en": W(s, 3, "encontró") + 0.5, "nivel": 0.4}]),
             {"tipo": "caja", "x": 410, "y": 100, "w": 640, "h": 6, "color": "rojo", "en": W(s, 3, "encontró"), "entra": "izq", "dura": 0.5},
             tiza(["LA DEUDA SE EXAGERÓ PARA", "ENRIQUECERSE A COSTA DEL ESTADO"], 410, 240, 780, W(s, 3, "exagerado"), 34, alinea="centro")]},
         img(H + "obj-18-libro-1855.png", 1380, 830, 420, lib_en, entra="cae", hijos=[txt(["LA DEUDA", "DEFRAUDADA", "1987"], 210, 150, 260, lib_en + 0.3, 22, "tinta", "imprenta")],
             foco=[{"en": W(s, 5, "como este"), "hasta": via_en}])]
viaje = [{"tipo": "velo", "id": "fondo", "w": 2040, "color": "#24312b", "en": 0, "entra": "corte"},
         {"tipo": "caja", "x": LIMA[0], "y": LIMA[1], "w": 22, "h": 22, "color": "ocre", "en": 0.2},
         img(V + "08_mapa_gran_bretana.svg", 960 + 40, 540, 1920, 0, sombra=False),
         txt("LIMA", LIMA[0] - 90, LIMA[1] + 50, 200, 0.2, 34, "papel", "imprenta"),
         txt("LONDRES", LON[0] + 40, LON[1] + 130, 260, 0.2, 34, "papel", "imprenta"),
         img(H + "obj-19-carta-1852.png", 700, 520, 220, W(s, 7, "carta"), entra="cae", hijos=[]),
         txt("MURRIETA · ARREGLO DE 1849", LON[0], LON[1] + 190, 420, W(s, 7, "misma"), 24, "ocre", "mono"),
         {"tipo": "flecha", "puntos": [list(LIMA), [900, 220], list(LON)], "en": W(s, 9, "envió"), "dura": 1.6, "peso": "pesado", "color": "ocre", "grosor": 4},
         medallon(H + "medallon-silueta-coronel.png", LIMA[0], LIMA[1], 150, W(s, 8, "mendiburu"),
                  mueve=[{"en": W(s, 9, "envió"), "dura": 0.8, "x": 700, "y": 360, "peso": "natural"}, {"en": W(s, 9, "envió") + 0.8, "dura": 0.8, "x": LON[0], "y": LON[1], "peso": "pesado"}]),
         img(G + "obj-06-sobre-pago.png", 1280, 640, 300, W(s, 10, "uno"), entra="cae", hijos=[txt(["RENEGOCIAR", "EL ARREGLO DE 1849"], 150, 110, 280, W(s, 10, "negociar"), 22, "tinta", "mono")]),
         img(G + "obj-04-vale.png", 1650, 610, 200, W(s, 11, "otro") + 0.2, rot=-12),
         img(G + "obj-06-sobre-pago.png", 1650, 660, 300, W(s, 11, "otro"), entra="cae"),
         {"tipo": "velo", "color": "#000000", "en": FIN(s, 11) + 1.6, "dura": 1.0, "fija": True},
         txt("PRÓXIMO · EL LAVADO", 960, 540, 1200, FIN(s, 11) + 2.4, 54, "papel", "titulo", fija=True, peso="solemne", dura=1.0)]
s07 = {
    "fondo": "#1d1813",
    "capas": tesis + mover(viaje, CELDA),
    "camara": [cam(via_en - 0.4, 1, 1.6)],
    "sfx": [{"en": tes_en + 0.1, "nombre": "hoja", "volumen": 0.3}, {"en": W(s, 3, "encontró"), "nombre": "lapiz", "volumen": 0.3},
            {"en": lib_en + 0.4, "nombre": "golpe", "volumen": 0.25}, {"en": W(s, 7, "carta") + 0.4, "nombre": "carta", "volumen": 0.35}]
           + [{"en": W(s, 9, "envió") + 0.4 * k, "nombre": "tic", "volumen": 0.3} for k in range(4)],
    "rotulos": [
        rot(0.6, "pie", "PRÓLOGO DE LA SERIE", 960, 380, alinea="centro", hasta=tes_en),
        rot(W(s, 2, "marcos"), "ficha", ["MARCOS CUETO, HISTORIADOR", "PRÓLOGO DEL LIBRO DE QUIROZ · Q, pp. 17–18"], 110, 110, hasta=W(s, 4) - 0.2, size=22),
        rot(W(s, 7, "septiembre"), "ficha", ["ECHENIQUE A LOS SEÑORES MURRIETA", "LIMA, 10 DE SEPTIEMBRE DE 1852 · Q, n. 139"], 110, 110, hasta=W(s, 9, "envió") - 0.2, size=22),
        rot(W(s, 9, "año"), "ficha", ["MANUEL DE MENDIBURU · 1853", "MINISTRO PLENIPOTENCIARIO EN LONDRES · Q, p. 179"], 110, 110, hasta=FIN(s, 11) + 1.4, size=22),
    ],
}

# ───────────────────────────── el video ─────────────────────────────
ESC = [
    ("s00", "gancho", s00, 3, "de «una deuda es una deuda» a «una deuda se puede inflar, y alguien la infló»",
     "la pila crece sola, con cámara quieta; el mar entra al costado sin tapar la pila; la pregunta y los tres papeles que vuelven", 1.6, "s00.mp3"),
    ("s01", "los papeles viejos", s01, 2, "de «el guano resolvió las deudas» a «el guano les puso precio a unos papeles que casi no valían nada, y el que iba a firmarlos llegaba debiendo favores»",
     "recorrido por la mesa, un lugar por idea: mapa, islas, trabajo, Estado y deuda de adentro, ejemplos, ley, vale, reclamos viejos, Echenique; al final, el tablero", 2.0, "s01.mp3"),
    ("s02", "la ley de los dos huecos", s02, 3, "de «pagar las deudas es una buena idea» a «una buena idea con dos huecos, y lo que entró por ellos tiene un nombre: corrupción»",
     "los huecos subrayados en la ley; el papel que cambia de mano; las cuatro manos con un tic cada una; la pizarra con la definición; la cámara se abre y quedan el circuito y su nombre", 2.0, "s02.mp3"),
    ("s03", "el expediente de Novoa", s03, 5, "de «así funcionaba» a «así se aprobó un reclamo que el presidente había dado por vencido»",
     "sistema de la escena 3 (versión F): presentación en primer plano y un papel por dueño; en «Días después» la mesa se apaga y el vale cae solo, con el único silencio del episodio", 2.0, "s03.mp3"),
    ("s04", "me los firmara de preferencia", s04, 3, "de «un caso» a «una red con un mariscal, coroneles y parientes»",
     "las cartas entran tensas y frenan al leerse; las siluetas sin cara alrededor de Torrico (satélites); el grabado de 1855 y la cámara al cigarro", 1.6, "s04.mp3"),
    ("s05", "de cinco a veinticuatro millones", s05, 4, "de «algunos casos» a «la deuda se multiplicó casi por cinco, y la red recibió su nombre»",
     "la misma pila del gancho vuelve a crecer; dos barras que no se suman; la palabra del episodio quieta; el grabado vuelve desde el cigarro y se abre", 1.6, "s05.mp3"),
    ("s06", "miles de familias", s06, 3, "de «alguien tendría que pararlos» a «el presidente decía que había beneficiado a miles de familias, y la cuenta dice lo contrario»",
     "el libro de Echenique y la nota del corrector; las siluetas afuera y los vales adentro; el engranaje que se traba con grava (única exageración); la barra de 65", 1.8, "s06.mp3"),
    ("s07", "el primer caso de Quiroz", s07, 1, "de «este caso es del siglo XIX» a «este caso es el comienzo de Quiroz, y todavía no termina»",
     "la tesis y el libro con su título; el viaje a Londres con un tic por tramo; dos sobres, uno cerrado; negro y la tarjeta del episodio siguiente", 5.0, "s07.mp3"),
]

MUSICA = {"s00": ("s00-animatic.mp3", 0.32), "s01": ("s01-animatic.mp3", 0.3), "s02": ("s02-animatic.mp3", 0.28), "s03": ("s03-animatic.mp3", 0.3),
          "s04": ("s04-animatic.mp3", 0.3), "s05": ("s05-animatic.mp3", 0.3), "s06": ("s06-animatic.mp3", 0.28), "s07": ("s07-animatic.mp3", 0.34)}
AMB = {"s00": [{"nombre": "cuarto", "nivel": 0.5}], "s01": [{"nombre": "mar", "nivel": 0.8, "hasta_beat": "trabajo_fin"}, {"nombre": "cuarto", "nivel": 0.5, "desde_beat": "trabajo_fin"}],
       "s02": [{"nombre": "cuarto", "nivel": 0.5}], "s03": [{"nombre": "cuarto", "nivel": 0.5}], "s04": [{"nombre": "cuarto", "nivel": 0.5, "hasta_beat": "grabado"},
       {"nombre": "viento", "nivel": 0.5, "desde_beat": "grabado", "hasta_beat": "tablero"}, {"nombre": "cuarto", "nivel": 0.5, "desde_beat": "tablero"}],
       "s05": [{"nombre": "cuarto", "nivel": 0.5}], "s06": [{"nombre": "cuarto", "nivel": 0.5}], "s07": [{"nombre": "cuarto", "nivel": 0.5}]}
BEATS = {
    "s00": {"pila": GOLPE},
    "s01": {"islas": W("s01", 2, "islas"), "trabajo_fin": W("s01", 6) - 0.3, "tablero": W("s01", 21)},
    "s02": {"pizarra": W("s02", 10)},
    "s03": {"dias": W("s03", 10), "cifra": W("s03", 11, "novecientos"), "silencio_desde": FIN("s03", 11) + 0.05, "silencio_hasta": W("s03", 12) - 0.05},
    "s04": {"grabado": W("s04", 10, "grabado"), "tablero": W("s04", 12)},
    "s05": {"palabra": W("s05", 8, "consolidados")},
    "s06": {"grava": W("s06", 7, "grava")},
    "s07": {"negro": FIN("s07", 11) + 1.6},
}
CAMARA = {
    "s01": [{"beat": "islas", "movimiento": "del mapa a Pisco y a las islas; después, de un lugar de la mesa al siguiente", "motivo": "la voz recorre de la costa a las islas, de la plata de afuera a la deuda de adentro: el espectador recorre con ella"},
            {"beat": "tablero", "movimiento": "al tablero del «Entonces»", "motivo": "junta lo dicho en una imagen (§8)"}],
    "s02": [{"beat": "pizarra", "movimiento": "paneo a la pizarra y, al final, se abre", "motivo": "del mecanismo a su nombre; al abrirse quedan juntos el circuito y la definición"}],
    "s03": [{"beat": "cifra", "movimiento": "quieta hasta el final; se abre al tablero", "motivo": "la cifra pesa con la cámara quieta; el tablero junta a los cuatro"}],
    "s04": [{"beat": "grabado", "movimiento": "se acerca del grabado al cigarro y vuelve a la mesa", "motivo": "el dato que la voz nombra es el cigarro"}],
    "s05": [{"beat": "palabra", "movimiento": "vuelve al grabado desde el cigarro y se abre a la imagen entera", "motivo": "lo que la ESC 4 dejó abierto se cierra con la palabra"}],
    "s06": [{"beat": "grava", "movimiento": "de la red al libro, a los excluidos, a la pizarra y a la barra; al final se abre", "motivo": "cada lugar responde a la frase que lo nombra; el «Entonces» junta los cuatro"}],
    "s07": [{"beat": "negro", "movimiento": "del libro al mapa", "motivo": "el viaje de los vales que dice la voz"}],
}

escenas = []
for sid, seccion, props, intens, cambio, intencion, cola, voz in ESC:
    props.setdefault("camara", [])
    e = {"id": sid, "seccion": seccion, "componente": "Mesa", "duracion_s": T[sid]["duracion"], "cola_s": cola, "intensidad": intens,
         "cambio": cambio, "intencion": intencion, "transicion_salida": "corte", "beats_ajustados": True, "beats": {k: round(v, 2) for k, v in BEATS[sid].items()},
         "props": props, "audio": {"musica": {"archivo": MUSICA[sid][0], "nivel": MUSICA[sid][1]}, "ambientes": AMB[sid], "duck_db": -15}}
    if sid in CAMARA:
        e["camara"] = CAMARA[sid]
    if sid == "s03":
        e["audio"]["silencio"] = {"desde_beat": "silencio_desde", "hasta_beat": "silencio_hasta"}
    escenas.append(e)

video = {
    "id": "003-la-deuda-defraudada",
    "titulo": "Ep. 3 · La deuda defraudada",
    "formato": "largo", "fps": 30, "ancho": 1920, "alto": 1080,
    "paleta": {"fondo": "#1d1813", "papel": "#ede4d3", "ocre": "#c2a878", "rojo": "#b3261e", "verde": "#5e6b4e"},
    "pregunta_central": "¿Cómo se infla la deuda de un país que, por fin, puede pagarla?",
    "atmosfera": {"grano": 0.08, "vineta": 0.4},
    "excepciones": [
        {"regla": "paleta", "motivo": "las ilustraciones de la galería del episodio (mar, islas, barco, trabajadores) y las láminas de VectorCraft traen sus colores; la pizarra es verde (DIRECCION_DE_VIDEO §2.3)"},
        {"regla": "texto-repite-voz", "escenas": ["s00"], "motivo": "la pregunta central se escribe mientras se dice: es la que el episodio responde (guion v2, ESC 0)"},
        {"regla": "estados-musica", "motivo": "animatic: las pistas de Suno del episodio no existen todavía; la música es provisional, recortada de la biblioteca del canal (REGLAS_SUNO, regla 16)"},
    ],
    "escenas": escenas,
}
(AQUI / "escenas.json").write_text(json.dumps(video, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("escenas.json:", sum(T[s]["duracion"] for s in T), "s de voz;", sum(len(e["props"]["capas"]) for e in escenas), "capas;",
      sum(len(e["props"].get("rotulos", [])) for e in escenas), "rótulos")
