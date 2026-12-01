# El reparto del expediente

Paso 2 del orden de trabajo de [`../DIRECCION_EXPEDIENTE.md`](../DIRECCION_EXPEDIENTE.md) (§10), hecho el 1 de diciembre
de 2026. Es la base de las tres piezas que siguen: el **corcho** (§1), la **galería de flechas** (§2) y el **acta por
personaje** (§3).

## Qué es

[`reparto.json`](reparto.json) es la lista de todos los que aparecen en el expediente de los episodios con corcho
(Ep. 1 a 4; el Prólogo no lleva corcho) y de todo lo que los une:

- **`personas`**: cada investigado, cómplice, denunciante, perjudicado o autoridad, con sus cargos y años, los episodios
  donde aparece, qué hizo (una línea), cuánto (monto con moneda y año, y la equivalencia cuando el guion la da), a quién
  perjudicó, quién lo denunció, qué le pasó, sus fuentes con página, su imagen y sus `[VERIFICAR]`. Los grupos (los
  corregidores, los mitayos, los acreedores, la Junta de Examen Fiscal, las casas extranjeras) van con `colectivo: true`.
- **`relaciones`**: de quién a quién, el tipo de flecha, el rótulo que va sobre la flecha (22 caracteres o menos, en
  mayúsculas), el episodio, la escena del guion y la fuente.
- **`tipos_propuestos`** y **`papeles_propuestos`**: lo que no cupo en las listas aprobadas, con su motivo (ver abajo).
- **`convenciones`**: el sentido de cada flecha (por ejemplo, `deuda` va del acreedor al deudor) y qué quiere decir la base
  de cada sello.

Sale de los guiones vigentes (Ep. 1 `005…/guion.md`, Ep. 2 `002…/guion-v3.md`, Ep. 3 `003…/guion-v2.md`, Ep. 4
`004…/guion.md`), de sus `fuentes.md`, del expediente `003…/diseno/expediente.md` y del texto de Quiroz en
`../../bibliografia/quiroz-2013-texto/` para cotejar. **No se agregó ningún dato sin página.** Lo que no tiene página está
en `pendiente`; los tiempos de este trabajo no se midieron.

**Comprobar** (sin dependencias):

```
python3 -I historia/videos/expediente/comprobar.py
```

Revisa ids únicos, que las relaciones y las listas de denunciantes y perjudicados apunten a ids existentes, tipos,
papeles, sellos y episodios válidos, que todo tenga fuente o pendiente, y el largo y las mayúsculas de los rótulos. Avisa
(sin fallar) si una imagen nombrada no está en disco: las imágenes viven fuera de git, en R2. Al 1 de diciembre de 2026
pasa sin errores ni avisos.

## Cómo se usa

**En el corcho.** Cada `persona` es una pieza: su foto (o silueta) con una ficha de cartulina con nombre y cargo. Los
`colectivos` van como recorte o nota, no como foto. El corcho de un episodio son las personas que tienen ese episodio en
`episodios`; como el corcho acumula, el del Ep. 3 abre con las piezas del Ep. 2 que siguen (Echenique, La Fuente, Castilla,
Mendiburu, Murrieta, las casas del guano). No todas entran igual: el Ep. 2 tiene 52 piezas, demasiadas para un tablero
legible. Lo que la voz nombra va clavado con foto; lo que solo está en pantalla (Delgado, Sánchez Carrión, Barrère,
Proctor) va como recorte que levita (§11) o en la ficha de quien lo acompaña.

**Las flechas.** Cada relación es una flecha del tipo que dice `tipo`, siempre la misma forma para el mismo tipo en toda la
serie, con `texto` escrito encima. Entra cuando la voz llega a la escena que dice `escena`. Tres marcas para la animación:

- una relación con `nota` que dice «se dibuja punteado» es algo que **no pasó** (el soborno que Ulloa se negó a pagar, el que
  Vidal rechazó);
- una con `nota` que dice «se dibuja tachado» es algo que se deshizo o un castigo que falta (el «fuera de plazo» de
  Echenique, el pleito que Olmedo y Paredes no hicieron);
- `castigo` cubre el castigo **y su falta** (§2): «TABLA RASA, 1857», ««SIN CASTIGO», 1856», «HUYÓ ANTES DEL JUICIO».

**El acta.** Cada persona tiene los campos del acta de §3: foto (`imagen`), nombre, cargo y años (`cargos`), qué hizo,
cuánto, quién lo denunció, a quién perjudicó, qué le pasó (el sello) y fuente. Los borradores del Ep. 1 y del Ep. 2 están
al final de este archivo.

**El sello y su base.** `que_le_paso` es uno de `castigado`, `absuelto`, `ascendido`, `impune`, `murio_antes` o
`sin_dato`, y `que_le_paso_base` dice de dónde sale:

- `Q`: lo dice Quiroz (por ejemplo, Gibbs «sin castigo», p. 168; los especuladores, a los que la ley de 1857 «absolvía, en
  efecto», p. 185);
- `Q→X`: Quiroz lo atribuye a otro (Kinder impune según Olmedo y Paredes; Cotes según Witt);
- `INF`: lectura nuestra, porque el libro no registra pena. **Con base `INF` el sello no dice «IMPUNE»**: dice lo que dice
  el guion, «SIN PENA REGISTRADA EN EL LIBRO» o «NINGUNO REGISTRADO». Lo pide `005…/fuentes.md` (cotejo n.º 5: «nunca
  "salió impune"»). Si Gerson quiere el sello «IMPUNE» también ahí, se cambia en el acta, no en el dato.

## Campos nuevos (1 de diciembre de 2026, decisiones cerradas)

Con las pasadas de fe de los cuatro manuscritos y `../DIRECCION_EXPEDIENTE.md` §15, el reparto pasa a la versión 2 y apunta a
los guiones nuevos (Ep. 1 `guion-v3.md`, Ep. 2 `guion-v4.md`, Ep. 3 `guion-v3.md`, Ep. 4 `guion-v2.md`; las escenas de las
relaciones siguen esa numeración). `comprobar.py` valida los tres campos nuevos:

- **`estado`** de una relación: `no_paso` (punteada), `tachada` o **`acusada`** (trazo entero de su tipo, «?» en la punta y
  `SEGÚN LA ACUSACIÓN`): la acusación a Riva-Agüero, convención de la serie desde el 1 de diciembre de 2026.
- **`actas`** de una persona, por episodio: `cerrada` o `continua` (el sello `CONTINÚA`). Una acta `continua` tiene que seguir
  en un episodio posterior de la persona, salvo en el Ep. 4, cuyo hilo sigue en el Ep. 5, «El contrato Dreyfus». No es un valor
  de `que_le_paso`: ese es el cierre del hilo.
- **`exageracion`** de una persona, por episodio: `cadena` (`chica`, `mediana` o `grande`), `lentes` (1 o 2 pares) y `base` (la
  página que respalda la responsabilidad). Nunca sobre un colectivo. Vega va sin cadena (§15); Torrico, en el nivel 2 del Ep. 3.

Las cuentas de la tabla de abajo son las de la versión 1; las de hoy las imprime `comprobar.py`.

## Cuántos por episodio

Una persona que aparece en varios episodios cuenta en cada uno.

| Episodio | Personas | Colectivos | Relaciones | Impunes (base INF) | Absueltos | Castigados | Ascendidos |
|---|---|---|---|---|---|---|---|
| Ep. 1 · La plata y el mercurio | 21 | 14 | 48 | 3 (3) | 2 | 5 | 0 |
| Ep. 2 · Saqueo patriota | 32 | 20 | 72 | 10 (2) | 2 | 1 | 2 |
| Ep. 3 · La deuda defraudada | 12 | 11 | 27 | 3 (2) | 4 | 0 | 3 |
| Ep. 4 · El lavado | 15 | 17 | 41 | 6 (2) | 4 | 0 | 4 |
| **Toda la serie (sin repetir)** | **65** | **46** | **188** | **16 (6)** | **8** | **6** | **5** |

Los 16 impunes: Vega, los veedores de Huancavelica, Amat (los tres con base INF); los oficiales premiados (INF), Kinder,
los contrabandistas, los aduaneros, Gibbs, Osma, Barreda, Rivero, Echenique, Mendiburu (INF), los herederos de Bolívar,
Cotes y Nicanor González (INF). Los castigados son, casi todos, los que denunciaban o los de abajo: Alasta, el oficial del
Consulado de 1711, tres empleados de la mina, Túpac Amaru II; los otros dos son Castelldosrius (separado del cargo) y
Monteagudo (expulsado de Lima). Los ascendidos: Bolívar (recompensado por el Congreso), La Fuente (destituido y después
ministro), Elías (preso, ministro y fuera), Torrico (de prófugo a ministro plenipotenciario) y Casós (de empleado
facilitador a parlamentario). Hay 75 `sin_dato`: el libro no dice qué les pasó.

Relaciones por tipo: dinero 33, parentesco o negocio 28, castigo 25, denuncia 25, cargo 19, flujo 16, contrato 10, deuda 9,
despojo 8, favor 5, protección 5, golpe 3, antecedente 2.

## Tipos de flecha propuestos

Las ocho categorías aprobadas (§2) quedan abiertas. Estas cinco no cupieron; van en `tipos_propuestos` con su motivo, y
Gerson decide:

| Tipo | Para qué | Casos | Por qué no cabe en las ocho |
|---|---|---|---|
| `contrato` | la concesión o el contrato del Estado que reparte el botín | Gamarra y Castilla → Quirós (1840), Estado → Gibbs, Hegan, Uribarren, Montané, Dreyfus | no da un puesto (`cargo`) ni es un pago (`dinero`): es el permiso de sacar. Es el centro de los tramos III y IV |
| `despojo` | lo que se toma por la fuerza en nombre del Estado | San Martín y Monteagudo → élite de Lima; Bolívar → realistas e iglesias; préstamos forzosos | `dinero` es pago o soborno; aquí nadie paga: se quita. Es el eje del Ep. 2 |
| `favor` | pedir o conceder un trato preferente sin pago registrado | La Fuente → Mendiburu («de preferencia»), Torrico → Novoa («con su intervención»), Echenique → Murrieta, Castilla → antiguos dueños | `proteccion` cubre a alguien ya acusado; esto abre la puerta antes |
| `golpe` | deponer o alzarse por la fuerza | La Serna → Pezuela, La Fuente → Riva-Agüero, Elías → Echenique | no es `castigo`: no hay juicio |
| `antecedente` | un papel o una persona que otro toma como guía | el «Discurso» de Ulloa → Areche; Guamán Poma → Túpac Amaru II | sin él, el hilo de los denunciantes no tiene flecha |

Y un **papel** propuesto, `testigo`, para quien dejó escrito lo que pasó sin denunciarlo ni tomar parte (Ricketts, Witt,
Pickett, Clay). Witt queda como testigo hasta que se coteje si la plata que despachó es la del contrabando (pendiente).

## Rostros

**Actualizado el 1 de diciembre de 2026 (paso 4):** ya tienen rostro las 63 personas que lo necesitaban (29 medallones, 34
siluetas propias); el estado vigente está en [`ROSTROS.md`](ROSTROS.md). Lo que sigue en esta sección es la lista de antes.

**Sin retrato ni medallón propio** (33 personas). Sin ningún archivo: Jorge Juan, Espinosa, el fiscal De los Ríos, Cañete
(va el sillón vacío), Aponte, Guamán Poma (va su lámina, no un retrato), Escobedo, el oficial del Consulado de 1711, La
Serna, Delgado, Sánchez Carrión, Proctor, Ricketts, Barrère, Quirós, Fonseca, Vidal, Osma, Barreda, Rivero, La Mar, Hegan,
Cotes, Pezet, Nicanor González, Casós, Joaquín Torrico y Juan Martín Echenique. Con silueta pero sin archivo: Vega,
Aguirre, Alasta, Areche y Túpac Amaru II (silueta de pie, sin rostro inventado).

**Solo silueta genérica** (un archivo compartido, sin cara): Ulloa (marino), Amat, Castelldosrius, Guirior y Pezuela
(virrey), Mesía y Holgado (juez), Tudor, Witt, Pickett y Clay (civil de 1830), Kinder y Robertson (civil con chistera),
Coz, Rivas y Saco (coronel), Tristán (anciano) y Novoa. Para el corcho conviene una silueta distinta por persona, o la
misma con la ficha bien visible: diez siluetas iguales en un tablero no se distinguen.

**Retratos por buscar** (con licencia, antes de generar nada): Ulloa, Jorge Juan, Castelldosrius, Areche, Pezuela, La Mar.
Amat tiene un óleo de dominio público (Cristóbal Aguilar, 1769), pero hace falta una reproducción con licencia clara (la del
libro es una foto de Daniel Giannoni).

**De medallón a foto** (§5: programación primero, Higgsfield solo donde no alcance). Los catorce medallones son redibujos
de retratos de dominio público, así que la foto puede salir del retrato original y no del medallón:

| Prioridad | Quiénes | Cómo |
|---|---|---|
| 1 · el original ya está en disco (`003…/imagenes/retratos/commons-*.jpg`) | Echenique, Elías, Torrico, Castilla, Mendiburu, Gamarra, Riva-Agüero | por programación: recorte del retrato de Commons en el marco de foto con clip. Son los que más aparecen (Echenique en tres episodios, Castilla y Mendiburu en tres) |
| 2 · original en disco pero chico | García del Río (221 × 300 px) | Higgsfield desde el original |
| 3 · falta bajar la copia local (Commons dio 429) | Bolívar, San Martín, Sucre, Monteagudo, Paroissien, La Fuente | bajar el original y recortar; cotejar antes el medallón. Para La Fuente, el retrato de Drexel (hacia 1825) le corresponde mejor a 1823-1831 que la foto de vejez |

Todos los generados (Higgsfield, ChatGPT) tienen pendiente la licencia de los términos de la herramienta
(`002…/fuentes.md`).

## Lista de `[VERIFICAR]`

Uno por renglón, con la persona o la relación a la que toca. Ninguno bloquea el diseño en el laboratorio; los que tocan voz
o pantalla de un episodio ya están en el `fuentes.md` de ese episodio.

- **Antonio de Ulloa** (ep1, ep2): retrato o grabado de dominio público (Commons, Museo Naval de Madrid) para pasar de silueta a foto.
- **Antonio de Ulloa** (ep1, ep2): la sentencia de su residencia: el libro no la da (Whitaker 1935, 1941; Molina Martínez 1995).
- **Jorge Juan** (ep1, ep2): retrato de dominio público para su foto.
- **Pablo de la Vega y Bárcena** (ep1): quién lo nombró interino (el libro no lo dice; no se usa).
- **Cristóbal de Mesía** (ep1): la frase confusa de la p. 87 sobre su visita «con misivas deshonestas» (no se usa).
- **Diego de Holgado** (ep1): su sentencia o la de su averiguación: el libro no la da.
- **Manuel de Amat y Junyent** (ep1): una reproducción con licencia clara del retrato de Aguilar (1769).
- **Manuel de Amat y Junyent** (ep1): la sentencia de su residencia (el libro no la da).
- **Juan de Alasta** (ep1): la definición de fiador que dice la voz («el que respondía por Ulloa con sus bienes») contra el DLE.
- **Manuel de Oms de Santapau, marqués de Castelldosrius** (ep1): retrato de dominio público para su foto.
- **Felipe Guamán Poma de Ayala** (ep1): la licencia de la reproducción digital del f. 495 (Biblioteca Real de Copenhague, GkS 2232 4º) si se usa.
- **José Antonio de Areche** (ep1): retrato de dominio público para su foto.
- **José Gabriel Condorcanqui, Túpac Amaru II** (ep1): que no exista un retrato suyo hecho en vida (de memoria; por eso va en silueta).
- **José Gabriel Condorcanqui, Túpac Amaru II** (ep1): el año de su ejecución: el libro no lo da; no va en pantalla.
- **Tres empleados de la mina de Huancavelica (Marroquín, Sánchez Tagel y García)** (ep1): los nombres completos y de qué se los acusó (la nota da solo apellidos).
- **Un oficial del Consulado que destapó un contrabando (1711)** (ep1): su nombre en Q, p. 96 (el guion no lo da).
- **Guirior** (ep1): su nombre de pila y los años de su gobierno (el guion solo dice «GUIRIOR · REEMPLAZADO EN 1780»).
- **Joaquín de la Pezuela** (ep1): retrato de dominio público para su foto.
- **José de San Martín** (ep2): cotejar el medallón contra el retrato de Commons (la copia local no se bajó: error 429).
- **José de San Martín** (ep2): licencia de los términos de Higgsfield para lo generado.
- **Bernardo de Monteagudo** (ep2): el parecido: el retrato de Commons es póstumo (1876).
- **Bernardo de Monteagudo** (ep2): cotejar el medallón con la copia local (falta bajarla).
- **Capitán Juan Delgado** (ep2): de qué lo acusaban y qué pasó con él (Q, p. 132, n. 8).
- **Simón Bolívar** (ep2, ep4): cotejar el medallón con el retrato de Gil de Castro (copia local no bajada).
- **Antonio José de Sucre** (ep2): la fecha del retrato de Commons (si es póstumo).
- **Antonio José de Sucre** (ep2): cotejo del medallón (copia local no bajada).
- **James (Diego) Paroissien** (ep2): la licencia del retrato de Commons (sin autor ni fecha del original).
- **James (Diego) Paroissien** (ep2): qué le pasó después (murió en 1827, según 002 fuentes.md; no tiene página de Q).
- **Los bonistas de Londres (acreedores externos)** (ep2, ep4): la deuda reconocida en 1849: V da los intereses perdonados en 25 %; Q, p. 179, «recalculados a 65 por ciento» (cotejar con Mathew 1970).
- **Los bonistas de Londres (acreedores externos)** (ep2, ep4): equivalencia en soles de las £3 613 800 de 1849 (no está en 002 fuentes.md).
- **Antonio Gutiérrez de la Fuente** (ep2, ep3): el medallón tiene la edad de su foto de vejez; para 1823-1831 conviene el retrato de Drexel (hacia 1825).
- **Antonio Gutiérrez de la Fuente** (ep2, ep3): su cargo en enero de 1852 (Q, p. 174: ministro de Guerra «en algún momento»).
- **Antonio Gutiérrez de la Fuente** (ep2, ep3): la definición de «peculado» que dice la voz del Ep. 2, contra el DLE.
- **Los contrabandistas de plata piña (arrieros, pilotos y naves de guerra)** (ep2): si los 60 000 dólares del «Mersey» son la misma plata piña que el piloto subió de contrabando (Witt, Diario, vol. 1, pp. 82-83).
- **Heinrich Witt** (ep2, ep4): si el despacho que supervisó y la plata del contrabando son la misma (Witt, Diario, vol. 1, pp. 82-83): de eso depende si su papel es «testigo» o «complice».
- **Barrère** (ep2): su nombre completo (el guion solo da el apellido).
- **Agustín Gamarra** (ep2): el año de la guerra con Bolivia (p. 165 no lo da).
- **Francisco Quirós (con s)** (ep2): el precio de Pickett («diez dólares la tonelada», p. 165) contra las 9 libras por tonelada de V (n. 33); no sale en pantalla.
- **Francisco de Vidal** (ep2): su cargo de presidente en 1843 (Q, p. 158 dice «el gobierno de Vidal»).
- **Las casas consignatarias del guano** (ep2, ep3): equivalencia en soles de los 5,5 millones de pesos de los años cuarenta (no está en 002 fuentes.md).
- **Montané & Co. (Montané et Cie.)** (ep2, ep4): que el canje fuera de uno a uno por el valor escrito (documentado solo para Hegan, n. 143).
- **José de La Mar** (ep2): retrato de dominio público y su licencia (002 guion-v3, pendientes).
- **José Rufino Echenique** (ep2, ep3, ep4): la fecha de su caída (comienzos de 1855, de memoria; la voz dice solo el año).
- **José Rufino Echenique** (ep2, ep3, ep4): su nombre completo, cotejado solo con Q, pp. 171 y 174.
- **Los especuladores y tenedores de vales (agiotistas)** (ep3, ep4): si el 6 % de los vales es anual (Q, p. 180).
- **Los trabajadores de las islas guaneras** (ep3): la formulación «trabajo forzoso» de los trabajadores chinos contra B, prólogo, pp. 10-11.
- **Los trabajadores de las islas guaneras** (ep3): las islas de Chincha frente a Pisco (de memoria).
- **Domingo Elías** (ep3, ep4): la etiqueta de EE. UU. del retrato de Commons.
- **Domingo Elías** (ep3, ep4): los años de la revolución y la guerra civil (Q no los da).
- **Juan Crisóstomo Torrico** (ep3, ep4): su nombre completo, cotejado solo con Q, pp. 171 y 174.
- **Manuel de Mendiburu** (ep2, ep3, ep4): la licencia del retrato fuera de EE. UU. y si conviene un retrato de 1879 para hechos de 1852.
- **Manuel de Mendiburu** (ep2, ep3, ep4): la fecha exacta de su llegada a Londres (la voz dice «al año siguiente», 1853).
- **Joseph Hegan (José Hegan & Co.)** (ep4): si el «cerca del 46 %» de Quiroz incluye a Hegan (6 + 3 = 9 millones dan 37,5 % de 24; con Hegan, 45,8 %).
- **Uribarren et Cie. (París)** (ep4): que el canje fuera de uno a uno por el valor escrito (n. 143 lo documenta solo para Hegan).
- **Los herederos de Bolívar (y Leocadio Guzmán)** (ep4): el pago de 1853 a cuenta de Bolívar (Q, p. 176; 004 fuentes.md lo marca): el libro no dice que sea el mismo millón de 1826.
- **Manuel María Cotes** (ep4): si Cotes aparece en pantalla en el Ep. 4 (la fuente lo da en la ESC 3 y la ESC 6; el guion no lo nombra en la voz).
- **Casa Dreyfus** (ep4): el nombre de pila de Dreyfus en Q (el guion dice solo «la casa Dreyfus»).
- **Fernando Casós** (ep4): la página de «el poco confiable Fernando Casós» (cap. 3) antes de usarla en pantalla.
- Relación La Corona española y su Real Hacienda → Un oficial del Consulado que destapó un contrabando (1711) (ep1, ESC 8): quién lo destituyó (Q, p. 96).
- Relación Los peruanos indignados de Lima (folleto municipal de 1822) → Bernardo de Monteagudo (ep2, ESC 2): quién lo expulsó: el guion dice «lo expulsaron» tras el suceso del 25 de julio; el folleto es municipal.
- Relación La Junta de Examen Fiscal → Ignacia Novoa de Arredondo (ep4, ESC 5): que el expediente de Novoa esté entre los que revisó la Junta (n. 127 da números de expediente, no nombres).

## Borradores del acta: Ep. 1 y Ep. 2

Una fila por persona (los colectivos no llevan acta propia: van como nota en el corcho). Sale de `reparto.json` y se
regenera con él; si cambia el dato, cambia el JSON, no esta tabla. **Foto** dice qué hay hoy: medallón (redibujo de un
retrato de dominio público), silueta o nada. **Sello** es el texto grande del final: con base `INF` dice «SIN PENA
REGISTRADA», y en los casos de varios tiempos se propone un sello de dos o tres pasos («DESTITUIDO → MINISTRO»). La Mar,
la única acción correcta del Ep. 2, lleva sello ocre. En el acta de Túpac Amaru II, de las personas indígenas y de los
perjudicados no entran el gato ni el cuervo (§4).
#### La plata y el mercurio (ep1)

| Foto | Nombre, cargo y años | Qué hizo | Cuánto | Lo denunció | A quién perjudicó | Sello | Fuente |
|---|---|---|---|---|---|---|---|
| silueta | **Antonio de Ulloa (1716–1795)** · teniente de navío en la misión al Perú con Jorge Juan (1735–1744); gobernador de Huancavelica y superintendente de la mina (nombrado en 1757) (1758–1764) | Escribió con Jorge Juan el «Discurso» secreto de 1749 («Empieza el abuso del Perú desde aquellos que debieran corregirlo») y en Huancavelica denunció a Vega y encarceló a los veedores en octubre de 1760. | — | Diego de Holgado, Manuel de Amat y Junyent | — | **ACUSADO · SENTENCIA SIN DATO** | Q, p. 59; Q, p. 60; Q, p. 72 y n. 30; Q, pp. 83-84; Q, p. 84; Q, p. 87; Q, p. 88; Q, p. 90 y n. 74 |
| — | **Jorge Juan** · teniente de navío, matemático y astrónomo, en la misión al Perú (1735–1744) | Coautor con Ulloa del «Discurso y reflexiones políticas» de 1748-1749, el informe secreto que Quiroz considera texto fundador de la tradición anticorrupción. | — | — | — | **SIN DATO** | Q, p. 60; Q, p. 62; Q, p. 63; Q, p. 72 y n. 30 |
| silueta | **Pablo de la Vega y Bárcena** · gobernador interino de Huancavelica (1755–1758) | No le entregó a Ulloa las cuentas de tesorería, gremio de mineros y azogue; según Ulloa, ganó más de 30 000 pesos al año por medios ilícitos. | más de 30 000 pesos al año (1755-1758), según Ulloa — más de 150 veces el sueldo de un trabajador libre de la mina (~200 pesos al año); cálculo nuestro, 30 000 ÷ 200 | Antonio de Ulloa | La Corona española y su Real Hacienda | **SIN PENA REGISTRADA** | Q, p. 84; Q, p. 85 y n. 59; Q, p. 87 |
| silueta | **Juan José de Aguirre** · clérigo de Huancavelica, partidario de los veedores (1760-1761) | Movilizó sus contactos en la corte de los virreyes Superunda y Amat; sus quejas llevaron a la visita que soltó a los veedores. | — | — | Antonio de Ulloa | **SIN DATO** | Q, p. 87 |
| silueta | **Cristóbal de Mesía** · oidor de la Audiencia de Lima, visitador de Huancavelica (fines de 1761) | Hizo la visita oficial de fines de 1761: excarceló a los veedores e interrumpió su proceso. | — | — | Antonio de Ulloa | **SIN DATO** | Q, pp. 87-88 |
| silueta | **Diego de Holgado** · fiscal de la Audiencia de Lima (después de 1761) | Le abrió a Ulloa un juicio de residencia y, con Amat, lo acusó de los mismos delitos que Ulloa había denunciado. | — | — | Antonio de Ulloa | **SIN DATO** | Q, p. 88 |
| silueta | **Manuel de Amat y Junyent** · virrey del Perú (1761–1776) | Según Ulloa, se enfureció porque Ulloa no le pagó el soborno «acostumbrado» de 10 000 pesos del puesto de gobernador; con Holgado lo acusó, y en venganza apresó a su fiador Alasta. | 10 000 pesos de soborno «acostumbrado» para el virrey, según Ulloa; demandas de particulares por más de 750 000 pesos | Antonio de Ulloa, Los particulares que demandaron a Amat | Antonio de Ulloa, Juan de Alasta, Los particulares que demandaron a Amat | **SIN PENA REGISTRADA** | Q, p. 87; Q, p. 88 y n. 68; Q, p. 90 y n. 74; Q, p. 106, n. 108; Q, p. 109 |
| silueta | **Juan de Alasta** · partidario y fiador de Ulloa (1764) | Respondía por Ulloa con sus bienes; Amat lo apresó en venganza y en la cárcel «mostró señales de locura». | — | — | — | **PRESO (por ayudar a Ulloa)** | Q, p. 90 |
| silueta | **Manuel de Oms de Santapau, marqués de Castelldosrius** · virrey del Perú (primer virrey borbón; el cargo fue recompensa de 1702) (1707–1710) | Llegó «fuertemente endeudado»; se asoció con comerciantes peninsulares que metían contrabando en barcos franceses y se quedó con el 25 %. | 25 % de unos 3 millones de pesos en mercancía de tres barcos franceses | Francisco Espinosa de los Monteros y su facción, Agustín Joseph de los Ríos | La Corona española y su Real Hacienda | **SEPARADO DEL CARGO** | Q, p. 94; Q, p. 95 y n. 81 |
| — | **Francisco Espinosa de los Monteros y su facción** · comerciante, en disputa con comerciantes vascos por la dirección del Consulado (hacia 1709) | Su facción denunció a Castelldosrius ante el Consejo de Indias; la denuncia era interesada («UNA FACCIÓN RIVAL»). | — | — | — | **SIN DATO** | Q, p. 95 |
| — | **Agustín Joseph de los Ríos** · fiscal del Consejo de Indias en Madrid (1710) | Calculó que en diez años los franceses se llevaron cerca de 100 millones de pesos en plata y sostuvo que el palacio del virrey era un «burdel». | cerca de 100 millones de pesos en plata en diez años (estimado del fiscal) | — | — | **SIN DATO** | Q, p. 95 y n. 81 |
| — | **Francisco de Villavicencio, conde de Cañete** · comerciante; compró el cargo de virrey del Perú (década de 1690) | Compró el cargo de virrey del Perú por 250 000 pesos: el ejemplo de cargo venal en la cima. | 250 000 pesos (precio del cargo, década de 1690) | — | — | **MURIÓ ANTES** | Q, p. 71 y n. 25 |
| — | **Juan de Aponte** · autor de un memorial al rey (Huamanga, 24 de abril de 1622) (1622) | Denunció que en Huancavelica los estribos estaban dañados y los derrumbes mataban a muchos indios: «los que tienen pueden y los pobres mueren». | — | — | — | **SIN DATO** | Q, p. 78 y n. 43-44; Q, p. 80 |
| — | **Felipe Guamán Poma de Ayala** · cronista indígena, autor de la Nueva corónica y buen gobierno (hacia 1615) | Dibujó los abusos de corregidores y curas; Quiroz considera su obra el primer tratado contra la corrupción que generaba el maltrato a los indios. | — | — | — | **SIN DATO** | Q, p. 77 y fig. 1, p. 79; Q, p. 112 |
| silueta | **José Antonio de Areche** · visitador general, enviado de Gálvez con amplios poderes (1777–1780) | Intentó la reforma guiado por una copia personal del «Discurso» de Ulloa y Juan; no logró reformar Huancavelica. | — | — | — | **SIN DATO** | Q, p. 61, n. 2; Q, p. 110; Q, p. 113; Q, p. 114, n. 132 |
| — | **Jorge Escobedo** · visitador y superintendente (1781–1787) | Sucesor de Areche en la reforma; en 1787 lo llamaron a Madrid y tuvo que entregar la autonomía fiscal de su superintendencia. | — | — | — | **SIN DATO** | Q, p. 116 |
| silueta | **José Gabriel Condorcanqui, Túpac Amaru II** · cacique de Tinta (obispado del Cuzco), con negocio de transporte de mulas (1780) | Tras fracasar por la vía legal, encabezó la rebelión de 1780 y pidió abolir el corregidor, el reparto, el tributo y la mita; para Quiroz, otro reformador contra la corrupción de los funcionarios. | — | — | — | **EJECUTADO** | Q, p. 112; Q, p. 113; Q, p. 114 |
| — | **Un oficial del Consulado que destapó un contrabando (1711)** · oficial del Consulado de Lima (1711) | Destapó un contrabando y perdió su puesto: castigaron al que denunciaba. | — | — | — | **PERDIÓ SU PUESTO (por denunciar)** | Q, p. 96 |
| silueta | **Guirior** · virrey del Perú (hasta 1780) | Fue reemplazado en 1780; el juez de su residencia concluyó que había sido buen virrey. | — | — | — | **ABSUELTO** | Q, p. 111; Q, p. 112 |
| silueta | **Joaquín de la Pezuela** · virrey del Perú (el penúltimo) (1816–1821) | Fue depuesto, según Quiroz, «por sus claras falencias, defectos militares y venalidad». | — | — | — | **DEPUESTO (golpe, no juicio)** | Q, p. 120; Q, p. 121 |
| — | **José de la Serna** · general liberal español (1821) | Depuso al virrey Pezuela en 1821. | — | — | — | **SIN DATO** | Q, p. 121 |

#### Saqueo patriota (ep2)

Ulloa, Jorge Juan, Echenique y Mendiburu entran al corcho del Ep. 2 como semilla (la portada de 1826, el oficial premiado,
el rival que en 1871 acusa a Osma): sus filas traen lo que hicieron en los otros episodios y su acta se cierra donde
termina su hilo (Ulloa en el Ep. 1; Echenique y Mendiburu en el Ep. 4).

| Foto | Nombre, cargo y años | Qué hizo | Cuánto | Lo denunció | A quién perjudicó | Sello | Fuente |
|---|---|---|---|---|---|---|---|
| silueta | **Antonio de Ulloa (1716–1795)** · teniente de navío en la misión al Perú con Jorge Juan (1735–1744); gobernador de Huancavelica y superintendente de la mina (nombrado en 1757) (1758–1764) | Escribió con Jorge Juan el «Discurso» secreto de 1749 («Empieza el abuso del Perú desde aquellos que debieran corregirlo») y en Huancavelica denunció a Vega y encarceló a los veedores en octubre de 1760. | — | Diego de Holgado, Manuel de Amat y Junyent | — | **ACUSADO · SENTENCIA SIN DATO** | Q, p. 59; Q, p. 60; Q, p. 72 y n. 30; Q, pp. 83-84; Q, p. 84; Q, p. 87; Q, p. 88; Q, p. 90 y n. 74 |
| — | **Jorge Juan** · teniente de navío, matemático y astrónomo, en la misión al Perú (1735–1744) | Coautor con Ulloa del «Discurso y reflexiones políticas» de 1748-1749, el informe secreto que Quiroz considera texto fundador de la tradición anticorrupción. | — | — | — | **SIN DATO** | Q, p. 60; Q, p. 62; Q, p. 63; Q, p. 72 y n. 30 |
| medallón | **José de San Martín** · jefe de la independencia en el Perú (1821–1822) | Con su ministro Monteagudo expropió y dilapidó a la élite mercantil de Lima; sus enviados negociaron el primer préstamo de Londres. | — | — | La élite comercial de Lima (préstamos forzosos), Los realistas (españoles y criollos fieles al rey) | **SIN DATO** | Q, p. 130; Q, p. 137 y n. 24 |
| medallón | **Bernardo de Monteagudo** · ministro de San Martín (1821–1822) | Expropió a la élite de Lima y confiscó caudales para redes de espionaje; según los protestantes, sacaba los tesoros de las iglesias «para pagar a espías y obras públicas inútiles». | — | Los peruanos indignados de Lima (folleto municipal de 1822) | La élite comercial de Lima (préstamos forzosos), Las iglesias (plata y ornamentos) | **EXPULSADO DE LIMA** | Q, p. 130 y n. 4; Q, p. 131 y n. 5 |
| — | **Capitán Juan Delgado** · capitán (Sayán) (octubre de 1821) | Caso de provincias: 58 testigos confirmaron los cargos en su contra. | — | — | — | **SIN DATO** | Q, p. 132 y n. 8 |
| medallón | **Simón Bolívar** · dictador del Perú, cabeza de la campaña final (1824–1826) | Confiscó los bienes de los refugiados en el Callao y tomó la plata de las iglesias para el ejército; con Sucre formó a la primera generación de caudillos en el financiamiento abusivo de las fuerzas armadas. | más de un millón de pesos de recompensa del Congreso (1826) — ≈ 115 millones de soles de hoy* (002 fuentes.md) | William Tudor | Los realistas (españoles y criollos fieles al rey), Las iglesias (plata y ornamentos), El Estado peruano (el erario) | **RECOMPENSADO** | Q, p. 133; Q, p. 134 |
| — | **José Faustino Sánchez Carrión** · ministro de Bolívar (1824) | Con Bolívar confiscó a los refugiados del Real Felipe; «recibió varias propiedades». | — | — | Los realistas (españoles y criollos fieles al rey) | **SIN DATO** | Q, p. 133 |
| medallón | **Antonio José de Sucre** · mariscal del ejército de Bolívar (1824–1826) | Oficial premiado con bienes expropiados; con Bolívar formó a la primera generación de caudillos andinos en financiar al ejército con abusos. | — | — | El Estado peruano (el erario) | **SIN DATO** | Q, p. 132; Q, p. 134 |
| silueta | **William Tudor** · cónsul de Estados Unidos en el Callao (1824) | Escribió a John Quincy Adams (3 de mayo de 1824) que los libertadores eran «invasores… crueles, rapaces, carentes de principios e incapaces». | — | — | — | **SIN DATO** | Q, p. 135 y n. 18 |
| medallón | **Juan García del Río** · enviado de San Martín a Londres («el colombiano») (1822) | Negoció con Paroissien el primer préstamo de Londres; Quiroz los llama «dos cuestionables enviados y amigos del general San Martín». | San Martín les dio 40 000 pesos para sueldos y legación | — | El Estado peruano (el erario) | **SIN DATO** | Q, p. 137 y n. 23-24 |
| medallón | **James (Diego) Paroissien** · médico británico, enviado de San Martín a Londres; general por recompensa (1822–1825) | Mientras negociaba con Kinder el préstamo del Perú, hacía negocios privados con el mismo Kinder: relaciones «impropias e incompatibles con su misión». | rango de general y parte de una hacienda confiscada (recompensa de San Martín) | — | El Estado peruano (el erario) | **SIN DATO** | Q, p. 137 y n. 23-24 |
| silueta | **Thomas Kinder** · banquero mercantil de Londres, contratista de los préstamos de 1822 y 1825 (1822–1826) | Contrató préstamos que solo adelantaban 75 de cada 100 libras, no entregó el adelanto convenido y se negó a devolver los bonos no vendidos «por haber dispuesto [de ellos] indebidamente». | £1 200 000 (1822) y £616 000 (1825), al 6 %; el Perú recibió el 50 % de £1 816 000 — £1 816 000 ≈ 1040 millones de soles de hoy* (002 fuentes.md) | José J. Olmedo y José Gregorio Paredes | El Estado peruano (el erario), Los bonistas de Londres (acreedores externos) | **IMPUNE (sin pleito)** | Q, p. 137; Q, p. 138 y n. 25; Q, p. 139; Q, p. 140, n. 30 |
| silueta | **John Parish Robertson** · comerciante, agente del gobierno peruano en Londres (1825) | Contrató el segundo préstamo con Kinder cobrando una comisión del 2 %; lo nombraron por sus conexiones con Proctor, agente de Kinder en Lima. | comisión del 2 % sobre £616 000 — £616 000 ≈ 354 millones de soles de hoy* (002 fuentes.md) | José J. Olmedo y José Gregorio Paredes | El Estado peruano (el erario) | **SIN DATO** | Q, p. 139; Q, p. 140 |
| — | **Robert Proctor** · agente de Kinder en Lima (1825) | Por sus conexiones con él, el gobierno peruano nombró a Robertson como agente. | — | — | — | **SIN DATO** | Q, p. 139 |
| medallón | **José de la Riva-Agüero** · primer presidente del Perú; gran mariscal sin haber estado en batalla (1823) | Lo acusaron de presionar por una ley que le diera 100 000 pesos del préstamo y «valiosas concesiones de tierras del Estado» para él y sus socios. | 100 000 pesos del préstamo + tierras del Estado (acusación) — ≈ 11 millones de soles de hoy* (002 fuentes.md) | Antonio Gutiérrez de la Fuente | El Estado peruano (el erario) | **SIN DATO** | Q, p. 138 y n. 27 |
| medallón | **Antonio Gutiérrez de la Fuente** · general; depuso a Riva-Agüero (1823); prefecto de Arequipa (fines de la década de 1820); vicepresidente, destituido (hasta abril de 1831); ministro de Hacienda (gobierno de Vidal) (1843); mariscal; ministro de Guerra de Echenique «en algún momento» (década de 1850) | Acusó a Riva-Agüero de «espantosa dilapidación» y, según un diplomático francés, como prefecto protegía el contrabando y desvió fondos públicos; en 1852 le pidió a Mendiburu firmar vales ajenos «de preferencia» y reclamó 40 000 y pico como suyos. | al menos 200 000 pesos de fondos desviados (según Barrère, 1831); «se sospechaba» que huyó con 23 000 dólares (1843); 82 500 pesos en vales de la consolidación — 200 000 pesos ≈ 23 millones de soles de hoy* (002 fuentes.md) | Barrère | El Estado peruano (el erario) | **DESTITUIDO → MINISTRO** | Q, p. 138, n. 27; Q, pp. 142-143 y n. 36; Q, p. 153; Q, p. 158; Q, p. 174; Q, n. 121, pp. 174-175 |
| — | **Charles Ricketts** · cónsul británico en Lima (1819–1825) | Calculó que los barcos de guerra británicos sacaron del Perú 27 millones de dólares en plata y oro entre 1819 y 1825. | 27 000 000 de dólares en plata y oro, 1819-1825 (1 peso = 1 dólar, Q, p. 546) — ≈ 3100 millones de soles de hoy* (002 fuentes.md) | — | — | **SIN DATO** | Q, p. 142, n. 33; Q, p. 546 |
| silueta | **Heinrich Witt** · comerciante alemán en Lima, autor de un diario (1825–1871) | En julio de 1825 supervisó un despacho de 60 000 dólares para Antony Gibbs y habló con el arriero de la plata piña y con el piloto del contrabando; en 1871 escribió que la corrupción no había tocado techo con la consolidación. | despacho de 60 000 dólares (1825) — ≈ 7 millones de soles de hoy* (002 fuentes.md) | — | — | **SIN DATO** | Q, p. 142, n. 33; Q, p. 176 y n. 129; Q, p. 191 y n. 1 |
| — | **Barrère** · diplomático francés (1831) | Informó (4 de abril de 1831) que La Fuente, prefecto de Arequipa, protegía el contrabando y amasó al menos 200 000 pesos. | — | — | — | **SIN DATO** | Q, pp. 142-143, n. 36 |
| medallón | **Agustín Gamarra** · prefecto del Cuzco (1825); presidente del Perú (1840) | Como prefecto le presentó a Bolívar 80 medallas de oro y 500 de plata; como presidente, con su ministro Castilla, dio en 1840 el primer contrato monopólico del guano a Quirós por 90 000 pesos. | contrato de nueve años por 90 000 pesos (18 000 libras) en cuotas — ≈ 10 millones de soles de hoy* (002 fuentes.md) | — | El Estado peruano (el erario) | **SIN DATO** | Q, p. 134, n. 14; Q, p. 165 |
| medallón | **Ramón Castilla** · subprefecto de Tarapacá (1829); ministro de Hacienda de Gamarra (1840); presidente del Perú (1845–1851); presidente del Perú (segundo gobierno) (desde 1855) | Acusado en 1829 de complicidad en el contrabando de licor por Arica; firmó el primer contrato del guano (1840), la ley de consolidación (1850), la indemnización de la manumisión con «favores políticos» y la ley de «tabla rasa» de 1857. | indemnización de la manumisión: casi 8 millones de pesos, la mayor parte en vales (300 pesos por persona liberada) | — | El Estado peruano (el erario) | **SIN DATO** | Q, p. 160; Q, p. 165; Q, p. 170; Q, p. 178; Q, p. 181; Q, p. 182; Q, pp. 184-185 |
| — | **Francisco Quirós (con s)** · capitalista peruano; socio de Kinder y Robertson en Londres (1822–1825); titular del primer contrato del guano (Quirós, Allier & Co.) (1840–1841) | Recibió por nueve años el «extremadamente rentable contrato monopólico» del guano a cambio de solo 90 000 pesos en cuotas; según Pickett, el guano dejaba en Inglaterra una ganancia neta de al menos 50 %. | 90 000 pesos (18 000 libras) por nueve años de venta ilimitada en Europa — ≈ 10 millones de soles de hoy* (002 fuentes.md) | Francisco de Vidal | El Estado peruano (el erario) | **SIN DATO** | Q, p. 154, n. 69; Q, p. 165; Q, p. 167 |
| — | **Lucas Fonseca** · agente de la sociedad del guano (hacia 1840) | Según las memorias de Vidal, le ofreció dinero que lo habría vuelto «el mayor millonario de la república». | — | Francisco de Vidal | — | **SIN DATO** | Q, p. 165 |
| — | **Francisco de Vidal** · general; jefe del gobierno en que La Fuente fue ministro de Hacienda (1843) | En su memoria de 1855 recordó el dinero que le ofrecía un agente de la sociedad del guano. | — | — | — | **SIN DATO** | Q, p. 158; Q, p. 165 |
| silueta | **J. C. Pickett** · diplomático de Estados Unidos en Lima (1841) | Informó a Webster (27 de noviembre de 1841) que el guano dejaba en Inglaterra una ganancia neta de al menos 50 %. | — | — | — | **SIN DATO** | Q, p. 165 |
| silueta | **John Randolph Clay** · diplomático de Estados Unidos en Lima (1848–1855) | Informó del préstamo de Gibbs y Montané (1848) y de que las casas del guano buscaban la influencia de Echenique con préstamos personales. | — | — | — | **SIN DATO** | Q, p. 167, n. 105; Q, p. 168 |
| — | **Joaquín José de Osma** · comisionado del Perú para la conversión de la deuda de Londres (nombrado por Castilla en diciembre de 1848) (1848–1849) | Con Barreda eligió a Murrieta, de «dudoso prestigio», en un contrato que incluía un «premio» no revelado para los comisionados; cobraron la comisión en bonos nuevos y más que duplicaron su ganancia. | «premio» no revelado + comisión en bonos nuevos cuyo beneficio «más que duplicaron»; según Mendiburu (1871), los tomaron «a 33 y los vendieron a 108» | Manuel de Mendiburu | El Estado peruano (el erario) | **IMPUNE** | Q, p. 178; Q, p. 179 y n. 138 |
| — | **Felipe Barreda** · comisionado del Perú para la conversión (de Barreda y Hno.) (1848–1849) | Con Osma eligió a Murrieta y cobró el «premio» no revelado y la comisión en bonos nuevos. | «premio» no revelado + comisión en bonos nuevos (ver Osma) | Manuel de Mendiburu | El Estado peruano (el erario) | **IMPUNE** | Q, p. 177; Q, p. 178; Q, p. 179 y n. 138 |
| — | **Francisco de Rivero** · asistente de los comisionados en Londres (1849) | Asistió a Osma y Barreda en la conversión de 1849. | — | — | El Estado peruano (el erario) | **IMPUNE** | Q, p. 178; Q, p. 179 |
| — | **José de La Mar** · militar de la independencia, recompensado con la hacienda Ocucaje (década de 1820) | Devolvió a su legítimo propietario la hacienda Ocucaje con que lo premiaron: «una acción correcta ignorada por otros líderes republicanos». | — | — | — | **DEVOLVIÓ LA HACIENDA (ocre)** | Q, p. 146, n. 48 |
| medallón | **José Rufino Echenique** · oficial premiado con bienes expropiados (desde 1821); presidente del Perú (1851–1855); diputado (1862) | Con la mayoría de sus ministros encabezó los intereses que buscaban beneficios ilícitos en la consolidación, que llevó la deuda interna de 5 a 24 millones; declaró «fuera de plazo» el reclamo de Novoa, que días después se aprobó por 948 500 pesos. | 13 800 pesos en vales, oficialmente; «se sospechaba» que recibió indirectamente hasta dos millones (Casós y Elías); su suegro, 124 000 en vales — costo de la corrupción en su gobierno: 65 % del gasto (cuadro A.7) | Domingo Elías | El Estado peruano (el erario), Los acreedores originales de la deuda interna (reclamantes y pequeños inversionistas) | **IMPUNE** | Q, pp. 131-132; Q, p. 168; Q, p. 171; Q, p. 173 y n. 117; Q, p. 174; Q, n. 126; Q, p. 183; Q, p. 205; Q, p. 551 |
| medallón | **Manuel de Mendiburu** · ministro de Hacienda de Echenique (1852); ministro plenipotenciario en Londres (1853); entre los amigos de Echenique en el Congreso (hacia 1860) | Recibió las cartas de La Fuente pidiendo vales «de preferencia»; en Londres firmó con Uribarren el canje de hasta 6 millones de pesos en vales por bonos externos: el «lavado». | contrato Uribarren por hasta 6 millones de pesos en vales; con Montané, cerca del 46 % de la deuda consolidada «silenciosamente convertida» | — | El Estado peruano (el erario) | **SIN PENA REGISTRADA** | Q, n. 121; Q, p. 179 y n. 139; Q, p. 180; Q, p. 183; Q, p. 205, n. 36 |

