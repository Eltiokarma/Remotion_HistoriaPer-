"""Ep. 1 v7 · expresiones, siluetas expresivas, figuras en movimiento y Túpac Amaru II de pie
(notas de Gerson al A6, 2026-12-03: «más imágenes por personaje, más cuadros por imagen»).

Desde historia/:  python3 videos/005-la-plata-y-el-mercurio/recortar_v7.py [clave ...]
Corta las hojas de Higgsfield guardadas en `public/compartido/imagenes/expediente/hojas/v7/` (una hoja por
personaje o acción, en cuadrícula) con el mismo método de `recortar_ciclos_v6.py` (componentes conexos del alfa;
lo suelto —una línea de temblor, una piedra, una moneda en el aire— se pega al cuadro de su celda) y:
  · bustos (expresiones): todos los cuadros de una hoja en un lienzo del MISMO tamaño, registrados al borde
    inferior del busto → `expediente/expresiones/v7/<personaje>/<hoja>-NN-<gesto>.png`;
  · siluetas: cada medallón por separado, en un lienzo cuadrado centrado en el disco
    → `videos/005…/imagenes/higgsfield/siluetas-v7/medallon-silueta-<quien>-<gesto>.png`;
  · figuras de cuerpo entero (mula, mitayos, criollos…): lienzo común registrado a los pies, para alternar a 12 fps
    → `expediente/figuras/v7/<accion>/<accion>-NN.png`. Los espejos se hacen por programa (no se guardan);
  · Túpac Amaru II de pie: la elegida y las alternativas → `videos/003…/imagenes/retratos/tupac-amaru-de-pie*.png`.
Escribe medidas_v7.json (lienzo, ancla, alto y ancho por cuadro, salto 1−IoU entre vecinos) y las hojas de
contacto out/cuadros/a7-expresiones.jpg y out/cuadros/a7-ciclos.jpg (con GIF de prueba de cada ciclo en
out/cuadros/a7-ciclos/). Requiere numpy, Pillow y scipy. Todo lo que escribe en public/ va a R2, no a git.
"""
import importlib.util
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

Image.MAX_IMAGE_PIXELS = None
AQUI = Path(__file__).parent
_spec = importlib.util.spec_from_file_location('v6', AQUI / 'recortar_ciclos_v6.py')
v6 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(v6)
componentes, ancla = v6.componentes, v6.ancla

P = Path('public')
EXP = P / 'compartido/imagenes/expediente'
HOJAS = EXP / 'hojas/v7'
H5 = P / 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield'
RET = P / 'videos/003-la-deuda-defraudada/imagenes/retratos'
OUT = Path('out/cuadros')
FPS = 12
FUENTE = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

# ------------------------------------------------------------------ catálogo ------------------------------------------------------------------
# clave: (tipo, personaje, cuadros, filas, etiquetas, ancla_x, ancla_y)
BUSTOS = {
    'amat-furioso': ('amat', 2, ['neutral', 'expectante', 'sospecha', 'ceno', 'aprieta', 'va-a-gritar', 'grita', 'puno']),
    'amat-cobra': ('amat', 2, ['mano-abierta', 'llama', 'gesto-dinero', 'agarra', 'bolsillo', 'satisfecho', 'silencio', 'neutral']),
    'amat-venganza': ('amat', 2, ['mirada-fria', 'ordena', 'sonrisa-fria', 'inquieto', 'cuello', 'desden', 'ofendido', 'satisfecho']),
    'ulloa-firme': ('ulloa', 2, ['firme', 'lee', 'sospecha', 'indignado', 'senala', 'decidido', 'rechaza', 'serio']),
    'ulloa-acusado': ('ulloa', 2, ['sorpresa', 'golpe', 'amargo', 'escribe', 'piensa', 'cansado', 'agotado', 'resignado']),
    'castelldosrius': ('castelldosrius', 2, ['neutral', 'endeudado', 'trama', 'trato', 'puro', 'contento', 'ofendido', 'abatido']),
    'pezuela': ('pezuela', 2, ['neutral', 'trato', 'ofendido', 'humillado']),
    'guirior': ('guirior', 2, ['neutral', 'ansioso', 'alivio', 'satisfecho']),
    'felipe-v': ('felipe-v', 2, ['neutral', 'ordena', 'recompensa', 'asiente']),
    'felipe-iv': ('felipe-iv', 2, ['neutral', 'agobiado', 'recibe', 'calcula']),
    'jorge-juan': ('jorge-juan', 2, ['neutral', 'escribe', 'grave', 'secreto']),
    'la-serna': ('la-serna', 2, ['neutral', 'ordena', 'brazos-cruzados', 'frio']),
}
SILUETAS = {
    'sil-corregidor': ['corregidor-erguido', 'corregidor-cobra', 'corregidor-exige', 'corregidor-susurra',
                       'corregidor-frota-manos', 'corregidor-soborna', 'corregidor-encoge', 'corregidor-derrotado'],
    'sil-jueces': ['juez-solemne', 'juez-mira-a-otro-lado', 'juez-recibe-bolsa', 'juez-guarda-bolsa', 'juez-absuelve',
                   'juez-encoge', 'juez-papeles', 'juez-dormita'],
    'sil-cacique-cura': ['curaca-cuenta', 'curaca-susurra', 'curaca-papel-oculto', 'curaca-mira-atras',
                         'cura-escribe-libro', 'cura-silencio', 'cura-reza-y-mira', 'cura-mira-atras'],
    'sil-investigados': ['vega-aferra-papeles', 'vega-se-niega', 'aguirre-escribe', 'aguirre-acusa',
                         'mesia-rompe-papel', 'mesia-suelta', 'holgado-documento', 'holgado-acusa'],
    'sil-reforma': ['areche-avanza-informe', 'areche-se-va', 'escobedo-retirado', 'intendente-pesa-monedas',
                    'intendente-ordena', 'intendente-manda', 'alasta-preso', 'alasta-desesperado'],
    'sil-denuncian': ['viejo-minero-testifica', 'viejo-minero-advierte', 'aponte-escribe', 'aponte-alarma',
                      'espinosa-acusa', 'espinosa-susurra', 'fiscal-rios-cuenta', 'fiscal-rios-senala'],
}
# clave: (cuadros, filas, ancla_x, ancla_y, bucle, kwargs de componentes)
FIGURAS = {
    'mula-camina': (12, 2, 'masa', 'abajo', True, {}),
    'mula-terca': (8, 2, 'cuerpo', 'abajo', False, {}),
    'mitayo-carga': (12, 2, 'masa', 'abajo', True, {}),
    'mitayo-barreta': (8, 2, 'pies', 'abajo', True, {'une': 40}),
    'trabajador': (8, 2, 'pies', 'abajo', False, {}),
    'criollo-papel': (6, 2, 'pies', 'abajo', True, {}),
    'criollo-senala': (6, 2, 'pies', 'abajo', True, {}),
    'criollo-baston': (6, 2, 'celda', 'celda', True, {}),
    'criollo-libro': (6, 2, 'pies', 'abajo', True, {}),
    'comprador-1633': (6, 2, 'pies', 'abajo', False, {}),
    'comerciante-lima': (6, 2, 'pies', 'abajo', False, {}),
}
TUPAC = {'tupac-e': 'tupac-amaru-de-pie', 'tupac-f': 'tupac-amaru-de-pie-alt-f', 'tupac-c': 'tupac-amaru-de-pie-alt-c',
         'tupac-a': 'tupac-amaru-de-pie-alt-a', 'tupac-d': 'tupac-amaru-de-pie-alt-d'}
# tupac-b se descarta (mancha roja en la frente): su hoja queda en hojas/v7 solo como registro.

# Regeneradas el 3 de diciembre (ver recursos_v7.md): un cuadro suelto reemplaza al de la hoja original.
# (hoja, índice de 1) → imagen de un solo cuadro en hojas/v7. El busto se escala al alto del cuadro 01 (de la
# peluca al corte) y se registra igual que los demás; el medallón, al tamaño del medallón que reemplaza.
REGEN = {
    ('felipe-iv', 2): 'felipe-iv-02-regen.png',
    ('castelldosrius', 4): 'castelldosrius-04-regen.png',
    ('castelldosrius', 5): 'castelldosrius-05-regen.png',
    ('sil-denuncian', 1): 'sil-viejo-minero-testifica-regen.png',
    ('sil-corregidor', 5): 'sil-corregidor-frota-manos-regen.png',
    ('sil-reforma', 3): 'sil-escobedo-retirado-regen.png',
}


def alto(solo):
    """Alto de la máscara, de lo alto de la peluca al corte del busto: igual en todos los cuadros de una hoja
    (las manos no pasan por encima de la cabeza). Escalar por el ancho del corte agrandaba la cabeza: el óvalo
    del corte no sale igual en una imagen suelta."""
    ys = np.where(solo.any(1))[0]
    return float(ys.max() - ys.min() + 1)


def regenera(clave, piezas, modo):
    """Cambia en `piezas` los cuadros de REGEN por su imagen nueva, escalada para que calce con la hoja."""
    for (k, i), archivo in REGEN.items():
        if k != clave:
            continue
        (b, caja, solo), = componentes(HOJAS / archivo, 1, 1)[0]
        im = Image.fromarray(b)
        if modo == 'busto':
            e = alto(piezas[0][2]) / alto(solo)
        else:   # medallón: el disco nuevo mide lo mismo que el viejo
            vieja = piezas[i - 1][0]
            e = max(vieja.shape[:2]) / max(b.shape[:2])
        tam = (max(1, round(im.width * e)), max(1, round(im.height * e)))
        im = im.resize(tam, Image.LANCZOS)
        sm = np.array(Image.fromarray(solo.astype('uint8') * 255).resize(tam, Image.NEAREST)) > 0
        piezas[i - 1] = (np.array(im), caja, sm)
    return piezas


medidas = {}


def rel(p):
    return str(p.relative_to(P))


def guarda(im, destino):
    destino.parent.mkdir(parents=True, exist_ok=True)
    im.save(destino, optimize=True)
    return rel(destino)


def registra(piezas, W, H, filas, ax, ay, margen=12):
    """Pega cada pieza en un lienzo común con el ancla en el mismo píxel (como `accion` de v6, sin escala)."""
    cols = len(piezas) // filas
    cuadros = []
    for i, (b, (x0, y0, x1, y1), solo) in enumerate(piezas):
        cx = (W / cols) * (i % cols + 0.5) - x0
        cy = (H / filas) * (i // cols + 0.5) - y0
        cuadros.append((Image.fromarray(b), ancla(solo, ax, 'x', cx), ancla(solo, ay, 'y', cy)))
    izq = max(x for _, x, _ in cuadros)
    arr = max(y for _, _, y in cuadros)
    der = max(c.width - x for c, x, _ in cuadros)
    aba = max(c.height - y for c, _, y in cuadros)
    tam = (int(round(izq + der)) + 2 * margen, int(round(arr + aba)) + 2 * margen)
    lienzos = []
    for c, x, y in cuadros:
        l = Image.new('RGBA', tam, (0, 0, 0, 0))
        l.paste(c, (int(round(izq - x)) + margen, int(round(arr - y)) + margen))
        lienzos.append(l)
    px = [int(round(izq)) + margen, int(round(arr)) + margen]
    return lienzos, tam, {'x': ax, 'y': ay, 'px': px, 'relativa': [round(px[0] / tam[0], 4), round(px[1] / tam[1], 4)]}


def mide(lienzos, bucle):
    masc = [np.array(l)[:, :, 3] > 40 for l in lienzos]
    pares = list(zip(masc, masc[1:] + ([masc[0]] if bucle else [])))
    pasos = [round(1 - (p & q).sum() / max(1, (p | q).sum()), 3) for p, q in pares]
    return {
        'alto_px': [int(np.ptp(np.where(m.any(1))[0]) + 1) for m in masc],
        'ancho_px': [int(np.ptp(np.where(m.any(0))[0]) + 1) for m in masc],
        'paso_1_menos_iou': pasos, 'paso_mediana': round(float(np.median(pasos)), 3),
    }


def bustos(clave):
    personaje, filas, etiq = BUSTOS[clave]
    piezas, W, H = componentes(HOJAS / f'{clave}-hoja.png', len(etiq), filas)
    piezas = regenera(clave, piezas, 'busto')
    ax, ay = ('celda', 'celda') if clave == 'jorge-juan' else ('suelo', 'abajo')
    lienzos, tam, anc = registra(piezas, W, H, filas, ax, ay)
    archivos = [guarda(l, EXP / 'expresiones/v7' / personaje / f'{clave}-{k:02d}-{e}.png')
                for k, (l, e) in enumerate(zip(lienzos, etiq), 1)]
    medidas[clave] = {'tipo': 'expresiones', 'personaje': personaje, 'hoja': rel(HOJAS / f'{clave}-hoja.png'),
                      'cuadros': len(lienzos), 'tam': list(tam), 'ancla': anc, 'etiquetas': etiq,
                      **mide(lienzos, False), 'archivos': archivos}
    return lienzos, etiq


def siluetas(clave):
    etiq = SILUETAS[clave]
    piezas, W, H = componentes(HOJAS / f'{clave}-hoja.png', len(etiq), 2, une=0)
    piezas = regenera(clave, piezas, 'medallon')
    archivos, lienzos = [], []
    for (b, _, _), e in zip(piezas, etiq):
        im = Image.fromarray(b)
        lado = max(im.size) + 24
        l = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
        l.paste(im, ((lado - im.width) // 2, (lado - im.height) // 2))
        lienzos.append(l)
        archivos.append({'archivo': guarda(l, H5 / 'siluetas-v7' / f'medallon-silueta-{e}.png'), 'tam': list(l.size)})
    medidas[clave] = {'tipo': 'siluetas', 'hoja': rel(HOJAS / f'{clave}-hoja.png'), 'cuadros': len(lienzos),
                      'etiquetas': etiq, 'archivos': archivos}
    return lienzos, etiq


def figuras(clave):
    n, filas, ax, ay, bucle, kw = FIGURAS[clave]
    piezas, W, H = componentes(HOJAS / f'{clave}-hoja.png', n, filas, **kw)
    lienzos, tam, anc = registra(piezas, W, H, filas, ax, ay)
    archivos = [guarda(l, EXP / 'figuras/v7' / clave / f'{clave}-{k:02d}.png') for k, l in enumerate(lienzos, 1)]
    medidas[clave] = {'tipo': 'figura', 'hoja': rel(HOJAS / f'{clave}-hoja.png'), 'cuadros': len(lienzos),
                      'tam': list(tam), 'fps': FPS, 'bucle': bucle, 'ancla': anc, 'espejo': 'por programa',
                      **mide(lienzos, bucle), 'archivos': archivos}
    gif(clave, lienzos, bucle)
    return lienzos, [f'{k:02d}' for k in range(1, len(lienzos) + 1)]


def tupac(clave):
    piezas, _, _ = componentes(HOJAS / f'{clave}.png', 1, 1)
    b = Image.fromarray(piezas[0][0])
    l = Image.new('RGBA', (b.width + 48, b.height + 48), (0, 0, 0, 0))
    l.paste(b, (24, 24))
    medidas[clave] = {'tipo': 'retrato', 'hoja': rel(HOJAS / f'{clave}.png'), 'tam': list(l.size),
                      'archivo': guarda(l, RET / f'{TUPAC[clave]}.png'),
                      'estado': 'aprobada' if clave == 'tupac-e' else 'alternativa'}
    return [l], [('elegida ' if clave == 'tupac-e' else 'alt ') + clave[-1].upper()]


def gif(clave, lienzos, bucle):
    d = OUT / 'a7-ciclos'
    d.mkdir(parents=True, exist_ok=True)
    w, h = lienzos[0].size
    e = 300 / h
    tw, th = round(w * e), 300
    cuadros = []
    for l in lienzos:
        f = Image.new('RGBA', (tw, th), (232, 222, 200, 255))
        f.alpha_composite(l.resize((tw, th), Image.LANCZOS))
        cuadros.append(f.convert('RGB'))
    rep = cuadros * (3 if bucle else 1) + ([] if bucle else [cuadros[-1]] * 6)
    rep[0].save(d / f'{clave}.gif', save_all=True, append_images=rep[1:], duration=round(1000 / FPS), loop=0)
    ceb = np.zeros((th, tw), float)
    for l in lienzos:
        ceb += np.array(l.resize((tw, th)))[:, :, 3] / 255
    Image.fromarray((255 - ceb / len(lienzos) * 255).astype('uint8')).save(d / f'{clave}-cebolla.png')


def contacto(filas_hoja, destino, alto=170, por_fila=12):
    """Una fila (o más) por hoja: título a la izquierda, miniaturas con su número y gesto debajo."""
    fnt = ImageFont.truetype(FUENTE, 15)
    fnt_t = ImageFont.truetype(FUENTE, 19)
    titulo_w, celda_h = 230, alto + 22
    bandas = []
    for nombre, lienzos, etiq in filas_hoja:
        miniaturas = []
        for l in lienzos:
            e = alto / l.height
            miniaturas.append(l.resize((max(1, round(l.width * e)), alto), Image.LANCZOS))
        grupos = [miniaturas[i:i + por_fila] for i in range(0, len(miniaturas), por_fila)]
        for g_i, g in enumerate(grupos):
            w = titulo_w + sum(m.width + 10 for m in g) + 10
            banda = Image.new('RGB', (w, celda_h + 8), (226, 216, 194))
            d = ImageDraw.Draw(banda)
            if g_i == 0:
                d.text((10, 10), nombre, font=fnt_t, fill=(60, 40, 25))
            x = titulo_w
            for k, m in enumerate(g):
                j = g_i * por_fila + k
                fondo = Image.new('RGBA', m.size, (240, 232, 214, 255) if j % 2 else (214, 202, 178, 255))
                fondo.alpha_composite(m)
                banda.paste(fondo.convert('RGB'), (x, 4))
                d.text((x + 2, alto + 6), f'{j + 1} {etiq[j]}'[:max(6, m.width // 8)], font=fnt, fill=(60, 40, 25))
                x += m.width + 10
            bandas.append(banda)
    W = max(b.width for b in bandas)
    hoja = Image.new('RGB', (W, sum(b.height + 4 for b in bandas)), (190, 178, 156))
    y = 0
    for b in bandas:
        hoja.paste(b, (0, y))
        y += b.height + 4
    destino.parent.mkdir(parents=True, exist_ok=True)
    if hoja.width > 3200:
        hoja = hoja.resize((3200, round(hoja.height * 3200 / hoja.width)), Image.LANCZOS)
    hoja.save(destino, quality=86)


if __name__ == '__main__':
    pedidas = set(sys.argv[1:])
    quiere = lambda k: not pedidas or k in pedidas
    exp, cic = [], []
    for k in BUSTOS:
        if quiere(k):
            exp.append((k, *bustos(k)))
    for k in SILUETAS:
        if quiere(k):
            exp.append((k, *siluetas(k)))
    tup = [tupac(k) for k in TUPAC if quiere(k)]
    if tup:   # las cinco candidatas en una sola fila
        exp.append(('tupac-amaru-de-pie', [l for ls, _ in tup for l in ls], [e for _, es in tup for e in es]))
    for k in FIGURAS:
        if quiere(k):
            cic.append((k, *figuras(k)))
    archivo = AQUI / 'medidas_v7.json'
    previas = json.loads(archivo.read_text(encoding='utf-8')) if archivo.exists() else {}
    previas.update(medidas)
    archivo.write_text(json.dumps(previas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    if not pedidas:
        contacto(exp, OUT / 'a7-expresiones.jpg')
        contacto(cic, OUT / 'a7-ciclos.jpg')
    for k, m in medidas.items():
        print(k, m.get('cuadros', 1), m.get('tam'), m.get('paso_mediana', ''))
