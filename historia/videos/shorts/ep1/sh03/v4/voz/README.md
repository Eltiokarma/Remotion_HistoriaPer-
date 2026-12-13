# Voz de sh03 V4

Esta es la voz V3 con los cuatro cambios de guion que dictó Karma el 2026-12-12 (`../voz_trabajo.txt`). La
hizo la silla VOZ ese mismo día. Lo que no cambió es la voz V3 tal cual: no se regeneró.

| # | Antes (V3) | Ahora (V4) | Cómo |
|---|---|---|---|
| 1 | «Perú, mil seiscientos noventa y seis.» | «**Virreinato del Perú**, mil seiscientos noventa y seis.» | T1 regenerado entero |
| 2 | «… del rey de España. Era un cargo que se podía conseguir de más de una forma.» [PAUSA 1.5] | «… del rey de España.» [PAUSA 1.0] | cortado en la onda de V3 |
| 3 | «¿Y el comerciante que compró el virreinato?» | «**¿Y qué pasó con él?**» (mismo [curious]) | T7a regenerado entero |
| 4 | «Y luego, el de virrey.» | «Y luego, el de **virrey del Perú**.» | en la misma toma de T7a |

- **Voz:** «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`).
- **Modelo:** `eleven_v4`, con el ajuste B: stability 0.35, similarity_boost 0.8, style 0.35, `language_code` es. Sin `speed`.
- **Continuidad:** T1 lleva `next_text` = P2 ya sin «Era un cargo…»; T7a lleva `previous_text` = el golpe y
  `next_text` = T7b.
- **Base:** el MP3 de V3. Las tomas originales de V3 no se guardaron, así que lo que no cambió pasa por una segunda
  codificación MP3 a 128 kb/s.

| Archivo | Qué es |
|---|---|
| `sh03_v4_voz.mp3` | La voz montada, mono, a 128 kb/s |
| `palabras.json` | Scribe (`scribe_v1`) sobre el MP3 final, en el formato de V3 |
| `tiempos.json` | Frases con su inicio, fin y ritmo; las pausas; el ritmo por párrafo; los hits del golpe |
| `cotejo.json` | Comparación palabra por palabra con el guion nuevo, más el nivel |
| `generacion.json` | Pedido de cada toma, cuál se eligió y por qué, y el montaje pieza por pieza |
| `mapa_v3_a_v4.json` | Correspondencia de tiempos V3 → V4, para mover la animación |

## Mapa V3 → V4 (para la animación)

`mapa_v3_a_v4.json` tiene tres partes:

- **`desfase_constante`**: los tramos de V3 que pasaron intactos, con su desfase exacto, sacado del montaje
  por muestras. Un tiempo de V3 que cae ahí se lleva a V4 sumándole el desfase:

  | V3 (s) | V4 (s) | Desfase | Qué |
  |---|---|---|---|
  | 14,775–20,548 | 15,385–21,158 | **+0,610** | pausa tras «abajo.» y P2 hasta «España.» |
  | 24,421–131,511 | 21,143–128,233 | **−3,278** | P3 a P6, el golpe y el [SILENCIO 1.6] |
  | 158,883–final | 155,703–final | **−3,180** | T7b entero («Cayó enfermo…» hasta «pesos.») |

- **`anclas`**: 868 pares `{v3_s, v4_s, palabra}`, con el inicio y el fin de cada una de las 433 palabras comunes, más
  el inicio (0) y el fin del archivo. Es **estrictamente creciente** en las dos voces (comprobado). En los tramos
  intactos, `v4_s` viene del desfase exacto (y `v4_scribe` guarda lo que dijo Scribe). En T1 y T7a, que son
  tomas nuevas, sale de Scribe. Ahí el tiempo de las palabras se mueve de forma desigual, así que hay que
  interpolar entre anclas, no sumar un desfase.
- **`cambios`**: lo que no tiene correspondencia. Los límites van del fin de la palabra común anterior al inicio
  de la siguiente:

  | Tipo | V3 (s) | V4 (s) | Texto V3 → V4 |
  |---|---|---|---|
  | reemplazo | 0,00–0,10 | 0,00–0,88 | — → «Virreinato del» |
  | corte | 20,40–25,42 | 21,02–22,14 | «Era un cargo… una forma.» → — |
  | reemplazo | 137,98–140,34 | 134,96–136,38 | «el comerciante que compró el virreinato?» → «qué pasó con él?» |
  | reemplazo | 154,08–154,52 | 150,28–151,26 | — → «del Perú.» |

**Desfase total:** −3,16 s según ffprobe (179,304 → 176,144 s). Medido por muestras y con Scribe, el desfase
desde «Lima.» hasta el final es de −3,18 s. La diferencia es el relleno de los marcos MP3 al final del archivo.
A 30 fps son unos 95 cuadros menos.

## Mediciones

Medido en este contenedor (la sesión en la nube) con ffmpeg (`ebur128`, `silencedetect`), ffprobe y Scribe,
sobre el MP3 final:

- **Duración:** 176,14 s, es decir **2:56** (V3: 179,30 s).
- **Nivel:** −16,0 LUFS integrados, LRA de 3,8 LU y pico real de −2,1 dBTP. Las tomas nuevas se igualaron a la
  sonoridad del tramo de V3 que reemplazan (+7,6 dB en T1 y +7,9 dB en T7a) y pasaron por el mismo limitador de
  V3, a −2,2 dBFS. Antes de codificar se subió todo 0,4 dB, porque el `libmp3lame` de este contenedor baja
  0,4–0,5 dB en mono (lo medí con un seno, con ruido rosa y recodificando V3).
- **Peso:** 2,82 MB.
- **Cotejo:** 457 de 457 palabras, el **100 %**, sin diferencias ni eventos de audio. «Virreinato del Perú»,
  «qué pasó con él» y «virrey del Perú» salen bien transcritos.
- **Empalmes:** los cuatro caen en aire, con fundidos de 5 a 20 ms. Medí la derivada máxima en ±50 ms de cada
  empalme: queda entre −62 y −49 dBFS, así que no hay salto de muestra. Nadie lo escuchó todavía.

### Pausas

Silencio real medido con `silencedetect` a −50 dB:

| Pausa | Objetivo | V3 | V4 |
|---|---|---|---|
| tras «de abajo» | 1,5 | 1,519 | 1,520 |
| **tras «España» (cambio 2)** | **1,0** | (1,513, tras «una forma») | **1,000** |
| tras «un libro» | 0,8 | 0,808 | 0,808 |
| tras «una parte» | — | 0,709 | 0,709 |
| tras «su provincia» | 1,0 | 1,012 | 1,012 |
| tras «la fuerza» | 1,0 | 1,011 | 1,011 |
| tras «más corta» | ~0,5 | 0,509 | 0,509 |
| **[SILENCIO 1.6] tras el golpe** | **1,6** | **1,615** | **1,615** |
| tras «llegar a Lima» (T7a → T7b) | 0,5 | 0,512 | 0,513 |
| tras «al Perú» | 0,8 | 0,813 | 0,813 |
| tras «le dieron» (antes de «Por tan solo») | 0,9 | 0,913 | 0,913 |

### Ritmo de los tramos nuevos

En sílabas por segundo de habla (núcleos vocálicos, de la primera a la última palabra de cada frase, como en V3):

| Frase | V3 | V4 |
|---|---|---|
| (Virreinato del) Perú, mil seiscientos noventa y seis. | 4,10 | 4,87 |
| Un comerciante paga doscientos cincuenta mil pesos… | 5,71 | 5,85 |
| Pagar por ese cargo tenía su lógica. | 6,57 | 6,50 |
| Quien lo compraba esperaba recuperar esa plata… | 6,50 | 6,40 |
| La venta de cargos duró hasta mil ochocientos doce… | 5,34 | 5,22 |
| ¿Y el comerciante que compró el virreinato? → **¿Y qué pasó con él?** | 6,91 | **4,81** |
| Se llamaba Francisco Núñez de Villavicencio. | 5,95 | 5,95 |
| Su fortuna venía de la familia de su madre… | 6,20 | 6,33 |
| Antes ya había comprado un título de noble… | 6,57 | 6,39 |
| Y luego, el de virrey (del Perú). | 4,48 | 5,29 |
| Pero nunca se sentó en el sillón. | 6,40 | 6,87 |
| Murió en el viaje, antes de llegar a Lima. | 6,93 | 6,48 |

Por tramo: T1 va a 5,93 síl/s (V3: 5,84) y T7a a 5,92 (V3: 6,05). Sus vecinos van así: P2 a 5,39, P3 a 5,56, el golpe
a 5,73 y T7b a 5,59. El promedio del resto, sin el golpe, es 5,64. Los dos tramos nuevos quedan dentro de lo que
ya tenía V3.

### Tomas

Hubo seis tomas, tres por tramo. Todas tienen el texto completo y ningún evento de audio.

| Tramo | Elegida | Por qué |
|---|---|---|
| T1 | t1 | Las tres son casi iguales. La t1 tiene el puente un poco más lento (6,50 y 6,43 síl/s), y sus pausas entre frases (0,62, 0,62 y 0,50 s) son las más parecidas a V3 (0,66, 0,60 y 0,58). |
| T7a | t1 | La pregunta nueva tiene más aire: 0,46 s antes y 0,60 s después, como en V3 (0,48 y 0,58). En la t3 entraba a 0,36 s de «Cañete.» y en la t2, a 0,40. Además, «Murió en el viaje…» baja de 6,93 a 6,54. |

## Lo que no convence

- **«Pero nunca se sentó en el sillón.»** quedó a 6,87 síl/s (medido). En V3 iba a 6,40, y salió igual en las
  tres tomas (6,55 a 6,87). Es la frase más rápida del tramo nuevo.
- **La entonación de la pregunta.** Según una estimación gruesa de la fundamental (inferido), «¿Y qué pasó con
  él?» sube en «qué pasó» (unos 210 Hz) y cae en «él» (unos 120 Hz). Eso es lo normal en una pregunta con «qué»,
  y la de V3 también caía. Si suena a pregunta curiosa **no lo comprobó nadie escuchando**.
- **Cómo suena «Virreinato del Perú» al abrir.** Por la fundamental, la frase no tiene un acento raro (inferido).
  Falta que alguien la escuche.
- **Segunda codificación.** Todo lo que viene de V3 pasó dos veces por MP3 a 128 kb/s. No lo medí como pérdida
  audible. Si se nota, la salida es regenerar desde las tomas, pero las de V3 no se guardaron.
- **Las tomas nuevas no están en R2.** Están en el scratchpad de la sesión, como las de V3. Si hace falta rehacer el
  montaje, se pueden regenerar con los pedidos de `generacion.json`, aunque no saldrían idénticas.

## Silencios añadidos (auditoría de dirección, 2026-12-12)

Con la voz V4 había tres tramos de voz de más de 25 s sin una pausa de párrafo de 1 s o más (22–72 s, 94–127 s y 128–176 s;
`historia/CLAUDE.md` §8). Se alargaron cinco pausas **en la onda**, sin regenerar: silencio digital insertado en el punto de menor
energía de cada pausa (−71 a −82 dBFS), un número entero de cuadros cada uno. Total **+2,433 s (73 cuadros)**: la voz pasa de
176,144 a **178,573 s** (ffprobe), la composición de 5285 a **5358 cuadros**.

| Después de | Antes de | Pausa antes → ahora (s) | Por qué |
|---|---|---|---|
| «desterrar.» | «Y abajo de todo» | 0,60 → 1,07 | el tercer escalón (arriba · debajo · abajo de todo) llega con aire, como los otros dos |
| «parte.» | «Y el cargo de corregidor» | 0,76 → 1,49 | cambio de párrafo del guion: respiro de párrafo |
| «pagar.» | «Y la revisita descubrió» | 0,52 → 1,05 | el giro del párrafo |
| «Sevilla.» | «Antes ya había comprado» | 0,80 → 1,10 | de la familia al título |
| «Perú.» | «¿Era corrupto?» | 0,90 → 1,30 | fin del párrafo de Acapulco ([PAUSA 0.8]) |

- `sh03_v4_voz.mp3` se volvió a codificar a 128 kb/s desde la decodificación de la anterior (tercera generación MP3 en lo que no
  cambió) con +0,5 dB: la codificación baja 0,5 LU y así sigue en −16,0 LUFS, pico −2,0 dBFS. La copia de `public/` (80 kb/s) sale
  de la misma onda sin ganancia y mide −16,5 LUFS, como antes (la composición le suma +0,5 dB).
- `palabras.json`, `tiempos.json` y `mapa_v3_a_v4.json` llevan los tiempos ya desplazados (no se volvió a transcribir: el desplazamiento
  es exacto, comprobado por correlación con la onda anterior, ≤ 2 muestras). El mapa lista los puntos en `silencios_añadidos`.
  `cotejo.json` y `generacion.json` siguen con los tiempos de antes de los silencios.

## Apertura V4c: «El conde de Cañete» (2026-12-13)

Pedido de Karma: «Al principio del video decimos "Un comerciante"... tenemos que decir "El Conde de cañete", porque luego no
mencionamos ese título hasta cuando preguntamos "qué pasó con el conde..?"». Dato: `../../biblia.md` l. 36–37 (Quiroz p. 71, n. 25:
«El comerciante Francisco de Villavicencio, conde de Cañete»).

| Antes | Ahora | Cómo |
|---|---|---|
| «Un comerciante paga doscientos cincuenta mil pesos por ser virrey.» | «**El conde de Cañete, un comerciante,** paga doscientos cincuenta mil pesos por ser virrey.» | solo esa frase regenerada (3 tomas) y empalmada en la onda |

- **Voz y ajuste:** los de siempre («Joder Jolines», `eleven_v4`, ajuste B, `language_code` es, sin `speed`). `previous_text` = «Virreinato
  del Perú, mil seiscientos noventa y seis.»; `next_text` = las dos frases siguientes de T1. Pedidos y tomas en `generacion.json` ·
  `apertura_v4c`.
- **Toma elegida: T1c_t1** (medido / inferido). Las tres dicen el texto completo (Scribe) y sin eventos de audio. Elegí la t1 porque es la
  que más se parece a la voz que la rodea: su espectro (centroide 325 Hz; graves 80–300 Hz a +3,2 dB sobre 300–3000 Hz) queda entre el
  de «Virreinato… 1696» (327 Hz, +3,6 dB) y el de «Pagar… abajo» (508 Hz, −2,1 dB), y su «virrey.» cae como el de la toma vieja
  (fundamental ≈ 96 Hz contra ≈ 93 Hz). La t2 parece terminar «virrey.» en alto (≈ 191 Hz; puede ser un error de octava del estimador);
  la t3 es casi igual a la t1, con los graves más lejos de las vecinas. **Nadie la escuchó todavía.**
- **Empalme:** la onda V4 se corta en 3,8075 s (−72 dBFS, después de la inspiración que sigue a «1696.», justo antes de «Un») y se
  retoma en el aire antes de «Pagar» (7,4585 s, −80 dBFS); en medio, la toma (0,0645–5,8155 s) con +6,17 dB (iguala la sonoridad de la
  frase que reemplaza, −16,2 LUFS) y el limitador de V3/V4 (−2,2 dBFS). Fundidos cruzados de 10 ms en aire. Derivada máxima junto a los
  empalmes: −62 y −63 dBFS (sin salto de muestra).
- **El tic de «noventa y seis» y la pausa:** el tic suena en el cuadro V3 29 (0,97 s → V4 ≈ 1,65 s, en «mil seiscientos…»), antes del empalme: no se mueve. La pausa tras
  «1696.» queda en 0,64 s palabra a palabra (antes 0,62) con la inspiración original; la de «virrey.» → «Pagar», en 0,56 s (antes 0,62).
- **Lo que se agrega:** **+2,100 s exactos = 63 cuadros** (92 610 muestras) **desde 3,81 s**. Todo lo que sigue se corrió eso mismo: en
  `palabras.json`, `tiempos.json` (frases, pausas, ritmo, hits: el golpe pasa al cuadro 3833) y `mapa_v3_a_v4.json` (anclas, tramos de
  desfase constante, cambios y `silencios_añadidos` · `v4_s`). Comprobado con Scribe sobre el MP3 final: 426 de las 428 palabras
  posteriores caen a ±0,05 s del tiempo corrido (las otras dos, «4» y «¿Era», son ruido de Scribe ya conocido).
- **Duración:** 180,663 s por ffprobe (antes 178,573); `DURACION_V4` 5358 → **5420** cuadros. (El MP3 nuevo trae 10 ms menos de relleno
  al final: por eso son 62 cuadros más de composición y no 63.)
- **Nivel:** `sh03_v4_voz.mp3` a 128 kb/s con +0,4 dB: **−16,0 LUFS**, LRA 3,9 LU, pico **−2,0 dBTP**. La copia de
  `public/shorts/ep1/sh03/animatic_v4/` a 80 kb/s con −0,1 dB: −16,5 LUFS (la composición le suma +0,5 dB), pico −2,3 dBTP.
- **Cotejo:** 461 de 461 palabras (100 %), sin diferencias ni eventos de audio (`cotejo.json`).
- **Costo:** lo que no cambió pasa por una **cuarta** codificación MP3 (desconocido de oído). Las tomas siguen sin estar en R2 (están en
  el scratchpad de la sesión, como las de V3 y V4).
- **La imagen:** en el mapa, «Un» (V3) corresponde a «un» (V4); para la IMAGEN, `retiempo.ts` · `APERTURA` hace entrar al comerciante con
  «El» y estira su pose quieta sobre «conde de Cañete, un comerciante» hasta «paga». El rótulo «el conde de Cañete / comerciante» entra
  con «conde» y su segunda línea con «comerciante» (`PlanosB1B2` · P1). Informe completo: `../apertura_v4c.md`.

## Cierre V4d: «el cargo que le dieron» (2026-12-13)

Decisión de Karma: «Sobre cambiar la voz, sí, cámbiala.» El virreinato era un cargo, no un título (el rótulo de R9 ya decía «virrey del
Perú · cargo comprado»).

| Antes | Ahora | Cómo |
|---|---|---|
| «Lo único seguro es lo que pagó y el título que le dieron.» | «Lo único seguro es lo que pagó y el **cargo** que le dieron.» | solo esa frase regenerada (3 tomas) y empalmada en la onda |

- **Voz y ajuste:** los de siempre («Joder Jolines», `eleven_v4`, ajuste B, `language_code` es, sin `speed`), con `[calm]` como en el guion.
  `previous_text` = «¿Era corrupto? No alcanzó a gobernar, así que no se le conoce ningún robo.»; `next_text` = «Por tan solo doscientos
  cincuenta mil pesos.». Pedidos y tomas en `generacion.json` · `cierre_v4d`.
- **Toma elegida: T7c_t1** (medido / inferido). Las tres dicen el texto completo (Scribe), sin eventos de audio. La t1 es la que más se
  parece a lo que la rodea: graves 80–300 Hz a +0,3 dB sobre 300–3000 Hz (t2 −1,1; t3 −0,1; la frase vieja +2,5; las vecinas +2,7 y
  +3,2: ninguna toma llega a la cercanía de la vieja, la t1 es la que menos se aleja); «dieron» queda en suspenso hacia «Por tan solo» como
  en la vieja (la fundamental sube a ≈ 198 Hz; la vieja, ≈ 218 Hz; la t2 sube a ≈ 252, más pregunta que suspenso); pausas internas 0,22 y
  0,32 s (la vieja: 0,24 y 0,32). Va a 5,79 síl/s (la vieja, 5,71). **Nadie la escuchó todavía.**
- **Empalme:** la onda V4 se corta en 171,30 s (aire a −79 dBFS entre «robo.» y «Lo») y se retoma en el aire antes de «Por» (V4 anterior
  175,02 s, −80 dBFS); en medio, la toma entera (3,520 s) con +7,7 dB (iguala la sonoridad de la frase que reemplaza, −15,2 LUFS) y el
  limitador de V3/V4 (−2,2 dBFS). Fundidos cruzados de 10 ms en aire. Derivada máxima en ±5 ms de los empalmes: −81 y −70 dBFS.
- **Las pausas:** tras «robo.», 0,65 s palabra a palabra (antes 0,64). Antes de «Por tan solo», silencio a −50 dB de **0,914 s** (antes
  0,913): la pausa queda como estaba, y «Por tan solo doscientos cincuenta mil pesos.» es la misma onda, solo corrida.
- **Cuánto se corrió:** **−0,200 s exactos = −6 cuadros (8820 muestras) desde 174,82 s** (V4 nuevo; 175,02 en el anterior). Lo de antes
  de 171,30 s no se movió. Comprobado con Scribe sobre el MP3 final: las 6 palabras posteriores caen a ±0,02 s del tiempo corrido.
- **Duración:** 180,480 s por ffprobe (antes 180,663); `DURACION_V4` 5420 → **5415** cuadros (el relleno MP3 del final cambió 17 ms).
- **Nivel:** `sh03_v4_voz.mp3` a 128 kb/s con +0,5 dB: **−16,0 LUFS**, LRA 3,8 LU, pico **−1,9 dBTP**. La copia de `public/` a 80 kb/s sin
  ganancia: −16,5 LUFS, pico −2,1 dBTP.
- **Cotejo:** 461 de 461 palabras (100 %), sin diferencias ni eventos de audio (`cotejo.json`).
- **Mapa:** «título» (V3) y «cargo» (V4) son un `cambio` de tipo reemplazo, pero sus anclas se emparejan para la imagen: el rótulo «virrey
  del Perú · cargo comprado» de R9 entra con «cargo» (`BR.cargo`, antes `titulo2`).
- **Costo:** quinta codificación MP3 de lo que no cambió (desconocido de oído). Las tomas están en el scratchpad de la sesión, no en R2.
  Informe completo: `../cierre_v4d.md`.

## Virrey V4e: «¿Y el virrey, cómo recuperaba lo que pagó?» (2026-12-13)

Decisión de Karma (dueño), aprobada tras oír el borrador: se quita «Pero en el camino, alguien se quedaba con una parte.» y entra el
párrafo del virrey. Fuentes: `../../biblia.md` · Registro, «V4e · el virrey» (Quiroz 2013, pp. 68, 70–71 y 122).

| Antes | Ahora | Cómo |
|---|---|---|
| «Pero en el camino, alguien se quedaba con una parte.» | «Así, la Corona ganaba dos veces: cobraba por los cargos y recibía el tributo en sus cajas. ¿Y el virrey, cómo recuperaba lo que pagó? Repartiendo puestos: el que quería uno le llevaba regalos. También cobraba comisiones y hacía negocios por su cuenta, aunque el rey ya empezaba a prohibirlos.» | el párrafo en una toma (3 tomas; Karma eligió la t2 al oírlas) y empalmado en la onda |

- **Voz y ajuste:** los de siempre («Joder Jolines», `eleven_v4`, ajuste B, `language_code` es, sin `speed`), con `[serious]`, `[curious]` y
  `[calm]`. `previous_text` = «El corregidor cobraba el tributo… de un libro.»; `next_text` = «Y el cargo de corregidor también se vendía.».
  Pedidos y Scribe de las tres tomas en `generacion.json` · `virrey_v4e`.
- **El empalme aprobado, reproducido:** V4 hasta c1 = 55,549569 s (muestra 2 449 736, el punto de menor energía entre «libro.» y «Pero») +
  0,02 s de silencio + T3v_t2 [0; 18,75 s) con +6,1 dB y fundidos de 10 ms + 0,85 s de silencio + V4 desde c2 = 59,764875 s (muestra
  2 635 631, 0,24 s antes de «Y el cargo»). Derivada máxima junto a los cuatro empalmes: −76, −67, −77 y −76 dBFS.
- **El limitador:** con +6,1 dB la toma pasa de 0 dBFS (pico +3,0): el borrador en PCM de 16 bits recortaba en seco 164 muestras. Aquí la
  toma pasa por el limitador de V3/V4 (alimiter a −2,2 dBFS sobremuestreado a 176,4 kHz) antes de sumarse, como las otras tomas nuevas;
  en el tramo nuevo, la diferencia con el MP3 que oyó Karma (que también llevaba limitador) es −30,7 dB (medido por correlación).
- **Cuánto se corrió:** **+15,404694 s exactos (679 347 muestras; 462,1 cuadros) desde 59,765 s del V4 anterior.** Comprobado con Scribe
  sobre el MP3 final: 298 de las 299 palabras posteriores a ±0,05 s del tiempo corrido (la otra, «¿Era», es ruido de Scribe ya conocido).
- **Duración:** 195,866 s por ffprobe (antes 180,48); `DURACION_V4` 5415 → **5876** cuadros.
- **Nivel:** `sh03_v4_voz.mp3` a 128 kb/s con +0,5 dB: **−16,0 LUFS**, LRA 3,7 LU, pico **−1,9 dBTP**. Copia de `public/` a 80 kb/s sin
  ganancia: −16,5 LUFS, pico −2,1 dBTP.
- **Cotejo:** 501 de 501 palabras (100 %), sin diferencias ni eventos de audio (`cotejo.json`).
- **Pausas:** tras «libro.», 0,748 s de silencio a −50 dB (antes 0,808); antes de «Y el cargo», 1,197 s (antes 1,442, con el silencio que
  la auditoría del 12-12 había añadido tras «parte.», que se fue con la frase). Las dos quedan algo cortas respecto del guion (0,8 y 1,5 s):
  es el empalme que oyó y aprobó Karma, no se tocó.
- **Pendiente de §8:** desde «Y abajo de todo» (35,0 s) hasta «prohibirlos.» (74,2 s) la voz no tiene ninguna pausa de 1 s o más (39 s
  seguidos; el tope es 25 s). Si se quiere cumplir, la salida es la de la auditoría del 12-12: alargar en la onda la pausa tras «libro.»
  o tras «cajas.»/«pagó?»; no lo hice sin oírlo.
- **Mapa:** el párrafo nuevo no tiene equivalente V3; va en `cambios` como «inserción» (V3 55,52–59,98 ↔ V4 54,81–75,41), las 20 anclas
  de «Pero … parte.» salen, y todo lo posterior va +15,405 s. Para la imagen, `retiempo.ts` · `VIRREY` sostiene el libro (Q12) y dibuja
  los planos nuevos en segundos V4 (`planos/PlanosVirreyV4e.tsx`). Informe completo: `../virrey_v4e.md`.
- **Costo:** sexta codificación MP3 de lo que no cambió (desconocido de oído). Las tres tomas están en el scratchpad de la sesión, no en R2.
