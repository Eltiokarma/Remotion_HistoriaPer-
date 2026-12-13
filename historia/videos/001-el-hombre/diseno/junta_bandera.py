"""La junta con el rojo-blanco-rojo detrás, centrada en Velasco (Gerson, 2026-12-13).

v17: «Si le puedes poner un rojo, blanco, rojo de fondo, así medio difuminado, que se sienta en esa imagen… sería más potente.»
v18: «En la imagen final habría que centrar el color más en Velasco» (auditoría con teoria-del-color y alineacion-visual).
Velasco es el oficial n.º 7 de out/prologo-costuras/junta-numerada.png (lo señaló Gerson; la fuente no nombra a nadie).

- El color guía al ojo hacia un subconjunto (teoria-del-color §9): Velasco sube de croma y de luz; los otros militares bajan al
  sepia del canal (tinta → papel), conservan 15 % de su color y quedan un poco en sombra, para que la junta siga leyéndose como junta.
- La bandera: las tres franjas, muy difuminadas, con la blanca centrada detrás de Velasco: él queda enmarcado por los dos rojos y
  la franja clara lo separa del fondo por claridad, no solo por matiz (un par rojo sobre rojo se pierde, §8).
- Una viñeta suave oscurece los bordes y deja la luz en él (puesta en escena, CLAUDE.md §4·3).
Entrada: redibujadas/junta-1968.png + junta-1968-mascara.png (fal birefnet). Salida: redibujadas/junta-1968-bandera.png.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

R = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/fotos/redibujadas"
ROJO = np.array([0xb8, 0x23, 0x23]) / 255     # el rojo de la bandera, apagado hacia el rojo del canal (#a3322a)
BLANCO = np.array([0xf2, 0xea, 0xda]) / 255   # el blanco, del lado del papel
TINTA, PAPEL = np.array([0x1f, 0x1a, 0x14]) / 255, np.array([0xe8, 0xdc, 0xc0]) / 255
VX, VY = 790, 520           # centro del cuerpo de Velasco (n.º 7), px de la imagen de 1344 × 768
RX, RY = 105, 290           # semiejes de su silueta
FUERZA = 0.165              # v18b (Gerson): «bajarle la opacidad casi en un 75 %… ese color rojo es muy fuerte» (era 0,66)
RESTO_COLOR = 0.15          # cuánto color conservan los demás
RESTO_LUZ = 0.92            # y un poco más de sombra
V_LUZ, V_CROMA = 1.055, 1.11  # Velasco: el realce, reducido un 75 % a pedido de Gerson (era 1,22 de luz y 1,45 de croma)


def suave(a, r):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255


im = Image.open(R / "junta-1968.png").convert("RGB")
W, H = im.size
m = suave(np.asarray(Image.open(R / "junta-1968-mascara.png").convert("L").resize((W, H))).astype(np.float32) / 255, 1.2)
fondo = np.asarray(im.filter(ImageFilter.GaussianBlur(2.6))).astype(np.float32) / 255
frente = np.asarray(im).astype(np.float32) / 255
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
lumf = (frente @ np.array([0.2126, 0.7152, 0.0722], np.float32))[..., None]

# 1 · Velasco a color, los demás al sepia del canal
foco = suave((((xx - VX) / RX) ** 2 + ((yy - VY) / RY) ** 2 <= 1).astype(np.float32), 14)[..., None]
sepia = TINTA + (PAPEL - TINTA) * np.clip(lumf * 1.15, 0, 1)
resto = (sepia * (1 - RESTO_COLOR) + frente * RESTO_COLOR) * RESTO_LUZ
gris = lumf ** (1 / 2.2)                                     # el croma se sube alrededor del gris de la misma luz
velasco = np.clip((gris + (frente - gris) * V_CROMA) * V_LUZ, 0, 1)
gente = resto * (1 - foco) + velasco * foco

# 2 · la bandera, con la franja blanca centrada en Velasco
x = (xx - VX) / W + 0.012 * np.sin(yy / H * 5.0)
blanco = suave((np.abs(x) < 1 / 6).astype(np.float32), W * 0.05)
color = ROJO * (1 - blanco[..., None]) + BLANCO * blanco[..., None]
lum = (fondo @ np.array([0.2126, 0.7152, 0.0722], np.float32))[..., None]
tenido = color * (0.45 + 0.75 * lum)
alto = np.clip(1.15 - yy / H * 0.9, 0.25, 1)[..., None]
plaza = fondo * (1 - FUERZA * alto) + np.clip(tenido, 0, 1) * FUERZA * alto

out = gente * m[..., None] + plaza * (1 - m[..., None])
# 3 · viñeta hacia Velasco
d = np.sqrt(((xx - VX) / (W * 0.75)) ** 2 + ((yy - VY) / (H * 0.95)) ** 2)
out = out * (1 - 0.32 * np.clip(d - 0.35, 0, 1)[..., None])
Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)).save(R / "junta-1968-bandera.png", optimize=True)
print("junta-1968-bandera.png", W, H)
