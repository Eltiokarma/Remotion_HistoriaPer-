# EPISODIO 1 — La plata y el mercurio (1750–1820) · versión 3: se abre el expediente

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, IEP/IDL, 2013) · episodio 1
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Estado:** versión 3 del 1 de diciembre de 2026, sobre `guion.md` (el del animatic A2, que no se toca: es el historial, con el acta del Escribano, los recortes R1–R5 y la reescritura para el oído). Reorganiza la explicación alrededor del **corcho de la evidencia** de `../DIRECCION_EXPEDIENTE.md`, con las piezas del laboratorio (`../../laboratorio/muestras/18-expediente/INFORME.md`) y los datos de `../expediente/reparto.json`. Revisada con `escribidor-escribano`, `experto-youtube`, `estructura-visual-motion`, `direccion-historia` y `canal-historia`. **Pendiente de Gerson.** Qué cambió, por qué, qué falta en `fuentes.md` y qué recursos faltan: [`revision_manuscrito_v3.md`](revision_manuscrito_v3.md).
**Pasada del 1 de diciembre (tarde):** aplicadas las decisiones de Gerson sobre este manuscrito (`../DIRECCION_EXPEDIENTE.md` §14: B3 a B7 y las generales) y la pasada del Escribano que da fe, hecha por otro agente que no escribió el texto. B1 y B2 quedaban pendientes de Gerson; se cerraron el mismo día (abajo). Qué se cambió, el acta de fe y lo que falta: [`revision_manuscrito_v3_fe.md`](revision_manuscrito_v3_fe.md).
**Decisiones cerradas (Gerson, 1 de diciembre de 2026, `../DIRECCION_EXPEDIENTE.md` §15):** **B1 aprobada**: s00 se regraba con el giro y la pregunta al principio, como la propone la v3 (con la frase 11 que dejó propuesta el Escribano). **B2 aprobada**: Amat entra en la voz de s08 con lo que dice Quiroz, pp. 106-109 (frases 5 a 9). **Vega sin cadena ni lentes**: su monto es la versión de Ulloa, y la exageración va solo con la responsabilidad respaldada por el autor. **La sorpresa del gato va sobre fondo ocre.** Las tomas que se regeneran: s00, s05 y s08 (`../expediente/TOMAS_A_REGRABAR.md`).
**Pregunta central:** si los que debían corregir el abuso eran los que abusaban, ¿quién podía pararlo? Sale de la frase de Ulloa y Juan (Q, p. 72). En la v3 suena **hacia los 10 s** (en el A2, a los 47 s), y se responde en la ESC 8 con la frase de Quiroz: «la corrupción profundamente arraigada venció» (p. 126). El corcho la lleva clavada arriba, en una ficha, durante todo el episodio.
**Palabra del episodio:** *premio* (Q, p. 122; Aponte sin «premio», p. 78). Va quieta, a pantalla completa, en la ESC 2, y después se cuelga de la cartulina de la pirámide, en el corcho.
**Duración estimada después de la pasada de fe:** unos **14 min 52 s** (≈ 892 s): a la cuenta de abajo se suman 18,5 s de respiros (el acta de Ulloa repartida en las ESC 1, 6 y 8, el derrumbe de 1786 animado, los campos nuevos de las actas y el sello `CONTINÚA`) y la voz de s08 baja dos palabras. Detalle en `revision_manuscrito_v3_fe.md`. **Duración de la v3, antes de esa pasada:** unos **14 min 34 s** (≈ 874 s; el A2 midió 741,7 s). Cuenta: las nueve tomas que no cambian, medidas (608,9 s, `narracion_tiempos.json`); s00 y s08 nuevas, estimadas a la velocidad medida de este episodio (1892 palabras en 713,0 s de tomas: 2,65 palabras por segundo, con las pausas de dentro de cada toma): 165 palabras → 62,2 s y 263 palabras → 99,1 s; más las colas de `escenas.json` (10 × 1,6 s + 12 s = 28 s); más **75,5 s de respiros de montaje nuevos** del corcho, las actas y los cameos (detalle en cada bloque **Expediente**). Con la velocidad propia de s00 y s08 en el A2 (2,57 y 2,37 palabras por segundo), 14 min 48 s. Voz total: 2063 palabras (A2: 1892; +171, todas en s00 y s08). El video crece unos 2 min 12 s, como permite DIRECCION_EXPEDIENTE §12. Se mide de nuevo con las tomas nuevas y la escaleta.
**Formato para los scripts.** Igual que `guion.md`: cada escena es `## ESC n — Título` y su voz va entera bajo `**VO:**`, en párrafos separados por una línea en blanco, sin negritas ni comentarios dentro. `narracion_construir.py` lee `guion.md`: para usar esta versión hay que apuntarlo a `guion-v3.md` (o renombrar) y actualizar `EMOCION` (ver `revision_manuscrito_v3.md`). Lo que cambia respecto de la voz grabada va en el bloque **Voz v3** de cada escena, que sigue a la voz (fuera de ella, para no ensuciar la toma): cada frase numerada como la parte el script (desde 1), con su marca **IGUAL**, **CAMBIA** o **NUEVA**. Una escena con alguna frase CAMBIA o NUEVA se graba entera de nuevo (`scripts/narracion.py` hace una toma por escena); una escena toda IGUAL conserva su MP3.

Las marcas entre corchetes son de dirección: `[PAUSA 1s]` va a la voz; `[SILENCIO 2s]` quita también la música, y va una sola vez (ESC 6). **Imagen** dice qué aparece afuera del corcho, con cada frase. **Expediente** dice qué pasa en el corcho: por qué pieza se sale, cuándo se vuelve, qué se clava y en qué orden, qué flecha (tipo del reparto, rótulo y fuente), qué acta se llena y qué sello cae, qué recortes flotan, dónde entra el gato o el cuervo y cuántos segundos de **respiro de montaje** (sin voz, cortado en una pausa que ya existe: no pide toma nueva) se suman (DIRECCION_EXPEDIENTE §12). Lo que está en pantalla no se lee en voz alta. **Regla del Escribano para los rótulos sin voz**, que en el corcho vale para las flechas y las actas: entran solo en una pausa que alcance para leerlos (unos 17 caracteres por segundo), y **no entran más de dos rótulos nuevos a la vez** (DIRECCION_EXPEDIENTE §8); el resto es tablero quieto.

## El expediente del Ep. 1

**Qué es.** El corcho de la serie aparece por primera vez al final del gancho (ESC 0) y ya no se va: es el lugar al que el video vuelve después de explicar cada situación. Reemplaza a la mesa de madera como «tablero que acumula» (CLAUDE §8); la pizarra de tiza, el mapa, la línea de tiempo y el corte de la mina siguen siendo los lugares de afuera, donde se explica.

**Cómo se usa** (DIRECCION_EXPEDIENTE §1): (1) se está en el corcho; (2) la cámara entra, `pesado`, en una foto o un papel clavado, y la escena sigue afuera con sus imágenes de siempre; (3) vuelve, `solemne`, y la pieza explicada queda clavada con su flecha y su rótulo; (4) al cerrar cada sección (ESC 2, 5, 8 y 10), el corcho completo de la sección, quieto. Nada se despega: lo resuelto se marca (sello, tachado del corrector).

**El tablero** (propuesta de composición, en tercios, con luz de lámpara de arriba a la izquierda):

| Zona | Qué va | Desde |
|---|---|---|
| Arriba, al centro | la ficha de la pregunta, `¿QUIÉN PODÍA PARARLO?` | ESC 0 |
| Izquierda | la Corona y los cargos: el rey (silueta), Cañete, los virreyes (Castelldosrius, Amat, Guirior, Pezuela), los visitadores | ESC 2 |
| Centro | Huancavelica: la foto del lugar, Ulloa, Vega, los veedores, Holgado, Mesía, Aguirre, Alasta | ESC 0 |
| Derecha | abajo de todo: los corregidores, los caciques y curas, los jueces de residencia, las notas de los indios del tributo y de los mitayos, Aponte, Guamán Poma, Túpac Amaru II | ESC 2 y 4 |
| Abajo, a la izquierda | la cartulina de la **pirámide del botín** (se arma de la ESC 2 a la 5 y se vuelve el pliego de la ESC 9) y el «Discurso» de 1749 | ESC 1 y 2 |
| Borde derecho | vacío a propósito, con una tira `1822 →`: ahí sigue el Ep. 2 (el corcho acumula) | ESC 10 |

Detrás de la zona de lectura de cada vuelta, el corcho va más liso y más oscuro (DIRECCION_EXPEDIENTE §13). Las once flechas tienen forma y color fijos (`laboratorio/.../INFORME.md` §2); en este episodio se usan ocho: dinero, cargo, protección, denuncia, deuda (las demandas contra Amat y el pagaré que sale del tablero en la ESC 10), parentesco o negocio, castigo y flujo. Ninguna es de contrato, despojo ni favor. Cada flecha **hierve al dibujarse** y queda quieta con su rótulo al lado; punteada = no pasó; tachada = se deshizo o el castigo faltó. Los rótulos son los de `reparto.json`, en mayúsculas, de 22 caracteres o menos.

**Personas y fotos.** Lo que la voz nombra va como foto con chinche o con clip (desde el medallón o la silueta, por programación, §5); los colectivos van como nota de papel sin cara; lo que solo está en pantalla va como ficha chica o recorte. Las personas indígenas, los mitayos y Túpac Amaru II van siempre como siluetas de pie o notas, nunca con precio ni etiqueta sobre la persona, y lejos de cualquier cameo.

**Rostros disponibles (actualizado en la pasada de fe).** Desde el 1 de diciembre hay medallones redibujados con Higgsfield desde retratos de dominio público de Ulloa, Jorge Juan, Amat, Castelldosrius, Guirior, Pezuela y La Serna (`fuentes.md`, «Rostros del expediente»; licencia de las salidas de Higgsfield [VERIFICAR]; los de Castelldosrius y Guirior, además, con la foto en CC BY-SA [VERIFICAR]). Donde este guion dice «silueta» o «[VERIFICAR retrato]» para esas personas, la foto sale del medallón por programación; si la licencia no se confirma antes del render, vuelve la silueta. **Excepción decidida por Gerson (B5):** Castelldosrius lleva la cadena y los lentes sobre su **silueta**. Vega, Mesía, Holgado, Aguirre, Alasta, Areche, Escobedo y los veedores siguen en silueta propia.

**Quiroz, con nombre y cara** (§14). A veces se dice su nombre completo y se muestra su medallón (`medallon-quiroz-b.png`), siempre **fuera** del corcho, en el carril de abajo: ESC 1 (primera mención, ficha `ALFONSO W. QUIROZ · HISTORIADOR`), ESC 8 (la voz dice «Alfonso Quiroz» antes de la respuesta a la pregunta) y ESC 9 («Por eso Quiroz no buscó condenas»).

**RECREACIÓN** (§14). Todo documento generado con IA que lleva encima un texto real lleva, en una esquina, el rótulo chico `RECREACIÓN` en tinta: el manuscrito del «Discurso» (ESC 1, 2 y 7), la copia de Areche (ESC 7), el impreso de *Noticias secretas de América* (ESC 10) y la portada reconstruida de la *Nueva corónica* si se usa en lugar del folio (ESC 4). No lo llevan las fichas, tarjetas y actas (son la gramática del expediente, no documentos de época) ni la entrada del *Diccionario de autoridades*, que es tipografía propia sobre texto transcrito.

**La exageración: cadena de oro y lentes oscuros** (§11 y §14). Va sobre cada persona que robó mucho y a la que la fuente da por responsable, y crece con el monto. La medida es la columna I del cuadro 1.1 (Q, p. 124: el premio, «en base a la riqueza total documentada del virrey») y la frase de Quiroz sobre «los virreyes que amasaron las mayores ganancias privadas», que nombra a Castelldosrius, Amat y Pezuela (p. 123):

| Persona | Monto y fuente | Exageración | Dónde |
|---|---|---|---|
| Castelldosrius | premio de 0,4 millones de pesos al año (p. 124), el más alto del episodio; el 25 % de unos 3 millones (p. 94) | cadena grande y **dos pares** de lentes, sobre su silueta (B5) | ESC 3 |
| Amat | premio de 0,3 millones al año (p. 124); «múltiples corruptelas» (p. 106); de los que más amasaron (p. 123) | cadena grande y un par de lentes | ESC 8, con el campo «Cuánto» del acta |
| Pezuela | premio de 0,3 millones al año (p. 124); «venalidad» (p. 121); de los que más amasaron (p. 123) | cadena grande y un par de lentes | ESC 10, con su sello |

Nunca sobre los colectivos (corregidores, mineros, veedores: son notas sin cara), sobre los denunciantes ni sobre quien solo fue acusado (Ulloa). **Vega va sin cadena ni lentes** (Gerson, §15, 1 de diciembre de 2026): sus más de 30 000 pesos al año (p. 85) son la versión de Ulloa, y la exageración va solo donde Quiroz respalda la responsabilidad con su voz.

**Actas** (DIRECCION_EXPEDIENTE §3). Cuatro completas, que se llenan campo por campo y se sellan: **Castelldosrius** (ESC 3, `SEPARADO DEL CARGO`), **Amat** (ESC 8, `SIN PENA REGISTRADA`), **Vega** (abierta vacía en la ESC 0, llena y sellada en la ESC 8, `SIN PENA REGISTRADA`) y **Ulloa** (B6: acta de denunciante, abierta en la ESC 1, llenada en las tres vueltas de la ESC 6 y en la ESC 8, con su sello `ACUSADO` de la ESC 0 y, al cierre del episodio, el sello **`CONTINÚA`**, porque sigue en el Ep. 2: ver «El acta de Ulloa», abajo). Las demás personas reciben solo el sello sobre su ficha: Cañete `MURIÓ ANTES DE LLEGAR`, Alasta `PRESO (POR AYUDAR A ULLOA)`, Túpac Amaru II `EJECUTADO`, Guirior `ABSUELTO`, Pezuela `DEPUESTO`; y los colectivos, en su nota: los veedores `SIN PENA REGISTRADA`, los tres empleados de la mina `PRESOS Y SIN BIENES`, el oficial del Consulado de 1711 `PERDIÓ SU PUESTO`. **Ningún sello dice «IMPUNE»**: las tres faltas de pena de este episodio son lectura nuestra por ausencia en el libro (base `INF` del reparto), y el sello `SIN PENA REGISTRADA` se distingue de `IMPUNE` (§13).

**El acta de Ulloa** (B6, decidido por Gerson: «Ulloa con acta completa, con todo lo que diga la literatura»). Es el acta de un **denunciante**: los campos cambian de nombre donde el de la plantilla diría algo falso («cuánto robó», «a quién perjudicó»). Todo sale de Quiroz; las páginas 59 a 104 vienen del expediente del 21 de noviembre (`../000-quiroz/diseno/expediente-ep1-colonia.md`, §3.3, §6 y §7, cotejado entonces con el texto extraído del libro) y de `fuentes.md`, porque la parte 1 del libro no está hoy en el repositorio. Se llena por tandas de no más de dos campos, cada una en una vuelta al corcho donde la voz ya dijo el hecho:

| Campo | En pantalla | Entra | Fuente |
|---|---|---|---|
| Foto | `medallon-ulloa.png` recortado a foto con clip, con el sello rojo `ACUSADO` de la ESC 0 | ESC 1, vuelta | Q, p. 88 |
| Nombre, cargo y años | `ANTONIO DE ULLOA (1716-1795) · MARINO Y HOMBRE DE CIENCIA · GOBERNADOR DE HUANCAVELICA Y SUPERINTENDENTE DE SU MINA, 1758-1764` | ESC 1, vuelta | Q, p. 59 y n. 1; p. 60; p. 72 |
| Papel | `DENUNCIANTE` | ESC 1, vuelta | DIRECCION §2 |
| Qué hizo (1) | `CON JORGE JUAN, ESCRIBIÓ EL «DISCURSO» SECRETO DE 1749` | ESC 1, vuelta | Q, p. 60; p. 72 |
| Qué hizo (2) | `EN HUANCAVELICA DENUNCIÓ AL INTERINO VEGA, PROHIBIÓ LOS REGALOS DE LOS MINEROS AL GOBERNADOR Y ENCARCELÓ A LOS VEEDORES (1760)` | ESC 6, vuelta 1 | Q, p. 85; p. 86; p. 87 |
| A quién enfrentó | `AL INTERINO VEGA · A LOS VEEDORES · AL CLÉRIGO AGUIRRE · AL OIDOR MESÍA` y, en la vuelta 2, `· AL FISCAL HOLGADO · AL VIRREY AMAT` | ESC 6, vueltas 1 y 2 | Q, pp. 85-88 |
| Lo que no pagó (en lugar de «cuánto») | `SE NEGÓ A PAGARLE AL VIRREY UN SOBORNO DE 10 000 PESOS, SEGÚN ULLOA` | ESC 6, vuelta 2 | Q, p. 88 y n. 68 |
| Lo acusaron | `EL FISCAL HOLGADO Y EL VIRREY AMAT, DE «LOS MISMOS DELITOS DE CORRUPCIÓN QUE ÉL HABÍA DENUNCIADO»` | ESC 6, vuelta 2 | Q, p. 88 |
| A quién perjudicaron | `A ÉL: SUS ENEMIGOS «MINARON POR COMPLETO» SU AUTORIDAD · A SU FIADOR, JUAN DE ALASTA: PRESO EN VENGANZA` | ESC 6, vuelta 3 | Q, p. 88; p. 90 |
| Qué le pasó | `PIDIÓ UNA Y OTRA VEZ QUE LO RELEVARAN · EN 1764 DEJÓ EL PERÚ: LO MANDARON A CUBA Y DESPUÉS A LUISIANA` | ESC 6, vuelta 3 | Q, p. 60, n. 1; p. 84; p. 90 |
| Sentencia | `SENTENCIA DE SU RESIDENCIA: NO CONSTA EN EL LIBRO` | ESC 8, con «Ulloa perdió» | Q, p. 88 y la ausencia en pp. 83-127 [INF] |
| Sellos | `ACUSADO` (rojo, desde la ESC 0) y **`CONTINÚA`** (tinta, ESC 10: Ulloa y Jorge Juan vuelven en el Ep. 2 con las *Noticias secretas*) | ESC 0 y ESC 10 | Q, p. 88; `../002-saqueo-patriota/guion-v4.md` |
| Fuente | `Q, PP. 59-62, 72, 84-90` | ESC 6, vuelta 3 | — |

Quedan **fuera del acta** (están en otra pieza o no caben): el «Discurso» como texto fundador (es la cita de Quiroz de la ESC 1), el debate de los historiadores (las tarjetas R1, clavadas junto a su foto en la ESC 6) y el derrumbe de 1786 (nota y tarjeta propias, unidas a su foto con hilo en la ESC 8). Lo que la literatura dice y este guion no usa, con página, está en `revision_manuscrito_v3_fe.md`.

**Respiros.** El gato aparece **una vez**, con su sorpresa (ESC 0, el interino que ganaba 150 veces lo de un trabajador); el cuervo **una vez** (ESC 5, se lleva la plata piña). Los dos en respiros, lejos de la mita, de Alasta, de Túpac Amaru II y de las notas de los indios. Gerson pidió mascotas más presentes en toda la serie (§14), pero antes de fijar cuántas quiere ver un ejemplo de unos 15 s recortado de un video ya hecho: hasta entonces, este episodio se queda con una aparición de cada uno.

**Las cuatro secciones**, cada una cierra con un «entonces» y con el corcho completo:
- I · El abuso tiene historia (ESC 0 a 2). Se abre el expediente.
- II · Cómo se sacaba (ESC 3 a 5).
- III · Quién pagó (ESC 6 a 8). Responde la pregunta central y sella las actas.
- IV · Cuánto, y qué quedó (ESC 9 y 10). El corcho queda abierto hacia el Ep. 2.

**Encadenamiento** (prueba de «pero» y «por eso», `direccion-historia` §2.2):

```
ESC 0   Ulloa llega a limpiar una mina y en menos de seis años el acusado es él. Se abre el expediente.
        → PERO no era la primera vez que Ulloa denunciaba algo así:
ESC 1   Dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo.
        → PERO el abuso no había empezado con ellos:
ESC 2   El rey vendía los cargos para pagar sus guerras; el que compraba también vendía.
        → POR ESO el que llegaba con un cargo venía a sacar de él:
ESC 3   Un virrey llega endeudado, cobra la cuarta parte del contrabando, y es de los pocos sancionados.
        → PERO lo del virrey era de lo más chico; lo grueso se sacaba abajo:
ESC 4   El corregidor exprime a los indios, y al final compra al juez.
        → PERO no solo se exprimía a los indios; también al rey, en su mina:
ESC 5   El mercurio del rey terminaba haciendo plata sin impuesto para otros.
        → POR ESO Ulloa llegó a encarcelar:
ESC 6   Encarcela a los vigilantes de la mina, lo acusan de lo mismo, y pierde.
        → PERO la Corona igual quiso reformar:
ESC 7   Reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo.
        → PERO a los que abusaban casi nunca los castigaron:
ESC 8   El virrey que acusó a Ulloa queda sin pena registrada; la mina que Ulloa entregó se viene abajo; la corrupción venció.
        → POR ESO Quiroz no buscó condenas: sacó la cuenta.
ESC 9   Costaba el equivalente a entre tres y seis de cada diez pesos del gasto.
        → PERO la colonia se acaba, y su sistema no:
ESC 10  La república hereda los préstamos, los caudillos y un informe que se lee en Londres. El expediente sigue abierto.
```

**Curva de intensidad** (la de `escenas.json` del A2): `3 · 1 · 3 · 3 · 4 · 3 · 5 · 4 · 3 · 3 · 1`. La v3 no la cambia: la ESC 8 crece en voz, pero sigue siendo el balance quieto después de los dos picos; los respiros del corcho y de los cameos bajan la tensión dentro de cada escena, no la curva.

**La secuencia propia del tema:** el camino del mercurio (ESC 5), igual que en el A2. La gota de mercurio sigue siendo la firma (ficha de apertura, la palabra *premio* y la tarjeta final).

**Dónde manda cada bloque.** El bloque **Imagen** de las escenas que no cambian de voz viene del A2 y sigue valiendo para lo de afuera; donde dice «la pirámide» o «la mesa», manda el bloque **Expediente** (la pirámide es una cartulina del corcho).

**El tablero que acumula:** el corcho. La pirámide del botín ya no es una pieza de la pizarra: es una cartulina clavada en el corcho, que se arma de arriba abajo entre la ESC 2 y la ESC 5 y, en la ESC 9, es la puerta por la que se entra al pliego del cuadro de Quiroz.

---

## ESC 0 — Gancho: Huancavelica, 1758

Cumple lo que siembra el puente del Prólogo: Huancavelica, 1758, Ulloa, «Intentó limpiarla. Y perdió.».

**Cambio:** de «llega un gobierno nuevo» a «el que llegó a limpiar es el acusado, y se abre un expediente para saber qué le pasó a cada uno».

**VO:**
Huancavelica, mil setecientos cincuenta y ocho. [PAUSA 0,6s] Antonio de Ulloa llega a gobernar este pueblo y su mina, e intenta limpiarla. [PAUSA 0,6s] En menos de seis años, el acusado es él. [PAUSA 1,2s]

Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo? [PAUSA 1,5s]

Ulloa era marino y hombre de ciencia, y la mina era la única fuente importante de mercurio en América. [PAUSA 0,6s] A ese metal también se le llamaba azogue, y era fundamental para refinar la plata. [PAUSA 1,2s]

Hasta que llegó Ulloa, mandaba un gobernador interino, es decir, provisional, y ese interino tenía que entregarle las cuentas. No se las entregó: ni las del tesoro, ni las de los mineros, ni las del mercurio. [PAUSA 1s]

Según Ulloa, el interino había ganado por medios ilícitos más de treinta mil pesos al año. [PAUSA 0,8s] Un trabajador libre de la mina recibía unos doscientos. [PAUSA 1,5s]

Para responder esa pregunta, aquí se abre un expediente. [PAUSA 0,5s] De cada persona de esta historia vamos a anotar qué hizo, a quién perjudicó y qué le pasó. [PAUSA 1,5s]

**Voz v3:** toma nueva de s00 (12 frases; el A2 tenía 10). **Se regraba (B1, aprobada por Gerson el 1 de diciembre de 2026, §15)**: el giro y la pregunta van al principio, como los propone la v3. Con la aprobación entra también la frase 11 que el Escribano había dejado propuesta (M20 de `revision_manuscrito_v3_fe.md`): un expediente se abre sobre un caso, no sobre una pregunta.

| # | Frase | Marca |
|---|---|---|
| 1 | «Huancavelica, mil setecientos cincuenta y ocho.» | CAMBIA (antes: «…noviembre de mil setecientos cincuenta y ocho.») |
| 2 | «Antonio de Ulloa llega a gobernar este pueblo y su mina, e intenta limpiarla.» | CAMBIA (el giro pasa al principio; antes, «…su mina, la única fuente importante de mercurio en América.» y, a los 40 s, «Ulloa intentó limpiar esa mina.») |
| 3 | «En menos de seis años, el acusado es él.» | CAMBIA (antes, a los 43 s y en pasado: «…el acusado era él.») |
| 4 | «Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo?» | CAMBIA de lugar (de los 47 s a unos 10 s); texto igual; pausa de 2 a 1,5 s |
| 5 | «Ulloa era marino y hombre de ciencia, y la mina era la única fuente importante de mercurio en América.» | NUEVA (recoge lo que salió de la frase 2) |
| 6 | «A ese metal también se le llamaba azogue, y era fundamental para refinar la plata.» | IGUAL |
| 7 | «Hasta que llegó Ulloa, mandaba un gobernador interino, es decir, provisional, y ese interino tenía que entregarle las cuentas.» | CAMBIA (antes: «Hasta entonces mandaba…»: el «entonces» ya no tiene a qué volver) |
| 8 | «No se las entregó: ni las del tesoro, ni las de los mineros, ni las del mercurio.» | IGUAL |
| 9 | «Según Ulloa, el interino había ganado por medios ilícitos más de treinta mil pesos al año.» | IGUAL |
| 10 | «Un trabajador libre de la mina recibía unos doscientos.» | IGUAL |
| 11 | «Para responder esa pregunta, aquí se abre un expediente.» | NUEVA (texto del Escribano, M20, aplicado al aprobarse B1) |
| 12 | «De cada persona de esta historia vamos a anotar qué hizo, a quién perjudicó y qué le pasó.» | NUEVA |

Salen de esta toma «Ulloa intentó limpiar esa mina.» y «En menos de seis años, el acusado era él.» (ahora son las frases 2 y 3).

**Imagen:**
- Abren las pruebas de imprenta del libro (gramática de la serie), en la página del capítulo 1, un segundo: el corrector subraya en rojo `1750-1820`.
- «Huancavelica, mil setecientos cincuenta y ocho»: zoom del mapa, de Sudamérica a los Andes centrales, `pesado` (DIRECCION §2.7), hasta un punto rojo. Ficha a máquina: `HUANCAVELICA · 4 DE NOVIEMBRE DE 1758`. La voz ya no dice «noviembre»: la fecha exacta queda en la ficha.
- «Antonio de Ulloa»: su foto de expediente, recortada por programación desde su medallón (`medallon-ulloa.png`, redibujo del retrato póstumo de Cortés y Aguilar, dominio público; si la licencia de Higgsfield no se confirma, la silueta de marino `medallon-silueta-marino.png`), entra `solemne`. Ficha: `ANTONIO DE ULLOA (1716-1795) · GOBERNADOR Y SUPERINTENDENTE DE LA MINA`.
- «e intenta limpiarla»: una gota de mercurio sobre la foto del lugar se limpia de polvo.
- «el acusado es él»: el sello rojo `ACUSADO` cae sobre la foto de Ulloa, `tenso`, sin rebote (es la yuxtaposición del episodio; se declara en `escenas.json`). Al lado, levita el recorte de un **reloj de bolsillo** (§11, objeto de la época) con la tira `EN MENOS DE 6 AÑOS`. Quietud de 1,2 s. La ficha del giro del A2 (`1758 · LLEGA A LIMPIAR LA MINA` / `ANTES DE 1764 · EL ACUSADO ES ÉL`) sale: ahora lo dice la voz en los primeros 8 s.
- La pregunta se escribe en la pizarra de tiza, quieta, una sola línea: `¿QUIÉN PODÍA PARARLO?`. Con ella entra la primera nota de música.
- «marino y hombre de ciencia… mercurio en América»: ficha `A UNOS 3600 METROS DE ALTURA · LA ÚNICA FUENTE IMPORTANTE DE MERCURIO EN AMÉRICA`. Recorte de una **badana de azogue** (bolsa de cuero; ver «Recursos que faltan») que levita junto al punto del mapa.
- «azogue… refinar la plata»: la gota cae, se aplasta y vuelve (líquido, `impacto` 0,12). Rótulo: `AZOGUE = MERCURIO`. Una flecha fina va de la gota a una barra de plata: `INSUMO FUNDAMENTAL PARA REFINAR LA PLATA`.
- «un gobernador interino»: silueta sin rasgos (no hay retrato) con la ficha `PABLO DE LA VEGA Y BÁRCENA · GOBERNADOR INTERINO · 1755-1758`.
- «No se las entregó»: tres libros de cuentas con lomo rotulado, `TESORERÍA`, `GREMIO DE MINEROS`, `AZOGUE`, llegan uno por uno al escritorio de Ulloa… y quedan como contornos vacíos. Brilla solo el que la voz nombra.
- «treinta mil pesos»: una columna de monedas sube `pesado` hasta `MÁS DE 30 000 PESOS AL AÑO · SEGÚN ULLOA`, con «según Ulloa» al mismo tamaño que la cifra. Ficha chica: `PESO DE OCHO REALES`.
- «doscientos»: al lado, una pila mínima, `TRABAJADOR LIBRE DE LA MINA · UNOS 200 PESOS AL AÑO`. El corrector traza la llave roja entre las dos columnas: `MÁS DE 150 VECES` (en letra chica: `CÁLCULO NUESTRO: 30 000 ÷ 200`). Las referencias de sueldo del A2 (`OFICIAL DE CAJA REAL · 400 PESOS AL AÑO`, `OIDOR DE LIMA · 4000 A 5000 PESOS AL AÑO`) entran solo si el respiro de abajo llega a 4 s; si no, salen.
- **La sorpresa del gato** (ver Expediente): corte seco de 1,4 s justo después de la llave, y corte seco de vuelta a las dos columnas.
- «aquí se abre un expediente»: el corcho, por primera vez (ver Expediente).

**Expediente:**
- **Dónde se abre el corcho.** Con «aquí se abre un expediente». Hasta entonces la escena va afuera (mapa, libros, columnas). Corte `natural` a un plano del corcho **vacío**, quieto 0,8 s: marco de madera, luz de lámpara, chinches en una cajita en el borde. Es la primera vez en la serie; se mira quieto antes de que caiga nada.
- **Qué se clava, en este orden** (cada pieza cae, se pasa de tamaño y vuelve, y la chinche la clava con su golpe; `tenso`):
  1. la ficha de la pregunta, arriba al centro: `¿QUIÉN PODÍA PARARLO?`, a máquina, con la gota de mercurio dibujada al lado;
  2. la foto del lugar, `HUANCAVELICA · 1758` (instantánea con chinche; la imagen de la boca de la mina del A2), al centro;
  3. la foto de Ulloa, con su sello `ACUSADO` ya puesto, y debajo la cartulina con su nombre;
  4. la silueta de Vega, con su cartulina `VEGA Y BÁRCENA · INTERINO`.
- **Hilo y flecha.** El hilo rojo se tiende de Vega a la foto de Huancavelica (culpa: une al implicado con el lugar). Con «qué hizo», la primera flecha de la serie, **denuncia** (cinta rayada, tinta negra), de Ulloa a Vega: `LO DENUNCIA` (Q, p. 85 y n. 59). El rótulo dice la relación y no la cifra: con `+30 000 PESOS AL AÑO` encima, la primera flecha que aprende el espectador se leía como un pago de Ulloa a Vega; la cifra ya está en la columna de afuera y vuelve en el acta de Vega (ESC 8). Es el ejemplo con que el espectador aprende a leer una flecha: el trazo avanza, hierve, la punta llega, el rótulo se apoya al lado.
- **El acta vacía.** Con «qué hizo, a quién perjudicó y qué le pasó», un acta en blanco sobre carpeta de manila se clava junto a Vega: se encienden de a uno, con cada palabra de la voz, los tres campos `QUÉ HIZO` · `A QUIÉN PERJUDICÓ` · `QUÉ LE PASÓ`. El último queda con una raya, `QUÉ LE PASÓ: —`, sin sello: el bucle que se cierra en la ESC 8.
- **Cameo: la sorpresa del gato** (DIRECCION_EXPEDIENTE §4; la muestra 18g del laboratorio, aprobada). Después de la llave `MÁS DE 150 VECES`: corte seco a fondo **ocre** plano de la paleta (B4, aprobado por Gerson; el fondo ocre lo fijó Gerson para toda la serie el 1 de diciembre, §15: contrasta con el azul del gato y no compite con el rojo de la culpa ni con los colores de las flechas), el gato azul con los ojos ocre al doble y la boca abierta, 1,4 s, golpe y campana en el cuadro del corte; corte seco de vuelta. Va aquí porque es el primer robo del episodio y el que más asombra por su escala humana (150 sueldos de un trabajador en un año). No hay víctima en pantalla: las dos columnas son de monedas, y el trabajador es una pila, no una persona. Es el único gato del episodio.
- **Recortes:** el reloj de bolsillo (giro), la badana de azogue (mercurio). Los dos se pegan en el corcho al abrirse, al lado de Ulloa y de Huancavelica.
- **Respiros de montaje nuevos:** 1,5 s para la sorpresa (se corta en la pausa de 1,5 s después de «unos doscientos», que pasa a unos 3 s); 3,5 s al final, con el corcho quieto y el acta vacía a la vista. **Total: +5 s.**

**Sonido:** viento de altura y un goteo seco, sin música, hasta la pregunta; con «¿quién podía pararlo?» entra la primera nota, baja, y se queda presente y contenida. En la sorpresa del gato, golpe y campana en el cuadro del corte, y el silencio de la música durante el 1,4 s del fondo ocre. En el corcho: el golpe de cada chinche (uno por pieza, nunca dos en el mismo cuadro), el roce del hilo que se tensa y la pluma de la flecha.

**Fuente:** Q, p. 59 (1757, Huancavelica, ~3 600 m, la única fuente americana importante de mercurio, «un insumo fundamental… para refinar la plata», noviembre de 1758) y n. 1 (4 de noviembre de 1758); p. 85 y n. 59 (Vega, interino 1755-1758, los tres ramos de cuentas, más de 30 000 pesos al año según Ulloa, sueldos de 4 000-5 000, 400 y ~200); p. 88 (lo acusan de los mismos delitos); p. 84 (deja el Perú en 1764); p. 72 (la frase de la pregunta); p. 124, nota a (el peso de ocho reales). `MÁS DE 150 VECES` es cálculo nuestro. Las frases 11 y 12 no traen dato: presentan el corcho.

---

## ESC 1 — El informe secreto

**Cambio:** de «la colonia era un orden» a «dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo».

**VO:**
No era la primera vez que Ulloa denunciaba algo así. [PAUSA 0,6s] En mil setecientos treinta y cinco, el rey lo mandó a Quito con otro joven marino, Jorge Juan. [PAUSA 0,5s] Iban a ayudar a unos científicos franceses a medir la forma de la Tierra. [PAUSA 0,4s] Pero llevaban además una orden aparte: informar al rey sobre los lugares y su gente. [PAUSA 1,2s]

En mil setecientos cuarenta y nueve escribieron un informe secreto para los ministros de la Corona. Hacia el final, lo dijeron en una línea: [PAUSA 0,5s] «Empieza el abuso del Perú desde aquellos que debieran corregirlo». [PAUSA 1,5s]

Hablaban del virrey, que gobernaba en nombre del rey, coludido con los grupos de poder de aquí. [PAUSA 0,6s] Para Quiroz, ese informe puede considerarse un texto fundador de la tradición anticorrupción. [PAUSA 1s]

Antes de volver a Huancavelica, hay que ver cómo funcionaba ese abuso por dentro: ahí está por qué Ulloa perdió. [PAUSA 1s]
<!-- re-promesa (revisión A2, 1 de diciembre de 2026): recuerda la pregunta del gancho antes de cuatro escenas de mecanismo; ver revision_A2_2026-12-01.md -->

**Voz v3:** sin cambios: se conserva `voz/s01.mp3` del A2 (10 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- «mil setecientos treinta y cinco»: línea de tiempo horizontal, la primera del episodio, que recorre `natural` de 1758 hacia atrás, a 1735; un tic por década. Ficha: `1735 · ENCARGO DEL REY FELIPE V`. Medallones de Ulloa y Jorge Juan (`medallon-ulloa.png`, `medallon-jorge-juan.png`; licencia de Higgsfield [VERIFICAR]), con `ULLOA, 19 AÑOS · JUAN, 22 AÑOS`.
- «medir la forma de la Tierra»: en el mapa, un arco de meridiano cerca de Quito, trazado en tiza.
- «una orden aparte»: un segundo sobre, lacrado, se separa del primero, `ligero`. Rótulo: `INSTRUCCIONES SEPARADAS · 22 DE ABRIL DE 1735`. Es el objeto que importa: brilla él y se apaga el arco.
- En la pausa después de «su gente», sin voz: la ruta, en el mapa, recorre `pesado` Quito, Lima, Cartagena, Panamá y los puertos de Chile; cada lugar se enciende cuando la línea pasa. Rótulo: `1736-1744`. Al terminar, la cámara se abre y la ruta queda entera.
- Sin voz, después de la ruta (recorte R4: salió de la voz), en un respiro de montaje de unos 5,5 s cortado en la misma pausa: un barco pequeño en el Atlántico; los papeles caen al agua y se hunden despacio (`ligero`, sin bucle visible). Ficha: `OCTUBRE DE 1744 · REGRESAN EN BARCOS SEPARADOS`; después, sola, `ANTES DE SER CAPTURADO, ULLOA ECHA AL MAR SUS PAPELES` (Q, p. 65: «Antes de ser aprehendido»; la ficha anterior decía que los echó después de la captura). Si el respiro no se corta, la ficha sale y quedan el barco y los papeles.
- «un informe secreto»: el manuscrito, con su título real abreviado: `«DISCURSO Y REFLEXIONES POLÍTICAS…» · 1749`, y en la esquina el rótulo chico `RECREACIÓN` (es una portada generada, no el folio). Con la cita, la cámara se acerca `solemne` a una sola línea que se escribe a pluma, legible: «Empieza el abuso del Perú desde aquellos que debieran corregirlo». El corrector la subraya en rojo. Quietud de 1,5 s.
- «Hablaban del virrey»: debajo de la cita, una corona (el rey, lejos, en Madrid) y un sillón con la ficha `VIRREY`, unido por una línea roja a un grupo de siluetas `GRUPOS DE PODER LOCALES`. Es el piso de arriba de la pirámide del botín, que empieza aquí.
- «Para Quiroz» (A2): su medallón (`medallon-quiroz-b.png`, el del Prólogo) y la ficha `ALFONSO W. QUIROZ · HISTORIADOR` / `HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)` en el carril de abajo: es su primera mención en el episodio, y quien no vio el Prólogo no sabe quién es.
- «un texto fundador»: la cita de Quiroz en una tarjeta, con su página.
- «Antes de volver a Huancavelica» (A2): la mesa queda quieta, con todo lo dicho a la vista; la frase recuerda la promesa del gancho.
- Sin voz, al cerrar la escena (recorte R2: salió de la voz), en un respiro de montaje de unos 7 s: la entrada del *Diccionario de autoridades* en tipografía de época, completa como la transcribe Quiroz (p. 76, n. 39), como textura; se leen solo dos líneas, de a una: la definición, «mala costumbre, o abuso, introducido contra la ley», y la última, «corruptela de algunos Corregidores», que el corrector subraya. Ficha: `DICCIONARIO DE LA REAL ACADEMIA · 1729`. La palabra queda escrita en la pizarra de tiza. Si el respiro no se corta, sale la entrada y queda solo la palabra en la pizarra.

**Expediente:**
- **Salida.** Con «No era la primera vez que Ulloa denunciaba algo así», la cámara entra `pesado` (1,2 s, escala logarítmica) en la foto de Ulloa clavada en la ESC 0, y la foto se vuelve la línea de tiempo de 1758 hacia atrás. Toda la escena sigue afuera, como en el A2 (línea de tiempo, arco de meridiano, sobres, ruta, barco, manuscrito).
- **Vuelta.** Con «Antes de volver a Huancavelica» (la re-promesa del A2 ahora es literal: se vuelve al corcho), `solemne`. Se clavan, de a uno:
  1. la foto de Jorge Juan (silueta sin rasgos, ver Recursos), al lado de Ulloa, y la flecha **parentesco o negocio** (doble, sin dirección, siena) entre los dos: `COAUTORES, 1749` (Q, p. 60; p. 72);
  2. el manuscrito del «Discurso», como documento clavado abajo a la izquierda, con la línea de la cita subrayada por el corrector y su rótulo `RECREACIÓN`;
  3. **el acta de Ulloa** (B6), clavada bajo su foto: se encienden el nombre con el cargo y los años (ya leídos en su ficha de la ESC 0), el papel `DENUNCIANTE` y el primer «qué hizo», `CON JORGE JUAN, ESCRIBIÓ EL «DISCURSO» SECRETO DE 1749`. Los demás campos quedan en blanco: se llenan en la ESC 6.
- **Respiro R2 dentro del corcho.** La entrada de *corruptela* (*Diccionario de autoridades*, 1729) ya no va a la pizarra: se clava como nota de cartulina debajo del «Discurso», con sus dos líneas («mala costumbre, o abuso, introducido contra la ley» y «corruptela de algunos Corregidores», que el corrector subraya). Es la palabra que vuelve en la ESC 8, en la voz («múltiples corruptelas»).
- La ficha de Quiroz del A2 se queda en el carril de abajo, **fuera** del corcho: el corcho es para investigados, y Quiroz es quien investiga.
- **Recortes:** pluma de ganso y tintero (el informe) y sello de lacre (las instrucciones separadas, lacradas), que levitan al lado del manuscrito mientras está afuera y se pegan al clavarse.
- **Sin cameo.**
- **Respiros de montaje nuevos:** +3 s en la vuelta y +2,5 s para el acta de Ulloa (unos 55 caracteres nuevos; el resto ya se leyó en su ficha) (el R2 de 7 s ya existía y pasa al corcho). **Total: +5,5 s.**

**Sonido:** la pluma en la cita; el agua en los papeles al mar; un tic por cada lugar de la ruta.

**Fuente:** Q, p. 60 («No era la primera vez», 1736-1744, Lima, Quito, Cartagena, Panamá y los puertos de Chile, escrito en 1748-1749); pp. 63-64 y n. 7 (1735, la misión, Felipe V, las edades, el meridiano, las «instrucciones separadas»); p. 65 (octubre de 1744, barcos separados, captura y papeles por la borda); p. 72 y n. 30 (la cita y «la colusión de la más alta autoridad, el virrey, con los grupos de intereses locales»); p. 62 («puede considerársele como un texto fundador…»); p. 76, n. 39 (la entrada de corruptela de 1729).

---

## ESC 2 — Cargos en venta

**Cambio:** de «el rey nombraba a sus funcionarios» a «el rey les vendía el cargo para pagar sus guerras».

**VO:**
Pero el abuso que denunciaban venía de mucho antes. [PAUSA 0,5s] Según Ulloa y Juan, desde mil seiscientos treinta y tres el rey vendía en el Perú los puestos de su tesoro. [PAUSA 0,4s] Después sumó otros más altos, hasta el de juez. [PAUSA 0,4s] Los compradores eran sobre todo criollos ricos, nacidos aquí. [PAUSA 0,6s] A eso se le llamaba un cargo venal: un cargo que se pagaba para obtenerlo. [PAUSA 1,2s]

Según Quiroz, el rey los vendía para pagar sus guerras en Europa sin cobrarles más impuestos a las élites de aquí. [PAUSA 1,2s]

Se llegó a vender hasta el cargo de virrey: el conde de Cañete lo compró por doscientos cincuenta mil pesos. [PAUSA 0,4s] Murió antes de llegar a Lima. [PAUSA 1s] Según Quiroz, una carta anónima de esos años lo explicaba: el que compraba un cargo también vendía. [PAUSA 1s] Esa práctica se abolió recién en mil ochocientos doce. [PAUSA 1,2s]

Para lo que el virrey ganaba ilegalmente desde su puesto, Quiroz usa una palabra: su premio. [PAUSA 2,5s]

Entonces, el rey vendía los cargos, y el que pagaba por uno venía a sacar de él lo que había pagado. [PAUSA 2s]

**Voz v3:** sin cambios: se conserva `voz/s02.mp3` del A2 (12 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- «mil seiscientos treinta y tres»: la línea de tiempo de la ESC 1 sigue hacia atrás, ahora `pesado`, hasta 1633: más de un siglo antes de Ulloa, y se ve el largo. Un mostrador de remate; sobre él, una llave de caja real con su etiqueta de precio. Ficha: `1633 · VENTA DE CARGOS DE LAS CAJAS REALES`.
- «otros más altos»: suben al mostrador dos fichas más, `CORREGIDOR · 1678` y `OIDOR (JUEZ DE LA AUDIENCIA) · 1687`. Cada una brilla al llegar; la anterior se apaga.
- «cargo venal»: en la pizarra de tiza, `CARGO VENAL = CARGO QUE SE COMPRABA`. Queda escrito.
- «sus guerras en Europa»: en el mapa, una flecha de monedas cruza el Atlántico del Perú a España, y de ahí a pequeños cañones en Europa. La cita en pantalla, más chica: «sufragar el costo apremiante de las guerras en Europa y evitar cobrar mayores impuestos a las élites locales».
- «el conde de Cañete»: el sillón del virrey sube al mostrador con su precio, `250 000 PESOS · DÉCADA DE 1690`. Con «murió antes de llegar», el sillón se queda vacío (la voz ya lo dice: no va rótulo).
- «el que compraba un cargo también vendía»: frase escrita en la pizarra, sin comillas, con la referencia `CARTA ANÓNIMA · LIMA, 12 DE NOVIEMBRE DE 1660`.
- «mil ochocientos doce»: el mostrador se cierra; la línea de tiempo salta hasta 1812, el extremo derecho, y se ve que la venta duró casi dos siglos.
- **La palabra del episodio:** `premio`, a pantalla completa, quieta, durante la pausa de 2,5 s. Sobre la *o*, la gota de mercurio. Debajo, chico: `Q, P. 122`. Después, la palabra se encoge y se cuelga del sillón del virrey: es el piso de arriba de la pirámide.
- «Entonces»: el mostrador, la llave, el sillón y la palabra quedan juntos, con la flecha `PAGA → RECUPERA` en rojo (es culpa, no pérdida: el rojo apagado queda para las pérdidas).

**Expediente:**
- **Salida.** Con «Pero el abuso que denunciaban venía de mucho antes», la cámara entra en el «Discurso» clavado y sale a la línea de tiempo que va hacia 1633, como en el A2 (mostrador de remate, fichas de cargos, mapa con la flecha de monedas a Europa, sillón del virrey).
- **Vuelta.** Con «Entonces, el rey vendía los cargos…». Se clavan, de a dos rótulos:
  1. la silueta del rey, arriba a la izquierda, con la cartulina `LA CORONA Y SU REAL HACIENDA`, y la ficha de cargo `CORREGIDORES` (sin cara), a la derecha; flecha **cargo** (en L, azul de Prusia), de la Corona a los corregidores: `CARGO VENAL, 1678` (Q, p. 70);
  2. la ficha de Cañete con el recorte del sillón vacío (no hay cara: va el sillón); flecha **cargo** de Cañete a la Corona: `COMPRÓ EL CARGO` (Q, p. 71 y n. 25; «compró» va del comprador al vendedor). Sello chico, gris: `MURIÓ ANTES DE LLEGAR` (solo `MURIÓ ANTES` no dice antes de qué).
- **La cartulina de la pirámide.** Con «Entonces», se clava abajo a la izquierda una cartulina con el dibujo de la pirámide del botín, todavía con un solo piso: `PREMIO DEL VIRREY`. La palabra *premio* que estuvo a pantalla completa baja, se encoge y se cuelga de ese piso. La flecha `PAGA → RECUPERA` del A2 no es una flecha del reparto (no une a dos personas): el corrector la dibuja en rojo sobre la cartulina, como mecanismo.
- **Recortes:** bolsa de monedas (sin marcas), que levita junto a Cañete y se pega con el sello; llave de caja real (falta, ver Recursos) junto a la ficha de los corregidores.
- **Corcho completo de la sección I.** Al final: la pregunta, Huancavelica, Ulloa (`ACUSADO`), Vega y su acta vacía, Jorge Juan, el «Discurso», la Corona, los corregidores, Cañete y la cartulina de la pirámide. La cámara se abre `solemne` y se queda.
- **Sin cameo.**
- **Respiros de montaje nuevos:** +5 s con el corcho completo, cortados en la pausa de 2 s del «Entonces». **Total: +5 s.**

**Sonido:** un martillo de remate en 1633 y otro en Cañete. Nada de música en la palabra del episodio: solo una nota sostenida que se apaga.

**Fuente:** Q, p. 70 (según Ulloa y Juan: 1633, cajas reales, corregidor en 1678, oidor en 1687; las «dos metas principales»); p. 71 y n. 25 (década de 1690, el conde de Cañete, 250 000 pesos, «falleció antes de llegar a Lima»); p. 103 y n. 97 (la carta anónima del 12 de noviembre de 1660 y la paráfrasis de Quiroz); p. 72 (abolida en 1812); p. 122 («las ganancias ilegales e indebidas del virrey (es decir, su premio)»).

---

## ESC 3 — El virrey que llegó endeudado

Es el «antes de Ulloa», y coincide con el pico de los cuadros (ESC 9).

**Cambio:** de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo».

**VO:**
Un ejemplo de antes de Ulloa. [PAUSA 0,4s] En mil setecientos siete llegó a Lima el virrey marqués de Castelldosrius. [PAUSA 0,5s] No compró el cargo: el rey se lo dio como recompensa. [PAUSA 0,5s] Pero llegaba, dice Quiroz, «fuertemente endeudado», y tal vez contaba con recuperar su fortuna en el Perú. [PAUSA 1,2s]

Se asoció con comerciantes de alto rango, nacidos en España, que metían mercancía de contrabando, contra un decreto del rey, en barcos franceses. [PAUSA 0,6s] De ese negocio, de unos tres millones de pesos, el virrey se quedó con la cuarta parte. [PAUSA 1,2s]

Lo denunciaron comerciantes rivales. [PAUSA 0,4s] En Madrid, el fiscal del caso calculó que, en diez años, los franceses se habían llevado cerca de cien millones de pesos en plata. [PAUSA 0,6s] Y sostuvo que el palacio del virrey se había convertido en un «burdel». [PAUSA 1,2s]

Castelldosrius fue separado del cargo, una sanción con pocos precedentes, y murió en Lima esperando su apelación. [PAUSA 1s]

Pero, en las cuentas de Quiroz, lo del virrey era de las partes más chicas. Lo grueso se sacaba más abajo. [PAUSA 1,5s]

**Voz v3:** sin cambios: se conserva `voz/s03.mp3` del A2 (12 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- «mil setecientos siete»: la línea de tiempo vuelve, `natural`, a 1707. Silueta de Castelldosrius (B5: Gerson aprobó la cadena y los lentes sobre su silueta; hay medallón, `medallon-castelldosrius.png`, pero la foto de Commons es CC BY-SA [VERIFICAR]). Ficha: `MARQUÉS DE CASTELLDOSRIUS · VIRREY 1707-1710 · PRIMER VIRREY BORBÓN`.
- «como recompensa»: la ficha recibe un sello `1702 · RECOMPENSA POR SU EMBAJADA ANTE LUIS XIV`. No se pone precio: no compró el cargo.
- «fuertemente endeudado»: la cita textual, en rojo de corrector, sobre su ficha. La cautela «tal vez» va en pantalla con el mismo tamaño: `TAL VEZ CONTABA CON RECUPERAR SU FORTUNA · Q, P. 94`.
- «contrabando»: en la pizarra, `CONTRABANDO = CONTRAVENIR UN BANDO O DECRETO`. Queda escrito.
- «barcos franceses»: mapa de la costa con Pisco; tres barcos llegan `pesado` (el número de barcos va solo en pantalla: `3 BARCOS FRANCESES`). Sobre ellos, `UNOS 3 MILLONES DE PESOS EN MERCANCÍA`. Un cuarto del rótulo se desprende y viaja en arco hasta el sillón del virrey: `25 %`. Es el premio en acción: se cuelga del sillón, debajo de la palabra.
- «comerciantes rivales»: ficha `FRANCISCO ESPINOSA DE LOS MONTEROS Y COMERCIANTES VASCOS · DISPUTA POR EL CONSULADO`. La denuncia es interesada, y la ficha lo dice: `UNA FACCIÓN RIVAL`.
- «cien millones»: no se dibujan cien millones de monedas. Una sola barra de plata con la etiqueta `CERCA DE 100 MILLONES DE PESOS EN 10 AÑOS · SEGÚN EL FISCAL DEL CONSEJO, 1710`.
- «burdel»: la palabra, entre comillas y con su atribución, `EL FISCAL AGUSTÍN JOSEPH DE LOS RÍOS`, sobre la silueta del palacio. Nada más; no se ilustra.
- «separado del cargo»: la línea de tiempo marca `1709 · SEPARADO DEL CARGO · «UNA SANCIÓN CON ESCASOS PRECEDENTES»`, `1710 · MUERE EN LIMA` y, apagada, `1717 · SU RESIDENCIA «NO SANCIONÓ PENA SERIA A SUS HEREDEROS»`. La cámara recorre las tres marcas y se queda.
- «de las partes más chicas»: la cámara baja de la cima de la pirámide (el premio, una franja angosta) hacia un piso ancho y todavía vacío: `OTROS CARGOS`.

**Expediente:**
- **Salida.** Con «Un ejemplo de antes de Ulloa», la cámara entra en el piso `PREMIO DEL VIRREY` de la cartulina y sale a la línea de tiempo de 1707 (como en el A2: mapa de Pisco, tres barcos, el 25 %, el palacio).
- **Vuelta.** Con «Castelldosrius fue separado del cargo…». Se clavan, en tres tandas de no más de dos rótulos:
  1. la foto de Castelldosrius (silueta de virrey, distinta de las otras tres: ver Recursos), en la columna de virreyes; flecha **cargo** de la Corona a él: `CARGO POR RECOMPENSA` (Q, p. 94), y nota colectiva `SOCIOS COMERCIANTES, NACIDOS EN ESPAÑA` con flecha **dinero** (lisa y gruesa, la única roja) a él: `25 % DEL CONTRABANDO` (Q, p. 94). La flecha de parentesco `SOCIOS` del reparto no se dibuja: la nota ya lo dice y dos flechas entre las mismas piezas no se leen;
  2. las fichas `ESPINOSA DE LOS MONTEROS · FACCIÓN RIVAL` y `FISCAL AGUSTÍN JOSEPH DE LOS RÍOS`, con dos flechas **denuncia**: `DENUNCIA AL CONSEJO` (Q, p. 95) y `PALACIO: «BURDEL»` (Q, p. 95 y n. 81; solo `«BURDEL»` sobre una flecha que llega al virrey se leía como un insulto a la persona, y el fiscal lo dijo del palacio);
  3. flecha **castigo** (cadena de puntas, gris hierro) de la Corona a él: `SEPARADO EN 1709` (Q, p. 95).
- **Exageración (§11 y §14; B5, aprobado por Gerson: sobre la silueta).** Cuando la flecha del 25 % termina de dibujarse, se pegan sobre la silueta de Castelldosrius, con golpe, una **cadena de oro grande** y **dos pares de lentes oscuros**, uno encima del otro. Es la exageración más grande del episodio porque su premio es el más alto de los tres que la llevan (0,4 millones de pesos al año, cuadro 1.1, Q, p. 124) y Quiroz lo pone entre los virreyes «que amasaron las mayores ganancias privadas» (p. 123). Va sobre él porque la fuente lo da por responsable con la voz de Quiroz (se asoció y «se quedó» con el 25 %, p. 94) y la Corona lo sancionó (p. 95). Los otros dos llevan un solo par de lentes y cadena grande: Amat (ESC 8) y Pezuela (ESC 10). Vega va sin exageración (§15).
- **Acta de Castelldosrius**, que se llena mientras la voz dice la última oración y en el respiro: `MANUEL DE OMS DE SANTAPAU, MARQUÉS DE CASTELLDOSRIUS · VIRREY DEL PERÚ · 1707-1710 · CARGO RECIBIDO COMO RECOMPENSA (1702)` · qué hizo `SE ASOCIÓ CON COMERCIANTES QUE METÍAN CONTRABANDO EN BARCOS FRANCESES` · cuánto `EL 25 % DE UNOS 3 MILLONES DE PESOS EN MERCANCÍA: UNOS 750 000 PESOS (CÁLCULO NUESTRO)` y `PREMIO ESTIMADO: 0,4 MILLONES DE PESOS AL AÑO (CUADRO 1.1)` · lo denunció `UNA FACCIÓN RIVAL (ESPINOSA DE LOS MONTEROS) · EL FISCAL DEL CONSEJO DE INDIAS` · a quién perjudicó `LA CORONA Y SU REAL HACIENDA` · qué le pasó `SEPARADO DEL CARGO (1709); MURIÓ EN LIMA (1710) ESPERANDO SU APELACIÓN` · sello `SEPARADO DEL CARGO` (tinta: es un castigado) · fuente `Q, PP. 94-95 Y N. 81; P. 124`. El sello cae con «separado del cargo».
- **Después del acta**, con «Pero, en las cuentas de Quiroz…», la cámara baja del acta a la cartulina de la pirámide: debajo del premio, un piso ancho todavía vacío, `OTROS CARGOS`.
- **Recortes:** una barra de plata, sola, con `CERCA DE 100 MILLONES DE PESOS EN 10 AÑOS · SEGÚN EL FISCAL`, en el mapa (afuera); lentes y cadena, en el corcho.
- **Sin cameo** (la exageración ya baja la tensión; el gato fue en la ESC 0).
- **Respiros de montaje nuevos:** +9 s para leer el acta (unos 250 caracteres; parte entra con la voz) y +2,5 s para los dos datos nuevos del campo «cuánto» (unos 85 caracteres, que se leen mientras la exageración ya está puesta), cortados en la pausa de 1 s después de «apelación». **Total: +11,5 s.**

**Sonido:** música presente, contenida. Las olas en Pisco; un golpe seco cuando el 25 % llega al sillón.

**Fuente:** Q, p. 94 (1702, recompensa por su embajada; llega en 1707; «Fuertemente endeudado»; «contando tal vez con la posibilidad de recuperar su fortuna»; socios comerciantes; Pisco; 25 % de tres barcos por unos tres millones); p. 93 (contrabando, «el contravenir un bando o decreto»); p. 95 y n. 81 (la facción de Espinosa, el fiscal del Consejo, cerca de 100 millones en diez años, «burdel», separado en 1709, «una sanción con escasos precedentes», muere en 1710, residencia de 1717); p. 124, cuadro 1.1 (el premio es de las columnas más chicas en todos los gobiernos; la II, la más grande; el de Castelldosrius, 0,4, el más alto del cuadro); p. 123 (los virreyes «que amasaron las mayores ganancias privadas»: Castelldosrius, Amat y Pezuela). El 25 % de 3 millones, unos 750 000 pesos, es cálculo nuestro.

---

## ESC 4 — Lo que se sacaba desde abajo

**Cambio:** de «el cargo cuesta» a «el cargo se recupera exprimiendo a los indios, y al final se compra al juez».

**VO:**
Abajo estaba, por ejemplo, el corregidor, la autoridad del rey en una provincia. [PAUSA 0,4s] Él cobraba el tributo, el pago anual que la ley les imponía a los indios varones adultos. [PAUSA 0,8s] Según Ulloa y Juan, se lo exigía también a los que la ley dejaba fuera. [PAUSA 0,5s] Y con ayuda de caciques y curas llevaba doble cuenta: reportaba menos indios y se quedaba con la diferencia. [PAUSA 1,5s]

Además estaba el reparto: el corregidor obligaba a los indios a comprarle mercancías y mulas a precios exorbitantes. [PAUSA 0,6s] Las quejas contra ese cargo venían desde que se creó, en la década de mil quinientos sesenta. [PAUSA 1,2s]

Y estaba la mita, el trabajo forzado de los indios en las minas. [PAUSA 0,5s] Ya en mil seiscientos veintidós se denunciaba que en Huancavelica los derrumbes mataban a muchos indios. [PAUSA 2s]

Unos años antes, el cronista indígena Guamán Poma había dibujado los abusos de corregidores y curas. [PAUSA 0,5s] Quiroz considera su obra el primer tratado contra la corrupción que causaba el maltrato a los indios. [PAUSA 1,2s]

Al terminar su mandato, cada autoridad pasaba por un juicio de residencia, una revisión de lo que había hecho. [PAUSA 0,5s] Pero, según Ulloa y Juan, corregidores y virreyes simplemente sobornaban al juez para evitar el castigo. [PAUSA 1,2s]

Entonces, el ciclo tenía tres pasos: pagar por el cargo, recuperarlo desde abajo y comprar al juez. [PAUSA 2s]

**Voz v3:** sin cambios: se conserva `voz/s04.mp3` del A2 (13 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- La escena se dibuja con objetos y documentos, no con personas exprimidas: las personas indígenas aparecen como siluetas dignas, de pie, sin caricatura ni gesto de sufrimiento fabricado (respeto, `brief`). Nunca se pone precio sobre una persona.
- «el corregidor»: ficha `CORREGIDOR · AUTORIDAD DE UNA PROVINCIA`. Pasa del mostrador de la ESC 2 al segundo piso de la pirámide.
- «el tributo»: en la pizarra, `TRIBUTO = PAGO ANUAL DE LOS INDIOS VARONES ADULTOS · ENTRE 4 Y 9 PESOS`, y debajo, más chico, `EXENTOS: MENORES DE 18, MAYORES DE 55, CACIQUES…`.
- «doble cuenta»: dos libros abiertos, uno al lado del otro, `natural`. En el de la izquierda, `INDIOS COBRADOS`, una columna larga de marcas; en el de la derecha, `INDIOS REPORTADOS AL REY`, una columna más corta. El corrector encierra en rojo la diferencia, que se desliza al bolsillo del corregidor. Sin cifras: el libro no las da.
- «el reparto»: una mula y fardos de tela con etiquetas de precio que se inflan, `pesado`. Ficha `REPARTO = VENTA FORZADA DE MERCANCÍAS Y MULAS`. Con «década de mil quinientos sesenta», la línea de tiempo marca `DÉCADA DE 1560 · YA HAY QUEJAS`.
- «la mita»: el corte de una galería de la mina, en grabado, con herramientas y una lámpara; los estribos de roca que sostienen el techo, dañados. Ficha `MITA = TRABAJO FORZADO EN LAS MINAS`. Con «mataban a muchos indios», la lámpara se apaga y la imagen se queda quieta durante la pausa de 2 s: no se pone ninguna cifra, porque el libro no la da. Ficha pequeña: `JUAN DE APONTE · MEMORIAL AL REY · HUAMANGA, 24 DE ABRIL DE 1622`.
- «Guamán Poma»: la lámina del f. 495 de la *Nueva corónica y buen gobierno* [VERIFICAR la licencia de la reproducción; si no se confirma, va la portada reconstruida del A2, `NUEVA CORÓNICA`, con el rótulo `RECREACIÓN`, y la leyenda transcrita en una tarjeta aparte], `solemne`, a media pantalla, con su leyenda transcrita: «Corregidor y encomendero tienen pendencias sobre los reales quien ha de llevar más». La cámara se acerca a las monedas del dibujo. Ficha `HACIA 1615 · BIBLIOTECA REAL, COPENHAGUE`.
- «juicio de residencia»: en la pizarra, `JUICIO DE RESIDENCIA = REVISIÓN AL TERMINAR EL MANDATO`. Un juez con balanza; un sobre pasa por debajo de la mesa y la balanza se queda en su lugar. No se dibuja la cara de nadie.
- En pantalla, sin voz, en una esquina: `CAJAS DE CENSOS DE INDIOS: FONDOS COMUNALES «CONSIDERABLEMENTE» MERMADOS · Q, P. 69`.
- «Entonces»: tres casillas unidas por flechas, `PAGAR POR EL CARGO → RECUPERAR LO PAGADO DESDE ABAJO → COMPRAR AL JUEZ` («recuperarlo» dejaba creer que lo que se recuperaba era el cargo). La flecha final vuelve al principio y cierra el círculo, en rojo. La pirámide suma su segundo piso, `OTROS CARGOS`, ahora lleno.

**Expediente:**
La escena con más conceptos del episodio (seis en 80 s, auditoría §3). La v3 no le suma voz: le da a cada concepto una vuelta corta al corcho, donde queda clavado como flecha. Así, al llegar al «Entonces», el ciclo de tres pasos ya está dibujado en el tablero.

- **Salida.** Con «Abajo estaba, por ejemplo, el corregidor», la cámara entra en la ficha `CORREGIDORES` (ESC 2) y sale a la pizarra (tributo, exentos, doble cuenta).
- **Vuelta 1** (después de «se quedaba con la diferencia», pausa de 1,5 s): nota colectiva `LOS INDIOS DEL TRIBUTO Y DEL REPARTO` (papel, sin cara, con siluetas de pie dibujadas a tinta) y silueta de cacique con la cartulina `CACIQUES Y CURAS`. Flecha **dinero** de los indios a los corregidores: `TRIBUTO Y DOBLE CUENTA` (Q, pp. 67-68 y n. 16) y flecha **parentesco o negocio** entre caciques y curas y corregidores: `COMPLICIDAD` (Q, p. 68). +2,5 s.
- Afuera, el reparto (mula y fardos). **Vuelta 2** (después de «década de mil quinientos sesenta», pausa de 1,2 s): flecha **flujo** (hueca, ocre oscuro) de los corregidores a los indios: `REPARTO FORZOSO` (Q, p. 68). El recorte de una **mula** en semitono (desde `obj-mulas.png`, por programación) se pega junto a la flecha. +2,5 s.
- Afuera, la mita (corte de la galería). **No hay vuelta después de «mataban a muchos indios»**: la lámpara apagada y la quietud de 2 s se quedan afuera, sin corcho y sin chinches. Respeto (CLAUDE §1.1; DIRECCION_EXPEDIENTE §4).
- Afuera, Guamán Poma. **Vuelta 3** (después de «el maltrato a los indios», pausa de 1,2 s), en dos tandas: nota `LOS MITAYOS DE HUANCAVELICA` y flecha **flujo** a la Corona: `MITA: TRABAJO FORZADO` (Q, p. 70); después, las fichas de Aponte y de Guamán Poma (su lámina queda fuera de este corte: va la ficha), con dos flechas **denuncia**: `MEMORIAL DE 1622` (a la Corona; Q, p. 78, n. 43; p. 80) y `DIBUJA SUS ABUSOS` (a los corregidores; Q, p. 77; p. 112). +3 s.
- Afuera, el juicio de residencia (la balanza, el sobre). **Vuelta 4**, con «Entonces, el ciclo tenía tres pasos»: silueta del juez con la cartulina `JUECES DE RESIDENCIA` y flecha **dinero** de los corregidores a ellos: `SOBORNO AL JUEZ` (Q, p. 68). Después, sin rótulo nuevo, **el ciclo**: se encienden en orden, cada una con su palabra, `CARGO VENAL, 1678` (ESC 2) → `TRIBUTO Y DOBLE CUENTA` → `SOBORNO AL JUEZ`, y el corrector las une con un círculo rojo, `PAGAR → RECUPERAR LO PAGADO → COMPRAR AL JUEZ`. Todo lo que no es el ciclo (Cañete, Ulloa, Vega, el «Discurso», las notas de los indios y de los mitayos) **levita un poco y se apaga como recorte** (§11: mucha información en el corcho), y vuelve a su sitio al terminar la pausa. La cartulina suma su segundo piso: `OTROS CARGOS`, lleno. +2,5 s.
- La tira sin voz `CAJAS DE CENSOS DE INDIOS: FONDOS COMUNALES «CONSIDERABLEMENTE» MERMADOS · Q, P. 69` del A2 entra solo si la vuelta 3 llega a 4 s; si no, sale.
- **Recortes:** la mula.
- **Sin cameo** (mita y tributo: personas indígenas en pantalla).
- **Respiros de montaje nuevos:** 2,5 + 2,5 + 3 + 2,5. **Total: +10,5 s.**

**Sonido:** la música baja. El papel de los libros; un golpe sordo en el reparto; en la mita, solo el goteo de la mina, y en la lámpara que se apaga, nada.

**Fuente:** Q, pp. 67-68 y n. 16 (tributo de cuatro a nueve pesos; exentos; cobro a todos; doble contabilidad «con la complicidad de caciques y curas»); p. 68 (reparto «a precios exorbitantes»; quejas desde la década de 1560; residencias sobornadas, según el «Discurso»); p. 70 («trabajo forzado de la mita»); p. 80 (Aponte, 1622: «los frecuentes derrumbes mataban a muchos indios») y p. 78, n. 43 (Huamanga, 24 de abril de 1622); p. 77 y fig. 1, p. 79 (Guamán Poma, hacia 1615, «el primer tratado contra la corrupción que generaba el maltrato a los indios»); p. 69 (cajas de censos). El ciclo de tres pasos es nuestra síntesis de pp. 68, 70 y 103.

---

## ESC 5 — La mina del rey

**Cambio:** de «la mina da plata al rey» a «el mercurio del rey hacía plata para los particulares».

**VO:**
Pero no solo se exprimía a los indios: también al rey, en su propia mina. [PAUSA 0,5s] El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo. [PAUSA 0,4s] Para asegurarse esa compra, el tesoro real les adelantaba dinero a los mineros. [PAUSA 1s]

Según Ulloa, los mineros lo vendían por su cuenta a particulares, que lo usaban para refinar a escondidas. [PAUSA 1s]

Al fundir la plata en barras selladas, se le pagaba al rey la quinta parte: el quinto real. [PAUSA 0,6s] La plata que no pasaba por esa fundición quedaba como plata piña: sin sellar y sin quintar. [PAUSA 0,6s] Con ella, los comerciantes de Lima pagaban el contrabando. [PAUSA 0,4s] Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía. [PAUSA 1,5s]

Y según Ulloa, las deudas de los mineros pasaron años sin cobrarse, por un descuido fraudulento. [PAUSA 0,5s] Algunos sacaban mineral de la misma roca que sostenía la mina, y tapaban el hueco con desmonte. [PAUSA 1,5s]

Entonces, el virrey cobraba su premio, el corregidor exprimía a los indios, y el mercurio del rey terminaba haciendo plata para otros. [PAUSA 2s]

**Voz v3:** **cambia en la pasada de fe** (antes: sin cambios). Dos frases, por dos medias del Escribano; las otras nueve, IGUAL. **Se regraba** con s00 y s08 (Gerson, «sigue tus recomendaciones», §15; lista en `../expediente/TOMAS_A_REGRABAR.md`).

| # | Frase | Marca |
|---|---|---|
| 3 | «El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo.» | CAMBIA (antes: «…solo él podía…»: «él» no concuerda con «la Corona», y al oído podía ser el mercurio) |
| 6 | «Al fundir la plata en barras selladas, se le pagaba al rey la quinta parte: el quinto real.» | CAMBIA (antes: «Al fundir el metal…»: el último metal nombrado era el mercurio, y en la ESC 0 «ese metal» era el mercurio) |

Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- **La secuencia propia del episodio, el camino del mercurio.** Sobre el mapa de la ESC 0, una línea plateada y líquida sale de la mina hacia un edificio con escudo, `ALMACÉN REAL DE AZOGUE`. Avanza `pesado`, con el brillo del metal.
- «un monopolio de la Corona»: rótulo sobre la línea, `MONOPOLIO REAL: COMPRA Y DISTRIBUCIÓN DEL MERCURIO`.
- «les adelantaba dinero»: una flecha de monedas va del almacén a la mina; la línea de mercurio vuelve. Rótulo `ADELANTO DEL TESORO → MERCURIO A PRECIO OFICIAL`.
- «los vendían por su cuenta»: la línea de mercurio se parte en dos, `tenso`. La rama oficial adelgaza y se apaga; la otra, roja de corrector en el borde, se va hacia siluetas de `PARTICULARES`. Rótulo: `SEGÚN ULLOA`.
- «refinar a escondidas»: la rama desviada llega a un horno pequeño y sale una plata con forma de cono, sin sello.
- «el quinto real»: en la pizarra, una barra sellada dividida en cinco partes; una se ilumina: `QUINTO REAL = 1/5 (20 %) PARA EL REY`. Al lado, el cono sin sello: `PLATA PIÑA = SIN SELLAR NI QUINTAR`.
- «comerciantes de Lima»: el cono viaja hasta un barco de la ESC 3, que se lleva la plata y deja fardos. «perdía dos veces: el quinto de la plata y el impuesto de la mercancía»: dos casillas vacías en el libro del rey, `QUINTO REAL` y `ALCABALA (IMPUESTO A LAS VENTAS)`, que el corrector marca en rojo. La glosa es nuestra ([DEF]): sin ella, la palabra *alcabala* entraba sin presentar. El camino del mercurio queda entero a la vista: mina, almacén, desvío, horno, barco.
- «descuido fraudulento»: el libro de deudas de los mineros, con las fechas que pasan sin que nadie cobre.
- «sacaban mineral de la misma roca»: corte de la mina; un estribo de roca se adelgaza y el hueco se rellena con desmonte, `pesado`. Ficha `PERMISOS FALSIFICADOS · SEGÚN ULLOA`. En la pausa que sigue, sin voz: `SEGÚN ULLOA, DOS MINEROS DE ESAS OBRAS ERAN YERNO Y CONCUÑADO DEL VEEDOR CAMPUZANO · Q, P. 86`. Son unos 85 caracteres: necesitan 5 s quietos; si la pausa no se estira hasta ahí, la tira sale (la nota de la vuelta 2 dice lo mismo en el corcho).
- En pantalla, sin voz, junto al libro del rey: la frase de Aponte, `1622: «LOS QUE TIENEN PUEDEN Y LOS POBRES MUEREN»`, y debajo, apagado, `APONTE SE RETIRÓ SIN «PREMIO» ALGUNO`: el otro sentido de la palabra del episodio (sin el nombre, el rótulo no decía quién se retiró).
- «Entonces»: la pirámide del botín completa, cuatro pisos: `PREMIO DEL VIRREY` · `OTROS CARGOS` · `LA MINA (DEUDAS NO COBRADAS, DESCUIDO)` · `CONTRABANDO`. La cámara se abre `solemne` y se queda quieta durante la pausa.

**Expediente:**
- **Salida.** Con «Pero no solo se exprimía a los indios», la cámara entra en la foto de Huancavelica (ESC 0) y sale al mapa, donde empieza el camino del mercurio, como en el A2 (la secuencia propia del episodio no cambia).
- **Vuelta 1**, después de «el rey perdía dos veces» (pausa de 1,5 s), con el encuadre cerrado en la zona derecha del centro (mineros y comerciantes; las notas de los indios y de los mitayos quedan fuera de cuadro). Se clavan, de a dos: notas colectivas `MINEROS DE AZOGUE`, `PARTICULARES` y `COMERCIANTES DE LIMA`; flecha **dinero** de la Corona a los mineros: `ADELANTOS DEL TESORO` (Q, p. 84); flecha **flujo** de los mineros a los particulares: `AZOGUE DESVIADO` (Q, p. 86); flecha **flujo** de los particulares a los comerciantes: `PLATA PIÑA` (Q, p. 84; p. 93).
- **Cameo: el cuervo** (DIRECCION_EXPEDIENTE §4), en el mismo respiro. Junto a la flecha `PLATA PIÑA` hay un conito de plata sin sello (recorte). El cuervo se posa en el marco del corcho, ladea la cabeza, mira a cámara, baja, toma el conito con el pico y se va volando; la flecha queda, y en su punta, nada. Es el chiste del concepto: la plata que no pasaba por la fundición desaparecía sin dejar rastro. Es el único cuervo del episodio; no hay víctima en el encuadre.
- Afuera, las deudas sin cobrar y los estribos tapados con desmonte.
- **Vuelta 2**, con «Entonces, el virrey cobraba su premio…»: nota `LOS VEEDORES DE LA MINA · CAMPUZANO, AFINO, GORDILLO` y flecha **parentesco o negocio** entre veedores y mineros: `YERNO Y CONCUÑADO` (Q, p. 86; según Ulloa, solo en pantalla). La cartulina de la pirámide se completa: `LA MINA (DEUDAS NO COBRADAS, DESCUIDO)` y `CONTRABANDO`.
- **Corcho completo de la sección II.** Con la pausa del «Entonces», la cámara se abre `solemne`: el tablero entero, la pirámide de cuatro pisos y, por primera vez, el centro (Huancavelica) unido a la derecha (los de abajo) y a la izquierda (la Corona).
- **Recortes:** barra de plata con sello y el conito sin sello (el que se lleva el cuervo); la badana de azogue de la ESC 0 se enciende con la flecha `AZOGUE DESVIADO`.
- **Respiros de montaje nuevos:** +5 s para el cuervo (vuelta 1); +4 s para el corcho completo. **Total: +9 s.**

**Sonido:** el mercurio tiene su sonido, un tintineo líquido, solo cuando se parte la línea. La música entra en tensión desde «los vendían por su cuenta» y sostiene el «Entonces».

**Fuente:** Q, p. 59 («bajo monopolio real»); p. 85 (Vega: «el monopolio de la compra y distribución del mercurio»); p. 84 (adelantos del tesoro «para asegurar así la compra del mercurio a precios oficiales»; el mercurio desviado a «la producción de plata piña, no registrada ni gravada»); p. 86 (según Ulloa: ventas ilegales a particulares «en lugar de pagar sus deudas»; yerno y concuñado de Campuzano); pp. 85-86 (permisos falsificados, estribos y desmonte, según Ulloa); p. 87 y n. 63 («años de descuido fraudulento en la cobranza», según los «Informes» de Ulloa); p. 92 (plata piña y quinto real del 20 %); p. 93 (los comerciantes de Lima pagaban el contrabando con plata piña); p. 122 (rentas no recabadas: «el quinto real y la alcabala»); p. 78 y n. 44 (Aponte).

---

## ESC 6 — Ulloa contra la red

Es el clímax del episodio y lleva el único silencio.

**Cambio:** de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde».

**VO:**
Por eso Ulloa llegó a encarcelar. [PAUSA 0,5s] En octubre de mil setecientos sesenta metió presos a los veedores, los encargados de vigilar la mina. [PAUSA 0,3s] Los acusó de permitir que se explotara de forma peligrosa. [PAUSA 1,2s]

Los detenidos tenían defensores con contactos en la corte del virrey. [PAUSA 0,4s] A fines de mil setecientos sesenta y uno, un juez de Lima llegó de visita, soltó a los presos y cortó su proceso. [PAUSA 1,2s]

Después, el fiscal Diego de Holgado le abrió a Ulloa un juicio de residencia. [PAUSA 0,4s] Las primeras decisiones fueron a su favor. [PAUSA 0,4s] Pero el nuevo virrey, Manuel de Amat, y Holgado iniciaron nuevas investigaciones y lo acusaron de los mismos delitos que él había denunciado. [PAUSA 1,5s]

Según Ulloa, Amat estaba furioso porque él se negó a pagarle el soborno acostumbrado de ese puesto: diez mil pesos. [PAUSA 0,6s] Si decía la verdad, así se cobraba el premio del virrey. [PAUSA 1,5s]

Pidió una y otra vez que lo relevaran, y llamó a su gobierno «un purgatorio de continuos desabrimientos». [PAUSA 0,8s] En mil setecientos sesenta y cuatro dejó el Perú. [PAUSA 1s] Quiroz lo resume así: «Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales, [PAUSA 0,6s] y perdió». [SILENCIO 2s]

Le mandó a Amat una última carta, con los delitos que el virrey había dejado sin castigo. [PAUSA 0,5s] En venganza, Amat metió preso a Juan de Alasta, su fiador, el que respondía por Ulloa con sus bienes. [PAUSA 0,6s] En la cárcel, Alasta mostró señales de locura. [PAUSA 2s]

**Voz v3:** sin cambios: se conserva `voz/s06.mp3` del A2 (17 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- «encarcelar»: la línea de tiempo de Ulloa, de 1758 a 1764, ocupa el ancho de la pantalla; la cámara la recorre de izquierda a derecha a lo largo de toda la escena, `pesado`, y se detiene en cada marca cuando la voz la nombra.
- «los veedores»: en la pizarra, `VEEDOR = ENCARGADO DE VIGILAR LA MINA`. Fichas `JOSÉ CAMPUZANO · JUAN AFINO · VEEDORES` y `JOSÉ GORDILLO · TENIENTE DE VEEDOR`, siluetas detrás de una reja que cae `tenso`, sin rebote (es metal). Marca `OCTUBRE DE 1760`.
- «defensores»: ficha `JUAN JOSÉ DE AGUIRRE · CLÉRIGO DE HUANCAVELICA · ENEMIGO DE ULLOA`. Una línea de contactos sube del pueblo hacia Lima.
- «un juez de Lima»: ficha `CRISTÓBAL DE MESÍA · OIDOR DE LIMA · VISITA, FINES DE 1761`. La reja sube y las siluetas salen. El expediente del proceso se corta en dos con una línea seca.
- «Diego de Holgado»: ficha `DIEGO DE HOLGADO · FISCAL DE LA AUDIENCIA DE LIMA`. Un expediente nuevo, rotulado `RESIDENCIA DE ULLOA`, se abre frente al medallón de Ulloa.
- «a favor de Ulloa»: dos sellos verdes pequeños caen en el expediente, `ligero`.
- «Manuel de Amat»: su medallón (`medallon-amat.png`, redibujado del grabado de Pedro Díaz según Cristóbal Lozano, 1773, dominio público; no el óleo de Aguilar que reproduce el libro, cuya foto es de Daniel Giannoni y no se usa). Ficha `MANUEL DE AMAT Y JUNYENT · VIRREY 1761-1776`. Con «los mismos delitos», el texto de la denuncia de Ulloa se copia letra por letra sobre su propio expediente, ahora en rojo: el mismo papel apunta al revés. Es la yuxtaposición del episodio.
- «diez mil pesos»: rótulo `SOBORNO «ACOSTUMBRADO» · 10 000 PESOS PARA EL VIRREY · SEGÚN ULLOA`. Con «se negó», el sobre se queda sobre la mesa de Ulloa, cerrado. Con «el premio del virrey», la palabra *premio* baja de la cima de la pirámide y se posa, chica, sobre el sobre, con `SEGÚN ULLOA` al lado (es lectura nuestra con la definición de la p. 122).
- «un purgatorio»: la cita textual en una tarjeta, con la glosa debajo: `DESABRIMIENTO: DISGUSTO`. Y otra, de su carta de 1763, más chica: «la horrible tempestad de persecuciones».
- «mil setecientos sesenta y cuatro»: la línea de tiempo llega a su extremo; el medallón de Ulloa sale del mapa del Perú hacia el norte.
- «y perdió»: corte a la pizarra vacía. La frase de Quiroz se escribe entera, en tiza, y la cámara se queda quieta. Durante el silencio no se mueve nada.
- «una última carta»: ficha `PANAMÁ · 5 DE DICIEMBRE DE 1764 · ÚLTIMA CARTA A AMAT`. En una esquina, sin voz: `1765 · AMAT PIDE AL CONSEJO CASTIGO PARA ULLOA: «QUE UN HECHO IGUAL NO QUEDE SIN CASTIGO»` (el rótulo anterior dejaba «contra Ulloa» al final, después de los puntos suspensivos, y no se entendía quién pedía qué).
- «Juan de Alasta»: en la pizarra, `FIADOR = EL QUE RESPONDE POR OTRO CON SUS BIENES` (la voz dice «con sus bienes»; «con su dinero» era el borrador que el Escribano corrigió el 21 de noviembre, y la pizarra se había quedado con él). Silueta de Alasta detrás de la misma reja de los veedores, que ahora se cierra sobre él. Con «señales de locura», la imagen se queda quieta; no se dramatiza.
- (Recorte R3: Vega salió de la voz y de esta escena. Su silueta de la ESC 0 vuelve en la columna `SIN PENA REGISTRADA EN EL LIBRO` de la ESC 8.)
- Sin voz, al cerrar la escena (recorte R1: salió de la voz), en un respiro de montaje de unos 7 s después de la quietud de Alasta: dos tarjetas enfrentadas en la pizarra, que entran de a una. Izquierda: `NO SUPO NEGOCIAR · MOLINA MARTÍNEZ, 1995; MCFARLANE, 1996`. Derecha: `PARA ELLOS, LA CORRUPCIÓN FUE «UN FACTOR NECESARIO, Y HASTA POSITIVO» · ASÍ LOS LEE QUIROZ` (en «así lo ven» no se sabía qué era «lo»). El corrector subraya la derecha. Si el respiro no se corta, las tarjetas salen.

**Expediente:**
El clímax: la escena se queda afuera casi toda (la línea de tiempo de Ulloa de 1758 a 1764 que la cámara recorre) y vuelve al corcho solo en tres pausas. El silencio después de «y perdió» no se toca: pizarra vacía, nada se mueve, ningún corcho.

- **Salida.** Con «Por eso Ulloa llegó a encarcelar», la cámara entra en la foto de Ulloa y sale a su línea de tiempo.
- **Vuelta 1**, después de «cortó su proceso» (pausa de 1,2 s): flecha **castigo** de Ulloa a los veedores: `PRESOS EN 1760` (Q, p. 87), y la ficha `JUAN JOSÉ DE AGUIRRE · CLÉRIGO` con flecha **protección** a los veedores: `CONTACTOS EN LA CORTE` (Q, p. 87). Después, la silueta de juez con `CRISTÓBAL DE MESÍA · OIDOR DE LIMA` y su flecha **protección**: `LOS SUELTA EN 1761` (Q, pp. 87-88); con ella, el corrector **tacha** la flecha `PRESOS EN 1760` (se deshizo). Al final, con la cámara en la foto de Ulloa, su acta suma dos campos, de a uno: el segundo «qué hizo» (`EN HUANCAVELICA DENUNCIÓ AL INTERINO VEGA, PROHIBIÓ LOS REGALOS DE LOS MINEROS AL GOBERNADOR Y ENCARCELÓ A LOS VEEDORES (1760)`) y «a quién enfrentó» (`AL INTERINO VEGA · A LOS VEEDORES · AL CLÉRIGO AGUIRRE · AL OIDOR MESÍA`). +3 s, y +2 s para el acta: **+5 s**.
- **Vuelta 2**, después de «así se cobraba el premio del virrey» (pausa de 1,5 s), en dos tandas: la silueta de juez con `DIEGO DE HOLGADO · FISCAL` y la foto de Amat (desde `medallon-amat.png`), con dos flechas **denuncia** que llegan a Ulloa, encima de su sello `ACUSADO`: `LO ACUSA DE LO MISMO` (Q, p. 88) y `NUEVAS INVESTIGACIONES` (Q, p. 88); después, de Ulloa a Amat, la flecha **dinero punteada** (no pasó): `SOBORNO NEGADO: 10 000` (Q, p. 88 y n. 68; según Ulloa) y la flecha **denuncia** `VIRREY VENAL` (Q, p. 88). Las cuatro flechas entre Ulloa y Amat son la yuxtaposición del episodio vuelta tablero: dos van y dos vuelven. Junto a Amat se clava su acta **vacía**: se llena en la ESC 8. En el acta de Ulloa, «a quién enfrentó» suma `· AL FISCAL HOLGADO · AL VIRREY AMAT`, y entran «lo que no pagó» (`SE NEGÓ A PAGARLE AL VIRREY UN SOBORNO DE 10 000 PESOS, SEGÚN ULLOA`) y «lo acusaron» (`EL FISCAL HOLGADO Y EL VIRREY AMAT, DE «LOS MISMOS DELITOS DE CORRUPCIÓN QUE ÉL HABÍA DENUNCIADO»`), en ese orden, después de las flechas. +4 s, y +2,5 s para el acta: **+6,5 s**.
- **Vuelta 3**, después de la quietud de Alasta (pausa de 2 s, que no se toca: la imagen de Alasta queda quieta afuera). Entonces, sin voz: la silueta de Alasta junto a Ulloa, la flecha **parentesco o negocio** `SU FIADOR` (Q, p. 90) y la flecha **castigo** de Amat a Alasta: `PRESO EN VENGANZA` (Q, p. 90); su ficha recibe el sello `PRESO (POR AYUDAR A ULLOA)`, en tinta y **sin golpe ni sonido**. Después, de Ulloa a Amat, flecha **denuncia** `ÚLTIMA CARTA, 1764` (Q, p. 90 y n. 74). Al final, el acta de Ulloa suma «a quién perjudicaron» (`A ÉL: SUS ENEMIGOS «MINARON POR COMPLETO» SU AUTORIDAD · A SU FIADOR, JUAN DE ALASTA: PRESO EN VENGANZA`), «qué le pasó» (`PIDIÓ UNA Y OTRA VEZ QUE LO RELEVARAN · EN 1764 DEJÓ EL PERÚ: LO MANDARON A CUBA Y DESPUÉS A LUISIANA`) y la fuente. La sentencia queda en blanco: entra en la ESC 8. +4 s, y +3 s para el acta: **+7 s**.
- **El respiro R1** (las dos tarjetas del debate, 7 s) pasa al corcho: se clavan, de a una, como notas al lado de la foto de Ulloa. El corrector subraya la derecha. Si el respiro no se corta, salen.
- **Recortes:** pluma de ganso y tintero con la última carta (afuera, en la ficha de Panamá).
- **Sin cameo** (Alasta, la cárcel y la locura).
- **Respiros de montaje nuevos:** 5 + 6,5 + 7 (de esos, 7,5 s son del acta de Ulloa, unos 330 caracteres en tres tandas). **Total: +18,5 s.** Es la escena del clímax: si al montarla las vueltas se sienten largas, el acta de Ulloa se pasa entera a la ESC 8 y estas vueltas vuelven a 3 + 4 + 4.

**Sonido:** la música en tensión desde la reja de Mesía; un golpe con la acusación. Después de «y perdió», 2 s de silencio absoluto (CLAUDE §6). La música vuelve muy baja con «una última carta».

**Fuente:** Q, p. 87 y n. 64 (octubre de 1760, Campuzano, Afino y Gordillo, «explotación riesgosa»; Aguirre y sus contactos en la corte de Superunda y Amat; visita a fines de 1761; Mesía, oidor de Lima); p. 88 (excarcelación e interrupción del proceso; Holgado y el juicio de residencia; «A pesar de las decisiones judiciales iniciales, favorables a Ulloa»; «lo acusaron de haber cometido los mismos delitos»; según Ulloa, el «soborno acostumbrado de 10.000 pesos»); p. 83 y n. 54 («un purgatorio de continuos desabrimientos», «la horrible tempestad de persecuciones»); pp. 83-84 (la cita del «y perdió», 1764); p. 90 y n. 74 (relevo pedido, julio de 1764, la última carta desde Panamá, Alasta, «mostró señales de locura»; Amat al Consejo, 1765); p. 87 (la orden para «evacuar a Vega»); p. 89, n. 71 (Molina Martínez y McFarlane; «la corrupción fue un factor necesario, y hasta positivo»). «Así se cobraba el premio del virrey» aplica la definición de la p. 122 (ver fuentes.md). **Acta de Ulloa** (pasada de fe): p. 86 (los regalos de los mineros al gobernador, «costumbres que Ulloa rechazó y prohibió», según Ulloa); p. 88 («minaron por completo la autoridad de Ulloa»; «los mismos delitos de corrupción que él había denunciado»); p. 90 (en julio de 1764, la orden de pasar a Cuba y después a Luisiana); p. 60, n. 1 (sus pedidos de relevo). Las pp. 59-104 se tomaron del expediente del 21 de noviembre (`../000-quiroz/diseno/expediente-ep1-colonia.md`), no del libro: la parte 1 no está hoy en el repositorio.

---

## ESC 7 — La rebelión y la reforma

**Cambio:** de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo».

**VO:**
Pero la Corona igual quiso reformar. [PAUSA 0,4s] Desde mil setecientos setenta y siete lo intentó José Antonio de Areche, un visitador: un enviado de Madrid con amplios poderes. [PAUSA 0,4s] Trabajaba con una copia del informe secreto de Ulloa y Juan. [PAUSA 0,6s] Según Quiroz, las reformas buscaban que el Perú produjera más rentas para la Corona. [PAUSA 1,2s]

En mil setecientos ochenta estalló una gran rebelión. [PAUSA 0,4s] La encabezó José Gabriel Condorcanqui, un cacique del Cuzco que tomó el nombre de Túpac Amaru Segundo. [PAUSA 0,6s] Había intentado por la vía legal remediar los abusos contra los indios, y había fracasado. [PAUSA 0,6s] Pedía abolir el corregidor, el reparto, el tributo y la mita. [PAUSA 0,8s]

Para Quiroz, era otro reformador contra la corrupción de los funcionarios, en la tradición de Guamán Poma. [PAUSA 0,5s] Fue apresado y ejecutado. [PAUSA 2s]

En mil setecientos ochenta y cuatro, la Corona abolió dos de las cosas que él pedía: los corregidores y el reparto. [PAUSA 0,5s] Y creó las intendencias: en cada provincia, un intendente manejaba las rentas sin pasar por el virrey. [PAUSA 0,4s] Al principio, la recaudación creció. [PAUSA 1s] Pero, según Quiroz, los intendentes empezaron a asumir «la misma autoridad despótica que los corregidores», y la venta forzada a los indios siguió. [PAUSA 1s]

Los reformadores tampoco duraron: Areche se fue impopular, y unos años después llamaron a Madrid a su sucesor. [PAUSA 1,5s]

**Voz v3:** sin cambios: se conserva `voz/s07.mp3` del A2 (15 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- «Areche»: la línea de tiempo salta a 1777. Silueta propia de Areche (no se halló retrato en Commons: `fuentes.md`, «Rostros del expediente»). Ficha `JOSÉ ANTONIO DE ARECHE · VISITADOR GENERAL`. En la pizarra, `VISITADOR = ENVIADO DEL REY CON PODERES PARA INVESTIGAR`.
- «una copia del informe secreto»: el mismo manuscrito de la ESC 1 reaparece, ahora con el rótulo que tenía la copia de Areche: `«DEL USO DEL SR. DR. D. JOSÉ ANTONIO DE ARECHE»`, y el rótulo chico `RECREACIÓN`. Es un hilo de la serie: el papel de 1749 pasa de mano en mano.
- «más rentas»: la cita, en pantalla: «producirían mayores recursos y rentas para sostener a la Corona española».
- «mil setecientos ochenta»: el mapa vuelve, `pesado`, hacia el sur, hasta Tinta y el Cuzco. **Respeto:** Túpac Amaru II va en silueta, de pie, sin rostro inventado (no hay retrato suyo verificado) [VERIFICAR], con ficha `JOSÉ GABRIEL CONDORCANQUI, TÚPAC AMARU II · CACIQUE DE TINTA, CUZCO · 1780`. No es una figura decorativa: alrededor de él se escriben, uno a uno, sus pedidos, `PEDÍA ABOLIR: EL CORREGIDOR · EL REPARTO · EL TRIBUTO · LA MITA`, y aparte, `Y CREAR UNA AUDIENCIA EN EL CUZCO` (escrita debajo de «ABOLIR», la audiencia se leía como otra cosa que quería abolir). Son las mismas palabras de la pizarra de la ESC 4: se encienden allá también.
- «por la vía legal»: un expediente con el sello `RECLAMO POR LA VÍA LEGAL` que vuelve sin respuesta (el sello anterior, `APELACIÓN · AUDIENCIA DE LIMA`, nombraba una institución que el libro no da: Q, p. 112, dice solo «por medios legales»).
- «en la tradición de Guamán Poma»: una línea fina une la silueta con la lámina de Guamán Poma (ESC 4) y con el medallón de Ulloa (ESC 0): los tres en una fila, iluminados a la vez. La cámara se abre para verlos juntos. Debajo, sin voz: `LO SEGUÍAN LOS INDIOS DEL CAMPO, «HARTOS DE LOS ABUSOS DESCRITOS YA ANTES POR GUAMÁN POMA Y ULLOA»`.
- «Fue apresado y ejecutado»: la silueta queda sola sobre el negro, quieta, **sin fecha** (el libro no da el año de la ejecución, y el bloque Expediente y `fuentes.md` ya decían que no va: la línea del A2 con `1781` [VERIFICAR] se quita). No se muestra la ejecución. La música sostiene la pausa de 2 s.
- «mil setecientos ochenta y cuatro»: en la pizarra, el corrector tacha `CORREGIDOR` y `REPARTO`; `TRIBUTO` y `MITA` quedan sin tachar. Ficha `1784 · INTENDENCIAS`. Con «la recaudación creció», una barra sube un poco: `RECAUDACIÓN, 1785-1795: CRECE`.
- «la misma autoridad despótica»: la ficha `INTENDENTE` se pone encima de la ficha `CORREGIDOR`, la tapa y tiene la misma forma: la cita entre comillas debajo.
- «Areche se fue»: su ficha sale del cuadro. Ficha `JORGE ESCOBEDO · VISITADOR 1781-1787 · LLAMADO A MADRID EN 1787`. El sillón del virrey recupera su color.

**Expediente:**
- **Salida.** Con «Pero la Corona igual quiso reformar», la cámara entra en el «Discurso» clavado (ESC 1) y sale a la copia de Areche, en la línea de tiempo de 1777, como en el A2.
- **En el corcho, con la voz** (sin respiro nuevo): con «en la tradición de Guamán Poma», la imagen del A2 que ponía a Túpac Amaru II, Guamán Poma y Ulloa «en una fila» **es el corcho**: la cámara vuelve, la silueta de Túpac Amaru II (de pie, sin rostro, ficha `JOSÉ GABRIEL CONDORCANQUI, TÚPAC AMARU II · CACIQUE DE TINTA · 1780`) se clava en la zona de abajo, y se dibujan el hilo de los denunciantes: flecha **denuncia** de Guamán Poma a Túpac Amaru II, `LA MISMA TRADICIÓN` (Q, p. 112), y de Túpac Amaru II a los corregidores, `ABOLIR CORREGIDOR` (Q, p. 113). La foto de Ulloa se enciende a la vez; la cámara se abre para verlos juntos.
- **«Fue apresado y ejecutado»** se queda afuera: la silueta sola sobre el negro, quieta, con la música en la pausa de 2 s, como en el A2. No se muestra la ejecución, no va fecha, no hay chinche ni sello en ese momento.
- Afuera, 1784 (la pizarra tacha `CORREGIDOR` y `REPARTO`), las intendencias, la cita de «la misma autoridad despótica».
- **Vuelta**, después de «llamaron a Madrid a su sucesor» (pausa de 1,5 s), en tres tandas de dos rótulos:
  1. foto de Areche (silueta) con flecha **cargo** de la Corona: `VISITADOR, 1777` (Q, p. 110; p. 114, n. 132) y flecha **denuncia** de Ulloa a Areche: `COPIA DEL «DISCURSO»` (Q, p. 61, n. 2; p. 110);
  2. flecha **castigo** de la Corona a los corregidores: `CARGO ABOLIDO, 1784` (Q, p. 114), con la ficha `CORREGIDORES` tachada por el corrector; encima, la ficha `INTENDENTES Y SUBDELEGADOS` (misma forma, la tapa a medias) con flecha **cargo** `INTENDENCIAS, 1784` y flecha **flujo** a los indios: `EL REPARTO SIGUIÓ` (Q, p. 117);
  3. ficha de Escobedo con flecha **cargo** `LLAMADO A MADRID` (Q, p. 116; relevo, no sanción). Y, sin golpe, en tinta, el sello `EJECUTADO` sobre la ficha de Túpac Amaru II (la música todavía baja).
- **Recortes:** ninguno.
- **Sin cameo** (rebelión y ejecución).
- **Respiros de montaje nuevos:** +4 s en la vuelta final. **Total: +4 s.**

**Sonido:** la música sube con la rebelión y es protagonista solo en la pausa de 2 s después de «ejecutado», sin voz encima. Después, baja.

**Fuente:** Q, p. 110 (Areche, sus poderes y «una copia personal del confidencial "Discurso"»); p. 114, n. 132 (Areche activo en 1777-1780); p. 61, n. 2 (la copia «Del uso del Sr. Dr. D. José Antonio de Areche»); p. 63 (la meta de las reformas); p. 112 (1780, Condorcanqui, Tinta, Túpac Amaru II, «otro reformador que criticaba la corrupción de los funcionarios coloniales», la vía legal); p. 113 (sus pedidos, los indios del campo «hartos de los abusos descritos ya antes por Guamán Poma y Ulloa», apresado y ejecutado; «la partida del impopular Areche»); p. 114 (1784, intendencias, abolición de corregimientos y reparto, rentas fuera de la injerencia del virrey, recaudación 1785-1795); p. 116 (1787, Escobedo llamado a Madrid); p. 117 («la misma autoridad despótica», «la venta forzada de mercaderías a los indios prosiguió»).

---

## ESC 8 — Residencias que no castigaban

Es la escena del balance y del sello: casi todo pasa en el corcho, con la cámara quieta, y aquí se cierran las actas que quedaron abiertas (Vega desde la ESC 0, Amat desde la ESC 6) y se completa la de Ulloa. Crece en voz (§12): el A2 decía de Amat solo lo que contaba Ulloa; la v3 da lo que dice Quiroz con su voz (**B2, aprobada por Gerson el 1 de diciembre**), y cierra el hilo de Ulloa con el derrumbe de 1786 (**B3, aprobado por Gerson**: entra, con animación o con recursos de Higgsfield). El derrumbe es la única salida del corcho en esta escena.

**Cambio:** de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo».

**VO:**
Pero a los que abusaban casi nunca los castigaron. [PAUSA 0,4s] Quiroz llama a los juicios de residencia mecanismos «de prominente ineficacia». [PAUSA 0,4s] Escribe que «la mayoría de las veces, los residenciados eran absueltos o reprendidos levemente». [PAUSA 1,2s]

Algunos virreyes perdieron el cargo, pero el libro no registra que alguno recibiera en su residencia una pena por corrupción. [PAUSA 0,8s]

Según Quiroz, Amat, el que acusó a Ulloa, se vio envuelto en múltiples corruptelas. [PAUSA 0,5s] Los cargos contra él iban del fraude de alto vuelo a la apropiación de joyas y propiedades. [PAUSA 0,6s] Antes de irse, a Amat también le exigieron fiadores, por cien mil pesos, para responder a los juicios. [PAUSA 0,5s] Nobles y mercaderes de Lima lo demandaron por más de setecientos cincuenta mil. [PAUSA 0,6s] El juicio de residencia de Amat es uno de los más largos que se guardan en los archivos, y el libro no dice cómo terminó. [PAUSA 1,5s]

Quiroz advierte que el historiador no es un juez: que no haya sentencias no quiere decir que no haya habido corrupción. [PAUSA 1,2s]

Los castigos claros que cuenta el libro cayeron sobre funcionarios medianos, o sobre los que denunciaban. [PAUSA 0,6s] En Huancavelica, por ejemplo, un intendente metió presos a tres empleados y les confiscó sus bienes. [PAUSA 1,2s]

En mil setecientos ochenta y seis, una parte de la mina de Huancavelica se vino abajo. [PAUSA 0,5s] Un viejo minero declaró después que, desde que Ulloa la entregó, todos aseguraban que se iba a caer. [PAUSA 1,5s]

Entonces, ¿quién podía pararlo? [PAUSA 0,5s] Ulloa perdió, Túpac Amaru fue ejecutado y los reformadores fueron relevados. [PAUSA 0,5s] Alfonso Quiroz lo dice así: «A pesar de serios intentos por efectuar reformas, la corrupción profundamente arraigada venció». [PAUSA 2,5s]

**Voz v3:** toma nueva de s08 (17 frases; el A2 tenía 9). Se regraba en todo caso, porque Gerson aprobó el derrumbe (B3, frases 13 y 14). **Las frases 5 a 9 (Amat con la voz de Quiroz, pp. 106-109) entran en la toma: B2, aprobada por Gerson el 1 de diciembre de 2026 (§15).**

| # | Frase | Marca |
|---|---|---|
| 1-3 | «Pero a los que abusaban…», «Quiroz llama…», «Escribe que…» | IGUAL |
| 4 | «Algunos virreyes perdieron el cargo, pero el libro no registra que alguno recibiera en su residencia una pena por corrupción.» | IGUAL en texto; la pausa pasa de 0,5 a 0,8 s y la oración cierra su párrafo |
| 5 | «Según Quiroz, Amat, el que acusó a Ulloa, se vio envuelto en múltiples corruptelas.» | NUEVA · aprobada (B2, §15) |
| 6 | «Los cargos contra él iban del fraude de alto vuelo a la apropiación de joyas y propiedades.» | NUEVA · aprobada (B2, §15) |
| 7 | «Antes de irse, a Amat también le exigieron fiadores, por cien mil pesos, para responder a los juicios.» | NUEVA · aprobada (B2, §15) |
| 8 | «Nobles y mercaderes de Lima lo demandaron por más de setecientos cincuenta mil.» | NUEVA (el dato estaba solo en pantalla, en el respiro R5; «nobles y mercaderes»: Torre Tagle, Oselle, Bellavista, pp. 108-109) · aprobada (B2, §15) |
| 9 | «El juicio de residencia de Amat es uno de los más largos que se guardan en los archivos, y el libro no dice cómo terminó.» | NUEVA (recupera, con otra forma, el recorte R5) · aprobada (B2, §15) |
| 10 | «Quiroz advierte que el historiador no es un juez: que no haya sentencias no quiere decir que no haya habido corrupción.» | CAMBIA (antes: «Y advierte…»; ahora la oración anterior ya no nombra a Quiroz) |
| 11 | «Los castigos claros que cuenta el libro cayeron sobre funcionarios medianos, o sobre los que denunciaban.» | CAMBIA (antes: «…que cuenta Quiroz…»: Quiroz va en la oración anterior) |
| 12 | «En Huancavelica, por ejemplo, un intendente metió presos a tres empleados y les confiscó sus bienes.» | NUEVA (el dato estaba solo en pantalla) |
| 13 | «En mil setecientos ochenta y seis, una parte de la mina de Huancavelica se vino abajo.» | NUEVA · aprobada (B3). **Escribano:** «Santa Bárbara» no se había dicho nunca en la voz y el oyente no sabía que era la mina de Huancavelica; el nombre pasa a la nota en pantalla (Q, p. 59: «la legendaria mina de mercurio de Santa Bárbara») |
| 14 | «Un viejo minero declaró después que, desde que Ulloa la entregó, todos aseguraban que se iba a caer.» | NUEVA · aprobada (B3). **Escribano:** «el marino» remitía a una palabra dicha diez minutos antes, en la ESC 0; el minero mismo lo nombra («del señor [Antonio de] Ulloa»). «Ulloa» vuelve en la frase 16, no en la siguiente |
| 15-16 | «Entonces, ¿quién podía pararlo?», «Ulloa perdió…» | IGUAL |
| 17 | «Alfonso Quiroz lo dice así: “A pesar de serios intentos por efectuar reformas, la corrupción profundamente arraigada venció”.» | CAMBIA (§14: a veces se dice su nombre completo; aquí, porque es su respuesta a la pregunta del episodio y su medallón está a la vista) |

Palabras de la toma: 261 (antes, 263). Duración estimada: unos 98,5 s a la velocidad medida del episodio.

**Imagen:**
- La cámara quieta durante casi toda la escena, sobre el corcho: es el respiro después de dos picos. Solo se acerca, `natural`, a la pieza que la voz nombra, y se queda. La única salida es el derrumbe de 1786.
- «de prominente ineficacia»: la silueta del juez de residencia (ESC 4) se ilumina. La cita entera, en una tarjeta clavada debajo. Una fila de sellos chicos cae en la esquina, `ligero`: `ABSUELTO`, `REPRENDIDO`, `ABSUELTO`. Ninguno rojo.
- «Algunos virreyes perdieron el cargo»: se encienden tres fichas de la columna de virreyes: Castelldosrius (ya sellado en la ESC 3), Guirior (nuevo, ver Expediente) y Pezuela (ficha apagada, sin foto todavía: entra en la ESC 10). Debajo de las tres, en tira: `PENA POR CORRUPCIÓN EN SU RESIDENCIA: NINGUNA EN EL LIBRO` (el rótulo anterior se leía al revés, con el resultado al final de una frase de nueve palabras).
- «Según Quiroz, Amat…»: la cámara va al acta de Amat, clavada vacía desde la ESC 6, y se queda quieta mientras se llena con la voz (ver Expediente).
- «el historiador no es un juez»: la tarjeta con la cita textual completa, clavada junto al acta de Amat: el análisis «no debe asumir, por tanto, el papel de jueces anacrónicos del pasado» y «la falta de sentencias condenatorias no implica que no haya habido corrupción» (Q, p. 43).
- «Los castigos claros»: la cámara se abre a la columna de los sellos: las fichas que ya tienen un castigo se encienden (Alasta, el oficial del Consulado de 1711) y entra la nota nueva de los tres empleados (ver Expediente). Ulloa no se enciende: lo acusaron, pero el libro no da su sentencia.
- **«En mil setecientos ochenta y seis»: el derrumbe** (B3, aprobado por Gerson; **[ANIMACIÓN o HIGGSFIELD]**). La cámara entra `pesado` en la foto de Huancavelica clavada en la ESC 0, y la foto se vuelve el corte de la galería en grabado de la ESC 4, el mismo de los estribos adelgazados y tapados con desmonte de la ESC 5. Con «se vino abajo», una parte del techo cede sobre los estribos: la roca baja `tenso`, se asienta sin rebote (piedra, CLAUDE §4) y queda una nube de polvo que se posa despacio, `ligero`, en la pausa. **Sin personas dentro**: el libro no dice que muriera alguien, y no se le suma una víctima que no da. Dos caminos, a decidir por costo antes del lote (`CONTINUAR.md`): (a) por programación en Remotion, con la galería ya hecha partida en tres o cuatro capas de roca que caen (0 créditos); (b) un clip corto de Higgsfield a partir de la imagen fija del interior de la mina del A1 (`imagenes/higgsfield/`), con la indicación de no poner figuras humanas. Se prefiere (a): la galería ya existe, y un clip generado rompe con el grabado del resto. Ficha: `1786 · SE DERRUMBA UNA PARTE DE LA MINA DE SANTA BÁRBARA, EN HUANCAVELICA`.
- **«Un viejo minero»** (B3; **[HIGGSFIELD]** si no sale de la hoja de siluetas): de vuelta en el corcho, al lado de la foto de Ulloa, la silueta de un minero viejo, de pie, sin rasgos (es una persona real sin nombre: va como los mitayos del A1, sin rostro identificable), con una tarjeta que lleva la cita textual de a dos renglones: «DESDE LA ENTREGA [DE LA MINA] DEL SEÑOR [ANTONIO DE] ULLOA, ASEGURABAN TODOS DEBÍA CAERSE O SENTARSE AQUELLA PARTE DE LA MINA» · glosa chica `SENTARSE: HUNDIRSE` · `DEMANDA EN LA RESIDENCIA DEL INTENDENTE MÁRQUEZ DE LA PLATA, 1791 · Q, P. 118, N. 142`. El sello `ACUSADO` de Ulloa no se toca: el libro no lo absuelve.
- «Ulloa perdió»: en el acta de Ulloa entra el último campo, `SENTENCIA DE SU RESIDENCIA: NO CONSTA EN EL LIBRO`.
- «Entonces»: la cámara sube a la ficha de la pregunta, arriba al centro. Con «Alfonso Quiroz», su medallón (`medallon-quiroz-b.png`) entra en el carril de abajo, fuera del corcho, con la ficha `ALFONSO W. QUIROZ · HISTORIADOR`. Debajo de la pregunta, el corrector escribe la respuesta de Quiroz, entre comillas. Tamaño grande, sola, quieta durante la pausa de 2,5 s; después, el corcho completo de la sección III (ver Expediente).

**Expediente:**
- **Entrada y vuelta.** Sale del corcho una sola vez, para el derrumbe de 1786, y vuelve con «un viejo minero». Lo de afuera del A2 (la balanza, la fila de expedientes, la pila de legajos de Amat, las dos columnas de la pizarra) pasa a ser piezas del corcho.
- **Qué se clava, en este orden:**
  1. con «ineficacia»: flecha **protección** (cinta cuadriculada, verde), de los jueces de residencia a los corregidores: `ABSUELVE O REPRENDE` (Q, p. 69);
  2. con «perdieron el cargo»: la foto de Guirior (silueta de virrey) y flecha **castigo**, tachada por el corrector (el castigo que faltó), de los jueces de residencia a Guirior: `JUEZ: «BUEN VIRREY»` (Q, p. 112; solo `«BUEN VIRREY»` sobre una flecha de castigo tachada no decía quién lo dijo). Sello `ABSUELTO`, azul. En el respiro, una nota chica al lado, sin voz: `SEGÚN ARECHE, EL JUEZ ERA AMIGO DE LOS AGENTES DEL VIRREY · Q, P. 112`; si el respiro no llega, la nota sale;
  3. **el acta de Amat**, campo por campo, cada uno con su palabra de la voz (fuentes en la tabla de abajo), y su flecha **deuda** (ondulada, violeta), de los particulares a Amat: `DEMANDAS: +750 000` (Q, p. 109), con «demandaron». Con «también le exigieron fiadores», la ficha de Alasta (`SU FIADOR`, ESC 6) parpadea una vez: es el eco. Con «no dice cómo terminó», flecha **castigo** tachada, de la Corona a Amat: `SENTENCIA: NO CONSTA` (Q, p. 106, n. 108), y cae el sello `SIN PENA REGISTRADA`, rojo, más chico y con borde distinto del de `IMPUNE` (§13). Un recorte de **lupa** levita sobre el campo vacío de la sentencia;
  4. con «metió presos a tres empleados»: nota `TRES EMPLEADOS DE LA MINA · MARROQUÍN, SÁNCHEZ TAGEL, GARCÍA`, y flecha **castigo** de la ficha `INTENDENTES Y SUBDELEGADOS` (ESC 7) a la nota: `PRESOS Y SIN BIENES` (Q, p. 118, n. 142; por orden del intendente Márquez de la Plata: la flecha sale del intendente, que es quien nombra la voz, y no de la Corona). Sello `PRESOS Y SIN BIENES`, tinta; al lado, la ficha `UN OFICIAL DEL CONSULADO · 1711` con flecha **castigo** de la Corona: `PERDIÓ SU PUESTO` (Q, p. 96: destapó un contrabando), sin voz;
  5. **el acta de Vega**, en un respiro sin voz después de «les confiscó sus bienes» (el contraste: los empleados presos, el interino de las cuentas sin pena): se llena el acta que quedó vacía en la ESC 0, flecha **castigo** de Ulloa a Vega `ORDEN DE SACARLO` (Q, p. 87; el libro no dice que se cumpliera), sin cadena ni lentes (su monto es la versión de Ulloa: §15) y sello `SIN PENA REGISTRADA`. La nota de los veedores (ESC 5 y 6) recibe el mismo sello;
  6. con «se vino abajo» y «un viejo minero»: la nota y la tarjeta de la cita (ver Imagen), clavadas con hilo a la foto de Huancavelica y a la de Ulloa;
  7. con «Ulloa perdió»: el campo de la sentencia en el acta de Ulloa (ver «El acta de Ulloa»).
- **El acta de Amat** (campos; el texto en pantalla es el del reparto, ajustado a lo que la voz dice):

| Campo | En pantalla | Entra con | Fuente |
|---|---|---|---|
| Foto | `medallon-amat.png` recortado a foto con clip (silueta de virrey si la licencia no se confirma) | «Amat» | — |
| Nombre, cargo y años | `MANUEL DE AMAT Y JUNYENT · VIRREY DEL PERÚ · 1761-1776` | «Amat» | Q, p. 87 |
| Qué hizo | `«MÚLTIPLES CORRUPTELAS»: DEL FRAUDE DE ALTO VUELO A LA APROPIACIÓN DE JOYAS Y PROPIEDADES` | «corruptelas» | Q, p. 106 |
| Cuánto | `PREMIO ESTIMADO: 0,3 MILLONES DE PESOS AL AÑO (CUADRO 1.1) · UNO DE LOS TRES VIRREYES QUE MÁS AMASARON` · `SOBORNO QUE PEDÍA AL GOBERNADOR: 10 000 PESOS, SEGÚN ULLOA`. Con este campo se pegan sobre su foto la **cadena grande y un par de lentes** (ver «La exageración»): es por lo que amasó, no una sentencia, y el sello sigue siendo `SIN PENA REGISTRADA` | «fraude» | Q, p. 124; p. 123; p. 88 y n. 68 |
| Lo denunció | `ULLOA, COMO VIRREY VENAL · NOBLES Y MERCADERES DE LIMA: DEMANDAS POR MÁS DE 750 000 PESOS` (sin comillas: «virrey venal» son palabras de Quiroz, no una cita de Ulloa; y «nobles y mercaderes» es lo que dice la voz) | «demandaron» | Q, p. 88; pp. 108-109 |
| A quién perjudicó | `ANTONIO DE ULLOA · JUAN DE ALASTA · LOS NOBLES Y MERCADERES QUE LO DEMANDARON` | (respiro de 1,5 s) | Q, p. 88; p. 90; p. 109 |
| Qué le pasó | `LE EXIGIERON FIADORES POR 100 000 PESOS PARA RESPONDER A LOS JUICIOS · SU RESIDENCIA, DE 1777, OCUPA 121 PIEZAS DE ARCHIVO · SENTENCIA: NO CONSTA EN EL LIBRO` | «fiadores» y «no dice cómo terminó» | Q, p. 108; p. 106, n. 108 |
| Sello | `SIN PENA REGISTRADA` (base INF: el libro no da la sentencia) | «terminó» | reparto, `que_le_paso_base` |
| Fuente | `Q, PP. 88, 90, 106-109, 123-124` | con el sello | — |

- **El acta de Vega** (llena en silencio): `PABLO DE LA VEGA Y BÁRCENA · GOBERNADOR INTERINO DE HUANCAVELICA · 1755-1758` · qué hizo `NO ENTREGÓ LAS CUENTAS DEL TESORO, DE LOS MINEROS Y DEL AZOGUE` · cuánto `MÁS DE 30 000 PESOS AL AÑO, SEGÚN ULLOA: MÁS DE 150 VECES EL SUELDO DE UN TRABAJADOR LIBRE DE LA MINA (CÁLCULO NUESTRO)` · lo denunció `ANTONIO DE ULLOA` · a quién perjudicó `LA CORONA Y SU REAL HACIENDA` · qué le pasó `UNA ORDEN PARA SACARLO; NINGUNA PENA EN EL LIBRO` · sello `SIN PENA REGISTRADA` · fuente `Q, P. 84; P. 85 Y N. 59; P. 87` (el acta de la muestra 18c del laboratorio).
- **El corcho completo de la sección III**, al final, después de la cita: la cámara se abre `solemne` y se queda quieta. Se leen, sin voz, solo los sellos: a la izquierda los `SIN PENA REGISTRADA` (Vega, veedores, Amat) y el `ABSUELTO` de Guirior; a la derecha los castigos (Alasta, el oficial de 1711, los tres empleados, Túpac Amaru II). El rojo va solo en la columna de los que no tuvieron pena.
- **Recortes:** la lupa sobre la sentencia de Amat; la cadena y los lentes de Amat (grande, un par); Vega, sin exageración (§15). La v3 decía «ni cadena ni lentes» porque es la escena de «el historiador no es un juez»; Gerson decidió el 1 de diciembre ponerlos a todos los que robaron mucho (§14). No chocan: la exageración mide lo que la fuente dice que amasaron, y el sello sigue diciendo que el libro no registra pena.
- **Sin cameos** (está el sello de Túpac Amaru II, el derrumbe y la cita del minero).
- **Respiros de montaje nuevos:** +9 s para el acta de Vega (unos 150 caracteres nuevos; el resto ya estaba escrito), cortados en la pausa de 1,2 s después de «bienes», y +1,5 s para su equivalencia nueva (unos 70 caracteres); +1,5 s para el campo «cuánto» de Amat, que creció; +1,5 s para que el polvo del derrumbe se asiente, en la pausa de 0,5 s después de «se vino abajo»; +5 s para el corcho completo, después de la pausa de 2,5 s de la cita. **Total: +18,5 s.**

**Sonido:** casi sin música; solo papel, chinches y sellos. El sello `SIN PENA REGISTRADA` de Amat suena más seco que los demás (es el que contesta la pregunta). En el derrumbe, un solo retumbo sordo y lejano cuando la roca se asienta, sin golpe de efecto, y después el goteo de la mina de la ESC 4; la música baja y no vuelve hasta la cita (la v3 no ponía sonido porque no dibujaba el derrumbe; ahora se ve, y una roca que cae en silencio se siente falsa). En la cita final, una nota grave, sostenida, que se apaga en la pausa; con el corcho completo, la música vuelve muy baja.

**Fuente:** Q, p. 69 («mecanismos administrativos tradicionales de prominente ineficacia»; «La mayoría de las veces, los residenciados eran absueltos o reprendidos levemente»); p. 95 (Castelldosrius, 1709); p. 111 (Guirior, reemplazado en 1780); p. 112 (el juez de Guirior concluyó que había sido buen virrey; según Areche, era amigo de los agentes del virrey); p. 121 (Pezuela, 1821); **p. 106** (Amat «se vio envuelto en múltiples corruptelas»; «Su juicio de residencia es uno de los más largos y complicados que se encuentran en los archivos»; cargos «desde el fraude y la corrupción de alto vuelo a otros de poca monta, como la apropiación de joyas y propiedades») y n. 108 (residencia de 1777, 121 piezas); **p. 108** («se le exigió fiadores para garantizar la elevada suma de 100.000 pesos con que responder a los juicios que se le siguieron»); **pp. 108-109** (entre los que se quejaron, «el acaudalado mercader y exoidor marqués de Torre Tagle», el conde del Valle de Oselle y el marqués de Bellavista; «Estos y otros particulares demandaron a Amat por más de 750.000 pesos»); **p. 124**, cuadro 1.1 (premio de Amat, 0,3 millones de pesos al año); **p. 118 y n. 142** (el intendente Márquez de la Plata «inmediatamente los puso presos, les confiscó sus bienes»: Marroquín, Sánchez Tagel y García; el colapso de la mina de Santa Bárbara en 1786; un viejo minero: «desde la entrega [de la mina] del señor [Antonio de] Ulloa, aseguraban todos debía caerse o sentarse aquella parte de la mina», en la demanda de 1791 de la residencia de Márquez); p. 96 (el oficial del Consulado); p. 90 (Alasta, fiador de Ulloa); p. 87 (la orden para evacuar a Vega); p. 43 (el historiador no es juez); p. 126 («A pesar de serios intentos…»). Las páginas en negrita son nuevas en la voz y se cotejaron en `../../bibliografia/quiroz-2013-texto/` (parte 2). «El libro no registra» una pena y «no dice cómo terminó» son inferencias nuestras por ausencia (ver fuentes.md). **Pasada de fe:** p. 59 (Ulloa recibe «la supervisión de la legendaria mina de mercurio de Santa Bárbara», que es la mina de Huancavelica: cierra el [VERIFICAR] de la v3); p. 123 (Castelldosrius, Amat y Pezuela, «los virreyes que amasaron las mayores ganancias privadas»: la cadena y los lentes de Amat); la sentencia de Ulloa que no consta, [INF] por ausencia en las pp. 83-127.

---

## ESC 9 — La cuenta de la colonia

Es la primera cuenta de la serie. El método se explica aquí, en dos frases, y en los demás episodios solo se recuerda.

**Cambio:** de «se robaba» a «costaba el equivalente a entre tres y seis de cada diez pesos que gastaba el virreinato».

**VO:**
Por eso Quiroz no buscó condenas: sacó la cuenta. [PAUSA 1s]

Primero suma lo desviado: el premio del virrey, lo que sacaban los cargos, las deudas sin cobrar y los impuestos perdidos por el contrabando. [PAUSA 0,6s] Después compara esa suma con lo que gastaba el virreinato y con el tamaño de toda su economía, el PBI. [PAUSA 0,8s] Para la colonia, estima el PBI a partir de la plata. [PAUSA 0,4s] Y advierte que su cálculo del costo es provisional y conservador. [PAUSA 1,5s]

En los años de este episodio, según la década, la corrupción costó el equivalente a entre tres y seis de cada diez pesos del gasto. [PAUSA 2s]

En la mayoría de esas décadas eran unos dos millones de pesos al año. [PAUSA 0,5s] Por cuenta nuestra, eso alcanzaba para el sueldo de un año de diez mil trabajadores libres de la mina. [PAUSA 1,5s]

Frente a toda la economía, la proporción era mucho menor: entre dos y cinco de cada cien pesos. [PAUSA 1,2s]

Entonces, según Quiroz, el abuso que denunció Ulloa costaba el equivalente a entre tres y seis de cada diez pesos del gasto. [PAUSA 2s]

**Voz v3:** sin cambios: se conserva `voz/s09.mp3` del A2 (10 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- Es la escena del gráfico (DIRECCION §2.10: cada barra es un dato real y dice qué es). Va en motion graphics propio sobre papel, no en la pizarra [DEFINIR con Gerson: la guía deja la decisión al director].
  **[PROPUESTA del agente, 29 de noviembre de 2026; decide Gerson.]** Un solo pliego de papel milimetrado, a máquina, sobre la mesa del expediente (`fondo-mesa-expediente.png`), como la hoja de trabajo de Quiroz: el gráfico es un papel más del expediente, no una pantalla. En Remotion, una pieza nueva del catálogo, `CuadroPorDecada` (`src/escenas/` o `src/components/graficos/`), en SVG de 1920 × 1080, con props desde `escenas.json`: `serie` (década, valor y fuente de cada barra), `base` (`gasto` o `pbi`), `eje` fijo de 0 a 100 %, `crece` (0–1 por barra) y `subraya` (las barras que marca el corrector). Reglas: el eje no cambia entre las dos series, para que el paso al PBI se vea como una caída real y no como un cambio de escala; cada barra crece con `tramo(…, 'pesado')`, sin deformarse (CLAUDE §4), con su década y su porcentaje escritos a máquina al llegar; el tic por barra sale del mismo beat. Al cambiar de base, las barras bajan en su sitio (`pesado`) y el título del eje se reescribe (`% DEL GASTO DEL VIRREINATO` → `% DEL PBI`): las dos series nunca a la vez. La columna de los cuatro rubros sale de la pirámide del botín (la misma pieza que se desarma), los dos recipientes son la otra pieza nueva del inventario y la fila de diez monedas es `obj-27-moneda-plata.png` × 10, con el rojo de culpa en las que se encienden. Se prueba antes en `historia/laboratorio/` con una muestra de 5 s.
- «suma lo desviado»: la pirámide del botín de la ESC 5 se desarma: sus cuatro pisos se apilan como cuatro bloques de una columna, `pesado`, y cada uno se rotula al llegar con su nombre del cuadro 1.1: `I PREMIO DEL VIRREY` · `II OTRAS IRREGULARIDADES DE OFICIALES` · `III INEFICIENCIA LIGADA A LA CORRUPCIÓN` · `IV RENTAS PERDIDAS POR EL CONTRABANDO`. El bloque II es el más alto: se ve sin decirlo que lo grueso estaba abajo. El ejemplo de la suma va en dos líneas y solo durante la pausa de 0,6 s y el arranque de «Después compara» (unos 4,5 s de lectura): `CUADRO 1.1 · AMAT, 1761-1776` / `0,3 + 1,2 + 0,5 + 0,3 = 2,3 MILLONES DE PESOS AL AÑO`. Si no alcanza, sale.
- «lo que gastaba el virreinato»: a la derecha de la columna aparecen dos recipientes, uno al lado del otro: `GASTO DEL VIRREINATO` (chico) y `PBI · TODA LA ECONOMÍA` (grande). Solo brilla el que la voz nombra.
- «a partir de la plata»: dentro del recipiente del PBI, una barra de plata ocupa una décima parte: `SUPUESTO: LA PLATA ERA EL 10 % DEL PBI (7 % DESDE 1777, SOLO BAJO PERÚ)`.
- «provisional… conservador»: las palabras del libro, textuales y entre comillas, `«PROVISIONALMENTE» · «DE MODO CONSERVADOR» · Q, P. 122`, al mismo tamaño que el título del gráfico. Se quedan en la esquina hasta el final de la escena.
- «En los años de este episodio»: el gráfico de barras por década del cuadro 1.2, solo con las siete décadas del episodio; las barras crecen una por una, cada una con su década y su porcentaje: `1750-59: 59 %` · `1760-69: 55 %` · `1770-79: 43 %` · `1780-89: 38 %` · `1790-99: 28 %` · `1800-09: 33 %` · `1810-19: 41 %`. La cámara quieta.
- «entre tres y seis de cada diez»: una fila de diez monedas; según la barra que brilla, de tres a seis se ponen rojas. El corrector subraya `28 %` y `59 %`.
- «unos dos millones»: rótulo `COSTO ANUAL ESTIMADO, POR DÉCADA: ENTRE 1,3 Y 2,3 MILLONES DE PESOS`. «diez mil trabajadores»: la pila mínima de la ESC 0 (`UNOS 200 PESOS AL AÑO`) se multiplica en una cuadrícula hasta `× 10 000`, con `CÁLCULO NUESTRO: 2 000 000 ÷ 200`.
- «Frente a toda la economía»: el recipiente del PBI brilla y el del gasto se apaga; las mismas siete barras, ahora con el porcentaje del PBI, mucho más bajas: `ENTRE 2 % Y 5 % DEL PBI`. Nunca se ven las dos series a la vez (mapa-serie, «una sola serie por comparación»).
- En el extremo derecho, la barra `1810-19: 41 %` lleva una etiqueta que mira al episodio siguiente: `PRIMERA FILA DEL CUADRO A.7 · SIGUE EN EL EP. 2`.
- «Entonces»: el gráfico entero, la columna de los cuatro rubros y la fila de diez monedas quedan juntos, quietos, durante la pausa.

**Expediente:**
- **Quiroz, con su cara** (§14). Con «Por eso Quiroz no buscó condenas», su medallón (`medallon-quiroz-b.png`) entra en el carril de abajo, fuera del corcho, con `ALFONSO W. QUIROZ`, y sale cuando empieza el gráfico: es el autor de la cuenta que viene.
- **Salida.** Con «Por eso Quiroz no buscó condenas: sacó la cuenta», la cámara va del corcho completo de la sección III a la cartulina de la pirámide, entra en ella `pesado` y la cartulina se vuelve el pliego milimetrado del gráfico aprobado (`CuadroPorDecada`). Los cuatro pisos se apilan como las cuatro columnas del cuadro 1.1, como en el A2. Todo el gráfico sucede afuera, con su eje fijo y una sola serie a la vez.
- **Vuelta**, con el «Entonces» final: el pliego, ya con las siete barras y la fila de diez monedas, se clava en el corcho al lado de la pirámide. Las diez monedas quedan como **recortes** que levitan sobre el pliego (las de culpa, rojas). Nada más entra.
- **Sin cameo, sin acta, sin flecha** (los números son de Quiroz y se leen solos).
- **Respiros de montaje nuevos:** +3 s en la vuelta. **Total: +3 s.**

**Sonido:** la música vuelve, presente. Un tic por barra que crece. Nada de efecto en la cifra: la dice la voz.

**Fuente:** Q, p. 122 (las cuatro formas de costo, «estimar provisionalmente, de modo conservador», «Esta definición operativa de un costo desviado (directo e indirecto)… continuados… en el apéndice»); p. 123 (el cuadro 1.2 usa el PBI estimado «en base al valor de la producción de plata» y los gastos fiscales, «sobre la base de los totales del cuadro 1.1»); p. 124 (cuadro 1.1, columnas I a IV, Amat); p. 125 (cuadro 1.2: 59, 55, 43, 38, 28, 33 y 41 % del gasto; 4, 4, 3, 5, 2, 3 y 4 % del PBI; costo de 1,3 a 2,3 millones; nota a, el 10 % y el 7 %); pp. 123 y 126 (el 88 % de 1710-1719 y su contexto); p. 551, cuadro A.7 (1810-1820, 41 %). El sueldo de diez mil trabajadores es cálculo nuestro con la p. 85.

---

## ESC 10 — Lo que hereda la república

**Cambio:** de «se acaba la colonia» a «el sistema pasa a la república».

**VO:**
Pero la colonia se acabó, y su sistema no. [PAUSA 0,5s] En mil ochocientos veintiuno, el virrey Pezuela fue depuesto, según Quiroz, «por sus claras falencias, defectos militares y venalidad». [PAUSA 0,5s] Lo depuso el general La Serna, y para Quiroz quizás fue el primer golpe militar moderno del Perú. [PAUSA 1,2s]

La colonia dejó también un crédito público: préstamos con interés que la élite le hacía al tesoro. [PAUSA 0,5s] La república se quedó con él. [PAUSA 0,6s] Y sus caudillos, según Quiroz, «heredaron la influencia de los oficiales militares del tardío sistema colonial». [PAUSA 1,5s]

El informe secreto de Ulloa y Juan se publicó recién en mil ochocientos veintiséis, en Londres. [PAUSA 0,4s] Un comerciante inglés lo editó para advertir sobre las malas condiciones políticas y de inversión que heredaban las nuevas repúblicas. [PAUSA 0,8s] Para entonces, el Perú ya le debía plata a Londres. [PAUSA 1,5s]

Entonces, la colonia se fue, pero dejó sus militares, sus préstamos y sus redes de favores. [PAUSA 1,5s] Próximo episodio: Saqueo patriota. [PAUSA 2s]

**Voz v3:** sin cambios: se conserva `voz/s10.mp3` del A2 (11 frases, todas IGUAL). Los respiros nuevos de esta escena son de montaje: se cortan en pausas que la toma ya tiene.

**Imagen:**
- «Pezuela»: la línea de tiempo llega a 1821, al final del capítulo. Medallón de Pezuela (`medallon-pezuela.png`, de un retrato de hacia 1825, dominio público; licencia de Higgsfield [VERIFICAR]). Ficha `JOAQUÍN DE LA PEZUELA · VIRREY 1816-1821 · DEPUESTO POR LA SERNA`. La cita textual, en rojo de corrector. Con «quizás», la palabra va en pantalla al mismo tamaño: `«QUIZÁS FUERA EL PRIMER GOLPE MILITAR MODERNO EN EL PERÚ»`.
- «crédito público»: en la pizarra, `CRÉDITO PÚBLICO = PRÉSTAMOS CON INTERÉS AL TESORO`. Una línea de tiempo corta: `1777 · SE CREA` y `1815 · SE REESTRUCTURA`. Un pagaré viaja `natural` de la colonia hacia el borde derecho de la pantalla, donde dice `REPÚBLICA`: cuánto era, se cuenta en el Ep. 2.
- «sus caudillos»: la silueta del oficial colonial se transforma en la de un caudillo con el mismo uniforme y otra banda. La cita, abajo.
- «Londres»: el mapa se abre `pesado` del Perú al Atlántico, hasta Londres. Sobre la ciudad cae el libro impreso: `NOTICIAS SECRETAS DE AMÉRICA · LONDRES, 1826 · EDITOR: DAVID BARRY`, con el rótulo chico `RECREACIÓN` (portada generada). Es el mismo manuscrito de la ESC 1, ahora impreso: el hilo se cierra.
- «ya le debía plata a Londres»: desde Lima sale hacia Londres una línea que se queda punteada, con la fecha `1822` en el extremo. No se explica: la pregunta queda abierta para el Ep. 2.
- «Entonces»: la pirámide del botín, el pagaré y la silueta del caudillo, juntos.
- Las pruebas de imprenta del libro se cierran sobre el capítulo 1, sin limpiarse. El índice de la serie, con el capítulo 1 encendido. Fundido a negro y tarjeta: **`PRÓXIMO · LONDRES, 1822 · SAQUEO PATRIOTA`**, con la gota de mercurio al lado de la fecha.

**Expediente:**
- **Salida.** Con «Pero la colonia se acabó…», la cámara entra en la ficha de Pezuela (apagada desde la ESC 8) y sale a la línea de tiempo de 1821, como en el A2 (crédito público, caudillo, Londres).
- **Vuelta**, con «Entonces, la colonia se fue…», en dos tandas: la foto de Pezuela (desde su medallón) se enciende, entra la ficha `GENERAL JOSÉ DE LA SERNA`, flecha **cargo** de La Serna a Pezuela: `LO DEPONE, 1821` (Q, p. 121) y sello `DEPUESTO`, gris (golpe, no juicio); con el sello se pegan sobre su foto la **cadena grande y un par de lentes** (premio de 0,3 millones al año, Q, p. 124; «venalidad», p. 121; entre los que más amasaron, p. 123); después, el recorte de un **pagaré** (objeto de 1777-1815) se clava en el borde derecho, con una flecha **deuda** que sale del tablero hacia la tira vacía `1822 →`: `CRÉDITO PÚBLICO, 1777` (Q, p. 115; p. 119; relación nueva, falta en `reparto.json`: de la élite que prestaba al tesoro, y que la república hereda); y el libro impreso *Noticias secretas de América* (Londres, 1826) se clava al lado del manuscrito del «Discurso»: el hilo se cierra en el tablero. Con él cae, en tinta y con su golpe, el sello **`CONTINÚA`** sobre el acta de Ulloa (§14: su acta no se cierra en este episodio; Ulloa y Jorge Juan vuelven en la ESC 5 del Ep. 2 con este mismo libro). Es el único `CONTINÚA` del episodio.
- **El corcho del episodio**, en la cola de 12 s (no suma tiempo): la cámara se abre del todo, quieta. El borde derecho queda vacío. La tarjeta final, `PRÓXIMO · LONDRES, 1822 · SAQUEO PATRIOTA`, se clava en ese vacío con una chinche, con la gota de mercurio al lado. Es la última imagen; el Ep. 2 abre en este mismo corcho.
- **Recortes:** el pagaré y el libro.
- **Sin cameo** (el gato y el cuervo ya salieron una vez cada uno).
- **Respiros de montaje nuevos:** +2 s en la vuelta y +1,5 s para el sello `CONTINÚA`. **Total: +3,5 s.**

**Sonido:** la música se apaga con «Para entonces». El tema del canal (quena sobre bombo y charango) entra solo, con el negro.

**Fuente:** Q, p. 123 y p. 124, cuadro 1.1 (Pezuela entre los que más amasaron; premio de 0,3 millones al año: la cadena y los lentes); p. 121 (1821, La Serna depone a Pezuela «por sus claras falencias, defectos militares y venalidad»; «el que quizás fuera el primer golpe militar moderno en el Perú»); p. 115 («los nuevos préstamos con intereses y un embrionario sistema de crédito público serían recién establecidos en 1777»); p. 119 (crédito «introducido en 1777 y reestructurado en 1815», sostenido por «una élite comercial y terrateniente», «un legado prominente para el Perú republicano»); p. 127 (los caudillos «heredaron la influencia de los oficiales militares del tardío sistema colonial»; las «redes de patronazgo»); p. 61 y n. 3 (1826, Londres, David Barry, «para advertir sobre las adversas condiciones políticas y de inversión»); Q, pp. 136-139 (los préstamos de Londres de 1822 y 1825, que cuenta el Ep. 2).

---

## Decisiones de la versión 3

Todo cambio de eje u orden espera el visto bueno de Gerson. El detalle, con el porqué de cada skill, está en `revision_manuscrito_v3.md`.

1. **El giro y la pregunta, al principio** (auditoría de YouTube §3, «el arreglo de fondo»; CLAUDE §7, pregunta en los primeros 15 s). **Aprobada por Gerson (B1, §15).** La v3 abre con «Huancavelica, 1758», el giro («e intenta limpiarla… el acusado es él») y la pregunta, a unos 10 s. Cumple la promesa del título recomendado («Llegó a limpiar la mina del rey y terminó acusado») en los primeros 8 s. El contexto (marino, mercurio, azogue) va después.
2. **Una voz que presenta el corcho** (ESC 0, frases 11 y 12). Sin ella, el tablero aparece sin decir para qué; con ella, el espectador sabe qué buscar en cada vuelta («qué hizo, a quién perjudicó y qué le pasó») y queda un bucle que paga la ESC 8.
3. **Amat con la voz de Quiroz** (ESC 8). En el A2, todo lo que se decía de Amat era versión de Ulloa (el soborno «según Ulloa»). El acta de Amat no se puede llenar con buena información (DIRECCION_EXPEDIENTE §3) sin lo que dice el libro: múltiples corruptelas, fiadores por 100 000, demandas por más de 750 000 (pp. 106-109). Recupera parte del recorte R5 que Gerson aprobó sacar el 29 de noviembre, con otra función: ya no es un dato suelto, es el acta que contesta la pregunta. **Aprobada por Gerson (B2, §15).**
4. **El derrumbe de 1786** (ESC 8, p. 118, n. 142). Cierra el hilo de Ulloa con un dato del libro y sin decir más que la página: la mina que entregó se vino abajo, y un minero dijo que todos lo veían venir desde entonces. No dice que el derrumbe probara que Ulloa tenía razón ni que muriera alguien. **Aprobada por Gerson (B3).**
5. **Los tres empleados presos, en la voz** (ESC 8). Estaban solo en pantalla; ahora son el ejemplo concreto de «funcionarios medianos» (CLAUDE §7: lo específico vence a lo genérico).
6. **La ESC 4 no crece en voz: crece en tiempo** (§12). Cuatro vueltas cortas al corcho (+10,5 s) dejan cada concepto clavado como flecha y dibujan el ciclo de tres pasos antes del «Entonces».
7. **Ninguna escena cambia de número**, para que `sNN` siga apuntando a la misma toma: la v3 regraba s00 (B1) y s08; la pasada de fe suma s05 (dos frases).
8. **Sellos:** ninguno dice «IMPUNE». Vega, los veedores y Amat llevan `SIN PENA REGISTRADA` (base INF del reparto).
9. **Cameos:** gato (sorpresa) en la ESC 0 y cuervo en la ESC 5; ninguno en las escenas de la mita, de Alasta ni de Túpac Amaru II.

## Decisiones de Gerson del 1 de diciembre (`../DIRECCION_EXPEDIENTE.md` §14) y pasada de fe

| # | Lo que decidió Gerson | Estado en este guion |
|---|---|---|
| B1 | Regrabar s00 con el giro y la pregunta al principio: **pidió explicación; aprobada el mismo día (§15)** | **Aplicada.** La voz de s00 queda como la propuso la v3, con la frase 11 del Escribano; se regraba |
| B2 | Amat con la voz de Quiroz: **pidió explicación; aprobada el mismo día (§15)** | **Aplicada.** Las frases 5 a 9 de s08 entran en la toma, que se regraba |
| B3 | Entra el derrumbe de 1786 con el viejo minero, con animación o recursos de Higgsfield | **Aplicada** (ESC 8): la voz se queda (dos frases corregidas por el Escribano), el derrumbe se anima sobre la galería de la ESC 4 y el minero va en silueta sin rasgos |
| B4 | La sorpresa del gato en el gancho | **Aplicada** (ESC 0): se queda donde estaba; fondo ocre (§15) |
| B5 | Cadena y lentes sobre la silueta de Castelldosrius | **Aplicada** (ESC 3): sobre la silueta, con dos pares de lentes por ser el premio más alto |
| B6 | Ulloa con acta completa, con todo lo que diga la literatura | **Aplicada**: «El acta de Ulloa», arriba; se llena en las ESC 1, 6 y 8 y cierra con `CONTINÚA` en la ESC 10 |
| B7 | Unos 14:34 está bien | **Aplicada**, con un ajuste: la pasada suma 18,5 s y queda en unos 14:52, dentro del máximo de unos 20 min (§14) |
| Generales | Cadena y lentes a todos los que robaron mucho, según el monto; `CONTINÚA` en las actas que siguen; Quiroz con nombre completo y medallón; `RECREACIÓN` en documentos generados con texto real; todo texto en pantalla pasa por el Escribano | **Aplicadas** (bloque «El expediente del Ep. 1» y cada escena). La pasada del Escribano cambió dos frases de s05 y tres de s08, y unos treinta rótulos: ver `revision_manuscrito_v3_fe.md` |

## Pendientes [VERIFICAR]

La lista que manda para el render sigue siendo la de `fuentes.md`; estos son los de la v3:

- La definición de **fiador** en la voz de la ESC 6 («el que respondía por Ulloa con sus bienes»). **El Escribano:** el sentido está respaldado por el uso del libro (p. 108: fiadores «para garantizar la elevada suma de 100.000 pesos con que responder a los juicios»), y la pizarra ya dice lo mismo que la voz («con sus bienes»). Sigue abierto solo el cotejo con el DLE, que no se pudo abrir desde esta sesión (el sitio de la RAE devolvió 403): es [DEF] y no bloquea el sentido, pero no se cierra sin la página.
- ~~Que la mina de Santa Bárbara es la de Huancavelica~~: **cerrado en la pasada de fe** con Q, p. 59 («la supervisión de la legendaria mina de mercurio de Santa Bárbara», en el párrafo de Huancavelica; ficha `../../bibliografia/quiroz-2013.md`, §6). Además, la voz ya no dice «Santa Bárbara»: lo dice la nota en pantalla.
- Retratos: ya hay medallones de Ulloa, Jorge Juan, Amat, Castelldosrius, Guirior, Pezuela y La Serna (`fuentes.md`, «Rostros del expediente»). Quedan por verificar la licencia de las salidas de Higgsfield y la CC BY-SA de las fotos de Castelldosrius y Guirior. Areche y Escobedo, sin retrato: siluetas propias.
- La glosa `SENTARSE: HUNDIRSE` (ESC 8) y `ALCABALA (IMPUESTO A LAS VENTAS)` (ESC 5): de memoria, por confirmar en el DLE.
- La licencia de las salidas de Higgsfield (`gpt_image_2_6`): corcho, chinches, cartulinas, recortes, gato y cuervo (`laboratorio/muestras/18-expediente/RECURSOS.md`).
- El envase del azogue en el siglo XVIII (badana, no el frasco de hierro del XIX) antes de usar el recorte.
