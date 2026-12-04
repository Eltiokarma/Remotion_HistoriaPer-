# EPISODIO 3 — La deuda defraudada (versión 5)

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, IEP/IDL, 2013) · episodio 3, 1850–1853
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Estado:** versión 5 del 4 de diciembre de 2026. Base: [`guion-v4.md`](guion-v4.md) (ChatGPT, 3 de diciembre). Se conservan sus datos, ya cotejados por la [auditoría](auditoria_chatgpt_2026-12-04.md). Vuelve lo que Gerson había aprobado en [`guion-v3.md`](guion-v3.md) y se perdió en la v4 (D1–D7 de [`revision_manuscrito_v3_fe.md`](revision_manuscrito_v3_fe.md)). Las dos versiones anteriores no se tocan: son el historial. Qué se cortó, qué volvió y qué se corrigió, con su medida: [`cambios_guion_v5.md`](cambios_guion_v5.md). El gancho nuevo y su razón: [`gancho_youtube_2026-12-04.md`](gancho_youtube_2026-12-04.md).
**Pregunta central:** ¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla? Es la de D1, sin cambios. Suena hacia el segundo 17, justo después de un caso concreto que abre su propio bucle entre los 11 y los 16 s. Se responde en dos tiempos, como en la v3: la causa en la ESC 1 («Por eso el guano les puso precio a esos reclamos viejos») y el cómo y el cuánto en la ESC 5 («Así se infló la deuda: …»).
**Palabra del episodio:** *los consolidados* (Q, p. 174). Quieta, a pantalla completa, en la ESC 5.
**Duración estimada:** la medida está en [`cambios_guion_v5.md`](cambios_guion_v5.md) §2. La meta es ≈ 12 min 40 s de toma. La voz se graba con ElevenLabs v4 (Higgsfield), **más calmada y lenta** que la toma v4: con etiquetas, la apertura salió ≈ 7 % más larga. Por eso la cuenta usa ≈ 138 palabras por minuto con pausas (148,6 de la toma v4 ÷ 1,07) y la meta baja a 1750–1800 palabras.
**Gramática del expediente:** la de la v4 (riel arriba, corcho, actas, `RECREACIÓN`, almagre y añil, `CONTINÚA` en las actas de Novoa, Torrico y Echenique). Donde esta versión no dice nada de la imagen, vale la tabla **Imagen y anclas** de la misma escena en `guion-v4.md`. Donde choca, manda el bloque **Piezas y anclas** de aquí.

## Formato para los scripts y para la voz

Igual que la v4: cada escena es `## ESC n — Título`, y su voz va entera bajo `**VO:**`, en párrafos separados por una línea en blanco. `narracion_construir.py` parte la voz por las marcas de pausa y por los puntos. Para leer esta versión hay que cambiar `guion-v4.md` por `guion-v5.md` en `frases_del_guion()`. No se tocó aquí: lo cambia quien arme la toma.

Dentro de la voz hay tres clases de marca:

- **`[PAUSA n s]` y `[SILENCIO 2s]`** son la medida de la toma, como siempre. El silencio, sin voz ni música, es uno solo: sobre los 948 500 de Novoa (ESC 3). Al pasar el texto a ElevenLabs v4, una `[PAUSA]` de 1 s o más se escribe `[pause]`; las más cortas quedan como puntuación (punto o coma). El tiempo exacto se ajusta al cortar la toma.
- **`<!-- {tono: … | etiquetas: …} -->`** abre cada párrafo. Va en comentario para que el motor no lo lea (`narracion_construir.py` borra los comentarios antes de partir las frases). El matiz está en palabras, para quien dirige. Las **etiquetas** son las de ElevenLabs v4 que pidió Gerson, en inglés y entre corchetes, listas para copiar delante del párrafo:
  - **base de todo el episodio:** `[calm] [slowly]`. Es el narrador que explica en la sobremesa, no un actor.
  - **un matiz por párrafo, como mucho:** `[serious]` (lo normal en el caso y en la cuenta), `[thoughtful]` (las preguntas y el trabajo del historiador), `[ironic]` (solo tres veces en todo el episodio: La Fuente en junio, el suegro y la «cínica pretensión») y `[sad]` (solo dos: el trabajo forzado en Chincha y las personas esclavizadas de Novoa).
  - Un tono base por escena y pocos cambios (LECCIONES n.º 2). Lo fuerte se dice más bajo, no más alto (`direccion-historia` §3). Ninguna etiqueta de grito, risa o susurro.
- **`<!-- respiro de montaje +n s: … -->`** cierra el párrafo que lo lleva. Es tiempo de imagen sin voz que se agrega al cortar, con la imagen ya terminada (CLAUDE §8, cuarto paso del párrafo audiovisual). La toma no lo lleva. Sirve para que la voz no pase del 80 % de cada escena.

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
| casas del guano | ESC 1 | «firmas que cobraban una comisión y le adelantaban dinero al gobierno» |
| deuda interna | ESC 1 | «…a quienes le cobraban dentro del país: la deuda interna» |
| expediente | ESC 1 | «sus papeles en una carpeta, el expediente» |
| consolidación | ESC 1 | «A esa operación se le llamó consolidación» |
| plazo oficial | ESC 1 | antes de que la ESC 3 lo dispare y la ESC 5 lo cuente |
| vale | ESC 1 | «un papel en el que el Estado se comprometía a pagar esa suma, con intereses»; la palabra no se dice antes |
| toque de Midas | ESC 1 | en voz, la frase de la v3; en tiza, quién era Midas |
| crédito público | ESC 2 | «un Estado que paga lo que debe recupera la confianza…: eso es el crédito público» |
| especulador | ESC 2 | «alguien que compra barato pensando en cobrar caro» |
| corrupción | ESC 2 | la definición de Quiroz, en tres frases cortas |
| peculado | ESC 4 | «apropiarse de los fondos públicos que uno administra» |
| los consolidados | ESC 5 | palabra del episodio |
| grava | ESC 6 | «no aceita la maquinaria del Estado, la traba» |

«Tenedores» no se dice en la voz (la v4 lo usaba sin presentarlo): ahora es «quienes recibieron los vales». «PBI» pasa a la pantalla.

---

## ESC 0 — Fuera de plazo

Gancho. Abre con el caso, no con el contexto (`experto-youtube`, «Inicio: el caso y la pregunta»; `direccion-historia` §2.3). No da nombres ni la cifra de Novoa: eso lo paga la ESC 3. Elección y alternativas: `gancho_youtube_2026-12-04.md`.

**Cambio:** de «una deuda es una deuda» a «un reclamo vencido se aprobó por más de lo pedido, y la deuda entera creció casi cinco veces justo cuando había con qué pagarla».
**Intensidad:** 4.
**Datos nuevos en la voz:** 1852, el presidente, cinco y veinticuatro millones (4 en ≈ 44 s).

<!-- bucle 1 (≈ 0:11–0:16): ¿cómo se aprueba un reclamo vencido, y por más? Se responde en la ESC 3. -->
<!-- bucle 2 (≈ 0:17): ¿cómo se infló la deuda justo cuando había con qué pagarla? La causa, en la ESC 1; el cómo y el cuánto, en la ESC 5. -->

**VO:**
<!-- {tono: sobrio, de quien abre un caso; sin anunciarlo | etiquetas: [calm] [slowly] [serious]} -->
Lima, mil ochocientos cincuenta y dos. [PAUSA 0,5s] El presidente del Perú le dice en persona a un intermediario que el reclamo que gestiona está fuera de plazo. [PAUSA 0,8s] Días después, el gobierno lo aprueba por mucho más de lo pedido. [PAUSA 1,2s]

<!-- {tono: la pregunta, abierta y sin dramatizar | etiquetas: [calm] [slowly] [thoughtful]} -->
¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla? [PAUSA 1,5s] <!-- respiro de montaje +1 s: la pregunta en la pizarrita, junto al saco de guano -->

<!-- {tono: serio, la cuenta que crece; las cifras despacio | etiquetas: [calm] [slowly] [serious]} -->
Y aquel reclamo no fue un caso suelto. [PAUSA 0,4s] En un año, la deuda que el Estado reconocía dentro del país pasó de cinco a veinticuatro millones de pesos. [PAUSA 1,2s] <!-- respiro de montaje +2 s: las dos pilas a la misma escala, quietas --> La respuesta empieza en unos papeles viejos que, de pronto, volvieron a tener precio. [PAUSA 1,2s] <!-- respiro de montaje +1 s: el folio polvoriento sobre la pila -->

**Voz v4 → v5:** cambia entera. Sale el arranque con la pregunta en el segundo 0 (sin un caso delante, la pregunta no tenía peso). La pregunta queda en el segundo ≈ 17, después del caso, y las cifras vienen detrás para darle escala. Salen la carta del mariscal y la mujer de la hacienda, que usaban «vales» antes de definirlo y no se pagaban hasta la ESC 3–4. Entra el caso del plazo vencido sin nombres ni cifra. «Casi cinco veces» se ve en las dos pilas y vuelve dicho en la ESC 5.

**Aire:** +4 s. Después de la pregunta, la pizarrita junto al saco de guano (1). Después de los veinticuatro millones, las dos pilas quietas a la misma escala (2): es la traducción de la cifra, una pila casi cinco veces la otra. Al final, el folio polvoriento (1).

**Piezas y anclas:**

| Al oír | Pieza que entra | Fuente |
|---|---|---|
| (antes de la voz, 0,8 s) | Pruebas de imprenta sobre el corcho del Ep. 2, quietas. El riel se enciende en `LIMA · 1852` | gramática de la serie |
| «El presidente del Perú» | Foto de Echenique en el corcho, sin ficha todavía (la ficha llega con su nombre en la ESC 1) | Q, p. 171 |
| «un intermediario» | Silueta de Elías, **sin nombre** (el nombre entra en la ESC 3) | Q, p. 171 |
| «está fuera de plazo.» | Ficha editorial `FUERA DE PLAZO` (sin comillas: no es cita) entre las dos figuras; recorte del reloj de bolsillo | Q, p. 171, n. 112 |
| «el gobierno lo aprueba» | Sello `APROBADO` sobre una carpeta atada. La cifra **no** aparece: queda un hueco en el sello. `RECREACIÓN` | Q, p. 171, n. 112 |
| «mucho más de lo pedido» | Una flecha corta de `PEDIDO` a `APROBADO`, más alta la segunda, sin números | Q, p. 171 |
| «¿Cómo se infló la deuda» | La pregunta en tiza en la pizarrita | — |
| «había con qué pagarla» | El saco de guano del Ep. 2 se ilumina junto a la pregunta; su flecha punteada apunta al sello `APROBADO` | Q, pp. 164–169 |
| «pasó de cinco» | Pila `1851 · 5 MILLONES DE PESOS` | Q, p. 170 |
| «a veinticuatro millones de pesos.» | Pila `1852 · 24 MILLONES DE PESOS`, misma escala; el rojo del corrector la subraya. Debajo, chico: `DEUDA INTERNA RECONOCIDA` y `≈ 4,8 VECES · CÁLCULO NUESTRO` | Q, p. 170; 24 ÷ 5 = 4,8 |
| «unos papeles viejos» | Un folio polvoriento se asienta sobre la pila (lo recoge la ESC 1) | Q, p. 170 |

**Sonido:** sin música en el caso. Papel en el sello `APROBADO`; en la pregunta, solo papel y tiza; la música entra baja con «Y aquel reclamo no fue un caso suelto»; un golpe grave al asentarse la segunda pila.

**Fuente:** Q, p. 171 y n. 112: Echenique «personalmente le comunicó a Elías que el reclamo de Novoa no había cumplido con el plazo oficial para su aprobación. Sin embargo, unos cuantos días más tarde el expediente de Novoa fue aprobado por la extraordinaria suma de 948.500 pesos en vales»; Elías había intentado 500 000–600 000. «No fue un caso suelto»: Q, p. 171 (Elías no actuó como intermediario en una sola operación) y p. 170 (la última oleada de expedientes fraudulentos de 1852). Q, p. 170: de 5 millones en 1851 a 24 en 1852. Q, pp. 164–169: el guano como ingreso. «Volvieron a tener precio»: Q, p. 170 («Reclamos que, antes de 1850 prácticamente carecían de valor…»).

---

## ESC 1 — Papeles viejos

Abre con la bisagra aprobada en la v3 (D1) y responde la causa de la paradoja. Presenta: reclamo, casas del guano, deuda interna, expediente, consolidación, plazo oficial y vale; y a Echenique, sin depender del Ep. 2.

**Cambio:** de «el guano resolvió las deudas» a «el guano les puso precio a unos papeles que no valían nada, y el gobierno que iba a aprobarlos lo presidía un hombre con gastos que no podía cubrir».
**Intensidad:** 3.
**Datos nuevos en la voz:** Chincha y Pisco, Gran Bretaña, 1849 y Londres, Ramón Castilla y 1850, Alfonso Quiroz, 1851 y Echenique, Clay (7 en ≈ 2 min 44 s de escena: 2,6 por minuto).

**VO:**
<!-- {tono: cercano, retoma la última frase del gancho | etiquetas: [calm] [slowly]} -->
Esa deuda que creció no era un préstamo nuevo: eran papeles viejos. [PAUSA 0,6s] Eran reclamos, los papeles con los que la gente le cobraba al Estado deudas de la guerra de independencia, y a veces de la colonia. [PAUSA 1s]

<!-- {tono: cercano, en segunda persona, sin teatralizar | etiquetas: [calm] [slowly]} -->
Imagina que, durante la guerra, el ejército se llevó el ganado de tu hacienda. [PAUSA 0,5s] El Estado quedó debiéndote esas reses, y el reclamo era el papel con el que se las cobrabas. [PAUSA 1,2s]

<!-- {tono: narrativo, se abre el paisaje | etiquetas: [calm] [slowly]} -->
Durante décadas, esos reclamos casi no valieron nada. [PAUSA 0,6s] Hasta que llegó el guano. [PAUSA 0,4s] Era el excremento de las aves marinas de las islas de Chincha, frente a Pisco, y en Gran Bretaña se compraba como abono. [PAUSA 1s]

<!-- {tono: grave, contenido; más lento | etiquetas: [calm] [slowly] [sad]} -->
Sacarlo exige muchos brazos. En las islas hay jornaleros libres, pero también presos, personas esclavizadas e inmigrantes chinos sometidos a trabajo forzoso. [PAUSA 1,5s] <!-- respiro de montaje +2,5 s: el barco se carga, cámara quieta -->

<!-- {tono: la bisagra, firme y claro; el «Por eso» con peso | etiquetas: [calm] [slowly] [serious]} -->
En mil ochocientos cuarenta y nueve, el Perú había acordado reanudar los pagos de su deuda con los acreedores de Londres. [PAUSA 0,5s] Ahora también podía atender a quienes le cobraban dentro del país: la deuda interna. [PAUSA 0,6s] Por eso el guano les puso precio a esos reclamos viejos. [PAUSA 1,5s] <!-- respiro de montaje +2,5 s: los folios pasan de gris a ocre, uno por uno -->

<!-- {tono: explicativo, paso a paso | etiquetas: [calm] [slowly]} -->
En mil ochocientos cincuenta, el gobierno de Ramón Castilla dio una ley para ordenar la deuda interna. [PAUSA 0,5s] El dueño de un reclamo presentaba sus papeles en una carpeta, el expediente, y el gobierno decidía qué suma le reconocía. [PAUSA 0,5s] A esa operación se le llamó consolidación. [PAUSA 0,4s] Cada reclamo tenía un plazo oficial para aprobarse. [PAUSA 1s] <!-- respiro de montaje +1 s: el reloj se queda sobre la carpeta -->

<!-- {tono: cercano, con una chispa en Midas | etiquetas: [calm] [slowly]} -->
Si el gobierno aprobaba el reclamo, entregaba un vale: un papel en el que el Estado se comprometía a pagar esa suma, con intereses. [PAUSA 0,5s] No era plata en la mano, pero se podía vender. [PAUSA 0,6s] El historiador Alfonso Quiroz lo llama el toque de Midas de la consolidación: lo que no valía nada se volvía un papel con precio. [PAUSA 1,2s] <!-- respiro de montaje +2 s: reclamo, expediente y vale en una carpeta; la tiza de Midas -->

<!-- {tono: sobrio, con distancia crítica | etiquetas: [calm] [slowly] [serious]} -->
En mil ochocientos cincuenta y uno asumió la presidencia José Rufino Echenique. [PAUSA 0,5s] Según Quiroz, había gastado en la elección mucho más de lo que podía ganar como presidente. [PAUSA 0,5s] Y según el diplomático estadounidense Randolph Clay, los comerciantes que vendían el guano se ganaban al nuevo presidente con préstamos personales. [PAUSA 1,2s]

<!-- {tono: cierre de escena, quieto | etiquetas: [calm] [slowly]} -->
Así, unos papeles dormidos se volvieron cobrables, y quien iba a aprobarlos tenía gastos que su sueldo no cubría. [PAUSA 1,5s] <!-- respiro de montaje +2 s: el corcho con lo que clavó la escena -->

**Voz v4 → v5:** vuelven de la v3 «no era un préstamo nuevo: eran papeles viejos», «el toque de Midas de la consolidación», la frase de la bisagra y el cierre de los papeles dormidos. Salen los comerciantes «con mejor suerte» (dos tipos de deuda: el libro lo distingue en p. 169, pero el episodio no lo usa después), «¿Cómo llegaba al tesoro…?», la vuelta del ganado y los billetes «casi sin valor» (pasan a la pantalla). «Ahí empieza la respuesta del gancho» se borra: es jerga de producción. Quiroz se presenta con el toque de Midas, que es su frase más recordable. Clay ya no «deja por escrito cómo interpretaban» las casas: la frase dice lo que Clay sostuvo.

**Aire:** +10 s: el barco de Chincha (2,5), los folios que cambian de color con la bisagra (2,5), el reloj sobre la carpeta (1), la carpeta reclamo → expediente → vale con la tiza de Midas (2) y el corcho al cierre (2). Es la escena más larga y la más cargada de conceptos: el aire es donde se asientan.

**Piezas y anclas** (lo que no está aquí, como en la v4):

| Al oír | Pieza | Fuente |
|---|---|---|
| «no era un préstamo nuevo» | La cámara entra, `pesado`, en el folio polvoriento del gancho, que se vuelve la Mesa | — |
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
| «Alfonso Quiroz» | Medallón `ALFONSO W. QUIROZ (1956–2013) · HISTORIADOR`, arriba del corcho, todo el episodio | Ep. 0 |
| «el toque de Midas» | Tiza: `«EL TOQUE DE MIDAS DE LA CONSOLIDACIÓN» · Q, P. 170` y, debajo, `MIDAS: EL REY DEL MITO QUE VOLVÍA ORO TODO LO QUE TOCABA` | Q, p. 170 |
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
<!-- {tono: reconoce lo bueno, sin ironía | etiquetas: [calm] [slowly]} -->
La idea de la consolidación era buena, y Quiroz lo reconoce: un Estado que paga lo que debe recupera la confianza de quienes podrían prestarle. [PAUSA 0,5s] Eso es el crédito público. [PAUSA 1,2s]

<!-- {tono: el giro, sin alarma | etiquetas: [calm] [slowly] [serious]} -->
Pero la ley dejó dos huecos. [PAUSA 0,4s] No fijaba reglas claras para reconocer deudas mal sustentadas, ni para traspasarlas de una persona a otra. [PAUSA 1s] <!-- respiro de montaje +1,5 s: las dos llaves sobre la ley -->

<!-- {tono: explicativo, concreto | etiquetas: [calm] [slowly]} -->
Por esos huecos entró el especulador, alguien que compra barato pensando en cobrar caro. [PAUSA 0,4s] Le compraba el reclamo a su dueño por muy poco, y después conseguía que el Estado lo reconociera por un valor muchas veces mayor. [PAUSA 1s]

<!-- {tono: explicativo, seco en «a cambio de una parte» | etiquetas: [calm] [slowly]} -->
Para eso hacía falta ayuda. [PAUSA 0,4s] Algunos capitalistas movían los expedientes a cambio de comisiones, y ciertos funcionarios prometían un reconocimiento privilegiado a cambio de una parte. [PAUSA 0,5s] También se falsificaron documentos y firmas, y se sobornó a empleados. [PAUSA 1s]

<!-- {tono: recapitula, nítido | etiquetas: [calm] [slowly]} -->
Así, un reclamo podía pasar por cuatro manos: alguien lo vende barato, otro lo compra, un tercero mueve el expediente y un funcionario lo aprueba. [PAUSA 1,5s] <!-- respiro de montaje +3 s: el circuito de las cuatro manos completo -->

<!-- {tono: grave, define | etiquetas: [calm] [slowly] [serious]} -->
Para Quiroz, eso tiene un nombre: corrupción. [PAUSA 0,5s] Es el mal uso del poder público por camarillas de funcionarios coludidos con intereses privados. [PAUSA 0,4s] Desvían recursos y tuercen las reglas, contra el desarrollo del país. [PAUSA 1,2s]

<!-- {tono: cierre de sección, firme | etiquetas: [calm] [slowly] [serious]} -->
Entonces, el guano les puso precio a los reclamos viejos, y por los huecos de la ley se metieron quienes sabían cobrarlos. [PAUSA 1,5s] <!-- respiro de montaje +2 s: el corcho de la sección I -->

**Voz v4 → v5:** salen las dos preguntas con «Primera…» y «Segunda…» (ahora los dos huecos en una frase, como en la v3), «Volvamos al dueño del reclamo», la cadena «Una persona vendía. Otra compraba.» y «En el siguiente expediente vamos a ver…», que anunciaba en vez de decir. «Especulador» se define al entrar. Vuelven la frase de las cuatro manos de la v3 y el «entonces» de cierre de sección. La definición de corrupción vuelve a la de la v3, más fiel a Q, p. 38, que la de la v4 («el costo lo paga el país»). El dueño original que queda fuera pasa a la imagen: se dice en la ESC 6, con los reclamantes.

**Aire:** +6,5 s: las dos llaves (1,5), las cuatro manos completas (3) y el corcho de la sección (2).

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
**Datos nuevos en la voz:** Novoa, quinientas personas, treinta y dos años, 1854, Elías, 500 000–600 000, 200 000, 948 500, Torrico, agosto de 1853, 180 000 (11 en ≈ 2 min 12 s de escena: 5,0 por minuto).

**VO:**
<!-- {tono: retoma el caso, atento | etiquetas: [calm] [slowly] [serious]} -->
Volvamos al reclamo fuera de plazo del comienzo, ahora con nombres. [PAUSA 0,6s] En mil ochocientos cincuenta y dos, Ignacia Novoa de Arredondo reclamaba por una hacienda expropiada. [PAUSA 1s]

<!-- {tono: bajo, sin adjetivos, sin subrayar | etiquetas: [calm] [slowly] [sad]} -->
Entre los bienes de la hacienda contaba a quinientas personas esclavizadas. [PAUSA 0,5s] Pedía además lo que la hacienda habría dejado de ganar en treinta y dos años. [PAUSA 0,6s] En el Perú la esclavitud todavía era legal: se abolió en mil ochocientos cincuenta y cuatro, dos años después del reclamo. [PAUSA 1,5s] <!-- respiro de montaje +1 s: el renglón de las quinientas personas, solo -->

<!-- {tono: explicativo | etiquetas: [calm] [slowly]} -->
El intermediario era Domingo Elías, uno de los capitalistas más importantes del país. [PAUSA 0,4s] Manejaba asuntos de Novoa a cambio de una comisión, un acuerdo que Quiroz considera legítimo. [PAUSA 0,5s] Intentó que se reconocieran entre quinientos mil y seiscientos mil pesos, y para sí esperaba doscientos mil. [PAUSA 1,2s]

<!-- {tono: contenido; la cifra, más baja, no más alta | etiquetas: [calm] [slowly] [serious]} -->
Echenique le dijo en persona a Elías que el plazo de ese reclamo ya había vencido. [PAUSA 1,2s] Días después, el gobierno aprobó el expediente. [PAUSA 0,8s] Por novecientos cuarenta y ocho mil quinientos pesos en vales. [SILENCIO 2s]

<!-- {tono: sobrio, sigue la pista | etiquetas: [calm] [slowly] [thoughtful]} -->
Era entre una vez y media y casi dos veces lo que había pedido Elías. [PAUSA 0,8s] ¿Qué pasó entre el no y el sí? [PAUSA 0,5s] Intervino el general Juan Crisóstomo Torrico, un ministro en quien Echenique confiaba. [PAUSA 0,4s] Torrico le aseguró a Novoa que el reclamo solo podía aprobarse con su intervención. [PAUSA 1,2s]

<!-- {tono: explicativo, la fuente | etiquetas: [calm] [slowly]} -->
Lo sabemos por el propio Elías, que en agosto de mil ochocientos cincuenta y tres publicó dos cartas dirigidas a Echenique. [PAUSA 0,4s] En la segunda contó el caso de Novoa. [PAUSA 1,2s] <!-- respiro de montaje +1,5 s: el periódico de 1853 junto al acta -->

<!-- {tono: bajo, sin énfasis | etiquetas: [calm] [slowly] [serious]} -->
¿Y cuánto le llegó a Novoa? [PAUSA 0,5s] Según Quiroz, ella probablemente recibió alrededor de ciento ochenta mil pesos, también en vales. [PAUSA 0,6s] De cada cinco pesos aprobados, le habría tocado menos de uno. [PAUSA 1,5s] <!-- respiro de montaje +2,5 s: pedido, aprobado y recibido en la misma mesa -->

<!-- {tono: cierre seco | etiquetas: [calm] [slowly] [serious]} -->
El libro no dice adónde fue cada peso de la diferencia. [PAUSA 0,4s] Sí dice que el gobierno no hizo nada para procesar a los involucrados en la trama que denunció Elías. [PAUSA 1,5s] <!-- respiro de montaje +1,5 s: sello CONTINÚA sobre el acta -->

**Voz v4 → v5:** abre con la vuelta al reclamo del gancho (retorno con cambio). Las dos cartas y «la segunda» se juntan en dos frases. Vuelve de la v3 la proporción «entre una vez y media y casi dos veces». Entra una traducción nueva: «De cada cinco pesos aprobados, le habría tocado menos de uno» (180 000 ÷ 948 500 = 0,19; cálculo nuestro sobre la estimación de Quiroz, que conserva su «probablemente»). Salen «Podemos seguir el expediente… Podemos ver también…», frases que anunciaban en vez de decir, y «La historia de ese expediente sigue en el próximo episodio», que ya lo dice el sello `CONTINÚA`.

**Aire:** +6,5 s, además del silencio de 2 s que ya está en la toma.

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Volvamos al reclamo fuera de plazo» | Vuelve la carpeta del gancho con su sello `APROBADO` y el hueco de la cifra | — |
| «Ignacia Novoa de Arredondo reclamaba por una hacienda expropiada.» | Silueta de Novoa junto a la hacienda; acta de Novoa, vacía | Q, p. 171, n. 112 |
| «quinientas personas esclavizadas» | Renglón aparte, sin montos cerca: `500 PERSONAS ESCLAVIZADAS` | Q, p. 171 |
| «treinta y dos años» | `LO QUE DEJÓ DE GANAR EN 32 AÑOS` | Q, p. 171 |
| «dos años después del reclamo.» | `3 DE DICIEMBRE DE 1854 · HUANCAYO · SE ABOLE LA ESCLAVITUD` | Q, p. 181; decreto |
| «El intermediario era Domingo Elías» | La silueta del gancho recibe nombre y retrato: `DOMINGO ELÍAS · CAPITALISTA` | Q, p. 171 |
| «entre quinientos mil y seiscientos mil» | `PEDIDO · 500 000–600 000 PESOS` y, al pie, `≈ 70–85 MILLONES DE SOLES DE 2026*` | Q, p. 171; fuentes, conversión |
| «doscientos mil» | `COMISIÓN ESPERADA · 200 000` junto a Elías | Q, p. 171 |
| «ya había vencido.» | La ficha `FUERA DE PLAZO` del gancho vuelve entre Echenique y Elías | Q, p. 171 |
| «el gobierno aprobó el expediente.» | El sello `APROBADO` del gancho | Q, p. 171 |
| «novecientos cuarenta y ocho mil quinientos» | La cifra llena el hueco del sello: `948 500 PESOS EN VALES`; queda sola durante el silencio | Q, p. 171 |
| «una vez y media» | `1,58 VECES 600 000 · 1,90 VECES 500 000 · CÁLCULO NUESTRO` | cálculo |
| «Juan Crisóstomo Torrico» | Foto y ficha `MINISTRO DE GUERRA`; flecha de favor hacia la carpeta | Q, pp. 171 y 174 |
| «publicó dos cartas dirigidas a Echenique.» | El periódico; `AGOSTO DE 1853 · EL COMERCIO · RECREACIÓN` | Q, p. 172, n. 114 |
| «En la segunda contó el caso de Novoa.» | `CARTA DEL 16 DE AGOSTO DE 1853` | Q, n. 112 |
| «probablemente recibió alrededor de ciento ochenta mil pesos» | Tercer papel, de otra forma: `NOVOA · PROBABLEMENTE ≈ 180 000 EN VALES` | Q, n. 113 |
| «menos de uno» | Cinco monedas en fila; una sola, recortada, del lado de Novoa. `≈ 19 % · CÁLCULO NUESTRO` | cálculo |
| «no hizo nada para procesar» | Sello `CONTINÚA` sobre el acta de Novoa | Q, p. 172, n. 115 |

**Sonido:** al asentarse el vale de 948 500 cesa también la música; el papel de la carta rompe el silencio. La cámara se abre al final para releer los tres importes.

**Fuente:** Q, p. 171 y nn. 112–113: todo el caso. Echenique «personalmente le comunicó a Elías» que el reclamo no cumplía el «plazo oficial para su aprobación»; el reclamo se aprobó por 948 500 pesos en vales «gracias a la participación directa de Torrico», que le aseguró a Novoa que «solamente podría ser aprobado con su intervención»; Novoa «probablemente recibió alrededor de 180.000 pesos en vales». Q, p. 172 y nn. 114–115: las dos cartas de agosto de 1853; «el gobierno no hizo nada para procesar a los involucrados» en esa trama. Q, p. 181 y decreto de Huancayo: la abolición. Cálculos nuestros: 948 500 ÷ 600 000 = 1,58; ÷ 500 000 = 1,90; 180 000 ÷ 948 500 = 0,19 («menos de uno de cada cinco»). La conversión a soles, en `fuentes.md`.

---

## ESC 4 — «Me los firmara de preferencia»

Responde «¿quiénes más?» con las cartas de La Fuente, un coronel, el suegro y el grabado de Torrico. Cierra la sección II. Para bajar de 6 datos nuevos por minuto, salen de la voz los 98 000, Carrión y Albertini, Rivas y Saco, los 82 500 y los 731 200 de Coz: quedan en la pantalla.

**Cambio:** de «un caso» a «una forma de trabajar, del mariscal al suegro del presidente».
**Intensidad:** 3.
**Datos nuevos en la voz:** La Fuente, 1831, Mendiburu, enero de 1852, junio, cuarenta mil y pico, Coz (el quinto monto; la cifra, en pantalla), Tristán, 124 000, 1855 (10 en ≈ 2 min de escena: **5 por minuto**, y nunca más de 6 en un minuto corrido; la v4 tenía unos 19 en 2:32, ≈ 7,5).

**VO:**
<!-- {tono: narrativo, entra otro personaje | etiquetas: [calm] [slowly]} -->
Novoa no fue un caso aislado. [PAUSA 0,5s] Unas cartas muestran a uno de los que pedían favores: el mariscal Antonio Gutiérrez de la Fuente. [PAUSA 0,6s] En mil ochocientos treinta y uno había dejado la vicepresidencia, acusado de conspiración y peculado. [PAUSA 0,4s] Peculado es apropiarse de los fondos públicos que uno administra. [PAUSA 1s]

<!-- {tono: narrativo, la carta se lee con calma | etiquetas: [calm] [slowly]} -->
Años después, La Fuente volvió al gobierno. [PAUSA 0,4s] En enero de mil ochocientos cincuenta y dos le escribió al ministro de Hacienda, Manuel de Mendiburu. [PAUSA 0,5s] Le pedía que firmara primero unos vales que, según la carta, eran de otras dos personas: «me los firmara de preferencia». [PAUSA 1,2s]

<!-- {tono: ironía seca, sin subrayar la cita | etiquetas: [calm] [slowly] [ironic]} -->
En junio, La Fuente volvió a escribirle. [PAUSA 0,4s] Hablaba del resto de un expediente que había salido con la firma de uno de aquellos dos hombres. [PAUSA 0,5s] Y fue directo: «Estos cuarenta mil y pico de pesos me pertenecen a mí exclusivamente». [PAUSA 1s]

<!-- {tono: el sentido, quieto | etiquetas: [calm] [slowly] [serious]} -->
En enero, los vales eran de otros; en junio, aquel resto era suyo. [PAUSA 1,5s] <!-- respiro de montaje +3 s: las dos cartas y la ficha de los 82 500 -->

<!-- {tono: narrativo | etiquetas: [calm] [slowly]} -->
Bajo la influencia de Echenique, La Fuente y sobre todo Torrico, varios coroneles hicieron de intermediarios. [PAUSA 0,4s] Uno de ellos, Felipe Coz, recibió en vales el quinto monto más grande de toda la consolidación. [PAUSA 1,2s] <!-- respiro de montaje +1 s: primer plano del vale de Coz -->

<!-- {tono: ironía seca | etiquetas: [calm] [slowly] [ironic]} -->
La familia del presidente tampoco quedó fuera. [PAUSA 0,3s] Su suegro, Pío Tristán, se vio de pronto en tratos que le rindieron ciento veinticuatro mil pesos en vales. [PAUSA 1,2s]

<!-- {tono: narrativo, deja mirar el grabado | etiquetas: [calm] [slowly]} -->
En mil ochocientos cincuenta y cinco, un grabado de Lima retrató a Torrico en una carroza tirada por gallinazos. [PAUSA 0,4s] Va fumando un cigarro carísimo que, según Quiroz, representa los millones de las tramas de la consolidación. [PAUSA 1,2s] <!-- respiro de montaje +2 s: del cigarro al grabado entero -->

<!-- {tono: cierre de sección, firme | etiquetas: [calm] [slowly] [serious]} -->
Entonces, el caso de Novoa no era una excepción: era la manera de trabajar de una red, del mariscal al suegro del presidente. [PAUSA 1,5s] <!-- respiro de montaje +2 s: el corcho de la sección II -->

**Voz v4 → v5:** sale el párrafo «Son tres cifras con tres significados» (los 82 500, a la pantalla), los nombres de Carrión, Albertini, Rivas y Saco (a la pantalla) y «Fíjate en el cigarro». Vuelven de la v3 la cita de junio entera (textual de la n. 121) y el «entonces» de la red. La frase nueva del sentido («En enero, los vales eran de otros; en junio, aquel resto era suyo») hace en 13 palabras lo que la v4 hacía en un párrafo. La carta de enero se explica antes de citarse («que firmara primero»).

**Aire:** +8 s: las dos cartas con los 82 500 (3), el vale de Coz (1), el grabado (2) y el corcho de la sección (2). En el respiro de las cartas, el cuervo nos quita el lápiz (segundo escalón, como en la v4).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Antonio Gutiérrez de la Fuente» | Su ficha de mariscal, que viene del Ep. 2 | Q, p. 174 |
| «acusado de conspiración y peculado.» | `ABRIL DE 1831 · ACUSACIÓN`; pizarra `PECULADO: APROPIARSE DE LOS FONDOS PÚBLICOS QUE UNO ADMINISTRA` | Q, p. 153, n. 66; DLE |
| «Años después, La Fuente volvió al gobierno.» | Renglón nuevo en su acta | Q, pp. 158 y 174 |
| «le escribió al ministro de Hacienda, Manuel de Mendiburu.» | `LIMA · 7 DE ENERO DE 1852`; ficha de Mendiburu | Q, p. 174, n. 121 |
| «de otras dos personas» | Vales `98 000 PESOS · JUAN DE DIOS CARRIÓN · MAXIMILIANO ALBERTINI`, `RECREACIÓN` | Q, n. 121 |
| «me los firmara de preferencia» | Se subraya solo ese fragmento de la carta; debajo, `U.: USTED` si se muestra más texto | Q, p. 174, n. 121 |
| «En junio, La Fuente volvió a escribirle.» | `LIMA · 3 DE JUNIO DE 1852` | Q, p. 175, n. 121 |
| «uno de aquellos dos hombres» | Se enciende el nombre de Carrión en el vale de enero | Q, n. 121 |
| «me pertenecen a mí exclusivamente» | La frase se ilumina en la carta; `RECREACIÓN · Q, N. 121` | Q, n. 121 |
| «En enero, los vales eran de otros» | Las dos cartas lado a lado; en el respiro, ficha aparte `LA FUENTE · 82 500 PESOS EN VALES · REGISTRO OFICIAL` | Q, n. 121 |
| «varios coroneles hicieron de intermediarios.» | `FELIPE RIVAS · 77 500`, `PASCUAL SACO · 78 800`, una por lectura | Q, p. 175, n. 122 |
| «Felipe Coz» | `FELIPE COZ · 731 200 PESOS EN VALES · EL 5.º MONTO MÁS GRANDE DE LA CONSOLIDACIÓN`; primer plano | Q, n. 122 |
| «Pío Tristán» | Medallón; flecha `SOBRINO` desde Saco; `124 000 PESOS EN VALES` | Q, p. 175 |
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
<!-- {tono: tenso, contra el reloj, sin acelerar | etiquetas: [calm] [slowly] [serious]} -->
Esa red trabajó contra el reloj. [PAUSA 0,4s] En mil ochocientos cincuenta y dos hubo dos fechas límite para aprobar reclamos, una en junio y otra en octubre. [PAUSA 0,5s] Los expedientes más fraudulentos pasaron justo antes de esos plazos. [PAUSA 1,2s]

<!-- {tono: sobrio, vuelve a la cuenta | etiquetas: [calm] [slowly]} -->
Volvamos a la cuenta del comienzo: de cinco a veinticuatro millones de pesos en vales. [PAUSA 0,5s] No toda la diferencia fue fraude. [PAUSA 1s]

<!-- {tono: explicativo, con respeto por el trabajo de archivo | etiquetas: [calm] [slowly] [thoughtful]} -->
Para saber cuánto, Quiroz siguió los vales en los documentos de la consolidación y en los registros de los notarios. [PAUSA 0,6s] De cada cien pesos en vales, unos dieciséis fueron directamente a funcionarios corruptos y a sus allegados. [PAUSA 1,5s] <!-- respiro de montaje +2,5 s: la regla de cien casillas, dieciséis encendidas -->

<!-- {tono: la palabra del episodio, despacio | etiquetas: [calm] [slowly] [serious]} -->
Los vales terminaron en pocas manos: una red de varias docenas de personas. [PAUSA 0,6s] En su tiempo, la gente les puso nombre. [PAUSA 1s] Les decían los consolidados. [PAUSA 1,5s] La palabra venía de la consolidación y terminó señalando a los vinculados con la corrupción o el robo político. [PAUSA 1,5s] <!-- respiro de montaje +2,5 s: la palabra del episodio, quieta, a pantalla completa -->

<!-- {tono: serio, con el dedo en el dato | etiquetas: [calm] [slowly] [serious]} -->
En el centro de esa red estaba Torrico. [PAUSA 0,4s] Al pie de aquel grabado, Quiroz lo llama «Cabecilla de los consolidados». [PAUSA 0,5s] A su nombre se registraron veintitrés mil cien pesos en vales, pero su participación fue mucho mayor. [PAUSA 1,2s]

<!-- {tono: la respuesta, firme y en calma | etiquetas: [calm] [slowly] [serious]} -->
Así se infló la deuda: el guano les dio valor a reclamos viejos, y una red consiguió que muchos se reconocieran por mucho más. [PAUSA 0,6s] La cuenta creció casi cinco veces, y parte de esos vales acabó en manos de los consolidados. [PAUSA 1,5s] <!-- respiro de montaje +2 s: pila de 24, regla de 16 y acta de Torrico juntas -->

**Voz v4 → v5:** vuelven de la v3 la respuesta en voz, «No toda la diferencia fue fraude» y el párrafo de Torrico como en D2. La respuesta ya no lleva «Esa es la respuesta del comienzo», que sonaba a anuncio: empieza por «Así se infló la deuda», el mismo verbo de la pregunta. «Tenedores» sale. Los plazos dejan de ser dos frases de una palabra («Una cayó en junio. La otra, en octubre.»). El «más del 30 % por comisiones» pasa a la pantalla, con `MISMA BASE · NO SE SUMAN`, para no poner dos porcentajes seguidos en la voz.

**Aire:** +7 s: la regla de cien (2,5), la palabra del episodio (2,5, además de la pausa de 1,5 de la toma) y la imagen que junta la respuesta (2).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «hubo dos fechas límite para aprobar reclamos» | Riel de 1852; vuelve el reloj de bolsillo | Q, p. 170 |
| «una en junio» | `JUNIO DE 1852 · PLAZO` | Q, p. 170 |
| «otra en octubre.» | `OCTUBRE DE 1852 · PLAZO`; los expedientes se apilan antes de cada uno | Q, p. 170 |
| «Volvamos a la cuenta del comienzo» | Vuelve la pila de 1851, misma escala | Q, p. 170 |
| «a veinticuatro millones de pesos en vales.» | Vuelve la pila de 1852 | Q, pp. 170, 172 |
| «Quiroz siguió los vales» | Su medallón brilla; dos recortes: `DOCUMENTACIÓN DE LA CONSOLIDACIÓN` y `REGISTROS NOTARIALES` | Q, p. 172; UP 2020, pp. 124–125 |
| «unos dieciséis» | Regla de cien casillas sobre los 24 millones; se encienden 16. Aparte, en otra regla: `MÁS DEL 30 % · POR COMISIONES ILEGALES · MISMA BASE · NO SE SUMAN` | Q, p. 172, n. 116 |
| «los consolidados» | Palabra del episodio a pantalla completa, 2,5 s, con `Q, P. 174` al pie | Q, p. 174, n. 119 |
| «Quiroz lo llama «Cabecilla de los consolidados».» | Vuelve el grabado; se lee el fragmento del pie | Q, p. 159, fig. 3 |
| «veintitrés mil cien» | Acta de Torrico: `23 100 PESOS EN VALES · REGISTRO OFICIAL` | Q, n. 120 |
| «fue mucho mayor.» | `PERO: «UNA PARTICIPACIÓN MUCHO MAYOR» · Q, N. 120`; el foco pasa un instante al expediente de Novoa; sello `CONTINÚA` | Q, n. 120; p. 171 |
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
<!-- {tono: sobrio, expone la defensa sin burla | etiquetas: [calm] [slowly]} -->
En mil ochocientos cincuenta y cinco, Echenique publicó su defensa. [PAUSA 0,5s] Según Quiroz, sostenía que miles de familias se habían beneficiado con la consolidación. [PAUSA 1,2s]

<!-- {tono: ironía seca, contenida | etiquetas: [calm] [slowly] [ironic]} -->
El libro lo llama una cínica pretensión. [PAUSA 0,4s] Y le responde con los vales. [PAUSA 0,5s] Unos años después, los que faltaba pagar estaban casi todos en manos de unos cuantos comerciantes y especuladores. [PAUSA 0,5s] Los reclamantes originales y los pequeños inversionistas quedaron fuera. [PAUSA 1,2s]

<!-- {tono: serio, el contraste sin adjetivos | etiquetas: [calm] [slowly] [serious]} -->
Echenique juró por escrito que no se había beneficiado. [PAUSA 0,5s] El registro oficial le atribuye trece mil ochocientos pesos en vales. [PAUSA 0,6s] Y el libro pone al presidente y a la mayoría de sus ministros al frente de intereses oscuros. [PAUSA 1,2s] <!-- respiro de montaje +2,5 s: el acta de Echenique; el gato se asombra sobre ocre -->

<!-- {tono: explicativo, la imagen de la grava | etiquetas: [calm] [slowly] [thoughtful]} -->
Quiroz usa una imagen: la corrupción no aceita la maquinaria del Estado, la traba, como grava. [PAUSA 0,5s] Por eso su cuenta suma lo desviado y lo que el país perdió por esa traba. [PAUSA 1s]

<!-- {tono: serio, la cifra despacio | etiquetas: [calm] [slowly] [serious]} -->
La cuenta abarca todo el gobierno de Echenique, no solo la consolidación. [PAUSA 0,4s] El costo estimado equivale a unos sesenta y cinco de cada cien pesos que gastaba el Estado. [PAUSA 1,5s] <!-- respiro de montaje +2 s: las dos barras, 100 y 65; después, la segunda base (PBI) solo en pantalla -->

<!-- {tono: cierre de sección, bajo y firme | etiquetas: [calm] [slowly] [serious]} -->
Entonces, la consolidación no repartió la riqueza del guano entre miles de familias: la concentró, y dañó el crédito que debía levantar. [PAUSA 1,5s] <!-- respiro de montaje +2 s: la defensa y el grupo que se quedó con los vales -->

**Voz v4 → v5:** vuelve de la v3 el «entonces» de cierre («no repartió… la concentró»), que es la recapitulación final que se había perdido. Vuelve «cínica pretensión», textual de Q, p. 173, dicha sin comillas y escrita con ellas. El PBI (5 %) sale de la voz y queda en la pantalla con `MISMO COSTO, OTRA BASE`: dos proporciones de bases distintas no van juntas en la voz (CLAUDE §8). Se conserva la cautela de la v4: la cuenta es de todo el gobierno, no solo de la consolidación. La cifra va en un párrafo propio para que ningún tramo de voz pase de 25 s.

**Aire:** +6,5 s: el acta y el gato (2,5), las dos barras (2) y el cierre de la sección (2).

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Echenique publicó su defensa.» | El libro de 1855; `RECREACIÓN`; `BENEFICIO PARA MILES DE FAMILIAS · PARÁFRASIS DE QUIROZ, P. 173` | Q, p. 173, n. 117 |
| «una cínica pretensión» | Tiza: `«LA CÍNICA PRETENSIÓN DE ECHENIQUE» · Q, P. 173` | Q, p. 173 |
| «Unos años después, los que faltaba pagar» | El foco sigue los vales pendientes hacia un grupo chico; los reclamantes, al otro lado de la mesa | Q, p. 173 |
| «trece mil ochocientos» | Acta de Echenique: `13 800 PESOS EN VALES · REGISTRO OFICIAL`; su declaración en ficha aparte; sello `CONTINÚA` | Q, n. 126 |
| «la mayoría de sus ministros» | Cartulina `«ENCABEZABAN OBSCUROS INTERESES» · Q, P. 174` | Q, p. 174 |
| «como grava» | Un engranaje se traba con grava | Q, pp. 536–537; p. 40 |
| «La cuenta abarca todo el gobierno de Echenique» | `CUADRO A.7 · COSTO DE LA CORRUPCIÓN POR GOBIERNO`; barra `GOBIERNO DE ECHENIQUE · 1851–1855` | Q, p. 551 |
| «sesenta y cinco de cada cien» | `GASTO PÚBLICO = 100` y otra barra `65 · COSTO ESTIMADO`. En el respiro: `≈ 5 % DEL PBI · MISMO COSTO, OTRA BASE` | Q, p. 551 |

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
<!-- {tono: narrativo, entra el historiador; más cálido | etiquetas: [calm] [slowly] [thoughtful]} -->
Algunos historiadores repitieron después la defensa de Echenique. [PAUSA 0,5s] Cuando Quiroz empezó a investigar, se decía que la riqueza del guano se había derrochado en lujos. [PAUSA 1s]

<!-- {tono: cálido, con respeto | etiquetas: [calm] [slowly]} -->
En su tesis de mil novecientos ochenta, Quiroz encontró otro camino para ese dinero. [PAUSA 0,4s] Algunos habían exagerado el valor de la deuda para enriquecerse a costa del Estado. [PAUSA 0,8s] En mil novecientos ochenta y siete publicó el libro que dio nombre a este episodio, *La deuda defraudada*. [PAUSA 1,5s] <!-- respiro de montaje +2 s: las dos fichas, tesis y libro -->

<!-- {tono: abre el puente, suspenso contenido | etiquetas: [calm] [slowly] [serious]} -->
Pero estos vales no se quedaron en Lima. [PAUSA 0,5s] En septiembre de mil ochocientos cincuenta y dos, Echenique escribió a la casa Murrieta, de Londres. [PAUSA 0,4s] Esa casa había intervenido en aquel arreglo de mil ochocientos cuarenta y nueve. [PAUSA 0,4s] La carta le recomendaba a Mendiburu, el mismo ministro de las cartas de La Fuente. [PAUSA 1s] <!-- respiro de montaje +1 s: la foto de Mendiburu entre las dos cartas -->

<!-- {tono: bajo, el encargo | etiquetas: [calm] [slowly] [serious]} -->
En mil ochocientos cincuenta y tres, Echenique lo envió a Londres con dos encargos. [PAUSA 0,4s] Uno era renegociar aquel arreglo; el otro tenía que ver con estos mismos vales. [PAUSA 1s]

<!-- {tono: deja la pregunta abierta | etiquetas: [calm] [slowly] [thoughtful]} -->
Entonces, parte de la deuda que se infló en Lima iba a cruzar el mar. [PAUSA 0,8s] ¿Cómo podía un papel que se pagaba aquí volverse una deuda que el Perú tendría que pagar en el extranjero? [PAUSA 2s] <!-- respiro de montaje +1,5 s: el último vale en cuadro antes del negro -->

**Voz v4 → v5:** la tesis queda en cuatro frases, como en la v3. Sale «Nos queda una carta en la mesa», que anunciaba. Mendiburu se ata a las cartas de La Fuente (ya presentado en la ESC 4). Entra el «entonces» de la sección IV antes de la pregunta que abre el Ep. 4, en un párrafo propio para que el tramo de voz no pase de 25 s.

**Aire:** +4,5 s: las fichas de la tesis y el libro (2), Mendiburu (1) y el último vale (1,5). Después, la tarjeta del próximo episodio con el tema del canal, como en la v4.

**Piezas y anclas:**

| Al oír | Pieza | Fuente |
|---|---|---|
| «Algunos historiadores» | Cartulina sin nombres: `«ALGUNOS HISTORIADORES SE HAN HECHO ECO DE LA INTERESADA JUSTIFICACIÓN QUE ECHENIQUE HICIERA» · Q, P. 173` | Q, p. 173 |
| «se decía» | `SEGÚN EL PRÓLOGO DE MARCOS CUETO · Q, PP. 17–18`; el medallón de Quiroz baja junto a la ficha | Q, pp. 17–18 |
| «derrochado en lujos» | En tiza tenue, la versión de entonces | Q, p. 18 |
| «Quiroz encontró otro camino para ese dinero.» | `1980 · TESIS DE QUIROZ`; el corrector tacha la versión de los lujos | Cueto, p. 17 |
| «publicó el libro que dio nombre a este episodio» | `1987 · LA DEUDA DEFRAUDADA` | Q, n. 113 |
| «Echenique escribió a la casa Murrieta, de Londres.» | `LIMA · 10 DE SEPTIEMBRE DE 1852`; nota de Murrieta del Ep. 2; carta con `RECREACIÓN` | Q, n. 139 |
| «aquel arreglo de mil ochocientos cuarenta y nueve» | Vuelve el hito de 1849 | Q, p. 178 |
| «el mismo ministro de las cartas de La Fuente» | La foto de Mendiburu se ilumina; las cartas de enero y junio, tenues, al lado | Q, n. 121 |
| «lo envió a Londres con dos encargos.» | El riel llega a 1853; ruta de Lima a Londres; dos sobres: `RENEGOCIAR EL ARREGLO DE 1849` y uno cerrado con un vale asomando | Q, p. 179 |
| «iba a cruzar el mar» | Chico, al pie: `≈ 50 % SE VOLVIÓ DEUDA EXTERNA · Q, P. 172` | Q, p. 172 |
| «en el extranjero» | El último vale en cuadro; negro; `PRÓXIMO EPISODIO · EL LAVADO` | serie |

**Sonido:** papel al cerrar el libro; un tic por tramo del viaje; con la tarjeta, solo el tema del canal (quena sobre bombo y charango).

**Fuente:** Q, p. 173 y n. 117: «Algunos historiadores se han hecho eco…». Prólogo de Cueto, pp. 17–18: la tesis de 1980; la riqueza «derrochada en artículos de lujo por parte de las élites, como la historiografía de entonces aseguraba»; Quiroz «encontró que se había exagerado el valor de la deuda con el fin de enriquecerse a costa del Estado». Q, n. 113: título y edición de 1987. Q, pp. 178–179 y n. 139: Murrieta y el canje de 1849; carta del 10 de septiembre de 1852; Mendiburu en Londres en 1853 y sus dos encargos. Q, p. 172: «alrededor del 50 por ciento se convirtió en deuda externa», que sostiene «parte de la deuda que se infló en Lima iba a cruzar el mar». [INF] «se decía», por «la historiografía de entonces aseguraba».

**Voz para producción.** ElevenLabs v4 en Higgsfield, con la voz clonada del acta de la v4 (*Gerson prueba*, de la toma s02 del Ep. 2, que en los episodios 3 y 4 se usa como *Joder Jolines*; aprobada por Gerson el 3 de diciembre de 2026). Más calmada y lenta que la toma v4, con las etiquetas de cada párrafo. Una toma por escena; −16 LUFS; cotejo de la toma contra este guion. Ojo con el salto de tono entre s03 y s04 que marcó la auditoría (§4): al regrabar, que no pase de 2 semitonos.
