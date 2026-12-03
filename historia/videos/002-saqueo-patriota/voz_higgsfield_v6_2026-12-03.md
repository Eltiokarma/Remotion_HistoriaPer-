# Ep. 2 · Voz provisional con Higgsfield, guion v6 (3 de diciembre de 2026): **incompleta, solo s00**

**Es una prueba, no la narración.** La voz final será de ElevenLabs. Gerson pidió hacer las pruebas en Higgsfield hasta ver
un render. Antecedente: [`prueba_voz_higgsfield_2026-12-03.md`](prueba_voz_higgsfield_2026-12-03.md).

**Estado:** solo s00 está generada y armada. El envío de los otros 11 tramos (s01–s09, unos 81 créditos) lo bloqueó el
sistema de permisos de la sesión, que no aceptó el gasto. Falta que Gerson lo autorice para seguir.

## Cómo se hizo

1. [`narracion_construir.py`](narracion_construir.py) lee ahora `guion-v6.md`. Regeneró `narracion.json` sin avisos de
   frases que no coinciden: 7, 20, 21, 15, 16, 12, 20, 13, 16 y 30 frases por escena, y 11 frases cambiadas (s01, s02,
   s03 y s09).
2. [`narracion_higgsfield.py`](narracion_higgsfield.py) importa `scripts/narracion.py` sin cambiarlo:
   - `toma()` copia el MP3 de Higgsfield de `voz-pruebas/higgsfield-v6/tomas/{s}-toma{n}.mp3`.
   - `palabras()` usa faster-whisper `small` local en lugar de Scribe, para no gastar créditos de ElevenLabs.
   - Las rutas se desvían a una raíz temporal donde `voz/` apunta a `voz-pruebas/higgsfield-v6/`.
   - Las salidas van a `voz-pruebas/higgsfield-v6/sNN.mp3` y [`narracion_tiempos_higgsfield_v6.json`](narracion_tiempos_higgsfield_v6.json).
   - No toca `voz/`, `narracion_tiempos.json` ni la caché de tomas de ElevenLabs.
   - Con `--tramos` lista los 12 tramos: una toma por escena, y dos en s03 y s09 por sus cortes.
3. Modelo `elevenlabs_v4` con el clon de prueba (`c46b4749-…`, `element`), `stability` 0,65 y `similarity_boost` 0,8,
   con el mismo texto y las mismas etiquetas de emoción que mandaría `narracion.py`.

## Etiquetas de emoción

En s00 **no se leen en voz alta**. Whisper transcribe la toma sin «calm», «serious» ni corchetes. Por eso el resto se
envía con etiquetas.

## Créditos

| | Créditos |
|---|---|
| Cotización de s00 con etiquetas (705 caracteres) | 3,45 |
| Cotización de s00 sin etiquetas (586 caracteres) | 2,76 |
| Estimado de los 12 tramos con etiquetas (17.293 caracteres, unos 0,0049 por carácter) | ~84,6 |
| Saldo antes | 2879,68 |
| Saldo después de s00 | 2876,23 |
| **Gastado (por saldo)** | **3,45**, igual a la cotización |

## Jobs

| Tramo | Job | Caracteres | Toma bruta |
|---|---|---|---|
| s00-toma0 | `2490b13e-361d-4d71-aa11-5870fee6194a` | 705 | 36,83 s |
| s01-toma0 … s09-toma1 | no enviados (bloqueo de permisos) | 16.588 | — |

## s00: resultado

- **Duración:** 39,68 s con Higgsfield, contra 38,66 s de la toma actual de ElevenLabs (`voz/s00.mp3`): **+1,0 s**. La
  voz provisional estimaba 48,95 s.
- **Nivel:** −15,8 LUFS.
- **Cotejo:** 98 % del guion. Se alargaron 3 respiros con el aire de la toma.
- **Tono** ([`medir_tono.py`](medir_tono.py)):

| Toma | Primera frase | Última frase |
|---|---|---|
| Higgsfield | 116,5 Hz | 133,8 Hz |
| ElevenLabs | 106,2 Hz | 117,8 Hz |

  La pregunta final («¿Cómo nace endeudado…?») sube, como en la toma actual. Los saltos entre escenas, sobre todo
  s01→s02, quedan sin medir porque faltan las otras escenas.

## Lo flojo

- **Aviso de cobertura en s00, que no es de la voz.** `escena()` marcó REVISAR en «…un millón doscientas mil libras
  esterlinas». La voz lo dice completo: transcrita sola, la toma da «1,200,000» → «un millón doscientos mil». En la toma
  armada, whisper escribió la cifra de otra forma y `tokens()` la leyó como «uno doscientos cero». Es un fallo de la
  normalización de cifras, no una palabra comida. Ya se corrige la coma de miles (`1,200,000`); queda el caso de las
  cifras separadas por espacios.
- Whisper no marca carraspeos: `limpiar_eventos` no limpia nada con esta transcripción.
- Faltan s01–s09.
- La toma de s09 (2934 caracteres) no se probó. Si la rechazan por larga, se parte en la frase más cercana a la mitad.
