# Auditoría en paralelo del Prólogo · 2026-12-08 — encargo común

Video: **Prólogo · Alfonso W. Quiroz** (`historia/videos/001-el-hombre`), 8:00,7 (14 421 cuadros a 30 fps, 1920×1080).
No confundir con `000-quiroz` («El hombre que le sacó la cuenta al Perú», ~10 min): ese NO se audita.

## Material (ya preparado por el orquestador)

- Render completo de esta sesión a 960×540: `historia/out/prologo-auditoria.mp4` (fuera de git).
- Cuadros cada 2 s a 960×540: `historia/out/prologo-auditoria-cuadros/f_NNNN.png` (NNNN = segundo).
- Hojas de contacto por escena: `historia/out/prologo-auditoria-cuadros/hoja_sXX.png`.
- Datos de la escena: `historia/videos/001-el-hombre/escenas.json`, guion `guion-v2.md`, `musicalizacion.md`, `fuentes.md`.
- Audio: `historia/public/videos/001-el-hombre/voz/`, `.../musica/`; efectos en `historia/public/` (busca con `grep` las rutas que cita `escenas.json`).
- Motor: `historia/src/` (componentes en `src/escenas/`, rótulos en `src/components/texto/`, estilo en `src/estilo/`).
- Reglas del canal: `historia/CLAUDE.md` (§3 montaje, §5 composición, §6 sonido) y
  `historia/.claude/skills/producir-episodio/lecciones.md` (las marcadas **[Gerson]** son decisiones suyas: mandan sobre el skill).
- Auditorías anteriores de este video, para no repetir lo ya resuelto: `diseno/animatic-prologo-INFORME.md`, `revision_P7_2026-12-01.md`, `revision_gerson_2026-11-10.md`.

Para un cuadro a resolución completa: `npx remotion still v001-el-hombre out/x.png --frame=N` (desde `historia/`).

## Inicio de cada escena (s del video)

| s00 | s01 | s02 | s03 | s04 | s05 | s06 | s07 | s08 | s09 | s10 | fin |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0,00 | 26,53 | 60,03 | 87,90 | 124,43 | 180,47 | 227,67 | 288,50 | 390,70 | 447,90 | 468,20 | 480,70 |

## Reglas para todos los agentes

- **Solo auditas: no tocas** `src/`, `scripts/`, `escenas.json`, `roadmap/`, ni haces commits ni subes a R2.
  Tu único archivo es tu informe en esta carpeta (`auditoria_2026-12-08/`). Archivos temporales: en tu scratchpad o `historia/out/`.
- No hay otro render en curso; si necesitas un tramo de audio o video, córtalo del mp4 con ffmpeg. No lances `remotion render` del video entero.
- Etiqueta cada hallazgo: **medido** (instrumento y cifra), **observado** (lo viste en un cuadro / lo oíste en un tramo medido) o **inferido**.
- Cada hallazgo: momento (mm:ss y escena), qué pasa, qué regla del skill o de CLAUDE.md incumple, gravedad (**grave / media / leve**),
  y el cambio concreto propuesto (archivo y prop si lo sabes).
- Di también qué funciona y no debe tocarse.
- Informe final al orquestador (breve): veredicto en una línea, número de hallazgos por gravedad, ruta del informe.
