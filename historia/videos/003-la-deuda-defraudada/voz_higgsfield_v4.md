# La deuda defraudada · Grabación y cotejo de la voz v4

Bloque D del episodio 3 · 3 de diciembre de 2026

**Ocho escenas, 2.283 palabras y 212 frases.** Las ocho pistas duran 15:22 en total con las pausas del guion. Cada MP3 contiene una interpretación continua de la escena entera. Se conservaron 53 pausas escritas. En la escena de Novoa se oyen dos segundos de silencio después de «Por novecientos cuarenta y ocho mil quinientos pesos en vales».

Se usó el clon de Gerson aprobado para los episodios 3 y 4, **Gerson prueba (de la toma s02 del Ep. 2)**, con el nombre de producción **Joder Jolines**. La grabación se hizo en Higgsfield con Text to Speech V2 y su motor MiniMax. En la lectura de la voz se omitieron los títulos, los rótulos y las marcas de dirección. [Guion v4](guion-v4.md) · [Configuración de la voz y frases](narracion.json)

## Las ocho pistas

| Escena | Palabras | Duración | LUFS integrados | Pico real (dBTP) | F0 al entrar y al salir (Hz) | Salto desde la anterior (semitonos) | Toma |
|---|---:|---:|---:|---:|---:|---:|---:|
| [s00 · Una deuda que casi se quintuplicó](../../public/videos/003-la-deuda-defraudada/voz/s00.mp3) | 105 | 0:42 | −16,02 | −1,92 | 118,5 → 116,5 | — | 1 |
| [s01 · Cuándo vale algo un reclamo](../../public/videos/003-la-deuda-defraudada/voz/s01.mp3) | 437 | 2:51 | −16,01 | −1,95 | 110,0 → 126,3 | −1,00 | 1 |
| [s02 · Las dos decisiones que dejó abiertas la ley](../../public/videos/003-la-deuda-defraudada/voz/s02.mp3) | 273 | 1:53 | −16,01 | −2,01 | 127,8 → 112,5 | 0,20 | 1 |
| [s03 · El expediente de Ignacia Novoa](../../public/videos/003-la-deuda-defraudada/voz/s03.mp3) | 301 | 2:05 | −16,02 | −1,98 | 119,6 → 125,6 | 1,05 | 2 |
| [s04 · Dos cartas al ministro](../../public/videos/003-la-deuda-defraudada/voz/s04.mp3) | 372 | 2:32 | −16,02 | −1,67 | 111,9 → 108,1 | −2,00 | 4 |
| [s05 · Cuánto se reconoció y a quién fue a parar](../../public/videos/003-la-deuda-defraudada/voz/s05.mp3) | 293 | 1:59 | −16,01 | −1,97 | 119,2 → 114,5 | 1,70 | 3 |
| [s06 · La defensa de Echenique](../../public/videos/003-la-deuda-defraudada/voz/s06.mp3) | 303 | 2:02 | −16,01 | −1,93 | 113,5 → 115,8 | −0,15 | 1 |
| [s07 · Quién lo contó y hacia dónde fueron los vales](../../public/videos/003-la-deuda-defraudada/voz/s07.mp3) | 199 | 1:17 | −16,03 | −1,95 | 113,8 → 110,0 | −0,30 | 1 |

**Empalmes.** El máximo absoluto fue de 2,00 semitonos entre las escenas 3 y 4. Se midió el MP3 terminado con el criterio del episodio 2. Se detectó el primer y el último grupo de voz, se unieron los intervalos separados por menos de 0,35 s y se tomó la mediana de la frecuencia fundamental de los cuadros sonoros con pYIN entre 65 y 300 Hz. El salto con signo resulta de multiplicar por 12 el logaritmo en base 2 de la frecuencia de entrada dividida por la frecuencia de salida anterior. [Método de referencia](../002-saqueo-patriota/medir_tono.py)

## Comprobación de las palabras

Se transcribieron en español las tomas brutas y los MP3 finales con Whisper large-v3-turbo en local, sin darle el guion ni una lista de nombres al transcriptor. Se cotejaron las palabras en orden. Para cada cifra devuelta en dígitos se comprobó su lectura en letras. En el reclamo de Novoa, un segundo pase sin dígitos confirmó expresamente «quinientas personas esclavizadas». Quirós y Cos se registraron como grafías del transcriptor para los apellidos Quiroz y Coz. El cotejo conserva los textos que devolvieron ambos pases y las incidencias resueltas en cada escena. [Transcripciones y cotejo](cotejo_voz_v4.json) · [Tiempos medidos de las 212 frases](narracion_tiempos.json)

La tabla de cotejo recoge las 2.283 palabras del guion junto a la forma que escribió el reconocedor y su intervalo en el MP3. Una cifra escrita en un solo grupo puede abarcar varias palabras de voz. Los MP3 se codificaron en mono a 44,1 kHz y 128 kb/s. La sonoridad integrada y el pico real se volvieron a medir después de la codificación. Se amplió el aire entre frases donde lo pedía el guion. Para comprobar la continuidad de las palabras se comparó la señal de las 212 frases con su toma bruta, compensando únicamente ese aire y el cambio de nivel.

## Tomas repetidas

Se produjeron 14 tomas completas. Las cotizaciones de Higgsfield sumaron 79,05 créditos. Las ocho elegidas figuran en la tabla anterior.

| Toma descartada | Qué motivó una lectura nueva |
|---|---|
| s03-t01 | En la frase dirigida a Elías, la transcripción completa y el pasaje aislado devolvieron «el presidente Chenique». Se repitió la escena para distinguir Echenique. |
| s04-t01 | La lectura libre y el pasaje aislado dieron «le pedí al ministro». El guion atribuye la acción a La Fuente y dice «le pedía». |
| s04-t02 | Dos transcriptores devolvieron «de Chenique» en la enumeración de las influencias sobre los coroneles. |
| s04-t03 | Dos transcriptores devolvieron «lo sitúa» al hablar de los tres coroneles. La voz escrita dice «los sitúa». |
| s05-t01 | En la lectura completa y en el pasaje aislado se registró «Con esas pistas se estimó». El sujeto de «estimó» es Quiroz. |
| s05-t02 | Las palabras pasaron el cotejo. En los MP3 terminados, el cierre de la escena 4 quedó en 108,061 Hz y la entrada de esta toma en 121,997 Hz. El salto de +2,10 semitonos superó el límite y se repitió la escena 5. |

**[VERIFICAR] Uso comercial.** Gerson aprobó el uso de su clon en los episodios 3 y 4. Antes de publicar el video hay que comprobar las condiciones comerciales de la voz generada en Higgsfield con el motor MiniMax. Al publicar en YouTube corresponde identificar la narración como voz generada en la descripción del video. [Fuentes del episodio](fuentes.md#bloque-d-v4)
