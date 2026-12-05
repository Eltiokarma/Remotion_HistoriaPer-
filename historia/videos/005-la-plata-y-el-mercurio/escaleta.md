# Escaleta — 005-la-plata-y-el-mercurio · Ep. 1 · La plata y el mercurio

Generada con `npm run escaleta` a partir de `escenas.json`, los tiempos de la voz (`narracion_tiempos.json` o, si no hay, los de la provisional) y el guion. No se edita a mano: se vuelve a generar cada vez que cambia algo.

Columnas: **t** = minuto del video · **Voz** = cada frase cuando empieza · **Imagen** = cada beat (lo que cambia en pantalla) · **Sonido** = música, ambientes y silencios. Las palabras de la voz están escritas como las lee el TTS (números en letras, nombres extranjeros como suenan).

## Resumen por escena

| Escena | Componente | Empieza | Dura | Voz | Voz seguida máx. | Palabras/min | Palabras por frase | Frase más larga | Pausas de párrafo | Nombres y cifras | Cambios de imagen | Semáforo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| s00 | Riel | 0:00.0 | 103 s | 80 % | 24 s | 170 | 14.9 | 26 | 6 | 7 (4.4/min) | 2 (1.3/min) | 🟡 frase de 26 palabras · voz 80 % |
| s01 | Riel | 1:42.6 | 96 s | 77 % | 21 s | 166 | 14.6 | 23 | 5 | 19 (13.4/min) | 9 (6.4/min) | 🟡 13.4 datos/min |
| s02 | Riel | 3:18.5 | 78 s | 71 % | 23 s | 160 | 15.0 | 27 | 5 | 10 (8.9/min) | 1 (0.9/min) | 🟡 frase de 27 palabras · 8.9 datos/min |
| s03 | Riel | 4:36.4 | 135 s | 74 % | 40 s | 173 | 16.9 | 31 | 5 | 12 (6.5/min) | 13 (7.0/min) | 🔴 voz seguida 40 s · frase de 31 palabras · 6.5 datos/min |
| s04 | Riel | 6:51.1 | 95 s | 73 % | 21 s | 162 | 16.4 | 19 | 5 | 7 (5.3/min) | 19 (14.4/min) | 🟢 |
| s05 | Riel | 8:25.7 | 147 s | 70 % | 24 s | 172 | 14.5 | 22 | 6 | 5 (2.5/min) | 45 (22.3/min) | 🟢 |
| s06 | Riel | 10:53.1 | 164 s | 70 % | 20 s | 154 | 14.0 | 31 | 9 | 14 (6.2/min) | 5 (2.2/min) | 🟡 frase de 31 palabras · 6.2 datos/min |
| s07 | Riel | 13:37.3 | 102 s | 79 % | 23 s | 151 | 13.8 | 23 | 5 | 17 (11.0/min) | 9 (5.8/min) | 🟡 11.0 datos/min |
| s08 | Riel | 15:19.2 | 129 s | 66 % | 34 s | 162 | 15.4 | 25 | 5 | 3 (1.9/min) | 5 (3.1/min) | 🟡 voz seguida 34 s |
| s09 | Riel | 17:28.2 | 110 s | 79 % | 17 s | 157 | 15.7 | 25 | 8 | 9 (5.3/min) | 1 (0.6/min) | 🟢 |
| s10 | Riel | 19:17.8 | 135 s | 78 % | 37 s | 150 | 18.4 | 41 | 7 | 8 (4.1/min) | 8 (4.1/min) | 🟡 voz seguida 37 s · frase de 41 palabras |

Total: 21:33.1. Semáforo (src/direction/ritmo.ts → ENSENAR): voz seguida ≤ 25 s, frases ≤ 25 palabras, ≤ 6 nombres y cifras por minuto, voz ≤ 80 % de la escena. 🟢 cumple · 🟡 una o dos alertas · 🔴 tres o más · ⚪ fuera del semáforo a propósito (excepción declarada).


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

## s03 · el virrey que llegó endeudado — `Riel` · 4:36.4–6:51.1 (134.7 s)

- **Cambio:** de «el virrey representa al rey» a «el virrey viene a recuperar lo suyo»
- **Intensidad:** 3 · **Música:** bajo (arpa) → presente (virrey) → chacona presente → bajo en el gato → protagonista (respiro largo) → bajo
- **Semáforo para enseñar:** 🔴 voz seguida 40 s · frase de 31 palabras · 6.5 datos/min
- **Métricas:** voz el 74 % del tiempo · tramo más largo sin pausa de párrafo: 39.6 s · 321 palabras · 173 por minuto · 19 frases de 16.9 palabras en promedio (la más larga: 31) · 5 pausa(s) de párrafo (≥ 1 s) · 13 cambios de imagen
- **Nombres y cifras que se dicen (12):** Ulloa · Lima · Castelldosrius · Quiroz · Perú · España · Madrid · mil · siete · tres millones · diez · cien millones

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 4:36.4 |  | **amb0_d** — (beat propio) |  |
| 4:36.4 |  |  | música s03-m3a.mp3 (nivel 1, mezcla en la pista) |
| 4:36.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 4:36.7 | Un ejemplo de antes de Ulloa. |  |  |
| 4:39.1 | En mil setecientos siete llegó a Lima el virrey marqués de Castelldosrius. |  |  |
| 4:40.3 |  | **amb4_d** — (beat propio) |  |
| 4:40.3 |  |  | ambiente higgsfield/03-plaza-lima-1707 (1) |
| 4:40.8 |  | **amb0_h** — (beat propio) |  |
| 4:40.8 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 4:43.6 | No compró el cargo. |  |  |
| 4:45.0 | Había sido embajador de España en la corte de Luis Catorce, en Francia, y apoyó sin condiciones a Felipe Quinto, el primer rey Borbón, en la guerra por la corona española. |  |  |
| 4:54.8 | En mil setecientos dos, el rey le dio el virreinato del Perú como recompensa. |  |  |
| 4:59.3 | Pero la guerra en el mar no lo dejó embarcarse hasta mil setecientos seis, y esa misma guerra le costó sus propiedades en Barcelona, que cayó en manos del bando rival. |  |  |
| 5:08.4 | Según Quiroz, el futuro virrey estaba «fuertemente endeudado», prometía devolver favores y tal vez contaba con recuperar su fortuna en el Perú. |  |  |
| 5:16.9 | Pidió la licencia de viaje de costumbre, pero para un séquito inusualmente grande, en el que había muchos franceses. |  |  |
| 5:24.0 |  | **amb1_d** — (beat propio) |  |
| 5:24.0 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 5:24.5 | Se asoció con comerciantes de alto rango, nacidos en España. |  |  |
| 5:24.5 |  | **amb4_h** — (beat propio) |  |
| 5:24.5 |  |  | se va el ambiente higgsfield/03-plaza-lima-1707 |
| 5:28.0 | Contra las órdenes de la Corona, ellos hacían contrabando con capitanes de barcos franceses. |  |  |
| 5:31.1 |  | **amb5_d** — (beat propio) |  |
| 5:31.1 |  |  | ambiente higgsfield/04-costa-pisco (1) |
| 5:31.6 |  | **amb1_h** — (beat propio) |  |
| 5:31.6 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 5:37.5 | De ese negocio, de unos tres millones de pesos, el virrey se quedó con la cuarta parte. |  |  |
| 5:45.1 | Esa parte no la cobraba él mismo: lo hacía un hombre de su confianza, que también manejaba lo que el virrey cobraba por nombrar autoridades interinas. |  |  |
| 5:51.5 |  |  | música s03-m3b.mp3 (nivel 1, mezcla en la pista) |
| 5:53.1 | En Pisco, adonde llegaban naves francesas, una de esas autoridades interinas ocupó el lugar del titular, Francisco Espinosa. |  |  |
| 6:01.3 |  | **amb2_d** — (beat propio) |  |
| 6:01.3 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.185) |
| 6:01.4 | Lo denunció ante el Consejo de Indias la facción de Espinosa, que reunía a muchos comerciantes vascos contrarios a ese contrabando «corrupto». |  |  |
| 6:01.8 |  | **amb5_h** — (beat propio) |  |
| 6:01.8 |  |  | se va el ambiente higgsfield/04-costa-pisco |
| 6:09.2 | En Madrid, el fiscal del caso calculó que, en diez años, los franceses se habían llevado cerca de cien millones de pesos en plata. |  |  |
| 6:09.4 |  | **amb6_d** — (beat propio) |  |
| 6:09.4 |  |  | ambiente higgsfield/10-sala-consejo-indias (1) |
| 6:09.9 |  | **amb2_h** — (beat propio) |  |
| 6:09.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 6:16.8 | Y sostuvo que el palacio del virrey se había convertido en un «burdel». |  |  |
| 6:21.6 |  | **amb3_d** — (beat propio) |  |
| 6:21.6 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 6:21.7 | Castelldosrius fue separado del cargo, una sanción con pocos precedentes, y murió en Lima esperando su apelación. |  |  |
| 6:22.1 |  | **amb6_h** — (beat propio) |  |
| 6:22.1 |  |  | se va el ambiente higgsfield/10-sala-consejo-indias |
| 6:42.1 | Pero, en las cuentas de Quiroz, lo del virrey era de las partes más chicas. |  |  |
| 6:46.8 | Lo grueso se sacaba más abajo. |  |  |

## s04 · lo que se sacaba desde abajo — `Riel` · 6:51.1–8:25.7 (94.6 s)

- **Cambio:** de «el cargo cuesta» a «el cargo se recupera exprimiendo a los indios, y al final se compra al juez»
- **Intención:** cada concepto llega con su imagen; al «Entonces», los tres pasos quedan juntos en el extremo izquierdo del riel
- **Intensidad:** 3 · **Música:** presente → bajo en la mita y Guamán Poma → presente en el juicio de residencia
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 73 % del tiempo · tramo más largo sin pausa de párrafo: 20.9 s · 213 palabras · 162 por minuto · 13 frases de 16.4 palabras en promedio (la más larga: 19) · 5 pausa(s) de párrafo (≥ 1 s) · 19 cambios de imagen
- **Nombres y cifras que se dicen (7):** Según Ulloa y Juan · Huancavelica · Guamán Poma · Ulloa y Juan · mil · sesenta · tres

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 6:51.1 |  | **amb0_d** — (beat propio) |  |
| 6:51.1 |  |  | música s04-m3.mp3 (nivel 1, mezcla en la pista) |
| 6:51.1 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.189) |
| 6:51.4 | Abajo estaba, por ejemplo, el corregidor, la autoridad del rey en una provincia. |  |  |
| 6:56.6 | Él cobraba el tributo, el pago anual que la ley les imponía a los indios varones adultos. |  |  |
| 6:56.8 |  | **amb5_d** — (beat propio) |  |
| 6:56.8 |  |  | ambiente higgsfield/01-viento-puna (0.775) |
| 6:57.3 |  | **amb0_h** — (beat propio) |  |
| 6:57.3 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 7:01.9 | Según Ulloa y Juan, se lo exigía también a los que la ley dejaba fuera. |  |  |
| 7:06.2 | Y con ayuda de caciques y curas llevaba doble cuenta: reportaba menos indios y se quedaba con la diferencia. |  |  |
| 7:15.8 | Además estaba el reparto: el corregidor obligaba a los indios a comprarle mercancías y mulas a precios exorbitantes. |  |  |
| 7:15.8 |  | **amb1_d** — (beat propio) |  |
| 7:15.8 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 7:15.9 |  | **amb6_d** — (beat propio) |  |
| 7:15.9 |  |  | ambiente higgsfield/11-patio-obraje (1) |
| 7:16.3 |  | **amb5_h** — (beat propio) |  |
| 7:16.3 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 7:16.4 |  | **amb1_h** — (beat propio) |  |
| 7:16.4 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 7:27.2 |  | **amb2_d** — (beat propio) |  |
| 7:27.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.185) |
| 7:27.3 | Las quejas contra ese cargo venían desde que se creó, en la década de mil quinientos sesenta. |  |  |
| 7:27.7 |  | **amb6_h** — (beat propio) |  |
| 7:27.7 |  |  | se va el ambiente higgsfield/11-patio-obraje |
| 7:35.2 | Y estaba la mita, el trabajo forzado de los indios en las minas. |  |  |
| 7:35.3 |  | **amb7_d** — (beat propio) |  |
| 7:35.3 |  |  | ambiente higgsfield/06-interior-mina (1) |
| 7:35.9 |  | **amb2_h** — (beat propio) |  |
| 7:35.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 7:39.2 | Ya en mil seiscientos veintidós se denunciaba que en Huancavelica los derrumbes mataban a muchos indios. |  |  |
| 7:44.7 |  | **amb3_d** — (beat propio) |  |
| 7:44.7 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 7:45.0 |  | **amb7_h** — (beat propio) |  |
| 7:45.0 |  |  | se va el ambiente higgsfield/06-interior-mina |
| 7:46.7 | Unos años antes, el cronista indígena Guamán Poma había dibujado los abusos de corregidores y curas. |  |  |
| 7:52.6 | Quiroz considera su obra el primer tratado contra la corrupción que causaba el maltrato a los indios. |  |  |
| 8:00.8 | Al terminar su mandato, cada autoridad pasaba por un juicio de residencia, una revisión de lo que había hecho. |  |  |
| 8:03.6 |  | **amb8_d** — (beat propio) |  |
| 8:03.6 |  | **amb9_d** — (beat propio) |  |
| 8:03.6 |  |  | ambiente higgsfield/10-sala-consejo-indias (0.655) |
| 8:03.6 |  |  | ambiente higgsfield/14-murmullo-juicio (0.539) |
| 8:04.1 |  | **amb3_h** — (beat propio) |  |
| 8:04.1 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 8:06.8 | Pero, según Ulloa y Juan, corregidores y virreyes simplemente sobornaban al juez para evitar el castigo. |  |  |
| 8:13.8 |  | **amb4_d** — (beat propio) |  |
| 8:13.8 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.188) |
| 8:13.9 | Entonces, el ciclo tenía tres pasos: pagar por el cargo, recuperarlo desde abajo y comprar al juez. |  |  |
| 8:14.3 |  | **amb8_h** — (beat propio) |  |
| 8:14.3 |  | **amb9_h** — (beat propio) |  |
| 8:14.3 |  |  | se va el ambiente higgsfield/10-sala-consejo-indias |
| 8:14.3 |  |  | se va el ambiente higgsfield/14-murmullo-juicio |

## s05 · la mina del rey — `Riel` · 8:25.7–10:53.1 (147.4 s)

- **Cambio:** de «la mina da plata al rey» a «el mercurio del rey hacía plata que no pasaba por el rey»
- **Intención:** la secuencia propia del episodio: un recorrido de la mina al almacén y cuatro fotos bajo 1758, una por paso; al «ahí entraba el fraude» se ven todas juntas, como esquema, y el fraude se cuelga al lado
- **Intensidad:** 4 · **Música:** presente → protagonista en los respiros (chacona) → presente (tensión) → bajo en la playa y la roca → presente con «Entonces…»
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 70 % del tiempo · tramo más largo sin pausa de párrafo: 23.7 s · 348 palabras · 172 por minuto · 24 frases de 14.5 palabras en promedio (la más larga: 22) · 6 pausa(s) de párrafo (≥ 1 s) · 45 cambios de imagen
- **Nombres y cifras que se dicen (5):** Corona · Según Ulloa · Lima · Ulloa · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 8:25.7 |  | **amb0_d** — (beat propio) |  |
| 8:25.7 |  |  | música s05-m3a.mp3 (nivel 1, mezcla en la pista) |
| 8:25.7 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 8:26.0 | Pero no solo se exprimía a los indios: también al rey, en su propia mina. |  |  |
| 8:29.5 |  | **amb8_d** — (beat propio) |  |
| 8:29.5 |  |  | ambiente higgsfield/01-viento-puna (1) |
| 8:30.0 |  | **amb0_h** — (beat propio) |  |
| 8:30.0 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 8:30.7 |  | **amb9_d** — (beat propio) |  |
| 8:30.7 |  |  | ambiente higgsfield/01-viento-puna (0.338) |
| 8:31.2 |  | **amb8_h** — (beat propio) |  |
| 8:31.2 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 8:35.2 |  | **amb10_d** — (beat propio) |  |
| 8:35.2 |  |  | ambiente higgsfield/01-viento-puna (0.714) |
| 8:35.5 | El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo. |  |  |
| 8:35.7 |  | **amb9_h** — (beat propio) |  |
| 8:35.7 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 8:40.8 | Para asegurarse esa compra, el tesoro real les adelantaba dinero a los mineros de Huancavelica. |  |  |
| 8:47.2 | ¿Y para qué servía ese mercurio? |  |  |
| 8:47.2 |  | **amb1_d** — (beat propio) |  |
| 8:47.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 8:47.3 |  | **amb11_d** — (beat propio) |  |
| 8:47.3 |  |  | ambiente higgsfield/09-ingenio-amalgamacion (1) |
| 8:47.7 |  | **amb10_h** — (beat propio) |  |
| 8:47.7 |  |  | se va el ambiente higgsfield/01-viento-puna |
| 8:47.8 |  | **amb1_h** — (beat propio) |  |
| 8:47.8 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 8:49.2 | Para sacar la plata, el mineral se molía y se mezclaba con mercurio. |  |  |
| 8:53.3 | El mercurio se pega a la plata y la separa de la piedra. |  |  |
| 8:56.5 |  | **amb12_d** — (beat propio) |  |
| 8:56.5 |  |  | ambiente higgsfield/09-ingenio-amalgamacion (0.454) |
| 8:57.0 |  | **amb11_h** — (beat propio) |  |
| 8:57.0 |  |  | se va el ambiente higgsfield/09-ingenio-amalgamacion |
| 8:59.0 |  | **amb13_d** — (beat propio) |  |
| 8:59.0 |  |  | ambiente higgsfield/09-ingenio-amalgamacion (1) |
| 8:59.2 | Esa pasta de plata y mercurio se exprimía en un paño y después se calentaba. |  |  |
| 8:59.2 |  | **amb2_d** — (beat propio) |  |
| 8:59.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.182) |
| 8:59.5 |  | **amb12_h** — (beat propio) |  |
| 8:59.5 |  |  | se va el ambiente higgsfield/09-ingenio-amalgamacion |
| 8:59.7 |  | **amb13_h** — (beat propio) |  |
| 8:59.7 |  |  | se va el ambiente higgsfield/09-ingenio-amalgamacion |
| 9:02.1 |  | **amb14_d** — (beat propio) |  |
| 9:02.1 |  |  | ambiente higgsfield/07-horno-desazogar (1) |
| 9:02.5 |  | **amb2_h** — (beat propio) |  |
| 9:02.5 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 9:03.7 | Con el calor, el mercurio se iba en vapor, y una parte se recogía para usarla otra vez. |  |  |
| 9:08.7 |  | **amb15_d** — (beat propio) |  |
| 9:08.7 |  |  | ambiente higgsfield/07-horno-desazogar (0.396) |
| 9:09.1 |  | **amb14_h** — (beat propio) |  |
| 9:09.1 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:11.7 |  | **amb16_d** — (beat propio) |  |
| 9:11.7 |  |  | ambiente higgsfield/07-horno-desazogar (1) |
| 9:11.9 | Lo que quedaba era una masa de plata esponjosa, en forma de cono: la piña. |  |  |
| 9:12.1 |  | **amb15_h** — (beat propio) |  |
| 9:12.1 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:18.9 | Pero una piña todavía no era plata legal. |  |  |
| 9:21.7 | Había que llevarla a la fundición oficial, donde la fundían en barras. |  |  |
| 9:21.7 |  | **amb3_d** — (beat propio) |  |
| 9:21.7 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 9:21.8 |  | **amb17_d** — (beat propio) |  |
| 9:21.8 |  |  | ambiente higgsfield/07-horno-desazogar (0.734) |
| 9:22.1 |  | **amb16_h** — (beat propio) |  |
| 9:22.1 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:22.3 |  | **amb3_h** — (beat propio) |  |
| 9:22.3 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 9:25.6 | Allí el rey cobraba su parte: el quinto real. |  |  |
| 9:28.9 | El nombre venía de cuando era la quinta parte; en los años de Ulloa, en el Perú ya se pagaba la décima. |  |  |
| 9:34.7 | Pagar esa parte se llamaba quintar, y la barra ya quintada salía con su sello. |  |  |
| 9:38.8 |  | **amb18_d** — (beat propio) |  |
| 9:38.8 |  |  | ambiente higgsfield/07-horno-desazogar (0.21) |
| 9:39.3 |  | **amb17_h** — (beat propio) |  |
| 9:39.3 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:41.8 |  | **amb19_d** — (beat propio) |  |
| 9:41.8 |  |  | ambiente higgsfield/07-horno-desazogar (0.73) |
| 9:42.0 | La ley prohibía vender la plata antes de quintarla. |  |  |
| 9:42.3 |  | **amb18_h** — (beat propio) |  |
| 9:42.3 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:46.2 | Ahí entraba el fraude. |  |  |
| 9:46.2 |  | **amb4_d** — (beat propio) |  |
| 9:46.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.188) |
| 9:46.7 |  | **amb19_h** — (beat propio) |  |
| 9:46.7 |  |  | se va el ambiente higgsfield/07-horno-desazogar |
| 9:47.7 | Según Ulloa, los mineros de Huancavelica vendían mercurio por su cuenta a particulares, en vez de entregarlo al almacén del rey. |  |  |
| 9:54.8 | Con ese mercurio desviado, dice Quiroz, se hacía plata piña que nadie registraba y que no pagaba el quinto. |  |  |
| 9:57.4 |  | **amb20_d** — (beat propio) |  |
| 9:57.4 |  |  | ambiente higgsfield/08-fuego-clandestino (1) |
| 9:57.9 |  | **amb4_h** — (beat propio) |  |
| 9:57.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 10:01.9 | Y una piña sin quintar servía para comprar: era el medio preferido para pagar la mercancía de contrabando. |  |  |
| 10:05.7 |  | **amb5_d** — (beat propio) |  |
| 10:05.7 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 10:05.8 |  | **amb21_d** — (beat propio) |  |
| 10:05.8 |  |  | ambiente higgsfield/05-playa-noche (1) |
| 10:06.2 |  | **amb20_h** — (beat propio) |  |
| 10:06.2 |  |  | se va el ambiente higgsfield/08-fuego-clandestino |
| 10:06.3 |  | **amb5_h** — (beat propio) |  |
| 10:06.3 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 10:13.0 | Según Quiroz, los que más ganaban con ese contrabando eran los comerciantes de Lima. |  |  |
| 10:13.2 |  |  | música s05-m3b.mp3 (nivel 1, mezcla en la pista) |
| 10:15.9 |  | **amb6_d** — (beat propio) |  |
| 10:15.9 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 10:16.4 |  | **amb21_h** — (beat propio) |  |
| 10:16.4 |  |  | se va el ambiente higgsfield/05-playa-noche |
| 10:17.6 | Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía. |  |  |
| 10:27.3 | Y según Ulloa, las deudas de los mineros pasaron años sin cobrarse, por un descuido fraudulento. |  |  |
| 10:28.5 |  | **amb22_d** — (beat propio) |  |
| 10:28.5 |  |  | ambiente higgsfield/06-interior-mina (1) |
| 10:29.0 |  | **amb6_h** — (beat propio) |  |
| 10:29.0 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 10:33.1 | Algunos sacaban mineral de la misma roca que sostenía la mina, y tapaban el hueco con desmonte. |  |  |
| 10:39.6 | Entonces, el virrey cobraba su premio, el corregidor exprimía a los indios, y el mercurio del rey terminaba haciendo plata para otros. |  |  |
| 10:39.6 |  | **amb7_d** — (beat propio) |  |
| 10:39.6 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.186) |
| 10:40.1 |  | **amb22_h** — (beat propio) |  |
| 10:40.1 |  |  | se va el ambiente higgsfield/06-interior-mina |

## s06 · Ulloa contra la red — `Riel` · 10:53.1–13:37.3 (164.2 s)

- **Cambio:** de «llega el honesto y gana el juicio» a «al honesto lo acusan de lo mismo, y pierde»
- **Intención:** el único silencio del episodio, después de «y perdió»: nada se mueve, no hay riel ni corcho. Las flechas entre Ulloa y Amat se encienden solo cuando la voz las dice
- **Intensidad:** 5 · **Música:** presente (tensión) → bajo/presente (golpe) → pico → silencio de 2,35 s (a confirmar) → bajo (ep2-recorrido)
- **Semáforo para enseñar:** 🟡 frase de 31 palabras · 6.2 datos/min
- **Métricas:** voz el 70 % del tiempo · tramo más largo sin pausa de párrafo: 20.1 s · 350 palabras · 154 por minuto · 25 frases de 14.0 palabras en promedio (la más larga: 31) · 9 pausa(s) de párrafo (≥ 1 s) · 5 cambios de imagen
- **Nombres y cifras que se dicen (14):** Ulloa · Lima · Diego de Holgado · Manuel de Amat · Holgado · Según Ulloa · Amat · Perú · Juan de Alasta · Alasta · mil · sesenta · diez mil · sesenta y cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 10:53.1 |  | **amb0_d** — (beat propio) |  |
| 10:53.1 |  |  | música s06-m3a.mp3 (nivel 1, mezcla en la pista) |
| 10:53.1 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 10:53.4 | Por eso, en octubre de mil setecientos sesenta, Ulloa metió presos a los veedores, los encargados de vigilar la mina, y los acusó de permitir que se explotara de forma peligrosa. |  |  |
| 11:05.2 | Los detenidos tenían defensores con contactos en la corte del virrey. |  |  |
| 11:09.3 | A fines de mil setecientos sesenta y uno, un juez de Lima llegó de visita, soltó a los presos y cortó su proceso. |  |  |
| 11:20.1 | Después, el fiscal Diego de Holgado le abrió a Ulloa un juicio de residencia. |  |  |
| 11:25.0 | Las primeras decisiones fueron a su favor. |  |  |
| 11:27.4 | Pero el nuevo virrey, Manuel de Amat, y Holgado iniciaron nuevas investigaciones y lo acusaron de los mismos delitos que él había denunciado. |  |  |
| 11:37.1 | Según Ulloa, Amat estaba furioso porque él se negó a pagarle el soborno acostumbrado de ese puesto: diez mil pesos. |  |  |
| 11:44.5 | Eso es lo que Ulloa escribió a Madrid. |  |  |
| 11:47.0 | Si es cierto, el cargo de gobernador de Huancavelica tenía un precio que no figuraba en ningún papel: diez mil pesos, y los cobraba el virrey, para su bolsillo. |  |  |
| 12:02.8 | Ulloa pidió una y otra vez que lo relevaran, y llamó a su gobierno «un purgatorio de continuos desabrimientos». |  |  |
| 12:09.7 | En mil setecientos sesenta y cuatro dejó el Perú. |  |  |
| 12:13.1 | Quiroz lo resume así: «Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales, |  |  |
| 12:21.3 | y perdió». |  |  |
| 12:21.9 |  | **sil_desde** — (beat propio) |  |
| 12:21.9 |  | **amb0_h** — (beat propio) |  |
| 12:21.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 12:21.9 |  |  | **silencio deliberado** |
| 12:24.2 |  | **sil_hasta** — (beat propio) |  |
| 12:24.2 |  | **amb1_d** — (beat propio) |  |
| 12:24.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 12:24.2 |  |  | vuelve el sonido |
| 12:24.3 |  |  | música s06-m3b.mp3 (nivel 1, mezcla en la pista) |
| 12:24.4 | Madrid ya había aceptado relevar a Ulloa, y al virrey Amat le había ordenado no interferir con su partida. |  |  |
| 12:32.0 | Ulloa salió del Perú y, desde Panamá, le escribió una última carta al virrey. |  |  |
| 12:37.7 | No era una denuncia. |  |  |
| 12:39.4 | Iba dirigida al propio Amat: era un reproche, dicho a la cara. |  |  |
| 12:44.1 | En ella, Ulloa le reclamaba que, siendo virrey, había dejado delitos sin castigar. |  |  |
| 12:50.0 | Y se los enumeró, uno por uno. |  |  |
| 12:53.3 | Quiroz la cita de una copia. |  |  |
| 12:55.3 | Esa copia la mandó el propio Amat a Madrid, y pidió que la conducta de Ulloa no quedara sin castigo. |  |  |
| 13:02.1 | Ulloa ya estaba fuera del Perú. |  |  |
| 13:04.4 | Juan de Alasta, no: era su partidario y su fiador, el que respondía por él con sus propios bienes. |  |  |
| 13:10.8 | En venganza, Amat lo metió preso. |  |  |
| 13:13.6 | En la cárcel, Alasta mostró señales de locura. |  |  |

## s07 · la rebelión y la reforma — `Riel` · 13:37.3–15:19.2 (101.9 s)

- **Cambio:** de «la Corona reforma» a «reforma después de una rebelión, y los nuevos funcionarios hacen lo mismo»
- **Intensidad:** 4 · **Música:** bajo (mar) → presente → protagonista → derrumbe (protagonista) → bajo con lo abolido
- **Semáforo para enseñar:** 🟡 11.0 datos/min
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 23.4 s · 234 palabras · 151 por minuto · 17 frases de 13.8 palabras en promedio (la más larga: 23) · 5 pausa(s) de párrafo (≥ 1 s) · 9 cambios de imagen
- **Nombres y cifras que se dicen (17):** Corona · José Antonio de Areche · Madrid · Ulloa y Juan · Según Quiroz · Perú · José Gabriel Condorcanqui · Cuzco · Túpac Amaru Segundo · Quiroz · Guamán Poma · Areche · mil · setenta y siete · ochenta · ochenta y cuatro · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 13:37.3 |  | **amb0_d** — (beat propio) |  |
| 13:37.3 |  |  | música s07-m3.mp3 (nivel 1, mezcla en la pista) |
| 13:37.3 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 13:37.6 | Amat dejó el cargo en mil setecientos setenta y seis. |  |  |
| 13:41.2 | Pero la Corona igual quiso reformar. |  |  |
| 13:44.0 | Desde mil setecientos setenta y siete lo intentó José Antonio de Areche, un visitador: un enviado de Madrid con amplios poderes. |  |  |
| 13:52.4 | Trabajaba con una copia del informe secreto de Ulloa y Juan. |  |  |
| 13:56.3 | Según Quiroz, las reformas buscaban que el Perú produjera más rentas para la Corona. |  |  |
| 14:02.2 | En mil setecientos ochenta estalló una gran rebelión. |  |  |
| 14:04.4 |  | **amb3_d** — (beat propio) |  |
| 14:04.4 |  |  | ambiente higgsfield/02-cielo-altura-aves (0.533) |
| 14:04.9 |  | **amb0_h** — (beat propio) |  |
| 14:04.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 14:05.8 | La encabezó José Gabriel Condorcanqui, un cacique del Cuzco que tomó el nombre de Túpac Amaru Segundo. |  |  |
| 14:12.0 | Había intentado por la vía legal remediar los abusos contra los indios, y había fracasado. |  |  |
| 14:17.4 | Pedía abolir el corregidor, el reparto, el tributo y la mita. |  |  |
| 14:22.0 | Para Quiroz, era otro reformador contra la corrupción de los funcionarios, en la tradición de Guamán Poma. |  |  |
| 14:25.6 |  | **amb1_d** — (beat propio) |  |
| 14:25.6 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.188) |
| 14:26.1 |  | **amb3_h** — (beat propio) |  |
| 14:26.1 |  |  | se va el ambiente higgsfield/02-cielo-altura-aves |
| 14:31.2 | Fue apresado y ejecutado. |  |  |
| 14:33.5 | La ejecución fue en mayo de mil setecientos ochenta y uno, en la plaza del Cuzco. |  |  |
| 14:39.9 | En mil setecientos ochenta y cuatro, la Corona abolió dos de las cosas que él pedía: los corregidores y el reparto. |  |  |
| 14:42.4 |  | **amb4_d** — (beat propio) |  |
| 14:42.4 |  |  | ambiente higgsfield/01-viento-puna (0.825) |
| 14:42.9 |  | **amb1_h** — (beat propio) |  |
| 14:42.9 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 14:47.0 | Y creó las intendencias: en cada provincia, un intendente manejaba las rentas sin pasar por el virrey. |  |  |
| 14:53.4 | Al principio, la recaudación creció. |  |  |
| 14:56.4 | Pero, según Quiroz, los intendentes empezaron a asumir «la misma autoridad despótica que los corregidores», y la venta forzada a los indios siguió. |  |  |
| 15:06.2 | Los reformadores tampoco duraron: Areche se fue impopular, y unos años después llamaron a Madrid a su sucesor. |  |  |
| 15:06.2 |  | **amb2_d** — (beat propio) |  |
| 15:06.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 15:06.7 |  | **amb4_h** — (beat propio) |  |
| 15:06.7 |  |  | se va el ambiente higgsfield/01-viento-puna |

## s08 · residencias que no castigaban — `Riel` · 15:19.2–17:28.2 (129.1 s)

- **Cambio:** de «había juicios» a «los juicios no castigaban: el virrey que acusó a Ulloa queda sin pena registrada, los castigos caen abajo y la mina que Ulloa entregó se viene abajo»
- **Intención:** la escena del sello: casi todo en el tablero; la única salida es el derrumbe de 1786, sin personas
- **Intensidad:** 4 · **Música:** bajo (rebelión) → presente (cierre, respiro del gato) → bajo → presente en la cita (bordón)
- **Semáforo para enseñar:** 🟡 voz seguida 34 s
- **Métricas:** voz el 66 % del tiempo · tramo más largo sin pausa de párrafo: 33.6 s · 262 palabras · 162 por minuto · 17 frases de 15.4 palabras en promedio (la más larga: 25) · 5 pausa(s) de párrafo (≥ 1 s) · 5 cambios de imagen
- **Nombres y cifras que se dicen (3):** Quiroz · Túpac Amaru · A

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 15:19.2 |  | **amb0_d** — (beat propio) |  |
| 15:19.2 |  |  | música s08-m3a.mp3 (nivel 1, mezcla en la pista) |
| 15:19.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 15:19.5 | Pero a los que abusaban casi nunca los castigaron. |  |  |
| 15:22.7 | Quiroz llama a los juicios de residencia mecanismos «de prominente ineficacia». |  |  |
| 15:27.4 | Escribe que «la mayoría de las veces, los residenciados eran absueltos o reprendidos levemente». |  |  |
| 15:34.2 | Algunos virreyes perdieron el cargo, pero el libro no registra que alguno recibiera en su residencia una pena por corrupción. |  |  |
| 15:41.1 | Según Quiroz, Amat, el que acusó a Ulloa, se vio envuelto en múltiples corruptelas. |  |  |
| 15:46.1 | Los cargos contra él iban del fraude de alto vuelo a la apropiación de joyas y propiedades. |  |  |
| 15:52.9 | Antes de irse, a Amat también le exigieron fiadores, por cien mil pesos, para responder a los juicios. |  |  |
| 15:58.8 | Nobles y mercaderes de Lima lo demandaron por más de setecientos cincuenta mil. |  |  |
| 16:03.1 | El juicio de residencia de Amat es uno de los más largos que se guardan en los archivos, y el libro no dice cómo terminó. |  |  |
| 16:30.3 | Quiroz advierte que el historiador no es un juez: que no haya sentencias no quiere decir que no haya habido corrupción. |  |  |
| 16:37.4 | Los castigos claros que cuenta el libro cayeron sobre funcionarios medianos, o sobre los que denunciaban. |  |  |
| 16:42.8 | En Huancavelica, por ejemplo, un intendente metió presos a tres empleados y les confiscó sus bienes. |  |  |
| 16:51.2 | En mil setecientos ochenta y seis, una parte de la mina de Huancavelica se vino abajo. |  |  |
| 16:51.4 |  | _ficha:_ 1786 · SE DERRUMBA UNA PARTE DE LA MINA · DE SANTA BÁRBARA, EN HUANCAVELICA |  |
| 16:53.1 |  | **amb2_d** — (beat propio) |  |
| 16:53.1 |  |  | ambiente higgsfield/06-interior-mina (0.994) |
| 16:54.6 |  | **amb0_h** — (beat propio) |  |
| 16:54.6 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 16:57.4 | Un viejo minero declaró después que, desde que Ulloa la entregó, todos aseguraban que se iba a caer. |  |  |
| 16:58.2 |  | **amb1_d** — (beat propio) |  |
| 16:58.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 16:59.7 |  | **amb2_h** — (beat propio) |  |
| 16:59.7 |  |  | se va el ambiente higgsfield/06-interior-mina |
| 17:04.6 | Entonces, ¿hasta dónde había llegado? |  |  |
| 17:07.3 | Ulloa perdió, Túpac Amaru fue ejecutado y los reformadores fueron relevados. |  |  |
| 17:12.3 |  | _ficha:_ ALFONSO W. QUIROZ · HISTORIADOR · HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013) |  |
| 17:12.5 | Alfonso Quiroz lo dice así: «A pesar de serios intentos por efectuar reformas, la corrupción profundamente arraigada venció». |  |  |
| 17:18.0 |  |  | música s08-m3b.mp3 (nivel 1, mezcla en la pista) |

## s09 · la cuenta de la colonia — `Riel` · 17:28.2–19:17.8 (109.6 s)

- **Cambio:** de «se robaba» a «lo desviado era casi seis de cada diez pesos del gasto y cuatro de cada cien de la economía: los mismos dos millones, dos varas de medir; en los años de Ulloa, más de la mitad del gasto»
- **Intención:** una sola pila que no cambia de tamaño, puesta al lado de dos cosas de tamaño muy distinto: la cámara se abre cuando cambia la vara de medir
- **Intensidad:** 3 · **Música:** bajo → presente
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 16.9 s · 267 palabras · 157 por minuto · 17 frases de 15.7 palabras en promedio (la más larga: 25) · 8 pausa(s) de párrafo (≥ 1 s) · 1 cambios de imagen
- **Nombres y cifras que se dicen (9):** Quiroz · PBI · Ulloa · tres y seis · diez · dos millones · diez mil · dos y cinco · cien

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 17:28.2 |  | **amb0_d** — (beat propio) |  |
| 17:28.2 |  |  | música s09-m3.mp3 (nivel 1, mezcla en la pista) |
| 17:28.2 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 17:28.5 | Por eso Quiroz no buscó condenas: sacó la cuenta. |  |  |
| 17:32.7 | Primero suma lo desviado: el premio del virrey, lo que sacaban los cargos, las deudas sin cobrar y los impuestos perdidos por el contrabando. |  |  |
| 17:41.4 | Y advierte que su cálculo es provisional y conservador: calculado por lo bajo. |  |  |
| 17:47.3 | Tomemos una sola década: la de mil setecientos cincuenta, cuando Ulloa llegó a Huancavelica. |  |  |
| 17:53.1 | En esa década, lo desviado sumó, en promedio, unos dos millones de pesos al año. |  |  |
| 17:58.5 | Por cuenta nuestra, eso alcanzaba para el sueldo de un año de diez mil trabajadores libres de la mina. |  |  |
| 18:05.4 | ¿Eso es mucho o poco? |  |  |
| 18:07.3 | Depende de contra qué se mida, y Quiroz lo mide contra dos cosas. |  |  |
| 18:12.0 | La primera es el gasto: todo lo que gastaba en un año el gobierno del virreinato. |  |  |
| 18:16.8 | Eran unos tres millones y medio de pesos al año. |  |  |
| 18:19.8 | Es decir: por cada diez pesos que gastaba el gobierno, lo desviado equivalía a casi seis, aparte de esos diez. |  |  |
| 18:28.6 | La segunda es mucho más grande: el PBI, todo lo que producía el virreinato en un año. |  |  |
| 18:34.6 | Quiroz lo estima a partir de la plata que salía de las minas: unos cuarenta y ocho millones de pesos. |  |  |
| 18:40.4 | Contra esa medida, los mismos dos millones equivalían a cuatro de cada cien pesos. |  |  |
| 18:47.0 | No son dos resultados que se contradicen: son los mismos dos millones, medidos contra dos cosas de tamaño muy distinto. |  |  |
| 18:58.0 | Las otras décadas del episodio se calculan igual, con las mismas dos medidas. |  |  |
| 19:03.2 | Entonces, según la cuenta de Quiroz, mientras Ulloa denunciaba el abuso, lo desviado en todo el virreinato equivalía a más de la mitad del gasto. |  |  |

## s10 · lo que hereda la república — `Riel` · 19:17.8–21:33.1 (135.3 s)

- **Cambio:** de «se acaba la colonia» a «el sistema pasa a la república, y la plata sigue saliendo»
- **Intensidad:** 1 · **Música:** presente → bajo → mascotas protagonista (breve) → tema protagonista hasta el final
- **Semáforo para enseñar:** 🟡 voz seguida 37 s · frase de 41 palabras
- **Métricas:** voz el 78 % del tiempo · tramo más largo sin pausa de párrafo: 36.7 s · 295 palabras · 150 por minuto · 16 frases de 18.4 palabras en promedio (la más larga: 41) · 7 pausa(s) de párrafo (≥ 1 s) · 8 cambios de imagen
- **Nombres y cifras que se dicen (8):** Pezuela · Quiroz · La Serna · Perú · Ulloa y Juan · Londres · Saqueo · mil

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 19:17.8 |  | **amb0_d** — (beat propio) |  |
| 19:17.8 |  |  | música s10-m3a.mp3 (nivel 1, mezcla en la pista) |
| 19:17.8 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 19:18.1 | Pero cuando la colonia se acabó, su manera de gobernar siguió en pie. |  |  |
| 19:22.5 | En mil ochocientos veintiuno, el virrey Pezuela fue depuesto, según Quiroz, «por sus claras falencias, defectos militares y venalidad». |  |  |
| 19:31.5 | De esa venalidad hay un caso en una carta enviada de Lima en mil ochocientos dieciocho: a cambio de trescientos mil pesos de unos comerciantes, Pezuela permitió cargar azúcar y tabaco, libres de impuestos, en los barcos de una expedición militar. |  |  |
| 19:46.5 | De los virreyes que Quiroz compara, los que más ganancias privadas amasaron con el cargo fueron tres: Castelldosrius, Amat y Pezuela. |  |  |
| 19:55.9 | A Pezuela lo depuso el general La Serna, y para Quiroz quizás fue el primer golpe militar moderno del Perú. |  |  |
| 20:03.1 | La colonia dejó también deudas: los gastos militares vaciaban el tesoro del virreinato, y la élite de Lima prefería prestarle dinero antes que pagar impuestos directos. |  |  |
| 20:13.4 | En mil setecientos setenta y siete se establecieron préstamos con interés: Quiroz lo llama un embrionario sistema de crédito público. |  |  |
| 20:21.5 | La república se quedó con el sistema y con la deuda. |  |  |
| 20:24.7 | Y sus caudillos, según Quiroz, «heredaron la influencia de los oficiales militares del tardío sistema colonial». |  |  |
| 20:32.6 | El informe secreto de Ulloa y Juan se publicó recién en mil ochocientos veintiséis, en Londres. |  |  |
| 20:34.5 |  | **amb2_d** — (beat propio) |  |
| 20:34.5 |  |  | ambiente higgsfield/12-imprenta-londres-b (1) |
| 20:35.0 |  | **amb0_h** — (beat propio) |  |
| 20:35.0 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 20:41.1 | Un comerciante inglés lo editó para advertir sobre las malas condiciones políticas y de inversión que heredaban las nuevas repúblicas. |  |  |
| 20:48.4 | Para ese año, el Perú ya se había prestado dinero en Londres, dos veces, en nombre de su independencia. |  |  |
| 20:48.4 |  | **amb1_d** — (beat propio) |  |
| 20:48.4 |  |  | ambiente higgsfield/13-tono-sala-mesa (0.187) |
| 20:48.9 |  | **amb2_h** — (beat propio) |  |
| 20:48.9 |  |  | se va el ambiente higgsfield/12-imprenta-londres-b |
| 20:56.0 | Entonces, la colonia se fue, pero dejó sus militares, sus préstamos y sus redes de favores. |  |  |
| 21:01.3 |  |  | música s10-m3b.mp3 (nivel 1, mezcla en la pista) |
| 21:05.0 | Y la plata piña siguió saliendo a escondidas, ahora muchas veces en barcos de guerra británicos. |  |  |
| 21:05.2 |  | **amb3_d** — (beat propio) |  |
| 21:05.2 |  |  | ambiente higgsfield/05-playa-noche (1) |
| 21:06.7 |  | **amb1_h** — (beat propio) |  |
| 21:06.7 |  |  | se va el ambiente higgsfield/13-tono-sala-mesa |
| 21:15.4 | Falta saber quién pagó la guerra de la independencia, y a dónde fue a parar la plata. |  |  |
| 21:16.0 |  | **amb3_h** — (beat propio) |  |
| 21:16.0 |  |  | se va el ambiente higgsfield/05-playa-noche |
| 21:21.3 | Próximo episodio: Saqueo patriota. |  |  |

