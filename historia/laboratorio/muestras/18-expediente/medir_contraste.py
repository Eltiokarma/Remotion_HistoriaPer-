#!/usr/bin/env python3
"""
Contraste de los textos y de las flechas de la muestra 18 (WCAG 2.x, y ΔE OKLab entre los once colores de flecha).

  python3 -I laboratorio/muestras/18-expediente/medir_contraste.py [cuadro_del_corcho.png]   (desde historia/)
  python3 -I laboratorio/muestras/18-expediente/medir_contraste.py --corcho ANTES.png DESPUES.png   (ajuste del 2026-12-01)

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


# Zonas de corcho sin piezas en el cuadro final de la galería de flechas (18b, 1920×1080): entre filas.
ZONAS_LIBRES = [(425, 495, 60, 1880), (745, 800, 60, 1880)]


def textura(ruta):
    """Corcho de un cuadro: mediana, 5 % más claro, contraste RMS de la luminancia y energía de borde (gradiente medio),
    que es lo que compite con un trazo fino."""
    from PIL import Image
    import numpy as np
    im = np.asarray(Image.open(ruta).convert("RGB")).astype(float)
    lin_ = np.where(im / 255 <= 0.04045, im / 255 / 12.92, ((im / 255 + 0.055) / 1.055) ** 2.4)
    Y = 0.2126 * lin_[..., 0] + 0.7152 * lin_[..., 1] + 0.0722 * lin_[..., 2]
    from scipy import ndimage as nd
    px, ys, grad, local = [], [], [], []
    for y0, y1, x0, x1 in ZONAS_LIBRES:
        px.append(im[y0:y1, x0:x1].reshape(-1, 3))
        z = Y[y0:y1, x0:x1]
        ys.append(z.ravel())
        g = np.hypot(np.diff(z, axis=1)[:-1], np.diff(z, axis=0)[:, :-1])
        grad.append(g.ravel())
        local.append((z - nd.gaussian_filter(z, 8)).std() / z.mean())  # veta fina: sin la luz de la lámpara
    px, ys, grad = np.concatenate(px), np.concatenate(ys), np.concatenate(grad)
    hexa = lambda v: "#" + "".join(f"{int(round(c)):02x}" for c in v)
    mediana = hexa(np.median(px, axis=0))
    claro = hexa(np.median(px[ys >= np.percentile(ys, 95)], axis=0))
    oscuro = hexa(np.median(px[ys <= np.percentile(ys, 5)], axis=0))
    return {"mediana": mediana, "claro_5pct": claro, "oscuro_5pct": oscuro,
            "contraste_rms": round(float(ys.std() / ys.mean()), 3),
            "rango_claro_oscuro": cr(claro, oscuro),
            "contraste_local_rms": round(float(np.mean(local)), 3),
            "gradiente_medio_x1000": round(float(grad.mean() * 1000), 2)}


def corcho(antes, despues):
    rel = (H / "src/components/expediente/relaciones.ts").read_text(encoding="utf-8")
    colores = dict(re.findall(r"\n  (\w+): \{\n    forma: '[^']*', cuerpo: '\w+', color: '(#[0-9a-f]{6})'", rel))
    papel, placa = "#ede4d3", "#241a13"
    res = {}
    for nombre, ruta in (("antes", antes), ("despues", despues)):
        t = textura(ruta)
        res[nombre] = {**t,
                       "halo_papel_sobre_mediana": cr(papel, t["mediana"]), "halo_papel_sobre_claro": cr(papel, t["claro_5pct"]),
                       "placa_rotulo_sobre_mediana": cr(placa, t["mediana"]),
                       "tinta_sin_halo_sobre_mediana": {k: cr(v, t["mediana"]) for k, v in colores.items()}}
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "contraste-corcho.json").write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(res, ensure_ascii=False, indent=1))


def sellos():
    hoja = "#efe7d6"
    res = {k: cr(v, hoja) for k, v in {"impune_rojo": "#b3261e", "sin_pena_registrada": SIN_PENA}.items()}
    res["delta_e_oklab_impune_sin_pena"] = round(sum((x - y) ** 2 for x, y in zip(oklab("#b3261e"), oklab(SIN_PENA))) ** 0.5, 3)
    print(json.dumps(res, ensure_ascii=False, indent=1))
    return res


SIN_PENA = "#8a4b3e"

def cuadro(muestra, n):
    """Un cuadro del MP4 final (ffmpeg, cuadro n contado desde 0) como arreglo RGB."""
    import subprocess
    import numpy as np
    from PIL import Image
    from io import BytesIO
    mp4 = H / "laboratorio" / "out" / muestra / "final.mp4"
    png = subprocess.run(["ffmpeg", "-v", "error", "-i", str(mp4), "-vf", f"select=eq(n\\,{n})", "-vsync", "0", "-frames:v", "1", "-f", "image2", "-c:v", "png", "-"],
                         check=True, capture_output=True).stdout
    return np.asarray(Image.open(BytesIO(png)).convert("RGB")).astype(float)


def hexa(v):
    return "#" + "".join(f"{int(round(x)):02x}" for x in v)


def tinta_y_fondo(im, caja, oscuro=True, pct=4):
    """Mediana del `pct` % más oscuro (o más claro) de la caja contra la mediana del resto: la tinta y su papel, medidos."""
    import numpy as np
    x0, y0, x1, y1 = caja
    px = im[y0:y1, x0:x1].reshape(-1, 3)
    lum = px @ np.array([0.2126, 0.7152, 0.0722])
    orden = np.argsort(lum if oscuro else -lum)
    k = max(1, len(px) * pct // 100)
    t, f = np.median(px[orden[:k]], axis=0), np.median(px[orden[len(px) // 2:]] if oscuro else px[orden[len(px) // 2:]], axis=0)
    return hexa(t), hexa(f)


def nuevos():
    """Muestras 18h–18l: contraste nominal (WCAG 2.x sobre su papel) y medido en el cuadro final (cajas a mano, en px de 1920 × 1080)."""
    hoja, papel_rotulo = "#efe7d6", "#ede4d3"
    nominal = {
        "continua_violeta_sobre_hoja": cr("#4a2f7a", hoja),
        "ministro_ocre_sobre_hoja": cr("#7d5a12", hoja),
        "destituido_tinta_sobre_hoja": cr("#231a12", hoja),
        "destituido_apagado_45pct_sobre_hoja": cr(mezcla("#231a12", 0.92 * 0.55, hoja), hoja),
        "segun_la_acusacion_sobre_su_tira": cr("#231a12", papel_rotulo),
        "pregunta_roja_sobre_su_halo": cr("#b3261e", papel_rotulo),
        "recreacion_tinta_sobre_su_tira": cr("#231a12", "#f1eadb"),
        "hilo_crudo_sobre_cartulina": cr("#f4eedf", "#f3eee3"),
        "delta_e_oklab_continua_vs_otros_sellos": {k: round(sum((x - y) ** 2 for x, y in zip(oklab("#4a2f7a"), oklab(v))) ** 0.5, 3)
                                                   for k, v in {"azul_absuelto": "#2c4a73", "tinta_castigado": "#231a12", "gris": "#4a4d52", "rojo_impune": "#b3261e",
                                                                "sin_pena": SIN_PENA, "ocre_ascendido": "#7d5a12"}.items()},
        "delta_e_oklab_hilo_crudo_vs_rojo": round(sum((x - y) ** 2 for x, y in zip(oklab("#f4eedf"), oklab("#a32a20"))) ** 0.5, 3),
    }
    medido = {}
    im = cuadro("18h-acta-dos-pasos", 415)
    for nombre, caja in {"continua": (1275, 955, 1590, 1035), "destituido_apagado": (330, 760, 590, 880), "ministro": (340, 905, 600, 1020)}.items():
        t, f = tinta_y_fondo(im, caja)
        medido[f"18h_{nombre}"] = {"tinta": t, "papel": f, "contraste": cr(t, f)}
    im = cuadro("18j-flechas-nuevas", 175)
    t, f = tinta_y_fondo(im, (585, 262, 880, 292))
    medido["18j_segun_la_acusacion"] = {"tinta": t, "papel": f, "contraste": cr(t, f)}
    im = cuadro("18k-hilo-recreacion", 110)
    t, f = tinta_y_fondo(im, (1205, 856, 1700, 900))
    medido["18k_recreacion"] = {"tinta": t, "papel": f, "contraste": cr(t, f)}
    h, c = tinta_y_fondo(im, (640, 300, 800, 440), oscuro=False, pct=2)
    medido["18k_hilo_crudo_sobre_corcho"] = {"hilo": h, "corcho": c, "contraste": cr(h, c)}
    # el hilo rojo, para comparar: su color nominal sobre el mismo corcho medido (en el cuadro, el hilo de 4 px se mezcla con su sombra)
    medido["18k_hilo_rojo_sobre_corcho"] = {"hilo": "#a32a20", "corcho": c, "contraste": cr("#a32a20", c)}
    # la cartulina de las fichas, medida en el cuadro (mediana de su zona sin letras): el hilo crudo tiene que ser al menos tan claro
    import numpy as np
    zona = im[300:330, 160:330].reshape(-1, 3)
    medido["18k_cartulina"] = {"papel": hexa(np.median(zona, axis=0)), "hilo_crudo_contra_cartulina": cr("#f4eedf", hexa(np.median(zona, axis=0)))}
    im = cuadro("18k-hilo-recreacion", 140)
    t, f = tinta_y_fondo(im, (300, 200, 1600, 900), oscuro=True, pct=30)
    medido["18k_sorpresa_gato_sobre_ocre"] = {"gato": t, "fondo": f, "contraste": cr(t, f)}
    res = {"nominal": nominal, "medido_en_el_cuadro": medido,
           "metodo": "WCAG 2.x; medido = mediana del 4 % más oscuro de la caja (2 % más claro para el hilo crudo) contra la mediana de la mitad clara (oscura) de la misma caja"}
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "contraste-nuevos.json").write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(res, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "--nuevos":
        nuevos()
        sys.exit(0)
    if len(sys.argv) == 4 and sys.argv[1] == "--corcho":
        corcho(sys.argv[2], sys.argv[3])
    elif len(sys.argv) == 2 and sys.argv[1] == "--sellos":
        sellos()
    else:
        main()
