# Tomas de voz que hay que regenerar

Lista del 1 de diciembre de 2026, después de las decisiones cerradas por Gerson (`../DIRECCION_EXPEDIENTE.md` §15, «sigue tus
recomendaciones») y de las pasadas de fe de los cuatro manuscritos. **No se generó ninguna toma**: esto dice qué hay que generar
y con qué texto. Cada toma es una escena entera en una sola pasada, con la voz «Joder Jolines» de ElevenLabs (CLAUDE §1.1·1);
el texto que manda es el bloque **VO** de cada escena en el guion vigente, que aquí se copia o se resume. Después de cada toma
hay que regenerar `tiempos.json` (o `narracion_tiempos.json`) de esa escena y reconstruir el animatic.

| Episodio | Guion vigente | Tomas que se regeneran | Las demás |
|---|---|---|---|
| Ep. 1 · La plata y el mercurio | `../005-la-plata-y-el-mercurio/guion-v3.md` | **s00, s05 y s08** | se conservan los MP3 del A2 |
| Ep. 2 · Saqueo patriota | `../002-saqueo-patriota/guion-v4.md` | **s09, toma 0** | se conservan; s00 a s08 se reconstruyen con las pausas del v4 |
| Ep. 3 · La deuda defraudada | `../003-la-deuda-defraudada/guion-v3.md` | **la voz entera, s00 a s07** | la voz que existe es la del v2 |
| Ep. 4 · El lavado | `../004-el-lavado/guion-v2.md` | **la voz entera, s00 a s08** | no tiene voz |

## Ep. 1 · La plata y el mercurio

`narracion_construir.py` tiene que leer `guion-v3.md`. `EMOCION`: `"s00": _escena(12, S, {3: Q})` y
`"s08": _escena(17, S, {13: Q, 16: Q})`; s05 conserva sus 11 frases. Hay que comprobar antes si el motor puede meter los
respiros de montaje de las escenas que no se regraban sin partir sus tomas (`revision_manuscrito_v3.md`, «La voz: qué se
regraba»).

### s00 · El gancho (B1, aprobada: el giro y la pregunta al principio)

Doce frases, unas 165 palabras, unos 62 s (A2: 52,5 s). Cambian 1, 2, 3 y 7; la 4 cambia de lugar; 5, 11 y 12 son nuevas.

> Huancavelica, mil setecientos cincuenta y ocho. [PAUSA 0,6s] Antonio de Ulloa llega a gobernar este pueblo y su mina, e
> intenta limpiarla. [PAUSA 0,6s] En menos de seis años, el acusado es él. [PAUSA 1,2s]
>
> Si los que debían corregir el abuso eran los mismos que abusaban, ¿quién podía pararlo? [PAUSA 1,5s]
>
> Ulloa era marino y hombre de ciencia, y la mina era la única fuente importante de mercurio en América. [PAUSA 0,6s] A ese
> metal también se le llamaba azogue, y era fundamental para refinar la plata. [PAUSA 1,2s]
>
> Hasta que llegó Ulloa, mandaba un gobernador interino, es decir, provisional, y ese interino tenía que entregarle las
> cuentas. No se las entregó: ni las del tesoro, ni las de los mineros, ni las del mercurio. [PAUSA 1s]
>
> Según Ulloa, el interino había ganado por medios ilícitos más de treinta mil pesos al año. [PAUSA 0,8s] Un trabajador libre
> de la mina recibía unos doscientos. [PAUSA 1,5s]
>
> Para responder esa pregunta, aquí se abre un expediente. [PAUSA 0,5s] De cada persona de esta historia vamos a anotar qué
> hizo, a quién perjudicó y qué le pasó. [PAUSA 1,5s]

La frase 11 es la del Escribano (M20 de `revision_manuscrito_v3_fe.md`), que entra al aprobarse B1.

### s05 · La mina del rey (dos frases del Escribano)

Once frases, unas 177 palabras, unos 64 s. Se regenera la toma entera; solo cambian dos frases:

| # | Antes (A2) | Ahora |
|---|---|---|
| 3 | «…de la Corona: solo él podía comprarlo y repartirlo.» | «El mercurio era un monopolio de la Corona: solo el rey podía comprarlo y repartirlo.» |
| 6 | «Al fundir el metal en barras selladas…» | «Al fundir la plata en barras selladas, se le pagaba al rey la quinta parte: el quinto real.» |

### s08 · Residencias que no castigaban (B2 y B3, aprobadas)

Diecisiete frases, unas 261 palabras, unos 98,5 s (A2: 51,5 s). Entran Amat con la voz de Quiroz (frases 5 a 9), el derrumbe
de 1786 y el viejo minero (13 y 14) y el nombre completo de Quiroz (17).

> Pero a los que abusaban casi nunca los castigaron. [PAUSA 0,4s] Quiroz llama a los juicios de residencia mecanismos «de
> prominente ineficacia». [PAUSA 0,4s] Escribe que «la mayoría de las veces, los residenciados eran absueltos o reprendidos
> levemente». [PAUSA 1,2s]
>
> Algunos virreyes perdieron el cargo, pero el libro no registra que alguno recibiera en su residencia una pena por
> corrupción. [PAUSA 0,8s]
>
> Según Quiroz, Amat, el que acusó a Ulloa, se vio envuelto en múltiples corruptelas. [PAUSA 0,5s] Los cargos contra él iban
> del fraude de alto vuelo a la apropiación de joyas y propiedades. [PAUSA 0,6s] Antes de irse, a Amat también le exigieron
> fiadores, por cien mil pesos, para responder a los juicios. [PAUSA 0,5s] Nobles y mercaderes de Lima lo demandaron por más de
> setecientos cincuenta mil. [PAUSA 0,6s] El juicio de residencia de Amat es uno de los más largos que se guardan en los
> archivos, y el libro no dice cómo terminó. [PAUSA 1,5s]
>
> Quiroz advierte que el historiador no es un juez: que no haya sentencias no quiere decir que no haya habido corrupción.
> [PAUSA 1,2s]
>
> Los castigos claros que cuenta el libro cayeron sobre funcionarios medianos, o sobre los que denunciaban. [PAUSA 0,6s] En
> Huancavelica, por ejemplo, un intendente metió presos a tres empleados y les confiscó sus bienes. [PAUSA 1,2s]
>
> En mil setecientos ochenta y seis, una parte de la mina de Huancavelica se vino abajo. [PAUSA 0,5s] Un viejo minero declaró
> después que, desde que Ulloa la entregó, todos aseguraban que se iba a caer. [PAUSA 1,5s]
>
> Entonces, ¿quién podía pararlo? [PAUSA 0,5s] Ulloa perdió, Túpac Amaru fue ejecutado y los reformadores fueron relevados.
> [PAUSA 0,5s] Alfonso Quiroz lo dice así: «A pesar de serios intentos por efectuar reformas, la corrupción profundamente
> arraigada venció». [PAUSA 2,5s]

## Ep. 2 · Saqueo patriota

### s09, toma 0 · La cuenta y los sellos

Es la toma que el v4 ya mandaba regenerar (frases 0 a 24); la toma 1 («Próximo episodio: La deuda defraudada.») se conserva.
`narracion_construir.py`: s09 con 26 frases, `EMOCION["s09"] = _escena(26, S, {24: Q, 25: B})` y `CORTES["s09"] = {"24": 5.0}`.
Cambian, además de cinco pausas:

| # | Frase nueva o cambiada | Por qué |
|---|---|---|
| 8 | «Falta la cuenta que sacó Alfonso Quiroz: lo que costó la corrupción, comparado con lo que gastaba el Estado.» | nombre completo de Quiroz (§14); no se agrega en s01 (§15) |
| 13 | «Contra Kinder, los diplomáticos peruanos vieron un solo remedio: un juicio **en Inglaterra**.» | nueva del v4; «en Inglaterra», C4 (§15): la carta dice «en este país», escrita desde Londres |
| 14 | «Lo llamaron un mal mayor, porque allí los pleitos eran lentos y muy caros.» | nueva del v4 |
| 15 | «Los contratos de los comisionados se criticaron después, por la sospecha de que ellos mismos se habían beneficiado con el canje.» | nueva del v4, con la redacción de la fe; ancla del sello de los comisionados: «con el canje» |

## Ep. 3 · La deuda defraudada

**La voz entera** (s00 a s07): la que existe (`narracion_tiempos.json`) es la del guion v2, y el v3 cambió la voz de casi todas
las escenas (la paradoja que abre la ESC 1, la pregunta del gancho en pasado, Elías y sus dos cartas, Castilla partido en dos,
Alfonso Quiroz con su nombre, la respuesta de la ESC 5). Unas 1890 palabras, ≈ 12 min 3 s de voz con sus pausas (≈ 12:40 con
los respiros de montaje). `narracion_construir.py` y `animatic_construir.py` tienen que leer `guion-v3.md`, con `EMOCION`
s01 27 · s03 22 · s05 15 (las demás como en el v3, `revision_manuscrito_v3_fe.md` §5). `CORTES` no cambia.

| Toma | Escena | Palabras (aprox.) |
|---|---|---:|
| s00 | El gancho («¿Cómo se infló la deuda justo cuando, por fin, había con qué pagarla?») | 78 |
| s01 | Papeles que no valían nada | 437 |
| s02 | La ley de los dos huecos | 218 |
| s03 | El expediente de Novoa (con el silencio de la serie) | 311 |
| s04 | «Me los firmara de preferencia» | 271 |
| s05 | Contra el reloj: de cinco a veinticuatro millones | 232 |
| s06 | Miles de familias | 190 |
| s07 | Quién lo contó, y lo que sigue | 154 |

Las decisiones de §15 sobre el Ep. 3 (Torrico en el nivel 2, la sorpresa del gato en ocre) no tocan la voz.

## Ep. 4 · El lavado

**La voz entera** (s00 a s08): el episodio no tiene voz grabada. Unas 1876 palabras, ≈ 12 min 33 s con los respiros de montaje
(velocidad inferida del Ep. 3). Antes de generar: un `narracion_construir.py` para el episodio que lea `guion-v2.md`, y probar
cómo dice ElevenLabs «Joseph» (que no suene a «Yósef»).

| Toma | Escena | Palabras (aprox.) |
|---|---|---:|
| s00 | El gancho | 95 |
| s01 | Lo que había en el corcho | 235 |
| s02 | El lavado | 265 |
| s03 | La denuncia | 260 |
| s04 | El que denunció, cobra | 212 |
| s05 | La junta y la tabla rasa | 308 |
| s06 | Los que volvieron | 160 |
| s07 | Dos actas | 160 |
| s08 | Los papeles y el viejo consolidado | 181 |

La frase de s05 que cambió con §15: «La encabezaban tres tenedores, y el primero de la lista era Hegan, **probablemente el mismo
del primer cambio**.» (antes: «…era Hegan, el del primer cambio»). La voz no repite «Joseph»: la cartulina, que brilla con
«Hegan», ya lo dice, y al oído «José» de la lista y «Joseph» sonarían a dos personas.

Las palabras de las tablas se contaron con un script sobre el bloque **VO** de cada escena, sin las marcas de pausa; son
aproximadas.
