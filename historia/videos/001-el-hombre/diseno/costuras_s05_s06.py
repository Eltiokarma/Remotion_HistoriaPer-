"""Costuras de los puentes de s05 (biblioteca → mar → mesa) y s06 (París → Nueva York).

Gerson, 2026-12-12. Estos puentes aparecían y se iban con la cámara quieta, y sus bordes se fundían 250 px dentro de la vista
de cada lugar: los estantes del puente velaban la ventana de la biblioteca y la baranda del balcón quedaba en el borde con la
cámara ya en el mar. Además, la biblioteca (z −0,35) y el mar (z −0,8) tienen paralaje y se corren por debajo del puente en el
paneo, así que no hay costura fija que los pegue.

Ahora cada puente es opaco solo entre las dos vistas en reposo. Sus dos bordes cortan por una costura vertical que sigue la
imagen (menor diferencia con el lugar y menor detalle, con programación dinámica), en una banda que queda justo fuera del
cuadro en reposo (de 968 a 996 px del centro de cada lugar: la vista en reposo llega a 960 y el lugar se recorta en 1000). En el paneo, el puente
tapa el borde recortado de cada lugar. El RGB no cambia.
Uso:  python3 videos/001-el-hombre/diseno/costuras_s05_s06.py
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from costuras_s02 import gradiente, costura, compone  # noqa: E402

PUBV = Path(__file__).resolve().parents[3] / "public"
H = "videos/001-el-hombre/imagenes/higgsfield/"
FEATHER = 20
# puente: (src, x del centro, ancho, lugar de la izquierda (src, x, w), lugar de la derecha (src, x, w))
PUENTES = [
    ("v9/puente-biblioteca-mar.png", 2960, 2600, (H + "capas/biblioteca-sala.png", 960, 2040), (H + "bg-mar-panoramico.png", 4960, 2700)),
    ("v9/puente-mar-mesa.png", 6960, 2600, (H + "bg-mar-panoramico.png", 4960, 2700), ("videos/003-la-deuda-defraudada/imagenes/chatgpt/fondo-mesa-expediente.png", 8960, 2040)),
    # París → Nueva York se probó (v11/puente-paris-ny-cielo.png) y no se usa: el puente es cielo y Nueva York empieza con
    # edificios, así que el corte queda como una pared; el fundido ancho de v9 se lee como bruma
    ("v9/puente-paris-ny-cielo.png", 2960, 2600, (H + "v9/paris-1980.png", 960, 2000), (H + "v9/ny-1980.png", 4960, 2000)),
]
BANDA = (968, 996)  # px desde el centro del lugar: la vista en reposo llega a 960 (en el mar, a ×1) y el lugar se recorta en 1000


def main():
    for src, xc, w, izq, der in PUENTES:
        im = Image.open(PUBV / H / src).convert("RGBA")
        h = w * im.height / im.width
        ux, uy = xc - w / 2, 540 - h / 2
        k = im.width / w
        U = np.asarray(im).astype(np.float32) / 255
        alfa = np.ones(U.shape[:2], np.float32)
        xs = np.arange(im.width)[None, :]
        for lado, (lsrc, lx, lw) in (("izq", izq), ("der", der)):
            lug = Image.open(PUBV / lsrc).convert("RGBA")
            L = compone([(lug, lx, lw)], ux, uy, im.width, im.height, k)
            if lado == "izq":
                b0, b1 = lx + BANDA[0], lx + BANDA[1]
            else:
                b0, b1 = lx - BANDA[1], lx - BANDA[0]
            c0, c1 = round((b0 - ux) * k), round((b1 - ux) * k)
            dif = np.abs(L[:, :, :3] - U[:, :, :3]).mean(2) * (L[:, :, 3] > 0.5)
            coste = 2.0 * dif + gradiente(U[:, :, :3])
            fila_y = np.arange(im.height) / k + uy
            coste[(fila_y < 0) | (fila_y > 1080)] *= 0.05
            sx = costura(coste, c0, c1)
            f = FEATHER * k
            a = np.clip((xs - sx[:, None]) / f + 0.5, 0, 1) if lado == "izq" else np.clip((sx[:, None] - xs) / f + 0.5, 0, 1)
            alfa = np.minimum(alfa, a * a * (3 - 2 * a))
            vis = (fila_y >= 0) & (fila_y <= 1080)
            print(f"{src} {lado}: costura x {ux + sx[vis].min() / k:.0f}–{ux + sx[vis].max() / k:.0f} (banda {b0}–{b1})")
        out = np.dstack([U[:, :, :3], alfa])
        dst = PUBV / H / "v11" / Path(src).name
        Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA").save(dst, optimize=True)


if __name__ == "__main__":
    main()
