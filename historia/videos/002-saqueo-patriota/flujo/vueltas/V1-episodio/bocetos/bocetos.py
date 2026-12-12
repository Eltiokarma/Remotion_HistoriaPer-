# Bocetos en grises de la V1 (Imagen, Ep. 2). Lienzo 1920×1080 dibujado a 360 px de ancho.
# Regla fija: la pieza existente (de historia/public, la copia local de R2) recortada y en grises + formas + rótulo.
# Nada se genera con servicios; todo es SVG con las piezas incrustadas como data URI.
import base64, io, os, sys
from PIL import Image, ImageOps

PUB = "/home/user/Remotion_HistoriaPer-/historia/public/"
OUT = sys.argv[1]
W, H = 1920, 1080
FONDO, PAPEL, TINTA, MEDIO, FILETE = "#262626", "#dcdcdc", "#141414", "#7a7a7a", "#9a9a9a"
FUENTE = "DejaVu Sans Condensed, DejaVu Sans, sans-serif"

def gris(rel, maxw=640, crop=None):
    im = Image.open(PUB + rel)
    if crop:
        w, h = im.size
        im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
    alpha = im.getchannel("A") if im.mode == "RGBA" else None
    g = ImageOps.grayscale(im.convert("RGB"))
    if alpha is not None:
        g = Image.merge("LA", (g, alpha))
    g.thumbnail((maxw, maxw * 4))
    buf = io.BytesIO()
    if alpha is None:
        g.save(buf, "JPEG", quality=72); mime = "jpeg"
    else:
        g.save(buf, "PNG", optimize=True); mime = "png"
    return f"data:image/{mime};base64," + base64.b64encode(buf.getvalue()).decode(), g.size

def img(rel, x, y, w, maxw=640, crop=None, op=1.0, extra=""):
    uri, (iw, ih) = gris(rel, maxw, crop)
    h = w * ih / iw
    return f'<image href="{uri}" x="{x - w/2:.1f}" y="{y - h/2:.1f}" width="{w:.1f}" height="{h:.1f}" opacity="{op}" {extra}/>', h

def fondo_img(rel, maxw=960, crop=None, nivel=0.55):
    s, _ = img(rel, W / 2, H / 2, W, maxw, crop)
    return s + f'<rect width="{W}" height="{H}" fill="#000" opacity="{1 - nivel}"/>'

def txt(t, x, y, size=56, color=PAPEL, anchor="middle", weight="bold", extra=""):
    return f'<text x="{x}" y="{y}" font-family="{FUENTE}" font-size="{size}" font-weight="{weight}" fill="{color}" text-anchor="{anchor}" {extra}>{t}</text>'

def tira(t, x, y, w, size=50, sub=None):
    """Rótulo en papel con su filete (el rojo de la serie va en el filete; aquí, gris medio)."""
    w = max(w, len(t) * size * 0.66 + 70, (len(sub) * size * 0.62 * 0.62 + 70) if sub else 0)
    h = size * 1.6 + (size * 0.9 if sub else 0)
    s = f'<rect x="{x - w/2}" y="{y - h/2}" width="{w}" height="{h}" fill="{PAPEL}"/>'
    s += f'<rect x="{x - w/2}" y="{y - h/2}" width="14" height="{h}" fill="{FILETE}"/>'
    s += txt(t, x + 7, y - h / 2 + size * 1.15, size, TINTA)
    if sub:
        s += txt(sub, x + 7, y - h / 2 + size * 2.05, int(size * 0.62), "#444", weight="normal")
    return s

def placa(t, x, y, size=40):
    """Placa bajo un retrato: lo que la imagen es (RETRATO PÓSTUMO, RETRATO DE 1851)."""
    w = len(t) * size * 0.68 + 50
    return (f'<rect x="{x - w/2}" y="{y - size}" width="{w}" height="{size * 1.45}" fill="{TINTA}" stroke="{PAPEL}" stroke-width="3"/>'
            + txt(t, x, y + size * 0.12, size, PAPEL))

def sello(t, x, y, size=46, rot=-8):
    w = len(t) * size * 0.7 + 60
    return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x - w/2}" y="{y - size}" width="{w}" height="{size * 1.7}" fill="none" stroke="{PAPEL}" stroke-width="7"/>'
            + txt(t, x, y + size * 0.3, size, PAPEL) + "</g>")

def flecha(x0, y0, x1, y1, color=PAPEL, ancho=8, curva=0):
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2 - curva
    return (f'<path d="M{x0} {y0} Q{mx} {my} {x1} {y1}" fill="none" stroke="{color}" stroke-width="{ancho}" stroke-linecap="round" marker-end="url(#punta)"/>')

def silueta(x, y, d, nombre=None):
    """Silueta de persona sin cara (regla de la V0 para Osma): medallón con busto en sombra, contorno propio y genérico."""
    r = d / 2
    k = d / 400
    busto = (f"M{x - 150*k} {y + 200*k} C{x - 150*k} {y + 95*k} {x - 95*k} {y + 55*k} {x - 40*k} {y + 45*k} "
             f"C{x - 62*k} {y + 15*k} {x - 70*k} {y - 30*k} {x - 66*k} {y - 62*k} "
             f"C{x - 60*k} {y - 120*k} {x - 22*k} {y - 140*k} {x + 8*k} {y - 140*k} "
             f"C{x + 52*k} {y - 140*k} {x + 74*k} {y - 105*k} {x + 70*k} {y - 58*k} "
             f"C{x + 67*k} {y - 18*k} {x + 55*k} {y + 18*k} {x + 38*k} {y + 45*k} "
             f"C{x + 95*k} {y + 55*k} {x + 150*k} {y + 95*k} {x + 150*k} {y + 200*k} Z")
    s = (f'<clipPath id="cl{int(x)}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath>'
         f'<circle cx="{x}" cy="{y}" r="{r}" fill="#cfcfcf" stroke="{PAPEL}" stroke-width="6"/>'
         f'<path d="{busto}" fill="#3a3a3a" clip-path="url(#cl{int(x)})"/>')
    if nombre:
        s += txt(nombre, x, y + r + 62, 48)
    return s

def medallon(rel, x, y, d, pie=None, placa_t=None, maxw=520):
    s, h = img(rel, x, y, d, maxw)
    if pie:
        s += txt(pie, x, y + d / 2 + 60, 48)
    if placa_t:
        s += placa(placa_t, x, y + d / 2 + (122 if pie else 50), 36)
    return s

def etiqueta(fila):
    return txt(f"BOCETO V1 · {fila}", W - 40, 60, 30, MEDIO, anchor="end", weight="normal")

def doc(fila, cuerpo, fondo=FONDO):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="360" height="203" role="img">'
            f'<title>Boceto {fila}</title><defs><marker id="punta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">'
            f'<path d="M0 0 L10 5 L0 10 z" fill="{PAPEL}"/></marker></defs>'
            f'<rect width="{W}" height="{H}" fill="{fondo}"/>{cuerpo}{etiqueta(fila)}</svg>')

R3 = "videos/003-la-deuda-defraudada/imagenes/retratos/"
E2 = "videos/002-saqueo-patriota/imagenes/higgsfield/"
EXP = "compartido/imagenes/expediente/recortes/"
B = {}

# s01.p1 · el préstamo de 1822 se recuerda arriba (carril de Londres) mientras la cámara vuelve a 1820
riel = (f'<line x1="80" y1="540" x2="1840" y2="540" stroke="{MEDIO}" stroke-width="6"/>'
        + "".join(f'<line x1="{x}" y1="520" x2="{x}" y2="560" stroke="{MEDIO}" stroke-width="5"/>' + txt(str(a), x, 610, 40, MEDIO, weight="normal")
                  for a, x in ((1820, 380), (1821, 760), (1822, 1140), (1823, 1520)))
        + txt("AFUERA · LONDRES", 100, 200, 40, MEDIO, anchor="start") + txt("ADENTRO · EL PERÚ", 100, 900, 40, MEDIO, anchor="start"))
s, _ = img(E2 + "fondos/casa-bancaria-noche.jpg", 1140, 270, 520, 520)
c, _ = img("videos/003-la-deuda-defraudada/imagenes/chatgpt/obj-22-contrato-emprestito.png", 1300, 260, 150, 300)
B["s01.p1"] = doc("s01.p1", riel + f'<rect x="870" y="140" width="540" height="320" fill="none" stroke="{PAPEL}" stroke-width="6"/>' + s + c
                  + tira("1822 · PROMETE 100 · RECIBE 75", 1140, 400, 600, 34)
                  + flecha(1140, 650, 420, 700, curva=-120) + txt("EMPIEZA DOS AÑOS ANTES", 780, 820, 52))

# s01.p2 · San Martín desembarca en 1820: transporte de tropas SIN ENSEÑA (no hay fuente de la bandera de la expedición)
cuerpo = fondo_img(E2 + "fondos/bahia-desierta-costa-sur.jpg", crop=(0.12, 0, 0.88, 1), nivel=0.7)
s, h = img(E2 + "recortes/barcos/transporte-tropas-1820.png", 1260, 560, 620, 520)
cuerpo += s + medallon(R3 + "medallon-san-martin.png", 360, 360, 400, "SAN MARTÍN")
cuerpo += tira("8 DE SEPTIEMBRE DE 1820 · DESEMBARCA", 1100, 960, 1250, 52, "UN EJÉRCITO QUE VENÍA DE CHILE")
B["s01.p2"] = doc("s01.p2", cuerpo)

# s02.p2 · Monteagudo con placa RETRATO PÓSTUMO
cuerpo = medallon(R3 + "medallon-monteagudo.png", 470, 470, 560, "MONTEAGUDO · MINISTRO", "RETRATO PÓSTUMO")
cuerpo += sello("EXPULSADO · 1822", 1300, 120, 44, -6)
cuerpo += tira("EXPROPIAN A LA ÉLITE COMERCIAL DE LIMA", 1300, 330, 1000, 42, "1821-1822 · SAN MARTÍN Y SU MINISTRO")
v, _ = img("videos/003-la-deuda-defraudada/imagenes/chatgpt/obj-49-caliz-candelero.png", 1300, 690, 300, 400)
cuerpo += v + flecha(800, 560, 1020, 650, curva=40) + txt("LOS TESOROS DE LAS IGLESIAS", 1300, 960, 48)
B["s02.p2"] = doc("s02.p2", cuerpo)

# s02.p6 · Echenique premiado: hacienda → oficial, con placa RETRATO DE 1851
cuerpo = medallon(R3 + "medallon-echenique.png", 520, 450, 520, "ECHENIQUE · OFICIAL EN 1821", "RETRATO DE 1851")
hac, _ = img(E2 + "recortes/haciendas/hacienda-portada-capilla.png", 1400, 470, 640, 520)
cuerpo += hac + flecha(1080, 480, 820, 470, curva=60)
cuerpo += tira("EL PREMIO: UNA HACIENDA", 1380, 870, 760, 50, "OFICIALES PREMIADOS · Q, PP. 131-132")
B["s02.p6"] = doc("s02.p6", cuerpo)

# s02.p7 · Cochrane se apropia de la plata en barras: fragata SIN ENSEÑA; horizonte del mar y línea de flotación alineados
cuerpo = fondo_img(E2 + "fondos/mar-franja.jpg", crop=(0.1, 0, 0.9, 1), nivel=0.6)
s, h = img(E2 + "recortes/barcos/fragata-escuadra-chilena.png", 1350, 470, 470, 520)
bar, _ = img(EXP + "barras-plata-apiladas.png", 760, 760, 380, 400)
cuerpo += s + bar + flecha(900, 700, 1180, 640, curva=80)
cuerpo += medallon(E2 + "retratos/medallon-silueta-cochrane.png", 300, 330, 380, "COCHRANE")
cuerpo += tira("SE APROPIA DE LA PLATA EN BARRAS · 1821", 1100, 975, 1300, 50, "CUÁNTO: QUIROZ NO DA EL MONTO")
B["s02.p7"] = doc("s02.p7", cuerpo)

# s03.p3 · sin crédito adentro: la flecha sube al carril de Londres (anuncia s04.p1)
cuerpo = (f'<line x1="80" y1="430" x2="1840" y2="430" stroke="{MEDIO}" stroke-width="6"/>'
          + txt("AFUERA · LONDRES", 100, 120, 40, MEDIO, anchor="start") + txt("ADENTRO · EL PERÚ", 100, 520, 40, MEDIO, anchor="start"))
s, _ = img(E2 + "fondos/casa-bancaria-noche.jpg", 1450, 230, 420, 420)
cuerpo += f'<g opacity="0.55">{s}{tira("1822 · LONDRES", 1450, 360, 420, 36)}</g>'
for i in range(4):
    b, _ = img(EXP + "billete-gobierno.png", 520 + i * 70, 760 - i * 30, 360, 300)
    cuerpo += b
cuerpo += tira("MÁS BILLETES, SIN RESPALDO ADECUADO", 700, 1000, 1000, 42)
cuerpo += flecha(900, 700, 1380, 330, curva=140) + txt("NADIE LE PRESTA ADENTRO", 1450, 780, 50)
B["s03.p3"] = doc("s03.p3", cuerpo)

# s04.p3 · 100 que se deben, 75 que llegan, y el abogado de la Corona (silueta v8 en R2, hoy sin montar)
cuerpo = ""
for i, (v, lab, col) in enumerate(((100, "SE DEBEN 100", PAPEL), (75, "LLEGAN 75", MEDIO))):
    x = 220 + i * 400
    hh = v * 6.2
    cuerpo += f'<rect x="{x}" y="{860 - hh}" width="220" height="{hh}" fill="{col}"/>' + txt(lab, x + 110, 930, 44)
cuerpo += txt("AL 6 % SOBRE LOS 100", 530, 1010, 40, MEDIO, weight="normal")
cuerpo += medallon(E2 + "v8/medallon-silueta-abogado-corona-dictamina.png", 1380, 400, 520, "ABOGADO DE LA CORONA BRITÁNICA")
cuerpo += tira("NULO EN LA PRÁCTICA · USURA", 1380, 840, 820, 50, "USURA = INTERÉS EXCESIVO")
B["s04.p3"] = doc("s04.p3", cuerpo)

# s06.p5 · cierre del acto 4 en tres franjas separadas (corte, no paneo: no se funden)
cuerpo = ""
franjas = [("AFUERA · LONDRES: IMPAGO · 1826", None), ("POR MAR: SALE LA PLATA", E2 + "fondos/mar-franja.jpg"), ("EN TIERRA: LA PROTEGE EL PREFECTO", None)]
for i, (t, fon) in enumerate(franjas):
    y0 = 40 + i * 340
    cuerpo += f'<rect x="60" y="{y0}" width="1800" height="310" fill="#303030" stroke="{MEDIO}" stroke-width="4"/>'
    cuerpo += txt(t, 980, y0 + 175, 54, PAPEL)
s, _ = img(E2 + "fondos/casa-bancaria-noche.jpg", 250, 195, 300, 360)
b, _ = img("compartido/imagenes/expediente/barcos/fragata-de-popa-noche.png", 250, 535, 230, 360)
lf = medallon(R3 + "medallon-la-fuente-1825.png", 250, 875, 270)
cuerpo += s + b + lf
B["s06.p5"] = doc("s06.p5", cuerpo)

# s07.p2 · 90 000 pesos ≈ 18 000 libras = la centésima parte de la deuda de Londres (100 casillas, una llena)
cuerpo = ""
for i in range(100):
    cx, cy = 140 + (i % 20) * 58, 260 + (i // 20) * 58
    cuerpo += f'<rect x="{cx}" y="{cy}" width="48" height="48" fill="{PAPEL if i == 0 else "none"}" stroke="{MEDIO}" stroke-width="4"/>'
cuerpo += txt("LA DEUDA DE LONDRES", 690, 200, 50)
cuerpo += flecha(164, 600, 164, 320, ancho=7) + txt("LO QUE PAGÓ LA SOCIEDAD:", 140, 700, 46, anchor="start")
cuerpo += txt("90 000 PESOS ≈ £18 000 = 1/100", 140, 770, 56, anchor="start")
cuerpo += medallon(R3 + "medallon-quiros.png", 1550, 420, 380, "QUIRÓS")+txt("ANTIGUO SOCIO DE KINDER", 1550, 720, 40)
B["s07.p2"] = doc("s07.p2", cuerpo)

# s09.p1 · los dos comisionados: Osma en SILUETA (identidad del retrato sin verificar) y Barreda en su silueta v7
cuerpo = silueta(560, 430, 440, "OSMA") + medallon(E2 + "siluetas-v7/medallon-silueta-barreda-erguido.png", 1100, 430, 440, "BARREDA")
cuerpo += txt("COMISIONADOS", 830, 820, 52)
cuerpo += tira("CASTILLA, PRESIDENTE, ENCARGA EL ARREGLO", 960, 960, 1300, 46, "DICIEMBRE DE 1848 · FIRMA: ENERO DE 1849")
cuerpo += medallon(R3 + "medallon-castilla.png", 1640, 330, 300, "CASTILLA")
B["s09.p1"] = doc("s09.p1", cuerpo)

# s09.p2 · casi el doble de lo CONTRATADO (base v8): dos barras, no «lo prestado»
cuerpo = ""
for i, (v, lab, sub, col) in enumerate(((1.8, "≈ £1 800 000", "CONTRATADO · 1822 + 1825", MEDIO), (3.6, "≈ £3 600 000", "RECONOCIDO · 1849", PAPEL))):
    x = 360 + i * 520
    hh = v * 170
    cuerpo += f'<rect x="{x}" y="{850 - hh}" width="300" height="{hh}" fill="{col}"/>' + txt(lab, x + 150, 830 - hh, 48) + txt(sub, x + 150, 920, 38, weight="normal")
b1, _ = img(E2 + "recortes/bonos/bono-viejo-1822.png", 1560, 420, 200, 300)
b2, _ = img(E2 + "recortes/bonos/bono-nuevo-1849.png", 1720, 470, 200, 300)
cuerpo += b1 + b2 + tira("CASI EL DOBLE DE LO CONTRATADO", 960, 1010, 1000, 46)
B["s09.p2"] = doc("s09.p2", cuerpo)

# s09.p6 · La Fuente con el medallón de 1825 (no la foto de vejez)
cuerpo = medallon(R3 + "medallon-la-fuente-1825.png", 330, 440, 480, "LA FUENTE")
cuerpo += sello("DESTITUIDO · 1831", 1330, 260, 54, -6)
cuerpo += tira("PECULADO = ROBAR LOS FONDOS PÚBLICOS A SU CARGO", 1250, 520, 1060, 34)
cuerpo += tira("1843 · SOSPECHA: HUYÓ CON 23 000 DÓLARES", 1250, 740, 1060, 38, "SEGÚN QUIROZ, P. 158")
cuerpo += txt("EL LIBRO NO REGISTRA PENA DE KINDER NI DE LOS COMISIONADOS", 960, 1010, 40, MEDIO)
B["s09.p6"] = doc("s09.p6", cuerpo)

# Londres en pantalla entre 0:43 y 6:02: la tarjeta fija del carril de arriba, encendida en cuatro filas
cuerpo = (f'<line x1="80" y1="430" x2="1840" y2="430" stroke="{MEDIO}" stroke-width="6"/>'
          + txt("AFUERA · LONDRES", 100, 120, 40, MEDIO, anchor="start") + txt("ADENTRO · EL PERÚ", 100, 520, 40, MEDIO, anchor="start"))
s, _ = img(E2 + "fondos/casa-bancaria-noche.jpg", 1500, 230, 420, 420)
cuerpo += f'<rect x="1280" y="100" width="440" height="270" fill="none" stroke="{PAPEL}" stroke-width="6"/>' + s + tira("LONDRES 1822 · 100 → 75", 1500, 350, 520, 36)
hac, _ = img(E2 + "recortes/haciendas/hacienda-portada-capilla.png", 560, 760, 520, 400)
cuerpo += f'<g opacity="0.8">{hac}</g>' + txt("s01.p1 · s01.p5 · s01.p8 · s03.p3: SE ENCIENDE", 960, 1010, 46)
cuerpo += txt("EL RESTO DEL TIEMPO, QUIETA Y ATENUADA", 960, 1060, 34, MEDIO, weight="normal")
B["londres"] = doc("londres", cuerpo)


# s05.p5 · lo que queda: ≈ £1 800 000 contratadas, y la bolsa cerrada de 1826 a fines de los años cuarenta (en el riel)
cuerpo = (f'<line x1="120" y1="620" x2="1800" y2="620" stroke="{MEDIO}" stroke-width="6"/>'
          + "".join(f'<line x1="{x}" y1="600" x2="{x}" y2="640" stroke="{MEDIO}" stroke-width="5"/>' + txt(str(a), x, 700, 40, MEDIO, weight="normal") for a, x in ((1826, 300), (1849, 1620))))
cuerpo += f'<rect x="300" y="560" width="1320" height="120" fill="#3a3a3a"/>' + txt("LA BOLSA, CERRADA PARA EL PERÚ", 960, 638, 50)
s, _ = img(E2 + "fondos/casa-bancaria-noche.jpg", 520, 280, 520, 520)
cuerpo += s + tira("QUEDA EN LONDRES ≈ £1 800 000", 1250, 260, 800, 50, "DEUDA CONTRATADA · 1822 + 1825")
cuerpo += sello("IMPAGO · 1826", 520, 900, 48, -5)
B["s05.p5"] = doc("s05.p5", cuerpo)

# s07.p3 · el testigo y la cifra entran con su frase: Pickett, el barco guanero y ≥ 50 % de ganancia neta en Inglaterra
cuerpo = medallon("videos/003-la-deuda-defraudada/imagenes/retratos/medallon-silueta-pickett.png", 380, 400, 440, "DIPLOMÁTICO DE EE. UU.")
s, _ = img(E2 + "recortes/barcos/barco-guanero-1840.png", 1300, 420, 620, 520)
cuerpo += s + tira("GANANCIA NETA: AL MENOS 50 %", 1250, 860, 900, 54, "EL GUANO VENDIDO EN INGLATERRA")
B["s07.p3"] = doc("s07.p3", cuerpo)

os.makedirs(OUT, exist_ok=True)
for k, v in B.items():
    open(os.path.join(OUT, k + ".svg"), "w").write(v)
    print(k, len(v) // 1024, "KB")
