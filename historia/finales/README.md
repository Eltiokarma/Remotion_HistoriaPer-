# Videos terminados

Lo que ya está aprobado y listo para subir a YouTube y TikTok. Los MP4 **no van a git**: viven en R2 (bucket
`historia-recursos`, misma ruta) y figuran en `recursos/manifiesto.json`. Para bajarlos: `node scripts/recursos.mjs bajar`.
Decidido el 2026-12-17 (Karma: «guardarlo en el lugar adecuado»).

| Archivo | Qué es | Formato | Estado |
|---|---|---|---|
| `shorts/ep1/sh03-parte2_las-dos-cuentas-del-corregidor_1080.mp4` | Short sh03, parte 2, «Las dos cuentas del corregidor» (ronda 11), con la marca de agua «Ni Medio Peso» | 1080 × 1920, 30 fps, H.264, AAC; −16 LUFS | **Aprobado por Karma el 2026-12-18** para YouTube y TikTok |

Cómo se hace uno: `npx remotion render <composición> out/… --scale=2 --crf=18` (la composición de los shorts es de 540 × 960 y
el SVG escala sin pérdida), revisar con `scripts/cuadros_raros.py`, copiarlo aquí con su nombre y `npm run recursos:subir`.
