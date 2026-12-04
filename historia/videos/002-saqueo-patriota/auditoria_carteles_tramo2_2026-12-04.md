# Auditoría de carteles · Ep. 2 «Saqueo patriota» · tramo 2 (s04–s06, 6:01–10:59)

Fecha: 2026-12-04. Material: 119 cuadros a 1080p, uno cada 2,5 s (f10875–f19725), cotejados con
`animatic_escenas.py` (líneas 370–626), `escenas.json` (props resueltas de s04, s05 y s06) y la voz
(`narracion_tiempos.json`; en s05 manda el montaje de `escenas.json`, que tiene 17 s más de aire que la toma).
Criterio: `historia/CLAUDE.md` §5 (reglas de cuadro) y §8 (enseñar). Pedido de Gerson: disposición, cantidad,
agrupación y necesidad de los carteles.

## Resumen

1. **Las piezas se cuelgan junto a la idea equivocada.** La recreación de La Fuente que acusa (`LF_ACUSA`, «ACUSA ·
   Q, P. 138, N. 27») cae entre Bolívar «RECOMPENSADO 1826» y Tudor (7:30 y 10:40): parece que La Fuente señala a
   Tudor. La ficha de los oficiales de Bolívar (`OFI_BOL`, 8:10) cae entre RECLAMO, BILLETE y el CONGRESO 1826 de
   s03. Paroissien y Kinder, la relación central de s04, nunca están juntos en un cuadro.
2. **Los rótulos que dicen la relación se pierden.** «NEGOCIOS PRIVADOS» queda bajo la foto de Cochrane y cortado
   por el borde (7:05); «EL IMPUESTO NO LLEGA», la clave del contrabando, queda cortado («IPU», 9:55);
   «SUELDOS IMPAGOS» y «PRIMER PRESIDENTE DEL PERÚ» se cortan por la derecha; «EL CONTRATISTA DEL PRÉSTAMO» no
   se llega a ver.
3. **Se repite el error de s00: las barras vacías.** En el bono (6:40–7:00) y en «la mitad» (8:04–8:08) el
   reacomodo saca el texto de sus barras: «LO QUE DEBE: 100» sube a y 240 y la barra roja queda muda. En el bono
   hay 7 rótulos a la vez, todos con la misma caja negra y el mismo peso.
4. **El cursor del riel muestra años falsos.** `Linea.tsx` redondea el año fraccionario: Witt (4 de julio de
   1825) sale «1826» y los enviados (septiembre de 1822) salen «1823». Es una fecha errada en pantalla y se
   repite en todo el video.
5. **Acumulación del Ep. 1.** Rótulos de escenas anteriores siguen en el cuadro de la idea nueva: ACREEDOR y
   ADENTRO junto a los enviados (6:12), «¿CÓMO NACE ENDEUDADO…?» junto a Kinder (6:20 y 10:42), Cochrane,
   OFICIALES PREMIADOS y la ventana vacía «EL CALLAO · 1821» junto al Congreso de 1823 (7:07–7:35), y Bolívar
   ansioso y «TAPAR EL SAQUEO» encima del contrabando (9:55). En el peor cuadro (7:32) hay unos 11 rótulos
   legibles.
6. **Los cierres no juntan la idea.** s05 cierra con una ficha de £1 800 000 al borde, una franja «BOLSA CERRADA»
   sobre corcho vacío y la pregunta encima de una pared de ~70 papeles ilegibles (9:00–9:12). s06 cierra con
   prefecto, fortuna y una ley que la voz no nombra, y sin el mar ni Londres, que es justo lo que recapitula el
   «Entonces».
7. **Lo que funciona, y hay que cuidarlo:** la apertura de s05 (7:37–7:57: ficha, Robertson y tira, máximo 3
   rótulos, todo legible), la ventana del mar (9:20–9:35), el grupo Witt → Gibbs (10:05), la secuencia Arequipa →
   muelle y el marco de La Fuente que se completa junto a Riva-Agüero (10:47).

## Cuenta

| Medida | Valor | Cómo se midió |
|---|---|---|
| Rótulos nuevos declarados en el tramo | 85 en 8:58 ≈ **17,1 por minuto** (s04: 28 en 1:34 ≈ 17,8/min · s05: 29 en 1:32 ≈ 18,9/min · s06: 28 en 1:52 ≈ 15,0/min) | Recorrido de `escenas.json`: piezas, capas de ventana, etiquetas, flechas con texto y `encima` con `en ≥ 0`. No cuenta las tarjetas de hito del riel ni los sellos: el número real es mayor |
| Cuadros con más de 2 rótulos nuevos (entrados en los 5 s previos) | **19 de 119 (16 %)**: 6:15, 6:27.5, 7:05, 7:30 (4), 7:32.5 (4), 8:00, 8:02.5 (4), 8:05, 8:10, 8:12.5, 8:20 (4), 8:25, 8:27.5, 9:47.5, 9:50, 9:52.5, 10:12.5, 10:35, 10:37.5 | El mismo listado, en una ventana deslizante de 5 s sobre los 119 cuadros |
| Máximo de rótulos simultáneos legibles (≥ ~18 px) | **~11** en 7:32.5 (cierre de s04, Riva-Agüero) · **7** en 6:45–7:00 (ventana del bono) · **~8** en 8:15 (oficiales con s03) y en 9:55 (contrabando con s03/s05) · **7** en 8:45 (diplomáticos) | Conteo a ojo en esos cuadros (pies de foto incluidos) |
| Máximo de rótulos simultáneos en total | ~40 en 6:02–6:07 y ~70 en 9:00–9:12: vistas del riel entero, todo ilegible (6–12 px) | A ojo |
| Rótulos simultáneos en cada uno de los 119 cuadros | **no medido** | Solo se contaron los cuadros citados |
| Rótulos que salen de cuadro o los tapa otra pieza | 8: definición del BONO, NEGOCIOS PRIVADOS, PRIMER PRESIDENTE DEL PERÚ, COMISIÓN: 2 %, SUELDOS IMPAGOS, EL IMPUESTO NO LLEGA, «LLEGA AL PERÚ: LA OTRA MITA[D]» (lo tapa el gato), pie de Bolívar ansioso (se sale de la tarjeta) | Revisión cuadro a cuadro |

La lectura a 17 car/s casi nunca es el problema en este tramo: los rótulos duran lo suficiente. Lo que falla es
**cuántos hay**, **dónde caen** y **qué dicen**.

## Hallazgos

Severidad: **alta** (no se entiende la idea o se entiende mal), **media** (cuesta leer o distrae), **baja**
(pulido). «Sobra» quiere decir quitarlo; «más corta», conservar el dato con menos texto.

### En todo el tramo

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 6:15 · f11250; 9:57.5–10:07 · f17925–f18225 | Cursor del riel («1823», «1826») | `src/components/expediente/Linea.tsx` (líneas 257 y 425) usa `Math.round(cursor)`. 1822-09 (enviados) se lee «1823»; 1825-07-04 (Witt, Gibbs) se lee «1826», junto a la ficha que dice «4 DE JULIO DE 1825». También hay dos «1826» a la vez (10:00) | **alta** | `Math.floor(cursor)` en las dos líneas, o mostrar el `rotulo` del hito activo. Verificar en 6:15 (debe decir 1822) y en 10:00 (debe decir 1825) |
| 6:02–6:08 · f10875–f11025; 9:00–9:12.5 · f16200–f16575 | El riel entero (~40 y ~70 papeles) | Paredes de papelitos de 6 a 12 px durante 6 s y 12 s. La segunda lleva encima la pregunta de s05 y la primera frase de s06 | media | Si la vista general se queda, que las fichas y tiras se atenúen a ~0,35 y solo brillen los dos carriles y la marca del año del que se habla (1822 en la primera; 1825-1826 en la segunda). Que dure ≤ 3 s |
| Todo el tramo | Fichas, tiras, flechas y textos de ventana | Jerarquía plana: casi todo va a 26–34 px, en la misma caja negra (ventanas) o el mismo papel (corcho). El dato clave del párrafo (75, £1 800 000, SIN PAGAR NADA) pesa lo mismo que su nota al pie | media | Un nivel por párrafo: la cifra o el concepto clave a 44–50 px, en papel claro o con filete rojo; lo demás a 26 px y atenuado cuando ya se dijo |

### s04 · el primer préstamo (6:01–7:34)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 6:10 · f11100 | «SEGUNDA PASADA, POR EL CARRIL DE AFUERA» (Tx en `V_CITY`) | Es el lenguaje del montaje, no del espectador. La voz dice «Volvamos a 1822, a Londres» | baja | Quitar. Basta con el rótulo de la ventana «1822 · LONDRES». Si hace falta orientar, «AFUERA · LONDRES» (el nombre del carril, que ya existe) |
| 6:12.5–6:17.5 · f11175–f11325 | «ACREEDOR = AQUEL A QUIEN SE LE DEBE · DLE» y «ADENTRO · EL PERÚ / LA DEUDA CON LA PROPIA GENTE DEL PAÍS» | Rótulos de s01 y s03 junto a la tira de los enviados: tres definiciones en el cuadro de una idea nueva | media | Atenuar la definición de ACREEDOR al cerrar su párrafo en s03 (`atenua`) y bajar el carril ADENTRO a 0,35 mientras la cámara está en el carril de afuera |
| 6:11–6:17 · f11138 | «ENVIADOS DE SAN MARTÍN A LONDRES / NEGOCIAN EL PRÉSTAMO» (`ENVIADOS`) + «GARCÍA DEL RÍO» sin cargo | La tira repite la voz («lo negociaron dos enviados y amigos de San Martín»). García del Río lleva solo el nombre; Paroissien sí lleva su cargo | baja | Más corta: «ENVIADOS DE SAN MARTÍN» (22 car.). Que García del Río lleve su `segun`, como Paroissien, si `fuentes.md` lo respalda [VERIFICAR] |
| 6:17–6:20 · f11318–f11400 | «EL CONTRATISTA DEL PRÉSTAMO» (flecha PAROISSIEN → KINDER) | No se ve: la flecha cruza el cuadro sin su rótulo y llega a Kinder sin Paroissien a la vista. Kinder ya lleva «BANQUERO» | media | Quitar el texto de la flecha. Ver el siguiente hallazgo para el encuadre |
| 6:20–6:25 · f11400–f11550; 7:10; 10:42 | «¿CÓMO NACE ENDEUDADO UN PAÍS QUE ACABA DE LIBERARSE? / LA PREGUNTA DEL EPISODIO» (pieza de s00/s01) | Es el texto más grande del cuadro (serif ~40 px) y compite con Kinder, que es la persona nueva | media | Atenuarla (0,35) desde el final de s01. La pregunta vuelve al final del episodio; no tiene que estar viva en el corcho |
| 6:24–6:32 · f11528–f11775 | «BONO = PAPEL DE DEUDA QUE SE COMPRA Y SE VENDE / SU PRECIO SE CUENTA SOBRE 100» (etiqueta de `bono-viejo-1822.png` en `V_BONO`) | Cortada por el borde izquierdo («NO = PAPEL…», «RECIO SE…») todo el tiempo de la ventana. El caballero la tapa en 6:30. Transcribe la frase de la voz | **alta** | Más corta: «BONO = PAPEL DE DEUDA» (21 car.), una línea; «£100» ya dice «sobre 100». Mover el bono a x 640 o la etiqueta a `lado="derecha"`, y comprobar en 6:30 que se lee entera |
| 6:29–6:40 · f11687 | «QUIEN LO COMPRA LE PRESTA AL PERÚ» (etiqueta de `caballero-compra-bono`) | Cae a la derecha, a ~500 px del caballero, y queda entre «EL PERÚ DEBE» e «INTERÉS»: parece otro dato de la columna | media | Etiqueta pegada al caballero (`lado="abajo"`, y ≈ 900), o quitarla: la imagen del caballero que paga ya lo dice |
| 6:32–6:41 · f11764–f12000 | «EL PERÚ DEBE: 100 LIBRAS» + «INTERÉS: 6 % AL AÑO»; luego «LO QUE DEBE: 100» y «6 % AL AÑO, SOBRE LA DEUDA CONTRATADA · Q, P. 138, N. 25» | Cuatro rótulos para dos datos: el 100 y el 6 % salen dos veces cada uno. En 6:40 están «LO QUE DEBE: 100» y «EL PERÚ DEBE: 100 LIBRAS» uno encima del otro | media | Quitar «EL PERÚ DEBE: 100 LIBRAS» y «INTERÉS: 6 % AL AÑO». Dejar una sola nota del interés, chica, junto a la barra roja: «6 % AL AÑO SOBRE LOS 100» |
| 6:40–7:00 · f11995–f12600 | «LO QUE DEBE: 100» (Tx sobre `rect … "#7B2D18"`) y «LO QUE RECIBE: 75» (Tx sobre `rect … "#5e6b4e"`) | El mismo error del gancho (tramo 1): el reacomodo saca los textos de sus barras (y 420 → 240 y y 560 → 640). Las dos barras quedan vacías y el 100 se lee lejos de la barra roja. Es el dato central de s04 | **alta** | Que el reacomodo no mueva textos con `respaldo=False` puestos sobre una caja (marca `fijo=True`, o agrupado con su `rect`). Texto dentro: «DEBE 100» y «RECIBE 75». Verificar en 6:45 |
| 6:47–7:00 · f12318–f12600 | «USURA = INTERÉS EXCESIVO EN UN PRÉSTAMO» + «DLE · MAYOR QUE EL QUE LA LEY PERMITÍA» | La definición está bien (concepto nuevo), pero la segunda línea transcribe la voz y suma el 7.º rótulo del cuadro | baja | Pasar «DLE» a la referencia chica (`ref`) y quitar «MAYOR QUE EL QUE LA LEY PERMITÍA» |
| 6:45–7:00 · f12150–f12600 | Tablero del bono al final del párrafo | Siete rótulos a la vez (£100, DEBE, 6 %, RECIBE, USURA, DLE, BONO cortado), todos con la misma caja negra. No se ve «recibe 75, debe 100»: se ve una lista | media | Con las correcciones de arriba quedan cuatro: £100 sobre el bono, las dos barras con su texto dentro y USURA. La barra roja y USURA (con su subrayado) son lo único en rojo |
| 6:57–7:00 · f12525–f12600 | Ventana `V_BONO` (cierra en `neg - 0.3`) | La ventana sigue tres segundos dentro del párrafo siguiente («Mientras negociaba con Kinder…»): imagen y voz hablan de cosas distintas | media | Cerrar en `S.F("mayor que el que la ley permitía") + 1.5` (respiro con el tablero quieto) y que la cámara llegue al corcho antes de «Mientras negociaba» |
| 7:00–7:07 · f12613–f12812 | «NEGOCIOS PRIVADOS» (flecha PAROISSIEN → KINDER), ««CERRANDO UN TRATO»» (`P_TRATO`), «TRATOS IMPROPIOS E INCOMPATIBLES CON SU MISIÓN / ASÍ LOS LLAMA QUIROZ» (`IMPROPIOS`) | La flecha clave queda bajo la foto de Cochrane (s02) y cortada por el borde («OCIOS PRIVADOS»). Paroissien no está en el cuadro; la recreación «CERRANDO UN TRATO» no dice de quién es. La tira IMPROPIOS flota arriba, lejos de los dos | **alta** | Un plano `cerca` en `neg` con `["PAROISSIEN", "KINDER", "P_TRATO"]` (los dos con su nombre a la vista). Rótulo de la flecha con `lado=-1`, lejos de Cochrane. Pie de P_TRATO: «PAROISSIEN, CERRANDO UN TRATO». IMPROPIOS debajo del par (y ≈ YA + 520). «ASÍ LOS LLAMA QUIROZ» puede ir a la `ref` |
| 7:07–7:35 · f12825–f13650 | Cochrane, «OFICIALES PREMIADOS…» y la ventana «EL CALLAO · 1821» (piezas de s02) | Junto al Congreso de 1823 y a Riva-Agüero quedan tres piezas de otra idea. La ventana de El Callao se ve como un recuadro de olas con una banda negra, sin contenido legible, y es la masa más grande del cuadro | media | Atenuar las piezas de s02 al cerrar su escena. Si la ventana de El Callao tiene que quedarse, que su miniatura muestre el último cuadro con contenido, no el fondo del agua |
| 7:15–7:22 · f13050–f13275 | «PRIMER PRESIDENTE DEL PERÚ» (`T_RIVA`, `cam=False`) | Cortada por el borde derecho («PRIMER PRESIDENTE I…») durante 7 s y a ~150 px a la derecha de la foto. Recién se lee entera en 7:25 | media | Ponerla bajo la foto de Riva-Agüero (mismo dx 200, y = YB + 170) o como `segun` de la foto: «PRIMER PRESIDENTE» |
| 7:24–7:35 · f13319 | «SEGÚN LA ACUSACIÓN: PARA ÉL Y PARA SUS SOCIOS / SOLO ACUSADO» (`SEGUN_AC`) + «100 000 PESOS Y TIERRAS / SEGÚN LA ACUSACIÓN» (flecha) | «Según la acusación» sale dos veces y la tira transcribe la voz | baja | Más corta: «PARA ÉL Y SUS SOCIOS · SOLO ACUSADO» (34 car.) |
| 7:28–7:35 · f13430–f13650 | «LO DEPONE, 1823» y ««ESPANTOSA DILAPIDACIÓN»» (dos flechas LAFUENTE → RIVA) + «PRIMER PRESIDENTE DEL PERÚ» | Tres rótulos apilados a la derecha de Riva-Agüero y dos flechas que salen del mismo punto: no se sabe qué rótulo va con qué flecha | media | Una sola flecha de La Fuente a Riva-Agüero, con «LO DEPONE Y LO ACUSA · 1823»; «ESPANTOSA DILAPIDACIÓN» como cita en la ficha de La Fuente, con su página |
| 7:28–7:30 · f13442–f13500 (y 10:40 · f19200) | Recreación de La Fuente que acusa, pie «ACUSA · Q, P. 138, N. 27» (`LF_ACUSA`, dx 1140) | Cae en el grupo de 1824: entre Bolívar «RECOMPENSADO 1826», Tudor «CÓNSUL DE EE. UU.» y «CARTA DEL 3 DE MAYO DE 1824». Parece que La Fuente señala a Tudor. El plano de respiro (`S.plano(... ["RIVA", "LAFUENTE", "LF_ACUSA", "CONGRESO23"])`) no la muestra junto a Riva-Agüero | **alta** | Quitarla (las flechas ya dicen que lo acusa), o colgarla bajo la foto de La Fuente (dx 760, y = YB + 330), con el pie «LA FUENTE ACUSA A RIVA-AGÜERO». Verificar en 7:32 que acusador y acusado estén en el mismo cuadro |
| 7:32.5–7:35 · f13575–f13650 | Tablero de cierre de s04 | ~11 rótulos legibles de cuatro ideas (Paroissien, Congreso, Riva-Agüero, El Callao de s02). El cambio de la escena («entrega 75, debe 100, lo negocia alguien con negocios propios») no está en el cuadro | media | Con lo anterior quedan Congreso, Riva-Agüero y La Fuente con una flecha. Para el «entonces» de la escena, que el respiro final abra hasta la miniatura del bono (barras con texto) y el par Paroissien–Kinder |

### s05 · el segundo préstamo y el impago (7:35–9:07)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 7:37–7:52 · f13731–f14175 | «SEGUNDO PRÉSTAMO · ENERO DE 1825 / £616 000 · OTRA VEZ CON KINDER» (`CONTRATO25`), «ROBERTSON / AGENTE DEL PERÚ», flecha «COMISIÓN: 2 %» | Funciona: tres rótulos, juntos y legibles. Dos detalles: el título se corta en «· ENERO DE 1825» (el punto medio queda al comienzo de la línea) y «COMISIÓN: 2 %» se va por arriba en cuanto la cámara baja (7:52) | baja | Título «ENERO DE 1825 · 2.º PRÉSTAMO» o `w` mayor para que el corte caiga en el punto. Rótulo de la flecha con `lado=1`, debajo |
| 7:52–7:57 · f14159 | «KINDER NO ENTREGA EL DINERO CONVENIDO / EL ESTADO NO PUEDE CUBRIR LOS INTERESES» (`NOENTREGO`) | Transcribe la frase entera de la voz. Kinder no está en el cuadro | baja | Más corta: «KINDER NO ENTREGA LO CONVENIDO» (29 car.); quitar el subtítulo |
| 7:58–8:02 · f14345–f14475 | «COMISIONES», «GASTOS», «INTERESES COBRADOS DE ENTRADA / SE DESCUENTAN ANTES DE ENTREGAR» (etiquetas en `V_MITAD`) | Tres rótulos nuevos en 2 s (más el título, 4 en 5 s). Los dos primeros van bajo su montón y el tercero encima del suyo, inclinado y en dos líneas: rompe la fila | media | Las tres etiquetas debajo, a la misma altura y del mismo tamaño. Más corta: «INTERESES» (el subtítulo transcribe la voz y la explicación ya va en «cobrados de entrada») |
| 8:04–8:08 · f14536–f14625 | «SE QUEDA EN LONDRES: LA MITAD» y «LLEGA AL PERÚ: LA OTRA MITAD» (Tx sobre las dos `rect`) | Otra vez el texto fuera de su barra (encima, no dentro). El gato (mascota 4) tapa «MITA[D]» | media | Texto dentro de la barra (`fijo=True`): «QUEDA EN LONDRES: 50» y «LLEGA AL PERÚ: 50». Mover el gato a x ≤ 1550 o subir las barras a y 800 |
| 8:10–8:15 · f14696–f14850 | «OFICIALES DEL EJÉRCITO DE BOLÍVAR / PAGOS EXAGERADOS CON LO POCO QUE LLEGÓ» (`OFI_BOL`) y «ESPERABA «ANSIOSAMENTE» LOS FONDOS» (`BOL_ANSIOSO`) | Cuelgan entre piezas de s03 («RECLAMO CONTRA EL ESTADO…», «EL CONGRESO · 1826», «BILLETE = PAPEL QUE PRO…» cortado, «TAPA[R]…» cortado). ~8 rótulos legibles. El pie de Bolívar se sale de la tarjeta («LOS FONDOS» queda en el corcho) | **alta** | Colgarlas en el carril de afuera, junto a la ventana de la mitad (es la misma idea: a dónde fue lo que llegó), o atenuar el grupo de s03 mientras dura el plano. Pie: «ESPERABA LOS FONDOS» con `w` que quepa en la tarjeta |
| 8:17–8:25 · f14913–f15138 | «FINES DE 1825 · SE DESPLOMA LA BOLSA», «EL PRECIO DEL BONO PERUANO», «IMPAGO · 1826», «30» (capas de `V_PATIO`) | El «30» (rojo sobre barra roja, poco contraste) entra en 8:24.6, cuando la ventana ya es una miniatura: no se ve nunca a tamaño de lectura. La tira `A30` entra a la vez y dice lo mismo | media | Quitar el «30» de la ventana; el 30 lo dice la tira. O que el 30 entre antes de cerrar la ventana, en papel claro sobre la última barra |
| 8:24–8:42 · f15141 | ««…LOS FONDOS DEL PERÚ QUE ALGÚN DÍA HAN DESCENDIDO A 30» / 30 LIBRAS POR CADA 100 QUE PROMETÍAN» (`A30`) | La cita y su traducción funcionan. El subtítulo transcribe la voz | baja | Más corta: «30 DE CADA 100» como subtítulo |
| 8:34–8:42 · f15430–f15600 | «SIN SUELDO: ACREEDORES DEL MISMO ESTADO QUE REPRESENTABAN» (`SUELDOS`) + flecha «SUELDOS IMPAGOS» | La tira transcribe la frase. La flecha es un ganchito de ~30 px y su rótulo se corta por la derecha («SUELDOS IMPAGO…»). Los dos dicen lo mismo | media | Quitar el texto de la flecha. Tira más corta: «SIN SUELDO: ACREEDORES DE SU PROPIO ESTADO» (40 car.) |
| 8:41–8:50 · f15656 | «SE ENRIQUECEN CON COMISIONES Y TRATOS IMPROPIOS · QUIROZ, P. 140» (`TRATOS5`) + medallón «SEGÚN ALFONSO W. QUIROZ» | Transcribe la frase. Con el medallón, «según Quiroz» sale dos veces (la `ref` ya lo dice) | baja | Más corta: «SE ENRIQUECEN CON COMISIONES» (28 car.) |
| 8:48–8:53 · f15848–f15975 | «≈ £1 800 000 / LA DEUDA QUE QUEDA EN LONDRES» (`DEUDA18`) | Es el «Entonces» de la escena y entra al borde derecho, del mismo tamaño que las tiras de al lado. El grupo de los diplomáticos sigue encendido (6 rótulos) | media | Que el grupo de los diplomáticos se atenúe cuando entra la ficha, y que la cámara se cierre sobre ella (único rótulo encendido) |
| 8:54–8:58 · f16025–f16125 | «BOLSA CERRADA PARA EL PERÚ · 1826 → 1849» (`encima`) | Franja grande sobre corcho vacío: la barra del riel a la que se refiere queda arriba, a ~10 px, con su propio texto. El rótulo grande no tiene a qué pegarse | media | Encuadrar la barra BOLSA CERRADA del riel (que se vea su largo, 1826 → 1849) y quitar el `encima`, o ponerlo pegado a la barra a ~36 px |
| 8:58–9:07 · f16131–f16425 | «¿CON QUÉ IBA A PAGAR EL PERÚ ESA DEUDA, / Y QUIÉN IBA A COBRAR POR ARREGLARLA?» (`encima`) | Transcribe la pregunta, sobre una pared de ~70 papeles ilegibles. La pregunta como cierre de sección puede quedarse (es una pregunta abierta, §7), pero la imagen detrás no junta nada | media | Mantener la pregunta y cambiar el fondo: el tramo 1822-1826 del carril de afuera con solo tres piezas encendidas (bono 75/100, la mitad, £1 800 000). El resto a 0,35 |

### s06 · la plata que se iba por mar (9:07–10:59)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 9:14–9:20 · f16635 | «POR MAR / TERCERA PASADA POR LOS MISMOS AÑOS» (`CARRIL_M`) | «Tercera pasada» es lenguaje del montaje | baja | Más corta: «POR MAR · 1819-1825» |
| 9:20–9:26 · f16815 | «BARCOS DE GUERRA BRITÁNICOS» (`V_MAR`, entra en `m27 - 6.0`) | Entra unos 3 s antes de que la voz diga «los barcos de guerra británicos» | baja | `en = S.A("los barcos de guerra británicos")` |
| 9:30–9:37 · f17120 | «LA CUENTA DEL CÓNSUL · UNA PARTE, DE CONTRABANDO (SEGÚN QUIROZ)» (`V_MAR`) | 63 caracteres a 26 px, puestos encima de la cifra principal y sobre el casco del bergantín: la nota queda más arriba que el dato | baja | Debajo de «27 MILLONES…» y más corta: «CUENTA DEL CÓNSUL RICKETTS · UNA PARTE, DE CONTRABANDO» |
| 9:37–9:55 · f17313 | «PLATA PIÑA = PLATA RECIÉN SACADA / DEL MINERAL, TODAVÍA SIN SELLAR» (`T_PINA`) | Es la definición de un concepto nuevo (bien), pero copia la frase de la voz palabra por palabra | baja | Más corta: «PLATA PIÑA = PLATA SIN SELLAR» (29 car.) |
| 9:43–9:55 · f17493 | «IMPUESTO A LA PLATA / ANTES DE VENDERSE · PAGARLO ERA «QUINTAR»» (`IMPUESTO`) | Cuelga debajo de la plata piña, fuera de la cadena mina → comerciante → barco: el ojo no ve que el impuesto es el paso que se salta | media | Colgarla encima de la cadena, entre la mano y el barco (dx ≈ 1620, y = YM − 260), para que la flecha roja «no llega» cruce la cadena |
| 9:45–9:52 · f17571, f17689 | «PASO 2», «PASO 3» (flechas `flujo`) | No hay «PASO 1». La voz no numera los pasos: son rótulos sin contenido | baja | Quitar el texto de las dos flechas, o numerar las tres imágenes (1 · 2 · 3) |
| 9:47–9:55 · f17617, f17754 | «EL MINERO SE LA VENDE ANTES A UN COMERCIANTE» (`T_MANO`) y «EN UN BARCO DE GUERRA EXTRANJERO: SALE SIN PAGAR NADA · Q, P. 545» (`T_BARCO`) | Las dos transcriben la voz. La segunda tiene el dato clave («SIN PAGAR NADA») al final de 52 caracteres | media | `T_MANO` sobra (la imagen de la mano con monedas y la voz lo dicen). `T_BARCO` más corta: «SALE SIN PAGAR NADA» (19 car.) a 40 px, con filete rojo |
| 9:52–9:57 · f17760–f17850 | «EL IMPUESTO NO LLEGA» (flecha PINA → IMPUESTO, `no_paso`) | Es el sentido del párrafo y no se lee: el rótulo queda cortado por el borde izquierdo («IPU») y la flecha mide unos 20 px | **alta** | Con la ficha movida (fila anterior), la flecha cruza el cuadro y su rótulo queda dentro. Verificar en 9:55 que «EL IMPUESTO NO LLEGA» se lea entero |
| 9:55 · f17850 | Plano de los tres pasos | Entran Bolívar ansioso (s05, con el pie fuera de la tarjeta), «TAPAR EL SAQUEO CON MÁS DEUDA PÚBLICA» (s03) y restos de RECLAMO y BILLETE, arriba del cuadro. Los textos de la cadena quedan a ~16 px | media | `emax` mayor (≈ 1.0) para que la cadena llene el cuadro, y atenuar lo de s03 y s05 en ese tramo del corcho |
| 9:57–10:07 · f17918–f18225 | «HEINRICH WITT / COMERCIANTE ALEMÁN · LO ESCRIBE EN SU DIARIO / TESTIGO · 4 DE JULIO DE 1825» (`WITT`), «CASA ANTONY GIBBS / CASA COMERCIAL INGLESA», flecha «60 000 DÓLARES» | Funciona: agrupados, legibles y la fecha exacta aporta. Solo «LO ESCRIBE EN SU DIARIO» transcribe | baja | Ficha: «HEINRICH WITT · COMERCIANTE ALEMÁN» y «DIARIO · 4 DE JULIO DE 1825» |
| 10:08–10:16 · f18243–f18450 | «EL ARRIERO TRAE PLATA PIÑA DESDE AREQUIPA» y «UN PILOTO SE COMPROMETE A SUBIRLA A UN BARCO DE GUERRA» (Tx en `V_AREQUIPA`) | Las dos transcriben la voz. La imagen (arriero, recua, Misti) ya lo cuenta y el título de la ventana dice «DE AREQUIPA AL CALLAO · 1825» | media | Quitar las dos. Si se quiere fijar el dato: una sola línea, «PLATA PIÑA · AREQUIPA → CALLAO» |
| 10:18–10:24 · f18543 | «SE HIZO ESA NOCHE, SIN CONTRATIEMPOS · DIARIO DE WITT» (`V_MUELLE`) | Transcribe la voz y se compone como cita sin comillas. El momento pide silencio visual (seis segundos sin voz, solo el bote) | baja | Quitar, o dejar solo «DIARIO DE WITT · 4 JUL. 1825». Si va como cita, textual y con comillas, cotejada con la ficha [VERIFICAR] |
| 10:28–10:37 · f18856–f19125 | Cursor «1828» y flecha «INFORME DE 1831» | El cursor marca 1828 mientras la flecha dice 1831 | media | Que el cursor siga al hito del informe (`h-barrere-1831`), o explicar la diferencia. Si 1828 es el año del cargo de prefecto, que lo diga la ficha [VERIFICAR] |
| 10:30–10:59 · f18856 | «PREFECTO = LA AUTORIDAD DEL GOBIERNO EN UN DEPARTAMENTO» (`PREFECTO`) y «LA FUENTE, PREFECTO» (`LF_MANOSO`) | La definición va bien y entra con su palabra. El pie no dice dónde fue prefecto, y la voz sí lo dice («como prefecto de Arequipa») | baja | Pie: «LA FUENTE · PREFECTO DE AREQUIPA» |
| 10:37–10:59 · f19110 | «FORTUNA: AL MENOS 200 000 PESOS / PROTEGE EL CONTRABANDO Y DESVÍA FONDOS PÚBLICOS / SEGÚN BARRÈRE» (`FORTUNA`) | Se clava encima de la tira PREFECTO (el alfiler la pisa) y lejos de La Fuente. El subtítulo transcribe la voz | media | Colgarla bajo «LA FUENTE, PREFECTO» (dx 40, y = YB + 330) y más corta: «FORTUNA: AL MENOS 200 000 PESOS · SEGÚN BARRÈRE» |
| 10:52–10:59 · f19585–f19725 | «LEY DE ADUANAS: PENA DE MUERTE / PARA EL CONTRABANDO CON AYUDA DE FUNCIONARIOS / SE APLICÓ RARA VEZ» + sello «RARA VEZ» (`LEY_ADUANA`), «LOS ADUANEROS / DEBÍAN DETENERLA» (`ADUANEROS`) | La ley es un dato que la voz no nombra, y entra en el «Entonces», cuando el cuadro debería juntar lo dicho. «RARA VEZ» sale dos veces. «DEBÍAN DETENERLA» transcribe. La ficha no lleva página en pantalla | media | Quitar `ADUANEROS`. Si la ley se queda, que la nombre la voz antes del «Entonces» y lleve su página [VERIFICAR fuente]; quitar «SE APLICÓ RARA VEZ» del subtítulo (lo dice el sello) |
| 10:48–10:59 · f19500–f19725 | Tablero de cierre de s06 | El «Entonces» recapitula Londres, el mar y las autoridades, pero el cuadro solo muestra al prefecto. Ni el barco ni la plata piña ni Londres están a la vista: no hay una imagen que junte la sección (§8) | **alta** | Para el «Entonces», abrir a un plano del riel 1824-1831 con tres piezas encendidas: la barra BOLSA CERRADA (Londres), la cadena del contrabando (mar) y La Fuente prefecto (tierra). El resto, a 0,35 |

## Errores del Ep. 1 que se repiten

| Error | Dónde en este tramo |
|---|---|
| Acumulación sin limpiar (rótulos viejos en el cuadro de una idea nueva) | ACREEDOR y ADENTRO (6:12); «¿CÓMO NACE…?» (6:20, 7:10, 10:42); Cochrane, OFICIALES PREMIADOS y EL CALLAO 1821 (7:07–7:35); RECLAMO, BILLETE y CONGRESO 1826 junto a los oficiales (8:10); Bolívar ansioso y TAPAR EL SAQUEO junto al contrabando (9:55) |
| Etiquetas que no se van con su ventana o su párrafo | `V_BONO` 3 s dentro del párrafo de Paroissien (6:57–7:00); el grupo de los diplomáticos encendido cuando entra £1 800 000 (8:48) |
| Texto encima de texto o de otra pieza | NEGOCIOS PRIVADOS bajo Cochrane (7:05); FORTUNA sobre PREFECTO (10:37); el gato sobre «LLEGA AL PERÚ» (8:07); el caballero sobre la definición del bono (6:30) |
| Texto fuera de su caja (reacomodo automático) | Barras de la deuda y lo recibido (6:40–7:00); barras de la mitad (8:04–8:08) |
| Cortado por el borde | BONO (6:24–7:00), PRIMER PRESIDENTE (7:15–7:22), NEGOCIOS PRIVADOS (7:05), COMISIÓN: 2 % (7:52), SUELDOS IMPAGOS (8:37–8:42), EL IMPUESTO NO LLEGA (9:55) |
| Jerarquía plana | Ventana del bono (7 cajas negras iguales); la ficha de £1 800 000 pesa lo mismo que las tiras de al lado |
| Tableros de cierre que no se leen | Riel entero en 6:02–6:08 y 9:00–9:12; cierres de s04, s05 y s06 sin una imagen que junte la idea |

## Orden sugerido de corrección

1. El cursor del riel (`Math.floor`): un cambio arregla todas las fechas.
2. El reacomodo que saca los textos de sus cajas (`fijo=True`): arregla las barras de s04 y s05 (y las del gancho, tramo 1).
3. Mover las piezas mal agrupadas: `LF_ACUSA`, `OFI_BOL`/`BOL_ANSIOSO`, `IMPUESTO` y la flecha «EL IMPUESTO NO LLEGA», y el plano Paroissien–Kinder.
4. Atenuar por escena lo que ya cerró su párrafo (s01–s03 al entrar a s04; s04 al entrar a s05; s05 al entrar a s06).
5. Quitar o acortar los rótulos que transcriben (filas «sobra» y «más corta»).
6. Rehacer los tres cierres (s04, s05 y s06) con tres piezas encendidas cada uno.

Verificación pendiente después de corregir: volver a sacar los cuadros cada 2,5 s y repetir la cuenta (meta:
≤ 2 rótulos nuevos en 5 s y ≤ 4 rótulos legibles a la vez, salvo los tableros de cierre).
