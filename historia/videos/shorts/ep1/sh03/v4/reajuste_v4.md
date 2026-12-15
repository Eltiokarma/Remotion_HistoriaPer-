# sh03 · reajuste de la animación a la voz V4

2026-12-12. Constructor (agente). La animación de la V3 (`animatic-sh03-v3`) pasa a la voz V4 sin rehacer los planos: los cuatro
cambios de guion de Karma (`voz/README.md`). Etiquetas: **medido** (con instrumento), **observado** (lo vi en los cuadros),
**inferido** (deducido) y **desconocido** (sin medir). Máquina: el contenedor de la sesión en la nube, no la laptop.
Estado: render técnico correcto y revisión visual del agente. **Nadie lo escuchó ni lo aprobó todavía.**

MP4: `historia/out/shorts/ep1/ep1_sh03_v4.mp4` (fuera de git). Hojas: `cortes_v4.jpg` (el primer cuadro de cada plano del short)
y `cambios_v4.jpg` (los cuatro puntos cambiados, 7 cuadros cada uno, con el número de cuadro y su segundo).

## Qué se hizo

- **Voz.** `public/shorts/ep1/sh03/animatic_v4/sh03_v4_voz.mp3`: la de `v4/voz/`, mono a 80 kb/s como la de V3 (1,76 MB; Remotion no
  sigue enlaces simbólicos). Duración por ffprobe: 176,143673 s, la misma que la original; los silencios caen en el mismo sitio
  (silencedetect, diferencia ≤ 0,001 s) (**medido**). Esa segunda codificación la deja en −16,5 LUFS (**medido**): en la
  composición sube +0,5 dB (`VOZ_GANANCIA`) y la mezcla vuelve a −16,0.
- **Duración de la composición:** ceil(176,143673 × 30) = **5285 cuadros** (`DURACION_V4` en `retiempo.ts`, usada en `Root.tsx`).
  El id sigue siendo `animatic-sh03-v3`, como pedía el encargo.
- **Un solo mapa de tiempo:** `src/shorts/animatic/sh03v3/retiempo.ts`. Interpola entre las 868 anclas de `voz/mapa_v3_a_v4.json`.
  - `v3DeV4(cuadro V4)` → cuadro V3. Se aplica una sola vez, en `ArbolSh03`, al cuadro que reciben TODOS los bloques
    (`PlanosB1B2` … `PlanosB11B12`, el mapa, el mundo, la cámara y el iris). Ningún componente del short lee `useCurrentFrame`
    por su cuenta (comprobado con grep), así que no queda nada sin mapear.
  - `v4DeV3s(segundos V3)` → segundos V4, para el sonido. `SfxV4.tsx` es el `Sfx` del canal con esa traducción; los seis
    archivos de planos y el árbol lo importan en lugar del `Sfx` común (su `en` sigue escrito en tiempo V3). La cama y el tema del
    cierre (`SonidoB11B12`) y la música temporal llevan sus cuadros por `v4DeV3`.
  - En los tramos intactos las anclas siguen el desfase exacto, así que el mapa es un desfase constante y la animación corre a
    velocidad 1: comprobado en la tabla de beats de abajo (el error de cada beat en V4 es el mismo que tenía en V3, ±0,03 s)
    (**medido**).

## Los cuatro cambios

| # | Cambio | Qué se hizo | Cuadros V4 |
|---|---|---|---|
| 1 | «Virreinato del» (+0,88 s) | Las anclas estiran los 3 primeros cuadros de V3, que están quietos: el mapa con la cartela «Virreinato del Perú» entera se ve desde el cuadro 0 mientras la voz lo dice. La cartela pasa a estar en pantalla ≈ 2,0 s antes del acercamiento (V3: 1,33 s). El disco cae en «1696» (+0,05 s) | 0–60 |
| 2 | Corte de «Era un cargo… de más de una forma.» | P9/P9b (las fichas «Comprado a la Corona» y «Premio del rey») desaparecen. P8 (el sitial, «virrey», la corona ya asentada, «rey de España») sigue a velocidad 1 hasta su último cuadro (V3 627) y se **sostiene quieto** la pausa de 1,0 s; en «Debajo» (22,14 s) corta limpio a P10, igual que en V3. Las dos chinches de las fichas ya no suenan. La música, que en V3 subía en la pausa tras «una forma», sube ahora en esta pausa | 646–664 quieto · corte en 665 |
| 3 | «¿Y qué pasó con él?» | T7 se comprime (2,36 s → 1,42 s) entre «¿Y» y «Se». La pregunta ya no nombra el virreinato: el sitial **no** se enciende en T7 (se enciende en R2, con «virrey»), y la etiqueta del precio se mece en «pasó» en vez de «compró». El plano queda: el comerciante (él) junto al sitial apagado con «250 000 pesos» | 4043–4091 |
| 4 | «el de virrey del Perú» | R2 se alarga 0,44 → 0,98 s sobre «del Perú». Su rótulo pasa de «virrey» a «virrey del Perú»: empieza en «virrey» (149,96 s) y termina de escribirse en 150,2 s, antes de «del» (150,30) y de «Perú» (150,48), dentro de ±0,5 s. R3 entra en «Pero» (151,26) | 4497–4537 |

Sobre el rótulo «virrey del Perú · título comprado» del cierre (R9): cae en «título» de «y el título que le dieron» (169,42 s; error
+0,01 s), que es su palabra; está en el tramo de desfase constante y no lo tocó el cambio 4. La palabra nueva «virrey del Perú»
quedó rotulada en R2 (**inferido**: interpreté «el plano del título» como R2; si Karma quería que R9 se mueva, es un cambio aparte).

## Palabra → imagen (medido)

Todos los beats del short (en cuadros V3, anclados a su palabra) llevados a V4 con el mapa y comparados con `v4/voz/palabras.json`:
139 beats: 2 eran de las fichas cortadas; de los 137 restantes, 132 caen a ±0,5 s de su palabra con el mismo error que en V3. Los
cinco de fuera no son apariciones ligadas al inicio de una palabra y tenían el mismo desfase en V3: `BE.iris` (el medallón se abre
en la pausa tras «1696»), `BT.finCorregidor` (el fin de «corregidor»), `BT.virreinato` (ya no se usa: ver cambio 3),
`BR11.canete` (la etiqueta del título, tras «Cañete») y `BR11.fecha` (la fecha de Acapulco, que no se dice). Los rótulos:

| Rótulo / aparición | Palabra V4 | Palabra (s) | Aparece (s) | Error V4 (s) | Error V3 (s) |
|---|---|---|---|---|---|
| cartela «Virreinato del Perú» | «Virreinato» | 0,14 | 0,00 | −0,14 | — |
| «1696» (disco en la regla) | «1696» | 1,62 | 1,67 | +0,05 | +0,03 |
| «un comerciante» | «comerciante» | 3,98 | 4,00 | +0,02 | +0,01 |
| el precio: golpe de la etiqueta | «000» | 5,90 | 5,67 | −0,23 | −0,26 |
| «≈ US$ 9 millones*» | «000» | 5,90 | 5,93 | +0,03 | +0,01 |
| «virrey» (P3) | «virrey» | 6,90 | 6,90 | 0,00 | 0,00 |
| «inversión» | «lógica» | 9,44 | 9,43 | −0,01 | −0,01 |
| «funcionarios de abajo» | «funcionarios» | 14,38 | 14,40 | +0,02 | +0,01 |
| «Lima» | «Lima» | 17,82 | 17,83 | +0,01 | 0,00 |
| «virrey» (P8) | «virrey» | 18,72 | 18,73 | +0,01 | 0,00 |
| «rey de España» | «España» | 20,54 | 20,57 | +0,03 | +0,01 |
| fichas de P9 | — | — | cortadas | — | — |
| «corregidor» | «corregidor» | 24,88 | 24,90 | +0,02 | +0,01 |
| «juez y autoridad del rey» | «juez» | 29,04 | 29,07 | +0,03 | +0,01 |
| tributo | «tributo» | 35,78 | 35,80 | +0,02 | +0,01 |
| «4 a 9 pesos al año» | «4» | 41,70 | 42,07 | +0,37 | +0,01 |
| «cajas reales» | «cajas» | 47,94 | 47,97 | +0,03 | +0,01 |
| «en venta desde 1678» | «1678» | 60,28 | 60,30 | +0,02 | +0,01 |
| «criollos ricos» | «criollos» | 64,28 | 64,30 | +0,02 | +0,01 |
| «menores de 18» | «menores» | 79,96 | 79,97 | +0,01 | +0,01 |
| «mayores de 55» | «mayores» | 81,44 | 81,47 | +0,03 | +0,01 |
| «con discapacidad» | «discapacidad» | 83,94 | 83,97 | +0,03 | +0,01 |
| «cacique» | «caciques» | 85,28 | 85,30 | +0,02 | −0,01 |
| «virrey Castelfuerte» | «Castelfuerte» | 97,04 | 97,07 | +0,03 | +0,01 |
| «revisita» | «revisita» | 103,52 | 103,53 | +0,01 | 0,00 |
| «1812» | «1812» | 130,00 | 130,00 | 0,00 | −0,01 |
| «116 años» | «100» | 132,14 | 132,13 | −0,01 | −0,01 |
| «el conde de Cañete» | «conde» | 133,40 | 133,40 | 0,00 | −0,01 |
| T7 · la etiqueta se mece | «pasó» | 135,20 | 135,20 | 0,00 | (era «compró») |
| nombre «Francisco Núñez de Villavicencio» | «Francisco» | 136,94 | 136,97 | +0,03 | +0,01 |
| «comerciantes flamencos» | «comerciantes» | 141,86 | 141,87 | +0,01 | −0,01 |
| «conde de Cañete · título comprado» | «conde» | 147,66 | 147,67 | +0,01 | −0,01 |
| «virrey del Perú» (R2) | «virrey» | 149,96 | 149,97 | +0,01 | 0,00 |
| «Lima» (R4) | «Lima» | 155,40 | 155,40 | 0,00 | 0,00 |
| «Acapulco» | «Acapulco» | 157,18 | 157,20 | +0,02 | +0,01 |
| «¿Era corrupto?» | «corrupto» | 161,30 | 161,30 | 0,00 | −0,01 |
| «virrey del Perú · título comprado» (R9) | «título» | 169,42 | 169,43 | +0,01 | 0,00 |
| «Por tan solo»: empuje final | «por» | 171,32 | 171,33 | +0,01 | 0,00 |
| conversión del cierre | «solo» | 171,74 | 171,83 | +0,09 | +0,08 |
| el empuje se detiene | «pesos» | 173,60 | 173,60 | 0,00 | −0,01 |

«Aparece» es el primer cuadro V4 en que se dibuja el cuadro V3 del beat (algunos rótulos arrancan 2–4 cuadros antes o después de su beat, como en V3). El +0,37 de «4» es ruido de Scribe en esa palabra (el README de la voz
lo anota: «un caso de 0,34 s en "4"»); el tramo es de desfase constante, así que contra el audio el rótulo cae igual que en V3
(**inferido**).

- **El golpe y su [SILENCIO 1.6]** (tramo constante −3,278 s): fin de «corregidor.» 126,56 s, «La venta» 128,32 s. La imagen queda
  quieta de 126,33 a 128,33 s (freezedetect, 2,0 s) y el audio en ese tramo está a −82 dB RMS (**medido**). El corte siguiente cae
  en 128,33, sobre «La».
- **El tema del canal:** entra en el cuadro V4 4745 (V3 4840 − 95); su último ataque (15,42 s de la pista) cae en 173,59 s y
  «pesos» empieza en 173,60 (**medido** sobre los números; **desconocido** de oído).
- **La pausa del corte:** música a −35,9 dB RMS entre 21,2 y 22,0 s (el respiro sube) (**medido**).

## Música: el hueco (pendiente de Karma)

En V4 la música temporal baja de 2462 a 2522 (−60 dB desde **84,07 s**) y la cama del cierre sube de 4384 a 4402 (**146,13–146,73 s**).
**El hueco sin música va del cuadro 2522 al 4384 (62,1 s).** Medido en el MP4: −82,8 dB RMS en la pausa de 92,75–93,45 s.
Queda listo `HUECO` en `ArbolSh03.tsx`: `{ desde: 2462, hasta: 4402, pista: null, trimBefore: 0, db: −20,6 }`. Para que entre una
pista basta poner su ruta (relativa a `public/`) en `pista`: suena de 2462 a 4402 con fundidos de 18 cuadros, cruzándose con la
temporal y con la cama, a −20,6 dB como la temporal en estado «bajo». Si la pista nueva debe tener estados (bajo/presente) o el
ducking de la temporal, se escriben ahí.

## Mediciones del render (medido)

| Qué | Valor |
|---|---|
| Duración | 176,171 s (ffprobe del contenedor); 5285 cuadros de video (176,167 s) |
| Sonoridad integrada | **−16,0 LUFS** (ebur128), LRA 3,7 LU |
| Pico | −3,7 dBFS (ebur128 `peak=true`) |
| Render | 154 s de pared (`date +%s`), 4 hilos de `remotion.config.ts`; el primero, sin la ganancia de la voz, tardó 149 s y medía −16,5 LUFS |
| Peso | 16,6 MB |
| Planos | 64 (detección de escena de ffmpeg con umbral 0,25; la hoja `cortes_v4.jpg`) |
| Tramo más largo sin corte | 7,53 s (153,50–161,03, R5 Acapulco, con el barco moviéndose dentro); después 7,23 s (100,30–107,53) |
| Tramo más largo con la imagen quieta | 2,60 s (162,63–165,23, R7 «¿Era corrupto?»), igual que en V3; luego 2,2 s (151,30–153,50) y el silencio del golpe (2,0 s) |

`npx tsc --noEmit` y `npm run reglas` sin errores.

## Lo que vi (observado)

En `cambios_v4.jpg`, a tamaño real los cuadros 648 y 4520:
- El sostén del corte es P8 terminado (sitial encendido, «virrey», la corona sobre la cresta, «rey de España»): una imagen con
  sentido para el respiro tras «España»; el cuadro 664 es igual al 646 y el 665 ya es P10. No queda media ficha ni media animación:
  la corona y su rama ya estaban asentadas en V3 606–620.
- La cartela de la apertura está entera desde el cuadro 0; «límites aproximados» aparece en 1,3 s y el disco en 1,67 s.
- T7 se ve como antes salvo el sitial, que ahora queda apagado.
- R2: «virrey del Perú» cabe centrado sobre la cresta, sin tocar el arco.

## Lo que falta o no convence

- Nadie lo escuchó: ni la pausa de 1,0 s con la imagen quieta, ni la música que sube en ella, ni los empalmes de la voz.
- El rótulo de R2 termina de escribirse 0,3 s antes de «Perú» (está dentro de ±0,5 s, pero se lee «del Perú» antes de oírlo).
- `Rotulo2.tsx` (la biblia de rótulos) no se actualizó con el cambio de R2 ni con el retiro de las fichas de P9.
- Las fichas «Comprado a la Corona · 1696» y «Premio del rey · Castelldosrius, 1702» ya no salen en el short. Su código queda en
  `PlanosB1B2.tsx` (P9, P9b) por si Karma las quiere en otro lugar.
- El hueco de música (84–146 s) sigue vacío hasta que Karma elija la pista.
