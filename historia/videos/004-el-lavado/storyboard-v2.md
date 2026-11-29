# El lavado · Storyboard (versión 2)

Generado desde `storyboard-v2.json`, con fecha del 29 de noviembre de 2026. Es una propuesta del agente para que la revise Gerson. Parte del guion con los recortes del Escribano ya aplicados (`guion.md`, «Recortes aplicados»). Las duraciones se estiman a 3,2 palabras por segundo, más las pausas del guion y los respiros de montaje (columna «+ s»). Se rehacen cuando exista la voz.

**Episodio:** 10:19 en pantalla, con 91 planos. La cámara está quieta el 74 % del tiempo. Hay 76 bocetos por generar, y 16 planos vienen del animatic 17 A8.

Cómo leer la tabla: **Cámara** dice el tipo y, si se mueve, por qué. **A8** marca los planos que reusan el animatic del laboratorio 17. **Boceto** dice si hay que generarlo («sí»), si basta el animatic («A8») o si comparte el de otro plano. El prompt del boceto, la composición, el movimiento y los rótulos exactos de cada plano están en el JSON.

## Sistema

Viene del storyboard del 0·3 y del animatic de su escena 4, adaptado al Ep. 4.

- Cuatro espacios con función fija: el expediente (la mesa de madera en cenital, desaturada: saturate .5, brightness .8), el lugar (el mapa de Natural Earth del animatic 17, con Lima, París y Londres, y el mapa del Perú del 0·3), el tiempo (la línea de tiempo de la serie, escenas 4, 6 y 7) y el concepto (la pizarra verde de tiza, escenas 3 y 6). Un espacio nuevo entra siempre con un corte, nunca con un fundido largo.
- Papel, tinta y fichas a máquina con cuadrito rojo (gramática de la serie). Los objetos y papeles son PNG en el estilo de grabado de la galería del 0·3, sin texto: las cifras, nombres y fechas los escribe Remotion encima, en tinta o en tiras de cartón.
- Los papeles son opacos y entran y salen con trayecto y sombra; nunca aparecen por fundido en su lugar.
- Un papel por dueño, con su etiqueta corta («ELÍAS · LO QUE PEDÍA», «CONTRATO CON URIBARREN»). La etiqueta acompaña al papel cuando se mueve (decidido por Gerson el 20 de noviembre de 2026).
- Todo texto sobre el fondo va sobre una caja negra sólida al 50 %, sin degradado (decidido por Gerson el 20 de noviembre de 2026).
- Personas reales: medallón redibujado de un retrato de época de dominio público (Elías, Echenique, Torrico, Castilla, Mendiburu). Sin retrato, etiqueta sin cara (Hegan, Iturregui, Huet, Sulivan, Gibbs, Casós, González). Nunca una cara generada.
- Presentación en primer plano solo para quien aparece por primera vez en el episodio y no viene presentado de la serie: en el Ep. 4, solo Mendiburu (plano 1.2). Dura 1,8 s y a los 1,3 s el medallón viaja en arco a su papel.
- Cámara quieta mientras se lee o se escucha un dato. Si la cámara se mueve, los objetos están quietos, y al revés; la excepción son los recorridos, donde la cámara sigue a lo único que viaja (la ruta, la línea de tiempo).
- Respeto en lo humano: las personas esclavizadas y los trabajadores del carguío no se dibujan nunca. La manumisión es un libro de cuentas, sin figuras, cadenas ni cuerpos.

**Lo que progresa.** La pila de 24 vales del 0·3: entra en el gancho con su marca roja de culpa (más de la mitad), la ley de 1857 la borra a medias (0.3), vuelve con la marca entera cuando la junta investiga (5.1) y la ley de tabla rasa la borra del todo (5.11). Al lado progresa el vale: se vuelve bono en el Atlántico (ESC 1 y 2), se mancha y queda debajo del bono (2.15). El rojo hace el camino inverso al del 0·3: allí se acumulaba; aquí se lava.

**Lo que se reserva:**

- La palabra del episodio, *lavar* (2.16), a pantalla completa sobre papel, quieta durante los 2,5 s de pausa más 1 s de montaje. Es la única excepción tipográfica (CLAUDE §1.3).
- El silencio del episodio (5.12): después de «se beneficiaron», 2 s sin música ni ambiente sobre la pila sin marca, más 1 s de respiro de montaje. Es el único.
- La yuxtaposición deliberada (4.9): la página de *El Comercio* de 1853 y el renglón de Elías del libro de 1855, del mismo tamaño y quietos.

**El rojo.** Culpa: la marca de la pila (0.2, 5.1), la ✕ del impago (1.7), la mancha del vale lavado (2.15) y su borrado (0.3, 5.11). Corrector: el subrayado de *El Comercio* (3.6), el renglón de Elías (4.6), las marcas «?» del libro (4.7) y el renglón de González (7.8). Nada más: la flecha de los bonistas (1.8b) es ocre, y la tinta de la guerra civil (4.1), negra.

**El texto.** Solo lo que la voz no dice: fecha exacta, cifra exacta, nombre completo con cargo, fuente. Máximo dos rótulos plenos a la vez; un tercero entra solo si el anterior se atenúa. Las etiquetas de dueño son la excepción declarada (nombran a la persona aunque la voz la diga). Lo que sale de la voz por los recortes del Escribano entra siempre en una pausa o en un respiro de montaje, nunca mientras la voz habla.

**Los recorridos.** La cámara viaja con camino visible en seis momentos, todos con motivo de lugar o de tiempo que dice la voz: la ruta de los préstamos y los pagos (1.6–1.7), la línea de los gobiernos (4.2), la línea de los que volvieron (6.1, 6.3, 6.4) y el salto a 1869 (7.5). Arranca despacio, viaja y frena (solemne o pesado). Al llegar, se abre: 1.10, 5.15 y 6.10.

**El animatic.** Los planos con `"animatic": "17 A8"` ya existen en `historia/laboratorio/muestras/17-animatic-s04/Animatic4A.tsx` (la parte 4.3 del 0·3). Se reusan: su `cambio_animatic` dice qué cambia. Solo llevan boceto si cambia la composición; si cambian solo rótulos, no, porque los bocetos no llevan texto.

## s00 · El gancho

De «la deuda se infló» a «se infló, se investigó y se volvió a pagar». Intensidad 3. Dura 0:38 y la cámara está quieta el 92 % del tiempo.

- **Entra:** Las pruebas de imprenta del capítulo 2 de Quiroz abren el episodio sobre la mesa (gramática de la serie).
- **Sale:** El vale de encima se levanta y la cámara sube: corte J a la carta de 1852 (ESC 1).

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 0.1 | 6,2 |  | situar | Una junta del Estado se pone a revisar la deuda. | LIMA · FEBRERO DE 1855 · JUNTA DE EXAMEN FISCAL | quieta | ausente |  | sí |
| 0.2 | 7,1 |  | marcar | Lo que va a encontrar: más de la mitad de la deuda, irregular. | 12,2 MILLONES DE PESOS · 141 EXPEDIENTES IRREGULARES O ILEGALES | quieta | ausente |  | sí |
| 0.3 | 7,1 |  | borrar | Dos años después, una ley lo devuelve todo a su lugar. | LEY DEL 11 DE MARZO DE 1857 | quieta | ausente |  | sí |
| 0.4 | 10,9 |  | yuxtaponer | El que denunció el fraude también cobró. | DOMINGO ELÍAS · MINISTRO DE HACIENDA · 1855 (+1) | quieta | ausente |  | sí |
| 0.5 | 3,8 |  | preguntar | La pregunta del episodio. | ¿Cómo se le quita la mancha a una deuda? (en tinta) | quieta | ausente |  | sí |
| 0.6 | 3,1 |  | anunciar | La respuesta está en otro lugar. | — | sube: La voz anuncia otro lugar: la cámara sube para salir de la mesa hacia Londres. Arranca despacio y no llega: el corte la recoge en la ESC 1. | `ep4-respiro`, presente, entra baja con «Londres» (arpa sola) |  | sí |

## s01 · De vuelta a Londres

De «Londres ya estaba arreglado» a «el crédito recuperado servía para otra cosa». Intensidad 2. Dura 1:03 y la cámara está quieta el 69 % del tiempo.

- **Entra:** Desde arriba, la cámara baja a otra mesa: la carta de Echenique entra doblada.
- **Sale:** El mapa abierto, quieto, con Lima y Londres a la vista; el canje de la ESC 2 empieza en ese mismo Atlántico.

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 1.1 | 5,9 |  | situar | Una carta del presidente a una casa de Londres. | ECHENIQUE A MURRIETA · LIMA, 10 DE SEPTIEMBRE DE 1852 | quieta | `ep4-respiro`, presente, baja |  | sí |
| 1.2 | 2,5 |  | presentar | Mendiburu entra en la historia. | MANUEL DE MENDIBURU · MINISTRO DE HACIENDA EN 1852 (+1) | quieta | `ep4-respiro`, presente, baja | 17 A8 | sí |
| 1.3 | 8,5 |  | revelar | Una nota al margen dice que eso no va en las memorias. | «Echenique me recomienda a los Murrieta—no resa [sic] esto en las memorias» (+1) | quieta | `ep4-respiro`, presente, baja |  | sí |
| 1.4 | 6,5 |  | situar | Mendiburu va a Londres con poder para negociar. | MINISTRO PLENIPOTENCIARIO EN LONDRES · 1853 | quieta | `ep4-respiro`, presente, baja |  | sí |
| 1.5 | 9,0 |  | enumerar | Dos tareas: rehacer el arreglo de 1849 y mandar afuera deuda de adentro. | 1 · RENEGOCIAR EL ARREGLO DE 1849 (+2) | quieta | `ep4-respiro`, presente, baja |  | sí |
| 1.6 | 4,7 |  | recordar | La deuda externa vino de Londres. | PRÉSTAMO DE 1822 · 1,2 MILLONES DE LIBRAS (+1) | recorrido: La plata viaja, como dice la voz: la cámara arranca en Londres a escala 1,16 y sigue la punta de la ruta hasta Lima (A7). | `ep4-respiro`, presente, baja | 17 A8 | A8 |
| 1.7 | 3,1 |  | cortar | Y se dejó de pagar. | — | recorrido: La misma cámara sigue ahora la ruta de los pagos de vuelta, hasta el corte. | `ep4-respiro`, presente, baja | 17 A8 | A8 |
| 1.8a | 3,4 |  | fechar | En 1849 se arregla, con el guano. | 31 DE ENERO DE 1849 · ARREGLO CON LOS BONISTAS · BONOS NUEVOS AL 4 % (+1) | abre: Antes del recorrido del guano, la cámara se abre para que se vean las islas y Gran Bretaña a la vez (A7). | `ep4-respiro`, presente, baja | 17 A8 | A8 |
| 1.8b | 5,2 |  | mostrar | La mitad del guano vendido en Gran Bretaña paga los bonos. | VENTA EN GRAN BRETAÑA · LIBRAS (+1) | quieta | `ep4-respiro`, presente, baja | 17 A8 | A8 |
| 1.9 | 6,3 |  | definir | Qué es un bono: el vale de la deuda de afuera. | VALE · DEUDA INTERNA (+1) | quieta | `ep4-respiro`, presente, baja | 17 A8 | sí |
| 1.10 | 8,2 |  | juntar | Con crédito afuera, la deuda de adentro podía salir. | — | abre: «Entonces» recapitula: la cámara se abre hasta que se ven juntos Lima y Londres, y queda quieta en la pausa de 2 s. | `ep4-respiro`, presente; sostiene la pausa final | 17 A8 | A8 |

Qué cambia respecto del animatic:

- **1.2.** En A8 la presentación caía sobre el contrato con Uribarren; aquí cae sobre la carta de 1852, y el cargo de Londres pasa al plano 1.4 (la ficha de 1,8 s no alcanza a leerse entera).
- **1.8a.** Sale la cita de Castilla (es del Ep. 2 y la voz ya no la sostiene).
- **1.8b.** La flecha del 50 % pasa de rojo a ocre, y los rótulos de 1849 se atenúan cuando entran los de la venta. La composición no cambia: no hace falta boceto.
- **1.9.** En A8 la comparación del vale y el bono iba en la mesa, antes del mapa; aquí va en el Atlántico, después del arreglo de 1849, y prepara el canje de la ESC 2.

Notas:

- **1.5.** Baja abierta del acta (Imagen n.º 6): las dos tiras repiten la voz. Propuesta del Escribano, para Gerson: `1 · 1849` y `2 · VALES → BONOS`.

## s02 · El lavado

De «un vale manchado» a «un bono limpio que el Estado debe pagar entero». Intensidad 4. Dura 1:47 y la cámara está quieta el 68 % del tiempo.

- **Entra:** Sobre el mismo Atlántico, el vale de la ESC 1 empieza su canje.
- **Sale:** La palabra *lavar* a pantalla completa y quieta; corte a la mesa de *El Comercio* (ESC 3).

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 2.1 | 7,5 |  | mostrar | El primer canje: Hegan cambia vales por bonos. | JOSEPH HEGAN · CONTRATISTA · AGOSTO DE 1852 · 2 MILLONES DE PESOS EN VALES | quieta | `ep4-lavado`, protagonista en los viajes del vale | 17 A8 | A8 |
| 2.2 | 5,9 |  | probar | El Estado adelantó los bonos; los vales llegaban de a poco. | — | quieta | `ep4-lavado`, protagonista |  | sí |
| 2.3 | 6,3 | 1,5 | señalar | Un negocio muy rentable, que financió un ferrocarril. | CON ELLA FINANCIÓ EL PROYECTO DEL FERROCARRIL TACNA–ARICA (Q, P. 180) (+1) | acerca: La voz deja Londres y mira un punto del sur: la cámara baja a Tacna antes de que el trazo empiece, y frena. | `ep4-lavado`, protagonista, baja |  | sí |
| 2.4 | 10,6 |  | presentar | Dos casas del guano, en París. | CASAS A LAS QUE EL ESTADO ENCARGABA LA VENTA DEL GUANO (+3) | quieta | `ep4-lavado`, protagonista | 17 A8 | A8 |
| 2.5 | 8,0 | 1,5 | mostrar | Vales hacia Lima, bonos hacia París. | CONTRATO CON URIBARREN · «hasta 6 millones de pesos en vales» (en tinta) · FIRMADO POR MENDIBURU EN LONDRES (+1) | quieta | `ep4-lavado`, protagonista | 17 A8 | A8 |
| 2.6 | 5,9 |  | sumar | Con los dos contratos, cerca de la mitad de la deuda. | CON LOS DOS CONTRATOS: ≈ 46 % DE TODA LA DEUDA CONSOLIDADA | acerca: La voz suma los dos contratos: un acercamiento lento (1 → 1,05) los junta hasta «la mitad». | `ep4-lavado`, protagonista | 17 A8 | A8 |
| 2.7 | 6,2 | 5,0 | respirar | Ya en 1827 alguien quiso operar en secreto con deuda barata. | JUAN MANUEL ITURREGUI · LONDRES, 1827 · PROPONE COMPRAR EN SECRETO LOS BONOS PERUANOS DEPRECIADOS (Q, P. 141) | quieta | `ep4-lavado`, protagonista, sostiene el respiro |  | sí |
| 2.8 | 5,6 |  | medir | En el mercado, un vale valía unos 40 %. | PRECIO EN PLAZA ≈ 40 % DE LO QUE DICE | acerca: La ganancia de cambiar: acercamiento lento a las barras (1 → 1,05), desde «cuarenta» hasta el final del arco (A3). | `ep4-lavado`, baja desde «En el mercado» | 17 A8 | A8 |
| 2.9 | 5,3 |  | medir | El bono, casi el 100 %. | PRECIO: PRONTO, CASI EL 100 % | acerca: Sigue el mismo acercamiento lento a las barras. | `ep4-lavado`, baja | 17 A8 | A8 |
| 2.10 | 10,9 |  | revelar | Las casas juntaron vales antes de firmar, y ganaron. | FIRMA DEL CONTRATO (+1) | acerca: El acercamiento de las barras termina con el arco. | `ep4-lavado`, baja | 17 A8 | sí |
| 2.11 | 5,6 |  | comparar | En el papel, el Estado pagaba menos interés. | 6 % (+1) | quieta | `ep4-lavado`, baja |  | sí |
| 2.12 | 6,6 |  | atar | Pero el Estado comprometía su crédito afuera. | — | quieta | `ep4-lavado`, baja |  | sí |
| 2.13 | 4,3 |  | cerrar | Y el cambio tapaba la investigación. | INVESTIGACIÓN | quieta | `ep4-lavado`, baja |  | sí |
| 2.14 | 7,2 |  | juntar | Entraban vales baratos; salían bonos que se pagaban enteros. | — | quieta | `ep4-lavado`, baja |  | sí |
| 2.15 | 7,2 |  | lavar | El vale manchado sale limpio, convertido en bono. | — | quieta | `ep4-lavado`, se retira antes de la palabra | 17 A8 | A8 |
| 2.16 | 3,5 | 1,0 | nombrar | La palabra del episodio: lavar. | lavar (+1) | quieta | sin música: solo papel | 17 A8 | A8 |

Qué cambia respecto del animatic:

- **2.1.** Se agrega la tira de Hegan, sin cara [DEFINIR si Gerson pide silueta: medallon-silueta-civil-1830.png]. La composición del canje no cambia: no hace falta boceto.
- **2.4.** Montané pasa a tener sede (PARÍS, Vizcarra, Tabla 1) y se suma la línea de Gibbs. Cambian solo rótulos: no hace falta boceto.
- **2.5.** El medallón de Mendiburu cae sobre el contrato en un respiro sin voz, sin presentación, y cada contrato lleva su tira de firma. La composición de los viajes y de los contratos no cambia: no hace falta boceto.
- **2.10.** Nuevos: la línea de la firma y los vales que se juntan antes de ella. El arco del 2,5 se conserva.
- **2.16.** Cambia la palabra («los consolidados» → «lavar») y la página (p. 174 → p. 181). La composición es la misma.

Notas:

- **2.4.** Cuatro rótulos en 10,6 s: entran de a uno y el de «CASAS…» se atenúa al entrar el de Gibbs, para que nunca haya más de dos plenos.

## s03 · La denuncia

De «nadie dice nada» a «uno habla, va preso y hay guerra». Intensidad 3. Dura 1:32 y la cámara está quieta el 92 % del tiempo.

- **Entra:** Desde el papel de *lavar*, corte a la mesa: entra la página de *El Comercio*.
- **Sale:** La pizarra quieta con la flecha de tiza; corte al mapa del Perú (ESC 4).

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 3.1 | 6,9 |  | presentar | Elías denuncia en el periódico. | ELÍAS · LO QUE PEDÍA (+1) | quieta | `ep4-tension`, presente, baja |  | sí |
| 3.2 | 5,5 |  | relacionar | Lo empujaba una pelea con el gobierno. | — | quieta | `ep4-tension`, presente, baja |  | sí |
| 3.3 | 7,6 |  | explicar | La consolidación no beneficiaba a quien debía, sino a los especuladores. | DEPÓSITOS DE GUANO: FINITOS (+2) | acerca: La voz lee lo que sostenía la carta: la cámara se acerca a la página antes de que se escriban los renglones, y queda quieta mientras se escriben. | `ep4-tension`, presente, baja |  | sí |
| 3.4 | 11,6 | 3,0 | probar | Un expediente con nombre: el millón de los herederos de Bolívar. | HEREDEROS DE BOLÍVAR · 1 000 000 DE PESOS (+4) | quieta | `ep4-tension`, presente |  | sí |
| 3.5 | 8,2 |  | castigar | El preso fue el denunciante, y salió a hacer la revolución. | — | quieta | `ep4-tension`, entra en tensión con «una revolución» |  | sí |
| 3.6 | 8,9 | 4,0 | confirmar | Hoy los documentos le dan la razón. | «CONFIRMAN EL GRUESO DE LAS DENUNCIAS HECHAS POR ELÍAS» · Q, P. 172 (+1) | quieta | `ep4-tension`, baja |  | sí |
| 3.7 | 7,5 |  | matizar | Elías también tenía negocios con el Estado. | COMISIONES POR EXPEDIENTES (Q, P. 170) (+2) | quieta | `ep4-tension`, baja con «Elías no denunciaba» |  | sí |
| 3.8 | 4,0 |  | sentido | La denuncia informaba y también le convenía. | — | quieta | `ep4-tension`, baja |  | sí |
| 3.9 | 9,0 | 9,0 | mostrar | En Londres también subió la alarma, y bajó. | DIFERENCIA DE RENDIMIENTO DE LOS BONOS PERUANOS FRENTE A LOS BRITÁNICOS (+3) | quieta | `ep4-tension`, protagonista baja: la voz calla |  | sí |
| 3.10 | 7,5 |  | definir | La corrupción percibida sube y baja con los escándalos. | PERCIBIDA · SUBE Y BAJA CON LOS ESCÁNDALOS | quieta | sin música: solo la tiza |  | sí |
| 3.11 | 6,0 |  | definir | La sistémica está en las instituciones y cambia despacio. | SISTÉMICA · LIGADA A LAS INSTITUCIONES Y A LAS REDES (+1) | quieta | sin música |  | sí |
| 3.12 | 9,2 |  | aplicar | Subió lo percibido; lo sistémico no se movió. | — | quieta | sin música: la tiza y la pausa |  | sí |

Notas:

- **3.4.** Las dos tiras de 1826 y 1853 suman unos 200 caracteres (12 s a 17 por segundo) y tienen 3,8 s sin voz. Propuesta para Gerson: acortar la de 1853 a `1853 · COTES COBRÓ 555 000 PESOS «QUE EL PERÚ LE DEBÍA A BOLÍVAR» (Q, N. 128)` o dejar solo la de 1826.
- **3.6.** La cita repite casi palabra por palabra la voz (texto-repite-voz) y la tira de Casós (unos 100 caracteres, 6 s) tiene 5,2 s sin voz. Propuesta para Gerson: quitar la cita y dar la tira de Casós desde «confirma».
- **3.9.** Es el plano más largo sin voz fuera de los respiros de cierre. Son 9 s: el título (4 s) mientras se encienden los puntos y la marca de Moresby (5,5 s). Si Gerson lo quiere más corto (5 s), sale la marca de Moresby y quedan los puntos.

## s04 · Los que denunciaron, cobran

De «llegaron los reformadores» a «repitieron el favor con su gente». Intensidad 4. Dura 1:12 y la cámara está quieta el 61 % del tiempo.

- **Entra:** Desde la pizarra, corte al mapa del Perú: la tinta empieza a extenderse.
- **Sale:** La página de *El Comercio* y el renglón de Elías, quietos lado a lado; corte al informe de la junta (ESC 5).

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 4.1 | 5,9 |  | extender | La revolución se vuelve guerra en casi todo el país. | GUERRA CIVIL | aleja: La voz dice «casi todo el país»: la cámara se aleja con la mancha hasta que se ve el país entero. | `ep4-tension`, primer bloque, presente |  | sí |
| 4.2 | 6,3 |  | recorrer | Cae Echenique, vuelve Castilla, y Elías es su ministro. | CASTILLA 1845–1851 · ECHENIQUE 1851–1855 · CASTILLA 1855– (+1) | recorrido: La voz pasa de un gobierno a otro: la cámara recorre la línea de izquierda a derecha y frena en 1855. | `ep4-tension`, presente |  | sí |
| 4.3 | 5,0 | 5,0 | citar | El manifiesto del ministro: los otros eran la pandilla. | ELÍAS · MANIFIESTO DE 1855 (+2) | quieta | `ep4-tension`, presente, baja |  | sí |
| 4.4 | 8,5 |  | decretar | La libertad, decretada en plena guerra y por cálculo. | DECRETO DE HUANCAYO · 3 DE DICIEMBRE DE 1854 | quieta | `ep4-tension`, baja |  | sí |
| 4.5 | 11,1 |  | contar | Se pagó a los antiguos dueños: casi ocho millones. | 300 PESOS POR PERSONA LIBERADA (+2) | quieta | se retira en «indemnizó»: solo papel |  | sí |
| 4.6 | 9,6 |  | señalar | El ministro también cobró. | DOMINGO ELÍAS · 370 · 111 000 PESOS EN VALES | acerca: La voz va de todos los dueños a uno: la cámara baja al renglón de Elías antes de que el corrector lo encierre, y queda quieta en la pausa de 1,5 s. | sin música |  | sí |
| 4.7 | 6,2 |  | dudar | Hubo reclamos inflados. | RECLAMOS INFLADOS O CON PERSONAS YA FALLECIDAS (Q, P. 182) | aleja: De un renglón a muchos: la cámara vuelve a abrir el libro mientras aparecen las marcas. | sin música |  | sí |
| 4.8 | 8,2 |  | enlazar | Era pago de favores: el mismo nombre que Elías había denunciado. | CONDE DE MONTEMAR (+1) | quieta | sin música |  | sí |
| 4.9 | 10,8 |  | yuxtaponer | El denunciante repetía lo que denunció. | — | quieta | `ep4-tension`, vuelve baja con «Entonces» |  | sí |

Notas:

- **4.3.** Baja abierta del acta (Imagen n.º 7): dos citas a la vez. Aquí van en un respiro sin voz y de a una, con 5 s alcanza para la etiqueta y la primera; la segunda (unos 125 caracteres, 7 s) no cabe. Para Gerson: una sola cita (recomendado), o 7 s más de respiro.

## s05 · La junta y la tabla rasa

De «por fin los investigan» a «una ley los perdona en la práctica». Intensidad 5. Dura 1:45 y la cámara está quieta el 74 % del tiempo.

- **Entra:** Desde la yuxtaposición, corte al informe de la junta, cosido, sobre la mesa.
- **Sale:** La mesa entera, quieta: pila sin marca, informe, dos leyes, tiras del billete e islas al fondo; corte a la línea de tiempo (ESC 6).

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 5.1 | 8,8 |  | investigar | La junta investiga a fondo. | JUNTA DE EXAMEN FISCAL · FEBRERO DE 1855 (+1) | quieta | ausente: papel |  | sí |
| 5.2 | 2,8 | 2,0 | respirar | Faltan cuatro expedientes. | 4 EXPEDIENTES ROBADOS | quieta | ausente |  | sí |
| 5.3 | 8,7 |  | suspender | Una ley suspende el pago y los canjes. | CONGRESO · LEY DEL 29 DE DICIEMBRE DE 1856 · SUSPENSIÓN | quieta | ausente |  | sí |
| 5.4 | 7,1 |  | huir | Los acusados se fueron. | — | quieta | ausente |  | sí |
| 5.5 | 7,8 |  | alegar | Los tenedores: un vale es como un billete. | LOS TENEDORES: COMO UN BILLETE | quieta | `ep4-golpe`, tensión desde «Los que tenían los vales» |  | sí |
| 5.6 | 6,6 |  | responder | La junta: es una deuda, y el fraude la anula. | LA JUNTA: UNA OBLIGACIÓN DEL ESTADO | quieta | `ep4-golpe`, tensión |  | sí |
| 5.7 | 5,0 |  | presionar | Dos diplomáticos se ponen del lado de los tenedores. | ALBERT HUET · FRANCIA · STEPHEN HENRY SULIVAN · GRAN BRETAÑA (+1) | quieta | `ep4-golpe`, tensión |  | sí |
| 5.8 | 8,9 |  | amenazar | La presión llega por mar. | VIVANCO · ALZADO EN ARMAS | acerca: La presión llega por mar: la cámara se acerca despacio a los barcos. | `ep4-golpe`, tensión, tambor grave con los barcos |  | sí |
| 5.9 | 7,8 |  | matizar | Castilla, probablemente, no tenía otra salida. | «PROBABLEMENTE EL ÚNICO» ARREGLO PARA MANTENERSE EN EL PODER (Q, P. 185) | quieta | `ep4-golpe`, tensión |  | sí |
| 5.10 | 8,4 |  | restaurar | Otra ley lo restaura todo. | CASTILLA Y EL CONGRESO · LEY DEL 11 DE MARZO DE 1857 | quieta | `ep4-golpe`, tensión, sube al pico |  | sí |
| 5.11 | 6,6 |  | absolver | Tabla rasa: en los hechos, una absolución. | — | quieta | `ep4-golpe`, pico; se corta en seco con «se beneficiaron» |  | sí |
| 5.12 | 3,0 | 1,0 | callar | El silencio del episodio. | — | quieta | SILENCIO |  | sí |
| 5.13 | 6,8 |  | matizar | En la letra, la responsabilidad penal seguía. | UGARTE (1926): SE MANTUVO LA RESPONSABILIDAD PENAL | acerca: La voz pasa de la ley a una nota sobre ella: la cámara baja al margen. | papel; la música todavía no vuelve |  | sí |
| 5.14 | 4,5 | 4,5 | respirar | Elías se opuso, y tuvo que irse. | ELÍAS SE OPUSO A RESTITUIR LOS VALES Y TUVO QUE DEJAR EL GABINETE · ENCARGADO DE NEGOCIOS EN FRANCIA (Q, P. 186) | quieta | papel |  | sí |
| 5.15 | 11,9 |  | juntar | Se encontró el fraude, y la ley lo devolvió a circular. | — | aleja: «Entonces» recapitula: la cámara se abre hasta la mesa entera y queda quieta en la pausa de 2,5 s. | `ep4-golpe`, vuelve baja con «Entonces» (último bloque) |  | sí |

Notas:

- **5.14.** El guion pone este rótulo «sin voz» y no le da pausa: aquí va un respiro de 4,5 s. Son 110 caracteres (6,5 s). Para Gerson: acortarlo a `ELÍAS SE OPUSO Y DEJÓ EL GABINETE (Q, P. 186)` o sumar 2 s.

## s06 · Los que volvieron

De «huyeron» a «volvieron, y algunos con cargo». Intensidad 3. Dura 1:16 y la cámara está quieta el 59 % del tiempo.

- **Entra:** La línea de tiempo de la ESC 4 vuelve a la mesa y empieza a alargarse hacia la derecha.
- **Sale:** La página del diario de Witt, quieta; corte a las barras del cuadro A.3 (ESC 7).

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 6.1 | 6,9 |  | recorrer | Echenique vuelve. | 1861 · VUELVE A LIMA | recorrido: La voz avanza en el tiempo: la cámara recorre la línea año por año de 1855 a 1861, y el espectador atraviesa los años en vez de saltarlos. | `ep4-respiro`, presente, menos tensa |  | sí |
| 6.2 | 5,1 |  | premiar | Y lo premian: diputado, con lo suyo devuelto. | 1862 · DIPUTADO (+1) | quieta | `ep4-respiro`, presente |  | sí |
| 6.3 | 8,9 |  | premiar | Torrico gasta en París, y lo nombran allí ministro. | PARÍS · SU FORTUNA PASÓ A SU VIUDA, SEGÚN WITT (Q, P. 176) (+1) | recorrido: La línea avanza a 1865: la cámara sigue al medallón hasta su año. | `ep4-respiro`, presente |  | sí |
| 6.4 | 5,7 |  | ubicar | Mendiburu, en el Congreso, entre los suyos. | HACIA 1860 · ENTRE LOS AMIGOS DE ECHENIQUE EN EL CONGRESO (Q, N. 36) | recorrido: La voz vuelve a 1860: la cámara mira hacia atrás en la línea, hasta el año de Mendiburu. | `ep4-respiro`, presente |  | sí |
| 6.5 | 5,6 |  | señalar | Gibbs prorrogó en secreto. | ANTONY GIBBS & SONS (+1) | quieta | `ep4-respiro`, presente |  | sí |
| 6.6 | 6,9 | 1,5 | mostrar | La investigaron y no pasó nada: y siguió adelantando plata. | 1856 · COMISIÓN ESPECIAL · «SIN CASTIGO» (+2) | acerca: Es donde está el nombre de las casas: la cámara se acerca despacio al cartel de la casa del grabado. | `ep4-respiro`, presente |  | sí |
| 6.7 | 8,1 |  | perder | Elías, el único que pierde. | 1858 · INTENTO FALLIDO DE POSTULAR A LA PRESIDENCIA (+1) | quieta | `ep4-respiro`, presente, baja |  | sí |
| 6.8 | 2,4 |  | constatar | Ninguna condena. | — | quieta | `ep4-respiro`, presente, baja |  | sí |
| 6.9 | 11,2 |  | explicar | La prueba del historiador no es la del juez. | «La falta de sentencias condenatorias no implica que no haya habido corrupción» (Q, p. 43) (+1) | quieta | `ep4-respiro`, baja en la pizarra |  | sí |
| 6.10 | 2,8 |  | juntar | Volvieron, y con cargo. | — | aleja: «Entonces» recapitula: la cámara se abre para que se vea el camino entero, de 1855 a 1871. | `ep4-respiro`, presente, baja |  | sí |
| 6.11 | 5,3 |  | presentar | Un testigo de la época, en 1871. | HEINRICH WITT · DIARIO · 20 DE NOVIEMBRE DE 1871 | quieta | solo papel |  | sí |
| 6.12 | 6,7 |  | citar | Lo peor no había pasado. | «se engañaban enormemente quienes así lo pensaron» (Q, p. 191) | quieta | solo papel |  | sí |

## s07 · Los papeles y el viejo consolidado

De «este caso dejó papeles» a «y esos papeles muestran que los mismos seguían ahí». Intensidad 2. Dura 1:07 y la cámara está quieta el 89 % del tiempo.

- **Entra:** Desde el diario, corte a dos barras sobre papel.
- **Sale:** Las pruebas de imprenta se cierran; el índice de la serie; la tarjeta.

| Plano | s | + s | Verbo | Idea | Primer rótulo | Cámara | Sonido | A8 | Boceto |
|---|--:|--:|---|---|---|---|---|---|---|
| 7.1 | 9,1 |  | medir | La década costó el doble. | 1840–1849 · 25 MILLONES DE PESOS (+2) | quieta | se retira con «¿Cuánto costó?» |  | sí |
| 7.2 | 5,2 |  | traducir | Más de la mitad del gasto del Estado, cada año. | ≈ 5 MILLONES AL AÑO · 63 % DEL GASTO DEL ESTADO (Q, P. 189) | quieta | ausente |  | el de 7.1 |
| 7.3 | 8,4 | 2,5 | acumular | Este caso dejó papeles. | las etiquetas de cada papel, cortas (JUNTA · 1855, ELÍAS · 1853, ECHENIQUE A MURRIETA · 1852, WITT · 1871) | quieta | `ep4-cierre`, vuelve, protagonista y baja, con el tablero |  | sí |
| 7.4 | 9,2 | 1,5 | citar | Se hace para no dejar huellas; igual quedan. | «SE EJECUTAN PRECISAMENTE PARA EVITAR DEJAR HUELLAS EN LA DOCUMENTACIÓN OFICIAL» · Q, P. 538 (+1) | quieta | `ep4-cierre`, protagonista, baja |  | sí |
| 7.5 | 7,2 |  | saltar | En 1869, el contrato Dreyfus. | PARÍS · 5 DE JULIO DE 1869 · CONTRATO DREYFUS · RATIFICADO EN LIMA EL 17 DE AGOSTO | recorrido: La voz salta al año del contrato: la cámara recorre la línea hasta 1869. | `ep4-cierre`, protagonista, baja |  | sí |
| 7.6 | 5,4 |  | listar | Dreyfus reparte acciones entre peruanos. | ACCIONES DEL NEGOCIO DREYFUS · Q, PP. 207–208 (+2) | quieta | `ep4-cierre`, protagonista, baja |  | sí |
| 7.7 | 8,0 |  | nombrar | Entre ellos, un Torrico y un consolidado de los cincuenta. | CORONEL JOAQUÍN TORRICO, HERMANO DE JUAN CRISÓSTOMO · 47 500 (+1) | quieta | `ep4-cierre`, sale antes de «el viejo consolidado» |  | el de 7.6 |
| 7.8 | 4,4 |  | rematar | El viejo consolidado. | «el viejo consolidado» | quieta | solo la pluma del corrector |  | sí |
| 7.9 | 4,0 | 4,0 | cerrar | El libro se cierra. | — | quieta | `tema del canal`, entra 2–4 s antes de la tarjeta |  | sí |
| 7.10 | 6,0 | 6,0 | anunciar | Dónde estamos en la serie, y qué viene. | PRÓXIMO · DREYFUS | quieta | `tema del canal`, protagonista, 4–6 s después de la tarjeta |  | sí |

Notas:

- **7.2.** Misma composición que 7.1 con un rótulo más: comparte su boceto.
- **7.7.** Misma composición que 7.6 con dos renglones más: comparte su boceto.

## Métricas del episodio

| Medida | Valor |
|---|---|
| Planos | 91 |
| Duración total | 10:19 (618,8 s). La voz ocupa 494 s, el 80 %, y el resto son pausas y respiros |
| Plano más corto y más largo | 2,4 s y 11,9 s |
| Cámara quieta | 74 % del tiempo (mínimo 20 %) |
| Curva de intensidad | 3 · 2 · 4 · 3 · 4 · 5 · 3 · 2 (ESC 0 a ESC 7). Pico en la ESC 5, que no es la primera ni la última; después de cada 4 o 5 viene un 3 o menos; el cierre baja |
| Silencio | Plano 5.12, después de «se beneficiaron», en la tabla rasa: 2 s sin música ni ambiente, más 1 s de montaje. Es el pico de la curva |
| Bocetos por generar | 76 (los otros 15: 13 reusan el animatic 17 A8 sin cambiar la composición y 2 comparten el boceto del plano anterior) |
| Planos del animatic 17 A8 | 16: 1.2, 1.6, 1.7, 1.8a, 1.8b, 1.9, 1.10, 2.1, 2.4, 2.5, 2.6, 2.8, 2.9, 2.10, 2.15, 2.16 |
| Ritmo | Ningún trío de planos seguidos con duración pareja (±10 %). Todos duran entre 2 y 12 s |

Duración por escena:

| Escena | Planos | Duración | Intensidad |
|---|--:|--:|--:|
| s00 · El gancho | 6 | 0:38 | 3 |
| s01 · De vuelta a Londres | 11 | 1:03 | 2 |
| s02 · El lavado | 16 | 1:47 | 4 |
| s03 · La denuncia | 12 | 1:32 | 3 |
| s04 · Los que denunciaron, cobran | 9 | 1:12 | 4 |
| s05 · La junta y la tabla rasa | 15 | 1:45 | 5 |
| s06 · Los que volvieron | 12 | 1:16 | 3 |
| s07 · Los papeles y el viejo consolidado | 10 | 1:07 | 2 |

La duración es la de la voz estimada más los respiros de montaje del storyboard. No incluye los cortes J y L, que solapan y no suman tiempo.


## Auditoría del storyboard

La pide `historia/CLAUDE.md` §14. Se hizo con `estructura-visual-motion` (las cinco decisiones de Block y la hoja de revisión) y con `direccion-historia` (sonido, silencio, curva). Es una auditoría sobre el papel: no hay animatic nuevo, y nadie lo vio todavía. La prueba con otra persona queda pendiente.

**Veredicto, en dos ejes.**

- **¿Se entiende?** Sí, sobre el papel. Cada plano tiene una idea, y cada escena termina en una imagen que junta lo dicho («Entonces»).
- **¿Se siente?** A medias, sin poder comprobarlo. La pila de vales es lo que progresa: se marca, se borra a medias, vuelve con la marca entera y se borra del todo. Eso le da al pico (5.11 y 5.12) un antes contra el cual medirse. Si se siente, solo lo dirá el animatic.

**Las cinco decisiones de Block, aplicadas al episodio.**

1. **Qué cambia.** Al principio, la deuda está marcada en rojo. El episodio la cambia de forma (vale → bono) y le cambia de dueño. Al final, el rojo ya no está, pero los papeles del historiador sí.
2. **Qué permanece.** Los cuatro espacios (la mesa, el mapa, la línea de tiempo y la pizarra), los papeles por dueño y las etiquetas.
3. **Qué progresa.** La pila con su marca y el vale que se vuelve bono.
4. **Qué se reserva.** La palabra *lavar* (2.16), el silencio (5.12) y la yuxtaposición (4.9).
5. **Qué debe verse y cómo se comprueba.** Que el vale entra barato y el bono sale entero (2.14), y que la ley borra la marca (5.11). Se comprueba en el animatic preguntando, sin anticipar nada: «¿qué pasó con los vales y quién terminó pagando?».

**Hallazgos y lo que se cambió en este storyboard.** Un hallazgo por fila, de mayor a menor capa.

| # | Momento | Observación | Cambio | Cómo se comprobó |
|---|---|---|---|---|
| 1 | Todo el episodio | En la primera pasada, 15 planos tenían más rótulos de los que se leen en su duración, a 17 caracteres por segundo. | Respiros de montaje donde el guion pone texto «sin voz»: 3.6 (4 s), 3.9 (9 s), 4.3 (5 s) y 7.4 (1,5 s). En los demás, el rótulo se queda en el plano siguiente, que no agrega otro. | Script: caracteres de pantalla / 17 contra la duración. Quedan cuatro casos abiertos (abajo, «Para Gerson»). |
| 2 | 3.5–3.7 | Tres planos seguidos de 8,2, 8,0 y 7,5 s: rompe la regla de ritmo. | 3.6 pasa de 3 a 4 s de respiro: la tira de Casós necesitaba ese tiempo. | El script de ritmo ya no da avisos. |
| 3 | 1.2 | La ficha del guion para Mendiburu (unos 100 caracteres) no se lee en la presentación de 1,8 s. | La presentación lleva el nombre y el cargo de 1852. El cargo de Londres pasa a una tira en 1.4, con su palabra («ministro plenipotenciario»). | Lectura: 50 caracteres en 1,8 s más la etiqueta, que se queda. |
| 4 | 3.1–3.3 | Con la señal del guion («contra la consolidación»), los dos renglones de *El Comercio* se escribían mientras entraban los dos papeles y los medallones: tres focos. | Los renglones se escriben en 3.3, mientras la voz dice lo que sostenía Elías, con un acercamiento a la página. | Un foco por plano. |
| 5 | 1.8a–1.8b | El animatic tenía cuatro rótulos plenos sobre el mapa de 1849. | Los de 1849 y 1842 se atenúan al 50 % cuando entran los de la venta y del 50 %. | Nunca más de dos rótulos plenos. |
| 6 | 2.4 | Las casas suman cuatro rótulos en 10,6 s. | Entran de a uno, y el de «CASAS…» se atenúa con el de Gibbs. | Igual que el n.º 5. |
| 7 | 5.14 | El guion pone sin voz y sin pausa el rótulo de Elías en 1857. | Respiro de 4,5 s después de Ugarte, antes del «Entonces». | Queda corto (abajo). |

**Lo que funciona y no se toca.**

- El canje en el Atlántico, las barras del 40 % y del casi 100 %, la mancha y el vale debajo del bono. Vienen del animatic A8 y se reusan tal cual.
- La cámara que sigue la ruta de los préstamos (A7).
- El silencio sobre la imagen quieta.
- El cierre en voz baja, con el renglón de González.

**Lo que no se pudo probar:** cómo se ve en movimiento; la voz real, que moverá todas las duraciones; la música, que no está generada; y la prueba con otra persona.

## Para Gerson

1. **Los rótulos que no caben**, aun con los respiros:
   - 3.4: las tiras de Bolívar de 1826 y 1853 suman unos 200 caracteres y tienen 3,8 s;
   - 3.6: la cita «confirman el grueso…» repite la voz, y la tira de Casós queda justa;
   - 4.3: el manifiesto de Elías lleva dos citas (Baja 7 del acta);
   - 5.14: Elías deja el gabinete.

   En cada plano, la nota trae una propuesta: acortar o quitar. El texto aprobado del guion no se tocó.
2. **3.9, el gráfico de Londres sin voz**, dura 9 s. Si es mucho, sale la marca de Moresby y queda en 5 s.
3. **Las tiras de las dos tareas de Mendiburu (1.5)**, que repiten la voz (Baja 6 del acta): `1 · 1849` y `2 · VALES → BONOS`.
4. **Hegan, sin cara o con silueta** (2.1) [DEFINIR].
5. **La aguada del cierre** (7.9) es una `IDEA` y no se ejecuta sin tu visto bueno.
6. **El diario de Witt** (6.11): el guion pide el folio sencillo, y el inventario recomienda el cuaderno del Ep. 2 (`obj-25`). Aquí va el cuaderno.
7. **Bocetos.** Son 76 por generar, y el encargo no dice con qué herramienta. Si es Higgsfield, todavía no está probado en el canal (inventario, «Lo que bloquea», n.º 1), así que primero va una prueba de estilo en el laboratorio.

## Revisión de pantalla (29 de noviembre de 2026)

Pedido de Gerson del 29 de noviembre de 2026 (CLAUDE §5): cada dato clave que dice la voz se escribe en pantalla, corto, cuando se dice. Se revisó el campo `pantalla` de los 91 planos del JSON. Los rótulos nuevos llevan `"nuevo": true`; ninguno de los que ya estaban se borró ni se cambió, y no se tocaron la voz ni los demás campos.

**Rótulos agregados: 23**, en 21 planos.

| Plano | Forma | Rótulo | Caracteres | Sigue en |
| --- | --- | --- | --- | --- |
| 0.1 | tira | `DEUDA DE LA CONSOLIDACIÓN` | 25 | 0.2 |
| 0.2 | tira | `MÁS DE LA MITAD DE LA DEUDA CONSOLIDADA` | 39 | |
| 0.3 | tira | `RESTAURA LOS ACUERDOS SUSPENDIDOS` | 33 | |
| 0.6 | tira | `LONDRES` | 7 | |
| 1.1 | ficha | `JOSÉ RUFINO ECHENIQUE · PRESIDENTE · 1851–1855` (dos líneas) | 46 | |
| 2.2 | tira | `BONOS ADELANTADOS EN LONDRES` | 28 | |
| 2.3 | cita | `«ESPECULACIÓN ALTAMENTE RENTABLE» · Q, P. 180` (dos líneas) | 45 | |
| 2.12 | tira | `COMPROMETÍA SU CRÉDITO AFUERA (Q, P. 181)` | 41 | |
| 3.2 | ficha | `JUAN CRISÓSTOMO TORRICO · MINISTRO DE GUERRA` (dos líneas) | 44 | 3.3 |
| 3.2 | tira | `CASO NOVOA` | 10 | |
| 3.3 | tira | `AGIOTISTAS = LOS QUE ESPECULABAN CON VALES` | 42 | 3.4 |
| 4.4 | tira | `ABOLICIÓN DE LA ESCLAVITUD` | 26 | |
| 4.5 | tira | `INDEMNIZACIÓN A LOS ANTIGUOS DUEÑOS` | 35 | |
| 4.6 | tira | `EL TERCER ANTIGUO DUEÑO MÁS IMPORTANTE (Q, P. 182)` (dos líneas) | 50 | |
| 4.8 | tira | `FAVORES POLÍTICOS (Q, P. 182)` | 29 | |
| 5.4 | tira | `HUYERON: TORRICO · ECHENIQUE · MENDIBURU` | 40 | |
| 5.8 | tira | `ISLAS DEL GUANO` | 15 | |
| 5.8 | tira | `BARCOS DE GUERRA INGLESES Y FRANCESES` | 37 | |
| 5.10 | tira | `RESTAURA LOS ACUERDOS SUSPENDIDOS` (la misma del gancho) | 33 | |
| 5.11 | cita | `LEY DE «TABLA RASA» · Q, P. 185` | 31 | 5.12 (quieta en el silencio) |
| 5.13 | ficha | `CÉSAR ANTONIO UGARTE · HISTORIADOR` | 34 | |
| 6.3 | cita | `«FORTUNA MAL HABIDA» · Q, P. 200` | 32 | |
| 7.7 | tira | `TASADOR JUDICIAL EN LOS AÑOS CINCUENTA (Q, P. 176)` (dos líneas) | 50 | 7.8 |

Cómo se midió: el momento de cada palabra se estimó a 3,2 palabras por segundo dentro de la duración del plano (la misma tasa del storyboard), y la lectura a 17 caracteres por segundo. Ninguna línea pasa de 42 caracteres ni ningún rótulo de dos líneas. Donde entraba un tercero, la nota de cada rótulo dice cuál se atenúa; las etiquetas de dueño siguen siendo la excepción declarada en «Sistema». Cada dato nuevo tiene su fila en `fuentes.md` (Q, pp. 171, 176, 180–185, 200; cuadro A.7, p. 551; U para Ugarte, con la página todavía en `[VERIFICAR]`). Los cuatro de cita llevan solo palabras que `fuentes.md` copia entre comillas.

**Datos que ya estaban.** Casi todos. El storyboard ya escribía las fechas exactas, las cifras (12,2 millones, 141 expedientes, 111 000, 2 millones, 46 %, 40 % y casi 100 %, 6 % y 4,5 %, 300 pesos, casi 8 millones, 370, 25 y 50 millones, 63 %), los nombres con su papel (Elías, Mendiburu, Hegan, Uribarren, Montané, Gibbs, Huet, Sulivan, Vivanco, Witt, Casós, González, Joaquín Torrico), las leyes de 1856 y 1857, los conceptos de pizarra (percibida y sistémica), el par vale y bono, y las citas con su página. Los planos del animatic 17 (A8: 1.2, 1.6–1.10, 2.1, 2.4–2.6, 2.8–2.10, 2.15 y 2.16) ya tenían sus rótulos probados y no se les agregó ninguno.

**Planos donde no cupo, y por qué.**

- 0.4, «por otra indemnización»: ya hay dos rótulos plenos (la etiqueta de Elías y los 111 000). El concepto se escribe en 4.5, cuando la voz lo explica; en el gancho queda como pregunta.
- 1.1, `CASA MURRIETA · LONDRES`: la ficha de Echenique ocupa hasta casi el final del plano, y 1.2 es la presentación de Mendiburu (A8). El nombre de Murrieta ya está en la etiqueta de la carta y Londres en la tira de 0.6 y en el mapa de 1.6.
- 1.10, «crédito afuera», y 2.4, el año 1853 de los contratos: son planos A8 y ya tienen su carga. Propuesta en las dudas.
- 1.5 y siguientes, «Según Quiroz»: no se rotula; Quiroz es el autor de la serie, presentado en el Ep. 0, y la sigla Q de cada cita ya lo nombra.
- 3.3, «reclamantes originales»: el plano ya lleva dos renglones en tinta y la tira de los agiotistas.
- 3.5, la prisión de Elías y la revolución: `fuentes.md` no da el año (Q, p. 172, dice «a poco de la publicación»). Sin fecha, un rótulo solo repetiría la frase.
- 4.4, por qué decretó Castilla la libertad («respaldo popular», «reclutar soldados»): sería transcribir la voz; queda el decreto y la abolición.
- 5.1, «exhaustiva», y 5.4, los juicios: no son datos sino calificación y hecho sin resultados (Q no los da).
- 6.5, «probablemente, sobornos»: la cita textual (Q, p. 168) pasa de 42 caracteres por línea y el plano ya tiene dos rótulos en 5,6 s.
- 6.8, «No sabemos de ninguna condena»: la ausencia de rótulo es la decisión del guion («Ningún sello de condena»).
- 6.11, «el comerciante» Heinrich Witt: la etiqueta del diario ya ocupa el plano (47 caracteres en 5,3 s). Propuesta en las dudas.

**Datos clave por minuto.** Cuenta los datos que dice la voz (personas, fechas, cifras, lugares, conceptos y citas, también los que se repiten de otra escena). No es la misma medida del semáforo de §8 (nombres y cifras **nuevos**, ≤ 6 por minuto), que sale de la escaleta.

| Escena | Duración | Datos en la voz | Escritos antes | Escritos ahora | Por minuto | Lo que sigue sin escribir |
| --- | --- | --- | --- | --- | --- | --- |
| s00 · El gancho | 38,2 s | 12 | 7 | 11 | 18,8 | indemnización (va en 4.5) |
| s01 · De vuelta a Londres | 63,3 s | 20 | 15 | 16 | 19,0 | Londres en 1.1, Quiroz, el impago (lo dice la ✕), crédito |
| s02 · El lavado | 106,6 s | 22 | 18 | 21 | 12,4 | 1853 de los contratos (A8) |
| s03 · La denuncia | 91,9 s | 17 | 12 | 15 | 11,1 | reclamantes originales, revolución |
| s04 · Los que denunciaron, cobran | 71,6 s | 14 | 9 | 13 | 11,7 | los motivos de la abolición |
| s05 · La junta y la tabla rasa | 104,7 s | 18 | 10 | 16 | 10,3 | «exhaustiva», los juicios |
| s06 · Los que volvieron | 75,6 s | 18 | 15 | 16 | 14,3 | sobornos probables de Gibbs, «ninguna condena» (decisión) |
| s07 · Los papeles y el viejo consolidado | 66,9 s | 14 | 13 | 14 | 12,6 | — |
| **Episodio** | 618,8 s | **135** | **99** | **122** | **13,1** | |

Lo que muestra la tabla: el gancho y la ESC 1 son los más densos (19 datos por minuto) y es donde más conviene medir con la voz real si el espectador alcanza a leer. Las cuentas de «escritos antes» y «escritos ahora» son conteos del agente sobre el JSON; no se midieron con la escaleta.

**Dudas para Gerson.**

1. El campo `sistema.texto` del JSON todavía dice «Solo lo que la voz no dice». Choca con la regla nueva de CLAUDE §5 y no se tocó, porque el encargo era solo el campo `pantalla`. ¿Se reescribe?
2. Dos datos de planos A8 quedaron sin escribir: el año de los contratos (2.4; Vizcarra, p. 14, da mayo de 1853) y «crédito afuera» (1.10). Propuesta: `MAYO DE 1853` dentro de las etiquetas de los contratos de 2.5, y nada en 1.10, que es la imagen que junta lo dicho.
3. Witt (6.11): la voz dice «el comerciante». Propuesta: la etiqueta pasa a `HEINRICH WITT · COMERCIANTE · DIARIO, 20 DE NOVIEMBRE DE 1871`, en dos líneas y con un respiro de 1 s.
4. ¿Quiroz lleva ficha la primera vez que la voz lo nombra en el episodio (1.5)? Aquí se decidió que no.
5. 3.3: los dos renglones en tinta de *El Comercio* dicen lo que la voz **no** dice (el guano finito, la conversión) mientras la voz habla de los agiotistas. Con la tira nueva son tres textos para un plano de 7,6 s. Si molesta, los renglones pasan a 3.2.
