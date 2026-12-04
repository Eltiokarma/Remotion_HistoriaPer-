# Ep. 2 · Auditoría de carteles y texto en pantalla (4 de diciembre de 2026)

**Pedido de Gerson:** «una auditoría de la disposición de carteles en texto en todo el video. Saca frames cada 2 o 3
segundos y mira cuánto texto se llena en esas etiquetas. Mira que estén ordenadas, agrupadas correctamente con la idea y
que sean necesarias». Observó también que se repiten errores del Ep. 1.

**Método:** se sacaron 421 cuadros a 1080p, uno cada 2,5 s, del animatic A4 (antes del mapa de s00). Tres auditores
revisaron un tramo cada uno con los skills `diseno-y-animacion` y `estructura-visual-motion`. Cada cuadro se cruzó con
`animatic_escenas.py`, `escenas.json` y los tiempos de la voz. Las tablas por hallazgo (tiempo, cuadro, id, severidad y
corrección) están en los informes de cada tramo:

- [Tramo 1: s00–s03 (0:00–6:01)](auditoria_carteles_tramo1_2026-12-04.md)
- [Tramo 2: s04–s06 (6:01–10:59)](auditoria_carteles_tramo2_2026-12-04.md)
- [Tramo 3: s07–s09 y cierre (10:59–17:30)](auditoria_carteles_tramo3_2026-12-04.md)

## Las cifras

| | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|
| Rótulos nuevos por minuto | ≈ 14,8 (piso) | ≈ 17,1 | ≈ 15,7 |
| Máximo legible a la vez | 13 | ≈ 11 | 11 |
| Cuadros con más de 2 rótulos nuevos en 5 s | 25 de 145 | 19 de 119 | 13 de 157 |

La regla del canal (§5) admite **dos rótulos a la vez**. El episodio la pasa de largo en todos los tableros.

## Los errores que se repiten del Ep. 1 (por orden de daño)

1. **Lo viejo no se va.** Las definiciones y preguntas quedan a la vista en la idea siguiente:
   - VIRREINATO, de 0:56 a 2:55;
   - la pregunta del episodio junto a Kinder, en 6:20, 7:10 y 10:42;
   - las tiras de s07, hasta la parte de Gibbs;
   - la tira ENCARGO, unos 50 s.
2. **Los cierres de escena no juntan la idea.** La cámara se abre al riel entero y la letra queda de 5 a 14 px: una pared
   de 30 a 70 papelitos. Pasa en el cierre de s01 («dos deudas»), de s03, de s04, de s05, de s08 y en el final. Justo ahí
   §8 pide la imagen que junta lo dicho.
3. **Personas sin nombre o sin cargo a la vista.**
   - Los sellos tapan el nombre de Pezuela, Bolívar, Quirós, La Fuente, Osma y La Mar; la medalla tapa el de Barreda.
   - Los cargos de las fotos miden 13–14 px.
   - Las flechas que dicen el cargo pasan por detrás de otra pieza: MINISTRO DE HACIENDA de Castilla, entre otras.
4. **Piezas junto a la idea equivocada.**
   - La Fuente acusando cae entre Bolívar y Tudor.
   - La recreación de La Fuente prefecto cae entre La Mar y su hacienda, y se le puede atribuir a La Mar la fortuna de
     La Fuente.
   - Paroissien y Kinder nunca salen juntos.
5. **Rótulos cortados por el borde.** Entre ellos están «NEGOCIOS PRIVADOS», «EL IMPUESTO NO LLEGA», la definición del
   bono y «PRIMER PRESIDENTE DEL PERÚ».
6. **Texto que copia la voz.** El peor caso es «EL DUEÑO PERDIÓ SU HACIENDA…» (95 caracteres). La lista completa está en
   cada tramo.
7. **Jerarquía plana.** Casi todo es papel marfil o caja negra con máquina de escribir a 26–30 px.

## Ya corregido (4 de diciembre)

- **Barras con su cifra suelta.** El acomodo de textos del motor sacaba el número de su barra: «EL PERÚ SE COMPROMETE A
  DEVOLVER: 100» quedaba abajo y la barra, vacía. Pasaba en s00, s04, s05, s08 y s09. Ahora las 13 cifras van como hijas
  de su caja, y se comprobó con cuadros sueltos.
- «25 SE APARTAN» ya no se corta por el borde.

## Para la sesión del motor (no se toca desde aquí)

- **`src/components/expediente/Linea.tsx`, líneas 257 y 425:** el cursor del riel usa `Math.round` y redondea el año.
  Witt (julio de 1825) sale «1826» y los enviados (septiembre de 1822) salen «1823». Con `Math.floor` se arregla.
- **Reglas propuestas para el componente** (tramo 3, tabla final):
  - un sello nunca tapa el nombre;
  - una etiqueta de flecha va encima de las piezas;
  - una vista abierta del riel sin texto legible no dura más de 2 s.

## Decisiones para Gerson

1. **El cierre del episodio:** qué imagen de síntesis va en lugar de la pared de papelitos (tramo 3 propone una tira con el
   patrón del episodio).
2. **Densidad:** bajar a unos 8–10 rótulos por minuto, quitando lo que repite la voz. Hay que aceptar que salgan datos
   secundarios de la pantalla.
3. **Los [VERIFICAR] que salieron** (detalle en cada tramo):
   - el año final, 1849 o 1850;
   - el título y el cargo de Cochrane;
   - el cargo de Monteagudo y el de García del Río;
   - si Tudor llama «invasores» a Bolívar;
   - la cita «el mayor millonario de la república»;
   - la frase del «habría» de Gibbs;
   - la fuente de la Ley de Aduanas.

## Correcciones aplicadas (4 de diciembre, segunda pasada)

Solo se tocó `animatic_escenas.py` (cada cambio lleva un comentario «4-dic»); `escenas.json` sale de reconstruir.
No cambió ningún dato, cita ni línea del guion: los cargos que ahora van en la banda de la foto ya estaban en flechas,
actas o fichas del mismo episodio. La duración no cambió (≈ 1049.9 s), así que los inicios de escena siguen iguales.
Cuadros en el scratchpad de la sesión (`fix/v1`, `fix/v2`, `fix/v3`, `fix/k2`), a media resolución.

| # | Hallazgo (tramo y tiempo) | Qué cambió | Cómo se comprobó (cuadro) |
|---|---|---|---|
| 1 | s01 · 1:16 · el sello DEPUESTO tapa el nombre de Pezuela | banda `segun` «VIRREY PEZUELA» desde s01 (la voz dice «el virrey Pezuela») | f2280 |
| 2 | s01 · 1:16 · LO DEPONE, 1821 caía sobre otro rótulo | la flecha va del lado libre (`lado=1`) | f2280 |
| 3 | s01 · 0:53–1:40 · VIRREINATO no salía nunca | `quita` al pasar a Pezuela | f3000 (ya no está) |
| 4 | s01 · 0:53 · V_BAHIA con dos rótulos que copiaban la voz | uno solo: fecha, «DESEMBARCA» y la fuente | f1800 |
| 5 | s01 · 1:41 · ÉLITE y ERARIO, con la flecha cortada | plano a los dos en «unos voluntarios, otros a la fuerza» | f3031 |
| 6 | s01 · ACREEDOR quedaba hasta el final | `quita` antes de la línea de crédito | build |
| 7 | s02 · PREG (la pregunta del inicio) seguía en el tablero | `quita` al empezar s02 | f4950 |
| 8 | s02 · 2:58 · Monteagudo sin cargo; EXPROPIA lejos | banda «MINISTRO» y plano a la foto con EXPROPIA; el acta pierde «LO QUE SIGUIÓ» (repetía el sello) | f5362 |
| 9 | s02 · 3:37 · línea de 95 caracteres en V_VALLE, pegada al borde | «REALISTAS = FIELES A ESPAÑA · Q, P. 131», a 955 px | f6523 (v3) |
| 10 | s02 · REALISTAS e IGLESIAS seguían en s03–s04 | `quita` de REALISTAS; IGLESIAS acorta su referencia | build, f7500 |
| 11 | s02 · 4:10 · Echenique lejos de OFICIALES PREMIADOS | junto a la ficha (`libre`), banda «OFICIAL», plano con la flecha entera; su sitio viejo queda reservado para que Cochrane no se corra | f7492, f7500, f8027 |
| 12 | s02 · 4:22 · V_COCHRANE con dos rótulos chicos | uno solo a 32 px | f7877 |
| 13 | s02 · PREMIO en dos líneas que copiaban la voz | «PREMIO: DEL VIRREY → UNA HACIENDA» | lugares |
| 14 | s03 · 5:06 · CONGRESO26 junto a Bolívar copiaba la voz y no salía | «ESTADO EN EXTREMA PENURIA»; `quita` y fuera su flecha «+1 MILLÓN» | f9208 |
| 15 | s03 · 5:20 · el sello RECOMPENSADO tapa «BOLÍVAR» | banda «SIMÓN BOLÍVAR» | f9600 (k2), f12640 |
| 16 | s03 · V_CALLAO y el cáliz con rótulos largos | «BOLÍVAR CONFISCA BIENES · Q, P. 133»; «PLATA DE IGLESIAS → EJÉRCITO · Q, P. 134» | f9600 |
| 17 | s03 · 5:50 · T_RECLAMO, GENTE y la flecha de la pila copiaban la voz | sin sub; «LA PAGARÁ MÁS CARA»; flecha sin rótulo | f10500 |
| 18 | s04 · 6:30 · la definición de bono, cortada por el borde izquierdo | «BONO = PAPEL DE DEUDA», dentro del cuadro | f11700 |
| 19 | s04 · 6:45 · V_BONO: etiqueta del caballero, «EL PERÚ DEBE: 100», usura en dos líneas | fuera la etiqueta y «EL PERÚ DEBE»; interés «6 % AL AÑO SOBRE LOS 100 · Q, P. 138, N. 25»; usura con `ref="DLE"` | f12150 |
| 20 | s04 · V_BONO cerraba dentro del párrafo de Paroissien | cierra con su respiro (antes de «negocios privados») | f12600 |
| 21 | s04 · 7:00 · Kinder cambiaba de cara fuera de cuadro (aviso nuevo al cerrar antes V_BONO) | plano a Kinder y «CERRANDO UN TRATO»; NEGOCIOS PRIVADOS del otro lado | f12640, f12670 |
| 22 | s04 · flecha PAROISSIEN→KINDER «contrato» con rótulo que no se veía | sin rótulo (Kinder ya lleva BANQUERO) | f11400 |
| 23 | s04 · 7:20 · T_RIVA suelta repetía el cargo | fuera; banda «PRIMER PRESIDENTE» | f13200, f13560 |
| 24 | s04 · 7:32 · la recreación de La Fuente acusando, entre Bolívar y Tudor | debajo de LA FUENTE (`libre`); V_CUENTA, que perdía su hueco, va a la franja de mar | f13560, f19200, f28350 |
| 25 | s05 · 8:07 · el gato tapaba «LA OTRA MITAD» | sobre la mesa, entre GASTOS e INTERESES; la tercera etiqueta, «INTERESES» | f14560, f14621 (v3) |
| 26 | s05 · BOL_ANSIOSO y el «30» de V_PATIO repetían la voz | pie «ESPERABA LOS FONDOS»; fuera el «30» | f15600 |
| 27 | s05 · 8:40 · SUELDOS IMPAGOS cortado por la derecha | «SIN SUELDO: ACREEDORES DE SU PROPIO ESTADO», una línea dentro del cuadro; flecha sin rótulo | f15600 |
| 28 | s05 · 8:49 · SUELDOS y TRATOS5 seguían con la deuda | `quita` (y la flecha) antes de DEUDA18; plano a la deuda | f15888 |
| 29 | s06 · 9:55 · IMPUESTO lejos de la mano que no paga | junto a la mano y la flecha EL IMPUESTO NO LLEGA (`libre`); fuera T_MANO; T_BARCO «SALE SIN PAGAR NADA · Q, P. 545» | f17850 |
| 30 | s06 · V_AREQUIPA con dos rótulos, FORTUNA/LEY_ADUANA/ADUANEROS repetían la voz | fuera los dos rótulos, el texto de FORTUNA, la sub de LEY_ADUANA y ADUANEROS | lugares, f19200 |
| 31 | s07 · 11:15 · el frasco de V_ISLAS y su etiqueta, contra el borde izquierdo | más adentro del cuadro (x 330 → 640) | f20250 |
| 32 | s07 · 11:22 · Castilla sin cargo a la vista | banda «MINISTRO DE HACIENDA» (la flecha de cargo sobraba) | f20475, f22200 |
| 33 | s07 · 12:20 · ERARIO40, URGENCIA, G50, T_SOBORNOS largos o cortados | textos cortos con su página; G50 sin corte de línea; SOBORNO OFRECIDO del otro lado; URGENCIA, T_SOBORNOS y SOBRE salen al llegar Vidal; Quirós con banda «FRANCISCO QUIRÓS» | f22200 |
| 34 | s08 · 13:10 · V_CONSIG con rótulos que copiaban la voz | fuera ENCARGA LA VENTA; ADELANTO en una línea; HASTA EL DOBLE dentro de su barra | f23700 |
| 35 | s08 · 13:20–13:35 · SOMB1, SOMB2, INCENT lejos de la consignación | junto a V_CONSIG (`libre`); SOBORNAR e INCENT más cortos; G50 y VIDAL_FIRME salen al llegar Gibbs | f24000, f24450 |
| 36 | s08 · 13:43 · Clay cortado mientras la voz lo presenta | plano a Clay | f24715 |
| 37 | s08 · 13:55 · V_CLAY con dos líneas | «25 = SUS PROPIOS PAPELES DE DEUDA»; el cuervo (tapaba la «E» del resultado), a x 210 | f25068 |
| 38 | s09 · 14:30 · ENCARGO seguía; V_CANJE pegado arriba | «CASTILLA, PRESIDENTE: ENCARGA EL ARREGLO» con `quita`; V_CANJE a la fila de abajo, para que las flechas a Murrieta no pasen detrás | f26100, f27750 |
| 39 | s09 · 15:10 · «PIDEN 0,5» cortado arriba | «LE PIDEN 0,5 % PARA ELLOS» en la ficha; la flecha sin rótulo | f27300 |
| 40 | s09 · bandas de foto tapadas por sellos (La Fuente, Osma, Barreda, La Mar) | `segun` con el nombre y el cargo ya dado | f27750, f29580, f29800, f30150 |
| 41 | s09 · 16:26 · PECULADO pasaba sin mirarlo | sub «DLE»; plano a La Fuente y la definición | f29580, f29587 |
| 42 | s09 · 16:33 · SOSPECHA lejos de La Fuente 1843 | debajo de su foto, con el año (`libre`) | f29800 |
| 43 | s09 · 16:45 · La Fuente prefecto (1828) entre La Mar y la hacienda | `quita` de LF_MANOSO, PREFECTO, FORTUNA, LEY_ADUANA y la flecha INFORME DE 1831 al llegar La Mar; fuera CASINADA | f30150, f30250 |

Comprobaciones finales: `animatic_construir.py` sale con 0 («ninguna entra antes de ser nombrada», sin SIN LUGAR ni
SOLAPE nuevos, sin avisos de cara nuevos); `linea_comprobar.py`, `typecheck`, `reglas` y `validar.ts` sin errores.

### No aplicado y por qué

- **Sellos que tapan el nombre (en general):** el sello va al 82 % de la foto, fijo en el componente. Aquí se puso el
  nombre en la banda `segun`; la regla «un sello nunca tapa el nombre» sigue siendo de la sesión del motor. La medalla
  de Barreda (exagera) tampoco se mueve desde los datos.
- **HASTA 1 % junto al barco (s08, 13:10):** lo sube el acomodo de textos del motor; desde la escena no se fija.
- **Cursor del riel (años redondeados) y 1828 contra 1831 de La Fuente prefecto:** motor y `linea.json`.
- **Piezas junto a la idea equivocada que piden otro tablero:** la tesis de los carriles, ADENTRO compitiendo, el plano
  de apertura de s02, CONGRESO26 junto a Bolívar (≈ 3000 px), OFI_BOL en el carril equivocado (sigue el aviso de doble
  presentación de Bolívar en s05, s06 y s09) y NEGOCIOS PRIVADOS / P_TRATO (≈ 4000 px; solo se cambió el lado del rótulo).
- **Los pasos 1·2·3 de V_VALLE:** se leen bien en los cuadros; moverlos pide rehacer la ventana.
- **LEY50 (s09):** alargar el plano hasta `fley + 2.5` choca con el siguiente; queda para cuando se mire el cierre.
- **Las dos flechas La Fuente → Riva:** una lleva una cita; no se toca.
- **[VERIFICAR] abiertos:** «INVASORES», el cargo de Bolívar, «EL PRINCIPAL», el «habría» de SOLOSI y EL CAMINO 1850 contra
  1849 dependen de la fuente.
- **s00 (bloque del contrato), la cámara de Cochrane, el tamaño del texto de cargo y la jerarquía de la ficha:** fuera
  del encargo o del componente.
- **Decisiones de Gerson:** cierres con pared de papelitos, densidad general, BOLSA CERRADA, la pregunta de s05 y el
  `encima` de s08.
- **Avisos de referencia chica (§24.8):** son de piezas viejas en planos abiertos; quedan como estaban (hay menos que antes).

## Densidad y datos (4 de diciembre, tercera pasada)

Encargo: «Baja los rótulos, pero también tiene que entenderse la idea». La meta era de 8 a 10 rótulos nuevos por minuto y
no más de 2 o 3 legibles a la vez en cuadro cerrado. Se aplicó el criterio de Mayer:

- **Se queda:** la persona con su cargo la primera vez, la cifra clave, la fecha y el concepto nuevo con su definición.
- **Sale:** lo que repite la voz, lo secundario y lo decorativo.

No cambió ningún dato. Cada edición lleva el comentario «densidad (3.ª pasada)» en `animatic_escenas.py`. Cuando se
quitó una pieza del corcho, su lugar quedó reservado (`OCUP`, «ID~») para que el acomodo no corriera lo demás.

Esta pasada no tocó s00 (el gancho), la línea de Quiroz «abusaron» de s02, el V_BONO de s04, el cierre de s09 (de LEY50
al final) ni las mascotas del final. Esos tramos los rehace otra sesión, con la voz v7.

### Rótulos por escena

Medí con un contador propio sobre `escenas.json`. Cuenta como **nuevo** todo texto que entra en la escena:

- fichas, tiras y fotos con pie;
- el título de cada ventana y sus textos y etiquetas;
- las flechas con rótulo;
- los textos `encima`;
- las actas.

No cuenta las etiquetas del riel ni las referencias chicas.

El **máximo a la vez** es una estimación. Se muestrea cada 0,25 s con la cámara en su última toma y cuenta el texto en
cuadro, sin atenuar y de al menos 14 px. «Antes» es la versión de git, con la voz v6. «Después» es el archivo de ahora,
con la voz v7 en s00, s02 y s04.

| Escena | Nuevos antes | Por minuto antes | Máximo antes | Nuevos después | Por minuto después | Máximo después |
|---|---:|---:|---:|---:|---:|---:|
| s00 (no tocada) | 12 | 16,3 | 5 | 13 | 18,1 | 3 |
| s01 | 17 | 8,8 | 8 | 14 | 7,2 | 8 |
| s02 | 30 | 16,1 | 7 | 19 | 10,6 | 6 |
| s03 | 20 | 13,4 | 7 | 15 | 10,1 | 4 |
| s04 | 25 | 15,9 | 8 | 20 | 12,1 | 6 |
| s05 | 27 | 17,6 | 8 | 18 | 11,7 | 6 |
| s06 | 24 | 12,9 | 6 | 18 | 9,7 | 5 |
| s07 | 22 | 13,6 | 8 | 17 | 10,5 | 6 |
| s08 | 26 | 14,8 | 10 | 21 | 11,9 | 6 |
| s09 | 42 | 13,4 | 8 | 34 | 10,8 | 6 |
| **Total** | **245** | **14,0** | — | **189** | **10,8** | — |

Sin contar s00 ni el cierre de s09, el episodio queda en unos 10,4 rótulos nuevos por minuto. Cómo leer los máximos:

- **No llegan a 2 o 3.** Los máximos que siguen altos son esquemas: los tres pasos de V_VALLE, la cadena Estado →
  consignatario → compradores de V_CONSIG y las barras de V_BONO. Sus partes se leen como una sola figura con
  etiquetas junto a su referente, no como rótulos sueltos.
- **El 8 de s01** sale del tablero del Ep. 1 en plano abierto: son 23 piezas de otro episodio y se ven chicas.
- **El 6 de s05 a t = 0** son piezas que vienen de s04.
- **s04 sube con la voz v7.** Su voz es más larga, y el rótulo del abogado lo agregó la otra sesión.

### Qué se quitó y por qué la idea se sigue entendiendo

- **s01**
  - **Qué se quitó:** PROCLAMA, ACREEDOR y el rótulo de la flecha élite → erario.
  - **Por qué se entiende:** la voz lo dice, y quedan las fichas con cargo y la flecha.
  - **El final del tramo pasa a 1849.** La toma de sobrevuelo, el rótulo «EL CAMINO: DE 1820 A 1849» y el cuervo M2 van
    sobre la marca de 1849.
- **s02**
  - **Flechas sin rótulo:** San Martín → Monteagudo, vecinos → Monteagudo y Monteagudo → iglesias. La relación la da la
    flecha, y la ficha IGLESIAS lleva su fuente («SEGÚN EL FOLLETO · Q, P. 131, N. 5»).
  - **V_VALLE:** cuatro rótulos se juntan en uno, «SECUESTRADAS: ≈ 2 MILLONES DE PESOS · Q, P. 131», arriba y grande.
  - **Fuera:** REALISTAS, PREMIO y la etiqueta «reservas de plata en barras» de V_COCHRANE.
  - **Se mantienen:** los tres pasos (tomar, no vender, premiar), que cierran el párrafo.
- **s03**
  - **Tudor:** la tira dice solo «CARTA DEL 3 DE MAYO DE 1824: LLAMA «INVASORES» A SAN MARTÍN». Se quitó la flecha
    «invasores» que apuntaba a Bolívar.
  - **Fuera:** RELEVO, T_CREDITO y «el último bastión realista».
  - **V_CALLAO:** queda «BOLÍVAR CONFISCA BIENES».
  - **Flecha congreso → Bolívar:** va sin rótulo. La ficha del premio ya dice qué recibe.
- **s04**
  - **Fuera:** «segunda pasada…», la línea repetida del interés, P_TRATO, SEGUN_AC, LF_ACUSA y la flecha «LO DEPONE,
    1823».
  - **Por qué se entiende:** el estado «acusada» de la flecha ya muestra «SEGÚN LA ACUSACIÓN»; La Fuente queda en el
    plano con Riva y el Congreso.
  - **V_BONO:** £100 y el 6 % salen cuando entra la usura, y dejan solo DEBE 100 / RECIBE 75.
- **s05**
  - **Fuera:** NOENTREGO, BOL_ANSIOSO, «fines de 1825…», TRATOS5 y las etiquetas de los montones de monedas.
  - **La mitad** se ve en las monedas y la dice la voz.
  - **El medallón de Quiroz** lleva la idea: «SEGÚN QUIROZ: SE ENRIQUECEN CON COMISIONES Y TRATOS IMPROPIOS · Q,
    P. 140». La tira A30 sale cuando entra el medallón, para no taparse con él.
  - **La pregunta** va en un solo rótulo de dos líneas.
- **s06**
  - **V_MAR:** queda solo «27 MILLONES DE DÓLARES EN PLATA Y ORO», con la fuente chica (cónsul Ricketts, Q, p. 142).
  - **Sin rótulo:** las flechas de los pasos 2 y 3 y la de «el impuesto no llega».
  - **Fuera:** el texto del muelle.
  - **La ley de aduanas** queda en una ficha: «PENA DE MUERTE — AL ADUANERO QUE AYUDE AL CONTRABANDO».
- **s07**
  - **Fuera:** URGENCIA, T_SOBORNOS y VIDAL_FIRME.
  - **Sin rótulo:** dos flechas.
  - **El medallón** lleva la idea: «SEGÚN QUIROZ: SOBORNOS A LAS MÁS ALTAS AUTORIDADES · Q, P. 165».
- **s08**
  - **V_CONSIG:** un rótulo, «COBRA COMISIÓN Y LE CARGA LOS GASTOS AL ESTADO». El adelanto y el 1 % salen antes, y se
    quitó «hasta el doble».
  - **SOMB1** junta las dos sombras: «VENDE Y LLEVA LAS CUENTAS Y ADEMÁS LE PRESTA». Fuera SOMB2 e INV1846.
  - **V_CLAY:** fuera la línea de los propios papeles. La dice la voz.
- **s09, antes de LEY50**
  - **V_CANJE:** fuera «bonos viejos» y «bonos nuevos · el principal».
  - **Quedan:** los 23 años, la deuda reconocida, «casi el doble» y «la mitad del guano».
  - **Sin rótulo:** dos flechas.
  - **V_CUENTA:** sin título y sin texto dentro de las barras. Quedan los periodos con su porcentaje, y la fuente pasa
    a chica.
  - **ARREGLADO:** dice «LONDRES — LA BOLSA VUELVE A ABRIRSE PARA EL PERÚ», con el sello «ARREGLADO · 1849».

Cada párrafo sigue cerrando con su idea legible de un vistazo. Lo comprobé en cuadros sueltos (19 cuadros de s01 a
s09):

- V_VALLE;
- la tira de Tudor;
- BOLÍVAR CONFISCA;
- V_BONO;
- el medallón de s05;
- la pregunta de s05;
- los 27 millones;
- PENA DE MUERTE;
- el medallón de s07;
- V_CONSIG;
- SOMB1;
- SOLOSI;
- V_CUENTA.

### Datos (decisión de Gerson: «1849, no verifiques esos cargos, si Tudor llama a San Martín, solo a él…»)

- **1849:** el tramo del episodio termina en 1849 (riel de s01, cuervo y sello ARREGLADO). La ley del 16 de marzo de
  1850 conserva su fecha.
- **Cargos de Cochrane, Monteagudo, García del Río y Bolívar:** quedan como estaban, sin marca, por decisión de Gerson.
- **Tudor:** Quiroz, p. 135, n. 18. La carta del 3 de mayo de 1824 habla de «los invasores que vinieron a proclamar la
  libertad y la independencia». Apunta solo a San Martín.
- **«El mayor millonario de la república»:** p. 165. Es una paráfrasis de Quiroz sobre las memorias de Vidal, no una cita
  textual. No hay rótulo con esa frase.
- **El «habría» de Gibbs:** p. 178, no 179. Quiroz dice que Gibbs «solo habría aceptado pagar si esta comisión estaba
  claramente justificada y sustentada ante el gobierno peruano». La ficha SOLOSI lleva «SEGÚN QUIROZ, P. 178».
- **Osma y Barreda (diciembre de 1848) y Murrieta:** también en la p. 178. Las subs de ENCARGO y MURRIETA quedan en
  «Q, P. 178».
- **El «premio» no revelado y «más que duplicaron»:** p. 179.
- **«EL PRINCIPAL»:** no aparece en Quiroz. Se quitó el rótulo.
- **Ley de Aduanas:** Quiroz no nombra una «Ley de Aduanas». En la p. 144 dice que había pena de muerte para los
  oficiales de aduana que ayudaran al contrabando y que «rara vez» se aplicaba. La ficha quedó «PENA DE MUERTE / AL
  ADUANERO QUE AYUDE AL CONTRABANDO · Q, P. 144».
- **La Fuente, prefecto (1828 frente a 1831):** Quiroz lo pone de prefecto de Arequipa «a finales de la década de 1820»
  (p. 142). El informe de Barrère es del 4 de abril de 1831 (p. 143, n. 36). Las dos fechas se sostienen: 1828 es la
  posición aproximada en el riel y 1831 es la fecha del informe. No se cambió nada.
- **27 millones, según el cónsul Ricketts:** p. 142.

### Comprobaciones

| Comprobación | Resultado |
|---|---|
| `animatic_construir.py` | Código 0: 314 anclas, «ninguna entra antes de ser nombrada» |
| `npm run -s typecheck` | En verde |
| `npm run -s reglas` | En verde |
| `validar.ts 002-saqueo-patriota` | «Todo en orden» |
| `linea_comprobar.py` | **Falla.** `linea.json` ya apunta a `guion-v7.md` (cambio de la otra sesión) y el script no encuentra el bloque `**VO:** … **Línea:**` con el formato nuevo. No es de esta pasada. |

### Para la sesión del motor o de `linea.json`

- **El riel termina en 1850.** Tanto el riel como el riel de cuadro llegan a 1850 porque `linea.json` llega hasta ahí
  por la ley. Si se quiere que el tramo visible acabe en 1849, se cambia allí.
- **`linea_comprobar.py`:** hay que adaptarlo al formato de `guion-v7.md`.
- **Avisos de referencia chica en s00:** el aviso «Q, P. 139» de MITAD (2,1 px) es de la ficha nueva del gancho.
