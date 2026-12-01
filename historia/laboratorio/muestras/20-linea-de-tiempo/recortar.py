"""Muestra 20 · corta las hojas de Higgsfield en piezas y hace el mosaico sin costura del corcho.

Desde historia/:  python3 laboratorio/muestras/20-linea-de-tiempo/recortar.py
Escribe en public/compartido/imagenes/expediente/ (fuera de git; va a R2 con `npm run recursos:subir`) y deja las medidas
en laboratorio/muestras/20-linea-de-tiempo/medidas.json (las usa `Utileria.tsx` y la muestra).
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

BASE = Path('public/compartido/imagenes/expediente')
AQUI = Path(__file__).parent
medidas = {}


def piezas(hoja, nombres, destino, alfa_min=40, area_min=20000, une=6):
    """Componentes conexos del alfa, de izquierda a derecha."""
    im = Image.open(BASE / hoja).convert('RGBA')
    a = np.array(im)[:, :, 3] > alfa_min
    etiq, n = ndimage.label(ndimage.binary_dilation(a, iterations=une) if une else a)
    cajas = [c for c in ndimage.find_objects(etiq) if (c[0].stop - c[0].start) * (c[1].stop - c[1].start) > area_min]
    cajas.sort(key=lambda c: c[1].start)
    assert len(cajas) == len(nombres), f'{hoja}: {len(cajas)} piezas, se esperaban {len(nombres)}'
    (BASE / destino).mkdir(parents=True, exist_ok=True)
    for nombre, c in zip(nombres, cajas):
        m = 6
        caja = (max(0, c[1].start - m), max(0, c[0].start - m), min(im.width, c[1].stop + m), min(im.height, c[0].stop + m))
        p = im.crop(caja)
        p.save(BASE / destino / f'{nombre}.png')
        medidas[f'{destino}/{nombre}'] = list(p.size)


piezas('hojas/utileria-hoja-1.png', ['reloj-oro', 'gorra', 'fajo-billetes', 'puro'], 'utileria')
piezas('hojas/mulas-hoja.png', ['mula-telas', 'mula-cajones', 'mula-sacos'], 'escenarios/reparto')
piezas('hojas/mesa-reparto-hoja.png', ['mesa-mercancias'], 'escenarios/reparto')
# pasada B: recortes del mundo de cada hito (corregidor: vara y casa; Huancavelica: bocamina y horno de azogue)
piezas('hojas/recortes-hoja-hitos.png', ['vara-corregidor', 'casa-corregidor', 'bocamina', 'horno-azogue'], 'recortes', alfa_min=90, une=0)

# el fondo grande para paneo: JPG a 3840 de ancho (el PNG de 4k queda como original)
f = Image.open(BASE / 'escenarios/reparto/fondo-pueblo-4k.png').convert('RGB')
f.save(BASE / 'escenarios/reparto/fondo-pueblo.jpg', quality=90)
medidas['escenarios/reparto/fondo-pueblo'] = list(f.size)

# la expresión: se recorta al alfa
e = Image.open(BASE / 'expresiones/amat-furioso.png').convert('RGBA')
caja = e.split()[3].point(lambda v: 255 if v > 30 else 0).getbbox()
e = e.crop(caja)
e.save(BASE / 'expresiones/amat-furioso.png')
medidas['expresiones/amat-furioso'] = list(e.size)

# --- corcho en mosaico sin costura -------------------------------------------------------------------------
# Del corcho entonado de la muestra 18 se toma un cuadrado de 1024 y se le quita la costura: se corre media loseta (los
# bordes quedan al centro) y la cruz central se funde con otra zona del mismo corcho, con una máscara blanda e irregular.
# Antes se aplana la iluminación de baja frecuencia: si no, el mosaico repetido se nota como una cuadrícula de manchas.
N = 1024
src = Image.open(BASE / 'corcho/corcho-fondo.jpg').convert('RGB')
arr = np.asarray(src).astype(np.float32)
baja = np.stack([ndimage.gaussian_filter(arr[:, :, c], 90) for c in range(3)], axis=2)
plano = np.clip(arr - baja + baja.mean(axis=(0, 1)), 0, 255)
a = plano[200:200 + N, 300:300 + N]
b = plano[420:420 + N, 1500:1500 + N]
a = np.roll(a, (N // 2, N // 2), axis=(0, 1))
yy, xx = np.mgrid[0:N, 0:N]
d = np.minimum(np.abs(yy - N / 2), np.abs(xx - N / 2))
rng = np.random.default_rng(20)
ruido = ndimage.gaussian_filter(rng.standard_normal((N, N)), 14) * 420
masc = np.clip((70 - (d + ruido)) / 50, 0, 1)
masc = ndimage.gaussian_filter(masc, 5)[:, :, None]
mosaico = a * (1 - masc) + b * masc
Image.fromarray(mosaico.astype(np.uint8)).save(BASE / 'corcho/corcho-mosaico.jpg', quality=90)
# la versión «lisa» de lectura (DIRECCION_EXPEDIENTE §13), horneada: lo que hacía el filtro CSS de TableroCorcho
# (blur · contrast · brightness · saturate; aquí 1,2 px · 0,6 · 0,88 · 1,55, algo más vivo que aquel) se aplica aquí una vez, con el desenfoque envuelto para no abrir la costura
liso = np.stack([ndimage.gaussian_filter(mosaico[:, :, c], 1.2, mode='wrap') for c in range(3)], axis=2) / 255
liso = (liso - 0.5) * 0.6 + 0.5
liso = liso * 0.88
gris_ = (liso * np.array([0.2126, 0.7152, 0.0722])).sum(axis=2, keepdims=True)
liso = np.clip(gris_ + (liso - gris_) * 1.55, 0, 1)
Image.fromarray((liso * 255).astype(np.uint8)).save(BASE / 'corcho/corcho-mosaico-liso.jpg', quality=90)
medidas['corcho/corcho-mosaico-liso'] = {'px': N, 'color_medio': '#' + ''.join('%02x' % int(v) for v in (liso.reshape(-1, 3).mean(axis=0) * 255))}
# manchas grandes de baja frecuencia, en otra loseta de OTRO periodo (1536 px): encima del corcho, rompen el motivo repetido
# (dos periodos sin divisor común cómodo: 1024 y 1536 corridos como ladrillos no coinciden en pantalla). Negro o blanco con alfa.
NM = 1536
rm = np.random.default_rng(2020)
baja1 = ndimage.gaussian_filter(rm.standard_normal((NM, NM)), 110, mode='wrap')
baja2 = ndimage.gaussian_filter(rm.standard_normal((NM, NM)), 38, mode='wrap')
man = baja1 / baja1.std() * 0.75 + baja2 / baja2.std() * 0.35
alfa = np.clip(np.abs(man) * 0.085, 0, 0.2)
rgba = np.zeros((NM, NM, 4), np.uint8)
rgba[:, :, :3] = np.where(man[:, :, None] > 0, np.array([255, 226, 180]), np.array([38, 20, 6]))
rgba[:, :, 3] = (alfa * 255).astype(np.uint8)
Image.fromarray(rgba, 'RGBA').save(BASE / 'corcho/corcho-manchas.png', optimize=True)
medidas['corcho/corcho-manchas'] = {'px': NM, 'alfa_max': round(float(alfa.max()), 3)}
# medida de la costura: diferencia media entre la columna 0 y la última, comparada con dos columnas vecinas del interior
m = mosaico.mean(axis=2)
medidas['corcho/corcho-mosaico'] = {
    'px': N,
    'costura_h': round(float(np.abs(m[:, 0] - m[:, -1]).mean()), 2), 'vecinas_h': round(float(np.abs(m[:, 500] - m[:, 501]).mean()), 2),
    'costura_v': round(float(np.abs(m[0, :] - m[-1, :]).mean()), 2), 'vecinas_v': round(float(np.abs(m[500, :] - m[501, :]).mean()), 2),
}
(AQUI / 'medidas.json').write_text(json.dumps(medidas, indent=1, ensure_ascii=False) + '\n')
print(json.dumps(medidas, indent=1))
