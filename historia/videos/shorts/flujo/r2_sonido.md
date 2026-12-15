# Flujo de los shorts · ronda 2 · silla SONIDO

Skills: `audiovision` (Chion) y `audiovision-2` (Davis). Uso las vueltas de Dirección (V0–V4); el spotting con música pasa a V2.

## Respuestas

| Propuesta | Respuesta | Motivo |
|---|---|---|
| Dirección, Plataforma, Animación, Estructura, Enseñar y Escribano: voz de ElevenLabs con la voz del canal desde el primer animatic | **ACEPTO** | Pausas, silencio y hit points dependen de la prosodia real [Chion, cap. 6; BF29] |
| Mairena («TTS barata o banco hasta la puerta 2») y Dibujo («banco o TTS, solo para la duración») | **RECHAZO** | El banco produjo el «extracto» [S6]; Piper suena a metrónomo. Cadencia falsa = problema equivocado (BF43). El costo lo resuelve el choque 1 |
| Plataforma: «se regenera entera cuando cambia el texto» | **AJUSTO** | Se regenera la toma del tramo que cambió: una toma por tramo, como pide `historia/CLAUDE.md` §1.1·1 |
| Render del animatic a 540 × 960 (Dirección, Animación) | **ACEPTO** | Con voz y temp; sin sonido no es animatic. Curvas de volumen escalonadas a 1 dB (falla del S6) |
| 3 personas sin contexto (Plataforma, Enseñar) | **AJUSTO** | En el celular con sonido, más una pregunta: «¿en qué momento no entendiste la voz?» |
| `biblia.json` (Animación) contra biblia en md | **AJUSTO** | Biblia en md (intención); `tablero.json` (tiempos, lo lee Remotion), como Dirección |

## Choques que resuelvo

1. **Voz de trabajo o definitiva.** Es el mismo motor y la misma voz; cambia el estado. La toma de trabajo va en
   `voz-provisional/` y se rehace por tramo en cada vuelta. La toma definitiva se genera solo cuando el guion se congela al
   cerrar V2, después del Escribano. Esto reemplaza la regla 4 de `FLUJO_SHORTS.md`: «nada de voz ni música
   **definitivas** antes de congelar el guion».
2. **Qué voz.** Manda `historia/CLAUDE.md` §1.1·1, el clon «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4`).
   `RUTINA_ELEVENLABS.md` lo contradice: corregirlo. Karma lo confirma en V2.
3. **Cuándo oye Karma.** En V2 oye el animatic con voz y temp; en V4, la muestra. En el celular, tras la prueba de §13 (oír sin mirar).

## Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo | Dónde |
|---|---|---|---|
| Dirección | El golpe y dónde calla la voz, en una línea | V0 | biblia.md |
| Texto | El texto por tramo con `[PAUSA n]` | Cada vuelta, al cerrarlo | `tablero.json`, columna «se dice» |
| Animación y constructor | Cada cambio de un momento de entrada | Al hacerlo | `tablero.json`, fila de tiempos |

| Yo entrego | Cuándo | Dónde |
|---|---|---|
| La toma de trabajo y `palabras.json`, en la misma vuelta en que llega el texto | V1 y cada vuelta | `voz-provisional/` y el tablero |
| La columna de sonido: estado de la música, efectos, silencio y hit points, cada uno con su motivo | V1 un borrador, V2 el spotting | `tablero.json` |
| El temp, sacado del maestro de la BIBLIOTECA y no de una pieza mezclada | V2 | La pista del animatic |
| La mezcla a −16 LUFS, con la música 20–24 dB por debajo de la voz, y la escucha | V4 | `fuente.json` y el informe |

Decide Dirección en cada puerta. Karma decide en V0, V2, V3 y V4.
