# Flujo · ronda 2 · silla de estructura visual y motion

2026-12-11 · skill: `estructura-visual-motion` (Shaw §4 «evidencia según la incertidumbre», §17 método en 7 fases; Block §10
storyboard y animatic, §11 flujo completo). Leí las nueve propuestas de ronda 1.

## Respuestas

| Propuesta | Voto | Motivo |
|---|---|---|
| Vueltas V0–V4 de Dirección (palabras → miniaturas → animatic → cuadros de estilo → muestra) | **ACEPTO** y retiro mi numeración | Es el orden de Block §11: bocetos, storyboard, animatic y después acabado. El acabado va sobre una estructura ya probada |
| V2′ con un máximo de 3 vueltas; si no pasa, se vuelve a V0 | ACEPTO | Si el golpe falla tres veces, el problema es de intención, no de ritmo |
| Hoja de modelo de tinta una vez por serie (Dibujo, V0) | ACEPTO | Es la fase 4 de Shaw, definir el lenguaje, y se hace a nivel de serie |
| Prueba del golpe en V3 (Animación) | ACEPTO | Shaw fase 5: «probar el riesgo principal» |
| Voz: TTS barata o banco (Mairena, Dibujo) | **RECHAZO** | En el S6, la velocidad de la cámara (px/s) y la jerarquía salieron de los tiempos reales: con tiempos falsos, el animatic mide otra pieza |
| Voz: ElevenLabs con la misma voz desde V1, marcada como **toma de trabajo** (Sonido, Animación, Plataforma) | ACEPTO | Resuelve también el temor de Mairena: la toma de trabajo se regenera cada vez que cambia el texto, así que no congela nada. Las tomas finales van después de congelar el guion. **Qué voz** (Joder Jolines o la de la RUTINA) lo decide Karma |
| Guion congelado al cerrar V2, con la aprobación B (Escribano) | ACEPTO y ajusto lo mío (yo decía V3) | En V3 solo cambia una frase si la tabla de impactos lo exige |
| Render del animatic a 540 × 960 | ACEPTO | Un animatic es evidencia de ritmo, no un render final. Regla 4 nueva: «no hay render **final** antes de D» |
| Prueba con 3 personas sin contexto (Plataforma, Enseñar) | AJUSTO | Una sola sesión en V2 y otra en V4, con **un solo guion de preguntas** que junte las de Plataforma, Enseñar y Sonido. Sin anticipar la respuesta (`revision-video.md` §4) |
| Karma ve V0, V2, V3 y V4; nunca un guion suelto | ACEPTO | Sonido pide que escuche en V1: eso cabe en V2 |

## El choque del formato: biblia.md contra biblia.json

Se resuelve con **dos archivos**, sin elegir uno:

- **`shN/biblia.md`**, una página. Lleva la tarjeta de Mairena, las tres frases de cambio, el golpe y la excepción. Solo la cambia Dirección.
- **`shN/tablero.json`**: una fila por beat y una columna por silla. Las columnas son: voz, pantalla, fuente y estado (Escribano), miniatura y
  verbo, escala, tinta y plano (yo), oficio y px/s (Animación), sonido y hit point (Sonido), y qué sostiene el espectador (Enseñar).
  De este archivo sale el animatic. Son la «tela» de Sonido y la «hoja maestra» del Escribano en un solo archivo, y no hay copias.

## Lo mínimo que mi oficio necesita

| De | Qué | Cuándo | Dónde |
|---|---|---|---|
| Dirección | Tres frases de cambio y el golpe | V0 | `biblia.md` |
| Dibujo | Miniaturas en silueta gris | V1 | `miniaturas/` |
| Sonido | `voz_palabras.json` de la toma de trabajo | V1, y cada vez que cambie el texto | `voz-trabajo/` |
| Animación | Por cada versión del animatic: la tira en grises a 128 px y la curva de actividad medida | V2, V2′ | junto al animatic |

| Entrego | Cuándo | Dónde |
|---|---|---|
| Constantes, 1–2 progresiones, la excepción reservada y la curva declarada con cifras | V0–V1 | `biblia.md` y `tablero.json` |
| La curva medida contra la declarada: ¿el golpe es el cuadro más oscuro y más grande? ¿alguna transición pesa más que el golpe? | cada animatic | nota en el tablero |
| El color script en masas y la lista de los cuadros de estilo que hacen falta, incluido el momento difícil | cierre de V2 | `biblia.md` |
| La auditoría por componente | V4 | `auditoria/` |

Mi nota sobre el animatic bloquea la puerta solo en un caso: si el golpe no es el pico de la curva medida. En los demás casos, decide Dirección.
