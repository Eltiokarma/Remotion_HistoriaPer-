"""El puente París → Nueva York de s06, v13 (Gerson, 2026-12-12: «Sí, tápalas a mano», sin gastar créditos).

El puente de cielo (v9) entraba y salía con fundidos de 200 px: la calle de París se deshacía en el cielo y Nueva York
aparecía borrosa, con otro color de cielo. Se tapan las dos juntas con lo que ya está dibujado, sin generar nada:
- París: el puente ya no tapa nada que no sea cielo (el fundido queda solo cielo con cielo). La ciudad de París llega
  nítida hasta su borde, donde el último edificio de la calle sube un piso (v13/paris-1980.png, la columna estirada) y
  termina en una esquina contra el cielo del puente. Para que no haya dos Sacré-Cœur, el del puente se borra con su propio
  cielo (las filas de arriba de las mismas columnas).
- Nueva York: el árbol de otoño de su borde pasa al frente (v13/arbol-ny-primer-plano.png: hojas recortadas por color,
  tronco por forma, prolongado hasta abajo y con su trazo de tinta a la izquierda, y hojas clonadas del mismo árbol para que
  la copa no termine recta). El puente termina detrás del tronco; el avión sigue de largo detrás de las hojas, y el cielo
  del puente se acerca al de Nueva York en sus últimos 500 px.
Uso: python3 videos/001-el-hombre/diseno/paris_ny_v13.py
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

PUB = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/higgsfield"
BX0 = 1660                                 # el borde izquierdo del puente en el mundo (2960 − 1300)
KP = 2688 / 2000                           # px de imagen por px de mundo en París y Nueva York (w 2000)
DY = (1520 / KP - 1080) / 2                # lo que París y Nueva York sobran arriba (mundo)
PARIS_FIN = 1960                           # mundo x del borde derecho de París
NY_INI = 3960                              # mundo x del borde izquierdo de Nueva York
CORTE = NY_INI + 20                        # donde termina el puente: dentro del tronco
TINTA = np.array([70, 48, 32], np.float32)
EDIF_X = 2606                              # la cara izquierda del último edificio de París (px de imagen)
SUBE = 120                                 # cuánto sube (px de imagen): su techo queda sobre la ciudad lejana
TRONCO, BASE, COPA, REGION = 64, 1260, 820, 900   # en ny-1980.png: ancho del tronco, vereda, techo de la ciudad, recorte


def paris():
    im = np.asarray(Image.open(PUB / "v9/paris-1980.png").convert("RGB")).astype(np.float32)
    h, w = im.shape[:2]
    out = im.copy()
    for x in range(EDIF_X, w):
        top = 885 - (x - EDIF_X) * 95 / (w - EDIF_X)          # la línea del techo (sube hacia el borde)
        src = np.arange(top, h)
        dst = np.linspace(top - SUBE, h - 1, len(src))
        ys = np.arange(int(np.ceil(top - SUBE)), h)
        sy = np.interp(ys, dst, src)
        y0 = np.floor(sy).astype(int); f = (sy - y0)[:, None]; y1 = np.minimum(y0 + 1, h - 1)
        out[ys, x] = im[y0, x] * (1 - f) + im[y1, x] * f
    Image.fromarray(out.round().astype(np.uint8)).save(PUB / "v13/paris-1980.png", optimize=True)
    return out


def cielo_paris(p):
    """Por columna de mundo 1660–1960: la primera fila (mundo) que no es cielo en París."""
    s = p.max(2) - p.min(2)
    suma = p.sum(2)
    nocielo = (suma < 520) | (s > 110)
    techo = {}
    for wx in range(BX0, PARIS_FIN):
        ix = int((wx + 40) * KP)
        if ix >= p.shape[1]:
            break
        col = nocielo[:, ix].astype(np.float32)
        seguido = np.convolve(col, np.ones(12), "valid") >= 12      # 12 filas seguidas que no son cielo: la ciudad
        filas = np.nonzero(seguido)[0]
        filas = filas[filas > 640]                              # las nubes bajas no cuentan
        techo[wx] = (filas[0] if len(filas) else p.shape[0]) / KP - DY
    return techo


def puente(techo):
    im = np.asarray(Image.open(PUB / "v9/puente-paris-ny-cielo.png").convert("RGBA")).astype(np.float32)
    h, w = im.shape[:2]
    rgb, a = im[..., :3], im[..., 3]
    # 1) el Sacré-Cœur del puente (x 395–530, y 780–868): se tapa con el cielo de las mismas columnas, 95 filas arriba
    y0, y1, x0, x1 = 780, 868, 395, 530
    parche = rgb[y0 - 95:y1 - 95, x0:x1].copy()
    m = np.ones((y1 - y0, x1 - x0), np.float32)
    m[:, :20] *= np.linspace(0, 1, 20)[None]; m[:, -20:] *= np.linspace(1, 0, 20)[None]
    m[-10:] *= np.linspace(1, 0, 10)[:, None]               # abajo, la loma queda
    rgb[y0:y1, x0:x1] = rgb[y0:y1, x0:x1] * (1 - m[..., None]) + parche * m[..., None]
    # 2) París: el puente solo tapa cielo; el fundido, de 0 a 1 en los 300 px de solape
    for wx, t in techo.items():
        bx = wx - BX0
        rampa = np.clip(bx / 300, 0, 1) ** 1.2
        yy = np.arange(h)
        a[:, bx] = 255 * rampa * np.clip((t - 8 - yy) / 8, 0, 1)
    # 3) Nueva York: el cielo se acerca al suyo en los últimos 500 px, y el puente termina dentro del tronco
    k = np.clip((np.arange(w) - (CORTE - BX0 - 500)) / 500, 0, 1)[None, :, None]
    rgb *= 1 + k * (np.array([1.125, 1.21, 1.05]) - 1)
    cx = CORTE - BX0
    avion = ((rgb.max(2) - rgb.min(2)) < 60) | (rgb.sum(2) < 400)
    avion[:140] = False; avion[330:] = False
    avion = np.asarray(Image.fromarray(avion.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(3))) > 0
    derecha = np.broadcast_to(np.arange(w)[None, :] >= cx, (h, w))
    a[derecha] = 0
    a[derecha & avion] = 255                                # el avión sigue de largo
    im[..., :3] = np.clip(rgb, 0, 255)
    im[..., 3] = a
    Image.fromarray(im.round().astype(np.uint8), "RGBA").save(PUB / "v13/puente-paris-ny-cielo.png", optimize=True)


def arbol():
    ny = np.asarray(Image.open(PUB / "v9/ny-1980.png").convert("RGB")).astype(np.float32)
    h = ny.shape[0]
    reg = ny[:, :REGION].copy()
    r, g, b = reg[..., 0], reg[..., 1], reg[..., 2]
    m = (((r - b) > 150) | ((r + g + b) < 470)).astype(np.float32)   # hojas y ramas (el cielo ~ 245, 195, 145)
    m[COPA:] = 0
    m[300:, :TRONCO] = 1                                     # el tronco, por forma
    corteza = reg[BASE - 260:BASE, :TRONCO]                  # bajo la vereda, el tronco sigue (primer plano)
    for i, y0 in enumerate(range(BASE, h, 260)):
        n = min(260, h - y0)
        reg[y0:y0 + n, :TRONCO] = (corteza[::-1] if i % 2 == 0 else corteza)[:n]
    m[BASE:, :TRONCO] = 1
    m[BASE:, TRONCO:] = 0
    m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3))).astype(np.float32) / 255
    # hojas clonadas a la izquierda (x −220…40), del mismo árbol 300 px más a la derecha, solo en la copa
    P = 220
    lienzo = np.zeros((h, REGION + P, 3), np.float32); alfa = np.zeros((h, REGION + P), np.float32)
    lienzo[:, P:] = reg; alfa[:, P:] = m
    src = reg[:COPA - 200, 300 - P:300 + 40]; sm = m[:COPA - 200, 300 - P:300 + 40].copy()
    peso = np.ones(P + 40); peso[P:] = np.linspace(1, 0, 40)
    sm *= peso[None]
    sm[:, P:] *= 1 - alfa[:COPA - 200, P:P + 40]             # sobre el tronco y las hojas reales, nada
    zona = lienzo[:COPA - 200, :P + 40]
    zona[:] = zona * (1 - sm[..., None]) + src * sm[..., None]
    alfa[:COPA - 200, :P + 40] = np.maximum(alfa[:COPA - 200, :P + 40], sm)
    # el trazo de tinta del lado izquierdo del tronco (el borde de la imagen lo cortaba)
    rng = np.random.default_rng(7)
    tiembla = np.convolve(rng.normal(0, 1, h + 80), np.ones(80) / 80, "same")[40:40 + h] * 4
    for y in range(560, h):
        c = int(P + 2 + tiembla[y])
        for d, al in ((-1, 0.45), (0, 0.85), (1, 0.85), (2, 0.4)):
            lienzo[y, c + d] = lienzo[y, c + d] * (1 - al) + TINTA * al
        lienzo[y, P - 6:c - 1] = 0; alfa[y, P - 6:c - 1] = 0
    out = np.zeros((h, REGION + P, 4), np.uint8)
    out[..., :3] = np.clip(lienzo, 0, 255).round()
    out[..., 3] = np.clip(alfa * 255, 0, 255).round()
    Image.fromarray(out, "RGBA").save(PUB / "v13/arbol-ny-primer-plano.png", optimize=True)
    print(f"árbol: {out.shape[1]} × {h} px; centro x {NY_INI + (REGION - P) / 2 / KP:.1f}, w {out.shape[1] / KP:.1f}")


if __name__ == "__main__":
    p = paris()
    puente(cielo_paris(p))
    arbol()
