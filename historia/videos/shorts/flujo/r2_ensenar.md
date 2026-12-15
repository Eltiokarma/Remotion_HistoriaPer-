# Flujo de los shorts · ronda 2 · silla ENSEÑAR

2026-12-11. Skill: `multimedia-learning`.

## 1. Respuestas

| Propuesta | Veredicto | Motivo |
|---|---|---|
| Escalera V0–V4 de Dirección; el animatic es la puerta grande | **ACEPTO** | Contigüidad y señalización solo se juzgan con imagen y tiempo reales |
| Escribano: la «oración de intención» dice qué podrá decir el espectador | **AJUSTO** | Es mi objetivo observable: una línea, más la pregunta de transferencia |
| Estructura: columna «se entiende» en el tablero | **ACEPTO, es mía** | Le sumo «señal» |
| Animación: «anima el cambio que hay que inferir; congela lo que hay que comparar» | **ACEPTO** | Es mi §5 |
| Dibujo: que la imagen diga lo que la voz no dice | **AJUSTO** | El término clave y la cifra del golpe quedan escritos junto a su referente |
| Mairena y Dibujo: TTS barata o banco para el animatic | **RECHAZO en V2** | La comprensión depende de prosodia y tiempo (voz transitoria). En V1, sí |
| Dirección, Plataforma, Animación y Sonido: ElevenLabs con la voz del canal desde el animatic, como toma de trabajo | **ACEPTO** | Se regenera al cambiar el texto: no congela nada |
| Animatic en 540×960 | **ACEPTO** | La prueba necesita una pieza que corra |
| Plataforma: 3 personas sin contexto, nunca «¿te gustó?» | **ACEPTO, y la fusiono con la mía** | Una sola sesión, no dos |
| Sonido: Karma oye en V1 | **AJUSTO** | Karma oye una vez, en V2, con la prueba |

## 2. Choques que resuelvo

- **Formato.** `biblia.md` (cabecera que cierra Dirección: intención, objetivo, pregunta) y `tablero.json` como fuente
  única: una fila por beat, una columna por silla. De ahí salen la hoja del Escribano, el animatic y el spotting.
- **Prueba única en V2, repetida en V4 con otras personas.** Tres ajenos al tema la ven una vez en el celular:
  1. «¿Qué pasó?»
  2. «¿En qué segundo te perdiste?»
  3. El caso nuevo de transferencia.
  4. «¿Qué más recuerdas?», para detectar detalles seductores.

  **Un agente de IA no cuenta como novato**: las personas las consigue Karma; si hay menos, se anota.
- **Quién decide.** Dirección. Rigor bloquea; yo, solo si menos de 2 de 3 resuelven el caso nuevo. Entonces diagnostico
  (tabla §3) y devuelvo a V0 (falta la relación), V1 (imagen o etiqueta) o V2 (ritmo).
- **Qué voz** («Joder Jolines» o la de RUTINA_ELEVENLABS): decide Karma; mi condición es la inteligibilidad.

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
