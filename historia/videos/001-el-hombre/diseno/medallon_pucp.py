"""Medallón de la PUCP para la fachada de s03 (Gerson, 2026-12-13: «el logo de esa universidad con nuestro estilo en formato
medallón… que combine con todo el color del frame»).

Base: el emblema del logo oficial de la PUCP (carabela, estrella y olas), `originales/pucp-logo-2024.svg`, bajado de pucp.edu.pe;
se rasteriza con `emblema.js` (Playwright) y aquí se vuelve medallón como los del canal (medallon-quiroz-*: disco de papel con doble
filete de tinta), con la leyenda en arco. Color (teoria-del-color): nada del azul institucional; el disco del emblema va en la tinta
del cartel de la ficha y la carabela en el papel, para que el medallón y la ficha pesen igual y en el mismo par de colores.
Uso: python3 medallon_pucp.py emblema.png salida.png
"""
import math
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FUENTE = "public/compartido/fuentes/IMFeENsc28P.ttf"
PAPEL, TINTA, OCRE = (236, 225, 196), (52, 40, 28), (150, 112, 62)
N = 1024
C = N / 2

ent, sal = sys.argv[1:3]
e = np.asarray(Image.open(ent).convert("L")).astype(float) / 255

# disco de papel con grano
rng = np.random.default_rng(7)
yy, xx = np.mgrid[0:N, 0:N]
r = np.hypot(xx - C + 0.5, yy - C + 0.5)
grano = Image.fromarray((rng.normal(0, 1, (N, N)) * 255).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
g = (np.asarray(grano).astype(float) / 255 - 0.5) * 18
base = np.zeros((N, N, 3))
for k in range(3):
    base[..., k] = PAPEL[k] + g - (r / C) ** 4 * 22   # el borde del papel, apenas más tostado
im = Image.fromarray(base.clip(0, 255).astype(np.uint8)).convert("RGBA")

# emblema: disco en tinta, carabela/estrella/olas en papel, dentro de r 330
RE = 330
em = Image.fromarray((e * 255).astype(np.uint8)).resize((2 * RE, 2 * RE), Image.LANCZOS)
ea = np.asarray(em).astype(float) / 255
col = np.zeros((2 * RE, 2 * RE, 4))
for k in range(3):
    col[..., k] = TINTA[k] * (1 - ea) + PAPEL[k] * ea
yy2, xx2 = np.mgrid[0:2 * RE, 0:2 * RE]
col[..., 3] = np.clip(RE - 1 - np.hypot(xx2 - RE + 0.5, yy2 - RE + 0.5), 0, 1) * 255
im.alpha_composite(Image.fromarray(col.astype(np.uint8)), (int(C - RE), int(C - RE)))

d = ImageDraw.Draw(im)
def anillo(rad, w, c):
    d.ellipse([C - rad, C - rad, C + rad, C + rad], outline=c, width=w)
anillo(500, 10, TINTA); anillo(482, 3, TINTA); anillo(RE + 14, 3, OCRE)

# leyenda en arco
f = ImageFont.truetype(FUENTE, 54)
def arco(texto, rad, centro_deg, arriba=True):
    anchos = [f.getlength(ch) + 4 for ch in texto]
    total = sum(anchos) / rad   # radianes
    a = math.radians(centro_deg) - (total / 2 if arriba else -total / 2)
    for ch, w in zip(texto, anchos):
        da = w / rad
        am = a + (da / 2 if arriba else -da / 2)
        x, y = C + rad * math.sin(am), C - rad * math.cos(am)
        t = Image.new("RGBA", (90, 90))
        ImageDraw.Draw(t).text((45, 45), ch, font=f, fill=TINTA, anchor="mm")
        t = t.rotate(-math.degrees(am) + (0 if arriba else 180), resample=Image.BICUBIC)
        im.alpha_composite(t, (int(x - 45), int(y - 45)))
        a += da if arriba else -da
arco("PONTIFICIA UNIVERSIDAD CATÓLICA DEL PERÚ", 410, 0)
arco("LIMA · 1917", 410, 180, arriba=False)
for ang in (-112, 112):   # dos rombos separan las leyendas
    x, y = C + 410 * math.sin(math.radians(ang)), C - 410 * math.cos(math.radians(ang))
    d.regular_polygon((x, y, 9), 4, fill=OCRE)

# recorte circular con borde suave
m = Image.fromarray((np.clip(506 - r, 0, 1) * 255).astype(np.uint8))
im.putalpha(m)
im.save(sal, optimize=True)
print(sal, im.size)
