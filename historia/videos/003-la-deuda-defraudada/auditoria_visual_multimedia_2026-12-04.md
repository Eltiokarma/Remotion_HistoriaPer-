# Ep. 3 · auditoría visual del animatic A1 con la voz final — aprendizaje multimedia (Mayer)

Material: 129 cuadros (tNNNN = segundo 6·(NNNN−1)), las 9 hojas de contacto, `escenas.json`, `animatic_escenas.py`, `constructor.json`,
`narracion_tiempos.json` y `guion-v6.md`. Sin editar nada. Objetivo observable que asumo: al terminar, el espectador puede contar la cadena
**reclamo → expediente → vale → especulador → funcionario → «los consolidados»** con sus palabras y decir por qué la deuda interna pasó de 5 a 24 millones.

Inicio de cada escena en el animatic (voz + respiros + cola): s00 0:00 · s01 0:34 · s02 3:05 · s03 4:41 · s04 6:31 · s05 8:28 · s06 9:59 · s07 11:29 (fin 12:54).
Tiempo del cuadro = inicio de escena + `en` de la pieza.

## Veredicto

La cadena está en la voz y **no en la imagen**: cada eslabón es una ficha de texto suelta, sin flechas ni un objeto que viaje de mano en mano, y los dos eslabones que
la explican (el vale y el funcionario) salen tapado el uno y fuera de cuadro el otro; el espectador la entiende por la voz y la pantalla le sirve de glosario. La
sincronía de aparición (contigüidad temporal) es buena por construcción (anclas); lo que falla es dónde cae la cámara, qué más está encendido alrededor y la
densidad de rótulos en s03–s04.

## Rótulos nuevos por minuto (medido)

Cuento rótulos nuevos = fichas, tiras, pies de foto y actas que entran en pantalla (91 en 12:54), sin contar los 22 rótulos del riel.

| Tramo | Rótulos nuevos | Por minuto |
|---|---|---|
| s00 gancho (0:00–0:34) | 10 | ≈ 18 |
| s01 (141 s) | 17 | 7,2 |
| s02 (89 s) | 12 | 8,0 |
| s03 (102 s) | 17 | 10,0 |
| s04 (101 s) | 14 | 8,3 |
| s05 / s06 / s07 | 9 / 9 / 10 | 6,5 / 6,5 / 7,5 |
| Episodio | 91 (+22 del riel) | 7,1 (≈ 9 con riel) |

Mejores ventanas de 60 s: 11 rótulos en 3:16–4:16 (s02, justo donde se explica la cadena) y 11 en 1:55–2:55 (s01); 10 en 0:00–1:00, 6:44, 6:36 y 10:07.
Nombres y cifras nuevos en pantalla (no solo en voz): s03 ≈ 14 en 102 s (8,2/min) y s04 ≈ 15 en 101 s (9/min); el guion los estima en 4,3/min porque solo cuenta la voz.

**Tope propuesto (a decidir por el árbitro): 8 rótulos nuevos por minuto de media, 10 en cualquier ventana de 60 s, y 6 en los 60 s donde se presenta la cadena
(s02 y s05); como mucho 2 nuevos a la vez; y ≤ 6 nombres y cifras nuevos por minuto (la regla ya vigente, CLAUDE.md §8, aplicada a lo que se ve, no solo a lo que se dice).**
Fundamento: a 17 car/s y ≈ 38 caracteres por rótulo, cada uno pide ≈ 2,2 s de lectura; 8/min ocupa ≈ 18 s del minuto (30 %) y 11/min ≈ 25 s (40 %), en el mismo canal visual
donde hay que mirar la relación mientras la voz habla. Es una heurística nuestra, no un dato de Mayer: el apoyo es que el texto además de la voz no mejora (redundancia, 0,10 en 2021),
que el principiante pierde más con material complejo y ritmo marcado por el sistema, y la regla de nombres/cifras del canal. Con ese tope, s03 (10) y la ventana de s02 (11) se recortan; el resto ya cumple.

## Hallazgos

### 1 · ALTA · s02, «cuatro manos» (t0042–t0044, 4:12–4:24) · relación ausente + contigüidad temporal
Qué se ve: `M1`–`M4` son cuatro fichas de texto (VENDE BARATO, COMPRA, MUEVE EL EXPEDIENTE, APRUEBA) en zigzag, pegadas a `LEY2`, `SELLO2` y `MIDAS`, sin flecha ni objeto.
La toma de 60,65 s (escala 1,3, «EJEMPLO, M1, M2») deja `M3` (en 65,3) y `M4` (67,3) **fuera de cuadro**; la cámara llega a las cuatro recién en 74,77 s (escala 0,6) y en t0044 `M4` está en el borde.
La voz dice «un funcionario lo aprobaba» entre 61 y 67 s de escena: se dice sin verse, y aparece cuando ya pasó.
Falla: contigüidad temporal (las partes que hay que relacionar deben estar a la vez; 1,30, 8/8), «relación ausente» (se ven las piezas, no el flujo) y señalización (lo único que une las fichas es un número).
Arreglo en `animatic_escenas.py` (s02): (a) sacar `M1`–`M4` del hueco que comparten con `LEY2`/`MIDAS` y colgarlas en una **fila horizontal** (misma Y) en un tramo libre del corcho (como s04–s07, que cuelgan de Ya…Yd);
(b) cambiar las fichas por **cuatro siluetas** (`SIL5`, la serie `medallon-silueta-*`, marcadas EJEMPLO) con el nombre del papel debajo en una línea (VENDE / COMPRA / MUEVE / APRUEBA);
(c) un solo objeto que viaja con tres `S.fl(..., "contrato"|"flujo", "", ancla)`: la carpeta (`UT+"folio-reclamo.png"` o `vale.png`), de mano en mano, cada paso en su palabra con `desfase=0`;
(d) `S.plano(A("Alguien lo vendía barato") - 0.2, ["M1","M2","M3","M4"], emax=1.0, dura=1.2)` que abarque las cuatro hasta `A("lo aprobaba") + 1.5`, y la mano 4 con el sello `APROBADO` (`S.mod`, igual que `CARP` en s00: es el eco del gancho).
Cuándo no aplicaría: si la fila de siluetas se lee como personas reales; por eso EJEMPLO y siluetas genéricas, no los medallones de Carrión o Albertini.

### 2 · ALTA · s01, el vale (t0024–t0026, 2:18–2:36) · segmentación del eslabón clave + contigüidad espacial
Qué se ve: `VALE` (la imagen del vale, 300 px) queda desplazado por la colisión («VALE se corre +460,+100») y **la pila de vales lo tapa**: el pie «OBLIGACIÓN DEL ESTADO · GANA INTERESES» sale cortado («OBLIGACIÓN D…»).
Es el momento en que la voz lo define («un papel en el que el Estado se comprometía a pagar esa suma, con intereses… se podía vender»). En t0025 (115 s de escena) la cámara está en la foto de Chincha y la pregunta, no en el vale.
Falla: el objeto que luego se compra y se vende (el eslabón de la cadena) se presenta sin poder leerse; contigüidad espacial (la etiqueta y su referente deben verse juntos) y coherencia (la pila y Chincha compiten).
Arreglo: en s01, `VALE` con `z=80` (por encima de `PILA51/52`) o `dx` a una zona libre; `S.plano(A("entregaba un vale") - 0.2, ["VALE","PLAZO"], emax=1.2, dura=1.2)` ya que la toma automática lo pone junto a `PLAZO`; atenuar `PILA51/52` desde ese plano; pie acortado a «GANA INTERESES».
Y en s02, la silueta de la mano 2 (finding 1) lleva ese mismo vale a la vista: así «vale» aparece dos veces en la misma forma, no una vez tapado.

### 3 · ALTA · s02, capitalistas, funcionarios y soborno sin imagen (t0038–t0041, 3:42–4:06) · señalización
Qué se ve: la voz presenta entre 41,8 s y 56,1 s de escena a tres actores nuevos («algunos capitalistas movían los expedientes y cobraban comisiones», «ciertos funcionarios prometían un reconocimiento privilegiado a cambio de una parte», «se falsificaron documentos y firmas, y se sobornó a empleados públicos»). No entra **ninguna** pieza: la última pieza nueva es `SELLO2` (41,2 s) y la siguiente `M1` (62,6 s).
Durante esos 20 s el plano abierto (escala 0,84) enseña `CASAS DEL GUANO` y la cita de Clay (restos de s01, atenuados pero legibles) justo cuando la voz dice «capitalistas» y «funcionarios»: se asocia la palabra con lo que se ve, y no es lo que se quiere decir.
Falla: «funcionario» es el penúltimo eslabón y se introduce sin su imagen; la pantalla ofrece otro referente (señalización engañosa).
Arreglo: no sumar rótulos; reutilizar las siluetas del finding 1 y que **entren aquí, una por frase** (capitalista en «Algunos capitalistas», funcionario en «ciertos funcionarios», con una `S.fl` tipo `favor` entre ambos) y que las manos 3 y 4 sean esas mismas figuras. Resultado neto: −4 fichas M, +0 rótulos, y la cadena ya está presentada cuando llegan las «cuatro manos» (que pasan a ser una repetición con orden, no la primera vez).
Además, `CASAS` y `CITA_C` deben salir del cuadro: `S.quita("CASAS", ...)`/`S.quita("CITA_C", ...)` al empezar s02 (hoy solo se atenúan).

### 4 · ALTA · s05, el cierre de la cadena y «los consolidados» (t0095, t0099–t0102; 9:30–10:06) · integrar lo nuevo con lo ya visto
Qué se ve: «los consolidados» llega solo, a pantalla completa, con su definición («PERSONAS VINCULADAS A LA CORRUPCIÓN O EL ROBO POLÍTICO»), y es lo mejor de la escena como golpe (1 palabra por episodio, §1.3). Pero no se conecta con nadie: no vuelven las manos ni los investigados.
Luego, durante la frase que resume la cadena («los especuladores, con ayuda de capitalistas y funcionarios, consiguieron que el Estado reconociera esos reclamos por sumas muy superiores», 71–80 s de escena) el plano de cierre (emax 0,6, `["PILA52","REG16","GRAB2"]`) enseña un muro de ≈ 60 fichas ilegibles durante ≈ 12 s (t0099–t0102).
Además, **consolidación** (la ley/la operación: `LEY`, `CONSOL`, `CONSOL…`) y **consolidados** (la gente) son dos conceptos casi homónimos y nada en pantalla los separa.
Falla: el término nuevo se presenta como texto, no se integra con las figuras que el espectador ya conoce (organizar/integrar); y la frase-resumen de la cadena no tiene su imagen.
Arreglo: (a) tras `S.plano(A("los consolidados") - 0.2, ["CONSOLID"], ...)`, a los 3 s sumar bajo la tarjeta 3 medallones atenuados de los `investigado` ya fichados (La Fuente, Torrico, Tristán) con `S.mod` (sin rótulo nuevo: ya tienen pie) y `S.quita` al entrar `GRAB2`;
(b) sustituir el plano `emax=0.6` final por uno de `emax=1.0` sobre la fila de siluetas del finding 1 + `PILA52`, que arranque en `A("Y los especuladores") - 0.2` y repita el orden vendedor → comprador → mueve → aprueba;
(c) marcar la homonimia en la tarjeta: `texto="LA GENTE DE LA RED, NO LA LEY"` solo si cabe en una línea; si no, dejar que la voz lo diga y que `CONSOL` (s01) se rotule «CONSOLIDAR = EL TRÁMITE» (no sumar un rótulo, cambiar uno).

### 5 · MEDIA-ALTA · s03 y s04, carga por minuto y cifras que la voz no dice · coherencia + carga cognitiva
s03 ≈ 8,2 nombres/cifras por minuto en pantalla; s04 ≈ 9. Hay cifras y nombres que **solo están en pantalla**: `COMIS` «200 000» (la voz dice «una comisión», sin cifra); `VALES98` con el pie «98 000 · CARRIÓN · ALBERTINI» (la voz dice «otros dos hombres»); `OFIC` «82 500» (la voz dice «cuarenta mil y pico» en la carta de junio, otro número distinto); `PEDIDO_SOLES` «46–65 millones» más `VECES` «1,58 / 1,90» más 948 500 más 180 000 en 60 s.
Falla: coherencia (palabras y cifras que no sirven a la cadena compiten por la memoria de trabajo) y carga extrínseca; para el espectador novato los nombres de Carrión y Albertini son dos nombres nuevos sin función en el resto del video.
Arreglo: `COMIS` fuera (o `texto` sin cifra); quitar «CARRIÓN · ALBERTINI» del pie de `VALES98`; `OFIC` pasar de «82 500» a una línea sin cifra («REGISTRO OFICIAL: ¿LOS DE OTROS?») o dejarla solo en la ficha de investigado; `VECES` conservar (la voz dice una vez y media y casi el doble) y retirar el «cálculo nuestro» al pie a los 4 s. Con esto s03 baja a ≈ 7 nombres/cifras y s04 a ≈ 6,5.

### 6 · MEDIA · s03, el hueco del sello nunca se llena (t0055–t0058, 5:36–5:48) · señalización / continuidad
El guion v6 dice que la cifra «llena el hueco del sello» de `CARP` («SUMA APROBADA: ________», en s00). En el animatic nace una ficha nueva `APR` («APROBADO 948 500 PESOS EN VALES») y `CARP` queda para siempre con el hueco en blanco y atenuada; `VENC` repite palabra por palabra `FUERA` de s00 («FUERA DE PLAZO · EL RECLAMO YA VENCIÓ»).
Falla: se pierde el eco del gancho (el espectador que quedó con «la cifra es un hueco» no ve el hueco llenarse) y se duplica un rótulo (redundancia entre piezas, 2 «FUERA DE PLAZO», 2 «APROBADO»).
Arreglo: `S.plano(A("novecientos cuarenta y ocho mil quinientos") - 0.2, ["CARP"], emax=1.2, peso="solemne")` y que la cifra entre en `CARP` (`S.mod("CARP", "novecientos cuarenta y ocho mil quinientos", texto=[...])` si `mod` admite `texto`; si no, redefinir `CARP` en s00 con un campo que `mod` sí cambie); retirar `APR` y `VENC` (el sello y el rótulo ya existen). Eso resta 2 rótulos en el minuto más cargado.

### 7 · MEDIA · cierres de sección ilegibles (t0045–t0047, 4:30–4:42; t0099–t0102; t0058-ish s03) · «una imagen que junta lo dicho»
Los planos de cierre con `emax` 0,6–0,9 muestran el corcho entero (40–60 fichas, solo los retratos se leen) durante ≈ 12 s por sección. La orden de `escenas.json` es «el corcho con la ley, sus dos huecos y la palabra» pero las cuatro piezas están separadas por las colisiones (s02 tiene ≈ 14 piezas corridas: «chocaba con T51/V_CHINCHA/MIDAS/CASAS»), así que el motor las abarca abriendo la cámara.
Causa: s01–s03 cuelgan sobre las filas Y2/Y3/Y4 ya ocupadas por s00; s04–s07 cuelgan de zonas nuevas y por eso se leen (t0109–t0128 son los cuadros más claros del episodio).
Arreglo: s02 en su propia banda (Y nuevo, como `Ya…Yd` de s04, a la derecha del hueco de s01) para que el plano de cierre quede a `emax≥1.0`; y en los cierres de s02/s05/s03 usar `ids` de 3–4 piezas contiguas y atenuar el resto (la presión de 5 piezas encendidas ya existe; en la vista abierta todas parecen encendidas).

### 8 · MEDIA · s05, la regla de 100 casillas y el «30 %» (t0091–t0094, 9:00–9:12; t0092 = 552 s) · señalización + cifras de a una
`REG16` (la mejor prueba visual del 16 de cada 100) se rinde a escala 0,65 con `tam=22`: ≈ 14 px, 16 casillas sólidas que no se distinguen de las 34 vacías. Al lado cuelga `REG30` («MÁS DEL 30 % · POR COMISIONES ILEGALES · MISMA BASE · NO SE SUMAN») sin que la voz diga nada del 30 %.
Falla: señalización (la cifra clave es la más pequeña de la escena) y regla del canal (dos porcentajes juntos); la nota «no se suman» pide una explicación que la voz no da.
Arreglo: toma 28,53 s → `["REG16"]`, `emax=1.3`, que sea lo único encendido durante «dieciséis de cada cien»; `casillas` en `tam=30` y las 16 con el rojo del corrector (`filete`); `REG30` retrasada al respiro de 2,5 s tras «secuaces» (`en` en `fin_respiro`), sola, y fuera a los 6 s; o a otra escena.

### 9 · MEDIA · s06, «sesenta y cinco de cada cien» (t0112–t0115, 11:12–11:30) · imagen que no muestra la relación
`B100` «GASTO PÚBLICO = 100» y `B65` «65 · COSTO ESTIMADO» son dos tiras de texto sobre un corcho vacío; el guion habla de «barras». `PBI` («≈ 5 % DEL PBI · MISMO COSTO, OTRA BASE») añade una segunda base que la voz nunca dice. Son 24 s con la imagen más pobre del episodio, justo en el dato más fuerte de la sección.
Arreglo: reutilizar el recurso de `REG16` — una barra de casillas `■*65 + □*35` bajo `100`, que se llena casilla a casilla durante «sesenta y cinco de cada cien»; `PBI` sale del cuadro (o solo en el respiro, sin ficha propia) y la nota «MISMO COSTO, OTRA BASE» pasa al pie de `A7`.

### 10 · MEDIA · s07, «≈ 50 %» (t0127, 11:50–11:54) · cifra en pantalla más fuerte que la voz
`MITAD` («≈ 50 % SE VOLVIÓ DEUDA EXTERNA», en 67,6 s) mientras la voz dice «parte de la deuda que se infló en Lima iba a cruzar el mar». La pantalla afirma una proporción que la voz no pronuncia.
Falla: coherencia y rigor (revisar contra Q, p. 172, n. 117 y, si la cifra no está dicha, no mostrarla). Arreglo: `texto="UNA PARTE DE LA DEUDA"` o retirar `MITAD`; el espacio libra al último vale (`VALEFIN`) para quedarse solo, que ya funciona.

### 11 · MEDIA · s01, segmentación y la cita de Clay a escala 0,6 (t0028–t0031, 2:48–3:06)
s01 dura 141 s con 10 conceptos nuevos (reclamo, guano, brazos, deuda interna, ley, expediente, consolidación, vale, Midas, Echenique/Clay) y solo 10 s de respiro; el tramo de Echenique y Clay (111–139 s de voz) abre una causa nueva al final de la escena.
La cita de Clay (`CITA_C`) se lee a escala 0,6 (tomas de 131,3 y 138,3 s): 24 px × 0,6 ≈ 14 px, ilegible mientras la voz la dice.
Arreglo: cortar s01 en dos tomas con respiro de 2 s en «consolidación» (el «entonces» de cierre del bloque papeles/ley), y `S.plano(A("buscaban asegurarse") - 0.2, ["CITA_C","CLAY"], emax=1.2)`; atenuar `CASAS` ya que no se nombra aquí.

### 12 · MEDIA · s02, el especulador entra entre cartas de otra idea (t0037–t0038, 3:36–3:48)
`ESPEC` («ESPECULADOR: COMPRA BARATO PARA COBRAR CARO») cuelga en la fila de `T52`/`CASAS`/`CITA_C` (la colisión lo corrió +400,+180): al aparecer, lo que lo rodea es la deuda de 24 millones y la cita de Clay. El concepto central de la sección se aprende sobre un fondo que habla de otra cosa.
Arreglo: `ESPEC` en la banda nueva de s02 (finding 7) junto a `HUECO1/HUECO2`, y `PLATA` (bolsa de monedas) como `S.fl("ESPEC","PLATA",...)` en «por muy poco». Una flecha, no una ficha más.

### 13 · BAJA · riel superior (t0009–t0011, 0:54–1:06) · legibilidad y redundancia
En el tramo `El antecedente de La Fuente / La deuda y los vales` los dos títulos del riel se pisan («EL ANTECEDENTE DE LA FU|DEUDA Y LOS VALES») y las etiquetas «1851 · 5 MILLONES DE P…», «1852 · APROBADO POR 948 500» salen cortadas. Además repiten palabra por palabra las fichas del corcho (`T51`, `T52`, `FUERA`, `APR`).
Arreglo: ocultar con `rielCuadro.oculto` los títulos de tramo cuando la cámara está a escala > 1,1; y en las escenas con cifra en tira, `barra=None` también en los hitos del gancho (`h-saldo-1851/1852`): la cifra vive una sola vez.

### 14 · BAJA · s04, pie del grabado y cartela (t0080, 8:00)
Al entrar el grabado de «Cándido» (`GAL1`) la voz dice «un grabado de Lima retrató a Torrico…» pero el pie en pantalla es largo (CÁNDIDO · ADEFESIOS · LIMA, 1855 · BNP, 38 caracteres a escala 1,0: ≈ 2,2 s de lectura) y se pisa con la parte baja del cuadro. Arreglo: `pie="LIMA, 1855 · BNP"`, `ref` queda en la bibliografía.

### 15 · BAJA · s00, gancho (t0003–t0005, 0:12–0:30) · coherencia y señalización
Seis rótulos y dos fotos entran en 30 s (≈ 18/min) y el cierre `plano(S.fin-3.4)` de las dos pilas es bueno, pero `RELOJ`, `SACO` (con flecha vacía) y `FOLIO` son tres objetos que la voz no necesita para entender el caso: el reloj acompaña «fuera de plazo» (señal útil), el saco acompaña «con qué pagarla» (señal útil), el folio no tiene función hasta s01.
Arreglo: `FOLIO` solo en el último plano, ya con la regla de s01; ninguna otra cosa que quitar. No tocar la pregunta a 12,4 s (en los primeros 15 s, regla de CLAUDE.md §7).

## Lo que está bien (no romper)

1. **La sincronía de aparición.** Las piezas entran en la palabra que las nombra (anclas + `desfase` de 0 a 0,5 s): contigüidad temporal buena por construcción. En s03 cada cifra y cada persona llega con su frase.
2. **Las bandas limpias de s06 y s07** (t0109–t0128): una zona de corcho vacía por escena, una idea por cuadro, atenuación de lo viejo. Es el modelo a copiar para s02 (finding 7).
3. **La palabra del episodio sola** (t0095, «LOS CONSOLIDADOS» a pantalla completa) y **el último vale solo antes del negro** (t0128–t0129): quieto, sin competencia, con el respiro.
4. **Las actas con `CONTINÚA`** (t0064–t0065, t0097–t0098, t0107): el expediente se completa a la vista, a la velocidad de la voz, y el sello abre la pregunta siguiente.
5. **El grabado de los gallinazos** (t0080–t0085): 30 s de una sola pieza, `RECREACIÓN` bien puesta y el cigarro que llega con la voz; es el único tramo con animación al servicio del contenido (el cambio es el contenido).

## Evidencia y propuesta

- Reportado (Mayer): contigüidad temporal (1,30 → 1,31, 8/8), señalización (0,69, 15/16), coherencia (0,86, 18/19), contigüidad espacial (0,82, 9/9), redundancia (0,10, 8/12).
- Propuesta nuestra, por probar: el tope de 8 rótulos/min (heurística de lectura, no un dato de Mayer); la fila de siluetas con un objeto que viaja como sustituto de las cuatro fichas; que «consolidados» se integre con los investigados.
- Prueba de transferencia para comprobar la mejora con un espectador nuevo: (1) «Un reclamo viejo lo vende alguien por poco; ¿qué dos cosas tienen que pasar después para que el Estado lo reconozca por mucho más?»; (2) «¿Qué diferencia hay entre la consolidación y los consolidados?».
