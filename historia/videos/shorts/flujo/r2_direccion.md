# Flujo de los shorts · ronda 2 · Dirección

2026-12-11. Skills: `direccion-historia`, `canal-historia`. Leí las nueve propuestas de la ronda 1.

## Respuestas

| Propuesta (silla) | Respuesta |
|---|---|
| Voz del banco o TTS barata; nada definitivo antes de la puerta 2 (Mairena, Dibujo) | **AJUSTO.** El riesgo es congelar el texto, no el costo. Una toma de trabajo con la voz final no congela nada y se rehace en minutos. El banco produjo «extractos» |
| ElevenLabs con la voz final desde el animatic, en `voz-provisional/` (las otras siete) | **ACEPTO.** La voz fija los tiempos (§3 del skill). El banco, solo si la frase existe tal cual. Si la toma final corre un beat más de ±8 cuadros, se revisa (Animación) |
| Congelar el guion en V3 (Estructura) | **AJUSTO.** Se congela en la puerta V2. Si un cuadro de V3 rompe un giro, se reabre solo esa fila |
| V0 de serie: pieza de tinta junto a su lámina (Dibujo) | **ACEPTO** |
| 3 personas sin contexto en V2 y V4 (Plataforma, Enseñar) | **ACEPTO.** Preguntas: qué pasó, el caso nuevo y en qué segundo te perdiste. Nunca «¿te gustó?». Las personas las pone Karma: un agente no cuenta |
| Karma oye ya en la vuelta 1 (Sonido) | **AJUSTO.** Es el primer animatic: la misma puerta V2 |
| Lectura después de publicar (Plataforma) | **ACEPTO.** Es V5 y alimenta la V0 siguiente |
| Retroceso (Estructura, Dibujo) | **ACEPTO.** Intención → V0. Pertinencia → V1. Escala o ritmo → V2. Acabado → V3 |
| Remates breves en la voz (Escribano) | **ACEPTO.** El §2.6 pide frases de largo distinto |

## Choques resueltos

1. **La voz.** `historia/CLAUDE.md` §1.1·1 manda «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, con cambios hasta el
   2026-11-19). `RUTINA_ELEVENLABS.md` dice «Narrador Historia Puno» (2026-11-10). Gana CLAUDE.md: es más reciente y está más
   arriba en la autoridad (`canal-historia` §1). Karma lo confirma en V0 y después se corrige la rutina.
2. **Render del animatic a 540 × 960.** Choca con CLAUDE §14. Karma lo autoriza una vez para toda la serie. Si no lo autoriza, el
   animatic se ve en el Studio y en la hoja.
3. **Quién decide.**
   - Dirección cierra cada vuelta.
   - Rigor puede vetar.
   - Karma decide en V0, V2, V3 y V4.
   - Al árbitro se va solo si una silla apela citando su regla.
4. **Biblia: `md` o `json`.** Se usan los dos (abajo).
5. **Vueltas.**
   - Serie: la pieza de tinta y la autorización del render.
   - V0: intención (Karma).
   - V1: tarjeta, miniaturas y guion a dos columnas.
   - V2: animatic con voz de trabajo, hasta 3 veces (Karma congela el guion).
   - V3: cuadros de estilo (Karma).
   - V4: voz final, mezcla y muestra (Karma).
   - V5: datos de publicación.

## Lo mínimo para coordinar

- **`shN/biblia.md`, una página.** Mi intención y el golpe, la tarjeta de Mairena, el objetivo de Enseñar, la ficha de Plataforma
  y las decisiones con su regla. Solo yo la cierro.
- **`shN/tablero.json`.** Una fila por beat. Cada silla escribe su columna y avisa a quienes comparten la fila. De ahí salen el
  animatic y la hoja.
- **Cada vuelta:**
  1. Escribo el encargo en la biblia.
  2. Las sillas trabajan en paralelo.
  3. Cada silla deja sus notas en `notas_vN.md`, con el segundo, a quién afecta y el nivel Murch.
  4. Veo la pieza solo.
  5. Decido.
