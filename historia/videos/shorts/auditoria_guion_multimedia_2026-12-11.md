# Auditoría multimedia del guion v1 de los 9 shorts (2026-12-11)

Qué se auditó: `guion-v1.md` contra `.claude/skills/multimedia-learning/SKILL.md`, `historia/CLAUDE.md` §5 y §8, `lecciones.md` («Pantalla y carteles», P1–P15), el código de `src/shorts/piezas.tsx`, `Subtitulos.tsx`, `Short.tsx` y `tipos.ts`. No se tocó ninguna palabra de las frases con id. Un agente no oye ni renderiza: todo lo que sigue sale de leer el código y el texto, no de ver cuadros. Donde digo «desborda» es cálculo con los tamaños del código (mono ≈ 0,6 em + 0,14 em de espaciado por letra), por confirmar con un cuadro.

**Objetivo observable asumido:** después de 45–60 s, el espectador del feed puede decir la idea del short en una frase («ninguna época de corrupción baja», «el que denunció fue el acusado», «los mismos 2 millones son 59 % o 4 % según la base», «recibió 75 y debía 100»…) y nombrar el dato fuerte.

## Veredicto

**No pasa a voz y construcción tal cual; pasa con cambios.** La estructura es buena: un gancho con pregunta, un dato fuerte con respiro y una palabra o sello que lo fija. sh03 y sh06 son los más sólidos pedagógicamente. Hay cuatro grupos de problemas:

1. **Carga:** los 9 shorts pasan de 6 nombres y cifras nuevos por minuto (entre 8 y 14 por minuto; tabla abajo).
2. **El guion promete cosas que las piezas no pueden hacer** (una cita que se completa, «la ficha se atenúa», dos tablas lado a lado, una cifra que «vuelve chica»). Y cada plano reinicia su animación, así que «la barra se queda» o «ficha igual + una línea» reescribe todo desde cero en vez de acumular.
3. **Choques con los subtítulos:** `Unidades` baja hasta y = 1370 y `Linea` deja hitos tenues hasta y = 1360, los dos dentro de la franja de subtítulos (1230–1430). Además las portadas y palabras repiten en grande lo que el subtítulo dice a la vez.
4. **Defectos de motor que rompen datos** (año «2 013», decimal «2.0 M», `actual` siempre 0 en la tarjeta final) y **un error de referente** en sh08 (una «barra marcada» para ilustrar «plata piña sin sellar»).

Sin los hallazgos de gravedad Alta resueltos no se debería construir ningún short. Con ellos resueltos, los 9 son viables.

## Datos nuevos por minuto (nombres, cifras, fechas y términos nuevos)

Cuento cada nombre propio, cifra, fecha o término nuevo la primera vez que aparece. «Voz» cuenta lo que dice la voz grabada. «Voz + pantalla» suma lo que solo se ve (fecha exacta, nombre completo, valor del cuadro). Un nivel en una escala (moderada, alta, muy alta) cuenta como un dato por nivel. Por minuto = datos × 60 / duración del short.

| Short | Duración | Voz (nuevos) | Voz + pantalla | Por minuto (voz) | Por minuto (voz + pantalla) | Qué cuenta |
|---|---|---|---|---|---|---|
| sh01 | 45,0 s | 9 | 13 | 12,0 | 17,3 | Quiroz (solo en pantalla), 2000, Fujimori, Montesinos, 3 niveles, cero, estimados preliminares; pantalla: 1956–2013, nov. 2000, 1820, banda «BAJA < 1 %», 18 puntos |
| sh02 | 44,4 s | 7 | 10 | 9,5 | 13,5 | Nueva York, enero 2013, mayo, Quiroz Norris, Cueto, quince años, pruebas de imprenta; pantalla: Sloan-Kettering, 1956–2013, 2 de enero |
| sh03 | 51,3 s | 9 | 9 | 10,5 | 10,5 | Ulloa, Huancavelica, 1758, seis años, Amat, Holgado, 10 000 pesos, 1764, Quiroz |
| sh04 | 45,0 s | 7 | 10 | 9,3 | 13,3 | Cañete, 250 000, cargo venal, Quiroz, 1660, 1812, premio; pantalla: década de 1690, 12 de nov., 1633 |
| sh05 | 50,9 s | 8 | 8 | 9,4 | 9,4 | piña, fundición oficial, quinto real, quintar, Ulloa, Huancavelica, Quiroz, contrabando |
| sh06 | 57,5 s | 8 | 10 | 8,3 | 10,4 | década 1750, Ulloa, 2 millones, Quiroz, 3,5 millones, 59 % (casi seis de diez), PBI, 4 %; pantalla: 48 M, 3,4 M |
| sh07 | 51,7 s | 10 | 10 | 11,6 | 11,6 | 100 libras, 75, Londres, octubre 1822, bono, 6 %, abogado de la Corona, nulo, 1825, 1826 |
| sh08 | 44,7 s | 8 | 10 | 10,7 | 13,4 | contrabando, Quiroz, plata piña, Witt, arriero, Arequipa, piloto, barco de guerra; pantalla: 4 de julio de 1825 |
| sh09 | 47,4 s | 9 | 9 | 11,4 | 11,4 | consignatario, comisión, adelantos, diplomático de EE. UU., cuarta parte, papeles de deuda, quinta parte, 25, 5 |

Lectura: ningún short cumple ≤ 6 por minuto. Para un short de 45–57 s, ≤ 6 por minuto son 5 a 6 datos por pieza. Ver hallazgo 1.

## Hallazgos

Gravedad: **Alta** = el short no enseña o miente en pantalla / no se puede construir; **Media** = enseña peor de lo posible; **Baja** = pulido.

### A. Transversales y de motor

**1. Todos los shorts · Alta · Carga de nombres y cifras.** Entre 8 y 14 datos nuevos por minuto. El cuello es el procesamiento esencial (el espectador selecciona palabras y las pierde), y el short no deja tiempo para consolidarlos. Cambio propuesto:
 - **Regla propia de shorts: ≤ 6 datos nuevos por short** (no por minuto: a 45–57 s equivale a ≤ 7 por minuto) y ≤ 2 en cualquier tramo de 10 s. Es una decisión de Gerson, porque relaja la regla de §8 (pensada para el largo). Si no la acepta, recortar frases como sigue.
 - Quitar de pantalla todo dato que la voz no dice y que no sea imprescindible para el dato fuerte: sh01 (1956–2013, Lima, banda con umbral), sh02 (Sloan-Kettering, 2 de enero), sh04 (década de 1690, 12 de noviembre, 1633), sh08 (4 de julio de 1825 si no se dice), sh06 (48 M se queda: sin él no hay barra).
 - Recortar frases (si Gerson acepta): sh03 sin `ep1·s06·f10` (1764), sh04 sin `ep1·s02·f9` (1812), sh07 sin `ep2·s00·f0` (octubre 1822, queda en `s00·f1` sin fecha), sh09 sin `ep2·s08·f11` (diplomático). Cada recorte baja un dato y ~3 s.

**2. Motor: `Unidades` invade la franja de subtítulos (sh07 #1 y #7, sh09 #5) · Alta.** La cuadrícula de 100 empieza en y = 470 con paso 84: termina en y = 1310, y la leyenda en 1340–1370. La franja de subtítulos es 1230–1430. Las dos últimas filas (que son las que se «quitan») quedan debajo de la palabra que suena. Cambio: en `Unidades` poner `lado = 62`, `paso = 68`, `y0 = 400` (10 filas = 680 → termina en 1080), leyenda en y = 1100, y la caída de las monedas a y = 1100 en vez de 1180 (`caida * (1100 - (y0 + f * paso))`). Con 10 columnas el ancho es 680 px, centrado en `ZONA.cx`.

**3. Motor: `Linea` muestra todos los hitos tenues desde el segundo 0 (sh01 #5, sh02 #9, sh03 #7, sh04 #6, sh07 #9) · Alta.** Los hitos futuros van a opacidad 0,25–0,35 desde el principio: el espectador ve «2000» antes de que la voz lo diga (viola P1) y, con 3 hitos de separación 360 px, el tercero cae en y = 1360, encima del subtítulo. Cambio: en `Linea`, opacidad de hito y de círculo = `mix(0, 1, on)` (nada antes de su beat) y `pasado` solo atenúa a 0,45 lo ya dicho. El carril punteado puede quedar tenue; los textos no.

**4. Motor y guion: `Linea` con `escala:1` pega los hitos cuando los años están cerca (sh03 #7: 1758–1764, sh07 #9: 1825–1826) · Alta.** 6 px y 1 px de separación: los dos rótulos de 96 px se escriben uno encima del otro. Cambio: `escala:0` (separación pareja de 360 px) en sh03 #7, sh07 #9 y sh04 #6 (179 px también queda justo). Y en `Linea`, `ys[i] = max(escala·Δ, 300)` para que nunca se pisen.

**5. Motor: `Cifra` muestra el número y la etiqueta desde el primer cuadro, y cuenta desde cero (sh02 #8, sh03 #5, sh04 #1, sh06 #2, sh09 #6 y #7) · Alta.** Hoy: la etiqueta arriba entra a 0,4 s del comienzo del plano y el «0» queda visible hasta el beat `cuenta`. En sh03 #5 la voz dice «diez mil» a ~6 s del plano y la pantalla ya muestra «0 PESOS · SOBORNO ACOSTUMBRADO» 5 s antes: «nada entra antes de que la voz lo nombre» (P1). Además P14 dice «la cifra nunca cuenta desde cero». Cambios en `Cifra`:
 - número y etiqueta con opacidad 0 hasta el beat (`beats.etiqueta`, por defecto = `cuenta`), no desde el plano;
 - `de` por defecto = 0,8 × `a` (asienta 2 px) en vez de 0 cuando no se pide cuenta larga;
 - en el guion, dar siempre `beats.cuenta`, `beats.etiqueta` y `beats.sub` (la columna «Beats» del guion se debe traducir a números; con los valores por defecto la cifra llega ~4 s antes que la voz).

**6. Motor: `Cifra` formatea mal (sh02 #8, sh03 #5, sh04 #1, sh06 #2) · Alta.** Comprobado con `toLocaleString('es-PE')`: 2.0 → «2.0» (punto decimal, no «2,0 M»), 2013 → «2,013» → tras el `replace` queda «2 013» (un año con espacio), 250000 → «250 000» (bien). Y en `sh02 #8` `de:"ENERO"` no es número y cae en 0: contaría de 0 a 2013 como cantidad. Cambios: (a) formatear a mano: miles con espacio fino, decimal con coma; (b) prop `anio:true` que no agrupa miles; (c) en sh02 #8 usar `{a:2013, anio:true, de:2013, etiqueta:"MURIÓ · ENERO"}` (sin cuenta); (d) `Cifra` nunca escribe el rótulo `de` si no es número.

**7. Motor: `Cifra` se sale del ancho con 6 o 7 dígitos (sh03 #5, sh04 #1) · Alta.** `size:"grande"` no es un número (cae en 300) y `whiteSpace:'nowrap'`: «250 000» a 300 px mide ≈ 1150 px y «10 000» ≈ 990 px, contra 860 de ancho útil. Cambio: tamaño automático `size = min(300, floor(860 / (caracteres × 0,6)))` y poner `size` numérico en el guion (o aceptar `"grande"` como alias). El sufijo « pesos» de sh04 #1 es 0,42 em: pasarlo a `sub` (ya dice «conde de Cañete · década de 1690»: queda «pesos del cargo»; mejor etiqueta «PESOS · VIRREY DEL PERÚ»).

**8. Motor: `Cifra` con sufijo « ≈» imprime «5 ≈» (sh09 #7) · Media.** El signo va delante. Cambio: `prefijo:"≈"` (aparece a 0,5 em, como corresponde a un signo) y quitar el sufijo.

**9. Motor: `Ficha` desborda y escribe antes de que la voz diga la línea (sh01 #4, sh03 #3, sh06 #1 y #11, sh02 #2–#4 y #12, sh04 #5) · Alta.** A 46 px la ficha cabe en ≈ 25 caracteres (a 62 px, en ≈ 18); más allá se corta por la derecha (`whiteSpace:'pre'`). Desbordan: «CAE EL RÉGIMEN DE FUJIMORI Y MONTESINOS» (39), «FRAUDES EN LAS RENTAS DEL REY» (29), «VIRREINATO DEL PERÚ» a 62 px (19), «PROVISIONAL Y CONSERVADOR» (25 + cuadrito). Además cada línea se escribe a 16 caracteres/s en cadena desde el comienzo del plano (la tercera línea del sh01 #4 termina a 4,3 s de un plano de 4,7 s: llega con retraso). Cambios: (a) acortar las líneas (propuestas por short abajo); (b) beats por línea `l0`, `l1`… en `Ficha` (si existen, la línea empieza en ese beat; si no, el cálculo actual), de modo que «ficha igual + una línea» sea un solo plano con tres líneas que entran cada una en su palabra; (c) la `nota` también con beat `nota` y máximo 40 caracteres.

**10. Guion y motor: «planos iguales» reinician la pieza en vez de acumular (sh02 #2–#4, #6–#7, #10–#11; sh03 #2–#3, #5–#6, #8–#9; sh05 #3–#6; sh06 #5–#7, #8–#9; sh07 #2–#3; sh08 #2–#3, #5–#7, #8–#9; sh09 #2–#3, #6–#7) · Alta.** En `Short.tsx` cada plano arma su pieza con `t` desde su propio comienzo: «la ficha se queda y suma una línea», «las barras igual, se agrega 59 %», «el camino igual con un sello» se vuelven una pieza nueva que se reescribe desde cero (barras que vuelven a crecer, ficha que se vuelve a teclear). Eso es lo contrario de «tableros que acumulan» (§8) y duplica la carga. Cambio: **un solo plano que cubra todas las frases del párrafo**, con beats nombrados (`l0..`, `p0..`, `b0..`, `h0..`) que caigan en cada palabra. La lista exacta de planos a fundir está en cada short.

**11. Motor: las piezas pueden superponerse pero no se coordinan en pantalla (sh03 #9, sh02 #7, sh08 #8–#9, sh06 #4 y #10) · Alta.** Cada pieza se pinta en un `top` absoluto propio (`Cita` 470, `Palabra` 560, `Persona` 380, `Ficha` 560, `Cifra` 430, `Cadena` 360…). El guion pide «la cita sigue y se completa + palabra PERDIÓ + sello sobre la persona» o «la persona se queda y se suma una ficha»: dos piezas encima de otra en la misma zona. Regla: **un plano = una pieza** (más un sello de la pieza nueva en una esquina reservada). Todos los casos de superposición del guion se reescriben abajo como un plano o como dos planos en secuencia.

**12. Motor: los subtítulos repiten la portada y la palabra clave en el mismo instante (sh01 #1, sh03 #10, sh08 #1; sh01 #8, sh02 #14, sh03 #9, sh04 #7) · Alta.** `Portada` pone la pregunta a 104 px; el subtítulo a 74 px dice la misma pregunta palabra por palabra, dos veces en pantalla. Con `Palabra` pasa igual (INAGOTABLE a 154 px y de nuevo en el subtítulo). Es redundancia total (principio de redundancia; P2). Cambio en `Subtitulos.tsx`/`Short.tsx`: ocultar los subtítulos mientras haya un plano `portada` o `palabra` (`planos.some(p => (p.tipo==='portada'||p.tipo==='palabra') && t>=p.desde && t<p.hasta)`), o un `props.sinSubtitulos:true` por plano. En portada y palabra la gráfica manda; en el resto los subtítulos se quedan. Las portadas son además el primer cuadro del feed, que se lee sin sonido: ahí el texto grande ya cumple la función del subtítulo.

**13. Motor y guion: citas largas más subtítulos más voz (sh01 #9, sh02 #6, sh03 #8) · Alta.** `Cita` a 64 px cursiva: la de sh01 #9 son 118 caracteres para 4,2 s (a 17 caracteres/s harían falta 6,9 s); la de sh02 #6, 135 caracteres para 5,6 s (7,9 s); la de sh03 #8, 108 caracteres para 7,5 s. Mientras tanto la voz y el subtítulo dicen una paráfrasis de lo mismo: tres canales verbales simultáneos. Cambios: (a) citar solo el fragmento textual que sostiene el dato (la cita parcial sigue siendo textual): sh01 #9 → «estimados preliminares, obviamente sujetos a revisión» (53); sh02 #6 → «el alargar estos días para poder completar la tarea» (51); sh03 #8 se queda (108 caracteres, plano de 8,2 s: cumple); (b) ocultar subtítulos mientras la cita tenga ≥ 60 caracteres, o pasar a `Cita` un beat `subraya` justo en la palabra que la voz dice.

**14. Motor: `Cita` no se «completa» (sh03 #8–#9) · Alta.** El texto aparece entero a los 0,6 s (la docstring dice «frase por frase» pero el código no lo hace). Si el texto incluye «y perdió», el short destripa el giro 8 s antes de que la voz lo diga. Cambio: ver hallazgo 21 (sh03).

**15. Motor: `Final` ignora `actual` si es texto y no deja leer el índice · Media.** El guion pasa `actual:"Ulloa contra la red"` y la pieza hace `num(props.actual, 0)`: siempre 0, o sea siempre se enciende el primer capítulo. Los rótulos de la cinta van a 20 px (ilegibles en el celular y bajo el mínimo de 28 px de P11/P13). Cambio: que el constructor pase el índice numérico del capítulo y que `Final` suba la cinta a 26 px o limite a 4–5 capítulos visibles. `capitulos:[...]` sigue sin llenar en todo el guion.

**16. Motor: `Portada` subraya el acento a los 0,15 s, no en su palabra (sh01 #1, sh03 #10, sh08 #1) · Baja.** El subrayado rojo corre de 0,15 a 0,65 s; la palabra «baja» llega a ~2,6 s de un plano de 3,1 s. Cambio: `beats.acento` en `Portada` (por defecto 0,15). En sh08 #1 el acento es «sin pagar» pero el beat dice «impuesto»: unificar.

**17. Motor: `Ruta` no sabe representar lo que sh05 #8 y sh09 #8 piden · Media.** (a) El objeto es barco, moneda o carta; sh05 #8 lleva «mercurio desviado» con una moneda: el referente es otro (un líquido). Agregar `objeto:"gota"` (círculo plateado). (b) «El almacén del rey queda sin tocar» no se puede dibujar (solo dos nodos): quitarlo de la pantalla o poner `etiqueta:"NO AL ALMACÉN DEL REY"`. (c) «Ruta de ida y vuelta» (sh09 #8): `Ruta` es de un solo sentido; usar la misma ruta del #1 con la etiqueta «VENDE Y PRESTA».

**18. Motor: `Barras` no tiene un hueco para el porcentaje; las dos tablas «lado a lado» no caben (sh06 #7, #9, #10) · Media.** La pieza solo imprime `texto` bajo cada barra y es una sola tabla de 860 px. Cambio: poner el porcentaje dentro de `texto` de la barra («2,0 M · ≈ 59 %», «2,0 M · 4 %»), fijar `max` por tabla (3,4 y 48) y, en vez de «dos tablas lado a lado», cerrar con una `Cadena` de dos pasos (ver sh06 #10).

**19. Motor: `Cadena` con 4 pasos se sale de la zona útil · Media.** `alto = min(190, 760/n)`: 4 pasos = 760 px más título desde y = 360 → 1200 (>1160). Cambio: `alto = min(190, 680/n)` y máximo 4 pasos por plano. Se usa en la propuesta de sh09 #2–#3.

**20. Todos los shorts · Media · Respiros de 1,0–1,2 s tras el dato fuerte.** §8 pide 1,5–3 s de respiro con la imagen terminada a la vista. Cumplen sh01 (1,6), sh02 (2,2), sh03 (2,0) y sh04 (1,8). Quedan cortos sh05 (1,2), sh06 (1,2), sh07 (1,2), sh08 (1,2) y sh09 (1,0). Cambio: subir a 1,5 s (+0,3 s por short, a costa de la pausa por defecto de otros puntos o de 0,3 s de la cola), y en sh09 a 1,5 s.

### B. Por short

#### sh01 · «Ninguna época de corrupción baja»

Idea que debe poder decir: «un historiador calculó la corrupción década por década y nunca halló una época baja». Con los cambios, sí. Flujo bien pensado (pregunta → autor → cuenta → 0 → cautela). Los puntos débiles son la carga de los primeros 17 s y el último plano.

**21. sh01 #1 y #2 · Media · La pregunta se dice y se escribe a la vez, y el nombre llega por pantalla antes que por voz.** Subtítulo y portada duplicados (hallazgo 12). La ficha de `Persona` (3,9 s) muestra «Alfonso W. Quiroz» mientras la voz solo dice «un historiador limeño»: el nombre no se dice nunca en todo el short (aparece solo en rótulos). Cambio: `Persona` con `beats.datos` en la palabra «limeño» (≈ 1,3 s del plano) para que el nombre entre cuando ya se oyó «historiador»; sin foto (la inicial A en el óvalo). Dato nuevo en pantalla, no en voz.

**22. sh01 #4 · Alta · Ficha que desborda y llega tarde.** 39 caracteres en la tercera línea (hallazgo 9). Cambio exacto: `ficha {lineas:["LIMA · NOV. 2000","FUJIMORI Y MONTESINOS","CAYÓ EL RÉGIMEN"], nota:null}` con beats `l0:0.1`, `l1:2.4` (palabra «Fujimori»), `l2:3.6` (palabra «cayó»). La cita del prefacio («abundantes fuentes históricas») pasa a la referencia P12, no a rótulo.

**23. sh01 #5 · Media · «Colonia» en el primer hito no coincide con lo que se ve.** El hito 0 dice «COLONIA · fin del virreinato» y el 1 «1820 · primera década»; la serie del #10 empieza en 1820, no en la colonia. Cambio: `hitos:[{anio:"1820",texto:"primera década"},{anio:"2000",texto:"última"}]` (2 hitos, 360 px), con `h0` en «colonia» y `h1` en «dos mil». Menos datos nuevos y sin la contradicción «colonia = 1820». Con hallazgo 3 desaparece el hito fantasma de y = 1360.

**24. sh01 #6–#7 · Media · El cero llega por una casilla vacía invisible.** El #7 pide «el espacio de un cuarto paso queda vacío (sin dibujar)»: el espectador no ve nada, así que la palabra «ninguna» no tiene imagen (violación de «cada imagen con su palabra»). Cambio: un solo plano (23,0–28,4) con `Cadena {pasos:["MODERADA","ALTA","MUY ALTA","BAJA"]}` donde el cuarto paso va punteado y con su texto «BAJA · NINGUNA» y entra en `p3` = «ninguna» (nuevo prop `ultimo_vacio:true`: borde punteado, sin relleno). El #7 deja de ser un plano sin imagen y el #8 («0») es el remate.

**25. sh01 #8 · Baja · Cumple.** Palabra «0» a 230 px, respiro 1,6 s con el 0 quieto, sin música, un solo sfx. Conservar. Solo: subtítulo oculto (hallazgo 12) para que el 0 quede solo.

**26. sh01 #10 · Alta · La serie entra en 5,4 s y nadie le explica los ejes.** 18 puntos nuevos con una banda inventada por nosotros («menos de 1 %»: el propio guion marca VERIFICAR, y dos puntos de la serie son 1,0 y 1,1, justo en el borde). Un espectador no puede decir «qué mide cada punto» ni «por qué la banda está vacía». Cambios en el spec de la pieza `serie`: (a) eje con solo tres marcas: «1820», «1900», «1990», y el rótulo «% DEL PBI» (fijo, no cuenta como rótulo nuevo); (b) sin valores sobre los puntos; (c) entrada por tres tandas de 6 puntos al compás de «cambiaban», «subía o retrocedía», «nunca» (3 tics); (d) banda «BAJA» sin cifra de umbral: solo la franja punteada y vacía con el rótulo «BAJA · NINGUNA» (se resuelve el VERIFICAR quitando el número); (e) como los puntos 1,0 y 1,1 tocan el borde de la banda, dibujarla por debajo de 1,0 (por ejemplo por debajo de la línea de 0,5) o declarar la excepción en el guion. Antes de renderizar, confirmar con Gerson que «ninguna baja» y los 1,0 del cuadro no se contradicen a simple vista.

#### sh02 · «Los días extra»

Idea que debe poder decir: «Quiroz murió corrigiendo la traducción de su libro; el libro salió meses después». Es la pieza más emotiva y la que menos enseña: no hay idea del libro, solo del hombre (decisión editorial de Gerson, aceptable como gancho de serie). Cuidar que no se vuelva un obituario recargado.

**27. sh02 #1 · Alta · El nombre completo aparece antes que la voz y arruina el giro (el nombre «recién llega al final»).** La `Persona` del #1 muestra «Alfonso W. Quiroz, Historiador, 1956–2013» a los 0,3 s, cuando la voz dice «su libro». Se viola P1 y se pierde el efecto del #11 («Se llamaba Alfonso Quiroz Norris»). Cambio: #1 con `Ficha {lineas:["LIBRO EN ESPAÑOL","2013"]}` (nada de nombre) y la `Persona` solo en el #11, con `beats.datos` = «Quiroz» (≈ 0,9 s del plano).

**28. sh02 #2–#4 · Alta · Tres fichas que se reescriben.** Un solo plano 2,4–9,4 con `Ficha {lineas:["NUEVA YORK","PRUEBAS DE IMPRENTA","TRADUCCIÓN AL ESPAÑOL"], nota:null}` y beats `l0:0.0` (Nueva York), `l1:1.9` (pruebas), `l2:4.4` (traducción). Quitar la nota de Sloan-Kettering (dato nuevo que no se dice).

**29. sh02 #5 · Baja · «La ficha se atenúa 40 %» no existe en las piezas.** Quitar la instrucción; el plano 2–4 termina en su `hasta` y sale con el fundido de 0,25 s.

**30. sh02 #6–#7 · Alta · Cita de 135 caracteres, más una ficha encima, más una paráfrasis en voz y subtítulo.** Un solo plano 12,4–21,3 con `Cita {texto:"el alargar estos días para poder completar la tarea", fuente:"Quiroz · Agradecimientos, p. 35", subrayado:"alargar estos días"}`, `subraya` en «alargaron». Quitar «NACE SU HIJO» de pantalla: la frase del hijo está marcada [VERIFICAR] y la voz ya la dice (si Gerson prefiere verlo, rotular solo «AGRADECIMIENTOS · P. 35»).

**31. sh02 #8 · Alta · La cifra del año.** Ver hallazgos 5 y 6. Cambio exacto: `cifra {de:2013, a:2013, anio:true, etiqueta:"MURIÓ · ENERO", sub:"2 de enero de 2013", color:"tinta"}`, `beats.etiqueta` = 21,9, `beats.sub` = +0,4 s. «Fondo oscuro» no existe: el fondo es el de siempre; quitar la instrucción. El silencio de 2,2 s con la cifra quieta sí funciona (respiro tras el dato fuerte).

**32. sh02 #9 · Baja · Línea de dos hitos con textos iguales a la voz.** «Muere» y «sale el libro» repiten la voz. Dejar `hitos:[{anio:"ENERO 2013",texto:""},{anio:"MAYO 2013",texto:""}]` y `h1` en «mayo»: el valor es el intervalo, no la frase.

**33. sh02 #10–#12 · Media · Dos presentaciones de Quiroz y una de Cueto con una cifra que contradice la voz.** La `Persona` se repite en el #10 y se presenta de nuevo en el #11 con otro cargo («Historiador» / «Historiador peruano», 1956–2013 otra vez): doble presentación (P3). Un solo plano 27,3–33,4 con la `Persona` y `beats.datos` en «Quiroz» (hallazgo 27). La ficha de Cueto dice «amigo desde poco antes de cumplir 16 años» y la voz «desde los quince años»; quitar la nota (queda «MARCOS CUETO · PRÓLOGO DEL LIBRO»).

**34. sh02 #13–#14 y tarjeta · Baja · La palabra se dice y se escribe tres veces seguidas.** Subtítulo, `Palabra` y título de la tarjeta final dicen «inagotable» en menos de 3 s. Con el hallazgo 12 queda `Palabra` + tarjeta; cambiar el título de la tarjeta por «Quiroz, el hombre» o el nombre del capítulo del largo.

#### sh03 · «El que denunció el fraude fue el acusado»

Idea que debe poder decir: «Ulloa denunció fraudes en Huancavelica, lo acusaron de lo mismo y perdió». Es el short con mejor estructura de causa. Fallas: la cita revela el giro, el sello ACUSADO se usa dos veces y la lista de datos es la más cargada de los de contenido narrativo.

**35. sh03 #1 · Media · El sello ACUSADO cae en «es él», y otra vez en #9.** `Persona` ya admite `sello`; en #1 usar `sello {texto:"ACUSADO", color:...}` con `beats.sello` = «es él». P11 pide tinta negra sobre parche; el `Persona` actual lo pinta en el rojo de la paleta (rojo = culpa) con borde de 8 px sobre la tarjeta. Cambio: pasar `sello.color` a la tinta (`#1e1712`) sobre parche de papel (`#efe7d6`, 88 %) en la pieza `sello` nueva y usarla en vez de la de `Persona`; y **quitar el sello del #9** (ver hallazgo 38): en «y perdió» el que aparece no es la condena (Ulloa no fue condenado en el relato) y `Persona` ya salió 40 s antes.

**36. sh03 #2–#3 · Alta · Una ficha que se reescribe y una línea de 29 caracteres.** Un solo plano 5,9–14,4: `Ficha {lineas:["HUANCAVELICA","1758","FRAUDES EN RENTAS"], nota:null}` con `l0:0.0` (Huancavelica), `l1:1.2` (cincuenta y ocho), `l2:3.6` (fraudes). «Rentas del rey» se dice en voz.

**37. sh03 #4 · Media · La cadena marca el último paso en rojo y el primer paso entra tarde o equivocado.** (a) `ultimo_rojo:true` pinta «LO ACUSAN DE LOS MISMOS DELITOS» con relleno rojo: rojo = culpa; aquí sugiere que Ulloa es el culpable. Cambio: `ultimo_rojo:false`. (b) Los beats declarados («p0 Amat», «p1 investigaciones», «p2 los mismos delitos») no corresponden a los pasos: p0 es «ULLOA DENUNCIA». Cambio: `p0` al comienzo del plano (recuerda lo ya dicho, 0,3 s), `p1` en «Amat y Holgado», `p2` en «los mismos delitos». Amat y Holgado aparecen en el paso 1: nombres nuevos (dos) en 8 s.

**38. sh03 #5–#6 · Alta · La cifra de 10 000 llega 5 s antes de la voz; «SEGÚN ULLOA» se cambia a papel (no existe).** Un solo plano 23,4–32,7: `cifra {a:10000, de:8000, etiqueta:"PESOS · SOBORNO ACOSTUMBRADO", sub:"según Ulloa", size:200}` con `beats {etiqueta:3.0, cuenta:5.4, sub:0.2}`: la cautela «según Ulloa» entra primero (voz: «Según Ulloa…»), el número en «diez mil». Quitar «pasa a papel».

**39. sh03 #7 · Media · Fecha 1764 que sobra.** Con `escala:0` (hallazgo 4) funciona, pero es un dato nuevo que no aporta al giro. Candidato a recorte (hallazgo 1). Si queda: `Linea {hitos:[{anio:"1758",texto:"llega"},{anio:"1764",texto:"deja el Perú"}], escala:0}`.

**40. sh03 #8–#9 · Alta · La cita revela «y perdió» y la pantalla pone tres cosas en el mismo cuadro.** Hallazgos 11 y 14. Cambio exacto: #8 `Cita {texto:"Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales,", fuente:"Quiroz, pp. 83–84", subrayado:null}` sin «y perdió»; #9 plano propio `Palabra {texto:"PERDIÓ", sub:"Quiroz, pp. 83–84", color:"papel"}` desde 44,2 s, con la cita saliendo en el último 0,25 s del #8. Ningún sello en el #9. El hueco de 0,68 s entre f11 y f12 queda con la cita a la vista, y la palabra entra con «perdió»: el efecto de silencio de 2 s (confirmado por Gerson) se conserva.

**41. sh03 #10 · Baja · Portada duplicada con subtítulos.** Hallazgo 12.

#### sh04 · «Hasta el cargo de virrey se vendía»

Idea que debe poder decir: «los cargos se vendían; quien pagaba, lo recuperaba desde el puesto; Quiroz lo llama premio». Bien armada: ejemplo concreto → concepto → causa → mecanismo → palabra. El respiro tras «murió antes de llegar» (1,2 s) y tras «premio» (1,8 s) están donde deben.

**42. sh04 #1 · Alta · Cifra de 250 000 pesos.** Hallazgos 5, 6, 7. Cambio exacto: `cifra {de:200000, a:250000, size:200, etiqueta:"VIRREY DEL PERÚ", sub:"conde de Cañete", color:"tinta"}`, `beats.cuenta` en «doscientos cincuenta mil». La década de 1690 sale de pantalla (dato que no se dice).

**43. sh04 #2 · Media · Sello que repite la frase.** «MURIÓ ANTES DE LLEGAR» es la frase de la voz, y el subtítulo la dice a la vez. Cambio: sello con una palabra, «MURIÓ», y el subtítulo se queda: es el único texto nuevo en el cuadro.

**44. sh04 #4 · Media · Falta la autoría en pantalla.** La voz dice «Según Quiroz», y el título de la cadena es solo «POR QUÉ SE VENDÍAN». Cambio: `titulo:"SEGÚN QUIROZ · POR QUÉ SE VENDÍAN"` (cautela del autor visible: P15).

**45. sh04 #5 · Baja · Fecha exacta no dicha.** «12 DE NOVIEMBRE DE 1660» agrega un dato. Dejar solo «CARTA ANÓNIMA · 1660» (la voz dice mil seiscientos sesenta). Y como el dato central, «el que compraba un cargo también vendía», no tiene imagen, la ficha mantiene `nota:"según Quiroz"`.

**46. sh04 #6 · Media · Hito de 1633 que no se dice, con VERIFICAR.** El guion declara [VERIFICAR 1633] y CLAUDE.md pide cerrar los VERIFICAR antes de renderizar. Cambio: quitar 1633; dejar un solo hito `Linea {hitos:[{anio:"1812",texto:"se abolió"}]}` o, mejor, `Ficha {lineas:["SE ABOLIÓ","1812"]}`. Una línea de tiempo de un solo punto no enseña nada.

**47. sh04 #7 y #8 · Baja · Cumplen.** `Palabra` PREMIO (con subtítulo oculto) y `Cadena` con el último paso en rojo (culpa de verdad: el que recupera lo pagado). Una duda: «lo que el virrey ganaba ilegalmente» en el `sub` es de nosotros (p. 122): confirmar que Quiroz lo llama así.

#### sh05 · «La plata que no pagaba al rey»

Idea que debe poder decir: «una piña era plata sin quintar; saltarse la fundición era el fraude; el rey perdía dos veces». Es la que más depende de piezas nuevas (camino, sello) y la de mayor riesgo de vocabulario: en los primeros 19 s se definen 6 términos (piña, no legal, fundición, barra, quinto real, quintar) y cada uno nuevo se necesita para entender el siguiente.

**48. sh05 #3–#6 · Alta · Cuatro planos de `camino` que se reescriben.** Un solo plano 7,7–22,4 con `camino {pasos:["PIÑA","FUNDICIÓN OFICIAL","BARRA"], salta:null}` y beats `p0:0.0`, `p1:0.5` («fundición»), `p2:2.2` («barras»), `quinto:3.9` («quinto real»), `sello:7.0` («sello»), `veda:10.8` («prohibía vender»). La leyenda del #6 («ANTES DE QUINTAR: NO SE VENDE») repite la voz: sustituir por un candado o una tachadura sobre «VENTA» (pieza `camino` con `tachado:"VENTA"`) sin texto. El rótulo «EL REY COBRA SU PARTE · EL QUINTO REAL» (37 caracteres) repite la frase: dejar «QUINTO REAL».

**49. sh05 #2 · Media · El sello NO LEGAL sale 0,4 s antes de que se explique lo que significa.** Está en su palabra («legal»): bien. El problema es que la lámina de la piña (única imagen) se queda debajo: `Lamina` y `sello` en el mismo plano. Cambio: el sello en la esquina inferior derecha del cuadro, tinta negra sobre parche; no sobre la imagen.

**50. sh05 #8 · Media · «Según Ulloa» sin presentar y mercurio como moneda.** Ulloa aparece sin cargo ni nombre completo en este short (el que viene de sh03 lo conoce; el del feed no). Hallazgo 17 para el objeto. Cambio: `etiqueta:"SEGÚN ULLOA · GOBERNADOR DE HUANCAVELICA"` y objeto `gota`. Quitar «el almacén del rey queda sin tocar».

**51. sh05 #9 · Alta · El «paso saltado» no está en la lista de pasos.** El guion pone `pasos:["MERCURIO DESVIADO","PIÑA SIN REGISTRAR","PLATA SIN QUINTAR"], salta:"FUNDICIÓN OFICIAL"` pero «FUNDICIÓN OFICIAL» no es un paso: no hay qué punteado en rojo. Cambio: `pasos:["MERCURIO DESVIADO","PIÑA SIN REGISTRAR","FUNDICIÓN OFICIAL","PLATA SIN QUINTAR"], salta:"FUNDICIÓN OFICIAL"` (4 pasos, alto 170: hallazgo 19). Mejor aún: continuar el plano de #3–#6 con dos carriles (legal arriba, ilegal abajo) para que el espectador **vea el mismo camino con el salto**, no un tablero nuevo.

**52. sh05 #11 · Media · «Dos barras de papel que caen» no existe.** `Barras` solo crece y pide valores. Cambio: `Cadena {titulo:"EL REY PERDÍA DOS VECES", pasos:["EL QUINTO DE LA PLATA","EL IMPUESTO DE LA MERCANCÍA"], ultimo_rojo:false}` con `p0` en «quinto» y `p1` en «impuesto»: acumula, cierra el párrafo con la idea junta y se puede construir hoy.

**53. sh05 · Media · Prueba de transferencia.** Preguntar a alguien que no vio el largo: «si una piña se vende antes de la fundición, ¿qué le falta al rey y a qué se llama?» Si no sale «el quinto» y «quintar», hay que recortar (por ejemplo, la barra con sello: f13 baja de 3 a 2 términos).

#### sh06 · «Dos millones, dos medidas»

Idea que debe poder decir: «los mismos 2 millones son casi 6 de cada 10 pesos del gasto o 4 de cada 100 del PBI». Es el mejor diseño: una cifra, una base cada vez, nunca los dos porcentajes juntos sin su base. Los problemas son de ejecución.

**54. sh06 #1 · Media · «VIRREINATO DEL PERÚ» a 62 px desborda y la nota repite la voz.** Cambio: `ficha {lineas:["DÉCADA","1750–1759"], nota:null}`; «cuando Ulloa llegó a Huancavelica» se queda en la voz.

**55. sh06 #2–#4 · Alta · La pregunta tapa la cifra, y «vuelve chica» no existe.** El #3 reemplaza la cifra por la palabra «¿MUCHO O POCO?» justo cuando la pregunta necesita de referente la cifra de 2,0 M. Cambio: **un solo plano 5,9–16,6** con `Cifra` de 2,0 M quieta (cuenta en «dos millones», sub «promedio de la década · estimado de Quiroz»), sin `Palabra` ni «vuelve a la izquierda». La pregunta queda en voz y subtítulo.

**56. sh06 #5–#7 · Alta · Tres planos de barras que se reescriben.** Un solo plano 17,0–31,5: `Barras {titulo:"CONTRA EL GASTO", max:3.4, barras:[{etiqueta:"GASTO DEL GOBIERNO", valor:3.4, texto:"≈ 3,4 M", color:"papel"},{etiqueta:"LO DESVIADO", valor:2.0, texto:"2,0 M · ≈ 59 %", color:"ocre"}]}` y beats `b0:0.9` («gasto»), `b1:8.6` («seis»). La barra de lo desviado cubre el 59 % del ancho: el espectador ve la proporción antes del número. «≈ 3,4 M» porque la voz dice «unos tres millones y medio» y el cuadro 1.2 dice 3,4: así no hay contradicción visible entre voz y pantalla.

**57. sh06 #8–#9 · Alta · Misma fusión con otra escala.** Un solo plano 31,9–44,2: `Barras {titulo:"CONTRA EL PBI", max:48, barras:[{etiqueta:"PBI DEL VIRREINATO", valor:48, texto:"48 M", color:"papel"},{etiqueta:"LO DESVIADO", valor:2.0, texto:"2,0 M · 4 %", color:"ocre"}]}`, `b0` en «PBI», `b1` en «cuatro» (la barra de 36 px de ancho es el dato fuerte: respiro de 1,2 s, pasar a 1,5 s: hallazgo 20). El rojo no se usa: aquí no hay culpa.

**58. sh06 #10 · Alta · Dos tablas lado a lado no caben.** Cambio: `Cadena {titulo:"LOS MISMOS 2,0 M", pasos:["CONTRA EL GASTO · ≈ 59 %","CONTRA EL PBI · 4 %"], ultimo_rojo:false}` con `p0` en «los mismos dos millones» y `p1` en «dos cosas de tamaño muy distinto». Es la imagen que junta lo dicho (§8) y cada porcentaje lleva su base en la misma línea.

**59. sh06 #11 · Media · La ficha desborda y el subrayado no existe.** «PROVISIONAL Y CONSERVADOR» = 25 caracteres + cuadrito. `Ficha` no subraya. Cambio: `Cita {texto:"de modo conservador", fuente:"Quiroz, p. 122 · cálculo provisional", subrayado:"conservador"}` con `subraya` en «por lo bajo» (≈ 3,2 s). Es textual (fragmento) y usa la pieza que sí subraya.

#### sh07 · «Prometió devolver 100 y recibió 75»

Idea que debe poder decir: «el Perú prometió devolver 100 libras y recibió 75; por eso un abogado dijo que era nulo». El 1826 es una segunda idea.

**60. sh07 #1 · Alta · La cuadrícula invade los subtítulos y las monedas caen 1 s antes que la voz.** Hallazgo 2. Beats: `marca` (caen) por defecto 1,6 s y la voz dice «setenta y cinco» a ~2,7 s: `beats.marca:2.5`. La leyenda de las monedas caídas dice «LIBRAS», que no significa nada: `etiqueta_quitadas:"NO LLEGAN"`, `etiqueta_quedan:"LLEGAN 75"`. Sujeto: la voz dice «recibe» sin decir quién; `etiqueta:"EL PERÚ PROMETE DEVOLVER 100"` (el mismo gancho, con sujeto).

**61. sh07 #2–#3 · Media · Dos fichas que se reescriben y una nota que repite la voz.** Un solo plano 4,2–11,7: `Ficha {lineas:["LONDRES","OCTUBRE 1822","EN GUERRA CON ESPAÑA"], nota:null}` con `l0:0.0`, `l1:1.1`, `l2:3.4`. «Primer préstamo extranjero del Perú» queda en voz.

**62. sh07 #4 y #5 · Baja · Cumplen.** El bono se define antes de usarlo (concepto → ejemplo) y la `Cadena` acumula. La `Ruta` con carta: confirmar que el objeto vaya de Perú al comprador (el papel) y la moneda del comprador al Perú; hoy un solo objeto sirve a dos sentidos.

**63. sh07 #7 · Media · El rótulo del cuadro suma tres cifras, y `Unidades` no tiene dónde ponerlas.** «75 LLEGAN · 100 SE DEBEN · 6 %» = 3 datos en un rótulo (repetidos, pero con 3 a la vez). `Unidades` solo tiene `etiqueta`, `etiqueta_quedan` y `etiqueta_quitadas`. Cambio: `etiqueta:"SE DEBEN 100 · 6 % AL AÑO"`, `etiqueta_quedan:"LLEGAN 75"`, `etiqueta_quitadas:"NO LLEGAN 25"`. Y que la caída (#1, `caen`) y el teñido (#7, `tiñe`) no signifiquen cosas distintas con una misma cuadrícula: usar `tiñe` en ambos, o `caen` en ambos.

**64. sh07 #8 · Media · Sello sobre la cuadrícula.** Mantener el sello en una esquina libre (hallazgo 49). «NULO EN LA PRÁCTICA» repite la voz; sustituir por «NULO» y rotular debajo «ABOGADO DE LA CORONA BRITÁNICA».

**65. sh07 #9 · Alta · Hitos de 1825 y 1826 se pisan.** Hallazgo 4. Cambio: `escala:0`, con `h0` en «veinticinco» y `h1` en «veintiséis». Además la secuencia nulo → bolsa → impago sugiere causa (la propia nota del guion lo evita en voz pero no en pantalla): rotular el segundo hito solo «1826 · DEJA DE PAGAR» y el primero «1825 · CAE LA BOLSA», sin flecha causal.

**66. sh07 · Media · No hay palabra clave quieta.** El guion declara «75» como palabra clave, pero ningún plano usa `Palabra`. Dos caminos: (a) retirar la declaración (es válido: el sello NULO y la cuadrícula cumplen); (b) agregar `Palabra {texto:"75", sub:"de cada 100 libras"}` en el respiro del #7 (la cuadrícula tendría que irse; dejar el sello como remate). Recomiendo (a).

#### sh08 · «La plata que salía por mar»

Idea que debe poder decir: «el minero vendía la plata piña a un comerciante, que la subía a un barco de guerra extranjero y salía sin pagar nada; un diario de 1825 lo cuenta». Muy buena por tener una prueba concreta.

**67. sh08 #4 · Alta · La imagen ilustra lo contrario de lo que dice.** `compartido/imagenes/expediente/escenarios/mineria/barra-marcada.png` es, según `videos/005-la-plata-y-el-mercurio/fuentes.md` (línea 674), una barra con la marca de escudo coronado, o sea una barra **ya marcada**; el pie dice «PLATA PIÑA · SIN SELLAR». Es el referente equivocado (coherencia; P15). Cambio: usar `005-la-plata-y-el-mercurio/imagenes/higgsfield/obj-plata-pina.png` (la misma del sh05, un cono de plata esponjosa) y el pie «PLATA PIÑA». Si no se quiere imagen, quitar la `Lamina` y apoyarse en el rótulo.

**68. sh08 #2–#3 · Baja · Dos planos de ficha casi iguales (4,2–6,8 y 7,1–8,6).** Un solo plano 4,2–8,6: `Ficha {lineas:["CONTRABANDO"], nota:"según Quiroz"}`.

**69. sh08 #5–#7 · Alta · Tres tableros para un mismo recorrido.** Cadena (minero → impuesto → venta), `camino` (con salto) y `Ruta` (comerciante → barco). El espectador tiene que reconstruir en la cabeza que el mismo minero y la misma plata viajan por los tres. Un solo plano 14,1–26,0 con `camino {pasos:["MINERO","COMERCIANTE","BARCO DE GUERRA EXTRANJERO","SALE DEL PAÍS"], salta:"IMPUESTO AL ESTADO"}` (con el paso «IMPUESTO AL ESTADO» dibujado como casilla que se salta, en punteado rojo) y beats `p0` («minero»), `salto` («antes»), `p1` («comerciante»), `p2` («barco»), `p3` («sin pagar nada»). El rótulo «SIN PAGAR NADA» pasa a ser el texto del último paso y es la palabra clave real del short.

**70. sh08 #7 y #11 · Alta · El sello NO LEGAL está en la frase equivocada.** Cae en «sin contratiempos» (el cierre), pero el dato fuerte es «sin pagar nada» (#7). Cambio: el sello NO LEGAL cae en «sin pagar nada» (con su respiro de 1,2 s, pasar a 1,5 s: hallazgo 20) y el #11 queda con la ruta completa a la vista y sin sello; así el sello no acusa a «sin contratiempos».

**71. sh08 #8–#9 · Alta · Persona y ficha se pisan.** La tarjeta `Persona` ocupa y = 380–1080 y la ficha va en y = 560. Un solo plano 27,2–35,1: `Persona {nombre:"Heinrich Witt", cargo:"Comerciante alemán", rotulo:"WITT", nota:"Su diario · 4 de julio de 1825"}` con `beats {datos:0.4, nota:3.9}` (la nota llega en «arriero»). Esa fecha no se dice en voz: dato nuevo en pantalla (hallazgo 1), conservable porque es el que prueba el relato.

**72. sh08 #1 y #10 · Baja · Portada con acento en «sin pagar» pero beat en «impuesto»; ruta con la misma forma que el #7.** Hallazgo 16. El #10 repite la forma del #7 (barco que sube): como es la evidencia que confirma el mecanismo, es válido, pero rotular el nodo A como «AREQUIPA · EL ARRIERO» y no «A BORDO».

#### sh09 · «El que vendía el guano era el que prestaba»

Idea que debe poder decir: «el consignatario vendía el guano y además prestaba al Estado; de cada 100 pesos de guano, 25 se pagaban con papeles que valían ≈ 5». El dato fuerte está al final; la primera mitad es vocabulario.

**73. sh09 #1 · Media · «El guano» nunca se presenta.** La voz y la pantalla suponen que el espectador sabe qué es el guano y por qué importaba al Estado. La voz no se cambia. Cambio mínimo: el título del short en YouTube («… el guano, el abono que sostenía al Estado») y un rótulo fijo en el primer plano `ruta` con `sub:"vende el guano del Estado"` (no inventa dato: ya lo dice el #2).

**74. sh09 #2–#3 · Alta · Ficha con una nota que es la voz, y una cadena aparte.** La `nota` de 58 caracteres repite la frase y la cadena del #3 empieza otra vez. Un solo plano 5,3–16,9: `Cadena {titulo:"EL CONSIGNATARIO", pasos:["VENDE EL GUANO","COBRA COMISIÓN","CARGA LOS GASTOS AL ESTADO","ADELANTA PRÉSTAMOS"], ultimo_rojo:false}` con `p0` («vendía»), `p1` («comisión»), `p2` («gastos»), `p3` («adelantos»); 4 pasos y alto 170 (hallazgo 19). Es el tablero que acumula del short; «consignatario» va en el título (término primero, P14).

**75. sh09 #4 · Alta · Persona con VERIFICAR y una inicial que parece retrato.** El guion marca [VERIFICAR el nombre antes de ponerlo] y la `Persona` sin nombre pondría una «D» enorme dentro del óvalo, como si fuera su retrato. Cambio: `Ficha {lineas:["DIPLOMÁTICO","DE ESTADOS UNIDOS"], nota:"Quiroz, p. 167 n. 105"}` sin nombre propio (las fuentes del guion mencionan «Clay»: si Gerson lo confirma, entra como `Persona` con nombre). No renderizar con VERIFICAR abierto.

**76. sh09 #5 y #6–#7 · Alta · El 25 → ≈ 5 se explica con tres tableros distintos y uno no existe.** `Unidades` (25 teñidas) → `Cifra` 100→20 % → «unidades de 100 → 25 sobre el papel, y el 25 baja a ≈ 5», que no es una pieza. Cambio: (a) `Unidades {total:100, columnas:10, quitadas:25, modo:"tiñe", etiqueta:"GUANO · 100 PESOS", etiqueta_quedan:"EN PLATA 75", etiqueta_quitadas:"EN PAPELES 25"}` con `marca` en «cuarta parte»; (b) `Cifra {de:100, a:20, sufijo:" %", etiqueta:"VALOR DE LOS PAPELES EN LA CALLE", sub:"alrededor de la quinta parte"}` con `cuenta` en «quinta parte»; (c) `Cifra {de:25, a:5, prefijo:"≈", etiqueta:"25 PESOS EN PAPEL VALÍAN"}` con `cuenta` en «unos cinco» y respiro de 1,5 s. Los tres siguen la línea de la voz y el cuadro final dice lo que la voz concluye. Con el hallazgo 2 la cuadrícula ya no tapa los subtítulos.

**77. sh09 #8 · Baja · «Ruta de ida y vuelta» no existe.** Repetir el primer plano `ruta` (consignatario → Estado, «VENDE Y PRESTA») con `etiqueta` en «el que lo vendía»: sirve de bucle visual con el #1 sin pieza nueva.

## Qué conservar

- **Una pieza por idea y el respiro tras el dato fuerte:** «0», «murió», «perdió», «premio», «4 %». Es exactamente lo que §8 pide.
- **El gancho en forma de pregunta o de contradicción** (sh01, sh03, sh06, sh07) y las palabras de cierre cortas.
- **El uso de las cautelas del autor en voz y rótulo** («según Ulloa», «según Quiroz», «estimados preliminares», «provisional y conservador»): son lo que impide que el short suene a verdad sin matices.
- **La regla de una base a la vez en sh06** (cada porcentaje en su tabla). Es el diseño más defendible en el criterio de Mayer (señalización de la base activa, estados persistentes) y el ejemplo para el resto.
- **El color:** rojo solo para culpa; sellos en tinta negra; una palabra clave quieta.

## Qué es evidencia y qué es hipótesis

- **Evidencia (principios con respaldo):** redundancia (los subtítulos más el texto idéntico de portada o palabra no suman: 0,10 en 8/12 comparaciones, y hoy el principio dice «añadir texto no ayuda», no «siempre daña»); contigüidad temporal (la palabra y su imagen en ±0,5 s); segmentación en fronteras de idea; señalización y tableros que acumulan; coherencia (un referente equivocado como la barra marcada, o la moneda por mercurio, es un añadido que desvía).
- **Hipótesis nuestras, por probar:** que ≤ 6 datos nuevos por short sea el umbral correcto (la regla de §8 es por minuto y para el largo); que ocultar los subtítulos en portada y palabra no cueste accesibilidad (los subtítulos son requisito WCAG 1.2.2 si el audio es la única vía: en portada y palabra el texto grande ya cumple, a confirmar con el audio apagado); que 1,5 s de respiro rinda más que 1,2 s.
- **Cómo medir:** prueba con cinco personas que no conocen el tema: tras ver cada short, una pregunta de la escalera («¿qué dijo Quiroz de la corrupción baja?», «¿por qué el 59 % y el 4 % no se contradicen?», «¿qué le faltaba al rey en una piña sin quintar?»). Solo las dos últimas peldaños (diagnosticar y aplicar) cuentan como comprensión.

## Orden sugerido de trabajo

1. Motor: hallazgos 2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 16, 17, 18, 19 (un solo cambio de código por pieza). Después, las tres piezas nuevas (`serie`, `sello`, `camino`) con los ajustes de 26, 35, 51 y 69.
2. Guion: fusionar planos (10, 11), arreglar los referentes (67, 70, 75), acortar fichas y citas (9, 13), dar `beats` numéricos a todo (5).
3. Decidir con Gerson: el tope de datos por short (1), el sello en el #9 de sh03 (35), la banda «BAJA» sin cifra (26), recortes opcionales de frases (1).
4. Reconstruir con `scripts/shorts_construir.py`, sacar cuadros por plano (rejilla de §5), comprobar que ninguna pieza pase de y = 1160 ni de x = 940 y volver a contar datos por minuto.
