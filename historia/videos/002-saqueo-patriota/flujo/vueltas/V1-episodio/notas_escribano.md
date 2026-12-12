# Notas del Escribano · V1 · tira (Ep. 2 «Saqueo patriota») · 12 de diciembre de 2026

- **Skill cargado:** `escribidor-escribano`, con la herramienta Skill. Frase textual: «Una frase célebre se cita o se parafrasea
  sin cambiarle el sentido» (§6, «Escala 1: La verdad»). Y la vara de esta silla: «El Escribano da fe solo con cero altas y cero
  medias.» (§14, «Cómo da fe el Escribano»).
- **Pieza revisada:** `tira_v1*.jpg` y `cuadros/` (61), los 15 `bocetos/` (texto de cada SVG leído con `grep`, y la hoja a la vista),
  `notas_imagen.md` (las 61 afirmaciones) y, solo leídos, los rótulos de `animatic_escenas.py` y el riel de `linea.json`.
- **Contra qué:** la voz de `guion-v8.md` (l. 142-651), `fuentes.md` y Quiroz 2013 en `historia/bibliografia/quiroz-2013-texto/`
  (`Texto_extraido_por_pagina.txt`; la página es la del libro). Vizcarra 2011 sigue **sin estar en el repo**: lo de V sale de
  `fuentes.md`, l. 86-99, que se tomó con el PDF abierto.
- **Siglas:** Q = Quiroz 2013 · V = Vizcarra 2011 · [INF] = cuenta nuestra.
- **Gravedad** (skill §14): **Alta** si el espectador aprende algo falso o la pantalla atribuye a una página lo que no dice; **Media**
  si queda impreciso o pierde la atribución; **Baja** si es estilo o aproximación.
- **Bloqueo** (`FLUJO_LARGOS.md` §6): en V1 bloquea una imagen o un rótulo que afirma más o algo distinto que la fuente (regla de
  Imagen, V1), y, en todas las vueltas, una cita que no es literal o una atribución sin fuente (regla del Escribano). Todo lo demás
  es aviso.
- **Todas las notas son de verdad (prioridad 1 de `direccion-historia` §0)**, observadas sobre texto y cuadros fijos; ninguna
  habla de movimiento ni de sonido.
- **No se tocó:** `escenas.json`, `animatic_escenas.py`, los guiones, `fuentes.md`, `roadmap/`, R2 ni los archivos de otras sillas.
  Sin commits.

**Conteo:** Altas 2 · Medias 12 · Bajas 14. **Bloquean 2**, las dos en el montaje actual y no en los bocetos.

## 1. Altas (bloquean)

| # | Dónde | Dice | Qué pasa | Debe decir | Afecta a |
|---|---|---|---|---|---|
| A1 | s09.p2 · `animatic_escenas.py` l. 966 | `CASI EL DOBLE DE LO PRESTADO · V, P. 26` | **Dos fallas.** (a) La base: la voz v8 dice «de lo contratado» (l. 637). Con «prestado», el espectador puede leer «lo que llegó», que fue la mitad (Q, p. 139); entonces 3,6 millones serían unas cuatro veces, no el doble. (b) La página: V, p. 26 es la firma del 31 de enero de 1849 y el 50 % del guano (`fuentes.md`, l. 99). El doble sale de V, p. 11 y tabla 1, p. 13 (3 613 800 / 1 816 000 = 1,99 [INF]). El rótulo atribuye a una página algo que esa página no dice. | `CASI EL DOBLE DE LO CONTRATADO · V, P. 13` y debajo, en cuerpo chico, `NO ESTÁ EN QUIROZ`. La `V, P. 26` pasa a la línea de abajo: `SE PAGA CON LA MITAD DEL GUANO VENDIDO EN GRAN BRETAÑA · V, P. 26` (l. 967). El boceto `s09.p2` ya corrige la base; le falta la fuente (ver M10). | Constructor (montaje), Pantalla (un rótulo más largo) |
| A2 | s02.p2 · ficha `IGLESIAS`, `animatic_escenas.py` l. 341 | `SUS TESOROS, «PARA PAGAR ESPÍAS Y OBRAS INÚTILES»` · `SEGÚN EL FOLLETO · Q, P. 131, N. 5` | **Cita que no es literal.** Q, p. 131 dice: «no para salvar a la patria sino para pagar a espías y obras públicas inútiles». Faltan «a» y «públicas». Además, la frase es de Quiroz, que resume la protesta; la n. 5 remite al impreso de la Municipalidad de Lima (1822) y a un informe francés, y no copia sus palabras. Las comillas le atribuyen al folleto una frase que es de Quiroz. | Sin comillas: `SUS TESOROS, PARA PAGAR A ESPÍAS Y OBRAS INÚTILES` · `SEGÚN LOS QUE PROTESTARON · Q, P. 131`. O con comillas y la frase entera de Q: `«PARA PAGAR A ESPÍAS Y OBRAS PÚBLICAS INÚTILES»` · `ASÍ RESUME QUIROZ LA PROTESTA · P. 131`. | Constructor, Pantalla |

## 2. Medias (avisos; no bloquean)

| # | Dónde | Dice | Qué pasa | Debe decir | Afecta a |
|---|---|---|---|---|---|
| M1 | s09.p3 · tira `DUPLICAN`, l. 989 | `COMISIÓN EN BONOS NUEVOS: / LA MÁS QUE DUPLICAN EN POCO TIEMPO` · `SEGÚN QUIROZ · P. 179` | (a) Gramática rota (v7 n.º 11). (b) Q no dice que duplicaran la comisión, sino «una comisión en nuevos bonos **cuyo beneficio inicial** más que duplicaron en el corto plazo» (p. 179). (c) Va centrada bajo Osma y Barreda, y Q pone ahí a tres: «Osma, Barreda y Rivero se habían beneficiado» (p. 179); la n. 138 (Mendiburu, 1871) nombra solo a Osma y a Rivero. Bajo dos medallones, la tira afirma que la cobró Barreda y calla a Rivero. | `COMISIÓN EN BONOS NUEVOS:` / `SU BENEFICIO INICIAL, MÁS QUE DUPLICADO` · `OSMA, BARREDA Y RIVERO · Q, P. 179`. Si Pantalla no admite el tercer nombre, que la tira no quede bajo los dos medallones. | Constructor, Pantalla |
| M2 | s09.p9 · la ley de 1850, l. 1126 | `RAMÓN CASTILLA`, en el lugar de la firma del documento | En el pie de una ley, el nombre se lee como firma. La v8 eligió «siendo Castilla presidente» (aprobado por Gerson el 12-dic, tras la Alta v7 n.º 1). Q, p. 161 dice que Castilla promulgó la ley con Del Río («colaboró estrechamente con Castilla en la promulgación»), pero no muestra la firma; que una ley promulgada lleve la firma del presidente es de memoria. El documento es una recreación y su fórmula sigue `[VERIFICAR]` (l. 1125). Gerson pidió el 4-dic «la firma del personaje»: **lo decide él.** | Fuera del pie. Afuera del documento, junto a `RECREACIÓN`: `PRESIDENTE: RAMÓN CASTILLA · Q, PP. 161 Y 170`. | Dirección (decisión de Gerson), Constructor |
| M3 | s09.p9 · l. 1129 | `ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES · Q, P. 176, N. 126` | Q, n. 126: «sí **se le concedieron oficialmente** 13.800 pesos en vales». «Recibió» Q lo usa para otra cosa, la sospecha de «hasta dos millones de pesos». La voz dice bien «le concedieron». | `A ECHENIQUE LE CONCEDIERON 13 800 PESOS EN VALES · Q, P. 176, N. 126` | Constructor |
| M4 | s03.p1 · tira `CARTA_TUDOR`, l. 422 | `LLAMA «INVASORES» A SAN MARTÍN` | Q, p. 135: «los invasores que vinieron a proclamar la libertad y la independencia». Tudor escribe en 1824, cuando San Martín se había ido en 1822; habla de los libertadores extranjeros en general. Lo dice el propio `fuentes.md`, l. 144, que por eso corrigió el acta de Bolívar. La voz dice bien «a los que vinieron». | `CARTA DEL 3 DE MAYO DE 1824:` / `«LOS INVASORES QUE VINIERON A PROCLAMAR LA LIBERTAD…»` · `Q, P. 135 Y N. 18` (literal, de la traducción de Q) | Constructor, Pantalla |
| M5 | s05.p5 · ficha `DEUDA18`, l. 646 | `≈ £1 800 000` · `LA DEUDA QUE QUEDA EN LONDRES` · `Q, P. 136; V, P. 11` | (a) Página: la cifra está en Q, p. 139 («la suma nominal total de 1.816.000 libras, contratada por los dos préstamos»); la p. 136 no la da. (b) Base: la voz dice «libras contratadas». «La deuda que queda» sin «contratada» deja creer que es todo lo que se debía; en 1849 se reconocieron unos 3,6 millones (A1). | `≈ £1 800 000` · `DEUDA CONTRATADA EN LONDRES · 1822 + 1825` · `Q, P. 139; V, P. 11` (el boceto `s05.p5` ya dice «DEUDA CONTRATADA»; le falta la fuente) | Constructor |
| M6 | s07.p2 · boceto | `LA DEUDA DE LONDRES` sobre la cuadrícula de 100 | En 1840 la deuda de Londres ya cargaba catorce años de intereses impagos. El 1/100 vale solo contra lo contratado: 18 000 / 1 816 000 = 0,99 % [INF] (Q, pp. 165 y 139). Es la misma Baja de la voz del cotejo n.º 9; en la imagen se agrava, porque la cuadrícula muestra la proporción como un hecho. | Encabezado de la cuadrícula: `LO CONTRATADO EN LONDRES · £1 816 000 · Q, P. 139`. Lo demás del boceto (`90 000 PESOS ≈ £18 000`, Q, p. 165; `QUIRÓS · ANTIGUO SOCIO DE KINDER`, Q, p. 154, n. 69) está bien. | Imagen, Constructor |
| M7 | s02.p2 · boceto | `LOS TESOROS DE LAS IGLESIAS`, con el cáliz y la flecha que sale de Monteagudo | La voz lo atribuye («Según ellos, Monteagudo mandaba sacar…»). La flecha sin atribución lo afirma como hecho. | Bajo el cáliz: `LOS TESOROS DE LAS IGLESIAS` · `SEGÚN LOS QUE PROTESTARON · Q, P. 131`. | Imagen |
| M8 | s02.p6 · boceto y montaje (flecha `OFICIALES` → `ECHENIQUE`, l. 383) | Boceto: `ECHENIQUE · OFICIAL EN 1821` y la flecha de la hacienda a Echenique. Afirmación: «la recibe el oficial Echenique» | (a) El año: Q no fecha el premio de Echenique, y el riel lo tiene en `[VERIFICAR]` (`h-echenique`). (b) La hacienda: Q, pp. 131-132 dice que Echenique estuvo «entre los oficiales de alto rango que recibieron estas recompensas», es decir, «bienes expropiados», que eran «propiedades agrícolas y urbanas». Que recibiera **una hacienda** no está en la fuente; la voz solo dice que estuvo entre los premiados. | `ECHENIQUE · OFICIAL PREMIADO` con la placa `RETRATO DE 1851`. La flecha sale de la ficha `OFICIALES PREMIADOS · Q, PP. 131-132`, no de la hacienda. Afirmación: «Ahora el premio es una hacienda, y entre los oficiales premiados está Echenique.» | Imagen, Constructor |
| M9 | s06.p5 · boceto | `EN TIERRA: LA PROTEGE EL PREFECTO`, con la cara de La Fuente | La voz generaliza («protegida por las autoridades que debían detenerla»). Que el prefecto La Fuente protegía el contrabando es lo que dice Barrère (Q, pp. 142-143, n. 36; la voz: «Según un diplomático francés»). El boceto lo pone como hecho y le pone cara. | `EN TIERRA: LA PROTEGEN LAS AUTORIDADES`. Si va La Fuente: `SEGÚN BARRÈRE` bajo su miniatura. O la ley `PENA DE MUERTE · RARA VEZ` (Q, p. 144), que ya es la pieza del párrafo. | Imagen |
| M10 | s09.p2 · boceto | `≈ £3 600 000 · RECONOCIDO · 1849` y `CASI EL DOBLE DE LO CONTRATADO`, sin fuente | La cifra es de V (tabla 1, p. 13) y sigue en `[cotejo]` (acta de la v8, §3.2). Q da otra base, intereses al 65 % (p. 179), con la que sale 1,87 [INF]. Las barras fijan la proporción a la vista. | Bajo la barra alta: `V, TABLA 1, P. 13 · NO ESTÁ EN QUIROZ`. La proporción del boceto es la correcta: la barra alta mide 2,0 veces la baja (medido sobre la hoja). | Imagen |
| M11 | s09.p6 · boceto y afirmación | Afirmación: «lo destituyen en 1831 por peculado». Boceto: `DESTITUIDO · 1831` junto a `PECULADO = …` | Q, p. 153: lo obligó a dejar el cargo en abril de 1831, «acusándolo de conspiración y peculado». «Por peculado» da la acusación por probada y calla la conspiración. La voz dice bien «acusado de conspiración y de peculado». | Afirmación: «A La Fuente lo sacan del cargo en 1831, acusado de conspiración y peculado…». Boceto: bajo el sello, `ACUSADO DE CONSPIRACIÓN Y PECULADO · Q, P. 153`. | Imagen |
| M12 | s09 · `LEY50`, l. 1105 y anclas, l. 940-944 | `ancla="Castilla firmó una ley"`; `S.A("casi el doble de lo prestado")`, `S.A("A La Fuente lo sacaron de la vicepresidencia")`, `S.A("Pero adentro seguía la otra pila")` | Son frases de la v7 que la v8 ya no dice; una de ellas es justo la Alta v7 n.º 1. Con la voz v8, esas piezas no encuentran su palabra (`linea.json`, `regla_ancla`). No es un rótulo, pero es el rastro de la afirmación retirada. | Anclas v8: «siendo Castilla presidente», «casi el doble de lo contratado», «lo sacaron del cargo», «Pero seguía la deuda de adentro». | Constructor |

## 3. Bajas

| # | Dónde | Qué pasa | Propuesta |
|---|---|---|---|
| B1 | s04.p3 · el periódico (l. 520-521) y el veredicto «no» de Imagen | **El periódico no es falso.** La opinión del Solicitor General se conoce por una copia publicada en un diario: «"Peruvian Loan: Copy of Mr. Solicitor General's opinion", en *Lincoln's Sun*, 20 de febrero de 1823» (Q, p. 138, n. 25). El rótulo actual (`UN ABOGADO DE LA CORONA: NULO EN LA PRÁCTICA · RECREACIÓN · Q, P. 138, N. 25`) es fiel, y `fuentes.md`, l. 150 ya registra «el recorte del *Lincoln's Sun*» como recreación. El veredicto de la fila pasa de **no** a **a medias**: falta decir de quién es la opinión y dónde salió. | Boceto con la silueta del abogado, y el periódico como prueba: `OPINIÓN DEL SOLICITOR GENERAL · PUBLICADA EN EL LINCOLN'S SUN, 20-II-1823 · Q, P. 138, N. 25`. Al boceto le faltan el año y la fuente. «Abogado de la Corona» es glosa nuestra: Q dice «procurador general de Londres» (`fuentes.md`, l. 146, `[VERIFICAR]` la traducción del cargo). |
| B2 | s09.p6 · boceto | `EL LIBRO NO REGISTRA PENA…`: la voz y la pantalla dicen siempre «Quiroz» (acta de la v8, §3.3). | `QUIROZ NO REGISTRA PENA DE KINDER NI DE LOS COMISIONADOS` |
| B3 | s09.p6 · boceto | Se usa el retrato de hacia 1825 (Drexel) para 1831 y 1843 sin decirlo. Con Echenique la V0 pidió la placa del año. | Placa `RETRATO DE HACIA 1825`, por coherencia con `RETRATO DE 1851`. Lo decide Imagen. |
| B4 | s09.p1 · boceto | `DICIEMBRE DE 1848 · FIRMA: ENERO DE 1849`, bajo Castilla: «firma» se lee como firma de Castilla. El acuerdo es del 31 de enero de 1849 (V, p. 26) y lo nombraron en diciembre de 1848 (Q, p. 178). | `NOMBRA: DICIEMBRE DE 1848 · Q, P. 178` y `ACUERDO: 31 DE ENERO DE 1849 · V, P. 26` |
| B5 | s09.p3 · flecha `«PREMIO» NO REVELADO`, l. 981 | Va de Murrieta a Barreda solo. Q, p. 179: un «premio» «para los comisionados peruanos». | Que la flecha llegue al par, o a Osma y a Barreda. |
| B6 | s05.p3 · barras de `V_PATIO`, l. 619 | Cinco barras sin escala bajo `EL PRECIO DEL BONO PERUANO` dibujan una serie de precios que ninguna fuente da. El único dato es «a 30» (Q, p. 140, n. 30). | Dos barras: `100 · LO QUE PROMETÍA` y `30 · 1826`. |
| B7 | s05.p5 · boceto | `1826 → 1849`: Q, p. 136 dice «desde entonces [fines de 1825] … hasta finales del decenio de 1840». 1849 es el arreglo. | `1826 → FINES DE LOS AÑOS 40`, o se queda con la marca de 1849 del riel. |
| B8 | s01.p4 · afirmación | «La caja del Estado ya está vacía». La voz dice «en ruinas»; Q, p. 129, «los recursos fiscales colapsaban». | «…ya está en ruinas». |
| B9 | s02.p4 · afirmación | «Las haciendas no se venden». Q, p. 131: «eran difíciles de vender». | «…casi no se venden…». |
| B10 | s04.p3 · afirmación | «un abogado de la Corona británica declara el contrato nulo». Fue una opinión, no un fallo. | «…opina que el contrato es nulo en la práctica, por usura.» |
| B11 | s06.p4 y s07.p4 · afirmaciones | Pierden la atribución: Barrère («Según un diplomático francés») y Quiroz («Según Quiroz, fuentes independientes…»). Los rótulos del montaje sí la llevan. | Agregar «según un diplomático francés» y «según Quiroz». |
| B12 | s09.p5 · nota de Imagen | «el juicio que no se hizo»: Q, p. 140, n. 30 solo dice que el litigio sería «un mal mayor»; no dice si se hizo. | «el juicio no se ve». |
| B13 | s02.p2 · afirmación | «los vecinos protestan». La voz: «algunos peruanos indignados»; la fuente de Q es un impreso de la Municipalidad (n. 5). | «algunos peruanos indignados protestan». |
| B14 | s09.p9 · `LEY50` | `ABRE EL CAMINO PARA PAGAR LA DEUDA DE ADENTRO`: aproximación fiel (acta de la v8, §3.4). Literal: Q, p. 170, «abrió la consolidación de la deuda interna». | Se queda; si Enseñar presenta «vales», `ABRE LA CONSOLIDACIÓN: RECLAMOS CAMBIADOS POR VALES · Q, P. 170`. |

## 4. Las afirmaciones de `notas_imagen.md`

De las 61, **51 son fieles** a la v8 y a la fuente tal como están. Diez piden cambio:

- **Medias:** s02.p6 (M8), s07.p2 («la centésima parte de la deuda»: M6) y s09.p6 (M11).
- **Bajas:** s01.p4 (B8), s02.p2 (B13), s02.p4 (B9), s04.p3 (B10), s06.p4 y s07.p4 (B11), y s09.p5 (B12, en la columna del porqué).
- **Veredictos:** s04.p3 pasa de **no** a **a medias** (B1). s09.p2 sigue en «a medias», pero el rótulo actual bloquea (A1).

Lo que Imagen ya marcó y confirmo:

- `DUPLICAN` (M1, con dos fallas más que la gramática);
- `RAMÓN CASTILLA` (M2);
- la base de `CASI EL DOBLE` (A1, que además tiene la página equivocada);
- la pareja de comisionados.

**Osma, Barreda y Rivero según Q, p. 178.** Castilla nombró en diciembre de 1848 a «Joaquín José de Osma y Felipe Barreda»,
«asistidos por el diplomático Francisco de Rivero». En s09.p1 van dos comisionados, y el boceto acierta: Osma en silueta, sin
rasgos, y la silueta de Barreda.

Rivero vuelve en la p. 179, entre los que se beneficiaron. Por eso su ausencia sí pesa en s09.p3 (M1).

Los bocetos de las placas son fieles a la V0:

- `RETRATO PÓSTUMO` para Monteagudo: la cara es la del retrato póstumo y discutido (`fuentes.md`, l. 254);
- `RETRATO DE 1851` para Echenique;
- La Fuente de 1825 en s09.

Lo que hay que cambiar está en el texto de al lado, no en las caras (M7, M8, M11, B3).

## 5. Lo que Imagen marcó en `fuentes.md`

**La foto de Quirós (l. 149 contra l. 266).** Manda la l. 266. La l. 149 es de la pasada del guion v4 («Quirós sigue sin foto a
propósito, para no confundirlo con Quiroz»). La misma tarde se bajó el retrato de Commons:

- `File:Francisco Quiros.jpg`, anónimo del siglo XIX, del Museo del Congreso y de la Inquisición, en dominio público (l. 266);
- con él se hizo `medallon-quiros.png` (l. 292);
- ese medallón es el que se monta hoy (`animatic_escenas.py`, l. 813 y 855).

La l. 149 quedó vencida y nadie la cerró. **Propuesta para quien lleve `fuentes.md`**, que reemplaza la última oración de la l. 149:

> «Quirós lleva `medallon-quiros.png`, redibujado del retrato de Commons (ver «Retratos de Commons» y «Rostros del expediente»).
> Para no confundirlo con Quiroz, su rótulo dice siempre FRANCISCO QUIRÓS.»

El riesgo de la confusión es de Enseñar, no de la verdad. Lo hay: en s07.p4 están a la vez el medallón de Quiroz y el de Quirós, y
la voz nunca dice «Quirós». Su identidad sale del artículo de Wikipedia y del título del archivo, como la de Osma (l. 270-272). A
diferencia de Osma, no hay un `[VERIFICAR]` sobre la edad, porque Commons no fecha el retrato. Aviso, no bloquea.

**La bandera chilena de 1817.** Corresponde la **nave sin enseña**, como en los bocetos s01.p2 y s02.p7. `fuentes.md`, l. 443
documenta el diseño (decreto del 18 de octubre de 1817, por Wikipedia) y deja **abierto** si la escuadra lo llevaba. La l. 476
repite el `[VERIFICAR]`. La condición de la V0 pedía las dos cosas, así que la capa sale.

Quitar la bandera no afirma nada nuevo; dejarla afirmaría un hecho sin fuente. Si alguien abre una fuente sobre la enseña de la
Expedición Libertadora (el artículo menciona una «bandera de la Expedición Libertadora del Perú (1820)»), la capa vuelve con su
página.

## 6. Cotejado sin hallazgo (fichas a máquina y riel)

Coinciden con la página:

- `£1 200 000` (Q, p. 137);
- `SEGUNDO PRÉSTAMO · ENERO DE 1825 · £616 000` (Q, p. 139);
- `1822 + 1825: LLEGA LA MITAD` (Q, p. 139);
- `MÁS DE 14 MILLONES` y `+ UNOS 7 MILLONES` (Q, pp. 135-136);
- `EXPROPIAN… 1821-1822` (Q, p. 130);
- `EL CONGRESO · 1826 · EXTREMA PENURIA` (Q, p. 133);
- `CARTA DEL 3 DE MAYO DE 1824` (Q, n. 18: Callao, 3 de mayo de 1824);
- la cita `«…LOS FONDOS DEL PERÚ QUE ALGÚN DÍA HAN DESCENDIDO A 30»`, que es literal (Q, p. 140, n. 30);
- `27 MILLONES DE DÓLARES · 1819-1825 · RICKETTS` (Q, p. 142, n. 33);
- `FORTUNA: AL MENOS 200 000 PESOS · SEGÚN BARRÈRE` (Q, pp. 142-143, n. 36);
- `PENA DE MUERTE AL ADUANERO` con `RARA VEZ` (Q, p. 144);
- `NOVIEMBRE DE 1840 · 9 AÑOS` y `90 000 PESOS · 18 000 LIBRAS · EN CUOTAS, EN EFECTIVO Y EN BILLETES` (Q, p. 165);
- `GANANCIA NETA ≥ 50 % · PICKETT, 1841` (Q, p. 165, n. 99);
- `GIBBS · 1842-1861` (Q, p. 167);
- `CASTILLA, PRESIDENTE: ENCARGA EL ARREGLO · 1848` y `GIBBS… 0,5 %`, `SOLO HABRÍA PAGADO…`, `MURRIETA · DE DUDOSO PRESTIGIO` (Q, p. 178);
- `41 %` (1810-1820) y `139 %` (1821-1829) (Q, p. 551, cuadro A.7);
- `DESTITUIDO · 1831` (Q, p. 153, abril de 1831);
- `1843 · GOBIERNO DE VIDAL · SOSPECHA: HUYÓ CON 23 000 DÓLARES` (Q, p. 158);
- `UNA ACCIÓN CORRECTA QUE OTROS LÍDERES IGNORARON` (Q, p. 146, n. 48);
- `8 DE SEPTIEMBRE DE 1820` (Markham, p. 245, citado en `linea.json`);
- la plata de Cochrane en 1821 (Markham, pp. 250-251, citado en `linea.json`).

**El riel.** Los años que el libro no da ya están marcados `[VERIFICAR]` en `linea.json`:

- `h-echenique` y `h-premiados`, 1821;
- `h-la-mar-1827`;
- `h-la-fuente-prefecto` y `h-aduaneros`, 1828;
- `h-reclamos-7`;
- `h-plata-iglesias`;
- `h-vidal`;
- `h-intereses`.

Bloquean V5, no V1. La única que sale a la pantalla como texto es «OFICIAL EN 1821» del boceto de Echenique (M8).

## 7. Qué bloquea en V1

- **A1** (s09.p2, `CASI EL DOBLE DE LO PRESTADO · V, P. 26`): un rótulo que atribuye el dato a una página que no lo dice, con una
  base que puede enseñar el doble de lo que no es. Regla: `FLUJO_LARGOS.md` §6, Escribano (atribución sin fuente) e Imagen en V1
  (afirma algo distinto que la fuente).
- **A2** (s02.p2, ficha `IGLESIAS`): una cita entre comillas que no es literal y se atribuye al folleto. Regla: `FLUJO_LARGOS.md`
  §6, Escribano («una cita que no es literal»); `historia/CLAUDE.md` §1.1·2.

Las dos están en el **montaje** (`animatic_escenas.py`), no en los bocetos. Se levantan cuando el Constructor cambie esas dos
líneas con el texto de la tabla 1. **Ningún boceto de Imagen bloquea:** no hay caras inventadas ni anacronismos. Los cinco
bloqueos de retratos y banderas que Imagen anotó quedan resueltos en sus bocetos, como dice su nota.

Las doce medias son avisos para Dirección. Las de más peso para el espectador son:

- **M1** (`DUPLICAN`);
- **M2** (la firma de Castilla, que decide Gerson);
- **M8** (Echenique y la hacienda).

## 8. Verificado y no verificado

- **Abierto en el repo, en esta pasada:** Q, pp. 129, 130, 131 (y n. 5), 132 (y n. 7), 133, 135 (y n. 18), 136, 137, 138 (y n. 25 y
  27), 139, 140 (y n. 30), 142 (y n. 33), 143 (y n. 36), 144, 146 (y n. 48), 153, 154 (n. 69), 158, 161, 165, 167, 170 (y n. 111),
  176 (n. 126), 178, 179 (y n. 138) y 551; `fuentes.md`, l. 86-99, 140-149, 238-300 y 436-480; `linea.json` (los 136 hitos).
- **No abierto:** V (el PDF no está; uso las citas de `fuentes.md`); Markham (solo lo citado en `linea.json` y `fuentes.md`); el
  *Lincoln's Sun* (solo por la n. 25 de Q).
- **De memoria, por confirmar:**
  - que el Solicitor General es uno de los consejeros legales de la Corona (`linea.json` lo trae por buscador);
  - que una ley promulgada en 1850 llevaba la firma del presidente (M2).
- **No visto:** el movimiento y la voz. Todo es sobre cuadros fijos y texto.

**No doy fe de la tira: quedan 2 altas y 12 medias.** Las dos altas se cierran con dos líneas de texto.
