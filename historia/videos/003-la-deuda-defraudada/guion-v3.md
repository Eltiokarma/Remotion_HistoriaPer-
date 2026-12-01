# EPISODIO 3 — La deuda defraudada (versión 3)

**Serie:** Historia de la corrupción en el Perú (basada en Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, IEP/IDL, 2013) · episodio 3, 1850–1853
**Formato:** 100 % Remotion · 1920×1080 · 30 fps
**Pregunta central:** ¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla? Suena en el gancho (≈ 0:21) y queda escrita en la pizarrita. **Se responde en voz dos veces:** la causa, en la ESC 1 («el guano les puso precio a reclamos que no valían nada»); el cómo y el cuánto, en la ESC 5 («Esa es la respuesta del comienzo: el guano les dio valor…»). Fe del Escribano (1 de diciembre de 2026): la pregunta pasa a pasado y nombra la paradoja con las mismas palabras de la ESC 1 («justo cuando había con qué pagar»), para que se entienda escrita (D1).
**Palabra del episodio:** *los consolidados* (Q, p. 174). Quieta, a pantalla completa, en la ESC 5.
**Duración estimada:** ≈ 12 min 3 s de voz con sus pausas (1887 palabras, 106,5 s de pausas escritas, después de la fe del Escribano), más ≈ 39 s de respiros de montaje sin voz y la tarjeta: **≈ 12 min 40 s** (antes de la fe, ≈ 12 min 20 s, que Gerson dio por bueno en D7; la fe suma unos 20 s, casi todos de claridad: ver `revision_manuscrito_v3_fe.md` §5). Medida con la velocidad real de este episodio (`narracion_tiempos.json`, voz del v2: 3,06 palabras por segundo al hablar). La cuenta está en `revision_manuscrito_v3.md` §8. Se mide de nuevo con la voz.
**Estado:** versión 3 del 1 de diciembre de 2026, **con las decisiones D1–D7 de Gerson y la fe del Escribano** del mismo día (`revision_manuscrito_v3_fe.md`: qué se cambió, el acta y lo que queda). Antes: sobre el v2 (que no se toca: es el historial, con el acta del Escribano y los recortes del 29 de noviembre) y la auditoría de YouTube del mismo día (`auditoria_youtube_guion_2026-12-01.md`). Reorganiza la explicación alrededor del **corcho** (`../DIRECCION_EXPEDIENTE.md`). Qué cambió y por qué: `revision_manuscrito_v3.md`. La fe la dio otra pasada del Escribano. **Decisiones cerradas** (Gerson, 1 de diciembre de 2026, «sigue tus recomendaciones», `../DIRECCION_EXPEDIENTE.md` §15): la pregunta nueva del gancho se queda; **Torrico va en el nivel 2**, no en el 3, porque la talla sigue al monto que da la fuente; la sorpresa del gato va sobre fondo ocre; ≈ 12:40 queda dentro del máximo de unos 20 min (§14). El eje (la ESC 1 abre con la paradoja respondida; cuatro secciones; el párrafo de Torrico; Elías como fuente) lo aprobó Gerson (D1, D2).

**Formato para los scripts.** Cada escena es `## ESC n — Título` y su voz va entera bajo `**VO:**`, en párrafos separados por una línea en blanco, sin negritas ni comentarios dentro. `narracion_construir.py` parte la voz en frases por las marcas de pausa y por los puntos; `animatic_construir.py` busca las palabras de cada frase en `narracion_tiempos.json` para anclar las imágenes (por eso cada indicación de **Imagen** cita entre comillas angulares la palabra de la voz con la que entra). Para usar este guion, los dos scripts tienen que leer `guion-v3.md` y `EMOCION` tiene que contar las frases nuevas (ver la revisión, §9).

Las marcas entre corchetes son de dirección: `[PAUSA 1s]` va a la voz; `[SILENCIO 2s]` quita también la música, y va una sola vez (ESC 3). **Respiro de montaje** es tiempo de imagen sin voz que se agrega al cortar (DIRECCION_EXPEDIENTE §12): la voz no lo lleva, porque las pausas dentro de la voz no pasan de 1,5 s fuera del silencio (LECCIONES n.º 3). Cada **Imagen** dice qué aparece con cada frase, su peso (`solemne`, `pesado`, `natural`, `ligero`, `tenso`) y el motivo de cada cámara. Lo que está en pantalla no se lee en voz alta: nombres completos, cargos, fechas y cifras exactas, y su equivalente en soles de hoy con asterisco y la nota `* conversión aproximada` (`fuentes.md`, «Conversión aproximada…»: 1 peso de 1852 ≈ 143 soles). **[INF]** es inferencia nuestra y se dice como tal.

**Sonido y LECCIONES n.º 20.** Los ambientes que nombra cada **Sonido** (mar, aves, viento) quedan en espera de grabaciones reales; el animatic va con música continua por escena y efectos puntuales (papel, pluma, chinche, sello, tiza, tic).

## El corcho de este episodio

El Ep. 3 abre en el corcho **como lo dejó el Ep. 2** (DIRECCION_EXPEDIENTE §1) y lo sigue llenando. Las reglas, en corto, para todas las escenas:

- **Ciclo:** se está en el corcho → la cámara entra en una pieza (`pesado`) y la explicación sigue afuera, en la Mesa, el mapa o la escena → vuelta al corcho (`solemne`): la pieza queda clavada con su flecha y su rótulo → al cierre de cada sección, el corcho completo de esa sección, quieto.
- **Lo que trae del Ep. 2** (piezas con `ep2` y `ep3` en `../expediente/reparto.json`): la foto de Echenique con su ficha `OFICIAL PREMIADO`; La Fuente con su acta sellada `DESTITUIDO → MINISTRO`; Castilla; Mendiburu, chico, en el borde; la nota de Murrieta; el recorte `CASAS DEL GUANO`; la silueta de Clay (testigo); la fila `OFICIALES PREMIADOS`; la foto de las islas; el escudo del Estado; y, abajo a la derecha, la pila `ADENTRO` con la flecha punteada que salía del guano y se detenía sin tocarla. Las piezas del Ep. 1 siguen en el borde izquierdo, apagadas: el corcho acumula. Si el A2 del Ep. 2 cambia ese estado, se toma el suyo.
- **Flechas:** las once de `relaciones.ts`, con la forma fija de cada tipo y su rótulo de ≤ 22 caracteres al lado. Se dibujan con hervido «al dibujar» y quedan quietas. Punteada = no pasó; tachada = se deshizo. **No más de dos rótulos nuevos a la vez** (DIRECCION_EXPEDIENTE §8).
- **Actas** (§3 y §14, D3–D4): las de **Novoa** (ESC 3), **Torrico** (ESC 5) y **Echenique** (ESC 6) se llenan y no se completan en este episodio, así que llevan el sello **`CONTINÚA`** (no «SIGUE EN EL EP. 4»): su hilo sigue en el Ep. 4 (`../expediente/README.md`, «su acta se cierra donde termina su hilo»). Novoa lo lleva porque el libro no registra pena y el Ep. 4 vuelve a su caso (`../004-el-lavado/guion-v2.md`, ESC 3). `CONTINÚA` es un sello, no un campo en blanco: se ve distinto de `SIN PENA REGISTRADA` y de `IMPUNE`. La de La Fuente, que viene sellada del Ep. 2, suma un renglón.
- **Recortes de 1850** (§11), con la regla de la época: saco de guano, vale de consolidación, pagaré, carta lacrada, pluma de ganso, tintero, sello de lacre, **reloj de bolsillo** (los plazos), quepí de coronel, levita y chistera, barco de vela, periódico de 1853, y el gallinazo y el cigarro recortados del grabado de 1855 (dominio público). Los documentos generados que llevan texto real encima (cartas, vale, expediente, libro, recorte de periódico) llevan el rótulo **`RECREACIÓN`** (§14).
- **Exageración por monto** (§14, D5): **cadena de oro y lentes oscuros a todos los que robaron mucho**, y solo donde Quiroz respalda la responsabilidad. Crece con el monto, en tres niveles. **Nivel 3** (cadena gruesa y larga, dos pares de lentes, el segundo torcido sobre la frente): **Coz** (731 200 en vales, el 5.º monto más grande, n. 122; «figura satélite» de los tratos, p. 175). **Nivel 2** (cadena mediana, un par): **Tristán** (124 000, p. 175), **La Fuente** (82 500 y «una participación probada en lo cobrado ilícitamente», p. 174 y n. 121) y **Torrico** (23 100 oficiales; «una participación mucho mayor», n. 120, y «acumuló un cuantioso fondo privado con lo obtenido ilegalmente con la consolidación», p. 174). Torrico va en el nivel 2 y no en el 3 por decisión de Gerson (§15): la talla sigue al monto que da la fuente, y su monto oficial es bajo aunque Quiroz diga que su participación fue «mucho mayor»; su responsabilidad respaldada lo mantiene por encima del nivel 1. **Nivel 1** (cadena fina, un par): **Saco** (78 800) y **Rivas** (77 500), satélites (p. 175 y n. 122), y **Echenique** (13 800 oficiales, n. 126; con sus ministros «encabezaban obscuros intereses», p. 174). Los «hasta dos millones» de Echenique son sospecha (n. 126) y no suben su nivel. **Sin exageración:** Novoa, Elías, Mendiburu, los ministros sin monto y los colectivos. La cadena nunca lleva cifra; entra con la flecha de dinero de cada uno; nunca en la ESC 3 ni cerca del acta de Novoa o de las personas esclavizadas.
- **Respiros:** el cuervo en la ESC 4 y el gato en la ESC 6. Lejos de Novoa y de las personas esclavizadas, y de los reclamantes que quedaron fuera.
- **Corcho más liso u oscuro** detrás de la zona de lectura (INFORME 18, decisión de Gerson).

## Las cuatro secciones

Cada una cierra con un «entonces» y con el corcho completo de la sección. Las escenas de en medio cierran sin la fórmula, para que no suene siete veces (auditoría, §3).

- **I · Por qué justo entonces** (ESC 0 a 2): la paradoja, su respuesta y el mecanismo.
- **II · El caso y la red** (ESC 3 y 4): Novoa y los que cobraron alrededor.
- **III · La cuenta** (ESC 5 y 6): cuánto, quiénes, y la defensa del presidente.
- **IV · Quién lo contó, y lo que sigue** (ESC 7).

Encadenamiento (prueba de «pero» y «por eso», `direccion-historia` §2.2):

```
ESC 0  La deuda se multiplicó casi por cinco en un año, justo cuando había guano para pagarla.
       → PERO esos millones no eran un préstamo nuevo: eran papeles viejos.
ESC 1  Reclamos que no valían nada; el guano les pone precio; ley, expediente, plazo, vale; un presidente con gastos.
       → PERO la ley tenía huecos:
ESC 2  Por los dos huecos entra el negocio de las cuatro manos, y eso tiene nombre: corrupción.
       → POR ESO, un caso con nombres y cifras:
ESC 3  Un reclamo fuera de plazo se aprueba días después por mucho más de lo pedido; lo cuenta el propio intermediario.
       → PERO Novoa no fue un caso aislado:
ESC 4  Un mariscal pide firmas «de preferencia»; coroneles y parientes cobran; un grabado se burla.
       → POR ESO la deuda creció como creció:
ESC 5  Una carrera contra los plazos: de cinco a veinticuatro millones; los consolidados y su cabecilla.
       → PERO el presidente lo contaba de otra forma:
ESC 6  «Miles de familias», decía Echenique; los expedientes, la grava y el 65 % dicen otra cosa.
       → PERO esa defensa tuvo eco, y la desmontó un historiador:
ESC 7  La tesis de Quiroz. Y Mendiburu sale para Londres con los vales.
```

**Curva de intensidad:** `3 · 3 · 2 · 5 · 3 · 4 · 3 · 2`. El pico es Novoa (ESC 3), con el único silencio. La ESC 1 sube a 3 porque ahora responde la paradoja.

**Mapa de preguntas.** ¿Desde cuándo? ESC 1. ¿Quiénes? ESC 3, 4 y 5. ¿Cómo? ESC 2 y 3. ¿Cuánto? ESC 0, 3, 5 y 6. ¿Impunes? Solo para 1852 (ESC 3: «hasta aquí… el libro no registra ninguna pena» por Novoa; ESC 6: nadie iba a pararlos desde el gobierno); el resto, en el Ep. 4: por eso las tres actas llevan `CONTINÚA`.

---

## ESC 0 — El gancho

Primero el golpe (DIRECCION_DE_VIDEO §2.5): dos cifras con fuente, la paradoja y la pregunta, sobre el corcho que dejó el Ep. 2.

**Cambio:** de «una deuda es una deuda» a «una deuda se puede inflar, y alguien la infló».
**Intensidad:** 3.
**Carga en la voz:** 1851, cinco millones, veinticuatro millones, el guano (4 en ≈ 32 s).

<!-- bucle: ¿cómo se infló la deuda justo cuando había con qué pagarla? La causa se responde en la ESC 1; el cómo y el cuánto, en la ESC 5. -->

**VO:**
En mil ochocientos cincuenta y uno, el Estado peruano reconocía una deuda de unos cinco millones de pesos con sus propios ciudadanos. [PAUSA 0,8s] Un año después, la cuenta llegaba a veinticuatro millones: casi cinco veces la cifra anterior. [PAUSA 1,2s]

Y eso pasó justo cuando el país tenía, al fin, una riqueza con qué cubrirla: el guano. [PAUSA 1s]

¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla? [PAUSA 1,5s] La respuesta quedó escrita en expedientes, vales y cartas con firma. [PAUSA 1,5s]

**Imagen:**
- Abren las pruebas de imprenta del libro en el capítulo 2 (gramática de la serie), 1,5 s, y se apoyan sobre el corcho como una pieza más, clavada arriba a la izquierda. La cámara está en el corcho **como lo dejó el Ep. 2** (ver arriba), quieta 0,8 s antes de la voz: el espectador que viene del Ep. 2 lo reconoce; el que llega nuevo ve un tablero lleno de gente que todavía no conoce, y eso es parte del gancho.
- «cinco millones»: la cámara va a la pila `ADENTRO`, `pesado`. Sobre ella cae un recorte en semitono, una pila de vales, con su cartulina `DEUDA CON SUS PROPIOS CIUDADANOS · 1851 · ≈ 5 MILLONES DE PESOS` (aquí todavía no se dice «consolidada»: el término se presenta en la ESC 1) y, debajo, chico, `≈ 715 MILLONES DE SOLES DE HOY*`.
- «Un año después»: la pila crece, `pesado`, hasta `24 MILLONES DE PESOS · 1852` y `≈ 3400 MILLONES DE SOLES DE HOY*`; el rojo del corrector la subraya: es la deuda inflada. La cámara está quieta: lo que se mueve es la pila. Al pie, `* conversión aproximada`.
- «el guano»: la flecha punteada que el Ep. 2 dejó a medio camino, desde la foto de las islas, se redibuja entera como flecha de **flujo** (hueca, ocre) y llega a la pila: `PLATA PARA LA DEUDA`. Es la promesa del Ep. 2 cumplida, y el motivo de la paradoja.
- La pregunta se escribe con tiza en una pizarrita clavada en el corcho, al lado de la pila: `¿CÓMO SE INFLÓ LA DEUDA JUSTO CUANDO, POR FIN, HABÍA CON QUÉ PAGARLA?`, con el brillo sobre `POR FIN`. Al lado de la pila de 24 y de la flecha del guano, se lee sola.
- «expedientes, vales y cartas»: tres recortes entran `ligero`, uno por palabra, levitan sobre el corcho y se pegan en fila con un golpe cada uno: una carpeta atada, un vale y una carta lacrada. Los tres vuelven: la carpeta en la ESC 3, el vale en la ESC 1 y la carta en la ESC 4.

**Sonido:** sin música hasta la pregunta; un golpe grave cuando la pila llega a 24; el papel de los tres recortes, uno por golpe. En la pregunta, solo papel. La música entra, baja, con «La respuesta».

**Fuente:** Q, p. 170 («de cinco millones de pesos en 1851 a 24 millones en 1852»; 24 entre 5 da 4,8); Q, pp. 164–169 y Ep. 2, ESC 7–9 (el guano como ingreso y el arreglo de 1849); `fuentes.md`, «Conversión aproximada…» (1 peso ≈ 143 soles: 5 000 000 × 143 ≈ 715 millones; 24 000 000 × 143 ≈ 3432 millones, rango 3288–3552: se redondea a 3400). Las dos conversiones son nuevas: ver la revisión, §6.

---

## ESC 1 — Papeles que no valían nada

Abre con la **bisagra**, no con el contexto (auditoría, §7): la deuda inflada eran reclamos viejos, y el guano les puso precio. Castilla y el año pasan a la ficha. Presenta: *reclamo*, *las casas del guano*, *consolidación*, *expediente*, *plazo oficial* y *vale*; Echenique, sin depender del Ep. 2.

**Cambio:** de «el guano resolvió las deudas» a «el guano les puso precio a unos papeles que no valían nada, y el gobierno que iba a aprobarlos lo presidía un hombre con gastos que no podía cubrir».
**Intensidad:** 3.
**Carga en la voz:** Chincha, las casas del guano, Londres, 1850, Ramón Castilla, 1851, Echenique (7 en ≈ 2 min 36 s).

**VO:**
La deuda que se infló no era un préstamo nuevo. [PAUSA 0,5s] Eran reclamos: papeles con los que la gente le cobraba al Estado deudas de la guerra de independencia, y a veces de la colonia. [PAUSA 1s]

Un comerciante, por ejemplo, le había prestado dinero al gobierno en un apuro. Un hacendado reclamaba el ganado y las cosechas que se habían llevado para mantener a las tropas. [PAUSA 1,2s]

Durante décadas, esos reclamos casi no valieron nada. [PAUSA 0,6s] Según el historiador Alfonso Quiroz, el Estado en general ni siquiera los había reconocido, o los había garantizado con billetes muy depreciados. [PAUSA 1,2s]

Hasta que llegó la plata del guano. [PAUSA 0,6s] Frente a Pisco están las islas de Chincha, cubiertas del excremento de las aves marinas, que en Gran Bretaña se compraba como abono. [PAUSA 1s]

Sacarlo exige muchos brazos. En las islas hay jornaleros libres, pero también presos, personas esclavizadas e inmigrantes chinos sometidos a trabajo forzoso. [PAUSA 1,5s]

El Estado no vendía el guano por su cuenta. [PAUSA 0,4s] Se lo encargaba a unas casas comerciales, que cobraban una comisión y le adelantaban plata al gobierno. [PAUSA 0,6s] En este episodio las llamamos las casas del guano. [PAUSA 1s]

Con esos ingresos, el Estado ya había arreglado su deuda de Londres, y ahora podía atender la de adentro. [PAUSA 0,6s] Por eso la deuda creció justo cuando había con qué pagar: el guano les puso precio a reclamos que no valían nada. [PAUSA 1,5s]

En mil ochocientos cincuenta, en el gobierno de Ramón Castilla, se dio una ley para ordenar esa deuda. Había que revisar cada reclamo, decidir cuánto valía y empezar a pagarlo. A esa operación se le llamó consolidación. [PAUSA 1s]

Cada reclamo se presentaba con sus papeles en una carpeta, el expediente, y tenía un plazo oficial para su aprobación. [PAUSA 1s]

Con el visto bueno, el acreedor recibía un vale: un papel en el que el Estado se comprometía a devolverle esa suma, con intereses. [PAUSA 0,6s] No era plata en la mano, sino una promesa de pago, y esa promesa se podía vender. [PAUSA 1s] Un reclamo que no valía nada se volvía así un papel con precio: Quiroz lo llama el toque de Midas de la consolidación. [PAUSA 1,2s]

En mil ochocientos cincuenta y uno llegó a la presidencia José Rufino Echenique. [PAUSA 0,5s] Fue uno de los oficiales de alto rango que, después de la independencia, recibieron como premio bienes confiscados. [PAUSA 1s] Según Quiroz, la campaña le había costado mucho más de lo que podía ganar como presidente. [PAUSA 0,6s] Y según un diplomático estadounidense, las casas del guano aprovechaban ese apuro con préstamos personales, para tener a Echenique de su lado. [PAUSA 1,2s]

Así, unos papeles dormidos se volvieron cobrables, y el gobierno que iba a aprobarlos lo presidía un hombre con gastos que su sueldo no cubría. [PAUSA 2s]

**Imagen:**
- **Salida del corcho.** «reclamos»: la cámara entra, `pesado`, en la carpeta atada del gancho y la carpeta se vuelve la Mesa: un folio de reclamo con pestaña roja (galería, `chatgpt/objetos`). Ficha a máquina, en el carril de abajo: `PERÚ · HACIA 1850 · GOBIERNA RAMÓN CASTILLA (1845–1851)`. Es la información que salió de la voz.
- «Un comerciante», «Un hacendado» (2A, como en el v2): los dos ejemplos entran al nombrarse, rotulados `EJEMPLO`, y quedan juntos bajo `LA DEUDA DE ADENTRO`.
- «casi no valieron nada»: los folios se apilan polvorientos, sin brillo; sobre dos de ellos, un recorte de billete gastado con la cartulina `BILLETES «EXTREMADAMENTE DEPRECIADOS» · Q, p. 169`. En la pausa, sin voz, la ficha `ANTES DE LA LEY, DESDE FINES DE LA DÉCADA DE 1840, ALGUNOS RECLAMOS YA SE GARANTIZABAN CON VALES · Q, p. 170` (es el «desde cuándo», que pasó de la voz a la pantalla; 92 caracteres: necesita 5,5 s, ver respiro abajo). **Con «Alfonso Quiroz»** (antes, en la misma frase): su medallón (`001-el-hombre`, `medallon-quiroz-b.png`) se clava arriba del corcho con la ficha `ALFONSO W. QUIROZ (1956–2013) · HISTORIADOR · AUTOR DE «HISTORIA DE LA CORRUPCIÓN EN EL PERÚ»` (§14: que no se olvide su cara). Queda ahí todo el episodio, apartado del tablero de los investigados.
- «la plata del guano»: corte a las islas v3 (1A): mar, aves, ficha `ISLAS DE CHINCHA · FRENTE A PISCO`. Mapa con Lima, Pisco y Chincha, sin fronteras de 1850.
- «muchos brazos» (1B, como en el v2): extracción, llenado y embarque. Ningún rótulo sobre una figura concreta: el aspecto no documenta la condición de nadie. **Respiro de montaje (3 s):** el barco se carga y la cámara está quieta.
- «unas casas comerciales»: un recorte de semitono de un comerciante de levita y chistera entra `ligero` entre el barco y una oficina; flechas chicas `VENDE EL GUANO Y COBRA COMISIÓN` y `ADELANTA PLATA AL GOBIERNO`. Con «las casas del guano», el recorte vuelve al corcho y se clava sobre la nota del Ep. 2 `CASAS DEL GUANO`, que ahora tiene su cartulina: `VENDEN EL GUANO DEL ESTADO · COBRAN COMISIÓN · LE ADELANTAN PLATA AL GOBIERNO`. Es el término que la voz repite igual de aquí en adelante.
- «su deuda de Londres»: en el corcho, un sello chico `DEUDA DE LONDRES ARREGLADA · 1849` cae sobre la carpeta del Ep. 2 que sale hacia la derecha (Londres vuelve en la ESC 7).
- **«el guano les puso precio»** (la bisagra): la cámara vuelve a los folios polvorientos, `solemne`; la flecha de flujo del gancho los toca y pasan de gris a ocre, uno por uno, sin oro ni brillo. **Respiro de montaje (2 s):** quieto sobre los folios ocres. Es la imagen de la respuesta.
- «En mil ochocientos cincuenta» (2B): ficha `LEY DEL 16 DE MARZO DE 1850`; el reclamo pasa de `PRESENTADO` a `RECONOCIDO`. Con «consolidación», la palabra entra en la pizarra con su definición en tiza, `CONSOLIDAR: REVISAR UN RECLAMO VIEJO, FIJAR SU VALOR Y PAGARLO CON UN VALE`, y se queda (la misma operación que dice la voz).
- «el expediente»: el folio entra en una carpeta atada, que lleva su rótulo `EXPEDIENTE`. Con «un plazo oficial», sobre la carpeta se apoya un recorte de **reloj de bolsillo** con la cartulina `PLAZO OFICIAL`. El reloj queda en el corcho: vuelve en la ESC 3 y en la ESC 5.
- «un vale» (2C): el vale, quieto, con `OBLIGACIÓN DEL ESTADO` y `6 % DE INTERÉS`, y arriba, chico, `RECREACIÓN` (no es un vale real). Las monedas quedan aparte: el vale no es efectivo. Con «se podía vender», el vale cambia de mano una vez, `ligero`. Con «toque de Midas», la tiza escribe `«EL TOQUE DE MIDAS DE LA CONSOLIDACIÓN» · Q, p. 170` y, debajo, más chico, `MIDAS: EL REY DEL MITO QUE VOLVÍA ORO TODO LO QUE TOCABA`; el vale pasa de gris a ocre, como los folios.
- **Vuelta al corcho.** «Echenique»: la cámara sale de la Mesa al corcho, `solemne`. La foto de Echenique (recorte del retrato de Commons, con clip) cambia de ficha: `OFICIAL PREMIADO` baja a un renglón y arriba queda `JOSÉ RUFINO ECHENIQUE · PRESIDENTE · 1851–1855`. Con «premio», la fila `OFICIALES PREMIADOS` del Ep. 2 brilla un instante.
- «un diplomático estadounidense»: la silueta de Clay (testigo) se enciende. Desde `CASAS DEL GUANO` se dibuja una flecha de **dinero** (lisa, roja) hasta la foto de Echenique: `PRÉSTAMOS PERSONALES`. La cita, en el carril de abajo: `«ASEGURAR LA INFLUENCIA DEL NUEVO PRESIDENTE MEDIANTE PRÉSTAMOS PERSONALES» · J. RANDOLPH CLAY, SEGÚN Q, p. 168`.
- «papeles dormidos»: desde los acreedores (un recorte de folios atados, colectivo) al escudo del Estado se dibuja la flecha de **deuda** (ondulada, violeta): `RECLAMOS VIEJOS`. Quieto durante la pausa: el corcho con lo que la escena clavó (los reclamos, las casas del guano, el reloj, Echenique y su flecha).

**Sonido:** papel seco en los folios; mar y aves con las islas (en espera de grabación; si no hay, solo música); la pala y los sacos en el respiro del barco; un tic de reloj, uno solo, en «plazo oficial»; la pluma en «revisar cada reclamo»; papel seco cuando el vale cambia de mano; la chinche en cada pieza que vuelve al corcho.

**Fuente:** Q, p. 169 («dos tipos distintos de deuda interna»: la de expropiaciones y préstamos forzosos, que «en general, no había sido reconocida, o había sido garantizada con billetes gubernamentales extremadamente depreciados»; préstamos de emergencia de comerciantes; la consolidación beneficia intereses «mediante los recursos públicos del guano»); Q, prólogo de Cueto, pp. 17–18 (deuda «desde el periodo colonial»); B, pp. 20–21 (bienes tomados para las tropas); B, prólogo de 1984, pp. 10–11 (situaciones laborales en las islas); C, cap. 1 (extracción y embarque); Q, pp. 164–168 (consignatarios: venden el guano del Estado, comisión, adelantos) y Ep. 2, ESC 7–8; V, p. 26 (el arreglo de 1849); [INF] «el guano les puso precio a reclamos que no valían nada», que junta Q, p. 169 (se pagaron con el guano) y p. 170 (reclamos que «antes de 1850 prácticamente carecían de valor» y «el toque de Midas de la consolidación»); Q, p. 170 y n. 111 (ley del 16 de marzo de 1850; garantías «desde finales del decenio de 1840»); Q, p. 171 («el plazo oficial para su aprobación»); Q, p. 180 (vales «que ganaban un interés de 6 por ciento»); Q, pp. 131–132 (Echenique entre los «oficiales de alto rango» recompensados con bienes expropiados); Q, p. 168 (gasto en la elección; Clay y los préstamos personales, consignatarios que «se aprovechaban de dichas circunstancias»). «Expediente» se define con palabras nuestras.

---

## ESC 2 — La ley de los dos huecos

Cierra la sección I. Es el párrafo que enseña el mecanismo y le pone nombre. La definición de corrupción se acorta en la voz (auditoría, §3, caída 2) y se apoya en la pizarra.

**Cambio:** de «pagar las deudas es una buena idea» a «una buena idea con dos huecos, y lo que entró por ellos tiene un nombre: corrupción».
**Intensidad:** 2.
**Carga en la voz:** ninguna cifra ni nombre nuevo, salvo *corrupción*.

**VO:**
La idea de la consolidación era buena, y Quiroz lo reconoce: un Estado que paga lo que debe recupera la confianza de quienes podrían prestarle. Para él, fue un fundamento del crédito público moderno en el Perú. [PAUSA 1,2s]

Pero la ley tenía dos huecos, según Quiroz. Le faltaban reglas claras para los reclamos mal sustentados y para vender o traspasar un vale. [PAUSA 1s]

Por esos huecos entró el negocio. Los especuladores compraban reclamos viejos muy barato y luego gestionaban que el Estado los reconociera por un valor muchas veces mayor. [PAUSA 1s]

Para lograrlo había ayuda. Algunos capitalistas movían los expedientes por encargo, y ciertos funcionarios prometían un reconocimiento privilegiado a cambio de participaciones y comisiones ilegales. [PAUSA 0,6s] También se falsificaron documentos y firmas, y se sobornó a empleados del gobierno. [PAUSA 1s]

Así, un reclamo podía pasar por cuatro manos: alguien vende barato, otro compra, un tercero mueve el expediente y un funcionario lo aprueba. [PAUSA 1,5s]

Para Quiroz, eso tiene un nombre: corrupción. [PAUSA 0,6s] Es el mal uso del poder público por camarillas de funcionarios coludidas con intereses privados. [PAUSA 0,4s] Desvían recursos y tuercen las reglas, contra el desarrollo del país. [PAUSA 1s] No es solo el tosco saqueo de los fondos públicos, como se suele creer. [PAUSA 1,2s]

Entonces, el guano les puso precio a los reclamos viejos, y por los huecos de la ley se metieron quienes sabían cobrarlos. [PAUSA 2s]

**Imagen:**
- «La idea de la consolidación era buena»: en la Mesa, un comerciante vuelve a acercarse al edificio del Estado, `natural`: el «crédito público».
- «dos huecos» (como en el v2): el corrector encierra en rojo dos renglones vacíos de la ley, `SIN REGLA: RECLAMOS MAL SUSTENTADOS` y `SIN REGLA: VENTA O TRASPASO DEL VALE`.
- **Salida del corcho:** con «Por esos huecos», la cámara entra en los folios ocres del corcho y vuelve a la Mesa. 2D (como en el v2): el mismo papel pasa del reclamante al comprador. Dos campos, `PRECIO DE COMPRA` (bajo) y `VALOR RECONOCIDO` (alto), sin cifras inventadas.
- «había ayuda» (2E): el intermediario y el funcionario con sus fichas de función (figuras genéricas de la galería, no personas reales). El acuerdo ilegal no se dibuja como pago: entra un recorte de **apretón de manos dentro de un sobre lacrado**, levita sobre los dos y se pega con un golpe. Con «se falsificaron documentos y firmas», una firma se calca sobre otra, `ligero`, y el corrector la tacha; un recorte de pluma de ganso queda al lado.
- «cuatro manos» (2F): el circuito completo, un tic por mano, y la cámara quieta.
- **Vuelta al corcho**, `solemne`. Las cuatro manos quedan clavadas como cuatro fichas (`VENDE BARATO`, `COMPRA`, `MUEVE EL EXPEDIENTE`, `APRUEBA`) y se unen con tres flechas, de a una o de a dos (nunca más de dos rótulos nuevos a la vez): **flujo** de los acreedores a los especuladores, `RECLAMOS A BAJO PRECIO`; **dinero** de los especuladores a los funcionarios, `COMISIONES ILEGALES`; y **favor** (con lazo) de los funcionarios a los especuladores, `APRUEBAN SUS RECLAMOS`.
- «corrupción»: una pizarrita clavada en el corcho, al lado del circuito. La tiza escribe dos renglones cortos, uno por frase, y solo brilla el que se nombra: `QUIÉNES: FUNCIONARIOS COLUDIDOS CON INTERESES PRIVADOS` y `CÓMO: DESVÍAN RECURSOS Y TUERCEN LAS REGLAS`. Debajo, chica, la definición textual de la p. 38 para quien ponga pausa. Con «tosco saqueo»: `NO SOLO «EL TOSCO SAQUEO DE LOS FONDOS PÚBLICOS» · Q, p. 38`.
- **«Entonces»: el corcho de la sección I**, completo y quieto. La cámara se abre, `pesado`, y se ve todo lo clavado desde el gancho: la pila de 24 con su flujo desde el guano, los folios ocres, el reloj, Echenique con su flecha de las casas del guano, el circuito de cuatro manos y la pizarrita. **Respiro de montaje (3 s):** el tablero quieto. Es la primera pausa natural para un anuncio intermedio (auditoría, §4).

**Sonido:** un tic por cada mano del circuito; la tiza en cada renglón; la chinche en cada ficha que se clava; la música sostiene sola el respiro del corcho.

**Fuente:** Q, p. 169 (la meta de «renovar la confianza en el crédito público nacional»; «un fundamento importante del crédito público moderno en el Perú»); Q, p. 170 (los dos vacíos de la ley; compra «a muy bajo precio» y reconocimiento «a un valor muchas veces mayor»; capitalistas que auspiciaban expedientes por comisión; funcionarios que prometían «un reconocimiento privilegiado a cambio de participaciones y comisiones ilegales»); Q, p. 171 («Se falsificaron documentos y firmas, y se sobornó a los empleados del gobierno»); Q, p. 38 (definición: «el mal uso del poder político-burocrático por parte de camarillas de funcionarios, coludidos con mezquinos intereses privados, para así obtener ventajas económicas o políticas contrarias a las metas del desarrollo social mediante la malversación o el desvío de recursos públicos, y la distorsión de políticas e instituciones»; «No se trata tan solo del tosco saqueo de los fondos públicos»); [INF] el reparto en cuatro manos; `../expediente/reparto.json` (relaciones del Ep. 3, ESC 2).

---

## ESC 3 — El expediente de Novoa

Abre la sección II. El dato más fuerte del episodio y el único silencio. El texto es el aprobado, con tres cambios: Torrico sin el cargo dudoso, de dónde sale la historia (la carta de Elías) y la frase de la pena, que deja el acta en `CONTINÚA`. **El acta de Novoa es el ancla de la escena:** se llena campo por campo con la voz y se sella `CONTINÚA` al final.

**Cambio:** de «así funcionaba» a «así se aprobó un reclamo que el presidente había dado por vencido, y hasta aquí nadie respondió por él».
**Intensidad:** 5.
**Carga en la voz:** Novoa, quinientas, treinta y dos años, Elías, quinientos a seiscientos mil, doscientos mil, novecientos cuarenta y ocho mil quinientos, Torrico, ciento ochenta mil (9 en ≈ 1 min 54 s; como en el v2, el tope se pasa en el caso, que es el que retiene).

**VO:**
Un expediente muestra con nombres y cifras dos de las cuatro manos: el intermediario y el funcionario. [PAUSA 0,6s] Ignacia Novoa de Arredondo reclamaba el valor de una hacienda expropiada. Entre sus bienes contaba a quinientas personas esclavizadas, y además pedía lo que la propiedad habría dejado de ganar durante treinta y dos años. [PAUSA 1s] En el Perú de entonces, la esclavitud era legal: se abolió dos años después. [PAUSA 1,5s]

Su intermediario era Domingo Elías, uno de los capitalistas más importantes del país. Gestionaba el reclamo a cambio de una comisión, en un acuerdo que Quiroz considera legítimo. Y no era el único expediente que movía. [PAUSA 0,6s] En mil ochocientos cincuenta y dos intentó que el gobierno lo aprobara por quinientos mil a seiscientos mil pesos. Para sí esperaba doscientos mil. [PAUSA 1s]

El presidente Echenique le dijo en persona a Elías que el reclamo estaba fuera de plazo. [PAUSA 1,5s]

Días después, se aprobó. [PAUSA 0,8s] Por novecientos cuarenta y ocho mil quinientos pesos en vales. [SILENCIO 2s] Era mucho más de lo que había pedido el propio Elías: de una vez y media a casi el doble. [PAUSA 1s]

Según Quiroz, eso fue posible gracias a la participación directa del general Juan Crisóstomo Torrico, un ministro en quien Echenique confiaba en exceso. [PAUSA 0,6s] Torrico le aseguró a Novoa que el reclamo solamente podía aprobarse con su intervención. [PAUSA 1s] Y Quiroz anota que ella probablemente recibió alrededor de ciento ochenta mil pesos, también en vales. [PAUSA 1,5s]

Lo sabemos por el propio Elías. [PAUSA 0,4s] El caso lo enfrentó con Echenique y con Torrico. [PAUSA 0,4s] Al año siguiente, Elías denunció la consolidación en dos cartas que publicó un periódico de Lima, y ahí contó este caso. [PAUSA 1,2s]

No sabemos adónde fue cada peso de la diferencia. Lo que sí documenta Quiroz es quién dijo que el reclamo estaba fuera de plazo, quién intervino después y cuánto se terminó aprobando. [PAUSA 1s] Y hasta aquí, por este expediente, el libro de Quiroz no registra ninguna pena. [PAUSA 1,5s]

**Imagen:**
- **Salida del corcho:** con «Un expediente», la cámara entra en la carpeta atada del gancho, `pesado`, y la carpeta se abre sobre la mesa cenital de la escena 3 (sistema de la escena del v2). Al lado, sobre la carpeta de manila, el **acta de Novoa**, vacía, con su grilla. El folio del expediente (generado) lleva `RECREACIÓN` arriba, chico.
- «Ignacia Novoa de Arredondo» (3A): la foto es su silueta sin rasgos (no hay retrato), con clip. Campos del acta que se escriben a máquina con la voz: `IGNACIA NOVOA DE ARREDONDO · RECLAMANTE · 1852`; con «hacienda expropiada», `QUÉ RECLAMÓ: UNA HACIENDA EXPROPIADA Y LO QUE DEJÓ DE GANAR EN 32 AÑOS`. Con «quinientas personas esclavizadas», un renglón aparte, sin cifra de dinero al lado: `ENTRE SUS «BIENES», 500 PERSONAS ESCLAVIZADAS` (nunca un precio sobre una persona). Con «se abolió», ficha pequeña en el carril de abajo: `ABOLICIÓN · DECRETO DE HUANCAYO · 3 DE DICIEMBRE DE 1854`. Nada del gato ni del cuervo en esta escena.
- «Domingo Elías» (3B): su foto (recorte del retrato de Commons, instantánea con chinche) entra a la mesa y se une al expediente con una flecha de **parentesco o negocio** (doble, sin dirección): `INTERMEDIARIO`. Con «no era el único», detrás del expediente asoman, desenfocados, otros dos lomos sin nombre. Rótulos: `ELÍAS PIDE: DE 500 000 A 600 000 PESOS` y debajo `≈ 70–85 MILLONES DE SOLES DE HOY*`; más chico, `SU COMISIÓN ESPERADA: 200 000 PESOS`.
- «fuera de plazo» (3C): entra Echenique con su etiqueta, sin presentación. El reloj de bolsillo de la ESC 1 vuelve sobre el expediente y la tapa se cierra con un clic. El estado `FUERA DE PLAZO` se estampa. El documento se detiene.
- «Días después» (3D): nada se mueve. Con la cifra cae el rótulo `948 500 PESOS EN VALES`, `solemne`, y debajo `≈ 135 MILLONES DE SOLES DE HOY*`. El **silencio de 2 s** es sobre esa imagen quieta (DIRECCION_DE_VIDEO §2.10). Con «una vez y media a casi el doble», al lado del pedido de Elías, en dos renglones: `1,58 VECES 600 000` y `1,90 VECES 500 000`.
- «Torrico»: su foto (recorte del retrato de Courret, con clip) entra con la ficha `GRAL. JUAN CRISÓSTOMO TORRICO · MINISTRO DE ECHENIQUE: PRIMERO PREMIER, LUEGO MINISTRO DE GUERRA · Q, p. 174`. Con «le aseguró», una línea se escribe en tinta debajo: `LE ASEGURÓ A NOVOA QUE «SOLAMENTE PODRÍA SER APROBADO CON SU INTERVENCIÓN» · Q, p. 171`.
- «ciento ochenta mil» (3E): campo del acta `CUÁNTO: SE APROBARON 948 500 EN VALES · ELLA RECIBIÓ «PROBABLEMENTE» UNOS 180 000 EN VALES (≈ 26 MILLONES DE SOLES DE HOY*)`. «Probablemente» y «en vales» al mismo tamaño que la cifra.
- **«Lo sabemos por el propio Elías»:** un recorte de periódico de 1853 en semitono entra `ligero` con su cartulina `CARTA DE ELÍAS A ECHENIQUE · LIMA, 16 DE AGOSTO DE 1853 · PUBLICADA EN «EL COMERCIO» · Q, n. 112`, y encima se pega un recorte de **lupa**. El recorte de periódico es generado y no imita la cabecera real: lleva `RECREACIÓN`. Campo del acta: `LO HIZO PÚBLICO: DOMINGO ELÍAS, EN CARTAS DE 1853`. Es la primera vez que el intermediario se ve también como denunciante: el hilo sigue en el Ep. 4.
- **Vuelta al corcho**, `solemne`, con «No sabemos adónde». Quedan clavadas, alrededor del expediente, las fotos de Novoa, Elías, Echenique y Torrico, y entran sus flechas, de a dos: **deuda** de Novoa al Estado, `948 500 EN VALES`; **castigo** de Echenique a Novoa, `FUERA DE PLAZO` (sin comillas: Quiroz no lo dice con esas palabras), que se dibuja y enseguida se **tacha** con el rojo del corrector (se deshizo); **favor** de Torrico a Novoa, `«CON SU INTERVENCIÓN»`; **cargo** de Echenique a Torrico, `MINISTRO`; y **denuncia** (rayada) de Elías a Torrico, `DENUNCIA, 1853`.
- **«ninguna pena»:** últimos campos del acta, `A QUIÉN PERJUDICÓ: EL ESTADO, QUE TENÍA QUE PAGAR ESOS VALES` y `QUÉ LE PASÓ: EL LIBRO NO REGISTRA PENA`, y el sello grande cae, `tenso`, con golpe: **`CONTINÚA`** (D3: el libro no registra pena y el Ep. 4 vuelve a su caso; no dice «IMPUNE» ni cierra el acta). Fuente al pie del acta: `Q, p. 171 y n. 112–113`. El acta se clava en el corcho bajo la foto de Novoa. **Respiro de montaje (2,5 s):** el acta con su sello, quieta. En total el acta estuvo a la vista unos 2 min: le alcanza para leerse (INFORME 18: un acta pide 20–30 s).

**Sonido:** la máquina de escribir en cada campo del acta, baja; la música baja desde «fuera de plazo» y el clic del reloj; el silencio de 2 s después de la cifra es absoluto (CLAUDE §6) y la música vuelve, baja, con «Era mucho más»; papel de periódico en la carta de Elías; el sello, seco, en «ninguna pena».

**Fuente:** Q, p. 171 y notas 112–113, cotejadas con la página impresa el 9 de noviembre de 2026 y de nuevo con la transcripción (`../../bibliografia/quiroz-2013-texto/Parte_02_PDF_104-206.md`, p. 171) el 1 de diciembre de 2026 (reclamo de «una hacienda expropiada con quinientos esclavos y su lucro cesante durante los siguientes treinta y dos años»; Elías y su comisión; 500 000–600 000 y 200 000; «no fue la única operación de reclamo en la cual actuó como intermediario»; «no había cumplido con el plazo oficial»; 948 500 pesos en vales; «participación directa de Torrico, quien le aseguró a Novoa que el reclamo solamente podría ser aprobado con su intervención»; «probablemente recibió alrededor de 180.000 pesos en vales»; «Este flagrante conflicto con Echenique y Torrico llevó a Elías a denunciar […] en dos cartas dirigidas a Echenique y publicadas en un periódico local en agosto de 1853»; n. 112: «Segunda carta de Elías a Echenique, Lima, 16 de agosto de 1853, en *El Comercio*»); Q, p. 170 (Elías entre «los capitalistas más importantes»); Q, p. 174 (Torrico, «primero como premier y luego como jefe del estratégico Ministerio de Guerra»; «El general Echenique confiaba excesivamente en Juan Crisóstomo Torrico»); decreto de Huancayo, 3 de diciembre de 1854 (abolición); `diseno/expediente.md` §6 y Q, p. 183 (Q no da nombres de condenados ni resultados de los juicios: de ahí «no registra ninguna pena»); recálculo: 948 500 entre 600 000 da 1,58 y entre 500 000 da 1,90; `fuentes.md`, «Conversión aproximada…» (70–85, 135 y 26 millones).

---

## ESC 4 — «Me los firmara de preferencia»

Responde «¿quiénes?» con las cartas de La Fuente, los coroneles, el suegro y el grabado de Torrico de 1855. Cierra la sección II. La Fuente se presenta sin depender del Ep. 2 (auditoría, §3: tres «episodio anterior»).

**Cambio:** de «un caso» a «una forma de trabajar, del mariscal al suegro del presidente».
**Intensidad:** 3.
**Carga en la voz:** La Fuente, 1831, Mendiburu, enero de 1852, «cuarenta mil y pico», Coz, setecientos mil, Tristán, ciento veinticuatro mil, 1855 (10 en ≈ 1 min 42 s: unos 6 por minuto, en el tope).

**VO:**
Novoa no fue un caso aislado. [PAUSA 0,6s] También cobró un personaje que el libro de Quiroz ya venía siguiendo: el mariscal Antonio Gutiérrez de la Fuente. [PAUSA 0,5s] En mil ochocientos treinta y uno lo habían sacado de la vicepresidencia, acusado de conspiración y de peculado. [PAUSA 0,4s] Peculado es robar los fondos públicos que uno tiene a su cargo. [PAUSA 1s]

Años después volvió al gobierno. [PAUSA 0,4s] En enero de mil ochocientos cincuenta y dos le escribió al ministro de Hacienda, Manuel de Mendiburu. [PAUSA 0,6s] Le pedía firmar unos vales que estaban a nombre de otras dos personas. [PAUSA 0,6s] Y le decía: «Me haría usted un distinguido servicio si usted me los firmara de preferencia». [PAUSA 1,2s]

En junio le volvió a escribir por el resto de ese expediente, que había salido con la firma de uno de ellos. [PAUSA 0,6s] Esta vez fue más directo: «Estos cuarenta mil y pico de pesos me pertenecen a mí exclusivamente». [PAUSA 1s] Los vales iban a nombre de otros, y él mismo afirmaba que eran suyos. [PAUSA 1,5s]

Entre los coroneles que cobraron, Felipe Coz recibió vales por más de setecientos mil pesos: el quinto monto más grande. [PAUSA 1,2s]

La familia tampoco se quedó fuera. Pío Tristán, el suegro de Echenique, de pronto se vio metido en tratos que le rindieron ciento veinticuatro mil pesos en vales, según Quiroz. [PAUSA 1,5s]

En mil ochocientos cincuenta y cinco, un grabado de Lima dibujó así a Torrico: en una carroza tirada por gallinazos, fumando un cigarro carísimo. [PAUSA 1s] Según Quiroz, ese cigarro representa los millones de pesos repartidos en la consolidación. [PAUSA 1,5s]

Entonces, el caso de Novoa no era una excepción: era la manera de trabajar de una red, desde el mariscal hasta el suegro del presidente. [PAUSA 2s]

**Imagen:**
- Peso de la escena: `natural` para las fichas, `tenso` para las cartas, que llegan rápido y frenan en seco al leerse la frase. La escena se queda en el corcho: aquí no hay salida, porque lo que se cuenta son relaciones entre personas que ya están clavadas.
- «un viejo conocido»: la cámara va, `pesado`, a la foto de La Fuente, que viene del Ep. 2 con su acta sellada `DESTITUIDO → MINISTRO`. La cita `«NUESTRO VIEJO CONOCIDO» · Q, p. 174` se escribe en su cartulina. Con «peculado», la tira `PECULADO: ROBAR LOS FONDOS PÚBLICOS QUE UNO TIENE A SU CARGO` en el carril de abajo (si el Ep. 2 la escribió con «=», se cambia allá también). Foto: `medallon-la-fuente.png` (foto de vejez de Courret), que `fuentes.md` («Rostros del expediente») da por buena para 1852; el de 1825 queda para el Ep. 2; cargo en la cartulina: `MARISCAL · MINISTRO DE GUERRA DE ECHENIQUE «EN ALGÚN MOMENTO» · Q, p. 174`, sin fecha.
- «Mendiburu»: su foto, chica en el borde del corcho desde el Ep. 2, se agranda y se clava al centro con la ficha `MANUEL DE MENDIBURU · MINISTRO DE HACIENDA · 1852` [VERIFICAR la licencia y la edad del retrato]. Flecha de **cargo** (en L) de Echenique a Mendiburu, `MINISTRO DE HACIENDA`.
- **Salida breve:** con «Le pedía firmar», la cámara entra en la foto de Mendiburu y la mesa es su escritorio. La carta del 7 de enero entra `tenso` y se asienta. Tinta sobre papel, transcripción textual, con su rótulo de recreación: `«TIENE U. A LA FIRMA UNOS VALES DE CONSOLIDACIÓN VALOR DE 98,000 PESOS QUE PERTENECEN A DON JUAN DE DIOS CARRIÓN Y D. MAXIMILIANO ALBERTINI. ME HARÍA U. UN DISTINGUIDO SERVICIO SI U. ME LOS FIRMARA DE PREFERENCIA» · LIMA, 7 DE ENERO DE 1852 · Q, n. 121` y, arriba, `RECREACIÓN · TEXTO DE Q, N. 121` (auditoría, §6). Debajo, chico: `U.: USTED`. Con «de preferencia», el corrector la subraya en rojo.
- La carta del 3 de junio entra igual y se pone encima, corrida: `«ESTOS 40 MIL Y PICO DE PESOS ME PERTENECEN A MÍ EXCLUSIVAMENTE» · LIMA, 3 DE JUNIO DE 1852`. Con «eran suyos», dos vales con los nombres `CARRIÓN` y `ALBERTINI` (con `RECREACIÓN`, como el vale de la ESC 1) se dan vuelta, `ligero`, y en el reverso dice `LA FUENTE`.
- **Vuelta al corcho y respiro del cuervo (4 s de montaje, sin voz).** La cámara vuelve, `solemne`, y se dibujan dos flechas: **favor** de La Fuente a Mendiburu, `«DE PREFERENCIA»`, y **dinero** del Estado a La Fuente, `82 500 EN VALES`. El acta de La Fuente suma un renglón, sin sello nuevo: `1852: 82 500 PESOS EN VALES · PIDE FIRMAS «DE PREFERENCIA» · Q, n. 121`. **Exageración, nivel 2** (D5), con la flecha de dinero: sobre su foto se pegan un par de lentes oscuros y una cadena mediana, con un golpe seco. Respaldo: «una participación probada en lo cobrado ilícitamente» (p. 174). Entonces, en la pausa: **el cuervo** se posa en el borde de la pila de vales, ladea la cabeza, mira a cámara y se lleva en el pico un vale que dice `CARRIÓN`. Sale volando; queda el hueco en la pila. Es La Fuente contado en miniatura, lejos del acta de Novoa (que está fuera de cuadro).
- «coroneles»: tres siluetas de uniforme (sin retratos: no se inventan caras), una por persona, como en `fuentes.md` («Rostros del expediente»): Coz con quepí, Rivas con el mismo quepí volteado y Saco con bicornio y banda. Fichas distintas y bien visibles: `CNEL. FELIPE RIVAS · 77 500 EN VALES`, `CNEL. FELIPE COZ`, `CNEL. PASCUAL SACO · 78 800 EN VALES` (Q, n. 122). Rivas y Saco entran ya con su **exageración de nivel 1** pegada (un par de lentes, cadena fina), sin golpe: no se les da un beat aparte. Tres flechas de **parentesco o negocio** desde Torrico, `A SUS ÓRDENES`, que entran de a una mientras la cita `«FIGURAS SATÉLITES INTERMEDIARIAS» · Q, p. 175` se escribe en una cartulina. Con «Felipe Coz», brilla solo él: flecha de **dinero** del Estado a Coz, `731 200 EN VALES`, y su cartulina `EL 5.º MONTO MÁS GRANDE DE LA CONSOLIDACIÓN · Q, n. 122`. **Exageración, nivel 3** (D5): con la cifra, dos pares de lentes (el segundo torcido sobre la frente) y una cadena gruesa caen sobre su silueta, `tenso`, con golpe.
- «Pío Tristán»: su foto desde el medallón (`medallon-tristan.png`, redibujo del óleo de Commons; ya no la silueta de anciano), ficha `PÍO TRISTÁN · SUEGRO DE ECHENIQUE`. Flecha de **parentesco** a Echenique, `SUEGRO`; con «ciento veinticuatro mil», flecha de **dinero** del Estado, `124 000 EN VALES`, la cita `«REPENTINAMENTE» · Q, p. 175` y la **exageración de nivel 2** (un par de lentes, cadena mediana), con golpe. En la pausa que sigue, sin voz y en la misma franja: `LA VIUDA DEL MINISTRO DE HACIENDA PIÉROLA: UN VALE DE 50 000 PESOS EN SU TESTAMENTO · 1857 · Q, p. 175`. La flecha `SOBRINO` de Saco a Tristán queda para el tablero final, sin rótulo nuevo encima de otro.
- **El grabado.** Con «un grabado de Lima», el corcho se oscurece y el grabado de 1855 entra como una pieza más, a media pantalla (la resolución no da para más), con su sombra de contacto. Ficha: `«GRATITUD DE LOS GALLINAZOS» · CÁNDIDO, «ADEFESIOS», LIMA, 1855 · BNP`. La cámara se acerca, `pesado`, de la carroza al cigarro. Un gallinazo y el cigarro se recortan del grabado (semitono, borde de tijera) y quedan levitando al lado: no se escribe nada todavía. El pie de Quiroz, con la palabra del episodio, queda para la ESC 5.
- **«Entonces»: el corcho de la sección II**, completo y quieto. La cámara se abre, `pesado`: Echenique y Torrico al centro; el expediente de Novoa con su acta y su sello `CONTINÚA`; Elías con su denuncia; La Fuente y sus cartas; Mendiburu; los coroneles; Tristán, la flecha `SOBRINO` y la viuda; el grabado. Las cadenas y los lentes ya pegados (La Fuente, Coz, Tristán, Rivas, Saco) se ven juntos por primera vez: su tamaño distinto dice quién recibió más. **Respiro de montaje (3 s).** Segunda pausa natural para un anuncio intermedio.

**Sonido:** el papel de las cartas, seco; una pluma en «de preferencia»; en el respiro, un aleteo y el papel que se lleva el cuervo; las siluetas sin efecto; en el grabado, la música en tensión baja y queda solo un viento leve, sin efecto cómico; un golpe de cierre suave con el «Entonces».

**Fuente:** Q, p. 174 («Nuestro viejo conocido, el mariscal Antonio Gutiérrez de la Fuente, que en algún momento fue ministro de Guerra de Echenique, tuvo, asimismo, una participación probada en lo cobrado ilícitamente con la consolidación»); Q, p. 153 (el «vicepresidente La Fuente», obligado a dejar el cargo en abril de 1831, «acusándolo de conspiración y peculado»); Q, p. 158 (ministro de Hacienda en 1843: «volvió al gobierno»); *peculado* con palabras nuestras, como en el Ep. 2 [VERIFICAR en el DLE]; Q, n. 121, pp. 174–175 (82 500 pesos; las cartas del 7 de enero y del 3 de junio de 1852 a «Manuel de Mendiburu, el entonces ministro de Hacienda», citas textuales); [INF] «los vales iban a nombre de otros, y él mismo afirmaba que eran suyos», que se lee en la carta del 3 de junio; Q, p. 175 (las «figuras satélites intermediarias»; Saco, sobrino de Tristán; Tristán «repentinamente», 124 000 pesos; el testamento de la viuda de Piérola); Q, n. 122 (Coz, 731 200, puesto 5); `fuentes.md`, «Grabados de época» (grabado n.º 2 de *Adefesios*, 1855, dominio público; Q, fig. 3 y su pie).

---

## ESC 5 — Contra el reloj: de cinco a veinticuatro millones

Abre la sección III. Cosecha los plazos de la ESC 1 y la pila del gancho, presenta la palabra del episodio y **dice en voz la respuesta completa** a la pregunta del gancho. Suma el párrafo de Torrico (nuevo, §12): su acta necesita voz para llenarse.

**Cambio:** de «algunos casos» a «la deuda se multiplicó casi por cinco, con una carrera final contra el reloj, y la red recibió su nombre y su cabecilla».
**Intensidad:** 4.
**Carga en la voz:** junio y octubre de 1852, cinco y veinticuatro millones, dieciséis por ciento, *los consolidados*, Torrico, veintitrés mil cien (6 en ≈ 1 min 25 s).

**VO:**
Esa red trabajó contra el reloj. [PAUSA 0,5s] Quiroz anota que los expedientes más fraudulentos pasaron en los meses anteriores a dos plazos: junio y octubre de mil ochocientos cincuenta y dos. [PAUSA 1s] En total, la deuda saltó de cinco a veinticuatro millones de pesos. Eran millones reconocidos en vales, que el Estado tendría que pagar después. [PAUSA 0,8s] Y no toda la diferencia fue fraude: para saberlo, hay que abrir los expedientes uno por uno. [PAUSA 1,2s]

Alfonso Quiroz estudió la documentación oficial de la consolidación. Estima que aproximadamente el dieciséis por ciento de esa deuda fue directamente a funcionarios venales y a sus secuaces. [PAUSA 1,5s]

Los vales terminaron concentrados en pocas manos. Según Quiroz, la red que se benefició reunía a varias docenas de personas, y en la época le dieron un nombre. [PAUSA 1s] Les decían los consolidados. [PAUSA 1,5s] La palabra que designaba una forma de pagar las deudas del Estado terminó señalando a las personas vinculadas con el robo político. [PAUSA 1,5s]

En el centro de esa red, Quiroz pone a Torrico: en el pie del grabado lo llama cabecilla de los consolidados. [PAUSA 0,6s] Oficialmente recibió veintitrés mil cien pesos en vales, pero según Quiroz su participación en los expedientes más importantes fue mucho mayor. [PAUSA 1,5s]

Esa es la respuesta del comienzo: el guano les dio valor a reclamos viejos, y una red hizo inflar muchos de ellos. [PAUSA 0,6s] La deuda creció casi cinco veces, y parte de los vales acabó en los consolidados. [PAUSA 2s]

**Imagen:**
- «contra el reloj»: en el corcho, el reloj de bolsillo de la ESC 1 se agranda, `natural`. **Salida:** la cámara entra en su esfera y la esfera se vuelve una línea de tiempo de 1852 con la `regla` (LECCIONES n.º 17): dos marcas, `JUNIO` y `OCTUBRE`, y los expedientes que se apilan antes de cada una, más rápido mientras se acerca la marca (`tenso`). La ficha `LOS PLAZOS DE 1852 · Q, p. 170`.
- «de cinco a veinticuatro»: vuelta al corcho, `solemne`, a la misma pila del gancho, que el espectador reconoce; vuelve a crecer de `5` a `24 MILLONES DE PESOS` con su conversión. Con «no toda la diferencia fue fraude», una sola carpeta de la pila se abre: el resto queda cerrado.
- «dieciséis por ciento»: sobre la pila, una franja ocupa el 16 % de su alto, en rojo de culpa: `≈ 16 % · DIRECTO A FUNCIONARIOS Y SUS SECUACES · Q, p. 172`, y la flecha de **dinero** del Estado a la nota `LOS CONSOLIDADOS` (todavía sin nombre en la nota: un recorte en blanco), `16 % DE LA DEUDA`. En la pausa, al lado, otra franja con otro patrón y sin sumarse a la primera: `MÁS DEL 30 % · POR COMISIONES ILEGALES`, y debajo `ESTIMADOS DE QUIROZ · NO SE SUMAN COMO GRUPOS SEPARADOS` (`fuentes.md`, cotejo n.º 7). Con «Alfonso Quiroz», su medallón, arriba del corcho, brilla un instante: la estimación es suya. Nunca un gráfico de sectores.
- «pocas manos»: la pila se junta en pocos montones al pie de las fotos de la red (Torrico, La Fuente, Coz, Tristán).
- **La palabra del episodio:** `los consolidados`, a pantalla completa, quieta, `solemne`, en la pausa de 1,5 s, más **1 s de respiro de montaje** (en el v2 era una pausa de 2,5 s en la voz; se pasa al montaje por LECCIONES n.º 3). Debajo, chico, `Q, p. 174`. Después, la palabra se encoge y se escribe en la nota en blanco del corcho.
- **La cosecha del grabado.** Con «terminó señalando», vuelve el grabado de Torrico, quieto, en el encuadre en que lo dejamos (el cigarro), y la cámara se abre a la imagen entera, `solemne`. Ahora sí se escribe el pie de Quiroz: `«CABECILLA DE LOS CONSOLIDADOS» · Q, fig. 3`.
- **El acta de Torrico.** Con «En el centro de esa red», el acta se abre al lado de su foto, `natural`, y se llena con lo que el espectador ya oyó, un campo por vez: `GRAL. JUAN CRISÓSTOMO TORRICO · MINISTRO DE ECHENIQUE (PREMIER, LUEGO GUERRA) · 1851–1854` (los años del pie de la fig. 3 de Q); `QUÉ HIZO: «PARTICIPACIÓN DIRECTA» EN EL RECLAMO DE NOVOA · Q, p. 171`; con «veintitrés mil cien», `CUÁNTO: 23 100 PESOS EN VALES, OFICIALMENTE · Q, n. 120` y, en el renglón siguiente, `PERO: «UNA PARTICIPACIÓN MUCHO MAYOR» EN LOS EXPEDIENTES MÁS IMPORTANTES Y «UN CUANTIOSO FONDO PRIVADO» · Q, n. 120 y p. 174` y la flecha de **dinero** del Estado a Torrico, `23 100 EN VALES`; `LO DENUNCIÓ: DOMINGO ELÍAS, 1853`; `A QUIÉN PERJUDICÓ: EL ESTADO, QUE TENÍA QUE PAGAR ESOS VALES`; y `QUÉ LE PASÓ:` queda en blanco, con un clip, y cae el sello **`CONTINÚA`** (D4).
- **La exageración de Torrico** (§11 y §14, D5), **nivel 2**, como la de Tristán y La Fuente (Gerson, §15): sobre su foto en el corcho se pega, como recorte que se nota pegado, un par de lentes oscuros y, con «mucho mayor», la cadena de oro mediana (`tenso`, con golpe). La responsabilidad la da Quiroz: «acumuló un cuantioso fondo privado con lo obtenido ilegalmente con la consolidación» (p. 174) y n. 120. Su monto oficial es bajo y el libro dice que el real fue mucho mayor: la talla sigue al monto que da la fuente (nivel 2), y la responsabilidad respaldada evita bajarlo al 1. La cadena no lleva cifra.
- «Esa es la respuesta del comienzo»: la cámara se abre, `pesado`, a la pila de 24 con su franja roja, el reloj, la nota `LOS CONSOLIDADOS` y Torrico con su acta y su sello `CONTINÚA`. La pizarrita del gancho, con su pregunta, recibe una tilde de tiza. Quietos durante la pausa.

**Sonido:** un tic por expediente en la carrera hacia cada plazo, que se acelera; un golpe cuando la pila llega a 24; después de la palabra del episodio, solo papel (la música sostiene baja, sin silencio: el único silencio es el de la ESC 3); la máquina de escribir, baja, en el acta; dos golpes secos en los recortes de la exageración (uno con los lentes y otro con la cadena).

**Fuente:** Q, p. 170 («Una última oleada de reconocimiento de deudas tuvo lugar en los escasos meses previos a las fechas límites de junio y octubre de 1852, cuando se procesaron los expedientes más fraudulentos»; 5 y 24 millones); Q, p. 172 («aproximadamente el 16 por ciento fue directamente a funcionarios venales y sus secuaces; más del 30 por ciento se dirigió indirectamente a agentes corruptos a través de comisiones ilegales»; «El estudio independiente de la documentación oficial de la consolidación»; vales «altamente concentrados entre unas cuantas personas»); `diseno/expediente.md` §5 (16 + 30 + 50 da más de 96 %: [INF] no son grupos separados); Q, p. 174 («varias docenas de personas»; *los consolidados*, «para denotar a personas vinculadas a la corrupción o robo políticos»; «El núcleo central lo constituían jefes militares»; Torrico «acumuló un cuantioso fondo privado con lo obtenido ilegalmente con la consolidación»); Q, p. 175 (las figuras satélites, bajo el mando de Echenique, La Fuente «y sobre todo Torrico»); Q, n. 120 («Torrico recibió oficialmente 23.100 pesos en vales de la consolidación, pero tuvo una participación mucho mayor en el reconocimiento de los expedientes más importantes»); Q, fig. 3 (pie del grabado). [INF] «En el centro de esa red» resume las pp. 174–175.

---

## ESC 6 — Miles de familias

Cierra la sección III. Responde «¿impunes?» solo para 1852: nadie los iba a parar desde el gobierno. La grava se acorta y deja de presentarse como respuesta a Echenique (decisión 11 del v2; auditoría, §3, caída 4). El acta de Echenique se llena y lleva `CONTINÚA`. El gato, en el único respiro donde no hay víctimas a la vista.

**Cambio:** de «el presidente decía que había beneficiado a miles de familias» a «la cuenta dice lo contrario, y nadie lo iba a parar».
**Intensidad:** 3.
**Carga en la voz:** sesenta y cinco de cada cien (1 en ≈ 1 min 14 s).

**VO:**
En mil ochocientos cincuenta y dos, nadie iba a pararlos desde el gobierno. Echenique y la mayoría de sus ministros, dice Quiroz, encabezaban intereses que buscaban beneficios ilícitos. [PAUSA 1s] Años después, ya caído, el propio Echenique defendió la consolidación por escrito. [PAUSA 0,6s] Sostenía que, a pesar de la especulación, miles de familias se habían beneficiado con ella. [PAUSA 1,2s]

Quiroz lo llama una cínica pretensión, y le responde con los expedientes. La mayoría de los reclamantes originales quedaron fuera, igual que los pequeños inversionistas que habrían podido participar. [PAUSA 1,5s]

Quiroz parte de una idea de los estudios económicos: la corrupción no aceita la maquinaria del Estado; la traba, como grava. [PAUSA 1s] Más corrupción va con menos inversión y menos crecimiento. [PAUSA 1s] Por eso, cuando saca la cuenta, suma también la inversión que no llegó. [PAUSA 0,6s] Para el gobierno de Echenique, su estimado equivale a unos sesenta y cinco de cada cien pesos que gastaba el Estado. [PAUSA 1,5s]

Con la consolidación, según Quiroz, el capitalismo peruano perdió la oportunidad de construir sus finanzas sobre una deuda pública transparente. [PAUSA 1,2s]

Entonces, la consolidación no repartió la riqueza del guano entre miles de familias: la concentró, y dañó el crédito que debía levantar. [PAUSA 2s]

**Imagen:**
- «Echenique y la mayoría de sus ministros»: en el corcho, se encienden solo Echenique y sus ministros (Torrico, La Fuente, Mendiburu y, como fichas sin foto, `PAZ SOLDÁN · PIÉROLA · HERRERA`). Flecha de **parentesco o negocio** de Echenique a la ficha colectiva `SUS MINISTROS`, `«OBSCUROS INTERESES»`. La cita, en el carril de abajo: `«LAS MÁS ALTAS AUTORIDADES, ENTRE ELLAS ECHENIQUE Y LA MAYORÍA DE SUS MINISTROS […], ENCABEZABAN OBSCUROS INTERESES» · Q, p. 174`.
- **El acta de Echenique** se abre al lado de su foto y se llena con la voz: `JOSÉ RUFINO ECHENIQUE · PRESIDENTE · 1851–1855`; `QUÉ HIZO: LE DIJO A ELÍAS QUE EL RECLAMO DE NOVOA ESTABA FUERA DE PLAZO, Y DÍAS DESPUÉS SE APROBÓ · Q, p. 171` y, en el renglón siguiente, `ÉL Y SUS MINISTROS «ENCABEZABAN OBSCUROS INTERESES» · Q, p. 174`; `CUÁNTO: 13 800 PESOS EN VALES, OFICIALMENTE · Q, n. 126` (y la flecha de **dinero** del Estado a Echenique, `13 800 EN VALES`, con su **exageración de nivel 1**: un par de lentes y una cadena fina, con golpe); `SU SUEGRO: 124 000 EN VALES`.
- «ya caído»: **salida del corcho.** La cámara entra en el acta y de ahí a un libro: `«EL GENERAL ECHENIQUE, PRESIDENTE DESPOJADO DEL PERÚ, EN SU VINDICACIÓN» · NUEVA YORK, 1855 · Q, n. 117`. Con «miles de familias», el libro se abre y en la página aparece, en tinta, `MILES DE FAMILIAS` (paráfrasis de Quiroz: sin comillas de Echenique), con `RECREACIÓN · PARÁFRASIS DE Q, p. 173` arriba de la página. Al lado, chico: `JURÓ NO HABERSE BENEFICIADO EN PERSONA · Q, n. 126`.
- «cínica pretensión»: el corrector rojo la escribe al margen, `«CÍNICA PRETENSIÓN» · Q, p. 173`. Con «le responde con los expedientes», la cámara pasa del libro a la pila de vales, `natural`. Con «quedaron fuera», muchas figuras chicas de reclamantes, sin caras, todas iguales en silueta, quedan a un lado de una línea; del otro lado, la pila: `LOS VALES: «CASI ÍNTEGRAMENTE CONCENTRADOS ENTRE UNOS CUANTOS COMERCIANTES Y ESPECULADORES» · Q, p. 173`. Campo del acta de Echenique: `A QUIÉN PERJUDICÓ: EL ESTADO · LOS RECLAMANTES ORIGINALES`.
- **Grava, no aceite (en la pizarra).** Paneo a la pizarra, `pesado`, que sigue la flecha que sale de la pila. Un engranaje de tiza gira con una gota de aceite: `«ACEITE» QUE LUBRICA OBSTÁCULOS BUROCRÁTICOS · ASÍ LO VEÍAN ALGUNOS · Q, p. 40`. Con «como grava», cae grava entre los dientes y el engranaje se traba, `tenso` hasta el golpe y después quieto [la exageración del engranaje sigue pendiente de Gerson: n.º 2 del acta del Escribano del v2]. `«GRAVA» · Q, p. 537`. Con «menos inversión», dos flechas de tiza: `MÁS CORRUPCIÓN → MENOS INVERSIÓN Y CRECIMIENTO · ESTUDIOS DE MEDIADOS DE LA DÉCADA DE 1990 · Q, p. 536`.
- **La cuenta.** Con «saca la cuenta», la tarjeta del método del Ep. 1 vuelve chica: `EL MÉTODO · EP. 1` y `COSTO DE LA CORRUPCIÓN (DIRECTO E INDIRECTO) ÷ GASTO DEL ESTADO` (si la tarjeta del Ep. 1 dice otra cosa, manda la del Ep. 1). Con «la inversión que no llegó», al lado del engranaje se dibuja un hueco punteado, sin cifra. Con «sesenta y cinco de cada cien», una barra de cien pesos se llena, `natural`, hasta 65, en rojo: `ECHENIQUE (1851–1855): ≈ 65 % DEL GASTO PÚBLICO · ESTIMADO · Q, CUADRO A.7, p. 551`. Más chico y en gris, la fila anterior del mismo cuadro: `PRIMER GOBIERNO DE CASTILLA (1845–1851): 41 %`. Nota, en dos renglones: `EL MISMO COSTO EQUIVALE AL 5 % DEL PBI · CUADRO A.7` y `LA CUENTA INCLUYE LA INVERSIÓN QUE NO LLEGÓ` [VERIFICAR el segundo renglón, ver la revisión].
- **Respiro del gato (2,5 s de montaje, sin voz), en la pausa después del 65.** Corte seco de 1,4 s a la **sorpresa del gato**: fondo **ocre** plano de la paleta (Gerson, §15: contrasta con el azul del gato y no compite con el rojo de la culpa ni con los colores de las flechas), ojos al doble, boca abierta (la pieza `SorpresaGato` del laboratorio), con golpe y campana en el cuadro del corte; corte seco de vuelta a la barra, que sigue en 65, y 1,1 s quieta. El robo es tan grande que hasta el ladrón se sorprende (DIRECCION_EXPEDIENTE §4). No hay víctimas en cuadro: los reclamantes quedaron atrás, en la pila.
- «una deuda pública transparente»: la cita `«UNA TRANSPARENTE DEUDA PÚBLICA» · Q, p. 173`, en tiza, bajo el engranaje trabado. Último campo del acta de Echenique: `QUÉ LE PASÓ:` en blanco, con clip, y el sello **`CONTINÚA`** (D4).
- **«Entonces»: el corcho de la sección III**, completo y quieto: la pila de 24 con su 16 %, el reloj, la nota `LOS CONSOLIDADOS`, Torrico con su cadena, las dos actas con `CONTINÚA`, el libro de Echenique y la barra de 65. **Respiro de montaje (3 s).**

**Sonido:** la música vuelve en tensión con «miles de familias»; el engranaje cruje y se traba con un golpe seco; la barra se llena sin efecto; en el corte del gato, golpe y campana, y vuelta a la música; el papel en la pausa final.

**Fuente:** Q, p. 174 (Echenique y la mayoría de sus ministros, «Torrico, La Fuente, Paz Soldán, Piérola, Herrera y otros más», «encabezaban obscuros intereses decididos a conseguir o permitir beneficios políticos y pecuniarios ilícitos»); Q, p. 173 y n. 117 («la cínica pretensión de Echenique según la cual, a pesar de la inevitable especulación, fueron miles de familias las que se beneficiaron con la consolidación»; la *Vindicación* de 1855, p. 101, y sus *Memorias*; la exclusión de «la mayoría de los reclamantes originales y deudores legales, así como los pequeños inversionistas»; vales «casi íntegramente concentrados entre unos cuantos comerciantes y especuladores»; la oportunidad perdida de «una transparente deuda pública»); Q, n. 126 («Aunque Echenique juró en sus escritos no haberse beneficiado personalmente con la consolidación, sí se le concedieron oficialmente 13.800 pesos en vales»); Q, p. 40 (el «aceite»); Q, p. 536 («unos niveles más altos de corrupción corresponden a menor inversión y crecimiento», desde los estudios de mediados de la década de 1990); Q, pp. 536–537 («En lugar de "aceitar" la burocracia, la corrupción actúa, en realidad, como "grava" en la maquinaria de las instituciones del sector público»); Ep. 1, ESC 9, y Q, p. 122 (el método); Q, p. 550 (el cuadro A.7 compara por gobierno los costos calculados por década) y cuadro A.7, p. 551 (Echenique 65 % y 5,0 %; Castilla 1.º 41 %; costo institucional de Echenique: «Crédito y bases financieras dañadas»); Q, p. 169 (la meta de «renovar la confianza en el crédito público nacional»).

---

## ESC 7 — Quién lo contó, y lo que sigue

La sección IV. La tesis va en tres frases y arranca de la defensa de Echenique, que algunos historiadores repitieron (Q, p. 173): así deja de ser un cambio de tema y el puente al Ep. 4 llega antes (auditoría, §3, caída 5). La pregunta del Prólogo queda en pantalla.

**Cambio:** de «este caso es del siglo XIX» a «este caso lo desenterró Quiroz, y los vales todavía iban a viajar».
**Intensidad:** 2.
**Carga en la voz:** Cueto, 1980, 1987, Murrieta, septiembre de 1852 (5 en ≈ 59 s).

<!-- bucle: ¿qué iba a hacer Mendiburu en Londres con los vales? Se responde en el Ep. 4. -->

**VO:**
Algunos historiadores repitieron después la defensa de Echenique. [PAUSA 0,6s] Según el historiador Marcos Cueto, cuando Alfonso Quiroz empezó a investigar, los estudios sostenían que la riqueza del guano se había derrochado en lujos. [PAUSA 0,8s] Quiroz quiso comprobarlo en su tesis de mil novecientos ochenta. [PAUSA 0,4s] Encontró otra cosa: algunos habían exagerado el valor de la deuda para enriquecerse a costa del Estado. [PAUSA 1s] Siete años después la publicó como libro, *La deuda defraudada*, que le da nombre a este episodio. [PAUSA 1,5s]

Pero la historia de estos vales no terminó en Lima. [PAUSA 0,6s] En septiembre de mil ochocientos cincuenta y dos, Echenique escribió una carta para la casa Murrieta, de Londres. [PAUSA 0,4s] Esa casa había canjeado en mil ochocientos cuarenta y nueve los bonos de la deuda externa. [PAUSA 0,6s] En la carta recomendaba a Mendiburu. Al año siguiente, lo envió a Inglaterra con dos encargos. [PAUSA 0,8s] Uno era volver a negociar el arreglo de esa deuda. El otro tenía que ver con los vales. [PAUSA 2s]

**Imagen:**
- «Algunos historiadores»: en el corcho, junto al libro de Echenique, aparece una cartulina sin nombres: `«ALGUNOS HISTORIADORES SE HAN HECHO ECO DE LA INTERESADA JUSTIFICACIÓN QUE ECHENIQUE HICIERA» · Q, p. 173`. La tarjeta del Prólogo vuelve, chica, sin voz, con su referente escrito: `LA PREGUNTA DEL PRÓLOGO: ¿ADÓNDE FUE A PARAR LA PLATA DEL GUANO?` (sola, «esa plata» no se entendía).
- «la tesis»: **salida del corcho** a las pruebas de imprenta del gancho, `solemne`: es el círculo con el comienzo. Ficha a máquina `ALFONSO W. QUIROZ · TESIS DE BACHILLER · 1980 · «LA CONSOLIDACIÓN DE LA DEUDA INTERNA PERUANA, 1850-1858»` y `PRÓLOGO DE MARCOS CUETO, Q, pp. 17–18`. Con «Alfonso Quiroz», su medallón baja del borde del corcho y se pone junto a la ficha: es la tercera vez que se dice su nombre completo. Con «derrochado en lujos», en tiza tenue, la versión de entonces; con «Encontró otra cosa», el corrector la tacha.
- «la publicó como libro»: una segunda ficha cae sobre la primera, `natural`: `1987 · «LA DEUDA DEFRAUDADA: CONSOLIDACIÓN DE 1850 Y DOMINIO ECONÓMICO EN EL PERÚ»`. Con «este episodio», el título del episodio, que estuvo en las pruebas desde el gancho, brilla.
- «Pero la historia de estos vales»: **vuelta al corcho.** Un vale de la pila se levanta, `ligero`, y la cámara lo sigue hasta la nota de Murrieta del Ep. 2, en el borde derecho, que se enciende: `MURRIETA · CANJE DE 1849`. La carta, sin texto inventado, con su ficha `ECHENIQUE A LOS SEÑORES MURRIETA · LIMA, 10 DE SEPTIEMBRE DE 1852 · Q, n. 139`. Flecha de **favor** de Echenique a Murrieta, `RECOMIENDA A MENDIBURU`. No se muestra todavía la nota al margen de Mendiburu: es del Ep. 4.
- «Al año siguiente»: la foto de Mendiburu se despega del corcho y viaja, `pesado`, por una ruta en arco de Lima a Londres sobre el mapa del Ep. 2 clavado en el corcho; la ruta recorrida se enciende y lo que falta queda punteado. Flecha de **cargo** de Echenique a Mendiburu, `PLENIPOTENCIARIO, 1853`, y ficha `1853 · MINISTRO PLENIPOTENCIARIO EN LONDRES: REPRESENTA AL PERÚ, CON PODER PARA NEGOCIAR · Q, p. 179`.
- «dos encargos»: dos sobres junto a Londres. El primero se rotula `RENEGOCIAR EL ARREGLO DE 1849`. El segundo queda cerrado, con un vale asomando: nada escrito.
- **El corcho del Ep. 3**, entero, quieto 2 s: las cuatro secciones a la vista, las actas de Novoa, Torrico y Echenique con su sello `CONTINÚA`, y las cadenas y los lentes de los que más cobraron. Las pruebas de imprenta se cierran, sin limpiarse. El índice de la serie con el Ep. 3 encendido. Tarjeta `PRÓXIMO · EL LAVADO` y, debajo, sin voz: `¿QUÉ HIZO MENDIBURU CON LOS VALES EN LONDRES?`.

**Sonido:** la música se retira con «Algunos historiadores»; la tesis va casi sin música, con papel; un tic por tramo del viaje a Londres; con la tarjeta, solo el tema del canal (quena sobre bombo y charango), que sigue de 4 a 6 s después del último plano (DIRECCION_DE_VIDEO §2.15).

**Fuente:** Q, p. 173 («Algunos historiadores se han hecho eco de la interesada justificación que Echenique hiciera de esta descarada corrupción»); Prólogo de la serie (`001-el-hombre/guion.md`, ESC 6: «¿Adónde fue a parar esa plata?»); Q, prólogo de Marcos Cueto, pp. 17–18 (tesis de bachiller de 1980; libro de 1987, impreso «La deuda defrauda» [sic] en la p. 17; Quiroz quería «confirmar si era verdad que toda la riqueza adquirida de la exportación del guano […] había sido derrochada en artículos de lujo por parte de las élites, como la historiografía de entonces aseguraba»; «encontró que se había exagerado el valor de la deuda con el fin de enriquecerse a costa del Estado»); Q, n. 139 (carta de Echenique a Murrieta, Lima, 10 de septiembre de 1852, y la nota al margen de Mendiburu: «Echenique me recomienda a los Murrieta»); Q, p. 178 (Murrieta, la casa del canje de 1849); Q, p. 179 (Mendiburu, ministro plenipotenciario en Londres en 1853, con una carta de recomendación para Murrieta & Co.; sus tareas: la renegociación del arreglo de 1849 y «la contratación de la conversión de una parte importante de la deuda interna consolidada en nueva deuda externa»). [INF] «cuando Alfonso Quiroz empezó a investigar» por «la historiografía de entonces».
