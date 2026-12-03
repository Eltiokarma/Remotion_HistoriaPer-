# Tabla de acciones de los ciclos v6 (la lee recortar_ciclos_v6.py). Una entrada por acción.
# ax, ay = ancla en x y en y (ver `ancla`); espejo = (lado de la hoja, lado espejado por programa).
# global_ = factor que deja todas las acciones de una mascota a la misma talla (medida por el ojo o por el alto de pie):
#   cuervo: ojo de 1050 px² (la talla del vuelo v5); gato: la del paso v6 (775 px de alto de pie).
# Las de primer plano (espía, asoma) quedan a la talla de su hoja.
registra('cuervo-vuelo', job='176a3455-9832-4f48-814b-3f55cb99fdeb', creditos=3.25, nombre='vuelo', hoja='cuervo-vuelo.png', mascota='cuervo', n=16, filas=2,
         ax='pico_izq', ay='pico_izq', espejo=('izq', 'der'), escala='ojo', global_=1.12)
registra('cuervo-camina', job='9ed80934-2591-4c98-9e4e-f5e15f765745', creditos=3.25, nombre='camina', hoja='cuervo-camina.png', mascota='cuervo', n=12, filas=2,
         ax='masa', ay='abajo', espejo=('der', 'izq'), escala='ojo', global_=0.81)
registra('cuervo-aterriza', job='cf3349df-c439-4d24-96b6-3fe5ae3efbed', creditos=2, nombre='aterriza', hoja='cuervo-aterriza.png', mascota='cuervo', n=8, filas=2,
         ax='suelo', ay='abajo', aire=[(1, 3)], baja=(1, 4), espejo=('izq', 'der'), escala='ojo', bucle=False, global_=1.17,
         nota='de vuelo a posado: sigue a vuelo (cuadro 9, alas abajo) y termina en la pose de pie')
registra('cuervo-despega', job='de707447-5e7e-4bcd-9160-af52b7b64f72', creditos=2, nombre='despega', hoja='cuervo-despega.png', mascota='cuervo', n=8, filas=2,
         ax='suelo', ay='abajo', aire=[(5, 8)], sube=(4, 8), espejo=('izq', 'der'), escala='ojo', bucle=False, global_=1.21,
         nota='de posado a vuelo: empieza en la pose de pie y sigue con vuelo')
registra('cuervo-espia', job='3f69735c-206a-4fbe-80df-1099a6913366', creditos=2, nombre='espia', hoja='cuervo-espia.png', mascota='cuervo', n=8, filas=2,
         ax='cuerpo', ay='abajo', espejo=('der', 'izq'), escala=None,
         nota='primer plano, a la talla de su hoja: para igualarlo con las demás acciones del cuervo, × 0.73')
registra('cuervo-espaldas', job='b225adea-3685-47d0-8489-db734fb4f92a', creditos=2, nombre='espaldas', hoja='cuervo-espaldas.png', mascota='cuervo', n=8, filas=2,
         ax='masa', ay='abajo', escala=None, global_=1.05)
registra('cuervo-gira', job='02f9fa9e-cbd2-49cf-9c62-8a34ac9407b0', creditos=3.25, nombre='gira', hoja='cuervo-gira.png', mascota='cuervo', n=12, filas=2,
         ax='masa', ay='masa', espejo=('izq-a-der', 'der-a-izq'), escala=None, bucle=False,
         nota='cambia de dirección en vuelo: entra desde vuelo-izq y sale a vuelo-der (el espejo, al revés)')
registra('cuervo-roba', job='4d091ea1-bda7-4615-a01b-3242021f00ea', creditos=3.25, nombre='roba', hoja='cuervo-roba.png', mascota='cuervo', n=16, filas=2,
         ax='suelo', ay='abajo', aire=[(12, 16)], sube=(11, 13), espejo=('der', 'izq'), escala='ojo', bucle=False,
         nota='mira la moneda, picotea, la agarra (cuadro 7) y despega con ella (12); 15-16 se pueden alternar como vuelo con moneda')
registra('gato-camina', job='867115a4-bb71-4916-8c78-a9f44aeb7c4f', creditos=3.25, nombre='camina', hoja='gato-camina.png', mascota='gato', n=16, filas=2,
         ax='cabeza', ay='abajo', espejo=('der', 'izq'), escala='alto')
registra('gato-asoma', job='22b6e414-4475-41a2-819a-1c521bfde4f8', creditos=4, nombre='asoma', hoja='gato-asoma.png', mascota='gato', n=8, filas=2,
         ax='izq', ay='arriba', espejo=('der', 'izq'), escala=None, bucle=False, area_min_rel=0.02,
         nota='el borde recto es el del cuadro: se pega a un canto. Primer plano, a la talla de su hoja')
registra('gato-cola', job='2161aa7e-01b6-4268-af89-714b7d67a5a3', creditos=4, nombre='cola', hoja='gato-cola.png', mascota='gato', n=8, filas=2,
         ax='cabeza', ay='abajo', escala=None, global_=0.94,
         nota='sentado, mueve la cola: sigue a sienta (cuadro 8)')
registra('gato-espaldas', job='cb9aa17c-ea8a-4688-b989-91304414cb2c', creditos=2, nombre='espaldas', hoja='gato-espaldas.png', mascota='gato', n=8, filas=2,
         ax='cabeza', ay='abajo', escala='alto', global_=1.13)
registra('gato-salta', job='45e6bdb6-7278-4d5f-a4b3-693e707a2927', creditos=3.25, nombre='salta', hoja='gato-salta.png', mascota='gato', n=12, filas=2,
         ax='pies', ay='abajo', aire=[(5, 9)], escala=None, bucle=False,
         nota='susto: anticipación (3-4), salto (5-9), caída y recuperación (10-12)')
registra('gato-roba-pescado', job='7ad95f14-ab28-404e-9f80-8d462b9d446a', creditos=3.25, nombre='roba-pescado', hoja='gato-pescado.png', mascota='gato', n=8, total=16, sub=(0, 8), filas=2,
         ax='pies', ay='abajo', espejo=('der', 'izq'), escala=None, bucle=False,
         nota='mira, voltea a ver si lo ven, agarra (5), abraza (7) y arranca (8): sigue con huye-pescado')
registra('gato-huye-pescado', job='7ad95f14-ab28-404e-9f80-8d462b9d446a', creditos=0, nombre='huye-pescado', hoja='gato-pescado.png', mascota='gato', n=8, total=16, sub=(8, 16), filas=2,
         ax='cabeza', ay='celda', espejo=('der', 'izq'), escala=None,
         nota='carrera en bucle con el pescado abrazado')
registra('gato-sienta', job='baa39ee9-336d-44d1-992b-66504f0600c0', creditos=2, nombre='sienta', hoja='gato-sienta.png', mascota='gato', n=8, filas=2,
         ax='cabeza', ay='abajo', espejo=('der', 'izq'), escala=None, bucle=False,
         nota='de caminar a sentado: sigue a camina y empalma con cola')
registra('cuervo-vuelo-moneda', job='580a2c9a-97cd-4329-8fa3-9b609d9c83e1', creditos=3.25, nombre='vuelo-moneda', hoja='cuervo-vuelo-moneda.png', mascota='cuervo', n=16, filas=2,
         ax='pico_izq', ay='pico_izq', espejo=('izq', 'der'), escala='ojo', global_=1.12,
         nota='el mismo ciclo de vuelo con la moneda en el pico: sigue a roba')
