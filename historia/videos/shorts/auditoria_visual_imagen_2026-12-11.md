# Auditoría de imagen y movimiento: shorts sh01–sh09 (2026-12-11)

Base: hojas de contactos de los 10 shorts, cuadros sueltos a 540 px de sh01, 02, 03, 05, 06, 07, 08 y 09, `short.json` de los nueve, y el código de `Short.tsx`, `piezas.tsx` y `Subtitulos.tsx`. Criterios: `estructura-visual-motion`, `diseno-y-animacion`, `alineacion-visual`, CLAUDE.md §4 y §5.
Etiquetas: **[M]** medido (en el JSON o el código), **[O]** observado en un cuadro, **[I]** inferido. No rendericé ni miré los videos en movimiento: la lectura del movimiento sale de beats y contactos.

**Veredicto.** Se entiende: a medias (la idea de cada plano se lee, pero el ojo no sabe dónde ir). Se siente: no (planos largos, quietos y muy parecidos entre sí). La serie se reconoce como serie (papel, mono, ocre, subtítulos iguales); falta variar, no unificar.

## Problemas transversales (del motor)

**T1. Todo se apila arriba a la izquierda y deja vacío el resto del cuadro vertical. Grave. [O/M]**
Ficha, cadena, cita, cifra, barras, portada y serie parten de `left: 80` y `top` 360–560, con el bloque alineado a la izquierda y ancho de 400–600 px de los 860 útiles. Entre y≈1000 y los subtítulos (y≈1300), y a la derecha de x≈600, no hay nada durante todo el plano. El cuadro 1080×1920 queda en un tercio superior izquierdo, y los subtítulos centrados (eje x 510) no comparten eje con nada. Esto vale también para sh04 (prototipo): su primer plano funciona porque la cifra de 200 000 es enorme, pero su cadena de 11,6 s tiene el mismo problema.
Arreglo: en `piezas.tsx` centrar verticalmente cada pieza en la zona 300–1160 (centro y≈730) con `top` calculado desde su alto, no fijo. Elegir un solo esquema por pieza: o todo a la izquierda sobre el eje 80 con el subtítulo también a la izquierda, o todo centrado sobre 510. Para `Cadena`, `Ficha` y `Cita`, subir el tamaño hasta ocupar el ancho (≥ 700 px).

**T2. Tamaños bajo el mínimo legible en teléfono. Grave. [M]**
Rótulo de episodio 24 px; fuente al pie 22 px al 50 % de opacidad; ejes del gráfico 24–26 px; `Rotulo` por defecto 30 px; etiquetas de ruta 26 px; tarjeta final: serie 26 px. A 1080 px de ancho, menos de ~36 px (≈ 4 pt en un móvil de 65 mm de ancho) no se lee. El grano a 12 fps, con opacidad 0,18 [M], empeora los textos tenues [O].
Arreglo: en `Short.tsx` subir el rótulo de episodio a ≥ 34 px y opacidad ≥ 0,85; `fuente` a 32 px y opacidad ≥ 0,75; `Rotulo` mínimo 34; ejes a 32 con menos marcas. Bajar el grano a ≈ 0,10 donde haya texto chico.

**T3. Planos largos con un solo evento y luego quietud. Grave. [M]**
Tiempo entre el último beat y el fin del plano (en `short.json`; puede haber micro-movimiento que no veo): sh01 ficha 7,1 s; sh02 ficha inicial 6,2 s, cita 6,0 s, ficha 6,5 s; sh03 portada 5,9 s sin ningún beat; sh04 cadena 8,1 s; sh06 cifra 8,0 s; sh07 unidades 6,6 s y ficha 5,8 s. Visto en los contactos: sh02 cuadros 3–4 y sh04 cuadros 8–11 son el mismo cuadro. La regla del canal («al menos 20 % cámara quieta») no pide ocupar 6–8 s con una imagen sin evolución; la voz sí avanza y el ojo se queda sin nada nuevo.
Arreglo: partir el plano en dos, o repartir los beats (cada paso aparece en su frase en vez de en bloque), o sumar un movimiento con motivo: la cifra que empuja una barra, el paso activo que se agranda mientras los demás se atenúan (`Cadena` ya los baja a 0,55), una cámara lenta de empuje (escala 1 → 1,04) en `Plano` para los planos quietos.

**T4. Las transiciones las decide el tipo de pieza, no la historia. Media. [M]**
Entre los 9: `final` siempre iris (9 de 9); `palabra` iris en 5 de 6; `persona` siempre empuje; `ficha`, `cita` y `cadena` casi siempre corte (8 de 11, 4 de 5, 7 de 8). El corte entre dos planos parecidos arriba-izquierda no cambia nada en el cuadro, así que la imagen no marca el paso de párrafo. El barrido aparece solo 3 veces (sh06, sh07, sh09) y en las tres alterna dos planos del mismo tipo (barras→barras, unidades→unidades): ahí la transición dice «mismo tema, otra cifra», bien usada. Pero el iris sobre el color tinta [O] y el empuje de 220 px con opacidad no tienen peso distinto: todos duran 0,45 s con `natural`.
Arreglo: asignar `entra` y `peso` por función narrativa: corte para continuación, funde para cambio de sección, barrido o empuje para comparar o avanzar, iris solo para la palabra clave y el cierre. En `Short.tsx`, el `peso` por defecto debería ser `pesado` en empuje y `solemne` en iris (solo hay `solemne` en iris y cruz).

**T5. Zona de la interfaz. Media. [M/I]**
Bien: nada en la cabecera (<200) y nada pasa de y≈1160 salvo los subtítulos (1230–1430), debajo de la franja de descripción (>1500). Mal: el borde derecho útil es x=940, pero la columna de botones ocupa x>900 entre y 700–1500. Tarjetas de persona, barras y subtítulos de dos líneas llegan hasta 936–940 [O/M].
Arreglo: `ZONA.x1` de 940 a 890, y `Subtitulos` con ancho máximo de 800 centrado.

**T6. El final de 1,5 s no se alcanza a leer. Media. [M/O]**
`final` dura 1,3–1,5 s y su fundido de entrada `solemne` es de 0,6 s, así que el texto pleno se ve ~0,9 s. En los contactos de sh01, sh02 y sh08 el último cuadro está vacío o apagado. El título del episodio (96 px) está bien; la serie (26 px) y el «minuto» no se leen.
Arreglo: `final` de 2,4 s o más, fundido de 0,25 s, y subir las líneas chicas a 36 px.

## Por short

### sh01 · Ninguna época de corrupción baja (44,3 s)
- **Media, 0–3,4 s.** Primer cuadro: la pregunta en 104 px en el tercio izquierdo-superior y nada más. Es legible sin sonido y el acento «BAJA» llega al segundo 1,8, pero un feed prefiere un objeto. Arreglo: centrar el bloque (y≈700) y que el rojo de «BAJA» ya esté en el primer cuadro (`acento` a 0,3).
- **Grave, 11,1–20 s.** Tres líneas mono de ~40 px en una ficha que sale al segundo 1,7 y se queda 7 s. Fuera de T1/T3: la ficha «AÑO 2000 / CAE EL RÉGIMEN / FUJIMORI Y MONTESINOS» no tiene imagen. Arreglo: partir en dos planos (año 2000 con la línea de tiempo ya cargada) o sumar la línea de tiempo del plano siguiente detrás, atenuada.
- **Media, 5,8–11,1 s.** La cita ocupa el 15 % del alto; 5,3 s con un subrayado a los 4 s. Arreglo: cita a 80 px centrada.
- **Media, 28,6–32,4 s.** «0» a pantalla completa 3,8 s: buen punto de atención y buena jerarquía, pero sin movimiento en 3,8 s; el iris aquí es adecuado. Arreglo: que el 0 caiga con `impacto()` o crezca un 6 % lento.
- **Leve, 37–42,8 s.** El gráfico `serie` (puntos con tallos) usa ejes de 24–26 px y ocupa ~500 px de ancho; los puntos que más importan (1900–1920, mínimo) no se marcan. Arreglo: resaltar el mínimo con ocre y un rótulo grande.

### sh02 · Los días extra (45,9 s)
- **Grave, 0–12,5 s.** El primer plano del short es una ficha a máquina: el cuadro 0 muestra «SU LIBRO EN ESPAÑOL» a medio escribir con cursor [O], sin objeto ni cifra. Para el feed es el peor primer cuadro de los 9. Dura 12,5 s; el último beat es a 6,3 s. Arreglo: abrir con la lámina del libro o la cita fuerte; si se queda la ficha, que arranque ya escrita (beats `l0` en −0,4 queda cortado).
- **Media, 12,5–21,9 s.** Cita de 9,4 s, subrayado a 3,4 s, 6 s quieta. Mismo arreglo que T3.
- **Media, 21,9–25,7 s.** Fondo negro con una cruz de ~60 px y la fecha en 24–32 px: es el único momento con peso emocional (muerte de Quiroz) y la imagen es la más chica del video. Arreglo: cruz a 220 px, fecha a 60 px.
- **Media, 25,7–31,4 s.** La línea de tiempo muestra «ENERO 2013» cortado por arriba [O, contactos 8–9: el texto sube y queda recortado en y≈300]. Arreglo: bajar el comienzo de la línea 60 px.
- **Leve, 34,2–42,5 s.** Ficha de 8,3 s con dos líneas.

### sh03 · El que denunció el fraude fue el acusado (39,9 s)
- **Buen cuadro 0** [O]: titular grande, «HUANCAVELICA» arriba. Mejor primer cuadro junto con sh05.
- **Media, 0–5,9 s.** La portada no tiene ningún beat (5,9 s quieta) y el sello ACUSADO entra a los 4,5 s, tarde, cuando la voz ya pasó. Arreglo: sello a 2,5 s.
- **Media, 15,3–24,2 s.** Cadena con el último paso en rojo («LO ACUSAN DE LOS MISMOS DELITOS»): la jerarquía es buena (el rojo es el único acento fuerte) y el motivo es claro. Ocupa 40 % del ancho; debería llenarlo (T1).
- **Leve, 24,2–32,3 s.** Cita de 8 s con dos subrayados; «PERDIÓ» a 34 s funciona (palabra clave, centro, peso).

### sh04 · prototipo (referencia)
Su fuerza: un número de ~190 px en ocre como primer cuadro [O], cuenta de 200 000 a 250 000 con peso, y la cruz «A LIMA». Sus defectos son los transversales (cadena arriba-izquierda 11,6 s; ficha «CARGO VENAL» con texto mono de 40 px). Los otros ocho deberían parecerse a este primer plano, no a sus cadenas.

### sh05 · La plata que no pagaba al rey (36 s)
- **Buen cuadro 0** [O]: la fotografía de la piña a todo el ancho de la zona, único plano con imagen real. Pero queda `quieta` 5,5 s [M]; sumar un empuje de escala 1,00 → 1,05.
- **Grave, 5,5–20,5 s.** El plano más largo de los 9 (15 s) es un `camino` de cuatro rótulos de ~38 px con un punto que baja por una línea de ~330 px de alto. El paso 3 aparece a 3,2 s y el 4.º a 12,2 s: 9 s sin cambio salvo los sellos QUINTO REAL y QUINTADA [M]. Arreglo: dividir en dos planos, y volver a mostrar la piña pequeña a un costado mientras recorre.
- **Media, 11,4–17,6 s.** Los sellos caen en y≈1160, pegados al borde de la zona y cerca de los subtítulos [O]. Arreglo: y≈1000.
- **Media, 23,2–30,7 s.** El arco rojo que tacha «FUNDICIÓN OFICIAL» y el texto tachado en rojo apagado sobre fondo oscuro es difícil de leer [O; contraste inferido bajo, sin medir]. Arreglo: tachar con línea roja, texto en papel al 60 %.

### sh06 · Dos millones, dos medidas (55 s)
- **Media, 0–5,6 s.** Portada correcta, con «1750» en rojo; tres líneas de 104 px arriba-izquierda (T1).
- **Grave, 5,6–16,8 s.** La cifra «≈ 1,6 M → 2,0 M» mide ~110 px, mucho menos que la de sh04, y el plano dura 11,2 s con 8 s sin beats [M]. Es el dato central del video. Arreglo: cifra a 220 px, centrada.
- **Grave, 16,8–28,7 s y 28,7–41,4 s.** Dos planos de barras de 12 s cada uno [M]. En cada uno se ve solo una barra durante ~7 s (la segunda llega a los 8,1 y a los 7,7 s; [O] contactos 6–8 y 9–11). La barra del gasto ocupa todo el ancho y la de lo desviado, 25 %: la comparación solo se puede hacer al final. Y los dos planos usan escalas distintas (max 3,4 y max 48) con barras de 860 px: la barra desviada del segundo es una astilla de ~40 px. Arreglo: poner las dos barras desde el comienzo, la segunda vacía y rellenándose (crece con la voz), y mostrar las dos comparaciones en el mismo plano.
- **Media, 28,7 s.** El barrido muestra una franja ocre que cruza el cuadro [O]; el borde de la franja y el borde del revelado no coinciden (la franja dura 0,6 s, el revelado 0,5 s con `natural`) [M/I]. Arreglo: igualar duraciones.
- **Leve.** Fuente al pie a 22 px, ilegible.

### sh07 · Prometió devolver 100 y recibió 75 (42,2 s)
- **Buen cuadro 0.** Cuadrícula de 100 monedas £: un solo objeto, identificable sin sonido [O]. Problema: al segundo 1 las monedas están a medio caer, parcialmente borrosas [O].
- **Media, 0–4,4 s y 24,9–33,7 s.** Al caer, las 25 monedas se funden sobre la etiqueta «LLEGAN 75» y producen una mancha ilegible durante ~2 s [O, contactos 11–12 y cuadro 28 s: texto borroso bajo monedas fantasma]. Arreglo: en `Unidades`, poner la etiqueta fuera del camino de caída (debajo, y≈1100) o hacer desaparecer las monedas antes de que se escriba.
- **Media, 17,7–24,9 s.** `Ruta`: dos nombres de 64 px arriba-izquierda unidos por un arco muy fino hacia la derecha; el arco recorre el centro (x 600–1000) y los dos extremos se alinean en x=600 con los rótulos opuestos (izquierda arriba, derecha abajo) [O]. Se lee como diagrama, pero el objeto (la moneda) apenas se ve. Arreglo: moneda a 90 px.
- **Media, 33,7–40,7 s.** Ficha «ABOGADO DE LA CORONA BRITÁNICA» y sello «VIRTUALMENTE NULO» a 38,5 s: 5 s de ficha antes del sello. El sello es el golpe y llega tarde; subirlo a 35 s.

### sh08 · La plata que salía por mar (43,5 s)
- **Media, 0–4,3 s.** Portada con «IMPUESTO» en rojo: buen primer cuadro.
- **Grave, 7,3–23,7 s.** `camino` de 16,4 s con pasos a 0,5; 7,1; 10,7; 13,3 y 15,7 s. Entre el primer y el segundo paso pasan 6,6 s con un solo rótulo visible [M/O contactos 3–4]. Arreglo: llevar el paso 1 a 3 s y los demás en cadencia de ~3 s, o dividir.
- **Media, 25,7–29,6 s.** La tarjeta de persona entra gris y semitransparente, a mitad del empuje [O]; legible a partir del segundo 1,6.
- **Grave, 29,6–39,2 s.** `ruta` Arequipa → Barco de guerra de 9,6 s [M]: la moneda sale a los 3,3 y llega a los 8,9 s; 3 s de dos puntos y dos nombres sin movimiento al comienzo. El plano siguiente (ficha de la noche del 4 de julio) es lo que contiene la fecha y es el que debería tener la imagen.
- **Media.** Los dos nombres de lugar tienen texto de 64 px alineado a la derecha del punto y el sub (arriero, piloto) a 26 px.

### sh09 · El que vendía el guano era el que prestaba (54,1 s)
- **Media, 0–5,5 s.** El cuadro 0 es la `ruta` con «QUIEN VENDE EL GUANO» y un solo punto, sin cifra ni objeto; el primer segundo es un nombre y un punto [O]. Arreglo: un cuadro 0 con la moneda ya a la vista.
- **Media, 5,5–17,3 s.** `cadena` de 4 pasos con cajas de hasta 560 px de ancho y textos de 48 px; bien jerarquizada (activo en papel pleno, anteriores a 0,55), 12 s con último beat a 8,9 s.
- **Media, 23,2–27,3 s.** Persona a los 0,1 s y 3,9 s sin otro beat; la tarjeta dura más que su nota.
- **Media, 33,3–45,4 s.** La cifra «≈ 100 % → 20 %» (110 px) y la cuadrícula de 25 monedas de ~45 px, en y 570–660 de 1920 reducida: ~340 px de ancho, arriba [O]. La etiqueta larga se parte en dos líneas a la derecha y arranca en x≈340, mientras el resto de la serie arranca en 80: eje distinto, sin motivo. Arreglo: cuadrícula a 5×5 con monedas de 100 px centrada.
- **Media, 45,4–52,6 s.** Cierre del círculo con «ESTADO» en rojo: buena jerarquía; el círculo no se dibuja como círculo, es una cadena de tres cajas. La imagen no dice «círculo». Arreglo: flecha de retorno del tercer paso al primero.

## Orden sugerido de arreglo
1. T1 y T2 en el motor (una vez, valen para los 9). 2. T3: dividir los planos de sh05, sh06 y sh08 y repartir beats de sh02, sh04, sh07. 3. Cifras grandes y objetos desde el cuadro 0 (sh02, sh06, sh09). 4. T4 y T6. 5. Detalles por short.
