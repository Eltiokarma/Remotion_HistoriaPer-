# sh03 v3e · bloques 7 y 8 (cuadros 2700–3599, 90–120 s) · informe

Tramo construido en paralelo con los de 9–10 y 11–12. Código: `src/shorts/animatic/sh03v3/planos/PlanosB7B8.tsx`
(`PlanosB7B8`, `SonidoB7B8`); guion de planos: `b7b8_v3e_planos.md`. En `ArbolSh03.tsx` solo hay cuatro líneas marcadas
`// B7B8`. Un rótulo nuevo al final de `ROTULOS2` y de `personajes2/rotulos.md`.

Etiquetas: **medido** (instrumento), **observado** (lo vi en los cuadros a tamaño real), **inferido**, **desconocido**.

Máquina: contenedor de la sesión en la nube (no la laptop de Gerson); los tiempos no se trasladan.

## 1. Lo que cuenta el tramo

Voz: «…la comunidad. Al que no podía pagar, se lo sacaban igual, con amenazas o fuerza. A fines de la década de 1720, con el
virrey Castelfuerte, un militar estricto, se volvió a contar a los indios. Ese recuento se llamaba revisita y servía para
saber cuántos debían pagar. Y la revisita descubrió el truco: con caciques y curas, los corregidores llevaban dos cuentas.
En una anotaban a los…».

Quince planos (R1–R15), uno por idea, corte seco. El pico es **R11** («la revisita descubrió el truco»: el libro se abre y
el padrón sale del cuadro).

## 2. Duraciones (medido, del código; MP4 con ffprobe: 900 cuadros, 30,016 s, 540×960)

| Plano | Cuadros | s | Qué se ve |
|---|---|---|---|
| R1 | 2700–2736 | 1,23 | corregidor arriba; las cintas de los exentos suben a su mano |
| R2 | 2737–2784 | 1,60 | el tributario abre las manos vacías («no podía pagar») |
| R3 | 2785–2849 | 2,17 | corregidor y tributario en el pueblo; cobra → amenaza, sombra de la vara |
| R4 | 2850–2905 | 1,87 | la punta de la vara toca el suelo en «fuerza»; la cinta punteada se llena y sale |
| R5 | 2906–2990 | 2,83 | regla desde 1696; llave sobre 1725-1730; rótulo «fines de la década / de 1720» |
| R6 | 2991–3042 | 1,73 | Castelfuerte en plano medio, rótulo con nombre y 1724-1736 |
| R7 | 3043–3106 | 2,13 | primer plano, se escribe «· militar estricto» |
| R8 | 3107–3156 | 1,67 | fila de once; el padrón se desenrolla; un punto sobre cada cabeza |
| R9 | 3157–3234 | 2,60 | el padrón de cerca, la pluma; rótulo «revisita / recuento de indios» |
| R10 | 3235–3323 | 2,97 | la fila otra vez: siete rayas bajo los que pagan (cuántos), se engruesan (pagar) |
| R11 | 3324–3397 | 2,47 | **pico**: el libro se abre, el padrón se va |
| R12 | 3398–3457 | 2,00 | cacique y cura tras la mesa, punteadas hacia el libro |
| R13 | 3458–3497 | 1,33 | el corregidor; el libro se le acerca por la mesa |
| R14 | 3498–3564 | 2,23 | el libro desde arriba: dos columnas («dos cuentas») |
| R15 | 3565–3599 | 1,17 | la página izquierda; la pluma escribe |

- Máx/mín de vecinos: ningún trío consecutivo dentro de ±10 % (medido sobre la tabla). Todos los cambios de plano ≤ 3 s.
- Plano más largo: R10 (2,97 s), justo antes del pico; R5 (2,83 s) es el respiro de la fecha.

## 3. Actividad y pico (medido)

Método de `b3b4_v3e.md`: diferencia media absoluta entre cuadros consecutivos, gris a 270×480, sin los cuadros de corte.

| Plano | media | máx | Plano | media | máx |
|---|---|---|---|---|---|
| R1 | 0,149 | 0,52 | R9 | 0,194 | 0,87 |
| R2 | 0,967 | 5,26 | R10 | 0,008 | 0,14 |
| R3 | 0,287 | 2,86 | **R11** | **1,169** | **10,57** |
| R4 | 0,150 | 0,93 | R12 | 0,283 | 7,11 |
| R5 | 0,071 | 0,64 | R13 | 0,957 | 6,33 |
| R6 | 0,515 | 6,92 | R14 | 0,009 | 0,09 |
| R7 | 0,362 | 3,95 | R15 | 0,564 | 1,14 |
| R8 | 0,141 | 0,61 | | | |

- Ventanas de 0,5 s más activas: 3345 (3,16, R11), 3360 (2,53, R11), 3480 (2,38, R13), 2745 (2,34, R2). **El pico es R11.**
  En la vuelta 2 no lo era: R2 (el gesto de las manos, figura a escala 2,0 en 12 cuadros) daba 3,44 en 2745. Se bajó R2 a
  escala 1,7 y el gesto a 20 cuadros `pesado` (el gesto de no poder se lee mejor lento, inferido).
- Tramo más largo sin cambio: **2,13 s** bajo 0,05 (desde 3236, inicio de R10, hasta las rayas en «cuántos», 3269 + 3 por
  raya) y 2,93 s bajo 0,3. Ninguno pasa de 3 s.
- R10 y R14 son planos casi quietos (0,008 y 0,009): el cambio es chico (rayas y columnas a trazo). Observado: se ven a
  tamaño real; en la hoja a 180 px las columnas de R14 casi no se leen. Débil, ver §8.

## 4. Palabra → imagen (medido del código, voz de `palabras.json`)

| Palabra (cuadro) | Imagen | Desfase |
|---|---|---|
| comunidad 2701 | corte a R1, cintas que suben | 0 |
| no podía 2746 | manos vacías (R2) | 0 |
| sacaban 2785 | corte a R3, el corregidor cobra | 0 |
| amenazas 2824 | pose amenaza + sombra de la vara | 0 |
| fuerza 2863 | la vara toca el suelo, la cinta se llena | 0 |
| década 2926 | rótulo de la fecha | +4 (0,13 s) |
| Castelfuerte 3010 | rótulo con su nombre | +2 |
| militar 3047 | «· militar estricto» se escribe | 0 |
| contar 3107 | corte a R8, el padrón se desenrolla | 0 |
| indios 3127 | puntos sobre las cabezas, en cascada | 0 a +25 |
| revisita 3204 | rótulo «revisita» | 0 |
| cuántos 3269 | siete rayas | 0 a +18 |
| pagar 3299 | las rayas se engruesan | 0 |
| descubrió 3350 | el libro se abre (R11 entra en 3324, en «revisita») | 0 |
| caciques 3416 / curas 3437 | punteada desde cada uno al libro | +8 |
| corregidores 3463 | R13 (corte en «los», 3458) | −5 |
| dos 3498 / cuentas 3507 | primera y segunda columna | +1 |
| una 3570 / anotaban 3582 | la página izquierda; la pluma escribe | 0 / +2 |

Todos dentro de ±0,5 s salvo la cascada de puntos (hasta +0,83 s, a propósito: la cuenta se acelera).

## 5. Rótulos (medido)

| Rótulo | Caracteres | En pantalla | Necesita a 17 c/s | Fuente |
|---|---|---|---|---|
| fines de la década / de 1720 (nuevo) | 25 | 2930–2990 · 2,03 s | 1,47 s | Q p. 68, «a finales del decenio de 1720» |
| virrey Castelfuerte / 1724-1736 · militar estricto | 47 | 3012–3106 · 3,17 s | 2,76 s | Q p. 96 |
| revisita / recuento de indios | 26 | 3204–3323 · 4,0 s | 1,53 s | S f. 445 |

Nuevos a la vez: 1. Encendidos a la vez: 1. Cacique y cura van sin rótulo (plan §2.9: la voz los nombra y la figura los
distingue). La revisita se dice «durante el gobierno» de Castelfuerte, no por su orden: el rótulo no lo afirma.

## 6. Ocupación y contraste (medido)

Render con `soloFiguras` (fondo blanco), cuadro del medio de cada plano, píxeles con luminancia < 243.

| Plano | todo % | mitad baja % | Plano | todo % | mitad baja % |
|---|---|---|---|---|---|
| R1 | 31,2 | 40,9 | R9 | 13,2 | 17,1 |
| R2 | 22,6 | 36,4 | R10 | 28,4 | 44,5 |
| R3 | 19,9 | 35,1 | R11 | 20,6 | 38,5 |
| R4 | 16,6 | 25,9 | R12 | 38,9 | 69,9 |
| R5 | **5,6** | **3,8** | R13 | 49,4 | 78,1 |
| R6 | 27,2 | 39,8 | R14 | 36,7 | 51,2 |
| R7 | 50,1 | 74,0 | R15 | 66,1 | 65,0 |
| R8 | 25,4 | 39,0 | | | |

(R12 se midió antes del último ajuste del recorte del cacique; ahora tiene algo más.)

Contraste (WCAG, medido sobre los hex): tinta/luz 12,84:1 (rótulos), tinta/papel 10,85:1, sombra/luz 5,72:1.
Hoja en gris (`b7b8_v3e_contactos_gris.jpg`): las figuras negras (corregidor, Castelfuerte, cura) y las claras (tributarios)
se separan sin color (observado).

## 7. Sonido (medido)

- `ebur128` del MP4 del tramo: **−16,4 LUFS integrados**, LRA 3,4 LU, pico verdadero −5,6 dBFS.
- Efectos (`SonidoB7B8`): tic en «década» +6 (0,11); hoja en «contar» (0,2); pluma en «recuento» (0,1); carpeta en
  «descubrió» +2 (0,22, el golpe del pico); pluma corta en «anotaban» +2 (0,08). En «amenazas» y «fuerza», nada: la vara
  toca el suelo sin sonido (decidido: el golpe se reserva para R11).
- **No hay música en el tramo** (medido en el código, problema global, no de B7B8): la pista temporal
  `s05-aprender-a-medir.mp3` dura 90,98 s y entra con `trimBefore` 14, así que termina hacia los 77 s; además `nivelMusica`
  llega a −60 dB en el cuadro 2620. Va contra §6 (música continua). Lo tiene que resolver quien arma la música del short.

## 8. Bordes

- **Entrada (2699 → 2700).** En 2699 sigue el mundo v3d (el árbol con el corregidor, «tributo / 4 a 9 pesos», siete siluetas
  blancas). En 2700 corta a R1: el corregidor arriba y cuatro exentos abajo. Corte seco; continúa el corregidor (negro, arriba)
  y el color de fondo ocre (observado en la hoja de cortes). Si quien arregla 0–90 s cambia el final del mundo, conviene que
  2699 deje al corregidor arriba para que el corte case.
- **Salida (3599 → 3600).** En 3599: la página izquierda del libro a pantalla casi completa, con la pluma escribiendo la
  tercera raya en «a los». La voz sigue «indios… cobraban» en B9. En esta rama, 3600 vuelve al mundo viejo (`conMundo`
  solo se apaga dentro de B7B8): al fusionar, B9 debería abrir sobre la página o el libro para no saltar (inferido).

## 9. Vueltas de corrección (observado a tamaño real)

1. Vuelta 1: regla de R5 chica → agrandada; fila de R8 diminuta → escala 0,62; vara del cacique sobre el libro en R12 → la
   mesa pasa delante; la tapa de «militar estricto» se salía del rótulo mientras se escribía → limitada a lo ya escrito.
2. Vuelta 2: en R1 la vara del cacique se cortaba en el borde derecho → paso 238; R3 con figuras chicas → escala 1,12 y
   suelo 1700; R4: la cinta nacía detrás de la cabeza → ahora sale del pecho, entre las manos, y cae hacia la izquierda; la
   punta de la vara, más cerca de los pies; R12: el cura era un busto recortado en el aire → baja tras la mesa con su breviario.
3. Vuelta 3 (medición): el pico caía en R2 → R2 más chica y lenta; rayas de R10 más gruesas; cacique de R12 sin corte en la
   cadera.

## 10. Lo que queda débil

- R5 es casi papel vacío (5,6 % ocupado): la regla y el rótulo son lo único. Funciona como respiro de fecha, pero es el plano
  más pobre del tramo.
- R10 y R14 casi no se mueven y sus cambios (rayas, columnas) son finos: en un teléfono pueden pasar desapercibidos.
- R13 (1,33 s) muestra al corregidor sin que la voz haya terminado «corregidores»; el corte entra 5 cuadros antes.
- Sin música (§7).
- Nada de esto lo vio Gerson ni Karma: es revisión del agente.

## 11. Archivos

- MP4: `out/shorts/ep1/ep1_sh03_v3e_b7b8.mp4` (fuera de git; copia en el repo principal, misma ruta).
- Hojas: `b7b8_v3e_contactos.jpg` (1 por segundo), `b7b8_v3e_contactos_gris.jpg`, `b7b8_v3e_cortes.jpg` (último y primer
  cuadro de cada corte).
- Render del tramo (medido con `date +%s`): 61 s, 86 s, 74 s, 50 s, 38 s, 44 s y 33 s en las sucesivas vueltas; `soloFiguras`
  58 s.
