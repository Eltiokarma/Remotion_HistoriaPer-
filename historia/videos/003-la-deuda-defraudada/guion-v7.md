# EPISODIO 3 — La deuda defraudada (versión 7)

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, IEP/IDL, 2013) · episodio 3, 1850–1853
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Estado:** versión 7 del 11 de diciembre de 2026. Base: [`guion-v6.md`](guion-v6.md), que no se toca (historial). Aplica las decisiones de Gerson sobre [`pendientes_2026-12-05.md`](pendientes_2026-12-05.md) §1 (n.º 1 a 10); en el n.º 8 eligió, el 11 de diciembre, la recomendación de cada punto (ver «El n.º 8», abajo). Qué cambió y por qué: «Cambios de la v6 a la v7», justo después de este encabezado. Lo demás es la v6 tal cual (arbitraje, fe del escribano y cotejo del 4 de diciembre).
**Pregunta central:** ¿Cómo se infló la deuda justo cuando, gracias al guano, por fin había con qué pagarla? Suena hacia el segundo 14–15, después del caso (el hecho va primero, sin la fecha; YouTube H1, G14). Se responde en dos tiempos, como en la v3: la causa en la ESC 1 («Por eso el guano les puso precio a esos reclamos viejos») y el cómo y el cuánto en la ESC 5 («Así se infló la deuda. Los especuladores…»).
**Palabra del episodio:** *los consolidados* (Q, p. 174). Quieta, a pantalla completa, en la ESC 5.
**Duración (v7):** medida sobre la toma B de la v6 (`narracion_tiempos_v6.json`) con los respiros de montaje de esta versión: **≈ 680 s de voz en ≈ 858 s de episodio (14 min 18 s), 79 %**; ninguna escena pasa del 80 % (la v6: 88 %, en ≈ 772 s). La voz cambia en cinco frases (n.º 9) y suma 5 palabras: **1796 palabras**, ninguna oración pasa de 25. La medida es la de `pendientes_2026-12-05.md` §1.7: voz = de la primera a la última palabra de la toma; escena = toma + cola + respiros. La voz se graba con ElevenLabs v4, tono calmado y lento (toma B). Marcas: `[calm]` en todo; `[slowly]` solo en 14 párrafos (cifras, cierres y la bisagra); `[serious]` con mesura; ni `[sad]` ni `[ironic]` (Dirección H18–H19).
**Gramática del expediente:** la de la v4 (riel arriba, corcho, actas, `RECREACIÓN`, almagre y añil, `CONTINÚA` en las actas de Novoa, Torrico y Echenique). Donde esta versión no dice nada de la imagen, vale la tabla **Imagen y anclas** de la misma escena en `guion-v4.md`. Donde choca, manda el bloque **Piezas y anclas** de aquí. **Nada se borra dentro del episodio** (decisión n.º 1): cuando una hoja del corcho se llena, lo ya mostrado pasa a otra hoja del corcho, no se retira (`DIRECCION_EXPEDIENTE.md` §1; `COMPOSICION_PANTALLA.md` §5.3).

## Cambios de la v6 a la v7 (decisiones de Gerson, 11 de diciembre de 2026)

Numerados como en `pendientes_2026-12-05.md` §1.

| N.º | Decisión | Dónde queda en la v7 |
|---|---|---|
| 1 | **Nada se borra.** Lo ya mostrado pasa a otra hoja del corcho. | Encabezado, «Gramática del expediente». Vale para todas las escenas. |
| 2 | **Sale el `≈ 5 % DEL PBI`**, solo en pantalla (la voz no lo dice; regla G5). | ESC 6, respiro de las barras y fila «sesenta y cinco de cada cien». |
| 3 | **La nota de honestidad va a 18 px** (`* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO`): excepción a P12, aceptada. | ESC 3, fila «entre quinientos mil y seiscientos mil». Se declara también en `escenas.json` al montar. |
| 4 | **Las 16 casillas y la barra del 65 % van en tinta; el rojo, solo en el filete** (el borde). Ya no serían las manchas rojas más grandes del episodio. | ESC 5 (regla de cien) y ESC 6 (barras 100/65). |
| 5 | **Elías en la ESC 3: medallón sin banda**, para que no se lea como presidente. En el gancho sigue como silueta sin nombre ni banda. | ESC 3, fila «El intermediario era Domingo Elías». Los gestos de Elías con banda (`pendientes` §4) ya no entran en esta escena. |
| 6 | **La música se queda como está: 21–23 dB bajo la voz.** Rige `historia/CLAUDE.md` §6 (20–24 dB, cambio de Gerson del 5 de diciembre) y la mezcla ya cumple. No se toca la regla ni la mezcla (Gerson, 11 dic., corrigiendo la primera instrucción de subirla a 12–18 dB). | Sin cambio en `musica_v6.json` ni en `duck_db`. |
| 7 | **Se alargan los respiros de montaje hasta quedar en 80 % o menos.** | Respiros en la voz de cada escena y línea «Aire (v7)». De 60,5 s a 147 s; el episodio pasa de ≈ 12:52 a ≈ 14:18. Ninguna voz se acelera ni se recorta. |
| 9 | **Detalles de redacción del escribano** (los cinco, de gravedad baja). | Ver abajo. |
| 10 | **ESC 7, Mendiburu: no se cambia** («el otro tenía que ver con estos mismos vales»), para no adelantar el gancho del Ep. 4. | ESC 7, sin cambio de voz. |

**N.º 9, frase por frase** (escala del escribano; las demás líneas aprobadas por Gerson no se tocan):

| Esc. | v6 | v7 | Por qué |
|---|---|---|---|
| 1 | «El historiador Alfonso Quiroz lo llama, en su libro sobre la corrupción en el Perú, el toque de Midas de la consolidación.» | «El historiador Alfonso Quiroz cuenta esta historia en su libro sobre la corrupción en el Perú. [PAUSA 0,4s] Al cambio del reclamo en vale lo llama el toque de Midas de la consolidación.» | «Lo» no tenía a qué referirse. En Q, p. 170, el toque de Midas es lo que volvió valiosos los reclamos que «prácticamente carecían de valor»: el paso del reclamo al vale. La frase aprobada, «el toque de Midas de la consolidación», queda igual. |
| 5 | «Así se infló la deuda: el guano les puso precio a esos reclamos viejos. Y los especuladores…» | «Así se infló la deuda. Los especuladores, con ayuda de capitalistas y funcionarios, consiguieron que el Estado reconociera reclamos viejos…» | La bisagra sonaba tres veces (ESC 1, 2 y 5). Se queda en la ESC 1 (la aprobada) y en el «entonces» de la ESC 2; la ESC 5 da el cómo sin repetirla. |
| 3 | «Días después, el gobierno aprobó el expediente. [PAUSA 0,8s] Por novecientos cuarenta y ocho mil quinientos pesos en vales.» | «Días después, el gobierno aprobó el expediente [PAUSA 0,8s] por novecientos cuarenta y ocho mil quinientos pesos en vales.» | Deja de ser un fragmento suelto; la pausa entre el verbo y la cifra sigue igual, y el silencio también. |
| 4 | «Hubo más.» | «El de Novoa no fue el único expediente con favores.» | Dos palabras sin sujeto tras el silencio de la ESC 3; ahora dice qué hubo más. |
| 7 | «…la publicó como libro: La deuda defraudada, el título de este episodio.» | «…la publicó como libro, con el título La deuda defraudada.» | «Este episodio» era voz de presentador. El título del episodio ya se ve en pantalla. |

**Qué hay que rehacer por estos cambios** (no se hizo aquí: esta entrega es solo el guion):

- **Voz:** las cinco frases del n.º 9 (ESC 1, 3, 4, 5 y 7) piden regrabar esos párrafos con la toma B, o la escena entera si el corte no queda limpio (regla de una toma por escena). Después, `marcas_voz.py` y `voz_palabras.json`.
- **`linea.json`:** las anclas de «el toque de Midas», «el gobierno aprobó el expediente», «Hubo más», «Así se infló la deuda» y «el título de este episodio» ya no están literales en la voz.
- **Montaje:** los respiros nuevos se agregan en `escenas.json` (beats y `cola_s`), y la música se vuelve a montar para cubrirlos, con el mismo nivel de hoy (21–23 dB bajo la voz).

## El n.º 8 (arbitraje del guion, seis puntos): decidido

Lo que el árbitro del 4 de diciembre dejó a Gerson (`arbitraje_guion_2026-12-04.md` §3). **Gerson, 11 de diciembre: va la recomendación en los seis puntos.** Cinco quedan como en la v6; el único cambio es Coz, que vuelve solo en pantalla (ficha en el corcho de la ESC 4, sin voz).

| Punto | Qué había en la v6 | La otra opción | Decidido (la recomendación) |
|---|---|---|---|
| **Apertura** | Abre con el hecho (el presidente y el reclamo fuera de plazo); la pregunta suena hacia los 15 s. | Abrir con «Lima, mil ochocientos cincuenta y dos» (Dirección): +5 palabras y la pregunta pasa a ≈ 16 s. | **Dejarla como está.** Cumple la regla de la pregunta antes de los 15 s, y la fecha ya está en el riel y en la ESC 3. |
| **Cláusula de Midas** | Sin la cláusula «lo que no valía nada se volvía un papel con precio». | Devolverla (11 palabras). | **No devolverla.** Repite la bisagra, y la v7 ya dice qué es el toque de Midas («al cambio del reclamo en vale»). |
| **Tristán contra Echenique en pantalla** | Tristán (124 000) y Echenique (13 800) van en escenas distintas, sin compararlos. | Ponerlos lado a lado. | **No ponerlos juntos.** Quiroz (n. 126) dice que Echenique era sospechoso de hasta dos millones por vías indirectas: el lado a lado insinuaría lo contrario. |
| **Voz de autor (Mairena H12)** | Narrador en tercera persona; una sola frase en plural («Lo sabemos por Elías»). | Primera persona de autor en todo el episodio. | **Dejarla como está.** Cambiaría el modo de narrar de toda la serie; si lo quieres, mejor decidirlo para la serie entera y no solo para el Ep. 3. |
| **Personajes en el mecanismo (YouTube H7)** | Las cuatro manos de la ESC 2 son anónimas («alguien lo vendía barato…»). | Ponerles nombre (Elías, Torrico…) ya en la ESC 1–2: ≈ 30 palabras más. | **Dejarlas anónimas.** Los nombres llegan con el caso de Novoa en la ESC 3, que es donde pagan; antes, adelantarían el caso y alargarían la escena más cargada. |
| **Coz** | Sin Coz en voz ni en pantalla (sus 731 200, el quinto monto, quedan en la fuente). | Volver a poner a Coz, al menos en pantalla en la ESC 4. | **Solo en pantalla**, como ficha en el corcho de la ESC 4 con su monto y `Q, N. 122`, sin voz: es el monto más grande de los que nombra la escena (n.º 5 de la lista de Quiroz) y no cuesta tiempo de voz. |

## Formato para los scripts y para la voz

Igual que la v4: cada escena es `## ESC n — Título`, y su voz va entera bajo `**VO:**`, en párrafos separados por una línea en blanco. `narracion_construir.py` parte la voz por las marcas de pausa y por los puntos. Para leer esta versión hay que cambiar `guion-v4.md` por `guion-v7.md` en `frases_del_guion()`. No se tocó aquí: lo cambia quien arme la toma.

Dentro de la voz hay tres clases de marca:

- **`[PAUSA n s]` y `[SILENCIO 2s]`** son la medida de la toma, como siempre. El silencio, sin voz ni música, es uno solo: sobre los 948 500 de Novoa (ESC 3). Al pasar el texto a ElevenLabs v4, una `[PAUSA]` de 1 s o más se escribe `[pause]`; las más cortas quedan como puntuación (punto o coma). El tiempo exacto se ajusta al cortar la toma.
- **`<!-- {tono: … | etiquetas: …} -->`** abre cada párrafo. Va en comentario para que el motor no lo lea (`narracion_construir.py` borra los comentarios antes de partir las frases). El matiz está en palabras, para quien dirige. Las **etiquetas** son las de ElevenLabs v4 que pidió Gerson, en inglés y entre corchetes, listas para copiar delante del párrafo:
  - **base de todo el episodio:** `[calm]`. Es el narrador que explica en la sobremesa, no un actor. `[slowly]` solo donde la cifra o el cierre lo piden (14 párrafos).
  - **un matiz por párrafo, como mucho:** `[serious]` con mesura (el caso, la cuenta, las definiciones) y `[thoughtful]` (las preguntas y el trabajo del historiador). Ni `[ironic]` ni `[sad]`: la ironía y la pena las pone el texto, no la voz (Dirección H18–H19).
  - Un tono base por escena y pocos cambios (LECCIONES n.º 2). Lo fuerte se dice más bajo, no más alto (`direccion-historia` §3). Ninguna etiqueta de grito, risa o susurro.
- **`<!-- respiro de montaje +n s: … -->`** cierra el párrafo que lo lleva. Es tiempo de imagen sin voz que se agrega al cortar, con la imagen ya terminada (CLAUDE §8, cuarto paso del párrafo audiovisual). La toma no lo lleva. Sirve para que la voz no pase del 80 % de cada escena: en la v7, ninguna pasa (decisión n.º 7).

Lo que está en pantalla no se lee en voz alta: nombres completos, cargos, fechas y cifras exactas, y su equivalente en soles con asterisco. **[INF]** es inferencia nuestra y se dice como tal.

## Las cuatro secciones

Cada sección cierra con un «entonces» que recapitula (CLAUDE §8). Las escenas de en medio cierran sin la fórmula, para que no suene en todas.

- **I · Por qué justo entonces** (ESC 0 a 2): el caso, la paradoja, la causa y el mecanismo. Cierra: «Entonces, el guano les puso precio a los reclamos viejos…».
- **II · El caso y la red** (ESC 3 y 4): Novoa, y los que cobraron alrededor. Cierra: «Entonces, el caso de Novoa no era una excepción…».
- **III · La cuenta** (ESC 5 y 6): cuánto, quiénes y la defensa del presidente. Cierra: «Entonces, la consolidación no repartió la riqueza del guano…».
- **IV · Quién lo contó, y lo que sigue** (ESC 7). Cierra: «Entonces, parte de la deuda que se infló en Lima iba a cruzar el mar.», y la pregunta que se lleva el Ep. 4.

**Encadenamiento** (prueba de «pero» y «por eso», `direccion-historia` §2.2):

```
ESC 0  Un reclamo fuera de plazo se aprueba por más de lo pedido; la deuda crece casi cinco veces, justo cuando había con qué pagar.
       → PERO esa deuda no era un préstamo nuevo: eran papeles viejos.
ESC 1  Reclamos que no valían nada; el guano les pone precio; ley, expediente, plazo, vale; un presidente con gastos.
       → PERO la ley tenía dos huecos:
ESC 2  Por los huecos entra el especulador; cuatro manos; y eso tiene nombre: corrupción.
       → POR ESO, de vuelta al reclamo del comienzo, con nombres:
ESC 3  Novoa, Elías, el plazo vencido, 948 500, Torrico; lo cuenta el propio Elías.
       → PERO Novoa no fue un caso aislado:
ESC 4  Un mariscal pide firmas «de preferencia»; coroneles y el suegro cobran; un grabado se burla.
       → POR ESO la deuda creció como creció:
ESC 5  Contra el reloj; el 16 de cada 100; los consolidados y su cabecilla; la respuesta.
       → PERO el presidente lo contaba de otra forma:
ESC 6  «Miles de familias», decía; los vales, el registro y la grava dicen otra cosa.
       → PERO esa defensa tuvo eco, y la desmontó un historiador; y los vales iban a viajar:
ESC 7  La tesis de Quiroz; Mendiburu sale para Londres con los vales.
```

**Curva de intensidad:** `4 · 3 · 2 · 5 · 3 · 4 · 3 · 2`. El gancho sube a 4 porque abre con el caso. El pico sigue siendo Novoa (ESC 3), con el único silencio.

**Dónde se presenta cada concepto** (CLAUDE §8: antes de usarlo):

| Concepto | Se presenta en | Cómo |
|---|---|---|
| reclamo | ESC 0 (de pasada) y ESC 1 | «los papeles con los que la gente le cobraba al Estado…» y el ejemplo del ganado |
| intermediario | ESC 0 | palabra de todos los días; en la ESC 2 se vuelve una de las cuatro manos |
| casas del guano | (no se dice) | la v6 no las presenta en la voz: dice «los comerciantes que vendían el guano» (ESC 1, cita de Clay); el término «casas del guano» queda para la pantalla |
| deuda interna | ESC 1 | «…a quienes le cobraban dentro del país: la deuda interna» |
| expediente | ESC 1 | «sus papeles en una carpeta, el expediente» |
| consolidación | ESC 1 | «A esa operación se le llamó consolidación» |
| plazo oficial | ESC 1 | antes de que la ESC 3 lo dispare y la ESC 5 lo cuente |
| vale | ESC 1 | «un papel en el que el Estado se comprometía a pagar esa suma, con intereses»; la palabra no se dice antes |
| toque de Midas | ESC 1 | en voz, la frase de la v3; en tiza, quién era Midas |
| crédito público | ESC 2 | «un Estado que paga lo que debe recupera la confianza…: eso es el crédito público» |
| especulador | ESC 2 | «alguien que compra barato pensando en cobrar caro» |
| corrupción | ESC 2 | la definición de Quiroz, en tres frases cortas |
| los consolidados | ESC 5 | palabra del episodio |
| grava | ESC 6 | «no aceita la maquinaria del Estado, la traba» |

«Tenedores» no se dice en la voz (la v4 lo usaba sin presentarlo): ahora es «quienes recibieron los vales». «PBI» pasa a la pantalla.

---

## ESC 0 — Fuera de plazo

Gancho. Abre con el caso, no con el contexto (`experto-youtube`, «Inicio: el caso y la pregunta»; `direccion-historia` §2.3). No da nombres ni la cifra de Novoa: eso lo paga la ESC 3. Elección y alternativas: `gancho_youtube_2026-12-04.md`.

**Cambio:** de «una deuda es una deuda» a «un reclamo vencido se aprobó por más de lo pedido, y la deuda entera creció casi cinco veces justo cuando había con qué pagarla».
**Intensidad:** 4.
**Datos nuevos en la voz:** el presidente, el guano, cinco y veinticuatro millones (4 en ≈ 34 s).

<!-- bucle 1 (≈ 0:11–0:16): ¿cómo se aprueba un reclamo vencido, y por más? Se responde en la ESC 3. -->
<!-- bucle 2 (≈ 0:17): ¿cómo se infló la deuda justo cuando había con qué pagarla? La causa, en la ESC 1; el cómo y el cuánto, en la ESC 5. -->

**VO:**
<!-- {tono: sobrio, de quien abre un caso; sin anunciarlo | etiquetas: [calm] [serious]} -->
El presidente del Perú le dice en persona a un intermediario que el reclamo que gestiona ante el Estado está fuera de plazo. [PAUSA 0,5s] Días después, el gobierno aprueba ese reclamo por mucho más de lo pedido. [PAUSA 0,6s]

<!-- {tono: la pregunta, abierta y sin dramatizar | etiquetas: [calm] [thoughtful]} -->
¿Cómo se infló la deuda justo cuando, gracias al guano, por fin había con qué pagarla? [PAUSA 1,5s] <!-- respiro de montaje +2 s: la pregunta en la pizarrita, junto al saco de guano -->

<!-- {tono: serio, la cuenta que crece; las cifras despacio | etiquetas: [calm] [slowly]} -->
Y aquel reclamo no fue un caso suelto. [PAUSA 0,4s] En un año, la deuda que el Estado reconocía dentro del país pasó de cinco a veinticuatro millones de pesos. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: las dos pilas a la misma escala, quietas -->

**Voz v5 → v6:** abre con el hecho y no con la fecha (YouTube H1, G14); sale «Lima, mil ochocientos cincuenta y dos». «El reclamo que gestiona **ante el Estado**» (Escribano #1: el reclamo se hace ante el Estado, no ante quien lo aprueba). «Lo aprueba» pasa a «aprueba ese reclamo» y la ESC 3 dice «el gobierno aprobó el expediente». La pregunta suena hacia el segundo 14,7 y trae «gracias al guano» (Multi H1, Escribano #2: el guano era ingreso del Estado, Q pp. 166 y 168). Sale la frase «La respuesta empieza en unos papeles viejos…»: la ESC 1 abre con «Esa deuda que creció no era un préstamo nuevo» (G7, nada dicho dos veces). Etiquetas: base `[calm]`; `[slowly]` solo en la cuenta (Dirección H18–H19).

**Aire (v7):** +4,5 s; la voz queda en ≈ 79 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +3 s. Después de la pregunta, la pizarrita junto al saco de guano (1). Después de los veinticuatro millones, las dos pilas quietas a la misma escala (2): es la traducción de la cifra, una pila casi cinco veces la otra.

**Piezas y anclas:**

| Al oír | Pieza que entra | Fuente |
|---|---|---|
| (antes de la voz, 0,8 s) | Pruebas de imprenta sobre el corcho del Ep. 2, quietas. El riel se enciende en `LIMA · 1852` | gramática de la serie |
| «El presidente del Perú» | Foto de Echenique en el corcho, sin ficha todavía (la ficha llega con su nombre en la ESC 1) | Q, p. 171 |
| «un intermediario» | Silueta de Elías, **sin nombre** (el nombre entra en la ESC 3) | Q, p. 171 |
| «está fuera de plazo.» | Ficha editorial `FUERA DE PLAZO` (sin comillas: no es cita) entre las dos figuras; recorte del reloj de bolsillo | Q, p. 171, n. 112 |
| «aprueba ese reclamo» | Sello `APROBADO` sobre una carpeta atada. La cifra **no** aparece: queda un hueco en el sello. `RECREACIÓN` | Q, p. 171, n. 112 |
| «mucho más de lo pedido» | Una flecha corta de `PEDIDO` a `APROBADO`, más alta la segunda, sin números | Q, p. 171 |
| «¿Cómo se infló la deuda» | La pregunta en tiza en la pizarrita | — |
| «había con qué pagarla» | El saco de guano del Ep. 2 se ilumina junto a la pregunta; su flecha punteada apunta al sello `APROBADO` | Q, pp. 164–169 |
| «pasó de cinco» | Pila `1851 · 5 MILLONES DE PESOS` | Q, p. 170 |
| «a veinticuatro millones de pesos.» | Pila `1852 · 24 MILLONES DE PESOS`, misma escala; el rojo del corrector la subraya. Debajo, chico: `DEUDA INTERNA RECONOCIDA` y `≈ 4,8 VECES · CÁLCULO NUESTRO` | Q, p. 170; 24 ÷ 5 = 4,8 |

**Sonido:** sin música en el caso. Papel en el sello `APROBADO`; en la pregunta, solo papel y tiza; la música entra baja con «Y aquel reclamo no fue un caso suelto»; un golpe grave al asentarse la segunda pila.

**Fuente:** Q, p. 171 y n. 112: Echenique «personalmente le comunicó a Elías que el reclamo de Novoa no había cumplido con el plazo oficial para su aprobación. Sin embargo, unos cuantos días más tarde el expediente de Novoa fue aprobado por la extraordinaria suma de 948.500 pesos en vales»; Elías había intentado 500 000–600 000. «No fue un caso suelto»: Q, p. 171 (Elías no actuó como intermediario en una sola operación) y p. 170 (la última oleada de expedientes fraudulentos de 1852). Q, p. 170: de 5 millones en 1851 a 24 en 1852. Q, pp. 164–169: el guano como ingreso. «Volvieron a tener precio»: Q, p. 170 («Reclamos que, antes de 1850 prácticamente carecían de valor…»).

---

## ESC 1 — Papeles viejos

Abre con la bisagra aprobada en la v3 (D1) y responde la causa de la paradoja. Presenta: reclamo, deuda interna, expediente, consolidación, plazo oficial y vale; y a Echenique, sin depender del Ep. 2.

**Cambio:** de «el guano resolvió las deudas» a «el guano les puso precio a unos papeles que no valían nada, y el gobierno que iba a aprobarlos lo presidía un hombre con gastos que no podía cubrir».
**Intensidad:** 3.
**Datos nuevos en la voz:** Chincha y Pisco, Gran Bretaña, 1849 y Londres, Ramón Castilla y 1850, Alfonso Quiroz, 1851 y Echenique, Clay (7 en ≈ 2 min 44 s de escena: 2,6 por minuto).

**VO:**
<!-- {tono: cercano, la bisagra aprobada; retoma la última cifra del gancho | etiquetas: [calm]} -->
Esa deuda que creció no era un préstamo nuevo: eran papeles viejos. [PAUSA 0,6s] Eran reclamos, los papeles con los que la gente le cobraba al Estado deudas de la guerra de independencia, y a veces de la colonia. [PAUSA 1s] <!-- respiro de montaje +2 s: el reclamo, solo, sobre la mesa -->

<!-- {tono: cercano, en segunda persona, sin teatralizar | etiquetas: [calm]} -->
Imagina que, durante la guerra, el ejército se llevó el ganado de tu hacienda. [PAUSA 0,5s] El Estado quedó debiéndote esas reses, y el reclamo era el papel con el que se las cobrabas. [PAUSA 1,2s] <!-- respiro de montaje +3 s: el papel RECLAMO donde estuvo el ganado -->

<!-- {tono: narrativo, se abre el paisaje | etiquetas: [calm]} -->
Durante décadas, esos reclamos casi no valieron nada. [PAUSA 0,6s] Hasta que llegó el guano. [PAUSA 0,4s] Era el excremento de las aves marinas de las islas de Chincha, frente a Pisco, y en Gran Bretaña se compraba como abono. [PAUSA 1s] <!-- respiro de montaje +2,5 s: el mapa de Chincha, quieto -->

<!-- {tono: grave, contenido; más lento; sin teñirlo de pena | etiquetas: [calm] [serious]} -->
Sacar el guano exigía muchos brazos. [PAUSA 0,3s] En las islas trabajaban jornaleros libres, pero también presos, personas esclavizadas e inmigrantes chinos sometidos a trabajo forzoso. [PAUSA 1,5s] <!-- respiro de montaje +4 s: el barco se carga, cámara quieta -->

<!-- {tono: la bisagra, firme y claro; el «Por eso» con peso | etiquetas: [calm] [slowly] [serious]} -->
El dueño de esos depósitos era el Estado, y vender el guano le dio una riqueza repentina. [PAUSA 1s] En mil ochocientos cuarenta y nueve, el Perú acordó reanudar los pagos de su deuda con los acreedores de Londres. [PAUSA 0,5s] Y con el dinero del guano también podía atender a quienes le cobraban dentro del país: la deuda interna. [PAUSA 0,6s] Por eso el guano les puso precio a esos reclamos viejos. [PAUSA 1,5s] <!-- respiro de montaje +4 s: los folios pasan de gris a ocre, uno por uno -->

<!-- {tono: explicativo, paso a paso | etiquetas: [calm]} -->
En mil ochocientos cincuenta, el gobierno de Ramón Castilla dictó una ley para ordenar la deuda interna. [PAUSA 0,5s] El dueño de un reclamo presentaba sus documentos en una carpeta, el expediente, y el gobierno decidía qué suma le reconocía. [PAUSA 0,5s] A esa operación se le llamó consolidación. [PAUSA 1s] <!-- respiro de montaje +3,5 s: ley, carpeta y la tiza de «consolidar», juntas -->

<!-- {tono: explicativo, una sola idea | etiquetas: [calm]} -->
Cada reclamo tenía un plazo oficial para aprobarse. [PAUSA 1s] <!-- respiro de montaje +2 s: el reloj se queda sobre la carpeta -->

<!-- {tono: cercano, con una chispa en Midas | etiquetas: [calm]} -->
Si el gobierno aprobaba el reclamo, entregaba un vale: un papel en el que el Estado se comprometía a pagar esa suma, con intereses. [PAUSA 0,5s] No era plata en la mano, pero se podía vender. [PAUSA 0,6s] El historiador Alfonso Quiroz cuenta esta historia en su libro sobre la corrupción en el Perú. [PAUSA 0,4s] Al cambio del reclamo en vale lo llama el toque de Midas de la consolidación. [PAUSA 1,2s] <!-- respiro de montaje +4 s: reclamo, expediente y vale en una carpeta; la tiza de Midas -->

<!-- {tono: sobrio, con distancia crítica | etiquetas: [calm] [serious]} -->
En mil ochocientos cincuenta y uno asumió la presidencia José Rufino Echenique. [PAUSA 0,5s] Según Quiroz, había gastado en la elección mucho más de lo que podía ganar en el cargo. [PAUSA 0,5s] Y según el diplomático estadounidense Randolph Clay, los comerciantes que vendían el guano buscaban asegurarse la influencia del nuevo presidente con préstamos personales. [PAUSA 1,2s] <!-- respiro de montaje +3,5 s: la flecha de dinero de las casas del guano a Echenique, quieta -->

<!-- {tono: cierre de escena, quieto | etiquetas: [calm] [slowly]} -->
Así, con el guano y la ley, unos reclamos dormidos se volvieron cobrables. [PAUSA 1,5s] <!-- respiro de montaje +4,5 s: el corcho con lo que clavó la escena -->

**Voz v5 → v6:** entra el guano en el gancho (la ESC 1 lo explica ya sin presentarlo desde cero), se aclara que el guano era del Estado y que el arreglo de 1849 es con Londres (Escribano #2, #5; Q pp. 166–168). «Reclamo» y «libro» con un solo sentido: «el reclamo» es el papel; «el libro» es siempre el de Quiroz. «Los vales» se definen antes de usarlos. Sale la frase «Lo que no valía nada se volvía un papel con precio» (repetía la bisagra, G7). El cierre de la escena queda en lo que se mostró: reclamos cobrables; la carga sobre el presidente la lleva el párrafo de Echenique y Clay, con «según» en cada afirmación (cotejo C2). Se conserva el toque de Midas y la bisagra aprobada por Gerson.

**Aire (v7):** +33 s; la voz queda en ≈ 79 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +10 s: el barco de Chincha (2,5), los folios que cambian de color con la bisagra (2,5), el reloj sobre la carpeta (1), la carpeta reclamo → expediente → vale con la tiza de Midas (2) y el corcho al cierre (2). Es la escena más larga y la más cargada de conceptos: el aire es donde se asientan.

**Piezas y anclas** (lo que no está aquí, como en la v4):

| Al oír | Pieza | Fuente |
|---|---|---|
| «no era un préstamo nuevo» | La cámara entra, `pesado`, en la pila de 1852 del gancho, que se vuelve la Mesa | — |
| «deudas de la guerra de independencia» | Ficha de contexto `GUERRA DE INDEPENDENCIA · EXPROPIACIONES Y PRÉSTAMOS FORZOSOS` | Q, p. 169 |
| «Imagina que» | El ganado sale del cuadro; queda un papel `RECLAMO`, rotulado `EJEMPLO` | Bonilla, pp. 20–21 |
| «casi no valieron nada» | Recorte de billete gastado, `BILLETES «EXTREMADAMENTE DEPRECIADOS» · Q, P. 169` | Q, p. 169 |
| «las islas de Chincha» | Mapa Pisco–Chincha; ficha `ISLAS DE CHINCHA · FRENTE A PISCO` | Cancino (fuentes, ESC 1) |
| «muchos brazos» | Pala, carga y traslado al barco; ningún rótulo sobre una figura concreta | Bonilla, pp. 10–11; Méndez |
| «reanudar los pagos de su deuda con los acreedores de Londres.» | Hito `1849 · ARREGLO DE LA DEUDA EXTERNA` | Q, pp. 178–179 |
| «la deuda interna» | En tiza: `DEUDA INTERNA: LA QUE EL ESTADO TENÍA CON GENTE DEL PAÍS` | — |
| «les puso precio» | Los folios pasan de gris a ocre, `solemne` | [INF] Q, pp. 169–170 |
| «para ordenar la deuda interna.» | `16 DE MARZO DE 1850 · LEY DE CONSOLIDACIÓN`; ficha `GOBIERNA RAMÓN CASTILLA (1845–1851)` | Q, p. 170, n. 111; p. 551 |
| «el expediente» | El papel `RECLAMO` entra en una carpeta atada, `EXPEDIENTE` | — |
| «consolidación» | En tiza: `CONSOLIDAR: REVISAR UN RECLAMO VIEJO Y FIJAR CUÁNTO RECONOCE EL ESTADO` | Q, pp. 169–170 |
| «un plazo oficial» | Reloj de bolsillo sobre la carpeta, `PLAZO OFICIAL`; queda en el corcho | Q, p. 171 |
| «un vale» | Vale con `OBLIGACIÓN DEL ESTADO · GANA INTERESES` y `RECREACIÓN`. Las monedas, aparte | Q, pp. 170, 180 |
| «se podía vender» | El vale cambia de mano una vez, `ligero` | Q, p. 170 |
| «Alfonso Quiroz cuenta esta historia» | Medallón `ALFONSO W. QUIROZ (1956–2013) · HISTORIADOR`, arriba del corcho, todo el episodio | Ep. 0 |
| «el toque de Midas» (ahora tras «Al cambio del reclamo en vale») | Tiza: `«EL TOQUE DE MIDAS DE LA CONSOLIDACIÓN» · Q, P. 170` y, debajo, `MIDAS: EL REY DEL MITO QUE VOLVÍA ORO TODO LO QUE TOCABA` | Q, p. 170 |
| «asumió la presidencia José Rufino Echenique.» | Ficha de la foto del gancho: `JOSÉ RUFINO ECHENIQUE · PRESIDENTE · 1851–1855` | Q, p. 551 |
| «según el diplomático estadounidense Randolph Clay» | Silueta de Clay (testigo); recorte de levita y chistera, `CASAS DEL GUANO · VENDEN EL GUANO Y ADELANTAN DINERO`; flecha de dinero de esas casas a Echenique, `PRÉSTAMOS PERSONALES`; cita en el carril: `«ASEGURAR LA INFLUENCIA DEL NUEVO PRESIDENTE MEDIANTE PRÉSTAMOS PERSONALES» · CLAY, 8 DE FEBRERO DE 1851, SEGÚN Q, P. 168` | Q, p. 168, n. 108 |

El riel pone la carta de Clay (8 de febrero de 1851) **antes** de la toma de mando (abril de 1851), aunque la voz diga primero la asunción (matiz de la auditoría, §2.1). La voz no fecha la carta: dice «el nuevo presidente», como Clay.

**Sonido:** papel seco en los folios; mar y aves en Chincha (en espera de grabación); pala y sacos en el respiro del barco; un tic de reloj, uno solo, en «plazo oficial»; papel cuando el vale cambia de mano.

**Fuente:** Q, p. 169: los dos tipos de deuda; la interna «en general, no había sido reconocida, o había sido garantizada con billetes gubernamentales extremadamente depreciados»; créditos de fines de la colonia. Prólogo de Cueto, pp. 17–18. Bonilla, pp. 20–21 (bienes tomados para las tropas) y prólogo, pp. 10–11. Méndez (1987), pp. 45–46. Cancino (1950). Q, pp. 164–168: consignación, comisiones, adelantos. Q, pp. 178–179 y Vizcarra (2011): arreglo de 1849. Q, p. 170 y n. 111: ley del 16 de marzo de 1850; «toque de Midas de la consolidación»; reclamos que «prácticamente carecían de valor». Q, p. 171: «el plazo oficial para su aprobación». Q, p. 180 y mensaje de Castilla de 1851: intereses. Q, p. 168, n. 108: gasto en la elección; Clay («asegurar la influencia del nuevo presidente mediante préstamos personales»). [INF] «Por eso el guano les puso precio a esos reclamos viejos» junta Q, pp. 169 y 170, como en la v3. «Expediente» y «vale» se definen con palabras nuestras. Clay con nombre de pila: ver `fuentes.md`, «Añadidos de la v5». Detalle en [`fuentes.md`](fuentes.md#bloque-a-v4), Escena 1.

---

## ESC 2 — Los dos huecos de la ley

Cierra la sección I. Enseña el mecanismo y le pone nombre.

**Cambio:** de «pagar las deudas es una buena idea» a «una buena idea con dos huecos, y lo que entró por ellos tiene un nombre: corrupción».
**Intensidad:** 2.
**Datos nuevos en la voz:** ninguna cifra ni nombre propio nuevo; dos términos (especulador, corrupción).

**VO:**
<!-- {tono: reconoce lo bueno, sin ironía | etiquetas: [calm]} -->
La idea de la consolidación era buena, y Quiroz lo reconoce. [PAUSA 0,5s] Un Estado que paga lo que debe recupera la confianza de quienes podrían prestarle: eso es el crédito público. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: el circuito préstamo → pago → confianza, cerrado -->

<!-- {tono: el giro, sin alarma | etiquetas: [calm] [serious]} -->
Pero la ley dejó dos huecos. [PAUSA 0,4s] El primero: no fijaba reglas claras para reconocer reclamos mal sustentados. [PAUSA 0,4s] El segundo: no precisaba los criterios para traspasarlos de una persona a otra. [PAUSA 1s] <!-- respiro de montaje +3 s: las dos llaves sobre la ley -->

<!-- {tono: explicativo, concreto | etiquetas: [calm]} -->
Por esos huecos entró el especulador, alguien que compra barato pensando en cobrar caro. [PAUSA 0,4s] Si el reclamo era el tuyo, el del ganado, el especulador te lo compraba por muy poco. [PAUSA 0,5s] Después conseguía que el Estado lo reconociera por una suma muchas veces mayor. [PAUSA 1s] <!-- respiro de montaje +2,5 s: el primer dueño con su plata chica; el sello grande, al otro lado -->

<!-- {tono: explicativo, seco en «a cambio de una parte» | etiquetas: [calm]} -->
Algunos capitalistas movían los expedientes y cobraban comisiones, y ciertos funcionarios prometían un reconocimiento privilegiado a cambio de una parte del negocio. [PAUSA 0,5s] También se falsificaron documentos y firmas, y se sobornó a empleados públicos. [PAUSA 1s] <!-- respiro de montaje +2,5 s: firmas y sobornos clavados junto a la ley -->

<!-- {tono: recapitula, nítido | etiquetas: [calm]} -->
Así, un reclamo podía pasar por cuatro manos. [PAUSA 0,5s] Alguien lo vendía barato, otro lo compraba, un tercero movía el expediente y un funcionario lo aprobaba. [PAUSA 1,5s] <!-- respiro de montaje +3,5 s: el circuito de las cuatro manos completo; la carpeta atada del gancho cae como cuarta mano y el sello APROBADO la cierra -->

<!-- {tono: grave, define | etiquetas: [calm] [serious]} -->
Para Quiroz, eso tiene un nombre: corrupción. [PAUSA 0,5s] Es el mal uso del poder público por camarillas de funcionarios que se ponen de acuerdo con intereses privados. [PAUSA 1,2s] <!-- respiro de montaje +3 s: la definición en la pizarra, quieta -->

<!-- {tono: cierre de sección, firme | etiquetas: [calm] [slowly]} -->
Entonces, el guano les puso precio a los reclamos viejos, y por los huecos de la ley se metieron quienes sabían cobrarlos. [PAUSA 1,5s] <!-- respiro de montaje +3 s: el corcho de la sección I -->

**Voz v5 → v6:** «Algunos capitalistas… ciertos funcionarios» sin generalizar (cotejo C3); la definición de corrupción es la de Q p. 38, sin la frase de cierre. Salen «Para eso hacía falta ayuda» y «contra el desarrollo del país» (recorte de duración, sin pérdida de dato). «Cuatro manos» se queda como recapitulación visual: no se dice que cada reclamo pasara por las cuatro, solo que *podía* pasar.

**Aire (v7):** +20 s; la voz queda en ≈ 79 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +6,5 s: las dos llaves (1,5), las cuatro manos completas (3) y el corcho de la sección (2).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «el crédito público» | Circuito `PRÉSTAMO → PAGO → CONFIANZA`; al pie, `«UN FUNDAMENTO IMPORTANTE DEL CRÉDITO PÚBLICO MODERNO EN EL PERÚ» · Q, P. 169` | Q, p. 169 |
| «Pero la ley dejó dos huecos» | Vuelve la ley de 1850; dos llaves: `SIN REGLA CLARA: DEUDAS MAL SUSTENTADAS` y `SIN REGLA CLARA: TRASPASO` | Q, p. 170 |
| «el especulador» | Tiza: `ESPECULADOR: COMPRA BARATO PARA COBRAR CARO` | Q, p. 170 |
| «por muy poco» | La plata de la venta queda junto al primer dueño; solo la carpeta pasa al comprador | Q, p. 170 |
| «muchas veces mayor» | El sello de la carpeta crece; el primer dueño sigue al lado de su plata chica | Q, pp. 170–171 |
| «cuatro manos» | Fichas `VENDE BARATO`, `COMPRA`, `MUEVE EL EXPEDIENTE`, `APRUEBA`, una por palabra; rótulo `EJEMPLO DE RECORRIDO` | reconstrucción sobre Q, pp. 170–171 |
| «corrupción» | Pizarra: `CORRUPCIÓN: FUNCIONARIOS COLUDIDOS CON INTERESES PRIVADOS · Q, P. 38` | Q, p. 38 |

**Sonido:** un roce distinto en cada traspaso; el último papel queda quieto con la definición.

**Fuente:** Q, p. 169: «La consolidación de la deuda interna fue, pues, un fundamento importante del crédito público moderno en el Perú». Q, p. 170: los dos vacíos de la ley; «Los especuladores compraron documentos de reclamo o deuda a muy bajo precio y negociaron luego su reconocimiento a un valor muchas veces mayor»; funcionarios que prometían un «reconocimiento privilegiado a cambio de participaciones y comisiones ilegales»; capitalistas y comisiones. Q, p. 171: «Se falsificaron documentos y firmas, y se sobornó a los empleados»; los reclamantes originales obtuvieron sumas bastante menores (sostiene la imagen del primer dueño). Q, p. 38: definición de corrupción («mal uso del poder político-burocrático por parte de camarillas de funcionarios, coludidos con mezquinos intereses privados…»). «Especulador» se define con palabras nuestras.

---

## ESC 3 — El expediente de Novoa

Abre la sección II y paga el gancho: el reclamo del comienzo, ahora con nombres y cifra. El dato más fuerte del episodio y el único silencio. El acta de Novoa es el ancla: se llena con la voz y se sella `CONTINÚA`.

**Cambio:** de «así funcionaba» a «así se aprobó un reclamo que el presidente había dado por vencido, y lo que la reclamante recibió fue una parte chica».
**Intensidad:** 5.
**Datos nuevos en la voz:** Novoa, quinientas personas, 1854, Elías, 500 000–600 000, 948 500, Torrico, agosto de 1853, 180 000 (9 en ≈ 2 min 5 s de escena: 4,3 por minuto).

**VO:**
<!-- {tono: retoma el caso, atento | etiquetas: [calm] [serious]} -->
Aquel reclamo fuera de plazo era el de Ignacia Novoa de Arredondo. [PAUSA 0,6s] En mil ochocientos cincuenta y dos, ella reclamaba por una hacienda expropiada. [PAUSA 1s] <!-- respiro de montaje +3 s: Novoa junto a la hacienda; el acta vacía -->

<!-- {tono: bajo, sin adjetivos, sin subrayar | etiquetas: [calm] [serious]} -->
Entre los bienes de la hacienda, ella incluía a quinientas personas esclavizadas. [PAUSA 0,5s] En el Perú la esclavitud todavía era legal, y se abolió recién en mil ochocientos cincuenta y cuatro. [PAUSA 1,5s] <!-- respiro de montaje +3 s: el renglón de las quinientas personas, solo -->

<!-- {tono: explicativo | etiquetas: [calm] [serious]} -->
El intermediario era Domingo Elías, uno de los capitalistas más importantes del país. [PAUSA 0,4s] Manejaba asuntos de Novoa a cambio de una comisión, un acuerdo que Quiroz considera legítimo. [PAUSA 0,5s] Pidió que el gobierno reconociera entre quinientos mil y seiscientos mil pesos. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: la línea en soles de hoy, con su nota -->

<!-- {tono: contenido; la cifra, más baja, no más alta | etiquetas: [calm] [slowly] [serious]} -->
Echenique le dijo en persona a Elías que ese reclamo no había cumplido el plazo oficial. [PAUSA 1,2s] Días después, el gobierno aprobó el expediente [PAUSA 0,8s] por novecientos cuarenta y ocho mil quinientos pesos en vales. [SILENCIO 2s]

<!-- {tono: sobrio, sigue la pista | etiquetas: [calm] [thoughtful]} -->
Eso era entre una vez y media y casi el doble de lo que había pedido Elías. [PAUSA 0,8s] ¿Qué pasó entre el no y el sí? [PAUSA 0,5s] Participó el general Juan Crisóstomo Torrico, un ministro en quien Echenique confiaba. [PAUSA 0,4s] Torrico le aseguró a Novoa que el reclamo solo se aprobaría si él intervenía. [PAUSA 1,2s] <!-- respiro de montaje +3 s: la flecha de favor de Torrico a la carpeta, quieta -->

<!-- {tono: explicativo, la fuente | etiquetas: [calm] [serious]} -->
Lo sabemos por Elías, que en agosto de mil ochocientos cincuenta y tres publicó dos cartas a Echenique. [PAUSA 0,4s] En la segunda contó el caso de Novoa. [PAUSA 1,2s] <!-- respiro de montaje +3 s: el periódico de 1853 junto al acta -->

<!-- {tono: bajo, sin énfasis | etiquetas: [calm] [slowly] [serious]} -->
¿Y cuánto le llegó a Novoa? [PAUSA 0,5s] Según Quiroz, ella probablemente recibió alrededor de ciento ochenta mil pesos, también en vales. [PAUSA 1,5s] <!-- respiro de montaje +3 s: pedido, aprobado y recibido en la misma mesa -->

<!-- {tono: cierre seco | etiquetas: [calm] [serious]} -->
El libro no dice adónde fue cada peso de la diferencia entre lo aprobado y lo que recibió Novoa. [PAUSA 0,4s] Sí dice que el gobierno no hizo nada para llevar a juicio a los involucrados en la trama que denunció Elías. [PAUSA 1,5s] <!-- respiro de montaje +3,5 s: sello CONTINÚA sobre el acta -->

**Voz v5 → v6:** el reclamo de Novoa se llama «fuera de plazo» y «expediente» siempre igual (G2). La cifra en pesos va sola y la equivalencia en soles de hoy (≈ 46–65 millones, por sueldos, cálculo nuestro) va en el respiro posterior (decisión de Gerson). Sale «una vez y media» como cifra aislada: ahora «de una vez y media a casi el doble», con las dos bases dichas. Salen la frase de los treinta y dos años y «de cada cinco pesos…» (recorte; el cociente 19 % queda como pieza en pantalla marcada «cálculo nuestro»). «Probablemente recibió» conserva la cautela de Q (C4). Se dice que el libro no cuenta adónde fue cada peso de la diferencia (C1). Etiquetas: `[serious]` solo en los párrafos del caso; la cifra baja, no sube.

**Aire (v7):** +21 s; la voz queda en ≈ 80 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +6,5 s, además del silencio de 2 s que ya está en la toma.

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Aquel reclamo fuera de plazo» | Vuelve la carpeta del gancho con su sello `APROBADO` y el hueco de la cifra | — |
| «ella reclamaba por una hacienda expropiada» | Silueta de Novoa junto a la hacienda; acta de Novoa, vacía | Q, p. 171, n. 112 |
| «quinientas personas esclavizadas» | Renglón aparte, sin montos cerca: `500 PERSONAS ESCLAVIZADAS` | Q, p. 171 |
| «se abolió recién en mil ochocientos cincuenta y cuatro» | `3 DE DICIEMBRE DE 1854 · HUANCAYO · SE ABOLE LA ESCLAVITUD` | Q, p. 181; decreto |
| «El intermediario era Domingo Elías» | La silueta del gancho recibe nombre y **medallón sin banda** (decisión de Gerson, 11 dic.: que no se lea como presidente): `DOMINGO ELÍAS · CAPITALISTA` | Q, p. 171 |
| «entre quinientos mil y seiscientos mil» | `PEDIDO · 500 000–600 000 PESOS` y, al pie, `≈ 46–65 MILLONES DE SOLES DE HOY*` y la nota `* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO` **a 18 px** (excepción a P12 aceptada por Gerson, 11 dic.), en el respiro posterior a la cifra en pesos, no junto a ella | Q, p. 171; fuentes, conversión |
| «a cambio de una comisión» | `COMISIÓN ESPERADA · 200 000` junto a Elías | Q, p. 171 |
| «no había cumplido el plazo oficial» | La ficha `FUERA DE PLAZO` del gancho vuelve entre Echenique y Elías | Q, p. 171 |
| «el gobierno aprobó el expediente» | El sello `APROBADO` del gancho | Q, p. 171 |
| «novecientos cuarenta y ocho mil quinientos» | La cifra llena el hueco del sello: `948 500 PESOS EN VALES`; queda sola durante el silencio | Q, p. 171 |
| «una vez y media» | `1,58 VECES 600 000 · 1,90 VECES 500 000 · CÁLCULO NUESTRO` | cálculo |
| «Juan Crisóstomo Torrico» | Foto y ficha `MINISTRO DE GUERRA`; flecha de favor hacia la carpeta | Q, pp. 171 y 174 |
| «publicó dos cartas a Echenique» | El periódico; `AGOSTO DE 1853 · EL COMERCIO · RECREACIÓN` | Q, p. 172, n. 114 |
| «En la segunda contó el caso de Novoa.» | `CARTA DEL 16 DE AGOSTO DE 1853` | Q, n. 112 |
| «probablemente recibió alrededor de ciento ochenta mil pesos» | Tercer papel, de otra forma: `NOVOA · PROBABLEMENTE ≈ 180 000 EN VALES` | Q, n. 113 |
| «no hizo nada para llevar a juicio» | Sello `CONTINÚA` sobre el acta de Novoa | Q, p. 172, n. 115 |

**Sonido:** al asentarse el vale de 948 500 cesa también la música; el papel de la carta rompe el silencio. La cámara se abre al final para releer los tres importes.

**Fuente:** Q, p. 171 y nn. 112–113: todo el caso. Echenique «personalmente le comunicó a Elías» que el reclamo no cumplía el «plazo oficial para su aprobación»; el reclamo se aprobó por 948 500 pesos en vales «gracias a la participación directa de Torrico», que le aseguró a Novoa que «solamente podría ser aprobado con su intervención»; Novoa «probablemente recibió alrededor de 180.000 pesos en vales». Q, p. 172 y nn. 114–115: las dos cartas de agosto de 1853; «el gobierno no hizo nada para procesar a los involucrados» en esa trama. Q, p. 181 y decreto de Huancayo: la abolición. Cálculos nuestros: 948 500 ÷ 600 000 = 1,58; ÷ 500 000 = 1,90; 180 000 ÷ 948 500 = 0,19 («menos de uno de cada cinco»). La conversión a soles, en `fuentes.md`.

---

## ESC 4 — «Me los firmara de preferencia»

Responde «¿quiénes más?» con las cartas de La Fuente, un coronel, el suegro y el grabado de Torrico. Cierra la sección II. Para bajar de 6 datos nuevos por minuto, salen de la voz los 98 000, Carrión y Albertini, Rivas y Saco, los 82 500 y los 731 200 de Coz: quedan en la pantalla.

**Cambio:** de «un caso» a «una forma de trabajar, del mariscal al suegro del presidente».
**Intensidad:** 3.
**Datos nuevos en la voz:** La Fuente, 1831, Mendiburu, enero de 1852, junio, cuarenta mil y pico, Tristán, 124 000, 1855 (8 en ≈ 2 min de escena: **4 por minuto**; la v4 tenía unos 19 en 2:32, ≈ 7,5).

**VO:**
<!-- {tono: narrativo, entra otro personaje | etiquetas: [calm]} -->
El de Novoa no fue el único expediente con favores. [PAUSA 0,5s] Unas cartas muestran a uno de los que pedían favores: el mariscal Antonio Gutiérrez de la Fuente. [PAUSA 0,6s] En mil ochocientos treinta y uno había dejado la vicepresidencia, acusado de conspiración y de apropiarse de fondos públicos. [PAUSA 1s] <!-- respiro de montaje +2 s: el acta de La Fuente con la acusación de 1831 -->

<!-- {tono: narrativo, la carta se lee con calma | etiquetas: [calm]} -->
Años después, La Fuente regresó al gobierno. [PAUSA 0,4s] En enero de mil ochocientos cincuenta y dos le escribió al ministro de Hacienda, Manuel de Mendiburu. [PAUSA 0,5s] Mendiburu tenía pendientes de firma unos vales que, según la carta, eran de otros dos hombres. [PAUSA 0,5s] La Fuente le pedía un favor: «me los firmara de preferencia». [PAUSA 1,2s] <!-- respiro de montaje +2 s: la carta de enero, el fragmento subrayado -->

<!-- {tono: igual de plano que la carta de enero; que el contraste lo haga el texto | etiquetas: [calm]} -->
En junio le escribió otra vez. [PAUSA 0,4s] Se refería a lo que quedaba de un expediente, que había salido con la firma de uno de aquellos dos hombres. [PAUSA 0,5s] Y fue directo: [PAUSA 1s] «Estos cuarenta mil y pico de pesos me pertenecen a mí exclusivamente». [PAUSA 1s] <!-- respiro de montaje +2 s: la carta de junio, la frase iluminada -->

<!-- {tono: el sentido, quieto | etiquetas: [calm] [slowly]} -->
Quiroz cita estas cartas al contar que La Fuente tomó parte en que se reconocieran, con trato favorable, expedientes que él auspiciaba. [PAUSA 0,6s] En enero decía que unos vales eran de otros; en junio reclamaba como suyo el resto de ese expediente. [PAUSA 1,5s] <!-- respiro de montaje +3 s: las dos cartas lado a lado -->

<!-- {tono: dato seco, sin guiño | etiquetas: [calm]} -->
La familia del presidente no quedó fuera. [PAUSA 0,3s] Su suegro, Pío Tristán, se vio de pronto en tratos de la consolidación que le rindieron ciento veinticuatro mil pesos en vales. [PAUSA 1,2s] <!-- respiro de montaje +2 s: el medallón de Tristán con su cifra -->

<!-- {tono: narrativo, deja mirar el grabado | etiquetas: [calm]} -->
En mil ochocientos cincuenta y cinco, un grabado de Lima retrató a Torrico en una carroza tirada por gallinazos. [PAUSA 0,4s] <!-- respiro de montaje +6 s, sin voz: la cámara recorre la fila de gallinazos hasta el cigarro (el único tramo sin voz del episodio, a propósito) -->

<!-- {tono: narrativo, la voz entra cuando la cámara llega al cigarro | etiquetas: [calm]} -->
Torrico va fumando un cigarro carísimo que, según Quiroz, representa los millones de pesos repartidos por tramas corruptas de la consolidación. [PAUSA 1,2s] <!-- respiro de montaje +3 s: vuelta al grabado entero -->

<!-- {tono: cierre de sección, firme | etiquetas: [calm] [slowly]} -->
Entonces, el caso de Novoa era la manera de trabajar de una red, del mariscal al suegro del presidente. [PAUSA 1,5s] <!-- respiro de montaje +2,5 s: el corcho de la sección II, con la ficha de Coz (n.º 8) -->

**Voz v5 → v6:** el párrafo de Coz sale de la voz y de la pantalla (recorte; los 731 200 de Coz quedan en la fuente); «peculado» sale de la voz, que dice «apropiarse de fondos públicos». Las dos cartas se leen con el mismo tono plano. La frase «En enero, los vales eran de otros… en junio, aquel resto era suyo» pasa a: «En enero decía que unos vales eran de otros; en junio reclamaba como suyo el resto de ese expediente», con la frase de Q n. 121 antes (cotejo C8: el libro no dice que sea el mismo expediente de enero). El grabado de Torrico se parte en dos y entre ambas mitades van ≈ 6 s de respiro sin voz (Dirección H8). Pío Tristán sin comparar con Echenique (Mairena H6 descartada: la n. 126 dice que Echenique era sospechoso de hasta dos millones por vías indirectas; el contraste insinuaría lo contrario; queda como pieza **[Gerson]**).

**Aire (v7):** +22,5 s; la voz queda en ≈ 79 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +14 s: las dos cartas con los 82 500 (3), el grabado (6 sin voz + 3 de vuelta al grabado entero) y el corcho de la sección (2). En el respiro de las cartas, el cuervo nos quita el lápiz (segundo escalón, como en la v4).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Antonio Gutiérrez de la Fuente» | Su ficha de mariscal, que viene del Ep. 2 | Q, p. 174 |
| «acusado de conspiración y de apropiarse de fondos públicos.» | `ABRIL DE 1831 · ACUSACIÓN`; pizarra `PECULADO: APROPIARSE DE LOS FONDOS PÚBLICOS QUE UNO ADMINISTRA` (la palabra solo en pantalla) | Q, p. 153, n. 66; DLE |
| «Años después, La Fuente regresó al gobierno» | Renglón nuevo en su acta | Q, pp. 158 y 174 |
| «le escribió al ministro de Hacienda, Manuel de Mendiburu.» | `LIMA · 7 DE ENERO DE 1852`; ficha de Mendiburu | Q, p. 174, n. 121 |
| «eran de otros dos hombres» | Vales `98 000 PESOS · JUAN DE DIOS CARRIÓN · MAXIMILIANO ALBERTINI`, `RECREACIÓN` | Q, n. 121 |
| «me los firmara de preferencia» | Se subraya solo ese fragmento de la carta; debajo, `U.: USTED` si se muestra más texto | Q, p. 174, n. 121 |
| «En junio le escribió otra vez» | `LIMA · 3 DE JUNIO DE 1852` | Q, p. 175, n. 121 |
| «uno de aquellos dos hombres» | Se enciende el nombre de Carrión en el vale de enero | Q, n. 121 |
| «me pertenecen a mí exclusivamente» | La frase se ilumina en la carta; `RECREACIÓN · Q, N. 121` | Q, n. 121 |
| «En enero decía que unos vales eran de otros» | Las dos cartas lado a lado; en el respiro, ficha aparte `LA FUENTE · 82 500 PESOS EN VALES · REGISTRO OFICIAL` | Q, n. 121 |
| «Pío Tristán» | Medallón; flecha `SOBRINO` desde Saco; `124 000 PESOS EN VALES` | Q, p. 175 |
| (sin voz) en el respiro tras «del mariscal al suegro del presidente» | Ficha en el corcho de la sección II, sin voz: `CORONEL FELIPE COZ · 731 200 PESOS EN VALES · N.º 5 DE LA LISTA DE QUIROZ · Q, N. 122`, en tinta (decisión n.º 4). Entra sola, al armarse el corcho, para no sumar dos rótulos nuevos a la vez; con la hoja llena, pasa a otra hoja del corcho (n.º 1). Decisión n.º 8, Gerson, 11 dic. | Q, p. 175, n. 122 |
| «un grabado de Lima retrató a Torrico en una carroza» | Fig. 3 de Quiroz; pie `CÁNDIDO · ADEFESIOS · LIMA, 1855 · BNP`; la cámara va de los gallinazos al cigarro | Q, p. 159 |

Las cadenas y los lentes por monto siguen la tabla D5 de la v3 (Coz nivel 3; Tristán, La Fuente y Torrico nivel 2; Rivas, Saco y Echenique nivel 1).

**Sonido:** pluma y roce de las dos hojas; al pasar al grabado, el papel queda quieto.

**Fuente:** Q, p. 153 y n. 66: abril de 1831, «conspiración y peculado». DLE, «peculado». Q, pp. 158 y 174: sus cargos después. Q, pp. 174–175, n. 121: las dos cartas, citadas tal como están («me los firmara de preferencia»; «Estos 40 mil y pico de pesos me pertenecen a mí exclusivamente»); 82 500 oficiales. Q, p. 175 y n. 122: los coroneles bajo la influencia de Echenique, La Fuente «y sobre todo Torrico»; Coz, 731 200, número 5 de la lista. Q, p. 175: Tristán «repentinamente se vio involucrado en tratos de la consolidación que le rindieron 124.000 pesos en vales». Q, p. 159, fig. 3: Torrico «fumando un carísimo cigarro que representa los millones de pesos distribuidos por tramas corruptas de la consolidación».

---

## ESC 5 — La cuenta y los consolidados

Abre la sección III. Recoge los plazos y la cuenta del gancho, presenta la palabra del episodio y **dice la respuesta** a la pregunta del comienzo.

**Cambio:** de «algunos casos» a «la deuda creció casi cinco veces con una carrera final contra el reloj, y la red recibió su nombre y su cabecilla».
**Intensidad:** 4.
**Datos nuevos en la voz:** junio y octubre de 1852, dieciséis de cada cien, *los consolidados*, veintitrés mil cien (4 en ≈ 1 min 41 s de escena).

**VO:**
<!-- {tono: tenso sin acelerar | etiquetas: [calm] [serious]} -->
Hubo dos plazos para aprobar reclamos en mil ochocientos cincuenta y dos: uno en junio y otro en octubre. [PAUSA 0,5s] En los meses previos a esos plazos se procesaron los expedientes más fraudulentos. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: los expedientes apilados ante junio y octubre -->

<!-- {tono: sobrio, la cifra del comienzo | etiquetas: [calm] [slowly]} -->
La deuda interna reconocida pasó de cinco a veinticuatro millones de pesos en vales. [PAUSA 1s] <!-- respiro de montaje +2,5 s: la pila de 1851 crece hasta la de 1852, a la misma escala -->

<!-- {tono: explicativo, con respeto por el trabajo de archivo | etiquetas: [calm] [thoughtful]} -->
Para ver adónde fueron esos vales, Quiroz los siguió en los documentos de la consolidación y en los registros de los notarios. [PAUSA 0,6s] De esos veinticuatro millones, aproximadamente dieciséis de cada cien pesos fueron directamente a funcionarios corruptos y a sus secuaces. [PAUSA 1,5s] <!-- respiro de montaje +3 s: la regla de cien casillas, dieciséis encendidas en tinta, con el rojo solo en el filete -->

<!-- {tono: la palabra del episodio, despacio | etiquetas: [calm] [slowly]} -->
La red de corrupción de la consolidación conectó a varias docenas de personas. [PAUSA 0,6s] En su tiempo había una palabra para señalar a los vinculados con la corrupción o el robo político. [PAUSA 0,8s] Con ella se conoció a esta red: los consolidados. [PAUSA 1,5s] <!-- respiro de montaje +3,5 s: la palabra del episodio, quieta, a pantalla completa; debajo, en tiza, su sentido de época -->

<!-- {tono: serio, con el dedo en el dato | etiquetas: [calm] [serious]} -->
En el pie del grabado de su libro, Quiroz llama a Torrico «Cabecilla de los consolidados». [PAUSA 0,5s] Oficialmente recibió veintitrés mil cien pesos en vales, pero tuvo una participación mucho mayor en el reconocimiento de los expedientes más importantes. [PAUSA 1,2s] <!-- respiro de montaje +3,5 s: el acta de Torrico con su CONTINÚA -->

<!-- {tono: la respuesta, firme y en calma | etiquetas: [calm] [slowly] [serious]} -->
Así se infló la deuda. [PAUSA 0,6s] Los especuladores, con ayuda de capitalistas y funcionarios, consiguieron que el Estado reconociera reclamos viejos por sumas muy superiores a lo que habían costado. [PAUSA 1,5s] <!-- respiro de montaje +3 s: pila de 24, regla de 16 y acta de Torrico juntas -->

**Voz v5 → v6:** «Hubo dos plazos» en singular de época y sin «hubo dos fechas límite»; la palabra *consolidados* se dice como la usa Q p. 174, sin «venía de la consolidación» [INF] ni «terminó señalando»; «los dieciséis de cada cien» con su base. Sale «La deuda creció casi cinco veces…» de la respuesta (la cuenta ya está en pantalla y en la ESC 0).

**Aire (v7):** +18 s; la voz queda en ≈ 79 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +7 s: la regla de cien (2,5), la palabra del episodio (2,5, además de la pausa de 1,5 de la toma) y la imagen que junta la respuesta (2).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Hubo dos plazos para aprobar reclamos» | Riel de 1852; vuelve el reloj de bolsillo | Q, p. 170 |
| «uno en junio» | `JUNIO DE 1852 · PLAZO` | Q, p. 170 |
| «otro en octubre» | `OCTUBRE DE 1852 · PLAZO`; los expedientes se apilan antes de cada uno | Q, p. 170 |
| «La deuda reconocida pasó de cinco» | Vuelve la pila de 1851, misma escala | Q, p. 170 |
| «a veinticuatro millones de pesos en vales.» | Vuelve la pila de 1852 | Q, pp. 170, 172 |
| «Quiroz los siguió en los documentos» | Su medallón brilla; dos recortes: `DOCUMENTACIÓN DE LA CONSOLIDACIÓN` y `REGISTROS NOTARIALES` | Q, p. 172; UP 2020, pp. 124–125 |
| «aproximadamente dieciséis de cada cien pesos» | Regla de cien casillas sobre los 24 millones; se encienden 16, **en tinta, con el rojo solo en el filete** (decisión de Gerson, 11 dic.). Aparte, en otra regla: `MÁS DEL 30 % · POR COMISIONES ILEGALES · MISMA BASE · NO SE SUMAN` | Q, p. 172, n. 116 |
| «los consolidados» | Palabra del episodio a pantalla completa, quieta durante la pausa y el respiro (≈ 5 s), con `Q, P. 174` al pie | Q, p. 174, n. 119 |
| «Quiroz llama a Torrico «Cabecilla de los consolidados»» | Vuelve el grabado; se lee el fragmento del pie | Q, p. 159, fig. 3 |
| «veintitrés mil cien» | Acta de Torrico: `23 100 PESOS EN VALES · REGISTRO OFICIAL` | Q, n. 120 |
| «una participación mucho mayor» | `PERO: «UNA PARTICIPACIÓN MUCHO MAYOR» · Q, N. 120`; el foco pasa un instante al expediente de Novoa; sello `CONTINÚA` | Q, n. 120; p. 171 |
| «Así se infló la deuda» | La cámara se abre: pila, regla y acta juntas | — |

**Sonido:** el reloj acompaña la carrera hacia cada fecha y se detiene en la cuenta. La música sostiene la palabra del episodio; después se oye pasar una sola hoja.

**Fuente:** Q, p. 170: plazos de junio y octubre; «se procesaron los expedientes más fraudulentos»; de 5 a 24 millones. Q, pp. 172–173 y n. 116: «aproximadamente el 16 por ciento fue directamente a funcionarios venales y sus secuaces»; «más del 30 por ciento se dirigió indirectamente a agentes corruptos a través de comisiones ilegales»; base, los 24 millones en vales. *La deuda defraudada*, UP, 2020, pp. 124–125: registros notariales. Q, p. 174 y n. 119: «varias docenas» de personas; *los consolidados*, «personas vinculadas a la corrupción o robo políticos». Q, p. 159: «Cabecilla de los consolidados». Q, n. 120: 23 100; «una participación mucho mayor en el reconocimiento de los expedientes más importantes». [INF] «La palabra venía de la consolidación»: el parentesco de las dos palabras es evidente; el sentido de la época es de Q, p. 174. «No toda la diferencia fue fraude»: se apoya en que las estimaciones de Quiroz cubren una parte del total (p. 172).

---

## ESC 6 — La defensa de Echenique

Cierra la sección III. El acta de Echenique se llena y lleva `CONTINÚA`. El gato, en el único respiro sin víctimas a la vista.

**Cambio:** de «el presidente decía que había beneficiado a miles de familias» a «los vales dicen lo contrario, y la cuenta de todo su gobierno pesa dos tercios del gasto».
**Intensidad:** 3.
**Datos nuevos en la voz:** 1855, trece mil ochocientos, sesenta y cinco de cada cien (3 en ≈ 1 min 27 s de escena).

**VO:**
<!-- {tono: sobrio, expone la defensa sin burla | etiquetas: [calm]} -->
Pero Echenique lo contó de otra manera. [PAUSA 0,5s] En mil ochocientos cincuenta y cinco publicó su defensa. [PAUSA 0,5s] Según Quiroz, sostenía que miles de familias se habían beneficiado con la consolidación. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: el libro de 1855 abierto en la paráfrasis -->

<!-- {tono: seco, contenido; sin ironía añadida | etiquetas: [calm] [serious]} -->
El libro lo llama una cínica pretensión. [PAUSA 0,4s] Y le responde con los vales. [PAUSA 0,5s] Unos años después, casi todos los vales que aún faltaba pagar estaban en manos de unos cuantos comerciantes y especuladores. [PAUSA 0,5s] La mayoría de los dueños originales de los reclamos y los pequeños inversionistas quedaron fuera. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: los vales en el grupo chico; los reclamantes, al otro lado de la mesa -->

<!-- {tono: serio, el contraste sin adjetivos | etiquetas: [calm] [serious]} -->
Echenique juró por escrito que no se había beneficiado personalmente. [PAUSA 0,5s] Oficialmente se le concedieron trece mil ochocientos pesos en vales. [PAUSA 1,2s] <!-- respiro de montaje +3 s: el acta de Echenique; el gato se asombra sobre ocre -->

<!-- {tono: explicativo, la imagen de la grava | etiquetas: [calm] [thoughtful]} -->
La corrupción, dice Quiroz, no aceita la maquinaria del Estado, sino que la traba, como la grava en una máquina. [PAUSA 0,5s] Por eso su cálculo del costo de la corrupción suma lo desviado y lo que el país perdió por esa traba. [PAUSA 1s] <!-- respiro de montaje +2,5 s: el engranaje trabado con grava, quieto -->

<!-- {tono: serio, la cifra despacio | etiquetas: [calm] [slowly]} -->
Ese cálculo es provisional y abarca todo el gobierno de Echenique, no solo la consolidación. [PAUSA 0,4s] El costo estimado equivale a unos sesenta y cinco de cada cien pesos que gastaba el Estado. [PAUSA 1,5s] <!-- respiro de montaje +3 s: las dos barras, 100 y 65, en tinta con el rojo solo en el filete; después, la segunda base (≈ 5 % DEL PBI) solo en pantalla -->

<!-- {tono: explicativo, lo que se perdió | etiquetas: [calm]} -->
Según Quiroz, el país perdió la oportunidad de apoyar su crédito en una deuda pública transparente. [PAUSA 1s] <!-- respiro de montaje +2 s: el circuito del crédito de la ESC 2, ahora roto -->

<!-- {tono: cierre de sección, bajo y firme | etiquetas: [calm] [slowly]} -->
Entonces, la consolidación no repartió la riqueza del guano entre miles de familias: la concentró, y dañó el crédito que debía levantar. [PAUSA 1,5s] <!-- respiro de montaje +3 s: la defensa y el grupo que se quedó con los vales -->

**Voz v5 → v6:** «Una cínica pretensión» queda atribuida al libro. Se agrega una frase sobre el crédito (Q cuadro A.7 y p. 173: «transparente deuda pública») para que el cierre aprobado por Gerson —«la concentró, y dañó el crédito»— tenga sustento en voz. Sale «el presidente y la mayoría de sus ministros encabezaban intereses oscuros» (recorte; sigue en la ficha de Echenique, Q p. 536). El 65 % se dice con su caución: cálculo provisional y de todo el gobierno de Echenique.

**Aire (v7):** +18,5 s; la voz queda en ≈ 79 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +6,5 s: el acta y el gato (2,5), las dos barras (2) y el cierre de la sección (2).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «publicó su defensa» | El libro de 1855; `RECREACIÓN`; `BENEFICIO PARA MILES DE FAMILIAS · PARÁFRASIS DE QUIROZ, P. 173` | Q, p. 173, n. 117 |
| «una cínica pretensión» | Tiza: `«LA CÍNICA PRETENSIÓN DE ECHENIQUE» · Q, P. 173` | Q, p. 173 |
| «Unos años después, casi todos los vales que aún faltaba pagar» | El foco sigue los vales pendientes hacia un grupo chico; los reclamantes, al otro lado de la mesa | Q, p. 173 |
| «trece mil ochocientos» | Acta de Echenique: `13 800 PESOS EN VALES · REGISTRO OFICIAL`; su declaración en ficha aparte; sello `CONTINÚA` | Q, n. 126 |
| «como la grava en una máquina» | Un engranaje se traba con grava | Q, pp. 536–537; p. 40 |
| «abarca todo el gobierno de Echenique» | `CUADRO A.7 · COSTO DE LA CORRUPCIÓN POR GOBIERNO`; barra `GOBIERNO DE ECHENIQUE · 1851–1855` | Q, p. 551 |
| «sesenta y cinco de cada cien» | `GASTO PÚBLICO = 100` y otra barra `65 · COSTO ESTIMADO`, **en tinta, con el rojo solo en el filete** (decisión de Gerson, 11 dic.). En el respiro: `≈ 5 % DEL PBI · MISMO COSTO, OTRA BASE` (**sale**: decisión de Gerson, 11 dic.; regla G5) | Q, p. 551 |

**Sonido:** el sello cae cuando termina la lectura del acta; la grava suena una vez.

**Fuente:** Q, p. 173 y n. 117: defensa de 1855; «la cínica pretensión de Echenique según la cual, a pesar de la inevitable especulación, fueron miles de familias las que se beneficiaron»; vales «casi íntegramente concentrados entre unos cuantos comerciantes y especuladores»; reclamantes originales y pequeños inversionistas excluidos. Q, n. 126: Echenique «juró en sus escritos no haberse beneficiado personalmente»; 13 800. Q, p. 174: Echenique y la mayoría de sus ministros «encabezaban obscuros intereses». Q, pp. 536–537, y p. 40: la grava («…la corrupción actúa, en realidad, como "grava" en la maquinaria de las instituciones del sector público»). Q, pp. 550–551, cuadro A.7, y pp. 553–554: 65 % del gasto, 5,0 % del PBI; costos desviados e indirectos. Q, p. 173: la oportunidad perdida de «una transparente deuda pública». [INF] «dañó el crédito que debía levantar», como en la v3.

---

## ESC 7 — Quién lo contó, y hacia Londres

Sección IV. La tesis va en cuatro frases y arranca de la defensa de Echenique que algunos historiadores repitieron, para que no sea un cambio de tema. El puente al Ep. 4 llega antes del final.

**Cambio:** de «este caso es del siglo XIX» a «este caso lo desenterró Quiroz, y los vales todavía iban a viajar».
**Intensidad:** 2.
**Datos nuevos en la voz:** 1980, 1987, septiembre de 1852, Murrieta, 1853 (5 en ≈ 1 min 26 s de escena).

<!-- bucle: ¿qué iba a hacer Mendiburu en Londres con los vales? Se responde en el Ep. 4. -->

**VO:**
<!-- {tono: narrativo, entra el historiador; más cálido | etiquetas: [calm] [thoughtful]} -->
Algunos historiadores repitieron después la defensa de Echenique. [PAUSA 0,5s] Había además otra idea corriente. [PAUSA 0,4s] Cuando Quiroz empezó a investigar, la historiografía aseguraba que la riqueza del guano se había derrochado en lujos. [PAUSA 1s] <!-- respiro de montaje +2,5 s: la cartulina del eco y la tiza de los lujos, lado a lado -->

<!-- {tono: cálido, con respeto | etiquetas: [calm]} -->
En su tesis de mil novecientos ochenta, Quiroz encontró que se había exagerado el valor de la deuda para enriquecerse a costa del Estado. [PAUSA 0,8s] En mil novecientos ochenta y siete la publicó como libro, con el título La deuda defraudada. [PAUSA 1,5s] <!-- respiro de montaje +2 s: las dos fichas, tesis y libro -->

<!-- {tono: abre el puente, suspenso contenido | etiquetas: [calm] [serious]} -->
Y los vales no se quedaron en Lima. [PAUSA 0,5s] Echenique le escribió en septiembre de mil ochocientos cincuenta y dos a la casa de comercio Murrieta, de Londres. [PAUSA 0,4s] Esa casa había intervenido en el arreglo de la deuda con Londres de mil ochocientos cuarenta y nueve. [PAUSA 0,4s] La carta recomendaba a un hombre: Mendiburu, el ministro al que La Fuente le pidió firmar «de preferencia». [PAUSA 1s] <!-- respiro de montaje +2 s: la foto de Mendiburu entre las dos cartas -->

<!-- {tono: bajo, el encargo | etiquetas: [calm] [serious]} -->
Echenique lo envió a Londres en mil ochocientos cincuenta y tres, con dos encargos. [PAUSA 0,4s] Uno era renegociar aquel arreglo; el otro tenía que ver con estos mismos vales. [PAUSA 1s] <!-- respiro de montaje +1,5 s: los dos sobres en la ruta Lima–Londres -->

<!-- {tono: deja la pregunta abierta | etiquetas: [calm] [slowly] [thoughtful]} -->
Entonces, parte de la deuda que se infló en Lima iba a cruzar el mar. [PAUSA 0,8s] ¿Cómo podía un vale que se pagaba aquí volverse una deuda con acreedores de fuera? [PAUSA 2s] <!-- respiro de montaje +1,5 s: el último vale sale de la pila de 24 del gancho y cruza hacia Londres; después, 1,5 s de negro con tono de sala antes del tema -->

**Voz v5 → v6:** «Algunos historiadores» dice quién (Escribano #40); «tesis de 1980» y «libro de 1987» con el título exacto de la n. 113, «La deuda defraudada». La carta a Murrieta mantiene el vínculo con Mendiburu sin afirmar más que Q. El cierre es la pregunta que se lleva el Ep. 4.

**Aire (v7):** +9,5 s; la voz queda en ≈ 78 % de la escena (decisión n.º 7). Cada respiro está, con su imagen, al final de su párrafo en la voz. **En la v6:** +4,5 s: las fichas de la tesis y el libro (2), Mendiburu (1) y el último vale (1,5). Después, la tarjeta del próximo episodio con el tema del canal, como en la v4.

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Algunos historiadores» | Cartulina sin nombres: `«ALGUNOS HISTORIADORES SE HAN HECHO ECO DE LA INTERESADA JUSTIFICACIÓN QUE ECHENIQUE HICIERA» · Q, P. 173` | Q, p. 173 |
| «la historiografía aseguraba» | `SEGÚN EL PRÓLOGO DE MARCOS CUETO · Q, PP. 17–18`; el medallón de Quiroz baja junto a la ficha | Q, pp. 17–18 |
| «derrochado en lujos» | En tiza tenue, la versión de entonces | Q, p. 18 |
| «Quiroz encontró que se había exagerado el valor de la deuda» | `1980 · TESIS DE QUIROZ`; el corrector tacha la versión de los lujos | Cueto, p. 17 |
| «con el título La deuda defraudada» | `1987 · LA DEUDA DEFRAUDADA` | Q, n. 113 |
| «a la casa de comercio Murrieta, de Londres» | `LIMA · 10 DE SEPTIEMBRE DE 1852`; nota de Murrieta del Ep. 2; carta con `RECREACIÓN` | Q, n. 139 |
| «el arreglo de la deuda con Londres de mil ochocientos cuarenta y nueve» | Vuelve el hito de 1849 | Q, p. 178 |
| «el ministro al que La Fuente le pidió firmar» | La foto de Mendiburu se ilumina; las cartas de enero y junio, tenues, al lado | Q, n. 121 |
| «Echenique lo envió a Londres» | El riel llega a 1853; ruta de Lima a Londres; dos sobres: `RENEGOCIAR EL ARREGLO DE 1849` y uno cerrado con un vale asomando | Q, p. 179 |
| «iba a cruzar el mar» | Chico, al pie: `≈ 50 % SE VOLVIÓ DEUDA EXTERNA · Q, P. 172` | Q, p. 172 |
| «con acreedores de fuera» | El último vale en cuadro; negro; `PRÓXIMO EPISODIO · EL LAVADO` | serie |

**Sonido:** papel al cerrar el libro; un tic por tramo del viaje; con la tarjeta, solo el tema del canal (quena sobre bombo y charango).

**Fuente:** Q, p. 173 y n. 117: «Algunos historiadores se han hecho eco…». Prólogo de Cueto, pp. 17–18: la tesis de 1980; la riqueza «derrochada en artículos de lujo por parte de las élites, como la historiografía de entonces aseguraba»; Quiroz «encontró que se había exagerado el valor de la deuda con el fin de enriquecerse a costa del Estado». Q, n. 113: título y edición de 1987. Q, pp. 178–179 y n. 139: Murrieta y el canje de 1849; carta del 10 de septiembre de 1852; Mendiburu en Londres en 1853 y sus dos encargos. Q, p. 172: «alrededor del 50 por ciento se convirtió en deuda externa», que sostiene «parte de la deuda que se infló en Lima iba a cruzar el mar». [INF] «se decía», por «la historiografía de entonces aseguraba».

**Voz para producción.** ElevenLabs v4 en Higgsfield, con la voz clonada del acta de la v4 (*Gerson prueba*, de la toma s02 del Ep. 2, que en los episodios 3 y 4 se usa como *Joder Jolines*; aprobada por Gerson el 3 de diciembre de 2026). Más calmada y lenta que la toma v4, con las etiquetas de cada párrafo. Una toma por escena; −16 LUFS; cotejo de la toma contra este guion. Ojo con el salto de tono entre s03 y s04 que marcó la auditoría (§4): al regrabar, que no pase de 2 semitonos.
