# sh03 V4c · la apertura: «El conde de Cañete» y la balanza (0–21 s)

2026-12-13. Constructor de los primeros 19 s (agente), por dos pedidos de Karma. Skills: `direccion-historia`,
`estructura-visual-motion`, `arte-generativo-svg`, `canal-historia`; `historia/CLAUDE.md` §1.1·1, §4, §5 y §8.
Etiquetas: **medido** (instrumento con registro), **observado** (lo vi en cuadros), **inferido** (deducido), **desconocido**.
Máquina: el contenedor de la sesión en la nube. Estado: render técnico de tramos y revisión visual del agente. **Nadie lo escuchó ni
lo aprobó todavía.** No toqué el plano de «provincia» (~22–25 s), la cara del corregidor ni el plano de Sevilla (~141–146 s): los
hacen otros dos agentes en paralelo.

Hoja de contactos antes/después, cada cuadro en su palabra: [`apertura_v4c.jpg`](apertura_v4c.jpg).

## Los pedidos

- (a) «Al principio del video decimos "Un comerciante"... tenemos que decir "El Conde de cañete", porque luego no mencionamos ese
  título hasta cuando preguntamos "qué pasó con el conde..?", pero ni lo habíamos escrito, jaja.»
- (b) Sobre 10–18 s («Quien lo compraba esperaba recuperar esa plata, y más, cobrándoles a los funcionarios de abajo. Arriba, en
  Lima…»): «no pongas esas imágenes de 3 casitas … sería hasta el 18 s, no quiero ninguno de esos frames. Busquemos otra forma de
  explicar sin usar lo que usaremos luego para la explicación.»

## 1 · La voz

- Frase nueva: «**El conde de Cañete, un comerciante,** paga doscientos cincuenta mil pesos por ser virrey.» (dato: `biblia.md`
  l. 36–37, Quiroz p. 71, n. 25). Regenerada **solo esa frase** con ElevenLabs por el proxy: «Joder Jolines», `eleven_v4`, ajuste B,
  `language_code` es, sin `speed`; `previous_text` = «Virreinato del Perú, mil seiscientos noventa y seis.» y `next_text` = las dos frases
  que siguen. Tres tomas; elegida la **t1** (razones y números en `voz/README.md` y `voz/generacion.json` · `apertura_v4c`).
- **Empalme en la onda** (medido): se corta V4 en 3,8075 s (después de la inspiración que sigue a «1696.», a −72 dBFS) y se retoma en el
  aire antes de «Pagar»; la toma va con +6,17 dB y el mismo limitador. Fundidos de 10 ms; derivada máxima junto a los empalmes −62 y
  −63 dBFS.
- **El tic y la pausa** (medido): el tic del disco cae en V4 1,65 s, antes del empalme: no se mueve. Pausa tras «1696.»: 0,64 s (antes
  0,62), con la inspiración original. Pausa tras «virrey.»: 0,56 s palabra a palabra (antes 0,62).
- **Cuánto se corrió** (medido): **+2,100 s exactos (63 cuadros) desde 3,81 s**. Duración por ffprobe 178,573 → **180,663 s**;
  `DURACION_V4` 5358 → **5420** (62 cuadros más de composición, porque el MP3 nuevo trae 10 ms menos de relleno final).
- **Nivel** (medido, ebur128 `peak=true`): `sh03_v4_voz.mp3` −16,0 LUFS, LRA 3,9 LU, pico −2,0 dBTP. Copia de `public/` a 80 kb/s:
  −16,5 LUFS (la composición le suma +0,5 dB), pico −2,3 dBTP.
- **Cotejo** (medido, Scribe sobre el MP3 final): 461 de 461 palabras, sin diferencias ni eventos de audio. Tiempos corridos contra
  Scribe nuevo: 426 de las 428 palabras posteriores a ±0,05 s (las otras dos, «4» y «¿Era», son ruido de Scribe ya conocido).
- **Lo que se actualizó**: `sh03_v4_voz.mp3`, la copia de `public/shorts/ep1/sh03/animatic_v4/`, `palabras.json`, `tiempos.json`
  (frases, pausas, ritmo y hits: el golpe pasa al cuadro 3833), `cotejo.json`, `generacion.json`, `mapa_v3_a_v4.json` (anclas, tramos de
  desfase constante, cambios con el nuevo reemplazo, `silencios_añadidos` · `v4_s`, sección `apertura_v4c`), `voz_trabajo.txt`,
  `voz/README.md`; en el código, `VOZ_V4_S`/`DURACION_V4` y `CORTE` (`retiempo.ts`), `PASO_V4` 136,933 → 139,033 (`PlanosB9B10`),
  `PERU_V4` 152,933 → 155,033 (`PlanosB11B12`). El TEMA del cierre se calcula con `v4DeV3(BR.pesos)`: sigue en «pesos» sin tocarlo
  (inferido del mapa). El mapa sigue estrictamente creciente en las dos voces (comprobado al escribirlo).
- **Una consecuencia en la música** (medido con el cálculo, no escuchado): la temporal (`s05-aprender-a-medir`) corre a tiempo real y
  dura 90,98 s. Con la voz 2,1 s más tarde, el relevo a la chacona habría empezado fuera de pulso y terminado 0,76 s después de que la
  temporal se acaba (se cortaba al 29 % de su nivel). Ahora el relevo va de un pulso de la temporal (pista 87,71 s) a 2 cuadros antes de
  su fin (3,2 s), y la chacona conserva su compás en «Al que» (`ArbolSh03.tsx` · `PULSO_TEMPORAL_S`, `AL_QUE`). El resto de la temporal
  (0–87 s, sin golpes) queda 2,1 s corrido respecto de la voz; sus niveles van por el mapa (inferido: no se oye; desconocido de oído).

## 2 · El nombre en pantalla (P1)

- En el mapa V3→V4, «Un» corresponde a «un» (5,34 s). Para la imagen eso era malo: el medallón se abriría en cámara lenta durante
  «El conde de Cañete» y el comerciante entraría 1,5 s tarde. `retiempo.ts` · `APERTURA` lleva la entrada del comerciante (V3 «Un»)
  a «El» (V4 3,86 s), corre medio segundo a velocidad 1 (entra la figura, termina el medallón) y estira la pose quieta hasta «paga».
- El rótulo «**el conde de Cañete** / comerciante» (forma «el conde de», como en el resto del short) entra con «conde» y su segunda
  línea con «comerciante» (`Rotulo3` acepta ahora `k2`: la tira crece y la segunda línea se escribe con su palabra). Como la imagen está
  estirada, el P1 se anima en segundos V4 (`v4sImagen`); el gesto de «paga» también. Reemplaza a «un comerciante» en `ROTULOS2` y en
  `v3/personajes2/rotulos.md`.
- Lectura (medido): 29 caracteres en 3,1 s enteros en pantalla hasta el corte a P2 (9,4 c/s; el canal pide ≤ 17).

## 3 · 10–21 s: la balanza y el mapa

### Qué afirma el plano

La pirámide (virrey → corregidor → indio, con la plata que sube) es la explicación de después. Lo que dice esta frase es otra cosa,
más chica: **la cuenta del que compró**. Afirmación (≤ 25 palabras): *lo que el comerciante espera cobrar pesa más que lo que pagó, y
lo pone gente de abajo que no se ve.*

### Conceptos que pesé (relaciones distintas, no adornos)

| Concepto | Claridad a 540 px | Pertinencia | Veredicto |
|---|---|---|---|
| Libro de cuentas: «pagó 250 000» / «cobrado» que se llena | buena | **adelanta** el libro de las dos cuentas (cajas reales, revisita: el golpe del short) | no |
| **Balanza**: lo pagado en un platillo, lo esperado en el otro; manos anónimas la llenan hasta que se inclina | buena: se lee sin texto | dice «pagó → espera más → lo ponen otros» sin jerarquía ni pueblos | **sí** |
| La bolsa punteada (P5 viejo) que crece sola | buena | no dice de dónde sale la plata («cobrándoles») | no |
| Monedas que suben por un tubo hacia el comerciante | media | es la flecha que sube: adelanta la pirámide | no |

Por qué la balanza: es una comparación entre dos cantidades, que es exactamente lo que dice la voz («recuperar esa plata, y más»), y
el cambio se ve en un solo gesto (la balanza pasa el fiel). No usa nada de lo que viene: ni casas, ni figuras de funcionarios, ni
flechas, ni libro. Reusa dos piezas ya aprendidas por el espectador: la etiqueta «250 000 pesos» de P2 (lo pagado) y la bolsa
punteada de lo que se espera recuperar (la misma de B5B6).

### Cómo está hecho (P5, V3 296–490 → V4 12,47–19,04 s)

Una balanza colgada de un cordón (sin pie, para dejar libre el tercio de abajo) delante del arco del salón. Un plano, cámara quieta,
que acumula (§8: tablero que se completa):

| Beat | Palabra (V4 s) | Imagen (V4 s) | Desfase |
|---|---|---|---|
| corte duro desde P4 | «Quien» 12,46 | 12,47 | +0,01 (medido) |
| la bolsa punteada se dibuja en el platillo vacío | «esperaba» 13,24 | 13,24 | 0,00 (medido) |
| la bolsa punteada crece ×1,5 | «más» 15,08 | 15,08 | 0,00 (medido) |
| suben tres manos desde el borde de abajo, con monedas | «cobrándoles» 15,68 | 15,67 | −0,01 (medido) |
| rótulo «funcionarios / de abajo» (hilo a la primera mano) | «funcionarios» 16,48 | 16,49 | +0,01 (medido) |
| la balanza pasa el fiel (lo cobrado ya pesa lo pagado); tic suave | «abajo» 17,10 | ≈ 17,13 | +0,03 (observado en cuadros, ±0,13) |
| la bolsa llena deja de ser punteada; se asienta inclinada a su lado | pausa 17,46–19,04 | quieta desde ≈ 18,2 | — |

- Nueve monedas (azar con semilla `sh03-v4c-balanza`), tres por mano, caen en arco (`tenso`) con retrasos que se acortan; la balanza
  se mueve con lo que ya llegó (`pesado`) y se asienta con un rebote (`asienta`). Las manos suben `pesado` y se pasan apenas.
- Color: claro quien paga (las manos, con el puño de la camisa en tinta); nadie negro: el que cobra no está en cuadro, es su cuenta.
  Metal en medio tono, un contorno de tinta.
- Sonido: la bolsa de monedas sorda en la primera moneda de cada mano (−16 dB aprox., 0,35 s) y un tic suave cuando pasa el fiel. Se
  quitó el saco de las talegas del tríptico.

### P7 «Arriba, en Lima» (V3 490–544 → V4 19,04–20,84 s)

Vuelve el mapa del virreinato del inicio (`MapaVirreinato` con `zoom` dado desde fuera, sin la cartela), entero, y se acerca a Lima
×2,6 (`pesado`): el motivo de cámara es la voz, que va a Lima. En «Lima» (19,92) se traza el anillo y entra el rótulo (19,91, −0,01,
medido). Corte duro al sillón con la corona (P8, que se queda) en «virrey» (20,84; la palabra empieza en 20,82). Ya no están el sillón
con flechas que subían desde los pueblos.

- «Lima» queda 0,92 s en pantalla (4 caracteres; el mínimo del canal es 1 s): igual que antes (0,93 s). No lo alargué para no mover el
  corte de P8.

## Verificación

- `npx tsc --noEmit`: sin errores. `npm run reglas`: 246 archivos sin violaciones (1 excepción declarada, ajena).
- Renders de tramo (`animatic-sh03-v3`, `--frames`): 80–660, 370–640, 370–580 mientras se componía; 60–680 final y 60–600 del commit
  anterior (a4a395f3) para la hoja. Lo **observado**:
  - P1: el comerciante entra con «El», el nombre con «conde», «comerciante» se agrega debajo; nada se mueve raro en el estiramiento
    (la pose está quieta).
  - P5: la balanza se lee a 540 px; la etiqueta «250 000 pesos» entra en cuadro en todo el plano; las manos no tapan los platillos.
  - P7: el mapa entero, el acercamiento y «Lima» con su anillo; corte limpio a P8.
- Lo que no hice: render del video completo; escucharlo.

## Lo que queda

- **Escucharlo** (Karma/Gerson): la toma nueva junto a «1696» y «Pagar», el aire de las dos comas (0,36 y 0,50 s) y el final de
  «virrey.»; la cuarta codificación MP3 de lo que no cambió.
- **La música temporal** queda 2,1 s corrida respecto de la voz entre 3,8 y 87 s (sin golpes: inferido que no se nota).
- **Los otros dos agentes**: si escriben segundos V4 a mano en sus planos, tienen que sumar +2,100 s (o usar `v3DeV4s` con la voz
  nueva). Los cuadros V3 no cambian.
- `roadmap/roadmap.json`: no lo toqué (pedido); queda para el orquestador. Las tomas nuevas no están en R2 (están en el scratchpad).
- Si Karma quiere más presencia del comerciante en la balanza (su mano en el gancho, por ejemplo): es una variable aparte para la
  siguiente versión.

## Tiempos

Renders de tramo: 59 s el primero (80–660, `date +%s`); los demás, del mismo orden (no cronometrados uno por uno). ElevenLabs: 3 tomas y
4 transcripciones (créditos: desconocido, la clave no tiene permiso para leer la cuenta). Tiempo humano: 0. Tiempo de agente:
desconocido (no lo cronometré).
