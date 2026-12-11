# Flujo de los shorts · ronda 1 · silla de diseño y animación

2026-12-11. Skills cargados con la herramienta Skill: `diseno-y-animacion` y `design-interface-animation`.
Leídos: `FLUJO_SHORTS.md`, `SKILLS_SHORTS.md`, `ep1/PROTOCOLO_MESA.md`, `ep1/muestra/informe_S06_v3.md`,
`ep1/mesa/muestra2_arbitraje.md` y `ep1/auditoria/S06v3_estructura_motion.md`.

## 1. Cómo trabaja de verdad un motion designer

- **Pose a pose.** Primero fija los estados clave y después los trayectos (Head, principio «pose a pose»). En un short, los
  estados clave son los style frames y los trayectos son la animación.
- **El tiempo sale de la voz.** No se anima sin una pista de voz con tiempos de palabra. Sin ella, cada duración es una
  suposición que después se corrige.
- **Funda el sistema con la interacción más difícil, no con la más vistosa** (`design-interface-animation` §7). En un short
  esa interacción es **el golpe**: si el golpe funciona, el resto se ordena alrededor.
- **Un prototipo responde una pregunta** (§9): papel o cuadros fijos para la estructura, un clip para el ritmo. El acabado no
  dice qué preguntas permite responder.
- **Cada movimiento tiene una ficha** que termina en «si se quita, se pierde: …». Si esa línea queda vacía, el movimiento se
  quita (`diseno-y-animacion` D·8).

## 2. Por qué el flujo lineal falla en mi parte

1. **La animación entra en la fase 6, cuando ya está todo fijado.** La voz y los cuadros fijos se aprobaron por separado, y el
   movimiento tuvo que caber en lo que quedaba. En el S6 v3 la cámara `pesado` medía 2095–2480 px/s y hubo que pasarla a
   `solemne` en plena construcción (informe §2·1). Ese choque debió verse en un animatic gris, no en el código final.
2. **Nadie midió la curva de intensidad antes del render.** La auditoría encontró los picos de actividad en las transiciones y
   en FRAUDE, y el golpe en 0,4 / 2,0. El corte al bucle fue el pico del short. Es una jerarquía accidental: el movimiento
   compitió con el clímax porque nadie lo comparó con él.
3. **El movimiento se decide escena por escena.** Un flujo por fases no tiene dónde escribir constantes, progresión y
   excepción para la pieza entera (`estructura-visual-motion`, retomado en `diseno-y-animacion` §B).
4. **La auditoría de movimiento llega en la fase 7**, cuando corregir cuesta un render.

## 3. Qué recibo, qué entrego

| Recibo | De quién | Cuándo | Formato |
|---|---|---|---|
| Intención del short, el golpe y su excepción | Dirección | ciclo 0 | 5 líneas en la biblia |
| Curva de intensidad **con cifras** (escala del protagonista, % de tinta, plano) | Dirección + Estructura | ciclo 1 | columnas en `escenas.json` |
| Voz de trabajo con tiempos de palabra | Sonido | ciclo 2 | mp3 + `palabras.json` (whisper) |
| Rejilla 9:16 y zonas seguras | Alineación | ciclo 1 | constantes en código |
| Piezas con sus poses clave | Dibujo | ciclo 3 | SVG con estado inicial y final |

**Entrego:**
- **Tabla de movimiento** del short: por beat, oficio (identidad, orientación, respuesta, atención, explicación o carácter),
  token, recorrido en px, px/s medidos y palabra que lo ancla.
- **Sistema de movimiento** de la serie: qué se queda quieto, qué progresa y la única excepción.
- **El animatic** en Remotion, con tira de cuadros y curva de actividad medida.

## 4. El artefacto compartido: el animatic versionado

Propongo un solo objeto: **la composición del animatic del short, con un número de versión** (v0, v1…), alimentada por una
**biblia** (`biblia.json`). Cada beat de la biblia lleva frase, palabra ancla, imagen, oficio del movimiento, intensidad con
cifras, plano y sonido.

- Todas las sillas revisan **la misma versión**.
- Cada entrega cita el número de versión que revisó.
- Junto al animatic va una **hoja**: tira en grises a 128 px y curva de actividad medida contra la curva pedida. Así cualquiera
  ve si el golpe es el cuadro más fuerte.

Un tablero de tareas no sirve para esto: los agentes no se ven entre sí, así que lo que se comparte tiene que ser la pieza misma.

## 5. Ciclos, puertas y dónde entro

| Ciclo | Fidelidad | Qué hago yo | Puerta (decide Dirección) |
|---|---|---|---|
| 0 | Palabras | Digo qué beat se **anima** y cuál se **congela** («anima el cambio que hay que inferir; congela lo que hay que comparar») | ¿Hay un golpe nombrado y una excepción? |
| 1 | Miniaturas por beat, en grises | La tabla de movimiento en borrador; marco oficio y token en cada transición | ¿Cada beat tiene sustantivo y verbo visibles? |
| 2 | **Animatic gris con voz de trabajo** | Monto los tiempos, mido px/s y la curva de actividad, y propongo cortes o pausas | **¿El golpe es el pico de la curva medida?** Si no lo es, se vuelve al guion, no a la animación |
| 3 | Style frames + prueba de movimiento del golpe (tira de 4–6 instantes, cuadro 0 incluido) | Fichas de los movimientos nuevos; reviso estado inicial y final con Dibujo | ¿Los cuadros sostienen la curva? |
| 4 | Muestra | Construyo con `canal-historia` y audito la tira | Pase de equilibrio |

**Regla de vuelta:** cualquier silla puede devolver la pieza a un ciclo anterior, con su motivo escrito. El ciclo 2 se repite las
veces que haga falta, porque equivocarse ahí cuesta minutos y no un render.

**Voz de trabajo.** Mi recomendación es **ElevenLabs con la voz definitiva desde el ciclo 2, marcada como toma de trabajo**. El
tiempo del movimiento depende de la prosodia real, y una TTS barata o la voz del banco cambian las pausas. Regenerar tras cada
corte del guion es barato. Es una hipótesis: se comprueba midiendo cuánto se corren los beats entre la toma de trabajo y la
final. Si es menos de ±8 cuadros, la regla se queda.

## 6. Cuándo ve algo Karma

1. **Fin del ciclo 0:** una página con la intención, el golpe y la excepción. Se le pide un sí o un no al ángulo.
2. **Fin del ciclo 2:** **el animatic gris con voz** y su curva de intensidad. Es la primera vez que la secuencia se ve entera,
   y el punto donde el S6 se habría corregido barato. Pido que Karma apruebe una excepción a la regla 4 de
   `FLUJO_SHORTS.md`: un render del animatic a 540 × 960, sin acabado, no cuenta como render.
3. **Fin del ciclo 3:** 2–3 style frames y la tira del golpe.
4. **Fin del ciclo 4:** la muestra.

Karma aprueba en cuatro puertas, como hoy, pero cada una sobre una pieza con tiempo y secuencia, no sobre texto suelto.
