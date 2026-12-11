# Notas de Sonido · V0-episodio (Ep. 2 «Saqueo patriota»)

<!-- Plantilla de historia/videos/largos/plantilla/notas_silla.md. Escrito el 2026-12-11. Sin commits, sin generar voz ni música, sin render. -->

- **Skills cargados** (Read de `SKILL.md` del disco):
  - `audiovision` — frase textual: «Si todo recibe acento, nada destaca.» (§3 · «Flujo para diseñar o sonorizar», punto 4)
  - `audiovision` — frase textual: «El audio a cero puede sentirse como corte técnico.» (§3 · «Flujo para diseñar o sonorizar», punto 8)
  - `audiovision-2` — frase textual: «Decidir que no hay música, o que la entrada espera a una mirada, ya es componer.» (§3 · «Flujo para musicalizar una escena», paso 3)
- **Apoyo leído:** `historia/musica/BIBLIOTECA.md`, `historia/CLAUDE.md` §6, `FLUJO_LARGOS.md` §3, §4 (V0, Sonido) y §6, lecciones «Voz», «Música» y «Efectos y ambientes», `producir-episodio/SKILL.md` Fase 2, `musica_v4_2026-12-05.md`, `musica_v4_medidas.json`, `voz_higgsfield_v6/v7`, `prueba_voz_higgsfield`. `docs/REGLAS_SUNO.md` no se abrió: no se pide música nueva en esta vuelta.
- **Pieza revisada:** `main` en `0bfeac58` (el árbol de trabajo trae solo `flujo/` sin seguir). Guion: `guion-v7.md` tal cual está (último cambio de voz en `f2030151`, 5-dic). Voz: `public/videos/002-saqueo-patriota/voz/s00–s09.mp3`. Música: `musica/sNN-m4*.mp3`, `escenas.json` (campos `audio`, `estado_musica`, `props.sfx`, `voz_respiros`).
- **Cómo medí** (todo en el scratchpad `/tmp/claude-0/s/194956515770/scratchpad/`, nada en el repo): LUFS integrado con `ffmpeg ebur128` sobre los MP3 de `voz/`; F0 con `librosa.pyin` (instalé `librosa` en el entorno con pip, solo para esta sesión) por **dos métodos**: (A) el de `medir_tono.py` (mediana de la primera y la última frase separadas por silencios de más de 0,35 s) y (B) el de las notas de voz v7 (últimos 3 s contra primeros 3,5 s). Cotejo toma-guion: `voz_palabras.json` (whisper `small`) contra los `**VO:**` de `guion-v7.md`, normalizados. Nivel de la música por párrafo: RMS de las `sNN-m4*.mp3` colocadas en su `desde_s`. **Un agente no oye: todo lo que sigue es «medido» o «razonado»; nada se escuchó.**
- **Dato que corrige el encargo:** `flujo/tablero.json` trae **61 filas**, no 63.

## Notas

Vuelta que lo resuelve: V0 = texto y biblia; V2/V3 = acto; V4 = episodio; V5 = acabado.

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad (§0) | ¿Bloquea? Regla | Medido / razonado / sin ver | Vuelta |
|---|---|---|---|---|---|---|---|
| 1 | s00–s09, toda la voz | `narracion.json` dice `eleven_v4` y `voz: sku3dGbfu1taqEDqvHsQ` (ElevenLabs), pero **ninguna toma vigente salió de ElevenLabs**: son tomas del clon «Joder Jolines» de **Higgsfield** (`c46b4749-6c40-4424-9fd2-ce02afcbb0aa`), con el motor `elevenlabs_v4` *dentro* de Higgsfield. Esas claves son config del generador (`narracion_construir.py:103` las escribe fijas), no registro de lo grabado. → La biblia declara motor y voz reales (ver tabla A) y que `CLAUDE.md` §1.1·1 sigue diciendo ElevenLabs para el Ep. 2 aunque Gerson decidió el 3-dic que va con Higgsfield «al menos hasta que vea un render». Dirección decide si anota esa excepción; si Gerson quiere la toma final en ElevenLabs, las v5 se recuperan de git (commit anterior a `44e5ad6f`). | Dirección, Escribano | verdad | no | medido (git, `narracion_higgsfield.py`, duraciones de los MP3 = las de las notas v6/v7 ±0,04 s) | V0 |
| 2 | s00–s09 | LUFS por escena −15,7 a −16,0 (diferencia máxima 0,3 dB): cumple «−16 LUFS, escenas ±0,2». | Sonido | — | no | medido (tabla A) | V0 (informativo) |
| 3 | s01→s02, s03→s04, s06→s07 | Salto de F0 ≥ 2 st en tres cortes con el método oficial (A): **−2,70, +2,10, +2,00**. Con el método B: −0,10, +1,90, **+2,80**. Los dos métodos coinciden solo en s06→s07 (≥ 2 en ambos). Regla del flujo: «un salto de 2 st o más» bloquea en V4 y «lo que llega a 2 se regraba». → No regrabar en V0. En V4, regrabar **una** escena de cada par (la que cambie con la v8 si hay alguna; si no, la que se regraba más barato: s07 o s04) con cierre afirmativo que cae (lección V5) y medir de nuevo con A y B. Gerson decide de oído. | Sonido, Texto | emoción | **sí en V4** (Sonido: salto ≥ 2 st) | medido; el método A es sensible a dónde se parte la última «frase» (en s01 el tramo final dura 8,5 s y en s04 20,4 s, porque las pausas del guion son < 0,35 s) | V4 |
| 4 | s07.p4 («un agente de esa sociedad») | Whisper transcribe «a una gente» donde el guion dice «un agente». Puede ser la transcripción o una toma que une mal las palabras (lección V6/V7: «le pedí/le pedía», «Chenique»). → Segunda transcripción con `medium` sobre un recorte antes de V4; si es la toma, regrabar s07 (que ya está en la lista del punto 3). | Escribano | verdad | **posible** (Sonido: «una toma que dice otra palabra») hasta que se compruebe | medido (whisper `small`), sin confirmar | V4 |
| 5 | s00–s09 | **Ninguna toma vigente contradice la v7.** Cotejo toma-guion: razón 0,92–0,97 por escena; las únicas diferencias son cifras que whisper escribe en dígitos («1822», «75», «1 800 000») y el punto 4. Las frases con cobertura < 0,9 de `narracion_tiempos.json` (s04 f13, s05 f10, s06 f5/9/12/19, s07 f11, s09 f6) son frases con cifras, como ya notó la v6. → Nada que regrabar por texto hoy (lista en la tabla D). | Escribano | verdad | no | medido | V0 |
| 6 | s03, 5:50,6 (escena 77,33–79,41 s) | Silencio deliberado de **2,08 s**, único del episodio: la música m4a termina en 77,42 s (cae a −63 dBFS en 0,1 s y a −inf en 0,15 s: corte casi en seco, como pide Mu5), m4b vuelve en 79,4 s, no hay efecto entre 76,7 y el final de la escena, y la voz calla 77,18–79,52 s. El máximo de la mezcla durante el silencio fue −37,2 dBFS (de `musica_v4_medidas.json`), o sea que **no es cero digital**: queda el aire de la toma (razonado; no lo aislé). Cumple 1,5–3 s. Dos preguntas para Dirección: (a) «justo antes o después del dato más fuerte»: el silencio cae sobre la tesis («la pagará la gente común, y más cara»), no sobre la cifra mayor (90 000 pesos, s07; la deuda duplicada, s09); está al 32 % del episodio (350,6 de 1081,4 s); (b) tras el silencio la música vuelve en su párrafo más bajo del episodio (−47,2 dBFS). Ambas cosas cuadran con «el silencio se prepara» (Mu5); no propongo mover nada sin oírlo. | Dirección, Estructura | emoción | no | medido (mp3 y beats) / razonado (a, b) | V2 (acto de s03) |
| 7 | s00–s09 | «Música continua»: **cumple.** Un solo hueco de más de 0,5 s: el silencio declarado de s03 (350,55 s, 2,55 s con fundidos). Cobertura 100 % salvo s03 (97 %). Todas las escenas cambian de estado; el episodio usa bajo, presente, protagonista, pico y nota. Ducking: voz sobre música 21,6–22,6 dB, dentro de 20–24 (`duck_db −22` en las diez escenas). | Sonido | — | no | medido (`musica_v4_medidas.json`, reproducible con `musica_construir.py --v4 --medir`) | V0 (informativo) |
| 8 | todas | Los estados «bajo/presente/protagonista» **no se ven en el nivel bajo la voz.** Nivel de la música por párrafo, de −37,7 a −47,2 dBFS, casi todo entre −40 y −44: declarado «presente» en s02.p1 (−44,6) queda por debajo de «bajo» en s02.p2 (−42,3); «protagonista» en s09.p9 mide −41,3 bajo la voz. Es lo esperable con −22 dB de ducking: el estado se juega en los respiros (los 8 dB de subida). Razonado: si «presente» y «bajo» suenan igual bajo la voz, el espectador solo percibe el estado cuando la voz calla. → Verificar de oído en V2/V4 y, en la biblia, declarar el estado por respiro, no por párrafo. | Sonido, Estructura | emoción | no | medido (nivel) / razonado (efecto) | V2/V3 |
| 9 | s07, s08, s09 | Subidas de 8 dB o más: s07 = 7, s08 = 7, s09 = 10 (39 en el episodio, 2,16/min; la v3 tenía 3,72/min). Mu2 pide máximo 5 dB en las pausas salvo respiros declarados libres: en s07 están declarados (1,8 s y 4 s, «protagonista»); en s08 y s09 no lo están como libres. → Declararlos o bajarlos; comprobar de oído que no «bombea». | Sonido | emoción | no | medido | V2/V3 |
| 10 | s03→s04, s08→s09, s09 | Tres empalmes de pistas de apoyo con compatibilidad **sin medir**: golpe→la deuda (do menor→re mayor), la deuda→aprender a medir (re mayor→fa mayor), aprender→rebelión (fa mayor→sol menor); y el único cruce de familia (tensión→golpe, s03). «Ningún empalme se oyó» (BIBLIOTECA). Y la licencia de Suno: **[VERIFICAR]** (plan con que se generó la familia A). → Plataforma/Dirección cierran la licencia antes de V5; Sonido mide la compatibilidad de croma de los tres empalmes en V2/V3 de s08–s09. | Dirección, Plataforma | verdad | no (la licencia bloquea la subida en V5, regla de Plataforma) | medido (música_v4) / sin oír | V2/V3, V5 |
| 11 | efectos de todo el episodio | 195 efectos en `props.sfx`: **hoja 129 (66 %)**, pluma 26, tic 22, sello 10, carpeta 6, monedas 2. `Sfx.tsx` resuelve cada nombre a **un solo archivo** (`sfx/hoja.mp3`…); no usa las variantes de `sfx/higgsfield/33-hoja-a…f` ni las de pluma. Es la trampa E6 del Ep. 1 (132 papeles = 50 `tic` + 44 `hoja` del mismo archivo). → Variar archivos con semilla antes de V4. | Sonido, Animación | adorno | no | medido (`escenas.json`, `Sfx.tsx`) | V2/V3 |
| 12 | s00–s09 | **Sin ambientes:** ningún `audio.ambientes` y `cobertura_ambiente` = 0 en las diez escenas (hay `ambiente/mar.mp3`, `viento.mp3`, etc. en `compartido`). La mesa suena seca (E2: correcto) pero el mundo no entra ni cuando la voz dice «salían por mar» (s06) ni en las islas del guano (s07). Chion: ¿cuánto mundo se oye? → Decidir en V2 si s06 y s07 abren una ventana de mundo (mar, viento) con la cámara, o declarar que el episodio entero es mesa. Nada de ambientes sintetizados (E1). | Animación, Estructura | emoción | no | medido (cobertura) / razonado | V2/V3 |
| 13 | s09 (114,9–151,2 s de la escena) | Cinco de los diez sellos del episodio caen en 36 s (0,45/0,45/0,45/0,45/0,40). Dos sobre una cifra o una palabra clave: `sello 0,45 a 130,2 s` sobre «Según» y `a 135,2 s` sobre «mil» (veintitrés mil dólares); además `tic 0,35 a 191,8 s` sobre «trece» (13 800 pesos) y, en otras escenas, `hoja` sobre «30» (s05, 51,6 s), «27» (s06, 19,1 s), «nueve» (s07, 27,6 s), `pluma` sobre «noventa» (s07, 46,4 s). Chion: «Si todo recibe acento, nada destaca». Proxy de nivel (archivo × ganancia, no la mezcla): sello 0,45 ≈ −26 LUFS (10 dB bajo la voz), hoja 0,25 ≈ −32 LUFS, pluma 0,25 ≈ −29. → Mover esos efectos al respiro más cercano o bajarlos; recontar sellos (ver presupuesto, §3). | Animación, Sonido | verdad | **posible en V4** (Sonido: efecto que tapa una cifra o un nombre) si el nivel en la mezcla enmascara; no medido | medido (tiempos) / sin medir el enmascaramiento | V4 |
| 14 | s03, s09 (semáforo `ENSENAR`) | Tramos de voz de más de 25 s sin pausa de ≥ 1 s: **s03 = 29,0 s** (11,6–40,6) y **s09 = 29,1 s**. Voz ≈ 82 % del tiempo de **s01** (> 80 %); el episodio, 77 % (meta ~70 %). Las otras escenas, 73–80 %. → Se resuelve en el texto o en pausas dentro de la toma (Texto/Enseñar), no en la mezcla; aviso. | Texto, Enseñar | ritmo | no (aviso) | medido sobre `narracion_tiempos.json` (frases transcritas) | V0 (v8) |
| 15 | s05, s07, s08 | Los respiros largos de s05 (6, total 11,3 s), s07 (6, 11,9 s) y s08 (1, 3,2 s) **no están en la toma**: los inserta el montaje (`voz_respiros`). Lección V10: no se regraban; los respiros de s05/s07 caen justo en las uniones sin pausa que avisó la v6. Si la v8 cambia esas escenas, los `en` de `voz_respiros` se reescriben a mano. | Sonido, Constructor | ritmo | no | medido (`escenas.json`, `narracion.json`) | V0 (si hay v8) |
| 16 | s01–s09 | Las **anclas de texto** de la música v4 se rompen si la v8 cambia esas frases (el constructor falla en vez de adivinar): ver tabla E. → Texto y Escribano las ven antes de reescribir; tras cualquier regrabación, `musica_construir.py --v4 --medir`. | Texto, Escribano | historia | no | medido (`musica_v4_2026-12-05.md`) | V0 (v8) |

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| — | Pendiente: Dirección junta las notas al cerrar la vuelta; cuando llegue una nota de Escribano (tomas que ya no coinciden) o de Texto (`propuesta_v8.md`), se responde aquí. Contra mi cotejo de hoy, la lista de tomas desactualizadas es **vacía** (tabla D). | — |

---

## Anexo A · Estado de la voz (medido)

**Contradicción aclarada.** Los archivos dicen tres cosas distintas y las tres son verdad de momentos distintos:

| Fuente | Qué dice | Qué es |
|---|---|---|
| `narracion.json` (`voz`, `modelo`, `nota`) y `narracion_construir.py:103` | ElevenLabs, `sku3dGbfu1taqEDqvHsQ`, `eleven_v4` | Config del generador (la de `scripts/narracion.py`). Se regeneró en `f2030151` sin cambiar esas claves. **No describe las tomas.** |
| `voz_higgsfield_v6_2026-12-03.md` y `voz_higgsfield_v7_2026-12-04.md`; commits `44e5ad6f` (3-dic), `34ca7f8c` (4-dic), `f2030151` (5-dic) | Clon «Joder Jolines» de Higgsfield `c46b4749-…`, motor `elevenlabs_v4` en Higgsfield, `stability` 0,65, `similarity_boost` 0,8, una toma por escena | **Las tomas vigentes.** `narracion_higgsfield.py` sustituye `toma()` y `palabras()` de `scripts/narracion.py`. |
| `CLAUDE.md` §1.1·1 | Voz de ElevenLabs; Higgsfield «desde el 2026-12-03» solo para Ep. 3 y 4 | Regla general; el Ep. 2 va con Higgsfield por decisión de Gerson del 3-dic, «al menos hasta que vea un render» (nota v6). |

El clon de Higgsfield se hizo con los primeros 90 s de `voz/s02.mp3` de ElevenLabs (prueba del 3-dic), así que es la misma voz clonada, pero habla ~6 st más agudo que la toma original (nota de la prueba; aquí las medianas de F0 van de 107 a 136 Hz).

**Por escena** (duración y LUFS **medidos hoy** sobre los MP3 de git; versión y fecha, de las notas):

| Esc. | Toma vigente | Fecha | Duración MP3 (s) | LUFS integrado | LRA (LU) |
|---|---|---|---|---|---|
| s00 | v7, toma B (regrabada) | 4-dic | 39,52 | −16,0 | 4,8 |
| s01 | v6 | 3-dic | 112,38 | −15,7 | 3,9 |
| s02 | v7b (regrabada) | 5-dic | 111,62 | −15,7 | 4,7 |
| s03 | v6 (dos tramos, corte de 2,0 s antes del silencio) | 3-dic | 85,71 | −15,9 | 6,1 |
| s04 | v7 (regrabada) | 4-dic | 95,50 | −15,7 | 5,6 |
| s05 | v6 | 3-dic | 75,44 | −15,7 | 4,1 |
| s06 | v6 | 3-dic | 108,04 | −15,9 | 4,4 |
| s07 | v6 | 3-dic | 80,74 | −15,7 | 4,0 |
| s08 | v7b, toma B (regrabada por el salto de tono) | 5-dic | 99,24 | −15,8 | 5,4 |
| s09 | v7b (regrabada; dos tramos, corte de 5 s antes de «Próximo episodio») | 5-dic | 203,05 | −15,8 | 4,7 |

Las duraciones coinciden con las de las notas (39,49; 111,62; 95,47; 99,24; 203,05…) con ≤ 0,04 s de diferencia: es la misma toma. LUFS: de −15,7 a −16,0.

**Saltos de F0 entre escenas** (umbral < 2 st; `st` = semitonos; en negrita lo que llega o pasa de 2):

| Corte | Método A (`medir_tono.py`) | Método B (3 s / 3,5 s) | Nota |
|---|---|---|---|
| s00→s01 | −0,85 | −0,90 | |
| s01→s02 | **−2,70** (136,1→116,5 Hz) | −0,10 | A: el tramo final de s01 dura 8,5 s. |
| s02→s03 | +1,20 | −0,40 | |
| s03→s04 | **+2,10** (107,4→121,3 Hz) | +1,90 | s04 se regrabó el 4-dic; la nota v7 no midió este corte. |
| s04→s05 | −0,40 | +1,50 | A: tramo final de s04 de 20,4 s. |
| s05→s06 | −1,10 | 0,00 | |
| s06→s07 | **+2,00** (118,5→133,0 Hz) | **+2,80** | Coinciden. |
| s07→s08 | −1,90 | −1,00 | A casi en el umbral. |
| s08→s09 | −1,25 | −1,10 | La nota v7 daba −1,1 (método B): se reproduce. |

El único corte que falla en los dos métodos es **s06→s07**. Reproducir −1,1 en s08→s09 valida mi método B contra el de la nota v7.

## Anexo B · Dónde calla la voz (medido sobre `narracion_tiempos.json` y `escenas.json`)

Pausas largas (≥ 3 s) entre frases, en segundos de la toma (más los respiros de montaje de s05/s07/s08):

- **s02:** 4,5 (tras «lo expulsaron de Lima», 36,0 s), 3,0 (52,1), 3,0 (78,9), 3,0 (104,1).
- **s03:** 3,0 (8,6), 4,5 (40,6); **silencio 2,34 s sin voz** (77,18–79,52 s, de ellos 2,08 s sin música).
- **s04:** 3,5 (71,1 s).
- **s06:** 3,0 (24,4), **6,0 (70,4, la mayor del episodio, tras «Se hizo esa noche, sin contratiempos»)**, 4,0 (96,1).
- **s08:** 3,0 (47,2), 4,0 (87,8).
- **s09:** 3,0 (35,5), 4,5 (71,1), 3,0 (99,3), 5,0 (136,1), 4,0 (150,9), 5,0 (194,1, antes de «Próximo episodio»).
- **Montaje (no están en la toma):** s05 = 2,5 · 2,4 · 0,8 · 2,8 · 1,8 · 1,0 s; s07 = 1,8 · 2,0 · **4,0** · 1,3 · 2,0 · 0,8 s; s08 = 3,2 s.
- Entre 1,5 y 2,9 s: s01 (1,5 · 2,0 · 2,0 · 2,0), s02 (2,0 en 91,1 s), s03 (2,0 en 66,4 · 2,34 en 77,2), s04 (1,5 · 2,5 · 1,5 · 2,5), s08 (2,0 · 1,5 · 2,5), s09 (1,5 · 2,0 · 1,5).
- s00 y s05/s07 (toma) no tienen pausas ≥ 1,5 s dentro de la toma.

Tiempo de voz sobre la escena (de `narracion_tiempos.json` ÷ duración de `musica_v4_medidas.json`): s00 80 % · s01 **82 %** · s02 76 % · s03 76 % · s04 79 % · s05 73 % · s06 77 % · s07 75 % · s08 76 % · s09 76 %; episodio 77 % (832 s de 1081,4 s).

## Anexo C · Presupuesto de golpes y efectos

Lo que **hay** (medido):

- **Música, golpes y notas planeados (7):** cruce tensión→golpe en la cola de s03 (309,2 s); corte de música antes del silencio (350,55 s); pico en «se desplomó la bolsa» (s05.p3, tramo 108–118 s de la pista); nota grave bajo la deuda de Londres (s05.p5); golpe grave de la rebelión hacia «el mayor millonario de la república» (746,4 s, 1,3 s antes de su fundido: la nota lo advierte); golpe sobre «papel que valía unos cinco» (s08.p5); bordón de cierre junto a «Próximo episodio».
- **Efectos (`props.sfx`):** 195; pesados (sello, carpeta, monedas) = 18 (sello 10, carpeta 6, monedas 2), volúmenes 0,35–0,45. Por escena (total/pesados): s00 9/1 · s01 16/0 · s02 22/3 · s03 16/3 · s04 16/0 · s05 19/0 · s06 25/3 · s07 21/3 · s08 11/0 · s09 40/5. 178 de los 195 caen **sobre una palabra** y 17 en una pausa (tiempos, no nivel).
- Ninguno cae en la ventana del silencio de s03.

Presupuesto propuesto (razonado, para Dirección; el flujo no fija cifra):

| Concepto | Tope propuesto | Por qué |
|---|---|---|
| Golpes de música | **3** + 1 nota: s05 (desplome), s07 (golpe grave), s08 (papel de cinco); nota: s05.p5 | Hoy son 4 más el cruce de s03; los de s05 y s07 comparten el nivel más alto del episodio (−37,7 y −37,8 dBFS bajo la voz): decidir cuál es «el golpe» (curva: s07, intensidad 5). |
| Efectos pesados | ≤ 2 por escena, ≤ 1 por minuto, ninguno sobre cifra ni nombre, ninguno en la ventana del silencio | s09 lleva 5 sellos en 36 s. |
| Efectos de papel (hoja/tic/pluma) | solo si la imagen trae el papel; con variantes de archivo | 129 `hoja` de un mismo archivo (E6). |
| Silencios | 1 de 2,08 s (s03), más el aire de los respiros ≥ 3 s con música sola | CLAUDE §6. |

## Anexo D · Qué se regraba si se aplica una v8

**Regla** (lección V1/V10 y Fase 2): **una toma por escena**; se regraba la escena **cuya frase cambia** (entera, no la frase). No se regraba una pausa: las pausas largas son de montaje (`voz_respiros`) o se garantizan con el aire de la toma. Cada escena regrabada obliga a: `narracion_construir.py` (lee `guion-v7.md`: apuntar al v8) → `tiempos_desde_narracion.py` → toma con las etiquetas de la escena → −16 LUFS → cotejo palabra por palabra (whisper `small`, y `medium` sobre los avisos) → `medir_tono.py` contra la **escena anterior y la siguiente** (hasta dos cortes) → `musica_construir.py --v4 --medir` (si falta un ancla, falla) → `animatic_construir.py`.

Costo medido (Higgsfield `elevenlabs_v4`): s00 (736 caracteres) 3,45 créditos; s04 (1701) 8,05; el resto sin cotizar por escena (la v6 gastó 70,15 créditos en ocho tramos, s01–s09); la toma sale al azar, a veces hacen falta dos.

**Tomas que ya no coinciden con la v7: ninguna** (medido; cotejo whisper contra `**VO:**` de `guion-v7.md` HEAD, y `narracion.json` = v7 en las 10 escenas con 8·20·21·15·17·12·20·13·16·34 frases = las de `narracion_tiempos.json`). La voz de cada escena es posterior o igual al último cambio de su texto: `guion-v7.md` cambió de voz por última vez en `f2030151` y ese mismo commit trae s02 y s09 regrabadas.

Pendiente que no es de texto: el punto 3 (tres cortes ≥ 2 st) y el punto 4 (s07).

## Anexo E · Anclas de la música v4 (si la v8 las toca, se rompe el empalme)

| Escena | Frase ancla | Qué hace |
|---|---|---|
| s01 | «Y una guerra hay que pagarla» | entra la chacona |
| s02 | «Quiroz le puso un nombre a todo esto» | vuelve la tensión |
| s03 | «Falta ver qué pasó con los que perdieron algo» y «…y más cara» | cruce de familia; silencio |
| s04 | «El abogado habló de usura» | ep2-recorrido → respiro (arpa) |
| s05 | «A fines de mil ochocientos veinticinco se desplomó» · «Y esa bolsa no volvió a abrirse» | golpe pico; vuelve ep2 |
| s06 | «El contrabando funcionaba así» | entra el cierre (chacona cansada) |
| s07 | «Lo que iba a pagar la deuda estaba en las islas» | entra la rebelión |
| s08 | «Siguió siendo el dueño» · «Desde mil ochocientos cuarenta y dos» · «Entonces, el guano se gastaba antes de venderse» | respiro, golpe, la deuda |
| s09 | «El arreglo fue un canje» · «Contra Kinder…» · el eco «¿cuán endeudado nace…?» · «Próximo episodio» | la deuda → aprender; rebelión; cierre; tema |

Holguras de pista (musica_v4): la deuda 0,1 s, aprender 0,4, rebelión 0,4, golpe 0,9, respiro 2,2, ep2 3,1, tensión 3,2, chacona 3,3: **una frase que alargue s08–s09 en más de ~0,1–0,4 s se queda sin pista** y habrá que rehacer el empalme.

## Anexo F · Escucha

Ver `flujo/escucha.md`. Resumen: **no consta en ningún archivo que Gerson oyera la música v4 ni la vista m4.** Lo que consta es lo contrario («Nada de esto se oyó»; «Sin escuchar: falta que Gerson la oiga»). → **«No se escuchó.»**

## Propuesta de entrada para `roadmap/roadmap.json` (no escrita en el roadmap)

```json
{
  "id": "e2-sonido-v0-diagnostico",
  "fase": "e2",
  "titulo": "Ep. 2 · Sonido de la V0 de diagnóstico: estado de la voz, estados de música, silencio, presupuesto de efectos y regrabaciones",
  "entregable": "historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/{notas_sonido.md, biblia_sonido.md, tablero_sonido.json} y flujo/escucha.md. Voz: 10 escenas medidas, −15,7 a −16,0 LUFS; tomas de Higgsfield (clon c46b4749, motor elevenlabs_v4), no de ElevenLabs; tres cortes con salto de F0 ≥ 2 st con el método de medir_tono.py (s01→s02 −2,70; s03→s04 +2,10; s06→s07 +2,00) y uno (s06→s07) en los dos métodos. Música v4: continua (un solo hueco > 0,5 s, el silencio de s03, 2,08 s), voz sobre música 21,6–22,6 dB. Ninguna toma desactualizada contra la v7. No se escuchó.",
  "estado": "hecho",
  "depende_de": ["e2-vista-m4"],
  "prevista": null,
  "real": { "inicio": "2026-12-11", "fin": "2026-12-11" },
  "bloqueo": null,
  "evidencia": [
    "historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/notas_sonido.md",
    "historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/biblia_sonido.md",
    "historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/tablero_sonido.json",
    "historia/videos/002-saqueo-patriota/flujo/escucha.md"
  ],
  "tiempo": { "humano_min": null, "agente": null, "render_s": null, "maquina": "contenedor" }
}
```

`tiempo.agente` y `humano_min` quedan en `null`: no se midieron. No hubo render ni voz ni música nueva (créditos gastados: 0).
