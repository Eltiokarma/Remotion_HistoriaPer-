"""Ep. 3 v5 · rehechos de la auditoría del 4 de diciembre (auditoria_chatgpt_2026-12-04.md) y más cuadros por personaje.

Desde historia/:  python3 videos/003-la-deuda-defraudada/recortar_v5.py [clave ...]
Mismo método que el Ep. 1 y el Ep. 2: importa sin tocarlo `videos/005-la-plata-y-el-mercurio/recortar_v7.py` (y por él
`recortar_ciclos_v6.py`): componentes conexos del alfa, lo suelto se pega al cuadro de su celda y cada hoja se registra en
un lienzo común.
  · bustos → `expediente/expresiones/v7/<personaje>/<personaje>-<hoja>-NN-<gesto>.png` (hoja `hojas/v7/ep3-<clave>-hoja.png`);
  · siluetas → `videos/003…/imagenes/v5/siluetas/medallon-silueta-<quien>-<gesto>.png` (hoja en `hojas/v7/ep3-sil-…`);
  · figuras → `expediente/figuras/v7/<accion>/<accion>-NN.png` (hoja `hojas/v7/ep3-<accion>-hoja.png`);
  · utilería (stickers) → `videos/003…/imagenes/v5/utileria/<nombre>.png`; fondos → `videos/003…/imagenes/v5/fondos/`.
Mide como la auditoría (detalle = varianza del laplaciano, b* del 35 % más oscuro, cambio de cabeza entre gestos, 1−IoU entre
cuadros vecinos, resolución) y escribe medidas_v5.json; hojas de contacto en out/cuadros/ep3-v5-*.jpg (copias chicas
contactos_v5_*.jpg en esta carpeta); GIF y cebolla de cada ciclo en out/cuadros/ep3-v5-ciclos/.
Todo lo de public/ va a R2, no a git.
"""
import importlib.util
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
AQUI = Path(__file__).parent
_spec = importlib.util.spec_from_file_location('v7ep1', AQUI.parent / '005-la-plata-y-el-mercurio' / 'recortar_v7.py')
v7 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(v7)
componentes, registra, guarda, rel, contacto = v7.componentes, v7.registra, v7.guarda, v7.rel, v7.contacto

P, EXP, HOJAS, OUT, FPS = v7.P, v7.EXP, v7.HOJAS, v7.OUT, v7.FPS
V5 = P / 'videos/003-la-deuda-defraudada/imagenes/v5'

# ------------------------------------------------------------------ catálogo ------------------------------------------------------------------
# clave de hoja: (personaje, filas, etiquetas)
BUSTOS = {
    'torrico': ('torrico', 2, ['neutral', 'confidencia', 'insiste', 'yo-intervengo', 'dinero', 'aferra-vales', 'satisfecho', 'desden']),
    'elias': ('elias', 2, ['atento', 'pide', 'calcula', 'sorpresa', 'indignado', 'escribe', 'denuncia', 'senala']),
    'mendiburu': ('mendiburu', 2, ['neutral', 'lee-carta', 'duda', 'firma', 'favor', 'recibe-encargo', 'decidido', 'parte']),
    'tristan': ('tristan', 2, ['neutral', 'escucha', 'recibe', 'cuenta', 'satisfecho', 'complice', 'guarda', 'serio']),
    'quiroz': ('quiroz', 2, ['neutral', 'lee', 'anota', 'hallazgo', 'cuenta', 'lupa', 'grave', 'explica']),
    'la-fuente-1852': ('la-fuente', 2, ['neutral', 'escribe', 'pide-favor', 'ofendido', 'reclama', 'mio', 'astuto', 'satisfecho']),
    'echenique-defensa': ('echenique', 2, ['plazo-vencido', 'firma', 'incomodo', 'defiende', 'jamas', 'indignado', 'escribe-carta', 'envia']),
    'castilla-ley': ('castilla', 2, ['anuncia', 'lee-ley', 'ordena', 'satisfecho']),
    'clay-carta': ('clay', 2, ['observa', 'sospecha', 'confia', 'sella']),
}
# clave: (filas, etiquetas, quita). `quita`: medallones de la hoja que se descartan (índices de 0, en orden de lectura).
# Coz salió de espaldas en `sil-coroneles` (cuadros 4–6): se descartan y se usan los de `sil-coz`, regenerados aparte.
SILUETAS = {
    'sil-novoa': (2, ['novoa-presenta', 'novoa-espera', 'novoa-recibe-poco', 'novoa-mira-papel',
                      'carrion-firma', 'carrion-entrega', 'albertini-recibe', 'albertini-guarda'], ()),
    'sil-coroneles': (2, ['rivas-erguido', 'rivas-recibe-vales', 'rivas-saluda', 'coz-erguido', 'coz-abraza-vales',
                          'coz-satisfecho', 'saco-escribe', 'saco-entrega'], ()),
}
# Coz se leía «de espaldas»: la patilla crema en medio de la cabeza parece una oreja vista desde atrás. La hoja `sil-coz`
# (regenerada con su propio pedido) salió igual, así que se descarta y se retoca por programa: se rellenan de sepia los
# huecos crema encerrados en la cabeza (arriba del cuello) y queda el perfil puro (frente, nariz, bigote, mentón).
RETOQUE_CABEZA = {'coz-erguido', 'coz-abraza-vales', 'coz-satisfecho'}
# Utilería en stickers (borde blanco): hoja `hojas/v7/ep3-<clave>-hoja.png`, 6 objetos en 3 × 2 → `V5/utileria/<nombre>.png`.
UTILERIA = {
    'util-vales': ['folio-reclamo', 'vale', 'vale-reverso', 'pila-vales', 'sobre-pago', 'recibo-novoa'],
    'util-carpetas': ['carpeta-abierta', 'carpeta-cerrada', 'papel-sellado', 'periodico', 'carta-elias', 'oficio-echenique'],
    'util-estado': ['hoja-ley', 'contrato-emprestito', 'cofre-caudales', 'saco-guano-abierto', 'estado-edificio', 'isla-guano'],
}
# Fondos opacos: original en `hojas/v7/ep3-<clave>.png` → JPG en `V5/fondos/<clave>.jpg`.
FONDOS = ['fondo-archivo', 'fondo-mesa-expediente', 'fondo-mesa-historiador', 'fondo-chincha-limpio',
          'fondo-chincha-plano', 'fondo-callao-noche', 'fondo-mapa-ruta-1825', 'fondo-mar']
# Referencias del Ep. 1 para las hojas de contacto (mismo script de medida).
REF_EP1 = {
    'expresiones': ('REF Ep.1 amat-venganza', EXP / 'expresiones/v7/amat', 'amat-venganza-*.png'),
    'ciclos': ('REF Ep.1 mula-camina', EXP / 'figuras/v7/mula-camina', 'mula-camina-*.png'),
    'utileria': ('REF stickers', EXP / 'recortes', '[bp]*[ao].png'),
    'fondos': ('REF Ep.1 locaciones', P / 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/locaciones', '[cl]*.jpg'),
}
# accion: (cuadros, filas, ancla_x, ancla_y, bucle, kwargs de componentes)
FIGURAS = {
    'tenedor-vales': (8, 2, 'pies', 'abajo', True, {}),
    'reclamante-anciano-espera': (8, 2, 'pies', 'abajo', True, {}),
    'reclamante-mujer-espera': (8, 2, 'pies', 'abajo', True, {}),
    'vende-reclamo': (8, 2, 'pies', 'abajo', False, {}),
    'compra-reclamo': (8, 2, 'pies', 'abajo', False, {}),
    'intermediario-tramite': (8, 2, 'pies', 'abajo', False, {}),
    'funcionario-aprueba': (8, 2, 'pies', 'abajo', False, {}),
    'consolidado-cuenta': (8, 2, 'pies', 'abajo', False, {}),
    'escribano-copia': (8, 2, 'pies', 'abajo', True, {}),
    'esclavizado-barreta': (8, 2, 'pies', 'abajo', True, {'une': 14}),
    'chino-carga': (12, 2, 'masa', 'abajo', True, {}),
    'trabajador-barreta': (8, 2, 'pies', 'abajo', True, {'une': 14}),
    'preso-carretilla': (8, 2, 'masa', 'abajo', True, {}),
    'ganado-camina': (12, 2, 'masa', 'abajo', True, {}),
    'guanay': (8, 2, 'masa', 'abajo', True, {}),
}

medidas = {}


# ------------------------------------------------------------------ medidas ------------------------------------------------------------------
def _rgb_alfa(im):
    a = np.asarray(im.convert('RGBA'))
    return a[:, :, :3], a[:, :, 3] > 40


def lab_b(rgb):
    """b* de CIELAB (D65) de una lista de píxeles sRGB 0–255."""
    c = rgb.astype(float) / 255
    c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    y = c @ np.array([0.2126729, 0.7151522, 0.0721750])
    z = c @ np.array([0.0193339, 0.1191920, 0.9503041]) / 1.08883
    f = lambda t: np.where(t > 0.008856, np.cbrt(t), 7.787 * t + 16 / 116)
    return 200 * (f(y) - f(z))


def calidad(im):
    """Detalle (varianza del laplaciano en lo opaco), b* del 35 % más oscuro, L* media (aprox.), lado."""
    rgb, m = _rgb_alfa(im)
    alto0, ancho0 = int(np.ptp(np.where(m.any(1))[0]) + 1), int(np.ptp(np.where(m.any(0))[0]) + 1)
    # el detalle se mide a una escala común (caja visible de 1000 px de alto) para comparar hojas de tamaños distintos
    e = 1000 / alto0
    im2 = im.convert('RGBA').resize((max(1, round(im.width * e)), max(1, round(im.height * e))), Image.LANCZOS)
    rgb2, m2 = _rgb_alfa(im2)
    gris = np.asarray(Image.alpha_composite(Image.new('RGBA', im2.size, (237, 228, 211, 255)), im2).convert('L'), float)
    lap = ndimage.laplace(gris)
    m = m2
    rgb = rgb2
    er = ndimage.binary_erosion(m, iterations=3)
    det = float(lap[er].var()) if er.sum() > 100 else 0.0
    px = rgb[m]
    lum = px @ np.array([0.299, 0.587, 0.114])
    osc = px[lum <= np.percentile(lum, 35)]
    return {'detalle': round(det, 1), 'b_sombras': round(float(np.median(lab_b(osc))), 1),
            'alto_px': alto0, 'ancho_px': ancho0}


def cambio_cabeza(lienzos, frac=0.45):
    """Diferencia media de gris (0–255) en la franja de la cabeza (el 45 % de arriba de la caja común) entre gestos
    consecutivos, sobre la unión de las máscaras. Así se midió el «cambio entre gestos» de la auditoría (Ep. 1 ≈ 15)."""
    ms = [np.asarray(l)[:, :, 3] > 40 for l in lienzos]
    union = np.any(ms, axis=0)
    ys = np.where(union.any(1))[0]
    y1 = ys.min() + int((ys.max() - ys.min()) * frac)
    gs = [np.asarray(Image.alpha_composite(Image.new('RGBA', l.size, (237, 228, 211, 255)), l).convert('L'), float)[:y1]
          for l in lienzos]
    u = union[:y1]
    d = [float(np.abs(a - b)[u].mean()) for a, b in zip(gs, gs[1:])]
    return round(float(np.mean(d)), 1), [round(x, 1) for x in d]


def iou(lienzos, bucle):
    masc = [np.asarray(l)[:, :, 3] > 40 for l in lienzos]
    pares = list(zip(masc, masc[1:] + ([masc[0]] if bucle else [])))
    pasos = [round(1 - (p & q).sum() / max(1, (p | q).sum()), 3) for p, q in pares]
    return pasos, round(float(np.median(pasos)), 3)


def resumen(lienzos):
    q = [calidad(l) for l in lienzos]
    return {'detalle_mediana': round(float(np.median([x['detalle'] for x in q])), 1),
            'b_sombras_mediana': round(float(np.median([x['b_sombras'] for x in q])), 1),
            'alto_px': [x['alto_px'] for x in q], 'ancho_px': [x['ancho_px'] for x in q]}


# ------------------------------------------------------------------ cortes ------------------------------------------------------------------
def bustos(clave):
    personaje, filas, etiq = BUSTOS[clave]
    hoja = HOJAS / f'ep3-{clave}-hoja.png'
    piezas, W, H = componentes(hoja, len(etiq), filas)
    lienzos, tam, anc = registra(piezas, W, H, filas, 'suelo', 'abajo')
    pref = clave if clave.startswith(personaje) else f'{personaje}-{clave}'
    archivos = [guarda(l, EXP / 'expresiones/v7' / personaje / f'{pref}-{k:02d}-{e}.png')
                for k, (l, e) in enumerate(zip(lienzos, etiq), 1)]
    cc, ccs = cambio_cabeza(lienzos)
    medidas[clave] = {'tipo': 'expresiones', 'personaje': personaje, 'hoja': rel(hoja), 'cuadros': len(lienzos),
                      'tam': list(tam), 'ancla': anc, 'etiquetas': etiq, 'cambio_cabeza_media': cc,
                      'cambio_cabeza': ccs, **resumen(lienzos), 'archivos': archivos}
    return lienzos, etiq


def siluetas(clave):
    filas, etiq, quita = SILUETAS[clave]
    hoja = HOJAS / f'ep3-{clave}-hoja.png'
    piezas, _, _ = componentes(hoja, len(etiq), filas, une=0, quita=quita)
    archivos, lienzos = [], []
    for (b, _, _), e in zip(piezas, etiq):
        if e in RETOQUE_CABEZA:
            b = rellena_cabeza(b)
        im = Image.fromarray(b)
        lado = max(im.size) + 24
        l = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
        l.paste(im, ((lado - im.width) // 2, (lado - im.height) // 2))
        lienzos.append(l)
        archivos.append({'archivo': guarda(l, V5 / 'siluetas' / f'medallon-silueta-{e}.png'), 'tam': list(l.size)})
    medidas[clave] = {'tipo': 'siluetas', 'hoja': rel(hoja), 'cuadros': len(lienzos), 'etiquetas': etiq,
                      'descartados': list(quita), **resumen(lienzos), 'archivos': archivos}
    return lienzos, etiq


def rellena_cabeza(b, hasta=0.40):
    """Pinta del sepia de la silueta los huecos claros encerrados por la silueta cuyo centro cae en el `hasta` superior
    del medallón (la cabeza); no toca el cuello, las charreteras ni los papeles."""
    b = b.copy()
    rgb = b[:, :, :3].astype(float)
    lum = rgb @ np.array([0.299, 0.587, 0.114])
    oscuro = (lum < 110) & (b[:, :, 3] > 40)
    huecos = ndimage.binary_fill_holes(oscuro) & ~oscuro
    etiq, k = ndimage.label(huecos)
    color = np.median(rgb[oscuro], axis=0).astype('uint8')
    alto = b.shape[0]
    areas = ndimage.sum(huecos, etiq, range(1, k + 1))
    for i in range(1, k + 1):
        if areas[i - 1] > 0.02 * huecos.size:   # el fondo crema del disco (encerrado por el anillo) no se toca
            continue
        cy, _ = ndimage.center_of_mass(etiq == i)
        if cy < hasta * alto:
            b[etiq == i, :3] = color
    return b


def utileria(clave):
    etiq = UTILERIA[clave]
    hoja = HOJAS / f'ep3-{clave}-hoja.png'
    piezas, _, _ = componentes(hoja, len(etiq), 2, une=0, area_min_rel=0.05)
    lienzos, archivos = [], []
    for (b, _, _), e in zip(piezas, etiq):
        l = Image.fromarray(b)
        lienzos.append(l)
        archivos.append({'archivo': guarda(l, V5 / 'utileria' / f'{e}.png'), 'tam': list(l.size)})
    medidas[clave] = {'tipo': 'utileria', 'hoja': rel(hoja), 'cuadros': len(lienzos), 'etiquetas': etiq,
                      **resumen(lienzos), 'archivos': archivos}
    return lienzos, etiq


def fondo(clave):
    orig = HOJAS / f'ep3-{clave}.png'
    im = Image.open(orig).convert('RGB')
    destino = V5 / 'fondos' / f'{clave}.jpg'
    destino.parent.mkdir(parents=True, exist_ok=True)
    im.save(destino, quality=90)
    l = im.convert('RGBA')
    medidas[clave] = {'tipo': 'fondo', 'original': rel(orig), 'archivo': rel(destino), 'tam': list(im.size),
                      **resumen([l])}
    return [l], [clave.replace('fondo-', '')]


def referencia(tipo):
    nombre, d, patron = REF_EP1[tipo]
    fs = sorted(d.glob(patron))[:8]
    return (nombre, [Image.open(f).convert('RGBA') for f in fs], [f.stem[-14:] for f in fs])


def figuras(clave):
    n, filas, ax, ay, bucle, kw = FIGURAS[clave]
    hoja = HOJAS / f'ep3-{clave}-hoja.png'
    piezas, W, H = componentes(hoja, n, filas, **kw)
    lienzos, tam, anc = registra(piezas, W, H, filas, ax, ay)
    archivos = [guarda(l, EXP / 'figuras/v7' / clave / f'{clave}-{k:02d}.png') for k, l in enumerate(lienzos, 1)]
    pasos, med = iou(lienzos, bucle)
    medidas[clave] = {'tipo': 'figura', 'hoja': rel(hoja), 'cuadros': len(lienzos), 'tam': list(tam), 'fps': FPS,
                      'bucle': bucle, 'ancla': anc, 'espejo': 'por programa', 'paso_1_menos_iou': pasos,
                      'paso_mediana': med, **resumen(lienzos), 'archivos': archivos}
    gif(clave, lienzos, bucle)
    return lienzos, [f'{k:02d}' for k in range(1, len(lienzos) + 1)]


def gif(clave, lienzos, bucle):
    d = OUT / 'ep3-v5-ciclos'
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
    q = 80
    while True:
        im.convert('RGB').save(destino, quality=q, optimize=True)
        if destino.stat().st_size < 1_000_000 or q <= 40:
            break
        q -= 10


if __name__ == '__main__':
    pedidas = set(sys.argv[1:])
    quiere = lambda k: not pedidas or k in pedidas
    exp, cic = [], []
    for k in BUSTOS:
        if quiere(k) and (HOJAS / f'ep3-{k}-hoja.png').exists():
            exp.append((k, *bustos(k)))
    for k in SILUETAS:
        if quiere(k) and (HOJAS / f'ep3-{k}-hoja.png').exists():
            exp.append((k, *siluetas(k)))
    for k in FIGURAS:
        if quiere(k) and (HOJAS / f'ep3-{k}-hoja.png').exists():
            cic.append((k, *figuras(k)))
    uti = [(k, *utileria(k)) for k in UTILERIA if quiere(k) and (HOJAS / f'ep3-{k}-hoja.png').exists()]
    fon = [(k, *fondo(k)) for k in FONDOS if quiere(k) and (HOJAS / f'ep3-{k}.png').exists()]
    archivo = AQUI / 'medidas_v5.json'
    previas = json.loads(archivo.read_text(encoding='utf-8')) if archivo.exists() else {}
    previas.update(medidas)
    archivo.write_text(json.dumps(previas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    for nombre, filas, tipo in (('expresiones', exp, 'expresiones'), ('ciclos', cic, 'ciclos'),
                                ('utileria', uti, 'utileria'), ('fondos', fon, 'fondos')):
        if filas:
            contacto([referencia(tipo)] + filas, OUT / f'ep3-v5-{nombre}.jpg', alto=300 if tipo == 'fondos' else 170)
            reducida(OUT / f'ep3-v5-{nombre}.jpg', AQUI / f'contactos_v5_{nombre}.jpg')
    for k, m in medidas.items():
        print(k, m.get('cuadros'), m.get('tam'), 'det', m.get('detalle_mediana'), 'b*', m.get('b_sombras_mediana'),
              'cab', m.get('cambio_cabeza_media', ''), 'iou', m.get('paso_mediana', ''),
              'alto', min(m.get('alto_px', [0])), max(m.get('alto_px', [0])))
