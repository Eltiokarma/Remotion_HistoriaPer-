# Flujo · ronda 2 · silla de estructura visual y motion

2026-12-11 · skill: `estructura-visual-motion` (Shaw §4 y §17; Block §10 y §11). Leí las nueve propuestas.

## Respuestas

| Propuesta | Voto | Motivo |
|---|---|---|
| Vueltas V0–V4 de Dirección (palabras → miniaturas → animatic → cuadros de estilo → muestra) | **ACEPTO** y retiro la mía | Es el orden de Block §11: el acabado va sobre una estructura probada |
| V2′ con un máximo de 3 vueltas; si no pasa, se vuelve a V0 | ACEPTO | Tres fallos indican un problema de intención, no de ritmo |
| Hoja de modelo de tinta una vez por serie (Dibujo, V0) | ACEPTO | Shaw fase 4: definir el lenguaje |
| Prueba del golpe en V3 (Animación) | ACEPTO | Shaw fase 5: «probar el riesgo principal» |
| Voz: TTS barata o banco (Mairena, Dibujo) | **RECHAZO** | En el S6 la cámara (px/s) y la jerarquía dependieron de los tiempos reales: con tiempos falsos, el animatic mide otra pieza |
| Voz: ElevenLabs con la misma voz desde V1, marcada como **toma de trabajo** (Sonido, Animación, Plataforma) | ACEPTO | Se regenera cuando cambia el texto, así que no congela nada (el temor de Mairena). Las tomas finales van tras congelar el guion. **Qué voz** lo decide Karma |
| Guion congelado al cerrar V2, con la aprobación B (Escribano) | ACEPTO (yo decía V3) | Después, una frase cambia solo por la tabla de impactos |
| Render del animatic a 540 × 960 | ACEPTO | Es evidencia de ritmo. Regla 4: «no hay render **final** antes de D» |
| Prueba con 3 personas sin contexto (Plataforma, Enseñar) | AJUSTO | Una sesión en V2 y otra en V4, con **un solo guion de preguntas** de Plataforma, Enseñar y Sonido, sin anticipar respuestas |
| Karma ve V0, V2, V3 y V4; nunca un guion suelto | ACEPTO | Lo que Sonido pide para V1 cabe en V2 |

## El choque del formato: biblia.md contra biblia.json

Dos archivos:

- **`shN/biblia.md`** (una página): tarjeta de Mairena, tres frases de cambio, golpe y excepción. Solo la cambia Dirección.
- **`shN/tablero.json`**: una fila por beat y columnas por silla (voz, pantalla y fuente; miniatura, verbo, escala, tinta y plano;
  px/s; sonido y hit point; qué sostiene el espectador). De él sale el animatic. Es la «tela» de Sonido y la hoja maestra del Escribano.

## Lo mínimo que mi oficio necesita

| De | Qué | Cuándo | Dónde |
|---|---|---|---|
| Dirección | Tres frases de cambio y el golpe | V0 | `biblia.md` |
| Dibujo | Miniaturas en silueta gris | V1 | `miniaturas/` |
| Sonido | `voz_palabras.json` de la toma de trabajo | V1, y cada vez que cambie el texto | `voz-trabajo/` |
| Animación | Tira en grises a 128 px y curva de actividad de cada animatic | V2, V2′ | junto al animatic |

| Entrego | Cuándo | Dónde |
|---|---|---|
| Constantes, progresiones, excepción y curva con cifras | V0–V1 | biblia y tablero |
| Curva medida contra declarada: ¿el golpe es el cuadro más oscuro y grande? | cada animatic | tablero |
| Color script en masas y qué cuadros de estilo hacen falta | cierre de V2 | `biblia.md` |
| La auditoría por componente | V4 | `auditoria/` |

Mi nota bloquea solo si el golpe no es el pico de la curva medida; lo demás lo decide Dirección.
