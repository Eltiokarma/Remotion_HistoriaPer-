# Auditoría de la «cuenta» del interino · Ep. 1, ESC 0, 0:36–1:02 (2026-12-07)

Encargo de Karma: auditar el tramo de la cuenta (ventana `V_CUENTAS`) con `estructura-visual-motion` (Block y Shaw),
`multimedia-learning` (Mayer), `direccion-historia`, `alineacion-visual` y `arte-generativo-svg`, y proponer algo mejor con
un prototipo real. **No se tocó el episodio** (`animatic_escenas.py`, `escenas.json`, `src/`): otra sesión lo está alineando.

**Evidencia.** 27 cuadros, uno por segundo, de 0:36 a 1:02, sacados del episodio tal como está en la rama
(`node scripts/cuadros_episodio.mjs 005-la-plata-y-el-mercurio out/cuenta/antes 1 --escala 0.5 --solo s00 --n 36…62`),
mirados uno por uno. Hoja: [`auditoria_cuenta_hoja_0036-0102.jpg`](auditoria_cuenta_hoja_0036-0102.jpg). Antes y propuesta,
tres momentos lado a lado: [`auditoria_cuenta_antes_propuesta.jpg`](auditoria_cuenta_antes_propuesta.jpg). Los segundos son
del episodio; la ESC 0 tiene un respiro de 3 s en 19,63, así que **episodio = voz de `narracion_tiempos.json` + 3 s** en
todo este tramo (comprobado: la barra de 30 000 se llena en 51,93 y «treinta mil» suena en ≈ 48,75 + 3).

Etiquetas: **observado** (lo vi en el cuadro), **medido** (instrumento o código), **inferido**.

## 0. Veredicto

| Eje | Respuesta |
|---|---|
| ¿Se **entiende** que el interino sacaba más de 150 veces lo de un trabajador? | **A medias.** El número está escrito, pero hay que leerlo en una cartela chica a la izquierda, lejos de las barras que lo prueban. |
| ¿Se **siente** la diferencia (escala, proporción)? | **No.** La barra de 200 mide unos 6 px: se ve vacía. Lo que se percibe es «30 000 contra nada», no «150 contra 1». |

**Diagnóstico en una frase:** la cifra está bien dicha y mal *mostrada*. La capa que falla es la **relación**, no el
acabado: el gráfico elegido (dos barras sobre una base común) es honesto, pero no puede hacer visible una razón de 150 a 1,
así que la comparación se delega al texto. Encima, la mesa está saturada y la mascota tapa la cautela en el segundo clave.

**¿Se hizo sin consultar `estructura-visual-motion`?** *Inferido, con evidencia.* En los documentos del episodio, la cuenta
solo pasó por dos revisiones: alineación (`auditoria_composicion_2026-12-05.md` §4, `alineacion_0000-0200_2026-12-07.md`:
ejes, renglones, márgenes) y el vuelo del cuervo (`revision_A5_2026-12-03.md`, nota 2). Ninguna pregunta si la comparación
se siente o se entiende. Además, el plan de imagen del guion (`guion-v6.md`, filas «más de treinta mil» y «unos doscientos»)
pedía otra cosa: «la columna de monedas sube» y «la pila mínima», con «la llave roja MÁS DE 150 VECES». Se construyeron dos
barras de progreso. Y `DIRECCION_EXPEDIENTE.md` §20.12 (Gerson) ya dice: «las cifras grandes se ven grandes». No puedo
probar qué consultó quien lo armó; sí puedo decir que no hay rastro de un pase de Block o Mayer sobre esta cifra y que el
resultado contradice dos indicaciones escritas.

## 1. Pruebas aplicadas y pendientes

- **Aplicadas:** cronología cuadro a cuadro; pasada por componente (abajo); conteo de piezas contra el tope de
  `COMPOSICION_PANTALLA` (≤ 2 rótulos nuevos, ≤ 4 piezas con texto, ≤ 6 visibles); medida de la barra de 200 en el código
  (`valor` 0,7 de 100 sobre `w` = 900 → 6,3 px); `scripts/composicion_comprueba.py --solo s00 --todo` (medido: **un solo
  aviso**, «casi alineadas» a los 62–63 s; no detecta nada de lo que sigue: ver hoja 7).
- **Pendientes:** la prueba con otra persona (guion al final) y ver el tramo en un celular de verdad.

## 2. Cronología (observado)

| Seg. | Voz (episodio) | Qué se ve | Qué debería entenderse |
|---|---|---|---|
| 0:36 | «…para refinar la plata.» | La villa con el mercurio y las barras | — |
| 0:37 | — | La villa se vuelve foto en el corcho; se abre la ventana | Cambio de lugar |
| 0:38 | «Hasta que llegó Ulloa, mandaba un gobernador interino…» | El medallón de Vega solo, arriba a la izquierda, sin nombre todavía | Quién es |
| 0:39–0:43 | «…es decir, provisional, y ese interino tenía que entregarle las cuentas.» | Medallón y placa `PABLO DE LA VEGA Y BÁRCENA · GOBERNADOR INTERINO · 1755-1758`. **Dos tercios del cuadro vacíos 5 s** | Interino = provisional |
| 0:44–0:47 | «No se las entregó: ni las del tesoro, ni las de los mineros, ni las del mercurio.» | Caen tres folios, uno por palabra: `CUENTAS DE EL TESORO / LOS MINEROS / EL MERCURIO`, cada uno con `NO ENTREGADAS` en rojo | Ocultó tres cuentas |
| 0:48–0:51 | «Según Ulloa, el interino había ganado por medios ilícitos…» | Nada cambia; la mitad de abajo sigue vacía | — |
| 0:52 | «…más de treinta mil pesos al año.» | Aparece el rótulo `EL INTERINO: MÁS DE 30 000 PESOS AL AÑO · SEGÚN ULLOA` y una barra que empieza a llenarse | La cifra |
| 0:53 | (fin de la frase) | La barra llena (dorada). **El cuervo aterriza sobre el rótulo y tapa la coma y la «S» de `SEGÚN ULLOA`** | La cifra es de Ulloa |
| 0:54 | «Un trabajador libre de la mina…» | El cuervo picotea una moneda en el extremo derecho de la barra; entra el trabajador **pegado al borde derecho** | Aparece el otro término |
| 0:55 | «…recibía…» | El cuervo se va volando sobre los folios | — |
| 0:56 | «…unos doscientos.» | Rótulo `UN TRABAJADOR LIBRE DE LA MINA: UNOS 200` y una segunda barra **que se ve vacía** | La paga del trabajador |
| 0:57–0:59 | pausa (1,4 s) → «Con este caso empieza…» | Cartela oscura a la izquierda, bajo la placa: `MÁS DE 150 VECES / 30 000 ENTRE 200`, del mismo tamaño las dos líneas, `CÁLCULO NUESTRO` diminuto | **La razón: 150 a 1** |
| 1:00 | «…el primer capítulo del libro de Alfonso Quiroz…» | La ventana se aleja y se vuelve foto | — |
| 1:01–1:02 | «…Historia de la corrupción en el Perú.» | Foto chica `LAS CUENTAS DEL INTERINO` en el corcho; la cuenta ya no se lee | — |

## 3. Pasada por componente (Block y Shaw)

**Contraste y afinidad.** El dato pide **un contraste máximo de escala** (150 contra 1) y lo recibe en afinidad: dos barras
del mismo largo de pista, la misma altura (60 px), el mismo color, rótulos del mismo cuerpo (30 px) y en la misma columna
(observado 0:56–0:59). Todo dice «estas dos cosas son parecidas»; solo el relleno dice lo contrario, y el relleno chico no se
ve. Lo único que contrasta de verdad en el tramo es el rojo de `NO ENTREGADAS` (tres veces) y el dorado de la barra llena:
el acento cae en la cuenta escondida, no en la cifra.

**Espacio.** Plano 2D, sin profundidad; correcto para un gráfico. Pero el espacio se reparte mal en el tiempo: de 0:38 a
0:51 (13 s) la mitad de abajo está vacía; de 0:56 en adelante todo se amontona en la mitad de abajo (dos barras, dos
rótulos, cartela, trabajador) mientras los folios siguen ocupando arriba.

**Línea.** Las barras son horizontales y paralelas (bien para comparar largos), pero la pista vacía de la segunda barra dibuja
una línea casi tan fuerte como la llena: el ojo compara **dos rectángulos iguales** y no dos rellenos.

**Forma.** Barra = progreso, en el lenguaje de interfaz. Una barra «a medio llenar» se lee como algo que falta, no como una
cantidad: la de 200 parece «sin empezar» o «en cero».

**Tono.** Observado en el cuadro de 0:57: lo más claro del cuadro son los tres folios y la barra dorada; la cartela del 150 es
**texto claro sobre caja oscura en la zona más oscura**, con cuerpo de 34 px (en `escenas.json`; la placa de Vega es de 26,
así que el 150 apenas la supera, y sus dos renglones son del mismo tamaño). A la vista, en grises, el foco es el folio, no el
150 (no se midió la luminancia).

**Color.** El dorado (`#f3d58a`) para pesos de **plata**. En el canal el ocre que brilla es «lo que se logró» (CLAUDE §4);
aquí sugiere oro y premio. El rojo, bien usado como corrector en `NO ENTREGADAS`, pero no marca el dato fuerte (la llave roja
que pedía el guion no existe).

**Movimiento.** El único movimiento en el segundo clave (0:53–0:55) es el del **cuervo**, que pasa por encima del rótulo de
la cifra mientras la voz la dice y se va cuando entra el trabajador. Es la acción secundaria compitiendo con la principal
(§4, principio 8: «algo pequeño que acompaña y no compite»).

**Ritmo y progresión de intensidad.** Tres folios a un golpe por palabra (0:44–0:47: buen ritmo, sincronizado con «tesoro /
mineros / mercurio»). Después, la intensidad debería subir hacia el 150 y **baja**: la cifra llega como una barra que se
llena en 0,3 s, la de 200 llega casi invisible, y la conclusión entra en una caja chica sin acento ni pausa visual propia. El
pico de intensidad del tramo está en los folios, no en la cuenta.

## 4. Pasada de Mayer (que la cifra enseñe)

- **¿Se siente la proporción?** No. Proporción verdadera **sí** (0,7 de 100; ver hoja 1), pero imperceptible: a 1920 px la
  barra de 200 mide ≈ 6 px; en un celular de 360 px, ≈ 1 px. Lo que el espectador recibe es «30 000 frente a nada», que
  **exagera** (una razón infinita) aunque los datos sean correctos.
- **¿Se entiende?** Solo leyendo. La relación «150 veces» está en una cartela a la izquierda (x ≈ 100–800), y lo que la prueba
  está a la derecha (barras desde x = 840): **contigüidad espacial rota**. Hay que ir y volver.
- **¿El texto repite la voz?** En parte, y está bien que lo haga con las cifras (CLAUDE §5, regla de Gerson del 2026-11-29).
  Pero los tres `NO ENTREGADAS` repiten tres veces lo que la voz dice una («No se las entregó»), y `UN TRABAJADOR LIBRE DE LA
  MINA` es la frase de la voz palabra por palabra.
- **Saturación** (observado 0:57, contado): piezas visibles = medallón, placa, 3 folios, 2 barras, cartela, trabajador = **9**
  (tope 6); piezas con texto encendidas = placa, 3 folios, 2 rótulos de barra, cartela = **7** (tope 4); en 0:53, con el
  cuervo, 10.
- **Orden de lectura** (inferido de la jerarquía en 0:57): folios (los más claros) → barra dorada → placa de Vega → cartela.
  La conclusión se lee **al final y por descarte**.
- **Coherencia:** el cuervo que se lleva una moneda es un detalle con sentido («el ladrón chico al pie del grande», guion), pero
  cae **dentro** de la cadena causal, justo en la frase de la cifra. Es el caso de interrupción del skill: ponerlo fuera de la
  cadena (después de la cuenta).
- **Cautela:** `SEGÚN ULLOA` está en el rótulo (bien) y queda tapado por el cuervo en 0:53 (mal: es el único segundo en que se
  lee la cifra por primera vez). «Más de» está en el texto, pero la barra termina en seco: el gráfico dice «exactamente».

## 5. Hojas de revisión (de mayor a menor capa)

**Hoja 1 · Relación: la proporción no se percibe** (bloquea entender y sentir)

| Campo | Contenido |
|---|---|
| Momento | 0:56–0:59 |
| Observación | La barra de 200 se ve vacía; la de 30 000, llena. `valor` 0,7 sobre pista de 900 px = 6,3 px |
| Hipótesis | Una barra lineal no puede mostrar 150 a 1 a la vez que el término chico; el ojo compara pistas, no rellenos |
| Cambio | Cambiar de **forma de codificar**: la unidad (un montoncito = 200 pesos = un año de un trabajador) repetida 150 veces contra 1 |
| Resultado esperado | Se ve que el grande está hecho de 150 del chico; el 150 se puede contar |
| Cómo comprobar | Prueba con otra persona sin voz: «¿cuántas veces más?» antes y después. Prototipo: `laboratorio/muestras/22-cuenta-150` |

Nota de rigor: `valor` 0,7 redondea 0,667 (200/30 000) hacia arriba un 5 %. No se ve, pero la regla es no estirar datos.

**Hoja 2 · Jerarquía: la conclusión es lo más débil del cuadro** (depende de la 1)

| Campo | Contenido |
|---|---|
| Momento | 0:57–0:59 |
| Observación | `MÁS DE 150 VECES` en 34 px, igual que `30 000 ENTRE 200`, en caja oscura, lejos de las barras |
| Hipótesis | La cifra conclusiva no tiene el mayor contraste ni está junto a su prueba |
| Cambio | El 150 grande (≈ 72 px), **bajo el muro que lo prueba**, con el rojo de corrector solo en «150»; la división pasa a referencia |
| Resultado esperado | Orden de lectura: muro → 150 → «150 trabajadores juntos» |
| Cómo comprobar | Prueba de grises y miniatura (360 px): ¿qué se lee primero? |

**Hoja 3 · Saturación: los folios se quedan cuando ya cumplieron**

| Campo | Contenido |
|---|---|
| Momento | 0:48–0:60 |
| Observación | Los tres folios siguen encendidos 13 s después de leerse; 9 piezas y 7 textos en 0:57 |
| Hipótesis | La cifra compite con un párrafo anterior que no se cerró |
| Cambio | Los folios se van (o se apilan en uno solo, atenuado) con «Según Ulloa», antes de la cifra |
| Resultado esperado | ≤ 6 piezas, ≤ 4 textos; la mesa queda para la cuenta |
| Cómo comprobar | Conteo en el cuadro de la conclusión |

**Hoja 4 · Agrupamiento: el trabajador lejos de su paga**

| Campo | Contenido |
|---|---|
| Momento | 0:54–0:59 |
| Observación | El trabajador está en x ≈ 1790, pegado al borde derecho y fuera del margen de 1824 con el codo; su relleno de 200 empieza en x ≈ 840, a ~950 px |
| Hipótesis | Proximidad rota: el trabajador queda junto al extremo **lleno** de la barra de 30 000, lo que puede leerse como que esa plata es suya |
| Cambio | La paga del trabajador a sus pies, sobre el **mismo suelo** que la del interino; su rótulo, en su eje |
| Resultado esperado | «Este hombre, esto» se lee sin buscar |
| Cómo comprobar | Preguntar «¿cuánto ganaba el trabajador?» señalando el cuadro |

**Hoja 5 · Movimiento: el cuervo dentro de la cadena causal**

| Campo | Contenido |
|---|---|
| Momento | 0:53–0:55 |
| Observación | El cuervo aterriza sobre el rótulo de la cifra, tapa parte de `SEGÚN ULLOA` y picotea en la barra mientras la voz pasa al trabajador |
| Hipótesis | La acción secundaria compite con la principal en su segundo clave |
| Cambio | El cuervo llega **después** del 150 (con «Con este caso…») y se lleva un montoncito de la cola punteada, no de la cifra |
| Resultado esperado | El gag sigue y la cifra se lee limpia con su cautela |
| Cómo comprobar | Cuadro de 0:53: `SEGÚN ULLOA` entero |

**Hoja 6 · «Más de» y la fuente, en el gráfico**

| Campo | Contenido |
|---|---|
| Momento | 0:52–0:59 |
| Observación | La barra de 30 000 termina en seco; la cautela vive solo en el texto |
| Hipótesis | El gráfico afirma «exactamente 30 000» |
| Cambio | Una cola punteada que sigue después del último montoncito y se desvanece |
| Resultado esperado | Se ve que 150 es un piso |
| Cómo comprobar | Pregunta: «¿era 150 justo o al menos 150?» |

**Hoja 7 · Pulido y método (lista)**

- `CUENTAS DE EL TESORO`, `CUENTAS DE EL MERCURIO`: deben ser «DEL TESORO», «DEL MERCURIO» (0:44–0:59). Viene de `lugares_a3.json`.
- 0:38: el medallón entra sin nombre; la placa llega a 0:39. Correcto según la regla de «una vez el nombre», pero 5 s de
  mesa vacía después (0:39–0:43) sin nada para «provisional»: un respiro que no se declaró como tal.
- Color: el dorado de las barras para plata (ver §3). Si se queda la barra, que sea gris plata.
- `scripts/composicion_comprueba.py` no detecta: piezas que se tapan con mascotas, rótulos lejos de su objeto, ni topes de
  saturación por cuadro. Este tramo pasó con un aviso menor; el comprobador no alcanza para cifras.

## 6. Lo que funciona (no romperlo)

- **La sincronía de los folios** (0:44–0:47): uno por palabra, con su caída. Buen ritmo.
- **Los tiempos de la cifra**: la barra se llena con «treinta mil» (≈ 0:52), la de 200 con «doscientos» (≈ 0:56) y el 150 cae en
  la pausa de 1,4 s (0:57). La propuesta conserva exactamente esos anclajes.
- **La honestidad del dato**: base común, origen en cero, misma unidad (pesos al año), `SEGÚN ULLOA` y `CÁLCULO NUESTRO`
  presentes. La propuesta no cambia el dato: cambia cómo se ve.
- La placa de Vega, alineada con el medallón (trabajo del 2026-12-07).

## 7. La propuesta (prototipo real)

**Muestra 22** del laboratorio: [`laboratorio/muestras/22-cuenta-150/`](../../laboratorio/muestras/22-cuenta-150/INFORME.md),
composición `lab-22-cuenta-150`, 12 s sobre la voz real (45,0–57,0 de `s00.mp3` = 0:48–1:00 del episodio).

**Afirmación:** lo que el interino sacaba en un año era la paga de un año de más de 150 trabajadores juntos.

Seis conceptos evaluados por claridad y pertinencia (tabla en el informe de la muestra): muro de 150 montoncitos (elegido),
150 siluetas, 150 años de trabajo, balanza, áreas, y las barras de hoy. El elegido es el único que hace visible la razón
**y** la unidad sin agregar un paso de inferencia ni una afirmación que el libro no hace.

Cómo va, beat por beat (segundos del episodio):

| Seg. | Voz | Imagen |
|---|---|---|
| 0:48 | «Según Ulloa…» | Los tres folios se van hacia arriba (ya se leyeron) |
| ≈ 0:51,7 | «…más de treinta mil pesos al año» | Sube un muro de **150 montoncitos de plata** (15 × 10), de abajo hacia arriba; rótulo `EL INTERINO: MÁS DE 30 000 PESOS AL AÑO` y `SEGÚN ULLOA (QUIROZ, P. 85)` debajo, legible |
| ≈ 0:53 | — | Tres montoncitos **punteados** siguen al último y se desvanecen: «más de» |
| 0:53,5 | «Un trabajador libre de la mina» | El trabajador, junto a la pared derecha del muro, mirando hacia su paga |
| ≈ 0:56 | «…unos doscientos» | **Un** montoncito cae a sus pies, sobre el **mismo suelo** del muro |
| 0:56,4–0:57,9 | pausa | Una copia de su montoncito vuela en arco y **calza exacta** en una celda del muro; un barrido cuenta las columnas con un tic: 10, 20… 150 |
| 0:57,9 | «Con este caso…» | `MÁS DE 150 VECES`, grande, bajo el muro, con el «150» subrayado en rojo; `LO QUE COBRABAN EN UN AÑO 150 TRABAJADORES JUNTOS`; en la esquina `CÁLCULO NUESTRO: 30 000 ENTRE 200 · UN MONTONCITO = 200 PESOS` |

Datos honestos: 150 montoncitos idénticos (el azar con semilla solo mueve cada moneda ±0,9 px y su brillo; nunca el alto ni
el ancho), unidad de la fuente (Q, p. 85), «más de» en el rótulo y en la cola, `SEGÚN ULLOA` pegado a la cifra, el 150 como
cálculo nuestro. Monedas color plata.

Cuadros clave: `laboratorio/resultados/22-cuenta-150/clave-1-muro.jpg`, `clave-2-calza.jpg`, `clave-3-cuenta.jpg`,
`clave-4-final.jpg`. Previa medida (contenedor de la nube, media escala): 360 cuadros, 14,9 s, sin parpadeos.

**Lo que la propuesta todavía no resuelve** (para no venderla de más): está hecha a mano en SVG, no en el motor (para
integrarla hace falta una pieza `muro_unidades` en `scripts/riel_piezas.py`); no tiene el riel de arriba ni el cuervo; no se
probó con nadie; y en un celular cada montoncito mide ≈ 9 px: se ve el muro y se cuenta por columnas, no moneda por moneda.

## 8. Orden de versiones (una variable por versión)

- **A** (hoy): dos barras.
- **B**: solo cambia la codificación (muro de 150 contra 1), con todo lo demás igual (folios, cartela, cuervo). Mide si la
  forma sola arregla el «se siente».
- **C**: B + los folios se van antes de la cifra (hoja 3).
- **D**: C + el 150 grande bajo el muro (hoja 2).
- **E**: D + el cuervo después del 150 (hoja 5). La muestra 22 es, en la práctica, la E sin cuervo.

## 9. Guion de prueba con otra persona (sin anticipar la respuesta)

Mostrar 0:44–1:00 una vez, con sonido, a alguien que no lo vio. Después, sin volver a mostrar:

1. «¿Qué viste?» (anotar si nombra la cifra, el trabajador o el cuervo primero).
2. «¿Cuánto ganaba el interino comparado con el trabajador?» (acierto: «unas 150 veces», «150 trabajadores»).
3. «¿Cómo lo sabes?» (¿señala el gráfico o recuerda el texto?).
4. «¿Ese número es seguro?» (¿aparece «según Ulloa» o «más de»?).
5. Caso nuevo: «Si alguien ganara 2 000 pesos al año, ¿cuántos montoncitos serían?» (transferencia: 10).

Hacerlo con la versión A y con la propuesta, en orden alternado, y registrar aciertos aparte de la preferencia.
