# sh03 V3 · Auditoría de los bloques 1 y 2 (0–30 s)

Silla: AUDITORÍA. Fecha: 2026-12-12. Objeto: `historia/out/shorts/ep1/ep1_sh03_v3c_b1b2.mp4` (render de la ronda 2 de
`b1b2.md`). Esta silla no toca el código: solo audita.

**Pedido de Karma, palabra por palabra:** «Tienes que usar el skill de arte diseño SVG para mejorar los gráficos de la persona.
También tienes que auditar con el skill de diseño y animación y el skill de estructura visual motion. Se espera que las imágenes
de fondo respondan un porqué y que las imágenes principales mejoren en calidad. Aunque lo que propones está bastante bien, pero
debe de mejorar.»

**Skills con los que se audita:** `diseno-y-animacion` (DyA), `estructura-visual-motion` (EVM) y `canal-historia` (CH), con su
`movimiento.md` (CH-mov) y `criterios.md` (CH-crit). Etiquetas de CH §6: **[medido]** (instrumento con registro),
**[observado]** (lo vio el auditor en los cuadros), **[inferido]** (deducido) y **[desconocido]**.

## Cómo se miró

- **[medido]** Con ffprobe: 540×960, 30/1, 900 cuadros.
- **[medido]** Con ffmpeg, en la carpeta temporal de la sesión (fuera de git):
  - 60 cuadros, uno cada 0,5 s, en hoja de 10×6, en color y en grises;
  - a tamaño real, los cuadros c 0, 30, 60, 90, 110, 130, 150, 200, 270, 345, 400, 465, 540, 620, 720, 790, 820, 835, 860 y 899.
- **[medido]** Valores de gris (PIL, `L`, media de 5×5 o 7×7 px) de cada elemento del fondo y de cada figura en c 200, c 465,
  c 540 y c 860.
- **[medido]** Actividad por tramo de 2 s: diferencia media absoluta entre cuadros, en grises a 135×240. También el porcentaje
  de «tinta» (gris < 120) y la desviación del tono.
- **[observado]** Lectura del código: `piezas.ts`, `ArbolSh03.tsx`, `beats.ts`, `Lima.tsx` y `MapaVirreinato.tsx`.
- **No se hizo:** la prueba con otra persona sin sonido (EVM A.5) ni la revisión en un teléfono físico. **[desconocido]**

## 0. Veredicto en dos ejes (EVM, plantilla §0)

- **¿Se entiende?** A medias. Sin sonido se lee la cadena: la plata sube al cargo, la bolsa vuelve y los de abajo pagan. Pero
  tres cosas no se entienden:
  - quién es quién (el comerciante, los funcionarios y el corregidor son la misma figura);
  - dónde están «los de abajo»;
  - por qué las fichas cuelgan lejos del sillón.

  **[observado]**
- **¿Se siente?** Poco. El momento más intenso del bloque son los dos viajes de cámara, no el precio ni las fichas **[medido]**.
  Además, el fondo tiene un solo valor de gris de arriba abajo, que es la queja «plano» de Gerson (CH-crit, muestra 06)
  **[medido]**.

**Diagnóstico en una frase:** el problema dominante está en la capa de *relación* (EVM §6, «diseñar relaciones, no objetos»).
Las figuras no se distinguen entre sí y el fondo es un decorado de Lima que no responde a ningún beat. Hay que corregir de
arriba abajo: primero qué dice cada figura y cada zona del fondo, después el acabado.

---

## 1. Fondo: cada elemento tiene que responder un porqué

Regla aplicada:
- DyA ley 2: «Todo declara su oficio. […] Estar relacionado con el tema no es un oficio: un detalle interesante pero ajeno
  compite con la idea central».
- EVM: «Antes de añadir algo, identifica el problema que resolverá. Antes de retirar algo, identifica la información que se
  perderá».

**Valores medidos en grises (0–255), c 200 salvo que se indique** **[medido]**:

| Grupo | Valores |
|---|---|
| Figuras | capa del comerciante 89; capa del corregidor 89 (c 860); contorno de tinta 34–38; marco del sillón 131 |
| Fondo claro | respaldo del sillón 234; bolsa 232; plaza 234; río (franja) 234; camino de la puerta 234 |
| Fondo medio | cielo 206–215; cerro 202–203; manzanas del damero 203; calles 215; muralla 199–208; puerta 179; huertas 201–205 |

**Estructura del cuadro por tercios** **[medido]**:

| Cuadro | Tercio | Media | Desviación | Bordes |
|---|---|---|---|---|
| c 200 | superior | 206 | 34,6 | 3,3 |
| c 200 | medio | 196 | 42,6 | 3,4 |
| c 200 | inferior | 208 | 10,2 | 1,5 |
| c 540 | superior | 207 | 2,4 | 0,6 |
| c 540 | inferior | 202 | 10,3 | 2,1 |

El tercio inferior tiene poca información y el mismo valor que el superior: no hay escala de valor de lejos a cerca.

| Elemento | Qué le dice al espectador | En qué beat le sirve | ¿Compite con el foco? (gris) | Veredicto |
|---|---|---|---|---|
| **Mapa** (c 0–198) | «Sudamérica, costa del Pacífico». El virreinato no se marca: no hay frontera, por regla del código **[observado]**. Un segundo punto sin nombre en el mar, frente a la costa, a la altura del centro del cuadro (c 30), no dice nada **[observado]** | A1–A2 «Perú, 1696»: el dónde. Sirve | No compite: es el único contenido en 0–2,4 s | **Se queda.** Se quita el punto suelto del mar. El anillo de Lima puede ser algo mayor: es lo que anuncia el destino del zoom |
| **Cartela** «Virreinato del Perú» | Nombra el lugar, porque el mapa no lo dibuja | A1 | No compite. Pero choca con el medallón: en c 90 el borde del medallón corta «1696», y en c 130 la etiqueta en blanco del precio se monta sobre el marco de la cartela **[observado]** | **Se queda**, y sale *antes* de que el medallón la alcance (ver M-3) |
| **Regla** de 1696 | Una línea con un solo punto. Hoy no dice más que el texto «1696» **[observado]** | A3–A4. Su porqué llega en F1 (97 s), cuando la regla vuelve y recorre hasta 1725–1730 (plan §1, F1) **[observado en el plan]** | En c 130 su tope «⊢» se ve detrás del respaldo del sillón: una línea ajena cruza el foco **[observado]** | **Se queda** (es la preparación de F1), pero sale con la cartela antes de c 110 |
| **Medallón** | «Entramos en el punto de Lima»: el anillo del mapa se vuelve escena. Es identidad (DyA D.1) | A5, transición mapa → escena | El borde de tinta contra el mapa es el contraste más alto del cuadro en c 72–168: sí es el foco, y debe serlo **[observado]** | **Se queda**, sin la cartela dentro (ver arriba). No es la «excepción reservada» del short: la excepción es el golpe en rojo (127 s). Que `b1b2.md` lo llame así es un error de concepto (EVM: la excepción marca el momento decisivo) **[inferido]** |
| **Plaza** (campo claro bajo las figuras) | «Escenario»: el suelo del poder en Lima | A6–B5: aquí ocurre la compra | Valor 234, igual que la bolsa (232) y el respaldo (234). La bolsa se separa del suelo solo por su contorno **[medido]** | **Se queda.** Se cambia la bolsa, no la plaza (ver §2) |
| **Palacio** (franja de ventanas tras el sillón) | Debería decir «el sillón está en el palacio del virrey». A 540 px se lee como una cinta de cuadraditos **[observado]** | B1 «Arriba, en Lima» | No compite (valor medio) | **Se cambia**: una fachada legible detrás del sillón, con portada y balcón [VERIFICAR la fachada de 1696 con fuente]. Es el único edificio que responde a «en Lima, el virrey gobernaba». Si no hay fuente, se queda como está y se aclara |
| **Damero** (manzanas) | «Una ciudad con traza en cuadrícula» | Débil: la voz no habla de la ciudad | No compite (203 contra 215 de las calles, 1,1:1) **[medido]**. Pero llena el tercio medio de textura repetida | **Se cambia**: dos filas de manzanas a lo sumo, más claras (lavado 1), que se apagan hacia la muralla. Alcanza para decir «ciudad» |
| **Muralla y puerta** | «Aquí termina Lima»: el límite entre arriba (la corte) y abajo (las provincias) | A12, «funcionarios **de abajo**», y C1, el tronco que **sale** de Lima por la puerta. Es el elemento del fondo con el porqué más claro | No compite (199–208; puerta 179) **[medido]** | **Se queda** y se refuerza: es la frontera del árbol. Fecha 1684–1687 marcada [VERIFICAR] en `Lima.tsx` |
| **Huertas** (chacras fuera de la muralla) | Nada que la voz use en 0–30 s. Ocupan el tercio inferior en E1b (c 219–482) y toda la mitad de abajo en E2 (c 544–760) **[observado]** | Ninguno en 0–30 s. Peor: los surcos de chacra son el dibujo reservado para C12 («pueblo vencido», 42,7 s, «el suelo de la provincia, con surcos de chacra», plan §1). Mostrarlos desde los 4 s le quita a C12 su novedad (EVM: «reserva cambios») **[inferido]** | En gris, no (201–205). Por masa, sí: el tercio inferior es un cuarto a un tercio del cuadro sin función (bordes 1,5–2,1) **[medido]** | **Se quitan.** En cada beat, ese espacio se ocupa así: (a) **A6–A8** (3,3–7 s), con nada: se cierra el encuadre (E1 más cerca) y las figuras crecen; (b) **A9–A12** (7,3–14,8 s, «cobrándoles a los funcionarios **de abajo**»), con **el camino real que sale de la puerta y se abre en tres ramales**, cada uno hacia un pueblo lejano (iglesia y plaza esquemáticas, en lavado 2). En cada pueblo, un funcionario. Responde «¿quiénes son los de abajo y dónde están?», sin rótulo nuevo, porque «provincia» se nombra en 30,9 s; (c) **B1–B5** (16–25 s, «Arriba, en Lima»), con papel que se funde (viñeta de valor hacia el borde inferior): abajo queda solo el borde de la muralla como piso. El ojo se queda arriba, que es lo que dice la voz; (d) **C1–C2** (25–30 s), con los mismos ramales: la cámara baja por uno de ellos y el corregidor está en su pueblo |
| **Camino** que sale de la puerta (franja clara) | Una línea que lleva hacia abajo | Sirve en A9–A14 («abajo») y en C1 (la cámara baja). En B, con la voz en «arriba», tira del ojo fuera del cuadro por abajo **[observado]** | Valor 234, de lo más claro del fondo junto a plaza y río: es una línea guía de alto contraste contra 205 **[medido]** | **Se cambia**: es el tronco del punto (b) anterior. Se ramifica y se apaga en B con la viñeta |
| **Río** (franja clara horizontal, y 295–315 en c 200) | El Rímac: geografía de Lima. El espectador no lo identifica sin nombre **[inferido]** | Ninguno | **Sí compite**: 234 (igual que el respaldo), cruza el cuadro de borde a borde a la altura del pecho del comerciante y es tangente a los brazos del sillón (y ≈ 300) **[medido y observado]** | **Se quita** o se sube detrás del cerro, en lavado 1 (no en luz) |
| **Cerro** (San Cristóbal) | «Lima, con su cerro». Nadie lo reconoce sin rótulo **[inferido]**. Su triángulo hace de respaldo del sillón | Le da al sillón una forma que lo eleva (forma, EVM §componentes) | No compite (202–203). Pero la etiqueta del precio cae sobre su arista y el hilo de la etiqueta cruza esa línea (c 200) **[observado]** | **Se queda**, corrido para que el pico quede justo detrás del sillón, sin la etiqueta encima |
| **Cielo** | Aire | B2–B5: el lugar de la corona y de las fichas, «aire en la dirección del próximo movimiento» (plan A9) | No compite (206–215; desviación 2,4 en c 540) **[medido]** | **Se queda.** Las fichas se acercan al sillón (ver §3) |
| **Papel** (textura fija) | El soporte del canal | Constante (EVM: lo que permanece) | No | **Se queda** |

**Veredicto del fondo:**
- **Responden un porqué:** mapa, cartela, medallón, plaza, muralla y cielo.
- **Lo responden a medias:** regla, palacio, damero, cerro y camino.
- **No lo responden:** huertas y río.

Además, el fondo no tiene escala de valor. Cielo, cerro, damero, muralla y huertas caen entre 199 y 215, mientras la regla de
Gerson pide, para todo paisaje, «una escala de valor y color de lejos a cerca, en 5–7 capas» (CH-crit, muestra 06, punto 1)
**[medido]**. Lo plano no sale de que falten detalles. Sale de que todos los planos tienen el mismo gris.

---

## 2. Figuras principales: calidad y legibilidad a 540 px

Medidas en el cuadro de 540×960 **[medido]**:

| Figura | Alto | Ancho |
|---|---|---|
| Comerciante (c 200) | 200 px | 109 px |
| Corregidor (c 860) | 279 px | 169 px |
| Funcionarios (c 465) | ≈ 100–130 px | — |
| Bolsa (c 200) | ≈ 53 px | ≈ 68 px |

| Figura | Silueta | Proporción | Pose y gesto | Contraste | Rótulo | ¿Se distingue? | Qué falla |
|---|---|---|---|---|---|---|---|
| **Comerciante** (`canete`, `piezas.ts`) | Trapecio con cabeza circular y bicornio. Sin brazos, sin cara **[observado]** | Cabeza grande (≈ 1/4 del alto) | Ninguna: de frente, rígido. No mira el sillón ni toca la bolsa **[observado]** | Capa 89, contorno 36 contra un fondo de 205–234: buen contraste **[medido]** | «un comerciante» hasta c 318 | **No.** Es la misma geometría que el corregidor: trapecio, círculo y bicornio, con el mismo relleno `TINTA.sombra` (89 = 89) **[medido y leído en el código]** | Sin brazos no puede *pagar*, que es su única acción. Sin mirada no *quiere* el sillón. Para la silla de dibujo: un perfil de tres cuartos hacia el sillón, inclinado hacia adelante (deseo), con un brazo que suelta la bolsa en A7 y una mano que se abre para recibir en A10. Lo marca como comerciante: ropa de ciudad sin vara, y bolsa o libro de cuentas al cinto [VERIFICAR el vestuario de 1696 con referencia]. Lo que lo separa del corregidor tiene que leerse en silueta (EVM: «silueta (poses)») |
| **Sillón** (`sillon`) | Marco con respaldo rectangular en arco, brazos y patas finas | Bien | — | Marco 131. El panel del respaldo pasa de 90 (sombra) a 234 (luz). Con el panel oscuro (c 110–188) se lee como espejo o ropero; con el panel claro, como marco de cuadro **[observado]** | «virrey», en la plaza | Sí | No dice «trono». Para la silla de dibujo: un dosel o un respaldo alto con remate, cojín en el asiento y patas torneadas [VERIFICAR la iconografía del sitial del virrey]. Que se lea como silla del poder también con el panel apagado. **No sentar a nadie:** el sillón vacío es el remate del short («nunca se sentó en el sillón», 174 s). Lo que funciona y no hay que romper: el comerciante queda *fuera* del sillón todo el bloque |
| **Bolsa** (`bolsa`) | Gota clara con una cinta | Chica (≈ 68×53 px) | Cae, se asienta y se desinfla | **Falla**: relleno 232 sobre la plaza 234, sin contraste de relleno **[medido]**. A 540 px se lee como piedra o huevo **[observado]** | Ninguno, y no hace falta | Sí, por forma | Relleno en lavado 2 o 3 (192 o 179), boca atada más marcada y un borde de moneda asomando: que se lea «plata». El desinflado de «pesos» pasa de 0,62 a algo más visible, porque hoy se pierde junto a la cifra que se escribe a la vez |
| **Corona** (`corona`) | Tres puntas con perlas y una banda: se lee como corona **[observado]** | Chica: 120×76 u a escala E2 | Cuelga de un hilo hasta el remate del sillón: parece una lámpara o una marioneta **[observado]** | `TINTA.medio` (159) contra el cielo de 206: ≈ 1,4:1 **[inferido del valor medido]**. Está hecha para «no competir», pero en B2 (19,7 s) *es* el protagonista del beat | «rey de España» | Sí | Contradice DyA B («para destacar algo, primero baja la competencia; solo después sube el énfasis»): en su beat el protagonista es el más débil del cuadro. Va en `tinta` durante B2 y se apaga a `medio` en B3 (lo que ya pasó). La rama, en vez de hilo de lámpara, como un rayo o una línea de mando que *toca* el respaldo desde arriba |
| **Funcionarios** (c 415–482) | El corregidor a escala 0,5, espejado, sin vara (`ArbolSh03.tsx`, `funcColoca`) | ≈ la mitad del comerciante | Iguales entre sí, de frente, en fila horizontal sobre las huertas | Capa oscura sobre 205 | «funcionarios» | **No**: a 540 px se leen como «tres comerciantes más chicos» **[observado]** | Hay que decidir qué relación se quiere. (a) **Rima de identidad** (DyA D.1, «este objeto es el mismo que aquel»): los funcionarios *son* corregidores chicos, con la vara. En C2, la cámara encuentra a uno de ellos. Es lo recomendado, porque la voz pasa de «funcionarios de abajo» a «Debajo… un corregidor» **[inferido]**. (b) **Diferencia**: otra silueta. Hoy no es ni lo uno ni lo otro: les falta la vara que los identificaría |
| **Corregidor** (`corregidor`) | Trapecio con bicornio, vara a su derecha y papel en la mano | Bien | De frente. El tronco entra en su cabeza: se lee como un muñeco colgado de un hilo **[observado]** (c 860) | Capa 89 = comerciante **[medido]** | «corregidor», flotando a la derecha | Solo por la vara | Para la silla de dibujo: una silueta propia, con vara alta de justicia y sombrero distinto [VERIFICAR con referencia de época], más ancha (autoridad local). El tronco termina en la vara o en su mano, no en la cabeza: el cargo baja hasta *su autoridad*, no lo cuelga |

**Prueba de silueta (EVM, «pruebas de control»)** **[observado en la hoja gris]**: las cinco figuras humanas (comerciante, tres
funcionarios y corregidor) dan la misma mancha trapezoidal. Solo cambian de tamaño y de accesorio. Es afinidad total de forma
justo donde la historia necesita contraste: el que compra no es el que cobra.

---

## 3. Animación (diseno-y-animacion y canal-historia/movimiento)

**Papeles por beat (CH-mov §2)**:

| Beat | Protagonista | Apoyo | Problema |
|---|---|---|---|
| A2–A4 (0,2–2,4 s) | Anillo de Lima (zoom) | Disco y «1696» | El disco cae en la cartela (arriba a la izquierda) *mientras* el zoom converge en Lima (centro a la izquierda). Son dos focos a 230 px de distancia **[observado c 30]**. Es aceptable porque el disco es corto (tenso 6 c) |
| A7 (4,5–5,8 s) | La punta de la flecha (plan) | Cifra y bolsa | **Tres cosas se mueven a la vez**: la flecha sube (pesado 27 c), la cifra se escribe (c 135–175) y la bolsa se desinfla en c 166 («pesos»), abajo a la izquierda, mientras la cifra termina arriba **[leído en `beats.ts` y observado]**. La bolsa se desinfla lejos de donde mira el ojo |
| A10–A11 (10,6–12,5 s) | La bolsa punteada | Flecha punteada | Bien: un solo foco, con viaje (pesado 20 c) y crecimiento con asentamiento **[observado]** |
| A12 (13,8–15 s) | Los tres funcionarios y sus flechas | «funcionarios» | Escalonado parejo: `funcionariosRetrasos: [0, 4, 8]` y `subePlata + 3*i` **[leído en `beats.ts` y `ArbolSh03.tsx`]**. CH-mov §3: «Escalonado parejo, prohibido… se mueve como un metrónomo»; retrasos que se acortan, como en la fila (`filaRetrasos: [0, 5, 9, 13, 16, 19, 21]`) |
| B2 (19,7 s) | La corona | «rey de España» | Protagonista en valor `medio`: ver §2 |
| B4–B5 (23,3–23,8 s) | Fichas | Chinches | Bien en peso (tenso + impacto, un sonido por ficha). Mal en lugar: caen arriba a la derecha, a ≈ 200 px del sillón y sin línea que las ate a él (c 720) **[observado]**. La entrada no anuncia de qué son: DyA D.1, «Identidad», y CH-mov §4, «lo secundario se engancha a un momento» |
| C1 (25,4–28,3 s) | Punta del tronco con la cámara | Contorno punteado del corregidor | Bien: la entrada anuncia el destino. El contorno punteado aparece en c 829 antes del dibujo en c 845 **[observado c 820]**. Es lo mejor del bloque en «anunciar» |

**Easing y peso** **[leído en el código]**: todo pasa por `tramo()` con los pesos del canal, sin curvas sueltas. Bien. Fallas:
- **M-1. Salidas más largas que entradas.** El puente se apaga en 20 c `natural` (`puenteSale`), y los funcionarios entraron
  en 12 c. CH-mov §6: «las salidas son más cortas y simples que las entradas»; DyA D.3: «las salidas usan un escalón menos
  que la entrada». Debe ir en ≤ 10 c.
- **M-2. Bolsa en c 166.** Se desinfla en `natural` 10 c con `by` 0,62, mientras la flecha `pesado` ya salió de ella en c 135.
  El orden causal está invertido: la plata sale (c 135) *antes* de que la bolsa se vacíe (c 166). Si la flecha es la plata
  que sale, la bolsa empieza a vaciarse cuando la flecha arranca. Fidelidad (DyA D.6): «el orden de aparición no es
  causalidad», pero aquí el orden sugiere lo contrario de lo que pasa **[inferido]**.

**¿La entrada anuncia el destino?**
- Sí: el anillo de Lima (zoom), la etiqueta en blanco antes de «250» (c 126) y el contorno punteado del corregidor.
- No: las fichas (sin vínculo con el sillón) y los funcionarios (aparecen de la nada sobre las huertas, sin camino que los
  traiga).

**¿Un solo foco?** Se rompe en A7 (flecha, cifra y bolsa) y en M2, donde «Lima» se escribe con la cámara todavía frenando:
c 517 contra el fin de M2 en c 544 **[medido en `b1b2.md`]**. Lo demás cumple.

**Salidas** **[observado]**: «Lima» y «rey de España» salen juntas en «cargo» (bien, CH-mov §6: todo sale a la vez). «un
comerciante» sale en c 318 sin que nada lo reemplace, y desde entonces el comerciante queda sin nombre, quizá a propósito.
Las fichas salen por arriba con M3: bien.

**Lista de problemas de animación con su cuadro**:
1. c 90–135: el medallón crece *sobre* la cartela. En c 90 corta «1696» y en c 130 la etiqueta en blanco se monta sobre el
   marco de la cartela, con el tope de la regla visible detrás del respaldo **[observado]**.
2. c 135–175: tres focos a la vez (ver A7).
3. c 166: la bolsa se vacía 1 s *después* de que la plata salió.
4. c 415–455: escalonado parejo (4 c y 3 c fijos).
5. c 482–502: el puente sale en 20 c, más largo que su entrada.
6. c 517–544: «Lima» se escribe con la cámara en movimiento.
7. c 590–600: la corona, protagonista, en valor medio (≈ 1,4:1 contra el cielo).
8. c 698–714: las fichas caen lejos del sillón y sin vínculo.
9. c 845–899: el tronco termina en la cabeza del corregidor (lectura de marioneta), y el encuadre corta al comerciante por la
   cabeza en el borde superior (c 860) **[observado]**. En un traslado de cámara, cortar una figura por el cuello es una
   tangente con el borde del cuadro.

---

## 4. Estructura visual (estructura-visual-motion)

**Contraste y afinidad.**
- **Tono**: hay contraste fuerte entre figura (34–89) y fondo (199–234). Bien. Dentro del fondo, afinidad total (199–215):
  no hay profundidad **[medido]**.
- **Forma**: afinidad total entre las figuras humanas (§2), justo donde hace falta contraste **[observado]**.
- **Color**: sepia con el rojo reservado para el golpe. Bien, no tocar.

**Espacio.** Plano y frontal: todo en una banda horizontal, sin diagonales en profundidad ni objetos que den escala de lejos a
cerca **[observado]**. EVM, brutal fact: «Más capas técnicas no implican más planos perceptivos». Lima tiene ocho capas y un
solo plano perceptivo.

**Línea.** Dominan las horizontales: río, borde de la plaza, filas del damero y muralla. La idea de 0–30 s es **vertical**
(arriba, el rey y el cargo; abajo, los funcionarios y el corregidor). Las únicas verticales que la cuentan son el camino, el
tronco y las flechas **[observado]**. La línea del fondo contradice la estructura de la historia. De ahí sale la propuesta de
los ramales del camino real (§1): líneas que bajan y se abren.

**Forma.** El triángulo del cerro detrás del sillón eleva el sillón: bien. Los trapecios repetidos de las figuras, mal (§2).

**Ritmo de cámara** **[medido en `b1b2.md`]**: quieta el 77,2 % de 0–899. M1 591, M2 908 y M3 994 px/s en esquinas, bajo el
tope de 1000. El ritmo es correcto. Lo que falla es la jerarquía: los viajes de cámara son lo más intenso del bloque (tabla
siguiente).

**Curva de intensidad, 0–30 s.**
- «Actividad» **[medido]**: diferencia media entre cuadros en grises a 135×240 (media del tramo / pico).
- «Tinta» **[medido]**: % del cuadro con gris < 120.
- «Intensidad hoy» y «debería» **[inferido]**: 1–10, del auditor.

| Tramo | Qué pasa | Actividad (media / pico) | Tinta | Intensidad hoy | Debería |
|---|---|---|---|---|---|
| 0–2 s | Mapa, zoom, disco 1696 | 2,21 / 4,9 | 1,8 % | 4 | 5 (gancho) |
| 2–4 s | Medallón, comerciante | 1,13 / 2,6 | 0,6 % | 4 | 5 |
| 4–6 s | **250 000 pesos**, bolsa | 1,18 / 3,1 | 5,9 % | 4 | **8 (primer pico: el dato)** |
| 6–8 s | «virrey», asiento en luz, M1 | 1,93 / 7,6 | 3,9 % | 5 (por la cámara) | 6 |
| 8–10 s | «inversión» | 0,67 / 4,1 | 3,3 % | 3 | 4 (respiro) |
| 10–12 s | Bolsa punteada que baja | 0,07 / 0,3 | 3,5 % | 3 | 5 |
| 12–14 s | Bolsa crece, funcionarios | 0,05 / 0,4 | 3,4 % | 3 | 6 |
| 14–16 s | Flechas que suben, pausa | 0,11 / 0,5 | 6,4 % | 4 | **7 (cadena completa, quieta)** |
| 16–18 s | M2 sube a Lima, «Lima» | **3,97 / 7,9** | 3,4 % | **7** | 4 (transición) |
| 18–20 s | Corona, «rey de España» | 0,03 / 0,5 | 2,5 % | 2 | 5 |
| 20–22 s | «Era un cargo…» (quieto) | 0,01 / 0,2 | 2,8 % | 2 | 4 |
| 22–24 s | Fichas 1 y 2 | 0,24 / 1,8 | 2,8 % | 4 | **7 (segundo pico)** |
| 24–26 s | Leer las fichas | 0,41 / 2,8 | 2,9 % | 3 | 4 |
| 26–28 s | M3 baja con el tronco | **6,95 / 9,9** | 2,9 % | **8** | 5 |
| 28–30 s | Corregidor | 0,55 / 2,9 | 7,0 % | 5 | 6 |

**¿Sube como debe?** No. Los dos picos del bloque son los viajes de cámara, M2 (16–18 s) y M3 (26–28 s) **[medido]**. Los
beats de contenido (el precio a los 4,5 s, la cadena completa a los 14,5 s y las fichas a los 23,3 s) quedan por debajo. El
plan pedía lo contrario: «ninguna transición con más actividad que el golpe» (plan §4). EVM: «Movimiento constante no equivale
a progresión», y «una ampliación uniforme no equivale a un avance». La métrica de actividad premia el área que cambia, así que
un viaje de cámara siempre gana. Hay que leerla con la columna de tinta y con los cuadros. Aun así, el precio (5,9 % de tinta
a los 4–6 s) no tiene ninguna señal que lo distinga de los demás beats **[inferido]**.

**Qué se reserva para el golpe** **[observado]**: el rojo (no aparece en 0–30 s, bien), el silencio y el sillón vacío al
final. No hay que gastar en 0–30 s ni rojo, ni temblor, ni zoom rápido. El precio sube de intensidad con **escala y valor**:
se cierra el encuadre, la cifra va en `tinta` plena y lo demás se atenúa un paso. No con efectos.

---

## 5. Lista priorizada de cambios para el constructor

Orden de EVM: función narrativa → lectura general → masas y siluetas → espacio → trayectorias → tiempo → acabado.

### DIBUJO (silla de dibujo SVG, con `arte-generativo-svg`)

| # | Pieza | Cambio | Porqué (skill) |
|---|---|---|---|
| D1 | `canete` y `corregidor` (`piezas.ts`) | **Dos siluetas distintas.** Que se reconozcan en la prueba de silueta negra a 1/8 del tamaño. Comerciante: de tres cuartos hacia el sillón, inclinado, con brazos (suelta la bolsa en A7, abre la mano en A10). Corregidor: más ancho, de frente, con la vara integrada en la silueta. Relleno distinto en gris: p. ej., el comerciante en `sombra` (89) y el corregidor en `tinta` (36), o al revés. Hoy los dos dan 89 | EVM: «la calidad de cada objeto no garantiza la calidad de sus relaciones»; prueba de silueta. CH-mov §2: si dos quieren ser lo mismo, es un problema de composición |
| D2 | Funcionarios (`funcColoca`) | Corregidores chicos **con vara**, para hacer la rima de identidad con C2. O una silueta propia, pero no la del corregidor sin vara | DyA D.1, oficio «Identidad» |
| D3 | `bolsa` | Relleno en lavado 2 o 3 (192 o 179, no 232). Boca atada y un canto de moneda visible. Desinflado más marcado | DyA B: lo que hay que ver se separa del fondo por valor, no solo por contorno. Medido: 232 sobre 234 |
| D4 | `sillon` | Que se lea como sitial de poder: respaldo alto con remate o dosel, cojín, patas torneadas [VERIFICAR iconografía]. Sin panel oscuro que parezca espejo | EVM: «una estructura de masas débil no se corrige con texturas»: la forma tiene que decir «trono» |
| D5 | `corona` y `RAMA_CORONA` | En B2, `tinta` plena; se apaga a `medio` en B3. La rama como línea de mando que baja y toca, no como hilo de lámpara | DyA B: «primero baja la competencia; solo después sube el énfasis» |
| D6 | `Lima.tsx`: huertas | **Quitar las huertas.** En su lugar, el **camino real en tres ramales** desde la puerta hacia tres pueblos lejanos (iglesia y plaza en lavado 2, sin rótulo). En A12 hay un funcionario en cada pueblo; en C1 el tronco baja por un ramal hasta el pueblo del corregidor. Los surcos de chacra quedan reservados para C12 | DyA ley 2 (oficio). EVM: «reserva cambios», «la afinidad hace que una diferencia importe» |
| D7 | `Lima.tsx`: río | Quitar la franja clara (234) que cruza tras las figuras, o subirla detrás del cerro en lavado 1 | Medido: tangente con los brazos del sillón en y ≈ 300, mismo valor que el respaldo |
| D8 | `Lima.tsx`: escala de valor | De lejos a cerca: cielo y cerro más claros (lavado 1 hacia el papel), damero medio, muralla y camino más oscuros (lavado 3 y `medio` en la puerta). La bruma al pie de cada capa. Nunca más oscuro que 159, para no competir con la tinta de las figuras | CH-crit, muestra 06: «una escala de valor y color de lejos a cerca, en 5–7 capas». Medido: hoy todo cae en 199–215 |
| D9 | `Lima.tsx`: palacio y damero | Fachada del palacio legible tras el sillón [VERIFICAR]. Damero reducido a dos filas que se apagan | DyA ley 2. EVM: «más trabajo visible no equivale a una mejor decisión» |
| D10 | `MapaVirreinato.tsx` | Quitar el punto suelto del mar. Anillo de Lima algo mayor | DyA ley 2 |

### MONTAJE (constructor)

| # | Cuadro | Cambio | Porqué (skill) |
|---|---|---|---|
| M-1 | c 482–502 (`puenteSale`) | La salida del puente pasa de 20 c a ≤ 10 c, toda a la vez | CH-mov §6. DyA D.3: «las salidas usan un escalón menos que la entrada» |
| M-2 | c 135–175 (A7) | Un solo foco. La bolsa se vacía **cuando arranca la flecha** (c 135), no en «pesos» (c 166), y la cifra se escribe en la etiqueta, donde termina la flecha. El sonido de la bolsa se mueve con ella, o el «saco» se queda en «pesos» como golpe de la cifra; eso lo decide SONIDO | CH-mov §4: «lo secundario se engancha a un momento del protagonista». DyA D.6: fidelidad del orden |
| M-3 | c 72–168 (medallón) | La cartela y la regla salen (4 c) **antes** de que el borde del medallón las alcance (≈ c 85). La etiqueta en blanco entra cuando la cartela ya no está | DyA B: «un cambio de estado no desplaza lo demás»; no se montan capas con texto |
| M-4 | c 415–458 (A12) | Retrasos que se acortan en lugar de 4/4 y 3/3: p. ej., funcionarios 0, 5, 8 y flechas 0, 4, 6. El del centro primero, si el centro es el ramal principal | CH-mov §3: «escalonado parejo, prohibido» |
| M-5 | c 698–760 (fichas) | Las fichas se acercan al sillón, a la izquierda del cielo, bajo la corona, o una línea fina las une al remate. Si el espacio no da, la ficha 1 cae junto a la etiqueta del precio (es su caso: «Comprado») y la ficha 2 junto a la corona («Premio del rey») | DyA D.1: «Identidad». Alineación: cada rótulo anclado a su objeto |
| M-6 | c 517–544 | «Lima» se escribe cuando M2 ya está quieta (c ≥ 544), o M2 se acorta con un E1b menos bajo (alternativa de `b1b2.md`) | Plan, regla 2: cámara quieta mientras algo entra. EVM: un foco por vez |
| M-7 | 4–6 s (E1) | El precio como **primer pico**: E1 algo más cerrado (figuras ≈ 25–30 % del alto, hoy 21 %), la cifra en `tinta` plena y el fondo un paso más claro mientras se escribe | EVM: progresión de intensidad. El dato es el gancho (CH-crit: gancho de frente y con hechos) |
| M-8 | 16–18 s y 25–28 s (M2, M3) | Que no sean los picos: fondo atenuado un paso durante el viaje y sin rótulos nuevos en él. M3 puede alargarse unos cuadros si el plan lo permite. Se comprueba con la misma métrica de actividad: el pico de 0–30 s debe caer en 4–6 s o en 22–24 s | Plan §4: «ninguna transición con más actividad que el golpe». EVM: «movimiento constante no equivale a progresión» |
| M-9 | c 845–899 | El tronco termina en la vara o en la mano del corregidor, no en su cabeza. El encuadre E3 no corta al comerciante por el cuello: que salga entero por arriba o que se atenúe antes | EVM, revisión por masas y siluetas. Tangentes con el borde del cuadro |
| M-10 | B (16–25 s) | La viñeta de valor que funde el tercio inferior al papel (ver D6 c). El camino se apaga con ella | DyA B: «para destacar algo, primero baja la competencia» |

**Dependencias:**
- D6 va antes que M-4 y M-9 (los ramales deciden dónde están los funcionarios y el corregidor).
- D1 y D2 van antes que cualquier ajuste de tiempos de figura.
- M-8 se mide después de D8 y M-10, que cambian la actividad del fondo.

**Orden de versiones (EVM: una variable por versión):**
- A: fondo (D6, D7, D8, M-10);
- B: figuras (D1–D5);
- C: montaje del bloque 1 (M-1 a M-4, M-7);
- D: montaje del bloque 2 (M-5, M-6, M-8, M-9).

Después de cada versión, hoja de 0,5 s en color y en grises, y la tabla de actividad.

## Lo que funciona (no romper)

- El contorno punteado del corregidor antes de dibujarlo (c 829): la entrada anuncia el destino.
- La bolsa punteada que baja del asiento al comerciante y crece (c 318–390): un foco y un gesto **[observado]**.
- Nada aparece antes de su palabra (`b1b2.md`, medido) y la cámara queda bajo los 1000 px/s.
- El comerciante nunca toca el sillón: es la reserva para el remate.
- Sin rojo en 0–30 s: queda para el golpe.
- Los pesos del canal en todo (`tramo()`), sin curvas sueltas.

## No verificado

- Prueba con otra persona, sin sonido: «¿qué pasó?, ¿quién compra y quién cobra?» (EVM A.5).
- Lectura en un teléfono físico.
- Las referencias de vestuario, sitial y palacio de 1696: van [VERIFICAR] hasta que haya fuente.
