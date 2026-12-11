# sh06 «Y perdió» · V1 · miniaturas (silla Dibujo)

2026-12-11. Skills cargados: `arte-generativo-svg`, `arte-vectorial` y `canal-historia`. Leí `FLUJO_SHORTS.md` (§3 V1 y la
regla de Karma), `sh06/biblia.md`, `SERIE_V0.md`, `mesa/solo_arbitraje.md`, `S/README.md` y sus hojas, y las tres auditorías
`auditoria/S06v3_*.md`.

**Afirmación del short:** Ulloa tenía la ley de su lado contra una red que llegaba más alto que él, y la red ganó.

## Archivos

| Archivo | Qué es |
|---|---|
| `m01.svg` … `m12.svg` | Las 12 miniaturas, 1080×1920, una por cuadro |
| `c1.svg` … `c6.svg` | Los 6 conceptos (c1 = m01 y c5 = m10) |
| `hoja_miniaturas.jpg` | Las 12 a 360 px (el ancho del celular), con número, segundo, plano, afirmación, sustantivo + verbo y texto en pantalla |
| `hoja_miniaturas_grises.jpg` | Las 12 en grises, con la oscuridad medida por cuadro, una tira a 128 px y la prueba de la puerta |
| `conceptos.jpg` | Los 6 conceptos con su relación, claridad, pertinencia y veredicto |
| `generar_miniaturas.mjs` · `datos.json` | El generador, con semillas fijas (`node generar_miniaturas.mjs`), y los datos de la tabla |

Rasterizado con Chromium headless (playwright, `$REMOTION_BROWSER`) y medido con PIL. Sin render de video, sin imágenes de IA
y sin git.

## Miniaturas

Los segundos son **aproximados (inferidos)**: salen del texto de voz de la biblia, porque la toma de trabajo todavía no existe.
Sonido los fija en V1 y el constructor en V2.

| N.º | Segundo | Afirmación | Sustantivo + verbo | Plano | Texto en pantalla (fuente) |
|---|---|---|---|---|---|
| 01 | ~0,0 | Ulloa está abajo y solo; la red de hilos rojos sube por encima de él hasta el virrey. | la red + subir | general | «¿Se podía limpiar la mina?» (pregunta del cuadro 0, biblia · Plataforma) |
| 02 | ~1,0 | Huancavelica, 1760: Ulloa llega a la boca de la mina del rey; la regla marca el año en la línea de la serie. | la mina + gobernar | general | regla 1696–1784 y rótulo «1760 · Huancavelica» (biblia · anclaje) |
| 03 | ~3,2 | Este es el hombre: un marino que gobierna la mina; se presenta antes de que pierda. | Ulloa + gobernar | medio | ficha «el marino Antonio de Ulloa · gobernador de Huancavelica» (p. 88) |
| 04 | ~5,5 | Ulloa encierra a los inspectores, que estaban coludidos con los mineros: tiene la ley y la llave. | la puerta + cerrarse | medio | «los inspectores de la mina» (p. 85, glosa [INF]) |
| 05 | ~9,5 | La misma puerta, un año después: un juez de Lima la abre y los inspectores salen. | la puerta + abrirse | medio (mismo encuadre que 04) | «un juez de Lima» y «fines de 1761» (pp. 87-88) |
| 06 | ~15,0 | El cargo traía un soborno para el virrey; la mano de Ulloa queda quieta y la bolsa no sube. | la bolsa + quedarse | detalle | «10 000 pesos para el virrey» y «según Ulloa» (p. 88) |
| 07 | ~24,0 | La red llega más alto que Ulloa: de los inspectores, por un juez de Lima, hasta el virrey. | la red + subir (escalera) | general | «Amat» sobre el virrey (biblia: «el virrey» en voz y «Amat» en rótulo) |
| 08 | ~34,0 | La acusación cambia de lado: el que denunciaba queda acusado de los mismos delitos. | la acusación + girar 180° | medio | «los mismos delitos» (p. 88) |
| 09 | ~47,0 | Las acusaciones se apilan frente a él: Ulloa ya ocupa menos que el papel que lo acusa. | la pila + crecer | general | ninguno (1,5 s de quietud antes del golpe) |
| **10** | **~54,0** | **Y perdió: la pila oscura llena el cuadro y Ulloa queda como una figura chica de luz al pie.** | **Ulloa + perder** | **general, quieto** | **ninguno: «…y perdió» lo dice la voz (pp. 83-84); después, 2 s de silencio** |
| 11 | ~57,0 | Después del silencio, un hecho: Ulloa se fue del Perú en 1764; la regla vuelve en luz. | Ulloa + irse | general, quieto | «Dejó el Perú en 1764» (p. 84) y la regla con el tramo 1760–1764 |
| 12 | ~60,5 | El cuento se cierra: el anillo del año se completa con un trazo de pluma y vuelve el cuadro 0. | el anillo + cerrarse | detalle de la regla, quieto | sin texto nuevo; empalme de 6–10 cuadros con el cuadro 0 |

Cada beat tiene un sustantivo y un verbo visibles. Ningún plano lleva más de 2 rótulos. Ulloa nunca aparece tras rejas: la
puerta de 04–05 es la de los inspectores.

## Prueba de la puerta V1 (medida en los PNG, luma 0–255)

| | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | **10** | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| gris medio | 163 | 137 | 180 | 156 | 152 | 138 | 132 | 107 | 82 | **23** | 39 | 39 |
| tinta (< 120), % | 36 | 41 | 13 | 40 | 42 | 56 | 32 | 36 | 88 | **99** | 99 | 99 |
| casi negro (< 30), % | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | **95** | 0 | 0 |

- **El golpe es el cuadro más oscuro** (medido): gris 23, contra 39 del siguiente. Es el único con casi negro (#15120F), que
  ocupa el 95 % del cuadro.
- **El golpe es el más grande** (observado en la geometría): la pila sale por arriba del cuadro, así que mide más del 100 % del
  alto seguro, y Ulloa baja a 250 px (13 % del alto). En 01 ocupaba 760 px (40 %).
- **Progresiones:** el fondo pasa de papel (216) a sombra (90) en 09 y a casi negro en 10. El espacio de Ulloa baja de 40 % en
  01 a 22 % en 07, 19 % en 09 y 13 % en 10. La tinta cubre del 13 % al 56 % antes del golpe, frente al 1–5 % de S06 v3.
- **Contra lo que rechazó Karma:**
  - la paleta es la de la hoja de tinta aprobada, sin verde;
  - cada cuadro tiene masas de valor, no contornos;
  - el golpe es el cuadro más oscuro y no el más pálido;
  - el rojo solo aparece en los hilos de la red (culpa), sobre papel o luz.

## Propuestas que decide Dirección

1. **Casi negro = #15120F** (gris ≈ 18). El golpe lleva ese fondo y la pila en tinta todavía más baja, con aristas de 3 px.
   Después del silencio, 11–12 suben un valor, a tinta (#2A231C), con la pila como sombra apenas visible y la regla en luz. Así
   el golpe queda como el único cuadro casi negro, y el ancla vuelve «en claro sobre lo oscuro», como pide el árbitro.
2. **La flecha de acusación (08) va en tinta, no en rojo.** El rojo queda en la red: si la flecha fuera roja, la imagen diría
   que Ulloa era culpable.
3. **04–05 son un mismo encuadre en dos tiempos** (concepto «la misma puerta»), como pide Animación: «la misma puerta dos veces».

## Lo que falta o no se ve bien (observado)

- En grises, el hilo rojo de 07 se pierde contra la silueta oscura del juez: el rojo (93) cae en el valor de la sombra. En el
  animatic, el hilo tiene que pasar sobre la escalera clara y no sobre la figura.
- La figura de Ulloa es un boceto: el brazo se lee a veces como una banda sobre la casaca y no tiene rostro. Para el arte final
  falta la figura de tinta, con su silueta auditada (estándar de `S06v3_svg.md`).
- 11 y 12 se diferencian solo en el anillo: son el mismo plano antes y después del trazo de pluma de 0,4 s.
- No se corrieron `rejilla_cuadros.py` ni `composicion_comprueba.py`, porque asumen 1920 × 1080. La zona segura se comprobó a
  ojo con la guía punteada de cada SVG.
