# Auditoría de nivel (A1, A2, A4) · Ep. 2 «Saqueo patriota» · guion y pantalla

Fecha: 5 de diciembre de 2026. Agente de GUION. Skill: `escribidor-escribano`.
Se audita `guion-v7.md` y los textos de pantalla de `animatic_escenas.py` contra las partes A1, A2 y A4 de `NIVEL_EP1.md` y contra `lecciones.md` («Guion» y «Pantalla y carteles»). No se tocó ningún otro archivo; no se aplicó ningún cambio.

**Nota de árbol.** Mientras se auditaba, alguien más editaba el árbol (cambios sin confirmar en `animatic_escenas.py`, `escenas.json`, `guion-v7.md` y `linea.json`). Los números de línea de `animatic_escenas.py` son los del árbol al momento de la lectura y pueden moverse unas líneas. El `git diff` al cierre muestra que el guion solo cambió «1850» por «1849» en el comentario AIRE del cierre; la voz de s09 sigue diciendo «En marzo de mil ochocientos cincuenta, Castilla firmó una ley que abrió el camino para pagarlos.» (guion-v7.md, ESC 9, penúltimo párrafo; en un momento del diff apareció «una ley abrió el camino para pagarlos» sin Castilla: conviene que el orquestador confirme cuál queda).

**Convención de páginas.** «Q, p. N» es la página impresa del libro de Quiroz (encabezado «Página N» de `bibliografia/quiroz-2013-texto/Parte_02_PDF_104-206.md`).

## Veredicto

El episodio **no pasa** el nivel del Ep. 1 en A1 ni en A4 todavía. Pasa A2 con reparos (ningún hallazgo de gravedad alta que el alumno aprenda falso, pero sí varios medios).

| Nivel | Cantidad |
|---|---|
| Alta | 5 |
| Media | 16 |
| Baja | 9 |
| Total | 30 |

(Alta: A1-1 sin eco; A4-1 actas sin los campos de dinero y castigo; A4-2 sin pantalla negra de las tres preguntas; A2-1 «Castilla firmó/promulgó» la ley de 1850 sin respaldo directo; tarjeta de Echenique sin voz. Detalle en la sección 7.)

---|---|
| Alta | 4 |
| Media | 9 |
| Baja | 4 |
| Total | 17 |

(Alta: A1-1 sin eco, A4-1 actas sin los tres campos, A4-2 sin pantalla negra de las tres preguntas, A2-1 «Castilla firmó/promulgó» sin respaldo directo de página para la ley de 1850.)

---

## 1. A1 · La pregunta central

La pregunta es «¿Cuán endeudado nace un país que acaba de independizarse?» y **no se cambia** (decisión de Gerson).

**Abre antes de 15 s: sí, por poco.** Está en ESC 0 (guion-v7.md, línea 141), después de dos oraciones de gancho (Londres, octubre de 1822; «recibe setenta y cinco» por cada cien) y una pausa de 1,2 s. `gancho_v7_redaccion_2026-12-04.md` la sitúa en 12,5–15,6 s de voz. Empieza dentro de los 15 s, pero termina pasados los 15 s: **margen de unos 2,5 s; cualquier pausa añadida antes la saca de la regla**. [Baja]

**Eco exacto en el clímax: no.** En todo el guion la frase aparece una sola vez (ESC 0). Las otras «preguntas» de la voz son de otro tipo («¿Con qué iba a pagar, y quién iba a cobrar…?», ESC 5; «¿alguien pagó por todo lo anterior?», ESC 9). La respuesta numérica sí está repartida (75 de 100; la mitad; el doble; 4 y 14 de cada 10), pero nunca se la devuelve al espectador con las mismas palabras de la pregunta. [Alta, A1-1]

**Propuesta de eco** (frase exacta, con el patrón «Entonces, ¿…?» de A1):

> Entonces, ¿cuán endeudado nació el Perú? Con una deuda de afuera que casi se duplicó, y otra de adentro que valía casi nada.

Dónde: ESC 9, **antes** del párrafo «Falta la cuenta que sacó Alfonso Quiroz…», es decir, entre «…casi el doble de lo prestado» / el bloque de los comisionados y la cuenta. Más limpio todavía (clímax de verdad) es después del bloque de La Mar y antes de «Londres quedó arreglado. [PAUSA 0,5s] Pero adentro seguía la otra pila…», porque ahí ya se dijeron las dos orillas. Vecina a citar: «Hubo una excepción… una acción correcta que otros líderes ignoraron. [PAUSA 4s]». Cuidado con el eco literal: la pregunta de ESC 0 dice «un país que acaba de independizarse»; el eco puede decir «¿Cuán endeudado nace un país que acaba de independizarse?» íntegra, si Gerson prefiere el eco exacto palabra por palabra. Ambas opciones quedan a su decisión; la segunda es la más fiel a A1.

Datos de la respuesta, todos con página: 75 de 100 libras (Q, p. 138); la mitad llegó (V, tabla 1, p. 13, y guion ESC 0); deuda reconocida de 3 613 800 libras, casi el doble de 1 816 000 (V, tabla 1, p. 13); costo de la corrupción 41 % y 139 % del gasto (Q, p. 551, cuadro A.7).

## 2. A1 · Lo que la imagen muestra y la voz no explica

Regla A1: todo lo que muestra la imagen, la voz lo explica. Cada caso, con línea de `animatic_escenas.py`, y qué hacer.

| # | Pieza (línea) | Qué dice la pantalla | Qué dice la voz | Propuesta | Nivel |
|---|---|---|---|---|---|
| 1 | Tarjeta de Echenique (capa de cierre, ~L1015) | `LA COBRÓ ECHENIQUE · 13 800 EN VALES · Q, P. 176` | Echenique solo se nombra en ESC 2 (oficial premiado). En s09 la voz nunca lo dice | Frase de voz de apoyo (ver §5, frase B). Gerson decidió que la tarjeta se queda | Alta |
| 2 | `SOSPECHA` (tira bajo La Fuente 1843, ~L955) | «SOSPECHA: HUYÓ CON 23 000 DÓLARES · Q, P. 158» | La voz dice solo «llegó a ministro de Hacienda». No cuenta la sospecha | Añadir a la voz: «En mil ochocientos cuarenta y tres, siendo ministro, se sospechaba que había huido con veintitrés mil dólares.» (Q, p. 158: «se sospechaba que La Fuente había huido con 23.000 dólares»); o quitar la tira | Media |
| 3 | `ACTA_KINDER` (L922) «NO ENTREGÓ EL DINERO CONVENIDO» | Acusación concreta | La voz dice solo «un solo remedio, un juicio en Inglaterra… un mal mayor». No dice que no entregó el dinero | Q, p. 140 dice que el incumplimiento se debió, según los diplomáticos, a «transacciones especulativas de los agentes Kinder y Robertson». El texto de pantalla «no entregó el dinero convenido» no está literal en esa página: cambiarlo por «TRANSACCIONES ESPECULATIVAS · Q, P. 140» o añadir voz con la cita | Media |
| 4 | `QUIROS_LON` (L725-726) «SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822-1825» | Sociedad en Londres | La voz la dice (ancla «socio de Kinder y de Robertson») | La voz sí la explica; el **error es la fuente**: la pantalla cita «Q, P. 165» y la sociedad está en Q, p. 154, n. 69. Corregir el sub | Media |
| 5 | `CORRECTA` (L968) sub «SEGÚN QUIROZ · PP. 131-132» | Cita de La Mar | La voz la dice | **Fuente equivocada**: la devolución de Ocucaje está en Q, p. 146, n. 48. Corregir a «Q, P. 146, N. 48» | Media |
| 6 | `OFICIALES` (L317) | «OFICIALES PREMIADOS · RECIBEN LAS HACIENDAS COMO RECOMPENSA · Q, PP. 131-132» | La voz lo dice («se entregó a oficiales») | Sin hallazgo de voz. Verificar que p. 132 contiene la parte de los oficiales (el árbol dice p. 131-132) | Baja |
| 7 | `LEY50` (L992) «ABRE EL CAMINO PARA PAGAR LA DEUDA DE ADENTRO» y `CONTINÚA EN EL EP. 3` | Texto de la ley y puente | La voz dice «abrió el camino para pagarlos» | Pantalla y voz coinciden en el sentido. Pero **la ley 1850 no está dentro del riel 1820-1849** (ver §5): la pieza debe marcarse como «fuera» y la voz anticiparlo con «Un año después» | Media |
| 8 | Cartel `PRÓXIMO · 1850` (L1033) | «PRÓXIMO · 1850» | La voz dice «Próximo episodio: La deuda defraudada.» | Si el episodio cierra en 1849, el cartel anuncia el año del Ep. 3 (1850) y es coherente, pero conviene que el cartel diga «EP. 3 · 1850» para que no parezca que el riel llega a 1850 | Baja |
| 9 | Selo de Monteagudo `EXPULSADO · 1822` (L288) | Sello | La voz lo dice («lo expulsaron de Lima»; ancla de la mod) | Q, p. 131 dice «salida obligada del Perú». El año 1822 no está en la p. 131; verificar contra Q u otra página antes de dejarlo en el sello | Baja |
| 10 | `BOLIVAR` acta (L380) campo `QUÉ HIZO`: «CONFISCÓ EN EL CALLAO» y `LO QUE SIGUIÓ`: «PREMIO: +1 MILLÓN» | Datos del acta | La voz dice «el Congreso lo recompensó» y habla del Callao en ESC 3 | Q, p. 133: Bolívar y Sánchez Carrión «decretaron… la confiscación de las rentas» de quienes se refugiaron en el Real Felipe; «un Congreso servil recompensó a Bolívar en 1826 con más de un millón de pesos». El campo dice «MILLÓN» sin unidad: escribir «MÁS DE UN MILLÓN DE PESOS» | Baja |

## 3. A4 · Tabla de actas

Regla A4: cada personaje con acta responde tres preguntas: «¿Qué hizo?», «¿Cuánto dinero se llevó?», «¿Qué le pasó?»; con página de Quiroz; si el libro calla, se escribe `NO CONSTA EN EL LIBRO` o «el libro no lo cuenta». El acta no puede tener campos vacíos.

| Personaje | ¿Qué hizo? | ¿Cuánto dinero se llevó? | ¿Qué le pasó? |
|---|---|---|---|
| **Bernardo Monteagudo** (acta L288) | Ordenó sustraer los tesoros de las iglesias de Lima «no para salvar a la patria sino para pagar a espías y obras públicas inútiles»; inauguró la política de secuestros (Q, p. 131) | **NO CONSTA EN EL LIBRO** (Q, p. 131 dice que puso su mira en las fortunas privadas, sin cifra personal; las propiedades secuestradas se valoraron en unos dos millones de pesos, pero eso es del Estado, no de él) | «Salida obligada del Perú» (Q, p. 131) |
| **Simón Bolívar** (acta L380) | Con su ministro Sánchez Carrión decretó 1824-1825 la confiscación de rentas y la expropiación de quienes se refugiaron en el Real Felipe del Callao; ordenó a sus oficiales despojar propiedades, incluidos ornamentos de plata de las iglesias (Q, p. 133; p. 134) | Un Congreso servil lo recompensó en 1826 con «más de un millón de pesos» (Q, p. 133) | Nada negativo consta: fue recompensado; **el libro no cuenta ninguna sanción** (Q, p. 133) |
| **Thomas Kinder** (`ACTA_KINDER`, L922) | Contratista de la emisión del préstamo de 1822, y del segundo, de 616 000 libras, de enero de 1825; los diplomáticos atribuyen el incumplimiento de 1826 a las transacciones especulativas de Kinder y Robertson (Q, p. 137; p. 139; p. 140) | **NO CONSTA EN EL LIBRO** (cifra personal) | Los agentes peruanos vieron un solo remedio, un juicio en Inglaterra, y lo llamaron «un mal mayor»; el sello es `SIN PENA REGISTRADA` (Q, p. 140, n. 30). Pantalla y voz ya coinciden |
| **Francisco Quirós** (acta L763) | Capitalista; socio de Kinder y Robertson en Londres 1822-1825 (Q, p. 154, n. 69); en noviembre de 1840 recibió con sus socios el primer contrato del guano (Q, p. 165) | El consorcio pagó 90 000 pesos (18 000 libras) por nueve años de extracción y venta (Q, p. 165). Eso es lo que **pagó**; lo que **ganó**, el libro lo llama «extremadamente rentable» sin cifra: **NO CONSTA EN EL LIBRO** | El contrato fue rescindido en 1841 (Q, p. 165); después fue nombrado a cargos importantes por Orbegoso, Salaverry y Castilla (Q, p. 154, n. 70). Sello actual `SIN PENA REGISTRADA` |
| **Antonio Gutiérrez de la Fuente** (`foto` L935 y L940-941) | Con Gamarra «ordeñó» fondos del sur (Q, p. 147); dejó la vicepresidencia en abril de 1831 «acusándolo de conspiración y peculado» (Q, p. 153); ministro de Hacienda en 1843 (Q, p. 158) | Se le otorgaron 82 500 pesos en vales en la consolidación (Q, p. 174, n. 121); además, **se sospechaba** que huyó con 23 000 dólares en 1843 (Q, p. 158). El primer dato es de los 1850; en el Ep. 2 cabe solo la sospecha de 1843 | Destituido en 1831 (Q, p. 153); «años después volvió al gobierno» y fue ministro de Hacienda (Q, p. 158) |
| **Joaquín José de Osma y Felipe Barreda** (comisionados; `OSMA` L852, `BARREDA` L853, acta de los comisionados) | Nombrados por Castilla en diciembre de 1848 para reestructurar la vieja deuda; Gibbs primero, Murrieta después (Q, p. 178) | Recibieron una comisión en bonos nuevos «cuyo beneficio inicial más que duplicaron en el corto plazo»; el contrato con Murrieta incluía un «premio» no revelado (Q, p. 179). **Cifra: NO CONSTA EN EL LIBRO** | Críticas y sospecha creciente de beneficio personal (Q, p. 179); sello `SIN PENA REGISTRADA`. Rivero también se nombra en la p. 179 |
| **José de La Mar** (L963) | Recibió Ocucaje por servicios militares y «pronto la devolvió a su legítimo propietario» (Q, p. 146, n. 48); «uno de los pocos oficiales de alto rango honestos» (Q, p. 146) | 0: devolvió lo recibido (Q, p. 146, n. 48) | El libro no cuenta su suerte en este punto |
| **José Rufino Echenique** (oficial premiado, ESC 2; tarjeta de cierre) | Oficial premiado con haciendas (guion ESC 2, Q, p. 132); más tarde, según Q, p. 176, se benefició directa e indirectamente de la consolidación | Se le concedieron oficialmente **13 800 pesos en vales** (Q, p. 176, n. 126); se sospechaba que recibió indirectamente hasta dos millones de pesos (misma nota) | El libro no cuenta ninguna sanción aquí |

**Cómo están las actas en el código hoy.** `S.acta(en, bando, sub, foto, campos, sello)`, con `campos` como lista de pares. Los campos que hoy existen:

- Monteagudo (L288): `NOMBRE`, `CARGO`, `QUÉ HIZO`; sello `EXPULSADO · 1822`.
- Bolívar (L380): `NOMBRE`, `CARGO`, `QUÉ HIZO`, `LO QUE SIGUIÓ`; sello `RECOMPENSADO · 1826`.
- Quirós (L763): `NOMBRE`, `CARGO`, `QUÉ OBTUVO`; sello `SIN PENA REGISTRADA`.
- Kinder (L922): no usa `S.acta` sino una ficha `ACTA_KINDER` con dos líneas de texto: `NO ENTREGÓ EL DINERO CONVENIDO` y `REMEDIO: UN JUICIO, «UN MAL MAYOR»`.
- La Fuente, comisionados y La Mar: sellos y fichas, no actas con campos.

**Qué falta.** Ninguna de las actas tiene los campos `CUÁNTO DINERO SE LLEVÓ` ni `QUÉ LE PASÓ` (el Ep. 1 los tiene: NOMBRE / CARGO Y AÑOS / QUÉ HIZO / CUÁNTO DINERO SE LLEVÓ / QUÉ LE PASÓ / FUENTE). Hallazgos: [Alta, A4-1] actas del Ep. 2 sin los tres campos; [Media, A4-3] Kinder no es un acta con campos y su texto «no entregó el dinero convenido» no está en Q, p. 140; [Media, A4-4] Quirós usa `QUÉ OBTUVO` en lugar de `CUÁNTO DINERO SE LLEVÓ` y no distingue lo pagado de lo ganado.

**Qué cambiar.** Llevar el modelo del Ep. 1 a `S.acta`: seis campos (`NOMBRE`, `CARGO Y AÑOS`, `QUÉ HIZO`, `CUÁNTO DINERO SE LLEVÓ`, `QUÉ LE PASÓ`, `FUENTE`), con la cifra del libro o `NO CONSTA EN EL LIBRO`; y para La Mar la cifra es `0 · LA DEVOLVIÓ`. Propongo, por acta:

- Monteagudo: `CUÁNTO DINERO SE LLEVÓ: NO CONSTA EN EL LIBRO` / `QUÉ LE PASÓ: SALIDA OBLIGADA DEL PERÚ` / `FUENTE: Q, P. 131`.
- Bolívar: `CUÁNTO DINERO SE LLEVÓ: MÁS DE UN MILLÓN DE PESOS (PREMIO DEL CONGRESO, 1826)` / `QUÉ LE PASÓ: EL LIBRO NO CUENTA NINGÚN CASTIGO` / `FUENTE: Q, P. 133`.
- Quirós: `CUÁNTO DINERO SE LLEVÓ: NO CONSTA EN EL LIBRO (PAGÓ 90 000 PESOS POR 9 AÑOS)` / `QUÉ LE PASÓ: EL CONTRATO SE RESCINDIÓ EN 1841` / `FUENTE: Q, P. 165`.
- Kinder: acta con campos; `CUÁNTO DINERO SE LLEVÓ: NO CONSTA EN EL LIBRO` / `QUÉ LE PASÓ: SIN PENA REGISTRADA` / `FUENTE: Q, P. 140, N. 30`.
- Comisionados: `CUÁNTO DINERO SE LLEVÓ: MÁS QUE DUPLICARON SU COMISIÓN EN BONOS (SIN CIFRA)` / `QUÉ LE PASÓ: SOSPECHA; SIN PENA REGISTRADA` / `FUENTE: Q, P. 179`.

**¿Las tres preguntas ya se dicen en negro?** **No.** El Ep. 2 no tiene lista de preguntas (`PREGUNTAS_EXPEDIENTE` es del Ep. 1) ni pantalla negra con ellas a 120 px. Se detectaron las preguntas «¿Con qué iba a pagar…?» (ESC 5) y «¿alguien pagó por todo lo anterior?» (ESC 9, L921 en pantalla), pero ninguna es «¿Qué hizo? / ¿Cuánto dinero se llevó? / ¿Qué le pasó?». [Alta, A4-2]

**Dónde y con qué frase de voz.** Una sola vez, en ESC 2, justo antes de la primera acta (Monteagudo), sobre pantalla negra, con la regla de §20.14 de `DIRECCION_EXPEDIENTE.md` (frase importante en negro, 2-3 s):

> De cada acusado vamos a preguntar tres cosas: ¿qué hizo?, ¿cuánto dinero se llevó?, ¿qué le pasó?

(18 palabras.) Texto negro, 120 px: «¿QUÉ HIZO?», «¿CUÁNTO DINERO SE LLEVÓ?», «¿QUÉ LE PASÓ?». Cada acta posterior se abre con los campos en ese orden. Si el libro calla, la voz lo dice: «De eso, el libro no cuenta nada.»

## 4. A2 · Pasada del Escribano sobre la voz de guion-v7

Se buscan inferencias que el libro no afirma (causas, «por eso», desplazamientos). Cada hallazgo, con la cita de la página que lo contradice o no lo respalda. Escala de gravedad: alta (el alumno aprende algo falso), media (impreciso o inferido), baja (matiz).

1. **«Castilla firmó una ley» (ESC 9).** Q no usa «firmó». La p. 161 dice: «Del Río colaboró estrechamente con Castilla en la promulgación de la ley de consolidación de la deuda interna». La p. 170 dice: «la dación de la ley del 16 de marzo de 1850» y n. 111. **Dos problemas**: (a) «promulgación» no es «firma», (b) la p. 161 no fecha la ley, y la nota 91 dice que Del Río renunció en julio de 1849, antes de marzo de 1850: **la ley a la que se refiere la p. 161 puede no ser la de 1850**. Ninguna página afirma que Castilla promulgó **la del 16 de marzo de 1850**. Lo único firme: Castilla era presidente (primer gobierno, p. 160 y p. 169: «durante el primer gobierno de Castilla… consolidación de la deuda interna») y la ley fue del 16 de marzo de 1850 (p. 170). [Alta, A2-1] Ver §5 para la frase prudente.
2. **«Para que Londres volviera a prestar, había que arreglar la deuda vieja» (ESC 9, inicio).** Causa dicha por la voz; el pasaje de Q p. 178 narra el nombramiento de los agentes para «la restructuración de la vieja deuda», no que fuera la condición para volver a prestar. [Media, A2-2] Alternativa: «Castilla quiso arreglar la deuda vieja con los bonistas británicos.» (Q, p. 178)
3. **«Así, la deuda reconocida llegó a unos tres millones seiscientas mil libras: casi el doble de lo prestado.»** Cifras de V, tabla 1, p. 13 (3 613 800 / 1 816 000 = 1,99): bien. El «así» enlaza con el recálculo de los intereses al 65 % (Q, p. 179); el enlace es de V, no de Q. [Baja, A2-3]
4. **«Gibbs, según Quiroz, solo habría aceptado pagarla si quedaba justificada ante el gobierno peruano.»** Fiel a Q, p. 178 («Gibbs solo habría aceptado pagar si esta comisión estaba claramente justificada y sustentada ante el gobierno peruano»). Sin hallazgo. Pero «Primero fueron a la casa Gibbs, y le pidieron para ellos una comisión» aplana: Q dice «a cambio de otorgarle el manejo exclusivo de la conversión». Falta el «a cambio de» y el alumno puede entender un soborno puro. [Media, A2-4]
5. **«Terminaron eligiendo a otra casa, que Quiroz llama de dudoso prestigio.»** Q, p. 178: «de dudoso prestigio»: fiel. Sin hallazgo.
6. **«Ese contrato incluía un premio no revelado para ellos.»** Q, p. 179: «un “premio” no revelado para los comisionados peruanos»: fiel. Pero «para ellos» omite que el libro lo pone entre comillas. [Baja, A2-5]
7. **«según Quiroz más que duplicaron esa ganancia en poco tiempo.»** Q, p. 179: «una comisión en nuevos bonos cuyo beneficio inicial más que duplicaron en el corto plazo». Fiel, pero **«ganancia»** es palabra de la voz: Q habla de «beneficio inicial» de la comisión; y Q dice «creciente sospecha», no hecho probado. Falta el verbo de cautela en esta oración. [Media, A2-6]
8. **«lo que costó la corrupción, comparado con lo que gastaba el Estado… cuatro de cada diez… casi catorce.»** Q, p. 551, cuadro A.7. Bien, y la explicación «cuenta también costos indirectos» es de Q, pp. 545-546. Sin hallazgo.
9. **«Contra Kinder, los diplomáticos peruanos vieron un solo remedio, un juicio en Inglaterra, y lo llamaron un mal mayor.»** Q, p. 140, n. 30 (cita sobre el nuevo empréstito). No se pudo confirmar en esta pasada que «un mal mayor» y «un solo remedio» sean frases de n. 30; la cita de n. 30 visible habla del «estado calamitoso de esta plaza». Verificar. [Media, A2-7]
10. **«A La Fuente lo sacaron de la vicepresidencia… acusado de conspiración y de peculado.»** Q, p. 153: «obligó al vicepresidente La Fuente a que dejara su cargo en abril de 1831, acusándolo de conspiración y peculado». «Lo sacaron» es más fuerte que «dejara su cargo»: Q dice que lo obligaron; está bien. Sin hallazgo.
11. **«Años después volvió al gobierno, y llegó a ministro de Hacienda.»** Q, p. 158: sí fue ministro de Hacienda en el gobierno de Vidal (1843). Pero «Años después volvió al gobierno» es del guion; Q, p. 153 y p. 157 muestran que La Fuente estaba en el poder con Gamarra en 1839-1841. Un desplazamiento menor. [Baja, A2-8]
12. **«Hubo una excepción. José de La Mar devolvió a su legítimo dueño la hacienda con que lo premiaron: según Quiroz, una acción correcta que otros líderes ignoraron.»** Fiel a Q, p. 146, n. 48 («una acción correcta ignorada por otros líderes»). «Hubo una excepción» es del guion; Q, p. 146 sí dice «uno de los pocos oficiales de alto rango honestos»: **«pocos»**, no una sola excepción. Decir «una excepción» podría enseñar que fue el único. [Media, A2-9]
13. **«Según Quiroz, en general esa deuda no se había reconocido, o se había garantizado con billetes muy depreciados.»** Q, p. 169-170: «los créditos no reconocidos que databan de la guerra de independencia fueron gradualmente garantizados con las cédulas y vales de consolidación» (p. 170); «Reclamos que, antes de 1850 prácticamente carecían de valor». «Billetes muy depreciados» no está en p. 170; verificar p. 169. [Media, A2-10]
14. **«Eran reclamos que casi no valían nada.»** Q, p. 170: «prácticamente carecían de valor». Fiel. Sin hallazgo.
15. **ESC 2 / ESC 9: Cochrane «se lleva la plata»** (línea 45 del resumen de escenas). Esa es una frase de resumen; si pasa a la voz necesita página: no verificada en esta pasada. [Media, A2-11]
16. **Las dos orillas (ESC 0): «Adentro… el nuevo gobierno se quedaba con las haciendas de quienes seguían fieles a España.»** Q, p. 131: «propiedades confiscadas a españoles y criollos realistas». Fiel. Sin hallazgo.
17. **ESC 0: «Y afuera, sumando ese préstamo y el siguiente, al Perú le llegó solo la mitad.»** Cifra de V, tabla 1; Q, p. 138-139. Verificar contra V que «la mitad» valga para la suma de los dos préstamos (1 200 000 y 616 000 libras). [Baja, A2-12]

Conteo A2: 1 alta (A2-1), 7 medias (A2-2, 4, 6, 7, 9, 10, 11), 4 bajas (A2-3, 5, 8, 12).

## 5. Contexto del 5 de diciembre: s09 y el cierre en 1849

**Decisión de Gerson.** La voz del cierre (s09) dice que la ley del 16 de marzo de 1850 la firmó Ramón Castilla (Q, p. 161; p. 170, n. 111); la tarjeta `LA COBRÓ ECHENIQUE · 13 800 EN VALES · Q, P. 176` se queda. El episodio cierra en **1849**, no en 1850.

**Lo que dice el libro.**

- p. 161: «Del Río colaboró estrechamente con Castilla en la promulgación de la ley de consolidación de la deuda interna». Del Río, que renunció en julio de 1849 (n. 91), no puede ser el ministro de marzo de 1850: **la p. 161 no prueba que Castilla promulgó la ley de 1850**.
- p. 170 (y n. 111): «la dación de la ley del 16 de marzo de 1850», que «oficialmente abrió la consolidación de la deuda interna».
- p. 169: «durante el primer gobierno de Castilla se dieron pasos importantes para la reforma de las bases del crédito externo e interno».
- Q nunca usa «firmó». El verbo del libro es «promulgación».

**Propuesta de frase para s09 (≤ 25 palabras, para el oído, verificada):**

> Un año después, en marzo de mil ochocientos cincuenta, siendo Castilla presidente, una ley abrió la consolidación de esa deuda de adentro.

(23 palabras.) Respaldo: p. 170 («ley del 16 de marzo de 1850… oficialmente abrió la consolidación de la deuda interna»); p. 169 (el primer gobierno de Castilla se ocupó de la consolidación); p. 160 (Castilla presidente desde 1844-1845). No afirma que «firmó»: dice que mandaba Castilla y que hubo una ley. Si Gerson mantiene la decisión **«Castilla promulgó la ley»**, la versión que Q respalda con su verbo es:

> Un año después, en marzo de mil ochocientos cincuenta, Castilla promulgó la ley que abrió el camino para reconocerlos.

(19 palabras.) Con la advertencia de A2-1: la p. 161 no fecha esa ley y la nota 91 sugiere que puede ser otra. Recomendación: usar la primera frase, o la segunda marcándola `[VERIFICAR]` contra Basadre (vol. 3) antes de grabar.

**Dónde va en ESC 9.** Reemplaza la oración «En marzo de mil ochocientos cincuenta, Castilla firmó una ley que abrió el camino para pagarlos.» del penúltimo párrafo, justo después de «Eran reclamos que casi no valían nada. [PAUSA 0,6s]» y antes de «[PAUSA 5s]» del respiro con el riel completo.

**Por qué «Un año después».** Marca que 1850 queda **fuera** del camino 1820-1849 que ESC 1 promete («Vamos a seguirlas año por año, hasta mil ochocientos cuarenta y nueve»). Coherente con `linea.json` (`h-ley-1850` en «fuera», nota «Gerson, 5-dic: el riel cierra en 1849»).

**Frase B (apoyo de la tarjeta de Echenique, §2 caso 1).** Para que la tarjeta no quede sin voz:

> Entre quienes se beneficiaron de la consolidación figura Echenique: se le concedieron oficialmente trece mil ochocientos pesos en vales.

(20 palabras; Q, p. 176, n. 126: «sí se le concedieron oficialmente 13.800 pesos en vales», «Echenique y varios de sus parientes también se beneficiaron, directa e indirectamente, con las medidas de la consolidación».) Va **después** de la frase de la ley y **antes** del respiro de 5 s. Dos reparos que son hallazgos de pantalla: la tarjeta dice «13 800 EN VALES» sin unidad (son pesos) [Media, P-1], y dice «LA COBRÓ» cuando el libro dice «se le concedieron»; además la nota 126 recoge que Echenique juró no haberse beneficiado personalmente [Media, P-2]. Propuesta de texto de tarjeta: `ECHENIQUE · 13 800 PESOS EN VALES, CONCEDIDOS OFICIALMENTE · Q, P. 176, N. 126`.

**Qué se rompe si cambia la frase** (anclajes de `animatic_escenas.py`, para el agente del animatic, no se tocan aquí): `S.A("una ley abrió el camino")` (ancla de `LEY50`, L992, hoy `ancla="una ley abrió el camino"` o `"Castilla firmó una ley"` según el momento del árbol), `S.F("para pagarlos")` (si la cierra), y `linea.json` (`ley-16-marzo-1850`, `tarjeta-proximo-1850`). Hace falta una toma nueva de s09 (`tomas_v5.md`).

**Cierre en 1849.** El árbol ya lo recoge: `S.tomas_extra` («el final del camino, 1849») y el comentario «de 1849 a 1820». Falta en el guion: la tabla Línea de ESC 9 todavía lista `ley-16-marzo-1850` y `tarjeta-proximo-1850` con «En el riel 1850-03-16» (fila final): debe pasar a «fuera»; y el texto de «Imagen y aire» (puente) dice «la cámara se abre al riel completo, de 1777 a 1850» y «en 1850, una hoja con lacre»: debe decir 1849 y dejar la hoja de la ley fuera del riel. El resumen de ESC 9 (línea 59) dice «El canje de 1849»; correcto.

## 6. Pantalla y carteles: hallazgos extra

- `QUIROS_LON` (L726) cita «Q, P. 165»; la sociedad con Kinder y Robertson está en Q, p. 154, n. 69. [Media]
- `CORRECTA` (L968) cita «PP. 131-132»; La Mar y Ocucaje están en Q, p. 146, n. 48. [Media]
- `ERARIO40` (L731) cita «Q, P. 165»: correcto para el contrato de 1840 (90 000 pesos = 18 000 libras). Sin hallazgo.
- `LEY50` y la tarjeta de la ley cuelgan de «1850»: ver §5.
- Los rótulos de pantalla nuevos (preguntas de A4, §3) deben ir con 120 px en negro, no a 22-27 px como las fichas actuales.

## 7. Conteo final

| Nivel | Hallazgos | Total |
|---|---|---|
| Alta | A1-1 (sin eco); A4-1 (actas sin dos de los tres campos); A4-2 (sin pantalla negra de las tres preguntas); A2-1 (Castilla y la ley de 1850); tarjeta de Echenique sin voz (§2 caso 1) | 5 |
| Media | A2-2, A2-4, A2-6, A2-7, A2-9, A2-10, A2-11 (7); §2 casos 2, 3, 4, 5, 7 (5); A4-3 (Kinder sin campos), A4-4 (Quirós: «qué obtuvo»); P-1 (unidad de la tarjeta), P-2 («LA COBRÓ») | 16 |
| Baja | margen de 2,5 s de la pregunta; A2-3, A2-5, A2-8, A2-12; §2 casos 6, 8, 9, 10 | 9 |

Total: 30. Lo que no pudo verificarse con página en esta pasada se marcó «verificar» y no se da por confirmado.
