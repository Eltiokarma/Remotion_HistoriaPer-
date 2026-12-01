#!/usr/bin/env python3
"""
Contraste de los textos y de las flechas de la muestra 18 (WCAG 2.x, y ΔE OKLab entre los once colores de flecha).

  python3 -I laboratorio/muestras/18-expediente/medir_contraste.py [cuadro_del_corcho.png]   (desde historia/)

El color del corcho se mide en un cuadro renderizado (la mediana de una zona sin piezas), no se supone.
Escribe resultados/18-expediente/contraste.json.
"""
import json
import re
import sys
from itertools import combinations
from pathlib import Path

H = Path(__file__).resolve().parents[3]
OUT = H / "laboratorio" / "resultados" / "18-expediente"


def lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rgb(h):
    h = h.lstrip("#")
    return [int(h[i:i + 2], 16) for i in (0, 2, 4)]


def lum(h):
    r, g, b = (lin(v) for v in rgb(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def cr(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return round((la + 0.05) / (lb + 0.05), 2)


def oklab(h):
    r, g, b = (lin(v) for v in rgb(h))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (v ** (1 / 3) for v in (l, m, s))
    return (0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s)


def mezcla(fg, a, bg):
    f, b = rgb(fg), rgb(bg)
    return "#" + "".join(f"{round(a * x + (1 - a) * y):02x}" for x, y in zip(f, b))


def main():
    corcho = "#9a6940"
    if len(sys.argv) > 1:
        from PIL import Image
        import numpy as np
        im = np.asarray(Image.open(sys.argv[1]).convert("RGB"))
        zona = im[930:1000, 60:600].reshape(-1, 3)  # franja de abajo a la izquierda, sin piezas (cuadro de 1920×1080)
        corcho = "#" + "".join(f"{int(v):02x}" for v in np.median(zona, axis=0))
    rel = (H / "src/components/expediente/relaciones.ts").read_text(encoding="utf-8")
    colores = dict(re.findall(r"\n  (\w+): \{\n    forma: '[^']*', cuerpo: '\w+', color: '(#[0-9a-f]{6})'", rel))
    papel = "#ede4d3"
    placa = mezcla("#241a13", 0.92, corcho)
    res = {
        "corcho_medido": corcho,
        "flechas": {k: {"color": v, "rotulo_sobre_papel": cr(v, papel), "tinta_sobre_corcho": cr(v, corcho), "tinta_sobre_halo": cr(v, papel)} for k, v in colores.items()},
        "halo_papel_sobre_corcho": cr(papel, corcho),
        "acta": {"tinta_sobre_hoja": cr("#231a12", "#efe7d6"), "etiqueta_sobre_hoja": cr("#6b5332", "#efe7d6"),
                 "sello_rojo_sobre_hoja": cr("#b3261e", "#efe7d6"), "ocre_canal_sobre_hoja (descartado)": cr("#c2a878", "#efe7d6")},
        "cartulina": {"tinta_sobre_cartulina": cr("#231a12", "#f3f0ea")},
        "placas_oscuras": {"papel_sobre_placa": cr(papel, placa), "ocre_sobre_placa": cr("#c2a878", placa), "placa": placa},
    }
    pares = []
    for (a, ca), (b, cb) in combinations(colores.items(), 2):
        la, lb = oklab(ca), oklab(cb)
        pares.append((round(sum((x - y) ** 2 for x, y in zip(la, lb)) ** 0.5, 3), a, b))
    pares.sort()
    res["delta_e_oklab_minimos"] = [{"de": d, "par": f"{a} / {b}"} for d, a, b in pares[:5]]
    res["delta_e_dinero_despojo"] = next(d for d, a, b in pares if {a, b} == {"dinero", "despojo"})
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "contraste.json").write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(res, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
