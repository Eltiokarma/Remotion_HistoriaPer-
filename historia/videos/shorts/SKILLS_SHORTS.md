# Skills para hacer los shorts (TikTok, Shorts, Reels)

Pedido de Karma, 2026-12-11: «Tienes que tener bien en cuenta todos los skills que tenemos para la generación de video.
Algunos fueron creados para la generación de mesa de estudios, pero son útiles también… lista todos los skills que tenemos y
deja bien anotados todos los apropiados para hacer los TikToks.»

**El orden de trabajo está en [`FLUJO_SHORTS.md`](FLUJO_SHORTS.md)**: fases, skills por fase, controles de Audiovisión y aprobaciones de Karma.

**Lista obligatoria de la mesa.** Cada agente que escribe, dibuja, compone, anima, mezcla o audita un short **invoca su skill
con la herramienta Skill antes de trabajar** y lo nombra en su informe. Que el prompt lo mencione no basta: el constructor del
S6 v3 solo cargó `canal-historia` y por eso los dibujos salieron como boceto (comprobado en su registro, 2026-12-11). El
orquestador revisa en el registro de cada agente qué skills se invocaron de verdad.

Inventario hecho con los skills disponibles en esta sesión (los del repo, `historia/.claude/skills/`, y los de la cuenta).

## 1. Los que se usan en los shorts

| Skill | Origen | Fase | Para qué en un short | Silla de la mesa |
|---|---|---|---|---|
| `canal-historia` | repo | todas | Reglas del canal, `tramo` y pesos, azar con semilla, trampas de Remotion, verificación e informe | Constructor (siempre) |
| `direccion-historia` | repo | guion, voz, pase final | Que golpee y no suene a IA; lista negra de frases; intensidad, cambio, intención | Dirección y rigor |
| `producir-episodio` | repo | orquestación | Agentes en paralelo, auditorías y árbitro; `NIVEL_EP1.md` | Orquestador |
| `taller-de-mairena` | cuenta | guion (invención) | Ángulo, escena, dato, giro y cierre antes de redactar; va **antes** del Escribano | Texto |
| `escribidor-escribano` | cuenta (Mesa de Estudios) | guion (revisión), rótulos | Revisa lo que escribió el taller: verdad, norma, puntuación y ritmo de cada frase y rótulo; va **después** del taller | Texto |
| `entrada-pisa` | cuenta (Mesa de Estudios) | guion (gancho) | Choque entre lo que se predice y lo que se mide, imagen y pregunta: sirve para el gancho de los primeros 2 s | Texto y plataforma |
| `redaccion-y-edicion-periodistica` | cuenta | guion | Estructura de noticia y crónica, edición, verificación de datos | Texto (apoyo) |
| `experto-youtube` | cuenta | guion, título, portada, publicación | Gancho, retención, Shorts, títulos, orden de publicación, Analytics | Plataforma |
| `multimedia-learning` | cuenta (Mesa de Estudios) | guion, imagen | Mayer: segmentar, señalizar, contigüidad, coherencia, carga; que enseñe y no solo exponga | Enseñar |
| `estructura-visual-motion` | cuenta | dirección visual, storyboard, auditoría | Block (contraste y afinidad, espacio, línea, forma, tono, color, ritmo, intensidad) y Shaw (style frames, animatic, tipografía cinética) | Estructura visual y motion |
| `diseno-y-animacion` | cuenta | dirección visual, animación | Jerarquía, movimiento con propósito, densidad, coreografía; qué se anima y cuándo | Diseño y animación |
| `design-interface-animation` | cuenta (Mesa de Estudios) | animación | Val Head: ficha y storyboard de cada movimiento, sistema de movimiento | Diseño y animación (apoyo) |
| `arte-generativo-svg` | cuenta (Mesa de Estudios) | dibujo | Del encargo a la idea, Bézier, composición, filtros, auditoría y verificación visual de cada dibujo | Dibujo SVG |
| `arte-vectorial` | cuenta (Mesa de Estudios) | dibujo, código | viewBox, trazados, ruido, filtros (`feTurbulence`, desplazamiento), animación SVG, depuración | Dibujo SVG |
| `alineacion-visual` | cuenta | composición | Agrupar, alinear, repartir y encuadrar; paso de 16:9 a 9:16; rótulos y subtítulos | Alineación |
| `teoria-del-color` | cuenta | color | Paleta, valores y luminancia, contraste WCAG, daltonismo, rojo con significado | Color |
| `skill-tipografico` | cuenta | tipografía | Elección y composición de letra, jerarquía, tipografía en pantalla y portadas | Tipografía |
| `dataviz` | cuenta | gráficos | Cifras, barras, contadores y mapas de datos: forma correcta, color y legibilidad | Enseñar y diseño (cuando hay cifras) |
| `audiovision` | repo | sonido (controles AV-1, AV-3, AV-4, obligatorios) | Chion: valor añadido, síncresis, silencio, voz, fuera de campo | Sonido |
| `audiovision-2` | repo | música (controles AV-2, AV-4, obligatorios) | Davis: spotting, entrada y salida, música bajo la voz, licencias | Sonido |
| `remotion-best-practices` y `remotion-*` | repo | código, render, subtítulos | Técnica de Remotion; cuando choquen con el canal manda `historia/CLAUDE.md` §15. Útiles: `remotion-render`, `remotion-captions`, `remotion-maps`, `remotion-markup`, `remotion-docs` | Constructor |

Reglas de oficio fuera de los skills que también mandan: `historia/CLAUDE.md`, `videos/COMPOSICION_PANTALLA.md` (rejilla y
saturación; ver la rejilla 9:16 de la auditoría de alineación), `docs/RUTINA_ELEVENLABS.md` (voz nueva: Karma permitió
ElevenLabs el 2026-12-11 para reestructurar el guion), `docs/REGLAS_SUNO.md` (música) y `docs/HERRAMIENTAS.md`.

## 2. Por fase

| Fase | Skills obligatorios |
|---|---|
| Ángulo y guion | `taller-de-mairena`, `experto-youtube`, `direccion-historia`, `escribidor-escribano`, `multimedia-learning`; gancho: `entrada-pisa` |
| Dirección visual y storyboard | `estructura-visual-motion`, `diseno-y-animacion`, `alineacion-visual`, `teoria-del-color`, `skill-tipografico` |
| Dibujo (cada pieza SVG) | `arte-generativo-svg`, `arte-vectorial` (y `teoria-del-color` para valores) |
| Animación y código | `canal-historia`, `diseno-y-animacion`, `design-interface-animation`, `remotion-best-practices` |
| Gráficos, cifras, mapa | `dataviz`, `remotion-maps`, `arte-vectorial` |
| Voz, música y efectos | `audiovision`, `audiovision-2`, `direccion-historia` (cómo se dice) |
| Subtítulos | `remotion-captions`, `skill-tipografico`, `alineacion-visual` |
| Auditoría antes de entregar | `estructura-visual-motion`, `arte-generativo-svg`, `alineacion-visual`, `teoria-del-color`, `multimedia-learning`, `audiovision`, `experto-youtube`; árbitro con `producir-episodio` |
| Título, portada y publicación | `experto-youtube`, `skill-tipografico` |

## 3. Los que no aplican a los shorts

`refactoring-ui` y `design-of-everyday-things` (interfaces y productos; solo si se hace una página de revisión);
`claude-api`, `workflow-authoring`, `run`, `plugin-authoring`, `session-start-hook`, `update-config`, `keybindings-help`,
`fewer-permission-prompts`, `loop`, `code-review`, `simplify`, `security-review`, `init` (herramientas del entorno);
`remotion-saas`, `remotion-interactivity`, `remotion-create`, `remotion-upgrade`, `remotion-license`, `remotion-multimedia`
(salvo que se necesiten puntualmente); los de documentos (`docx`, `pdf`, `pptx`, `xlsx`, `docs`, `google-workspace`) y los de
navegador o computadora.
