# Bug: la foto equivocada al salir de una ventana (Ep. 1 A6) — 2026-12-03

## Síntoma

Nota de Gerson sobre `out/ep1-a6.mp4`: «En el minuto 1:14, cuando se oscurecen las imágenes de las fotografías, aparece la foto
de Huancavelica en las dos fotos. […] No se carga la foto debida cuando se transiciona y cuando cambia de color.»

En el MP4, el cambio ocurre en el cuadro 2231 (1:14,37), el empalme s00 → s01. Hasta el cuadro 2230, la foto **«LAS CUENTAS DEL
INTERINO»** (`V_CUENTAS`) muestra su escenario vivo: la mesa con Vega y las tres cuentas. Desde el 2231, la misma foto, ya
atenuada, muestra **el valle de Huancavelica con «MERCURIO · AZOGUE»**, que es la imagen de `V_HUANCA` (la foto «HUANCAVELICA ·
1758», a su derecha). Así que hay dos fotos de Huancavelica en el corcho. La atenuación de §22.4 empieza en el mismo cuadro, y
por eso se vio como un fallo del oscurecido. Pero el oscurecido funciona bien: el fallo es la imagen.

## Causa raíz

No estaba en los datos. En `escenas.json` cada foto apunta a su propia imagen (`imagenes/aplanadas/V_CUENTAS.jpg`). Lo que estaba
mal era el **contenido de esas imágenes**: 16 de las 26 imágenes aplanadas eran copias de otra ventana.

`scripts/aplanar.mjs` guardaba la composición por escena (`comps[t.escena] ??= await selectComposition(...)`) y en cada ventana
cambiaba solo `inputProps` (la cámara dentro de esa ventana). En Remotion 4.0.539, `renderStill` dibuja con `composition.props`,
los props que resolvió `selectComposition` (`node_modules/@remotion/renderer/dist/render-still.js`, l. 390–393), y no con
`inputProps`. Por eso cada ventana que no era la primera de su escena se aplanó con la cámara de la primera, en su propio segundo.

## Casos (todo el episodio)

Para encontrarlos se compararon las 26 aplanadas en gris a 64 × 36. Cada ventana que no era la primera de su escena quedó como copia
de la primera, con una diferencia media de 0,01 a 3,7 sobre 255. Entre ventanas sanas, la diferencia es de 10 o más. Las 35 parejas
casi idénticas salen de estas 16 imágenes:

| Ventana (pie) | Escena donde se visita | Mostraba la imagen de | Se ve mal desde |
|---|---|---|---|
| V_CUENTAS (Las cuentas del interino) | s00 | V_HUANCA (Huancavelica) | **s01, 1:14,37** (confirmado en el MP4) |
| V_DISCURSO (El informe secreto) | s01 | V_QUITO | s02, 2:20,57 |
| V_CANETE (El cargo de virrey) | s02 | V_REMATE (Felipe IV, cargos del tesoro, «cargo venal») | s03, 3:37,00 (confirmado en 5:04) |
| V_PISCO, V_MADRID | s03 | V_LIMA | s04, 5:03,40 |
| V_REPARTO, V_MINA, V_JUICIO | s04 | V_PUEBLO (el tributo y la doble cuenta) | s05, 6:37,93 (confirmado en 6:39) |
| V_INGENIO, V_HORNO, V_FUNDICION, V_NOCHE, V_PLAYA, V_ROCA | s05 | V_BOCA (el almacén real de azogue) | s06, 9:05,33 (confirmado en 9:06) |
| V_ABOLIDO (1784 · Lo que se abolió) | s07 | V_CUZCO | s08, 12:44,17 (confirmado en 12:45) |
| V_PLAYA2 | s10 | V_LONDRES | nunca en el Ep. 1 (s10 es la última escena) |

En el Ep. 1, 15 fotos se ven mal. Cada una queda mal desde el empalme que sigue a su escena hasta el final del episodio, en todos
los cuadros en que la cámara la tiene a la vista. El empalme es el momento más visible, porque ahí la foto pasa del escenario vivo
a la imagen aplanada y empieza a atenuarse al mismo tiempo.

Fotos sanas, que eran la primera de su escena o la única: V_HUANCA, V_QUITO, V_REMATE, V_LIMA, V_PUEBLO, V_BOCA, V_CUZCO,
V_DERRUMBE, V_CUENTA y V_LONDRES.

## Corrección

1. `scripts/aplanar.mjs` crea una composición para cada ventana y ya no la guarda por escena. Antes de aplanar, comprueba que la
   composición resuelta tenga la cámara dentro de esa ventana (`inicio.x` y `inicio.y`). Si no la tiene, se detiene.
2. `node scripts/aplanar.mjs 005-la-plata-y-el-mercurio --solo <las 16>`: se volvieron a aplanar las 16 imágenes
   (en `public/videos/005-…/imagenes/aplanadas/`, que está fuera de git). Las otras 10 quedaron como estaban. Las imágenes
   anteriores están respaldadas en el scratchpad de la sesión, que no es durable.
3. Nueva comprobación del constructor: `riel_motor.aplanadas_repetidas()`, que llama `escribe_aplanar()`. Si dos ventanas tienen
   imágenes aplanadas casi iguales, el constructor **falla**. El umbral es una diferencia media menor de 8/255 cuando los fondos
   son distintos, y menor de 1/255 cuando el fondo es el mismo (por ejemplo, V_PLAYA y V_PLAYA2 difieren 4,75 y las dos están
   bien). Para eso, `out/aplanar-<video>.json` anota también el fondo de cada ventana. Con las imágenes de antes, la comprobación
   da 35 errores; con las nuevas, ninguno.
4. `escenas.json` no cambió: el constructor lo regeneró idéntico, byte a byte.

## Cómo se comprobó

- Cuadros del MP4 desde 1:12 hasta 1:18, uno de cada tres, y cuadros sueltos 2230 y 2233: el cambio está en el empalme s00 → s01.
- Las 26 aplanadas, antes y después, en hojas de contacto. Antes había 10 imágenes distintas; ahora hay 26.
- Cuadros sueltos con `node scripts/cuadros_episodio.mjs 005-la-plata-y-el-mercurio out/cuadros/bug-fotos/despues 1 --escala 0.5
  --n 75,304,399,546,765 --reusar`, comparados con el mismo segundo del MP4 (`out/cuadros/bug-fotos/par_tNNNN.jpg`: a la izquierda
  el A6, a la derecha la corrección). En 1:15, 5:04, 6:39, 9:06 y 12:45 cada foto muestra ahora su propia ventana.
- `npm run typecheck`, `npm run reglas` y `npx tsx scripts/validar.ts 005-la-plata-y-el-mercurio` pasan. El constructor corre sin
  errores.

## Ep. 2 (`002-saqueo-patriota`), solo anotado

En sus datos **no tiene este fallo**. Ninguna de sus 19 ventanas usa imágenes aplanadas: su `escenas.json` es anterior a §22.7 y su
constructor no llama a `escribe_aplanar`. Al salir de una ventana, la foto queda con su fondo desnudo, que es el comportamiento
viejo de la «foto vacía». Cada ventana conserva su propio fondo en todas las escenas. Hay dos cosas que vigilar:
- Dos parejas comparten fondo y, sin capas, se verán iguales en el corcho: V_BANCO y V_MITAD (`casa-bancaria-noche.jpg`), y V_ISLAS
  y V_CONSIG (`islas-guaneras.jpg`). Es el mismo síntoma por otra causa, y desaparece cuando el Ep. 2 pase a usar aplanadas.
- `EP1/V_PLAYA2` y `EP1/V_LONDRES` vienen del Ep. 1. Si el Ep. 2 usa algún día `aplanadas/V_PLAYA2.jpg`, ahora la imagen está bien;
  antes era una copia de V_LONDRES.

## Qué queda

- No se renderizó video (está prohibido). Falta ver el A6 corregido en movimiento: el empalme y la atenuación de las 15 fotos,
  sobre todo el corte de cada escena (1:14,37 · 2:20,57 · 3:37,00 · 5:03,40 · 6:37,93 · 9:05,33 · 12:44,17). Los cuadros sueltos
  muestran la imagen correcta, pero no el paso de un cuadro a otro.
- Falta subir las 16 aplanadas nuevas a R2 si se suben las aplanadas: hoy no están en `recursos/manifiesto.json`. Un render en
  la CI sin ellas haría fallar el constructor por falta de imagen; no mostraría una imagen vieja.
- La aplanada se toma en `b − 0,12 s` de su escena, y el último cuadro vivo de la ventana es el del final de la escena. Si entre
  esos dos momentos cambia algo en la ventana (un cartel que sale, la cámara de la mesa), el empalme dará un salto pequeño. Ese
  salto no es este fallo y no se midió.
