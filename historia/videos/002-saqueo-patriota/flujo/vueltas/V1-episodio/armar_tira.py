"""Arma la tira de la V1 (Ep. 2): tira_v1.jpg y una por acto (tira_v1_acto1.jpg … acto5).

    python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/armar_tira.py        (desde historia/)

Lee, en esta carpeta:
- tiempos_v1.json (lo escribe tiempos_v1.py): orden de filas, acto y segundo estimado sobre la v8.
- cuadros/<fila>.png: el cuadro del motor, en grises a 360 px (lo deja cuadros_v1.sh).
- bocetos/<fila>.png o .svg (silla de Imagen): si existe, REEMPLAZA al cuadro y lleva la marca «BOCETO».
- tablero_imagen.json (silla de Imagen), si existe: las filas que marca como «hace falta boceto» y todavía no tienen archivo en
  bocetos/ salen como hueco gris claro con «BOCETO PENDIENTE» (el cuadro del motor queda chico en una esquina, para no perderlo).
  Se busca un campo booleano `boceto` / `necesita_boceto` o un texto `boceto` no vacío en cada fila.

Se puede correr las veces que haga falta: no toca nada fuera de esta carpeta.
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

AQUI = Path(__file__).resolve().parent
FUENTES = AQUI.parents[4] / "public/compartido/fuentes"
ANCHO = 360
ALTO = 203  # 360 × 1080/1920, redondeado
PIE = 40
MARGEN = 12
COLUMNAS_TOTAL = 8
COLUMNAS_ACTO = 5
FONDO = 245
HUECO = 222
ACTOS = {1: "ACTO 1 · s00–s01", 2: "ACTO 2 · s02–s03", 3: "ACTO 3 · s04–s05", 4: "ACTO 4 · s06–s07", 5: "ACTO 5 · s08–s09"}


def fuente(nombre, t):
    try:
        return ImageFont.truetype(str(FUENTES / nombre), t)
    except OSError:
        return ImageFont.load_default()


F_ID = fuente("IBMPlexMono-SemiBold.ttf", 15)
F_T = fuente("IBMPlexMono-Regular.ttf", 13)
F_MARCA = fuente("IBMPlexMono-SemiBold.ttf", 16)
F_TIT = fuente("IBMPlexMono-SemiBold.ttf", 22)


def mmss(s):
    return f"{int(s // 60)}:{s % 60:04.1f}".replace(".", ",")


def a_gris(im):
    im = ImageOps.grayscale(im.convert("RGB"))
    if im.width != ANCHO:
        im = im.resize((ANCHO, round(im.height * ANCHO / im.width)), Image.LANCZOS)
    lienzo = Image.new("L", (ANCHO, ALTO), HUECO)
    lienzo.paste(im.crop((0, 0, ANCHO, min(ALTO, im.height))), (0, max(0, (ALTO - im.height) // 2)))
    return lienzo


def svg_a_png(svg):
    tmp = Path(tempfile.mkdtemp()) / "b.png"
    for cmd in (["rsvg-convert", "-w", str(ANCHO), "-o", str(tmp), str(svg)],
                ["convert", "-background", "white", "-density", "150", str(svg), "-resize", f"{ANCHO}x", str(tmp)]):
        if shutil.which(cmd[0]):
            r = subprocess.run(cmd, capture_output=True)
            if r.returncode == 0 and tmp.exists():
                return Image.open(tmp)
    raise RuntimeError(f"no pude pasar {svg.name} a PNG (falta rsvg-convert o el delegado SVG de ImageMagick)")


def boceto_de(fid):
    for ext in (".png", ".svg"):
        p = AQUI / "bocetos" / f"{fid}{ext}"
        if p.exists():
            return a_gris(svg_a_png(p) if ext == ".svg" else Image.open(p))
    return None


def pendientes_de_imagen():
    p = AQUI / "tablero_imagen.json"
    if not p.exists():
        return set()
    d = json.loads(p.read_text(encoding="utf-8"))
    filas = d.get("filas", d) if isinstance(d, dict) else d
    out = set()
    for f in filas if isinstance(filas, list) else []:
        if not isinstance(f, dict) or "id" not in f:
            continue
        for k, v in f.items():
            if re.search(r"boceto", k, re.I) and (v is True or (isinstance(v, str) and v.strip() and v.strip().lower() not in ("no", "false", "—", "-"))):
                out.add(f["id"])
    return out


def celda(fila, pendientes, avisos):
    fid = fila["id"]
    est = fila["estimado_v8"]
    c = Image.new("L", (ANCHO, ALTO + PIE), FONDO)
    d = ImageDraw.Draw(c)
    b = boceto_de(fid)
    cuadro_p = AQUI / "cuadros" / f"{fid}.png"
    cuadro = a_gris(Image.open(cuadro_p)) if cuadro_p.exists() else None
    if b is not None:
        c.paste(b, (0, 0))
        d.rectangle((0, 0, 92, 24), fill=255)
        d.text((6, 3), "BOCETO", font=F_MARCA, fill=0)
        d.rectangle((0, 0, ANCHO - 1, ALTO - 1), outline=0, width=2)
    elif fid in pendientes:
        d.rectangle((0, 0, ANCHO - 1, ALTO - 1), fill=HUECO)
        if cuadro is not None:
            c.paste(cuadro.resize((120, 68), Image.LANCZOS), (ANCHO - 126, ALTO - 74))
        d.text((12, ALTO // 2 - 10), "BOCETO PENDIENTE", font=F_MARCA, fill=90)
    elif cuadro is not None:
        c.paste(cuadro, (0, 0))
    else:
        d.rectangle((0, 0, ANCHO - 1, ALTO - 1), fill=HUECO)
        d.text((12, ALTO // 2 - 10), "SIN CUADRO", font=F_MARCA, fill=90)
        avisos.append(f"{fid}: sin cuadro ni boceto")
    d.text((4, ALTO + 3), fid, font=F_ID, fill=0)
    d.text((4, ALTO + 21), f"est. {mmss(est['inicio_s'])}–{mmss(est['fin_s'])}", font=F_T, fill=40)
    return c, b is not None


def hoja(filas, columnas, titulo, pendientes, avisos):
    filas_n = (len(filas) + columnas - 1) // columnas
    W = MARGEN + columnas * (ANCHO + MARGEN)
    H = 44 + filas_n * (ALTO + PIE + MARGEN) + MARGEN
    im = Image.new("L", (W, H), FONDO)
    ImageDraw.Draw(im).text((MARGEN, 10), titulo, font=F_TIT, fill=0)
    bocetos = 0
    for i, f in enumerate(filas):
        c, es_b = celda(f, pendientes, avisos)
        bocetos += es_b
        im.paste(c, (MARGEN + (i % columnas) * (ANCHO + MARGEN), 44 + (i // columnas) * (ALTO + PIE + MARGEN)))
    return im, bocetos


def main():
    d = json.loads((AQUI / "tiempos_v1.json").read_text(encoding="utf-8"))
    filas = d["filas"]
    pendientes = pendientes_de_imagen()
    avisos = []
    tit = "EP. 2 · SAQUEO PATRIOTA · V1 · TIRA EN GRISES · bajo cada cuadro: fila y segundos estimados sobre la v8 (140 p/min + pausas)"
    im, nb = hoja(filas, COLUMNAS_TOTAL, tit, pendientes, avisos)
    im.save(AQUI / "tira_v1.jpg", quality=88)
    for a, nombre in ACTOS.items():
        fa = [f for f in filas if f["acto"] == a]
        ima, _ = hoja(fa, COLUMNAS_ACTO, f"EP. 2 · V1 · {nombre} · {len(fa)} filas", pendientes, [])
        ima.save(AQUI / f"tira_v1_acto{a}.jpg", quality=88)
    print(f"tira_v1.jpg {im.size}; bocetos integrados: {nb}; pendientes según tablero_imagen.json: {len(pendientes)}")
    for x in sorted(set(avisos)):
        print(" ", x)


if __name__ == "__main__":
    sys.exit(main())
