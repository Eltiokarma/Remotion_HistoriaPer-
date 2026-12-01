"""Recorta en PNG separados las hojas generadas en Higgsfield para el expediente (muestra 18).

Uso (desde historia/):  python3 laboratorio/muestras/18-expediente/recortar_recursos.py
Lee las hojas de public/compartido/imagenes/expediente/{mascotas,hojas} y escribe cada pieza
en mascotas/gato, mascotas/cuervo, recortes/, corcho/chinches, corcho/papeles; además el
corcho entonado (corcho/corcho-fondo.jpg y -1920.jpg). Requiere numpy, Pillow y scipy.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage as nd

R = Path(__file__).resolve().parents[3] / 'public/compartido/imagenes/expediente'


def guardar(a, destino):
    ys, xs = np.where(a[..., 3] > 0)
    a = a[max(ys.min() - 10, 0):ys.max() + 10, max(xs.min() - 10, 0):xs.max() + 10]
    destino.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(a).save(destino, optimize=True)


def por_componentes(hoja, carpeta, nombres, umbral=16, cierre=15):
    """Una pieza por componente conexo del alfa, ordenadas por fila (tercios) y luego por x."""
    a = np.array(Image.open(hoja).convert('RGBA'))
    m = nd.binary_fill_holes(nd.binary_closing(a[..., 3] > umbral, np.ones((cierre, cierre))))
    lab, n = nd.label(m)
    objs = nd.find_objects(lab)
    tam = nd.sum(m, lab, range(1, n + 1))
    ids = [i for i in range(n) if tam[i] > 0.004 * m.size]
    H = m.shape[0]
    ids.sort(key=lambda i: (round((objs[i][0].start + objs[i][0].stop) / 2 / (H / 3)),
                            (objs[i][1].start + objs[i][1].stop) / 2))
    assert len(ids) == len(nombres), (hoja, len(ids))
    for nombre, i in zip(nombres, ids):
        b = a.copy(); b[..., 3] = np.where(lab == i + 1, b[..., 3], 0)
        guardar(b, carpeta / f'{nombre}.png')


def por_region(hoja, carpeta, regiones):
    """Para hojas donde los bordes blancos de dos recortes se tocan: región fija + componente mayor."""
    a = np.array(Image.open(hoja).convert('RGBA'))
    for nombre, (y0, y1, x0, x1) in regiones.items():
        b = np.zeros_like(a); b[y0:y1, x0:x1] = a[y0:y1, x0:x1]
        m = nd.binary_closing(b[..., 3] > 16, np.ones((5, 5)))
        lab, n = nd.label(m)
        k = np.argmax(nd.sum(m, lab, range(1, n + 1))) + 1
        b[..., 3] = np.where(lab == k, b[..., 3], 0)
        guardar(b, carpeta / f'{nombre}.png')


por_componentes(R / 'mascotas/gato-hoja.png', R / 'mascotas/gato',
                ['gato-frente', 'gato-perfil', 'gato-tranquilo', 'gato-robando', 'gato-sorprendido'])
por_componentes(R / 'mascotas/cuervo-hoja.png', R / 'mascotas/cuervo',
                ['cuervo-frente', 'cuervo-perfil', 'cuervo-posado', 'cuervo-ladeado', 'cuervo-galleta'])
por_componentes(R / 'hojas/recortes-hoja-2.png', R / 'recortes',
                ['bolsa-monedas', 'exclamacion', 'lupa', 'apreton-manos', 'cadena-oro', 'lentes-oscuros'])
por_componentes(R / 'hojas/chinches-hoja.png', R / 'corcho/chinches',
                ['chinche-ocre', 'chinche-verde', 'chinche-azul', 'chinche-crema', 'chinche-negra', 'chinche-roja'])
por_componentes(R / 'hojas/papeles-hoja.png', R / 'corcho/papeles', ['cartulina-a', 'cartulina-b', 'nota-amarilla'])
# hoja 1 (2688×1520): el frasco y el reloj se tocan por el borde blanco; corte en y = 773
por_region(R / 'hojas/recortes-hoja-1.png', R / 'recortes', {
    'barra-plata': (0, 760, 0, 1300),
    'sello-lacre': (760, 1520, 0, 800),
    'pluma-tintero': (380, 1520, 800, 1600),
    'frasco-azogue': (0, 773, 1600, 2688),
    'reloj-bolsillo': (773, 1520, 1600, 2688),
})

# corcho: el original sale naranja y saturado; se baja color y brillo y se agrega grano con semilla
im = Image.open(R / 'corcho/corcho-original.png').convert('RGB')
im = ImageEnhance.Contrast(ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(0.62)).enhance(0.86)).enhance(1.12)
a = np.asarray(im).astype(np.float32) + np.random.default_rng(18).normal(0, 6, im.size[::-1])[..., None]
im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
im.save(R / 'corcho/corcho-fondo.jpg', quality=90)
im.resize((1920, 1080), Image.LANCZOS).save(R / 'corcho/corcho-fondo-1920.jpg', quality=90)
print('listo')
