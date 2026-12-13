"""Carrusel vertical de s03 con fotos reales (Gerson, 2026-12-13).

«Del minuto 1:28 al 1:57… todas las imágenes parecen imágenes genéricas hechas con inteligencia artificial. Hay que quitarlas
todas… Usar imágenes que existan… Para unir las imágenes usa el mismo método que usaste para unir las demás transiciones.»

Las cinco fotos de la época (fuentes.md, s03), de abajo arriba en el orden en que las nombra la voz: la junta militar en la Plaza
de Armas («en pleno gobierno militar»), el chorro de agua contra un manifestante («y en contra de él»), Velasco leyendo la ley de
Reforma Agraria («el régimen de Velasco»), la asamblea de la cooperativa La Huaca («reforma agraria») y la toma de La Brea y
Pariñas («empresas extranjeras nacionalizadas»). Cada una se recorta a su foto (sin el borde del escaneo), se pasa al sepia del
canal (la tinta y el papel de la paleta) y se lleva a 1920 px de ancho. Cada foto pisa a la de abajo PISA px de mundo y su borde
de abajo corta por una costura que sigue la imagen (la misma programación dinámica de costuras_s02.py y costuras_s03.py).

Entrada: imagenes/fotos/originales/*.jpg (R2). Salida: imagenes/fotos/s03-*.png y fotos_s03.json (alto de cada foto en el mundo).
Uso:  python3 videos/001-el-hombre/diseno/fotos_s03.py [--hoja salida.png] [--originales  (v15: las fotos en sepia)]
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

sys.path.insert(0, str(Path(__file__).parent))
from costuras_s02 import gradiente, costura  # noqa: E402

FOTOS = Path(__file__).resolve().parents[3] / "public/videos/001-el-hombre/imagenes/fotos"
# (archivo de salida, original, recorte (izq, arriba, der, abajo) en px del original o None)
# v16 (Gerson, 2026-12-13: «Quiero rehacer esas imágenes con nuestro estilo de IA, recolorear»): se parte de las versiones
# redibujadas con fal nano-banana/edit (redibujadas/*.png, cada una desde su foto de originales/, con la misma composición).
# Ya vienen en los colores del canal: no se pasan a sepia. Solo se recorta el marco de papel liso que la IA dejó en dos.
RECORTE_RED = {"caretas-golpe.png": (60, 40, 1190, 818), "reforma-la-huaca.png": (20, 6, 1140, 840)}
REDIBUJADAS = "--originales" not in sys.argv
# v17 (Gerson, 2026-12-13): abajo la Católica hasta el segundo 5 («ingresa a la Universidad Católica»), y la junta pasa al final
# del viaje, con el rojo-blanco-rojo detrás (junta_bandera.py): «en todo ese traveling esa es la imagen más fuerte».
LISTA = [("s03-pucp-plaza-francia", "pucp-plaza-francia-1954.jpg", None, "pucp-plaza-francia.png"),
         ("s03-en-contra", "caretas-golpe.jpg", (0, 0, 1057, 742), "caretas-golpe.png"),         # sin el borde blanco del escaneo, abajo
         ("s03-velasco-1969", "velasco-reforma-1969.jpg", (0, 40, 1920, 1249), "velasco-1969.png"),  # sin la franja negra de arriba
         ("s03-reforma-la-huaca", "reforma-la-huaca.jpg", (60, 110, 1700, 1330), "reforma-la-huaca.png"),  # dentro del papel de la copia
         ("s03-brea-parinas-1968", "brea-parinas-1968.jpg", None, "brea-parinas-1968.png"),
         ("s03-junta-1968", "junta-1968.jpg", None, "junta-1968-bandera.png")]
ANCHO = 1920
PISA = 150          # px de mundo que cada foto pisa a la de abajo
FEATHER = 24
MARGEN = 12
TINTA, PAPEL = np.array([0x1f, 0x1a, 0x14]) / 255, np.array([0xe8, 0xdc, 0xc0]) / 255


def sepia(im):
    """Luminancia → de la tinta al papel, con el contraste estirado (1–99 %) para que las cinco fotos queden parejas."""
    g = np.asarray(ImageOps.grayscale(im)).astype(np.float32) / 255
    lo, hi = np.percentile(g, 1), np.percentile(g, 99)
    g = np.clip((g - lo) / max(1e-3, hi - lo), 0, 1) ** 1.1
    rgb = TINTA[None, None, :] + (PAPEL - TINTA)[None, None, :] * g[:, :, None]
    return Image.fromarray((rgb * 255 + 0.5).astype(np.uint8), "RGB")


def main():
    hoja = sys.argv[sys.argv.index("--hoja") + 1] if "--hoja" in sys.argv else None
    ims = []
    for nombre, src, caja, red in LISTA:
        if REDIBUJADAS:
            im = Image.open(FOTOS / "redibujadas" / red).convert("RGB")
            if red in RECORTE_RED:
                im = im.crop(RECORTE_RED[red])
            im = im.resize((ANCHO, round(ANCHO * im.height / im.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.0, 30, 2))
            ims.append(im.convert("RGBA"))
            continue
        im = Image.open(FOTOS / "originales" / src).convert("RGB")
        if caja:
            im = im.crop(caja)
        im = sepia(im).resize((ANCHO, round(ANCHO * im.height / im.width)), Image.LANCZOS)
        if im.width < 1500:
            im = im.filter(ImageFilter.UnsharpMask(1.2, 40, 2))
        ims.append(im.convert("RGBA"))
    altos = [im.height for im in ims]
    # y del borde de arriba de cada foto en el mundo (la de abajo termina en 1080)
    tops, borde = [], 1080
    for k, h in enumerate(altos):
        borde += PISA if k else 0
        tops.append(borde - h)
        borde -= h
    nuevos = [ims[0]]
    for i in range(1, len(ims)):
        U = np.asarray(ims[i]).astype(np.float32) / 255
        lienzo = Image.new("RGBA", ims[i].size, (0, 0, 0, 0))
        lienzo.alpha_composite(nuevos[i - 1], (0, tops[i - 1] - tops[i]))
        L = np.asarray(lienzo).astype(np.float32) / 255
        h = ims[i].height
        f0, f1 = h - PISA + MARGEN, h - MARGEN
        if i == len(ims) - 1:
            # v18: la última foto (la junta) es donde la cámara se queda ~10 s, y con el encuadre a 1,08 ve hasta 48 px antes de su
            # borde de abajo: la costura se limita a esa franja para que no asome La Brea en el plano final
            f0 = h - 45
        dif = np.abs(L[:, :, :3] - U[:, :, :3]).mean(2)
        coste = 2.0 * dif + gradiente(U[:, :, :3]) + gradiente(L[:, :, :3])
        sy = costura(coste.T.copy(), f0, f1, paso=2)
        ys = np.arange(h)[:, None]
        al = np.clip((sy[None, :] - ys) / FEATHER + 0.5, 0, 1)
        al = al * al * (3 - 2 * al)
        a = np.ones(h, np.float32)[:, None] * np.ones(ANCHO, np.float32)[None, :]
        banda = slice(h - PISA - FEATHER, h)
        a[banda] = al[banda]
        o = Image.fromarray((np.dstack([U[:, :, :3], a]) * 255 + 0.5).astype(np.uint8), "RGBA")
        nuevos.append(o)
        print(f"{LISTA[i][0]} sobre {LISTA[i - 1][0]}: costura a {h - sy.max():.0f}–{h - sy.min():.0f} px del borde")
    for (nombre, *_), o in zip(LISTA, nuevos):
        o.save(FOTOS / f"{nombre}.png", optimize=True)
    (Path(__file__).parent / "fotos_s03.json").write_text(json.dumps({"pisa": PISA, "fotos": [
        {"src": f"imagenes/fotos/{n}.png", "alto": h, "centro_y": t + h / 2} for (n, *_), h, t in zip(LISTA, altos, tops)]}, indent=1) + "\n")
    if hoja:
        top = tops[-1]
        can = Image.new("RGBA", (ANCHO, 1080 - top), (255, 0, 255, 255))
        for o, t in zip(nuevos, tops):
            can.alpha_composite(o, (0, t - top))
        can.convert("RGB").resize((480, round((1080 - top) / 4))).save(hoja)


if __name__ == "__main__":
    main()
