# Flujo de los largos · ronda 1 · silla de PANTALLA (color, alineación, letra)

2026-12-11. Skills cargados con la herramienta Skill, los tres: `teoria-del-color` (está en el repo, `.claude/skills/`),
`alineacion-visual` y `skill-tipografico` (vienen del plugin de la cuenta, no del repo). Frases de control:

- `teoria-del-color`, §6 «Contraste y accesibilidad»: «El mismo color tiene varios contrastes según su papel.»
- `alineacion-visual`, introducción: «Alinear bien es hacer que la geometría diga lo mismo que el contenido.»
- `skill-tipografico`, «El criterio en cuatro frases», n.º 2: «Cada decisión responde a una tarea del lector».

Cifras de color de este archivo: **cálculo** con las funciones del skill (script en el scratchpad de la sesión, sobre la
paleta de `escenas.json` del Ep. 3: fondo `#1c1b19`, papel `#ede4d3`, ocre `#c2a878`, rojo `#b3261e`, verde `#5e6b4e`; corcho
`#6E4D32`, almagre `#7B2D18` y añil `#3E5C9E` de lecciones C4 y la auditoría de color del Ep. 3).

## 1. Cómo trabaja un profesional de mi oficio en un largo

Un documental no se colorea ni se compone cuadro a cuadro: se trabaja de lo general a lo particular y cada nivel se prueba en su
tamaño real.

1. **Primero la tarea de lectura, después el color** (`teoria-del-color`, «La idea que ordena todo»: fijar qué significa «igual»
   y pedir una acción observable). Qué debe hacer el espectador: señalar el bando, leer una cifra, seguir una cadena.
2. **Color script antes que cuadros** (Block; `teoria-del-color` §8 y §10): una progresión por tramo, con un solo cambio por
   tramo, y la paleta fijada una vez, con el par de cada color crítico medido, no la «paleta» en abstracto (protocolo, paso 4).
3. **Una sola retícula, declarada, y se repite** (`alineacion-visual` §5: «en una serie repite las posiciones»). Una serie de
   18 minutos vive de que el espectador sepa dónde buscar.
4. **La letra se decide por la tarea del lector y se prueba a tamaño final y en miniatura** (`skill-tipografico` pasos 1, 2 y 10:
   `miniatura.png` y `sello.png`). Los subtítulos son una pieza tipográfica aparte, no un efecto.
5. **El color final se mide sobre la pieza montada** (protocolo, paso 5; §6 «mide el color entregado»): un contraste de parches
   grandes solo permite proponer.

## 2. Qué falló en mi parte en los largos ya hechos

| Falla | Prueba |
|---|---|
| El color no cuenta nada: los 129 cuadros del Ep. 3 son el mismo marrón (luminancia 0,13–0,26, saturación 31–52 %); sin color script | `003…/auditoria_visual_color_2026-12-04.md` hallazgo 7 |
| El rojo se gasta: en 58 de 129 cuadros, en filetes de cartelas ordinarias, incluida la tesis de Quiroz (culpa al denunciante) | mismo archivo, hallazgo 3 |
| El almagre del bando INVESTIGADO se camufla con el corcho (1,09:1 medido ahí; en mi cálculo con `#7B2D18`, 1,24:1; OKLab 0,042 en deuteranopía) | hallazgo 1 |
| Un color vivo (marco añil) llama la atención sin que la voz hable de él | hallazgo 2 |
| Plaza de Lima: 10 rótulos a la vez, tres placas a tres alturas, columnas «casi alineadas» | `005…/auditoria_composicion_2026-12-05.md` §1 |
| La composición se midió **después** (103 cuadros de s00–s03 en el Ep. 1): 24 corridas con más de 4 piezas, 62 grupos «casi», 30 fuera de zona segura; ninguna escena declaraba su esquema | mismo archivo, «Resumen medido» |
| La paleta no es «por episodio»: Ep. 1 y Ep. 3 tienen la paleta idéntica en `escenas.json`, y CLAUDE §5 dice «Paleta por video» | `escenas.json` de ambos (cálculo mío) |
| Rojo: 5 documentos se contradicen sobre qué sellos lo llevan | `lecciones.md`, «Contradicciones abiertas» n.º 3; decisión abierta del Ep. 3 sobre casillas y 65 % (`pendientes_2026-12-05.md` §1.4) |
| Letra: tamaño 30 px (Lecciones §14) contra niveles 46/34/24 (Dirección §22) sin árbitro | «Contradicciones abiertas» n.º 9 |
| Subtítulos: `subtitulos.py` fija texto, tiempos y 42 caracteres por línea, pero **nadie especifica** cuerpo, posición, contraste ni fondo; CLAUDE §10 los deja «pendientes» | `scripts/subtitulos.py`, CLAUDE §10 |

Lo que sí funcionó y no se rompe: texto sobre papel 10,6:1; par almagre-añil distinguible incluso bajo daltonismo; rojo reservado
a IMPUNE; corcho como fondo común (misma auditoría, «Lo que está bien»).

## 3. Del short al largo

| Del flujo de shorts | Decisión |
|---|---|
| Hoja de estilo por serie, una vez (REJILLA, TINTA con luminancia) | **Adopto**, ya existe medio hecha: `COMPOSICION_PANTALLA.md` es la rejilla y falta la hoja de color de la serie (§5, fila 1) |
| Miniaturas a 360 px y grises a 128 px, el golpe como cuadro más oscuro | **Ajusto**: en el largo se usa por **hoja del corcho / plano**, no por beat. Tira de grises a 128 px por escena |
| Cuadros de estilo (V3: ancla, proceso, golpe) | **Ajusto**: uno por escena, escogido por su dificultad (la más densa de texto) |
| Prueba con 3 personas cada vuelta | **No sirve** en cada vuelta de 18 min; solo en la puerta de escena difícil y en la muestra |
| Rejilla 9:16 | **No sirve**: aquí 16:9, 1920×1080, la de `COMPOSICION_PANTALLA.md` §1 |
| Una sola paleta cerrada | **Cambio**: la serie ya tiene paleta; la novedad es el **color script por tramo** (afinidad, contraste creciente, cierre) |
| (nada en shorts) | **Añado**: subtítulos, que en shorts son TikTok y en el largo deben ser «legibles y sin animación» (CLAUDE §10) |

## 4. Escalera de fidelidad

Unidad de trabajo: **la escena (≈ 1–2 min) para la composición, el tramo (varias escenas) para el color, el episodio para los
tres hallazgos de serie**. Nunca el episodio entero por vuelta.

| Vuelta | Fidelidad que necesito | Qué reviso |
|---|---|---|
| 0 · Biblia (palabras) | Tabla del episodio | Paleta con luminancia y pares críticos medidos; **reparto del rojo** declarado (qué piezas, con cita de lecciones C3); color script en una línea por tramo |
| 1 · Plano escrito + miniaturas | Hoja de contactos de la escena, en grises | Esquema A/B/C declarado por plano; conteo nuevas ≤ 2, encendidas ≤ 4, visibles ≤ 6 **antes de dibujar**; qué pasa a otra hoja del corcho |
| 2 · Animatic de la escena con voz | Cuadros cada 2 s con rejilla (`rejilla_cuadros.py`), `composicion_comprueba.py` y la tira en grises a 128 px | Casi-alineados, zona segura, peso a 1/8, el golpe es el cuadro de más contraste; luminancia media por tramo contra el color script |
| 3 · Cuadros de estilo | 1 cuadro por escena, tamaño real y teléfono | Contraste del texto **entregado** (atenuado, en sombra, sobre cartela), daltonismo de los 3 tipos con el par más cercano; miniatura y `sello.png` de la miniatura de YouTube |
| 4 · Muestra | Render 960×540 (tramo de 2 min) | Todo lo anterior sobre la pieza montada; subtítulos a su cuerpo real |
| 5 · Episodio completo | Hoja de 1 cuadro cada 10–20 s | Progresión de color de punta a punta; que el rojo no esté en más de lo declarado |

Rojo, paleta y hoja de estilo se cierran en la vuelta 0 del episodio; la rejilla no cambia nunca dentro de un episodio.

## 5. Artefactos compartidos (biblia y tablero)

| Escribo | Dónde | Vuelta |
|---|---|---|
| Paleta con Y y contraste de cada par crítico, pares CVD con el más cercano y los pares **prohibidos** (ver abajo) | biblia, apartado «Pantalla» | 0 |
| Reparto del rojo y color script por tramo (una línea por tramo) | biblia | 0 |
| Columna `pantalla` por plano: `esquema` (A/B/C), `piezas_encendidas`, `tercio_masa`, `acento`, `contraste_min`, `estado` | tablero por escena | 1 en adelante |
| Decisiones y excepciones de composición («se rompe a propósito porque…») | registro de decisiones (Dirección firma) | cualquiera |
| Ficha de subtítulos del episodio (cuerpo, interlínea, caja, posición en la franja 984–1040) | biblia, una vez | 0 |

| Recibo | De | Cuándo |
|---|---|---|
| Intención y golpe de cada escena, intensidad 1–5 | Dirección | 0 |
| Qué debe entenderse y señal (¿bando, cifra, cadena?) | Enseñar | 1 |
| Verbo, escala y plano; qué sale a otra hoja | Estructura | 1 |
| Texto de pantalla y su tamaño; frases con tilde o glosario | Texto/Escribano | 1 |
| Duraciones reales de la voz (para tiempo de lectura a 17 caracteres/s) | Sonido | 2 |
| Posición de cada pieza, cámara y empuje (que mueve márgenes) | Constructor / Animación | 2 |
| Hojas de R2 con su luz y grado | Imagen | 1–2 |

## 6. Puertas

**Preguntas de puerta mías:** ¿qué dos cosas debe relacionar el espectador en este plano y qué referencia se lo permite
(`alineacion-visual`, «La pregunta de revisión»)? ¿Qué tarea de lectura tiene este rótulo (reconocer, leer, consultar) y a qué
tamaño real? ¿Este color significa algo que la voz dice en este segundo?

**Bloquea (pocas):**
1. Texto por debajo de 4,5:1 (3:1 si es grande) **ya entregado**, también atenuado o en sombra (lecciones C1).
2. Una señal que solo existe en color (bando, correcto/incorrecto) sin forma ni palabra (WCAG 1.4.1; C4).
3. Rojo fuera del reparto declarado en la biblia (C3; «si el rojo aparece en todo, ya no significa nada»).
4. Texto fuera de la zona dura (x < 70, y > 1040), o más de 4 piezas con texto encendidas en una corrida de ≥ 1 s.
5. Subtítulo ilegible (menos de 4,5:1 o fuera de su franja).

**Solo avisa:** casi-alineados, esquema no declarado, pieza sin línea de rejilla, par OKLab simulado entre 0,06 y 0,12, salto de
luminancia entre cortes, tamaños de letra, progresión de color plana. Es el criterio de `COMPOSICION_PANTALLA.md` §6 (aviso, nunca error)
salvo las cinco de arriba.

**Pares de mi cálculo que hay que vigilar en este conjunto de colores** (cálculo, paleta del Ep. 3):

- rojo sobre fondo oscuro: 2,63:1, no sirve como texto; rojo contra corcho 1,16:1 y 0,028 en OKLab bajo protanopía, no sirve como marca; sobre papel 5,18:1, sí;
- verde sobre papel: 4,51:1, en el borde, sin margen; verde contra rojo: 0,064 bajo deuteranopía, nunca se usan juntos como bando;
- almagre contra corcho: 1,24:1, solo se sostiene con contorno claro y la palabra.

## 7. Impactos en otras sillas

| Si cambio… | Aviso a… |
|---|---|
| El reparto del rojo, o el color de una pieza de culpa | Dirección (firma), Escribano (culpa solo con respaldo del libro), Imagen |
| La paleta o un par crítico | Imagen (grado de las hojas), Constructor (`escenas.json` → `paleta`) |
| Tamaño o posición de un rótulo, o esquema del plano | Animación (px/s y entradas), Estructura (peso), Constructor |
| Cuánto texto cabe (pasar a otra hoja) | Texto/Escribano (el texto debe poder partirse), Enseñar (segmentación) |
| Cuerpo o franja de los subtítulos | Sonido (ritmo de la voz), Constructor, Plataforma (miniatura y vista previa en teléfono) |
| Luminancia media por tramo | Estructura (color script, contraste creciente), Sonido (música por estado) |

## 8. Coordinación entre las dos cuentas

1. **La otra cuenta quizá no tenga `alineacion-visual` ni `skill-tipografico`** (no están en `.claude/skills/` del repo). Propongo:
   (a) que Karma copie sus `SKILL.md` al repo en `historia/.claude/skills/pantalla-alineacion/` y `.../pantalla-letra/` (es su decisión:
   son material del cuaderno de Gerson); (b) mientras no esté, **sustituto escrito**: alineación = `COMPOSICION_PANTALLA.md` más
   la pregunta de revisión y la tabla de referencias de este archivo; color = `teoria-del-color`, que sí está en el repo; letra =
   CLAUDE §10, lecciones P12 y §22.5 de Dirección, más las comprobaciones de §6. Eso cubre la rejilla y el color, **no** la
   elección de familia ni la prueba de miniatura: se declara «no cubierto» en la biblia, no se improvisa.
2. **Qué debe quedar escrito:** apartado «Pantalla» de la biblia en la vuelta 0 (paleta, reparto del rojo, color script,
   ficha de subtítulos), con cálculos reproducibles y la fecha; y en cada escena la columna `pantalla` del tablero. Sin
   «ver arriba»: los números van en el repo.
3. **Un script de comprobación de color** (no existe en `historia/scripts/`): `scripts/color_comprueba.py` con las funciones del skill,
   que lea `escenas.json` y falle con los cinco bloqueos. Lo propongo al Constructor, no lo escribo yo.
4. **Cuadros y hojas de contactos van a R2**, no a git (CLAUDE.md raíz, «R2 es la única fuente»); lo que sí va al repo son las
   tablas con cifras.
5. **Contradicciones de pantalla que Dirección debe cerrar antes del Ep. 3:** el rojo (n.º 3), el tamaño de letra (n.º 9), cuánto
   texto por minuto (n.º 8) y las casillas del 65 % (`pendientes_2026-12-05.md` §1.4). Mi propuesta: rojo solo para corrector,
   culpa y castigo, con lista cerrada por episodio; casillas en tinta con filete rojo mientras Gerson no responda.
