# Prototipos de voz para los shorts: «Joder Jolines», «Jolines Narrador» y «Narrador Historia Puno»

> **Elegida por Karma el 2026-12-11: «Joder Jolines», toma B** (`stability 0.35`, `similarity_boost 0.8`, `style 0.35`,
> `eleven_v4`). Es la voz de toda la serie de shorts. Las demás tomas quedan como referencia.

Este es un encargo de Karma (2026-12-11). Pidió prototipos para elegir la voz. Lo hizo la silla de sonido, con
`audiovision` y `audiovision-2`. No se commiteó nada con git.

- **Primera tanda:** Joder Jolines y Narrador Historia Puno.
- **Segunda tanda, el mismo día:** Jolines Narrador.
- **«Narrador Historia Puno» queda descartada.** Karma la descartó el 2026-12-11 porque suena «muy robótico». Sus tomas se
  dejan como referencia.

**Nadie del equipo escuchó estas tomas.** Todo lo que sigue es medido. Elegir la voz es trabajo del oído de Karma.

## Archivos

| Toma | Voz | Estado | Ajuste | MP3 (160 kb/s) | MP4 para el celular (540 × 960) |
|---|---|---|---|---|---|
| J-A | Joder Jolines | en prueba | A | `jolines_a.mp3` | `jolines_a.mp4` |
| J-B | Joder Jolines | en prueba | B | `jolines_b.mp3` | `jolines_b.mp4` |
| JN-A | Jolines Narrador | en prueba | A | `jolines_narrador_a.mp3` | `jolines_narrador_a.mp4` |
| JN-B | Jolines Narrador | en prueba | B | `jolines_narrador_b.mp3` | `jolines_narrador_b.mp4` |
| N-A | Narrador Historia Puno | **descartada** (Karma, 2026-12-11) | A | `narrador_a.mp3` | `narrador_a.mp4` |
| N-B | Narrador Historia Puno | **descartada** (Karma, 2026-12-11) | B | `narrador_b.mp3` | `narrador_b.mp4` |

- `mediciones.json` guarda todas las medidas, las pausas y la transcripción de cada toma.
- Los MP4 son una pantalla de papel liso con el nombre de la voz.
- El `.gitignore` de esta carpeta excluye los MP4. Si se conservan, van a R2 con su manifiesto.

## El texto

Es el mismo en todas las tomas, palabra por palabra. Se adaptó de `guiones/v3/S06.md` con frases del banco `ep1·s05`:
f1, f16, f17, f18 y f20. Está ordenado como un short: gancho, dato y golpe.

> [calm] [serious] El rey perdía dos veces en su propia mina. El mercurio era un monopolio de la Corona. Pero, según Ulloa, los mineros de Huancavelica lo vendían por su cuenta. Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto. Y esa piña sin quintar era el medio preferido para pagar el contrabando. Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía.

**Rigor.** Lo de vender por su cuenta sigue atribuido a Ulloa, y la plata desviada y el contrabando, a Quiroz, como en el
guion v3. Los cambios son tres:
- se abrevió f1: se quitó «solo el rey podía comprarlo y repartirlo»;
- se resumió f16: «lo vendían por su cuenta»;
- se cambió el comienzo de f18: «Y esa piña» en lugar de «Y una piña».

Ninguno cambia el sentido.

## Cómo se generó

- **API:** `POST /v1/text-to-speech/{voz}` con `eleven_v4`, `language_code: es`, salida `mp3_44100_192`. Una toma por
  combinación, sin cortes ni empalmes, igual que hace `scripts/narracion.py`.
- **`eleven_v4` funcionó con las tres voces:** respondió 200 en todas. No hizo falta `eleven_v3`.
- **Voces:**
  - `sku3dGbfu1taqEDqvHsQ`: «Joder Jolines», clon de Gerson (`historia/CLAUDE.md` §1.1·1).
  - `av1odf4UIbxJzIjdpKwr`: «Jolines Narrador». El id lo dio Karma.
  - `BcI5qnQ6UpDt3HmW9BG7`: «Narrador Historia Puno», voz diseñada (`docs/RUTINA_ELEVENLABS.md`). Descartada.
- **Ajustes:**
  - A: `stability 0.65`, `similarity_boost 0.8` (los de `narracion.json` del Ep. 1).
  - B: `stability 0.35`, `similarity_boost 0.8`, `style 0.35` (más variación).
- **Normalización:** ganancia lineal hasta −16 LUFS y un limitador de picos (`alimiter`, techo −2,5 dBFS).
- **Cotejo:** transcripción con faster-whisper `small` y comparación palabra por palabra contra el texto.

## Mediciones

| Toma | Duración | LUFS | Pico | LRA | Ganancia aplicada | Picos recortados por el limitador | Palabras/s (todo) | Palabras/s (golpe) | Aceleración en el golpe | Pausa antes de «Así» | F0 mediana (p10–p90) | F0 del golpe frente al resto | Piso de ruido (p5) | Cotejo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| J-A | 26,44 s | −16,1 | −2,6 dBFS | 2,5 LU | +7,4 dB | ≈ 5 dB | 2,98 | 3,50 | +17 % | 0,54 s | 117 Hz (98–144) | +0,2 st | −72 dBFS | 100 % |
| J-B | 26,28 s | −16,1 | −2,8 dBFS | 2,5 LU | +7,7 dB | ≈ 5 dB | 2,99 | 3,43 | +15 % | 0,52 s | 119 Hz (99–151) | −0,1 st | −73 dBFS | 100 % |
| **JN-A** | 28,53 s | −16,1 | −2,5 dBFS | 2,6 LU | **+11,1 dB** | **≈ 7,4 dB** | 2,75 | 3,18 | +16 % | **0,64 s** | 108 Hz (83–138) | −1,7 st | −65 dBFS | 100 % |
| **JN-B** | 28,84 s | −16,1 | −2,5 dBFS | 3,0 LU | **+10,8 dB** | **≈ 6,7 dB** | 2,73 | 3,09 | +13 % | **0,72 s** | 107 Hz (85–140) | −1,4 st | −66 dBFS | 100 % |
| N-A *(descartada)* | 25,31 s | −16,0 | −2,9 dBFS | 2,0 LU | +2,7 dB | ≈ 4 dB | 3,11 | 3,54 | +14 % | 0,50 s | 117 Hz (91–152) | −1,0 st | — | 100 % |
| N-B *(descartada)* | 25,47 s | −16,0 | −2,9 dBFS | 2,2 LU | +2,6 dB | ≈ 4 dB | 3,09 | 3,63 | +17 % | 0,54 s | 117 Hz (90–155) | −0,4 st | — | 100 % |

**Cómo se midió cada columna:**
- **Golpe:** la frase «Así el rey perdía dos veces…».
- **Picos recortados:** el pico de la toma cruda más la ganancia, menos el pico final.
- **F0:** la altura de la voz, medida con autocorrelación propia. Es aproximada.
- **Piso de ruido:** el percentil 5 del RMS en ventanas de 20 ms. Incluye respiraciones y aire.
- **Los MP4** de Jolines Narrador miden −16,1 LUFS, igual que sus MP3.

## Jolines Narrador contra Joder Jolines (escucha técnica, sin oír)

1. **También acelera en el golpe**, igual que las demás voces.
   - Jolines Narrador pasa de 2,7 a 3,1–3,2 palabras por segundo: +13 a +16 %. Joder Jolines acelera +15 a +17 %.
   - Es el contrario de lo que pide un golpe: lo importante va más lento (`historia/CLAUDE.md` §4·9).
   - Jolines Narrador mete además una coma propia: «Así, el rey…», con 0,32–0,36 s de pausa después de «Así». Sin esa
     pausa, su golpe sería todavía más rápido.
2. **Deja algo más de aire antes del golpe, pero sigue siendo poco.**
   - Tiene 0,64–0,72 s antes de «Así»; Joder Jolines tiene 0,52–0,54 s.
   - Un silencio funciona si antes se construye la expectativa [Chion, cap. 6]. Ninguna de las dos voces llega al respiro de
     1,5–3 s que pide §6 del canal.
   - Pasa con todas las voces, así que no decide entre ellas. Se arregla en el montaje: un corte de toma antes de «Así», o
     un respiro escrito en el guion, que `narracion.py` garantiza con el aire de la toma.
3. **Es más lenta y más grave.**
   - Dice el mismo texto en 2 s más (28,5–28,8 contra 26,3–26,4).
   - Habla a 2,7 palabras por segundo, contra 3,0.
   - Su altura media es unos 9 Hz más baja: 108 contra 117 Hz, unos 1,4 semitonos.
   - Su pausa entre frases es más larga: llega a 0,9 s después de «cuenta».
4. **El golpe cae en altura.**
   - En el golpe baja 1,4–1,7 semitonos y queda 1,2 dB más suave que el resto. Joder Jolines se mantiene: −0,1 a +0,2 st,
     −0,3 dB.
   - Esa caída puede oírse como un cierre que asienta o como cansancio. Lo decide el oído.
5. **La toma cruda es la más baja de todas y la que tiene más picos.**
   - Llega a −25 LUFS, contra −22 de Jolines, y necesitó unos 11 dB de ganancia.
   - El limitador recortó unos 7 dB de picos.
   - El piso sube a −65 dBFS, contra −72 de Jolines: entre frases hay más aire o respiración audible.
   - Hay que oír si las consonantes quedaron aplastadas y si el aire entre frases suena a respiración natural o a ruido.
6. **El texto sale entero.** Whisper transcribe las 6 tomas sin diferencias contra el guion. Las comas de más («Así,»,
   «veces,») son puntuación de la transcripción, no palabras cambiadas.
7. **A y B se parecen otra vez.** B dura 0,3 s más y su aire antes del golpe es un poco mayor (0,72 contra 0,64 s). Si Karma
   no oye la diferencia, lo que decide es la voz (BF45: revisar más no es revisar mejor).

## Qué escuchar (Karma)

**Cómo:** en el celular, con los MP4, sin mirar la pantalla.
- Orden de escucha: J-A, JN-A, J-B, JN-B, y otra vez al revés, porque la primera toma que se oye tiende a quedar como
  referencia.
- N-A y N-B quedan solo como referencia de lo descartado.

1. **Registro:** ¿cuál suena a alguien que cuenta, y cuál a alguien que lee? ¿Jolines Narrador sigue sonando a Gerson?
2. **Acento:** ¿cuál suena peruano? ¿Cómo dicen Huancavelica, Ulloa y piña?
3. **Ritmo:** Jolines Narrador es un 9 % más lento. ¿Eso se oye como peso o como lentitud en un short?
4. **Respiración:** en Jolines Narrador el aire entre frases está unos 7 dB más arriba. ¿Se oye como respiración natural o
   como ruido?
5. **El golpe:** «Así el rey perdía dos veces», ¿pesa o se escapa? La caída de altura de Jolines Narrador, ¿suena a cierre
   o a cansancio?
6. **Sin imagen:** la pantalla está quieta. Lo que la voz no sostiene sola tampoco lo sostendrá con imagen (prueba de
   `historia/CLAUDE.md` §13).

Una pregunta para cerrar: **¿cuál querrías oír en 9 shorts seguidos?**
