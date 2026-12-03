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
