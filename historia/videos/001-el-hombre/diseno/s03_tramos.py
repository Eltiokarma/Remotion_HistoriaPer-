"""Prepara los seis tramos del carrusel vertical de s03 (punto 7 de la revisión de Gerson del 2026-12-09).

    python3 historia/videos/001-el-hombre/diseno/s03_tramos.py CARPETA_DE_ORIGEN

CARPETA_DE_ORIGEN tiene las salidas de Higgsfield (3840 × 2160) con los nombres de TRAMOS. Cada una se baja a 2880 × 1620
(la cámara llega a ×1,4 sobre un tramo de 1920 px: 2688 px bastan) y, menos la de abajo, se le difumina el borde de abajo en
la franja que pisa al tramo de abajo (270 de 1080 px en pantalla; el Palacio, 100), con una curva suave (smoothstep) para que la costura no
se vea. Las salidas van a public/videos/001-el-hombre/imagenes/higgsfield/v10/.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

TRAMOS = ["s03-1-pucp", "s03-2-casona", "s03-3-reforma", "s03-4-talara", "s03-5-tanquetas", "s03-6-palacio"]
ANCHO, ALTO = 2880, 1620
PISA = 270 / 1080  # fracción del alto que pisa al tramo de abajo (animatic_construir.py, PISA)
# el Palacio se difumina solo en sus 100 px de abajo: la cámara se asienta en él a ×1,4 y con el difuminado entero se veía, al pie
# del cuadro, la reja del tramo de las tanquetas debajo de la suya (dos rejas). Lo que pisa por encima de esos 100 px lo tapa.
DIFUMINA = {"s03-6-palacio": 100 / 1080}
DESTINO = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/higgsfield/v10"


def main():
    origen = Path(sys.argv[1])
    DESTINO.mkdir(parents=True, exist_ok=True)
    for k, nombre in enumerate(TRAMOS):
        im = Image.open(origen / f"{nombre}.png").convert("RGBA").resize((ANCHO, ALTO), Image.LANCZOS)
        if k > 0:
            a = np.asarray(im).copy()
            n = round(ALTO * DIFUMINA.get(nombre, PISA))
            t = np.linspace(1, 0, n)  # 1 arriba de la franja, 0 en el borde de abajo
            s = t * t * (3 - 2 * t)
            a[ALTO - n:, :, 3] = (a[ALTO - n:, :, 3] * s[:, None]).astype(np.uint8)
            im = Image.fromarray(a)
        im.save(DESTINO / f"{nombre}.png", optimize=True)
        print("→", DESTINO / f"{nombre}.png")


if __name__ == "__main__":
    main()
