#!/usr/bin/env python3
"""Peso visual de una región frente a otra en una captura (entrecerrar los ojos, medido).
Método del laboratorio de SVG: L* de cada píxel, diferencia absoluta con la mediana de la
captura, desenfoque de caja de radio 12 en 3 pasadas (≈ gaussiano) y pico dentro de cada caja.
Uso: python3 -I peso.py captura.png x,y,w,h x,y,w,h   (región evaluada, luego la de referencia)
Imprime los dos picos y su razón. Regla: ilustración / botón principal <= 0,5 (umbral hipótesis)."""
import sys
import numpy as np
from PIL import Image

def lstar(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    Y = c @ np.array([0.2126, 0.7152, 0.0722])
    return np.where(Y > 0.008856, 116 * np.cbrt(Y) - 16, 903.3 * Y)

def desenfoque(a, r=12):
    k = np.ones(2 * r + 1) / (2 * r + 1)
    for _ in range(3):
        a = np.apply_along_axis(lambda m: np.convolve(m, k, 'same'), 0, a)
        a = np.apply_along_axis(lambda m: np.convolve(m, k, 'same'), 1, a)
    return a

def picos(png, cajas, r=12):
    L = lstar(np.asarray(Image.open(png).convert('RGB'), float))
    bl = desenfoque(np.abs(L - np.median(L)), r)
    return [bl[y:y + h, x:x + w].max() for x, y, w, h in cajas]

if __name__ == '__main__':
    if len(sys.argv) != 4 or sys.argv[1] in ('-h', '--help'):
        print(__doc__); sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ('-h', '--help') else 1)
    cajas = [tuple(int(v) for v in s.split(',')) for s in sys.argv[2:4]]
    a, b = picos(sys.argv[1], cajas)
    print(f'pico evaluada {a:.1f} · pico referencia {b:.1f} · razón {a / b:.2f}')
