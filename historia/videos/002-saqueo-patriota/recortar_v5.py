"""Ep. 2 · recursos del guion v5: corta las hojas de Higgsfield en piezas (flujo de la muestra 20, `recortar.py`).

Desde historia/:  python3 videos/002-saqueo-patriota/recortar_v5.py
Lee las hojas originales (ya copiadas a `hojas/`) y escribe las piezas en public/ (fuera de git; van a R2 con
`npm run recursos:subir`). No pisa nada que no sea suyo: si una pieza existe y no la hizo este script, se detiene.
Deja las medidas en videos/002-saqueo-patriota/medidas_v5.json.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
EP = Path('public/videos/002-saqueo-patriota/imagenes/higgsfield')
COMP = Path('public/compartido/imagenes/expediente')
AQUI = Path(__file__).parent
MARCA = AQUI / 'medidas_v5.json'
previas = json.loads(MARCA.read_text()) if MARCA.exists() else {}
PROPIAS = ('002-saqueo-patriota/imagenes/higgsfield/',)  # la carpeta del episodio es toda de este script
medidas = {}


def guardar(im, ruta, **kw):
    ruta = Path(ruta)
    assert not ruta.exists() or str(ruta) in previas or any(x in str(ruta) for x in PROPIAS), f'{ruta} ya existe y no es de este script'
    ruta.parent.mkdir(parents=True, exist_ok=True)
    im.save(ruta, **kw)
    medidas[str(ruta)] = list(im.size)


def piezas(hoja, nombres, destino, alfa_min=40, area_min=12000, une=6, filas=1, erosiona=0, corta_x=()):
    """Componentes conexos del alfa, de izquierda a derecha (y por filas si la hoja tiene más de una).
    `erosiona`: para piezas que se tocan por el borde blanco; se separan erosionando el alfa y cada píxel vuelve a la
    pieza más cercana, de modo que el corte pasa por el punto de contacto."""
    im = Image.open(hoja).convert('RGBA')
    arr = np.array(im)
    for x in corta_x:  # dos piezas pegadas por el borde blanco: tijera recta en la columna más angosta de la unión
        arr[:, x - 1:x + 2, 3] = 0
    im = Image.fromarray(arr, 'RGBA')
    a = arr[:, :, 3] > alfa_min
    if erosiona:
        nucleo, n = ndimage.label(ndimage.binary_erosion(a, iterations=erosiona))
        tam = ndimage.sum(nucleo > 0, nucleo, range(1, n + 1))
        nucleo[np.isin(nucleo, [i + 1 for i, t in enumerate(tam) if t < area_min / 4])] = 0
        idx = ndimage.distance_transform_edt(nucleo == 0, return_distances=False, return_indices=True)
        etiq = nucleo[idx[0], idx[1]] * a
    else:
        etiq, n = ndimage.label(ndimage.binary_dilation(a, iterations=une) if une else a)
    cajas = [(i + 1, c) for i, c in enumerate(ndimage.find_objects(etiq)) if c and (c[0].stop - c[0].start) * (c[1].stop - c[1].start) > area_min]
    fila = lambda c: min(filas - 1, int((c[0].start + c[0].stop) / 2 / im.height * filas))
    cajas.sort(key=lambda e: (fila(e[1]), e[1][1].start))
    assert len(cajas) == len(nombres), f'{hoja}: {len(cajas)} piezas, se esperaban {len(nombres)}'
    for nombre, (i, c) in zip(nombres, cajas):
        m = 6
        caja = (max(0, c[1].start - m), max(0, c[0].start - m), min(im.width, c[1].stop + m), min(im.height, c[0].stop + m))
        p = im.crop(caja)
        sub = np.array(p)  # fuera lo que es de la pieza vecina (las cajas pueden solaparse)
        sub[:, :, 3] = np.where(etiq[caja[1]:caja[3], caja[0]:caja[2]] == i, sub[:, :, 3], 0)
        p = Image.fromarray(sub, 'RGBA')
        guardar(p, Path(destino) / f'{nombre}.png')


def al_alfa(origen, destino):
    e = Image.open(origen).convert('RGBA')
    caja = e.split()[3].point(lambda v: 255 if v > 30 else 0).getbbox()
    guardar(e.crop(caja), destino)


H = EP / 'hojas'
R = EP / 'recortes'
# haciendas secuestradas (plano 2.7; la viña vuelve en 9.12)
piezas(H / 'haciendas-hoja-a.png', ['hacienda-cana-trapiche', 'hacienda-vina-lagar', 'hacienda-portada-capilla'], R / 'haciendas')
piezas(H / 'haciendas-hoja-b.png', ['huerta-acequia-tapial', 'casona-lima-balcon-cajon'], R / 'haciendas')
# barcos, todos SIN bandera: la bandera se dibuja por programación (planos_v5.md §3.1)
piezas(H / 'barco-fragata-guerra-britanica.png', ['fragata-guerra-britanica'], R / 'barcos')
piezas(H / 'barcos-hoja-guerra-britanicos.png', ['corbeta-guerra-britanica', 'bergantin-guerra-britanico'], R / 'barcos')
piezas(H / 'barcos-hoja-espanol-transporte.png', ['navio-guerra-espanol', 'transporte-tropas-1820'], R / 'barcos')
piezas(H / 'barcos-hoja-chilena-bergantin.png', ['fragata-escuadra-chilena', 'bergantin-mercante-britanico'], R / 'barcos')
piezas(H / 'barcos-hoja-paquebote-guanero.png', ['paquebote-1822', 'barco-guanero-1840'], R / 'barcos')
piezas(H / 'barcos-hoja-mercantes.png', ['mercante-tres-palos', 'goleta-mercante'], R / 'barcos')
# figuras de espaldas, aves, bonos
piezas(H / 'caballeros-city-hoja.png', ['caballero-city-monedas', 'caballero-city-bono', 'corredores-city-grupo'], R / 'figuras')
piezas(H / 'arriero-mulas-hoja.png', ['arriero-espaldas', 'recua-mulas-plata-pina'], R / 'figuras', une=14)
piezas(H / 'aves-guaneras-hoja.png', ['piquero-planea', 'guanay-aletea', 'pelicano-planea', 'piquero-clavado', 'guanay-alas-abajo', 'pelicano-aletea'], R / 'aves', filas=2)
piezas(H / 'bonos-hoja.png', ['bono-viejo-1822', 'bono-viejo-1825', 'bono-nuevo-1849'], R / 'bonos')
al_alfa(H / 'medallon-silueta-cochrane-original.png', EP / 'retratos/medallon-silueta-cochrane.png')

# reutilizable: expediente compartido
piezas(COMP / 'hojas/recortes-hoja-papeles-ep2.png', ['billete-gobierno', 'recibo-prestamo-forzoso', 'legajo-secuestro'], COMP / 'recortes')
piezas(COMP / 'hojas/recortes-hoja-plata.png', ['barras-plata-apiladas', 'cajon-barras-plata', 'medalla-oro', 'medalla-plata'], COMP / 'recortes', alfa_min=90, une=0, corta_x=(752,))
piezas(COMP / 'hojas/utileria-hoja-ep2.png', ['puros-cruzados', 'mano-tendida', 'mano-recibe-monedas', 'mano-cierra-cofre'], COMP / 'utileria', alfa_min=90, une=6)
piezas(COMP / 'mascotas/gato-hoja-ep2-a.png', ['gato-puntillas-moneda', 'gato-chistera-moneda', 'gato-pluma', 'gato-moneda-escondida'], COMP / 'mascotas/gato')
piezas(COMP / 'mascotas/gato-hoja-ep2-b.png', ['gato-cuenta', 'gato-abraza-pescado', 'gato-patas-vacias', 'red-pescado'], COMP / 'mascotas/gato')
piezas(COMP / 'mascotas/gato-hoja-ep2-c.png', ['gato-frota-ojos', 'gato-saca-chistera', 'gato-pisa-chistera', 'gato-tieso-mandibula'], COMP / 'mascotas/gato', une=10)
piezas(COMP / 'mascotas/cuervo-hoja-ep2.png', ['cuervo-papel-pico', 'cuervo-mira-papel', 'cuervo-papel-frente', 'cuervo-ala-cara', 'cuervo-empuja-pico'], COMP / 'mascotas/cuervo', une=10)
for n in ['la-fuente-acusador', 'la-fuente-manoso', 'paroissien-trato', 'bolivar-ansioso', 'vidal-firme']:
    al_alfa(COMP / f'hojas/expresion-{n}-original.png', COMP / f'expresiones/{n}.png')

# fondos: JPG de trabajo junto al PNG original (como el fondo del pueblo de la muestra 20)
F = EP / 'fondos'
for p in sorted(F.glob('*.png')):
    guardar(Image.open(p).convert('RGB'), F / (p.stem.replace('-4k', '') + '.jpg'), quality=90)

# la franja de mar, repetible en horizontal: los 256 px de la izquierda se funden con los 256 de la derecha
m = np.asarray(Image.open(F / 'mar-franja.png').convert('RGB')).astype(np.float32)
O = 256
t = np.linspace(0, 1, O)[None, :, None]
sal = np.concatenate([m[:, :O] * t + m[:, -O:] * (1 - t), m[:, O:-O]], axis=1)
guardar(Image.fromarray(sal.astype(np.uint8)), F / 'mar-franja-mosaico.jpg', quality=90)
g = sal.mean(axis=2)
medidas['mar-franja-mosaico: costura'] = {
    'costura_h': round(float(np.abs(g[:, 0] - g[:, -1]).mean()), 2), 'vecinas_h': round(float(np.abs(g[:, 800] - g[:, 801]).mean()), 2)}

MARCA.write_text(json.dumps(medidas, indent=1, ensure_ascii=False) + '\n')
print(json.dumps(medidas, indent=1, ensure_ascii=False))
