# EPISODIO 2 — Saqueo patriota (versión 9: el contexto de los caudillos)

**Versión 9 (13 de diciembre de 2026). BORRADOR PARA GERSON: no se grabó nada.** Pasó por un cotejo independiente contra Quiroz (`flujo/vueltas/V1-episodio/cotejo_v9_2026-12-13.md`: 1 alto, 9 medios, 12 bajos, todos aplicados salvo el n.º 17, que queda como definición nuestra); falta la fe de Gerson. Sobre la v8 aprobada, con la decisión de Gerson del 13 de diciembre: «Vamos con la opción larga. No se parte en dos. Es todo junto. No importa si el video se extiende bastante. Necesitamos dar el contexto y que todo se entienda de forma correcta.» Los casos salen del análisis [`flujo/contexto_ep2_2026-12-13.md`](flujo/contexto_ep2_2026-12-13.md), cada uno con su página de Quiroz comprobada en `bibliografia/quiroz-2013-texto/`. La v8 no se tocó. Se escribió con el taller de Mairena (ángulo, escena, dato, giro y cierre de cada escena nueva, anotados en un comentario al abrirla) y se revisó con el Escribidor Escribano, más un control de palabras repetidas en oraciones vecinas.

- **Dos escenas nuevas,** que llenan el tramo t3 del riel (1826–1839), el que la v8 cruzaba de largo: **ESC 7, «Los caudillos»** (Bolívar se va, qué es un caudillo, La Mar derrocado, la colecta de La Fuente para Gamarra con plata de Puno, el adelanto de aduana y la deuda de los amigos, Salaverry a bayoneta) y **ESC 8, «El segundo millón»** (Santa Cruz y la Confederación, la venganza contra Otero, el millón de Gamarra en 1839 y las haciendas de Elías).
- **Las escenas 7, 8 y 9 de la v8 pasan a ser la 9, la 10 y la 11.** Los scripts (`narracion_construir.py`, `escaleta.ts`) leen `## ESC n` con un número entero, así que una «6b» no se podía. En este archivo, todas las referencias a escenas ya usan la numeración nueva; `escenas.json`, `linea.json`, `voz/` y la biblia siguen con la vieja hasta que el Constructor los mueva en la V2 de cada acto.
- **Frases nuevas en escenas que ya existían** (`<!-- NUEVA v9 -->`): ESC 2, qué le pasó a Monteagudo y el saqueo en provincias (Sayán y Chincha Baja); ESC 3, Gamarra y sus medallas (así no cae del cielo en la ESC 7); ESC 4, cómo llegó Riva-Agüero a presidente; ESC 6, la pena de muerte que no se aplicaba; ESC 9, Quirós era amigo y garante de Gamarra (sube el pico); ESC 10, la muerte de Gamarra y la anarquía; ESC 11, cómo llega Castilla y la cuenta por gobierno (80 % con Gamarra y La Fuente, 41 % con Castilla).
- **Frases de la v8 que cambian** (`<!-- CAMBIA v9 -->`, **cada una necesita tu sí**, por la lección G18): ocho para que no se repita lo que ahora ya se dijo antes o para aclarar un referente («el Congreso recompensó a Bolívar», «Castilla se lo encargó», «el presidente Gamarra», La Fuente y la esposa de Gamarra, La Fuente que puso y depuso a Riva-Agüero, el eco de Quirós, y La Mar, que ahora se presenta en la ESC 7) y cinco por palabras repetidas en oraciones vecinas («dinero», «el abogado», «la plata», «comerciante», «Quiroz»).
- **Lo que quedó fuera del análisis, a propósito:** los rifles del segundo préstamo (C05), Iturregui (C06), Vincocaya (C08), los «capitalistas nativos» de Gamarra (C11), el gabinete de Castilla (C19 largo) y los casos menores. No suman contexto nuevo y cargarían la cuenta de nombres por minuto.
- **Duración:** ≈ 25 min de voz (≈ 7 min más que la v8). Detalle abajo.
- **Pendiente:** el cotejo independiente del Escribano (G21) y tu lectura. Siguen abiertas las dos decisiones de la V1: el nombre de Castilla al pie de la ley de 1850 y la frase de s01.p8 («En cada caso vamos a anotar…»).


**Versión 8 (11 de diciembre de 2026).** Sobre la v7 tal como quedó en `main` el 5 de diciembre (la «v7b» del commit `f2030151`), con lo que decidió Dirección en la V0 de diagnóstico del flujo de los largos (`flujo/vueltas/V0-episodio/decision.md`). La v7 no se tocó. Cambian 17 frases: once cambios de redacción por verdad, término o base de una cifra, tres frases nuevas que contestan en voz lo que hasta ahora solo contestaba la pantalla (G13), un dato que se pesa (s07), una pausa y una cautela devuelta. Las frases cambiadas llevan `<!-- CAMBIA v8 -->` o `<!-- NUEVA v8 -->`. Tres frases que decidiste tú llevaban `<!-- PREGUNTA A GERSON -->`. **Gerson aprobó la v8 el 2026-12-12** con «siendo Castilla presidente»; las otras dos («Hubo excepciones, pero pocas» y la línea de Echenique) quedan como estaban. **Fe:** el cotejo independiente del 11-dic da fe de las frases nuevas, también de la de Castilla (`flujo/vueltas/V0-episodio/cotejo_v8_2026-12-11.md`, 0 altas, 0 medias; G21). Escenas que se regrabarían: s01, s02, s03, s04, s05, s07, s08 y s09. La s06 conserva su toma, pero el salto de tono s06→s07 obliga a regrabar s07 igual.


**Versión 7 (4 de diciembre de 2026).** Sobre el v6, con la decisión de Gerson del 4 de diciembre: el gancho C, «Las dos orillas», de [`gancho_youtube_2026-12-04.md`](gancho_youtube_2026-12-04.md), y la pregunta central cambiada a «¿Cuán endeudado nace un país que acaba de independizarse?». Cambian la ESC 0 entera, una frase de la ESC 2 (se quita: su contenido pasa al gancho) y una frase de la ESC 4 (el abogado se presenta ahí). Las frases cambiadas llevan `<!-- CAMBIA v7 -->`. Todo lo demás sigue igual al v6. Qué cambió, por qué, tiempos y anclas: [`gancho_v7_redaccion_2026-12-04.md`](gancho_v7_redaccion_2026-12-04.md). Hay que regrabar las escenas 0 y 4; la ESC 2 pierde una frase entera, que puede cortarse de la toma actual sin regrabar.

**Versión 6 (3 de diciembre de 2026).** Sobre el v5, con lo que Gerson confirmó de [`revision_A_guion_2026-12-03.md`](revision_A_guion_2026-12-03.md): V2 (vuelve «un mal mayor», Q, p. 140, n. 30), V4 (el secuestro causa la caída de la economía, Q, p. 131), V6 («una comisión», Q, p. 179), «el rey» sin nombre cambiado por la Corona española, el virreinato o lo realista (§2.3, opción sin dato nuevo; «ejército realista» es de Q, p. 133) y el cierre A de la ESC 1 (prueba de tono en [`prueba_voz_higgsfield_2026-12-03.md`](prueba_voz_higgsfield_2026-12-03.md)). Las frases cambiadas llevan `<!-- CAMBIA v6 -->`. Todo lo demás sigue igual al v5 (los encabezados de estado, recortes y cifras de duración son del v5). Quedan para el animatic, cuando Gerson dé aviso del motor: V1, V3, V5, C1, C2 y §2.5. Hay que regrabar las escenas 1, 2, 3 y 9 y mover sus anclas en `linea.json` y `tomas_v5.md`.

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, IEP/IDL, 2013) · episodio 2, 1777–1850
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Pregunta central:** ¿Cuán endeudado nace un país que acaba de independizarse? <!-- CAMBIA v7 --> Suena hacia los 0:12 de voz (pedido de Gerson, 4 de diciembre) y se responde por partes: cuánto se debía adentro en la ESC 1 (más de catorce millones de la colonia y unos siete millones más de reclamos), cómo lo tomado se volvió deuda en la ESC 3 y cuánto quedó afuera en la ESC 5 (cerca de un millón ochocientas mil libras sin pagar).
**Pregunta de la segunda mitad:** «¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla?» (cierra la ESC 5; se responde en la ESC 9 y en la ESC 11).
**Palabra del episodio:** *saqueo patriota* (título de Quiroz, p. 130), a pantalla completa y quieta al final de la ESC 2.
**Duración estimada (v9):** ≈ 3800 palabras de voz (v8: ≈ 2640 con el mismo conteo) y ≈ 310 s de pausas escritas. A 3,15 palabras por segundo (A1) son ≈ 1210 s de habla: **≈ 25:20 de voz**, y en pantalla ≈ 25:35 con el segundo de apertura, las colas y la tarjeta. Pasa del máximo de unos 20 minutos (§14, G17) **por decisión de Gerson del 13 de diciembre** («No importa si el video se extiende bastante»). Escenas: s00 0:40 · s01 2:01 · s02 2:32 · s03 1:43 · s04 1:52 · s05 1:28 · s06 1:55 · s07 3:20 · s08 1:59 · s09 1:50 · s10 1:59 · s11 3:59. Es una estimación: se mide con la voz grabada.
**Duración de la v8 (para comparar):** 2565 palabras de voz (v4: 1912). Con la velocidad de habla medida en este episodio (3,15 palabras por segundo, sin pausas; A1), son ≈ 815 s de habla y 260 s de pausas escritas: **≈ 1075 s de voz (17:54)**, y en pantalla ≈ 18:08 con el segundo de apertura, las colas y la tarjeta. El v4 midió 13:18 en pantalla (A2): el v5 crece unos cinco minutos, entre explicaciones y aire. Es una estimación: se mide con la voz reconstruida. Cabe en el máximo de unos 20 minutos (§14), con poco margen.
**Estado:** versión 5 del 1 de diciembre de 2026 (paso 2c de `../DIRECCION_EXPEDIENTE.md` §18), sobre `guion-v4.md` y el informe del A2 (`revision_A2_2026-12-01.md`). **Es un manuscrito para que Gerson lo lea**: no se generó voz ni imagen. Qué cambió y por qué, la fe del escribano, las dudas y los `[VERIFICAR]`: `revision_manuscrito_v5.md`. Datos que acompañan a este guion, en esta misma carpeta: `linea.json` (la línea de tiempo: tramos, hitos, anclas), `planos_v5.md` (planos, transiciones, cámara y recursos), `tomas_v5.md` (qué voz se conserva y cuál se regraba) y `pendientes_reparto_v5.md` (lo que se le pide al reparto).
**Excepciones declaradas:** ninguna de pregunta tardía desde el v7 (la pregunta suena hacia los 0:12 de voz). Respiros largos dentro de la voz: manda `DIRECCION_EXPEDIENTE.md` §12 y §17.8.

**Recortes del A3 (2 de diciembre de 2026).** Se aplicaron los seis recortes que señaló la fe del escribano (`revision_manuscrito_v5_fe.md`, §6): pausas de acta y de vista de tramo a 4–4,5 s (se conservan los 6 s del muelle y los 5 s del arco de Quirós), fuera la frase de Sucre (ESC 3), el párrafo de Vizcarra (ESC 8), «Lo llamaron un mal mayor…» y «Los contratos de los comisionados se criticaron después…» (ESC 9) y «La de adentro venía de lejos.» (ESC 1). Los sellos de la ESC 9 van en orden de años (D4): Kinder (1826), La Fuente (1831 y 1843), los comisionados (1849, sin voz, en el respiro que sigue a «llegó a ministro de Hacienda») y La Mar al final, como excepción. Las menciones a Sucre, a Vizcarra y a esas frases en los bloques «Imagen» de abajo quedan sin efecto. Medido en el A3: `revision_A3_2026-12-02.md`.

## Cómo se lee este guion

- `[PAUSA n s]` va a la voz. `[SILENCIO 2s]` quita también la música (una sola vez, ESC 3).
- Los comentarios HTML no se leen (`narracion_construir.py` los quita): `<!-- NUEVA -->` y `<!-- CAMBIA -->` marcan lo que no está en la voz grabada; `<!-- AIRE: … -->` dice qué pasa en la imagen mientras la voz calla; `<!-- VERIFICAR: … -->` marca un dato de la voz que todavía no tiene página (después de la pasada de fe del 1 de diciembre no queda ninguno en la voz).
- **Línea** es la tabla de las piezas de cada escena: qué entra, **con qué palabras exactas de la voz** (`ancla_voz`), en qué año del riel y en qué carril, de qué bando es y con qué página. Sale de `linea.json`; si las dos difieren, manda el JSON. Un `[VERIFICAR]` en la columna del riel quiere decir que ese hito tiene algo sin confirmar (no siempre la fecha): el detalle está en el campo `verificar` de `linea.json`, y `python3 linea_comprobar.py` los lista. **Nada entra antes de su ancla** (§17.3): una pieza entra en la palabra que la nombra o hasta medio segundo después.
- Los textos de las fichas, de las actas, de los sellos y de las citas que este guion no cambia **siguen siendo los de `guion-v4.md`** (bloques «Corcho» e «Imagen» de cada escena), con la fe de `revision_manuscrito_v4_fe.md`. Aquí solo se escribe lo que cambia o lo que es nuevo.
- Formato para los scripts: igual que el v4 (`## ESC n — Título`, la voz entera bajo `**VO:**`, párrafos separados por una línea en blanco). Ninguna escena cambia de número: `sNN` sigue apuntando a la misma escena.

## Qué cambia del v4 al v5 (en corto)

1. **El marco.** La ESC 0 dice de entrada contra quién es la guerra y por qué se pide plata. La ESC 1 abre con el marco: 1820, llega San Martín; 1821, La Serna depone al virrey Pezuela (Q, p. 121) y se proclama la independencia; la guerra dura hasta 1824 (fechas: Markham 1892, pp. 245-279); el erario ya venía en ruinas por los préstamos de guerra del lado del rey (Q, p. 129). Después vienen las dos deudas.
2. **Los mecanismos.** Cada robo se explica por pasos: el secuestro (ESC 2), el reclamo y el billete sin respaldo (ESC 3), el bono que entrega 75 y deja una deuda de 100, y la usura (ESC 4), el contrabando de plata piña en barcos de guerra (ESC 6), el adelanto al 1 % mensual y los papeles que valían la quinta parte (ESC 8), el canje de 1849 y la comisión que los comisionados pidieron para ellos (ESC 9).
3. **La línea de tiempo es la columna** (§17.2). El corcho deja de ser un tablero con dos mitades y pasa a ser un riel de 1777 a 1850 con dos carriles: **arriba, AFUERA (Londres)**; **abajo, ADENTRO (el Perú)**. El riel mismo es el erario: las flechas que salen del Estado o llegan a él tocan el riel en su año, y ya no se amontonan en un cofre. El episodio recorre los mismos años tres veces y lo dice: por adentro (ESC 2–3), por afuera (ESC 4–5) y por mar (ESC 6).
4. **Nada entra antes de ser nombrado** (§17.3). Dos piezas del v4 entraban antes: la ficha de Quirós (se clavaba en la ESC 4 y la voz la nombra en la ESC 7) y la denuncia contra Kinder (ESC 5; la voz la dice en la ESC 9). Las dos se mudan a su ancla.
5. **Dos bandos** (§17.4): almagre para quien el libro investiga, añil para quien denunció o cuidó, marco partido para quien hizo las dos cosas (La Fuente). Los testigos, las autoridades y los perjudicados no llevan color.
6. **Mascotas con arco** (§17.6): diez apariciones en tres escalones, en orden, y una coda opcional.
7. **Utilería y expresiones** (§17.7), solo con hecho del libro.
8. **Lo que dejó abierto el A2:** el tablero recargado (87 piezas y 54 flechas a la vez) y la foto de Vidal que se metía en el cuadro de la ESC 9 se resuelven con el riel y con la regla del foco (ver «La línea del Ep. 2»).
9. **El puente al Ep. 3** termina en un hecho con página (los reclamos que casi no valían nada y la ley de 1850) y en una pregunta que el Ep. 3 responde.

Encadenamiento (entre escenas cabe «pero» o «por eso»):

```
ESC 0  Londres, 1822: un país en guerra firma un préstamo que entrega 75 de cada 100. ¿Cuán endeudado nace? Adentro se toman haciendas; afuera llega la mitad y se deja de pagar.
       → PERO ese contrato empieza dos años antes:
ESC 1  1820–1824: llega San Martín, cae el virrey, se proclama la independencia y la guerra sigue. La caja ya estaba en ruinas. Dos deudas.
       → POR ESO, con una guerra que pagar y sin dinero, los jefes tomaron lo que había:
ESC 2  El secuestro: se toman haciendas que no se pueden vender y terminan como premio. Cochrane se lleva la plata.
       → POR ESO a los que perdieron algo les quedó un reclamo:
ESC 3  Bolívar sigue el camino. Reclamos y billetes sin respaldo: lo tomado se vuelve deuda.
       → POR ESO, sin crédito adentro, se pide afuera (volvemos a 1822, por el carril de Londres):
ESC 4  El bono: llegan 75, se deben 100. Los que negocian tienen negocios propios.
       → PERO el segundo préstamo salió peor:
ESC 5  Llega la mitad, la bolsa cae, el Perú deja de pagar. ¿Con qué iba a pagar, y quién iba a cobrar por arreglarlo?
       → PERO antes de responder: en esos mismos años, la plata que sí había se iba por mar:
ESC 6  El contrabando de plata piña en barcos de guerra, y el prefecto que lo protegía.
       → POR ESO hay que ver quiénes mandaban (volvemos a 1826, solo por el carril de adentro):
ESC 7  Los caudillos: Bolívar se va, cae La Mar, La Fuente ordeña el sur para Gamarra, el adelanto de aduana, Salaverry a bayoneta.
       → PERO llegó otro caudillo, de Bolivia:
ESC 8  La Confederación, la venganza contra Otero y el segundo millón de premio. Londres sigue sin cobrar.
       → PERO en las islas estaba con qué pagar:
ESC 9  El guano: el primer contrato va a un antiguo socio del banquero de los préstamos, amigo del presidente.
       → PERO el Estado no esperó a venderlo, y los gobiernos duraban poco:
ESC 10 Los adelantos: el que vende el guano es el que presta, al 12 % anual, y cobra con papel que vale la quinta parte.
       → POR ESO, para volver a pedir afuera, había que arreglar Londres:
ESC 11 Castilla llega; el canje de 1849: la deuda se duplica, los comisionados cobran, caen los sellos. Adentro quedan los papeles que no valían nada.
```

**Curva de intensidad (v9):** `3 · 2 · 3 · 4 · 3 · 4 · 3 · 4 · 3 · 5 · 3 · 3`. Las escenas nuevas suben a 4 (ESC 7: la colecta y la bayoneta) y bajan a 3 (ESC 8) antes del pico de la ESC 9, que sigue siendo el único 5: la afinidad de la ESC 8 deja que el pico se note. La ESC 11 sube a 4 en el recorrido de los sellos y baja en el puente. (La curva de la biblia, `3·1·3·4·2·4·3·5·2·3`, la reescribe Dirección al pasar la v9 a la biblia.)

---

## La línea del Ep. 2

**Por qué.** El A2 puso 87 piezas y 54 flechas en un solo tablero: abierto entero no se leía, los rótulos de las flechas que llegaban al erario se pisaban y las piezas del Ep. 1 se confundían con las del Ep. 2 (`revision_A2_2026-12-01.md`, §5, n.º 2, 4 y 7). La línea ordena todo eso con una sola regla que el espectador aprende en la ESC 1: **a la derecha es después; arriba es Londres; abajo es el Perú**.

**El riel.** Una cinta horizontal de papel sobre el corcho sin fin, con marcas por año. Es el erario: lleva escrito, a la izquierda, `EL ERARIO · LA CAJA DEL ESTADO`. Tiene seis tramos (`linea.json`); el de la colonia va comprimido, y el de 1827–1839 se abre en la v9, porque ahora el episodio lo cuenta (ESC 7 y 8):

| Tramo | Años | Título en el riel | Escenas |
|---|---|---|---|
| t0 | 1777–1819 | Lo que deja la colonia (Ep. 1) | 1 |
| t1 | 1820–1822 | Una guerra sin caja | 0, 1, 2, 4 |
| t2 | 1823–1826 | Bolívar, Londres y el impago | 2, 3, 4, 5, 6, 7 |
| t3 | 1827–1839 | Los caudillos | 6, 7, 8, 11 |
| t4 | 1840–1848 | El guano | 9, 10, 11 |
| t5 | 1849–1850 | El arreglo | 11 |

**Los carriles.** Arriba del riel, `AFUERA · LONDRES`; abajo, `ADENTRO · EL PERÚ`. Son los dos lados de la mesa de las dos deudas del v4, ahora puestos sobre el tiempo. **Una sola pieza cambia de carril:** la ficha de Quirós, que aparece arriba en 1822–1825 y cruza en arco hasta abajo en 1840 (ESC 9). Es el viaje más largo del episodio, y por eso es el pico.

**El borde con el Ep. 1.** La marca de 1821 lleva una costura vertical y dos rótulos chicos, `← EP. 1 · LA COLONIA` y `EP. 2 · LA REPÚBLICA →`. A la izquierda de la costura, el papel del riel es más oscuro. Resuelve el pendiente 7 del A2. Lo que viene del Ep. 1 se une con hilo crudo, como en el v4 (cuatro hilos: el premio del virrey, La Serna, la plata piña y la barra del 41 %).

**El foco** (§17.3). En cuadro solo está encendido lo que la voz está diciendo: la pieza nombrada, su flecha y su rótulo. Todo lo demás del tramo baja a un 25 % de opacidad, y sus rótulos de flecha se ocultan. Nunca entran más de dos rótulos nuevos a la vez. **Tope de lectura:** en un plano cerrado, no más de ocho piezas encendidas.

**Vistas de tramo, en lugar del «corcho completo».** Al cierre de cada parte (ESC 3, 5, 7, 8, 10 y 11) la cámara se abre al tramo y se queda quieta. En esa vista **no hay rótulos de flecha**: se ven las fotos con su color de bando, los sellos de las actas y las barras de duración. Es un mapa de quién estuvo y qué le pasó; los detalles ya se leyeron de cerca.

**Las actas.** Se abren en una celda aparte (la cámara sale del riel al acta grande, que se llena con la voz) y vuelven al riel dobladas, colgadas de la foto de su dueño con un clip: se ve la pestaña con el bando y el sello. La fila de actas del v4, que obligaba a la cámara a bajar hasta el borde del tablero, desaparece: en la ESC 11 los sellos se recorren **viajando por el riel**, de 1826 a 1849, y la cámara se detiene en cada uno. Así la foto de Vidal (colgada del contrato de 1840) ya no entra en el cuadro de los sellos de La Fuente ni en el acta de La Mar: son otros años (pendiente 4 del A2).

**Los bandos** (§17.4). El color va en el marco de la foto, en la pestaña del acta y en su cabecera, con una palabra que no depende del color:

| Bando | Color | Palabra | Quiénes en el Ep. 2 (página en `pendientes_reparto_v5.md`) |
|---|---|---|---|
| Investigado | almagre | `INVESTIGADO` | Monteagudo, San Martín, Bolívar, Sucre, Paroissien, García del Río, Kinder, Robertson, Cochrane, Gamarra, Castilla, Quirós, Fonseca, Osma, Barreda, Echenique, Pezuela (Ep. 1) |
| Acusado, sin respaldo del autor | almagre rayado | `ACUSADO` | Riva-Agüero (decide Gerson: `revision_manuscrito_v5.md`, D3) |
| Denunció o cuidó | añil | `DENUNCIÓ` / `CUIDÓ` | Tudor, los peruanos del folleto de 1822, Olmedo y Paredes, Barrère, Vidal, Mendiburu (en este episodio), La Mar (`CUIDÓ`), Ulloa y Jorge Juan (Ep. 1) |
| Las dos cosas | marco partido | `DENUNCIÓ` + `INVESTIGADO` | **La Fuente** |
| Sin bando | papel, sin color | `TESTIGO`, o nada | Ricketts, Witt, Pickett, Clay (testigos); La Serna y el Congreso (autoridad); los perjudicados (realistas, iglesias, élite comercial, bonistas, gente común): estos, sin marco y sin mascota cerca |

**La exageración** (§11, §14, §17.7): La Fuente, cadena mediana, un par de lentes y un reloj de oro (ESC 6); Quirós, cadena chica y lentes en la esquina de arriba de su cartulina, sin tapar el nombre (ESC 9; pendiente 6 del A2); los comisionados, cadena chica y lentes sobre el collage (ESC 11). No llevan: Riva-Agüero (solo acusado), Kinder (sin cifra atribuida), Bolívar (recompensa del Congreso; decidido por Gerson, §15), Monteagudo, San Martín ni Cochrane (el libro no da monto). El detalle de utilería y expresiones va en cada escena.

**Quiroz** (§14): su medallón entra en el carril de abajo de la pantalla, fuera del riel, con el primer «Según Quiroz» de la ESC 1 y con su nombre completo en la ESC 11.

**RECREACIÓN** (§14): como en el v4, en todo papel generado que lleve un texto real. El v5 suma las expresiones nuevas de los retratos (La Fuente, Paroissien, Bolívar, Vidal), que llevan el rótulo mientras estén en cuadro.

**Soles de hoy:** como en el v4 (asterisco y `* conversión aproximada`).

## Las mascotas del Ep. 2: el arco

Diez apariciones, en tres escalones que no retroceden (§17.6). El gato lleva chistera chica en Londres y poncho en el Perú; el cuervo, nada (§4). **Ninguna aparece en las ESC 2 y 3**, ni cerca de las iglesias, los realistas, la gente común o el silencio. El cuervo, además, puede estar posado en una marca del riel en las vistas de tramo (presencia, no aparición). Cada aparición ocupa un respiro que ya existe: no agrega tiempo de voz.

| # | Escena · después de | Escalón | Qué hacen | Función de tono |
|---|---|---|---|---|
| M1 | ESC 0 · «En mil ochocientos veintiséis, el Perú dejó de pagar» (v7) | 1 · roba poquito | De las veinticinco monedas apartadas, el gato se lleva una, de puntillas, y la esconde bajo la chistera | relaja; presenta a los ladrones chicos antes que a los grandes |
| M2 | ESC 1 · «quién se llevó qué, y qué le pasó» | 1 · roba poquito | El cuervo se posa en la marca de 1821, ladea la cabeza, mira a cámara y se lleva la galleta del plato del investigador | mantiene; cierra la presentación del riel |
| M3 | ESC 4 · «impropios e incompatibles con su misión» | 1 · roba poquito | Mientras los dos puros echan humo, el gato se lleva la pluma del tintero del banquero; el cuervo lo mira | relaja; la travesura chica al lado del trato grande |
| M4 | ESC 5 · «comisiones, gastos e intereses cobrados de entrada» | 2 · se impresiona | El gato ve irse la mitad de las cien monedas, mira la suya y la guarda detrás de la espalda | potencia el asombro |
| M5 | ESC 5 · «sus bonos llegaron a caer a treinta» | 2 · se impresiona | Al cuervo se le cae la galleta del pico | potencia; baja medio segundo la tensión antes del respiro |
| M6 | ESC 6 · «una parte salía de contrabando» | 2 · nos roban a nosotros | En el muelle, el gato cuenta con la pata las barras que suben al barco; la red del bote se lleva también su pescado | relaja y potencia: hasta al ladrón chico le toca |
| M7 | ESC 9 · «al menos cincuenta por ciento» | 2 · se impresiona (pico) | **La sorpresa del gato** sobre fondo ocre, 1,4 s, corte seco de ida y de vuelta | potencia el pico; es la única sorpresa del episodio |
| M8 | ESC 10 · «papel que valía unos cinco» | 2 · nos roban a nosotros | El cuervo entrega su moneda en la ventanilla del consignatario y recibe un papel; lo mira, lo voltea, mira a cámara | potencia: el mecanismo de Clay, en chiquito |
| M9 | ESC 11 · «más que duplicaron esa ganancia en poco tiempo» | 3 · exageración: roba el que debía cuidar | El gato se frota los ojos, se saca la chistera y la pisa; el cuervo se tapa la cara con un ala | potencia la indignación sin subir la voz |
| M10 | ESC 11 · «llegó a ministro de Hacienda» | 3 · exageración: el ascenso del que robó | El gato cae tieso hacia atrás, con la mandíbula por el suelo; el cuervo se la sube con el pico, y los dos miran el sello | potencia; es el remate del arco, hervido continuo |

**Coda opcional** (no cuenta como escalón; decide Gerson, D5): después de «una acción correcta que otros líderes ignoraron», el gato mira la hacienda devuelta de La Mar, saca la moneda de la ESC 0 de debajo de la chistera y la deja sobre el riel. Cierra el círculo con el gancho; función: ternura.

---

## ESC 0 — Gancho: las dos orillas

**Cambio:** de «la independencia trajo libertad» a «también trajo una deuda mal hecha, pedida afuera y tomada adentro».
**Intensidad:** 3.
**Carga en la voz:** 1822, 75 de 100, la mitad, 1826 (4 en unos 38 s). La cifra de 1 200 000 libras pasa a la pantalla.

<!-- bucle: ¿cuán endeudado nace? Se siembran las dos orillas (lo pedido afuera y lo tomado adentro) sin decir la respuesta -->

**VO:**
Londres, octubre de mil ochocientos veintidós. [PAUSA 0,5s] Todavía en guerra con España, el Perú firma su primer préstamo extranjero.<!-- CAMBIA v7 --> [PAUSA 0,4s] Por cada cien libras que promete devolver, recibe setenta y cinco.<!-- CAMBIA v7 --> [PAUSA 1,2s]<!-- AIRE: cien monedas salen de Londres por la ruta del mar; a Lima llegan setenta y cinco -->

¿Cuán endeudado nace un país que acaba de independizarse?<!-- CAMBIA v7 --> [PAUSA 1s]<!-- AIRE: la ficha de la pregunta se clava entre las dos ciudades, con «endeudado» -->

Adentro, en Lima, el nuevo gobierno se quedaba con las haciendas de quienes seguían fieles a España.<!-- CAMBIA v7 --> [PAUSA 0,4s] Quiroz dice que los jefes de la independencia abusaron de la expropiación y del crédito en nombre de la causa patriota.<!-- CAMBIA v7 --> [PAUSA 1,2s]<!-- AIRE: las dos ciudades encendidas a la vez; la cita textual con su página -->

Y afuera, sumando ese préstamo y el siguiente, al Perú le llegó solo la mitad.<!-- CAMBIA v7 --> [PAUSA 0,4s] En mil ochocientos veintiséis, el Perú dejó de pagar.<!-- CAMBIA v7 --> [PAUSA 3,5s]<!-- AIRE: el sello del impago sobre la ruta; el mapa se pliega y se clava en el riel en 1822; M1, el gato y su moneda -->

**Línea** (propuesta; manda `linea.json` cuando Gerson la actualice: ver `gancho_v7_redaccion_2026-12-04.md`, §4):
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `contrato-1822` (y el mapa: Londres se enciende) | «Londres, octubre de mil ochocientos veintidós» | 1822-10 | afuera | — | Q, p. 138 |
| `cifra-1200000-libras` (solo pantalla) | «su primer préstamo extranjero» | 1822-10 | afuera | — | Q, p. 137 |
| `cien-monedas` (la ruta del mar) | «recibe setenta y cinco» | 1822-10 | afuera | — | Q, p. 138, n. 25 |
| ficha de la pregunta | «¿Cuán endeudado» | 1822 | — | — | — |
| Lima se enciende; una hacienda con su lacre (pieza nueva, adelantada de la ESC 2) | «el nuevo gobierno se quedaba con las haciendas» | 1821–1822 | adentro | — | Q, p. 130; p. 131 |
| cita `«EN NOMBRE DE LA CAUSA PATRIOTA» · Q, P. 130` | «en nombre de la causa patriota» | fuera del riel | — | — | Q, p. 130 |
| `marca-1825` | «sumando ese préstamo y el siguiente» | 1825-01 | afuera | — | Q, p. 139 |
| `sello-impago-1826` | «el Perú dejó de pagar» | 1826 | afuera | — | Q, pp. 136 y 140; V, p. 11 |

`silueta-abogado` y `recorte-lincolns-sun` pasan a la ESC 4. `balanza-libra-pesos` pasa a la ESC 4 o se quita (decide Gerson).

**Imagen y aire:**
- Primer cuadro del video: el mapa, con Londres arriba encendida y Lima abajo, apagada. Sin la tarjeta del Ep. 1 (si se quiere el puente, que se clave en el riel cuando el mapa se pliega, al final).
- «su primer préstamo extranjero»: el contrato aparece sobre Londres; `£1 200 000 · PRIMER PRÉSTAMO EXTRANJERO` como rótulo. La voz no dice la cifra.
- «recibe setenta y cinco»: cien monedas salen de Londres por la ruta del mar y a Lima llegan setenta y cinco; `SE COMPROMETE A DEVOLVER: 100 · RECIBE: 75`, con las veinticinco dentro del cuadro. **1,2 s sin voz.**
- La pregunta, en su ficha, se clava entre las dos ciudades con «endeudado» (±0,5 s). **1 s sin voz.**
- «Adentro, en Lima»: Lima se enciende; una hacienda recibe su lacre (una sola). Rótulo `LIMA · 1821–1822`.
- «en nombre de la causa patriota»: la cita textual, corta, con página: `«EN NOMBRE DE LA CAUSA PATRIOTA» · Q, P. 130`. Las dos ciudades encendidas a la vez. **1,2 s sin voz.**
- «sumando ese préstamo y el siguiente»: vuelve a Londres; `1822 + 1825: LLEGA EL 50 %` (en una sola línea).
- «dejó de pagar»: `IMPAGO · 1826` sobre la ruta; el mapa se pliega y se clava en el riel en 1822. **3,5 s sin voz**, con el gato (M1).

**Utilería y expresiones:** ninguna. Nadie tiene cara todavía.

**Fuente:** Q, p. 138 («El primer contrato de préstamo externo se firmó en octubre de 1822»); p. 130 (San Martín y Monteagudo expropiaron en el periodo 1821-1822 «sin conseguir la independencia definitiva del Perú»: de ahí «todavía en guerra con España»); p. 137 («El primer préstamo extranjero, por un monto de 1,2 millones de libras esterlinas»); p. 138, n. 25 («solamente adelantaba 75 de 100 libras contratadas»); p. 131 («Las propiedades agrícolas y urbanas confiscadas a españoles y criollos realistas»); p. 130 («los líderes y caudillos militares que apoyaron la causa emancipadora abusaron de la expropiación, las corruptelas y el crédito externo e interno en nombre de la causa patriota»: la voz es paráfrasis, sin comillas; en pantalla, entre comillas, solo «en nombre de la causa patriota», textual); p. 139 («De la suma nominal total de 1.816.000 libras, contratada por los dos préstamos, el gobierno peruano solamente recibió el 50 por ciento»); p. 136 (impagos «casi de inmediato»); p. 140 («el desastre del incumplimiento de los préstamos peruanos de 1826»); V, p. 11.

**Tomas:** se regraba entera (cambian siete de ocho frases).

---

## ESC 1 — Una guerra sin caja

**Cambio:** de «un préstamo raro en Londres» a «una guerra que ya venía sin plata de los dos lados, y un país que nace con dos deudas».
**Intensidad:** 2.
**Carga en la voz:** 1820, San Martín, Pezuela, 1821, La Serna, 1824, catorce millones, siete millones (8 en unos dos minutos; el marco reparte la carga en tres párrafos con respiro).

**VO:**
Ese préstamo de mil ochocientos veintidós tiene una historia, y empieza dos años antes.<!-- CAMBIA v8: «contrato» → «préstamo», el término del gancho (Escribano V0 n.º 10; Q, pp. 137-138) --><!-- NUEVA --> [PAUSA 1s]<!-- AIRE: la cámara viaja por el riel hacia atrás, de 1822 a 1820 -->

En mil ochocientos veinte, el general José de San Martín desembarcó en la costa del Perú con un ejército que venía de Chile.<!-- NUEVA --> [PAUSA 0,5s] Venía a terminar con el virreinato: el Perú gobernado por un virrey, en nombre de la Corona española.<!-- CAMBIA v6 --> [PAUSA 1,5s]

En Lima mandaba el virrey Joaquín de la Pezuela, con quien cerró el episodio anterior.<!-- NUEVA --> [PAUSA 0,4s] En mil ochocientos veintiuno lo depuso uno de sus propios generales, José de la Serna, que dirigió la última resistencia española.<!-- CAMBIA v6 --> [PAUSA 0,6s] Ese mismo año, San Martín entró en Lima y proclamó la independencia.<!-- NUEVA --> [PAUSA 0,5s] Pero faltaba ganarla: la guerra duró hasta fines de mil ochocientos veinticuatro.<!-- NUEVA --> [PAUSA 2s]<!-- AIRE: la barra de la guerra, 1820–1824, queda dibujada sobre el riel -->

Y una guerra hay que pagarla.<!-- NUEVA --> [PAUSA 0,4s] La caja del Estado, el erario, ya estaba en ruinas antes de que llegara San Martín.<!-- NUEVA --> [PAUSA 0,4s] Para pelear, las autoridades del virreinato les habían sacado préstamos a los comerciantes ricos de Lima: unos voluntarios, otros a la fuerza.<!-- NUEVA --> [PAUSA 2s]

Esta historia sigue dos deudas.<!-- CAMBIA v8: «De ahí salen» afirmaba una causa que el libro no da (Texto V0 cambio 1; G9) --><!-- NUEVA --> [PAUSA 0,5s] La deuda de adentro es la que un país tiene con su propia gente.<!-- CAMBIA --> [PAUSA 0,5s] La de afuera es la que tiene con acreedores extranjeros, como el préstamo de Londres.<!-- CAMBIA --> [PAUSA 1s]

En el episodio anterior vimos el crédito público de la colonia: los préstamos con interés que la élite le hacía al tesoro colonial.<!-- CAMBIA v6 --> [PAUSA 0,6s] Según Quiroz, el Perú independiente heredó más de catorce millones de pesos de deuda colonial, y aclara que era legítima: se debía de verdad. [PAUSA 1s]

Los primeros años de la república sumaron otros reclamos contra el Estado, sin pagar, por unos siete millones de pesos más.<!-- CAMBIA v8: «reclamo» se presenta aquí («contra el Estado»), antes de usarse en s03 (Enseñar V0; FLUJO §6) --> [PAUSA 2s]<!-- AIRE: los cuatro reclamos se leen -->

Entonces, el país nació con dos deudas. [PAUSA 0,4s] La de adentro venía de la colonia y de la guerra; la de afuera empezaba en Londres. [PAUSA 1s] Vamos a seguirlas año por año, hasta mil ochocientos cuarenta y nueve.<!-- NUEVA --> [PAUSA 0,4s] En cada caso vamos a anotar lo que se llevó cada uno y lo que le pasó después.<!-- CAMBIA v6 --> [PAUSA 4s]<!-- AIRE: el riel entero, de 1777 a 1850, vacío hacia la derecha; M2, el cuervo y la galleta -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `san_martin`, `barco-expedicion-1820` | «el general José de San Martín desembarcó en la costa del Perú» | 1820-09-08 | adentro | investigado | Markham 1892, p. 245; Q, pp. 130 y 132 |
| `tira-virreinato` | «Venía a terminar con el virreinato» | 1820 | adentro | — | DLE, s. v. *virreinato*, acep. 3 |
| `pezuela` | «el virrey Joaquín de la Pezuela» | 1816 → 1821 | adentro | investigado | Q, p. 120 |
| `la_serna`, `flecha-cargo-lo-depone-1821` | «lo depuso uno de sus propios generales, José de la Serna» | 1821-01-29 | adentro | — | Q, p. 121; Markham 1892, p. 248 |
| `marca-proclamacion` | «proclamó la independencia» | 1821-07-28 | adentro | — | Markham 1892, p. 250; Q, p. 130 (San Martín en 1821-1822, «sin conseguir la independencia definitiva») |
| `barra-la-guerra` | «la guerra duró hasta fines de mil ochocientos veinticuatro» | 1820 → 1824 | adentro | — | Markham 1892, pp. 245 y 279; Q, p. 133 (Bolívar, «cabeza de la campaña final que venció al ejército realista») |
| `rotulo-erario`, `riel-gastado` | «La caja del Estado, el erario» | 1816 → 1821 | adentro | — | Q, p. 129 («los recursos fiscales colapsaban») |
| `elite_comercial_lima`, `flecha-despojo-prestamos-de-guerra` | «les habían sacado préstamos a los comerciantes ricos de Lima» | 1816 → 1821 [VERIFICAR] | adentro | — | Q, p. 129 |
| `rotulo-adentro`, `rotulo-afuera` | «La deuda de adentro es la que un país tiene con su propia gente» | 1822 | adentro | — | definición nuestra; Q, pp. 135-136 |
| `pagare-credito-publico`, `acreedores_credito_publico` | «el crédito público de la colonia» | 1777 → 1815 | adentro | — | Q, pp. 115 y 119 |
| `medallon-quiroz` | «Según Quiroz, el Perú independiente heredó» | fuera del riel | — | — | — |
| `legajo-14-millones` | «más de catorce millones de pesos de deuda colonial» | 1821 | adentro | — | Q, p. 136 |
| `cuatro-reclamos` | «otros reclamos sin pagar, por unos siete millones de pesos más» | 1821 → 1827 [VERIFICAR] | adentro | — | Q, p. 135 |
| `vista-riel-completo` | «Vamos a seguirlas año por año» | fuera del riel | — | — | — |

**Imagen y aire:**
- **El marco se dibuja sobre el riel, que aquí se presenta.** Con «dos años antes» la cámara retrocede de 1822 a 1820 (`pesado`). Cada frase clava una sola cosa: el barco de la expedición y la foto de San Martín (1820); la foto de Pezuela, que viene del tablero del Ep. 1, y la de La Serna con la flecha de cargo `LO DEPONE, 1821` (es la misma flecha con que cerró el Ep. 1: aquí cruza la costura); la marca `28 DE JULIO DE 1821 · SE PROCLAMA LA INDEPENDENCIA`; y una barra de duración, `LA GUERRA · 1820–1824`, que se dibuja mientras la voz dice «duró hasta fines de mil ochocientos veinticuatro». Con «virreinato», la tira `VIRREINATO = TERRITORIO QUE GOBIERNA UN VIRREY EN NOMBRE DE LA CORONA`.
- «el erario»: en el borde izquierdo del riel se escribe a máquina `EL ERARIO · LA CAJA DEL ESTADO`. Desde ese momento, el riel es la caja. Con «en ruinas», el papel del riel se ve gastado y con remiendos entre 1816 y 1821; no vuelve a verse entero hasta 1840.
- «unos voluntarios, otros a la fuerza»: flecha de despojo, corta, de la nota `COMERCIANTES Y NOBLEZA DE LIMA` al riel: `PRÉSTAMOS DE GUERRA` (y debajo, chico, `DEL VIRREINATO`). Es la primera flecha del episodio, y el espectador la vuelve a ver, del otro bando, en la ESC 2.
- Las dos deudas: los dos carriles reciben su nombre con la voz, `ADENTRO · EL PERÚ` (abajo) y `AFUERA · LONDRES` (arriba). Con «acreedores extranjeros», la tira `ACREEDOR = AQUEL A QUIEN SE LE DEBE`. El legajo de los catorce millones y los cuatro reclamos, como en el v4, cuelgan del carril de abajo.
- «Vamos a seguirlas año por año»: la cámara se abre al riel completo (`solemne`), de 1777 a 1850, casi vacío a la derecha de 1822. **5 s sin voz.** Es la única vez que se ve todo el camino antes de recorrerlo (`CLAUDE.md` §4, el movimiento guía: el destino se anuncia antes de llegar).

**Utilería y expresiones:** Pezuela conserva la cadena grande y los lentes que le puso el Ep. 1 (Q, pp. 121, 123 y 124). La Serna y San Martín, nada.

**Fuente:** el marco, Q, p. 120 (Pezuela, 1816–1821, «el penúltimo virrey español»), p. 121 (depuesto «mediante el que quizás fuera el primer golpe militar moderno en el Perú», «liderado por el general liberal español José de la Serna (1821-1824), comandante de la última resistencia contra las invasoras fuerzas emancipadoras»), p. 129 («Los crecientes gastos militares exigían que las autoridades impusieran préstamos públicos voluntarios o forzados a los ricos comerciantes y a la nobleza de Lima»; «los recursos fiscales colapsaban»), p. 130 (San Martín y Monteagudo, 1821–1822, «sin conseguir la independencia definitiva del Perú»), p. 132 (Cochrane, «comandante de la flota "libertadora" chilena») y p. 133 (Bolívar, «cabeza de la campaña final que venció al ejército realista»). **Quiroz no da** el desembarco de 1820, el día de la proclamación ni el fin de la guerra: las tres fechas, y el día del golpe contra Pezuela (29 de enero de 1821), salen de Clements R. Markham, *A History of Peru* (Chicago, 1892), pp. 245, 248, 250 y 279, abierto y cotejado el 1 de diciembre de 2026 (`fuentes.md`, «Pasada de fe del guion v5»). Las dos deudas, como en el v4: Q, pp. 115, 119, 135 y 136.

**Tomas:** se regraba (escena nueva en su primera mitad). Detalle en `tomas_v5.md`.

---

## ESC 2 — Saqueo patriota

**Cambio:** de «los libertadores» a «los libertadores también tomaron, y lo tomado no llenó la caja: terminó de premio».
**Intensidad:** 3.
**Carga en la voz:** 1821–1822, San Martín, Monteagudo, 1822, secuestro, dos millones, Echenique, Cochrane (8). Presenta *secuestro* y *realistas*.

**VO:**
Con una guerra que pagar y sin dinero, los jefes de la independencia tomaron lo que había. [PAUSA 1s] De cada uno vamos a preguntar tres cosas: ¿qué hizo?, ¿cuánto se llevó?, ¿qué le pasó?<!-- CAMBIA v9: «dinero» repetía la frase anterior («sin dinero») --><!-- NUEVA 5-dic: las tres preguntas en negro (Nivel Ep. 1, A4) --> [PAUSA 1s]<!-- CAMBIA v7: se quita «Según Quiroz, abusaron de la expropiación en nombre de la causa patriota», que ahora dice el gancho; se corta de la toma actual -->

Entre mil ochocientos veintiuno y mil ochocientos veintidós, San Martín y su ministro Bernardo Monteagudo expropiaron a la élite comercial de Lima. [PAUSA 0,6s] Algunos peruanos indignados protestaron. [PAUSA 0,3s] Según ellos, Monteagudo mandaba sacar los tesoros de las iglesias, no para salvar a la patria sino para pagar espías y obras inútiles. [PAUSA 0,8s] En mil ochocientos veintidós lo expulsaron de Lima. [PAUSA 0,6s] Tres años después murió asesinado allí mismo, probablemente por orden de sus enemigos políticos.<!-- NUEVA v9: contesta «¿qué le pasó?» de Monteagudo (Q, p. 130, n. 4; contexto C26) --> [PAUSA 4,5s]<!-- AIRE: acta de Monteagudo y su sello -->

El método tenía nombre: secuestro.<!-- NUEVA --> [PAUSA 0,5s] El Estado se quedaba con las haciendas y las casas de los realistas, los españoles y criollos fieles a España.<!-- CAMBIA v6 --> [PAUSA 0,6s] Se valoraron en unos dos millones de pesos.<!-- CAMBIA --> [PAUSA 3s]<!-- AIRE: cinco haciendas distintas, una por una, reciben su lacre -->

La idea era venderlas para llenar la caja.<!-- NUEVA --> [PAUSA 0,4s] Pero el secuestro espantó la inversión y empeoró la economía, y así eran difíciles de vender: no sirvieron para aumentar los ingresos del Estado.<!-- CAMBIA v6 --> [PAUSA 0,8s] Con los años, la mayor parte se entregó a oficiales que pedían recompensa por la guerra. [PAUSA 1s]

La cuenta queda así: el dueño perdió su hacienda, el Estado no cobró casi nada, y la tierra terminó en manos de un oficial.<!-- NUEVA --> [PAUSA 3s]<!-- AIRE: los tres pasos del secuestro, quietos -->

En el episodio anterior, el premio era lo que se llevaba el virrey. [PAUSA 0,5s] Ahora el premio era una hacienda. [PAUSA 0,8s] Entre los oficiales premiados estuvo José Rufino Echenique. [PAUSA 2s]

Tampoco se salvó la plata que el gobierno de San Martín había juntado.<!-- NUEVA --> [PAUSA 0,4s] Se la llevó el almirante Thomas Cochrane, el jefe de la flota chilena de la expedición.<!-- NUEVA --> [PAUSA 0,4s] Sus servicios habían quedado sin pagar, y se apropió de la plata en barras.<!-- CAMBIA v8: «se cobró» daba un motivo como hecho; Q, p. 132 (Escribano V0 n.º 8; G10) --> [PAUSA 0,6s] De Monteagudo y de Cochrane, Quiroz no da el monto.<!-- NUEVA v8: paga en voz la segunda de las tres preguntas («¿cuánto dinero se llevó?»), Q, pp. 130-132 sin monto (Escribano V0 n.º 7; cotejo v8 n.º 4, que pidió pagar la promesa donde toca; G13) --><!-- NUEVA --> [PAUSA 3s]<!-- AIRE: la fragata se va con las barras; la marca del riel queda vacía -->

En las provincias, los jefes locales repetían esos abusos.<!-- NUEVA v9 (Q, p. 132; contexto C01) --> [PAUSA 0,5s] En Sayán, en mil ochocientos veintiuno, cincuenta y ocho testigos confirmaron que el capitán Juan Delgado se enriquecía a costa de la gente del lugar y del Estado.<!-- NUEVA v9 (Q, p. 132) --> [PAUSA 0,6s] En Chincha Baja, en mil ochocientos veinticinco, veintinueve vecinos acusaron a su gobernador, un protegido del general La Fuente, de quedarse con su ganado y sus bienes.<!-- NUEVA v9 (Q, p. 133; el gobernador es Juan Pablo Santa Cruz: su nombre va solo en pantalla, para que no se confunda con el mariscal Andrés de la ESC 8) --> [PAUSA 0,5s] Para ellos era un despotismo peor que el de los españoles.<!-- NUEVA v9 (Q, p. 133: «una forma de despotismo que consideraban era peor que el de los españoles») --> [PAUSA 3s]<!-- AIRE: dos pueblos se encienden fuera de Lima, Sayán y Chincha Baja, cada uno con su número de testigos -->

Quiroz le puso un nombre a todo esto. [PAUSA 1s] Saqueo patriota. [PAUSA 2,5s]

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `monteagudo`, `flecha-cargo-su-ministro`, `flecha-despojo-expropia` | «San Martín y su ministro Bernardo Monteagudo» | 1821 → 1822 | adentro | investigado | Q, p. 130 |
| `vecinos_lima`, `flecha-denuncia-pagar-a-espias` | «Algunos peruanos indignados protestaron» | 1822 | adentro | denunció o cuidó | Q, p. 131 y n. 5 |
| `iglesias`, `flecha-despojo-tesoros-de-iglesias` | «mandaba sacar los tesoros de las iglesias» | 1822 | adentro | — | Q, p. 131 y n. 5 (según el folleto) |
| `acta-monteagudo`, `sello-expulsado-1822` | «lo expulsaron de Lima» | 1822 | adentro | investigado | Q, p. 130, n. 4; Markham 1892, p. 255 |
| `tira-secuestro`, `juzgado-de-secuestros` | «El método tenía nombre: secuestro» | 1821 | adentro | — | Q, p. 131; p. 132, n. 7 |
| `realistas`, `hacienda-canaveral`, `hacienda-vina`, `hacienda-portada`, `hacienda-huerta`, `casona-lima` | «las haciendas y las casas de los realistas» | 1821 [VERIFICAR] | adentro | — | Q, p. 131 |
| `cifra-2-millones` | «unos dos millones de pesos» | 1821 | adentro | — | Q, p. 131 |
| `letrero-se-vende`, `flecha-flujo-casi-nada-a-la-caja` | «eran difíciles de vender» | 1821 | adentro | — | Q, p. 131 |
| `oficiales_premiados`, `flecha-flujo-haciendas-como-premio` | «se entregó a oficiales que pedían recompensa por la guerra» | 1821 [VERIFICAR] | adentro | investigado | Q, pp. 131-132 |
| `tira-tomar-no-vender-premiar` | «La cuenta queda así» | 1821 | adentro | — | Q, p. 131 |
| `hilo-crudo-premio-del-virrey` | «el premio era lo que se llevaba el virrey» | 1821 | adentro | — | Ep. 1 (Q, p. 122) |
| `echenique` | «José Rufino Echenique» | 1821 [VERIFICAR] | adentro | investigado | Q, p. 132; p. 168 |
| `cochrane`, `fragata-chilena`, `barras-de-plata`, `flecha-despojo-se-cobra-en-plata` | «el almirante Thomas Cochrane» | 1821 [VERIFICAR] | adentro | investigado | Q, p. 132; Markham 1892, pp. 250-251 (el año) |
| `palabra-saqueo-patriota` | «Saqueo patriota.» | fuera del riel | — | — | Q, p. 130 |

**Imagen y aire:**
- **El secuestro, en tres pasos que se acumulan** (es el mecanismo de la escena; `CLAUDE.md` §8, tablero que acumula). Paso 1, con «El Estado se quedaba»: cinco propiedades distintas entran una por una (un cañaveral con su trapiche, una viña, una casa-hacienda con portada, una huerta con acequia y una casona de Lima con balcón), y cada una recibe un lacre: `SECUESTRADA`. Arriba, la tira `SECUESTRO = EL ESTADO EMBARGA LOS BIENES DE UN ENEMIGO Y SE QUEDA CON ELLOS` y, chica, `JUZGADO DE SECUESTROS`. Paso 2, con «difíciles de vender»: el letrero `SE VENDE` cuelga de las cinco y ninguna se mueve; del grupo al riel sale una flecha de flujo que se queda punteada: `CASI NADA A LA CAJA`. Paso 3, con «se entregó a oficiales»: las cinco viajan en arco a la nota de los oficiales premiados, `HACIENDAS COMO PREMIO`. Con «La cuenta queda así», los tres pasos quedan a la vista, en fila, con una palabra cada uno: `TOMAR` · `NO VENDER` · `PREMIAR`. **3 s sin voz.**
- Sin personas en las haciendas: no se dibuja a nadie trabajando ni desalojado (respeto en lo humano; las haciendas de la costa tenían trabajadores esclavizados y el guion no habla de ellos).
- «el almirante Thomas Cochrane»: su foto (o su silueta, si no hay retrato con licencia) se clava en 1821, con una fragata de la escuadra chilena. Las barras de plata apiladas sobre el riel, `RESERVAS DE PLATA EN BARRAS`, suben a la fragata, y el barco sale del cuadro hacia la izquierda, por el mar. Flecha de despojo: `SE COBRA EN PLATA`. La marca del riel queda vacía, con el contorno de las barras. **3 s sin voz.**
- Lo demás (Monteagudo, el folleto, el acta, el premio del virrey, Echenique y la palabra del episodio), como en el v4.

**Mascotas:** ninguna (iglesias, realistas).

**Utilería y expresiones:** Cochrane lleva las barras bajo el brazo, como recorte pegado; no lleva cadena ni lentes, porque el libro no da monto (Q, p. 132: «se apropió de las reservas de plata en barras»). Monteagudo y San Martín, nada.

**Fuente:** Q, p. 131 («La política de secuestros inaugurada por Monteagudo…»; las propiedades «agrícolas y urbanas confiscadas a españoles y criollos realistas, fundamentalmente en la región de la costa central», «valorizadas en aproximadamente dos millones de pesos»; «Esta política provocó mayores problemas económicos y una caída de la inversión. Bajo estas condiciones, las propiedades confiscadas eran difíciles de vender sin poder así aumentar los débiles ingresos públicos»; «la mayor parte de los bienes expropiados se otorgó a oficiales militares»); p. 132, n. 7 (el Juzgado de Secuestros, AGN); p. 132 (Cochrane, «cuyos servicios navales y gastos habían quedado impagos, se apropió de las reservas de plata en barras que habían sido penosa y prepotentemente acumuladas durante el gobierno de San Martín»; «también se vio beneficiado con la captura y secuestro de naves mercantes peruanas»). Lo demás, como en el v4.

**Tomas:** se regraba (nueve frases nuevas o cambiadas). Detalle en `tomas_v5.md`.

---

## ESC 3 — Lo tomado se vuelve deuda

**Cambio:** de «lo que se llevaron se perdió» a «quedó escrito como reclamo, y lo pagará después la gente común, más caro».
**Intensidad:** 4.
**Carga en la voz:** 1824, Bolívar, Callao, 1826, un millón, Sucre (6). Presenta el reclamo y el billete sin respaldo.

**VO:**
En mayo de mil ochocientos veinticuatro, el cónsul de Estados Unidos llamó invasores a los que vinieron a proclamar la libertad y la independencia. [PAUSA 3s]<!-- AIRE: los adjetivos de Tudor -->

Para entonces mandaba Simón Bolívar.<!-- NUEVA --> [PAUSA 0,4s] San Martín ya se había ido del Perú, y Bolívar llegó para la campaña final: la que venció al ejército realista.<!-- CAMBIA v6 --> [PAUSA 0,6s] Siguió el mismo camino.<!-- CAMBIA --> [PAUSA 0,5s] Confiscó los bienes de los que se habían refugiado en la fortaleza del Callao, el último bastión realista. [PAUSA 0,5s] Y ordenó tomar los adornos de plata de las iglesias para mantener al ejército. [PAUSA 0,8s] Desde el Cuzco, su prefecto, el general Agustín Gamarra, le informó que ya había expropiado y cargado de impuestos los bienes eclesiásticos.<!-- NUEVA v9: presenta a Gamarra (Q, p. 134; contexto C02) --> [PAUSA 0,4s] Y le presentó quinientas ochenta medallas acuñadas en su honor, ochenta de ellas de oro.<!-- NUEVA v9 (Q, p. 134: «ochenta medallas de oro y quinientas de plata»; la suma, 580, es nuestra y evita repetir «plata» de la frase anterior) --> [PAUSA 0,8s] En mil ochocientos veintiséis, con el Estado en extrema penuria y endeudado, el Congreso recompensó a Bolívar con más de un millón de pesos.<!-- CAMBIA v9: «lo recompensó» → «recompensó a Bolívar»; con Gamarra en la frase anterior, «lo» quedaba ambiguo --> [PAUSA 4,5s]<!-- AIRE: acta de Bolívar y su sello -->

Falta ver qué pasó con los que perdieron algo.<!-- NUEVA --> [PAUSA 0,5s] Al dueño de una casa secuestrada, o al comerciante obligado a prestar, le quedaba un reclamo contra el Estado.<!-- NUEVA --> [PAUSA 0,5s] A veces le daban un billete del gobierno: un papel que prometía pagar después.<!-- NUEVA --> [PAUSA 0,6s] El Estado no pagaba, y emitía más billetes sin respaldo adecuado.<!-- CAMBIA v8: conserva la cautela, Q, p. 135 (Escribano V0 n.º 18; G11) --><!-- CAMBIA --> [PAUSA 0,5s] Así perdió el crédito en su propio país: ya nadie quería prestarle.<!-- CAMBIA --> [PAUSA 2s]<!-- AIRE: el billete pierde color; la pila de adentro crece -->

Quiroz ve ahí el primer ejemplo de una costumbre: tapar el saqueo con más deuda pública. [PAUSA 0,6s] Esa deuda la terminaría pagando la gente común, y más cara. [SILENCIO 2s]

Entonces, lo que se tomó en nombre de la patria no desapareció: se volvió deuda. [PAUSA 4s]<!-- AIRE: vista del tramo 1820–1826, carril de adentro -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `tudor`, `carta-tudor` | «el cónsul de Estados Unidos llamó invasores» | 1824-05-03 | adentro | denunció o cuidó | Q, p. 135 y n. 18 |
| `bolivar`, `marca-san-martin-se-va`, `marca-llega-bolivar`, `flecha-denuncia-invasores` | «Para entonces mandaba Simón Bolívar» | 1823 → 1826 | adentro | investigado | Q, pp. 133, 134 y 138; Markham 1892, pp. 255-256 y 265 |
| `real-felipe`, `flecha-despojo-confisca-en-el-callao` | «la fortaleza del Callao, el último bastión realista» | 1824 → 1825 | adentro | — | Q, p. 133 |
| `caliz-candelero`, `flecha-despojo-plata-de-las-iglesias` | «los adornos de plata de las iglesias» | 1824 → 1825 [VERIFICAR] | adentro | — | Q, p. 134 |
| `congreso`, `flecha-dinero-1-millon`, `acta-bolivar`, `sello-recompensado-1826` | «el Congreso lo recompensó con más de un millón de pesos» | 1826 | adentro | investigado | Q, p. 133 |
| `papeles-reclamo`, `recibo-prestamo-forzoso` | «le quedaba un reclamo contra el Estado» | 1821 → 1845 | adentro | — | Q, pp. 135 y 169; V, p. 20 |
| `billete-del-gobierno` | «un billete del gobierno» | 1821 → 1845 | adentro | — | Q, pp. 135 y 169 |
| `cascada-de-billetes`, `tira-sin-respaldo` | «emitía más billetes sin respaldo» | 1821 → 1845 | adentro | — | Q, p. 135 |
| `mano-cierra-cofre` | «ya nadie quería prestarle» | 1826 | adentro | — | Q, p. 135 |
| `hojas-deuda-publica`, `pila-adentro` | «tapar el saqueo con más deuda pública» | 1826 | adentro | — | Q, p. 136 |
| `gente_comun`, `flecha-deuda-se-pagara-despues` | «la terminaría pagando la gente común» | 1826 → 1850 | adentro | — | Q, p. 136 |
| `respuesta-se-volvio-deuda` | «se volvió deuda» | fuera del riel | — | — | — |

**Imagen y aire:**
- «San Martín ya se había ido»: sobre el riel, sin voz, dos marcas chicas: `1822 · SAN MARTÍN DEJA EL PERÚ` y `1823 · LLEGA BOLÍVAR` (Quiroz solo da el orden, p. 138; los años salen de Markham 1892: San Martín renuncia el 20 de septiembre de 1822 y zarpa a Valparaíso, pp. 255-256; Bolívar desembarca en el Callao el 1 de septiembre de 1823, p. 265). La foto de San Martín baja de opacidad; la de Bolívar se clava.
- **El reclamo y el billete** (el mecanismo de la escena). De cada cosa tomada en las ESC 2 y 3 (una hacienda, el recibo de un préstamo forzoso) sale un papel que cuelga del carril de abajo con una chinche: `RECLAMO`. Con «un billete del gobierno», uno de esos papeles se vuelve billete: `VALE POR… · EL ESTADO PAGARÁ`. Con «emitía más billetes sin respaldo», los billetes se multiplican en cascada y pierden color al mismo tiempo (`pesado`; el color baja, el papel no se deforma). Tira: `SIN RESPALDO = NO HAY CON QUÉ PAGARLO`. Con «ya nadie quería prestarle», una mano de comerciante (recorte, sin cara) cierra su cofre.
- «tapar el saqueo»: como en el v4, las hojas `DEUDA PÚBLICA` cubren los papeles de lo tomado. `[SILENCIO 2s]`: nada se mueve.
- «la terminaría pagando la gente común»: de la pila sale una flecha de deuda **larga**, que corre por el carril de abajo hacia la derecha y se pierde fuera del cuadro: `SE PAGARÁ MÁS CARO`. Llega a 1850 en la ESC 11. La nota `LA GENTE COMÚN` va sin recorte de exageración y sin mascota.
- **Vista del tramo** en la cola de 5 s: 1820–1826 por el carril de adentro, quieta, sin rótulos de flecha: las fotos con su marco almagre, los dos sellos (`EXPULSADO`, `RECOMPENSADO`) y la pila.
- Tudor, el Callao, el cáliz, el Congreso, el acta de Bolívar y Sucre con su hilo crudo a La Serna, como en el v4.

**Mascotas:** ninguna (iglesias, gente común, silencio).

**Utilería y expresiones:** Bolívar sin cadena (Gerson, §15). Su expresión es la del retrato; la de ansiedad va en la ESC 5, con su página.

**Fuente:** Q, p. 135 («préstamos obligatorios e impagos, asignados principalmente a comerciantes locales y extranjeros, así como la emisión de billetes sin respaldo adecuado, tuvieron como resultado la rápida pérdida de fuentes de crédito interno»; n. 19, la lista de 1837 de las «personas acotadas en el empréstito de los 100,000 pesos»; los «reclamos de proveedores locales y propietarios expropiados»); p. 169 (la deuda por «expropiaciones y préstamos forzosos» que «no había sido reconocida, o había sido garantizada con billetes gubernamentales extremadamente depreciados»); p. 133 (Bolívar, «cabeza de la campaña final que venció al ejército realista»); p. 138 (Riva-Agüero, entre la partida de San Martín y el arribo de Bolívar). Lo demás, como en el v4.

**Tomas:** se regraban las dos tomas de la escena (antes y después del silencio). Detalle en `tomas_v5.md`.

---

## ESC 4 — El primer préstamo

**Cambio:** de «el préstamo era la salida» a «el préstamo dejaba una deuda de cien y entregaba setenta y cinco, y los que lo negociaron hacían negocio propio».
**Intensidad:** 3.
**Carga en la voz:** 1822, Paroissien, Kinder, seis por ciento, 1823, Riva-Agüero, cien mil pesos, La Fuente (8). Presenta el bono, su precio y la usura.

**VO:**
Sin crédito adentro, quedaba pedir afuera.<!-- CAMBIA --> [PAUSA 0,5s] Volvamos a mil ochocientos veintidós, a Londres.<!-- NUEVA --> [PAUSA 1,5s]<!-- AIRE: la cámara retrocede por el riel de 1826 a 1822 y sube al carril de afuera --> El primer préstamo lo negociaron dos enviados y amigos de San Martín; uno era el médico británico James Paroissien. [PAUSA 0,6s] El contratista fue un banquero de Londres, Thomas Kinder. [PAUSA 2,5s]

Kinder vendía el préstamo en bonos. [PAUSA 0,4s] Un bono es un papel de deuda que se compra y se vende, y su precio se cuenta sobre cien. [PAUSA 0,8s] Quien lo compraba le prestaba al Perú, y el Perú prometía devolverle cien libras, con un interés del seis por ciento al año.<!-- NUEVA --> [PAUSA 1,5s]

El abuso estaba en lo que se entregaba.<!-- NUEVA --> [PAUSA 0,4s] Por cada bono de cien, al Perú le llegaban setenta y cinco; pero quedaba debiendo las cien completas, al seis por ciento.<!-- NUEVA --> [PAUSA 2s]<!-- AIRE: la barra de cien y la de setenta y cinco, una sobre otra --> Por eso un abogado de la Corona británica opinó que el contrato del préstamo era nulo en la práctica.<!-- CAMBIA v7 --> [PAUSA 0,4s] Habló de usura:<!-- CAMBIA v9: «el abogado» repetía la frase anterior --> un interés excesivo, mayor que el que la ley permitía.<!-- CAMBIA v7 --> [PAUSA 2,5s]

Mientras negociaba con Kinder en nombre del Perú, Paroissien hacía negocios privados con el mismo Kinder. [PAUSA 0,6s] Quiroz llama a esos tratos impropios e incompatibles con su misión. [PAUSA 3,5s]<!-- AIRE: los dos puros; M3, el gato y la pluma -->

El Congreso aprobó el préstamo en mil ochocientos veintitrés, con José de la Riva-Agüero como primer presidente del Perú. [PAUSA 0,6s] Lo había puesto ahí un golpe de los jefes del ejército. [PAUSA 0,4s] También recibió el grado militar más alto, aunque no había peleado en ninguna batalla.<!-- NUEVA v9: cómo se llegaba a presidente (Q, p. 138, y p. 145, «el primer pronunciamiento o golpe militar que llevó a Riva-Agüero a la presidencia en 1823»; contexto C04) --> [PAUSA 0,6s] A Riva-Agüero lo acusaron de presionar por una ley que le diera cien mil pesos del préstamo y valiosas tierras del Estado. [PAUSA 0,5s] Según la acusación, eran para él y para sus socios. [PAUSA 0,6s] Uno de sus acusadores fue el general La Fuente, que había ayudado a ponerlo ahí y después lo había depuesto.<!-- CAMBIA v9: suma que La Fuente estuvo en el golpe que lo hizo presidente (Q, p. 145). Lo puso, lo depuso y lo acusó: la red de la ESC 7 empieza aquí --><!-- CAMBIA v8: hay dos «depuso» en el episodio; Q, p. 138, n. 27 (Escribano V0 n.º 9) --> [PAUSA 4s]<!-- AIRE: La Fuente con su marco partido, por ahora solo la mitad añil -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `panorama-city-1822` | «Volvamos a mil ochocientos veintidós, a Londres» | 1822 | afuera | — | — |
| `garcia_del_rio`, `paroissien`, `flecha-cargo-enviado-a-londres` | «dos enviados y amigos de San Martín» | 1822-09 | afuera | investigado | Q, p. 137 y n. 23-24 |
| `kinder`, `acta-kinder` | «un banquero de Londres, Thomas Kinder» | 1822-10 | afuera | investigado | Q, p. 137 |
| `bono-precio-en-blanco` | «Un bono es un papel de deuda» | 1822-10 | afuera | — | definición nuestra; V, p. 11 |
| `rotulo-debe-100`, `rotulo-6-por-ciento` | «prometía devolverle cien libras» | 1822-10 | afuera | — | Q, p. 137; p. 138, n. 25 |
| `barras-100-y-75`, `flecha-dinero-solo-75-de-cada-100` | «al Perú le llegaban setenta y cinco» | 1822-10 | afuera | — | Q, p. 138, n. 25 |
| `silueta-abogado`, `recorte-lincolns-sun` (vienen del gancho, v7) | «un abogado de la Corona británica» | 1823-02-20 [VERIFICAR] | afuera | — | Q, p. 138 y n. 25 |
| `tira-usura` | «habló de usura» | 1823-02-20 | afuera | — | Q, p. 138 y n. 25; DLE, s. v. *usura*, aceps. 1 y 3 |
| `flecha-negocio-negocios-privados`, `puros-x2`, `apreton-de-manos` | «hacía negocios privados con el mismo Kinder» | 1822 | afuera | — | Q, p. 137 |
| `riva_aguero`, `congreso` | «José de la Riva-Agüero como primer presidente del Perú» | 1823 | adentro | acusado | Q, p. 138 |
| `flecha-dinero-acusada-100000-tierras` | «cien mil pesos del préstamo y valiosas tierras del Estado» | 1823 | adentro | — | Q, p. 138 y n. 27 |
| `la_fuente`, `flecha-cargo-lo-depone-1823`, `flecha-denuncia-dilapidacion`, `acta-la-fuente` | «el general La Fuente, el mismo que lo había depuesto» | 1823 | adentro | las dos cosas | Q, p. 138, n. 27 |

**Imagen y aire:**
- «Volvamos a mil ochocientos veintidós»: es la segunda pasada por los mismos años. La cámara retrocede por el riel (las piezas de adentro pasan apagadas por debajo) y sube al carril `AFUERA · LONDRES`, donde solo está el contrato del gancho. Entra un panorama de la City de la década de 1820, con paralaje: el Támesis, el puente viejo de Londres (el medieval, ya sin casas encima) y la cúpula de San Pablo; sin la torre del reloj del Parlamento (1859) ni el Tower Bridge (1894).
- **El bono, por pasos** (el mecanismo de la escena). En la pizarra: un bono con `£100` arriba. Paso 1, «Quien lo compraba»: una mano con chistera entrega monedas y recibe el bono. Paso 2, «prometía devolverle cien libras»: del lado del Perú, `DEBE: 100` y `INTERÉS: 6 % AL AÑO · 30 AÑOS`. Paso 3, «le llegaban setenta y cinco»: dos barras con la misma base, `LO QUE DEBE: 100` y `LO QUE RECIBE: 75`; las veinticinco de diferencia, en rojo apagado. Paso 4, «al seis por ciento»: el rótulo `6 % AL AÑO` baja y se queda colgado de la barra de cien, la contratada. **2 s sin voz** con las dos barras quietas. Con «un abogado de la Corona británica», entran su silueta y el recorte del *Lincoln's Sun* (v7: ya no están en el gancho); el rótulo, sin comillas o con las de Quiroz, `«VIRTUALMENTE NULO POR MOTIVO DE USURA» · Q, P. 138`. Con «usura», la tira `USURA = INTERÉS EXCESIVO EN UN PRÉSTAMO`.
- El precio en blanco del bono (`PRECIO: __ DE CADA 100`) se queda abierto hasta la ESC 5, como en el v4.
- «negocios privados»: entre la foto de Paroissien y la silueta de Kinder, la flecha doble `NEGOCIOS PRIVADOS`; encima brilla la de cargo, `ENVIADO A LONDRES`. La comparación se ve.
- **La ficha de Quirós ya no se clava aquí** (el v4 la dejaba en penumbra desde esta escena, sin que la voz la nombrara): entra en la ESC 9, con su ancla.
- El Congreso, Riva-Agüero, la flecha de la acusación con su «?» y La Fuente, como en el v4. La cámara baja al carril de adentro en 1823.

**Mascotas:** M3 (escalón 1), en el respiro de 3,5 s.

**Utilería y expresiones:**
- **Dos puros**, uno sobre la foto de Paroissien y otro sobre la silueta de Kinder, pegados como recorte cuando la flecha `NEGOCIOS PRIVADOS` termina de dibujarse: es el puro «cuando dos partes negocian» (§17.7). Hecho del libro: Paroissien «se dedicó a realizar tratos privados con el banquero […] al mismo tiempo que negociaba, con el mismo Kinder, condiciones desfavorables para el préstamo público» (Q, p. 137, con la voz de Quiroz).
- **Paroissien, expresión «cerrando un trato»** (media sonrisa, mirada de lado), con `RECREACIÓN`. Mismo hecho.
- **La Fuente, expresión de acusador** (ceño, mentón alto): denunció «la increíble y espantosa dilapidación de los caudales públicos» (Q, p. 138, n. 27). Es su primera cara; la segunda llega en la ESC 6.
- Riva-Agüero: nada, y expresión neutra. Solo fue acusado.

**Fuente:** Q, p. 137 (el préstamo «a un interés del 6 por ciento anual»); p. 138, n. 25 (un préstamo «pagadero en treinta años, a 6 por ciento de interés anual y que solamente adelantaba 75 de 100 libras contratadas»; el contrato «entre Kinder y los suscriptores o compradores de los bonos»). La voz dice solo lo que dice la nota: se adelantaban 75, quedaban contratadas 100 y el interés era del 6 % anual. La cuenta que lo vuelve grave es nuestra y **no va en la voz** `[INF]`: si el 6 % corre sobre las 100 contratadas, son 6 libras al año por 75 recibidas, es decir, 8 % de lo que de verdad llegó. La definición de usura sigue al DLE (23.ª ed., s. v. *usura*: «Interés excesivo en un préstamo»; «Interés ilícito que se llevaba por el dinero…»). Lo demás, como en el v4.

**Tomas:** se regraba (v7: la frase del abogado se parte en dos y lo presenta). Detalle del v5 en `tomas_v5.md`.

---

## ESC 5 — El segundo préstamo y el impago

**Cambio:** de «llegó el dinero» a «llegó la mitad, los diplomáticos terminaron siendo acreedores del Estado y la deuda quedó sin pagar»; cierra con la pregunta de la segunda mitad.
**Intensidad:** 4.
**Carga en la voz:** 1825, Robertson, dos por ciento, 1826, treinta, 1,8 millones de libras (6).

**VO:**
En enero de mil ochocientos veinticinco se firmó un segundo préstamo, otra vez con Kinder. [PAUSA 0,5s] Lo contrató, como agente del Perú, el comerciante John Parish Robertson, que cobraba una comisión del dos por ciento. [PAUSA 3,5s]<!-- AIRE: Robertson se clava; su flecha -->

Kinder no entregó el dinero convenido, y el Estado no pudo cubrir los intereses. [PAUSA 0,6s] Ahí está la mitad que vimos al principio: la otra mitad se fue en comisiones, gastos e intereses cobrados de entrada. [PAUSA 3s]<!-- AIRE: los tres montones; M4, el gato esconde su moneda --> Y lo poco que llegó, según Quiroz, se malgastó en pagos exagerados a oficiales del ejército de Bolívar. [PAUSA 2s]

A fines de mil ochocientos veinticinco se desplomó la bolsa de Londres, y en mil ochocientos veintiséis el Perú dejó de pagar. [PAUSA 0,6s] Ese año, según los diplomáticos peruanos, sus bonos llegaron a caer a treinta: treinta libras por cada cien que prometían. [PAUSA 4s]<!-- AIRE: el precio del bono se llena; M5, al cuervo se le cae la galleta; el libro de 1826 -->

Sin sueldo, esos diplomáticos terminaron siendo acreedores del mismo Estado que representaban. [PAUSA 0,5s] Y según Quiroz, encontraron la forma de enriquecerse con comisiones y tratos impropios. [PAUSA 3s]

Entonces, quedó en Londres una deuda de cerca de un millón ochocientas mil libras contratadas.<!-- CAMBIA v8: suma nominal contratada, Q, p. 139 (Escribano V0 n.º 20; G5) --> [PAUSA 0,5s] Y esa bolsa no volvió a abrirse para el Perú hasta fines de los años cuarenta. [PAUSA 2s]<!-- AIRE: la barra BOLSA CERRADA corre sobre el riel de 1826 a 1849 -->

¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla? [PAUSA 4s]<!-- AIRE: vista del tramo 1822–1826, carril de afuera -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `contrato-1825`, `rotulo-616000-libras` | «se firmó un segundo préstamo, otra vez con Kinder» | 1825-01 | afuera | — | Q, p. 139 |
| `robertson`, `flecha-dinero-comision-2`, `flecha-negocio-contrata-con-kinder` | «el comerciante John Parish Robertson» | 1825-01 | afuera | investigado | Q, p. 139 |
| `barco-detenido`, `acta-kinder-campo-no-entrego` | «Kinder no entregó el dinero convenido» | 1825 → 1826 | afuera | — | Q, p. 139 |
| `cien-monedas`, `montones-comisiones-gastos-intereses` | «la otra mitad se fue en comisiones, gastos e intereses cobrados de entrada» | 1825 → 1826 | afuera | — | Q, p. 139 |
| `oficiales_bolivarianos`, `flecha-dinero-pagos-exagerados`, `bolivar-ansioso` | «pagos exagerados a oficiales del ejército de Bolívar» | 1825 → 1826 | adentro | — | Q, p. 139 |
| `lista-de-precios-bolsa`, `royal-exchange` | «se desplomó la bolsa de Londres» | 1825-12 [VERIFICAR] | afuera | — | Q, p. 136 |
| `sello-impago-1826`, `corte-rojo-carril-afuera` | «el Perú dejó de pagar» | 1826 | afuera | — | Q, pp. 136 y 139; V, p. 11 |
| `bono-precio-30`, `olmedo_paredes`, `carta-olmedo-paredes` | «sus bonos llegaron a caer a treinta» | 1826-03-02 | afuera | denunció o cuidó | Q, p. 140, n. 30 |
| `libro-noticias-secretas-1826`, `acta-ulloa` | «treinta libras por cada cien que prometían» | 1826 | afuera | denunció o cuidó | Q, p. 61 [INF: la coincidencia del año es nuestra] |
| `diplomaticos_londres`, `flecha-deuda-sueldos-impagos` | «esos diplomáticos terminaron siendo acreedores» | 1826 → 1838 | afuera | — | Q, p. 140 |
| `nota-iturregui` | «encontraron la forma de enriquecerse con comisiones y tratos impropios» | 1827 | afuera | investigado | Q, pp. 140-141, n. 31 y 32 |
| `pila-afuera-1816000` | «una deuda de cerca de un millón ochocientas mil libras» | 1826 | afuera | — | Q, p. 139 |
| `barra-bolsa-cerrada` | «no volvió a abrirse para el Perú hasta fines de los años cuarenta» | 1826 → 1849 | afuera | — | Q, p. 136 |
| `pregunta-segunda-mitad` | «¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla?» | fuera del riel | — | — | — |

**Imagen y aire:**
- «la otra mitad se fue»: las cien monedas del gancho. Cincuenta se quedan en el carril de Londres, en tres montones con su palabra: `COMISIONES`, `GASTOS`, `INTERESES COBRADOS DE ENTRADA`. Debajo de este último, sin voz: `INTERESES QUE SE DESCUENTAN DEL PRÉSTAMO ANTES DE ENTREGARLO`. Las otras cincuenta cruzan el riel hacia abajo. **3 s sin voz.**
- «oficiales del ejército de Bolívar»: las cincuenta que llegaron se reparten hacia la nota de los oficiales. Al lado, la foto de Bolívar con su segunda expresión (ver abajo) y, sin voz, `BOLÍVAR ESPERABA «ANSIOSAMENTE» LOS FONDOS · 40 000 LIBRAS PARA 25 000 «RIFLES»`.
- «se desplomó la bolsa»: la lista impresa de precios de la bolsa (no un pizarrón: `[VERIFICAR]` cómo se publicaban los precios en 1825), con la línea del bono peruano que cae. Corte por forma: la línea que cae es el corte rojo del carril de afuera en 1826.
- **La barra de duración** `BOLSA CERRADA PARA EL PERÚ · 1826–1849`: con «hasta fines de los años cuarenta», la cámara corre por el riel hacia la derecha, de 1826 a 1849, siguiendo la barra, y vuelve. Es el primer vistazo al final del camino: el carril de afuera queda vacío veintitrés años.
- **Mudanza por la regla del ancla:** la carta de Olmedo y Paredes se clava aquí solo como fuente del precio («descendido a 30») y de los sueldos; la **denuncia contra Kinder** (la flecha `NO DEVUELVE LOS BONOS`) y el campo «lo denunció» de su acta esperan a la ESC 11, donde la voz lo dice. El acta de Kinder suma aquí solo lo que la voz dijo: `NO ENTREGÓ EL DINERO CONVENIDO` y `LLEGÓ LA MITAD`.
- **Vista del tramo** en la cola de 4 s: 1822–1826 por el carril de afuera, con el corte rojo, la pregunta escrita sobre el corte y la barra de la bolsa cerrada saliendo hacia la derecha.
- Lo demás, como en el v4.

**Mascotas:** M4 y M5 (escalón 2).

**Utilería y expresiones:**
- **Bolívar, expresión ansiosa**, con un reloj de bolsillo en la mano (objeto de época, no utilería de ladrón), con `RECREACIÓN`: «Bolívar controlaba el poder en el Perú y esperaba ansiosamente los fondos del préstamo» (Q, p. 139).
- Robertson: **sin utilería**. Su comisión («la considerable comisión del 2 por ciento», Q, p. 139) estaba en su contrato, y lo que se le reprocha lo dicen Olmedo y Paredes («según describen», p. 140), no Quiroz con su voz.
- Kinder: sin cadena (el libro no le atribuye una cifra).

**Fuente:** como en el v4 (Q, pp. 136, 139, 140 y n. 30; pp. 140–141, n. 31 y 32).

**Tomas:** **el texto no cambia.** Cambian cinco pausas; se resuelven en el montaje con la toma que ya está. Detalle en `tomas_v5.md`.

---

## ESC 6 — La plata que se iba por mar

**Cambio:** de «el problema era la deuda» a «la riqueza que sí había también salía, sin pagar, y con autoridades que lo protegían».
**Intensidad:** 3.
**Carga en la voz:** 1819–1825, veintisiete millones, Witt, 1825, sesenta mil, Gibbs, doscientos mil (7). Presenta *plata piña*, el impuesto a la plata y *prefecto*.

**VO:**
Antes de responder, hay que mirar por dónde se iba la plata que sí había: en esos mismos años, salía por mar.<!-- CAMBIA v9: se juntan dos frases; «la plata y el oro» repetía «la plata» y se repite otra vez en la frase del cónsul --> [PAUSA 0,6s] El cónsul británico en Lima hizo una cuenta. [PAUSA 0,4s] Entre mil ochocientos diecinueve y mil ochocientos veinticinco, los barcos de guerra británicos sacaron del Perú veintisiete millones de dólares en plata y oro. [PAUSA 0,6s] Según Quiroz, una parte salía de contrabando. [PAUSA 3s]<!-- AIRE: la barra 1819–1825 sobre el riel; M6, el gato en el muelle -->

El contrabando funcionaba así.<!-- NUEVA --> [PAUSA 0,4s] La plata piña era la plata recién sacada del mineral, todavía sin sellar.<!-- NUEVA --> [PAUSA 0,4s] Antes de venderse, debía pagarle un impuesto al Estado.<!-- NUEVA --> [PAUSA 0,6s] Pero el minero podía vendérsela antes a un comerciante.<!-- NUEVA --> [PAUSA 0,4s] Y si el comerciante la subía a un barco de guerra extranjero, salía del país sin pagar nada.<!-- NUEVA --> [PAUSA 2,5s]<!-- AIRE: los tres pasos: mina, comerciante, barco; el impuesto que no llega al riel -->

Un testigo alemán, Heinrich Witt,<!-- CAMBIA v9: «comerciante» iba en las dos frases anteriores; Witt es TESTIGO en la tabla de bandos --> lo dejó escrito en su diario. [PAUSA 0,5s] En julio de mil ochocientos veinticinco supervisó un despacho de sesenta mil dólares para la casa inglesa Antony Gibbs. [PAUSA 0,5s] Habló con el arriero que había traído plata piña desde Arequipa.<!-- CAMBIA --> [PAUSA 0,5s] También conversó con un piloto que se había comprometido a subirla de contrabando a un barco de guerra. [PAUSA 0,4s] Se hizo esa noche, sin contratiempos. [PAUSA 6s]<!-- AIRE: el muelle de noche: el bote va del muelle a la fragata; solo el agua -->

En tierra, el contrabando tenía protectores. [PAUSA 0,5s] El prefecto era la autoridad del gobierno en su departamento.<!-- NUEVA --> [PAUSA 0,5s] Según un diplomático francés, como prefecto de Arequipa, La Fuente protegía el contrabando y desvió fondos públicos hasta juntar al menos doscientos mil pesos. [PAUSA 0,6s] Era el mismo La Fuente que había acusado a Riva-Agüero de dilapidar los fondos. [PAUSA 1,5s] La ley castigaba con la muerte al empleado de aduanas que ayudara al contrabando, pero, según Quiroz, rara vez se aplicaba.<!-- NUEVA v9 (Q, p. 144; contexto C22) --> [PAUSA 3s]<!-- AIRE: el marco de La Fuente completa su mitad almagre; cadena, lentes y reloj -->

Entonces, mientras el Perú dejaba de pagar en Londres, la plata salía por mar, protegida por las autoridades que debían detenerla. [PAUSA 4s]<!-- AIRE: la ley de la pena de muerte, «rara vez» -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `franja-de-mar` | «en esos mismos años, salía por mar» | 1819 | adentro | — | Q, p. 141 |
| `ricketts`, `cuenta-de-ricketts`, `fragata-britanica`, `corbeta-britanica`, `bergantin-britanico` | «El cónsul británico en Lima hizo una cuenta» | 1819 → 1825 [VERIFICAR] | adentro | — | Q, p. 142, n. 33 |
| `cifra-27-millones`, `barra-1819-1825`, `moneda-peso-dolar` | «veintisiete millones de dólares en plata y oro» | 1819 → 1825 | adentro | — | Q, p. 142, n. 33; p. 546 (1 peso = 1 dólar) |
| `contrabandistas`, `flecha-denuncia-27-millones` | «una parte salía de contrabando» | 1819 → 1825 | adentro | — | Q, pp. 141-142 |
| `plata-pina`, `caja-impuesto-plata`, `hilo-crudo-plata-pina` | «La plata piña era la plata recién sacada del mineral» | 1824 | adentro | — | Q, p. 129, n. 2; DLE, s. v. *piña*, acep. 6; Ep. 1 (Q, pp. 84 y 93) |
| `mano-comerciante` | «el minero podía vendérsela antes a un comerciante» | 1824 | adentro | — | Q, p. 129, n. 2 |
| `impuesto-punteado`, `nota-queja-1836` | «salía del país sin pagar nada» | 1824 | adentro | — | Q, p. 141; p. 142, n. 33 |
| `witt`, `diario-de-witt` | «Heinrich Witt, lo dejó escrito en su diario» | 1825-07-04 [VERIFICAR] | adentro | — | Q, p. 142, n. 33 |
| `gibbs`, `flecha-flujo-despacho-60000` | «para la casa inglesa Antony Gibbs» | 1825-07-04 | adentro | investigado | Q, p. 142, n. 33 |
| `arriero-con-mulas`, `mapa-arequipa-callao` | «el arriero que había traído plata piña desde Arequipa» | 1825-07-04 | adentro | — | Q, p. 142, n. 33 |
| `piloto-de-espaldas` | «un piloto que se había comprometido a subirla de contrabando» | 1825-07-04 | adentro | — | Q, p. 142, n. 33 |
| `muelle-callao-noche`, `bote-de-remos`, `fragata-de-noche` | «Se hizo esa noche, sin contratiempos» | 1825-07-04 | adentro | — | Q, p. 142, n. 33 |
| `tira-prefecto` | «El prefecto era la autoridad del gobierno en su departamento» | 1828 | adentro | — | *Diccionario de americanismos* (ASALE, 2010), s. v. *prefecto* |
| `barrere`, `informe-de-barrere`, `flecha-denuncia-informe-de-1831` | «Según un diplomático francés» | 1831-04-04 | adentro | denunció o cuidó | Q, pp. 142-143, n. 36 |
| `la_fuente-mañoso`, `flecha-proteccion-protege-el-contrabando`, `flecha-dinero-fortuna-200000`, `cadena-mediana`, `lentes-oscuros`, `reloj-de-oro` | «protegía el contrabando y desvió fondos públicos» | 1828 [VERIFICAR] | adentro | las dos cosas | Q, pp. 142-143 y n. 36 |
| `marco-partido-la-fuente`, `cita-espantosa-dilapidacion` | «el mismo La Fuente que había acusado a Riva-Agüero» | 1828 | adentro | las dos cosas | Q, p. 138, n. 27; pp. 142-143 |
| `aduaneros`, `ley-pena-de-muerte`, `flecha-castigo-tachada-rara-vez` | «protegida por las autoridades que debían detenerla» | 1828 [VERIFICAR] | adentro | — | Q, p. 144 |

**Imagen y aire:**
- «En esos mismos años»: es la tercera pasada. La cámara vuelve por el riel a 1819 y baja **por debajo del carril de adentro**, a una franja de mar que corre a lo largo del riel: los barcos navegan sobre los años.
- **Varios barcos, cada uno el suyo** (§17.5). Sobre la barra `1819–1825`, tres barcos de guerra británicos distintos (una fragata, una corbeta y un bergantín) cargan a la luz del día: la voz no dice que todo fuera contrabando. Más atrás, apagados, un mercante francés y uno de Estados Unidos, sin rótulo. Las banderas se dibujan por programación sobre cada casco, con el diseño ya cotejado en `planos_v5.md`, sección 3.1; queda un solo `[VERIFICAR]`: de qué color (rojo, blanco o azul) era el pabellón de los barcos de guerra británicos de la estación del Pacífico.
- **El contrabando, en tres pasos** (el mecanismo de la escena). Paso 1: la barra de plata piña sale de la mina y, antes de venderse, debe pasar por una caja con el rótulo `IMPUESTO A LA PLATA` (y debajo, chico, `PAGARLO ERA «QUINTAR»`); una parte de la barra se desprende y baja al riel. La parte no se dibuja como un quinto: la tasa de 1825 no tiene fuente (`fuentes.md`, «Pasada de fe del guion v5»). Paso 2, «podía vendérsela antes a un comerciante»: la barra entera esquiva la caja y pasa a la mano del comerciante. Paso 3, «un barco de guerra extranjero»: sube al barco y sale del cuadro; la parte del impuesto queda dibujada en línea punteada, sin llegar al riel: `NO PAGÓ`. Sin voz: `EN 1836, EL MINISTRO DE RELACIONES EXTERIORES SE QUEJÓ DE QUE LAS NAVES DE GUERRA EXTRANJERAS RECIBÍAN «BARRAS DE PLATA Y ORO» SIN PAGAR LOS DERECHOS` (Q, p. 142, n. 33).
- «Se hizo esa noche»: **6 s sin voz**, los más largos del episodio. El muelle del Callao de noche, en capas con profundidad: adelante, el farol y los cajones; en medio, el bote que cruza; al fondo, la fragata. Una sola cosa se mueve (el bote) y la cámara está quieta. Ningún efecto: solo el agua.
- «el mismo La Fuente»: su foto estaba clavada desde la ESC 4 con medio marco añil. Ahora se completa la otra mitad, almagre, y la pestaña suma la segunda palabra: `DENUNCIÓ` + `INVESTIGADO`. La cita de su manifiesto, `«espantosa dilapidación»`, brilla a la vez que la flecha `FORTUNA DE ≥ 200 000`. Es la comparación del episodio.
- Con «El prefecto era», la tira `PREFECTO = LA AUTORIDAD DEL GOBIERNO EN UN DEPARTAMENTO`.
- La ley de aduanas y el castigo tachado, como en el v4.

**Mascotas:** M6 (escalón 2), en el respiro de 3 s, lejos de La Fuente y del tramo nocturno: el muelle de noche no lleva mascota.

**Utilería y expresiones:**
- **La Fuente: cadena mediana, un par de lentes oscuros y un reloj de oro**, pegados con golpe cuando la flecha del dinero termina de dibujarse. Hecho del libro, con la voz de Quiroz: «protegía las operaciones de contrabando y desvió fondos públicos hasta amasar una fortuna de al menos 200.000 pesos» (Q, pp. 142–143 y n. 36).
- **La Fuente, expresión «mañoso»** (media sonrisa, ojos de lado), con `RECREACIÓN`: es la segunda cara del mismo rostro que en la ESC 4 acusaba. Mismo hecho.
- Witt, el arriero y el piloto: sin cara y sin utilería. El arriero y el piloto son figuras de espaldas.

**Fuente:** Q, p. 129, n. 2 (el edicto de La Serna, Cuzco, 9 de marzo de 1824: las «platas en pasta que los mineros necesitados venden a los mercaderes y rescatadores de este metal en manifiesta contravención de las leyes que prohiben el comercio de ellos antes de estar quintados»); p. 141 («la exportación ilegal de plata piña y de monedas del metal, efectuada frecuentemente en naves de guerra británicas y de otras nacionalidades»); p. 142, n. 33 (Witt; Ricketts; la queja de 1836). **La voz ya no dice «la quinta parte»:** el edicto de 1824 solo dice que la plata debía estar «quintada» antes de venderse, y la p. 545 da un 20 % como tasa de la renta perdida «por el comercio y la plata» en el cálculo de Quiroz, no como la tasa del impuesto de 1825; además, en el Perú el quinto de la plata se había rebajado al diezmo en 1736 (K. W. Brown, «Quinto Real», *Encyclopedia of Latin American History and Culture*). *Plata piña* sigue al DLE (s. v. *piña*, acep. 6: «Masa esponjosa de plata, de forma cónica, que queda en los moldes, donde se destila en los hornos la pella sacada de minerales argentíferos») y al Ep. 1 (v4: la piña «sin sellar y sin quintar»). *Prefecto*: *Diccionario de americanismos* (ASALE, 2010), «Pe, Bo. Jefe político de un gobierno regional o local, especialmente del orden y la seguridad». Lo demás, como en el v4.

**Tomas:** se regraba (ocho frases nuevas o cambiadas). Detalle en `tomas_v5.md`.

---

## ESC 7 — Los caudillos

<!-- NUEVA v9 (Gerson, 2026-12-13: «la opción larga, todo junto»). Llena el tramo t3 del riel, 1826–1835, que la v8 cruzaba de largo. -->

**Cambio:** de «la guerra terminó en 1824» a «el saqueo patriota no terminó: se volvió la forma de gobernar de los caudillos».
**Intensidad:** 4.
**Carga en la voz:** 1826, caudillo, Bolívar y Sucre, 1827, La Mar, 1829, Colombia, un millón (pedido), Puno, cuarenta y nueve mil, trescientos mil, mil oficiales, noventa por ciento, Orbegoso, 1835, Salaverry, ciento cincuenta mil. Son 17 en unos tres minutos y medio (≈5 por minuto, dentro del tope de 6 de §8). Gamarra y La Fuente no cuentan: llegan presentados de las ESC 3 y 6.

<!-- Taller (decisiones antes de escribir). Ángulo: la guerra terminó y el saqueo siguió; ahora lo hacían los generales contra su propia gente. Escena: La Fuente recorre el sur sacando plata mientras Gamarra le escribe «Mándeme usted plata». Dato que se pesa: de un solo envío, 49 000 pesos salieron de Puno; mil oficiales para cuatro mil hombres. Giro: Salaverry denuncia a una facción que se enriquece y, ya en el poder, cobra a bayoneta. Cierre: «volvía a cobrarle a la gente», con «saqueo patriota» de vuelta (retorno con cambio: ya no hay guerra que lo justifique). -->

**VO:**
Para saber quiénes mandaban en esos años, hay que volver a mil ochocientos veintiséis. [PAUSA 0,5s] Ese año, Bolívar tuvo que dejar el poder, y los generales que habían hecho la guerra empezaron a disputárselo. [PAUSA 0,6s] A esos jefes militares, que mandaban con el respaldo de sus tropas, se les llama caudillos. [PAUSA 0,5s] Para Quiroz, cada caudillo era la cabeza de una red de favores: daba cargos y negocios del Estado, y a cambio recibía dinero y apoyo político. [PAUSA 0,6s] Y a los primeros los formaron Bolívar y Sucre, en el arte de pagar al ejército con abusos. [PAUSA 2s]<!-- AIRE: la cámara vuelve por el riel de 1830 a 1826; la tira CAUDILLO se escribe; las fotos de Bolívar y Sucre quedan encima de las de Gamarra y La Fuente, unidas por un hilo -->

En mil ochocientos veintisiete, el Congreso eligió presidente al general José de La Mar, uno de los pocos jefes de alto rango que eran honestos.<!-- cotejo v9 n.º 7: la atribución la lleva «para Quiroz» dos oraciones después (Q, p. 146) --> [PAUSA 0,5s] Contra él conspiraron dos prefectos del sur: Gamarra, el de las medallas, y el mismo La Fuente. [PAUSA 0,6s] En mil ochocientos veintinueve, durante la guerra con Colombia, La Fuente dio un golpe en Lima, y Gamarra arrestó a La Mar y lo desterró. [PAUSA 0,6s] Así terminó, para Quiroz, el único gobierno parlamentario más o menos honrado y liberal de los primeros años de la república. [PAUSA 1s] Gamarra se quedó con la presidencia, y su socio, con la vicepresidencia. [PAUSA 2,5s]<!-- AIRE: la foto de La Mar sale del riel por el borde de abajo; en 1829 quedan las de Gamarra y La Fuente, con la flecha de cargo LO DEPONEN -->

Sostener ese gobierno costaba plata: La Fuente le pidió al Congreso un millón de pesos para las campañas, y no lo consiguió. [PAUSA 0,5s] Recorrió entonces el sur para ordeñar, dice Quiroz, todas las rentas que pudiera, con impuestos y donativos forzosos. [PAUSA 0,5s] Los pagaron hacendados, comerciantes, iglesias y campesinos indígenas. [PAUSA 0,8s] En un solo envío, cuarenta y nueve mil pesos salieron de Puno. [PAUSA 0,6s] En total, las provincias del sur le mandaron a Gamarra unos trescientos mil. [PAUSA 0,6s] Ese dinero sostenía sus campañas y un ejército que, según el cónsul británico, tenía mil oficiales y apenas cuatro mil soldados. [PAUSA 0,6s] Gamarra nunca dejó de pedir fondos: ya en mil ochocientos veintinueve, desde Piura, le había escrito a La Fuente: «Mándeme usted plata, porque aquí estamos arañando la cubierta».<!-- cotejo v9 n.º 1: la carta (17-VI-1829) es anterior a la colecta; Q, p. 148, n. 51 --> [PAUSA 3s]<!-- AIRE: el mapa del sur se abre bajo el riel; las flechas de despojo salen de Puno, Arequipa, Moquegua, Arica y Tarapacá hacia la foto de Gamarra; la de Puno es la más gruesa -->

En ese gobierno funcionaba además un negocio que vamos a volver a ver con el guano: el adelanto. [PAUSA 0,5s] Los impuestos de aduana a lo que llegaba del extranjero eran altísimos, de noventa por ciento en promedio. [PAUSA 0,5s] Un grupo de comerciantes cercanos al caudillo los pagaba por adelantado, con un descuento grande y una parte en billetes depreciados. [PAUSA 0,4s] Como el Estado ya había cobrado, les quedaba debiendo: pasaban a ser sus acreedores privilegiados. [PAUSA 0,6s] En las dos décadas siguientes, también ganaban los que le prestaban de urgencia al gobierno. [PAUSA 0,4s] En parte por sus conexiones con los caudillos, conseguían que se les reconociera la deuda y se les pagaran intereses altos.<!-- cotejo v9 n.º 3: Q, p. 169, «en las décadas de 1830 y 1840», «en parte» --> [PAUSA 2,5s]<!-- AIRE: en la ventanilla de la aduana, cien pesos de impuesto se pagan con menos monedas y un fajo de billetes; el comerciante sale con un recibo que dice ACREEDOR -->

Unos años después, las fuerzas liberales del general Luis José Orbegoso desterraron a Gamarra. [PAUSA 0,5s] En mil ochocientos treinta y cinco, contra el nuevo gobierno, se sublevó un joven oficial: Felipe Santiago Salaverry. [PAUSA 0,5s] Justificó su golpe con un manifiesto: decía haber visto enriquecerse a una facción en medio de la indigencia general. [PAUSA 0,6s] Ya en el poder, según un diplomático de Estados Unidos, cobró contribuciones con la bayoneta y con la cárcel, por hasta ciento cincuenta mil dólares. [PAUSA 0,6s] Para Quiroz, los préstamos forzosos ya eran costumbre después de casi cualquier rebelión. [PAUSA 2,5s]<!-- AIRE: la cita del manifiesto, con su ortografía de 1835 («indijencia»), queda clavada junto a la cifra de la bayoneta: las dos frases del mismo hombre, una al lado de la otra -->

Entonces, la guerra de la independencia había terminado, pero el saqueo patriota no: cada caudillo que llegaba al poder volvía a cobrarle a la gente. [PAUSA 4s]<!-- AIRE: vista del tramo t3, de 1826 a 1835: las fotos con su color de bando y las flechas de despojo, sin rótulos -->

**Línea** (propuesta de Dirección; la escribe el Constructor en `linea.json` en la V2 del acto, con su ancla):
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `marca-1826-bolivar-se-va` | «Bolívar tuvo que dejar el poder» | 1826 | adentro | — | Q, p. 134 |
| `tira-caudillo` | «se les llama caudillos» | fuera del riel | — | — | definición nuestra `[DEF]`; Q, pp. 144-145 y 151 |
| hilo `BOLÍVAR · SUCRE → GAMARRA · LA FUENTE` | «los formaron Bolívar y Sucre» | 1824 → 1829 | adentro | — | Q, p. 134 |
| `la_mar` (foto) | «el general José de La Mar» | 1827-06-09 | adentro | cuidó | Q, pp. 146-147 |
| `flecha-cargo-lo-deponen-1829` | «La Fuente dio un golpe en Lima» | 1829 | adentro | — | Q, p. 147 |
| `marca-guerra-colombia` | «en plena guerra con Colombia» | 1829 | adentro | — | Q, p. 147 (Seminario 2016, p. 411, dice 1828: va el año de Quiroz) |
| `mapa-sur-colecta` y sus flechas de despojo | «Recorrió entonces el sur» | 1829 → 1830 | adentro | — | Q, pp. 147-148, n. 51 |
| `rotulo-puno-49000` | «cuarenta y nueve mil pesos salieron de Puno» | 1830-01 | adentro | — | Q, p. 148, n. 51 (envío de 60 000: Puno 49 000, Arequipa 11 000) |
| `rotulo-300000-sur` | «unos trescientos mil» | 1829 → 1833 | adentro | — | Q, p. 148, n. 51 |
| `rotulo-mil-oficiales` | «mil oficiales para apenas cuatro mil hombres» | 1834 | adentro | — | Q, p. 151 |
| `carta-gamarra-1829` | «Mándeme usted plata» | 1829-06-17 | adentro | — | Q, p. 148, n. 51 (en pantalla, textual: «Mándeme U. plata porque aquí estamos arañando la cubierta» · GAMARRA A LA FUENTE, PIURA, 1829) |
| `ventanilla-adelanto-aduana` | «el adelanto» | 1829 → 1833 | adentro | — | Q, p. 151 (Quiroz lo llama «abono»: en pantalla no se usa la palabra, porque en la ESC 9 *abono* es el guano) |
| `rotulo-arancel-90` | «de noventa por ciento en promedio» | 1829 → 1833 | adentro | — | Q, p. 151 |
| `rotulo-deuda-de-los-amigos` | «se les pagaran intereses altos» | 1830 → 1850 | adentro | — | Q, p. 169 (en pantalla: `PARA 1850: UN MILLÓN DE PESOS, AL 1–2 % AL MES · Q, P. 169`) |
| `orbegoso` (foto) | «Luis José Orbegoso» | 1833–1834 | adentro | — | Q, p. 153 |
| `salaverry` (foto) | «Felipe Santiago Salaverry» | 1835-02-23 | adentro | investigado | Q, p. 153 |
| cita del manifiesto | «en medio de la indigencia general» | 1835-02 | adentro | — | Q, p. 153, n. 68 (en pantalla, textual: «He visto enriquecerse a una facción en medio de la indijencia general». Quiroz fecha el manifiesto en 1825: es una errata por 1835, el año del motín) |
| `rotulo-bayoneta-150000` | «con la bayoneta y con la cárcel» | 1835 | adentro | — | Q, p. 153 |

**Imagen y aire** (propuesta; la decide el plan de animación del acto):
- Es la primera escena **en tierra y sin Londres**: el carril de arriba se apaga entero y solo vive el de abajo. La cámara vuelve por el riel de 1830 a 1826 con «hay que volver» (`pesado`).
- «caudillos»: la tira `CAUDILLO = JEFE MILITAR QUE MANDA CON EL RESPALDO DE SUS TROPAS` (definición nuestra; cabe en dos líneas).
- «una red de favores»: hilos desde la foto de Gamarra hacia cargos y comerciantes, que se tensan cuando vuelve plata por ellos. Es la imagen ancla del acto, y se reutiliza en la ESC 8.
- «Gamarra, el de las medallas»: un destello en las medallas de la ESC 3, que siguen colgadas de su foto. **Nada de rótulo nuevo:** el ojo ya sabe quién es.
- La colecta es **la secuencia propia del tema** (§1.1·4) de esta escena: un mapa del sur (Puno, Arequipa, Moquegua, Arica, Tarapacá) que se vacía hacia la foto de Gamarra. La flecha de Puno es la más gruesa y lleva `49 000`. El grosor de cada flecha es proporcional a su cifra solo donde Quiroz da la cifra (Puno y Arequipa); las demás van punteadas.
- «arañando la cubierta»: la carta se escribe a máquina, con su fecha y su lugar. **3 s sin voz.**
- Salaverry: las dos frases del mismo hombre, juntas. Es la yuxtaposición de la escena (§3).

**Utilería y expresiones:** Gamarra lleva las medallas de la ESC 3 (Q, p. 134). La Fuente sigue con lo que le puso la ESC 6. Salaverry, nada: el libro no le da un monto propio, solo el de las contribuciones. La Mar, ninguna: es el honrado.

**Fuente:** Q, p. 134 (Bolívar deja «las riendas del poder dictatorial peruano» en 1826; Bolívar y Sucre «formaron a la primera generación de caudillos militares andinos en el arte del financiamiento abusivo de las fuerzas armadas»); p. 144 (los caudillos, «ápices de redes de patronazgo»); p. 145 («Las conexiones establecidas entre los caudillos militares, la administración estatal y los compinches privados definieron los círculos de patronazgo»; Gamarra y La Fuente, prefectos de Cuzco y Arequipa desde 1826; «Gamarra dependió continuamente de La Fuente para conseguir las armas y caudales»); p. 146 (la elección del 9 de junio de 1827; La Mar, «uno de los pocos oficiales de alto rango honestos»); p. 147 (la guerra con Colombia, 1829; el golpe de La Fuente en Lima; Gamarra «arrestó y exilió a La Mar, con lo que puso fin al único gobierno parlamentario más o menos honrado y liberal que tuvo el Perú en los primeros años de gobierno republicano»; La Fuente se encargó de «ordeñar» tantas rentas como fuera posible); p. 148 y n. 51 (los «impuestos y donativos forzosos tan dolorosamente extraídos de hacendados, comerciantes, templos y campesinado indígena»; el millón que La Fuente no obtuvo del Congreso; el envío de Puno; los 300 000; la carta de Piura, 17 de junio de 1829); p. 151 (el «abono», los aranceles de 90 % y los «acreedores privilegiados del Estado»; los mil oficiales en un ejército de cuatro mil); p. 169 (los negociantes que prestaron en los años treinta y cuarenta, con «pago privilegiado de altos intereses, en parte gracias a sus particulares conexiones con sucesivos caudillos»); p. 153 (Gamarra y su esposa, «depuestos y exiliados por las fuerzas liberales encabezadas por el general Luis José Orbegoso en el periodo 1833-1834»; el motín de Salaverry, «un joven oficial», el 23 de febrero de 1835; las contribuciones «impuestas con la bayoneta y el apresamiento en la cárcel común», hasta 150 000 dólares, según el encargado de negocios de EE. UU., Larned; n. 68, el manifiesto); p. 149 (los préstamos forzosos, «endémicos tras casi cualquier insurrección»). Marco: Seminario 2016, p. 411 («Después de Bolívar, estalló la lucha por el poder y la guerra civil»).

**Tomas:** toma nueva.

---

## ESC 8 — El segundo millón

<!-- NUEVA v9. 1836–1839: la Confederación, la venganza y el premio que vuelve. -->

**Cambio:** de «el premio de Bolívar fue un exceso de la guerra» a «el premio se repite con otro caudillo: el que llega cobra a los vencidos y premia a los suyos».
**Intensidad:** 3.
**Carga en la voz:** Andrés de Santa Cruz, Bolivia, 1836, Confederación, Otero, Cerro de Pasco, 1838, dos millones, 1839, Chile, un millón, Domingo Elías (12 en unos dos minutos: 6 por minuto, en el tope). Por eso la escena no lleva cifra en pantalla que la voz no diga.

<!-- Taller. Ángulo: el premio vuelve. Escena: el reparto del millón entre los vencedores, trece años después del de Bolívar. Dato que se pesa: hasta dos millones quitados a un solo minero. Giro: el más honrado de los caudillos también se premió. Cierre: la costumbre sobrevive a los presidentes, y Londres sigue sin cobrar (vuelve el carril de arriba, que la ESC 7 dejó apagado). -->

**VO:**
Contra Salaverry vino un caudillo de Bolivia: el general Andrés de Santa Cruz, presidente de ese país. [PAUSA 0,5s] En mil ochocientos treinta y seis lo venció y lo fusiló, y encabezó la Confederación Perú-Boliviana, que juntó a los dos países bajo su mando. [PAUSA 0,6s] Santa Cruz tenía fama de ser más honrado que otros caudillos. [PAUSA 0,4s] Aun así, ese mismo año, él, su aliado Orbegoso y su alto mando recibieron del Estado sueldos altos, recompensas en efectivo y bienes raíces. [PAUSA 2,5s]

La Fuente, que se había enemistado con su socio en mil ochocientos treinta y uno, volvió a su lado para pelear contra Santa Cruz.<!-- cotejo v9 n.º 2: Q, p. 153 --> [PAUSA 0,4s] En mil ochocientos treinta y ocho, Gamarra mandó expropiar al minero más rico de Cerro de Pasco, Miguel Otero: hasta dos millones de pesos. [PAUSA 0,5s] Era su venganza contra los que habían apoyado a la Confederación. [PAUSA 0,6s] Para Quiroz, es un caso típico de algo que Monteagudo había empezado con los secuestros: quitarle los bienes al rival político. [PAUSA 2,5s]<!-- AIRE: la hacienda con lacre de la ESC 2 se ilumina en 1821, y un hilo crudo la une con la mina de Otero en 1838 -->

En mil ochocientos treinta y nueve cayó la Confederación, y Gamarra volvió a la presidencia. [PAUSA 0,5s] Según Quiroz, su segundo gobierno superó largamente los derroches anteriores. [PAUSA 0,5s] Repartió un millón de pesos entre los que habían derrotado a Santa Cruz: el ejército y la marina de Chile, y sus propios oficiales. [PAUSA 1s] Trece años antes, el Congreso le había dado a Bolívar más de un millón. [PAUSA 0,5s] El premio había cambiado de manos, pero no de tamaño. [PAUSA 3s]<!-- AIRE: el millón de Gamarra se clava en 1839; la cámara mira hacia atrás por el riel hasta el millón de Bolívar en 1826, y vuelve -->

Durante la Confederación, el comerciante Domingo Elías le compró al Estado dos haciendas valiosas con billetes depreciados, y se los aceptaron por todo lo que decían. [PAUSA 0,6s] En la calle, ese papel valía mucho menos; a él se lo recibieron entero. [PAUSA 2s]

Entonces, con Santa Cruz o con Gamarra, la costumbre era la misma: a los vencidos se les quitaba y a los suyos se los premiaba.<!-- cotejo v9 n.º 6: no repetir el cierre de la ESC 7 --> [PAUSA 0,6s] Y la deuda de Londres, mientras tanto, llevaba más de diez años sin pagarse. [PAUSA 4s]<!-- AIRE: vista del tramo t3 completo, 1826–1839; con «Londres» se vuelve a encender el carril de arriba, y el sello IMPAGO · 1826 está donde lo dejó la ESC 5 -->

**Línea** (propuesta de Dirección):
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `santa_cruz_andres` (foto) | «el general Andrés de Santa Cruz» | 1836 | adentro | investigado | Q, pp. 155-156 (en pantalla, siempre con el nombre completo: no es el Juan Pablo Santa Cruz de la ESC 2) |
| `marca-salaverry-fusilado` | «lo venció y lo fusiló» | 1836 | adentro | — | Q, p. 156 |
| `barra-confederacion` | «la Confederación Perú-Boliviana» | 1836 → 1839 | adentro | — | Q, p. 156; Seminario 2016, p. 411 |
| `rotulo-sueldos-1836` | «sueldos altos, recompensas en efectivo y bienes raíces» | 1836 | adentro | — | Q, p. 156 |
| `otero` (foto o mina) y hilo a la hacienda de 1821 | «Miguel Otero» | 1838 | adentro | — | Q, p. 131, n. 6, y p. 131 (Monteagudo «sentó las bases para las expropiaciones motivadas por razones políticas») |
| `rotulo-2-millones-otero` | «hasta dos millones de pesos» | 1838 | adentro | — | Q, p. 131, n. 6 (Quiroz lo toma de Basadre, que cita a Vidal: se conserva el «hasta») |
| `millon-gamarra-1839` | «Repartió un millón de pesos» | 1839 | adentro | — | Q, p. 156 |
| hilo `1826 ↔ 1839` entre los dos millones | «Trece años antes» | 1826 ↔ 1839 | adentro | — | Q, pp. 133 y 156 (la comparación es nuestra) |
| `elias` (foto) y `haciendas-billetes` | «Domingo Elías» | 1836 → 1839 | adentro | investigado | Q, p. 156 (siembra del Ep. 3, donde Elías es protagonista) |

**Imagen y aire:**
- «el general Andrés de Santa Cruz»: su foto entra con marco almagre, pero con el rótulo `FAMA DE HONRADO · Q, P. 156` hasta «Aun así»; ahí cae el rótulo de los sueldos. El giro se ve.
- La mina de Otero y la hacienda de la ESC 2 unidas por un hilo crudo: el mismo método, diecisiete años después.
- «Trece años antes»: la cámara mira hacia atrás por el riel hasta el millón de Bolívar y vuelve. Es un **recorrido** (§4), no un corte: el espectador atraviesa los trece años.
- «El premio había cambiado de manos»: los dos millones, uno en cada punta del tramo, del mismo tamaño en pantalla (la equivalencia de tamaño es honesta: «más de un millón» y «un millón»).

**Utilería y expresiones:** Gamarra suma una banda presidencial (Q, p. 156). Santa Cruz, nada.

**Fuente:** Q, p. 156 («En 1836, Santa Cruz, su aliado el general Orbegoso, y su alto mando militar se beneficiaron con generosas concesiones oficiales de altos salarios, así como recompensas en efectivo y bienes raíces»; Santa Cruz «era considerado más honrado que otros caudillos militares»; la Confederación «inspirada y encabezada por Santa Cruz después de vencer y fusilar al proteccionista dictador Salaverry»; Elías «le compró al Estado dos valiosas haciendas con billetes depreciados a su valor nominal»; «Cuando Gamarra regresó al poder en 1839, su gobierno superó largamente los excesos derrochadores previos. Gamarra concedió un millón de pesos a los principales causantes de la derrota de Santa Cruz: el «Restaurador» ejército y marina chilenos, y su propio grupo de oficiales gamarristas»); p. 153 (la sociedad de Gamarra y La Fuente se restableció «durante las luchas que ambos libraron contra Santa Cruz»); p. 131, n. 6 (Otero, 1838); p. 146 (Santa Cruz, presidente de Bolivia); p. 133 (el millón de Bolívar, 1826). «Que juntó a los dos países bajo su mando» es definición nuestra `[DEF]`, con Seminario 2016, p. 411. El año del fusilamiento de Salaverry (1836) sale de la frase de Quiroz que lo pone antes de la Confederación (1836-1839); el mes no se dice.

**Tomas:** toma nueva.

---

## ESC 9 — Un tesoro de excremento

**Cambio:** de «no hay con qué pagar» a «hay con qué, y el primer contrato va a un antiguo socio del banquero de los préstamos».
**Intensidad:** 5. Es el pico: la única pieza que cambia de carril, de Londres al Perú, cruzando quince años.
**Carga en la voz:** 1840, Gamarra, Castilla, nueve años, noventa mil pesos, cincuenta por ciento, Vidal (7).

**VO:**
Lo que iba a pagar la deuda estaba en las islas de la costa: el guano, el excremento de las aves marinas. [PAUSA 0,6s] Unos experimentos de los años treinta mostraron que era un abono rico en nitrógeno y fósforo, con ventaja sobre otros. [PAUSA 3s]<!-- AIRE: las islas grandes, en paneo lento; las aves -->

En noviembre de mil ochocientos cuarenta, el presidente Gamarra<!-- CAMBIA v9: Gamarra ya está presentado en las ESC 3, 7 y 8 --> y su ministro de Hacienda, Ramón Castilla, dieron el primer contrato del guano. [PAUSA 2,5s] Por nueve años, una sola sociedad podría vender en Europa todo el guano que quisiera. [PAUSA 0,5s] La formaban un capitalista peruano y tres franceses. [PAUSA 0,5s] El peruano había sido socio de Kinder y de Robertson en Londres. [PAUSA 0,6s] Y era amigo del presidente: en mil ochocientos treinta y tres, Gamarra lo había nombrado prefecto de Junín, y el capitalista lo había respaldado, hasta como garante de sus créditos.<!-- NUEVA v9: sube el pico (Q, p. 154: «nombrado, en 1833, prefecto de Junín por su amigo Gamarra, a quien respaldó e, incluso, otorgó garantías crediticias personales»; contexto C17) --> [PAUSA 5s]<!-- AIRE: la cámara vuelve a 1822 por el carril de afuera; la ficha de Quirós aparece allí y cruza en arco hasta 1840 --> A cambio, la sociedad pagó solo noventa mil pesos, en cuotas: unas dieciocho mil libras, la centésima parte de la deuda de Londres.<!-- CAMBIA v8: el dato se pesa; Q, p. 165 («90.000 pesos (18.000 libras)») y Q, p. 139 (1 816 000); 18 000 / 1 816 000 ≈ 1 %, cuenta nuestra [INF] que coteja el Escribano (Texto V0 cambio 3) --> [PAUSA 0,6s] El Estado necesitaba dinero con urgencia, porque se acercaba una guerra con Bolivia. [PAUSA 2,5s]

Según un diplomático de Estados Unidos, en Inglaterra el guano dejaba una ganancia neta de al menos cincuenta por ciento. [PAUSA 3s]<!-- AIRE: M7, la sorpresa del gato -->

Según Quiroz, fuentes independientes dan fe de sobornos a las más altas autoridades para conseguir estos contratos. [PAUSA 0,6s] El general Francisco de Vidal recordó en sus memorias el dinero que le ofrecía un agente de esa sociedad. [PAUSA 0,4s] Si lo hubiera aceptado, escribió, se habría convertido en el mayor millonario de la república. [PAUSA 2s]

Entonces, el Perú por fin tenía con qué pagar, y el primer contrato fue a parar a un antiguo socio del banquero de los préstamos y amigo del presidente.<!-- CAMBIA v9: el eco recoge la frase nueva --> [PAUSA 4,5s]<!-- AIRE: acta de Quirós y su sello -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `islas-guaneras`, `aves-guaneras` | «estaba en las islas de la costa: el guano» | 1840 | adentro | — | Q, pp. 164-165 |
| `frasco-n-p`, `hueso-y-sangre` | «Unos experimentos de los años treinta» | 1830 → 1839 | adentro | — | V, p. 18 |
| `gamarra`, `castilla`, `flecha-cargo-ministro-de-hacienda`, `contrato-del-guano` | «el presidente Gamarra y su ministro de Hacienda, Ramón Castilla» (`gamarra` ya está en el riel desde la ESC 3) | 1840-11 | adentro | investigado | Q, p. 165; pp. 134, n. 14, y 160 |
| `barra-monopolio-pactado` | «Por nueve años, una sola sociedad» | 1840 → 1849 | adentro | — | Q, p. 165 |
| `socios_franceses_guano` | «un capitalista peruano y tres franceses» | 1840 | adentro | investigado | Q, p. 165 |
| `quiros`, `flecha-negocio-socios-en-londres`, `arco-quiros-a-1840`, `flecha-contrato-guano-9-anos` | «El peruano había sido socio de Kinder y de Robertson en Londres» | 1822 → 1825 | afuera | investigado | Q, p. 154, n. 69; p. 165 |
| `flecha-dinero-solo-90000`, `saco-de-guano` | «la sociedad pagó solo noventa mil pesos» | 1840-11 | adentro | — | Q, p. 165 |
| `marca-guerra-con-bolivia`, `corte-rescindido-1841` | «se acercaba una guerra con Bolivia» | 1841 | adentro | — | Q, pp. 158 y 165; Markham 1892, p. 334 |
| `pickett`, `informe-de-pickett`, `flecha-ganancia-50` | «Según un diplomático de Estados Unidos, en Inglaterra el guano dejaba» | 1841-11-27 [VERIFICAR] | adentro | — | Q, p. 165 |
| `sobre-con-apreton`, `cadena-chica`, `lentes-oscuros` | «fuentes independientes dan fe de sobornos» | 1840 → 1841 | adentro | — | Q, p. 165 |
| `vidal`, `fonseca`, `fajo-de-billetes`, `flecha-dinero-punteada-soborno-ofrecido` | «El general Francisco de Vidal recordó en sus memorias» | 1840 → 1841 [VERIFICAR] | adentro | denunció o cuidó | Q, p. 165 |
| `acta-quiros`, `sello-sin-pena-registrada` | «fue a parar a un antiguo socio del banquero de los préstamos» | 1841 | adentro | investigado | Q, pp. 154, n. 69; 165; 167 |

**Imagen y aire:**
- «en las islas»: la cámara **viaja por el riel** de 1826 a 1840 siguiendo la barra `BOLSA CERRADA`, pasa de largo el tramo comprimido de los caudillos y llega a un panorama grande de las islas, que se recorre en paneo lento (`solemne`), con las aves en una capa aparte. **3 s sin voz.** El papel del riel, gastado desde 1816, vuelve a verse entero en 1840: hay con qué.
- **El arco de Quirós, ahora con su ancla.** Con «El peruano había sido socio de Kinder y de Robertson en Londres», la cámara se abre y retrocede por el carril de afuera hasta 1822–1825, donde están las siluetas de Kinder y de Robertson. Ahí, y solo ahí, aparece la ficha `FRANCISCO QUIRÓS (CON S) · SOCIO DE KINDER Y DE ROBERTSON EN LONDRES, 1822–1825`, con su flecha doble. La ficha se desclava y **cruza el riel en un arco de quince años**, del carril de afuera al de adentro, hasta el contrato de 1840; la cámara la sigue (`pesado`, arranca despacio, viaja y frena). **5 s sin voz.** En el v4 la ficha esperaba clavada desde la ESC 4 sin que nadie la nombrara; ahora entra cuando se dice y el viaje es el doble de largo.
- «nueve años»: sobre el riel, una barra punteada `MONOPOLIO PACTADO: 1840–1849`, que el corrector corta en 1841: `RESCINDIDO`. La sociedad siguió en el negocio (Q, pp. 165 y 167).
- Sin voz, en la ficha de la cifra: `90 000 PESOS (18 000 LIBRAS) · EN CUOTAS, EN EFECTIVO Y EN BILLETES` (Q, p. 165). Los billetes son los de la ESC 3.
- La foto de Vidal cuelga del contrato de 1840, en el carril de adentro. Lleva `[VERIFICAR]` en `linea.json`: el libro no fecha el ofrecimiento.
- Lo demás, como en el v4.

**Mascotas:** M7 (escalón 2, pico): la sorpresa del gato sobre ocre.

**Utilería y expresiones:**
- **Quirós: cadena chica y lentes**, en la esquina de arriba de la cartulina, sin tapar el nombre (pendiente 6 del A2). Hecho: el «extremadamente rentable contrato monopólico» y los sobornos de los que «fuentes independientes dan fe» (Q, p. 165).
- **Fonseca, el agente: un fajo de billetes verdes de historieta** en la mano tendida de su silueta; la flecha `SOBORNO OFRECIDO` va punteada (no pasó). Hecho: «las generosas ofertas de dinero hechas por Lucas Fonseca, un agente de Quirós y Allier» (Q, p. 165).
- **Vidal, expresión firme** (boca cerrada, mirada de frente), con `RECREACIÓN` y, debajo, `SEGÚN SU MEMORIA DE 1855`: que no aceptó lo cuenta él mismo.
- **Gamarra: las medallas** (ochenta de oro y quinientas de plata, Q, p. 134, n. 14) como recorte en su ficha. Sin expresión nueva.
- Castilla: nada.

**Fuente:** como en el v4 (Q, pp. 134, n. 14; 154, n. 69; 160; 165; 167; V, p. 18). El año de la guerra con Bolivia no está en la p. 165; la p. 158 da «La muerte en combate de Gamarra en 1841», y Markham 1892, pp. 333-334, cuenta esa campaña: guerra declarada en julio de 1841 y Gamarra muerto en Ingavi en noviembre.

**Tomas:** **el texto no cambia.** Cambian tres pausas; se resuelven en el montaje. Detalle en `tomas_v5.md`.

---

## ESC 10 — La década de los adelantos

**Cambio:** de «el guano es del Estado» a «el Estado lo empeña antes de venderlo, con el mismo que lo vende».
**Intensidad:** 3.
**Carga en la voz:** uno por ciento, doce, 1842, una cuarta parte, la quinta parte, cinco millones y medio (6). Presenta el consignatario y el adelanto.

**VO:**
Pero el Estado no esperó a vender el guano para gastarlo. [PAUSA 0,6s] Siguió siendo el dueño, y encargó la venta a casas comerciales llamadas consignatarias. [PAUSA 0,5s] El consignatario vendía el guano en el extranjero, cobraba una comisión y le cargaba al Estado los gastos.<!-- CAMBIA --> [PAUSA 0,5s] Además le daba adelantos al gobierno: préstamos a cuenta del guano que todavía no se había vendido. [PAUSA 2s]<!-- AIRE: el esquema del consignatario, completo -->

Según Quiroz, esos adelantos llegaron a cobrar hasta el uno por ciento de interés al mes. [PAUSA 0,4s] Son doce al año: el doble de lo que cobraba el préstamo de Londres.<!-- NUEVA --> [PAUSA 1,5s] Y las consignaciones iban a casas dispuestas también a sobornar a funcionarios de sucesivos gobiernos. [PAUSA 0,6s] Y los presidentes duraban poco: en mil ochocientos cuarenta y uno, en la guerra con Bolivia, Gamarra murió en combate.<!-- NUEVA v9 (Q, p. 158; la guerra con Bolivia, Markham 1892, pp. 333-334, en fuentes.md; contexto C18) --> [PAUSA 0,5s] Según Quiroz, su muerte y la caída de su sucesor al año siguiente desataron otra crisis de inestabilidad política, anarquía y saqueo.<!-- NUEVA v9 (Q, p. 158: «desencadenaron otra crisis de inestabilidad política, anarquía y saqueo») --> [PAUSA 2s]

Desde mil ochocientos cuarenta y dos, el consignatario más importante fue la casa Gibbs: la misma para la que Witt despachaba plata. [PAUSA 3s]

El que vendía el guano llevaba las cuentas, y además era el prestamista de su cliente.<!-- NUEVA --> [PAUSA 0,5s] Para Quiroz, así los consignatarios tenían pocos incentivos para ser honestos con las cuentas. [PAUSA 0,5s] Y un gobierno que les debía plata tenía pocos motivos para cambiarlos.<!-- NUEVA --> [PAUSA 2,5s]

Otro diplomático de Estados Unidos contó cómo fue uno de esos préstamos.<!-- CAMBIA v8: la fórmula repetía la de s09 (Escribano V0 n.º 25) --><!-- CAMBIA --> [PAUSA 0,4s] El gobierno aceptó que una cuarta parte de lo que dejaba su guano se le pagara con sus propios papeles de deuda.<!-- CAMBIA --> [PAUSA 0,5s] Esos papeles valían en la calle alrededor de la quinta parte de lo que decían.<!-- CAMBIA --> [PAUSA 0,6s] Es decir: de cada cien pesos de guano, veinticinco se le pagaban al Estado con papel que valía unos cinco.<!-- NUEVA --> [PAUSA 4s]<!-- AIRE: la barra de cien: 75 en moneda, 25 en papel que se encoge a 5; M8, el cuervo y su papel -->

Entonces, el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado. [PAUSA 4s]<!-- AIRE: vista del tramo 1840–1848 -->

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `esquema-consignatario` | «casas comerciales llamadas consignatarias» | 1842 | adentro | — | Q, p. 166 |
| `papel-comision`, `papel-gastos` | «cobraba una comisión y le cargaba al Estado los gastos» | 1842 | adentro | — | Q, p. 166 |
| `flecha-adelanto` | «préstamos a cuenta del guano que todavía no se había vendido» | 1842 | adentro | — | Q, p. 166 |
| `flecha-deuda-adelantos-1-al-mes` | «hasta el uno por ciento de interés al mes» | 1842 | adentro | — | Q, p. 166 |
| `barras-12-y-6` | «Son doce al año» | 1842 | adentro | — | Q, pp. 137 y 166 [INF: la cuenta] |
| `funcionarios`, `flecha-dinero-sobornos` | «sobornar a funcionarios de sucesivos gobiernos» | 1842 | adentro | — | Q, p. 166 |
| `gibbs`, `flecha-contrato-consignatario-1842-61`, `barra-gibbs` | «el consignatario más importante fue la casa Gibbs» | 1842 → 1861 | adentro | investigado | Q, p. 167 |
| `sombreros-vende-y-presta`, `nota-investigar-1846` | «llevaba las cuentas, y además era el prestamista de su cliente» | 1846 | adentro | — | Q, pp. 166-168 |
| `clay`, `carta-de-clay` | «Un diplomático de Estados Unidos contó cómo fue uno de esos préstamos» | 1848-01-11 | adentro | — | Q, p. 167, n. 105 |
| `barra-100-pesos-de-guano` | «una cuarta parte de lo que dejaba su guano» | 1848-01-11 | adentro | — | Q, p. 167, n. 105 |
| `papeles-de-deuda`, `barra-25-a-5` | «alrededor de la quinta parte de lo que decían» | 1848-01-11 | adentro | — | Q, p. 167, n. 105 |

**Imagen y aire:**
- **El esquema del consignatario** (el mecanismo de la escena), en la pizarra, que acumula: `ESTADO (DUEÑO)` → `CONSIGNATARIO` → `COMPRADORES EN EL EXTRANJERO`. Con «cobraba una comisión y le cargaba al Estado los gastos», del consignatario salen dos papeles hacia el Estado: `COMISIÓN` y `GASTOS A CUENTA DEL ESTADO`. Con «adelantos», la flecha de vuelta por debajo: `ADELANTO = PRÉSTAMO A CUENTA DEL GUANO QUE AÚN NO SE VENDE`. **2 s sin voz** con el esquema completo.
- «Son doce al año»: dos barras chicas, una al lado de otra: `ADELANTOS: 12 % AL AÑO` y `PRÉSTAMO DE LONDRES: 6 % AL AÑO`. Una es el doble de la otra; nada más.
- «llevaba las cuentas… era el prestamista»: en el esquema, el consignatario recibe dos sombreros de papel, uno encima de otro: `VENDE Y LLEVA LAS CUENTAS` y `PRESTA`. Sin voz: `1846: EL GOBIERNO ORDENA INVESTIGAR LAS COMISIONES DE GIBBS Y DE OTROS CONSIGNATARIOS` (Q, p. 168).
- **La cuenta de Clay** (dos fracciones de bases distintas, dichas una por una y resueltas en un número; `CLAUDE.md` §8). Una barra: `100 PESOS DE GUANO`. Paso 1, «una cuarta parte»: se parte en `75 EN MONEDA` y `25 EN PAPELES DE DEUDA`. Paso 2, «la quinta parte de lo que decían»: el trozo de 25 se encoge hasta 5 (`pesado`), y deja su contorno: `DICE 25 · VALE ≈ 5`. Paso 3, «papel que valía unos cinco»: el Estado recibe `75 + 5 = 80`; los `20` que faltan, en rojo apagado. **4 s sin voz**; en los dos últimos, M8.
- **Vista del tramo** 1840–1848 en la cola de 5 s: el contrato tachado de 1841, la barra de Gibbs (1842–1861, que sale del cuadro con su clip `CONTINÚA EN EL EP. 4`), Clay en 1848.
- Lo demás, como en el v4.

**Mascotas:** M8 (escalón 2). Sustituye al cuervo del v4, que se robaba una moneda de la bolsa de los adelantos: en el arco, a esta altura, a los ladrones chicos ya les roban.

**Utilería y expresiones:** la casa Gibbs no lleva cara ni cadena (es una casa, y lo que se le reprocha aquí lo cuenta Clay). La mano de la ventanilla (M8) es un recorte de levita, sin rostro.

**Fuente:** Q, p. 166 (el Estado «pagaba una comisión a los consignatarios, aparte de los costos de comercialización que eran cargados a la cuenta estatal»; el interés «que llegó hasta el uno por ciento mensual»); p. 167 (los adelantos y los préstamos «indujeron a los funcionarios estatales a perpetuar estos defectuosos contratos»; n. 105, Clay: «el gobierno peruano aceptó sus depreciados papeles, que ahora tienen un descuento de alrededor de 80 por ciento del valor nominal, como pago de una cuarta parte de la suma producida por la venta del guano»); p. 168 (las «manipulaciones contables», la investigación de 1846). Cuentas nuestras `[INF]`: 1 % al mes son 12 % al año sin capitalizar, y el doble del 6 % de Londres (Q, p. 137); de cada 100, una cuarta parte son 25, y 25 con un descuento del 80 % valen 5. Lo demás, como en el v4.

**Tomas:** se regraba (ocho frases nuevas o cambiadas). Detalle en `tomas_v5.md`.

---

## ESC 11 — El arreglo de 1849 y el balance

**Cambio:** de «se arregla Londres» a «se arregla, la deuda se duplica, los comisionados cobran, caen los sellos y casi ninguno es una pena; adentro quedan los papeles».
**Intensidad:** 3. Sube a 4 en el recorrido de los sellos y baja en el puente al Ep. 3.
**Carga en la voz:** 1849, tres millones seiscientas mil libras, el doble, medio por ciento, premio, cuatro de diez, catorce de diez, Kinder, 1831, La Mar, 1850 (11, en unos tres minutos).

**VO:**
La anarquía duró hasta mil ochocientos cuarenta y cinco, cuando Ramón Castilla, que había vencido al caudillo Manuel Ignacio Vivanco, llegó a la presidencia.<!-- NUEVA v9 (Q, p. 160: «En el periodo 1844-1845, la anarquía en el país dio paso a un amplio apoyo [...] al general Ramón Castilla, nombrado presidente después de vencer a Vivanco»; «caudillo Manuel Ignacio Vivanco», p. 158; contexto C19b) --> [PAUSA 0,5s] Era el mismo que había sido ministro de Hacienda de Gamarra.<!-- NUEVA v9 (Q, p. 160) --> [PAUSA 1,5s] Quedaba arreglar la deuda vieja con los acreedores de Londres.<!-- CAMBIA 5-dic: Q, p. 178 no dice que fuera la condición para volver a prestar --> [PAUSA 1s] Castilla se lo encargó a dos comisionados peruanos.<!-- CAMBIA v9: sin «ya presidente», que la frase nueva acaba de decir --> [PAUSA 0,4s] El acuerdo se firmó en enero de mil ochocientos cuarenta y nueve. [PAUSA 1s]

El arreglo fue un canje: los bonos viejos, que ya nadie pagaba, se cambiaron por bonos nuevos.<!-- NUEVA --> [PAUSA 0,5s] A los intereses que el Perú no había pagado en más de veinte años también se les dio su bono.<!-- NUEVA --> [PAUSA 0,6s] Así, la deuda reconocida llegó a unos tres millones seiscientas mil libras: casi el doble de lo contratado.<!-- CAMBIA v8: una cifra, una base (G5): lo que se duplica es lo contratado, no lo que llegó; V, tabla 1, p. 13, en [cotejo] (Texto V0 cambio 4; Escribano V0 n.º 2) --><!-- CAMBIA --> [PAUSA 0,8s] Y para pagarla se comprometió la mitad de lo que dejara el guano vendido en Gran Bretaña.<!-- CAMBIA --> [PAUSA 3s]<!-- AIRE: las dos capas de bonos; la flecha de la mitad del guano cruza el riel -->

Los comisionados tenían que elegir una casa de Londres que hiciera el canje.<!-- NUEVA --> [PAUSA 0,5s] Primero fueron a la casa Gibbs: a cambio de darle el manejo del canje, le pidieron para ellos una comisión de medio por ciento de todo el arreglo.<!-- CAMBIA 5-dic: «a cambio de», Q, p. 178 --><!-- NUEVA --> [PAUSA 0,6s] Gibbs, según Quiroz, solo habría aceptado pagarla si quedaba justificada ante el gobierno peruano.<!-- NUEVA --> [PAUSA 1s] Terminaron eligiendo a otra casa, que el autor llama de dudoso prestigio.<!-- CAMBIA --><!-- CAMBIA v9: «Quiroz» iba en la frase anterior --> [PAUSA 0,5s] Ese contrato incluía un premio no revelado para ellos. [PAUSA 0,6s] Además recibieron una comisión en bonos nuevos, y según Quiroz más que duplicaron ese beneficio en poco tiempo. [PAUSA 1s] Entonces, la deuda de Londres se pagaría con la mitad del guano, y los comisionados cobraron por arreglarla.<!-- NUEVA v8: contesta en voz la pregunta de s05 (Texto V0 cambio 5; G13); Q, pp. 178-179 --> [PAUSA 4s]<!-- AIRE: cadena y lentes; M9; el acta de los comisionados -->

Falta la cuenta que sacó Alfonso Quiroz: lo que costó la corrupción, comparado con lo que gastaba el Estado. [PAUSA 0,6s] Al final de la colonia, ese costo equivalía a unos cuatro de cada diez pesos del gasto. [PAUSA 0,6s] En la independencia temprana, por cada diez pesos que gastaba el Estado, equivalía a casi catorce. [PAUSA 1s] Pasa de diez porque Quiroz cuenta también costos indirectos: el contrabando y la inversión que no llegó. [PAUSA 1s]<!-- AIRE: las dos barras sobre el riel, 1810–1820 y 1821–1829 --> Con Gamarra y La Fuente bajó a unos ocho, y en el primer gobierno de Castilla volvió a unos cuatro: lo mismo que al final de la colonia.<!-- NUEVA v9 (Q, p. 551, cuadro A.7: colonia tardía 41 %, independencia temprana 139 %, Gamarra/La Fuente 80 %, Castilla 1.º 41 %; contexto C23) --> [PAUSA 0,4s] Y para Quiroz, eso seguía siendo corrupción muy alta.<!-- NUEVA v9, cotejo n.º 5: Q, p. 554, «muy alta corrupción» es más del 30 % del presupuesto --> [PAUSA 3s]<!-- AIRE: dos barras más, 1829–1833 y 1845–1851; la última queda a la altura de la primera -->

Queda la última pregunta: ¿alguien pagó por todo lo anterior? [PAUSA 1,5s]<!-- AIRE: la cámara baja de la barra 1821–1829 al acta de Kinder, en 1826 --> Contra Kinder, los diplomáticos peruanos vieron un solo remedio, un juicio en Inglaterra, y lo llamaron un mal mayor.<!-- CAMBIA v6 --> [PAUSA 2s]

A La Fuente lo sacó de la vicepresidencia la esposa de Gamarra, en mil ochocientos treinta y uno, acusándolo de conspiración y de peculado.<!-- CAMBIA v9: ya sabemos de quién era vicepresidente (ESC 7); Quiroz dice quién lo sacó (Q, p. 153: doña Francisca Zubiaga «obligó al vicepresidente La Fuente a que dejara su cargo en abril de 1831, acusándolo de conspiración y peculado»; contexto C25) --> [PAUSA 0,3s] Peculado es robar los fondos públicos que uno tiene a su cargo. [PAUSA 0,5s] Años después volvió al gobierno, y llegó a ministro de Hacienda. [PAUSA 0,5s] Según Quiroz, en mil ochocientos cuarenta y tres se sospechaba que había huido con veintitrés mil dólares.<!-- NUEVA 5-dic: la tira SOSPECHA tiene voz, Q, p. 158 --> [PAUSA 1s] De Kinder y de los comisionados, el libro no registra ninguna pena.<!-- NUEVA v8: contesta en voz «¿alguien pagó…?» (Texto V0 cambio 6; G13); frase de ausencia, Q, p. 140, n. 30, y p. 179: la coteja el Escribano --> [PAUSA 4s]<!-- AIRE: el segundo sello de La Fuente; M10; sin voz, la cámara sigue por el riel hasta 1849 y cae el sello de los comisionados (orden de años: 1826, 1831, 1843, 1849) -->

Hubo excepciones, pero pocas.<!-- PREGUNTA A GERSON (v8, n.º 2): cambió el 5-dic, sin decisión escrita, tu «Hubo una excepción.» (v3). Q, p. 146 dice «uno de los pocos oficiales de alto rango honestos». --><!-- CAMBIA 5-dic: «uno de los pocos oficiales de alto rango honestos», Q, p. 146 --> [PAUSA 0,4s] La Mar, el presidente derrocado en mil ochocientos veintinueve, devolvió a su legítimo dueño la hacienda con que lo premiaron:<!-- CAMBIA v9: la ESC 7 ya lo presentó (cotejo v9 n.º 22); «Hubo excepciones, pero pocas» queda como estaba --> según Quiroz, una acción correcta que otros líderes ignoraron. [PAUSA 4s]<!-- AIRE: el acta corta de La Mar, en añil; la coda del gato, si Gerson la aprueba -->

Entonces, ¿cuán endeudado nace un país que acaba de independizarse?<!-- NUEVA 5-dic: eco de la pregunta central, en negro (Nivel Ep. 1, A1) --> [PAUSA 1,5s] Afuera, el Perú terminó debiendo casi el doble de lo contratado.<!-- CAMBIA v8: la misma base que s11.p2 (G5). Opción para Gerson, no aplicada: «casi cuatro veces lo que le llegó» [INF] --> [PAUSA 1s] Londres quedó arreglado. [PAUSA 0,5s] Pero seguía la deuda de adentro: lo tomado y lo prestado en nombre de la patria.<!-- CAMBIA v8: «la otra pila» era palabra de producción; el término fijo es «la deuda de adentro» (Escribano V0 n.º 3; G2, G19) --> [PAUSA 0,5s] Según Quiroz, en general esa deuda no se había reconocido, o se había garantizado con billetes muy depreciados. [PAUSA 0,8s] Eran reclamos que casi no valían nada.<!-- NUEVA --> [PAUSA 1,5s]<!-- CAMBIA v8: respiro entre la respuesta y el puente al Ep. 3 (Texto V0 cambio 7) --> Un año después, en marzo de mil ochocientos cincuenta, siendo Castilla presidente, una ley abrió el camino para pagarlos.<!-- CAMBIA v8 (Gerson, 2026-12-12: «Apruebo la v8 con “siendo Castilla presidente”»). Quiroz no dice «firmó»: p. 170 y n. 111, «la dación de la ley del 16 de marzo de 1850»; Castilla presidente, p. 551 --><!-- CAMBIA 5-dic (Gerson): Castilla presidente; «promulgación», Q, p. 161; la ley, p. 170 y n. 111 --> [PAUSA 0,6s] Entre los beneficiados estuvo José Rufino Echenique: le concedieron trece mil ochocientos pesos en vales.<!-- PREGUNTA A GERSON (v8, n.º 3): Q, p. 176, n. 126 lo vincula con la consolidación posterior, ya en su gobierno. Propuesta: «Entre quienes se beneficiaron con esa consolidación estuvo, otra vez, José Rufino Echenique: oficialmente le concedieron trece mil ochocientos pesos en vales.» --><!-- NUEVA 5-dic: la tarjeta de Echenique tiene voz, Q, p. 176, n. 126 --> [PAUSA 5s]<!-- AIRE: el riel completo, de 1777 a 1849; es también el corte de la toma -->

Próximo episodio: La deuda defraudada.

**Línea:**
| Pieza | Entra con (ancla exacta de la voz) | En el riel | Carril | Bando | Fuente |
|---|---|---|---|---|---|
| `decreto-1842-tachado` | «había que arreglar la deuda vieja» | 1842-01 | afuera | — | V, p. 22, n. 22 |
| `castilla-presidente`, `osma`, `barreda`, `rivero`, `flecha-cargo-comisionado-1848` | «se lo encargó a dos comisionados peruanos» | 1848-12 | afuera | investigado | Q, p. 178 |
| `costura-ocre`, `ficha-londres-31-enero-1849` | «El acuerdo se firmó en enero de mil ochocientos cuarenta y nueve» | 1849-01-31 | afuera | — | V, p. 26 y n. 40 |
| `bonos-viejos`, `bonos-nuevos-activos` | «se cambiaron por bonos nuevos» | 1849-01-31 | afuera | — | Q, pp. 178-179; V, p. 11 y tabla 1, p. 13 |
| `bonos-intereses-atrasados` | «también se les dio su bono» | 1826 → 1849 [VERIFICAR] | afuera | — | V, p. 11 y tabla 1, p. 13; Q, p. 179 |
| `pila-3613800`, `contorno-1816000` | «casi el doble de lo prestado» | 1849 [VERIFICAR] | afuera | — | V, tabla 1, p. 13 [INF: 3 613 800 / 1 816 000 = 1,99] |
| `bonistas`, `flecha-flujo-mitad-del-guano` | «la mitad de lo que dejara el guano vendido en Gran Bretaña» | 1849 | afuera | — | V, p. 26 y n. 40 |
| `mano-tendida`, `flecha-dinero-punteada-piden-0-5`, `papel-solo-si-se-justifica` | «le pidieron para ellos una comisión de medio por ciento» | 1848-12 → 1849-01 | afuera | — | Q, p. 178 y n. 136 |
| `murrieta`, `flecha-contrato-elige-a-murrieta` | «Terminaron eligiendo a otra casa» | 1849-01 | afuera | — | Q, p. 178 |
| `flecha-dinero-premio-no-revelado`, `puros-x2`, `sobre-con-apreton` | «un premio no revelado para ellos» | 1849-01 | afuera | — | Q, p. 179 |
| `cadena-chica`, `lentes-oscuros`, `recorte-mendiburu-1871`, `acta-osma-barreda` | «más que duplicaron esa ganancia en poco tiempo» | 1849 | afuera | investigado | Q, p. 179 y n. 138 |
| `medallon-quiroz` | «la cuenta que sacó Alfonso Quiroz» | fuera del riel | — | — | — |
| `barra-41`, `hilo-crudo-cuadro-de-quiroz` | «unos cuatro de cada diez pesos del gasto» | 1810 → 1820 | adentro | — | Q, p. 551, cuadro A.7 |
| `barra-139` | «equivalía a casi catorce» | 1821 → 1829 | adentro | — | Q, p. 551, cuadro A.7 |
| `rotulo-costos-indirectos` | «el contrabando y la inversión que no llegó» | 1821 → 1829 | adentro | — | Q, pp. 545-546 |
| `flecha-denuncia-no-devuelve-los-bonos`, `flecha-castigo-tachada-no-lo-llevan-a-juicio`, `sello-kinder-sin-pena-registrada` | «un juicio en Inglaterra» | 1826-05-15 | afuera | investigado | Q, p. 140, n. 30 |
| `sello-comisionados-sin-pena-registrada` | «llegó a ministro de Hacienda» (sin voz propia: cae en el respiro, al llegar la cámara a 1849; va después de los dos sellos de La Fuente) | 1849 | afuera | investigado | Q, p. 179 |
| `sello-destituido-1831`, `flecha-castigo-destituido-1831` | «lo sacaron de la vicepresidencia» | 1831-04 | adentro | las dos cosas | Q, p. 153 |
| `tira-peculado` | «Peculado es robar los fondos públicos que uno tiene a su cargo» | 1831-04 | adentro | — | DLE, s. v. *peculado* |
| `sello-ministro-de-hacienda-1843` | «llegó a ministro de Hacienda» | 1843 | adentro | las dos cosas | Q, p. 158 |
| `la_mar`, `hacienda-ocucaje`, `acta-la-mar`, `sello-devolvio-la-hacienda` | «La Mar, el presidente derrocado» | 1827 [VERIFICAR] | adentro | denunció o cuidó | Q, p. 146 y n. 48 |
| `sello-arreglado-1849` | «Londres quedó arreglado» | 1849 | afuera | — | V, p. 26 |
| `papeles-reclamo`, `pila-adentro` | «Eran reclamos que casi no valían nada» | 1821 → 1849 | adentro | — | Q, pp. 169-170 |
| `ley-16-marzo-1850`, `tarjeta-proximo-1850` | «una ley abrió el camino para pagarlos» | 1850-03-16 | adentro | — | Q, p. 170 y n. 111 |

**Imagen y aire:**
- **El canje, por pasos** (el mecanismo de la escena). Paso 1, «los bonos viejos»: los bonos de 1822 y de 1825, con el sello `IMPAGO`, se apilan a la izquierda. Paso 2, «se cambiaron por bonos nuevos»: cruzan una mesa y salen del otro lado como bonos nuevos, `BONOS ACTIVOS (EL PRINCIPAL): £1 759 100 · 4 % AL AÑO`. Paso 3, «también se les dio su bono»: de los veintitrés años sin pagar (la barra de la bolsa cerrada, 1826–1849) cae una segunda pila, `BONOS POR LOS INTERESES ATRASADOS: £1 854 700`. Paso 4, «casi el doble»: las dos pilas, una sobre otra, `£3 613 800`, al lado del contorno ocre de lo prestado, `£1 816 000`. Sin voz: `LOS INTERESES ATRASADOS SE RECALCULARON AL 65 % DE SU VALOR` (Q, p. 179).
- «la mitad de lo que dejara el guano»: una flecha de flujo sale de las islas (carril de adentro, 1840), **cruza el riel** y sube hasta los bonistas en 1849: `MITAD DEL GUANO` (y debajo, chico, `VENDIDO EN GRAN BRETAÑA`). Con ella, la costura ocre cierra el corte rojo de 1826. **3 s sin voz.** Sin voz, chica: `GIBBS LE ENTREGA ESA PLATA A MURRIETA SIN QUE PASE POR EL GOBIERNO` (V, p. 26).
- **La comisión pedida a Gibbs** (nueva). Del collage de los comisionados sale una mano tendida hacia la ficha de Gibbs, con una flecha de dinero **punteada**: `PIDEN 0,5 % PARA ELLOS`. De Gibbs vuelve un papel: `SOLO SI SE JUSTIFICA ANTE EL GOBIERNO PERUANO`. La mano se retira y gira hacia la ficha de Murrieta, que entra con «otra casa».
- **El recorrido de los sellos** reemplaza a la lluvia sobre la fila de actas. Con «¿alguien pagó por todo lo anterior?», la cámara baja de la barra `1821–1829` al acta de Kinder, que cuelga ahí mismo, en 1826, y desde ahí **recorre el riel**, deteniéndose en cada acta doblada, que se abre lo justo para que caiga su sello: Kinder, 1826, `SIN PENA REGISTRADA` (y recién aquí la flecha de denuncia de Olmedo y Paredes, `NO DEVUELVE LOS BONOS`, y la de castigo tachada, `NO LO LLEVAN A JUICIO`); La Fuente, 1831, `DESTITUIDO`; La Fuente, 1843, `→ MINISTRO DE HACIENDA`; los comisionados, 1849, `SIN PENA REGISTRADA`. Al pasar se encienden un instante los sellos que ya estaban (Monteagudo, 1822; Bolívar, 1826; Quirós, 1841) y caen, chicos, los de los oficiales premiados y los aduaneros. La cámara viaja, se detiene y viaja: nunca se mueve mientras cae un sello.
- La voz va en este orden: Kinder (1826), los comisionados (1849), La Fuente (1831 y 1843), La Mar (1827). Sobre el riel eso es un zigzag: 1826 → 1849 → 1831 → 1843 → 1827, con tres cambios de sentido. El guion conserva el orden del v4 porque cambiarlo es decisión de Gerson; la recomendación es ponerlo en orden de años (`revision_manuscrito_v5.md`, D4).
- En los cuadros de La Fuente (1831 y 1843), la foto de Vidal queda fuera: está en 1840, a más de medio cuadro de distancia en el plano cerrado. `EN EL GOBIERNO DE VIDAL` va escrito en el campo del acta.
- **La Mar**, en 1827: su foto con marco añil y la pestaña `CUIDÓ`; a su lado, la viña de Ocucaje con una cinta: `DEVUELTA A SU DUEÑO`. Es la única hacienda del episodio que vuelve a ser imagen: las cinco de la ESC 2 tenían lacre.
- **El puente.** «Eran reclamos que casi no valían nada»: en el carril de adentro, los papeles `RECLAMO` de la ESC 3, grises, de 1821 a 1849; la flecha larga `SE PAGARÁ MÁS CARO` llega por fin a su punta, en 1850. «una ley abrió el camino para pagarlos»: en 1850, una hoja con lacre, `LEY DEL 16 DE MARZO DE 1850`, y los papeles grises, de derecha a izquierda, recuperan el color. **6 s sin voz**: la cámara se abre al riel completo, de 1777 a 1849.
- Cierran las pruebas de imprenta y el índice con el Ep. 2 encendido. Tarjeta: **`PRÓXIMO · 1850 · LA DEUDA DEFRAUDADA`** y, debajo, sin voz: `¿QUIÉN TENÍA ESOS PAPELES EL DÍA QUE EMPEZARON A VALER?`
- Lo demás (Murrieta, Mendiburu, la cuenta, los CONTINÚA), como en el v4. Las dos barras de la cuenta se dibujan **sobre el riel**, en sus años: `1810–1820: 41 %` a la izquierda de la costura y `1821–1829: 139 %` a la derecha.

**Mascotas:** M9 y M10 (escalón 3) y la coda opcional.

**Utilería y expresiones:**
- **Los comisionados: cadena chica y lentes** sobre el collage (cuerpo de levita con un bono por cabeza), y **dos puros**, uno en el collage y otro sobre la ficha de Murrieta, cuando entra el `«PREMIO» NO REVELADO`. Hechos, con la voz de Quiroz: el contrato con Murrieta «incluía un "premio" no revelado para los comisionados peruanos» y la comisión en bonos «cuyo beneficio inicial más que duplicaron en el corto plazo» (Q, p. 179); la comisión personal pedida a Gibbs (Q, p. 178).
- **La Fuente, en 1843: sin expresión nueva y sin bolsa.** Que «había huido con 23.000 dólares» es una sospecha (Q, p. 158: «se sospechaba»): va escrita en el campo del acta, con su cautela, y no se dibuja.
- **La Mar: expresión serena**, la de su retrato. Sin utilería.

**Fuente:** Q, p. 178 (los agentes «inicialmente se acercaron al consignatario guanero Antony Gibbs & Sons, a quien solicitaron una comisión personal de 0,5 por ciento del monto total del acuerdo de la deuda, a cambio de otorgarle el manejo exclusivo de la conversión de la vieja deuda peruana en bonos nuevos. Gibbs solo habría aceptado pagar si esta comisión estaba claramente justificada y sustentada ante el gobierno peruano»; «Sin embargo, en enero de 1849 los agentes diplomáticos peruanos prefirieron nombrar […] a Cristóbal de Murrieta & Co.»; los bonos nuevos, al 4 %); p. 179 (los intereses «recalculados a 65 por ciento de su valor»); V, p. 11 y tabla 1, p. 13 (1 759 100 + 1 854 700 = 3 613 800 libras); V, p. 26. El puente: Q, p. 169 (la deuda no reconocida o garantizada con billetes) y p. 170 («Reclamos que, antes de 1850 prácticamente carecían de valor»; «la ley del 16 de marzo de 1850», que «oficialmente abrió la consolidación de la deuda interna»; «Los especuladores compraron documentos de reclamo o deuda a muy bajo precio»: de ahí la pregunta de la tarjeta). «Más de veinte años»: el Perú dejó de pagar en 1826 y «siguió sin pagar hasta 1849» (V, p. 11; Q, p. 136); 1849 − 1826 = 23 años, que son más de veinte. Es una resta sobre dos fechas con página, no una inferencia. Lo demás, como en el v4.

**Tomas:** se regraba la toma 0 (diez frases nuevas o cambiadas); la toma 1, «Próximo episodio: La deuda defraudada.», se conserva. Detalle en `tomas_v5.md`.

---

## Las cinco preguntas, respondidas

- **¿Desde cuándo?** Desde la colonia (el crédito público de 1777 y los más de catorce millones heredados) y desde la guerra (1820–1824). El guano entra en 1840.
- **¿Quiénes?** Los marcos almagre del riel: San Martín y Monteagudo; Cochrane; los jefes de provincia (Delgado en Sayán, el gobernador de Chincha Baja); Bolívar y Sucre; Paroissien y Kinder; Robertson; La Fuente; Gamarra; Salaverry; Andrés de Santa Cruz; Elías; Castilla; Quirós; Osma y Barreda. <!-- CAMBIA v9 -->
- **¿Cómo robaron?** Con seis mecanismos que el episodio explica por pasos: el secuestro, el préstamo forzoso con su billete sin respaldo, el bono que entrega menos de lo que cobra, el contrabando en barcos de guerra, el adelanto del consignatario y el canje con comisión.
- **¿Cuánto?** Por cada diez pesos que gastaba el Estado en la independencia temprana, el equivalente a casi catorce, con el contrabando y la inversión perdida dentro de la cuenta; unos ocho con Gamarra y La Fuente, y unos cuatro con el primer Castilla, como al final de la colonia. Casos con cifra: los trescientos mil pesos del sur para Gamarra (cuarenta y nueve mil de Puno en un solo envío), los dos millones de Otero y los dos millones de premio (Bolívar, 1826; Gamarra, 1839). <!-- CAMBIA v9 -->
- **¿Salieron impunes?** El recorrido de los sellos lo deja a la vista: un expulsado, un recompensado, un destituido que volvió como ministro de Hacienda y, para Kinder, Quirós, los comisionados y los oficiales premiados, ninguna pena registrada en el libro. La única acción correcta registrada es la de La Mar.
