# Escaleta — 005-la-plata-y-el-mercurio · Ep. 1 · La plata y el mercurio

Generada con `npm run escaleta` a partir de `escenas.json`, los tiempos de la voz (`narracion_tiempos.json` o, si no hay, los de la provisional) y el guion. No se edita a mano: se vuelve a generar cada vez que cambia algo.

Columnas: **t** = minuto del video · **Voz** = cada frase cuando empieza · **Imagen** = cada beat (lo que cambia en pantalla) · **Sonido** = música, ambientes y silencios. Las palabras de la voz están escritas como las lee el TTS (números en letras, nombres extranjeros como suenan).

## Resumen por escena

| Escena | Componente | Empieza | Dura | Voz | Voz seguida máx. | Palabras/min | Palabras por frase | Frase más larga | Pausas de párrafo | Nombres y cifras | Cambios de imagen | Semáforo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| s00 | Riel | 0:00.0 | 103 s | 80 % | 24 s | 170 | 14.9 | 26 | 6 | 7 (4.4/min) | 2 (1.3/min) | 🟡 frase de 26 palabras · voz 80 % |
| s01 | Riel | 1:42.6 | 96 s | 77 % | 21 s | 166 | 14.6 | 23 | 5 | 19 (13.4/min) | 9 (6.4/min) | 🟡 13.4 datos/min |
| s02 | Riel | 3:18.5 | 78 s | 71 % | 23 s | 160 | 15.0 | 27 | 5 | 10 (8.9/min) | 1 (0.9/min) | 🟡 frase de 27 palabras · 8.9 datos/min |
| s03 | Riel | 4:36.4 | 137 s | 73 % | 24 s | 169 | 16.9 | 31 | 7 | 12 (6.3/min) | 13 (6.9/min) | 🟡 frase de 31 palabras · 6.3 datos/min |
| s04 | Riel | 6:53.4 | 95 s | 73 % | 21 s | 162 | 16.4 | 19 | 5 | 7 (5.3/min) | 19 (14.4/min) | 🟢 |
| s05 | Riel | 8:28.0 | 147 s | 70 % | 24 s | 172 | 14.5 | 22 | 6 | 5 (2.5/min) | 45 (22.3/min) | 🟢 |
| s06 | Riel | 10:55.4 | 164 s | 70 % | 20 s | 154 | 14.0 | 31 | 9 | 14 (6.2/min) | 5 (2.2/min) | 🟡 frase de 31 palabras · 6.2 datos/min |
| s07 | Riel | 13:39.6 | 102 s | 79 % | 23 s | 151 | 13.8 | 23 | 5 | 17 (11.0/min) | 9 (5.8/min) | 🟡 11.0 datos/min |
| s08 | Riel | 15:21.4 | 129 s | 66 % | 34 s | 162 | 15.4 | 25 | 5 | 3 (1.9/min) | 5 (3.1/min) | 🟡 voz seguida 34 s |
| s09 | Riel | 17:30.5 | 110 s | 79 % | 17 s | 157 | 15.7 | 25 | 8 | 9 (5.3/min) | 1 (0.6/min) | 🟢 |
| s10 | Riel | 19:20.1 | 135 s | 78 % | 37 s | 150 | 18.4 | 41 | 7 | 8 (4.1/min) | 8 (4.1/min) | 🟡 voz seguida 37 s · frase de 41 palabras |

Total: 21:35.4. Semáforo (src/direction/ritmo.ts → ENSENAR): voz seguida ≤ 25 s, frases ≤ 25 palabras, ≤ 6 nombres y cifras por minuto, voz ≤ 80 % de la escena. 🟢 cumple · 🟡 una o dos alertas · 🔴 tres o más · ⚪ fuera del semáforo a propósito (excepción declarada).


## s00 · gancho: Huancavelica, 1758; se abre el expediente — `Riel` · 0:00.0–1:42.6 (102.6 s)

- **Cambio:** de «llega un gobierno nuevo» a «el que llegó a limpiar es el acusado, y se abre un expediente para saber qué le pasó a cada uno»
- **Intención:** yuxtaposición: 30 000 pesos del interino junto a los 200 del trabajador libre. El episodio abre en el mapa del virreinato: se ubica Huancavelica, cae el medallón de Ulloa y la cámara entra una sola vez a la villa (nota 1)
- **Intensidad:** 3 · **Música:** bajo (madera y arpa) → presente (con el pedal, desde la pregunta) → sigue por el corte
- **Semáforo para enseñar:** 🟡 frase de 26 palabras · voz 80 %
- **Métricas:** voz el 80 % del tiempo · tramo más largo sin pausa de párrafo: 23.7 s · 268 palabras · 170 por minuto · 18 frases de 14.9 palabras en promedio (la más larga: 26) · 6 pausa(s) de párrafo (≥ 1 s) · 2 cambios de imagen
- **Nombres y cifras que se dicen (7):** Ulloa · América · Según Ulloa · mil · cincuenta y ocho · treinta mil · seis

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 0:00.0 |  |  | música s00-m3.mp3 (nivel 1, mezcla en la pista) |
| 0:00.0 |  |  | ambiente higgsfield/01-viento-puna (0.91) |
| 0:00.3 | Huancavelica, mil setecientos cincuenta y ocho. |  |  |
| 0:03.8 | Antonio de Ulloa llega a gobernar este pueblo y su mina, donde encuentra fraudes en las rentas del rey. |  |  |
| 0:09.7 | Intenta castigar a los responsables y, en menos de seis años, el acusado es él. |  |  |
| 0:15.7 | ¿Hasta qué nivel había llegado la corrupción durante el virreinato? |  |  |
| 0:23.4 | Ulloa era marino y hombre de ciencia, y la mina era la única fuente importante de mercurio en América. |  |  |
| 0:29.5 | A ese metal también se le llamaba azogue, y era fundamental para refinar la plata. |  |  |
| 0:35.4 | Hasta que llegó Ulloa, mandaba un gobernador interino, es decir, provisional, y ese interino tenía que entregarle las cuentas. |  |  |
| 0:36.5 |  | **amb0_d** — (beat propio) |  |
| 0:36.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 0:37.0 |  | **amb1_h** — (beat propio) |  |
| 0:37.0 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 0:42.6 | No se las entregó: ni las del tesoro, ni las de los mineros, ni las del mercurio. |  |  |
| 0:48.1 | Según Ulloa, el interino había ganado por medios ilícitos más de treinta mil pesos al año. |  |  |
| 0:53.5 | Un trabajador libre de la mina recibía unos doscientos. |  |  |
| 0:57.9 | Con este caso empieza el primer capítulo del libro de Alfonso Quiroz, Historia de la corrupción en el Perú. |  |  |
| 1:03.6 | Para responder esa pregunta, aquí se abren varios expedientes. |  |  |
| 1:07.2 | De cada persona de esta historia vamos a anotar qué hizo, cuánto dinero se llevó y qué le pasó. |  |  |
| 1:13.5 | El primero es el de Vega. |  |  |
| 1:15.2 | Qué hizo: según Ulloa, en su gobierno la mina se explotaba sin cuidar que se derrumbara, y la venta del mercurio se volvió un negocio privado. |  |  |
| 1:23.1 | Cuánto dinero se llevó: más de treinta mil pesos al año, según Ulloa. |  |  |
| 1:27.4 | Qué le pasó: el libro no lo cuenta. |  |  |
| 1:29.9 | Sí cuenta por qué se permitían esas ganancias: las más altas autoridades recibían de regalo barras de plata el día de su santo. |  |  |

## s01 · el informe secreto — `Riel` · 1:42.6–3:18.5 (95.8 s)

- **Cambio:** de «la colonia era un orden» a «dos marinos del rey escribieron que el abuso empezaba en los que debían corregirlo»
- **Intensidad:** 1 · **Música:** presente → bajo en la cita → presente; mascotas presente en el gato
- **Semáforo para enseñar:** 🟡 13.4 datos/min
- **Métricas:** voz el 77 % del tiempo · tramo más largo sin pausa de párrafo: 20.9 s · 234 palabras · 166 por minuto · 16 frases de 14.6 palabras en promedio (la más larga: 23) · 5 pausa(s) de párrafo (≥ 1 s) · 9 cambios de imagen
- **Nombres y cifras que se dicen (19):** Ulloa · Quito · Jorge Juan · Tierra · Corona · Empieza · Perú · Quiroz · Huancavelica · A2 · 2 · 1 · 2026 · 12 · 01 · mil · treinta y cinco · cuarenta y nueve · cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 1:42.6 |  | **amb0_d** — (beat propio) |  |
| 1:42.6 |  |  | música s01-m3.mp3 (nivel 1, mezcla en la pista) |
| 1:42.6 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 1:42.9 | No era la primera vez que Ulloa denunciaba algo así. |  |  |
| 1:48.0 | En mil setecientos treinta y cinco, el rey Felipe Quinto lo mandó a Quito con otro joven marino, Jorge Juan. |  |  |
| 1:50.2 |  | **amb3_d** — (beat propio) |  |
| 1:50.2 |  |  | ambiente higgsfield/02-cielo-altura-aves (0.654) |
| 1:50.7 |  | **amb0_h** — (beat propio) |  |
| 1:50.7 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 1:54.4 | Iban a ayudar a unos científicos franceses a medir la forma de la Tierra. |  |  |
| 1:58.3 | Pero llevaban además una orden aparte: informar al rey sobre los lugares y su gente. |  |  |
| 2:03.9 |  | **amb1_d** — (beat propio) |  |
| 2:03.9 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 2:04.4 |  | **amb3_h** — (beat propio) |  |
| 2:04.4 |  |  | se va el ambiente higgsfield/02-cielo-altura-aves |
| 2:04.6 | En mil setecientos cuarenta y cuatro volvieron a España en barcos separados, para no perderlo todo si uno naufragaba. |  |  |
| 2:07.3 |  | **amb4_d** — (beat propio) |  |
| 2:07.3 |  |  | ambiente higgsfield/04-costa-pisco (0.78) |
| 2:08.1 |  | **amb1_h** — (beat propio) |  |
| 2:08.1 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 2:10.9 | Juan llegó sin problemas. |  |  |
| 2:12.6 | La marina británica capturó el barco de Ulloa, y antes de que lo apresaran, él echó al mar los papeles secretos que llevaba. |  |  |
| 2:19.2 |  | **amb2_d** — (beat propio) |  |
| 2:19.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 2:19.3 | Aun así, en Londres lo trataron bien, y la Royal Society, la sociedad científica inglesa, lo hizo miembro. |  |  |
| 2:20.0 |  | **amb4_h** — (beat propio) |  |
| 2:20.0 |  |  | se va el ambiente higgsfield/04-costa-pisco |
| 2:26.7 | En mil setecientos cuarenta y nueve escribieron un informe secreto para los ministros de la Corona. |  |  |
| 2:31.8 | Hacia el final, lo dijeron en una línea: |  |  |
| 2:34.4 | «Empieza el abuso del Perú desde aquellos que debieran corregirlo». |  |  |
| 2:39.4 | Hablaban del virrey, que gobernaba en nombre del rey, coludido con los grupos de poder de aquí. |  |  |
| 2:44.5 | Para Quiroz, ese informe puede considerarse un texto fundador de la tradición anticorrupción. |  |  |
| 2:50.6 | Para ese abuso, la época ya tenía una palabra: corruptela. |  |  |
| 2:54.7 | El diccionario de mil setecientos veintinueve la definía así: «mala costumbre, o abuso, introducido contra la ley». |  |  |
| 3:02.9 | Antes de volver a Huancavelica, hay que ver cómo funcionaba ese abuso por dentro: ahí está por qué Ulloa perdió. |  |  |

## s02 · cargos en venta — `Riel` · 3:18.5–4:36.4 (77.9 s)

- **Cambio:** de «el rey nombraba a sus funcionarios» a «la Corona les vendía el cargo para pagar sus guerras»
- **Intensidad:** 3 · **Música:** bajo (arpa) → presente en los respiros → nota grave en «premio»
- **Semáforo para enseñar:** 🟡 frase de 27 palabras · 8.9 datos/min
- **Métricas:** voz el 71 % del tiempo · tramo más largo sin pausa de párrafo: 23.2 s · 180 palabras · 160 por minuto · 12 frases de 15.0 palabras en promedio (la más larga: 27) · 5 pausa(s) de párrafo (≥ 1 s) · 1 cambios de imagen
- **Nombres y cifras que se dicen (10):** Según Ulloa y Juan · Perú · Según Quiroz · Europa · Cañete · Lima · Quiroz · mil · treinta y tres · cincuenta mil

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 3:18.5 |  | **amb0_d** — (beat propio) |  |
| 3:18.5 |  |  | música s02-m3.mp3 (nivel 1, mezcla en la pista) |
| 3:18.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 3:18.8 | Pero el abuso que denunciaban venía de mucho antes. |  |  |
| 3:25.4 | Según Ulloa y Juan, desde mil seiscientos treinta y tres, en el reinado de Felipe Cuarto, la Corona vendía en el Perú los puestos de su tesoro. |  |  |
| 3:33.8 | Después sumó otros más altos, hasta el de juez. |  |  |
| 3:36.8 | Los compradores eran sobre todo criollos ricos, nacidos aquí. |  |  |
| 3:40.5 | A eso se le llamaba un cargo venal: un cargo que se pagaba para obtenerlo. |  |  |
| 3:46.1 | Según Quiroz, la Corona los vendía para pagar sus guerras en Europa sin cobrarles más impuestos a las élites de aquí. |  |  |
| 3:53.5 | Se llegó a vender hasta el cargo de virrey: el conde de Cañete lo compró por doscientos cincuenta mil pesos. |  |  |
| 3:59.6 | Murió antes de llegar a Lima. |  |  |
| 4:03.4 | Según Quiroz, una carta anónima de mil seiscientos sesenta lo explicaba: el que compraba un cargo también vendía. |  |  |
| 4:12.4 | Esa práctica se abolió recién en mil ochocientos doce. |  |  |
| 4:16.5 | Para lo que el virrey ganaba ilegalmente desde su puesto, Quiroz usa una palabra: su premio. |  |  |
| 4:24.3 | Entonces, la Corona vendía los cargos, y el que pagaba por uno venía a sacar de él lo que había pagado. |  |  |

## s03 · el virrey que llegó endeudado — `Riel` · 4:36.4–6:53.4 (137.0 s)

- **Cambio:** de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo»
- **Intensidad:** 3 · **Música:** bajo (arpa) → presente (virrey) → chacona presente → bajo en el gato → protagonista (respiro largo) → bajo
- **Semáforo para enseñar:** 🟡 frase de 31 palabras · 6.3 datos/min
- **Métricas:** voz el 73 % del tiempo · tramo más largo sin pausa de párrafo: 24.3 s · 321 palabras · 169 por minuto · 19 frases de 16.9 palabras en promedio (la más larga: 31) · 7 pausa(s) de párrafo (≥ 1 s) · 13 cambios de imagen
- **Nombres y cifras que se dicen (12):** Ulloa · Lima · Castelldosrius · Quiroz · Perú · España · Madrid · mil · siete · tres millones · diez · cien millones

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 4:36.4 |  | **amb0_d** — (beat propio) |  |
| 4:36.4 |  |  | música s03-m3a.mp3 (nivel 1, mezcla en la pista) |
| 4:36.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 4:36.7 | Un ejemplo de antes de Ulloa. |  |  |
| 4:39.1 | En mil setecientos siete llegó a Lima el virrey marqués de Castelldosrius. |  |  |
| 4:40.4 |  | **amb4_d** — (beat propio) |  |
| 4:40.4 |  |  | ambiente higgsfield/03-plaza-lima-1707 (1) |
| 4:40.9 |  | **amb0_h** — (beat propio) |  |
| 4:40.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 4:43.6 | No compró el cargo. |  |  |
| 4:45.0 | Había sido embajador de España en la corte de Luis Catorce, en Francia, y apoyó sin condiciones a Felipe Quinto, el primer rey Borbón, en la guerra por la corona española. |  |  |
| 4:54.8 | En mil setecientos dos, el rey le dio el virreinato del Perú como recompensa. |  |  |
| 4:59.3 | Pero la guerra en el mar no lo dejó embarcarse hasta mil setecientos seis, y esa misma guerra le costó sus propiedades en Barcelona, que cayó en manos del bando rival. |  |  |
| 5:09.4 | Según Quiroz, el futuro virrey estaba «fuertemente endeudado», prometía devolver favores y tal vez contaba con recuperar su fortuna en el Perú. |  |  |
| 5:18.0 | Pidió la licencia de viaje de costumbre, pero para un séquito inusualmente grande, en el que había muchos franceses. |  |  |
| 5:25.1 |  | **amb1_d** — (beat propio) |  |
| 5:25.1 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 5:25.5 | Se asoció con comerciantes de alto rango, nacidos en España. |  |  |
| 5:25.6 |  | **amb4_h** — (beat propio) |  |
| 5:25.6 |  |  | se va el ambiente higgsfield/03-plaza-lima-1707 |
| 5:29.0 | Contra las órdenes de la Corona, ellos hacían contrabando con capitanes de barcos franceses. |  |  |
| 5:32.1 |  | **amb5_d** — (beat propio) |  |
| 5:32.1 |  |  | ambiente higgsfield/04-costa-pisco (1) |
| 5:32.6 |  | **amb1_h** — (beat propio) |  |
| 5:32.6 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 5:38.5 | De ese negocio, de unos tres millones de pesos, el virrey se quedó con la cuarta parte. |  |  |
| 5:47.4 | Esa parte no la cobraba él mismo: lo hacía un hombre de su confianza, que también manejaba lo que el virrey cobraba por nombrar autoridades interinas. |  |  |
| 5:51.5 |  |  | música s03-m3b.mp3 (nivel 1, mezcla en la pista) |
| 5:55.3 | En Pisco, adonde llegaban naves francesas, una de esas autoridades interinas ocupó el lugar del titular, Francisco Espinosa. |  |  |
| 6:03.6 |  | **amb2_d** — (beat propio) |  |
| 6:03.6 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.185) |
| 6:03.7 | Lo denunció ante el Consejo de Indias la facción de Espinosa, que reunía a muchos comerciantes vascos contrarios a ese contrabando «corrupto». |  |  |
| 6:04.1 |  | **amb5_h** — (beat propio) |  |
| 6:04.1 |  |  | se va el ambiente higgsfield/04-costa-pisco |
| 6:11.5 | En Madrid, el fiscal del caso calculó que, en diez años, los franceses se habían llevado cerca de cien millones de pesos en plata. |  |  |
| 6:11.7 |  | **amb6_d** — (beat propio) |  |
| 6:11.7 |  |  | ambiente higgsfield/10-sala-consejo-indias (1) |
| 6:12.2 |  | **amb2_h** — (beat propio) |  |
| 6:12.2 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 6:19.1 | Y sostuvo que el palacio del virrey se había convertido en un «burdel». |  |  |
| 6:23.9 |  | **amb3_d** — (beat propio) |  |
| 6:23.9 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 6:24.0 | Castelldosrius fue separado del cargo, una sanción con pocos precedentes, y murió en Lima esperando su apelación. |  |  |
| 6:24.4 |  | **amb6_h** — (beat propio) |  |
| 6:24.4 |  |  | se va el ambiente higgsfield/10-sala-consejo-indias |
| 6:44.4 | Pero, en las cuentas de Quiroz, lo del virrey era de las partes más chicas. |  |  |
| 6:49.0 | Lo grueso se sacaba más abajo. |  |  |

## s04 · lo que se sacaba desde abajo — `Riel` · 6:53.4–8:28.0 (94.6 s)

- **Cambio:** de «el cargo cuesta» a «el cargo se recupera exprimiendo a los indios, y al final se compra al juez»
- **Intención:** cada concepto llega con su imagen; al «Entonces», los tres pasos quedan juntos en el extremo izquierdo del riel
- **Intensidad:** 3 · **Música:** presente → bajo en la mita y Guamán Poma → presente en el juicio de residencia
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 73 % del tiempo · tramo más largo sin pausa de párrafo: 20.9 s · 213 palabras · 162 por minuto · 13 frases de 16.4 palabras en promedio (la más larga: 19) · 5 pausa(s) de párrafo (≥ 1 s) · 19 cambios de imagen
- **Nombres y cifras que se dicen (7):** Según Ulloa y Juan · Huancavelica · Guamán Poma · Ulloa y Juan · mil · sesenta · tres

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 6:53.4 |  | **amb0_d** — (beat propio) |  |
| 6:53.4 |  |  | música s04-m3.mp3 (nivel 1, mezcla en la pista) |
| 6:53.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.189) |
| 6:53.7 | Abajo estaba, por ejemplo, el corregidor, la autoridad del rey en una provincia. |  |  |
| 6:58.9 | Él cobraba el tributo, el pago anual que la ley les imponía a los indios varones adultos. |  |  |
| 6:59.1 |  | **amb5_d** — (beat propio) |  |
| 6:59.1 |  |  | ambiente higgsfield/01-viento-puna (0.775) |
| 6:59.6 |  | **amb0_h** — (beat propio) |  |
| 6:59.6 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 7:04.2 | Según Ulloa y Juan, se lo exigía también a los que la ley dejaba fuera. |  |  |
| 7:08.4 | Y con ayuda de caciques y curas llevaba doble cuenta: reportaba menos indios y se quedaba con la diferencia. |  |  |
| 7:18.1 | Además estaba el reparto: el corregidor obligaba a los indios a comprarle mercancías y mulas a precios exorbitantes. |  |  |
| 7:18.1 |  | **amb1_d** — (beat propio) |  |
| 7:18.1 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 7:18.2 |  | **amb6_d** — (beat propio) |  |
| 7:18.2 |  |  | ambiente higgsfield/11-patio-obraje (1) |
| 7:18.6 |  | **amb5_h** — (beat propio) |  |
| 7:18.6 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 7:18.7 |  | **amb1_h** — (beat propio) |  |
| 7:18.7 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 7:29.5 |  | **amb2_d** — (beat propio) |  |
| 7:29.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.185) |
| 7:29.6 | Las quejas contra ese cargo venían desde que se creó, en la década de mil quinientos sesenta. |  |  |
| 7:30.0 |  | **amb6_h** — (beat propio) |  |
| 7:30.0 |  |  | se va el ambiente higgsfield/11-patio-obraje |
| 7:37.5 | Y estaba la mita, el trabajo forzado de los indios en las minas. |  |  |
| 7:37.6 |  | **amb7_d** — (beat propio) |  |
| 7:37.6 |  |  | ambiente higgsfield/06-interior-mina (1) |
| 7:38.2 |  | **amb2_h** — (beat propio) |  |
| 7:38.2 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 7:41.4 | Ya en mil seiscientos veintidós se denunciaba que en Huancavelica los derrumbes mataban a muchos indios. |  |  |
| 7:47.0 |  | **amb3_d** — (beat propio) |  |
| 7:47.0 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 7:47.3 |  | **amb7_h** — (beat propio) |  |
| 7:47.3 |  |  | se va el ambiente higgsfield/06-interior-mina |
| 7:49.0 | Unos años antes, el cronista indígena Guamán Poma había dibujado los abusos de corregidores y curas. |  |  |
| 7:54.9 | Quiroz considera su obra el primer tratado contra la corrupción que causaba el maltrato a los indios. |  |  |
| 8:03.1 | Al terminar su mandato, cada autoridad pasaba por un juicio de residencia, una revisión de lo que había hecho. |  |  |
| 8:05.9 |  | **amb8_d** — (beat propio) |  |
| 8:05.9 |  | **amb9_d** — (beat propio) |  |
| 8:05.9 |  |  | ambiente higgsfield/10-sala-consejo-indias (0.655) |
| 8:05.9 |  |  | ambiente higgsfield/14-murmullo-juicio (0.539) |
| 8:06.4 |  | **amb3_h** — (beat propio) |  |
| 8:06.4 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 8:09.1 | Pero, según Ulloa y Juan, corregidores y virreyes simplemente sobornaban al juez para evitar el castigo. |  |  |
| 8:16.1 |  | **amb4_d** — (beat propio) |  |
| 8:16.1 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.188) |
| 8:16.2 | Entonces, el ciclo tenía tres pasos: pagar por el cargo, recuperarlo desde abajo y comprar al juez. |  |  |
| 8:16.6 |  | **amb8_h** — (beat propio) |  |
| 8:16.6 |  | **amb9_h** — (beat propio) |  |
| 8:16.6 |  |  | se va el ambiente higgsfield/10-sala-consejo-indias |
| 8:16.6 |  |  | se va el ambiente higgsfield/14-murmullo-juicio |

## s05 · la mina del rey — `Riel` · 8:28.0–10:55.4 (147.4 s)

- **Cambio:** de «la mina da plata al rey» a «el mercurio del rey hacía plata que no pasaba por el rey»
- **Intención:** la secuencia propia del episodio: un recorrido de la mina al almacén y cuatro fotos bajo 1758, una por paso; al «ahí entraba el fraude» se ven todas juntas, como esquema, y el fraude se cuelga al lado
- **Intensidad:** 4 · **Música:** presente → protagonista en los respiros (chacona) → presente (tensión) → bajo en la playa y la roca → presente con «Entonces…»
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 70 % del tiempo · tramo más largo sin pausa de párrafo: 23.7 s · 348 palabras · 172 por minuto · 24 frases de 14.5 palabras en promedio (la más larga: 22) · 6 pausa(s) de párrafo (≥ 1 s) · 45 cambios de imagen
- **Nombres y cifras que se dicen (5):** Corona · Según Ulloa · Lima · Ulloa · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 8:28.0 |  | **amb0_d** — (beat propio) |  |
| 8:28.0 |  |  | música s05-m3a.mp3 (nivel 1, mezcla en la pista) |
| 8:28.0 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 8:28.3 | Pero no solo se exprimía a los indios: también al rey, en su propia mina. |  |  |
| 8:31.8 |  | **amb8_d** — (beat propio) |  |
| 8:31.8 |  |  | ambiente higgsfield/01-viento-puna (1) |
| 8:32.3 |  | **amb0_h** — (beat propio) |  |
| 8:32.3 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 8:33.0 |  | **amb9_d** — (beat propio) |  |
| 8:33.0 |  |  | ambiente higgsfield/01-viento-puna (0.338) |
| 8:33.5 |  | **amb8_h** — (beat propio) |  |
| 8:33.5 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 8:37.5 |  | **amb10_d** — (beat propio) |  |
| 8:37.5 |  |  | ambiente higgsfield/01-viento-puna (0.714) |
| 8:37.7 | El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo. |  |  |
| 8:38.0 |  | **amb9_h** — (beat propio) |  |
| 8:38.0 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 8:43.1 | Para asegurarse esa compra, el tesoro real les adelantaba dinero a los mineros de Huancavelica. |  |  |
| 8:49.5 | ¿Y para qué servía ese mercurio? |  |  |
| 8:49.5 |  | **amb1_d** — (beat propio) |  |
| 8:49.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 8:49.6 |  | **amb11_d** — (beat propio) |  |
| 8:49.6 |  |  | ambiente higgsfield/09-ingenio-amalgamacion (1) |
| 8:50.0 |  | **amb10_h** — (beat propio) |  |
| 8:50.0 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 8:50.1 |  | **amb1_h** — (beat propio) |  |
| 8:50.1 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 8:51.5 | Para sacar la plata, el mineral se molía y se mezclaba con mercurio. |  |  |
| 8:55.6 | El mercurio se pega a la plata y la separa de la piedra. |  |  |
| 8:58.8 |  | **amb12_d** — (beat propio) |  |
| 8:58.8 |  |  | ambiente higgsfield/09-ingenio-amalgamacion (0.454) |
| 8:59.3 |  | **amb11_h** — (beat propio) |  |
| 8:59.3 |  |  | se va el ambiente higgsfield/09-ingenio-amalgamacion |
| 9:01.3 |  | **amb13_d** — (beat propio) |  |
| 9:01.3 |  |  | ambiente higgsfield/09-ingenio-amalgamacion (1) |
| 9:01.5 | Esa pasta de plata y mercurio se exprimía en un paño y después se calentaba. |  |  |
| 9:01.5 |  | **amb2_d** — (beat propio) |  |
| 9:01.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.182) |
| 9:01.8 |  | **amb12_h** — (beat propio) |  |
| 9:01.8 |  |  | se va el ambiente higgsfield/09-ingenio-amalgamacion |
| 9:02.0 |  | **amb13_h** — (beat propio) |  |
| 9:02.0 |  |  | se va el ambiente higgsfield/09-ingenio-amalgamacion |
| 9:04.4 |  | **amb14_d** — (beat propio) |  |
| 9:04.4 |  |  | ambiente higgsfield/07-horno-desazogar (1) |
| 9:04.8 |  | **amb2_h** — (beat propio) |  |
| 9:04.8 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 9:06.0 | Con el calor, el mercurio se iba en vapor, y una parte se recogía para usarla otra vez. |  |  |
| 9:11.0 |  | **amb15_d** — (beat propio) |  |
| 9:11.0 |  |  | ambiente higgsfield/07-horno-desazogar (0.396) |
| 9:11.4 |  | **amb14_h** — (beat propio) |  |
| 9:11.4 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:14.0 |  | **amb16_d** — (beat propio) |  |
| 9:14.0 |  |  | ambiente higgsfield/07-horno-desazogar (1) |
| 9:14.2 | Lo que quedaba era una masa de plata esponjosa, en forma de cono: la piña. |  |  |
| 9:14.4 |  | **amb15_h** — (beat propio) |  |
| 9:14.4 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:21.2 | Pero una piña todavía no era plata legal. |  |  |
| 9:23.9 | Había que llevarla a la fundición oficial, donde la fundían en barras. |  |  |
| 9:23.9 |  | **amb3_d** — (beat propio) |  |
| 9:23.9 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 9:24.1 |  | **amb17_d** — (beat propio) |  |
| 9:24.1 |  |  | ambiente higgsfield/07-horno-desazogar (0.734) |
| 9:24.3 |  | **amb16_h** — (beat propio) |  |
| 9:24.3 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:24.6 |  | **amb3_h** — (beat propio) |  |
| 9:24.6 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 9:27.9 | Allí el rey cobraba su parte: el quinto real. |  |  |
| 9:31.2 | El nombre venía de cuando era la quinta parte; en los años de Ulloa, en el Perú ya se pagaba la décima. |  |  |
| 9:37.0 | Pagar esa parte se llamaba quintar, y la barra ya quintada salía con su sello. |  |  |
| 9:41.0 |  | **amb18_d** — (beat propio) |  |
| 9:41.0 |  |  | ambiente higgsfield/07-horno-desazogar (0.21) |
| 9:41.5 |  | **amb17_h** — (beat propio) |  |
| 9:41.5 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:44.0 |  | **amb19_d** — (beat propio) |  |
| 9:44.0 |  |  | ambiente higgsfield/07-horno-desazogar (0.73) |
| 9:44.2 | La ley prohibía vender la plata antes de quintarla. |  |  |
| 9:44.5 |  | **amb18_h** — (beat propio) |  |
| 9:44.5 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:48.5 | Ahí entraba el fraude. |  |  |
| 9:48.5 |  | **amb4_d** — (beat propio) |  |
| 9:48.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.188) |
| 9:49.0 |  | **amb19_h** — (beat propio) |  |
| 9:49.0 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:50.0 | Según Ulloa, los mineros de Huancavelica vendían mercurio por su cuenta a particulares, en vez de entregarlo al almacén del rey. |  |  |
| 9:57.0 | Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto. |  |  |
| 9:59.6 |  | **amb20_d** — (beat propio) |  |
| 9:59.6 |  |  | ambiente higgsfield/08-fuego-clandestino (1) |
| 10:00.1 |  | **amb4_h** — (beat propio) |  |
| 10:00.1 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 10:04.1 | Y una piña sin quintar servía para comprar: era el medio preferido para pagar la mercancía de contrabando. |  |  |
| 10:08.0 |  | **amb5_d** — (beat propio) |  |
| 10:08.0 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 10:08.1 |  | **amb21_d** — (beat propio) |  |
| 10:08.1 |  |  | ambiente higgsfield/05-playa-noche (1) |
| 10:08.5 |  | **amb20_h** — (beat propio) |  |
| 10:08.5 |  |  | se va el ambiente higgsfield/08-fuego-clandestino |
| 10:08.6 |  | **amb5_h** — (beat propio) |  |
| 10:08.6 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 10:09.6 |  |  | música s05-m3b.mp3 (nivel 1, mezcla en la pista) |
| 10:15.2 | Según Quiroz, los que más ganaban con ese contrabando eran los comerciantes de Lima. |  |  |
| 10:18.2 |  | **amb6_d** — (beat propio) |  |
| 10:18.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 10:18.7 |  | **amb21_h** — (beat propio) |  |
| 10:18.7 |  |  | se va el ambiente higgsfield/05-playa-noche |
| 10:19.9 | Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía. |  |  |
| 10:29.6 | Y según Ulloa, las deudas de los mineros pasaron años sin cobrarse, por un descuido fraudulento. |  |  |
| 10:30.8 |  | **amb22_d** — (beat propio) |  |
| 10:30.8 |  |  | ambiente higgsfield/06-interior-mina (1) |
| 10:31.3 |  | **amb6_h** — (beat propio) |  |
| 10:31.3 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 10:35.4 | Algunos sacaban mineral de la misma roca que sostenía la mina, y tapaban el hueco con desmonte. |  |  |
| 10:41.9 | Entonces, el virrey cobraba su premio, el corregidor exprimía a los indios, y el mercurio del rey terminaba haciendo plata para otros. |  |  |
| 10:41.9 |  | **amb7_d** — (beat propio) |  |
| 10:41.9 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 10:42.4 |  | **amb22_h** — (beat propio) |  |
| 10:42.4 |  |  | se va el ambiente higgsfield/06-interior-mina |

## s06 · Ulloa contra la red — `Riel` · 10:55.4–13:39.6 (164.2 s)

- **Cambio:** de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde»
- **Intención:** el único silencio del episodio, después de «y perdió»: nada se mueve, no hay riel ni corcho. Las flechas entre Ulloa y Amat se encienden solo cuando la voz las dice
- **Intensidad:** 5 · **Música:** presente (tensión) → bajo/presente (golpe) → pico → silencio de 2,35 s (confirmado por Gerson el 2026-12-05) → bajo (ep2-recorrido)
- **Semáforo para enseñar:** 🟡 frase de 31 palabras · 6.2 datos/min
- **Métricas:** voz el 70 % del tiempo · tramo más largo sin pausa de párrafo: 20.1 s · 350 palabras · 154 por minuto · 25 frases de 14.0 palabras en promedio (la más larga: 31) · 9 pausa(s) de párrafo (≥ 1 s) · 5 cambios de imagen
- **Nombres y cifras que se dicen (14):** Ulloa · Lima · Diego de Holgado · Manuel de Amat · Holgado · Según Ulloa · Amat · Perú · Juan de Alasta · Alasta · mil · sesenta · diez mil · sesenta y cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 10:55.4 |  | **amb0_d** — (beat propio) |  |
| 10:55.4 |  |  | música s06-m3a.mp3 (nivel 1, mezcla en la pista) |
| 10:55.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 10:55.7 | Por eso, en octubre de mil setecientos sesenta, Ulloa metió presos a los veedores, los encargados de vigilar la mina, y los acusó de permitir que se explotara de forma peligrosa. |  |  |
| 11:07.5 | Los detenidos tenían defensores con contactos en la corte del virrey. |  |  |
| 11:11.5 | A fines de mil setecientos sesenta y uno, un juez de Lima llegó de visita, soltó a los presos y cortó su proceso. |  |  |
| 11:22.4 | Después, el fiscal Diego de Holgado le abrió a Ulloa un juicio de residencia. |  |  |
| 11:27.3 | Las primeras decisiones fueron a su favor. |  |  |
| 11:29.7 | Pero el nuevo virrey, Manuel de Amat, y Holgado iniciaron nuevas investigaciones y lo acusaron de los mismos delitos que él había denunciado. |  |  |
| 11:39.3 | Según Ulloa, Amat estaba furioso porque él se negó a pagarle el soborno acostumbrado de ese puesto: diez mil pesos. |  |  |
| 11:46.8 | Eso es lo que Ulloa escribió a Madrid. |  |  |
| 11:49.3 | Si es cierto, el cargo de gobernador de Huancavelica tenía un precio que no figuraba en ningún papel: diez mil pesos, y los cobraba el virrey, para su bolsillo. |  |  |
| 12:05.1 | Ulloa pidió una y otra vez que lo relevaran, y llamó a su gobierno «un purgatorio de continuos desabrimientos». |  |  |
| 12:12.0 | En mil setecientos sesenta y cuatro dejó el Perú. |  |  |
| 12:15.4 | Quiroz lo resume así: «Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales, |  |  |
| 12:23.6 | y perdió». |  |  |
| 12:24.2 |  | **sil_desde** — (beat propio) |  |
| 12:24.2 |  | **amb0_h** — (beat propio) |  |
| 12:24.2 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 12:24.2 |  |  | **silencio deliberado** |
| 12:26.5 |  | **sil_hasta** — (beat propio) |  |
| 12:26.5 |  | **amb1_d** — (beat propio) |  |
| 12:26.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 12:26.5 |  |  | vuelve el sonido |
| 12:26.5 |  |  | música s06-m3b.mp3 (nivel 1, mezcla en la pista) |
| 12:26.7 | Madrid ya había aceptado relevar a Ulloa, y al virrey Amat le había ordenado no interferir con su partida. |  |  |
| 12:34.3 | Ulloa salió del Perú y, desde Panamá, le escribió una última carta al virrey. |  |  |
| 12:40.0 | No era una denuncia. |  |  |
| 12:41.7 | Iba dirigida al propio Amat: era un reproche, dicho a la cara. |  |  |
| 12:46.4 | En ella, Ulloa le reclamaba que, siendo virrey, había dejado delitos sin castigar. |  |  |
| 12:52.3 | Y se los enumeró, uno por uno. |  |  |
| 12:55.6 | Quiroz la cita de una copia. |  |  |
| 12:57.5 | Esa copia la mandó el propio Amat a Madrid, y pidió que la conducta de Ulloa no quedara sin castigo. |  |  |
| 13:04.4 | Ulloa ya estaba fuera del Perú. |  |  |
| 13:06.7 | Juan de Alasta, no: era su partidario y su fiador, el que respondía por él con sus propios bienes. |  |  |
| 13:13.1 | En venganza, Amat lo metió preso. |  |  |
| 13:15.9 | En la cárcel, Alasta mostró señales de locura. |  |  |

## s07 · la rebelión y la reforma — `Riel` · 13:39.6–15:21.4 (101.9 s)

- **Cambio:** de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo»
- **Intensidad:** 4 · **Música:** bajo (mar) → presente → protagonista → derrumbe (protagonista) → bajo con lo abolido
- **Semáforo para enseñar:** 🟡 11.0 datos/min
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 23.4 s · 234 palabras · 151 por minuto · 17 frases de 13.8 palabras en promedio (la más larga: 23) · 5 pausa(s) de párrafo (≥ 1 s) · 9 cambios de imagen
- **Nombres y cifras que se dicen (17):** Corona · José Antonio de Areche · Madrid · Ulloa y Juan · Según Quiroz · Perú · José Gabriel Condorcanqui · Cuzco · Túpac Amaru Segundo · Quiroz · Guamán Poma · Areche · mil · setenta y siete · ochenta · ochenta y cuatro · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 13:39.6 |  | **amb0_d** — (beat propio) |  |
| 13:39.6 |  |  | música s07-m3.mp3 (nivel 1, mezcla en la pista) |
| 13:39.6 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 13:39.9 | Amat dejó el cargo en mil setecientos setenta y seis. |  |  |
| 13:43.5 | Pero la Corona igual quiso reformar. |  |  |
| 13:46.3 | Desde mil setecientos setenta y siete lo intentó José Antonio de Areche, un visitador: un enviado de Madrid con amplios poderes. |  |  |
| 13:54.7 | Trabajaba con una copia del informe secreto de Ulloa y Juan. |  |  |
| 13:58.6 | Según Quiroz, las reformas buscaban que el Perú produjera más rentas para la Corona. |  |  |
| 14:04.5 | En mil setecientos ochenta estalló una gran rebelión. |  |  |
| 14:06.7 |  | **amb3_d** — (beat propio) |  |
| 14:06.7 |  |  | ambiente higgsfield/02-cielo-altura-aves (0.533) |
| 14:07.2 |  | **amb0_h** — (beat propio) |  |
| 14:07.2 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 14:08.0 | La encabezó José Gabriel Condorcanqui, un cacique del Cuzco que tomó el nombre de Túpac Amaru Segundo. |  |  |
| 14:14.3 | Había intentado por la vía legal remediar los abusos contra los indios, y había fracasado. |  |  |
| 14:19.7 | Pedía abolir el corregidor, el reparto, el tributo y la mita. |  |  |
| 14:24.3 | Para Quiroz, era otro reformador contra la corrupción de los funcionarios, en la tradición de Guamán Poma. |  |  |
| 14:27.8 |  | **amb1_d** — (beat propio) |  |
| 14:27.8 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.188) |
| 14:28.3 |  | **amb3_h** — (beat propio) |  |
| 14:28.3 |  |  | se va el ambiente higgsfield/02-cielo-altura-aves |
| 14:33.5 | Fue apresado y ejecutado. |  |  |
| 14:35.8 | La ejecución fue en mayo de mil setecientos ochenta y uno, en la plaza del Cuzco. |  |  |
| 14:42.2 | En mil setecientos ochenta y cuatro, la Corona abolió dos de las cosas que él pedía: los corregidores y el reparto. |  |  |
| 14:44.7 |  | **amb4_d** — (beat propio) |  |
| 14:44.7 |  |  | ambiente higgsfield/01-viento-puna (0.825) |
| 14:45.2 |  | **amb1_h** — (beat propio) |  |
| 14:45.2 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 14:49.3 | Y creó las intendencias: en cada provincia, un intendente manejaba las rentas sin pasar por el virrey. |  |  |
| 14:55.7 | Al principio, la recaudación creció. |  |  |
| 14:58.7 | Pero, según Quiroz, los intendentes empezaron a asumir «la misma autoridad despótica que los corregidores», y la venta forzada a los indios siguió. |  |  |
| 15:08.5 | Los reformadores tampoco duraron: Areche se fue impopular, y unos años después llamaron a Madrid a su sucesor. |  |  |
| 15:08.5 |  | **amb2_d** — (beat propio) |  |
| 15:08.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 15:09.0 |  | **amb4_h** — (beat propio) |  |
| 15:09.0 |  |  | se va el ambiente higgsfield/01-viento-puna |

## s08 · residencias que no castigaban — `Riel` · 15:21.4–17:30.5 (129.1 s)

- **Cambio:** de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo»
- **Intención:** la escena del sello: casi todo en el tablero; la única salida es el derrumbe de 1786, sin personas
- **Intensidad:** 4 · **Música:** bajo (rebelión) → presente (cierre, respiro del gato) → bajo → presente en la cita (bordón)
- **Semáforo para enseñar:** 🟡 voz seguida 34 s
- **Métricas:** voz el 66 % del tiempo · tramo más largo sin pausa de párrafo: 33.6 s · 262 palabras · 162 por minuto · 17 frases de 15.4 palabras en promedio (la más larga: 25) · 5 pausa(s) de párrafo (≥ 1 s) · 5 cambios de imagen
- **Nombres y cifras que se dicen (3):** Quiroz · Túpac Amaru · A

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 15:21.4 |  | **amb0_d** — (beat propio) |  |
| 15:21.4 |  |  | música s08-m3a.mp3 (nivel 1, mezcla en la pista) |
| 15:21.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 15:21.7 | Pero a los que abusaban casi nunca los castigaron. |  |  |
| 15:24.9 | Quiroz llama a los juicios de residencia mecanismos «de prominente ineficacia». |  |  |
| 15:29.7 | Escribe que «la mayoría de las veces, los residenciados eran absueltos o reprendidos levemente». |  |  |
| 15:36.4 | Algunos virreyes perdieron el cargo, pero el libro no registra que alguno recibiera en su residencia una pena por corrupción. |  |  |
| 15:43.4 | Según Quiroz, Amat, el que acusó a Ulloa, se vio envuelto en múltiples corruptelas. |  |  |
| 15:48.4 | Los cargos contra él iban del fraude de alto vuelo a la apropiación de joyas y propiedades. |  |  |
| 15:55.2 | Antes de irse, a Amat también le exigieron fiadores, por cien mil pesos, para responder a los juicios. |  |  |
| 16:01.0 | Nobles y mercaderes de Lima lo demandaron por más de setecientos cincuenta mil. |  |  |
| 16:05.3 | El juicio de residencia de Amat es uno de los más largos que se guardan en los archivos, y el libro no dice cómo terminó. |  |  |
| 16:32.5 | Quiroz advierte que el historiador no es un juez: que no haya sentencias no quiere decir que no haya habido corrupción. |  |  |
| 16:39.7 | Los castigos claros que cuenta el libro cayeron sobre funcionarios medianos, o sobre los que denunciaban. |  |  |
| 16:45.0 | En Huancavelica, por ejemplo, un intendente metió presos a tres empleados y les confiscó sus bienes. |  |  |
| 16:53.4 | En mil setecientos ochenta y seis, una parte de la mina de Huancavelica se vino abajo. |  |  |
| 16:53.6 |  | _ficha:_ 1786 · SE DERRUMBA UNA PARTE DE LA MINA · DE SANTA BÁRBARA, EN HUANCAVELICA |  |
| 16:55.4 |  | **amb2_d** — (beat propio) |  |
| 16:55.4 |  |  | ambiente higgsfield/06-interior-mina (0.994) |
| 16:56.9 |  | **amb0_h** — (beat propio) |  |
| 16:56.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 16:59.6 | Un viejo minero declaró después que, desde que Ulloa la entregó, todos aseguraban que se iba a caer. |  |  |
| 17:00.4 |  | **amb1_d** — (beat propio) |  |
| 17:00.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 17:01.9 |  | **amb2_h** — (beat propio) |  |
| 17:01.9 |  |  | se va el ambiente higgsfield/06-interior-mina |
| 17:06.8 | Entonces, ¿hasta dónde había llegado? |  |  |
| 17:09.6 | Ulloa perdió, Túpac Amaru fue ejecutado y los reformadores fueron relevados. |  |  |
| 17:14.6 |  | _ficha:_ ALFONSO W. QUIROZ · HISTORIADOR · HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013) |  |
| 17:14.7 | Alfonso Quiroz lo dice así: «A pesar de serios intentos por efectuar reformas, la corrupción profundamente arraigada venció». |  |  |
| 17:20.3 |  |  | música s08-m3b.mp3 (nivel 1, mezcla en la pista) |

## s09 · la cuenta de la colonia — `Riel` · 17:30.5–19:20.1 (109.6 s)

- **Cambio:** de «se robaba» a «lo desviado era casi seis de cada diez pesos del gasto y cuatro de cada cien de la economía: los mismos dos millones, dos varas de medir; en los años de Ulloa, más de la mitad del gasto»
- **Intención:** una sola pila que no cambia de tamaño, puesta al lado de dos cosas de tamaño muy distinto: la cámara se abre cuando cambia la vara de medir
- **Intensidad:** 3 · **Música:** bajo → presente
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 16.9 s · 267 palabras · 157 por minuto · 17 frases de 15.7 palabras en promedio (la más larga: 25) · 8 pausa(s) de párrafo (≥ 1 s) · 1 cambios de imagen
- **Nombres y cifras que se dicen (9):** Quiroz · PBI · Ulloa · tres y seis · diez · dos millones · diez mil · dos y cinco · cien

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 17:30.5 |  | **amb0_d** — (beat propio) |  |
| 17:30.5 |  |  | música s09-m3.mp3 (nivel 1, mezcla en la pista) |
| 17:30.5 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 17:30.8 | Por eso Quiroz no buscó condenas: sacó la cuenta. |  |  |
| 17:35.0 | Primero suma lo desviado: el premio del virrey, lo que sacaban los cargos, las deudas sin cobrar y los impuestos perdidos por el contrabando. |  |  |
| 17:43.7 | Y advierte que su cálculo es provisional y conservador: calculado por lo bajo. |  |  |
| 17:49.6 | Tomemos una sola década: la de mil setecientos cincuenta, cuando Ulloa llegó a Huancavelica. |  |  |
| 17:55.4 | En esa década, lo desviado sumó, en promedio, unos dos millones de pesos al año. |  |  |
| 18:00.7 | Por cuenta nuestra, eso alcanzaba para el sueldo de un año de diez mil trabajadores libres de la mina. |  |  |
| 18:07.7 | ¿Eso es mucho o poco? |  |  |
| 18:09.6 | Depende de contra qué se mida, y Quiroz lo mide contra dos cosas. |  |  |
| 18:14.3 | La primera es el gasto: todo lo que gastaba en un año el gobierno del virreinato. |  |  |
| 18:19.1 | Eran unos tres millones y medio de pesos al año. |  |  |
| 18:22.1 | Es decir: por cada diez pesos que gastaba el gobierno, lo desviado equivalía a casi seis, aparte de esos diez. |  |  |
| 18:30.9 | La segunda es mucho más grande: el PBI, todo lo que producía el virreinato en un año. |  |  |
| 18:36.9 | Quiroz lo estima a partir de la plata que salía de las minas: unos cuarenta y ocho millones de pesos. |  |  |
| 18:42.7 | Contra esa medida, los mismos dos millones equivalían a cuatro de cada cien pesos. |  |  |
| 18:49.3 | No son dos resultados que se contradicen: son los mismos dos millones, medidos contra dos cosas de tamaño muy distinto. |  |  |
| 19:00.3 | Las otras décadas del episodio se calculan igual, con las mismas dos medidas. |  |  |
| 19:05.5 | Entonces, según la cuenta de Quiroz, mientras Ulloa denunciaba el abuso, lo desviado en todo el virreinato equivalía a más de la mitad del gasto. |  |  |

## s10 · lo que hereda la república — `Riel` · 19:20.1–21:35.4 (135.3 s)

- **Cambio:** de «se acaba la colonia» a «el sistema pasa a la república, y la plata sigue saliendo»
- **Intensidad:** 1 · **Música:** presente → bajo → mascotas protagonista (breve) → tema protagonista hasta el final
- **Semáforo para enseñar:** 🟡 voz seguida 37 s · frase de 41 palabras
- **Métricas:** voz el 78 % del tiempo · tramo más largo sin pausa de párrafo: 36.7 s · 295 palabras · 150 por minuto · 16 frases de 18.4 palabras en promedio (la más larga: 41) · 7 pausa(s) de párrafo (≥ 1 s) · 8 cambios de imagen
- **Nombres y cifras que se dicen (8):** Pezuela · Quiroz · La Serna · Perú · Ulloa y Juan · Londres · Saqueo · mil

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 19:20.1 |  | **amb0_d** — (beat propio) |  |
| 19:20.1 |  |  | música s10-m3a.mp3 (nivel 1, mezcla en la pista) |
| 19:20.1 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 19:20.4 | Pero cuando la colonia se acabó, su manera de gobernar siguió en pie. |  |  |
| 19:24.7 | En mil ochocientos veintiuno, el virrey Pezuela fue depuesto, según Quiroz, «por sus claras falencias, defectos militares y venalidad». |  |  |
| 19:33.8 | De esa venalidad hay un caso en una carta enviada de Lima en mil ochocientos dieciocho: a cambio de trescientos mil pesos de unos comerciantes, Pezuela permitió cargar azúcar y tabaco, libres de impuestos, en los barcos de una expedición militar. |  |  |
| 19:48.7 | De los virreyes que Quiroz compara, los que más ganancias privadas amasaron con el cargo fueron tres: Castelldosrius, Amat y Pezuela. |  |  |
| 19:58.1 | A Pezuela lo depuso el general La Serna, y para Quiroz quizás fue el primer golpe militar moderno del Perú. |  |  |
| 20:05.4 | La colonia dejó también deudas: los gastos militares vaciaban el tesoro del virreinato, y la élite de Lima prefería prestarle dinero antes que pagar impuestos directos. |  |  |
| 20:15.7 | En mil setecientos setenta y siete se establecieron préstamos con interés: Quiroz lo llama un embrionario sistema de crédito público. |  |  |
| 20:23.7 | La república se quedó con el sistema y con la deuda. |  |  |
| 20:27.0 | Y sus caudillos, según Quiroz, «heredaron la influencia de los oficiales militares del tardío sistema colonial». |  |  |
| 20:34.8 | El informe secreto de Ulloa y Juan se publicó recién en mil ochocientos veintiséis, en Londres. |  |  |
| 20:36.7 |  | **amb2_d** — (beat propio) |  |
| 20:36.7 |  |  | ambiente higgsfield/12-imprenta-londres-b (1) |
| 20:37.2 |  | **amb0_h** — (beat propio) |  |
| 20:37.2 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 20:43.3 | Un comerciante inglés lo editó para advertir sobre las malas condiciones políticas y de inversión que heredaban las nuevas repúblicas. |  |  |
| 20:50.7 | Para ese año, el Perú ya se había prestado dinero en Londres, dos veces, en nombre de su independencia. |  |  |
| 20:50.7 |  | **amb1_d** — (beat propio) |  |
| 20:50.7 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 20:51.2 |  | **amb2_h** — (beat propio) |  |
| 20:51.2 |  |  | se va el ambiente higgsfield/12-imprenta-londres-b |
| 20:58.3 | Entonces, la colonia se fue, pero dejó sus militares, sus préstamos y sus redes de favores. |  |  |
| 21:03.6 |  |  | música s10-m3b.mp3 (nivel 1, mezcla en la pista) |
| 21:07.2 | Y la plata piña siguió saliendo a escondidas, ahora muchas veces en barcos de guerra británicos. |  |  |
| 21:07.4 |  | **amb3_d** — (beat propio) |  |
| 21:07.4 |  |  | ambiente higgsfield/05-playa-noche (1) |
| 21:08.9 |  | **amb1_h** — (beat propio) |  |
| 21:08.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 21:17.6 | Falta saber quién pagó la guerra de la independencia, y a dónde fue a parar la plata. |  |  |
| 21:18.2 |  | **amb3_h** — (beat propio) |  |
| 21:18.2 |  |  | se va el ambiente higgsfield/05-playa-noche |
| 21:23.6 | Próximo episodio: Saqueo patriota. |  |  |

