# Escucha · Ep. 2 «Saqueo patriota» (`videos/002-saqueo-patriota`)

<!-- Plantilla: FLUJO_LARGOS.md §3 (`escucha.md`: lo que se oyó, quién lo oyó y en qué vuelta; separa «medido» de «oído por Gerson»).
     Escrito por la silla Sonido en la V0 de diagnóstico, 2026-12-11. Un agente no oye: nada de lo medido cuenta como escucha. -->

**Estado: no se escuchó.** No consta en ningún archivo que Gerson haya oído la música v4, la vista previa `e2-vista-m4` ni la mezcla completa del Ep. 2 con las tomas vigentes.

## Oído por Gerson (lo que consta)

| Qué | Quién | Cuándo / dónde | Estado |
|---|---|---|---|
| Cierre A de s01 (las seis tomas de la prueba de voz en Higgsfield: cierre actual, A–D y el arranque de s02) | Gerson eligió A | 3-dic; `prueba_voz_higgsfield_2026-12-03.md` («Gerson elige de oído»); `lecciones.md` V5 («Gerson eligió el cierre A») | Consta la **elección**; no consta qué archivo oyó ni que oyera las tomas finales de s01/s02. Hoy s01→s02 mide −2,70 st (método A) / −0,10 (B). |
| El clon «Joder Jolines» de Higgsfield como voz del canal | Gerson | 3-dic; `CLAUDE.md` §1.1·1 («aprobada por él al oírla», dicho de los Ep. 3 y 4) y `voz_higgsfield_v6` («Gerson decidió el 3 de diciembre que esta es la voz de Higgsfield del canal, y que el Ep. 2 va con ella al menos hasta que vea un render») | Aprobó la **voz**; no consta que oyera las tomas del Ep. 2 completas. |
| Silencio de «y perdió» del Ep. 1 (2,35 s) | Gerson: «está dramático» | 5-dic; `CLAUDE.md` §6 | **Ep. 1**, no el Ep. 2. El silencio de s03 del Ep. 2 (2,08 s) no tiene confirmación propia. |
| Pistas de Suno de la familia A (`ep1-tension_v2`, `ep1-respiro_v1`, `ep1-recorrido_v1`, `ep1-golpe_v1`, `ep1-rebelion_v1`, `ep1-cierre_v1`, `serie-mascotas_v1`, `ep2-recorrido_v1`) | Gerson las generó y subió (Drive, 3-dic) | `BIBLIOTECA.md` | Las **generó**; que las oyera sueltas es razonable, pero no consta escrito. `ep2-recorrido_v1`: «sin escuchar ni medir» en `musica_plan_v1_2026-12-03.md` (esa cuenta no tenía acceso al Drive). |

## No oído por nadie (consta que no)

- **Música v4:** «**Nada de esto se oyó.**» (`musica_v4_2026-12-05.md`, cabecera y «Límites honestos»). `BIBLIOTECA.md`: «Ep. 2 (002), v4 (propuesta, sin escuchar)» y «no se escuchó ningún empalme».
- **Música v3:** «Música sin escuchar: solo medida.» (`musica_v3_2026-12-05.md`).
- **Vista m4** (`out/002-saqueo-patriota-m4-vista.mp4`, 720p, 1080,9 s): «Sin escuchar: falta que Gerson la oiga.» (`roadmap.json` `e2-vista-m4`; `ROADMAP.md`). El archivo, además, queda fuera de git.
- **Nivel del Ep. 2 (`e2-nivel-ep1`):** «Sin escuchar: falta que Gerson la oiga.»
- **Empalmes entre pistas** (cuatro de ellos con compatibilidad sin medir): ninguno se oyó.
- **Regrabaciones de s02, s08 y s09** (v7b) y del empalme de s02 de la v7: la nota v7 dice «el empalme de s02 hay que oírlo»; ya no es el vigente (se regrabó entera el 5-dic) y tampoco consta su escucha.
- Notas de Gerson en la página de revisión: **no se pudieron leer** desde esta sesión (el encargo). Lo que Gerson haya oído y anotado allí puede no estar en el repo; esta tabla solo recoge lo escrito.

## Medido (no es escucha)

Todo lo siguiente es de herramientas, hecho el 2026-12-11 salvo lo señalado. **No sustituye la escucha de Gerson** (regla de Sonido en V5: «renderizar sin la escucha de Gerson o sin escribir "no se escuchó"»; esta nota escribe «no se escuchó»).

- Voz (`ffmpeg ebur128`, los MP3 de `public/videos/002-saqueo-patriota/voz/`): −15,7 a −16,0 LUFS por escena; LRA 3,9–6,1 LU.
- Saltos de F0 (`librosa.pyin`, dos métodos): tres cortes ≥ 2 st con el método de `medir_tono.py` (s01→s02 −2,70; s03→s04 +2,10; s06→s07 +2,00), uno en los dos métodos (s06→s07: +2,00 y +2,80).
- Cotejo toma-guion (whisper `small` contra `guion-v7.md`): razón 0,92–0,97, solo cifras en dígitos y un posible «a una gente» por «un agente» (s07).
- Música v4 (5-dic, `musica_v4_medidas.json`; no repetido hoy): −15,9 LUFS integrado, LRA 7,5, un hueco de música (el silencio de s03), voz 21,6–22,6 dB sobre la música, 39 subidas de 8 dB, ningún tramo repetido.
- Silencio de s03: música cortada en 77,42 s de la escena y vuelta en 79,4 s; sin efectos en la ventana (medido hoy sobre `s03-m4a/m4b.mp3` y `props.sfx`).
- Nivel de la música por párrafo y efectos (RMS de las pistas; proxy de nivel de los efectos: loudness del archivo × ganancia): ver `notas_sonido.md` y `tablero_sonido.json`.

## Qué tiene que oír Gerson (propuesta, por vuelta)

1. **V2/V3 (acto):** el silencio de s03 en su contexto (los 30 s antes y los 10 s después); un respiro de 4 s con la música «protagonista» de s07; el golpe grave de la rebelión sobre «el mayor millonario de la república» (cae 1,3 s antes de su fundido).
2. **V4 (episodio):** los tres cortes de voz con salto ≥ 2 st (s01→s02, s03→s04, s06→s07) con 5 s de cada lado; los tres empalmes de apoyo sin medir (golpe→la deuda, la deuda→aprender, aprender→rebelión) y el cruce de familia de s03; las tres escenas con subidas de 8 dB (s07, s08, s09); la mezcla completa **sin mirar** (prueba final de `CLAUDE.md` §13).
3. **V5:** la escucha completa antes de cualquier render final.

Una escucha de un agente o de una lectura en voz alta de agente **no cuenta** como escucha: se marca «estimación».
