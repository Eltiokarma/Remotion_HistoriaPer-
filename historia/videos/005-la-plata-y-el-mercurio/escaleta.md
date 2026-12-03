# Escaleta — 005-la-plata-y-el-mercurio · Ep. 1 · La plata y el mercurio

Generada con `npm run escaleta` a partir de `escenas.json`, los tiempos de la voz (`narracion_tiempos.json` o, si no hay, los de la provisional) y el guion. No se edita a mano: se vuelve a generar cada vez que cambia algo.

Columnas: **t** = minuto del video · **Voz** = cada frase cuando empieza · **Imagen** = cada beat (lo que cambia en pantalla) · **Sonido** = música, ambientes y silencios. Las palabras de la voz están escritas como las lee el TTS (números en letras, nombres extranjeros como suenan).

## Resumen por escena

| Escena | Componente | Empieza | Dura | Voz | Voz seguida máx. | Palabras/min | Palabras por frase | Frase más larga | Pausas de párrafo | Nombres y cifras | Cambios de imagen | Semáforo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| s00 | Riel | 0:00.0 | 74 s | 76 % | 14 s | 168 | 14.2 | 19 | 5 | 7 (6.3/min) | 0 (0.0/min) | 🟡 6.3 datos/min |
| s01 | Riel | 1:14.4 | 66 s | 67 % | 19 s | 168 | 14.3 | 20 | 3 | 19 (22.3/min) | 0 (0.0/min) | 🟡 22.3 datos/min |
| s02 | Riel | 2:20.6 | 76 s | 72 % | 23 s | 164 | 15.0 | 27 | 6 | 10 (9.1/min) | 0 (0.0/min) | 🟡 frase de 27 palabras · 9.1 datos/min |
| s03 | Riel | 3:37.1 | 86 s | 63 % | 18 s | 161 | 13.1 | 24 | 4 | 12 (11.4/min) | 0 (0.0/min) | 🟡 11.4 datos/min |
| s04 | Riel | 5:03.5 | 95 s | 73 % | 21 s | 162 | 16.4 | 19 | 5 | 7 (5.3/min) | 0 (0.0/min) | 🟢 |
| s05 | Riel | 6:38.1 | 147 s | 70 % | 24 s | 172 | 14.5 | 22 | 6 | 5 (2.5/min) | 0 (0.0/min) | 🟢 |
| s06 | Riel | 9:05.5 | 164 s | 70 % | 20 s | 154 | 14.0 | 31 | 9 | 14 (6.2/min) | 2 (0.9/min) | 🟡 frase de 31 palabras · 6.2 datos/min |
| s07 | Riel | 11:49.7 | 102 s | 79 % | 23 s | 151 | 13.8 | 23 | 5 | 17 (11.0/min) | 0 (0.0/min) | 🟡 11.0 datos/min |
| s08 | Riel | 13:31.5 | 128 s | 65 % | 33 s | 164 | 15.4 | 25 | 5 | 3 (1.9/min) | 0 (0.0/min) | 🟡 voz seguida 33 s |
| s09 | Riel | 15:39.1 | 110 s | 79 % | 17 s | 157 | 15.7 | 25 | 8 | 9 (5.3/min) | 0 (0.0/min) | 🟢 |
| s10 | Riel | 17:28.7 | 135 s | 78 % | 37 s | 150 | 18.4 | 41 | 7 | 8 (4.1/min) | 0 (0.0/min) | 🟡 voz seguida 37 s · frase de 41 palabras |

Total: 19:43.9. Semáforo (src/direction/ritmo.ts → ENSENAR): voz seguida ≤ 25 s, frases ≤ 25 palabras, ≤ 6 nombres y cifras por minuto, voz ≤ 80 % de la escena. 🟢 cumple · 🟡 una o dos alertas · 🔴 tres o más · ⚪ fuera del semáforo a propósito (excepción declarada).


## s00 · gancho: Huancavelica, 1758; se abre el expediente — `Riel` · 0:00.0–1:14.4 (74.4 s)

- **Cambio:** de «llega un gobierno nuevo» a «el que llegó a limpiar es el acusado, y se abre un expediente para saber qué le pasó a cada uno»
- **Intención:** yuxtaposición: 30 000 pesos del interino junto a los 200 del trabajador libre. El episodio abre en el mapa del virreinato: se ubica Huancavelica, cae el medallón de Ulloa y la cámara entra una sola vez a la villa (nota 1)
- **Intensidad:** 3 · **Música:** ausente hasta la pregunta → presente (pedal, luego tensión) → sale antes del corte
- **Semáforo para enseñar:** 🟡 6.3 datos/min
- **Métricas:** voz el 76 % del tiempo · tramo más largo sin pausa de párrafo: 13.9 s · 185 palabras · 168 por minuto · 13 frases de 14.2 palabras en promedio (la más larga: 19) · 5 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (7):** Ulloa · América · Según Ulloa · mil · cincuenta y ocho · treinta mil · seis

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 0:00.3 | Huancavelica, mil setecientos cincuenta y ocho. |  |  |
| 0:03.7 | Antonio de Ulloa llega a gobernar este pueblo y su mina, e intenta limpiarla. |  |  |
| 0:08.3 | En menos de seis años, el acusado es él. |  |  |
| 0:12.1 | Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo? |  |  |
| 0:15.5 |  |  | música s00-m2.mp3 (nivel 1, mezcla en la pista) |
| 0:21.3 | Ulloa era marino y hombre de ciencia, y la mina era la única fuente importante de mercurio en América. |  |  |
| 0:27.3 | A ese metal también se le llamaba azogue, y era fundamental para refinar la plata. |  |  |
| 0:33.1 | Hasta que llegó Ulloa, mandaba un gobernador interino, es decir, provisional, y ese interino tenía que entregarle las cuentas. |  |  |
| 0:40.2 | No se las entregó: ni las del tesoro, ni las de los mineros, ni las del mercurio. |  |  |
| 0:45.6 | Según Ulloa, el interino había ganado por medios ilícitos más de treinta mil pesos al año. |  |  |
| 0:50.8 | Un trabajador libre de la mina recibía unos doscientos. |  |  |
| 0:55.0 | Con este caso empieza el primer capítulo del libro de Alfonso Quiroz, Historia de la corrupción en el Perú. |  |  |
| 1:00.6 | Para responder esa pregunta, aquí se abre un expediente. |  |  |
| 1:03.8 | De cada persona de esta historia vamos a anotar qué hizo, a quién perjudicó y qué le pasó. |  |  |

## s01 · el informe secreto — `Riel` · 1:14.4–2:20.6 (66.2 s)

- **Cambio:** de «la colonia era un orden» a «dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo»
- **Intensidad:** 1 · **Música:** ausente al abrir → presente → pedal en la cita → presente → sale; mascotas presente en la cola
- **Semáforo para enseñar:** 🟡 22.3 datos/min
- **Métricas:** voz el 67 % del tiempo · tramo más largo sin pausa de párrafo: 18.8 s · 143 palabras · 168 por minuto · 10 frases de 14.3 palabras en promedio (la más larga: 20) · 3 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (19):** Ulloa · Quito · Jorge Juan · Tierra · Corona · Empieza · Perú · Quiroz · Huancavelica · A2 · 2 · 1 · 2026 · 12 · 01 · mil · treinta y cinco · cuarenta y nueve · cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 1:14.7 | No era la primera vez que Ulloa denunciaba algo así. |  |  |
| 1:17.6 |  |  | música s01-m2a.mp3 (nivel 1, mezcla en la pista) |
| 1:19.8 | En mil setecientos treinta y cinco, el rey Felipe Quinto lo mandó a Quito con otro joven marino, Jorge Juan. |  |  |
| 1:26.1 | Iban a ayudar a unos científicos franceses a medir la forma de la Tierra. |  |  |
| 1:30.3 | Pero llevaban además una orden aparte: informar al rey sobre los lugares y su gente. |  |  |
| 1:40.7 | En mil setecientos cuarenta y nueve escribieron un informe secreto para los ministros de la Corona. |  |  |
| 1:45.9 | Hacia el final, lo dijeron en una línea: |  |  |
| 1:48.5 | «Empieza el abuso del Perú desde aquellos que debieran corregirlo». |  |  |
| 1:53.6 | Hablaban del virrey, que gobernaba en nombre del rey, coludido con los grupos de poder de aquí. |  |  |
| 1:58.8 | Para Quiroz, ese informe puede considerarse un texto fundador de la tradición anticorrupción. |  |  |
| 2:01.6 |  | _tira:_ TEXTO FUNDADOR DE LA TRADICIÓN ANTICORRUPCIÓN · SEGÚN QUIROZ |  |
| 2:05.0 | Antes de volver a Huancavelica, hay que ver cómo funcionaba ese abuso por dentro: ahí está por qué Ulloa perdió. |  |  |
| 2:13.1 |  |  | música s01-m2b.mp3 (nivel 1, mezcla en la pista) |

## s02 · cargos en venta — `Riel` · 2:20.6–3:37.1 (76.5 s)

- **Cambio:** de «el rey nombraba a sus funcionarios» a «la Corona les vendía el cargo para pagar sus guerras»
- **Intensidad:** 3 · **Música:** ausente → una nota en «premio» → ausente
- **Semáforo para enseñar:** 🟡 frase de 27 palabras · 9.1 datos/min
- **Métricas:** voz el 72 % del tiempo · tramo más largo sin pausa de párrafo: 23.2 s · 180 palabras · 164 por minuto · 12 frases de 15.0 palabras en promedio (la más larga: 27) · 6 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (10):** Según Ulloa y Juan · Perú · Según Quiroz · Europa · Cañete · Lima · Quiroz · mil · treinta y tres · cincuenta mil

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 2:20.9 | Pero el abuso que denunciaban venía de mucho antes. |  |  |
| 2:27.6 | Según Ulloa y Juan, desde mil seiscientos treinta y tres, en el reinado de Felipe Cuarto, la Corona vendía en el Perú los puestos de su tesoro. |  |  |
| 2:36.0 | Después sumó otros más altos, hasta el de juez. |  |  |
| 2:39.0 | Los compradores eran sobre todo criollos ricos, nacidos aquí. |  |  |
| 2:42.7 | A eso se le llamaba un cargo venal: un cargo que se pagaba para obtenerlo. |  |  |
| 2:48.3 | Según Quiroz, la Corona los vendía para pagar sus guerras en Europa sin cobrarles más impuestos a las élites de aquí. |  |  |
| 2:55.7 | Se llegó a vender hasta el cargo de virrey: el conde de Cañete lo compró por doscientos cincuenta mil pesos. |  |  |
| 3:01.8 | Murió antes de llegar a Lima. |  |  |
| 3:05.6 | Según Quiroz, una carta anónima de mil seiscientos sesenta lo explicaba: el que compraba un cargo también vendía. |  |  |
| 3:13.1 | Esa práctica se abolió recién en mil ochocientos doce. |  |  |
| 3:17.1 | Para lo que el virrey ganaba ilegalmente desde su puesto, Quiroz usa una palabra: su premio. |  |  |
| 3:22.6 |  |  | música s02-m2.mp3 (nivel 1, mezcla en la pista) |
| 3:25.0 | Entonces, la Corona vendía los cargos, y el que pagaba por uno venía a sacar de él lo que había pagado. |  |  |

## s03 · el virrey que llegó endeudado — `Riel` · 3:37.1–5:03.5 (86.4 s)

- **Cambio:** de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo»
- **Intensidad:** 3 · **Música:** ausente → presente (tensión) → chacona → suspensión en el gato → presente → protagonista (14 s) → se apaga
- **Semáforo para enseñar:** 🟡 11.4 datos/min
- **Métricas:** voz el 63 % del tiempo · tramo más largo sin pausa de párrafo: 18.2 s · 170 palabras · 161 por minuto · 13 frases de 13.1 palabras en promedio (la más larga: 24) · 4 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (12):** Ulloa · Lima · Castelldosrius · Quiroz · Perú · España · Madrid · mil · siete · tres millones · diez · cien millones

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 3:37.4 | Un ejemplo de antes de Ulloa. |  |  |
| 3:39.3 |  |  | música s03-m2a.mp3 (nivel 1, mezcla en la pista) |
| 3:39.6 | En mil setecientos siete llegó a Lima el virrey marqués de Castelldosrius. |  |  |
| 3:44.2 | No compró el cargo: Felipe Quinto, el primer rey Borbón, se lo dio como recompensa. |  |  |
| 3:49.5 | Pero llegaba, dice Quiroz, «fuertemente endeudado», y tal vez contaba con recuperar su fortuna en el Perú. |  |  |
| 3:56.8 | Se asoció con comerciantes de alto rango, nacidos en España. |  |  |
| 4:00.6 | Contra las órdenes de la Corona, ellos metían mercancía de contrabando en barcos franceses. |  |  |
| 4:10.2 | De ese negocio, de unos tres millones de pesos, el virrey se quedó con la cuarta parte. |  |  |
| 4:18.2 |  |  | música s03-m2b.mp3 (nivel 1, mezcla en la pista) |
| 4:18.9 | Lo denunciaron comerciantes rivales. |  |  |
| 4:21.2 | En Madrid, el fiscal del caso calculó que, en diez años, los franceses se habían llevado cerca de cien millones de pesos en plata. |  |  |
| 4:29.1 | Y sostuvo que el palacio del virrey se había convertido en un «burdel». |  |  |
| 4:33.9 | Castelldosrius fue separado del cargo, una sanción con pocos precedentes, y murió en Lima esperando su apelación. |  |  |
| 4:54.3 | Pero, en las cuentas de Quiroz, lo del virrey era de las partes más chicas. |  |  |
| 4:59.2 | Lo grueso se sacaba más abajo. |  |  |

## s04 · lo que se sacaba desde abajo — `Riel` · 5:03.5–6:38.1 (94.6 s)

- **Cambio:** de «el cargo cuesta» a «el cargo se recupera exprimiendo a los indios, y al final se compra al juez»
- **Intención:** cada concepto llega con su imagen; al «Entonces», los tres pasos quedan juntos en el extremo izquierdo del riel
- **Intensidad:** 3 · **Música:** presente (arpa) → ausente en la mita y la lámpara → bajo → presente → termina antes del corte
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 73 % del tiempo · tramo más largo sin pausa de párrafo: 20.9 s · 213 palabras · 162 por minuto · 13 frases de 16.4 palabras en promedio (la más larga: 19) · 5 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (7):** Según Ulloa y Juan · Huancavelica · Guamán Poma · Ulloa y Juan · mil · sesenta · tres

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 5:03.5 |  |  | música s04-m2a.mp3 (nivel 1, mezcla en la pista) |
| 5:03.8 | Abajo estaba, por ejemplo, el corregidor, la autoridad del rey en una provincia. |  |  |
| 5:09.0 | Él cobraba el tributo, el pago anual que la ley les imponía a los indios varones adultos. |  |  |
| 5:14.3 | Según Ulloa y Juan, se lo exigía también a los que la ley dejaba fuera. |  |  |
| 5:18.5 | Y con ayuda de caciques y curas llevaba doble cuenta: reportaba menos indios y se quedaba con la diferencia. |  |  |
| 5:28.2 | Además estaba el reparto: el corregidor obligaba a los indios a comprarle mercancías y mulas a precios exorbitantes. |  |  |
| 5:39.7 | Las quejas contra ese cargo venían desde que se creó, en la década de mil quinientos sesenta. |  |  |
| 5:47.6 | Y estaba la mita, el trabajo forzado de los indios en las minas. |  |  |
| 5:51.5 | Ya en mil seiscientos veintidós se denunciaba que en Huancavelica los derrumbes mataban a muchos indios. |  |  |
| 5:58.8 |  |  | música s04-m2b.mp3 (nivel 1, mezcla en la pista) |
| 5:59.1 | Unos años antes, el cronista indígena Guamán Poma había dibujado los abusos de corregidores y curas. |  |  |
| 6:05.0 | Quiroz considera su obra el primer tratado contra la corrupción que causaba el maltrato a los indios. |  |  |
| 6:13.2 | Al terminar su mandato, cada autoridad pasaba por un juicio de residencia, una revisión de lo que había hecho. |  |  |
| 6:19.2 | Pero, según Ulloa y Juan, corregidores y virreyes simplemente sobornaban al juez para evitar el castigo. |  |  |
| 6:26.3 | Entonces, el ciclo tenía tres pasos: pagar por el cargo, recuperarlo desde abajo y comprar al juez. |  |  |

## s05 · la mina del rey — `Riel` · 6:38.1–9:05.5 (147.4 s)

- **Cambio:** de «la mina da plata al rey» a «el mercurio del rey hacía plata que no pasaba por el rey»
- **Intención:** la secuencia propia del episodio: un recorrido de la mina al almacén y cuatro fotos bajo 1758, una por paso; al «ahí entraba el fraude» se ven todas juntas, como esquema, y el fraude se cuelga al lado
- **Intensidad:** 4 · **Música:** ausente → protagonista (chacona) → presente/protagonista en los respiros → se corta → presente (tensión) → bajo → pedal → ausente en la roca → pedal que pasa el corte
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 70 % del tiempo · tramo más largo sin pausa de párrafo: 23.7 s · 348 palabras · 172 por minuto · 24 frases de 14.5 palabras en promedio (la más larga: 22) · 6 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (5):** Corona · Según Ulloa · Lima · Ulloa · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 6:38.4 | Pero no solo se exprimía a los indios: también al rey, en su propia mina. |  |  |
| 6:42.8 |  |  | música s05-m2a.mp3 (nivel 1, mezcla en la pista) |
| 6:47.8 | El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo. |  |  |
| 6:53.2 | Para asegurarse esa compra, el tesoro real les adelantaba dinero a los mineros de Huancavelica. |  |  |
| 6:59.6 | ¿Y para qué servía ese mercurio? |  |  |
| 7:01.6 | Para sacar la plata, el mineral se molía y se mezclaba con mercurio. |  |  |
| 7:05.7 | El mercurio se pega a la plata y la separa de la piedra. |  |  |
| 7:11.6 | Esa pasta de plata y mercurio se exprimía en un paño y después se calentaba. |  |  |
| 7:16.1 | Con el calor, el mercurio se iba en vapor, y una parte se recogía para usarla otra vez. |  |  |
| 7:24.3 | Lo que quedaba era una masa de plata esponjosa, en forma de cono: la piña. |  |  |
| 7:31.3 | Pero una piña todavía no era plata legal. |  |  |
| 7:34.0 | Había que llevarla a la fundición oficial, donde la fundían en barras. |  |  |
| 7:38.0 | Allí el rey cobraba su parte: el quinto real. |  |  |
| 7:41.3 | El nombre venía de cuando era la quinta parte; en los años de Ulloa, en el Perú ya se pagaba la décima. |  |  |
| 7:47.1 | Pagar esa parte se llamaba quintar, y la barra ya quintada salía con su sello. |  |  |
| 7:54.3 | La ley prohibía vender la plata antes de quintarla. |  |  |
| 7:58.6 | Ahí entraba el fraude. |  |  |
| 8:00.1 | Según Ulloa, los mineros de Huancavelica vendían mercurio por su cuenta a particulares, en vez de entregarlo al almacén del rey. |  |  |
| 8:02.0 |  |  | música s05-m2b.mp3 (nivel 1, mezcla en la pista) |
| 8:07.1 | Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto. |  |  |
| 8:14.2 | Y una piña sin quintar servía para comprar: era el medio preferido para pagar la mercancía de contrabando. |  |  |
| 8:25.3 | Según Quiroz, los que más ganaban con ese contrabando eran los comerciantes de Lima. |  |  |
| 8:30.0 | Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía. |  |  |
| 8:39.7 | Y según Ulloa, las deudas de los mineros pasaron años sin cobrarse, por un descuido fraudulento. |  |  |
| 8:45.5 | Algunos sacaban mineral de la misma roca que sostenía la mina, y tapaban el hueco con desmonte. |  |  |
| 8:51.4 |  |  | música s05-m2c.mp3 (nivel 1, mezcla en la pista) |
| 8:52.0 | Entonces, el virrey cobraba su premio, el corregidor exprimía a los indios, y el mercurio del rey terminaba haciendo plata para otros. |  |  |

## s06 · Ulloa contra la red — `Riel` · 9:05.5–11:49.7 (164.2 s)

- **Cambio:** de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde»
- **Intención:** el único silencio del episodio, después de «y perdió»: nada se mueve, no hay riel ni corcho. Las flechas entre Ulloa y Amat se encienden solo cuando la voz las dice
- **Intensidad:** 5 · **Música:** presente (tensión) → golpe → presente en el respiro → pico → silencio → ausente → bajo (arpa) → ausente
- **Semáforo para enseñar:** 🟡 frase de 31 palabras · 6.2 datos/min
- **Métricas:** voz el 70 % del tiempo · tramo más largo sin pausa de párrafo: 20.1 s · 350 palabras · 154 por minuto · 25 frases de 14.0 palabras en promedio (la más larga: 31) · 9 pausa(s) de párrafo (≥ 1 s) · 2 cambios de imagen
- **Nombres y cifras que se dicen (14):** Ulloa · Lima · Diego de Holgado · Manuel de Amat · Holgado · Según Ulloa · Amat · Perú · Juan de Alasta · Alasta · mil · sesenta · diez mil · sesenta y cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 9:05.5 |  |  | música s06-m2a.mp3 (nivel 1, mezcla en la pista) |
| 9:05.8 | Por eso, en octubre de mil setecientos sesenta, Ulloa metió presos a los veedores, los encargados de vigilar la mina, y los acusó de permitir que se explotara de forma peligrosa. |  |  |
| 9:17.6 | Los detenidos tenían defensores con contactos en la corte del virrey. |  |  |
| 9:21.6 | A fines de mil setecientos sesenta y uno, un juez de Lima llegó de visita, soltó a los presos y cortó su proceso. |  |  |
| 9:32.5 | Después, el fiscal Diego de Holgado le abrió a Ulloa un juicio de residencia. |  |  |
| 9:37.4 | Las primeras decisiones fueron a su favor. |  |  |
| 9:39.8 | Pero el nuevo virrey, Manuel de Amat, y Holgado iniciaron nuevas investigaciones y lo acusaron de los mismos delitos que él había denunciado. |  |  |
| 9:49.4 | Según Ulloa, Amat estaba furioso porque él se negó a pagarle el soborno acostumbrado de ese puesto: diez mil pesos. |  |  |
| 9:56.9 | Eso es lo que Ulloa escribió a Madrid. |  |  |
| 9:59.4 | Si es cierto, el cargo de gobernador de Huancavelica tenía un precio que no figuraba en ningún papel: diez mil pesos, y los cobraba el virrey, para su bolsillo. |  |  |
| 10:15.2 | Ulloa pidió una y otra vez que lo relevaran, y llamó a su gobierno «un purgatorio de continuos desabrimientos». |  |  |
| 10:22.1 | En mil setecientos sesenta y cuatro dejó el Perú. |  |  |
| 10:25.5 | Quiroz lo resume así: «Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales, |  |  |
| 10:33.7 | y perdió». |  |  |
| 10:34.3 |  | **sil_desde** — (beat propio) |  |
| 10:34.3 |  |  | **silencio deliberado** |
| 10:36.6 |  | **sil_hasta** — (beat propio) |  |
| 10:36.6 |  |  | vuelve el sonido |
| 10:36.8 | Madrid ya había aceptado relevar a Ulloa, y al virrey Amat le había ordenado no interferir con su partida. |  |  |
| 10:44.4 | Ulloa salió del Perú y, desde Panamá, le escribió una última carta al virrey. |  |  |
| 10:47.7 |  |  | música s06-m2b.mp3 (nivel 1, mezcla en la pista) |
| 10:50.1 | No era una denuncia. |  |  |
| 10:51.8 | Iba dirigida al propio Amat: era un reproche, dicho a la cara. |  |  |
| 10:56.5 | En ella, Ulloa le reclamaba que, siendo virrey, había dejado delitos sin castigar. |  |  |
| 11:02.4 | Y se los enumeró, uno por uno. |  |  |
| 11:05.7 | Quiroz la cita de una copia. |  |  |
| 11:07.6 | Esa copia la mandó el propio Amat a Madrid, y pidió que la conducta de Ulloa no quedara sin castigo. |  |  |
| 11:14.5 | Ulloa ya estaba fuera del Perú. |  |  |
| 11:16.8 | Juan de Alasta, no: era su partidario y su fiador, el que respondía por él con sus propios bienes. |  |  |
| 11:23.2 | En venganza, Amat lo metió preso. |  |  |
| 11:26.0 | En la cárcel, Alasta mostró señales de locura. |  |  |

## s07 · la rebelión y la reforma — `Riel` · 11:49.7–13:31.5 (101.9 s)

- **Cambio:** de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo»
- **Intensidad:** 4 · **Música:** ausente → presente → protagonista → derrumbe (protagonista) → bajo → sale
- **Semáforo para enseñar:** 🟡 11.0 datos/min
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 23.4 s · 234 palabras · 151 por minuto · 17 frases de 13.8 palabras en promedio (la más larga: 23) · 5 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (17):** Corona · José Antonio de Areche · Madrid · Ulloa y Juan · Según Quiroz · Perú · José Gabriel Condorcanqui · Cuzco · Túpac Amaru Segundo · Quiroz · Guamán Poma · Areche · mil · setenta y siete · ochenta · ochenta y cuatro · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 11:50.0 | Amat dejó el cargo en mil setecientos setenta y seis. |  |  |
| 11:53.6 | Pero la Corona igual quiso reformar. |  |  |
| 11:56.4 | Desde mil setecientos setenta y siete lo intentó José Antonio de Areche, un visitador: un enviado de Madrid con amplios poderes. |  |  |
| 12:04.8 | Trabajaba con una copia del informe secreto de Ulloa y Juan. |  |  |
| 12:08.7 | Según Quiroz, las reformas buscaban que el Perú produjera más rentas para la Corona. |  |  |
| 12:14.3 |  |  | música s07-m2.mp3 (nivel 1, mezcla en la pista) |
| 12:14.6 | En mil setecientos ochenta estalló una gran rebelión. |  |  |
| 12:18.1 | La encabezó José Gabriel Condorcanqui, un cacique del Cuzco que tomó el nombre de Túpac Amaru Segundo. |  |  |
| 12:24.4 | Había intentado por la vía legal remediar los abusos contra los indios, y había fracasado. |  |  |
| 12:29.8 | Pedía abolir el corregidor, el reparto, el tributo y la mita. |  |  |
| 12:34.4 | Para Quiroz, era otro reformador contra la corrupción de los funcionarios, en la tradición de Guamán Poma. |  |  |
| 12:43.6 | Fue apresado y ejecutado. |  |  |
| 12:45.9 | La ejecución fue en mayo de mil setecientos ochenta y uno, en la plaza del Cuzco. |  |  |
| 12:52.3 | En mil setecientos ochenta y cuatro, la Corona abolió dos de las cosas que él pedía: los corregidores y el reparto. |  |  |
| 12:59.4 | Y creó las intendencias: en cada provincia, un intendente manejaba las rentas sin pasar por el virrey. |  |  |
| 13:05.8 | Al principio, la recaudación creció. |  |  |
| 13:08.8 | Pero, según Quiroz, los intendentes empezaron a asumir «la misma autoridad despótica que los corregidores», y la venta forzada a los indios siguió. |  |  |
| 13:18.6 | Los reformadores tampoco duraron: Areche se fue impopular, y unos años después llamaron a Madrid a su sucesor. |  |  |

## s08 · residencias que no castigaban — `Riel` · 13:31.5–15:39.1 (127.5 s)

- **Cambio:** de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo»
- **Intención:** la escena del sello: casi todo en el tablero; la única salida es el derrumbe de 1786, sin personas
- **Intensidad:** 4 · **Música:** ausente → nota (respiro del gato) → ausente → nota en la cita → bajo en la cola, que pasa el corte
- **Semáforo para enseñar:** 🟡 voz seguida 33 s
- **Métricas:** voz el 65 % del tiempo · tramo más largo sin pausa de párrafo: 33.0 s · 261 palabras · 164 por minuto · 17 frases de 15.4 palabras en promedio (la más larga: 25) · 5 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (3):** Quiroz · Túpac Amaru · A

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 13:31.8 | Pero a los que abusaban casi nunca los castigaron. |  |  |
| 13:35.1 | Quiroz llama a los juicios de residencia mecanismos «de prominente ineficacia». |  |  |
| 13:39.8 | Escribe que «la mayoría de las veces, los residenciados eran absueltos o reprendidos levemente». |  |  |
| 13:46.8 | Algunos virreyes perdieron el cargo, pero el libro no registra que alguno recibiera en su residencia una pena por corrupción. |  |  |
| 13:53.5 | Según Quiroz, Amat, el que acusó a Ulloa, se vio envuelto en múltiples corruptelas. |  |  |
| 13:58.6 | Los cargos contra él iban del fraude de alto vuelo a la apropiación de joyas y propiedades. |  |  |
| 14:05.1 | Antes de irse, a Amat también le exigieron fiadores, por cien mil pesos, para responder a los juicios. |  |  |
| 14:11.0 | Nobles y mercaderes de Lima lo demandaron por más de setecientos cincuenta mil. |  |  |
| 14:15.2 | El juicio de residencia de Amat es uno de los más largos que se guardan en los archivos, y el libro no dice cómo terminó. |  |  |
| 14:22.4 |  |  | música s08-m2a.mp3 (nivel 1, mezcla en la pista) |
| 14:42.2 | Quiroz advierte que el historiador no es un juez: que no haya sentencias no quiere decir que no haya habido corrupción. |  |  |
| 14:49.2 | Los castigos claros que cuenta el libro cayeron sobre funcionarios medianos, o sobre los que denunciaban. |  |  |
| 14:54.4 | En Huancavelica, por ejemplo, un intendente metió presos a tres empleados y les confiscó sus bienes. |  |  |
| 15:02.8 | En mil setecientos ochenta y seis, una parte de la mina de Huancavelica se vino abajo. |  |  |
| 15:03.0 |  | _ficha:_ 1786 · SE DERRUMBA UNA PARTE DE LA MINA · DE SANTA BÁRBARA, EN HUANCAVELICA |  |
| 15:08.8 | Un viejo minero declaró después que, desde que Ulloa la entregó, todos aseguraban que se iba a caer. |  |  |
| 15:16.1 | Entonces, ¿quién podía pararlo? |  |  |
| 15:18.5 | Ulloa perdió, Túpac Amaru fue ejecutado y los reformadores fueron relevados. |  |  |
| 15:23.3 |  |  | música s08-m2b.mp3 (nivel 1, mezcla en la pista) |
| 15:23.4 |  | _ficha:_ ALFONSO W. QUIROZ · HISTORIADOR · HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013) |  |
| 15:23.6 | Alfonso Quiroz lo dice así: «A pesar de serios intentos por efectuar reformas, la corrupción profundamente arraigada venció». |  |  |

## s09 · la cuenta de la colonia — `Riel` · 15:39.1–17:28.7 (109.6 s)

- **Cambio:** de «se robaba» a «lo desviado era casi seis de cada diez pesos del gasto y cuatro de cada cien de la economía: los mismos dos millones, dos varas de medir; en los años de Ulloa, más de la mitad del gasto»
- **Intención:** una sola pila que no cambia de tamaño, puesta al lado de dos cosas de tamaño muy distinto: la cámara se abre cuando cambia la vara de medir
- **Intensidad:** 3 · **Música:** presente
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 16.9 s · 267 palabras · 157 por minuto · 17 frases de 15.7 palabras en promedio (la más larga: 25) · 8 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (9):** Quiroz · PBI · Ulloa · tres y seis · diez · dos millones · diez mil · dos y cinco · cien

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 15:39.1 |  |  | música s09-m2.mp3 (nivel 1, mezcla en la pista) |
| 15:39.4 | Por eso Quiroz no buscó condenas: sacó la cuenta. |  |  |
| 15:43.5 | Primero suma lo desviado: el premio del virrey, lo que sacaban los cargos, las deudas sin cobrar y los impuestos perdidos por el contrabando. |  |  |
| 15:52.3 | Y advierte que su cálculo es provisional y conservador: calculado por lo bajo. |  |  |
| 15:58.1 | Tomemos una sola década: la de mil setecientos cincuenta, cuando Ulloa llegó a Huancavelica. |  |  |
| 16:03.9 | En esa década, lo desviado sumó, en promedio, unos dos millones de pesos al año. |  |  |
| 16:09.3 | Por cuenta nuestra, eso alcanzaba para el sueldo de un año de diez mil trabajadores libres de la mina. |  |  |
| 16:16.2 | ¿Eso es mucho o poco? |  |  |
| 16:18.2 | Depende de contra qué se mida, y Quiroz lo mide contra dos cosas. |  |  |
| 16:22.8 | La primera es el gasto: todo lo que gastaba en un año el gobierno del virreinato. |  |  |
| 16:27.6 | Eran unos tres millones y medio de pesos al año. |  |  |
| 16:30.7 | Es decir: por cada diez pesos que gastaba el gobierno, lo desviado equivalía a casi seis, aparte de esos diez. |  |  |
| 16:39.4 | La segunda es mucho más grande: el PBI, todo lo que producía el virreinato en un año. |  |  |
| 16:45.5 | Quiroz lo estima a partir de la plata que salía de las minas: unos cuarenta y ocho millones de pesos. |  |  |
| 16:51.2 | Contra esa medida, los mismos dos millones equivalían a cuatro de cada cien pesos. |  |  |
| 16:57.9 | No son dos resultados que se contradicen: son los mismos dos millones, medidos contra dos cosas de tamaño muy distinto. |  |  |
| 17:08.8 | Las otras décadas del episodio se calculan igual, con las mismas dos medidas. |  |  |
| 17:14.1 | Entonces, según la cuenta de Quiroz, mientras Ulloa denunciaba el abuso, lo desviado en todo el virreinato equivalía a más de la mitad del gasto. |  |  |

## s10 · lo que hereda la república — `Riel` · 17:28.7–19:43.9 (135.3 s)

- **Cambio:** de «se acaba la colonia» a «el sistema pasa a la república, y la plata sigue saliendo»
- **Intensidad:** 1 · **Música:** presente → bajo → mascotas protagonista (breve) → tema protagonista hasta el final
- **Semáforo para enseñar:** 🟡 voz seguida 37 s · frase de 41 palabras
- **Métricas:** voz el 78 % del tiempo · tramo más largo sin pausa de párrafo: 36.7 s · 295 palabras · 150 por minuto · 16 frases de 18.4 palabras en promedio (la más larga: 41) · 7 pausa(s) de párrafo (≥ 1 s) · 0 cambios de imagen
- **Nombres y cifras que se dicen (8):** Pezuela · Quiroz · La Serna · Perú · Ulloa y Juan · Londres · Saqueo · mil

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 17:28.7 |  |  | música s10-m2a.mp3 (nivel 1, mezcla en la pista) |
| 17:29.0 | Pero cuando la colonia se acabó, su manera de gobernar siguió en pie. |  |  |
| 17:33.3 | En mil ochocientos veintiuno, el virrey Pezuela fue depuesto, según Quiroz, «por sus claras falencias, defectos militares y venalidad». |  |  |
| 17:42.3 | De esa venalidad hay un caso en una carta enviada de Lima en mil ochocientos dieciocho: a cambio de trescientos mil pesos de unos comerciantes, Pezuela permitió cargar azúcar y tabaco, libres de impuestos, en los barcos de una expedición militar. |  |  |
| 17:57.3 | De los virreyes que Quiroz compara, los que más ganancias privadas amasaron con el cargo fueron tres: Castelldosrius, Amat y Pezuela. |  |  |
| 18:06.7 | A Pezuela lo depuso el general La Serna, y para Quiroz quizás fue el primer golpe militar moderno del Perú. |  |  |
| 18:14.0 | La colonia dejó también deudas: los gastos militares vaciaban el tesoro del virreinato, y la élite de Lima prefería prestarle dinero antes que pagar impuestos directos. |  |  |
| 18:24.2 | En mil setecientos setenta y siete se establecieron préstamos con interés: Quiroz lo llama un embrionario sistema de crédito público. |  |  |
| 18:32.3 | La república se quedó con el sistema y con la deuda. |  |  |
| 18:35.5 | Y sus caudillos, según Quiroz, «heredaron la influencia de los oficiales militares del tardío sistema colonial». |  |  |
| 18:43.4 | El informe secreto de Ulloa y Juan se publicó recién en mil ochocientos veintiséis, en Londres. |  |  |
| 18:51.9 | Un comerciante inglés lo editó para advertir sobre las malas condiciones políticas y de inversión que heredaban las nuevas repúblicas. |  |  |
| 18:59.2 | Para ese año, el Perú ya se había prestado dinero en Londres, dos veces, en nombre de su independencia. |  |  |
| 19:06.9 | Entonces, la colonia se fue, pero dejó sus militares, sus préstamos y sus redes de favores. |  |  |
| 19:15.8 | Y la plata piña siguió saliendo a escondidas, ahora muchas veces en barcos de guerra británicos. |  |  |
| 19:23.1 |  |  | música s10-m2b.mp3 (nivel 1, mezcla en la pista) |
| 19:26.2 | Falta saber quién pagó la guerra de la independencia, y a dónde fue a parar la plata. |  |  |
| 19:32.1 | Próximo episodio: Saqueo patriota. |  |  |

