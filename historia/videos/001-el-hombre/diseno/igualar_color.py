"""Iguala el color de una imagen al de sus vecinas del carrusel (Gerson, 2026-12-13: «la imagen de la católica desentona»).

Transferencia de estadísticas en OKLab (teoria-del-color §3: la claridad y el croma se ajustan en un espacio perceptual, no en
sRGB codificado): media y desviación de L, a y b de la imagen se llevan a las de las referencias. Con `mezcla` < 1 se conserva
algo del original.
Uso: python3 igualar_color.py entrada.png salida.png ref1.png [ref2.png …] [--mezcla 0.85]
"""
import sys

import numpy as np
from PIL import Image

M1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]])
M2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468], [1.9779984951, -2.4285922050, 0.4505937099], [0.0259040371, 0.7827717662, -0.8086757660]])


def a_oklab(rgb):
    l = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    return np.cbrt(l @ M1.T) @ M2.T


def de_oklab(lab):
    l = (lab @ np.linalg.inv(M2).T) ** 3 @ np.linalg.inv(M1).T
    l = np.clip(l, 0, 1)
    return np.where(l <= 0.0031308, 12.92 * l, 1.055 * l ** (1 / 2.4) - 0.055)


def cargar(p):
    return np.asarray(Image.open(p).convert("RGB")).astype(np.float64) / 255


args = [a for a in sys.argv[1:] if not a.startswith("--")]
mezcla = float(sys.argv[sys.argv.index("--mezcla") + 1]) if "--mezcla" in sys.argv else 0.85
args = [a for a in args if a != str(mezcla)]
ent, sal, refs = args[0], args[1], args[2:]
x = a_oklab(cargar(ent))
r = np.concatenate([a_oklab(cargar(p)).reshape(-1, 3) for p in refs])
mx, sx = x.reshape(-1, 3).mean(0), x.reshape(-1, 3).std(0)
mr, sr = r.mean(0), r.std(0)
y = (x - mx) / np.maximum(sx, 1e-4) * sr + mr
y = x * (1 - mezcla) + y * mezcla
Image.fromarray((de_oklab(y) * 255 + 0.5).astype(np.uint8)).save(sal, optimize=True)
print("L a b antes", mx.round(3), "· refs", mr.round(3), "· después", a_oklab(de_oklab(y)).reshape(-1, 3).mean(0).round(3))
