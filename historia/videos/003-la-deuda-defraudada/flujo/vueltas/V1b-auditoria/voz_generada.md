# Voz de la fusión generada (2026-12-12)

- **Clon:** «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`), `eleven_v4`, stability 0,65, similarity_boost 0,8; una toma por escena
  (CLAUDE §1.1·1). Configuración: `../../../fusion/narracion.json`. Tomas en `public/videos/003-la-deuda-defraudada/voz-fusion/`
  (la voz de la v7 en `voz/` no se tocó). Tiempos reales: `../../../fusion/narracion_tiempos.json`.
- **Prueba previa de pronunciación:** «Hegan» se transcribía «Higgins»; con la grafía de toma «Jígan» se transcribe «Heegan».
  «Dreyfus» y `[pause]` (1,56 s) salieron bien. La grafía va solo en el constructor; el guion sigue diciendo «Hegan».
- **Cotejo de cada toma contra el guion:** `narracion.py` (cobertura por frase) y una transcripción con `scribe_v1`. Las quince
  dicen el texto completo; los avisos «REVISAR» de s04, s07 y s08 eran cifras que el transcriptor escribe con dígitos. Nivel entre
  −15,8 y −16,4 LUFS.
- **Silencios:** s14, 2,27 s después de «absolvía». s04 salió con ≈ 4,2 s después de «en vales»; Dirección recortó 2,0 s de aire
  (queda en 2,22 s, dentro de 1,5–3 s) y corrió los tiempos posteriores.
- **Duración medida de la voz:** 15 tomas, ≈ 926 s (15:26). Con los respiros de montaje del guion (≈ 195 s), el episodio queda en
  ≈ 18:40 más la tarjeta.

| Escena | s | Escena | s | Escena | s |
|---|---|---|---|---|---|
| s01 | 52,8 | s06 | 65,5 | s11 | 40,4 |
| s02 | 116,0 | s07 | 48,1 | s12 | 61,0 |
| s03 | 58,7 | s08 | 35,6 | s13 | 35,8 |
| s04 | 85,4 | s09 | 63,1 | s14 | 80,9 |
| s05 | 54,6 | s10 | 49,0 | s15 | 78,6 |

- **Gancho:** la pregunta entra a los 11,3 s (≤ 15 s).
- **Para oír primero (Gerson):** s01 y el acto III (s07–s09) y, uno tras otro, el silencio de s04 y el de s14. «Hegan» en s08 y
  s14: si no suena bien al oído, se cambia la grafía y se regeneran solo esas dos tomas.
