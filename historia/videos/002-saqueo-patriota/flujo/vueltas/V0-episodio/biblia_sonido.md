<!-- Apartado «Sonido» de la biblia del Ep. 2 (plantilla historia/videos/largos/plantilla/biblia.md), listo para pegar en flujo/biblia.md.
     Silla Sonido, 2026-12-11. Skills: audiovision — «Si todo recibe acento, nada destaca.» (§3, punto 4); audiovision-2 — «Decidir que no hay música, o que la entrada espera a una mirada, ya es componer.» (§3, paso 3).
     Todo lo marcado «medido» sale de ffmpeg/librosa o de musica_v4_medidas.json; «razonado» es deducción; nada se escuchó. Detalle en notas_sonido.md. -->

## Sonido

- **Voz (medido).** Clon «Joder Jolines» de **Higgsfield** (`c46b4749-6c40-4424-9fd2-ce02afcbb0aa`), motor `elevenlabs_v4` dentro de Higgsfield, estabilidad 0,65, similitud 0,8, una toma por escena (dos tramos en s03 y s09). `narracion.json` aún dice ElevenLabs `sku3d…`: es la config del generador, no la de las tomas (decisión de Gerson del 3-dic: el Ep. 2 va con Higgsfield «al menos hasta que vea un render»). Tomas: s00 y s04 v7 (4-dic), s02, s08 y s09 v7b (5-dic), s01, s03, s05, s06, s07 v6 (3-dic). **Ninguna toma contradice la v7 actual** (cotejo whisper contra el guion).
- **Nivel de la voz (medido):** −15,7 a −16,0 LUFS integrado por escena (diferencia máxima 0,3 dB).
- **Saltos de tono entre escenas (medido; umbral < 2 st):**

| Corte | A (`medir_tono.py`) | B (3 s / 3,5 s) | Estado |
|---|---|---|---|
| s00→s01 | −0,85 | −0,90 | ok |
| s01→s02 | **−2,70** | −0,10 | A falla, B no: oír |
| s02→s03 | +1,20 | −0,40 | ok |
| s03→s04 | **+2,10** | +1,90 | A falla, B al borde |
| s04→s05 | −0,40 | +1,50 | ok |
| s05→s06 | −1,10 | 0,00 | ok |
| s06→s07 | **+2,00** | **+2,80** | **falla en los dos** |
| s07→s08 | −1,90 | −1,00 | al borde en A |
| s08→s09 | −1,25 | −1,10 | ok |

  Bloquea en V4 (Sonido: «salto ≥ 2 st»). Se regraba una escena de cada par que falle, con cierre afirmativo que cae (lección V5), y se mide de nuevo.

- **Estados de música por escena** (v4 montada; declarado por el plan, **razonado** en su asignación a los párrafos; lo medido es la cobertura y el ducking). Pistas de la familia A + `ep2-recorrido_v1` de columna; tres pistas de apoyo no medidas (la deuda, aprender a medir, tema provisional).

| Escena | Pistas | Estados (en orden) |
|---|---|---|
| s00 | tensión | bajo → presente en «¿Cuán endeudado…?» → sigue por el corte |
| s01 | tensión → chacona | bajo → presente en «las dos deudas» y la cifra → bajo → presente en «el país nació con dos deudas» |
| s02 | chacona → tensión | presente → bajo → presente en «secuestro» y «premio» → bajo → tensión presente en «Saqueo patriota» |
| s03 | tensión → golpe → **silencio** → ep2-recorrido | presente → golpe bajo (único cruce de familia) → presente → **corte** → bajo al volver |
| s04 | ep2-recorrido → respiro (arpa) | bajo → presente en Londres y «el abuso» → bajo → presente en los tratos privados → bajo |
| s05 | respiro → golpe → ep2-recorrido | bajo → presente → **pico** en «se desplomó la bolsa» → presente → **nota** grave en la deuda → bajo |
| s06 | ep2-recorrido → cierre | bajo → presente en «salían por mar» → bajo → presente → bajo → presente en el prefecto |
| s07 | cierre → rebelión → ep2-recorrido | bajo → presente → **protagonista** en los respiros de 1,8 y 4 s → presente → bajo (Vidal) → golpe grave → protagonista (cola) |
| s08 | ep2-recorrido → respiro → golpe → la deuda | presente → bajo → presente en «uno por ciento al mes» → bajo → golpe → presente en «papel que valía cinco» → la deuda |
| s09 | la deuda → aprender → rebelión → cierre → tema | presente → bajo → presente → bajo → presente → bajo → presente en «Hubo excepciones» → chacona en el eco → bajo → presente → **tema protagonista** |

- **Música continua (medido): cumple.** Un solo hueco de más de 0,5 s, el silencio de s03. Cobertura 100 % (s03: 97 %). Voz sobre música 21,6–22,6 dB (regla 20–24; `duck_db −22`). Subidas de 8 dB: 39 en el episodio (2,16/min); s07, s08 y s09 tienen 7, 7 y 10. Tarjeta final: música −25,3 LUFS en los últimos 10 s y último segundo −35,1 dBFS (no se corta en seco).
- **Aviso (medido/razonado):** bajo la voz el nivel de la música casi no distingue «bajo» de «presente» (todo entre −40 y −44 dBFS por párrafo, salvo s03.p5 en −47,2 y s05.p3 en −37,7): el estado se juega en los respiros. Se verifica de oído.
- **Silencio deliberado (medido):** **uno**, en s03 tras «…la terminaría pagando la gente común, y más cara», **2,08 s** (350,55–352,63 s del episodio; música de 77,42 a 79,4 s de la escena; voz callada 2,34 s); música a −37,6 LUFS justo antes, sin efectos en la ventana. Cumple 1,5–3 s. Pregunta abierta para Dirección: cae sobre la tesis (al 32 % del episodio), no sobre la cifra mayor (90 000 pesos, s07; la deuda duplicada, s09).
- **Dónde calla la voz** (medido, `narracion_tiempos.json` y `voz_respiros`): pausas de **≥ 3 s** en s02 (4,5 · 3 · 3 · 3), s03 (3 · 4,5 · silencio de 2,34), s04 (3,5), s06 (3 · **6** · 4), s08 (3 · 4) y s09 (3 · 4,5 · 3 · 5 · 4 · 5); respiros de montaje (no están en la toma) en s05 (6 respiros, 11,3 s), s07 (6, 11,9 s, con uno de 4 s) y s08 (3,2 s). Las pausas largas se montan, no se regraban. Voz sobre escena: 73–82 %, episodio 77 %; **s01 = 82 %** y tramos de voz de **29 s** sin pausa ≥ 1 s en s03 y s09 (semáforo `ENSENAR`: aviso).
- **Presupuesto de golpes y efectos** (propuesta razonada; el flujo no fija cifra): música, 3 golpes (s05 desplome, s07 golpe grave, s08 papel de cinco) + 1 nota (s05) + el corte de s03; efectos pesados (sello, carpeta, monedas) ≤ 2 por escena y ≤ 1 por minuto, ninguno sobre cifra o nombre ni en el silencio; efectos de papel solo si la imagen trae el papel y con variantes de archivo. **Hoy:** 195 efectos (hoja 129, pluma 26, tic 22, sello 10, carpeta 6, monedas 2), 18 pesados; s09 lleva 5 sellos en 36 s y tres efectos caen sobre cifras (`sello` en «mil», `tic` en «trece», `pluma` en «noventa»). Todos los nombres resuelven a un solo archivo de `sfx/` (E6).
- **Ambientes:** ninguno (cobertura 0 en las diez escenas; mesa seca). Decisión abierta para V2: ventana de mundo (mar, viento) en s06 y s07, o declarar el episodio entero como mesa.
- **Si cambia el texto (v8):** regla — una toma por escena; se regraba la escena cuya frase cambia; tras cada una, tiempos → −16 LUFS → cotejo → `medir_tono.py` contra la escena anterior y la siguiente → `musica_construir.py --v4 --medir`. **Hoy ninguna toma está desactualizada.** Anclas de música que la v8 no debe romper: «Y una guerra hay que pagarla» (s01), «Quiroz le puso un nombre a todo esto» (s02), «Falta ver qué pasó…» y «…y más cara» (s03), «El abogado habló de usura» (s04), «se desplomó la bolsa» y «Y esa bolsa no volvió a abrirse» (s05), «El contrabando funcionaba así» (s06), «Lo que iba a pagar la deuda estaba en las islas» (s07), «Siguió siendo el dueño», «Desde mil ochocientos cuarenta y dos» y «el guano se gastaba antes de venderse» (s08), «El arreglo fue un canje», «Contra Kinder…», el eco «¿cuán endeudado nace…?» y «Próximo episodio» (s09). Holgura de pista en s08–s09: 0,1–0,4 s.
- **Escucha:** **no se escuchó.** No consta que Gerson oyera la música v4 ni la vista m4 (ver `flujo/escucha.md`).
- **Licencia de la música:** Suno **[VERIFICAR]** (plan con que se generó la familia A). Tres empalmes de apoyo sin compatibilidad medida.
- **Medidas heredadas del tablero:** 61 filas (el encargo decía 63).
