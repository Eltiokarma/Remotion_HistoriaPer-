# Animatic del Prólogo sobre la voz nueva: auditoría P1 → P2

29 de noviembre de 2026. Es el animatic del Prólogo (`guion-v2.md`, 11 escenas) armado sobre la voz `eleven_v4` que Gerson aprobó (`public/videos/001-el-hombre/voz/s00–s10.mp3`). Lo auditó el agente con `estructura-visual-motion` y `direccion-historia`, como pide CLAUDE.md §14. Nadie más lo ha visto: falta la revisión de Gerson.

Etiquetas: **medido** (con un instrumento y su registro), **observado** (lo vio el agente en los cuadros) y **desconocido** (no se midió).

## Entregables

| | P1 | P2 (entregada) |
|---|---|---|
| Archivo (fuera de git) | `historia/out/prologo-animatic-P1.mp4` | `historia/out/prologo-animatic-P2.mp4` |
| Duración (ffprobe) | 484,84 s (8:04,8) | 484,84 s (8:04,8) |
| Formato | 960 × 540, H.264 + AAC, 30 fps (`--scale=0.5`) | igual |
| Render (medido, `date`) | 505 s | 510 s |
| Máquina | contenedor de la sesión (Xeon 2,1 GHz, 4 hilos, sin GPU), `--concurrency=4`, en caliente | igual |
| Sonoridad integrada (ebur128, medido) | −16,1 LUFS | −16,1 LUFS |

Se renderizó en una sola pasada: `npx remotion render v001-el-hombre … --scale=0.5 --concurrency=4`, sin partir por escenas. El tiempo del agente no está medido.

## Cómo se armó

- **Beats anclados a la voz real.** Los tiempos por palabra salen de ElevenLabs Scribe (`narracion.palabras`). Cada beat de `escenas.json` es «la n-ésima aparición de tal palabra» más un corrimiento chico, con `beats_ajustados: true`. El generador (en el scratchpad de la sesión, fuera del repo) lee la voz y escribe `escenas.json`. `duracion_s` es lo que dura cada mp3. `cola_s` sale del respiro del guion, salvo en dos escenas: s05 tiene 4,8 s para la pregunta que no se dice, y s10 lleva 2,2 s de imagen antes de la voz (`voz_retraso_s`, por la `[PAUSA 2,5s]`).
- **Componentes:** s00 `Gancho` · s01 `PruebasDeImprenta` · s02 `Presentacion` · s03 y s04 `TiempoLargo` (época y capas) · s05 `MecanismoDeuda` · s06 `AprenderAMedir` · s07 `PruebasDeImprenta` → `LaPregunta` → `LaCuenta` (en tramos) · s08 `SerieCapitulos` (pizarra) · s09 `Denunciantes` · s10 `Cierre`.
- **Rótulos (CLAUDE §5):** 36 en total, contados en los `props.rotulos` de `escenas.json`, a los que se suman los que ya dibujaban los componentes. Todos los marcados `nuevo` en el storyboard están puestos, más los de 5.4, 5.6, 7.8–7.13, 8.7, 8.10 y 9.3. Usan las formas de la casa: ficha a máquina, tira de cartón, cita con su página y pie.

### Extensiones de código

Todas son props opcionales. El 000 sigue validando: `npm run validar -- 000-quiroz` da ✓.

| Archivo | Qué se agregó |
|---|---|
| `src/esquemaRotulos.ts`, `src/components/texto/Rotulos.tsx` | La capa común de rótulos: `props.rotulos` en cualquier escena, con las formas ficha, tira, cita, pie y tiza, tachado rojo, renglones que vuelven sin teclearse y su sonido |
| `src/esquema.ts`, `src/validacion.ts`, `src/templates/VideoLargo.tsx` | `tramos`: una toma de voz que cuenta varias cosas pasa a otro componente desde un segundo dado (s06 y s07). `voz_retraso_s` agrega imagen antes de la voz (s10). Los dos se validan |
| `src/direction/timing.ts`, `src/direction/voz.ts`, `src/components/audio/MezclaEscena.tsx`, `scripts/comun.ts` | La duración y la mezcla cuentan el retraso de la voz |
| `scripts/validar.ts`, `scripts/escaleta.ts` | Revisan los beats de los tramos y el tiempo de lectura de cada rótulo (17 c/s). La escaleta muestra los tramos y los rótulos, y prefiere `guion-v2.md` |
| `GraficoNiveles` + `LaCuenta` (`solo_niveles`) | Tramo colonial con el cuadro 1.2 (1680–1819, sin bandas), bandas que se encienden con su nombre, banda vacía, «la misma vara» (los bordes de la escala se encienden), volante sobre 1974, corchete 1963–1989, los 8 picos de la p. 532 en ocre, la capa de gobiernos arriba con apertura y `tinte` de las bandas |
| `MecanismoDeuda` | `pregunta_pie` (`SE RESPONDE EN EL EPISODIO 3`); `complices_en_pila`: el Estado con sus funcionarios sobre la pila, sin pasar al plano del caudal |
| `Denunciantes` | `lista: false` (empieza en la cordillera) y `hasta: 'perdio'`: termina en el negro, sin la línea de la serie |
| `SerieCapitulos` + `components/graficos/PizarraSerie.tsx` | La pizarra de la serie por tramos: la pregunta en tiza, la línea de 1750 a 2000 con los 10 tramos, sus casillas `¿?` y su cuadro, siete cuadritos rojos, las cinco preguntas y el índice |
| `TiempoLargo` | El beat `afiche4`, para el cuarto titular |

## Comprobación

- `npm run typecheck`: sin errores. `npm run reglas`: 137 archivos sin violaciones.
- `npm run validar -- 001-el-hombre`: ✓ sin errores. Quedan avisos de beats que esas variantes no usan, como `linea` y `paso` de SerieCapitulos en el modo pizarra o la línea de tiempo de PruebasDeImprenta en s07.
- Excepciones declaradas en `escenas.json`, con su motivo:
  - `texto-repite-voz` en s03 y s08, y `ensenar`: son las decisiones de Gerson del 29 de noviembre;
  - `estados-musica`: las pistas de las ESC 7 a 9 no existen;
  - las de `paleta`, que se trasladan a los ids nuevos y suman la pizarra de s08.
- `npm run escaleta -- 001-el-hombre` da 8:05,1. Semáforos:
  - 🟢 en s01 y s04;
  - ⚪ en el resto, por la decisión `ensenar`.

  Las alertas que tapa esa decisión son la voz de s08 en el 80 % (en el borde) y los datos por minuto de s00, s02, s09 y s10. La escaleta cuenta las cifras escritas en letras como datos.

## Auditoría P1: qué falló (observado en cuadros cada 2,5 s y en cuadros sueltos)

Veredicto P1: **se entiende** a medias. Se lee la cifra, el hombre, el caso y la cuenta, pero en la ESC 7 el rojo tapa la lectura del gráfico. **Se siente** a medias: el gráfico grita en vez de pesar.

| # | Momento | Observación | Hipótesis (capa) | Cambio en P2 | Cómo se comprobó |
|---|---|---|---|---|---|
| 1 | s07 · 7.8–7.14 | La banda «muy alta» ocupa más de media pantalla en rojo saturado: con la colonia, la escala sube a 10 % | Color: el rojo deja de ser culpa y se vuelve fondo, y el ojo no encuentra la línea | `tinte` 0,55 en las bandas; las franjas de los picos, de 0,2 a 0,13 de ocre | Mismos cuadros de P1 y P2: la línea y los picos ocres pasan a ser lo más contrastado |
| 2 | s07 · 18–25 s | 7 s de papel en blanco con la ficha de 1995 (tramo quieto de 7,0 s, 5:10,9–5:17,9) | Secuencia: el tramo `LaPregunta` empezaba antes de tener qué mostrar | El tramo empieza en «En el año dos mil»; la ficha de 1995 va en caja sobre el prefacio | El tramo de 7,0 s desaparece en la medición de P2 |
| 3 | s07 · 7.14 | Los nombres de los gobiernos se pisan («MORALES BERVELASCO») | Tipografía: el paso era fijo y no medía cada nombre | Cada nombre ocupa su largo | Cuadros 6:23–6:32 de P2: no se tocan |
| 4 | s07 · 7.11 | La cita de la p. 441 tapa el volante, y dura 5,3 s cuando pide 6,1 s | Composición y lectura | La cita pasa a la izquierda (980 px) y dura de −0,4 s a +0,6 s | `validar`: sin aviso de lectura; cuadro de 6:02 |
| 5 | s07 · 7.9 | La tira `BAJA · NO SE DETECTÓ` cae sobre el rótulo del eje | Composición | Abajo a la izquierda, bajo el nombre de la banda | Cuadro de 5:48 |
| 6 | s07 · 7.3, 7.7 | Los pies `PREFACIO, P. 31` en tinta clara sobre el papel no se ven; la ficha de la caída de 3 líneas tapa la base del televisor | Contraste | Tinta oscura; la ficha va arriba y más corta | Cuadros 5:00 y 5:30 |
| 7 | s06 · 6.2, 6.4 | La ficha de los años ochenta se superpone al título de la lámina del viaje. La de Klein sigue viva sobre la pizarra de la regresión | Composición: dos textos en el mismo lugar | La de los años ochenta, abajo a la derecha; la de Klein, abajo a la izquierda, y se va antes de los puntos | Hoja de P2 (s06) |
| 8 | s06 · 6.9 | La cita de Cueto pisa la repisa de los libros | Composición | Más abajo, a 920 px, en 32 px | Cuadro de 4:35 |
| 9 | s08 | Las preguntas, recortadas por el borde de la pizarra (`¿DESDE CUÁNDO`); los años y los nombres de los tramos II a IV, encimados | Técnica: la máscara de la tiza medía menos que el texto; composición | La máscara se mide al ancho real; los rótulos de tramos vecinos se alternan arriba y abajo; la pregunta sube a 42 px | Hoja de P2 (s08): las cinco preguntas, enteras |
| 10 | s05 · 5.1 | Libro cerrado y quieto 6,8 s mientras se presenta a Denegri | Ritmo: tiempo quieto sin motivo | El libro se abre con «dueño de una gran biblioteca» | Tramo quieto de s05: de 6,8 a 4,3 s |
| 11 | s02 · 2.3 | La segunda línea de la ficha de Cueto queda encima de la primera | Composición | Debajo (y = 300) | Cuadro de 1:21 |
| 12 | s01 · 1.1 | La tira `PRUEBAS DE IMPRENTA` se aprieta bajo la ficha grande y su brillo | Composición | Abajo a la izquierda | Cuadro de 0:33 |
| 13 | s02, s06, s09 | Rótulos que no alcanzan a leerse a 17 c/s (2,4 s contra 3,1; 4,6 contra 4,7; 3,8 contra 4,3) | Lectura | El pie de s02 se acorta a la fuente; la cita de s06 entra antes; la ficha de Ulloa, con «un marino» | `validar`: 6 avisos de lectura en P1, 0 en P2 |

### Tiempo quieto (medido)

Medición: ffmpeg a 10 fps, 192 × 108, gris, diferencia media absoluta entre cuadros (0–255).

| Criterio | P1 | P2 |
|---|---|---|
| Diferencia < 0,15 (el pedido), tramos de más de 2 s | 1 tramo: 0:49,8–0:52,0 (2,2 s) | Igual |
| Diferencia < 0,5 (complementario: con el grano, nada baja de 0,15), tramos de más de 4 s | 10 tramos, 57,7 s | 9 tramos, 47,6 s |

- **Con el criterio pedido:** el único tramo es la cruz y la fecha de la muerte en s01. Es quietud a propósito (dirección §2.8: «2,5 s quietos»), y se deja.
- **Con el criterio complementario,** los que quedan en P2 son decisiones:
  - el libro de Denegri, ya acortado (4,3 s);
  - el viaje en la pausa de s06 (5,4 s);
  - el gráfico de s07 en la banda vacía y el silencio, la cita y los picos (4,3–6,0 s, quietud antes y durante el golpe, storyboard 7.9);
  - la tarjeta final con el tema (7,2 s).
- **Quieto por escena en P2** (diferencia < 0,5):
  - s00 65 %, s01 44 %, s02 4 %, s03 3 %, s04 1 %, s05 12 % (en P1, 17 %);
  - s06 41 %, s07 48 % (en P1, 54 %), s08 2 %, s09 62 %, s10 77 %.

### Sonido (medido con silencedetect a −45 dB, más de 1 s)

| Dónde | Momento | Duración |
|---|---|---|
| s01 | La muerte | 2,06 s |
| s07 | El silencio deliberado tras «Ninguna de corrupción baja» | 1,80 s |
| s09 | «Y perdió» | 1,09 s |

### Rojo (observado)

- **Culpa:**
  - la tajada;
  - el sello de 1850;
  - el monto inflado;
  - la última línea de la pregunta;
  - las bandas, ya bajadas en P2.
- **Corrector:**
  - las correcciones y los subrayados;
  - la tacha de `LA ÉLITE LO DERROCHÓ EN LUJOS`;
  - el subrayado de `¿IMPUNES?`;
  - los cuadritos de las fichas y de los denunciantes.
- La banda vacía queda sin rojo.
- **Queda en duda:** el rojo pleno de los titulares de los afiches (s03) y el título del volante. Vienen de la lámina aprobada y no se tocaron.

## Lo que funciona (para no romperlo)

- El gancho:
  - la tajada y las monedas;
  - la franja que llega a la colonia;
  - el libro en penumbra.
- La muerte con la flor y la fecha en silencio, y el recorrido de enero a mayo.
- La tacha de la versión de entonces con «algo peor», que es la yuxtaposición de la ESC 5.
- La banda vacía en silencio.
- El volante de 1974 sobre los setenta, que es la yuxtaposición deliberada del video.
- La pizarra que acumula hasta el índice.

## Quedó como marcador o pendiente

1. **Música.**
   - **ESC 7, 8 y 9:** van sin música; en la ESC 9, solo con viento. Las pistas de Suno del Prólogo no existen, y la `estados-musica` queda declarada. El storyboard pedía una nota grave en la ESC 7, la música presente sin duelo en la ESC 8 y el violone en la ESC 9.
   - **ESC 0 a 6 y cierre:** conservan las pistas que ya tenían, cortadas contra la voz anterior. Hay que volver a montarlas sobre los beats nuevos con `montar_musica.py`, que no se corrió.
2. **El medallón de Ulloa (9.3):** solo va la ficha, sin retrato ni silueta, porque falta un retrato de dominio público.
3. **Los objetos de los tramos de la ESC 8:** solo está la gota de mercurio. El bono, el saco y el riel quedan pendientes.
4. **La serie, sin recorrido:**
   - «y así hasta el año dos mil»: los tramos V a X se encienden en cascada, pero la cámara no los recorre;
   - los tramos V a X van solo con su número y sus años, porque son `[DEFINIR]` en el guion.
5. **El índice del final (8.11):** no tiene un renglón «Prólogo» encendido, porque `IndiceSerie` solo lista los siete capítulos. Se encienden los capítulos.
6. **El cierre (10.1):** usa la carpeta aprobada (lámina `tanda05-carpeta-v2`), no las pruebas de la ESC 1 cerradas como libro.
7. **6.11:** se hizo volviendo a mostrar el fichero, los puntos y la recta (un tramo de `AprenderAMedir`), sin el punto que vuela del fichero al papel en arco.
8. **Sin hacer** (pequeños o de otra capa):
   - la regla «misma vara» se hizo como los bordes de la escala que se encienden, no como una regla aparte;
   - en 7.2 no hay acercamiento de cámara, porque la escena lo resuelve con el pase de página de PruebasDeImprenta.

## Dudas para Gerson

1. **La pregunta de la serie en la pizarra (8.1).** La voz nueva dice «¿por qué el Perú nunca logró controlarla?»; el storyboard escribía «¿Por qué, si cambian los gobiernos, la corrupción nunca llega a ser baja?». Puse **«¿Por qué el Perú nunca logró controlar la corrupción?»**, que es lo que se oye, con el sustantivo explícito. ¿Cuál va?
2. **El tramo colonial con el cuadro 1.2:**
   - Tiene un pico de 9 % en 1700–1709 que sube la escala del gráfico a 10 % y achica las bandas republicanas. ¿Se acepta la escala real o se recorta el eje?
   - El `[VERIFICAR]` del guion sigue abierto: si Quiroz clasifica o no esas décadas.
3. **¿IMPUNES?** La voz dice «Y si hubo castigo», y la pizarra escribe `¿IMPUNES?`, como en el storyboard. ¿Se queda la palabra o se escribe `¿CASTIGO?`?
4. **Los tramos de la línea** se solapan en los años: II (1821–1849) y III (1840–1859), IV (1860–1879) y V (1879–1883). La línea los pone uno tras otro y escribe los años reales debajo. ¿Está bien así?
5. **El rojo pleno de los afiches de 1974 (s03).** ¿Se queda, o se baja para que el rojo sea solo culpa y corrector?
6. **La duración: 8:05.** Es lo que Gerson aceptó: sin recortes.

## Cómo reproducir

```bash
cd historia
npm run typecheck && npm run reglas && npm run validar -- 001-el-hombre && npm run escaleta -- 001-el-hombre
npx remotion render v001-el-hombre out/prologo-animatic-P2.mp4 --scale=0.5 --concurrency=4
```
