# Muestra 2 · S6 · ronda 2 · silla SONIDO

2026-12-11. Medido sobre `voz/s05.mp3` (ffmpeg, numpy, faster-whisper), `rejillas.json` y las piezas de `005…/musica/` con `musica_v3.json`. Lo que no pude oír queda **[a oído]**.

## 1. Respuestas

| Propuesta | Respuesta | Ajuste / motivo |
|---|---|---|
| PLAT3-1 · abrir con la cola de `f20` («el rey perdía dos veces») sin hueco | ACEPTO CON AJUSTE | Medido: entre «Así», «el» y «rey» no hay silencio (mínimo −23 dB; el fondo del archivo está en −80). El corte en 94,56 s cae en el ataque de «el». Fundido de entrada de 10 ms (no 2 cuadros: se comería la palabra). El primer sonido (cuadro 3) entra sobre música que ya sube desde el cuadro 0 con fundido de 6 cuadros, que lo cubre. Respaldo si suena a «iel»: arrancar en «Así» (94,33 s, ataque limpio), que repite la frase exacta del golpe [a oído]. «Veces» termina en 96,02 s con entonación de continuación, y eso deja el gancho abierto. |
| PLAT3-1 · la frase suena dos veces | ACEPTO | Es la misma toma: la segunda gana el «Así» y el silencio que la sigue. Es retorno con cambio, no repetición muerta. |
| Montaje de 17 tomas (empalmes nuevos) | ACEPTO CON AJUSTE | Niveles de las 17 tomas: −14,8 a −17,4 dB RMS. Solo #12 («Ahí entraba el fraude») baja a −17,4: déjala (cae en la quietud). Registro medido por toma: 109–142 Hz; el mayor salto entre vecinas es #12→#13 (3,4 semitonos), de cadencia, no de registro. Los saltos de «+10 st» entre fin y arranque son final caído contra inicio. Ajustes de borde: #7 `hasta` 40,70 s corta una cola a −35 dB que baja hasta 40,95 s; #17 `hasta` 120,96 s corta a −33 dB, y la toma sigue hasta 121,2 s. Se alargan a 40,95 y 121,15 s con 40 ms de salida. #7→#8 comprime 1,4 s de la pausa natural de 2,4 s de la toma: es silencio digital, no se nota. |
| PLAT3-6 · suspensión de 1,5 s tras el golpe | ACEPTO CON AJUSTE | 1,5 s sin música es silencio completo, no suspensión (≤ 0,8 s en mi SONIDO-6). En la muestra se prueba **silencio completo de 1,5 s** con tono +4 dB; si Gerson decide `sin-silencio`, el hueco de voz se queda y la música solo se retira un escalón. El hueco entre `f20` (acaba 71,4 s) y `f23` (72,6 s) mide 1,2 s: se alarga a **1,5 s** (la muestra pasa a ≈ 77,0 s). Cae en 71 s: pasa el mínimo de 15 s. |
| PLAT3-3 · 1,5 s de animación sin voz con paño y fuego | ACEPTO | La música sigue y el ambiente `07-horno-desazogar` sube +4 dB solo en esa pausa. No cuenta como silencio. |
| ANIM · 11 dispositivos, cadencia ≤ 2 s | ACEPTO CON AJUSTE | «Más eventos» no son más efectos: tope de cinco, con presupuesto abajo. Los dispositivos sin contacto (caudal, molienda, morph, cámara, palabra clave) van **sin sonido**; el pan y la cámara ya son su propio evento (§7). |
| ANIM · ambiente sin lámina, láminas ≤ 4 s | ACEPTO CON AJUSTE | Con ≤ 8 s de lámina, el cruce J/L de 12–15 cuadros dura casi lo que la lámina. Un solo ambiente continuo, `07-horno-desazogar` a −34 LUFS (el −30 de §7 contradice «−8 dB»; ver SONIDO-5), que pasa a `08-fuego-clandestino` en el desvío, con la traba. |

## 2. Música: qué pista existe

El maestro de `ep2-recorrido_v1` no está, y los de `ep1-*` tampoco (`musica/suno/` no existe y el manifiesto de R2 solo lista `ep3-*`, que son de do menor y no sirven). Lo que hay son las piezas ya montadas de la música v3. Recomiendo, en lugar del montaje de tres piezas:

**`005…/musica/s06-m3a.mp3`, desde 17,3 s, 71,5 s continuos de `ep1-golpe_v1` (pista 16,79–88,65 s).**
- Es una sola pista, sin empalme. `musica_v3.json` la documenta: «pico bajo la cita y corte en seco en el silencio»; es decir, trae su final pensado para un golpe seguido de silencio.
- Arranque a **17,12 s de la pista**: el compás de 83,60 s cae en 66,48 s, sobre «Así», y el pulso de 84,60 s cae en «dos» (67,48 s). El corte en seco del final (88,65 s de pista) queda en 71,5 s, el fin de `f20`.
- Tras el silencio de 1,5 s, la cola de `f23` (3,8 s) lleva el comienzo de `s06-m3b.mp3` (`ep2-recorrido_v1`, entra desde −54 dB): cruce de familia dentro del silencio, que es donde §7 lo permite.
- **Riesgos [a oído]:** las piezas v3 traen el nivel horneado para otra voz: en esta ventana hay un pico de +5 dB a 45–50 s (bajo `f9–f10`) y una caída a 52–62 s (bajo «Ahí entraba el fraude»). Si el pico cae mal, se baja la pieza 2 dB entera y se acepta, o se prueba `s02-m3.mp3` (76,6 s continuos de `respiro_v1`, más pareja, sin golpe). Si Gerson sube el maestro, esto se rehace con stem.
- **Choque con mi R2:** `golpe_v1` ya no sirve para S5; S5 vuelve a `tension_v2` o `recorrido_v1`. Lo ajusta el árbitro.

## 3. Efectos (≤ 5)

| Efecto | Dónde | Motivo |
|---|---|---|
| `23-mercurio` | la gota cae (~19–22 s) | única gota del short |
| `sello` | piña → barra, cae el sello (~39 s) | D7 |
| `traba` | despojo corta el caudal (~12 s) | D9; contacto real |
| `tic` | asientos del camino con renglones, 3 como máximo, ≥ 5 cuadros entre sí | D6; una sola familia |
| `lapiz` | rúbrica (−36) | firma de serie |

Sin efecto: tachones (los lleva la voz), monedas, vapor, caudal, morph, cámara. Pico de cada contacto 10 dB bajo el pico de la voz en un hueco, 16 dB bajo ella.

## 4. Dónde no casan las dos propuestas

1. **Orden de voz contra storyboard:** Plataforma pone el despojo (`f16`) a 11,6 s; Animación lo pone en el momento 8 (≈ 60 %). Para sonido, lo primero es mejor: el robo anunciado pronto da a la música un solo arco hacia el golpe, no dos picos. Pero el giro debe tener su propia marca sonora: la `traba` a los 12 s y **el mismo efecto** con la segunda pérdida a los 66 s.
2. **Gancho visual contra gancho de voz:** la piña vectorial de 1,5 s que se vuelve cerro (D11) no necesita sonido; la voz entra en el cuadro 3 sobre ella. Dos efectos juntos en el primer segundo (la traba y el sello) compiten con el primer ataque: ninguno antes de los 5 s.
3. **Casillas contra dispositivos:** el renglón 1 se llena a 53 s y el 2 a 69 s. Cada llenado necesita un hueco de voz (≥ 150 ms) para que su efecto se oiga; en 53 s existe (#10→#11) y en 69 s cae en el golpe, donde el silencio de 1,5 s ya es su puntuación. No añadir un tercer efecto.

## 5. Mis condiciones para aprobar

1. Cortes de borde de #1, #7 y #17 como arriba, y el fundido de 10 ms en #1.
2. Música de `s06-m3a.mp3` desde 17,12 s de pista, con el silencio completo de 1,5 s y el hueco de voz alargado a 1,5 s (≈ 77,0 s).
3. Cinco efectos como máximo, con el cuadro de arriba.
4. Un solo ambiente continuo a −34 LUFS, con voz a −16 y música 20–24 dB bajo ella.
5. Escuchar #1 («iel»), el pico de 45–50 s y el cruce de familia tras el silencio, y decidir sobre la cola [a oído].
