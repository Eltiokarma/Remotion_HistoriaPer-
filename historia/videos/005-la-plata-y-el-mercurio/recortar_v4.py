"""Ep. 1 v4 · corta las hojas de Higgsfield del 1 de diciembre de 2026 en piezas sin fondo (flujo de la muestra 20).

Desde historia/:  python3 videos/005-la-plata-y-el-mercurio/recortar_v4.py
Lee las hojas ya guardadas (EXP/hojas, EXP/mascotas, H5) y escribe cada pieza; de las locaciones (PNG original en
H5/locaciones/originales) saca el JPG de trabajo; hace por programación las versiones de noche de los barcos y le quita
al buque británico el gallardete del palo mayor (la fe del escribano solo cubre la enseña roja). Escribe las medidas en
videos/005-la-plata-y-el-mercurio/medidas_v4.json. Requiere numpy, Pillow y scipy. Todo queda fuera de git (R2).
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

P = Path('public')
EXP = P / 'compartido/imagenes/expediente'
H5 = P / 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield'
AQUI = Path(__file__).parent
medidas = {}


def piezas(hoja, destinos, alfa_min=40, area_min=20000, une=14, margen=8, vertical=False, nucleo=None):
    """Un componente conexo del alfa por pieza, de izquierda a derecha. `une` (px de dilatación) pega a su pieza lo
    suelto que tenga cerca (gotas, humo); con `vertical`, solo hacia arriba y abajo (la gota que cae al cuenco) para no
    juntar piezas vecinas. Con `nucleo` (umbral de alfa alto), las piezas cuyos bordes de papel se tocan se separan por
    su parte opaca y cada pixel del borde va a la pieza más cercana. Lo que en el recuadro pertenece a otra pieza se borra."""
    im = Image.open(hoja).convert('RGBA')
    a = np.array(im)
    m = a[:, :, 3] > alfa_min
    forma = np.array([[0, 1, 0]] * 3, bool) if vertical else None
    etiq, n = ndimage.label(ndimage.binary_dilation(m, forma, iterations=une) if une else m)
    if nucleo:
        nuc, _ = ndimage.label(a[:, :, 3] > nucleo)
        tam = np.bincount(nuc.ravel())
        nuc[tam[nuc] < area_min // 4] = 0
        iy, ix = ndimage.distance_transform_edt(nuc == 0, return_distances=False, return_indices=True)
        etiq = np.where(m, nuc[iy, ix], 0)
    cajas = [(k + 1, c) for k, c in enumerate(ndimage.find_objects(etiq))
             if c is not None and (c[0].stop - c[0].start) * (c[1].stop - c[1].start) > area_min]
    cajas.sort(key=lambda kc: kc[1][1].start)
    assert len(cajas) == len(destinos), f'{hoja}: {len(cajas)} piezas, se esperaban {len(destinos)}'
    for destino, (k, c) in zip(destinos, cajas):
        b = a.copy()
        b[:, :, 3] = np.where(etiq == k, b[:, :, 3], 0)
        ys, xs = np.where(b[:, :, 3] > alfa_min)
        caja = (max(0, xs.min() - margen), max(0, ys.min() - margen),
                min(im.width, xs.max() + margen), min(im.height, ys.max() + margen))
        p = Image.fromarray(b).crop(caja)
        destino.parent.mkdir(parents=True, exist_ok=True)
        p.save(destino, optimize=True)
        medidas[str(destino.relative_to(P))] = list(p.size)


def al_alfa(origen, destino):
    e = Image.open(origen).convert('RGBA')
    e = e.crop(e.split()[3].point(lambda v: 255 if v > 30 else 0).getbbox())
    destino.parent.mkdir(parents=True, exist_ok=True)
    e.save(destino, optimize=True)
    medidas[str(destino.relative_to(P))] = list(e.size)


def de_noche(origen):
    """La misma pieza a la luz de la luna: se oscurece y se lleva al añil; el alfa no cambia."""
    a = np.array(Image.open(origen).convert('RGBA')).astype(np.float32)
    gris = (a[:, :, :3] * [0.3, 0.59, 0.11]).sum(axis=2, keepdims=True)
    rgb = (gris * 0.55 + a[:, :, :3] * 0.45) * np.array([0.34, 0.42, 0.62])
    a[:, :, :3] = np.clip(rgb + np.array([6, 9, 22]), 0, 255)
    destino = origen.with_name(origen.stem + '-noche.png')
    Image.fromarray(a.astype(np.uint8)).save(destino, optimize=True)
    medidas[str(destino.relative_to(P))] = list(Image.open(destino).size)


# --- locaciones: JPG de trabajo desde el PNG original ---
for f in sorted((H5 / 'locaciones/originales').glob('*.png')):
    im = Image.open(f).convert('RGB')
    d = H5 / 'locaciones' / (f.stem + '.jpg')
    im.save(d, quality=92)
    medidas[str(d.relative_to(P))] = list(im.size)

# --- barcos (compartidos) ---
B, HJ = EXP / 'barcos', EXP / 'hojas'
piezas(HJ / 'barcos-hoja-franceses.png', [B / 'fragata-francesa-costado.png', B / 'fragata-francesa-tres-cuartos.png'], une=6)
piezas(HJ / 'barcos-hoja-navio-regreso.png', [B / 'navio-frances.png', B / 'fragata-de-popa.png'], une=6)
piezas(HJ / 'barcos-hoja-espanoles.png', [B / 'galeon-espanol.png', B / 'mercante-espanol-borgona.png'], une=6)
piezas(HJ / 'lanchas-hoja.png', [B / 'lancha-pinas.png', B / 'lancha-fardos.png'], une=6)
# el buque británico: fuera el gallardete del palo mayor (solo la enseña roja tiene fuente)
bq = np.array(Image.open(HJ / 'buque-britanico-4k.png').convert('RGBA'))
bq[0:170, 1496:2330, 3] = 0
tmp = HJ / 'buque-britanico-sin-gallardete.png'
Image.fromarray(bq).save(tmp)
piezas(tmp, [B / 'buque-britanico-1825.png'], une=6)
tmp.unlink()
for n in ('fragata-de-popa', 'lancha-pinas', 'lancha-fardos', 'buque-britanico-1825'):
    de_noche(B / f'{n}.png')

# --- objetos de escenario, en grabado coloreado (compartidos) ---
E = EXP / 'escenarios'
piezas(HJ / 'remate-hoja.png', [E / 'remate/mostrador-remate.png', E / 'remate/sillon-virrey.png'])
piezas(HJ / 'carga-hoja.png', [E / 'carga' / f'{n}.png' for n in
                               ('fardo-lona', 'fardo-rayado', 'cajon', 'cofre-chico', 'tonel', 'barrilito')], une=3)
piezas(HJ / 'mula-azogue-hoja.png', [E / 'reparto/mula-frente.png', E / 'mineria/quintales-azogue.png',
                                     E / 'mineria/badana-en-red.png'], une=30)
piezas(HJ / 'refinacion-hoja.png', [E / 'mineria/pella-en-pano.png', E / 'mineria/campana-barro.png',
                                    E / 'mineria/punzon-martillo.png', E / 'mineria/barra-marcada.png'], une=60, vertical=True)
al_alfa(HJ / 'reja-hoja.png', E / 'carcel/reja.png')

# --- recortes en semitono con borde de tijera (compartidos) ---
piezas(HJ / 'recortes-hoja-libros.png', [EXP / 'recortes' / f'{n}.png' for n in
                                         ('libro-pergamino', 'libro-cuero', 'libro-abierto', 'pliego-lacrado', 'pliego-abierto')], alfa_min=90, une=0)
piezas(HJ / 'utileria-hoja-2.png', [EXP / 'utileria' / f'{n}.png' for n in
                                    ('anillos', 'cofre-joyas', 'puro-echado', 'fajo-clip')], alfa_min=90, une=0, nucleo=250)

# --- mascotas (compartidas) ---
C, G = EXP / 'mascotas/cuervo', EXP / 'mascotas/gato'
piezas(EXP / 'mascotas/cuervo-hoja-5.png', [C / 'cuervo-etiqueta.png', C / 'cuervo-pico-abierto.png', C / 'cuervo-deja-moneda.png'])
piezas(EXP / 'mascotas/cuervo-hoja-6.png', [C / 'cuervo-tapa-ojos.png', C / 'cuervo-banda.png'])
piezas(EXP / 'mascotas/gato-hoja-4.png', [G / 'gato-patas-adelante.png', G / 'gato-maleta.png'])

# --- expresiones (compartidas) y siluetas (episodio) ---
al_alfa(EXP / 'expresiones/amat-mano-extendida.png', EXP / 'expresiones/amat-mano-extendida.png')
al_alfa(EXP / 'expresiones/ulloa-agobiado.png', EXP / 'expresiones/ulloa-agobiado.png')
piezas(H5 / 'siluetas-hoja-v4.png', [H5 / 'siluetas/silueta-oficial-colonial.png', H5 / 'siluetas/silueta-caudillo.png'])

(AQUI / 'medidas_v4.json').write_text(json.dumps(medidas, indent=1, ensure_ascii=False) + '\n')
print(json.dumps(medidas, indent=1))
