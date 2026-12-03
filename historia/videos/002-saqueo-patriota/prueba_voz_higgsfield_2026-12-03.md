# Ep. 2 · Prueba de voz en Higgsfield: el cierre de la ESC 1 y el salto de tono a s02 (3 de diciembre de 2026)

**Actualización del mismo día:** Gerson nombró este clon el nuevo «Joder Jolines» de Higgsfield (voz de los Ep. 3 y 4 y voz provisional del Ep. 2).

**Empezó como una prueba, no como la narración.** La voz final sigue en ElevenLabs con la voz «Joder Jolines» (`CLAUDE.md` §1.1·1). Gerson pidió
el 3 de diciembre hacer las pruebas en Higgsfield para ahorrar los créditos de ElevenLabs, con un modelo de precio medio.

## Cómo se hizo

- **Voz:** un clon de prueba en Higgsfield, «Gerson prueba (de la toma s02 del Ep. 2)» (`voice_id c46b4749-6c40-4424-9fd2-ce02afcbb0aa`,
  tipo `element`), hecho con los primeros 90 s de `voz/s02.mp3`: es la narración del propio Gerson, clonada con su permiso.
- **Modelo:** `elevenlabs_v4` dentro de Higgsfield, el mismo motor de la voz final. Se eligió por precio medio: 0,46 créditos por
  frase de prueba, contra 0,04 de Qwen Flash, 0,48 de Seed Audio 1.5 y 0,60 de Seed Audio 1.0 (`estimate_audio_cost`, misma frase).
- **Texto:** las cuatro últimas oraciones de s01, desde «Entonces, el país nació con dos deudas.», cerradas con cada candidata
  de [`revision_A_guion_2026-12-03.md`](revision_A_guion_2026-12-03.md) §3, más la frase actual como control. Además, las dos
  primeras oraciones de s02, para tener el arranque con la misma voz. Una toma por texto, sin cortes.
- **Medida:** [`medir_tono.py`](medir_tono.py), con el método de la auditoría de sonido (§9.2): `librosa.pyin` y la mediana de la
  frecuencia fundamental de la última frase de una toma contra la primera de la siguiente. Antes se validó con las tomas
  reales: s01 termina en 130,4 Hz y s02 arranca en 105,6 Hz, **−3,7 st** (la auditoría midió −3,9; la diferencia es el corte de
  la frase).
- **Archivos** (fuera de git, `public/videos/002-saqueo-patriota/voz-pruebas/higgsfield-2026-12-03/`):

| Toma | Archivo | Job de Higgsfield | Duración |
|---|---|---|---|
| Cierre actual | `s01-cierre-actual.mp3` | `35ae0c14-2a65-41a5-ac05-8572bccb553a` | 17,1 s |
| A | `s01-cierre-A.mp3` | `f3fb9f2f-73ba-4e2a-b718-2118505808df` | 17,3 s |
| B | `s01-cierre-B.mp3` | `b29ca440-10fe-4758-a806-6b44ff125dc7` | 18,5 s |
| C | `s01-cierre-C.mp3` | `d8f8f74f-5875-4a6c-9290-a17969950e04` | 18,8 s |
| D | `s01-cierre-D.mp3` | `5514499d-44df-4738-8d48-1382d3b45b20` | 17,7 s |
| Arranque de s02 | `s02-inicio.mp3` | `e4fa3193-2720-41de-8d22-c7906592fdbe` | 10,0 s |

Costo: 6 tomas a unos 0,46 créditos (la D se envió dos veces: la primera la rechazó el servidor porque el clon aún no estaba
listo, sin cobro) y la creación del clon (no se cotizó aparte: **sin medir**).

## Resultado

Arranque de s02 con el clon: **130,8 Hz**.

| Cierre | Frase final | Tono de la última frase | Salto a s02 |
|---|---|---|---|
| Actual | «…quién se llevó qué, y qué le pasó.» | 140,9 Hz | −1,3 st |
| **A** | «…lo que se llevó cada uno y lo que le pasó después.» | 128,5 Hz | **+0,3 st** |
| B | «…dos cosas: lo que se llevó cada uno y lo que le pasó.» | 143,0 Hz | −1,5 st |
| C | «…lo que se llevó cada uno. Y vamos a anotar también lo que le pasó.» | 144,2 Hz | −1,7 st |
| D | «…quién se llevó qué. Y después, qué le pasó.» | 202,8 Hz | −7,6 st |

- **A es la única que cae** al tono de s02: afirma y termina en «después». Confirma la recomendación del escribano.
- **D sube como pregunta** («¿y después, qué le pasó?»): es la peor; descartarla.
- B y C quedan como la actual: sin salto grande, pero arriba.

## Cautelas (por qué esto no decide solo)

1. **El clon no es la voz de ElevenLabs.** Habla unos **6 st más agudo** que la toma original (arranca en ~160 Hz contra 112 Hz de
   `s01.mp3`) y su entonación es otra. Por eso el salto del cierre actual aquí es −1,3 st y no −3,7: lo que vale es la
   **comparación entre candidatas**, no la cifra absoluta.
2. Se midió el tono, no se escuchó. **Gerson elige de oído**, con los seis archivos.
3. La toma real tendrá la escena entera (1733 caracteres), no las cuatro últimas oraciones: el cierre puede cambiar con lo que
   viene antes. Cuando haya créditos de ElevenLabs, se genera s01 completa con A y se mide igual contra `s02.mp3`.
4. Cambiar la frase cambia el guion: A entra en `guion-v6.md` junto con V2, V4 y V6 (revisión del bloque A, §5).
