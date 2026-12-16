# Auditoría de dirección y sonido del guion v1 de los 9 shorts (2026-12-11)

Alcance: `guion-v1.md` contra los skills `direccion-historia` (incluida su lista negra) y `audiovision`, `historia/CLAUDE.md` (§1.3, §3, §4, §6), `DIRECCION_DE_VIDEO.md`, `DIRECCION_EXPEDIENTE.md` (lo que aplica a un short) y `musica/BIBLIOTECA.md`. Se leyó también el motor (`src/shorts/Short.tsx`, `piezas.tsx`, `tipos.ts`, `scripts/shorts_construir.py`) y `sh00-prueba/fuente.json`. Las palabras de las frases con id no se tocan; solo se propone orden, pausas, piezas, sonido y las 3 [NUEVA] (aún sin grabar).
Un agente no oye: todo lo musical es criterio sobre la descripción de la biblioteca, «inferido, no oído»; Gerson decide con el oído.

## Veredicto

**No está listo para construir tal cual; sí lo está tras corregir las 7 gravedades altas (1, 5, 16, 21, 28, 40, 48).** La base es buena: ninguna frase del banco cae en la lista negra (el grep de §7 solo acierta en la palabra «clave» de los encabezados del manuscrito, nunca en la voz), la voz abre casi siempre con un hecho o una persona, hay cautelas dichas en voz («según Ulloa», «según Quiroz», «estimados preliminares») y el rojo se usa casi siempre bien. sh01 y sh02 son los mejores (párrafo completo, pregunta abierta con respuesta tardía, silencio con motivo).
Lo que lo hace sonar a «video genérico hecho por IA» es otra cosa, y es sistemático: (a) cada frase es un plano nuevo con una caja de texto, siempre con la misma pausa de 0,4 s y la voz ocupando 79–89 % del tiempo; (b) casi todo entra por corte duro y los efectos suenan encima de la voz en vez de en sus pausas; (c) tres camas para nueve shorts, dos de ellas de origen sin anotar, y la pista pensada para el Ep. 2 («el mar») sin usar; (d) piezas que el motor no sabe hacer tal como están descritas (Ficha que acumula, Cifra con texto, dos tablas lado a lado). Hay además un fallo de respeto en sh02 (contador sobre una muerte) y una imagen que contradice su pie en sh08.

Gravedad: **Alta** = rompe una regla innegociable, una regla de Gerson o no se puede construir como está; **Media** = se nota y baja la calidad o el rigor; **Baja** = pulido.

## A. Hallazgos transversales (todos los shorts)

| # | Short | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|---|
| 1 | todos (sh01 r4; sh02 r2–5; sh03 r2–3; sh06 r1; sh07 r2–3; sh08 r2–3 y r9; sh09 r2) | El manuscrito dice «ficha igual (se suma la línea)» o «la cifra se queda». En el motor cada fila es un plano con su pieza montada con `t` relativo: al cambiar de plano la ficha **vuelve a teclearse desde cero**. Además `Ficha` no tiene beats: las líneas salen por velocidad de tecleo (16 cps), no cuando la voz las dice (rompe «imagen con su palabra ±0,5 s», §8). | Fundir las filas «igual» en **un solo plano** que cubra todas sus frases (`desde` = inicio de la primera, `hasta` = fin de la última). Añadir a `Ficha` los beats `l0…lN` (igual que `Cadena` con `p0…`) y a `Portada` el beat `acento` (hoy el subrayado rojo arranca a 0,15 s del plano, no en la palabra). Beats = inicio de cada frase de voz. Para «se atenúa 40 %» (sh02 r5) y «la etiqueta pasa a papel» (sh03 r6) añadir props `atenua` / `etiqueta_papel` o dejarlo como plano nuevo con `corte`. | Alta |
| 2 | todos | **Ritmo de pausa de metrónomo.** ≈ 70 % de las pausas son 0,3–0,5 s; los respiros marcados son pocos. Voz sobre tiempo total: sh01 84 %, sh02 79 %, sh03 86 %, sh04 85 %, sh05 87 %, sh06 89 %, sh07 89 %, sh08 86 %, sh09 89 % (el semáforo `ENSENAR` pide ≤ 80 %, meta ~70 %). Cada short es un solo bloque de voz, sin la forma planteo → prueba → sentido → respiro dos veces. | Las tomas son clips sueltos con su `pausa`: se pueden mover sin regrabar. Regla: pausa de continuación (misma idea) 0,25–0,3 s; pausa de párrafo 0,7–1,0 s; respiro tras el dato 1,5–2,0 s. Valores exactos por short en la sección B. Tope de duración 60 s (sh06 queda en ≈ 59,5 s). | Media |
| 3 | sh05–sh09 | Los respiros del dato fuerte son de 1,0–1,2 s: menos que el 1,5–3 s de §8 y de §6. Solo sh01–sh04 tienen un silencio de 1,5–3 s sin música. CLAUDE §6 pide al menos uno por video. | Subir los respiros: sh05 r7 a 1,6 s; sh06 r9 a 1,6 s; sh07 r7 a 1,6 s; sh08 r7 a 1,6 s (con silencio, hallazgo 4); sh09 r7 a 1,6 s. Decisión de Gerson: nueve silencios en nueve shorts se gastan solos; proponemos silencio real (sin música) en sh01, sh02, sh03 y sh08, y declarar `sin-silencio` con motivo («short de 45–57 s; el silencio se reserva a los 4 shorts cuyo dato lo pide; en el resto, respiro de voz sola con música −3 dB») en sh04–sh07 y sh09. | Media |
| 4 | todos (sobre todo sh01, sh02, sh03) | El silencio es **audio a cero**: `callado()` baja la música a 0 y no queda nada. Chion: el silencio se siente cuando se retira un sonido ya establecido o queda algo tenue (H6, H10); el cero absoluto se oye como corte técnico. Además el `sfx sello` (1,04 s) cae dentro del silencio de 1,6 s de sh01 y deja 0,5 s de silencio real. | Añadir a `ShortData` una capa `ambiente: {nombre, en, hasta, db}` (existen `hospital.mp3`, `cuarto.mp3`, `mar.mp3`, `viento.mp3`; ambientes a −30 LUFS y −8 dB bajo la voz, §6). Usarla así: sh02 `hospital` −34 dB de r2 a r8, **se retira junto con la música en «Murió»** (la ausencia es la suspensión); sh03 `viento` tenue que sigue en el silencio de «y perdió»; sh08 `mar` −34 dB de r7 a la cola (el silencio de «sin pagar nada» se llena de mar, no de cero); sh01: silencio puro de 1,6 s con `cuarto` −40 dB y **sin** sfx de sello (el 0 se fija en silencio). | Media |
| 5 | todos (47 filas con sfx) | Efectos: 4–7 por short, la mayoría **sobre la voz** (tic por paso, hoja, cartel…), contra «un efecto por beat y solo si es una acción» y la petición de ponerlos en las pausas. Los sfx miden 1,0–1,6 s y las pausas 0,3–0,5 s. `SfxShort` no tiene recorte ni fundido. La `nota-final` (5,04 s) cae en una cola de 1,5 s: el render la **corta en seco** (viola «ningún audio sale en seco», §6). El mismo sello suena en 5 shorts. | (a) Presupuesto: ≤ 4 sfx por short, uno por párrafo, ninguno por mero «tic» (quitar los «tic por paso» de cadena salvo en sh01 r6, donde es el recorrido). (b) Cada sfx **empieza en el hueco** anterior a la imagen que acompaña (corte en L: el sonido llega 0,15–0,25 s antes del plano, como pide §6), no encima de la palabra; si el hueco es de 0,4 s, usar un sfx corto (`tic`, `hoja`, `lapiz`, `golpe-tecla`) o bajarlo a −14 dB bajo la voz. (c) Añadir `fade` (s) a `SfxShort` y `Audio` con rampa; o crear `nota-final-corta` (≤ 1,6 s con cola natural) y usarla en las 9 tarjetas. (d) Variar el sello con `higgsfield/37-sello-a…d-seco`. | Alta |
| 6 | todos | Transiciones: 28 entradas `corte`, 18 `empuje`, 13 `iris` (9 son tarjetas), 1 `barrido`, 0 `funde`. Cortes duros por defecto; el director pidió transiciones con motivo y §2.11 prefiere paneo antes que corte. | Regla de motivo, aplicable ya: `corte` = cambio de tema o contradicción (sh03 r4, sh06 r8); `empuje` = el siguiente paso de la misma cadena de causa o recorrido (ya en sh01, sh05); `barrido` ocre = cambio de base o de medida (sh06 r8 «contra el PBI»; sh09 r5 del consignatario al papel de deuda); `iris` = solo palabra clave y tarjeta (quitar el iris de sh03 r10, que cae pegado al iris de la tarjeta; `funde` allí, tras el silencio); `funde` para volver de un silencio (sh02 r9, sh01 r9). Entre pasos de un mismo recorrido, **un solo plano que acumula** en vez de cortar (ver 7). | Media |
| 7 | todos (7 `cadena`) | «Frase = plano nuevo = caja de texto»: 7 cadenas y varias fichas en 9 shorts. Es lo más cercano a plantilla clonada; el director pidió más motion graphics. | Mantener `cadena` donde de verdad hay causa (sh03 r4; sh04 r8; sh01 r6 como escala). Cambiar: **sh08 r5+r6** a un solo plano `camino` que acumula (minero → impuesto → venta; el objeto salta el impuesto en «antes»); **sh05 r3–r6** igual (un solo `camino` PIÑA → FUNDICIÓN → BARRA con el quinto y el sello como acciones sobre el mismo objeto); **sh04 r4** («por qué se vendían») a `ruta` Corona → Élites de aquí con la etiqueta GUERRAS EN EUROPA (moneda que sale de las élites y no sale); **sh09 r3** (adelantos) a la misma `ruta` del r1 que reaparece con un segundo objeto (los adelantos que van a cuenta). | Media |
| 8 | todos | **Camas.** Nueve shorts con 3 pistas (`s03-epoca` ×2, `s04-capas` ×3, `s05-aprender-a-medir` ×4): rompe «no usémosla siempre» (BIBLIOTECA, regla 3). `s03-epoca` y `s05-aprender-a-medir` están marcadas «origen sin anotar [VERIFICAR]» / «sin maestro demostrado»: dos shorts, uno el más emotivo (sh02), descansan sobre pistas sin origen. La pista hecha para el Ep. 2 («el mar», `ep2-recorrido_v1`) no se usa en ningún short del Ep. 2. Las del Ep. 1 con origen documentado (`ep1-*`, 140–190 s) tampoco. Los puntos de entrada «en el segundo 12 / 15 / 30 / 35» no están comprobados contra `rejillas.json` ni contra el momento en que entran las capas. | Reparto propuesto (inferido, no oído; Gerson decide con el oído): sh01 `s04-capas` @0 (se queda: las capas acumulan como las décadas); sh02 `ep1-respiro_v1` @0 (arpa barroca, remanso, no empuja la emoción); sh03 `ep1-tension_v2` @6–21 (pulso de arpa y pedal grave: sobrio, la tensión es del hecho, no de un «misterio»); sh04 `ep1-cierre_v1` @0 (chacona cansada: la ironía de Cañete sin subrayarla); sh05 `ep1-recorrido_v1` @0 (bajo que se repite; el pico de 24–38 s cae sobre r8–r9, el mercurio desviado); sh06 `s05-aprender-a-medir` @0 (cuenta); sh07 `ep2-recorrido_v1` @0; sh08 `ep2-recorrido_v1` desde ≈ 70 s (otro tramo); sh09 `s05-aprender-a-medir` @20. **Dependencia:** las `ep1-*` y `ep2-recorrido_v1` están como WAV en `musica/suno/drive/` (fuera de git); hay que bajarlas o recortarlas de los montajes `005-…/musica/sNN-m3*.mp3` y alinear la entrada a un compás con `scripts/musica_compas.py`. Licencia de todo el catálogo: `[VERIFICAR]`. | Media |
| 9 | todos | La música no cambia de estado: un colchón con «−3 dB aquí». CLAUDE §13 pide cambiar de estado al menos tres veces; en un short de 45 s caben tres: presente / baja bajo el dato / nota final. Solo sh01 y sh02 los tienen. El guion no declara `nivel_db` ni `duck_db` (el constructor usa −12 y −10: la música queda ≈ 22 dB bajo la voz mientras habla, dentro de la regla de 20–24 dB). | Añadir a cada short tres estados explícitos: entrada (−12 dB), baja 3–4 dB en el dato fuerte, y a la tarjeta una nota sola. Escribir `nivel_db` y `duck_db` en cada ficha del short para no depender del valor por defecto. | Baja |
| 10 | todos | Subtítulos palabra por palabra (permitidos en shorts) más rótulos más pieza: el guion no dice qué palabras van en ocre (`claves`). En el momento de la palabra a pantalla completa (PERDIÓ, PREMIO, INAGOTABLE, 0) el subtítulo repite la misma palabra abajo. | Definir `claves` por short (≤ 2, nunca la misma que la palabra a pantalla completa) y añadir a `silencios`/`planos` una marca `sin_subtitulo` para ocultar los subtítulos mientras la palabra clave está quieta. Declarar `texto-repite-voz` en sh06 (la pregunta «¿MUCHO O POCO?» es una segunda palabra grande). | Media |
| 11 | sh01, sh05, sh06 (y sh03, sh09) | Piezas que el motor no tiene o no puede hacer como se describen, y que no están en la lista `[PIEZA NUEVA]`: `cadena` con un cuarto hueco punteado (sh01 r7); «dos barras de papel que caen» (sh05 r11); «cifra chica que vuelve» (sh06 r4: `Cifra` no se reduce); «dos tablas lado a lado» (sh06 r10); `ruta` con objeto mercurio (sh05 r8: solo hay barco, moneda, carta); `unidades` donde 25 monedas encogen a 1/5 (sh09 r7); sello sobre `persona`. | Añadir a la lista de piezas nuevas o resolver con lo existente: `cadena` con prop `vacio:"BAJA"`; `ruta.objeto:"gota"`; `unidades.encoge:0.2`; sh06 r4 con `Cifra de=a, size:140` (sin contar); sh05 r11 con `camino` y las dos flechas rojas apagadas (pérdida) en lugar de barras nuevas; sh06 r10 según el hallazgo 40. | Media |
| 12 | todos | El cuadrito rojo fijo del encabezado (`Short.tsx`, arriba a la izquierda) pone rojo en cada cuadro del short; el rojo es para el corrector y la culpa (§1.3). | Es el «cuadrito» de la ficha de la serie: dejarlo si Gerson lo confirma como gramática; si no, pasarlo a ocre. | Baja |
| 13 | sh01, sh05, sh08 | Las 3 [NUEVA] se graban con la misma voz de su episodio (Prólogo con el modelo de su toma, Ep. 1 y Ep. 2 con `eleven_v4`, §1.1·1), una toma, −16 LUFS, y se cotejan contra el guion; la de sh01 se mezcla con tomas del Prólogo y no debe sonar a otra distancia. | Anotar el modelo de cada una en la tabla «Lista de [NUEVA]» y pedir una segunda toma de prueba contra la vecina en cada short. | Baja |

## B. Hallazgos por short

### sh01 · Ninguna época de corrupción baja

Lo mejor de los nueve: pregunta en 0,3 s, nombre y cargo en 3,9 s, respuesta («ni una») en 29,4 s, silencio justo después, cautela del autor y cierre en un gráfico. Se mantiene `s04-capas`.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 14 | **«Corrupción baja» se oye ambiguo.** Sin verla escrita, «¿Cuántas épocas de corrupción baja tuvo el Perú?» se puede entender «corrupción que baja». La frase aún no está grabada. | Cambiar la [NUEVA] a «¿Cuántas épocas de poca corrupción tuvo el Perú?». En pantalla se mantiene BAJA como término (portada con acento «BAJA»); se dice «de corrupción baja» recién en f9, ya con el contexto de los niveles (el término clave se repite igual en pantalla, §8). | Media |
| 15 | r9: la cita en pantalla tiene 104 caracteres para 4,6 s (22 cps; el máximo es 17 cps, §4.2). | Reducir `texto` a «estimados preliminares, obviamente sujetos a revisión» (53 caracteres, 3,1 s; sigue siendo fragmento textual de Q p. 57). | Media |
| 16 | r10: el umbral «menos de 1 %» de la banda BAJA es invención nuestra (Quiroz, p. 554, llama «moderada» a «1 o 2 por ciento»). Dos puntos de la serie valen 1,0 y 1,1 (1900 y 1910) y quedan pegados al umbral: parecen casi «bajos» (rigor, §1.1·2). | Quitar `rango`. Rotular la banda «BAJA · NO SE DETECTÓ (p. 554)» sin cifra, y dibujarla donde ninguna década llega (hoy el 1,0 la roza: ponerla bajo el eje de 1,0). | Alta |
| 17 | r5: el último hito dice «2000 — última», pero la serie y los cuadros A.4/A.6 llegan a 1990. | Hito 3: `{anio:"1990", texto:"última década del cuadro"}`. La voz dice «hasta el año dos mil» y es verdad de la ficha del autor; la pantalla no debe sugerir un dato del 2000. | Baja |
| 18 | r7: «espacio vacío sin dibujar»: una ausencia que no se dibuja no se ve, y f9 dura 1,4 s + 1,0 s de pausa sin nada nuevo. | `cadena` con `vacio:"BAJA"`: cuarto casillero punteado y vacío que aparece en «ninguna»; la ausencia queda a la vista antes del silencio (Chion: la ausencia organiza si hay expectativa). | Media |
| 19 | «Cierre»: la nota dice que la portada vuelve sin voz en los últimos 0,5 s y a la vez hay tarjeta final de 1,5 s. Son incompatibles. | Quitar la vuelta de la portada; el bucle lo hace la tarjeta. | Baja |
| 20 | Pausas: 0,4 s casi parejas en r2–r6. | r1→r2 0,5 s; r2→r3 0,3; r3→r4 0,3; r4→r5 0,3; r5→r6 0,3; r6→r7 0,3 (es una sola enumeración); r7→r8 1,0 (sin cambio); silencio 1,6 s; r9→r10 0,7 (párrafo). | Baja |

### sh02 · Los días extra

El mejor guion de voz del lote (79 % de voz; la muerte sin música). Hay dos defectos graves en pantalla.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 21 | r8: `cifra {de:"ENERO", a:"2013"}`. `Cifra` solo cuenta números (`num()` descarta cadenas): saldría contando 0 → 100. Y aun corrigiéndolo, **un contador sobre una muerte** contradice `DIRECCION_DE_VIDEO.md` §2.8 (símbolo, frase completa, fecha, 2–3 s, recién entonces vuelve la animación). | Plano negro con una cruz pequeña (símbolo) mientras la voz dice «Murió en enero de dos mil trece»; al terminar la frase, `ficha {lineas:["2 DE ENERO DE 2013"], nota:"nota de los editores · Histórica XXXVII.1"}` quieta; silencio de 2,2 s con el ambiente de hospital ya retirado (hallazgo 4); sin contador, sin sfx. Entrada del siguiente plano (`funde`) tras los 2,2 s. | Alta |
| 22 | r1: la `persona` muestra «Alfonso W. Quiroz» a los 0,3 s, pero la idea declarada es que **«el nombre se dice al final»** y la voz solo dice «su libro». El nombre ya está resuelto antes de la pregunta que debía abrir. | r1 `persona {nombre:"UN HISTORIADOR", cargo:null, anios:"1956–2013", rotulo:"LIMA"}`; el nombre llega en r11 («Se llamaba Alfonso Quiroz Norris»), que ya está en el guion. r10 («persona igual a la del inicio») queda como bucle visual. | Media |
| 23 | Cama `s03-epoca`: origen sin anotar; «colchón quieto» es inferencia. | `ep1-respiro_v1` @0 (hallazgo 8). Baja 4 dB en r6 (médicos). | Media |
| 24 | r2–r5: cuatro planos de la misma ficha. | Un solo plano de r2 a r5 con beats `l0` «Nueva York», `l1` «pruebas», `l2` «traducción» (hallazgo 1); el `sfx lápiz` solo en «pruebas», dentro de la pausa de 0,4 s anterior. | Media |
| 25 | Pausas: r6→r7 0,4; r7→r8 0,6; r8→r9 2,2; r11→r12 0,4. | r5→r6 0,6 (párrafo: de la persona a los médicos); r7→r8 0,9 (la voz baja antes de lo humano, §2.8); silencio 2,2 (se queda); r9→r10 0,6; r13→r14 0,7 (la palabra llega tarde, «para describirlo le basta una palabra: …»). | Baja |
| 26 | r14: INAGOTABLE es un adjetivo de elogio. Está atribuido a Cueto (sub «Cueto · Prólogo, p. 15»); no viola la lista negra porque es una cita. | Poner el atributo en la palabra: `sub:"«inagotable» · Marcos Cueto, Prólogo, p. 15"`. | Baja |

### sh03 · El que denunció el fraude fue el acusado

Muy buena estructura (el final primero, después la versión de Ulloa dicha como su versión, «y perdió» en su hueco natural de 0,68 s). Tres problemas de dirección.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 27 | r1: la `persona` rotula «ULLOA» a los 0,3 s, pero la voz solo dice «él» (el nombre llega a los 9,1 s en r3) y «los responsables» de qué aún no existe. La imagen llega 9 s antes que su palabra (§8). | r1 `persona {nombre:"?", cargo:"Gobernador de Huancavelica", anios:null, rotulo:"EL ACUSADO"}` con el sello ACUSADO cayendo en «es él»; el nombre real se escribe en r3, en «Antonio de Ulloa». La pregunta abierta es «¿quién?», contestada a los 9 s. | Media |
| 28 | r1 y r9: el sello ACUSADO cae **dos veces** (en «es él» y «en el mismo golpe» de «perdió»). Y r9 pide en 0,5 s de voz: cita completa + palabra PERDIÓ + sello + sfx sello. Son tres ideas en el momento más importante (una idea por cuadro, §5). | Sello ACUSADO **solo en r1**. r9 = un único plano `palabra {texto:"PERDIÓ"}` con `desde` = inicio de f12, `corte`, sin sello, sin sfx, sobre el silencio de 2,0 s con `viento` tenue (hallazgo 4). La cita completa se queda en r8 (sin «y perdió»), que se cierra en el inicio de f12. El subtítulo de «Y perdió» se oculta durante la palabra (hallazgo 10). | Alta |
| 29 | r4: el último paso va en rojo («culpa») con «LO ACUSAN DE LOS MISMOS DELITOS». El rojo de culpa aquí cae sobre la acusación a Ulloa y la lectura es «Ulloa es el culpable», lo contrario de lo que cuenta el short; el soborno de Amat es «según Ulloa». | `ultimo_rojo:false`; subrayado de corrector en rojo (`subrayado`) solo sobre «los mismos delitos». Sin culpa asignada. | Media |
| 30 | Cama `s05` (cuenta serena) para un relato de traición; `s05` suena en 4 shorts. | `ep1-tension_v2` @6–21 (hallazgo 8). La «nota sola» de r10 sale del pedal grave de la misma pista, no de `nota-final`. r10 con `funde` (hallazgo 6). | Media |
| — | Nota: r1 y r2 («Huancavelica, 1758») son el «pero» del relato; se conserva. `ep1·s00·f2/f3` siguen `[CONFIRMAR TOMA]`. | — | — |

### sh04 · Hasta el cargo de virrey se vendía

Gancho concreto (250 000 pesos, un virrey que muere antes de llegar), un respiro con viento en la pausa de la voz, y una palabra clave («premio») atribuida a Quiroz. Bien resuelto.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 31 | Hay **dos textos a pantalla completa**: la `portada` «CARGO VENAL» (r3) y la palabra PREMIO (r7), además de dos cadenas. Eso son dos palabras clave y no se declara. | r3 a `ficha {lineas:["CARGO VENAL"], nota:"se pagaba para obtenerlo"}` (tecleada, pequeña); queda PREMIO como la única palabra a pantalla completa. | Media |
| 32 | r6: el hito 1633 está `[VERIFICAR]` y saldría en pantalla. | Hito único «1812 · se abole» hasta confirmar 1633 en Q p. 70; sin `VERIFICAR` en el render (§2 de CLAUDE.md). | Media |
| 33 | Cama `s03-epoca` (origen sin anotar). | `ep1-cierre_v1` @0 (hallazgo 8). Música −3 dB en r7 y se queda así hasta la cola (ya lo dice el guion). | Media |
| 34 | Pausas: r1→r2 0,3; r2→r3 1,2 s (respiro con soplo: bien). | Subir el respiro de r2 a 1,6 s con el `soplo` dentro de la pausa (no sobre «Lima»); r4→r5 0,3; r5→r6 0,3; r7→r8 1,8 → 1,6 s. | Baja |

### sh05 · La plata que no pagaba al rey

El short que más acumula (un objeto, un camino, un salto en rojo, «el rey perdía dos veces»). Apertura definicional y dos piezas por resolver.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 35 | La palabra clave declarada es NO LEGAL (sello) pero el golpe del short es «Ahí entraba el fraude» (r7, portada «EL FRAUDE» a pantalla completa): hay dos palabras grandes y la clave no coincide con el giro. | Palabra clave = `palabra {texto:"EL FRAUDE"}` en el respiro (quieta, 1,6 s, silencio de voz sola); NO LEGAL queda como sello de r2, no como clave. | Media |
| 36 | r8: `ruta` con `objeto:"moneda"` para el **mercurio**: la imagen dice «dinero» y la voz dice «mercurio» (valor añadido que desinforma). | `objeto:"gota"` (nuevo, 3 líneas de SVG) o `carta` mientras no exista; etiqueta MERCURIO DESVIADO se mantiene. | Baja |
| 37 | r1: apertura definicional («Una piña: plata esponjosa…»). La tensión («todavía no era plata legal») llega a los 4,9 s. | Mantener la [NUEVA] pero dicha con el tono `[calm][slowly]` y con la lámina quieta 0,5 s antes del sello NO LEGAL (hay 0,4 s de pausa: subirla a 0,6 s, quietud antes del golpe, §4.3). | Baja |
| 38 | r3–r6 son cuatro planos de `camino` «igual». r11 «dos barras que caen» no existe. | Un solo plano `camino` de r3 a r6 con beats por frase (hallazgo 7); r11 con las dos pérdidas como dos ramas rojas apagadas del mismo camino, sin pieza nueva (hallazgo 11). | Media |
| 39 | Cama `s04-capas` @12 entra en medio de las capas. | `ep1-recorrido_v1` @0: el pico de 24–38 s cae sobre r8–r9 (mercurio desviado, plata sin quintar). Respiro de r7 a 1,6 s con voz sola. | Media |

### sh06 · Dos millones, dos medidas

El que más enseña y el de gancho más débil: abre con «Tomemos una sola década…», que es una consigna de clase, no un golpe. Y el último plano contradice su propia regla.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 40 | r10: «las dos tablas lado a lado» pone **juntos 59 % y 4 %** (bases distintas), justo lo que la idea del short dice evitar («nunca los dos porcentajes juntos») y lo que §8 prohíbe sin decir cuál es cuál; además dos tablas de barras en 860 px de ancho no se leen. | r10 = una sola `barras` a escala común, sin porcentajes: PBI 48 M, GASTO 3,4 M, DESVIADO 2,0 M (la barra desviada casi invisible frente al PBI: eso es la imagen de «dos cosas de tamaño muy distinto»). Rótulo «LOS MISMOS 2,0 M». | Alta |
| 41 | r1: gancho flojo. La cifra recién llega a los 5,9 s. | r1 `portada {sobre:"EPISODIO 1 · LA CUENTA", texto:"2 millones de pesos desviados: ¿mucho o poco?", acento:"¿mucho o poco?"}` sobre f3 (primer cuadro con la pregunta en el feed); r3 («¿MUCHO O POCO?») deja de ser palabra grande y pasa a `cifra` chica (2,0 M) quieta. Solo queda una palabra grande y se evita declarar la excepción. | Media |
| 42 | Voz 89 %; pausas parejas de 0,3–0,4 s; r7 «casi seis» sin respiro. | r2→r3 0,4; r3→r4 0,3; r4→r5 0,6; r5→r6 0,3; r6→r7 0,3; r7→r8 1,0 (sentido de la primera base); r8→r9 0,3; r9→r10 1,6 (respiro del dato, antes 1,2); r10→r11 0,8. Total +2,0 s (≈ 59,5 s). Entrada de r8 con `barrido` ocre (cambio de base). | Media |
| 43 | r4: «la cifra vuelve a la izquierda, chica»: `Cifra` no se reduce. | `cifra {de:2, a:2, size:140}` sin contar, en plano propio. | Baja |

### sh07 · Prometió devolver 100 y recibió 75

Gancho de hecho duro y una buena progresión. Pero el dato se dice dos veces y el abuso se anuncia sin hacerlo esperar.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 44 | r1 («recibe setenta y cinco») y r7 («le llegaban setenta y cinco») dicen lo mismo con 25 s de diferencia; r6 («El abuso estaba en lo que se entregaba») anuncia lo que r1 ya reveló: no queda nada por descubrir. | Quitar r6 (`ep2·s04·f7`, −2,2 s con su pausa) y dejar r1 como gancho y r7 como explicación ya con el bono definido (repetir el término igual es válido, §8). Con ese tiempo, respiro de 1,6 s tras r7 (hoy 1,2 s). Orden final: f2, f0, f1, s04·f5, f6, f8, [1,6 s], f9, s05·f5. | Media |
| 45 | r8: el sello NULO EN LA PRÁCTICA es un veredicto con sello; la cautela («un abogado de la Corona británica opinó») solo está en la voz y en un rótulo aparte. | `sello {texto:"NULO EN LA PRÁCTICA", fecha:null}` + línea bajo el sello «SEGÚN UN ABOGADO DE LA CORONA BRITÁNICA · Q p. 138». Sin comillas (es paráfrasis, ya dicho). | Baja |
| 46 | Cama `s05` @35 (pulso de oficina). | `ep2-recorrido_v1` @0: el préstamo que cruza el Atlántico es el motivo para el que se hizo la pista (hallazgo 8). Música −4 dB en «nulo en la práctica» (se mantiene). | Media |
| 47 | r1: sfx de monedas con 25 caídas sobre la voz. | Un solo `monedas` corto (−14 dB) justo antes de que caigan las 25 (en la pausa tras «promete devolver»). | Baja |

### sh08 · La plata que salía por mar

Mejor idea de prueba concreta del lote (un diario, una noche, un barco). Dos errores de coherencia.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 48 | r4: `lamina barra-marcada.png` con pie «PLATA PIÑA · SIN SELLAR». El archivo es una **barra marcada** (quintada; viene de la hoja `refinacion-hoja`): la imagen contradice su pie y el sh05, que muestra la piña. Además el director pidió menos imagen. | Eliminar la lámina: la plata piña es el objeto del `camino` de r4–r6 (hallazgo 7), con la nota «PLATA PIÑA · SIN SELLAR». Si Gerson quiere imagen, usar `obj-plata-pina.png` (la misma de sh05; bajar de R2 con `node scripts/recursos.mjs bajar --video 005-la-plata-y-el-mercurio`). | Alta |
| 49 | La `portada` r1 pone `acento:"sin pagar"` pero la columna de beats dice «acento: impuesto». Con «sin pagar» en pantalla desde el segundo 0, la palabra clave SIN PAGAR NADA llega gastada a los 26 s. | `acento:"impuesto"`. | Media |
| 50 | La palabra clave «SIN PAGAR NADA» es un rótulo, no una palabra quieta; el silencio de 1,2 s lleva solo música −3 dB. | `palabra {texto:"SIN PAGAR NADA"}` entra con `iris` en el respiro (1,6 s) sobre `mar` tenue; la `ruta` queda detrás al 40 % de opacidad. El `sfx metal` va en la pausa anterior (llegada al barco). | Media |
| 51 | r2 da la respuesta en 4 s («una parte salía de contrabando») y la pregunta de r1 dura solo 3,8 s: el «cómo» se contesta con una palabra. La parte abierta de verdad es «sin pagar nada», que llega a los 20 s; está bien, pero r2 no debe llevar una `ficha` que festeje «CONTRABANDO». | r2 con `ficha {lineas:["SEGÚN QUIROZ"], nota:"una parte"}` (la cautela, no la respuesta); CONTRABANDO se escribe en r3 («El contrabando funcionaba así»). | Baja |
| 52 | Cama `s04-capas` @15 (la meseta «cae al llegar al barco» no está comprobada). | `ep2-recorrido_v1` desde ≈ 70 s (otro tramo que sh07). Ambiente `mar` (hallazgo 4). | Media |
| 53 | r11: cierra con un sello NO LEGAL cuando la voz dice «sin contratiempos» (testimonio de Witt); el sello es un veredicto editorial sobre el relato del testigo. | Sin sello: la ruta completa queda a la vista y el barco sale del cuadro; el cierre es la imagen vacía del muelle. | Baja |

### sh09 · El que vendía el guano era el que prestaba

El gancho es una frase de definición y el ejemplo numérico es difícil de dibujar con lo que hay.

| # | Problema | Cambio propuesto exacto | Gravedad |
|---|---|---|---|
| 54 | r4: `persona` anónima («DIPLOMÁTICO · EE. UU.») sin cara ni nombre, pero la nota de fuentes ya dice «(Clay)» en la n. 105. Una tarjeta de persona sin persona es decorado. | Si el nombre se verifica en Q p. 167 n. 105, ponerlo; si no, `ficha {lineas:["DIPLOMÁTICO DE EE. UU."], nota:"Quiroz p. 167 n. 105"}`. | Media |
| 55 | r5–r7: tres piezas numéricas seguidas (unidades 1/4, cifra 20 %, cifra 25 → ≈ 5) con **dos bases distintas** (1/4 de lo que dejaba el guano; 1/5 de lo que decía el papel). La etiqueta de r6 no dice «de qué». `sufijo:" ≈"` da «5 ≈». | r6 `sub:"de lo que decían"`; r7 `prefijo:"≈"`, `sufijo:""`; y en r7 reutilizar las `unidades` de r5 (las 25 monedas rojas encogen a 1/5; hallazgo 11), no una cifra nueva. | Media |
| 56 | Cierre: r8 vuelve a la `ruta` de r1 (bucle) y f15 («Entonces, …») repite lo dicho en f8: es el cierre-moraleja de la lista negra, pero es del banco y no se cambia. | Que r8 **no** repita la ruta: dejar `unidades` de r7 quieta y encender en rojo el casillero «ESTADO» (culpa: el que vende es el que presta). | Baja |
| 57 | Pausas de 0,3–0,4 s parejas; respiro de 1,0 s. | r1→r2 0,3; r2→r3 0,3; r3→r4 0,7 (párrafo: del mecanismo al ejemplo); r4→r5 0,3; r5→r6 0,3; r6→r7 0,4; r7→r8 1,6 (respiro del dato). Entrada de r5 con `barrido` ocre (hallazgo 6). | Baja |
| 58 | Cama `s05` @20. | Se queda (cuenta, ~2 notas/s); baja 3 dB en el cálculo. | — |

## C. Qué se conserva (no tocar)

- Las 12 frases de apertura con hecho o persona concreta; las cautelas dichas en voz («según Ulloa», «según Quiroz», «estimados preliminares», «provisional y conservador»).
- Una sola palabra clave quieta por short salvo lo indicado arriba, y el rojo de corrector/culpa en sh01 r9, sh04 r8, sh05 r9 y sh07 r1.
- Los silencios de sh01 (1,6 s), sh02 (2,2 s) y sh03 (2,0 s) y el respiro de sh04 con `soplo`.
- Cada tarjeta final con minuto del largo: es el puente al video completo.

## D. Orden de trabajo sugerido

1. Resolver las 7 altas (hallazgos 1, 5, 16, 21, 28, 40, 48) y la dependencia de piezas (11) antes de correr `shorts_construir.py`.
2. Regrabar solo las 3 [NUEVA] (sh01 con la frase nueva del hallazgo 14).
3. Gerson oye las camas del hallazgo 8 con el montaje de un short (sh02 y sh05 primero) antes de fijar las 9.
4. Declarar excepciones en cada short donde se rompa una regla (`sin-silencio`, `texto-repite-voz`).
5. Roadmap: esta auditoría no cambia estado ni tiempos medidos; al cerrar las altas, actualizar `roadmap/roadmap.json` con la evidencia (no se midió tiempo humano ni de agente aquí: queda `null`).
