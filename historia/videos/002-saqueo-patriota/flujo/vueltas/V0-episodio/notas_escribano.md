# Notas de Escribano · V0 diagnóstico (Ep. 2 «Saqueo patriota»)

- **Skills cargados:** `.claude/skills/escribidor-escribano/SKILL.md` (Read) — frase textual: «El Escribano da fe solo con cero altas y cero medias.» (§14 Cómo da fe el Escribano); «Lo que no se pudo verificar se marca.» (§6 Escala 1: La verdad); «Las citas son fieles.» (§6)
- **Skills cargados:** `.claude/skills/redaccion-y-edicion-periodistica/SKILL.md` (Read) — frase textual: «Nunca inventes citas o datos.» (Instrucciones para Claude (obligatorias), punto 4)
- **Pieza revisada:** commit `f2030151` (`guion-v7.md`, v7b del 5-dic-2026). Quiroz 2013 cotejado en `bibliografia/quiroz-2013-texto/Parte_02_PDF_104-206.md` (página = encabezado «Página N»). No se tocó nada fuera de los tres entregables.
- **Textos leídos:** 63 filas del tablero (60 con voz; s00.p5/p6 son la tabla «Línea», sin voz) · **Altas: 1 · Medias: 10 · Bajas: 14** · **No doy fe de la v7** (§14: queda una Alta bloqueante y ninguna escena cambiada el 4 y 5-dic tiene otra pasada; G21).

## 1. Hallazgos

Vuelta que lo resuelve: V0 = texto/biblia (v8); V1 = tira; V4 = episodio; V5 = acabado. Lo que cambia la voz obliga a regrabar la escena indicada.

| # | Dónde (sNN.pK) | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado / sin ver |
|---|---|---|---|---|---|---|
| 1 | s09.p8 | **ALTA.** «Castilla firmó una ley» (marzo de 1850): ninguna página de Quiroz dice «firmó» ni que Castilla la promulgó. Verificado: ley del 16-mar-1850 (p.170, n.111) y Castilla presidente 1845-1851 (p.551). La p.161 no la prueba (n.91: Del Río renunció en julio de 1849). → Propuesta v8: «Un año después, en marzo de mil ochocientos cincuenta, siendo Castilla presidente, una ley abrió el camino para pagarlos.» O Gerson mantiene «firmó» y la marca queda declarada en fuentes.md (G18: decide él). V0 · regrabar s09 | Voz, Fuente | verdad | **SÍ**, atribución sin fuente (§6) | medido (búsqueda en Parte_02) |
| 2 | s09.p2, s09.p8 | **MEDIA.** «casi el doble de lo que le prestaron»: la cifra (3.613.800/1.816.000 ≈ 1,99) viene de Vizcarra tabla 1 p.13, que no está transcrita ni en el repo; y la base es ambigua (nominal 1.816.000 vs recibido ≈ la mitad, G5). → Transcribir la tabla o marcar [cotejo]; decir «de lo que se contrató». V0 · regrabar s09 | Voz, Fuente | verdad | no (marcado [cotejo]); en V5 sí | sin ver (PDF ausente) |
| 3 | s09.p8 | **MEDIA.** «la otra pila»: término nunca dicho en voz; el término enseñado es «la deuda de adentro» (G2; escribano 3-dic n.17, no aplicado) → «la deuda de adentro». V0 · regrabar s09 | Voz | verdad | sí si se deja roto (referente roto, §6) | observado |
| 4 | s09.p8 | **MEDIA.** Echenique «entre los beneficiados» de «pagarlos» (1850): Q p.176 n.126 lo vincula con medidas de consolidación posteriores (gobierno de Echenique), y omite el juramento (G11). → «Entre quienes se beneficiaron con esa consolidación estuvo Echenique: oficialmente le concedieron trece mil ochocientos pesos en vales.» Pantalla: «CONCEDIDOS A ECHENIQUE · 13 800 PESOS EN VALES · Q, P. 176, N. 126» en vez de «RECIBIÓ». V0/V1 · regrabar s09 | Voz, Pantalla | verdad | no | medido |
| 5 | s09.p7 | **MEDIA.** «Hubo excepciones, pero pocas.» reemplaza el remate aprobado en v3 «Hubo una excepción.» (G18, sin decisión escrita de Gerson el 5-dic) y «excepciones» no tiene referente dicho: La Mar es honesto, no «alguien que pagó». Q p.146 sí dice «pocos oficiales de alto rango honestos». → Gerson decide; mi propuesta: «Hubo una excepción: José de La Mar…» V0 · s09 | Voz | verdad | no | medido |
| 6 | s09.p6 | **MEDIA.** «A La Fuente lo sacaron de la vicepresidencia»: nunca se presentó como vicepresidente (escribano 3-dic n.16). Q p.153 (abril 1831, «conspiración y peculado»). → «A La Fuente, que había sido vicepresidente, lo sacaron del cargo en mil ochocientos treinta y uno…» V0 · s09 | Voz | verdad | no | medido |
| 7 | s02.p1 | **MEDIA.** Las tres preguntas («¿cuánto dinero se llevó?») prometen una cifra que la voz no da para Monteagudo ni Cochrane; solo las actas en pantalla dicen «NO CONSTA EN EL LIBRO» (G13). → Una línea de voz: «Cuando el libro no da la cifra, lo decimos.» V0 · regrabar s02 | Voz, Pantalla | historia | no | observado |
| 8 | s02.p7 | **MEDIA.** «No le habían pagado, y se cobró por su cuenta»: Q p.132 dice «se apropió de las reservas de plata en barras» y que sus servicios habían quedado impagos; «se cobró» da un motivo como hecho (G10). → «Sus servicios habían quedado sin pagar, y se apropió de la plata en barras.» V0 · regrabar s02 | Voz | verdad | no | medido |
| 9 | s04.p5 | **MEDIA.** «el mismo que lo había depuesto»: hay dos «depuso» en el episodio (Pezuela/La Serna; Riva-Agüero/La Fuente, Q p.138 n.27). → «al que antes había depuesto La Fuente» (escribano 3-dic n.8). V0 · regrabar s04 | Voz | verdad | no | observado |
| 10 | s01.p1 | **MEDIA.** «Ese contrato… dos años antes»: el gancho dice «préstamo» y termina en 1826; «contrato» cambia el término (G2). → «Ese préstamo de mil ochocientos veintidós tiene una historia, y empieza dos años antes.» V0 · regrabar s01 | Voz | verdad | no | observado |
| 11 | s09.p3 (pantalla DUPLICAN) | **MEDIA.** La tira «COMISIÓN EN BONOS NUEVOS: LA MÁS QUE DUPLICAN EN POCO TIEMPO» no es gramatical y suelta «inicial» (Q p.179: «beneficio inicial más que duplicaron»). → «SU BENEFICIO INICIAL, MÁS QUE DUPLICADO · Q, P. 179». V1 tira | Pantalla | verdad | no | observado |
| 12 | todo el episodio | **MEDIA (de proceso).** Las frases escritas el 4-dic (s00, s04: abogado de la Corona) y el 5-dic (s02 tres preguntas; s09: ocho cambios) no tienen otra pasada tras escribirse; el último «doy fe» es el de la v5 (1-dic, commit 2cc9fad1). Se cierra con la pasada sobre la v8. | Voz | verdad | sí, acto sin cotejo (§6, G21) | medido (diff) |
| 13 | s06.p2 | Mecanismo de la plata piña y por qué el barco de guerra protegía: sin página en la parte de Quiroz del repo → [VERIFICAR] hasta tener página; no inventar. | Voz, Fuente | verdad | en V5 sí | sin ver |
| 14 | s09.p8 / 5-dic | Cerrado: A2-1 se cierra como el #1; A2-2 (p.178), A2-4/A2-6 (p.178-179), A2-7 (p.140 n.30, «un solo remedio… un mal mayor» literal), A2-8 (p.157), A2-9 (p.146), A2-10 (p.169), A2-11 (p.132), A2-12 (p.139). Fuentes en pantalla de la auditoría: QUIROS_LON, CORRECTA, ACTA_KINDER y acta Bolívar ya corregidas. | — | verdad | no | medido |
| 15 | s02 acta Monteagudo | **BAJA.** Fuente «QUIROZ, P. 131» con sello «EXPULSADO · 1822»: el año está en p.130 n.4 → «PP. 130-131». V1 | Pantalla | verdad | no | medido |
| 16 | pantalla final | **BAJA.** «PRÓXIMO · 1850» → «EP. 3 · 1850». V1 | Pantalla | adorno | no | observado |
| 17 | s01.p3, s01.p6, s02.p6 | **BAJA.** «el episodio anterior» ×3 presupone el Ep. 1 (G15). Aceptable en serie; Gerson decide. | Voz | historia | no | observado |
| 18 | s03.p3 | **BAJA.** «sin respaldo» omite «adecuado» (Q p.135). | Voz | verdad | no | medido |
| 19 | s05.p4, s05.p3 | **BAJA.** «esos diplomáticos»: Q habla de la legación en general. | Voz | verdad | no | medido |
| 20 | s05.p5 | **BAJA.** «cerca de un millón ochocientas mil libras» = suma nominal contratada (p.139), no lo adeudado tras pagos. Decir «contratadas». | Voz | verdad | no | medido |
| 21 | s09.p3 | **BAJA.** «los comisionados» = 2, pero Q p.179 nombra 3 beneficiarios (Osma, Barreda y Rivero). | Voz | verdad | no | medido |
| 22 | s09.p4 | **BAJA.** El 41 % de la colonia tardía incluye contrabando (cuadro A.7); decirlo o no compararlo con el 139 % sin base común (G5). | Voz | verdad | no | medido |
| 23 | s05.p3 | **BAJA.** «30 por cada cien» es lectura de n.30 («descendido a 30»). | Voz | verdad | no | medido |
| 24 | s00 | **BAJA.** «Quiroz dice» antes de presentarlo; Gerson decidió no dar nombre completo en s01 (§15 DIRECCION). Sin cambio. | Voz | historia | no | observado |
| 25 | s08.p5 | **BAJA.** «Un diplomático de Estados Unidos» repite la fórmula de s07.p3 → «Otro diplomático…» (escribano 3-dic n.12). | Voz | ritmo | no | observado |
| 26 | s04.p3 | **BAJA.** «contrato del préstamo» (ver #10): uniformar «préstamo». | Voz | verdad | no | observado |
| 27 | s01.p4 | **BAJA.** «comerciantes ricos» (s01) vs «élite comercial» (s02.p2): uno solo. | Voz | historia | no | observado |
| 28 | s02.p3 | **BAJA.** «podía vendérsela antes a un comerciante» sobra: el edicto lo prohibía (Q p.129 n.2). | Voz | verdad | no | medido |

Conteo: Alta #1 · Medias #2–#12 (11 si se cuenta #12; #13 [VERIFICAR] cuenta como Media de V5) · Bajas #15–#28 (14). Cifra del acta: 1 Alta, 10 Medias de texto (#2–#11), 14 Bajas; #12 y #13 son bloqueos de proceso/V5.

## 2. Diff contra la última versión con fe (v5, 1-dic, commit 2cc9fad1)

Frases de voz cambiadas y quién las aprobó (sin otra pasada tras escribirse: las de 4 y 5-dic).

| Escena | Cambio | Aprobó | Otra pasada |
|---|---|---|---|
| s00 | entera nueva (gancho C y pregunta) | Gerson 4-dic «vamos con C» | no |
| s01 | «Corona española», «virreinato», cierre A; sin «La de adentro venía de lejos.» (A3) | Gerson 3-dic | no |
| s02 | sin «Según Quiroz, abusaron…»; «fieles a España»; tres preguntas (5-dic); V4 (secuestro espantó la inversión) | Gerson 3-dic / 5-dic | no (las del 5-dic) |
| s03 | «ejército realista»; sin la frase de Sucre (A3) | Gerson 3-dic | no |
| s04 | abogado de la Corona británica / usura (4-dic) | Gerson 4-dic | no |
| s05–s07 | sin cambios de voz | — | fe v5 vale |
| s08 | sin el párrafo de Vizcarra (A3) | — | parcial |
| s09 | «Quedaba arreglar…», «a cambio de darle el manejo del canje», «una comisión / ese beneficio», V2 «un solo remedio… mal mayor», sospecha 1843, «Hubo excepciones, pero pocas», eco de la pregunta, «casi el doble», «Castilla firmó», Echenique | Gerson 3-dic y 5-dic (parte) | no |

## 3. Frases aprobadas por Gerson (no se tocan sin su decisión; G18)

Gancho C y «¿Cuán endeudado nace un país que acaba de independizarse?» (4-dic); V2, V4, V6, «Corona/virreinato/realista» y cierre A de s01 (3-dic); «Castilla firmó una ley…» (fuentes.md: «“firmó” es la palabra de Gerson»), la tarjeta/voz de Echenique y el cierre del riel en 1849 (5-dic); «un juicio en Inglaterra» (DIRECCION §15 C4); Quiroz sin nombre completo en s01. **Cambio de línea aprobada sin decisión escrita: «Hubo una excepción.» (v3) → «Hubo excepciones, pero pocas.» (5-dic): #5.** Las propuestas #1, #4, #5 tocan líneas de Gerson: van aquí para que decida.

## 4. Voz contra texto

Comprobado con script: `narracion.json` y `narracion_tiempos.json` coinciden frase por frase con `guion-v7.md` (10 escenas, 8/20/21/15/17/12/20/13/16/34 frases, 2574 palabras). `voz_palabras.json` (ASR) coincide salvo normalización (cifras, birrey/herario/kiros) y tres puntos a **oír**: s03 trae una frase fantasma «¿Qué pasó con los que perdieron algo?» con palabras de 0 s (≈44,66–45,26 s, probable artefacto del ASR); s09 «dejar» por «dejara» y «pagarlas y» por «pagarla si». **Ninguna escena tiene una toma que ya no diga el texto vigente.** Regrabar solo si se aplica la v8: s09 (#1–#6), s02 (#7, #8), s04 (#9), s01 (#10).

## 5. Términos fijos y referentes rotos

Ver «Términos fijos» en `biblia_escribano.md`. Rotos: «la otra pila» (#3), «el mismo que lo había depuesto» (#9), «excepciones» (#5), «Ese contrato» (#10), vicepresidencia de La Fuente (#6).

## 6. Dictamen

**No doy fe de la v7.** Por escena: s00 no doy fe (redacción nueva sin pasada; datos verificados p.130, 137, 138, 139, 140) · s01 no doy fe hasta #10 (datos Q verificados; Markham 1820/1821/1824 por fe del 1-dic, no reabierto) · s02 no doy fe (#7, #8) · s03 doy fe, con #18 y la frase fantasma por oír · s04 doy fe de los datos, no de #9 · s05 doy fe (con Bajas) · s06 doy fe de los datos, #13 abierto [VERIFICAR] · s07 doy fe · s08 doy fe de los datos (Bajas #25) · s09 no doy fe (#1, #2, #3, #4, #5, #6).

**Lista para la v8 (frase actual → propuesta, con página):** #1 (p.170 n.111, p.551), #3 («la otra pila» → «la deuda de adentro»), #4 (p.176 n.126), #5 (p.146 n.48), #6 (p.153), #7, #8 (p.132), #9 (p.138 n.27), #10 (p.137-138). La v8 la escribe Dirección; la coteja otra pasada del Escribano antes de grabar.

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| (ninguna leída: las demás sillas escribían a la vez; las notas de imagen, sonido y plataforma no se abrieron) | pendiente en V1 | — |

Nota sobre `tablero_escribano.json`: la columna `pantalla` asigna cada rótulo a su fila por el texto de `animatic_escenas.py`/`escenas.json`; la asignación por párrafo es aproximada, el texto del rótulo es literal.
