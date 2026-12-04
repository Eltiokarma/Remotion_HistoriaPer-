"""Ep. 2 v9 · el cierre (recursos_v9.md): ciclos nuevos de las mascotas como figuras v7 y el documento de la ley de 1850.

Desde historia/:  python3 videos/002-saqueo-patriota/recortar_v9.py [accion ...]
Corta las hojas de Higgsfield (`…/mascotas/hojas-v9/*.png`, una acción por hoja, cuadrícula de 6 × 2) con el mismo método
que los ciclos v6 del Ep. 1 (importa sin tocarlo `recortar_ciclos_v6.py`: componentes conexos del alfa, ancla, área del
ojo). Cada acción queda en un lienzo común, registrada a su punto de apoyo, a la talla de los ciclos v6 de su mascota
(igualada por el área del ojo), y se guarda donde la lee `ciclo()` del animatic (`scripts/riel_piezas.py`, cuadros_figura):
    public/compartido/imagenes/expediente/figuras/v7/<accion>-<lado>/<accion>-<lado>-NN.png
con su espejo por programa. Pruebas a ojo en out/mascotas/ (GIF a 12 c/s, tira, cebolla) y la hoja de contacto
contactos_v9.jpg en esta carpeta. Medidas en medidas_v9.json. Todo lo de public/ va a R2, no a git.
"""
import importlib.util
import json
import sys
from pathlib import Path
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
AQUI = Path(__file__).parent
_spec = importlib.util.spec_from_file_location('v6', AQUI.parent / '005-la-plata-y-el-mercurio' / 'recortar_ciclos_v6.py')
v6 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(v6)

P = Path('public')
M = P / 'compartido/imagenes/expediente/mascotas'
HOJAS = M / 'hojas-v9'
FIG = P / 'compartido/imagenes/expediente/figuras/v7'
OJO_V6 = {'gato': 2312.0, 'cuervo': 1034.0}     # mediana del área del ojo en gato-camina y cuervo-camina v6 (medidas_ciclos_v6.json)

# accion: hoja, mascota, cuadros, ancla x/y, (lado de la hoja, lado espejado), job, créditos, nota
ACCIONES = {
    'gato-cuatro-patas': dict(hoja='gato-cuatro-patas.png', mascota='gato', n=12, ax='masa', ay='abajo', lados=('der', 'izq'),
                              job='299254f1-0296-40cc-a37c-bd3b65908a4f', creditos=3.25, nota='paso en cuatro patas, en el sitio; mira hacia el lado del nombre'),
    'gato-sigilo': dict(hoja='gato-sigilo.png', mascota='gato', n=12, ax='cabeza', ay='abajo', lados=('der', 'izq'),
                        job='2442337a-c8c1-445b-8eb9-48356631ff24', creditos=6.5, nota='paso bípedo de ratero: rodilla hasta el pecho (03-04 y 09-10), pisa en puntas, agachado; hecho a la segunda (68884e9f-…, descartada: levantaba poco las piernas)'),
    'gato-arrastra-bolsa': dict(hoja='gato-arrastra-bolsa.png', mascota='gato', n=12, ax='masa', ay='abajo', lados=('der', 'izq'),
                                job='16547403-0933-432a-9ee6-08e932e7de35', creditos=3.25, nota='en cuatro patas, jala la bolsa con los dientes; la bolsa va detrás'),
    'cuervo-arrastra-bolsa': dict(hoja='cuervo-arrastra-bolsa.png', mascota='cuervo', n=12, ax='masa', ay='abajo', lados=('der', 'izq'),
                                  job='1505feec-8834-41a5-9b03-b9eb6a6ec6c5', creditos=3.25,
                                  nota='camina de espaldas: en «-der» mira a la izquierda (a la bolsa) y avanza hacia la derecha'),
}


def accion(nombre, hoja, mascota, n, ax, ay, lados, margen=10, **_):
    piezas, W, H = v6.componentes(HOJAS / hoja, n, 2)
    cols = n // 2
    ojos = [v6.ojo(b, mascota) for b, _, _ in piezas]
    ref = float(np.median([o for o in ojos if o]))
    glob = (OJO_V6[mascota] / ref) ** 0.5
    cuadros, factores = [], []
    for i, ((b, (x0, y0, _, _), solo), o) in enumerate(zip(piezas, ojos)):
        f = (ref / o) ** 0.5 if o else 1.0
        if not 0.88 <= f <= 1.14 or abs(f - 1) <= 0.015:
            f = 1.0
        factores.append(round(f, 3))
        f *= glob
        im = Image.fromarray(b).resize((round(b.shape[1] * f), round(b.shape[0] * f)), Image.LANCZOS)
        solo = np.array(Image.fromarray(solo).resize(im.size, Image.NEAREST))
        cuadros.append((im, v6.ancla(solo, ax, 'x'), v6.ancla(solo, ay, 'y')))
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
    archivos = []
    for lado, voltea in ((lados[0], False), (lados[1], True)):
        carpeta = FIG / f'{nombre}-{lado}'
        carpeta.mkdir(parents=True, exist_ok=True)
        for k, l in enumerate(lienzos, 1):
            d = carpeta / f'{nombre}-{lado}-{k:02d}.png'
            (l.transpose(Image.FLIP_LEFT_RIGHT) if voltea else l).save(d, optimize=True)
            archivos.append(str(d.relative_to(P)))
    masc = [np.array(l)[:, :, 3] > 40 for l in lienzos]
    pasos = [round(1 - (p & q).sum() / max(1, (p | q).sum()), 3) for p, q in zip(masc, masc[1:] + masc[:1])]
    med = float(np.median(pasos))
    ojos2 = [v6.ojo(np.array(l), mascota) for l in lienzos]
    vistos = [o for o in ojos2 if o]
    v6.prueba(nombre[len(mascota) + 1:], mascota, lienzos, True)     # out/mascotas/<mascota>-<accion>.gif, -tira.png, -cebolla.png
    ancla_px = [int(round(izq)) + margen, int(round(arr)) + margen]
    return lienzos, {
        'mascota': mascota, 'hoja': str((HOJAS / hoja).relative_to(P)), 'cuadros': len(lienzos), 'lados': list(lados), 'tam': list(tam),
        'bucle': True, 'fps': 12, 'ancla': {'x': ax, 'y': ay, 'px': ancla_px, 'relativa': [round(ancla_px[0] / tam[0], 4), round(ancla_px[1] / tam[1], 4)]},
        'factor_global': round(glob, 3), 'factor_por_cuadro': factores, 'ojo_px': ojos2,
        'ojo_cv': round(float(np.std(vistos) / np.mean(vistos)), 3) if vistos else None,
        'alto_px': [int(np.ptp(np.where(m.any(1))[0]) + 1) for m in masc], 'ancho_px': [int(np.ptp(np.where(m.any(0))[0]) + 1) for m in masc],
        'paso_1_menos_iou': pasos, 'paso_mediana': round(med, 3), 'saltos_tras_cuadro': [k + 1 for k, s in enumerate(pasos) if s > max(2 * med, med + 0.15)],
        'archivos': archivos,
    }


def contacto(filas, destino):
    """Una fila por acción: los 12 cuadros sobre papel, a 220 px de alto, con la línea de apoyo en rojo."""
    alto, sep = 220, 8
    anchos = [round(l[0].width * alto / l[0].height) for l, _ in filas]
    W = max(a * 12 + sep * 13 for a in anchos)
    hoja = Image.new('RGB', (W, (alto + sep) * len(filas) + sep), (232, 222, 200))
    for r, ((lienzos, m), a) in enumerate(zip(filas, anchos)):
        y = sep + r * (alto + sep)
        ya = y + round(m['ancla']['relativa'][1] * alto)
        for k, l in enumerate(lienzos):
            x = sep + k * (a + sep)
            hoja.paste(l.resize((a, alto), Image.LANCZOS), (x, y), l.resize((a, alto), Image.LANCZOS))
            hoja.paste((178, 38, 30), (x, ya, x + a, ya + 1))
    hoja.save(destino, quality=82, optimize=True)


if __name__ == '__main__':
    archivo = AQUI / 'medidas_v9.json'
    medidas = json.loads(archivo.read_text(encoding='utf-8')) if archivo.exists() else {}
    filas = []
    for clave in (sys.argv[1:] or ACCIONES):
        kw = ACCIONES[clave]
        lienzos, m = accion(clave, **kw)
        medidas[clave] = {**m, 'job': kw['job'], 'creditos': kw['creditos'], 'nota': kw['nota']}
        filas.append((lienzos, m))
        print(f"{clave}: {m['cuadros']} cuadros {m['tam']} · ancla {m['ancla']['px']} · ojo cv {m['ojo_cv']} · global {m['factor_global']} · paso {m['paso_mediana']} · saltos {m['saltos_tras_cuadro']}")
    archivo.write_text(json.dumps(medidas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    if not sys.argv[1:]:
        contacto(filas, AQUI / 'contactos_v9.jpg')
