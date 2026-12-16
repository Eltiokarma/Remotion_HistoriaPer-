# Voz de sh03 V3

Esta es la voz del guion aprobado por Karma el 2026-12-12 (`../voz_trabajo.txt`). La generó la silla VOZ ese mismo día.

Karma aprobó la voz con dos correcciones, aplicadas el mismo día (ver «Corrección de Karma» más abajo); lo demás no se tocó.

- **Voz:** «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`).
- **Modelo:** `eleven_v4`, con el ajuste B: stability 0.35, similarity_boost 0.8, style 0.35, `language_code` es.
- **Tramos:** nueve. Uno por párrafo, el golpe aparte como en V1, y el párrafo 7 partido en dos (T7a y T7b) por la corrección.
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

- **Duración:** 179,30 s, es decir **2:59** (antes de la corrección, 176,43 s). Se esperaban unos 2:40, y la voz habla más despacio que el cálculo: 5,72 sílabas por segundo de habla en promedio, contra las 6,57 de V1 que se usaron para estimar.
- **Nivel:** −16,0 LUFS integrados, LRA de 3,8 LU y pico real de −2,4 dBTP. Para llegar al nivel sin pasar de −1 dBTP hizo falta un limitador: la ganancia fue de +8,3 dB y el limitador trabaja a −2,2 dBFS.
- **Peso:** 2,87 MB. No entra en 2 MB a 128 kb/s, porque dura 179 s; para pesar 2 MB habría que bajar a unos 90 kb/s, por debajo del rango de la regla. Se dejó en 128 kb/s.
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
| tras «llegar a Lima» (corte T7a → T7b, sin marca) | — (se puso 0,5) | 0,512 | 0,56 |
| tras «al Perú» (antes de «¿Era corrupto?») | 0,8 | 0,813 | 0,90 |
| tras «le dieron» (antes de «Por tan solo», pedido de Karma) | 0,9 | 0,913 | 0,94 |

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
| P7 (1812, Villavicencio, cierre) | 3,23 | 5,90 |

**El golpe frente al promedio del resto** (3,12 pal/s y 5,72 síl/s):

- En palabras por segundo es un 14,4 % más lento.
- En sílabas por segundo va igual (+0,1 %).
- Frente a las tres frases que lo preceden («En una…», «En la otra…», «La segunda era más corta», de 5,8 a 6,6 síl/s) es claramente más lento.
- Tiene un corte propio de 0,34 s después de «diferencia». En V1 el golpe iba un 5 % *más rápido* que el resto.

### Tomas

En total hubo 17 tomas, y dos de las tres del golpe fueron pruebas de `speed`. Ningún tramo pasó de tres. Las mediciones son de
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
| T7 | 3 | t1, solo hasta «Lima.» (T7a) |
| T7b (desde «Cayó enfermo») | 3 | t2 |

## Lo que no convenció

- **`speed` no hace nada en `eleven_v4`** (medido). El golpe con speed 1.0, 0.85 y 0.7 dura lo mismo: 2,6 s de habla y entre 5,7 y 5,8 síl/s. T7 con 0.92 tampoco cambió. El freno del golpe lo da solo `[slow]`, y en sílabas es poco.
- **«Murió en el viaje, antes de llegar a Lima.»** sigue a 6,9 síl/s (medido). Es de T7a, la parte que no se regeneró.
- **«Pagar por ese cargo tenía su lógica»**, en el puente, va a 6,6 síl/s (medido): algo rápido, aunque menos que en la primera toma (6,9). «Era un cargo que se podía conseguir de más de una forma» va a 6,9.
- **T7b lleva `[slow]` agregado** en «Cayó enfermo…» y en «¿Era corrupto?». Sin esa etiqueta, la toma 1 seguía a 6,55 y 6,76 síl/s. Las palabras son las del guion.
- **«¿Era corrupto?» quedó a 6,41 síl/s**, un poco por encima de la meta de 5,8–6,2 (medido). Es una frase de 0,78 s, así que un error de ±0,02 s en los bordes de Scribe la mueve unas ±0,17 síl/s. La toma 3 la estiraba a 4,39.
- **Las preguntas** («¿…el virreinato?», «¿Era corrupto?») terminan subiendo de tono, según una estimación gruesa de la fundamental (inferido). Que `[curious]` y `[thoughtful]` suenen naturales **no lo comprobó nadie escuchando**: falta que lo oiga una persona.
- **Las respiraciones** que hubiera en las pausas largas se reemplazaron por el aire de la toma, porque cada pausa se midió como silencio por energía. Dentro de los párrafos, las respiraciones quedan.

## Corrección de Karma (2026-12-12)

**Punto 2: el final que se aceleraba.** El párrafo 7 se partió antes de «Cayó enfermo en Acapulco».

- **T7a** es la toma de antes, recortada hasta «…antes de llegar a Lima.».
- **T7b** se regeneró con `previous_text` igual al texto de T7a. Se hicieron tres tomas y se eligió la segunda.
- Entre los dos tramos quedan 0,5 s de aire.

Ritmo medido en el MP3 final, antes y después:

| Frase | Antes (síl/s) | Después (síl/s) |
|---|---|---|
| Cayó enfermo en Acapulco, mientras esperaba el barco al Perú. | 7,53 | **5,67** |
| ¿Era corrupto? | 7,14 | **6,41** |
| No alcanzó a gobernar, así que no se le conoce ningún robo. | 6,91 | 5,80 |
| Lo único seguro es lo que pagó y el título que le dieron. | 6,25 | 5,71 |
| Por tan solo doscientos cincuenta mil pesos. | 5,16 | 4,78 |

**Punto 4: aire antes de «Por tan solo».** Hay 0,9 s de aire de la propia toma entre «…le dieron.» y «Por tan solo». El silencio medido es de 0,913 s, y de palabra a palabra, 0,94 s. Antes la voz dejaba 0,38 s.
