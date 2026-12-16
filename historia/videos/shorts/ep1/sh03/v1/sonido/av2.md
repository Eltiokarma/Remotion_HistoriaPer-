# sh03 · El sillón de 250 000 pesos · V2 · AV-2, spotting de la música y efectos (silla SONIDO)

2026-12-11. Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). Este AV-2 parte de `../av1.md` (versión de la
puerta V1), `../voz/tiempos.json` y `historia/musica/BIBLIOTECA.md`.

**Nada de esto se escuchó.** Los niveles están medidos con ffmpeg `ebur128`. Tonalidad y carácter vienen de `BIBLIOTECA.md`
(inferidos, no oídos).

## Archivos para el constructor del animatic

Los tres archivos duran **53,667 s = 1610 cuadros a 30 fps**. Así se llega a esa cifra:
- la voz termina en el cuadro 1598, que es donde cae el sello;
- el trazo del sello dura 12 cuadros;
- la voz decodificada dura 53,22 s, así que el constructor la deja sonar desde el cuadro 0 y el resto queda en silencio.

El empalme de 6 a 10 cuadros hacia el cuadro 0 es del animatic: las pistas no lo traen.

| Archivo | Qué es | Formato | Duración decodificada |
|---|---|---|---|
| `../voz/sh03_v1_voz.mp3` | La voz, sin cambios | Mono, −16,0 LUFS | 53,22 s |
| `musica_temp.mp3` | Música temp ya montada, con estados, ducking y silencio dentro del archivo. Se pone en el cuadro 0, a ganancia 1 | Estéreo, 44,1 kHz, 192 kb/s | **53,667 s (1610 cuadros)** |
| `sfx.mp3` | Los efectos ya colocados. Se pone en el cuadro 0, a ganancia 1 | Mono, 44,1 kHz, 160 kb/s | **53,667 s (1610 cuadros)** |

## 1. Pistas temp y por qué

**Primero, un aviso: los maestros de la familia A no están.** `BIBLIOTECA.md` llama maestros a los WAV de la familia A
(`ep1-tension_v2`, `ep1-golpe_v1` y las demás). Esos WAV no están ni en el repo ni en R2. Lo comprobé el 2026-12-11 con
`node scripts/recursos.mjs estado` y listando el bucket: R2 solo tiene de música los `ep3-*` (candidatas de ElevenLabs, con
color de salón de 1850). Esos maestros viven en el Drive de Gerson, en `musica/suno/drive/`.

Las piezas `sNN-m3*` del Ep. 1 (005) tampoco sirven como fuente: traen dentro el ducking de otra voz.

**Lo que sí hay:** los recortes de la familia B, en git (`public/videos/001-el-hombre/musica/`). Son Suno Pro del 10-nov y
`BIBLIOTECA.md` los midió contra sus maestros con r = 1,000. De ahí salen las dos pistas.

| Pista | Tramo de la fuente | Dónde va en el short | Por qué |
|---|---|---|---|
| `001/s05-aprender-a-medir` (fa mayor, ≈ 73 BPM, «calma, medida, 2 onsets por segundo») | 0,45–36,57 s | 0,00–36,12 s | **Es la cama de la cuenta.** El short es un mecanismo contable: dos libros, una diferencia. La biblioteca la describe como «remanso para una cuenta». Una música medida, sin dramatismo, deja que la cifra la diga la voz (BF27): no anuncia el robo antes de que el libro lo muestre. El tramo empieza en 0,45 s para que la música suene desde el cuadro 0 (la pista trae medio segundo mudo) |
| `001/s00-tajadas` (re menor, «pulso frío; acorde grave que crece») | 6,60–21,60 s | 38,66–53,67 s | **Es la nota del golpe.** En 6,80 s de la fuente hay un ataque grave, de −47 a −23 dBFS en 50 ms, después de dos segundos casi mudos. Ese ataque cae en «quedaba» (38,86 s). Re menor es la relativa de fa mayor: no hay choque de tonalidad, y además las dos pistas nunca suenan juntas, porque las separa el silencio C1 |

- Las dos pistas son distintas de las de sh06 («no usémosla siempre», regla 3 de la biblioteca).
- **Licencia:** Suno plan Pro, **[VERIFICAR]** los términos vigentes (`videos/001-el-hombre/fuentes.md`). Es temp, no la
  música final.

## 2. Estados

Los niveles son la diferencia entre la voz y la música, medidas las dos como suenan en la reproducción (la voz mono va a los
dos canales). La diferencia es de 20 a 24 dB en todas las frases.

| Tramo (s) | Cuadros | Estado | Qué hace | Voz sobre la música |
|---|---|---|---|---|
| 0,00–17,30 | 0–519 | **bajo** | Hilo debajo de las cifras de la exposición (1696, 250 000, el tributo, «se vendía») | 23,0–23,3 dB |
| 17,30–36,12 | 519–1084 | **presente** | Sube un escalón con el cobro («Cobraba incluso…») y sostiene la doble cuenta | 20,9–21,0 dB |
| 35,92–36,12 | 1078–1084 | corte | Fundido de 6 cuadros, que termina con la última sílaba de «corta» | — |
| **36,12–38,66** | **1084–1160** | **sin música (C1)** | El silencio deliberado. La pista de música está a cero; la voz trae su aire, a unos −80 dBFS | — |
| 38,66–38,86 | 1160–1166 | entrada | Fundido de 6 cuadros sobre la cola muda de la fuente. El ataque grave cae en «quedaba», **38,86 s (c 1166)** | — |
| 38,86–51,18 | 1166–1535 | **nota** | El acorde grave sostiene el golpe, C2 y T3 sin comentar | 20,9 dB en el golpe; 23,0–23,3 dB en T3 |
| 51,18–53,67 | 1535–1610 | **nota** (cola) | Sin voz, sube 5 dB (−29,5 LUFS) para sostener la imagen quieta de M12. Fundido de 12 cuadros con el trazo del sello | — |

**Protagonista no se usa.** La voz llena el short, y los únicos tramos sin voz son el silencio y la cola. Una música
protagonista en la cola le quitaría el final a la imagen (BF17).

**Ducking:** la música queda baja dentro de cada bloque de frases. Solo sube en pausas de 1,5 s o más; aquí, solo en la
cola. Las rampas son de unos 0,4 s.

## 3. Entradas, salidas y hit points (sobre `../av1.md`)

| Momento | Segundo | Cuadro | Música | Efecto |
|---|---|---|---|---|
| Entra la regla en «1696» | 0,967 | 29 | bajo | **tic** (`sfx/tic.mp3`), máximo momentáneo −40 LUFS |
| Del bajo al presente, en «Cobraba incluso» | 17,30 | 519 | bajo → presente | — |
| Corte de la música, en «corta» | 36,12 | 1084 | fuera (6 cuadros) | — |
| C1 | 36,12–37,74 | 1084–1132 | sin música | — |
| **H1**: el recuadro rojo empieza en «diferencia» | 37,84 | 1135 | sin música | **roce de pluma** de 37,84 a 39,92 s (c 1135–1198), máximo −36 LUFS, unos 20 dB bajo la voz |
| Vuelve la música en nota, en «quedaba» | 38,86 | 1166 | nota | — |
| H1: se cierra el recuadro, en «corregidor» | 39,92 | 1198 | nota | Termina el roce, con 0,25 s de fundido |
| **H2**: el sello | 53,267 | 1598 | nota, con fundido final | **tic**, máximo −38 LUFS |
| Fin de las pistas | 53,667 | 1610 | 0 | — |

**Sin música:**
- tramo silenciado de la pista: 36,12–38,66 s, 2,54 s;
- hasta el ataque grave en «quedaba» van 2,74 s;
- los dos están dentro de los 1,5–3 s de `CLAUDE.md` §6.

**El roce** va en dos piezas de la biblioteca encadenadas con 0,15 s de fundido cruzado (`sfx/higgsfield/36-pluma-a` y
`36-pluma-c`, del catálogo de Epidemic Sound, ver `videos/005-la-plata-y-el-mercurio/recursos_sonido_2026-12-03.md`). Dura
2,05 s, con fundidos de 0,1 s de entrada y 0,25 s de salida. Es continuo, no un golpe: se acentúa la consecuencia, no la
acción (BF30).

**El tic** es `sfx/tic.mp3`, material propio de `scripts/generar_audio.py`. Es el mismo en la regla y en el sello: es el
bucle de la serie. Su pico es de −14,5 dBFS en el sello y unos 8 dB menos en la regla.

**No van:** el raspado de M8 («anotaban» y «declaraban») que proponía el AV-1 como acción secundaria. Lo dejé fuera para que
la pluma suene una sola vez, en el golpe (H15). Si Dirección lo quiere, va a −38 dB en c 928 y c 1021.

## 4. Niveles medidos

| Qué | Integrado | Otros |
|---|---|---|
| Voz | −16,0 LUFS en mono, −13,0 LUFS como suena en los dos canales | — |
| Música temp (`musica_temp.mp3`) | −34,1 LUFS | Pico −19,9 dBFS. C2: −35,5 LUFS. Cola: −29,5 LUFS |
| Efectos (`sfx.mp3`) | −38,8 LUFS | Pico −14,5 dBFS |
| **Mezcla de prueba** (voz + música + efectos) | **−13,0 LUFS** en estéreo, el mismo nivel que la voz sola | Pico −2,0 dBFS |

La mezcla de prueba no está en el repo. Para oírla:
`/tmp/claude-0/s/461211486849/scratchpad/av2/sh03_mezcla_prueba.mp3` (temporal).

**Voz sobre la música, frase por frase:** de 20,9 a 23,3 dB, todas dentro de 20–24 dB. El detalle está en el punto 2.

## 5. Lo que hay que oír

- Si `aprender-a-medir` bajo la voz se oye como cuenta o como relleno.
- Si el ataque de `tajadas` en «quedaba» suena a nota o a golpe. Si suena a golpe, compite con la palabra: se baja 3 dB o se
  corre al comienzo de «corregidor» (39,30 s).
- Si el tic sintetizado suena a pluma o a campanita. Si suena a campanita, se cambia por `sfx/higgsfield/35-clic-madera-a`.
- El salto de timbre del tramo del golpe (`../av1.md` §7), ahora con música debajo.

## Lo que no se midió

- Nadie escuchó la música, los efectos ni la mezcla.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
