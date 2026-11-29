# Escaleta — 001-el-hombre · Prólogo · Alfonso W. Quiroz

Generada con `npm run escaleta` a partir de `escenas.json`, los tiempos de la voz (`narracion_tiempos.json` o, si no hay, los de la provisional) y el guion. No se edita a mano: se vuelve a generar cada vez que cambia algo.

Columnas: **t** = minuto del video · **Voz** = cada frase cuando empieza · **Imagen** = cada beat (lo que cambia en pantalla) · **Sonido** = música, ambientes y silencios. Las palabras de la voz están escritas como las lee el TTS (números en letras, nombres extranjeros como suenan).

## Resumen por escena

| Escena | Componente | Empieza | Dura | Voz | Voz seguida máx. | Palabras/min | Palabras por frase | Frase más larga | Pausas de párrafo | Nombres y cifras | Cambios de imagen | Semáforo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| s00 | Gancho | 0:00.0 | 27 s | 77 % | 8 s | 172 | 14.4 | 25 | 3 | 8 (19.1/min) | 10 (23.9/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (19.1 datos/min) |
| s01 | PruebasDeImprenta | 0:26.6 | 38 s | 60 % | 10 s | 126 | 8.7 | 17 | 5 | 2 (3.2/min) | 13 (21.0/min) | 🟢 |
| s02 | Presentacion | 1:04.9 | 28 s | 80 % | 13 s | 150 | 9.3 | 17 | 1 | 8 (18.4/min) | 7 (16.1/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (18.4 datos/min) |
| s03 | TiempoLargo | 1:32.8 | 37 s | 79 % | 12 s | 156 | 11.1 | 20 | 2 | 4 (7.0/min) | 11 (19.3/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (7.0 datos/min) |
| s04 | TiempoLargo | 2:09.4 | 55 s | 76 % | 19 s | 148 | 11.9 | 21 | 6 | 2 (2.3/min) | 11 (12.5/min) | 🟢 |
| s05 | MecanismoDeuda | 3:04.8 | 47 s | 77 % | 14 s | 159 | 14.0 | 20 | 3 | 7 (9.9/min) | 12 (17.0/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (9.9 datos/min) |
| s06 | AprenderAMedir | 3:51.9 | 61 s | 80 % | 15 s | 149 | 11.3 | 18 | 5 | 8 (8.1/min) | 20 (20.3/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (8.1 datos/min) |
| s07 | PruebasDeImprenta | 4:52.8 | 102 s | 79 % | 10 s | 153 | 14.2 | 22 | 13 | 10 (6.0/min) | 8 (4.8/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (6.0 datos/min) |
| s08 | SerieCapitulos | 6:35.0 | 57 s | 80 % | 16 s | 149 | 11.4 | 23 | 5 | 8 (8.7/min) | 20 (21.7/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (8.7 datos/min · voz 80 %) |
| s09 | Denunciantes | 7:32.2 | 20 s | 77 % | 10 s | 137 | 9.0 | 17 | 2 | 5 (15.2/min) | 9 (27.4/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (15.2 datos/min) |
| s10 | Cierre | 7:52.5 | 13 s | 25 % | 3 s | 111 | 7.0 | 7 | 0 | 1 (15.9/min) | 3 (47.7/min) | ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (15.9 datos/min) |

Total: 8:05.1. Semáforo (src/direction/ritmo.ts → ENSENAR): voz seguida ≤ 25 s, frases ≤ 25 palabras, ≤ 6 nombres y cifras por minuto, voz ≤ 80 % de la escena. 🟢 cumple · 🟡 una o dos alertas · 🔴 tres o más · ⚪ fuera del semáforo a propósito (excepción declarada).


## s00 · gancho — `Gancho` · 0:00.0–0:26.6 (26.6 s)

- **Cambio:** de «la corrupción son casos sueltos» a «es un sistema con una cifra, y alguien la calculó»
- **Intención:** primero el golpe, después el hombre (DIRECCION_DE_VIDEO §2.5): cinco cuadros, uno por frase, que acumulan; termina en el libro que no llegó a ver en español, y la escena siguiente abre con sus pruebas de imprenta. Yuxtaposición: la cifra fría contra el libro solo en la penumbra
- **Intensidad:** 4 · **Música:** presente (pulso) → se apaga sobre el libro
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (19.1 datos/min)
- **Métricas:** voz el 77 % del tiempo · tramo más largo sin pausa de párrafo: 7.8 s · 72 palabras · 172 por minuto · 5 frases de 14.4 palabras en promedio (la más larga: 25) · 3 pausa(s) de párrafo (≥ 1 s) · 10 cambios de imagen
- **Nombres y cifras que se dicen (8):** Perú · Estado · mil · veinte · tres · cuatro por ciento · cuatro · diez

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 0:00.0 |  |  | música s00-tajadas.mp3 (nivel 0.39) |
| 0:00.3 | Desde mil ochocientos veinte, la corrupción le costó al Perú, en promedio, entre el tres y el cuatro por ciento de todo lo que producía. |  |  |
| 0:00.3 |  | **anio** — aparece la barra de la producción y empieza a correr el año |  |
| 0:05.1 |  | **rojo** — se tiñe la tajada (min seguro, hasta max rayado); desde aquí cae una tajada por año y se apila |  |
| 0:09.1 | Medida contra el presupuesto, equivale a tres o cuatro de cada diez soles que gastaba el Estado. |  |  |
| 0:09.5 |  | **soles** — aparecen las monedas, una tras otra |  |
| 0:12.6 |  | **caen** — caen las monedas seguras |  |
| 0:13.5 |  | **cuatro** — la moneda de la duda se inclina y queda a medias, punteada |  |
| 0:15.6 | No hablamos de casos aislados, sino de un sistema que viene desde la colonia. |  |  |
| 0:16.2 |  | **sueltos** — la regla de siglos; puntos rojos sueltos que parpadean |  |
| 0:17.7 |  | **sistema** — los puntos se unen en una franja continua (de lo medido); entra la cita |  |
| 0:19.0 |  | **colonia** — la franja se alarga hacia atrás, hasta el comienzo de la regla |  |
| 0:20.7 | Esa cuenta la hizo un historiador limeño. |  |  |
| 0:20.8 |  | **calculo** — la ficha con las cifras se escribe a máquina |  |
| 0:23.1 | Y no llegó a ver su libro en español. |  |  |
| 0:23.2 |  | **libro** — la ficha se va y queda el libro; la luz baja |  |

## s01 · los días extra — `PruebasDeImprenta` · 0:26.6–1:04.9 (38.4 s)

- **Cambio:** de una cifra sin dueño a un hombre que corrige su libro contra el tiempo
- **Intención:** abrir con la muerte y el libro sin decir quién es: los meses entre una y otro se recorren con la cámara, del punto oscuro a la luz; la muerte no es un dato más: cruz sobre negro, la frase entera, la fecha, y recién después el punto rojo
- **Intensidad:** 2 · **Música:** ausente → entra con «Estos videos…» y sigue sin corte en s02 (pista B de Suno)
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 60 % del tiempo · tramo más largo sin pausa de párrafo: 10.4 s · 78 palabras · 126 por minuto · 9 frases de 8.7 palabras en promedio (la más larga: 17) · 5 pausa(s) de párrafo (≥ 1 s) · 13 cambios de imagen
- **Nombres y cifras que se dicen (2):** Nueva York · dos mil

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 0:26.6 |  |  | ambiente cuarto (0.6) |
| 0:26.9 | Nueva York. |  |  |
| 0:26.9 |  | **ficha** — empieza a escribirse la ficha |  |
| 0:28.1 | Ese historiador revisa con minuciosidad las pruebas de imprenta. |  |  |
| 0:28.2 |  | **correcciones** — el corrector empieza a marcar las pruebas (9 s) |  |
| 0:30.6 |  | _tira:_ PRUEBAS DE IMPRENTA · VERSIÓN EN ESPAÑOL |  |
| 0:31.8 | Es la traducción al español de su último libro. |  |  |
| 0:35.1 | No le queda mucho tiempo, y lo sabe. |  |  |
| 0:38.8 | En los agradecimientos menciona a sus médicos, que alargaron esos días para que pudiera terminar el trabajo. |  |  |
| 0:38.9 |  | **cita** — se entra a la página: aparece la frase compuesta |  |
| 0:38.9 |  | _cámara: entra a la hoja y se acerca despacio a la frase (1 → 1,08)_ (la voz dice «agradecimientos»: vamos a leer lo que él escribió) |  |
| 0:41.5 |  | **subrayado** — se subraya en rojo la parte elegida |  |
| 0:45.3 | Unas líneas más abajo celebra el nacimiento de su hijo. |  |  |
| 0:45.3 |  | **abajo** — la cámara baja unas líneas por la página (con `segunda`, el foco pasa a esa frase) |  |
| 0:45.3 |  | _cámara: baja unas líneas por la página_ («unas líneas más abajo» celebra el nacimiento de su hijo) |  |
| 0:49.7 | Murió en enero de dos mil trece. |  |  |
| 0:49.7 |  | **muerte** — corte seco a la línea de tiempo: aparece el primer evento (con `cruz`: la cruz sobre negro) |  |
| 0:51.5 |  | **fecha** — (con cruz) aparece la fecha, cuando la voz ya terminó la frase |  |
| 0:51.5 |  |  | **silencio deliberado** |
| 0:54.1 |  | **linea** — (con cruz) aparece la línea con su punto rojo (2–3 s después de la fecha) |  |
| 0:54.1 |  |  | vuelve el sonido |
| 0:54.7 |  | **recorre** — la cámara empieza a recorrer la línea (arranca y frena despacio) |  |
| 0:54.7 |  | _cámara: recorre la línea de tiempo hacia la derecha, de enero a mayo (arranca y frena despacio)_ (entre la muerte y el libro hay meses: el espectador los atraviesa; antes, la cruz y la fecha con su tiempo (DIRECCION_DE_VIDEO §2.8)) |  |
| 0:57.7 | El libro salió en mayo. |  |  |
| 0:58.5 |  | **mayo** — llega al último evento: se enciende |  |
| 1:00.0 | Estos videos son sobre ese hombre, y sobre lo que encontró. |  |  |
| 1:00.0 |  | **final** — la cámara se abre y se ve el camino entero (aquí entra la música) |  |
| 1:00.0 |  |  | música s01-el-hombre.mp3 (nivel 0.39) |
| 1:00.0 |  | _cámara: se abre hasta ver el camino entero_ («ese hombre» y «lo que encontró» son las dos puntas de la línea) |  |
| 1:01.6 |  | **hombre** — pulso en el primer evento |  |
| 1:02.9 |  | **encontro** — el último evento brilla más |  |

## s02 · inagotable — `Presentacion` · 1:04.9–1:32.8 (27.9 s)

- **Cambio:** de un desconocido a alguien con una disciplina que va a llevar a los archivos
- **Intención:** página → piscina → página: el agua llega con «nadador» y se vuelve a secar en renglones con «archivos»; Cueto, que va a cerrar el arco, se presenta con su ficha
- **Intensidad:** 2 · **Música:** presente
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (18.4 datos/min)
- **Métricas:** voz el 80 % del tiempo · tramo más largo sin pausa de párrafo: 13.2 s · 65 palabras · 150 por minuto · 7 frases de 9.3 palabras en promedio (la más larga: 17) · 1 pausa(s) de párrafo (≥ 1 s) · 7 cambios de imagen
- **Nombres y cifras que se dicen (8):** Alfonso Quiroz Norris · Lima · Perú · Marcos Cueto · Según Cueto · Quiroz · mil · cincuenta y seis

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 1:04.9 |  |  | música s02-el-hombre.mp3 (nivel 0.39) |
| 1:04.9 |  |  | ambiente cuarto (0.5) |
| 1:05.2 | Se llamaba Alfonso Quiroz Norris. |  |  |
| 1:05.3 |  | **nombre** — entra el nombre, letra por letra |  |
| 1:08.1 | Nació en Lima, en mil novecientos cincuenta y seis. |  |  |
| 1:08.4 |  | **lugar** — (con lugar) aparece el país y la cámara se acerca a la ciudad (2,5 s); su ficha |  |
| 1:11.3 | De chico fue nadador de competencia: representó al Perú en las categorías infantil y juvenil. |  |  |
| 1:11.8 |  | **piscina** — (piscina) el agua cubre la página: aparece la piscina (sin este beat, la piscina está desde el comienzo) |  |
| 1:11.8 |  |  | se va el ambiente cuarto |
| 1:11.8 |  |  | ambiente agua (0.8) |
| 1:12.5 |  | _tira:_ NATACIÓN · PERÚ · INFANTIL Y JUVENIL |  |
| 1:17.5 | El prólogo de ese libro lo escribió Marcos Cueto, historiador y amigo suyo desde los quince años. |  |  |
| 1:19.1 |  | **ficha** — (con ficha) se escribe la ficha |  |
| 1:20.2 |  | _ficha:_ HISTORIADOR · AMIGO DESDE LOS 15 AÑOS |  |
| 1:23.0 | Según Cueto, Quiroz llevó la disciplina de la piscina a los archivos. |  |  |
| 1:24.2 |  | **frenar** — (piscina) el carril empieza a frenar |  |
| 1:26.0 |  | **renglon** — (piscina) el agua se vuelve papel |  |
| 1:26.0 |  |  | se va el ambiente agua |
| 1:26.0 |  |  | ambiente cuarto (0.5) |
| 1:27.1 | Para describirlo le basta una palabra: |  |  |
| 1:29.7 |  | **palabra** — (con palabra) todo se retira y queda la palabra sola |  |
| 1:29.8 | inagotable. |  |  |
| 1:30.4 |  | _pie:_ M. CUETO, PRÓLOGO, P. 15 |  |

## s03 · y en contra de él — `TiempoLargo` · 1:32.8–2:09.4 (36.6 s)

- **Cambio:** de «un estudiante brillante» a «un estudiante contra el régimen, con una pregunta que no sabe contestar»
- **Intención:** los afiches gritan cambio; con «¿o repetía lo de siempre?», el afiche nuevo se despega y debajo asoma uno viejo, igual de prometedor; la pregunta queda en el aire
- **Intensidad:** 3 · **Música:** presente → en suspenso con el despegue
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (7.0 datos/min)
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 12.3 s · 89 palabras · 156 por minuto · 8 frases de 11.1 palabras en promedio (la más larga: 20) · 2 pausa(s) de párrafo (≥ 1 s) · 11 cambios de imagen
- **Nombres y cifras que se dicen (4):** Universidad Católica · Velasco · mil · setenta y cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 1:32.8 |  |  | música s03-pais-nuevo.mp3 (nivel 0.42) |
| 1:32.8 |  |  | ambiente ciudad (0.6) |
| 1:33.1 | En mil novecientos setenta y cuatro ingresa a la Universidad Católica, entre los primeros puestos. |  |  |
| 1:33.3 |  | **sello** — cae el sello sobre la lista |  |
| 1:37.5 |  | **primeros** — se marcan los primeros puestos |  |
| 1:38.9 | Lo hace en pleno gobierno militar. |  |  |
| 1:41.4 | Y en contra de él. |  |  |
| 1:43.2 |  | **afiches** — aparece el muro |  |
| 1:43.6 | El régimen de Velasco prometía un país nuevo: reforma agraria, empresas extranjeras nacionalizadas, el fin del pasado oligárquico. |  |  |
| 1:45.2 |  | **afiche3** — (con 3 titulares) se pega el tercero |  |
| 1:46.3 |  | **afiche1** — se pega el primer afiche |  |
| 1:48.3 |  | **afiche2** — se pega el segundo |  |
| 1:50.5 |  | **afiche4** — (con 4 titulares) se pega el cuarto |  |
| 1:51.5 |  | **volante** — entra el volante |  |
| 1:51.8 | Quiroz militó un tiempo en un pequeño partido trotskista que lo criticaba con dureza. |  |  |
| 1:53.3 |  | **leer** — (opcional) la cámara se acerca al volante para leerlo |  |
| 1:53.3 |  | _cámara: se acerca al volante hasta poder leerlo_ («Militó un tiempo en un pequeño partido trotskista que lo criticaba con dureza»: el volante dice eso, con la cita de Cueto; se lee) |  |
| 1:54.2 |  | _tira:_ MILITANTE · PARTIDO TROTSKISTA |  |
| 1:57.1 | Para un estudiante de esa época, la historia no era un curso más: era la manera de responder una pregunta. |  |  |
| 1:57.1 |  | **vuelve** — (con leer) la cámara vuelve a ver el muro entero |  |
| 1:57.1 |  | _cámara: vuelve a ver el muro entero_ («Para un estudiante de esa época…»: de él a su generación) |  |
| 2:03.3 | ¿El país estaba cambiando de verdad? |  |  |
| 2:05.5 | ¿O repetía lo de siempre? |  |  |
| 2:05.5 |  | **despegue** — una esquina se despega: debajo hay afiches viejos |  |

## s04 · larga duración — `TiempoLargo` · 2:09.4–3:04.8 (55.4 s)

- **Cambio:** de «la historia es lo que pasa» a «la historia corre a tres velocidades, y lo lento es lo que persiste»
- **Intención:** la clase: Braudel en la pizarra; las capas se dibujan con tiza y brilla solo la que se nombra; la palabra del episodio; la nota y el remate escritos con peso
- **Intensidad:** 3 · **Música:** ausente → las capas entran con su frase (arriba, debajo, al fondo) → solo el fondo en la palabra → vuelven todas
- **Semáforo para enseñar:** 🟢
- **Métricas:** voz el 76 % del tiempo · tramo más largo sin pausa de párrafo: 19.1 s · 131 palabras · 148 por minuto · 11 frases de 11.9 palabras en promedio (la más larga: 21) · 6 pausa(s) de párrafo (≥ 1 s) · 11 cambios de imagen
- **Nombres y cifras que se dicen (2):** Franklin Pease · Fernand Braudel

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 2:09.4 |  |  | música s04-tres-velocidades.mp3 (nivel 0.31) |
| 2:09.4 |  |  | ambiente cuarto (0.5) |
| 2:09.7 | Casi con seguridad fue en un curso de Franklin Pease donde leyó por primera vez a Fernand Braudel, un historiador francés. |  |  |
| 2:11.6 |  | **clase** — (pizarra, con encabezado) se escribe el encabezado de la clase |  |
| 2:11.9 |  | _ficha:_ FRANKLIN PEASE · PROFESOR DE LA PUCP |  |
| 2:14.3 |  | **braudel** — (con ficha) aparece la ficha |  |
| 2:15.6 |  | _ficha:_ HISTORIADOR FRANCÉS · 1902–1985 |  |
| 2:17.6 | Ese autor sostenía que la historia no corre a una sola velocidad. |  |  |
| 2:17.6 |  | **capas** — el muro se apaga y se dibujan las capas (con capa1–3: solo el marco, vacío) |  |
| 2:21.6 | Arriba van los acontecimientos: los gobiernos, las guerras, las noticias. |  |  |
| 2:21.6 |  | **capa1** — (capas de a una) se llena la capa de arriba |  |
| 2:26.8 | Se mueven rápido, como las olas. |  |  |
| 2:29.8 | Debajo avanzan la economía y la sociedad, a un paso más lento. |  |  |
| 2:29.8 |  | **capa2** — (capas de a una) se llena la del medio |  |
| 2:34.9 | Y en el fondo está la relación del hombre con su medio: la tierra, el clima. |  |  |
| 2:34.9 |  | **capa3** — (capas de a una) se llena la de abajo |  |
| 2:39.9 |  | **bajar** — la cámara baja hasta la capa que casi no se mueve (2.4 s) |  |
| 2:40.1 | Eso casi no se mueve. |  |  |
| 2:43.0 | Braudel le dio un nombre a ese tiempo lento: la larga duración. |  |  |
| 2:45.7 |  | **palabra** — (con palabra) la palabra del episodio, a pantalla completa |  |
| 2:48.4 |  | **subir** — (opcional) la cámara vuelve a ver las tres capas; se va la palabra |  |
| 2:48.7 | Quiroz se quedó con esa idea: aprendió a mirar lo que persiste, como las estructuras de la economía. |  |  |
| 2:52.5 |  | **realce** — (con realce) se enciende una capa (en la pizarra, se escribe la nota) |  |
| 2:54.9 | Hay cosas que siguen igual aunque cambien los gobiernos. |  |  |
| 2:54.9 |  | **remate** — (con remate) se escribe la frase que cierra el bloque |  |
| 2:59.2 | La larga duración es también la mirada de esta serie. |  |  |

## s05 · el primer caso — `MecanismoDeuda` · 3:04.8–3:51.9 (47.2 s)

- **Cambio:** de «la élite derrochó la riqueza del guano» a «la deuda se infló a propósito, con funcionarios cómplices adentro del Estado»
- **Intención:** el primer caso, en su año: del libro que se hojea al grabado, de la plata al Estado y a los vales; la versión de entonces, clavada en una tira de cartón, la tacha el corrector con «algo peor»; la pregunta queda escrita sin voz
- **Intensidad:** 4 · **Música:** presente (tensión, pista G) → el acorde sin resolver queda solo después de la pregunta
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (9.9 datos/min)
- **Métricas:** voz el 77 % del tiempo · tramo más largo sin pausa de párrafo: 13.6 s · 112 palabras · 159 por minuto · 8 frases de 14.0 palabras en promedio (la más larga: 20) · 3 pausa(s) de párrafo (≥ 1 s) · 12 cambios de imagen
- **Nombres y cifras que se dicen (7):** Félix Denegri Luna · Lima · Europa · Estado · mil · cincuenta · ochenta

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 3:04.8 |  |  | música s06-la-deuda.mp3 (nivel 0.4) |
| 3:04.8 |  |  | ambiente mar (0.7) |
| 3:05.0 |  | **islas** — el grabado de las islas |  |
| 3:05.1 | Fuera de la universidad, un estudioso le abrió otro camino: Félix Denegri Luna, dueño de una gran biblioteca en Lima. |  |  |
| 3:05.1 |  | **hoja_entra** — (con hojear) entra el libro, cerrado |  |
| 3:09.2 |  | _ficha:_ FÉLIX DENEGRI LUNA · SU BIBLIOTECA, LIMA |  |
| 3:10.7 |  | **hojea** — (con hojear) se abre y se hojea |  |
| 3:13.1 | Fue él quien le sugirió mirar con más cuidado el siglo diecinueve. |  |  |
| 3:15.5 |  | **hoja_pagina** — (con hojear) cae la última hoja: la página con el grabado |  |
| 3:16.1 |  | **hoja_zoom** — (con hojear) la cámara entra al grabado hasta llenar la pantalla |  |
| 3:16.1 |  | _cámara: entra a la ilustración de la página hasta llenar la pantalla_ («el siglo diecinueve»: del libro al grabado de las islas, sin bucle (DIRECCION_DE_VIDEO §2.12)) |  |
| 3:17.4 | Ahí estaba el guano: el excremento de aves marinas que Europa compraba como abono. |  |  |
| 3:18.1 |  | **sacos** — empiezan a subir sacos al barco |  |
| 3:19.1 |  | _tira:_ GUANO = EXCREMENTO DE AVES MARINAS · ABONO PARA EUROPA |  |
| 3:22.5 | En esos años, los historiadores decían que esa riqueza se había derrochado en lujos. |  |  |
| 3:23.6 |  | _tira:_ LA ÉLITE LO DERROCHÓ EN LUJOS |  |
| 3:28.4 | Quiroz siguió la deuda que el gobierno decidió pagar con el dinero del guano, en mil ochocientos cincuenta. |  |  |
| 3:29.8 |  | **flecha** — barco y Estado: sale la flecha de dinero |  |
| 3:29.8 |  |  | se va el ambiente mar |
| 3:29.8 |  |  | ambiente cuarto (0.5) |
| 3:29.8 |  | _cámara: sigue al barco: se acerca y lo lleva a la izquierda mientras aparece el Estado a la derecha_ («Y una deuda que el Estado decidió pagar con esa plata»: del guano al Estado sin corte (revisión del director: el salto era brusco)) |  |
| 3:31.1 |  | **vales** — se apilan los vales de la deuda |  |
| 3:31.1 |  | _cámara: paneo a la izquierda siguiendo la flecha de la plata, del Estado a los vales_ («una deuda que el Estado decidió pagar con esa plata»: la plata va a los vales; paneo antes que corte (§2.11)) |  |
| 3:32.7 |  | **consolidacion** — cae el sello sobre la pila |  |
| 3:34.1 | Y encontró algo peor. |  |  |
| 3:35.7 | Esa deuda se había inflado para que unos pocos se enriquecieran a costa del Estado, con funcionarios cómplices adentro. |  |  |
| 3:36.3 |  | **hallazgo** — (opcional) sobre la pila de vales, el monto del vale de arriba se infla (ejemplo ilustrativo) |  |
| 3:37.0 |  | _tira:_ DEUDA INFLADA · PRÓLOGO, P. 18 |  |
| 3:40.4 |  | **funcionarios** — se encienden las ventanas con funcionarios |  |
| 3:43.2 | Ese fue su primer caso: su tesis de mil novecientos ochenta. |  |  |
| 3:43.7 |  | _ficha:_ TESIS DE BACHILLER · 1980 · «LA CONSOLIDACIÓN DE LA DEUDA INTERNA PERUANA, 1850-1858» |  |
| 3:47.6 |  | **pregunta** — (con pregunta) la pregunta se escribe fuerte |  |

## s06 · aprender a medir — `AprenderAMedir` · 3:51.9–4:52.8 (60.8 s)

- **Cambio:** de «encontró un caso» a «aprendió a contar, y a contrastar cada cifra con los documentos»
- **Intención:** el viaje a Nueva York (París se apaga); la regresión explicada en tres tiempos (ruido, la recta que busca, cuánto pesa); la carrera se lee en el estante, no se narra; al final vuelven juntos el fichero y la nube: número y documento
- **Intensidad:** 2 · **Música:** presente (Suno F: piano; el clarinete entra con «mide su fuerza»)
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (8.1 datos/min)
- **Métricas:** voz el 80 % del tiempo · tramo más largo sin pausa de párrafo: 15.0 s · 147 palabras · 149 por minuto · 13 frases de 11.3 palabras en promedio (la más larga: 18) · 5 pausa(s) de párrafo (≥ 1 s) · 20 cambios de imagen
- **Nombres y cifras que se dicen (8):** París · Braudel · Nueva York · Universidad de Columbia · Herbert Klein · Cueto · ochenta · dos

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 3:51.9 |  |  | música s05-aprender-a-medir.mp3 (nivel 0.29) |
| 3:51.9 |  |  | ambiente ciudad (0.55) |
| 3:52.1 |  | **mapa** — aparece el mapa |  |
| 3:52.2 | A comienzos de los ochenta, buena parte de los historiadores peruanos miraba a París. |  |  |
| 3:52.3 |  | _ficha:_ COMIENZOS DE LOS AÑOS OCHENTA |  |
| 3:55.8 |  | **paris** — sale la ruta hacia la tentación |  |
| 3:57.4 | Era la ciudad de Braudel, y ahí se habían formado sus propios profesores. |  |  |
| 4:00.0 |  | **paris_notas** — (con tentacion_notas) se escriben los renglones junto a la tentación |  |
| 4:01.9 | Quiroz, en cambio, se fue a Nueva York, a la Universidad de Columbia. |  |  |
| 4:02.3 |  | **duda** — la ruta se detiene, duda y se borra |  |
| 4:04.2 |  | **sale** — la cámara retrocede apenas y se lanza: sigue la ruta hacia el destino (se encienden los paralelos al cruzarlos) |  |
| 4:04.2 |  | _cámara: La cámara sigue la ruta vectorial de Lima a Nueva York con un acercamiento del 30 %._ (El viaje ocurre con la narración; la ruta se dibuja hasta llegar.) |  |
| 4:07.1 |  | **llega** — la ruta llega: sello y campana |  |
| 4:07.2 |  | **ficha** — se escribe la ficha |  |
| 4:07.4 | Allí, el historiador Herbert Klein le ofreció una beca. |  |  |
| 4:07.7 |  | **abre** — la cámara se abre hasta ver la ruta entera, y se asienta |  |
| 4:07.7 |  | _cámara: Se abre hasta ver las dos rutas completas._ (Comparar el destino elegido con la alternativa de París.) |  |
| 4:08.6 |  | _ficha:_ HERBERT S. KLEIN · HISTORIADOR |  |
| 4:10.7 | Y aprendió historia cuantitativa: pensar el pasado con números, no solo con discursos. |  |  |
| 4:10.8 |  | **puntos** — papel milimetrado: caen los puntos (3 s) |  |
| 4:11.1 |  | _tira:_ HISTORIA CUANTITATIVA |  |
| 4:12.5 |  | **discursos** — los bloques de discurso se apagan |  |
| 4:17.2 | Una de sus herramientas se llama regresión. |  |  |
| 4:18.7 |  | **regresion** — (con rotulo_grafico) aparece el rótulo del gráfico |  |
| 4:19.7 | Imagina muchos puntos desordenados: cada uno, un dato. |  |  |
| 4:20.4 |  | **caen** — (con explicar_regresion) caen los puntos (el papel ya estaba) |  |
| 4:23.8 | A simple vista, solo ruido. |  |  |
| 4:25.8 | La regresión traza la línea que mejor pasa entre todos. |  |  |
| 4:26.5 |  | **recta** — se traza la recta de regresión |  |
| 4:29.2 | Si hay una tendencia, la deja ver y mide su fuerza. |  |  |
| 4:29.5 |  | **pendiente** — (con explicar_regresion) se marca la pendiente: cuánto pesa |  |
| 4:33.5 |  | **estante** — aparece la repisa |  |
| 4:33.5 |  | **balanza** — aparece la balanza |  |
| 4:33.7 | Con los años llegó a ser, en palabras de Cueto, la máxima autoridad en la historia financiera peruana. |  |  |
| 4:34.3 |  | **temas** — bajan los temas, uno cada 0.5 s |  |
| 4:35.0 |  | _cita:_ «la máxima autoridad en la historia financiera peruana» · M. CUETO, PRÓLOGO, P. 20 |  |
| 4:39.8 |  | **brujula** — aparece la brújula |  |
| 4:40.0 | Sus ideas también cambiaron: de aquel joven trotskista pasó a una postura liberal. |  |  |
| 4:42.0 |  | **izquierda** — (izquierda-derecha) la aguja va al primer tope; se escriben sus notas |  |
| 4:43.3 |  | **giro** — la aguja gira despacio de una época a la otra (izquierda-derecha: va al otro tope) |  |
| 4:45.5 |  | **tramo · `AprenderAMedir`** — 6.11: vuelven juntos el fichero y la nube: las fichas se levantan del fichero y los puntos caen al papel (número y documento) |  |
| 4:45.5 |  | **mapa** — aparece el mapa |  |
| 4:45.5 |  | **puntos** — papel milimetrado: caen los puntos (3 s) |  |
| 4:45.5 |  | **discursos** — los bloques de discurso se apagan |  |
| 4:45.7 | Así reunió las dos cosas: contar, y contrastar cada cifra con los documentos. |  |  |
| 4:47.4 |  | **caen** — (con explicar_regresion) caen los puntos (el papel ya estaba) |  |
| 4:48.5 |  | **recta** — se traza la recta de regresión |  |
| 4:50.0 |  | **pendiente** — (con explicar_regresion) se marca la pendiente: cuánto pesa |  |
| 4:52.7 |  | **balanza** — aparece la balanza |  |
| 4:52.7 |  | **estante** — aparece la repisa |  |
| 4:52.7 |  | **temas** — bajan los temas, uno cada 0.5 s |  |
| 4:52.7 |  | **brujula** — aparece la brújula |  |
| 4:52.7 |  | **giro** — la aguja gira despacio de una época a la otra (izquierda-derecha: va al otro tope) |  |

## s07 · ni una — `PruebasDeImprenta` · 4:52.8–6:35.0 (102.2 s)

- **Cambio:** de «¿el país cambia o repite?» a «cambiaron los gobiernos y la corrupción nunca fue baja; y el régimen contra el que militó salió el más corrupto de su periodo, medido con la misma vara»
- **Intención:** el pico del episodio: las pruebas vuelven abiertas en el prefacio; el ensayo de 2000 y el televisor; la cuenta década por década, con la banda vacía y el silencio; el volante de 1974 sobre el escalón de los setenta (la yuxtaposición deliberada del video); los picos en ocre a los dos lados del espectro; y la imagen que junta el episodio: arriba los gobiernos pasan, abajo la línea persiste
- **Intensidad:** 5 · **Música:** ausente: no hay pista para esta escena (las de Suno del Prólogo no existen todavía); el silencio deliberado de 2 s va tras «Ninguna de corrupción baja»
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (6.0 datos/min)
- **Métricas:** voz el 79 % del tiempo · tramo más largo sin pausa de párrafo: 10.3 s · 255 palabras · 153 por minuto · 18 frases de 14.2 palabras en promedio (la más larga: 22) · 13 pausa(s) de párrafo (≥ 1 s) · 8 cambios de imagen
- **Nombres y cifras que se dicen (10):** Perú · Félix Denegri Luna · Fujimori y Montesinos · Fujimori · mil · noventa y cinco · dos mil · sesenta · ochenta · setenta y cuatro

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 4:52.8 |  |  | ambiente cuarto (0.5) |
| 4:53.1 | Después del guano vinieron otros escándalos. |  |  |
| 4:53.1 |  | **correcciones** — el corrector empieza a marcar las pruebas (9 s) |  |
| 4:55.9 |  | **cita** — se entra a la página: aparece la frase compuesta |  |
| 4:56.0 | En el prefacio de su último libro escribió lo que fue viendo: en el Perú, la corrupción no era esporádica, sino sistémica. |  |  |
| 4:56.5 |  | _pie:_ PREFACIO, P. 31 |  |
| 5:02.1 |  | **subrayado** — se subraya en rojo la parte elegida |  |
| 5:04.5 |  | **abajo** — la cámara baja unas líneas por la página (con `segunda`, el foco pasa a esa frase) |  |
| 5:04.6 | La mayoría de los estudiosos pensaba otra cosa: que era anecdótica, y hasta útil en cierta medida. |  |  |
| 5:07.7 |  | _pie:_ PREFACIO, P. 31 |  |
| 5:11.2 | En mil novecientos noventa y cinco leyó estudios nuevos sobre el daño que la corrupción le hace al crecimiento. |  |  |
| 5:11.6 |  | _ficha:_ 1995 · ESTUDIOS SOBRE CORRUPCIÓN Y CRECIMIENTO |  |
| 5:17.5 |  | **tramo · `LaPregunta`** — 7.4–7.7: la ficha de 1995, el título del ensayo a máquina, la ficha de Denegri que vuelve y el televisor de 2000 |  |
| 5:17.7 | En el año dos mil publicó un ensayo con una pregunta en el título: ¿es factible su estudio? |  |  |
| 5:18.8 |  | **titulo** — empieza a escribirse el título (11 letras por segundo) |  |
| 5:19.1 |  | _ficha:_ ENSAYO · 2000 |  |
| 5:23.1 | Apareció en un libro de homenaje a Félix Denegri Luna, el mismo que le había señalado el siglo diecinueve. |  |  |
| 5:24.7 |  | _ficha:_ FÉLIX DENEGRI LUNA · SU BIBLIOTECA, LIMA · HOMENAJE · PUCP, 2000 |  |
| 5:29.0 | Ese mismo año cayó el régimen de Fujimori y Montesinos, y dejó abundantes pruebas. |  |  |
| 5:29.7 |  | **tv** — corte al televisor que se enciende |  |
| 5:30.0 |  | _ficha:_ CAÍDA DEL RÉGIMEN · NOV. DE 2000 · A. FUJIMORI, PRESIDENTE · V. MONTESINOS, ASESOR |  |
| 5:35.1 |  | **tramo · `LaCuenta`** — 7.8–7.14: el gráfico de niveles de 000·s08 con el tramo colonial (cuadro 1.2), la banda vacía, la misma vara, el volante, los picos y la capa de arriba |  |
| 5:35.2 | Con todo ese material calculó la corrupción del Perú década por década, desde la colonia hasta el año dos mil. |  |  |
| 5:35.4 |  | **niveles** — gráfico de niveles: se traza la línea (5 s) |  |
| 5:37.9 |  | _pie:_ NIVEL SEGÚN EL % DEL PBI · CUADROS 1.2, A.4 Y A.6 |  |
| 5:39.5 |  | _tira:_ VIRREINATO TARDÍO · SE ASUME MUY ALTA (P. 554) |  |
| 5:42.1 | Halló épocas de corrupción moderada, alta y muy alta. |  |  |
| 5:43.3 |  | **moderada** — (solo_niveles) se enciende la banda «moderada» con su nombre |  |
| 5:44.3 |  | **alta** — (solo_niveles) se enciende la banda «alta» |  |
| 5:45.1 |  | **muy_alta** — (solo_niveles) se enciende la banda «muy alta» |  |
| 5:46.7 | Ninguna de corrupción baja. |  |  |
| 5:46.7 |  | **vacia** — (solo_niveles) aparece abajo la banda vacía («baja») |  |
| 5:47.0 |  | _tira:_ BAJA · NO SE DETECTÓ (P. 554) |  |
| 5:48.2 |  | **sil_desde** — (beat propio) |  |
| 5:48.2 |  |  | **silencio deliberado** |
| 5:48.6 |  | **baja** — la banda vacía parpadea; se marca el punto más bajo |  |
| 5:50.5 |  | **sil_hasta** — (beat propio) |  |
| 5:50.5 |  |  | vuelve el sonido |
| 5:50.5 | Ni una, en toda la historia que estudió. |  |  |
| 5:50.5 |  | **ni** — la banda vacía se queda |  |
| 5:54.5 | En esa cuenta también aparece el régimen contra el que militó de estudiante. |  |  |
| 5:55.9 |  | **volante** — (con volante) el papel entra en arco y se apoya sobre su año; el gráfico se atenúa |  |
| 5:56.3 |  | _ficha:_ DOCENIO MILITAR · 1968–1980 |  |
| 5:59.0 | Décadas después, lo midió con la misma vara que a los demás. |  |  |
| 6:00.8 |  | **vara** — (solo_niveles) los bordes de la escala se encienden de izquierda a derecha: la misma vara |  |
| 6:02.2 |  | _cita:_ «podemos considerar al régimen militar "revolucionario" como el más corrupto del periodo» · CAP. 6, P. 441 |  |
| 6:02.6 | Lo consideró el más corrupto entre los gobiernos de los años sesenta a los ochenta. |  |  |
| 6:05.7 |  | **corchete** — (con corchete) el corchete bajo las décadas del periodo |  |
| 6:08.0 | Y no está solo: los niveles más altos coinciden con los gobiernos más autoritarios, del virreinato tardío al gobierno de Fujimori. |  |  |
| 6:09.2 |  | **picos** — (con picos) los periodos se encienden en ocre, uno cada 0,7 s |  |
| 6:11.8 |  | _tira:_ COINCIDEN CON LOS REGÍMENES MÁS AUTORITARIOS · EPÍLOGO, P. 532 |  |
| 6:14.8 |  | _ficha:_ FUJIMORATO · 1990–2000 |  |
| 6:16.5 | Él mismo presentó esas cifras como estimados preliminares, sujetos a revisión. |  |  |
| 6:18.8 |  | **nota** — aparece la nota al pie |  |
| 6:18.8 |  | _pie:_ ESTIMADOS PRELIMINARES · P. 57 |  |
| 6:21.9 | Entonces, la pregunta de mil novecientos setenta y cuatro ya tenía respuesta. |  |  |
| 6:21.9 |  | **capa** — (con gobiernos) el gráfico baja y se achica; arriba pasan los gobiernos, nerviosos |  |
| 6:26.8 | Los gobiernos cambiaban y la corrupción subía o retrocedía, pero nunca llegó a niveles bajos. |  |  |
| 6:34.6 |  | **ficha** — empieza a escribirse la ficha |  |
| 6:34.6 |  | **muerte** — corte seco a la línea de tiempo: aparece el primer evento (con `cruz`: la cruz sobre negro) |  |
| 6:34.6 |  | **globo** — aparece el globo |  |
| 6:34.6 |  | **ficha1** — primera ficha |  |
| 6:34.6 |  | **ficha2** — segunda ficha |  |
| 6:34.6 |  | **pregunta** — primera palabra a pantalla completa |  |
| 6:34.6 |  | **pruebas** — segunda palabra |  |

## s08 · la serie — `SerieCapitulos` · 6:35.0–7:32.2 (57.2 s)

- **Cambio:** de «un libro» a «una serie con mapa: un tramo por botín, cada uno con su cuenta y su denunciante»
- **Intención:** la pizarra acumula: la pregunta arriba toda la escena, la línea de 1750 a 2000 cortada por botín, las casillas vacías que llenará cada episodio, los cuadritos rojos de los que denunciaron y las preguntas de cada video; Cueto vuelve con su ficha; el índice cierra
- **Intensidad:** 3 · **Música:** ausente: no hay pista para esta escena (la del Prólogo no existe todavía; el storyboard pedía presente sin duelo)
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (8.7 datos/min · voz 80 %)
- **Métricas:** voz el 80 % del tiempo · tramo más largo sin pausa de párrafo: 16.3 s · 137 palabras · 149 por minuto · 12 frases de 11.4 palabras en promedio (la más larga: 23) · 5 pausa(s) de párrafo (≥ 1 s) · 20 cambios de imagen
- **Nombres y cifras que se dicen (8):** Perú · Londres · Quiroz · Marcos Cueto · mil · cincuenta · dos mil · cinco

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 6:35.0 |  |  | ambiente cuarto (0.5) |
| 6:35.3 | De ahí nace la pregunta de esta serie: ¿por qué el Perú nunca logró controlarla? |  |  |
| 6:37.8 |  | **pz_pregunta** — (pizarra) la pregunta se escribe con tiza, al centro |  |
| 6:41.2 |  | **pz_sube** — (pizarra) la pregunta sube y se achica: queda arriba |  |
| 6:41.6 | Para responderla, seguiremos su libro en orden, desde mil setecientos cincuenta. |  |  |
| 6:44.1 |  | **pz_linea** — (pizarra) sale la línea, con el largo real de sus años |  |
| 6:46.2 | Lo dividimos en tramos, según lo que se repartía en cada época: el botín. |  |  |
| 6:46.8 |  | **pz_marcas** — (pizarra) las marcas de los tramos caen en cascada |  |
| 6:49.8 |  | **pz_botin** — (pizarra) se escribe la palabra junto a la línea |  |
| 6:50.7 | La plata y el mercurio de la colonia, los préstamos de Londres, el guano, los ferrocarriles, y así hasta el año dos mil. |  |  |
| 6:50.8 |  | **pz_tramo_1** — (pizarra) se enciende el primer tramo con su nombre (y su objeto) |  |
| 6:53.0 |  | **pz_tramo_2** — (pizarra) el segundo |  |
| 6:54.5 |  | **pz_tramo_3** — (pizarra) el tercero |  |
| 6:55.3 |  | **pz_tramo_4** — (pizarra) el cuarto |  |
| 6:56.6 |  | **pz_resto** — (pizarra) los demás tramos se encienden sin nombre, hasta el final |  |
| 6:59.1 | Cada tramo trae la cifra que Quiroz calculó para sus años. |  |  |
| 6:60.0 |  | **pz_casillas** — (pizarra) las casillas de cifra vacías, una por tramo leído |  |
| 7:02.5 | Y en cada capítulo de su libro aparece alguien que denunció. |  |  |
| 7:04.8 |  | **pz_denuncia** — (pizarra) los cuadritos de los denunciantes, de izquierda a derecha |  |
| 7:05.1 |  | _tira:_ ANTONIO DE ULLOA · 1758 |  |
| 7:06.1 | Quiroz contó cada etapa desde esos denunciantes, y así la contaremos nosotros. |  |  |
| 7:11.6 |  | **pz_columna** — (pizarra) la línea se corre a la izquierda: lugar para las preguntas |  |
| 7:11.8 | En cada video responderemos cinco preguntas: desde cuándo, quiénes, cómo, cuánto. |  |  |
| 7:14.6 |  | **pz_q1** — (pizarra) primera pregunta |  |
| 7:15.7 |  | **pz_q2** — (pizarra) segunda |  |
| 7:16.6 |  | **pz_q3** — (pizarra) tercera |  |
| 7:17.3 |  | **pz_q4** — (pizarra) cuarta |  |
| 7:18.1 | Y si hubo castigo. |  |  |
| 7:18.4 |  | **pz_q5** — (pizarra) quinta, subrayada en rojo |  |
| 7:20.3 |  | **pz_apaga** — (pizarra) la pizarra se atenúa (para la ficha que vuelve) |  |
| 7:20.6 | Marcos Cueto firmó su prólogo semanas después de la muerte de su amigo. |  |  |
| 7:20.6 |  | _ficha:_ MARCOS CUETO · PRÓLOGO, PP. 15–29 · RÍO DE JANEIRO · FEBRERO DE 2013 |  |
| 7:24.7 | Escribió que solo nos quedaba leer y estudiar sus publicaciones. |  |  |
| 7:24.7 |  | _cita:_ «Únicamente nos queda leer y estudiar sus publicaciones» · P. 29 |  |
| 7:29.2 | Eso haremos. |  |  |
| 7:29.2 |  | **pz_indice** — (pizarra) la pizarra se va y entra el índice de la serie |  |

## s09 · Huancavelica, 1758 — `Denunciantes` · 7:32.2–7:52.5 (20.3 s)

- **Cambio:** de «vamos a leerlo» a «el libro empieza con un honesto que pierde»
- **Intención:** el puente al Ep. 1: la cordillera y el punto que baja al lugar; el mercurio que se vuelve plata; un brillo intenta limpiarla; «Y perdió»: negro
- **Intensidad:** 4 · **Música:** ausente: viento de altura; con «Y perdió», todo se corta con el negro
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (15.2 datos/min)
- **Métricas:** voz el 77 % del tiempo · tramo más largo sin pausa de párrafo: 10.3 s · 45 palabras · 137 por minuto · 5 frases de 9.0 palabras en promedio (la más larga: 17) · 2 pausa(s) de párrafo (≥ 1 s) · 9 cambios de imagen
- **Nombres y cifras que se dicen (5):** Huancavelica · América · Antonio de Ulloa · mil · cincuenta y ocho

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 7:32.2 |  | **lista** — aparece la lista |  |
| 7:32.2 |  | **tacha** — la lista se tacha |  |
| 7:32.2 |  | **cordillera** — la lista se va y se dibuja la cordillera (3 s) |  |
| 7:32.2 |  |  | ambiente viento (0.6) |
| 7:32.5 | El libro empieza en Huancavelica, en mil setecientos cincuenta y ocho. |  |  |
| 7:33.3 |  | **huanca** — el punto rojo baja al lugar; se escribe la ficha |  |
| 7:35.0 |  | **altura** — línea y escala de altura |  |
| 7:36.9 |  | **mercurio** — cae la gota de mercurio |  |
| 7:37.0 | Ahí estaba la única mina importante de mercurio de América, un metal fundamental para refinar la plata. |  |  |
| 7:39.0 |  | _tira:_ MERCURIO · LA ÚNICA MINA IMPORTANTE DE AMÉRICA |  |
| 7:41.7 |  | **plata** — la gota se vuelve barra de plata |  |
| 7:42.0 |  | _tira:_ SIRVE PARA REFINAR LA PLATA |  |
| 7:43.8 | Ese año llega a gobernar la provincia un marino español, Antonio de Ulloa. |  |  |
| 7:45.9 |  | _ficha:_ ANTONIO DE ULLOA · CAPITÁN DE NAVÍO · GOBERNADOR DE HUANCAVELICA, 1758–1764 |  |
| 7:49.2 | Intentó limpiarla. |  |  |
| 7:49.2 |  | **limpiar** — un brillo barre la barra |  |
| 7:50.9 | Y perdió. |  |  |
| 7:51.1 |  | **perdio** — corte a negro de 10 cuadros; después aparece la línea, en quien abre la serie |  |
| 7:51.1 |  |  | se va el ambiente viento |

## s10 · cierre — `Cierre` · 7:52.5–8:05.1 (12.5 s)

- **Cambio:** del honesto que pierde a la promesa del próximo episodio
- **Intención:** las pruebas de imprenta del comienzo se cierran; el tema entra unos segundos antes y se queda después, para que la tristeza se asiente (DIRECCION_DE_VIDEO §2.15)
- **Intensidad:** 1 · **Música:** protagonista (el tema del canal entra con el negro y se queda ~5 s sobre la tarjeta)
- **Semáforo para enseñar:** ⚪ decisión: la voz pasa del 70 % que pide la meta del episodio: Gerson decidió no recortar el Prólogo (29 de noviembre de 2026) (15.9 datos/min)
- **Métricas:** voz el 25 % del tiempo · tramo más largo sin pausa de párrafo: 3.1 s · 7 palabras · 111 por minuto · 1 frases de 7.0 palabras en promedio (la más larga: 7) · 0 pausa(s) de párrafo (≥ 1 s) · 3 cambios de imagen
- **Nombres y cifras que se dicen (1):** La

| t | Voz | Imagen | Sonido |
|---|---|---|---|
| 7:52.5 |  |  | música s07-tema.mp3 (nivel 0.55) |
| 7:52.5 |  |  | ambiente cuarto (0.5) |
| 7:52.8 |  | **cerrar** — la tapa empieza a cerrarse (1.6 s) |  |
| 7:54.5 |  | **negro** — fundido a negro |  |
| 7:54.5 |  |  | se va el ambiente cuarto |
| 7:55.0 | Próximo episodio: La plata y el mercurio. |  |  |
| 7:55.0 |  | **tarjeta** — aparece la tarjeta (con la nota final) |  |
| 7:55.0 |  | _cámara: se acerca muy despacio a la tarjeta del próximo episodio (5 % en 13 s)_ (la música se queda sobre el final (revisión del director): el plano respira mientras se asienta la tristeza, sin congelarse) |  |

