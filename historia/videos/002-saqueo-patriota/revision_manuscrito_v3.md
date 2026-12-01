# Revisión del manuscrito v3 · Ep. 2 «Saqueo patriota» · 1 de diciembre de 2026

Qué cambió de `guion-v2.md` a `guion-v3.md`, por qué, y si el episodio está listo para empezar el animatic. Lo escribió el
mismo agente que escribió el v3: **no es la fe del Escribano**, que la da otra pasada. Marcas: **medido** (con un script
sobre el texto), **cotejado** (con la página del libro en `historia/bibliografia/quiroz-2013-texto/`), **inferido** y
**no comprobado**.

Lecturas: `CONTINUAR.md`, `historia/CLAUDE.md`, `LECCIONES_ANIMATIC.md`, `mapa-serie.md`, `arco-estructura.md` (Ep. 2,
versión 2), y en esta carpeta `guion-v2.md` (con el acta y los recortes R1–R9), `storyboard-v2.md`, `fuentes.md`,
`diseno/expediente.md` (solo para cotejar) y `auditoria_youtube_guion_2026-12-01.md`. Como modelo de forma, el Ep. 1
(`005-…/guion.md`, `narracion_construir.py`, `narracion.json`, `animatic_construir.py`). Skills cargados:
`escribidor-escribano`, `experto-youtube`, `estructura-visual-motion`, `direccion-historia` y `canal-historia`.

---

## 1. En corto

| | v2 (29 nov.) | v3 (1 dic.) |
|---|---|---|
| Palabras de voz | 1999 | **1861** (medido) |
| Pausas escritas | 113,4 s | 104,7 s (medido) |
| Narración a 156 ppm con pausas (velocidad real del Ep. 3) | ≈ 12:47 | **≈ 11:56** (estimado) |
| Frases de voz (como las parte `narracion_construir.py`) | — | 122 (medido; ninguna pasa de 25 palabras) |
| La pregunta central suena | ≈ 0:34 | **≈ 0:29** (estimado) |
| Pregunta de la segunda mitad | no había | **≈ 5:54**, al cierre de la ESC 5 |
| `[VERIFICAR]` en línea en el guion | 4 | 3 (los tres son conversiones o el precio de Pickett: bloquean pantalla, no voz) |

El eje, el orden de las escenas y las diez escenas no cambian. Sí cambia el orden de lo que se dice dentro del gancho (la
pregunta se acerca) y una frase nueva cierra la ESC 5.

---

## 2. Qué cambió y por qué

| Escena | Antes (v2) | Después (v3) | Por qué |
|---|---|---|---|
| 0 | «La libra esterlina era la moneda británica.» | Sale de la voz; tira y balanza en pantalla | Auditoría C1: casi todos lo saben y la pantalla ya lo dice; la pregunta llega antes |
| 0 | «el procurador general» en la voz | «Un abogado de la Corona británica» | Un nombre de cargo menos en el gancho; la ficha `SOLICITOR GENERAL` sigue en pantalla |
| 0 | «solo se **adelantaban** setenta y cinco»; rótulo `ADELANTO: 75 DE CADA 100` | «solo se **entregaban** setenta y cinco»; `SE ENTREGABAN 75 DE CADA 100` | C8: *adelanto* es concepto de la ESC 8 (un término por concepto) |
| 0 | «Sumado un segundo préstamo, al Perú llegó la mitad… Y casi de inmediato dejó de pagar.» | «Con un segundo préstamo, el Perú recibió la mitad de todo lo prestado, y casi de inmediato dejó de pagar.» | Un solo sujeto para los dos verbos; antes «dejó» no tenía sujeto claro |
| 1 | «erario del rey» | «tesoro del rey» | Auditoría: es la palabra que el Ep. 1 ya hizo oír |
| 1 | Inventario: «sueldos de empleados, cuentas de proveedores, bienes expropiados y pagos que debían salir de Londres» | «otros reclamos sin pagar, por unos siete millones de pesos más»; los cuatro tipos, escritos en los papeles | C2: frase de inventario en la escena más floja (voz al 85 %) |
| 2 | «Quiroz escribe que Monteagudo confiscó caudales para organizar redes de espías.» | Pasa a pantalla (tira `CAUDALES → REDES DE ESPÍAS · Q, P. 131`) y «Según ellos, **Monteagudo** mandaba sacar…» | Duración, y el sujeto de «mandaba» queda dicho |
| 2 | «confiscadas a los realistas» sin explicar | «A los realistas, los españoles y criollos fieles al rey, les confiscaron…» | Auditoría: *realistas* se usaba sin presentar (Q, p. 131: «españoles y criollos realistas») |
| 3 | «el cónsul de Estados Unidos **en Lima** llamó invasores…» (26 palabras) + «Escribió que eran crueles, rapaces…» | Sin «en Lima» (24) y los adjetivos pasan a pantalla, textuales con página | El tope de 25 y la duración; la cita textual queda donde se puede leer |
| 3 | «el arte de financiar al ejército»; «Así perdió muy rápido el crédito…» como frase suelta | «en financiar al ejército con abusos»; la pérdida del crédito, unida con dos puntos a su causa | Duración; la relación causa-efecto queda dicha |
| 4 | «Kinder vendía el préstamo en bonos a compradores de Londres.» | «Kinder vendía el préstamo en bonos.» | «Londres» se repetía en dos frases seguidas (LECCIONES n.º 1) |
| 5 | «Bolívar esperaba ansioso ese dinero, y una parte era para comprar fusiles.» | A pantalla, en la pausa | Duración y carga |
| 5 | «De los dos préstamos, al Perú llegó la mitad, después de comisiones, gastos e intereses cobrados **por adelantado**.» | «Ahí está la mitad que vimos al principio: la otra mitad se fue en comisiones, gastos e intereses cobrados **de entrada**.» | C3 (deja de sonar a dato nuevo: es el eco del gancho) y C8 |
| 5 | «sus bonos… según los diplomáticos peruanos **en Londres**» + «Sin sueldo, **los diplomáticos peruanos en Londres**…» | «según los diplomáticos peruanos» + «Sin sueldo, **esos** diplomáticos…» | Repetición de grupo entero en dos frases seguidas |
| 5 | Cerraba en «hasta fines de los años cuarenta» | **Nueva:** «¿Con qué iba a pagar el Perú esa deuda, y quién iba a cobrar por arreglarla?» | **C4**, la propuesta principal de la auditoría: la segunda mitad necesitaba su pregunta. Se responde en la ESC 7 (con el guano) y en la ESC 9 (los comisionados) |
| 6 | «Aquí aparece otra moneda, el dólar de Estados Unidos: para el siglo diecinueve, Quiroz cuenta un peso como un dólar.» | A la pizarra, sin voz, atribuida a Quiroz (cuadro A.3) | C5: frase de pura preparación, en la escena con más voz (87 %) |
| 6 | «la plata sin quintar del episodio anterior» | «plata sin quintar, que no había pagado el impuesto de la quinta parte» | Auditoría: quien llega por Inicio no sabe qué es *quintar*. La tasa del 20 % que perduró en la república está en Q, p. 545 |
| 6 | El párrafo de la pena de muerte («rara vez se aplicaba») | A pantalla: la ley en el cajón, con la cita textual de la p. 144 | Duración y voz de la escena; el balance de la ESC 9 ya tiene la fila `ADUANEROS · «RARA VEZ»` |
| 7 | «Pero en las islas de la costa había otra riqueza» | «Lo que iba a pagar la deuda estaba en las islas de la costa» | Responde, en voz, la primera mitad de la pregunta nueva |
| 7 | Nitrógeno y fósforo en dos frases | En una: «un abono rico en nitrógeno y fósforo, con ventaja sobre otros» | C6 |
| 7 | «Años antes, como subprefecto de Tarapacá, **lo** habían acusado…» | A la ficha de Castilla, sin voz | El «lo» podía ser Gamarra; y duración |
| 7 | «tres socios franceses» y en la frase siguiente «socio de Kinder» | «tres franceses» | Repetición de *socio* |
| 7 | «una ganancia neta de al menos **la mitad**» | «de al menos **cincuenta por ciento**» | «La mitad» ya se usa para lo que llegó de los préstamos; aquí es otra cosa (margen de ganancia) |
| 8 | «Con ellos le pagaron una cuarta parte… Esos papeles valían alrededor de la quinta parte…» | «el gobierno aceptó cobrar en papeles de deuda una porción de su guano. Esos papeles valían alrededor de la quinta parte de lo que decían.» La cuarta parte, solo en pantalla | **C7**: dos fracciones de bases distintas seguidas (CLAUDE §8) |
| 8 | Gibbs en dos frases | Una: «la casa Gibbs: la misma para la que Witt despachaba plata» | Duración |
| 9 | «los **negociadores** de Castilla» → «los **comisionados** peruanos» | «Castilla, **ya presidente**, se lo encargó a dos **comisionados** peruanos» y después solo «comisionados» | Un término por concepto; Castilla había quedado como ministro de Hacienda en 1840 (Q, p. 178: «el presidente Castilla nombró…») |
| 9 | «acusado de conspiración y **peculado**» | «…de peculado. Peculado es robar los fondos públicos que uno tiene a su cargo.» | C9: término jurídico sin definir, en el remate del hilo de La Fuente |
| 9 | «A La Fuente lo sacaron del cargo» | «lo sacaron de la vicepresidencia» | Q, p. 153: «obligó al vicepresidente La Fuente…» |
| 9 | La Mar en tres frases | En dos | Duración; se conserva «a su legítimo dueño» y la frase de Quiroz |
| 9 | «Falta la cuenta, hecha con el método del episodio anterior.» | «Falta la cuenta: lo que costó la corrupción, comparado con lo que gastaba el Estado.» | Auditoría: el método se sostiene solo para quien no vio el Ep. 1 |
| 9 | Tarjeta `PRÓXIMO · 1850 · LA DEUDA DEFRAUDADA` | La misma, más `¿Y QUÉ PASÓ CUANDO SE PAGÓ LA DE ADENTRO?` sin voz | Auditoría §2 y LECCIONES n.º 1: el puente afirmaba y no preguntaba |

**Datos nuevos.** Ninguno en la voz que no estuviera en el v2 o en Quiroz con página: «ya presidente» (p. 178),
«vicepresidencia» (p. 153), *realistas* como «españoles y criollos» (p. 131) y el impuesto de la quinta parte en 1825
(p. 545, con la cautela de que Quiroz no dice ahí «quinto»: [INF], anotado en `fuentes.md`). En pantalla entra uno: la
sospecha de que La Fuente huyó con 23 000 dólares en 1843 (p. 158), con la palabra de Quiroz, «se sospechaba».
Todo quedó anotado en `fuentes.md`, sección «Añadidos del guion v3».

---

## 3. Pasada del escribano (`escribidor-escribano`)

Se revisó por escalas, de la verdad al campo. El texto es guion para el oído: el mínimo de 10 palabras del texto de
corrido no rige (lo dice el acta del v2 y lo confirma `direccion-historia` §2.6, que pide frases de tres palabras para
romper el ritmo).

**Escala 1, la verdad (cotejado).** Releí en el texto de Quiroz las pp. 131, 133, 135, 136, 139, 141–144, 153, 158, 165,
178–179 y 545–551. Correcciones de verdad que trae el v3:
- La comisión del 2 % es de Robertson: «el comerciante John Parish Robertson, quien cobraba…» (p. 139). Se cierra un
  `[VERIFICAR]`.
- El 139 % de la cuenta incluye los costos indirectos: el A.7 sale de los cálculos por década (p. 550), que en el A.4
  dan 135 % y 6,1 % del PBI para 1820–1829 con el A.3 como fuente (p. 548), y el A.7 da 139 % y el mismo 6,1 %
  (p. 551). La frase de la voz («Pasa de diez porque Quiroz cuenta también costos indirectos») queda sostenida.
- «Con un segundo préstamo, el Perú recibió la mitad de todo lo prestado» sigue a la p. 139 («solamente recibió el 50 por
  ciento») mejor que «llegó la mitad».
- «una ganancia neta de al menos cincuenta por ciento» es la cifra de Pickett tal cual (p. 165).
- *Peculado* se define con palabras nuestras, sin comillas. **De memoria:** se confirma en el DLE.

**Escala 2, la composición.** Cada escena conserva su «entonces», salvo la ESC 4 (decisión pendiente de Gerson desde el
v2). La ESC 5 ahora tiene dos funciones al cierre: recapitular y abrir. La pregunta va después del «entonces», en su
propio párrafo, para que no se lea como parte del recuento.

**Escala 4, la oración (medido).**
- 122 frases; media de 15,3 palabras; la más larga, 25 (dos: «Adentro, el Estado obligaba…» y «Entonces, el Perú por fin
  tenía con qué pagar…»). Ninguna pasa del tope de CLAUDE §8.
- Las cortas son golpes a propósito: «Saqueo patriota.» (2), «Hubo una excepción.» (3), «Londres quedó arreglado.» (3),
  «Algunos peruanos indignados protestaron.» (4).
- Fila de largos del párrafo de Witt (ESC 6): 11 · 19 · 24 · 18 · 6. Se mueve, y la más corta es el remate («Se hizo esa
  noche, sin contratiempos»).
- Fila del arreglo (ESC 9, primer párrafo): 12 · 10 · 12 · 20 · 21. Es el párrafo más parejo del v3: tres frases seguidas
  de 10 a 12 palabras con la misma figura (sujeto, verbo, complemento). **Queda como hallazgo de Baja**: al oído lo salva
  que cada una trae un dato distinto (el porqué, quién, cuándo).
- Sujetos que se aclararon: «Monteagudo mandaba» (ESC 2), «el Perú recibió… y dejó de pagar» (ESC 0), «a Castilla» salió
  con su frase (ESC 7).
- Repeticiones de palabra en frases seguidas (LECCIONES n.º 1), revisadas con un script: quedan solo los términos clave,
  que se repiten a propósito (*deuda*, *guano*, *adelantos*, *diplomáticos* como referente), y los paralelos de la cuenta
  («cuatro de cada diez» / «por cada diez»).

**Escala 5, la palabra.** Lista negra de `direccion-historia` §2.7, con el `grep` de su §7: **cero apariciones** en la voz
(medido). «Erario» pasó a «tesoro». Un término por concepto: *adelanto* aparece en la voz solo en la ESC 8 (medido con
`grep -i adelant`), *comisionados* reemplaza a *negociadores* en la ESC 9 (la ESC 4 conserva «negociaron» para el primer
préstamo, que es el verbo de Quiroz, «negociado», p. 137) y *quintar* se define donde se usa.

**Lo que no hace esta pasada.** No da fe. El v2 la esperaba del Escribano «en una pasada corta» después de los recortes, y
el v3 cambia 30 frases más: la pasada la tiene que hacer otro agente con el acta de la sección 14 del skill. Tampoco
reemplaza la escucha con la voz.

---

## 4. Pasada de YouTube (`experto-youtube`)

Todo lo que sigue es **predicción**: no hay datos del canal.

**Las propuestas de la auditoría.**

| # | Estado | Dónde |
|---|---|---|
| C1 | Aplicada | ESC 0 |
| C2 | Aplicada | ESC 1 |
| C3 | Aplicada | ESC 5 |
| **C4** | **Aplicada**, como pregunta y no como anuncio de la cuenta | cierre de la ESC 5, ≈ 5:54 |
| C5 | Aplicada (el `[VERIFICAR]` de 1 peso = 1 dólar además quedó resuelto como atribución) | ESC 6 |
| C6 | Aplicada | ESC 7 |
| C7 | Aplicada: una sola fracción en la voz | ESC 8 |
| C8 | Aplicada en voz y pantalla | ESC 0, 5 |
| C9 | Aplicada, como frase propia | ESC 9 |

**Gancho.** La pregunta pasa de ≈ 0:34 a ≈ 0:29, antes del límite de 0:31 que fijó la auditoría. No llega a los 15 s de
CLAUDE §13: queda declarada la excepción `pregunta-tardia` en la cabecera del guion, con su motivo (el bucle se abre a los
3 s y la pregunta necesita la usura y el impago para no ser abstracta). En las primeras 85 palabras ya no hay ninguna
definición: lugar y fecha, el préstamo, la usura, la mitad, el impago y la pregunta.

**La segunda mitad.** La pregunta nueva tiene dos partes, y cada una se paga en su escena:
- «¿Con qué iba a pagar?» → ESC 7, que ahora abre con «Lo que iba a pagar la deuda estaba en las islas de la costa».
- «¿Quién iba a cobrar por arreglarla?» → ESC 9, los comisionados, su premio no revelado y sus bonos.
La ESC 6 (contrabando) queda en medio, como desvío anunciado por su primera frase («Antes y después del impago…»). Es el
punto débil que queda: predigo que la curva se sostiene mejor que en el v2 al entrar a la ESC 6, porque hay una pregunta
abierta, pero el contrabando no la responde. Witt (≈ 6:15) sigue siendo el reenganche de esa escena.

**Caídas predichas, actualizadas.**
1. ESC 1 (≈ 0:33–1:19): sigue siendo la más probable, aunque más corta (46 s de voz estimados, antes 49) y sin inventario.
   Le falta una persona; no la agregué porque el libro no la da para esa deuda.
2. ESC 5, comienzo: la mitad ya no suena repetida (C3).
3. ESC 6, comienzo: atenuada por la pregunta abierta (C4).
4. ESC 8: menos voz y una sola fracción. Sigue siendo conceptual: la sostiene la pizarra que acumula.
5. **ESC 9, el falso final: sin resolver.** Siguen tres cierres en dos minutos (el arreglo, «¿alguien pagó?», la cuenta).
   Propongo, sin aplicarlo porque cambia el orden dentro de la escena, llevar la cuenta antes del balance: «Falta la cuenta…»
   antes de «Queda la última pregunta…». Así la cifra más fuerte deja de llegar después de un cierre aparente y La Mar
   queda como el último detalle antes de la pila de adentro. Lo decide Gerson (duda 2 del guion).

**Anuncios intermedios** (si el canal llega al Programa de Socios; desde 8 minutos): con ≈ 13 min en pantalla, tres pausas
reales: fin de la ESC 3 (≈ 3:38 de voz, después de «se volvió deuda»), **después de la pregunta de la ESC 5** (≈ 5:56) y
fin de la ESC 7 (≈ 8:32). Ninguno antes de la palabra del episodio ni dentro de la ESC 9. Los minutos se fijan sobre el
animatic.

**Título.** No cambia la recomendación de la auditoría: prueba A/B entre **A** «"Saqueo patriota": cómo nació endeudado el
Perú» y **B** «Los primeros préstamos del Perú: llegó la mitad y dejó de pagar»; sin prueba, B. El v3 cumple B antes (0:29)
y deja intacta la promesa de A.

---

## 5. Pasada de animación y diseño (`estructura-visual-motion`)

Diagnóstico **de plan, no de imagen**: no hay animatic. La pregunta fue si cada párrafo de la voz tiene una imagen pensable,
qué contrasta con qué, cuál es su beat y qué intensidad lleva.

**Veredicto en dos ejes.** ¿Se entiende? **Sí**, en el plan: cada concepto nuevo tiene su pizarra o su tira, y la mesa de
las dos deudas acumula. ¿Se siente? **A medias**: el pico (ESC 7) y el silencio (ESC 3) están bien construidos; la ESC 1 y
la ESC 9 dependen de que la composición haga el trabajo que la voz no hace.

**Constantes, progresión y excepciones** (Block). No cambian respecto del v2 y funcionan: la mesa con ADENTRO a la
izquierda y AFUERA a la derecha (constante), la altura de las dos pilas y el rojo (progresión), y tres excepciones
reservadas (la palabra del episodio, el silencio, el arco de Quirós). El v3 suma una cuarta imagen fuerte que no compite
con ellas: **la pregunta escrita sobre la ruta cortada** (ESC 5), que se responde visualmente en la ESC 7 (la primera
línea viaja a la isla) y en la ESC 9 (el corte se cose).

| Esc. | Párrafo (voz) | Imagen ancla | Contraste / afinidad | Beat principal | Int. |
|---|---|---|---|---|---|
| 0 | El préstamo | contrato en la mesa de noche | quieto contra la cifra que brilla | `£1 200 000` | 3 |
| 0 | Usura e impago | fila de cien monedas | 25 se apartan en rojo apagado contra 75 quietas | la mitad sale del cuadro | 3 |
| 1 | Las dos deudas | pizarra → mesa vacía | afinidad: dos lugares iguales, uno a cada lado | la mesa se abre | 2 |
| 1 | Herencia colonial y reclamos | legajo + cuatro papeles | la pila de adentro crece; la de afuera, un solo papel | el legajo cae | 2 |
| 2 | Expropiación y protesta | plano de Lima, sellos de lacre | una casa marcada a la vez | Monteagudo sale por el borde | 3 |
| 2 | Las haciendas y el premio | haciendas en arco hacia fichas | `PREMIO` del Ep. 1 sobre otra cosa | Echenique se ilumina | 3 |
| 2 | La palabra | `SAQUEO PATRIOTA`, pantalla completa | todo apagado contra una palabra quieta | la palabra | 3 |
| 3 | Tudor | la carta con «invasores» en rojo | libertadores / «invasores» | el subrayado | 4 |
| 3 | Bolívar | Real Felipe → mesa | lo tomado viaja a la cuenta | el millón del Congreso | 4 |
| 3 | La deuda de adentro | la pila ADENTRO crece | movimiento contra quietud total (silencio) | **el silencio** | 4 |
| 4 | Enviados y bono | ruta Londres–Lima; pizarra del bono con el precio en blanco | el blanco que espera | el barco llega | 3 |
| 4 | Paroissien | dos trazos a Kinder, arriba y abajo | «en nombre del Perú» / «negocios privados» brillan a la vez | la comparación | 3 |
| 4 | Riva-Agüero y La Fuente | dos medallones enfrentados | acusado / acusador | La Fuente entra | 3 |
| 5 | La mitad | las cien monedas otra vez | eco del gancho: lo mismo, ahora explicado | tres montones en Londres | 4 |
| 5 | El impago y el bono a 30 | pizarra del bono | el blanco de la ESC 4 se llena | `30 DE CADA 100` | 4 |
| 5 | **La pregunta nueva** | la ruta cortada y la pregunta escrita | movimiento de toda la escena contra 2 s quietos | la pregunta | 4 |
| 6 | Ricketts | Callao de noche, barras a la luz | a la vista (barras con faroles) / a escondidas (el bote) | `27 000 000` | 3 |
| 6 | Witt | el diario y el bote | único movimiento en cuadro, cámara quieta | la carga sube al barco | 3 |
| 6 | La Fuente | su ficha vuelve con la cifra | sus dos citas brillan juntas | «el mismo La Fuente» | 3 |
| 7 | El guano | la isla, la cámara entra | lo nuevo entra lento | la isla | 5 |
| 7 | El contrato | Quirós cruza de Londres a Lima | 1822–1825 / 1840, juntos | **el arco de Quirós** | 5 |
| 7 | Sobornos y Vidal | ficha de Vidal, centro vacío | el vacío dice lo que no aceptó | «el mayor millonario» | 5 |
| 8 | Consignatario y adelanto | pizarra que acumula | la flecha de vuelta queda encendida | el adelanto | 3 |
| 8 | Clay | barras que bajan a la quinta parte | papel igual, valor que baja | la quinta parte | 3 |
| 9 | El arreglo | la ruta: el corte se cose en ocre | rojo de 1826 / ocre de 1849 | la pila AFUERA casi el doble | 3 |
| 9 | Los comisionados | `«PREMIO»` en rojo sobre Murrieta | la tercera vuelta de la palabra | el premio | 3 |
| 9 | El balance | libro mayor `CASO / CASTIGO` | columna llena / columna vacía | la fila de La Mar, en ocre | 3 |
| 9 | La cuenta | dos barras sobre `GASTO = 10` | 4 bajo la línea / 14 sobre la línea | la segunda barra crece | 3 |
| 9 | Cierre | la mesa, la flecha punteada que no toca | ARREGLADO / sin sello | la flecha se detiene | 2–3 |

**Hojas de revisión** (de mayor a menor capa):

| # | Momento | Observación | Hipótesis | Cambio | Cómo comprobar |
|---|---|---|---|---|---|
| 1 | ESC 9 completa (≈ 2 min) | Cuatro tableros distintos (ruta, pila, libro mayor, barras) y tres cierres | El espectador no sabe cuál es el final: la afinidad del cierre llega tarde | Si Gerson aprueba el cambio de orden (sección 4), la cuenta va antes del libro mayor y el libro mayor desemboca en la mesa | En el animatic, preguntar a alguien «¿cuándo sentiste que terminaba?» |
| 2 | ESC 1 | Intensidad 2, sin persona, voz al 85 % en el v2 | Es exposición pura; la imagen tiene que sostenerla | Que el legajo colonial caiga con peso (`pesado`, sombra de contacto, golpe sordo) y que los cuatro papeles lleven su tipo escrito grande: la pila es la persona | Ver la escena sin sonido: ¿se entiende que hay dos deudas y cuál es más alta? |
| 3 | Lo que salió de la voz (Tudor, fusiles, ley, Castilla en Tarapacá, espías) | Cinco textos nuevos sin voz | Si entran encima de otra frase, rompen «un foco a la vez» y la regla de 17 caracteres por segundo | Cada uno entra solo en su pausa, con respiro de montaje: ≈ 2 s (Tudor), 4 s (fusiles), 4 s (ley), 3 s (Castilla); la tira de los espías entra con «expropiaron», abajo, y no lleva respiro | Hoja de cuadros en cada aparición de texto (LECCIONES n.º 15) |
| 4 | ESC 5, la pregunta | Dos líneas de pregunta sobre la ruta | Si la ruta sigue con movimiento, la pregunta se pierde | Ruta quieta, música baja sostenida, la pregunta sola; ningún otro rótulo | Cuadro a tamaño real a los 2 s de la pausa |
| 5 | ESC 6, Callao | Barco de guerra con bandera británica | El rojo de la bandera compite con el rojo de culpa | Bandera desaturada (`[DEFINIR]` del storyboard, ya propuesto) | Escala de grises y luego color: el rojo solo en el corrector |

**Lo que funciona y no hay que romper:** la pizarra del bono que deja el precio en blanco en la ESC 4 y lo llena en la 5;
la ficha de La Fuente que vuelve tres veces; el arco de Quirós con la cámara quieta; la flecha punteada que no toca la pila
al final.

**El storyboard queda viejo.** `storyboard-v2.md` y `storyboard-v2.json` se hicieron sobre el v2: hay que rehacerlos (o
hacer un v3) con los anclajes nuevos (las palabras con las que entra cada imagen cambiaron en 30 frases), los planos nuevos
(la pregunta de la ESC 5, la ley sin voz, los adjetivos de Tudor, las tiras de *realistas*, *quinto* y *peculado*, la ficha
de los comisionados) y sin el año de la guerra con Bolivia, que no tiene fuente.

---

## 6. `[VERIFICAR]` que quedan

En el guion (en línea): 3. En la lista «Pendientes»: 8. Ninguno está en la voz con la cifra dudosa.

1. **El precio de Pickett** (10 dólares la tonelada, p. 165) contra las 9 libras de Vizcarra. Fuera de voz y de pantalla. V
   no está en el repositorio.
2. **Conversiones a soles** de las £3 613 800 de 1849, de los 5,5 millones de pesos de los años cuarenta y de las £30 de
   1826 (plano 5.8 del storyboard). Necesitan índices de precios que no están en el repositorio.
3. **La libra y el peso dan soles distintos**, y la tasa de 5 pesos por libra se aplica a 1822 (`fuentes.md` da 4,4). Solo
   la balanza de la ESC 0. Es más decisión que verificación.
4. **La deuda reconocida en 1849**: el 75 % de V contra el 65 % de Q, p. 179 (releída hoy). La voz no da porcentaje; «casi el
   doble» sale del total de V. Se coteja con Mathew 1970 (no está en el repositorio).
5. **Witt**: si los 60 000 dólares son la misma plata piña (Witt, *Diario*, vol. 1, pp. 82–83; no está en el repositorio).
   La voz no lo afirma.
6. **Licencias de los retratos** de San Martín, Monteagudo, Bolívar, Sucre, García del Río, Paroissien, Riva-Agüero, La
   Fuente, Gamarra y La Mar. (Castilla y Echenique ya están resueltos en el `fuentes.md` del Ep. 3.)
7. **El año de la guerra con Bolivia** que pone el storyboard (1841): la p. 165 no lo da. El guion no lo usa.
8. **La definición de *peculado***, de memoria: confirmar en el DLE.

**Cerrados hoy con la bibliografía del repositorio**, con página: 1 peso = 1 dólar en los años veinte, como atribución a
Quiroz (p. 546); las categorías del 139 % (pp. 545, 548, 550 y 551); la comisión del 2 % de Robertson (p. 139); Castilla
presidente en 1849 (p. 178); y la conversión de los 60 000 dólares de Witt, que solo faltaba anotar (tasa de 1825 de
`fuentes.md`). Además salieron de la lista tres que el acta del v2 ya daba por resueltos: el millón de Bolívar, «el último
bastión realista» y las memorias de Vidal.

---

## 7. Duración estimada

Con 156 palabras por minuto (pausas incluidas), que es la velocidad que dio la voz `eleven_v4` en el Ep. 3; el minuto de
inicio usa 3,06 palabras por segundo más las pausas escritas. **Estimado**, no medido con voz.

| Escena | Palabras | Pausas escritas | Voz estimada | Empieza ≈ |
|---|---|---|---|---|
| 0 · Gancho | 85 | 5,8 s | 34 s | 0:00 |
| 1 · Nacer debiendo | 122 | 6,0 s | 46 s | 0:33 |
| 2 · Saqueo patriota | 176 | 13,1 s | 71 s | 1:19 |
| 3 · Lo tomado se vuelve deuda | 178 | 10,3 s | 69 s | 2:30 |
| 4 · El primer préstamo | 161 | 8,8 s | 61 s | 3:38 |
| 5 · El segundo préstamo y el impago | 200 | 10,9 s | 76 s | 4:39 |
| 6 · La plata que se iba por mar | 197 | 9,3 s | 74 s | 5:56 |
| 7 · Un tesoro de excremento | 220 | 10,8 s | 83 s | 7:09 |
| 8 · La década de los adelantos | 205 | 10,8 s | 78 s | 8:32 |
| 9 · El arreglo de 1849 y el balance | 317 | 18,9 s | 123 s | 9:50 |
| **Total** | **1861** | **104,7 s** | **≈ 11:52 a 11:56** | |

En pantalla: ≈ 13 min con los respiros de montaje (los 54,9 s del storyboard v2 más unos 13 s por lo que pasó a pantalla
sin voz) y la tarjeta. La meta de 11–12 min de **voz** se cumple; la de 12 min **en pantalla** que ponía la estructura, no.
Si hay que bajar más, las candidatas son la ESC 9 (el orden propuesto en la sección 4 permite quitar «Falta la cuenta:»
como bisagra) y los respiros de los rótulos más largos (lista «Para Gerson», punto 1, del storyboard v2).

---

## 8. Lista de control «listo para animatic»

| | Estado | Qué hay y qué falta |
|---|---|---|
| **Manuscrito** | **✓ con reserva** | `guion-v3.md` completo, con el formato de bloques que leen los scripts (comprobado: el parser de `narracion_construir.py` lo parte en 122 frases sin errores). Falta la **fe del Escribano** (otra pasada, no la mía) y el visto bueno de Gerson a las 6 dudas de su lista, sobre todo la pregunta nueva (C4) y el orden de la ESC 9 |
| **Fuentes** | **✓ para la voz / ✗ para la pantalla final** | Todo lo que dice la voz tiene página en `fuentes.md`. Quedan 8 `[VERIFICAR]` (sección 6): ninguno bloquea la voz ni el animatic; bloquean el render final (CLAUDE §1.1·2), sobre todo las licencias de 10 retratos y tres conversiones a soles |
| **Imágenes del inventario en disco** | **✗** | De las 46 piezas que nombra `storyboard-v2.json`, **12 están en disco** (todas de la galería del Ep. 3: `fondo-mesa-expediente`, `obj-03`, `obj-09` a `obj-13`, `obj-15`, `obj01-06-mar`, `obj01-06-islas`, `obj01-07-barco`, `medallon-echenique`) y **34 faltan**: `fondo-callao-noche`; los medallones de Bolívar, Castilla, Gamarra, García del Río, La Fuente, Monteagudo, Paroissien, Riva-Agüero, San Martín y Sucre; `medallon-silueta-civil-1830` y `-chistera`; y `obj-18`, `obj-19-carta-echenique-murrieta`, `obj-22`, `obj-23`, `obj-25`, `obj-26`, `obj-27`, `obj-29`, `obj-30`, `obj-31`, `obj-43`, `obj-49`, `obj-50`, `obj-51`, `obj-52`, `obj-53`, `obj-54`, `obj-59`, `obj-60`, `obj-61`, `obj-65`. Ninguna de las 34 está tampoco en el manifiesto de R2. **Sustitutos que sí están en disco** (de otros episodios): `005…/obj-plata-pina.png` (por `obj-30`), `001…/obj-barras-plata.png` (por `obj-29`), `005…/callao-puerto.png` (por el Callao, de día), `005…/libro-londres-1826.png` (las *Noticias secretas*, ESC 5), `005…/lima-plaza-colonial.png` (Lima), `001…/isla-guano-completa.png`, `003…/retratos/commons-Castilla1.jpg` (con licencia resuelta, para redibujar `medallon-castilla`), las siluetas `medallon-silueta-coronel`, `-mariscal`, `-anciano` (Ep. 3) y `-virrey`, `-juez` (Ep. 1), y `003…/grabado-1859-zamacueca-politica-44.png` (dominio público, propuesto en el `fuentes.md` del Ep. 3 para esta ESC 8). Con sustitutos y siluetas se puede armar un primer animatic; las 34 piezas se generan en Higgsfield (2 créditos por imagen según el lote: unas 70 si se hacen todas) |
| **Voz** | **✗, pero cerca** | La credencial de ElevenLabs funciona en esta sesión (consulta de solo lectura: cuenta *creator* activa, quedan ≈ 71 000 caracteres; el v3 pide unos 13 000 con etiquetas). Faltan tres pasos en el repositorio: (1) **`narracion_construir.py` todavía lee `guion.md` (el v1)** y su tabla `EMOCION` es la del v1 (8 escenas: 8, 5, 8, 7, 13, 8, 15 y 7 frases). Hay que apuntarlo a `guion-v3.md` (o copiar el v3 como `guion.md`, que es lo que hace el Ep. 1), quitar los comentarios HTML como el Ep. 1 y rehacer `EMOCION` para 10 escenas con estas frases: **s00: 6, s01: 7, s02: 14, s03: 10, s04: 11, s05: 12, s06: 13, s07: 13, s08: 13, s09: 23**; con `CORTES = {"s03": {"8": 2.0}, "s09": {"21": 2.5}}` (el silencio después de «y más cara» y «Próximo episodio» en toma aparte). (2) `python3 scripts/tiempos_desde_narracion.py 002-saqueo-patriota`, porque `voz-provisional/tiempos.json` es del v1. (3) `python3 scripts/narracion.py 002-saqueo-patriota` y escuchar las alertas «REVISAR» (LECCIONES n.º 4). `narracion_tiempos.json` y `narracion.json` de esta carpeta son del v1 y se sobrescriben |
| **Animatic** | **✗** | No hay `animatic_construir.py` ni `escenas.json` para el Ep. 2 (sí `storyboard.py` y los storyboards). Se escribe siguiendo el del Ep. 1 (`mesa_lib.py`: `vivo`, `eti`, `libro`, `a_carriles`, `ajustar_fuentes`) cuando exista la voz, porque ancla cada imagen a las palabras de `narracion_tiempos.json`. Antes conviene rehacer el storyboard con los anclajes del v3 |
| **Música** | **✗** | Los prompts existen: `historia/musica/prompts-suno-ep1-a-ep4.md`, §4, cinco pistas (`ep2-tension`, `-respiro`, `-recorrido`, `-golpe`, `-cierre`) con su tabla de uso por escena, hecha sobre el v2. No hay ningún archivo de Suno del Ep. 2 en el repositorio ni `musica_construir.py` para este episodio. La tabla de uso sigue valiendo; el único cambio del v3 es que la ESC 5 termina con la pregunta, y ahí la música queda baja y sostenida (ya escrito en su **Sonido**). Mientras no lleguen las pistas, el animatic puede ir con la música provisional de la biblioteca, como el Ep. 1. Los ambientes quedan fuera (LECCIONES n.º 20) |

**Veredicto.** El **manuscrito está listo para generar la voz provisional** en cuanto Gerson apruebe la pregunta nueva (o
diga que va solo en pantalla) y otra pasada dé fe; el animatic **no está listo**: falta la voz, falta el script del
animatic y faltan 34 de 46 imágenes (con sustitutos en disco para un primer animatic con siluetas). Nada de eso depende
de un dato sin fuente.
