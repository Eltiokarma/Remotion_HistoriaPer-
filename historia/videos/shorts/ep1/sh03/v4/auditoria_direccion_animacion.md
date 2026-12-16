# sh03 V4 · auditoría de dirección y animación

2026-12-12. Auditor de dirección y animación (agente), por el pedido de Karma: «Debes de auditar con los skills de dirección y
animación, porque parece que algunos tiempos no cuadran muy bien con el video. La voz se puede ajustar.» Skills: `direccion-historia`,
`estructura-visual-motion`, `diseno-y-animacion`, `canal-historia`; `historia/CLAUDE.md` §3, §4, §5 y §8.
Etiquetas: **medido** (instrumento con registro), **observado** (lo vi en cuadros), **inferido** (deducido), **desconocido**.
Máquina: el contenedor de la sesión en la nube. Estado: render técnico de tramos y revisión visual del agente. **Nadie lo escuchó ni
lo aprobó todavía.** No toqué colores ni la mezcla de sonido (otros dos auditores).

## Veredicto

- **¿Se entiende?** Sí. **¿Se siente?** A medias, y por el ritmo, no por la sincronía.
- **Diagnóstico en una frase (capa: ritmo / secuencia).** La imagen llega con su palabra casi siempre (132 de 137 beats a ±0,05 s,
  **medido**); lo que «no cuadra» es que la voz no respira: había tres tramos de 33 a 50 s sin una pausa de párrafo de 1 s, así que
  cada plano cortaba en la palabra siguiente sin que el plano terminado quedara a la vista (**medido** con `palabras.json`; que eso
  sea lo que Karma sintió es **inferido**). Además, cinco desajustes puntuales de imagen (abajo).

## Cómo medí

1. **Beats y cortes contra la palabra (medido).** Un script (tsx, en el scratch de la sesión, no se guardó en el repo) importa
   `PLANOS*`, `B`, `BE`, `BQ`, `BR*`, `BT` y `retiempo.ts`, lleva cada cuadro V3 a segundos V4 y lo compara con `v4/voz/palabras.json`:
   - 74 cortes de plano: todos caen en el inicio de una palabra (±0,04 s) o en una pausa. Ninguno dentro de una palabra salvo P1
     (el iris, que empieza al final de «1696.» a propósito) y R1 del cierre (0,04 s después de «un», ruido de Scribe).
   - Tres planos seguidos de igual duración (±10 %): ninguno.
   - Beats con nombre de palabra: 5 fuera de ±0,2 s, todos explicados (fin de palabra a propósito o ruido de Scribe), salvo los de la
     tabla.
2. **Hoja de contactos del MP4 V4** (`ep1_sh03_v4.mp4`, 2 cuadros/s, con la palabra que suena bajo cada cuadro) y cuadros a tamaño
   real donde algo se veía raro (**observado**).
3. **Rótulos:** caracteres / tiempo en pantalla entero hasta el corte, contra 17 c/s (**medido** en cuadros).
4. **Pausas:** huecos ≥ 0,6 s entre palabras de `palabras.json` y tramos de voz entre pausas ≥ 1 s (**medido**).
5. **Pesos de movimiento:** conteo en `planos/*.tsx` y `ArbolSh03.tsx`: ligero 101 · natural 91 · pesado 45 · tenso 17 · solemne 13.
   Variado: no es el «todo natural» que §4 prohíbe (**medido**). No cambié pesos.

## Desajustes medidos y qué se hizo

Tiempos en segundos de la voz V4 **antes** de los silencios añadidos (los de `ep1_sh03_v4.mp4`); entre paréntesis, el cuadro V3.

| # | Dónde | Palabra (s) | Qué pasaba | Desfase / falta | Arreglo |
|---|---|---|---|---|---|
| 1 | R10, el cierre: «≈ US$ 9 millones*» | «250» 172,44 | entraba en «solo» (5250): se leía la conversión antes de oír el precio. El propio código decía «entra con doscientos (≈ 5250, estimado)» | **−0,61 s** | `BR.conversion` 5250 → **5269** («250» V3 175,62 s). Ahora 0,00 s |
| 2 | R1 del cierre: «conde de Cañete · título comprado» | «Cañete» 148,08 | la línea 2 empezaba al FIN de «Cañete» (4570) y terminaba de escribirse en el cuadro del corte (4580): «título comprado» nunca se veía entero | 0 s enteros para 15 c (hacen falta 0,9 s); `canete` +0,44 s | `BR.canete` 4570 → **4557** (inicio de «Cañete») y el corte R1→R2 4580 → **4597** (0,47 s antes de «virrey», en la coma de «y luego,»). Entero **1,1 s** |
| 3 | R13 (B5B6): «cacique / jefe de su comunidad» | «caciques» 85,28 | 27 c en 1,36 s hasta el corte (2700) | **19,9 c/s** | entra en `caciques − 4` (0,13 s antes de la palabra, dentro de ±0,5): 1,57 s, **17,2 c/s** |
| 4 | T8: «Francisco Núñez / de Villavicencio» | «Villavicencio» 138,12 | terminaba de escribirse en el fin de la palabra (4286) y el plano corta en 4299 | 0,43 s entero para 33 c | termina en 4276 (a mitad de la palabra): **0,77 s** entero y 2,1 s escribiéndose al paso de la voz. Sigue justo: ver «Lo que no arreglé» |
| 5 | R13 (B7B8): el libro que entra con «llevaban» | «llevaban» 112,80 | el libro esperaba en x 1240 y su borde (≈ 990 px) asomaba por la derecha desde el corte (111,99): un trozo de libro pegado al borde | 0,8 s | sale de x **1360** (fuera de cuadro), 16 cuadros `pesado` |
| 6 | La voz entera | — | tramos de voz sin pausa ≥ 1 s: **50,1 s** (22,14–72,22), **33,0 s** (93,60–126,56), **47,7 s** (128,32–176,04); el canal pide ≤ 25 s (§8). Los planos cortaban en la palabra siguiente sin respiro | 3 tramos > 25 s | **voz:** cinco pausas alargadas en la onda (abajo). Tramo más largo ahora: **23,7 s** |

Revisados y **sin** cambio (medido / observado):

- «4 a 9 pesos al año» (Q8): `CUATRO_REAL = 1348` ya corregía el Scribe de V3. Medí la onda (RMS cada 50 ms): «cua-» empieza en
  41,65 s; el rótulo entra en 41,72 s (+0,07). El +0,37 de `reajuste_v4.md` medía `BQ.cuatro`, que ya no dispara el rótulo.
- `BT.reales` (+0,47) y `B.corregidor` (+0,28): son finales de palabra a propósito (la pluma se levanta al terminar «reales»).
- `BR56.recuperar` (−0,33) y `BT.quedaba` (−0,28): dentro de ±0,5 s; anticipan la palabra con la acción ya en marcha.
- R5 de B5B6 («hijos de españoles»): 0,3 s de mar vacío antes de que entren los barcos en «españoles»: el plano establece el mar; lo dejé.
- T6 («más de 100 años después»): el plano empieza casi vacío (la regla con «1696») 0,4 s y el comerciante entra en «conde»: diseño
  del plano, no desfase.
- El sostén de P8 en la pausa del corte (21,13–22,14 s, 1,0 s quieto) es un respiro con la imagen terminada: correcto.
- «mayores de 55» + «con discapacidad»: 16 c en 1,02 s = 15,7 c/s. «criollos ricos» 14 c en 1,2 s. «indio tributario» 16 c en
  1,8 s. Todos bajo 17 c/s.

## La voz: cinco pausas alargadas en la onda

Hice falta tocar la voz solo aquí: la imagen ya caía en su palabra; lo que faltaba era tiempo sin voz con el plano terminado.
Silencio digital insertado (ffmpeg + numpy, **sin regenerar con ElevenLabs**) en el punto de menor energía de cada pausa
(−71 a −82 dBFS, **medido**), cada uno un número entero de cuadros:

| Después de | Antes de | Pausa (s) | + cuadros | Plano que respira |
|---|---|---|---|---|
| «desterrar.» | «Y abajo de todo» | 0,60 → 1,07 | 14 | Q3, el corregidor con su provincia y el destierro (el tercer escalón llega con aire, como «Arriba» y «Debajo») |
| «parte.» | «Y el cargo de corregidor» | 0,76 → 1,49 | 22 | Q13b, el tronco que pierde plata (cambio de párrafo del guion) |
| «pagar.» | «Y la revisita descubrió» | 0,52 → 1,05 | 16 | R10, la revisita con la fila contada (antes del giro) |
| «Sevilla.» | «Antes ya había comprado» | 0,80 → 1,10 | 9 | T10, la bolsa de los comerciantes flamencos |
| «Perú.» | «¿Era corrupto?» | 0,90 → 1,30 | 12 | R5, Acapulco y el barco |

- Total **+2,433 s = 73 cuadros**: voz 176,144 → **178,573 s** (ffprobe), `DURACION_V4` 5285 → **5358** cuadros (**medido**).
- **Imagen en la pausa:** `retiempo.ts` sostiene quieto el plano 2 cuadros antes de la palabra siguiente, lo que dura el silencio
  añadido (la imagen corre a velocidad 1 por la pausa original; el corte sigue en la palabra). Excepción: R5, donde el barco navega
  hasta el corte; ahí la pausa se estira (el barco va a 0,69 de su velocidad 1,3 s) en lugar de congelarse (**observado** en el
  tramo 4855–4905: el barco no se para).
- **Sincronía después:** todos los cortes y beats conservan su error anterior (el script, re-corrido con la voz nueva, da los mismos
  desfases ±0,01 s) (**medido**). El desplazamiento de la onda es exacto: correlación de la voz nueva contra la vieja en 6 puntos,
  ≤ 2 muestras (**medido**).
- **Archivos:** `v4/voz/sh03_v4_voz.mp3` (128 kb/s, +0,5 dB porque la recodificación baja 0,5 LU: −16,0 LUFS, pico −2,0 dBFS),
  `public/shorts/ep1/sh03/animatic_v4/sh03_v4_voz.mp3` (80 kb/s, −16,5 LUFS como antes; la composición le suma +0,5 dB),
  `palabras.json`, `tiempos.json` y `mapa_v3_a_v4.json` desplazados (el mapa trae `silencios_añadidos` y los tramos de desfase
  constante partidos), `voz/README.md`. Los segundos V4 literales del código se movieron: `PERU_V4` 150,9 → 152,933 y `PASO_V4`
  135,2 → 136,933.
- **Mezcla (medido, render solo de audio de la composición, 39 s de pared):** **−16,0 LUFS** integrados, LRA 3,9 LU, **pico −3,6
  dBTP** (ebur128 `peak=true`). Duración 178,600 s = 5358 cuadros.
- **Costo:** la voz pasa por una tercera codificación MP3 en lo que no cambió (**desconocido** de oído).

## Verificación

- `npx tsc --noEmit` y `npm run reglas`: sin errores (246 archivos).
- Render de tramos (no el video entero), con un bundle y 9 rangos: 945–985, 1680–1740, 2586–2640, 3240–3280, 3410–3447, 4155–4240,
  4375–4575, 4863–4905, 5212–5357; 72 s de pared en total (`date +%s`). Luego 4855–4905 para la excepción de R5. Lo **observado**:
  - los cuatro sostenes son imágenes quietas y terminadas (sin nada a medio movimiento); el corte cae en «Y», «Y», «Y», «Antes»;
  - R1 del cierre: «conde de Cañete / título comprado» entero de 150,4 a 151,5 s (V4 nuevo), corte a R2 en la coma de «luego,»;
  - R10: la conversión entra en «250» (174,87 s V4 nuevo) y la nota 0,4 s después;
  - «cacique / jefe de su comunidad» escrito desde 86,40 s; el nombre de T8 terminado en 140,2 s;
  - R13: ningún trozo de libro en el borde antes de «llevaban».
- Mapa V3→V4 monótono y estrictamente creciente (comprobado en el JSON).

## Lo que no arreglé (y por qué)

- **El nombre «Francisco Núñez de Villavicencio» sigue justo** (33 c: 1,94 s a 17 c/s; entero 0,77 s, 2,1 s escribiéndose al paso de
  la voz). Para más, haría falta alargar la pausa «Villavicencio. → Su fortuna» (0,46 s) o cortar a T9 más tarde; no lo hice para no
  sumar otra pausa dentro del párrafo. Si Karma lo nota, esa es la palanca.
- **La pausa del corte P8 (1,0 s quieta) y la música que sube en ella:** sin escuchar no puedo decir si se siente como respiro o
  como hueco (**desconocido**).
- **Comentarios con cuadros V4 viejos** en `ArbolSh03.tsx` (el hueco de música «2522–4384», «4745») y en `reajuste_v4.md`: los valores del
  código se calculan con el mapa y siguen bien; los comentarios quedaron con los números de antes de los silencios. No los toqué para
  no chocar con el auditor de sonido, que trabaja en ese archivo.
- **La música temporal** (0–87 s) es una pista continua: con los silencios añadidos, su contenido corre +0,47 s y +1,20 s respecto
  de la voz después de 31,8 y 56,1 s. Sus estados (bajo/presente) van por el mapa y siguen en su palabra; la pista es temporal y sin
  golpes, así que no la moví (**inferido**: no se oye un desfase; **desconocido** de oído). El tema del cierre entra por el mapa y su
  último ataque sigue en «pesos» (**inferido** del mapa; no lo medí en la onda).
- `cotejo.json` y `generacion.json` de la voz siguen con los tiempos de antes de los silencios.
- `roadmap/roadmap.json`: no lo actualicé para no chocar con los otros dos auditores que trabajan en paralelo; queda para el
  orquestador al fusionar.
- No volví a renderizar el MP4 completo (pedido: solo tramos). `out/shorts/ep1/ep1_sh03_v4.mp4` es el de antes de esta auditoría.

## Tiempos

Render de tramos 72 s y render de audio 39 s (**medido**, `date +%s`, contenedor de la nube). Tiempo humano: 0. Tiempo de agente:
**desconocido** (no lo cronometré).
