"""Ep. 1 v5 · corta las hojas de Higgsfield del 3 de diciembre de 2026 (notas de Gerson al A4) en piezas sin fondo.

Desde historia/:  python3 videos/005-la-plata-y-el-mercurio/recortar_v5.py
Mismo flujo que recortar_v4.py (un componente conexo del alfa por pieza), con tres cosas nuevas:
  · hojas en cuadrícula (se ordenan por fila y luego de izquierda a derecha);
  · ciclos de animación: todos los cuadros de un ciclo salen en un lienzo del MISMO tamaño y con el mismo registro
    (ancla por pico, pies, cabeza o borde, según el ciclo), y su espejo para el otro lado;
  · fondos por capas: cielo y mar repetibles en horizontal (se funde el borde derecho con el izquierdo), la panorámica
    mina → almacén empalmada por una costura de mínimo contraste, y el mapa con sus ciudades en píxeles.
Escribe las medidas en medidas_v5.json. Requiere numpy, Pillow y scipy; para el cotejo de la costa del mapa,
node_modules/world-atlas (Natural Earth, dominio público) convertido a GeoJSON (ver `costa_real`). Todo queda fuera de git (R2).
"""
import json
import subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
P = Path('public')
EXP = P / 'compartido/imagenes/expediente'
H5 = P / 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield'
RET = P / 'videos/003-la-deuda-defraudada/imagenes/retratos'
AQUI = Path(__file__).parent
medidas = {}


def anota(destino, im, **extra):
    medidas[str(destino.relative_to(P))] = {'tam': list(im.size), **extra} if extra else list(im.size)


def guarda(im, destino, **extra):
    destino.parent.mkdir(parents=True, exist_ok=True)
    if destino.suffix == '.jpg':
        im.convert('RGB').save(destino, quality=92)
    else:
        im.save(destino, optimize=True)
    anota(destino, im, **extra)


def componentes(hoja, n, alfa_min=40, area_min=20000, une=14, filas=1, nucleo=None, tijera=()):
    """Devuelve n piezas RGBA (matriz completa con lo ajeno borrado, y su caja), ordenadas por fila y por x.
    `tijera`: franjas verticales (x0, x1) que se vacían antes, para separar dos piezas cuyo papel se toca."""
    im = Image.open(hoja).convert('RGBA')
    a = np.array(im)
    for x0, x1 in tijera:
        a[:, x0:x1, 3] = 0
    m = a[:, :, 3] > alfa_min
    etiq, _ = ndimage.label(ndimage.binary_dilation(m, iterations=une) if une else m)
    if nucleo:
        nuc, _ = ndimage.label(a[:, :, 3] > nucleo)
        tam = np.bincount(nuc.ravel())
        nuc[tam[nuc] < area_min // 4] = 0
        iy, ix = ndimage.distance_transform_edt(nuc == 0, return_distances=False, return_indices=True)
        etiq = np.where(m, nuc[iy, ix], 0)
    cajas = [(k + 1, c) for k, c in enumerate(ndimage.find_objects(etiq))
             if c is not None and (c[0].stop - c[0].start) * (c[1].stop - c[1].start) > area_min]
    alto_fila = im.height / filas
    cajas.sort(key=lambda kc: (int(((kc[1][0].start + kc[1][0].stop) / 2) // alto_fila), kc[1][1].start))
    assert len(cajas) == n, f'{hoja}: {len(cajas)} piezas, se esperaban {n}'
    salida = []
    for k, c in cajas:
        b = a.copy()
        b[:, :, 3] = np.where((etiq == k) & m, b[:, :, 3], 0)
        ys, xs = np.where(b[:, :, 3] > alfa_min)
        salida.append((b, (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)))
    return salida


def piezas(hoja, destinos, margen=8, **kw):
    for destino, (b, (x0, y0, x1, y1)) in zip(destinos, componentes(hoja, len(destinos), **kw)):
        h, w = b.shape[:2]
        guarda(Image.fromarray(b).crop((max(0, x0 - margen), max(0, y0 - margen), min(w, x1 + margen), min(h, y1 + margen))), destino)


def ciclo(hoja, n, prefijo, ancla_x, ancla_y, filas=1, espejo=None, margen=10, sub=None, **kw):
    """Cuadros de un ciclo en un lienzo común. Anclas: 'izq'/'der'/'arriba'/'abajo' (borde de la pieza), 'centro' (caja),
    'cabeza' (centro de masa del 40 % superior, que no se mueve con las patas ni la cola), 'pico' (el punto más a la
    izquierda: la punta del pico cuando vuela a la izquierda), 'celda' (la posición que le dio el modelo en su celda).
    `sub` = (i0, i1) toma solo esos componentes de la hoja. Con `espejo` = (sufijo_original, sufijo_espejo) guarda los dos lados."""
    todos = componentes(hoja, kw.pop('total', n), filas=filas, **kw)
    cols = len(todos) // filas
    comp = list(enumerate(todos))[slice(*sub)] if sub else list(enumerate(todos))
    W, H = Image.open(hoja).size
    cuadros = []
    for gi, (b, (x0, y0, x1, y1)) in comp:
        alfa = b[y0:y1, x0:x1, 3] > 40
        ys, xs = np.where(alfa)

        def ancla(modo, eje):
            lo, hi = (0, x1 - x0) if eje == 'x' else (0, y1 - y0)
            if modo in ('izq', 'arriba'):
                return lo
            if modo in ('der', 'abajo'):
                return hi
            if modo == 'centro':
                return (lo + hi) / 2
            if modo == 'cabeza':
                sel = ys < 0.4 * (y1 - y0)
                return float((xs if eje == 'x' else ys)[sel].mean())
            if modo == 'pico':
                sel = xs <= xs.min() + 6
                return float(xs.min()) if eje == 'x' else float(ys[sel].mean())
            if modo == 'celda':
                return (W / cols) * (gi % cols + 0.5) - x0 if eje == 'x' else (H / filas) * (gi // cols + 0.5) - y0
            raise ValueError(modo)
        cuadros.append((Image.fromarray(b).crop((x0, y0, x1, y1)), ancla(ancla_x, 'x'), ancla(ancla_y, 'y')))
    izq = max(ax for _, ax, _ in cuadros)
    arr = max(ay for _, _, ay in cuadros)
    der = max(c.width - ax for c, ax, _ in cuadros)
    aba = max(c.height - ay for c, _, ay in cuadros)
    tam = (int(round(izq + der)) + 2 * margen, int(round(arr + aba)) + 2 * margen)
    for i, (c, ax, ay) in enumerate(cuadros, 1):
        lienzo = Image.new('RGBA', tam, (0, 0, 0, 0))
        lienzo.paste(c, (int(round(izq - ax)) + margen, int(round(arr - ay)) + margen))
        if espejo:
            guarda(lienzo, prefijo.with_name(f'{prefijo.name}-{espejo[0]}-{i}.png'))
            guarda(lienzo.transpose(Image.FLIP_LEFT_RIGHT), prefijo.with_name(f'{prefijo.name}-{espejo[1]}-{i}.png'))
        else:
            guarda(lienzo, prefijo.with_name(f'{prefijo.name}-{i}.png'))


def al_alfa(origen, destino, margen=0):
    e = Image.open(origen).convert('RGBA')
    x0, y0, x1, y1 = e.split()[3].point(lambda v: 255 if v > 30 else 0).getbbox()
    guarda(e.crop((max(0, x0 - margen), max(0, y0 - margen), min(e.width, x1 + margen), min(e.height, y1 + margen))), destino)


def de_noche(origen):
    """La misma pieza a la luz de la luna (igual que en recortar_v4.py): se oscurece y se lleva al añil; el alfa no cambia."""
    a = np.array(Image.open(origen).convert('RGBA')).astype(np.float32)
    gris = (a[:, :, :3] * [0.3, 0.59, 0.11]).sum(axis=2, keepdims=True)
    a[:, :, :3] = np.clip((gris * 0.55 + a[:, :, :3] * 0.45) * np.array([0.34, 0.42, 0.62]) + np.array([6, 9, 22]), 0, 255)
    guarda(Image.fromarray(a.astype(np.uint8)), origen.with_name(origen.stem + '-noche.png'))


def repetible(origen, destino, solape=384):
    """Capa que se repite en horizontal sin costura: el borde derecho se funde sobre el izquierdo. Ancho final = ancho − solape."""
    a = np.array(Image.open(origen).convert('RGB')).astype(np.float32)
    w = a.shape[1] - solape
    t = np.linspace(0, 1, solape)[None, :, None]
    b = a[:, :w].copy()
    b[:, :solape] = a[:, w:] * (1 - t) + a[:, :solape] * t
    guarda(Image.fromarray(b.astype(np.uint8)), destino, repetible_en_x=True)


def empalma(paneles, destino, solape=440, pluma=70):
    """Une paneles de izquierda a derecha: en la franja de solape busca la costura vertical donde menos se diferencian
    (programación dinámica) y funde ±pluma px. Antes iguala la altura (desplaza el panel para que casen los perfiles,
    ±40 px como mucho) y al final recorta las filas que el desplazamiento dejó sin imagen."""
    ims = [np.array(Image.open(p).convert('RGB')).astype(np.float32) for p in paneles]
    alto = ims[0].shape[0]
    total, cortes, desfases = ims[0], [], [0]
    for b in ims[1:]:
        fa, fb = total[:, -solape:], b[:, :solape]
        perfil = lambda x: x.mean(axis=1).mean(axis=1)
        pa, pb = perfil(fa), perfil(fb)
        dy = min(range(-40, 41), key=lambda d: np.abs(pa[100:-100] - np.roll(pb, d)[100:-100]).mean() + abs(d) * 0.01)
        b = np.roll(b, dy, axis=0)
        fb = b[:, :solape]
        b = b * (fa.mean(axis=(0, 1)) / fb.mean(axis=(0, 1)))  # iguala el tono del papel
        fb = b[:, :solape]
        dif = np.abs(fa - fb).sum(axis=2)
        dif = ndimage.uniform_filter(dif, 15)
        costo = dif.copy()
        for y in range(1, alto):
            ant = costo[y - 1]
            costo[y] += np.minimum(ant, np.minimum(np.roll(ant, 1), np.roll(ant, -1)))
        costo[:, :pluma] = costo[:, -pluma:] = 1e12
        x = int(np.argmin(costo[-1]))
        costura = np.zeros(alto, int)
        for y in range(alto - 1, -1, -1):
            costura[y] = x
            if y:
                x0 = max(pluma, x - 1)
                x = x0 + int(np.argmin(costo[y - 1, x0:min(solape - pluma, x + 2)]))
        xs = np.arange(solape)[None, :]
        peso = np.clip((xs - costura[:, None] + pluma) / (2 * pluma), 0, 1)
        peso = (peso * peso * (3 - 2 * peso))[:, :, None]
        franja = fa * (1 - peso) + fb * peso
        cortes.append(total.shape[1] - solape + int(np.median(costura)))
        desfases.append(dy)
        total = np.concatenate([total[:, :-solape], franja, b[:, solape:]], axis=1)
    arriba, abajo = max(0, max(desfases)), max(0, -min(desfases))
    total = total[arriba:alto - abajo]
    guarda(Image.fromarray(np.clip(total, 0, 255).astype(np.uint8)), destino, costuras_x=cortes, desfase_vertical_px=desfases,
           filas_recortadas=[arriba, abajo])


# ---------- 1 · mapa del virreinato (nota 1) ----------
# Proyección equirrectangular: x e y son lineales en longitud y latitud, así que cualquier lugar se ubica con dos reglas de tres.
LON0, LON1, LAT0, LAT1 = -92.0, -53.0, 4.25, -25.0
CIUDADES = {'Lima': (-77.04, -12.05), 'Huancavelica': (-74.97, -12.79), 'Potosí': (-65.75, -19.58), 'Cusco': (-71.97, -13.52),
            'Quito': (-78.51, -0.22), 'Pisco': (-76.20, -13.71), 'Callao': (-77.15, -12.06), 'Tinta': (-71.40, -14.14),
            'Arica': (-70.31, -18.48), 'Guayaquil': (-79.89, -2.19), 'Lago Titicaca (centro)': (-69.35, -15.85)}


def costa_real(w, h):
    """Máscara de tierra de Natural Earth 1:50m (world-atlas, dominio público) en el mismo encuadre del mapa."""
    js = subprocess.run(['node', '--input-type=module', '-e',
                         "import fs from 'fs';import {feature} from 'topojson-client';"
                         "const t=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-50m.json'));"
                         "process.stdout.write(JSON.stringify(feature(t,t.objects.land)))"], capture_output=True, text=True, check=True).stdout
    g = json.loads(js)
    xy = lambda lon, lat: ((lon - LON0) / (LON1 - LON0) * w, (LAT0 - lat) / (LAT0 - LAT1) * h)
    im = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(im)
    for f in (g['features'] if g['type'] == 'FeatureCollection' else [g]):
        gm = f['geometry']
        for p in (gm['coordinates'] if gm['type'] == 'MultiPolygon' else [gm['coordinates']]):
            xs = [c[0] for c in p[0]]
            if max(xs) - min(xs) > 180 or max(xs) < LON0 - 5 or min(xs) > LON1 + 5:
                continue
            d.polygon([xy(c[0], c[1]) for c in p[0]], fill=255)
    return np.array(im) > 0


MAPA = H5 / 'mapas/mapa-virreinato-peru-original.png'
mapa = Image.open(MAPA).convert('RGB')
W, H = mapa.size
ciudades_px = {n: [round((lo - LON0) / (LON1 - LON0) * W), round((LAT0 - la) / (LAT0 - LAT1) * H)] for n, (lo, la) in CIUDADES.items()}
ch = np.array(mapa.resize((W // 4, H // 4)).filter(ImageFilter.GaussianBlur(2))).astype(int)
tierra = ndimage.binary_opening((ch[:, :, 0] - ch[:, :, 1]) >= 18, iterations=2)  # el mar es gris verdoso; la tierra, crema
real = costa_real(W // 4, H // 4)
iou = float((real & tierra).sum() / (real | tierra).sum())
guarda(mapa, H5 / 'mapas/mapa-virreinato-peru.jpg',
       proyeccion='equirrectangular (lineal en longitud y latitud)',
       encuadre={'lon_izquierda': LON0, 'lon_derecha': LON1, 'lat_arriba': LAT0, 'lat_abajo': LAT1},
       formula='x = (lon − lon_izquierda) / (lon_derecha − lon_izquierda) × ancho ;  y = (lat_arriba − lat) / (lat_arriba − lat_abajo) × alto',
       ciudades_px=ciudades_px,
       cotejo_costa={'contra': 'Natural Earth 1:50m (world-atlas, dominio público)', 'iou_tierra': round(iou, 4),
                     'nota': 'la costa generada calca la real; el lago Titicaca es un polígono aproximado nuestro'})
medidas[str((H5 / 'mapas/mapa-virreinato-peru-original.png').relative_to(P))] = [W, H]

# ---------- 2 y 3 · medallones de retrato (notas 7, 9, 34) ----------
for n in ('medallon-felipe-iv', 'medallon-felipe-v', 'medallon-tupac-amaru'):
    anota(RET / f'{n}.png', Image.open(RET / f'{n}.png'))

# ---------- 4 · medallones-silueta de tipo (notas 20, 23, 35, 36), en lienzo cuadrado ----------
nombres = ('curaca', 'cura-doctrinero', 'clerigo', 'intendente', 'juez-residencia', 'visitador-togado')
for nombre, (b, (x0, y0, x1, y1)) in zip(nombres, componentes(H5 / 'medallones-siluetas-hoja-v5.png', 6, filas=2, une=0)):
    c = Image.fromarray(b).crop((x0, y0, x1, y1))
    lado = max(c.size) + 16
    lienzo = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
    lienzo.paste(c, ((lado - c.width) // 2, (lado - c.height) // 2))
    guarda(lienzo, H5 / f'medallon-silueta-{nombre}.png')

# ---------- 5 · gato «thug life» (nota 16): tres cuadros con el mismo recorte, para que no salten ----------
M, C, G = EXP / 'mascotas', EXP / 'mascotas/cuervo/ciclos', EXP / 'mascotas/gato/ciclos'
thug = [Image.open(M / f'gato-thug-original-{k}.png').convert('RGBA') for k in ('base', 'brillo', 'guino')]
cajas = [t.split()[3].point(lambda v: 255 if v > 30 else 0).getbbox() for t in thug]
caja = (min(c[0] for c in cajas), min(c[1] for c in cajas), max(c[2] for c in cajas), max(c[3] for c in cajas))
for t, k in zip(thug, ('base', 'brillo', 'guino')):
    guarda(t.crop(caja), EXP / f'mascotas/gato/gato-thug-{k}.png')

# ---------- 6 · ciclos de las mascotas (notas 2, 8, 11, 29, 38, 45) ----------
ciclo(M / 'cuervo-hoja-7.png', 8, C / 'cuervo-vuelo', 'pico', 'pico', filas=2, espejo=('izq', 'der'), une=6)
ciclo(M / 'cuervo-hoja-8.png', 4, C / 'cuervo-aterriza', 'centro', 'celda', espejo=('izq', 'der'), une=6)
ciclo(M / 'cuervo-hoja-9.png', 4, C / 'cuervo-espia', 'der', 'abajo', une=6)
ciclo(M / 'cuervo-hoja-10.png', 6, C / 'cuervo-camina', 'cabeza', 'abajo', filas=2, espejo=('der', 'izq'), une=6)
ciclo(M / 'gato-hoja-5.png', 8, G / 'gato-camina', 'cabeza', 'abajo', filas=2, espejo=('der', 'izq'), une=6)
ciclo(M / 'gato-hoja-6.png', 4, G / 'gato-asoma', 'izq', 'celda', espejo=('der', 'izq'), une=10, area_min=4000)
ciclo(M / 'gato-hoja-7.png', 4, G / 'gato-sentado', 'cabeza', 'abajo', une=6)
ciclo(M / 'mascotas-hoja-espaldas.png', 4, G / 'gato-espaldas', 'cabeza', 'abajo', filas=2, total=8, sub=(0, 4), une=6)
ciclo(M / 'mascotas-hoja-espaldas.png', 4, C / 'cuervo-espaldas', 'cabeza', 'abajo', filas=2, total=8, sub=(4, 8), une=6)

# ---------- 7, 12, 13, 14 · recortes en semitono con borde de tijera ----------
HJ, R = EXP / 'hojas', EXP / 'recortes'
vox = dict(alfa_min=90, une=0, nucleo=250)
piezas(HJ / 'recortes-hoja-contrabando.png', [R / f'contrabando-{n}.png' for n in ('telas', 'loza', 'barriles', 'botellas', 'encajes', 'cuchilleria')], filas=2, **vox)
piezas(HJ / 'recortes-hoja-cargos.png', [R / f'{n}.png' for n in ('corona-real', 'bolsa-monedas-cargo', 'nombramiento-sello', 'silla-cargo', 'guerra-europa')], filas=2, **vox)
piezas(HJ / 'recortes-hoja-barras-v5.png', [R / f'{n}.png' for n in ('barras-plata-muro', 'barras-plata-pila-grande', 'barra-plata-suelta-1', 'barra-plata-suelta-2', 'barra-plata-suelta-3')],
       alfa_min=90, une=0, nucleo=250, area_min=12000, tijera=[(979, 986)])
# el muro, sin el borde de papel, para repetirlo como mosaico
muro = Image.open(R / 'barras-plata-muro.png')
dentro = ndimage.binary_erosion(np.array(muro)[:, :, 3] > 250, iterations=22)
ys, xs = np.where(dentro)
guarda(muro.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)).convert('RGB'), R / 'barras-plata-muro-mosaico.jpg', repetible_en_x=True, repetible_en_y=True)
# monedas: montón, las dos pilas (su papel se toca: una pieza) y ocho sueltas (dos columnas de cuatro)
comp = componentes(HJ / 'recortes-hoja-monedas-oro.png', 10, alfa_min=90, une=0, nucleo=250, area_min=6000)
comp.sort(key=lambda bc: bc[1][0])
sueltas = sorted(comp[2:], key=lambda bc: (bc[1][1] // 300, bc[1][0]))
for nombre, (b, (x0, y0, x1, y1)) in zip(['monedas-oro-monton', 'monedas-oro-pilas'] + [f'moneda-oro-{i}' for i in range(1, 9)], comp[:2] + sueltas):
    guarda(Image.fromarray(b).crop((x0 - 8, y0 - 8, x1 + 8, y1 + 8)), R / f'{nombre}.png')

# ---------- 8 · fondos por capas (notas 15, 29, 43, 45) ----------
K, KO = H5 / 'capas', H5 / 'capas/originales'
repetible(KO / 'cielo-dia.png', K / 'costa-dia/cielo.jpg')
repetible(KO / 'mar-dia.png', K / 'costa-dia/mar.jpg')
guarda(Image.open(KO / 'costa-dia.png').convert('RGBA'), K / 'costa-dia/costa.png')
piezas(KO / 'nubes-hoja.png', [K / f'nubes/nube-{i}.png' for i in range(1, 7)], filas=2, alfa_min=12, une=10, area_min=8000)
for i in range(1, 7):
    de_noche(K / f'nubes/nube-{i}.png')
repetible(KO / 'cielo-noche.png', K / 'playa-noche/cielo.jpg')
repetible(KO / 'mar-noche.png', K / 'playa-noche/mar.jpg')
guarda(Image.open(KO / 'costa-noche.png').convert('RGBA'), K / 'playa-noche/costa.png')
piezas(KO / 'luna-hoja.png', [K / f'playa-noche/{n}.png' for n in ('luna', 'reflejo-luna-1', 'reflejo-luna-2', 'nube-noche-larga')], alfa_min=6, une=34, area_min=8000)
repetible(KO / 'cielo-londres.png', K / 'londres/cielo.jpg')
guarda(Image.open(KO / 'londres-sin-cielo.png').convert('RGBA'), K / 'londres/londres-sin-cielo.png')
guarda(Image.open(KO / 'obraje-patio-sin-cielo.png').convert('RGBA'), K / 'obraje/obraje-patio-sin-cielo.png')
ciclo(HJ / 'lancha-remada-hoja.png', 4, EXP / 'barcos/lancha-fardos-remada', 'cabeza', 'arriba', filas=2, une=6)
for i in range(1, 5):
    de_noche(EXP / f'barcos/lancha-fardos-remada-{i}.png')

# ---------- 9 · reparto (notas 19, 35) ----------
ciclo(HJ / 'mula-ciclo-hoja.png', 6, EXP / 'escenarios/reparto/mula-ciclo', 'cabeza', 'abajo', filas=2, une=8)

# ---------- 10 · recorrido mina → almacén (nota 24) ----------
LO = H5 / 'locaciones/originales'
empalma([LO / f'recorrido-mina-almacen-{i}.png' for i in (1, 2, 3)], H5 / 'locaciones/recorrido-mina-almacen.jpg')

# ---------- 11 · amalgama (nota 26) ----------
piezas(HJ / 'amalgama-hoja.png', [EXP / 'escenarios/mineria' / f'{n}.png' for n in
                                  ('mineral-molido', 'gota-mercurio', 'pella-amalgama', 'amalgama-en-cuenco', 'pina-esponjosa')], une=14)

# ---------- 12 · juicio de residencia y acreedores (notas 23, 37) ----------
guarda(Image.open(LO / 'juicio-residencia.png'), H5 / 'locaciones/juicio-residencia.jpg')
al_alfa(HJ / 'acreedores-lima-original.png', H5 / 'fig-acreedores-lima.png', margen=8)

(AQUI / 'medidas_v5.json').write_text(json.dumps(medidas, indent=1, ensure_ascii=False) + '\n')
print(len(medidas), 'archivos medidos')
