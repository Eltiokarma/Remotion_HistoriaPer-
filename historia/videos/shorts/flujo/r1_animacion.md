# Flujo de los shorts · ronda 1 · silla de diseño y animación

2026-12-11. Skills cargados con la herramienta Skill: `diseno-y-animacion` y `design-interface-animation`.

## 1. Cómo trabaja un motion designer

- **Pose a pose.** Primero los estados clave y después los trayectos (Head): style frames, luego animación.
- **El tiempo sale de la voz.** Sin una pista con tiempos de palabra, cada duración es una suposición que después se corrige.
- **El sistema se funda con la interacción más difícil, no con la más vistosa** (`design-interface-animation` §7). En un
  short, esa es **el golpe**: si el golpe funciona, el resto se ordena alrededor.
- **Cada movimiento tiene ficha**, y la ficha termina en «si se quita, se pierde: …». Si esa línea queda vacía, el movimiento
  se quita (`diseno-y-animacion` D·8).

## 2. Por qué el flujo lineal falla en mi parte

1. **La animación entra en la fase 6, con todo ya fijado.** En el S6 v3 la cámara `pesado` medía 2095–2480 px/s y pasó a
   `solemne` en plena construcción (informe §2·1). Un animatic gris lo habría mostrado antes.
2. **Nadie midió la intensidad antes del render.** Los picos cayeron en las transiciones y en FRAUDE; el golpe quedó en
   0,4 / 2,0 y el corte al bucle fue el pico del short. El movimiento compitió con el clímax porque nadie lo comparó con él.
3. **La auditoría de movimiento llega en la fase 7**, cuando corregir cuesta un render.

## 3. Qué recibo y qué entrego

| Recibo | De quién | Cuándo | Formato |
|---|---|---|---|
| Intención, golpe y excepción del short | Dirección | ciclo 0 | 5 líneas en la biblia |
| Curva de intensidad **con cifras** (escala del protagonista, % de tinta, plano) | Dirección y Estructura | ciclo 1 | columnas en `escenas.json` |
| Voz de trabajo con tiempos de palabra | Sonido | ciclo 2 | mp3 + `palabras.json` (whisper) |
| Rejilla 9:16 y zonas seguras | Alineación | ciclo 1 | constantes en código |
| Piezas con sus poses clave | Dibujo | ciclo 3 | SVG con estado inicial y final |

**Entrego:**
- **Tabla de movimiento**: por beat, oficio (identidad, orientación, respuesta, atención, explicación o carácter), peso,
  recorrido en px, px/s medidos y palabra que lo ancla.
- **Sistema de movimiento** de la serie: qué se queda quieto, qué progresa y la única excepción.
- **El animatic** en Remotion, con su tira de cuadros y la curva de actividad medida.

## 4. El artefacto compartido: el animatic versionado

Un solo objeto: **la composición del animatic, con número de versión** (v0, v1…), alimentada por una **biblia**
(`biblia.json`) donde cada beat lleva frase, palabra ancla, imagen, oficio del movimiento, intensidad con cifras, plano y
sonido. Todas las sillas revisan **la misma versión** y la citan en su entrega. Junto al animatic va una hoja: tira en grises a
128 px y curva de actividad medida contra la pedida, para que cualquiera vea si el golpe es el cuadro más fuerte.

## 5. Ciclos, puertas y dónde entro

| Ciclo | Fidelidad | Qué hago yo | Puerta (decide Dirección) |
|---|---|---|---|
| 0 | Palabras | Digo qué beat se **anima** y cuál se **congela**: «anima el cambio que hay que inferir; congela lo que hay que comparar» | ¿Hay un golpe nombrado y una excepción? |
| 1 | Miniaturas por beat, en grises | Tabla de movimiento en borrador, con oficio y peso en cada transición | ¿Cada beat tiene sustantivo y verbo visibles? |
| 2 | **Animatic gris con voz de trabajo** | Monto los tiempos, mido px/s y la curva de actividad, propongo cortes y pausas | **¿El golpe es el pico de la curva medida?** Si no, se vuelve al guion, no a la animación |
| 3 | Style frames + prueba del golpe (tira de 4–6 instantes, cuadro 0 incluido) | Fichas de los movimientos nuevos; reviso con Dibujo los estados inicial y final | ¿Los cuadros sostienen la curva? |
| 4 | Muestra | Construyo con `canal-historia` y audito la tira | Pase de equilibrio |

**Regla de vuelta:** cualquier silla puede devolver la pieza a un ciclo anterior, con su motivo escrito. El ciclo 2 se repite
las veces que haga falta: ahí equivocarse cuesta minutos, no un render.

**Voz de trabajo.** Recomiendo **ElevenLabs con la voz definitiva desde el ciclo 2, marcada como toma de trabajo** (es el
`voz_provisional` de `historia/CLAUDE.md` §2, con la voz real). El tiempo del movimiento depende de la prosodia, y una TTS
barata o la voz del banco cambian las pausas. Es una hipótesis: se comprueba midiendo cuánto se corren los beats entre la toma
de trabajo y la final; si es menos de ±8 cuadros, la regla se queda.

## 6. Cuándo ve algo Karma

1. **Fin del ciclo 0:** una página con intención, golpe y excepción. Sí o no al ángulo.
2. **Fin del ciclo 2:** **el animatic gris con voz** y su curva de intensidad. Ahí el S6 se habría corregido barato. Pido a Karma una excepción a la regla 4 de `FLUJO_SHORTS.md`: un render
   del animatic a 540 × 960, sin acabado, no cuenta como render.
3. **Fin del ciclo 3:** 2–3 style frames y la tira del golpe.
4. **Fin del ciclo 4:** la muestra.
