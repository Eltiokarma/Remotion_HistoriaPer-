# Auditoría de «la cuenta de la colonia» · Ep. 1, ESC 9, 17:30–19:20 (2026-12-07)

Encargo de Karma (corregido el mismo día: el foco es la ESC 9, no la ventana `V_CUENTAS` de la ESC 0, que queda como anexo al
final). Skills: `estructura-visual-motion` (Block y Shaw), `multimedia-learning` (Mayer), `direccion-historia`,
`alineacion-visual` y `arte-generativo-svg`. **No se tocó el episodio** (`animatic_escenas.py`, `escenas.json`, `src/`).

**Evidencia.** 109 cuadros, uno por segundo, de 17:31 a 19:19 (`node scripts/cuadros_episodio.mjs 005-la-plata-y-el-mercurio
out/cuenta9/antes 1 --escala 0.5 --solo s09 --n 1050…1160`), mirados todos en hojas de nueve. Hoja:
[`auditoria_cuenta_s09_hoja.jpg`](auditoria_cuenta_s09_hoja.jpg). Antes y propuesta, lado a lado:
[`auditoria_cuenta_s09_antes_propuesta.jpg`](auditoria_cuenta_s09_antes_propuesta.jpg).

Tiempos: la ESC 9 empieza en 1050,2 s del episodio (17:30,2). Hasta el respiro de 86,78 s, **segundo de la escena = segundo de
la voz** (`narracion_tiempos.json`); después, + 2 s. En las tablas va el reloj del episodio y, entre paréntesis, el segundo de
la escena (e).

El cambio que la escena tiene que producir (`escenas.json`): de «se robaba» a «lo desviado era casi seis de cada diez pesos
del gasto y cuatro de cada cien de la economía: los mismos dos millones, dos varas de medir; en los años de Ulloa, más de la
mitad del gasto». Su intención visual, escrita en el mismo bloque: **«una sola pila que no cambia de tamaño, puesta al lado de
dos cosas de tamaño muy distinto: la cámara se abre cuando cambia la vara de medir»**.

## 0. Veredicto

| Eje | Respuesta |
|---|---|
| ¿Se **entiende** «los mismos 2 millones, dos varas de medir»? | **A medias.** Las dos cifras (59 % y 4 %) se escriben, pero la imagen no muestra que se mide **la misma** cosa con **dos reglas**: muestra una pila que se achica. |
| ¿Se **siente** la diferencia de tamaño (gasto 3,4 contra PBI 48)? | **A medias.** El PBI entra grande (bien), pero comparado por **áreas**, que el ojo subestima, y con lo desviado lejos, afuera del PBI. |

**Diagnóstico en una frase:** el bloque está pensado con datos honestos (áreas proporcionales, se nota el cuidado), pero la
**ejecución contradice su propia intención**: la pila que «no cambia de tamaño» se achica 2,7 veces sin que se vea una cámara
ni una regla, así que el espectador ve **cambiar la plata**, no la vara. A eso se suman 25 s de pantalla casi vacía o solo con
texto al principio (17:31–17:58) y un 59 % puesto sobre el cuadrado equivocado.

**¿Se hizo sin `estructura-visual-motion`?** *Inferido.* Esta escena sí muestra criterio de datos (la nota de la auditoría A7
sobre rótulos que no crecen con el cuadrado, el área proporcional calculada en el código). Lo que falta es justo lo de Block y
Mayer: qué permanece y qué cambia (constante, progresión), qué se ve primero, cuánto dura la pantalla vacía. No encontré un pase
de ese tipo en los documentos del episodio para la ESC 9.

## 1. Pruebas aplicadas y pendientes

- **Aplicadas:** cronología cuadro a cuadro; pasada por componente; conteo de piezas con texto contra el tope de
  `COMPOSICION_PANTALLA` (≤ 4 con texto, ≤ 6 visibles); lectura del código (`animatic_escenas.py`, l. 1101–1192) para medidas y
  tiempos; cotejo de las cifras con `fuentes.md` (filas 208–214, 819–824) y el cuadro 1.2 (Q, p. 125). Todas las cifras de
  pantalla coinciden con la fuente. La voz dice «tres millones y medio» y la pantalla «3,4»: está declarado como redondeo de la
  voz (`fuentes.md`, fila 824), así que no es un defecto.
- **Pendientes:** prueba con otra persona (guion al final) y verlo en un celular.

## 2. Cronología (observado)

| Reloj (e) | Voz | Qué se ve | Qué debería entenderse |
|---|---|---|---|
| 17:31–17:35 (e1–e5) | «Por eso Quiroz no buscó condenas: sacó la cuenta.» | Corcho casi vacío; una tira arriba: `QUIROZ NO BUSCÓ CONDENAS: SACÓ LA CUENTA` (**la frase de la voz, palabra por palabra**) | Cambio de modo: de casos a números |
| 17:36 (e6) | — | Se abre la ventana `LA CUENTA · 1750-1819` | — |
| 17:37–17:44 (e7–e14) | «Primero suma lo desviado: el premio del virrey, lo que sacaban los cargos, las deudas sin cobrar y los impuestos perdidos por el contrabando.» | Solo texto: `LO DESVIADO, EN CUATRO PISOS` y la lista de los cuatro, **que entra entera de una vez** mientras la voz los nombra durante 8 s. Dos tercios del cuadro vacíos. No hay ningún «piso» dibujado | Qué se suma |
| 17:45–17:49 (e15–e19) | «Y advierte que su cálculo es provisional y conservador…» | Una tira más: `«PROVISIONALMENTE», «DE MODO CONSERVADOR»: CALCULADO POR LO BAJO · Q, P. 122` | La cautela |
| 17:50–17:58 (e20–e28) | «Tomemos una sola década: la de 1750…» · «…lo desviado sumó… unos dos millones de pesos al año.» | **9 s con la mesa vacía**, salvo la etiqueta `1750-1759 · LA DÉCADA EN QUE LLEGA ULLOA` arriba a la izquierda | Se elige una década |
| 17:59–18:07 (e29–e37) | «…dos millones…» · «Por cuenta nuestra… diez mil trabajadores…» | Cuadrado rojo con una pila de monedas: `LO DESVIADO · 2,0 MILLONES AL AÑO`. Debajo, **20 siluetas** con `SUELDO DE UN AÑO DE 10 000 TRABAJADORES…` (sin decir cuántos vale cada una) | Cuánto es 2 millones |
| 18:08–18:14 (e38–e44) | «¿Eso es mucho o poco? Depende de contra qué se mida…» | `¿MUCHO O POCO? DEPENDE DE CONTRA QUÉ SE MIDA` (otra vez la voz escrita) | Se abre la pregunta |
| 18:15–18:25 (e45–e55) | «La primera es el gasto… unos tres millones y medio…» | Entra el cuadrado del gasto (ocre, con un arca). Rótulo `GASTO DEL GOBIERNO DEL VIRREINATO · 3,4 MILLONES AL` / `AÑO` (**«AÑO» solo en el tercer renglón**). Diez segundos sin cambio | La primera vara |
| 18:26–18:30 (e56–e60) | «…por cada diez pesos… casi seis, aparte de esos diez.» | Diez moneditas bajo el gasto y cinco y media bajo lo desviado: `POR CADA 10 PESOS DE GASTO` / `APARTE, CASI 6 DESVIADOS · 59` + **`%` solo en otro renglón** | Casi 6 de cada 10 |
| 18:31–18:32 (e61–e62) | «La segunda es mucho más grande…» | Los dos cuadrados **se achican y se van abajo a la izquierda**; el fondo no se mueve; aparece un cuadrado verde vacío | «La cámara se abre» |
| 18:33–18:44 (e63–e74) | «…el PBI… a partir de la plata… cuarenta y ocho millones.» | El PBI: un cuadrado verde grande con saco, fardo, botija y alforjas; abajo a la derecha, un cuadrado gris con una barra: `LA PLATA: EL 10 % DEL PBI · SUPUESTO DE QUIROZ`. Gasto y desviado, chicos, **afuera**, a la izquierda | La segunda vara |
| 18:45–18:51 (e75–e81) | «…los mismos dos millones equivalían a cuatro de cada cien.» | `4 % DEL PBI` (grande, dorado) sobre lo desviado; `59 % DEL GASTO` (más chico) **sobre el cuadrado del gasto** | Cuatro de cada cien |
| 18:52–18:59 (e82–e89) | «No son dos resultados que se contradicen…» | Se suma `LOS MISMOS 2 MILLONES / DOS VARAS DE MEDIR` arriba a la izquierda. **8 piezas con texto** | La idea del párrafo |
| 19:00 (e90) | respiro | Mesa vacía | — |
| 19:01–19:14 (e91–e104) | «Las otras décadas…» · «Entonces… más de la mitad del gasto.» | Siete barras por década (% del gasto), las dos de Ulloa en ocre claro; debajo, el % del PBI en verde. **No hay una raya del 50 %** | Más de la mitad, en los años de Ulloa |
| 19:15–19:19 (e105–e109) | cola | Vuelta al corcho: foto de la cuenta y tira `EN LOS AÑOS DE ULLOA: MÁS DE LA MITAD DEL GASTO · 1750-59 · 59 % 1760-69 · 55 %` | Resumen |

## 3. Pasada por componente (Block y Shaw)

**Contraste y afinidad.** La relación que importa es **constante contra cambio**: lo desviado no cambia y la vara sí. La
escena lo hace al revés: lo desviado cambia de tamaño (de 386 a 143 px de lado: `K = 2.7` en el código) y de lugar (de x = 1180
a x = 470), y la «vara» no tiene una forma propia, solo es otro cuadrado. No queda ninguna constante a la vista que le diga al ojo
«esto es lo mismo».

**Espacio.** Para la escena, «la cámara se abre» es un movimiento de cámara, pero en pantalla **el fondo de la mesa no se
mueve** (observado 18:31–18:33): los cuadrados se achican solos. Block: «una ampliación uniforme (zoom) no equivale a un avance
espacial»; aquí ni siquiera hay zoom, hay objetos que encogen. El espectador lo lee como cambio de cantidad.

**Línea.** No hay ninguna línea de base común ni una regla. Los cuadrados se apoyan en pisos distintos (B1 = 760 y B2 = 880 en
el código) y en el primer tiempo el gasto y lo desviado no comparten un borde de abajo visible (observado 18:16: el rótulo tapa
la base del gasto).

**Forma.** Cuadrados de **área** proporcional. El dato es honesto (lado = √valor), pero el ojo juzga mal las áreas: un
cuadrado de 24 veces el área no se ve 24 veces más grande (la posición sobre una base común se juzga con más precisión que el
área; `alineacion-visual` §10). Y el 59 % depende de comparar 3,4 contra 2,0 por áreas: casi imposible de ver sin las monedas.

**Tono.** Lo más claro del cuadro en 18:33–18:59 son los íconos de colores dentro del PBI (saco, botija, alforjas) y la barra de
plata gris. Lo desviado, el protagonista, es un cuadradito rojo oscuro de 72 px en la esquina de abajo a la izquierda (a media
escala).

**Color.** Rojo para lo desviado: bien (culpa). Pero el mismo rojo aparece en el arca del gasto (el cofre es rojo): dos rojos
para dos cosas distintas. Ocre para el gasto, verde para el PBI, gris para la plata: cuatro colores para cuatro cantidades,
correcto, pero el dorado de `4 % DEL PBI` le da más jerarquía al 4 % que al 59 %, cuando la conclusión de la escena es «más de la
mitad del gasto».

**Movimiento.** El único movimiento con sentido (lo desviado se achica al llegar el PBI) dice lo contrario de lo que debe decir.
Los íconos del PBI caen uno por uno (decoración que se mueve). Las cuatro partidas de lo desviado no se mueven: entran juntas.

**Ritmo y progresión de intensidad.** Arranca con 25 s de texto o vacío (17:31–17:58), sube con los cuadrados y las monedas
(18:26: el mejor momento, porque la comparación «10 contra casi 6» se ve), baja con la mesa quieta 10 s (18:15–18:25) y llega al
pico con el PBI, pero el pico no tiene acento: «los mismos 2 millones» entra como un rótulo más en una esquina.

## 4. Pasada de Mayer (que la cifra enseñe)

- **¿Se siente la proporción verdadera?** El dato sí es proporcional (áreas). La percepción no: el área subestima, y lo
  desviado está **afuera** del PBI, a ~500 px (código: x = 470 contra el borde del PBI en 970), así que el 4 % hay que leerlo, no verlo.
- **¿Se entiende «la misma cosa, dos reglas»?** No por la imagen: la imagen muestra **dos tamaños** del desviado (386 px y 143 px
  de lado). Lo que hace entendible la idea es el texto `LOS MISMOS 2 MILLONES / DOS VARAS DE MEDIR`.
- **Señalización equivocada:** `59 % DEL GASTO` va sobre el cuadrado del **gasto** (código: `X2["g"]`; observado 18:46–18:59).
  Por proximidad se lee «el gasto es el 59 %». El 59 % es de lo desviado, como el 4 %.
- **¿El texto repite la voz?** Tres veces palabra por palabra: `QUIROZ NO BUSCÓ CONDENAS: SACÓ LA CUENTA` (17:32),
  `¿MUCHO O POCO? DEPENDE DE CONTRA QUÉ SE MIDA` (18:09) y la lista de los cuatro pisos (17:37). CLAUDE §5: el texto no
  transcribe la narración.
- **Imagen sin palabra / palabra sin imagen:** «cuatro pisos» se dice y se escribe, pero no se dibuja ningún piso.
  Las 20 siluetas de «10 000 trabajadores» no dicen cuántos vale cada una (500): la cifra se ve como 20.
- **Segmentación y saturación:** en 18:52 hay 8 piezas con texto encendidas (década, «los mismos», 59 %, 4 %, gasto, desviado,
  plata, PBI), el doble del tope. Los rótulos se parten mal: `…3,4 MILLONES AL` / `AÑO`, `…DESVIADOS · 59` / `%`,
  `GASTO ·` / `3,4`, `DESVIADO ·` / `2,0`.
- **Coherencia:** los cuatro íconos del PBI (saco, fardo, botija, alforjas) son un buen recurso para «todo lo que producía», pero
  en el momento del 4 % son lo más llamativo del cuadro y compiten con la cifra.
- **«Más de la mitad del gasto»** (19:03–19:14): las barras por década son el gráfico correcto (base común, origen en cero),
  pero sin una raya del 50 % la frase de la voz no se puede comprobar con el ojo. 59 y 55 quedan por encima de la mitad solo si
  uno compara alturas a ojo.

## 5. Hojas de revisión (de mayor a menor capa)

**Hoja 1 · Relación: la constante cambia y la vara no se ve** (bloquea entender la idea central)

| Campo | Contenido |
|---|---|
| Momento | 18:31–18:59 (e61–e89) |
| Observación | Lo desviado pasa de 386 a 143 px de lado y de x = 1180 a 470; el fondo queda quieto; no hay regla |
| Hipótesis | El ojo atribuye el cambio de tamaño al objeto: «la plata se achicó» |
| Cambio | Lo desviado como **columna fija** (mismo lugar, mismo ancho) y una **regla visible** (una raya por millón, con sus números). Al entrar el PBI cambia la regla: las rayas se aprietan 8 veces y sus números pasan de 1, 2, 3 a 10, 20, 30, 40 |
| Resultado esperado | Se ve que cambió la vara, no la plata: «los mismos 2 millones» se entiende sin leer |
| Cómo comprobar | Muestra 23 del laboratorio; prueba con otra persona: «¿cambió la cantidad desviada o la medida?» |

Nota: la columna roja también se ve más baja con la vara del PBI (es la misma regla con otro paso); lo que lo vuelve legible es que la
regla y sus números cambian a la vista, junto con ella. Una variante que la conserva idéntica es recorrer el PBI con la cámara a la
misma escala (48 millones son ~6 pantallas) y recién después abrir: más caro, más físico.

**Hoja 2 · Forma: áreas en lugar de largos** (depende de la 1)

| Campo | Contenido |
|---|---|
| Momento | 18:15–18:59 |
| Observación | 3,4 contra 2,0 y 48 contra 2,0 se comparan por área de cuadrados |
| Hipótesis | El área se subestima; el 59 % y el 4 % solo se leen en el texto |
| Cambio | **Columnas sobre una base común**: el gasto con sus diez partes numeradas y lo desviado al lado, con las rayas de las diez partes continuadas encima («1, 2… casi 6»); en el PBI, la columna roja copiada 24 veces hasta arriba («cabe 24 veces» = 4 de cada 100) |
| Resultado esperado | «Casi 6 de cada 10» y «4 de cada 100» se cuentan con el ojo |
| Cómo comprobar | Tapar los números y preguntar «¿más o menos de la mitad?», «¿cuántas veces cabe?» |

**Hoja 3 · Señalización: el 59 % en el cuadrado equivocado**

| Campo | Contenido |
|---|---|
| Momento | 18:46–18:59 |
| Observación | `59 % DEL GASTO` está sobre el gasto; `4 % DEL PBI` sobre lo desviado, más grande y dorado |
| Hipótesis | Proximidad: el 59 % se asigna al gasto. Jerarquía: el 4 % parece la conclusión |
| Cambio | Las dos lecturas **de lo desviado**, en paralelo y con el mismo cuerpo, en el tercio derecho: `CONTRA EL GASTO: CASI 6 DE CADA 10` y `CONTRA EL PBI: 4 DE CADA 100` |
| Resultado esperado | Las dos cifras se leen como dos medidas de la misma cosa |
| Cómo comprobar | «¿De qué es el 59 %?» |

**Hoja 4 · Ritmo: 25 s de texto y mesa vacía al principio**

| Campo | Contenido |
|---|---|
| Momento | 17:31–17:58 (e1–e28) |
| Observación | Tira que repite la voz (5 s), lista de cuatro partidas entera de golpe (12 s), mesa vacía con una etiqueta (9 s) |
| Hipótesis | La pila de lo desviado debería **armarse** aquí, no aparecer hecha en e29 |
| Cambio | Los «cuatro pisos» como cuatro bloques que se apilan, uno por partida, con la voz; el bloque apilado **es** la columna roja de 2 millones que después se mide (sin repetir la frase de la voz) |
| Resultado esperado | Se ve de dónde sale la pila; la mesa no queda vacía |
| Cómo comprobar | ¿Algo cambia cada 6–20 s? (`direccion-historia` §4.2) |

Ojo con el dato: el cuadro 1.2 da el total por década, no el reparto de los cuatro pisos por década. Los cuatro bloques irían
**del mismo alto** y rotulados «sin escala», o con el reparto del cuadro 1.1 solo si se cita ese cuadro (y no se mezcla con el
1.2: `fuentes.md`, regla 7).

**Hoja 5 · «Más de la mitad», sin raya del 50 %**

| Campo | Contenido |
|---|---|
| Momento | 19:01–19:14 |
| Observación | Barras de % del gasto sin raya de referencia |
| Hipótesis | La frase final no se comprueba con el ojo |
| Cambio | Una raya punteada en 50 % con su rótulo (`LA MITAD DEL GASTO`); las dos de Ulloa la pasan |
| Resultado esperado | «Más de la mitad» se ve |
| Cómo comprobar | Cuadro de 19:10 |

**Hoja 6 · Texto que repite la voz y siluetas sin unidad**

- 17:32 `QUIROZ NO BUSCÓ CONDENAS: SACÓ LA CUENTA` y 18:09 `¿MUCHO O POCO?…`: quitar o cambiar por lo que la voz no da (la
  página, el número del cuadro).
- 18:02–18:07: 20 siluetas por 10 000 trabajadores, sin unidad. Decir `CADA FIGURA = 500 TRABAJADORES`, o no dibujarlas.

**Hoja 7 · Pulido (lista)**

- Rótulos partidos: `…3,4 MILLONES AL` / `AÑO` (18:16), `…· 59` / `%` (18:27), `GASTO ·` / `3,4` y `DESVIADO ·` / `2,0` (18:33 en
  adelante). Ensanchar la caja o acortar el texto.
- El cofre del gasto es rojo: el rojo queda para lo desviado.
- 18:15–18:25: 10 s con el cuadro quieto mientras la voz da el gasto; las diez monedas podrían entrar con «tres millones y medio».
- La tira final (19:15) usa la máquina de escribir: revisar que el `%` se lea (a media escala parece tachado).

## 6. Lo que funciona (no romperlo)

- **Las monedas de 18:26–18:30**: diez bajo el gasto y casi seis aparte, con «aparte de esos diez». Es la única vez que la razón
  se **cuenta** con el ojo, y respeta que lo desviado no es parte del gasto. La propuesta lo convierte en el centro.
- **Los datos**: todas las cifras de pantalla coinciden con el cuadro 1.2 y la cautela («provisional y conservador»,
  «supuesto de Quiroz») está en pantalla.
- **El PBI que entra grande y llena el cuadro**: el gesto es correcto («la segunda es mucho más grande»).
- **Las barras por década**: base común, origen en cero, las dos de Ulloa destacadas sin usar rojo.
- **El respiro de 2 s** antes de las décadas (19:00).

## 7. La propuesta (prototipo real)

**Muestra 23** del laboratorio: [`laboratorio/muestras/23-dos-varas/`](../../laboratorio/muestras/23-dos-varas/INFORME.md),
composición `lab-23-dos-varas`, 44,5 s sobre la voz real (`s09.mp3`, 43,3–87,8 = 18:13–18:58 del episodio).

**Afirmación:** la misma columna de dos millones mide casi seis rayas en la vara del gasto y cuatro de cien en la del PBI.

| Voz (e) | Imagen |
|---|---|
| 43,8 «La primera es el gasto…» | La columna roja de lo desviado (2,0) ya está, sobre la base común; a su izquierda sube el gasto (3,4). Regla a la izquierda: una raya por millón, números 1, 2, 3… |
| 52,7 «por cada diez pesos…» | El gasto se parte en diez partes numeradas de 1 a 10 |
| 55,0 «lo desviado equivalía a casi seis…» | Las rayas de esas diez partes siguen, punteadas, sobre la columna roja: 1, 2, 3, 4, 5, **casi 6**. A la derecha: `CONTRA EL GASTO · CASI 6 DE CADA 10 · 59 % · APARTE DE ESOS DIEZ` |
| 60,9–63,1 «La segunda es mucho más grande…» | **Cambia la vara**: la regla se aprieta 8 veces y sus números pasan a 10, 20, 30, 40. La columna roja no cambia de lugar ni de ancho |
| 67,8 «a partir de la plata…» | Sube la plata (4,8, gris) y se copia diez veces hasta 48: el PBI se arma desde la plata (`PBI ≈ LA PLATA × 10 · SUPUESTO DE QUIROZ · Q, P. 125, NOTA A`) |
| 73,5 «los mismos dos millones…» | La columna roja se copia 24 veces por el PBI hasta arriba: `CONTRA EL PBI · 4 DE CADA 100 · CABE 24 VECES EN EL PBI` |
| 81,4 «son los mismos dos millones…» | `LOS MISMOS 2 MILLONES, DOS VARAS DE MEDIR` |

Datos: 2,0; 3,4; 4,8; 48 (cuadro 1.2, década 1750-1759), en **largo** sobre una base común; cada raya, un millón (lo dice la
referencia al pie). 48 ÷ 2 = 24 y 2,0 ÷ 3,4 = 0,59 son cuentas (`fuentes.md`, fila 824). El rojo queda solo para lo
desviado.

Cuadros clave: `laboratorio/resultados/23-dos-varas/`.

**Lo que la propuesta no resuelve todavía:** cubre de 18:13 a 18:58 (el corazón de la escena); el principio (hoja 4) y la
raya del 50 % (hoja 5) quedan como indicación. Es SVG a mano, no el motor. El cuadro final tiene 6 piezas con texto: es el
cuadro que junta el párrafo (CLAUDE §8), y habría que declararlo como excepción o quitar los subtítulos de las columnas. No se
probó con nadie.

## 8. Orden de versiones (una variable por versión)

- **A** (hoy): cuadrados de área, lo desviado se achica.
- **B**: lo desviado fijo + regla visible que cambia (hoja 1), con los cuadrados todavía.
- **C**: B + columnas de largo sobre base común en vez de cuadrados (hoja 2).
- **D**: C + las dos lecturas en paralelo en el tercio derecho (hoja 3). La muestra 23 es D.
- **E**: D + los cuatro pisos que arman la columna al principio (hoja 4).
- **F**: E + la raya del 50 % en las décadas (hoja 5).

## 9. Guion de prueba con otra persona

Mostrar 18:13–19:14 una vez, con sonido. Después, sin volver a mostrar:

1. «¿Qué viste?»
2. «Lo desviado, ¿era mucho o poco?» (acierto: «depende: casi 6 de cada 10 del gasto, 4 de cada 100 de todo lo producido»).
3. «Cuando apareció lo grande (el PBI), ¿cambió la cantidad desviada?» (acierto: no, cambió la medida).
4. «¿De qué es el 59 %?» (acierto: de lo desviado, medido contra el gasto).
5. Caso nuevo: «Si lo desviado fuera 1 millón y el gasto 4, ¿cuántos de cada 10?» (transferencia: 2 y medio).

Con la versión A y con la propuesta, en orden alternado; aciertos aparte de la preferencia.

## Anexo · la ventana `V_CUENTAS` de la ESC 0 (0:36–1:02)

Antes de la corrección del alcance se auditó la otra «cuenta» del episodio, la del interino Vega (30 000 contra 200). El informe
completo está en [`auditoria_cuenta_2026-12-07.md`](auditoria_cuenta_2026-12-07.md) y su prototipo es la muestra 22
(`laboratorio/muestras/22-cuenta-150/`). En corto: la barra de 200 mide 6 px y se ve vacía; el 150 queda en una cartela chica
lejos de las barras; el cuervo tapa `SEGÚN ULLOA` en 0:53; 9 piezas en pantalla. La propuesta: 150 montoncitos de un año de
paga contra uno, que se cuentan en la pausa de 1,4 s. El patrón es el mismo que en la ESC 9: **datos honestos codificados en una
forma que el ojo no puede comparar**, y la comparación delegada al texto.

## Estado de la integración (2026-12-08)

Karma aprobó la propuesta y pidió integrarla. Quedó en el episodio con la capa nueva `varas` de la Mesa
(`src/components/graficos/DosVaras.tsx`) y el bloque de la ESC 9 en `animatic_escenas.py`. Comparación con los cuadros reales:
[`integracion_s09_antes_ahora.jpg`](integracion_s09_antes_ahora.jpg).

| Hoja | Qué se hizo |
|---|---|
| 1 · La constante cambia | Lo desviado es una columna fija (x = 820, 170 px de ancho); al entrar el PBI se aprieta la regla (de 125 a 14,2 px por millón) y sus números pasan de 1, 2, 3 a 10, 20, 30, 40 |
| 2 · Áreas | Columnas de largo sobre una base común; el gasto en diez partes y sus rayas punteadas sobre lo desviado hasta «casi 6»; el PBI se arma con la plata × 10; la columna roja se copia 24 veces por el PBI |
| 3 · El 59 % en el cuadrado equivocado | Las dos lecturas de lo desviado, en paralelo en el tercio derecho: `CONTRA EL GASTO: 59 %` / `CASI 6 DE CADA 10` y `CONTRA EL PBI: 4 %` / `4 DE CADA 100`, y debajo `LOS MISMOS 2 MILLONES, DOS VARAS DE MEDIR` |
| 4 · El principio | Los cuatro pisos entran cada uno con su palabra. La regla y la base aparecen con «Tomemos una sola década» y la columna roja sube con «dos millones». Los pisos **no** se dibujaron como bloques que arman la columna: el cuadro 1.2 no da su reparto por década |
| 5 · Sin raya del 50 % | Raya punteada en el 50 %, con su leyenda (`RAYA: LA MITAD`) |
| 6 · Texto que repite la voz | La tira del corcho dice `LA CUENTA DE QUIROZ · CUADRO 1.2`; sin la cartela «¿MUCHO O POCO?»; las siluetas dicen `CADA FIGURA, 500` |
| 7 · Pulido | Rótulos de una línea, sin palabras huérfanas; el arca y la pila quedan como remate de su columna (la identidad que la muestra 23 había perdido) |

**Arreglos que salieron al integrarla.**
- En las barras por década, el tope de carteles y la regla de un solo acento **apagaban justo el 59 % y el 55 %** de las décadas de
  Ulloa (ya pasaba antes de esta integración). Los porcentajes pasaron a nota y el % del PBI a ocre: ya no se apaga ninguno.
- La raya del 50 % primero fue una `caja`: el motor la tomó por objeto y subió los rótulos del 43 % y el 41 % por encima de la
  mitad, lo que engañaba. Ahora es una línea de dibujo.
- La música no se reconstruyó: `musica_construir.py` necesita los WAV originales de Suno, que no están en R2. La voz de la ESC 9
  no cambió, así que la música vigente sigue sirviendo.
- Al subir V_CUENTA a R2 se pisaron por error seis aplanadas de la otra sesión con copias viejas; se regeneraron (idénticas byte
  por byte a las suyas) y se volvieron a subir el mismo día.

**Comprobado:** `npm run validar` sin errores, `tsc` y `npm run reglas` limpios, `composicion_comprueba.py` sin avisos de alineación
en lo nuevo, cuadros mirados uno por uno. **Sin render completo** (CLAUDE §14) y **sin revisión de Gerson** todavía.

## Ronda de Karma (2026-12-08): cinco correcciones

1. **17:51–17:57, pantalla casi vacía.** Los cuatro pisos y la cautela se quedan hasta «lo desviado sumó», y el gráfico entra en ese mismo momento. No quedan huecos de más de 1 s (el único es el cambio de hoja hacia las décadas).
2. **18:54, demasiado texto.** Se sacaron los «contra…» y el «CADA RAYA». Los rótulos de las columnas (GASTO, DESVIADO, PBI) los dibuja ahora `DosVaras` bajo la base, como los números de un eje, y el texto encendido queda en cuatro piezas o menos.
3. **18:33–18:36, el PBI no estaba.** La columna del PBI entra con el cambio de vara (segunda + 0,8 s). Primero se lee «PBI: LO PRODUCIDO» y después «PBI · 48».
4. **Siluetas (18:03–18:12).** Van a 34 px, en tres renglones, y se quedan hasta 1 s después de que entra el gasto.
5. **Cierre en el corcho.** La tira RESUMEN9 baja 40 px (YC + 460). *Corrección:* en el commit 05c7b98 decía que quedaba alineada al borde izquierdo de la foto, y no era así: medida en pantalla, caía 128 px más a la derecha (716 contra 588). Lo arregla la pasada de alineación de abajo.

`composicion_comprueba --solo s09 --todo` todavía avisa en 11–26 s (los pisos, que son una lista agrupada) y en 106–110 s («casi alineadas» en el corcho, 214 vs 240), que son de antes. V_CUENTA se volvió a aplanar y salió idéntica a la de R2, así que no se subió nada.

## Alineación visual de la ESC 9 (skill `alineacion-visual`, 2026-12-08)

Pedido de Karma, a través de la sesión principal. La auditoría anterior decía «sin avisos de alineación», pero eso valía para la muestra del laboratorio, no para el episodio integrado. Aquí está el episodio, medido en pantalla con `composicion_comprueba.py --solo s09 --todo` y comprobado en cuadros con la rejilla encima.

| Relación que debe leerse | Referencia | Rasgo que coincide | Qué fallaba | Corrección |
|---|---|---|---|---|
| El resumen es el pie de la foto | La foto V_CUENTA (objeto clave) | El borde izquierdo | La tira caía 128 px a la derecha de la foto y su borde derecho quedaba a 13 px del de la foto (1737 contra 1750) | dx de 251 a 131: la foto y la tira empiezan en x 650 y entre las dos quedan 29 px de aire (817 → 846). La tira es más ancha que la foto (1101 contra 818 px): se igualan los bordes de inicio, no los dos |
| El título nombra el gráfico de las décadas | El eje del bloque de barras (960) | El centro | La cartela se ajustaba al texto y su borde derecho quedaba a 14 px del rótulo 1800-09 (1480 contra 1466) | El título queda centrado y su placa se vuelve una banda de 1540 px (de 190 a 1730), con 54 px de vuelo sobre los rótulos de los extremos. Ajustada a las barras (275 → 1645), quedaba a 31 px del rótulo 1750-59, y los rótulos, uno cada 210 px, no dejan otro sitio limpio |
| La tira de la fuente es el encabezado del corcho | El riel | El borde de arriba | Su borde de arriba quedaba a 28 px del de la foto (229 contra 201) | Sube 26 px. Con el nuevo encuadre, la foto baja a y 309 y la tira se queda en y 199, debajo del riel, así que ya no hay un «casi» |
| Los porcentajes, cada uno sobre su barra | El tope de cada barra (el dato) | La altura | «Casi» en y entre 59 % y 55 % (280 contra 304) y entre 43 % y 38 % (376 contra 406) | **Se dejan así.** Cada rótulo sigue a su dato: igualarlos mentiría sobre la altura de las barras |
| Los cuatro pisos son una sola lista | Su título y la región común | El eje 960 | 6 piezas con texto a la vez a los 11–26 s (el título, I–IV y la cautela) | **Se declaran.** Es una lista numerada bajo su título, que entra piso por piso con la voz, más la cautela del autor, que es obligatoria (§1.1·2). Juntarla en una sola pieza haría que los pisos volvieran a entrar todos de golpe |
| El gráfico de las décadas es una sola pieza | El gráfico | La base común | 16 piezas con texto | **Se declara.** Son rótulos de datos de un mismo gráfico (lo aceptó la sesión principal) |

**Lo que no se pudo:** la tira CUENTA no cae en ninguna línea de la rejilla durante el cierre (106–110 s). El motor la pone en x 169, a 9 px fuera de la banda del margen (96 ± 64), y en y 199, debajo del riel. Probé dx de −470 a −620, un ancho de 470 y la letra a 26: el encuadre del corcho se rehace con cada cambio y la tira vuelve a x 169, o la foto y el resumen pierden su alineación. Lo dejo declarado. Arreglarlo es cosa del motor (el margen del corcho), no de esta escena.

**V_CUENTA** cambió porque la banda del título de las décadas forma parte de la foto. Se volvió a aplanar (sha e4cbeee5…) y se subió sola a R2, con curl PUT. La copia bajada de R2 tiene la misma huella. En el manifiesto solo cambió esa entrada.

### Avisos antes (eed1c38, la integración) y después

| Aviso | Antes | Después |
|---|---|---|
| Piezas con texto encendidas, 1106–1140 (el bloque de las dos varas) | 11 | **ya no aparece** (≤ 4) |
| Piezas a la vista, 1119–1140 | 11 | **ya no aparece** |
| Piezas encendidas, lista de los pisos | 6 (1061–1069) | 6 (1061–1076, porque los pisos se quedan hasta que entra la regla): declarado |
| Piezas, gráfico de las décadas, 1141–1154 | 16 | 16: declarado (un gráfico) |
| «Casi», décadas | 7 grupos (con título contra 1800-09) | 6 grupos, todos entre rótulos de porcentaje: declarados (siguen al dato) |
| «Casi», cierre | 2 (borde derecho de la foto contra el del resumen; borde de arriba de la foto contra el de CUENTA) | **0** |
| Piezas sin línea de la rejilla | 1 (CUENTA) | 1 (CUENTA): declarado arriba |
| Conteo de corridas | activas 3 · visibles 2 · huérfanas 1 · casi 2 | activas 2 · visibles 1 · huérfanas 1 · casi 1 |
