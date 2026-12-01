"""Siluetas por persona hechas por programación (paso 4 de DIRECCION_EXPEDIENTE.md §10, 1 dic. 2026).

Varía las siluetas sin rasgos que ya tiene la serie: las voltea (mirar a la izquierda) o les cambia el
sombrero (tricornio del marino, bicornio del mariscal, chistera del civil de 1830). No dibuja caras:
solo cambia el contorno. Lo que no salía así se hizo en Higgsfield (ver ROSTROS.md).

Uso:  python3 -I historia/videos/expediente/siluetas.py [carpeta_de_salida]
Por defecto escribe en public/videos/003-la-deuda-defraudada/imagenes/retratos/.
Necesita numpy y Pillow, y las siluetas base en disco (R2).
"""
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

AQUI = os.path.dirname(os.path.abspath(__file__))
VIDEOS = os.path.normpath(os.path.join(AQUI, '..', '..', 'public', 'videos'))
SALIDA = os.path.join(VIDEOS, '003-la-deuda-defraudada', 'imagenes', 'retratos')
N = 2048

BASES = {
    'A': '005-la-plata-y-el-mercurio/imagenes/higgsfield/medallon-silueta-virrey.png',
    'B': '005-la-plata-y-el-mercurio/imagenes/higgsfield/medallon-silueta-juez.png',
    'C': '001-el-hombre/imagenes/higgsfield/medallon-silueta-marino.png',
    'E': '003-la-deuda-defraudada/imagenes/higgsfield/medallon-silueta-anciano.png',
    'F': '003-la-deuda-defraudada/imagenes/retratos/medallon-silueta-civil-1830.png',
    'G': '003-la-deuda-defraudada/imagenes/retratos/medallon-silueta-civil-1830-chistera.png',
    'H': '003-la-deuda-defraudada/imagenes/higgsfield/medallon-silueta-coronel.png',
    'I': '003-la-deuda-defraudada/imagenes/higgsfield/medallon-silueta-mariscal.png',
}
# Borde inferior de cada sombrero en su silueta de origen (coordenadas en 2048 px), de atrás hacia adelante.
SOMBREROS = {
    'T': ('C', [(440, 760), (800, 695), (1290, 588), (1530, 515)]),  # tricornio
    'B': ('I', [(480, 830), (780, 742), (1290, 636), (1560, 628)]),  # bicornio
    'K': ('G', [(600, 850), (780, 752), (1300, 692), (1420, 642)]),  # chistera
}
# Persona → base, sombrero, espejo. Elegidos por cargo y época (ROSTROS.md).
PLAN = {
    'medallon-silueta-vega.png': dict(base='C', mirror=True),          # gobernador interino, 1755
    'medallon-silueta-mesia.png': dict(base='B', hat='T'),             # oidor visitador, 1761
    'medallon-silueta-areche.png': dict(base='A', hat='T'),            # visitador general, 1777
    'medallon-silueta-escobedo.png': dict(base='A', mirror=True),      # visitador y superintendente, 1781
    'medallon-silueta-rivas.png': dict(base='H', mirror=True),         # coronel, 1852
    'medallon-silueta-saco.png': dict(base='I', mirror=True),          # coronel, 1852
    'medallon-silueta-ricketts.png': dict(base='F', hat='B', scale=1.25, dx=-30),  # cónsul británico, 1819-1825
    'medallon-silueta-proctor.png': dict(base='E', hat='K'),           # agente de Kinder, 1825
}
FRAC = 0.38  # el ala del sombrero va al 38 % entre la coronilla y la nariz


def cargar(k):
    return np.asarray(Image.open(os.path.join(VIDEOS, BASES[k])).convert('RGBA').resize((N, N), Image.LANCZOS)).astype(np.float32)


def radio():
    yy, xx = np.mgrid[:N, :N]
    return np.hypot(xx - N / 2, yy - N / 2)


def tinta(a):
    return (a[..., :3].mean(-1) < 120) & (a[..., 3] > 200) & (radio() < 0.43 * N)


def oscuridad(a):
    return np.clip((215 - a[..., :3].mean(-1)) / (215 - 75), 0, 1)


def nariz(m, y0, y1):
    mejor = (0, 0)
    for y in range(y0, y1):
        xs = np.nonzero(m[y])[0]
        if len(xs) and xs.max() > mejor[0]:
            mejor = (xs.max(), y)
    return mejor


def debajo(pts):
    img = Image.new('L', (N, N), 0)
    ImageDraw.Draw(img).polygon(pts + [(pts[-1][0], N), (pts[0][0], N)], fill=255)
    return np.asarray(img) > 0


def sombrero(h):
    k, pts = SOMBREROS[h]
    s = cargar(k)
    arriba = ~debajo([(0, pts[0][1])] + pts + [(N, pts[-1][1])])
    d = oscuridad(s) * arriba * (radio() < 0.44 * N)
    nx, _ = nariz(tinta(s) & ~arriba, max(pts[-1][1] + 60, 650), 1000)
    return d, nx, pts[-2][1]


def mover(arr, dx, dy):
    out = np.zeros_like(arr)
    ys, ye = max(0, dy), min(N, N + dy)
    xs, xe = max(0, dx), min(N, N + dx)
    out[ys:ye, xs:xe] = arr[ys - dy:ye - dy, xs - dx:xe - dx]
    return out


def componer(base, hat=None, mirror=False, dx=0, dy=0, scale=1):
    a = cargar(base).copy()
    m = tinta(a)
    color = a[m][:, :3].mean(0)
    if hat:
        d, hx, ala = sombrero(hat)
        if scale != 1:
            g = Image.fromarray((d * 255).astype('uint8')).resize((int(N * scale), int(N * scale)), Image.LANCZOS)
            g = np.asarray(g).astype(np.float32) / 255
            ox, oy = int(hx * scale - hx), int(ala * scale - ala)
            d = g[oy:oy + N, ox:ox + N]
        tx, ty = nariz(m, 520, 1000)
        top = np.nonzero(m.any(1))[0].min()
        d = mover(d, int(tx - hx) + dx, int(top + FRAC * (ty - top) - ala) + dy) * (radio() < 0.445 * N)
        a[..., :3] = a[..., :3] * (1 - d[..., None]) + color * d[..., None]
    if mirror:
        a = a[:, ::-1]
    return Image.fromarray(np.clip(a, 0, 255).astype('uint8'), 'RGBA')


if __name__ == '__main__':
    salida = sys.argv[1] if len(sys.argv) > 1 else SALIDA
    for nombre, p in PLAN.items():
        componer(**p).save(os.path.join(salida, nombre))
        print(nombre)
