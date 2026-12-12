#!/usr/bin/env python3
"""V1 · la tira del Ep. 3 fusionado: una miniatura en grises (360 × 203) por párrafo del guion y una hoja JPG por acto.

Uso (desde historia/):  python3 videos/003-la-deuda-defraudada/flujo/vueltas/V1-episodio/tira/armar_tira.py

- Lee los párrafos de voz de `guion-fusion-v1.md` (bloque **VO** de cada escena; un párrafo = un bloque separado por
  línea en blanco) y cuenta palabras como `contar.py` de Texto (sin comentarios ni marcas entre corchetes).
- Tiempo estimado por párrafo = palabras × 0,478 s + respiros de montaje anotados + [SILENCIO].
- Las piezas se leen de `public/` tal como las deja la bajada de R2 (no se copian aquí). Lo que no existe se dibuja como
  boceto: contorno discontinuo, trama y su nombre.
- Coordenadas de la composición en el espacio 1920 × 1080 (rejilla de tercios de `historia/CLAUDE.md` §5:
  x 96 · 640 · 960 · 1280 · 1824; y 140 · 360 · 540 · 720 · 984), escaladas a la miniatura.
- Convención de grises: tinta negra gruesa con borde de papel = rojo del corrector; trazo gris discontinuo = ocre;
  bloque claro = ficha o rótulo; bloque oscuro = tiza o pizarra; contorno discontinuo con trama = boceto (falta la pieza).
"""
import json, os, re, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '../../../../../..'))            # historia/
GUION = os.path.join(RAIZ, 'videos/003-la-deuda-defraudada/guion-fusion-v1.md')
SEG_POR_PALABRA = 0.478

E3 = 'public/videos/003-la-deuda-defraudada/imagenes/'
CX = 'public/compartido/imagenes/expediente/'
P0 = 'public/videos/001-el-hombre/imagenes/higgsfield/'
E1 = 'public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/'
PZ = {
    'pruebas': P0 + 'obj-pruebas-imprenta.png', 'corcho': CX + 'corcho/corcho-fondo-1920.jpg',
    'echenique': E3 + 'retratos/medallon-echenique.png', 'silueta': E3 + 'retratos/medallon-silueta-civil-1830-chistera.png',
    'reloj': CX + 'recortes/reloj-bolsillo.png', 'carpeta': E3 + 'v5/utileria/carpeta-cerrada.png',
    'saco': E3 + 'v5/utileria/saco-guano-abierto.png', 'pila': E3 + 'v5/utileria/pila-vales.png',
    'carpetaab': E3 + 'v5/utileria/carpeta-abierta.png', 'folio': E3 + 'v5/utileria/folio-reclamo.png',
    'hojaley': E3 + 'v5/utileria/hoja-ley.png', 'nota': CX + 'corcho/papeles/nota-amarilla.png',
    'periodico': E3 + 'v5/utileria/periodico.png', 'libro': CX + 'recortes/libro-abierto.png',
    'billete': CX + 'recortes/billete-gobierno.png', 'chincha': E3 + 'v5/fondos/fondo-chincha-limpio.jpg',
    'castilla': E3 + 'retratos/medallon-castilla.png', 'vale': E3 + 'v5/utileria/vale.png',
    'quiroz': P0 + 'medallon-quiroz-b.png', 'levita': CX + 'recortes/cuerpo-levita.png',
    'llave': CX + 'recortes/llave-caja-real.png', 'bolsa': CX + 'recortes/bolsa-monedas.png',
    'novoa_sil': E3 + 'v5/siluetas/medallon-silueta-novoa-presenta.png', 'novoa': E3 + 'retratos/medallon-novoa.png',
    'elias': E3 + 'retratos/medallon-elias.png', 'torrico': E3 + 'retratos/medallon-torrico.png',
    'carta_elias': E3 + 'v5/utileria/carta-elias.png', 'recibo': E3 + 'v5/utileria/recibo-novoa.png',
    'lafuente': E3 + 'retratos/medallon-la-fuente.png', 'mendiburu': E3 + 'retratos/medallon-mendiburu.png',
    'carta1852': E3 + 'higgsfield/obj-19-carta-1852.png', 'grabado': E3 + 'grabado-1855-gratitud-de-los-gallinazos.png',
    'cartulina': CX + 'corcho/papeles/cartulina-a.png', 'mapa': E3 + 'v5/fondos/fondo-mapa-ruta-1825.jpg',
    'sobre': E3 + 'v5/utileria/sobre-pago.png', 'bono': CX + 'recortes/bono-londres.png',
    'mesa': E3 + 'v5/fondos/fondo-mesa-expediente.jpg', 'lacre': CX + 'recortes/sello-lacre.png',
    'hegan': E3 + 'retratos/medallon-silueta-hegan.png', 'pliego_l': CX + 'recortes/pliego-lacrado.png',
    'pliego_a': CX + 'recortes/pliego-abierto.png', 'cuervo': CX + 'mascotas/cuervo/cuervo-moneda.png',
    'exclam': CX + 'recortes/exclamacion.png', 'copia': E1 + 'v8/copia-con-nota.png',
    'libro1855': E3 + 'higgsfield/obj-18-libro-1855.png', 'valerev': E3 + 'v5/utileria/vale-reverso.png',
    'mano': CX + 'utileria/mano-tendida.png', 'chinchaplano': E3 + 'v5/fondos/fondo-chincha-plano.jpg',
    'gato': CX + 'mascotas/gato-sorpresa-ocre.png', 'apreton': CX + 'recortes/sobre-apreton.png',
    'lista': E1 + 'v8/carta-lista-abierta.png', 'gonzalez': E3 + 'retratos/medallon-silueta-nicanor-gonzalez.png',
    'casos': E3 + 'retratos/medallon-silueta-casos.png', 'jtorrico': E3 + 'retratos/medallon-silueta-joaquin-torrico.png',
    'osma': E3 + 'retratos/medallon-osma.png', 'ganado': CX + 'figuras/v7/ganado-camina/ganado-camina-01.png',
    'chino': CX + 'figuras/v7/chino-carga/chino-carga-01.png', 'tenedor': CX + 'figuras/v7/tenedor-vales/tenedor-vales-01.png',
    'compra': CX + 'figuras/v7/compra-reclamo/compra-reclamo-01.png', 'vende': CX + 'figuras/v7/vende-reclamo/vende-reclamo-01.png',
    'funcionario': CX + 'figuras/v7/funcionario-aprueba/funcionario-aprueba-01.png',
    'intermediario': CX + 'figuras/v7/intermediario-tramite/intermediario-tramite-01.png',
    'pala': E3 + 'chatgpt-v4/ciclos/chincha-pala/01-reposo.png',
    'embarque': E3 + 'chatgpt-v4/ciclos/chincha-embarque/01-sostiene.png',
}
# Piezas que existen pero llevan reserva o se rehacen (imagen.md de V0b): se dibujan con una marca en la esquina.
RESERVA = {'elias': 'REHACER: BANDA', 'mendiburu': 'HACIA 1879', 'llave': 'VER CORONA', 'pala': 'RESERVA', 'embarque': 'RESERVA'}

# ------------------------------------------------------------------------------------------------------------------
# Composición por párrafo. Elementos (espacio 1920 × 1080):
#  ('i', clave, cx, cy, alto, {opc})        pieza de R2 centrada; opc: w (ancho máx.), dim, crop (fracciones), rot
#  ('b', nombre, x0, y0, x1, y1, forma)     boceto de lo que falta: 'rect' | 'elipse' | 'balanza' | 'barco' | 'libro'
#  ('r', texto, x, y, ancho, tipo, ancla)   rótulo: tipo 'ficha' | 'tiza' | 'sello' | 'grande' | 'tenue'; ancla l/c/r
#  ('f', x1, y1, x2, y2, rótulo, tipo)      flecha: 'tinta' | 'ocre' | 'rojo' | 'tachada'
#  ('m', tipo, x0, y0, x1, y1)              marca: 'rojo_rect' | 'rojo_sub' | 'rojo_elip' | 'ocre_elip' | 'borrado' | 'hilo_rojo'
#  ('g', x0, y0, x1, y1, n)                 regla de cien casillas con n en tinta (motor)
# ------------------------------------------------------------------------------------------------------------------
P = {}
def p(e, n, fondo, esq, af, sust, verbo, el):
    P[(e, n)] = dict(fondo=fondo, esq=esq, af=af, sust=sust, verbo=verbo, el=el)

# ---------------- ACTO I ----------------
p(1, 1, 'corcho', 'A', 'El presidente y el intermediario sin nombre, a los lados; al centro, la carpeta APROBADO con el hueco de la cifra y el reloj vencido.',
  'reclamo', 'aprobar', [
    ('i', 'echenique', 640, 400, 330, {}), ('i', 'silueta', 1280, 400, 330, {}),
    ('i', 'carpeta', 960, 560, 520, {}), ('r', 'APROBADO · ______', 960, 560, 420, 'sello', 'c'),
    ('i', 'reloj', 640, 760, 170, {}), ('r', 'FUERA DE PLAZO', 640, 860, 340, 'ficha', 'c')])
p(1, 2, 'corcho', 'C', 'La primera pregunta en tiza junto al saco de guano iluminado: la deuda creció cuando por fin había con qué pagar.',
  'guano', 'inflarse', [
    ('i', 'saco', 640, 560, 600, {}), ('r', '¿CÓMO SE INFLÓ LA DEUDA?', 1280, 470, 560, 'tiza', 'c')])
p(1, 3, 'corcho', 'B', 'Dos pilas de vales a la misma escala, 5 y 24 millones; el rojo subraya la de 24.',
  'pila', 'crecer', [
    ('i', 'pila', 640, 790, 125, {}), ('i', 'pila', 1280, 540, 600, {}),
    ('r', '1851 · 5 MILLONES', 640, 880, 400, 'ficha', 'c'), ('r', '1852 · 24 MILLONES', 1280, 880, 440, 'ficha', 'c'),
    ('m', 'rojo_sub', 1080, 965, 1480, 965)])
p(1, 4, 'corcho', 'C', 'El informe de la junta marca más de la mitad de la pila; al lado, dos hojas de ley: una suspende, otra restaura.',
  'ley', 'restaurar', [
    ('i', 'carpetaab', 330, 560, 380, {}), ('i', 'folio', 330, 520, 250, {}),
    ('i', 'pila', 960, 560, 520, {}), ('m', 'rojo_rect', 730, 300, 1190, 560),
    ('i', 'hojaley', 1450, 600, 380, {}), ('i', 'hojaley', 1660, 640, 380, {}),
    ('r', '12 200 000 PESOS · 141 EXPEDIENTES', 96, 160, 560, 'ficha', 'l'),
    ('r', '1856 SUSPENDE · 1857 RESTAURA', 1824, 860, 520, 'ficha', 'r')])
p(1, 5, 'corcho', 'A', 'La segunda pregunta, clavada en una nota amarilla del mismo corcho, donde volverá a contestarse.',
  'nota', 'clavar', [
    ('i', 'nota', 960, 540, 560, {}), ('r', '¿CÓMO SE LE QUITA LA MANCHA A UNA DEUDA?', 960, 470, 420, 'tenue', 'c')])
p(1, 6, 'corcho', 'C', 'Al intermediario sin nombre le cae una flecha de castigo, PRESO; al lado, un renglón encerrado en rojo de un libro de pagos.',
  'intermediario', 'apresar', [
    ('i', 'silueta', 640, 560, 460, {}), ('f', 980, 250, 780, 420, 'PRESO', 'rojo'),
    ('b', 'libro de cuentas (lote C)', 1040, 400, 1700, 760, 'libro'), ('m', 'rojo_elip', 1120, 560, 1620, 640)])

p(2, 1, 'mesa', 'A', 'La pila de 1852 se abre en papeles viejos: un reclamo solo sobre la Mesa, de la guerra de independencia.',
  'reclamo', 'cobrar', [
    ('i', 'folio', 960, 560, 640, {}), ('r', 'RECLAMO · DEUDA DE LA INDEPENDENCIA', 960, 160, 640, 'ficha', 'c')])
p(2, 2, 'mesa', 'C', 'El ganado sale del cuadro y en su lugar queda el papel: el reclamo es lo que el Estado te debe por él.',
  'ganado', 'deber', [
    ('i', 'ganado', 560, 600, 380, {'dim': True}), ('f', 820, 600, 1060, 600, '', 'tinta'),
    ('i', 'folio', 1280, 560, 520, {}), ('r', 'RECLAMO · EJEMPLO', 1280, 860, 400, 'ficha', 'c')])
p(2, 3, 'chincha', 'C', 'El reclamo gastado no vale nada hasta que aparece el mapa de las islas de Chincha: el guano.',
  'guano', 'llegar', [
    ('i', 'billete', 1500, 820, 230, {'dim': True}), ('r', 'ISLAS DE CHINCHA · FRENTE A PISCO', 640, 160, 640, 'ficha', 'c')])
p(2, 4, 'chincha', 'B', 'Palas y cargas en las islas: muchos brazos, libres y forzados, sin un rótulo sobre ninguna figura.',
  'brazos', 'cargar', [
    ('i', 'pala', 640, 640, 460, {}), ('i', 'chino', 960, 620, 520, {}),
    ('i', 'embarque', 1280, 600, 500, {})])
p(2, 5, 'corcho', 'C', 'Junto al saco de guano, los folios de reclamo pasan de gris a ocre, uno por uno: el guano les puso precio.',
  'folios', 'valer', [
    ('i', 'saco', 400, 620, 520, {}),
    ('i', 'folio', 860, 600, 280, {'dim': True}), ('i', 'folio', 1100, 600, 280, {'dim': True}),
    ('i', 'folio', 1340, 600, 280, {}), ('i', 'folio', 1580, 600, 280, {}),
    ('m', 'ocre_elip', 1200, 420, 1720, 780),
    ('r', '1849 · ARREGLO DE LA DEUDA EXTERNA', 960, 150, 640, 'ficha', 'c'),
    ('r', 'DEUDA INTERNA', 1280, 860, 420, 'tiza', 'c')])
p(2, 6, 'corcho', 'B', 'Castilla, la ley de 1850 y la carpeta del expediente en fila: el reclamo entra y el gobierno decide la suma.',
  'ley', 'consolidar', [
    ('i', 'castilla', 400, 500, 380, {}), ('i', 'hojaley', 960, 520, 480, {}), ('i', 'carpeta', 1520, 520, 420, {}),
    ('r', 'RAMÓN CASTILLA', 400, 760, 400, 'ficha', 'c'),
    ('r', '16 DE MARZO DE 1850 · LEY DE CONSOLIDACIÓN', 960, 820, 480, 'ficha', 'c'),
    ('r', 'CONSOLIDAR', 1520, 820, 360, 'tiza', 'c')])
p(2, 7, 'corcho', 'A', 'El reloj se queda sobre la carpeta: cada reclamo tiene un plazo oficial.',
  'plazo', 'vencer', [
    ('i', 'carpeta', 960, 600, 620, {}), ('i', 'reloj', 960, 400, 300, {}),
    ('r', 'PLAZO OFICIAL', 960, 880, 420, 'ficha', 'c')])
p(2, 8, 'corcho', 'B', 'Reclamo, expediente y vale en fila: el reclamo aprobado se vuelve un papel del Estado que se puede vender.',
  'vale', 'vender', [
    ('i', 'folio', 400, 560, 380, {'dim': True}), ('i', 'carpeta', 960, 560, 400, {'dim': True}),
    ('i', 'vale', 1500, 560, 360, {}), ('f', 600, 560, 750, 560, '', 'tinta'), ('f', 1170, 560, 1300, 560, '', 'tinta'),
    ('i', 'quiroz', 1740, 220, 170, {}),
    ('r', 'VALE · OBLIGACIÓN DEL ESTADO · GANA INTERESES', 1500, 800, 560, 'ficha', 'c')])
p(2, 9, 'corcho', 'C', 'Echenique, presidente desde 1851, recibe una flecha de dinero de las casas del guano: préstamos personales.',
  'presidente', 'deber', [
    ('i', 'levita', 560, 560, 680, {}), ('i', 'echenique', 1280, 480, 460, {}),
    ('f', 760, 540, 1060, 500, 'PRÉSTAMOS PERSONALES', 'ocre'),
    ('r', 'JOSÉ RUFINO ECHENIQUE · PRESIDENTE · 1851–1855', 1280, 780, 560, 'ficha', 'c')])

p(3, 1, 'papel', 'A', 'Un circuito cerrado, préstamo, pago y confianza: así se ve el crédito público.',
  'crédito', 'pagar', [
    ('r', 'PRÉSTAMO', 640, 330, 340, 'ficha', 'c'), ('r', 'PAGO', 1280, 330, 340, 'ficha', 'c'),
    ('r', 'CONFIANZA', 960, 720, 380, 'ficha', 'c'),
    ('f', 830, 360, 1090, 360, '', 'tinta'), ('f', 1260, 440, 1060, 700, '', 'tinta'), ('f', 860, 700, 660, 440, '', 'tinta'),
    ('r', 'CRÉDITO PÚBLICO', 960, 880, 460, 'tiza', 'c')])
p(3, 2, 'corcho', 'A', 'Dos llaves sobre la hoja de la ley: dos huecos, uno para reconocer reclamos y otro para traspasarlos.',
  'huecos', 'abrir', [
    ('i', 'hojaley', 960, 540, 640, {}), ('i', 'llave', 640, 400, 180, {}), ('i', 'llave', 1280, 400, 180, {}),
    ('r', 'SIN REGLA CLARA: DEUDAS MAL SUSTENTADAS', 400, 760, 420, 'ficha', 'c'),
    ('r', 'SIN REGLA CLARA: TRASPASO', 1520, 760, 420, 'ficha', 'c')])
p(3, 3, 'corcho', 'B', 'Cuatro manos en escalera: el primer dueño vende barato, el especulador compra, otro mueve el expediente y un funcionario aprueba.',
  'especulador', 'comprar', [
    ('i', 'vende', 300, 700, 360, {}), ('i', 'bolsa', 300, 930, 100, {}),
    ('i', 'compra', 760, 620, 380, {}), ('i', 'intermediario', 1180, 540, 400, {}), ('i', 'funcionario', 1600, 460, 420, {}),
    ('r', 'VENDE BARATO', 300, 160, 300, 'ficha', 'c'), ('r', 'COMPRA', 760, 160, 300, 'ficha', 'c'),
    ('r', 'MUEVE EL EXPEDIENTE', 1180, 160, 320, 'ficha', 'c'), ('r', 'APRUEBA', 1600, 160, 300, 'ficha', 'c')])
p(3, 4, 'papel', 'C', 'La definición en la pizarra, con el medallón de Quiroz: funcionarios coludidos con intereses privados.',
  'corrupción', 'coludirse', [
    ('i', 'quiroz', 400, 540, 420, {}),
    ('r', 'CORRUPCIÓN: FUNCIONARIOS COLUDIDOS CON INTERESES PRIVADOS · Q, P. 38', 1280, 380, 900, 'tiza', 'c')])
p(3, 5, 'corcho', 'C', 'El corcho del acto I entero: guano, ley con huecos, manos y la carpeta aprobada, unidos por hilos.',
  'corcho', 'meterse', [
    ('i', 'saco', 400, 420, 340, {'dim': True}), ('i', 'hojaley', 960, 380, 340, {'dim': True}),
    ('i', 'llave', 1000, 520, 110, {'dim': True}), ('i', 'compra', 1500, 420, 340, {'dim': True}),
    ('i', 'carpeta', 960, 800, 340, {}), ('i', 'pila', 1560, 800, 300, {'dim': True}),
    ('f', 540, 500, 820, 760, '', 'tinta'), ('f', 1380, 540, 1120, 760, '', 'tinta')])

# ---------------- ACTO II ----------------
p(4, 1, 'corcho', 'C', 'La carpeta aprobada del gancho recibe un nombre: Novoa, silueta sin rasgos, reclama por una hacienda.',
  'reclamo', 'reclamar', [
    ('i', 'novoa_sil', 640, 520, 520, {}), ('i', 'carpeta', 1280, 560, 440, {}),
    ('r', 'APROBADO · ______', 1280, 560, 360, 'sello', 'c'),
    ('r', 'IGNACIA NOVOA DE ARREDONDO · 1852', 640, 840, 520, 'ficha', 'c')])
p(4, 2, 'papel', 'A', 'Un solo renglón, aparte y sin montos cerca: quinientas personas esclavizadas; arriba, 1854, la abolición.',
  'personas esclavizadas', 'contarse', [
    ('i', 'folio', 960, 600, 700, {'dim': True}), ('r', '500 PERSONAS ESCLAVIZADAS', 960, 560, 560, 'ficha', 'c'),
    ('r', '3 DE DICIEMBRE DE 1854 · SE ABOLE LA ESCLAVITUD', 960, 150, 760, 'tenue', 'c')])
p(4, 3, 'corcho', 'C', 'La silueta del gancho recibe cara y nombre, Domingo Elías, y pide entre 500 000 y 600 000 pesos.',
  'Elías', 'pedir', [
    ('i', 'elias', 640, 480, 480, {}), ('r', 'DOMINGO ELÍAS · CAPITALISTA', 640, 780, 460, 'ficha', 'c'),
    ('f', 900, 480, 1080, 480, '', 'tinta'), ('r', 'PEDIDO · 500 000–600 000 PESOS', 1280, 440, 480, 'ficha', 'c')])
p(4, 4, 'corcho', 'A', 'La cifra llena el hueco del sello, 948 500 pesos en vales, y queda sola durante el silencio.',
  'sello', 'aprobar', [
    ('i', 'carpeta', 960, 540, 760, {}), ('r', 'APROBADO · 948 500', 960, 520, 620, 'sello', 'c'),
    ('r', 'PEDIDO 500 000–600 000', 96, 160, 420, 'tenue', 'l')])
p(4, 5, 'corcho', 'C', 'Torrico, ministro de Guerra, y una flecha de favor que llega a la carpeta entre el no y el sí.',
  'Torrico', 'intervenir', [
    ('i', 'torrico', 640, 480, 480, {}), ('r', 'J. C. TORRICO · MINISTRO DE GUERRA', 640, 780, 480, 'ficha', 'c'),
    ('f', 900, 480, 1120, 540, 'favor', 'ocre'), ('i', 'carpeta', 1400, 560, 420, {'dim': True})])
p(4, 6, 'corcho', 'C', 'Una carta doblada, sin fecha ni periódico, junto al acta de Elías: él lo contó.',
  'carta', 'contar', [
    ('i', 'elias', 640, 480, 380, {'dim': True}), ('i', 'carta_elias', 1280, 540, 420, {})])
p(4, 7, 'corcho', 'B', 'Pedido, aprobado y recibido en escalera, a escala del monto: el papel de Novoa, 180 000, es el más chico.',
  'parte chica', 'recibir', [
    ('i', 'folio', 400, 780 - 190, 380, {'dim': True}), ('i', 'carpeta', 960, 780 - 300, 600, {}),
    ('i', 'recibo', 1520, 780 - 57, 114, {}),
    ('r', 'PEDIDO ≈ 600 000', 400, 830, 380, 'ficha', 'c'), ('r', 'APROBADO 948 500', 960, 830, 380, 'ficha', 'c'),
    ('r', 'NOVOA · PROB. ≈ 180 000', 1520, 830, 400, 'ficha', 'c')])
p(4, 8, 'corcho', 'C', 'Sobre el acta de Novoa cae el sello CONTINÚA: el gobierno no llevó a juicio a nadie.',
  'acta', 'quedar impune', [
    ('i', 'cartulina', 1100, 560, 520, {}), ('i', 'novoa', 640, 520, 380, {}),
    ('r', 'CONTINÚA', 1150, 560, 420, 'sello', 'c')])

p(5, 1, 'corcho', 'C', 'Otro rostro entra al corcho: el mariscal La Fuente, con su acta y una acusación de 1831.',
  'mariscal', 'pedir', [
    ('i', 'lafuente', 640, 500, 520, {}), ('i', 'cartulina', 1300, 540, 420, {'dim': True}),
    ('r', 'A. GUTIÉRREZ DE LA FUENTE · MARISCAL', 640, 820, 520, 'ficha', 'c'),
    ('r', 'ABRIL DE 1831 · ACUSACIÓN', 1300, 520, 380, 'tenue', 'c')])
p(5, 2, 'corcho', 'C', 'La carta de enero, con un solo fragmento subrayado, va del mariscal al ministro Mendiburu: firmar de preferencia.',
  'carta', 'firmar', [
    ('i', 'carta1852', 640, 560, 720, {}), ('m', 'rojo_sub', 480, 640, 800, 640),
    ('i', 'mendiburu', 1380, 460, 420, {}), ('r', 'M. DE MENDIBURU · MINISTRO DE HACIENDA', 1380, 720, 480, 'ficha', 'c'),
    ('r', 'LIMA · 7 DE ENERO DE 1852', 640, 150, 440, 'ficha', 'c')])
p(5, 3, 'corcho', 'A', 'Las dos cartas del mismo mariscal, lado a lado: en junio, cuarenta mil pesos «me pertenecen a mí exclusivamente».',
  'cartas', 'pertenecer', [
    ('i', 'carta1852', 640, 560, 640, {'dim': True}), ('i', 'carta1852', 1280, 560, 640, {}),
    ('m', 'rojo_sub', 1120, 660, 1440, 660),
    ('r', 'ENERO', 640, 900, 240, 'ficha', 'c'), ('r', '3 DE JUNIO DE 1852', 1280, 900, 380, 'ficha', 'c')])
p(5, 4, 'papel', 'A', 'El grabado de 1855 entero: Torrico en una carroza tirada por gallinazos; Lima ya se burlaba.',
  'grabado', 'retratar', [
    ('i', 'grabado', 960, 520, 760, {'w': 1500}), ('r', 'CÁNDIDO · ADEFESIOS · LIMA, 1855 · BNP', 960, 920, 620, 'ficha', 'c')])
p(5, 5, 'papel', 'C', 'La cámara llega al cigarro de Torrico: un lujo que representa los millones repartidos.',
  'cigarro', 'repartir', [
    ('i', 'grabado', 960, 540, 1000, {'w': 1820, 'crop': (0.28, 0.24, 0.70, 0.62)}), ('m', 'rojo_elip', 760, 560, 1120, 700)])

p(6, 1, 'corcho', 'B', 'Expedientes apilados ante dos plazos de 1852, junio y octubre: los más fraudulentos llegan justo antes.',
  'plazos', 'apurar', [
    ('i', 'carpeta', 640, 600, 380, {}), ('i', 'carpeta', 610, 560, 380, {}), ('i', 'carpeta', 580, 520, 380, {}),
    ('i', 'carpeta', 1280, 600, 380, {}), ('i', 'carpeta', 1250, 560, 380, {}), ('i', 'reloj', 960, 400, 160, {}),
    ('r', 'JUNIO DE 1852 · PLAZO', 640, 860, 420, 'ficha', 'c'), ('r', 'OCTUBRE DE 1852 · PLAZO', 1280, 860, 440, 'ficha', 'c')])
p(6, 2, 'corcho', 'C', 'Sobre la pila de 24 millones, una regla de cien casillas con dieciséis en tinta; los vales quedan en pocas manos.',
  'regla', 'desviar', [
    ('i', 'pila', 640, 560, 560, {}), ('g', 1060, 360, 1560, 560, 16),
    ('r', '16 DE CADA 100', 1310, 620, 380, 'ficha', 'c'), ('i', 'tenedor', 1650, 780, 300, {})])
p(6, 3, 'papel', 'A', 'La palabra del episodio, sola y quieta a pantalla completa: los consolidados.',
  'los consolidados', 'nombrar', [
    ('r', 'LOS CONSOLIDADOS', 960, 440, 1600, 'grande', 'c'), ('r', 'Q, P. 174', 960, 820, 240, 'tenue', 'c')])
p(6, 4, 'papel', 'A', 'Vuelve el grabado y se lee el pie de Quiroz: Torrico, «Cabecilla de los consolidados».',
  'cabecilla', 'encabezar', [
    ('i', 'grabado', 960, 480, 640, {'w': 1300}), ('r', '«CABECILLA DE LOS CONSOLIDADOS»', 960, 860, 760, 'ficha', 'c'),
    ('m', 'rojo_sub', 600, 940, 1320, 940)])
p(6, 5, 'corcho', 'C', 'La cámara se abre: pila de 24, regla de 16 y acta de Torrico juntas. Así se infló la deuda.',
  'deuda', 'inflarse', [
    ('i', 'pila', 480, 560, 480, {}), ('g', 800, 400, 1120, 540, 16), ('i', 'cartulina', 1500, 520, 360, {}),
    ('i', 'torrico', 1500, 470, 200, {}), ('r', 'TORRICO · CONTINÚA', 1500, 700, 380, 'ficha', 'c')])
p(6, 6, 'corcho', 'C', 'Un vale sale de la pila y se detiene en el borde del corcho, donde asoma la postal de Londres.',
  'vale', 'salir', [
    ('i', 'pila', 640, 600, 440, {'dim': True}), ('i', 'vale', 1240, 520, 200, {}),
    ('f', 860, 560, 1120, 530, '', 'tinta'), ('b', 'postal del Támesis (lote B)', 1500, 320, 1900, 720, 'rect')])

# ---------------- ACTO III (piloto) ----------------
p(7, 1, 'corcho', 'C', 'Echenique escribe a Murrieta, en Londres, y la flecha de favor apunta a Mendiburu, el de las cartas del mariscal.',
  'recomendación', 'recomendar', [
    ('i', 'echenique', 400, 480, 360, {'dim': True}), ('i', 'carta1852', 800, 560, 460, {}),
    ('f', 1020, 520, 1150, 500, 'favor', 'ocre'), ('i', 'mendiburu', 1380, 480, 460, {}),
    ('r', 'LIMA · 10 DE SEPTIEMBRE DE 1852', 640, 150, 520, 'ficha', 'c'),
    ('r', 'RECOMIENDA A MENDIBURU', 1380, 760, 440, 'ficha', 'c')])
p(7, 2, 'mapa', 'B', 'Sobre la ruta Lima–Londres viajan dos sobres; el segundo encargo, subrayado: cambiar deuda interna por externa.',
  'encargo', 'cambiar', [
    ('i', 'mendiburu', 300, 700, 260, {}), ('i', 'sobre', 760, 640, 220, {'dim': True}), ('i', 'sobre', 1280, 540, 220, {}),
    ('f', 520, 760, 1560, 300, '', 'ocre'),
    ('r', '1 · RENEGOCIAR EL ARREGLO DE 1849', 640, 160, 540, 'ficha', 'c'),
    ('r', '2 · CAMBIAR DEUDA INTERNA POR EXTERNA', 1280, 820, 560, 'ficha', 'c'), ('m', 'rojo_sub', 1000, 965, 1560, 965)])
p(7, 3, 'mapa', 'A', 'En el Atlántico, el vale y el bono quietos lado a lado: la misma promesa de pago, Lima contra Londres.',
  'bono', 'prometer', [
    ('i', 'vale', 640, 520, 340, {}), ('i', 'bono', 1280, 520, 340, {}),
    ('r', 'VALE · DEUDA INTERNA · LIMA', 640, 780, 460, 'ficha', 'c'),
    ('r', 'BONO · DEUDA EXTERNA · LONDRES', 1280, 780, 480, 'ficha', 'c'),
    ('r', '1849 · ARREGLO DE LA DEUDA EXTERNA', 960, 150, 600, 'tenue', 'c')])
p(8, 1, 'mesa', 'A', 'El mismo papel de mil pesos pesa distinto en dos balanzas de la misma escala: el vale, unos 400; el bono, casi 1000.',
  'vale y bono', 'valer', [
    ('b', 'balanza (lote A)', 400, 300, 880, 860, 'balanza'), ('b', 'balanza (lote A)', 1040, 300, 1520, 860, 'balanza'),
    ('i', 'vale', 640, 520, 150, {}), ('i', 'bono', 1280, 400, 150, {}),
    ('r', '≈ 400', 640, 880, 240, 'ficha', 'c'), ('r', '≈ 1 000', 1280, 880, 240, 'ficha', 'c'),
    ('r', 'CÁLCULO NUESTRO', 1824, 160, 320, 'tenue', 'r')])
p(8, 2, 'mesa', 'C', 'Hegan en su cartulina y dos fajos iguales de dos millones, vales y bonos, unidos por el arco del canje.',
  'canje', 'canjear', [
    ('i', 'hegan', 400, 480, 380, {}), ('r', 'JOSEPH HEGAN · CONTRATISTA · AGOSTO DE 1852', 400, 760, 460, 'ficha', 'c'),
    ('i', 'pila', 1000, 600, 300, {}), ('i', 'bono', 1560, 600, 200, {}), ('i', 'bono', 1560, 560, 200, {}),
    ('f', 1060, 420, 1500, 440, 'CANJE: 2 MILLONES', 'ocre'),
    ('r', '2 000 000 VALES', 1000, 800, 340, 'ficha', 'c'), ('r', '2 000 000 BONOS', 1560, 800, 340, 'ficha', 'c')])
p(9, 1, 'mesa', 'C', 'Una línea, FIRMA DEL CONTRATO, separa los vales juntados antes; el corrector rodea en ocre la mitad de la pila.',
  'mitad', 'volverse externa', [
    ('i', 'pila', 640, 580, 560, {}), ('m', 'ocre_elip', 400, 300, 880, 600),
    ('f', 1020, 220, 1020, 900, 'FIRMA DEL CONTRATO', 'linea'),
    ('i', 'pliego_l', 1380, 400, 220, {}), ('i', 'pliego_a', 1640, 640, 220, {}),
    ('r', '≈ LA MITAD DE LOS 24 MILLONES · DEUDA EXTERNA', 640, 880, 620, 'ficha', 'c')])
p(9, 2, 'mesa', 'C', 'Bajo el vale 6 %, bajo el bono 4,5 %; pero un cordel ata el crédito público y una carpeta INVESTIGACIÓN se cierra.',
  'crédito', 'comprometer', [
    ('i', 'vale', 400, 420, 220, {}), ('i', 'bono', 900, 420, 220, {}),
    ('r', '6 %', 400, 580, 180, 'ficha', 'c'), ('r', '4,5 %', 900, 580, 180, 'ficha', 'c'),
    ('i', 'carpeta', 1500, 560, 440, {}), ('r', 'INVESTIGACIÓN', 1500, 560, 360, 'sello', 'c'),
    ('f', 1000, 760, 1300, 760, 'CRÉDITO', 'ocre')])
p(9, 3, 'mesa', 'B', 'Por un lado entran vales manchados, por el otro salen bonos limpios; LAVAR en tiza, y el cuervo se lleva una moneda.',
  'lavado', 'lavar', [
    ('i', 'vale', 300, 560, 200, {}), ('m', 'mancha', 330, 600, 0, 0),
    ('f', 460, 560, 1380, 560, '', 'ocre'), ('i', 'bono', 1560, 560, 200, {}),
    ('r', 'LAVAR · Q, P. 181', 960, 300, 420, 'tiza', 'c'), ('i', 'cuervo', 1060, 800, 300, {})])

# ---------------- ACTO IV ----------------
p(10, 1, 'corcho', 'C', 'El recorte de El Comercio, agosto de 1853, sale de Elías con una flecha de denuncia.',
  'denuncia', 'publicar', [
    ('i', 'elias', 640, 480, 440, {}), ('f', 880, 480, 1060, 480, 'denuncia', 'tinta'),
    ('i', 'periodico', 1360, 520, 460, {}),
    ('r', 'EL COMERCIO · 12 Y 16 DE AGOSTO DE 1853 · RECREACIÓN', 1360, 800, 560, 'ficha', 'c')])
p(10, 2, 'corcho', 'C', 'La flecha de castigo cae sobre el que denunció, LO APRESA, y de él sale otra: encabeza la revolución.',
  'castigo', 'apresar', [
    ('i', 'elias', 960, 560, 440, {}), ('f', 420, 300, 760, 500, 'LO APRESA', 'rojo'),
    ('f', 1160, 560, 1500, 400, 'ENCABEZA LA REVOLUCIÓN', 'tinta'),
    ('r', '«CONFIRMAN EL GRUESO DE LAS DENUNCIAS» · Q, P. 172', 960, 860, 700, 'ficha', 'c')])
p(10, 3, 'corcho', 'C', 'Bajo la foto de Elías, dos notas: cobra comisión por expedientes y Echenique le quita el carguío del guano.',
  'intereses', 'defender', [
    ('i', 'elias', 960, 380, 380, {}), ('r', 'COMISIÓN POR EXPEDIENTES', 640, 720, 440, 'ficha', 'c'),
    ('i', 'pliego_a', 1280, 720, 200, {}), ('f', 1180, 720, 1380, 720, 'LE QUITA EL CARGUÍO', 'tachada')])
p(10, 4, 'corcho', 'C', 'Vuelve el borde del libro de pagos, con su renglón encerrado en rojo y todavía ilegible.',
  'lista', 'faltar', [
    ('i', 'elias', 640, 500, 340, {'dim': True}), ('b', 'libro de cuentas (lote C)', 1000, 360, 1700, 760, 'libro'),
    ('m', 'rojo_elip', 1080, 540, 1620, 620)])
p(11, 1, 'corcho', 'A', 'Dos flechas a la misma altura sobre Elías: LO APRESA a un lado, MINISTRO DE HACIENDA al otro; Echenique cuelga torcido.',
  'ministro', 'llegar al poder', [
    ('i', 'elias', 960, 540, 440, {}), ('f', 400, 400, 760, 400, 'LO APRESA', 'rojo'),
    ('f', 1520, 400, 1160, 400, 'MINISTRO DE HACIENDA', 'tinta'),
    ('i', 'echenique', 400, 760, 260, {'rot': 14, 'dim': True}), ('i', 'castilla', 1520, 760, 260, {}),
    ('r', 'GUERRA CIVIL · 1855', 960, 150, 400, 'ficha', 'c')])
p(11, 2, 'corcho', 'C', 'El libro de la defensa de 1855 dice «miles de familias»; al lado vuelven los vales en pocas manos.',
  'defensa', 'defender', [
    ('i', 'libro1855', 640, 520, 420, {}), ('r', 'BENEFICIO PARA MILES DE FAMILIAS · PARÁFRASIS', 640, 800, 520, 'ficha', 'c'),
    ('i', 'tenedor', 1340, 560, 420, {}), ('r', '«LA CÍNICA PRETENSIÓN» · Q, P. 173', 1340, 160, 520, 'tiza', 'c')])
p(11, 3, 'corcho', 'A', 'La hoja del decreto de Huancayo, 3 de diciembre de 1854, quieta: Castilla libera para ganar apoyo y soldados.',
  'decreto', 'liberar', [
    ('i', 'hojaley', 960, 520, 640, {}), ('r', 'DECRETO DE HUANCAYO · 3 DE DICIEMBRE DE 1854', 960, 870, 700, 'ficha', 'c'),
    ('i', 'castilla', 1560, 360, 220, {'dim': True})])
p(12, 1, 'mesa', 'C', 'En el libro de pagos de la indemnización, un renglón encerrado en rojo: Domingo Elías, 111 000 pesos en vales.',
  'lista de pagos', 'cobrar', [
    ('b', 'libro de cuentas, plano cercano (lote C)', 300, 260, 1300, 860, 'libro'),
    ('m', 'rojo_rect', 380, 520, 1220, 600), ('r', 'DOMINGO ELÍAS · 370 · 111 000', 800, 535, 720, 'tenue', 'c'),
    ('i', 'elias', 1560, 420, 300, {}), ('r', '300 PESOS POR PERSONA LIBERADA', 1560, 760, 420, 'ficha', 'c')])
p(12, 2, 'mesa', 'C', 'Marcas de duda al margen del libro; el vale de manumisión, junto al de consolidación, se paga casi entero.',
  'vales nuevos', 'pagar', [
    ('b', 'libro de cuentas (lote C)', 200, 280, 900, 820, 'libro'), ('r', '? ? ?', 160, 420, 120, 'tiza', 'c'),
    ('b', 'vale de manumisión (lote C)', 1040, 400, 1400, 640, 'rect'), ('i', 'vale', 1640, 520, 220, {'dim': True}),
    ('r', '1860–1861 · «CASI A LA PAR»', 1280, 800, 480, 'ficha', 'c')])
p(12, 3, 'mesa', 'A', 'El recorte de 1853 y el libro de pagos de 1855, con la foto de Elías entre los dos: denunció y cobró.',
  'Elías', 'repetir', [
    ('i', 'periodico', 400, 540, 360, {}), ('i', 'elias', 960, 540, 380, {}),
    ('b', 'libro de cuentas cerrado (lote C)', 1360, 360, 1800, 720, 'libro'),
    ('r', '1853 · DENUNCIA', 400, 800, 320, 'ficha', 'c'), ('r', '1855 · COBRA', 1580, 800, 320, 'ficha', 'c')])

# ---------------- ACTO V ----------------
p(13, 1, 'corcho', 'C', 'Vuelve el informe de la junta y la marca roja cubre más de la mitad de la pila: doce millones irregulares.',
  'junta', 'encontrar', [
    ('i', 'carpetaab', 520, 520, 420, {}), ('i', 'folio', 520, 480, 280, {}),
    ('i', 'pila', 1280, 560, 560, {}), ('m', 'rojo_rect', 1040, 290, 1520, 580),
    ('r', '12 200 000 PESOS · 141 EXPEDIENTES', 520, 800, 560, 'ficha', 'c'), ('r', '«EXHAUSTIVA» · Q, P. 183', 1280, 880, 420, 'ficha', 'c')])
p(13, 2, 'corcho', 'B', 'La ley de 1856 suspende el pago, pero las tres fotos de los acusados cuelgan torcidas: huyeron antes del juicio.',
  'acusados', 'huir', [
    ('i', 'hojaley', 400, 540, 480, {}), ('r', 'PAGO SUSPENDIDO, 1856', 400, 840, 400, 'ficha', 'c'),
    ('i', 'torrico', 960, 460, 280, {'rot': -12}), ('i', 'echenique', 1300, 520, 280, {'rot': 10}),
    ('i', 'mendiburu', 1640, 580, 280, {'rot': -16}),
    ('f', 640, 360, 900, 380, '', 'tachada'), ('r', 'HUYÓ ANTES DEL JUICIO', 1300, 860, 460, 'ficha', 'c')])
p(14, 1, 'mesa', 'C', 'El vale endosado pasa de mano en mano; la petición de 1857 la encabeza Hegan, el del canje de los dos millones.',
  'petición', 'protestar', [
    ('i', 'valerev', 640, 520, 400, {}), ('i', 'mano', 640, 760, 200, {}),
    ('i', 'pliego_l', 1300, 480, 300, {}), ('i', 'hegan', 1640, 400, 240, {}),
    ('r', 'COMO UN BILLETE', 640, 160, 360, 'ficha', 'c'),
    ('r', 'PETICIÓN · 29 DE ENERO DE 1857', 1400, 760, 480, 'ficha', 'c')])
p(14, 2, 'chinchaplano', 'C', 'Dos cartulinas de diplomáticos y barcos de guerra en el horizonte de las islas: la presión cae sobre Castilla.',
  'barcos', 'presionar', [
    ('b', 'barcos de guerra 1857 (lote B)', 1060, 260, 1780, 560, 'barco'),
    ('r', 'ALBERT HUET · FRANCIA', 400, 200, 440, 'ficha', 'c'), ('r', 'S. H. SULIVAN · GRAN BRETAÑA', 400, 340, 440, 'ficha', 'c'),
    ('i', 'castilla', 640, 760, 300, {}), ('f', 1060, 560, 820, 720, '', 'tinta')])
p(14, 3, 'corcho', 'C', 'La flecha MINISTRO DE HACIENDA de Elías se tacha: ya se había ido antes de la ley.',
  'Elías', 'dejar el cargo', [
    ('i', 'elias', 640, 520, 460, {}), ('f', 880, 520, 1440, 520, 'MINISTRO DE HACIENDA', 'tachada')])
p(14, 4, 'corcho', 'A', 'La ley de 1857 cae sobre la pila; el rojo del corrector se borra y queda solo el sello ABSUELTO.',
  'ley', 'absolver', [
    ('i', 'pila', 960, 600, 700, {}), ('m', 'borrado', 720, 280, 1200, 620),
    ('i', 'hojaley', 960, 420, 440, {}), ('r', 'ABSUELTO', 960, 800, 900, 'sellogrande', 'c')])
p(14, 5, 'corcho', 'C', 'La nota amarilla del gancho vuelve; la junta, los bonos, los barcos y la ley brillan uno por uno como respuesta.',
  'respuesta', 'restaurar', [
    ('i', 'nota', 960, 520, 420, {}), ('i', 'carpetaab', 400, 320, 260, {'dim': True}), ('i', 'bono', 1520, 320, 200, {'dim': True}),
    ('b', 'barcos (lote B)', 1320, 680, 1720, 880, 'barco'), ('i', 'hojaley', 400, 760, 280, {'dim': True}),
    ('r', '¿CÓMO SE LE QUITA LA MANCHA?', 960, 480, 340, 'tenue', 'c')])
p(15, 1, 'corcho', 'C', 'Dos actas con sus sellos, SIN PENA REGISTRADA y ASCENDIDO, junto a la pizarra: sin sentencia no quiere decir sin corrupción.',
  'actas', 'condenar', [
    ('i', 'cartulina', 520, 420, 300, {}), ('r', 'MENDIBURU · SIN PENA REGISTRADA', 520, 400, 400, 'sello', 'c'),
    ('i', 'cartulina', 520, 760, 300, {}), ('r', 'ELÍAS · ASCENDIDO', 520, 740, 380, 'sello', 'c'),
    ('r', '«LA FALTA DE SENTENCIAS CONDENATORIAS NO IMPLICA QUE NO HAYA HABIDO CORRUPCIÓN» · Q, P. 43', 1340, 380, 760, 'tiza', 'c')])
p(15, 2, 'corcho', 'B', 'Dos pilas a la misma escala, 1840–1849 con 25 millones y 1850–1859 con 50: la década costó el doble.',
  'pilas', 'duplicar', [
    ('i', 'pila', 640, 790 - 150, 300, {}), ('i', 'pila', 1280, 790 - 300, 600, {}),
    ('r', '1840–1849 · 25 MILLONES', 640, 860, 420, 'ficha', 'c'), ('r', '1850–1859 · 50 MILLONES', 1280, 860, 420, 'ficha', 'c'),
    ('r', 'ESTIMADO · CUADRO A.3', 1824, 160, 380, 'tenue', 'r')])
p(15, 3, 'corcho', 'C', 'Un hilo sale de la ley de 1857 hacia la derecha y el riel de fechas se estira hasta 1869.',
  'riel', 'seguir', [
    ('i', 'hojaley', 400, 560, 440, {}), ('f', 600, 560, 1700, 300, '«SENTÓ IMPORTANTES BASES»', 'tinta'),
    ('r', '1850 ··· 1857 ············ 1869', 960, 150, 1400, 'ficha', 'c')])
p(15, 4, 'corcho', 'C', 'La lista de accionistas de Dreyfus, renglón por renglón; el corrector subraya a Nicanor González y lo une a los consolidados.',
  'lista', 'firmar', [
    ('i', 'lista', 760, 540, 800, {}), ('m', 'rojo_sub', 560, 700, 960, 700),
    ('i', 'gonzalez', 1400, 620, 300, {}), ('m', 'hilo_rojo', 1400, 470, 1600, 260),
    ('r', 'LOS CONSOLIDADOS', 1600, 180, 420, 'ficha', 'c'), ('r', 'CONTINÚA', 1400, 860, 380, 'sello', 'c')])
p(15, 5, 'corcho', 'C', 'La cita del control casi monopólico y las pruebas de imprenta que se cierran sobre el corcho: la cuenta sigue.',
  'cuenta', 'seguir', [
    ('i', 'pruebas', 1280, 560, 620, {}),
    ('r', '«CONTROL CUASIMONOPÓLICO SOBRE EL GRUESO DE LAS FINANZAS PERUANAS» · Q, P. 207', 560, 400, 720, 'ficha', 'c')])

ACTOS = [('I', 'Por qué justo entonces', [1, 2, 3]), ('II', 'El caso y la red', [4, 5, 6]), ('III', 'El lavado', [7, 8, 9]),
         ('IV', 'El que denunció', [10, 11, 12]), ('V', 'La tabla rasa', [13, 14, 15])]

# ------------------------------------------------------------------------------------------------------------------
def parrafos():
    t = open(GUION, encoding='utf-8').read()
    partes = re.split(r'\n## ESC (\d+) — ', t)[1:]
    out = []
    for i in range(0, len(partes), 2):
        e = int(partes[i]); vo = partes[i + 1].split('**VO:**')[1].split('**Piezas y anclas')[0]
        bloques = [c for c in re.split(r'\n\s*\n', vo) if re.sub(r'<!--.*?-->', '', c, flags=re.S).strip()]
        for k, c in enumerate(bloques):
            num = lambda pat: sum(float(x.replace(',', '.')) for x in re.findall(pat, c))
            txt = re.sub(r'\[[^\]]*\]', '', re.sub(r'<!--.*?-->', '', c, flags=re.S)).strip()
            w = len(txt.split()); resp = num(r'respiro de montaje \+([\d,]+) s'); sil = num(r'\[SILENCIO ([\d,]+)s\]')
            out.append(dict(esc=e, p=k + 1, palabras=w, respiro=resp, silencio=sil,
                            seg=round(w * SEG_POR_PALABRA + resp + sil, 1), voz=round(w * SEG_POR_PALABRA, 1), texto=txt))
    return out

W, H = 720, 405           # lienzo de trabajo (2× la miniatura); se reduce a 360 × 203
K = W / 1920
F = lambda s, b=True: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if b else ''), max(6, int(s)))
_cache = {}

def pieza(clave):
    if clave not in _cache:
        im = Image.open(os.path.join(RAIZ, PZ[clave]))
        im = im.convert('RGBA')
        bb = im.getchannel('A').getbbox()
        if bb: im = im.crop(bb)
        im.thumbnail((900, 900))
        g = im.convert('L'); a = im.getchannel('A')
        _cache[clave] = Image.merge('LA', (g, a))
    return _cache[clave]

def fondo(nombre):
    if nombre == 'papel':
        return Image.new('L', (W, H), 222)
    if nombre == 'oscuro':
        return Image.new('L', (W, H), 40)
    src = {'corcho': 'corcho', 'mesa': 'mesa', 'mapa': 'mapa', 'chincha': 'chincha', 'chinchaplano': 'chinchaplano'}[nombre]
    im = Image.open(os.path.join(RAIZ, PZ[src])).convert('L').resize((W, H), Image.LANCZOS)
    lo, hi = {'corcho': (120, 165), 'mesa': (85, 150), 'mapa': (150, 215), 'chincha': (120, 200), 'chinchaplano': (130, 205)}[nombre]
    mn, mx = im.getextrema(); r = max(1, mx - mn)
    return im.point(lambda v: int(lo + (v - mn) * (hi - lo) / r))

def envolver(d, texto, fuente, ancho):
    lineas, actual = [], ''
    for pal in texto.split():
        prueba = (actual + ' ' + pal).strip()
        if d.textlength(prueba, font=fuente) <= ancho or not actual: actual = prueba
        else: lineas.append(actual); actual = pal
    if actual: lineas.append(actual)
    return lineas

def rojo(d, xy, ancho, tipo='line'):
    """El rojo del corrector en grises: tinta casi negra con borde de papel."""
    if tipo == 'line':
        d.line(xy, fill=245, width=ancho + 4); d.line(xy, fill=15, width=ancho)
    elif tipo == 'elip':
        d.ellipse(xy, outline=245, width=ancho + 4); d.ellipse(xy, outline=15, width=ancho)
    elif tipo == 'rect':
        d.rectangle(xy, outline=245, width=ancho + 4); d.rectangle(xy, outline=15, width=ancho)

def discontinua(d, x1, y1, x2, y2, fill, w, paso=10):
    import math
    L = math.hypot(x2 - x1, y2 - y1) or 1; n = int(L // paso)
    for i in range(0, n, 2):
        a, b = i / n, min(1, (i + 1) / n)
        d.line([(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a), (x1 + (x2 - x1) * b, y1 + (y2 - y1) * b)], fill=fill, width=w)

def punta(d, x1, y1, x2, y2, fill, tam=9):
    import math
    ang = math.atan2(y2 - y1, x2 - x1)
    pts = [(x2, y2), (x2 - tam * math.cos(ang - 0.45), y2 - tam * math.sin(ang - 0.45)),
           (x2 - tam * math.cos(ang + 0.45), y2 - tam * math.sin(ang + 0.45))]
    d.polygon(pts, fill=fill)

def rotulo(im, texto, x, y, ancho, tipo, ancla):
    d = ImageDraw.Draw(im)
    tam = {'ficha': 40, 'tiza': 40, 'sello': 50, 'sellogrande': 110, 'grande': 170, 'tenue': 36}[tipo] * K
    f = F(tam)
    aw = ancho * K
    lineas = envolver(d, texto, f, aw - 10)
    lh = tam * 1.18
    bw = min(aw, max(d.textlength(l, font=f) for l in lineas) + 12)
    bh = lh * len(lineas) + 8
    x0 = x * K - (bw / 2 if ancla == 'c' else bw if ancla == 'r' else 0)
    y0 = y * K - (bh / 2 if tipo.startswith('sello') else 0)
    if tipo == 'ficha':
        d.rectangle([x0 + 2, y0 + 2, x0 + bw + 2, y0 + bh + 2], fill=60)
        d.rectangle([x0, y0, x0 + bw, y0 + bh], fill=236, outline=90); color = 20
    elif tipo == 'tiza':
        d.rectangle([x0, y0, x0 + bw, y0 + bh], fill=48, outline=200); color = 238
    elif tipo.startswith('sello'):
        d.rectangle([x0, y0, x0 + bw, y0 + bh], fill=236, outline=20, width=3 if tipo == 'sello' else 6); color = 20
    elif tipo == 'tenue':
        d.rectangle([x0, y0, x0 + bw, y0 + bh], fill=200); color = 60
    else:
        color = 25
    for i, l in enumerate(lineas):
        lw = d.textlength(l, font=f)
        d.text((x0 + (bw - lw) / 2, y0 + 4 + i * lh), l, font=f, fill=color)

def boceto(im, nombre, x0, y0, x1, y1, forma):
    d = ImageDraw.Draw(im)
    a, b, c, e = x0 * K, y0 * K, x1 * K, y1 * K
    capa = Image.new('L', im.size, 0); dc = ImageDraw.Draw(capa)
    if forma in ('elipse',): dc.ellipse([a, b, c, e], fill=255)
    else: dc.rectangle([a, b, c, e], fill=255)
    trama = Image.new('L', im.size, 0); dt = ImageDraw.Draw(trama)
    for s in range(-H, W, 9): dt.line([(s, 0), (s + H, H)], fill=255, width=1)
    m = Image.composite(trama, Image.new('L', im.size, 0), capa)
    im.paste(Image.new('L', im.size, 215), (0, 0), capa.point(lambda v: 150 if v else 0))
    im.paste(Image.new('L', im.size, 120), (0, 0), m)
    # forma interior, esquemática
    if forma == 'balanza':
        cx = (a + c) / 2
        d.line([(cx, b + 15), (cx, e - 20)], fill=30, width=3); d.line([(a + 15, b + 40), (c - 15, b + 40)], fill=30, width=3)
        d.line([(a + 30, e - 20), (c - 30, e - 20)], fill=30, width=4)
    elif forma == 'barco':
        for i in range(2):
            bx = a + (c - a) * (0.25 + 0.45 * i); by = e - 25
            d.polygon([(bx - 45, by), (bx + 45, by), (bx + 32, by + 14), (bx - 32, by + 14)], fill=40)
            d.line([(bx, by), (bx, by - 60)], fill=40, width=2); d.rectangle([bx + 6, by - 30, bx + 16, by], fill=60)
    elif forma == 'libro':
        d.line([((a + c) / 2, b + 6), ((a + c) / 2, e - 6)], fill=60, width=2)
        for yy in range(int(b + 20), int(e - 10), 12):
            d.line([(a + 12, yy), ((a + c) / 2 - 10, yy)], fill=90); d.line([((a + c) / 2 + 10, yy), (c - 12, yy)], fill=90)
    for (p, q, r_, s) in [(a, b, c, b), (c, b, c, e), (c, e, a, e), (a, e, a, b)]:
        discontinua(d, p, q, r_, s, 25, 2, 8)
    f = F(30 * K)
    tx = 'BOCETO · ' + nombre
    lineas = envolver(d, tx, f, (c - a) - 8)
    yy = b + 4
    for l in lineas:
        lw = d.textlength(l, font=f)
        d.rectangle([a + 3, yy, a + 7 + lw, yy + 13], fill=250); d.text((a + 5, yy), l, font=f, fill=10); yy += 14

def poner(im, clave, cx, cy, alto, o):
    pz = pieza(clave)
    if o.get('crop'):
        fx0, fy0, fx1, fy1 = o['crop']; w0, h0 = pz.size
        pz = pz.crop((int(fx0 * w0), int(fy0 * h0), int(fx1 * w0), int(fy1 * h0)))
    h = alto * K; w = pz.width * h / pz.height
    if o.get('w') and w > o['w'] * K:
        w = o['w'] * K; h = pz.height * w / pz.width
    pz = pz.resize((max(1, int(w)), max(1, int(h))), Image.LANCZOS)
    if o.get('rot'): pz = pz.rotate(o['rot'], expand=True, resample=Image.BICUBIC)
    g, a = pz.split()
    if o.get('dim'):
        g = g.point(lambda v: int(v * 0.55 + 100))
    # sombra breve para separar del fondo
    sombra = a.filter(ImageFilter.GaussianBlur(3)).point(lambda v: int(v * 0.5))
    x0, y0 = int(cx * K - pz.width / 2), int(cy * K - pz.height / 2)
    im.paste(Image.new('L', pz.size, 30), (x0 + 3, y0 + 4), sombra)
    im.paste(g, (x0, y0), a)
    if clave in RESERVA:
        d = ImageDraw.Draw(im); f = F(24 * K); t = RESERVA[clave]; tw = d.textlength(t, font=f)
        d.rectangle([x0, y0, x0 + tw + 6, y0 + 11], fill=10); d.text((x0 + 3, y0), t, font=f, fill=245)

def miniatura(clave):
    c = P[clave]
    im = fondo(c['fondo'])
    for el in c['el']:
        t = el[0]
        if t == 'i': poner(im, el[1], el[2], el[3], el[4], el[5])
        elif t == 'b': boceto(im, *el[1:])
    d = ImageDraw.Draw(im)
    for el in c['el']:
        t = el[0]
        if t == 'g':
            x0, y0, x1, y1, n = el[1:]
            cw, ch = (x1 - x0) * K / 20, (y1 - y0) * K / 5
            for i in range(100):
                xx, yy = x0 * K + (i % 20) * cw, y0 * K + (i // 20) * ch
                d.rectangle([xx, yy, xx + cw - 1, yy + ch - 1], fill=25 if i < n else 228, outline=120)
        elif t == 'm':
            tipo, x0, y0, x1, y1 = el[1:]; box = [x0 * K, y0 * K, x1 * K, y1 * K]
            if tipo == 'rojo_sub': rojo(d, [(x0 * K, y0 * K), (x1 * K, y1 * K)], 4)
            elif tipo == 'rojo_elip': rojo(d, box, 3, 'elip')
            elif tipo == 'rojo_rect': rojo(d, box, 3, 'rect')
            elif tipo == 'ocre_elip':
                import math
                cx, cy, rx, ry = (box[0] + box[2]) / 2, (box[1] + box[3]) / 2, (box[2] - box[0]) / 2, (box[3] - box[1]) / 2
                for i in range(0, 48, 2):
                    a1, a2 = i / 48 * 2 * math.pi, (i + 1) / 48 * 2 * math.pi
                    seg = [(cx + rx * math.cos(a1), cy + ry * math.sin(a1)), (cx + rx * math.cos(a2), cy + ry * math.sin(a2))]
                    d.line(seg, fill=235, width=9); d.line(seg, fill=60, width=5)
            elif tipo == 'borrado':   # el rojo que se borra: rastro claro, discontinuo
                for (p_, q_, r2, s2) in [(box[0], box[1], box[2], box[1]), (box[2], box[1], box[2], box[3]),
                                         (box[2], box[3], box[0], box[3]), (box[0], box[3], box[0], box[1])]:
                    discontinua(d, p_, q_, r2, s2, 235, 4, 7)
            elif tipo == 'mancha':
                for dx, dy, r in ((0, 0, 22), (14, 8, 14), (-12, 10, 12)):
                    d.ellipse([x0 * K + dx - r, y0 * K + dy - r, x0 * K + dx + r, y0 * K + dy + r], fill=15, outline=245)
            elif tipo == 'hilo_rojo': rojo(d, [(x0 * K, y0 * K), (x1 * K, y1 * K)], 2)
    for el in c['el']:
        if el[0] == 'f':
            x1, y1, x2, y2, rot_, tipo = el[1:]; a, b, cc, e = x1 * K, y1 * K, x2 * K, y2 * K
            if tipo == 'ocre':
                discontinua(d, a, b, cc, e, 235, 8, 9); discontinua(d, a, b, cc, e, 60, 4, 9); punta(d, a, b, cc, e, 60, 12)
            elif tipo == 'linea': d.line([(a, b), (cc, e)], fill=235, width=6); d.line([(a, b), (cc, e)], fill=20, width=3)
            elif tipo == 'rojo': rojo(d, [(a, b), (cc, e)], 4); punta(d, a, b, cc, e, 15, 13)
            elif tipo == 'tachada':
                d.line([(a, b), (cc, e)], fill=30, width=3); punta(d, a, b, cc, e, 30, 11)
                mx, my = (a + cc) / 2, (b + e) / 2; rojo(d, [(mx - 12, my - 12), (mx + 12, my + 12)], 3)
            else: d.line([(a, b), (cc, e)], fill=30, width=3); punta(d, a, b, cc, e, 30, 11)
            if rot_:
                mx, my = (a + cc) / 2, (b + e) / 2
                rotulo(im, rot_, mx / K, my / K + {'linea': 0, 'tachada': 50}.get(tipo, -60), 420, 'ficha', 'c')
    for el in c['el']:
        if el[0] == 'r': rotulo(im, *el[1:])
    # rejilla de tercios de CLAUDE §5, escalada
    capa = Image.new('LA', im.size, (0, 0)); dg = ImageDraw.Draw(capa)
    for x in (96, 640, 960, 1280, 1824):
        discontinua(dg, x * K, 0, x * K, H, (255, 120 if x in (640, 1280) else 70), 1, 4)
    for y in (140, 360, 540, 720, 984):
        discontinua(dg, 0, y * K, W, y * K, (255, 120 if y in (360, 720) else 70), 1, 4)
    for x in (640, 1280):
        for y in (360, 720):
            dg.ellipse([x * K - 3, y * K - 3, x * K + 3, y * K + 3], outline=(255, 200))
    out =Image.alpha_composite(im.convert('RGBA'), capa.convert('RGBA')).convert('L')
    return out.resize((360, 203), Image.LANCZOS)

def piezas_de(c):
    reales, bocetos, motor = [], [], 0
    for el in c['el']:
        if el[0] == 'i' and el[1] not in reales: reales.append(el[1])
        elif el[0] == 'b': bocetos.append(el[1])
        elif el[0] in ('r', 'f', 'm', 'g'): motor += 1
    return reales, bocetos, motor

def mmss(s):
    s = int(round(s)); return '%d:%02d' % (s // 60, s % 60)

def coma(x): return ('%.1f' % x).replace('.', ',')

def hoja(acto, nombre, escenas, pars, minis):
    cols = 4
    filas_ = [pp for pp in pars if pp['esc'] in escenas]
    celdas = len(filas_); rows = (celdas + cols - 1) // cols
    cw, chh, m = 360, 203 + 92, 14
    hw = cols * cw + (cols + 1) * m; top = 96
    hh = top + rows * (chh + m) + m + 26
    sh = Image.new('L', (hw, hh), 246); d = ImageDraw.Draw(sh)
    total = sum(pp['seg'] for pp in filas_)
    d.text((m, 10), 'Ep. 3 · La deuda defraudada · V1 · tira · Acto %s · %s (s%02d–s%02d)' % (acto, nombre, escenas[0], escenas[-1]), font=F(20), fill=10)
    d.text((m, 38), '%d párrafos · ≈ %s (palabras × 0,478 s + respiros + silencios) · grises: tinta gruesa con borde claro = rojo del corrector · '
           'discontinuo gris = ocre · bloque claro = ficha · bloque oscuro = tiza · trama + contorno discontinuo = BOCETO (falta la pieza)'
           % (celdas, mmss(total)), font=F(11, False), fill=40)
    d.text((m, 56), 'Rejilla de tercios de CLAUDE §5 escalada: x 96·640·960·1280·1824 · y 140·360·540·720·984 (los cuatro puntos fuertes en círculo). '
           'Etiqueta negra en una esquina = pieza que existe con reserva o se rehace.', font=F(11, False), fill=40)
    for i, pp in enumerate(filas_):
        r_, c_ = divmod(i, cols)
        x, y = m + c_ * (cw + m), top + r_ * (chh + m)
        sh.paste(minis[(pp['esc'], pp['p'])], (x, y))
        cc = P[(pp['esc'], pp['p'])]
        _, boc, _ = piezas_de(cc)
        etiqueta = 'BOCETO' if boc else 'PIEZA REAL'
        d.text((x, y + 207), 's%02d · ¶%d · %s s' % (pp['esc'], pp['p'], coma(pp['seg'])), font=F(15), fill=0)
        tw = d.textlength(etiqueta, font=F(11))
        d.rectangle([x + cw - tw - 8, y + 208, x + cw, y + 224], fill=20 if boc else 200)
        d.text((x + cw - tw - 4, y + 209), etiqueta, font=F(11), fill=245 if boc else 20)
        d.text((x, y + 228), '%s · %s' % (cc['sust'], cc['verbo']), font=F(12), fill=30)
        for j, l in enumerate(envolver(d, cc['af'], F(11, False), cw - 2)[:3]):
            d.text((x, y + 245 + j * 14), l, font=F(11, False), fill=50)
    return sh

def main():
    pars = parrafos()
    faltan = [(pp['esc'], pp['p']) for pp in pars if (pp['esc'], pp['p']) not in P]
    sobran = [k for k in P if k not in {(pp['esc'], pp['p']) for pp in pars}]
    assert not faltan and not sobran, (faltan, sobran)
    for k, c in P.items():
        assert len(c['af'].split()) <= 25, (k, len(c['af'].split()))
    os.makedirs(os.path.join(AQUI, 'min'), exist_ok=True)
    minis = {}
    for pp in pars:
        k = (pp['esc'], pp['p']); minis[k] = miniatura(k)
        minis[k].save(os.path.join(AQUI, 'min', 's%02d-p%d.jpg' % k), quality=82)
    for acto, nombre, escenas in ACTOS:
        sh = hoja(acto, nombre, escenas, pars, minis)
        ruta = os.path.join(AQUI, 'acto-%s.jpg' % acto)
        for q in (88, 82, 76, 70, 62, 55):
            sh.save(ruta, quality=q, optimize=True)
            if os.path.getsize(ruta) <= 400 * 1024: break
        print('acto-%s.jpg %d KB (q=%d) %dx%d' % (acto, os.path.getsize(ruta) // 1024, q, *sh.size))
    # datos para tira.md
    datos = []
    for pp in pars:
        c = P[(pp['esc'], pp['p'])]; reales, boc, motor = piezas_de(c)
        datos.append(dict(pp, af=c['af'], sust=c['sust'], verbo=c['verbo'], esquema=c['esq'], fondo=c['fondo'],
                          piezas=[(r, PZ[r], RESERVA.get(r)) for r in reales], bocetos=boc, motor=motor,
                          fondo_ruta=PZ.get(c['fondo'])))
    json.dump(datos, open(os.path.join(AQUI, 'tira.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('párrafos', len(pars), 'total', mmss(sum(x['seg'] for x in pars)), 'boceto', sum(1 for x in datos if x['bocetos']))

if __name__ == '__main__':
    main()
