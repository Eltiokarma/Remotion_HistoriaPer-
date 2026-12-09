"""Prepara los seis tramos del carrusel vertical de s03 (punto 7 de la revisión de Gerson del 2026-12-09).

    python3 historia/videos/001-el-hombre/diseno/s03_tramos.py CARPETA_DE_ORIGEN

CARPETA_DE_ORIGEN tiene las salidas de Higgsfield (3840 × 2160) con los nombres de TRAMOS. Cada una se baja a 2880 × 1620
(la cámara llega a ×1,4 sobre un tramo de 1920 px: 2688 px bastan) y, menos la de abajo, se le difumina el borde de abajo en
la franja que pisa al tramo de abajo (150 de 1080 px en pantalla; el Palacio, 100), con una curva suave (smoothstep) para que la costura no
se vea. Las salidas van a public/videos/001-el-hombre/imagenes/higgsfield/v10/.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance

# `s03-2-casona` quedó fuera del montaje (copiaba la Casa de Osambela, reconocible; segunda opinión del 2026-12-09)
TRAMOS = ["s03-1-pucp", "s03-3-reforma", "s03-4-talara", "s03-5-tanquetas", "s03-6-palacio"]
# los afiches de la escena son rojo #a3322a (saturación HSV 0,74): los tramos bajan su saturación a 0,85 para quedar en la gama
# sepia y ocre y que ese rojo sea el único acento (segunda opinión, 2026-12-09; la medida, en la revisión)
SATURA = 0.85
ANCHO, ALTO = 2880, 1620
# fracción del alto que pisa al tramo de abajo (animatic_construir.py, PISAS). Primero fue 270 de 1080: la gente del borde de
# abajo de cada tramo (los campesinos, los soldados de Talara, la pareja de civiles) quedaba translúcida sobre el tramo de abajo
# durante el viaje. Con 150 la costura sigue sin verse y casi nadie queda a medias.
PISA = 150 / 1080
# el Palacio se difumina solo en sus 100 px de abajo: la cámara se asienta en él a ×1,4 y con el difuminado entero se veía, al pie
# del cuadro, la reja del tramo de las tanquetas debajo de la suya (dos rejas). Lo que pisa por encima de esos 100 px lo tapa.
DIFUMINA = {"s03-6-palacio": 100 / 1080}
# el tramo de las tanquetas pierde su 40 % de arriba (la reja y la base de la fachada de Palacio, que repite lo que trae el
# tramo del Palacio): así, al pasar, no se ven dos rejas, y la reja del Palacio queda justo detrás de los blindados
RECORTA = {"s03-5-tanquetas": 0.40}
DESTINO = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/higgsfield/v10"


def main():
    origen = Path(sys.argv[1])
    DESTINO.mkdir(parents=True, exist_ok=True)
    for k, nombre in enumerate(TRAMOS):
        im = Image.open(origen / f"{nombre}.png").convert("RGBA").resize((ANCHO, ALTO), Image.LANCZOS)
        if nombre in RECORTA:
            im = im.crop((0, round(ALTO * RECORTA[nombre]), ANCHO, ALTO))
        alto = im.height
        alfa = im.getchannel("A")
        im = ImageEnhance.Color(im.convert("RGB")).enhance(SATURA).convert("RGBA")
        im.putalpha(alfa)
        if k > 0:
            a = np.asarray(im).copy()
            n = round(ALTO * DIFUMINA.get(nombre, PISA))  # en px de la imagen a 1620 de alto
            t = np.linspace(1, 0, n)  # 1 arriba de la franja, 0 en el borde de abajo
            s = t * t * (3 - 2 * t)
            a[alto - n:, :, 3] = (a[alto - n:, :, 3] * s[:, None]).astype(np.uint8)
            im = Image.fromarray(a)
        im.save(DESTINO / f"{nombre}.png", optimize=True)
        print("→", DESTINO / f"{nombre}.png")


if __name__ == "__main__":
    main()
