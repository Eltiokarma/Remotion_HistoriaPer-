"""El amanecer en la misma ventana que Quiroz mira (s01, v23).

Gerson, 2026-12-15: «hay un cambio de la imagen que él ve por la ventana a la imagen que nosotros ponemos en la ventana… parece
que eres tú mismo viendo desde otra ventana… tiene que parecer real… lo importante es mantener ese pequeño contraste entre la luz
que sale al amanecer y la noche que cede. Es como si ganara la luz terreno frente a la corrupción».

El clip del amanecer (estudio-clip3) era otra ventana y otra ciudad. Aquí el amanecer se pinta sobre el último cuadro del
acercamiento (estudio-clip2), la vista que él mira, sin generar nada:
- máscara del cielo por columna: desde arriba hasta la primera ventana encendida o borde que sigue (los brillos sueltos son estrellas);
- la luz nace sobre el horizonte a la derecha y gana el cielo hacia la izquierda: un frente que crece con curva `solemne`
  (arranca y se asienta despacio); lo que alcanza pasa de la noche al degradado del alba y se lleva las estrellas;
- arriba a la izquierda queda noche: la noche cede, no desaparece;
- degradado del alba en luz lineal (teoria-del-color §1), del ocre de la paleta en el horizonte al lavanda y al azul de la noche;
- las ventanas encendidas se apagan un poco y la madera del marco y las cortinas toman un poco de la luz cálida que entra;
- la cámara sigue el empuje lento del acercamiento (escala 1 → `EMPUJE`), para que el cuadro no quede congelado.
Uso: python3 alba_ventana.py cuadro.png salida.mp4 [segundos]
"""
import math
import subprocess
import sys

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

FPS = 24
EMPUJE = 1.045
X0, X1 = 232, 1732          # el vidrio, entre el marco izquierdo y la cortina
SOL = (1700.0, 840.0)       # donde nace la luz: sobre el horizonte, a la derecha
LUZ_HASTA = 3.0             # segundos que tarda el frente en ganar el cielo (después se sostiene); llega antes de «Murió» (23,0 s)
# el degradado del alba por distancia al sol (0 = horizonte a la derecha), sRGB
PARADAS = [(0.00, (240, 178, 112)), (0.30, (214, 140, 108)), (0.62, (150, 112, 128)), (0.95, (78, 82, 118)), (1.35, (34, 46, 72))]


def lin(a):
    return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)


def cod(a):
    a = np.clip(a, 0, 1)
    return np.where(a <= 0.0031308, 12.92 * a, 1.055 * a ** (1 / 2.4) - 0.055)


def cielo(im):
    a = np.asarray(im, dtype=float)
    g = np.asarray(im.convert("L").filter(ImageFilter.MedianFilter(9)), dtype=float)
    m = nd.uniform_filter(g, 13)
    tex = np.sqrt(np.maximum(nd.uniform_filter(g * g, 13) - m * m, 0))
    gy = np.abs(nd.sobel(nd.gaussian_filter(g, 1.5), 0))
    amarillo = nd.binary_dilation((a[..., 0] - a[..., 2] > 45) & (a[..., 0] > 90), iterations=2)
    borde = amarillo | (((tex > 6) | (gy > 18)) & ~nd.binary_dilation(g > 150, iterations=6))
    H, W = g.shape
    sky_y = np.zeros(W, int)
    for x in range(X0, X1):
        col, run, y0, y = borde[:, x], 0, H, 60
        while y < H:
            run = run + 1 if col[y] else 0
            if run >= 6:
                if not amarillo[y - 6:y + 120, x].any() and col[y + 4:y + 60].mean() < 0.35:
                    run, y = 0, y + 4
                    continue
                y0 = y - 2
                break
            y += 1
        sky_y[x] = y0
    sky_y = nd.minimum_filter1d(sky_y, 9)   # sin hilos de cielo entre las ventanas de un edificio
    mask = np.zeros((H, W))
    for x in range(W):
        mask[:sky_y[x], x] = 1
    # el borde real: la columna se detiene unos px antes del edificio y deja un halo de noche; cerca del cielo, lo que tiene
    # el color del cielo de esa altura también es cielo (mate suave por distancia de color)
    sin_estrellas = nd.median_filter(a, size=(7, 7, 1))
    filas = np.array([sin_estrellas[y][mask[y] > 0].mean(0) if (mask[y] > 0).sum() > 50 else np.zeros(3) for y in range(H)])
    ultima = max(y for y in range(H) if (mask[y] > 0).sum() > 50)
    filas[ultima + 1:] = filas[ultima]
    ref = nd.uniform_filter1d(filas, 25, axis=0)[:, None, :]
    dist = np.sqrt(((a - ref) ** 2).sum(-1))
    cerca = nd.distance_transform_edt(mask < 0.5) < 10
    alfa = np.clip(1 - (dist - 6) / 8, 0, 1) * cerca
    alfa[:, :X0] = 0
    alfa[:, X1:] = 0
    mask = np.maximum(mask, alfa)
    ventanas = (a[..., 0] - a[..., 2] > 45) & (a[..., 0] > 90) & (mask < 0.5)
    return nd.gaussian_filter(mask, 1.0), nd.gaussian_filter(ventanas.astype(float), 1.2)


def degradado(d):
    out = np.zeros(d.shape + (3,))
    ps = [(p, lin(np.array(c) / 255)) for p, c in PARADAS]
    for (p0, c0), (p1, c1) in zip(ps, ps[1:]):
        t = np.clip((d - p0) / (p1 - p0), 0, 1)[..., None]
        sel = ((d >= p0) & (d < p1))[..., None]
        out = np.where(sel, c0 * (1 - t) + c1 * t, out)
    return np.where((d >= ps[-1][0])[..., None], ps[-1][1], out)


def solemne(t):
    t = min(max(t, 0), 1)
    return t * t * t * (t * (6 * t - 15) + 10)


def main():
    src, sal = sys.argv[1], sys.argv[2]
    dura = float(sys.argv[3]) if len(sys.argv) > 3 else 6.2
    im = Image.open(src).convert("RGB")
    W, H = im.size
    noche = lin(np.asarray(im, dtype=float) / 255)
    m_cielo, m_vent = cielo(im)
    yy, xx = np.mgrid[0:H, 0:W]
    d = np.hypot((xx - SOL[0]) / 1500, (yy - SOL[1]) / 900)          # más ancho que alto, como el resplandor
    alba = degradado(d)
    # el grano del papel y la textura del cielo pintado pasan al alba (sin las estrellas)
    lum = nd.median_filter(noche.mean(-1), 5)                       # sin estrellas
    detalle = lum / np.maximum(nd.gaussian_filter(lum, 2.5), 1e-4)     # grano fino del papel, no manchas
    alba = alba * np.clip(detalle, 0.9, 1.1)[..., None]
    madera = (1 - m_cielo) * ((xx < X0 + 10) | (xx > X1 - 10) | (yy > 860))   # marco y cortinas
    calido = np.array([1.10, 1.03, 0.94])
    n = round(dura * FPS)
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-qp", "0", "-preset", "ultrafast", "-pix_fmt", "yuv444p", sal], stdin=subprocess.PIPE)
    for k in range(n):
        t = k / FPS
        g = solemne(t / LUZ_HASTA)
        frente = 0.10 + 1.15 * g                                        # radio del frente de luz
        w = np.clip((frente - d) / 0.45, 0, 1)
        w = (w * w * (3 - 2 * w)) * m_cielo                             # solo en el cielo, con borde suave
        f = noche * (1 - w[..., None]) + alba * w[..., None]
        f = f * (1 - 0.35 * g * m_vent[..., None])                      # las ventanas encendidas ceden un poco
        f = f * (1 + (calido - 1) * (0.9 * g * madera)[..., None])      # la luz que entra toca la madera
        fr = Image.fromarray((cod(f) * 255 + 0.5).astype(np.uint8))
        e = 1 + (EMPUJE - 1) * (t / dura)
        if e > 1.0005:
            w2, h2 = round(W * e), round(H * e)
            fr = fr.resize((w2, h2), Image.LANCZOS).crop(((w2 - W) // 2, (h2 - H) // 2, (w2 - W) // 2 + W, (h2 - H) // 2 + H))
        p.stdin.write(fr.tobytes())
    p.stdin.close()
    p.wait()
    print(f"{sal}: {n} cuadros, {dura:.2f} s; el frente gana el cielo en {LUZ_HASTA} s")


if __name__ == "__main__":
    main()
