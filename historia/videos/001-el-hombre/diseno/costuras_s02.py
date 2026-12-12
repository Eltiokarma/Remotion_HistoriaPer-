"""Costuras del paneo de s02 (Lima → avenida → Miraflores → Costa Verde → piscina → archivo).

Gerson, 2026-12-12: «las transiciones necesitan que mires la imagen, que la estudies para pegar todas las imágenes frame a
frame». Antes, cada puente se fundía con su vecino en una rampa lineal de ~960 px: en esa franja se veían las dos imágenes a
la vez (edificios fantasma). Aquí, para cada solape, se busca la costura vertical por donde las dos imágenes más se parecen y
menos detalle tienen (cielo, calzada, árboles), con programación dinámica, y se corta ahí con un borde suave corto.

Entrada: los PNG de v10 (R2). Salida: v11/<puente>.png con el alfa nuevo (el RGB no cambia, salvo el puente piscina →
archivo, que lleva horneada la rampa de luz entre el nivel 0,8 de la piscina y el 0,62 del archivo).
Uso:  python3 videos/001-el-hombre/diseno/costuras_s02.py [--hoja salida.png]
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

PUB = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/higgsfield"
FEATHER = 36      # px de mundo: el borde suave de la costura (≈ 1,2 cuadros a la velocidad punta del paneo)
MARGEN = 40       # la costura no toca los bordes del solape

# las capas como están en escenas.json (x del centro, ancho en px de mundo, orden de pintado)
LUGARES = [("v10/lima-1956.png", 960, 2040), ("capas/cielo-lima.png", 6960, 2700), ("capas/piscina-recinto.png", 6960, 2040),
           ("v10/archivo-lima.png", 10960, 2040)]
PUENTES = [("puente-lima-avenida", 2320), ("puente-miraflores", 3960), ("puente-costa-verde", 5600), ("puente-piscina-archivo", 8960)]
PW = 2600
# Costa Verde → piscina: la piscina tiene paralaje (z −0,35) y su tribuna llega hasta su borde izquierdo, así que en el paneo se
# corre por debajo del puente y ninguna costura la pega fija. La costura se queda pegada al borde del lugar (5960), donde el
# puente es cielo, mar y muro, y con un borde más ancho: la tribuna se desvanece en el cielo en vez de cortarse. En reposo, la
# piscina (6000–7920) queda entera, como estaba. Unirla de verdad pide prolongar la piscina a la izquierda (una generación).
BANDAS = {("puente-costa-verde", "der"): (5975, 6110, 110),
          # Lima → avenida: la cámara reposa en Lima (0–1920) mientras el puente aparece; la costura va al borde de la foto
          ("puente-lima-avenida", "izq"): (1880, 1972, 30)}


def carga(src):
    return Image.open(PUB / src).convert("RGBA")


def en_mundo(im, xc, w):
    h = w * im.height / im.width
    return xc - w / 2, 540 - h / 2, w, h


def compone(capas, x0, y0, W, H, k):
    """Compone capas [(im, xc, w)] sobre una grilla de W×H px que empieza en (x0, y0) de mundo, a k px por px de mundo."""
    lienzo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for im, xc, w in capas:
        lx, ly, lw, lh = en_mundo(im, xc, w)
        r = im.resize((max(1, round(lw * k)), max(1, round(lh * k))), Image.LANCZOS)
        lienzo.alpha_composite(r, (round((lx - x0) * k), round((ly - y0) * k)))
    return np.asarray(lienzo).astype(np.float32) / 255


def gradiente(rgb):
    g = rgb.mean(2)
    gx = np.abs(np.diff(g, axis=1, append=g[:, -1:]))
    gy = np.abs(np.diff(g, axis=0, append=g[-1:, :]))
    m = gx + gy
    return np.asarray(Image.fromarray((np.clip(m * 4, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(6))).astype(np.float32) / 255


def costura(coste, c0, c1, paso=2):
    """Camino vertical de coste mínimo entre las columnas c0 y c1 (programación dinámica, ±paso px por fila)."""
    H, W = coste.shape
    INF = 1e9
    acum = np.full((H, W), INF, np.float32)
    acum[0, c0:c1] = coste[0, c0:c1]
    de = np.zeros((H, W), np.int16)
    for y in range(1, H):
        prev = acum[y - 1]
        mejor = np.full(W, INF, np.float32); arg = np.zeros(W, np.int16)
        for d in range(-paso, paso + 1):
            p = np.roll(prev, d)
            if d > 0: p[:d] = INF
            if d < 0: p[d:] = INF
            m = p < mejor
            mejor[m] = p[m]; arg[m] = -d
        acum[y, c0:c1] = coste[y, c0:c1] + mejor[c0:c1]
        de[y] = arg
    x = np.zeros(H, np.int32)
    x[-1] = c0 + int(np.argmin(acum[-1, c0:c1]))
    for y in range(H - 1, 0, -1):
        x[y - 1] = x[y] + de[y, x[y]]
    # sin dientes: media móvil del camino (la costura ya pasa por zonas quietas)
    ker = np.ones(15) / 15
    return np.convolve(np.pad(x.astype(float), 7, mode="edge"), ker, mode="valid")


def main():
    hoja = sys.argv[sys.argv.index("--hoja") + 1] if "--hoja" in sys.argv else None
    lug = [(carga(s), x, w) for s, x, w in LUGARES]
    lima, cielo, piscina, archivo = lug
    pts = [carga(f"v10/{n}.png") for n, _ in PUENTES]
    (PUB / "v11").mkdir(exist_ok=True)
    informe = []
    debajo_de = {0: [lima], 1: [lima, (pts[0], 2320, PW)], 2: [lima, (pts[0], 2320, PW), (pts[1], 3960, PW)], 3: [cielo, piscina, archivo]}
    vecino_der = {2: [cielo, piscina], 3: [archivo]}  # el puente que se funde también por su derecha, y con qué
    for i, ((nombre, xc), im) in enumerate(zip(PUENTES, pts)):
        ux, uy, uw, uh = en_mundo(im, xc, PW)
        k = im.width / uw                                       # px de la imagen por px de mundo
        a0 = np.asarray(im).astype(np.float32)[:, :, 3] / 255
        U = np.asarray(im).astype(np.float32)[:, :, :3] / 255
        if nombre == "puente-piscina-archivo":
            # la luz va del 0,8 de la piscina al 0,62 del archivo dentro del puente (el filtro `apaga` del puente queda en 0,8)
            r = np.clip((np.arange(im.width) / k + ux - 7980) / (9940 - 7980), 0, 1)[None, :, None]
            br = (0.45 + 0.55 * 0.62) / (0.45 + 0.55 * 0.8)
            gris = U.mean(2, keepdims=True)
            U = U * (1 - r) + r * (gris * 0.15 + U * 0.85) * br
        nuevo = np.ones_like(a0)
        lados = [("izq", debajo_de[i])] + ([("der", vecino_der[i])] if i in vecino_der else [])
        for lado, abajo in lados:
            L = compone(abajo, ux, uy, im.width, im.height, k)
            # el solape: donde el puente se fundía (alfa < 1) y hay algo debajo
            cols = np.where(a0.mean(0) < 0.995)[0]
            mitad = im.width // 2
            cols = cols[cols < mitad] if lado == "izq" else cols[cols >= mitad]
            hay = np.where(L[:, :, 3].mean(0) > 0.9)[0]
            c0, c1 = max(cols.min(), hay.min()) if lado == "izq" else cols.min(), min(cols.max(), hay.max())
            if lado == "izq":
                c0 = max(cols.min(), hay.min())
            m = round(MARGEN * k)
            c0, c1 = c0 + m, c1 - m
            ancho = FEATHER
            if (nombre, lado) in BANDAS:
                b0, b1, ancho = BANDAS[(nombre, lado)]
                c0, c1 = round((b0 - ux) * k), round((b1 - ux) * k)
            dif = np.abs(L[:, :, :3] - U).mean(2)
            coste = 2.0 * dif + gradiente(U) + gradiente(L[:, :, :3])
            # por fuera del alto del cuadro (y < 0 o > 1080 de mundo) no importa
            fila_y = (np.arange(im.height) / k + uy)
            coste[(fila_y < 0) | (fila_y > 1080)] *= 0.05
            sx = costura(coste, c0, c1)
            f = ancho * k
            xs = np.arange(im.width)[None, :]
            if lado == "izq":
                al = np.clip((xs - sx[:, None]) / f + 0.5, 0, 1)
            else:
                al = np.clip((sx[:, None] - xs) / f + 0.5, 0, 1)
            al = al * al * (3 - 2 * al)
            nuevo = np.minimum(nuevo, al)
            vis = (fila_y >= 0) & (fila_y <= 1080)
            informe.append(f"{nombre} {lado}: solape mundo {ux + c0 / k:.0f}–{ux + c1 / k:.0f}, costura x {ux + sx[vis].min() / k:.0f}–{ux + sx[vis].max() / k:.0f}, "
                           f"diferencia media en la costura {dif[np.arange(im.height), sx.astype(int).clip(0, im.width - 1)][vis].mean():.3f} "
                           f"(en el solape entero {dif[vis][:, c0:c1].mean():.3f})")
        out = np.dstack([np.clip(U, 0, 1), nuevo])
        Image.fromarray((out * 255 + 0.5).astype(np.uint8), "RGBA").save(PUB / "v11" / f"{nombre}.png", optimize=True)
    print("\n".join(informe))
    if hoja:
        capas = [(lima[0], 960, 2040), (cielo[0], 6960, 2700), (piscina[0], 6960, 2040), (archivo[0], 10960, 2040)]
        capas += [(carga(f"v11/{n}.png"), x, PW) for n, x in PUENTES]
        k = 0.3
        T = compone(capas, -100, 0, round(12200 * k), round(1080 * k), k)
        Image.fromarray((T[:, :, :3] * 255).astype(np.uint8)).save(hoja)


if __name__ == "__main__":
    main()
