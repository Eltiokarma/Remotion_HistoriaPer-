# Auditoría de tipografía · Prólogo · Alfonso W. Quiroz (001-el-hombre) · 2026-12-08

Criterio: skill `skill-tipografico` + `historia/CLAUDE.md` §5 (composición, zona segura, 2–3 tamaños, 17 c/s) y §1.2/§1.3.
Material: `escenas.json` (17 rótulos en `props.rotulos` + todos los textos de `capas`), `Rotulos.tsx`, `Ficha.tsx`, `Mesa/Escena.tsx`, `Tarjeta.tsx`, y 17 stills a 1920×1080 en `historia/out/tipo/tipo_<s>.png` (s = segundo del video).
Etiquetas: **medido** (píxel o cálculo con cifra), **observado** (visto en el still), **inferido**.
No se tocó código ni se hizo commit.

**Veredicto:** el sistema tipográfico es coherente y de buen gusto (Garamond + mono + imprenta, jerarquía clara en las etiquetas de personas); falla en la ejecución de márgenes y tamaños. Casi todo el texto de datos vive en la franja baja fuera de zona segura y en cuerpos de 19–26 px, y hay una colisión de texto sobre texto en s08.

Resumen: **3 graves · 8 medias · 5 leves.**

---

## Hallazgos

### GRAVES

**G1 · 6:55–7:00 · s08 · «+ SU CIFRA» pisa las etiquetas (observado, still 419 s)**
Las cinco capas `texto` «+ SU CIFRA» (`s08.capas[5,8,11,14,17]`, mono 24 px, color `#f3a08c`, y 815) caen encima de las segundas líneas de las etiquetas II («II · 1821–1849») y IV («IV · 1860–1879») y quedan ilegibles («+. SU CIFRA1860-1879»). Además `#f3a08c` está fuera de la paleta (`paleta` de §5; sin excepción declarada) y el texto parece un marcador de trabajo, no un rótulo final.
Regla: texto sobre texto (skill: «cada grupo se reconoce por su contorno»); paleta por video (§5); `DEFINIR` no se inventa: queda un `Marcador` (§2).
Cambio: en `escenas.json` s08 `capas[5,8,11,14,17]`: o se quitan hasta que exista la cifra real, o se bajan a y ≥ 890 (debajo de las etiquetas más bajas, que terminan en ~860) y se pasa `color` a `ocre`. Si queda como marcador, usar el componente `Marcador`.

**G2 · todo el video · franja inferior fuera de zona segura (medido en stills 6, 20, 95, 130, 162, 215, 305, 456)**
Zona segura de CLAUDE.md §5: y ≤ 984. 15 de los 17 rótulos nacen en y 946–996 y su caja llega a y ≈ 1040–1068 (p. ej. ficha PUCP: caja 952→1068, a 12 px del borde; ficha Huancavelica 998→1060; pie Braudel hasta ≈ 1045). Los de dos líneas (y 952) son los peores. Es lo que tapan los controles del reproductor de YouTube y el sobrebarrido de algunas pantallas. Es sistemático: s00, s01, s02 ×2, s03 ×3, s04 ×3, s05, s06 ×2, s07 ×2, s09.
Regla: «Texto dentro de x 96–1824, y 140–984» (CLAUDE.md §5, composición en pantalla).
Cambio: en cada `rotulos[i]` con y ≥ 946: `y` ≤ 984 − altura (ficha 1 línea ≈ 64 px → y ≈ 900; ficha/tira de 2 líneas ≈ 100 px → y ≈ 860). Mejor, una sola corrección en `Rotulos.tsx` (`anclaje`): anclar por borde inferior (`bottom: 1080 − 984`) en las formas ficha/tira/pie y que el `y` del JSON sea el borde de arriba solo si se declara. De paso `Caja` (padding 12/18) debe contarse dentro del 984.

**G3 · todo el video · cuerpos por debajo del piso legible para móvil (medido en código y stills)**
A 1080p visto a pantalla completa en un teléfono horizontal (≈ 1/3 de escala) los datos que §5 exige («la fecha, la cifra, la cita con su página») quedan en 6–8 px. Cuerpos reales: ficha línea 2 = 26 × 0,85 = **22 px**; tira línea 2 = 24 × 0,82 = **19,7 px** (y a 80 % de opacidad); pie `size` por defecto **21 px**; pie de la cita **19 px**; cita con página `M. CUETO, PRÓLOGO, P. 15` **20 px** (s02 `capas[12]`); años del eje del tiempo ~**24 px** mono sobre madera; portadas de libro con «PRÓLOGO DE M. CUETO» / «PREFACIO» / «TESIS · PUCP · 1980» a **11–14 px** (decorativas, ver L3). Skill: móvil mín. 11 pt / teléfono 17 pt; tele mín. 23 pt.
Regla: tamaño mínimo legible a 1080p y en móvil (skill, paso 5); 2–3 tamaños por plano (§5).
Cambio: piso de 28 px para cualquier dato con valor informativo. `Rotulos.tsx`: ficha línea 2 `size * 0.85` → `size * 0.92` con `size` base 30; tira `size ?? 24` → 28 y línea 2 `0.82` → `0.9` con `opacity` 1; pie `r.size ?? 21` → 26; cita pie `fontSize: 19` → 24. En `escenas.json` s02 `capas[12].size` 20 → 26. Cuidar que más tamaño obliga a cumplir G2 y a revisar anchos de línea larga (L2).

### MEDIAS

**M1 · 6:41–7:20 · s08 · etiquetas de capítulos con jerarquía invertida (medido: código y still 412 s)**
Las etiquetas `['PLATA Y MERCURIO','I · 1750–1820']` usan `size: 18`: la línea 1 (imprenta, `size*1.1` = ~20 px; versalita de ~15 px de altura de caja alta) es **más pequeña que la línea 2** (mono 600, fija en 26 px, ocre). Lo que se busca (el nombre del capítulo) queda por debajo del número romano y los años. Comparar con s02/s06/s09, donde `size` 28 hace que la línea 1 mande (36 px).
Regla: «el nombre o la cifra mandan; el cargo o la unidad acompañan» (comentario de `Mesa/Escena.tsx`) y skill paso 3 (escala).
Cambio: s08 `capas[3,6,9,12,15].etiqueta.size` 18 → 28 (línea 1 ≈ 36 px). Hay que revisar ancho: «PRÉSTAMOS DE LONDRES» y «X · EL ESTADO CAPTURADO» pasarían de ~370 px a ~540 px; separar `x` o partir «X · EL ESTADO / CAPTURADO».

**M2 · 6:41–7:00 · s08 · etiquetas que se tocan y guías que cruzan los años (observado, stills 412 y 419)**
(a) Las etiquetas I y II se tocan (x 437 vs 441, 4 px) y la II y la III también (810 vs 813); las cuatro/cinco se escalonan en y (700, 775, 730, 765) sin esquema. (b) Los hilos punteados de la línea de tiempo atraviesan los años «1750», «1860» y «2000» (el trazo corta el cero). Regla: «dos bordes entre 7 y 48 px son un error» (COMPOSICION_PANTALLA); proximidad/agrupación (skill paso 3).
Cambio: s08 `capas[3,6,9,12,15]` `y` igual para las cinco (esquema B, escalones regulares) y separación ≥ 48 px; que las guías (`capas` de tipo línea, `opacidad .55`) terminen 14 px antes del año o salgan de la mitad del año, no de su baseline.

**M3 · 2:10 y 3:57 · s04 y s06 · rótulos fuera de la caja de x/y (medido: still 162 y 237)**
(a) s04 `capas[1]` «FERNAND BRAUDEL · LA HISTORIA CORRE A TRES VELOCIDADES» con `y: 38` (30 px imprenta, ocupa y ≈ 22–50): a 22 px del borde superior, límite 140. Es el único título del video pegado arriba. (b) s06 `capas[6]` («SUS PROFESORES / SE FORMARON EN PARÍS», x 1500): la caja con respaldo llega a x = 1872 (> 1824) y su borde inferior se apoya sobre la punta de la torre Eiffel, que queda decapitada.
Regla: zona segura (§5); respeto del motivo de la imagen (alineación).
Cambio: s04 `capas[1].y` 38 → 140 (hay que mover las tres franjas o aceptar que el título quede sobre la primera; mejor y ≈ 64 con la excepción `composicion` declarada). s06 `capas[6]` `x` 1500 → 1380 y `y` 260 → 180, para dejar libre la torre (Eiffel en x≈1380–1460, y 300–560).

**M4 · 1:25 · s02 · cita con página flotando sobre los libros, sin respaldo (observado, still 86)**
«inagotable» va con caja traslúcida, pero su pie `M. CUETO, PRÓLOGO, P. 15` (mono 20 px, `capas[12]`) queda **fuera** de la caja, sobre lomos de libros muy texturados; contraste bajo, y es el dato de rigor (§1.1·2).
Regla: sobre imagen, placa antes que nada (skill §6).
Cambio: s02 `capas[12]`: incluirlo en la misma caja de `capas[11]` (respaldo/`ref`) o `respaldo: true`; 26 px (ver G3).

**M5 · 5:03 · s07 · cita fuera de la forma de la casa y página desfasada (observado, still 305; medido en tiempos)**
«LA MAYORÍA DE LOS ESTUDIOSOS: «ANECDÓTICO… Y HASTA DE CIERTA UTILIDAD»» es una cita textual (Prefacio, p. 31) puesta como `capas[3]` mono 30 px **versales** sin caja, no como la `cita` de la casa (Garamond cursiva + pie con página). Su página sale como `pie` «PREFACIO, P. 31» **10 s antes** (4:52,6 vs 5:03,4) y con opacidad 0,7 (contraste medido 4,9:1 en el pixel más claro). Poner una cita textual en MAYÚSCULAS altera la edición de lo citado.
Regla: coherencia de las formas de la casa (`Rotulos.tsx`: cita con página); §1.1·2 (textual copiada de la página).
Cambio: s07 pasar `capas[3]` a un rótulo `forma: "cita"` en `rotulos` (`texto` con caja baja: «Anecdótico… y hasta de cierta utilidad», `pie: "PREFACIO, P. 31"`, `en` ≈ 14,86) y quitar el `pie` suelto de `rotulos[0]` o moverlo a `en` 14,86.

**M6 · todo el video · la fuente se escribe de tres maneras (observado)**
Fuentes/páginas como `tira` (s00 «QUIROZ · APÉNDICE, PP. 548–554», s05 «DEUDA INFLADA · PRÓLOGO, P. 18»: se mezcla concepto y fuente en una tira de cartón), como `pie` (s04 ««LA LONGUE DURÉE» · F. BRAUDEL, ANNALES, 1958», s07 «PREFACIO, P. 31») y como pie de cita (s08 «M. CUETO, PRÓLOGO, P. 29»). Separadores: «·» en unos, «,» en otros. «Annales» (título de revista) va en versales mono, sin cursiva.
Regla: coherencia de las formas de la casa (cartón = cifra o concepto; pie = fuente).
Cambio: s00 `rotulos[0]` y s05 `rotulos[0]`: `forma: "pie"`. Para s05, separar en una `tira` «DEUDA INFLADA» + `pie` «PRÓLOGO, P. 18». Unificar el separador: «AUTOR, OBRA, P. N».

**M7 · 4:15 · s06 · «REGRESIÓN» pegado al borde de la hoja (observado, still 255)**
`caja` de la hoja (`x 960, w 1400`) con hijo texto `x: 180` e `ImprentaVersalitas` 40 px: la «R» toca el borde izquierdo del papel (sin margen interno), mientras la hoja deja 100+ px de aire a la derecha. Regla: texto pegado al borde de su cartela.
Cambio: s06 `capas[…]` caja hijo `texto «REGRESIÓN»` `x: 180` → `x: 280` (≥ 96 px de margen interior) y que la dispersión `x 700` quede alineada al mismo margen.

**M8 · 7:20 · s08 · etiqueta y cita pegadas, y desalineadas entre sí (observado/medido, still 441)**
La etiqueta «MARCOS CUETO / RÍO DE JANEIRO · FEBRERO DE 2013» (esquina baja en y 880) toca la caja de la cita (arranca en y 880): 0 px de separación. La cita se centra (x 960, caja 310–1610) y la etiqueta se alinea a la izquierda en x 465; dos ejes distintos en 100 px de alto. La cita termina en y 988 (> 984). Además, la línea 2 de la etiqueta pierde fuerza: «RÍO DE JANEIRO · FEBRERO DE 2013» a 26 px mono.
Cambio: s08 `rotulos[0]` (cita) `y` 880 → 800 (con `ancho` 1100 para que no pase de 3 líneas); s08 `capas[30]` `y` de la etiqueta 560 → 520 y un solo eje (centro 960).

### LEVES

**L1 · 2:10 · s04 · caja negra vacía con cursor (observado, still 130)**
La ficha de dos líneas muestra la 2.ª línea como un rectángulo negro con solo el cursor durante ~0,8 s (la caja reserva el alto de la línea antes de teclearla).
Cambio: `Rotulos.tsx` `Caja`/ficha: no renderizar el hueco de la línea hasta que `tl ≥ 0`, o reservar solo el alto del primer renglón.

**L2 · 1:20 · s02 · lectura al límite (medido)**
`tira` «LA DISCIPLINA DE LA PISCINA, A LOS ARCHIVOS» (42 caracteres) vive 2,6 s = 16,3 c/s; descontando los 0,32 s de caída, 18,3 c/s: pasa los 17 c/s del canal. Las demás fichas y tiras van entre 1,1 y 13,8 c/s (la ficha s04 «FRANKLIN PEASE / PROFESOR DE LA PUCP» 13,8). Al revés: s03 `tira` «GOBIERNO MILITAR · 1968–1980» permanece 17,1 s; s07 pie 14,1 s; s09 ficha 13,3 s (permanencia larga, sin renovar).
Cambio: s02 `rotulos[1]`: acortar a «DE LA PISCINA A LOS ARCHIVOS» (28 car., 10,8 c/s) o `hasta` +1,2 s; s03 `rotulos[1].hasta` ≈ +8 s.

**L3 · portadas de libro con texto 11–14 px (observado, stills 305, 441, 78)**
«PRÓLOGO DE M. CUETO» (11–12 px), «PREFACIO» (14), «TESIS · PUCP · 1980» (11), «ALFONSO W. QUIROZ» (14) en mono sobre las cartelas del libro: son decorativas, pero «PREFACIO» y «PRÓLOGO DE M. CUETO» sí informan. Inferido: ilegibles en móvil.
Cambio: subir a ≥ 20 px o quitarlos de la portada y dejar solo el título (s02/s05/s07/s08 `hijos[1].size`).

**L4 · 8:00 · s10 · «1758» en cifras de estilo antiguo (observado, still 475)**
La tarjeta del «Próximo» (`Tarjeta.tsx` línea 23, Playfair 170 px Bold) no fuerza `lining-nums`: el 5 y el 7 bajan de la línea y casi tocan el título en cursiva de abajo (~18 px). El resto del video (Mesa, `Cifras.tsx`) usa `lining-nums` a propósito (nota del 3 de diciembre de 2026).
Cambio: `src/components/texto/Tarjeta.tsx`: añadir `fontVariantNumeric: 'lining-nums'` y subir el `gap` del título +12 px.

**L5 · interletrado y puntos medios (observado/inferido)**
(a) Fichas, tiras y pies en mono versales llevan `letterSpacing 0.12–0.14em`; el skill pide +0,04 a +0,08 em para rótulos breves, y estos llegan a 44 caracteres («JUAN VELASCO ALVARADO · PRESIDENTE DE FACTO», s03): conviene 0,08 em. (b) «3–4 %» (s00): el espacio entre cifra y % es un espacio normal; usar espacio fino indivisible (U+202F o U+00A0). En todo `escenas.json` no hay ningún espacio indivisible. Hoy no parte línea (`nowrap`), pero «P. 18» y «PP. 548–554» (s00, s05) sí podrían partirse si se pasan a `cita`/`caja`.
Cambio: `Rotulos.tsx` `letterSpacing: '0.12em'`/`'0.14em'` → `'0.08em'`; `Ficha.tsx` `0.14em` → `0.08em`. Texto en `escenas.json`: «3–4 %», «P. 18», «PP. 548–554» con U+00A0.

---

## Qué funciona y no se toca

- **Familias y su reparto por función** (`src/estilo/fuentes.ts`): EB Garamond (palabra clave, preguntas, cita), IM Fell versalitas (rótulos), IBM Plex Mono 400/600 (datos), Playfair (cifras y portadas), Oswald (los tres carteles de s03). Todas cargan con peso real (variables), sin `synthesis`. Ningún glifo faltante visto en los 17 stills (tildes en mayúsculas correctas: PRÓLOGO, ÚNICA, AMÉRICA, PARÍS, DESDE, CORRUPCIÓN).
- **Jerarquía de las etiquetas de persona** (s02, s03, s06, s08): nombre en versalitas de imprenta grande + cargo en mono ocre debajo; filete rojo a la izquierda. Se lee de un vistazo («MARCOS CUETO / HISTORIADOR · AMIGO DESDE LOS 15»). Es la forma más lograda del video.
- **Cifra grande + rótulo** en s00 («3–4 %» Playfair ~100 px sobre «DEL PBI · CADA AÑO, EN PROMEDIO»): tres tamaños bien separados, contraste medido 5,2:1 del subtítulo sobre madera.
- **Preguntas en Garamond** (s03 «¿El país estaba cambiando de verdad?», s08 «¿Por qué el Perú nunca / logró controlarla?»): corte de línea por sentido, sin viudas, signos de apertura correctos.
- **Palabra clave quieta** («la larga duración», «inagotable»): caja baja, 84–110 px, aire a su alrededor, una por escena (§1.3).
- **Ortografía tipográfica**: guillemets «», raya «–» para rangos (1750–1820, 1968–1980, 3–4), puntos medios «·» como separador, ausencia de comillas rectas, sin mayúsculas sin tilde. Contrastes medidos de las fichas sobre su caja: 6,7–8,3:1.
- **Tarjeta final** (s10): Garamond espaciado «PRÓXIMO» + filete + cifra grande + título cursivo, contraste altísimo; solo falta `lining-nums` (L4).
- **Rótulos nuevos ≤ 2 a la vez y ≤ 4 encendidos**: cumplido en todos los tramos revisados.
- **Carteles de s03** (Oswald blanco sobre rojo): son la única sans, tienen peso y reservan el rojo para el cartel de obra; no mezclar con las demás formas.

## Cambios en orden de prioridad

1. G1: quitar o reubicar «+ SU CIFRA» (s08 `capas[5,8,11,14,17]`).
2. G2: una sola corrección en `Rotulos.tsx` (`anclaje`, bottom ≤ 984) y revisar las `y` de `props.rotulos`.
3. G3 + L5(a): subir cuerpos y bajar interletrado en `Rotulos.tsx` y `Ficha.tsx`; revisar anchos.
4. M1+M2 (s08 etiquetas), M3, M5, M6, M7.
5. Resto.
