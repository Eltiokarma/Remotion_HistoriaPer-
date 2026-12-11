# sh03 · El sillón de 250 000 pesos · V2 · plan de animación (silla ANIMACIÓN)

2026-12-11. Responde al rechazo de Karma del animatic V2 («pobremente animado… no sé dónde poner el ojo… se dibuja y se
dibuja y se sigue dibujando»). Reemplaza al animatic de 12 miniaturas fijas con cortes. Las miniaturas de V1
(`../v1/miniaturas.md`) quedan **como inventario de piezas, no como plano de montaje**.

Skills cargados con la herramienta Skill antes de escribir: `diseno-y-animacion`, `estructura-visual-motion`,
`arte-generativo-svg`, `multimedia-learning` y `canal-historia` (con su `movimiento.md`). Leídos: `voz_trabajo.txt`,
`voz/palabras.json`, `voz/tiempos.json`, `av1.md`, `sonido/av2.md`, `biblia.md`, `../../v1_puerta.md`, `../../S/README.md` y
`hoja_1_carta.jpg`, `../v1/miniaturas.md` y su hoja, `FLUJO_SHORTS.md` (regla de Karma), `historia/CLAUDE.md` §4, §5 y §8, y el
código de `src/shorts/animatic/` y `src/shorts/tinta/` (`mundo/camara.ts`, `mundo/Mundo.tsx`, `Flechas.tsx`, `Rotulo.tsx`,
`Trazos.tsx`, `tiempos.ts`).

Todos los segundos salen de `voz/palabras.json` (Scribe, ±0,05 s). A 30 fps, cuadro = segundo × 30. **Nada de esto se
renderizó ni se midió todavía**: las metas de px/s y de gris son metas, no medidas.

---

## 1. Concepto rector

**Un árbol de tinta que se dibuja con la voz sobre un solo lienzo: el cargo baja por las ramas, la plata sube por las flechas,
y la plata que no sube (la diferencia) se queda en rojo con el corregidor.**

Afirmación (≤ 25 palabras, `arte-generativo-svg`): *el cargo se compraba arriba y se cobraba abajo; la diferencia entre lo
cobrado y lo declarado se quedaba con el corregidor.*

Lo que agrego al concepto del orquestador, y por qué:

| Mejora | Qué es | Por qué (skill) |
|---|---|---|
| **Dos trazos con dos oficios** | **Rama** (línea de arista, 4 px, tinta): jerarquía, el cargo, siempre hacia abajo. **Flecha de plata** (hueca: contorno tinta 4 px, relleno luz): el pago, siempre hacia arriba. | «La composición afirma» y «los objetos no significan solos, el significado sale de la relación» (`arte-generativo-svg`). «Ningún color, forma o dirección tiene significado fijo: se establece por repetición» (`estructura-visual-motion`): la dirección se fija en el beat 4 (Cañete paga hacia arriba) y se repite once veces con el tributo. Cuando llega el golpe, el espectador ya sabe leer «flecha hacia arriba = plata que sube»; el rojo es la única flecha que **no** sube a ningún lado: vuelve al corregidor |
| **El libro cuelga del corregidor, no del fondo** | El libro es una rama lateral del corregidor, a su derecha, a su misma altura. La fila de indios queda debajo de los dos | El golpe tiene que ver juntos la diferencia y a quien se la queda (contigüidad espacial, `multimedia-learning`): si el libro va al fondo del árbol, el corregidor queda fuera de cuadro en el golpe |
| **La fila alimenta el libro** | Cada figura de la fila manda una guía punteada a una raya de COBRÓ; DECLARÓ se copia raya a raya desde COBRÓ y se detiene antes | Es el cambio que hay que inferir (cobrados → declarados → lo que falta), y se anima; lo que hay que comparar (dos columnas) se congela en C1. Regla «anima el cambio que hay que inferir; congela lo que hay que comparar» (`diseno-y-animacion`) |
| **El papel no se mueve con la cámara** | El papel y su grano quedan fijos en pantalla; la cámara mueve solo la tinta | Si el grano viaja, cada paneo suma diferencia de luma en todo el cuadro y una transición mide más actividad que el golpe (prohibido por `v1_puerta.md`). Inferido, no medido: se comprueba en el bloque 1 |

**Constantes, progresión y excepción** (`estructura-visual-motion`, método de cinco decisiones):

- *Qué cambia:* al principio la relación es «un hombre paga por un sillón»; al final es «la plata que se cobra abajo no llega
  entera arriba: un tramo se queda en el medio».
- *Qué permanece:* papel claro, tinta de la hoja S, un eje vertical (arriba el cargo, abajo el tributo), la letra a máquina de los
  rótulos, la etiqueta de precio con la misma forma.
- *Qué progresa:* el árbol crece (de 1 nodo a 7) y la cámara baja; la actividad de tinta sube de beat en beat hasta el libro.
- *Qué se reserva:* el **rojo** (aparece por primera vez en el cuadro 1135) y la **cámara más cerrada** del short (el libro en
  C1 y en el golpe).
- *Qué debe verse:* las dos columnas de distinto largo y la flecha roja que vuelve al corregidor. Se comprueba con la pregunta
  de transferencia de la biblia.

## 2. El lienzo y la cámara

**Mundo:** un SVG de 1080 × 2000 en coordenadas de mundo, dibujado con `src/shorts/tinta/mundo/Mundo.tsx` y movido con
`camaraEn()` de `mundo/camara.ts` (C y ln s interpolados con la misma curva).

**Banda del mundo en pantalla:** y 440–1300 (860 px de alto). Arriba, y 230–420, vive la regla de tinta (capa de pantalla, no
del mundo). Abajo, y 1320–1480, queda libre para subtítulos si se usan.

**Nodos del árbol (coordenadas de mundo, orientativas; el constructor ajusta y lo anota):**

| Nodo | Centro (x, y) | Alto | Nota |
|---|---|---|---|
| N1 · sillón del virrey | 600, 320 | 380 | Con la etiqueta «250 000 pesos» colgada arriba a la derecha |
| N2 · Cañete | 220, 380 | 300 | Con la bolsa; la flecha de plata sale de la bolsa y llega al sillón |
| Tronco | 600, 520 → 330, 860 | — | Rama: del pie del sillón a la cabeza del corregidor |
| N3 · corregidor | 330, 1040 | 360 | Con la vara a su derecha; la etiqueta gemela a su izquierda |
| N4 · provincia | contorno de y 820 a 1900 | — | Contorno discontinuo en valor medio que encierra corregidor, libro y fila |
| N5 · libro | 760, 1040 | 420 (abierto, 560 de ancho) | Rama corta desde la mano del corregidor |
| N6 · fila | y 1620–1840, x 120–960 | 220 | 7 adultos en medio y 3 exentos en luz, a la derecha |

**Encuadres** (s = escala; px de pantalla = px de mundo × s). Los rótulos se dibujan a tamaño de pantalla constante (36–56 px),
anclados al nodo, como los trazos con `useTrazo()`: así se leen también en el plano general.

| Id | Qué muestra | cx, cy, s |
|---|---|---|
| E0 · sillón | Cuadro 0: el sillón con su precio | 600, 330, 1,60 |
| E1 · cima | Cañete y el sillón | 410, 360, 1,15 |
| E3 · corregidor | El corregidor y el arranque del tronco | 400, 1000, 1,20 |
| E4 · provincia | Corregidor, contorno y fila | 540, 1360, 0,78 |
| E5 · rima | Las dos etiquetas de precio a la vista | 470, 680, 0,62 |
| E6 · fila | Fila, exentos y la vara del corregidor | 520, 1500, 0,85 |
| E7 · revisión | Corregidor con el libro cerrado bajo el brazo | 420, 1050, 1,30 |
| E8 · cuenta | Libro arriba y fila abajo (guías) | 600, 1400, 0,70 |
| E9 · golpe | Libro grande y el busto del corregidor a la izquierda | 640, 1040, 1,40 |
| E10 · cima | Igual a E1 (para que «el conde de Cañete» vuelva al mismo lugar de pantalla) | 410, 360, 1,15 |
| EF · árbol | El árbol entero | 540, 1060, 0,47 |

**Metas de cámara (por medir con la función de velocidad de `camara.ts`):** pico ≤ 450 px/s en todos los traslados, salvo
E9 → E10 (≤ 700 px/s; tope duro 1000 px/s de `diseno-y-animacion`, hipótesis). Si un traslado pasa la meta, se alarga un token;
nunca se acelera el golpe. La cámara se mueve **solo en las pausas o arrastrada por el trazo que recorre** (tronco); cuando
la cámara se mueve, la tinta está quieta (`historia/CLAUDE.md` §4). **Cámara quieta: ≈ 84 % del tiempo** (10 traslados, unos
8,8 s de 53,67 s; el piso es 20 %).

## 3. Tabla de beats

Columnas: **Seg.** inicio–fin, anclado a la palabra (entre comillas, con su segundo) · **Se oye** · **Se dibuja o se mueve**
(verbo concreto y peso) · **Ojo**: un solo foco y la señal que lo lleva · **Rótulo nuevo** (≤ 2) · **Cámara** · **Sonido**
(solo lo ya fijado en `av2.md`).

### Exposición: arriba (0–7,2 s)

| # | Seg. | Se oye | Se dibuja o se mueve | Ojo (foco · señal) | Rótulo nuevo | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| 0 | 0,00–0,96 | (cuadro 0) «Perú,» 0,12 | Nada: el sillón vacío con su etiqueta «250 000 pesos» ya dibujados. La promesa se lee antes de la voz | Etiqueta del precio · es lo único con texto y el valor más oscuro | — (la etiqueta es parte del objeto) | E0 quieta | Música: bajo desde 0,00 |
| 1 | 0,96–2,60 | «1696.» 0,96 | La regla de tinta **se traza** de izquierda a derecha (`ligero`, 15 c); el disco **cae** en 1696 (`tenso` + `impacto` de papel) | Disco de 1696 · trazo que avanza y termina en él | «1696 · Perú, virreinato» | E0 quieta | **tic** c 29 |
| 2 | 2,60–3,32 | (pausa) | — | Sigue la regla | — | **E0 → E1**, `pesado`, 21 c (2,60–3,30): se abre hacia la izquierda y deja aire donde va a estar Cañete | — |
| 3 | 3,32–4,48 | «comerciante» 3,32 | Cañete **se dibuja**: silueta de tinta que se cierra (`natural`, 12 c) y la bolsa se asienta 3 c después. La regla **sale** (4,00–4,60, fundido `natural`) | Cañete · trazo que se cierra en el hueco dejado por la cámara | «el conde de Cañete» (3,86) | E1 quieta | — |
| 4 | 4,48–6,20 | «250 000» 4,48 · «pesos» 5,46 | La **flecha de plata se traza** desde la bolsa hasta el sillón, en arco hacia arriba (`pesado`, 27 c, 4,48–5,38); al llegar, la etiqueta del precio **se mece** una vez (`ligero`) | Punta de la flecha · va delante del trazo y aterriza en la etiqueta | — | E1 quieta | — |
| 5 | 6,20–7,22 | «virrey» 6,20 | El asiento vacío **se ilumina** un escalón (de medio a luz, `natural`, 10 c) | El asiento · luz | «virrey» (bajo el sillón) | E1 quieta | — |

### Exposición: abajo (7,2–15,2 s)

| # | Seg. | Se oye | Se dibuja o se mueve | Ojo | Rótulo nuevo | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| 6 | 7,22–8,20 | «Debajo,» 7,22 | El **tronco se traza hacia abajo** desde el pie del sillón (`pesado`, 27 c). La cámara **va con la punta**: es un solo gesto | Punta del tronco · trazo que avanza | — | **E1 → E3** arrastrada por el trazo, `pesado`, 27 c (7,22–8,12) | — |
| 7 | 8,20–8,76 | «corregidor» 8,20 | El corregidor **se dibuja** al pie del tronco (`natural`, 10 c) | Corregidor · el tronco termina en su cabeza | «corregidor» y, debajo, «gobernaba una provincia» (pp. 67-68) en un solo bloque | E3 quieta | — |
| 8 | 8,76–9,80 | «cobraba» 8,76 · «tributo» 9,22 | La vara **se traza** de arriba abajo (`ligero`, 6 c); en «tributo» **sube la primera flecha de plata** desde abajo de cuadro hasta su mano (`natural`, 10 c) | La mano · la flecha llega a ella | «tributo» (al pie de la flecha) | E3 quieta | — |
| 9 | 9,80–10,70 | «provincia» 9,80 | — (la tinta quieta mientras viaja la cámara) | El corregidor queda arriba y el espacio vacío abajo · aire en la dirección del movimiento | — | **E3 → E4**, `pesado`, 27 c (9,80–10,70) | — |
| 10 | 10,70–11,22 | (pausa) «Cada» 10,94 | El **contorno de la provincia se traza** alrededor (discontinuo, valor medio, `ligero`, 14 c) | El contorno · trazo que da la vuelta y se cierra | — | E4 quieta | — |
| 11 | 11,22–12,56 | «indio» 11,22 · «varón adulto» 11,48 | La **fila se asienta** de izquierda a derecha: 7 adultos en valor medio, retrasos que se acortan (5, 4, 4, 3, 3, 2 c), `natural` con `asienta()` | La fila · la cascada corre en el sentido de lectura | — | E4 quieta | — |
| 12 | 12,56–13,06 | «debía pagar» 12,56 | De cada figura **sube una flecha de plata** hacia el corregidor; abanico solapado, la del centro primero (`ligero`, 10 c, 2–3 c entre flechas) | El corregidor · todas las puntas convergen en él | — | E4 quieta | — |
| 13 | 13,06–15,00 | «4» 13,06 · «9» 13,70 · «al año» 14,54 | El rótulo del tributo **se completa**; nada más se mueve (es una cifra que se lee) | La cifra · es lo único nuevo | «4 a 9 pesos al año» (p. 67), colgado de «tributo» | E4 quieta | — |

### Desarrollo: el cargo y el cobro (15–23 s)

| # | Seg. | Se oye | Se dibuja o se mueve | Ojo | Rótulo nuevo | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| 14 | 15,00–15,80 | (pausa) «Y ese» 15,24 | Antes de moverse, los rótulos «corregidor», «tributo» y «4 a 9…» **se apagan a la vez** (`micro`, 4 c) | La etiqueta del sillón, que entra por arriba · es el único texto en cuadro | — | **E4 → E5**, `pesado`, 24 c (15,04–15,84). La cámara **mira hacia atrás** para juntar los dos cargos (§4, modelo 000·s10) | — |
| 15 | 15,80–16,82 | «cargo» 15,56 · «vendía» 16,42 | En «vendía», la **etiqueta gemela cae** sobre el corregidor: misma forma, mismo hilo y mismo ángulo que la del sillón (`tenso` + `impacto` de cartón 0,05) | La etiqueta gemela · cae y rima con la de arriba | «en venta desde 1678» (p. 70) | E5 quieta | — |
| 16 | 16,82–17,60 | (pausa) «Cobraba» 17,30 | La etiqueta gemela y la del sillón **se apagan** a valor medio | Hacia la fila · aire abajo | — | **E5 → E6**, `pesado`, 23 c (16,86–17,62) | Música: de bajo a presente en 17,30 (c 519) |
| 17 | 17,60–19,76 | «incluso» 17,62 · «eximía» 18,70 | En «eximía», **se asientan 3 exentos** en luz al final de la fila (`natural`, 3 c entre ellos) y de cada uno **sube su flecha** (`ligero`, 10 c) | Los exentos · son las únicas figuras claras | «también a los exentos» (pp. 67-68) | E6 quieta | — |
| 18 | 19,76–21,00 | «no podía» 19,96 · «pagar» 20,42 | Sobre un adulto del medio de la fila **aparece su flecha vacía**: solo el contorno, punteado, sin llegar (`ligero`, 8 c, en «podía» 20,10) | El hueco de esa flecha · es la única punteada | — | E6 quieta | — |
| 19 | 21,00–22,16 | «sacaban» 21,22 · «fuerza» 21,82 | La **vara se alarga y baja** hasta tocar a ese adulto (`pesado`, 18 c, contacto en 21,82, sin rebote); en el contacto, la flecha punteada **se llena** de golpe (`tenso`, 5 c) y sube | El punto de contacto · la vara apunta y toca (contacto, no señalar) | — | E6 quieta | Nada: la vara baja sin sonido (`av1.md` §5) |
| 20 | 22,16–23,06 | (pausa de 0,90 s) | La vara **vuelve** a su largo (`natural`, 8 c) | — | — | **E6 → E7**, `pesado`, 22 c (22,30–23,04), después de que vuelve la vara | — |

### Desarrollo: la revisión y la cuenta (23–36,1 s)

| # | Seg. | Se oye | Se dibuja o se mueve | Ojo | Rótulo nuevo | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| 21 | 23,06–24,82 | «revisión» 23,26 | La **lupa entra** desde la derecha en arco y se apoya sobre el libro cerrado bajo el brazo del corregidor (`natural`, 14 c) | El libro cerrado · la lupa lo encierra | — | E7 quieta | — |
| 22 | 24,82–26,02 | «1720» 24,82 | **Vuelve la regla**, arriba, solo su tramo 1720–1730 y en valor medio (`ligero`, 10 c); la llave **se traza** sobre el final de la década (`ligero`, 6 c) | La llave · es el último trazo y señala «fines» | «revisión · fines de la década de 1720» (p. 68) | E7 quieta | — |
| 23 | 26,02–27,06 | «descubrió» 26,02 | La tapa del libro **se levanta** un poco bajo la lupa (anticipación, `pesado`, 10 c). La regla y su rótulo **salen** (26,60, fundido `micro`) | La tapa · se abre | — | E7 quieta | — |
| 24 | 27,06–27,56 | «Para ganar más» 27,06 | — | La rama que sale del corregidor hacia la derecha | — | **E7 → E8**, `pesado`, 14 c (27,06–27,52) | — |
| 25 | 27,56–28,86 | «más» 27,56 · «los corregidores» 28,12 | Sale del corregidor una **rama corta** hacia la derecha y el **libro se abre en su nodo** (`pesado`, 20 c); en el lomo queda la pestaña «fines de la década de 1720» (ver §7, rigor) | El libro abierto · rama que lo saca de la mano | — | E8 quieta | — |
| 26 | 28,86–30,46 | «dos» 29,30 · «cuentas» 29,56 | Se **escriben las dos cabeceras**: COBRÓ en «dos», DECLARÓ en «cuentas» (`ligero`, 8 c cada una) | Las cabeceras · la pluma las escribe | «COBRÓ» · «DECLARÓ» (p. 68) | E8 quieta | — |
| 27 | 30,46–32,50 | «anotaban» 30,94 · «indios» 31,66 · «cobraban» 32,06 | De cada figura de la fila **sube una guía punteada** hasta la columna COBRÓ y **deja una raya de conteo** (8 filas de rayas; cascada de 30,94 a 32,40 con retrasos que se acortan). Las guías de los exentos y del adulto cobrado a la fuerza también llegan | La punta de la columna COBRÓ · cada guía termina en ella | — | E8 quieta | — |
| 28 | 32,50–33,20 | (pausa) «En la otra» 32,92 | Las guías punteadas **se apagan** a la vez (`micro`) | El libro | — | **E8 → E9**, `pesado`, 21 c (32,50–33,20). **Es el encuadre más cerrado del short** | — |
| 29 | 33,20–35,06 | «declaraban» 34,02 | Cada fila de COBRÓ **se copia** a DECLARÓ con una línea fina horizontal (`ligero`, 4 c por fila, 3 c entre filas). **Se copian 5 filas y la copia se detiene** | La punta de DECLARÓ · se detiene antes que la otra | — | E9 quieta | — |
| 30 | 35,06–36,12 | «más» 35,62 · «corta» 35,82 | Bajo DECLARÓ **se traza la raya de cierre** (tinta, `pesado`, 10 c) y **sigue punteada** a través de COBRÓ, marcando dónde se cortó. A la vez, **todo lo que no es libro ni corregidor se atenúa** al 35 % (`natural`, 24 c, 35,30–36,10) | Las tres filas de COBRÓ bajo la raya punteada · es lo único que sobra | — | E9 quieta | Música: corte en 36,12 (c 1084) |

### Pico (36,1–41,1 s)

| # | Seg. | Se oye | Se dibuja o se mueve | Ojo | Rótulo nuevo | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| **C1** | 36,12–37,74 | **Silencio** (1,62 s) | **Nada.** Ni la tinta, ni la cámara, ni el grano del papel, ni el filtro de pluma | Las tres filas sobrantes · la raya punteada ya las apartó | — | E9 quieta | Sin música; aire de la toma |
| **31 · GOLPE** | 37,74–38,86 | «diferencia» 37,84 | **El trazo rojo empieza**: rodea las tres filas sobrantes de COBRÓ en un recuadro a mano (`solemne`, 30 c, 37,84–38,84). En el mismo cuadro, el fondo **baja un escalón** (viñeta a sombra en los bordes, `natural`, 12 c) | El recuadro rojo · es el primer rojo del short | «la diferencia», en rojo, junto al recuadro | E9 quieta | **H1**: roce de pluma de 37,84 a 39,92 (c 1135–1198) |
| **32 · GOLPE** | 38,86–39,92 | «quedaba» 38,86 · «corregidor» 39,30 | El **mismo trazo rojo, sin levantar la pluma**, sale del recuadro y **vuelve en arco** hasta el corregidor; la punta lo toca en 39,30 y la cabeza de flecha se cierra en 39,92 (`solemne`, 32 c) | La punta roja · va de la diferencia al culpable | — | E9 quieta | Música: nota en «quedaba», c 1166 |
| C2 | 39,92–41,08 | (respiro, 1,16 s) | **Nada**: el rojo queda | El arco rojo entero | — | E9 quieta | Música en nota |

### Remate y cierre (41,1–53,67 s)

| # | Seg. | Se oye | Se dibuja o se mueve | Ojo | Rótulo nuevo | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| 33 | 41,08–42,54 | «La venta de cargos» 41,18 | La atenuación **se levanta** (vuelve el árbol); COBRÓ, DECLARÓ y la pestaña quedan; «la diferencia» queda | La etiqueta del sillón, que reaparece arriba · el destino se anuncia antes de llegar | — | **E9 → E10**, `pesado`, 40 c (41,10–42,44). **Sube el árbol entero**: recorre la jerarquía al revés | — |
| 34 | 42,54–44,14 | «1812» 42,54 | De la etiqueta del precio **cae colgada** «hasta 1812» (`tenso` + `impacto` de papel 0,025) | La etiqueta nueva · cae | «hasta 1812» (p. 72) | E10 quieta | — |
| 35 | 44,14–46,28 | «comerciante» 44,36 · «compró» 45,04 | Cañete **se enciende** (de medio a su valor, el resto al 60 %, `natural`, 10 c); en «compró» la **flecha de plata** de Cañete al sillón **se vuelve a llenar** de luz, de la bolsa a la punta (`natural`, 14 c) | Cañete · luz | — | E10 quieta | — |
| 36 | 46,28–47,38 | «Cañete» 46,80 | — | El rótulo | «el conde de Cañete», **en el mismo lugar de pantalla y con la misma letra** que en el beat 3 (puerta, decisión 6) | E10 quieta | — |
| 37 | 47,38–49,08 | «nunca se sentó» 47,38 · «sillón» 48,36 | Un **camino punteado sale de Cañete hacia el asiento** (`pesado`, 24 c) y **se detiene** al 70 % del recorrido. El hueco queda | El hueco entre la punta del camino y el asiento vacío | — | E10 quieta | — |
| 38 | 49,08–50,10 | «Murió» 49,08 · «viaje» 49,50 | Cañete **se apaga** a contorno discontinuo en valor medio (`natural`, 18 c); su rótulo se va con él | El contorno vacío | — | E10 quieta | — |
| 39 | 50,10–51,30 | «antes de llegar a Lima» 50,24 | En 50,10 **se apagan a la vez** todos los rótulos menos la etiqueta del precio y «la diferencia» (`micro`). Desde 50,24, la cámara se abre | El árbol entero · la cámara se abre y el camino queda como mapa (§4, «al llegar, la cámara se abre») | — | **E10 → EF**, `solemne`, 32 c (50,24–51,30) | — |
| 40 | 51,30–53,26 | (cola sin voz, 1,96 s) | **Nada. Imagen quieta del árbol completo** (≥ 1,5 s; aquí 1,96 s) | El rojo · es la única mancha de color del árbol | — | EF quieta | Música en nota, +5 dB |
| 41 | 53,26–53,67 | (sello) | **Vuelve la regla** arriba con el tramo de 1720 marcado en medio, y el **anillo se cierra** sobre 1696 (`solemne`, 12 c). Después, **fundido de 8 c** al cuadro 0 | El anillo · el último trazo | — (la regla es la misma pieza del principio) | EF quieta | **H2**: tic, c 1598 |

**Cuenta de cambios:** unos 40 cambios visibles en 53,67 s (contados en la tabla, no medidos). El tramo más largo sin cambio,
fuera de los dos silencios decididos (C1, C2) y la imagen quieta final, es de unos 2,0 s (de «4» a 13,06 hasta el traslado de
15,04). No hay ningún tramo de más de 3 s sin un cambio fuera de esos tres.

**Rótulos encendidos** (tope de 4 con texto): nunca pasan de 4. Los picos son los beats 26–30 (COBRÓ, DECLARÓ, la pestaña de
1720 y, desde el golpe, «la diferencia»). Las etiquetas de precio cuentan como rótulo cuando están en cuadro.

## 4. El golpe: por qué es el pico

| Palanca | Antes del golpe | En el golpe |
|---|---|---|
| **Contraste de color** | 0 cuadros con rojo en 37,8 s | El primer rojo del short, un trazo de unos 1600 px de pantalla, y la única mancha de color hasta el final |
| **Escala** | Ningún encuadre pasa de s 1,30 | E9, s 1,40: el libro mide ≈ 780 px de ancho (72 % de la pantalla) y ≈ 590 de alto (46 % del alto útil; la puerta pide ≥ 35 %) |
| **Quietud previa** | C1: 1,62 s sin voz, sin música y sin un solo píxel en movimiento (se apagan el filtro de pluma animado y el grano). La raya punteada del beat 30 ya apartó las tres filas: la pregunta («¿y eso?») queda abierta en silencio | El primer movimiento después de 1,62 s de nada |
| **Valor** | El resto del árbol se atenúa al 35 % en el beat 30 | El fondo baja un escalón más en 12 c. Meta: gris medio del cuadro ≤ 115 y ≥ 35 por debajo del beat 30 (puerta: salto ≥ 35) |
| **Relación** | Todas las flechas subían | La flecha roja **no sube**: sale de la cuenta y vuelve al corregidor. Es la culpa, con su dirección |
| **Lo que se suma en rojo** | — | Solo dos cosas: el trazo continuo (recuadro + flecha) y «la diferencia». Nada más se vuelve rojo después |
| **Sonido** | Música cortada en «corta» | Roce de pluma continuo que dura lo que el trazo (H1); la nota de la música en «quedaba», dentro del trazo |

**Por qué el trazo es uno solo.** El roce de pluma de `av2.md` dura de 37,84 a 39,92 sin cortarse. Un recuadro y después una
flecha aparte serían dos gestos con un hueco; un solo trazo que rodea y vuelve es un solo gesto, sincronizado con un solo sonido
(síncresis) y con el verbo de la frase: la diferencia → se la quedaba → el corregidor.

**Cómo evito que las transiciones tengan más actividad que el golpe** (criterio de la puerta: actividad = diferencia de luma
entre cuadros + px/s del sujeto):

1. **El papel no viaja**: el grano es de pantalla; un paneo solo desplaza tinta, no todo el cuadro.
2. **Traslados lentos y pocos:** pico ≤ 450 px/s (E9 → E10 ≤ 700). La punta del trazo rojo va a unos 770 px/s de media
   (1600 px en 2,08 s): es el sujeto más rápido del short.
3. **Nunca cámara y tinta a la vez** (salvo el tronco, que es un solo gesto con la cámara arrastrada por la punta, a ≤ 450
   px/s).
4. **Las salidas de rótulos van a la vez y en `micro`**, sin escalonar al revés (`movimiento.md` §6).
5. **El golpe suma luma**: el escalón de la viñeta en los primeros 12 c sube su diferencia de luma por encima de cualquier
   traslado. Esto es inferido: se mide en el bloque 3 con el script de Estructura. Si una transición mide más que el golpe, se
   alarga esa transición un token o se acorta su recorrido; **no** se acelera el golpe ni se agrega rojo.
6. **Lo que viene después del golpe es más lento**: C2 quieto, el viaje de vuelta en 40 c, el cierre quieto.

## 5. El cierre

- **Imagen quieta del árbol completo: 51,30–53,26 s = 1,96 s** (meta ≥ 1,5 s). Se ven el sillón vacío con su precio, la flecha
  de Cañete, el camino punteado interrumpido, el tronco, el corregidor, las flechas que suben, la fila, el libro con sus dos
  columnas y el trazo rojo. Es la «imagen que junta lo dicho» (`historia/CLAUDE.md` §8).
- **Tres rótulos**, como pidió la puerta (decisión 5): la etiqueta «250 000 pesos», «la diferencia» y, desde 53,26, la regla con
  el anillo. Salen COBRÓ, DECLARÓ, «hasta 1812», la etiqueta gemela, la pestaña de 1720 y «el conde de Cañete». Ninguno repite
  la voz.
- **El anillo:** la regla vuelve entera, con el tramo de fines de la década de 1720 marcado en medio, y el anillo se cierra sobre
  1696 en 12 c `solemne`, con el tic (H2, c 1598).
- **El bucle:** fundido de 8 c al cuadro 0 (el sillón de E0). Es un fundido y no un zoom porque el recorrido de EF a E0 pasa
  mucho de 480 px (`diseno-y-animacion`: «más de 480 px, fundido, no traslado»).

## 6. Bloques de render de 15 s

A 30 fps. Cada bloque se renderiza con `--frames=desde-hasta`. Todo es función del cuadro, así que los bloques empalman sin
estado.

| Bloque | Cuadros | Qué tiene que verse terminado | Curva declarada (0–100) |
|---|---|---|---|
| **1 · 0–15 s** | 0–449 | Cuadro 0 con la promesa; regla que entra y sale; Cañete, su flecha de plata y «virrey»; el tronco que baja con la cámara; el corregidor con su definición; la vara y la primera flecha del tributo; el contorno de la provincia; la fila en cascada; el abanico de flechas; «4 a 9 pesos al año» quieto para leer. El cuadro 449 es E4 quieto | 50 → 45 → 55 |
| **2 · 15–30 s** | 450–899 | La mirada atrás a las dos etiquetas y la gemela que cae; los exentos; la flecha vacía, la vara que toca y la flecha que se llena; la lupa y la regla de 1720; el libro que se abre en su rama; COBRÓ y DECLARÓ escritas. El cuadro 899 es E8 con las cabeceras | 60 → 65 → 60 |
| **3 · 30–45 s** | 900–1349 | Las guías de la fila a COBRÓ; la copia que se detiene; la raya de cierre y la atenuación; C1 inmóvil; **el golpe completo** (recuadro + flecha roja + «la diferencia»); C2; el viaje de vuelta a la cima; «hasta 1812»; Cañete encendido. Es el bloque que se revisa primero: aquí se mide si el golpe es el máximo | 70 → 80 (golpe) → 50 |
| **4 · 45–53,67 s** | 1350–1609 | La flecha de Cañete que se vuelve a llenar; «el conde de Cañete» en su lugar; el camino interrumpido; Cañete que se apaga; la cámara que se abre; la imagen quieta de 1,96 s; el anillo y el fundido al cuadro 0 | 50 → 30 → 35 |

**Prueba por bloque** (antes de pasar al siguiente): tira en grises a 128 px cada 0,5 s; cuadros a tamaño real en cada traslado
(cuadro 0, mitad y final, `diseno-y-animacion`: «congela cada animación en cuatro a seis instantes, incluido el cuadro 0»);
`scripts/composicion_comprueba.py` sobre los cuadros quietos; px/s de la cámara con `camara.ts`.

## 7. Rigor del plan

- **Nada que el guion no diga.** No hay monedas, ni pirámide, ni mapa del viaje, ni barco, ni Lima dibujada (biblia,
  «No se anima»). Ninguna flecha va al rey ni a la Caja: la voz no dice a dónde iba lo declarado.
- **La flecha de Cañete** dice «paga por ser virrey» (p. 71, n. 25). No hay línea entre Cañete y el corregidor: el short no
  dice que Cañete cobrara (cautela A.1·11).
- **La etiqueta gemela** dice que el cargo de corregidor se vendía (p. 70). No se dibuja comprador: la voz no lo nombra.
- **La doble cuenta es de fines de la década de 1720.** Un árbol dibujado de una vez sugiere simultaneidad, y ese es el riesgo
  que vio la puerta (decisión 2). Se marca tres veces: la regla vuelve con el tramo 1720–1730 (beat 22); el libro lleva en el
  lomo una pestaña «fines de la década de 1720» desde que se abre hasta el beat 39; y la regla del anillo final muestra ese tramo
  en medio. La rama del libro se dibuja **discontinua**, a diferencia del tronco: es otra época colgada del mismo cargo.
- **Las rayas son esquemáticas**: 8 contra 5 filas. Quiroz no da cifras de cobrados ni de declarados.
- **Rojo solo en la diferencia y en la culpa:** el recuadro, la flecha que vuelve al corregidor y «la diferencia». La vara, la
  flecha punteada, los exentos y la regla no llevan rojo.
- **Rótulos de la biblia o de la puerta, con su página:** «250 000 pesos» (p. 71, n. 25) · «1696 · Perú, virreinato» · «el
  conde de Cañete» (n. 25) · «virrey» · «corregidor / gobernaba una provincia» (pp. 67-68) · «tributo» y «4 a 9 pesos al año»
  (p. 67) · «en venta desde 1678» (p. 70) · «también a los exentos» (pp. 67-68) · «revisión · fines de la década de 1720»
  (p. 68) · «COBRÓ» · «DECLARÓ» (p. 68) · «la diferencia» (p. 68) · «hasta 1812» (p. 72). **«virrey» y «gobernaba una
  provincia» son nuevos en pantalla**; salen de la voz y de la biblia (§ Anclaje, concepto 1), pero Rigor tiene que confirmarlos.
- **El adulto de la fuerza** es del mismo alto que el resto (puerta, M7b) y del grupo en medio, no de los exentos.

## 8. Piezas SVG para el constructor

Tinta y valores de `src/shorts/tinta/estilo.ts` (papel, luz, medio, sombra, tinta, rojo); grosores 8 / 4 / 2,5; `FiltroTinta`
a fuerza 2,2 sobre el dibujo, nunca sobre los rótulos; **el filtro no se anima** (si «hierve», se congela en C1 y en la imagen
final). Toda pieza que se traza usa `stroke-dashoffset` con un `k` de 0 a 1 calculado con `kf()` de `tinta/tiempos.ts`. Azar
con semilla en las figuras de la fila.

| # | Pieza | De dónde sale | Estado inicial | Estado final | Animaciones |
|---|---|---|---|---|---|
| P1 | Sillón del virrey | Adaptar el de `v1/svg/m01.svg` | Dibujado entero (cuadro 0) | Igual; asiento en luz desde 6,20 | Asiento de medio a luz |
| P2 | Etiqueta de precio «250 000 pesos» | `m01.svg` (Special Elite 40, −4°, hilo) | Colgada | Colgada, con «hasta 1812» debajo | Mecerse una vez (`ligero`); recibir el colgante |
| P3 | Etiqueta gemela «en venta desde 1678» | La misma pieza que P2, con otro texto | Fuera de cuadro, arriba | Colgada del corregidor, en medio desde 16,86 | Caer (`tenso` + `impacto` 0,05); atenuarse |
| P4 | Colgante «hasta 1812» | La misma etiqueta | Oculto | Colgado de P2 hasta 50,10 | Caer (`tenso` + `impacto` 0,025) |
| P5 | Cañete con bolsa | Adaptar `m03.svg` | Trazo en k 0 | Contorno discontinuo en medio | Trazarse; encenderse; apagarse a contorno |
| P6 | Flecha de plata (hueca) | Generalizar `Flechas.tsx` tipo `flujo` con la paleta de `estilo.ts` (contorno tinta 4 px, relleno luz; **sin ocre**) | k 0 | k 1 | Trazarse con la punta delante; variante punteada que se llena (`tenso`); volver a llenarse de luz (beat 35). Se usa 12 veces: 1 de Cañete, 1 del primer tributo, 10 de la fila. Cada una con su propia sagita (nunca dos iguales) |
| P7 | Rama (tronco y rama del libro) | Nueva: trazo de arista de 4 px | k 0 | k 1 | Trazarse (`pesado`); la del libro, discontinua |
| P8 | Corregidor | Adaptar `m04.svg` / `m06.svg`, con la vara aparte | Trazo en k 0 | Dibujado | Trazarse |
| P9 | Vara | Pieza aparte de P8 | Largo normal | Largo normal | Trazarse (`ligero`); alargarse hasta el contacto (`pesado`) y volver (`natural`) |
| P10 | Contorno de la provincia | Nuevo: discontinuo, medio, 2,5 px | k 0 | k 1 | Trazarse alrededor (`ligero`) |
| P11 | Figura de la fila | Adaptar las de `m05.svg` / `m07.svg`: un componente con valor (medio = adulto, luz = exento) y semilla para variar postura | Fuera (opacidad 0, y + 24) | Asentada | Asentarse en cascada con `asienta()` |
| P12 | Lupa | Adaptar `m07c.svg` | Fuera de cuadro a la derecha | Sobre el libro cerrado; sale con la regla (26,60) | Entrar en arco (`natural`) |
| P13 | Regla de tinta | `v1/svg/m01_regla` (animatic V2) | Oculta | Entera con anillo cerrado | Trazarse (`ligero`); disco que cae; salir; volver solo con el tramo 1720–1730 en medio y la llave; volver entera con el anillo (`solemne`, 12 c) |
| P14 | Libro | Adaptar `m08.svg` / `m10.svg`: cerrado bajo el brazo y abierto en su nodo, con la pestaña de 1720 en el lomo | Cerrado bajo el brazo | Abierto en su nodo | Tapa que se levanta; abrirse (`pesado`); cabeceras que se escriben |
| P15 | Rayas de conteo | Las de `m10.svg`, una ruta por fila (8 en COBRÓ, 5 en DECLARÓ) | k 0 | k 1 | Trazarse fila por fila |
| P16 | Guías punteadas fila → COBRÓ | Nuevas: 10 líneas punteadas de 2,5 px en medio | k 0 | Apagadas desde 32,50 | Trazarse en cascada; apagarse a la vez |
| P17 | Líneas de copia COBRÓ → DECLARÓ | Nuevas: 5 líneas finas horizontales | k 0 | k 1 | Trazarse, 3 c entre filas |
| P18 | Raya de cierre con su punteado | Nueva: tinta de 4 px bajo DECLARÓ y punteado de 2,5 px a través de COBRÓ | k 0 | k 1 | Trazarse (`pesado`) |
| P19 | **Trazo rojo continuo** (recuadro + flecha) | Nuevo: **una sola ruta** que rodea las filas 6–8 de COBRÓ y vuelve en arco hasta el corregidor, con la cabeza de flecha al final; rojo de `estilo.ts`, 8 px | k 0 | k 1 hasta el fin | Trazarse (`solemne`) en dos tramos de un mismo `k`: 0–0,55 entre 37,84 y 38,84; 0,55–1 entre 38,86 y 39,92 |
| P20 | «la diferencia» | `m10_etiqueta.svg`, en rojo | Oculta | Visible hasta el fin | Entrar (`corto`, fundido) en 37,84 |
| P21 | Camino punteado de Cañete | Nuevo: punteado de 2,5 px en medio | k 0 | k 0,7 (se detiene) | Trazarse (`pesado`) hasta 0,7 |
| P22 | Atenuación y viñeta | Capa de pantalla: papel al 65 % sobre lo que no es foco, y viñeta en sombra | Sin efecto | Sin efecto desde 42,44 | Atenuar (35,30–36,10); bajar un escalón (37,84, 12 c); levantarse (41,10–42,44) |
| P23 | Rótulos | `Rotulo.tsx`, a tamaño de pantalla constante, anclados a su nodo | — | Solo P2, P20 y P13 | Entrar `corto`; salir `micro` y a la vez |
| — | Cámara y mundo | `mundo/camara.ts` y `mundo/Mundo.tsx` con banda y 440–1300; **papel fuera del mundo** | E0 | EF | Los 10 traslados de la tabla |

El animatic deja de ser una lista de SVG con cortes (`AnimaticShort.tsx` + `sh03.json`): pasa a ser **un componente con un solo
mundo** que lee los beats de esta tabla en cuadros y declara cada movimiento como en `movimiento.md` §7 (pieza, papel,
arranque, duración, peso, relación).

## 9. Qué tomé de cada skill

| Skill | Regla concreta | Dónde se aplica |
|---|---|---|
| `diseno-y-animacion` | «Anima el cambio que hay que inferir; congela lo que hay que comparar» · «Para destacar algo, primero baja la competencia» · «Más de 480 px: fundido, no traslado» · velocidad media bajo ≈ 1000 px/s (hipótesis) · presupuesto de sorpresa: un momento memorable por flujo · revisar el cuadro 0 y cuatro a seis instantes de cada animación | Copia que se detiene y C1 inmóvil; atenuación del beat 30; fundido del bucle; metas de px/s; el rojo como única sorpresa; prueba por bloque |
| `estructura-visual-motion` | Constantes, progresión y una excepción reservada · «contraste ↑ intensidad, afinidad ↓» · «movimiento constante no equivale a progresión» · «dos planos bien compuestos pueden funcionar mal juntos (dónde dejan y recogen la atención)» | Rojo y encuadre más cerrado reservados para el golpe; cada beat recoge el ojo donde lo dejó el anterior (columna «Ojo»); cámara quieta el 84 % del tiempo |
| `arte-generativo-svg` | Afirmación de ≤ 25 palabras con una relación · «la composición afirma» · «contacto antes que señalar» · un cambio legible por panel · revisar a 360 px y en grises · azar con semilla | Plata hacia arriba, cargo hacia abajo; la vara toca al adulto; los rótulos a tamaño constante; la meta de grises del golpe; las figuras de la fila |
| `multimedia-learning` | Contigüidad temporal y espacial (cada imagen con su palabra, ±0,5 s; rótulo junto al referente) · señalización con jerarquía · coherencia (fuera lo seductor) · «construir el diagrama paso a paso mientras se narra» · segmentar por idea, no por tiempo | Cada beat anclado a la palabra; las flechas y guías como señal; sin monedas ni viaje; el árbol como diagrama que se dibuja; beats partidos por frase o media frase |
| `canal-historia` (`movimiento.md`) | Papeles protagonista / apoyo / decoración / quieto · «escalonado parejo, prohibido» (retrasos que se acortan, 2–6 c) · lo secundario se engancha al golpe · salidas más cortas y todas a la vez · motivo en una palabra antes de mover | Una sola cosa protagonista por beat; las cascadas de la fila y de las guías; la viñeta enganchada a 37,84; los apagados en `micro`; cada traslado de cámara con su motivo (recorrer, relacionar, revelar) |

También mandan `historia/CLAUDE.md` §4 («el movimiento guía»: camino visible, destino que se anuncia, cámara que frena y al final
se abre; si la cámara se mueve, los elementos quietos; ≥ 20 % de cámara quieta), §5 (≤ 2 rótulos nuevos, ≤ 4 encendidos) y §8
(«tableros que acumulan en vez de cuadros que se reemplazan»).

## 10. Abierto para otras sillas

- **Rigor:** confirmar «virrey» y «gobernaba una provincia» como rótulos, y la rama discontinua del libro como marca de época.
- **Dirección:** el concepto reemplaza las 12 miniaturas como plano de montaje; la puerta las había aprobado como encuadres.
  Necesita su firma.
- **Estructura:** medir la curva de actividad por bloque contra la declarada (§6), con el golpe como máximo.
- **Sonido:** sin cambios en `av2.md`. Si Dirección quiere el raspado de la pluma en «anotaban» y «declaraban» (descartado en
  AV-2), los cuadros ahora caen en las cascadas de los beats 27 y 29.

## Lo que no se midió

- Nada se renderizó. Velocidades, grises y actividad son metas.
- Las coordenadas de nodos y encuadres son orientativas: el constructor las ajusta y anota las finales.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
