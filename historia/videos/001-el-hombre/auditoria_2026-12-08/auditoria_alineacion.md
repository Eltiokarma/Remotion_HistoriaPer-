# Auditoría de alineación visual · Prólogo «Alfonso W. Quiroz» (001-el-hombre) · 2026-12-08

Criterio: skill `alineacion-visual`, `videos/COMPOSICION_PANTALLA.md` (rejilla 96·640·960·1280·1824 / 140·360·540·720·984; ±64 px en x, ±36 en y, ±24 en márgenes; «casi» = 7–48 px; saturación 2 nuevos / 4 encendidas / 6 visibles; zona segura) y `lecciones.md` «Pantalla y carteles» (P2, P4, P5, P26, P27).

**Veredicto:** el video tiene buen oficio de ejes en los planos limpios (medallones en fila, tarjeta final, pizarra de tres franjas), pero **no pasa la rejilla** en los planos densos: la cadena del botín (s08) y las placas sobre el paisaje de Huancavelica (s09) chocan texto contra texto, hay cuatro rótulos fuera del margen duro y **ninguna escena declara su esquema A/B/C**.

**Hallazgos:** 6 graves · 11 medias · 8 leves (25).

## Cómo se midió

- **Medido (cajas):** `node revision/cajas.mjs 001-el-hombre` → `revision/salida/cajas.json` (caja de cada texto/imagen en px de pantalla 1080p, ya con cámara aplicada). Las cajas de texto incluyen el relleno de la placa; el texto visible queda unos 10–25 px dentro. Las escenas `s04` no salen en el JSON (se midió con stills).
- **Medido (still):** `npx remotion still v001-el-hombre … --frame=N` a 1080p, 22 cuadros (6, 12, 18, 48, 56, 62, 64, 103, 150, 168, 210, 238, 254, 260, 280, 296, 352, 416, 434, 440, 464, 466 s). Las cifras «still» se leyeron sobre el PNG de 1920×1080.
- **Observado:** hojas con rejilla (`scripts/rejilla_cuadros.py`, 251 cuadros cada 2 s).
- `scripts/composicion_comprueba.py --todo` devuelve 0 avisos en todo el video: **no sirve para este episodio** (solo mide el corcho con cámara asentada y ventanas ≥ 2,2; aquí son planos de mesa, ilustración y pizarra). Cada cifra de abajo es de cajas o stills, no del comprobador.
- `escenas.json` no contiene ninguna declaración «composición: A/B/C» (0 coincidencias).

---

## GRAVES

### G1 · 6:50–7:03 · s08 (cadena del botín) · placas que se pisan unas a otras — **medido**
En f_0416–0418 (cajas s08 t≈29–40 s) el texto «+ SU CIFRA» (y 798–830, el mismo y para las cinco) cae **encima de las placas**: se solapa con «PRÉSTAMOS DE LONDRES / II · 1821–1849» (placa y 781–850; 158×12 y 158×19 px de solape), con «III · 1840–1859» (7 px) y con «IV · 1860–1879» (30 px). En el still 416 s se ve el «SU CIFRA» fantasma debajo de PRÉSTAMOS. Además la placa «FERROCARRILES» (x hasta 1433) se pisa con la de «HASTA 2000» (x desde 1412): esquina común de 21×28 px.
- Regla: P4/P5 de lecciones (nada tapa nada), manual §5 «las que se quedan se alinean», aire mínimo 24 px entre piezas.
- Cambio: en `videos/001-el-hombre/animatic_construir.py` línea ~368 (`txt("+ SU CIFRA", x, 815, …)`): subir `y` a ≥ 880 (debajo de la placa más baja, que termina en 860) o, mejor, suprimir los «+ SU CIFRA» y dejar solo uno («+ SU CIFRA» una vez, centrado en 960, y = 940) como promesa del episodio. Poner las cinco placas a la **misma y** (ver M1) elimina también el solape FERROCARRILES/HASTA 2000 (reducir el ancho de «HASTA 2000 / X · EL ESTADO CAPTURADO» de 395 a ≤ 310 px, o partirlo en dos líneas).

### G2 · 6:50–7:13 · s08 (cadena del botín) · saturación y cadena de 5 nodos — **medido**
Con cámara quieta quedan visibles: título (2 líneas), 4–5 años del eje, 5 placas de 2 líneas, 5 «+ SU CIFRA» y el pie «EL BOTÍN…» = **≈ 22 cajas de texto, 12 piezas con texto** (límite: 6 visibles, 4 encendidas) y la cadena tiene **5 nodos** (límite: 3 por cadena, uno por columna). Los 5 objetos están muy bien repartidos (centros 290·625·960·1295·1630, paso 335 ±0, misma cy 600), así que el problema no es la geometría sino la cantidad.
- Regla: manual §2 «Flecha y cadena» (máx. 3 nodos) y §5 (4 encendidas / 6 visibles), P7 (cierre de sección legible).
- Cambio: partir en dos hojas del corcho (I–III y IV–X, o «viejo orden / nuevo orden») según §5.3; o agrupar cada época en **una** ficha de 2 líneas (sin «+ SU CIFRA» ni años en el eje: 5 años + 5 placas repiten la misma fecha dos veces: «I · 1750–1820» ya dice 1750). Si se queda una hoja, que las 5 placas entren de a una (la de P2) y las anteriores bajen a opacidad 0,55 (§5.2).

### G3 · 7:42–7:47 · s09 (mina de Huancavelica) · la placa de Ulloa corta «SIRVE PARA REFINAR LA PLATA» — **medido (still 464 s y cajas)**
Placa «ANTONIO DE ULLOA / MARINO · GOBERNADOR» x 1130–1797, y 603–720 sobre la placa «SIRVE PARA REFINAR LA PLATA» (x 570–1150, y 668–732): el texto queda cortado en «…LA PLAT». Tres placas con tres bordes izquierdos (38, 570, 1130) y tres alturas (478, 668, 603): ninguna comparte línea.
- Regla: P9 (el nombre/cargo de la persona no queda bajo otra pieza), manual §2 y §5, saturación (5 cajas de texto + medallón + 2 objetos).
- Cambio: `animatic_construir.py` (bloque s09, líneas ~391–420): mover la placa de Ulloa para que su borde izquierdo caiga en x = 1280 (tercio derecho) y su y de arriba en 700 (debajo del medallón, que baja a cy ≈ 360 sobre el punto fuerte 1280/360), y «SIRVE PARA REFINAR LA PLATA» a x izquierda = 640, y = 760 con ancho ≤ 600 (termina en 1240, 40 px antes de la de Ulloa). «MERCURIO / LA ÚNICA MINA…» (G4) sube a y ≈ 300 con borde izquierdo en 640.

### G4 · 7:39–7:48 · s09 · «MERCURIO / LA ÚNICA MINA IMPORTANTE DE AMÉRICA» fuera del margen duro — **medido (still 464 s; cajas)**
La placa arranca en x = 38 (borde rojo) y su texto en x ≈ 64; en las cajas x = 88 → 62 conforme la cámara se corre (7:39 → 7:42). Margen duro lateral 70 (§22.2): fallo; objetivo 96. Está así ~7 s y la placa es la más ancha del cuadro (785 px).
- Regla: zona segura (x ≥ 96 objetivo, ≥ 70 duro).
- Cambio: las placas ancladas a la imagen de fondo se deslizan con la cámara. En `animatic_construir.py` s09, anclar la placa en x ≥ 96 + el corrimiento del empuje (≈ +45 px por el 1,04 de la cámara, §1 «El empuje mueve los márgenes»): x de caja = 150 con el empuje actual, o poner `empuje=(960, 540, 1.02)`. Recortar el texto de línea 2 a «LA ÚNICA MINA DE AMÉRICA» (-9 letras, ancho ≈ 640).

### G5 · 3:56–4:00 · s06 (París) · «SUS PROFESORES SE FORMARON EN PARÍS» tapa la punta de la torre Eiffel y sale del margen — **medido (still 238 s)**
Placa x 1188–1871, y 218–315. La torre (sujeto de la imagen y la razón del rótulo) queda cortada en y = 315: la placa **tapa la punta y el primer tramo**. El borde derecho (1871) pasa el margen duro (1850) y el 1824; el texto en sí (1320–1740) está dentro. El rótulo, además, no toca ninguna línea (centro 1530, y 266).
- Regla: «rótulos que tapan la parte importante», zona segura x ≤ 1824, esquema C (texto en el tercio opuesto a la masa).
- Cambio: `animatic_construir.py` línea ~300: `txt([...], 1500, 260, 600, …)` → mover a x = 640 (tercio izq.), y = 330 → caja x 640–1240, y 290–390 (queda en el cielo, sobre la línea 360; la torre, en 1390, queda libre y es el punto fuerte derecho).

### G6 · 4:14–4:30 · s06 · «REGRESIÓN» pegada al borde izquierdo de la hoja — **medido (still 260 s)**
El título arranca en x = 260 y el borde de la hoja también es x = 260: **0 px de margen interno** (la «R» toca el papel). Los rótulos rojos de la misma hoja («A SIMPLE VISTA: RUIDO» x 1102–1517) dejan 143 px hasta el borde derecho. Título y rótulo rojo, además, no comparten línea base (título baja de y 194 a 245; rótulo y 210–249).
- Regla: texto pegado al borde de su cartela; aire mínimo 24 px.
- Cambio: `animatic_construir.py` línea 318: `txt("REGRESIÓN", 180, 70, 360, …, alinea="izquierda")` → mover x 36 px (≥ 24 de aire, ideal 48): hoja interna x = 228 → pantalla ≈ 308. Subir el rótulo rojo y bajar el título para que ambos centren en y ≈ 228 (misma banda), o alinear el rótulo rojo al borde derecho del cuadro del gráfico (x 1500).

---

## MEDIAS

### M1 · 6:53–7:03 · s08 · placas de la cadena a cinco alturas («casi») — **medido (still 416 s)**
Tops de placa: 700, 773, 728, 762, 703 → pares a 3, 11, 28, 34 px (todos entre 7 y 48 = error «casi»). Anchos: 296, 370, 296, 280, 435 (no iguales ±6). Los objetos sí están en la misma cy 600; el escalonado parece una defensa contra el solape horizontal, pero no hace falta (separación entre placas contiguas ≥ 40 px).
- Cambio: todas las placas con la misma y de arriba (= 740), mismo ancho (≈ 300) y centradas en el eje de su objeto (ya lo están: 289·625·960·1295·1630).

### M2 · 0:23–0:26 · s00 (medallón + libro) · ejes y alturas distintos — **medido (cajas s00 t=25)**
Medallón (cx 760, cy 520) y libro (cx 1300, cy 560): cy distintas por 40 px («casi»); placas «UN HISTORIADOR LIMEÑO» (cy 769) y «SU LIBRO EN ESPAÑOL» (cy 800): 31 px; el par queda centrado en 1030, no en 960; el medallón (cx 760) no toca ninguna línea (640 a 120 px). P26 pide misma cy y mismas alturas de nombres.
- Cambio: `animatic_construir.py` líneas 123–124: medallón → (640, 540) y libro → (1280, 540), ambos `y = 540` (el libro es más alto: anclar los dos por la **base de la placa** en y = 790, no por cy), placas en la misma y. Queda esquema A (par espejo, centros a 320 de 960).

### M3 · 4:56–5:12 · s07 (periódicos + libro) · placas con 32 px de diferencia y piezas fuera de línea — **medido (cajas s07)**
«OTROS ESCÁNDALOS» cy 808 vs «NO ESPORÁDICA: SISTÉMICA» cy 840: **32 px («casi»)**. Objetos: periódicos cx 520 (a 120 px de 640; ningún borde en línea), libro cx 1300 (≈ 1280, bien). Alturas de caja: tops 351/319 y bases 769/801 (32 px de diferencia entre piezas que se ponen en par).
- Cambio: `animatic_construir.py` líneas 334–336: periódicos x 640 (tercio izq.), libro x 1280, ambas placas en y = 840 (misma línea); dejar los objetos con la misma base (y 790).

### M4 · 2:16–3:00 · s04 (pizarra de las tres franjas) · el título sale de la zona segura — **medido (still 150 y 168 s)**
«FERNAND BRAUDEL · LA HISTORIA CORRE A TRES VELOCIDADES»: texto centrado en y ≈ 36 (caja 22–50), a 22 px del borde superior y a 20 px de la franja. Regla: texto y ≥ 140 (ningún cartel sube de ahí; el riel llega a 104). Las franjas 110–1810 caen a 14 px de las líneas 96/1824 («casi») y la de abajo termina en 1010 > 984; la tira «QUIROZ: MIRAR LO QUE PERSISTE» (y 985–1047, inclinada) cruza el borde de la franja de abajo.
- Cambio: `animatic_construir.py` línea 244: `txt("FERNAND BRAUDEL …", 960, 38, …)` → y = 150; franjas: 3 × 250 px de alto desde y = 210 hasta 984 (separación 12), x 96–1824; tira de fuente a x 96, y 1000 (referencia de esquina, no cuenta como pieza).

### M5 · 5:52–6:17 · s07 (gráfico) · tarjeta «NUNCA APOYÓ AL GOBIERNO MILITAR» pegada a la esquina — **medido (still 352 s)**
Tarjeta inclinada x 1520–1845, y 8–235: arriba toca el borde del cuadro (y = 8), a la derecha pasa 1824 (21 px) y cubre la esquina superior derecha de la franja roja 1820–2000 del gráfico. Nada en su ancho coincide con una línea (centro ≈ 1682).
- Regla: texto dentro de x 96–1824, y 140–984; el rótulo no tapa la imagen principal.
- Cambio: tarjeta con su esquina superior izquierda en x = 1280, y = 160 (tercio derecho/margen superior), ancho ≤ 480 → termina en 1760; el gráfico (330–1700) pasa a una altura de 600 (y 300–900) o se desplaza 60 px a la izquierda para que la tarjeta quede en el vacío.

### M6 · 7:16–7:28 · s08 (Marcos Cueto) · el nombre queda bajo el libro y no bajo su retrato — **medido (still 440 s; cajas)**
Libro cx 759 (borde izq. 620 ≈ 640, bien), retrato cx 1297 (≈ 1280, bien), pero la placa «MARCOS CUETO · RÍO DE JANEIRO» (x 465–1055) está centrada bajo el **libro** (cx 760); el retrato de Cueto queda sin nombre y, por proximidad, se lee que Cueto es el autor del libro (el libro es de Quiroz, el prólogo es de Cueto). Además cy del libro 561 vs retrato 519 (42 px «casi»), y la placa termina en y = 885 con la cita empezando en 892 (7–17 px, menos de los 24 de aire).
- Regla: «Nombre debajo del medallón, centrado en su eje» (§2); proximidad.
- Cambio: placa a cx 1280 (debajo del retrato, y 700–790); libro y retrato con la misma cy 540; subir la cita a y 920 o bajar la placa a y 790–870 para dejar ≥ 24 px.

### M7 · 3:19–3:22 · s05 (isla del guano) · «ABONO PARA EUROPA» sale del margen duro — **medido (cajas s05 t≈20,1)**
La placa se desliza con la cámara: x 89 → 58 → 45. Texto a x < 70 (fallo) durante ≈ 1,5 s. Mismo problema de fondo que G4.
- Cambio: `animatic_construir.py` línea 279: etiqueta del barco con ancla `izquierda` x ≥ 120 (con el corrimiento de cámara), o sacarla a la derecha del barco.

### M8 · 7:12–7:16 · s08 (las cinco preguntas) · fila de chips de borde a borde — **medido (still 434 s; cálculo)**
Cada chip: 340 de ancho, 20 de separación. Con 4 chips la fila llega de x = 70 a 1490 (clavada al borde izquierdo y desbalanceada: mitad derecha vacía); con los 5 queda de **70 a 1850**, es decir justo en el margen duro (96–1824 objetivo). El texto interior está centrado y el color del último chip (¿IMPUNES?, rojo) separa bien la jerarquía.
- Cambio: `animatic_construir.py` línea ~374: chips de 320 con separación 28 → 5 × 320 + 4 × 28 = 1712 → x 104–1816; entrar centrados en 960 desde el primero (no arrancar pegados a la izquierda) o llevar los 5 como 3 + 2 en dos filas (cy 480 y 600).

### M9 · 1:58–2:03 · s03 (la pregunta) · el bloque «¿El país estaba cambiando de verdad? / ¿O repetía lo de siempre?» no está centrado — **medido (cajas s03 t=33)**
Ambos renglones centrados en x = 867 (a **93 px** a la izquierda de 960; fuera de ±64). El código declara 960 (`txt(…, 960, 470, …)` en `animatic_construir.py` línea 185), así que lo más probable (**inferido**) es un corrimiento de cámara/empuje que mueve la capa. Además las tres placas rojas aún se ven fantasma (opacidad baja) debajo de la pregunta y los solapan: «REFORMA AGRARIA» 154×13, «NACIONALIZACIÓN» 291×59. Es la pregunta central del episodio: debería estar en el centro (P23: 960 ±64, 540 ±36).
- Cambio: compensar el empuje (o fijar la capa fuera de la cámara) para que caiga en 960; y apagar las placas rojas del todo (no al 15 %) antes de que entre la pregunta, o pasar la pregunta a fondo negro a pantalla completa (P23).

### M10 · todo el video · ningún plano declara su esquema A/B/C — **medido (escenas.json: 0 declaraciones «composición:»)**
Manual §4 y rutina §6.1: cada plano declara esquema y tercio de la masa en `intencion`. Sin declaración es imposible auditar contra el esquema elegido; los planos con pares (s00, s05, s08) parecen A pero con el eje corrido (M2, L1), y los de objeto + placas (s01, s02) parecen C sin vacío intencional.
- Cambio: añadir a cada `intencion` una línea «composición: A/B/C · masa en x; texto en x» (s00 Mesa 24 s: A; s01: C; s03 placas rojas: B; s04: A; s08 cadena: B; s08 cinco medallones: A; s10 tarjeta: A).

### M11 · 3:45–3:55 · s05 (lujos vs. Estado) · rótulos de columnas distintas en lados opuestos y alturas «casi» — **medido (still 210 s)**
«LO QUE SE DECÍA: SE DERROCHÓ EN LUJOS» va **debajo** de los lujos (y 745–797) y «EL ESTADO PAGA SU DEUDA · 1850» va **arriba** del edificio (y 163–222): mismo tipo de pieza, lados opuestos. La placa de abajo (top 745) y el montón de fichas (top 755) caen a 10 px («casi»). Centros de columna: 557 y 1380 (simétricos a 960 ±17, bien) pero ninguno sobre 640 o 1280.
- Cambio: ambas placas debajo de su objeto, en la misma y (= 760), con anchos iguales (≈ 520); los lujos y el edificio con la misma base (y 640); montón de fichas a y ≥ 800 (60 px de separación de la placa).

---

## LEVES

### L1 · 1:42–1:57 · s03 (placas rojas «REFORMA AGRARIA · NACIONALIZACIÓN · UN PAÍS NUEVO») — **medido (still 103 s)**
Tres placas de 440 px (bien), con la central 58 px más arriba (arco bueno); pero centros 410 · 925 · 1424: pasos 515 y 499, y el grupo queda centrado en 917 (43 px a la izquierda de 960; el centro de la central difiere 35 px de 960, «casi»).
- Cambio: centros 445 · 960 · 1475 (paso 515 simétrico).

### L2 · 1:03–1:12 · s02 (Lima 1956) · el retrato de Quiroz «corona» la torre de la catedral — **medido (still 64 s)**
Medallón 1520–1750 × 155–380 (cx 1635, cy 268), justo sobre la punta de la torre: la tapa y parece un globo sobre el campanario. cx 1635 no toca línea (1552 está a 83 px). En f_0062 estaba en (965, 467), a 73 px del centro 540.
- Cambio: cx = 1552 (centro de la columna derecha), cy = 300 (sobre el cielo, a la izquierda de la torre que está en x ≈ 1640); en f_0062, cy = 540 (centro con intención, §3.3).

### L3 · 0:54–0:59 · s01 (libro sobre pruebas) — **medido (still 56 s)**
El libro (x 792–1127, cx 960) tapa el borde derecho de las pruebas; la placa «IEP · IDL · LIMA» (x 810–1110) queda a 18 y 17 px de los bordes del libro («casi»). El medallón «ESE HOMBRE» (cx 1450, cy 520) no toca línea y su cy difiere 40 px de la del libro (560).
- Cambio: placa del mismo ancho que el libro (792–1127) o 64 px más angosta; medallón a cx 1552 y cy 560.

### L4 · 0:17–0:22 · s00 (cadena de 4 objetos) — **medido (cajas s00 t=19)**
Pasos regulares de 400 px (centros 420·820·1220·1619) y cy 480 igual. Pero cy 480 no cae en ninguna línea (540 a 60 px) y las 4 placas de nombre quedan a cuatro alturas (cy 343 · 309 · 366 · 331: diferencias de 33–57 px). La cadena tiene 4 nodos (máx. 3), con 4 años en el eje de abajo (1850 y 1870 a 115 px entre sí: las líneas guía se cruzan en diagonal).
- Cambio: placas a una sola y (= 300), cy de objetos 540, y quitar «1870» (o juntar 1850/1870 con un solo hito «1850–1870»).

### L5 · varias escenas · etiquetas de franja inferior se salen de 1040 y no comparten y — **medido (cajas y still 103 s)**
Rótulos de lugar/fecha de abajo a la izquierda (`NUEVA YORK · 2012`, `LIMA · 1956`, `PUCP…`, `HUANCAVELICA · 1758`): cajas hasta y 1042–1047 (límite 1040); en s03 las dos placas de franja (izquierda y 1058, derecha y 1047) difieren 12 px y su inclinación es distinta; la franja 984–1040 está reservada a subtítulos (CLAUDE §10). Texto interior a ≈ 1023 (bien).
- Cambio: bajar todas las etiquetas de franja a caja y 990–1036 y la misma inclinación; dos líneas = subir el borde de arriba, no el de abajo.

### L6 · 6:18–6:27 · s07 (cierre del gráfico) · rótulo de presidentes arriba y gráfico muy reducido — **observado + medido (cajas s07)**
La cinta de «ACONTECIMIENTOS · LOS GOBIERNOS PASAN» y los 7 nombres (y 122–173, caja desde 70) entra y sale por los bordes, con palabras cortadas en x < 0 y x > 1920; hay hasta 7 nombres visibles a la vez. El gráfico encogido a ≈ 50 % deja las marcas de años en ≈ 12 px de alto (P7: letra de 6–14 px no se lee) y la mitad inferior (y 700–1080) vacía.
- Cambio: cinta a y = 160 con máscara en x 96–1824 (que las palabras se apaguen antes de tocar los márgenes) y gráfico encogido a 70 % centrado en y = 600.

### L7 · 0:00–0:12 · s00 (barra y monedas) — **medido (cajas s00)**
Texto «3–4 %» y subtítulo con borde izquierdo en 260 (alineados a la barra, que es 260–1660: correcto como referencia local) pero ninguno cae en una línea de la rejilla (96 a 164 px; 640 a 380). Fila de monedas cy 500, a 40 px de 540 (4 px fuera de la banda ±36).
- Cambio: barra y monedas con cy 540; texto de cifra con borde izquierdo en 96 + 0 si se quiere con la rejilla, o dejarlo en 260 y declararlo como excepción (alineado a la barra).

### L8 · 1:02–7:20 · varias escenas · saltos de posición de una misma pieza — **medido (cajas)**
El libro de Quiroz aparece en cx 1300 (s00 0:24; s07 4:52–5:12), cx 960 (s01 0:54–0:59), y el libro del prólogo (Cueto) en cx 560 (s02 1:17–1:26) y cx 760 (s08 7:16). Entre s00 y s07 la posición es coherente (1300, 560): es lo mejor; s01, s02 y s08 cambian de eje sin motivo narrativo.
- Cambio: fijar el libro de Quiroz a cx 1280 y el del prólogo a cx 640 en todas las escenas donde está solo con una placa.

---

## Qué funciona y no tocar

- **s08 · cinco medallones (7:02–7:12, f_0422–0428):** cy igual, paso exacto y centrados en 960; pie «EN CADA CAPÍTULO, ALGUIEN QUE DENUNCIÓ» también en 960. Esquema A limpio, un solo mensaje: es el modelo de cómo debe verse el resto. **Medido** en el cuadro.
- **s04 · las tres franjas de 300 px (2:16–3:00):** misma altura, mismo paso, un rótulo por franja centrado en su franja (x del texto a 130/133: 3 px, misma línea) y «la larga duración» en 960 / cy 859 sobre la franja. Solo hay que bajar el título (M4). **Medido** (still 150 y 168).
- **s10 · tarjeta «PRÓXIMO 1758» (7:48–8:00):** eje 960 exacto, la perla en (960, 360) y la línea final cerca de 720; A simétrico. **Medido/observado.**
- **s08 · cadena del botín, objetos:** paso 335, cy 600, centros 290–1630, placas centradas en cada objeto; solo se acorta (G2).
- **s06 · hoja de regresión:** los 4 rótulos rojos centrados en x ≈ 1310 con la misma y (≈ 230); la hoja 260–1660 es simétrica a 960. Falta solo el aire del título (G6). **Medido.**
- **s02/s01 · placas centradas bajo su retrato:** «ALFONSO W. QUIROZ NORRIS» cx 964 contra medallón 965 (1 px); «ESE HOMBRE» 1450/1450. P26 cumplido.
- **s05 · par lujos/Estado:** centros simétricos a 960 (−403/+420) y la placa del edificio centrada en su objeto (1380/1380); tras ordenar y de placas (M11) queda completo.
- **s03 · placas rojas:** mismo ancho (440), mismo estilo y arco simétrico; solo desplazar 43 px (L1).
- **Sistema de etiquetas de franja inferior** (lugar, fecha) siempre abajo a la izquierda, mismo estilo y mismo borde izquierdo: da identidad a la serie; ajustar solo el límite 1040 (L5).
- **Citas a pantalla completa** («Únicamente nos queda leer…», «¿ES FACTIBLE SU ESTUDIO?»): centradas en 960; pie de fuente en el mismo eje.

## Resumen de cifras

| Gravedad | N | Hallazgos |
|---|---|---|
| Grave | 6 | G1–G6 |
| Media | 11 | M1–M11 (M10 es de proceso) |
| Leve | 8 | L1–L8 |

Total: 25 hallazgos.
