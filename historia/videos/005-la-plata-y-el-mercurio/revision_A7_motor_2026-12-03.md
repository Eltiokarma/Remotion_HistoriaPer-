# Revisión A7 · motor: sellos, texto y riel con memoria (3 de diciembre de 2026)

Encargo aprobado por Gerson a partir de `auditoria_texto_sellos_2026-12-03.md` (§5, §6.1–§6.9) y de las notas de
`DIRECCION_EXPEDIENTE.md` §23.6. Lo construido es regla del motor y vale para todos los episodios. La norma corta quedó en
`DIRECCION_EXPEDIENTE.md` §24. No se renderizó ningún MP4: solo cuadros sueltos con `renderStill` a 1920 × 1080.

## 1. Qué quedó construido

### A. Sellos

| Pedido | Estado | Dónde |
|---|---|---|
| Parche de papel, en la franja del pie, encima de la utilería, sin atenuarse con la pieza | hecho | `Acta.tsx` (`SelloCae`, `SelloTinta`), `Riel/Escena.tsx` (`capaSello`, capa hermana fuera de los filtros) |
| Letra ≥ 28 px de pantalla al caer | hecho; el constructor ensancha el sello o falla | `riel_motor.py` (`_sellos_legibles`), `riel_compone.py` (`sello_letra`) |
| Cuatro clases por forma, tinta negra; rojo solo IMPUNE | hecho | `Acta.tsx` (`ENTINTADO`, `Forma`, `Banderin`), `selloDe` devuelve `{texto, clase}` |
| Las escenas dejan de pasar `tono` | hecho: un `tono` en el constructor es error | `riel_motor.py` (`_sello`), `animatic_escenas.py` |
| La tinta se asienta (parche 2 cuadros antes; la opacidad sube tras el contacto) | hecho | `Acta.tsx` (`caidaSello`) |

### B. Texto

| Pedido | Estado | Dónde |
|---|---|---|
| Cifras alineadas | hecho (Playfair 600 + `lining-nums`, probado en Chrome) | `components/texto/Cifras.tsx`, Mesa, Riel, Linea; `riel_compone.ancho_texto` |
| Nivel 3 a 26 px, Plex Mono SemiBold, `#4f3c22` sobre papel | hecho | `Riel/Escena.tsx`, `Linea.tsx`, `Mesa/Escena.tsx` (etiqueta l2), `riel_compone.py` |
| `riel_comprueba` mide el contraste también atenuado | hecho | `riel_compone.contraste_pieza`, `riel_comprueba.py` |
| Entrada por tipo de dato; lectura desde el fin de la entrada | hecho | `Mesa/Escena.tsx` (`ENTRADA`), `riel_compone.clase_texto/entrada_dura`, `riel_comprueba.py` |
| La fecha espera al cursor y entra desde su lado | hecho | `riel_motor._fechas_al_cursor` |
| Cifras que nunca cuentan desde cero | hecho: ninguna clase cuenta; la cifra asienta 2 px | `Mesa/Escena.tsx` |
| Un énfasis por cartel; apagado suave ≥ 4,5:1 | hecho; el constructor mide el apagado | `Mesa/Escena.tsx`, `riel_compone.contraste_apagado` |
| Correcciones sueltas de §6.9 | hecho (SIN BANDO, ACUSADO, favor, flujo; el cursor no se toca) | `Riel/Escena.tsx`, `relaciones.ts`, `Flecha.tsx` |
| Familias por nivel (§6.8) | descartada por Gerson el 3 dic: las cifras en letra de máquina pierden peso; la bandera se quitó | — |

### C. Riel con memoria

| Pedido | Estado |
|---|---|
| Las dos fechas anteriores ya dichas por la voz, más apagadas | hecho: cuña hueca y pestaña al 75 %, en el riel del corcho (`MemoriaMundo`) y en el de cuadro (`RielCuadro`) |
| Distancia entre marcas cuando se declara | hecho: `S.cuenta(desde, hasta, ancla=…)`, texto calculado de `linea.json` |
| Nunca una fecha antes de que la voz la nombre | hecho: solo deja memoria un año dicho en palabras dentro de la frase del ancla, desde ese segundo; una cuenta con una fecha no dicha es error |
| `desde_hito` opcional | hecho como `S.cuenta(desde, …)`; sin `hasta`, cuenta hasta la última fecha dicha |
| No chocar con el título de tramo ni con los rótulos | hecho: las pestañas se corren hacia afuera y conservan el orden; la que no cabe no se dibuja |
| Ep. 1: Quito 1735 → Huancavelica 1758 | hecho en s01: «1758 · 23 AÑOS», entra a los 8,0 s y sale cuando la voz dice 1749 |
| Ep. 1: Amat 1776 → ejecución de Túpac Amaru 1781 | **no se pudo**: la voz nunca dice 1776, `linea.json` no tiene hito de 1781 y `fuentes.md` prohíbe escribir 1781. Se puso en su lugar 1780 → 1784 («1780 · 4 AÑOS», s07, a los 55,2 s), con fechas dichas y con fuente |

## 2. Cambios en `animatic_escenas.py` (línea a línea, sin reordenar)

- Sellos sin `tono`: CASTELL, ULLOA2, GUIRIOR, AMAT_R, EMPLEADOS, PEZUELA. ALASTA_PRESO y TUPAC con `"clase": "represalia"`.
  Las tuplas de las actas (`sello=("…", "gris")`) quedan como estaban: el motor ignora el tono; la de la cola de s06 no se
  tocó y sale óvalo por el bando de Ulloa.
- `enfasis=` en 13 carteles: ENDEUDADO, 25 %, EXORBITANTES, SOBORNO, RECUPERA, NO, QUINTO REAL, QUINTAR, PROHIBIDO,
  SIN QUINTO, DESPÓTICA, SIGUIÓ, 59 %.
- Dos `S.cuenta` (s01 y s07).
- Dos planos, por los sellos: el de CASTELL pasa a mirar solo su foto (`emax` 1,2; antes la cámara quedaba en 0,88 y la
  letra en 19,6 px), y uno nuevo en s07 sobre TUPAC y TRADICION cuando cae su sello (la cámara estaba a 0,60: 19,1 px).
- Una fuente: «Q, P. 94» de s03 entra 0,15 s antes, porque ahora la lectura cuenta desde el fin de la entrada y quedaba
  en 1,9 s de 2,0.

El constructor del Ep. 1 termina **sin errores** (4 avisos de lectura que ya estaban). `npm run typecheck` y
`npm run reglas` pasan; `validar.ts` de 005 y de 002, sin errores.

## 3. Contraste, antes y después

**Sellos.** Antes: tabla de §5 de la auditoría. Después: medido en el cuadro (la tinta es el 3 % más oscuro de la caja
del sello; el parche, el 60–80 % más claro) y calculado (parche 0,88 sobre el fondo; tinta multiplicada a 0,92).

| Sello | Antes | Después, medido | Después, calculado | Letra en pantalla |
|---|---|---|---|---|
| SEPARADO DEL CARGO (Castelldosrius) | 3,66, tapado por la utilería | 5,52 (en ese cuadro la luz del foco oscurece todo el corcho: el parche se lee `#9b9180`) | 11,0 | 19,6 → 28 px (cámara 1,05; sello 1,1 × la foto) |
| ACUSADO (Ulloa) | 2,99, rojo sobre la cara | 9,94 | 11,2 | ≥ 28 |
| PRESO (Alasta) | 1,27, invisible | no medido en el cuadro | 10,2 | ≥ 28 |
| APRESADO Y EJECUTADO (Túpac Amaru) | 2,54 | 7,36 | 11,0 | 19,1 → ≥ 28 (plano nuevo) |
| ABSUELTO (Guirior) | 4,21, en azul | 11,22 | 11,0 | ≥ 28 |
| SIN PENA REGISTRADA (Amat) | 2,62 | 7,07 (hueco, tinta al 80 %) | 7,7 | ≥ 28 |
| PRESOS Y SIN BIENES (empleados) | 2,45 en el corcho | 9,67 | 10,7 | ≥ 28 |
| DEPUESTO (Pezuela) | 2,94; atenuado 2,12 | 6,48 | 10,8; el sello ya no se atenúa | ≥ 28 |

El rojo IMPUNE sobre su parche da 4,86–4,94 calculado: pasa, con poco margen. Ningún sello del Ep. 1 es IMPUNE.

**Letra chica.**

| Qué | Antes | Después |
|---|---|---|
| `sub` de tira y ficha sobre papel | `#6b5332`: 6,03; atenuado 4,67 | `#4f3c22`: 8,76; atenuado 6,07 |
| Cabecera SIN BANDO | 3,67 | 6,95; atenuada 5,20 |
| Cabecera DENUNCIÓ, atenuada | — | 4,64 (la más justa de las piezas) |
| Rótulo «favor» / «flujo», atenuado | 3,92 / 4,14 | 4,83 / 4,86 (cálculo de la auditoría; solo la letra cambia) |
| «Q, P. 94» en la ventana de Lima (ocre sobre respaldo), medido | 3,65 | 4,46 en el núcleo del trazo; 5,31 en el píxel pleno |
| Pestañas de memoria del riel, medidas | — | 5,14–5,61 |

El «Q, P. 94» medido queda debajo del 5,6 calculado porque toda la ventana llega más oscura a la pantalla (el papel
`#ede4d3` se lee `#c4bdb0`, un 83 %) y porque a 26 px el trazo es fino. `riel_comprueba` todavía no modela ese
oscurecimiento: queda abierto (§6).

## 4. Qué decidí distinto de la auditoría

1. **Cifras a 1,0 ×, no a 1,08 ×.** Probado en Chrome: a 1,08 la cifra queda un 15 % más alta que la mayúscula de IM Fell
   y se ve otra letra; a 1,0, un 7 %.
2. **Banderín en tinta negra**, no violeta (lo pidió Gerson: tinta negra en todos).
3. **La clase del sello se deduce** de la palabra y del bando; el `tono` de las tuplas del acta se ignora, para no tocar
   la cola de s06.
4. **Las tiras del corcho conservan su caída de papel**; la entrada por tipo de dato vale para los carteles de las
   ventanas.
5. **La memoria va al 75 %** de opacidad, no al 20–30 % de §20: a 20–30 % las pestañas no llegaban a 4,5:1.
6. **La ficha reserva una franja** para el sello en vez de que el sello pise el texto.
7. **El sello en el 82 % tapa el pie** de la foto (el nombre). El nombre ya está en el acta y en la etiqueta; el pie
   queda como respaldo.
8. **La segunda línea de la etiqueta sube a 26 px**, como el resto del nivel 3.
9. **El apagado suave vale solo para el texto**; las imágenes se apagan como antes.
10. **En el riel de cuadro, la cuenta nombra su otro extremo** («1758 · 23 AÑOS»): las cuñas quedaban juntas y sin fecha.
    Una marca que no encuentra lugar no se dibuja.
11. **Rótulos «favor» y «flujo»: solo la letra se oscurece.** Con los tonos nuevos también en el trazo, «favor» quedaba
    a 0,037 de «castigo» en OKLab (antes, su vecino más cercano estaba a 0,069) y a 0,012 con tritanopía simulada; «flujo», a 0,034 de «parentesco».
12. **El tramo 1776 → 1781 se cambió por 1780 → 1784** (§1.C).

## 5. Hojas de cuadros

- `historia/out/cuadros/a7-sellos-texto.jpg`: cada sello antes y después (cuadro y recorte a tamaño real); tres
  carteles con cifra, dos citas, un concepto, una fecha y una fuente.
- `historia/out/cuadros/a7-riel-memoria.jpg`: los dos tramos (s01 y s07), cuadro y tira del riel a tamaño real.
- `historia/out/cuadros/a7-familias-muestra.jpg`: cuatro cuadros sin y con `--familias`.
- `historia/out/cuadros/a7-tiras-entrada.jpg`: tiras de 8 cuadros por tipo de entrada (fecha, cifra, cita, concepto,
  fuente) y 10 del sello de Ulloa, antes y después.

Observado en las tiras: la cita entra con «, después cada renglón; el concepto (QUINTAR) deja ver el término solo y
después « = PAGAR AL REY EL QUINTO» desde la derecha; el sello deja ver el parche primero y la tinta asentándose.

## 6. Qué queda abierto

1. **El oscurecimiento de la ventana** no está en el cálculo de contraste: la letra chica ocre mide 4,46 en el núcleo
   del trazo. O se modela en `riel_comprueba`, o el ocre de la letra chica sobre respaldo se aclara.
2. **El concepto que entra con la ventana** (REPARTO, s04) no muestra su entrada: llega mientras la cámara entra, y
   durante la entrada se ve la imagen aplanada. Las aplanadas se regeneraron con `aplanar.mjs` (ver §7).
3. **Familias por nivel**: descartada por Gerson el 3 dic: las cifras en letra de máquina pierden peso. La bandera
   `--familias` se quitó del motor (tanda 2).
4. **La memoria en el riel del corcho** (`MemoriaMundo`) no se revisó en tantos cuadros como la del riel de cuadro.
5. **PRESO (Alasta) y DEPUESTO atenuado**: calculados, no medidos en el cuadro.

**Lo que le tocará al Ep. 2** (`002-saqueo-patriota`, no se regeneró; su `escenas.json` valida y ya se dibuja con las
clases nuevas, porque `claseDe` traduce los tonos viejos):

- Quitar `tono` de los sellos de `S.mod` y `S.pz` (líneas 209, 284, 556, 621, 760, 765, 772, 788, 793): el constructor
  falla si quedan.
- Dar `clase` explícita a MINISTRO DE HACIENDA (`sigue`) y a RARA VEZ (`hueco`); el motor no los deduce. RECOMPENSADO,
  ARREGLADO y DEVOLVIÓ LA HACIENDA pasan de ocre o azul a `estado` en negro; EXPULSADO, a `represalia` si Monteagudo va con
  el bando `denuncio`.
- Comprobar los 28 px de cada sello con su cámara (acercar donde falle), poner `enfasis` en los carteles con color y
  decidir si lleva alguna `S.cuenta`.

## 7. Verificación

- Constructor del Ep. 1: sin errores. `npm run typecheck`, `npm run reglas`: pasan. `npx tsx scripts/validar.ts`
  de 005 y de 002: sin errores.
- Cuadros con `renderStill` (`out/a7/cuadros.mjs`), antes con el `escenas.json` previo y su paquete, después con el
  nuevo. Ningún `remotion render`.
- Contraste: funciones de `riel_compone.py` (WCAG) y medición con PIL sobre los PNG.
- Las imágenes aplanadas de las ventanas se regeneraron con el texto nuevo (`--aplanar`, `scripts/aplanar.mjs`, que usa
  `renderStill`) y el constructor volvió a pasar sin errores. Los cuadros de las hojas son anteriores a esa regeneración.
