"""Banderas del Ep. 2, por programación (planos_v5.md §3.1: SOLO las de esa tabla; los barcos se generaron sin bandera).

    python3 historia/videos/002-saqueo-patriota/banderas_construir.py

Escribe PNG chicos y desaturados en public/videos/002-saqueo-patriota/imagenes/banderas/ (fuera de git; `npm run recursos:subir`).
Los barcos de guerra británicos NO llevan enseña: su color en el Pacífico sigue [VERIFICAR] y aquí no se dibuja ninguna.
De paso recorta por programación el nudo de la soga de `red-pescado` (recursos_v5.md: recuerda a un nudo de horca).
"""
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance

HIST = Path(__file__).resolve().parents[2]
OUT = HIST / "public/videos/002-saqueo-patriota/imagenes/banderas"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 300, 200
ROJO, BLANCO, AMARILLO, AZUL = (176, 40, 38), (240, 236, 224), (222, 178, 50), (38, 52, 104)


def estrella(d, cx, cy, r, color):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * 0.4
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=color)


def union(d, x0, y0, w, h):
    """La Unión de 1801, simplificada: campo azul, aspas blancas con la roja, cruz blanca y cruz roja."""
    d.rectangle([x0, y0, x0 + w, y0 + h], fill=AZUL)
    for a, b in (((x0, y0), (x0 + w, y0 + h)), ((x0, y0 + h), (x0 + w, y0))):
        d.line([a, b], fill=BLANCO, width=int(h * 0.2))
        d.line([a, b], fill=ROJO, width=int(h * 0.07))
    d.rectangle([x0 + w / 2 - h * 0.17, y0, x0 + w / 2 + h * 0.17, y0 + h], fill=BLANCO)
    d.rectangle([x0, y0 + h / 2 - h * 0.17, x0 + w, y0 + h / 2 + h * 0.17], fill=BLANCO)
    d.rectangle([x0 + w / 2 - h * 0.1, y0, x0 + w / 2 + h * 0.1, y0 + h], fill=ROJO)
    d.rectangle([x0, y0 + h / 2 - h * 0.1, x0 + w, y0 + h / 2 + h * 0.1], fill=ROJO)


def chilena(d):          # 18 de octubre de 1817: blanca arriba, roja abajo, cantón azul con una estrella blanca
    d.rectangle([0, 0, W, H / 2], fill=BLANCO); d.rectangle([0, H / 2, W, H], fill=ROJO)
    d.rectangle([0, 0, H / 2, H / 2], fill=AZUL); estrella(d, H / 4, H / 4, H * 0.17, BLANCO)


def espanola_guerra(d):  # 1785: roja, amarilla (doble) y roja, con el escudo reducido a Castilla y León (aquí, un óvalo partido)
    d.rectangle([0, 0, W, H], fill=ROJO); d.rectangle([0, H / 4, W, H * 3 / 4], fill=AMARILLO)
    cx, cy, r = W * 0.3, H / 2, H * 0.17
    d.ellipse([cx - r, cy - r * 1.15, cx + r, cy + r * 1.15], fill=BLANCO, outline=(120, 80, 30), width=3)
    d.pieslice([cx - r, cy - r * 1.15, cx + r, cy + r * 1.15], 90, 270, fill=ROJO, outline=(120, 80, 30))


def francesa(d):         # la blanca de la Restauración, 1815–1830
    d.rectangle([0, 0, W, H], fill=BLANCO)


def britanica_mercante(d):   # pabellón rojo con la Unión en el cantón
    d.rectangle([0, 0, W, H], fill=ROJO); union(d, 0, 0, W / 2, H / 2)


def eeuu(d):             # trece franjas; estrellas chicas en filas, sin contarlas en primer plano (24 desde julio de 1822)
    for i in range(13):
        d.rectangle([0, i * H / 13, W, (i + 1) * H / 13], fill=ROJO if i % 2 == 0 else BLANCO)
    d.rectangle([0, 0, W * 0.42, H * 7 / 13], fill=AZUL)
    for f in range(4):
        for c in range(6):
            estrella(d, 12 + c * 20, 14 + f * 25, 6, BLANCO)


def peru_1820(d):        # 21 de octubre de 1820: por diagonales; blancos arriba y abajo, encarnados a los lados; al centro, el sol entre laureles
    d.rectangle([0, 0, W, H], fill=BLANCO)
    d.polygon([(0, 0), (W / 2, H / 2), (0, H)], fill=ROJO); d.polygon([(W, 0), (W / 2, H / 2), (W, H)], fill=ROJO)
    d.ellipse([W / 2 - 34, H / 2 - 34, W / 2 + 34, H / 2 + 34], fill=(96, 122, 70))
    d.ellipse([W / 2 - 24, H / 2 - 24, W / 2 + 24, H / 2 + 24], fill=(150, 190, 215))
    d.pieslice([W / 2 - 16, H / 2 - 12, W / 2 + 16, H / 2 + 20], 180, 360, fill=AMARILLO)
    d.polygon([(W / 2 - 24, H / 2 + 6), (W / 2 - 8, H / 2 - 4), (W / 2 + 6, H / 2 + 4), (W / 2 + 24, H / 2 + 8), (W / 2 + 18, H / 2 + 18), (W / 2 - 18, H / 2 + 18)], fill=(120, 96, 70))


for nombre, f in (("chilena-1817", chilena), ("espanola-guerra-1785", espanola_guerra), ("francesa-blanca", francesa), ("britanica-mercante", britanica_mercante),
                  ("estados-unidos", eeuu), ("peru-1820", peru_1820)):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    f(ImageDraw.Draw(im))
    ond = Image.new("RGBA", (W, H + 24), (0, 0, 0, 0))            # una onda suave y un filete: es tela, no un rectángulo
    for x in range(W):
        dy = int(8 * math.sin(x / W * 2 * math.pi * 1.2) + 12)
        ond.paste(im.crop((x, 0, x + 1, H)), (x, dy))
    rgb = ImageEnhance.Color(ond.convert("RGB")).enhance(0.72)
    ond = Image.merge("RGBA", (*rgb.split(), ond.split()[3]))
    ond.save(OUT / f"{nombre}.png")
    print("bandera", nombre)

G = HIST / "public/compartido/imagenes/expediente/mascotas/gato"
red = Image.open(G / "red-pescado.png").convert("RGBA")
corte = int(red.height * 0.24)          # la soga con su nudo ocupa el cuarto de arriba: queda la red con el pescado
red.crop((0, corte, red.width, red.height)).save(G / "red-pescado-sin-nudo.png")
print("red-pescado-sin-nudo.png", red.size, "→", (red.width, red.height - corte))
