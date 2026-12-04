# Auditoría de carteles · Ep. 2 «Saqueo patriota» · tramo 3 (s07–s09 y cierre, 10:59–17:30)

Fecha: 2026-12-04. Material: 157 cuadros a 1080p, uno cada 2,5 s (f19800–f31500), cotejados con `animatic_escenas.py`,
`escenas.json`, `narracion_tiempos.json` y `voz_palabras.json`. Criterio: `historia/CLAUDE.md` §5 (reglas de cuadro) y §8
(enseñar). Los tiempos de voz se calcularon desde el inicio de cada escena más los respiros (`voz_respiros`).

**Aviso sobre el código.** El commit `4e961e3` («todas las cifras sobre barra van dentro de su caja») ya pasó a `hijos=[…]`
los textos de las barras de s08 y s09 (12 % / 6 %, 75 / 25, 10 / 4 / 14). Los cuadros auditados son de antes: esos
hallazgos van marcados **«corregido en código: verificar en el render»**. Todo lo demás sigue igual en el código actual.

## Resumen

1. **Personas sin cargo o sin nombre.** Castilla entra (11:21) sin «MINISTRO DE HACIENDA»: la flecha que lo dice pasa
   por detrás de la miniatura de la ventana de las islas y no se ve en ningún cuadro. Los sellos tapan el nombre de
   QUIRÓS (12:37), LA FUENTE dos veces (16:25 y 16:32), OSMA (16:37) y LA MAR (16:47), y la medalla tapa el de BARREDA.
   Todos los cargos de foto (PRESIDENTE, COMISIONADO, DIPLOMÁTICO…, AGENTE…) miden unos 13–14 px. Es el error de Pezuela
   y Bolívar del tramo 1.
2. **Etiquetas separadas de su idea.** En la ventana de la consignación, «HASTA 1 %» se va arriba, junto al barco, y
   «HASTA EL DOBLE» queda huérfano en la esquina. Las tres tiras de «dos sombreros» de Gibbs quedan en tres esquinas y
   en orden invertido. Hay flechas cuya etiqueta queda detrás de una miniatura o debajo del riel: MINISTRO DE HACIENDA,
   LA ELIGEN, «PREMIO» NO REVELADO, PIDEN 0,5 %. Además, VIDAL_FIRME tapa SOBORNO OFRECIDO.
3. **La excepción de La Mar (16:42–16:50) se lee mal.** La recreación «LA FUENTE, PREFECTO» de s06 queda entre la foto de
   La Mar y su hacienda, y debajo hay cuatro fichas de contrabando (FORTUNA 200 000 PESOS, LEY DE ADUANAS…). El
   espectador puede atribuirle a La Mar la fortuna de La Fuente.
4. **Los tableros de cierre no se leen.** El de s08 (14:20) y el final (17:15) son paredes de 30 a 40 papelitos de 5 a
   10 px. Ninguna imagen junta la idea del episodio («la deuda se duplica, los que la arreglan cobran, casi nadie paga»).
   Además, las miniaturas de ventana pierden su contenido: la de «LA CUENTA DE CLAY» aparece vacía, solo madera
   (14:22, 17:05).
5. **Se repite la acumulación del Ep. 1.** Las tiras de s07 (URGENCIA, GANANCIA NETA, SOBORNOS, Vidal…) siguen en el
   cuadro de Gibbs hasta 13:27. ENCARGO sigue a la vista unos 50 s (14:27–15:35) y sale más grande que lo nuevo.
6. **Conceptos nuevos que no se alcanzan a leer:** PECULADO (69 caracteres, unos 2 s antes de que la cámara se vaya),
   LEY DEL 16 DE MARZO DE 1850 (unos 2 s a tamaño legible) y «PASA DE 10: INCLUYE COSTOS INDIRECTOS», tapada por el
   medallón de Quiroz.
7. **Lo que funciona y hay que cuidar:** el acta de Quirós, la ventana del canje (la cifra £3 600 000 manda), la barra
   de Clay que se encoge, el acta de Kinder sola en el corcho y la tarjeta final «PRÓXIMO · LA DEUDA DEFRAUDADA», con
   tres rótulos y una pregunta que la voz no dice.

## Cuenta

| Medida | Valor | Cómo se midió |
|---|---|---|
| Rótulos nuevos declarados en el tramo | 102 en 6:30,6 ≈ **15,7 por minuto** (s07: 24 en 1:36,9 ≈ 14,9/min · s08: 28 en 1:45,6 ≈ 15,9/min · s09: 50 en 3:08,1 ≈ 15,9/min) | Recorrido de `escenas.json` (ya con los `hijos` del commit `4e961e3`): piezas con texto y `en ≥ 0`, sellos, flechas con texto, textos de ventana y de barra, etiquetas, `encima` y actas (1 por acta). No cuenta las tarjetas del riel |
| Cuadros con más de 2 rótulos nuevos (entrados en los 5 s previos) | **13 de 157 (8 %)**: 11:22.5 (4), 11:47.5, 12:17.5, 12:45, 12:47.5 (4), 12:50, 13:07.5, 13:50 (4), 13:52.5 (4), 15:40, 15:47.5, 16:10, 16:32.5 | El mismo listado, con una ventana deslizante sobre los 157 cuadros |
| Máximo de rótulos simultáneos legibles (≥ ~18 px) | **11** en 13:07.5–13:12.5 (ventana de la consignación) · **9–10** en 12:10 (tablero del contrato) y en 15:57.5–16:02.5 (la cuenta de Quiroz) · **8** en 11:47.5 | Conteo a ojo en esos cuadros |
| Máximo de rótulos simultáneos en total | ~30 en 14:20 y ~40 en 17:15, casi todos ilegibles (5–10 px) | A ojo |
| Rótulos simultáneos en cada uno de los 157 cuadros | **no medido** | Solo se contaron los cuadros citados |

## Hallazgos

Severidad: **alta** (no se entiende o se entiende mal la idea), **media** (cuesta leer o distrae), **baja** (pulido).
«Sobra» quiere decir quitarlo; «más corta», conservar el dato con menos texto.

### s07 · un tesoro de excremento (10:59–12:36)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 11:20–11:35 · f20400–f21050 | «MINISTRO DE HACIENDA» (`S.fl("GAMARRA", "CASTILLA", "cargo", …)`) | La flecha pasa por detrás de la miniatura de `V_ISLAS`, clavada entre las dos fotos: Castilla queda sin cargo en todo el tramo. Gamarra sí tiene el suyo | **alta** | Cargo en la foto, como Gamarra: `S.foto("CASTILLA", …, segun="MINISTRO DE HACIENDA")`, y quitar la flecha. Comprobar en 11:22.5 que se lean los dos cargos |
| 12:37–12:40 · f22725–f22800 | Sello «SIN PENA REGISTRADA» sobre `QUIROS` (`S.mod("QUIROS", …, sello=…)`) | Tapa el nombre QUIRÓS y la barbilla | media | Que el sello de foto caiga en la mitad superior del retrato, sin tapar ni el pie ni el `segun` (regla del componente: vale para todas las fotos) |
| 11:20–12:30 | Cargos de foto: «PRESIDENTE», «DIPLOMÁTICO DE EE. UU. · TESTIGO», «AGENTE DE LA SOCIEDAD», «GENERAL» | Unos 13–14 px de alto de letra a 1080p (medido en 11:57.5), inclinados. El cargo es el dato clave de §5 | media | Subir el `segun` a ≥ 24 px en el componente de foto; a lo más 2 palabras («DIPLOMÁTICO DE EE. UU.»; «TESTIGO» sobra, porque ya lo dice la ficha G50) |
| 11:10–11:17 · f20100–f20325 | «ABONO RICO EN NITRÓGENO Y FÓSFORO / EXPERIMENTOS DE LOS AÑOS 1830» (etiqueta de `obj-54-frasco-laboratorio`) | El `empuje` de la ventana (1330, 540) saca el frasco del cuadro: la etiqueta queda sola y el borde izquierdo la corta («BONO…», «XPERIMENTOS…») | media | Frasco en x ≥ 600 (dentro del encuadre empujado) o etiqueta `lado="der"` con el frasco en x 600. Verificar en 11:15 que no se corte |
| 11:22–12:30 | Fichas `CONTRATO40`, `ERARIO40`, `SOCIOS`, `G50` | La jerarquía está invertida: el `sub` (mono, negrita) se ve más grande que el `texto`. En ERARIO, «RECIBE 90 000 PESOS» es lo más chico de la ficha y «EN CUOTAS, EN EFECTIVO…» lo más grande | media | En el componente ficha, que el `texto` (el dato) vaya en el tamaño y el peso del `sub` actual, y el `sub` debajo, más chico. Vale para todas las fichas del episodio |
| 11:45–12:30 · f21150 | «EL ERARIO / RECIBE 90 000 PESOS (18 000 LIBRAS) / …» (`ERARIO40`) | La cifra se corta: «(18» en una línea y «000 LIBRAS)» en la otra | media | Espacio duro en las cifras (`18 000`) o más corta: texto «RECIBE 90 000 PESOS», sub «≈ £18 000 · EN CUOTAS» |
| 11:46–11:52 · f21225 | «SOLO 90 000 PESOS» (flecha `SOCIOS → ERARIO40`) | Repite la ficha y queda suelta debajo | baja | Quitar la cifra de la ficha y dejar la flecha (es el golpe rojo), o quitar la flecha |
| 11:51–13:27 · f21375–f24225 | «URGENCIA: SE ACERCA UNA GUERRA CON BOLIVIA / 1841 · EL CONTRATO SE RESCINDE; LA SOCIEDAD SIGUE EN EL NEGOCIO» (`URGENCIA`) | Tiene 108 caracteres (6,4 s a 17 car/s). La primera línea transcribe la voz. Sigue a la vista hasta s08, junto a Gibbs | media | Más corta: «1841 · GUERRA CON BOLIVIA EN CAMINO» y sub «EL CONTRATO SE RESCINDE; LA SOCIEDAD SIGUE». Que se atenúe con «Entonces, el Perú por fin» (`ento`) |
| 12:00–12:30 · f21600 | «GANANCIA NETA: ≥ 50 %» (`G50`) | El título se parte: «≥» queda al final de una línea y «50 %» en la siguiente | media | Espacios duros («≥ 50 %») o `w=440`. Sub: «SEGÚN PICKETT, 1841» |
| 12:08–12:27 · f21900–f22050 | «SOBORNOS A LAS MÁS ALTAS AUTORIDADES / «FUENTES INDEPENDIENTES»» (`T_SOBORNOS`) | Queda encima de URGENCIA: dos tiras del mismo estilo apiladas, lejos del sobre y de Quirós. Transcribe la voz | media | Junto al `SOBRE` (debajo, x 760) y más corta: «SOBORNOS A LAS MÁS ALTAS AUTORIDADES» sin sub (el «según Quiroz» ya lo pone el medallón) |
| 12:17–12:23 · f22125–f22275 | «SOBORNO OFRECIDO» (flecha `FONSECA → VIDAL`) y `VIDAL_FIRME` | La recreación tapa la etiqueta: solo se lee «RECIDO». Además hay dos retratos de Vidal lado a lado | **alta** | Quitar `VIDAL_FIRME` y usar la expresión de rechazo sobre la foto de Vidal [VERIFICAR que exista esa expresión], o ponerla del lado contrario a Fonseca para que la flecha no la cruce |
| 12:17 · f22117 | (falta) «el mayor millonario de la república» | Es la frase más fuerte de Vidal y no se escribe | baja | Pie de `VIDAL_FIRME` (si se queda): «“EL MAYOR MILLONARIO DE LA REPÚBLICA”» [VERIFICAR que sea cita textual de la memoria de 1855; si no, sin comillas] |
| 12:25–12:28 · f22350–f22425 | Plano «entonces» (`S.plano(ento - 0.3, …)`) | SOBORNOS y URGENCIA salen cortadas por el borde derecho. El lazo con Kinder (Londres) no está en cuadro, y lo cuenta recién el acta | baja | Encuadre que deje fuera las tiras (o atenuarlas) y que entre la flecha SOCIOS EN LONDRES, si cabe |
| 11:32–12:30 · f20775 | «LA SOCIEDAD / UN CAPITALISTA PERUANO Y TRES FRANCESES / QUIRÓS, ALLIER Y COMPAÑÍA» (`SOCIOS`) | El texto transcribe la frase | baja | Más corta: «1 PERUANO + 3 FRANCESES» |
| 11:22–11:30 | Cursor del riel «1841» con el contrato de noviembre de 1840 | El año del cursor no coincide con la ficha | baja | Revisar el `ano` de la toma de `h-contrato-1840` |

### s08 · la década de los adelantos (12:36–14:21)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 13:02–13:13 · f23475–f23775 | «HASTA 1 % DE INTERÉS AL MES · SEGÚN QUIROZ» (Tx en `V_CONSIG`, y 975) | El reacomodo la sube a y ≈ 340, junto al barco y a ENCARGA LA VENTA: parece un dato de la comisión, no del adelanto | **alta** | Que no se mueva (marca `fijo` o `hijos` de la tira ADELANTO). Debajo de la definición, en y 975 como está declarado |
| 13:07–13:13 · f23625–f23775 | «HASTA EL DOBLE» (Tx, x 1640, y 930) | Queda arriba a la derecha (y ≈ 220), lejos de las dos barras que compara | **alta** | El mismo arreglo: fijo junto a las barras, a la derecha de LONDRES: 6 % |
| 13:04–13:13 | «ADELANTOS: HASTA 12 % AL AÑO» y «LONDRES: 6 %» | Fuera de sus barras, sin respaldo, cortadas («AL / AÑO», «6 / %») | **alta** | **Corregido en código** (`hijos`, commit `4e961e3`): verificar en el render de 13:10 que cada texto quede dentro de su barra y en una línea |
| 12:45–13:13 · f22950–f23775 | Ventana `V_CONSIG`: 11 rótulos | Hay 11 rótulos a la vez, todos de la misma caja oscura y el mismo peso: jerarquía plana. La atenuación declarada (`apaga` a 0,3) no se nota en el render. «COBRA UNA COMISIÓN» y «LE CARGA AL ESTADO LOS GASTOS» transcriben la voz, y «ENCARGA LA VENTA» repite la flecha | media | Juntar las dos en «COMISIÓN + GASTOS, AL ESTADO»; quitar ENCARGA LA VENTA; más corta: «ADELANTO = PRÉSTAMO SOBRE GUANO AÚN NO VENDIDO». Que el flujo de arriba se apague de verdad cuando entran las barras (comprobar el `apaga` en el render) |
| 13:13–13:28 · f23850–f24225 | «CONSIGNACIONES A CASAS DISPUESTAS / A SOBORNAR A FUNCIONARIOS / DE SUCESIVOS GOBIERNOS · SEGÚN QUIROZ» (`SOBORNAR`) | Transcribe la frase entera (99 caracteres) y casi repite SOBORNOS de s07. Queda junto a Vidal y al Erario, no junto a la consignación | media | Más corta: «TAMBIÉN SOBORNAN A FUNCIONARIOS», junto a la miniatura de la consignación o a GIBBS42 |
| 13:18–13:28 · f24000–f24225 | `GIBBS42` entre restos de s07 | La ficha de Gibbs se clava entre URGENCIA, GANANCIA NETA, SOBORNOS, Pickett, Vidal y Fonseca: hay unas 12 tarjetas de otra idea alrededor | media | Al entrar s08, atenuar las piezas de s07 (`atenua`). En el plano, solo Gibbs, la miniatura de la consignación y sus tiras |
| 13:28–13:40 · f24300–f24600 | «VENDE Y LLEVA LAS CUENTAS» (`SOMB1`), «Y ADEMÁS PRESTA» (`SOMB2`), «POCOS INCENTIVOS PARA SER HONESTOS CON LAS CUENTAS / SEGÚN QUIROZ» (`INCENT`) | Una sola idea repartida en tres esquinas. SOMB2 queda arriba, junto a la recreación de Vidal, y SOMB1 abajo, así que se lee «y además presta» antes de «vende». INCENT transcribe | **alta** | Una columna bajo GIBBS42, en el orden declarado (YB2 − 40, + 50, + 160) y fija contra el reacomodo. INCENT más corta: «→ POCOS INCENTIVOS PARA SER HONESTOS» |
| 13:43–13:48 · f24750–f24825 | `CLAY` · «CLAY / DIPLOMÁTICO DE EE. UU. · TESTIGO» | Mientras la voz lo presenta, la foto está cortada por el borde derecho | media | Plano a Clay con «Un diplomático de Estados Unidos contó» (un `cerca` de 1 s) |
| 13:50–14:07 · f24975–f25350 | «UNA CUARTA PARTE, EN SUS PROPIOS PAPELES DE DEUDA» y «ESOS PAPELES VALÍAN EN LA CALLE LA QUINTA PARTE DE LO QUE DECÍAN» (Tx de `V_CLAY`) | Las dos transcriben la voz (49 + 64 caracteres). La barra que se encoge y «DICE 25 · VALE ≈ 5» ya lo dicen | media | Quitar ESOS PAPELES VALÍAN… Más corta: «25 = SUS PROPIOS PAPELES DE DEUDA». Quedan el título, la barra, DICE 25 · VALE ≈ 5 y el resultado |
| 13:50–13:57 | «75 · EL RESTO», «25 EN PAPELES» | Sobre las barras, no dentro (se leen bien) | baja | **Corregido en código** (`hijos`): verificar |
| 14:05 · f25350 | «EL ESTADO RECIBE: 75 + 5 = 80» y el cuervo (mascota 8) | El cuervo tapa la «E» del resultado de la escena | media | Cuervo en x − 120 (`dentro("V_CLAY", 210, 1010)`) o el resultado en x 860 |
| 14:07–14:17 · f25425–f25725 | Miniatura «LA CUENTA DE CLAY · 1848» | En el tablero, el 80 se lee a ~8 px | baja | Basta el pie. El resultado de la escena lo carga la tira de cierre (ver abajo) |
| 14:19–14:26 · f25800–f25950 | Vista 1840–1848 y «EL QUE VENDE EL GUANO ES EL QUE PRESTA · GIBBS: CONTINÚA EN EL EP. 4» (`S.encima`) | Es el tablero de cierre de s08: unos 30 papelitos de 5–8 px, una pared. La tira (68 caracteres) mezcla la idea con un aviso | **alta** | En vez de la vista abierta, un plano de 3 piezas: GIBBS42, SOMB1/SOMB2 y la miniatura de la consignación. Tira solo «EL QUE VENDE EL GUANO ES EL QUE PRESTA»; «CONTINÚA EN EL EP. 4» como sub de GIBBS42 |
| 14:22 y 17:05 · f25875, f30750 | Miniaturas de ventana (`V_CLAY`, `V_CONSIG`) | Pierden el contenido: Clay queda en madera vacía y la consignación sin su esquema. A las 17:05 hay una «CUENTA DE CLAY» vacía junto a la deuda de adentro | media | Error de la memoria de ventana: la miniatura debe conservar el último estado de la mesa. Revisar `memoria`/`atenua` en el render |

### s09 · el arreglo de 1849 y el balance (14:21–17:17)

| Tiempo · cuadro | Etiqueta (texto · id) | Problema | Sev. | Corrección |
|---|---|---|---|---|
| 14:27–15:35 · f26025–f28050 | «CASTILLA, YA PRESIDENTE, LES ENCARGA EL ARREGLO / 1848» (`ENCARGO`) | Entra sola en el corcho, sin la cara de Castilla, y transcribe la voz. Después sigue a la vista unos 50 s y se ve más grande que GIBBS49 y SOLOSI | media | Foto de Castilla con `segun="PRESIDENTE · 1848"` y tira más corta: «ENCARGA EL ARREGLO A DOS COMISIONADOS». Que salga o se atenúe en `cas` |
| 14:37–15:00 · f26325–f26925 | «BONOS NUEVOS · EL PRINCIPAL» (`V_CANJE`) | «Principal» es jerga que la voz no explica, y el corte queda feo («EL / PRINCIPAL») | media | «BONOS NUEVOS · LA DEUDA VIEJA» [VERIFICAR que «principal» aquí sea el capital de los bonos de 1822 y 1825] |
| 14:56–15:00 · f26925–f27000 | «SE PAGA CON LA MITAD DEL GUANO VENDIDO EN GRAN BRETAÑA» y «23 AÑOS DE INTERESES SIN PAGAR: TAMBIÉN SU BONO» | Dos tiras pegadas una encima de otra, abajo a la derecha | baja | SE PAGA… arriba, bajo «CASI EL DOBLE», que es donde está la cuenta. Así queda abajo lo de los bonos y arriba lo de la deuda |
| 15:07–15:18 · f27300–f27525 | «PIDEN 0,5 % PARA ELLOS» (flecha `OSMA → GIBBS49`) y ficha «CASA GIBBS · LONDRES / LE PIDEN UNA COMISIÓN PARA ELLOS» | La flecha sube y su etiqueta queda cortada bajo el riel: la cifra 0,5 % no se lee. La ficha dice lo mismo sin la cifra | **alta** | La cifra a la ficha: texto «LE PIDEN 0,5 % PARA ELLOS», y la flecha sin texto |
| 15:14–15:35 · f27450 | «GIBBS: SOLO SI QUEDA JUSTIFICADA ANTE EL GOBIERNO PERUANO / «HABRÍA»» (`SOLOSI`) | El sub «HABRÍA», suelto, no se entiende. Queda al lado de ENCARGO: dos tiras iguales una junto a otra | media | Meter la cautela en la frase, que se conserva por §1.1·2: «GIBBS SOLO LA HABRÍA PAGADO SI EL GOBIERNO LO JUSTIFICABA», con sub «SEGÚN QUIROZ, P. 179» [VERIFICAR la redacción contra la p. 179]. Debajo de GIBBS49, no al lado de ENCARGO |
| 15:19–15:28 · f27600–f27825 | «LA ELIGEN» (flecha `OSMA → MURRIETA`) y ««PREMIO» NO REVELADO» (flecha `MURRIETA → BARREDA`) | Las dos pasan por detrás de la miniatura `V_CANJE`, que está entre los comisionados y Murrieta: solo se lee «LA ELIGE» y el premio no se ve. La voz lo dice en 15:22.9 | **alta** | Mover `V_CANJE` (dx 560) a la fila de abajo, o MURRIETA al lado izquierdo de Osma, para que las flechas no crucen la miniatura. Verificar en 15:25 que se lean las dos |
| 15:27–15:35 · f27825–f28050 | «COMISIÓN EN BONOS NUEVOS: / LA MÁS QUE DUPLICAN EN POCO TIEMPO» (`DUPLICAN`) | Queda a la derecha, cortada en el plano de los comisionados (15:35) | baja | Debajo de OSMA/BARREDA (x 0–150) |
| 15:35 y 16:37 · f28050, f29925 | Foto `BARREDA` (medalla de `exagera`) y sello de `OSMA` | La medalla tapa «BARREDA» y el sello tapa «OSMA» | media | La misma regla del sello en la mitad superior; la cadena, sobre el pecho y no sobre el pie |
| 15:37–16:03 · f28125–f28875 | «LA CUENTA DE ALFONSO W. QUIROZ» (`quiroz(…)`) sobre «PASA DE 10: INCLUYE COSTOS INDIRECTOS (EL CONTRABANDO, LA INVERSIÓN QUE NO LLEGÓ)» | El medallón y su texto tapan el comienzo de la tira (texto sobre texto). Se lee «…S INDIRECTOS (EL CONTRABANDO…)», que es la explicación de por qué pasa de 10 | **alta** | Que el medallón salga en `idr − 0.2`, o la tira en x 1100, y 860. Más corta: «PASA DE 10: CUENTA COSTOS INDIRECTOS» y sub «CONTRABANDO, INVERSIÓN QUE NO LLEGÓ» |
| 15:45–16:03 | «EL GASTO DEL ESTADO = 10», «≈ 4 DE CADA 10», «CASI 14 POR CADA 10» | Debajo de sus barras. «= 10» queda entre la barra de 10 y la de 4, así que no se sabe de cuál es | media | **Corregido en código** (`hijos`): verificar en 15:57.5 |
| 15:40–16:03 · f28200 | «COSTO DE LA CORRUPCIÓN, COMPARADO CON EL GASTO DEL ESTADO» · «FINAL DE LA COLONIA · 1810-1820 · 41 %» · «Q, CUADROS DE COSTOS; ESTIMADOS DEL AUTOR» | El título (57 caracteres) transcribe. «41 %» y «139 %» quedan solos en la segunda línea. La fuente va pegada a la barra del 14, como si fuera un dato | baja | Título: «CORRUPCIÓN ÷ GASTO DEL ESTADO». «1810-1820 · 41 %» con espacio duro. Fuente como `ref` chica en la esquina |
| 16:07–16:10 · f29025 | «¿ALGUIEN PAGÓ POR TODO LO ANTERIOR?» (`S.encima`) | Cae encima de la foto del Callao y de su pie «EL CALLAO…» | baja | Velo leve detrás de la pregunta o encuadre sin piezas abajo |
| 16:10–16:18 · f29175–f29325 | «NO DEVUELVE LOS BONOS» (flecha `OLMEDO → ACTA_KINDER`) | Solo se ve la punta de la flecha en el borde izquierdo: no se ven ni el texto ni Olmedo | baja | Quitar la flecha (el acta ya lo dice) o que el plano incluya a Olmedo |
| 16:25 y 16:32 · f29550, f29775 | Sellos «DESTITUIDO · 1831» y «MINISTRO DE HACIENDA» sobre `LAFUENTE31` y `LAFUENTE43` | Los dos tapan el nombre LA FUENTE | **alta** | La regla del sello (mitad superior). Son las dos caras de la misma persona: el nombre tiene que leerse las dos veces |
| 16:25–16:28 · f29550–f29625 | «PECULADO = ROBAR LOS FONDOS PÚBLICOS QUE UNO TIENE A SU CARGO / DLE · ACUSADO DE CONSPIRACIÓN Y DE PECULADO» (`PECULADO`) | Es un concepto nuevo de 107 caracteres (6,3 s) y está entero a la vista unos 2 s: a las 16:27.5 ya lo corta el borde | **alta** | Más corta: «PECULADO = ROBAR FONDOS PÚBLICOS A TU CARGO» y sub «DLE». Un `cerca` sobre LAFUENTE31 + PECULADO de ≥ 3 s antes de seguir a 1843 |
| 16:31–16:37 · f29775–f29850 | «1843 · EN EL GOBIERNO DE VIDAL / SE SOSPECHABA QUE HABÍA HUIDO CON 23 000 DÓLARES» (`SOSPECHA`) | La voz no lo dice (frase recortada). Son 79 caracteres, abajo a la izquierda, lejos de La Fuente y entre tiras de Gibbs de s08 (1846…, POCOS INCENTIVOS) | media | Pegada bajo LAFUENTE43 y más corta: «1843 · SOSPECHA: HUYÓ CON 23 000 DÓLARES». Si no cabe en el respiro, sobra |
| 16:42–16:50 · f30075–f30300 | `LAMAR`, `HAC_LAMAR` «DEVUELTA A SU LEGÍTIMO DUEÑO», `CORRECTA` | La recreación «LA FUENTE, PREFECTO» (s06) queda entre la foto de La Mar y su hacienda. Debajo hay 4 fichas de s06 (PREFECTO =, FORTUNA AL MENOS 200 000 PESOS, LEY DE ADUANAS, LOS ADUANEROS): la excepción se lee mezclada con el contrabando | **alta** | La Mar y la hacienda en la fila de arriba de 1827 (YA), juntas, o atenuar las piezas de s06 mientras la cámara está en 1827. Verificar en 16:45 que no haya otra cara entre La Mar y la hacienda |
| 16:42–16:50 | Pie «DEVUELTA A SU LEGÍTIMO DUEÑO» (`HAC_LAMAR`) | Se sale del ancho de la foto y queda sobre la cuerda del riel | baja | «DEVUELTA A SU DUEÑO» o `w` mayor |
| 16:47 · f30225 | Sello «DEVOLVIÓ LA HACIENDA» sobre `LAMAR` | Tapa el nombre LA MAR y media cara | media | La regla del sello |
| 16:45–16:50 · f30150 | «UNA ACCIÓN CORRECTA QUE OTROS LÍDERES IGNORARON · QUIROZ, PP. 131-132» (`CORRECTA`) | Al entrar se enciman con la ficha FORTUNA de s06 | baja | Se queda (es una cita con página), en x 640, bajo la hacienda |
| 16:55–16:58 · f30450–f30525 | «LONDRES: ARREGLADO / 1849 · LA BOLSA VUELVE A ABRIRSE PARA EL PERÚ» + sello «ARREGLADO · 1849» (`ARREGLADO`) | El título, el texto y el sello dicen dos veces «arreglado» y dos veces «1849» | baja | Título «LONDRES», texto «LA BOLSA VUELVE A ABRIRSE PARA EL PERÚ», sello «ARREGLADO · 1849» |
| 17:00–17:08 · f30600–f30825 | «LA DEUDA DE ADENTRO / NO RECONOCIDA, O GARANTIZADA CON BILLETES MUY DEPRECIADOS / SEGÚN QUIROZ» (`NORECON`) y «RECLAMOS QUE CASI NO VALÍAN NADA» (`CASINADA`) | Las dos transcriben y dicen casi lo mismo. Al lado está la miniatura vacía de Clay | media | `CASINADA` sobra: los billetes y la ficha ya lo dicen. NORECON más corta: «NO RECONOCIDA, O PAGADA CON BILLETES DEPRECIADOS» |
| 17:10–17:14 · f30900–f30975 | «LEY DEL 16 DE MARZO DE 1850 / ABRE EL CAMINO PARA PAGAR LA DEUDA DE ADENTRO / CONTINÚA EN EL EP. 3» (`LEY50`) | A las 17:10 la cámara llega a un corcho vacío. La ficha (98 caracteres, 5,8 s) se ve legible unos 2 s antes del alejamiento (`fley + 0.7`) | media | Alejamiento en `fley + 2.5` y ficha más corta: texto «ABRE EL CAMINO PARA PAGAR LA DEUDA DE ADENTRO», sub «EP. 3» |
| 17:14–17:17 · f31050 | Viaje final 1850 → 1820 (`tomas_extra`, escala 0,3) | Es el tablero final: unos 40 papelitos de 6–10 px. Se ve que hay mucho, pero no qué patrón forman. El `cambio` de la escena («la deuda se duplica, los que la arreglan cobran, casi nadie paga») no está escrito en ningún momento | **alta** | Decide Gerson: una tira de síntesis durante el viaje, con datos ya dichos, por ejemplo «DEUDA ×2 · LOS QUE ARREGLAN COBRAN · CASI NADIE PAGA», o un plano final de 3–4 sellos (SIN PENA ×3, DEVOLVIÓ) a tamaño legible en vez de la vista total |
| 17:17–17:30 · f31125–f31500 | «PRÓXIMO · 1850 / LA DEUDA DEFRAUDADA / ¿QUIÉN TENÍA ESOS PAPELES EL DÍA QUE EMPEZARON A VALER?» | **Funciona:** 3 rótulos, jerarquía clara, y la pregunta aporta lo que la voz no dice | — | No tocar |

## Errores tipo Ep. 1 que se repiten en este tramo

| Error | Dónde | Regla de arreglo (una vez, en el componente) |
|---|---|---|
| Sello que tapa el nombre | QUIRÓS, LA FUENTE ×2, OSMA, LA MAR (y la medalla en BARREDA) | El sello de foto va en la mitad superior del retrato; el pie y el `segun` no se tapan nunca |
| Reacomodo que separa la etiqueta de su imagen | 1 %, HASTA EL DOBLE, SOMB1/SOMB2/INCENT, T_SOBORNOS | Los textos que acompañan a algo van como `hijos` o con `fijo=True`; el reacomodo solo mueve piezas sueltas |
| Etiqueta de flecha tapada | MINISTRO DE HACIENDA, LA ELIGEN, «PREMIO» NO REVELADO, PIDEN 0,5 %, SOBORNO OFRECIDO | Verificación automática: si el punto `pos` de la flecha cae dentro de la caja de otra pieza o del riel, error de construcción |
| Acumulación sin limpiar | s07 en el cuadro de Gibbs; s06 en el cuadro de La Mar; ENCARGO 50 s | Al cambiar de párrafo, `atenua` a las piezas del párrafo anterior que queden en el encuadre |
| Jerarquía plana o invertida | V_CONSIG (11 cajas iguales); fichas con el `sub` más grande que el dato | El dato, grande; la nota, chica. En las ventanas, lo anterior se apaga cuando entra lo nuevo |
| Tablero de cierre ilegible | 14:20 y 17:15 | Al cierre de cada párrafo, plano de 3–5 piezas legibles (≥ 22 px), no la vista total |
