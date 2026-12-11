# Auditoría del guion v1 de los 9 shorts (pasada del Escribano)

Fecha: 2026-12-11. Documento auditado: `guion-v1.md`. Criterio: `escribidor-escribano` (escalas 1 a 5), `historia/CLAUDE.md` §5 y §8, y `producir-episodio/lecciones.md` («Guion» G1 a G25, «Pantalla y carteles» P1 a P32).

## Veredicto: APRUEBA CON CAMBIOS

Ningún short cae por una falsedad de fondo: las cifras recalculadas coinciden (2,0/3,4 = 59 %, 2,0/48 = 4 %, 25 × 1/5 = 5, 100 − 25 = 75) y las cautelas del autor se conservan. Pero hay 4 hallazgos graves de pantalla y concepto que se arreglan sin regrabar (salvo el n.º 4, que pide una [NUEVA] opcional), y varios medios que hacen que un short no se entienda solo.

Tres de las tres [NUEVA] se pueden grabar. La de sh05 conviene retocarla (n.º 14); las de sh01 y sh08 pasan.

Convención de lectura: «r.N» es la fila N de la tabla del short. Las frases con id del banco no se tocan: solo se pide quitar, mover o cambiar por otra del banco. Los cambios de rótulo se calculan a 17 caracteres por segundo.

## Hallazgos

### Graves

1. **sh09, r.1, pieza entra antes que la voz (P1).** La ruta lleva `a.nombre: "CONSIGNATARIO"` desde 0,3 s, pero la voz dice «consignatario» recién en r.2 (5,3 s). El constructor falla si la pieza cae antes de la palabra. Cambio: en r.1 poner `a:{nombre:"QUIEN VENDE EL GUANO", sub:null}`; el rótulo CONSIGNATARIO entra en r.2, cuando la voz lo dice.

2. **sh06, r.1 a r.2, «lo desviado» no se define en el short.** `ep1·s09·f4` dice «lo desviado sumó dos millones» y nadie dijo antes desviado de qué ni por quién (el banco lo define en f1, que el short no usa, y f1 es un inventario de cuatro cosas, G6). Quiroz y el virreinato tampoco están presentados. Cambio, dos opciones: (a) preferida, una [NUEVA] antes de f3: «Quiroz calculó cuánto dinero se desviaba por corrupción en el virreinato.» (11 palabras, no agrega dato: repite lo que dicen f1 y f9); (b) sin grabar, rótulo en r.2: `etiqueta:"PESOS DESVIADOS POR CORRUPCIÓN, AL AÑO"` y primer rótulo de Quiroz (n.º 21).

3. **sh01, r.9, la cita no se alcanza a leer.** El texto de la cita mide unos 118 caracteres (7 s a 17 c/s) y está en pantalla 4,6 s (33,5 a 38,1 s). Además repite la voz casi palabra por palabra. Cambio: `texto:"estimados preliminares, obviamente sujetos a revisión"` (52 caracteres, 3,1 s), con puntos suspensivos de apertura (es un fragmento textual de p. 57), `subrayado:"estimados preliminares"`.

4. **sh08, r.4, la lámina contradice lo que dice la voz.** La voz define la plata piña como «todavía sin sellar» y la lámina es `barra-marcada.png`, cuyo nombre indica una barra ya marcada (quintada). Enseña la imagen contraria (G25: lo que se ve, la voz lo explica). Cambio: usar la piña de plata de sh05 (`005-la-plata-y-el-mercurio/imagenes/higgsfield/obj-plata-pina.png`, ya en R2) con `pie:"PLATA PIÑA · SIN SELLAR"`; si se conserva la barra, debe verificarse con la imagen que no esté sellada [VERIFICAR].

### Medias: sh01

5. **sh01, r.5, hito que la voz no dice.** El hito `1820 · primera década` no lo dice `prologo·s07·f7` (P10 al revés: dato que aparece sin que la voz lo nombre). Cambio: dejar dos hitos, `COLONIA` y `2000`; el 1820 queda en el título de la serie de r.10.

6. **sh01, r.10, la serie no sostiene lo que dice la voz.** `prologo·s07·f17` dice «nunca llegó a niveles bajos»; la serie va de 1820 a 1990 (18 puntos), con dos décadas en 1,0 y 1,1 % del PBI pegadas al umbral «menos de 1 %» que es nuestro, no de Quiroz (la guía propia lo marca [VERIFICAR]). El alumno ve puntos en el borde de la banda y puede concluir «sí hubo baja». Cambio: quitar `rango:"menos de 1 %"` y dejar la banda como `etiqueta:"BAJA"`, vacía y punteada, sin cifra; el título pasa a `CORRUPCIÓN, % DEL PBI POR DÉCADA (1820–1990)`. Si Gerson confirma el umbral con p. 554, se vuelve a poner.

7. **sh01, r.1, el rótulo transcribe la voz.** El texto de la portada es la pregunta entera que dice la [NUEVA] (§5: el texto en pantalla no transcribe la narración) y el `sobre` de 46 caracteres necesita 2,7 s además de la pregunta (en pantalla 3,6 s en total). Cambio: `sobre:"PRÓLOGO"` y `texto:"¿Cuántas épocas de corrupción BAJA?"`; declarar `texto-repite-voz` en esta pieza (es el gancho de pregunta) o dejar solo `texto:"BAJA"` con `sobre:"ÉPOCAS DE CORRUPCIÓN"`.

8. **sh01, r.3, «su estudio» queda sin antecedente en la voz.** `prologo·s07·f4` dice «una pregunta en el título: ¿es factible su estudio?» y el sujeto de «su» (la corrupción) solo está en la cita de pantalla. Sin mirar no se entiende (G13). No se puede cambiar la frase. Cambio: que la cita muestre primero `Historia de la corrupción en el Perú` y recién después la pregunta subrayada; y rótulo `AÑO 2000 · ENSAYO SOBRE LA CORRUPCIÓN` (36 caracteres, 2,1 s en 5,4 s).

### Medias: sh02

9. **sh02, r.1 y r.11, el nombre aparece dos veces y en el momento equivocado.** La idea del short es que el nombre llega al final, pero r.1 ya muestra `persona {nombre:"Alfonso W. Quiroz", anios:"1956–2013"}` a 0,3 s. Eso adelanta la muerte (quita el giro de r.8) y obliga a presentar a Quiroz otra vez en r.11 (P3: el nombre aparece una vez). Cambio: r.1 con `ficha {lineas:["HISTORIADOR PERUANO"]}`, sin nombre ni años, y `rotulo:"LIBRO EN ESPAÑOL"` (el 2013 todavía no lo dijo la voz, P1); r.11 queda con la persona completa. Leve: r.11 tiene 62 caracteres de texto en 2,8 s (necesita 3,6 s): quitar `cargo` en r.11, queda solo `ALFONSO QUIROZ NORRIS · 1956–2013`.

10. **sh02, r.13 (`prologo·s02·f5`), «Para describirlo» tiene dos antecedentes posibles.** Viene justo después de `s02·f3`, cuyo sujeto es Marcos Cueto, y «lo» puede ser el libro, el prólogo o Quiroz. Y «inagotable» llega sin que se haya dicho qué hacía Quiroz. Cambio: insertar `prologo·s02·f2` («De chico fue nadador de competencia…», 5,2 s) antes de f3 y `prologo·s02·f4` («Según Cueto, Quiroz llevó la disciplina de la piscina a los archivos.», 3,7 s) entre f3 y f5. Con eso «piscina» ya tiene nadador (el problema que motivó el recorte), «describirlo» se resuelve y «inagotable» tiene sentido. Costo: +8,9 s de voz más 0,8 s de pausas, total unos 54 s. Si la duración preocupa, la alternativa es quitar f3 y dejar f0, f5, f6 (sin Cueto presentado, «le basta una palabra» queda peor), por lo que se prefiere la inserción.

11. **sh02, r.3, «pruebas de imprenta» no se explica.** Para un alumno de 15 años no es obvio. El rótulo `PRUEBAS DE IMPRENTA` repite la voz sin definir. Cambio: `PRUEBAS: EL LIBRO ANTES DE IMPRIMIRSE` (36 caracteres, 2,1 s en 3,7 s); y quitar `TRADUCCIÓN AL ESPAÑOL` de r.4 si queda «LIBRO EN ESPAÑOL» en r.1 (duplicado, P3).

12. **sh02, r.7, la nota repite la voz.** `nota:"unas líneas más abajo: el nacimiento de su hijo"` es la frase de `prologo·s01·f5`. Cambio: quitar la nota y dejar `rotulo:"NACE SU HIJO"`. Y la guía propia marca la paráfrasis [VERIFICAR] (p. 35): se resuelve contra `bibliografia/` antes de renderizar (CLAUDE §1.1·2).

13. **sh02, r.10 (`prologo·s01·f8`), «estos videos» y «lo que encontró» sin referente.** Un short suelto no sabe qué videos ni qué encontró. No se puede cambiar la frase. Cambio: en r.10 agregar rótulo `HISTORIA DE LA CORRUPCIÓN EN EL PERÚ` (36 caracteres, 2,1 s en 3,7 s); es la serie que dice su título. Y en r.12 conciliar la nota con la voz: la voz dice «desde los quince años» y la nota «poco antes de cumplir 16 años»; poner `nota:"amigo desde los 15 años · p. 15"` o, si p. 15 dice 16, avisar a Gerson (la voz grabada no cambia).

### Medias: sh03

14. **sh03, r.1, la primera frase no tiene sujeto ni referente.** `ep1·s00·f2` («Intenta castigar a los responsables y, en menos de seis años, el acusado es él») va antes de f0 y f1: «él», «los responsables» y «menos de seis años» (desde cuándo) quedan sin anclar durante 5 s. En esta ubicación la frase funciona como gancho y el «Pero» de r.4 solo se sostiene así, por lo que no se pide mover. Cambio: `persona` con `cargo:"Gobernador de Huancavelica"` ya está; agregar al rótulo `ULLOA · HUANCAVELICA · 1758` (27 caracteres, 1,6 s), de modo que la fecha de inicio ya está a la vista del «seis años». Gravedad media por el riesgo de escucha sin pantalla.

15. **sh03, r.1 y r.9, el sello ACUSADO cae dos veces.** Cae en r.1 («es él») y otra vez en r.9 sobre «perdió», junto con la palabra clave PERDIÓ y la cita: tres piezas nuevas en un golpe (máximo dos) y la voz no afirma ahí la condena (P11: el sello entra recién cuando la voz lo afirma). Cambio: ACUSADO solo en r.1; en r.9 quedan PERDIÓ y la cita.

16. **sh03, r.4, «Holgado» sin presentar.** El banco lo presenta en `ep1·s06·f3`, que el short no usa. Cambio: el paso de la cadena pasa de `AMAT Y HOLGADO INVESTIGAN` a `VIRREY AMAT Y FISCAL HOLGADO INVESTIGAN` (41 caracteres, 2,4 s en 8,1 s) y `LO ACUSAN DE LOS MISMOS DELITOS` queda igual. Es un cargo que consta en el banco.

17. **sh03, r.8, primer «Quiroz» sin presentar.** Ver n.º 21.

### Medias: sh04

18. **sh04, r.5 (`ep1·s02·f8`), la frase pivote es opaca sin el libro.** «Una carta anónima de mil seiscientos sesenta lo explicaba: el que compraba un cargo también vendía.» Nadie dice qué explicaba ni qué vendía quien compraba; la carta no dice a quién va (G4). Quita 6,6 s sin romper la lógica: r.6 («Esa práctica se abolió…») refiere mejor a «los vendía» de r.4, y r.8 (f11) ya recapitula el circuito. Cambio: quitar r.5 y su ficha de la carta; el short queda en unos 38 s, aceptable. Si Gerson prefiere conservarla, el rótulo debe decir qué vendía quien compraba, y eso hoy no consta en el short [VERIFICAR contra p. 103].

19. **sh04, r.6, hito que la voz no dice y [VERIFICAR] abierto.** `1633 · se autorizan` no lo dice `ep1·s02·f9` y está marcado [VERIFICAR]. Cambio: un solo hito `ABOLIDO · 1812`, sin 1633, mientras no se confirme p. 70.

20. **sh04, r.2 y r.4, sello y cadena transcriben la voz.** `MURIÓ ANTES DE LLEGAR` es la frase de f7; la cadena de r.4 repite f5. Cambio mínimo: sello `NO LLEGÓ A LIMA` (la voz dice «murió»; el dato nuevo es que nunca gobernó) y, en r.4, que «Corona» lleve su referente: paso `LA CORONA ESPAÑOLA VENDE CARGOS` (G16, 31 caracteres).

### Medias: sh05

21. **Transversal, sh03 a sh09: «Quiroz» (y «Ulloa» en sh05) aparece sin presentarse.** La voz dice «Según Quiroz» y «dice Quiroz» sin que el short haya dicho quién es. El rótulo `SEGÚN QUIROZ` de sh05 r.9, sh08 r.2, sh04 r.4 y sh06 r.4 no lo presenta. Cambio: en la primera mención de cada short, rótulo `ALFONSO QUIROZ · HISTORIADOR` (28 caracteres, 1,7 s), una sola vez por short (P3). En sh05 r.8 (primer «Ulloa»), `ULLOA · GOBERNADOR DE HUANCAVELICA` (33 caracteres, 1,9 s).

22. **sh05, [NUEVA] de r.1.** «Una piña: plata esponjosa, en forma de cono, hecha con mercurio.» Es un fragmento sin verbo (ley 1), «hecha con mercurio» se puede oír «hecha de mercurio» (el alumno puede creer que la piña lleva mercurio como material) y «una piña» audio-solo suena a la fruta. Cambio: «Esto es una piña de plata: esponjosa, con forma de cono, que se saca con mercurio.» (14 palabras, con verbo, «de plata» antes del cono; repite f8 y f17, no agrega dato). Se estima 5,4 s en vez de 4,2 s (recalcular tiempos). Tono igual [calm][slowly].

23. **sh05, r.9, el paso saltado no está en la lista.** `pasos:["MERCURIO DESVIADO","PIÑA SIN REGISTRAR","PLATA SIN QUINTAR"]` y `salta:"FUNDICIÓN OFICIAL"`, que no figura en `pasos`: no hay nada que punteear en rojo. Cambio: `pasos:["MERCURIO DESVIADO","PIÑA SIN REGISTRAR","FUNDICIÓN OFICIAL","PLATA SIN QUINTAR"]` con `salta:"FUNDICIÓN OFICIAL"`.

24. **sh05, r.8, el objeto de la ruta es una moneda.** La ruta mueve mercurio y `objeto:"moneda"` dice dinero (la pieza solo ofrece barco, moneda o carta). Cambio: dejar `etiqueta:"MERCURIO DESVIADO"` y `a.sub:"azogue"` visibles todo el recorrido (ya están) y, si Gerson lo acepta, agregar `objeto:"gota"` a `piezas.tsx`; con la pieza actual, `moneda` queda como mal menor y debe declararse.

25. **sh05, r.10 y r.11, «contrabando» y «el impuesto de la mercancía» no se explican.** `ep1·s05·f18` y `f20` usan «mercancía de contrabando» y «el impuesto de la mercancía» sin decir por qué el rey perdía ese impuesto. Cambio: rótulo de r.10 `CONTRABANDO: MERCANCÍA SIN IMPUESTO` (34 caracteres, 2 s en 6,1 s) y en r.11 solo dos barras `QUINTO DE LA PLATA` y `IMPUESTO DE LA MERCANCÍA`, sin el rótulo `PERDÍA DOS VECES` (repite f20).

26. **sh05, r.7, `EL FRAUDE` es una segunda palabra grande.** Repite la voz y compite con la palabra clave del short (el sello). Cambio: quitar la portada; que el camino de r.6 conserve la leyenda y el salto punteado aparezca en esa pausa de 1,2 s.

### Medias: sh06

27. **sh06, r.5 a r.9, la pantalla dice 3,4 M y la voz «unos tres millones y medio» (3,5).** El espectador ve una cifra y oye otra. Cambio: rótulo `≈ 3,4 M · GASTO ANUAL` y `fuente` visible en el cuadro («cuadro 1.2»). En r.2, `2,0 M` con un decimal sugiere precisión que la voz («unos dos millones») no tiene: `decimales:0`, rótulo `≈ 2 M DE PESOS · AL AÑO`.

28. **sh06, r.10, demasiadas piezas con texto a la vez.** Las dos tablas lado a lado (2 títulos, 4 etiquetas, 4 cifras) más `LOS MISMOS 2,0 M`; el tope es de 4 encendidas y 6 visibles (CLAUDE §5). Cambio: agrupar cada tabla en una sola pieza con sus dos barras, atenuar las etiquetas de las bases, y conservar solo `59 %` y `4 %` junto a su base; `LOS MISMOS 2,0 M` queda como único texto nuevo.

29. **sh06, r.11, cautela con poco tiempo y sujeto lejano.** `ep1·s09·f2` empieza «Y advierte» y el último nombre dicho es «Quiroz» en f7, siete frases atrás. Y los rótulos suman 83 caracteres (4,9 s) en 4,3 s. Cambio: `lineas:["ESTIMADO DE QUIROZ","PROVISIONAL Y CONSERVADOR"]` sin la nota textual (se mueve a la esquina, P12) y mantener 2,5 s tras la voz antes de la tarjeta.

### Medias: sh07

30. **sh07, r.8 (`ep2·s04·f9`), «nulo» sin su causa.** «Por eso un abogado de la Corona británica opinó que el contrato del préstamo era nulo en la práctica» afirma una consecuencia que la frase no justifica: el motivo era la usura (f10), que el short no incluye. «Nulo» y «usura» quedan sin definir. Cambio: insertar `ep2·s04·f10` («El abogado habló de usura: un interés excesivo, mayor que el que la ley permitía.», 5,0 s) después de f9; el sello pasa a `NULO EN LA PRÁCTICA · USURA`. Total unos 57 s, dentro del límite.

31. **sh07, r.1, r.3 y r.6, rótulos que repiten la voz.** `EN GUERRA CON ESPAÑA`, la nota «primer préstamo extranjero del Perú» y la portada `EL ABUSO / LO QUE SE ENTREGABA` repiten f1 y f7. Cambio: quitar la portada de r.6 (la pausa queda como respiro) y en r.3 dejar solo `GUERRA CON ESPAÑA`.

32. **sh07, r.9, cierre sin recapitulación (G13).** El short termina en una fecha. Cambio: no se pide frase nueva; que la línea de tiempo cierre con `100 PROMETIDAS · 75 RECIBIDAS` quieto 1,5 s tras la voz, que es lo que el alumno debe llevarse.

### Medias: sh08

33. **sh08, r.11 (`ep2·s06·f14`), «esa noche» sin antecedente.** La voz no dijo noche (la frase que daba el contexto, f11, no está) y «se hizo» no dice qué. Cambio: rótulo `NOCHE DEL 4 DE JULIO DE 1825` en r.11 (29 caracteres, 1,7 s) y, en r.9, quitar la nota de ficha (no cuenta como rótulo, pero repite).

34. **sh08, r.7 y r.10, `objeto:"barco"` en una ruta que mueve plata.** Con `barco` el que viaja es otro barco hacia el barco. Cambio: `objeto:"moneda"` en las dos rutas (única opción coherente de la pieza).

35. **sh08, r.1 y r.7, la pregunta se repite en tres lugares.** La portada transcribe la [NUEVA], su `acento` dice «sin pagar» pero el beat dice «impuesto», y `SIN PAGAR NADA` repite f9. Cambio: portada `texto:"¿Cómo salía la plata sin pagar impuesto?"` con `acento:"impuesto"` y declarar `texto-repite-voz`, o solo `acento` en la portada; el rótulo de r.7 queda como palabra clave.

36. **sh08, r.3 (`ep2·s06·f5`), frase que solo anuncia.** «El contrabando funcionaba así.» no avanza (escribidor 9.1: la oración que solo anuncia lo que viene). Cambio: quitar r.3; f4 pasa directo a f6 y el short baja 1,5 s.

### Medias: sh09

37. **sh09, r.3 a r.5, «papeles de deuda» sin definir (G2).** El alumno entendió «vales», no «bono de deuda»; aquí el mismo problema: f12 los menciona y f13 les pone valor sin decir qué son. Cambio: rótulo de r.5 `PAPELES DE DEUDA: LO QUE EL ESTADO DEBÍA` (40 caracteres, 2,4 s en 5,9 s) en lugar de `1/4 EN PAPELES DE DEUDA`; el 1/4 ya lo muestra la cuadrícula.

### Leves

38. **sh09, r.1, «guano» sin definir.** Cambio: rótulo `GUANO: ABONO DE AVES MARINAS` (28 caracteres, 1,7 s) en r.1, una sola vez.

39. **sh09, r.7, signo mal ubicado.** `cifra {de:25, a:5, sufijo:" ≈"}` mostrará «5 ≈». Cambio: `prefijo:"≈ "`, `sufijo:""`.

40. **sh09, r.3 y r.1, «gobierno» y «Estado» alternados.** La voz dice «gobierno» (f3, f12) y «Estado» (f2, f15). No se puede cambiar. Cambio: rótulos con la palabra de la última frase dicha: r.3 `AL GOBIERNO` está bien; r.1 `ESTADO` pasa a `GOBIERNO` para no sumar un tercer término al alumno.

41. **Transversal, cifra «cuenta desde cero».** sh03 r.5, sh04 r.1 y sh06 r.2 usan `de:0` y contradicen P14 («la cifra asienta 2 px y nunca cuenta desde cero»). Cambio: `de` igual a `a`, con asentamiento; el sfx monedas queda al asentar.

42. **Transversal, cadenas que repiten la voz.** `cadena` de sh01 r.6, sh03 r.4, sh04 r.4 y r.8, sh07 r.4 reescriben la frase en tres pasos. Pasa en general (es la gramática de la serie), pero en sh04 r.4 y sh07 r.4 la voz ya es una enumeración: conviene que los pasos digan el dato (`GUERRAS EN EUROPA`, `PRECIO SOBRE 100`) y no el verbo.

43. **Transversal, densidad de datos nuevos (CLAUDE §8: ≤ 6 nombres y cifras por minuto).** sh06 trae unas 9 (1750, Ulloa, Huancavelica, 2,0 M, 3,4 M, 59 %, 48 M, 4 %, Quiroz) y sh07 unas 9 (100, 75, 1822, Londres, 6 %, 1825, 1826, Corona británica, bono). En sh06 los pesos ya van de a uno (G5), así que se acepta con los cambios 2, 27 y 28; en sh07 se alivia quitando el 1825 del hito (la voz lo dice) y dejando solo `IMPAGO · 1826` en pantalla.

44. **sh06, hook débil.** El short abre con «Tomemos una sola década» y la primera cifra llega a los 5,9 s. No se puede mover (f4 depende de f3). Con la [NUEVA] del n.º 2 el gancho pasa a ser «cuánto dinero se desviaba por corrupción», mejor que la apertura actual.

## Resumen por short

| Short | Aprueba | Hallazgos |
|---|---|---|
| sh01 | con cambios | 3 (grave), 5, 6, 7, 8 |
| sh02 | con cambios | 9, 10, 11, 12, 13 |
| sh03 | con cambios | 14, 15, 16 |
| sh04 | con cambios | 18, 19, 20 |
| sh05 | con cambios (retocar la [NUEVA]) | 22, 23, 24, 25, 26 |
| sh06 | no se graba ni renderiza hasta resolver el n.º 2 | 2 (grave), 27, 28, 29, 44 |
| sh07 | con cambios | 30, 31, 32 |
| sh08 | con cambios | 4 (grave), 33, 34, 35, 36 |
| sh09 | con cambios | 1 (grave), 37, 38, 39, 40 |

Transversales: 17, 21, 41, 42, 43.

## Lo que sí está bien

- Las tres [NUEVA] de sh01 y sh08 son preguntas que no afirman nada y miden menos de 25 palabras.
- Las cautelas de Quiroz («según», «provisional y conservador», «estimados preliminares») se conservan.
- Ninguna frase del banco supera las 25 palabras (la más larga, `ep1·s06·f5`, tiene 23).
- sh03 cierra en «y perdió» con silencio y no atribuye causa a la salida de 1764 (G9).
- sh07 evita conectar «nulo» con el impago de 1826 (G9), y sh06 cumple G5 (una cifra, dos bases, dichas por separado).

## Pendiente de Gerson

- Decidir entre las opciones (a) y (b) del n.º 2 (grabar una frase o resolverlo con rótulos).
- Decidir si se acepta la [NUEVA] reescrita del n.º 22.
- Confirmar o quitar los [VERIFICAR] que siguen abiertos: umbral «menos de 1 %» (n.º 6), hijo en p. 35 (n.º 12), 1633 (n.º 19), carta de 1660 (n.º 18), nombre del diplomático de sh09 (p. 167).
