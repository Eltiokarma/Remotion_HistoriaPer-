# Auditoría de composición del animatic A5 · Ep. 1, La plata y el mercurio

3 de diciembre de 2026. Pedido de Gerson (DIRECCION_EXPEDIENTE §21): «en la mayoría de los cuadros, carteles, flechas, fotos,
medallones y objetos se aplastan y se obstruyen». Hecha con los skills `estructura-visual-motion` (Block / Shaw) y
`teoria-del-color` (Rhyne), sobre `out/ep1-a5.mp4` (18:16, 32 888 cuadros).

## Veredicto

- **¿Se entiende?** A medias. La voz y el orden de las piezas están bien (el A5 arregló las anclas); lo que falla es que, en 7 de
  cada 10 cuadros, lo que hay que leer está tapado, cortado o pegado a otra cosa.
- **¿Se siente?** A medias. Todo está al mismo volumen: lo viejo y lo nuevo, el dato y su fuente. Sin jerarquía no hay acento.
- **Diagnóstico en una frase:** el tablero no tiene sistema de composición: cada posición está escrita a mano, las cajas se
  calculaban por número de letras y el motor solo avisaba. Es un problema de la capa de **composición** (masas y espacio), no de
  acabado: no se corrige cuadro por cuadro.

## Cómo se midió

- Un cuadro cada 3 s del MP4 (365 cuadros, `out/cuadros/a6/antes/t0001…t0365.jpg`; el cuadro n es el segundo 3 n), en 19 hojas
  de 4 × 5 (`out/cuadros/a6/hojas-antes/`). Se miraron todas.
- Cada cuadro se clasificó a ojo con 13 códigos (un cuadro puede tener varios). La clasificación completa, cuadro por cuadro,
  está en `out/ep1-a6/auditoria_antes.py` (y su `.json`), para repetir el conteo con el mismo criterio después.
- Pruebas de control del skill: ver chico (las hojas a 480 px: masas), escala de grises (valor), sin sonido. **Pendiente:** la
  prueba con otra persona (qué pasó, cuándo lo entendió).

## Conteo (365 cuadros)

**257 cuadros (70 %) tienen al menos una falla.** Por tipo:

| Falla | Cuadros | % |
|---|---:|---:|
| Pieza con texto o cara cortada por el borde del cuadro | 171 | 47 |
| Solape de cajas (dos carteles, cartel y foto, foto y foto) | 145 | 40 |
| Falta de aire (cartel pegado al riel, al borde o a otra caja) | 109 | 30 |
| Jerarquía plana (todo al mismo tamaño y valor) | 49 | 13 |
| Demasiados elementos a la vez | 47 | 13 |
| Texto u objeto sobre una imagen ocupada o sobre una cara | 29 | 8 |
| Flecha que cruza un cartel o una cara | 28 | 8 |
| Contraste insuficiente (texto ocre sin cartela sobre madera o cielo) | 15 | 4 |
| Cuadro vacío (sin sujeto) | 8 | 2 |
| Alineación casual | 7 | 2 |
| Foto vacía en el corcho (la ventana ya visitada, solo con su fondo) | 7 | 2 |
| Competencia de color (dos acentos) | 4 | 1 |
| Rótulo lejos de lo que nombra | 0 | 0 |

Por escena (cuadros con falla / cuadros): s00 7/25 · s01 15/22 · s02 16/26 · s03 18/29 · s04 23/31 · s05 39/49 · s06 38/44 ·
s07 25/29 · s08 34/43 · s09 13/23 · s10 34/44. Las peores son las del corcho cargado (s05–s08, s10).

## Los 15 peores cuadros

| Tiempo | Cuadro | Qué falla |
|---|---|---|
| 1:06 | #22 | demasiados elementos · pieza cortada · solape · sin aire · jerarquía plana |
| 4:03 | #81 | demasiados elementos · pieza cortada · solape · foto vacía · jerarquía plana |
| 4:27 | #89 | texto sobre imagen ocupada · solape · sin aire (carteles de la ventana pegados al riel) |
| 4:36 | #92 | solape · pieza cortada · flecha que cruza · demasiados elementos · jerarquía plana |
| 6:00 | #120 | solape · pieza cortada · sin aire · texto sobre imagen |
| 6:27 | #129 | demasiados elementos · solape · pieza cortada · flecha que cruza · sin aire · jerarquía plana |
| 8:54 | #178 | solape · pieza cortada · sin aire |
| 9:21 | #187 | solape · texto sobre cara · pieza cortada · flecha que cruza · demasiados elementos |
| 9:57 | #199 | demasiados elementos · pieza cortada · flecha que cruza · solape |
| 10:48 | #216 | demasiados elementos · solape · pieza cortada · flecha que cruza · jerarquía plana |
| 12:00 | #240 | solape · pieza cortada · sin aire · demasiados elementos |
| 12:45 | #255 | foto vacía · pieza cortada · solape |
| 13:24 | #268 | demasiados elementos · solape · pieza cortada · sin aire |
| 16:48 | #336 | demasiados elementos · solape · flecha que cruza · jerarquía plana · pieza cortada |
| 17:42 | #354 | demasiados elementos · pieza cortada · solape |

Antes y después de estos 15, en `out/cuadros/a6-antes-despues.jpg`.

## Diagnóstico de raíz

Orden de la jerarquía de corrección del skill: función → masas → espacio → direcciones → acabado. Las causas están en el motor,
no en los cuadros.

**1 · Posiciones a mano, sin colocador (solape, 40 %).** Cada `S.pz(...)` de `animatic_escenas.py` lleva un `dx` y una `y`
escritos a ojo, y el motor los clava tal cual. Nada comprueba que el sitio esté libre. En un corcho que acumula 133 piezas, la
pieza 60 cae encima de la 12.

**2 · Las cajas no se medían (solape y sin aire).** `riel_motor.caja` y `riel_comprueba.caja_texto` calculaban el ancho por
número de letras (0,56–0,62 × tamaño). Dos errores grandes: la cartela de un texto de ventana mide lo que su caja (`w`, por
defecto 1500 px), no lo que su texto, así que una cartela corta ocupaba una barra de lado a lado; y el pie de una foto va a
18 px como mínimo sin partirse, así que «INTENDENTES Y SUBDELEGADOS» se salía de su foto de 190 px. Con cajas falsas, la
comprobación de §20 daba 3 avisos donde el ojo ve 145 cuadros con solapes.

**3 · Sin zonas ni retícula en las ventanas (sin aire, 30 %).** Los títulos iban a y = 165 con el riel de cuadro terminando en
104: 3 px de aire con la cartela. Las líneas de fuente iban a y = 1040, encima de los rótulos de franja inferior. No había
margen lateral ni módulo: cada cartel se alineaba con nada.

**4 · El encuadre mira solo lo nombrado (pieza cortada, 47 %).** `encuadre` ajusta la cámara a las cajas de los ids que nombra
la voz, con la cinta forzada arriba. El vecino que no se nombró queda cortado por el borde: medio retrato, media ficha. Es la
falla más frecuente. (Block: un borde que corta una cara o un texto crea un punto de tensión que el plano no pidió.)

**5 · Sin presupuesto de atención (demasiados elementos y jerarquía plana, 13 % cada una).** Lo viejo queda con el mismo valor
y la misma saturación que lo que se acaba de nombrar. Block: si todo está enfatizado, se pierde la capacidad de enfatizar; la
afinidad es lo que hace que una diferencia importe. Y la tipografía tenía tamaños 22, 24, 26, 27, 28, 30, 32, 34, 40, 46… sin
niveles.

**6 · Flechas sin ruta (8 %).** Siempre de borde a borde, con la curva del tipo y el rótulo al medio y del lado fijo. Si en el
medio hay una ficha, la cruza; si las dos piezas están a 30 px, el rótulo de 450 px cae sobre las dos.

**7 · Utilería sin sitio reservado (texto u objeto sobre cara, 8 %).** La reja, los fajos, la gorra y los sellos se pegan a una
foto después de clavada, y nadie le guardó lugar.

**8 · Color y valor (`teoria-del-color`: se mide el par real, con su transparencia).**

| Par (texto sobre fondo entregado) | Contraste | Mínimo |
|---|---:|---:|
| Ocre `#c2a878` sin cartela sobre madera media `#786450` (0:54, 2:45, 3:03, 15:27) | 2,45:1 | 4,5:1 |
| Papel `#ede4d3` sin cartela sobre madera media | 4,45:1 | 4,5:1 |
| Papel sin cartela sobre un escenario claro `#c8beaa` | 1,46:1 | 4,5:1 |
| Ocre sobre la cartela al 78 % (`rgba(20,16,12,.78)`), cartela sobre blanco | 4,18:1 | 4,5:1 |
| Ocre sobre la cartela al 86 %, cartela sobre blanco | 5,60:1 | 4,5:1 |
| Papel sobre la cartela al 86 %, cartela sobre blanco | 10,16:1 | 4,5:1 |
| Rojo `#b3261e` sobre la cartela (cualquier fondo) | 1,5–2,6:1 | 4,5:1 |
| Tinta `#231a12` sobre el papel de una ficha `#f1eadb` | 14,28:1 | 4,5:1 |

  - La cartela translúcida al 78 % no garantiza el ocre: sobre un cielo claro queda en 4,18:1. Al 86 % pasa en el peor caso.
  - El rojo nunca puede ser color de texto sobre la cartela oscura (1,5–2,6:1). Sirve de filete, subrayado o tacha.
  - **El rojo estaba gastado:** todas las etiquetas de objeto de una ventana llevan un filete rojo de 4 px (`Etiqueta` de la
    Mesa), y varias tiras, filetes almagre. Con rojo en cada etiqueta, el rojo del corrector deja de significar (CLAUDE.md §1.3).
  - Los escenarios tenían el mismo contraste y saturación que los carteles encima: figura y fondo en el mismo plano de valor.

**9 · Fotos vacías (2 %).** Al salir de una ventana, `_quieta` dejaba solo su capa `fondo`: la foto clavada mostraba un paisaje
sin nada de lo que se vio adentro (3:13, 12:48, 16:04).

**10 · Saltos en los empalmes.** Medido con `scripts/empalmes.py`: en los 10 empalmes entre escenas la posición y la escala de
la cámara coinciden, pero la **deriva** (el vaivén lento del punto de fuga y del giro) usa el reloj de la escena y vuelve a
empezar en cada corte: saltos de hasta 2,85° de giro y 129 px de fuga. Además, 5 tomas interrumpidas antes de 0,6 s (tirones).

## Lo que funciona (no romper)

- Las anclas de voz: nada entra antes de ser nombrado (203 anclas).
- La cinta arriba y el riel de cuadro; los viajes por el riel.
- Las ventanas como escenario; los fondos vivos; las mascotas.
- Los dos bandos (almagre y añil) y la galería de flechas por tipo.

## Qué se hizo

El sistema está en `scripts/riel_compone.py`, lo hace cumplir `scripts/riel_motor.py` y queda escrito en
`../DIRECCION_EXPEDIENTE.md` §22. El resultado, con el mismo conteo, en `revision_A6_2026-12-03.md`.
