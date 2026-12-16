# sh03 V4 · auditoría de sonido (2026-12-12)

Pedido de Karma: «audita con el skill de audiovisión 1 y 2 para que no hayan saltos de audio o sonidos o vacíos». Criterio:
`audiovision` (Chion: síncresis, silencio como retirada de lo establecido, valor añadido), `audiovision-2` (Davis: spotting,
empalmes en pulso, música bajo la voz) y `CLAUDE.md` §6 (voz −16 LUFS; música 20–24 dB bajo la voz y continua salvo un silencio
deliberado de 1,5–3 s; fundidos de 6 cuadros como mínimo; nada entra ni sale en seco salvo intención).

**Cómo se midió.** Sobre el MP4 entregado (`out/shorts/ep1/ep1_sh03_v4.mp4`, 176 s) y sobre renders de solo audio de la
composición `animatic-sh03-v3` (`--codec=wav`): la mezcla y un stem «música + efectos» (el mismo render con la voz a 0, sin
commitear). ffmpeg `ebur128` (integrado, momentáneo cada 100 ms, pico verdadero), `silencedetect` (−50 dB/0,3 s en la mezcla;
−60 dB en el stem), detector de discontinuidades (segunda diferencia contra su RMS local de 20 ms) y un cuadro antes y después de
cada efecto (hoja de contactos de 26 efectos) para la síncresis. Etiquetas: **medido** (número de una herramienta), **observado**
(visto u oído en un cuadro o una curva), **inferido** (razonado, sin prueba directa).

Los segundos de los hallazgos 1–8 son de la voz V4 de 176,14 s (antes de los cinco silencios de párrafo que la auditoría de
dirección insertó el mismo día); las medidas finales y los arreglos ya están sobre la voz de 178,57 s (5358 cuadros).

## Hallazgos

| # | s (voz 176 s) | Qué | Medida | Etiqueta | Arreglo |
|---|---|---|---|---|---|
| 1 | 84,07–146,13 | **Vacío de música de 62 s.** La temporal (`001/s05-aprender-a-medir`) bajaba a −60 dB a mitad de «los mayores de 55» y no entraba nada hasta la cama del cierre. En la mezcla, 15 pausas de la voz de 0,3–1,0 s quedaban en silencio digital | `silencedetect` −50 dB: 16 tramos entre 87,2 y 139,3 s (0,32–1,62 s) | medido | Pista **TEMPORAL** `ep1-cierre_v1` en `HUECO` (ver abajo). Después: un solo tramo bajo −50 dB en todo el short, el silencio deliberado |
| 2 | 82,1–84,1 | La temporal salía en 2 s con una curva lineal en dB (cae casi entera en el último medio segundo), bajo la voz y fuera de pulso | curva de `MUSICA_PUNTOS` | medido | Relevo de potencia constante de 3,57 s con la pista nueva, desde un pulso de la temporal hasta «Al que no podía pagar», con un compás de la chacona en «Al» |
| 3 | 126,56–128,32 | **El golpe:** imagen quieta, voz parada 1,76 s tras «la diferencia se la quedaba el corregidor», audio a −82 dB | `silencedetect`: 1,62 s bajo −50 dB | medido | **Vale: es el silencio deliberado** (§6), justo después del dato más fuerte (el único rojo). Pero con el vacío alrededor no se oía como silencio sino como más hueco (Chion: el silencio se construye retirando algo establecido; H10 de audiovision). Ahora la música está antes y se **retira** ahí (8 cuadros que terminan con «corregidor») y vuelve con «La venta de cargos» (18 cuadros) |
| 4 | 119,56–121,39 y 124,09–125,96 | **La pluma se calla mientras sigue escribiendo.** `pluma-b` (DECLARÓ) y `pluma-c` (el trazo rojo) piden 1,83 y 1,87 s y sus archivos duran 0,8 y 1,0 s: la imagen sigue y el sonido corta en seco (últimos 20 ms del archivo a −32,5 y −29,5 dB) | ffprobe y astats de los archivos; cuadros de 120,76 s: la pluma sigue en DECLARÓ | medido + observado | `SfxV4`: si `dura` supera al archivo, se repite **a mano** con cruces de 4 cuadros (con `loop` de Remotion la curva de volumen se reiniciaba en cada vuelta: medido, el fundido de salida nunca llegaba) |
| 5 | 125,97 | Clic al final de cada efecto con `dura`: el fundido del `Sfx` común llega a 0 un cuadro después del final de la secuencia; el último cuadro suena a 1/6 y se corta | discontinuidad a −45 dBFS (razón 21 sobre su entorno) | medido | `SfxV4` lleva su propio fundido, que llega a 0 en el último cuadro. Después: sin evento en ese punto |
| 6 | 141,95 | `chinche-c` sin `dura`: el archivo termina a −40,5 dB (×0,22 → ≈ −54 dBFS) | astats | medido | `dura` = largo del archivo (1,98 s) con fundido |
| 7 | 158,4–161,0 | **Salto en el empalme cama → tema.** La cama (`s06-puente`) se iba entre TEMA+6 y TEMA+60 cuadros y el tema abre callado (−18 LUFS sus primeros 3 s, −13 desde el segundo 3,0): la música caía 5 dB justo en la pausa de «Acapulco» | stem: −37 → −42 LUFS momentáneo | medido | La cama se sostiene hasta TEMA+84 y sale en 36 cuadros (las dos en re menor). Después: −34 a −36 sin hueco |
| 8 | 0,0 | La temporal arrancaba a pleno en la primera muestra | discontinuidad a −49 dBFS en 0,11 s | medido | 3 cuadros de entrada |
| 9 | (voz 178 s) 175,62 vs 176,03 | **El tema del canal ya no pegaba en «pesos»** después de los silencios nuevos: se contaba desde V3 y quedaba antes del silencio de 162,76 s, y corre a tiempo real | ataque calculado 0,41 s antes de «pesos» | medido | `TEMA_4` se cuenta hacia atrás desde «pesos» en V4. Ataque medido en el render: 176,10 s; «pesos» empieza en 176,03 s (+2 cuadros) |
| 10 | 5,67 | El golpe del precio (`golpe`, 0,5) cae sobre «250 000»: en banda ancha suena tan fuerte como la voz | 0,4 s: stem −16,1 dB RMS contra voz −15,7; en 1–4 kHz el stem queda 11 dB bajo la voz | medido | **No se toca:** es el hit point del short (la bolsa asienta el precio en el sitial) y su energía es grave: no tapa la cifra. A vigilar si Karma lo oye «encima» |
| 11 | 18–21, 25–27, 44–47, 75–77 | La temporal tiene respiros propios de 10–20 dB (frases de la pieza), bajo la voz | stem −52 a −55 LUFS momentáneo ≈ 1 s; nunca bajo −60 | medido | No se toca: es la pieza, no un corte, y cae bajo palabras (no en pausas). Se va con la pista de Suno |
| 12 | todo | Síncresis: los 26 efectos caen sobre una acción visible (golpe/bolsa en el sitial, monedas en la mano, chinche en la ficha, hoja en la vara, tapa del libro, tic de la línea de tiempo, bolsa que sube); ninguno suelto | hoja de contactos −0,3/+0,25 s | observado | Nada. Los tiempos V3 → V4 los lleva `retiempo.ts`; las chinches de P9 (cortadas) no suenan |
| 13 | todo | Efectos contra la voz: fuera del golpe (#10), los más altos quedan ≥ 7 dB bajo la voz en la banda del habla (monedas en «por ser virrey»: 7–18 dB) | ventanas de 0,2 s filtradas 1–6 kHz | medido | Nada |

## La pista temporal del hueco

- **`ep1-cierre_v1`** (Suno de Gerson, plan Pro; «chacona cansada», do mayor, ≈ 58 BPM), leída del montaje ya hecho del Ep. 1
  `public/videos/005-la-plata-y-el-mercurio/musica/s10-m3a.mp3` (128 kb/s, ya en git; **no se agregó ningún MP3**). Del montaje se
  usa de 11,36 a ≈ 75 s (pista original 33,7–97 s), lejos del cruce con aprender-a-medir y de mascotas. Marcada **TEMPORAL** en
  `HUECO` (`ArbolSh03.tsx`) hasta que lleguen las de Suno (`v4/musica_suno.md`).
- **Por qué esa y no `ep1-recorrido_v1`:** cierre ↔ aprender-a-medir da 0,97 de croma (misma familia que la cama y el tema,
  BIBLIOTECA); recorrido es de la familia de mi menor y cruzaba dos veces de familia (inferido del croma; nadie oyó el empalme). Los
  WAV de la familia A no están en R2 ni en el contenedor: el montaje de git es la única copia a mano.
- **Desde 85,60 s** (cuadro 2568, en la voz de 178,57 s): relevo de potencia constante hasta 89,16 s («Al que no podía pagar»);
  baja desde 128,03 s, calla de 128,30 a 130,07 s (el silencio) y vuelve llena en 130,67 s; sale cruzándose con la cama del cierre de 148,15 a 149,35 s.
- **Nivel:** −2 dB → el tramo de música mide −37,4 LUFS contra la voz a −16,2 (21,2 dB bajo la voz). A −0,5 dB quedaba
  18,8–19,7 dB bajo la voz en dos tramos de 10 s (medido): se bajó.
- **Límite:** el montaje del Ep. 1 trae horneado el ducking de otra voz (subidas de hasta 5 dB en las pausas de aquel episodio): su
  momentáneo varía entre −35 y −40 LUFS. No se oyó en un altavoz: es una lectura de medidas.

## Resultado (render de audio con la voz de 178,57 s, 5358 cuadros)

| Medida | Antes (MP4 entregado) | Después | Meta |
|---|---|---|---|
| Integrado | −16,0 LUFS | −16,0 LUFS | −16 |
| Pico verdadero | −3,7 dBTP | −3,7 dBTP | ≤ −1 |
| LRA | 3,7 LU | 3,9 LU | — |
| Tramos de la mezcla bajo −50 dB ≥ 0,3 s | 16 (87–139 s) | 1: 128,35 s, 1,62 s (el silencio deliberado) | solo el silencio |
| Stem música + efectos bajo −60 dB ≥ 0,3 s | 84–146 s casi entero | 1: 128,30–130,10 s (1,80 s) | 1,5–3 s, uno |
| Música + efectos bajo la voz (integrado por tramo) | — | 0–31,7 s: 18,8 dB (con los efectos más fuertes: golpe, monedas, el respiro de «España»); 0–84 s: 20,0; 86–128 s: 21,2; 130–148 s: 22,5; 148–178,6 s: 21,5 | 20–24 |
| Último ataque del tema | 173,59 s sobre «pesos» (voz vieja) | 176,10 s, «pesos» 176,03 s | en «pesos» |

## Lo que queda

- La pista del hueco es temporal y trae el ducking de otro episodio; la definitiva son los dos prompts de `musica_suno.md`.
- 0–31,7 s mide 18,8 dB entre voz y música + efectos: la música sola está a −36,7 LUFS (20,7 dB); lo que acerca son los efectos
  del arranque y la subida «presente» de la pausa de «España». Es una decisión de dirección, no un salto.
- Los respiros internos de aprender-a-medir (#11) siguen; ninguno llega a −60 dB ni cae en una pausa.
- Nada de esto se escuchó en altavoces: todo es medida y cuadro. La prueba que pide `CLAUDE.md` §13 (oír el short sin mirar) sigue
  pendiente para Karma.
