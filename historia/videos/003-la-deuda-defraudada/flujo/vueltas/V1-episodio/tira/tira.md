# Imagen + Constructor · V1-episodio · la tira del Ep. 3 fusionado

**Skills:** `estructura-visual-motion` y `alineacion-visual`, cargados con la herramienta Skill. Frases textuales:

> «Para concepto, combina **sustantivo + verbo** (archivo + desbordar, frontera + filtrar), nunca sustantivo + adjetivo.»
> (`estructura-visual-motion`, B, «Cuando piden planificar una escena o pieza»)

> «La idea que sostiene todo: **el espacio afirma relaciones**. […] Alinear bien es hacer que la geometría diga lo mismo que el
> contenido.» (`alineacion-visual`, introducción)

**Fecha:** 2026-12-12. **Sobre:** `../../../../guion-fusion-v1.md` (2427 palabras, 15 escenas), la biblia (`../../../biblia.md`) y el
inventario de Imagen V0b (`../../V0b-episodio/imagen.md`). No se generó nada ni se subió nada a R2.

## Qué hay en esta carpeta

| Archivo | Qué es |
|---|---|
| `acto-I.jpg` … `acto-V.jpg` | Una hoja por acto (≤ 400 KB; I 374, II 352, III 237, IV 300, V 351 KB), cuatro miniaturas por fila, en el orden del guion |
| `min/sNN-pN.jpg` | Las 69 miniaturas sueltas, 360 × 203, en grises (para Estructura: medir escala del dominante y tinta) |
| `armar_tira.py` | El script (Python + PIL). Lee los párrafos del guion, compone cada miniatura con las piezas de `public/` y arma las hojas. Corre en ~6 s: `python3 videos/003-la-deuda-defraudada/flujo/vueltas/V1-episodio/tira/armar_tira.py` desde `historia/` |
| `tira.json` | Los mismos datos de la tabla de abajo, por párrafo (palabras, respiro, tiempo, afirmación, piezas con ruta) |

**Cómo se leen las miniaturas.** En grises: la tinta negra gruesa con borde claro es el **rojo del corrector**; el trazo gris
discontinuo, el **ocre**; el bloque claro, una ficha; el bloque oscuro, tiza o pizarra; la trama con contorno discontinuo y la
palabra `BOCETO`, una pieza que **falta**. Una etiqueta negra en la esquina de una pieza dice que existe con reserva (`HACIA 1879`,
`VER CORONA`, `RESERVA`) o que se rehace (`REHACER: BANDA`). Encima de cada miniatura va la **rejilla de tercios de CLAUDE §5,
escalada** (x 96 · 640 · 960 · 1280 · 1824; y 140 · 360 · 540 · 720 · 984; los cuatro puntos fuertes en círculo), y cada plano
declara su esquema (A simetría, B escalones, C asimetría). Los rótulos van más grandes que en pantalla (≈ 40 px en 1920 contra
34/24/18) para que se lean a 360 px: miden **dónde** va el texto, no su tamaño.

**Bajada de R2.** `recursos.mjs bajar --video` no baja archivos sueltos (filtra por lo que nombra el `escenas.json` y el código) y
reescribe el manifiesto si una huella no coincide. Para no tocar el manifiesto, bajé **66 archivos sueltos (≈ 140 MB)** con el
mismo endpoint de R2 que usa el script (curl por el proxy) a sus rutas de `public/`, y comprobé que las 66 huellas sha256
coinciden con `recursos/manifiesto.json`. Quedan donde las deja la bajada (en `.gitignore`); nada se copió a `tira/`. `git status`
del repo: solo esta carpeta nueva.

**Tiempos.** Por párrafo: palabras × 0,478 s + los respiros de montaje anotados en el guion + el `[SILENCIO 2s]` (s04 ¶4, s14 ¶4).
Las `[PAUSA n s]` no se suman: van dentro de la toma. **Ojo:** la biblia midió los 0,478 s/palabra en la v7 **con** los respiros
incluidos (858 s de episodio por 1796 palabras), así que sumar encima los respiros los cuenta dos veces. Las dos lecturas:

| Acto | Párrafos | Palabras | Voz (× 0,478) | Respiros + silencios | **Tira (suma)** |
|---|---|---|---|---|---|
| I · s01–s03 | 20 | 622 | 4:57 | 49,5 s | **5:47** |
| II · s04–s06 | 19 | 530 | 4:13 | 53,0 s | **5:06** |
| III · s07–s09 | 8 | 385 | 3:04 | 29,5 s | **3:34** |
| IV · s10–s12 | 10 | 375 | 2:59 | 27,5 s | **3:27** |
| V · s13–s15 | 12 | 515 | 4:06 | 39,5 s | **4:46** |
| **Total** | **69** | **2427** | **19:20** | **199 s** | **22:39** (+ tarjeta ≈ 10 s) |

La cifra de la tira (22:39) es un **techo**; la del guion (19:20, con los respiros dentro de la razón) es la más probable. Entre
las dos está la cuenta «de abajo arriba» de Sonido (≈ 19:15 sin tarjeta). La cifra buena la da la toma de V2.

**Cuenta de miniaturas:** **69**, una por párrafo. **60 con pieza real** (todas sus imágenes existen en R2; 17 de ellas con una
pieza con reserva o que se rehace) y **9 con boceto** (les falta al menos una pieza): s01 ¶6, s06 ¶6, s08 ¶1, s10 ¶4, s12 ¶1–3,
s14 ¶2 y s14 ¶5. Dos son solo motor, sin pieza de R2: s03 ¶1 (el circuito del crédito) y s06 ¶3 (*los consolidados* a pantalla completa). Usa 50 piezas distintas de R2 más cuatro fondos.

## Tabla párrafo por párrafo

Rutas abreviadas como en `imagen.md`, todas bajo `public/`: `E3:` = `videos/003-la-deuda-defraudada/imagenes/` · `CX:` =
`compartido/imagenes/expediente/` · `P0:` = `videos/001-el-hombre/imagenes/higgsfield/` · `E1:` =
`videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/`. Fondos: corcho `CX:corcho/corcho-fondo-1920.jpg`; mesa
`E3:v5/fondos/fondo-mesa-expediente.jpg`; mapa `E3:v5/fondos/fondo-mapa-ruta-1825.jpg`; chincha `E3:v5/fondos/fondo-chincha-limpio.jpg`;
chinchaplano `E3:v5/fondos/fondo-chincha-plano.jpg`; papel = plano gris, sin pieza.

### Acto I · Por qué justo entonces (s01–s03) · 20 párrafos · ≈ 5:47

| Párrafo | Miniatura | Afirmación (≤ 25 palabras) | Sustantivo · verbo | Piezas | Tiempo |
|---|---|---|---|---|---|
| s01 ¶1 · 36 pal. | `acto-I.jpg` n.º 1 · `min/s01-p1.jpg` · esquema A · fondo corcho | El presidente y el intermediario sin nombre, a los lados; al centro, la carpeta APROBADO con el hueco de la cifra y el reloj vencido. | reclamo · aprobar | EXISTE: `E3:retratos/medallon-echenique.png` · `E3:retratos/medallon-silueta-civil-1830-chistera.png` · `E3:v5/utileria/carpeta-cerrada.png` · `CX:recortes/reloj-bolsillo.png` | **17,2 s** (17,2 voz + 0,0 respiro) |
| s01 ¶2 · 16 pal. | `acto-I.jpg` n.º 2 · `min/s01-p2.jpg` · esquema C · fondo corcho | La primera pregunta en tiza junto al saco de guano iluminado: la deuda creció cuando por fin había con qué pagar. | guano · inflarse | EXISTE: `E3:v5/utileria/saco-guano-abierto.png` | **11,1 s** (7,6 voz + 3,5 respiro) |
| s01 ¶3 · 28 pal. | `acto-I.jpg` n.º 3 · `min/s01-p3.jpg` · esquema B · fondo corcho | Dos pilas de vales a la misma escala, 5 y 24 millones; el rojo subraya la de 24. | pila · crecer | EXISTE: `E3:v5/utileria/pila-vales.png` | **19,9 s** (13,4 voz + 6,5 respiro) |
| s01 ¶4 · 34 pal. | `acto-I.jpg` n.º 4 · `min/s01-p4.jpg` · esquema C · fondo corcho | El informe de la junta marca más de la mitad de la pila; al lado, dos hojas de ley: una suspende, otra restaura. | ley · restaurar | EXISTE: `E3:v5/utileria/carpeta-abierta.png` · `E3:v5/utileria/folio-reclamo.png` · `E3:v5/utileria/pila-vales.png` · `E3:v5/utileria/hoja-ley.png` | **16,3 s** (16,3 voz + 0,0 respiro) |
| s01 ¶5 · 9 pal. | `acto-I.jpg` n.º 5 · `min/s01-p5.jpg` · esquema A · fondo corcho | La segunda pregunta, clavada en una nota amarilla del mismo corcho, donde volverá a contestarse. | nota · clavar | EXISTE: `CX:corcho/papeles/nota-amarilla.png` | **4,3 s** (4,3 voz + 0,0 respiro) |
| s01 ¶6 · 27 pal. | `acto-I.jpg` n.º 6 · `min/s01-p6.jpg` · esquema C · fondo corcho | Al intermediario sin nombre le cae una flecha de castigo, PRESO; al lado, un renglón encerrado en rojo de un libro de pagos. | intermediario · apresar | EXISTE: `E3:retratos/medallon-silueta-civil-1830-chistera.png` · **boceto:** libro de cuentas (lote C) | **14,4 s** (12,9 voz + 1,5 respiro) |
| s02 ¶1 · 37 pal. | `acto-I.jpg` n.º 7 · `min/s02-p1.jpg` · esquema A · fondo mesa | La pila de 1852 se abre en papeles viejos: un reclamo solo sobre la Mesa, de la guerra de independencia. | reclamo · cobrar | EXISTE: `E3:v5/utileria/folio-reclamo.png` | **19,7 s** (17,7 voz + 2,0 respiro) |
| s02 ¶2 · 32 pal. | `acto-I.jpg` n.º 8 · `min/s02-p2.jpg` · esquema C · fondo mesa | El ganado sale del cuadro y en su lugar queda el papel: el reclamo es lo que el Estado te debe por él. | ganado · deber | EXISTE: `CX:figuras/v7/ganado-camina/ganado-camina-01.png` · `E3:v5/utileria/folio-reclamo.png` | **17,8 s** (15,3 voz + 2,5 respiro) |
| s02 ¶3 · 36 pal. | `acto-I.jpg` n.º 9 · `min/s02-p3.jpg` · esquema C · fondo chincha | El reclamo gastado no vale nada hasta que aparece el mapa de las islas de Chincha: el guano. | guano · llegar | EXISTE: `CX:recortes/billete-gobierno.png` | **19,2 s** (17,2 voz + 2,0 respiro) |
| s02 ¶4 · 24 pal. | `acto-I.jpg` n.º 10 · `min/s02-p4.jpg` · esquema B · fondo chincha | Palas y cargas en las islas: muchos brazos, libres y forzados, sin un rótulo sobre ninguna figura. | brazos · cargar | EXISTE: `E3:chatgpt-v4/ciclos/chincha-pala/01-reposo.png` (reserva) · `CX:figuras/v7/chino-carga/chino-carga-01.png` · `E3:chatgpt-v4/ciclos/chincha-embarque/01-sostiene.png` (reserva) | **14,5 s** (11,5 voz + 3,0 respiro) |
| s02 ¶5 · 67 pal. | `acto-I.jpg` n.º 11 · `min/s02-p5.jpg` · esquema C · fondo corcho | Junto al saco de guano, los folios de reclamo pasan de gris a ocre, uno por uno: el guano les puso precio. | folios · valer | EXISTE: `E3:v5/utileria/saco-guano-abierto.png` · `E3:v5/utileria/folio-reclamo.png` | **35,5 s** (32,0 voz + 3,5 respiro) |
| s02 ¶6 · 45 pal. | `acto-I.jpg` n.º 12 · `min/s02-p6.jpg` · esquema B · fondo corcho | Castilla, la ley de 1850 y la carpeta del expediente en fila: el reclamo entra y el gobierno decide la suma. | ley · consolidar | EXISTE: `E3:retratos/medallon-castilla.png` · `E3:v5/utileria/hoja-ley.png` · `E3:v5/utileria/carpeta-cerrada.png` | **24,5 s** (21,5 voz + 3,0 respiro) |
| s02 ¶7 · 8 pal. | `acto-I.jpg` n.º 13 · `min/s02-p7.jpg` · esquema A · fondo corcho | El reloj se queda sobre la carpeta: cada reclamo tiene un plazo oficial. | plazo · vencer | EXISTE: `E3:v5/utileria/carpeta-cerrada.png` · `CX:recortes/reloj-bolsillo.png` | **5,3 s** (3,8 voz + 1,5 respiro) |
| s02 ¶8 · 34 pal. | `acto-I.jpg` n.º 14 · `min/s02-p8.jpg` · esquema B · fondo corcho | Reclamo, expediente y vale en fila: el reclamo aprobado se vuelve un papel del Estado que se puede vender. | vale · vender | EXISTE: `E3:v5/utileria/folio-reclamo.png` · `E3:v5/utileria/carpeta-cerrada.png` · `E3:v5/utileria/vale.png` · `P0:medallon-quiroz-b.png` | **19,3 s** (16,3 voz + 3,0 respiro) |
| s02 ¶9 · 32 pal. | `acto-I.jpg` n.º 15 · `min/s02-p9.jpg` · esquema C · fondo corcho | Echenique, presidente desde 1851, recibe una flecha de dinero de las casas del guano: préstamos personales. | presidente · deber | EXISTE: `CX:recortes/cuerpo-levita.png` · `E3:retratos/medallon-echenique.png` | **18,8 s** (15,3 voz + 3,5 respiro) |
| s03 ¶1 · 30 pal. | `acto-I.jpg` n.º 16 · `min/s03-p1.jpg` · esquema A · fondo papel | Un circuito cerrado, préstamo, pago y confianza: así se ve el crédito público. | crédito · pagar | solo motor (fichas y flechas) | **16,3 s** (14,3 voz + 2,0 respiro) |
| s03 ¶2 · 30 pal. | `acto-I.jpg` n.º 17 · `min/s03-p2.jpg` · esquema A · fondo corcho | Dos llaves sobre la hoja de la ley: dos huecos, uno para reconocer reclamos y otro para traspasarlos. | huecos · abrir | EXISTE: `E3:v5/utileria/hoja-ley.png` · `CX:recortes/llave-caja-real.png` (ver corona) | **16,8 s** (14,3 voz + 2,5 respiro) |
| s03 ¶3 · 49 pal. | `acto-I.jpg` n.º 18 · `min/s03-p3.jpg` · esquema B · fondo corcho | Cuatro manos en escalera: el primer dueño vende barato, el especulador compra, otro mueve el expediente y un funcionario aprueba. | especulador · comprar | EXISTE: `CX:figuras/v7/vende-reclamo/vende-reclamo-01.png` · `CX:recortes/bolsa-monedas.png` · `CX:figuras/v7/compra-reclamo/compra-reclamo-01.png` · `CX:figuras/v7/intermediario-tramite/intermediario-tramite-01.png` · `CX:figuras/v7/funcionario-aprueba/funcionario-aprueba-01.png` | **27,4 s** (23,4 voz + 4,0 respiro) |
| s03 ¶4 · 26 pal. | `acto-I.jpg` n.º 19 · `min/s03-p4.jpg` · esquema C · fondo papel | La definición en la pizarra, con el medallón de Quiroz: funcionarios coludidos con intereses privados. | corrupción · coludirse | EXISTE: `P0:medallon-quiroz-b.png` | **14,9 s** (12,4 voz + 2,5 respiro) |
| s03 ¶5 · 22 pal. | `acto-I.jpg` n.º 20 · `min/s03-p5.jpg` · esquema C · fondo corcho | El corcho del acto I entero: guano, ley con huecos, manos y la carpeta aprobada, unidos por hilos. | corcho · meterse | EXISTE: `E3:v5/utileria/saco-guano-abierto.png` · `E3:v5/utileria/hoja-ley.png` · `CX:recortes/llave-caja-real.png` (ver corona) · `CX:figuras/v7/compra-reclamo/compra-reclamo-01.png` · `E3:v5/utileria/carpeta-cerrada.png` · `E3:v5/utileria/pila-vales.png` | **13,5 s** (10,5 voz + 3,0 respiro) |

### Acto II · El caso y la red (s04–s06) · 19 párrafos · ≈ 5:06

| Párrafo | Miniatura | Afirmación (≤ 25 palabras) | Sustantivo · verbo | Piezas | Tiempo |
|---|---|---|---|---|---|
| s04 ¶1 · 24 pal. | `acto-II.jpg` n.º 1 · `min/s04-p1.jpg` · esquema C · fondo corcho | La carpeta aprobada del gancho recibe un nombre: Novoa, silueta sin rasgos, reclama por una hacienda. | reclamo · reclamar | EXISTE: `E3:v5/siluetas/medallon-silueta-novoa-presenta.png` · `E3:v5/utileria/carpeta-cerrada.png` | **14,0 s** (11,5 voz + 2,5 respiro) |
| s04 ¶2 · 30 pal. | `acto-II.jpg` n.º 2 · `min/s04-p2.jpg` · esquema A · fondo papel | Un solo renglón, aparte y sin montos cerca: quinientas personas esclavizadas; arriba, 1854, la abolición. | personas esclavizadas · contarse | EXISTE: `E3:v5/utileria/folio-reclamo.png` | **17,3 s** (14,3 voz + 3,0 respiro) |
| s04 ¶3 · 40 pal. | `acto-II.jpg` n.º 3 · `min/s04-p3.jpg` · esquema C · fondo corcho | La silueta del gancho recibe cara y nombre, Domingo Elías, y pide entre 500 000 y 600 000 pesos. | Elías · pedir | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) | **21,6 s** (19,1 voz + 2,5 respiro) |
| s04 ¶4 · 33 pal. | `acto-II.jpg` n.º 4 · `min/s04-p4.jpg` · esquema A · fondo corcho | La cifra llena el hueco del sello, 948 500 pesos en vales, y queda sola durante el silencio. | sello · aprobar | EXISTE: `E3:v5/utileria/carpeta-cerrada.png` | **17,8 s** (15,8 voz + 0,0 respiro + 2,0 silencio) |
| s04 ¶5 · 34 pal. | `acto-II.jpg` n.º 5 · `min/s04-p5.jpg` · esquema C · fondo corcho | Torrico, ministro de Guerra, y una flecha de favor que llega a la carpeta entre el no y el sí. | Torrico · intervenir | EXISTE: `E3:retratos/medallon-torrico.png` · `E3:v5/utileria/carpeta-cerrada.png` | **19,3 s** (16,3 voz + 3,0 respiro) |
| s04 ¶6 · 14 pal. | `acto-II.jpg` n.º 6 · `min/s04-p6.jpg` · esquema C · fondo corcho | Una carta doblada, sin fecha ni periódico, junto al acta de Elías: él lo contó. | carta · contar | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) · `E3:v5/utileria/carta-elias.png` | **8,7 s** (6,7 voz + 2,0 respiro) |
| s04 ¶7 · 18 pal. | `acto-II.jpg` n.º 7 · `min/s04-p7.jpg` · esquema B · fondo corcho | Pedido, aprobado y recibido en escalera, a escala del monto: el papel de Novoa, 180 000, es el más chico. | parte chica · recibir | EXISTE: `E3:v5/utileria/folio-reclamo.png` · `E3:v5/utileria/carpeta-cerrada.png` · `E3:v5/utileria/recibo-novoa.png` | **11,6 s** (8,6 voz + 3,0 respiro) |
| s04 ¶8 · 20 pal. | `acto-II.jpg` n.º 8 · `min/s04-p8.jpg` · esquema C · fondo corcho | Sobre el acta de Novoa cae el sello CONTINÚA: el gobierno no llevó a juicio a nadie. | acta · quedar impune | EXISTE: `CX:corcho/papeles/cartulina-a.png` · `E3:retratos/medallon-novoa.png` | **12,6 s** (9,6 voz + 3,0 respiro) |
| s05 ¶1 · 27 pal. | `acto-II.jpg` n.º 9 · `min/s05-p1.jpg` · esquema C · fondo corcho | Otro rostro entra al corcho: el mariscal La Fuente, con su acta y una acusación de 1831. | mariscal · pedir | EXISTE: `E3:retratos/medallon-la-fuente.png` · `CX:corcho/papeles/cartulina-a.png` | **14,9 s** (12,9 voz + 2,0 respiro) |
| s05 ¶2 · 44 pal. | `acto-II.jpg` n.º 10 · `min/s05-p2.jpg` · esquema C · fondo corcho | La carta de enero, con un solo fragmento subrayado, va del mariscal al ministro Mendiburu: firmar de preferencia. | carta · firmar | EXISTE: `E3:higgsfield/obj-19-carta-1852.png` · `E3:retratos/medallon-mendiburu.png` (hacia 1879) | **23,0 s** (21,0 voz + 2,0 respiro) |
| s05 ¶3 · 42 pal. | `acto-II.jpg` n.º 11 · `min/s05-p3.jpg` · esquema A · fondo corcho | Las dos cartas del mismo mariscal, lado a lado: en junio, cuarenta mil pesos «me pertenecen a mí exclusivamente». | cartas · pertenecer | EXISTE: `E3:higgsfield/obj-19-carta-1852.png` | **23,1 s** (20,1 voz + 3,0 respiro) |
| s05 ¶4 · 19 pal. | `acto-II.jpg` n.º 12 · `min/s05-p4.jpg` · esquema A · fondo papel | El grabado de 1855 entero: Torrico en una carroza tirada por gallinazos; Lima ya se burlaba. | grabado · retratar | EXISTE: `E3:grabado-1855-gratitud-de-los-gallinazos.png` | **15,1 s** (9,1 voz + 6,0 respiro) |
| s05 ¶5 · 21 pal. | `acto-II.jpg` n.º 13 · `min/s05-p5.jpg` · esquema C · fondo papel | La cámara llega al cigarro de Torrico: un lujo que representa los millones repartidos. | cigarro · repartir | EXISTE: `E3:grabado-1855-gratitud-de-los-gallinazos.png` | **13,0 s** (10,0 voz + 3,0 respiro) |
| s06 ¶1 · 32 pal. | `acto-II.jpg` n.º 14 · `min/s06-p1.jpg` · esquema B · fondo corcho | Expedientes apilados ante dos plazos de 1852, junio y octubre: los más fraudulentos llegan justo antes. | plazos · apurar | EXISTE: `E3:v5/utileria/carpeta-cerrada.png` · `CX:recortes/reloj-bolsillo.png` | **17,8 s** (15,3 voz + 2,5 respiro) |
| s06 ¶2 · 39 pal. | `acto-II.jpg` n.º 15 · `min/s06-p2.jpg` · esquema C · fondo corcho | Sobre la pila de 24 millones, una regla de cien casillas con dieciséis en tinta; los vales quedan en pocas manos. | regla · desviar | EXISTE: `E3:v5/utileria/pila-vales.png` · `CX:figuras/v7/tenedor-vales/tenedor-vales-01.png` | **21,6 s** (18,6 voz + 3,0 respiro) |
| s06 ¶3 · 40 pal. | `acto-II.jpg` n.º 16 · `min/s06-p3.jpg` · esquema A · fondo papel | La palabra del episodio, sola y quieta a pantalla completa: los consolidados. | los consolidados · nombrar | solo motor (fichas y flechas) | **22,6 s** (19,1 voz + 3,5 respiro) |
| s06 ¶4 · 16 pal. | `acto-II.jpg` n.º 17 · `min/s06-p4.jpg` · esquema A · fondo papel | Vuelve el grabado y se lee el pie de Quiroz: Torrico, «Cabecilla de los consolidados». | cabecilla · encabezar | EXISTE: `E3:grabado-1855-gratitud-de-los-gallinazos.png` | **10,6 s** (7,6 voz + 3,0 respiro) |
| s06 ¶5 · 29 pal. | `acto-II.jpg` n.º 18 · `min/s06-p5.jpg` · esquema C · fondo corcho | La cámara se abre: pila de 24, regla de 16 y acta de Torrico juntas. Así se infló la deuda. | deuda · inflarse | EXISTE: `E3:v5/utileria/pila-vales.png` · `CX:corcho/papeles/cartulina-a.png` · `E3:retratos/medallon-torrico.png` | **16,4 s** (13,9 voz + 2,5 respiro) |
| s06 ¶6 · 8 pal. | `acto-II.jpg` n.º 19 · `min/s06-p6.jpg` · esquema C · fondo corcho | Un vale sale de la pila y se detiene en el borde del corcho, donde asoma la postal de Londres. | vale · salir | EXISTE: `E3:v5/utileria/pila-vales.png` · `E3:v5/utileria/vale.png` · **boceto:** postal del Támesis (lote B) | **5,3 s** (3,8 voz + 1,5 respiro) |

### Acto III · El lavado (acto piloto) (s07–s09) · 8 párrafos · ≈ 3:34

| Párrafo | Miniatura | Afirmación (≤ 25 palabras) | Sustantivo · verbo | Piezas | Tiempo |
|---|---|---|---|---|---|
| s07 ¶1 · 37 pal. | `acto-III.jpg` n.º 1 · `min/s07-p1.jpg` · esquema C · fondo corcho | Echenique escribe a Murrieta, en Londres, y la flecha de favor apunta a Mendiburu, el de las cartas del mariscal. | recomendación · recomendar | EXISTE: `E3:retratos/medallon-echenique.png` · `E3:higgsfield/obj-19-carta-1852.png` · `E3:retratos/medallon-mendiburu.png` (hacia 1879) | **19,7 s** (17,7 voz + 2,0 respiro) |
| s07 ¶2 · 59 pal. | `acto-III.jpg` n.º 2 · `min/s07-p2.jpg` · esquema B · fondo mapa | Sobre la ruta Lima–Londres viajan dos sobres; el segundo encargo, subrayado: cambiar deuda interna por externa. | encargo · cambiar | EXISTE: `E3:retratos/medallon-mendiburu.png` (hacia 1879) · `E3:v5/utileria/sobre-pago.png` | **32,2 s** (28,2 voz + 4,0 respiro) |
| s07 ¶3 · 40 pal. | `acto-III.jpg` n.º 3 · `min/s07-p3.jpg` · esquema A · fondo mapa | En el Atlántico, el vale y el bono quietos lado a lado: la misma promesa de pago, Lima contra Londres. | bono · prometer | EXISTE: `E3:v5/utileria/vale.png` · `CX:recortes/bono-londres.png` | **24,1 s** (19,1 voz + 5,0 respiro) |
| s08 ¶1 · 56 pal. | `acto-III.jpg` n.º 4 · `min/s08-p1.jpg` · esquema A · fondo mesa | El mismo papel de mil pesos pesa distinto en dos balanzas de la misma escala: el vale, unos 400; el bono, casi 1000. | vale y bono · valer | EXISTE: `E3:v5/utileria/vale.png` · `CX:recortes/bono-londres.png` · **boceto:** balanza (lote A) · balanza (lote A) | **32,8 s** (26,8 voz + 6,0 respiro) |
| s08 ¶2 · 39 pal. | `acto-III.jpg` n.º 5 · `min/s08-p2.jpg` · esquema C · fondo mesa | Hegan en su cartulina y dos fajos iguales de dos millones, vales y bonos, unidos por el arco del canje. | canje · canjear | EXISTE: `E3:retratos/medallon-silueta-hegan.png` · `E3:v5/utileria/pila-vales.png` · `CX:recortes/bono-londres.png` | **18,6 s** (18,6 voz + 0,0 respiro) |
| s09 ¶1 · 63 pal. | `acto-III.jpg` n.º 6 · `min/s09-p1.jpg` · esquema C · fondo mesa | Una línea, FIRMA DEL CONTRATO, separa los vales juntados antes; el corrector rodea en ocre la mitad de la pila. | mitad · volverse externa | EXISTE: `E3:v5/utileria/pila-vales.png` · `CX:recortes/pliego-lacrado.png` · `CX:recortes/pliego-abierto.png` | **36,6 s** (30,1 voz + 6,5 respiro) |
| s09 ¶2 · 49 pal. | `acto-III.jpg` n.º 7 · `min/s09-p2.jpg` · esquema C · fondo mesa | Bajo el vale 6 %, bajo el bono 4,5 %; pero un cordel ata el crédito público y una carpeta INVESTIGACIÓN se cierra. | crédito · comprometer | EXISTE: `E3:v5/utileria/vale.png` · `CX:recortes/bono-londres.png` · `E3:v5/utileria/carpeta-cerrada.png` | **25,4 s** (23,4 voz + 2,0 respiro) |
| s09 ¶3 · 42 pal. | `acto-III.jpg` n.º 8 · `min/s09-p3.jpg` · esquema B · fondo mesa | Por un lado entran vales manchados, por el otro salen bonos limpios; LAVAR en tiza, y el cuervo se lleva una moneda. | lavado · lavar | EXISTE: `E3:v5/utileria/vale.png` · `CX:recortes/bono-londres.png` · `CX:mascotas/cuervo/cuervo-moneda.png` | **24,1 s** (20,1 voz + 4,0 respiro) |

### Acto IV · El que denunció (s10–s12) · 10 párrafos · ≈ 3:27

| Párrafo | Miniatura | Afirmación (≤ 25 palabras) | Sustantivo · verbo | Piezas | Tiempo |
|---|---|---|---|---|---|
| s10 ¶1 · 37 pal. | `acto-IV.jpg` n.º 1 · `min/s10-p1.jpg` · esquema C · fondo corcho | El recorte de El Comercio, agosto de 1853, sale de Elías con una flecha de denuncia. | denuncia · publicar | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) · `E3:v5/utileria/periodico.png` | **17,7 s** (17,7 voz + 0,0 respiro) |
| s10 ¶2 · 49 pal. | `acto-IV.jpg` n.º 2 · `min/s10-p2.jpg` · esquema C · fondo corcho | La flecha de castigo cae sobre el que denunció, LO APRESA, y de él sale otra: encabeza la revolución. | castigo · apresar | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) | **26,4 s** (23,4 voz + 3,0 respiro) |
| s10 ¶3 · 31 pal. | `acto-IV.jpg` n.º 3 · `min/s10-p3.jpg` · esquema C · fondo corcho | Bajo la foto de Elías, dos notas: cobra comisión por expedientes y Echenique le quita el carguío del guano. | intereses · defender | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) · `CX:recortes/pliego-abierto.png` | **20,8 s** (14,8 voz + 6,0 respiro) |
| s10 ¶4 · 12 pal. | `acto-IV.jpg` n.º 4 · `min/s10-p4.jpg` · esquema C · fondo corcho | Vuelve el borde del libro de pagos, con su renglón encerrado en rojo y todavía ilegible. | lista · faltar | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) · **boceto:** libro de cuentas (lote C) | **5,7 s** (5,7 voz + 0,0 respiro) |
| s11 ¶1 · 47 pal. | `acto-IV.jpg` n.º 5 · `min/s11-p1.jpg` · esquema A · fondo corcho | Dos flechas a la misma altura sobre Elías: LO APRESA a un lado, MINISTRO DE HACIENDA al otro; Echenique cuelga torcido. | ministro · llegar al poder | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) · `E3:retratos/medallon-echenique.png` · `E3:retratos/medallon-castilla.png` | **24,5 s** (22,5 voz + 2,0 respiro) |
| s11 ¶2 · 29 pal. | `acto-IV.jpg` n.º 6 · `min/s11-p2.jpg` · esquema C · fondo corcho | El libro de la defensa de 1855 dice «miles de familias»; al lado vuelven los vales en pocas manos. | defensa · defender | EXISTE: `E3:higgsfield/obj-18-libro-1855.png` · `CX:figuras/v7/tenedor-vales/tenedor-vales-01.png` | **16,4 s** (13,9 voz + 2,5 respiro) |
| s11 ¶3 · 24 pal. | `acto-IV.jpg` n.º 7 · `min/s11-p3.jpg` · esquema A · fondo corcho | La hoja del decreto de Huancayo, 3 de diciembre de 1854, quieta: Castilla libera para ganar apoyo y soldados. | decreto · liberar | EXISTE: `E3:v5/utileria/hoja-ley.png` · `E3:retratos/medallon-castilla.png` | **13,5 s** (11,5 voz + 2,0 respiro) |
| s12 ¶1 · 65 pal. | `acto-IV.jpg` n.º 8 · `min/s12-p1.jpg` · esquema C · fondo mesa | En el libro de pagos de la indemnización, un renglón encerrado en rojo: Domingo Elías, 111 000 pesos en vales. | lista de pagos · cobrar | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) · **boceto:** libro de cuentas, plano cercano (lote C) | **38,1 s** (31,1 voz + 7,0 respiro) |
| s12 ¶2 · 55 pal. | `acto-IV.jpg` n.º 9 · `min/s12-p2.jpg` · esquema C · fondo mesa | Marcas de duda al margen del libro; el vale de manumisión, junto al de consolidación, se paga casi entero. | vales nuevos · pagar | EXISTE: `E3:v5/utileria/vale.png` · **boceto:** libro de cuentas (lote C) · vale de manumisión (lote C) | **28,3 s** (26,3 voz + 2,0 respiro) |
| s12 ¶3 · 26 pal. | `acto-IV.jpg` n.º 10 · `min/s12-p3.jpg` · esquema A · fondo mesa | El recorte de 1853 y el libro de pagos de 1855, con la foto de Elías entre los dos: denunció y cobró. | Elías · repetir | EXISTE: `E3:v5/utileria/periodico.png` · `E3:retratos/medallon-elias.png` (rehacer: banda) · **boceto:** libro de cuentas cerrado (lote C) | **15,4 s** (12,4 voz + 3,0 respiro) |

### Acto V · La tabla rasa (s13–s15) · 12 párrafos · ≈ 4:46

| Párrafo | Miniatura | Afirmación (≤ 25 palabras) | Sustantivo · verbo | Piezas | Tiempo |
|---|---|---|---|---|---|
| s13 ¶1 · 46 pal. | `acto-V.jpg` n.º 1 · `min/s13-p1.jpg` · esquema C · fondo corcho | Vuelve el informe de la junta y la marca roja cubre más de la mitad de la pila: doce millones irregulares. | junta · encontrar | EXISTE: `E3:v5/utileria/carpeta-abierta.png` · `E3:v5/utileria/folio-reclamo.png` · `E3:v5/utileria/pila-vales.png` | **24,5 s** (22,0 voz + 2,5 respiro) |
| s13 ¶2 · 45 pal. | `acto-V.jpg` n.º 2 · `min/s13-p2.jpg` · esquema B · fondo corcho | La ley de 1856 suspende el pago, pero las tres fotos de los acusados cuelgan torcidas: huyeron antes del juicio. | acusados · huir | EXISTE: `E3:v5/utileria/hoja-ley.png` · `E3:retratos/medallon-torrico.png` · `E3:retratos/medallon-echenique.png` · `E3:retratos/medallon-mendiburu.png` (hacia 1879) | **26,0 s** (21,5 voz + 4,5 respiro) |
| s14 ¶1 · 58 pal. | `acto-V.jpg` n.º 3 · `min/s14-p1.jpg` · esquema C · fondo mesa | El vale endosado pasa de mano en mano; la petición de 1857 la encabeza Hegan, el del canje de los dos millones. | petición · protestar | EXISTE: `E3:v5/utileria/vale-reverso.png` · `CX:utileria/mano-tendida.png` · `CX:recortes/pliego-lacrado.png` · `E3:retratos/medallon-silueta-hegan.png` | **32,7 s** (27,7 voz + 5,0 respiro) |
| s14 ¶2 · 47 pal. | `acto-V.jpg` n.º 4 · `min/s14-p2.jpg` · esquema C · fondo chinchaplano | Dos cartulinas de diplomáticos y barcos de guerra en el horizonte de las islas: la presión cae sobre Castilla. | barcos · presionar | EXISTE: `E3:retratos/medallon-castilla.png` · **boceto:** barcos de guerra 1857 (lote B) | **26,5 s** (22,5 voz + 4,0 respiro) |
| s14 ¶3 · 18 pal. | `acto-V.jpg` n.º 5 · `min/s14-p3.jpg` · esquema C · fondo corcho | La flecha MINISTRO DE HACIENDA de Elías se tacha: ya se había ido antes de la ley. | Elías · dejar el cargo | EXISTE: `E3:retratos/medallon-elias.png` (rehacer: banda) | **12,6 s** (8,6 voz + 4,0 respiro) |
| s14 ¶4 · 48 pal. | `acto-V.jpg` n.º 6 · `min/s14-p4.jpg` · esquema A · fondo corcho | La ley de 1857 cae sobre la pila; el rojo del corrector se borra y queda solo el sello ABSUELTO. | ley · absolver | EXISTE: `E3:v5/utileria/pila-vales.png` · `E3:v5/utileria/hoja-ley.png` | **24,9 s** (22,9 voz + 0,0 respiro + 2,0 silencio) |
| s14 ¶5 · 44 pal. | `acto-V.jpg` n.º 7 · `min/s14-p5.jpg` · esquema C · fondo corcho | La nota amarilla del gancho vuelve; la junta, los bonos, los barcos y la ley brillan uno por uno como respuesta. | respuesta · restaurar | EXISTE: `CX:corcho/papeles/nota-amarilla.png` · `E3:v5/utileria/carpeta-abierta.png` · `CX:recortes/bono-londres.png` · `E3:v5/utileria/hoja-ley.png` · **boceto:** barcos (lote B) | **24,0 s** (21,0 voz + 3,0 respiro) |
| s15 ¶1 · 47 pal. | `acto-V.jpg` n.º 8 · `min/s15-p1.jpg` · esquema C · fondo corcho | Dos actas con sus sellos, SIN PENA REGISTRADA y ASCENDIDO, junto a la pizarra: sin sentencia no quiere decir sin corrupción. | actas · condenar | EXISTE: `CX:corcho/papeles/cartulina-a.png` | **25,0 s** (22,5 voz + 2,5 respiro) |
| s15 ¶2 · 29 pal. | `acto-V.jpg` n.º 9 · `min/s15-p2.jpg` · esquema B · fondo corcho | Dos pilas a la misma escala, 1840–1849 con 25 millones y 1850–1859 con 50: la década costó el doble. | pilas · duplicar | EXISTE: `E3:v5/utileria/pila-vales.png` | **20,9 s** (13,9 voz + 7,0 respiro) |
| s15 ¶3 · 35 pal. | `acto-V.jpg` n.º 10 · `min/s15-p3.jpg` · esquema C · fondo corcho | Un hilo sale de la ley de 1857 hacia la derecha y el riel de fechas se estira hasta 1869. | riel · seguir | EXISTE: `E3:v5/utileria/hoja-ley.png` | **18,7 s** (16,7 voz + 2,0 respiro) |
| s15 ¶4 · 69 pal. | `acto-V.jpg` n.º 11 · `min/s15-p4.jpg` · esquema C · fondo corcho | La lista de accionistas de Dreyfus, renglón por renglón; el corrector subraya a Nicanor González y lo une a los consolidados. | lista · firmar | EXISTE: `E1:v8/carta-lista-abierta.png` · `E3:retratos/medallon-silueta-nicanor-gonzalez.png` | **34,5 s** (33,0 voz + 1,5 respiro) |
| s15 ¶5 · 29 pal. | `acto-V.jpg` n.º 12 · `min/s15-p5.jpg` · esquema C · fondo corcho | La cita del control casi monopólico y las pruebas de imprenta que se cierran sobre el corcho: la cuenta sigue. | cuenta · seguir | EXISTE: `P0:obj-pruebas-imprenta.png` | **15,4 s** (13,9 voz + 1,5 respiro) |

## Párrafos sin cuadro claro

Regla de V1: si una frase no tiene cuadro, sobra la frase o falta la escena. Con la voz tapada, estos no cuentan solos:

1. **s02 ¶5 (67 palabras, 35,5 s: el más largo del acto I).** Cuatro ideas en un párrafo: el Estado es dueño del guano, el arreglo
   de 1849 con Londres, la deuda interna y «por eso el guano les puso precio». El cuadro solo puede afirmar la última (folios de gris
   a ocre); 1849 y *deuda interna* quedan como rótulos que pasan. **Falta un cuadro** (partir el párrafo en dos planos: el guano
   del Estado y el arreglo de 1849, después los folios que se vuelven ocre) o sobra la frase de 1849 aquí, que s07 recuerda igual.
2. **s04 ¶6 «Lo sabemos por Elías…» (8,7 s).** El verbo (*contar*) no se ve: una carta doblada sin fecha no dice quién la escribió
   ni a quién. Es una frase de servicio. **Sobra la frase**, o la carta lleva ya la flecha que la une a Echenique y vuelve en s10.
3. **s09 ¶2 (49 palabras).** Tres ideas: el bono rendía menos interés, el Estado comprometía su crédito en Londres, y los canjes
   impedían investigar. 6 % contra 4,5 % se dibuja; el crédito comprometido y la investigación bloqueada solo tienen cordel y
   carpeta, que no afirman nada sin la voz. **Falta la escena** (el circuito del crédito de s03 que se rompe o se ata a Londres,
   con su rojo) o sobra la tercera frase. Es del acto piloto: resolverlo antes de V2.
4. **s12 ¶2 (55 palabras).** Tres ideas: listas infladas con muertos, vales pagados casi a la par, favores políticos. Las marcas `?`
   y el vale de manumisión (que falta) solo cubren las dos primeras; «favores políticos» no tiene imagen hasta s12 ¶3.
5. **s15 ¶3 (35 palabras).** «Compañías extranjeras que compraban a funcionarios para ganar contratos del guano»: el hilo que sale
   de la ley y el riel que se estira no muestran ni compañía ni soborno. **Falta el cuadro** (la flecha `soborno` de la galería de
   flechas, de una casa extranjera a un funcionario, apuntando a 1869).
6. **s15 ¶5 (29 palabras).** El cierre del episodio solo tiene una cita y las pruebas de imprenta. *Monopolio* y *finanzas* no se ven;
   lo que sí se ve es que el libro se cierra. Aceptable como cierre de serie, pero la cuenta que «sigue» no está en la imagen: la pila
   de 50 millones de s15 ¶2 podría quedar a la vista cuando se cierran las pruebas.

Al límite, pero con cuadro: s03 ¶1 (el crédito público es solo un circuito de fichas, sin pieza; se entiende como concepto), s11 ¶3
(el decreto se ve, el «para ganar respaldo y reclutar soldados» no) y s14 ¶5 (el eco brilla pieza por pieza: funciona solo si cada
pieza ya estuvo en el corcho de la hoja V).

## Otros hallazgos de la tira

- **Tres cartas, una sola imagen.** La carta de enero y la de junio de La Fuente (s05 ¶2–3) y la de Echenique a Murrieta (s07 ¶1)
  usan la misma pieza, `E3:higgsfield/obj-19-carta-1852.png`. En s07 ¶1 la carta a Murrieta queda junto a Mendiburu y a las de
  La Fuente, y la imagen afirma que es la misma carta. Hace falta una variante sin generar: otro papel de R2, otro sello, el
  sobre (`E3:v5/utileria/sobre-pago.png`) o la carta girada con cabecera de Londres por motor.
- **Elías con banda en 10 miniaturas** (s04 ¶3 y ¶6, s10 ¶1–4, s11 ¶1, s12 ¶1 y ¶3, s14 ¶3): con la banda presidencial se lee como
  presidente junto a Echenique en el acto IV, donde es preso y después ministro. Lote D (o recorte por programa) antes del acto IV.
- **Mendiburu, retrato de hacia 1879, como dominante del acto piloto** (s07 ¶1, s07 ¶2; también s05 ¶2 y s13 ¶2). Es la cara del
  viaje a Londres de 1853 con 74 años. El rótulo `RETRATO DE HACIA 1879` tiene que estar en s07, no solo en s05.
- **Las proporciones que afirman la tira** se respetaron con la misma escala y la misma base: pilas de 5 y 24 (s01 ¶3); 25 y 50
  (s15 ¶2); pedido, aprobado y recibido de Novoa a escala del monto (s04 ¶7, el papel de Novoa a un quinto del aprobado); las dos
  balanzas iguales (s08 ¶1). La mitad en ocre de s09 ¶1 rodea «cerca de la mitad», sin cifra.
- **Corcho por hoja.** La pila de vales aparece en 11 miniaturas de las cinco hojas: es la constante que hace legible la
  progresión del rojo (s01 subrayado → s09 mitad en ocre → s13 marca roja → s14 borrado). En grises, el «rojo que se borra» de s14 ¶4
  solo se distingue por el rastro claro discontinuo: en color hay que comprobar que el borrado se vea como pérdida del corrector y no
  como un error de render.
- **Párrafos largos.** s12 ¶1 (38,1 s), s09 ¶1 (36,6 s), s02 ¶5 (35,5 s) y s15 ¶4 (34,5 s) piden más de un plano: la miniatura
  muestra el plano final del párrafo, el que queda quieto en el respiro.

## Piezas que el acto piloto III necesita y no existen

| Pieza | Párrafo | Estado | Sin ella |
|---|---|---|---|
| **Dos balanzas de mercado**, el mismo modelo, plato y fiel separados (lote A) | s08 ¶1 (32,8 s, intensidad 4: el ejemplo de 400 contra casi 1000) | **FALTA**. `E3:chatgpt/obj-31-balanza.png` es del lote de noviembre (no se usa). `imagen.md` propone primero un SVG propio en tinta | El párrafo de mayor carga conceptual del acto se queda en boceto. Es la única miniatura del acto III con boceto |
| **Postal del Támesis hacia 1853** (lote B) | s06 ¶6 (el vale llega al borde del corcho) → s07 (la postal se vuelve mapa) | **FALTA** (`E2:fondos/city-tamesis-1822.jpg` es de 1822, otra ciudad) | El paso del corcho al Atlántico pierde su bisagra: en la tira, s07 ¶2–3 entran directo al mapa `fondo-mapa-ruta-1825.jpg`, que funciona solo |
| **Variante de la carta a Murrieta** | s07 ¶1 | Existe la pieza, pero es la misma de las cartas de La Fuente (ver arriba) | La imagen afirma que las tres cartas son una |

El resto del acto III existe en R2: Mendiburu (con reserva), Echenique, sobres, vale, bono, Hegan, pila y bonos para los fajos,
pliegos de Uribarren y Montané, cuervo, la Mesa y el mapa. Las fichas, la línea `FIRMA DEL CONTRATO`, la mancha roja del vale,
`6 %`/`4,5 %`, `LAVAR` en tiza y las flechas del canje son del motor.
