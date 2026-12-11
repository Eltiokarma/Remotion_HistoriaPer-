# Flujo de los shorts · ronda 2 · silla de diseño y animación

2026-12-11. Skills: `diseno-y-animacion` y `design-interface-animation`. Leí las nueve propuestas de la ronda 1.

## 1. Respuestas

| Propuesta | Voto | Motivo |
|---|---|---|
| Vueltas 0 palabras · 1 miniaturas · 2 animatic · 3 style frames · 4 muestra (todas) | ACEPTO | Es la escalera de mi r1. Cada peldaño responde una sola pregunta (`design-interface-animation` §9) |
| Dirección decide en cada puerta; V2′ como mucho 3 veces y después se vuelve a V0 (Dirección) | ACEPTO | Hace falta una sola voz que decida |
| El golpe es el cuadro más oscuro y más grande en grises (Dirección, Estructura) | AJUSTO | Pido una condición más, medible en V2: **ninguna transición tiene más actividad que el golpe**. En el S6, el corte al bucle llegó a 9,0 y el golpe a 2,0 |
| El dominante mide ≥ 350 px y la cámara revela en vez de solo trasladar (Dibujo) | ACEPTO | Mido px/s en el mismo animatic |
| Voz temporal del banco o TTS barata (Dibujo, Mairena) | RECHAZO para V2 | Mi peso, mi recorrido y los px/s dependen de la prosodia real. Con otro motor, la cámara se rehace al construir, como pasó con `pesado` → `solemne` |
| Voz definitiva desde V1 (Dirección) | AJUSTO | Misma voz y mismo motor, pero como **toma de trabajo** en `voz-provisional/`. Así se resuelve el miedo de Mairena: la toma se regenera en minutos y el texto no se congela |
| Congelar guion y voz en la puerta 3 (Estructura) | ACEPTO con ajuste | Al llegar la toma final, mido de nuevo los beats. Si alguno se corre más de 8 cuadros, ese plano vuelve a V2 |
| Prueba con 3 personas sin contexto en V2 (Plataforma, Enseñar) | ACEPTO | Es una prueba de hipótesis (§9). Una condición: no decirles dónde mirar, o la prueba se responde sola |
| Render del animatic a 540 × 960 (Dirección, Plataforma, Enseñar) | ACEPTO | Nueva redacción de la regla 4: «sin render del acabado antes de D; el animatic gris se renderiza en cada V2». La aprueba Karma |

## 2. Choques que resuelvo

**Formato: md o json.** Son dos archivos, porque cumplen dos funciones distintas:
- `shorts/<short>/biblia.md`, de una página: intención, tarjeta de Mairena, golpe y ficha de Plataforma. Solo la cambia
  Dirección.
- `shorts/<short>/tablero.json`: una fila por beat. Cada silla escribe solo su columna, y el animatic lee este archivo. La hoja
  maestra del Escribano, la «tela» de Sonido y el tablero de Enseñar son columnas de este mismo archivo, no documentos aparte.

**Qué voz.** `historia/CLAUDE.md` §1.1·1 dice «Joder Jolines» y `docs/RUTINA_ELEVENLABS.md` nombra «Narrador Historia Puno».
CLAUDE.md está más arriba en la autoridad, pero hay que preguntarle a Karma. No me toca decidirlo. Lo que sí pido: que sea la
misma voz en V2 y en V4. El saldo de caracteres queda `[VERIFICAR]` para Sonido.

**Cuántas veces mira Karma.** Cuatro: V0 (una página), **V2 (animatic con la prueba de 3 personas; la aprobación B pasa
aquí)**, V3 (cuadros de estilo en el celular) y V4 (muestra).

## 3. Lo mínimo que necesito

| Qué | De | Cuándo | Archivo |
|---|---|---|---|
| Intensidad con cifras por beat (escala, % de tinta, plano) | Dirección y Estructura | cierre de V1 | `tablero.json` |
| Toma de trabajo con sus tiempos de palabra | Sonido | inicio de V2 y cada vez que cambia el texto | `voz-provisional/` + `voz_palabras.json` |
| Aviso de cada cambio de frase o de corte | Texto | en el momento | fila de `tablero.json` con su versión |
| Piezas con pose inicial y final | Dibujo | V3 | `src/shorts/tinta/` |

**Entrego** en `tablero.json` las columnas oficio, peso, recorrido en px, px/s medidos, palabra ancla y «si se quita, se
pierde». Al cierre de V2, la curva de actividad medida contra la declarada y la tira de cuadros, junto al animatic. Cualquier
cambio de momento de entrada lo aviso a Sonido y a Enseñar (tabla de impactos del protocolo).
