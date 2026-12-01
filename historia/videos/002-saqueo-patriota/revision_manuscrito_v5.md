# Revisión del manuscrito v5 · Ep. 2 «Saqueo patriota» · 1 de diciembre de 2026

Paso 2c de `../DIRECCION_EXPEDIENTE.md` §18: el guion del Ep. 2 vuelve a escribirse para la dirección v2 (§17). Este archivo dice qué se entrega, qué cambió y por qué, qué fe se puede dar del texto, qué tiene que decidir Gerson y qué queda sin verificar. **No se generó voz ni imagen, y no se tocó nada fuera de esta carpeta.**

## 1. Qué se entrega

| Archivo | Qué es |
|---|---|
| `guion-v5.md` | El guion: la voz de las diez escenas, con sus marcas de aire, y por escena la tabla de la línea (pieza, ancla, año, carril, bando y página), la imagen que cambia, las mascotas y la utilería |
| `linea.json` | La línea de tiempo con el esquema de §17.2: 6 tramos, 137 hitos con fecha, carril, piezas, `ancla_voz` y fuente; 30 llevan `[VERIFICAR]`. Suma las diez apariciones de las mascotas |
| `linea_comprobar.py` | Comprueba que cada ancla sea una frase exacta de la voz, que los hitos vayan en el orden en que se dicen, que tengan fuente y que las mascotas no retrocedan de escalón. Hoy pasa sin errores |
| `planos_v5.md` | 106 planos con su transición, su cámara y sus recursos; 51 imágenes por generar, con tamaño y cuidado de época; las banderas por verificar; la estimación de créditos |
| `tomas_v5.md` | Frase por frase, qué voz se conserva y cuál se regraba |
| `pendientes_reparto_v5.md` | Lo que se le pide a `reparto.json`: el campo `bando` con página, una persona nueva, nueve relaciones y siete dudas |
| `fuentes.md` | Sección nueva al final, «Añadidos del guion v5» |

## 2. El encargo, punto por punto

| # | Encargo | Qué se hizo | Dónde |
|---|---|---|---|
| 1 | Marco de arranque y ganchos | La ESC 0 dice contra quién es la guerra y por qué se pide plata. La ESC 1 abre con el marco en cuatro frases: 1820, llega San Martín; 1821, La Serna depone al virrey Pezuela y se proclama la independencia; la guerra dura hasta 1824; el erario ya estaba en ruinas por los préstamos de guerra del lado del rey. El enlace con el Ep. 1 es el mismo golpe con que ese episodio cierra (Pezuela depuesto por La Serna) y su misma flecha, que cruza la costura de 1821. El enlace con el Ep. 3 es un hecho y una pregunta: los reclamos que casi no valían nada, la ley de marzo de 1850 y, en la tarjeta, `¿QUIÉN TENÍA ESOS PAPELES EL DÍA QUE EMPEZARON A VALER?` | ESC 0, 1 y 9; `fuentes.md` |
| 2 | Explicaciones | Seis mecanismos pasan de «hubo robo» a «así funcionaba», cada uno en tres o cuatro pasos que la imagen acumula: el secuestro, el reclamo y el billete sin respaldo, el bono que entrega 75 y cobra sobre 100, el contrabando en barcos de guerra, el adelanto del consignatario con la cuenta de Clay, y el canje de 1849 con la comisión pedida a Gibbs. La consolidación no se explica aquí: es del Ep. 3, y el puente la deja anunciada | ESC 2, 3, 4, 6, 8 y 9 |
| 3 | Aire para animar | Cada tramo sin voz está marcado en la voz con `<!-- AIRE: … -->`. Son unos 260 s de pausas escritas; los más largos, los 6 s del muelle de noche (ESC 6), los 5 s del arco de Quirós (ESC 7) y las vistas de tramo. El episodio pasa de 13:18 a unos 18 minutos | Voz de cada escena |
| 4 | Línea de tiempo | `linea.json`, con dos carriles (arriba Londres, abajo el Perú) y el riel como erario | `linea.json`; «La línea del Ep. 2» en el guion |
| 5 | Nada entra antes de ser nombrado | Cada pieza tiene su ancla exacta y el comprobador lo verifica. Dos piezas del v4 entraban antes y se mudaron: la ficha de Quirós (de la ESC 4 a la ESC 7) y la denuncia contra Kinder (de la ESC 5 a la ESC 9) | Tablas «Línea»; `linea_comprobar.py` |
| 6 | Dos bandos | Tabla de bandos en el guion y, con página, en los pendientes del reparto. La Fuente lleva marco partido, y el marco se completa en pantalla: mitad añil en la ESC 4, cuando acusa, y la otra mitad, almagre, en la ESC 6 | Guion; `pendientes_reparto_v5.md`, n.º 1 |
| 7 | Mascotas con arco | Diez apariciones: tres de escalón 1, cinco de escalón 2 y dos de escalón 3, en orden, cada una con su función de tono; ninguna en las ESC 2 y 3. Una coda opcional | «Las mascotas del Ep. 2» en el guion; `linea.json` |
| 8 | Utilería y expresiones | Reloj de oro, puros, fajo de billetes y cinco expresiones, cada una con su página; y la lista de quién **no** lleva nada y por qué | Cada escena; `fuentes.md` |
| 9 | Planos y recursos | `planos_v5.md` | — |
| 10 | Tomas | `tomas_v5.md`: se regraban ocho escenas; s05 y s07 se conservan | — |
| 11 | Lo que dejó abierto el A2 | **La foto de Vidal en la ESC 9:** cuelga del contrato de 1840 y los sellos de La Fuente caen en 1831 y 1843, en planos cerrados; ya no comparten cuadro. **El corcho recargado:** el tablero único se reparte sobre el riel; solo se enciende lo que la voz dice, los rótulos de flecha se ocultan fuera del foco, y las vistas abiertas no llevan rótulos. Además: los lentes de Quirós van a la esquina de la cartulina, la costura de 1821 separa el Ep. 1 del Ep. 2, y las mascotas nuevas piden sombra de contacto | «La línea del Ep. 2»; ESC 7 y 9 |

## 3. Qué se decidió con cada skill

**`experto-youtube`.** El gancho ya cumplía la promesa en menos de 40 s (un préstamo que entrega 75 de cada 100) y se conserva; solo gana la frase que lo hace entendible para quien no viene del Ep. 1. El problema que la auditoría del v3 predijo, la caída en la ESC 1 por definiciones sin personas, se ataca poniendo el marco delante: primero un desembarco, un virrey depuesto y una caja vacía, y recién después las dos deudas. La ESC 1 termina con una promesa que se puede cobrar («en cada caso vamos a anotar quién se llevó qué, y qué le pasó») y la ESC 6 abre con una frase que retoma la pregunta de la mitad antes de cambiar de tema. El riesgo nuevo es la duración: unos 18 minutos piden que cada escena avance, y por eso ninguna explicación repite una anterior. Hipótesis para anotar antes de publicar: la retención de la ESC 1 mejora frente al Ep. 1, y el punto más flojo pasa a ser la ESC 8, que sigue siendo la más conceptual.

**`estructura-visual-motion`.** Las cinco decisiones del episodio: **qué cambia**, el riel se llena de izquierda a derecha y el carril de afuera queda vacío veintitrés años; **qué permanece**, arriba es Londres, abajo es el Perú, a la derecha es después; **qué progresa**, el papel del riel (gastado de 1816 a 1839, entero desde 1840) y el arco de las mascotas; **qué se reserva**, el único cambio de carril (Quirós) y el único corte seco (la sorpresa del gato), los dos en el pico; **qué debe verse**, en cada mecanismo, la parte que no llega a la caja, siempre en rojo apagado y siempre con su contorno. Se cuidó no vender tamaños como datos: las barras de 100 y 75, y la de 100, 25 y 5, conservan la proporción.

**`direccion-historia`.** Cada escena conserva su «de X a Y» y entre escenas cabe «pero» o «por eso» (el encadenamiento del guion). La curva de intensidad no cambia. El único silencio sin música sigue en la ESC 3. La lista negra, pasada sobre la voz: sin coincidencias.

## 4. La fe del escribano

**Acta · `guion-v5.md` (voz y textos de pantalla nuevos) · 1 de diciembre de 2026**

Frases de voz leídas: 175, de las cuales 68 son nuevas o cambiadas. Frase más larga: 25 palabras. La regla de las diez palabras por oración no se aplica a la voz: manda `CLAUDE.md` §8 (una idea por frase, para el oído), como en el v4.

Hallazgos de la pasada, **ya corregidos** en el guion:

| # | Escala | Gravedad | Dónde | Decía | Vicio | Dice ahora |
|---|---|---|---|---|---|---|
| 1 | 1 · Verdad | Alta | ESC 4 | «Kinder no ponía el dinero de su bolsillo» | Afirmación sin página; el libro dice que Kinder debía adelantar dinero (p. 139) | Se quitó; queda «Kinder vendía el préstamo en bonos» |
| 2 | 1 · Verdad | Media | ESC 2 | «en plena guerra casi nadie compraba» | Causa que el libro no da | «con la economía por los suelos eran difíciles de vender» (p. 131) |
| 3 | 1 · Verdad | Media | ESC 9 | «una ley mandó pagarlos» | La ley abrió el reconocimiento; no ordenó un pago | «una ley abrió el camino para pagarlos» (p. 170) |
| 4 | 1 · Verdad | Media | ESC 9 | «Entonces eligieron a otra casa» | Afirma una causa; Quiroz solo pone los dos hechos uno tras otro | «Terminaron eligiendo a otra casa» |
| 5 | 4 · Oración | Media | ESC 6 | «La Fuente, como prefecto de Arequipa, protegía…» | Inciso entre el sujeto y su verbo | Vuelve la frase del v4, con el marco delante; la definición de prefecto va antes |
| 6 | 4 · Oración | Media | ESC 1, 2, 6 y 8 | Seis frases de 26 a 28 palabras | Pasaban el tope de 25 | Partidas en dos, cada una con su idea |
| 7 | 5 · Palabra | Baja | ESC 4 | «El abuso estaba en la entrada» | Vago | «El abuso estaba en lo que se entregaba» |
| 8 | 6 · Campo | Media | Rótulos de flecha | Cuatro rótulos de 25 a 38 caracteres | Pasaban los 22 de la convención | Acortados, con la precisión en una segunda línea chica |

Lo que queda, y por qué **no se da fe**:

- **Altas, 3:** las tres fechas del marco que la voz dice y Quiroz no da (el desembarco de 1820, la proclamación de 1821 y el fin de la guerra en 1824). Son fechas de colegio y coinciden en lo que devolvió la búsqueda, pero no se abrió ninguna fuente con página. Mientras sigan así, esas tres frases no se graban.
- **Medias, 4:** las seis definiciones nuevas son nuestras y de memoria (*virreinato*, *erario*, *secuestro*, *usura*, *prefecto*, *plata piña*); «pagaba interés sobre las cien» es una lectura de la nota 25, no una cita; «en más de veinte años» sale de restar 1826 de 1849; y la regla del quinto en 1825 se apoya en un edicto realista de 1824 y en la p. 545.
- **Bajas:** dos frases que solo anuncian («Falta ver qué pasó con los que perdieron algo», «El contrabando funcionaba así»); se dejan porque en la voz son señales de estructura. «Proclamarla no era ganarla» y «no desapareció: se volvió deuda» comparten molde; la segunda es la tesis y la primera se puede cambiar sin costo.
- **Quien escribió no se da fe a sí mismo.** Esta pasada la hizo el mismo agente que escribió el texto. Falta la pasada de otro, como la que tuvo el v4 (`revision_manuscrito_v4_fe.md`), y el lector en frío.

**No doy fe:** quedan 3 altas y 4 medias. Vicio que más se repitió: la frase que junta el hecho y su explicación y se pasa de largo. Regla: el hecho en una frase, el porqué en la siguiente.

**Qué se cotejó.** Cada cita y cada página nueva, contra el texto de Quiroz que está en el repositorio (pp. 120–121, 126–144, 146, 153, 158, 164–170 y 178–179, y el cuadro A.7). Las cuentas, hechas de nuevo: 12 es el doble de 6; una cuarta parte de 100 son 25, y 25 con 80 % de descuento son 5; 3 613 800 entre 1 816 000 da 1,99. **Qué no se cotejó:** Vizcarra (no está en el repositorio: se usa lo que ya recoge `fuentes.md`), las fuentes externas del marco y todo lo de banderas y del Londres de 1820.

## 5. Dudas para Gerson

| # | Duda | Recomendación |
|---|---|---|
| D1 | **Las tres fechas del marco van en la voz** sin página de Quiroz | Dejarlas en la voz y cerrarlas con un libro (Basadre, que Quiroz cita en esas mismas páginas). Si no hay libro a mano, la voz puede decir solo lo que está en Quiroz («En mil ochocientos veintiuno, un general depuso al virrey…») y las fechas sueltas bajan a la pantalla |
| D2 | **Cochrane entra en la voz** (ESC 2): un nombre más, dos frases, un barco con otra bandera | Sí. Es el ejemplo más concreto de la caja vacía (el acreedor impago que se cobra en plata), tiene página con la voz de Quiroz y da la variedad de barcos que pediste |
| D3 | **Riva-Agüero, `ACUSADO`**, con marco almagre rayado, en vez de `INVESTIGADO` | Sí: el color no debe afirmar más que la flecha, que ya lleva su «?» |
| D4 | **El orden de los sellos en la ESC 9.** La voz va Kinder (1826), los comisionados (1849), La Fuente (1831 y 1843), La Mar (1827): sobre el riel es un zigzag | Ponerlo en orden de años: Kinder, La Fuente, los comisionados, y La Mar al final como excepción (la cámara vuelve una sola vez). No cuesta palabras y la escena se regraba igual. Lo que se pierde: La Fuente deja de ser el último sello antes de La Mar. El guion conserva el orden del v4 hasta que decidas |
| D5 | **La coda del gato** después de La Mar: devuelve la moneda que se robó en el gancho | Sí. Cierra el arco y vuelve al inicio; no toca a ninguna víctima. Si te parece que le resta seriedad a La Mar, se quita sin tocar nada más |
| D6 | **Los carriles**: arriba Londres, abajo el Perú, y el riel como erario | Sí, y probarlo en la muestra 20. Es lo que deja una sola pieza cambiando de carril en todo el episodio |
| D7 | **La duración**: unos 18 minutos, con poco margen bajo los 20 | Aceptarla y medir con la voz. Si hay que recortar, en este orden: las medallas de Gamarra y la nota de 1846 (solo pantalla), la frase del doce por ciento (ESC 8) y la de Sánchez Carrión en el acta de Bolívar |
| D8 | **Barrère, Castilla, Witt y Mendiburu** en el reparto (testigo o denunciante; qué color) | Ver `pendientes_reparto_v5.md`, n.º 5: son cuatro decisiones chicas que afectan también a los Ep. 3 y 4 |

## 6. Todo `[VERIFICAR]` pendiente

**Nuevos del v5**

1. Las tres fechas del marco en la voz (desembarco de 1820, proclamación del 28 de julio de 1821, fin de la guerra en 1824) y dos solo en pantalla (San Martín deja el Perú en 1822; Bolívar llega en 1823): falta fuente con página. `fuentes.md`, «Marco de la guerra».
2. Las definiciones nuevas, en el DLE: *virreinato*, *erario*, *secuestro*, *usura*, *prefecto*.
3. *Plata piña* dicha como «la plata en bruto»: cotejar con la definición del guion vigente del Ep. 1 (su v4 está en curso).
4. El rótulo de la barra de la colonia: `1810–1820` (cuadro A.7, p. 551) o `1810-19` (como la rotula el Ep. 1): elegir uno para los dos episodios.
5. Fechas que el libro no da y que el riel necesita (van marcadas en `linea.json`): los préstamos de guerra del virreinato, el reparto de las haciendas y el premio de Echenique, el año en que Cochrane se llevó la plata, la orden de Bolívar sobre la plata de las iglesias, la cuenta de los siete millones, la prefectura de La Fuente («a finales de la década de 1820»), la norma de la pena de muerte, el ofrecimiento a Vidal, y el premio y la devolución de La Mar.
6. El año de la guerra con Bolivia (1841 sale de la p. 158, por inferencia).
7. Las banderas, todas, y el Londres de la década de 1820 (el puente, el edificio de la bolsa, cómo se publicaban los precios, los sombreros): `planos_v5.md`, secciones 3 y 3.1.
8. Que Ocucaje fuera una viña en la década de 1820 (el libro dice «una valiosa hacienda en la costa»).
9. El retrato de Cochrane y su licencia.
10. El costo en créditos de las imágenes grandes y el saldo actual de Higgsfield.
11. Que el constructor admita un ancho por tramo en el riel (`linea.json` trae un valor único de respaldo).

**Heredados del v3 y del v4, sin cambio**

El precio por tonelada de Pickett; las conversiones a soles de 1849, de los años cuarenta y de las 30 libras de 1826; la deuda reconocida en 1849 (25 % perdonado según Vizcarra, «recalculados a 65 por ciento» según Quiroz); Witt y el «Mersey»; *peculado* y *litis* en el DLE; el cargo del *Solicitor General*; quién expulsó a Monteagudo; las licencias de los retratos de La Mar, Vidal y Paroissien y las de Higgsfield; la identidad de Osma en su ilustración; el cotejo de seis medallones; la equivalencia de un peso y un dólar para la década de 1820.

**Del código** (es del paso 2a; no se tocó): el riel con tramos y barras de duración, el marco de bando, la regla del foco, el acta doblada, el fallo por ancla, la cámara con profundidad; y, del A2, el estado `acusada` de la flecha, el hilo crudo y la sombra de las mascotas.

## 7. Lo que no se hizo

- No se generó ninguna imagen ni ninguna toma de voz, y no se gastó ningún crédito.
- No se editaron `escenas.json`, `narracion.json`, `narracion_construir.py`, `animatic_construir.py`, `reparto.json` ni el roadmap. El roadmap queda por actualizar por quien integre este paso (`roadmap/roadmap.json` y `node roadmap/generar.mjs`).
- No se hizo commit ni push.
- No se escribieron los textos completos de las fichas y las actas que no cambian: siguen en `guion-v4.md`, y el v5 lo dice. Cuando Gerson apruebe, conviene fundir los dos en un solo guion.
