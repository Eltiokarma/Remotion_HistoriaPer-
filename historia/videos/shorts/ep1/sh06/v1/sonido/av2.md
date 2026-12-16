# sh06 · «Y perdió» · V2 · AV-2, spotting de la música y efectos (silla SONIDO)

2026-12-11. Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). Este AV-2 parte de `../av1.md` (versión de la
puerta V1), `../voz/tiempos.json`, `cerrojo.json` y `historia/musica/BIBLIOTECA.md`.

**Nada de esto se escuchó.** Los niveles están medidos con ffmpeg `ebur128`. Tonalidad y carácter vienen de `BIBLIOTECA.md`
(inferidos, no oídos).

## Archivos para el constructor del animatic

Los tres archivos duran **53,933 s = 1618 cuadros a 30 fps**. Así se llega a esa cifra:
- la voz termina en el cuadro 1606, que es donde cae el sello;
- el trazo del sello dura 12 cuadros;
- la voz decodificada dura 53,48 s, así que el constructor la deja sonar desde el cuadro 0 y el resto queda en silencio.

El empalme hacia el cuadro 0 es del animatic.

| Archivo | Qué es | Formato | Duración decodificada |
|---|---|---|---|
| `../voz/sh06_v1_voz.mp3` | La voz, sin cambios | Mono, −16,0 LUFS | 53,48 s |
| `musica_temp.mp3` | Música temp ya montada, con estados, ducking y silencio C dentro del archivo. Se pone en el cuadro 0, a ganancia 1 | Estéreo, 44,1 kHz, 192 kb/s | **53,933 s (1618 cuadros)** |
| `sfx.mp3` | Los efectos ya colocados, con el cerrojo incluido. Se pone en el cuadro 0, a ganancia 1 | Mono, 44,1 kHz, 160 kb/s | **53,933 s (1618 cuadros)** |

`sh06_v1_cerrojo_pista.mp3` y `sh06_v1_previa_voz_cerrojo.mp3`, de la puerta V1, quedan solo como registro. **El animatic usa
`sfx.mp3`**, que ya trae los dos cerrojos con el mismo nivel y en el mismo lugar.

## 1. Pistas temp y por qué

**Primero, un aviso: los maestros de la familia A no están**, ni en el repo ni en R2. Lo comprobé el 2026-12-11 con
`node scripts/recursos.mjs estado` y listando el bucket. Sale lo mismo que en `../../sh03/v1/sonido/av2.md`. Por eso la temp
sale de los recortes de la familia B que están en git (`public/videos/001-el-hombre/musica/`, Suno Pro del 10-nov).

| Pista | Tramo de la fuente | Dónde va en el short | Por qué |
|---|---|---|---|
| `001/s04-capas` (re menor, «capas que entran de a una») | 7,84–54,50 s | 0,00–46,66 s | **La red que sube.** La pista es plana unos 30 s y después se suman capas: el nivel sube de −28 a −12 dBFS entre 31,5 y 34,5 s de la fuente. Ese crecimiento cae sobre «La red de sus enemigos subía más alto» (25,16 s): la red sube con la música, sin comentarla. Después la pista es una meseta pareja hasta el final del tramo, así que sostiene la espera B sin cambiar de estado, como pide el guion |
| `001/s06-puente` (re menor, «puente muy quieto») | 1,20–6,19 s | 48,94–53,93 s | **La vuelta después del vacío.** Entra baja con «Tuvo», sin acento. Es la misma tonalidad que `capas`: la música que vuelve es pariente de la que se fue, pero más quieta |

- Las dos pistas son distintas de las de sh03.
- **Licencia:** Suno plan Pro, según `BIBLIOTECA.md` (familia B). **[VERIFICAR]**: la fila de música de
  `videos/001-el-hombre/fuentes.md` no nombra `s04-capas` ni `s06-puente`; nombra las otras pistas de la familia. Antes de
  la música final hay que confirmar su origen. Si no se confirma, las alternativas con origen escrito son
  `s04-tres-velocidades` en lugar de `capas` y `s06-la-deuda` en lugar de `puente`.

## 2. Estados

Los niveles son la diferencia entre la voz y la música, medidas las dos como suenan en la reproducción. La diferencia es de 20
a 24 dB en todas las frases.

| Tramo (s) | Cuadros | Estado | Qué hace | Voz sobre la música |
|---|---|---|---|---|
| 0,00–24,50 | 0–735 | **bajo** | La mina, Ulloa, la puerta, el soborno. Un hilo plano. En A sube 5 dB (−33,6 LUFS) porque no hay voz y la puerta abierta respira | 22,7–23,0 dB |
| 24,50–46,18 | 735–1385 | **presente** | Entran las capas con «La red…». Sostiene los fallos, el «Pero» y la pila | 20,8–21,4 dB |
| 44,62–46,18 (B) | 1339–1385 | presente, **sostenida** | **No sube en la pausa.** La espera es quietud: la imagen se congela y la música sigue igual (−34,1 LUFS) | — |
| 46,18–46,66 | 1385–1400 | salida | **La música se retira bajo «y perdió»**, en 15 cuadros, y termina con la última sílaba de «perdió» | 20,9 dB |
| **46,66–48,94** | **1400–1468** | **sin música (C)** | El silencio del short: pista a cero; la voz trae su aire (unos −80 dBFS) y la inhalación antes de «Tuvo» | — |
| 48,94–49,34 | 1468–1480 | entrada | Vuelve baja con «Tuvo», con un fundido de 12 cuadros | — |
| 49,34–51,96 | 1480–1559 | **nota** | Quieta, debajo de la salida del Perú | 23,0 dB |
| 51,96–53,93 | 1559–1618 | **nota** (D) | Sin voz, sube 5 dB (−31,9 LUFS) para sostener la imagen quieta. Fundido de 12 cuadros con el trazo del sello | — |

**Un cambio frente al AV-1: la salida de la música en el golpe.**
- El AV-1 decía «corte en seco al terminar "perdió"». Pero «y perdió» se dice bajo: su máximo momentáneo es de −24 LUFS,
  contra −16 de la voz en general.
- Con la música sostenida hasta el final, la palabra quedaba solo 14,5 dB por encima de la música, fuera de los 20–24 dB.
- Ahora la música se retira mientras se dicen las dos palabras y se apaga con la última sílaba. Se va con el resultado, en
  lugar de cortarse después.
- **El corte de imagen no cambia:** a m10 en «perdió», 46,30 s (c 1389).
- La alternativa, para decidir al oído, es un corte seco en c 1400 con la música bajada 6 dB solo desde «y».

**Protagonista no se usa.** El short es voz casi de punta a punta, y los dos tramos sin voz son una espera (B) y un vacío (C).
Ninguno pide que la música hable (BF17, BF27).

**Ducking:** la música sube solo en pausas de 1,5 s o más: A y D. B queda fuera a propósito.

## 3. Entradas, salidas y hit points (sobre `../av1.md`)

| Momento | Segundo | Cuadro | Música | Efecto |
|---|---|---|---|---|
| Entra la regla en «1760» | 1,300 | 39 | bajo | **tic** (`sfx/tic.mp3`), máximo −40 LUFS |
| La puerta se cierra, en «presos» | 6,92 | 208 | bajo | **cerrojo**, −37 LUFS (13 dB bajo H1; ver `cerrojo.json`) |
| La puerta se abre, en «libres» | 14,72 | 442 | bajo | **el mismo cerrojo** |
| A, el respiro | 15,14–16,94 | 454–508 | bajo, +5 dB | — |
| Entran las capas, en «La red…» | 24,50–26,70 | 735–801 | bajo → presente | — |
| La flecha gira, en «Pero» | 32,90 | 987 | presente | Ninguno |
| B, la espera | 44,62–46,18 | 1339–1385 | presente sostenida | — |
| **H1**: corte a m10, en «perdió» | 46,30 | 1389 | se retira desde c 1385 | Ninguno: el golpe es la retirada |
| La música termina | 46,66 | 1400 | 0 | — |
| **C**, el silencio | 46,66–48,94 | 1400–1468 | sin música | — |
| Vuelve, en «Tuvo» | 48,94 | 1468 | nota, entrando | — |
| D, la cola | 51,96–53,93 | 1559–1618 | nota, +5 dB y fundido final | — |
| **H2**: el sello | 53,533 | 1606 | fundido final | **tic**, máximo −38 LUFS |

**Sin música:** 46,66–48,94 s, **2,28 s**. Dentro de los 1,5–3 s de §6, y en la línea de los 2,35 s que Gerson confirmó para el
Ep. 1 («está dramático»).

## 4. Niveles medidos

| Qué | Integrado | Otros |
|---|---|---|
| Voz | −16,0 LUFS en mono, −13,0 LUFS como suena en los dos canales | — |
| Música temp (`musica_temp.mp3`) | −34,5 LUFS | Pico −21,4 dBFS. A: −33,6 LUFS. B: −34,1 LUFS. D: −31,9 LUFS |
| Efectos (`sfx.mp3`) | −38,4 LUFS | Pico −14,5 dBFS, en el tic del sello. Cerrojo: máximo momentáneo −37,0 LUFS |
| **Mezcla de prueba** (voz + música + efectos) | **−13,0 LUFS** en estéreo, el mismo nivel que la voz sola | Pico −2,3 dBFS |

La mezcla de prueba no está en el repo. Para oírla:
`/tmp/claude-0/s/461211486849/scratchpad/av2/sh06_mezcla_prueba.mp3` (temporal).

**Voz sobre la música, frase por frase:** de 20,8 a 23,0 dB, todas dentro de 20–24 dB.

## 5. Lo que hay que oír

- Si la subida de capas en «La red…» se oye como red que crece o como música que se impone. Si se impone, se baja el presente
  1–2 dB, sin salir de 20–24.
- Si la retirada bajo «y perdió» se siente como golpe o como un fundido tímido. Si es tímido, se prueba el corte seco de la
  alternativa.
- Si el cerrojo asoma bajo la voz en «presos» (`../av1.md` §5).
- Si el tic sintetizado suena a pluma o a campanita.
- Si 2,28 s sin música, en el celular, se oyen como silencio o como falla.

## Lo que no se midió

- Nadie escuchó la música, los efectos ni la mezcla.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
