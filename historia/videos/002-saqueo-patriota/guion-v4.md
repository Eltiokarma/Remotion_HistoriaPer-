# EPISODIO 2 — Saqueo patriota (versión 4: el corcho como eje)

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, IEP/IDL, 2013) · episodio 2, 1777–1849
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Pregunta central:** ¿Cómo nace endeudado un país que acaba de liberarse? Suena hacia los 0:31 (el corcho abre un segundo antes que la voz) y se responde en dos tiempos: en la ESC 3 («lo que se tomó en nombre de la patria no desapareció: se volvió deuda») y en la ESC 5 (la deuda de Londres que quedó sin pagar).
**Pregunta de la segunda mitad:** «¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla?». Cierra la ESC 5. La primera mitad se responde en la ESC 7 (el guano) y la segunda en la ESC 9 (los comisionados y su premio). «¿Alguien pagó por todo lo anterior?» abre la lluvia de sellos de la ESC 9, y la que deja el episodio («¿y qué pasó cuando se pagó la de adentro?») va solo en la tarjeta final.
**Palabra del episodio:** *saqueo patriota* (título de Quiroz, p. 130). Va a pantalla completa, quieta, al final de la ESC 2, y después queda clavada como título de la mitad del corcho que es del Ep. 2.
**Duración estimada:** 1912 palabras de voz (1861 del v3, 45 nuevas del v4 y 6 de la pasada de fe). Con la velocidad **medida en este episodio** (A1: 1861 palabras en 676,6 s de voz, 165 palabras por minuto con pausas; 3,15 palabras por segundo de habla, sin pausas), la voz pasa de 676,6 s a **≈ 768 s (12:48)**: 16,7 s de frases nuevas con sus pausas y 74,8 s de pausas que se alargan. En pantalla, sobre los 702,8 s medidos del A1, **≈ 795 s (13:15)** con la tarjeta y el segundo de corcho del arranque. Es una estimación: se mide con la voz reconstruida. Detalle en `revision_manuscrito_v4.md`, §7.
**Estado:** versión 4 del 1 de diciembre de 2026, sobre el `guion-v3.md` con las seis decisiones de Gerson y el animatic A1 (`revision_A1_2026-12-01.md`), para la dirección nueva del expediente (`../DIRECCION_EXPEDIENTE.md`, §1–§13) y el reparto (`../expediente/reparto.json`). El v3 no se toca: es el historial. Qué cambió y por qué: `revision_manuscrito_v4.md`. **Pasada de fe del 1 de diciembre de 2026** (otro agente, que no escribió el texto): aplica las decisiones C1, C2, C3, C5 y C6 de Gerson y las generales de `../DIRECCION_EXPEDIENTE.md` §14, y corrige voz y pantalla. Acta y cambios: `revision_manuscrito_v4_fe.md`. **Decisiones cerradas el mismo día** (Gerson, «sigue tus recomendaciones», `../DIRECCION_EXPEDIENTE.md` §15): C4, «un juicio **en Inglaterra**» (la carta dice «en este país», escrita desde Londres); La Fuente con cadena mediana y Bolívar sin cadena; la flecha `acusada` entra en la convención de la serie; el nombre completo de Quiroz no se agrega en s01 (ya va en s09, con su medallón); la sorpresa del gato va sobre fondo ocre. Después de la fe, falta el visto bueno de Gerson al conjunto.
**Excepciones declaradas:** `pregunta-tardia` (la pregunta central suena hacia los 0:31; el bucle se abre a los 4 s). **Respiros largos dentro de la voz** (choque con LECCIONES n.º 3, que pide ninguna pausa de más de 1,5 s fuera del silencio): manda `DIRECCION_EXPEDIENTE.md` §12, que pide espacio sin narrar para que se lean las actas y las flechas. La música sigue debajo de cada respiro; el único silencio sin música sigue siendo el de la ESC 3.

Las marcas entre corchetes son de dirección: `[PAUSA 1s]` va a la voz; `[SILENCIO 2s]` quita también la música (una sola vez, en la ESC 3). **Corcho** dice qué pieza se clava, cuándo se sale a explicar y cuándo se vuelve, qué flecha entra en cada vuelta (con el `tipo` y el `texto` del reparto), qué acta se llena o se sella, qué recortes flotan y dónde entra el gato o el cuervo. **Imagen** dice qué se ve en cada salida, con su peso (`solemne`, `pesado`, `natural`, `ligero`, `tenso`) y por qué se mueve la cámara. **Fuente** da la página: Q es Quiroz 2013 y V es Vizcarra 2011. **Tomas** dice qué cambia en la voz grabada. Lo que va en pantalla no se lee en voz alta.

**Formato para los scripts.** Igual que el v3: cada escena es `## ESC n — Título` y su voz va entera bajo `**VO:**`, en párrafos separados por una línea en blanco, sin negritas dentro. `narracion_construir.py` quita los comentarios HTML antes de leer la voz, así que las dos marcas nuevas van como comentario y no se leen: `<!-- NUEVA -->` al final de una frase que no está en la voz grabada, y `<!-- RESPIRO: … -->` después de una pausa que se alargó para dar tiempo al corcho (§12). Las frases citan entre comillas angulares la palabra de la voz con la que entra cada imagen, para que `animatic_construir.py` las ancle en `narracion_tiempos.json`.

**Sonido y LECCIONES n.º 20.** Los ambientes que nombra cada **Sonido** (lluvia de Londres, mar, campanas, bolsa) siguen en espera: no se sintetizan. El cuarto del corcho suena a papel y a lámpara; cada pieza que se clava, un clic de chinche; cada acta, un tecleo corto de máquina mientras se llena y un golpe cuando cae el sello. Un efecto por beat, como siempre.

**Soles de hoy.** Como en el v3: toda cifra en libras, y las grandes en pesos, lleva en pantalla su equivalente con asterisco y la nota `* conversión aproximada` (vía del peso, decisión de Gerson del 1 de diciembre de 2026; `fuentes.md`).

Encadenamiento (no cambia: el corcho reorganiza la imagen, no el orden del relato):

```
ESC 0  Londres, 1822: el primer préstamo extranjero, nulo en la práctica por usura; llegó la mitad y se dejó de pagar.
       → PERO la deuda no empezó en Londres:
ESC 1  El país nace con dos deudas: la de adentro viene de la colonia y de la guerra.
       → POR ESO, con una guerra que pagar y sin dinero, los jefes tomaron lo que había:
ESC 2  San Martín y Monteagudo expropian; las haciendas terminan como premio de los oficiales.
       → POR ESO lo tomado dejó reclamos:
ESC 3  Bolívar sigue el camino; los préstamos forzosos se vuelven deuda que pagará la gente común.
       → POR ESO, sin crédito adentro, se pide afuera:
ESC 4  El primer préstamo lo negocian hombres con negocios propios en él.
       → PERO el segundo salió peor:
ESC 5  Llega la mitad, se deja de pagar, los diplomáticos terminan siendo acreedores.
       ¿Con qué iba a pagar el Perú, y quién iba a cobrar por arreglarlo?
       → PERO antes y después del impago, la plata seguía saliendo:
ESC 6  Barcos de guerra, contrabando de noche y autoridades que lo protegían.
       → PERO en las islas estaba con qué pagar:
ESC 7  El guano: el primer contrato va a un antiguo socio del banquero de los préstamos.
       → PERO el Estado no esperó a venderlo:
ESC 8  Los adelantos: el guano se gasta antes de venderse.
       → POR ESO, para volver a pedir afuera, había que arreglar Londres:
ESC 9  Se arregla Londres, los comisionados cobran, caen los sellos y la deuda de adentro sigue ahí.
```

**Curva de intensidad:** `3 · 2 · 3 · 4 · 3 · 4 · 3 · 5 · 3 · 3`, como el v3. La ESC 9 sube a 4 durante la lluvia de sellos y baja en el puente al Ep. 3.

---

## El corcho del Ep. 2

**Por qué es el eje.** El Ep. 2 tiene 32 personas, 20 colectivos y 72 relaciones en el reparto. Sin un lugar donde queden a la vista, el espectador no sabe, en la ESC 9, quién era Kinder ni por qué vuelve La Fuente. El corcho es esa memoria: cada salida explica una situación con sus imágenes de siempre, y cada vuelta deja clavado lo explicado.

**El cuarto.** Un solo lugar, siempre el mismo: el corcho en la pared; debajo, la mesa de las dos deudas del v3 (ADENTRO a la izquierda, AFUERA a la derecha); en la pared de al lado, la pizarra de tiza para los conceptos. La lámpara cuelga arriba a la izquierda. Bajar del corcho a la mesa, o girar a la pizarra, son las salidas que no entran en una foto.

**Geografía del tablero (constante en todo el episodio).**

| Zona | Qué va | Escenas |
|---|---|---|
| A la izquierda, el tablero del Ep. 1 | El corcho del Ep. 1 entero, tal como lo deja su guion vigente (`005…/guion-v3.md`, en curso): en penumbra, con sus sellos y su tarjeta `PRÓXIMO · LONDRES, 1822`, ahora volteada. Arriba al centro, su pregunta, `¿QUIÉN PODÍA PARARLO?`, con la respuesta de Quiroz debajo. El Ep. 2 retoma de ahí el pagaré del crédito público (con su flecha de deuda `CRÉDITO PÚBLICO, 1777` abierta hacia la tira `1822 →`), el piso `PREMIO DEL VIRREY` de la pirámide del botín, la flecha `PLATA PIÑA` (con la punta vacía: el cuervo del Ep. 1 se llevó el conito), el «Discurso» con las *Noticias secretas* (1826) al lado, la ficha del general La Serna con su flecha `LO DEPONE, 1821` y el pliego del cuadro de Quiroz, cuya barra `1810-19: 41 %` lleva la etiqueta `PRIMERA FILA DEL CUADRO A.7 · SIGUE EN EL EP. 2` | 0, 1, 2, 3, 5, 6, 9 |
| El panel nuevo, a la derecha del tablero viejo (el corcho crece: nada se quita) | Del mismo alto que el del Ep. 1 y casi el doble de ancho. Todo lo que sigue va en él | todas |
| Arriba a la izquierda del panel | La ficha de la pregunta del Ep. 2, igual a la del Ep. 1 y a su misma altura: las dos preguntas se leen una al lado de la otra | 0, 3, 5 |
| Arriba al centro del panel | El mapa de la ruta Lima–Londres, clavado de lado a lado. Se corta en rojo en 1826 y se cose en ocre en 1849 | 0, 4, 5, 9 |
| Centro del panel | El cofre de caudales con la ficha `EL ERARIO · ESTADO PERUANO`: la mayoría de las flechas llegan o salen de aquí | todas |
| Mitad izquierda del panel: **LIMA · ADENTRO** | Arriba, los libertadores y lo despojado (ESC 2–3); en medio, Riva-Agüero y La Fuente (ESC 4, 6); abajo, el Callao, las islas y la casa Gibbs (ESC 6–8) | 2, 3, 4, 6, 7, 8 |
| Mitad derecha del panel: **LONDRES · AFUERA** | Arriba, Kinder, los dos enviados y Robertson (ESC 4–5); abajo, los bonistas, los diplomáticos, Murrieta y los comisionados (ESC 5, 9) | 0, 4, 5, 9 |
| Fila de abajo, de borde a borde | **Las actas**, en el orden en que se abren. Al final del episodio esta fila es el balance: la columna de las penas hecha de sellos | 2, 3, 4, 5, 7, 9 |

Los lados no cambian nunca, como en la mesa. **Una sola pieza cruza de un lado al otro:** la ficha de Quirós, que se clava en Londres en la ESC 4 y cruza a Lima en la ESC 7 (es la yuxtaposición del episodio y el pico de la curva). Detrás de la zona de los rótulos el corcho va más liso y más oscuro (decisión de Gerson sobre el laboratorio, §13).

**Cómo se mira.** El corcho se mira quieto. La lámpara ilumina la zona que está hablando y deja el resto en penumbra; lo de las escenas anteriores sigue ahí, más oscuro. Nunca entran más de dos rótulos nuevos a la vez (§8). Las flechas se dibujan con el hervido «al dibujar» y quedan quietas con su rótulo (§13). Cuatro veces, al cierre de cada parte, la cámara se abre al corcho completo de esa parte y se queda quieta: después de la ESC 3, de la ESC 5, de la ESC 8 y al final.

**Quién entra y cómo** (las 52 piezas del reparto con `ep2`):

| Cómo | Quiénes | Por qué |
|---|---|---|
| **Foto con chinche** (retrato redibujado, recortado del medallón por programación) | San Martín, Monteagudo, Bolívar, Sucre, Riva-Agüero, La Fuente (`medallon-la-fuente-1825.png`), Gamarra, Castilla, Vidal y La Mar (estos dos, con la licencia de la foto del óleo `[VERIFICAR]`, `fuentes.md`); García del Río y Paroissien en una sola pieza (dos fotos bajo un clip, `LOS DOS ENVIADOS`); Echenique, foto chica dentro del grupo de los oficiales premiados | La voz los nombra, actúan en el relato y tienen retrato de dominio público |
| **Foto en silueta** (sin cara) | Kinder y Robertson | La voz los nombra y son el centro de Londres; no hay retrato. Ya tienen siluetas distintas: Kinder, la de chistera; Robertson, la suya (`fuentes.md`, «Siluetas propias») |
| **Ficha de cartulina sin foto** | Quirós (`FRANCISCO QUIRÓS (CON S)`, con `ALLIER · BARROILHET · DUTEY` debajo); los comisionados (un collage, `OSMA · BARREDA`, con `ASISTIDOS POR RIVERO`); las casas `ANTONY GIBBS & SONS` (ocre, con `MONTANÉ & CO.` debajo) y `CRISTÓBAL DE MURRIETA & CO.` | Quirós tiene retrato (`medallon-quiros.png`), pero va sin foto a propósito: el medallón de Quiroz aparece en este episodio y las dos caras no deben confundirse. Los comisionados van en collage porque Barreda no tiene retrato; la foto de Osma va en su acta. Las casas no llevan cara |
| **Documento clavado** (la pieza es su papel, con el nombre del autor en la ficha) | Los testigos y denunciantes: la carta de Tudor (1824), la cuenta de Ricketts, el diario de Witt (1825), la carta de Olmedo y Paredes (1826), el informe de Barrère (1831), el informe de Pickett (1841), la carta de Clay (1848), el folleto municipal de 1822 («algunos peruanos indignados») y el recorte de Mendiburu (1871) | Dejaron escrito lo que pasó: su papel dice más que una silueta, y así no quedan diez siluetas iguales en el tablero (README del reparto) |
| **Nota o recorte** (colectivos, nunca con cara) | El erario (el cofre), los bonistas (un bono de Londres), los realistas (el letrero `SE VENDE`), la élite comercial de Lima, las iglesias (el cáliz y el candelero), los oficiales premiados (una fila de fichas sin cara), los oficiales del ejército de Bolívar, el Congreso, la gente común, los diplomáticos en Londres (con `ITURREGUI` debajo), los contrabandistas (una barra de plata), los aduaneros, los funcionarios | El reparto lo pide: los colectivos van como recorte o nota |
| **En la ficha o el acta de otro** | Sánchez Carrión (acta de Bolívar), Proctor (ficha de Robertson), Fonseca (ficha de Vidal), Rivero (ficha de los comisionados), Allier, Barroilhet y Dutey (ficha de Quirós), Iturregui (nota de los diplomáticos) | Solo están en pantalla; una pieza propia les daría el mismo peso que a quien la voz nombra |
| **Ya están en el corcho** (tablero del Ep. 1) | Ulloa y Jorge Juan | Se retoman en la ESC 5: las *Noticias secretas* ya están clavadas junto a su «Discurso» |
| **Fuera del corcho** | El capitán Juan Delgado (pasa a la descripción del video) | Caso de provincias sin voz (comandante militar y teniente gobernador de Sayán, Q, p. 132); en el v3 pedía 4 s de lectura que ahora son del acta de Monteagudo |

**Las flechas.** Se dibujan **50 flechas**, que cubren **56 de las 72 relaciones** del reparto: una flecha puede llevar dos relaciones (la de San Martín a los dos enviados) o sumar rótulos (las tres deudas con los bonistas, en una sola flecha). Las otras 16 van escritas en una ficha o un acta, o se quedan en la salida. La tabla completa, relación por relación, está en `revision_manuscrito_v4.md`, §9. El tipo de cada flecha es el del reparto, con la forma fija de §13: dinero (lisa roja), cargo (en L), protección (cuadriculada), denuncia (rayada), deuda (ondulada), parentesco o negocio (doble, sin dirección), castigo (cadena de puntas), flujo (hueca), contrato (con lacre), despojo (dentada). El Ep. 2 no usa `favor`. Punteada: no pasó. Tachada: el castigo que falta. Con «?»: una acusación que el libro no da por probada (ver abajo).

**El hilo crudo** (decisión de Gerson, C1). Hilo de algodón crudo, sin teñir: color hueso, mate, más claro que el papel de las fichas y sin el brillo del hilo rojo. Dice una sola cosa: **esto viene del episodio anterior**. Se tiende desde una pieza del tablero del Ep. 1 hasta la pieza del Ep. 2 que la retoma, en el momento en que la voz o la pantalla hace el enlace (±0,5 s): la pieza vieja se ilumina un instante, el hilo corre hasta la chinche de la nueva y la pieza vieja vuelve a la penumbra. El hilo se queda: el corcho acumula. No lleva rótulo ni dirección, y nunca reemplaza a una flecha: si la relación tiene tipo, va su flecha; si solo hay continuidad, va el hilo. Nunca es rojo, porque el hilo rojo une a un implicado con su culpa, y el crudo une un episodio con otro. En el Ep. 2 hay cuatro: el piso `PREMIO DEL VIRREY` con la nota de los oficiales premiados (ESC 2), la ficha del general La Serna con la flecha de Bolívar y Sucre (ESC 3), la flecha `PLATA PIÑA` con la barra de los contrabandistas (ESC 6) y la barra `1810-19: 41 %` del pliego de Quiroz con la tarjeta de la cuenta (ESC 9). No son hilo la línea de lápiz entre las *Noticias secretas* y el sello `IMPAGO · 1826` (ESC 5), que solo marca que coinciden en el año, ni la flecha de deuda del pagaré (ESC 1), que es una relación con tipo.

**La flecha de una acusación** (decisión de Gerson, C3). En el laboratorio, la punteada quiere decir **no pasó** (el soborno que Vidal rechazó), y de una acusación no sabemos si pasó. Por eso la acusación no va punteada: va con el trazo entero de su tipo y un «?» grande del corrector sobre la punta, y su rótulo lleva debajo, chico, `SEGÚN LA ACUSACIÓN`. Es un estado nuevo, `acusada` (roja de dinero, «?» en la punta y `SEGÚN LA ACUSACIÓN`), que **entra en la convención de toda la serie** (Gerson, §15; `estado: "acusada"` en `../expediente/reparto.json`); falta en el laboratorio y en `Flecha.tsx` (hoy tiene `no_paso` y `tachada`). En el Ep. 2 va una vez: el dinero del erario a Riva-Agüero (ESC 4, Q, p. 138 y n. 27).

**Las actas** (§3). Siete, y una más corta en ocre. Se abren en la fila de abajo y se llenan con la voz o en un respiro; el sello cae cuando el libro dice qué le pasó a esa persona. Si el libro no registra ninguna pena, el sello dice **SIN PENA REGISTRADA**, nunca «IMPUNE» (§3; lab §13).

| Acta | Se abre | Se completa | Sello | Base del sello |
|---|---|---|---|---|
| Monteagudo | ESC 2 | ESC 2 | `EXPULSADO DE LIMA · 1822` (tinta) | Q, p. 130, n. 4 |
| Bolívar | ESC 3 | ESC 3 | `RECOMPENSADO · 1826` (ocre oscuro) | Q, p. 133 |
| Kinder | ESC 4 | ESC 5 | `SIN PENA REGISTRADA` (cae en la ESC 9) | INF: el libro registra que litigar era «un mal mayor», no una pena |
| La Fuente | ESC 4 | ESC 6 | `DESTITUIDO · 1831` → `MINISTRO DE HACIENDA · 1843` (cae en la ESC 9) | Q, pp. 153 y 158 |
| Quirós | ESC 7 | ESC 7 | `SIN PENA REGISTRADA` | INF: contrato rescindido en 1841 y siguió en el guano (Q, pp. 165, 167); ninguna pena |
| Osma y Barreda (dos hojas en una carpeta) | ESC 9 | ESC 9 | `SIN PENA REGISTRADA` | INF: el libro registra «creciente sospecha» (Q, p. 179), no una pena |
| La Mar (corta) | ESC 9 | ESC 9 | `DEVOLVIÓ LA HACIENDA` (ocre) | Q, p. 146, n. 48 |

Sin acta, con un sello chico sobre su ficha o su nota en la lluvia de sellos de la ESC 9: los oficiales premiados (`SIN PENA REGISTRADA`) y los aduaneros (`«RARA VEZ»`). **CONTINÚA** (§14). El acta de quien sigue en un episodio posterior no se cierra: además de su sello, lleva un sello chico en tinta, `CONTINÚA EN EL EP. N`. En el Ep. 2 son dos: La Fuente (`CONTINÚA EN EL EP. 3`, donde vuelve con Echenique, Q, p. 174) y Bolívar (`CONTINÚA EN EL EP. 4`: el pago que el Perú le debía se cobró en 1853, Q, p. 176). Quien no tiene acta lleva el mismo texto en un clip: la foto de Echenique (`CONTINÚA EN EL EP. 3`) y la ficha de Gibbs (`CONTINÚA EN EL EP. 4`: en el Ep. 3 no aparece, y en el Ep. 4 vuelve con la prórroga secreta de 1853). Los cuatro caen en el corcho completo del episodio.

**Quiroz** (§14). Su medallón (`medallon-quiroz-b.png`, el del Prólogo y el del Ep. 1) entra con su ficha `ALFONSO W. QUIROZ · HISTORIADOR` y, debajo, `HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)`, en el carril de abajo y **fuera del corcho**, como en el Ep. 1: el corcho es para los investigados, y él es quien investiga. Entra dos veces: con el primer «Según Quiroz» (ESC 1) y cuando la voz dice su nombre completo, al sacar la cuenta (ESC 9).

**RECREACIÓN** (§14). Todo papel generado con IA que lleva encima un texto real (una cita, un título o una fecha de la fuente) lleva en una esquina el rótulo `RECREACIÓN`, a máquina, en tinta, chico pero legible todo el tiempo que esté en cuadro. En el Ep. 2 son trece: el recorte del *Lincoln's Sun* (ESC 0), el folleto de 1822 (ESC 2), la carta de Tudor (ESC 3), la carta de los enviados (ESC 4), la carta de Olmedo y Paredes (ESC 5), el diario de Witt y la ley de aduanas (ESC 6), el papel de la época sobre el guano y el informe de Pickett (ESC 7), la carta de Clay (ESC 8), y el decreto de 1842, la frase de Castilla (si va en papel) y el recorte de Mendiburu (ESC 9). No lo llevan las fichas a máquina, las actas, los rótulos ni las tiras del corrector: son del expediente y no imitan un documento.

**Los recortes** (§11). Solo objetos de 1820–1850, en semitono con borde de tijera, que levitan mientras la voz habla y se pegan con un golpe al volver al corcho. **Cadena de oro y lentes oscuros** (`../DIRECCION_EXPEDIENTE.md` §11 y §14). Van sobre todos los que, según el libro, se llevaron mucho, y crecen con el monto. El tamaño se mide contra el Ep. 1 (`005…/guion-v3.md`, «La exageración»), para que la serie tenga una sola vara: allí la **grande** va sobre los virreyes que amasaron cientos de miles de pesos **al año** (Amat y Pezuela, 0,3 millones; Castelldosrius, 0,4 millones y dos pares de lentes, el mayor). Vega quedó sin cadena (§15: su cifra la da su acusador, Ulloa), así que la **chica** se estrena aquí, para quien el libro da por responsable sin cifra. El Ep. 2 suma un tamaño intermedio, **mediana** (cadena gruesa y un par de lentes), para una suma total de cientos de miles, menor que un año del premio de un virrey. En el Ep. 2 van tres veces:
- **La Fuente, mediana** (ESC 6): «desvió fondos públicos hasta amasar una fortuna de al menos 200.000 pesos», dicho por Quiroz con su voz (Q, pp. 142-143 y n. 36). Es la cifra más alta del episodio que el libro atribuye a una persona, y es menor que un año del premio de Amat.
- **Quirós, chica**, sobre su ficha sin foto (ESC 7): el «extremadamente rentable contrato monopólico» y «Fuentes independientes dan fe del pago de sobornos a las más altas autoridades para así conseguir estos contratos» (Q, p. 165). El libro no dice cuánto ganó.
- **Los comisionados, chica**, sobre el collage (ESC 9): el contrato «incluía un "premio" no revelado para los comisionados peruanos», y su comisión en bonos tuvo un beneficio que «más que duplicaron» (Q, p. 179). Sin cifra.

No van sobre Riva-Agüero (solo fue acusado), Kinder (el libro no le atribuye una cifra: lo que no llegó se fue en comisiones, costos e intereses cobrados de entrada), Bolívar (el millón se lo dio el Congreso: una recompensa, no un robo; decidido por Gerson, §15), ni sobre Monteagudo y San Martín (el libro no dice que se quedaran con lo expropiado).

**El gato y el cuervo** (§4). Dos apariciones, en respiros: **la sorpresa del gato** en la ESC 7, después de la ganancia de «al menos cincuenta por ciento», porque ahí el robo asombra (un monopolio de nueve años por noventa mil pesos); y **el cuervo** en la cola de la ESC 8, que se posa en la ficha de Gibbs, ladea la cabeza, mira a cámara y se lleva una moneda de la flecha de los adelantos. Ninguno aparece en las ESC 1 a 3 (la gente común, las iglesias, los realistas, el silencio) ni cerca de una nota de perjudicados.

---

## ESC 0 — Gancho: Londres, 1822

**Cambio:** de «la independencia trajo libertad» a «también trajo una deuda mal hecha».
**Intensidad:** 3.
**Carga en la voz:** 1822, 1 200 000 libras, 75 de 100, la mitad (4 en unos 33 s). La pregunta suena hacia los 0:31.

**VO:**
Londres, octubre de mil ochocientos veintidós. [PAUSA 0,5s] La guerra de independencia todavía no termina, y el Perú ya firma su primer préstamo extranjero: un millón doscientas mil libras esterlinas. [PAUSA 0,8s]

Un abogado de la Corona británica opinó que ese contrato era nulo en la práctica, por usura. [PAUSA 0,5s] De cada cien libras contratadas, solo se entregaban setenta y cinco. [PAUSA 0,8s] Con un segundo préstamo, el Perú recibió la mitad de todo lo prestado, y casi de inmediato dejó de pagar. [PAUSA 1,2s]

¿Cómo nace endeudado un país que acaba de liberarse? [PAUSA 3s]<!-- RESPIRO: vuelta al corcho; el contrato queda clavado con su sello y la pregunta (cola) -->

**Corcho:**
- **Abre en el corcho** como lo dejó el Ep. 1: la tarjeta `PRÓXIMO · LONDRES, 1822 · SAQUEO PATRIOTA` clavada en el borde derecho, con la gota de mercurio, y el tablero en penumbra detrás (1,0 s quieto, sin voz: es la única entrada del episodio que no lleva voz encima). La tarjeta se voltea (lo anunciado ya llegó) y la cámara corre a la derecha, pasa el borde del tablero viejo y llega al panel nuevo, vacío (`pesado`). Con la voz, una chinche clava en la mitad de Londres el contrato con su ficha `LONDRES · OCTUBRE DE 1822` (`tenso`, clic de chinche). Es la primera pieza del Ep. 2.
- **Salida** con «Londres»: la cámara entra en el contrato (`pesado`, 1,2 s) y el contrato se vuelve la mesa del despacho londinense de la imagen.
- **Vuelta** con «¿Cómo nace endeudado…?»: el contrato queda clavado con el sello `IMPAGO · 1826`, y la pregunta se escribe a máquina en una ficha de cartulina igual a la del Ep. 1 (`¿QUIÉN PODÍA PARARLO?`), que se clava arriba a la izquierda del panel nuevo, a la misma altura: las preguntas de los dos episodios quedan una al lado de la otra. Sin flechas todavía: la deuda con los bonistas entra en la ESC 1, cuando se define, y la de Kinder en la ESC 4, cuando se clava su silueta.
- Respiro: la pausa final pasa de 2 a 3 s (cola), para que el contrato y la pregunta queden quietos.

**Imagen:**
- Desde el contrato, el despacho londinense de noche: el contrato quieto, ficha a máquina `LONDRES · OCTUBRE DE 1822` (`natural`). Cámara quieta: hay que leer.
- «un millón doscientas mil libras»: `£1 200 000*` sobre el contrato y debajo, más chica, `≈ 690 MILLONES DE SOLES DE HOY*` (`solemne`). Es la única cifra que brilla.
- «libras esterlinas»: la tira `£ = LIBRA ESTERLINA, MONEDA BRITÁNICA` y la balanza con una libra y cinco pesos que queda nivelada (`pesado`), con `£1 ≈ 5 PESOS`. Se quedan hasta «Un abogado».
- «Un abogado de la Corona británica»: silueta del abogado y la cita en papel de periódico: `EL PROCURADOR GENERAL BRITÁNICO · LINCOLN'S SUN, 20 DE FEBRERO DE 1823` (con `RECREACIÓN`) y, debajo, en otro papel: `«virtualmente nulo por motivo de usura» · QUIROZ, P. 138`.
- «De cada cien libras»: la fila de cien monedas; medio segundo quieta y veinticinco se apartan hacia el borde, en rojo apagado (`tenso`, cascada de 2 a 4 cuadros). `SE ENTREGABAN 75 DE CADA 100 · PLAZO: 30 AÑOS · INTERÉS: 6 % ANUAL` y `100 LIBRAS ≈ 57 500 SOLES DE HOY*`. Las monedas se trasladan, no se deforman.
- «Con un segundo préstamo»: la fila se duplica arriba con `+ 1825`; la mitad de todo se va del cuadro (`pesado`).
- «dejó de pagar»: el sello en rojo apagado `IMPAGO · 1826` cae sobre el contrato (se pasa apenas de tamaño y vuelve).
- La pregunta: ya en el corcho (ver **Corcho**). Cámara quieta durante la pausa.

**Sonido:** el cuarto del corcho al abrir (lámpara, papel) y un clic de chinche; con la salida, la lluvia de una ventana londinense, papel y pluma. Un tic seco por cada moneda que se aparta (solo las cinco primeras). La música entra muy baja con la pregunta (ausente → presente).

**Fuente:** Q, p. 137 (préstamo de 1,2 millones de libras al 6 % anual); p. 138 y n. 25 (firmado en octubre de 1822; «virtualmente nulo por motivo de usura»; el *Solicitor General*, *Lincoln's Sun*, 20 de febrero de 1823; treinta años, 6 % y «solamente adelantaba 75 de 100 libras contratadas»); p. 139 («solamente recibió el 50 por ciento» de los dos préstamos); p. 136 (impagos «casi de inmediato»); V, p. 11 (moratoria de 1826); Q, p. 165 (5 pesos por libra); Q, pp. 130 y 133 (la campaña final de Bolívar). Soles: `fuentes.md`. El corcho del Ep. 1: su guion vigente (dependencia: ver `revision_manuscrito_v4.md`, §6).

**Tomas:** sin cambios de texto. Cambia una pausa (la final, 2 → 3 s): la escena se reconstruye con la toma que ya está.

---

## ESC 1 — Nacer debiendo

**Cambio:** de «un país nuevo empieza de cero» a «empieza con deudas de la colonia y de la guerra».
**Intensidad:** 2.
**Carga en la voz:** catorce millones, siete millones (2). Presenta la deuda de adentro y la de afuera.

**VO:**
Ese préstamo era deuda de afuera: lo que un país les debe a acreedores extranjeros. [PAUSA 0,5s] La deuda de adentro es la que tiene con su propia gente, y esa venía de antes. [PAUSA 1s]

En el episodio anterior vimos el crédito público de la colonia: los préstamos con interés que la élite le hacía al tesoro del rey. [PAUSA 0,6s] Según Quiroz, el Perú independiente heredó más de catorce millones de pesos de deuda colonial, y aclara que era legítima: se debía de verdad. [PAUSA 1s]

Los primeros años de la república sumaron otros reclamos sin pagar, por unos siete millones de pesos más. [PAUSA 2s]<!-- RESPIRO: los cuatro reclamos se leen -->

Entonces, el país nació con dos deudas. [PAUSA 0,4s] La de adentro venía de la colonia y de la guerra; la de afuera empezaba en Londres. [PAUSA 4s]<!-- RESPIRO: vuelta al corcho: el erario, los bonistas y la primera flecha (cola) -->

**Corcho:**
- **Salida** con «Ese préstamo»: la cámara gira del corcho a la pizarra (paneo corto, `natural`; el motivo es pasar al concepto). Después baja a la mesa de las dos deudas, debajo del corcho.
- Con «el crédito público de la colonia», el pagaré del Ep. 1 se ilumina en el borde del tablero viejo y la cámara baja con él a la mesa, donde es el legajo: lo que se hereda viene, literalmente, del episodio anterior.
- **Vuelta** con «Entonces»: la cámara sube de la mesa al corcho. Se clavan en el centro el cofre `EL ERARIO · ESTADO PERUANO` (recorte de semitono) y, a la derecha, el bono recorte `LOS BONISTAS DE LONDRES`. Entra la primera flecha del episodio:
  - `deuda` · bonistas → erario · **«£1 200 000, 1822»** (Q, p. 137; p. 138 y n. 25).
  - La flecha de deuda que el Ep. 1 dejó abierta en su pagaré (`CRÉDITO PÚBLICO, 1777`, hacia `1822 →`) se alarga hasta el cofre y suma su segundo rótulo, `+14 MILLONES DE PESOS` (Q, p. 136). El rótulo dice la unidad: **«+14 MILLONES DE PESOS»** (21 caracteres). Entra por decisión de Gerson (C2): es la relación que abrió el Ep. 1 y que falta en el reparto (alta en `revision_manuscrito_v4_fe.md`).
- Respiros: 1 → 2 s después de los siete millones (los cuatro reclamos se leen) y 1,5 → 4 s al final (la vuelta y la primera flecha).

**Imagen:**
- Pizarra de tiza. Con «deuda de afuera», a la derecha: `DEUDA DE AFUERA (EXTERNA) · CON ACREEDORES EXTRANJEROS`. Con «de adentro», a la izquierda: `DEUDA DE ADENTRO (INTERNA) · CON SU PROPIA GENTE`. Brilla la que se nombra (`ligero`).
- La cámara baja a la mesa de las dos deudas (`natural`): dos lugares vacíos sobre la madera, ADENTRO a la izquierda y AFUERA a la derecha, los mismos lados del corcho. Una copia del contrato de la ESC 0 ya está en `AFUERA`.
- «Según Quiroz» (la primera vez en el episodio): en el carril de abajo, fuera del corcho, el medallón de Quiroz con su ficha `ALFONSO W. QUIROZ · HISTORIADOR` / `HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)`, 3 s.
- «el crédito público de la colonia»: el legajo del Ep. 1 baja con su ficha `CRÉDITO PÚBLICO · 1777 · REESTRUCTURADO EN 1815` y, en chico, `«un legado prominente para el Perú republicano»` (p. 119).
- «más de catorce millones»: el legajo cae en `ADENTRO` (`pesado`, golpe sordo, sombra de contacto). `+ 14 000 000 DE PESOS · DEUDA COLONIAL HEREDADA` y `≈ 1600 MILLONES DE SOLES DE HOY*`.
- «era legítima»: el corrector subraya en rojo dos palabras de `«legítimamente debida a acreedores locales»`. Semilla del Ep. 3.
- «Los primeros años de la república sumaron otros reclamos»: cuatro papeles caen en cascada sobre la pila (`pesado`, 3 cuadros de desfase), con su tipo escrito grande: `SUELDOS IMPAGOS`, `PROVEEDORES`, `BIENES EXPROPIADOS`, `PAGOS QUE DEBÍAN SALIR DE LONDRES` (p. 135). `≈ 7 000 000 DE PESOS` y `≈ 800 MILLONES DE SOLES DE HOY*`. La pausa alargada es para leerlos.
- «Entonces»: la vuelta al corcho (ver **Corcho**). La cámara se queda quieta en el cofre, la flecha ondulada y el legajo.

**Sonido:** la tiza; el golpe sordo del legajo. Con la vuelta, el cuarto del corcho y un clic de chinche por pieza (dos). La música sostiene la pausa final.

**Fuente:** Q, p. 115 (crédito público establecido en 1777); p. 119 (sistema «introducido en 1777 y reestructurado en 1815», «un legado prominente para el Perú republicano»); p. 129 (préstamos «voluntarios o forzados»); p. 135 (los cuatro reclamos, «aproximadamente siete millones de pesos»); p. 136 («más de catorce millones de pesos de la heredada deuda colonial legítimamente debida a acreedores locales»); p. 137 y p. 138, n. 25 (el contrato con «los suscriptores o compradores de los bonos»). Soles: `fuentes.md`.

**Tomas:** sin cambios de texto. Cambian dos pausas (1 → 2 s y 1,5 → 4 s): se reconstruye con la toma que ya está.

---

## ESC 2 — Saqueo patriota

**Cambio:** de «los libertadores» a «los libertadores también expropiaron y repartieron».
**Intensidad:** 3.
**Carga en la voz:** 1821–1822, San Martín, Monteagudo, 1822, dos millones, Echenique (6). Presenta *realistas*.

**VO:**
Con una guerra que pagar y sin dinero, los jefes de la independencia tomaron lo que había. [PAUSA 0,5s] Según Quiroz, abusaron de la expropiación en nombre de la causa patriota. [PAUSA 1s]

Entre mil ochocientos veintiuno y mil ochocientos veintidós, San Martín y su ministro Bernardo Monteagudo expropiaron a la élite comercial de Lima. [PAUSA 0,6s] Algunos peruanos indignados protestaron. [PAUSA 0,3s] Según ellos, Monteagudo mandaba sacar los tesoros de las iglesias, no para salvar a la patria sino para pagar espías y obras inútiles. [PAUSA 0,8s] En mil ochocientos veintidós lo expulsaron de Lima. [PAUSA 6s]<!-- RESPIRO: acta de Monteagudo y su sello -->

A los realistas, los españoles y criollos fieles al rey, les confiscaron haciendas y casas que se valoraron en unos dos millones de pesos. [PAUSA 0,6s] Eran difíciles de vender, así que casi no le dejaron dinero al Estado. [PAUSA 0,8s] Con los años, la mayor parte se entregó a oficiales que pedían recompensa por la guerra. [PAUSA 1s]

En el episodio anterior, el premio era lo que se llevaba el virrey. [PAUSA 0,5s] Ahora el premio era una hacienda. [PAUSA 0,8s] Entre los oficiales premiados estuvo José Rufino Echenique. [PAUSA 2,5s]<!-- RESPIRO: la foto chica de Echenique se clava -->

Quiroz le puso un nombre a todo esto. [PAUSA 1s] Saqueo patriota. [PAUSA 2,5s]

**Corcho:**
- **Entran** con «Con una guerra que pagar»: arriba, en la mitad de Lima, las fotos de San Martín y de Monteagudo, con sus fichas de cargo. Entre los dos, la primera flecha de la escena:
  - `cargo` · San Martín → Monteagudo · **«SU MINISTRO»** (Q, p. 130).
- **Salida** con «Entre mil ochocientos veintiuno»: la cámara entra en la foto de Monteagudo y la foto se vuelve el mapa de Lima (`pesado`).
- **Vuelta** con «Algunos peruanos indignados»: se clava el folleto municipal de 1822, abierto. Entran, de a dos:
  - `denuncia` · folleto («algunos peruanos indignados») → Monteagudo · **«"PAGAR A ESPÍAS"»** (Q, p. 131 y n. 5).
  - `despojo` · Monteagudo → las iglesias (recorte del cáliz y el candelero) · **«TESOROS DE IGLESIAS»**, con una segunda línea chica en la tira, `SEGÚN EL FOLLETO` (Q, p. 131 y n. 5; es lo que dicen los que protestaron).
  - `despojo` · San Martín → la élite comercial de Lima (nota) · **«EXPROPIA, 1821-1822»** (Q, p. 130).
- **Acta de Monteagudo**, con «lo expulsaron de Lima», en el respiro de 6 s. Se llena de arriba abajo y se sella:
  - Foto: la del corcho, con clip.
  - `BERNARDO DE MONTEAGUDO · MINISTRO DE SAN MARTÍN · 1821–1822`
  - Qué hizo: `EXPROPIÓ A LA ÉLITE DE LIMA Y CONFISCÓ CAUDALES PARA REDES DE ESPÍAS`
  - Cuánto: `SIN CIFRA EN EL LIBRO`
  - Lo denunció: `«ALGUNOS PERUANOS INDIGNADOS» · FOLLETO MUNICIPAL, 1822`
  - A quién perjudicó: `LA ÉLITE COMERCIAL DE LIMA · LAS IGLESIAS (SEGÚN EL FOLLETO)`
  - Qué le pasó: sello en tinta **`EXPULSADO DE LIMA · 1822`**
  - Fuente: `Q, PP. 130–131, N. 4–5`
  - El acta baja a la fila de abajo y se clava. La expulsión va como sello y no como flecha de castigo desde el folleto: el libro no dice quién lo expulsó (`[VERIFICAR]` del reparto).
- **Segunda salida** con «A los realistas»: de nuevo al mapa (las haciendas de la costa central).
- **Vuelta** con «a oficiales»: se clavan la nota `REALISTAS · ESPAÑOLES Y CRIOLLOS FIELES AL REY` con el letrero recorte `SE VENDE`, y la nota `OFICIALES PREMIADOS` (una fila de fichas sin cara). Flechas:
  - `despojo` · erario → realistas · **«CONFISCA ≈ 2 MILLONES»** (Q, p. 131).
  - `flujo` · erario → oficiales premiados · **«HACIENDAS COMO PREMIO»** (Q, pp. 131-132).
  - **Recortes que levitan** mientras la voz sigue: los nombres de los premiados en tiras de papel, `SUCRE`, `O'HIGGINS`, `ECHENIQUE`, `REYES`, `CERDEÑA`, `PLAZA`, `«ENTRE OTROS»` (p. 132), que se pegan en la fila de fichas.
- «el premio era lo que se llevaba el virrey»: en el tablero del Ep. 1 se ilumina el piso `PREMIO DEL VIRREY` de la pirámide del botín, y la palabra `PREMIO` viaja de ahí hasta la nota de los oficiales. Queda un hilo crudo entre las dos: viene del episodio anterior (C1).
- «José Rufino Echenique»: su foto chica se clava dentro del grupo, con una rama corta de la misma flecha:
  - `flujo` · erario → Echenique · **«PREMIADO»** (Q, p. 132); y una nota con clip `→ PRESIDENTE EN 1851 · EP. 3` (p. 168).
- «Saqueo patriota»: después de la palabra a pantalla completa, la palabra baja al corcho y se clava como título de la mitad del Ep. 2: `EP. 2 · SAQUEO PATRIOTA`.

**Imagen:**
- El mapa de Lima de la época, en papel. Ficha `LIMA · 1821–1822`.
- «expropiaron»: las casas de los grandes comerciantes se marcan una por una con un sello de lacre (`ligero`, en cascada); solo brilla la casa que se marca. Abajo, la tira `CONFISCÓ CAUDALES PARA REDES DE ESPÍAS · Q, P. 131` y los hilos finos que salen de la ficha de Monteagudo hacia puntos de la ciudad.
- «Algunos peruanos indignados»: el folleto, con su título legible: `LIMA JUSTIFICADA EN EL SUCESO DEL 25 DE JULIO · MUNICIPALIDAD DE LIMA, 1822` (con `RECREACIÓN`), y la frase textual: `«no para salvar a la patria sino para pagar a espías y obras públicas inútiles»`. Ya en el corcho (ver **Corcho**).
- «lo expulsaron»: en el corcho, la ficha de cargo de Monteagudo se tacha con el corrector antes de que caiga el sello.
- «A los realistas»: tira `REALISTAS · ESPAÑOLES Y CRIOLLOS FIELES AL REY`. «dos millones de pesos»: las haciendas de la costa central se marcan en el mapa: `≈ 2 000 000 DE PESOS · ≈ 230 MILLONES DE SOLES DE HOY*` (`pesado`). Con «difíciles de vender», el letrero `SE VENDE` queda colgado sin moverse.
- «a oficiales»: las haciendas viajan en arco del mapa al corcho, achicándose, y entran en la nota de los oficiales (`natural`). En la esquina del mapa, antes de salir: `COMO EN LA VENTA DE LAS HACIENDAS JESUITAS, 1767–1780: «IRREGULARIDADES, FAVORITISMO Y PATRONAZGO»` (p. 131).
- «Saqueo patriota»: todo se apaga. La palabra a pantalla completa, quieta (`solemne`, entrada lenta y sin desplazamiento), los 2,5 s de la pausa.

**Sonido:** campanas de Lima lejos al abrir; un golpe de lacre por casa, solo en las tres primeras. En el acta, el tecleo corto y el golpe del sello. Con la palabra del episodio, la música sola, en un acorde sostenido (protagonista breve).

**Fuente:** Q, p. 130 (los líderes «abusaron de la expropiación […] en nombre de la causa patriota»; San Martín y Monteagudo «expropiaron y dilapidaron a la élite mercantil y económica de Lima»; el título «Saqueo patriota»); p. 130, n. 4 (Monteagudo, expulsado de Lima en 1822); p. 131 («Confiscó caudales y otros recursos para organizar redes locales de espionaje»; las propiedades «confiscadas a españoles y criollos realistas», «valorizadas en aproximadamente dos millones de pesos», «difíciles de vender»; la protesta y el folleto, n. 5; las haciendas jesuitas; «Eventualmente, la mayor parte de los bienes expropiados se otorgó a oficiales militares»); p. 132 (los oficiales premiados, Echenique entre ellos); p. 168 (Echenique asume el mando en 1851). El «premio» del virrey: Ep. 1 (Q, p. 122). Delgado (p. 132, n. 8) y Cochrane pasan a la descripción.

**Tomas:** sin cambios de texto. Cambian dos pausas (1,2 → 6 s y 1,5 → 2,5 s): se reconstruye con la toma que ya está.

---

## ESC 3 — Lo tomado se vuelve deuda

**Cambio:** de «lo que se llevaron se perdió» a «lo pagará después la gente común, y más caro».
**Intensidad:** 4.
**Carga en la voz:** 1824, Bolívar, Callao, 1826, un millón, Sucre (6).

**VO:**
En mayo de mil ochocientos veinticuatro, el cónsul de Estados Unidos llamó invasores a los que vinieron a proclamar la libertad y la independencia. [PAUSA 3s]<!-- RESPIRO: los adjetivos de Tudor -->

Bolívar llegó para la campaña final y siguió el mismo camino. [PAUSA 0,5s] Confiscó los bienes de los que se habían refugiado en la fortaleza del Callao, el último bastión realista. [PAUSA 0,5s] Y ordenó tomar los adornos de plata de las iglesias para mantener al ejército. [PAUSA 0,8s] En mil ochocientos veintiséis, con el Estado en extrema penuria y endeudado, el Congreso lo recompensó con más de un millón de pesos. [PAUSA 6s]<!-- RESPIRO: acta de Bolívar y su sello -->

Para Quiroz, Bolívar y su mariscal Sucre formaron a la primera generación de caudillos andinos en financiar al ejército con abusos. [PAUSA 2,5s]<!-- RESPIRO: Sucre se clava -->

Adentro, el Estado obligaba a los comerciantes a prestarle sin pagarles después, y emitía billetes sin respaldo: así perdió el crédito en su propio país. [PAUSA 0,8s] Quiroz ve ahí el primer ejemplo de una costumbre: tapar el saqueo con más deuda pública. [PAUSA 0,6s] Esa deuda la terminaría pagando la gente común, y más cara. [SILENCIO 2s]

Entonces, lo que se tomó en nombre de la patria no desapareció: se volvió deuda. [PAUSA 4s]<!-- RESPIRO: corcho completo de la primera parte (cola) -->

**Corcho:**
- **Entra** con «En mayo»: la carta de Tudor se clava como documento en la mitad de Lima, con su ficha `WILLIAM TUDOR · CÓNSUL DE EE. UU.` (sin silueta: su pieza es su carta).
- **Salida**: la cámara entra en la carta y la carta llena el cuadro (es la misma imagen; el corte no se nota).
- **Vuelta** con «Bolívar llegó»: se clava la foto de Bolívar junto a las de San Martín y Monteagudo. Entra:
  - `denuncia` · Tudor → Bolívar · **«"INVASORES"»** (Q, p. 135 y n. 18).
- **Salida** con «Confiscó los bienes»: la cámara entra en la foto de Bolívar y sale al Real Felipe.
- **Vuelta** con «el Congreso lo recompensó»: se clava la nota `CONGRESO · 1826`. Flechas, de a dos:
  - `despojo` · Bolívar → realistas · **«CONFISCA EN EL CALLAO»** (Q, p. 133).
  - `despojo` · Bolívar → iglesias · **«PLATA DE LAS IGLESIAS»** (Q, p. 134).
  - `dinero` · Congreso → Bolívar · **«+1 MILLÓN DE PESOS»** (Q, p. 133).
- **Acta de Bolívar**, en el respiro de 6 s:
  - `SIMÓN BOLÍVAR · DICTADOR, CABEZA DE LA CAMPAÑA FINAL · 1824–1826`
  - Qué hizo: `CONFISCÓ BIENES EN EL CALLAO Y TOMÓ LA PLATA DE LAS IGLESIAS PARA EL EJÉRCITO` (una nota con clip: `CON SU MINISTRO SÁNCHEZ CARRIÓN, QUE «RECIBIÓ VARIAS PROPIEDADES»`, p. 133)
  - Cuánto: `RECOMPENSA DEL CONGRESO: + 1 000 000 DE PESOS (1826) · ≈ 115 MILLONES DE SOLES DE HOY*`
  - Lo denunció: `WILLIAM TUDOR, CÓNSUL DE EE. UU., 1824 · LLAMÓ «INVASORES» A LOS LIBERTADORES EXTRANJEROS` (no lo nombra solo a él: Q, p. 135)
  - A quién perjudicó: `LOS REALISTAS · LAS IGLESIAS · UN ERARIO EN «EXTREMA PENURIA»`
  - Qué le pasó: sello ocre oscuro **`RECOMPENSADO · 1826`**
  - Fuente: `Q, PP. 133–135`
- **Vuelta** con «Sucre»: la foto de Sucre se clava junto a la de Bolívar:
  - `parentesco_negocio` · Bolívar — Sucre · **«SU FIEL MARISCAL»** (Q, p. 134: «su fiel mariscal Antonio José de Sucre»). El rótulo del reparto, `1.ª GENERACIÓN`, hacía leer que los dos eran esa generación; Quiroz dice que la formaron. Con un hilo crudo a la ficha del general La Serna en el tablero del Ep. 1 (el oficial del tardío sistema colonial que depuso al virrey en 1821) y, tenue, `«HEREDARON LA INFLUENCIA DE LOS OFICIALES MILITARES DEL TARDÍO SISTEMA COLONIAL»` (p. 127).
- **Salida** con «Adentro»: la cámara baja a la mesa de las dos deudas. Ahí ocurre el silencio.
- **Vuelta** con «Entonces»: la cámara sube de la mesa al corcho. Con la nota `LA GENTE COMÚN` (perjudicados: sin recorte de exageración, sin mascota) y la nota `LA ÉLITE COMERCIAL DE LIMA`, ya clavada:
  - `deuda` · élite comercial → erario · **«PRÉSTAMOS SIN PAGAR»** (Q, p. 135; V, p. 20). El «préstamos forzosos» del reparto va escrito en la nota, no como otra flecha.
  - `dinero` · gente común → erario · **«PAGARÁN MÁS CARO»** (Q, p. 136).
- Con «se volvió deuda», el corrector escribe la respuesta debajo de la pregunta del Ep. 2, como el Ep. 1 hizo con la suya: `LO TOMADO EN NOMBRE DE LA PATRIA SE VOLVIÓ DEUDA`.
- **Corcho completo de la primera parte** en la cola de 4 s: la cámara se abre a toda la mitad de Lima, quieta. Es el primer punto posible de anuncio intermedio (auditoría, §4).

**Imagen:**
- La carta de Tudor llena el cuadro, con su ficha `WILLIAM TUDOR · CÓNSUL DE EE. UU. · CALLAO, 3 DE MAYO DE 1824 · A JOHN QUINCY ADAMS`, y `RECREACIÓN` en la esquina de la carta. En tinta, `«los invasores…»`, y el corrector subraya en rojo «invasores» (`ligero`). En la pausa de 3 s entra debajo, textual, `«crueles, rapaces, carentes de principios e incapaces» · Q, P. 135`.
- «la fortaleza del Callao»: la silueta del Real Felipe; sus bienes se vuelven papeles que viajan en arco hacia la mesa (`pesado`).
- «adornos de plata de las iglesias»: el cáliz y el candelero, en grabado, pasan a la caja del ejército. No se dibuja a nadie arrancándolos. Después, el mismo cáliz queda en el corcho como recorte de las iglesias.
- «más de un millón de pesos»: ficha `CONGRESO · 1826` y la cita `«un Congreso servil recompensó a Bolívar en 1826 con más de un millón de pesos»`. `≈ 115 MILLONES DE SOLES DE HOY*`. Semilla del Ep. 4, sin voz, en el acta: `LO QUE SE LE DEBÍA A BOLÍVAR SE COBRA EN 1853 →` (p. 176; el libro no dice que sea el mismo millón).
- «Adentro»: en la mesa, la pila `ADENTRO`. Entran los préstamos forzosos como recibos firmados que no se cobran, y un fajo de billetes que se decolora. Sin voz: `PRÉSTAMOS DE EMERGENCIA: ≈ 3 000 000 DE PESOS, 1821–1845; MUCHOS, IMPAGOS HASTA LOS AÑOS SESENTA` (V, p. 20).
- «tapar el saqueo»: los papeles de lo tomado se cubren con hojas nuevas que llevan el sello `DEUDA PÚBLICA` (`pesado`). La pila crece.
- `[SILENCIO 2s]`: la pila termina de crecer y todo queda quieto. Nada se mueve.
- Las medallas de Gamarra (el aparte del v3) pasan a la ficha de Gamarra en la ESC 7.

**Sonido:** el mar del Callao al abrir; papel y pluma en la carta. En el acta, el tecleo y el sello. La tensión sube con la pila; en la última frase antes del silencio la música se corta en seco y queda el silencio sin ambiente (tensión → silencio). Con «Entonces», vuelve el cuarto del corcho y la música entra baja (→ presente).

**Fuente:** Q, p. 135 y n. 18 (Tudor, la cita textual; préstamos obligatorios e impagos, billetes sin respaldo y «la rápida pérdida de fuentes de crédito interno»); p. 133 (Bolívar, «cabeza de la campaña final»; con Sánchez Carrión confisca a los refugiados del Real Felipe; Sánchez Carrión «recibió varias propiedades»; «Bajo condiciones de extrema penuria fiscal y endeudamiento, un Congreso servil recompensó a Bolívar en 1826 con más de un millón de pesos»); p. 134 (los ornamentos de plata de las iglesias; Bolívar y Sucre y la «primera generación de caudillos militares andinos»); p. 127 (la herencia colonial de los caudillos); p. 136 (el «primer ejemplo de una tendencia recurrente de encubrir el saqueo […] con el incremento de obligaciones de deuda pública que los ciudadanos comunes debían […] pagar eventualmente a un costo mayor»); p. 176 (el pago de 1853); V, p. 20 (préstamos de emergencia). Soles: `fuentes.md`.

**Tomas:** sin cambios de texto. Cambian cuatro pausas (1,2 → 3 s, 1,2 → 6 s, 1,2 → 2,5 s y 1,5 → 4 s); el silencio de 2 s y su corte no cambian. Se reconstruye con las dos tomas que ya están.

---

## ESC 4 — El primer préstamo

**Cambio:** de «el préstamo era la salida» a «los que lo negociaron hacían negocio propio».
**Intensidad:** 3.
**Carga en la voz:** Paroissien, Kinder, 1823, Riva-Agüero, cien mil pesos, La Fuente (6). Presenta el bono y su precio.

**VO:**
Ya desde mil ochocientos veintidós, con el crédito arruinado adentro, se buscaba dinero afuera. [PAUSA 0,6s] El primer préstamo lo negociaron dos enviados y amigos de San Martín; uno era el médico británico James Paroissien. [PAUSA 0,6s] El contratista fue un banquero de Londres, Thomas Kinder. [PAUSA 2,5s]<!-- RESPIRO: Kinder y los enviados se clavan con sus flechas -->

Kinder vendía el préstamo en bonos. [PAUSA 0,4s] Un bono es un papel de deuda que se compra y se vende, y su precio se cuenta sobre cien. [PAUSA 1,2s]

Mientras negociaba con Kinder en nombre del Perú, Paroissien hacía negocios privados con el mismo Kinder. [PAUSA 0,6s] Quiroz llama a esos tratos impropios e incompatibles con su misión. [PAUSA 2,5s]<!-- RESPIRO: la flecha de los negocios privados -->

El Congreso aprobó el préstamo en mil ochocientos veintitrés, con José de la Riva-Agüero como primer presidente del Perú. [PAUSA 0,6s] A Riva-Agüero lo acusaron de presionar por una ley que le diera cien mil pesos del préstamo y valiosas tierras del Estado. [PAUSA 0,5s] Según la acusación, eran para él y para sus socios. [PAUSA 0,6s] Uno de sus acusadores fue el general La Fuente, el mismo que lo había depuesto. [PAUSA 4s]<!-- RESPIRO: Riva-Agüero y La Fuente; se abre el acta de La Fuente (cola) -->

**Corcho:**
- **Salida** con «Ya desde mil ochocientos veintidós»: la cámara entra en el mapa de la ruta clavado arriba al centro, y el mapa llena el cuadro: el barco de los enviados cruza el Atlántico.
- **Vuelta** con «dos enviados»: en la mitad de Londres se clava la pieza de los dos enviados (las fotos de García del Río y de Paroissien bajo un mismo clip, `LOS DOS ENVIADOS`). Con «Thomas Kinder», su silueta. En el respiro de 2,5 s:
  - `cargo` · San Martín → los dos enviados · **«ENVIADO A LONDRES»** (Q, p. 137). Es la primera flecha que cruza del lado de Lima al de Londres.
  - `dinero` · Kinder → erario · **«SOLO 75 DE CADA 100»** (Q, p. 138, n. 25). Es la relación del gancho, que espera hasta que Kinder tiene pieza.
- **Acta de Kinder** se abre en la fila de abajo, con tres campos: `THOMAS KINDER · BANQUERO DE LONDRES, CONTRATISTA DE LOS PRÉSTAMOS · 1822–1826`; qué hizo: `ENTREGABA 75 DE CADA 100 LIBRAS`; fuente: `Q, PP. 137–138, N. 25`. El resto espera a la ESC 5.
- «Un bono»: salida corta a la pizarra (el bono con el precio en blanco) y vuelta.
- **Vuelta** con «Paroissien hacía negocios privados»: la cámara está en el corcho, sobre las dos piezas.
  - `parentesco_negocio` · Paroissien — Kinder · **«NEGOCIOS PRIVADOS»** (Q, p. 137). Brilla a la vez que la flecha de cargo de San Martín (`ENVIADO A LONDRES`): la comparación de «en nombre del Perú» y «negocios privados» se ve en el tablero.
  - **Recorte** que levita sobre la flecha: el apretón de manos con mangas de levita (c. 1820), y se pega con un golpe.
  - En la ficha de Paroissien, sin flecha: `GENERAL · RECIBIÓ PARTE DE UNA HACIENDA CONFISCADA` (el `flujo` del reparto, escrito).
- **Salida** con «El Congreso aprobó el préstamo»: a la sala del Congreso en el papel del mapa de Lima.
- **Vuelta** con «el general La Fuente»: en el centro de Lima se clavan las fotos de Riva-Agüero y de La Fuente, enfrentadas. En la ficha de Riva-Agüero: `ACUSADO: 100 000 PESOS + TIERRAS`. En la cola de 4 s, de a dos:
  - `dinero` · erario → Riva-Agüero · **«100 000 + TIERRAS»**, con la segunda línea `SEGÚN LA ACUSACIÓN` y el **«?»** del corrector sobre la punta (Q, p. 138 y n. 27). Es la flecha de una acusación (C3): el trazo rojo entero, porque es dinero, y el «?», porque el libro no dice que pasó. Sin cadena ni lentes.
  - `cargo` · La Fuente → Riva-Agüero · **«LO DEPONE, 1823»** (Q, p. 138, n. 27), junto con la anterior.
  - `denuncia` · La Fuente → Riva-Agüero · **«"DILAPIDACIÓN"»** (Q, p. 138, n. 27).
- **Acta de La Fuente** se abre con dos campos: `ANTONIO GUTIÉRREZ DE LA FUENTE · GENERAL · DEPUSO A RIVA-AGÜERO EN 1823` y qué hizo: `ACUSÓ A RIVA-AGÜERO DE «ESPANTOSA DILAPIDACIÓN»`.
- **Semilla de la ESC 7**, en el borde de Londres, sin voz: la ficha `FRANCISCO QUIRÓS (CON S) · SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822–1825` (p. 154, n. 69) se clava y queda en penumbra.

**Imagen:**
- La ruta Londres–Lima, en el mapa (es un trayecto). El barco recorre el Atlántico (`pesado`); la cámara lo sigue y frena en Londres. Ficha `LONDRES · 1822`.
- «dos enviados»: fichas `JUAN GARCÍA DEL RÍO · «EL COLOMBIANO»` y `JAMES PAROISSIEN · MÉDICO BRITÁNICO`. Debajo, la carta de los enviados en un fragmento textual que se lee en 4 s: `«ha inducido ya a varios especuladores a solicitarnos para facilitar la realización de un empréstito» · LONDRES, 7 DE SEPTIEMBRE DE 1822`, y `SAN MARTÍN LES DIO 40 000 PESOS PARA SUS SUELDOS Y LA LEGACIÓN EN LONDRES` (n. 24). La carta lleva `RECREACIÓN`. Ya en el corcho (ver **Corcho**).
- «Thomas Kinder»: silueta con ficha `BANQUERO · CONTRATISTA DE LA EMISIÓN DE BONOS`.
- «un bono»: en la pizarra, un papel con `£100` arriba y `PRECIO: __ DE CADA 100`, con el espacio en blanco (`ligero`). El número llega en la ESC 5.
- «Riva-Agüero»: ficha `JOSÉ DE LA RIVA-AGÜERO · PRIMER PRESIDENTE · 1823` y, sin voz: `«SE LE CONCEDIÓ […] EL MÁS ALTO RANGO MILITAR, A PESAR DE NO HABER PARTICIPADO EN BATALLA ALGUNA»` (p. 138).
- «cien mil pesos»: `100 000 PESOS + «VALIOSAS CONCESIONES DE TIERRAS DEL ESTADO» · ≈ 11 MILLONES DE SOLES DE HOY*` (`natural`). La ficha dice `ACUSACIÓN`, no `HECHO`.
- «el general La Fuente»: ficha `ANTONIO GUTIÉRREZ DE LA FUENTE · DEPUSO A RIVA-AGÜERO EN 1823 · LO ACUSÓ EN SU MANIFIESTO (TRUJILLO, 1824)`. Sin voz: `«la increíble y espantosa dilapidación de los caudales públicos»`.

**Sonido:** el mar del Atlántico durante el viaje, con un tic suave por meridiano; al llegar, el ruido de la bolsa de Londres, bajo. La pluma con la carta de los enviados. En el corcho, un clic por pieza; el golpe de papel del recorte que se pega.

**Fuente:** Q, p. 136 (el crédito interno arruinado y la deuda externa); p. 137 (los «dos cuestionables enviados y amigos del general San Martín»; Kinder, «el emprendedor contratista de la emisión»; Paroissien, «general y parte de una hacienda confiscada», relaciones «impropias e incompatibles con su misión»; n. 23, la carta; n. 24, los 40 000 pesos); p. 138 (aprobado por el Congreso en 1823; Riva-Agüero; el rango militar; la acusación de los 100 000 pesos y las tierras; n. 25, el contrato; n. 27, La Fuente acusador y el *Manifiesto* de Trujillo, 1824); p. 154, n. 69 (Quirós en Londres); V, p. 11 (los bonos). Soles: `fuentes.md`.

**Tomas:** sin cambios de texto. Cambian tres pausas (1 → 2,5 s, 1,2 → 2,5 s y 1,5 → 4 s): se reconstruye con la toma que ya está.

---

## ESC 5 — El segundo préstamo y el impago

**Cambio:** de «llegó el dinero» a «llegó la mitad, los diplomáticos terminaron siendo acreedores del Estado y la deuda quedó sin pagar»; cierra con la pregunta de la segunda mitad.
**Intensidad:** 4.
**Carga en la voz:** 1825, Robertson, dos por ciento, 1826, treinta, 1,8 millones de libras (6).

**VO:**
En enero de mil ochocientos veinticinco se firmó un segundo préstamo, otra vez con Kinder. [PAUSA 0,5s] Lo contrató, como agente del Perú, el comerciante John Parish Robertson, que cobraba una comisión del dos por ciento. [PAUSA 3,5s]<!-- RESPIRO: Robertson se clava; los fusiles -->

Kinder no entregó el dinero convenido, y el Estado no pudo cubrir los intereses. [PAUSA 0,6s] Ahí está la mitad que vimos al principio: la otra mitad se fue en comisiones, gastos e intereses cobrados de entrada. [PAUSA 0,6s] Y lo poco que llegó, según Quiroz, se malgastó en pagos exagerados a oficiales del ejército de Bolívar. [PAUSA 1,2s]

A fines de mil ochocientos veinticinco se desplomó la bolsa de Londres, y en mil ochocientos veintiséis el Perú dejó de pagar. [PAUSA 0,6s] Ese año, según los diplomáticos peruanos, sus bonos llegaron a caer a treinta: treinta libras por cada cien que prometían. [PAUSA 3,5s]<!-- RESPIRO: las Noticias secretas de 1826 -->

Sin sueldo, esos diplomáticos terminaron siendo acreedores del mismo Estado que representaban. [PAUSA 0,5s] Y según Quiroz, encontraron la forma de enriquecerse con comisiones y tratos impropios. [PAUSA 4s]<!-- RESPIRO: la carta de Olmedo y Paredes; el acta de Kinder -->

Entonces, quedó en Londres una deuda de cerca de un millón ochocientas mil libras. [PAUSA 0,5s] Y esa bolsa no volvió a abrirse para el Perú hasta fines de los años cuarenta. [PAUSA 1s]

¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla? [PAUSA 4s]<!-- RESPIRO: corcho completo de la segunda parte (cola) -->

**Corcho:**
- **Entra** con «En enero»: en Londres, la silueta de Robertson (la otra silueta, no la de Kinder) con su ficha `JOHN PARISH ROBERTSON · AGENTE DEL PERÚ · COMISIÓN: 2 %` y, debajo, `NOMBRADO POR SU CONEXIÓN CON ROBERT PROCTOR, AGENTE DE KINDER EN LIMA` (las dos relaciones de Proctor, escritas). En el respiro de 3,5 s:
  - `deuda` · bonistas → erario: la flecha de la ESC 1 suma su segundo rótulo, **«£616 000, 1825»** (Q, p. 139).
  - `dinero` · erario → Robertson · **«COMISIÓN DEL 2 %»** (Q, p. 139).
  - `parentesco_negocio` · Robertson — Kinder · **«CONTRATA CON KINDER»** (Q, p. 139). Entra después de las dos primeras: nunca más de dos rótulos nuevos a la vez.
- **Salida** con «Kinder no entregó»: la cámara entra en el mapa de la ruta (el barco se detiene a mitad del océano), y después a la pizarra de la bolsa.
- **Vuelta** con «oficiales del ejército de Bolívar»: la nota `OFICIALES DEL EJÉRCITO DE BOLÍVAR` (sin nombres) se clava en Lima:
  - `dinero` · erario → oficiales de Bolívar · **«PAGOS EXAGERADOS»** (Q, p. 139).
- «se desplomó la bolsa»: el mapa de la ruta clavado en el corcho se corta en rojo (`tenso`), con la ficha `IMPAGO · 1826`.
- «a treinta»: en el respiro de 3,5 s, en el tablero del Ep. 1 se ilumina el libro *Noticias secretas de América* (Londres, 1826), clavado junto al «Discurso», y una línea fina de lápiz, sin flecha, va de él al sello `IMPAGO · 1826` del contrato: coinciden en el año y nada más. Con el libro se ilumina el acta de Ulloa, que el Ep. 1 cerró con el sello `CONTINÚA` porque volvía aquí con las *Noticias secretas* (`005…/guion-v3.md`, pasada de fe); el corrector tacha ese `CONTINÚA`: Ulloa no vuelve después del Ep. 2 (reparto, `ep1` y `ep2`). Recorte que levita: el signo de exclamación de papel, que se pega sobre `PRECIO: 30 DE CADA 100`.
- **Vuelta** con «Sin sueldo»: se clava la carta de Olmedo y Paredes (documento) y la nota `LOS DIPLOMÁTICOS PERUANOS EN LONDRES · «ACREEDORES»`, con `ITURREGUI` debajo. En el respiro de 4 s:
  - `deuda` · diplomáticos → erario · **«SUELDOS IMPAGOS»** (Q, p. 140).
  - `denuncia` · Olmedo y Paredes → Kinder · **«NO DEVUELVE LOS BONOS»** (Q, p. 140, n. 30).
- **El acta de Kinder** se completa en el mismo respiro: cuánto, `£1 816 000 CONTRATADAS (≈ 1040 MILLONES DE SOLES DE HOY*); LLEGÓ LA MITAD`; lo denunciaron, `OLMEDO Y PAREDES, LONDRES, 1826`; a quién perjudicó, `EL ERARIO · LOS BONISTAS`; qué hizo suma `NO ENTREGÓ EL DINERO CONVENIDO · SEGÚN OLMEDO Y PAREDES, NO DEVOLVIÓ LOS BONOS NO VENDIDOS`; fuente, `Q, PP. 137–140, N. 25 Y 30`. **El sello queda vacío** hasta la ESC 9.
- **Salida** con «Entonces»: la cámara baja a la mesa de las dos deudas.
- **Vuelta** con «¿Con qué iba a pagar…?»: la cámara sube al mapa cortado del corcho, y la pregunta se escribe sobre el corte en dos líneas: `¿CON QUÉ IBA A PAGAR EL PERÚ?` y `¿QUIÉN IBA A COBRAR POR ARREGLAR LA DEUDA?`. **Corcho completo de la segunda parte** en la cola de 4 s: la mitad de Londres entera y el mapa cortado, quietos. Es el segundo punto posible de anuncio intermedio, después de la pregunta (auditoría, §4).

**Imagen:**
- La ruta, de vuelta en Londres. Ficha `LONDRES · ENERO DE 1825`. `£616 000* · 6 % · ≈ 354 MILLONES DE SOLES DE HOY*`.
- En el respiro después de Robertson, sin voz: `BOLÍVAR ESPERABA «ANSIOSAMENTE» LOS FONDOS` y `40 000 LIBRAS PARA 25 000 «RIFLES» · ≈ 23 MILLONES DE SOLES DE HOY*`. Solo el pedido escrito, sin fusiles en fila.
- «Kinder no entregó el dinero convenido»: el barco del dinero sale de Londres y se detiene a mitad del océano (`tenso`). Sin voz: `SEGÚN OLMEDO Y PAREDES, KINDER SE NEGÓ A DEVOLVER LOS BONOS NO VENDIDOS «POR HABER DISPUESTO [DE ELLOS] INDEBIDAMENTE» · 15 DE MAYO DE 1826` (n. 30).
- «la mitad que vimos al principio»: vuelven las cien monedas del gancho, como suma de los dos préstamos: `£1 816 000* · ≈ 1040 MILLONES DE SOLES DE HOY*`. La mitad se queda en Londres en tres montones, `COMISIONES`, `GASTOS` e `INTERESES COBRADOS DE ENTRADA` (`pesado`).
- «a oficiales»: la mitad que llegó a Lima se reparte hacia fichas sin nombres; de ahí, a la nota del corcho.
- «se desplomó la bolsa»: una línea de precios en el pizarrón de la bolsa cae (`tenso`); corte al mapa del corcho, que se corta en rojo.
- «a treinta»: la pizarra del bono de la ESC 4 llena su blanco: `PRECIO: 30 DE CADA 100` (`solemne`). Sin voz: `«el abatido crédito que se hallan los fondos del Perú que algún día han descendido a 30» · OLMEDO Y PAREDES, LONDRES, 2 DE MARZO DE 1826`.
- «Sin sueldo»: la carta lleva `RECREACIÓN`; ficha `JOSÉ J. OLMEDO Y JOSÉ GREGORIO PAREDES · LONDRES, 1826 · PAGABAN LOS GASTOS «CON SUS PROPIOS RECURSOS Y CON CRÉDITO PRIVADO»` (p. 140). Se atenúa antes de «enriquecerse»: a ellos el libro no los acusa. Con «acreedores», `«ACREEDORES» DEL ESTADO · FINES DE LOS AÑOS VEINTE Y AÑOS TREINTA`. Con «enriquecerse», en la nota de los diplomáticos: `JUAN MANUEL ITURREGUI · LEGACIÓN EN LONDRES, 1827–1838` y la semilla del Ep. 4: `ITURREGUI, 1827: COMPRAR LOS BONOS «CONSULTANDO EL MAYOR SECRETO»` (n. 32).
- «Entonces»: la mesa de las dos deudas, con el contrato de afuera más grueso y la mitad de sus monedas en Londres. Quieta.

**Sonido:** la bolsa de Londres crece hasta «se desplomó» y se corta en un golpe grave (tensión → golpe). Después, solo un reloj de pared en la legación vacía. La música vuelve con «Entonces» y queda baja bajo la pregunta y el corcho completo.

**Fuente:** Q, p. 139 (segundo préstamo de 616 000 libras al 6 %, enero de 1825; Robertson y «la considerable comisión del 2 por ciento»; Proctor, «un agente de Kinder en Lima»; Bolívar y los 25 000 rifles; Kinder «no proporcionó el adelanto convenido»; el 50 % de 1 816 000 libras; los pagos «exagerados o impropios» a oficiales del ejército bolivariano); p. 136 (la caída de la bolsa y los mercados cerrados hasta fines de los años cuarenta); p. 140 (Olmedo y Paredes; los diplomáticos «"acreedores" del Estado»; «comisiones y tratos impropios con los cuales enriquecerse»; n. 30, los bonos a 30 y la negativa de Kinder); pp. 140–141, n. 31 y 32 (Iturregui); p. 61 (las *Noticias secretas*, Londres, 1826). La coincidencia de 1826 es nuestra [INF]. Soles: `fuentes.md`.

**Tomas:** sin cambios de texto. Cambian cuatro pausas (1 → 3,5 s, 1,2 → 3,5 s, 1,2 → 4 s y 2 → 4 s): se reconstruye con la toma que ya está.

---

## ESC 6 — La plata que se iba por mar

**Cambio:** de «el problema era la deuda» a «la riqueza también salía, con autoridades que lo protegían».
**Intensidad:** 3.
**Carga en la voz:** 1819–1825, veintisiete millones, Witt, 1825, sesenta mil, Gibbs, doscientos mil (7). Presenta *plata sin quintar*.

**VO:**
Antes y después del impago, la plata y el oro del país salían por mar. [PAUSA 0,6s] El cónsul británico en Lima hizo una cuenta. [PAUSA 0,4s] Entre mil ochocientos diecinueve y mil ochocientos veinticinco, los barcos de guerra británicos sacaron del Perú veintisiete millones de dólares en plata y oro. [PAUSA 0,6s] Según Quiroz, una parte salía de contrabando. [PAUSA 2s]<!-- RESPIRO: la cuenta de Ricketts se clava -->

Un comerciante alemán, Heinrich Witt, lo dejó escrito en su diario. [PAUSA 0,5s] En julio de mil ochocientos veinticinco supervisó un despacho de sesenta mil dólares para la casa inglesa Antony Gibbs. [PAUSA 0,5s] Habló con el arriero que había traído plata piña desde Arequipa: plata sin quintar, que no había pagado el impuesto de la quinta parte. [PAUSA 0,5s] También conversó con un piloto que se había comprometido a subirla de contrabando a un barco de guerra. [PAUSA 0,4s] Se hizo esa noche, sin contratiempos. [PAUSA 2,5s]<!-- RESPIRO: el diario de Witt y la ficha de Gibbs -->

En tierra, el contrabando tenía protectores. [PAUSA 0,5s] Según un diplomático francés, como prefecto de Arequipa, La Fuente protegía el contrabando y desvió fondos públicos hasta juntar al menos doscientos mil pesos. [PAUSA 0,6s] Era el mismo La Fuente que había acusado a Riva-Agüero de dilapidar los fondos. [PAUSA 3s]<!-- RESPIRO: el acta de La Fuente suma Arequipa -->

Entonces, mientras el Perú dejaba de pagar en Londres, la plata salía por mar, protegida por las autoridades que debían detenerla. [PAUSA 5s]<!-- RESPIRO: la ley de la pena de muerte, «rara vez» (cola) -->

**Corcho:**
- **Entra** con «El cónsul británico»: abajo a la izquierda, en Lima, la cuenta de Ricketts se clava como documento (`CHARLES RICKETTS · CÓNSUL BRITÁNICO EN LIMA`), junto al recorte de una barra de plata, `LOS CONTRABANDISTAS`.
- **Salida** con «Entre mil ochocientos diecinueve»: la cámara entra en la cuenta y sale al puerto del Callao de noche.
- **Vuelta** en el respiro de 2 s:
  - `denuncia` · Ricketts → contrabandistas · **«$27 000 000 EN PLATA»** (Q, p. 142, n. 33).
- **Salida** con «Un comerciante alemán»: el diario de Witt se clava (documento, `HEINRICH WITT · COMERCIANTE ALEMÁN · DIARIO`) y la cámara entra en su página; de ahí, al muelle.
- **Vuelta** en el respiro de 2,5 s: se clava la ficha ocre `ANTONY GIBBS & SONS` (semilla de la ESC 8), y entra:
  - `flujo` · Witt → Gibbs · **«DESPACHO DE $60 000»** (Q, p. 142, n. 33). Recortes que levitan y se pegan: la pluma en el tintero (el diario) y la barra de plata.
  - En el tablero del Ep. 1 se ilumina la flecha `PLATA PIÑA` (la del cuervo, con la punta vacía), y un hilo crudo la une a la barra de los contrabandistas.
- **Vuelta** con «En tierra»: la cámara sube del mar al corcho, a la foto de La Fuente (clavada desde la ESC 4). Se clava el informe de Barrère (documento, `BARRÈRE · DIPLOMÁTICO FRANCÉS · 4 DE ABRIL DE 1831`). Con la voz, de a dos:
  - `proteccion` · La Fuente → contrabandistas · **«PROTEGE EL CONTRABANDO»** (Q, pp. 142-143 y n. 36).
  - `dinero` · erario → La Fuente · **«FORTUNA DE ≥ 200 000»** (Q, pp. 142-143 y n. 36). El rótulo del reparto, `≥ 200 000 DESVIADOS`, decía que se desviaron 200 000; el libro dice que desvió fondos «hasta amasar una fortuna de al menos 200.000 pesos».
  - **Cadena y lentes, medianos** (§14): con la flecha ya dibujada, se pegan con un golpe sobre la foto de La Fuente una cadena gruesa y un par de lentes oscuros, como recortes que se notan pegados.
  - `denuncia` · Barrère → La Fuente · **«INFORME DE 1831»** (Q, pp. 142-143, n. 36), en el respiro.
- **El acta de La Fuente** suma en el respiro de 3 s: cargo, `PREFECTO DE AREQUIPA, FINES DE LOS AÑOS VEINTE`; qué hizo, `PROTEGÍA EL CONTRABANDO Y DESVIABA FONDOS PÚBLICOS (SEGÚN BARRÈRE)`; cuánto, `UNA FORTUNA DE AL MENOS 200 000 PESOS · ≈ 23 MILLONES DE SOLES DE HOY*`; lo denunció, `BARRÈRE, DIPLOMÁTICO FRANCÉS, 1831`; a quién perjudicó, `EL ERARIO`. Sello vacío hasta la ESC 9.
- **Cola de 5 s** con «Entonces»: se clava la nota `LOS ADUANEROS` con la ley impresa en recorte, y entra:
  - `castigo` · erario → aduaneros · **«PENA RARA VEZ APLICADA»** (Q, p. 144), **tachada** por el corrector: el castigo existía en el papel y faltó.

**Imagen:**
- Pizarra, breve y sin voz, con «veintisiete millones de dólares»: `1 PESO = 1 DÓLAR (QUIROZ, CUADRO A.3, P. 546)`; una moneda de un peso y una de un dólar, del mismo tamaño, se tocan (`ligero`).
- El Callao de noche, desde el mar. Un barco de guerra con bandera británica desaturada (`[DEFINIR]`). Ficha `CALLAO · 1819–1825`.
- «veintisiete millones»: `27 000 000 DE DÓLARES EN PLATA Y ORO · ≈ 3100 MILLONES DE SOLES DE HOY*` y la ficha de su fuente: `CHARLES RICKETTS · CÓNSUL BRITÁNICO EN LIMA` (`solemne`). Las barras suben al barco a la luz de faroles, sin esconderse: la voz no dice que todo fuera contrabando.
- «Heinrich Witt»: su diario abierto, como imagen; al final de la frase queda escrito solo el remate textual: `«lo que se llevó a cabo sin contratiempos» · WITT, 4 DE JULIO DE 1825`, con `RECREACIÓN` en la página. La entrada completa va en la descripción. `60 000 DÓLARES · ≈ 7 MILLONES DE SOLES DE HOY*`.
- «plata piña»: con «la quinta parte», la tira `QUINTO = IMPUESTO DE 1/5 (20 %) SOBRE LA PLATA` (Q, p. 545). Una línea punteada va de Arequipa al Callao en un mapa chico (`natural`).
- «esa noche»: la carga sube a oscuras a un bote y del bote al barco de guerra (`tenso`; único movimiento en cuadro, cámara quieta).
- «el mismo La Fuente»: en el corcho, su cita contra Riva-Agüero, `«espantosa dilapidación»`, brilla en su acta a la vez que la flecha del dinero desviado: es una comparación.
- «Entonces»: un papel impreso de la época, sin texto legible y con `RECREACIÓN` en la esquina; encima, la ficha a máquina `LA LEY: PENA DE MUERTE AL ADUANERO QUE AYUDE AL CONTRABANDO`, subrayada por el corrector, y debajo `«ESTAS MEDIDAS RARA VEZ ERAN APLICADAS» · Q, P. 144`. La ley baja al corcho como recorte. La cita de Willimott va en la descripción.

**Sonido:** el mar del Callao de noche, cuerdas, remos. Ningún efecto con la carga de contrabando: solo el agua. En el corcho, un clic por pieza; el raspado del corrector cuando tacha la flecha de castigo. La música, en tensión baja.

**Fuente:** Q, p. 546 (cuadro A.3, «1 peso = 8 reales = 1 dólar americano»); p. 545 (la tasa del 20 % que «perduró» en la temprana república); p. 141 (la exportación ilegal de plata piña en naves de guerra); p. 142, n. 33 (Witt; Ricketts y los 27 millones); pp. 142–143 y n. 36 (La Fuente, prefecto de Arequipa, «protegía las operaciones de contrabando y desvió fondos públicos hasta amasar una fortuna de al menos 200.000 pesos»; Barrère); p. 138, n. 27 (la acusación contra Riva-Agüero); p. 144 (la pena de muerte y «rara vez»). La plata piña: Ep. 1 (Q, pp. 84 y 93). Soles: `fuentes.md`.

**Tomas:** sin cambios de texto. Cambian cuatro pausas (1 → 2 s, 1,2 → 2,5 s, 1 → 3 s y 1,5 → 5 s): se reconstruye con la toma que ya está.

---

## ESC 7 — Un tesoro de excremento

**Cambio:** de «no hay con qué pagar» a «hay con qué, y el primer contrato va a un antiguo socio del banquero de los préstamos».
**Intensidad:** 5. Es el pico: la única pieza del corcho que cruza de Londres a Lima.
**Carga en la voz:** 1840, Gamarra, Castilla, nueve años, noventa mil pesos, cincuenta por ciento, Vidal (7).

**VO:**
Lo que iba a pagar la deuda estaba en las islas de la costa: el guano, el excremento de las aves marinas. [PAUSA 0,6s] Unos experimentos de los años treinta mostraron que era un abono rico en nitrógeno y fósforo, con ventaja sobre otros. [PAUSA 1,2s]

En noviembre de mil ochocientos cuarenta, el presidente Agustín Gamarra y su ministro de Hacienda, Ramón Castilla, dieron el primer contrato del guano. [PAUSA 2,5s]<!-- RESPIRO: Gamarra y Castilla se clavan; Castilla en Tarapacá --> Por nueve años, una sola sociedad podría vender en Europa todo el guano que quisiera. [PAUSA 0,5s] La formaban un capitalista peruano y tres franceses. [PAUSA 0,5s] El peruano había sido socio de Kinder y de Robertson en Londres. [PAUSA 2,5s]<!-- RESPIRO: el arco de Quirós cruza el corcho --> A cambio, la sociedad pagó solo noventa mil pesos, en cuotas. [PAUSA 0,6s] El Estado necesitaba dinero con urgencia, porque se acercaba una guerra con Bolivia. [PAUSA 2,5s]<!-- RESPIRO: el contrato rescindido en 1841 -->

Según un diplomático de Estados Unidos, en Inglaterra el guano dejaba una ganancia neta de al menos cincuenta por ciento. [PAUSA 3s]<!-- RESPIRO: la sorpresa del gato -->

Según Quiroz, fuentes independientes dan fe de sobornos a las más altas autoridades para conseguir estos contratos. [PAUSA 0,6s] El general Francisco de Vidal recordó en sus memorias el dinero que le ofrecía un agente de esa sociedad. [PAUSA 0,4s] Si lo hubiera aceptado, escribió, se habría convertido en el mayor millonario de la república. [PAUSA 1,2s]

Entonces, el Perú por fin tenía con qué pagar, y el primer contrato fue a parar a un antiguo socio del banquero de los préstamos. [PAUSA 6s]<!-- RESPIRO: acta de Quirós y su sello (cola) -->

**Corcho:**
- **Entra** con «Lo que iba a pagar la deuda»: abajo a la izquierda se clava el grabado de las islas guaneras. La primera línea de la pregunta escrita en el mapa cortado, `¿CON QUÉ IBA A PAGAR?`, viaja por el corcho hasta las islas y se apaga al llegar. La otra línea espera a la ESC 9.
- **Salida**: la cámara entra en el grabado y el grabado se vuelve las islas, con el mar y las aves.
- **Vuelta** con «En noviembre»: se clava la foto de Gamarra (con su ficha `PRESIDENTE · 1840` y, debajo, el aparte de la ESC 3 del v3: `1825, PREFECTO DEL CUZCO: 80 MEDALLAS DE ORO Y 500 DE PLATA A BOLÍVAR`, p. 134, n. 14) y la de Castilla. En el respiro de 2,5 s:
  - `cargo` · Gamarra → Castilla · **«MINISTRO DE HACIENDA»** (Q, p. 165). En la ficha de Castilla, sin voz: `SUBPREFECTO DE TARAPACÁ, 1829 · ACUSADO DE COMPLICIDAD EN EL CONTRABANDO DE LICOR POR ARICA` (p. 160).
- «una sola sociedad»: se clava junto a las islas el contrato con su lacre.
- **El arco de Quirós**, con «El peruano había sido socio»: la ficha de Quirós, que esperaba en penumbra en el borde de Londres desde la ESC 4, se ilumina, se desclava y **cruza el corcho entero** en arco hasta el contrato (`pesado`; la cámara quieta, abierta a todo el tablero). Al pasar, deja dos flechas que siguen atándola a Londres; en el respiro de 2,5 s:
  - `parentesco_negocio` · Quirós — Kinder · **«SOCIOS EN LONDRES»** (Q, p. 154, n. 69).
  - `parentesco_negocio` · Quirós — Robertson (sin rótulo propio: comparte el de la flecha de Kinder, para no repetirlo).
  - Y, ya en Lima: `contrato` · Gamarra → Quirós · **«GUANO: 9 AÑOS, 1840»** (Q, p. 165), con una rama corta desde Castilla (la `contrato` Castilla → Quirós del reparto, sin rótulo propio). En la ficha de Quirós: `CON ALLIER, BARROILHET Y DUTEY FORMÓ QUIRÓS, ALLIER & CO.`
- «noventa mil pesos»:
  - `dinero` · Quirós → erario · **«SOLO 90 000 PESOS»** (Q, p. 165). Recorte que levita: un saco de guano, que se pega junto a la flecha.
- «en cuotas… guerra con Bolivia»: en el respiro de 2,5 s, el corrector tacha el contrato del corcho, `RESCINDIDO EN 1841 · QUIRÓS, ALLIER & CO. SIGUIÓ EN EL NEGOCIO DEL GUANO` (pp. 165 y 167).
- «un diplomático de Estados Unidos»: se clava el informe de Pickett (documento, `J. C. PICKETT · LIMA, 27 DE NOVIEMBRE DE 1841`):
  - `denuncia` · Pickett → Quirós · **«GANANCIA ≥ 50 %»** (Q, p. 165).
- **La sorpresa del gato**, en el respiro de 3 s después de «cincuenta por ciento»: corte seco de 1,4 s al gato sobre fondo **ocre** plano de la paleta (ojos al doble, boca abierta), y corte seco de vuelta al corcho, a la cifra `SOLO 90 000 PESOS` junto a `≥ 50 %`. El ocre es la decisión de Gerson para toda la serie (§15): contrasta con el azul del gato y no gasta el rojo de la culpa en el pico. No hay ninguna víctima en cuadro.
- «Fuentes independientes»: recorte del apretón de manos dentro de un sobre, que levita junto a la ficha de Quirós y se pega. **Cadena y lentes, chicos** (§14), sobre la ficha sin foto de Quirós: una cadena fina y un par de lentes, pegados con un golpe al terminar la frase (Q, p. 165).
- «El general Francisco de Vidal»: se clava su foto con la ficha `GENERAL FRANCISCO DE VIDAL · MEMORIA ESCRITA EN 1855` y, debajo, `EL AGENTE: LUCAS FONSECA`:
  - `dinero` · el agente de la sociedad (Fonseca, en la cola de la flecha, que sale de la ficha de Quirós) → Vidal · **«SOBORNO OFRECIDO»**, **punteada**: no pasó (Q, p. 165). La denuncia de Vidal (la memoria) va escrita en su ficha.
- **Acta de Quirós**, en la cola de 6 s, con «Entonces» (la cámara se abre al corcho entero, con Kinder a la derecha y las islas a la izquierda, unidos por la flecha doble):
  - `FRANCISCO QUIRÓS (CON S) · CAPITALISTA · SOCIO DE KINDER Y ROBERTSON EN LONDRES, 1822–1825`
  - Qué hizo: `RECIBIÓ CON TRES FRANCESES EL PRIMER CONTRATO DEL GUANO: VENTA ILIMITADA EN EUROPA POR NUEVE AÑOS`
  - Cuánto: `PAGÓ 90 000 PESOS EN CUOTAS · ≈ 10 MILLONES DE SOLES DE HOY* · GANANCIA EN INGLATERRA ≥ 50 % (PICKETT)`
  - Lo denunció: `PICKETT, DIPLOMÁTICO DE EE. UU., 1841 · VIDAL, CONTRA FONSECA, AGENTE DE LA SOCIEDAD (MEMORIA DE 1855)`
  - A quién perjudicó: `EL ERARIO`
  - Qué le pasó: `CONTRATO RESCINDIDO EN 1841; SIGUIÓ EN EL GUANO` y el sello rojo **`SIN PENA REGISTRADA`**
  - Fuente: `Q, P. 154, N. 69; PP. 165, 167`
  - Es el tercer punto posible de anuncio intermedio, después del pico (auditoría, §4).

**Imagen:**
- Las islas, en el grabado, con el mar azul y las aves. Ficha `ISLAS GUANERAS · COSTA DEL PERÚ`. La cámara entra despacio desde el mar hacia la isla (`solemne`) y después queda quieta.
- «el excremento de las aves marinas»: la cita en un papel de la época, con `RECREACIÓN`: `«generalmente se supone que el huano es el excremento de aves marinas […] y se le ha usado en la agricultura como abono desde tiempos inmemoriales»`.
- «nitrógeno y fósforo»: el frasco de laboratorio y las fichas `N` y `P` (`ligero`); al lado, el hueso y la sangre seca, más chicos y en gris. `EXPERIMENTOS · AÑOS 1830`.
- «noviembre de mil ochocientos cuarenta»: ya en el corcho (ver **Corcho**).
- «noventa mil pesos»: `90 000 PESOS (18 000 LIBRAS) · EN CUOTAS, EN EFECTIVO Y EN BILLETES · NUEVE AÑOS · ≈ 10 MILLONES DE SOLES DE HOY*`, sola y chica al pie de la isla. Sin voz: `«EXTREMADAMENTE RENTABLE CONTRATO MONOPÓLICO»`.
- Pickett: `«ganancia neta de al menos 50 [por ciento]»`, en su informe, con `RECREACIÓN`. El precio de la tonelada no sale hasta resolverse [VERIFICAR].
- «fuentes independientes»: la frase textual, `«Fuentes independientes dan fe del pago de sobornos a las más altas autoridades»`. La frase del millonario no se escribe: la dice la voz, y son palabras de Quiroz que resumen a Vidal.

**Sonido:** el mar y las aves al abrir, con viento. La música pasa de presente a tensión con el contrato y llega a su punto más alto con el arco de Quirós. La sorpresa del gato: golpe y campana en el cuadro del corte, y la música se corta debajo durante los 1,4 s (vuelve en el mismo compás). Golpe de sello cuando el corrector tacha el contrato y cuando cae el sello del acta.

**Fuente:** Q, p. 165 (Pickett a Webster, 27 de noviembre de 1841; el contrato de noviembre de 1840 de Gamarra y Castilla con Quirós, Allier, Barroilhet y Dutey; 90 000 pesos en cuotas por nueve años; la guerra con Bolivia; rescindido en 1841; «Fuentes independientes dan fe del pago de sobornos a las más altas autoridades»; Vidal y Lucas Fonseca); p. 154, n. 69 (Quirós, socio de Kinder y Robertson en Londres, 1822–1825); p. 160 (Castilla en Tarapacá, 1829); p. 134, n. 14 (las medallas de Gamarra, 1825); p. 167 (Quirós, Allier & Co., consignataria); V, p. 18 (los experimentos de los años treinta). Soles: `fuentes.md`. La hoja del gato: `laboratorio/muestras/18-expediente/RECURSOS.md`.

**Tomas:** sin cambios de texto. Cambian cinco pausas (0,5 → 2,5 s, 1 → 2,5 s, 1,2 → 2,5 s, 1 → 3 s y 1,5 → 6 s): se reconstruye con la toma que ya está.

---

## ESC 8 — La década de los adelantos

**Cambio:** de «el guano es del Estado» a «el Estado lo empeña antes de venderlo».
**Intensidad:** 3.
**Carga en la voz:** uno por ciento, 1842, la quinta parte, Vizcarra, cinco millones y medio (5). Presenta el consignatario y el adelanto.

**VO:**
Pero el Estado no esperó a vender el guano para gastarlo. [PAUSA 0,6s] Siguió siendo el dueño, y encargó la venta a casas comerciales llamadas consignatarias. [PAUSA 0,5s] El consignatario vendía el guano en el extranjero y cobraba una comisión. [PAUSA 0,5s] Además le daba adelantos al gobierno: préstamos a cuenta del guano que todavía no se había vendido. [PAUSA 1s]

Según Quiroz, esos adelantos llegaron a cobrar hasta el uno por ciento de interés al mes. [PAUSA 0,5s] Y las consignaciones iban a casas dispuestas también a sobornar a funcionarios de sucesivos gobiernos. [PAUSA 1s]

Desde mil ochocientos cuarenta y dos, el consignatario más importante fue la casa Gibbs: la misma para la que Witt despachaba plata. [PAUSA 3s]<!-- RESPIRO: el contrato de Gibbs y los sobornos --> Para Quiroz, así los consignatarios tenían pocos incentivos para ser honestos con las cuentas. [PAUSA 1s]

En uno de esos préstamos, según un diplomático de Estados Unidos, el gobierno aceptó cobrar en papeles de deuda una porción de su guano. [PAUSA 0,4s] Esos papeles valían alrededor de la quinta parte de lo que decían. [PAUSA 2s]<!-- RESPIRO: la carta de Clay -->

En los años cuarenta, según la investigadora Catalina Vizcarra, el guano le dejó al Estado unos cinco millones y medio de pesos. [PAUSA 0,4s] La mayor parte llegó como adelantos. [PAUSA 1,2s]

Entonces, el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado. [PAUSA 6s]<!-- RESPIRO: los adelantos, el cuervo y el corcho completo de la tercera parte (cola) -->

**Corcho:**
- **Salida** con «Pero el Estado no esperó»: la cámara gira a la pizarra. El esquema del consignatario y del adelanto se arma allí, como en el v3.
- **Vuelta** con «la casa Gibbs»: la cámara vuelve al corcho, a la ficha ocre de Gibbs clavada desde la ESC 6, con el diario de Witt al lado. En el respiro de 3 s:
  - `contrato` · erario → Gibbs · **«CONSIGNATARIO 1842-61»** (Q, p. 167).
  - `dinero` · las casas consignatarias (Gibbs) → nota `FUNCIONARIOS DE SUCESIVOS GOBIERNOS` · **«SOBORNOS»** (Q, p. 166). La flecha no dibuja ningún pago: es el tipo, no una escena.
  - En la ficha de Gibbs, escritas: `MONTANÉ & CO., SOCIO EN EL GUANO` (V, n. 42) y `1846: EL GOBIERNO ORDENA INVESTIGAR SUS COMISIONES` (p. 168).
- «un diplomático de Estados Unidos»: se clava la carta de Clay (documento, `JOHN RANDOLPH CLAY · LIMA, 11 DE ENERO DE 1848`). En el respiro de 2 s:
  - `denuncia` · Clay → Gibbs · **«"EXTRAORDINARIAS"»** (Q, p. 167, n. 105). Recorte que levita y se pega: un fajo de papeles de deuda en semitono, `≈ 1/5 DE SU VALOR`.
- **Cola de 6 s** con «Entonces»:
  - `deuda` · Gibbs (las casas consignatarias) → erario · **«ADELANTOS: 1 % AL MES»** (Q, p. 166). Recorte: la bolsa de monedas, que se pega sobre la flecha.
  - **El cuervo**: entra volando, se posa en el borde de la ficha de Gibbs, ladea la cabeza y mira a cámara; baja a la flecha de los adelantos, toma una moneda de la bolsa con el pico y se va por el borde (`ligero`, después `tenso`). Ninguna nota de perjudicados en cuadro.
  - **Corcho completo de la tercera parte**: la cámara se abre a la mitad de Lima entera, con el Callao, las islas y Gibbs, quieta. La ficha de Gibbs lleva un clip: `CONTINÚA EN EL EP. 4` (Gibbs no está en el Ep. 3; vuelve en el Ep. 4).

**Imagen:**
- Pizarra de tiza, un esquema que acumula: `ESTADO (DUEÑO)` → `CONSIGNATARIO (VENDE Y COBRA COMISIÓN)` → `COMPRADORES EN EL EXTRANJERO`. Con «adelantos», una flecha vuelve del consignatario al Estado, por debajo: `ADELANTO = PRÉSTAMO A CUENTA DEL GUANO QUE AÚN NO SE VENDE` (`natural`).
- «uno por ciento»: sobre la flecha de vuelta, `HASTA 1 % AL MES` (`solemne`). Con «sobornar», el corrector dibuja una flecha chica hacia `FUNCIONARIOS`, sin dibujar ningún pago.
- «la casa Gibbs»: ya en el corcho (ver **Corcho**). Ficha `CONSIGNATARIO PRINCIPAL · 1842–1861`.
- «un diplomático de Estados Unidos»: ficha `JOHN RANDOLPH CLAY · LIMA, 11 DE ENERO DE 1848 · PRÉSTAMO DE 850 000 DÓLARES DE GIBBS Y MONTANÉ`. Cita: `«Las condiciones de este contrato son tan extraordinarias…»`, con `RECREACIÓN` en la carta.
- «una porción de su guano»: en la pizarra, una barra con lo que deja la venta del guano; su cuarta parte se llena con papeles viejos (`pesado`), con `1/4 DE LO QUE DEJÓ LA VENTA DEL GUANO`. «la quinta parte»: al lado de cada papel, una barra de valor baja a la quinta parte de su altura, en rojo apagado. `PAPELES CON «UN DESCUENTO DE ALREDEDOR DE 80 POR CIENTO DEL VALOR NOMINAL»`.
- «Catalina Vizcarra»: ficha `CATALINA VIZCARRA · INVESTIGADORA · ECONOMÍA (PUCP), 2011`. `≈ 5 500 000 DE PESOS · AÑOS 1840 · LA MAYOR PARTE EN ADELANTOS` [VERIFICAR: soles]. Sin voz: `CUBRIERON «UN DÉCIMO DE LOS REQUERIMIENTOS PRESUPUESTARIOS»`.

**Sonido:** la tiza; un tic por pieza del esquema. Ambiente bajo de oficina. El cuervo: un aleteo al entrar y un tic de moneda (un solo efecto por beat). La música vuelve a presente: es el respiro después del pico.

**Fuente:** Q, p. 166 (consignatarios, comisión, adelantos «hasta el uno por ciento mensual» y sobornos «a funcionarios de sucesivos gobiernos»); pp. 166–167 («pocos incentivos para […] ser honestos con las cuentas del guano»); p. 167 (Gibbs, 1842–1861; n. 105, Clay a Buchanan, 11 de enero de 1848, y el descuento del 80 %); p. 168 (la investigación de 1846); p. 142, n. 33 (Witt y Gibbs, 1825); V, p. 23 (los 5,5 millones y «un décimo de los requerimientos presupuestarios»); V, n. 42 (Montané). La hoja del cuervo: `laboratorio/muestras/18-expediente/RECURSOS.md`.

**Tomas:** sin cambios de texto. Cambian tres pausas (1,2 → 3 s, 1 → 2 s y 1,5 → 6 s): se reconstruye con la toma que ya está.

---

## ESC 9 — El arreglo de 1849 y el balance

**Cambio:** de «se arregla Londres» a «se arregla, los comisionados cobran, caen los sellos y casi ninguno es una pena; la deuda de adentro sigue ahí».
**Intensidad:** 3. Sube a 4 con la lluvia de sellos y baja en el puente al Ep. 3.
**Carga en la voz:** 1849, tres millones seiscientas mil libras, el doble, premio, Kinder, 1831, La Mar, cuatro de diez, catorce de diez (9).

**VO:**
Para que Londres volviera a prestar, había que arreglar la deuda vieja. [PAUSA 1s] Castilla, ya presidente, se lo encargó a dos comisionados peruanos. [PAUSA 0,4s] El acuerdo se firmó en enero de mil ochocientos cuarenta y nueve. [PAUSA 0,4s] A los dueños de los bonos les tocaría la mitad de lo que dejara el guano vendido en Gran Bretaña. [PAUSA 0,6s] Con los intereses atrasados, la deuda reconocida llegó a unos tres millones seiscientas mil libras: casi el doble de lo prestado. [PAUSA 2,5s]<!-- RESPIRO: la mitad del guano y la deuda de 1849 -->

Para canjear los bonos viejos, los comisionados eligieron una casa de Londres que Quiroz llama de dudoso prestigio. [PAUSA 0,5s] Ese contrato incluía un premio no revelado para ellos. [PAUSA 0,6s] Además recibieron su comisión en bonos nuevos, y según Quiroz más que duplicaron esa ganancia en poco tiempo. [PAUSA 5s]<!-- RESPIRO: la exageración, Mendiburu y el acta de los comisionados -->

Falta la cuenta que sacó Alfonso Quiroz: lo que costó la corrupción, comparado con lo que gastaba el Estado.<!-- CAMBIA (fe) --> [PAUSA 0,6s] Al final de la colonia, ese costo equivalía a unos cuatro de cada diez pesos del gasto. [PAUSA 0,6s] En la independencia temprana, por cada diez pesos que gastaba el Estado, equivalía a casi catorce. [PAUSA 1s] Pasa de diez porque Quiroz cuenta también costos indirectos: el contrabando y la inversión que no llegó. [PAUSA 1,5s]

Queda la última pregunta: ¿alguien pagó por todo lo anterior? [PAUSA 1s] Contra Kinder, los diplomáticos peruanos vieron un solo remedio: un juicio en Inglaterra.<!-- NUEVA --> [PAUSA 0,4s] Lo llamaron un mal mayor, porque allí los pleitos eran lentos y muy caros.<!-- NUEVA --> [PAUSA 1s]

Los contratos de los comisionados se criticaron después, por la sospecha de que ellos mismos se habían beneficiado con el canje.<!-- NUEVA --> [PAUSA 1s]

A La Fuente lo sacaron de la vicepresidencia en mil ochocientos treinta y uno, acusado de conspiración y de peculado. [PAUSA 0,3s] Peculado es robar los fondos públicos que uno tiene a su cargo. [PAUSA 0,5s] Años después volvió al gobierno, y llegó a ministro de Hacienda. [PAUSA 4s]<!-- RESPIRO: los sellos que caen sin voz -->

Hubo una excepción. [PAUSA 0,4s] José de La Mar devolvió a su legítimo dueño la hacienda con que lo premiaron: según Quiroz, una acción correcta que otros líderes ignoraron. [PAUSA 3s]<!-- RESPIRO: el acta corta de La Mar -->

Londres quedó arreglado. [PAUSA 0,5s] Pero adentro seguía la otra pila: lo tomado y lo prestado en nombre de la patria. [PAUSA 0,5s] Según Quiroz, en general esa deuda no se había reconocido, o se había garantizado con billetes muy depreciados. [PAUSA 0,8s] Esa deuda también se iba a pagar con el guano. [PAUSA 5s]<!-- RESPIRO: corcho completo del episodio; es también el corte de la toma (CORTES) -->

Próximo episodio: La deuda defraudada.

**Corcho:**
- **Salida** con «Para que Londres volviera a prestar»: la cámara entra en el mapa cortado del corcho, que llena el cuadro.
- «Castilla, ya presidente»: la foto de Castilla suma a su ficha `PRESIDENTE · 1845–1851`. Se clava en Londres la ficha de los comisionados, que es un **collage** (§11): un cuerpo de levita recortado con un bono de Londres en lugar de la cabeza, y la ficha `COMISIONADOS: JOAQUÍN JOSÉ DE OSMA · FELIPE BARREDA · ASISTIDOS POR FRANCISCO DE RIVERO`:
  - `cargo` · Castilla → comisionados · **«COMISIONADO, 1848»** (Q, p. 178). Una sola flecha para los dos nombramientos.
- «se firmó»: el corte rojo del mapa se cose con una línea ocre (`pesado`).
- **Vuelta** con «la mitad de lo que dejara el guano» y en el respiro de 2,5 s:
  - `flujo` · erario → bonistas · **«MITAD DEL GUANO»** (V, p. 26 y n. 40).
  - `deuda` · bonistas → erario: la flecha suma su tercer rótulo, **«£3 613 800, 1849»** (V, p. 11 y tabla 1, p. 13).
- «una casa de Londres»: se clava la ficha `CRISTÓBAL DE MURRIETA & CO. · «DE DUDOSO PRESTIGIO»`:
  - `contrato` · comisionados → Murrieta · **«ELIGE A MURRIETA»** (Q, p. 178).
  - `dinero` · Murrieta → comisionados · **«"PREMIO" NO REVELADO»** (Q, p. 179). Recorte que levita y se pega: el sobre con el apretón de manos.
- **La exageración** (§11), con «más que duplicaron», en el respiro de 5 s: sobre el collage de los comisionados se pegan la cadena de oro y los lentes oscuros, como recortes que se notan pegados. Es la tercera vez en el episodio (La Fuente, Quirós y ellos) y va **chica**, porque el libro no da cifra (§14). Se clava el recorte de Mendiburu, con `RECREACIÓN` (`SEGÚN MENDIBURU, EN 1871: OSMA Y RIVERO TOMARON SU COMISIÓN EN BONOS «A 33 Y LOS VENDIERON A 108»`, con la ficha `BORRADOR DE UNA CARTA A ECHENIQUE`):
  - `denuncia` · Mendiburu → comisionados · **«"A 33 Y A 108"»** (Q, p. 179, n. 138).
- **Acta de Osma y Barreda** (dos hojas en una carpeta, la de Barreda asomada debajo con los mismos campos), en el mismo respiro:
  - `JOAQUÍN JOSÉ DE OSMA · FELIPE BARREDA · COMISIONADOS DEL PERÚ PARA LA CONVERSIÓN · 1848–1849`
  - Qué hizo: `ELIGIERON A MURRIETA, «DE DUDOSO PRESTIGIO», EN UN CONTRATO CON UN «PREMIO» NO REVELADO PARA ELLOS`
  - Cuánto: `COMISIÓN EN BONOS NUEVOS, CON UN BENEFICIO QUE «MÁS QUE DUPLICARON»`
  - Foto: la de Osma, con clip; la hoja de Barreda, con su silueta.
  - Lo denunció: `MENDIBURU, EN EL BORRADOR DE UNA CARTA DE 1871`
  - A quién perjudicó: `EL ERARIO`
  - Qué le pasó: vacío hasta la lluvia de sellos
  - Fuente: `Q, PP. 178–179, N. 138`
- **Salida** con «Falta la cuenta»: la cámara gira a la pizarra (las dos barras). En el carril de abajo vuelve el medallón de Quiroz con su ficha, con «Alfonso Quiroz» (§14). La pizarra recibe la lupa en recorte. En el tablero del Ep. 1 se ilumina el pliego del cuadro de Quiroz, con su barra `1810-19: 41 %` y la etiqueta `SIGUE EN EL EP. 2`: es la misma cifra de la primera barra de la pizarra.
- **Vuelta** con «Queda la última pregunta»: la tarjeta de las dos barras se clava junto al pliego del Ep. 1, con un hilo crudo desde su barra `1810-19: 41 %` (C1), y la cámara baja a la fila de las actas.
- **La lluvia de sellos**, con «Queda la última pregunta»: la cámara llega a la fila de las actas y se queda quieta. Los sellos caen sobre lo que la voz dice, uno por vez, y solo brilla el que cae:
  - Monteagudo (`EXPULSADO`) y Bolívar (`RECOMPENSADO`) ya están sellados: se iluminan un instante, para que se vea que la fila tiene dos sellos antes de empezar.
  - «un mal mayor»: sello rojo en el acta de Kinder, **`SIN PENA REGISTRADA`**, y debajo, en el campo, `«UN LITIS QUE DEBE REPUTARSE COMO UN MAL MAYOR» · OLMEDO Y PAREDES, 1826` y, debajo, `LITIS = PLEITO`. Entra la flecha `castigo` · Olmedo y Paredes → Kinder · **«NO LO LLEVAN A JUICIO»**, **tachada** (Q, p. 140, n. 30).
  - «con el canje»: sello rojo en el acta de los comisionados, **`SIN PENA REGISTRADA`**, con `«CRECIENTE SOSPECHA»` en su campo (Q, p. 179).
  - «lo sacaron de la vicepresidencia»: primer paso del sello de La Fuente, **`DESTITUIDO · 1831`**, y la flecha `castigo` · erario → La Fuente · **«DESTITUIDO, 1831»** (Q, p. 153). Con «Peculado es…», la tira `PECULADO = ROBAR FONDOS PÚBLICOS A SU CARGO`.
  - «llegó a ministro de Hacienda»: el segundo paso cae al lado, **`→ MINISTRO DE HACIENDA · 1843`**, en ocre oscuro (ascendido), con `EN EL GOBIERNO DE VIDAL · «SE SOSPECHABA» QUE HUYÓ CON 23 000 DÓLARES (P. 158)` en su campo. La relación `cargo` Vidal → La Fuente del reparto va escrita en ese campo, no como flecha.
  - En el respiro de 4 s, sin voz, los sellos chicos sobre las notas: `OFICIALES PREMIADOS` → **`SIN PENA REGISTRADA`**; `LOS ADUANEROS` → **`PENA «RARA VEZ» APLICADA`**; y se ilumina el sello de Quirós (`SIN PENA REGISTRADA`, ESC 7). La cámara se abre a la fila entera: de ocho sellos, dos son una pena (Monteagudo expulsado y La Fuente destituido), y la de La Fuente no duró.
- «Hubo una excepción»: el **acta corta de La Mar**, en ocre, se clava aparte, al final de la fila, separada por una raya:
  - Foto: la de La Mar (`medallon-la-mar.png`, desde la foto de un óleo del Real Felipe; licencia de la foto `[VERIFICAR]`, `fuentes.md`), con clip.
  - `JOSÉ DE LA MAR · MILITAR DE LA INDEPENDENCIA · PRESIDENTE DESDE 1827` (Q, p. 146)
  - Qué hizo: `DEVOLVIÓ A SU LEGÍTIMO PROPIETARIO LA HACIENDA OCUCAJE CON QUE LO PREMIARON`
  - Qué le pasó: `«UNA ACCIÓN CORRECTA IGNORADA POR OTROS LÍDERES REPUBLICANOS»` y el sello ocre **`DEVOLVIÓ LA HACIENDA`**
  - Fuente: `Q, P. 146, N. 48`
  - `flujo` · La Mar → hacia afuera del corcho · **«DEVOLVIÓ OCUCAJE»**, en ocre (la devolvió a su dueño, no al Estado).
- **Salida** con «Londres quedó arreglado»: la cámara baja a la mesa de las dos deudas.
- **Corcho completo del episodio**, en la pausa de 5 s después de «con el guano»: la cámara sube de la mesa al corcho y se abre a todo, del tablero del Ep. 1 a la fila de las actas del panel nuevo. Quieto. Antes de abrirse, caen los sellos chicos `CONTINÚA EN EL EP. 3` en el acta de La Fuente y `CONTINÚA EN EL EP. 4` en la de Bolívar; la foto de Echenique lleva su clip `CONTINÚA EN EL EP. 3`, y la ficha de Gibbs, `CONTINÚA EN EL EP. 4`.

**Imagen:**
- «había que arreglar la deuda vieja»: el mapa de la ruta con el corte rojo de 1826 todavía abierto. Ficha `DECRETO · ENERO DE 1842 · LA MITAD DEL GUANO PARA LOS BONISTAS` (si el decreto va como papel, con `RECREACIÓN`); el corcho la tacha en rojo, `NUNCA FUE CUMPLIDO` (V, n. 22).
- «Castilla, ya presidente»: `DOS COMISIONADOS · NOMBRADOS EN DICIEMBRE DE 1848` (Q, p. 178). En la pausa, sin voz: `«revivir el crédito que la República perdió en Europa casi al mismo tiempo que ésta vino a la existencia»` (`solemne`). Con «se firmó», `LONDRES · 31 DE ENERO DE 1849`.
- «tres millones seiscientas mil libras»: en la pila `AFUERA` de la mesa, dos capas: `BONOS ACTIVOS (EL PRINCIPAL): £1 759 100` y `BONOS PASIVOS (INTERESES ATRASADOS): £1 854 700` → `TOTAL: £3 613 800` (sin asterisco: no lleva conversión hasta resolver el índice de 1849, [VERIFICAR: soles]). Al lado, en ocre, el contorno de lo que se prestó, `£1 816 000`: casi el doble (`pesado`). Se le suman papeles; la pila no se estira.
- «un premio no revelado»: la palabra `«PREMIO»` vuelve en la tipografía del Ep. 1 y de la ESC 2, ahora en rojo, sobre el contrato de Murrieta. Tercera y última vez.
- «Falta la cuenta»: en la pizarra, dos barras sobre la misma base, `GASTO DEL ESTADO = 10`. `COLONIA TARDÍA, 1810–1820: 4` (41 %) e `INDEPENDENCIA TEMPRANA, 1821–1829: 14` (139 %), que pasa la línea del gasto (`solemne`; quietud de 1 s antes de que crezca). La barra entera lleva `INCLUYE COSTOS INDIRECTOS: CONTRABANDO E INVERSIÓN PERDIDA`. Debajo, en otra caja y otro color: `CUADRO A.3 · MILLONES DE PESOS POR DÉCADA: 1820–1829: 27 · 1830–1839: 22 · 1840–1849: 25`.
- La lluvia de sellos reemplaza al libro mayor `CASO / CASTIGO` del v3: la columna de las penas es la fila de actas del corcho.
- «Londres quedó arreglado»: en la mesa, la pila `AFUERA` con el sello ocre `ARREGLADO · 1849`; la pila `ADENTRO`, la más alta, sin sello.
- «también se iba a pagar con el guano»: desde el grabado de las islas del corcho baja una flecha punteada que llega a la pila `ADENTRO` y se detiene sin tocarla. Después, la subida al corcho completo.
- Cierran las pruebas de imprenta. El índice de la serie con el Ep. 2 encendido. Tarjeta: **`PRÓXIMO · 1850 · LA DEUDA DEFRAUDADA`** y, debajo, sin voz: `¿Y QUÉ PASÓ CUANDO SE PAGÓ LA DEUDA DE ADENTRO?`.

**Sonido:** la música en presente durante el arreglo; baja a un hilo durante la lluvia de sellos, con un solo golpe de sello por acta (los sellos chicos del respiro, más suaves); queda sola en el corcho completo. El tema del canal entra con la tarjeta y sigue de 4 a 6 s después del último plano (protagonista → se apaga).

**Fuente:**
- **El arreglo.** V, p. 22, n. 22 (el decreto de 1842); V, pp. 22–23 (la frase de Castilla); V, p. 26 y n. 40 (31 de enero de 1849; el 50 % del guano vendido en Gran Bretaña); V, p. 11 y tabla 1, p. 13 (1 759 100 + 1 854 700 = 3 613 800 libras); [INF] 3 613 800 / 1 816 000 = 1,99.
- **Los comisionados.** Q, p. 178 (Osma y Barreda, nombrados por «el presidente Castilla» en diciembre de 1848, asistidos por Rivero; Murrieta, «de dudoso prestigio»); p. 179 (el «premio» no revelado; «Estos contratos fueron posteriormente criticados por la creciente sospecha de que Osma, Barreda y Rivero se habían beneficiado personalmente del trámite»; la comisión en bonos que «más que duplicaron»; n. 138, Mendiburu).
- **La cuenta.** Q, p. 122 y cuadro 1.2 (el método, Ep. 1); pp. 547–551 (cuadros A.4 y A.7); p. 546 (cuadro A.3); pp. 545–546 (los costos indirectos).
- **Los sellos.** Q, p. 140, n. 30 (Olmedo y Paredes: «El único remedio de este mal es entrar en un litis que debe reputarse como un mal mayor siendo como son sumamente dilatorios y extremadamente costosos los pleitos en este país»; es la frase nueva de Kinder, en paráfrasis y sin comillas en la voz; «en este país», en una carta escrita desde Londres, se dice «en Inglaterra»: C4, decidido por Gerson, §15); p. 179 (la sospecha sobre los comisionados; frase nueva: «ellos mismos» por «personalmente», «el canje» por «el trámite», que es la conversión de los bonos viejos en nuevos, p. 178); p. 153 (La Fuente destituido en abril de 1831, «acusándolo de conspiración y peculado»); p. 158 (ministro de Hacienda en 1843; «se sospechaba» que huyó con 23 000 dólares); p. 132 (oficiales premiados); p. 144 («rara vez»); p. 146, n. 48 (La Mar). *Peculado*, con palabras nuestras (por confirmar en el DLE).
- **El puente.** Q, p. 169 (la deuda por expropiaciones y préstamos forzosos «en general, no había sido reconocida, o había sido garantizada con billetes gubernamentales extremadamente depreciados»).

**Tomas:** **cambia el texto: tres frases nuevas** (marcadas `<!-- NUEVA -->`), las frases 13, 14 y 15 de la escena: «Contra Kinder, los diplomáticos peruanos vieron un solo remedio: un juicio en Inglaterra.» (C4, §15), «Lo llamaron un mal mayor, porque allí los pleitos eran lentos y muy caros.» y «Los contratos de los comisionados se criticaron después, por la sospecha de que ellos mismos se habían beneficiado con el canje.» (redacción de la pasada de fe). En la pasada de fe cambian además dos frases de la toma 0: la 8 («Falta la cuenta que sacó Alfonso Quiroz: …», nombre completo por §14) y la 15 («…de que ellos mismos se habían beneficiado con el canje.»). Se regenera **solo la toma 0** de s09 (frases 0 a 24); la toma 1 («Próximo episodio: La deuda defraudada.») no cambia y se conserva. Cambian además cinco pausas (1,2 → 2,5 s, 1,5 → 5 s, 1 → 4 s, 1,5 → 3 s y 1,5 → 5 s en el corte). En `narracion_construir.py`: s09 pasa a 26 frases, `EMOCION["s09"] = _escena(26, S, {24: Q, 25: B})` y `CORTES["s09"] = {"24": 5.0}`.

---

## Las cinco preguntas, respondidas

- **¿Desde cuándo?** Desde la colonia (el crédito público de 1777 y los más de 14 millones heredados) y desde la guerra (1821–1825). El guano entra en 1840.
- **¿Quiénes?** Las fotos del corcho: San Martín y Monteagudo; Bolívar y Sucre; los dos enviados; Riva-Agüero; Kinder y Robertson; La Fuente; Gamarra y Castilla; y las fichas de Quirós, Gibbs, Murrieta y los comisionados Osma y Barreda.
- **¿Cómo robaron?** Las flechas lo dicen por tipo: despojo (expropiación, confiscaciones, la plata de las iglesias), dinero (comisiones, recompensas, fondos desviados, el soborno ofrecido), negocio (Paroissien y Kinder, Quirós y sus socios de Londres), protección (el contrabando), contrato (el guano, Murrieta) y deuda (los bonistas, los préstamos forzosos, los adelantos).
- **¿Cuánto?** Por cada diez pesos que gastaba el Estado en la independencia temprana, el equivalente a casi catorce, con el contrabando y la inversión perdida dentro de la cuenta.
- **¿Salieron impunes?** La fila de actas lo deja a la vista: un expulsado (Monteagudo), un recompensado (Bolívar), un destituido que volvió como ministro (La Fuente) y, para Kinder, Quirós, los comisionados y los oficiales premiados, ninguna pena registrada en el libro. La única acción correcta registrada es la de La Mar.

---

## Qué cambió del v3 al v4 (en corto)

El detalle, con una sección por skill, está en `revision_manuscrito_v4.md`.
- **El corcho es el eje.** Abre el episodio como lo dejó el Ep. 1, y cada escena sale de una pieza y vuelve a clavar lo explicado. La mesa de las dos deudas, la pizarra y el mapa siguen, como salidas.
- **Quién entra:** de las 32 personas, 15 con foto (13 con retrato y 2 en silueta; La Mar y Vidal pasaron a foto en la pasada de fe), 3 con ficha o collage sin foto (Quirós, Osma y Barreda; la foto de Osma va en su acta), 7 con su documento, 4 escritas en la ficha o el acta de otro, 2 que ya estaban en el tablero del Ep. 1 y 1 fuera (Delgado, que pasa a la descripción). Los 20 colectivos van como nota, recorte, documento o ficha de casa, nunca con cara.
- **50 flechas** en el corcho cubren 56 de las 72 relaciones; las otras 16 van escritas en una ficha o un acta, o se quedan en la salida.
- **Siete actas y una corta**, con «a quién perjudicó»; el libro mayor `CASO / CASTIGO` del v3 pasa a ser la fila de actas y su lluvia de sellos.
- **Recortes de 1820–1850**, la cadena y los lentes tres veces según el monto (La Fuente mediana; Quirós y los comisionados chicos; pasada de fe), **la sorpresa del gato** (ESC 7) y **el cuervo** (ESC 8).
- **La voz:** el texto del v3 no se toca en las ESC 0 a 8. En la ESC 9 entran tres frases nuevas, con página (Q, p. 140, n. 30, y p. 179). Treinta y tres pausas se alargan para dar tiempo al corcho (§12): esas escenas se reconstruyen con las tomas que ya están.

## Pendientes `[VERIFICAR]` y decisiones para Gerson

Lista completa en `revision_manuscrito_v4.md`, §6. Los del v3 siguen abiertos (el precio de Pickett, las conversiones de 1849 y de los años cuarenta, la deuda reconocida en 1849, Witt y el «Mersey», las licencias y el cotejo de seis retratos, *peculado* en el DLE). Después de la pasada de fe (`revision_manuscrito_v4_fe.md`): el estado `acusada` de la flecha y el `Hilo` crudo, que faltan en el código; las licencias de las fotos de La Mar y de Vidal; quién expulsó a Monteagudo. Resueltos: C4 («un juicio en Inglaterra»), la cadena mediana de La Fuente, Bolívar sin cadena, la flecha `acusada` como convención, el fondo ocre de la sorpresa del gato y el nombre de Quiroz solo en s09 (Gerson, §15); el hilo crudo (C1), la relación del crédito público (C2), la flecha de Riva-Agüero (C3), el corcho del Ep. 1 (C5), las siluetas de Kinder y Robertson y los sellos de Kinder y de los comisionados (el reparto ya dice `sin_pena_registrada`).
