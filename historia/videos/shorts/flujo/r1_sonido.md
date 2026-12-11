# Flujo de los shorts · ronda 1 · silla SONIDO

Skills cargados con la herramienta Skill: `audiovision` (Chion) y `audiovision-2` (Davis). Etiquetas: [Chion], [Davis] y
BF*n* = tesis o *brutal fact* del libro; [S6] = lo que pasó en la muestra; [D] = deducción mía.

## 1. Cómo trabaja de verdad el sonido en una producción así

- **En animación, la voz va primero y el dibujo se ajusta a ella.** Davis lo dice del musical: la canción se graba antes y la
  imagen se ajusta [Davis, cap. 18]. En animación se hace lo mismo con una voz de trabajo (*scratch*) desde el primer animatic.
- **El sonido entra a la sala de spotting con el director**, sobre una imagen con tiempos y no sobre un guion. El spotting
  decide dónde entra y sale cada cosa y dónde no hay nada: «decidir que no hay música ya es componer» [Davis, flujo 3].
- **El temp track sirve para comunicar y también fija el gusto** (BF19). Se describe por lo que hace («no resuelve hasta el
  golpe»), no por el título de la pieza.
- **Cada revisión responde una sola pregunta** (BF45): en el concepto, si interpreta bien; en el boceto, si funcionan la
  entrada, el desarrollo y la salida; en la maqueta, si la energía realiza esa intención; en la mezcla, si se oye lo necesario.
- **El montaje cerrado es un acuerdo de trabajo, no una barrera** (BF14). Quitar tres segundos rompe la proporción de la música.

## 2. Por qué el flujo lineal falla en el sonido

- **AV-1 y AV-2 se firman sobre un guion escrito.** La relación entre sonido e imagen no existe en el papel: el sonido cambia lo
  que se ve, y lo que se ve cambia lo que se cree oír [Chion, cap. 1]. Firmar una lista de chequeo sin imagen ni tiempo es
  resolver muy bien el problema equivocado (BF43).
- **«No se genera audio antes de B»** deja el animatic sin tiempo real. En [S6] la imagen se diseñó sin conocer el tiempo y la
  voz llegó en la fase 4 a una forma ya decidida.
- **El material se reubicó sin pensar en su nueva función.** La voz salió del banco del episodio largo, y de ahí el «recorte del
  largo». La música eran piezas del Ep. 1 con el ducking horneado de otra voz, sin el maestro y sin stems [S6, informe_S06].
  Reubicar una música cambia lo que hace (BF20), y sin stems no se puede quitar nada después (BF23).
- **Nadie escuchó.** «Lo de sonido es medido, no oído» [informe_S06]. La auditoría de los 9 shorts dice «nada se escuchó con
  oído humano». Los LUFS se cumplían y aun así había bombeo en los respiros. El silencio de 1,5 s se decidió en una tabla
  [muestra2_arbitraje, ARB2-9]: un silencio solo funciona si hay una expectativa previa [Chion, cap. 6], y eso se oye en la
  pieza entera, no en una celda.

## 3. Qué recibo, de quién y cuándo; qué entrego

| Recibo | De | Cuándo | Formato |
|---|---|---|---|
| La intención del short en una frase: qué cambia en quien mira, dónde está el golpe | Dirección | Vuelta 0 | Biblia del short |
| El texto que se dice, aunque sea provisional | Texto | Vuelta 0 y cada vuelta | `guion.md` con marcas `[PAUSA n]` |
| Miniaturas con la duración de cada beat | Estructura y animación | Vuelta 1 | Animatic |
| Cada cambio de un momento de entrada | Animación | Siempre | La tabla de impactos de PROTOCOLO_MESA |

| Entrego | Cuándo |
|---|---|
| **La voz de trabajo** con su `voz_palabras.json` (whisper) | Vuelta 1, y de nuevo cada vez que cambia el texto |
| **La hoja de spotting**: por tramo, el estado de la voz, la música, los efectos, el ambiente y el silencio, con su motivo narrativo y no en adjetivos musicales | Vuelta 1 |
| **La jerarquía de sincronía**: no más de 3 o 4 encuentros fuertes; en cada uno, si se acentúa la decisión, la acción o la consecuencia (BF30); los hit points calculados con código | Vuelta 2 |
| **El temp de música**, con el maestro completo de la BIBLIOTECA, nunca una pieza ya mezclada en otro video | Vuelta 1 o 2 |
| La mezcla y la escucha en un celular | Vuelta 4 |

## 4. El artefacto compartido

**El animatic con banda: un solo archivo de tiempos por short**, en la línea de `fuente.json`. Lleva las filas de la imagen,
la voz, el texto en pantalla, la música, los efectos y el silencio sobre los mismos cuadros, y lo renderiza Remotion en baja
fidelidad.
- Cada silla edita su fila y todas ven las demás.
- Un cambio de tiempo en una fila se ve al instante contra las otras.
- La biblia del short, que fija la intención, queda arriba como cabecera.

Es la «tela» de Chion: una sola trama donde se ven las tensiones y los encuentros [Chion, cap. 10], no una banda sonora
aparte («no hay banda sonora», cap. 3).

## 5. Ciclos, puertas y dónde entro

| Vuelta | Fidelidad | Qué hago yo | Puerta del director |
|---|---|---|---|
| 0 | Palabras | Leo el texto en voz alta (voz de trabajo): dónde calla la voz, cuál es el golpe y si se sostiene sin imagen | ¿Se entiende de oído? |
| 1 | Miniaturas y voz de trabajo | Spotting con Dirección sobre el animatic; temp; ocultadores: imagen sola, voz sola, las dos [Chion, cap. 10] | ¿Interpreta bien la escena? |
| 2 | Animatic con tiempos | Hit points; música bajo la voz (la competencia viene del registro y de la actividad, no del fader, BF28); efectos que materializan | ¿Funcionan la entrada, el desarrollo y la salida? |
| 3 | Cuadros de estilo | Compruebo que el golpe visual y el sonoro caigan en el mismo cuadro y que el texto no repita la voz | — |
| 4 | Muestra | Voz definitiva con alineación forzada, mezcla, escucha en celular y en altavoz | ¿Se oye lo necesario? |

- **Voz de trabajo:** la voz de narración del canal en ElevenLabs desde la vuelta 1, guardada en `voz-provisional/`.
  - Es «Joder Jolines», según `historia/CLAUDE.md` §1.1·1. RUTINA_ELEVENLABS nombra otra voz: hay que aclarar con Karma cuál
    vale para los shorts.
  - El banco trae la prosodia de otro video y produce el mismo «extracto» [S6].
  - Piper tiene ritmo de metrónomo, y la dirección se afinaría sobre un tiempo falso.
  - Con la voz definitiva, el tiempo del animatic ya es el real [D].
  - Se regenera solo la frase que cambió.
  - La toma final se hace con el texto congelado.
  - [VERIFICAR] el saldo de caracteres antes de la primera vuelta.
  - El propio canal ya lo pide: «cuando cambie el guion, primero la voz provisional y la escaleta; después las escenas»
    (`historia/CLAUDE.md` §14).
- **Regla nueva:** se permite generar la voz de trabajo antes de B. Se prohíbe la toma definitiva y la música definitiva antes
  de que se congele el guion.

## 6. Cuándo escucha Karma

- **Vuelta 1:** el animatic con la voz y el temp, en el celular, con 2 o 3 preguntas concretas (H23): «¿en qué segundo
  entendiste que el rey perdía dos veces?», «¿el silencio se oye como silencio o como un corte?».
  - Ahí se rechaza barato. Rechazar después de la muestra cuesta caro.
- **Vuelta 4:** la muestra mezclada, otra vez en el celular. Es el primer oído humano y es obligatorio: no se renderiza nada
  que nadie haya escuchado.
- **Antes de mostrar cualquier vuelta a Karma** se hace la prueba final de §13: escuchar el short sin mirar la pantalla.
- Si rechaza, ubico el nivel del rechazo antes de rehacer (BF16): composición, ubicación, nivel o lectura dramática.
