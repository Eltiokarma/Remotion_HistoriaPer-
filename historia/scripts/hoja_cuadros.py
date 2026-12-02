"""Hoja de contactos de cuadros sueltos (para revisar un animatic): python3 scripts/hoja_cuadros.py salida.jpg cuadro1.jpg cuadro2.jpg … [--col 3] [--ancho 640]"""
import sys
from PIL import Image, ImageDraw

args = [a for a in sys.argv[1:] if not a.startswith("--")]
col = int(sys.argv[sys.argv.index("--col") + 1]) if "--col" in sys.argv else 3
ancho = int(sys.argv[sys.argv.index("--ancho") + 1]) if "--ancho" in sys.argv else 640
if "--col" in sys.argv:
    args = [a for a in args if a != str(col)]
if "--ancho" in sys.argv:
    args = [a for a in args if a != str(ancho)]
salida, cuadros = args[0], args[1:]
ims = [Image.open(c).convert("RGB") for c in cuadros]
alto = round(ancho * ims[0].height / ims[0].width)
filas = -(-len(ims) // col)
hoja = Image.new("RGB", (col * ancho, filas * alto), "#111")
d = ImageDraw.Draw(hoja)
for i, (im, c) in enumerate(zip(ims, cuadros)):
    x, y = (i % col) * ancho, (i // col) * alto
    hoja.paste(im.resize((ancho, alto)), (x, y))
    d.rectangle([x, y, x + 150, y + 16], fill="#000")
    d.text((x + 4, y + 2), c.split("/")[-1].replace(".jpg", ""), fill="#fff")
hoja.save(salida, quality=80)
