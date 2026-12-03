# Tomas de voz de la v6 del Ep. 1 (3 de diciembre de 2026): s06 y s09

Dos tomas nuevas, por las notas de Gerson al A6 (la carta de Panamá y la cuenta). El texto es el de [`guion-v6.md`](guion-v6.md), ya cotejado dos veces ([`revision_manuscrito_v6.md`](revision_manuscrito_v6.md)) y probado con un lector sin contexto antes de gastar voz.

Voz y ajustes, los de siempre: «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`), `eleven_v4`, estabilidad 0,65, similitud 0,8; montaje con `scripts/narracion.py` (una toma por escena; s06 en dos tramos por el corte del silencio). Las candidatas se pidieron a la API por fuera del script, con `previous_text` y `next_text` (el final de la escena anterior y el comienzo de la siguiente), y la elegida se dejó en `voz-pruebas/tomas/` para que `narracion.py` la montara, como en la v5.

## Qué se generó

| Escena | Candidatas | Elegida | Por qué |
|---|---|---|---|
| s06, tramo 1 (después del silencio de «y perdió») | 3 (`voz-pruebas/candidatas/s06-toma1-c0..c2.mp3`) | **c1** | Arranca a 121 Hz (la escena venía a ~120 Hz antes del silencio) y termina a 103 Hz, como la toma de la v5. La c0 se oye igual pero whisper `small` le oyó «virreia» dos veces; la c2 termina más baja (96 Hz) |
| s06, tramo 0 (hasta «y perdió») | ninguna | **la de la v5** | Ese texto no cambió. Se recortó de `voz/s06.mp3` de la v5 (0,2 a 81,0 s) y se dejó como `s06-toma0.mp3`: así el silencio, «y perdió» y el empalme con s05 quedan exactamente como Gerson los oyó. Los tiempos de las frases 1 a 13 coinciden con los de la v5 en ±0,04 s |
| s09 | 3 (`voz-pruebas/candidatas/s09-toma0-c0..c2.mp3`) | **c2** | La c1 dice «deglas» por «deudas» (lo oyen whisper `small` y `medium`). La c0 arranca más alta (120 Hz). La c2 arranca a 116 Hz y termina a 114-115 Hz, como la toma de la v5 (117 y 116) |

Además, se pidieron y se descartaron tres candidatas de s09 con el texto anterior a la segunda pasada del cotejo («hecho por lo bajo», que pasó a «calculado por lo bajo»).

Caracteres de ElevenLabs: s06, tramo 1 (unos 1000 por candidata) × 3; s09 (unos 1550) × 6. **Unos 12 300 caracteres en total.** No se midió el saldo antes y después.

## Duración

| Toma | v5 | v6 | Diferencia |
|---|---|---|---|
| s06 | 102,45 s | 139,17 s | **+36,7 s** (todo en la cola: de 3 frases a 10) |
| s09 | 63,75 s | 101,97 s | **+38,2 s** (de 10 frases a 17) |

Con los respiros de montaje y las colas, que no cambiaron, el episodio pasa de unos 1096 s a **1171,1 s** (19 min 31 s, según `animatic_construir.py`). Sigue bajo el máximo de unos 20 min, pero con poco margen.

## Empalmes (tono mediano de los primeros y los últimos 2,5 s con voz)

Medido con `librosa.pyin`; no es el mismo método de `tomas_v5.md` (que medía la frase entera), así que se comparan las dos versiones con este método.

| Empalme | v5 | v6 |
|---|---|---|
| s05 → s06 | sin cambio (el tramo 0 es el mismo) | sin cambio |
| silencio de «y perdió» → cola | 101 Hz → (la cola vieja) | 101 Hz → 121 Hz: sube **3,1 st** después de 2 s de silencio. Es un párrafo nuevo después del clímax; las tres candidatas arrancaban entre 117 y 121 Hz |
| s06 → s07 | 103 → 119 Hz (+2,5 st) | 104 → 119 Hz (**+2,3 st**) |
| s08 → s09 | 110 → 117 Hz (+1,1 st) | 110 → 116 Hz (**+0,9 st**) |
| s09 → s10 | 116 → 128 Hz (+1,7 st) | 114 → 128 Hz (**+2,0 st**) |

Ningún empalme queda peor en más de 0,3 semitonos. **Para el oído de Gerson:** el arranque después del silencio sube 3 semitonos; si se oye como salto, se puede pedir otra cola con el final de «y perdió» como contexto más corto.

## Cotejo de las tomas

| Toma | LUFS | Guion (Scribe, dentro de `narracion.py`) | faster-whisper | Diferencias |
|---|---|---|---|---|
| s06 | −16,6 | 99 % | `small`: el texto completo de la cola, palabra por palabra | Solo escritura. La toma entera queda 0,6 dB bajo el −16 de la regla; `narracion.py` nivela por frase al nivel común del episodio, así que no se tocó |
| s09 | −15,9 | 100 % | `small` y `medium`: texto completo | Escritura («Uyoa», cifras en números: «1750», «10.000», «48 millones») |

Respiros: el script alargó 4 en s06 y 8 en s09 con el aire de la propia toma (los del guion de 1 s o más). Las dos pausas de 2 s de la cuenta («aparte de esos diez» y «tamaño muy distinto») quedaron en 2,0 s.

Después de las tomas: `scripts/marcas_voz.py … s06 s09` (faster-whisper `small`) rehízo las marcas por palabra de `voz_palabras.json` para las anclas del animatic.

## Archivos

- `public/videos/005-la-plata-y-el-mercurio/voz/s06.mp3` y `s09.mp3` (en git: es la narración en MP3).
- Las tomas de la v5 quedan en `voz-pruebas/v5/` (fuera de git) y en el historial de git.
- `narracion.json`, `narracion_tiempos.json` y `voz_palabras.json`, regenerados.

## v6.1 (3 de diciembre de 2026, tarde): la cola de s06 con el texto aprobado por Gerson

Gerson aprobó un texto nuevo para la cola de la ESC 6 (`guion-v6.md`, «Voz v6.1»), con tres correcciones mínimas del cotejo (`revision_manuscrito_v6.md`, tercera pasada). Se rehízo solo el tramo 1 de s06; el tramo 0 (hasta «y perdió») sigue siendo la toma de la v5.

**Pedido de Gerson:** la cola anterior arrancaba unos 3 semitonos sobre «y perdió». Se buscó una que arranque más cerca.

| Tanda | Candidatas | Arranque · final | Nota |
|---|---|---|---|
| `d0`–`d4`, como antes (contexto: las cuatro frases anteriores; primera frase en tono `[calm] [serious]`) | 5 | 115–117 Hz · 97–106 Hz | Todas entre 2,2 y 2,5 st sobre «y perdió» (101 Hz) |
| `q0`–`q2` (contexto: solo la cita de Quiroz; primera frase en `[serious] [softly]`, el tono de «y perdió») | 3 | 102–103 Hz · 94–106 Hz | **q2 elegida**: arranca a 102 Hz (+0,2 st sobre «y perdió»), termina a 103 Hz; texto limpio en whisper `small`. q1 juntaba «al virrey» con «No era una denuncia» sin pausa |

La etiqueta de la primera frase de la cola pasó a `[serious] [softly]` en `narracion_construir.py` (`EMOCION`, frase 13), para que el guion diga lo que se grabó.

**Nivel.** La cola nueva es más suave; la nivelación por escena subía el tramo viejo a −14,2 LUFS (un escalón de 2,4 dB en el silencio). Se corrigió con `ganancia_frases` en `narracion.json` (−1,8 dB en las frases 1-13, +0,6 dB en la cola): las dos partes quedan a **−16,0 LUFS**.

**Pausa.** La pausa después de la orden de Madrid pasó de 0,8 a 1,2 s (en la toma, con su aire): sin ella, la cola tenía 27 s de voz seguida (§8 pide ≤ 25).

| | v6 | v6.1 |
|---|---|---|
| s06 (voz) | 139,17 s | **135,17 s** (−4,0) |
| Episodio (constructor) | 1173,1 s | **1169,1 s** (19:29) |
| Arranque de la cola frente a «y perdió» | +3,1 st | **+0,2 st** (medido en las tomas: 101 → 102 Hz) |
| s06 → s07 | +2,3 st | **+2,7 st** (102 → 119 Hz; en la v5, +2,5) |

Cotejo: Scribe 99 % (dentro de `narracion.py`); faster-whisper `small`, el texto completo. Caracteres: 8 candidatas de unos 830 = unos 6600 más (sin medir el saldo).

## v6.2 (3 de diciembre de 2026, noche): una frase de la cola de s06

Gerson cambió una frase porque «los delitos que, siendo virrey, había dejado pasar sin castigo» le seguía dejando la duda de si eran delitos de Amat: ahora dice «En ella, Ulloa le reclamaba que, siendo virrey, había dejado delitos sin castigar.» (cuarta pasada de cotejo: respaldada, da fe). Se regrabó el tramo 1 con el mismo procedimiento: 5 candidatas (`r0`–`r4`, primera frase en `[serious] [softly]`, contexto: la cita de Quiroz); **r4 elegida**: arranca a 104 Hz (+0,5 st sobre «y perdió», 101 Hz) y termina a 105 Hz (s06 → s07: +2,2 st). r2 arrancaba a 106 Hz pero juntaba «al virrey» con «No era una denuncia». Texto completo en faster-whisper `small`; Scribe 99 %. Nivel: −16,0 LUFS el tramo viejo y −16,1 la cola (mismas `ganancia_frases`). La pausa de 1,2 s después de la orden de Madrid se conserva. **s06: 136,1 s de voz; episodio: 1170,0 s (19:30).** Unos 4100 caracteres más (sin medir el saldo).

## v6.3 (3 de diciembre de 2026, noche): toma nueva de s07

Dos frases nuevas en la ESC 7, aprobadas por Gerson (`guion-v6.md`; fuentes en `fuentes_amat_tupac_2026-12-03.md`): «Amat dejó el cargo en mil setecientos setenta y seis.» al abrir, y «La ejecución fue en mayo de mil setecientos ochenta y uno, en la plaza del Cuzco.» después de «Fue apresado y ejecutado.» (la quinta pasada de cotejo cambió «Era mayo…» por «La ejecución fue en mayo…», para que no se oiga como fecha de la captura). Toma entera nueva (s07 no tiene cortes), con el final de s06 como `previous_text` y el arranque de s08 como `next_text`.

| Candidata | Arranque · final | Nota |
|---|---|---|
| c0 | 113 · 117 Hz | Limpia |
| **c1 (elegida)** | 113 · 120 Hz | Limpia (whisper `small`: texto completo, «Túpac Amaru Segundo»). Final más cerca del arranque de s08 |
| c2 | 114 · 124 Hz | Whisper oyó «birrey» |

| | v5 / v6.2 | v6.3 |
|---|---|---|
| s07 (voz) | 79,35 s (toma de la v4) | **92,83 s** (+13,5: las dos frases, unos 9 s con sus pausas, y una lectura algo más lenta) |
| Episodio (constructor) | 1170,0 s | **1183,5 s**; la escaleta da 19:43,9 (con su propia cuenta de colas), bajo el máximo de unos 20 min |
| s06 → s07 | 104 → 119 Hz (+2,3 st) | 104 → 113 Hz (**+1,4 st**) |
| s07 → s08 | 121 → 121 Hz (0 st) | 119 → 121 Hz (**+0,3 st**, medido en la toma montada) |

−15,9 LUFS; Scribe 100 %; 4 respiros alargados por el script. El respiro de montaje de s07 (3 s tras «Guamán Poma») sube un puesto en `animatic_construir.py` (`RESP`: de la frase 8 a la 9). Unos 4400 caracteres (3 candidatas; sin medir el saldo). La toma vieja queda en `voz-pruebas/v5/s07.mp3` y en git.
