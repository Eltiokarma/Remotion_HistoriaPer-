"""Ep. 2 v8 · las piezas que faltaban (recursos_v8.md): siluetas del abogado de la Corona, Olmedo y Paredes, el recorte
del periódico de 1823 y los sombreros de papel del consignatario.

Desde historia/:  python3 videos/002-saqueo-patriota/recortar_v8.py
Mismo método que `recortar_v7.py` (importa sin tocarlo el `recortar_v7.py` del Ep. 1): componentes conexos del alfa,
ordenados por fila y columna. Los medallones van a un lienzo cuadrado centrado; los recortes, al tamaño de su mancha.
  · hojas originales → `videos/002…/imagenes/higgsfield/v8/hojas/`
  · piezas → `videos/002…/imagenes/higgsfield/v8/`
Escribe medidas_v8.json y la hoja de contactos out/cuadros/ep2-v8.jpg (copia liviana: contactos_v8.jpg).
Todo lo de public/ va a R2, no a git.
"""
import importlib.util
import json
from pathlib import Path
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
AQUI = Path(__file__).parent
_spec = importlib.util.spec_from_file_location('v7ep1', AQUI.parent / '005-la-plata-y-el-mercurio' / 'recortar_v7.py')
v7 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(v7)
componentes, guarda, rel, contacto, P, OUT = v7.componentes, v7.guarda, v7.rel, v7.contacto, v7.P, v7.OUT

H8 = P / 'videos/002-saqueo-patriota/imagenes/higgsfield/v8'
HOJAS = H8 / 'hojas'

# hoja: (filas, nombres de pieza en orden de lectura, None = se descarta, medallón cuadrado o no)
CATALOGO = {
    'sil-ep2-v8-hoja.png': (2, ['medallon-silueta-abogado-corona-erguido', 'medallon-silueta-abogado-corona-dictamina',
                                'medallon-silueta-olmedo-escribe', 'medallon-silueta-olmedo-denuncia',
                                'medallon-silueta-paredes-escribe', 'medallon-silueta-paredes-denuncia'], True),
    # El recorte de periódico de esta hoja se descarta: su viñeta trae una torre como la del Big Ben (anacronismo).
    'vox-ep2-v8-hoja.png': (2, [None, 'sombrero-papel-grande', 'sombrero-papel-chico', 'sombreros-papel-apilados'], False),
    'vox-ep2-v8-periodico-hoja.png': (1, ['recorte-lincolns-sun-1823', 'recorte-periodico-1823-corto'], False),
}

medidas = {}


def corta(hoja, filas, nombres, medallon):
    piezas, _, _ = componentes(HOJAS / hoja, len(nombres), filas, une=0)
    lienzos, etiq, archivos = [], [], []
    for (b, _, _), nombre in zip(piezas, nombres):
        im = Image.fromarray(b)
        if nombre is None:
            continue
        if medallon:
            lado = max(im.size) + 24
            l = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
            l.paste(im, ((lado - im.width) // 2, (lado - im.height) // 2))
            im = l
        archivos.append({'archivo': guarda(im, H8 / f'{nombre}.png'), 'tam': list(im.size)})
        lienzos.append(im)
        etiq.append(nombre.replace('medallon-silueta-', ''))
    medidas[hoja] = {'hoja': rel(HOJAS / hoja), 'piezas': len(archivos), 'archivos': archivos}
    return lienzos, etiq


if __name__ == '__main__':
    filas = [(hoja.replace('-hoja.png', ''), *corta(hoja, *spec)) for hoja, spec in CATALOGO.items()]
    (AQUI / 'medidas_v8.json').write_text(json.dumps(medidas, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    OUT.mkdir(parents=True, exist_ok=True)
    contacto(filas, OUT / 'ep2-v8.jpg')
    im = Image.open(OUT / 'ep2-v8.jpg')
    if im.width > 1600:
        im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.convert('RGB').save(AQUI / 'contactos_v8.jpg', quality=80, optimize=True)
    for k, m in medidas.items():
        print(k, m['piezas'], [a['tam'] for a in m['archivos']])
