#!/usr/bin/env python3
"""
Pupilas del cuervo más chicas, por programación (Gerson, 2026-12-01: «mirada de vivo», DIRECCION_EXPEDIENTE §13).

  python3 -I laboratorio/muestras/18-expediente/pupilas_cuervo.py [--escala 0.7] [--muestra salida.png]   (desde historia/)

Toca solo los ojos de `mascotas/cuervo-hoja.png` y de `mascotas/cuervo/cuervo-*.png`. Antes de escribir guarda la
versión vigente con sufijo `-v2` (si ya existe, parte de ella: correr el script dos veces da lo mismo).

Cómo: cada ojo es una mancha blanca casi redonda (las plumas blancas son alargadas y no pasan el filtro). El círculo del
ojo se ajusta por mínimos cuadrados a los vértices de la envolvente convexa del blanco (la «mordida» de la pupila solo
pone una cuerda). La pupila es lo oscuro dentro de ese círculo. Se rellena de blanco y se dibuja otra pupila, con el
radio por `escala`, que conserva el punto donde la vieja tocaba el borde del ojo: sigue mirando al mismo lado, de reojo.
Bordes con antialias (8 × 8 submuestras por píxel). Fuera del círculo del ojo no cambia ningún píxel.
"""
import argparse
import json
import shutil
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import ConvexHull

H = Path(__file__).resolve().parents[3]
DIR = H / "public" / "compartido" / "imagenes" / "expediente" / "mascotas"
ARCHIVOS = ["cuervo-hoja.png"] + [f"cuervo/cuervo-{p}.png" for p in ("frente", "perfil", "posado", "ladeado", "galleta")]
SS = 8


def ojos(a):
    blanco = (a[..., :3].min(-1) > 185) & (a[..., 3] > 200)
    lab, _ = nd.label(blanco)
    res = []
    for i, sl in enumerate(nd.find_objects(lab), 1):
        m = lab[sl] == i
        h, w = m.shape
        if m.sum() < 80 or not 0.6 < h / w < 1.6 or m.sum() / (np.pi * (max(h, w) / 2) ** 2) < 0.5:
            continue
        ys, xs = np.nonzero(m)
        pts = np.c_[xs + sl[1].start + 0.5, ys + sl[0].start + 0.5]
        v = pts[ConvexHull(pts).vertices]
        A = np.c_[2 * v, np.ones(len(v))]
        cx, cy, c = np.linalg.lstsq(A, (v ** 2).sum(1), rcond=None)[0]
        res.append((cx, cy, np.sqrt(c + cx ** 2 + cy ** 2) + 0.5))
    return res


def cobertura(shape, cx, cy, r, y0, x0):
    """Fracción de cada píxel dentro del círculo (submuestreo)."""
    h, w = shape
    o = (np.arange(SS) + 0.5) / SS
    ys = (y0 + np.arange(h)[:, None] + o[None, :]).ravel()
    xs = (x0 + np.arange(w)[:, None] + o[None, :]).ravel()
    dentro = ((xs[None, :] - cx) ** 2 + (ys[:, None] - cy) ** 2) <= r * r
    return dentro.reshape(h, SS, w, SS).mean((1, 3))


def retocar(a, escala):
    a = a.copy()
    info = []
    for cx, cy, R in ojos(a):
        y0, y1 = int(cy - R - 3), int(cy + R + 4)
        x0, x1 = int(cx - R - 3), int(cx + R + 4)
        z = a[y0:y1, x0:x1]
        lum = z[..., :3].mean(-1)
        cov_ojo = cobertura(lum.shape, cx, cy, R, y0, x0)
        yy, xx = np.mgrid[y0:y1, x0:x1] + 0.5
        dentro = cov_ojo > 0.99
        oscuro = dentro & (lum < 110)
        if oscuro.sum() < 10:
            continue
        blanco = np.median(z[dentro & (lum > 200)][:, :3], axis=0)
        negro = np.median(z[oscuro & (lum < 60)][:, :3], axis=0)
        px, py = xx[oscuro].mean(), yy[oscuro].mean()
        r_viejo = np.sqrt(oscuro.sum() / np.pi)
        # la pupila vieja suele salirse del ojo (se funde con la pluma): su radio real sale de la distancia al borde
        d = np.hypot(px - cx, py - cy)
        ux, uy = ((px - cx) / d, (py - cy) / d) if d > 1e-3 else (0.0, 0.0)
        r_viejo = max(r_viejo, R - d) if d + r_viejo >= R - 1 else r_viejo
        r_nuevo = r_viejo * escala
        # conserva el punto del borde donde tocaba: el centro avanza hacia ese lado
        d_nuevo = d + (r_viejo - r_nuevo)
        nx, ny = cx + ux * d_nuevo, cy + uy * d_nuevo
        cov_pup = cobertura(lum.shape, nx, ny, r_nuevo, y0, x0) * cov_ojo
        # dentro del ojo: blanco, luego la pupila nueva; en el borde del ojo, mezcla con lo que había
        rgb = z[..., :3].astype(float)
        ojo_rgb = blanco[None, None, :] * (1 - cov_pup[..., None]) + negro[None, None, :] * cov_pup[..., None]
        # solo se reemplaza donde había pupila (oscuro dentro del ojo o en su borde); el blanco que ya estaba no se toca
        # (la pupila vieja y su borde con antialias, 2,5 px más: si no, queda un aro fantasma gris)
        zona = (np.hypot(xx - px, yy - py) <= r_viejo + 2.5) & (cov_ojo > 0)
        mezcla = np.where(zona, cov_ojo, 0)[..., None]
        mezcla = np.maximum(mezcla, cov_pup[..., None])
        z[..., :3] = np.clip(np.rint(rgb * (1 - mezcla) + ojo_rgb * mezcla), 0, 255)
        a[y0:y1, x0:x1] = z
        info.append({"ojo": [round(cx, 1), round(cy, 1), round(R, 1)], "pupila_antes_r": round(r_viejo, 1),
                     "pupila_despues_r": round(r_nuevo, 1), "pupila_sobre_ojo_antes": round(r_viejo / R, 2),
                     "pupila_sobre_ojo_despues": round(r_nuevo / R, 2)})
    return a, info


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--escala", type=float, default=0.7)
    ap.add_argument("--muestra", help="PNG con los ojos antes/después ampliados (para mirar)")
    args = ap.parse_args()
    informe, pares = {}, []
    for rel in ARCHIVOS:
        f = DIR / rel
        v2 = f.with_name(f.stem + "-v2.png")
        if not v2.exists():
            shutil.copy2(f, v2)
        a = np.asarray(Image.open(v2).convert("RGBA")).copy()
        b, info = retocar(a, args.escala)
        Image.fromarray(b.astype(np.uint8), "RGBA").save(f, optimize=True)
        cambio = np.any(a != b, axis=-1)
        informe[rel] = {"ojos": info, "pixeles_cambiados": int(cambio.sum())}
        for o in info:
            cx, cy, R = o["ojo"]
            caja = (int(cx - R * 1.6), int(cy - R * 1.6), int(cx + R * 1.6), int(cy + R * 1.6))
            pares.append((Image.fromarray(a.astype(np.uint8)).crop(caja), Image.fromarray(b.astype(np.uint8)).crop(caja)))
    print(json.dumps(informe, ensure_ascii=False, indent=1))
    if args.muestra:
        lado = 240
        hoja = Image.new("RGBA", (lado * 2 + 10, len(pares) * (lado + 6)), (200, 180, 150, 255))
        for i, (x, y) in enumerate(pares):
            for j, im in enumerate((x, y)):
                fondo = Image.new("RGBA", im.size, (200, 180, 150, 255))
                fondo.alpha_composite(im)
                hoja.paste(fondo.resize((lado, lado), Image.NEAREST), (j * (lado + 10), i * (lado + 6)))
        hoja.convert("RGB").save(args.muestra)


if __name__ == "__main__":
    main()
