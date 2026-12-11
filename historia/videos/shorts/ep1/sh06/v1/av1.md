# sh06 · «Y perdió» · V1 · AV-1, el guion sonoro (silla SONIDO)

2026-12-11. Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). Leídos: `FLUJO_SHORTS.md` §3 (V1), `biblia.md`,
`v1/guion.md` (cortes A–D y pedidos a Sonido) y `v1/voz_trabajo.txt` (con la fe del Escribano y el cierre «Tuvo que dejar el
Perú en 1764»).
**Todo es medido; nadie escuchó la toma.** Los tiempos salen de ElevenLabs Scribe sobre el archivo final (±0,05 s).

## 1. La toma de trabajo

**Archivo:** `voz/sh06_v1_voz.mp3`. Es la voz con los cortes A–D ya puestos.

**Voz y ajustes:** Joder Jolines con el ajuste B: `sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, `stability 0.35`,
`similarity_boost 0.8`, `style 0.35`, `es`.

**Cómo se armó:**
- **Una sola toma.** No hizo falta regenerar nada: «y perdió» no acelera (punto 2).
- **Los huecos de los cortes** se llevaron a su largo con el aire de la propia toma (unos −80 dBFS), con fundidos de 10 ms.
  No hay silencio digital.
- **Normalización:** −16,0 LUFS, pico −2,8 dBFS, LRA 4,9 LU. La toma salió de ElevenLabs a −22,0 LUFS: se subió 7,2 dB y se
  usó un limitador de picos.

**Cotejo:**
- **Scribe:** el 100 % de las palabras coincide con el texto.
- **faster-whisper `small`:** el 99 % coincide. Tiene dos dudas:
  - oye «deja**rlos**», donde el texto y Scribe dicen «dejarlo»;
  - escribe «1764» sin el «mil», un error de transcripción de cifras.
- **Huancavelica:** en la toma cruda, whisper oyó «Juan Cabelica». Scribe la oyó bien.
- **Para comprobar al oído:** «Huancavelica» y «dejarlo». Los dos años (1760 y 1764) salen bien en Scribe.

**Otros archivos:**
- `voz/palabras.json`: las palabras con sus tiempos.
- `voz/tiempos.json`: las frases con sus tiempos y la medida del golpe.
- `voz/cotejo.json`: el cotejo con Scribe y con whisper.
- `voz/generacion.json`: la petición a ElevenLabs y el montaje.

### Medidas que pidió el guion

| Qué | Medido | Meta | Estado |
|---|---|---|---|
| ¿Acelera «y perdió»? | **No.** Sílabas por segundo: 6,52 contra 6,44 del resto, +1,3 % según Scribe. Según la energía de la señal («y» de 43,68 a 43,78 y «perdió» de 43,82 a 44,22 en la toma cruda), dura 0,54 s, unos 5,6 sílabas/s: es **más lento** que el resto | ≤ +10 % | Cumple. No se regenera. En palabras por segundo da +26 %, pero esa medida no sirve en una frase de dos palabras (la «y» dura 0,04–0,1 s) |
| Pausa antes de «y perdió» (corte B) | **1,56 s.** La toma traía 0,39 s | 1,5 s | Cumple. Es la pausa más larga del short antes del golpe, y nada se mueve |
| Silencio después de «y perdió» (corte C) | **2,0 s** de aire, más unos 0,3 s de inhalación antes de «Tuvo». De palabra a palabra son 2,30 s | 2,0 s | Cumple (punto 4) |
| Corte A, después de «libres» | 1,26 s de palabra a palabra | 1,0 s | Cumple |
| Corte D, la cola después de «1764» | 1,55 s | 1,5 s | Cumple |
| Pausa natural después de «órdenes» | 0,68 s | ≥ 0,5 s | Cumple |
| Pausa natural después de «pagarlo» | 0,66 s | ≥ 0,7 s | Faltan 0,04 s: no se nota. Se puede alargar en V2 si Dirección lo pide |
| Pausa natural después de «denunciado» | 0,56 s | ≥ 0,6 s | Lo mismo: faltan 0,04 s |
| Fin del contexto (después de «órdenes») | **11,88 s** | ≈ 11 s | 0,9 s más tarde de lo estimado |
| Duración de la voz con los cortes y la cola | **52,77 s** | La biblia pide 55–70 s | **Queda 2 s por debajo**, unos 53,5 s con el sello y el empalme. La voz va a 3,45 palabras/s, no a las 3,0 estimadas. Lo decide Dirección: alargar A o la cola, o aceptarlo |

## 2. Tabla de segundos reales por frase (para que Dibujo reajuste las miniaturas)

| Miniatura | Frase | Inicio | Fin | Pausa después | Palabras ancla (segundo de inicio) |
|---|---|---|---|---|---|
| m01 | *(cuadro 0, sin voz)* | 0,00 | 0,14 | — | — |
| m02 | Huancavelica, mil setecientos sesenta. | 0,14 | 2,66 | 0,68 | «1760», 1,30 (la regla entra aquí) |
| m02 → m03 → m04 | En la mina de mercurio del rey, el marino Antonio de Ulloa metió presos a sus inspectores. | 3,34 | 8,24 | 0,60 | «Ulloa», 6,16 (ficha) · «presos», 6,92 (la puerta se cierra) |
| m04 | Se habían aliado con los mineros para desobedecer sus órdenes. | 8,84 | 11,88 | 0,68 | — |
| m05 | Al año siguiente, un juez de Lima los dejó libres. | 12,56 | 15,14 | **1,26 (A)** | «libres», 14,72 (la puerta se abre) |
| m06 | Según Ulloa, el cargo de gobernador llevaba un soborno de costumbre: | 16,40 | 19,94 | 0,42 | «Ulloa», 16,70 (el rótulo «según Ulloa») |
| m06 | diez mil pesos para el virrey. | 20,36 | 21,96 | 0,66 | «10 000», 20,36 |
| m06 | Él se negó a pagarlo. | 22,62 | 23,86 | 0,66 | «pagarlo», 23,42 (la bolsa no sube) |
| m07 | La red de sus enemigos subía más alto: | 24,52 | 26,48 | 0,32 | «red», 24,64 |
| m07 | hasta varios jueces de Lima y el virrey. | 26,80 | 28,96 | 0,62 | — |
| m08 (estado 1) | Los primeros fallos le dieron la razón a Ulloa. | 29,58 | 31,68 | 0,56 | «razón», 30,94 |
| m08 (estado 2) | Pero el virrey y un fiscal lo acusaron a él de los mismos delitos que había denunciado. | 32,24 | 36,70 | 0,56 | «Pero», 32,24 (la flecha gira aquí) |
| m09 | Abrieron una investigación tras otra, hasta dejarlo sin ninguna autoridad en la mina. | 37,26 | 41,74 | 0,60 | «autoridad», 40,74 |
| m09 | Ulloa se enfrentó a esa red… | 42,34 | 43,88 | **1,56 (B)** | «red», 43,62 (entran los hilos rojos) |
| m09 congelado | *(quietud)* | 43,88 | 45,44 | — | — |
| **m10 · GOLPE** | y perdió. | 45,44 | 45,90 | **2,30 (C)** | «perdió», 45,56 |
| m10 congelado | *(silencio total)* | 45,90 | 48,20 | — | inhalación hacia 47,9–48,2 |
| m11 | Tuvo que dejar el Perú en mil setecientos sesenta y cuatro. | 48,20 | 51,22 | **1,55 (D)** | «1764», 49,56 |
| m11 → m12 | *(imagen quieta y sello)* | 51,22 | 52,77 | — | sello hacia 52,8 |

## 3. Dónde calla la voz y por qué

| Tramo | Duración | Por qué |
|---|---|---|
| 0,00–0,14 | 0,14 s | Es el cuadro 0: la pregunta «¿Se podía limpiar la mina?» se lee antes de la voz |
| **A**, 15,14–16,40 | 1,26 s | La puerta abierta se queda en pantalla: el espectador ve sin voz que lo que Ulloa cerró otro lo abrió. Es el respiro del primer párrafo (§8: planteo, prueba, sentido y respiro) |
| Pausas naturales | 0,32–0,68 s | Las de la toma, sin tocar |
| **B**, 43,88–45,44 | 1,56 s | **La espera.** La coma en alto de «esa red…» deja la frase abierta, y la quietud la sostiene. La expectativa se construye aquí: es lo que le da peso a «y perdió» [Chion, cap. 6; H15]. Es más larga que cualquier pausa anterior (máximo 1,26 s), así que se oye como espera y no como respiro |
| **C**, 45,90–48,20 | 2,0 s, más la inhalación | Es el silencio del short (punto 4) |
| **D**, 51,22–52,77 | 1,55 s | La imagen quieta final con la música en nota; después, el sello |

## 4. El silencio y su motivo

- **C va después del golpe y no antes:** sin voz, sin música y sin ambiente, durante 2,0 s. Es el único silencio largo de la
  serie (`historia/CLAUDE.md` §6).
  - Antes del golpe hay **espera** (B): la música se sostiene y la imagen se congela.
  - Después hay **vacío** (C): la música se retira al terminar «perdió».
  - Lo que se retira es un sonido ya establecido (la música, que sonó todo el short), y eso pesa más que un silencio que nunca
    tuvo nada (H10).
  - El vacío es la consecuencia, no el anuncio. Un silencio antes de «y perdió» habría anunciado la derrota (BF27). El de
    después la deja caer sin explicarla.
- **No es audio a cero.** Queda el aire de la toma, unos −80 dBFS. En V2 el ambiente se apaga aquí: el silencio es la
  retirada de la música y del ambiente, no un corte técnico [Chion, cap. 3·8].
- **La inhalación antes de «Tuvo»** (unos 0,3 s, cerca de −45 dB) se queda.
  - Es un indicio materializador: devuelve un cuerpo a la voz después del vacío [Chion, cap. 5].
  - Marca que la voz vuelve antes de que vuelva la palabra.
  - Si Dirección quiere un silencio más limpio, se recorta y C queda en 2,3 s de aire.
- **La música vuelve baja con «Tuvo»** (48,20 s), no antes.

## 5. Síncresis: un golpe y un sello

La regla: si todo recibe acento, nada destaca (BF30, H15). Los cuadros son a 30 fps.

| # | Qué | Segundo y cuadro | Qué se acentúa y por qué |
|---|---|---|---|
| **H1 · golpe** | Corte a m10, casi negro: la pila llena el cuadro | El corte cae en «perdió», **45,56 s (c 1367)**, no en la «y». La música se corta en seco al terminar «perdió», **45,90 s (c 1377)** | El corte de imagen va con la palabra que da el resultado (la consecuencia, BF30), y la música se va con ella. No lleva efecto: el golpe es la retirada de la música, no un ruido |
| **H2 · sello** | La regla de tinta cierra el anillo y empalma con m01 | Hacia **52,8 s (c 1584)** | Un tic de pluma, el mismo que cuando entra la regla en «1760» (1,30 s, c 39) y el mismo de sh03. Es la paleta de la serie: un solo sonido para la regla (BF31, H16) |

**Propuesta secundaria (decide Dirección): la puerta.** El guion ya hace de la puerta su escena: se cierra en m04 y se abre en
m05.
- Un solo sonido de cerrojo, en «presos» (6,92 s, c 208) al cerrarse y en «libres» (14,72 s, c 442) al abrirse.
- Iría a −30 dB bajo la voz, sin reverberación.
- Es el retorno con cambio en sonido: la misma fuente, el gesto contrario.
- Si Dirección prefiere un short con un solo acento sonoro, se queda fuera: el golpe no lo necesita.

**Nada más se acentúa:**
- la flecha que gira en «Pero» (32,24 s) va sin sonido, y la imagen lo dice;
- la pila de m09 crece sin golpes de papel. Si cada investigación sonara, la pila competiría con el golpe.

## 6. Lo que queda fuera de campo

- **La sentencia.** El libro no da un fallo final, ni fecha, ni juez: dice que lo dejaron sin autoridad y que tuvo que irse.
  Por eso no hay martillo, ni lectura de sentencia, ni voz de un juez. «Y perdió» es el juicio de la voz, y el silencio C
  ocupa el lugar de la sentencia que no existe.
- **El virrey, el fiscal y los jueces** no tienen voz ni sonido propio. Son nombres y rótulos. Darles un timbre (un murmullo,
  una pluma oficial) sería inventarles una escena.
- **La mina:** sin golpes de pico ni goteo. No hay grabación de campo de Huancavelica, y los ambientes sintetizados son
  provisionales (`historia/CLAUDE.md` §6). El ambiente es el de la foja y el aire de la sala. Si en V2 hay un ambiente real de
  mina, entra solo en m02 y se retira antes de m06.
- **La salida del Perú (1764):** sin mar ni barco. La regla y la fecha bastan.

## 7. Lo que queda para V2 (AV-2)

- **Spotting de la música**, con temp sacado del maestro de la biblioteca:
  - bajo desde 0,14 s;
  - presente desde m07 (la red sube);
  - sostenida en B, sin cambiar de estado;
  - corte en seco en c 1377;
  - silencio en C;
  - entrada baja con «Tuvo»;
  - nota en D;
  - sello.
- **Bombeo:** la música bajo la voz se sostiene en las pausas de 0,3–0,7 s.
- **Oír:**
  - «Huancavelica» y «dejarlo»;
  - si la inhalación antes de «Tuvo» suena a cuerpo o a ruido;
  - si 2,0 s de vacío en el celular se oyen como silencio o como un fallo del audio.

## Lo que no se midió

- Nadie escuchó la toma.
- Las sílabas por segundo son aproximadas: núcleos vocálicos, y los diptongos cuentan uno.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
