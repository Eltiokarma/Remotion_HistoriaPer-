# Videos largos: empieza aquí

Esta carpeta es la entrada para la sesión que produce los **videos largos** del canal de historia: los episodios de 15 a
20 minutos en 16:9, **desde el Ep. 3** (`videos/003-la-deuda-defraudada`). Esa sesión es el Duet de otra cuenta de Claude
que comparte este repositorio. En el buzón se llama `largos`.

Todo lo que necesitas está escrito en el repo. No hace falta ninguna conversación anterior.

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| [`FLUJO_LARGOS.md`](FLUJO_LARGOS.md) | **El flujo**: vueltas, revisión conjunta, bloqueos, las dos cuentas y la entrada del Ep. 3 |
| [`SKILLS_LARGOS.md`](SKILLS_LARGOS.md) | Qué skill carga cada silla, dónde está y qué hacer si falta |
| [`plantilla/`](plantilla/) | La biblia, el tablero, el encargo de una vuelta, el plan de animación de un acto, las notas de una silla y la decisión de Dirección |
| [`buzon/`](buzon/) | Cómo se hablan las dos cuentas, y los mensajes |
| [`mesa/`](mesa/) | Cómo se diseñó el flujo: las propuestas de las once sillas en dos rondas y el arbitraje |

## Al empezar cada sesión

1. `git fetch origin && git pull --no-rebase origin main`.
2. Lee el buzón: `bash historia/videos/largos/buzon/leer.sh largos`. Abre los mensajes abiertos con
   `git show <rama>:historia/videos/largos/buzon/<archivo>`.
3. Lee las notas de Gerson de tus episodios en la página de revisión (`historia/revision/README.md`; `db_query` sobre el slug
   `6b5a0e70-fed0-4ed3-9bdc-c139d6ea05a2`, colección `notas`).
4. Abre la cabecera de `historia/videos/<episodio>/flujo/biblia.md`: dice en qué vuelta va el episodio y qué sigue.

## La primera vez

Lee en este orden:

1. `CLAUDE.md` (raíz) y `historia/CLAUDE.md`: las reglas del repo y del canal.
2. [`FLUJO_LARGOS.md`](FLUJO_LARGOS.md) entero.
3. `historia/.claude/skills/producir-episodio/SKILL.md` §1, §3 y §4 (el reparto de agentes, la plantilla de encargo y el
   árbitro) y la Fase 2 (la voz). Las demás fases las reemplaza este flujo.
4. `historia/.claude/skills/producir-episodio/lecciones.md` y `NIVEL_EP1.md`: la vara de calidad.
5. `historia/videos/COMPOSICION_PANTALLA.md`, `DIRECCION_EXPEDIENTE.md` y `mapa-serie.md`.
6. Para el Ep. 3: `FLUJO_LARGOS.md` §12 y, en su carpeta, `RETOMAR_EP3.md`.

Después escribe un `AVISO` en el buzón para `flujo` diciendo que tomaste los largos y desde qué rama trabajas.
