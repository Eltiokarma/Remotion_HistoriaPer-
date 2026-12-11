# Este repositorio

Dos proyectos independientes:

- **`historia/`** — videos animados del canal de historia del altiplano (Remotion). Antes de tocar
  algo ahí, leer **`historia/CLAUDE.md`**: son las reglas del canal (rigor, dirección, sonido, cómo
  enseñar) y cómo está ordenado el código.
  **Bandeja de revisión:** Gerson deja sus notas en la página de revisión
  (https://claude.ai/artifact/EFs3astzo6UAJpAVoZ65Y5). Al empezar una sesión en `historia/`, consultar las notas
  abiertas y las reglas aprobadas con `db_query` sobre el slug `6b5a0e70-fed0-4ed3-9bdc-c139d6ea05a2`, colección `notas`,
  y procesarlas como dice `historia/revision/README.md`.
- **`karaoke-fansub/`** — editor local de karaoke (ver su README).

**Roadmap (requisito de todos los proyectos).** El estado del trabajo vive en
`roadmap/roadmap.json` (fuente única) y se publica en `ROADMAP.md` con `node roadmap/generar.mjs`;
nunca se edita `ROADMAP.md` a mano. Al terminar o bloquear una tarea, se actualiza el JSON: estado,
fecha real, evidencia y tiempo medido (humano, agente, render). Lo que no se midió queda en `null`:
no se inventan tiempos, porcentajes ni tokens.
Si una fusión choca en `ROADMAP.md`, no se resuelve a mano: se resuelve `roadmap.json` (conservando
las tareas de las dos ramas), se corre `node roadmap/generar.mjs` y se comprueba con `--comprobar`.

**Herramientas y laboratorio.** `docs/HERRAMIENTAS.md` dice qué herramienta está verificada,
propuesta o pendiente. Las pruebas de herramientas nuevas van en `historia/laboratorio/` (ver su
README), nunca dentro de un episodio.
Los prompts de Suno siguen `docs/REGLAS_SUNO.md`; ElevenLabs, `docs/RUTINA_ELEVENLABS.md`.

**Imágenes y archivos pesados: R2 es la única fuente.** Nada queda en una computadora: lo que se genera se sube a R2 con su
manifiesto en la misma sesión, y una sesión nueva baja de R2 lo que necesita antes de medir o renderizar (`historia/CLAUDE.md`
§1.1·5).

**Producir un episodio:** con agentes en paralelo según el skill `historia/.claude/skills/producir-episodio/` (el
orquestador es el modelo más avanzado; los agentes, modelos intermedios, cada uno con su skill; auditorías en paralelo y un
árbitro). Decidido por Gerson el 2026-12-04. **Los videos largos, desde el Ep. 3, siguen
`historia/videos/largos/FLUJO_LARGOS.md`** (vueltas sobre una sola pieza, con revisión conjunta y la última palabra de
Dirección). Los produce la sesión de otra cuenta, y las dos cuentas se hablan por `historia/videos/largos/buzon/`.

Se trabaja sobre `main`. Mensajes de commit en español.
