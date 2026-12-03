"""Ep. 1 · ciclos v6 de las mascotas (nota de Gerson al A5, 2026-12-03: «más cuadros todavía»).

Desde historia/:  python3 videos/005-la-plata-y-el-mercurio/recortar_ciclos_v6.py [accion ...]
Corta las hojas de Higgsfield (`…/mascotas/hojas-v6/*.png`, una acción por hoja, cuadrícula de 8 × 2 o de 4 × 2)
en cuadros sin fondo, todos en un lienzo del MISMO tamaño y registrados al mismo punto de apoyo, y los guarda en
`…/mascotas/{gato,cuervo}/ciclos/v6/` como `mascota-accion[-lado]-NN.png` (NN de dos cifras). No toca los ciclos v5.

Control de calidad por programa (queda en medidas_ciclos_v6.json):
  · tamaño: el área del ojo (cuervo: la mancha blanca compacta; gato: la mancha ocre mayor) y el alto de la pieza,
    cuadro a cuadro; con `escala` se iguala cada cuadro a la mediana (solo si la corrección es chica);
  · registro: el ancla de cada cuadro cae en el mismo píxel del lienzo;
  · salto: 1 − IoU del alfa entre cuadros vecinos; un paso de más del doble de la mediana se marca.
Y a ojo: `out/mascotas/<accion>.gif` (12 fps, sobre papel y sobre tinta) y `out/mascotas/<accion>-tira.png`.
Requiere numpy, Pillow y scipy.
"""
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
P = Path('public')
M = P / 'compartido/imagenes/expediente/mascotas'
HOJAS = M / 'hojas-v6'
AQUI = Path(__file__).parent
SALIDA = Path('out/mascotas')
FPS = 12


def componentes(hoja, n, filas, alfa_min=40, une=6, quita=(), area_min_rel=0.25):
    """n piezas RGBA ordenadas por fila y por x. Las n mayores son los cuadros; lo suelto (una galleta en el aire,
    una gota, una línea de susto) se pega al cuadro más cercano. `quita`: índices (de 0) que se descartan después."""
    a = np.array(Image.open(hoja).convert('RGBA'))
    m = a[:, :, 3] > alfa_min
    etiq, k = ndimage.label(ndimage.binary_dilation(m, iterations=une) if une else m)
    area = ndimage.sum(m, etiq, range(1, k + 1))
    orden = np.argsort(area)[::-1]
    total = n + len(quita)
    assert k >= total, f'{hoja}: {k} piezas, se esperaban {total}'
    grandes = [int(o) + 1 for o in orden[:total]]
    assert area[grandes[-1] - 1] > area_min_rel * area[grandes[0] - 1], f'{hoja}: la pieza {total} es demasiado chica; ¿se tocan dos cuadros?'
    nucleo = np.isin(etiq, grandes)
    iy, ix = ndimage.distance_transform_edt(~nucleo, return_distances=False, return_indices=True)
    cerca = etiq[iy, ix]
    # lo suelto va con el cuadro de SU celda (la moneda delante del cuervo no es del cuervo siguiente); si no, con el más cercano
    cw, ch = a.shape[1] / (total // filas), a.shape[0] / filas
    celda_de = {}
    centros = ndimage.center_of_mass(m, etiq, range(1, k + 1))
    for g in grandes:
        cy, cx = centros[g - 1]
        celda_de[(int(cx // cw), int(cy // ch))] = g
    destino = np.arange(k + 1)
    for s in range(1, k + 1):
        if s in grandes or area[s - 1] < 30:
            continue
        cy, cx = centros[s - 1]
        destino[s] = celda_de.get((int(cx // cw), int(cy // ch)), 0)
    suelto = m & ~nucleo
    cerca = np.where(suelto & (destino[etiq] > 0), destino[etiq], cerca)
    principal = nucleo & m
    etiq = np.where(m, cerca, 0)
    alto_fila = a.shape[0] / filas
    cajas = []
    for g in grandes:
        ys, xs = np.where(etiq == g)
        cajas.append((g, xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    cyn = {g: ndimage.center_of_mass(nucleo & (cerca == g) & m) for g in grandes}
    cajas.sort(key=lambda c: (int(cyn[c[0]][0] // alto_fila), cyn[c[0]][1]))
    cajas = [c for i, c in enumerate(cajas) if i not in quita]
    piezas = []
    for i, (g, x0, y0, x1, y1) in enumerate(cajas):
        b = a[y0:y1, x0:x1].copy()
        b[:, :, 3] = np.where(etiq[y0:y1, x0:x1] == g, b[:, :, 3], 0)
        # `solo`: la mascota sin lo suelto (moneda, pescado); las anclas se miden ahí
        piezas.append((b, (x0, y0, x1, y1), principal[y0:y1, x0:x1] & (etiq[y0:y1, x0:x1] == g)))
    return piezas, a.shape[1], a.shape[0]


def ojo(b, mascota):
    """Área (px) de la mancha del ojo: sirve de regla para el tamaño, porque no cambia con la pose."""
    r, g, bl, al = (b[:, :, i].astype(int) for i in range(4))
    if mascota == 'cuervo':
        m = (r > 205) & (g > 205) & (bl > 190) & (al > 200)
        m = ndimage.binary_opening(m, iterations=5)
    else:
        m = (r > 170) & (g > 110) & (g < 200) & (bl < 90) & (al > 200)
        m = ndimage.binary_opening(m, iterations=2)
    etiq, k = ndimage.label(m)
    if not k:
        return 0
    return int(ndimage.sum(m, etiq, range(1, k + 1)).max())


def ancla(alfa, modo, eje, celda=None):
    """Coordenada del ancla dentro de la pieza. `alfa` = máscara de la mascota sola (sin lo suelto)."""
    ys, xs = np.where(alfa)
    y0, x0 = ys.min(), xs.min()
    ys, xs = ys - y0, xs - x0
    h, w = ys.max() + 1, xs.max() + 1
    return (x0 if eje == 'x' else y0) + _ancla(xs, ys, w, h, modo, eje, None if celda is None else celda - (x0 if eje == 'x' else y0))


def _ancla(xs, ys, w, h, modo, eje, celda):
    v, lado = (xs, w) if eje == 'x' else (ys, h)
    if modo in ('izq', 'arriba'):
        return 0.0
    if modo in ('der', 'abajo'):
        return float(lado)
    if modo == 'centro':
        return lado / 2
    if modo == 'masa':
        return float(v.mean())
    if modo == 'cuerpo':        # centro de masa del 60 % inferior: quieto cuando solo se mueven el cuello y la cabeza
        return float(v[ys > 0.4 * h].mean())
    if modo == 'cabeza':        # centro de masa del 40 % superior: no se mueve con las patas ni la cola
        return float(v[ys < 0.4 * h].mean())
    if modo == 'suelo':         # lo que toca el suelo (3 % inferior): las garras, sin la cola ni el pico que se agacha
        return float(v[ys > h - max(8, 0.03 * h)].mean())
    if modo == 'pies':          # centro de masa del 12 % inferior
        return float(v[ys > 0.88 * h].mean())
    if modo == 'pico_izq':      # la punta del pico cuando mira a la izquierda
        return float(xs.min()) if eje == 'x' else float(ys[xs <= xs.min() + 6].mean())
    if modo == 'pico_der':
        return float(xs.max()) if eje == 'x' else float(ys[xs >= xs.max() - 6].mean())
    if modo == 'celda':         # la posición que le dio el modelo dentro de su celda
        return celda
    raise ValueError(modo)


def accion(nombre, hoja, mascota, n, filas, ax, ay, espejo=None, escala=None, bucle=True, margen=10, sub=None,
           descarta=(), nombre_lado=None, aire=(), sube=None, baja=None, global_=1.0, nota=None, **kw):
    """Corta, registra, mide y guarda una acción. `espejo` = (lado_original, lado_espejo). `escala` = 'ojo' | 'alto' | None.
    `sub` = (i0, i1) usa solo esos cuadros de la hoja (acciones que comparten hoja). `descarta` = cuadros (de 1) que
    no se guardan (intermedios que fallaron la revisión a ojo).
    `aire` = tramos (k0, k1), de 1 e inclusivos, en que la mascota no pisa: ahí vale la posición que le dio el modelo en su
    celda, corrida para que empalme con el cuadro en tierra vecino. `sube` / `baja` = tramo en que la altura (el pico, o la
    cabeza) no puede retroceder. `global_` = factor para igualar el tamaño de esta acción con las demás de la mascota."""
    piezas, W, H = componentes(HOJAS / hoja, kw.pop('total', n), filas, **kw)
    cols = len(piezas) // filas
    indices = list(range(len(piezas)))[slice(*sub)] if sub else list(range(len(piezas)))
    indices = [i for k, i in enumerate(indices, 1) if k not in descarta]
    ojos = [ojo(piezas[i][0], mascota) for i in indices]
    altos = [piezas[i][0].shape[0] for i in indices]
    ref = float(np.median([o for o in ojos if o] or [1]))
    cuadros, factores = [], []
    en_aire = lambda k: any(a0 <= k <= a1 for a0, a1 in aire)
    for k, (i, o, al) in enumerate(zip(indices, ojos, altos), 1):
        b, (x0, y0, x1, y1), solo = piezas[i]
        f = 1.0
        if escala == 'ojo' and o:
            f = (ref / o) ** 0.5
        elif escala == 'alto':
            f = float(np.median(altos)) / al
        if not 0.88 <= f <= 1.14:   # una corrección grande no es de tamaño: es otra pose (ojo tapado, agachado)
            f = 1.0
        im = Image.fromarray(b)
        if abs(f - 1) <= 0.015:
            f = 1.0
        factores.append(round(f, 3))
        f *= global_
        if f != 1.0:
            im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)
            solo = np.array(Image.fromarray(solo).resize(im.size, Image.NEAREST))
        cx = ((W / cols) * (i % cols + 0.5) - x0) * f
        cy = ((H / filas) * (i // cols + 0.5) - y0) * f
        cuadros.append([im, ancla(solo, ax, 'x', cx), ancla(solo, ay, 'y', cy), cx, cy, solo])
    # cuadros en el aire: posición de la celda, empalmada con el cuadro en tierra más cercano
    if aire:
        tierra = [k for k in range(1, len(cuadros) + 1) if not en_aire(k)]
        for k in range(1, len(cuadros) + 1):
            if en_aire(k):
                t = cuadros[min(tierra, key=lambda q: (abs(q - k), q > k)) - 1]
                c = cuadros[k - 1]
                c[1], c[2] = c[3] + (t[1] - t[3]), c[4] + (t[2] - t[4])
    for tramo, signo in ((sube, 1), (baja, -1)):
        if tramo:   # la altura de la cabeza (40 % superior de la mascota) no retrocede
            prev = None
            for k in range(tramo[0], tramo[1] + 1):
                c = cuadros[k - 1]
                ys = np.where(c[5])[0]
                cab = float(ys[ys < ys.min() + 0.4 * (np.ptp(ys) + 1)].mean()) - c[2]
                if prev is not None and signo * (cab - prev) > 0:
                    c[2] += cab - prev
                    cab = prev
                prev = cab
    cuadros = [tuple(c[:3]) for c in cuadros]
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
    carpeta = M / mascota / 'ciclos/v6'
    carpeta.mkdir(parents=True, exist_ok=True)
    lados = [(espejo[0], False), (espejo[1], True)] if espejo else [(nombre_lado, False)]
    archivos = []
    for lado, voltea in lados:
        for k, l in enumerate(lienzos, 1):
            d = carpeta / (f'{mascota}-{nombre}-{lado}-{k:02d}.png' if lado else f'{mascota}-{nombre}-{k:02d}.png')
            (l.transpose(Image.FLIP_LEFT_RIGHT) if voltea else l).save(d, optimize=True)
            archivos.append(str(d.relative_to(P)))
    # --- medidas ---
    masc = [np.array(l)[:, :, 3] > 40 for l in lienzos]
    pares = list(zip(masc, masc[1:] + ([masc[0]] if bucle else [])))
    pasos = [round(1 - (p & q).sum() / max(1, (p | q).sum()), 3) for p, q in pares]
    med = float(np.median(pasos))
    saltos = [k + 1 for k, s in enumerate(pasos) if s > max(2 * med, med + 0.15)]
    ojos2 = [ojo(np.array(l), mascota) for l in lienzos]
    vistos = [o for o in ojos2 if o]
    cv = float(np.std(vistos) / np.mean(vistos)) if vistos else None
    ancla_px = [int(round(izq)) + margen, int(round(arr)) + margen]
    medida = {
        'mascota': mascota, 'hoja': str((HOJAS / hoja).relative_to(P)), 'carpeta': str(carpeta.relative_to(P)),
        'cuadros': len(lienzos), 'lados': [l for l, _ in lados if l], 'tam': list(tam), 'bucle': bucle, 'fps': FPS,
        'ancla': {'x': ax, 'y': ay, 'px': ancla_px, 'relativa': [round(ancla_px[0] / tam[0], 4), round(ancla_px[1] / tam[1], 4)]},
        'escala': escala, 'factor_por_cuadro': factores, 'factor_global': global_, 'aire': [list(a) for a in aire], 'nota': nota,
        'alto_px': [int(np.ptp(np.where(m.any(1))[0]) + 1) for m in masc],
        'ancho_px': [int(np.ptp(np.where(m.any(0))[0]) + 1) for m in masc],
        'ojo_px': ojos2, 'ojo_cv': None if cv is None else round(cv, 3),
        'paso_1_menos_iou': pasos, 'paso_mediana': round(med, 3), 'saltos_tras_cuadro': saltos,
        'descartados': list(descarta), 'archivos': archivos,
    }
    prueba(nombre, mascota, lienzos, bucle)
    return medida


def prueba(nombre, mascota, lienzos, bucle):
    """GIF a 12 fps (mitad sobre papel, mitad sobre tinta) y tira de cuadros consecutivos para mirarla."""
    SALIDA.mkdir(parents=True, exist_ok=True)
    w, h = lienzos[0].size
    e = min(1.0, 360 / h)
    tw, th = round(w * e), round(h * e)
    chicos = [l.resize((tw, th), Image.LANCZOS) for l in lienzos]
    cuadros = []
    for c in chicos:
        f = Image.new('RGBA', (tw * 2, th), (232, 222, 200, 255))
        f.paste(Image.new('RGBA', (tw, th), (38, 34, 30, 255)), (tw, 0))
        f.alpha_composite(c, (0, 0))
        f.alpha_composite(c, (tw, 0))
        cuadros.append(f.convert('RGB'))
    rep = cuadros * (3 if bucle else 1) + ([] if bucle else [cuadros[-1]] * 6)
    rep[0].save(SALIDA / f'{mascota}-{nombre}.gif', save_all=True, append_images=rep[1:], duration=round(1000 / FPS), loop=0)
    cols = min(8, len(chicos))
    fil = -(-len(chicos) // cols)
    tira = Image.new('RGBA', (tw * cols, th * fil), (150, 150, 150, 255))
    for k, c in enumerate(chicos):
        x, y = (k % cols) * tw, (k // cols) * th
        if (k + k // cols) % 2:
            tira.paste(Image.new('RGBA', (tw, th), (170, 170, 170, 255)), (x, y))
        tira.alpha_composite(c, (x, y))
    tira.convert('RGB').save(SALIDA / f'{mascota}-{nombre}-tira.png')
    # cebolla: todos los cuadros encimados; si el registro es bueno, lo fijo (cabeza, pies) se ve nítido
    ceb = np.zeros((th, tw), float)
    for c in chicos:
        ceb += np.array(c)[:, :, 3] / 255
    Image.fromarray((255 - ceb / len(chicos) * 255).astype('uint8')).save(SALIDA / f'{mascota}-{nombre}-cebolla.png')


# ------------------------------------------------------------------ acciones ------------------------------------------------------------------
ACCIONES = {}


def registra(clave, **kw):
    ACCIONES[clave] = kw


exec((AQUI / 'ciclos_v6_acciones.py').read_text(encoding='utf-8'))

if __name__ == '__main__':
    archivo = AQUI / 'medidas_ciclos_v6.json'
    medidas = json.loads(archivo.read_text(encoding='utf-8')) if archivo.exists() else {}
    for clave in (sys.argv[1:] or ACCIONES):
        kw = dict(ACCIONES[clave])
        job, creditos = kw.pop('job'), kw.pop('creditos')
        medidas[clave] = {'accion': kw['nombre'], **accion(kw.pop('nombre'), **kw), 'job': job, 'creditos': creditos}
        m = medidas[clave]
        print(f"{clave}: {m['cuadros']} cuadros {m['tam']} · ojo cv {m['ojo_cv']} · paso {m['paso_mediana']} · saltos {m['saltos_tras_cuadro']}")
    archivo.write_text(json.dumps(medidas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
