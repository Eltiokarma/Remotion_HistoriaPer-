"""Ep. 2 v7 · expresiones de los personajes con rostro, siluetas expresivas de los sin rostro y figuras en
movimiento (pedido de Gerson del 3 de diciembre: 3 a 5 expresiones por personaje, solo de acciones que la voz narra).

Desde historia/:  python3 videos/002-saqueo-patriota/recortar_v7.py [clave ...]
Mismo método que el Ep. 1 (`videos/005-la-plata-y-el-mercurio/recortar_v7.py`, que se importa sin tocarlo):
componentes conexos del alfa, lo suelto (un bono en la mano, una carta que cae, una línea de temblor) se pega al
cuadro de su celda, y cada hoja se registra en un lienzo común.
  · bustos → `expediente/expresiones/v7/<personaje>/<personaje>-NN-<gesto>.png` (hoja `hojas/v7/ep2-<personaje>-hoja.png`);
  · siluetas → `videos/002…/imagenes/higgsfield/siluetas-v7/medallon-silueta-<quien>-<gesto>.png`
    (hoja `videos/002…/imagenes/higgsfield/hojas/sil-ep2-<grupo>-hoja.png`);
  · figuras → `expediente/figuras/v7/<accion>/<accion>-NN.png` (hoja `hojas/v7/ep2-<accion>-hoja.png`).
Escribe medidas_v7.json y las hojas de contacto out/cuadros/ep2-v7-expresiones.jpg y out/cuadros/ep2-v7-ciclos.jpg
(GIF y piel de cebolla de cada ciclo en out/cuadros/ep2-v7-ciclos/). Todo lo de public/ va a R2, no a git.
"""
import importlib.util
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
AQUI = Path(__file__).parent
_spec = importlib.util.spec_from_file_location('v7ep1', AQUI.parent / '005-la-plata-y-el-mercurio' / 'recortar_v7.py')
v7 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(v7)
componentes, registra, mide, guarda, rel, contacto = v7.componentes, v7.registra, v7.mide, v7.guarda, v7.rel, v7.contacto

P = v7.P
EXP = v7.EXP
HOJAS = v7.HOJAS
H2 = P / 'videos/002-saqueo-patriota/imagenes/higgsfield'
OUT = v7.OUT
FPS = v7.FPS

# ------------------------------------------------------------------ catálogo ------------------------------------------------------------------
# personaje: (filas, etiquetas). Las que no tienen apoyo en la voz están marcadas «reserva» en recursos_v7.md.
BUSTOS = {
    'la-fuente': (2, ['neutral', 'ceno', 'acusa', 'senala', 'de-reojo', 'manoso', 'satisfecho', 'sobresalto']),
    'bolivar': (2, ['neutral', 'resuelto', 'ordena', 'firme', 'mira-reloj', 'ansioso', 'impaciente', 'recibe']),
    'paroissien': (2, ['neutral', 'negocia', 'trato', 'discreto']),
    'vidal': (2, ['neutral', 'escribe', 'desconfia', 'rechaza']),
    'san-martin': (2, ['neutral', 'resuelto', 'proclama', 'ordena']),
    'monteagudo': (2, ['neutral', 'firma', 'ordena', 'se-va']),
    'quiros': (2, ['neutral', 'firma', 'cuenta', 'satisfecho']),
    'castilla': (2, ['neutral', 'firma', 'encarga', 'escucha']),
    'gamarra': (2, ['neutral', 'firma', 'apurado', 'ordena']),
    'tudor': (2, ['neutral', 'escribe', 'indignado', 'denuncia']),
    'clay': (2, ['neutral', 'escribe', 'explica', 'esceptico']),
    'echenique': (2, ['neutral', 'recibe', 'titulo', 'serio']),
}
# grupo: (filas, etiquetas)
SILUETAS = {
    'cochrane': (2, ['cochrane-erguido', 'cochrane-brazos-cruzados', 'cochrane-ordena', 'cochrane-se-va']),
    'londres': (2, ['kinder-vende-bono', 'kinder-trato', 'kinder-retiene', 'kinder-encoge',
                    'robertson-firma', 'robertson-presenta', 'witt-escribe', 'witt-conversa']),
    'guano-comisionados': (2, ['fonseca-ofrece', 'fonseca-susurra', 'fonseca-insiste', 'fonseca-rechazado',
                               'barreda-erguido', 'barreda-pide', 'barreda-frota-manos', 'barreda-guarda']),
    'testigos': (2, ['ricketts-cuenta', 'ricketts-senala', 'barrere-escribe', 'barrere-informa',
                     'pickett-escribe', 'pickett-afirma']),
}
# accion: (cuadros, filas, ancla_x, ancla_y, bucle, kwargs de componentes)
FIGURAS = {
    'recua-plata-pina': (12, 2, 'masa', 'abajo', True, {}),
    'arriero-camina': (8, 2, 'pies', 'abajo', True, {}),
    'caballero-compra-bono': (6, 2, 'pies', 'abajo', False, {}),
    'corredor-desplome': (6, 2, 'pies', 'abajo', False, {}),
    'oficial-reclama': (6, 2, 'pies', 'abajo', True, {}),
    'vecino-protesta-1822': (6, 2, 'pies', 'abajo', True, {}),
}

medidas = {}


def bustos(personaje):
    filas, etiq = BUSTOS[personaje]
    hoja = HOJAS / f'ep2-{personaje}-hoja.png'
    piezas, W, H = componentes(hoja, len(etiq), filas)
    lienzos, tam, anc = registra(piezas, W, H, filas, 'suelo', 'abajo')
    archivos = [guarda(l, EXP / 'expresiones/v7' / personaje / f'{personaje}-{k:02d}-{e}.png')
                for k, (l, e) in enumerate(zip(lienzos, etiq), 1)]
    medidas[personaje] = {'tipo': 'expresiones', 'personaje': personaje, 'hoja': rel(hoja), 'cuadros': len(lienzos),
                          'tam': list(tam), 'ancla': anc, 'etiquetas': etiq, **mide(lienzos, False), 'archivos': archivos}
    return lienzos, etiq


def siluetas(grupo):
    filas, etiq = SILUETAS[grupo]
    hoja = H2 / 'hojas' / f'sil-ep2-{grupo}-hoja.png'
    piezas, _, _ = componentes(hoja, len(etiq), filas, une=0)
    archivos, lienzos = [], []
    for (b, _, _), e in zip(piezas, etiq):
        im = Image.fromarray(b)
        lado = max(im.size) + 24
        l = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
        l.paste(im, ((lado - im.width) // 2, (lado - im.height) // 2))
        lienzos.append(l)
        archivos.append({'archivo': guarda(l, H2 / 'siluetas-v7' / f'medallon-silueta-{e}.png'), 'tam': list(l.size)})
    medidas[f'sil-{grupo}'] = {'tipo': 'siluetas', 'hoja': rel(hoja), 'cuadros': len(lienzos), 'etiquetas': etiq,
                               'archivos': archivos}
    return lienzos, etiq


def figuras(clave):
    n, filas, ax, ay, bucle, kw = FIGURAS[clave]
    hoja = HOJAS / f'ep2-{clave}-hoja.png'
    piezas, W, H = componentes(hoja, n, filas, **kw)
    lienzos, tam, anc = registra(piezas, W, H, filas, ax, ay)
    archivos = [guarda(l, EXP / 'figuras/v7' / clave / f'{clave}-{k:02d}.png') for k, l in enumerate(lienzos, 1)]
    medidas[clave] = {'tipo': 'figura', 'hoja': rel(hoja), 'cuadros': len(lienzos), 'tam': list(tam), 'fps': FPS,
                      'bucle': bucle, 'ancla': anc, 'espejo': 'por programa', **mide(lienzos, bucle), 'archivos': archivos}
    gif(clave, lienzos, bucle)
    return lienzos, [f'{k:02d}' for k in range(1, len(lienzos) + 1)]


def gif(clave, lienzos, bucle):
    """Como el del Ep. 1, pero en out/cuadros/ep2-v7-ciclos/."""
    d = OUT / 'ep2-v7-ciclos'
    d.mkdir(parents=True, exist_ok=True)
    w, h = lienzos[0].size
    tw, th = round(w * 300 / h), 300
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


def reducida(origen, destino, ancho=1600):
    im = Image.open(origen)
    if im.width > ancho:
        im = im.resize((ancho, round(im.height * ancho / im.width)), Image.LANCZOS)
    im.convert('RGB').save(destino, quality=80, optimize=True)


if __name__ == '__main__':
    pedidas = set(sys.argv[1:])
    quiere = lambda k: not pedidas or k in pedidas
    exp, cic = [], []
    for k in BUSTOS:
        if quiere(k):
            exp.append((k, *bustos(k)))
    for k in SILUETAS:
        if quiere(k):
            exp.append((f'sil {k}', *siluetas(k)))
    for k in FIGURAS:
        if quiere(k):
            cic.append((k, *figuras(k)))
    archivo = AQUI / 'medidas_v7.json'
    previas = json.loads(archivo.read_text(encoding='utf-8')) if archivo.exists() else {}
    previas.update(medidas)
    archivo.write_text(json.dumps(previas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    if not pedidas:
        contacto(exp, OUT / 'ep2-v7-expresiones.jpg')
        contacto(cic, OUT / 'ep2-v7-ciclos.jpg')
        reducida(OUT / 'ep2-v7-expresiones.jpg', AQUI / 'contactos_v7_expresiones.jpg')
        reducida(OUT / 'ep2-v7-ciclos.jpg', AQUI / 'contactos_v7_ciclos.jpg')
    for k, m in medidas.items():
        print(k, m.get('cuadros', 1), m.get('tam'), m.get('paso_mediana', ''))
