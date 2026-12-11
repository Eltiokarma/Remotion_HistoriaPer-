# Prototipos de voz para los shorts: «Joder Jolines» o «Narrador Historia Puno»

Este es un encargo de Karma (2026-12-11). Pidió prototipos con las dos voces para elegir. Lo hizo la silla de sonido, con
`audiovision` y `audiovision-2`. No se commiteó nada con git.

**Nadie escuchó estas tomas todavía.** Todo lo que sigue es medido. Elegir la voz es trabajo del oído de Karma.

## Archivos

| Toma | Voz | Ajuste | MP3 (160 kb/s) | MP4 para el celular (540 × 960) |
|---|---|---|---|---|
| J-A | Joder Jolines | A | `jolines_a.mp3` | `jolines_a.mp4` |
| J-B | Joder Jolines | B | `jolines_b.mp3` | `jolines_b.mp4` |
| N-A | Narrador Historia Puno | A | `narrador_a.mp3` | `narrador_a.mp4` |
| N-B | Narrador Historia Puno | B | `narrador_b.mp3` | `narrador_b.mp4` |

- `mediciones.json` guarda todas las medidas, las pausas y la transcripción.
- Los MP4 son una pantalla de papel liso con el nombre de la voz.
- Si se conservan, van a R2 con su manifiesto.

## El texto

Es el mismo en las cuatro tomas. Se adaptó de `guiones/v3/S06.md` con frases del banco `ep1·s05`: f1, f16, f17, f18 y f20.
Está ordenado como un short: gancho, dato y golpe.

> [calm] [serious] El rey perdía dos veces en su propia mina. El mercurio era un monopolio de la Corona. Pero, según Ulloa, los mineros de Huancavelica lo vendían por su cuenta. Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto. Y esa piña sin quintar era el medio preferido para pagar el contrabando. Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía.

**Rigor.** Lo de vender por su cuenta sigue atribuido a Ulloa, y la plata desviada y el contrabando, a Quiroz, como en el
guion v3. Los cambios son tres:
- se abrevió f1: se quitó «solo el rey podía comprarlo y repartirlo»;
- se resumió f16: «lo vendían por su cuenta» en lugar de «vendían mercurio por su cuenta a particulares, en vez de entregarlo al almacén del rey»;
- se cambió el comienzo de f18: «Y esa piña» en lugar de «Y una piña».

Ninguno cambia el sentido.

## Cómo se generó

- **API:** `POST /v1/text-to-speech/{voz}` con `eleven_v4`, `language_code: es`, salida `mp3_44100_192`. Una toma por cada
  combinación, sin cortes ni empalmes, igual que hace `scripts/narracion.py`.
- **Voces:**
  - `sku3dGbfu1taqEDqvHsQ`, «Joder Jolines», clon de Gerson (`historia/CLAUDE.md` §1.1·1).
  - `BcI5qnQ6UpDt3HmW9BG7`, «Narrador Historia Puno», voz diseñada (`docs/RUTINA_ELEVENLABS.md`).
- **Mismo modelo para las dos.** La rutina dice v3 para Narrador. Usé el mismo modelo para que entre las tomas solo cambie
  la voz.
- **Ajustes:**
  - A: `stability 0.65`, `similarity_boost 0.8`. Son los de `narracion.json` del Ep. 1.
  - B: `stability 0.35`, `similarity_boost 0.8`, `style 0.35`. Pide más variación y más actuación.
- **Normalización:** una ganancia lineal hasta −16 LUFS y un limitador de picos (`alimiter`, techo −2,5 dBFS).
- **Cotejo:** transcripción con faster-whisper `small` en CPU y comparación palabra por palabra contra el texto, con
  `difflib` sobre palabras normalizadas.

## Mediciones

| Toma | Duración | LUFS | Pico | LRA | Palabras/s (todo) | Palabras/s (golpe) | Pausa antes del golpe | F0 mediana (p10–p90) | F0 del golpe frente al resto | Cotejo |
|---|---|---|---|---|---|---|---|---|---|---|
| J-A | 26,44 s | −16,1 | −2,6 dBFS | 2,5 LU | 2,98 | 3,50 | 0,54 s | 117 Hz (98–144) | +0,2 st | 100 % |
| J-B | 26,28 s | −16,1 | −2,8 dBFS | 2,5 LU | 2,99 | 3,43 | 0,52 s | 119 Hz (99–151) | −0,1 st | 100 % |
| N-A | 25,31 s | −16,0 | −2,9 dBFS | 2,0 LU | 3,11 | 3,54 | 0,50 s | 117 Hz (91–152) | −1,0 st | 100 % |
| N-B | 25,47 s | −16,0 | −2,9 dBFS | 2,2 LU | 3,09 | 3,63 | 0,54 s | 117 Hz (90–155) | −0,4 st | 100 % |

**Cómo se midió cada columna:**
- **Pico:** el que mide `ebur128` en el MP3 final.
- **Golpe:** la frase «Así el rey perdía dos veces…».
- **F0:** la altura de la voz, medida con autocorrelación propia en los tramos con voz. Es aproximada.
- **st:** semitonos.
- **Los MP4** miden −16,0 / −16,1 LUFS, lo mismo que sus MP3.

## Lo que dicen los números (escucha técnica, sin oír)

1. **El texto sale entero en las cuatro.**
   - Whisper transcribe exactamente lo que dice el guion, incluidos Huancavelica, Ulloa y Quiroz.
   - No hay palabras de más ni de menos.
   - Se pronuncia bien en el sentido de que se entiende; si el acento es el correcto, eso lo dice el oído.
2. **Jolines sale 4 dB más bajo y con más picos.**
   - Llega a −22 LUFS, contra −18 de Narrador, y necesitó 7,4–7,7 dB de ganancia.
   - El limitador recortó unos 5 dB de picos en Jolines y unos 4 dB en Narrador.
   - Hay que oír si las consonantes de Jolines (p, t, «quinto») quedaron aplastadas.
3. **Narrador habla un 4 % más rápido**: 3,1 contra 3,0 palabras por segundo, y dura 1 s menos.
   - Su melodía es más amplia: unos 9 semitonos entre p10 y p90, contra 7–7,5 de Jolines.
   - Jolines es más parejo y más plano.
   - La altura media de las dos es la misma, unos 117 Hz.
4. **Las cuatro tomas aceleran en el golpe**, de 3,0 a 3,5 palabras por segundo. La pausa antes de «Así» es igual en todas,
   alrededor de 0,5 s.
   - Es el contrario de lo que pide un golpe: lo importante va más lento y más pesado (`historia/CLAUDE.md` §4·9).
   - Un silencio funciona si hay expectativa antes [Chion, cap. 6], y 0,5 s no la construye.
   - Pasa con las dos voces, así que no decide entre ellas. Se arregla con un corte de toma o un respiro escrito antes del golpe.
5. **Cansancio en el golpe.**
   - N-A baja un semitono en el golpe y Jolines no baja.
   - Esa caída puede oírse como un cierre que asienta o como una voz cansada. Lo decide el oído.
6. **Los ajustes A y B casi no se distinguen en los números.** Cambian la melodía apenas. Si Karma no oye diferencia entre A
   y B, no conviene gastar en más variantes: lo que decide es la voz (BF45: revisar más no es revisar mejor).

## Qué escuchar (Karma)

**Cómo:** en el celular, con los MP4, sin mirar la pantalla. Escuchar en orden J-A, N-A, J-B, N-B y otra vez al revés,
porque la primera toma que se oye tiende a quedar como referencia.

1. **Registro:** ¿cuál suena a alguien que cuenta, y cuál a alguien que lee?
2. **Acento:** ¿cuál suena peruano, y del altiplano? ¿Cómo dicen Huancavelica, Ulloa y piña?
3. **Ritmo:** ¿alguna se atropella? ¿En cuál se entiende «el quinto» la primera vez?
4. **Respiración:** ¿hay aire entre frases, o se pegan? (Las pausas miden 0,3–0,7 s.)
5. **El golpe:** «Así el rey perdía dos veces», ¿pesa o se escapa? ¿Alguna suena cansada?
6. **Con imagen:** en los MP4 la pantalla está quieta. Lo que la voz no sostiene sin imagen tampoco lo sostendrá con ella
   (prueba de `historia/CLAUDE.md` §13).

Una pregunta para cerrar: **¿cuál de las cuatro querrías oír en 9 shorts seguidos?**
