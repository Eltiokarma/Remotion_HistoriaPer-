#!/usr/bin/env python3
"""
De medallón a foto (DIRECCION_EXPEDIENTE §5): mide si el recorte por programación alcanza.

  python3 -I laboratorio/muestras/18-expediente/medir_fotos.py      (desde historia/)

Para cada medallón: el disco grabado (alfa), su aro, y la ventana de la foto (`recorte` de Foto.tsx, en fracciones del
ancho). Dice qué parte de la ventana cae fuera del disco interior (aro o transparente: 0 % es lo que se pide), cuántos
px de origen hay por px de pantalla a dos tamaños (foto en el corcho: 300 px; cara a pantalla completa: 1080 px de alto)
y la nitidez (varianza del laplaciano, sobre gris, de la ventana llevada a cada tamaño). Escribe
`resultados/18-expediente/fotos.json` y una hoja `fotos.jpg` con los recortes.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

H = Path(__file__).resolve().parents[3]
PUB = H / "public"
OUT = H / "laboratorio" / "resultados" / "18-expediente"

# misma tabla que laboratorio/muestras/18-expediente/datos.ts (FOTOS)
FOTOS = {
    "echenique": ("videos/003-la-deuda-defraudada/imagenes/retratos/medallon-echenique.png", (0.475, 0.44, 0.46)),
    "castilla": ("videos/003-la-deuda-defraudada/imagenes/retratos/medallon-castilla.png", (0.47, 0.43, 0.48)),
    "elias": ("videos/003-la-deuda-defraudada/imagenes/retratos/medallon-elias.png", (0.50, 0.43, 0.47)),
}
ASPECTO = 0.8


def laplaciano(g: np.ndarray) -> float:
    k = g[1:-1, 1:-1] * -4 + g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]
    return float(k.var())


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    res = {}
    tiras = []
    for nombre, (ruta, (cx, cy, an)) in FOTOS.items():
        im = Image.open(PUB / ruta).convert("RGBA")
        W, Hh = im.size
        a = np.array(im.getchannel("A")) > 128
        ys, xs = np.nonzero(a)
        ccx, ccy = xs.mean(), ys.mean()
        r = (np.sqrt(a.sum() / np.pi))
        # el aro: la franja exterior del disco donde el color se aparta del fondo de pergamino; se toma 7 % del radio
        r_int = r * 0.93
        cw = an * W
        ch = cw / ASPECTO
        x0, y0 = cx * W - cw / 2, cy * W - ch / 2
        gx, gy = np.meshgrid(np.linspace(x0, x0 + cw, 120), np.linspace(y0, y0 + ch, 150))
        fuera = float(((gx - ccx) ** 2 + (gy - ccy) ** 2 > r_int ** 2).mean())
        ventana = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).convert("RGB")
        g = np.asarray(ventana.convert("L"), dtype=np.float32)
        medidas = {}
        for tam, alto in (("corcho_300", 300 / ASPECTO), ("pantalla_1080", 1080)):
            esc = alto / ch
            v = ventana.resize((max(1, int(cw * esc)), int(alto)), Image.LANCZOS)
            gv = np.asarray(v.convert("L"), dtype=np.float32)
            medidas[tam] = {"px_origen_por_px": round(1 / esc, 2), "nitidez_laplaciano": round(laplaciano(gv), 1)}
        res[nombre] = {
            "archivo": ruta, "origen": [W, Hh], "disco": {"cx": round(ccx), "cy": round(ccy), "r": round(r), "r_interior": round(r_int)},
            "recorte": {"cx": cx, "cy": cy, "ancho": an, "px": [round(cw), round(ch)]},
            "ventana_fuera_del_disco": round(fuera, 4), **medidas,
        }
        t = ventana.resize((240, 300), Image.LANCZOS)
        tiras.append((nombre, im, (x0, y0, cw, ch), t))
    hoja = Image.new("RGB", (len(tiras) * 520, 320), (40, 34, 28))
    for i, (nombre, im, (x0, y0, cw, ch), t) in enumerate(tiras):
        m = im.copy()
        m.thumbnail((260, 260))
        k = m.size[0] / im.size[0]
        fondo = Image.new("RGBA", m.size, (90, 80, 70, 255))
        fondo.alpha_composite(m)
        d = ImageDraw.Draw(fondo)
        d.rectangle([x0 * k, y0 * k, (x0 + cw) * k, (y0 + ch) * k], outline=(255, 210, 0), width=2)
        hoja.paste(fondo.convert("RGB"), (i * 520 + 10, 30))
        hoja.paste(t, (i * 520 + 275, 10))
    hoja.save(OUT / "fotos.jpg", quality=80)
    (OUT / "fotos.json").write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(res, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
