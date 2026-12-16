# Biblioteca común de música de la serie

*Historia de la corrupción en el Perú.* Inventario del 5 de diciembre de 2026, hecho por el agente de música a pedido de Gerson. Lo medido está medido aquí (ffmpeg, pyloudnorm, librosa, con las pistas en el contenedor de la sesión); **lo marcado «inferido» sale de un análisis automático y nadie lo ha oído**; lo que no consta queda `[VERIFICAR]`.

## La regla (Gerson, 5-dic-2026)

> «Todo el video tiene que tener música. Agarra la música del episodio 2 o en general la música que antes se había generado para la introducción y úsala en toda la producción de los 5 o 6 episodios. Yo voy a seguir subiendo música para poder seguir hablando de esto, pero en general no segmentemos la música para un episodio, no usémosla siempre.»

1. **Música continua.** En todo episodio hay música de principio a fin, escena por escena, sin huecos de más de 0,5 s. La música puede cambiar de **estado** (bajo, presente, protagonista, pico, nota) y de **pista**, pero **nunca falta**. Ya no existe el estado «ausente» ni los «puentes» sin música.
2. **De la biblioteca común, no por episodio.** Cualquier episodio toma de aquí. Una pista no es «del Ep. 1» porque se generó para él: los nombres `ep1-…` son de origen, no de uso. Se pide una pista nueva solo cuando ninguna de la biblioteca sirve para lo que la escena necesita, y se dice por qué (`docs/REGLAS_SUNO.md`, regla 16). Gerson sube más pistas; se registran aquí.
3. **«No usémosla siempre».** La misma pista no suena en todos los episodios ni en todas las escenas de uno: se usa por la función (tensión, respiro, recorrido, golpe, cierre, tema) y se reparte; dentro de un episodio, una pista vuelve en otro tramo de su duración, no en el mismo.
4. **Único silencio.** El silencio deliberado de §6 de `CLAUDE.md` (1,5–3 s, justo antes o después del dato más fuerte) es la única ausencia de música permitida. El del Ep. 1 (2,35 s tras «y perdió», s06) está **a confirmar con Gerson**: se deja como estaba.
5. **Empalmes.** Entre pistas, fundido cruzado de potencia constante de 3 a 7 s que empieza en un pulso o compás (`scripts/musica_compas.py`); un bucle salta compases enteros; la música cruza los cortes entre escenas sin doble nivel.
6. **Licencia.** Nada de la biblioteca es seguro para monetizar hasta verificar el plan con que se generó: ver la columna «Licencia».

## Cómo entra una pista nueva

0. **Dónde las sube Gerson/Karma:** la carpeta de Drive de la música de Suno, https://drive.google.com/drive/folders/1Pby76VzXJkx20H__H7yDofhrZanm-oA0 (compartida por enlace; Karma, 2026-12-13). Se baja sin conector: el HTML de la carpeta trae el `data-id` de cada archivo, y `https://drive.usercontent.google.com/download?id=<id>&export=download&confirm=t` entrega el WAV.
1. WAV y stems (si los hay) a `historia/musica/suno/drive/` (fuera de git, CLAUDE §1.1·5); el MP3 recortado de cada escena sí va a git.
2. Una fila en la tabla de abajo: origen, identificador de la canción (Suno lo escribe en el comentario del WAV), fecha, duración, LUFS, tonalidad y tempo (`python3` con librosa; `scripts/musica_compas.py` guarda los pulsos en `musica/rejillas.json`), carácter y licencia.
3. El prompt, siguiendo `docs/REGLAS_SUNO.md` (v5/v5.5, LYRICS con instrumentos y acordes).
4. Comprobar la compatibilidad con las vecinas (matriz de abajo) antes de empalmarla.

## Pistas

Duración y LUFS integrado medidos. Tonalidad y tempo **inferidos** (croma y pulsos de librosa; el tempo viene a veces al doble y aquí se da el tenido por bueno, la mitad del detectado cuando la pista es lenta). «Audible» es donde hay señal sobre −50 dBFS (ventanas de 100 ms).

### A · Suno de Gerson (WAV en `historia/musica/suno/drive/`, 3-dic-2026)

Instrumentales, con los prompts de `musica/prompts-suno-ep1-a-ep4.md` y de la auditoría de sonido (§7.3). Identificadores y horas en `videos/005-la-plata-y-el-mercurio/fuentes.md`. Licencia: Suno permite uso comercial solo con plan de pago: **[VERIFICAR]** con qué plan se generaron.

| Pista | Duración | LUFS | Tonalidad (inf.) | Tempo (inf.) | Audible | Stems | Carácter y dónde sirve |
|---|---:|---:|---|---:|---|---|---|
| `ep1-tension_v2` | 144,7 s | −16,4 | mi menor | ≈ 63 BPM | 0,1–142,7 s | sí (6: Bass, Guitar, Keyboard, Strings, Synth, Woodwinds) | **Tensión.** «Keyboard» es el pedal grave en mi (violone); madera y pulsos de arpa de 6 a 21 s antes de él. Se puede abrir con el resto sin pedal y subir el pedal con la pregunta. |
| `ep1-respiro_v1` | 139,6 s | −16,1 | sol menor (el prompt pedía la dórico) | ≈ 68 BPM | 0,6–137,4 s | no | **Respiro.** Arpa barroca, pareja, sin picos: hilo bajo explicaciones de mesa, remanso. |
| `ep1-recorrido_v1` | 192,2 s | −15,6 | mi menor | ≈ 75 BPM | 0,0–190,5 s | sí (7: Bass, Guitar, Keyboard, Percussion, Strings, Synth, Woodwinds) | **Recorrido / chacona.** Un bajo que se repite; arpegios rápidos encima. Picos de 24 a 38 s y de 102 a 108 s. Tema de «el sistema que pasa de un gobierno a otro». |
| `ep1-golpe_v1` | 146,4 s | −13,3 | do menor (el prompt pedía mi) | ≈ 61 BPM | 0,1–145,4 s | no | **Golpe.** La más pesada; picos de 78 a 90 s y de 108 a 118 s; cola de do y sol de 138 a 145 s (sirve de «nota» grave). |
| `ep1-rebelion_v1` | 144,1 s | −16,0 | sol menor | ≈ 57 BPM | 0,4–143,2 s | no | **Protagonista / crecimiento.** Comienzo quieto; sube hacia el 102; golpe grave final en 138 s que decae hasta 141,5 s. |
| `ep1-cierre_v1` | 150,0 s | −15,9 | do mayor (el prompt pedía terminar en la mayor) | ≈ 58 BPM | 0,4–148,3 s | no | **Cierre / chacona cansada.** Bordón de do grave de 138 a 148 s. |
| `sh03-dos-cuentas_v1` | 94,8 s | −15,9 | (por medir) | (por medir) | ≈ 0–93 s | no | **sh03, las dos cuentas** (prompt en `videos/shorts/ep1/sh03/v4/musica_suno.md` §1). Bajada de Drive el 13-dic-2026 (archivo «sh03-dos-cuentas v1 1.wav»). Medido: nivel parejo de −16 a −23 dB por ventanas de 3 s; **no adelgaza al final** como pedía el prompt: el adelgazamiento se hace en el montaje. **Usada (V4e, 13-dic):** pista 0–58,3 s en sh03 87,7–145,8 s, con paso bajo a 320 Hz desde 51,5 s y salida 56,4–58,3 s (`public/shorts/ep1/sh03/animatic_v4/sh03-dos-cuentas_v1_tramo.mp3`, 160 kb/s, a −22 dB). |
| `sh03-sillon-vacio_v1` | 94,6 s | (por medir) | (por medir) | (por medir) | ≈ 0–93 s | no | **sh03, el sillón vacío** (prompt en `musica_suno.md` §2). Bajada de Drive el 13-dic-2026 (archivo «sh03-sillon-vacio v1 1.wav»). **Usada (V4e, 13-dic):** pista 0,8–21,8 s en sh03 147,6–166,9 s, de «La venta de cargos» al cruce con la cama (`public/shorts/ep1/sh03/animatic_v4/sh03-sillon-vacio_v1_tramo.mp3`, 160 kb/s, a −22 dB). |
| `serie-mascotas_v1` | 89,6 s | −15,7 | la menor | ≈ 105 BPM | 0,0–87,9 s | no | **Mascotas.** Pizzicato pícaro de 0 a 6 s; nota grave de la de 84 a 88 s. Es motivo del gato, no cama. |
| `ep2-recorrido_v1` | 144,8 s | −15,9 | sol dórico / sib mayor (ambiguo) | ≈ 75 BPM | 0,4–142,5 s | no | **Recorrido «el mar».** Pensada para el Ep. 2 (el préstamo que llega por el Atlántico y la plata que se va por el Pacífico). Identificador de Suno y fecha: **[VERIFICAR]** (no constan). Usada ya en Ep. 1 s06–s07 (música v3) y en el Ep. 2 v4 (propuesta, columna del episodio: tres tramos seguidos de la pista, `tp` 1,2–141,4 s, en s03–s08). |

### B · Suno de Gerson, Prólogo (10-nov-2026, plan **Pro**)

En git quedan los recortes por escena de `public/videos/001-el-hombre/musica/`; los maestros WAV llegaron el 5-dic-2026 (Drive de Gerson → `historia/musica/suno/drive/V01_mus-*.wav`, fuera de git y de R2; tabla al final de esta sección). Origen en `videos/001-el-hombre/fuentes.md` (línea de la música de s00 a s06). Licencia: uso comercial según el plan Pro de Suno; **[VERIFICAR]** los términos vigentes y anotar el enlace de cada canción.

| Recorte | Duración | LUFS | Tonalidad (inf.) | Carácter |
|---|---:|---:|---|---|
| `001/s00-tajadas` | 33,5 s | −18,5 | re menor | Pulso frío por cada tajada; acorde grave que crece. |
| `001/s01-el-hombre`, `s02-el-hombre` | 9,5 s, 26,3 s | −19,9, −18,0 | re menor | Retrato; cama. |
| `001/s03-pais-nuevo` | 39,0 s | −18,5 | sol mayor | Pareja, abierta. |
| `001/s04-tres-velocidades`, `s04-capas` | 53,5 s, 71,0 s | −15,8, −13,8 | si menor, re menor | Capas que entran de a una. |
| `001/s05-aprender-a-medir` | 91,0 s | −17,4 | fa mayor, ≈ 73 BPM | **Calma, medida, 2 onsets por segundo.** Remanso para una cuenta. Usada en Ep. 1 s09 (música v3). |
| `001/s06-la-deuda`, `s06-puente` | 34,8 s, 39,9 s | −17,7, −16,3 | re mayor, re menor | Puente muy quieto. |

**Maestros WAV de la familia B (Drive de Gerson, 5-dic-2026).** Siete `V01_mus-*.wav`, estéreo a 48 kHz. La correspondencia con los recortes de git se **midió** por correlación cruzada de la forma de onda (`videos/002-saqueo-patriota/musica_maestros.py`, resultado en `musica_maestros.json`): `lag` es el segundo del WAV que cae en el segundo 0 del MP3 (segundo del WAV = segundo del MP3 + lag; un lag negativo es silencio que el MP3 lleva delante). Tonalidad inferida del croma; el tempo del detector de librosa sale doblado o triplicado en las capas E (136, 144, 185) y no se toma: el pulso de `tres-velocidades` medido en el MP3 es de ≈ 67 BPM.

| WAV | Duración | LUFS | Tonalidad (inf.) | Corresponde a (recorte de git) | lag | Parecido medido |
|---|---:|---:|---|---|---:|---|
| `V01_mus01_ver03` | 34,8 s | −16,9 | re menor | `001/s00-tajadas` (entero); también `s00-p6` (montaje, lag +0,11 s) | −0,29 s | r = 1,000 mediana, 0,981 mínimo (11 de 11 ventanas de 3 s > 0,95); el MP3 sale a 0,84 del nivel del WAV |
| `V01_mus02_ver02` | 39,6 s | −17,0 | re menor | `001/s02-el-hombre` (entero); `s01-el-hombre` (lag −0,49 s); `s02-p6` (montaje) | +8,573 s | r = 1,000 (8 de 8 ventanas); `s01-el-hombre` 3 de 3; ganancia MP3/WAV 0,85 |
| `V01_mus03_ver01_5` | 45,6 s | −16,7 | sol mayor | `001/s03-pais-nuevo` (entero); `s03-p6` (montaje) | +6,050 s | r = 1,000 (13 de 13 ventanas); ganancia 0,81 |
| `V01_mus-G_ver01_3` | 34,5 s | −13,3 | re mayor (r croma 0,75) | `001/s06-la-deuda`; `s05-p6` (montaje, lag +0,22 s, primeros 27 s) | −1,870 s | r = 1,000 mediana, 10 de 11 ventanas > 0,95 (la última baja a 0,90: fundido de salida del MP3); ganancia 0,54 |
| `V01_mus-E01_ver01_2` | 54,8 s | −16,3 | sol mayor | **capa** de `001/s04-tres-velocidades` | −10,415 s | ver abajo |
| `V01_mus-E02_ver01_2` | 44,9 s | −15,7 | re mayor | **capa** de `001/s04-tres-velocidades` | −17,801 s | ver abajo |
| `V01_mus-E03_ver01_5` | 39,8 s | −17,7 | re mayor | **capa** de `001/s04-tres-velocidades` | −24,171 s | ver abajo |

- `s04-tres-velocidades` (53,5 s) **es la suma de E01, E02 y E03**, cada una con su desfase y ganancia (MP3/WAV ≈ 0,87, 0,73, 0,81) y encendida o apagada por tramos (de 32,5 a 38,5 s solo suena E03; E02 vuelve a 38,5 s y E01 a 45,5 s). Reconstruida con las tres, la diferencia contra el MP3 es de −33 dB de mediana (82 de 83 ventanas de 0,5 s a −24 dB o menos; r = 0,999): el piso del códec MP3.
- `001/s04-p6` (montaje del Prólogo) lleva las mismas tres capas (lags +1,50, −5,89, −12,26 s) **solo hasta el segundo ≈ 39**: de 39 a 57 s ningún WAV lo explica (residuo ≈ 0 dB). **No se da por demostrada**; sigue con su MP3.
- Sin maestro demostrado (ninguna ventana de 3 s pasa de 0,5 contra ningún WAV de la carpeta, ni los `V01_mus` ni los `ep1-*`, salvo las tres pistas que se dicen enseguida): `s05-aprender-a-medir`, `s07-p6`, `s08-p6`, `s06-puente`, `s02-nadador`, `s05-medir` (001), `s07-tema`. `s04-capas` (r ≈ 0,7 de 33 s en adelante), `s03-epoca` (≈ 0,6) y `s06-puente` (≈ 0,5) muestran un parecido flojo con un punto fijo de `V01_mus01_ver03` repetido a lo largo de la pista (una nota sostenida estirada o en bucle): es un indicio de parentesco, no una prueba; siguen con su MP3. `s00-gancho` no corresponde a ningún `V01_mus`.
- Los WAV son más largos que los recortes: `tajadas` +1,5 s de cola, `el-hombre` +4,7 s, `pais-nuevo` +0,5 s, `la-deuda` +1,6 s. Nada de eso estaba en git.
- Licencia: igual que el resto de la familia B (plan **Pro** de Suno, 10-nov-2026): **[VERIFICAR]**.

### C · Sintetizado con `scripts/generar_audio.py` (material propio, sin licencias de terceros; **provisional**)

`000-quiroz/musica/s01…s11` (todas en re menor, 31–90 s; las once pistas «de la biblioteca» del Prólogo) y `001-el-hombre/musica/s07-tema.mp3`: **el tema del canal provisional** (27,5 s, −15,3 LUFS, re menor, audible 0,5–22,5 s, lleno de 0 a 15,5 s). Sigue siendo el tema hasta que Gerson elija el definitivo. Hay también `s05-medir`, `s00-gancho`, `s01-entrada`, `s02-nadador`, `s03-epoca` en 001 (origen sin anotar: **[VERIFICAR]**).

### D · Música del Ep. 2 (`002-saqueo-patriota/musica/sNN-a1…a3.mp3`)

No es una pista aparte: son **montajes continuos provisionales** de recortes de las familias B y C (Prólogo y `000`) y de los `-animatic` del Ep. 3 (`002…/musica_construir.py`). Sirven como referencia de lo que Gerson oyó, no como fuente nueva. La pista propia del Ep. 2 es `ep2-recorrido_v1` (A). Las demás pistas del Ep. 2 (`ep2-tension`, `-respiro`, `-golpe`, `-cierre`) **no existen todavía**.

### E · ElevenLabs Music v2.5 vía Higgsfield (**candidatas**, nunca aprobadas por Gerson)

Licencia `[VERIFICAR]`: términos de ElevenLabs Music a través de Higgsfield para uso comercial y monetización (`videos/003-la-deuda-defraudada/fuentes_musica_v5.md`). No se usan hasta decidir si se acepta el cambio de Suno a ElevenLabs.

| Archivo (`historia/musica/suno/`, fuera de git) | Duración | LUFS | Tonalidad (inf.) | Nota |
|---|---:|---:|---|---|
| `ep1-tension-c1`, `ep1-respiro-c1`, `ep1-recorrido-c1`, `ep1-golpe-c1`, `ep1-rebelion-c1`, `ep1-cierre-c1` | 140–150 s | −13,7 a −20,5 | no coinciden con las de Suno (p. ej. respiro en re mayor, golpe en mi mayor) | Candidatas del 3-dic; sin stems. |
| `serie-mascotas-c1` | 70,0 s | −16,7 | do# mayor | Candidata. |
| `tema-canal-c1` | 75,0 s | −17,9 | sol menor | **Candidata al tema del canal**; sin escuchar. |
| `ep3-{tension,respiro,recorrido,golpe,cierre}-{a,b}` (+ `tension-c`) en `public/videos/003-la-deuda-defraudada/musica/suno/` | 90–150 s | −14,1 a −23,6 | do menor / do mayor (salón de 1850) | **Color propio del Ep. 3** (do menor, piano de salón); no sirven para el barroco colonial, sí para 1850. |

## Compatibilidad entre pistas

Similitud del croma medio (1 = misma paleta de notas), medida el 5-dic-2026. **Es un indicio, no una garantía: no se escuchó ningún empalme.** Dos familias:

- **Familia mi menor:** `tension` ↔ `recorrido` 0,99; con `mascotas` 0,91–0,94.
- **Familia plana-sol/do:** `respiro`, `golpe`, `rebelion`, `cierre`, `ep2-recorrido`, `aprender-a-medir`, tema provisional: entre 0,86 y 0,97 entre sí (p. ej. `cierre` ↔ `aprender-a-medir` 0,97).
- **Entre familias** (el empalme más arriesgado): `tension`/`recorrido` con `respiro`, `golpe`, `rebelion`, `cierre` dan 0,77–0,83; con `ep2-recorrido` 0,66–0,71. Se evita, o se hace con un fundido largo en un respiro de montaje.

Tonalidades parecidas no bastan para sonar bien juntas; la prueba es de oído, y todavía no se hizo.

## Estado de uso (5-dic-2026)

| Episodio | Música | Dónde |
|---|---|---|
| Prólogo (001) | Familia B y C, montaje continuo | `001-el-hombre/musica/sNN-p6.mp3` |
| Ep. 1 (005) | **Música v3: continua, biblioteca común** (A, B y tema provisional) | `005-…/musica/sNN-m3*.mp3`; plan en `musica_v3_2026-12-05.md` |
| Ep. 2 (002) | **Música v3 continua** (B y C; `tajadas`, `país nuevo`, `la deuda`, `el hombre` y `tres velocidades` leídas de los WAV de Drive desde el 5-dic); `ep2-recorrido_v1` aún sin montar | `002-…/musica/sNN-m3*.mp3`; `musica_v3_2026-12-05.md` |
| Ep. 2 (002), **v4 (propuesta, sin escuchar)** | **Familia A + `ep2-recorrido_v1` de columna**, sin repetir ningún tramo: `ep1-tension_v2` (s00–s02 y s03, dos tramos), `ep1-recorrido_v1` (s01–s02), `ep1-golpe_v1` (tres tramos: s03 hasta el silencio, s05 la bolsa, s08 el papel de la quinta parte), `ep2-recorrido_v1` (tres tramos: s03–s04 Londres, s05–s06 la plata por mar, s07–s08 el guano), `ep1-respiro_v1` (s04–s05 y s08), `ep1-cierre_v1` (s06–s07 y s09), `ep1-rebelion_v1` (s07 el guano y s09 los desenlaces); de apoyo, porque la familia A sin repetir no alcanza para 18 min: `V01_mus-G` (la deuda), `aprender-a-medir` y el tema provisional (final). Un solo cruce de familia (tensión → golpe, s03, fundido de 5 s); `serie-mascotas` no se usa. Silencio de s03 mantenido (2,08 s). | `002-…/musica/sNN-m4*.mp3`; `musica_v4_2026-12-05.md`, `musica_v4_piezas.json` (formato de `musica_v2.json`; el animatic sigue leyendo la v3 hasta que Gerson decida) |
| Ep. 3 (003) | v5/v6 con estados y ausencias (E): **hay que revisarla con la regla nueva** | `003-…/musica/sNN-m5*.mp3`, `sNN-m6*.mp3` |
| Ep. 4, Ep. 5 | sin música | — |
