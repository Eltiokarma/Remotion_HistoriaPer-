# Flujo de los shorts · ronda 2 · silla ENSEÑAR

2026-12-11. Skill: `multimedia-learning`. Leí las nueve propuestas de la ronda 1.

## 1. Respuestas

| Propuesta | Veredicto | Motivo |
|---|---|---|
| Escalera V0–V4 de Dirección; el animatic es la puerta grande | **ACEPTO** | Contigüidad y señalización solo se juzgan con imagen y tiempo reales |
| Escribano: la «oración de intención» dice qué podrá decir el espectador | **AJUSTO** | Es mi objetivo observable. Que sea una sola línea en la biblia, más la pregunta de transferencia (un caso nuevo) |
| Estructura: columna «se entiende» en el tablero | **ACEPTO, y me hago cargo** | Le sumo «señal»: qué marca lo relevante en ese beat |
| Animación: «anima el cambio que hay que inferir; congela lo que hay que comparar» | **ACEPTO** | Es mi §5: por defecto imagen fija, y animación cuando se aprende el cambio mismo |
| Dibujo: que la imagen diga lo que la voz no dice | **AJUSTO** | Sí a que se complementen, pero el término clave y la cifra del golpe quedan escritos junto a su referente |
| Mairena y Dibujo: TTS barata o banco para el animatic | **RECHAZO para V2** | La prueba de comprensión depende de la prosodia y del tiempo, porque la voz es transitoria. Una TTS barata sirve en V1, para miniaturas |
| Dirección, Plataforma, Animación y Sonido: ElevenLabs con la voz del canal desde el animatic, como toma de trabajo | **ACEPTO** | Así se cumple lo que pide Mairena: la toma se regenera cuando cambia el texto y no congela nada |
| Animatic en 540×960 | **ACEPTO** | Una prueba con personas necesita una pieza que corra. Que se llame «animatic», no «render» |
| Plataforma: 3 personas sin contexto, nunca «¿te gustó?» | **ACEPTO, y la fusiono con la mía** | Una sola sesión, no dos |
| Sonido: Karma oye en V1 | **AJUSTO** | Que oiga una sola vez, en V2, con las respuestas de la prueba. En V1 basta la escucha a ciegas de Sonido |

## 2. Choques que resuelvo

- **Formato de la biblia.** Propongo `biblia.md`, con la cabecera que escribe y cierra Dirección: intención, objetivo y
  pregunta. Debajo, `tablero.json` como fuente única, con una fila por beat y una columna por silla. De ese archivo salen la
  hoja de Escribano, el animatic y la hoja de spotting. Así coinciden Estructura, Animación, Sonido y Dibujo.
- **Prueba única en V2 (y se repite en V4 con otras personas).** Son tres personas ajenas al tema que ven la pieza una vez
  en el celular. Se les pregunta, en este orden:
  1. «¿Qué pasó?»
  2. «¿En qué segundo te perdiste?»
  3. El caso nuevo de transferencia.
  4. «¿Qué más recuerdas?», para detectar detalles seductores.

  Plataforma anota antes su predicción. **Un agente de IA no cuenta como novato**: las personas las consigue Karma. Si no
  hay tres, se hace con las que haya, y eso queda escrito.
- **Quién decide.** Siempre Dirección. Una nota de rigor bloquea. La mía bloquea solo si menos de 2 de 3 personas resuelven
  el caso nuevo. En ese caso diagnostico con mi tabla §3 y devuelvo la pieza a la vuelta más baja que lo arregla:
  - V0 si falta la relación;
  - V1 si falla la imagen o la etiqueta;
  - V2 si falla el ritmo.
- **Voz del canal** («Joder Jolines» o la de RUTINA_ELEVENLABS): no es mi oficio, lo decide Karma. Mi única condición es la
  inteligibilidad.

## 3. Lo mínimo que necesito

| Cuándo | Quién me pasa | Qué | Archivo |
|---|---|---|---|
| V0 | Dirección y rigor | Intención y hechos con página | `shN/biblia.md` |
| V0 | **Yo entrego** | Objetivo, pregunta de transferencia y hasta 3 prerrequisitos | `shN/biblia.md` |
| V1 | Texto y Dibujo | Columnas «se dice» y «se ve» | `shN/tablero.json` |
| V1 | **Yo entrego** | Columnas «se entiende» y «señal», y dónde va la pausa de predicción | `shN/tablero.json` |
| V2 | Constructor y Sonido | Animatic y tiempos de palabra | `shN/animatic_vN.mp4`, `palabras.json` |
| V2 y V4 | **Yo entrego** | Resultado de la prueba y diagnóstico con la silla dueña de cada arreglo | `shN/bitacora.md` |

Hipótesis nuestras, por medir: el umbral de «2 de 3» y que dos vueltas de V1–V2 basten.
