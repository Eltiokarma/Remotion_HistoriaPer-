# sh03 · animatic V3 · bloque 1, segunda versión (b) · diseño · silla DISEÑO + CONSTRUCTOR

2026-12-11. Responde al pedido de Karma, copiado palabra por palabra: «Tienes que iniciar con un mapa del virreinato del Perú,
de esa época, y hacer zoom hacia la ciudad. Después sí hacer una transición. Tienes que hacer una imagen landscape vectorial de
fondo, pero apoyarte en el skill SVG; el skill de color también debe indicarte, y el skill de texto también.» También corrige
los seis puntos flojos del bloque 1 (`bloque1.md` §6 y la revisión del orquestador). Se trabaja sobre la composición
`animatic-sh03-v3` (cuadros 0–449). Este archivo se escribió **antes** del código; las mediciones están en §8, al final.

Skills invocados con la herramienta Skill, uno por uno: `arte-generativo-svg`, `arte-vectorial`, `teoria-del-color`,
`skill-tipografico:skill-tipografico`, `alineacion-visual`, `estructura-visual-motion`, `diseno-y-animacion` y
`multimedia-learning`. `canal-historia` y `remotion-best-practices` **no están registrados para la herramienta Skill** en esta
sesión (respondió «Unknown skill»): viven en `historia/.claude/skills/` y los leí del archivo (`canal-historia/SKILL.md`,
`movimiento.md`; `remotion-best-practices/SKILL.md`, `remotion-maps/SKILL.md`, `remotion-markup/local-fonts.md`).

## 1. La afirmación y el cambio

Afirmación (≤ 25 palabras, `arte-generativo-svg`): *en 1696 el Perú era un virreinato enorme, gobernado desde un solo punto,
Lima; ese punto es el sillón que se compraba.*

- **Qué cambia** (`estructura-visual-motion`, cinco decisiones): de un territorio (el virreinato, todo el continente español
  del sur) a un punto (Lima) y de ese punto a un objeto (el sillón del virrey). Después, del sillón hacia abajo: Lima se queda
  arriba y el cargo baja a la provincia.
- **Qué permanece:** papel fijo en pantalla, la tinta de la hoja S, el eje vertical (arriba el cargo, abajo el tributo).
- **Qué progresa:** la escala del lugar (continente → costa → ciudad → plaza → provincia); el valor del fondo baja de
  protagonista (el mapa, a pleno contraste) a decorado (Lima, contraste suave).
- **Qué se reserva:** el rojo (sigue sin aparecer hasta el golpe, c 1135). En el mapa, Lima va en **tinta**, no en rojo: la
  hoja S ponía el rojo en el lugar principal, pero el plan de este short reserva el rojo para la diferencia (§1 del plan).
- **La transición con motivo:** el anillo del marcador de Lima se abre como un **medallón de ciudad** (las vistas de ciudad en
  medallón son una convención de los mapas del siglo XVII) y dentro está Lima. El punto del mapa *es* la ciudad.

## 2. Beats nuevos de 0 a 7 s (anclados a `v1/voz/palabras.json`)

| # | Cuadros (s) | Se oye | Qué pasa · peso | Rótulo nuevo |
|---|---|---|---|---|
| M0 | 0–5 (0–0,17) | «Perú,» 0,12 | Cuadro 0: el mapa del virreinato entero, con la cartela «Virreinato del Perú» arriba y el marcador de Lima. Quieto | «Virreinato del Perú» (ya en el cuadro 0) |
| M1 | 6–74 (0,20–2,47) | «1696.» 0,96–2,54 | La cámara se acerca a Lima: ×2,1 alrededor del punto de Lima, `solemne`, 68 c | — |
| M1a | 23–54 | «1696» 0,96 | En la cartela, el disco **cae** sobre la regla (`tenso`, toca en c 29 con el tic) y la línea se traza; «1696» se escribe (c 38) | «1696» |
| M1b | 40–52 (1,33–1,73) | (sigue «1696») | «Lima» se escribe junto al punto: el destino se anuncia antes de llegar (`historia/CLAUDE.md` §4) | «Lima» |
| T | 74–100 (2,47–3,33) | (pausa) | **El anillo de Lima se abre en medallón** y crece hasta cubrir el cuadro, con su centro viajando del punto de Lima al palacio (`solemne`, 26 c). Dentro, Lima a fines del XVII, con el sillón delante del palacio | — |
| 3 | 100–130 | «comerciante» 3,32 | Cañete se dibuja; la bolsa cae y se asienta | «un comerciante» (3,86) |
| 4 | 134–161 | «250 000» 4,48 | La flecha de plata sube de la bolsa a la etiqueta; la etiqueta se mece | — |
| 5 | 186–196 | «virrey» 6,20 | El panel del respaldo sube de sombra a luz | «virrey» |
| 6 | 199–251 (6,63–8,37) | «Debajo,» 7,22 | El tronco baja **atravesando Lima** (la plaza, las manzanas y la puerta de la muralla) y la cámara va con su punta (`solemne`, 52 c). Lima se queda arriba | — |

De 8,37 s en adelante, los beats 7–13 siguen el plan con los cambios de §6.

## 3. Paleta (medida con las funciones de `teoria-del-color`, luminancia relativa en luz lineal)

El fondo tiene que leerse como **decorado**: valores cercanos al papel y contraste suave. Las figuras se quedan con los extremos
(tinta 36 y luz 234). Los tonos nuevos **no son colores nuevos**: son mezclas del papel con el medio de la hoja S (misma
familia de matiz), para no salir de la paleta del video (`historia/CLAUDE.md` §5).

| Nombre | Hex | Gris | Contraste con el papel | OKLCH L | Uso |
|---|---|---|---|---|---|
| papel | #E0D7C7 | 216 | 1,00 | 0,882 | fondo y cielo |
| luz | #F1E9DA | 234 | 1,18 | 0,936 | río, plaza, tierra del mapa (más claro que el papel: brilla) |
| lavado 1 (papel→medio 0,22) | #D6CAB7 | 203 | 1,13 | 0,844 | cerros lejanos |
| lavado 2 (papel→medio 0,42) | #CEBEA9 | 192 | 1,27 | 0,809 | techos y fachadas |
| lavado 3 (papel→medio 0,65) | #C3B099 | 179 | 1,47 | 0,767 | líneas del fondo, achurado del mar lejano |
| medio | #B49B80 | 159 | 1,85 | 0,705 | líneas del primer término del fondo (la muralla); mar del mapa |
| sombra | #6B5646 | 90 | 4,83 | 0,470 | figuras; contorno de la provincia |
| tinta | #2A231C | 36 | 10,85 | 0,262 | siluetas, rótulos, costa del mapa |

- **Rango del fondo de Lima: 159–234** (75 niveles, contraste ≤ 1,85 con el papel). **Rango de las figuras: 36–234.** La línea
  más oscura del fondo (159) queda 123 niveles por encima del contorno de las figuras (36): en grises, las figuras mandan.
  `arte-generativo-svg`: «en grises, lo más oscuro/claro debe estar en el foco».
- **Perspectiva atmosférica** (`arte-generativo-svg`, «aclarar y desaturar con la distancia»): lo lejano (cerro, mar del
  horizonte) en lavado 1 y lavado 3; lo cercano (muralla) en lavado 2 con líneas en medio. En la vista de pájaro desde el sur,
  lejos = arriba.
- **Medir el color entregado, no el declarado** (`teoria-del-color` §6): el grano de papel multiplica encima. Las cifras de
  arriba son del hex; las del render están en §8.
- **Contorno de la provincia (punto 5):** pasa de medio, 3 px y 1,85:1 (57 niveles de gris con el papel) a **sombra, 5 px,
  4,83:1 (126 niveles)**, con una cinta interior de lavado 3 de 28 px, como el borde iluminado a mano de los mapas de época.
  `teoria-del-color`: «el detalle fino lo resuelve sobre todo la luminancia»; un trazo de 3 px a 1080 mide 1 px a 360 de ancho
  y el antialias se come el contraste. Se comprueba en el render con brillo bajado (§8).
- **El mapa** es el protagonista de 0 a 2,5 s y va a pleno contraste: tierra en luz, costa en tinta, mar achurado en medio.

## 4. Tipografía (solo fuentes de `public/compartido/fuentes`)

`skill-tipografico`: «la familia debe traer las voces que le vas a pedir» y «otra familia, solo si aporta una diferencia que
puedas nombrar». Aquí hay dos voces y se pueden nombrar:

| Voz | Familia | Por qué |
|---|---|---|
| **El mapa habla** (lo que estaría grabado en la plancha) | IM Fell English SC (`HA Imprenta`) para la cartela; IM Fell English Italic (`HA Imprenta Italica`) para «Lima» | Los tipos Fell son tipos de imprenta del siglo XVII (la colección del obispo John Fell, Oxford, 1670–1680 [VERIFICAR fecha exacta con la ficha de la fuente]): son de la época del mapa. Versalitas para el título de la cartela (convención de los títulos de mapa); cursiva para el nombre de lugar (convención cartográfica y de la hoja S) |
| **El narrador anota** (nuestra ficha) | Special Elite (`HA Maquina`) | La letra a máquina de la serie (biblia: «rótulo en letra de ficha a máquina»): fechas, personas, cifras. No se mezcla con la del mapa: la fecha «1696» es nuestra anotación sobre el mapa |

**Tamaños: tres cuerpos, nada más** (antes había seis: 38, 40, 42, 44, 52 y la etiqueta). `skill-tipografico`: «pocos
tamaños y bien separados; dos cuerpos casi iguales parecen un error»; nada que deba leerse bajo 14 px.

| Cuerpo (px en 1080) | En un teléfono de 360 de ancho | Qué |
|---|---|---|
| 64 | 21 px | título de la cartela, versalitas con interletrado +0,05 em (mayúsculas breves: +0,04 a +0,08) |
| 52 | 17 px | nombres que se buscan: «Lima», «corregidor», «tributo» (los dos conceptos de la biblia) |
| 44 | 15 px | lo demás: «1696», «un comerciante», «virrey», «gobernaba / una provincia», «4 a 9 pesos al año» y la etiqueta |

Anchos medidos con fontTools sobre los TTF (em): «Virreinato del Perú» 8,665 (a 64 con +0,05 em: 615 px, cabe en 840);
«Lima» 2,068; «1696» 2,331; «un comerciante» 7,849; «virrey» 3,468; «corregidor» 5,75; «gobernaba» 5,184; «una provincia»
7,366; «tributo» 3,956; «4 a 9 pesos al año» 8,868. Ñ, ú y tildes están en el cmap de las dos familias (medido).

- **Halo, no placa**, para los rótulos sobre el fondo de Lima: `paint-order="stroke"` con trazo del color del papel de 1/4 del
  cuerpo (`arte-vectorial`, «rótulo legible sobre cualquier fondo»). El fondo es claro y parejo, así que alcanza.
- **Énfasis:** ninguno dentro de los rótulos. La jerarquía la dan el cuerpo y el valor (sombra para «gobernaba / una
  provincia», que es la definición, no el nombre).
- **Rótulo de Cañete:** «un comerciante» (Karma). El nombre «conde de Cañete» queda guardado para el remate.

## 5. Composición

**Lienzo** 1080 × 1920 (composición a 540 × 960). Área segura x 96–936, y 216–1500 (`estilo.ts`, `REJILLA`).

### El mapa (0–2,5 s) · esquema C, asimetría equilibrada

- **Proyección y datos:** Mercator; costa de Natural Earth 1:10m (`world-atlas` 2.0.2, `land-10m.json`, datos de dominio público,
  paquete con licencia ISC). Escala inicial 1300 px por radián; Lima (−77,04, −12,05) fija en pantalla en (330, 820). Así el
  cuadro 0 va de Panamá (y ≈ 342) a unos −42° (y ≈ 1595) y de −91,6° a −43,9° de longitud: el sur español del continente y el
  borde oeste del Brasil.
- **Sin límites dibujados.** Regla del canal (`MapaTinta.tsx`, `inventario/INVENTARIO.md` §11, hoja S): no hay fuente
  cartográfica para el borde del virreinato de 1696, ni con Brasil ni hacia el Río de la Plata. Lo que el mapa afirma va en la
  cartela, no como área coloreada (INVENTARIO §11: «rótulo de región … como título, no como área coloreada»). Hechos que el
  encuadre respeta sin dibujarlos: en 1696 el virreinato todavía incluía lo que después fue Nueva Granada (creada en 1717,
  suprimida en 1723 y restablecida en 1739) y el Río de la Plata (1776) [VERIFICAR las tres fechas con fuente bibliográfica
  antes de escribirlas en pantalla; no se escriben].
- **Cartela** fija en pantalla, arriba (y 236–482, x 96–936), con doble filete de grabado: el título «Virreinato del Perú» y,
  como su línea de base, **la regla de 1696** (disco, línea y anillo de la serie). Así la regla deja de flotar aparte: es la
  fecha del mapa (`alineacion-visual`: borde de inicio común en x 136 para título, disco y «1696»).
- **Peso:** la masa del continente a la derecha, abajo; la cartela arriba a todo lo ancho; el punto de Lima en el tercio
  izquierdo (330, 820), cerca del punto fuerte (360, 720 en 1080 × 1080 escalado). Contrapeso: el mar achurado a la izquierda.
- **Mar achurado en pantalla, no en el mundo:** las líneas horizontales cada 12 px quedan fijas mientras la costa se acerca.
  Así se graba de verdad (el grabador mantiene el paso del achurado en cualquier escala) y la cámara no mueve 150 rayas a la vez
  (`arte-vectorial`, «el recorrido también dibuja»; menos actividad de cámara, punto 4).
- **Cuadrícula de grados cada 10°** en lavado 3, discontinua: da escala y hace legible el acercamiento.

### El fondo de Lima (3–8 s) · vista de pájaro desde el sur

`arte-generativo-svg`: «la composición afirma». Lima va **debajo y detrás** del sillón, como en los grabados barrocos que ponen
la alegoría sobre la vista de la ciudad. De arriba (lejos, norte) abajo (cerca, sur):

1. Cielo (papel) y, a la izquierda, la raya del horizonte del mar con achurado de lavado 3 (el mar queda al oeste).
2. Cerro San Cristóbal a la derecha del centro y cerros lejanos detrás, en lavado 1.
3. El río Rímac en luz, de lado a lado, entre el cerro y la ciudad.
4. El palacio del virrey detrás del sillón, al norte de la plaza; la plaza en luz delante; una iglesia con dos torres al este
   de la plaza y portales al oeste (formas genéricas, sin nombre).
5. Manzanas en damero en lavado 2, con patios y cinco torres repartidas con semilla.
6. La muralla en arco, con baluartes y una puerta, en el primer término (líneas en medio): **el tronco sale de Lima por esa
   puerta** hacia la provincia.
7. Chacras con surcos, árboles y el camino que sale de la puerta hacia el sur, fuera de la muralla; se desvanecen en el papel
   en y 1190–1320 de mundo (viñeta de grabado). Llenan la mitad de abajo del cuadro en E1 y quedan detrás del corregidor en E3.

Ancho 2340 × alto 1195 de mundo: más ancho que alto, y más ancho que cualquier encuadre (el más abierto ve 818 de ancho).

**Datos de época y su estado** (`historia/CLAUDE.md` §1.1·2). Nada de esto se rotula en pantalla:

| Elemento | Estado |
|---|---|
| Palacio del virrey al norte de la plaza mayor, junto al Rímac | conocido; [VERIFICAR] con fuente (Bromley y Barbagelata, *Evolución urbana de la ciudad de Lima*, 1945, es la candidata; no la tengo) |
| Cerro San Cristóbal al otro lado del Rímac | conocido; [VERIFICAR] misma fuente |
| Muralla de Lima, 1684–1687, en el gobierno del duque de la Palata | el virreinato de Palata (1681–1689) está en Quiroz 2013 (p. 82 del PDF, con su nota 53); las fechas de la muralla [VERIFICAR] |
| Traza en damero | conocido; [VERIFICAR] |
| Torres, baluartes, puerta y portales | **esquema**: formas genéricas, no documentales. Ninguna iglesia se nombra |
| El mar al oeste | geografía |

### Encuadres y cámara

| Encuadre | cx, cy, s | Qué muestra |
|---|---|---|
| E1 · Lima | 438, 571, 1,32 | sillón (pies en y 860 de pantalla) y Cañete arriba; Lima llena de y 860 a 1480 |
| E3 · corregidor | 450, 990, 1,35 | corregidor abajo (sombrero en 900), Lima arriba con la muralla |
| E4 · provincia | 520, 1339, 1,35 | corregidor arriba (sombrero en 428), contorno y fila; la orilla de Lima en el borde superior |

La banda del mundo **desaparece**: el mundo ocupa el cuadro entero y lo que sale, sale por el borde, como una cámara real.
(Corregido en la construcción: primero iba a desvanecerse abajo en 1450–1500; no hizo falta, el fondo de Lima termina solo,
con las chacras que se desvanecen en y 1190–1320 de mundo.)

**Presupuesto de velocidad** (tope 1000 px/s en el punto más rápido del área útil x 0–1080, y 216–1480). Con los pesos del
canal el pico es la pendiente máxima de la curva por la media: `solemne` 2,86, `natural` 2,61, `pesado` 4,03 (calculado sobre
las Bézier de `easings.ts`). Por eso el recorrido de cada movimiento se diseñó desde el tiempo que da la voz:

| Movimiento | Cuadros | Peso | Recorrido | Pico previsto |
|---|---|---|---|---|
| Mapa: ×2,1 alrededor de Lima | 6–74 | `solemne` | ln 2,1 × 999 px ≈ 741 px en la esquina más lejana | ≈ 935 px/s |
| E1 → E3 (con el tronco) | 199–251 | `solemne` | 419 de mundo ≈ 560 px | ≈ 950 px/s |
| E3 → E4 | 291–329 | `natural` | 349 de mundo ≈ 470 px | ≈ 1000 px/s (medido con 37 cuadros: 1012; con 38: 986, §8) |

Para que el descenso quepa, el mundo de abajo se acercó: el corregidor sube de y 860 a 960 de mundo (ahora debajo de la
muralla) y la provincia se comprimió a y 925–1745, con la fila en 1690.

## 6. Los seis puntos flojos y cómo se resuelven

| # | Punto | Solución |
|---|---|---|
| 1 | Mitad de abajo vacía en 0–7 s; figuras chicas desde 10 s | 0–2,5 s: el mapa llena el cuadro. 3–7 s: Lima llena de y 860 a 1480 debajo del sillón. Desde 10 s: E4 pasa de s 0,90 a 1,35 (figuras de la fila de 171 a 244 px de alto) |
| 2 | 7,5–8,2 s casi vacío; el borde de la banda corta a Cañete y al sillón | Sin banda arriba: el sillón y Cañete salen por el borde del cuadro. En ese tramo el tronco atraviesa la plaza, las manzanas y la puerta de la muralla: el cuadro está lleno de Lima |
| 3 | Las 7 flechas del tributo «parecen un arpa» | **Agrupadas**: una sola flecha hueca de plata (la de «tributo») sale de un nudo sobre la fila; en «debía pagar», de cada cabeza sale un hilo fino de sombra (3 px, sin punta) que corre hasta el nudo, el del centro primero. Pesa un 15 % de lo que pesaban seis cintas huecas y se lee como afluentes que se juntan en un solo cobro |
| 4 | Cámara a 1700–1840 px/s | Recorridos diseñados desde el tope (§5): ≤ 1000 px/s previstos; mar del mapa fijo en pantalla |
| 5 | Contorno de la provincia tenue | Sombra 5 px + cinta interior de lavado 3 (§3); 126 niveles de gris con el papel en vez de 57 |
| 6 | «el conde de Cañete» a los 4 s | «un comerciante» |

## 7. Qué tomé de cada skill

- **`arte-generativo-svg`.** «Un tema no es una idea… hay que escribir una afirmación de ≤ 25 palabras con una relación» → §1.
  «La composición afirma» → Lima *debajo* del sillón, y el tronco que sale por la puerta de la muralla. «Perspectiva
  atmosférica: aclarar y desaturar con la distancia» → lavados por profundidad. «En grises, lo más oscuro/claro debe estar en el
  foco» → el fondo no baja de 159.
- **`arte-vectorial`.** «El recorrido también dibuja» y «separar lo fijo, lo sorteado y lo calculado» → el achurado del mar va
  fijo en pantalla; las manzanas y las torres se sortean con semilla (`azar(semillaDe(...))`) y todo lo demás se calcula.
  «`paint-order="stroke"` con trazo del color del fondo, grosor ≈ 1/4 del tamaño de letra» → halo de los rótulos. «Grosor de
  trazo: escala con el viewBox» → todos los grosores se dividen por la escala de la cámara.
- **`teoria-del-color`.** «Mide el par real» y «calcula, no estimes a ojo» → la tabla de §3 sale de `Y()` y `contraste()`.
  «El detalle fino lo resuelve sobre todo la luminancia» → el contorno de la provincia pasa a sombra. «HSL no es perceptual» →
  los lavados se miden en luminancia y OKLCH L, no en la L de HSL.
- **`skill-tipografico`.** «Otra familia, solo si aporta una diferencia que puedas nombrar» → Fell (voz del mapa) y máquina
  (voz de la ficha). «Pocos tamaños y bien separados; dos cuerpos casi iguales parecen un error» → de seis cuerpos a tres.
  «Interletrado en mayúsculas breves +0,04 a +0,08 em» → +0,05 en la cartela.
- **`alineacion-visual`.** «Alinear deja dos decisiones abiertas: contra qué y qué parte visible» → título, disco y «1696»
  comparten el borde de inicio x 136; «un comerciante» y «virrey» comparten la línea base. «Un punto de anclaje: un elemento que
  reaparece conserva posición» → el anillo de Lima es el borde del medallón.
- **`estructura-visual-motion`.** «Una ampliación uniforme (zoom) no equivale a un avance espacial de cámara» → el acercamiento
  del mapa termina en una transición que cambia de mundo (mapa → ciudad) en vez de seguir ampliando. Cinco decisiones (qué
  cambia, permanece, progresa, se reserva) → §1.
- **`diseno-y-animacion`.** «El escalón se elige por recorrido en px … la velocidad media queda por debajo de ≈ 1000 px/s» →
  presupuesto de §5 (aquí, pico y no media). «Revelar … cumple un oficio solo si muestra un orden o una relación» → el medallón
  revela *dónde* está el sillón.
- **`multimedia-learning`.** «Cada imagen nueva llega con su palabra» → el mapa con «Perú», el disco con «1696», Cañete con
  «comerciante». «Coherencia: ¿qué contribuye al objetivo y qué compite?» → el fondo de Lima en contraste suave y sin rótulos
  (ni «Mar del Sur», ni nombres de iglesias): da lugar sin pedir lectura.
- **`canal-historia`** (leído del archivo). «Un dato que se está leyendo no se mueve por estilo» y «lo secundario se engancha a
  un momento» → los hilos del tributo salen del golpe de «debía pagar», del centro hacia afuera. «`world-atlas` no tiene lagos:
  no nombrar lo que el mapa no muestra» → el mapa no rotula el Titicaca.
- **`remotion-best-practices`** (leído del archivo). «Load local fonts with `@remotion/fonts`» → las familias de
  `estilo/fuentes.ts`, ya cargadas; y de `remotion-maps`, la técnica de mapa estático (dibujo propio, sin servicio externo), con
  los datos de `world-atlas` ya instalados.

## 8. Construcción, render y medidas (2026-12-11)

Etiquetas: **medido** (número sacado de un script o del render), **observado** (mirado en la hoja o en el cuadro), **inferido**
(razonado, sin medir).

**Archivos.** `src/shorts/animatic/sh03v3/`: `MapaVirreinato.tsx` (nuevo: mapa, cartela, regla de 1696, Lima), `Lima.tsx`
(nuevo: el fondo), `ArbolSh03.tsx` (sin banda ni regla; medallón; contorno, hilos y nudo; rótulos nuevos), `beats.ts`,
`piezas.ts` (corregidor, fila, tronco, contorno comprimidos; `NUDO` e `hilo()`), `Dibujo.tsx` (`Letrero` con `halo`).
`npx tsc --noEmit` y `npm run reglas` en verde (medido: «222 archivos sin violaciones»).

**Render.** `out/shorts/ep1/ep1_sh03_v3_bloque1_b.mp4` (en `out/`, fuera de git): h264 540 × 960, 450 cuadros, 15,00 s, aac
15,02 s, 2,5 MB (medido con ffprobe). Dos renders del bloque: 34 s y 35 s (medido con `date +%s`); más 13 cuadros sueltos de
prueba con `remotion still` (sin cronometrar). Hoja de contactos cada 0,5 s: `bloque1_b_contactos.jpg`.

**Medidas.**

| Qué | Antes (bloque1.md) | Ahora | Cómo |
|---|---|---|---|
| Pico de cámara E1 → E3 | 1838 px/s | **949 px/s** (cuadro 225) | medido: script con `camaraEn` y centro (540, 940), esquinas del área útil x 0/1080, y 216/1480 |
| Pico de cámara E3 → E4 | 1702 px/s | **986 px/s** (cuadro 301) | medido igual. Con 37 cuadros daba 1012: se alargó a 38 (291–329) y se volvió a renderizar |
| Zoom del mapa ×2,1 | (no existía) | **948 px/s** (cuadro 40) | medido: velocidad de las esquinas alrededor de Lima |
| Borde del medallón | (no existía) | 4939 px/s de radio (cuadro 87) | medido. No es cámara: el contenido de adentro y de afuera está quieto; es un barrido. Ver «no convence» |
| Cámara quieta, cuadros 100–449 | — | 74 % | medido |
| Contorno de la provincia contra el papel (punto 5) | medio 3 px: 159 vs 216, 1,86:1 (teórico) | trazo: gris **97 vs 208** en el render, **4,02:1**; con el celular a 25 % de brillo y un reflejo del 2 % del blanco, **3,56:1** (≥ 3:1 de WCAG 1.4.11 para partes gráficas) | medido sobre el último cuadro (perfil horizontal en y 520–600 de 960) y calculado con la luminancia relativa |
| Cinta interior del contorno | — | 176 vs 208 (1,41:1): solo da cuerpo; la lectura la hace el trazo | medido |
| Tramo más largo casi sin cambio (< 0,15 % de píxeles cambian más de 6 niveles por cuadro) | 0,77 s (otra medida, no comparable) | 1,93 s, 13,03–14,97 s | medido. En ese tramo solo se escribe «4 a 9 pesos al año» con la voz (observado): es el reposo del párrafo, no un hueco |
| Actividad por segundo (% de píxeles que cambian) | máx. s 7 | 6,1 · 6,8 · 3,8 · 1,8 · 0,1 · 0,4 · 3,5 · **21,5** · 2,4 · 5,9 · 12,4 · 0,8 · 0,4 · 0,0 · 0,0 | medido. El pico sigue en el s 7 (el descenso por Lima) |

**Cómo quedó cada punto flojo** (observado en la hoja y en los cuadros grandes de 0, 1, 2, 3, 4, 6, 8, 11 y 14 s, a color y
en grises):

1. **Mitad de abajo vacía y figuras chicas.** 0–2,5 s el mapa llena el cuadro; 3–7 s la plaza, el damero, la muralla y las
   chacras llenan de y ≈ 860 a ≈ 1650 (las chacras se alargaron después del primer cuadro de prueba, que dejaba vacío de 1430
   para abajo); desde 11 s la fila mide ≈ 270 px de alto en pantalla (calculado: 217 × 0,92 × 1,35; antes 171).
2. **7,5–8,2 s.** Sin banda: Cañete y el sillón salen por el borde de arriba; en ese tramo se ven el tronco cruzando las
   manzanas y la puerta, el contorno anunciado del corregidor y las chacras (observado en 7,5 y 8,0 s).
3. **Arpa.** Siete hilos de 3 px en sombra a un nudo y una sola flecha hueca: se lee como un abanico que se junta (observado
   en 13,0 s).
4. **Cámara.** Los tres picos bajo 1000 px/s (medido, arriba).
5. **Contorno.** 4,02:1 y 3,56:1 con poco brillo (medido, arriba); en grises se ve antes que la cinta (observado).
6. **«el conde de Cañete».** Ahora «un comerciante», 44 px con halo de papel.

**El mapa y Lima: fuentes y lo que falta.** Costas: Natural Earth 1:50 m (dominio público) por el paquete `world-atlas` 2.0.2
(ISC). Sin fronteras. «Mar del Sur» como nombre del Pacífico en la época: conocido; [VERIFICAR] con una carta del XVII. Fondo
de Lima: esquema propio; quedan los [VERIFICAR] de la tabla de §5 (palacio, cerro, muralla 1684–1687, damero). Nada de eso se
rotula en pantalla.

**Lo que no me convence.**

- El medallón crece rápido: 1508 px de radio en 26 cuadros. Se lee como una apertura de iris, no como movimiento, pero su
  borde corre a casi 5000 px/s. Si molesta, alargarlo a 36 cuadros solapa el dibujo de Cañete (3,32 s).
- El damero y las chacras son rectángulos repetidos: Lima se reconoce por el conjunto (río, cerro, plaza, muralla), no por su
  arquitectura. Para el final haría falta una vista de época como referencia.
- La etiqueta «250 000 pesos» se ve desde que abre el medallón (como en la versión anterior, por diseño), antes de que la voz lo diga.
- La flecha del tributo (9,2 s) sale de un nudo que todavía está vacío hasta 12,6 s: el destino se anuncia, pero 3 s sin origen
  visible puede leerse como flecha suelta (inferido; probar con alguien).
- El cambio de la promesa del cuadro 0 (antes el sillón, ahora el mapa) afecta el empalme con el bucle de la serie (inferido).
- Bloque 2: el lugar 9 de la fila (x 923) queda cerca del borde derecho en E4 (inferido de la geometría; no renderizado).
