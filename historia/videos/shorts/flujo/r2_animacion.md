# Flujo de los shorts · ronda 2 · diseño y animación

2026-12-11. Skills: `diseno-y-animacion` y `design-interface-animation`. Leí las nueve propuestas de la ronda 1.

## 1. Respuestas

| Propuesta | Voto y motivo |
|---|---|
| Vueltas 0–4 de la escalera (todas) | ACEPTO: cada peldaño responde una pregunta (§9) |
| Dirección decide; V2′ como mucho 3 veces (Dirección) | ACEPTO |
| El golpe es el cuadro más oscuro y grande (Dirección, Estructura) | AJUSTO: además, **ninguna transición tiene más actividad que el golpe**, medido en V2 (en el S6: bucle 9,0, golpe 2,0) |
| Dominante ≥ 350 px; la cámara revela (Dibujo) | ACEPTO |
| Voz del banco o TTS barata (Dibujo, Mairena) | RECHAZO para V2: el peso y los px/s dependen de la prosodia real |
| Voz definitiva desde V1 (Dirección) | AJUSTO: la misma voz y el mismo motor, como **toma de trabajo** en `voz-provisional/`. Se regenera en minutos, así que el texto no se congela (la objeción de Mairena) |
| Congelar en la puerta 3 (Estructura) | ACEPTO: con la toma final mido de nuevo; un beat que se corre más de 8 cuadros devuelve su plano a V2 |
| Prueba con 3 personas en V2 (Plataforma, Enseñar) | ACEPTO, sin decirles dónde mirar |
| Animatic a 540 × 960 | ACEPTO. La regla 4 diría: «sin render del acabado antes de D; el animatic gris se renderiza en V2». La aprueba Karma |

## 2. Choques

- **md o json:** dos archivos.
  - `shorts/<short>/biblia.md`: intención, tarjeta, golpe y ficha de plataforma. Solo la cambia Dirección.
  - `shorts/<short>/tablero.json`: una fila por beat; cada silla escribe su columna y el animatic lo lee. La hoja maestra
    del Escribano y la «tela» de Sonido son columnas de este archivo.
- **Qué voz:** CLAUDE.md §1.1·1 dice «Joder Jolines» y RUTINA_ELEVENLABS dice «Narrador Historia Puno». Decide Karma. Pido
  solo que sea la misma en V2 y en V4.
- **Karma mira cuatro veces:** V0 (una página), **V2 (el animatic con la prueba; ahí pasa la aprobación B)**, V3 (los cuadros
  en el celular) y V4 (la muestra).

## 3. Lo mínimo que necesito

| Qué | De | Cuándo | Dónde |
|---|---|---|---|
| Intensidad con cifras por beat | Dirección y Estructura | cierre de V1 | `tablero.json` |
| Toma de trabajo con sus tiempos | Sonido | inicio de V2 y con cada cambio de texto | `voz-provisional/`, `voz_palabras.json` |
| Aviso de cada frase o corte que cambia | Texto | en el momento | fila versionada |
| Piezas con pose inicial y final | Dibujo | V3 | `src/shorts/tinta/` |

**Entrego:**
- En `tablero.json`: oficio, peso, recorrido y px/s, palabra ancla y «si se quita, se pierde».
- Al cierre de V2: la curva de actividad medida contra la declarada y la tira de cuadros.
- Cuando cambio un momento de entrada, aviso a Sonido y a Enseñar.
