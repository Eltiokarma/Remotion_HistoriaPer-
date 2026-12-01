"""Recorta las hojas nuevas del gato y del cuervo (muestra 19) y prepara la sorpresa del gato en
fondos de la paleta.

Uso (desde historia/):  python3 laboratorio/muestras/19-mascotas-en-el-video/recortar_mascotas.py
Lee mascotas/{gato,cuervo}-hoja-2.png y mascotas/gato-sorpresa.png de
public/compartido/imagenes/expediente/ y escribe las piezas en mascotas/gato y mascotas/cuervo, y
mascotas/gato-sorpresa-{negro,verde,ocre}.png. Requiere numpy, Pillow y scipy. Mismo método que
`18-expediente/recortar_recursos.py` (un componente conexo del alfa por pieza).
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

R = Path(__file__).resolve().parents[3] / 'public/compartido/imagenes/expediente/mascotas'


def guardar(a, destino, margen=10):
    ys, xs = np.where(a[..., 3] > 0)
    a = a[max(ys.min() - margen, 0):ys.max() + margen, max(xs.min() - margen, 0):xs.max() + margen]
    destino.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(a).save(destino, optimize=True)
    return a.shape[1], a.shape[0]


def componentes(hoja, minimo=0.004, cierre=15):
    a = np.array(Image.open(hoja).convert('RGBA'))
    m = nd.binary_fill_holes(nd.binary_closing(a[..., 3] > 16, np.ones((cierre, cierre))))
    lab, n = nd.label(m)
    objs = nd.find_objects(lab)
    tam = nd.sum(m, lab, range(1, n + 1))
    ids = sorted([i for i in range(n) if tam[i] > minimo * m.size], key=lambda i: objs[i][1].start)
    return a, lab, objs, ids


def pieza(a, lab, i):
    b = a.copy(); b[..., 3] = np.where(lab == i + 1, b[..., 3], 0)
    return b


tam = {}
# --- gato: orejas abajo, de reojo, pescado escondido, tira del hilo con la boca
a, lab, objs, ids = componentes(R / 'gato-hoja-2.png')
assert len(ids) == 4, len(ids)
for nombre, i in zip(['gato-orejas-abajo', 'gato-reojo', 'gato-pescado-escondido', 'gato-tira-hilo'], ids):
    b = pieza(a, lab, i)
    if nombre == 'gato-tira-hilo':
        # el hilo de la hoja llega al borde: se quita lo rojo que sobresale de las manos (Remotion lo
        # dibuja y lo tensa). Las manos son el punto azul más a la derecha.
        az = (b[..., 2] > 120) & (b[..., 0] < 90) & (b[..., 3] > 128)
        x_manos = int(np.where(az.any(axis=0))[0].max())
        roj = (b[..., 0] > 120) & (b[..., 1] < 90) & (b[..., 2] < 90)
        b[:, x_manos + 2:, 3] = 0
        print('gato-tira-hilo: manos hasta x =', x_manos, '· filas del hilo', np.where(roj[:, x_manos - 6:x_manos].any(axis=1))[0][[0, -1]])
    tam[nombre] = guardar(b, R / f'gato/{nombre}.png')

# --- cuervo: en la chinche de frente y de perfil, suelta la galleta, abre las alas
a, lab, objs, ids = componentes(R / 'cuervo-hoja-2.png')
print('cuervo: componentes', [(objs[i][1].start, objs[i][0].start, objs[i][0].stop) for i in ids])
nombres = ['cuervo-chinche-frente', 'cuervo-chinche-perfil', 'cuervo-suelta-galleta', 'galleta', 'cuervo-alas']
assert len(ids) == 5, len(ids)
for nombre, i in zip(nombres, ids):
    tam[nombre] = guardar(pieza(a, lab, i), R / f'cuervo/{nombre}.png')
# la chinche sola (para posar otras poses del cuervo encima): lo que está bajo las patas de la primera
b = pieza(a, lab, ids[0])
ys = np.where(b[..., 3] > 16)[0]
y_cabeza = int(ys.min() + 0.73 * (ys.max() - ys.min()))  # la cabeza abovedada empieza al 73 % del alto
c = b.copy(); c[:y_cabeza, :, 3] = 0
m = nd.binary_closing(c[..., 3] > 16, np.ones((5, 5))); l2, n2 = nd.label(m)
k = np.argmax(nd.sum(m, l2, range(1, n2 + 1))) + 1
c[..., 3] = np.where(l2 == k, c[..., 3], 0)
tam['chinche-cuervo'] = guardar(c, R / 'cuervo/chinche-cuervo.png', margen=4)

# --- sorpresa del gato: solo cambia el fondo plano rojo por uno de la paleta
PALETA = {'negro': (0x1c, 0x1b, 0x19), 'verde': (0x5e, 0x6b, 0x4e), 'ocre': (0xc2, 0xa8, 0x78)}
p = np.array(Image.open(R / 'gato-sorpresa.png').convert('RGB')).astype(np.float32)
rojo = np.median(p[:20, :20].reshape(-1, 3), axis=0)
exceso = p[..., 0] - (p[..., 1] + p[..., 2]) / 2            # rojo puro ≈ 240; azul ≈ −75; blanco ≈ 0
# todo lo rojo puro es fondo: el plano y los huequitos entre los pelos (una primera versión cambiaba solo el fondo que
# toca el borde y dejaba puntitos rojos en el pelo). Rojo puro = verde y azul casi nulos: el ocre de los ojos tiene
# verde ≈ 140 y no entra (con un umbral de «exceso» solo, se teñían los ojos).
fondo = (p[..., 0] > 150) & (p[..., 1] < 80) & (p[..., 2] < 80)
zona = nd.binary_dilation(fondo, iterations=4) & (p[..., 1] < 110)  # el borde suave del contorno, sin tocar el ocre
e_rojo = float(rojo[0] - (rojo[1] + rojo[2]) / 2)
w = np.clip((exceso + 40) / (e_rojo + 40), 0, 1) * zona     # cuánto de cada píxel es fondo
for nombre, col in PALETA.items():
    q = p + w[..., None] * (np.array(col, np.float32) - rojo)
    Image.fromarray(np.clip(q, 0, 255).astype(np.uint8)).save(R / f'gato-sorpresa-{nombre}.png', optimize=True)
cambiados = int((w > 0).sum())
print('sorpresa: rojo de fondo', rojo, 'píxeles tocados', cambiados, f'({cambiados / w.size:.1%})')
for k, v in tam.items():
    print(k, v)
