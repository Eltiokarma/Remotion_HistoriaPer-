# Notas de Texto · V0-episodio (Ep. 2 «Saqueo patriota»)

<!-- Plantilla: historia/videos/largos/plantilla/notas_silla.md. Silla Texto, V0 de diagnóstico, 2026-12-11. -->

- **Skills cargados:** `.claude/skills/taller-de-mairena/SKILL.md` (Read), `.claude/skills/direccion-historia/SKILL.md` §2 y §7 (Read).
  Frases textuales: «El folleto es el párrafo correcto, claro y bien medido que podría hablar de cualquier cosa.» (§1, «El enemigo: el folleto») ·
  «Un tema no es un ángulo» (§2, decisión 1, «El ángulo») · «Tapa la última oración y pregunta si el párrafo la estaba pidiendo.» (§4, «La del cierre tapado»).
- **Pieza revisada:** `guion-v7.md` tal como está en `main` (commit `f2030151`, «v7b», 2026-12-05). Aún no hay `pieza.md` de Constructor.
  Duraciones tomadas de `escenas.json` (voz v7b medida): 1010,9 s de voz + 43,9 s de colas = 17:35. **Es lo medido; lo que sume la v8 es estimación.**
- **Método.** Leí la v7 entera (diez escenas, 63 párrafos de voz, 2574 palabras), cotejé cada giro y cada dato que pesa contra la página impresa de
  `Parte_02_PDF_104-206.md` (pp. 129–179), y pasé las cuatro pruebas del taller a las escenas que fallaban más. No se tocó la v7.
- **Lectura de «Las notas de Gerson»:** no se leyeron (la página de revisión no responde desde esta sesión). Las frases «aprobadas por Gerson» que
  respeto son las que dejó escritas el repo: el gancho C y la pregunta central (4-dic), V2/V4/V6, «el rey», el cierre A de la ESC 1 (3-dic), y lo de
  Castilla y Echenique de s09 (5-dic, marcado `(Gerson)` en la v7). La lista oficial es la del Escribano.

## 1. Veredicto en cuatro líneas

1. **Actos:** cinco (2:36 · 3:17 · 2:51 · 3:09 · 5:02). Ninguno queda sin ángulo ni cierre: **no hay bloqueo de Texto** (regla V0: «acto sin ángulo ni
   cierre»; «giro sin página»). Los cinco giros tienen página (ver `biblia_texto.md`). El acto 1 tiene el cierre más flojo; la propuesta 1 lo gana.
   El acto 5 pasa de los 4 minutos (5:02); es lo que más pesa sobre el máximo de unos 20 minutos (G17).
2. **Escenas más débiles, por las cuatro pruebas:** **s01** (segunda mitad), **s09** (el cierre) y, más leves, **s02** (la promesa de las tres preguntas
   no se paga en la voz) y **s06** (el dato no se pesa). Detalle en §3.
3. **El cierre:** responde la pregunta **a medias**. Estructura del eco: bien. Contenido: la base de «casi el doble de lo que le prestaron» se confunde
   con «la mitad» del gancho (G5), «la otra pila» es palabra de producción (G19) y la respuesta de adentro no lleva cifra. Detalle en §4.
4. **Propuesta v8:** 7 cambios de frase y 3 preguntas para Gerson (`propuesta_v8.md`). Suman ≈ +19 s (17:35 → ≈ 17:54 de voz medida). Nada borra una línea aprobada.

## 2. Notas (formato de la plantilla)

Prioridad: verdad > emoción > historia > ritmo > imagen > adorno (`direccion-historia` §0). «Medido» = contado en el texto o en `escenas.json`;
«observado» = leído contra la página; «sin ver» = lo que dependería de oír la voz o ver el cuadro.

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? | Medido / observado | Vuelta que lo resuelve |
|---|---|---|---|---|---|---|---|
| 1 | s01.p5, s01.p8 | «De ahí salen las dos deudas de esta historia» afirma una causa que el libro no da (G9; ya la había señalado el Escribano en `revision_A_guion` §2.4, sin aplicar). Y p8 repite p5 («el país nació con dos deudas») antes de la promesa → **cambio 1**: «Esta historia sigue dos deudas» y un cierre que devuelve «octubre de 1822» del gancho (retorno con cambio) | Escribano, Sonido (regrabar s01), Pantalla (tira de las dos deudas) | historia | no | observado (Q, pp. 129, 136, 137) | V0 → v8; la toma, en V2 |
| 2 | s01.p2–p3 | 101 palabras de cronología (San Martín, Pezuela, La Serna, proclamación, guerra): inventario, y «con quien cerró el episodio anterior» es la primera de tres remisiones al Ep. 1 (G15; las otras dos: s01.p6 y s02.p6). **No propongo cortar**: la v5 la cerró con fe y Gerson la leyó. Si Dirección quiere un episodio que se sostenga solo, sale «con quien cerró el episodio anterior» (−6 palabras) | Enseñar | ritmo | no | medido (60 y 41 palabras) | V1 (decide Dirección) |
| 3 | s02.p7 → p8 | Las tres preguntas de s02.p1 («¿qué hizo?, ¿cuánto dinero se llevó?, ¿qué le pasó?») no se pagan en la voz: de Monteagudo, Echenique y Cochrane la voz nunca dice cuánto se llevó; la pantalla dirá `NO CONSTA` (auditoría de nivel §3). G25: lo que se ve, la voz lo explica → **cambio 2**, una frase honesta: «Cuánto se llevó cada uno, el libro no lo dice» | Pantalla (actas), Sonido | verdad | no | observado (Q, pp. 131–132: ninguna cifra personal) | V0 → v8 |
| 4 | s03.p2 | El «más de un millón» de Bolívar es el giro de la escena (Q, p. 133: «bajo condiciones de extrema penuria fiscal y endeudamiento») y está sin pesar; el «dos millones» de s02 también. Pesarlos uno contra otro es el dato que le falta al acto 2 → **pregunta 3** (toca una frase sobre la que Gerson decidió, Expediente §15) | Pantalla (barra), Escribano (cuenta propia) | emoción | no | observado (Q, pp. 131 y 133) | V0 → Gerson |
| 5 | s05.p4 | «Esos diplomáticos terminaron siendo acreedores… y encontraron la forma de enriquecerse»: Q, p. 140, lo dice de «los diplomáticos peruanos» en general y nombra después a Iturregui; la voz lo ata a Olmedo y Paredes, que acaban de quejarse de pagar de su bolsillo (G10). No propongo texto: lo decide el Escribano | Escribano | verdad | **posible** (Escribano: atribución) | observado (Q, p. 140) | V0 → Escribano |
| 6 | s06.p1–p2 | Dos huecos: (a) el 27 millones de dólares no se pesa y «una parte» no dice cuánta; (b) el paso «si el comerciante la subía a un barco de guerra extranjero, salía del país sin pagar nada» no tiene página (la dejó abierta `revision_A_guion` §4). Pesar los 27 millones contra las 1 816 000 libras pide una conversión de la época que el repo no tiene (`h-doble`): **no la propongo**. Queda como pendiente de Escribano | Escribano, Imagen | verdad | no | observado | V0 → Escribano |
| 7 | s07.p2 | El «solo noventa mil pesos» es el dato más pesable del episodio y se queda sin pesar: Q, p. 165, ya los convierte («18.000 libras») y la deuda de Londres que la voz acaba de decir en s05.p5 es ≈ 1 800 000 libras → la **centésima parte**. **Cambio 3** | Escribano (cuenta propia), Pantalla (barra 1:100) | emoción | no | observado (Q, pp. 139, 165) | V0 → v8 |
| 8 | s09.p2 | «casi el doble de lo prestado»: «prestado» se oye como lo que llegó (la mitad del gancho) y no como lo contratado (G5, una cifra una base) → **cambio 4** | Escribano, Pantalla (las dos capas de bonos) | verdad | no | observado (Q, p. 139; V, tabla 1, p. 13) | V0 → v8 |
| 9 | s09.p3 | La pregunta de s05.p6 tiene dos mitades («¿con qué iba a pagar…, y quién iba a cobrar por arreglarla?»); la voz de s09 no las recoge juntas. G13: una respuesta solo en pantalla se pierde → **cambio 5** | Sonido, Pantalla | historia | no | observado | V0 → v8 |
| 10 | s09.p5–p6 | «¿alguien pagó por todo lo anterior?» solo la responden los sellos `SIN PENA REGISTRADA` (G13). → **cambio 6** (una frase, con cotejo del Escribano: «el libro no registra») | Escribano, Sonido | historia | no (G13 es lección, no bloqueo de V0); si el Escribano no sostiene «no registra», la pregunta queda sin respuesta en voz | observado (Q, p. 140 n. 30; p. 154 n. 70; p. 179) | V0 → v8 |
| 11 | s09.p8 | El eco funciona en forma y flojea en fondo (§4) → **preguntas 1 y 2** para Gerson y **cambio 7** (la pausa que separa la respuesta del puente) | Sonido, Pantalla | historia | no | observado | V0 → Gerson |
| 12 | Curva | El golpe (s07, intensidad 5) cae al 70 % del tiempo (708,7 s de 1010,9) y quedan 5:00 de metraje después, con la escena más larga (s09, 203 s) y dos mecanismos nuevos (consignatario, canje). La curva del guion y la de `escenas.json` coinciden (`3·2·3·4·3·4·3·5·3·3`); el cierre baja a 3 (§6 de `direccion-historia`: bien). No propongo mover el golpe; **pregunto a Estructura/Dirección si el acto 5 aguanta 5:02** | Estructura, Dirección | ritmo | no | medido | V0 → Dirección |
| 13 | Todo | Lista negra (`direccion-historia` §7), `grep` sobre la voz: 0 aciertos. Palabras de producción en la voz (G19): «pila» (solo s09.p8). 7 párrafos abren con «Entonces,» como recapitulación (G13): es una constante del episodio y no un descuido; se queda | Escribano | ritmo | no | medido | — |
| 14 | Prueba de fuego | Cambiar «Perú» por otro país y «Quiroz» por otro nombre rompe el gancho (la tasa 75 de 100, el contrato de octubre de 1822) y rompe La Fuente, Echenique y Witt. Pasa. (La segunda mitad de s01 sí sobreviviría al cambio: ese es su problema.) | Dirección | historia | no | observado | — |

## 3. Las cuatro pruebas del taller (escenas más débiles)

Criterio para marcar un párrafo «débil» en `tablero_texto.json`: falla al menos una de las cuatro pruebas. Escena débil: la que acumula varios párrafos así.
Orden de debilidad: **s01 > s09 > s02 > s06.**

### s01 · «Una guerra sin caja» (112 s) — débil, segunda mitad

- **Folleto.** Cuento 20 oraciones. Son mudables (servirían para otra independencia o para otro tema con solo cambiar los nombres):
  p2 «Venía a terminar con el virreinato…», p3 «Ese mismo año… proclamó la independencia», p4 «Y una guerra hay que pagarla», p5 las tres («De ahí salen…», las dos definiciones),
  p8 las cuatro («Entonces, el país nació con dos deudas», la repetición, «Vamos a seguirlas», el cierre A) = **10 de 20 (la mitad)**.
  En la segunda mitad (p4–p8): **8 de 13 (62 %)**. **Falla.** La primera mitad pasa porque lleva nombres y una fecha que solo valen aquí (Pezuela, La Serna, 29 de enero de 1821).
- **Imagen.** La voz no deja ver, tocar ni oír nada en p5–p8: todo es definición y cifra. La escena está en la pantalla (la barra de la guerra, el riel que se gasta, los cuatro reclamos). **Falla** en la voz; la imagen lo sostiene solo para quien mira.
- **Cierre tapado.** Se tapa «En cada caso vamos a anotar lo que se llevó cada uno y lo que le pasó después» (cierre A, aprobado): el párrafo no la pedía; es una promesa de método. Se tapa también «Entonces, el país nació con dos deudas»: en su lugar cabe cualquier frase de balance. **El cierre del acto 1 no está ganado.**
- **Corte.** Escrito en renglones, p8 queda: «Entonces, el país nació con dos deudas. / La de adentro venía de la colonia y de la guerra; / la de afuera empezaba en Londres. / Vamos a seguirlas año por año, hasta 1849. / En cada caso vamos a anotar…». Los renglones 1–3 no entregan nada nuevo (repiten p5), los 4–5 dejan pendiente algo real. **Dos renglones de relleno.**
- **Diagnóstico.** El ángulo de la escena existe y está enterrado: el giro de p4 («la caja ya estaba en ruinas antes de que llegara San Martín», Q, p. 129) dice que **el Perú no empezó a deber en 1822: empezó antes y por la guerra del virrey**. Después, las definiciones y el recuento lo ahogan.
- **Qué hago.** Cambio 1 de la `propuesta_v8.md`: el cierre vuelve al «octubre de 1822» del gancho y afirma el único hecho que separa las dos deudas (la de adentro ya existe; la de afuera empieza en Londres). Las definiciones se quedan: presentan los términos (G2).

### s09 · «El arreglo de 1849 y el balance» (203 s) — débil, el cierre

- **Folleto.** ≈ 5 oraciones mudables de 30 («Falta la cuenta que sacó…», «Queda la última pregunta», «Hubo excepciones, pero pocas», «Londres quedó arreglado», «pero adentro seguía la otra pila»): 17 %. **Pasa.**
- **Imagen.** La voz da imágenes solo en p6–p7 (La Fuente que huye con 23 000 dólares, la hacienda devuelta de La Mar). p2–p4 son mecanismo abstracto (bonos viejos por bonos nuevos, comisión en bonos, costo sobre gasto); lo sostiene la pantalla (dos capas de bonos, barras). **Pasa con reparo.**
- **Cierre tapado.** Se tapa la última oración («Entre los beneficiados estuvo José Rufino Echenique…»): el párrafo no la pedía como respuesta, la pedía como puente. Es un hecho concreto y no una moraleja, pero **el episodio no termina en su respuesta: termina en el Ep. 3**, dos oraciones después de que la respuesta ya se dijo. Además p5 pregunta «¿alguien pagó?» y la voz nunca contesta (G13).
- **Corte.** p8 en renglones: «Entonces, ¿cuán endeudado nace…? / Afuera, casi el doble de lo que le prestaron. / Londres quedó arreglado. / Pero adentro seguía la otra pila: … / Según Quiroz, esa deuda no se había reconocido… / Eran reclamos que casi no valían nada. / **Un año después, en marzo de 1850, Castilla firmó una ley…** / Entre los beneficiados estuvo Echenique…». Los renglones 1–6 son la respuesta; 7–8 son otra cosa (el puente) y solo los separan 0,6 s. **Un solo párrafo de 101 palabras hace dos trabajos.**
- **Qué hago.** Cambios 4, 5, 6, 7 y preguntas 1 y 2.

### s02 · «Saqueo patriota» (112 s) — débil leve

- **Folleto.** 3 de ~24 oraciones mudables (p1 «Con una guerra que pagar…», la oración de método, p5): 12 %. **Pasa.**
- **Imagen.** Hay: tesoros de las iglesias, espías, cinco haciendas con lacre, la fragata que se va con las barras. **Pasa.**
- **Cierre tapado.** «Quiroz le puso un nombre a todo esto. Saqueo patriota.» Pedido por p3 («El método tenía nombre: secuestro»): el nombre vuelve, ahora como título de un historiador (retorno con cambio; Q, p. 130). **Pasa y es el mejor cierre del episodio.**
- **Corte.** p4 en renglones: «La idea era venderlas… / Pero el secuestro espantó la inversión y empeoró la economía, / y así eran difíciles de vender: / no sirvieron para aumentar los ingresos del Estado. / Con los años, la mayor parte se entregó…». El renglón 4 repite el 3 (y p5 vuelve a decirlo). **Un renglón de relleno** (la repetición de p5 es la recapitulación que pide G13, y se queda).
- **Lo que falla de verdad.** (a) La promesa de s02.p1 no se paga: ni Monteagudo, ni Echenique, ni Cochrane responden «¿cuánto dinero se llevó?» en la voz (cambio 2). (b) El «dos millones» queda sin pesar (pregunta 3).

### s06 · «La plata que se iba por mar» (108 s) — débil leve

- **Folleto.** ~3 de 22 oraciones mudables. **Pasa.**
- **Imagen.** La mejor del episodio: Witt, 4 de julio de 1825, el arriero que vino de Arequipa, el piloto, el bote de noche (Q, p. 142, n. 33), con 6 s de silencio. **Pasa.**
- **Cierre tapado.** p4 cierra con «Era el mismo La Fuente que había acusado a Riva-Agüero de dilapidar los fondos» (se había plantado al final de s04). Pedido y ganado. El recap de p5 («protegida por las autoridades que debían detenerla») lo sostiene Q, p. 143 («los prefectos y subprefectos… estuvieron tradicionalmente involucrados en estas redes»). **Pasa.**
- **Corte.** p1: «Antes de responder, hay que mirar… / En esos mismos años, la plata y el oro del país salían por mar. / El cónsul británico… hizo una cuenta. / Entre 1819 y 1825… sacaron… veintisiete millones de dólares… / Según Quiroz, una parte salía de contrabando». El renglón 2 adelanta lo que dice el 4; se queda porque ata «esos mismos años» al impago. **Pasa.**
- **Lo que falla.** **Dato que se pesa:** los 27 millones no se miden contra nada y «una parte» no dice cuánta (nota 6). La escena es además un desvío («Antes de responder…») que retrasa la respuesta a la pregunta de s05 por 108 s; lo sostiene la imagen de Witt. Se queda como está.

## 4. El cierre del episodio

**¿Responde la pregunta?** A medias.

- La pregunta es cuantitativa («¿cuán…?») y el episodio reparte las cifras con orden: **75 de 100** (s00, s04; Q, p. 138, n. 25) → **la mitad** (s05; Q, p. 139) → **≈ 1,8 millones de libras sin pagar** (s05) → **3,6 millones reconocidos en 1849** (s09; V, p. 13) → adentro, **más de 14 + ≈ 7 millones de pesos** (s01; Q, pp. 135–136) y reclamos que «casi no valían nada» (s09; Q, p. 170).
- **Lo que el eco de s09 entrega:** una sola comparación de afuera («casi el doble de lo que le prestaron») y ninguna cifra de adentro. El espectador no puede decir «tanto».
- **Tres defectos del eco** (`s09.p8`, 101 palabras):
  1. **Base ambigua (G5).** «casi el doble de lo que le prestaron» es 3 613 800 sobre 1 816 000, es decir, sobre lo **contratado**. Pero la voz acaba de enseñar que **llegó la mitad**. Quien recuerda «la mitad» oye «el doble de lo que llegó» (= 1,8 millones, que es la cifra de s05) y no el 3,6 real. Medido contra lo que llegó (≈ 908 000 libras, Q, p. 139), la deuda reconocida es **casi cuatro veces** (3 613 800 / 908 000 = 3,98; cuenta propia `[INF]`, a cotejar por el Escribano). Es la mejor cifra del episodio y no se dice.
  2. **«la otra pila»** es palabra de producción (G19; en la voz solo aparece aquí). El término fijo del episodio es «la deuda de adentro» (G2).
  3. **Dos hechos del Ep. 3 dentro del párrafo de respuesta** (la ley de 1850 y Echenique) sin aire entre la respuesta y el puente (corte, arriba).
- **¿Funciona el eco?** En la forma, sí: la pregunta vuelve con sus palabras exactas (A1, `NIVEL_EP1`), con «Entonces,» (la constante del episodio), 1,5 s de pausa y una respuesta en seis oraciones. Se paga a los ≈ 17:00, lejos de los 15 s del gancho. En el fondo, flojea por los tres defectos. Hay además un eco que falta: **la pregunta de la segunda mitad** (s05.p6) se contesta sin que nadie diga que se contesta (cambio 5).
- **Cierre «ganado» (taller §2·5).** La última palabra del episodio es «vales» (Echenique, 13 800 pesos; Q, p. 176, n. 126): un dato exacto que abre el Ep. 3. No es moraleja. Gana si «Echenique» se siente como retorno: se plantó en s02.p6 («Entre los oficiales premiados estuvo José Rufino Echenique») y vuelve 27 oraciones después sin avisar. «otra vez» (pregunta 1) lo avisa con dos palabras.

## 5. Lo que no propongo (y por qué)

- **No propongo mover ni cortar escenas.** El encargo dice que la v7 no se toca y que G18 protege lo aprobado. Las escenas flojas lo son por frases, no por orden.
- **No propongo pesar los 27 millones de dólares** contra las libras: la conversión de 1825 no está en el repo (`fuentes.md`, `h-doble`).
- **No propongo cambiar el orden de p4 (la cuenta) y p5 en s09.** Mover la cuenta junto al eco mezclaría «costo de corrupción» con «deuda».
- **No propongo nada sobre la ley de 1850 más allá de la pregunta 2:** es una frase que Gerson decidió el 5-dic.

## 6. Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto / rechazo | Regla |
|---|---|---|
| (todavía ninguna: las sillas trabajan en paralelo) | — | — |

Dejo a Escribano las cuentas propias marcadas `[INF]` (cambio 3, pregunta 1 y pregunta 3) y el cotejo de «el libro no registra» del cambio 6. Dejo a Sonido el aviso de que cambian las tomas de s01, s02, s07 y s09 (una toma por escena) y, si Gerson acepta, s03.
