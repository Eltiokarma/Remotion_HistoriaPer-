# Notas del Escribano · V1b · auditoría conjunta de la fusión (Ep. 3 fusionado) · 2026-12-12

**Silla:** Escribano. Hice el barrido final del guion congelado (`../../../guion-fusion-v1.md`, commit `e2130552`): las 69 líneas de
voz de las 15 escenas y los rótulos de las tablas **Piezas y anclas**, antes de grabar.
**Leí:** `encargo.md`; mis dos pasadas de V0b (`../V0b-episodio/escribano.md` y `escribano-fe.md`, con su §11); las decisiones de
V0b y V1; la biblia (registro de hechos, términos fijos y decisiones); `../V1-episodio/pantalla.md` §5–6; `fuentes.md` de este video
y de `004-el-lavado`; `narracion.json`; `historia/CLAUDE.md` §13 y `NIVEL_EP1.md` (A2, A3 y la parte C). Para cotejar, usé el texto
de Quiroz por página (`historia/bibliografia/quiroz-2013-texto/Texto_extraido_por_pagina.txt`, con los guiones de corte de línea
unidos).

**Skills cargados con la herramienta Skill:**
- `escribidor-escribano`, §1 «El enemigo: escribir por defecto»: «Y ninguno es el peor error posible: un texto bien escrito con un
  dato falso es peor que un texto torpe con datos ciertos.»
- `redaccion-y-edicion-periodistica`, «Instrucciones para Claude (obligatorias)», punto 4: «Si la información no está verificada,
  **califícala explícitamente** y sugiere cómo verificarla.»

**Cómo se lee.** Q = Quiroz 2013; n. = nota. Gravedad del Escribano: **Alta** (enseña algo falso), **Media** (impreciso, o un
referente o un ancla que obliga a releer o a rehacer), **Baja** (estilo o mejora). Prioridad del encargo: verdad > emoción > historia
> ritmo > imagen > adorno. **Medido** quiere decir que lo conté con un script sobre el guion o lo busqué en Q; **observado**, que lo
leí y lo juzgué; **sin ver**, que no lo pude comprobar.

---

## 0. La respuesta a la puerta, desde esta silla

**El texto de voz está listo para grabar.** Desde mi fe del 2026-12-11 (`escribano-fe.md` §11), la voz solo cambió en las dos
frases de s09 que yo mismo propuse, y quedaron con mi texto exacto (lo comprobé con el diff `00afabb6..4fc31b07`). Los cinco actos
tienen fe: **0 altas y 0 medias en la voz**. En este barrido encontré **5 bajas de voz** (V2–V6), que no bloquean nada. Conviene decidirlas
ahora porque cambiarlas antes de grabar no cuesta nada; si salen, no obligan a regrabar.

**Una sola cosa de la voz pide una prueba antes de las tomas de s08 y s14:** cómo dice el clon «Joseph Hegan» (está anotado como
`[VERIFICAR]` en `004-el-lavado/fuentes.md`). No es un dato dudoso: es pronunciación. Basta una prueba de una frase (§3). De paso,
conviene oír también «Dreyfus» en s15.

**Lo que no es de la voz y sigue abierto** (no bloquea la grabación, sí el render final): cuatro anclas de la tabla que ya no
coinciden con la voz; dos rótulos que afirman más que el libro (`SIN PENA REGISTRADA` y `NO SE SUMAN`), y el `fuentes.md` de este
video, que todavía no tiene la fusión (los datos de los actos III–V solo están en `004-el-lavado/fuentes.md`). Hay además un paso
previo que no es de mi silla: `narracion.json` sigue siendo el de la v6 (ocho escenas, sin Hegan) y hay que rehacerlo desde el VO de
la fusión antes de pedir las tomas (NIVEL_EP1 A3).

---

## 1. Notas

### 1.1 Voz

| # | Lugar | Qué pasa | Qué propongo | Afecta a | Prioridad | ¿Bloquea? | Medido |
|---|---|---|---|---|---|---|---|
| V1 | s08 l. 373 («Joseph Hegan»); s14 l. 558 («Hegan») | El clon en español puede leer «Josef Égan» o «Jósep Jegan»: si sale mal en s08, en s14 no se reconoce que es la misma persona, que es justo lo que la frase quiere que se oiga («probablemente el mismo») | Una prueba de una frase con la toma B («El Estado contrató con Joseph Hegan dos millones en vales…»). Si no sale bien, en el texto que se le manda a ElevenLabs (`narracion.json`, no en el guion) se escribe la forma fonética que decida Dirección. Mi propuesta: «Yósef Jígan», que es la lectura inglesa (Q, p. 180: «el contratista Joseph Hegan», comerciante inglés según `004-el-lavado/fuentes.md`). La lectura inglesa de «Hegan» la doy de memoria: **por confirmar** | Sonido, Constructor | historia | **Sí, solo las tomas de s08 y s14**, hasta la prueba (`004-el-lavado/fuentes.md`, «[VERIFICAR] nuevos de la v2»: «la pronunciación de "Joseph" en ElevenLabs») | sin ver (no oí ninguna toma) |
| V2 | s02 l. 137, s05 l. 259, s11 l. 468 | Tres frases abren con el año en letras y siguen sin coma: «En mil ochocientos cincuenta y uno asumió…», «En enero de mil ochocientos cincuenta y dos le escribió…», «En mil ochocientos cincuenta y cinco cayó Echenique…». Las otras nueve que abren con fecha llevan coma. Para el clon, la coma cierra la cifra antes del verbo; sin ella, «…cincuenta y cinco cayó» se dice de corrido | Coma tras el año en las tres: «En mil ochocientos cincuenta y uno, asumió la presidencia…»; «En enero de mil ochocientos cincuenta y dos, le escribió…»; «En mil ochocientos cincuenta y cinco, cayó Echenique…». La norma la recomienda tras un complemento largo antepuesto; es de criterio, no falta | Texto | ritmo | No | medido (búsqueda de «En [fecha]» al inicio de frase) |
| V3 | s12 l. 502 | «Algunos antiguos dueños **contaron** a personas que ya habían muerto»: al oído, «contar a alguien» se puede entender un instante como «contarle a alguien». Además, «se pagaron», «se pagaban» y «pagaban» van en tres frases seguidas | «Algunos antiguos dueños **incluyeron** a personas que ya habían muerto, o inflaron las cifras.» Es el verbo de Q, p. 182 («Algunos antiguos dueños incluyeron esclavos muertos o inflaron artificialmente la cantidad»), y no vuelve la palabra «lista» que la tercera nota sacó. Opcional, para cortar la serie de «pag-»: «hacia mil ochocientos sesenta, ya se **cobraban** casi por su suma escrita» (Q, p. 182: «se amortizaban casi a la par»; amortizar a la par es pagarle al que tiene el vale casi su suma escrita) | Texto | verdad (que se entienda) | No | medido (Q, p. 182) |
| V4 | s06 l. 300 | «**En su tiempo** había una palabra…»: el «su» es de la red, pero en un episodio donde Quiroz es sujeto 23 veces, se puede oír «en tiempos de Quiroz» | «**En esa época** había una palabra para señalar a los vinculados con la corrupción o el robo político.» Q, p. 174: «un término usado extensamente en ese entonces» | Texto | historia | No | observado |
| V5 | s05 l. 256 | «favores» dos veces seguidas: «…el único expediente con favores. Unas cartas muestran a uno de los que pedían favores» | «Unas cartas muestran a uno de los que **los** pedían: el mariscal Antonio Gutiérrez de la Fuente.» | Texto | adorno | No | observado |
| V6 | s10 l. 433 | «…a Elías, que al salir encabezó una revolución…»: el inciso va sin comas, y el clon lo dice de corrido | «…a Elías, que, al salir, encabezó una revolución contra Echenique.» | Texto | ritmo | No | observado |
| V7 | `narracion.json` | Es el de la v6: plataforma Higgsfield, frases `s00`–`s07`, sin «Hegan» (0 apariciones). Si se graba desde ahí, se graba otro guion | Rehacerlo desde el bloque **VO** de `guion-fusion-v1.md` (15 escenas, con las etiquetas y las pausas) y rehacer `tiempos.json` desde sus pausas (NIVEL_EP1 A3), antes de pedir las tomas. Después, cotejar cada toma contra el guion (CLAUDE §1.1·1) | Constructor, Sonido | verdad | **Sí, toda la grabación**, hasta rehacerlo; no es un problema del texto | medido |

**Lo que miré y se queda como está** (observado):
- **«Para Quiroz» justo después de «En el libro de Quiroz»** (s15 l. 599): se repite el nombre, pero la segunda atribuye un juicio
  del autor (p. 43), y la atribución pesa más que el estilo. Se queda.
- **«Gran Bretaña» y «ingleses»** (s14 l. 561): Q usa las dos («Gran Bretaña, Stephen Henry Sulivan»; «barcos de guerra ingleses y
  franceses», p. 184). Se queda.
- **«reclamos irregulares o ilegales» (s01) y «expedientes irregulares o ilegales» (s13)**, para el mismo hallazgo: fue una decisión
  de la cuarta nota (en s01 todavía no se presentó «expediente»). En s13 vale la palabra de Q y del rótulo `141 EXPEDIENTES`. Se
  queda.
- **Frases cortas de remate** («Pero alguien habló.», «Aun así, se investigó.», «Hasta que llegó el guano.»): el mínimo de 10
  palabras del skill es para textos de la app, no para una voz. El tope del canal es de 25 palabras, y ninguna frase lo pasa (la
  más larga, s02 l. 113, tiene 25; medido).

### 1.2 Rótulos y anclas de la tabla de piezas

| # | Lugar | Qué pasa | Qué propongo | Afecta a | Prioridad | ¿Bloquea? | Medido |
|---|---|---|---|---|---|---|---|
| R1 | s09 l. 414; s11 l. 482; s12 l. 515; s15 l. 617 (columna «Al oír») | Cuatro anclas ya no están en la voz: «comprometía su crédito afuera», «publicó su defensa», «casi por su valor escrito» y «ninguna condena». Si el beat se ancla a una palabra que la toma no dice, la pieza no entra o entra donde no debe | Cambiar el ancla por lo que dice la voz: «comprometía su crédito público en Londres»; «Echenique defendió la consolidación»; «casi por su suma escrita»; «nadie de esta historia aparece condenado» | Texto, Constructor | imagen | No la voz; sí el animatic | medido (script: cada «…» de la columna buscado en el VO de su escena; las demás anclas coinciden) |
| R2 | s15 l. 617 | El sello `SIN PENA REGISTRADA` (acta de Mendiburu) dice lo mismo que la frase de voz que la ronda 2 marcó como Media y que se corrigió: que no hay registro, cuando lo verificado es que **el libro** no cuenta una condena | `CONDENA: NO CONSTA EN EL LIBRO`, la forma de las actas que fija NIVEL_EP1 A4. Si el sello tiene que ser corto: `NO CONSTA CONDENA` | Pantalla, Imagen | verdad | No la voz; sí el render final | observado (Q, pp. 183–185; NIVEL_EP1 A4) |
| R3 | s06 l. 317 | `MÁS DEL 30 % · POR COMISIONES ILEGALES · MISMA BASE · NO SE SUMAN`: Q, p. 172 da el 16 % «directamente» y «más del 30 por ciento… indirectamente… a través de comisiones ilegales», pero **no dice que no se sumen** | Sale, como ya pidieron el arbitraje visual del 2026-12-04 (`REG30`: «retirar») y Pantalla V1 §3. Mi razón es otra y se suma a esas: el rótulo afirma algo que el libro no dice | Pantalla | verdad | No la voz; sí el render final | medido (Q, p. 172) |
| R4 | s12 l. 515 | `1860–1861 · SE AMORTIZABAN «CASI A LA PAR» (Q, P. 182)`: la voz dice «suma escrita», y Dirección decidió en V1 que se escribe igual que la voz | `1860–1861 · CASI POR SU SUMA ESCRITA · Q, P. 182`, sin comillas, porque no es cita textual. En s08 l. 379, `BONOS «CASI A LA PAR» · Q, N. 143` puede quedarse porque es cita y va atribuida, pero es la única vez que en pantalla aparece «a la par» y en la voz no: si cabe, `BONOS ≈ SU SUMA ESCRITA` | Pantalla | historia (un término, una forma) | No | medido |
| R5 | s14 l. 577 | `PETICIÓN DE LOS TENEDORES · 29 DE ENERO DE 1857`: la biblia pide no usar «tenedores» sin presentarlo, y la voz dice «los que tenían vales y bonos». Pantalla V1 ya cambió la otra tira (`LOS QUE TENÍAN VALES: COMO UN BILLETE`); esta quedó | `PETICIÓN · 29 DE ENERO DE 1857` (la voz ya dice de quiénes). La cita del documento, `«TENEDORES DE BONOS DE LA DEUDA TRASLADADA»`, puede ir solo si va entre comillas y con `Q, N. 150` | Pantalla | historia | No | medido (Q, p. 184, n. 150) |
| R6 | s15 l. 621 | Pantalla V1 §5 sacó `RATIFICADO EN LIMA EL 17 DE AGOSTO` a la espera de mi cotejo | **Conforme.** Q, p. 208: «Según el contrato público final, ratificado en Lima el 17 de agosto de 1869». Puede volver a la ficha | Pantalla | verdad | No | medido |
| R7 | s12 l. 513 | `DOMINGO ELÍAS · 370 · 111 000 PESOS EN VALES`: si el renglón se ve solo (encierro rojo, 34 px), el 370 queda sin unidad | `DOMINGO ELÍAS · 370 PERSONAS · 111 000 PESOS EN VALES`. Q, p. 182: «111.000 pesos en vales por 370 esclavos». La cuenta cuadra: 111 000 ÷ 370 = 300, los 300 pesos por persona de la voz | Pantalla | verdad | No | medido |
| R8 | Cabecera del guion (l. 5) y «Lo que la biblia pedía…», último punto (l. 743) | El guion todavía dice «sin fe del Escribano» y que lo nuevo «no pasó por su cotejo». El cotejo está en `escribano-fe.md` §11 y la decisión de V0b dice «Fe en los cinco actos» | Al descongelar: «con fe del Escribano en los cinco actos (`escribano-fe.md` §11)» | Texto | historia | No | medido |
| R9 | Biblia, «Registro de hechos» y «Términos fijos» | (a) «varias docenas» sigue con «[cotejo] abierto», y es conforme: Q, p. 174, «La red de corrupción… conectó a varias docenas de personas», casi igual a la voz de s06. (b) «Términos fijos» dice «canje (en voz: "cambio")», y desde la tercera nota la voz dice «canje». (c) «cuasimonopólico» sigue con «[VERIFICAR] página impresa», y está resuelta: Q, p. 207 | Que Dirección cierre las tres marcas en la biblia | Dirección | historia | No | medido |

**Otros rótulos que revisé y están bien** (medido contra Q): `1,58 VECES 600 000 · 1,90 VECES 500 000` (948 500 ÷ 600 000 = 1,581;
÷ 500 000 = 1,897); `≈ 2,8 MILLONES EN EFECTIVO + 5,2 MILLONES EN VALES = CASI 8 MILLONES` (Q, p. 182: «aproximadamente 2,8
millones… por un total de casi ocho millones»); `ALBERT HUET · FRANCIA` y `STEPHEN HENRY SULIVAN · GRAN BRETAÑA` (p. 184);
`EL COMERCIO · 12 Y 16 DE AGOSTO DE 1853` (nn. 112 y 114); `LIMA · 10 DE SEPTIEMBRE DE 1852` (n. 139); `LIMA · 7 DE ENERO DE 1852`
y `3 DE JUNIO DE 1852` (n. 121); `LA FUENTE · 82 500 PESOS EN VALES` (n. 121); `JOSEPH HEGAN · CONTRATISTA · AGOSTO DE 1852` y
`CON ESE NEGOCIO FINANCIÓ EL FERROCARRIL TACNA–ARICA` (p. 180); `PARÍS · 5 DE JULIO DE 1869` (p. 207); `CON TRABAJADORES CHINOS
ENDEUDADOS, PERSONAS ESCLAVIZADAS Y PRESOS` (p. 162: «endeudados culí, esclavos y convictos»; si queda, Pantalla V1 lo saca por
espacio); `LIMA · FEBRERO DE 1855 · JUNTA DE EXAMEN FISCAL` (p. 183, n. 147: *El Peruano*, 7 de febrero de 1855; p. 176, n. 127:
«creada por resolución suprema de febrero de 1855»). Ortotipografía: cifras con espacio de miles, coma decimal, espacio antes de
`%`, rayas de intervalo (`1845–1851`) y mayúsculas con tilde. No encontré faltas.

### 1.3 `fuentes.md`

| # | Lugar | Qué pasa | Qué propongo | Afecta a | Prioridad | ¿Bloquea? | Medido |
|---|---|---|---|---|---|---|---|
| F1 | `003-la-deuda-defraudada/fuentes.md` | **No tiene la fusión.** Termina en el 4 de diciembre (guion v4–v6). Los datos de los actos III–V que vienen del Ep. 4 no están: Hegan (0 apariciones), Uribarren (0), Huet y Sulivan (0), la petición del 29 de enero de 1857 con Richon y Oyague (0), la manumisión (300 pesos, casi 8 millones, 111 000, 370), la tabla rasa (0), la n. 157 (Elías deja el ministerio), la p. 43, Dreyfus con sus accionistas, González y «cuasimonopólico» (0). Están en `004-el-lavado/fuentes.md`, que hoy es historial, y en la línea **Fuente:** de cada escena del guion, con su página | Una sección «Guion de la fusión v1 (2026-12-11)» en `003/fuentes.md`, con una fila por dato de voz y de rótulo (escena, dato, Q y página, cita corta). Se pueden traer las filas de `004/fuentes.md`, pero corrigiendo las frases de voz que cambiaron desde la v3 (allí dice «valor escrito», «tenedores», «primer cambio»). No inventa nada: es copiar y poner al día | Texto (o Dirección, que reparta) | verdad (regla del canal) | **No la grabación**: cada dato de la voz tiene página en el guion y fe del Escribano. **Sí el render final** (CLAUDE §1.1·2: «Todo dato… tiene su fuente en `fuentes.md` del video») | medido (búsqueda por palabra en los dos `fuentes.md`) |
| F2 | Frases de la fusión que no están en ningún `fuentes.md` | «vales nuevos» (s12; Q, p. 181: «compensación en vales de manumisión», desde 1855); «Castilla, el de la ley de consolidación» (s11; p. 169 y p. 170, n. 111); «En el libro de Quiroz, nadie de esta historia aparece condenado» (s15; [INF] sobre pp. 183–185); «con esos y otros contratos de canje» (s09; pp. 172–173, 180); «crédito público en Londres» (s09; p. 181, «crédito externo»); «ratificado en Lima el 17 de agosto» (rótulo de s15; p. 208) | Que entren en la sección de F1 con su página y, donde corresponde, con [INF] | Texto | verdad | No la grabación; sí el render final | medido |

---

## 2. Continuidad de términos (un término clave, una forma)

Conté las apariciones con un script sobre el VO (comentarios y marcas fuera).

| Término | Dónde | Estado |
|---|---|---|
| reclamo · expediente | reclamo 20 veces; expediente 7 (se presenta en s02 l. 128) | Bien. Ver §1.1, «se queda» (s01 y s13) |
| vale · bono · canje | vale 28, bono 14, canje 8 (se presenta en s08; antes, «cambiar» como verbo llano en s07) | Bien. «cambiado de manos» (s14) es otro sentido, y no confunde |
| restaurar | 4 veces (s01, s14 ×2, s15); «restituir», 0 | Bien: un solo verbo, como pidió la cuarta nota |
| crédito público | 3 (s03, s07, s09) | Bien |
| suma escrita | 2 (s08, s12); «valor», 0 | Bien en voz; en pantalla, ver R4 |
| lista de pagos | s01, s10, s12; «lista», 0 en otros sentidos | Bien |
| los que tenían vales y bonos | 2 (s14); «tenedores», 0 en voz | Bien en voz; en pantalla, ver R5 |
| personas esclavizadas · persona liberada · antiguos dueños | 3 · 1 · 3 | Bien |
| especulador · los consolidados · el viejo consolidado | 5 · s06 · s15 | Bien; el eco de s15 ata con s06 |
| deuda interna · deuda externa | se presentan en s02 y s07; s01 dice «la deuda que el Estado reconocía dentro del país», antes de presentarla | Bien |
| intermediario | s01 ×2, s04 | Bien: se oye como la misma persona |
| junta | s01 «una junta del Estado»; s13 «la junta de mil ochocientos cincuenta y cinco»; s14 eco | Bien |
| Quiroz | 23 veces (7 «Según Quiroz», 5 «para Quiroz») | Queda como lo dejó la cuarta nota; ninguna cautela se perdió |

---

## 3. Números y nombres para el clon

**Números** (medido): **0 dígitos en la voz**; todas las cifras y los años van en letras («mil ochocientos cuarenta y nueve»,
«novecientos cuarenta y ocho mil quinientos», «dieciséis de cada cien», «ciento once mil», «cuarenta mil y pico»). Ningún número
queda pegado a otro: «dos millones en vales por dos millones en bonos» se entiende. La única pausa que corta un grupo, «aprobó el
expediente [PAUSA 0,8s] por novecientos…» (s04), es a propósito y cae entre el verbo y su complemento, no dentro de la cifra. Las
tres frases con el año pegado al verbo, en V2.

**Nombres propios** (sin oír ninguna toma de la fusión):

| Nombre | Escena | Riesgo con el clon | Qué hacer |
|---|---|---|---|
| Joseph Hegan | s08, s14 | **Alto**: nombre y apellido ingleses en una voz en español | Prueba de una frase (V1). La grafía del guion no cambia; si hace falta, la forma fonética va solo en el texto para ElevenLabs |
| Dreyfus | s15 (3 veces) | Medio: «Dréifus» es la forma corriente en el Perú; el clon puede decir «Dreifús» | Oírlo en la primera toma de s15; si sale mal, igual que Hegan |
| Murrieta | s07 | Bajo (lectura castellana, «Murriéta») | — |
| Echenique, Mendiburu, Torrico, Juan Crisóstomo, Ignacia Novoa de Arredondo, Antonio Gutiérrez de la Fuente, Nicanor González, Ramón Castilla, José Rufino Echenique | varias | Bajo: palabras castellanas con acento regular («Crisóstomo» es esdrújula y lleva su tilde) | Cotejar la toma con el guion, como siempre |
| Chincha, Pisco, *El Comercio*, Gran Bretaña, Londres, París | varias | Bajo | — |

---

## 4. Citas textuales y cautelas

- **Citas de la voz:** son cuatro y siguen textuales (`escribano-fe.md` §7). Hoy volví a abrir la segunda carta de La Fuente (Q,
  p. 175, n. 121): «Estos 40 mil y pico de pesos me pertenecen a mí exclusivamente como se lo haré ver a U. luego que lo vea». La voz
  corta después de «exclusivamente»; al oído no se nota, y el fragmento no cambia el sentido. **En pantalla**, si la tira de la
  carta muestra la cita, lleva «[…]» al final o termina con la frase completa. Baja, para Pantalla.
- **«Cabecilla de los consolidados»** (s06): con mayúscula, como en el pie de la fig. 3 (p. 159). Bien.
- **Paráfrasis atribuidas sin comillas:** «una especulación muy rentable» (p. 180: «altamente rentable»), «una cínica pretensión»,
  «un lavado», «una ley de tabla rasa», «el viejo consolidado» y «un ministro en quien Echenique confiaba» (p. 174: «confiaba
  excesivamente»). Son fieles a su página.
- **Cautelas:** siguen todas las de `escribano-fe.md` §8: «probablemente» (tres veces), «alrededor de», «aproximadamente», «unos»,
  «casi», «cerca de», «pronto», «según Quiroz» en cada acusación y «Según la estimación de Quiroz». Ninguna se perdió con la quinta
  nota.
- **La fecha de la ley de suspensión, en la voz.** s13 dice «A fines de mil ochocientos cincuenta y seis» y sigue a Q, p. 183
  («Según una ley aprobada el 29 de diciembre de 1856»). s01 dice «Menos de tres meses después», y eso vale con las dos fechas en
  disputa: del 29-12-1856 al 11-3-1857 hay 72 días, y del 2-1-1857 (Ugarte) hay 68. La duda de pantalla no toca la voz.

**Norma que no se oye pero llega a los subtítulos** (salen de la alineación con el texto del guion; Baja, no cambia la toma):
«y a veces de la colonia» (s02 l. 113) debería ir con mayúscula, «la Colonia», si se refiere al periodo histórico (*Ortografía*
2010, periodos históricos; **por verificar en la *Ortografía***). «la guerra de independencia» con minúscula se acepta como
descripción (**por verificar**). *El Comercio* va en cursiva en el guion (s10 l. 430).

---

## 5. Los [VERIFICAR] que siguen abiertos

| # | Qué | Dónde | ¿Voz o pantalla? | ¿Bloquea la grabación? |
|---|---|---|---|---|
| 1 | Pronunciación de «Joseph» (y de «Hegan») en el clon | `004-el-lavado/fuentes.md`, «[VERIFICAR] nuevos de la v2» | **Voz** | **Sí, las tomas de s08 y s14**, hasta la prueba de una frase (§3). Las demás escenas se pueden grabar |
| 2 | Día de la ley de suspensión (Q: 29-12-1856; Ugarte: disposición del 2-1-1857) | rótulos de s01 y s13 (Pantalla V1: `FINES DE 1856 · SE SUSPENDE EL PAGO`) | Pantalla | No (la voz no da el día y vale con las dos fechas, §4) |
| 3 | Años de la guerra civil | rótulo de s11 (Pantalla: `GUERRA CIVIL` sin años y `1855 · CAE ECHENIQUE`) | Pantalla | No |
| 4 | «Cerca del 46 %» (la cuenta del libro no cuadra con sus montos) | s09, solo si entra en pantalla (Pantalla: no entra) | Pantalla | No (la voz dice «cerca de la mitad», atribuido y con «esos y otros contratos») |
| 5 | Licencias: retrato de Mendiburu fuera de EE. UU., etiqueta de EE. UU. del de Elías, copias de la BNP, términos de ChatGPT, Higgsfield y ElevenLabs | `fuentes.md` de los dos videos | Imagen y publicación | No |
| 6 | Revisión nominal del expediente de Novoa por la junta | `003/fuentes.md`, «Comprobaciones que siguen abiertas» | Ninguna: el guion no lo afirma | No |

**Marcas viejas que se pueden cerrar** (medido): la página de Ugarte (p. impresa 124, `004-el-lavado/fuentes.md` l. 295; la marca
sigue en su l. 15 y en la lista «Pendientes [VERIFICAR]», n.º 6); «cuasimonopólico», Q, p. 207; «varias docenas», Q, p. 174 (R9); y la ratificación
del 17 de agosto de 1869, Q, p. 208 (R6).

**En la voz no queda ningún [VERIFICAR] de dato.** El n.º 1 es de pronunciación, y se resuelve con una prueba de una frase.

---

## 6. Checklist de `historia/CLAUDE.md` §13 y NIVEL_EP1, en lo que toca a esta silla

| Punto | Estado | Medido |
|---|---|---|
| Ningún [VERIFICAR] pendiente; `fuentes.md` completo | **No.** Los [VERIFICAR] abiertos son de pantalla o de licencias (§5), y `fuentes.md` no tiene la fusión (F1). Ninguno bloquea la voz | medido |
| Cada concepto se presenta antes de usarse (en la voz) | Sí (`escribano-fe.md` §6; la quinta nota no agregó conceptos) | medido |
| Al menos un detalle específico memorable por sección | Sí: el reclamo de Novoa y las 500 personas (II), «me pertenecen a mí exclusivamente» (II), el vale de mil pesos (III), el renglón de Elías en la lista de pagos (IV) y el hermano de Torrico entre los accionistas de Dreyfus (V) | observado |
| Frases de ≤ 25 palabras (§8) | Sí: la más larga tiene 25 | medido |
| NIVEL_EP1 A2: toda frase nueva de voz pasó por el Escribano | Sí. La quinta nota es mi texto, y lo cambiado desde `escribano-fe.md` §11 son las dos frases de s09 | medido (diff) |
| NIVEL_EP1 A3: `tiempos.json` rehecho desde las pausas del guion antes de las tomas | **No todavía:** `narracion.json` es el de la v6 (V7) | medido |
| NIVEL_EP1 A4: ningún campo de acta vacío; `NO CONSTA EN EL LIBRO` si el libro no lo dice | Falta en `SIN PENA REGISTRADA` (R2) | observado |

---

## 7. Qué verifiqué y qué no

- **Contra Q, hoy, en el texto por página:** pp. 162, 171, 172, 174, 175, 176, 180, 181, 182, 183, 184, 185, 187, 207 y 208, para
  los puntos de este barrido (el 30 %, la n. 121 completa, los 370, el 2,8, Huet y Sulivan, «confiaba», «varias docenas»,
  «incluyeron… muertos», la ley del 29-12-1856, la ratificación y «cuasimonopólico»). Lo demás de la voz tiene fe de V0b y no lo
  reabrí, porque no cambió.
- **Con un script sobre el guion:** palabras por frase, dígitos en la voz, apariciones de cada término y anclas de la columna «Al
  oír» contra el VO de su escena.
- **De memoria, por confirmar:** la lectura inglesa de «Hegan»; que «la Colonia» como periodo lleve mayúscula según la *Ortografía*
  de 2010.
- **No hice:** oír ninguna toma (no hay tomas de la fusión); mirar la tira ni los cuadros (las piezas las juzgan Pantalla e
  Imagen); abrir fuentes fuera de Q (Ugarte, Vizcarra, Bonilla, Méndez, Cancino, Rosenblitt). No edité ningún otro archivo.

**Doy fe de la voz de los cinco actos tal como está** (0 altas, 0 medias). Las cinco bajas de §1.1 (V2–V6) son mejoras que se aplican antes de grabar, y cualquiera que se aplique cambia solo la palabra señalada; las que tocan
palabras (V3, V4 y V5) llevan su página. Para el render final quedan, fuera de la voz, dos medias de pantalla (R2 y R3), la media
de anclas (R1) y `fuentes.md` (F1).

---

## Fe de la nota 6

Cotejo corto antes de grabar, pedido por Dirección. Revisé las 9 marcas `<!-- FE PENDIENTE -->` de `guion-fusion-v1.md` (sección «Cambios de la nota 6», l. 737) y, de pasada, s01 y s13. Las fuentes son Quiroz (`Texto_extraido_por_pagina.txt`; la página del archivo es la impresa) y, para la fecha de los contratos, el registro de `004-el-lavado/fuentes.md`. Todo lo de esta sección es **medido** contra el texto, salvo lo que marco como *observado*.

### Veredicto por marca

| # | Esc. · l. | Frase | Q, página y cita corta | Veredicto |
|---|---|---|---|---|
| 1 | s02 · 131 | «El que movía aquel intermediario no lo cumplió.» | p. 171: «Echenique personalmente le comunicó a Elías que el reclamo de Novoa no había cumplido con el plazo oficial para su aprobación» | **Conforme** en el dato. **Ajustar (Baja, oído):** «El que movía aquel intermediario» puede oírse con «el que» como sujeto («quien movía al intermediario»). Propongo **«El reclamo que movía aquel intermediario no lo cumplió.»** (+1 palabra). Es el verbo de s01, y Quiroz lo cuenta sin ponerlo en duda («Sin embargo, unos cuantos días más tarde…»). La frase es nueva y falta en `fuentes.md` (F2): Q, p. 171 |
| 2 | s09 · 398 | «…y ganaron cuando subió el precio de los vales.» | p. 180: «habían acumulado vales antes de la firma de sus contratos y, en consecuencia, se beneficiaron con el alza repentina en la cotización de la deuda convertida» | **Conforme** como [INF]: la «deuda convertida» son los vales que esas casas cambiaron. **Ajuste opcional (Baja):** «…y ganaron cuando **esos vales** subieron de precio.» Así no parece que subieron todos los vales, y es más fiel a la página |
| 3 | s09 · 401 | «Pero, para Quiroz, el Estado comprometía así su crédito público en Londres. Lo comprometía para pagar una deuda creada en gran parte con deshonestidad en su propia administración.» | p. 181: «Al comprometer el crédito externo peruano para honrar una deuda interna creada en gran parte mediante la deshonestidad administrativa» | **Conforme.** En Quiroz el sujeto es «estas conversiones»; poner «el Estado», que las firmaba, no cambia el juicio, y «para Quiroz» lo atribuye. «En Londres» por «externo» ya tenía fe (§11) |
| 4 | s10 · 430 | «Pero alguien ya había hablado.» | p. 180: Hegan, «contratada antes, en agosto de 1852»; p. 179: Mendiburu fue a Londres «en 1853» con la tarea de «la contratación de la conversión»; p. 171: las cartas de agosto de 1853 ya advierten contra «el escandaloso manejo de la deuda pública interna y su conversión en deuda externa»; n. 112 y n. 114: cartas del 12 y el 16 de agosto de 1853. *Observado* (registro de 004/fuentes, l. 52 y 54, sin abrir V): V, Tabla 1, p. 14 fecha los dos contratos, Uribarren y Montané, en **mayo de 1853** | **No se sostiene.** Las cartas no son anteriores a los canjes: el de Hegan es de un año antes, los de Uribarren y Montané son de tres meses antes (V), y las propias cartas denuncian la conversión, que ya estaba en marcha. «ya había hablado» le hace creer al oyente que Elías avisó antes de los canjes de la ESC 9, y eso es una cronología falsa (**Media**). Vuelve la alternativa de Texto: **«Pero alguien habló.»** (−2 palabras). El retorno «en silencio» → «habló» se conserva. Si se cambia, el ancla «Al oír» de s10 vuelve a «Pero alguien habló» (se deshace R1 en esa fila) |
| 5 | s11 · 471 | «En un libro publicado ese mismo año en Nueva York, Echenique defendió la consolidación…» | n. 117 (p. 173): «*El general Echenique, presidente despojado del Perú, en su vindicación*. Nueva York: s. p. i., 1855»; p. 173: «la cínica pretensión de Echenique según la cual… fueron miles de familias las que se beneficiaron» | **Conforme.** «ese mismo año» apunta a «En mil ochocientos cincuenta y cinco, cayó Echenique», el único año de la escena, dicho dos frases antes; no hay otro año en medio que lo confunda |
| 6 | s12 · 505 | «Y esta vez Elías estaba de los dos lados: entre los que pagaban y entre los que cobraban.» | p. 182: «el ministro de Hacienda Domingo Elías, fue indemnizado con 111.000 pesos en vales»; «Castilla y Elías llevaron a cabo con inusual celeridad este proceso de indemnización… Pagaban así favores políticos» | **Conforme** como [INF] que junta dos afirmaciones de la misma página: Quiroz lo llama ministro en la misma frase en que dice que lo indemnizaron. «Pagaban» es el verbo de Quiroz y el que la voz ya usó en s12 l. 502, así que no se oye como pago de su bolsillo. La primera frase («repetía en otra forma… favores del Estado para un grupo pequeño») sigue a p. 181: «repetía en diversa forma los favores oficiales otorgados a un pequeño grupo privilegiado». Conforme |
| 7 | s14 · 567 | «…porque a los especuladores y funcionarios que se beneficiaron, en los hechos, los absolvía. [SILENCIO 2s]» | p. 185: «Esta ley de "tabla rasa" absolvía, en efecto, a los especuladores y funcionarios que se beneficiaron de los abusos» | **Conforme.** El objeto adelantado lleva su «los» de duplicación y las comas encierran el inciso. Nota de oído, no de fe: «que se beneficiaron, en los hechos,» puede pegarse a «beneficiaron». Que la toma marque la coma; si se pega, se repite la toma, no se reescribe |
| 8 | s15 · 608 | «Con ese contrato y sus socios de París, Dreyfus llegaría a controlar casi como un monopolio el grueso de las finanzas del Perú.» (antes de los accionistas) · «En su libro, lo llama el viejo consolidado.» | p. 207: «Dreyfus logró ejercer un control cuasimonopólico sobre el grueso de las finanzas peruanas»; p. 208: «Dreyfus obtuvo la participación de peruanos con intereses estratégicos en la defensa de la ratificación final»; «el viejo consolidado Nicanor González, por 156.750»; p. 176: «Estos facilitadores incluían al tasador judicial Nicanor González» | **Conforme.** «llegaría» es lo que exige el nuevo orden: el control llegó después de la ratificación (17 de agosto de 1869, p. 208), y el condicional lo dice sin mentir el orden. «lo llama el viejo consolidado» es literal |
| 9 | s15 · 611 | «La cuenta sigue abierta.» | No es un dato: es la figura de cierre, y la sostiene lo que la voz ya atribuye (p. 186: la ley de 1857 «reforzó» la costumbre; p. 208: González, de la consolidación, sigue en el negocio de 1869) | **Conforme** como cierre figurado. No necesita página propia. Riesgo leve: que se oiga «la deuda sigue impaga», pero lo cubren el «¿Cuánto costó…?» de l. 602 y el sello `CONTINÚA`. La regla (a) de Dirección (que no estuviera aprobada la anterior) la comprobó Texto y no es asunto de fe |

### Mirada rápida, sin marca

| Esc. · l. | Frase | Q | Veredicto |
|---|---|---|---|
| s01 · 69 | «…que el reclamo que mueve está fuera de plazo.» | p. 171: «por su intermediación en este negocio»; «no había cumplido con el plazo oficial» | **Conforme.** «mueve» está bien por «gestiona»: es lo que hacía el intermediario, y s10 lo retoma con «movió». No cambia el dato |
| s13 · 531 | «La junta encontró algo más de doce millones… más de la mitad de los veinticuatro.» | n. 147: 12,2 millones, «más de la mitad»; p. 170: la base de 24 millones | **Conforme.** «algo más de doce» corresponde a 12,2 y hace oír bien «más de la mitad» |

### Veredicto final

**La voz tiene fe en los cinco actos y está lista para grabar con un solo cambio obligatorio: en s10, l. 430, «Pero alguien ya había hablado.» vuelve a «Pero alguien habló.»** (Media, acto IV: cronología falsa). Con ese cambio quedan 0 altas y 0 medias en la voz. Sin él, el acto IV no tiene fe.

- Bajas opcionales de esta ronda: n.º 1 (s02, «El reclamo que movía…») y n.º 2 (s09, «esos vales subieron de precio»). No bloquean, y si entran cambian solo esas palabras.
- Siguen vigentes, fuera de esta ronda, los requisitos de grabación de §1.1: la prueba de pronunciación de Hegan (V1, para s08 y s14) y reconstruir `narracion.json` y `tiempos.json` desde este guion (V7; NIVEL_EP1 A3), porque las pausas de la nota 6 cambiaron (s04, s07).
- Para el render, no para la toma: en s10, el ancla «Al oír» debe volver a «Pero alguien habló», y las frases nuevas de la nota 6 deben entrar en `fuentes.md` con su página (s02 → Q, p. 171; s09 → Q, pp. 180–181; s11 → Q, n. 117; s12 → Q, pp. 181–182; s15 → Q, pp. 207–208), junto con F1.
- *Sin ver:* Vizcarra (V) no está en `bibliografia/`, así que la fecha de mayo de 1853 sale del registro de 004/fuentes. El veredicto de s10 no depende de ella: el canje de Hegan (agosto de 1852) y la p. 171 alcanzan.
