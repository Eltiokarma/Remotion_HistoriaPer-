# Ep. 2 · Voz con Higgsfield, guion v6 (3 de diciembre de 2026): completa, en `voz/`

**Es la voz de la vista previa.** Es el clon «Joder Jolines» de Higgsfield (`c46b4749-…`). Gerson decidió el 3 de diciembre
que esta es la voz de Higgsfield del canal, y que el Ep. 2 va con ella al menos hasta que vea un render. Si después quiere la
toma final en ElevenLabs, las tomas v5 de ElevenLabs se recuperan del historial de git (`voz/*.mp3`, `narracion_tiempos.json`
y `voz_palabras.json` del commit anterior a este). Antecedente: [`prueba_voz_higgsfield_2026-12-03.md`](prueba_voz_higgsfield_2026-12-03.md).

## Cómo se hizo

1. [`narracion_construir.py`](narracion_construir.py) lee `guion-v6.md`. `narracion.json` quedó con 7, 20, 21, 15, 16,
   12, 20, 13, 16 y 30 frases por escena y 11 frases cambiadas (s01, s02, s03 y s09).
2. [`narracion_higgsfield.py`](narracion_higgsfield.py) importa `scripts/narracion.py` sin cambiarlo:
   - `toma()` copia el MP3 de Higgsfield de `voz-pruebas/higgsfield-v6/tomas/{s}-toma{n}.mp3`.
   - `palabras()` usa faster-whisper `small` local en lugar de Scribe.
   - Las salidas van a `voz-pruebas/higgsfield-v6/` y a
     [`narracion_tiempos_higgsfield_v6.json`](narracion_tiempos_higgsfield_v6.json).
   - Son 12 tramos: una toma por escena, y dos en s03 y s09 por sus cortes.
3. Modelo `elevenlabs_v4`, `stability` 0,65 y `similarity_boost` 0,8, con el mismo texto y las mismas etiquetas de emoción
   que mandaría `narracion.py`. Las etiquetas no se leen en voz alta.
4. Para el render, la voz armada se copió a `public/videos/002-saqueo-patriota/voz/` y sus tiempos a `narracion_tiempos.json`.
   `voz_palabras.json` se regeneró con `scripts/marcas_voz.py` (faster-whisper).

## Créditos (de la lista de transacciones de Higgsfield)

| | Créditos |
|---|---|
| s00 (21:27) | 3,45 |
| s01–s09, 8 tramos (21:53:13–15) | 70,15 |
| s03-toma0, s03-toma1 y s09-toma1, reenviados por el límite de 8 trabajos a la vez (21:53:51) | 7,36 |
| **Total de la voz v6** | **80,96** |

Los cargos «Voiceover» de las 21:55 y las 22:02 (42,3 créditos) **no son de esta sesión**: son de otra que usa la misma cuenta.
Saldo al cerrar: 2756,42.

## Jobs

| Tramo | Job | Toma bruta |
|---|---|---|
| s00-toma0 | `2490b13e-361d-4d71-aa11-5870fee6194a` | 36,83 s |
| s01-toma0 | `fcd36317-66bc-4f22-9736-89fb3833170e` | 104,46 s |
| s02-toma0 | `1db6ed2e-49cf-4295-ae70-f347f115ee63` | 94,28 s |
| s03-toma0 | `2bafc42b-a7b6-4d25-a538-b85cdfc7901e` | 69,41 s |
| s03-toma1 | `4346d33a-c6f3-4b3f-ada7-cbd529b218b5` | 5,88 s |
| s04-toma0 | `ac9c8e50-833e-4ab5-8479-6929c32b089a` | 78,11 s |
| s05-toma0 | `b610eac7-c2a8-4855-96d1-c78ac1d6ebe9` | 71,39 s |
| s06-toma0 | `5d997d7c-55e3-47e5-bc95-8064f83e811f` | 93,73 s |
| s07-toma0 | `470fc54c-666c-40bd-a507-545f008bfaf1` | 76,75 s |
| s08-toma0 | `165f65ae-7ba4-459c-b6cc-389d85fb5bb2` | 86,36 s |
| s09-toma0 | `817dccea-0c5d-4169-8a29-40ea8d3e00de` | 147,44 s |
| s09-toma1 | `86b45fce-afdc-4913-908f-4b23cd0ffdff` | 3,32 s |

La toma de s09 (2934 caracteres) salió entera.

## Resultado por escena

| Escena | Higgsfield | ElevenLabs v5 | Nivel | Cotejo |
|---|---|---|---|---|
| s00 | 39,63 s | 38,61 s | −15,8 LUFS | 98 % |
| s01 | 112,35 s | 108,57 s | −15,7 | 99 % |
| s02 | 109,14 s | 102,91 s | −15,8 | 97 % |
| s03 | 85,66 s | 83,25 s | −15,9 | 99 % |
| s04 | 90,30 s | 86,85 s | −15,6 | 97 % |
| s05 | 75,40 s | 73,55 s | −15,7 | 97 % |
| s06 | 108,00 s | 103,59 s | −15,9 | 98 % |
| s07 | 80,69 s | 77,69 s | −15,7 | 98 % |
| s08 | 98,65 s | 95,27 s | −15,6 | 99 % |
| s09 | 179,15 s | 170,17 s | −15,8 | 97 % |
| **Total** | **978,96 s** | **940,45 s** | | |

La voz de Higgsfield es **4 % más lenta** (+38,5 s en total).

**Los avisos «REVISAR» no son palabras comidas.** Las frases con menos cobertura (0,77–0,80) son las de cifras. Se
transcribieron solas y la voz las dice completas: whisper las escribe en dígitos («1.200.000», «1.800.000», «3.600.000»).

## Saltos de tono entre escenas ([`medir_tono.py`](medir_tono.py))

| Corte | Última frase | Primera frase de la siguiente | Salto |
|---|---|---|---|
| s00→s01 | 133,8 Hz | 128,9 Hz | −0,7 st |
| **s01→s02** | 136,1 Hz | 117,8 Hz | **−2,5 st** |
| s02→s03 | 133,0 Hz | 125,6 Hz | −1,0 st |
| s03→s04 | 107,4 Hz | 115,8 Hz | +1,3 st |
| s04→s05 | 134,6 Hz | 130,0 Hz | −0,6 st |
| s05→s06 | 136,1 Hz | 127,8 Hz | −1,1 st |
| s06→s07 | 118,5 Hz | 133,0 Hz | +2,0 st |
| s07→s08 | 136,1 Hz | 125,6 Hz | −1,4 st |
| **s08→s09** | 144,2 Hz | 120,6 Hz | **−3,1 st** |

- **s01→s02 mejora, pero no tanto como en la prueba.** Con ElevenLabs era −3,7 st; ahora es −2,5. En la prueba, con
  solo las cuatro últimas oraciones, el cierre A daba +0,3: dentro de la escena entera, la última frase sube más.
- **El salto más grande ahora es s08→s09 (−3,1 st).**
- No se regeneró nada: cada toma nueva cuesta 5–14 créditos y sale al azar. Gerson juzga de oído en la vista previa si
  alguna de las dos se rehace.

## Lo flojo

- Whisper no marca carraspeos: `limpiar_eventos` no limpia nada con esta transcripción. Hay que oírlo.
- En s05 hay dos uniones sin pausa entre frases (después de la 1 y de la 3), justo donde el montaje mete sus respiros
  (`RESP` en `animatic_construir.py`). Si el corte se oye, se mueve el respiro o se regenera s05.
