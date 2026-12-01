# Fe del Escribano · Ep. 3 «La deuda defraudada» · manuscrito v3 · 1 de diciembre de 2026

Acompaña a [`guion-v3.md`](guion-v3.md), que **se corrigió en su lugar** (la versión anterior a esta pasada es la del commit
`560a615`), y a [`revision_manuscrito_v3.md`](revision_manuscrito_v3.md), que fue el acta del autor. Esta es la otra pasada: no
escribió el texto.

Leído antes de corregir: `../DIRECCION_EXPEDIENTE.md` completo (sobre todo §14, decisiones de Gerson del 1 de diciembre de 2026),
`guion-v3.md`, `revision_manuscrito_v3.md`, `fuentes.md`, `../expediente/reparto.json` (personas y relaciones del Ep. 3),
`../004-el-lavado/guion-v2.md` (si el Ep. 4 sigue el caso Novoa), `../001-el-hombre/fuentes.md` (medallón y fechas de Quiroz) y el
texto de Quiroz en `../../bibliografia/quiroz-2013-texto/` (`Parte_02_PDF_104-206.md`, pp. 168–176 y notas 107–129;
`Parte_06_PDF_515-616.md`, pp. 550–552), más la ficha `../../bibliografia/quiroz-2013.md` (pp. 38–40, 536–537). Skills:
`escribidor-escribano` (principal), `direccion-historia` y `canal-historia`.

**Qué no se hizo, a propósito:** no se tocaron código, `escenas.json`, `fuentes.md` ni `reparto.json` (lo que les toca está en §6 y
§7); no se generó voz ni imagen; no hay commit ni push. Los cambios que aparecen en `git diff` sobre `004-el-lavado/guion-v2.md` y
`005-la-plata-y-el-mercurio/guion-v3.md` no son de esta pasada.

## 1. En corto

1. **D1–D7 aplicadas.** La paradoja abre y responde la ESC 1; cuatro secciones; la pregunta en pantalla se reescribió para que se
   entienda sola; Torrico y «Lo sabemos por el propio Elías» quedan; las tres actas que no se cierran llevan el sello `CONTINÚA`;
   cadena y lentes a los siete que más cobraron, en tres niveles por monto; la frase de los trabajadores, intacta.
2. **Generales de §14.** Quiroz se nombra completo tres veces (ESC 1, 5 y 7) con su medallón; `RECREACIÓN` en todo documento
   generado con texto real (vale, vales con nombres, expediente de Novoa, recorte de 1853, cartas de La Fuente, libro de Echenique).
3. **Fe:** 33 hallazgos corregidos (0 altas, 17 medias, 16 bajas). **Doy fe** del texto de voz y de pantalla, con los `[VERIFICAR]`
   de §8, que bloquean el render final y no el guion.
4. **Duración:** ≈ 12 min 40 s (antes de la fe, ≈ 12 min 20 s). Son 52 palabras más, casi todas para que algo se entienda (§5).

## 2. Decisiones de Gerson aplicadas (§14)

| Decisión | Qué se hizo | Dónde (`guion-v3.md`) |
|---|---|---|
| **D1** · la ESC 1 abre con la paradoja; cuatro secciones; las preguntas en pantalla se entienden | El eje ya estaba (la ESC 1 abre con «La deuda que se infló no era un préstamo nuevo» y responde la paradoja en su párrafo 7). Las cuatro secciones quedan como estaban. **Las tres preguntas en pantalla se revisaron:** (a) la del gancho pasa de «¿Cómo se infla la deuda de un país que, por fin, puede pagarla?» a **«¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla?»**: nombra el hecho que se acaba de ver (pasado), pone la paradoja en las mismas palabras que la respuesta de la ESC 1 («justo cuando había con qué pagar») y se escribe entera en la pizarrita; (b) la del Prólogo, «¿ADÓNDE FUE A PARAR ESA PLATA?», sola no tenía referente: pasa a `LA PREGUNTA DEL PRÓLOGO: ¿ADÓNDE FUE A PARAR LA PLATA DEL GUANO?`; (c) `¿QUÉ HIZO MENDIBURU CON LOS VALES EN LONDRES?` se entiende tras la ESC 7: queda. La respuesta de la ESC 5 ahora responde el «cómo» y no solo repite la cifra | 5, 72, 79, 86, 288, 359, 365 |
| **D2** · entran el párrafo de Torrico y «Lo sabemos por el propio Elías» | Quedan. El de Elías se partió para que diga qué denunció y de dónde sale el caso: «Al año siguiente, Elías denunció la consolidación en dos cartas que publicó un periódico de Lima, y ahí contó este caso» (Q, p. 171 y n. 112) | 208, 285–286 |
| **D3/D4** · actas de Novoa, Torrico y Echenique que no se completan: `CONTINÚA` | Las tres llevan el sello **`CONTINÚA`**, no la tira «SIGUE EN EL EP. 4». **Novoa:** el libro no registra pena **y** el Ep. 4 vuelve a su caso (`004-el-lavado/guion-v2.md`, ESC 3, línea 164): por eso `CONTINÚA` en vez de `SIN PENA REGISTRADA`. El campo `QUÉ LE PASÓ: EL LIBRO NO REGISTRA PENA` conserva el dato; la voz dice «Y **hasta aquí**, por este expediente, el libro de Quiroz no registra ninguna pena», que deja la puerta abierta al sello | 23, 59, 210, 222, 297, 334, 364 |
| **D5** · cadena y lentes a todos los que robaron mucho, más grandes según el monto, con la responsabilidad respaldada | Tres niveles, cada persona con su página (tabla abajo). Sin exageración: Novoa, Elías, Mendiburu, los ministros sin monto y los colectivos. La cadena nunca lleva cifra, entra con la flecha de dinero de cada uno y nunca en la ESC 3 ni cerca de las personas esclavizadas | 25, 259–263, 298, 328 |
| **D6** · la frase de los trabajadores se queda | Intacta, palabra por palabra. Su `[VERIFICAR]` de fuente (B, pp. 10–11) sigue, porque es de cotejo y no de decisión (§8) | 112 |
| **D7** · ≈ 12:20 está bien | Con la fe queda en ≈ 12:40 (§5). Si Gerson prefiere volver a 12:20, lo primero que puede salir es la frase nueva del toque de Midas (≈ 4 s) y el segundo renglón de la respuesta de la ESC 5 (≈ 4 s) | 7 |
| **General** · Quiroz con nombre y apellido, y su medallón | «Según el historiador **Alfonso Quiroz**» (ESC 1, primera mención: entra el medallón `medallon-quiroz-b.png` con `ALFONSO W. QUIROZ (1956–2013) · HISTORIADOR · AUTOR DE «HISTORIA DE LA CORRUPCIÓN EN EL PERÚ»` y se queda arriba del corcho, apartado de los investigados); «**Alfonso Quiroz** estudió la documentación oficial» (ESC 5: el medallón brilla con su estimación); ESC 7 ya lo decía (el medallón baja junto a la ficha de la tesis). Fechas: `001-el-hombre/fuentes.md`, línea 28 (Prólogo, p. 15) | 108, 131, 282, 293, 360 |
| **General** · `RECREACIÓN` en documentos generados con texto real | Ya lo tenían las cartas de La Fuente. Se suma al vale (`OBLIGACIÓN DEL ESTADO`), a los vales `CARRIÓN`/`ALBERTINI`, al folio del expediente de Novoa, al recorte de periódico de 1853 y a la página de la *Vindicación* (`RECREACIÓN · PARÁFRASIS DE Q, p. 173`) | 24, 139, 213, 220, 257–258, 329 |

**Los niveles de D5** (Q, pp. 174–176, n. 120–122 y 126, cotejados en la transcripción):

| Nivel | Qué se pega | Quién | Monto (en vales) | Responsabilidad, según Quiroz | Cuándo entra |
|---|---|---|---|---|---|
| 3 | cadena gruesa y larga, **dos pares** de lentes (el segundo torcido sobre la frente) | **Coz** | 731 200 (el 5.º monto más grande, n. 122) | «figuras satélites intermediarias en los tratos de la consolidación» (p. 175) | ESC 4, con su flecha de dinero |
| 3 | ídem | **Torrico** | 23 100 oficiales, pero «una participación mucho mayor» (n. 120) | «acumuló un cuantioso fondo privado con lo obtenido ilegalmente con la consolidación» (p. 174); «fortuna mal habida» (p. 176) | ESC 5, con «mucho mayor» |
| 2 | cadena mediana, un par | **Tristán** | 124 000 (p. 175) | «repentinamente se vio involucrado en tratos de la consolidación»; lo favoreció su sobrino Saco (p. 175) | ESC 4, con su flecha |
| 2 | ídem | **La Fuente** | 82 500 (n. 121) | «una participación probada en lo cobrado ilícitamente con la consolidación» (p. 174) | ESC 4, en la vuelta al corcho |
| 1 | cadena fina, un par | **Saco** · **Rivas** | 78 800 · 77 500 (n. 122) | satélites (p. 175); Rivas, «encargado de recoger o sacar cien de mi parte» (n. 121) | ESC 4, entran ya pegados, sin golpe |
| 1 | ídem | **Echenique** | 13 800 oficiales (n. 126) | él y la mayoría de sus ministros «encabezaban obscuros intereses» (p. 174); se benefició «directa e indirectamente» (p. 176) | ESC 6, con su flecha |

Torrico va en el nivel 3 aunque su monto oficial sea bajo, porque el libro dice que el real fue mucho mayor y lo llama cabecilla;
los «hasta dos millones» de Echenique son sospecha («se sospechaba», n. 126) y no suben su nivel. **Para Gerson:** si el umbral de
«robaron mucho» debe dejar fuera a Rivas, Saco o Echenique, basta quitar el nivel 1 (ver §9).

## 3. Acta del Escribano

```
ACTA · guion-v3.md (voz y todo el texto en pantalla) · 1 de diciembre de 2026
Textos leídos: 125 frases de voz y unos 150 rótulos, fichas, campos de acta, sellos, preguntas y rótulos de flecha
Altas: 0 · Medias: 17 · Bajas: 16 (todas corregidas en el guion)
Oración más corta de la voz: 6 palabras («Lo sabemos por el propio Elías», remate con función; en la voz no rige el mínimo de 10, decisión 16 del v2)
Oración más larga de la voz: 25 palabras (ninguna pasa)
Fila de largos de la bisagra (ESC 1, párrafo 7): 19, 22
```

Las líneas son las de `guion-v3.md` después de la corrección. «Tipo»: C = comprobable, Cr = de criterio; en norma, F = falta,
Ca = casa.

| # | Escala | Grav. | Dónde | Decía | Vicio | Dice ahora | Tipo |
|---|---|---|---|---|---|---|---|
| 1 | 1 · verdad | Media | VO ESC 1 :118 | «el presidente Ramón Castilla dio una ley» | Q, p. 170, da la ley y p. 169 el gobierno; no dice que Castilla la diera (pendiente del autor, n.º 4) | «en el gobierno de Ramón Castilla, se dio una ley para ordenar esa deuda. Había que revisar…» (se parte en dos: la de antes llegaba a 28 palabras) | C |
| 2 | 1 · verdad | Media | VO ESC 1 :126 y **Cambio** :99 | «el que iba a firmarlos llegaba con gastos…» | Los vales los firmaba el ministro de Hacienda (n. 121: «Tiene U. a la firma»), no el presidente | «el gobierno que iba a aprobarlos lo presidía un hombre con gastos que su sueldo no cubría» | C |
| 3 | 1 · verdad | Media | VO ESC 3 :202 | «El presidente Echenique respondió que el reclamo estaba fuera de plazo» | «respondió» supone una pregunta y no dice a quién; Q: «Echenique personalmente le comunicó a Elías» | «le dijo en persona a Elías que el reclamo estaba fuera de plazo» | C |
| 4 | 1 · verdad | Media | VO ESC 3 :208 | «al año siguiente lo denunció en cartas» | Elías denunció la consolidación, no «el caso»; el caso es lo que contó en la segunda carta (n. 112) | «Al año siguiente, Elías denunció la consolidación en dos cartas…, y ahí contó este caso» | C |
| 5 | 1 · verdad | Media | VO ESC 4 :239 | «un viejo conocido de Quiroz» | Quiroz dice «Nuestro viejo conocido» (p. 174): conocido del libro, no del autor. Dicho así, sugiere que se conocían | «un personaje que el libro de Quiroz ya venía siguiendo» (la cita textual queda en la cartulina) | C |
| 6 | 1 · verdad | Media | VO ESC 5 :280 | «Con esa carrera, la deuda saltó de cinco a veinticuatro millones» | Atribuye todo el salto de 1851–1852 a la «última oleada» de junio y octubre; Q, p. 170, los da como dos hechos | «En total, la deuda saltó…»; **Cambio** de la ESC 5 ajustado | C |
| 7 | 1 · verdad | Media | Acta de Torrico :297 | `· 1851–1855` | El pie de la fig. 3 de Q dice «Ministro Juan Crisóstomo Torrico, 1851-1854» | `· 1851–1854` | C |
| 8 | 1 · verdad | Media | Flecha y acta de Echenique :221, :328 | `«FUERA DE PLAZO»`; `DECLARÓ «FUERA DE PLAZO»` | Comillas = cita textual (CLAUDE §1.1·2); Q dice «no había cumplido con el plazo oficial» | `FUERA DE PLAZO` sin comillas; `LE DIJO A ELÍAS QUE EL RECLAMO DE NOVOA ESTABA FUERA DE PLAZO…` | C |
| 9 | 1 · verdad | Media | Nota de la barra :332 | `EL COSTO INCLUYE LA INVERSIÓN QUE NO LLEGÓ · 5,0 % DEL PBI` | Junta dos cosas: el 5,0 % es el costo como parte del PBI (cuadro A.7, p. 551); lo de la inversión sigue `[VERIFICAR]` | Dos renglones: `EL MISMO COSTO EQUIVALE AL 5 % DEL PBI · CUADRO A.7` y `LA CUENTA INCLUYE LA INVERSIÓN QUE NO LLEGÓ` [VERIFICAR] | C |
| 10 | 1 · verdad | Media | Nota de las franjas :293 | `ESTAS CIFRAS NO SE SUMAN: SON ESTIMADOS DE QUIROZ QUE SE SUPERPONEN` | «Se superponen» afirma más de lo que dice Q; `fuentes.md`, cotejo n.º 7, solo pide no sumarlos | `ESTIMADOS DE QUIROZ · NO SE SUMAN COMO GRUPOS SEPARADOS` | C |
| 11 | 1 · verdad | Media | ESC 4 :260–261 | Tristán como «silueta de anciano»; los tres coroneles «con quepí» | Contradice `fuentes.md`, «Rostros del expediente»: Tristán tiene medallón desde el retrato de Commons; Saco va con bicornio | Tristán con `medallon-tristan.png`; Coz con quepí, Rivas con quepí volteado, Saco con bicornio | C |
| 12 | 1 · verdad | Baja | VO ESC 3 :198 | «se abolió unos años después» | 1852 → decreto de 1854: son dos | «se abolió dos años después» | C |
| 13 | 2 · composición | Media | Pregunta del gancho :79, :86 | «¿Cómo se infla la deuda de un país que, por fin, puede pagarla?» | D1: escrita en la pizarrita, la relación entre «inflar» y «poder pagar» no se ve; la respuesta de la ESC 1 usa otras palabras | «¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla?», en voz y en tiza | Cr |
| 14 | 2 · composición | Media | VO ESC 5 :288 | «Esa es la respuesta del comienzo: en un año, la deuda creció casi cinco veces…» | Repite la cifra en vez de responder el «cómo» que prometió el gancho | «…: el guano les dio valor a reclamos viejos, y una red hizo inflar muchos de ellos. La deuda creció casi cinco veces, y parte de los vales acabó en los consolidados» | Cr |
| 15 | 2 · composición | Media | Tarjeta del Prólogo :359 | `¿ADÓNDE FUE A PARAR ESA PLATA?` | Pronombre huérfano (A10): sin voz, «esa plata» no tiene referente | `LA PREGUNTA DEL PRÓLOGO: ¿ADÓNDE FUE A PARAR LA PLATA DEL GUANO?` | C |
| 16 | 4 · oración | Media | VO ESC 1 :122 | «Quiroz lo llama el toque de Midas de la consolidación» | «lo» no tiene antecedente claro (¿la venta?, ¿el vale?) | «Un reclamo que no valía nada se volvía así un papel con precio: Quiroz lo llama el toque de Midas de la consolidación»; en tiza, `MIDAS: EL REY DEL MITO QUE VOLVÍA ORO TODO LO QUE TOCABA` | C |
| 17 | 4 · oración | Media | VO ESC 7 :356 | «Era la que en mil ochocientos cuarenta y nueve había canjeado…» | Referente ambiguo entre «la carta» y «la casa» | «Esa casa había canjeado en mil ochocientos cuarenta y nueve…» | C |
| 18 | 5 · norma | Media | Acta de Echenique :328 | `CON SUS MINISTROS, «ENCABEZABAN…»` (tras «QUÉ HIZO») | Falta de concordancia: sujeto singular, verbo plural | `ÉL Y SUS MINISTROS «ENCABEZABAN OBSCUROS INTERESES» · Q, p. 174` en renglón propio | C · F |
| 19 | 5 · palabra | Baja | Cartulina del gancho :83 | `DEUDA INTERNA CONSOLIDADA` | Término sin presentar en el segundo 5; «consolidada» se define en la ESC 1 | `DEUDA CON SUS PROPIOS CIUDADANOS` (lo que dice la voz) | Cr |
| 20 | 5 · palabra | Baja | Flecha del gancho :85 | `PAGA LA DEUDA INTERNA` | Afirma un pago que en el gancho todavía no pasa | `PLATA PARA LA DEUDA` | Cr |
| 21 | 6 · campo | Baja | ESC 1 :134 | `VENDE → COMISIÓN`, `ADELANTA → GOBIERNO` | Taquigrafía (A5) | `VENDE EL GUANO Y COBRA COMISIÓN`, `ADELANTA PLATA AL GOBIERNO` | C |
| 22 | 6 · campo | Baja | ESC 1 :135 | sello `ARREGLADA · 1849` | Sin sujeto | `DEUDA DE LONDRES ARREGLADA · 1849` | C |
| 23 | 6 · campo | Baja | ESC 1 :131 | `DESDE FINES DE LOS AÑOS 1840, … ALGUNOS YA SE GARANTIZABAN` | «algunos» sin nombre; década en cifra con «los años» | `ANTES DE LA LEY, DESDE FINES DE LA DÉCADA DE 1840, ALGUNOS RECLAMOS YA SE GARANTIZABAN CON VALES` (5,5 s de lectura, +1 s de respiro) | C · Ca |
| 24 | 6 · campo | Baja | Pizarra ESC 1 :137 | `CONSOLIDAR: RECONOCER UN RECLAMO VIEJO Y DARLE UN VALE` | No decía lo mismo que la voz (revisar, decidir cuánto valía, pagar) | `CONSOLIDAR: REVISAR UN RECLAMO VIEJO, FIJAR SU VALOR Y PAGARLO CON UN VALE` | Cr |
| 25 | 6 · campo | Baja | ESC 2 :175, :179–180 | `RECLAMOS MAL SUSTENTADOS`, `TRASPASO`; `RECONOCIMIENTO`; `FUNCIONARIOS + INTERESES PRIVADOS`; `DESVÍAN RECURSOS, TUERCEN REGLAS` | Rótulos sin verbo ni relación (A1, A5); las cuatro fichas de manos no tenían texto | `SIN REGLA: RECLAMOS MAL SUSTENTADOS`, `SIN REGLA: VENTA O TRASPASO DEL VALE`; `APRUEBAN SUS RECLAMOS`; `FUNCIONARIOS COLUDIDOS CON INTERESES PRIVADOS`; `DESVÍAN RECURSOS Y TUERCEN LAS REGLAS`; fichas `VENDE BARATO`, `COMPRA`, `MUEVE EL EXPEDIENTE`, `APRUEBA` | C |
| 26 | 6 · campo | Baja | Acta de Novoa :214, :217, :219, :220, :222 | `32 AÑOS DE LUCRO CESANTE`; `948 500 ÷ 600 000 = 1,58 · ÷ 500 000 = 1,90`; `ELLA, PROBABLEMENTE ≈ 180 000`; `LO DENUNCIÓ: DOMINGO ELÍAS`; `EL ESTADO (EL ERARIO)` | Jerga sin presentar; cuenta en taquigrafía; doble cautela; «lo denunció» dice que Elías denunció a Novoa; «erario» no se presenta | `LO QUE DEJÓ DE GANAR EN 32 AÑOS`; `1,58 VECES 600 000` y `1,90 VECES 500 000`; `ELLA RECIBIÓ «PROBABLEMENTE» UNOS 180 000`; `LO HIZO PÚBLICO: DOMINGO ELÍAS, EN CARTAS DE 1853`; `EL ESTADO, QUE TENÍA QUE PAGAR ESOS VALES` | C |
| 27 | 6 · campo | Baja | ESC 4 :255, :257 | `PECULADO = ROBAR FONDOS PÚBLICOS A SU CARGO`; la cita con «U.» | Signo en lugar de verbo; «U.» sin presentar en una cita que no se puede tocar | `PECULADO: ROBAR LOS FONDOS PÚBLICOS QUE UNO TIENE A SU CARGO`; debajo de la carta, `U.: USTED` | C |
| 28 | 6 · campo | Baja | ESC 4 :260 | flechas `«SATÉLITE»`; `5.º MONTO MÁS GRANDE` | Comillas de cita sobre una palabra que Q no escribe así (dice «figuras satélites»); «satélite» sin presentar en la voz; el puesto sin decir de qué lista | `A SUS ÓRDENES` (Q: «bajo la influencia y el mando»), la cita completa sigue en la cartulina; `EL 5.º MONTO MÁS GRANDE DE LA CONSOLIDACIÓN` | C |
| 29 | 6 · campo | Baja | ESC 4 :261 | `LA VIUDA DEL MINISTRO PIÉROLA` | El lector no sabe de qué ministro (hay otro Piérola en la serie) | `LA VIUDA DEL MINISTRO DE HACIENDA PIÉROLA` | C |
| 30 | 6 · campo | Baja | Acta de Torrico :297 | un solo campo `CUÁNTO` de 175 caracteres | Cuatro ideas en un campo (A7) | `CUÁNTO: 23 100 PESOS EN VALES, OFICIALMENTE` y renglón `PERO: «UNA PARTICIPACIÓN MUCHO MAYOR»… Y «UN CUANTIOSO FONDO PRIVADO»` | C |
| 31 | 6 · campo | Baja | ESC 6 :329–332 | `CASI ÍNTEGRAMENTE CONCENTRADOS…` sin sujeto ni comillas; `JURÓ NO HABERSE BENEFICIADO`; `CASTILLA 1.º`; `FONDOS DESVIADOS, DIRECTOS E INDIRECTOS ÷ GASTO`; `LOS AÑOS 1990` | Cita textual sin comillas y sin sujeto; Q dice «personalmente»; «1.º» opaco; fórmula sin la palabra que se mide; década en cifra | `LOS VALES: «CASI ÍNTEGRAMENTE CONCENTRADOS…»`; `…EN PERSONA`; `PRIMER GOBIERNO DE CASTILLA`; `COSTO DE LA CORRUPCIÓN (DIRECTO E INDIRECTO) ÷ GASTO DEL ESTADO`; `LA DÉCADA DE 1990` | C · Ca |
| 32 | 6 · campo | Baja | ESC 7 :359, :363 | `«…LA INTERESADA JUSTIFICACIÓN»`; `MINISTRO PLENIPOTENCIARIO EN LONDRES` | Cita cortada antes de decir de quién; término sin presentar | `«…LA INTERESADA JUSTIFICACIÓN QUE ECHENIQUE HICIERA»`; `…: REPRESENTA AL PERÚ, CON PODER PARA NEGOCIAR` | C |
| 33 | 6 · campo | Baja | ESC 3 :218 | `PRIMERO PREMIER, LUEGO DE GUERRA` | Elisión que pide releer | `PRIMERO PREMIER, LUEGO MINISTRO DE GUERRA` | C |

**Vicio que más se repite:** el rótulo de pantalla que no se entiende solo (taquigrafía, sujeto que falta, término sin presentar):
más de la mitad de los 33. **La lección, en una línea:** un rótulo se lee sin la voz, así que tiene que ser una oración o un nombre completo, con
su sujeto y sin signos en lugar de verbos.

**Lo que se comprobó en la fuente** (transcripción de Q, 2013): pp. 168–176 enteras con las notas 107–129 (Clay; los dos vacíos de la
ley; 5 → 24 millones; la oleada de junio y octubre; Novoa, Elías, Echenique «personalmente», 948 500, Torrico «solamente podría ser
aprobado con su intervención», 180 000; las dos cartas de agosto de 1853 y la n. 112; el 16 % y el «más del 30 %»; la cínica
pretensión; «Algunos historiadores…»; *los consolidados*; Torrico premier y luego Guerra, «cuantioso fondo privado», n. 120; La Fuente
«nuestro viejo conocido», «participación probada», n. 121 con las dos cartas; satélites y n. 122 con los montos de Coz, Saco y Rivas;
Tristán, 124 000; la viuda de Piérola; Echenique, 13 800 y «se sospechaba», n. 126; Torrico y su «mal habida» fortuna, p. 176); p. 153
(La Fuente, abril de 1831, «conspiración y peculado»: **cierra el pendiente n.º 6 del autor**); p. 179 y n. 139 (Mendiburu, Murrieta,
10 de septiembre de 1852); cuadro A.7, p. 551 (Echenique 65 % y 5,0 %; primer Castilla 41 %); y la ficha de las pp. 38, 40 y 536–537
(definición, «como usualmente se asume», el aceite y la grava). **Recalculado:** 24 ÷ 5 = 4,8; 948 500 ÷ 600 000 = 1,58 y ÷ 500 000 =
1,90; 180 000 × 143 = 25,7 millones; 948 500 × 143 = 135,6 millones; 5 000 000 × 143 = 715 millones; 24 000 000 × 143 = 3432 millones
(≈ 3400).

**De memoria, por confirmar:** que el monto de Torrico «mucho mayor» justifique el nivel 3 es criterio, no dato; Chincha «frente a
Pisco» (V, p. 18, da «a unos 20 km de la costa» y «a menos de 200 km del Callao», no Pisco); la definición de *peculado* contra el DLE.

**Reglas que faltan en el validador:** comillas de cita en rótulos de flecha (`«…»` en `texto` de `reparto.json`) sin cotejo textual;
rótulos con `=`, `+` o `→` como verbo.

**Doy fe** del texto de voz y de pantalla de `guion-v3.md`: quedan 0 altas y 0 medias. Los `[VERIFICAR]` de §8 siguen bloqueando el
render final, no el guion. Falta el visto bueno de Gerson y el lector en frío (la prueba de dos personas de la auditoría).

## 4. Cambios en las indicaciones de imagen que no son de texto

- **Medallón de Quiroz** clavado arriba del corcho desde la ESC 1, apartado del tablero de los investigados (el corcho es para
  investigados y corruptos, §1: Quiroz no es una pieza del expediente, es quien lo arma). `001-el-hombre/fuentes.md`, línea 131: es
  una ilustración basada en una foto, no una fotografía; si se quiere decirlo en pantalla, va `ILUSTRACIÓN` chico (decide Gerson).
- **La Fuente:** la foto es `medallon-la-fuente.png` (Courret, vejez), que `fuentes.md` («Rostros del expediente») ya da por buena
  para 1852; sale el `[VERIFICAR]` sobre Drexel.
- **Corcho de la sección II** (ESC 4, cierre): las cinco cadenas de la escena se ven juntas por primera vez; su tamaño distinto dice
  quién cobró más sin poner cifras nuevas.
- **Sonido de la exageración de Torrico:** un golpe por cada par de lentes y la cadena con el segundo.

## 5. Duración

Misma cuenta que `revision_manuscrito_v3.md` §8 (3,06 palabras por segundo al hablar; pausas × 0,947; 0,6 s por escena):

| ESC | Palabras (antes → ahora) | Pausas escritas | Voz estimada |
|---|---:|---:|---:|
| 0 | 78 → 78 | 6,0 s | 32 s |
| 1 | 412 → 433 | 21,8 s | 2 min 43 s |
| 2 | 218 → 218 | 11,5 s | 1 min 23 s |
| 3 | 297 → 311 | 17,6 s | 1 min 59 s |
| 4 | 266 → 271 | 15,6 s | 1 min 44 s |
| 5 | 219 → 232 | 13,7 s | 1 min 29 s |
| 6 | 190 → 190 | 11,6 s | 1 min 14 s |
| 7 | 155 → 154 | 8,7 s | 59 s |
| **Total** | **1835 → 1887** | **106,5 s** | **≈ 12 min 3 s** |

Con ≈ 39 s de respiros de montaje (uno más por la ficha del «desde cuándo», que creció) y la tarjeta: **≈ 12 min 40 s**. Lo que
sumó: el toque de Midas con su antecedente (+13), Elías y sus dos cartas (+10), la respuesta de la ESC 5 que ahora responde (+6),
Castilla partido en dos (+2), «Alfonso» y «el historiador» (+4), «le dijo en persona a Elías» (+5), La Fuente (+5). Para los
scripts (contadas con la misma partición de `narracion_construir.py`): `EMOCION` pasa a s01 27 · s03 22 · s05 15 (las demás igual):
la ESC 1 ganó una frase (Castilla en dos), la ESC 3 otra («El caso lo enfrentó…» se separó) y la ESC 5 otra (la respuesta en dos).
`CORTES` no cambia: los cambios de la ESC 3 van después del silencio, que sigue en la misma frase («Por novecientos cuarenta y ocho mil
quinientos pesos en vales», índice 11).

## 6. Altas para `fuentes.md`

No se editó `fuentes.md`. Para quien lo edite, además de lo que ya lista `revision_manuscrito_v3.md` §7 (que sigue pendiente entero):

1. **Q, p. 171, «Echenique personalmente le comunicó a Elías»**: respalda «le dijo en persona a Elías» (ESC 3) y el acta de Echenique.
2. **Q, p. 171, «Este flagrante conflicto… llevó a Elías a denunciar la naturaleza corrupta del proceso de consolidación en dos cartas
   dirigidas a Echenique y publicadas en un periódico local en agosto de 1853»**, y n. 112 (la segunda carta, del 16 de agosto, es la
   fuente del caso): respalda «Elías denunció la consolidación en dos cartas…, y ahí contó este caso».
3. **Q, fig. 3 (pie):** «Ministro Juan Crisóstomo Torrico, 1851-1854»: los años del acta de Torrico.
4. **Q, p. 174 y n. 121 (La Fuente, «participación probada en lo cobrado ilícitamente»), n. 122 (Coz 731 200, puesto 5; Saco 78 800,
   puesto 50; Rivas 77 500, puesto 53), p. 175 (Tristán, 124 000), p. 176 («mal habidas fortunas» de Cotes y Torrico) y n. 126
   (Echenique 13 800; «se sospechaba» hasta dos millones):** respaldo de la exageración por niveles (D5). Registrar también la regla:
   el nivel lo da el monto en vales y la responsabilidad la da la página; la sospecha no sube de nivel.
5. **Q, p. 153:** La Fuente obligado a dejar la vicepresidencia «en abril de 1831, acusándolo de conspiración y peculado»: cotejado en
   la transcripción el 1 de diciembre de 2026 (cierra el n.º 6 de `revision_manuscrito_v3.md` §10).
6. **Q, cuadro A.7, p. 551:** Castilla 1.º 41 % y 4,1 %; Echenique 65 % y 5,0 % del PBI: respalda los dos renglones nuevos de la barra.
7. **Medallón de Quiroz en el Ep. 3:** reutiliza `public/videos/001-el-hombre/imagenes/higgsfield/medallon-quiroz-b.png`; origen,
   decisión de Gerson y riesgo en `001-el-hombre/fuentes.md`, línea 131. Fechas 1956–2013: Prólogo, p. 15 (`001-el-hombre/fuentes.md`,
   línea 28).
8. **`RECREACIÓN`** (§14): anotar que el vale, los vales con nombres, el folio de Novoa, el recorte de 1853, las cartas de La Fuente y la
   página de la *Vindicación* son ilustración generada con texto real encima y llevan ese rótulo en pantalla.
9. **Cadenas y lentes**: los de la muestra 18 (`Pegado`); los tamaños nuevos (cadena fina, mediana y gruesa; segundo par de lentes),
   cuando se hagan, con su origen.

## 7. Cambios para `reparto.json`

No se editó. Se suman a los de `revision_manuscrito_v3.md` §11 (flujo del gancho, denuncia de Elías a Torrico en el Ep. 3, papel de
Novoa), que siguen pendientes, con estos ajustes:

| Dónde | Cambio |
|---|---|
| `convenciones` | Sumar el estado del acta por episodio: `"acta": ["cerrada", "continua"]`, con la nota «`continua` = el acta no se completa en el episodio y lleva el sello `CONTINÚA` (§14, D3–D4); no es un valor de `que_le_paso`». |
| `novoa`, `torrico`, `echenique` | Sumar `"actas": {"ep3": "continua"}`. `que_le_paso` no cambia (Novoa `sin_dato`, Torrico `ascendido`, Echenique `impune`: son el cierre de su hilo, que llega en el Ep. 4 o después). |
| `torrico`, `coz` | Sumar `"exageracion": {"ep3": 3, "base": "…"}` con la página de §2 (tabla de niveles). |
| `tristan`, `la_fuente` | `"exageracion": {"ep3": 2, …}`. |
| `saco`, `rivas`, `echenique` | `"exageracion": {"ep3": 1, …}`; en Echenique, la nota «los dos millones son sospecha (n. 126): no suben el nivel». |
| `torrico.cargos[0].anos` | `1852` → `1851–1854` (pie de la fig. 3). |
| relación `echenique → novoa` (castigo) | `texto`: `«FUERA DE PLAZO»` → `FUERA DE PLAZO` (no es cita textual). |
| relación `echenique → torrico` (cargo) | `texto`: `MINISTRO DE GUERRA` → `MINISTRO` (ya pedido en el v3; se confirma). |
| relaciones `funcionarios → especuladores` (favor) | `texto`: `RECONOCIMIENTO` → `APRUEBAN SUS RECLAMOS`. |
| relaciones `torrico → coz`, `torrico → rivas`, `torrico → saco` | `texto`: `«SATÉLITE»` → `A SUS ÓRDENES` (Q, p. 175: «bajo la influencia y el mando»). |
| relación `estado → torrico` (23 100) | `escena`: `ESC 4` → `ESC 5`. |
| relación `estado → echenique` (13 800) | `escena`: `ESC 4` → `ESC 6`. |
| `tristan.imagen` | Ya dice medallón: confirmar que ningún guion lo dibuja como silueta. |

## 8. `[VERIFICAR]` que quedan

**Tocan la voz** (bloquean el render final, no el guion):
1. Los trabajadores (ESC 1): la frase se queda por decisión de Gerson (D6); falta cotejar «presos» e «inmigrantes chinos sometidos a
   trabajo forzoso» con B, prólogo de 1984, pp. 10–11.
2. Chincha «frente a Pisco» (ESC 1, voz y ficha): V, p. 18, dice «a unos 20 km de la costa»; falta una fuente que diga Pisco.
3. Si el cuadro A.7 incluye la inversión perdida (ESC 6, «suma también la inversión que no llegó» y el segundo renglón de la nota).
4. *Peculado* definido con palabras nuestras (ESC 4), contra el DLE.
5. «Completó U. la obra…» (n. 121, carta del 3 de junio): la voz no lo afirma (heredado).
6. Si el 6 % de los vales es anual (Q, p. 180); en pantalla dice solo «6 %» (heredado).
7. «Quiroz estudió la documentación oficial» (ESC 5): Q, p. 172, dice «El estudio independiente de la documentación oficial…» sin
   nombrar al autor; la n. 116 remite a su libro de 1987. Es **[INF]** razonable; se cierra si la p. 172 o *La deuda defraudada*
   confirman que el estudio es suyo.

**Tocan solo la pantalla o los recursos:**
8. La licencia del retrato de Mendiburu fuera de EE. UU. y su edad en la foto.
9. La etiqueta de EE. UU. del retrato de Elías y la procedencia del de Tristán en Commons.
10. Las condiciones de la BNP si se pide el grabado en alta resolución.
11. Los términos de uso de lo generado (ChatGPT, Higgsfield) y el muelle de Chincha.
12. Si la Junta de Examen Fiscal revisó el expediente de Novoa (no cambia el sello `CONTINÚA`).
13. El crédito del fotógrafo de la foto de origen del medallón de Quiroz (`001-el-hombre/fuentes.md`, línea 131).

**Cerrados en esta pasada:** «Ramón Castilla dio una ley» (sale de la voz); La Fuente en 1831 (p. 153, cotejado); el retrato de La
Fuente (`medallon-la-fuente.png`); el sello de Novoa (decidido por D3: `CONTINÚA`); la frase de los trabajadores como decisión (D6).

## 9. Lo que falta fuera del texto y para Gerson

- **Código** (no se tocó): `Acta.tsx` necesita el sello `CONTINÚA` como estado propio, distinto de `SIN PENA REGISTRADA` y de
  `IMPUNE` (hoy `selloDe()` siempre pone uno de los de cierre); `Pegado` necesita tres tamaños de cadena y un segundo par de lentes.
  El campo `LO HIZO PÚBLICO` del acta de Novoa puede chocar con una etiqueta fija «Lo denunció» del componente: si es fija, vale
  `LO DENUNCIÓ: DOMINGO ELÍAS, EL CASO, EN 1853`.
- **`escenas.json` y scripts:** apuntar a `guion-v3.md`, actualizar `EMOCION` (§5) y la pregunta central del gancho.
- **Choque con `CLAUDE.md` §4 (principio 10, «exageración reservada para el dato fuerte»):** D5 pone exageración a siete personas.
  Manda D5 (Gerson); se declara como decisión en `escenas.json` si el validador lo pide.
- **Para decidir:** (1) el umbral de «robaron mucho» (¿entran Rivas, Saco y Echenique en el nivel 1?); (2) Torrico en el nivel 3 por
  responsabilidad aunque su monto oficial sea bajo; (3) la pregunta del gancho nueva, que también cambia el finalista A de títulos de la
  auditoría («Cómo se infló la deuda justo cuando había con qué pagarla»); (4) ≈ 12:40 en vez de ≈ 12:20.

## Decisiones cerradas (2026-12-01)

Gerson cerró el mismo día lo que §9 dejaba para decidir («sigue tus recomendaciones», `../DIRECCION_EXPEDIENTE.md` §15):

| Decisión | Qué quedó |
|---|---|
| **La pregunta del gancho** | Se queda: «¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla?» |
| **Torrico** | **Nivel 2**, no 3: la talla sigue al monto que da la fuente, y su monto oficial es bajo (23 100 en vales) aunque Quiroz diga que su participación fue «mucho mayor» (n. 120; p. 174). Cadena mediana y un par de lentes, como Tristán y La Fuente; el nivel 3 queda solo para Coz. Aplicado en `guion-v3.md` (bloque del corcho, ESC 5 y su sonido) |
| **El umbral de «robaron mucho»** | Sigue la recomendación de esta pasada: el nivel 1 (Saco, Rivas, Echenique) se queda |
| **La sorpresa del gato** | Fondo ocre (ESC 6), en toda la serie |
| **Duración** | ≈ 12:40 queda dentro del máximo de unos 20 min (§14) |

**Integrado el mismo día** (no lo hizo esta pasada): las altas de §6 y de `revision_manuscrito_v3.md` §7 en `fuentes.md`
(sección «Guion v3, pasada de fe y decisiones cerradas», el `[VERIFICAR]` de Torrico cerrado y las conversiones de 5 y 24
millones), y los cambios de §7 y de `revision_manuscrito_v3.md` §11 en el reparto (versión 2): las actas de Novoa, Torrico y
Echenique con `actas: {"ep3": "continua"}`, las exageraciones por nivel, los años de Torrico (1851–1854), los rótulos
`FUERA DE PLAZO`, `MINISTRO`, `APRUEBAN SUS RECLAMOS` y `A SUS ÓRDENES`, las escenas de las flechas de Torrico y Echenique, la
flecha de flujo del gancho (`PLATA PARA LA DEUDA`) y la de Elías a Torrico en el Ep. 3 (`CUENTA EL CASO, 1853`). El papel de
Novoa sigue sin decidir. La voz entera se regenera: `../expediente/TOMAS_A_REGRABAR.md`.
