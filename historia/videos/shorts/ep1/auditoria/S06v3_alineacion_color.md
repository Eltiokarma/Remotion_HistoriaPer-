# S6 v3 · auditoría de alineación, composición y color

2026-12-11, sin render ni git. 40 cuadros de `out/shorts/ep1_S06_v3.mp4` (cada 2 s; seis a tamaño real), hoja de contactos y
guion v3 §3. Skills: `alineacion-visual`, `teoria-del-color`, `estructura-visual-motion`. `rejilla_cuadros.py` y
`composicion_comprueba.py` asumen 1920 × 1080: se midió a mano con PIL. Papel **entregado: #E0D7C7** (no el #ede4d3 de
`paleta.ts`); todo contraste es contra él.

**Veredicto.** ¿Se **entiende**? A medias. ¿Se **siente**? No. Dominante: escala y encuadre. Dibujos chicos en una banda de 760 px pegada arriba, **26 % del
cuadro (y 1420–1920) siempre vacío**, texto chico y gris. Por eso «parece boceto».

## 1. Por cuadro clave

| Cuadro | Qué se agrupa / referencia | Qué falla (medido) | Regla | Arreglo |
|---|---|---|---|---|
| **c 0 portada** | Piña, etiqueta «del rey» y pregunta sobre el eje x 540. Ficha y riel sobre el borde x 96 | El mejor cuadro. Bajo y 1380, nada | Una sola referencia por grupo; ocupación | Subir el grupo 60 px (piña y 500–1020, pregunta 1080–1240) y dejar el subtítulo en 1336 |
| **A · cerro (t 6–12 s)** | Mina, caño y almacén en x 97–530 | Mitad derecha vacía (solo un fantasma a ~1,3:1). Mina **180 px (17 % del ancho)**, almacén 125 px (≈ 7 mm en el celular) | Equilibrio; un solo dominante | `s` de 1 → **1,4** (la mina queda en ≈ 250 px), con el grupo centrado en la columna 2–3 (x 312–720) |
| **«despojo» (t 10 s)** | El rótulo va en una placa encima del caño | La placa tapa la dentada que nombra | Si el rótulo tapa el detalle, va afuera con una guía [§11] | Placa 24 px sobre el caño (y ≤ 500) con línea guía de 2 px |
| **B · horno (t 18–30 s)** | Rótulos apilados en x 96; objeto en x 640–910 | **≥ 330 px** entre rótulo y objeto: la proximidad no los une. Placas en x 82, texto en 96, regla en 65: **tres líneas casi alineadas**. Fantasmas de la molienda a ~1,1:1 | Proximidad relativa; «o iguales o claramente distintos» | Cada rótulo a 24 px de su parte, a su altura. Placa a 12 px del texto (84/96), un solo borde. Fantasmas a α 0 al salir |
| **C · camino (t 34–50 s)** | Recua, barra, «QUINTO REAL» y venta | Horno cortado en x 0–160, renglones hasta x 1079 (bajo los botones), **5 textos a la vez** más el subtítulo (tope: 4), «Quiroz, p. 129 (n. 2)» pisa la mula y la barra de «venta» entra en la placa de «prohibido…» | Nada relevante toca el borde; tope de piezas | Encuadre con el bbox relevante en x 96–936 (el horno, entero o fuera: borde derecho ≤ −40). La cita va bajo su rótulo a 8 px, con 24 px libres alrededor de la mula. «venta» y «prohibido» no deben tocarse (24 px) |
| **Subtítulo t 46 s** | — | Dice «ANTES DE **QUITARLA**»; la voz y el rótulo dicen «quintarla» | El texto en pantalla repite exacto | Corregir la palabra en `voz_palabras` y en el subtítulo |
| **E · desvío (t 52–62 s)** | Piña sin sello, fardo y caseta | Almacén cortado en x 0–140. **Citas huérfanas** arriba («según Ulloa · Quiroz, p. 86 / p. 84») sin su rótulo. «Quiroz, pp. 92-93» en gris a **2,28:1** | Una cita sin rótulo no se agrupa con nada | Cada cita sale con su rótulo, o no sale. El gris de cita pasa a #453C2E (7,6:1), como la otra |
| **Golpe G (t 70–74 s)** | Los dos círculos rojos y el velo | El velo muestra el **rectángulo de la banda** (bordes en y 500 y 1260). «PERDÍA DOS VECES» queda a **1,35:1**. Dentro de los círculos el objeto no se lee; objetos de 60–120 px | La frase del golpe manda; un marco sin significado no se ve | Velo sin borde (degradado de 80 px o pantalla completa) y **nunca sobre el subtítulo**. Los círculos 16 px fuera del contorno del objeto, con el objeto en tinta plena dentro. En G, solo los dos lugares de la pérdida a α 1 y el resto a α 0,35 |
| **Bucle (t 76–78 s)** | Igual que c 0 | «para otros» queda colgado bajo la etiqueta, en x 1255 de la hoja, sin compartir borde | El reemplazo hereda la referencia | «para otros» sobre la misma línea base de «del rey», con el mismo borde izquierdo |

**Fijo:** la regla del papel en **x 65** (1,29:1) no coincide con nada (el contenido va en 96): pasa a **x 32** o se quita.
Riel y folio (y 190–260) están bajo las pestañas de TikTok: bajan a **y 216–276**.

## 2. Escala y ocupación

- Bbox del mundo: **15–38 %** del cuadro. Vacíos constantes: **y 1420–1920** (26 %), **y 0–180** (9 %), y el libro, 56 s con
  dos renglones vacíos. La interfaz tapa desde ≈ y 1500: sobran **80 px**.
- Regla: en cercanía, **objeto principal ≥ 350 px** de ancho (2 columnas); en G, nada nombrado bajo 120 px.
- La foja apaisada (1840 × 1480) desperdicia el alto en G; rearmada en **1700 × 1600**, G entra con s ≈ 0,51 y llena el alto.

## 3. Jerarquía

Un dominante solo en c 0 y c 958 (la piña). En A, C y G compiten 3–4 objetos de igual peso y el ojo cae en el subtítulo (lo
más oscuro y grande). El subtítulo centrado en 540 y lo demás en 96 se admite; el centro del área segura es **516**.

## 4. Texto en el celular (6,1″, 1080 px ≈ 64 mm → 0,059 mm/px)

| Pieza | Cuerpo | Altura x / versal en el teléfono | Veredicto |
|---|---|---|---|
| Subtítulo | 64 px (versal 52) | 3,1 mm | OK |
| Rótulo | 48 px (x ≈ 19) | 1,1 mm | chico → **56 px** |
| Cita | 36 px (x ≈ 14) | 0,85 mm | límite → **40 px**, sin gris |
| Riel | 34 px | 0,8 mm | admitido como marco, pero **36** |

## 5. Color (WCAG contra #E0D7C7)

| Uso | Color entregado | Razón | Regla | Arreglo |
|---|---|---|---|---|
| Subtítulo dicho | #251E14 | 11,55 | — | — |
| **Subtítulo por decir** | #968D7F | **2,29 ✗** | 4,5 en texto normal | **#625A4C (4,77)** |
| Subtítulo atenuado (t 46) | #7D7468 | 3,22 ✗ | idem | #625A4C, o fundido solo durante 6 cuadros |
| Subtítulo bajo velo | #C2BAA9 | **1,35 ✗** | idem | fuera del velo |
| Cita gris | #968E7E | 2,28 ✗ | idem | #453C2E (7,6) |
| Rojo libro (#b3261e) | #A42320 | 4,58–5,18 | margen mínimo | OK; no ponerlo bajo un velo |
| Rojo del subtítulo («DOS», «QUINTO») | #742918 | 7,10 | mismo significado → mismo color | Unificar con #b3261e (o declararlo almagre y no usarlo como corrector) |
| Despojo (dentada) | #4D1C2A | 9,71 | 4.º cálido oscuro; en protan está a 0,055 de la tinta | Rótulo obligatorio (ya lo tiene); no usarlo en texto |
| Ocre (#7d5a12) | #7A5B1A | 4,40–4,46 | 3:1 en marcas; < 4,5 en texto | Solo trazo de ≥ 6 px; texto ocre en #6a4c0f (5,55) |
| Ocre en el fuego (t 14–30) | idem | — | el ocre significa flujo | Fuego en tinta con relleno papel oscuro, o declararlo |
| Punteado del libro | #796F5D | 3,42 | 3:1 en marcas | OK |
| Fantasmas, camino en A | ~1,1–1,3 | — | ruido | α 0, o ≥ 3:1 si cuentan |

**Áreas:** ~90 % papel, < 10 % tinta, < 1 % rojo: el rojo del libro (y 375) salta lejos de la acción. Con la escala nueva,
tinta al **15–20 %** y el rojo junto a lo que se pierde.

## 6. REJILLA 9:16 de los shorts (valores exactos)

| Elemento | Valor |
|---|---|
| Lienzo | 1080 × 1920 |
| **Zona de interfaz (vacía de lo indispensable)** | arriba y < 216 · abajo y > 1500 · derecha x > 936 (botones, y 900–1700) · izquierda x < 72 |
| Área segura | **x 96–936 (840) × y 216–1500** · eje vertical **x 516** |
| Columnas | 4 × **192** con medianil 24: **96–288 · 312–504 · 528–720 · 744–936** |
| Líneas horizontales (tercios del área) | y **644** y **1072**; centro del mundo **y 888** |
| Bandas | cabecera 216–276 (riel x 96–620, folio con su borde derecho en 936) · libro: renglones en y **376** y **440**, línea x 150–936 · **mundo 480–1296** (816 px; centro 516, 888) · subtítulo **1320–1480** (2 líneas de 64 px, x 120–912, centrado en 516) |
| Separación | dentro de un grupo ≤ 16 px; entre grupos ≥ 48; rótulo a su objeto 24 |
| Regla del papel | x 32 (o ninguna) |
| Tolerancia | ≤ 6 px es la misma línea; 8–48 está prohibido; ≥ 64 es otra línea |
| Cuerpos | subtítulo 64 · rótulo 56 · cita 40 · riel 36 · palabra clave ≤ 840 de ancho |
| Escala | objeto principal ≥ 350 px de ancho en cercanía; ≥ 120 px en G |
| Texto a la vez | ≤ 4, con el subtítulo |

## 7. Lista de verificación (por cuadro, cada 2 s)

1. Nada indispensable fuera de x 96–936 × y 216–1500. Ningún objeto relevante cortado por el borde ni por el clip de la banda.
2. Cada borde izquierdo en 96 o en el borde de una columna (312/528/744), con ≤ 6 px de error; ninguno «casi».
3. Cada rótulo a ≤ 24 px de lo que nombra; ninguna cita sin su rótulo; ningún rótulo sobre la marca que nombra.
4. ≤ 4 textos a la vez; un solo dominante por plano.
5. Objeto principal ≥ 350 px; tinta ≥ 15 % del cuadro en las cercanías.
6. Todo texto ≥ 4,5:1 sobre el papel **entregado** (#E0D7C7), también el subtítulo por decir; marcas ≥ 3:1.
7. Un rojo (#b3261e) solo para culpa y corrector; ocre solo para flujo; nada bajo un velo que tenga borde visible.
8. Subtítulo idéntico a la voz (ojo con «quitarla»).
9. Ver a 360 px de ancho y en gris; que alguien sin contexto señale «qué va con qué».
