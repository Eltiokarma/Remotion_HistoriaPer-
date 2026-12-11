#!/usr/bin/env python3
"""Relación de contraste WCAG entre dos colores sólidos.

Uso:  python contraste.py "#252525" "#FFDE7A"   ->  11.67 a 1 · AA texto ordinario

Sirve para letra sobre fondo liso. Sobre una fotografía o un degradado hay que
medir el fondo inmediato de cada letra en su peor zona; un solo par no basta.
"""
import sys


def lum(h):
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    rgb = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    rgb = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]


def razon(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    r = razon(sys.argv[1], sys.argv[2])
    v = ("AA texto ordinario (>= 4,5)" if r >= 4.5 else
         "AA solo texto grande (>= 3; 24 px normal o 18,67 px negrita)" if r >= 3 else
         "por debajo del mínimo AA")
    print(f"{r:.2f} a 1 · {v}")
