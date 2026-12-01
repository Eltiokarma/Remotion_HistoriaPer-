"""Semitono y borde de tijera por programación (DIRECCION_EXPEDIENTE §11), 0 créditos.

Uso (desde historia/):  python3 laboratorio/muestras/18-expediente/semitono_recortes.py
Toma imágenes que ya tenemos (fondo transparente), las pasa a semitono de imprenta (puntos a 45°, tinta
#231a12 sobre papel #efe8d8, como el filtro de Recorte.tsx) y les pone un borde blanco irregular de tijera.
Escribe en public/compartido/imagenes/expediente/recortes/. Requiere numpy, Pillow y scipy.
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

P = Path(__file__).resolve().parents[3] / 'public'
OUT = P / 'compartido/imagenes/expediente/recortes'
TINTA = np.array([0x23, 0x1a, 0x12], float)
PAPEL = np.array([0xef, 0xe8, 0xd8], float)


def semitono(a, trama=9, borde=16, semilla=7, region=None, componente_mayor=True):
    if region:
        y0, y1, x0, x1 = region
        a = a[y0:y1, x0:x1]
    m = a[..., 3] > 200                      # solo lo opaco: fuera el halo rojo de las salidas viejas
    m = nd.binary_erosion(m, iterations=2)
    m = nd.binary_opening(m, np.ones((5, 5)))
    huecos = nd.binary_fill_holes(m) & ~m           # se rellenan solo los huecos chicos (no entre las patas)
    lab_h, nh = nd.label(huecos)
    if nh:
        tam = nd.sum(huecos, lab_h, range(1, nh + 1))
        m |= np.isin(lab_h, 1 + np.where(tam < 3000)[0])
    if componente_mayor:
        lab, n = nd.label(m)
        m = lab == (np.argmax(nd.sum(m, lab, range(1, n + 1))) + 1)
    rgb = a[..., :3].astype(float)
    lum = (0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]) / 255
    lum = np.clip((lum - 0.12) / 0.80, 0, 1)  # más contraste, como el recorte de periódico
    H, W = lum.shape
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    u = (xx + yy) / np.sqrt(2) / trama; v = (xx - yy) / np.sqrt(2) / trama
    d = np.hypot(u - np.round(u), v - np.round(v))           # 0 en el centro del punto, ~0.7 en la esquina
    radio = np.sqrt(np.clip(1 - lum, 0, 1)) * 0.62            # oscuro = punto grande
    tinta = np.clip((radio - d) * trama * 0.9 + 0.5, 0, 1)   # antialias
    color = PAPEL * (1 - tinta[..., None]) + TINTA * tinta[..., None]
    # borde de tijera: dilatado con ruido de baja frecuencia, en tramos rectos
    rng = np.random.default_rng(semilla)
    ruido = nd.zoom(rng.random((H // 40 + 2, W // 40 + 2)), 40, order=1)[:H, :W]
    dist = nd.distance_transform_edt(~m)
    fuera = (dist <= borde * (0.65 + 0.7 * ruido)) & ~m
    out = np.zeros((H, W, 4), np.uint8)
    out[m, :3] = color[m]; out[m, 3] = 255
    out[fuera, :3] = 250; out[fuera, 3] = 255
    ys, xs = np.where(out[..., 3] > 0)
    return out[ys.min() - 4:ys.max() + 5, xs.min() - 4:xs.max() + 5]


def correr(src, dst, **kw):
    a = np.array(Image.open(src).convert('RGBA'))
    if 'region' not in kw:
        pad = 40
        a = np.pad(a, ((pad, pad), (pad, pad), (0, 0)))
    r = semitono(a, **kw)
    OUT.mkdir(parents=True, exist_ok=True)
    Image.fromarray(r).save(OUT / dst, optimize=True)
    print(dst, r.shape[1], 'x', r.shape[0])


H5 = P / 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield'
# la mula de adelante (la imagen trae dos; se corta la izquierda)
a = np.array(Image.open(H5 / 'obj-mulas.png').convert('RGBA'))
a = np.pad(a, ((40, 40), (40, 40), (0, 0)))
Image.fromarray(semitono(a, region=(0, a.shape[0], 0, 1255 + 40))).save(OUT / 'mula.png', optimize=True)
print('mula.png')
correr(H5 / 'obj-plata-pina.png', 'plata-pina-cono.png', trama=11, borde=22)
