#!/usr/bin/env python3
"""
Formas precalculadas de los dispositivos de tinta (S6 v3, guion §3.4): contornos sacados del alfa de los grabados y la
simulación de la molienda. Todo con semilla: correr dos veces da el mismo JSON.

    python3 scripts/shorts_formas.py videos/shorts/ep1/S06/v3/formas.json

- `contornos.pina`, `contornos.barra`: N = 180 puntos del borde del alfa (> 128) de `pina-esponjosa.png` y `barra-marcada.png`,
  muestreados en polar desde el centro de la caja (ángulo 0 arriba, sentido horario), en px del PNG relativos al centro de su
  caja; con `w`, `h` de la caja. Al tener el mismo N y el mismo origen angular, el morph es punto a punto (D7, D11).
- `contornos.pella`: el mismo muestreo para una pella blanda (círculo con ruido de semilla), en unidades de radio 1.
- `poros`: empaquetado de círculos dentro de la piña (en px del PNG, relativos al centro): 40, r 4–10 px a 200 de alto.
- `molienda`: roca de 17 polígonos (Voronoi sobre una elipse de 220 × 120, cascos convexos), 10 anillos de plata, las
  gotitas que salen de la gota y van a los anillos (atracción 1/d² con tope, 29 cuadros) y la separación de lo que no tiene plata.
"""
import json
import math
import random
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HIST = Path(__file__).resolve().parent.parent
MIN = HIST / "public/compartido/imagenes/expediente/escenarios/mineria"
N = 180


def contorno_alfa(ruta: Path):
    a = np.array(Image.open(ruta).convert("RGBA"))[:, :, 3] > 128
    ys, xs = np.nonzero(a)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    rmax = math.hypot(x1 - x0, y1 - y0)
    pts = []
    for i in range(N):
        ang = 2 * math.pi * i / N
        dx, dy = math.sin(ang), -math.cos(ang)
        r_borde = 0.0
        r = 0.0
        while r < rmax:
            x, y = int(round(cx + dx * r)), int(round(cy + dy * r))
            if 0 <= x < a.shape[1] and 0 <= y < a.shape[0] and a[y, x]:
                r_borde = r
            r += 0.5
        pts.append([round(dx * r_borde, 2), round(dy * r_borde, 2)])
    return {"w": int(x1 - x0), "h": int(y1 - y0), "puntos": pts}, a, (cx, cy)


def casco(p):
    p = sorted(set(p))
    if len(p) < 3:
        return p

    def cruz(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, hi = [], []
    for q in p:
        while len(lo) >= 2 and cruz(lo[-2], lo[-1], q) <= 0:
            lo.pop()
        lo.append(q)
    for q in reversed(p):
        while len(hi) >= 2 and cruz(hi[-2], hi[-1], q) <= 0:
            hi.pop()
        hi.append(q)
    return lo[:-1] + hi[:-1]


def main(salida: Path) -> None:
    rnd = random.Random(1758)
    pina, alfa_pina, (pcx, pcy) = contorno_alfa(MIN / "pina-esponjosa.png")
    barra, _, _ = contorno_alfa(MIN / "barra-marcada.png")
    fases = [rnd.uniform(0, 2 * math.pi) for _ in range(3)]
    pella = []
    for i in range(N):
        ang = 2 * math.pi * i / N
        r = 1 + 0.06 * math.sin(3 * ang + fases[0]) + 0.04 * math.sin(5 * ang + fases[1]) + 0.03 * math.sin(7 * ang + fases[2])
        pella.append([round(math.sin(ang) * r, 4), round(-math.cos(ang) * r * 0.86, 4)])

    # poros: a 200 px de alto, r 4–10 px → en px del PNG, × h/200
    esc = pina["h"] / 200
    poros = []
    intentos = 0
    while len(poros) < 40 and intentos < 20000:
        intentos += 1
        r = rnd.uniform(4, 10) * esc
        x = rnd.uniform(-pina["w"] / 2, pina["w"] / 2)
        y = rnd.uniform(-pina["h"] / 2 + pina["h"] * 0.12, pina["h"] / 2 - r * 1.5)
        X, Y = int(pcx + x), int(pcy + y)
        m = int(r * 1.8)
        if not all(0 <= X + dx < alfa_pina.shape[1] and 0 <= Y + dy < alfa_pina.shape[0] and alfa_pina[Y + dy, X + dx]
                   for dx, dy in ((m, 0), (-m, 0), (0, m), (0, -m), (m, m), (-m, -m), (m, -m), (-m, m))):
            continue
        if any(math.hypot(x - q[0], y - q[1]) < r + q[2] + 6 * esc for q in poros):
            continue
        poros.append([round(x, 1), round(y, 1), round(r, 1), round(rnd.uniform(0, 1), 3)])

    # molienda: Voronoi sobre la elipse 220 × 120 (px del mundo), cascos convexos de los píxeles de cada celda
    A, B = 110, 60
    semillas = []
    while len(semillas) < 17:
        x, y = rnd.uniform(-A, A), rnd.uniform(-B, B)
        if (x / A) ** 2 + (y / B) ** 2 < 0.85:
            semillas.append((x, y))
    celdas = {i: [] for i in range(len(semillas))}
    for y in range(-B, B + 1, 2):
        for x in range(-A, A + 1, 2):
            if (x / A) ** 2 + (y / B) ** 2 > 1:
                continue
            i = min(range(len(semillas)), key=lambda j: (x - semillas[j][0]) ** 2 + (y - semillas[j][1]) ** 2)
            celdas[i].append((x, y))
    poligonos = []
    for i, px in celdas.items():
        if len(px) < 6:
            continue
        cs = casco(px)
        cx = sum(p[0] for p in px) / len(px)
        cy = sum(p[1] for p in px) / len(px)
        poligonos.append({"puntos": [[round(p[0] - cx, 1), round(p[1] - cy, 1)] for p in cs], "c": [round(cx, 1), round(cy, 1)]})
    # los anillos: en 10 celdas (las más cercanas al centro tienen la plata)
    orden = sorted(range(len(poligonos)), key=lambda j: math.hypot(*poligonos[j]["c"]) + rnd.uniform(0, 30))
    con_plata = set(orden[:10])
    anillos = []
    for j in sorted(con_plata):
        c = poligonos[j]["c"]
        anillos.append({"x": round(c[0] + rnd.uniform(-6, 6), 1), "y": round(c[1] + rnd.uniform(-5, 5), 1), "r": round(rnd.uniform(7, 9), 1), "celda": j})
    for j, p in enumerate(poligonos):
        p["plata"] = j in con_plata
        if not p["plata"]:
            ang = rnd.uniform(math.radians(10), math.radians(70))
            d = rnd.uniform(40, 80)
            p["aparta"] = [round(math.cos(ang) * d + (30 if p["c"][0] > 0 else 0), 1), round(math.sin(ang) * d + 20, 1)]
            p["gira"] = round(rnd.uniform(-25, 25), 1)
    # las gotitas: se abren desde el contacto (0, −B) a 8–12 lugares sobre el molido, después van a su anillo (1/d²)
    gotitas = []
    for k, an in enumerate(anillos):
        ang = math.pi * (0.15 + 0.7 * k / (len(anillos) - 1))
        abre = [round(-math.cos(ang) * rnd.uniform(60, 105), 1), round(-B * 0.55 - math.sin(ang) * rnd.uniform(4, 22), 1)]
        p = list(abre)
        v = [rnd.uniform(-1, 1), rnd.uniform(-1.5, 0)]
        tray = []
        for t in range(29):
            dx, dy = an["x"] - p[0], an["y"] - p[1]
            d = max(8.0, math.hypot(dx, dy))
            fuerza = min(3.2, 2600 / (d * d))
            v = [0.78 * v[0] + fuerza * dx / d, 0.78 * v[1] + fuerza * dy / d]
            p = [p[0] + v[0], p[1] + v[1]]
            # los últimos 5 cuadros se asientan en el anillo (que ninguna quede a medio camino)
            u = max(0.0, (t - 23) / 5)
            q = [p[0] + (an["x"] - p[0]) * u, p[1] + (an["y"] - p[1]) * u]
            tray.append([round(q[0], 1), round(q[1], 1)])
        gotitas.append({"abre": abre, "tray": tray, "r": round(rnd.uniform(6, 9), 1)})

    out = {"_nota": "generado por scripts/shorts_formas.py; no se edita a mano", "N": N,
           "contornos": {"pina": pina, "barra": barra, "pella": {"puntos": pella}}, "poros": poros,
           "molienda": {"a": A, "b": B, "poligonos": poligonos, "anillos": anillos, "gotitas": gotitas}}
    salida.write_text(json.dumps(out, ensure_ascii=False))
    print(f"{salida.name}: piña {pina['w']}×{pina['h']}, barra {barra['w']}×{barra['h']}, {len(poros)} poros, {len(poligonos)} polígonos, {len(anillos)} anillos")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
