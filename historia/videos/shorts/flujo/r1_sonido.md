# Flujo de los shorts · ronda 1 · silla SONIDO

Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). BF*n* = *brutal fact* de Davis; [S6] = la muestra; [D] = deducción mía.

## 1. Cómo se trabaja de verdad

- **En animación, la voz va primero.** En el musical la canción se graba antes y la imagen se ajusta [Davis, cap. 18].
  En animación se usa una voz de trabajo desde el primer animatic.
- **El spotting se hace con el director, sobre la imagen con tiempos**, no sobre el guion. Decidir dónde no hay música
  ya es componer [Davis].
- **El temp track sirve para comunicar y también fija el gusto** (BF19). Se describe por lo que hace, no por su título.

## 2. Por qué el flujo lineal falla en el sonido

- **AV-1 y AV-2 se firman sobre papel.** El sonido cambia lo que se ve y la imagen cambia lo que se oye [Chion, cap. 1].
  Esa relación no existe en un guion. Sin imagen ni tiempo se resuelve el problema equivocado (BF43).
- **«Nada de audio antes de B»** deja el animatic sin tiempo real. En [S6] la imagen se diseñó sin conocer el tiempo.
- **El material se reubicó sin pensar en su función.**
  - La voz salió del banco del episodio largo: de ahí el «recorte del largo».
  - La música eran piezas con el ducking de otra voz horneado, sin maestro ni stems [informe_S06].
  - Reubicar cambia la función (BF20), y sin stems no hay control (BF23).
- **Nadie escuchó.** «Lo de sonido es medido, no oído» [informe_S06].
  - Los LUFS cumplían y aun así había bombeo en los respiros.
  - El silencio de 1,5 s se decidió en una tabla (ARB2-9). Un silencio vale si hay una expectativa previa [Chion, cap. 6],
    y eso solo se oye en la pieza entera.

## 3. Qué recibo y qué entrego

| Recibo | De | Cuándo |
|---|---|---|
| La intención en una frase y dónde está el golpe | Dirección | Vuelta 0 |
| El texto, aunque sea provisional, con `[PAUSA n]` | Texto | Cada vuelta |
| Las miniaturas con la duración de cada beat | Estructura y animación | Vuelta 1 |
| Cada cambio de un momento de entrada | Animación | Siempre |

| Entrego | Cuándo |
|---|---|
| La voz de trabajo y su `voz_palabras.json` | Vuelta 1, y otra vez cuando cambia el texto |
| La hoja de spotting: por tramo, el estado de la voz, la música, los efectos, el ambiente y el silencio, con su motivo narrativo | Vuelta 1 |
| La jerarquía de sincronía: 3 o 4 encuentros fuertes, cada uno sobre la decisión, la acción o la consecuencia (BF30), con hit points calculados | Vuelta 2 |
| El temp desde el maestro de la BIBLIOTECA, nunca una pieza ya mezclada | Vuelta 1–2 |
| La mezcla y la escucha en un celular | Vuelta 4 |

## 4. El artefacto compartido

Propongo **un archivo de tiempos por short**, en la línea de `fuente.json`, renderizado como animatic.
- Lleva filas de imagen, voz, texto en pantalla, música, efectos y silencio sobre los mismos cuadros.
- Cada silla edita su fila y ve las demás.
- La biblia del short va arriba, como cabecera.

Es la «tela» de Chion [cap. 10].

## 5. Ciclos, puertas y dónde entro

| Vuelta | Fidelidad | Qué hago | Puerta |
|---|---|---|---|
| 0 | Palabras | Leo el texto en voz: dónde calla y si sostiene sin imagen | ¿Se entiende de oído? |
| 1 | Miniaturas y voz de trabajo | Spotting con Dirección; temp; ocultadores (imagen sola, voz sola, juntas) [Chion, cap. 10] | ¿Interpreta bien? |
| 2 | Animatic con tiempos | Hit points; música bajo la voz, donde compiten el registro y la actividad, no el fader (BF28) | ¿Entrada, desarrollo y salida? |
| 3 | Cuadros de estilo | El golpe visual y el sonoro, en el mismo cuadro | — |
| 4 | Muestra | Voz definitiva, mezcla, escucha en celular y altavoz | ¿Se oye lo necesario? |

**Voz de trabajo:** la voz de narración del canal en ElevenLabs desde la vuelta 1, en `voz-provisional/`.
- `historia/CLAUDE.md` §1.1 dice «Joder Jolines» y RUTINA_ELEVENLABS nombra otra voz: lo aclara Karma.
- El banco trae la prosodia de otro video. Piper suena a metrónomo y daría un tiempo falso.
- Con la voz real, el tiempo del animatic ya es el verdadero [D].
- [VERIFICAR] el saldo de caracteres.
- El canal ya lo pide: «primero la voz provisional y la escaleta; después las escenas» (§14).

**Regla nueva:** la voz de trabajo se permite antes de B; la toma y la música definitivas, solo con el guion congelado.

## 6. Cuándo escucha Karma

- **Vuelta 1: el animatic con voz y temp, en el celular.** Con 2 o 3 preguntas concretas (H23), por ejemplo «¿en qué
  segundo entendiste que el rey perdía dos veces?» o «¿el silencio suena a silencio o a corte?». Ahí rechazar es barato.
- **Vuelta 4: la muestra mezclada.** Es obligatoria: no se renderiza nada que nadie haya oído.
- **Antes de cada entrega,** la prueba de §13: escuchar el short sin mirar la pantalla.
- **Si rechaza,** primero ubico en qué nivel falla (BF16): composición, ubicación, nivel o lectura dramática.
