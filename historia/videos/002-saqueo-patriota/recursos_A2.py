"""Recorta las hojas de Higgsfield del Ep. 2 A2 (1 de diciembre de 2026) en piezas sueltas del expediente.

    python3 historia/videos/002-saqueo-patriota/recursos_A2.py

Lee las hojas guardadas en public/compartido/imagenes/expediente/hojas/ y escribe cada pieza con fondo transparente
(misma regla que laboratorio/muestras/18-expediente/recortar_recursos.py: un componente conexo del alfa por pieza,
ordenadas por fila y después por x). Registro: fuentes.md del Ep. 2, «Imágenes generadas con Higgsfield (A2)».
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

R = Path(__file__).resolve().parents[2] / "public/compartido/imagenes/expediente"


def guardar(a, destino):
    ys, xs = np.where(a[..., 3] > 0)
    a = a[max(ys.min() - 10, 0):ys.max() + 10, max(xs.min() - 10, 0):xs.max() + 10]
    destino.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(a).save(destino, optimize=True)


def por_componentes(hoja, carpeta, nombres, umbral=16, cierre=15, filas=2):
    a = np.array(Image.open(hoja).convert("RGBA"))
    m = nd.binary_fill_holes(nd.binary_closing(a[..., 3] > umbral, np.ones((cierre, cierre))))
    lab, n = nd.label(m)
    objs = nd.find_objects(lab)
    tam = nd.sum(m, lab, range(1, n + 1))
    ids = [i for i in range(n) if tam[i] > 0.004 * m.size]
    H = m.shape[0]
    ids.sort(key=lambda i: (int((objs[i][0].start + objs[i][0].stop) / 2 / (H / filas)), (objs[i][1].start + objs[i][1].stop) / 2))
    assert len(ids) == len(nombres), (hoja, len(ids))
    for nombre, i in zip(nombres, ids):
        b = a.copy()
        b[..., 3] = np.where(lab == i + 1, b[..., 3], 0)
        guardar(b, carpeta / f"{nombre}.png")
        print(carpeta.name + "/" + nombre)


def por_region(hoja, carpeta, regiones):
    """Cuando las sombras de dos recortes se tocan: región fija y su componente mayor."""
    a = np.array(Image.open(hoja).convert("RGBA"))
    for nombre, (y0, y1, x0, x1) in regiones.items():
        b = np.zeros_like(a)
        b[y0:y1, x0:x1] = a[y0:y1, x0:x1]
        m = nd.binary_closing(b[..., 3] > 16, np.ones((5, 5)))
        lab, _ = nd.label(m)
        k = np.argmax(nd.sum(m, lab, range(1, lab.max() + 1))) + 1
        b[..., 3] = np.where(lab == k, b[..., 3], 0)
        guardar(b, carpeta / f"{nombre}.png")
        print(carpeta.name + "/" + nombre)


por_region(R / "hojas/recortes-hoja-ep2.png", R / "recortes", {
    "saco-guano": (0, 735, 0, 1370), "sobre-apreton": (0, 760, 1370, 2688),
    "bono-londres": (735, 1520, 0, 1380), "papeles-deuda": (760, 1520, 1380, 2688)})
por_componentes(R / "hojas/cuervo-hoja-moneda.png", R / "mascotas/cuervo", ["cuervo-vuela-moneda", "cuervo-picotea-moneda"])
a = np.array(Image.open(R / "hojas/cuerpo-levita.png").convert("RGBA"))
guardar(a, R / "recortes/cuerpo-levita.png")
print("recortes/cuerpo-levita")
