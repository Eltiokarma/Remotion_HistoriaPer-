"""El mapa del cierre (s10): el Virreinato del Perú que se parte, hasta quedar en puntitos desunidos.

    python3 historia/videos/001-el-hombre/diseno/mapa_virreinato.py

Pedido de Gerson (2026-12-12): «mapa del Virreinato del Perú en Sudamérica fraccionándose por los territorios perdidos con
vecinos, hasta quedar en puntitos desunidos». Aprobó las dos etapas (las reformas borbónicas y las pérdidas de la república),
con la fecha de cada pérdida.

Datos: Natural Earth 1:50m por `world-atlas` (dominio público). Las piezas son un **esquema aproximado** con fronteras de hoy:
- Nueva Granada (1739): Colombia, Venezuela, Ecuador y Panamá. Río de la Plata (1776): Argentina, Uruguay, Paraguay y Bolivia.
  Chile (1798): Chile al sur de la quebrada de Camarones (19,2° S) sin Tarapacá ni Arica, que eran del Perú.
- Arica (1929) y Tarapacá (1883): Chile entre 17,5° y 19,2° S y entre 19,2° y 21,6° S (el río Loa).
- Colombia (1922): la franja entre el Putumayo y el Caquetá y el trapecio de Leticia (Caquetá trazado a mano por cinco puntos).
- Brasil (1909): el reclamo peruano al este de la frontera actual en el Acre y el alto Purús, como polígono a mano.
Cada pieza es un SVG del mismo encuadre (1920 × 1080): en la escena van todas en el mismo lugar y cada una se mueve sola.
Colores (teoria-del-color, calculados sobre el fondo #1c1b19): lo que queda, ocre de la paleta #c2a878 (7,5:1); la pérdida,
rojo apagado #b0503f (3,1:1, el mínimo de una parte gráfica); los vecinos, #2c2924 con contorno #5a5246 (solo contexto).
Las pérdidas no se distinguen entre sí por color: cada una lleva su nombre y su año al lado (no depender solo del color).
"""
import json
import math
import random
import subprocess
from pathlib import Path

from shapely.geometry import Polygon, box, mapping, shape
from shapely.ops import unary_union

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parents[2]
SALIDA = RAIZ / "public" / "videos" / "001-el-hombre" / "imagenes" / "mapa"
SALIDA.mkdir(parents=True, exist_ok=True)

OCRE, PERDIDA, VECINO, CONTORNO, PAPEL = "#c2a878", "#b0503f", "#2c2924", "#5a5246", "#ede4d3"

js = """
const w=require('world-atlas/countries-50m.json');const t=require('topojson-client');
const f=t.feature(w,w.objects.countries);process.stdout.write(JSON.stringify(f));
"""
geo = json.loads(subprocess.run(["node", "-e", js], cwd=RAIZ, capture_output=True, text=True, check=True).stdout)
PAIS = {f["properties"]["name"]: shape(f["geometry"]) for f in geo["features"]}
SA = ["Colombia", "Venezuela", "Ecuador", "Panama", "Peru", "Bolivia", "Chile", "Argentina", "Uruguay", "Paraguay", "Brazil", "Guyana", "Suriname"]
for n in SA:
    assert n in PAIS, n
# sin las islas lejanas (Galápagos, Malvinas no están; Juan Fernández y Pascua sí): solo el continente
CONT = box(-92, -56, -30, 13.5)
G = {n: PAIS[n].intersection(box(-82, -56, -34, 13.5)) for n in SA}
G["Guayana Francesa"] = PAIS["France"].intersection(box(-55, 1, -51, 6.5))

# proyección: Mercator transversal sencilla no hace falta; Mercator recortado, centrado a la derecha del cuadro
X0, Y0, ESC = 1200, 285, 11.2   # px por grado de longitud: el continente cabe entre y 130 y 1030, a la derecha del cuadro


def pxy(lon, lat):
    y = math.degrees(math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))
    return X0 + (lon + 60) * ESC, Y0 - (y - 0) * ESC


def ruta(geom):
    polys = [geom] if geom.geom_type == "Polygon" else list(getattr(geom, "geoms", []))
    out = []
    for p in polys:
        if p.geom_type != "Polygon" or p.area < 0.02:
            continue
        for anillo in [p.exterior, *p.interiors]:
            pts = [pxy(x, y) for x, y in anillo.coords]
            out.append("M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z")
    return "".join(out)


def svg(nombre, capas):
    cuerpo = "".join(capas)
    (SALIDA / nombre).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">{cuerpo}</svg>', encoding="utf-8")


def pieza(geom, relleno, linea=PAPEL, alfa_linea=0.55, grosor=1.6):
    return f'<path d="{ruta(geom)}" fill="{relleno}" stroke="{linea}" stroke-opacity="{alfa_linea}" stroke-width="{grosor}" stroke-linejoin="round" fill-rule="evenodd"/>'


# ── las piezas ──
CHILE = G["Chile"]
ARICA = CHILE.intersection(box(-75, -19.2, -66, -17.4))
TARAPACA = CHILE.intersection(box(-75, -21.6, -66, -19.2))
CHILE_SUR = CHILE.difference(box(-75, -21.6, -66, -17.4))
COL = G["Colombia"]
# el Caquetá, de oeste a este (aprox.: Solano, Araracuara, La Pedrera) y el trapecio de Leticia (al sur del Putumayo)
CAQUETA = [(-75.6, 1.2), (-74.2, 0.55), (-72.4, -0.6), (-70.9, -1.05), (-69.4, -1.3)]
ZONA_1922 = COL.intersection(Polygon([(-77.5, -5), *CAQUETA, (-69.0, -5)]))
ZONA_1922 = unary_union([ZONA_1922, COL.intersection(box(-70.2, -4.3, -69.3, -2.2))])
COL_RESTO = COL.difference(ZONA_1922)
BRA = G["Brazil"]
ZONA_1909 = BRA.intersection(Polygon([(-73.8, -7.2), (-72.0, -7.0), (-68.6, -8.0), (-67.5, -10.0), (-69.6, -11.0), (-72.6, -10.0), (-73.8, -9.0)]))
BRA_RESTO = BRA.difference(ZONA_1909)

NUEVA_GRANADA = unary_union([COL, G["Venezuela"], G["Ecuador"], G["Panama"]])
RIO_PLATA = unary_union([G["Argentina"], G["Uruguay"], G["Paraguay"], G["Bolivia"]])
PERU_HOY = G["Peru"]
VECINOS = unary_union([BRA_RESTO, G["Guyana"], G["Suriname"], G["Guayana Francesa"]])

PIEZAS = {
    "vecinos.svg": [pieza(VECINOS, VECINO, CONTORNO, 1, 1.2)],
    "nueva-granada.svg": [pieza(unary_union([COL_RESTO, G["Venezuela"], G["Ecuador"], G["Panama"]]), OCRE)],
    "rio-de-la-plata.svg": [pieza(RIO_PLATA, OCRE)],
    "chile.svg": [pieza(CHILE_SUR, OCRE)],
    "tarapaca.svg": [pieza(TARAPACA, OCRE)],
    "arica.svg": [pieza(ARICA, OCRE)],
    "colombia-1922.svg": [pieza(ZONA_1922, OCRE)],
    "brasil-1909.svg": [pieza(ZONA_1909, OCRE)],
    "peru.svg": [pieza(PERU_HOY, OCRE)],
}
# la versión roja de cada pérdida (se funde sobre la ocre cuando se separa)
for k in ["nueva-granada", "rio-de-la-plata", "chile", "tarapaca", "arica", "colombia-1922", "brasil-1909"]:
    PIEZAS[f"{k}-roja.svg"] = [PIEZAS[f"{k}.svg"][0].replace(f'fill="{OCRE}"', f'fill="{PERDIDA}"')]
for n, capas in PIEZAS.items():
    svg(n, capas)

# ── el Perú de hoy en sus 24 departamentos (Gerson, 2026-12-12: «se tiene que seguir rompiendo… en cada departamento»). Natural
# Earth 1:10m Admin 1 (dominio público), extracto del Perú en peru_departamentos.geojson. Natural Earth separa «Lima Province» (Lima
# Metropolitana) y el Callao: aquí van unidos al departamento de Lima, para contar 24. Cada departamento se recorta al contorno del
# Perú que ya usa el mapa (world-atlas 50m) y lo que sobra del recorte se suma al departamento más cercano: así, al cambiar el Perú
# entero por sus piezas, no se abre ni un hueco.
DEP = {}
for f in json.loads((AQUI / "peru_departamentos.geojson").read_text(encoding="utf-8"))["features"]:
    n = f["properties"]["name"]
    n = "Lima" if n in ("Lima Province", "Callao") else n
    DEP[n] = unary_union([DEP[n], shape(f["geometry"])]) if n in DEP else shape(f["geometry"])
assert len(DEP) == 24, len(DEP)
DEP = {n: g.buffer(0).intersection(PERU_HOY) for n, g in DEP.items()}
resto = PERU_HOY.difference(unary_union(list(DEP.values())))
for trozo in ([resto] if resto.geom_type == "Polygon" else list(getattr(resto, "geoms", []))):
    if trozo.is_empty:
        continue
    n = min(DEP, key=lambda k: DEP[k].distance(trozo))
    DEP[n] = unary_union([DEP[n], trozo])
import unicodedata  # noqa: E402


def slug(n):
    return unicodedata.normalize("NFKD", n).encode("ascii", "ignore").decode().lower().replace(" ", "-")


departamentos = []
for n, g in sorted(DEP.items()):
    svg(f"dep-{slug(n)}.svg", [pieza(g, OCRE)])
    svg(f"dep-{slug(n)}-roja.svg", [pieza(g, PERDIDA)])  # desde el 16, el Perú también se vuelve pérdida
    a, b, c, d = g.bounds
    (x0, y0), (x1, y1) = pxy(a, d), pxy(c, b)
    cx, cy = pxy(g.centroid.x, g.centroid.y)
    departamentos.append({"nombre": n, "src": f"dep-{slug(n)}.svg", "centro": [round(cx), round(cy)]})

# dónde queda cada pieza en el cuadro (para las etiquetas): el centro de su caja, en px
def centro(geom):
    a, b, c, d = geom.bounds
    (x0, y0), (x1, y1) = pxy(a, d), pxy(c, b)
    return [round((x0 + x1) / 2), round((y0 + y1) / 2)]


info = {"departamentos": departamentos, "centros": {"nueva-granada": centro(NUEVA_GRANADA), "rio-de-la-plata": centro(RIO_PLATA), "chile": centro(CHILE_SUR),
        "tarapaca": centro(TARAPACA), "arica": centro(ARICA), "colombia-1922": centro(ZONA_1922), "brasil-1909": centro(ZONA_1909), "peru": centro(PERU_HOY)},
        "caja": [*pxy(-82, 13.5), *pxy(-34, -56)]}
(SALIDA / "mapa.json").write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps(info["centros"]), info["caja"])
