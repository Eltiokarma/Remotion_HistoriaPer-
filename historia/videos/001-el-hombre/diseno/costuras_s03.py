"""Costuras del carrusel vertical de s03 (la Católica → la reforma → Talara → las tanquetas → el Palacio).

Gerson, 2026-12-12: «estudia cada imagen para pegarlas bien en las transiciones frame a frame». Cada tramo pisa al de abajo
150 px (el Palacio, 100) con su borde de abajo fundido en una rampa pareja: en esa franja la gente del borde quedaba
translúcida (las piernas de la pareja de la plaza sobre el campo petrolero, los sauces de la reforma sobre el patio de la
Católica). Aquí la costura es horizontal y sigue la imagen: dentro de la franja, pasa por donde los dos tramos más se parecen y
hay menos detalle (suelo, tierra, cielo de humo), con programación dinámica, y corta con un borde suave de 24 px.

Entrada: v10/s03-*.png (R2). Salida: v11/s03-*.png, con el mismo RGB y solo el alfa del borde de abajo nuevo.
Uso:  python3 videos/001-el-hombre/diseno/costuras_s03.py [--hoja salida.png]
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from costuras_s02 import PUB, gradiente, costura  # noqa: E402

TRAMOS = ["s03-1-pucp", "s03-3-reforma", "s03-4-talara", "s03-5-tanquetas", "s03-6-palacio"]
ALTOS = [1080, 1080, 1080, round(1080 * 0.6), 1080]   # como en animatic_construir.py
PISAS = [0, 150, 150, 150, 100]
FEATHER = 24
MARGEN = 12


def main():
    hoja = sys.argv[sys.argv.index("--hoja") + 1] if "--hoja" in sys.argv else None
    YT, borde = [], 1080
    for a, p in zip(ALTOS, PISAS):
        borde += p
        YT.append(borde - a / 2)
        borde -= a
    ims = [Image.open(PUB / "v10" / f"{t}.png").convert("RGBA") for t in TRAMOS]
    # cada tramo, a 1920 de ancho: (imagen, y de su borde de arriba en el mundo, alto en el mundo)
    puestos = []
    for im, y, a in zip(ims, YT, ALTOS):
        h = 1920 * im.height / im.width
        puestos.append((im, y - h / 2, h))
    (PUB / "v11").mkdir(exist_ok=True)
    nuevos = [ims[0]]
    for i in range(1, len(TRAMOS)):
        im, uy, uh = puestos[i]
        k = im.width / 1920
        U = np.asarray(im).astype(np.float32) / 255
        # lo de abajo: el tramo anterior ya cosido, en la grilla de este
        L = np.zeros_like(U)
        lim, ly, lh = nuevos[i - 1], puestos[i - 1][1], puestos[i - 1][2]
        r = lim.resize((im.width, round(lh * k)), Image.LANCZOS)
        lienzo = Image.new("RGBA", im.size, (0, 0, 0, 0))
        lienzo.alpha_composite(r, (0, round((ly - uy) * k)))
        L = np.asarray(lienzo).astype(np.float32) / 255
        # la franja: lo que este tramo pisa al de abajo (su borde de abajo)
        f1 = im.height - round(MARGEN * k)
        f0 = im.height - round(PISAS[i] * k) + round(MARGEN * k)
        dif = np.abs(L[:, :, :3] - U[:, :, :3]).mean(2)
        coste = 2.0 * dif + gradiente(U[:, :, :3]) + gradiente(L[:, :, :3])
        # la costura horizontal = la vertical de la imagen traspuesta
        sy = costura(coste.T.copy(), f0, f1, paso=2)
        f = FEATHER * k
        ys = np.arange(im.height)[:, None]
        al = np.clip((sy[None, :] - ys) / f + 0.5, 0, 1)
        al = al * al * (3 - 2 * al)
        a0 = U[:, :, 3]
        nuevo_a = a0.copy()
        banda = slice(im.height - round(PISAS[i] * k) - round(FEATHER * k), im.height)
        nuevo_a[banda] = al[banda]                       # el borde de abajo: solo la costura
        out = np.dstack([U[:, :, :3], nuevo_a])
        o = Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA")
        o.save(PUB / "v11" / f"{TRAMOS[i]}.png", optimize=True)
        nuevos.append(o)
        col = np.arange(im.width)
        print(f"{TRAMOS[i]} sobre {TRAMOS[i - 1]}: costura a {(im.height - sy.max()) / k:.0f}–{(im.height - sy.min()) / k:.0f} px del borde, "
              f"diferencia en la costura {dif[sy.astype(int).clip(0, im.height - 1), col].mean():.3f} (franja entera {dif[f0:f1].mean():.3f})")
    if hoja:
        top = min(p[1] for p in puestos)
        H = round(1080 - top)
        can = Image.new("RGBA", (1920, H), (255, 0, 255, 255))
        for o, (_, uy, uh) in zip(nuevos, puestos):
            can.alpha_composite(o.resize((1920, round(uh))), (0, round(uy - top)))
        can.convert("RGB").save(hoja)


if __name__ == "__main__":
    main()
