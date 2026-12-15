# sh03 v3e · bloques 5 y 6 (60–90 s) y arreglos de 0–60 s

Los cuadros 1800–2699 de `animatic-sh03-v3` pasan del mundo de la v3d a un montaje de planos cercanos con cortes duros,
como 0–60 s. Desde 2700 sigue el mundo de la v3d, sin tocar. Además se corrigió lo que Karma pidió de 0–60 s.

- Guion de planos, fondos y motivo de cada corte: [`b5b6_v3e_planos.md`](b5b6_v3e_planos.md).
- Código: `src/shorts/animatic/sh03v3/planos/PlanosB5B6.tsx` (R1–R13, `PLANOS56`, `BR`, `SonidoB5B6`). `tiempos.ts`:
  `FIN_B4 = 1800` y `FIN_PLANOS = 2700`. `ArbolSh03.tsx` dibuja `PlanosB5B6` de 1800 a 2699. Los arreglos están en
  `PlanosB3B4.tsx`.
- Rótulos nuevos, con fuente, en `ROTULOS2` y `personajes2/rotulos.md`: «en venta desde 1678» y «criollos ricos», los dos de
  Quiroz p. 70 («La venta de cargos se extendió para incluir al de corregidor en 1678 […] vendidos mayormente a criollos
  acaudalados»). «criollos ricos» es una paráfrasis y va sin comillas.
- Render: `out/shorts/ep1/ep1_sh03_v3e_b1b6.mp4` (no está en git). Son 2700 cuadros a 540 × 960 y 30 fps, 90,005 s según
  ffprobe. Hubo tres renders completos, medidos con `date +%s`: 131 s, 158 s y 175 s (el último es el entregado).
- Hojas:
  - [`b5b6_v3e_contactos.jpg`](b5b6_v3e_contactos.jpg) y su versión [`_gris`](b5b6_v3e_contactos_gris.jpg): un cuadro por
    segundo de 60 a 90 s.
  - [`b1b6_v3e_cortes.jpg`](b1b6_v3e_cortes.jpg): el primer cuadro, el del medio y el último de cada plano de 0–90 s.
  - [`arreglos_b1b4.jpg`](arreglos_b1b4.jpg): antes y después de cada arreglo. El «antes» sale del MP4 b1b4 anterior.

Etiquetas: **medido** (instrumento con registro), **observado** (lo vio el agente) e **inferido**.

## Arreglos de 0–60 s

| Pedido | Qué se hizo | Medida |
|---|---|---|
| A1 · 35–37 s: Q4 casi vacío | La fila de siete está desde el primer cuadro de Q4, como siluetas punteadas. En «indio» cada silueta se llena con su persona. El rótulo sigue en «indio» | **Observado** (c 1066 en `arreglos_b1b4.jpg`): la mitad de abajo ya no está vacía. **Medido**: Q4 sigue con 52 cuadros (1,73 s) sin cambio visible (diferencia < 0,05) entre «abajo» e «indio». La imagen está completa, pero quieta |
| A2 · Q8: la mano parecía guante o cepillo | La recibe la palma del corregidor, hecha con la mano del elenco (`mano` abierta, dedos simplificados), con manga negra y puño de camisa claro. El que paga sostiene la chuspa por el fondo y la vuelca. Las monedas se apilan en la palma, que cede con cada una y se cierra en la pausa después de «año» | **Observado** a tamaño real y en la hoja a 200 px de ancho: se lee como mano. Q8 sigue siendo el pico de 30–60 s: **medido**, actividad media 1,12 y pico 9,36 |
| A3 · Q13: la rama casi no se movía | Q13 se partió en Q13 (1691–1727, 1,20 s: el camino entero con el flujo de puntos que sube) y Q13b (1727–1800, 2,43 s): un detalle de la cinta. En «alguien» se abre una rama que sale del cuadro, y en «quedaba» la cinta de arriba se adelgaza y su flujo se ralea | **Medido**: Q13b tiene actividad media 0,39 y ningún cuadro quieto (antes, 0,03 en 3,6 s). Q13 dura 1,20 s y queda casi quieto (0,05), pero es corto |
| A4 · a los 60 s entraban tres textos a la vez | 1800 ahora es R1 y no entra ningún texto. En 0–90 s nunca entran más de un rótulo nuevo a la vez, y el máximo de rótulos encendidos es dos (R12) | **Observado** en el código y en las hojas |
| A5 · las monedas caían sobre «cuatro» | Las monedas caen sin sonido. Hay dos tintineos de `17-monedas-bolsa-b`, recortados a un solo golpe: uno en el hueco entre «cuatro» y «a» (45,38–45,46 s) y otro en el silencio después de «año» (46,87 s), cuando la palma se cierra | **Medido** en la onda de la voz (envolvente): «CUA» va de 44,94 a 45,14 s y «tro» de 45,20 a 45,38 s. El primer golpe cae en 45,37 s, después de la sílaba tónica. No se escuchó con oídos |
| Q2 · la punta de la vara salía de cuadro en el golpe | El plano se abrió un poco (escala 2,0 → 1,62) y el pomo queda dentro del cuadro todo el golpe | **No resuelto del todo** (**observado**): la punta de abajo sigue fuera de cuadro. Para que se vea el contacto con el suelo haría falta un plano entero, y Q2 dejaría de ser un plano medio |

## Bloques 5 y 6: mediciones

**Duraciones** (**medido**): R1 3,23 · R2 2,13 · R3 2,20 · R4 1,20 · R5 2,47 · R6 1,87 · R7 1,27 · R8 2,17 · R9 3,33 ·
R10 3,00 · R11 1,87 · R12 3,53 · R13 1,73 s. En 0–90 s no hay tres planos seguidos dentro de ± 10 % (comprobado con un script
sobre los 40 planos).

**Actividad por plano.** Es la diferencia media entre cuadros consecutivos, en una escala de grises a 135 × 240 sacada del MP4.
No es comparable 1 a 1 con las cifras de b3b4, que se midieron sobre PNG (**medido**).

| Plano | Media | Pico | Plano | Media | Pico |
|---|---|---|---|---|---|
| R1 | 0,56 | 4,41 | R8 | 0,06 | 0,24 |
| R2 | 0,08 | 0,34 | R9 | 0,07 | 0,71 |
| R3 | **0,006** | 0,07 | R10 | 0,35 | 4,90 |
| R4 | 0,02 | 0,27 | **R11** | **0,97** | 5,11 |
| R5 | 0,42 | 2,96 | R12 | 0,09 | 1,97 |
| R6 | 0,23 | 7,53 | R13 | 0,36 | 5,43 |
| R7 | 0,17 | 0,56 | | | |

**El pico de 60–90 s es R11**, «Eran los menores de dieciocho» (**medido**): tiene la actividad media más alta del tramo
(0,97). R11 rima con Q8, el pico de 30–60 s. El dato fuerte del tramo es que el corregidor cobraba a quienes la ley eximía, y
R11 lo muestra con la misma palma de Q8 y otra chuspa, más chica.

**Tramo más largo sin cambio visible** (diferencia < 0,05) en 0–90 s: 52 cuadros (1,73 s), y hay dos con ese largo, en P11
(desde 855) y en Q4. En 60–90 s el más largo es R10, con 49 cuadros (**medido**). En el primer render, R1 estaba quieto 68
cuadros (2,27 s) antes de «vendía». Se arregló así: en «corregidor» el corregidor levanta un poco la vara y la baja (ahora
son 18 cuadros quieto como máximo). El tramo más largo con cambio leve (< 0,3) sigue siendo P10, con 81 cuadros (2,7 s).

**Palabra → imagen** (cuadros, **medido** en el código contra `palabras.json` y la onda):

| Palabra | Imagen |
|---|---|
| «vendía» 1865 | la etiqueta cae, 1865–1878 |
| «1678» 1907 | se escribe a máquina, 1903–1933 |
| «vendía» 1979 | el hilo de la corona |
| «criollos» 2027 | el corte y el rótulo |
| «españoles» 2072 | la nave |
| «nacidos» 2090 | el criollo en la orilla |
| «compraba» 2150 | la cinta a la etiqueta |
| «recuperar» 2183 | la bolsa punteada, 2191 |
| «provincia» 2249 | las cintas, 2235–2250 |
| «cobraba» 2320 | las cintas de la fila |
| «incluso» 2331 | los exentos se llenan |
| «eximía» 2368 | sus cintas |
| «no» 2437 | el nudo |
| «menores» 2497 | el rótulo y las monedas |
| «mayores» 2542 | el rótulo, 2544 |
| «discapacidad» 2617 | la figura y el rótulo |
| «caciques» 2657 | la figura, 2651, y el rótulo, 2659 |

Todo cae dentro de ± 0,5 s.

**Rótulos**: en 60–90 s entran seis, uno por vez («en venta desde 1678», «criollos ricos», «menores de 18», «mayores de 55»,
«con discapacidad» y «cacique / jefe de su comunidad»). Como máximo hay dos encendidos a la vez (R12). Todos están en
`rotulos.md` como `listo`. El más largo es «en venta desde 1678», 19 caracteres: a 17 por segundo necesita 1,1 s, y queda a la
vista 2,7 s (R2 y R3) (**medido**).

**Ocupación de figuras** (`soloFiguras`, píxeles no blancos sobre el cuadro entero, a la mitad del plano, **medido**):

| Plano | % | Plano | % | Plano | % |
|---|---|---|---|---|---|
| R1 | 31 | R6 | 16 | R11 | 17 |
| R2 | 10 | R7 | 29 | R12 | 14 |
| R3 | 14 | R8 | 9 | R13 | 28 |
| R4 | 27 | R9 | 28 | | |
| R5 | 13 | R10 | 12 | | |

Los generales (R8) y los detalles (R2, R10) quedan bajos a propósito.

**Contraste**: los colores son los de 0–60 s (tinta sobre luz 12,8:1, sombra sobre luz 5,7:1, medidos en b1b2). En la hoja
gris (**observado**), lo negro es el corregidor, su manga y la nave, y lo claro son los que pagan. El cuadro con menos
contraste es R12, figuras claras sobre cielo claro, y se separan por el contorno de tinta.

**Respeto** (**observado**): exentos y tributarios están de pie y derechos, con el ceño preocupado. No hay llanto, cadenas,
armas ni cabezas gachas. Los tributarios tienen la altura de la fila (± 5 %) y el muchacho, 0,82 de la de un adulto.

## Sonido (0–90 s)

Medido con ffmpeg `ebur128=peak=true` (**medido**):

| Tramo | Sonoridad integrada | Pico verdadero | LRA |
|---|---|---|---|
| 0–90 s | −16,4 LUFS | −1,9 dBTP | 3,7 LU |
| 60–90 s | −16,1 LUFS | −5,3 dBTP | 3,2 LU |

Efectos nuevos (60–90 s), todos en huecos de la voz:

- la hoja cuando la etiqueta toca la vara (1878, después de «vendía»), a 0,16;
- el saco cuando la bolsa se vacía (2166), a 0,10;
- monedas en la pausa después de «provincia» (2268), a 0,16;
- en el hueco «dieciocho | los» (84,3 s; la voz calla de 84,27 a 84,57), a 0,20;
- en «cincuenta y cinco | los» (86,13 s; la voz calla de 86,07 a 86,47), a 0,16.

No se escuchó con oídos.

## Lo que no convence (para Karma)

- **La música se apaga en 87,3 s.** `nivelMusica` en `ArbolSh03` la baja a −60 dB entre los cuadros 2560 y 2620: la pista
  temporal dura 91 s. Desde 87 s el short no tiene música, y eso contradice «música continua». No se tocó, porque es la mezcla
  de todo el short (**medido** en el código).
- **El corte en 2700** a la v3d trae el mismo problema que antes había en 60 s: entran tres textos a la vez (**observado** en
  `remotion still` antes de este cambio). Queda fuera de este tramo.
- **R3 casi no se mueve** (0,006): lo único que cambia es un hilo fino que baja de la corona. Se lee, pero es el plano más
  quieto de 60–90 s.
- **R4 y R5 usan la figura del comerciante** (otra cara, más joven, mirando al revés) como «criollo rico». Rima con el
  comprador del virreinato, pero alguien podría leerlo como la misma persona (**inferido**).
- **La nave de R5 es un símbolo** («hijos de españoles»), no un dato. Lo que dice la frase es el lugar de nacimiento.
- **La palma del corregidor aparece en Q8**, 1,7 s antes de que la voz diga «El corregidor cobraba» (**inferido**, viene del
  arreglo A2). Además, «puño de la manga negro» se interpretó como manga negra con puño de camisa claro, el estilo del elenco.
- **Q4 y P11 siguen con 1,7 s quietos.**
- **Q2**: la punta de abajo de la vara sigue fuera de cuadro (ver arriba).
