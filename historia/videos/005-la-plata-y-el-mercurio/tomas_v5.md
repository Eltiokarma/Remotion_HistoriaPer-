# Tomas de voz · Ep. 1 · de `guion-v4.md` a `guion-v5.md` (3 de diciembre de 2026)

Aplica las notas de tipo GUION de Gerson al animatic A4 (`revision_gerson_A4_2026-12-02.md`): 30, 33, 39, 40, 41, 42 y 44, y lo de guion de 9, 12 y 13. **Las tomas ya están generadas** y cotejadas; no se renderizó video. Citas del libro, en `fuentes.md`, «Manuscrito v5».

## Resumen

| Toma | Estado | Frases | Duración (A4 → v5) | Por qué nota |
|---|---|---|---|---|
| s00 | igual | 13 | 66,25 s | — |
| s01 | **nueva** | 10 → 10 | 51,17 → 51,19 s | 9: Felipe V |
| s02 | **nueva** | 12 → 12 | 63,87 → 65,91 s | 9: Felipe IV; «la Corona» |
| s03 | **nueva** | 12 → 13 | 61,99 → 63,29 s | 9 y 13: Felipe V, el primer rey Borbón; la frase del contrabando |
| s04 | igual | 13 | 79,03 s | — |
| s05 | igual | 24 | 121,29 s | — |
| s06 | **nueva** | 18 → 16 | 94,01 → 102,45 s | 30 y 33 |
| s07 | igual | 15 | 79,35 s | — |
| s08 | igual | 17 | 95,39 s | — |
| s09 | **nueva** | 10 → 10 | 62,33 → 63,75 s | 39 |
| s10 | **nueva** | 13 → 16 | 71,87 → 118,23 s | 40, 41, 42 y 44 |

**Seis tomas nuevas: s01, s02, s03, s06, s09 y s10.** La voz suma 906,1 s (antes 846,6 s): **+59,6 s**, casi todo en s10 (+46,4 s: las frases de Pezuela y del crédito público). Con los respiros y las colas del A4, el video pasaría de 17 min 13 s a unos 18 min 13 s; sigue bajo el máximo de 20 min.

Voz y ajustes, los de siempre: «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`), `eleven_v4`, estabilidad 0,65, similitud 0,8, una toma por escena con `scripts/narracion.py` (s06, dos tramos por el corte del silencio). Unos 6400 caracteres de ElevenLabs en total.

## La nota 30: qué era el cambio de tono de 8:57

No era un respiro insertado ni el corte del silencio: **era el arranque de la toma de s06**. En el A4, la ESC 5 termina en 8:49,7, sigue su cola de 5,6 s y a los 8:55,6 entra «Por eso Ulloa llegó a encarcelar.», la primera frase de otra toma. Dos cosas se juntaban:

1. **La entonación de la toma.** Medido en el audio (tono mediano de la voz): la última frase de s05 suena a 125 Hz y la toma vieja de s06 arrancaba a 105 Hz, **3,1 semitonos más abajo**. Es el salto que se oye.
2. **La frase.** Seis palabras que cerraban en punto, con su caída de final de párrafo, antes de decir a quién encarceló.

Qué se hizo: las tres primeras frases de la escena son ahora una sola, que sigue de largo hasta el hecho, y la toma nueva se eligió entre tres candidatas por su arranque. La elegida empieza a 119 Hz: **0,8 semitonos** bajo el final de s05. El corte del silencio de «y perdió» no se tocó.

Los otros diez cambios de escena, medidos igual (final de una toma contra arranque de la siguiente):

| Empalme | A4 | v5 |
|---|---|---|
| s00 → s01 | −3,5 st | −3,2 st |
| s01 → s02 | −1,0 st | −1,4 st |
| s02 → s03 | +0,1 st | +1,6 st |
| s03 → s04 | +2,2 st | +1,9 st |
| s04 → s05 | −3,1 st | −3,1 st (ninguna de las dos se regeneró) |
| **s05 → s06** | **−3,1 st** | **−0,8 st** |
| s06 → s07 | +2,2 st | +2,6 st |
| s07 → s08 | −0,1 st | −0,1 st |
| s08 → s09 | +0,8 st | +0,8 st |
| s09 → s10 | −1,3 st | −0,1 st |

**Quedan dos saltos del tamaño del que molestó a Gerson y que él no marcó**: s00 → s01 (1:15, «No era la primera vez…») y s04 → s05 (6:36, «Pero no solo se exprimía a los indios…»). En los dos la toma siguiente arranca unos 3 semitonos más abajo. Para s01 se probó otra toma con el final de s00 como contexto y arrancó igual de bajo (109 Hz), así que se dejó la primera. Arreglar s04 → s05 pide regenerar s05, que no cambió de texto: no se hizo. Que Gerson decida al oír. El de s06 → s07 sube después del cierre bajo de Alasta y de 20 s de cola: es un cambio de escena buscado.

## Frase por frase

Numeradas desde 1, como en `tomas_v4.md`. Entre paréntesis, el segundo de la toma nueva donde empieza la frase.

### s01

| # | v4 | v5 | Nota |
|---|---|---|---|
| 2 | «En mil setecientos treinta y cinco, el rey lo mandó a Quito con otro joven marino, Jorge Juan.» | «En mil setecientos treinta y cinco, **el rey Felipe Quinto** lo mandó a Quito con otro joven marino, Jorge Juan.» (3,4 s) | 9 (y 7). Q, p. 63 |

Las otras nueve, iguales.

### s02

| # | v4 | v5 | Nota |
|---|---|---|---|
| 2 | «Según Ulloa y Juan, desde mil seiscientos treinta y tres el rey vendía en el Perú los puestos de su tesoro.» | «Según Ulloa y Juan, desde mil seiscientos treinta y tres, **en el reinado de Felipe Cuarto, la Corona** vendía en el Perú los puestos de su tesoro.» (4,0 s) | 9. Año: Q, p. 70. Rey: Q, pp. 102 y 105, y fuente abierta |
| 6 | «Según Quiroz, el rey los vendía para pagar sus guerras en Europa…» | «Según Quiroz, **la Corona** los vendía para pagar sus guerras en Europa…» (24,7 s) | 9: la venta pasó por varios reyes |
| 12 | «Entonces, el rey vendía los cargos, y el que pagaba por uno…» | «Entonces, **la Corona** vendía los cargos, y el que pagaba por uno…» (59,9 s) | 9 |

### s03

| # | v4 | v5 | Nota |
|---|---|---|---|
| 3 | «No compró el cargo: el rey se lo dio como recompensa.» | «No compró el cargo: **Felipe Quinto, el primer rey Borbón,** se lo dio como recompensa.» (7,1 s) | 9 y 13. Q, p. 94 |
| 5 | «Se asoció con comerciantes de alto rango, nacidos en España, que metían mercancía de contrabando, contra un decreto del rey, en barcos franceses.» | 5: «Se asoció con comerciantes de alto rango, nacidos en España.» (19,7 s) · 6: «**Contra las órdenes de la Corona, ellos** metían mercancía de contrabando en barcos franceses.» (23,5 s) | De paso: la frase iba cortada en cinco tramos, y «un decreto del rey» no era un decreto único ni decía de qué rey. Q, p. 93 |

Lo que la v4 numeraba de la 6 a la 12 es ahora de la 7 a la 13.

### s06

| # | v4 | v5 | Nota |
|---|---|---|---|
| 1 | «Por eso Ulloa llegó a encarcelar.» · «En octubre de mil setecientos sesenta metió presos a los veedores, los encargados de vigilar la mina.» · «Los acusó de permitir que se explotara de forma peligrosa.» | «**Por eso, en octubre de mil setecientos sesenta, Ulloa metió presos a los veedores, los encargados de vigilar la mina, y los acusó de permitir que se explotara de forma peligrosa.**» (0,3 s) | 30. Q, p. 87 |
| 10 | «Pidió una y otra vez que lo relevaran…» | «**Ulloa pidió** una y otra vez que lo relevaran…» (61,7 s) | De paso: el sujeto de la frase anterior era el virrey |
| 14 | «Le mandó a Amat una última carta, con los delitos que el virrey había dejado sin castigo.» | «**Desde Panamá, Ulloa le escribió una última carta al propio Amat, y en ella le enumeró los delitos que Amat, como virrey, había dejado sin castigo.**» (82,9 s) | 33. Q, p. 90 y n. 74: la carta es a Amat, de frente, y los delitos son los que él dejó impunes |
| 15 | «En venganza, Amat metió preso a Juan de Alasta, su fiador, el que respondía por Ulloa con sus bienes.» | «En venganza, Amat metió preso a Juan de Alasta, **el fiador de Ulloa: el que respondía por él** con sus bienes.» (92,2 s) | De paso: «su fiador», después de Amat, parecía el de Amat |

El silencio de «y perdió» sigue en su sitio (frases 12 y 13; `cortes: {"s06": {"12": 2.0}}` en `narracion.json`, que cuenta desde 0). En la toma dura 2,3 s.

### s09

| # | v4 | v5 | Nota |
|---|---|---|---|
| 6 | «En los años de este episodio, según la década, la corrupción costó el equivalente a entre tres y seis de cada diez pesos del gasto.» | igual: **es la única vez que se dice la cifra** | 39 |
| 10 | «Entonces, según Quiroz, el abuso que denunció Ulloa costaba el equivalente a entre tres y seis de cada diez pesos del gasto.» | «Entonces, **según la cuenta de Quiroz, en los años en que Ulloa denunciaba el abuso, ese abuso costaba el equivalente a más de la mitad de lo que gastaba el virreinato.**» (54,4 s) | 39. Q, p. 125: 59 % del gasto en 1750-1759 y 55 % en 1760-1769 |

Se dejó la primera vez, que es donde entra la fila de monedas, y se cambió el «entonces» del cierre para que no repita: ahora cierra con el dato de las décadas de Ulloa, que estaba en pantalla y no en la voz.

### s10

| # | v4 | v5 | Nota |
|---|---|---|---|
| 1 | «Pero la colonia se acabó, y su sistema no.» | «**Pero cuando la colonia se acabó, su manera de gobernar siguió en pie.**» (0,3 s) | 40 |
| 2 | «En mil ochocientos veintiuno, el virrey Pezuela fue depuesto, según Quiroz, "por sus claras falencias, defectos militares y venalidad".» | igual | — |
| 3 | — | «**De esa venalidad hay un caso en una carta enviada de Lima en mil ochocientos dieciocho: a cambio de trescientos mil pesos de unos comerciantes, Pezuela permitió cargar azúcar y tabaco, libres de impuestos, en los barcos de una expedición militar.**» (13,7 s) | 41. Q, p. 121, n. 150 |
| 4 | — | «**De los virreyes que Quiroz compara, los que más ganancias privadas amasaron con el cargo fueron tres: Castelldosrius, Amat y Pezuela.**» (28,6 s) | 41. Q, p. 123 |
| 5 | «Lo depuso el general La Serna, y para Quiroz quizás fue el primer golpe militar moderno del Perú.» | «**A Pezuela** lo depuso el general La Serna, y para Quiroz…» (38,0 s) | Ya no va pegada a la frase 2 |
| 6 | «La colonia dejó también un crédito público: préstamos con interés que la élite le hacía al tesoro.» | «**La colonia dejó también deudas: los gastos militares vaciaban el tesoro del virreinato, y la élite de Lima prefería prestarle dinero antes que pagar impuestos directos.**» (45,3 s) | 42. Q, pp. 115, 119 y 129 |
| 7 | — | «**En mil setecientos setenta y siete se establecieron préstamos con interés: Quiroz lo llama un embrionario sistema de crédito público.**» (55,6 s) | 42. Q, pp. 115 y 119 |
| 8 | «La república se quedó con él.» | «La república se quedó **con el sistema y con la deuda**.» (63,6 s) | 42. Q, pp. 119 y 135-136 |
| 9-11 | «Y sus caudillos…» · «El informe secreto…» · «Un comerciante inglés…» | iguales | — |
| 12 | «Para entonces, el Perú ya le debía plata a Londres.» | «**Para ese año, el Perú ya se había prestado dinero en Londres, dos veces, en nombre de su independencia.**» (88,1 s) | 44. Q, pp. 130, 138 y 139 |
| 13-16 | «Entonces, la colonia se fue…» · «Y la plata piña…» · «Falta saber…» · «Próximo episodio: Saqueo patriota.» | iguales | — |

**Tres cosas para que Gerson decida en s10:**

1. **La cadena de oro de Pezuela (nota 41).** El libro sí da un hecho: el caso de 1818. Pero es lo que cuenta una carta de un vecino de Lima que lo llama «este déspota», no una sentencia, y la carta no dice que Pezuela se quedara con los 300 000 pesos. Por eso la voz dice «hay un caso en una carta» y no afirma un robo. Lo que sostiene la cadena es la frase 4: Quiroz lo pone, con Castelldosrius y Amat, entre los virreyes que más ganancias privadas amasaron. Propuesta: la cadena le cae recién en esa frase, con los tres medallones juntos.
2. **«Se había prestado dinero».** Es la frase de Gerson y es uso peruano (pedir prestado). Forma general, si la prefiere: «ya había pedido dinero prestado en Londres».
3. **La fecha del segundo préstamo.** El libro dice octubre de 1822 y **enero de 1825** (pp. 138 y 139), no 1824. La voz dice «dos veces» y no da los años; en pantalla, `1822` y `1825`.

## Tabla `reyes`

Qué rey corresponde a cada «el rey» de la voz. En negrita, los tres que la voz nombra y que necesitan cara.

| Toma · frase | Lo que dice la voz | Año | Rey | La voz lo nombra | Fuente |
|---|---|---|---|---|---|
| s01 · 2 | «el rey Felipe Quinto lo mandó a Quito» | 1735 | **Felipe V** (1700-1746) | **sí** | Q, p. 63 |
| s01 · 4 | «informar al rey sobre los lugares y su gente» | 1735 | Felipe V | no (el mismo de la frase 2) | Q, pp. 63-64 |
| s01 · 5 | «para los ministros de la Corona» | 1749 | Fernando VI (1746-1759) | no | Q, p. 60 |
| s01 · 8 | «el virrey, que gobernaba en nombre del rey» | — | la institución | no | Q, p. 72 |
| s02 · 2 | «en el reinado de Felipe Cuarto, la Corona vendía…» | 1633 | **Felipe IV** (1621-1665) | **sí** | Q, p. 70 (año); pp. 102 y 105, y fuente abierta (rey) |
| s02 · 3 | «hasta el de juez» | 1687 | Carlos II (1665-1700) | no | Q, p. 70; rey, fuente abierta |
| s02 · 7 | «el conde de Cañete lo compró» | década de 1690 | Carlos II | no | Q, p. 71 y n. 25 |
| s02 · 6 y 12 | «la Corona los vendía», «la Corona vendía los cargos» | 1633-1812 | varios: de Felipe IV a Fernando VII | no | Q, pp. 70-72 |
| s02 · 10 | «se abolió recién en mil ochocientos doce» | 1812 | **ninguno**: el libro no dice quién la abolió; no poner cara de rey | no | Q, p. 72; p. 119 |
| s03 · 3 | «Felipe Quinto, el primer rey Borbón, se lo dio como recompensa» | 1702 | **Felipe V** | **sí** | Q, p. 94 |
| s03 · 6 | «Contra las órdenes de la Corona» | 1705-1715 | Felipe V | no | Q, p. 93 y n. 79 |
| s04 · 1 | «el corregidor, la autoridad del rey en una provincia» | — | la institución (el cargo es de la década de 1560) | no | Q, p. 68 |
| s05 · 1, 2, 12, 17, 21 y 24 | «al rey, en su propia mina», «solo el rey podía comprarlo», «el rey cobraba su parte», «el almacén del rey», «el rey perdía dos veces», «el mercurio del rey» | 1758-1764 | Fernando VI hasta agosto de 1759; después, Carlos III (1759-1788) | no (s05 no se regeneró) | Q, p. 60, n. 1; p. 92; fechas, fuente abierta |
| s07 · 1 y 11 | «la Corona igual quiso reformar», «la Corona abolió» | 1777-1784 | Carlos III | no | Q, p. 116 |

Recortes que hacen falta: **Felipe V** (uno solo, sirve en s01 y en s03) y **Felipe IV**. Opcionales: Fernando VI y Carlos III para la ESC 5, Carlos II para Cañete. Rótulo de cada uno, una sola vez (§20.1): `FELIPE V · REY DE ESPAÑA, 1700-1746` (en la ESC 3 cambia a `FELIPE V · PRIMER REY BORBÓN, 1700-1746`) y `FELIPE IV · REY DE ESPAÑA, 1621-1665`.

## Rótulos definitivos (notas 12 y 13)

Están en `guion-v5.md`, sección «Rótulos definitivos». En corto:

**ESC 2, cuadro de 1812.** De cuatro cajas de texto quedan una caja y dos recortes.

| Texto del A4 | Qué pasa |
|---|---|
| «se abolió la venta de cargos» y «casi dos siglos de cargos en venta» | **Una sola ficha**: `1812 · SE ABOLIÓ LA VENTA DE CARGOS` y, debajo, `EN VENTA DESDE 1633: CASI DOS SIGLOS` |
| «la Corona vende los cargos para pagar sus guerras en Europa» | **Pasa a imagen**: recorte de soldados y cañones de un grabado europeo, con la flecha de monedas que cruza el Atlántico. Etiqueta: `GUERRAS EN EUROPA`. Entra en su frase (s02 · 6), no en 1812 |
| «el que pagó por el cargo viene a recuperarlo» | **Pasa a imagen, sin texto**: una mano deja una bolsa en el mostrador y saca de la caja una más grande. Entra en s02 · 12, que es la frase que lo dice |
| `CARGO VENAL = CARGO QUE SE COMPRABA` | Se queda en la pizarra, sin nada encima |
| Rótulo del riel `EL REY VENDE CARGOS DEL TESORO` | Pasa a `SE VENDEN LOS CARGOS DEL TESORO`; el rey va en su recorte, sobre 1633 |

**ESC 3, Castelldosrius.** Una presentación y una ficha.

| Pieza | Texto |
|---|---|
| Bajo el medallón, **una sola vez** | `MARQUÉS DE CASTELLDOSRIUS · VIRREY DEL PERÚ, 1707-1710` |
| Ficha de datos, un solo bloque al lado; las líneas entran con la voz | `1702 · EL CARGO, EN RECOMPENSA` · `«FUERTEMENTE ENDEUDADO»` · `TAL VEZ CONTABA CON RECUPERAR SU FORTUNA` |
| Recorte del rey, junto a la primera línea | `FELIPE V · PRIMER REY BORBÓN, 1700-1746`, con flecha de cargo al medallón. Reemplaza las cajas «el rey le dio el cargo» y «primer rey Borbón» |
| **Pasa a imagen** | «Endeudado»: recorte de pagarés o de una bolsa vacía, sin texto |
| Se quita | El nombre repetido abajo a la izquierda y el nombre sobre la barra del riel |

**ESC 10, crédito público (nota 42).** Un solo rótulo: `PRÉSTAMOS CON INTERÉS AL TESORO · DESDE 1777`. No se repite en el recorte de arriba.

## Para el animatic

Lo que cambia para quien toque `animatic_construir.py` y `animatic_escenas.py` (no se tocaron aquí).

**Respiros de montaje (`RESP`: frase después de la cual va, contando desde 0).** Cambian los índices de tres escenas:

| Escena | A4 | v5 | Frase |
|---|---|---|---|
| s03 | `(4, 4.0)` | `(5, 4.0)` | «…en barcos franceses.» |
| s03 | `(5, 1.5)` | `(6, 1.5)` | «…la cuarta parte.» |
| s03 | `(9, 14.0)` | `(10, 14.0)` | «…esperando su apelación.» |
| s06 | `(4, 3.0)` | `(2, 3.0)` | «…y cortó su proceso.» |
| s06 | `(10, 5.0)` | `(8, 5.0)` | «…para su bolsillo.» |
| s10 | `(6, 2.5)` | `(9, 2.5)` | «…en Londres.» |
| s10 | `(9, 2.0)` | `(12, 2.0)` | «…sus redes de favores.» |
| s10 | `(10, 3.5)` | `(13, 3.5)` | «…barcos de guerra británicos.» |

s01, s02 y s09 conservan sus índices.

**Anclas que ya no están en la voz** (texto exacto del A4 → texto de la v5):

| Escena | Ancla del A4 | Ancla de la v5 |
|---|---|---|
| s01 | «el rey lo mandó a Quito» | «el rey Felipe Quinto lo mandó a Quito» |
| s02 | «Entonces, el rey vendía» · «el rey vendía los cargos» | «Entonces, la Corona vendía» · «la Corona vendía los cargos» |
| s06 | «Ulloa llegó a encarcelar» | «Ulloa metió presos a los veedores» |
| s06 | «Le mandó a Amat una última carta» | «Ulloa le escribió una última carta» |
| s06 | «su fiador» | «el fiador de Ulloa» |
| s09 | «Entonces, según Quiroz» | «Entonces, según la cuenta de Quiroz» |
| s10 | «un crédito público» | «La colonia dejó también deudas» (o «préstamos con interés», en la frase 7) |
| s10 | «Para entonces» · «ya le debía plata a Londres» | «Para ese año» · «ya se había prestado dinero en Londres» |

Salieron de comparar las cadenas de `animatic_escenas.py` con la voz del A4 y con la nueva; conviene correr el constructor, que falla si queda alguna. En `linea.json` ya se cambió el `ancla_voz` de nueve hitos (`h-venta-1633`, `h-recompensa-1702`, `h-mision-1735`, `h-veedores-1760`, `h-carta-panama-1764`, `h-credito-1777`, `h-credito-1815`, `h-prestamo-1822` y `h-alasta-preso`); no se tocó nada más de ese archivo (sus campos `version` y `guion` siguen diciendo v4).

**Piezas nuevas que piden las frases nuevas** (están en «Piezas y anclas» de `guion-v5.md`): en s10, la bolsa de `300 000 PESOS` con la tira `SEGÚN UNA CARTA DE 1818`, el azúcar y el tabaco al barco, los tres medallones juntos (Castelldosrius, Amat y Pezuela), el cofre del tesoro que se vacía hacia los soldados y los nobles y mercaderes de Lima que le prestan; en s09, las dos barras de Ulloa encendidas (`1750-59 · 59 %` y `1760-69 · 55 %`); en s06, la flecha de la carta **hacia Amat**.

## Cotejo de las tomas

Cada toma se cotejó con el guion de tres maneras: Scribe (dentro de `narracion.py`), faster-whisper `small` (`scripts/marcas_voz.py`, de donde sale `voz_palabras.json`) y, en las frases dudosas, faster-whisper `medium`.

| Toma | Duración | LUFS | Guion (Scribe) | faster-whisper `small` | Diferencias |
|---|---|---|---|---|---|
| s01 | 51,19 s | −15,8 | 99 % | 99,0 % | Solo de escritura («vi rey») |
| s02 | 65,91 s | −15,9 | 99 % | 96,7 % | Escritura («IV», «Kiros», «sobretodo»). Whisper oyó «vendía **a** los cargos» en la frase 12; Scribe y whisper `medium` oyen «vendía los cargos»: está bien |
| s03 | 63,29 s | −16,0 | 98 % | 99,1 % | Escritura («embarcos»). Scribe no reconoció «Castelldosrius» en la frase 2 y cortó la frase un segundo antes: el `hasta` de esa frase en `narracion_tiempos.json` se corrigió a mano, de 5,64 a 6,6 s (medido en la onda) |
| s06 | 102,45 s | −16,0 | 99 % | 98,5 % | Escritura («10 .000», «Guancavelica») |
| s09 | 63,75 s | −15,8 | 100 % | 97,3 % | Escritura («virrey nato», «Uyoa») |
| s10 | 118,23 s | −15,8 | 99 % | 98,6 % | Escritura. **Se regeneró una vez**: en la primera toma, whisper `small` y `medium` oían «un comerciante inglés **me** editó» (Scribe, «lo editó»). En la segunda, los tres oyen «lo editó» |

Ninguna palabra equivocada en las tomas que quedaron. Para el oído de Gerson: en s10, «saliendo a escondidas» suena con la «a» pegada (igual que en el A4) y «Pezuela» se oye con ese; en s02 y s03, «Felipe Cuarto» y «Felipe Quinto» se oyen completos.

Pausas: todas las de 1 s o más quedaron como las pide el guion (el script las garantiza con el aire de la toma). No hay respiros de montaje nuevos.

## Para quien continúe

1. `narracion_construir.py` lee `guion-v5.md` y ya tiene `EMOCION` y `CORTES` al día. `narracion.json` salió de ahí.
2. `scripts/narracion.py` necesita `public/videos/005-la-plata-y-el-mercurio/voz-provisional/tiempos.json`, que se calcula desde `narracion.json`: se volvió a generar con `scripts/tiempos_desde_narracion.py` (las cinco escenas que no cambian quedaron idénticas).
3. La toma de s06 que quedó (`voz-pruebas/tomas/s06-toma0.mp3`) y la de s10 se pidieron a la API con el final de la escena anterior como `previous_text`, por fuera del script, y se dejaron en la carpeta de tomas para que `narracion.py` las montara. En s01 el contexto no cambió el arranque. Si se regeneran con el script solo, hay que volver a medir el empalme de s05 con s06.
4. Falta, y no es de esta tarea: mover los beats (`scripts/beats_a_la_voz.py`), rehacer el animatic con los índices de arriba, los subtítulos y los capítulos de `publicacion.md` (cambian de tiempo desde la ESC 2).
5. Las voces del A4 no se conservaron en el repositorio más que en git (`git show HEAD:historia/public/videos/005-la-plata-y-el-mercurio/voz/s06.mp3`).
