"""Superpone la rejilla de composición a cuadros sueltos, para revisar a ojo (videos/COMPOSICION_PANTALLA.md, rutina paso 2).

    python3 scripts/rejilla_cuadros.py ENTRADA SALIDA [--sin-bandas] [--sin-margenes]
      ENTRADA: un .jpg/.png o una carpeta con cuadros (t0001.jpg…).  SALIDA: un archivo (si ENTRADA es uno) o una carpeta.

Dibuja, sea cual sea el tamaño del cuadro (la escala sale del ancho; la base es 1920 × 1080):
  · líneas de tercios (x = 640 y 1280, y = 360 y 720) en ocre, y los cuatro puntos fuertes con un círculo;
  · el centro (960 / 540) en cian;
  · los márgenes: 96 px a los lados y abajo, 140 arriba (el riel llega a 104), en verde, y la franja de más allá del margen duro
    (70 px laterales, 1040 abajo; DIRECCION_EXPEDIENTE §22.2) en rojo tenue;
  · las bandas de tolerancia (±10 %: ±64 px en x, ±36 px en y; ±24 en los márgenes) como franjas translúcidas: un borde o un centro de pieza
    tiene que caer dentro de una franja para contar como alineado.
Después se pueden juntar con `python3 scripts/hoja_cuadros.py hoja.jpg salida/*.jpg`.
Los números son los de scripts/composicion_comprueba.py (LINEAS_X, LINEAS_Y): si cambian allá, cambian aquí.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).resolve().parent))
from composicion_comprueba import H, LINEAS_X, LINEAS_Y, W  # noqa: E402

OCRE, CIAN, VERDE, ROJO = (230, 180, 60), (60, 220, 230), (90, 210, 110), (255, 70, 60)
DURO_X, DURO_ARR, DURO_ABA = 70, 104, 1040      # §22.2: margen lateral duro, riel de cuadro y borde de abajo de la zona de datos


def rejilla(im, bandas=True, margenes=True):
    im = im.convert("RGB")
    k = im.width / W
    cap = Image.new("RGBA", im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(cap)
    X = lambda v: round(v * k)   # noqa: E731
    Y = lambda v: round(v * (im.height / H))   # noqa: E731
    color_x = {"tercio izq": OCRE, "tercio der": OCRE, "centro": CIAN, "margen izq": VERDE, "margen der": VERDE}
    color_y = {"tercio sup": OCRE, "tercio inf": OCRE, "centro": CIAN, "margen sup": VERDE, "margen inf": VERDE}
    if margenes:   # fuera del margen duro: tenue en rojo
        for a, b in ((0, DURO_X), (W - DURO_X, W)):
            d.rectangle([X(a), 0, X(b), im.height], fill=ROJO + (26,))
        d.rectangle([0, 0, im.width, Y(DURO_ARR)], fill=ROJO + (26,))
        d.rectangle([0, Y(DURO_ABA), im.width, im.height], fill=ROJO + (26,))
    for n, (c, tol) in LINEAS_X.items():
        if not margenes and n.startswith("margen"):
            continue
        if bandas:
            d.rectangle([X(c - tol), 0, X(c + tol), im.height], fill=color_x[n] + (22,))
        d.line([X(c), 0, X(c), im.height], fill=color_x[n] + (210,), width=max(1, round(2 * k)))
    for n, (c, tol) in LINEAS_Y.items():
        if not margenes and n.startswith("margen"):
            continue
        if bandas:
            d.rectangle([0, Y(c - tol), im.width, Y(c + tol)], fill=color_y[n] + (22,))
        d.line([0, Y(c), im.width, Y(c)], fill=color_y[n] + (210,), width=max(1, round(2 * k)))
    r = max(6, round(16 * k))
    for x in (640, 1280):
        for y in (360, 720):
            d.ellipse([X(x) - r, Y(y) - r, X(x) + r, Y(y) + r], outline=OCRE + (255,), width=max(2, round(3 * k)))
    d.ellipse([X(960) - r // 2, Y(540) - r // 2, X(960) + r // 2, Y(540) + r // 2], outline=CIAN + (255,), width=max(2, round(3 * k)))
    return Image.alpha_composite(im.convert("RGBA"), cap).convert("RGB")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 2:
        sys.exit(__doc__)
    entrada, salida = Path(args[0]), Path(args[1])
    opc = dict(bandas="--sin-bandas" not in sys.argv, margenes="--sin-margenes" not in sys.argv)
    if entrada.is_dir():
        salida.mkdir(parents=True, exist_ok=True)
        fs = sorted(p for p in entrada.iterdir() if p.suffix.lower() in (".jpg", ".jpeg", ".png"))
        for f in fs:
            rejilla(Image.open(f), **opc).save(salida / f.name, quality=88)
        print(f"{len(fs)} cuadros con rejilla en {salida}")
    else:
        salida.parent.mkdir(parents=True, exist_ok=True)
        rejilla(Image.open(entrada), **opc).save(salida, quality=88)
        print(salida)


if __name__ == "__main__":
    main()
