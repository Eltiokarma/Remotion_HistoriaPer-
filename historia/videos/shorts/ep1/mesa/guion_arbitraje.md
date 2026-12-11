# Mesa de guiones · shorts del Ep. 1 · arbitraje

**Árbitro**, 2026-12-11. Entrada: los once guiones v1 (`guiones/S01.md…S11.md`), las seis rondas 1 (`guion_r1_*.md`) y sus rondas 2 (`guion_r2_*.md`).
Salida: los guiones aprobados en `guiones/v2/` (los v1 se quedan como estaban) y este archivo.
Orden de autoridad: `historia/CLAUDE.md` › `direccion_v2.md` › los guiones. Si dos sillas chocan, gana el rigor (cita textual con página y cifra del libro), después la emoción, la historia, el ritmo y el ojo.
Restricción del encargo: **no se genera audio nuevo**. Toda la voz sale del banco de tomas del Ep. 1 (`banco_tomas.json`); las duraciones de voz son sumas de `hasta − desde` del banco (script propio, no a ojo).

## 1. Lo que se verificó en el libro

Todo en `bibliografia/quiroz-2013-texto` (y su `Cuadros_estadisticos.md`), con la página del libro:

| Dato | Lo que dice el libro | Consecuencia |
|---|---|---|
| S4 · la cuarta parte | p. 94: «una tajada del 25 por ciento de la introducción ilegal proveniente de tres barcos franceses por un valor aproximado de tres millones de pesos»; «Fuertemente endeudado…» con su «tal vez» | Rótulo `la cuarta parte · Quiroz, p. 94`; fuera `≈ 750 000` |
| S4 · cien millones | p. 95: el fiscal habla de «cerca de 100 millones de pesos en plata» en diez años, y de «burdel» | Los 3 M (un negocio del virrey) y los 100 M (toda la plata llevada por los franceses) **no son la misma cosa**: fuera `≈ 33 veces` |
| S4 · `f18` | Cuadro 1.1 (p. 124), Castelldosrius: premio 0,4 · otras irregularidades de oficiales 1,0 · total 2,3 (millones de pesos al año) | Dos barras de tinta respaldan «Lo grueso se sacaba más abajo» |
| S10 · las cifras | Cuadro 1.2 (p. 125), 1750-59: 4,8 · 48 · 3,4 · 2,0 · 59 % · 4 %. La columna IV es «Costo estimado de corrupción»; la VI es IV/II | **Resuelto el [VERIFICAR] de «4 de 100»:** es una equivalencia, no una parte. La fila aparte se queda |
| S8 · la carta | p. 90: «una última y cáustica carta a Amat enumerando los delitos…»; su reemplazo por Carlos Beranger; Alasta, «partidario y fiador» | Cita textual en pantalla en lugar de tachar «denuncia» |
| S1 · Vega | p. 85: «más de 30.000 pesos», «unos 200 pesos anuales», «regalos en la forma de barras de plata por el día de su santo», «costumbre de cohecho y soborno»; libros de «tesorería, gremio de mineros y azogue» | `más de × 150 · cuenta nuestra`; `regalo · según Ulloa`; rótulos tesoro/mineros/mercurio |
| S3 · Cañete | p. 71, n. 25: un «comerciante» pagó 250 000 | `comerciante`, no «criollo» |
| S2 · la cita del Consejo | p. 72: «Empieza el abuso del Perú desde aquellos que debieran corregirlo» | Textual, en cuatro líneas por sentido |
| S2 · el diccionario | p. 76: «mala costumbre, o abuso, introducido contra la ley que no debe alterarse» | La cita corta lleva «…» |
| S10 · la advertencia | p. 43: la cita sobre «sentencias condenatorias» | Se queda en la placa |
| S6 · el quinto | p. 92: el quinto real, 20 %, «al momento de fundirla». **La décima no está en el libro** | `(ya era la décima · fuente externa)` [EXT: Brown; Barragán 2016] |
| S6 · la alcabala | p. 122 | Rótulo `y la alcabala` (decide Gerson, §6) |
| S9 · la cita | p. 117: «la misma autoridad des-pótica que los corregidores» (partida a fin de renglón) | Textual: «despótica» |
| S11 · Pezuela | p. 121, n. 150: carta de Manuel González, Lima, 12-XII-1818, «300 mil pesos»; «Por sus claras falencias, defectos militares y venalidad»; «quizás fuera el primer golpe militar moderno en el Perú» (la cautela se conserva) | `según una carta de 1818` junto a la cifra |
| S9 · Escobedo | p. 116: «llamado a Madrid» en 1787 | `1787: Escobedo, su sucesor, a Madrid` |
| S8 · la residencia de Amat | p. 106: «uno de los más largos y complicados»; n. 108: las «121 piezas» son un conteo de archivo | Fuera «121 piezas» |
| S8 · Alasta | p. 108: los fiadores, 100 000 pesos | Sin cambio |
| S9 · Guamán Poma | «hacia 1615» | El año queda solo como marca del riel «◂ 1615» |

## 2. Decisiones, cambio por cambio

**Cuenta: 76 decisiones. 46 aceptadas, 24 ajustadas y 6 rechazadas.** En la columna Decisión, cada código lleva delante una letra: **A** (aceptado), **J** (ajustado) o **R** (rechazado).

### Dirección (DIR)

| Cambio | Decisión | Cómo / por qué |
|---|---|---|
| DIR-1a · S1 «× 150» → «más de» | A | `más de × 150 · cuenta nuestra`, entra con `f9` (no desde el cuadro 0) |
| DIR-1b · S1 regalo de barras | A | `regalo · según Ulloa` |
| DIR-2 · S2 cita del diccionario cortada | A | «…» dentro de las comillas |
| DIR-3a · S3 «criollo» de Ulloa y Juan | A | `criollo: nacido en América · según Ulloa y Juan` |
| DIR-3b · S3 quitar `f11` («Entonces…») | R | CLAUDE §8 pide el «entonces» de cierre; Dirección lo retiró en R2 |
| DIR-4 · S4 los cien millones sin aviso | J | `según el fiscal` + las barras del cuadro 1.1 en `f17–f18`; ninguna cuenta nuestra entre las dos cifras |
| DIR-5a · S5 negación universal | A | `el libro no registra ninguna` (como la voz) |
| DIR-5b · S5 quitar `s04·f12` | R | Es el «entonces» del short (CLAUDE §8) |
| DIR-6 · S6 la décima | J | `(ya era la décima · fuente externa)`, 32 px; `QUINTO REAL` sin paréntesis |
| DIR-7a · S8 «acusado» en rojo | A | En tinta |
| DIR-7b · S8 «denuncia» tachada | J | No se escribe ni se tacha nada: «reproche» + `«una última y cáustica carta» · Quiroz, p. 90` |
| DIR-7c · S8 sacar `s06·f5` | R | Retirado en R2; es la bisagra con S7 |
| DIR-8 · S9 sucesor sin nombre | J | `1787: Escobedo, su sucesor, a Madrid`, solo texto, sin silueta |
| DIR-9 · S10 «lo desviado» | J | El nombre del libro una vez, bajo la cifra: `costo estimado de corrupción (lo desviado)`; el resto, el término de la voz |
| DIR-10 · Serie, mapa de silencios | J | Cuatro silencios plenos (S1, S5, S7, S9); los otros siete, suspensión + pausa de voz (§3) |

### Texto (TEXTO)

| Cambio | Decisión | Cómo / por qué |
|---|---|---|
| TEXTO-1 · S1 «× 150» sin dueño | J | Fuera del cuadro 0 (allí, la rejilla de 150 discos sin numeral); el numeral entra con `f9` |
| TEXTO-2 · S1 agregar `s00·f12` | A | Abre los tres campos del acta |
| TEXTO-3 · S2 título falso | A | «La línea de 1749»; ficha `ULLOA Y JUAN · 1735-1749` |
| TEXTO-4 · S2 agregar `s01·f15` | A | Nueva fila 21; S2 = 79,7 s |
| TEXTO-5 · conector huérfano (S3, S6, S7) | J | S3 y S6 abren en `f1`; en S7, el recorte de «Por eso,» se decide a oído |
| TEXTO-6a · S4 cuadro 0 | J | Pregunta: «¿Qué parte cobraba un virrey que no pagó su cargo?» (la «cuánto» pedía la cifra que llega después) |
| TEXTO-6b · S4 la cifra con `f10` | A | Después del barco |
| TEXTO-6c · S4 agregar `s03·f18` | J | Con las dos barras de tinta del cuadro 1.1 (Q p. 124), sin círculo rojo |
| TEXTO-7 · S5 mita / ninguno | J | Se queda «mitayos» y se suma la glosa `mita: trabajo forzado en las minas`; la respuesta escrita lleva «según Ulloa y Juan» |
| TEXTO-8 · S6 «quintar» sin escribir | A | `quintar`, 36 px, x 510 |
| TEXTO-9 · S8 Beranger y 121 piezas | A | Fuera los dos; `Amat al Consejo, 1765` |
| TEXTO-10 · S9 Guamán Poma | J | `Guamán Poma, cronista indígena`, sin «hacia 1615» (queda en el riel) |
| TEXTO-11 · S10 `gasto: ≈ 3,4 M` | A | Cuadro 1.2 |
| TEXTO-12 · S11 cuadro 0 | J | Acta de Pezuela + «¿Qué le dejó la colonia a la república?» (sin cifra) |

### Plataforma (PLAT) y títulos

| Cambio | Decisión | Cómo / por qué |
|---|---|---|
| PLAT-1 · S1 pregunta escrita | J | La de PLAT daba el giro («Terminó acusado»), así que se usa una pregunta sin cifra ni giro: «¿Quién ganaba tanto / más que un minero?» |
| PLAT-2 · S2 pregunta sobre la faja | A | «¿Qué dice la línea tapada?», 40 px |
| PLAT-3 · S3 abre en `f1` | A | — |
| PLAT-4 · S4 pregunta | J | Ver TEXTO-6a |
| PLAT-5 · S9 pregunta | J | «¿Se podía reformar el cobro a los indios?» («el abuso» es genérico, CLAUDE §7) |
| PLAT-6 · S11 abre con el acta | A | Así S10 y S11 no abren igual |
| PLAT-7 · S10 quitar `s08·f9` | R | Retirado en R2; la frase es el planteo del párrafo y se mide primero su arranque |
| PLAT-8 · S6 vigilar la duración | A | 103,7 s, con la décima |
| PLAT-9 · Miniatura = cuadro 0 → 40 | A | Es de publicación, no de guion |
| PLAT-10 · Primera línea de la descripción = la pregunta | A | Ídem |
| Títulos de YouTube | J | Los de PLAT §4, salvo donde contradicen el v2: S2 «La línea de 1749: el informe secreto sobre el abuso en el Perú»; S4 «El virrey que no pagó su cargo y aun así cobró» (el contrabando es «tal vez» en el libro); S9 «Túpac Amaru II y la reforma que no cambió el cobro». Cada v2 trae el suyo |

### Sonido (SONIDO)

| Cambio | Decisión | Cómo / por qué |
|---|---|---|
| SONIDO-1 · Presupuesto de pistas | A | Tabla de §3; S5 pasa a `golpe`, S7 a `rebelion`, S6 a `ep2-recorrido` |
| SONIDO-2 · Corte por envolvente | A | Cabezas medidas (40–65 ms) |
| SONIDO-3 · Cada frase a −16 LUFS | A | — |
| SONIDO-4 · Tono de sala | A | −42 LUFS, de punta a punta |
| SONIDO-5 · Unidad de medida de ambientes y efectos | J | Los niveles de CLAUDE §6 se quedan (ambiente −30 LUFS, −8 dB con voz); los contactos se miden por pico, como propone Sonido |
| SONIDO-6 · Tres silencios fuertes | J | Cuatro: S1, S5, S7 y S9 (los negros de S7 y S9 y los dos golpes más tempranos) |
| SONIDO-7 · S10 no repetir la entrada | J | La pista desde 0,0 s, alargada repitiendo compases [a oído] |
| SONIDO-8 · S6 seis efectos | A | Sale el siseo: 5 |
| SONIDO-9 · S2 el pico bajo la cita | A | La cama a −26 dB bajo la cita; el pulso de 102,26 cae en el aire de antes |

### Enseñar (ENSENAR)

| Cambio | Decisión | Cómo / por qué |
|---|---|---|
| ENSENAR-1 · Un solo recuento + tope de ráfaga | A | El criterio del §3 |
| ENSENAR-2 · S1 sacar `f4–f5` y la gota | J | Salen `f5` y la gota; `f4` se queda (Dir, Plat y Sonido: sin ella falta el contexto) |
| ENSENAR-3 · S2 `a Quito` | A | — |
| ENSENAR-4 · S3 sin 1687/1690; carta de 1660 corta | A | Las marcas del riel quedan sin número |
| ENSENAR-5a/b · S4 sin 750 000; un nombre menos | A | — |
| ENSENAR-5c · S4 sin Felipe V en pantalla | A | Contra Dirección, que lo quería: es el nombre que más carga la ráfaga y la voz no lo dice |
| ENSENAR-6 · S7 glosa de residencia | A | `(revisión al terminar el cargo)` |
| ENSENAR-7 · S8 aligerar la cola | A | — |
| ENSENAR-8 · S9 tres rótulos | A | Fuera Tinta (queda «recreación»), fuera «hacia 1615», `Cuzco · mayo de 1781` sin el día |
| ENSENAR-9 · S11 fuera Barry | A | También `2 préstamos: 1822 · 1825` en un rótulo |
| ENSENAR-10 · Pregunta escrita, tachada o respondida | J | Se responde o se sustituye, nunca con tachón rojo ni con efecto (el rojo es del corrector y de la culpa, §1.3) |
| ENSENAR-11 · Silencio de 2 s donde la imagen queda quieta | J | Pleno en cuatro; en los demás, pausa de voz ≥ 1,5 s con la imagen quieta (CLAUDE §8) y suspensión de la música |
| ENSENAR-12 · `ensenar` por exceso de voz | A | Se declara en los once; decide Gerson el umbral (§6) |

### Imagen (IMAGEN)

| Cambio | Decisión | Cómo / por qué |
|---|---|---|
| IMAGEN-1 · Fichas ≤ 28 caracteres | A | S3 `INFORME ULLOA Y JUAN · 1749` · S5 `CORREGIDOR · PERÚ · S. XVI` · S6 `HUANCAVELICA · MINA DEL REY` · S9 `CORREGIDOR · PERÚ · 1777` · S10 `PERÚ · 1750-1759 · QUIROZ`; `cps` ≥ 120 |
| IMAGEN-2 · Rostros ausentes | A | Bajar de R2 `quiroz-07-grave` y `la-serna-04-frio` y verlos 1:1 |
| IMAGEN-3 · Proporción real | A | Un lado fijo, el otro sale del PNG |
| IMAGEN-4 · Objetos que cruzan | A | Fragata a 540 px de alto (54 cuadros); el paño, cortina SVG + `pella-en-pano` nativo 580 × 1350 |
| IMAGEN-5 · Textos que no caben | A | Partidos por sentido (S2, S5) |
| IMAGEN-6 · S6 alcabala pisa QUINTO REAL | A | x 717, y 1068–1104 |
| IMAGEN-7 · Mínimo 32 px | A | 28 → 32 donde lleva texto que se lee (salvo «recreación», 28 px, que es marca) |
| IMAGEN-8 · α y contraste | A | α 0,35 y 0,5 → 0,75 |
| IMAGEN-9 · `castigo` #43474f | A | Declarado como `paleta` (S9) |
| IMAGEN-10 · S7 saturación | J | El bloque de renglones cuenta como una pieza y lo viejo baja a α 0,75; no sale (es la cronología que el ojo vuelve a leer) |
| IMAGEN-11 · Variedad del cuadro 0 | A | S8: la carta a 335 px centrada, actas a 183 |
| IMAGEN-12 · S1 sin gota | A | La gota es la firma de S6 |
| IMAGEN-13 · S10 rótulos en x 303 (R2) | R | Ya no aplica: con DIR-9 el rótulo largo va bajo la cifra, en x 96 |
| IMAGEN-14 · S9 silueta de Escobedo (R2) | R | Un nombre que la voz no dice no gana además una imagen; queda en texto |

### Los tres choques principales

1. **El silencio** (Sonido y Enseñar contra la música continua y Plataforma). Enseñar pedía 2 s plenos en todos, Sonido pedía tres, y Plataforma temía la caída de retención. **Resuelto:** hay silencio pleno en cuatro shorts (S1 2,0 s · S5 2,0 · S7 2,37 en negro · S9 2,0 en negro). Los otros siete hacen una pausa de voz de ≥ 1,5 s con la imagen quieta (que es lo que pide CLAUDE §8) y una suspensión de la música de ≤ 0,8 s, y declaran `sin-silencio`, pendiente de Gerson. Ninguno cae antes de los 34 s.
2. **Felipe V y las cuentas nuestras de S4** (Dirección contra Enseñar y el rigor). **Resuelto por el libro:** el «25 por ciento» es textual (p. 94), así que va `la cuarta parte · Quiroz, p. 94`. El cociente 100 M ÷ 3 M compara cosas distintas (p. 95) y sale. Felipe V sale de la pantalla por la ráfaga. La afirmación de `f18` se respalda con el cuadro 1.1.
3. **«No era una denuncia» en S8** (Dirección contra Imagen y Texto). Tachar «denuncia» ponía en pantalla una corrección que el libro no hace. **Resuelto:** no se escribe ni se tacha nada, y la palabra correcta entra con la cita textual de la p. 90.

## 3. Pase de equilibrio de la serie

**Datos por minuto:** se cuentan las personas y los lugares con nombre propio (no países ni instituciones), los años y las cifras que dice la voz, en su primera mención dentro del short, dividido por los minutos de voz. Ulloa, Jorge Juan y Quiroz no se cuentan; una persona con dos nombres cuenta una vez. El tope de ráfaga es de 3 en 15 s.

| Short | Total (s) | Voz (s) | Voz % | Música (pista · ventana) | Silencio | Apertura | Golpe (% del short) | Datos/min | Excepciones |
|---|---|---|---|---|---|---|---|---|---|
| S1 | 78,0 | 65,20 | 84 | `ep1-tension_v2` · 3,55–81,5 | **pleno 2,0** | acta + unidades (150 discos) + pregunta | 74 | 4,6 | rejilla de 150 discos · `ensenar` |
| S2 | 79,7 | 67,52 | 85 | `ep1-recorrido_v1` · 58,74–138,5 | pausa 1,5 + susp. | lámina + pregunta | 55 | 6,2 | palabra clave · `ensenar` · `sin-silencio` |
| S3 | 65,8 | 52,12 | 79 | `ep1-tension_v2` · ≈ 72,7–138,5 | pausa 1,5 + susp. | cifra (sin pregunta escrita) | 53 | 8,1 | cruz · `ensenar` · `sin-silencio` |
| S4 | 70,3 | 57,78 | 82 | `ep1-recorrido_v1` · 119,57–≈ 190 | pausa 1,5 + susp. | acta + pregunta | 65 | 8,3 | objeto que cruza · `ensenar` · `sin-silencio` |
| S5 | 87,9 | 74,42 | 85 | `ep1-golpe_v1` · ≈ 38–126 | **pleno 2,0** | silueta en escalera + pregunta | 45 | 2,4 | derrumbe en fundidos · `ensenar` |
| S6 | 103,7 | 84,50 | 81 | `ep2-recorrido_v1` [VERIFICAR id] | pausa 1,5 + susp. | objeto (la piña) + pregunta | 88 | 2,8 | gota → nodo · `ensenar` · `sin-silencio` |
| S7 | 82,4 | 67,98 | 82,5 | `ep1-rebelion_v1` · 0,4–≈ 74 → `ep1-respiro_v1` | **negro 2,37** | dos actas + pregunta | 92 | 7,1 | `largo-silencio` · `ensenar` |
| S8 | 93,2 | 77,06 | 83 | `ep1-respiro_v1` | pausa 2,0 + susp. | la carta + pregunta | 62 | 6,2 | paralaje · `ensenar` · `sin-silencio` |
| S9 | 102,1 | 87,18 | 85 | `ep1-rebelion_v1` · 33,6–135,7 | **negro 2,0** | acta + pregunta | 47 | 6,2 | negro y cruz · `ensenar` · `paleta` |
| S10 | 97,3 | 82,42 | 85 | `aprender-a-medir` · 0–91 + compases | pausa 1,5 + susp. | cifra + pregunta | 81 | 5,1 | `ensenar` · `sin-silencio` |
| S11 | 98,0 | 86,58 | 88 | `ep1-cierre_v1` · 48,12–146,12 | pausa 1,5 + susp. | acta + pregunta | 86 | 5,5 | legajo cerrado · `ensenar` · `sin-silencio` |

**Comprobaciones:**
- **Aperturas:** no hay dos seguidas iguales. Las dos que abren con cifra (S3 y S10) no son vecinas, y las de acta (S1, S4, S9, S11) siempre tienen otra apertura en medio. S3 es el único short sin pregunta escrita, a propósito, para romper la plantilla (10 de 11).
- **Curvas:** el golpe cae entre el 45 % y el 92 % del short, y no hay dos vecinos con el golpe en la misma zona salvo S6–S7 (88 y 92). Allí la forma es distinta: S6 tiene dos picos (4 a los 36 s y 5 al final), S7 tiene una subida 4–4–5 y su negro. Los golpes tempranos (S5 al 45 %, S9 al 47 %) quedan separados.
- **Pistas:** ninguna va en más de dos shorts. `tension` va en S1 y S3, `recorrido` en S2 y S4 (solapan ≈ 19 s, separados por S3) y `rebelion` en S7 y S9 (solapan ≈ 40 s, separados por S8). `respiro` cierra S7 y abre S8: es continuidad deliberada entre los dos folios de Ulloa y Amat. S6 usa una pista de la familia del Ep. 2 para no gastar `recorrido` una tercera vez.
- **Datos:** pasan el tope de 6 S3 (8,1), S4 (8,3) y S7 (7,1); quedan en el borde S2, S8 y S9 (6,2). Hay ráfaga en el límite en S3 (alrededor del golpe) y en S11 (`f1–f2`). Los dos más ligeros (S5 y S6, con 2,4 y 2,8) son los de proceso.
- **Voz:** pasa el 80 % en diez de once (79–88 %). Las tomas del Ep. 1 no se pueden alargar sin audio nuevo.

## 4. Lo que queda «a oído»

- S1: el arranque de `s00·f0` («Huancavelica») y el pulso de 59,97 s sobre `f8`.
- S3: la cabeza de `f1` sin el «Pero» y el compás en «Murió».
- S4: la cabeza de 65 ms de `f18` y el arranque de la pista en 119,57 s.
- S5: los empalmes `s04·f11 → s08·f1` y `s08·f3 → s04·f12`, y el pulso del derrumbe.
- S6: la pista `ep2-recorrido_v1`, el tramo de `f23` cortado en 117,76 y el pico del pan de 140 cuadros (medirlo: ≤ 1000 px/s).
- S7: el recorte de «Por eso,» (0,42 s) y el cruce `rebelion → respiro`.
- S8: el empalme `s06·f24 → s08·f4` (+4,4 semitonos); si salta, la pausa vuelve a 2,6 s.
- S10: los compases repetidos de `aprender-a-medir`.
- Todos: las suspensiones de ≤ 0,8 s.

## 5. Lo que necesita la muestra S6 («De la piña al fraude»)

1. **Paño nuevo:** una cortina de papel en SVG, de todo el alto, que lleva `pella-en-pano.png` a su tamaño nativo (580 × 1350, sin escalar). Cruza dos veces (c 321–357 y c 2929–2965).
2. **Rostros que bajar de R2:** ninguno. S6 no tiene persona con nombre en pantalla; las figuras de la recua no son rostros v7. Los rostros de IMAGEN-2 (`quiroz-07-grave`, `la-serna-04-frio`) son para S9 y S11.
3. **Imágenes que bajar de R2:** `horno-desazogar`, `recorrido-mina-almacen-1/2/3`, `refinacion-noche`, `mineral-molido`, `amalgama-en-cuenco`, `pina-esponjosa`, la referencia de `gota-mercurio`, `pella-en-pano`, `recua-plata-pina-01…12`. Ambientes: `07-horno-desazogar` y `08-fuego-clandestino`.
4. **Efectos (5):** `23-mercurio`, `26-punzon-barra-a`, traba, `28-tachon-a` y el lápiz de la rúbrica.
5. **Pista:** `ep2-recorrido_v1` (comprobar el id en `musica/BIBLIOTECA.md` y que esté libre). Si no existe o no sirve, la alternativa es `ep1-recorrido_v1` en una ventana que no toque las de S2 y S4.
6. **Medir:** el pico del pan de 140 cuadros y sus costuras. Si pasa de 1000 px/s, el aire de `f9 → f10` sube de 1,2 a 2,5 s.

Guion de la muestra: `guiones/v2/S06.md` (103,7 s, 3112 cuadros).

## 6. Lo que decide Gerson (con mi recomendación)

1. **El silencio híbrido.** Recomiendo cuatro silencios plenos (S1, S5, S7 y S9) y en los demás una pausa de voz de ≥ 1,5 s con suspensión, declarando `sin-silencio`. Si no lo aprueba, cada uno de esos siete pone 1,5 s de silencio pleno en el mismo sitio, sin tocar los tiempos.
2. **El umbral de `ensenar` para los shorts.** Con la voz del banco, los once pasan del 80 %. Recomiendo subir el umbral de los shorts al 88 % en `ritmo.ts` en lugar de declarar la misma excepción once veces.
3. **La pista de S6:** `ep2-recorrido_v1`, que recomiendo, o repetir `ep1-recorrido_v1` por tercera vez.
4. **«y la alcabala» en S6**, cuando la voz dice «el impuesto de la mercancía». Recomiendo dejarla: la pantalla da el nombre exacto (Q p. 122).
5. **El orden de publicación.** Recomiendo S3, S1, S4, S7, S5, S6, S2, S8, S9, S10 y S11: abren el precio y el caso, y la cuenta y la república quedan al final.
6. **Las licencias:** confirmar el plan de Higgsfield (imágenes) y de Suno (música) para el uso comercial de los shorts.
7. **Lo pendiente:** el tema del canal, que no suena en ningún short (recomiendo ponerlo solo en S11, en la cola), y la excepción `paleta` del gris de castigo #43474f en S9.
