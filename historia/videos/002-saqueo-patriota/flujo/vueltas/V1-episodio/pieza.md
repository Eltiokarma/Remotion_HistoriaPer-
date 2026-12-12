# Pieza · V1-episodio (Ep. 2 «Saqueo patriota») · silla del Constructor

**Skill:** `canal-historia`, invocado con la herramienta Skill. La frase, de su §5 «Verificar antes de decir "listo"»:
> «Si algo era intermitente, varios renders limpios no lo descartan: decirlo así.»

- **Commit base:** `85cd0d32a3bf485a8bec2d803cf639e2fdbc869e`. Al empezar, HEAD era `c739ffe0`. Durante la vuelta entraron dos commits
  de otra sesión, `f596bb82` (el encargo) y `85cd0d32` (la biblia). Ninguno toca el motor, `escenas.json` ni la voz.
- **Máquina:** el contenedor de la sesión (Intel Xeon @ 2,30 GHz, 4 hilos, 15 GB). No es la laptop de render: estos tiempos no
  se trasladan a ella.
- **No se hizo:** commits, cambios en `roadmap/`, R2, `escenas.json`, `musica_*.json`, los mp3 o los guiones, render de video,
  ni `musica_construir.py`.

## Qué es

Una tira en grises con 61 cuadros, uno por fila de `flujo/tablero.json`. Cada cuadro sale del motor actual, con la voz v7 ya
grabada, en el momento en que su párrafo queda completo. Bajo cada cuadro van el id de la fila y el tramo **estimado** sobre
`guion-v8.md`, a 140 palabras por minuto más las pausas escritas.

## Rutas (todas en `historia/videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/`)

| Archivo | Qué es |
|---|---|
| `tira_v1.jpg` | La tira entera: 61 celdas, 8 columnas, 2988 × 2096 |
| `tira_v1_acto1.jpg` … `tira_v1_acto5.jpg` | Una tira por acto, a 5 columnas (1 = s00–s01, 2 = s02–s03, 3 = s04–s05, 4 = s06–s07, 5 = s08–s09) |
| `cuadros/<fila>.png` | Los 61 cuadros del motor, en grises, a 360 × 203 |
| `tiempos_v1.json` | Por fila, `estimado_v8` (palabras, habla, pausas, inicio y fin) y `motor_v7` (inicio, fin de la voz, inicio del párrafo siguiente, segundo y cuadro del episodio que se sacó) |
| `tiempos_v1.py` | Escribe `tiempos_v1.json` |
| `cuadros_v1.sh` | Saca los cuadros: tiempos, después `cuadros_episodio.mjs`, después grises a 360 px |
| `armar_tira.py` | Arma las seis tiras con los cuadros y los bocetos que haya en ese momento |
| `bocetos/` | De la silla de Imagen (no lo escribe el Constructor) |

## Cómo se calcularon los tiempos

- **Estimado (v8):** se toman los párrafos bajo `**VO:**` de cada `## ESC n` de `guion-v8.md`. Son 61, igual que las filas del
  tablero, y coinciden escena por escena. Para cada párrafo:
  - se quitan los comentarios HTML y las marcas entre corchetes;
  - se cuentan las palabras;
  - habla = palabras / 140 × 60;
  - se suman las `[PAUSA n s]` y `[SILENCIO n s]` escritas.

  Los párrafos se encadenan desde 0, sin colas ni apertura entre escenas. **Total estimado: 1376,9 s (22:57).** A 140
  palabras por minuto sale mucho más largo que la voz real: la v7 medida dura 1080,9 s en el motor, con las colas. El guion
  calcula su propia estimación a 3,15 palabras por segundo, que son unas 189 por minuto.
- **Motor (voz v7):** las frases de `narracion_tiempos.json` (segundos del MP3) se reparten por párrafo de `guion-v7.md`. El
  límite entre párrafos se afina con `voz_palabras.json`:
  - se descartan las palabras de duración cero, porque whisper las inventa en los silencios (en s03 inventó «¿Qué pasó con los
    que perdieron algo?»);
  - se cortan en el `hasta` de la frase + 0,3 s, para que no cuente «Kiros», que es «Quiroz» mal oído.

  Después se pasa a segundos de escena con los `voz_respiros`, como `vozAEscena` en `src/direction/voz.ts`, y las escenas se
  encadenan como `cuadros_episodio.mjs` (duración + respiros + cola). **El cuadro de cada fila se toma 0,3 s antes de que
  empiece el párrafo siguiente.** En el último párrafo de cada escena, 0,3 s antes de que la escena termine. En todos los
  casos el cuadro queda después del fin de la voz: entre el fin de la voz y el párrafo siguiente hay al menos 0,6 s en todas
  las filas.
- `npm run escaleta -- 002-saqueo-patriota` **no sirve para esta estimación**: lee la voz real (`narracion_tiempos.json`) y no
  la v8 a 140 palabras por minuto. Escribió `escaleta.md` (18:01,2) y salió con error al cargar las fuentes (`ERR_INVALID_URL`
  en `fuentes.ts`, que corre fuera del navegador). El archivo no estaba versionado: se borró, y queda una copia fuera del repo,
  en el scratchpad de la sesión. Ningún archivo versionado quedó cambiado (`git status` limpio salvo esta carpeta).

## Comandos y tiempos medidos (reloj de pared, `date` antes y después)

| Paso | Comando (desde `historia/`) | Segundos |
|---|---|---|
| Escaleta (prueba) | `npm run escaleta -- 002-saqueo-patriota` | 3,19 (salió con código 1) |
| Tiempos | `python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/tiempos_v1.py` | 0,05 |
| Cuadros | `node scripts/cuadros_episodio.mjs 002-saqueo-patriota <crudos> 0.0333333 --escala 0.33334 --n <61 cuadros de tiempos_v1.json>` | 202,6 |
| Grises a 360 px | el bloque Python de `cuadros_v1.sh` | 0,53 |
| Tira | `python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/armar_tira.py` | 0,29 |
| CPU de Chrome | — | `null` (no medido) |
| Render en frío, sin descarga | — | `null` (no medido) |

- **Los 202,6 s de los cuadros no son un tiempo de render limpio.** Incluyen:
  - el empaquetado de webpack, que no había paquete en `out/.paquete-cuadros`;
  - la **primera descarga de Chrome Headless Shell** en esta máquina (98,9 MB; trampa conocida, `canal-historia` §3).

  Una segunda corrida con `REUSAR=1 bash …/cuadros_v1.sh` saltea las dos cosas. No se midió.
- El paso de «cada» = 1/30 s da un paso de 1 cuadro, así que `--n` recibe directamente el número de cuadro del episodio. Los
  archivos salen como `t<cuadro+1>.jpg`.
- **Avisos del render, sin efecto en los cuadros:** 404 en `voz/sNN.wav`. El motor busca primero el WAV y después usa el MP3.
  Aparece también el aviso de memoria del cgroup de Remotion.

## Cuadros: cuántos salieron y cuáles faltan

- **61 de 61.** Ningún render falló y ninguna fila se quedó sin cuadro.
- Imágenes de R2: del manifiesto faltan 161 archivos de `compartido/imagenes/expediente/hojas/…` y `mascotas/hojas-v6|v9`. Son
  hojas originales. Ninguno se nombra en `escenas.json` ni en `src/`, así que no se bajó nada.
- **Observado** (lo vio el agente en la tira, sin medir). Cuadros del motor que en ese instante muestran poco o nada:
  - **s00.p2:** corcho vacío. La ficha de la pregunta no está a la vista 0,3 s antes de «Adentro».
  - **s01.p8:** el riel entero, vacío a la derecha. Es lo que pide el guion, pero en 360 px no se lee nada.
  - **s05.p5:** solo la franja «BOLSA CERRADA PARA EL PERÚ · 1826 – 1849».
  - **s01.p3, s03.p5, s08.p6 y s09.p8:** planos abiertos del riel con piezas diminutas, que a 360 px no se leen.

  Son datos para las sillas que revisan, no fallas del render.

## Bocetos de Imagen

- Al armar la tira, `bocetos/` ya tenía PNG y SVG de **12 filas**: s01.p1, s01.p2, s02.p2, s02.p6, s02.p7, s03.p3, s04.p3,
  s06.p5, s07.p2, s09.p1, s09.p2 y s09.p6. Esos bocetos **reemplazan** al cuadro del motor y llevan la marca «BOCETO». El
  cuadro del motor sigue en `cuadros/`.
- `londres` y `hoja_bocetos` no son filas del tablero: la tira no los usa.
- Todavía no hay `tablero_imagen.json`, así que ninguna fila sale como hueco gris claro («BOCETO PENDIENTE»).
- **Para rearmar la tira cuando Imagen termine:**

  ```
  cd historia && python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/armar_tira.py
  ```

  - Si existe `bocetos/<fila>.png`, se usa ese. Si no, se usa `.svg`, que se pasa a PNG con `rsvg-convert` o, si no está, con
    `convert` de ImageMagick.
  - Si `tablero_imagen.json` marca una fila con un campo cuyo nombre contiene «boceto» (verdadero o con texto distinto de
    «no»), y la fila todavía no tiene archivo, sale como hueco gris claro con «BOCETO PENDIENTE». El cuadro del motor queda
    chico en la esquina.
  - No hace falta volver a sacar cuadros.
- Para rehacer todo desde cero: `bash videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/cuadros_v1.sh` y después
  `armar_tira.py`.

## Tiempos por fila

Estimado = v8 a 140 palabras por minuto con pausas. Cuadro = segundo del episodio en el motor con la voz v7 (número de cuadro a
30 fps).

| Fila | Acto | Palabras | Pausas (s) | Estimado v8 | Cuadro del motor |
|---|---|---|---|---|---|
| s00.p1 | 1 | 29 | 2.1 | 0:00,0–0:14,5 | 0:12,9 (388) |
| s00.p2 | 1 | 9 | 1.0 | 0:14,5–0:19,4 | 0:16,9 (508) |
| s00.p3 | 1 | 38 | 1.6 | 0:19,4–0:37,3 | 0:30,2 (907) |
| s00.p4 | 1 | 24 | 3.9 | 0:37,3–0:51,5 | 0:42,8 (1284) |
| s01.p1 | 1 | 14 | 1.0 | 0:51,5–0:58,5 | 0:47,8 (1435) |
| s01.p2 | 1 | 41 | 2.0 | 0:58,5–1:18,0 | 1:01,7 (1852) |
| s01.p3 | 1 | 60 | 3.5 | 1:18,0–1:47,2 | 1:24,6 (2538) |
| s01.p4 | 1 | 44 | 2.8 | 1:47,2–2:08,9 | 1:41,8 (3053) |
| s01.p5 | 1 | 34 | 2.0 | 2:08,9–2:25,5 | 1:53,6 (3409) |
| s01.p6 | 1 | 47 | 1.6 | 2:25,5–2:47,2 | 2:10,0 (3901) |
| s01.p7 | 1 | 21 | 2.0 | 2:47,2–2:58,2 | 2:17,4 (4123) |
| s01.p8 | 1 | 54 | 5.8 | 2:58,2–3:27,2 | 2:39,0 (4769) |
| s02.p1 | 2 | 34 | 2.0 | 3:27,2–3:43,7 | 2:52,7 (5181) |
| s02.p2 | 2 | 57 | 6.2 | 3:43,7–4:14,4 | 3:19,0 (5971) |
| s02.p3 | 2 | 33 | 4.1 | 4:14,4–4:32,6 | 3:33,6 (6408) |
| s02.p4 | 2 | 48 | 2.2 | 4:32,6–4:55,4 | 3:50,4 (6913) |
| s02.p5 | 2 | 24 | 3.0 | 4:55,4–5:08,7 | 4:00,4 (7212) |
| s02.p6 | 2 | 27 | 3.3 | 5:08,7–5:23,5 | 4:11,9 (7556) |
| s02.p7 | 2 | 53 | 4.4 | 5:23,5–5:50,6 | 4:26,0 (7981) |
| s02.p8 | 2 | 10 | 3.5 | 5:50,6–5:58,4 | 4:32,9 (8186) |
| s03.p1 | 2 | 24 | 3.0 | 5:58,4–6:11,7 | 4:44,0 (8520) |
| s03.p2 | 2 | 85 | 7.3 | 6:11,7–6:55,4 | 5:18,1 (9544) |
| s03.p3 | 2 | 65 | 4.1 | 6:55,4–7:27,4 | 5:41,3 (10238) |
| s03.p4 | 2 | 27 | 2.6 | 7:27,4–7:41,6 | 5:52,4 (10573) |
| s03.p5 | 2 | 15 | 4.0 | 7:41,6–7:52,0 | 6:02,3 (10870) |
| s04.p1 | 3 | 41 | 5.1 | 7:52,0–8:14,7 | 6:22,4 (11471) |
| s04.p2 | 3 | 49 | 2.7 | 8:14,7–8:38,4 | 6:38,7 (11960) |
| s04.p3 | 3 | 64 | 5.3 | 8:38,4–9:11,1 | 7:03,2 (12697) |
| s04.p4 | 3 | 27 | 4.1 | 9:11,1–9:26,8 | 7:16,5 (13094) |
| s04.p5 | 3 | 65 | 5.7 | 9:26,8–10:00,3 | 7:41,6 (13849) |
| s05.p1 | 3 | 34 | 4.0 | 10:00,3–10:18,9 | 7:58,1 (14342) |
| s05.p2 | 3 | 53 | 5.6 | 10:18,9–10:47,2 | 8:20,4 (15012) |
| s05.p3 | 3 | 42 | 4.6 | 10:47,2–11:09,8 | 8:39,1 (15573) |
| s05.p4 | 3 | 25 | 3.5 | 11:09,8–11:24,0 | 8:52,9 (15986) |
| s05.p5 | 3 | 31 | 2.5 | 11:24,0–11:39,8 | 9:03,9 (16316) |
| s05.p6 | 3 | 16 | 4.0 | 11:39,8–11:50,7 | 9:13,9 (16618) |
| s06.p1 | 4 | 68 | 5.2 | 11:50,7–12:25,0 | 9:40,9 (17426) |
| s06.p2 | 4 | 53 | 4.3 | 12:25,0–12:52,0 | 10:01,8 (18055) |
| s06.p3 | 4 | 65 | 7.9 | 12:52,0–13:27,8 | 10:29,8 (18895) |
| s06.p4 | 4 | 54 | 5.6 | 13:27,8–13:56,5 | 10:53,9 (19617) |
| s06.p5 | 4 | 21 | 4.0 | 13:56,5–14:09,5 | 11:05,5 (19966) |
| s07.p1 | 4 | 42 | 3.6 | 14:09,5–14:31,1 | 11:21,9 (20456) |
| s07.p2 | 4 | 94 | 11.6 | 14:31,1–15:23,0 | 12:01,0 (21629) |
| s07.p3 | 4 | 20 | 3.0 | 15:23,0–15:34,6 | 12:10,9 (21926) |
| s07.p4 | 4 | 51 | 3.0 | 15:34,6–15:59,4 | 12:30,4 (22511) |
| s07.p5 | 4 | 25 | 4.5 | 15:59,4–16:14,7 | 12:42,4 (22873) |
| s08.p1 | 5 | 59 | 3.6 | 16:14,7–16:43,5 | 13:04,8 (23545) |
| s08.p2 | 5 | 45 | 2.9 | 16:43,5–17:05,7 | 13:22,4 (24072) |
| s08.p3 | 5 | 22 | 3.0 | 17:05,7–17:18,2 | 13:32,2 (24366) |
| s08.p4 | 5 | 42 | 3.5 | 17:18,2–17:39,7 | 13:48,9 (24867) |
| s08.p5 | 5 | 69 | 5.5 | 17:39,7–18:14,7 | 14:17,3 (25719) |
| s08.p6 | 5 | 21 | 4.0 | 18:14,7–18:27,7 | 14:28,6 (26057) |
| s09.p1 | 5 | 32 | 2.4 | 18:27,7–18:43,8 | 14:41,5 (26446) |
| s09.p2 | 5 | 72 | 4.9 | 18:43,8–19:19,6 | 15:06,7 (27201) |
| s09.p3 | 5 | 111 | 8.2 | 19:19,6–20:15,4 | 15:43,9 (28317) |
| s09.p4 | 5 | 69 | 5.2 | 20:15,4–20:50,1 | 16:10,5 (29114) |
| s09.p5 | 5 | 29 | 3.5 | 20:50,1–21:06,1 | 16:24,6 (29537) |
| s09.p6 | 5 | 75 | 6.3 | 21:06,1–21:44,5 | 16:49,2 (30277) |
| s09.p7 | 5 | 28 | 4.4 | 21:44,5–22:00,9 | 17:03,2 (30696) |
| s09.p8 | 5 | 99 | 11.4 | 22:00,9–22:54,7 | 17:47,7 (32032) |
| s09.p9 | 5 | 5 | 0 | 22:54,7–22:56,9 | 18:00,6 (32418) |

## v1b (pedido de Dirección, 2026-12-12)

Se cambiaron dos cosas. La v1 se conserva igual: `tira_v1*.jpg`, `cuadros/` y `tiempos_v1.json` no cambiaron (comprobado con
md5 y `cmp`).

1. **Los bocetos se toman de la ruta de `tablero_imagen.json`.** `armar_tira.py` lee la ruta del campo `boceto` (por ejemplo,
   `bocetos/londres.svg`). Si la fila no tiene ruta, sigue buscando `bocetos/<fila>.png` o `.svg`.
   - Si la ruta es un `.svg`, usa el `.png` del mismo nombre que dejó Imagen al lado. En esta máquina, ImageMagick no tiene
     delegado SVG (`convert` falla) y no hay `rsvg-convert`. Solo se intenta convertir si falta el PNG.
   - Así entra `londres` en **s01.p5 y s01.p8**.
   - Quedan **16 filas con boceto**: s01.p1, s01.p2, s01.p5, s01.p8, s02.p2, s02.p6, s02.p7, s03.p3, s04.p3, s05.p5, s06.p5,
     s07.p2, s07.p3, s09.p1, s09.p2 y s09.p6. Ninguna queda como hueco «BOCETO PENDIENTE».
2. **Cuadros de cierre.** En el último párrafo de cada escena (10 filas), el cuadro va 0,5 s después del fin de la voz.
   - El fin de la voz es la última palabra de `voz_palabras.json` que no pasa del `hasta` de la frase + 0,3 s.
   - Si ese instante cae dentro de una toma de `props.tomas` (segundos de escena), se usa el último instante asentado: 2 cuadros
     antes del `en` de la toma.
   - Se comprobó que ningún cuadro nuevo cae dentro de una toma.
   - Los cuadros nuevos están en `cuadros_v1b/<fila>.png`. La v1b usa primero `cuadros_v1b/` y después `cuadros/`.
   - **s01.p8 y s05.p5** tienen cuadro nuevo o boceto, pero en la tira manda el boceto. El cuadro del motor queda en su carpeta.

| Fila | Fin de la voz | Cuadro v1 | Cuadro v1b (cuadro del episodio) | Regla |
|---|---|---|---|---|
| s00.p4 | 0:39,0 | 0:42,8 | 0:39,5 (1185) | v1b: 0,5 s después del fin de la voz |
| s01.p8 | 2:34,7 | 2:39,0 | 2:35,2 (4655) | v1b: 0,5 s después del fin de la voz |
| s02.p8 | 4:30,4 | 4:32,9 | 4:30,9 (8128) | v1b: 0,5 s después del fin de la voz |
| s03.p5 | 5:58,3 | 6:02,3 | 5:58,3 (10750) | v1b: 0,5 s después de la voz caía en la toma en 85.24 s (viaje por el riel de 1825 a 1824: el salto se recorre); último instante asentado antes de que arranque |
| s04.p5 | 7:37,6 | 7:41,6 | 7:37,7 (13732) | v1b: 0,5 s después de la voz caía en la toma en 95.16 s (composición, esquema B: respiro: tres escalones (Congreso, Riva-Agüero); último instante asentado antes de que arranque |
| s05.p6 | 9:08,1 | 9:13,9 | 9:08,7 (16460) | v1b: 0,5 s después del fin de la voz |
| s06.p5 | 11:01,9 | 11:05,5 | 11:02,4 (19871) | v1b: 0,5 s después del fin de la voz |
| s07.p5 | 12:37,9 | 12:42,4 | 12:38,4 (22751) | v1b: 0,5 s después del fin de la voz |
| s08.p6 | 14:24,6 | 14:28,6 | 14:24,7 (25941) | v1b: 0,5 s después de la voz caía en la toma en 102.04 s (vista del tramo 1840-1848: el contrato de 1840, la barra de Gibbs, que); último instante asentado antes de que arranque |
| s09.p9 | 17:51,3 | 18:00,6 | 17:51,8 (32154) | v1b: 0,5 s después del fin de la voz |

**s02.p3 a s02.p5: se dejan como están.** Las tomas de s02 lo confirman: la cámara entra en V_VALLE a los 45,13 s, con una toma
de 0,89 s («entra en la foto "LA COSTA CENTRAL · HACIENDAS SEC…"»). Otra toma la saca a los 46,02 s, con 0,95 s («va a lo que
nombra la voz: SECUESTRO»). La medición es de Enseñar. Es el montaje real: el cuadro no se movió y la nota queda para las
sillas que revisan.

**Comandos y tiempos (reloj de pared, misma máquina):**

| Paso | Comando (desde `historia/`) | Segundos |
|---|---|---|
| Tiempos | `python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/tiempos_v1.py` (escribe `tiempos_v1.json`, igual que antes, y `tiempos_v1b.json`) | `null` (no se tomó el reloj en esta corrida; la de v1 tardó 0,05) |
| Cuadros | `node scripts/cuadros_episodio.mjs 002-saqueo-patriota <crudos_b> 0.0333333 --escala 0.33334 --n 1185,4655,8128,10750,13732,16460,19871,22751,25941,32154 --reusar` | 23,4 (10 cuadros, paquete reutilizado; el motor no cambió desde la base) |
| Grises a 360 px | `cuadros_v1b/` | 0,13 |
| Tira | `python3 videos/002-saqueo-patriota/flujo/vueltas/V1-episodio/armar_tira.py v1b` | 0,31 |

- Los 10 renders salieron bien (código 0) y no falló ninguno.
- **Salidas:**
  - `tira_v1b.jpg`
  - `tira_v1b_acto1.jpg` … `tira_v1b_acto5.jpg`
  - `tiempos_v1b.json`
  - `cuadros_v1b/` (10 PNG)
- **Rearmar:** `python3 …/armar_tira.py v1b` arma la v1b y `python3 …/armar_tira.py` arma la v1. Antes de la v1b, la v1 tomaba
  los bocetos solo por nombre de fila.
- **Observado:** el cierre de s03.p5 ahora muestra la tarjeta «LO QUE SE TOMÓ EN NOMBRE DE LA PATRIA SE VOLVIÓ DEUDA», y el
  de s09.p9, el cartel del próximo episodio con el gato. En la v1 caían en el viaje de salida (s03) y en la cola (s09).
