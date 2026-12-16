# Protocolo de la mesa: cómo se hablan los skills (shorts del Ep. 1)

Pedido de Karma (2026-12-11): «lo más importante es que se comuniquen muy bien los skills, porque si el skill de alineación
mueve algo, tal vez hay que verlo con el skill de dirección. Tal vez eso impacta en el audio o en el skill de generación de
imagen». Si cada skill revisa solo, el video sale «jalado para un lado y nada equilibrado».

**Flujo de trabajo:** [`../FLUJO_SHORTS.md`](../FLUJO_SHORTS.md) (fases y aprobaciones de Karma). **Lista obligatoria de skills:** [`../SKILLS_SHORTS.md`](../SKILLS_SHORTS.md). Cada silla y el constructor invocan su skill con la
herramienta Skill antes de trabajar y lo nombran en su informe; el orquestador lo comprueba en el registro del agente.

## Quiénes se sientan

| Silla | Skill | Cuida |
|---|---|---|
| Dirección | `direccion-historia` (+ `estructura-visual-motion`) | la historia, la emoción, el ritmo, el párrafo audiovisual |
| Diseño y animación | `diseno-y-animacion` | el movimiento, sus pesos, las transiciones, la jerarquía |
| Dibujo | `arte-generativo-svg` (+ `arte-vectorial`) | todo lo que se dibuja con código |
| Alineación | `alineacion-visual` | rejilla 9:16, zonas seguras, grupos, márgenes |
| Color | `teoria-del-color` | paleta, contraste, el rojo de culpa y corrector |
| Sonido | `audiovision` + `audiovision-2` | voz, música, silencio, sfx, sincronía |
| Texto | `taller-de-mairena` (+ `escribidor-escribano`) | el ángulo, el giro, el cierre, la frase |
| Plataforma | `experto-youtube` | gancho, retención, duración, título |
| Enseñar | `multimedia-learning` | que se entienda y se recuerde |

## Las dos rondas

1. **Ronda 1, cada uno en su silla.** Cada skill revisa el mismo material y escribe sus cambios. **Cada cambio declara a
   quién afecta**, con la tabla de abajo: «muevo la cifra al tercio superior → afecta a Dirección (dónde mira el ojo en el
   golpe), a Sonido (el sfx del golpe debe caer donde cae el ojo) y a Dibujo (la flecha ahora nace más arriba)».
2. **Ronda 2, cruzada.** Cada skill lee los cambios de los demás que **lo tocan** y responde: acepto / acepto con ajuste
   (cuál) / rechazo (por qué, con su regla). Nadie revisa solo su propio informe.
3. **Árbitro.** Junta las dos rondas. Un cambio se adopta solo si los afectados lo aceptaron o si el árbitro resuelve el
   choque con la regla que manda (historia/CLAUDE.md: rigor > emoción > historia > ritmo > ojo > 2D > 3D). Cierra con un
   **pase de equilibrio**: el plano entero, sin mirar las sillas, ¿está cargado hacia un lado (todo texto, todo imagen, todo
   movimiento, todo música)? Si sí, se corrige antes de aprobar.

## Tabla de impactos (quién avisa a quién)

| Si cambia… | avisa a… |
|---|---|
| la posición o el tamaño de una pieza (Alineación) | Dirección, Diseño y animación, Dibujo, Enseñar |
| el momento en que entra algo (Diseño y animación) | Sonido (sincronía, sfx), Enseñar (contigüidad ±0,5 s), Dirección |
| un dibujo o su estilo (Dibujo) | Color, Alineación, Diseño y animación |
| un color (Color) | Dirección (sentido del rojo), Dibujo, Enseñar (contraste) |
| la mezcla, un silencio, la música (Sonido) | Dirección (emoción), Diseño y animación (el golpe visual), Plataforma (primeros segundos) |
| una frase, su orden o un corte (Texto) | Sonido (la voz grabada, sus pausas), Dirección, Enseñar, Plataforma |
| el gancho, la duración, el cierre (Plataforma) | Texto, Dirección, Sonido |
| un dato en pantalla (Enseñar) | Texto (rigor), Alineación (cabe), Diseño y animación |

## Dónde queda escrito

- `videos/shorts/ep1/mesa/<fase>_r1_<silla>.md` y `<fase>_r2_<silla>.md`, y `videos/shorts/ep1/mesa/<fase>_arbitraje.md`.
- Las fases: `direccion` (la propuesta visual, antes de cualquier guion), `guion` (cada short), `muestra` (el short de
  muestra, antes de renderizar los demás).
