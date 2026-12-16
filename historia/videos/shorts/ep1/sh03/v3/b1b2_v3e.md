# sh03 v3e · bloques 1 y 2 (0–30 s): montaje de planos cercanos

Versión que reemplaza la v3d en los cuadros 0–899 de `animatic-sh03-v3`, por la decisión de Karma: un montaje de planos
cercanos con cortes duros en lugar de un mundo con cámara. Lo que sigue a partir del cuadro 900 no se tocó.

- Guion de planos y motivo de cada corte: [`b1b2_v3e_planos.md`](b1b2_v3e_planos.md).
- Código: `src/shorts/animatic/sh03v3/planos/` (`tiempos.ts`: planos y beats · `fondos.tsx`: plaza, salón y pueblo ·
  `PlanosB1B2.tsx`: los doce planos y su sonido). `ArbolSh03.tsx` los dibuja cuando el cuadro es menor que 900.
- Render: `out/shorts/ep1/ep1_sh03_v3e_b1b2.mp4` (no está en git). Son 900 cuadros a 540 × 960 y 30 fps, 30,016 s
  (ffprobe). El render tardó 39 s en la máquina de la sesión (`date +%s`).
- Hojas: [`b1b2_v3e_contactos.jpg`](b1b2_v3e_contactos.jpg) (un cuadro por segundo),
  [`b1b2_v3e_contactos_gris.jpg`](b1b2_v3e_contactos_gris.jpg) y [`b1b2_v3e_cortes.jpg`](b1b2_v3e_cortes.jpg) (el
  último cuadro y el primero de cada corte).

Etiquetas: **medido** (instrumento con registro), **observado** (lo vio el agente) e **inferido**.

## Qué cambió en cada falla de la v3d

| Falla de la v3d | Qué se hizo | Cómo quedó |
|---|---|---|
| 1. Figuras chicas y mitad inferior vacía entre los 7 y los 25 s | Cada idea tiene su plano cercano: comerciante a escala 1,5–2,3, sitial a 1,7–3,4, funcionarios en tríptico, corregidor a 1,5 | **Medido** con `soloFiguras` (fondos en blanco, píxel de figura u objeto si su luminancia es < 243). En los planos cercanos, las figuras ocupan del 17 al 30 % del cuadro y del 16 al 44 % de la mitad inferior. En P2 ocupan el 72 %. Los planos generales P7 y P10 quedan bajos a propósito (10 % y 2 %) |
| 2. De 10 a 23 s el cuadro casi no cambiaba | 12 planos con corte duro. Ningún plano dura más de 4,5 s y ningún cambio de imagen tarda más de 3 s | **Medido**: duraciones de 2,40 · 2,07 · 1,80 · 2,53 · 1,73 · 2,50 · 3,30 · 1,80 · 2,80 · 4,50 · 2,73 · 1,83 s, sin tres seguidas dentro de ±10 %. El tramo quieto más largo (diferencia media entre cuadros < 0,05) dura 64 cuadros (2,1 s) y está en P9, de 23,3 a 25,4 s, después de la segunda ficha. El tramo más largo con cambio leve (< 0,3) dura 81 cuadros y es P10, donde solo se dibujan líneas finas |
| 3. El precio no era el primer pico de actividad: lo eran los movimientos de cámara M1 a M3 | P2 es un plano de detalle. La mano entra en arco (`pesado`) y la etiqueta «250 000 pesos» cae (`tenso`) y golpea el cojín en el cuadro 150 (`impacto` 0,035, con el sonido `golpe`). Después la bolsa se vuelca y 12 monedas caen (`tenso`, cada vez más seguidas) y la bolsa vuelve vacía. Para que el precio no tuviera competencia, el zoom del mapa bajó de ×2,1 a ×1,4 (`MAPA.zoom`, que solo usa el mapa) y el gesto de «paga» en P1 quedó en 0,7 de la pose | **Medido** (diferencia media entre cuadros a 270 × 480, sin los cuadros de corte). Por plano, P2 tiene la actividad más alta (3,85), contra P1 (2,42) y P0 (2,01). Por ventanas de 0,5 s, las dos más activas son de P2 (cuadro 150 con 5,18 y cuadro 135 con 4,63). Siguen el gesto de P1 (4,39) y el zoom del mapa (4,07) |
| 4. A los 27–29 s el sitial salía cortado arriba, la bolsa conservaba las monedas después de pagar y la bolsa sonaba vacía | Los planos 27–29 s son ahora P10 (provincias) y P11 (corregidor), sin sitial. La bolsa vacía se pinta con `abre` 0 y `lleno` 0, cerrada y aplastada con arrugas (en P2, desde el cuadro 170, y en P4). El sonido de la bolsa suena solo cuando se mueve llena: al volcarse en P2 (c 152) y, bajo, cuando suben las talegas en P6 (c 433). Se quitó el `saco` de «pesos» | **Observado** en los cuadros 187, 301 y 451 a tamaño real. El único corte intencional en el borde de arriba es la muralla de Lima en P10 («venimos de arriba») |

Lo que aparecía cortado sin querer y se corrigió en la segunda vuelta (**observado**): la talega levantada del tríptico
de arriba se salía por el borde superior y la del medio tocaba su separador. Los funcionarios bajaron 80 px en su panel.

## Mediciones

**Palabra e imagen** (por construcción: cada beat de `tiempos.ts` es el segundo de la palabra en `voz/palabras.json`):

| Palabra | Voz (s) | Imagen | Desfase |
|---|---|---|---|
| comerciante | 3,32 | entra el comerciante (aguada desde 3,20) y su rótulo | 0 |
| paga | 3,96 | empieza a tender la bolsa | −0,07 s |
| 250 | 4,50 | entra la mano con la bolsa (corte a P2 en 4,47) | −0,03 s |
| pesos | 5,54 | la etiqueta ya está asentada (golpe en 5,00) y caen las monedas (5,13–5,80) | la etiqueta se adelanta a «pesos» para golpear en el «000» (5,26) |
| virrey | 6,30 | se enciende el sitial y su rótulo | 0 |
| lógica | 8,84 | rótulo «inversión» con su hilo a la bolsa vacía | 0 |
| esperaba / recuperar / más | 10,60 / 11,06 / 12,50 | pose de espera · baja la bolsa punteada · la bolsa crece ×1,8 | 0 |
| cobrándoles / funcionarios / abajo | 13,04 / 13,82 / 14,44 | corte al tríptico · entran los funcionarios · suben las talegas y la plata | 0 |
| Arriba / Lima | 16,34 / 17,20 | corte a Lima con la flecha de plata · rótulo «Lima» | 0 |
| virrey / rey / España | 18,10 / 19,68 / 19,92 | rótulo «virrey» · baja la corona · rótulo «rey de España» | 0 |
| cargo / más | 21,24 / 22,94 | ficha 1 (21,30) · ficha 2 | +0,06 s / 0 |
| Debajo / provincia | 25,42 / 26,76 | corte a las provincias con la línea de mando · contornos | 0 |
| corregidor | 28,16 | corte al corregidor y su rótulo | 0 |

**Rótulos** (**medido** en el código y **observado** en las hojas). Nunca entran dos a la vez y como mucho hay dos
encendidos (P8: «virrey» y «rey de España»; P9: las dos fichas). La etiqueta del precio sigue en el cojín como objeto.
Todos se leen a 17 caracteres por segundo con tiempo de sobra: el más justo, «Premio del rey / Castelldosrius, 1702»
(35 caracteres, 2,06 s), queda 2,49 s en pantalla. «Lima» e «inversión» se agregaron a `ROTULOS2` y a
`personajes2/rotulos.md` con su origen. También se quitó de esa tabla un error de Node que había quedado pegado.

**Contraste** (**medido**, WCAG). Tinta sobre la tarjeta luz da 12,8:1. La segunda línea en sombra sobre luz da 5,7:1. La
tarjeta luz contra el fondo ocre da 1,9:1, pero la tarjeta lleva borde de tinta.

**Fondos y su porqué**: están en la tabla de `b1b2_v3e_planos.md`. Son la plaza con el palacio para el comerciante, el
salón oscuro para el sitial, el pueblo con su camino para los funcionarios y el corregidor, y Lima y el mapa para situar.

## Lo que no convence (para Karma)

- **El corte 899 → 900 salta de escala**. P11 es un plano medio del corregidor y en el cuadro 900 el corregidor vuelve
  chico, dentro del mundo de la v3d. Su rótulo queda en el mismo lugar (572, 801), pero el cambio de tamaño se nota.
  Además, en el 900 el sitial sale cortado arriba. Las dos cosas quedan fuera de mi tramo (**observado**).
- **El margen del pico es corto**: 5,18 contra 4,39 del gesto anterior (**medido**). El gesto de P1 es la preparación del
  mismo pago, así que el tramo 3,9–6,2 s se lee como una sola acción (**inferido**). Si se quiere más distancia, el
  siguiente paso es quitar el gesto de P1 y dejarlo todo a la mano de P2.
- **P9 dura 4,5 s y termina quieto** (2,1 s sin cambio). Es el respiro después de la ráfaga, pero a la voz le queda
  «de más de una forma» y una pausa: puede sentirse larga.
- **La anatomía de la mano de P2 es tosca**. Se vuelca con un giro de muñeca de 118° y la manga queda fija. En
  movimiento pasa, pero no en pausa (**observado**).
- **La bolsa punteada de P5** (lo que espera recuperar) está apagada y no punteada: se lee como una bolsa más y no como una
  expectativa (**observado**).
- **P7 (Lima) y P10 (provincias) casi no se mueven**: 0,04 y 0,02 de actividad. Son los planos generales para situar.
  En P10 la línea de mando es fina y apenas se ve en la hoja a un tercio del tamaño (**observado**).
- **Sonido**: no se escuchó la mezcla. Los efectos están en los cuadros que dice el guion de planos, con volúmenes bajos y
  sin medir LUFS.
