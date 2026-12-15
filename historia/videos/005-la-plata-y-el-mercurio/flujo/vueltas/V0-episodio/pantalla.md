# Pantalla · Ep. 1 · segunda parte (1758–1821) · V0 en palabras

<!-- Silla Pantalla · V0 (solo palabras) · 2026-12-15. Skills invocados con la herramienta Skill antes de escribir.
     teoria-del-color, «La idea que ordena todo», hábito 2: «Mide el par real. Un número de contraste resuelve un par de colores concreto (este texto sobre este relleno, esta línea sobre este fondo). No resuelve "la paleta".»
     alineacion-visual, apertura: «el espacio afirma relaciones. Poner dos cosas cerca, en la misma fila o sobre el mismo eje le dice al espectador "esto va junto" o "esto se compara".»
     skill-tipografico, «El criterio en cuatro frases», 2: «Cada decisión responde a una tarea del lector: reconocer de lejos, leer de corrido, encontrar un dato, copiar un código, oír un tono.»
     Si chocan con el canal mandan `videos/COMPOSICION_PANTALLA.md` y `historia/CLAUDE.md` §5 y §10 (choques declarados en §7). -->

**Propone:** Pantalla. **Decide y firma:** Dirección general. Sin commits; solo este archivo. Estimaciones de rótulos: **previstas, no medidas** (el guion v1 aún no existe como cuadros).
**Lee:** `ep1_dos_partes.md`, las dos `direccion.md`, `decision_direccion_general.md`, `COMPOSICION_PANTALLA.md`, `lecciones.md` «Pantalla y carteles» y «Color», `005-…/escenas.json` (`paleta`: fondo, papel, ocre, rojo, verde) y CLAUDE §1.3, §5, §10.

## 1. La paleta del episodio (las dos partes son hermanas)

**Decisión: la primera parte usa exactamente la paleta de la segunda**; no hay variación de colores, la hay de *reparto* (§4 y §5).

| Ficha | Valor | Para qué |
|---|---|---|
| `fondo` (tinta) | `#1c1b19` | fondo del cuadro, negro de G11, cartela de subtítulos |
| `papel` | `#ede4d3` | texto sobre tinta, soporte de actas, sellos y piezas «Vox» |
| `ocre` | `#c2a878` | rótulos, títulos de ficha, «lo que brilla» (dato verificado) |
| `rojo` | `#b3261e` | corrector y culpa; sobre papel (5,18:1) |
| `verde` | `#5e6b4e` | solo fondo plano de la sorpresa del gato (CLAUDE §1.3, C8); no lleva texto fino |
| *extras fijos de la serie* | almagre `#7b2d18` · añil `#3e5c9e` · tinta de sello `#1e1712` · fuente `#6b5332` (papel) / `#cbb488` (cartela) · nivel 3 `#4f3c22` | bandos investigado / denunciante (C4), sellos (P11), referencias (P12) |
| *excepción propuesta 1* | rojo claro de marca `#d4443a`, **solo sobre tinta, solo trazo o barra** (nunca texto) | porque el rojo de la serie sobre tinta da 2,63:1 (par 3 de §2) y una parte gráfica necesita 3:1 |
| *excepción propuesta 2* | rojo apagado de pérdida `#9a5a50` | «apagado» de CLAUDE §1.3; hasta hoy no tenía valor escrito |

**Por qué la misma.** (1) Es una sola investigación en dos entregas: la costura funciona si quien cambia de video no cambia de lenguaje;
`005-…/escenas.json` ya fija la paleta y repintar la primera con otra sería inventar una serie. (2) El rojo solo significa algo si es
escaso (C3); un rojo distinto en cada parte lo diluiría. (3) Cierre y apertura se tocan: la primera termina sin rojo (afinidad en el
cierre) y la segunda abre con tinta, papel y ocre; con la misma paleta la costura no tiene salto de color. **Qué sí varía:** el reparto
del rojo y de lo apagado (la primera mide la escalera y la cuenta; la segunda, a Ulloa y a Amat), y el grado por acto, que es de Imagen.

**Reglas de uso que salen de los números (§2):** (a) el rojo de la serie no es color de texto sobre tinta ni sobre cartela (C2); el rojo
sobre tinta solo en `#d4443a` y solo como trazo, flecha o barra, o bien sobre papel en `#b3261e`; (b) el ocre no se atenúa (par 11: 3,21:1):
una pieza con letra ocre que pasa a «apagada» se vuelve de letra papel al 0,55 (5,01:1) o pasa a otra hoja; (c) papel sobre verde queda a
4,51:1, sin margen: solo texto de 24 px o más; (d) bandos: almagre e investigado, añil y denunciante, siempre con palabra o marco además
del color, porque rojo–almagre da 0,057 en protanopía (§3), y solo con respaldo del libro (C4).

## 2. Pares de contraste calculados (WCAG 2.2, luminancia relativa; calculado el 2026-12-15)

Script: `/tmp/claude-0/s/005567788267/scratchpad/pares.py` (funciones de la skill `teoria-del-color`, sección «Cálculo»). Umbral: texto
normal 4,5:1; texto grande y partes gráficas 3:1. Las atenuadas se calcularon con la mezcla de canales codificados que hace CSS (opacidad),
no en luz lineal, porque eso es lo que se entrega.

| N.º | Par (texto o marca sobre fondo) | Primer color | Segundo color | Tarea | Umbral | Razón WCAG | Veredicto |
|---|---|---|---|---|---|---|---|
| 1 | Texto papel sobre tinta | `#ede4d3` | `#1c1b19` | texto normal | 4,5:1 | **13,64:1** | pasa |
| 2 | Ocre sobre tinta (rótulo, título de ficha) | `#c2a878` | `#1c1b19` | texto normal | 4,5:1 | **7,51:1** | pasa |
| 3 | Rojo sobre tinta (trazo, subrayado, flecha, barra) | `#b3261e` | `#1c1b19` | parte gráfica | 3,0:1 | **2,63:1** | NO PASA (rojo de la serie, sin ajuste) |
| 4 | Rojo claro de marca sobre tinta (excepción propuesta) | `#d4443a` | `#1c1b19` | parte gráfica | 3,0:1 | **3,84:1** | pasa |
| 5 | Rojo sobre papel (tachado, cuadrito de la ficha, IMPUNE) | `#b3261e` | `#ede4d3` | parte gráfica y texto | 4,5:1 | **5,18:1** | pasa |
| 6 | Rojo apagado de pérdida sobre tinta | `#9a5a50` | `#1c1b19` | parte gráfica | 3,0:1 | **3,24:1** | pasa |
| 7 | Rojo apagado de pérdida sobre papel | `#9a5a50` | `#ede4d3` | parte gráfica | 3,0:1 | **4,21:1** | pasa |
| 8 | Verde sobre tinta (marca) | `#5e6b4e` | `#1c1b19` | parte gráfica | 3,0:1 | **3,02:1** | pasa |
| 9 | Papel sobre verde (texto en fondo plano del gato) | `#ede4d3` | `#5e6b4e` | texto normal | 4,5:1 | **4,51:1** | pasa (sin margen: solo ≥ 24 px) |
| 10 | Papel atenuado (opacidad 0,55) sobre tinta | `#8f8a7f` | `#1c1b19` | texto normal | 4,5:1 | **5,01:1** | pasa |
| 11 | Ocre atenuado (opacidad 0,55) sobre tinta | `#77694d` | `#1c1b19` | texto normal | 4,5:1 | **3,21:1** | NO PASA (el ocre no se atenúa) |
| 12 | Tinta de sello sobre papel | `#1e1712` | `#ede4d3` | texto normal | 4,5:1 | **14,02:1** | pasa |
| 13 | Fuente `#6b5332` sobre papel | `#6b5332` | `#ede4d3` | texto (13 px+) | 4,5:1 | **5,72:1** | pasa |
| 14 | Fuente `#cbb488` sobre cartela oscura | `#cbb488` | `#1c1b19` | texto | 4,5:1 | **8,54:1** | pasa |
| 15 | Papel sobre almagre (bando investigado) | `#ede4d3` | `#7b2d18` | texto normal | 4,5:1 | **7,46:1** | pasa |
| 16 | Papel sobre añil (bando denunciante) | `#ede4d3` | `#3e5c9e` | texto normal | 4,5:1 | **5,15:1** | pasa |
| 17 | Subtítulo papel sobre cartela 78 % de tinta, peor caso foto blanca (`#4e4d4c`) | `#ede4d3` | `#4e4d4c` | texto normal | 4,5:1 | **6,68:1** | pasa |

**Lo que dicen.** Falla un par y está dicho: el rojo de la serie sobre tinta (par 3). Se resuelve con el rojo claro (par 4: 3,84:1) o
llevando la marca a una pieza de papel (par 5: 5,18:1). El rojo apagado propuesto pasa sobre las dos bases (pares 6 y 7), así que una
pérdida se lee tanto en el cuadro oscuro como sobre un acta. El ocre atenuado falla (par 11) y por eso no se atenúa. Los subtítulos tienen
margen amplio (par 17). Hipótesis sin probar: que `#d4443a` se lea como «el mismo rojo» de la serie junto al `#b3261e` de las actas;
distan 0,089 en OKLab, a comprobar con las dos piezas lado a lado en V2.

## 3. Daltonismo (OKLab, simulación Machado 2009, severidad 1,0)

| Par | Normal | Protanopía | Deuteranopía | Tritanopía | Lectura |
|---|---|---|---|---|---|
| rojo – verde | 0,191 | 0,108 | 0,064 | 0,221 | en el límite: forma o rótulo obligatorios |
| rojo – ocre | 0,283 | 0,320 | 0,233 | 0,274 | aguanta |
| rojo – almagre | 0,115 | 0,057 | 0,102 | 0,128 | se confunden: forma o rótulo obligatorios |
| almagre – añil | 0,220 | 0,222 | 0,198 | 0,237 | aguanta |
| rojo – rojo apagado | 0,099 | 0,099 | 0,057 | 0,102 | se confunden: forma o rótulo obligatorios |
| ocre – verde | 0,240 | 0,216 | 0,242 | 0,247 | aguanta |
| rojo claro – rojo apagado | 0,109 | 0,031 | 0,081 | 0,132 | se confunden: forma o rótulo obligatorios |

Referencia del cuaderno: por debajo de ~0,06 los pares dieron problemas, desde ~0,12 aguantaron. **Consecuencias:** rojo y verde no se
usan juntos como par de significado (deuteranopía 0,064); rojo y almagre, y rojo y rojo apagado, se distinguen **por forma, no por
color**: lo apagado va además tachado en línea discontinua y sin relleno, el corrector es un trazo recto (subrayado, tachado), la culpa es
una flecha o una barra llena; toda marca roja lleva una palabra en la pieza vecina («TACHADO», el rótulo del dato). Nunca una señal que
exista solo en color (WCAG 1.4.1; regla de Pantalla en `FLUJO_LARGOS`).


## 4. Reparto del rojo, segunda parte (1758–1821)

**Regla:** un solo acento por cuadro (C5); las marcas de una escena se encienden en secuencia. Dirección de parte reserva el **rojo de
culpa para Amat (s08) y para la cuenta (s17)** y el **apagado para Ulloa en s07 y para la mina en s14**; el resto del rojo es corrector.
Tope por escena: 1–2 con intensidad 2–3, 2 con 4, y las dos excepciones reservadas: s08 (3 marcas, en secuencia) y s14 (área apagada).
**El área roja grande solo existe en s17** (las barras del desviado); en s08 es flecha.
**Corrector** = trazo recto que subraya, tacha o señala · **culpa** = flecha o barra hacia el Estado · **pérdida** = `#9a5a50`, sin relleno, línea discontinua.

| Escena | Int. | Corrector (rojo) | Culpa (rojo) | Pérdida (apagado) | Marcas |
|---|---|---|---|---|---|
| s01 Apertura, 1758 | 3 | subraya «30 000 ENTRE 200» | — | — | 1 |
| s02 El país de 1758 | 2 | subraya «LEGALIZADO» (el reparto) | — | — | 1 |
| s03 El gobernador sin cuentas | 3 | subraya «BARRAS DE SANTO» | — | — | 1 |
| s04 La mina rinde | 3 | — (el ocre brilla; sin rojo) | — | — | 0 |
| s05 Presos, visita y juicio | 4 | tacha «PROCESO» donde el juez lo corta | — | — | 1 |
| s06 El precio del puesto | 3 | subraya «10 000 PESOS» | — | — | 1 |
| s07 La última carta y «perdió» | 4 | — | — | Ulloa: marco y filete apagados; medallón sin color; la palabra PERDIÓ va en papel | 1 |
| s08 Amat | 3 | subraya «ADMITIÓ LA VENALIDAD» | **dos**: flecha de los fiadores (100 000) y flecha de las demandas (más de 750 000) hacia el Estado | — | 3 |
| s09 Se va Amat | 3 | subraya «DE LAS MÁS LARGAS» (la residencia) | — | — | 1 |
| s10 El plumazo | 3 | tacha «POTOSÍ» sobre el mapa del Perú | — | el Perú sin Potosí: contorno apagado | 2 |
| s11 Areche contra Guirior | 3 | subraya «COPIA DEL INFORME, 1777» | — | — | 1 |
| s12 Túpac Amaru | 4 | tacha, uno por uno, corregidor, reparto, tributo y mita (el pliego) | — | la plaza del Cuzco | 2 |
| s13 Lo que se abolió y lo que no | 3 | tacha «CORREGIDOR» y subraya «LA MISMA AUTORIDAD DESPÓTICA» en el negro | — | — | 1 |
| s14 La mina se cae | **5** | — | — | **dos**: las columnas sacadas y «UNOS DOSCIENTOS», con marco apagado y quietud | 2 |
| s15 La marcha atrás | 3 | — | — | — | 0 |
| s16 Los últimos virreyes | 3 | subraya «DEPUESTO POR VENAL, 1821» (el rótulo no tapa el nombre, P9) | — | la mina cerrada en 1812 | 2 |
| s17 La cuenta | 4 | subraya «POR LO BAJO» | **las barras del desviado** (área grande) | — | 2 |
| s18 Lo que hereda la república | 2 | — | — | — | 0 |
| **Total** | | **13** | **3** | **6** | **22** |

**Por qué así.** La curva (3 2 3 | 3 4 3 4 | 3 3 | 3 3 4 3 | 5 3 3 | 4 2) tiene su 5 en s14, y ahí el color es *ausencia*: no hay rojo, solo
lo apagado. Eso rima con s07: las dos pérdidas son sin rojo de culpa, porque el libro no culpa a quien perdió. El rojo de culpa se gasta tres
veces en todo el video, las tres en Amat y en la cuenta, para que el espectador lo asocie con «a quién se le cobra». s04 y s15 quedan
sin rojo a propósito: el ocre «que brilla» se queda con la mina que rinde y el cierre del bloque. s18 no lleva rojo: afinidad en el cierre.
**Reglas:** (1) Ulloa es DENUNCIÓ (añil, con la palabra) solo con respaldo del libro; Amat, INVESTIGADO (almagre, con la palabra); el que
hizo las dos cosas lleva marco partido. Ninguno de los dos es rojo. (2) No hay IMPUNE: «SIN PENA REGISTRADA» o «EL LIBRO NO DICE CÓMO
TERMINÓ» van en tinta (P11), y Amat no lleva IMPUNE. (3) Las barras de s17 van sobre cartela de papel o en `#d4443a` sobre tinta.

## 5. Conteo previsto de rótulos en las dos escenas que más cargan

Un «rótulo» es una pieza con texto (ficha, tira, cartel, placa); no cuentan referencias, sellos ni topónimos. Límites: 2 nuevos a la vez, 4
encendidas, 6 visibles, 2–3 tamaños. **Meta: ≤ 8 por minuto.**

### s08 · Amat (≈ 1:55)

| Plano (esquema) | Tiempo | Rótulos nuevos | Encendidas |
|---|---|---|---|
| a · La persona (C: medallón en un punto fuerte, texto en el tercio opuesto; nombre y ficha bajo su eje, P26) | 0:00–0:30 | 2: nombre «AMAT» · ficha «VIRREY · 1761–1776» | 2 |
| b · El acta de tres preguntas (A) | 0:30–1:00 | 1 ficha de tres líneas («¿Qué hizo? ¿Cuánto se llevó? ¿Qué le pasó?»; la tercera: «NO CONSTA EN EL LIBRO», P24) + sello «SIN PENA REGISTRADA» | 3 (nombre, ficha y acta) |
| c · Lo que se le cobró y lo que quedó (B, dos escalones) | 1:00–1:30 | 2: «FIADORES: 100 000 PESOS» · «DEMANDAS: MÁS DE 750 000» | 3 (acta atenuada) |
| d · Lo que admitió y a quién culpó (A) | 1:30–1:55 | 3: «ADMITIÓ LA VENALIDAD» · «CULPÓ A LA ÉLITE CRIOLLA» · la cita de Quiroz «elevó la corrupción a nuevas alturas» en cartela | 4 |

**Previsto: 8 rótulos nuevos y 1 sello en 115 s = 4,2 por minuto.** Máximo simultáneo: 4, en el plano d, cuando nombre y ficha ya pasaron a
otra hoja. Si Dirección general conserva «Salas y la tropa» (cortable, 0:20), se suma 1 rótulo y el plano c pasa a 4 encendidas. El acta se
muestra completa o no se muestra (P24). Se ve el nombre una sola vez (P3).

### s17 · La cuenta (≈ 2:00, segundo pico)

| Pieza | Entrada | Nota |
|---|---|---|
| «LA CUENTA» | 0:00 | título único |
| «CUATRO PARTIDAS, POR LO BAJO» | 0:10 | una línea de recuerdo; el método ya lo explicó la primera parte |
| Barras del desviado: «CINCUENTA · 59 %», «SESENTA · 55 %», «NOVENTA · 28 %», «DIEZ · 41 %» | 0:25–1:00, **una cada 8–10 s** | una sola gráfica con cuatro etiquetas dentro de sus cajas (P6); las cifras de cada barra entran con la voz (P1); la base es solo el gasto (G5) |
| «BAJÓ A LA MITAD · VOLVIÓ A SUBIR» | 1:05 | atenúa el título |
| equivalencias: «≈ 150 TRABAJADORES», «≈ 10 000 TRABAJADORES» con «POR CUENTA NUESTRA» | 1:25 y 1:35, en el respiro | P17: solo en pantalla, nunca en la voz; una cada vez |
| respuesta en cifras (G11, negro, 2–3 s) | 1:50 | no vuelve; subtítulos apagados |

**Previsto: 10 rótulos (la gráfica cuenta como 1 pieza con 4 etiquetas) en 120 s = 5 por minuto; 8 si se cuentan solo piezas.** Máximo
simultáneo: 4, con el título atenuado, la gráfica y su leyenda. Esquema C, barras en el tercio 640–720 (borde izquierdo en 640) y la lectura de
la cifra en el tercio opuesto. Marcas de corrector: una sola, «POR LO BAJO». El recordatorio del método es una línea porque la primera
parte lo explicó (costura de Dirección general).

## 6. Ficha de subtítulos (Pantalla; vale para las dos partes)

Estado: **pendiente de transcripción** (CLAUDE §10: se hacen con whisper.cpp cuando el guion esté cerrado y la voz grabada; no se gasta
voz en V0). Esta ficha fija el aspecto para que Constructor y Sonido la usen.

| Campo | Decisión | Razón |
|---|---|---|
| Familia | Source Sans 3, corte 600, `font-synthesis: none`, `lang="es"` | sin remates ni trazo fino sobre fotos y compresión de video; la skill la da para «rótulo y valor»; la serie ya usa Playfair para cifras y Plex Mono para fuentes, que no se tocan |
| Cuerpo | 40 px a 1080p (piso del canal para lo que se lee: 24; nada bajo 14) | se lee desde el asiento más lejano; cabe en la franja reservada 984–1040 |
| Líneas | **una sola**, 60 caracteres como máximo; si no cabe, se parte en dos cuadros sucesivos | dos líneas de 40 px no caben en 56 px de franja y subirían a la zona de datos (850–984) |
| Posición | centrada sobre x = 960, caja de y = 988 a 1036; esquema A (eje) | respeta la zona segura (nada pasa de 1040) y no choca con los rótulos, que terminan en 984 |
| Color y fondo | `#ede4d3` sobre cartela `#1c1b19` al 78 % | 13,64:1 sobre tinta; 6,68:1 en el peor caso, sobre foto blanca (par 17) |
| Ritmo | ≤ 17 caracteres por segundo, mínimo 1,2 s en pantalla, sin animación palabra por palabra | CLAUDE §10 (formato largo) y P2 |
| Se apagan | en la pregunta y la cita a pantalla completa (G11), en la palabra clave, en los silencios deliberados y bajo carteles de pantalla completa | ya llevan el texto; el subtítulo repetiría la voz sobre la propia pantalla |
| Nombres | `glosario.txt` del episodio como prompt de whisper; revisión a mano antes del render (quechua, aimara, «Castelldosrius», «Huancavelica») | CLAUDE §10 |
| Prueba pendiente | `prueba_visual.py` (miniatura, sello, estrecha) no se corrió: V0 es solo palabras; se corre en V2 con el primer cuadro real | no se declara comprobado lo que solo medí con fórmulas |

**Alineación entre subtítulo y rótulos:** el rótulo de franja inferior sube a que su borde de abajo quede en 980 o menos mientras haya
subtítulo; nunca comparten franja.

## 7. Choques entre las skills y el canal (resueltos aquí; firma de Dirección general)

| Skill dice | El canal dice | Queda |
|---|---|---|
| `alineacion-visual`: párrafos y textos a la izquierda; centrado solo para títulos breves | `COMPOSICION_PANTALLA` §2: texto suelto a la izquierda, centro solo en esquema A o cita | los subtítulos, de una sola línea, van centrados en el eje 960 (esquema A); todo lo demás, a la izquierda |
| `skill-tipografico`: elegir familia por el trabajo | la serie ya fija IM Fell, Playfair Display 600 `lining-nums` y Plex Mono (P13) | mandan las de la serie; Source Sans 3 solo para subtítulos, que la serie aún no tenía |
| `teoria-del-color`: toda parte gráfica a 3:1 | el rojo `#b3261e` es fijo (CLAUDE §5, «no se sale de ahí sin declarar la excepción») | se declara la excepción (rojo claro sobre tinta, apagado de pérdida); si Dirección general no la firma, el rojo sobre tinta solo va con trazo de 8 px o más y acompañado de rótulo, y se asume el 2,63:1 por escrito |
| `alineacion-visual`: retícula de 12 columnas a 1920 | rejilla de tercios de 96/640/960/1280/1824 y ±10 % | manda la rejilla del canal |
