# Voz de sh03 V3

Esta es la voz del guion aprobado por Karma el 2026-12-12 (`../voz_trabajo.txt`). La generó la silla VOZ ese mismo día.

- **Voz:** «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`).
- **Modelo:** `eleven_v4`, con el ajuste B: stability 0.35, similarity_boost 0.8, style 0.35, `language_code` es.
- **Tramos:** ocho, uno por párrafo, y el golpe aparte, como en V1.
- **Continuidad:** cada tramo lleva `previous_text` y `next_text`.

Los textos exactos, todas las tomas y el montaje están en `generacion.json`.

| Archivo | Qué es |
|---|---|
| `sh03_v3_voz.mp3` | La voz montada, mono, a 128 kb/s |
| `palabras.json` | Scribe (`scribe_v1`) sobre el MP3 final, en el formato de V1 |
| `tiempos.json` | Frases con su inicio, fin y ritmo; las pausas; el ritmo por párrafo; los hits del golpe |
| `cotejo.json` | Comparación palabra por palabra con el guion, más el nivel |
| `generacion.json` | Pedido de cada toma, cuál se eligió y por qué, y el montaje |

## Mediciones

Medido con ffmpeg `ebur128` y `silencedetect` sobre el MP3 final, y con Scribe:

- **Duración:** 176,43 s, es decir **2:56**. Se esperaban unos 2:40, y la voz habla más despacio que el cálculo: 5,81 sílabas por segundo de habla en promedio, contra las 6,57 de V1 que se usaron para estimar.
- **Nivel:** −16,0 LUFS integrados, LRA de 3,5 LU y pico real de −2,4 dBTP. Para llegar al nivel sin pasar de −1 dBTP hizo falta un limitador: la ganancia fue de +8,3 dB y el limitador trabaja a −2,2 dBFS.
- **Peso:** 2,82 MB. No entra en 2 MB a 128 kb/s, porque dura 176 s; para pesar 2 MB habría que bajar a unos 90 kb/s, por debajo del rango de la regla. Se dejó en 128 kb/s.
- **Cotejo:** 467 de 467 palabras, el **100 %**, sin diferencias. Scribe no marcó eventos de audio, como carraspeos o risas. Villavicencio, Castelfuerte, revisita, Acapulco y las cifras salen bien transcritos.

### Pausas

Silencio real medido con `silencedetect` a −50 dB:

| Pausa | Objetivo | Silencio medido | De palabra a palabra |
|---|---|---|---|
| tras «de abajo» | 1,5 | 1,519 | 1,56 |
| tras «una forma» | 1,5 | 1,513 | 1,62 |
| tras «un libro» (antes de «Pero en el camino») | 0,8 | 0,808 | 0,84 |
| tras «una parte» (cambio de párrafo, sin marca) | — (se puso 0,7) | 0,709 | 0,76 |
| tras «su provincia» | 1,0 | 1,012 | 1,08 |
| tras «la fuerza» | 1,0 | 1,011 | 1,08 |
| tras «más corta» (la normal antes del golpe) | ~0,5 | 0,509 | 0,60 |
| **[SILENCIO 1.6] tras el golpe** | **1,6** | **1,615** | 1,76 |
| tras «al Perú» (antes de «¿Era corrupto?») | 0,8 | 0,811 | 0,82 |

Las pausas cortas entre frases quedan como las dijo la voz, entre 0,4 y 0,7 s de palabra a palabra.

### Ritmo por párrafo

En palabras por segundo de habla, contando de la primera a la última palabra de cada frase:

| Párrafo | pal/s | síl/s |
|---|---|---|
| P1 (apertura y puente) | 2,96 | 5,92 |
| P2 (virrey) | 3,47 | 6,07 |
| P3 (corregidor, tributo, «Pero en el camino») | 3,11 | 5,66 |
| P4 (venta del corregimiento) | 3,00 | 5,72 |
| P5 (exentos, fuerza) | 3,19 | 5,49 |
| P6 (revisita, dos cuentas) | 2,98 | 5,51 |
| **Golpe** | **2,67** | **5,73** |
| P7 (1812, Villavicencio, cierre) | 3,42 | 6,25 |

**El golpe frente al promedio del resto** (3,16 pal/s y 5,81 síl/s):

- En palabras por segundo es un 15,6 % más lento.
- En sílabas por segundo, solo un 1,3 % más lento.
- Frente a las tres frases que lo preceden («En una…», «En la otra…», «La segunda era más corta», de 5,8 a 6,6 síl/s) es claramente más lento.
- Tiene un corte propio de 0,34 s después de «diferencia». En V1 el golpe iba un 5 % *más rápido* que el resto.

### Tomas

En total hubo 14 tomas, y dos de las tres del golpe fueron pruebas de `speed`. Ningún tramo pasó de tres. Las mediciones son de
este contenedor (la sesión en la nube), con ffmpeg y Scribe.

| Tramo | Tomas | Elegida |
|---|---|---|
| T1 | 2 | t2 |
| T2 | 2 | t2 |
| T3 | 1 | t1 |
| T4 | 1 | t1 |
| T5 | 1 | t1 |
| T6 | 1 | t1 |
| Golpe | 3 | t1 |
| T7 | 3 | t1 |

## Lo que no convenció

- **`speed` no hace nada en `eleven_v4`** (medido). El golpe con speed 1.0, 0.85 y 0.7 dura lo mismo: 2,6 s de habla y entre 5,7 y 5,8 síl/s. T7 con 0.92 tampoco cambió. El freno del golpe lo da solo `[slow]`, y en sílabas es poco.
- **T7 se acelera** en el tramo de la muerte de Villavicencio (medido): «Cayó enfermo en Acapulco…» va a 7,5 síl/s y «¿Era corrupto?» a 7,1, contra un promedio de 5,8. Las tres tomas aceleran igual. Si molesta al oído, lo siguiente sería cortar T7 en dos tramos, en «Murió en el viaje» o en la pausa de 0,8, y no hacer una cuarta toma entera.
- **«Pagar por ese cargo tenía su lógica»**, en el puente, va a 6,6 síl/s (medido): algo rápido, aunque menos que en la primera toma (6,9). «Era un cargo que se podía conseguir de más de una forma» va a 6,9.
- **«…el título que le dieron. Por tan solo…»:** la voz deja solo 0,38 s entre las dos frases y Scribe las une con una coma (medido). Puede sonar como una sola frase, y el guion pone la nota de música entre ambas.
- **Las preguntas** («¿…el virreinato?», «¿Era corrupto?») terminan subiendo de tono, según una estimación gruesa de la fundamental (inferido). Que `[curious]` y `[thoughtful]` suenen naturales **no lo comprobó nadie escuchando**: falta que lo oiga una persona.
- **Las respiraciones** que hubiera en las pausas largas se reemplazaron por el aire de la toma, porque cada pausa se midió como silencio por energía. Dentro de los párrafos, las respiraciones quedan.
