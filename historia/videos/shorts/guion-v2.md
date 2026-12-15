# Guion v2 de los 9 shorts (manuscrito corregido por el árbitro)

Base: `guion-v1.md` + las seis auditorías del 2026-12-11 (cotejo, escribano, Mairena, dirección, multimedia, YouTube), arbitradas en `arbitraje_guion_2026-12-11.md` (tabla de decisiones, cambios aplicados y [Gerson] pendientes). La voz sigue siendo ids de `banco_tomas.json` sin cambiar palabras; solo las [NUEVA] se graban. Un agente no oye: música, ambientes y entradas son «inferido, no oído».

**Cómo se calcularon las duraciones.** Con el script del scratchpad (`calc.py`, que importa `vecinas` y `BANCO` de `scripts/shorts_construir.py`): cada frase = `hasta − desde` del banco más el aire `pa`/`pd` (≤ 0,2 s); `pausa` del constructor = pausa audible − `pd` − `pa` siguiente (nunca negativa: la pausa audible mínima entre dos frases es ≈ 0,4 s); `cola` = pausa final + 1,5 s de tarjeta − `pd` de la última frase. Las [NUEVA] se estiman a 2,6 palabras/s (nuevas grabaciones: recalcular). Cada id fue leído contra el banco y sus palabras reales (tokens) se listaron para fijar los anclajes; un anclaje `clip:palabra` busca por prefijo entre esas palabras.

| Short | Episodio | Duración | Voz | Frases nuevas | Palabra clave | Tarjeta (minuto verificado) |
|---|---|---|---|---|---|---|
| sh01 | Prólogo | 44,9 s | 37,7 s | 1 | 0 | «Ninguna época de corrupción baja», 4:53 |
| sh02 | Prólogo | 45,9 s | 35,2 s | 0 | INAGOTABLE | «Nueva York: los días extra», 0:27 |
| sh03 | Ep. 1 | 39,9 s | 32,6 s | 0 | PERDIÓ | «Ulloa contra la red», 10:56 |
| sh04 | Ep. 1 | 34,4 s | 28,8 s | 0 | PREMIO | «Cargos en venta», 3:19 |
| sh05 | Ep. 1 | 37,2 s | 30,8 s | 1 | EL FRAUDE | «La mina del rey», 8:28 |
| sh06 | Ep. 1 | 55,4 s | 48,3 s | 1 | 2,0 M | «La cuenta de la colonia», 17:31 |
| sh07 | Ep. 2 | 43,8 s | 37,1 s | 0 | 75 | «El primer préstamo: el bono y la usura», 5:47 |
| sh08 | Ep. 2 | 44,8 s | 37,9 s | 1 | SIN PAGAR NADA | «La plata que se iba por mar», 8:49 |
| sh09 | Ep. 2 | 54,1 s | 47,4 s | 0 | 25 → ≈ 5 | «Los adelantos: el que vende es el que presta», 12:10 |

Total: 9 shorts, 400,6 s (v1: 438,0 s); 4 frases [NUEVA] (v1: 3); 1 pieza nueva (`cruz`) más ajustes a piezas existentes (ver «Lista de [PIEZA NUEVA] y capacidades»).

**Convenciones.** Voz desde 0,5 s (inicio 0,3 + aire 0,2); tarjeta final 1,5 s sin voz tras una pausa de sostén de 0,3 s (1,0 s en sh02 y sh07, donde la palabra o el sello se queda quieto); pausa audible por defecto: continuación ≈ 0,4 s (el mínimo que da el aire de las tomas), párrafo ≈ 0,5–0,8 s, respiro tras el dato fuerte 1,6 s. Silencio real (música a 0) solo en sh01 (1,6 s), sh02 (2,2 s) y sh03 (2,0 s); los demás shorts llevan «respiro de voz sola» con la música −3 dB y declaran `sin-silencio` con motivo (CLAUDE §6: el silencio deliberado de 1,5–3 s es el único hueco de música permitido; no se multiplica). Una pieza entra en su palabra o hasta 0,5 s después (P1); ≤ 2 rótulos nuevos a la vez (P2); un nombre una sola vez (P3); la referencia chica en esquina (`fuente`) no cuenta como rótulo (P12). Rojo solo corrector o culpa; sellos en tinta negra sobre parche de papel (P11). Subtítulos ocultos (`oculta_subtitulos`) solo bajo la portada y bajo la palabra clave. ≤ 4 sfx por short, en las pausas; sin «tic por paso». Cifras con coma decimal y sin separador de miles en años. Las pistas de música son solo las que están en git y miden ≥ duración + entrada (ffprobe): ver cada short.

**Tarjetas finales.** Los minutos de Prólogo y Ep. 1 salen de la `escaleta.md` vigente (la `publicacion.md` de esos dos episodios está desfasada: v1 traía 4:49, 2:21, 6:38, 9:06, 14:52); los del Ep. 2 (sin escaleta) coinciden con `publicacion.md`: 5:47, 8:49, 12:10. La tarjeta es el bucle: no hay portada de bucle antes de ella.

## Qué cambió de v1, y por qué (resumen; detalle en el arbitraje)

- **Datos en pantalla que la voz no dice** (P1): fuera «NACE SU HIJO» (sh02), los años 1956–2013 y «AÑO 2000 · ENSAYO», «2,0 M» antes de la voz, «CONSIGNATARIO» antes de que se diga (sh09), «EL PERÚ» en el inicio de sh07, hito 1633 y la serie de sh01 con umbral «menos de 1 %» (inventado: la banda BAJA es categoría vacía, no línea de %).
- **Cotejo manda en datos:** piña de plata ya no «hecha con mercurio»; la ley de no vender antes de quintar remite a p. 129 n. 2 (no p. 59); «medio preferido» a p. 93; PBI 48 M se rotula «PBI ESTIMADO»; Cañete p. 71 n. 25; la carta anónima n. 97 p. 103 (sin uso); el diplomático de sh09 es John Randolph Clay y la cuarta parte y el descuento son de ese préstamo (1848).
- **Frases cortadas** por el tope de datos por minuto y por no diluir el giro: ep1·s06·f6/f7/f10 (soborno 1764), ep1·s02·f8/f9, ep1·s05·f9/f16/f17, ep1·s09·f3/f5/f9/f12, ep2·s04·f7, ep2·s05·f5, ep2·s06·f5. Se añade ep2·s08·f9 (la tesis de sh09). [NUEVA] reescritas: sh05 (sin «hecha con mercurio»), sh06 (pregunta con la cifra del año), sh08 (pregunta que enuncia «una parte»).
- **Planos fusionados:** ficha y cadena acumulan con beats (`l0…`, `p0…`) dentro de un solo plano de varias frases; las barras y cifras ya no se repiten.
- **Sonido:** pistas solo en git y con duración comprobada; ambientes `cuarto`, `hospital`, `viento`, `mar` en sus pausas; sfx con fundido y largo máximo (`nota-final` 5,04 s se recorta a la cola).
- **Muerte** (DIRECCION §2.8): pieza `cruz` sobre negro, frase completa, luego fecha, sin contador, sin diminutivo ni nombre del hijo (sh02, y sh04 sin fecha).

## sh01 · Ninguna época de corrupción baja (Prólogo)

**La idea.** Una pregunta que el espectador no sabe contestar, un historiador que la respondió con cuentas y la respuesta más dura: cero. El «ni una» se deja quieto en silencio; después, la cautela del autor (estimados) para que el cero no se lea como sentencia.

**Duración:** 44,9 s (voz 37,7 s; cola 1,5 s con sostén 0,3 s). **Palabra clave:** 0. **Frase nueva:** 1 (la pregunta). **Datos nuevos (voz + pantalla):** Quiroz, 2000, Fujimori, Montesinos, niveles de corrupción, 0 épocas bajas, serie por década = 7 en 0,75 min = 9,3/min → **excepción `ensenar`** (ver «Excepciones»).

**Cama musical:** `001-el-hombre/musica/s04-capas.mp3` (71,05 s; alcanza) desde 0 con `recorte_desde` 0, −14 dB; a 0 con fundido de 0,25 s al terminar «ni una» (silencio real 1,6 s) y vuelve con fundido de 0,6 s en la cita de los estimados (`recorte_desde` 32,9, misma posición de la pista). Ambiente `cuarto` −40 dB solo durante el silencio. Inferido, no oído.

**fuente.json · clips** (`id: toma, pausa`): a: [NUEVA] 0,1 · b: `prologo·s00·f3` 0 · c: `prologo·s07·f4` 0 · d: `prologo·s07·f6` 0 · e: `prologo·s07·f7` 0 · f: `prologo·s07·f8` 0 · g: `prologo·s07·f9` 0 · h: `prologo·s07·f10` 1,2 · i: `prologo·s07·f15` 0 · j: `prologo·s07·f17`. `inicio` 0,3; `cola` 1,62.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats (ancla = palabra real) | Sonido |
|---|---|---|---|---|---|---|
| 1 | a **[NUEVA]** «¿Cuántas épocas de corrupción baja tuvo el Perú?» [serious][calm] | 0,5–3,6 | portada {sobre:"PRÓLOGO", texto:"¿Cuántas épocas de corrupción BAJA?", acento:"BAJA"}; `oculta_subtitulos` | corte | acento: `a:baja` | la cama entra bajo la pregunta |
| 2 | b `prologo·s00·f3` «Esa cuenta la hizo un historiador limeño.» | 4,1–6,0 | persona {nombre:"Alfonso Quiroz", cargo:"Historiador", anios:null, rotulo:"LIMA", nota:null, fuente:"Alfonso Quiroz, historiador · Historia de la corrupción en el Perú (2013)"} | empuje | datos: `b:historiador` | sfx hoja en `a.fin` (−16 dB) |
| 3 | c `prologo·s07·f4` «En el año 2000 publicó un ensayo con una pregunta en el título: ¿es factible su estudio?» | 6,4–11,4 | cita {texto:"Historia de la corrupción en el Perú: ¿es factible su estudio?", fuente:"Cueto, Prólogo, p. 23", subrayado:"¿es factible su estudio?"} | corte | subraya: `c:factible` | - |
| 4 | d `prologo·s07·f6` «Ese mismo año cayó el régimen de Fujimori y Montesinos, y dejó abundantes pruebas.» | 11,8–16,5 | ficha {lineas:["AÑO 2000","CAE EL RÉGIMEN","FUJIMORI Y MONTESINOS"], nota:null, fuente:"«abundantes fuentes históricas» · prefacio, p. 32"} | corte | l0 `d:año`, l1 `d:cayó`, l2 `d:Fujimori` | sfx carpeta en `c.fin` (−18 dB) |
| 5 | e `prologo·s07·f7` «Con todo ese material calculó la corrupción del Perú década por década, desde la colonia hasta el año 2000.» | 16,9–22,8 | linea {hitos:[{anio:"COLONIA",texto:"desde"},{anio:"2000",texto:"hasta"}], escala:0} | empuje | h0 `e:colonia`, h1 `e:2000` | - |
| 6 | f `prologo·s07·f8` + g `…f9` «Halló épocas de corrupción moderada, alta y muy alta.» / «Ninguna de corrupción baja.» | 23,2–28,6 | cadena (UN solo plano f+g) {titulo:"NIVELES DE CORRUPCIÓN", pasos:["MODERADA","ALTA","MUY ALTA"], vacio:"BAJA · NO SE DETECTÓ", ultimo_rojo:false, fuente:"Quiroz, apéndice, p. 554"} | corte | p0 `f:moderada`, p1 `f:alta`, p2 `f:muy`, vacío `g:baja` | sin tic por paso |
| 7 | h `prologo·s07·f10` «Ni una, en toda la historia que estudió.» + SILENCIO | 29,0–31,5 (+ 1,6 s) | palabra {texto:"0", sub:"ÉPOCAS BAJAS DE CORRUPCIÓN · p. 554", color:"tinta"}; `oculta_subtitulos` | iris | entra `h:una,` | música a 0 en `h.fin`; ambiente cuarto −40 dB de `h.fin` a `i`; sin sfx |
| 8 | i `prologo·s07·f15` «Él mismo presentó esas cifras como estimados preliminares, sujetos a revisión.» | 33,1–37,3 | cita {texto:"estimados preliminares, obviamente sujetos a revisión", fuente:"Quiroz, Introducción, p. 57", subrayado:"preliminares", color_subrayado:"rojo"} (rojo corrector) | corte | subraya: `i:preliminares,` | la música vuelve con fundido de 0,6 s en `i-0.2` |
| 9 | j `prologo·s07·f17` «Los gobiernos cambiaban y la corrupción subía o retrocedía, pero nunca llegó a niveles bajos.» | 37,7–43,1 | serie {titulo:"CORRUPCIÓN, % DEL PBI POR DÉCADA", puntos:[6.1,4.3,4.2,4.3,3.5,4.6,5.0,2.2,1.0,1.1,3.8,3.1,3.3,3.6,3.7,4.9,3.9,4.5], desde:1820, paso:10, eje:[1820,1900,1990], banda_baja:{etiqueta:"BAJA · NO SE DETECTÓ", rango:null, fuera_del_eje:true}, fuente:"Quiroz, cuadros A.4 y A.6, pp. 548 y 550"} | empuje | puntos se dibujan de `j:gobiernos` a `j:retrocedía,`; banda `j:nunca` | - |
| T | (sin voz) | 43,4–44,9 | final {serie:"Historia de la corrupción en el Perú", episodio:"Prólogo", titulo:"Ninguna época de corrupción baja", minuto:"4:53", capitulos:[los del episodio], actual:0} | iris | - | `nota-final` con fundido, largo máximo 1,5 s |

**Notas de arbitraje.** (1) La serie une 8 décadas del cuadro A.4 y 10 del A.6 (18 puntos reales); si el motor no puede dibujarla sin umbral, el respaldo es la cadena del plano 6 con el vacío (decisión 2). (2) El nombre «Alfonso Quiroz» aparece en pantalla cuando la voz dice «historiador»: excepción P1 declarada (la pantalla responde a la pregunta del plano 1; la referencia chica lo identifica y no cuenta como rótulo, P12). (3) Sin sfx de sello en el cero: el silencio es el recurso. (4) La [NUEVA] se mantiene «baja» (no «poca»): el término clave se repite igual en voz, portada y cadena (§8).

**El giro.** «Ni una»: la pregunta del inicio tiene una respuesta, y es cero. **El cierre.** La serie termina con la banda BAJA vacía; tarjeta con el minuto verificado.

**Fuentes de lo que se ve:** Quiroz, Lima, historiador: Cueto, Prólogo, p. 15 (solo referencia). Título del ensayo del año 2000: Prólogo, p. 23. Caída del régimen y «abundantes fuentes históricas»: prefacio, p. 32. Niveles y «no se detectaron evidencias de periodos de corrupción baja»: apéndice, p. 554. Estimados preliminares: Introducción, p. 57. Serie por década: cuadros A.4 (p. 548) y A.6 (p. 550).

## sh02 · Los días extra (Prólogo)

**La idea.** Un hombre que no verá su libro; los médicos le alargaron los días para terminarlo; murió antes de que saliera. La muerte va sola, en silencio. Los videos son sobre ese hombre y sobre lo que encontró; un amigo lo resume en una palabra.

**Duración:** 45,9 s (voz 35,2 s). **Palabra clave:** INAGOTABLE. **Frases nuevas:** 0. **Datos nuevos:** Quiroz Norris, Nueva York, enero y mayo de 2013, Cueto, 15 años, «inagotable» = 7 en 0,77 min = 9,1/min → **excepción `ensenar`**.

**Cama musical:** `005-la-plata-y-el-mercurio/musica/s02-m3.mp3` (78,5 s; arpa `ep1-respiro_v1` pura desde ≈ 8 s) con `recorte_desde` 8 (alcanza hasta 8 + 45,9 = 53,9 s), −16 dB, −4 dB más durante la cita; a 0 desde `h.fin` (silencio real 2,2 s, sin ambiente) y vuelve en `i-0.2` con `recorte_desde` 33,6. Ambiente `hospital` −34 dB de `e` a `h` («No le queda mucho tiempo»), retirado en «Murió». Inferido, no oído.

**fuente.json · clips:** a `prologo·s00·f4` 0 · b `prologo·s01·f0` 0 · c `…s01·f1` 0 · d `…s01·f2` 0 · e `…s01·f3` 0,1 · f `…s01·f4` 0 · g `…s01·f5` 0,2 · h `…s01·f6` 1,8 · i `…s01·f7` 0,2 · j `…s01·f8` 0,12 · k `prologo·s02·f0` 0 · l `…s02·f3` 0,16 · m `…s02·f5` 0 · n `…s02·f6`. `cola` 2,32.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a–e «Y no llegó a ver su libro en español. / Nueva York. / Ese historiador revisa con minuciosidad las pruebas de imprenta. / Es la traducción al español de su último libro. / No le queda mucho tiempo, y lo sabe.» | 0,5–12,1 | ficha (un solo plano, acumula) {lineas:["SU LIBRO EN ESPAÑOL","NUEVA YORK","PRUEBAS DE IMPRENTA"], nota:"el libro antes de imprimirse"} (sin nombre ni años) | corte | l0 `a:libro`, l1 `b:Nueva`, l2 `c:pruebas`, nota `c:imprenta.` | ambiente hospital desde `e` |
| 2 | f–g «En los agradecimientos menciona a sus médicos, que alargaron esos días para que pudiera terminar el trabajo. / Unas líneas más abajo celebra el nacimiento de su hijo.» | 12,6–21,4 | cita {texto:"el alargar estos días para poder completar la tarea", fuente:"Quiroz, Agradecimientos, p. 35", subrayado:"estos días"}; sin rótulo «NACE SU HIJO» (la voz lo dice; sin nombre ni diminutivo) | empuje | subraya `f:días` | música −4 dB |
| 3 | h «Murió en enero de 2013.» + SILENCIO | 22,0–23,6 (+ 2,2 s) | cruz [PIEZA NUEVA] {fondo:"negro", fecha:"ENERO DE 2013"} (pequeña cruz, frase completa en subtítulo, fecha quieta al terminar la frase, sin contador) | funde | fecha `h:2013.` | ambiente hospital fuera en `h:Murió`; música a 0 en `h.fin`; sin sfx |
| 4 | i–j «El libro salió en mayo. / Estos videos son sobre ese hombre, y sobre lo que encontró.» | 25,8–31,0 | linea {hitos:[{anio:"ENERO 2013",texto:"muere"},{anio:"MAYO 2013",texto:"sale el libro"}], escala:0} | corte | h0 al entrar, h1 `i:mayo.` | sfx hoja en `i-0.25` (−16 dB); la música vuelve en `i-0.2` |
| 5 | k «Se llamaba Alfonso Quiroz Norris.» | 31,5–33,9 | persona {nombre:"Alfonso Quiroz Norris", cargo:"Historiador", anios:null, rotulo:"HISTORIA DE LA CORRUPCIÓN EN EL PERÚ", nota:null} | empuje | datos `k:Alfonso` | - |
| 6 | l–m «El prólogo de ese libro lo escribió Marcos Cueto, historiador y amigo suyo desde los 15 años. / Para describirlo le basta una palabra:» | 34,3–42,2 | ficha (acumula) {lineas:["PRÓLOGO DEL LIBRO","MARCOS CUETO"], nota:null, fuente:"Cueto, Prólogo, p. 15"} (sin la nota de la edad) | corte | l0 `l:prólogo`, l1 `l:Marcos` | - |
| 7 | n «inagotable.» + sostén 1,0 s | 42,6–43,4 (+ 1,0 s) | palabra {texto:"INAGOTABLE", sub:"«inagotable» · Marcos Cueto, Prólogo, p. 15", color:"tinta"}; `oculta_subtitulos` | iris | entra `n:inagotable.` | - |
| T | (sin voz) | 44,4–45,9 | final {serie:"Historia de la corrupción en el Perú", episodio:"Prólogo", titulo:"Nueva York: los días extra", minuto:"0:27", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** No se añaden s02·f2/f4 (nadador/piscina; Escribano #10): diluyen el giro y rebasan el tope de datos. La cita de p. 35 es la paráfrasis ya cotejada («el alargar estos días para poder completar la tarea»), por eso se muestra como cita y no como rótulo de la voz. Pieza `cruz`: DIRECCION_DE_VIDEO §2.8 (Gerson) manda cruz pequeña sobre negro, frase completa, luego fecha, 2–3 s, sin contador.

**El giro.** «Murió en enero de 2013» en silencio; el libro sale en mayo. **El cierre.** Una palabra de un amigo, quieta, y la tarjeta.

**Fuentes de lo que se ve:** Agradecimientos, p. 35 (días extra, médicos); Prólogo (Cueto), pp. 15 y 23.

## sh03 · El que denunció el fraude fue el acusado (Ep. 1)

**La idea.** Un gobernador denuncia un fraude; en menos de 6 años el acusado es él. La cita que lo resume se corta antes del «y perdió», que cae solo en silencio. La pregunta del episodio cierra.

**Duración:** 39,9 s (voz 32,6 s). **Palabra clave:** PERDIÓ. **Frases nuevas:** 0. **Datos nuevos:** Huancavelica, 1758, Ulloa, 6 años, Amat, Holgado, Quiroz = 7 en 0,67 min = 10,5/min → **excepción `ensenar`**. Se cortan s06·f6/f7 (soborno de 10 000 «según Ulloa») y f10 (1764): ya eran tres nombres y cifras más y rebasaban el tope; la cadena de la contradenuncia no los necesita.

**Cama musical:** `005-la-plata-y-el-mercurio/musica/s00-m3.mp3` (103,2 s) `recorte_desde` 0, −15 dB (tensión; el pedal entra a los 17 s); a 0 desde `f.fin` (silencio 2,0 s con ambiente `viento` −38 dB) y vuelve en `g-0.2` con fundido de 0,8 s, `recorte_desde` 34,8. Inferido, no oído.

**fuente.json · clips:** a `ep1·s00·f2` 0 · b `ep1·s00·f0` 0 · c `ep1·s00·f1` 0,4 · d `ep1·s06·f5` 0,3 · e `ep1·s06·f11` 0,28 · f `ep1·s06·f12` 1,6 · g `ep1·s00·f3`. `cola` 1,6. [CONFIRMAR TOMA] de ep1·s00·f2/f3 si Gerson regraba s00. Riesgo audible: ep1·s00·f0 termina en «Antonio», que la frase siguiente repite; escucharlo y, si se oye entrecortado, pedir el corte a «1758».

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a «Intenta castigar a los responsables y, en menos de 6 años, el acusado es él.» | 0,5–5,6 | portada {sobre:"HUANCAVELICA", texto:"EL QUE DENUNCIÓ EL FRAUDE", acento:null, sello:{texto:"ACUSADO", color:"tinta"}}; `oculta_subtitulos` hasta el sello | corte | sello `a:acusado` (una sola vez, tinta negra) | - |
| 2 | b «Huancavelica, 1758. Antonio» | 6,0–8,9 | ficha {lineas:["HUANCAVELICA","1758"], nota:null} | corte | l0 `b+0.1` (el motor lee «Juancavelica»), l1 `b:1758` | - |
| 3 | c «Antonio de Ulloa llega a gobernar este pueblo y su mina, donde encuentra fraudes en las rentas del rey.» | 9,3–14,6 | persona {nombre:"Antonio de Ulloa", cargo:"Gobernador de Huancavelica", anios:null, rotulo:"1758", nota:"fraudes en las rentas del rey"} | empuje | datos `c:Ulloa`, nota `c:fraudes` | - |
| 4 | d «Pero el nuevo virrey, Manuel de Amat, y Holgado iniciaron nuevas investigaciones y lo acusaron de los mismos delitos que él había denunciado.» | 15,4–23,6 | cadena {titulo:"LA CONTRADENUNCIA", pasos:["ULLOA DENUNCIA","EL VIRREY AMAT Y HOLGADO INVESTIGAN","LO ACUSAN DE LOS MISMOS DELITOS"], ultimo_rojo:false, subrayado_rojo:"LOS MISMOS DELITOS"} (rojo corrector) | corte | p0 `d+0.0`, p1 `d:Amat,`, p2 `d:mismos` | - |
| 5 | e «Quiroz lo resume así: «Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales,» | 24,3–31,8 | cita {texto:"Ulloa se enfrentó a un bastión de intereses corruptos, coludidos con las más altas autoridades coloniales,", fuente:"Quiroz, pp. 83–84", subrayado:"intereses corruptos"} | corte | subraya `e:corruptos,` | - |
| 6 | f «y perdió».  + SILENCIO | 32,4–33,0 (+ 2,0 s) | palabra {texto:"PERDIÓ", sub:"Quiroz, pp. 83–84", color:"tinta"}; `oculta_subtitulos`; sin sello | corte | entra `f:perdió».` | música a 0; ambiente viento; sin sfx |
| 7 | g «¿Hasta qué nivel había llegado la corrupción durante el virreinato?» | 35,0–38,1 | portada {sobre:"EPISODIO 1", texto:"¿Hasta qué nivel llegó la corrupción?", acento:"nivel"}; `oculta_subtitulos` | funde | acento `g:nivel` | la música vuelve en `g-0.2` |
| T | (sin voz) | 38,4–39,9 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 1", titulo:"Ulloa contra la red", minuto:"10:56", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** La portada abre con «HUANCAVELICA» antes de que la voz lo diga (la portada es la caja del gancho, no un dato nuevo; P1 declarado). No se abre con persona porque la voz no nombra a Ulloa hasta la frase b. El «y perdió» se conserva en su hueco natural (pausa audible 0,68 s); la cita textual es de pp. 83–84. Sello ACUSADO en tinta negra, una sola vez, solo cuando la voz lo afirma. Mairena pedía conservar f6/f7/f10; se rechaza por la decisión 1.

**El giro.** «Y perdió», sin adorno, en silencio. **El cierre.** La pregunta del episodio, sin respuesta.

**Fuentes de lo que se ve:** Ulloa en Huancavelica, 1758, y la contradenuncia: ep1·s00 y s06; «Ulloa se enfrentó a un bastión de intereses corruptos…»: pp. 83–84 (textual).

## sh04 · Hasta el cargo de virrey se vendía (Ep. 1)

**La idea.** Un virrey compró su cargo y murió antes de llegar; de ahí, por qué se vendían los cargos (según Quiroz) y la palabra que Quiroz usa para lo que el virrey ganaba: premio; el circuito cierra.

**Duración:** 34,4 s (voz 28,8 s). **Palabra clave:** PREMIO. **Frases nuevas:** 0. **Datos nuevos:** Cañete, 250 000 pesos, cargo venal, Quiroz, guerras en Europa, premio = 6 en 0,57 min = 10,5/min → **excepción `ensenar`** (el short es más corto que el minuto del tope). Se cortan s02·f8 (carta de 1660) y s02·f9 (1812/1633); no se añade f3.

**Cama musical:** `005-la-plata-y-el-mercurio/musica/s08-m3a.mp3` (119,4 s; `ep1-cierre_v1` pura desde ≈ 37 s) con `recorte_desde` 38 (alcanza hasta 38 + 34,4 = 72,4 s), −14 dB, −3 dB en «premio». Respiro de 1,6 s con la música −3 dB (sin silencio real: `sin-silencio`, es un respiro de voz sola tras la muerte). Inferido, no oído.

**fuente.json · clips:** a `ep1·s02·f6` 0 · b `ep1·s02·f7` 1,23 · c `ep1·s02·f4` 0 · d `ep1·s02·f5` 0,2 · e `ep1·s02·f10` 0 · f `ep1·s02·f11`. `cola` 1,62.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a «Se llegó a vender hasta el cargo de virrey: el conde de Cañete lo compró por 250 mil pesos.» | 0,5–6,3 | cifra {de:200000, a:250000, decimales:0, etiqueta:"PESOS · VIRREY DEL PERÚ", sub:"conde de Cañete", color:"tinta", fuente:"Quiroz, p. 71 n. 25"} | corte | cuenta `a:250`, sub `a:Cañete` | - |
| 2 | b «Murió antes de llegar a Lima.» + respiro 1,6 s | 6,6–8,0 (+ 1,6 s) | cruz [PIEZA NUEVA] {fondo:"negro", fecha:null, lugar:"ANTES DE LLEGAR A LIMA"} (DIRECCION §2.8; el sello «MURIÓ» de v1 se retira) | funde | lugar `b:Lima.` | sfx soplo en `b.fin+0.1` (−18 dB), música −3 dB |
| 3 | c «A eso se le llamaba un cargo venal: un cargo que se pagaba para obtenerlo.» | 9,6–14,0 | ficha {lineas:["CARGO VENAL"], nota:"se pagaba para obtenerlo"} | empuje | l0 `c:venal:`, nota `c:pagaba` | - |
| 4 | d «Según Quiroz, la Corona los vendía para pagar sus guerras en Europa sin cobrarles más impuestos a las élites de aquí.» | 14,4–20,6 | cadena (acumula) {titulo:"SEGÚN QUIROZ · POR QUÉ SE VENDÍAN", pasos:["LA CORONA ESPAÑOLA VENDE CARGOS","PARA PAGAR GUERRAS EN EUROPA","SIN COBRAR MÁS A LAS ÉLITES DE AQUÍ"], ultimo_rojo:false}, hasta `e:premio.` | corte | p0 `d:vendía`, p1 `d:guerras`, p2 `d:sin` | - |
| 5 | e «Para lo que el virrey ganaba ilegalmente desde su puesto, Quiroz usa una palabra: su premio.» | 21,2–26,5 | palabra (desde `e:premio.`) {texto:"PREMIO", sub:"Quiroz, p. 122", color:"tinta"}; `oculta_subtitulos` | iris | entra `e:premio.` | música −3 dB en la palabra |
| 6 | f «Entonces, la Corona vendía los cargos, y el que pagaba por uno venía a sacar de él lo que había pagado.» | 26,9–32,6 | cadena {titulo:"EL CIRCUITO", pasos:["LA CORONA VENDE EL CARGO","EL QUE PAGA","LO SACA DEL CARGO"], ultimo_rojo:true} (rojo = culpa) | corte | p0 `f:cargos,`, p1 `f:pagaba`, p2 `f:sacar` | - |
| T | (sin voz) | 32,9–34,4 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 1", titulo:"Cargos en venta", minuto:"3:19", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** «El giro» ya no afirma que Cañete «no recuperó lo pagado»: murió antes de llegar, y eso es todo lo que la voz dice. La cifra 250 000 sube desde 200 000 (P14: nunca desde cero); la cruz reemplaza al sello MURIÓ por §2.8 (decisión de Gerson sobre cómo se muestra la muerte). «Premio» se dice una sola vez: Quiroz p. 122 (el cotejo del término remite a la p. 122).

**El giro.** El que pagó por el cargo murió antes de cobrarlo; el sistema se explica solo: la Corona vende, el comprador cobra. **El cierre.** El circuito con el último paso en rojo.

**Fuentes de lo que se ve:** Cañete y 250 000 pesos: Quiroz, p. 71 n. 25; motivos de la venta (guerras en Europa, sin cobrar más a las élites): ep1·s02; «premio»: p. 122.

## sh05 · La plata que no pagaba al rey (Ep. 1)

**La idea.** Una piña de plata no quintada servía para comprar y era fraude: el rey perdía el quinto y el impuesto de la mercancía.

**Duración:** 37,2 s (voz 30,8 s). **Palabra clave:** EL FRAUDE. **Frases nuevas:** 1. **Datos nuevos:** piña, fundición, quinto real, quintar, fraude, contrabando = 6 conceptos (ninguna cifra ni nombre propio) en 0,62 min = 9,7/min → **excepción `ensenar`** (no hay nombres ni cifras: la densidad es de vocabulario, que se define en la propia frase). Se cortan s05·f9, f16, f17, f12 (décima) y f19; no se pinta ninguna fracción (conflicto Quiroz 20 % / décima de Brown).

**Cama musical:** `005-la-plata-y-el-mercurio/musica/s04-m3.mp3` (95,1 s; chacona `ep1-recorrido_v1`) `recorte_desde` 0, −14 dB; respiro de 1,6 s con −3 dB (`sin-silencio`). Inferido, no oído.

**fuente.json · clips:** a **[NUEVA]** 0,12 · b `ep1·s05·f10` 0 · c `ep1·s05·f11` 0 · d `ep1·s05·f13` 0 · e `ep1·s05·f14` 0 · f `ep1·s05·f15` 1,21 · g `ep1·s05·f18` 0,12 · h `ep1·s05·f20`. `cola` 1,6.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a **[NUEVA]** «Esta plata en forma de cono se llama piña. ¿Por qué todavía no era legal?» [serious][calm] | 0,5–6,3 | lámina {imagen:"005-la-plata-y-el-mercurio/imagenes/higgsfield/obj-plata-pina.png" (bajar de R2), pie:"PIÑA DE PLATA"} | corte | pie `a:piña.` | - |
| 2 | b–e «Había que llevarla a la fundición oficial, donde la fundían en barras. / Allí el rey cobraba su parte: el quinto real. / Pagar esa parte se llamaba quintar, y la barra ya quintada salía con su sello. / La ley prohibía vender la plata antes de quintarla.» | 6,8–21,4 | camino (un solo plano, acumula) {pasos:["PIÑA","FUNDICIÓN OFICIAL","BARRA","VENTA"], salta:null, titulo:null, objeto:"barra", rotulos:[{texto:"QUINTO REAL"}], sello:{texto:"QUINTADA", color:"tinta"}, veda:{paso:3}, fuente:"Ley de no vender antes de quintar: edicto de La Serna, 1824 · p. 129 n. 2"} | empuje | p0 `b+0.0`, p1 `b:fundición`, p2 `b:barras.`, rótulo `c:quinto`, sello `d:quintada`, veda `e:prohibía`, p3 `e:vender` | sfx sello (higgsfield `37-sello-d-seco`) en `d:quintada` (−14 dB; golpe sincronizado con la palabra: excepción declarada a «solo en pausas») |
| 3 | f «Ahí entraba el fraude.» + respiro 1,6 s | 21,8–22,9 (+ 1,6 s) | palabra {texto:"EL FRAUDE", sub:null, color:"tinta"}; `oculta_subtitulos` | iris | entra `f:fraude.` | música −3 dB; sin sello NO LEGAL |
| 4 | g «Y una piña sin quintar servía para comprar: era el medio preferido para pagar la mercancía de contrabando.» | 24,5–30,2 | camino {pasos:["PIÑA","FUNDICIÓN OFICIAL","MERCANCÍA DE CONTRABANDO"], salta:1, objeto:"moneda", rotulos:[{texto:"CONTRABANDO: SIN IMPUESTO"}], fuente:"«medio preferido»: p. 93"} (salto punteado y rojo = culpa) | corte | salto `g:sin`, p2 `g:contrabando.`, rótulo `g:contrabando.` | - |
| 5 | h «Así el rey perdía dos veces: el quinto de la plata y el impuesto de la mercancía.» | 30,7–35,4 | cadena {titulo:"LO QUE PERDÍA EL REY", pasos:["EL QUINTO DE LA PLATA","EL IMPUESTO DE LA MERCANCÍA"], ultimo_rojo:false} | corte | p0 `h:quinto`, p1 `h:impuesto` | - |
| T | (sin voz) | 35,7–37,2 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 1", titulo:"La mina del rey", minuto:"8:28", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** La [NUEVA] ya no dice «hecha con mercurio» (cotejo: la piña es la plata que queda al separar el mercurio): solo «en forma de cono» y la pregunta. No hay sello NO LEGAL: la ley que se afirma es la de la voz («prohibía vender antes de quintarla»), que va tachada en VENTA. Se rechaza el rótulo «la décima» de Mairena por el conflicto de fracciones. Imagen de R2: la lámina requiere `bajar` antes de renderizar; si no sale como un cono, usar el camino del plano 2 con la piña dibujada (motion graphics).

**El giro.** «Ahí entraba el fraude.» **El cierre.** El rey perdía dos veces.

**Fuentes de lo que se ve:** fundición oficial, quinto real y sello de barra quintada: ep1·s05; ley de no vender antes de quintar: p. 129 n. 2; «medio preferido para pagar la mercancía de contrabando»: p. 93.

## sh06 · Dos millones, dos medidas (Ep. 1)

**La idea.** Lo desviado en la década de 1750 fue unos 2 millones de pesos al año; mucho o poco depende de contra qué se mida: contra el gasto del gobierno es casi seis de cada diez; contra el PBI estimado, cuatro de cada cien. Son los mismos 2 millones.

**Duración:** 55,4 s (voz 48,3 s). **Palabra clave:** 2,0 M. **Frases nuevas:** 1. **Datos nuevos:** 1750, 2,0 M, gasto (6 de cada 10), PBI (4 de cada 100), Quiroz = 5 en 0,92 min = 5,4/min → cumple el tope. Se cortan f3 (reemplazada por la [NUEVA]), f5, f9 (3,5 M) y f12 (48 M se rotula «PBI ESTIMADO» en pantalla; la voz no dice 48).

**Cama musical:** `001-el-hombre/musica/s05-aprender-a-medir.mp3` (90,98 s) `recorte_desde` 0, −14 dB; respiro 1,6 s con −3 dB (`sin-silencio`). Inferido, no oído.

**fuente.json · clips:** a **[NUEVA]** 0,1 · b `ep1·s09·f4` 0 · c `ep1·s09·f6` 0 · d `ep1·s09·f7` 0 · e `ep1·s09·f8` 0 · f `ep1·s09·f10` 0 · g `ep1·s09·f11` 0 · h `ep1·s09·f13` 1,2 · i `ep1·s09·f14` 0 · j `ep1·s09·f2`. `cola` 1,6.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a **[NUEVA]** «¿Cuánta plata se desviaba por corrupción cada año en el Perú de 1750?» [serious][calm] | 0,5–5,5 | portada {sobre:"EPISODIO 1", texto:"¿Cuánta plata se desviaba por corrupción cada año en el Perú de 1750?", acento:"1750"}; `oculta_subtitulos` | corte | acento `a:1750?` | - |
| 2 | b–d «En esa década, lo desviado sumó, en promedio, unos 2 millones de pesos al año. / ¿Eso es mucho o poco? / Depende de contra qué se mida, y Quiroz lo mide contra dos cosas.» | 6,0–16,8 | cifra (un solo plano) {de:1.6, a:2.0, decimales:1, prefijo:"≈ ", sufijo:" M", etiqueta:"PESOS DESVIADOS POR CORRUPCIÓN AL AÑO", sub:"promedio de la década 1750–59 · estimado de Quiroz", fuente:"Quiroz, cuadro 1.2, p. 125", color:"tinta"} | corte | cuenta `b:2` | - |
| 3 | e–f «La primera es el gasto: todo lo que gastaba en un año el gobierno del virreinato. / Es decir: por cada 10 pesos que gastaba el gobierno, lo desviado equivalía a casi seis, aparte de esos 10.» | 17,2–28,7 | barras {barras:[{etiqueta:"GASTO DEL GOBIERNO",valor:3.4,texto:"10",color:"tinta"},{etiqueta:"DESVIADO",valor:2.0,texto:"casi 6",color:"ocre"}], max:3.4, nota:"≈ 6 DE CADA 10", fuente:"Quiroz, cuadro 1.2, p. 125"} | corte | b0 `e:gasto:`, b1 `f:desviado`, nota `f:seis,` | - |
| 4 | g–h «La segunda es mucho más grande: el PBI, todo lo que producía el virreinato en un año. / Contra esa medida, los mismos 2 millones equivalían a 4 de cada 100 pesos.» + respiro 1,6 s | 29,1–40,3 (+ 1,6 s) | barras {barras:[{etiqueta:"PBI ESTIMADO",valor:48,texto:"100",color:"tinta"},{etiqueta:"DESVIADO",valor:2.0,texto:"4",color:"ocre"}], max:48, nota:"4 DE CADA 100", fuente:"Quiroz, cuadro 1.2, p. 125 · PBI estimado (nota a)"} | barrido ocre | b0 `g:PBI,`, b1 `h:2`, nota `h:4` | música −3 dB en el respiro |
| 5 | i «No son dos resultados que se contradicen: son los mismos 2 millones, medidos contra dos cosas de tamaño muy distinto.» | 41,9–48,9 | barras (escala común) {titulo:"LOS MISMOS 2,0 M", barras:[{etiqueta:"PBI ESTIMADO",valor:48},{etiqueta:"GASTO",valor:3.4},{etiqueta:"DESVIADO",valor:2.0}], max:48} (sin porcentajes juntos) | corte | b0 `i:millones,`, b1 `i:cosas`, b2 `i:distinto.` | - |
| 6 | j «Y advierte que su cálculo es provisional y conservador: calculado por lo bajo.» | 49,3–53,6 | cita {texto:"provisionalmente, de modo conservador", fuente:"Quiroz, p. 122", subrayado:"conservador"} | corte | subraya `j:conservador:` | - |
| T | (sin voz) | 53,9–55,4 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 1", titulo:"La cuenta de la colonia", minuto:"17:31", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** Dos porcentajes de bases distintas nunca juntos (§8): primero uno por plano, luego solo barras. El 3,4 M del cuadro 1.2 es la escala de las barras, no un rótulo (la voz dice «10 pesos»). «Unas 2 millones» se muestra como «≈ 2,0 M» con prefijo. El sub «promedio de la década 1750–59» sale del cuadro 1.2.

**El giro.** Los mismos 2 millones, dos tamaños. **El cierre.** «Por lo bajo»: el cálculo es conservador.

**Fuentes de lo que se ve:** cuadro 1.2 (p. 125): gasto 3,4 M, 59 %, 4 %; PBI 48 M estimado (nota a); «provisionalmente, de modo conservador», p. 122.

## sh07 · Prometió devolver 100 y recibió 75 (Ep. 2)

**La idea.** El primer préstamo del Perú: se promete devolver 100 y llegan 75, pero se debe el 100 completo con interés; un abogado británico lo declaró virtualmente nulo.

**Duración:** 43,8 s (voz 37,1 s). **Palabra clave:** 75. **Frases nuevas:** 0. **Datos nuevos:** 100 libras / 75, Londres, octubre de 1822, bono, 6 %, abogado británico = 6 en 0,73 min = 8,2/min → **excepción `ensenar`**. Se cortan ep2·s04·f7 (el abuso) y ep2·s05·f5 (1825/1826): el cierre en el sello evita sugerir causa («nulo» seguido de «dejó de pagar», G9) y baja los datos.

**Cama musical:** `005-la-plata-y-el-mercurio/musica/s06-m3b.mp3` (73,56 s; `ep2-recorrido_v1`, «el mar») `recorte_desde` 0, −14 dB; respiro 1,6 s con −3 dB (`sin-silencio`). Inferido, no oído.

**fuente.json · clips:** a `ep2·s00·f2` 0,1 · b `ep2·s00·f0` 0 · c `ep2·s00·f1` 0,15 · d `ep2·s04·f5` 0 · e `ep2·s04·f6` 0 · f `ep2·s04·f8` 1,6 · g `ep2·s04·f9`. `cola` 2,33. Ojo: ep2·s04·f8 y f9 son contiguas en el banco (sin aire entre ellas); el token «6%.» al inicio de f9 es un artefacto de la transcripción.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a «Por cada 100 libras que promete devolver, recibe 75.» | 0,5–3,9 | unidades {total:100, columnas:10, quitadas:25, modo:"caen", simbolo:"£", etiqueta:"PROMETE DEVOLVER 100 LIBRAS", etiqueta_quedan:"RECIBE 75", etiqueta_quitadas:null} (sin «EL PERÚ»: la voz no lo dice) | corte | llega `a:100`, marca `a:75.` | - |
| 2 | b–c «Londres, octubre de 1822. / Todavía en guerra con España, el Perú firma su primer préstamo extranjero.» | 4,4–12,0 | ficha (acumula) {lineas:["LONDRES","OCTUBRE 1822","GUERRA CON ESPAÑA"], nota:null} | funde | l0 `b:Londres,`, l1 `b:1822`, l2 `c:guerra` | - |
| 3 | d «Un bono es un papel de deuda que se compra y se vende, y su precio se cuenta sobre 100.» | 12,5–17,3 | cadena {titulo:"UN BONO", pasos:["PAPEL DE DEUDA","SE COMPRA Y SE VENDE","PRECIO SOBRE 100"], ultimo_rojo:false} | corte | p0 `d:papel`, p1 `d:compra`, p2 `d:100.` | sfx monedas en `e-0.2` (−14 dB) |
| 4 | e «Quien lo compraba le prestaba al Perú, y el Perú prometía devolverle 100 libras, con un interés del 6 % al año.» | 17,7–24,5 | ruta {a:{nombre:"QUIEN COMPRA EL BONO", sub:null}, b:{nombre:"PERÚ", sub:"promete 100 libras"}, objeto:"moneda", etiqueta:"6 % AL AÑO", sentido:"a→b"} | empuje | sale `e:prestaba`, llega `e:Perú,`, etiqueta `e:6` | - |
| 5 | f «Por cada bono de 100, al Perú le llegaban 75, pero quedaba debiendo las 100 completas, al 6 %.» + respiro 1,6 s | 24,9–32,1 (+ 1,6 s) | unidades {total:100, columnas:10, quitadas:25, modo:"caen", simbolo:"£", etiqueta:"SE DEBEN 100", etiqueta_quedan:"LLEGAN 75", etiqueta_quitadas:null} | barrido | llega `f:100,`, marca `f:75,` | música −3 dB en el respiro |
| 6 | g «Por eso un abogado de la Corona británica opinó que el contrato del préstamo era nulo en la práctica.» + sostén 1,0 s | 33,7–41,3 (+ 1,0 s) | sello {texto:"VIRTUALMENTE NULO", color:"tinta"} + rótulo «ABOGADO DE LA CORONA BRITÁNICA» (fuente chica: Quiroz, p. 138); `oculta_subtitulos` en el sostén | corte | rótulo `g:abogado`, sello `g:nulo` | - |
| T | (sin voz) | 42,3–43,8 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 2", titulo:"El primer préstamo: el bono y la usura", minuto:"5:47", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** El sello conserva «virtualmente» (cotejo: la fuente dice virtualmente nulo; la voz dice «en la práctica»). No se rotula «usura» (la voz no la define, G2) aunque el capítulo la nombre en la tarjeta. Se pidió añadir «El abuso» (Mairena); se rechaza: duplica el giro.

**El giro.** 100 prometidos, 75 recibidos, 100 debidos. **El cierre.** Nulo en la práctica, y el sello queda quieto.

**Fuentes de lo que se ve:** préstamo de Londres, 1822, 100 → 75, 6 %: ep2·s00 y s04; abogado de la Corona británica y «virtualmente nulo»: Quiroz p. 138.

## sh08 · La plata que salía por mar (Ep. 2)

**La idea.** Una parte de la plata salía sin impuesto: el minero vende la piña a un comerciante que la sube a un barco de guerra extranjero; un testigo lo escribió.

**Duración:** 44,8 s (voz 37,9 s). **Palabra clave:** SIN PAGAR NADA. **Frases nuevas:** 1. **Datos nuevos:** Quiroz, impuesto, plata piña, Witt, Arequipa, 4 de julio de 1825 = 6 en 0,75 min = 8/min → **excepción `ensenar`**. Sin lámina de laboratorio (decisión 4: `barra-marcada.png` contradice a la voz: motion graphics). Se corta f5.

**Cama musical:** `001-el-hombre/musica/s04-tres-velocidades.mp3` (53,52 s; alcanza hasta 44,8) `recorte_desde` 0, −14 dB. Ambiente `mar` −34 dB desde `f:nada` hasta el final. Respiro 1,6 s con ambiente (sin silencio real: `sin-silencio`). Inferido, no oído.

**fuente.json · clips:** a **[NUEVA]** 0,13 · b `ep2·s06·f4` 0,1 · c `ep2·s06·f6` 0 · d `ep2·s06·f7` 0 · e `ep2·s06·f8` 0 · f `ep2·s06·f9` 1,2 · g `ep2·s06·f10` 0 · h `ep2·s06·f12` 0,01 · i `ep2·s06·f13` 0 · j `ep2·s06·f14`. `cola` 1,9.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a **[NUEVA]** «¿Cómo salía una parte de la plata del Perú sin pagar impuesto?» [serious][calm] | 0,5–5,1 | portada {sobre:"EPISODIO 2", texto:"¿Cómo salía una parte de la plata del Perú sin pagar IMPUESTO?", acento:"IMPUESTO"}; `oculta_subtitulos` | corte | acento `a:impuesto?` | - |
| 2 | b «Según Quiroz, una parte salía de contrabando.» | 5,6–8,2 | ficha {lineas:["SEGÚN QUIROZ","UNA PARTE: CONTRABANDO"], nota:null} | funde | l0 `b:Quiroz,`, l1 `b:contrabando.` | - |
| 3 | c–f «La plata piña era la plata recién sacada del mineral, todavía sin sellar. / Antes de venderse, debía pagarle un impuesto al Estado. / Pero el minero podía vendérsela antes a un comerciante. / Y si el comerciante la subía a un barco de guerra extranjero, salía del país sin pagar nada.» | 8,5–25,4 | camino (un solo plano) {pasos:["MINERO","IMPUESTO AL ESTADO","COMERCIANTE","BARCO DE GUERRA EXTRANJERO"], salta:1, objeto:"moneda", titulo:"PLATA PIÑA"} | empuje | título `c:piña`, p0 `c:plata`, p1 `d:impuesto`, p2 `e:comerciante.`, p3 `f:barco`, salta `f:sin`; hasta `f:nada.` | sfx metal en `f.fin+0.1` (−16 dB) |
| 4 | (respiro de f) «…sin pagar nada.» + 1,6 s | 25,0–27,0 | palabra {texto:"SIN PAGAR NADA", sub:null, color:"tinta"}; `oculta_subtitulos` | iris | entra `f:nada.` | ambiente mar −34 dB; música −3 dB |
| 5 | g «Un comerciante alemán, Heinrich Witt, lo dejó escrito en su diario.» | 27,0–30,5 | persona {nombre:"Heinrich Witt", cargo:"Comerciante alemán", anios:null, rotulo:"SU DIARIO", nota:null} | empuje | datos `g:Witt,`, rótulo `g:diario.` | - |
| 6 | h–i «Habló con el arriero que había traído plata piña desde Arequipa. / También conversó con un piloto que se había comprometido a subirla de contrabando a un barco de guerra.» | 30,9–40,1 | ruta {a:{nombre:"AREQUIPA", sub:"arriero"}, b:{nombre:"BARCO DE GUERRA", sub:"piloto"}, objeto:"moneda", etiqueta:null, sentido:"a→b"} | corte | sale `h:Arequipa.`, llega `i:guerra.` | - |
| 7 | j «Se hizo esa noche, sin contratiempos.» + sostén 0,6 s | 40,5–42,7 | ficha {lineas:["NOCHE DEL 4 DE JULIO DE 1825"], nota:null, fuente:"Witt, diario"} | corte | l0 `j:noche,` | - |
| T | (sin voz) | 43,3–44,8 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 2", titulo:"La plata que se iba por mar", minuto:"8:49", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** Sin sello NO LEGAL: nada en la voz lo afirma (el contrabando se describe, no se califica). La portada no lleva barco (YouTube H33 lo pedía; violaría P1: el barco no se nombra hasta f9). La fecha «4 de julio de 1825» sale del cotejo del diario de Witt; no está en la voz: excepción P1 declarada (entra con «noche», sin voz que la repita). La persona Witt cubre solo la frase g; la ruta Arequipa → barco de guerra cubre h–i (el arriero y el piloto se nombran en esas frases). Se rechaza la lámina de laboratorio.

**El giro.** «Sin pagar nada». **El cierre.** Una noche, sin contratiempos: lo escribió un testigo.

**Fuentes de lo que se ve:** «según Quiroz, una parte salía de contrabando»; plata piña, impuesto, barco de guerra: ep2·s06; Witt: su diario (ep2·s06).

## sh09 · El que vendía el guano era el que prestaba (Ep. 2)

**La idea.** El que vendía el guano llevaba las cuentas y prestaba: con pocos incentivos a ser honesto. Una cuarta parte del guano se pagaba con papeles de deuda que valían la quinta parte de lo que decían: de cada 100 pesos, 25 se pagaban con papel que valía 5.

**Duración:** 54,1 s (voz 47,4 s). **Palabra clave:** 25 → ≈ 5. **Frases nuevas:** 0. **Datos nuevos:** guano, consignatario, Quiroz, John Randolph Clay, cuarta parte, quinta parte, 100/25/5 = 7 en 0,90 min = 7,8/min → **excepción `ensenar`** (cercana al tope). Se añade ep2·s08·f9 (la tesis de Mairena): las cuentas y los incentivos, que sostienen el giro. Se cortan s08·f1 (sujeto ambiguo) y las frases sobrantes.

**Cama musical:** `005-la-plata-y-el-mercurio/musica/s09-m3.mp3` (110,13 s; `aprender-a-medir`, segundo tramo) `recorte_desde` 55,5 (alcanza justo: 55,5 + 54,1 = 109,6 s < 110,13); −14 dB; respiro 1,6 s con −3 dB (`sin-silencio`). Verificar a oído que a los 55,5 s la pista no entre en su cola. Inferido, no oído.

**fuente.json · clips:** a `ep2·s08·f8` 0,01 · b `ep2·s08·f2` 0 · c `ep2·s08·f9` 0,23 · d `ep2·s08·f3` 0 · e `ep2·s08·f11` 0 · f `ep2·s08·f12` 0 · g `ep2·s08·f13` 0 · h `ep2·s08·f14` 1,2 · i `ep2·s08·f15`. `cola` 1,62.

| # | Clip y voz | Habla (s) | Plano: pieza y props | Entrada | Beats | Sonido |
|---|---|---|---|---|---|---|
| 1 | a «El que vendía el guano llevaba las cuentas, y además era el prestamista de su cliente.» | 0,5–5,2 | ruta {a:{nombre:"QUIEN VENDE EL GUANO", sub:"GUANO: ABONO DE AVES MARINAS"}, b:{nombre:"SU CLIENTE", sub:"EL GOBIERNO"}, objeto:"moneda", etiqueta:null, sentido:"a→b"} (sin «CONSIGNATARIO»: P1; «GOBIERNO», no «ESTADO») | corte | sale `a:llevaba`, llega `a:prestamista`; sub guano `a:guano` | - |
| 2 | b–c «El consignatario vendía el guano en el extranjero, cobraba una comisión y le cargaba al Estado los gastos. / Para Quiroz, así los consignatarios tenían pocos incentivos para ser honestos con las cuentas.» | 5,5–16,7 | cadena (acumula, 4 pasos) {titulo:"EL CONSIGNATARIO", pasos:["VENDE EL GUANO EN EL EXTRANJERO","COBRA UNA COMISIÓN","LE CARGA AL ESTADO LOS GASTOS","POCOS INCENTIVOS A SER HONESTO"], ultimo_rojo:false} | empuje | título `b:consignatario`, p0 `b:vendía`, p1 `b:cobraba`, p2 `b:cargaba`, p3 `c:incentivos` | - |
| 3 | d «Además le daba adelantos al gobierno: préstamos a cuenta del guano que todavía no se había vendido.» | 17,3–22,8 | ficha {lineas:["ADELANTOS AL GOBIERNO"], nota:"préstamos a cuenta del guano que no se había vendido"} | corte | l0 `d:adelantos`, nota `d:préstamos` | sfx carta en `d-0.25` (−16 dB) |
| 4 | e «Un diplomático de Estados Unidos contó cómo fue uno de esos préstamos.» | 23,2–26,9 | persona {nombre:"John Randolph Clay", cargo:"Diplomático de Estados Unidos", anios:null, rotulo:"PRÉSTAMO DE 1848", nota:null} | empuje | datos `e:diplomático` | - |
| 5 | f «El gobierno aceptó que una cuarta parte de lo que dejaba su guano se le pagara con sus propios papeles de deuda.» | 27,3–33,0 | ficha {lineas:["UNA CUARTA PARTE DEL GUANO","SE PAGA CON PAPELES DE DEUDA"], nota:null, fuente:"Clay · préstamo de 1848"} | corte | l0 `f:cuarta`, l1 `f:papeles` | - |
| 6 | g «Esos papeles valían en la calle alrededor de la quinta parte de lo que decían.» | 33,3–37,4 | cifra {de:100, a:20, decimales:0, prefijo:"≈ ", sufijo:" %", etiqueta:"LO QUE VALÍAN ESOS PAPELES", sub:"de lo que decían", color:"tinta"} | barrido | cuenta `g:quinta` | - |
| 7 | h «Es decir: de cada 100 pesos de guano, 25 se le pagaban al Estado con papel que valía unos 5.» + respiro 1,6 s | 37,8–43,8 (+ 1,6 s) | unidades {total:25, columnas:5, quitadas:20, modo:"caen", simbolo:"$", etiqueta:"DE CADA 100 PESOS DE GUANO, 25 EN PAPEL", etiqueta_quedan:"VALEN ≈ 5", etiqueta_quitadas:null, nota:"CUENTA NUESTRA"} | corte | llega `h:25`, marca `h:5.` | sfx monedas en `g.fin+0.1` (−14 dB); música −3 dB en el respiro |
| 8 | i «Entonces, el guano se gastaba antes de venderse, y el que lo vendía era también el que le prestaba al Estado.» | 45,4–52,3 | cadena {titulo:"EL CÍRCULO DEL GUANO", pasos:["SE GASTA ANTES DE VENDERSE","EL QUE LO VENDE LE PRESTA","ESTADO"], ultimo_rojo:true} (casillero ESTADO en rojo, culpa; sin repetir la ruta) | corte | p0 `i:guano`, p1 `i:vendía`, p2 `i:Estado.` | - |
| T | (sin voz) | 52,6–54,1 | final {serie:"Historia de la corrupción en el Perú", episodio:"Ep. 2", titulo:"Los adelantos: el que vende es el que presta", minuto:"12:10", actual:0} | iris | - | `nota-final` con fundido |

**Notas de arbitraje.** El nombre John Randolph Clay (y «1848») aparecen en pantalla sin que la voz los diga: excepción P1 declarada (la referencia chica identifica a quien la voz llama «un diplomático»); la página de la fuente en Quiroz queda por anotar. La cuarta parte (25 %) y la quinta parte (20 %) van en planos distintos y con su base dicha, nunca juntos (§8). «CUENTA NUESTRA» marca que 25 → 5 es la cuenta propia del episodio, no un dato de la fuente. El casillero ESTADO en rojo se mantiene por la decisión del orquestador (culpa del sistema); revisar con Gerson si prefiere neutro.

**El giro.** 25 pesos que valían 5. **El cierre.** El que vende es el que presta.

**Fuentes de lo que se ve:** consignatarios y adelantos del guano: ep2·s08; diplomático John Randolph Clay, préstamo de 1848: cuarta parte y descuento ≈ 80 % de ese préstamo.

## Excepciones `ensenar` (tope «≤ 6 nombres y cifras nuevos por minuto»)

Contados voz + pantalla en cada short; el tope se aplica también a shorts (decisión del orquestador). Se recortó hasta donde el giro lo permite; donde no se pudo, queda la excepción con motivo.

| Short | Datos nuevos | Por minuto | Cumple | Motivo de la excepción |
|---|---|---|---|---|
| sh01 | 7 | 9,3 | no | la cadena de niveles y la serie son UN dato (la escala); la pregunta inicial prepara el cero |
| sh02 | 7 | 9,1 | no | los años 2013 y 15 son parte de la biografía contada; sin ellos no hay giro |
| sh03 | 7 | 10,5 | no | cada nombre (Ulloa, Amat, Holgado) ya estaba recortado al mínimo; se cortaron 1764 y el soborno |
| sh04 | 6 | 10,5 | no | short de 34 s: 6 datos en 0,57 min; cada uno entra una vez |
| sh05 | 6 conceptos (0 nombres, 0 cifras) | 9,7 | no | vocabulario que la propia frase define |
| sh06 | 5 | 5,4 | sí | - |
| sh07 | 6 | 8,2 | no | 100/75/6 % son un solo dato visual (unidades) |
| sh08 | 6 | 8,0 | no | el testigo y la fecha cierran el cuento |
| sh09 | 7 | 7,8 | no | la tesis y la cuenta 25 → 5 son un solo dato |

## Lista de [NUEVA] para grabar

1. sh01: «¿Cuántas épocas de corrupción baja tuvo el Perú?» [serious][calm] (~3,1 s).
2. sh05: «Esta plata en forma de cono se llama piña. ¿Por qué todavía no era legal?» [serious][calm] (~5,8 s).
3. sh06: «¿Cuánta plata se desviaba por corrupción cada año en el Perú de 1750?» [serious][calm] (~5,0 s).
4. sh08: «¿Cómo salía una parte de la plata del Perú sin pagar impuesto?» [serious][calm] (~4,6 s).

Sin las [NUEVA], los shorts sh02, sh03, sh04, sh07 y sh09 se pueden construir con el banco tal cual. Tras grabar, recalcular las duraciones y los `pausa`.

## Lista de [PIEZA NUEVA] y capacidades de motor supuestas

- **cruz** (pieza nueva): fondo negro, cruz pequeña, props {fondo, fecha, lugar}; fecha quieta al terminar la frase; sin contador (sh02 y sh04).
- **cadena.vacio**: casillero punteado vacío al final de los pasos (sh01).
- **ficha y cadena con beats `l0, l1…` / `p0, p1…`** dentro de un solo plano de varias frases (sh01, sh02, sh04, sh06, sh07, sh09).
- **oculta_subtitulos** por plano (portadas y palabras clave).
- **cifra** con `anio`, `de` ≠ 0 siempre, coma decimal, sin separador de miles en años; prefijo «≈ ».
- **serie** con `rango:null` y `fuera_del_eje` en la banda BAJA, `eje` de tres rótulos (sh01).
- **camino** con `rotulos`, `sello`, `veda` (tachado) y `salta` punteado/rojo (sh05, sh08).
- **portada.sello** (sh03).
- **fuente** (referencia chica en esquina, P12) en todas las piezas.
- **sfx** con fundido y largo máximo; **ambiente** {nombre, en, hasta, db}; final con `actual` por índice; piezas dentro de la franja de subtítulos.
- Si alguna no existe al construir, el respaldo es el esquema simple de cada plano (cadena, ficha o cifra).

