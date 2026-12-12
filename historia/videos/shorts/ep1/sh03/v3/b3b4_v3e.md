# sh03 v3e · bloques 3 y 4 (30–60 s) y arreglos de 0–30 s

Los cuadros 907–1799 de `animatic-sh03-v3` pasan del mundo de la v3d a un montaje de planos cercanos con cortes duros,
igual que 0–30 s. Desde 1800 sigue el mundo de la v3d, sin tocar. Además se corrigió lo que Karma pidió de 0–30 s.

- Guion de planos, fondos, motivo de cada corte y revisión contra las reglas: [`b3b4_v3e_planos.md`](b3b4_v3e_planos.md).
- Código: `src/shorts/animatic/sh03v3/planos/PlanosB3B4.tsx` (Q1–Q13, sus tiempos `PLANOS34` y `BQ`, y `SonidoB3B4`).
  `ArbolSh03.tsx` dibuja `PlanosB1B2` hasta el cuadro 906 y `PlanosB3B4` de 907 a 1799. `tiempos.ts`: `FIN_B2 = 907` y
  `FIN_PLANOS = 1800`.
- Render: `out/shorts/ep1/ep1_sh03_v3e_b1b4.mp4` (no está en git). Son 1800 cuadros a 540 × 960 y 30 fps, 60,011 s
  (ffprobe). El render tardó 56 s y el segundo, después de los ajustes, 55 s (`date +%s`).
- Hojas: [`b3b4_v3e_contactos.jpg`](b3b4_v3e_contactos.jpg) y [`b3b4_v3e_contactos_gris.jpg`](b3b4_v3e_contactos_gris.jpg)
  (30–60 s, un cuadro por segundo) y [`b1b4_v3e_cortes.jpg`](b1b4_v3e_cortes.jpg) (el último y el primer cuadro de cada
  corte de 0–60 s; el MP4 termina en 1799, así que el cuadro 1800 se revisó aparte con `remotion still`).

Etiquetas: **medido** (instrumento con registro), **observado** (lo vio el agente) e **inferido**.

## Arreglos de 0–30 s (lo que pidió Karma)

| Pedido | Qué se hizo | Cómo quedó |
|---|---|---|
| El salto 899 → 900 | P11 dura hasta «del» (907) para que el corte no caiga dentro de «autoridad». En Q1 el corregidor se ve de cuerpo entero con su pueblo y el rótulo «corregidor» se queda en el mismo sitio (572, 801) | **Observado** en la hoja de cortes: la cabeza pasa de (339, 872) a (336, 843) y el rótulo no se mueve. Ya no hay salto al mundo de la v3d, que ahora empieza en 1800 |
| P9 duraba 4,5 s y quedaba quieto 2,1 s | P9 termina en «forma» (714). P9b (714–763) muestra las dos fichas de cerca (× 1,45); cada una se mece al clavarse (1,6°, `asienta`) | **Medido**: P9 dura 2,87 s y P9b 1,63 s. Ya no está en P9: el tramo quieto más largo de 0–30 s (diferencia < 0,05) dura ahora 51 cuadros (1,7 s), contra 64, y está en P11 (desde el cuadro 856) |
| P7 (Lima) y P10 (pueblos) casi no se movían | P7: la plata baja por los tres ramales a la horqueta, sube por la puerta y las ventanas del palacio se encienden cuando llega. P10: el mando baja por el tronco y se abre en tres ramas, una por provincia; cada contorno se traza cuando llega su rama y deja un punto de tinta | **Medido**: la actividad media de P7 es 0,075 y la de P10 0,038. Antes eran 0,04 y 0,02, pero esa medida se hizo sobre PNG y esta sobre el MP4, así que la comparación es aproximada. Siguen siendo los planos más quietos, porque lo que se mueve son líneas finas |
| La mano del precio (P2) era tosca | El puño del elenco (`agarra`, con nudillos, dedos y pulgar) toma la bolsa por el cuello y la vuelca. El antebrazo, con su manga y el puño de la camisa, acompaña el giro: la muñeca dobla 53° como máximo, contra 118° antes | **Observado** a tamaño real (cuadros 160 y 175). P2 sigue siendo el pico de 0–30 s: **medido**, actividad 3,90 por plano y ventana más activa en el cuadro 150 (5,14) |
| La bolsa esperada de P5, punteada | Solo el contorno, con trazo discontinuo de tinta y un velo de luz al 22 % | **Observado** en el cuadro 380 |
| No quitar el gesto del comerciante antes del precio | Se dejó como estaba (k ≤ 0,7) | — |

## Bloques 3 y 4: mediciones

**Duraciones** (**medido**): Q1 1,60 · Q2 2,13 · Q3 1,50 · Q4 3,60 · Q5 2,80 · Q6 1,17 · Q7 1,73 · Q8 2,60 · Q9 2,10 · Q10 1,77 ·
Q11 2,50 · Q12 2,63 · Q13 3,63 s. No hay tres seguidas dentro de ± 10 %.

**Actividad por plano** (**medido**: diferencia media entre cuadros a 270 × 480 en gris, sobre el MP4, sin contar los
cuadros de corte):

| Plano | Media | Pico | Plano | Media | Pico |
|---|---|---|---|---|---|
| Q1 | 0,025 | 0,12 | Q8 | **1,442** | **13,55** |
| Q2 | 0,926 | 10,17 | Q9 | 0,077 | 0,62 |
| Q3 | 0,023 | 0,11 | Q10 | 0,097 | 0,32 |
| Q4 | 0,126 | 1,00 | Q11 | 0,039 | 0,32 |
| Q5 | 0,058 | 0,49 | Q12 | 0,676 | 1,08 |
| Q6 | 1,081 | 2,09 | Q13 | 0,029 | 0,22 |
| Q7 | 0,049 | 0,20 | | | |

**El pico de 30–60 s es Q8**, «de cuatro a nueve pesos al año» (**medido**). Tiene la media por plano más alta (1,44, contra
1,08 de Q6) y el pico más alto (13,55). En ventanas de 0,5 s, la más activa empieza en el cuadro 1335 y su actividad viene
del vuelco de la chuspa (1344–1349): 4,16. Le sigue el golpe de la vara en Q2 (cuadro 990, 2,17). Q8 rima con P2, el pico de
0–30 s: allí el comerciante vacía la bolsa sobre el sitial y aquí el de abajo vacía su chuspa en la propia mano.

**El rango «4 a 9»** (decisión de fidelidad): caen cuatro monedas llenas en «cuatro» (llegan de 1357 a 1366) y cinco
punteadas en «nueve» (de 1373 a 1385). Es un tope posible, no nueve monedas, y lo punteado es lo posible, como la bolsa
esperada de P5. En Q9 la pila del cuenco sale de `monedas` del elenco y ahí ya no se distinguen llenas y punteadas
(**observado**).

**Tramos sin cambio** (**medido**). El tramo quieto más largo de 30–60 s (diferencia < 0,05) dura 52 cuadros (1,7 s) y va de
1065 a 1117, en Q4: la línea del suelo se traza tan despacio (`solemne`, 24 cuadros) que casi no suma diferencia, y la fila
entra en 1115. El tramo más largo con cambio leve (< 0,3) dura 108 cuadros (3,6 s) y es Q13 entero, donde solo cambian
líneas finas: la rama que se despega en «alguien» y la cinta que se adelgaza. Ese tramo pasa de 3 s con esta vara; con la
de < 0,05 ningún tramo llega a 2 s.

**Palabra e imagen** (por construcción: cada beat de `BQ` es el cuadro de la palabra en `voz/palabras.json`; desfase ≤ 0,17 s):

| Palabra (s) | Imagen |
|---|---|
| del 30,22 | corte a Q1 |
| rey 30,46 | la coronita baja a la perilla de la vara |
| provincia 30,90 | el contorno de la provincia se traza |
| Hacía 31,82 · juez 32,32 | corte a Q2 · rótulo «corregidor / juez y autoridad del rey» |
| castigaba 32,96 | la vara se levanta y golpea (golpe en 33,17 s) |
| podía 33,98 · desterrar 34,34 | corte a Q3 · los puntos salen de la provincia a una punta hueca, afuera |
| Y abajo 35,46 · 35,56 | corte a Q4 · la línea del suelo de la fila |
| indio 37,18 | entran los siete tributarios (37,17–38,03) y su rótulo (37,33) |
| tributo 39,06 | corte a Q5 · la cinta sale de la chuspa y sube |
| rey 40,70 | la coronita al final de la cinta |
| indios 41,86 | corte al chullo de cerca (Q6) |
| vencido 43,04 | corte a los pies · se trazan los surcos |
| de 44,78 · cuatro 45,32 | corte a las manos · se vuelca la chuspa · rótulo «4 a 9 pesos al año» (45,33) · cuatro monedas |
| nueve 45,68 | las cinco punteadas |
| El corregidor 47,38 · cobraba 48,10 | corte a Q9 · la cinta va del cuenco a su palma y la pila se vacía |
| y 49,38 · plata 49,74 | corte a Q10 · la plata sube por el camino |
| cajas 51,22 | corte a Q11 · la cinta entra al arca · rótulo «cajas reales» (51,33) |
| rey 53,08 | se enciende la coronita del arca |
| e 53,72 · anotada 54,00 | corte a Q12 · la pluma escribe |
| Pero 56,36 | corte a Q13 |
| alguien 57,66 · quedaba 58,14 | se despega la rama · la cinta de arriba se adelgaza |

**Rótulos** (**medido** en el código y **observado** en las hojas). En 30–60 s nunca hay más de uno encendido ni entra más de
uno a la vez. Lectura a 17 caracteres por segundo: «corregidor / juez y autoridad del rey» necesita 2,1 s y está 3,1 s;
«indio tributario», 1,0 s y está 1,7 s; «4 a 9 pesos al año», 1,1 s y está 2,0 s; «cajas reales», 1,0 s y está 2,4 s. Hay dos
nuevos en `ROTULOS2` y en `personajes2/rotulos.md`, con su fuente: «4 a 9 pesos al año» (Q pp. 67-68; guion_apertura §8.2) y
«cajas reales» (Q p. 68; Seminario 2016, f. 81). El chullo no lleva rótulo.

**Ocupación de figuras y objetos** (**medido** con `soloFiguras`: fondos en blanco, píxel con luminancia < 243; un cuadro por
plano, cuadro entero y mitad inferior): Q1 10 % / 13 % · Q2 34 / 45 · Q3 13 / 14 · Q4 24 / 28 · Q5 25 / 34 · Q6 46 / 73 ·
Q7 59 / 27 · Q8 18 / 19 · Q9 47 / 67 · Q10 4 / 2 · Q11 17 / 29 · Q12 37 / 48 · Q13 4 / 4. Los generales (Q1, Q3, Q10 y
Q13) quedan bajos a propósito, como P7 y P10.

**Contraste** (WCAG): se usan los mismos colores que en 0–30 s. Tinta sobre luz da 12,8:1 y sombra sobre luz, 5,7:1
(**medido** en b1b2). El arca y el corregidor van en tinta y los tributarios en luz (**observado**).

**Respeto a la fila** (**observado** a tamaño real, cuadro 1150): los siete están de pie y derechos, tienen caras y edades
distintas y el ceño preocupado. No hay llanto, cadenas, armas ni cabezas gachas, y «vencido» lo dicen los surcos.

## Sonido (0–60 s)

La mezcla es voz, música y efectos. Medida en el MP4 con ffmpeg `ebur128=peak=true` (**medido**):

- Sonoridad integrada: **−16,5 LUFS**. La meta de la voz es −16; la mezcla entera queda 0,5 LU por debajo.
- Pico verdadero: **−1,9 dBTP**, dentro del límite de −1.
- Rango de sonoridad (LRA): 3,8 LU.

Efectos nuevos y su volumen: el golpe de la vara (0,22), las monedas al caer en la mano (bajadas de 0,28 a 0,16), un roce de
monedas al cobrar (0,18) y la pluma (bajada de 0,25 a 0,10).

La sonoridad momentánea en el instante de cada efecto es la misma que en la voz de antes: −14,3 contra −14,4 en el golpe, y
−13,5 contra −12,8 al cobrar (**medido**). En la pluma, el máximo de −12,2 LUFS no cambió al bajarla de 0,25 a 0,10. Por eso
ese máximo es la voz en «anotada» y no el efecto (**inferido**).

No se escuchó la mezcla con oídos, y las monedas de Q8 caen durante «cuatro» (**observado** en el código). Hay que escuchar
si se entiende la cifra.

## Lo que no convence (para Karma)

- **Los generales casi no se mueven**. Q1, Q3, Q11 y Q13 tienen una actividad de 0,02 a 0,04, porque lo que cambia son líneas
  y piezas chicas (la coronita, el contorno, los puntos, la rama). En Q13 los 3,6 s pasan la vara de cambio leve (< 0,3).
- **El corte 1799 → 1800** lleva a la v3d, que no se tocó. Son las siluetas viejas de la fila y entran tres textos a la vez
  («corregidor / juez…», «tributo», «4 a 9 pesos al año»), por encima del tope de dos nuevos. Las dos cosas quedan fuera de
  este tramo (**observado**, cuadro 1800).
- **El puño de Q8**: la chuspa volcada con sus flecos se lee como chuspa, pero el antebrazo es una cápsula larga y lisa que
  cruza el cuadro en diagonal. Funciona en movimiento y en pausa se ve simple (**observado**).
- **Q2**: el golpe de la vara se nota más en el número (pico 10,17) que en la imagen. La punta queda fuera de cuadro, así
  que se ve la vara que se inclina y el cuerpo que acusa el golpe, no el contacto con el suelo (**observado**).
- **Q4 empieza con 1,7 s de cuadro medio vacío**: arriba está el corregidor y abajo la línea que se traza, y la fila entra
  recién en «indio». Es la regla 18 (nada antes de que la voz lo diga), pero la mitad de abajo queda sin figuras ese rato.
- **Sin efecto de «brillo continuo»** para la plata que sube: no hay uno adecuado en `sfx/`. Q10 y Q13 van sin efecto.
