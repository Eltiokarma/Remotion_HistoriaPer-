# Flujo de los shorts · ronda 2 · silla INVENCIÓN DEL GUION (mairena)

2026-12-11. Skill: `taller-de-mairena`. Leí las nueve propuestas.

## 1. Respuestas

- **Plataforma: tres ganchos de Texto en la vuelta 0.** ACEPTO. Son los «tres arranques» del taller (§5): por la escena, por
  el dato y por la paradoja.
- **Dibujo: la frase de cada plano en borrador en la vuelta 1.** ACEPTO. Es mi «escribo mirando las miniaturas».
- **Sonido: texto con `[PAUSA n]`.** ACEPTO. La pausa es la espera del taller: decide qué queda pendiente y dónde se paga.
- **Voz de trabajo.** AJUSTO lo que dije en la ronda 1. El banco congeló las palabras del S6, y
  otra TTS falsea el compás de la prueba del corte. ElevenLabs con la voz del canal, como **toma de trabajo** desde la primera vuelta con animatic. Se regenera
  entera cada vez que cambia el texto. **Cuál voz:** manda `historia/CLAUDE.md` §1.1·1 («Joder Jolines», innegociable) mientras
  Karma no diga otra cosa. RUTINA_ELEVENLABS se corrige para que coincida.
- **Cuándo se congela el guion** (Dirección en V2, Escribano en V2, Estructura en V3). AJUSTO. **La tarjeta se congela en V0**,
  sobre todo el cierre, porque «la última palabra se elige antes de escribir la primera». **Las frases se congelan cuando
  Karma aprueba el animatic.**
- **Biblia: md o json, y quién la escribe.** Resuelvo así:
  - `shN/biblia.md`, una página: intención, tarjeta de cinco líneas y la ficha de Plataforma. Yo redacto la tarjeta y Dirección
    la firma. Solo Dirección la cambia.
  - `shN/tiempos.json`, una fila por beat: voz, pantalla, `[PAUSA]`, fuente con página, intensidad y sonido. Es la hoja maestra
    del Escribano y la `biblia.json` de Animación; el animatic la lee.
- **Prueba con 3 personas.** ACEPTO, y le sumo la pregunta del taller. Se detiene el animatic antes de la última frase y se
  pregunta «¿cómo crees que termina?». Si nadie se acerca, el cierre no estaba ganado.
- **Animatic a 540 × 960.** ACEPTO como ensayo, no como muestra.
- **Karma.** ACEPTO V0 (una página con tarjetas y tres miniaturas) y V2 (el animatic en el celular). En V0 se le pregunta: «¿es un ángulo o un tema?».

## 2. Lo mínimo que necesita mi oficio

| Recibo | De | Cuándo | Archivo |
|---|---|---|---|
| Hechos verificados con página | Rigor | antes de V0 | `shN/biblia.md` §Fuentes |
| Lo que existe para ver o se puede dibujar | Inventario y Dibujo | V0 | hoja de contactos enlazada en la biblia |
| La promesa del cuadro 0 | Plataforma | V0 | biblia §Plataforma |
| Miniaturas por beat | Dibujo | V1 | `shN/miniaturas/` |
| Toma de trabajo con tiempos de palabra | Sonido | V1/V2, en cada cambio | `voz-provisional/` y `tiempos.json` |

Entrego la tarjeta (V0), la columna de voz de `tiempos.json` (V1) y las cuatro pruebas del taller sobre el animatic (V2), y
después paso al Escribano. Sin la tarjeta firmada no escribo una frase.
