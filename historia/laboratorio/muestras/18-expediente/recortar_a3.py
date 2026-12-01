"""Corta las hojas generadas en Higgsfield para el A3 del Ep. 1 (2026-12-01) en PNG separados.

Uso (desde historia/):  python3 laboratorio/muestras/18-expediente/recortar_a3.py
Lee las hojas guardadas (mascotas/gato-hoja-3, mascotas/cuervo-hoja-{3,4}, hojas/recortes-hoja-3 y
005…/higgsfield/siluetas-hoja-a3) y escribe cada pieza; además arma el medallón del viejo minero y los cuatro
cuadros del derrumbe al mismo tamaño (el intacto es bg-mina-interior.png reescalado). Requiere numpy, Pillow, scipy.
Mismo método que recortar_recursos.py: un componente conexo del alfa por pieza; las piezas chicas (brillos,
espinas del pescado) se pegan a la pieza grande más cercana. La sombra de papel de los recortes se descarta
(la pone Recorte.tsx).
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

P = Path(__file__).resolve().parents[3] / 'public'
E = P / 'compartido/imagenes/expediente'
H5 = P / 'videos/005-la-plata-y-el-mercurio/imagenes/higgsfield'


def guardar(a, destino):
    ys, xs = np.where(a[..., 3] > 0)
    a = a[max(ys.min() - 10, 0):ys.max() + 10, max(xs.min() - 10, 0):xs.max() + 10]
    destino.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(a).save(destino, optimize=True)
    print(destino.relative_to(P), a.shape[1], 'x', a.shape[0])


def piezas(hoja, destinos, opaco=200, minimo=2000, cerca=150, region=None, solo_mayor=False):
    """Componentes del alfa (> opaco) ordenados por x; los chicos van con el grande más cercano."""
    a = np.array(Image.open(hoja).convert('RGBA'))
    if region:
        y0, y1, x0, x1 = region
        b = np.zeros_like(a); b[y0:y1, x0:x1] = a[y0:y1, x0:x1]; a = b
    m = nd.binary_closing(a[..., 3] > opaco, np.ones((9, 9)))
    lab, n = nd.label(m)
    tam = nd.sum(m, lab, range(1, n + 1))
    grandes = [k + 1 for k in range(n) if tam[k] >= minimo]
    if solo_mayor:                      # la región corta una astilla de la pieza vecina: se descarta
        grandes = [int(np.argmax(tam)) + 1]
    chicos = [k + 1 for k in range(n) if tam[k] < minimo and not solo_mayor]
    dist = {g: nd.distance_transform_edt(lab != g) for g in grandes}
    grupo = {g: lab == g for g in grandes}
    for c in chicos:
        cm = lab == c
        d, g = min((dist[g][cm].min(), g) for g in grandes)
        if d <= cerca:
            grupo[g] |= cm
    orden = sorted(grandes, key=lambda g: np.where(grupo[g])[1].mean())
    assert len(orden) == len(destinos), (hoja, len(orden))
    for g, destino in zip(orden, destinos):
        mk = nd.binary_dilation(nd.binary_fill_holes(grupo[g]) | grupo[g], iterations=2)
        b = a.copy(); b[..., 3] = np.where(mk, b[..., 3], 0)
        guardar(b, destino)


# --- recortes de época (compartidos) ---
R3 = E / 'hojas/recortes-hoja-3.png'
piezas(R3, [E / 'recortes/llave-caja-real.png'], region=(0, 730, 0, 1640), solo_mayor=True)
piezas(R3, [E / 'recortes/pagare.png'], region=(700, 1520, 0, 1640), solo_mayor=True)
piezas(R3, [E / 'recortes/badana-azogue.png'], region=(0, 830, 1640, 2688), solo_mayor=True)
piezas(R3, [E / 'recortes/moneda-plata.png'], region=(830, 1520, 1640, 2688), solo_mayor=True)

# --- mascotas (compartidas) ---
G, C = E / 'mascotas/gato', E / 'mascotas/cuervo'
piezas(E / 'mascotas/gato-hoja-3.png',
       [G / 'gato-escondido.png', G / 'gato-asomado.png', G / 'gato-comiendo.png', G / 'gato-satisfecho.png'], minimo=20000)
piezas(E / 'mascotas/cuervo-hoja-3.png',
       [C / 'cuervo-moneda.png', C / 'cuervo-cono.png', C / 'cuervo-vuela-cono.png', C / 'cuervo-vuela-moneda.png'], minimo=20000)
piezas(E / 'mascotas/cuervo-hoja-4.png',
       [C / 'cuervo-vuela-arriba.png', C / 'cuervo-vuela-abajo.png', C / 'cuervo-aterriza.png', C / 'cuervo-llega-chinche.png'], minimo=20000)

# --- siluetas de pie (episodio) ---
S = H5 / 'siluetas'
piezas(H5 / 'siluetas-hoja-a3.png',
       [S / 'silueta-viejo-minero.png', S / 'silueta-tupac-amaru-de-pie.png',
        S / 'silueta-tres-empleados.png', S / 'silueta-intendente.png'])

# medallón del viejo minero, con el aro de las siluetas de la serie (busto de la silueta de pie)
aro = np.array(Image.open(P / 'videos/003-la-deuda-defraudada/imagenes/retratos/medallon-silueta-aguirre.png').convert('RGBA'))
fondo = np.median(aro[300:360, 120:200, :3].reshape(-1, 3), axis=0).astype(np.uint8)   # crema del disco, sin silueta
yy, xx = np.mgrid[0:1024, 0:1024]
cx = cy = 512
r_int = 452                                   # radio interior (dentro del filete doble)
disco = (xx - cx) ** 2 + (yy - cy) ** 2 < r_int ** 2
med = aro.copy(); med[disco, :3] = fondo
sil = Image.open(S / 'silueta-viejo-minero.png')
w, h = sil.size
busto = sil.crop((0, 0, w, int(h * 0.40)))    # sombrero, cabeza, hombros y poncho
escala = 800 / busto.size[0]
busto = busto.resize((int(busto.size[0] * escala), int(busto.size[1] * escala)), Image.LANCZOS)
capa = Image.new('RGBA', (1024, 1024)); capa.paste(busto, ((1024 - busto.size[0]) // 2 - 40, 1024 - busto.size[1] - 40), busto)
c = np.array(capa); c[..., 3] = np.where(disco, c[..., 3], 0)
out = Image.alpha_composite(Image.fromarray(med), Image.fromarray(c))
out.save(H5 / 'medallon-silueta-viejo-minero.png', optimize=True)
print('medallon-silueta-viejo-minero.png')

# --- derrumbe de 1786: los cuatro cuadros al mismo tamaño (2688 x 1520) ---
Image.open(H5 / 'bg-mina-interior.png').convert('RGB').resize((2688, 1520), Image.LANCZOS).save(H5 / 'derrumbe-1-intacta.png', optimize=True)
print('derrumbe-1-intacta.png')
