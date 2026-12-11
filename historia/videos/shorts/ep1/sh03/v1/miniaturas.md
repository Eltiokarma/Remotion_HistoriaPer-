# sh03 · El sillón de 250 000 pesos · V1 · miniaturas (silla DIBUJO)

2026-12-11 · **Vuelta 2**, con la toma de trabajo. Volví a cargar los skills `arte-generativo-svg`, `arte-vectorial` y
`canal-historia` con la herramienta Skill. Además de lo leído en la vuelta 1, leí:
- `voz_trabajo.txt`, que manda sobre el texto;
- `av1.md`, la tabla de segundos reales;
- `voz/tiempos.json`;
- `guion.md`, con los pedidos de Mairena;
- `escribano_fe_v1.md`.

No se generaron imágenes con IA.

**Afirmación del short (≤ 25 palabras):** el cargo se compraba arriba y se cobraba abajo; la diferencia entre lo cobrado y lo
declarado se la quedaba el corregidor.

**Tamaño final:** 1080 × 1920, revisado a 360 × 640 (celular). Todo queda dentro de la zona segura x 96–936 × y 216–1500,
marcada con línea discontinua en cada miniatura.

## Qué cambió en la vuelta 2

1. **Los segundos son ahora los medidos** en la toma (`voz/tiempos.json`, ±0,05 s). El golpe va a 38,06 s y M12 queda quieta
   de 51,52 a 53,58 s.
2. **M7c es nueva** (23,72–27,28 s): «Una revisión de fines de la década de 1720 lo descubrió». Antes esa frase no tenía imagen.
3. **M7b es nueva** (20,84 s): «se lo sacaban a la fuerza».
4. **M11 se partió** en M11a (1812) y M11b (Cañete), como pidió Mairena.
5. **Afirmaciones al día con la voz nueva.** M4 ya no dice «gobierna», M5 dice «adulto» y M8 pasa al plural («los
   corregidores»).
6. **Corrección:** en la vuelta 1, M7 tenía un error de código (`+ +`) que dejaba un texto «NaN» invisible en el SVG y la línea
   guía sin dibujar. Lo saqué, y la línea guía también, porque no se veía a 360 px.

**Son 15 miniaturas, tres más que el tope de 8 a 12 del flujo (§3 V1).** Las tres de más las pidieron Mairena y la
coordinación para que cada frase tenga su imagen. Lo decide Dirección.

## Archivos

| Archivo | Qué es |
|---|---|
| `svg/m01.svg` … `svg/m12.svg`, `svg/m07b.svg`, `svg/m07c.svg`, `svg/m11a.svg`, `svg/m11b.svg` | Las 15 miniaturas, de 1080 × 1920. `m11.svg` se borró: la reemplazan `m11a` y `m11b` |
| `svg/c_*.svg` | Los 6 conceptos (sin cambios) |
| `hoja_miniaturas.jpg` | Hoja de contactos en color. Cada cuadro lleva segundo medido, afirmación, sustantivo · verbo, plano, frase de la voz y texto en pantalla |
| `hoja_miniaturas_grises.jpg` | Prueba de grises, con el gris medio medido y el alto del elemento dominante |
| `conceptos.jpg` | Los 6 conceptos, con su relación y la evaluación |
| `miniaturas.mjs` | El generador. Se corre con `OUT=<carpeta temporal> node miniaturas.mjs` |

Los SVG piden la fuente `'HA Maquina'` (Special Elite, la de la ficha a máquina). Si se abren fuera de las hojas y no está
instalada, el texto sale en monoespaciada del sistema.

## Las 15 miniaturas

- **Segundos:** son los de inicio de la frase, medidos en la toma (AV-1 §2).
- **Dominante:** alto del elemento principal, en px del lienzo de 1920.
- **Voz:** la frase de `voz_trabajo.txt`, con las cifras escritas en número.

| N.º | Segundo | Voz | Afirmación | Sustantivo + verbo | Plano | Texto en pantalla (fuente) | Dominante |
|---|---|---|---|---|---|---|---|
| M1 | 0,00 | (sin voz) | El sillón de virrey tiene precio colgado. | sillón · se vende | Detalle del objeto (cuadro 0) | «250 000 pesos» (tarjeta, p. 71) | 860 |
| M2 | 0,10 (regla a 0,90) | Perú, 1696. | Esto pasa en el Perú, en 1696: el primer punto de la línea. | regla · marca 1696 | General: objeto y regla | «1696 · Perú, virreinato» (anclaje) | 760 |
| M3 | 3,00 | Un comerciante paga 250 000 pesos por ser virrey. | Un comerciante, el conde de Cañete, compra el cargo con plata. | comerciante · paga | Medio: el comprador frente al sillón | «el conde de Cañete, comerciante» (p. 71, n. 25) | 640 |
| M4 | 6,94 | Debajo, el corregidor cobraba el tributo en su provincia. | Debajo del virrey, el corregidor cobra el tributo en su provincia. | corregidor · cobra | General en eje vertical | «corregidor», sobre su figura (pp. 67-68) | 600 |
| M5 | 10,28 | Cada indio varón adulto debía pagar de 4 a 9 pesos al año. | Abajo, cada indio adulto pagaba de 4 a 9 pesos al año de tributo. | tributo · se paga | General: tres pisos | «4 a 9 pesos al año» (p. 67) | 420 |
| M6 | 14,52 | Y ese cargo también se vendía, desde 1678. | El cargo de corregidor también se vendía, desde 1678. | cargo de corregidor · se vende | Medio sobre el corregidor | «en venta desde 1678», en su etiqueta (p. 70) | 900 |
| M7 | 18,50 | Cobraba incluso a los que la ley eximía. | El tributo se cobraba también a los exentos: la base se llena. | exentos · también pagan | General: la base crece | «también a los exentos» (pp. 67-68) | 560 |
| **M7b** | 20,84 | Al que no podía pagar, se lo sacaban a la fuerza. | Al que no podía pagar, le sacaban el pago a la fuerza. | vara · baja sobre la fila | Medio: el corregidor frente a la fila | Ninguno nuevo: lo dice la voz (p. 68, con fe del Escribano) | 640 |
| **M7c** | 23,72 | Una revisión de fines de la década de 1720 lo descubrió: | La doble cuenta la descubrió una revisión de fines de la década de 1720, no de 1696. | revisión · descubre | General: la regla en valor medio y el libro cerrado bajo la lupa | «revisión · fines de la década de 1720», sobre el tramo de la regla (p. 68) | 560 |
| M8 | 27,60 (pluma a 30,92 y 33,32) | Para ganar más, los corregidores llevaban dos cuentas. En una anotaban a los indios que cobraban. En la otra, a los que declaraban. | Los corregidores llevaban dos cuentas: a quiénes cobraron y a quiénes declararon. | libro · se escribe en dos columnas | Detalle: el libro abierto sobre la mesa | «COBRÓ» · «DECLARÓ» (p. 68) | 760 |
| M9 | 35,38 (quieta de 36,46 a 38,06) | La segunda era más corta. [C1, 1,60 s] | Las dos columnas no tienen el mismo largo. | columnas · no cuadran | Detalle más cerrado y quieto | Ninguno nuevo | 900 |
| **M10** | **38,06** (quieta hasta 41,40) | La diferencia se la quedaba el corregidor. [C2, 1,16 s] | **Golpe.** La diferencia entre lo cobrado y lo declarado se la quedaba el corregidor. | diferencia · se la queda | Primerísimo plano del libro | «la diferencia», en rojo (p. 68) | **1180** |
| **M11a** | 41,40 | La venta de cargos duró hasta 1812. | La venta de cargos siguió hasta 1812. | venta de cargos · dura | General: el sillón vacío | «cargos en venta hasta 1812» (p. 72) | 700 |
| **M11b** | 44,48 (rótulo a 47,12) | ¿Y el comerciante que compró el virreinato? El conde de Cañete nunca se sentó en el sillón. Murió en el viaje, antes de llegar a Lima. | El que pagó el sillón nunca se sentó en él: murió antes de llegar a Lima. | sillón · sigue vacío | Medio: el mismo sillón, más cerca | «el conde de Cañete», chico, el mismo rótulo de M3 (p. 71, n. 25) | 980 |
| M12 | 51,52–53,58, quieta, y después el sello | (sin voz: cola de 2,06 s) | El cargo se compraba arriba y se cobraba abajo. La regla vuelve y el anillo se cierra. | precio arriba · cobro abajo | General quieto y sello | La regla de 1696 con el anillo cerrado, sin rótulo nuevo | 600 |

### Las tres miniaturas nuevas, decisión por decisión

**M7c · la revisión de la década de 1720.** Tiene que decir que la doble cuenta se descubrió hacia 1720 y no en 1696.

- **La regla.** Vuelve en valor medio. El disco de 1696 queda hueco y apagado, y el tramo de 1720 a 1729 va en tinta gruesa.
  Así se ve la distancia entre el sillón (1696) y la revisión, sin que la voz tenga que decirla.
  - El rótulo va en letra de ficha a máquina, sin rojo y alineado al «1696» de la regla.
  - El tramo cubre toda la década porque Quiroz no da el año exacto («a finales del decenio de 1720», p. 68). No hay punto
    en 1729.
- **La lupa sobre el libro cerrado.** Es el «descubrió». El libro cerrado de M7c se abre en M8: es el mismo objeto.
- **Excepción que decide Dirección.** `solo_arbitraje.md` §1 dice que la regla sale a los 4,6 s y solo vuelve para sellar. Esta
  es una tercera aparición. La propongo porque la coordinación ofreció ponerla «en la regla o en el papel», y la regla es lo
  único que el espectador ya leyó como tiempo. Si Dirección no la acepta, la alternativa es mover el mismo rótulo a una ficha
  de papel atada al libro, sin regla.
- **Gris:** 199,7. No compite con el golpe.

**M7b · «a la fuerza».**
- El corregidor apoya la punta de la vara sobre la cabeza de la figura más baja de la fila. Es contacto, no golpe: no hay
  movimiento de impacto, nada cae y no hay sangre.
- Sonido ya dejó la vara sin sonido (AV-1 §5).
- No lleva rótulo: el dato lo dice la voz, y una tercera etiqueta en el tramo de contexto sobraría.

**M11a y M11b · 1812 y Cañete.**
- **M11a** es la antigua M11 sin la muerte: el sillón vacío con su precio y «cargos en venta hasta 1812».
- **M11b** es el mismo sillón, más cerca (de 700 a 980 px), sin el rótulo de 1812.
  - A 47,12 s vuelve chico «el conde de Cañete», el mismo de M3.
  - Cañete queda fuera de cuadro: no se especula sobre él.
  - El acercamiento es el cambio legible entre M11a y M11b, que si no serían dos estampas iguales.

## Prueba de grises (puerta V1)

**Medido:** el gris medio de cada miniatura rasterizada a 360 × 640 con Chromium headless, en luminancia de PIL (0 es negro y
255 es blanco).

| N.º | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M7b | M7c | M8 | M9 | **M10** | M11a | M11b | M12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Gris medio | 201,6 | 203,6 | 198,6 | 204,5 | 205,9 | 197,7 | 204,1 | 204,3 | 199,7 | 164,9 | 132,2 | **114,9** | 205,6 | 197,4 | 203,1 |

**El golpe (M10) sigue siendo el cuadro más oscuro y el más grande:**
- es el más oscuro, con gris 114,9; le siguen M9 (132,2) y M8 (164,9);
- su libro mide 1180 px. Lo que más se le acerca es el sillón de M11b, con 980 px, pero sobre papel claro (197,4).

Las tres miniaturas nuevas quedan en la afinidad clara de la exposición y del cierre, entre 197 y 205.

**El rojo:**
- Sigue solo en la diferencia: en el golpe, y repetido chico en M12.
- Siempre lleva una forma que lo nombra: recuadro, subrayado y rótulo.
- En grises da 93 sobre una página de 234.
- No hay rojo en M7b, M7c ni M11b, y tampoco en la regla.

## Los 6 conceptos (`conceptos.jpg`)

No cambian en esta vuelta. Los criterios se fijaron antes de evaluar:
- **claridad:** ¿se entiende a 360 px en 1 s?
- **pertinencia:** ¿dice la relación de la tarjeta sin agregar lo que Quiroz no dice?

| Concepto | Momento | Relación | Afirmación | Claridad | Pertinencia | Veredicto |
|---|---|---|---|---|---|---|
| C0-A | Cuadro 0 | Objeto con precio colgado | Un sillón de virrey tiene precio. | Alta: objeto y cifra en 1 s | Alta: dice «se compraba el cargo» | **Elegido (M1)** |
| C0-B | Cuadro 0 | Equivalencia: el sillón contra la plata, en la balanza | El cargo pesa lo mismo que 250 000 pesos. | Media: hay que leer dos platos | Media: la balanza sugiere «justicia», que compite con «compra» | Descartado |
| P-A | Proceso | Transferencia: el hilo del precio baja de piso en piso | El precio pagado arriba se reparte hacia abajo. | Alta: un eje y tres pisos | Alta, con una cautela: no dice que Cañete cobró | **Elegido (M4–M7b)** |
| P-B | Proceso | Carga: el sillón apoyado sobre la gente | El cargo se sostiene sobre los que pagan. | Alta | **Baja:** afirma que la base le pagó a Cañete, cosa que el libro no dice | Descartado (rigor) |
| G-A | Golpe | Comparación: dos columnas lado a lado | Lo cobrado es más largo que lo declarado, y la diferencia va en rojo. | Alta: un largo contra otro | Alta: es la escena de la tarjeta (p. 68) | **Elegido (M10)** |
| G-B | Golpe | Ocultación: la hoja de lo declarado tapa la de lo cobrado, y asoma la diferencia | Lo declarado tapaba lo cobrado. | Media: hay que entender que son dos hojas | Alta, pero agrega un gesto (tapar) que Quiroz no describe | Reserva para V2 |

## Rigor del dibujo

- **Texto en pantalla.** Todo sale de la biblia, del guion con la fe del Escribano o de `voz_trabajo.txt`, con su página. No
  hay comillas de cita en pantalla.
- **Rótulo de M7c.** Dice «revisión», como la voz, y no «revisita»: así la pantalla no introduce un término que no se define.
  La fecha queda como década, sin año inventado.
- **Las rayas de conteo son esquemáticas.** No representan ninguna cifra: Quiroz no da cuántos se cobraban ni cuántos se
  declaraban. La proporción de 8 a 5 filas del golpe solo hace visible el largo.
- **No se especula sobre Cañete.** En M11a y M11b queda fuera de cuadro. La base cargada de M12 está bajo el cargo, no bajo
  su persona.

## Para las otras sillas

- **Mairena y Dirección.** M3 rotula «el conde de Cañete, comerciante» a los 3,00 s, pero la voz nueva solo dice «un
  comerciante» y nombra a Cañete a los 47,12 s. Hay tres caminos:
  - dejar el rótulo en M3, para que la pantalla aporte el nombre que la voz calla;
  - dejarlo solo en «comerciante»;
  - guardar el nombre para M11b.

  Hoy el dibujo hace lo primero, como pide el guion.
- **Estructura.**
  - El contexto termina a 14,14 s, por encima del tope de 12 s (AV-1). No es decisión de Dibujo.
  - La base de M12 sigue en el 48 % de la zona segura.
- **Animación:**
  - en M7b, la vara baja `pesado` hasta tocar, sin rebote;
  - en M7c, el tramo de la regla se traza (`ligero`) y entra la lupa;
  - en M8, la pluma escribe «COBRÓ» a 30,92 s y «DECLARÓ» a 33,32 s;
  - en M10, el recuadro rojo se traza `solemne` a 38,18 s, con «diferencia»;
  - en M11b, el acercamiento es la única cámara con motivo: el regreso al sillón que nadie ocupó.

## Pendiente y no hecho

- Desconocido: los tiempos de trabajo de esta silla, que no se midieron (`null`).
- No se hizo render de video. No se tocaron `videos/00x-*` ni `recursos/manifiesto.json`. No hay commit.
