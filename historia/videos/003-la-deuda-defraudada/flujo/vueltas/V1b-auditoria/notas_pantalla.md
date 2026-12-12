# V1b · notas de Pantalla (color, letra, alineación) · Ep. 3 fusionado

2026-12-12. Silla **Pantalla**, auditoría conjunta V1b. Pieza congelada (`e2130552`): `../../../guion-fusion-v1.md` (2427
palabras), la tira `../V1-episodio/tira/` y la biblia `../../biblia.md`. Mis notas anteriores: `../V0b-episodio/pantalla.md` y
`../V1-episodio/pantalla.md`, aceptadas enteras, más la decisión de V1: se agregan `TABLA RASA`, `ESPECULADOR` y `CANJE`, y «suma
escrita» se escribe igual que en la voz. No edité otro archivo.

**Skills invocados con la herramienta Skill** (los tres), con una frase textual de cada uno:

- `teoria-del-color`, §8 «Contexto: fondo, escala, luz, medio»: «**El tamaño es parte del color.**»
- `alineacion-visual`, §12 «Alinear a través del tiempo (video y animación)»: «**Una transformación es una afirmación**: si una partida
  se convierte en la barra de ese mismo importe, conserva rótulo y unidad.»
- `skill-tipografico`, «Flujo de trabajo», paso 3, «Escala»: «Pocos tamaños y bien separados; dos cuerpos casi iguales parecen un
  error.»

**Cómo se mide** (igual que en V1): lectura = caracteres ÷ 17; voz = palabras desde la palabra ancla hasta el fin del párrafo ×
0,478 s, contadas con un script sobre el VO del guion sin comentarios (`voz_estimada.py` también los quita); los `[PAUSA]` se dan
aparte. **El respiro de montaje no es voz**: el guion lo define como «imagen sin voz que se agrega al cortar» (l. 15). Por eso un
rótulo que necesita más tiempo **después** de su párrafo se arregla en el montaje; solo bloquea la voz si necesita una pausa o una
palabra **dentro** del párrafo. Los contrastes son cálculo con las funciones del skill de color sobre colores planos. **Medido**:
cálculo sobre el guion o sobre el código. **Observado**: leído en el código o en la tira. **Sin ver**: no hay cuadros de motor.

---

## Respuesta corta a la puerta (lo que le toca a Pantalla)

- **Ningún rótulo obliga a cambiar la voz antes de grabar.** Las cuatro palabras nuevas tienen su ancla dicha tal cual en la voz
  congelada («el especulador», «la misma suma escrita» y «su suma escrita», «Un canje así», «tabla rasa») y caben con margen. Los
  rótulos justos del plan de V1 (cálculo de s04, acta de s06, cartulinas de s09, ley de s01) se resuelven con respiros de montaje, no
  con pausas de voz. **Desde Pantalla, el texto de voz está cuadrado.**
- **Bloquea V2/V3, no la voz:** la pregunta y el eco a pantalla negra (NIVEL_EP1 A7, nota 5) y los tamaños de letra del motor
  (nota 7). Dirección decide; ninguna de las dos toca una palabra dicha.
- **Recursos gráficos que pide Pantalla:** ninguno de fal.ai. La nota de la pregunta es `nota-amarilla.png` teñida a ocre **por
  programa** (nota 9); las balanzas siguen en vector propio (lote A); todo rótulo es texto del motor.

---

## Notas

### 1. `TABLA RASA` en el cuadro del silencio (s14 ¶4)

- **Qué pasa.** La decisión de V1 pone `TABLA RASA` junto a `ABSUELTO`. Con el plan de V1, el cuadro del silencio queda con la ley
  de 1857 (24), la nota de Ugarte (18), la referencia `Q, P. 185` (13) y ahora `TABLA RASA` (34): **cuatro tamaños**, uno más que el
  tope de COMPOSICION §3.5.
- **Tiempos (medido).** Ancla «tabla rasa»: 15 palabras, 7,2 s de voz + 2 s de silencio. `TABLA RASA` (10 car.) se lee en 0,6 s.
  La nota de Ugarte (58 car., 3,4 s) **no** puede entrar con «se beneficiaron» (1,0 s + 2 s = 3,0 s: CORTO). Entra con
  «especuladores» (2,9 s + 2 s = 4,9 s), 1,4 s después de «absolvía», cuando empieza el borrado del rojo 10. Así quedan dos nuevos
  separados (≥ 0,5 s) y el rojo ya se borró antes del silencio.
- **Propuesta.** `TABLA RASA` en cartela de papel, `fuente.imprenta` 34 px, tinta sobre papel (13,55:1), pegada al sello `ABSUELTO`
  (tinta) como una sola pieza; `Q, P. 185` pasa a **segunda línea de esa cartela en 18 px** (no a 13): el plano queda en 34 / 24 /
  18. N · E · V en el cuadro del silencio: 1 · 3 · 3 (cartela + sello, ley, Ugarte). No es la palabra del episodio: no va a
  pantalla completa ni pide excepción (*los consolidados* sigue siendo la única, CLAUDE §1.3).
- **Rejilla (sin ver).** Esquema C. La pila, cerrada a sangre y ≥ 60 % del ancho (decisión de V1), con su masa en el tercio
  izquierdo (centro x 640 ±64). Columna de texto a la derecha con **borde izquierdo común en x = 1216** (banda 1280 ±64): la ley
  arriba (borde superior en y 360 ±36), `TABLA RASA` + `ABSUELTO` al centro (centro en y 540), Ugarte abajo (borde superior en y 720),
  en dos renglones de ≤ 36 car. para no pasar de x 1824 (`UGARTE (1926), P. 124:` / `SE MANTUVO LA RESPONSABILIDAD PENAL`).
- **A quién afecta:** Animación, Constructor; Texto (tabla «Piezas y anclas» de s14). **Prioridad:** enseñar → historia (es el
  golpe). **Bloquea:** no la voz; sí V3 del acto V si se monta con cuatro tamaños (COMPOSICION §3.5). **Medido** (tiempos),
  **sin ver** (posiciones).

### 2. `CANJE` en s08 ¶2: que aparezca cuando se dice, no 9 s después

- **Qué pasa.** La decisión dice que el arco entre los fajos lleve `CANJE` sin cifra. Pero los fajos entran con «dos millones en
  vales», y la palabra «canje» se dice al abrir el párrafo («Un canje así…»), **≈ 9 s antes** (medido: 39 palabras desde «Un canje
  así», 18 desde «dos millones en vales»). Imagen y palabra separadas por más de 0,5 s (CLAUDE §8).
- **Propuesta.** El arco nace con «Un canje así» **entre el vale y el bono de ¶1**, que siguen en la Mesa (el vale ya pasó bajo el
  lacre y salió bono). Con «dos millones en vales», los fajos `2 000 000` se asientan en los dos extremos de ese mismo arco: es la
  misma relación con otra cantidad, y el rótulo no cambia (alineación §12). `CANJE` (5 car., 0,3 s) en tira de papel, **letra en
  tinta** `#231a12`, no en la letra de `flujo` (ver nota 8). La nota de 18 px de ¶1 sale con «Joseph Hegan»; las dos balanzas pasan
  al 70 %. Cuenta (medido): con «Un canje así», N 1 · E 4 · V 4; con «Joseph Hegan», N 1 · E 3 (`CANJE`, Hegan, fajos) · V 5.
- **Y la nota de ¶1 no debe adelantar la palabra.** Hoy dice `… · CANJE PESO POR PESO` y entra con «Tus cuatrocientos», antes de
  que la voz diga «canje». Queda: `CÁLCULO NUESTRO SOBRE Q, N. 143 · VALES ≈ 40 % · BONOS CASI LA SUMA ESCRITA · PESO POR PESO`
  (91 car., 5,4 s; caben en 3,3 s de voz + 1,5 de pausa + 6 de respiro). Así la primera vez que se escribe `CANJE` coincide con la
  primera vez que se dice.
- **Rejilla (sin ver).** Esquema A (comparar): balanzas con centros en x 640 y 1280 (±64), misma y; el arco pasa por debajo, con
  `CANJE` centrado en x 960 y en la banda y 720 ±36; los fajos en x 640 / 1280 sobre esa misma banda. La nota de 18 px en la franja de
  datos 850–984, centrada en 960.
- **A quién afecta:** Animación, Constructor, Texto (tabla de s08). **Prioridad:** enseñar (concepto antes de usarse; la voz lo usa
  cinco veces después). **Bloquea:** no. **Medido** (tiempos), **sin ver** (posiciones).

### 3. «Suma escrita» igual que la voz (s08 ¶1 y s12 ¶2)

- **s08 ¶1, propuesta.** Además de la nota (nota 2), una llave sobre los dos `1 000` con `SUMA ESCRITA` (12 car., 0,7 s), que entra
  con «la misma suma escrita» (11 palabras, 5,3 s + 2,1 s de pausas). Es lo que pedía Enseñar en V0b («`1 000` escrito igual en los
  dos»): el término y la igualdad en el mismo objeto. N 1 · E 3 · V 3; con la nota, E 4. Si Dirección prefiere no sumar la llave,
  basta la nota de la nota 2: el término queda escrito igual que en la voz, pero a 18 px.
- **s12 ¶2.** `1860–1861 · «CASI A LA PAR»` → `1860–1861 · CASI LA SUMA ESCRITA` (32 car., 1,9 s), con `Q, P. 182` en 13 px; entra con
  «hacia mil ochocientos sesenta» (16,7 s de voz). La cita «casi a la par» sale de la pantalla: el espectador no conoce la expresión
  y la voz no la usa.
- **Desfase en el guion (observado).** La tabla «Piezas y anclas» de s12 (l. 515) todavía ancla en «casi por su **valor** escrito»,
  pero la voz dice «suma escrita» (cuarta nota, B4). Si el constructor busca esa ancla en la toma, no la encuentra. Es una tabla, no
  la voz: Texto lo corrige con las notas de V1 §6.
- **A quién afecta:** Texto, Constructor. **Prioridad:** enseñar (término fijo, CLAUDE §8). **Bloquea:** no. **Medido.**

### 4. `ESPECULADOR` (s03 ¶3): ya estaba en el plan; falta en la tira

- Ancla «el especulador»: 45 palabras, 21,5 s + 1,9 s de pausas; el rótulo (11 car.) se lee en 0,6 s. Tiza en la pizarrita
  `#4f5a43` (papel sobre pizarrita, 5,79:1), 34 px, en la misma columna que `DEUDA INTERNA` y `CONSOLIDAR`. Con «Si el reclamo era el
  tuyo» (≈ 4,7 s después) la cámara pasa al plano de las cuatro manos y `ESPECULADOR` queda al 70 % (salida de V1). La tira no lo
  muestra (Enseñar V1): hay que agregarlo en V3 del acto I. Sin cambio de voz. **Medido.**
- Enseñar vio dos figuras con chistera para el especulador (s03) y para «los que tienen los vales» (s06, s11). Si son la misma
  clase de gente, que sea la misma figura, y `ESPECULADOR` vuelve en s06 ¶2 sin texto nuevo (brilla la tiza). **Observado.**

### 5. NIVEL_EP1 A7 contra la nota de la pregunta (s01 ¶2 y ¶5, eco de s14 ¶5)

- **Qué pasa.** A7 (G11 de Gerson): «la oración importante (la cita central, las preguntas del expediente, el eco de la pregunta en
  el clímax) se dice sobre negro, centrada sobre 960 × 540, a pantalla completa y con letra grande (96 a 120 px) […] y después no
  vuelve a salir en la mesa». Mi plan de V1 (aceptado) pone las dos preguntas en una nota ocre de la franja de las promesas y el eco
  como recorrido que la hace brillar. Choca con A7 en dos cosas: el tamaño (34 px) y que la nota vuelve.
- **Propuesta, para que decida Dirección.** Las dos preguntas y la primera frase del eco, **sobre negro**, 96 px, centradas en
  960 × 540, en su forma corta de una línea: `¿CÓMO SE INFLÓ LA DEUDA?` (24 car.) y `¿CÓMO SE LE QUITA LA MANCHA A UNA DEUDA?` (40
  car.; a 96 px no cabe en una línea entre x 96 y 1824: dos renglones partidos por sentido, `¿CÓMO SE LE QUITA LA MANCHA` / `A UNA
  DEUDA?`). Duran lo que la voz: 7,6 s + 1,2 de pausa la primera; 4,3 s + 1,2 la segunda; en s14, 4,8 s hasta la pausa de 1 s. La
  franja conserva la nota ocre **con solo «?»** como objeto que se clava y brilla en el eco, sin volver a escribir la oración. Así A7
  se cumple y la franja sigue siendo el tablero que acumula (CLAUDE §8).
- **Voz:** no cambia. La voz ya da el tiempo (las pausas de 1,2 s y 1 s existen).
- **A quién afecta:** Dirección, Animación, Estructura (el eco es el clímax). **Prioridad:** emoción → enseñar. **Bloquea:** V3 de
  los actos I y V (regla de nivel Ep. 1); **no** la voz. **Observado** (regla) y **medido** (tiempos).

### 6. Topes con los cambios aceptados: siguen bajo el límite

- Cuenta de V1 con las cuatro palabras agregadas (medido sobre el guion): s03 no suma (`ESPECULADOR` ya estaba contado); s08 pasa de
  5 a **6** rótulos nuevos (`CANJE`; 7 si entra la llave `SUMA ESCRITA`) en 51 s: **7,1–8,2 por minuto**, al borde del tope de 8 y
  por encima del de 6 para ventanas de concepto (arbitraje 003). **Salida:** la llave reemplaza la nota de 18 px en vez de sumarse
  (la nota se queda solo con `CÁLCULO NUESTRO SOBRE Q, N. 143 · VALES ≈ 40 %`, 46 car.), o se alarga el respiro de +6 s (montaje,
  no voz). s12 no suma (cambia el texto). s14 pasa de 6 a 7 nuevos en 121 s (3,5 por minuto).
- En ningún cuadro entran más de 2 nuevos a la vez ni quedan más de 4 encendidos ni más de 6 visibles, con las salidas de V1 y las
  de las notas 1 y 2. **Medido** sobre el guion; **sin ver** en cuadros.
- **Rojo:** sigue en **11** (ninguna de las palabras nuevas es roja; `TABLA RASA` y `ABSUELTO` en tinta). Acto I 2 · II 3 · III 1 ·
  IV 1 · V 4. **Medido.**

### 7. Tamaños de letra: el motor no usa los del plan

- **Qué pasa (observado en el código).** El plan aceptado es 34 / 24 / 18 / 13 en el corcho y 46 / 34 / 24 en ventana
  (COMPOSICION §3.5). El motor dibuja la tira de flecha a **30 px** (`Flecha.tsx`, `fontSize: 30 * esc`), la nota a **30 px**
  (`Corcho.tsx`, `Nota`) y las cifras de la balanza a **46 px** (`Balanza.tsx`). En s08 eso daría 46 (balanza), 34 (Hegan), 30
  (`CANJE`), 24 (cargo) y 18 (nota): cinco cuerpos, y 30 junto a 34 son los «dos cuerpos casi iguales» del skill tipográfico. Lo
  mismo en cada plano con un rótulo de flecha (`PRESO`, `PLAZO OFICIAL`, `LO APRESA`…) junto a una cartulina de 34.
- **Propuesta.** En este episodio, `escalaRotulo` de la flecha a 34/30 (tira a 34) donde el rótulo es lo que la voz pide leer, o a
  24/30 donde se consulta; la nota de la pregunta a 34. Los planos de la Mesa (s08, s09 ¶2, s12, s14 ¶1) cuentan como ventana:
  46 / 34 / 24, más la nota de 18 cuando condiciona una cifra. Comprobar en V2 con `composicion_comprueba.py` sobre el acto III.
- **A quién afecta:** Constructor, Animación. **Prioridad:** imagen. **Bloquea:** V2 (el acto piloto se monta con esos
  componentes); no la voz. **Observado.**

### 8. Dos ocres para «dinero que se mueve»

- **Qué pasa.** V0b y V1 dicen «flecha `flujo` en ocre» y «arco ocre con borde de tinta», pensando en el ocre de la paleta
  `#c2a878`. La galería (`relaciones.ts`) define `flujo` con trazo `#7d5a12` y letra `#6a4c0f`. Son dos colores para lo mismo.
- **Medido:** trazo `#7d5a12` sobre papel 4,98:1 (pasa 3:1 como marca **sin** borde); sobre corcho 1,21:1 (falla). Ocre `#c2a878`
  sobre papel 1,82:1 (necesita borde de tinta). Letra de `flujo` sobre papel 6,27:1, pero **atenuada al 70 % sobre corcho, 4,01:1**:
  baja del 4,5 del texto normal (la de tinta queda en 7,09).
- **Propuesta.** Un solo color para el dinero que se mueve: el `flujo` de la galería `#7d5a12` (flechas de s02 y s12, arco del
  canje, rodeo de la mitad en s09), con contorno de papel de 2 px donde toque corcho (igual que el rojo). El ocre de la paleta queda
  para rellenos (la nota de la pregunta, tinta encima a 7,46:1). Todo rótulo que pueda quedar atenuado sobre corcho (`CANJE` en el
  cierre del acto III), con letra en tinta.
- **A quién afecta:** Constructor, Animación. **Prioridad:** imagen. **Bloquea:** no. **Medido.**

### 9. La nota de la pregunta es amarilla en disco

- **Observado:** `Nota` usa `imagenes/expediente/corcho/papeles/nota-amarilla.png`; el amarillo no está en la paleta del Ep. 3.
  La decisión de V0b la pone en ocre. **Propuesta:** teñirla por programa (multiplicar hacia `#c2a878` conservando la textura) y
  subir la variante a R2 con su manifiesto, en la sesión que monte el acto I. No hace falta fal.ai. Si la nota se queda solo con «?»
  (nota 5), el riesgo de contraste desaparece. **Bloquea:** no.

### 10. El hilo rojo del motor no es el rojo de la paleta

- **Observado / medido:** `Hilo` dibuja por defecto en `#a32a20`; la paleta y la flecha `dinero` usan `#b3261e` (entre sí 1,10:1: el
  ojo los ve iguales, pero son dos códigos). Sobre corcho el hilo da 1,05:1. Para el rojo 11 (hilo de González a *los consolidados*,
  s15) pasar `color = paleta.rojo` y contorno de papel de 2 px (papel sobre corcho 6,01:1). **Prioridad:** imagen. **Bloquea:** no.

### 11. Tipografía: familias del canal, por función

- **Observado** (`estilo/fuentes.ts`, ocho familias locales, sin Google Fonts). Asignación para las piezas nuevas, sin familia nueva:
  `TABLA RASA` y nombres en cartela, `fuente.imprenta` (versalitas IM Fell, «rótulos, encabezados, etiquetas»); fichas, tiras de
  flecha y notas, `fuente.maquina`; cifras de las balanzas y los fajos, `fuente.titulo` (como `Balanza.tsx`); la pregunta sobre negro
  (nota 5), `fuente.titulo` a 96 px, que es la del Ep. 1 para la cita; `ESPECULADOR` en la tiza de la pizarrita. **No usar**
  `fuente.afiche` (Oswald condensada) para ningún rótulo de lectura.
- Subtítulos: Gerson dijo «sin subtítulos todavía». La franja 984–1040 queda libre; ningún rótulo nuevo de esta nota baja de y 984.
  La familia sin remates para subtítulos (Source Sans 3, V0b) sigue sin estar en `public/compartido/fuentes`. **No bloquea.**

### 12. Lo que el guion congelado todavía dice distinto del plan (tablas, no voz)

- **Observado:** las correcciones de V1 §6 no están en el guion (está congelado): s01 «marca en rojo» (l. 95), s04 «Después, sin
  voz» del cálculo (l. 237), s07 «subrayada en rojo» (l. 353), s10 `AGIOTISTAS` (l. 448), s14 `LOS TENEDORES` (l. 576), `VIVANCO`
  (l. 579) y «se tacha» (l. 734), s15 `RATIFICADO EN LIMA…` (l. 621). Todas están en tablas o comentarios, que `voz_estimada.py` y
  `narracion.py` quitan. **No cambian la toma.** Texto las aplica cuando Dirección descongele, antes de V2/V3.
- `escenas.json` declara `texto-repite-voz` para `s00, s02, s04, s05, s06` (numeración de la v7). En la fusión van s01 (pregunta) y
  s06 (palabra del episodio); las palabras de concepto (`ESPECULADOR`, `CANJE`, `SUMA ESCRITA`, `TABLA RASA`) no piden excepción
  (CLAUDE §5, «concepto nuevo»). Lo rehace Constructor al pasar la fusión al motor.

---

## Checklist §13, en lo que toca a Pantalla

| Punto | Estado | Cómo |
|---|---|---|
| Cada concepto se presenta antes de usarse (en pantalla) | **Sí, con las notas 2 y 4** | `CANJE` coincide con la primera vez que se dice; `ESPECULADOR` con «el especulador»; `TABLA RASA` con «tabla rasa» |
| Cada sección cierra con una imagen que junta | Sí en el plan (V1 §0 n.º 2); **sin ver** | cierres sin pasar de 4 encendidas |
| El texto en pantalla no repite la narración (salvo la palabra clave) | Sí | V1 §3 sacó 15 rótulos que repetían; los cuatro nuevos son términos de concepto (CLAUDE §5) |
| Paleta sin salir de la declarada | Sí, con la excepción ya declarada | amarillo de la nota: teñir (nota 9); un ocre de flujo (nota 8) |
| Rojo solo para corrector y culpa | Sí: **11** | V1 §4; ninguna palabra nueva en rojo |
| Contraste del texto | Sí, salvo la letra de `flujo` atenuada sobre corcho (4,01:1) | nota 8 |
| Topes de saturación y rejilla | Sí en la cuenta; **sin ver** en cuadros | notas 1, 2, 6; rutina COMPOSICION §6 sobre el acto III en V2 |
| 2–3 tamaños por plano | **No en el motor** (30 px de flecha y nota) | nota 7 |
| NIVEL_EP1 A7 (oración importante en negro) | **No** en el plan de V1 | nota 5 |
| NIVEL_EP1 A8 (nada de rojo de adorno; medallones alineados) | Sí en el reparto; alineación **sin ver** | |

## Lo no cubierto

- No hay cuadros del motor: toda posición es propuesta sobre la rejilla, **sin ver**. La rutina (`rejilla_cuadros.py`,
  `composicion_comprueba.py`) se corre en V2 sobre el acto III.
- Los tiempos son estimados (0,478 s por palabra); la toma real mueve las anclas. Los rótulos justos se vuelven a medir con ella.
- Uniones de paneo: no son de Pantalla; sí pido que ningún rótulo quede **cruzando** una unión de imágenes vecinas en un paneo (el
  texto encima de un fantasma se lee doble).
