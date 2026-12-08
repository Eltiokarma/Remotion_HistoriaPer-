# Auditoría de dirección: el piso de 24 px en las tomas anchas del Ep. 1 (2026-12-08)

Pedido de Karma (2026-12-08). Son 13 piezas del corcho cuyo cuerpo de texto se lee por debajo de 24 px de pantalla mientras la voz
las nombra. Revisé cada una con el criterio de `diseno-y-animacion` (jerarquía, dónde mirar, una idea por cuadro, movimiento con
oficio, legibilidad y tiempo de lectura) y, para cámara y composición, con `estructura-visual-motion`. **No modifiqué
`animatic_escenas.py`, `escenas.json` ni el código. Aquí solo hay propuestas.**

Hoja de contactos: [`auditoria_direccion_piso_hoja.jpg`](auditoria_direccion_piso_hoja.jpg). A la izquierda está cada cuadro
como sale hoy y a la derecha, la propuesta, en el momento en que la voz nombra la pieza.

## Cómo se midió

1. Bajé de R2 lo que usa el episodio (494 archivos) y reconstruí con `python3 videos/005-la-plata-y-el-mercurio/animatic_construir.py`.
   Salen los mismos 13 avisos «el cuerpo de … se lee a … px», con las mismas cifras de la lista. El constructor necesitó
   `pyloudnorm`, que instalé con pip.
2. Para cada pieza saqué su `en` de `escenas.json`, la frase de `narracion_tiempos.json` que contiene su ancla y los estados
   de cámara de `props.tomas`. Usé la misma ventana de lectura que `riel_comprueba` (desde `en` hasta `en + caracteres / 17 + 1 s`)
   y la misma caja de pieza (`riel_motor.caja`). El tiempo de episodio es el inicio de la escena (los que dio la sesión
   principal) más `en`.
3. Los encuadres propuestos salen de `riel_motor.encuadre()` (con la cinta en cuadro) o de la misma cuenta con los márgenes de
   `C.CUADRO` sin la cinta. El tamaño en pantalla es el cuerpo en el mundo (`riel_compone.cuerpo_mundo`) por la escala.
4. Los cuadros son fijos, a media resolución, sacados con Remotion (`renderStill`). Los de «hoy» salen del `escenas.json` del
   commit y los de la propuesta, de una copia en el scratchpad con las tomas y los `tam` cambiados. No hubo render de video.

**Dos datos que cambian lo que se puede proponer:**

- **`tam` va por escalones**: 34 (nivel 1), 28 (nivel 2) y 26 (nivel 3) (`riel_compone.nivel_corcho`). Si se escribe 30, queda en 28.
  CORRUPTELA, CICLO y TRADICION tienen `tam=30` en el código, así que alguien quiso que fueran más grandes que una tira
  común, pero el motor las deja en 28. «Agrandar» significa pasar a 34, el tamaño de los títulos.
- **Con la cinta en cuadro, una pieza baja no se acerca.** `encuadre()` deja la cinta arriba si así no se aleja más de un 28 %, y
  la escala queda limitada a `1000 / (borde de abajo + 110)`. Por eso LLEGO, ORDEN_T y FIADOR, que están en las filas de abajo
  (y ≈ 1100–1550), no pasan de 0,76–0,82 aunque se las encuadre solas. Para leerlas hay que dejar salir la cinta (con el riel de
  cuadro arriba) o agrandar la letra. Además, `_abre()` aleja las tomas de `S.plano` para no cortar piezas con texto. Así se
  explica que CORRUPTELA, SOCIOS, ORDEN_T y FIADOR, que tienen `S.plano` con `emax` de 0,95 a 1,1, terminen entre 0,77 y 0,87.
  Una toma que tiene que quedar cerca se escribe en `S.tomas_extra`, como ya se hace en s05 (línea 784) y en s08 (líneas 1084 y 1094).

## Resumen

| # | Pieza | Hoy | Propuesta | Queda en | ¿Gerson? |
|---|---|---|---|---|---|
| 1 | s01 LLEGO | 21,3 px (0,76) | (a) una toma sin cinta a 1,0 sobre los dos barcos, Juan, LLEGO y CAPT; reemplaza la automática | **28,0 px** | no |
| 2 | s01 LOND | 20,2 px (0,72) | (a) una sola toma a 0,96 sobre LOND y REG46; reemplaza dos automáticas | **26,8 px** | no |
| 3 | s01 REG46 | 20,2 px (0,72) | la misma toma de LOND | **26,8 px** | no |
| 4 | s01 CORRUPTELA | 22,7 px (0,87) | (b) `tam` 30 → 34 (nivel 1); la cámara no cambia | **27,5 px** | no |
| 5 | s03 SOCIOS | 21,5 px (0,82) | (b) `tam` 27 → 34; la cámara no cambia | **26,1 px** | sí, por jerarquía (ver la ficha) |
| 6 | s03 CONTRABANDO | 18,3 px (0,65) y solo **1,7 s** a la vista | (d) la definición pasa a la cartela de la foto V_PISCO; en el corcho la tira queda como marca (c) | **≈ 30 px** en la foto | **sí** |
| 7 | s04 CICLO | 16,8 px (0,60) | (a) toma con cinta a 0,87 después de ver el tablero entero, y (b) `tam` 30 → 34 | **29,5 px** (24,3 sin el `tam`) | no |
| 8 | s06 FAVOR | 22,8 px (0,88) | (b) `tam` 25 → 28 (nivel 2); la cámara no cambia | **24,5 px** | no |
| 9 | s06 ORDEN_T | 22,2 px (0,79) | (a) una toma sin cinta a 1,0 sobre Amat, la orden y su tira; reemplaza el plano y la automática | **28,0 px** | no |
| 10 | s06 FIADOR | 20,2 px (0,78) | (d) otra hoja para la venganza; mientras tanto, (b) `tam` 25 → 34 | **26,4 px** provisional | **sí** |
| 11 | s07 VISITADOR | 21,8 px (0,78) | (a) toma con cinta a 1,0 sobre Areche y VISITADOR; reemplaza la automática | **28,0 px** | opcional: acercar la tira a Areche |
| 12 | s07 TRADICION | 21,0 px (0,75) | (a) una toma sin cinta a 1,0 para todo el párrafo de Túpac Amaru; reemplaza dos planos | **28,0 px** | no |
| 13 | s07 FUENTE_1781 | 20,8 px (0,74) | la misma toma de TRADICION | **28,0 px** | no |

Saldo de movimiento: se quitan 7 tomas y se ponen 5. Quedan **dos movimientos de cámara menos**, lo que ayuda a la regla de
≥ 20 % de cámara quieta (§4), y ninguna pieza vuelve a quedar bajo el piso. Ninguna propuesta es «acercar y volver a abrir» en
seco. Cuando la cámara se acerca, aprovecha un movimiento que ya existía o el cambio de idea que marca la voz («Entonces, el
ciclo…», «Juan de Alasta, no»), y la apertura siguiente ya estaba en el plan.

## Ficha por pieza

### 1. s01 LLEGO · 131,2 s del episodio (escena: `en` 28,6 s)

- **Voz:** «Juan llegó sin problemas.» Sigue: «La marina británica capturó el barco de Ulloa…».
- **Toma de hoy:** automática a los 27,65 s («va a lo que nombra la voz: JJ44, LLEGO, CAPT»), a 0,761, quieta hasta los 33,4 s.
  JJ44, LLEGO y CAPT se nombran en menos de 2,4 s y la toma los junta. CAPT queda abajo (y 1100), y con la cinta en cuadro la
  escala no puede subir.
- **En cuadro:** 11 piezas, contando las de s00 (QUIROZ y el libro) y la foto de Quito. La tira de tres palabras queda sola
  abajo, lejos de la foto de Juan.
- **Decisión: (a).** Este cuadro tiene una sola idea: dos barcos y dos destinos. Lo que hay que mirar es el título del
  viaje, los dos barcos, Juan con «llegó sin problemas» y, enseguida, «capturado». Sin cinta y a 1,0, todo eso entra entero y
  la foto de Quito queda cortada a la izquierda, como contexto. Con OCT44 en el grupo, su tira queda justo debajo del riel de
  cuadro y no se corta. Así lo comprobé en el cuadro: en el primer intento, sin OCT44, quedaba debajo del riel.
- **Cambio:** líneas 356 a 358, agregar `cam=False` a JJ44, LLEGO y CAPT, y después de la línea 358:
  ```python
  _c1 = [_caja_pieza(EP.piezas[i][1], MARCO) for i in ("OCT44", "NAVJ", "NAVU", "JJ44", "LLEGO", "CAPT")]
  S.tomas_extra.append({"en": round(S.A("Juan llegó sin problemas") - 0.75, 2), "dura": 0.95, "escala": 1.0, "peso": "pesado",
      "x": round((min(c[0] for c in _c1) + max(c[2] for c in _c1)) / 2), "y": round((min(c[1] for c in _c1) + max(c[3] for c in _c1)) / 2 + 35),
      "ano": 1744, "_ids": ["OCT44", "NAVJ", "NAVU", "JJ44", "LLEGO", "CAPT"],
      "motivo": "«Juan llegó sin problemas»: los dos barcos y sus dos destinos; la cinta sale y queda el riel de cuadro"})
  ```
  (Con los datos de hoy da x 10781, y 856. El `+ 35` es (150 − 80) / 2 de `C.CUADRO`. `_caja_pieza` se importa en la línea 780,
  así que en s01 habría que importarlo antes.)
- **Queda:** LLEGO a 28,0 px y CAPT a 28,0 px (hoy, 26 × 0,76). Después sigue la toma automática de los 33,43 s, a 0,895, sobre los
  papeles.

### 2 y 3. s01 LOND · 141,9 s y REG46 · 144,9 s (`en` 39,34 y 42,34)

- **Voz:** «Aun así, en Londres lo trataron bien, y la Royal Society, la sociedad científica inglesa, lo hizo miembro.» REG46
  («VUELVE A ESPAÑA EN 1746») es un dato que pone la pantalla: la voz no lo dice.
- **Toma de hoy:** dos automáticas idénticas (38,59 s y 41,59 s, ambas a 0,723 y con la cámara en 10398, 702). La segunda no se
  mueve: es un movimiento vacío. El cuadro muestra todo el viaje de 1735 a 1746, con 16 piezas.
- **Decisión: (a).** Las dos se convierten en una sola toma con cinta a 0,958 sobre LOND y REG46. No es un acercamiento que haya
  que deshacer, porque a los 45,31 s la cámara ya se va a COAUTORES (1,3). Descarté (b): pasarlas a 34 las dejaría más grandes que
  todas las tiras del viaje, y la Royal Society es un epílogo, no el punto del párrafo.
- **Cambio:** líneas 361 y 362, `cam=False` en LOND y REG46, y una toma en `S.tomas_extra` a `S.A("la Royal Society") - 0.75`
  con `encuadre([caja(LOND), caja(REG46)], 1.0)`. Con los datos de hoy da x 10906, y 453, escala 0,958.
- **Queda:** 26,8 px las dos. **Ojo:** en los bordes quedan cortadas VEGA (el hito de 1755), dos legajos, la foto de Quito y
  JUAN. Es normal en una toma más cerrada, pero `_abre` no lo revisa en `tomas_extra`: hay que mirar los avisos del constructor
  y la hoja.

### 4. s01 CORRUPTELA · 172,7 s (`en` 70,12)

- **Voz:** «Para ese abuso, la época ya tenía una palabra: corruptela.» Luego: «El diccionario de 1729 la definía así: mala
  costumbre o abuso introducido contra la ley».
- **Toma de hoy:** el plano de la línea 408 (`emax=1.0`) termina a 0,871 porque `_abre` lo abre para no cortar V_QUITO. Igual la
  corta: en el cuadro queda a medias en el borde derecho. La cámara se queda **23 s** quieta en ese plano (de 70,2 a 93,8 s).
  La mitad izquierda está vacía y es donde después camina el gato.
- **Decisión: (b).** Es el concepto que nombra el episodio, y en el código ya tiene `tam=30`, más que una tira. Le corresponde
  el nivel 1. Con 34, el cuerpo de la definición mide 31,6 px en el mundo y el título 41. No hace falta otro movimiento, y el
  plano largo con el gato sigue igual.
- **Cambio:** línea 410, `tam=30` → `tam=34`.
- **Queda:** 27,5 px. **A vigilar:** la ficha crece hacia abajo y en el cuadro de prueba la chincheta cae sobre el título. Eso lo
  resuelve el motor al recolocarla; hay que verlo en la hoja.

### 5. s03 SOCIOS · 325,5 s (`en` 49,24)

- **Voz:** «Se asoció con comerciantes de alto rango, nacidos en España.»
- **Toma de hoy:** el plano de la línea 530 (`emax=1.0`) termina a 0,825 porque se abre para no cortar V_CANETE. En cuadro hay tres
  piezas: SOCIOS, CASTELL y V_CANETE.
- **Decisión: (b).** El cuadro ya cumple: tiene una idea y pocas piezas. Lo único que falla es el tamaño. Con 34, la ficha se lee a
  26,1 px sin mover nada.
- **Lo que debe ver Gerson:** con 34, el título «SUS SOCIOS» mide 41 px y pesa casi tanto como la foto de Castelldosrius. Los
  socios son el sujeto de esta frase y de la siguiente (el contrabando), así que creo que lo aguanta. La alternativa (a) es una
  toma a 1,0 con cinta (26,0 px), pero deja V_CANETE cortada abajo.
- **Cambio:** línea 529, `tam=27` → `tam=34`.

### 6. s03 CONTRABANDO · 330,8 s (`en` 54,48)

- **Voz:** «Contra las órdenes de la Corona, ellos hacían contrabando con capitanes de barcos franceses.» La definición
  («CONTRABANDO = CONTRAVENIR UN BANDO O DECRETO / PROHIBIDO: EL TRATO CON EXTRANJEROS») la pone la pantalla.
- **Toma de hoy:** hay tres movimientos en 2,4 s. Una automática a los 53,73 s dura 0,65 s; el plano de la línea 536 (a 0,654) llega a
  los 54,38 s, y a los 56,11 s la cámara **entra en la foto de Pisco**. La tira está en el corcho apenas **1,7 s**, a 18 px,
  y para leerla hacen falta 5,7 s (82 caracteres a 17 por segundo, más 1 s). El problema no es solo la escala: es el tiempo.
  Al volver de la foto (87,0 s, a 0,81) la tira queda en el borde y no se lee.
- **Decisión: (d) y (c).** La definición pasa a la foto. En V_PISCO, la cartela del título («3 BARCOS FRANCESES · PISCO» /
  «Q, P. 94 · LOS BARCOS VAN SIN BANDERA», línea 555) está a la vista desde `bar + 1.0` hasta `t_h2`, con la cámara quieta.
  Ahí cabe una línea de ~30 px de pantalla: «CONTRABANDO: TRATO PROHIBIDO CON EXTRANJEROS · Q, P. 93 Y N. 79». Se lee mientras los
  barcos fondean, que es lo que la define. En el corcho, la tira se queda como marca y memoria del tablero: no tiene que leerse
  ahí. Ese es el motivo que hay que escribir. Además, `cam=False` en CONTRABANDO (línea 532) quita la toma de 0,65 s.
- **Lo que debe ver Gerson:** cambia lo que dice la foto. La cartela pasa a tener tres líneas, y hay que decidir si cuenta como un
  rótulo o como dos para el tope de cuatro rótulos encendidos. También hay que decidir si la tira del corcho se acorta (una línea,
  «CONTRABANDO = TRATO PROHIBIDO CON EXTRANJEROS») o queda como está.
- **Queda:** ≈ 30 px de pantalla durante varios segundos dentro de la foto. En el corcho sigue en 18 px, como marca, con el
  motivo escrito.

### 7. s04 CICLO · 498,9 s (`en` 85,6)

- **Voz:** «Entonces, el ciclo tenía tres pasos: pagar por el cargo, recuperarlo desde abajo y comprar al juez.» Cierra la
  sección: es el «entonces» de §8.
- **Toma de hoy:** «vuelve de la foto al corcho» a los 82,5 s, a **0,60** (el mínimo del motor), quieta hasta el final de la
  escena: 9 s con la síntesis a 17 px. El segundo pase del motor («se acerca a lo que hay que leer») no se activó porque
  cortaba más piezas. El tablero completo tiene un oficio real: es la imagen que junta lo dicho, con los corregidores, el
  tributo, el reparto y los jueces.
- **Decisión: (a) y (b).** Al volver, la cámara se queda abierta los ~3 s del «Entonces…» y se ve el tablero entero. Con «pagar
  por el cargo» se acerca a la síntesis con sus actores: los corregidores (paso 1), curas y caciques (paso 2) y los jueces con el
  soborno (paso 3). El movimiento tiene motivo, porque la voz pasa del conjunto a la regla, y cierra la sección sobre la síntesis.
  Con la cinta en cuadro, la escala llega a 0,869. Con `tam=34` (el código ya pedía 30), la tira se lee a 29,5 px.
- **Cambio:** línea 681, `tam=30` → `tam=34`, y después:
  ```python
  S.tomas_extra.append({"en": round(A("pagar por el cargo") - 0.1, 2), "dura": 1.2, "peso": "pesado", "ano": 1575, "_ids": ["CORREG", "JUECES", "CICLO"],
      **encuadre([caja(EP.piezas[i][1]) for i in ("CORREG", "JUECES", "CICLO")], 1.0),
      "motivo": "«Entonces, el ciclo»: del tablero entero a la síntesis, junto a los corregidores y los jueces"})
  ```
  Con los datos de hoy da x 360, y 511, escala 0,869.
- **Queda:** 29,5 px, o 24,3 px si no se cambia el `tam`. **A vigilar:** con 34, la tira mide 617 de ancho y en el cuadro de
  prueba pisa unos 10 px de la foto «EL TRIBUTO Y LA DOBLE CUENTA». El motor tiene que correrla (y la comprobación de solapes lo
  dirá). En el primer intento, sin cinta, la etiqueta del hito «DÉCADA DE 1560» quedaba cortada bajo el riel de cuadro: por eso la
  toma va con cinta.

### 8. s06 FAVOR · 688,5 s (`en` 33,32)

- **Voz:** «Las primeras decisiones fueron a su favor.» Enseguida: «el nuevo virrey, Manuel de Amat…».
- **Toma de hoy:** automática a los 32,57 s, a 0,875, sobre FAVOR y AMAT, que se nombran en menos de 2,4 s. Queda quieta 12 s,
  mientras la flecha «NUEVAS INVESTIGACIONES» sale de Amat hacia Ulloa y cae el sello «ACUSADO». Ese cuadro ancho tiene oficio:
  una relación se ve con sus dos extremos.
- **Decisión: (b).** Acercarse a FAVOR y volver a abrir al segundo siguiente sería mover por mover. Basta un escalón de letra: la
  tira está en el nivel 3 (`tam=25` → 26) y pasa al nivel 2 (`tam=28`), como las demás tiras de dato.
- **Cambio:** línea 840, `tam=25` → `tam=28`.
- **Queda:** 24,5 px. Está justo sobre el piso. Si el motor la mueve y la toma se abre un 2 %, vuelve a quedar debajo.

### 9. s06 ORDEN_T · 751,2 s (`en` 96,0)

- **Voz:** «Madrid ya había aceptado relevar a Ulloa, y al virrey Amat le había ordenado no interferir con su partida.» Viene
  después del silencio deliberado de «y perdió».
- **Toma de hoy:** el plano de la línea 882 (a los 90,81 s, a 0,773) y, cinco segundos después, una automática a los 95,25 s
  (a 0,794) que suma RECREA6 y PREMIO6 porque se nombraron hace poco y están cerca. La tira está abajo (y 1060), y con la cinta no
  pasa de 0,82.
- **Decisión: (a).** Es un solo movimiento después del silencio, sin la cinta y a 1,0: Amat, el pliego con su sello y lo que
  ordena Madrid. La cámara se queda quieta hasta PANAMÁ (101,99 s). La mitad derecha queda vacía, y es aire en la dirección de lo
  que sigue (la carta de Panamá entra por la derecha).
- **Cambio:** línea 881, `cam=False` en ORDEN_T. Línea 882, el `S.plano` pasa a `S.tomas_extra` en `madrid + 0.2`, sin cinta, sobre
  AMAT, ORDEN y ORDEN_T, a 1,0. Con los datos de hoy da x 16517 e **y ≈ 895**: hay que sumar unos 40 px al centro calculado para
  que la etiqueta del hito de 1764 quede entera detrás del riel de cuadro. Con +20 todavía asomaba un borde.
- **Queda:** 28,0 px.

### 10. s06 FIADOR · 788,3 s (`en` 133,12)

- **Voz:** «Juan de Alasta, no: era su partidario y su fiador, el que respondía por él con sus propios bienes.» Luego: «En
  venganza, Amat lo metió preso».
- **Toma de hoy:** el plano de la línea 913 (`emax=0.95`) termina a 0,775 y queda **24 s quieto** (de 132,3 a 156,1 s), con **17
  piezas en cuadro**. Es toda la hoja de 1764: Amat, el premio, la orden, Panamá, la lista, Beranger, el consejo, la cita y
  Alasta. La tira con la definición está abajo a la izquierda, a ~400 px de la foto de Alasta, a la que explica.
- **Decisión: (d).** La hoja está saturada (§ Composición en pantalla: como mucho 6 piezas visibles y 4 con texto). La regla de
  Gerson del 2026-12-05 es pasar a otra hoja del corcho. No hay un encuadre que la arregle. Alasta está arriba (y ≈ 550) y FIADOR
  abajo (hasta y 1544): sin la cinta, para que entren los dos, la escala no pasa de ~0,85. Con letra de 28, eso da 23,8 px, y la
  foto de Alasta queda debajo del riel de cuadro (lo vi en el cuadro de prueba).
- **Mientras Gerson decide, (b):** `tam=25` → `tam=34` en la línea 912 da 26,4 px sin tocar la cámara. Cuesta jerarquía: una
  definición al tamaño de un título.
- **Lo que debe ver Gerson:** una hoja nueva para «la venganza», con ALASTA, FIADOR al lado y ALASTA_PRESO en el mismo lugar, y
  la flecha de Amat entrando desde la hoja de 1764. Así quedan tres tiempos: Alasta (quién es), fiador (qué es) y Amat lo mete
  preso (la flecha).

### 11. s07 VISITADOR · 830,3 s (`en` 10,98)

- **Voz:** «Desde mil setecientos setenta y siete lo intentó José Antonio de Areche, un visitador: un enviado de Madrid con amplios
  poderes.» Abre la sección de la rebelión y la reforma.
- **Toma de hoy:** automática a los 8,63 s, a 0,778, que suma CITA74 porque es de la escena anterior y está cerca. Entran 15
  piezas, casi toda la hoja de Amat. La tira queda arriba, al centro, encima de «AMAT AL CONSEJO», y se lee como si fuera de esa
  hoja, no de Areche.
- **Decisión: (a).** Personaje nuevo y sección nueva: una idea. Toma con cinta a 1,0 sobre ARECHE y VISITADOR. A los 15,13 s la
  toma siguiente ya abre un poco (0,852) para la copia del informe.
- **Cambio:** línea 937, `cam=False` en VISITADOR y ARECHE (`silueta` pasa `**kw` a `S.pz`: basta `cam=False` en la línea 935), y una toma en
  `S.tomas_extra` a `A("un visitador") - 0.75` con `encuadre([caja(ARECHE), caja(VISITADOR)], 1.0)`. Con los datos de hoy da
  x 17534, y 430.
- **Queda:** 28,0 px.
- **Opcional (proximidad):** mover la tira debajo de la foto de Areche. Hoy está 440 px a su izquierda, sobre la hoja de Amat.

### 12 y 13. s07 TRADICION · 867,9 s y FUENTE_1781 · 876,6 s (`en` 48,58 y 57,26)

- **Voz:** «Para Quiroz, era otro reformador contra la corrupción de los funcionarios, en la tradición de Guamán Poma. Fue
  apresado y ejecutado. La ejecución fue en mayo de mil setecientos ochenta y uno, en la plaza del Cuzco.»
- **Tomas de hoy:** «vuelve de la foto» a los 48,08 s (a 0,751, quieta 5,8 s), después el plano de la línea 961 a los 53,84 s (a 0,946,
  para el sello) y el de la línea 971 a los 56,51 s (a 0,744, para la fuente). Son tres movimientos en 8,5 s para tres piezas que
  están juntas. La síntesis de 165 años queda en la esquina de abajo a la izquierda, a 21 px, con media pantalla vacía.
- **Decisión: (a).** Una sola toma de lectura para el párrafo: al asentarse la vuelta (~49,6 s), sin la cinta y a 1,0, se ven
  TUPAC, TRADICION y el lugar de FUENTE_1781. La cámara se queda quieta hasta la foto de lo abolido (65,49 s). El sello de
  «APRESADO Y EJECUTADO» (§24.1, 28 px a 0,946) queda más grande y la referencia de la fuente se lee mejor que a 0,744. La vuelta
  ancha de los 48,08 s se conserva: orienta, porque se ve la foto del Cuzco volver a su lugar en el corcho.
- **Cambio:** se quitan los `S.plano` de las líneas 961 y 971 y se agrega una toma en `S.tomas_extra` a
  `A("en la tradición de Guamán Poma") + 1.0`, sin cinta, sobre TUPAC, TRADICION y FUENTE_1781, a 1,0. Con los datos de hoy da
  x 18391, y 1358. Si TRADICION pasara a `tam=34` (la línea 958 ya pide 30), sería la misma decisión que con CICLO; con esta toma
  no hace falta.
- **Quedan:** 28,0 px las dos. **A vigilar:** el riel de cuadro pasa sobre el borde de arriba de la foto V_CUZCO, que ya se vio.
  Es una imagen y no un texto, pero hay que mirarlo en la hoja.

## Lo que necesita decisión de Gerson

1. **CONTRABANDO:** ¿la definición pasa a la cartela de la foto de Pisco? ¿Cuenta como un rótulo más? ¿La tira del corcho se
   acorta o queda como marca?
2. **FIADOR:** ¿hoja nueva para la venganza de Amat (Alasta, fiador y Alasta preso)? Mientras tanto, ¿se acepta la tira con
   letra de título (34)?
3. **Nivel 1 (34) en el corcho** para CORRUPTELA, CICLO y SOCIOS (y opcionalmente TRADICION). En las tres primeras el código ya
   pedía más que 28 y el motor lo bajó. La duda es si el nivel 1 se reserva para títulos de ficha o también vale para síntesis y
   conceptos clave. Si dice que no, CORRUPTELA y SOCIOS necesitan una toma (a), con las piezas de borde cortadas que eso trae.
4. **Opcional:** acercar la tira VISITADOR a la foto de Areche.

## Lo que encontré de paso (no es dirección; para la sesión principal)

- **Reconstruir no reproduce el `escenas.json` del commit.** Con las imágenes de R2 recién bajadas, el constructor reescribe
  `piezas` y `mascotas` en 7 escenas (−5745 líneas: recortes de expresiones y ciclos de mascotas). Las **tomas son idénticas** y los
  13 avisos también. Devolví `escenas.json` al estado del commit con `git checkout`. Puede ser que el manifiesto o las imágenes
  de R2 no sean las del último commit.
- **El constructor necesita `pyloudnorm`** (`sonido_spotting` → `musica_spotting.lufs`), y no está en el entorno de la nube.
- **La comprobación no mira el corcho sin cinta.** `riel_comprueba` revisa la franja del riel de cuadro solo dentro de las fotos.
  En el corcho, una toma sin cinta puede dejar la etiqueta de un hito asomada bajo el riel de cuadro, y no salta ningún aviso.
  Me pasó en mis primeros encuadres de LLEGO, CICLO y ORDEN_T, y lo vi en los cuadros. Si estas propuestas entran con
  `tomas_extra`, vale la pena extender la comprobación de la franja al corcho.
- **`_abre()` y el piso se contradicen.** Para no cortar piezas, `_abre()` aleja los `S.plano`. El segundo pase del piso no
  acepta un encuadre más cerrado si corta más piezas. Por eso las 13 tomas son «decisiones de dirección»: el motor elige no cortar
  antes que leer. Un criterio posible: el piso gana cuando lo cortado es una pieza ya leída de otra escena (V_QUITO, CITA74,
  V_CANETE).

## Reporte de diseño

```
Ficha de tarea: que el espectador lea cada pieza del corcho que la voz nombra (≥ 24 px de pantalla) sin perder el conjunto cuando el conjunto es la idea.
Sistema: el existente (TIPO_CORCHO 34/28/26, C.CUADRO, pesos del canal). No hay decisiones nuevas de sistema; la pregunta del nivel 1 queda para Gerson.
Movimientos: LLEGO (atención, 0,95 s pesado, reemplaza), LOND+REG46 (atención, quita una toma vacía), CICLO (explicación: del conjunto a la regla, 1,2 s pesado, nueva),
  ORDEN_T (atención, 1,2 s, reemplaza dos), VISITADOR (atención, 0,95 s, reemplaza), TUPAC+TRADICION+FUENTE (atención, 1,0 s, reemplaza dos). Neto: −2.
Verificación: lista de avisos confirmada con el constructor; encuadres calculados con riel_motor.encuadre y caja; px = cuerpo_mundo × escala;
  13 cuadros de hoy + 14 de la propuesta, mirados uno por uno (3 encuadres corregidos tras verlos: etiquetas de hitos bajo el riel de cuadro).
No verificado: la propuesta no pasó por el motor (los cuadros se hicieron editando una copia de escenas.json): faltan las comprobaciones de solapes,
  cortes y recolocación con los tam nuevos; el tiempo de lectura de CONTRABANDO dentro de la foto; nada visto en movimiento ni en un celular.
Hipótesis: con ≥ 24 px durante la ventana de lectura, la tira se lee en un 1080p apaisado en celular (el piso de la auditoría tipográfica); se comprueba mirando la hoja a tamaño de teléfono.
Conflictos: ninguno con el repo; el choque _abre/piso es del motor, no de este skill.
```

## Estado de la aplicación (2026-12-08, pedido de Karma)

Apliqué las propuestas que no dependen de Gerson, una por commit, en la rama `claude/auditoria-direccion-piso`. En cada paso
reconstruí, comparé los avisos con el paso anterior, corrí `npm run validar` y `npm run reglas` (las dos sin errores) y miré los
cuadros fijos. Para que la reconstrucción saliera igual al commit tuve que bajar **todo** el manifiesto (`recursos.mjs bajar`):
con `--video` no se bajan los ciclos de las mascotas (`ciclos/v6`), y sin ellos el constructor arma otras mascotas.

| Pieza | Antes | Queda | Commit | Cómo quedó (cambios frente a la propuesta) |
|---|---|---|---|---|
| s01 LLEGO | 21,3 px | **25,1 px** | `a9931c0` | Sin la cinta, pero a **0,896** y no a 1,0: hubo que sumar la foto de Jorge Juan, porque su cara cambia a «secreto» en ese momento y sin ella salía un aviso nuevo. Con `arriba=110`, las etiquetas de 1735 y 1744 quedan fuera de cuadro. |
| s01 LOND / REG46 | 20,2 px | **26,8 px** | `3423b3c` | Una toma con la cinta, corrida 300 px para que la etiqueta de Vega no quede cortada a media palabra. Queda un borde de la etiqueta de 1735, a la izquierda, junto a la foto de Quito: a 0,958 no hay un corrimiento que deje fuera las dos. |
| s04 CICLO | 16,8 px | **28,0 px** | `dbf06c7` | **Sin la cinta, a 1,0** (con la cinta, los curas y caciques no dejan pasar de 0,83). Entran enteros los cinco actores del ciclo. `tam` sin cambio. Queda un «casi» de 14 px entre los bordes izquierdos de CICLO y CORREG: el motor fija CICLO en el tercio 640 y no se deja correr. |
| s06 FAVOR | 22,8 px | **24,5 px** | `71521cd` | `tam` 25 → 28, como se propuso. |
| s06 ORDEN_T | 22,2 px | **28,0 px** | `509ba7b` | Como se propuso; `arriba=90` deja fuera la etiqueta del hito de 1764. |
| s07 VISITADOR | 21,8 px | **28,0 px** | `696b5d7` | La toma arranca con «José Antonio de Areche», no con «un visitador», para no mover la cámara después de que Areche entró. |
| s07 TRADICION / FUENTE_1781 | 21,0 / 20,8 px | **28,0 / 28,0 px** | `9e2cfcb` | Corrida 270 px: la síntesis cae en el margen 96 y Túpac Amaru en el tercio 640. |

Para escribir estas tomas agregué en `animatic_escenas.py` el ayudante `toma_lectura()`, con o sin la cinta, que respeta los
márgenes de `C.CUADRO` y deja correr el cuadro. Al final del episodio hay 129 tomas, 2 menos que antes, y 153,8 s de cámara en
movimiento sobre 1295 s.

**Quedan bajo el piso, esperando a Gerson:** CORRUPTELA (22,7 px) y SOCIOS (21,5 px), que dependen de si se acepta el nivel 1
en el corcho; CONTRABANDO (18,3 px), que depende de pasar la definición a la foto de Pisco; y FIADOR (20,2 px), que depende de
una hoja nueva para la venganza.

**Lo que aprendí al aplicarlas, para quien escriba tomas a mano:** una toma sin la cinta hay que mirarla en el cuadro. La
etiqueta de un hito que queda justo debajo o encima del riel de cuadro asoma cortada, y ninguna comprobación lo avisa. Pasó en
LLEGO, CICLO y ORDEN_T, y en cada caso se arregló con `arriba`.

## Excepción declarada: CREDITO (s10), 22,0 px (2026-12-08)

**Composición: se rompe a propósito** (COMPOSICION_PANTALLA §6, punto 11). El cuerpo de la tira CREDITO («PRÉSTAMOS CON
INTERÉS AL TESORO · DESDE 1777») se lee a 22,0 px mientras la voz la nombra, 2 px bajo el piso de 24. Queda así, por decisión
del árbitro de la vista previa (sesión Fable, 2026-12-08):

- **Motivo:** en esa toma manda la cita del golpe («quizás fuera el primer golpe militar moderno en el Perú»): emoción primero.
  Cerrar la cámara por 2 px movería piezas de s10 ya auditadas (CAUSA, GOLPE, CASTELL10, BOLSA300).
- **Prueba hecha:** subir `tam` de 26 a 28 y a 29 no cambia nada. El cuerpo de una tira va por niveles: 26, 28 y 29 caen en
  el mismo y siguen en 22,0 px. Llegar a 24 pide el nivel 1, y esa pieza no lo es. Se deja `tam=26`.
- Tampoco pasó a caja baja en el bloque 4d: es un rótulo sin verbo, no una frase.

**Los otros cuatro avisos de cuerpo** (CORRUPTELA 22,7 px, SOCIOS 21,5, CONTRABANDO 18,3 y FIADOR 20,5) ya estaban antes del
bloque 4 de tipografía. No bloquean la vista previa de ~50 MB (`validar` pasa sin errores; decisión del árbitro, 2026-12-08)
y **quedan aceptados como excepción de composición: aceptado por Gerson, 2026-12-08** (lo dijo en la sesión del árbitro de la
vista previa, a las 20:20 UTC). Con eso se cierran los cinco avisos de cuerpo del Ep. 1: CREDITO, CORRUPTELA, SOCIOS,
CONTRABANDO y FIADOR quedan bajo el piso de 24 px a propósito. Los arreglos propuestos arriba (nivel 1 en el corcho, la
definición en la foto de Pisco, la hoja nueva para la venganza) dejan de ser pendientes; se retoman solo si él los pide.
