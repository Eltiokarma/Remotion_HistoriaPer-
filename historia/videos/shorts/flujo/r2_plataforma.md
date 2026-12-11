# Flujo de los shorts · ronda 2 · PLATAFORMA

2026-12-11 · `experto-youtube`. Leí las nueve propuestas de la ronda 1.

## Respuestas

**Voz del animatic (choque principal).**
- **Acepto** a Dirección, Estructura, Animación, Enseñar, Sonido y Escribano: el animatic se monta con la voz del canal en
  ElevenLabs, como «toma de trabajo» (Estructura) en `voz-provisional/`. Se regenera la toma entera cuando cambia el texto.
- **Rechazo** la TTS barata o el banco de Mairena y Dibujo para mi parte. El gancho de los 2 primeros segundos y el empalme
  del bucle dependen de la cadencia, y con otra voz mido algo que no se publicará.
- Mairena teme congelar el texto. Se resuelve separando la **toma de trabajo**, que se rehace en minutos, de la **toma
  definitiva**, que se graba solo cuando el guion queda congelado tras el animatic aprobado.
- **¿Qué voz?** `historia/CLAUDE.md` manda sobre `RUTINA_ELEVENLABS.md` («Joder Jolines» contra «Narrador Historia Puno»).
  Karma lo confirma una sola vez y queda escrito en la biblia de la serie. Desde mi oficio, lo único que pido es que sea la
  misma voz que se publica, porque la serie se reconoce por ella.

**Vueltas.** Acepto la escalera 0–4 de Dirección, con su tope de tres V2′ antes de volver a V0. Añado la **vuelta 5,
publicado**: lo que dejen los datos entra en la V0 del siguiente short. Es la única vuelta que nadie más propuso.

**Formato.** Ajusto: dos archivos, no uno. Del skill: «se cambia una cosa por vez», y eso solo se puede rastrear si la
intención y el tiempo no se mezclan.
- `biblia.md`, de Dirección, para leer: la intención y una sección de cada silla. La mía es la ficha de plataforma.
- `tablero.json`, de Estructura y Animación: una fila por beat, del que sale el animatic. Las filas de gancho, primer
  pago, giro y bucle llevan mi columna `plataforma`.

**Prueba con 3 personas.** Acepto la de Enseñar y la fusiono con la mía en una sola sesión, para no pedir personas dos
veces. Antes de dar play, sin sonido: «viendo este cuadro, ¿qué esperas?». Después vienen las preguntas (a), (b) y (c) de
Enseñar y una mía: «¿en qué segundo lo habrías pasado?». Nunca «¿te gustó?». El umbral de 2 de 3 es una hipótesis. Hay que
decidir quién consigue a las personas; el tiempo humano se mide.

**Render de 540 × 960.** Acepto. Lo que yo pruebo solo existe en un celular a velocidad real. Que sea una vista previa de
trabajo, sin acabado y sin publicar. La excepción a la regla 4 la decide Karma.

**Cuántas veces mira Karma.** Ajusto:
- **V0:** una página para toda la tanda (Enseñar y Mairena).
- **V2:** el animatic con el resultado de la prueba. Es la puerta grande.
- **V3:** los cuadros de estilo.
- **V4:** la muestra.
- **Después de 2–4 shorts publicados:** una lectura de datos.

Rechazo que vea también la V1, como pide Sonido. Una sola puerta fuerte en el animatic rinde más que dos seguidas.

**Quién decide.** Dirección decide en cada puerta y Karma en V0, V2, V3 y V4. Plataforma no tiene veto; solo bloquea el
rigor.

## Lo mínimo que necesito

| Qué | De | Cuándo | Dónde |
|---|---|---|---|
| Intención, a quién va y la idea en una frase | Dirección | V0 | `biblia.md` §Intención |
| Tres ganchos distintos (voz y cuadro 0) | Mairena | V0 | `biblia.md` §Texto |
| Cuadro 0 y golpe a 360 px, en grises | Dibujo | V1 | `biblia.md`, enlazados |
| Animatic de 540 × 960 y `voz_palabras.json` | Constructor y Sonido | V2 | carpeta del short, con la versión citada |
| Capturas de Analytics (vistos contra deslizados, retención de 0–3 s, clics al largo) | Karma | 7 días después de publicar | `shorts/publicacion/datos_<short>.md` |

**Entrego:**
- en V0, la ficha y la predicción escrita;
- en V2, las notas por segundo y la prueba;
- en V4, el título, la descripción y el experimento único;
- en V5, la lectura de los datos contra la línea base.
