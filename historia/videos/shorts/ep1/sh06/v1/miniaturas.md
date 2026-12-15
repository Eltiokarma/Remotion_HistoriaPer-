# sh06 «Y perdió» · V1 · miniaturas (silla Dibujo)

2026-12-11, tercera vuelta (cambios de la puerta V1, `../v1_puerta.md` § sh06, líneas [Dibujo]). Volví a cargar `arte-generativo-svg`, `arte-vectorial` y `canal-historia`. Lo de la segunda vuelta queda abajo.

## Tercera vuelta: cambios de la puerta V1

**Los segundos son provisionales.** Son los de `av1.md`. Sonido va a alargar la pausa A unos 0,5 s y las pausas tras «pagarlo» y «denunciado» 0,1 s cada una, así que todo lo que viene después de la pausa A se corre unos 0,5–0,7 s. Hay que volver a fijarlos con el AV-1 nuevo.

- **m02:** el rótulo queda «1760 · Huancavelica, Perú», solo con la regla y sin «la mina de mercurio del rey». Es el valor por omisión de `regla()`.
- **m03:** la ficha entra en «marino» (5,28 s, medido en `voz/palabras.json`), sin regla. m02 llega ahora hasta 5,28 s. En m04 la ficha sigue reducida al 60 %, abajo a la izquierda sobre el piso, hasta los 8,84 s. A 360 px se lee apenas: es un recordatorio, no un rótulo nuevo.
- **m06:** la bolsa ocupa unos 480 px, el 45 % del ancho, y manda el cuadro. La mano se corrió a la izquierda, quieta y sin tocar la bolsa. Los rótulos quedan «10 000 pesos» y «según Ulloa»; sale «para el virrey», que lo dice la voz y lo muestra el hilo.
- **m07:** se queda el rótulo «Amat» sobre el sillón. El hilo rojo, con su borde claro, pasa sobre la escalera clara.
- **m11 y m12:** el fondo es #463A30 (gris ≈ 60) y el fantasma de la pila es un poco más claro (#4F4237). El rótulo queda «1760–1764 · Huancavelica, Perú», sin frase escrita. m12 es un plano general, el mismo encuadre que m11, con el anillo cerrado; se quitó el círculo de detalle.

**Grises de nuevo** (medido en los PNG, luma 0–255): m10 = **23**, el más oscuro y el único con casi negro (95 %). m11 y m12 = **66**: el salto desde el golpe es de **43**, por encima de 35. Los demás quedan igual o casi: m04 159, m06 141 (antes 138) y m09 83.

## Segunda vuelta Antes de empezar volví a cargar los skills `arte-generativo-svg`, `arte-vectorial` y
`canal-historia`. Esta vuelta usa la toma de trabajo: los tiempos de `av1.md`, `voz/tiempos.json` y `voz/palabras.json`, y el
texto de `voz_trabajo.txt`, que cierra con «Tuvo que dejar el Perú en 1764». También aplica los pedidos de Mairena
(`guion.md`). La primera vuelta leyó `FLUJO_SHORTS.md`, `sh06/biblia.md`, `SERIE_V0.md`, `mesa/solo_arbitraje.md`,
`S/README.md` y las auditorías `auditoria/S06v3_*.md`.

**Afirmación del short:** Ulloa tenía la ley de su lado contra una red que llegaba más alto que él, y la red ganó.

## Archivos

| Archivo | Qué es |
|---|---|
| `m01.svg` … `m12.svg`, con `m08a.svg` y `m08b.svg` | 12 miniaturas en 13 imágenes de 1080 × 1920. La 08 tiene dos estados, así que no hay `m08.svg` |
| `c1.svg` … `c6.svg` | Los 6 conceptos (c1 = m01, c5 = m10) |
| `hoja_miniaturas.jpg` | Las 13 imágenes a 360 px, con número, tramo en segundos, plano, afirmación, sustantivo + verbo y texto en pantalla |
| `hoja_miniaturas_grises.jpg` | Las 13 imágenes en grises, con la oscuridad medida, una tira a 128 px y la prueba de la puerta |
| `conceptos.jpg` | Los 6 conceptos, con su relación, claridad, pertinencia y veredicto |
| `generar_miniaturas.mjs` · `datos.json` | El generador, con semillas fijas (`node generar_miniaturas.mjs`), y los datos de la tabla |

Rasterizado con Chromium headless (playwright, `$REMOTION_BROWSER`) y medido con PIL. Sin render de video, sin imágenes de IA
y sin commit.

## Miniaturas, con los tiempos de la toma de trabajo

Los tramos están **medidos**: salen de los tiempos por palabra de Scribe (`voz/palabras.json`). Cada miniatura empieza en la
palabra que la dispara. La voz termina a los 52,77 s.

| N.º | Tramo (s) | Afirmación | Sustantivo + verbo | Plano | Texto en pantalla (fuente) |
|---|---|---|---|---|---|
| 01 | 0,00–0,14 | Ulloa está abajo y solo; la red de hilos rojos sube por encima de él hasta el virrey. | la red + subir | general | «¿Se podía limpiar la mina?» (pregunta de Plataforma, biblia) |
| 02 | 0,14–5,14 | Huancavelica, 1760: Ulloa ante la boca de la mina del rey. La regla entra en «1760» (1,30 s) y sale a los 4,6 s. | la mina + gobernar | general | regla 1696–1784 y rótulo «1760 · Huancavelica» (biblia, anclaje) |
| 03 | 5,14–6,92 | Este es el hombre: un marino que gobierna la mina, presentado antes de que pierda. | Ulloa + gobernar (ficha) | medio | ficha «el marino Antonio de Ulloa · gobernador de Huancavelica» (p. 88). Sin regla, porque ya salió |
| 04 | 6,92–12,56 | Ulloa encierra a los inspectores, que se habían aliado con los mineros. La puerta se cierra en «presos» (6,92 s). | la puerta + cerrarse | medio | «los inspectores de la mina» (p. 85, glosa [INF]) |
| 05 | 12,56–16,40 | La misma puerta, un año después: un juez de Lima la abre en «libres» (14,72 s) y los inspectores salen. | la puerta + abrirse | medio (mismo encuadre que 04) | «un juez de Lima» y «fines de 1761» (pp. 87-88) |
| 06 | 16,40–24,52 | El cargo traía un soborno para el virrey: la mano de Ulloa queda quieta y la bolsa no sube. | la bolsa + quedarse | detalle | «10 000 pesos para el virrey» y «según Ulloa» (p. 88) |
| 07 | 24,52–29,58 | La red sube más alto que Ulloa: de los inspectores, por varios jueces de Lima, hasta el virrey. | la red + subir (escalera) | general | «Amat» sobre el virrey (biblia: «el virrey» en la voz y «Amat» en el rótulo) |
| 08a | 29,58–32,24 | Los primeros fallos le dan la razón: la flecha punteada sale de Ulloa hacia el virrey y el fiscal. | la denuncia + avanzar | medio | ninguno (lo dice la voz, p. 88) |
| 08b | 32,24–37,26 | En «pero», la acusación cambia de lado y el que denunciaba queda acusado de los mismos delitos. | la acusación + girar 180° | medio (mismo encuadre que 08a) | «los mismos delitos» (p. 88) |
| 09 | 37,26–45,44 | Las investigaciones se apilan frente a Ulloa, y la pila cuelga de la red: detrás suben los hilos rojos hacia el virrey, fuera del cuadro. | la pila + crecer; la red + sostener | general | ninguno. Los hilos entran en «red» (43,62 s); después, 1,56 s de quietud (43,88–45,44) |
| **10** | **45,44–48,20** | **Y perdió: la pila oscura llena el cuadro y Ulloa queda como una figura chica de luz al pie.** | **Ulloa + perder** | **general, quieto** | **ninguno: el corte cae en «perdió» (45,56 s) y siguen 2,30 s de silencio** |
| 11 | 48,20–52,8 | Después del silencio vuelve la regla en luz: el tramo 1760–1764 dice cuánto duró y dónde terminó. Ulloa ya no está. | la regla + volver (marca 1764) | general, quieto | solo la regla: tramo 1760–1764, disco en 1764 y rótulo «1760–1764 · Huancavelica». La frase la dice la voz (p. 84) |
| 12 | 52,8–53,5 | El cuento se cierra: el anillo del año se completa con un trazo de pluma y vuelve el cuadro 0. | el anillo + cerrarse | detalle de la regla, quieto | sin texto nuevo; corte de 6–10 cuadros al cuadro 0 |

Cada beat tiene un sustantivo y un verbo visibles. Ningún plano lleva más de 2 rótulos. Ulloa nunca aparece tras rejas: la
puerta de 04–05 es la de los inspectores. La ficha de 03 dura 1,78 s, por encima del mínimo de 1,5 s.

## Qué cambió en esta vuelta y por qué

1. **Segundos.** Todos los tramos salen de la toma de trabajo (tabla de arriba). Se quitó la regla de 03, porque sale a los
   4,6 s, dentro de 02.
2. **Pedidos de Mairena:**
   - **m09**: los hilos rojos de la red aparecen en «red» (43,62 s), en «Ulloa se enfrentó a esa red…». Son cuatro hilos que
     salen de la pila y suben fuera del cuadro, hacia arriba, donde estaba el virrey en 07.
   - **m08**: tiene dos estados en el mismo encuadre. En 08a, la flecha punteada de tinta va de Ulloa hacia ellos. En 08b, la
     flecha sólida de tinta apunta a Ulloa y deja un fantasma punteado de la anterior. El giro cae en «pero» (32,24 s).
3. **m11.** Elegí que la regla diga el año, sin rótulo «1764» ni frase escrita. Razones:
   - la regla ya marca 1764 con el disco, el tramo 1760–1764 y su rótulo, así que un «1764» suelto lo repetiría;
   - el texto anterior, «Dejó el Perú en 1764», repetía la voz (`texto-repite-voz`).

   **Se descarta «la red en pie sin Ulloa» de Mairena**, por dos razones. La voz ya no dice «sin haber podido cambiar esa
   red»: la cortaron el Escribano y el orquestador. Y dibujar la red después del silencio devolvería la moraleja que el
   árbitro descartó («las redes siguieron»). La continuidad la da el fantasma tenue de la pila. Ulloa ya no aparece. Decide
   Dirección.
4. **Pendientes de la vuelta 1, arreglados (observado en grises):**
   - **El hilo rojo de 07.** Cada hilo rojo lleva un «casco» de luz (#F1E9DA, 8 px más ancho) debajo, y en 07 pasa por los
     peldaños claros y no sobre las figuras. El rojo (gris 93) ya no queda pegado a la sombra (gris 90). Lo mismo en 01 y 09.
   - **El brazo de Ulloa.** Ahora es una manga con contorno, del color de la casaca y terminada en una mano, en sus tres
     poses: abajo, adelante y puerta. Antes era un trazo grueso que se leía como una banda. En grises se ven la manga y la
     mano.
5. **El golpe sigue siendo el más oscuro** (tabla de abajo).

## Prueba de la puerta V1 (medida en los PNG, luma 0–255)

| | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08a | 08b | 09 | **10** | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gris medio | 164 | 137 | 182 | 156 | 153 | 138 | 132 | 108 | 107 | 83 | **23** | 39 | 39 |
| tinta (< 120), % | 36 | 41 | 12 | 40 | 42 | 56 | 33 | 35 | 36 | 87 | **99** | 100 | 100 |
| casi negro (< 30), % | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | **95** | 0 | 0 |

- **El golpe es el cuadro más oscuro** (medido): gris 23, contra 39 del siguiente. Es el único con casi negro (#15120F), que
  ocupa el 95 % del cuadro.
- **El golpe es el más grande** (observado en la geometría): la pila sale del cuadro por arriba, y Ulloa baja a 250 px, el
  13 % del alto. En 01 medía 760 px (40 %).
- **Progresión:** el fondo pasa del papel (gris 216) a la sombra (90) en 09 y al casi negro en 10. La tinta cubre del 12 % al
  56 % antes del golpe; en S06 v3 cubría del 1 % al 5 %. El rojo aparece solo en los hilos de la red, que es el uso de culpa
  permitido, siempre con casco de luz.

## Propuestas que decide Dirección (sin cambios desde la vuelta 1)

1. **Casi negro = #15120F** (gris ≈ 18), solo para el golpe. 11 y 12 suben un valor, a tinta (#2A231C), con la regla en luz.
2. **La flecha de acusación (08a y 08b) va en tinta, no en rojo.** Una flecha roja diría que Ulloa era culpable.
3. **04 y 05 son el mismo encuadre en dos tiempos**, igual que 08a y 08b.

## Lo que falta (observado)

- La figura de Ulloa sigue siendo un boceto sin rostro. Para el arte final falta la figura de tinta, con su silueta auditada
  (el estándar de `S06v3_svg.md`).
- 11 y 12 se diferencian solo en el anillo: son el mismo plano antes y después del trazo de pluma de 0,4 s.
- No se corrieron `rejilla_cuadros.py` ni `composicion_comprueba.py`, porque asumen 1920 × 1080. La zona segura
  (x 96–936 × y 216–1500) se comprobó a ojo con la guía punteada de cada SVG.
