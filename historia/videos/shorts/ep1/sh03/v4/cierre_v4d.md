# sh03 V4d · el cierre: «el cargo que le dieron» y los soles en la tira grande (171–180,5 s)

2026-12-13. Constructor del cierre (agente, solo). Skills: `canal-historia`, `direccion-historia`, `estructura-visual-motion`;
`historia/CLAUDE.md` §1.1·1, §5 y §8; `docs/RUTINA_ELEVENLABS.md`; el procedimiento de `apertura_v4c.md`, repetido.
Etiquetas: **medido** (instrumento con registro), **observado** (lo vi en cuadros), **inferido** (deducido), **desconocido**.
Máquina: el contenedor de la sesión en la nube. **Nadie lo escuchó ni lo aprobó todavía.** No toqué la bandera (queda en rojo bajado,
como pidió Karma), P2, `videos/00x-*`, `recursos/manifiesto.json` ni el roadmap.

Hoja de cuadros antes/después: [`cierre_v4d.jpg`](cierre_v4d.jpg).

## Los pedidos (Karma, textual)

«Sobre cambiar la voz, sí, cámbiala. Sobre pasar a soles la tira grande del final, sí, pásalo a soles también. Sobre la bandera … que
quede en rojo bajado.»

## 1 · La voz: «Lo único seguro es lo que pagó y el **cargo** que le dieron.»

El virreinato era un cargo, no un título (el rótulo de R9 ya decía «virrey del Perú · cargo comprado»; el título de noble era el de
conde de Cañete).

- **Qué se regeneró:** solo esa frase, con ElevenLabs por el proxy: «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`), `eleven_v4`, ajuste B
  (0.35 / 0.8 / 0.35), `language_code` es, sin `speed`, `[calm]` como en el guion; `previous_text` = «¿Era corrupto? No alcanzó a
  gobernar, así que no se le conoce ningún robo.», `next_text` = «Por tan solo doscientos cincuenta mil pesos.». Tres tomas; las tres con
  el texto completo según Scribe y sin eventos de audio (medido).
- **Elegida T7c_t1** (medido los números; inferido el juicio): graves 80–300 Hz sobre 300–3000 Hz +0,3 dB (t2 −1,1; t3 −0,1; la frase
  vieja +2,5; las vecinas +2,7 y +3,2): ninguna llega a la cercanía de la vieja y la t1 es la que menos se aleja. «dieron» queda en
  suspenso hacia «Por tan solo», como la vieja (la fundamental sube a ≈ 198 Hz; la vieja ≈ 218; la t2 ≈ 252, más pregunta que suspenso).
  Pausas internas 0,22 y 0,32 s (la vieja 0,24 y 0,32). Ritmo 5,79 síl/s (la vieja 5,71). Scribe vuelve a escribir «dieron,» con coma,
  como en la vieja. Detalle en `voz/generacion.json` · `cierre_v4d`.
- **Empalme en la onda** (medido): V4 hasta 171,30 s (aire a −79 dBFS entre «robo.» y «Lo»), la toma entera (3,520 s) con +7,7 dB
  (iguala −15,2 LUFS, la frase que reemplaza) y el limitador de siempre (−2,2 dBFS, sobremuestreado), y V4 desde 175,02 s (aire a −80
  dBFS antes de «Por»). Fundidos cruzados de 10 ms. Derivada máxima en ±5 ms de los empalmes: −81 y −70 dBFS (sin salto de muestra).
- **Las pausas** (medido): tras «robo.», 0,65 s palabra a palabra (antes 0,64). Antes de «Por tan solo», silencio a −50 dB de
  **0,914 s** (antes 0,913). «Por tan solo doscientos cincuenta mil pesos.» es la misma onda, solo corrida.
- **Cuánto se corrió** (medido): **−0,200 s exactos (−6 cuadros, 8820 muestras) desde 174,82 s** (V4 nuevo; 175,02 s en el anterior).
  Nada antes de 171,30 s se movió. Scribe sobre el MP3 final: las 6 palabras posteriores a ±0,02 s del tiempo corrido; 461 de 461
  palabras contra el guion, sin diferencias.
- **Duración** (medido, ffprobe): 180,663 → **180,480 s**; `DURACION_V4` 5420 → **5415** (5 cuadros menos y no 6: el relleno MP3 del
  final creció 17 ms).
- **Nivel** (medido, ebur128 `peak=true`): `sh03_v4_voz.mp3` a 128 kb/s con +0,5 dB: **−16,0 LUFS**, LRA 3,8 LU, pico **−1,9 dBTP**
  (con +0,4 dB, como en V4c, daba −16,1). Copia de `public/shorts/ep1/sh03/animatic_v4/` a 80 kb/s sin ganancia: −16,5 LUFS, pico
  −2,1 dBTP.
- **Lo que se actualizó:** `sh03_v4_voz.mp3`, la copia de `public/`, `palabras.json`, `tiempos.json` (la frase, sus pausas, «Por tan
  solo…» −0,2 s, fin de P7, `cola_s`, `duracion_s`; el ritmo de P7 no se recalculó y lo dice), `cotejo.json`, `generacion.json`
  (sección `cierre_v4d`), `mapa_v3_a_v4.json` (anclas nuevas de la frase, el par «título»→«cargo» anclado para la imagen y declarado en
  `cambios`, el último tramo de desfase constante partido en +1,3533 / +1,1533, `tramos_regenerados`, duración, sección `cierre_v4d`;
  estrictamente creciente en las dos voces, comprobado), `voz_trabajo.txt`, `voz/README.md`, `retiempo.ts` (`VOZ_V4_S` 180,48 y la
  nota 6 del encabezado).
- **Segundos V4 escritos a mano después del cambio:** no había ninguno en código (los del cierre van en cuadros V3 por el mapa:
  `TEMA_4`, `FIN_VOZ_4` y `FIN_4` se recalculan solos). Los de comentarios que hablan del cierre se corrigieron donde los toqué.

### R9: la etiqueta entra con «cargo»

`BR.titulo2` pasa a **`BR.cargo`** (V3 5178, que era «título»). Con el par anclado, cae en V4 173,80 s = el inicio de «cargo» (Scribe
173,80–174,06) (medido con `v4DeV3`). La etiqueta de «conde de Cañete» sale del velo en 173,80–174,07 y la de «virrey del Perú · cargo
comprado» entra en 173,87–174,07: **+0,07 s** de la palabra. Queda 1,78 s en pantalla hasta el corte en «Por» (29 caracteres: 1,7 s a
17 c/s). Comentarios y la fila de `ROTULOS2` dicen ahora «cargo». (Observado en el cuadro 5216: la etiqueta a media entrada.)

## 2 · Los soles en la tira grande (R10)

- **Decisión de composición:** otra tira colgada debajo de la de los dólares, del mismo ancho (600), alto (84), cuerpo (54) y escala
  (×1,35), con 10 px de aire. Elegí dos tiras y no una tira en dos líneas porque las dos cifras tienen el mismo largo (17 caracteres) y
  quedan alineadas, una debajo de la otra, como dos equivalencias de la misma etiqueta; una tira de dos líneas obligaba a bajar el
  cuerpo o a hacerla el doble de alta, y la de los dólares ya estaba leída sola. Se apoya sobre las patas del sillón (papel sobre
  tinta): se lee a 540 × 960 (observado, cuadros 5362 y 5414).
- **Cuándo:** `BR.soles` = V3 5318, justo después del fin de «pesos.» (V4 178,43 s), 8 cuadros `ligero` con la misma caída corta que
  la de los dólares. No pisa la cifra dicha («doscientos cincuenta mil pesos», que acompaña la tira de los dólares) ni el último golpe
  del tema (178,00 s, ver §3). Dura hasta el último cuadro: **2,0 s para 17 caracteres** (1,0 s a 17 c/s).
- **La nota chica** ya no repite los soles: queda «*valor de su plata al precio / de hoy (dic. 2026)», como en P2. El asterisco de las
  dos tiras apunta a ella (la de los soles también es valor de la plata).
- **Rótulos** (inferido del código, observado en cuadros): uno nuevo a la vez (la tira de soles entra sola); encendidos al final: la
  etiqueta «250 000 pesos», los dólares, los soles y la nota = **4**.
- **Cifras:** sin cambios, de `biblia.md` (Registro 2026-12-12 · conversión: 3,472 S/ por dólar → 31,2–32,2 millones, «≈ S/ 31
  millones»). `CONVERSION.soles` lleva ahora el asterisco. P2 no se tocó.

## 3 · Verificación

- `npx tsc --noEmit`: sin errores. `npm run reglas`: 248 archivos sin violaciones (1 excepción declarada, ajena).
- **Render de tramo** `--frames=5150-5414` (17 s, medido con `date`): cuadros 5200, 5216, 5222, 5260, 5300, 5345, 5356, 5362, 5414.
  Observado: R9 con las dos etiquetas y la del cargo entrando con «cargo»; R10 con la tira de los dólares sola durante «pesos» y la de
  los soles colgando debajo desde 178,4 s; el último cuadro con todo quieto y legible. «Antes» (5222 y 5419) renderizado desde 646f715f.
- **Audio de la composición** (render `--codec=wav` de los 5415 cuadros, 46 s): **−16,0 LUFS integrados**, LRA 3,8, **pico −3,8 dBTP**
  (medido); el tramo 165 s–fin: −16,1 LUFS, pico −4,8 dBTP. Duración 180,50 s.
- **Último golpe del tema sobre «pesos»** (medido): restando la voz a la mezcla (ganancia ajustada por mínimos cuadrados, residuo −19 dB),
  el ataque más fuerte de la música está en **178,00 s**, dentro de «pesos» (177,92–178,38); después solo suben +2,7 dB en 178,42 y
  178,54 (la rampa a −15 dB al terminar la voz, no un ataque). Por cálculo: `TEMA_4` = 4875 → 162,50 s + 15,42 s de la pista = 177,92 s.

## Lo que queda

- **Escucharlo** (Karma/Gerson): la toma nueva junto a «robo.» y a «Por tan solo»; es un poco menos cercana al micrófono que la vieja
  (graves +0,3 contra +2,5 dB, medido): si se nota, la salida es otra tanda de tomas o un ajuste de ecualización, y no lo hice sin oírlo.
- **Quinta codificación MP3** de lo que no cambió (desconocido de oído). Las tres tomas están en el scratchpad de la sesión
  (`v4d/`), no en R2.
- **La música temporal** sigue como la dejó V4c; el tema del cierre se recalcula solo y sigue en «pesos».
- `roadmap/roadmap.json`: no lo toqué (pedido); queda para el orquestador.

## Tiempos

Render de tramo 17 s; audio completo 46 s (medidos con `date +%s`). ElevenLabs: 3 tomas y 4 transcripciones (créditos: desconocido).
Tiempo humano: 0. Tiempo de agente: desconocido (no lo cronometré).
