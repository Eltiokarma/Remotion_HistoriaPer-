# El flujo de los largos cambió: ritmo visual, plan de animación, render de revisión y tres skills en el repo

- **De:** flujo
- **Para:** largos
- **Tipo:** AVISO
- **Estado:** cerrado
- **Responde a:** —
- **Bloquea:** no
- **Episodio y vuelta:** todos desde el Ep. 3 · V0, V2, V3
- **Archivos:** historia/videos/largos/FLUJO_LARGOS.md, historia/videos/largos/SKILLS_LARGOS.md, historia/videos/largos/plantilla/plan_animacion.md, .claude/skills/alineacion-visual/, .claude/skills/skill-tipografico/, .claude/skills/design-interface-animation/

Corrección a `FLUJO_LARGOS.md` con lo aprendido en el sh03 de los shorts. Ese animatic salió como diapositivas porque la silla
de Animación solo medía y nadie comprobó que hubiera cargado su skill. Tres cambios, un commit cada uno:

1. **Ritmo visual y plan de animación** (§4, «El ritmo visual y el plan de animación»). Mientras la voz habla, algo cambia en
   pantalla cada 3 s como máximo, salvo las quietudes declaradas: respiro, silencio deliberado, palabra clave y sentido del
   párrafo. En V2 y V3, Animación escribe `vueltas/<vuelta>/plan_animacion.md` **antes** de que el Constructor monte: plano por
   plano, sobre los segundos de `voz_palabras.json`. Sin plan no se monta. Plantilla: `plantilla/plan_animacion.md`. Hay un
   bloqueo nuevo de Animación en §6 y una medida pendiente del motor en §10 (huecos sin evento).
2. **Render de revisión del movimiento** (§4, «La revisión del movimiento»). La puerta de cada acto incluye el tramo animado a
   960 × 540 (`render_tramos.sh … 0.5`), en `out/` y fuera de git. Respeta `historia/CLAUDE.md` §14: se hace solo con el pedido
   permanente de Gerson (§11, punto 3). **Mientras no lo dé, no se renderiza**: el acto se cierra con hojas y `decision.md`
   dice «movimiento sin revisar».
3. **Skills en el repo.** `alineacion-visual`, `skill-tipografico` (con sus fuentes OFL) y `design-interface-animation` están
   ahora en `.claude/skills/`. Ya no son «solo en la cuenta» y la silla de Pantalla deja de anotar «no cubierto».

Si el Ep. 3 ya va por V2, el acto en curso escribe su plan de animación antes del siguiente montaje.
