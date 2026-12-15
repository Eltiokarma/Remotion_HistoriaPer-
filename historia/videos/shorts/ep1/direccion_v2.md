# Shorts del Ep. 1 «La plata y el mercurio»: dirección v2

**Aprobada por Dirección y Diseño y animación el 2026-12-11, con sus condiciones aplicadas** (`mesa/direccion_aprobacion_direccion.md`, `mesa/direccion_aprobacion_animacion.md`; detalle en `mesa/direccion_arbitraje.md` §6).

2026-12-11 · 1080×1920 · 30 fps · de 60 a 120 s por short. Reemplaza a `direccion_v1.md`. Recoge la mesa de skills (`mesa/direccion_r1_*`, `r2_*`) y el arbitraje (`mesa/direccion_arbitraje.md`, donde están los motivos y los ids ARB-n). Se puede construir con este documento solo.

**Orden de autoridad.**
1. `historia/CLAUDE.md`.
2. Este documento.
3. El guion de cada short.

Lo que aquí dice «pendiente de Gerson» se construye con el valor por defecto que se indica y se marca en `escenas.json`.

**Insumos.**
- **Voz:** solo la ya grabada, `public/videos/005-la-plata-y-el-mercurio/voz/s00–s10.mp3`, con las frases y los tiempos de `videos/shorts/banco_tomas.md`. No hay voz nueva, ni audio nuevo, ni imágenes nuevas.
- **Contenido:** `videos/shorts/ep1/mapa_contenido.md`.
- **Rutas:**
  - `V/` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/`
  - `C/` = `public/compartido/imagenes/expediente/`
  - `A/` = `public/compartido/audio/` (`sfx/`, `sfx/higgsfield/`, `ambiente/higgsfield/`)
- **Antes de medir o de renderizar:** `node scripts/recursos.mjs bajar --video 005-la-plata-y-el-mercurio`, porque R2 es la única fuente (CLAUDE §1.1·5). La música `ep1-*` y sus stems están en `musica/suno/` y también se bajan de R2.

## 0. Ángulo

**La foja.** El teléfono es un papel parado y cada short es un folio del mismo legajo. Tres marcas fijas, presentes y quietas desde el cuadro 0:
- el riel del tiempo,
- el número de folio,
- la rúbrica.

Sobre la foja se **dibuja en tinta**, con código, la relación: flechas por tipo, procesos, cuentas, rutas y unidades. Las imágenes de R2 entran como **prueba pegada** (una lámina con su sombra) o como rostro del expediente. El **negro** se reserva para el golpe de muerte o de pérdida: solo en S7 y S9.

**Firmas.**
- **La rúbrica**: el cierre de todos los shorts.
- **La gota de mercurio**: solo donde el mercurio es contenido (S6; en S1 es opcional). Nunca de relleno.

**Fuera:** deslizar y fundir, el Ken Burns sin motivo, los emojis, el confeti, la tarjeta de título y el «suscríbete».

**Balance que hay que sostener.** Cada plano reparte el peso entre imagen de R2, tinta SVG, texto, movimiento y sonido; ninguno manda solo:
- el sonido, más escaso que la imagen;
- un rostro o una silueta con nombre en cada golpe;
- la cámara quieta al menos el 20 % del tiempo.

## 1. Lenguaje visual

| Capa | Qué es | Por qué | Peso del movimiento |
|---|---|---|---|
| **Foja** | Papel #ede4d3 con grano estático ≤ 0,08 (una sola imagen, rasterizada una vez; nunca `feTurbulence` por cuadro), margen a lápiz, folio, riel y rúbrica | Marco estable: lo que se mueve es lo que se dibuja | Quieta |
| **Tinta SVG** | Flechas, procesos, rutas, discos, cruz, rúbrica, gota, vapor | Es la relación: exacta y rotulable | Se traza (`ligero`/`natural`); nada rebota |
| **Grabado** (PNG con alfa) | Cuenco, mineral, piña, figuras v7 | El «qué» material | Cae con el aplastamiento de su material (CLAUDE §4): papel 0,025, metal 0, mercurio 0,12 |
| **Lámina** | Locación pegada (ventana o banda) | Prueba del lugar | Un solo movimiento con motivo (`solemne`/`pesado`) |
| **Rostro v7** | Foto de expediente en el acta | Persona con nombre | Cambia de expresión en el beat de la voz |
| **Negro** #1c1b19 | El golpe de S7 y de S9 | Contraste máximo, escaso | Nada se mueve |

Imagen y tinta van **lado a lado, nunca en el mismo píxel**. La única excepción es SF1: la tinta sobre la lámina atenuada (desaturada al 40 %, sobre papel con α 0,35). No se dibujan en SVG rostros, manos, lugares, humo realista ni cuerpos en marcha: para eso están los PNG y las láminas. Con personas reales se usan los rostros v7 y no se inventan rasgos.

## 2. Catálogo de piezas

Todo se anima por cuadro (`useCurrentFrame`, pesos de `easings.ts`), sin SMIL, CSS ni WAAPI. Sin `Math.random`: se usa `azar()` con semilla. Los ids de filtros y máscaras llevan el prefijo de su pieza. Las constantes (retícula, discos, los tres rojos, el gris del rastro) salen de un solo módulo.

| Pieza | Qué afirma | Cómo se construye y se mueve | Supervisa |
|---|---|---|---|
| **Flecha que se traza** | Una relación con tipo según `src/components/expediente/relaciones.ts`. Como mucho 2 tipos por short | **Lisa / en L:** `pathLength="1"`, `strokeDasharray 1`, `dashoffset 1−k`; se oculta si k < 0,01 y se quita el dasharray en k = 1. **Rayada, dentada, hueca:** máscara con un trazo sólido de 22 px que se anima; el patrón queda fijo debajo. **Punta:** delante, puesta con la tangente en k. **Arco:** sagita del 8–15 % de la cuerda; dos flechas nunca iguales. **Llegada:** al contorno visible, 12 px antes de su rótulo. **Duración:** `medio` (10 cuadros; ≤ 320 px) o `largo` (14). **Rótulo:** entra al tocar. **Primera de cada tipo:** lleva su palabra junto a la punta. **Estados:** punteado = no pasó; tachado = se deshizo o faltó el castigo. **Una flecha punteada nunca se traza con `pathLength`/`dashoffset`** (el punteado es el propio dash): se revela con la máscara de 22 px, como la rayada | arte-generativo-svg + arte-vectorial; alineacion-visual (llegada) |
| **Textura de tinta** | Pluma, no plantilla | Un `feDisplacementMap` (escala 2–3, frecuencia 0,03, semilla fija) sobre el grupo de flechas, con región `userSpaceOnUse` del tamaño del grupo. Rótulos sin filtro. Un efecto a la vez; se apaga durante el trazo si afecta a la máscara | arte-vectorial |
| **Proceso** | Una transformación paso a paso | Nodo = estado (PNG); verbo = rótulo de la flecha, con la palabra de la voz. Movimiento de 14–27 cuadros más una pausa estable de ≥ 9; el paso dura ≥ 27 cuadros y lo que dure su frase. Paso anterior en rastro (§5). Como mucho 3 nodos | diseno-y-animacion; multimedia-learning |
| **Ruta** | Un viaje en el espacio o en la cadena | Barra fija de tinta sobre papel: lo recorrido se enciende y lo que falta queda punteado (#7a705c). Si hay pan, se enciende con su reloj. Marcas que se iluminan al pasar | arte-generativo-svg; estructura-visual-motion |
| **Cifra honesta** | Una cantidad | Entra entera (`corto`), nunca sube desde cero; sin aplastamiento | teoria-del-color; multimedia-learning |
| **Unidades** | Una proporción exacta | Disco de r 14, paso 34. **Apagado:** anillo de 6 px #7a705c. **Encendido:** relleno de tinta que crece desde el anillo en `corto` (6 cuadros), sin rebote. **Fracción:** cuña exacta. **Base:** por grupos de filas, 5 cuadros entre grupos, en silencio. **Selección:** se enciende junta en un cuadro, con un tic | arte-generativo-svg; multimedia-learning; teoria-del-color |
| **Acta** | Una persona y su estado | Rostro v7 de 270 px y marco de su bando (Ulloa añil, investigado almagre), 6 px (4 si sale de foco). Nombre en tinta. Expresión: salida de 4 cuadros y entrada de 6, con 2 de retardo, en el beat. Sello solo si el libro sostiene el estado | estructura-visual-motion; arte-generativo-svg (marco) |
| **Figura PNG** | Gente sin rostro inventado (recua, mitayo, trabajador) | El PNG con su sombra SVG (marrón al 25 %). Se traslada en `pesado` con un vaivén vertical de ≤ 4 px. Solo con la cámara quieta | arte-generativo-svg; diseno-y-animacion |
| **Lámina viva / ventana** | El lugar | Un movimiento: entrar (1,00 → 1,08, `solemne`, 90–200 cuadros) o recorrer de lado (`pesado`, ≤ 1000 px/s de media, medido). Motivo anotado en `escenas.json` | estructura-visual-motion |
| **Paralaje** | La noche de la carta (S8) | 3–4 capas de `V/capas/playa-noche/` en 1 : 0,6 : 0,3, solo en el respiro | estructura-visual-motion |
| **Gota** | El azogue | Se reutiliza `GotaMercurio`. Cae estirándose con la velocidad y se aplasta 0,12 en 2 cuadros, con temblor, desde la base (`sx·sy = 1`). Sobre papel: paradas oscurecidas (brillo #c9cfd3), relleno #5f666c, contorno #2a2f33 de 4 px que se deforma con el cuerpo, sombra marrón al 25 %. Sobre negro: #8f969c. Puente gota → cuenco: misma silueta y escala, cruce de 6 cuadros | arte-generativo-svg; teoria-del-color |
| **Vapor** | El mercurio que se va | 2 volutas: trazos con desenfoque 6–10 y puntos de control movidos con ruido de semilla fija; una sola subida, con salida por opacidad | arte-generativo-svg |
| **Cruz** | Una muerte | Pequeña, de tinta (#e0574b sobre negro), quieta | direccion-historia |
| **Rúbrica** | La firma del folio | Una curva fija para toda la serie, de 5 px con remate redondo, revelada con máscara. 18 cuadros, `ligero`, en los últimos 36 | arte-generativo-svg; diseno-y-animacion |
| **Tachón** | Lo que faltó (el corrector) | Rojo #b3261e sobre papel, #e0574b sobre negro. Se traza en `corto`. Cae en la consecuencia que dice la voz | teoria-del-color |
| **Ficha** (`Ficha`) | Persona, lugar y fecha para quien llega sin contexto | Monoespaciada con su cuadrito rojo, en el cuadro 0, como mucho 60 cuadros | alineacion-visual |
| **Subtítulo** | La voz | Con la plantilla de §5 según el fondo del tramo. Palabra por palabra permitido (CLAUDE §10) | teoria-del-color; alineacion-visual |

**Cada plano pasa por la hoja de jerarquía:** a tamaño normal, en miniatura de 64 px, en grises y sin detalle. Si en grises el trazo pierde, gana el trazo.

## 3. Transiciones

Ninguna va por defecto. Cada corte declara la suya y su motivo en `escenas.json`. **Como mucho 3 tipos por short.**

1. **Coincidencia de forma por la gota**: gota → cuenco, solo en S6 (y en S1, si se usa).
2. **Foto que cobra vida**: la lámina crece hasta llenar la pantalla cuando la voz entra al lugar: `paso` (27 cuadros, `pesado`, escala uniforme y `clip-path`). `largo` solo si el borde recorre ≤ 480 px. El color del subtítulo cambia en el cuadro en que la lámina cubre la franja y 1270–1420.
3. **Viaje por el riel**: el cursor recorre el riel en `paso` (27 cuadros) si recorre ≤ 900 px, o en 36 cuadros si pasa de 900; `pesado`, y enciende las marcas de año. Fundido solo si el recorrido supera los 1000 px/s.
4. **Objeto que cruza y tapa** (paño, carta, fajo): 27 cuadros si recorre ≤ 900 px; 36 si recorre más (el de ancho completo, 1080 px). El corte va oculto bajo el objeto y lleva cola L.
5. **Corte a negro**: solo en el golpe de S7 y de S9.
6. **Cambio de foco** entre dos actas: marco de tinta de 4 px en la que gana el foco; la otra no baja de α 0,75; sin escala.
7. **Corte duro declarado**: en el contacto de una flecha que cambia el lugar (SF2) y en la salida del negro (SF3, bajo la cola del sonido). Cuenta dentro de los 3 tipos; el color del subtítulo cambia en ese mismo cuadro.

Fundidos permitidos, solo dos: `criollo-a-juez 01–06` y `derrumbe-1…4` (de 0,5 a 0,8 s cada cuadro).

## 4. Rejilla 9:16 y zonas

**Rejilla.**
- **Tercios:** x 360 · 720 (el 540 es el centro, no un tercio); y 640 · 1280 (y 960 es el centro). Tolerancia: ±36 px en x, ±64 px en y.
- **Retícula de texto:** marco x 96–900 (804 px), 4 columnas de 183 px con medianil de 24. Bordes: **96 · 303 · 510 · 717**; borde derecho, 900. Escalones del esquema B: 96 / 303 / 510.
- **Centrado:** sobre 540, con un medio ancho de 360 como máximo (x 180–900).

| Zona | Rango | Uso |
|---|---|---|
| Riel | x 96–620, y 190–260 (línea en y 225) | Años, ≥ 34 px. Nada más hasta y 260. Hipótesis: medir en un teléfono |
| Rúbrica | x 660–860, y 190–260 | Misma línea base que el folio |
| Folio | x 884–984, y 190–260 | «f. N», 40 px |
| Ficha | x 96–900, y 280–320 | 36 px, solo en los cuadros 0–60. Mientras está, no hay nada más en y 280–330 |
| Texto y tinta | x 96–900, y 340–1220 | Rótulos, actas, cifras, flechas |
| Imagen | Libre (puede sangrar) | Láminas; su masa, en y 280–1240 |
| Subtítulo | x 180–900, y 1270–1420 | 1–2 líneas, de 64 a 74 px |
| Sin texto | x > 900 en y 700–1500; y > 1500 | Papel o imagen (la tapa la interfaz) |

**Reglas de la rejilla.**
- **Un esquema por plano:** A (simetría sobre 540), B (escalones) o C (masa en un tercio y contrapeso en el otro).
- **Bordes:** dos bordes del mismo tipo entre 7 y 48 px son un error.
- **Saturación:** 2 rótulos nuevos a la vez, 4 piezas con texto encendidas, 6 piezas visibles, 2–3 tamaños de letra, 17 caracteres por segundo; un rótulo dura ≥ 0,3 s por palabra + 1 s.
- **Mínimos** (hipótesis sin teléfono): texto de 32 px con α ≥ 0,75; rótulo de 36 a 56 px; título de 84 a 120; palabra clave de 150 a 220 px, medida para que entre en ≤ 720 px; trazo ≥ 6 px.
- **Medir:** el ancho de cada texto se mide en el render, no se estima. Si no cabe, se parte en dos líneas; nunca se reduce por debajo del mínimo.
- **Rutina:** cuadros → `scripts/rejilla_cuadros.py` → hoja de contactos → `scripts/composicion_comprueba.py`. Los scripts están hechos para 16:9: hay que pasarles esta rejilla.

## 5. Paleta y contraste

Paleta del Ep. 1 (`escenas.json`) más los tonos de tinta y de relación. **Se declara la excepción `paleta`** (pendiente de Gerson) para #2a231c, #e0574b, #5f666c y #7a705c. Valores WCAG medidos por la silla de Color (sRGB codificado).

| Color | Hex | Uso | Sobre papel #ede4d3 | Sobre negro #1c1b19 |
|---|---|---|---|---|
| Papel | #ede4d3 | Foja; texto sobre negro | — | 13,64 |
| Negro | #1c1b19 | Golpe | 13,64 | — |
| Tinta | #2a231c | Texto, trazos, discos | 12,27 (α 0,75: 5,98; α 0,6: 3,87 ✗) | — |
| Denuncia | #231a12 | Rayada | 14,7 | — |
| Almagre | #7B2D18 | Bando investigado (marco, rótulo) | 7,46 (α 0,75: 4,24 ✗ en texto) | 1,83 ✗ |
| Añil | #3E5C9E | Bando denunciante | 5,15 (α 0,75: 3,21 ✗ en texto) | 2,65 ✗ |
| Cargo | #2c4a73 | En L | 7,13 | — |
| Rojo | #b3261e | Culpa y corrector | 5,18 | 2,63 ✗ → #e0574b (4,62) |
| Despojo | #5a1f38 | Dentada | ≥ 4,5 (`relaciones.ts`) | — |
| Ocre oscuro | #7d5a12 (letra #6a4c0f) | Flujo hueco | 4,98 (con grano: 4,48 → solo trazo ≥ 6 px o texto ≥ 56 px) | — |
| Ocre claro | #c2a878 | Solo sobre negro | 1,82 ✗ | 7,51 |
| Verde | #5e6b4e | Fuera de las flechas; solo trazo grande | 4,51 (con grano: 4,06) | — |
| Mercurio claro | #8f969c | La gota sobre negro | 2,37 ✗ | 5,75 |
| Mercurio oscuro | #5f666c | Gota sobre papel, rastro | 4,62 (con grano: 4,16 → trazo ≥ 6 px) | — |
| Contorno de la gota | #2a2f33 | 4 px | 10,7 | — |
| Anillo apagado | #7a705c | Base de las unidades, lo punteado | 3,87 (gráfico ≥ 3:1) | — |

**Reglas.**
- **Rojo:** solo para la culpa (el dinero) y el corrector (tachón, subrayado); apagado, para una pérdida. Nunca para el fuego ni para un dato neutro. En SF4 todo es tinta.
- **Grano:** se mide en el cuadro real. Pasa si rojo, añil y almagre dan ≥ 4,5 sobre el píxel más oscuro del grano (#E2D9C8: 4,67 / 4,64 / 6,72).
- **Lámina atenuada** (luminancia ≈ 0,62): tinta 9,8; ocre oscuro 3,98 y mercurio 3,69, que quedan solo como gráfico. Los rótulos van en tinta o almagre, sobre una placa de papel y con halo (`paint-order="stroke"`, trazo del color del fondo a ≈ ¼ del cuerpo de letra, `round`). Sobre una lámina sin atenuar, siempre placa.
- **Acta:** el texto va en tinta. El añil y el almagre quedan en el marco y en el rótulo de bando.
- **Subtítulos según el fondo del tramo.**
  - Sobre la foja: tinta #2a231c, sin sombra; la palabra clave en almagre y subrayada.
  - Sobre negro o lámina: papel y ocre claro.
  - El cambio cae en el cuadro del corte, sin interpolar.
- **Daltonismo:** la forma y el rótulo llevan el tipo; el color solo, nunca. Rojo/almagre (0,057 en protan): 24 px de papel entre ellos, sin tocarse. Rojo/ocre oscuro (0,017 en deutan): nunca juntos. Despojo/tinta (0,055 en protan): la dentada y su rótulo son obligatorios. Ocre oscuro con verde y verde con mercurio: no van en el mismo plano sin rótulo.
- **Tope:** tres matices más tinta por plano.

## 6. Tiempos y pesos (30 fps)

Todo se cuenta desde el beat de la voz (`beats.golpe + 2`). Las salidas van un escalón por debajo. Lo que cae usa `tenso`.

| Token | Cuadros | Peso | Uso |
|---|---|---|---|
| micro | 4 | ligero | Trazo corto, color, salida de una expresión |
| corto | 6 | ligero | Rótulo, cifra entera, entrada de una expresión, tachón, atenuar una lámina |
| medio | 10 | natural | Flecha ≤ 320 px, nodo que cae, caída ≤ 320 px |
| largo | 14 | pesado | Pieza o borde ≤ 480 px, nodo final, gota de SF1 (`tenso`) |
| paso | 27 | pesado | Paso de explicación, lámina que cobra vida, riel u objeto que tapa ≤ 900 px (36 cuadros si pasa de 900) |
| fuera de escala | 90–200 | solemne / pesado | Cámara, lámina viva, pan (SF2: 180) |

| Momento | Valor |
|---|---|
| Primera palabra de la voz | ≤ cuadro 9 (se recorta la toma al primer ataque) |
| Ficha | cuadros 0–60 |
| Cambio de expresión | 4 de salida + 6 de entrada, con 2 de retardo |
| Pausa de predicción (S6, tras `s05·f3`) | 24 cuadros quietos |
| Quietud antes del golpe | 15–30 cuadros, con lo anterior ya asentado |
| Silencio de S7 | 71 cuadros (2,35 s) |
| Cierre | Rúbrica de 18 + folio siguiente de 8, en los últimos 36 |
| Sfx | 0–3 cuadros **después** del cuadro de llegada, nunca antes; se compensa el pre-roll de cada archivo |
| Tics del riel | ≥ 5 cuadros entre sí, como mucho 4 por viaje |
| Cortes J / L | 12 / 15 cuadros |
| Fundido de audio | ≥ 6 cuadros |
| Contigüidad imagen-palabra | ±15 cuadros (±0,5 s) |

**Variar los pesos:** si casi todo sale `natural`, suena a plantilla.

## 7. Sonido

El cambio de cada short: de «parece un trámite» a «era un sistema». Mandan la voz y el silencio. El sonido sostiene, no informa: cada short se entiende sin sonido.

**Voz** a −16 LUFS, solo del banco (`ep1·sNN·fK`). Se corta en pausas naturales, sin cortar respiraciones. Si una pausa tiene que alargarse (la predicción, el silencio, la quietud antes de un golpe), se inserta aire con tono y cama, nunca recortando la voz. Si falta contexto, se pone un rótulo corto, nunca una frase que imite la voz. Hay empalmes sin medir (`s00→s01`, `s04→s05`, `s04` con `s08`): se miden antes del guion.

**Música** de `musica/BIBLIOTECA.md`, continua desde el cuadro 0 hasta el final (CLAUDE §6), sin introducción, al nivel de cama:
- **Nivel:** de **20 a 24 dB bajo la voz**, con el stem sin melodía. Sube despacio solo en las pausas largas. En una lámina, al fondo del rango (24 dB). *Pendiente de Gerson:* la cama fija a 12 dB (SONIDO-1), que solo se adopta como excepción `ducking`, tras una prueba en altavoz.
- **Una familia por short y una ventana distinta en cada uno**, con tres estados (cama, retirada, pico) y un solo pico. La entrada de arpa de `ep1-tension_v2` (6–21 s) va en un solo short.
- **El corte sale de la voz.** Se desplaza el arranque de la música para que un pulso caiga en el corte mayor, y solo en ese. Se usan los `beats` de `musica/rejillas.json`, no un BPM calculado:

  | Pista | BPM |
  |---|---|
  | `ep1-tension_v2` | 63 |
  | `ep1-recorrido_v1` | 74,9 |
  | `ep1-golpe_v1` | 60,8 |
  | `ep1-respiro_v1` | 68 |
  | `ep1-rebelion_v1` | 56,8 |
  | `ep1-cierre_v1` | 58,1 |
  | `prologo-s05-aprender-a-medir` | 72,8 |
- **Cruce de familias:** tensión y recorrido se parecen demasiado (0,99) para cruzarse bajo la voz; el cruce se hace solo en el silencio o en el negro. `serie-mascotas_v1` va solo si aparece el gato.

**Tono de sala** (`A/ambiente/higgsfield/13-tono-sala-mesa.mp3`) a −42 LUFS: es el suelo continuo de la foja. En una lámina lo reemplaza el ambiente (cruce de 12 cuadros). En el silencio de S7 sube +6 dB en 0,5 s. Pendiente (d) de Gerson; este es el valor por defecto.

**Silencio** (CLAUDE §6): en cada short, de 1,5 a 3 s sin música, justo antes o después del dato más fuerte, nunca antes de los 15 s; el tono sigue debajo.
- **S7:** el de «…y perdió», 2,35 s sobre negro.
- **Los demás shorts:** sobre papel, en quietud.

*Pendiente de Gerson:* dejar el silencio completo solo en S7 y usar en los demás una suspensión de ≤ 0,8 s (SONIDO-5, la excepción `sin-silencio`).

**Capas:** como mucho 3 bajo la voz. En la foja: voz, música y tono. En una lámina: voz, música y ambiente.

**Ambientes** a −30 LUFS, −8 dB con voz. Cada uno entra con su lámina (J) y sale con ella (L):

| Lámina | Ambiente |
|---|---|
| Mina | `06-interior-mina` |
| Horno | `07-horno-desazogar` |
| Ingenio | `09-ingenio-amalgamacion` |
| Consejo | `10-sala-consejo-indias` |
| Juicio | `14-murmullo-juicio` |
| Noche / carta | `05-playa-noche` |
| Recorrido / puna | `01-viento-puna` |
| Refinación de noche | `08-fuego-clandestino` |

**Efectos.** Uno fuerte por párrafo y como mucho 5 por short (hipótesis que se mide). Van en un hueco de la voz o en el contacto, nunca al lanzar la acción: se sincroniza la consecuencia. Nombres reales:

| Momento | Archivo (en `A/sfx/higgsfield/` salvo indicación) |
|---|---|
| Contacto de una flecha de dinero | `17-monedas-madera-a` (o `-bolsa-b`) |
| Contacto de una denuncia | `36-pluma-a` |
| Contacto de un cargo | `35-clic-madera-a` |
| Contacto de un despojo | `A/sfx/traba.mp3` |
| Contacto de un flujo | Ninguno |
| Gota (solo la gota, en el contacto) | `23-mercurio` |
| Vapor (un siseo ≤ 0,6 s a −36, en «calienta», fuera de las sibilantes) | `24-vapor-siseo` |
| Barra quintada | `26-punzon-barra-a` |
| Tachón | `28-tachon-a` |
| Sello | `A/sfx/sello.mp3` |
| Reja | `27-reja-cierra` |
| Derrumbe | `21-retumbo-derrumbe` |
| Unidades (un tic por grupo encendido; la aparición de la base va muda) | `A/sfx/tic.mp3` |
| Primera flecha del short y rúbrica, a −36 | `A/sfx/lapiz.mp3` |

Los contactos van a −34 LUFS. **Lo que no pasó no suena** (una flecha punteada no tiene contacto). El pan de una lámina ya es su evento: no se le suma sfx de tinta.

**Bucle:** la cama sale ≤ 0,5 s después de la última palabra, con un fundido de ≥ 6 cuadros, y el tono queda al mismo nivel que al inicio. Excepción en S7: después del silencio, la música vuelve (cruce de familia) con «…y perdió» y acompaña el cierre.

**Mezcla final:** −14 ±1 LUFS integrado y pico ≤ −1 dBTP [VERIFICAR la norma vigente]. Una hoja de cues por short: pista, ventana, pulso del corte mayor y uso.

## 8. Imágenes de R2

Todas se bajan de R2 antes de usarse. Las ventanas se revisan a 1:1, y se prefiere la lámina pegada (más chica, más nítida) a la ampliación.

| Uso | Ruta | Notas |
|---|---|---|
| Horno (SF1) | `V/locaciones/originales/horno-desazogar.png` | Ventana en x ≈ 0,38: campana y cuenco |
| Recorrido (SF2) | `V/locaciones/originales/recorrido-mina-almacen-1/2/3.png` | 3 paneos de 3840×1648; a 520 px de alto suman ≈ 3360 px [medir]. Rotular solo lo que se ve a 1:1 |
| Contrabando (SF2) | `V/locaciones/originales/refinacion-noche.png` | Fardos y piñas |
| Almacén del azogue | `V/locaciones/originales/almacen-azogue.png` | Puerta, escudo, balanza |
| Bocamina | `V/locaciones/originales/bocamina-santa-barbara.png` | Ventana a mano en x 0,5 |
| Quinto | `V/locaciones/originales/casa-fundicion.png` | Balanza y barras |
| Ingenio | `V/locaciones/originales/ingenio-amalgamacion.png` | Rueda y pozas |
| Residencia | `V/locaciones/originales/juicio-residencia.png` | Juez al centro |
| Consejo | `V/locaciones/originales/sala-consejo-indias.png` | Eje central |
| Carta, noche (S8) | `V/locaciones/originales/playa-noche.png` + `V/capas/playa-noche/` | Paralaje |
| Derrumbe | `V/bg-mina-interior.png`, `V/derrumbe-1-intacta…4-escombro.png` | Cuadros fundidos |
| Cárcel de Alasta (S8) | `V/bg-carcel.png` | Nunca para Ulloa |
| Mapa | `V/mapas/mapa-virreinato-peru-original.png` | Puntos medidos en píxeles, no a ojo |
| Informe | `V/libro-manuscrito.png` | S2, S11 |
| Cadena de la amalgama | `C/escenarios/mineria/`: `mineral-molido`, `amalgama-en-cuenco`, `pina-esponjosa`, `gota-mercurio` (solo referencia), `pella-en-pano`, `barra-marcada`, `punzon-martillo`, `quintales-azogue` | Con alfa |
| Objetos | `V/obj-plata-pina.png`, `V/v8/carta-lacrada.png`, `V/v8/arca-caja-real.png`, `V/v8/medallon-silueta-alasta-libre/preso.png` | |
| Rostros | `C/expresiones/v7/ulloa/` (`ulloa-acusado-02-golpe`, `-04-escribe`, `-07-agotado`, `ulloa-firme-*`), `C/expresiones/v7/amat/` (`amat-venganza-01-mirada-fria`, `amat-furioso-*`), `C/expresiones/v7/castelldosrius/` | Un rostro por beat |
| Figuras | `C/figuras/v7/recua-plata-pina/`, `mitayo-carga/`, `trabajador/`, `comerciante-lima/`, `criollo-a-juez/` | PNG con sombra SVG |
| Utilería | `C/utileria/` (fajo-billetes, mano-recibe-monedas) | Solo sobre quien el libro da por responsable |

**No se usan:**
- Las aplanadas `V_*`: tienen rótulos 16:9 quemados, se ablandan a ×1,78 y 11 no coinciden con el sha del manifiesto.
- Callao, Lima, Cuzco, el pueblo andino, Quito, Londres y el obraje.
- Los bocetos a lápiz.

## 9. Style frames (coordenadas finales)

### SF1 · «El mercurio atrapa la plata» (S6, `s05·f3–f8`) · esquema C

| Pieza | Coordenadas y comportamiento |
|---|---|
| Lámina `horno-desazogar` | Banda x 0–1080, y 280–1240, con sombra de 6 px arriba y abajo. Sale a color en `f3` (la pregunta); se atenúa en `corto` al empezar `f4`, antes del primer rótulo |
| Gota | Centro (186, 372), cuerpo de 48 px, suspendida 24 cuadros tras `f3`. Rótulo «azogue (mercurio)», 44 px, en placa de papel con su borde izquierdo en x 360, centrada en y 372. En `f4`, al decir «mezclaba», cae ≈ 430 px por x 186 hasta el cuenco, en `largo` (14 cuadros, `tenso`) y **en la capa superior** (cruza el nodo 1 y la flecha 1): aplastamiento 0,12, cruce de 6 cuadros, `23-mercurio` |
| Línea de tiempo de `f4` | Desde el beat de `f4`: nodo 1 (+0), flecha 1 (+10), gota (+24), aplastamiento y nodo 2 (+38). El guion de S6 la ajusta a la voz medida antes de escribir el código |
| Nodos (PNG de 180 px, x 96–276, centro x 186) | 1 · `mineral-molido`: y 410–590 (centro 500), entra con `f4`. 2 · `amalgama-en-cuenco`: y 710–890 (centro 800), entra con la gota. 3 · `pina-esponjosa`: y 1010–1190 (centro 1100), entra en `f8`, al decir «la piña» (`largo`, `pesado`) |
| Nombres (56 px, tinta, placa de papel en x 360–900, alto 72, con halo) | «mineral molido» en y 464–536 · «plata + mercurio» en y 764–836 (`f5–f6`) · «piña» en y 1064–1136 |
| Flechas de flujo (hueca, #7d5a12, contorno de 6 px, relleno de papel, sagita de 30 px hacia la derecha) | 1: y 602–698. 2: y 902–998 |
| Verbos (44 px, placa alta de 56) | «se mezcla» en y 622–678, con `f4` · «se calienta» en y 922–978, con `f6` |
| Vapor | 2 volutas desde el nodo 2 hacia arriba a la derecha (x 220–330), en «calentaba», con un siseo |
| Rastro | Al empezar cada paso, el anterior pasa a gris #5f666c sólido (trazo de 8 px a 6 px; PNG en grises, α 1) y su rótulo a tinta α 0,75 |
| Quietud | 15–30 cuadros antes de la piña, insertando aire entre `f7` y `f8`. La piña es el **4** de la curva de S6 (el 5 es `f20`, en SF2) |
| Cámara | Quieta |
| Sonido | `ep1-recorrido_v1`; el ambiente `07-horno-desazogar` entra con la lámina |

Al final quedan 6 piezas visibles: gota, 3 nodos con sus nombres y 2 flechas con sus verbos.

### SF2 · «La piña sin quintar» (S6, `s05·f9–f20`) · esquema C

| Pieza | Coordenadas y comportamiento |
|---|---|
| Ventana | x 64–1016, y 340–860 (952×520), lámina pegada con sombra de 6 px |
| Pan | Recorrido ×0,3155, de izquierda a derecha. 180 cuadros `pesado`, ≈ 400–450 px/s de media (medir el pico; ≤ 1000). **Termina antes de que entren la recua y los rótulos de `f10`**; si el banco no da el hueco, baja hasta un mínimo de 120 cuadros (≈ 600 px/s) y se mide el pico. Se revisan las dos costuras entre los paneos. Empieza tras `f8` (el viaje ocupa la pausa) y sigue bajo `f9–f10`. Mientras viaja, el sujeto va en el tercio izquierdo (x 360). Al frenar, puerta y escudo del almacén quedan centrados en 540. Motivo en `escenas.json`: el camino de la plata y del azogue |
| Ruta | Línea de tinta de 6 px en y 1000, x 96–900. Se enciende con el reloj del pan; lo que falta, punteado #7a705c |
| Marcas | Disco r 10 en x 96 · 510 · 900 |
| Rótulos de las marcas (36 px, y 1024–1060) | «mina» con su borde izquierdo en 96 · «fundición» con su borde izquierdo en 303 · «almacén del rey» con su borde derecho en 900. Los nombres siguen a la voz (`f10`, `f16`); el orden en la barra se verifica contra lo que muestra el panorama |
| Recua `recua-plata-pina` | 100 px de alto, apoyada en la barra (y 896–996). Con la cámara ya quieta, en `f10`, va de la mina a la fundición: `paso`–`largo`, vaivén ≤ 4 px. Rótulo «recua de plata», 36 px, en x 96, y 1080–1116, que entra con ella (`corto`): es la persona del golpe de S6 |
| Quinto | Flujo (hueca) desde la marca (510, 1012), en arco, hasta (548, 1148). Rótulo «QUINTO REAL», 56 px, en x 560, y 1120–1176, con `f11`. Si queda `f12` [EXT]: «(ya era la décima)», 36 px, en y 1190–1226; si no, nada que pinte 1/5. En `f13`, `26-punzon-barra-a` |
| Desvío | Despojo dentado desde la barra en (717, 988), hacia arriba, hasta (717, 884), a 24 px de la ventana, con `f16`. Palabra «despojo», 36 px, en x 741, y 900–936. Al contacto (k = 1), corte duro declarado de la ventana a `refinacion-noche`, con `traba`; el ambiente pasa a `08-fuego-clandestino` |
| Tachón | Rojo #b3261e sobre «QUINTO REAL» cuando la voz dice «sin quintar» (`f18`), `28-tachon-a` |
| Golpe (`f20`, «el rey perdía dos veces») | Intensidad **5** de S6, el único. Quietud de 15–30 cuadros antes, con todo asentado y la recua rotulada a la vista. Silencio de música de 1,5 s después de `f20` (§7). La excepción del short es la gota, no el negro |

Al final quedan 6 piezas visibles: ventana, ruta, recua, quinto, despojo y tachón. Tipos de flecha en S6: flujo y despojo.

### SF3 · «Ulloa contra la red» (S7, `s06·f5–f12`) · esquema A sobre 540

| Pieza | Coordenadas y comportamiento |
|---|---|
| Nombres (36 px, tinta) | «Ulloa» con su borde izquierdo en x 180 · «virrey Amat» con su borde izquierdo en x 630. Los dos en y 344–380 |
| Actas (270×270, mismo borde superior, y 400–670) | Ulloa: x 180–450, marco añil de 6 px, `ulloa-acusado-02-golpe`. Amat: x 630–900, marco almagre de 6 px, `amat-venganza-01-mirada-fria`. Las dos están desde el inicio del plano y no cambian de tamaño |
| Denuncia | Rayada #231a12, cinta de 28 px con rayas de 28/18, de Amat (x 618) a Ulloa (x 462), en y 490, curva 0,08, `medio`. Arranca con «lo acusaron» (`f5`). Palabra «denuncia», 36 px, centrada en 540, y 434–470. Al contacto: `36-pluma-a` y Ulloa pasa de 02 a `07-agotado` (4 + 6 cuadros) |
| Dinero | Lisa roja #b3261e de 9 px, **punteada** (no pasó), de Ulloa (x 462) a x 606 (24 px antes del marco de Amat), en y 610, curva 0,12. Con «diez mil pesos» (`f6`) |
| Rótulo del dinero | «10 000 pesos» 44 px y «según Ulloa» 36 px, centrados en 540, en y 700–744 y 756–792. Sin sfx |
| Quietud | `f9–f10` sin entradas nuevas |
| Golpe | En «…coloniales,» (fin de `f11`) salen la música y el ambiente (fundido de ≥ 6 cuadros) y el tono sube +6 dB. Corte a negro. 71 cuadros de silencio sin nada en pantalla. Con `f12`, «…y perdió» en papel, 150–160 px (≤ 720 px de ancho), centrado en (540, 960), quieto ≈ 45 cuadros. La música vuelve con la palabra (cruce de familia) |
| Cierre | Del negro a las actas, con **corte duro declarado** bajo la cola del sonido (cuenta en los 3 tipos; el subtítulo cambia de color en ese cuadro). Vuelve la composición del primer cuadro, con Ulloa en 07. Rúbrica y folio siguiente a medio asomar |
| Cámara | Quieta |

Sin la cárcel (es de Alasta, S8), sin sello y sin las tres preguntas. Tipos de flecha: denuncia y dinero.

### SF4 · «La cuenta» (S10, `s09·f3–f16`) · esquema B (columna de unidades en 96, rótulos en 480)

| Pieza | Coordenadas y comportamiento |
|---|---|
| Cifra | «≈ 2 000 000», 100 px, tinta, x 96, y 340–440; entra entera con «dos millones» (`f4`) |
| Bajo la cifra | «pesos al año», 56 px, y 456–512 · «lo desviado · década de 1750», 36 px, y 536–572 · «según Quiroz, por lo bajo», 36 px, y 584–620 |
| Gasto · base | 10 anillos en x 96–430, y 680–708 (`f8–f9`, en silencio). Rótulo, 40 px, en x 480, y 672–716: «gasto: 3,5 M al año» |
| Gasto · lo desviado | Fila aparte en x 96–294, y 714–742: 5 discos llenos y uno lleno al 71 % (2 / 3,5 = 5,71), «aparte de esos diez». Se encienden juntos con «casi seis» (`f10`), con un tic. Rótulo, 40 px, en x 480, y 722–766: «lo desviado: casi 6» |
| PBI · base | Rejilla de 10×10 anillos en x 96–430, y 820–1154. Aparece en 3 grupos de filas (4 + 3 + 3), 5 cuadros entre grupos, en silencio (`f11–f12`). Rótulos en x 480: «PBI: 48 M al año», 40 px, y 820–864 · «(a partir de la plata)», 36 px, y 876–912 |
| PBI · lo desviado | Fila en x 96–260, y 1160–1188: 4 discos llenos y uno al 17 % (4,17). Juntos con «cuatro de cada cien» (`f13`), con un tic. Rótulo, 40 px, en x 480, y 1152–1196: «lo desviado: 4 de 100» |
| `f14` (golpe, intensidad 5) | Las dos medidas a la vista, quietas: es el tablero completo. Con «los mismos dos millones» entra el rostro `ulloa-acusado-04-escribe` de 183×183 en x 717–900, y 340–523 (`corto`), con «Ulloa», 36 px, en y 539–575: son los 2 rótulos nuevos del cuadro. Va en `f14` y no en `f13`, porque en `f13` ya entran la fila C y su rótulo |
| `f16` | El rostro sigue; la voz lo nombra («mientras Ulloa denunciaba»). Nada nuevo entra |
| Color | Todo tinta sobre papel; sin rojo, sin ocre |
| Sonido | `prologo-s05-aprender-a-medir`; dos tics en total |
| Cámara | Quieta |

**Cifras (rigor).** Lo de los 10 000 sueldos (`f5`) es [INF]: si entra, el rótulo dice «cuenta nuestra». Lo de 4 de 100 [VERIFICAR la página de Quiroz]: si es «parte de» o «equivale a»; el dibujo en una fila aparte vale para los dos casos.

## 10. La serie: un dispositivo y una excepción por short

Es una propuesta del árbitro: la confirma o la cambia cada guion, y es contra lo que se revisa cada guion (cuadro 0 y golpe). A una persona real sin rostro v7 no se le dibuja la cara: va con su nombre. Las frases son las del `mapa_contenido.md` §2. Los shorts son 11 (pendiente (c): u 8).

| Short | Dispositivo central | Cuadro 0 (la pieza que lo ocupa) | Golpe: beat y persona | Excepción (una sola) | Flechas (≤ 2 tipos) | Familia musical |
|---|---|---|---|---|---|---|
| S1 El acusado era él | Unidades: 1 frente a 150 discos (`s00·f8–f9`) | Acta de Ulloa y el 1 frente a 150 discos, ya dibujados | `s00·f8–f9` (30 000 frente a 200) · Ulloa (acta v7) | La gota (azogue, `f5`), opcional | Dinero (las barras de regalo, `f17`) | tensión, ventana con arpa |
| S2 El informe que fue al mar | Riel 1735 → 1744 → 1749 | `libro-manuscrito` y el riel en 1735 | `s01·f10` (la cita) · Ulloa (rostro v7) | La cita textual de `s01·f10` como palabra clave | Denuncia | recorrido A |
| S3 Se vendía hasta el virreinato | Cadena de cargos en escalón | «250 000 pesos» y la flecha de cargo hacia el virreinato | `s02·f6–f7` (muere antes de llegar) · silueta `criollo-*` rotulada «conde de Cañete», sin rostro | La cruz (Cañete muere antes de llegar) | Cargo, dinero | tensión B |
| S4 El virrey endeudado | Acta de Castelldosrius + unidades (≈ 3 M, 25 %) | Acta de Castelldosrius y «≈ 3 M» | `s03·f14–f15` · Castelldosrius (rostro v7) | Objeto que cruza (barcos, `C/barcos/`) | Flujo, dinero | recorrido B |
| S5 Abajo pagaban todos | Ruta hacia abajo con el mitayo | `mitayo-carga` y la flecha de cargo del corregidor | Derrumbes de 1622 (`s04`) · `mitayo-carga` rotulado «mitayos» | Derrumbes de 1622 en cuadros fundidos | Cargo, despojo | tensión C |
| S6 De la piña al fraude | Proceso + ruta (SF1, SF2) | `pina-esponjosa` con el rótulo «del rey» | `s05·f20` = 5 (la piña de SF1 = 4) · recua rotulada «recua de plata» | La gota | Flujo, despojo | recorrido C |
| S7 «Y perdió» | Actas (SF3) | Las dos actas (Ulloa y Amat) | `s06·f12` sobre negro · Ulloa (07) antes del negro y al volver | Negro + silencio de 2,35 s | Denuncia, dinero | tensión D → golpe |
| S8 Amat y la carta | La carta y Alasta (medallón libre → preso, cárcel) | `carta-lacrada` y el acta de Amat | `s06·f23–f24` · Alasta (medallón, rotulado) | Paralaje de la noche | Castigo (la carta no es una denuncia: `s06·f15`) | respiro |
| S9 Se reformó y venció | Riel 1777 → 1784 | El riel en 1777 y el acta del corregidor | `s07·f10–f11`, negro con la cruz · «Túpac Amaru II», nombre junto a la cruz, sin rostro | Negro con la cruz (Túpac Amaru II; la fecha de `s07·f11` es [EXT]) | Cargo, castigo | rebelión |
| S10 La cuenta | Unidades (SF4) | «≈ 2 000 000» entera | `s09·f14` · Ulloa (rostro v7, entra en `f14`) | Música de otra serie (`aprender-a-medir`) | — | aprender-a-medir |
| S11 Lo que heredó la república | Ruta de la plata hacia fuera + el informe de 1826 | «300 000 pesos» (Pezuela, `s10·f2`) | `s10·f14` · Ulloa (rostro v7, el informe de 1826) | El legajo se cierra: sin folio siguiente (y el tema del canal, si Gerson lo aprueba) | Dinero, flujo | cierre |

## 11. Reglas para los guiones

Cada guion de short (`videos/shorts/shNN/`) se revisa contra esta lista antes de pasar a la mesa de la fase `guion`.

1. **Duración:** de 60 a 120 s con la voz medida del banco más el aire insertado. Si pasa de 110, se justifica; si queda bajo 60, decide Gerson (S3).
2. **Gancho en el cuadro 0.**
   - El primer cuadro ya muestra el conflicto o el dato duro, dibujado entero: una cifra, un nombre, un acta. Foja, folio y riel están presentes y quietos; la ficha (persona · lugar · fecha) va encima, como mucho 60 cuadros.
   - La voz entra antes del cuadro 9.
   - Sin tarjeta de título, sin introducción musical y sin silencio antes de los 15 s.
   - La pregunta del short se abre antes de los 15 s y se responde tarde.
3. **Flechas:** como mucho **2 tipos de relación** por short (los de `relaciones.ts`). Punteado y tachado son estados, no tipos. La primera flecha de cada tipo lleva su palabra. La misma forma en toda la serie; la curvatura nunca se repite igual.
4. **Una excepción por short**: lo que se interrumpe, tomado de §10. Se declara en `escenas.json` con su motivo.
   - **Negro:** solo donde hay muerte o pérdida (S7, S9), nunca en el primer cuadro ni en el último.
   - **Gota:** solo con el mercurio en escena, como mucho 2 apariciones.
   - **Palabra clave a pantalla completa:** como mucho una por short.
5. **Curva de intensidad**, escrita antes del montaje: gancho 3 · contexto 2 · prueba 3 · quietud y golpe 5 · cierre 2.
   - Un solo 5 por short, y no va ni primero ni último: cae en el beat más lento, con una persona con nombre a la vista (§10). Si un short junta dos style frames con pico (S6), el primero baja a 4.
   - La frase anterior al golpe no lleva entradas pesadas.
   - Hay un cambio de patrón cada 15–20 s, que coincide con un avance del razonamiento.
6. **Cierre en bucle.**
   - Los últimos 36 cuadros: la rúbrica (18) y el folio siguiente a medio asomar (8).
   - El último cuadro repite la composición del primero, cambiada.
   - La última frase del banco es un «pero» o un «por eso» que invita al siguiente short, pero no lo exige: cada short se entiende solo. Sin moraleja ni «suscríbete».
7. **Variedad entre shorts:** un dispositivo central, una excepción, una familia y una ventana musical, y una lámina principal distintos en cada uno. Dos shorts seguidos no abren con el mismo tipo de pieza.
8. **Voz solo del banco de tomas.**
   - Se anotan los ids `ep1·sNN·fK` en el orden del montaje, con los empalmes medidos.
   - Se corta en pausas, sin cortar respiraciones; el aire se inserta con tono y cama.
   - Nunca se genera, se imita ni se reordena dentro de una frase.
   - Lo que el short no puede decir lo pone un rótulo corto.
9. **Rigor en pantalla.**
   - Las atribuciones viajan con la cifra: «según Ulloa», «según Quiroz», «cuenta nuestra» [INF], [EXT].
   - Las citas son textuales y con página.
   - No se dibuja una relación que el libro no sostiene: si no hay fuente, no hay flecha.
   - Si el guion contradice un rótulo (`s05·f12`), gana la voz y se quita el rótulo.
10. **Texto (CLAUDE §5).**
    - Cada dato clave que dice la voz (persona con su cargo, fecha, cifra, lugar, concepto nuevo) se escribe corto cuando se dice, sin transcribir la frase.
    - El rótulo usa la palabra de la voz.
    - 2 nuevos, 4 encendidos, 6 visibles; 17 caracteres por segundo; ≤ 6 nombres y cifras nuevos por minuto.
11. **Sonido:** un silencio de música de 1,5–3 s por short (§7, pendiente), un evento fuerte por párrafo, una hoja de cues.
12. **`escenas.json` de cada short:**
    - `cambio`, `intensidad` e `intencion` (con al menos una yuxtaposición);
    - `camara` con su motivo (≥ 20 % quieta);
    - las transiciones (≤ 3 tipos);
    - las excepciones (`paleta`, y las que decida Gerson).
13. **Pruebas antes de los 11.**
    - Un short de muestra (se recomienda S6 o S7): render medido con 4 hilos, cuadros a 1:1, simulación de daltonismo sobre cuadros reales, las zonas probadas en un teléfono y la cama en su altavoz.
    - La prueba sin sonido.
    - Tres personas no expertas: «¿qué entendiste?» y una predicción («¿qué pasa sin mercurio?»).

## 12. Riesgos que siguen abiertos

1. 11 aplanadas `V_*` no coinciden con su sha256 en `recursos/manifiesto.json`; esta propuesta no las usa.
2. Las licencias de Higgsfield y Suno están en [VERIFICAR] y hay que resolverlas antes de publicar.
3. El collage de voz: los empalmes sin medir.
4. El costo de render del grano, el filtro de tinta y el SVG animado: se mide un short antes de hacer los demás.
5. Todo lo que es px, px/s y nivel en móvil es hipótesis hasta probarlo en un teléfono.
6. Decisiones de Gerson abiertas: ver `mesa/direccion_arbitraje.md` §5.
