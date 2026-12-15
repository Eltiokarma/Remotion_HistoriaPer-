# Muestra 2 (S6 v3) · arbitraje

2026-12-11. Árbitro de la fase «muestra 2» del short S6 «De la piña al fraude». Leí `historia/CLAUDE.md`,
`PROTOCOLO_MESA.md`, `direccion_v2.md`, `guiones/v2/S06.md`, `muestra/informe_S06.md`, las dos rondas 1
(`muestra2_r1_plataforma.md`, `muestra2_r1_animacion.md`) y las seis rondas 2 (plataforma, animación, dirección, sonido,
enseñar, imagen). Decidí con `experto-youtube`, `diseno-y-animacion`, `direccion-historia` y `multimedia-learning`.
Regla de desempate (protocolo): rigor > emoción > historia > ritmo > ojo > 2D > 3D, con CLAUDE §8 (enseñar) como
propósito del canal.

**Pedido de Karma:** «más gráfica sin generar imágenes… mucha más animación hecha con código… que no se sienta un simple
extracto del video… mismo protocolo… no generes audio nuevo», y que el video no quede «jalado para un lado».

**Resultado:** `guiones/v3/S06.md`, construible. **79,67 s (2390 cuadros)**, voz 80,7 %, 17 tomas del banco, 0 audio
nuevo, 0 imágenes nuevas, 2 láminas pegadas (4,5 s), un mundo vectorial de dos carriles con cámara virtual.

Medí yo mismo los cortes de voz (RMS en 10 ms sobre `s05.mp3` contra `voz_palabras.json`; el fondo de los huecos es
silencio digital, −79 a −85 dB) y las rejillas de `ep1-golpe_v1` (`musica/rejillas.json`, `musica_v3.json`).

---

## 1. Decisiones

### Voz y montaje

| Id | Propuesta / choque | Decisión | Motivo |
|---|---|---|---|
| ARB2-1 | Orden de 17 tomas de Plataforma; Enseñar pide `f5` en vez de `f2` | **AJUSTADO:** el orden de Plataforma, con **`f5` dentro y `f2` fuera** | Enseñar rechazó con su regla (modalidad: la relación «el mercurio se pega a la plata» es la respuesta a la única pregunta de la voz, `f3`; sin ella queda animación sin explicación). `f2` no sirve a ninguna de las dos pérdidas y su propósito obligaba a un rótulo más. Ganancia de Plataforma: sin `f2`, `f1` («solo el rey podía comprarlo») queda pegado a `f16` («vendían mercurio… a particulares»): el contraste se oye solo y **el despojo llega a los 10,5 s** (antes 11,6). Animación pierde las monedas; Dirección pierde el rótulo de los adelantos (ya no hay voz que lo pida) |
| ARB2-2 | Sonido: bordes de #1, #7 y #17; fundido de 10 ms en #1 | **ACEPTADO** | Medido: #1 empieza en un valle de −27 dB (sin silencio) → 10 ms y no 2 cuadros; #7 (`f8`) tiene cola hasta 40,83 s → 40,95; #17 se apaga en 121,06 s → 121,15 con 40 ms de salida. Respaldo de #1: 94,33 s («Así el rey…») |
| ARB2-3a | Animación: 2,0 s sin voz tras `f4` | **AJUSTADO:** 2,0 s, pero **tras `f5`** | Con `f5` dentro, el paño y el calor van después de que el mercurio se pega. 2,0 s (60 cuadros) dan tres pasos (exprimir, caer al cuenco, calentar) con lámina de prueba. Cumple contigüidad: el vapor y los poros caen bajo `f8` |
| ARB2-3b | Enseñar: 1,0 s de quietud antes de `f20` | **ACEPTADO** | Corta el tramo de voz `f15`–`f20` (queda 19,6 s, < 25) y es la quietud de 15–30 cuadros antes del golpe de la dirección (30 cuadros) |
| ARB2-3c | Otras pausas | **Decididas** | Predicción de 24 cuadros tras `f3` (dirección §6) · 1,2 s tras la piña (respiro de párrafo y cámara al camino) · 1,6 s tras `f14` con «¿Y si no la quintaban?» · 1,73 s entre `f20` y `f23` (silencio). `f4`+`f5`, `f9`–`f11` y `f17`–`f19` van **como tramos continuos del archivo** (sin empalme) |

### El libro del rey (las casillas)

| Id | Choque | Decisión | Motivo |
|---|---|---|---|
| ARB2-4a | Fija en pantalla (Enseñar, Imagen, Plataforma) o plegable que viaja (Animación) | **Fila FIJA todo el short**; se rechaza el plegado | Enseñar: si el ancla se mueve, no se llena donde se leyó (contigüidad); Imagen: fija en y 340–400; Plataforma: barra de progreso visible siempre. Ajuste de Imagen: **dos renglones apilados** (y 340–460), no dos cajas lado a lado: «impuesto de la mercancía» a 48 px no cabe en 390 px |
| ARB2-4b | Cuándo se llenan: Plataforma (renglón 1 con «QUINTO REAL» en `f11` y tachado en `f17`) contra Enseñar (renglón 1 solo cuando es pérdida) | **Enseñar:** renglón 1 en **c 1699** (56,6 s, la pausa natural tras «no pagaba el quinto»), «el quinto, sin pagar»; renglón 2 en **c 2179** (72,6 s), «impuesto de la mercancía», con la palabra de la voz | El rey cobra el quinto; escribirlo en la lista de pérdidas confunde la casilla. La pausa natural de 0,95 s tras `f17` es el hueco que Sonido pedía. La alcabala va como nota de 36 px: «alcabala · las dos: Quiroz, p. 122» (Q p. 122 nombra las dos) |
| ARB2-4c | Rojo solo al llenarse (Animación, Imagen, Dirección) | **ACEPTADO** | Renglones y numerales en tinta y #7a705c; el rojo entra con la pérdida (culpa/corrector, CLAUDE §1.3). En el golpe, el corrector rodea los dos lugares de la pérdida en el mapa |

### Mundo, mapa y rigor

| Id | Choque | Decisión | Motivo |
|---|---|---|---|
| ARB2-5 | D5 mapa: Imagen lo rechaza (costa y cordillera a mano = geografía sin fuente); Dirección lo acepta solo con Huancavelica y Lima y la fundición sin ciudad | **AJUSTADO → ruta esquemática:** sin costa ni cordillera; el mundo entero es un esquema de dos carriles y Lima es un disco al final del carril del desvío. «esquema, no a escala» a 36 px en el plano general. «fundición oficial», sin ciudad ni posición. El horno no se ubica en Huancavelica (la amalgamación era en las minas de plata) | Rigor manda: no se dibuja lo que el libro no sostiene. Lo que Animación quería del mapa (recorrer hasta Lima, abrir el camino entero) lo da el plano general |
| ARB2-5b | D9: el desvío adelgaza el caudal | **AJUSTADO** | Sin proporción ni cifra: el tramo del caño hacia el almacén «se vacía»; no hay grosor que se lea como cantidad (Dirección) |
| ARB2-5c | `f16` adelantado: desvío completo ya (Plataforma, Animación) o mínimo (Enseñar, Imagen) | **Las dos escalas:** a los 10,5 s, en el plano general, el caño, la dentada y «particulares» con «según Ulloa · Quiroz, p. 86»; a los 51,7 s la misma dentada se vuelve a entintar con su atribución y esta vez produce la piña sin sello | Dirección: «ese mercurio» de `f17` necesita antecedente a la vista. La segunda pasada es reconocimiento, no repetición |
| ARB2-6 | Barra 1/5 → 1/10 (D8) | **RETIRADA**, y también el paréntesis «(ya era la décima · fuente externa)» | Sin `f12` nadie dice la décima: Enseñar (un dato [EXT] sin voz abre una contradicción quinto/décima que no se procesa), Animación y Plataforma (condicionado a Rigor) la retiran. Dirección pedía la décima a la vista; se atiende de otro modo: **ni la voz ni la pantalla afirman una tasa** («QUINTO REAL» es un nombre, Q p. 92 y DLE) y la décima va en la descripción de YouTube y en `fuentes.md` (ya cerrada: Brown; Barragán 2016). Queda en la lista de Gerson |
| ARB2-7 | Rótulos «esquema · Barba» (Dirección) | **ACEPTADO:** una placa «esquema · Barba, 1640», 36 px, durante todo el proceso (c 562–972) | El paño y el calor no son de Quiroz (`fuentes.md`, ESC 5: Barba lib. II caps. XXIII–XXIV, Bakewell). La recuperación del vapor (`f7`) salió con su voz: no se dibuja |

### Texto y palabras clave

| Id | Choque | Decisión | Motivo |
|---|---|---|---|
| ARB2-8a | «FRAUDE» a 200 px | **AJUSTADO a 175 px** (≤ 720 de ancho, Imagen), tinta, quieta 30 cuadros sobre velo de papel | Dirección: en tinta, el rojo queda para tachones y casillas |
| ARB2-8b | «DOS VECES» | **RECHAZADO** | Plataforma e Imagen: el golpe lo da el libro al llenarse; una palabra gigante compite con ese pago |
| ARB2-8c | Cuatro palabras clave (Animación) contra una (Imagen, §11·4) y dos (Enseñar, Plataforma) | **Una sola: FRAUDE.** PIÑA a 72 px como rótulo; MONOPOLIO y QUINTAR a 48 px | Serie: una por short (§1.3, §11·4). Señalización (Enseñar): si todo es grande, nada destaca. Así no hace falta `texto-repite-voz` |
| ARB2-8d | Tamaños mínimos (Animación ≥ 48 / 36 α 0,85; Imagen: 48 sí) | **ACEPTADO** | 36 px son 12 px en un celular de 360 |
| ARB2-14 | Título con «perdía» (Dirección) | **ACEPTADO**: «La plata piña: así perdía el rey dos veces en su propia mina». Y **la pregunta del cuadro 0** pasa de «se roba» a «**se defraudaba**» | Quiroz habla de rentas no recabadas (p. 122) y de «fraudulentas extracciones» (p. 129 n. 2), no de robo. «Defraudar» casa con «fraude» de la voz (`f15`). Plataforma no pierde la pregunta |

### Sonido

| Id | Choque | Decisión | Motivo |
|---|---|---|---|
| ARB2-9 | Música: `s06-m3a.mp3` de `golpe_v1` desde 17,12 s, silencio 1,5 s, cola `s06-m3b` | **AJUSTADO:** misma pieza y misma idea, **re-sincronizada a esta línea de tiempo**: archivo desde 14,65 s (pista 14,54) en c 0, para que el pulso de 84,60 s caiga en «dos» (c 2102) y el compás de 83,60 en «Así» (c 2072). Su corte en seco (pista 88,65) cae en c 2223, 0,24 s después de «mercancía». Silencio de música ≥ 1,5 s y `s06-m3b` desde c 2261 bajo `f23` | Es la única opción sin empalmes (el maestro de `ep2-recorrido_v1` no está en R2) y su final está hecho para «golpe y silencio» (`musica_v3.json`). El **silencio pleno** cumple CLAUDE §6 (que es la regla; `sin-silencio` era la excepción pendiente) y sustituye la suspensión de v2. Riesgos a oído en §3 |
| ARB2-9b | Conflicto con el plan de pistas de la serie | **Nota para la serie** (abajo, §4) | `golpe_v1` estaba asignado a S5 (ventana ≈ 38–126 s); S6 usa ahora 14,5–88,7: se pisan 50 s |
| ARB2-10 | Efectos ≤ 5 | **ACEPTADO con ajuste:** 5 archivos, 7 eventos: `traba` (c 331), `23-mercurio` (c 648), `tic` ×3 como un solo gesto (−38, ≥ 15 cuadros entre sí), `26-punzon-barra-a` (sello, c 1301; el `sello.mp3` de Sonido se cambia por el de «barra quintada» de la dirección), `lapiz` (rúbrica) | **RECHAZADA la segunda `traba`** en la segunda pérdida (Sonido §4.1): igualaría el robo con el golpe y Sonido mismo dice en §4.3 que el golpe ya tiene el silencio como puntuación. Mudos: casillas, círculos, tachón, caudal, morph, cámara, todo lo punteado (lo que no pasó no suena) |
| ARB2-11 | Ambiente único a −34 (Sonido) contra −30/−8 de CLAUDE §6 | **AJUSTADO:** tono de sala en todo el short (foja); `07-horno-desazogar` solo en el horno (c 470–1023) y `08-fuego-clandestino` solo en el desvío (c 1537–1913), a −30 y −8 con voz, sin ducking en la pausa de 2,0 s | Un ambiente de horno bajo el camino o el mapa sería un lugar que no se ve. Rige CLAUDE §6 |

### Porcentaje de voz, excepciones y enmiendas

| Id | Tema | Decisión |
|---|---|---|
| ARB2-12 | % de voz y `ensenar` | 64,28 s de voz en 79,67 s = **80,7 %**. Se declara `ensenar` con motivo: «short de proceso: cada concepto (monopolio, amalgama, piña, quinto, quintar) se escribe cuando se dice; las pausas de 2,0 / 1,6 / 1,2 / 1,0 / 1,7 s son los respiros». Cortar más voz (`f19`) bajaría a 77 % pero quitaría Lima y la segunda pérdida perdería a quién gana: no |
| ARB2-13 | Excepciones del short | La gota (la de la serie para S6) · `ensenar` · `paleta`. **Fuera:** `sin-silencio`, `texto-repite-voz` |
| ARB2-15 | Duración | 79,67 s, dentro de 70–80 (Plataforma). Si al construir pasa de 80,0 s, el primer recorte es la pausa tras la piña (1,2 → 0,9 s), no `f19` |
| ARB2-16 | Cámara (Animación: virtual; Imagen: rótulos fijos a la pantalla, ≤ 960 px en 30 cuadros; Enseñar: quieta durante las relaciones) | **Mundo de 1840 × 1480 con encuadres de paso corto** (760 en x, 700 en y) y 5 movimientos de 40–43 cuadros, cada uno en una pausa o en el arranque de una frase sin relación (atribución o pregunta). Los rótulos son de pantalla y solo entran con la cámara quieta. Pico estimado ≤ 1000 px/s (se mide). Cámara quieta 91 % |
| ARB2-17 | **Enmiendas a `direccion_v2.md` §9 para S6** | **SF1** · sin lámina atenuada: el horno es un **corte vectorial** (campana, cuenco, fuego) con `horno-desazogar` **pegada** 2,0 s al lado; el proceso baja por una columna en x 650–910 con el texto en x 96–600 (esquema C invertido); la gota nace en la boca del caño (780, 560) y cae 140 px sobre la molienda vectorial; los nodos 1 y 2 dejan de ser PNG (la roca y la pella se dibujan; la piña termina como `pina-esponjosa` por cruce); voz `f3`, `f4`, `f5`, `f8` (salen `f6` y `f7`; el paño y el calor van escritos en 2,0 s sin voz con «esquema · Barba, 1640»); ambiente solo con el horno. **SF2** · sin ventana ni pan de `recorrido-mina-almacen-1/2/3` (y por tanto sin su pico de 1201 px/s ni sus costuras); el camino va **sobre renglones** con asientos y `tic`; la recua a 200 px; piña → barra por morph y sello real sobre el sello vacío; el desvío es un **carril aparte sin renglones** (refinación sin asiento con `refinacion-noche` pegada 2,5 s, piña sin sello, trueque por fardo, caseta punteada, Lima); sale el corte duro del despojo y el tachón sobre «QUINTO REAL» (los reemplaza el libro del rey); el golpe es en el plano general con los dos círculos de corrector y el silencio pleno. §10 de la dirección para S6: dispositivo central «proceso + dos carriles + libro del rey»; familia musical `golpe` (no «recorrido C»). Rigen desde este arbitraje para S6; Gerson las aprueba con la muestra |

---

## 2. Pase de equilibrio

**¿Alguna silla ganó de más?**

- **Plataforma** ganó el orden, el gancho, el robo antes de 20 s, la duración y el bucle; perdió `f2` (ya no le servía) y el
  renglón 1 en `f11`. No empuja el short hacia el «clip de feed»: el golpe sigue siendo el de Quiroz y cae al 88 %.
- **Animación** ganó el mundo, la cámara, 9 de sus 11 dispositivos y la pausa de 2,0 s; perdió el plegado del libro, D8,
  el mapa con geografía y tres palabras clave. Es la silla que más cambió el short, y es lo que pidió Karma; el riesgo era
  la saturación y se controla abajo.
- **Enseñar** ganó `f5`, el sentido de las casillas, la quietud antes del golpe y la cámara quieta en las relaciones.
- **Imagen** ganó la fila fija, 175 px, la ruta sin geografía, la plata como anillo y las láminas sin atenuar.
- **Sonido** ganó la pieza continua, el silencio pleno y sus bordes; perdió el ambiente único y una segunda `traba`.
- **Dirección** ganó todas sus condiciones de rigor, el título y la pregunta; perdió la décima a la vista (va a la descripción).

Ninguna silla quedó con todo ni sin nada. Lo que más jalaba hacia un lado era la propuesta de 11 dispositivos y 4 palabras
clave (todo movimiento): quedó en una sola excepción visual grande (FRAUDE), dos láminas de prueba y el resto en tinta.

**¿La pantalla es «suficiente»? (reglas medibles de Animación, estimadas sobre la tabla del guion; se miden en el render)**

| Regla | v2 (medido) | v3 (estimado) | Meta |
|---|---|---|---|
| Cambios significativos | 44 en 105 s | **94 en 79,7 s** | ≥ 70 |
| Hueco máximo sin cambio | 17 s | **2,2 s** (fuera de quietudes declaradas) | ≤ 3 s |
| Mediana entre cambios | — | **0,8 s** | ≤ 1,5 s |
| Cambio de patrón (dispositivo o encuadre) | 23 s la misma lámina | **≤ 7,9 s** | 6–10 s |
| Lámina como masa dominante | 83 s (79 %) | **4,5 s pegadas** (5,6 %) | ≤ 8 s |
| Alto útil | 32 % vacío siempre | **56 %** (libro + mundo + subtítulo) | ≥ 50 % |
| Rótulos | 28–36 px | **≥ 48 px**; fuentes 36 α 0,85; FRAUDE 175 | idem |
| Cámara | pan con pico 1201 px/s | 5 movimientos, pico estimado ≤ 1000, quieta 91 % | ≤ 1000, ≥ 20 % |
| Piezas con texto a la vez | > 4 en el golpe | **≤ 4** en todos los planos (contadas en el guion) | ≤ 4 |

**Por canal, el plano entero:** voz 81 % (al tope, declarado); imagen: tinta SVG casi todo, R2 5,6 % + tres grabados;
texto: ≤ 4 piezas, una palabra clave; movimiento: un foco por frase y cámara quieta 91 %; sonido: música continua con
tres estados, un pico y 1,5 s de silencio, 7 efectos en 80 s (escaso respecto de 94 eventos visuales: es lo que pide la
dirección, «el sonido más escaso que la imagen»). No queda cargado hacia un lado. El punto más denso es P3 (proceso,
c 555–972: 20 eventos en 14 s); se acepta porque cada evento es un paso de la relación que hay que inferir (la animación
explica, Mayer) y hay dos quietudes dentro (predicción y la piña).

**¿Es un short nativo? (Plataforma)** Promesa legible en c 0 (objeto + dueño + pregunta), voz en c 3 con la conclusión,
bucle visible (dos casillas) en el segundo 1, robo a los 10,5 s, giro al 61 %, golpe al 88 %, 79,7 s, último cuadro =
primero cambiado, nada indispensable bajo la interfaz de Shorts. Ya no es «la ESC 5 en orden»: el orden de la voz es otro,
la pantalla trae un mundo propio y el short se entiende sin haber visto el largo.

---

## 3. Lo que queda a oído

1. **#1 «iel»:** el arranque en el valle de −27 dB. Respaldo: 94,33 s con «Así» (+7 cuadros a todo).
2. **#17:** la respiración antes de «y el» (117,79–117,92 s, −45 dB). Respaldo: `f23` entera (+4,6 s; pasaría de 80 s).
3. **El arranque de la música:** los primeros 2,25 s de la pieza son la cola de `ep1-tension_v2` antes de que entre `golpe`.
4. **El pico propio de la pieza** (c ≈ 1424–1574, bajo la pregunta, FRAUDE y M4) con −3 dB: que no suene a segundo pico.
5. **El silencio:** que el corte en seco de c 2223 y la entrada de `s06-m3b` desde −54 dB dejen ≥ 1,5 s audibles de silencio.
6. **El ducking horneado** de la pieza bajo esta voz (bombeo), y la curva de nivel escrita.
7. Los efectos a sus niveles: `23-mercurio` adelantado 41 cuadros por su pre-roll; los `tic` a −38.

## 4. Nota para la serie: pistas de música

- **Choque:** el plan de pistas (`mesa/guion_arbitraje.md`, SONIDO-1 y tabla de §3) da `ep1-golpe_v1` a **S5** (≈ 38–126 s)
  y `ep2-recorrido_v1` a S6. Con este arbitraje, **S6 usa `ep1-golpe_v1` 14,5–88,7 s** (la pieza `s06-m3a`). Las dos ventanas
  se pisan 50 s: rompe «una ventana distinta en cada short» (dirección §7). Sonido ya lo anotó en su ronda 2 («`golpe_v1`
  ya no sirve para S5»).
- **Por qué gana S6:** es la muestra, y `s06-m3a` es la única pieza continua con un final hecho para golpe + silencio; el
  maestro de `ep2-recorrido_v1` no está en R2 y v2 necesitó tres piezas empalmadas.
- **Recomendación para S5:** pasar a **`ep2-recorrido_v1`**, que S6 libera (S6 solo usa sus primeros 3,8 s, desde `s06-m3b`),
  armado con las piezas `s06-m3b`/`s07-m3` del episodio (como en v2 de S6), evitando su ventana 0,7–4,5 s. No se recomienda
  `tension_v2` ni `recorrido_v1` para S5: ya van en dos shorts cada una (S1, S3 / S2, S4) y pasarían a tres.
- **Silencios:** el mapa de la serie (DIR-10) tenía cuatro plenos (S1, S5, S7, S9). S6 pasa a tener uno pleno: **cinco**, y
  S6 (al 93 %) y S7 (≈ 92 %) tienen los dos el silencio tarde. En el orden de publicación recomendado (S3, S1, S4, S7, S5,
  S6, S2…) no van seguidos, pero S5 queda en medio con otro silencio pleno: si Gerson aprueba el de S6, conviene revisar que
  S5 (si cambia de pista) conserve el suyo de 2,0 s y que no se publiquen tres silencios seguidos.

## 5. Lista para Gerson

1. **Aprobar las enmiendas a SF1 y SF2** (ARB2-17): sin lámina atenuada, sin pan, mundo de dos carriles con cámara virtual.
2. **`f2` fuera y `f5` dentro** (ARB2-1): el short ya no dice que el tesoro adelantaba dinero a los mineros.
3. **La décima** fuera de la pantalla y a la descripción (ARB2-6): ¿basta, o prefiere el paréntesis [EXT] de 36 px bajo
   «QUINTO REAL»?
4. **Silencio pleno de 1,5 s en S6** (ARB2-9) en lugar de la suspensión, y el cambio de pista de S5 (§4).
5. **La pregunta del cuadro 0:** «¿Cómo se defraudaba al rey en su propia mina?» y el título «La plata piña: así perdía el
   rey dos veces en su propia mina».
6. **Persona del golpe:** la dirección pide una silueta con nombre en cada golpe; en v3 el golpe es en el plano general y la
   recua se ve (100 px) sin rótulo, y el «rey» es la corona del almacén. ¿Se acepta, o se rotula la recua en el general?
7. **Rúbrica solo en el cierre** (sigue abierto desde v2).
8. Lo de §3 (a oído) y la prueba con tres personas sin contexto (Enseñar §7 y Plataforma §3·8).

**No hecho en esta fase:** no se construyó ni se renderizó; no se tocó `fuentes.md` (sus rótulos nuevos están listados en el
guion §8 y Dirección los pide antes del render); no se tocó `roadmap/roadmap.json` ni git; `direccion_v2.md` no se editó
(sus enmiendas para S6 viven en ARB2-17).
