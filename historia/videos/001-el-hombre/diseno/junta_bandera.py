"""La junta con el rojo-blanco-rojo detrás (Gerson, 2026-12-13).

«Si le puedes poner un rojo, blanco, rojo de fondo, así medio difuminado, que se sienta en esa imagen… sería más potente.»
Los militares quedan como están (máscara de fal birefnet, redibujadas/junta-1968-mascara.png); detrás, la plaza se desenfoca
apenas y se tiñe con tres franjas verticales muy difuminadas, que conservan la textura del dibujo (el tinte multiplica la luz
de la plaza, no la tapa). El tinte es más fuerte arriba y se apaga hacia el suelo.
Entrada: redibujadas/junta-1968.png + máscara. Salida: redibujadas/junta-1968-bandera.png (la lee fotos_s03.py).
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

R = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/fotos/redibujadas"
ROJO = np.array([0xb8, 0x23, 0x23]) / 255     # el rojo de la bandera, apagado hacia el rojo del canal (#a3322a)
BLANCO = np.array([0xf2, 0xea, 0xda]) / 255   # el blanco, del lado del papel
FUERZA = 0.62

im = Image.open(R / "junta-1968.png").convert("RGB")
W, H = im.size
m = np.asarray(Image.open(R / "junta-1968-mascara.png").convert("L").resize((W, H))).astype(np.float32) / 255
m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
fondo = np.asarray(im.filter(ImageFilter.GaussianBlur(2.2))).astype(np.float32) / 255
frente = np.asarray(im).astype(np.float32) / 255
# las franjas: tercios con una onda leve (la tela), y bordes muy difuminados
x = np.arange(W)[None, :] / W + 0.018 * np.sin(np.arange(H)[:, None] / H * 5.0)
blanco = ((x > 1 / 3) & (x < 2 / 3)).astype(np.float32)
blanco = np.asarray(Image.fromarray((blanco * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W * 0.045))).astype(np.float32) / 255
color = ROJO[None, None, :] * (1 - blanco[..., None]) + BLANCO[None, None, :] * blanco[..., None]
lum = (fondo @ np.array([0.2126, 0.7152, 0.0722]))[..., None]
teñido = color * (0.45 + 0.75 * lum)                      # conserva el claroscuro del dibujo
alto = np.clip(1.15 - np.arange(H) / H * 0.9, 0.25, 1)[:, None, None]   # más fuerte arriba
a = FUERZA * alto
fondo2 = fondo * (1 - a) + np.clip(teñido, 0, 1) * a
out = frente * m[..., None] + fondo2 * (1 - m[..., None])
Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)).save(R / "junta-1968-bandera.png", optimize=True)
print("junta-1968-bandera.png", W, H)
