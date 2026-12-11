# Skills para hacer los videos largos

El flujo está en [`FLUJO_LARGOS.md`](FLUJO_LARGOS.md). Aquí se dice qué skill carga cada silla, dónde está ese skill y qué
hacer si una cuenta no lo tiene.

**Regla:** cada silla invoca su skill con la herramienta Skill **antes** de trabajar y en la cabecera de su archivo copia una
frase textual del skill con su sección. Que el encargo lo nombre no basta. Dirección comprueba la frase contra el `SKILL.md`
del disco (`grep -F "<frase>" -r .claude/skills historia/.claude/skills`). Si una frase no aparece, la entrega se rehace.

## 1. Dónde está cada skill

Hay tres lugares. Los dos primeros están en el repositorio y los tiene cualquier cuenta que lo clone. El tercero depende de
la cuenta.

| Lugar | Skills | Cuándo los ve la herramienta Skill |
|---|---|---|
| `.claude/skills/` (raíz del repo) | `direccion-historia`, `taller-de-mairena`, `escribidor-escribano`, `multimedia-learning`, `experto-youtube`, `estructura-visual-motion`, `diseno-y-animacion`, `arte-generativo-svg`, `arte-vectorial`, `teoria-del-color`, `audiovision`, `audiovision-2`, `redaccion-y-edicion-periodistica` | Siempre, desde la raíz del repo |
| `historia/.claude/skills/` | `canal-historia`, `producir-episodio`, `remotion-best-practices` y los `remotion-*` | Cuando se trabaja en archivos de `historia/`. Si no aparecen, se leen con Read: `historia/.claude/skills/<nombre>/SKILL.md` |
| Solo en la cuenta (plugins) | `alineacion-visual`, `skill-tipografico`, `design-interface-animation`, `entrada-pisa`, `dataviz` | Solo en la cuenta que los tiene instalados. **La otra cuenta puede no tenerlos** |

Si la herramienta Skill no muestra un skill que está en el repo, se lee su `SKILL.md` con Read y la entrega dice «cargado con
Read».

## 2. Por silla

| Silla | Skill principal | Apoyo | Si falta el de apoyo |
|---|---|---|---|
| Dirección (orquestador) | `direccion-historia` | `estructura-visual-motion`, `producir-episodio` (§1, §3, §4) | — |
| Texto | `taller-de-mairena` | `entrada-pisa` para el gancho, si está | El gancho lo cubren `taller-de-mairena` §2 y Plataforma |
| Escribano | `escribidor-escribano` | `redaccion-y-edicion-periodistica` | — |
| Enseñar | `multimedia-learning` | `dataviz` cuando hay cifras o gráficos, si está | `historia/CLAUDE.md` §8 y `LECCIONES_ANIMATIC.md` §17–19 |
| Plataforma | `experto-youtube` | — | — |
| Estructura | `estructura-visual-motion` | sus `references/` | — |
| Animación | `diseno-y-animacion` | `design-interface-animation`, si está | `historia/CLAUDE.md` §4 y `canal-historia/movimiento.md`. Los milisegundos de los skills de interfaz **no** se trasladan al video: mandan los pesos del canal |
| Imagen | `arte-generativo-svg` | `arte-vectorial`, `teoria-del-color` (valores) | — |
| Pantalla | `teoria-del-color` | `alineacion-visual`, `skill-tipografico`, si están | `videos/COMPOSICION_PANTALLA.md`, `historia/CLAUDE.md` §5 y §10, lecciones P12. Lo que no cubren (la elección de familia tipográfica y la prueba de miniatura) se anota en la biblia como «no cubierto» |
| Sonido | `audiovision` | `audiovision-2`, `docs/REGLAS_SUNO.md`, `musica/BIBLIOTECA.md` | — |
| Constructor | `canal-historia` | `remotion-best-practices`, `remotion-render`, `remotion-captions`, `remotion-maps` | Cuando un skill de Remotion choca con el canal, manda `historia/CLAUDE.md` §15 |

## 3. Por vuelta

| Vuelta | Skills que trabajan |
|---|---|
| V0 · Intención | Todos. Producen sobre todo `taller-de-mairena`, `escribidor-escribano`, `multimedia-learning`, `experto-youtube`, `estructura-visual-motion` y `teoria-del-color` |
| V1 · Tira | `arte-generativo-svg`, `canal-historia`, `estructura-visual-motion`, `multimedia-learning`, `teoria-del-color` (Pantalla). Revisan todos |
| V2 y V3 · Actos | Todos. Producen `audiovision` y `audiovision-2` (voz, música), `canal-historia` (montaje), `arte-generativo-svg` y `arte-vectorial` (imágenes) y `diseno-y-animacion` (movimiento) |
| V4 · Episodio | Todos revisan; `audiovision` arma la escucha completa |
| V5 · Publicación | `experto-youtube`, `skill-tipografico` (miniatura, si está), `remotion-captions`, `escribidor-escribano` (descripción y subtítulos) |
| V6 · Datos | `experto-youtube` |

## 4. Los que no se usan en los largos

`refactoring-ui` y `design-of-everyday-things` (son de interfaces; solo sirven para la página de revisión), los de documentos
(`docx`, `pdf`, `pptx`, `xlsx`, `docs`) y las herramientas del entorno (`claude-api`, `workflow-authoring`, `loop`,
`code-review` y otras).
