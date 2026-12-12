# Notas de Pantalla · V1 · tira (Ep. 2 «Saqueo patriota»)

<!-- Escrito el 2026-12-12 sobre la pieza de pieza.md (tira_v1*.jpg, cuadros/, bocetos/). Solo lectura de escenas.json. Sin commits. -->

- **Skills cargados con la herramienta Skill** (los del repo, `.claude/skills/<nombre>/SKILL.md`):
  - `teoria-del-color`, §8 «Contexto: fondo, escala, luz, medio»: «El tamaño es parte del color.»
  - `alineacion-visual`, §7 «Texto»: «Posición de un texto respecto de una imagen: arriba se lee como encabezado, debajo como pie,
    al costado deja espacio para explicar, encima como rótulo integrado.»
  - `skill-tipografico`, §6 «Énfasis: di qué función cumple»: «Prueba obligada: lee seguidos solo los fragmentos destacados. Si
    prometen algo que el texto limita o desmiente, devuelve al destacado las palabras que faltan.»
- **Pieza revisada:** las 61 celdas de `tira_v1.jpg` y sus tiras por acto, los 15 bocetos de Imagen (`bocetos/*.svg` y `.png`,
  más `hoja_bocetos.png`), `notas_imagen.md` y `pieza.md`. Los rótulos se contaron en `escenas.json` (props `piezas` con
  `pie` y `sello`, capas de texto de las ventanas, `actas`, `encima` y `rielCuadro.abajo`), que no se tocó.
- **Cómo se contó** (medido; script en el scratchpad de la sesión, `v1/contar.py`, que usa las funciones de
  `scripts/composicion_comprueba.py`):
  - **Párrafo:** la ventana de cada fila es la del motor con la voz v7 (`tiempos_v1.json`, `motor_v7`: del inicio del párrafo
    al inicio del siguiente). Es la única pantalla que existe: la v8 no tiene montaje todavía. Los ids son los de la v8.
  - **Rótulo:** toda pieza con texto que hay que leer: ficha, tira, foto con pie, sello, acta (una pieza; sus campos van por
    dentro), capa de texto de una ventana o etiqueta de imagen, y texto de `encima`. Fuera: topónimos, textos de 3 caracteres
    o menos, la referencia de página y el riel (los rótulos de `abajo` van aparte, entre paréntesis).
  - **Nuevos a la vez:** cuántos entran en una ventana cualquiera de 2 s (el mismo criterio que la V0).
  - **Encendidos y visibles:** cada 0,25 s, lo que ve la cámara asentada (`piezas_a_la_vista`), más los textos de `encima` y el
    acta abierta. Con velo opaco o acta abierta, solo cuenta lo que está encima. Atenuadas y apagadas cuentan como visibles, no
    como encendidas. Mientras la cámara viaja o está en mapa no se mide: la columna «sin medir» dice qué parte del párrafo es.
- **Qué NO cubre:** no vi movimiento (es una tira de cuadros fijos). La simulación de daltonismo se hizo sobre pares, no sobre
  cuadros en color. La rejilla de los bocetos se midió con un ancho de texto estimado (0,6 em por carácter): es aproximada.

## Lo que cierra y lo que abre (en cinco líneas)

1. **Rótulos:** 188 nuevos en el episodio (+18 del riel). **Más de 2 nuevos a la vez:** s01.p2 (3), s02.p3 (3, solo en el
   programa) y **s09.p9 (5 en 1,5 s)**. **Más de 4 encendidos:** s01.p6, s05.p2, s06.p3, s07.p4 y **s09.p9 (7, durante 11,5 s)**.
2. **El rojo:** la tira todavía muestra el reparto de la V0 sin aplicar. Hay 23 filetes, 7 textos y 3 cajas en rojo, más 40
   flechas de dinero, y ningún sello rojo. La decisión de la V0 se aplica en V2: abajo va, fila por fila, qué cambia.
3. **En grises el rojo no se distingue como rojo.** Da un gris medio (Y = 0,111). Es el mismo valor que el añil y casi el del
   ocre oscuro, y en la tira es igual al corcho (~79 de 255). El filete ocupa ~1 px a 360 px. La letra roja sobre lo oscuro sale
   como el texto más débil del cuadro (s00.p3, CONFISCADA): el énfasis queda al revés.
4. **Bocetos:** el reparto de la cabecera de la V0 se cumple (letra en papel sobre lo oscuro). Pero 3 bocetos pasan de 4
   rótulos encendidos (s02.p2, s09.p1 y s09.p6), usan 4 a 6 tamaños de letra y los sellos de castigo flotan lejos de su persona.
   Las placas RETRATO PÓSTUMO y RETRATO DE 1851 miden 6,75 px a 360 px: se descifran, pero no se leen de un vistazo.
5. **Rótulos con base vieja:** tres textos nuevos, abajo. Además, «V, P. 26» es una página equivocada (la base está en la tabla 1,
   p. 13), y RAMÓN CASTILLA está escrito justo en el lugar de la rúbrica.

## 1. Los rótulos por fila, contados antes de dibujar

Columnas: nuevos en el párrafo (entre paréntesis, los del riel) · máximo de nuevos en 2 s · máximo de encendidos · máximo de
visibles · parte del párrafo sin medir (cámara en viaje o en mapa) · tope pasado. Topes: 2 nuevos, 4 encendidos y 6 visibles
(`historia/CLAUDE.md` §5).

| Fila | Nuevos | Máx. nuevos en 2 s | Máx. encendidos | Máx. visibles | Sin medir | Pasa el tope |
|---|---|---|---|---|---|---|
| s00.p1 | 3 (+1) | 2 | 2 | 2 | 2 % | — |
| s00.p2 | 1 (+0) | 1 | 2 | 2 | 69 % | — |
| s00.p3 | 4 (+1) | 1 | 3 | 3 | 17 % | — |
| s00.p4 | 2 (+0) | 1 | 2 | 2 | 33 % | — |
| s01.p1 | 0 (+0) | 0 | 0 | 2 | 29 % | — |
| s01.p2 | 4 (+1) | 3 | 4 | 4 | 34 % | **>2 nuevos** |
| s01.p3 | 1 (+0) | 1 | 4 | 4 | 87 % | — |
| s01.p4 | 2 (+0) | 1 | 4 | 5 | 30 % | — |
| s01.p5 | 2 (+0) | 1 | 2 | 5 | 83 % | — |
| s01.p6 | 2 (+0) | 1 | 5 | 7 | 26 % | **>4 encendidos** · **>6 visibles** |
| s01.p7 | 1 (+0) | 1 | 4 | 6 | 17 % | — |
| s01.p8 | 1 (+0) | 1 | 1 | 1 | 63 % | — |
| s02.p1 | 3 (+0) | 2 | 3 | 3 | 65 % | — |
| s02.p2 | 6 (+0) | 2 | 3 | 4 | 26 % | — |
| s02.p3 | 5 (+1) | 3 | 1 | 1 | 2 % | **>2 nuevos** |
| s02.p4 | 0 (+0) | 0 | 1 | 1 | 0 % | — |
| s02.p5 | 3 (+0) | 2 | 1 | 1 | 0 % | — |
| s02.p6 | 2 (+0) | 1 | 4 | 4 | 39 % | — |
| s02.p7 | 3 (+1) | 2 | 3 | 6 | 19 % | — |
| s02.p8 | 2 (+0) | 2 | 3 | 3 | 14 % | — |
| s03.p1 | 2 (+0) | 2 | 3 | 3 | 22 % | — |
| s03.p2 | 6 (+1) | 2 | 2 | 3 | 9 % | — |
| s03.p3 | 5 (+0) | 2 | 3 | 3 | 8 % | — |
| s03.p4 | 3 (+0) | 1 | 4 | 5 | 18 % | — |
| s03.p5 | 2 (+0) | 1 | 3 | 5 | 30 % | — |
| s04.p1 | 6 (+1) | 2 | 4 | 6 | 60 % | — |
| s04.p2 | 2 (+1) | 2 | 2 | 2 | 8 % | — |
| s04.p3 | 3 (+0) | 1 | 4 | 4 | 3 % | — |
| s04.p4 | 1 (+0) | 1 | 2 | 3 | 30 % | — |
| s04.p5 | 3 (+0) | 1 | 3 | 3 | 16 % | — |
| s05.p1 | 2 (+0) | 1 | 3 | 4 | 26 % | — |
| s05.p2 | 3 (+1) | 2 | 5 | 6 | 16 % | **>4 encendidos** |
| s05.p3 | 5 (+1) | 2 | 3 | 3 | 13 % | — |
| s05.p4 | 2 (+0) | 1 | 4 | 4 | 7 % | — |
| s05.p5 | 2 (+0) | 1 | 4 | 4 | 75 % | — |
| s05.p6 | 1 (+0) | 1 | 0 | 0 | 100 % | — |
| s06.p1 | 4 (+1) | 1 | 2 | 2 | 34 % | — |
| s06.p2 | 3 (+0) | 1 | 3 | 3 | 27 % | — |
| s06.p3 | 4 (+2) | 1 | 5 | 6 | 12 % | **>4 encendidos** |
| s06.p4 | 4 (+0) | 2 | 4 | 4 | 32 % | — |
| s06.p5 | 2 (+0) | 1 | 4 | 5 | 21 % | — |
| s07.p1 | 3 (+1) | 1 | 4 | 5 | 21 % | — |
| s07.p2 | 7 (+0) | 2 | 4 | 6 | 36 % | — |
| s07.p3 | 2 (+0) | 1 | 3 | 3 | 17 % | — |
| s07.p4 | 3 (+0) | 1 | 5 | 7 | 15 % | **>4 encendidos** · **>6 visibles** |
| s07.p5 | 1 (+0) | 1 | 4 | 6 | 6 % | — |
| s08.p1 | 6 (+1) | 2 | 4 | 6 | 16 % | — |
| s08.p2 | 2 (+0) | 1 | 4 | 4 | 21 % | — |
| s08.p3 | 1 (+0) | 1 | 2 | 3 | 23 % | — |
| s08.p4 | 2 (+0) | 1 | 4 | 4 | 18 % | — |
| s08.p5 | 5 (+1) | 2 | 3 | 3 | 11 % | — |
| s08.p6 | 1 (+0) | 1 | 2 | 2 | 46 % | — |
| s09.p1 | 3 (+0) | 2 | 3 | 3 | 44 % | — |
| s09.p2 | 5 (+1) | 1 | 4 | 4 | 5 % | — |
| s09.p3 | 4 (+0) | 1 | 4 | 5 | 17 % | — |
| s09.p4 | 5 (+1) | 1 | 3 | 3 | 20 % | — |
| s09.p5 | 3 (+0) | 1 | 2 | 3 | 35 % | — |
| s09.p6 | 7 (+0) | 2 | 3 | 4 | 30 % | — |
| s09.p7 | 4 (+0) | 1 | 3 | 4 | 79 % | — |
| s09.p8 | 6 (+0) | 2 | 3 | 5 | 39 % | — |
| s09.p9 | 6 (+0) | 5 | 7 | 7 | 0 % | **>2 nuevos** · **>4 encendidos** · **>6 visibles** |

**Por escena** (suma de nuevos · máximo de nuevos en 2 s · máximo de encendidos · máximo de visibles):

| Escena | Nuevos (+riel) | Nuevos en 2 s | Encendidos | Visibles |
|---|---|---|---|---|
| s00 | 10 (+2) | 2 | 3 | 3 |
| s01 | 13 (+1) | **3** | **5** | **7** |
| s02 | 24 (+2) | **3** | 4 | 6 |
| s03 | 18 (+1) | 2 | 4 | 5 |
| s04 | 15 (+2) | 2 | 4 | 6 |
| s05 | 15 (+2) | 2 | **5** | 6 |
| s06 | 17 (+3) | 2 | **5** | 6 |
| s07 | 16 (+1) | 2 | **5** | **7** |
| s08 | 17 (+2) | 2 | 4 | 6 |
| s09 | 43 (+2) | **5** | **7** | **7** |

Las actas pasan: sus cinco campos entran de a uno, cada 0,8 a 1,4 s, y nunca hay más de 2 en 2 s.

### Dónde se pasa, qué pasa y qué propongo

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado | Vuelta |
|---|---|---|---|---|---|---|---|
| 1 | **s09.p9** (199,2–212 s de escena) | **5 nuevos en 1,5 s y 7 encendidos durante 11,5 s.** Entran PRÓXIMO · 1850, LA DEUDA DEFRAUDADA, la pregunta, y del documento de la ley LEY · 16 DE MARZO DE 1850 (17 px), RAMÓN CASTILLA (16 px) y RECREACIÓN (18 px). Además entra la tarjeta ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES. Esa tarjeta entra 2 s **después** de que la voz la dijo, que en la v8 está al final de s09.p8. → (a) La tarjeta de Echenique pasa a s09.p8, con su frase. (b) Se borran del documento LEY · 16 DE MARZO y RAMÓN CASTILLA: son utilería que no se lee, y el nombre se lee como firma (nota 14). (c) PRÓXIMO y el título forman un solo bloque. Queda: cabecera, RECREACIÓN y la pregunta, 3 encendidos y 2 nuevos a la vez | Animación, Constructor, Imagen | ritmo | Avisa en V1. Animación bloquea en V2 (`CLAUDE.md` §5) | medido | V2/V3 de s09 |
| 2 | **s01.p6** | 5 encendidos y 7 visibles durante 6 s: V_BAHIA, ERARIO21, ELITE y DEUDA14, más la placa SEGÚN ALFONSO W. QUIROZ. → Atenuar V_BAHIA cuando entra DEUDA14: es del párrafo p2, y el desembarco ya pasó. Dentro de una hoja, lo anterior se atenúa (`CLAUDE.md` §5) | Animación | ritmo | igual que el 1 | medido | V2 (acto 1) |
| 3 | **s07.p4** | 5 encendidos y 7 visibles durante 3,25 s: SOCIOS, QUIROS, ERARIO40 y G50, más la placa SEGÚN QUIROZ: SOBORNOS…. → Atenuar ERARIO40 y G50 (son de p2 y p3) cuando entra la placa | Animación | ritmo | igual | medido | V3 (acto 4) |
| 4 | **s05.p2** | 5 encendidos durante 2 s: MITAD, CONTRATO25, V_MITAD, OFI_BOL y la placa de Quiroz. → Atenuar MITAD, que viene de s00, cuando entra OFI_BOL | Animación | ritmo | igual (corto) | medido | V3 (acto 3) |
| 5 | **s06.p3** | 5 encendidos durante 0,5 s (IMPUESTO, T_BARCO, WITT, GIBBS25 y V_AREQUIPA). La V0 ya lo vio. → Atenuar IMPUESTO y T_BARCO al entrar WITT | Animación | adorno | no (< 1 s) | medido | V3 |
| 6 | **s01.p2** | 3 nuevos en 1,7 s: el pie SAN MARTÍN (6,8 s), el pie de V_BAHIA (8,3 s) y la capa 8 DE SEPTIEMBRE DE 1820 · DESEMBARCA (8,5 s). → Separar el pie de la ventana de su capa por 1 s, o quitar el pie de V_BAHIA: la capa ya dice el lugar y la fecha. El boceto de Imagen deja 2, y está bien | Animación, Imagen | ritmo | igual | medido | V2 |
| 7 | **s02.p3** | El programa da 3 nuevos en 0,3 s (46,5–46,8 s): la capa REALISTAS = FIELES A ESPAÑA, el sello EXPULSADO · 1822 en la foto de Monteagudo y la tira SECUESTRO. **A la vista** sale uno solo, porque la cámara deja la ventana a los 0,9 s de entrar. La capa entra cuando la cámara ya se va, y el sello cae fuera de cuadro, 27 s después de que la voz lo dijo. → La capa REALISTAS entra con la cámara asentada en V_VALLE. El sello de la foto cae con el del acta (39,98 s) o se quita: el acta ya lo lleva | Animación | ritmo | no | medido (cámara) | V2 |
| 8 | Filas con más del 60 % sin medir: s00.p2, s01.p3, s01.p5, s01.p8, s02.p1, s04.p1, s05.p5, **s05.p6 (100 %)** y s09.p7 | Ahí la cámara viaja o está en mapa la mayor parte del párrafo, y el conteo de encendidos no las cubre. Son las mismas filas que en la tira «no se leen a 360 px» (pieza.md). → Contarlas a mano sobre el render de revisión de V2 | Animación, Constructor | — | — | sin medir | V2/V3 |

## 2. El reparto del rojo en la tira

### Dónde aparece hoy (`escenas.json`; la tira lo muestra en grises)

La decisión de la V0 todavía no se aplicó al motor: se aplica en V2 (decision.md, «Pantalla, V2»). Este es el estado que
dibuja la tira, con lo que tiene que pasar en cada caso según la biblia («Pantalla»: corrector, culpa y castigo; sobre lo oscuro,
letra en papel y filete rojo; EXPULSADO y DESTITUIDO son castigo; IMPAGO no va en rojo).

| Fila donde entra | Pieza | Rojo hoy | Según la V0 |
|---|---|---|---|
| s00 (heredadas) | EP1/T300, EP1/CREDITO, EP1/HERENCIA | filete | **sale** (heredadas del Ep. 1; las cambia el Constructor en el motor) |
| s00.p2 | PREG | filete | **sale** (es la pregunta) |
| s00.p3 | V_LIMA «CONFISCADA» | letra sobre cartela | **cambia:** letra papel con filete rojo (culpa) |
| s00.p4 | IMPAGO · 1826 | filete | **sale:** IMPAGO no va en rojo |
| s01.p2 | VIRREINATO | filete | **sale** (concepto) |
| s02.p2 | EXPROPIA | filete | queda (culpa) |
| s02.p2 / s02.p3 | sellos EXPULSADO · 1822 (acta y foto) | tinta (`estado`) | **pasa a rojo** (castigo) |
| s02.p3 | SECUESTRO | filete | **sale** (concepto) |
| s03.p3 | T_BILLETE | filete | **sale** (concepto) |
| s03.p4 | T_PILA | filete | queda (culpa) |
| s03.p5 | «SE VOLVIÓ DEUDA» (120 px, sobre velo) | letra sobre negro, 2,63:1 | **cambia:** letra papel y trazo rojo |
| s04.p4 | IMPROPIOS | filete | queda (culpa) |
| s05.p3 | V_PATIO: caja (barras del bono) y «IMPAGO · 1826» | caja y letra | **sale:** las barras son pérdida (apagado `#6b5332`) e IMPAGO pasa a papel sin rojo |
| s05.p3 | A30 | filete | **sale** (pérdida) |
| s05.p5 | DEUDA18 | filete | **sale** (dato) |
| s06.p2 | T_PINA | filete | **sale** (concepto) |
| s06.p2 | T_BARCO | filete | queda (culpa) |
| s06.p4 | PREFECTO, FORTUNA | filete | **salen** (concepto; acusación sin respaldo propio) |
| s07.p3 | G50 | filete | **sale** (dato) |
| s08.p1 | V_CONSIG, la flecha del adelanto | trazo | queda (usura) |
| s08.p2 | V_CONSIG «HASTA 1 % DE INTERÉS AL MES» | letra sobre cartela | **cambia:** letra papel con filete rojo (culpa) |
| s08.p2 | SOBORNAR | filete | queda (culpa) |
| s08.p4 | SOMB1 | filete | queda (culpa) |
| s08.p5 | V_CLAY: caja y «DICE 25 · VALE ≈ 5» | caja y letra | **sale:** es pérdida (apagado), letra papel |
| s09.p2 | V_CANJE «CASI EL DOBLE DE LO PRESTADO» | letra (énfasis EL DOBLE) sobre cartela | **cambia** el texto (nota 12) y la letra pasa a papel con filete rojo |
| s09.p3 | DUPLICAN | filete | queda (culpa); cambia el texto (nota 13) |
| s09.p4 | V_CUENTA, la barra del 139 % | caja | queda (culpa; es una marca, no letra) |
| s09.p6 | PECULADO | filete | **sale** (concepto) |
| s09.p6 | sello DESTITUIDO · 1831 | tinta (`estado`) | **pasa a rojo** (castigo) |
| s09.p8 | LEY50 | filete | **sale** (dato) |
| s09.p9 | «ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES» (22 px) | letra sobre fondo oscuro | **cambia:** letra papel a 26 px o más, filete rojo, la referencia en la esquina (V0, n.º 10) y la tarjeta en s09.p8 (nota 1) |

**Cuenta:** hoy hay 23 filetes, 7 textos, 3 cajas, 1 flecha de usura y 0 sellos en rojo. Después de la V0 deberían quedar 7
filetes de culpa, 5 textos de culpa en papel con su trazo rojo, la caja del 139 %, la flecha del adelanto y 3 sellos de castigo
(EXPULSADO en la foto y en el acta, DESTITUIDO).

**Las flechas de dinero son rojas** (`relaciones.ts`: `dinero` = `#b3261e`; 40 en el episodio, 8 nuevas en s03–s09). Están
dentro de una excepción declarada: DIRECCION_EXPEDIENTE §8 dice «El rojo vivo de las flechas queda para el dinero robado». La
V0 no las contó. Pido que Dirección confirme dos casos que no son dinero robado: COMISIÓN: 2 % (s05.p1, la comisión de Robertson)
y la flecha sin rótulo de s03. Si no son culpa, deberían ir como `flujo` o `contrato`.

### ¿Cumple la decisión de la V0?

**Todavía no, y es lo esperado:** la V0 puso el cambio en V2. En la tira, ninguna de las 16 bajas ni los 3 sellos nuevos están
aplicados. Los bocetos sí la cumplen (letra papel sobre lo oscuro, filete aparte), pero en grises no dicen qué filete será rojo
(nota 10). **Desde V2 bloquea** (FLUJO §6): el rojo fuera del reparto declarado, o letra roja bajo 4,5:1.

### En grises, ¿el rojo se distingue por valor?

Calculado con las funciones de `teoria-del-color` (Y relativa WCAG; L = gris de PIL, el que usó el Constructor para los
cuadros):

| Color | Y | Gris (L) | Contra el rojo |
|---|---|---|---|
| rojo `#b3261e` | 0,111 | 79 | — |
| añil `#3E5C9E` | 0,111 | 91 | 1,00:1 |
| ocre oscuro `#6b5332` | 0,095 | 86 | 1,10:1 |
| almagre `#7B2D18` | 0,062 | 66 | 1,44:1 |
| verde `#5e6b4e` | 0,134 | 100 | 1,15:1 |
| corcho (medido en `cuadros/s02.p4` y `s01.p3`) | — | 78–85 | ≈ 1:1 |
| tinta `#231a12` | 0,011 | 28 | 2,62:1 |
| papel de pieza `#f1eadb` | 0,827 | 234 | 5,46:1 |

- **No.** En grises el rojo es un gris medio. Se separa del papel y de la tinta, pero no de los otros acentos ni del corcho. Por
  valor solo dice «más oscuro que el papel», nunca «rojo». Lo que lo identifica tiene que ser la palabra o la forma: sello,
  trazo, filete de borde. Hoy siempre las lleva. No encontré un caso en que el rojo sea la única señal.
- **El filete no se ve en la tira:** `tam` × 0,2 ≈ 5–6 px de mundo da ~1 px a 360 px. «El tamaño es parte del color.» En
  pantalla, a 1920, son 5–6 px: se ve, pero para la culpa lo que cuenta es la palabra.
- **Rojo sobre corcho, sin parche:** el corcho y el rojo tienen la misma luminancia (79 frente a 78–85 en gris). Un sello rojo
  apoyado directo en el corcho sería un par isoluminante: se distingue en área grande y se pierde en el borde fino. Un sello de
  castigo va siempre sobre la foto o sobre su parche de papel: rojo sobre `#efe7d6` da **5,31:1**.
- **Letra roja sobre lo oscuro** (s00.p3 CONFISCADA, observado en la tira): en grises es la letra más apagada del cuadro, debajo
  de «EN NOMBRE DE LA CAUSA PATRIOTA», en papel. El dato que debería mandar queda segundo. Es el mismo fallo de contraste de la V0
  (1,97–2,63:1), ahora visto, y la decisión de la V0 (papel con filete) lo resuelve.

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado | Vuelta |
|---|---|---|---|---|---|---|---|
| 9 | Todo el episodio | Aplicar la tabla de arriba en el motor: 16 filetes a ocre o tinta (23 menos los 7 de culpa), IMPAGO sin rojo, cajas de pérdida apagadas, letras rojas a papel con filete, sellos EXPULSADO y DESTITUIDO a rojo sobre su parche. `Acta.tsx` y DIRECCION §24.1 todavía dicen «solo IMPUNE» | Constructor, Animación, Dirección | imagen | **Sí, desde V2** (FLUJO §6, Pantalla) | medido | V2 (acto piloto) y V3 |
| 10 | Bocetos de Imagen | Todos los filetes van en el mismo gris `#9a9a9a` (2,05:1 sobre el papel del boceto), así que el boceto no dice cuáles serán rojos. → Que Imagen diga en `notas_imagen.md`, por boceto, qué filete y qué sello van en rojo. En grises, el color no lo puede mostrar | Imagen | adorno | no | medido | V2 |

## 3. Los bocetos de Imagen

### Saturación (rótulos en el cuadro final del párrafo)

| Boceto | Rótulos | ¿Pasa de 4? | Propuesta |
|---|---|---|---|
| londres | 1, más los 2 títulos de carril | no | — |
| s01.p1 | 2, más los carriles y los años del riel | no | — |
| s01.p2 | 2 | no | bien: arregla el 3 en 1,7 s del motor (nota 6) |
| **s02.p2** | **5:** MONTEAGUDO · MINISTRO, RETRATO PÓSTUMO, EXPROPIAN…, EXPULSADO · 1822 y LOS TESOROS DE LAS IGLESIAS | **sí** | La placa va como segunda línea del pie (un rótulo, no dos). El sello va sobre el medallón (nota 11) |
| s02.p6 | 3 | no | — |
| s02.p7 | 2 | no | — |
| s03.p3 | 3, más los carriles | no | — |
| s04.p3 | 2, más el gráfico (SE DEBEN 100, LLEGAN 75, AL 6 %: un grupo que entra con sus barras) | no | — |
| s05.p5 | 3, más los años del eje | no | IMPAGO · 1826 va como tira o en el riel, no con la forma de sello inclinado. El sello es la forma del castigo y de los estados de una persona, e IMPAGO no lo es (V0) |
| s06.p5 | 3 bandas | no | — |
| s07.p2 | 3 | no | — |
| s07.p3 | 2 | no | — |
| **s09.p1** | **5:** OSMA, BARREDA, CASTILLA, COMISIONADOS y la tira | **sí** | COMISIONADOS entra en la tira («…ENCARGA EL ARREGLO A DOS COMISIONADOS») y quedan 4 |
| s09.p2 | 1, más el gráfico | no | el texto cambia (nota 12) |
| **s09.p6** | **5:** LA FUENTE, DESTITUIDO · 1831, PECULADO = …, 1843 · SOSPECHA y EL LIBRO NO REGISTRA PENA… | **sí** | La última línea es de s09.p5 (Kinder y los comisionados): sale de aquí y quedan 4 |

### Rejilla, tamaños y lectura a 360 px

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado | Vuelta |
|---|---|---|---|---|---|---|---|
| 11 | s02.p2 (EXPULSADO) y s09.p6 (DESTITUIDO) | El sello flota en el ángulo de arriba a la derecha, lejos del retrato: se lee como un título del cuadro, no como lo que le pasó a esa persona. Si el sello es rojo y queda sobre el fondo del boceto (`#262626`), da 2,32:1 (< 3:1). → El sello va sobre el medallón o sobre su acta (región común, `alineacion-visual` §2), sobre papel: 5,31:1 | Imagen, Animación | imagen | Desde V2 (contraste) | medido / observado | V2 |
| 15 | Placas RETRATO PÓSTUMO (s02.p2) y RETRATO DE 1851 (s02.p6) | Miden 36 px en el lienzo de 1920, o sea **6,75 px a 360 px** (mayúsculas de ~5 px). Ampliado, se lee; a tamaño real se descifra con esfuerzo, y en «1851» el 5 y el 8 casi se juntan. A 1920 pasan holgadas: papel sobre `#141414`, 13,43:1. Un riesgo más: «OFICIAL EN 1821» y «RETRATO DE 1851» son dos años en dos renglones seguidos. → La placa a 46 px o más (8,6 px a 360) y como segunda línea del pie, en el mismo bloque. Para el riesgo de los años: decirlo como «RETRATO PINTADO EN 1851», o probar las dos con una persona en V2 | Imagen | verdad (el rótulo es lo que hace honesta la cara) | no | medido (tamaño) / observado (lectura) | V2 |
| 16 | Tamaños de letra | Los bocetos usan de 4 a 6 tamaños (s02.p2: 26 · 36 · 42 · 44 · 48; s09.p6: 23 · 34 · 38 · 40 · 48 · 54). El manual pide 2–3 (COMPOSICION §5). → En el montaje se vuelve a los niveles del motor: 46/34/24 en la ventana y 34/28/26 en el corcho. En un boceto es aviso | Imagen, Animación | adorno | no | medido (SVG) | V2/V3 |
| 17 | Rejilla | En lienzo de 1920 × 1080, con ancho de texto estimado, quedan sin línea (ni borde ni centro a ±64/±36 px de un tercio, del centro o de un margen): los años y EMPIEZA DOS AÑOS ANTES (s01.p1), los dos rótulos de s01.p2, MONTEAGUDO · MINISTRO, EL PREMIO: UNA HACIENDA, SE DEBEN 100, IMPAGO · 1826, QUIRÓS y dos rótulos del gráfico de s09.p2. El resto se apoya en el centro (esquema A) o en un tercio. → Aviso: la rejilla se mide en V2 con `composicion_comprueba.py` sobre el motor, no sobre el boceto | Imagen, Animación | adorno | no | medido, aproximado | V2 |

## 4. Rótulos con base vieja: el texto nuevo

| # | Dónde | Hoy | Propongo | Por qué | Afecta a | ¿Bloquea? | Medido / observado | Vuelta |
|---|---|---|---|---|---|---|---|---|
| 12 | s09.p2, capa de V_CANJE (`animatic_escenas.py:966`) | «CASI EL DOBLE DE LO PRESTADO · V, P. 26», en rojo, con énfasis en «EL DOBLE» | **«CASI EL DOBLE DE LO CONTRATADO»** · ref **«V, TABLA 1, P. 13»**. Letra papel con filete rojo, y el énfasis en **«CASI EL DOBLE»** | La v8 dice «casi el doble de lo contratado» (G5: una cifra, una base). La cuenta 3 613 800 / 1 816 000 sale de V, tabla 1, p. 13. La p. 26 es la de la fecha del acuerdo (`fuentes.md`, línea 431), así que la referencia está mal. Si se leen solos los destacados, «EL DOBLE» suelta la cautela «casi» (`skill-tipografico` §6). Son 30 caracteres a 34 px: cabe en w ≈ 680 | Escribano (la tabla de V sigue en [cotejo]), Animación | Escribano bloquea si la cifra queda sin cotejo (V5). Pantalla, por el rojo, desde V2 | medido | V2/V3 de s09 |
| 13 | s09.p3, tira DUPLICAN | «COMISIÓN EN BONOS NUEVOS: / LA MÁS QUE DUPLICAN EN POCO TIEMPO» · QUIROZ, P. 179 | **«COMISIÓN EN BONOS NUEVOS:» / «SU BENEFICIO, MÁS QUE DUPLICADO EN POCO TIEMPO»** · **«SEGÚN QUIROZ, P. 179»**. Filete rojo (culpa) | Sigue a la voz v8 («más que duplicaron ese beneficio en poco tiempo») y a Q, p. 179 («cuyo beneficio inicial más que duplicaron en el corto plazo»), sin comillas porque no es textual. La segunda línea tiene 45 caracteres, a tam 28: ~760 px de mundo. Si Escribano prefiere «SU BENEFICIO INICIAL, MÁS QUE DUPLICADO» (39), manda Escribano; la forma de Pantalla es la misma: dos líneas, sin verbo sin sujeto | Escribano, Animación | no | observado | V3 de s09 |
| 14 | s09.p9, capa RAMÓN CASTILLA sobre `ley-1850-documento` (`animatic_escenas.py:1126`, en `ley_xy(0.70, 0.935)`) | El nombre, a 16 px, en el lugar de la rúbrica | **Se quita del documento.** El nombre va en la ficha LEY50 de s09.p8, cuando la voz dice «siendo Castilla presidente»: título «LEY DEL 16 DE MARZO DE 1850», texto «ABRE EL CAMINO PARA PAGAR LA DEUDA DE ADENTRO» y sub **«SIENDO PRESIDENTE RAMÓN CASTILLA · Q, P. 170»**. «CONTINÚA EN EL EP. 3» sale de la ficha, porque ya lo dice PRÓXIMO · 1850. Si Dirección quiere el nombre junto al documento, que sea **«PRESIDENTE: RAMÓN CASTILLA»** arriba del papel, como encabezado y fuera de él, nunca en la rúbrica | Escrito al pie de un documento, en el lugar de la firma, un nombre se lee como firma (`alineacion-visual` §7: «debajo como pie»). Quiroz no dice que Castilla firmara: habla de «la dación de la ley» (p. 170, n. 111). Además, s09.p9 está saturado (nota 1). RECREACIÓN sube a 24 px o más (V0, n.º 11) | Imagen, Animación, Escribano | verdad | No en V1. Si queda como firma, es un dato sin fuente: lo bloquea Escribano (FLUJO §6) | medido (código) / observado | V3 de s09 |

## Qué bloqueo y qué aviso

- **En V1, Pantalla solo avisa** (FLUJO §6: el bloqueo de contraste empieza en V2). No bloqueo nada.
- **Desde V2 se bloquea** si en el acto piloto, o en cada acto en V3, siguen:
  - una letra roja sobre la cartela o el fondo, bajo 4,5:1 (notas 9 y 12, y la tarjeta de Echenique);
  - un rojo fuera del reparto de la V0: los 16 filetes que sobran, IMPAGO en rojo, las cajas de pérdida;
  - un sello de castigo rojo sobre fondo oscuro o directo sobre el corcho, sin su parche (nota 11).
- **Lo bloquea Animación desde V2,** con mis conteos como insumo: más de 2 nuevos o más de 4 encendidos. Los casos son
  s09.p9, s01.p6, s07.p4, s05.p2 y s01.p2.
- **Para Dirección:** confirmar si COMISIÓN: 2 % y la flecha sin rótulo de s03 son «dinero robado», o si cambian de tipo de flecha.

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| Imagen, aviso 2 (s09.p2 «lo prestado») | **Acepto y ajusto:** el texto es «CASI EL DOBLE DE LO CONTRATADO»; además se corrige la referencia (p. 13, no p. 26) y el énfasis pasa a «CASI EL DOBLE» | G5; `skill-tipografico` §6 |
| Imagen, aviso 3 («PRESIDENTE: RAMÓN CASTILLA») | **Ajusto:** mejor fuera del documento, en la ficha LEY50 de s09.p8 y con la voz. Si va junto a la ley, como encabezado arriba del papel y no en la rúbrica | `alineacion-visual` §7; `CLAUDE.md` §5 (saturación) |
| Imagen, aviso 4 (DUPLICAN) | **Acepto:** el texto nuevo está en la nota 13; la palabra exacta la decide Escribano | `CLAUDE.md` §1.1·2 |
| Imagen, placas de retrato | **Ajusto:** a 46 px o más, como segunda línea del pie (nota 15) | `teoria-del-color` §8 (el tamaño es parte del color) |
