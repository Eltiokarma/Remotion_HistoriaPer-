# Cambios del guion v5 — Ep. 3 «La deuda defraudada»

**4 de diciembre de 2026.** Qué se cortó de la v4, qué volvió de la v3 y qué se corrigió en [`guion-v5.md`](guion-v5.md), con la falla de la [auditoría del 4 de diciembre](auditoria_chatgpt_2026-12-04.md) que resuelve cada corrección. Al final, las medidas por escena y lo que queda para que decida Gerson.

**Escenas.** Son las mismas ocho de la v4, con los mismos números y el mismo orden: no se fusionó ni se partió ninguna. Solo cambió el título de la ESC 0 («Fuera de plazo»).

**Cómo se midió.** Con un script que lee la voz igual que `narracion_construir.py`: quita los comentarios, parte por las marcas de pausa y por los puntos. Hay dos velocidades:

- **la de la toma v4** (Higgsfield): 2283 palabras en 922 s, o sea 148,6 palabras por minuto con pausas y 2,91 palabras por segundo de habla;
- **la de la voz nueva** (ElevenLabs v4, más calmada y lenta, con etiquetas): Gerson midió que la apertura salió ≈ 7 % más larga. Se usa 148,6 ÷ 1,07 ≈ 138,9 palabras por minuto con pausas y 2,72 palabras por segundo de habla.

Los tiempos son **estimados** hasta que exista la toma nueva. «Frase corta» es la de 6 palabras o menos. La v4 da con este método 2283 palabras, 212 frases y 17,9 % de frases cortas, lo mismo que la auditoría (§2.2); la v3 da 1891 palabras y 9,6 %.

---

## 1. Qué cambió y por qué

### 1.1 Correcciones, cada una con la falla que resuelve

| # | Falla de la auditoría o del encargo | Qué decía la v4 | Qué dice la v5 | Escena |
|---|---|---|---|---|
| 1 | Jerga de producción en la voz (§2.2, falla 1) | «Ahí empieza la respuesta del gancho» | Se borra. Tampoco quedan «Esa es la respuesta del comienzo», «En el siguiente expediente vamos a ver…», «Podemos seguir el expediente…» ni «Nos queda una carta en la mesa»: frases que anunciaban en vez de decir. | 1, 2, 3, 5, 7 |
| 2 | «Vales» usado antes de definirlo (§2.2, falla 2) | Aparecía en la ESC 0 | La palabra no se dice antes de la ESC 1, donde entra definida: «un papel en el que el Estado se comprometía a pagar esa suma, con intereses». La tabla de conceptos del guion dice dónde se presenta cada uno. | 0, 1 |
| 3 | «Especulador» y «tenedores» sin definir (§2.2, falla 2) | Los usaba sin presentarlos | «Especulador» entra definido: «alguien que compra barato pensando en cobrar caro». «Tenedores» sale de la voz: ahora es «quienes recibieron los vales». | 2, 5 |
| 4 | ESC 4 con ≈ 7,5 datos nuevos por minuto (§2.2, falla 3; tope de CLAUDE §8: 6) | 19 nombres o cifras en 2:32 | 10 en ≈ 2 min. En ninguna ventana de un minuto pasa de 6 (§2.3 de este documento). Carrión, Albertini, los 98 000, Rivas, Saco, los 82 500 y los 731 200 de Coz pasan a la pantalla. | 4 |
| 5 | «Quiroz» 23 veces y «según» 9 (§2.2, falla 4) | 23 y 9 | 13 y 6. Donde la atribución ya se oyó en el párrafo, pasa a «el libro». No se quitó ninguna atribución que sostenga una cautela. | todas |
| 6 | Frases cortas en 18 % (§2.2; meta del encargo ≈ 10 %) | 38 de 212 | 12 de 127 (**9,4 %**). Vuelven los dos puntos que la v4 había quitado (17 en la voz; la v4 tenía 0). | todas |
| 7 | Frases de 25 palabras o menos (CLAUDE §8) | Cumplía | Cumple: la más larga tiene 25. | todas |
| 8 | Voz en más del 80 % de la escena (CLAUDE §8; encargo) | 84 % en todas, sin respiros | Entre 76 y 80 % por escena, con 53 s de respiros de montaje marcados en el guion (`<!-- respiro de montaje +n s -->`). | todas |
| 9 | Tramos de voz de más de 25 s sin una pausa de 1 s (CLAUDE §8) | Hasta 27,9 s (ESC 4) | El más largo, 22,4 s (ESC 1). La grava y la pregunta final se separaron en párrafos propios para eso. | 4, 6, 7 |
| 10 | Cifras de a una y traducidas (encargo) | «La cuenta era casi cinco veces», 16 % y 30 % juntos, 65 % y 5 % del PBI juntos | Una cifra por frase. El «casi cinco veces» se ve en las dos pilas y se dice en la ESC 5. El 30 % y el PBI pasan a la pantalla, con su base. Nueva traducción: «De cada cinco pesos aprobados, le habría tocado menos de uno» (180 000 ÷ 948 500). | 0, 3, 5, 6 |
| 11 | Cada sección cierra con un «entonces» (encargo; convención de la v3) | Ninguno | Cuatro: al final de las ESC 2, 4, 6 y 7. | 2, 4, 6, 7 |
| 12 | El gancho no abre con la pregunta en el aire (encargo, `experto-youtube`) | Pregunta en el segundo 1, sin caso | Caso del plazo vencido sin nombres ni cifra; la pregunta, a los ≈ 17 s. Ver [`gancho_youtube_2026-12-04.md`](gancho_youtube_2026-12-04.md). | 0 |
| 13 | Marcas de tono para ElevenLabs (encargo y decisión de Gerson del 4 de diciembre) | No había | Cada párrafo abre con `<!-- {tono: … | etiquetas: [calm] [slowly] …} -->`: base `[calm] [slowly]`, un matiz como mucho (`[serious]`, `[thoughtful]`; `[ironic]` 3 veces; `[sad]` 2). | todas |
| 14 | Definición de corrupción menos fiel (cotejo con Q, p. 38) | «el costo lo paga el país» | La de la v3: «el mal uso del poder público por camarillas de funcionarios coludidos con intereses privados». | 2 |
| 15 | Clay «dejó por escrito cómo interpretaban» las casas | Paráfrasis torcida | Lo que Clay sostuvo, con su nombre: «Y según el diplomático estadounidense Randolph Clay, los comerciantes que vendían el guano se ganaban al nuevo presidente con préstamos personales» (Q, p. 168). | 1 |
| 16 | Pase `escribidor-escribano` (§4 de este documento) | — | «¿Y cuánto recibió Novoa?» → «¿Y cuánto le llegó a Novoa?» (repetía «recibió»); «a quien pedía los favores» → «a uno de los que pedían favores» (La Fuente no fue el único); vuelven Echenique y La Fuente junto a Torrico en la frase de los coroneles (Q, p. 175); «le dieron un nombre. Les decían…» → «la gente les puso nombre» (concordancia); «lo envió» → «Echenique lo envió» (el sujeto anterior era «la carta»); «La idea era buena» → «La idea de la consolidación era buena» (sin referente). | 2, 3, 4, 5, 7 |

### 1.2 Lo que volvió de la v3

| Línea | Dónde | Nota |
|---|---|---|
| «Esa deuda que creció no era un préstamo nuevo: eran papeles viejos.» | ESC 1, primera frase | La bisagra de D1. |
| «…Quiroz lo llama el toque de Midas de la consolidación…» | ESC 1 | Q, p. 170. En tiza, quién era Midas. Además, presenta a Quiroz. |
| «Por eso el guano les puso precio a esos reclamos viejos.» | ESC 1 | Responde la causa de la pregunta. |
| «Así, unos papeles dormidos se volvieron cobrables…» | ESC 1, cierre | |
| «Así, un reclamo podía pasar por cuatro manos…» | ESC 2 | |
| La definición de corrupción | ESC 2 | Ver corrección 14. |
| «Era entre una vez y media y casi dos veces lo que había pedido Elías.» | ESC 3 | |
| La cita de junio entera: «Estos cuarenta mil y pico de pesos me pertenecen a mí exclusivamente» | ESC 4 | Q, n. 121, textual. |
| La respuesta: «Así se infló la deuda: …» | ESC 5 | Sin «Esa es la respuesta del comienzo». |
| «No toda la diferencia fue fraude.» | ESC 5 | Cautela de Quiroz (p. 172). |
| El párrafo de Torrico (D2) | ESC 5 | «Cabecilla de los consolidados», 23 100, «mucho mayor». |
| La recapitulación final: «Entonces, la consolidación no repartió la riqueza del guano entre miles de familias: la concentró, y dañó el crédito que debía levantar.» | ESC 6, cierre | La que la auditoría dio por perdida (§2.3). |

### 1.3 Lo que se cortó de la v4

| Qué | Escena | Adónde fue |
|---|---|---|
| La pregunta en el segundo 0, la carta del mariscal y la mujer de la hacienda del gancho | 0 | La pregunta, a los 17 s; la carta, a la ESC 4; Novoa, a la ESC 3. |
| «La cuenta era casi cinco veces la del año anterior.» | 0 | A la imagen (dos pilas a escala) y a la ESC 5. |
| Los comerciantes «con mejor suerte» (préstamos de las décadas de 1830 y 1840) | 1 | Fuera. El episodio no vuelve a ellos. Se quitó también su contexto de `linea.json`. |
| «¿Cómo llegaba al tesoro…?», la vuelta del ganado, los billetes «casi sin valor» | 1 | Los billetes, a la pantalla con la cita de Q, p. 169. |
| La frase propia de las casas del guano («El Estado no vendía el guano por su cuenta…») | 1 | A la pantalla, sobre la flecha de Clay. En la voz quedan como «los comerciantes que vendían el guano». |
| «Primera…», «Segunda…», «Volvamos al dueño del reclamo», «Una persona vendía. Otra compraba.» | 2 | Los dos huecos van en una frase. |
| «El dueño original… se quedaba fuera» | 2 | A la imagen; se dice en la ESC 6 con los reclamantes. |
| «La historia de ese expediente sigue en el próximo episodio» | 3 | Lo dice el sello `CONTINÚA`. |
| «Son tres cifras con tres significados» (82 500), Carrión, Albertini, Rivas, Saco, los 731 200, «Fíjate en el cigarro» | 4 | A la pantalla. |
| «Una cayó en junio. La otra, en octubre.» y el «más del 30 %» | 5 | Los plazos, en una frase; el 30 %, en pantalla con `MISMA BASE · NO SE SUMAN`. |
| «≈ 5 % del PBI» | 6 | A la pantalla con `MISMO COSTO, OTRA BASE`. |
| «ya fuera de la presidencia», «pese a la especulación» | 6 | Fuera, por tiempo. |
| «Nos queda una carta en la mesa», el nombre de Marcos Cueto en la voz | 7 | Cueto, en la cartulina. |

---

## 2. Medidas

### 2.1 Por escena

| ESC | Palabras v4 | Palabras v5 | Frases v5 | Cortas | Toma estimada (138,9 ppm) | Respiros | Escena | Voz | Tramo más largo |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 105 | 93 | 7 | 1 | 0:40 | 4,0 s | 0:45 | 76 % | 15,8 s |
| 1 | 437 | 352 | 23 | 2 | 2:33 | 10,0 s | 2:44 | 79 % | 22,4 s |
| 2 | 273 | 208 | 14 | 3 | 1:30 | 6,5 s | 1:38 | 78 % | 14,5 s |
| 3 | 301 | 290 | 22 | 1 | 2:06 | 6,5 s | 2:13 | 80 % | 19,7 s |
| 4 | 372 | 264 | 18 | 1 | 1:55 | 8,0 s | 2:03 | 79 % | 19,1 s |
| 5 | 293 | 216 | 16 | 3 | 1:34 | 7,0 s | 1:42 | 78 % | 16,8 s |
| 6 | 303 | 184 | 14 | 1 | 1:20 | 6,5 s | 1:27 | 78 % | 16,1 s |
| 7 | 199 | 186 | 13 | 0 | 1:21 | 4,5 s | 1:26 | 80 % | 20,4 s |
| **Total** | **2283** | **1793** | **127** | **12 (9,4 %)** | **12:58** | **53,0 s** | **13:57** | **79 %** | |

- «Escena» = toma estimada + respiros + 0,8 s de aire de entrada. No incluye la tarjeta final.
- «Voz» = segundos de habla pura ÷ escena.
- Si la voz nueva saliera a la velocidad de la toma v4 (148,6 ppm), las mismas 1793 palabras durarían ≈ 12:04.
- Frase más larga: 25 palabras (ESC 1 y 2). Pausas escritas en la toma: 107 s.

### 2.2 Duración contra la meta

La meta del encargo era ≈ 12:40 de voz. Con la velocidad lenta, la v5 da **≈ 12:58 de toma** (1793 palabras, dentro de 1750–1800). Para llegar a 12:40 exactos con esta cuenta harían falta ≈ 1755 palabras; quedarían fuera unas 40, que no se cortaron porque cada candidata sostiene una cautela o un concepto (por ejemplo, «El libro no dice adónde fue cada peso de la diferencia»). Con los respiros de montaje, que la regla del 80 % exige, **el video queda en ≈ 14 min** antes de la tarjeta final. La v4 duraba 15:22 de voz y 15:52 en el plan; a la velocidad lenta habría durado ≈ 16:30.

### 2.3 Datos nuevos por minuto en la ESC 4

Datos nuevos dichos (nombres propios y cifras o fechas que el espectador oye por primera vez), en el orden de la voz y en segundos estimados de la escena:

| s | Dato |
|---|---|
| 7 | Antonio Gutiérrez de la Fuente |
| 13 | 1831 |
| 27 | enero de 1852 · Manuel de Mendiburu |
| 41 | junio |
| 52 | cuarenta mil y pico |
| 75 | Felipe Coz (con «el quinto monto más grande»; la cifra, en pantalla) |
| 87 | Pío Tristán · 124 000 |
| 95 | 1855 |

**10 datos en ≈ 2:00, 5 por minuto.** En la ventana de un minuto más cargada hay 6 (de 0 a 60 s y de 35 a 95 s): queda en el tope y no lo pasa. La v4 tenía unos 19 en 2:32. Echenique, Torrico y La Fuente vuelven a nombrarse, pero ya no son nuevos.

Las demás escenas: ESC 0, 4 datos en 45 s; ESC 1, 7 en 2:44; ESC 2, ninguno; ESC 3, 11 en 2:13 (5,0 por minuto); ESC 5, 4 en 1:42; ESC 6, 3 en 1:27; ESC 7, 5 en 1:26.

---

## 3. Lo que se tocó fuera del guion

- **[`linea.json`](linea.json):** `guion` pasa a `guion-v5.md`, con su `version`. Cambiaron 11 `ancla_voz` de hitos, 10 de pasos del recorrido y 4 de contextos; se quitó el contexto «Hubo comerciantes con mejor suerte»; la ESC 0 del recorrido gana dos pasos (`h-aviso-plazo-novoa` con «está fuera de plazo.» y `h-aprobacion-novoa` con «el gobierno lo aprueba»), porque el gancho adelanta esas piezas; los hitos siguen siendo de la ESC 3. Cada `frase_guion` se rehízo con la frase entera de la v5. Comprobado: las 25 anclas de hitos, los 38 pasos y los 6 contextos están literales en la voz de su escena, y los pasos de cada escena van en el orden de la voz. `leer_linea` lo lee sin error.
- **[`fuentes.md`](fuentes.md#anadidos-v5):** sección «Añadidos de la v5», con las cuatro frases nuevas y su apoyo (dos de fuente, un cálculo nuestro y una inferencia) y la cita de Clay con su nombre.
- **No se tocó** `narracion_construir.py`, que todavía lee `guion-v4.md` (línea de `frases_del_guion()`): hay que cambiarle el nombre del archivo antes de armar la toma.

---

## 4. Acta del pase `escribidor-escribano`

```
ACTA · guion-v5.md (voz de las ESC 0 a 7) · 4 de diciembre de 2026
Textos leídos: 8 escenas, 127 frases · Altas: 0 · Medias: 0 (6 corregidas) · Bajas: 2
Oración más corta: 4 palabras («Les decían los consolidados.»)
Fila de largos del párrafo más parejo (ESC 2, «Para eso hacía falta ayuda…»): 5, 21, 11
```

| # | Escala | Gravedad | Dónde | Decía | Vicio | Dice ahora |
|---|---|---|---|---|---|---|
| 1 | 1 | Media | ESC 4 | «Unas cartas muestran a quien pedía los favores» | Hace de La Fuente el único que pedía | «…a uno de los que pedían favores» |
| 2 | 1 | Media | ESC 4 | «Bajo la influencia de Torrico, sobre todo, varios coroneles» | Recorta la cita de Q, p. 175 | «Bajo la influencia de Echenique, La Fuente y sobre todo Torrico…» |
| 3 | 4 | Media | ESC 5 | «En su tiempo le dieron un nombre. Les decían…» | *le* (la red) y *les* (sus miembros) no concuerdan | «En su tiempo, la gente les puso nombre.» |
| 4 | 4 | Media | ESC 7 | «La carta le recomendaba a Mendiburu… En 1853 lo envió…» | Sujeto implícito que no cuadra (la carta) | «…Echenique lo envió a Londres…» |
| 5 | 2 | Media | ESC 2 | «La idea era buena» | Sin referente después del cierre de la ESC 1 | «La idea de la consolidación era buena» |
| 6 | 5 | Media | ESC 4 | «que firmara antes que otros unos vales» | Se lee «antes que otros firmaran» | «que firmara primero unos vales» |
| 7 | 5 | Baja | ESC 3 | «¿Y cuánto recibió Novoa? … ella probablemente recibió» | Repetición | «¿Y cuánto le llegó a Novoa?» |
| 8 | 4 | Baja | ESC 1 | «Hasta que llegó el guano. Era el excremento…» | Relativa partida en dos | Se queda: el corte es el respiro que la voz necesita antes de la definición. |
| 9 | 4 | Baja | ESC 0 | «Y aquel reclamo no fue un caso suelto.» | La pregunta queda entre el caso y su retome | Se queda: «aquel» lo retoma; la pregunta dura 5 s. |

**Regla de la casa que no se aplicó, y por qué.** El mínimo de 10 palabras (sección 9.4) es para la lectura en pantalla. Esto es voz en off, y el encargo pide expresamente ≈ 10 % de frases cortas. Las 12 que quedan tienen función: abren un caso («Lima, mil ochocientos cincuenta y dos.»), giran («Pero la ley dejó dos huecos.»), definen («Eso es el crédito público.») o rematan («Les decían los consolidados.»).

**Datos de memoria, por confirmar:** ninguno. Las citas se copiaron de `bibliografia/quiroz-2013-texto/Texto_extraido_por_pagina.txt` y de `Parte_02_PDF_104-206.md`; la grava es Q, p. 537 (página del libro; 536 del PDF).

Doy fe: quedan 0 altas y 0 medias. El lector en frío y el oído de Gerson con la toma nueva siguen siendo filtros aparte.

---

## 5. Para que decida Gerson

1. **La duración.** ≈ 12:58 de toma con la voz lenta y ≈ 14 min de video con los respiros. Si 12:40 es firme, el siguiente corte posible está en la ESC 1 (352 palabras, la más larga).
2. **El gancho adelanta la ESC 3.** El caso del plazo vencido abre el video sin nombres ni cifra; la ESC 3 lo paga con los nombres, los 948 500, Torrico y lo que recibió Novoa. La pregunta central cae a los ≈ 17 s, 2 s después del límite de CLAUDE §7; el bucle del caso está abierto desde los 11 s.
3. **Hitos del gancho en `linea.json`.** Para que el riel encienda 1852 en el segundo 0, la ESC 0 recorre dos hitos de la ESC 3 con un ancla propia. Es la primera vez que un paso adelanta un hito de una escena posterior: conviene mirarlo en el riel antes del render.
4. **Etiquetas de ElevenLabs.** `[pause]` no se escribe en el guion: sale de las `[PAUSA]` de 1 s o más al pasar el texto al motor. Hay que confirmar en una prueba que `[slowly]` en todos los párrafos no se acumula con las pausas y alarga la toma más del 7 % medido.
