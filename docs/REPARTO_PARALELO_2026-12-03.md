# Reparto en paralelo · 3 de diciembre de 2026 (noche)

Pedido de Gerson: avanzar en conversaciones paralelas, tanto Claude como ChatGPT. Todas trabajan sobre `main`; cada una es
dueña de sus archivos y no toca los de las demás.

## Quién lleva qué

| Conversación | Frente | Dueña de |
|---|---|---|
| Claude · sesión original del Ep. 2 | Vista previa a 720p (< 50 MB) con la voz de Higgsfield | `002-…/voz/`, `narracion*.json`, `voz_palabras.json` |
| Claude · «Ep. 2 · pantalla» | Animatic al día con el motor A7, gestos v7, correcciones de rótulos | `002-…/animatic_escenas.py`, `animatic_construir.py`, `escenas.json`, música a3 |
| Claude · «Ep. 2 · rigor» | `[VERIFICAR]` del riel, fuentes, imágenes sin cotejo | `002-…/linea.json`, `verificar_riel_2026-12-03.md`, `correcciones_pantalla_2026-12-03.md`, `rigor_2026-12-03.md` |
| Claude · «Ep. 2 · imágenes» | Recursos v8 en Higgsfield (tope de 120 créditos) | `002-…/recursos_v8.md`, `recortar_v8.py`, sección «Recursos v8» de `fuentes.md` |
| Claude · «Manuscrito tramo IV» | Ep. 5: expediente y guion v1 (guano monopolizado, Contrato Dreyfus) | `historia/videos/006-*/` |
| Claude · sesión del Ep. 1 y el motor | Ep. 1 y el motor compartido | `005-…/`, `historia/src/`, `historia/scripts/`, `DIRECCION_EXPEDIENTE.md` |
| ChatGPT · conversación A | Ep. 3 «La deuda defraudada»: sonido, animatic y vista previa | `003-la-deuda-defraudada/` |
| ChatGPT · conversación B | Ep. 4 «El lavado»: guion, cotejo, línea, imágenes y voz | `004-el-lavado/` |

Todas comparten `roadmap/roadmap.json`: cada una agrega o cambia **solo su propia tarea**. Si choca `ROADMAP.md`, se resuelve
el JSON conservando las tareas de las dos ramas y se corre `node roadmap/generar.mjs`.

## Prompt para ChatGPT · conversación A (Ep. 3)

```
Trabajas en el repo Eltiokarma/Remotion_HistoriaPer-, rama main, commits en español. Lee primero CLAUDE.md (raíz),
historia/CLAUDE.md, docs/TRASPASO_2026-12-03.md y docs/REPARTO_PARALELO_2026-12-03.md.

Tu frente es SOLO el Ep. 3 «La deuda defraudada» (historia/videos/003-la-deuda-defraudada/). Ya tienes guion v4, línea de
tiempo, retratos, siluetas y ciclos, y la voz de «Joder Jolines» de Higgsfield. Sigue en este orden:
1. Plan de música por escena, como historia/videos/002-saqueo-patriota/musica_plan_v1_2026-12-03.md (léelo como modelo)
   y la auditoría de sonido del Ep. 1 (005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md). Las pistas de Suno las
   genera Gerson a mano: deja los prompts según docs/REGLAS_SUNO.md.
2. Animatic con el motor del riel (historia/scripts/riel_motor.py), copiando la forma de
   002-saqueo-patriota/animatic_construir.py y animatic_escenas.py. Escribes solo archivos de tu carpeta: el motor NO se toca
   (es de otra sesión). Si el motor no hace algo que necesitas, anótalo en tu informe.
3. Revisión con hojas de cuadros (node scripts/cuadros_episodio.mjs 003-la-deuda-defraudada <carpeta> 3, desde historia/).
4. Vista previa: render por tramos de unos 2500 cuadros (--frames, --scale=0.5, --concurrency=3), unión con ffmpeg y salida a
   720p de menos de 50 MB (dos pasadas con bitrate fijo, como .github/workflows/render.yml). Un render entero de 18 minutos
   tumbó el contenedor dos veces.
Antes de cada commit: cd historia && npm run typecheck && npm run reglas && npx tsx scripts/validar.ts 003-la-deuda-defraudada;
desde la raíz, node roadmap/generar.mjs --comprobar. Antes de cada push: git pull --no-rebase origin main.
No toques: historia/src/, historia/scripts/, DIRECCION_EXPEDIENTE.md, ni las carpetas 002-, 004-, 005- y 006-.
No inventes datos: sin página en Quiroz, [VERIFICAR]. La licencia comercial de Higgsfield queda [VERIFICAR].
Al terminar cada paso: commit, push, tu tarea del roadmap (lo no medido en null) y un informe corto para Gerson.
```

## Prompt para ChatGPT · conversación B (Ep. 4)

```
Trabajas en el repo Eltiokarma/Remotion_HistoriaPer-, rama main, commits en español. Lee primero CLAUDE.md (raíz),
historia/CLAUDE.md, docs/TRASPASO_2026-12-03.md y docs/REPARTO_PARALELO_2026-12-03.md.

Tu frente es SOLO el Ep. 4 «El lavado» (historia/videos/004-el-lavado/). Hoy tiene guion v2, sus revisiones
(revision_manuscrito_v2.md y _fe.md) y la auditoría de YouTube. Haz lo mismo que ya hiciste con el Ep. 3, en bloques:
A. Guion v3 con las revisiones aplicadas, una pasada de redacción y un cotejo independiente contra Quiroz
   (historia/bibliografia/quiroz-2013-texto/). Lo que pida decisión de Gerson, en una lista corta, sin inventar.
   Lee el final del Ep. 3 (003-…/guion-v4.md) para empalmar y no repetir.
B. linea.json con anclas exactas del guion (modelo: 003-…/linea.json).
C. Retratos, siluetas y ciclos (modelo: 003-…/recursos_v4.md), registrados en fuentes.md.
D. Voz con «Joder Jolines» de Higgsfield, una toma por escena, −16 LUFS y cotejo contra el guion (modelo:
   003-…/voz_higgsfield_v4.md).
Antes de cada commit: cd historia && npm run typecheck && npm run reglas; desde la raíz, node roadmap/generar.mjs --comprobar.
Antes de cada push: git pull --no-rebase origin main.
No toques: historia/src/, historia/scripts/, DIRECCION_EXPEDIENTE.md, ni las carpetas 002-, 003- (es de tu otra
conversación), 005- y 006-.
No inventes datos: sin página en Quiroz, [VERIFICAR]. La licencia comercial de Higgsfield queda [VERIFICAR].
Al terminar cada bloque: commit, push, tu tarea del roadmap (lo no medido en null) y un informe corto para Gerson.
```
