# Flujo de los shorts · ronda 2 · silla de Dirección

2026-12-11. Skills: `direccion-historia` y `canal-historia`. Leí las nueve propuestas de la ronda 1.

## Respuestas a las propuestas

| Propuesta | Silla | Respuesta |
|---|---|---|
| Voz de trabajo: la del banco o una TTS barata, nunca la definitiva antes de la puerta 2 | Mairena, Dibujo | **AJUSTO.** El riesgo real es congelar el texto, no gastar en la voz. Una toma de trabajo con la misma voz no congela nada y se rehace en minutos. Las tomas del banco ya fallaron: obligaron a montar «extractos» |
| ElevenLabs con la voz final desde el animatic, guardada en `voz-provisional/` | Estructura, Animación, Enseñar, Sonido, Plataforma, Escribano | **ACEPTO.** La voz fija los tiempos (skill §3) y una TTS distinta los falsea. El banco solo vale si la frase existe tal cual. Acepto también la prueba de Animación: si la toma final mueve un beat más de ±8 cuadros, se revisa ese beat |
| Congelar el guion en la vuelta 3 | Estructura | **AJUSTO.** El guion se congela en la puerta V2, cuando Karma oye el animatic (Escribano, Mairena). Si un cuadro de estilo de V3 rompe un giro, se reabre solo esa fila |
| Vuelta 0 una vez por serie: una pieza de tinta junto a su lámina de R2 | Dibujo | **ACEPTO.** Es la pregunta «¿parece del mismo libro?», y era la que faltaba en el S6 |
| `biblia.json` contra `biblia.md` contra el archivo de tiempos | Animación, Mairena, Sonido | **RESUELVO:** dos archivos, abajo |
| Prueba con 3 personas sin contexto en V2 y V4 | Plataforma, Enseñar | **ACEPTO.** Se hacen tres preguntas: qué pasó, el caso nuevo y en qué segundo te perdiste. Nunca «¿te gustó?». Las personas las pone Karma: un agente no cuenta como persona sin contexto |
| Karma escucha ya en la vuelta 1 | Sonido | **AJUSTO.** La vuelta 1 es el primer animatic, así que es la misma puerta que V2 y no hace falta otra |
| Lectura de datos después de publicar | Plataforma | **ACEPTO.** Es la vuelta 5, y lo que se aprende entra en la V0 del short siguiente |
| A qué vuelta se retrocede | Estructura, Dibujo | **ACEPTO.** Si falla la intención, se vuelve a V0. Si falla la pertinencia, a V1. Escala o ritmo, a V2. Acabado, a V3 |
| Oraciones breves de remate en la voz | Escribano | **ACEPTO.** El skill §2.6 pide frases de largo distinto |

## Choques que resuelvo

1. **Qué voz.** `historia/CLAUDE.md` §1.1·1 dice «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4` desde el 2026-11-19).
   `RUTINA_ELEVENLABS.md` dice «Narrador Historia Puno», una decisión del 2026-11-10. Como CLAUDE.md es más reciente y está más
   arriba en el orden de autoridad (`canal-historia` §1), vale **Joder Jolines**. Lo confirma Karma en V0, y después se corrige
   la rutina.
2. **Render del animatic a 540 × 960.** Choca con `historia/CLAUDE.md` §14 («render solo con pedido»). No lo decido yo: Karma lo
   autoriza una vez, como regla de la serie, en V0. Sin esa autorización, el animatic se revisa en el Studio y con la hoja.
3. **Quién decide.** Dirección cierra cada vuelta. Rigor puede vetar. Karma decide en V0, V2, V3 y V4. El árbitro de
   `producir-episodio` interviene solo cuando una silla apela una decisión mía citando su regla.
4. **Las vueltas.**
   - Serie: la vuelta 0 de Dibujo y la autorización del render.
   - V0: intención, que pasa por Karma.
   - V1: tarjeta de cinco líneas, miniaturas y guion a dos columnas.
   - V2: animatic con voz de trabajo. Puede repetirse hasta 3 veces y pasa por Karma, que congela el guion.
   - V3: cuadros de estilo, que pasan por Karma.
   - V4: muestra con voz final y mezcla, que pasa por Karma.
   - V5: lo que se aprende al publicar.

## Lo mínimo para que el ejército se mueva

- **`shN/biblia.md`, una página.** Contiene:
  - mi intención y el golpe;
  - la tarjeta de Mairena;
  - el objetivo y la pregunta de transferencia de Enseñar;
  - la ficha de Plataforma;
  - el registro de decisiones, cada una con su regla.

  Solo yo la cierro.
- **`shN/tablero.json`.** Tiene una fila por beat. Cada silla escribe solo en su columna. De ese archivo salen el animatic y la
  hoja. Si una silla cambia su columna, avisa a las demás sillas de esa fila, según la tabla del protocolo.
- **Cada vuelta, en este orden:**
  1. Escribo en la biblia el encargo de la vuelta: qué duda resuelve y qué se puede tocar.
  2. Las sillas trabajan en paralelo.
  3. Cada silla deja sus notas en `shN/notas_vN.md`, con el segundo exacto, a quién afecta y el nivel Murch.
  4. Veo la pieza solo y anoto dónde se cae.
  5. Decido en la biblia.
