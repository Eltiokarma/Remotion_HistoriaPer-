# Auditoría de carteles · Ep. 2 «Saqueo patriota» · tramo 1 (s00–s03, 0:00–6:01)

Fecha: 2026-12-04. Material: 145 cuadros a 1080p, uno cada 2,5 s (f00000–f10800, render de antes del mapa de
s00), cotejados con `animatic_escenas.py`, `escenas.json` y `narracion_tiempos.json`. El mapa nuevo de s00 no se
audita. Criterio: `historia/CLAUDE.md` §5 (reglas de cuadro) y §8 (enseñar).

## Resumen

1. **Lo más grave está en s00:** las barras de 100 y 75 salen vacías. El reacomodo automático de textos
   (`textos_movidos`) sacó «EL PERÚ SE COMPROMETE A DEVOLVER: 100» de su barra roja (y 250 → 830) y bajó «RECIBE: 75»
   (y 350 → 410). La comparación central del gancho se lee al revés: dos barras mudas arriba y una frase suelta abajo.
2. **Los tableros de cierre no se leen.** Ni «el país nació con dos deudas» (2:19–2:31) ni el cierre de s03 (6:00)
   muestran la idea junta: son vistas abiertas con letra de 6 a 14 px y con las piezas de cada deuda separadas.
   Falla justo la imagen que §8 pide al final de cada sección.
3. **Personas sin nombre o separadas de su cargo.** El sello DEPUESTO tapa «PEZUELA» y RECOMPENSADO tapa «BOLÍVAR».
   Monteagudo, Echenique y Cochrane entran sin el rótulo de su cargo a la vista: la flecha o la ficha que lo dice
   queda fuera de cuadro o cortada por el borde.
4. **Se repite la acumulación del Ep. 1:** fichas de una idea vieja siguen en el cuadro de la siguiente. VIRREINATO
   queda de 0:56 a 2:55; las fichas de s01 siguen en el plano de Monteagudo; en 4:00–4:15 hay unas 10 fichas de tres
   ideas distintas alrededor de Echenique.
5. **Mucho texto transcribe la voz:** «EL DUEÑO PERDIÓ SU HACIENDA…» (95 caracteres), «JEFE DE LA FLOTA CHILENA…»,
   «NO LE HABÍAN PAGADO…», los tres textos de la ventana del Callao, «EP. 1: EL PREMIO…», el pie del RECLAMO y la
   frase de cierre.
6. **Datos dichos fuera de cámara:** REALISTAS (la voz, 3:21; se ve recién en 4:10), CONGRESO 1826 y «+1 MILLÓN»
   (no se leen junto a Bolívar) y la barra «LA GUERRA · 1820-1824» (~10 px).
7. **Lo que funciona y hay que cuidar:** la apertura de s03 (Tudor → Bolívar, máximo 3 rótulos, todo legible), el
   valle del secuestro hasta 3:49, las definiciones con filete rojo y la tarjeta «SAQUEO PATRIOTA».

## Cuenta

| Medida | Valor | Cómo se midió |
|---|---|---|
| Rótulos nuevos declarados en el tramo | 89 en 6:01 ≈ **14,8 por minuto** (s00: 12 en 0:44 ≈ 16/min · s01: 20 en 1:52 ≈ 10,7/min · s02: 33 en 1:49 ≈ 18,2/min · s03: 24 en 1:26 ≈ 16,8/min) | Recorrido de `escenas.json`: objetos con texto y `en ≥ 0`. No cuenta las tarjetas de hito del riel, las luces del tablero del Ep. 1 ni los campos de las actas: el número real es mayor |
| Cuadros con más de 2 rótulos nuevos (entrados en los 5 s previos) | **25 de 145 (17 %)**: 0:17.5, 0:20, 0:30, 0:32.5, 0:52.5, 0:55 (5), 0:57.5, 3:00, 3:02.5, 3:05 (4), 3:20, 3:22.5, 3:55 (4), 3:57.5, 4:05, 4:07.5, 4:20 (5), 4:22.5, 4:37.5, 4:47.5, 5:00, 5:02.5, 5:10 | Mismo listado, ventana deslizante sobre los 145 cuadros |
| Máximo de rótulos simultáneos legibles (≥ ~18 px) | **13** en 1:12.5 (tablero del Ep. 1: 4 encendidos y 9 atenuados que igual se leen) · **11** en 4:10 (Echenique) · **6–7** en 0:35 y 5:35 | Conteo a ojo en esos cuadros |
| Máximo de rótulos simultáneos en total | ~14 en 2:22.5 y ~40 en 6:00, todos ilegibles (6–14 px) | A ojo |
| Rótulos simultáneos en cada uno de los 145 cuadros | **no medido** | Solo se contaron los cuadros citados |

## Hallazgos

Severidad: **alta** (no se entiende o se entiende mal la idea), **media** (cuesta leer o distrae), **baja** (pulido).
«Sobra» quiere decir quitarlo; «más corta», conservar el dato con menos texto.

### s00 · gancho (0:00–0:44)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 0:26–0:44 · f00776–f01327 | «EL PERÚ SE COMPROMETE A DEVOLVER: 100» (Tx sobre `rect … id="b100"`) y «RECIBE: 75» (Tx sobre `id="b75"`) | El reacomodo automático los saca de sus barras (resuelto: y 830 y 410). Las barras quedan vacías y el 100 aparece suelto abajo a la izquierda, junto al contrato. Es el dato central del gancho y se lee mal | **alta** | Que el reacomodo no mueva textos con `respaldo=False` que van sobre una caja (marca `fijo=True` o los agrupa con su `rect`). Texto dentro de la barra: «DEBE 100» y «RECIBE 75» (más cortos y caben). Verificar en el cuadro 0:30 que cada número esté dentro de su barra |
| 0:29–0:44 · f00875 | «25 SE APARTAN» (etiqueta de `obj-12-monedas`) | El borde derecho corta la «N» (la moneda se mueve a x 1820) | media | Destino de las monedas en x ≤ 1700, o etiqueta `lado="izquierda"` |
| 0:30–0:44 · f00910 | «1825 · SEGUNDO PRÉSTAMO: LLEGA LA MITAD DE TODO» | Se corta en dos líneas y «TODO» queda sola. Además encima de la mesa, junto a la frase del 100 desplazada: tres textos en la franja de abajo | media | Más corta: «1825 · 2.º PRÉSTAMO: LLEGA LA MITAD» (34 caracteres, una línea con w=900) |
| 0:35 · f01050 | Tablero de la ventana: barras vacías, 100, 75, 25, 1825, IMPAGO | Seis textos a la vez, cada uno de su beat y todos del mismo peso visual. Al final del párrafo no se ve una idea: se ve una lista | media | Que la frase del 1825 reemplace al 25 (sale `25 SE APARTAN` en `seg`). Quedan: barras 100/75 (con su texto dentro), 1825 e IMPAGO; IMPAGO es el único en rojo |
| 0:15–0:27 · f00461 | «PRIMER PRÉSTAMO EXTRANJERO DEL PERÚ · Q, P. 137» | Repite la frase de la voz («firma su primer préstamo extranjero») y la tarjeta de hito del riel que dice lo mismo | baja | Más corta: «1.er PRÉSTAMO EXTRANJERO». Así la cifra £1 200 000 manda |
| 0:16–0:19 · f00488 | «1 LIBRA = 5 PESOS» (etiqueta de la balanza) | Un dato que la voz no dice, metido entre la cifra y el abogado: tres rótulos nuevos en 3 s. Sirve después (s01 habla en pesos) | baja | Dejarlo para la primera cifra en pesos de s01 (2:05, «MÁS DE 14 MILLONES DE PESOS»), o que entre junto con la cifra y salga a los 2 s |

### s01 · una guerra sin caja (0:44–2:40)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 0:52.8–0:56 · f01583–f01650 | «8 DE SEPTIEMBRE DE 1820 · LA EXPEDICIÓN DESEMBARCA» + «UN EJÉRCITO QUE VIENE DE CHILE» (ventana `V_BAHIA`) | Son 78 caracteres (4,6 s a 17 car/s) y la ventana cierra a los ~3,2 s (`vir − 0.3`). La segunda frase transcribe la voz | media | Quitar «UN EJÉRCITO QUE VIENE DE CHILE» (la bandera ya lo dice) y acortar a «8 SEP. 1820 · DESEMBARCA» |
| 0:56–2:55 · f01693–f05250 | «VIRREINATO = TERRITORIO QUE GOBIERNA UN VIRREY EN NOMBRE DEL REY» (`VIRREINATO`) | La definición sigue a la vista dos minutos y pasa por cuatro ideas (Pezuela, erario, élite, Monteagudo). Es la acumulación del Ep. 1 | media | Que se atenúe al terminar su párrafo (`sale` o atenuación en `pez − 0.2`). El riel la guarda; la cámara no tiene que volver a ella |
| 1:03.6–1:16 · f01907–f02280 | Foto `EP1/PEZUELA`, pie «PEZUELA» | El sello DEPUESTO tapa el pie: el virrey que nombra la voz no tiene nombre en pantalla. Pasa lo mismo con Bolívar en s03 | **alta** | Sello arriba de la foto o en diagonal sobre la esquina superior, nunca sobre el pie. Pie «VIRREY PEZUELA» a la vista mientras la voz lo nombra |
| 1:05–1:16 · f01950–f02250 | Tablero del Ep. 1: unas 9 fichas atenuadas alrededor de Pezuela, La Serna, `CITA_PEZ` y `GOLPE` | Las atenuadas igual se leen (~16–20 px) y compiten: trece bloques de texto. Pared de papelitos | media | Atenuar más (opacidad ≤ 0,25, o desenfoque) o encuadrar más cerca (emax 1,4 sobre Pezuela–La Serna) |
| 1:09.5 · f02175 | «LO DEPONE, 1821» (`S.fl("EP1/LASERNA","EP1/PEZUELA",…)`) | La etiqueta de la flecha cae sobre la ficha «PRÉSTAMOS CON INTERÉS AL TESORO»: texto sobre texto | media | Poner la etiqueta a la derecha del cable (`lado=1`, pos 0,5), sobre corcho libre |
| 1:09.5 · f02175 | Pie «LA SERNA · GENERAL» | ~14 px de alto a 1080p | baja | Subir el pie a 26 px en este plano o acercar la cámara |
| 1:20–1:26 · f02408–f02550 | Barra del hito `h-guerra-1820-1824`, «LA GUERRA · 1820-1824» | Con escala 0,3 el rótulo mide ~10 px y la barra empieza fuera de cuadro. «Hasta fines de 1824» se dice y no se lee | media | Encuadre que muestre la barra entera con escala ≥ 0,5, o un rótulo encima de cámara «1820 → FINES DE 1824» (24 caracteres) mientras dura la frase |
| 1:28–1:45 · f02658–f03150 | `ERARIO21` y `ELITE` + flecha «PRÉSTAMOS DE GUERRA» | Nunca están en el mismo cuadro: cuando entra la élite, el erario queda fuera y la flecha sale por el borde derecho cortada («PRÉSTAMOS DE GUE…»). La relación de la voz (préstamos → caja) no se ve | media | Clavar `ELITE` junto a `ERARIO21` (a ≤ 600 px) o un plano que los abra a los dos al decir «les habían sacado préstamos» |
| 1:46–1:55 · f03188–f03456 | `CARRIL_A` «AFUERA · LONDRES / LA DEUDA CON ACREEDORES EXTRANJEROS», `CARRIL_B` «ADENTRO · EL PERÚ / …», `ACREEDOR` | Es la tesis de la escena y se lee como tres papelitos sueltos en corcho vacío: el carril no se ve como línea, el contrato de Londres está al borde y nada de la deuda de adentro está al lado. Las bajadas miden ~13 px | **alta** | Cada nombre de carril junto a su primera pieza: AFUERA al lado del contrato; ADENTRO al lado del legajo de 14 millones (moverlo a ese momento o adelantar el legajo). Dos líneas de color de punta a punta en el cuadro. Las bajadas, a ≥ 24 px |
| 2:19–2:31 · f04169–f04477 | Vista «el país nació con dos deudas» (`riel(S, ent − 0.3, …)`) | Unos 14 bloques de 12 a 14 px, ilegibles. Las dos deudas no se distinguen: 14 M y 7 M abajo a la izquierda, ADENTRO y AFUERA al centro, el contrato arriba a la derecha. Es el cierre de sección y no junta lo dicho | **alta** | Para ese plano, una imagen resumen encima de cámara: dos columnas «ADENTRO: +14 M + 7 M (PESOS)» y «AFUERA: £1 200 000», cada una con su color de carril. O una cámara a escala ≥ 0,6 sobre las dos piezas clave. Las cifras ya están en pantalla; no se agrega ningún dato |
| 2:12–2:31 · f04008 | Barra «RECLAMOS SIN PAGAR: 7 MILLONES · POR ESOS AÑOS» + ficha `RECLAMOS7` | Las dos dicen lo mismo | baja | Barra sin cifra: «RECLAMOS SIN PAGAR» |
| 2:29–2:38 · f04477–f04650 | «EL CAMINO: DE 1820 A 1850» (`S.encima`) | La voz dice «hasta mil ochocientos cuarenta y nueve» | media | Igualarlo a la voz: «DE 1820 A 1849», o la voz a 1850 **[VERIFICAR]** cuál es el año final del recorrido |

### s02 · saqueo patriota (2:40–4:32)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 2:40–2:56 · f04821–f05250 | Plano `S.plano(0.5, ["SANMARTIN","ERARIO21"])` | La cámara muestra VIRREINATO, ELITE y la costa de s01, y el erario queda fuera. Mientras la voz habla de expropiar, se leen las fichas de la escena anterior | media | Encuadre solo sobre San Martín y el erario (`emax` mayor) o atenuar las fichas de s01 al empezar s02 |
| 2:55–2:59 · f05275–f05325 | Foto `MONTEAGUDO` (pie «MONTEAGUDO»), flecha «SU MINISTRO», tira `EXPROPIA` | La foto se clava entre ERARIO, 14 M y 7 M (ideas de s01). La flecha SU MINISTRO entra desde fuera de cuadro, y en los cuadros mirados EXPROPIA no se ve junto a la foto. Persona y cargo no se leen juntos | **alta** | Pie «MONTEAGUDO · MINISTRO» (o la flecha con origen en cuadro); clavar `EXPROPIA` justo debajo de la foto y encuadrar San Martín, flecha, Monteagudo y EXPROPIA en un solo plano |
| 3:02–3:11 · f05486–f05700 | `IGLESIAS` + flecha «SEGÚN EL FOLLETO» desde `MONTEAGUDO` | La voz dice «Monteagudo mandaba sacar los tesoros…» y Monteagudo no está en cuadro: la flecha llega de afuera con un «?». Además, sub de la ficha y etiqueta de la flecha repiten «SEGÚN EL FOLLETO» | media | Plano que tome a Monteagudo y la ficha; quitar «SEGÚN EL FOLLETO» del sub de `IGLESIAS` (lo dice la flecha) |
| 3:02–3:11 · f05475–f05700 | `CARRIL_B` «ADENTRO · EL PERÚ / LA DEUDA CON LA PROPIA GENTE DEL PAÍS» | El nombre del carril, en grande arriba del cuadro, compite con la denuncia y no tiene que ver con ella | baja | Atenuarlo fuera de s01 o dejarlo como rótulo fijo chico al borde (≤ 24 px) |
| 3:12–3:18 · f05775–f05925 | Acta de Monteagudo (`S.acta`) | Dice lo mismo dos veces: cabecera «MINISTRO DE SAN MARTÍN · 1821-1822» y «CARGO Y AÑOS: MINISTRO»; «LO QUE SIGUIÓ: EXPULSADO EN 1822» y el sello «EXPULSADO 1822» bajo «QUÉ LE PASÓ». Dos campos para lo mismo | media | En el componente del acta: o el campo LO QUE SIGUIÓ o el sello bajo QUÉ LE PASÓ, no los dos; CARGO con dato («MINISTRO DE GUERRA Y MARINA» **[VERIFICAR]**) o quitar la cabecera repetida |
| 3:18–3:21 · f05960–f06075 | `SECUESTRO` | Bien. Pero el cuadro arrastra 7 M (de s01) y dos fichas cortadas por el borde de arriba («MARKHAM…», «SEGÚN EL…») | baja | Plano más cerrado sobre la definición |
| 3:21–3:27 (dicho) / 4:10 (visto) · f06038 → f07500 | `REALISTAS` «LOS REALISTAS / ESPAÑOLES Y CRIOLLOS FIELES A ESPAÑA» | Se clava detrás de la ventana del valle: el concepto nuevo no se ve cuando se dice y aparece 45 s después en otro tablero. Es una etiqueta huérfana | **alta** | Dentro de `V_VALLE`, en `rea`: «REALISTAS = FIELES A ESPAÑA» (27 caracteres), y sacar la ficha del corcho o dejarla atenuada |
| 3:35–3:43 · f06464 | Letrero «se vende» (`obj-61-letrero-se-vende`) | La tabla está en blanco: sin texto no se lee como «se vende» | baja | Escribir «SE VENDE» en la tabla (es parte de la imagen, no un rótulo más) |
| 3:49–4:00 · f06881–f07200 | «1 · TOMAR», «2 · NO VENDER», «3 · PREMIAR» y «EL DUEÑO PERDIÓ SU HACIENDA · EL ESTADO NO COBRÓ CASI NADA · LA TIERRA TERMINÓ EN MANOS DE UN OFICIAL» | Es el «sentido» del párrafo y falla de dos maneras. (a) Justo antes salen las pruebas: los sellos de lacre (`ofi + 0.5`), el letrero y los oficiales (`cta − 0.3`); los tres pasos quedan como títulos sueltos sobre un valle limpio. (b) La línea de abajo transcribe la voz (95 caracteres a 24 px, «OFICIAL» solo en la segunda línea). Cuatro rótulos nuevos en 4 s | **alta** | Quitar la línea de abajo. Dejar a la vista una prueba por paso y poner cada número junto a la suya: «1 · TOMAR» sobre un sello, «2 · NO VENDER» sobre el letrero, «3 · PREMIAR» sobre los dos oficiales (que se queden hasta `prv`) |
| 4:00–4:09 · f07200–f07425 | `PREMIO` «EP. 1: EL PREMIO ERA DEL VIRREY / AHORA: EL PREMIO ES UNA HACIENDA» | Transcribe las dos frases de la voz | media | Más corta y visual: «PREMIO: DEL VIRREY → UNA HACIENDA» (32 caracteres), o quitarla y encender la foto del virrey del Ep. 1 |
| 4:06–4:15 · f07425–f07650 | Foto `ECHENIQUE` (pie «ECHENIQUE») + flecha «UNO DE LOS PREMIADOS» desde `OFICIALES` | La voz: «Entre los oficiales premiados estuvo José Rufino Echenique». En cuadro, la ficha OFICIALES no está, la etiqueta de la flecha sale cortada («…E LOS PREMIADOS») y alrededor hay unas 10 fichas de tres ideas (Lima 1821, PROCLAMA, PERUANOS, IGLESIAS, SECUESTRO, REALISTAS, PREMIO). Repite la pared de papelitos del Ep. 1 | **alta** | Clavar Echenique junto a `OFICIALES` (o la ventana del valle) y encuadrar los dos con la flecha completa. Pie «J. R. ECHENIQUE · OFICIAL». Atenuar todo lo de s01 |
| 4:15–4:32 · f07650–f08175 | Foto `COCHRANE` | La voz lo nombra a las 4:15 y en cuadro sigue Echenique. Cuando aparece (4:17,5), está junto a OFICIALES PREMIADOS: se lee «Cochrane = oficial premiado» | media | Cámara a Cochrane en `coc`. Clavarlo lejos de `OFICIALES` o atenuar la ficha |
| 4:19–4:25 · f07778–f07875 | «NO LE HABÍAN PAGADO: SE COBRA EN PLATA» y «JEFE DE LA FLOTA CHILENA DE LA EXPEDICIÓN · Q, P. 132» (ventana `V_COCHRANE`) | Las dos transcriben la voz y en la ventana no está el nombre. La segunda entra encima de la franja oscura, con un fundido que la deja medio legible | media | Un solo rótulo con persona y cargo: «LORD COCHRANE · JEFE DE LA ESCUADRA» **[VERIFICAR el título y el cargo en Q, p. 132]**; quitar «NO LE HABÍAN PAGADO» (lo muestra el barco que se va con la plata) |
| 4:28–4:32 · f08039 | «SAQUEO PATRIOTA» / «ASÍ LO LLAMÓ ALFONSO W. QUIROZ» | Funciona: palabra clave sola y quieta. La referencia «Q, P. 130» queda lejos, a la derecha | baja | Referencia bajo la línea de Quiroz, alineada a ella |

### s03 · lo tomado se vuelve deuda (4:32–6:01)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 4:34–4:52 · f08241–f08700 | `TUDOR`, `CARTA_TUDOR`, flecha «"INVASORES"», `BOLIVAR`, `RELEVO` | Funciona: nunca hay más de 3 rótulos nuevos y todo es legible. Dos detalles: «"INVASORES"» repite la tira, y la chincheta tapa media pestaña «DENUNCIÓ» | baja | Flecha sin etiqueta (la tira ya lo dice) o tira sin «LOS LLAMA "INVASORES"» («CARTA DEL 3 DE MAYO DE 1824»). Chincheta a la izquierda de la pestaña |
| 4:44 · f08519 | Flecha Tudor → Bolívar «"INVASORES"» | La flecha dice que Tudor llamó invasor a Bolívar en persona; la voz habla de «los que vinieron a proclamar la libertad» | media | **[VERIFICAR]** en Q, p. 135, n. 18 a quién se refiere la carta. Si es a los ejércitos patriotas en general, la flecha va a la tira RELEVO o a un rótulo colectivo, no a la foto |
| 4:57–5:05 · f08934–f09150 | Ventana `V_CALLAO`: «EL ÚLTIMO BASTIÓN REALISTA», «BOLÍVAR CONFISCA LOS BIENES DE LOS REFUGIADOS · Q, P. 133», «ADORNOS DE PLATA DE LAS IGLESIAS, PARA MANTENER AL EJÉRCITO · Q, P. 134» | Las tres son frases de la voz. Son 130 caracteres en 7 s, mientras habla | media | Dejar «ÚLTIMO BASTIÓN REALISTA» (concepto); más cortas: «CONFISCA BIENES» junto a la fortaleza y «PLATA DE IGLESIAS → EJÉRCITO» junto al cáliz |
| 5:04–5:17 · f09144–f09525 | `CONGRESO26` «EL CONGRESO · 1826 / CON EL ESTADO EN EXTREMA PENURIA Y ENDEUDADO» + flecha «+1 MILLÓN DE PESOS» | En los cuadros mirados no se ven junto a Bolívar: la cámara viaja (5:07,5, corcho vacío) y enseguida entra el acta. La cifra queda solo en el acta. Después la ficha queda huérfana al lado del RECLAMO (5:25–5:57) y la flecha entra sin etiqueta desde arriba. Además, el sub transcribe la voz | **alta** | Clavar `CONGRESO26` junto a la foto de Bolívar (a ≤ 500 px) y abrir un plano con flecha y cifra legibles **antes** del acta (o atrasar el acta 2 s). Sub más corto: «1826 · ESTADO EN PENURIA». Atenuarla cuando empieza el reclamo |
| 5:12–5:17 · f09375–f09450 | Acta de Bolívar | «CARGO Y AÑOS: AL MANDO DEL PERÚ» no es un cargo, y vuelve la doble salida (LO QUE SIGUIÓ + sello) | media | Cargo con su nombre («DICTADOR DEL PERÚ, 1824» **[VERIFICAR]**) o «JEFE DE LA CAMPAÑA FINAL» si es lo que sostiene la fuente; la duplicación se arregla en el componente, como en Monteagudo |
| 5:17–5:24 · f09525–f09675 | Foto `BOLIVAR`, sello «RECOMPENSADO · 1826» | El sello tapa el pie «BOLÍVAR» y el mentón (igual que con Pezuela) | media | Sello en la esquina superior derecha, en diagonal, sin tocar pie ni cara (regla para todo el sistema de sellos) |
| 5:23–5:57 · f09713–f10725 | `T_RECLAMO` «RECLAMO CONTRA EL ESTADO / AL DUEÑO DE UNA CASA, AL COMERCIANTE OBLIGADO A PRESTAR» | El sub transcribe la voz (54 caracteres); desde 5:37 queda cortado por el borde izquierdo | media | Quitar el sub: «RECLAMO CONTRA EL ESTADO». El recibo dice el resto |
| 5:28–5:40 · f09846–f10200 | `T_BILLETE`, `T_SINRESP`, `T_CREDITO` | Funcionan: cortos, junto a su objeto y uno a la vez | — | No tocar |
| 5:46–5:57 · f10384–f10725 | `GENTE` «LA GENTE COMÚN / LA TERMINARÁ PAGANDO, Y MÁS CARA / SEGÚN QUIROZ» + flecha «SE PAGARÁ MÁS CARO» | Las dos dicen lo mismo, y la etiqueta de la flecha queda inclinada encima de la tira `T_PILA` (texto sobre texto: «SE PAGARÁ» tapado) | media | Quitar la etiqueta de la flecha. Sub de la ficha más corto: «PAGARÁ MÁS CARO» |
| 5:43–5:57 · f10296 | `T_PILA` «TAPAR EL SAQUEO CON MÁS DEUDA PÚBLICA / LA DEUDA DE ADENTRO CRECE» | La primera línea es la frase de Quiroz que dice la voz (como concepto, vale). La segunda es lo que el cuadro tiene que dar | baja | Dejar solo «LA DEUDA DE ADENTRO CRECE» con el color del carril de adentro, o al revés; no las dos |
| 5:51–6:01 · f10542–f10800 | «LO QUE SE TOMÓ EN NOMBRE DE LA PATRIA SE VOLVIÓ DEUDA» + vista del riel entero | El rótulo transcribe la frase de cierre. La vista abierta (6:00) muestra unas 40 piezas a 6–8 px: la imagen que debía juntar lo dicho es textura | **alta** | Rótulo más corto: «LO TOMADO → DEUDA». En vez de la vista entera, un plano de 3–4 piezas legibles en cadena (haciendas secuestradas → reclamo → billetes → gente común) a escala ≥ 0,5, y recién después la vista abierta, sin rótulo |

### Errores del Ep. 1 que se repiten (todo el tramo)

| Patrón | Dónde | Corrección de sistema |
|---|---|---|
| Acumulación sin limpiar: fichas de ideas viejas en el cuadro de la idea nueva | 0:56–2:55 (VIRREINATO), 2:40–2:58 (s01 en s02), 4:00–4:15 (diez fichas), 5:25–5:57 (CONGRESO) | Toda ficha se atenúa al cerrarse su párrafo (no se descuelga: el riel la guarda). Prueba: en cada cuadro de 2,5 s, ≤ 2 fichas a plena luz que no sean del párrafo actual |
| Sello sobre el nombre | Pezuela 1:03, Bolívar 5:17 | Sellos fuera del pie y de la cara |
| Etiqueta separada de su objeto por el reacomodo o el encuadre | Barras 100/75 (0:26), flechas que entran de fuera (Monteagudo, Echenique, Congreso) | El reacomodo no mueve textos anclados a una caja. Cada flecha con etiqueta se encuadra con origen y destino adentro |
| Texto sobre texto o cortado por el borde | 1:09 LO DEPONE, 1:40 PRÉSTAMOS DE GUERRA, 4:10 UNO DE LOS PREMIADOS, 5:50 SE PAGARÁ MÁS CARO, 0:30 25 SE APARTAN | Las etiquetas de flecha se acomodan sobre corcho libre y dentro del margen de 64 px |
| Cierres ilegibles | 2:22, 6:00 | Plano de cierre a escala ≥ 0,5 y con letra ≥ 22 px |
| Jerarquía plana | Casi todas las fichas y tiras son papel marfil, máquina de escribir a 26–30 px; dato, cita, definición y cargo se ven iguales (solo la definición lleva filete rojo) | Un nivel por tipo: cifra o persona más grande (≥ 36 px); cargo y fecha a 26; cita en otra fuente; referencia chica. Que la cifra del párrafo sea lo más grande del cuadro |
| Transcribir la voz | 0:53, 3:54, 4:03, 4:19, 4:58, 5:06, 5:23, 5:56 | Antes de poner un rótulo, la pregunta de §5: ¿es persona+cargo, fecha, cifra, lugar o concepto nuevo, o algo que la voz no dice? Si no, se va |

## No verificado

- El mapa nuevo de s00 y el contrato con solo «CONTRATO DEL PRÉSTAMO»: estos cuadros son de antes del cambio.
- Lo que pasa entre dos cuadros de muestra: un rótulo que entra y sale en menos de 2,5 s (por ejemplo, la flecha «SU MINISTRO» o «+1 MILLÓN» antes del acta) puede haberse visto sin quedar en ningún cuadro. Conviene revisar en el Studio 2:55–2:58, 5:07–5:11 y 4:16–4:18.
- Las alturas de letra son estimaciones a ojo sobre el cuadro a 1080p, no mediciones en píxeles.
- Ningún dato histórico se cambió; las correcciones que lo tocan llevan **[VERIFICAR]**.
