"""Corta las tres hojas de Higgsfield de la v8 (carta de Panamá y cuenta de la colonia, 3 de diciembre de 2026) en piezas sueltas.

    python3 videos/005-la-plata-y-el-mercurio/recortar_v8.py <carpeta con las hojas>

Cada pieza es una mancha de alfa conectada de la hoja (las hojas se pidieron con huecos transparentes anchos). Se ordenan por
filas y columnas y se guardan con el nombre de la tabla de recursos_v8.md. Las hojas originales quedan en H8/hojas/.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

RAIZ = Path(__file__).resolve().parents[2]
H8 = RAIZ / "public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/v8"
NOMBRES = {
    "hoja-economia.png": ["arca-caja-real", "pila-pesos-plata", "saco-maiz-papas", "fardo-tela-obraje", "botija-vino", "alforjas-arriero"],
    "hoja-cartas.png": ["carta-lacrada", "carta-lista-abierta", "orden-real-sello", "copia-con-nota"],
    "hoja-siluetas.png": ["medallon-silueta-beranger", "medallon-silueta-alasta-preso", "medallon-silueta-alasta-libre"],
}


def piezas(im):
    a = np.array(im)[:, :, 3] > 24
    a = ndimage.binary_closing(a, iterations=6)
    lab, n = ndimage.label(a)
    cajas = []
    for k, sl in enumerate(ndimage.find_objects(lab), 1):
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if h * w > 40000:
            cajas.append((sl, k))
    # filas: por el centro en y (umbral: un tercio del alto de la hoja), después por x
    cajas.sort(key=lambda c: (round(((c[0][0].start + c[0][0].stop) / 2) / (im.height / 2.2)), c[0][1].start))
    return lab, cajas


def main(carpeta):
    (H8 / "hojas").mkdir(parents=True, exist_ok=True)
    for hoja, nombres in NOMBRES.items():
        im = Image.open(Path(carpeta) / hoja).convert("RGBA")
        im.save(H8 / "hojas" / hoja)
        lab, cajas = piezas(im)
        if len(cajas) != len(nombres):
            raise SystemExit(f"{hoja}: {len(cajas)} piezas y {len(nombres)} nombres")
        arr = np.array(im)
        for (sl, k), nombre in zip(cajas, nombres):
            m = ndimage.binary_dilation(lab[sl] == k, iterations=8)
            p = arr[sl].copy()
            p[:, :, 3] = np.where(m, p[:, :, 3], 0)
            pad = 12
            out = np.zeros((p.shape[0] + 2 * pad, p.shape[1] + 2 * pad, 4), np.uint8)
            out[pad:-pad, pad:-pad] = p
            Image.fromarray(out).save(H8 / f"{nombre}.png")
            print(nombre, out.shape[1], "×", out.shape[0])


if __name__ == "__main__":
    main(sys.argv[1])
