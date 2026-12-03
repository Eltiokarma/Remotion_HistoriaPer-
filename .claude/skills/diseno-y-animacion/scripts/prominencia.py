"""Mapa de prominencia aproximado (abajo-arriba) para capturas de UI.
Origen: laboratorio de intención (2026-11). Mide contraste visual, no miradas: no está
validado con personas ni con seguimiento ocular. Subestima el texto (que se lee de arriba
abajo). Sirve para comparar variantes de una misma pantalla, no para afirmar dónde mira alguien.

Uso: python3 -I prominencia.py captura.png captura.cajas.json [mapa-salida.png]
     (las cajas salen de capturar.js). Imprime la cuota de cada elemento en color, en grises
     y a 1/8, y el orden de atención predicho.

Modelo declarado, no validado con personas:
  S = media sobre escalas r de ( |ΔL| + 2|Δa| + 2|Δb| ),  Δ = caja(r) − caja(4r)  en OKLab.
Las escalas grandes responden a masas grandes: es «contraste local × tamaño».
Unidades absolutas (sin normalizar por imagen) para comparar variantes entre sí.
"""
import json, sys, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont

FUENTE = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'  # solo para numerar el mapa

def a_oklab(rgb):
    x = rgb / 255.0
    lin = np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)
    r, g, b = lin[..., 0], lin[..., 1], lin[..., 2]
    l = np.cbrt(0.4122214708*r + 0.5363325363*g + 0.0514459929*b)
    m = np.cbrt(0.2119034982*r + 0.6806995451*g + 0.1073969566*b)
    s = np.cbrt(0.0883024619*r + 0.2817188376*g + 0.6299787005*b)
    L = 0.2104542553*l + 0.7936177850*m - 0.0040720468*s
    A = 1.9779984951*l - 2.4285922050*m + 0.4505937099*s
    B = 0.0259040371*l + 0.7827717662*m - 0.8086757660*s
    return L, A, B

def caja(img, r):
    """Desenfoque de caja de radio r con imagen integral (bordes replicados)."""
    if r < 1:
        return img
    p = np.pad(img, r + 1, mode='edge')
    ii = p.cumsum(0).cumsum(1)
    k = 2 * r + 1
    h, w = img.shape
    s = ii[k:k + h, k:k + w] - ii[0:h, k:k + w] - ii[k:k + h, 0:w] + ii[0:h, 0:w]
    return s / (k * k)

def mapa(rgb, escalas, peso_croma=2.0):
    L, A, B = a_oklab(rgb.astype(np.float64))
    S = np.zeros_like(L)
    for r in escalas:
        for ch, w in ((L, 1.0), (A, peso_croma), (B, peso_croma)):
            if w == 0:
                continue
            S += w * np.abs(caja(ch, r) - caja(ch, 4 * r))
    return S / len(escalas)

def cargar(png, factor):
    im = Image.open(png).convert('RGB')
    if factor > 1:
        im = im.resize((im.width // factor, im.height // factor), Image.BOX)
    return im, np.asarray(im)

def masa_por_caja(S, cajas, factor):
    out = {}
    h, w = S.shape
    for k, (x, y, bw, bh) in cajas.items():
        x0, y0 = max(0, int(x / factor)), max(0, int(y / factor))
        x1, y1 = min(w, int(math.ceil((x + bw) / factor))), min(h, int(math.ceil((y + bh) / factor)))
        if x1 <= x0 or y1 <= y0:
            continue
        reg = S[y0:y1, x0:x1]
        out[k] = {'masa': float(reg.sum()) * factor * factor, 'media': float(reg.mean()), 'pico': float(reg.max())}
    return out

def recorrido(S, cajas, factor, n=6, radio_frac=0.08):
    """Orden de atención predicho: gana-el-máximo con inhibición de retorno."""
    h, w = S.shape
    Sm = caja(S, max(1, int(12 / factor)))
    radio = radio_frac * math.hypot(w, h)
    yy, xx = np.mgrid[0:h, 0:w]
    pasos = []
    for _ in range(n):
        i = int(Sm.argmax()); y, x = divmod(i, w)
        X, Y = x * factor, y * factor
        dueño = 'otro'
        mejor = 1e9
        for k, (bx, by, bw, bh) in cajas.items():
            if bx <= X <= bx + bw and by <= Y <= by + bh:
                area = bw * bh
                if area < mejor:  # el elemento más chico que lo contiene
                    mejor, dueño = area, k
        pasos.append({'x': X, 'y': Y, 'elemento': dueño, 'valor': float(Sm[y, x])})
        Sm = np.where((xx - x) ** 2 + (yy - y) ** 2 < radio ** 2, 0, Sm)
    return pasos

def superponer(png, S, pasos, salida, escala_max, factor):
    im = Image.open(png).convert('RGB')
    norm = np.clip(S / escala_max, 0, 1)
    calor = Image.fromarray((norm * 255).astype(np.uint8)).resize(im.size, Image.BILINEAR)
    calor_rgb = Image.merge('RGB', (calor, Image.new('L', im.size, 0), Image.eval(calor, lambda v: 255 - v)))
    gris = im.convert('L').convert('RGB')
    mezcla = Image.blend(gris, calor_rgb, 0.55)
    d = ImageDraw.Draw(mezcla)
    f = ImageFont.truetype(FUENTE, 22 if im.width > 800 else 16)
    rr = 18 if im.width > 800 else 13
    for i, p in enumerate(pasos, 1):
        x, y = p['x'], p['y']
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=(255, 255, 255), outline=(0, 0, 0), width=3)
        d.text((x, y), str(i), fill=(0, 0, 0), font=f, anchor='mm')
    mezcla.save(salida)


def cuotas(masas):
    tot = sum(v['masa'] for v in masas.values()) or 1
    return {k: round(100 * v['masa'] / tot, 1) for k, v in masas.items()}

if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] in ('-h', '--help'):
        print(__doc__); sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ('-h', '--help') else 1)
    png, cj = sys.argv[1], sys.argv[2]
    cajas = json.load(open(cj))
    factor = 2
    _, rgb = cargar(png, factor)
    S = mapa(rgb, escalas=[1, 2, 4, 8, 16, 32])
    Sg = mapa(rgb, escalas=[1, 2, 4, 8, 16, 32], peso_croma=0.0)
    _, rgb8 = cargar(png, 8)
    S8 = mapa(rgb8, escalas=[1, 2, 4])
    for nombre, M, f in (('color', S, factor), ('grises', Sg, factor), ('1/8', S8, 8)):
        c = cuotas(masa_por_caja(M, cajas, f))
        orden = [p['elemento'] for p in recorrido(M, cajas, f, n=4 if f == 8 else 6)]
        print(f'{nombre:7s} cuota % {dict(sorted(c.items(), key=lambda x: -x[1]))}')
        print(f'{"":7s} orden   {" → ".join(orden)}')
    if len(sys.argv) > 3:
        superponer(png, S, recorrido(S, cajas, factor), sys.argv[3], escala_max=0.12, factor=factor)
