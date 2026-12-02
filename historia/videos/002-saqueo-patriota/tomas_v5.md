# Ep. 2 «Saqueo patriota» · tomas de voz del guion v5

1 de diciembre de 2026. Compara, frase por frase, la voz de `guion-v5.md` con la que está grabada (`narracion.json`, generado desde `guion-v4.md`; tomas en `public/videos/002-saqueo-patriota/voz/`). **No se generó voz**. Puesto al día con la pasada de fe (`revision_manuscrito_v5_fe.md`): cambian seis frases de las ESC 1, 4 y 6, todas en escenas que ya se regrababan, y la ESC 6 pasa de 19 a 20 frases. Esto es la lista para el paso 5 de `../DIRECCION_EXPEDIENTE.md` §18, después del visto bueno de Gerson. La tabla sale de un cotejo automático: una frase es «igual» solo si coincide letra por letra con la de la toma.

## Resumen

| Escena | Estado | Frases (toma → v5) | Nuevas o cambiadas | Qué se hace |
|---|---|---|---|---|
| s00 | **cambia** | 6 → 7 | 3 | Se regenera la toma |
| s01 | **cambia** | 7 → 21 | 16 | Se regenera la toma (el marco de la guerra es nuevo) |
| s02 | **cambia** | 14 → 21 | 9 | Se regenera la toma |
| s03 | **cambia** | 10 → 16 | 8 | Se regeneran las dos tomas (antes y después del silencio) |
| s04 | **cambia** | 11 → 16 | 6 | Se regenera la toma |
| s05 | **igual** | 12 → 12 | 0 | Se conserva `voz/s05.mp3`; cambian pausas, en el montaje |
| s06 | **cambia** | 13 → 20 | 9 | Se regenera la toma |
| s07 | **igual** | 13 → 13 | 0 | Se conserva `voz/s07.mp3`; cambian pausas, en el montaje |
| s08 | **cambia** | 13 → 18 | 8 | Se regenera la toma |
| s09 | **cambia** | 26 → 32 | 10 | Se regenera la toma 0 (frases 0 a 30); la toma 1, «Próximo episodio: La deuda defraudada.», se conserva |

**Cuánto es.** De las 2565 palabras del v5, 960 están en frases nuevas o cambiadas. Como la voz se graba en una toma por escena (`CLAUDE.md` §1.1), se regeneran ocho escenas enteras: unas 2140 palabras, alrededor de 13 000 caracteres (estimado a seis caracteres por palabra; ElevenLabs cobra por carácter y el costo exacto no se midió).

**Por qué no se conservan más tomas.** Una frase cambiada en medio de una toma obliga a regenerarla entera: empalmar una frase suelta suena a otra distancia del micrófono (lección del 10 de noviembre de 2026). Las escenas 5 y 7 se dejaron sin tocar a propósito: sus mecanismos ya se entendían, y lo que les faltaba era aire.

## Lo que cambia en `narracion_construir.py` (no se tocó)

- Leer `guion-v5.md`.
- `REGRABA = {"s00", "s01", "s02", "s03", "s04", "s06", "s08", "s09"}`; s05 y s07 siguen comparándose frase por frase con la toma y mandan sus pausas largas a `respiros_montaje`.
- `EMOCION`: `s00` 7 frases · `s01` 21 · `s02` 21 · `s03` 16, con la frase 14 en voz baja («Esa deuda la terminaría pagando la gente común, y más cara.») · `s04` 16 · `s05` 12 · `s06` 20 · `s07` 13 · `s08` 18 · `s09` 32, con la frase 30 en voz baja («En marzo de mil ochocientos cincuenta, una ley abrió el camino para pagarlos.») y la 31 cálida.
- `CORTES = {"s03": {"14": 2.0}, "s09": {"30": 6.0}}`: el silencio de la ESC 3 pasa de la frase 8 a la 14, y el corte antes de «Próximo episodio», de la 24 a la 30.
- El script quita los comentarios HTML antes de leer la voz: las marcas `<!-- NUEVA -->`, `<!-- CAMBIA -->`, `<!-- AIRE: … -->` y `<!-- VERIFICAR: … -->` no se leen. Las tres frases de la ESC 1 que llevaban `<!-- VERIFICAR -->` (el desembarco, la proclamación y el fin de la guerra) ya tienen fuente con página (Markham 1892, pp. 245, 250 y 279; `fuentes.md`, «Pasada de fe del guion v5») y se pueden grabar.

## Pronunciación y cuidado al grabar

- Nombres nuevos en la voz: **Pezuela**, **La Serna**, **Cochrane** (se dice «cócran»), **virreinato**, **erario**. Agregar a `glosario.txt` para los subtítulos.
- «Son doce al año: el doble de lo que cobraba el préstamo de Londres.» y «de cada cien pesos de guano, veinticinco se le pagaban al Estado con papel que valía unos cinco.» llevan cifras en fila: revisar la transcripción con Scribe, que en el A2 escribió las cifras en dígitos y disparó una alerta falsa.
- Las pausas de 4 a 6 s van como aire de la toma o como respiro de montaje, según lo que ya hace el motor (`voz_respiros`); la música sigue debajo. El único silencio sin música es el de la ESC 3.

## Frase por frase

### s00 · ESC 0 — Gancho: Londres, 1822

**Cambia.** Frases: 6 en `narracion.json` → 7 en el v5 (4 iguales, 3 nuevas o cambiadas; 2 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Londres, octubre de mil ochocientos veintidós. | igual | 0,5 |
| 1 | Al otro lado del mar, el Perú todavía pelea su guerra de independencia contra España, y no tiene con qué pagarla. | **nueva o cambiada** | 0,6 |
| 2 | Ese mes firma su primer préstamo extranjero: un millón doscientas mil libras esterlinas. | **nueva o cambiada** | 1,5 |
| 3 | Un abogado de la Corona británica opinó que ese contrato era nulo en la práctica, por usura. | igual | 0,5 |
| 4 | Por cada cien libras que el Perú se comprometía a devolver, recibía setenta y cinco. | **nueva o cambiada** | 1,5 |
| 5 | Con un segundo préstamo, el Perú recibió la mitad de todo lo prestado, y casi de inmediato dejó de pagar. | igual | 1,2 |
| 6 | ¿Cómo nace endeudado un país que acaba de liberarse? | igual | 3 → 4 |

Frases de la toma vieja que salen o se reescriben:

- «La guerra de independencia todavía no termina, y el Perú ya firma su primer préstamo extranjero: un millón doscientas mil libras esterlinas.»
- «De cada cien libras contratadas, solo se entregaban setenta y cinco.»

### s01 · ESC 1 — Una guerra sin caja

**Cambia.** Frases: 7 en `narracion.json` → 21 en el v5 (5 iguales, 16 nuevas o cambiadas; 2 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Ese contrato tiene una historia, y empieza dos años antes. | **nueva o cambiada** | 1 |
| 1 | En mil ochocientos veinte, el general José de San Martín desembarcó en la costa del Perú con un ejército que venía de Chile. | **nueva o cambiada** | 0,5 |
| 2 | Venía a terminar con el virreinato: el Perú gobernado por un virrey, en nombre del rey de España. | **nueva o cambiada** | 1,5 |
| 3 | En Lima mandaba el virrey Joaquín de la Pezuela, con quien cerró el episodio anterior. | **nueva o cambiada** | 0,4 |
| 4 | En mil ochocientos veintiuno lo depuso uno de sus propios generales, José de la Serna, que dirigió la última resistencia del rey. | **nueva o cambiada** | 0,6 |
| 5 | Ese mismo año, San Martín entró en Lima y proclamó la independencia. | **nueva o cambiada** | 0,5 |
| 6 | Pero faltaba ganarla: la guerra duró hasta fines de mil ochocientos veinticuatro. | **nueva o cambiada** | 2 |
| 7 | Y una guerra hay que pagarla. | **nueva o cambiada** | 0,4 |
| 8 | La caja del Estado, el erario, ya estaba en ruinas antes de que llegara San Martín. | **nueva o cambiada** | 0,4 |
| 9 | Para pelear, las autoridades del rey les habían sacado préstamos a los comerciantes ricos de Lima: unos voluntarios, otros a la fuerza. | **nueva o cambiada** | 2 |
| 10 | De ahí salen las dos deudas de esta historia. | **nueva o cambiada** | 0,5 |
| 11 | La deuda de adentro es la que un país tiene con su propia gente. | **nueva o cambiada** | 0,5 |
| 12 | La de afuera es la que tiene con acreedores extranjeros, como el préstamo de Londres. | **nueva o cambiada** | 1 |
| 13 | La de adentro venía de lejos. | **nueva o cambiada** | 0,4 |
| 14 | En el episodio anterior vimos el crédito público de la colonia: los préstamos con interés que la élite le hacía al tesoro del rey. | igual | 0,6 |
| 15 | Según Quiroz, el Perú independiente heredó más de catorce millones de pesos de deuda colonial, y aclara que era legítima: se debía de verdad. | igual | 1 |
| 16 | Los primeros años de la república sumaron otros reclamos sin pagar, por unos siete millones de pesos más. | igual | 2 |
| 17 | Entonces, el país nació con dos deudas. | igual | 0,4 |
| 18 | La de adentro venía de la colonia y de la guerra; la de afuera empezaba en Londres. | igual | 4 → 1 |
| 19 | Vamos a seguirlas año por año, hasta mil ochocientos cuarenta y nueve. | **nueva o cambiada** | 0,4 |
| 20 | En cada caso vamos a anotar quién se llevó qué, y qué le pasó. | **nueva o cambiada** | 5 |

Frases de la toma vieja que salen o se reescriben:

- «Ese préstamo era deuda de afuera: lo que un país les debe a acreedores extranjeros.»
- «La deuda de adentro es la que tiene con su propia gente, y esa venía de antes.»

### s02 · ESC 2 — Saqueo patriota

**Cambia.** Frases: 14 en `narracion.json` → 21 en el v5 (12 iguales, 9 nuevas o cambiadas; 2 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Con una guerra que pagar y sin dinero, los jefes de la independencia tomaron lo que había. | igual | 0,5 |
| 1 | Según Quiroz, abusaron de la expropiación en nombre de la causa patriota. | igual | 1 |
| 2 | Entre mil ochocientos veintiuno y mil ochocientos veintidós, San Martín y su ministro Bernardo Monteagudo expropiaron a la élite comercial de Lima. | igual | 0,6 |
| 3 | Algunos peruanos indignados protestaron. | igual | 0,3 |
| 4 | Según ellos, Monteagudo mandaba sacar los tesoros de las iglesias, no para salvar a la patria sino para pagar espías y obras inútiles. | igual | 0,8 |
| 5 | En mil ochocientos veintidós lo expulsaron de Lima. | igual | 6 |
| 6 | El método tenía nombre: secuestro. | **nueva o cambiada** | 0,5 |
| 7 | El Estado se quedaba con las haciendas y las casas de los realistas, los españoles y criollos fieles al rey. | **nueva o cambiada** | 0,6 |
| 8 | Se valoraron en unos dos millones de pesos. | **nueva o cambiada** | 3 |
| 9 | La idea era venderlas para llenar la caja. | **nueva o cambiada** | 0,4 |
| 10 | Pero con la economía por los suelos eran difíciles de vender, así que casi no le dejaron dinero al Estado. | **nueva o cambiada** | 0,8 |
| 11 | Con los años, la mayor parte se entregó a oficiales que pedían recompensa por la guerra. | igual | 1 |
| 12 | La cuenta queda así: el dueño perdió su hacienda, el Estado no cobró casi nada, y la tierra terminó en manos de un oficial. | **nueva o cambiada** | 3 |
| 13 | En el episodio anterior, el premio era lo que se llevaba el virrey. | igual | 0,5 |
| 14 | Ahora el premio era una hacienda. | igual | 0,8 |
| 15 | Entre los oficiales premiados estuvo José Rufino Echenique. | igual | 2,5 |
| 16 | Tampoco se salvó la plata que el gobierno de San Martín había juntado. | **nueva o cambiada** | 0,4 |
| 17 | Se la llevó el almirante Thomas Cochrane, el jefe de la flota chilena de la expedición. | **nueva o cambiada** | 0,4 |
| 18 | No le habían pagado, y se cobró por su cuenta. | **nueva o cambiada** | 3 |
| 19 | Quiroz le puso un nombre a todo esto. | igual | 1 |
| 20 | Saqueo patriota. | igual | 2,5 |

Frases de la toma vieja que salen o se reescriben:

- «A los realistas, los españoles y criollos fieles al rey, les confiscaron haciendas y casas que se valoraron en unos dos millones de pesos.»
- «Eran difíciles de vender, así que casi no le dejaron dinero al Estado.»

### s03 · ESC 3 — Lo tomado se vuelve deuda

**Cambia.** Frases: 10 en `narracion.json` → 16 en el v5 (8 iguales, 8 nuevas o cambiadas; 2 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | En mayo de mil ochocientos veinticuatro, el cónsul de Estados Unidos llamó invasores a los que vinieron a proclamar la libertad y la independencia. | igual | 3 |
| 1 | Para entonces mandaba Simón Bolívar. | **nueva o cambiada** | 0,4 |
| 2 | San Martín ya se había ido del Perú, y Bolívar llegó para la campaña final: la que venció al ejército del rey. | **nueva o cambiada** | 0,6 |
| 3 | Siguió el mismo camino. | **nueva o cambiada** | 0,5 |
| 4 | Confiscó los bienes de los que se habían refugiado en la fortaleza del Callao, el último bastión realista. | igual | 0,5 |
| 5 | Y ordenó tomar los adornos de plata de las iglesias para mantener al ejército. | igual | 0,8 |
| 6 | En mil ochocientos veintiséis, con el Estado en extrema penuria y endeudado, el Congreso lo recompensó con más de un millón de pesos. | igual | 6 |
| 7 | Para Quiroz, Bolívar y su mariscal Sucre formaron a la primera generación de caudillos andinos en financiar al ejército con abusos. | igual | 2,5 |
| 8 | Falta ver qué pasó con los que perdieron algo. | **nueva o cambiada** | 0,5 |
| 9 | Al dueño de una casa secuestrada, o al comerciante obligado a prestar, le quedaba un reclamo contra el Estado. | **nueva o cambiada** | 0,5 |
| 10 | A veces le daban un billete del gobierno: un papel que prometía pagar después. | **nueva o cambiada** | 0,6 |
| 11 | El Estado no pagaba, y emitía más billetes sin respaldo. | **nueva o cambiada** | 0,5 |
| 12 | Así perdió el crédito en su propio país: ya nadie quería prestarle. | **nueva o cambiada** | 2 |
| 13 | Quiroz ve ahí el primer ejemplo de una costumbre: tapar el saqueo con más deuda pública. | igual | 0,6 |
| 14 | Esa deuda la terminaría pagando la gente común, y más cara. | igual | 2 |
| 15 | Entonces, lo que se tomó en nombre de la patria no desapareció: se volvió deuda. | igual | 4 → 5 |

Frases de la toma vieja que salen o se reescriben:

- «Bolívar llegó para la campaña final y siguió el mismo camino.»
- «Adentro, el Estado obligaba a los comerciantes a prestarle sin pagarles después, y emitía billetes sin respaldo: así perdió el crédito en su propio país.»

### s04 · ESC 4 — El primer préstamo

**Cambia.** Frases: 11 en `narracion.json` → 16 en el v5 (10 iguales, 6 nuevas o cambiadas; 1 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Sin crédito adentro, quedaba pedir afuera. | **nueva o cambiada** | 0,5 |
| 1 | Volvamos a mil ochocientos veintidós, a Londres. | **nueva o cambiada** | 1,5 |
| 2 | El primer préstamo lo negociaron dos enviados y amigos de San Martín; uno era el médico británico James Paroissien. | igual | 0,6 |
| 3 | El contratista fue un banquero de Londres, Thomas Kinder. | igual | 2,5 |
| 4 | Kinder vendía el préstamo en bonos. | igual | 0,4 |
| 5 | Un bono es un papel de deuda que se compra y se vende, y su precio se cuenta sobre cien. | igual | 1,2 → 0,8 |
| 6 | Quien lo compraba le prestaba al Perú, y el Perú prometía devolverle cien libras, con un interés del seis por ciento al año. | **nueva o cambiada** | 1,5 |
| 7 | El abuso estaba en lo que se entregaba. | **nueva o cambiada** | 0,4 |
| 8 | Por cada bono de cien, al Perú le llegaban setenta y cinco; pero quedaba debiendo las cien completas, al seis por ciento. | **nueva o cambiada** | 2 |
| 9 | Por eso aquel abogado habló de usura: un interés excesivo, mayor que el que la ley permitía. | **nueva o cambiada** | 2,5 |
| 10 | Mientras negociaba con Kinder en nombre del Perú, Paroissien hacía negocios privados con el mismo Kinder. | igual | 0,6 |
| 11 | Quiroz llama a esos tratos impropios e incompatibles con su misión. | igual | 2,5 → 3,5 |
| 12 | El Congreso aprobó el préstamo en mil ochocientos veintitrés, con José de la Riva-Agüero como primer presidente del Perú. | igual | 0,6 |
| 13 | A Riva-Agüero lo acusaron de presionar por una ley que le diera cien mil pesos del préstamo y valiosas tierras del Estado. | igual | 0,5 |
| 14 | Según la acusación, eran para él y para sus socios. | igual | 0,6 |
| 15 | Uno de sus acusadores fue el general La Fuente, el mismo que lo había depuesto. | igual | 4 |

Frases de la toma vieja que salen o se reescriben:

- «Ya desde mil ochocientos veintidós, con el crédito arruinado adentro, se buscaba dinero afuera.»

### s05 · ESC 5 — El segundo préstamo y el impago

**Igual (solo pausas).** Frases: 12 en `narracion.json` → 12 en el v5 (12 iguales, 0 nuevas o cambiadas; 0 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | En enero de mil ochocientos veinticinco se firmó un segundo préstamo, otra vez con Kinder. | igual | 0,5 |
| 1 | Lo contrató, como agente del Perú, el comerciante John Parish Robertson, que cobraba una comisión del dos por ciento. | igual | 3,5 |
| 2 | Kinder no entregó el dinero convenido, y el Estado no pudo cubrir los intereses. | igual | 0,6 |
| 3 | Ahí está la mitad que vimos al principio: la otra mitad se fue en comisiones, gastos e intereses cobrados de entrada. | igual | 0,6 → 3 |
| 4 | Y lo poco que llegó, según Quiroz, se malgastó en pagos exagerados a oficiales del ejército de Bolívar. | igual | 1,2 → 2 |
| 5 | A fines de mil ochocientos veinticinco se desplomó la bolsa de Londres, y en mil ochocientos veintiséis el Perú dejó de pagar. | igual | 0,6 |
| 6 | Ese año, según los diplomáticos peruanos, sus bonos llegaron a caer a treinta: treinta libras por cada cien que prometían. | igual | 3,5 → 4 |
| 7 | Sin sueldo, esos diplomáticos terminaron siendo acreedores del mismo Estado que representaban. | igual | 0,5 |
| 8 | Y según Quiroz, encontraron la forma de enriquecerse con comisiones y tratos impropios. | igual | 4 → 3 |
| 9 | Entonces, quedó en Londres una deuda de cerca de un millón ochocientas mil libras. | igual | 0,5 |
| 10 | Y esa bolsa no volvió a abrirse para el Perú hasta fines de los años cuarenta. | igual | 1 → 2 |
| 11 | ¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla? | igual | 4 |

### s06 · ESC 6 — La plata que se iba por mar

**Cambia.** Frases: 13 en `narracion.json` → 19 en el v5 (11 iguales, 8 nuevas o cambiadas; 2 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Antes de responder, hay que mirar por dónde se iba la plata que sí había. | **nueva o cambiada** | 0,6 |
| 1 | En esos mismos años, la plata y el oro del país salían por mar. | **nueva o cambiada** | 0,6 |
| 2 | El cónsul británico en Lima hizo una cuenta. | igual | 0,4 |
| 3 | Entre mil ochocientos diecinueve y mil ochocientos veinticinco, los barcos de guerra británicos sacaron del Perú veintisiete millones de dólares en plata y oro. | igual | 0,6 |
| 4 | Según Quiroz, una parte salía de contrabando. | igual | 2 → 3 |
| 5 | El contrabando funcionaba así. | **nueva o cambiada** | 0,4 |
| 6 | La plata piña era la plata recién sacada del mineral, todavía sin sellar. | **nueva o cambiada** | 0,4 |
| 7 | Antes de venderse, debía pagarle un impuesto al Estado. | **nueva o cambiada** | 0,6 |
| 8 | Pero el minero podía vendérsela antes a un comerciante. | **nueva o cambiada** | 0,4 |
| 9 | Y si el comerciante la subía a un barco de guerra extranjero, salía del país sin pagar nada. | **nueva o cambiada** | 2,5 |
| 10 | Un comerciante alemán, Heinrich Witt, lo dejó escrito en su diario. | igual | 0,5 |
| 11 | En julio de mil ochocientos veinticinco supervisó un despacho de sesenta mil dólares para la casa inglesa Antony Gibbs. | igual | 0,5 |
| 12 | Habló con el arriero que había traído plata piña desde Arequipa. | **nueva o cambiada** | 0,5 |
| 13 | También conversó con un piloto que se había comprometido a subirla de contrabando a un barco de guerra. | igual | 0,4 |
| 14 | Se hizo esa noche, sin contratiempos. | igual | 2,5 → 6 |
| 15 | En tierra, el contrabando tenía protectores. | igual | 0,5 |
| 16 | El prefecto era la autoridad del gobierno en su departamento. | **nueva o cambiada** | 0,5 |
| 17 | Según un diplomático francés, como prefecto de Arequipa, La Fuente protegía el contrabando y desvió fondos públicos hasta juntar al menos doscientos mil pesos. | igual | 0,6 |
| 18 | Era el mismo La Fuente que había acusado a Riva-Agüero de dilapidar los fondos. | igual | 3 → 4 |
| 19 | Entonces, mientras el Perú dejaba de pagar en Londres, la plata salía por mar, protegida por las autoridades que debían detenerla. | igual | 5 |

Frases de la toma vieja que salen o se reescriben:

- «Antes y después del impago, la plata y el oro del país salían por mar.»
- «Habló con el arriero que había traído plata piña desde Arequipa: plata sin quintar, que no había pagado el impuesto de la quinta parte.»

### s07 · ESC 7 — Un tesoro de excremento

**Igual (solo pausas).** Frases: 13 en `narracion.json` → 13 en el v5 (13 iguales, 0 nuevas o cambiadas; 0 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Lo que iba a pagar la deuda estaba en las islas de la costa: el guano, el excremento de las aves marinas. | igual | 0,6 |
| 1 | Unos experimentos de los años treinta mostraron que era un abono rico en nitrógeno y fósforo, con ventaja sobre otros. | igual | 1,2 → 3 |
| 2 | En noviembre de mil ochocientos cuarenta, el presidente Agustín Gamarra y su ministro de Hacienda, Ramón Castilla, dieron el primer contrato del guano. | igual | 2,5 |
| 3 | Por nueve años, una sola sociedad podría vender en Europa todo el guano que quisiera. | igual | 0,5 |
| 4 | La formaban un capitalista peruano y tres franceses. | igual | 0,5 |
| 5 | El peruano había sido socio de Kinder y de Robertson en Londres. | igual | 2,5 → 5 |
| 6 | A cambio, la sociedad pagó solo noventa mil pesos, en cuotas. | igual | 0,6 |
| 7 | El Estado necesitaba dinero con urgencia, porque se acercaba una guerra con Bolivia. | igual | 2,5 |
| 8 | Según un diplomático de Estados Unidos, en Inglaterra el guano dejaba una ganancia neta de al menos cincuenta por ciento. | igual | 3 |
| 9 | Según Quiroz, fuentes independientes dan fe de sobornos a las más altas autoridades para conseguir estos contratos. | igual | 0,6 |
| 10 | El general Francisco de Vidal recordó en sus memorias el dinero que le ofrecía un agente de esa sociedad. | igual | 0,4 |
| 11 | Si lo hubiera aceptado, escribió, se habría convertido en el mayor millonario de la república. | igual | 1,2 → 2 |
| 12 | Entonces, el Perú por fin tenía con qué pagar, y el primer contrato fue a parar a un antiguo socio del banquero de los préstamos. | igual | 6 |

### s08 · ESC 8 — La década de los adelantos

**Cambia.** Frases: 13 en `narracion.json` → 18 en el v5 (10 iguales, 8 nuevas o cambiadas; 3 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Pero el Estado no esperó a vender el guano para gastarlo. | igual | 0,6 |
| 1 | Siguió siendo el dueño, y encargó la venta a casas comerciales llamadas consignatarias. | igual | 0,5 |
| 2 | El consignatario vendía el guano en el extranjero, cobraba una comisión y le cargaba al Estado los gastos. | **nueva o cambiada** | 0,5 |
| 3 | Además le daba adelantos al gobierno: préstamos a cuenta del guano que todavía no se había vendido. | igual | 1 → 2 |
| 4 | Según Quiroz, esos adelantos llegaron a cobrar hasta el uno por ciento de interés al mes. | igual | 0,5 → 0,4 |
| 5 | Son doce al año: el doble de lo que cobraba el préstamo de Londres. | **nueva o cambiada** | 1,5 |
| 6 | Y las consignaciones iban a casas dispuestas también a sobornar a funcionarios de sucesivos gobiernos. | igual | 1 |
| 7 | Desde mil ochocientos cuarenta y dos, el consignatario más importante fue la casa Gibbs: la misma para la que Witt despachaba plata. | igual | 3 |
| 8 | El que vendía el guano llevaba las cuentas, y además era el prestamista de su cliente. | **nueva o cambiada** | 0,5 |
| 9 | Para Quiroz, así los consignatarios tenían pocos incentivos para ser honestos con las cuentas. | igual | 1 → 0,5 |
| 10 | Y un gobierno que les debía plata tenía pocos motivos para cambiarlos. | **nueva o cambiada** | 2,5 |
| 11 | Un diplomático de Estados Unidos contó cómo fue uno de esos préstamos. | **nueva o cambiada** | 0,4 |
| 12 | El gobierno aceptó que una cuarta parte de lo que dejaba su guano se le pagara con sus propios papeles de deuda. | **nueva o cambiada** | 0,5 |
| 13 | Esos papeles valían en la calle alrededor de la quinta parte de lo que decían. | **nueva o cambiada** | 0,6 |
| 14 | Es decir: de cada cien pesos de guano, veinticinco se le pagaban al Estado con papel que valía unos cinco. | **nueva o cambiada** | 4 |
| 15 | En los años cuarenta, según la investigadora Catalina Vizcarra, el guano le dejó al Estado unos cinco millones y medio de pesos. | igual | 0,4 |
| 16 | La mayor parte llegó como adelantos. | igual | 1,2 |
| 17 | Entonces, el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado. | igual | 6 → 5 |

Frases de la toma vieja que salen o se reescriben:

- «El consignatario vendía el guano en el extranjero y cobraba una comisión.»
- «En uno de esos préstamos, según un diplomático de Estados Unidos, el gobierno aceptó cobrar en papeles de deuda una porción de su guano.»
- «Esos papeles valían alrededor de la quinta parte de lo que decían.»

### s09 · ESC 9 — El arreglo de 1849 y el balance

**Cambia.** Frases: 26 en `narracion.json` → 32 en el v5 (22 iguales, 10 nuevas o cambiadas; 4 de la toma vieja salen o se reescriben).

| # | Frase del v5 | Frente a la toma | Pausa (s) |
|---|---|---|---|
| 0 | Para que Londres volviera a prestar, había que arreglar la deuda vieja. | igual | 1 |
| 1 | Castilla, ya presidente, se lo encargó a dos comisionados peruanos. | igual | 0,4 |
| 2 | El acuerdo se firmó en enero de mil ochocientos cuarenta y nueve. | igual | 0,4 → 1 |
| 3 | El arreglo fue un canje: los bonos viejos, que ya nadie pagaba, se cambiaron por bonos nuevos. | **nueva o cambiada** | 0,5 |
| 4 | A los intereses que el Perú no había pagado en más de veinte años también se les dio su bono. | **nueva o cambiada** | 0,6 |
| 5 | Así, la deuda reconocida llegó a unos tres millones seiscientas mil libras: casi el doble de lo prestado. | **nueva o cambiada** | 0,8 |
| 6 | Y para pagarla se comprometió la mitad de lo que dejara el guano vendido en Gran Bretaña. | **nueva o cambiada** | 3 |
| 7 | Los comisionados tenían que elegir una casa de Londres que hiciera el canje. | **nueva o cambiada** | 0,5 |
| 8 | Primero fueron a la casa Gibbs, y le pidieron para ellos una comisión de medio por ciento de todo el arreglo. | **nueva o cambiada** | 0,6 |
| 9 | Gibbs, según Quiroz, solo habría aceptado pagarla si quedaba justificada ante el gobierno peruano. | **nueva o cambiada** | 1 |
| 10 | Terminaron eligiendo a otra casa, que Quiroz llama de dudoso prestigio. | **nueva o cambiada** | 0,5 |
| 11 | Ese contrato incluía un premio no revelado para ellos. | igual | 0,6 |
| 12 | Además recibieron su comisión en bonos nuevos, y según Quiroz más que duplicaron esa ganancia en poco tiempo. | igual | 5 → 6 |
| 13 | Falta la cuenta que sacó Alfonso Quiroz: lo que costó la corrupción, comparado con lo que gastaba el Estado. | igual | 0,6 |
| 14 | Al final de la colonia, ese costo equivalía a unos cuatro de cada diez pesos del gasto. | igual | 0,6 |
| 15 | En la independencia temprana, por cada diez pesos que gastaba el Estado, equivalía a casi catorce. | igual | 1 |
| 16 | Pasa de diez porque Quiroz cuenta también costos indirectos: el contrabando y la inversión que no llegó. | igual | 1,5 → 3 |
| 17 | Queda la última pregunta: ¿alguien pagó por todo lo anterior? | igual | 1 → 1,5 |
| 18 | Contra Kinder, los diplomáticos peruanos vieron un solo remedio: un juicio en Inglaterra. | igual | 0,4 |
| 19 | Lo llamaron un mal mayor, porque allí los pleitos eran lentos y muy caros. | igual | 1 → 2 |
| 20 | Los contratos de los comisionados se criticaron después, por la sospecha de que ellos mismos se habían beneficiado con el canje. | igual | 1 → 2 |
| 21 | A La Fuente lo sacaron de la vicepresidencia en mil ochocientos treinta y uno, acusado de conspiración y de peculado. | igual | 0,3 |
| 22 | Peculado es robar los fondos públicos que uno tiene a su cargo. | igual | 0,5 |
| 23 | Años después volvió al gobierno, y llegó a ministro de Hacienda. | igual | 4 → 5 |
| 24 | Hubo una excepción. | igual | 0,4 |
| 25 | José de La Mar devolvió a su legítimo dueño la hacienda con que lo premiaron: según Quiroz, una acción correcta que otros líderes ignoraron. | igual | 3 → 4 |
| 26 | Londres quedó arreglado. | igual | 0,5 |
| 27 | Pero adentro seguía la otra pila: lo tomado y lo prestado en nombre de la patria. | igual | 0,5 |
| 28 | Según Quiroz, en general esa deuda no se había reconocido, o se había garantizado con billetes muy depreciados. | igual | 0,8 |
| 29 | Eran reclamos que casi no valían nada. | **nueva o cambiada** | 0,6 |
| 30 | En marzo de mil ochocientos cincuenta, una ley abrió el camino para pagarlos. | **nueva o cambiada** | 6 |
| 31 | Próximo episodio: La deuda defraudada. | igual | 0,8 |

Frases de la toma vieja que salen o se reescriben:

- «A los dueños de los bonos les tocaría la mitad de lo que dejara el guano vendido en Gran Bretaña.»
- «Con los intereses atrasados, la deuda reconocida llegó a unos tres millones seiscientas mil libras: casi el doble de lo prestado.»
- «Para canjear los bonos viejos, los comisionados eligieron una casa de Londres que Quiroz llama de dudoso prestigio.»
- «Esa deuda también se iba a pagar con el guano.»


## Estado después del A3 (2 de diciembre de 2026)

Las ocho escenas se regeneraron (`eleven_v4`, voz `sku3dGbfu1taqEDqvHsQ`, una toma por escena; s03 en dos tramos por el silencio y s09 con «Próximo episodio» conservada), **ya con los recortes de la fe** (`revision_manuscrito_v5_fe.md`, §6), así que la cuenta de frases de arriba cambia: s01 20 (sale «La de adentro venía de lejos.»), s03 15 (sale la frase de Sucre; el silencio pasa a la frase 13), s08 16 (sale el párrafo de Vizcarra) y s09 30 (salen «Lo llamaron un mal mayor…» y «Los contratos de los comisionados se criticaron después…»; el corte antes de «Próximo episodio» es la frase 28). Total: 2475 palabras. s05 y s07 conservan su toma; sus pausas nuevas van en `respiros_montaje`. Medidas, cotejo con dos transcriptores y lo que queda para el oído de Gerson: `revision_A3_2026-12-02.md`, §1.
