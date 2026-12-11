# Encargo de la mesa del flujo de los videos largos (2026-12-11)

Pedido de Karma (Gerson en `historia/CLAUDE.md`), 2026-12-11: diseñar el flujo de trabajo de los **videos largos** de
historia, que se aplica **desde el Ep. 3** (`videos/003-la-deuda-defraudada`, hoy en guion v7). Debe ser el mismo tipo de
flujo que la mesa de skills diseñó para los shorts, adecuado al formato largo:

- **una dirección única** con la última palabra;
- **ciclos iterativos** (vueltas sobre una sola pieza) en vez de fases lineales;
- **escalera de fidelidad**: la pieza sube de fidelidad en cada vuelta y lo que se revisa es siempre la misma pieza;
- **revisión de todos los skills sobre la misma pieza**, no informes por separado;
- el flujo lo diseñan los propios skills como expertos, cada uno con su skill cargado de verdad, con una
  orquestación precisa entre ellos, no una lista de etapas.

Los videos largos **no se hacen en la cuenta que diseña este flujo**: los hará el Duet de otra cuenta de Claude que comparte
el repositorio. El flujo tiene que quedar escrito de forma clara y completa para que esa sesión lo lea y lo siga, con una
forma de comunicarse entre las dos cuentas a través del repo.

## Referencias

- El flujo de shorts v2 y su mesa: rama `claude/busy-albattani-bi76pt`, carpeta `historia/videos/shorts/`
  (`FLUJO_SHORTS.md`, `SKILLS_SHORTS.md`, `ep1/PROTOCOLO_MESA.md`, `flujo/r1_*.md` y `flujo/r2_*.md`).
- El oficio de los largos: `historia/CLAUDE.md`, `historia/.claude/skills/producir-episodio/` (`SKILL.md`, `NIVEL_EP1.md`,
  `lecciones.md`), `historia/videos/LECCIONES_ANIMATIC.md`, `COMPOSICION_PANTALLA.md`, `DIRECCION_EXPEDIENTE.md`,
  `mapa-serie.md`, `historia/APRENDIZAJES_PRODUCCION.md`, `historia/revision/README.md` (la página de revisión de Gerson),
  y los episodios hechos: `005-la-plata-y-el-mercurio/` (Ep. 1: rondas A2–A7, G, H, I) y `003-la-deuda-defraudada/`.

## Las sillas

| Silla | Skill que carga | Archivo |
|---|---|---|
| Dirección | `direccion-historia` + `estructura-visual-motion` | `r1_direccion.md` |
| Texto (invención) | `taller-de-mairena` | `r1_mairena.md` |
| Escribano (verdad y norma) | `escribidor-escribano` | `r1_escribano.md` |
| Enseñar | `multimedia-learning` | `r1_ensenar.md` |
| Plataforma | `experto-youtube` | `r1_plataforma.md` |
| Estructura visual | `estructura-visual-motion` | `r1_estructura.md` |
| Animación | `diseno-y-animacion` | `r1_animacion.md` |
| Imagen (dibujo y personajes) | `arte-generativo-svg` + `arte-vectorial` | `r1_imagen.md` |
| Pantalla (alineación, color, letra) | `teoria-del-color` (+ `alineacion-visual`, `skill-tipografico` si están en la cuenta) | `r1_pantalla.md` |
| Sonido | `audiovision` + `audiovision-2` | `r1_sonido.md` |
| Constructor (motor) | `canal-historia` (+ `remotion-best-practices`) | `r1_constructor.md` |

Ronda 1: cada silla propone desde su oficio. Ronda 2: cada silla lee las propuestas que la tocan y responde acepto /
ajusto / rechazo con su regla. Síntesis: Dirección, con la última palabra.
