# Tomas de voz · Ep. 1 · qué cambia de `narracion.json` a `guion-v4.md` (1 de diciembre de 2026)

Una toma por escena (`CLAUDE.md` §1.1). Una escena con una sola frase nueva se genera entera de nuevo. **No se generó ninguna toma**: esto es la lista para el paso 5 de `../DIRECCION_EXPEDIENTE.md` §18, después del visto bueno de Gerson.

| Toma | Estado | Frases | Qué cambia |
|---|---|---|---|
| s00 | **cambia** | 12 → 13 | Una frase nueva, la 11 |
| s01 | igual | 10 | — |
| s02 | igual | 12 | — |
| s03 | igual | 12 | — |
| s04 | igual | 13 | — |
| s05 | **cambia** | 11 → 23 | Se reescribe: doce frases nuevas y cuatro que cambian |
| s06 | igual | 17 | — (se conserva el corte que garantiza el silencio) |
| s07 | igual | 15 | — |
| s08 | igual | 17 | — |
| s09 | igual | 10 | — |
| s10 | **cambia** | 11 → 13 | Dos frases nuevas, la 11 y la 12; una pausa más corta |

**Se regeneran tres tomas: s00, s05 y s10.** Voz y ajustes, los mismos (`eleven_v4`, estabilidad 0,65, similitud 0,8). Texto nuevo: unas 215 palabras; duración nueva estimada: +77 s.

## s00

| # | `narracion.json` | v4 | Marca |
|---|---|---|---|
| 1-10 | de «Huancavelica, mil setecientos cincuenta y ocho.» a «Un trabajador libre de la mina recibía unos doscientos.» | igual | IGUAL |
| 11 | — | «Con este caso empieza el primer capítulo del libro de Alfonso Quiroz, Historia de la corrupción en el Perú.» (pausa 0,8 s) | NUEVA |
| 12 | «Para responder esa pregunta, aquí se abre un expediente.» | igual | IGUAL |
| 13 | «De cada persona de esta historia vamos a anotar qué hizo, a quién perjudicó y qué le pasó.» | igual | IGUAL |

Emoción: `[calm] [serious]` como las vecinas; la pregunta (frase 4) sigue siendo la única que baja.

## s05

| # | `narracion.json` | v4 | Marca |
|---|---|---|---|
| 1 | «Pero no solo se exprimía a los indios: también al rey, en su propia mina.» | igual | IGUAL |
| 2 | «El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo.» | igual | IGUAL |
| 3 | «Para asegurarse esa compra, el tesoro real les adelantaba dinero a los mineros.» | «…a los mineros de Huancavelica.» (pausa 1,5 s) | CAMBIA |
| 4 | — | «¿Y para qué servía ese mercurio?» | NUEVA |
| 5 | — | «En las minas de plata, el mineral se molía y se mezclaba con mercurio.» | NUEVA |
| 6 | — | «El mercurio se pega a la plata y la separa de la piedra.» | NUEVA |
| 7 | — | «Esa pasta de plata y mercurio se exprimía y después se calentaba.» | NUEVA |
| 8 | — | «Con el calor, el mercurio se iba en vapor, y una parte se recogía para usarla otra vez.» | NUEVA |
| 9 | — | «Lo que quedaba era una masa de plata esponjosa, en forma de cono: la piña.» (pausa 2,5 s) | NUEVA |
| 10 | — | «Pero una piña todavía no era plata legal.» | NUEVA |
| 11 | «Al fundir la plata en barras selladas, se le pagaba al rey la quinta parte: el quinto real.» | «Había que llevarla a la fundición oficial, donde la fundían en barras.» | CAMBIA (se parte en tres) |
| 12 | | «De cada cinco partes, una era para el rey: el quinto real.» | CAMBIA |
| 13 | | «Pagado el quinto, a la barra le ponían un sello, y a eso se le llamaba quintar.» | CAMBIA |
| 14 | — | «La ley prohibía vender la plata antes de quintarla.» (pausa 1,5 s) | NUEVA |
| 15 | — | «Ahí entraba el fraude.» | NUEVA |
| 16 | «Según Ulloa, los mineros lo vendían por su cuenta a particulares, que lo usaban para refinar a escondidas.» | «Según Ulloa, los mineros de Huancavelica vendían mercurio por su cuenta a particulares, en vez de entregarlo al almacén del rey.» | CAMBIA |
| 17 | «La plata que no pasaba por esa fundición quedaba como plata piña: sin sellar y sin quintar.» | «Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto.» | CAMBIA |
| 18 | «Con ella, los comerciantes de Lima pagaban el contrabando.» | «Y una piña sin quintar servía para comprar: era el medio preferido para pagar la mercancía de contrabando.» | CAMBIA |
| 19 | | «Según Quiroz, los que más ganaban con ese contrabando eran los comerciantes de Lima.» | CAMBIA |
| 20 | «Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía.» | igual (pausa de 1,5 a 2 s) | IGUAL |
| 21 | «Y según Ulloa, las deudas de los mineros pasaron años sin cobrarse, por un descuido fraudulento.» | igual | IGUAL |
| 22 | «Algunos sacaban mineral de la misma roca que sostenía la mina, y tapaban el hueco con desmonte.» | igual | IGUAL |
| 23 | «Entonces, el virrey cobraba su premio, el corregidor exprimía a los indios, y el mercurio del rey terminaba haciendo plata para otros.» | igual | IGUAL |

Emoción: `[calm] [serious]` en toda la escena. Las frases 4 a 9 son la explicación: piden el tono de quien enseña algo con las manos, sin subir. Si la toma sale apurada, se parte la generación en dos párrafos largos con el aire garantizado en la pausa de 2,5 s (como el corte de s06), a decidir al oírla.

Palabras que conviene revisar al oír: «piña» (que no suene a fruta por el tono), «quintar» y «quintarla» (que no se oiga «quitarla»), «azogue» no aparece en esta toma.

## s10

| # | `narracion.json` | v4 | Marca |
|---|---|---|---|
| 1-9 | de «Pero la colonia se acabó, y su sistema no.» a «Para entonces, el Perú ya le debía plata a Londres.» | igual | IGUAL |
| 10 | «Entonces, la colonia se fue, pero dejó sus militares, sus préstamos y sus redes de favores.» (pausa 1,5 s) | igual (pausa 1 s) | IGUAL en texto |
| 11 | — | «Y la plata piña siguió saliendo a escondidas, ahora en barcos de guerra británicos.» (pausa 1,5 s) | NUEVA |
| 12 | — | «Falta saber quién pagó la guerra de la independencia, y a dónde fue a parar la plata.» (pausa 1,2 s) | NUEVA |
| 13 | «Próximo episodio: Saqueo patriota.» | igual | IGUAL |

Emoción: `[calm] [warm]`; la frase 12 baja (`[serious] [softly]`): es la pregunta que queda.

## Para quien regenere

1. Apuntar `narracion_construir.py` a `guion-v4.md` y poner en `EMOCION` 13 frases en `s00`, 23 en `s05` y 13 en `s10` (con la 12 de `s10` en bajo). El script avisa si una frase no coincide.
2. Generar solo `s00`, `s05` y `s10`; las otras ocho conservan su MP3.
3. Medir (`narracion_tiempos.json`), mover los beats a la voz y rehacer la escaleta: la ESC 5 pasa de unos 64 s a unos 125 s de voz, y hay que comprobar que ningún tramo pase de 25 s sin una pausa de párrafo (tiene cinco pausas de 1,5 s o más).
4. Los subtítulos y los capítulos de `publicacion.md` cambian de tiempo desde la ESC 5.
5. Si Gerson no aprueba la frase 11 de `s00`, esa toma no se regenera y quedan dos.
