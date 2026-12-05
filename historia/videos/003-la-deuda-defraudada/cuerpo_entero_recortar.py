"""Ciclos de cuerpo entero del gancho (s00, Gerson 2026-12-05): de una hoja de 3 × 2 cuadros a un ciclo v7 (DIRECCION_EXPEDIENTE §25.3).

    python3 historia/videos/003-la-deuda-defraudada/cuerpo_entero_recortar.py

Cada hoja (imagenes/chatgpt-v4/hojas-cuerpo/<hoja>.png, fondo transparente, generada en Higgsfield con gpt_image_2_6 y las hojas del
episodio como referencia) se parte en sus seis celdas. Cada cuadro se recorta a su figura y va a un lienzo común por acción, con los pies
en el mismo punto (centro de las suelas, abajo): así el cuerpo no salta de un cuadro al otro. Sale en
public/compartido/imagenes/expediente/figuras/v7/<acción>/<acción>-NN.png, donde lo lee `riel_piezas.figura()`.
"""
from pathlib import Path

from PIL import Image

AQUI = Path(__file__).resolve().parent
PUB = AQUI.parent.parent / "public"
HOJAS = PUB / "videos" / AQUI.name / "imagenes" / "chatgpt-v4" / "hojas-cuerpo"
V7 = PUB / "compartido" / "imagenes" / "expediente" / "figuras" / "v7"

# hoja → acción del ciclo (los seis cuadros en el orden de la hoja: izquierda a derecha, arriba abajo)
CICLOS = {
    "echenique-plazo": "echenique-fuera-de-plazo",
    "intermediario-plazo": "intermediario-presenta",
    "intermediario-aprobado": "intermediario-recibe-aprobado",
    "torrico-sombra-sello": "torrico-sombra-sella",
}
MARGEN = 16


def celdas(im, cols=3, filas=2):
    W, H = im.size
    for f in range(filas):
        for c in range(cols):
            yield im.crop((c * W // cols, f * H // filas, (c + 1) * W // cols, (f + 1) * H // filas))


def limpia(im):
    """Fuera el halo casi transparente que deja el generador (alfa < 24), para que el recorte no traiga polvo."""
    r, g, b, a = im.split()
    a = a.point(lambda v: 0 if v < 24 else v)
    return Image.merge("RGBA", (r, g, b, a))


def pies(im, caja):
    """x del centro de las suelas: el promedio de las columnas con figura en el 5 % de abajo de la caja."""
    x0, y0, x1, y1 = caja
    a = im.getchannel("A")
    alto = max(4, (y1 - y0) // 20)
    cols = [x for x in range(x0, x1) if any(a.getpixel((x, y)) > 100 for y in range(y1 - alto, y1))]
    return sum(cols) / len(cols) if cols else (x0 + x1) / 2


def main():
    for hoja, accion in CICLOS.items():
        src = HOJAS / f"{hoja}.png"
        if not src.exists():
            print(f"falta {src.name}: se salta")
            continue
        cuadros = []
        for cel in celdas(limpia(Image.open(src).convert("RGBA"))):
            caja = cel.getchannel("A").getbbox()
            cuadros.append((cel, caja, pies(cel, caja)))
        izq = max(px - c[0] for _, c, px in cuadros)
        der = max(c[2] - px for _, c, px in cuadros)
        alto = max(c[3] - c[1] for _, c, _ in cuadros)
        W, H = round(izq + der) + 2 * MARGEN, alto + 2 * MARGEN
        out = V7 / accion
        out.mkdir(parents=True, exist_ok=True)
        for i, (cel, (x0, y0, x1, y1), px) in enumerate(cuadros, 1):
            lienzo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            lienzo.paste(cel.crop((x0, y0, x1, y1)), (round(MARGEN + izq - (px - x0)), H - MARGEN - (y1 - y0)))
            lienzo.save(out / f"{accion}-{i:02d}.png", optimize=True)
        print(f"{accion}: 6 cuadros de {W} × {H}")


if __name__ == "__main__":
    main()
