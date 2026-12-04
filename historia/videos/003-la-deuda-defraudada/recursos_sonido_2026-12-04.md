# Recursos de sonido desde Higgsfield · Ep. 3 «La deuda defraudada»

4 de diciembre de 2026. Encargo: generar con Higgsfield los efectos y ambientes que faltan para el Ep. 3 y dejarlos listos para
el montaje con el método del Ep. 1 ([`recursos_sonido_2026-12-03.md`](../005-la-plata-y-el-mercurio/recursos_sonido_2026-12-03.md),
[`sonido_v2_2026-12-03.md`](../005-la-plata-y-el-mercurio/sonido_v2_2026-12-03.md), `scripts/sonido_spotting.py`). Gerson autorizó
gastar créditos. Decisión de Gerson comunicada durante el trabajo: **qué suena, dónde y qué silencio hay lo decide el skill
`audiovision`**; lo que el skill desaconseja no se usa. **No se montó el spotting** (se hace con la voz nueva); no se tocó
`escenas.json`, `src/`, `scripts/` ni `roadmap/`.

## 0. En corto

- **Base:** guion v4 (el v5 se recorta en paralelo). Las anclas de §2 son **texto de la voz**, no segundos: sobreviven a la voz
  nueva, más calmada y lenta (ElevenLabs v4 con `[calm]`/`[slowly]`). Todo efecto de sincronía cae **en la pausa** que sigue a
  su frase, nunca encima de una cifra o un nombre; una voz más lenta solo le da más aire.
- **Generado:** 22 trabajos de Mirelo (`mirelo_text_to_audio`), 100 s pedidos, **25,75 créditos** medidos en `transactions`
  (0,25 por segundo). Quedan **14 efectos nuevos** en `public/videos/003-la-deuda-defraudada/sonido/higgsfield/e3-*.mp3` y **un
  ambiente compartido** en bucle, `public/compartido/audio/ambiente/higgsfield/15-congreso-lima-1850.mp3`, registrado en
  `bucles.json`. 8 tomas se descartaron midiendo (§3.3).
- **Hallazgo sobre lo de ChatGPT:** sus efectos se usan, pero cinco tienen defectos medibles que su registro no dice. **`pila-vales`
  es un retumbo de 44 Hz de casi 3 s** (97 % de la energía bajo 120 Hz): no es «un golpe suave de papel»; se reemplaza.
  `pasos-gato` empieza con un sonido armónico de 0,25 s (posible maullido o chirrido; se pidió «no meow») y después casi no hay
  pasos (−40 dB); se reemplaza. `grava-engranaje` es 87 % retumbo de 53 Hz. `traspaso-funcionario`, `pluma-firma`,
  `traspaso-vendedor` y `hoja-fina` tienen **corriente continua** (DC de −0,004 a −0,010): hay versiones `-limpio` (§3.2).
  Además, **todos sus MP3 son mono**: el decodificador del proyecto (`decodifica`, `-ac 2`) los lee 3 dB más bajos (§4.3).
- **Escucha:** no puedo oír. Todo lo que este documento dice de cómo suena sale de medir la señal (LUFS, pico verdadero,
  envolvente, golpes detectados, espectrograma, tonos estables, corriente continua y armonicidad). Lo que solo el oído decide
  está marcado **«oír»**.
- **Licencia:** `[VERIFICAR]`, en `fuentes.md` bloque E.

## 1. Criterio (skill `audiovision`)

El concepto del Ep. 1 se conserva (gramática de la serie): **el expediente se oye seco; el mundo se oye cuando entramos en él;
la música llega cuando la historia se decide.** Lo propio del Ep. 3 es que el objeto del episodio es **un papel que gana peso**:
un reclamo que no valía nada se vuelve vale y el vale se vuelve deuda del Estado. El sonido cuenta ese cambio de materia
(rendering, cap. 5): el mismo papel suena cada vez más pesado.

- **El motivo de la pila** (cap. 3 y cap. 8: pocos motivos que regresan y se resignifican). `e3-03-pila-asienta` (ESC 0, la
  segunda pila) y `e3-01-deuda-golpe-a` (ESC 5, el clímax) **salen de la misma toma de Mirelo** (`67e8b2c6…`, tramos distintos):
  el mismo material, primero chico y después con todo su peso. La pila vuelve con el mismo sonido chico cuando la voz dice
  «Miremos otra vez las dos pilas del comienzo».
- **Una progresión preparada hacia el clímax** (cap. 3, punto de sincronización; hipótesis H15: pocas sincronizaciones previas
  dan más peso al encuentro final). En la ESC 5 el papel primero se **cuenta** (textura laxa, sin sincronía fina), después se
  **amontona** (un gesto) y al final **cae como deuda** (el único golpe fuerte). Antes del golpe no hay otro acento de su peso.
- **Dos sellos distintos, por función** (cap. 5, indicios materializadores): `e3-02-sello-peso` es **el Estado que se obliga**
  (la aprobación del expediente Novoa, una sola vez en el episodio); `sello-acta` (ChatGPT) es la **marca seca del corrector**,
  CONTINÚA en las tres actas. Los tres CONTINÚA suenan igual, con el mismo archivo y nivel: la anempatía de la ESC 8 del Ep. 1
  (el sello no distingue a quién marca).
- **El silencio de Novoa** (cap. 3 y 6; H10: retirar un sonido establecido pesa más que no ponerlo). El sello de aprobación es el
  último sonido antes de la cifra; la mesa, la música y el foley se retiran al terminar «en vales» y la carta rompe el silencio
  (como lo dejó ChatGPT). El sello hace que el silencio sea una retirada y no un corte técnico.
- **Respeto** (DIRECCION_EXPEDIENTE §4): sobre las 500 personas esclavizadas de Novoa no suena nada más que la mesa; ni efecto,
  ni ambiente de hacienda, ni mascota. En Chincha el trabajo forzoso sí suena (la pala, el saco): es cuerpo y esfuerzo, no
  adorno, y ahí no entra ninguna mascota.
- **Punto evitado al final** (cap. 3). La pregunta de la ESC 7 («¿Cómo podía un papel pagadero aquí convertirse en una deuda…?»)
  no lleva golpe: el clímax ya ocurrió en la ESC 5; repetirlo cerraría una pregunta que el Ep. 4 tiene que dejar abierta.
- **Densidad** (cap. 3: si todo recibe acento nada destaca). El grabado de 1855 y el cigarro: la palabra «Fíjate en el cigarro»
  ya organiza la mirada (cap. 1); un acento sincronizado sobre el detalle lo vuelve gag y compite con la frase. **El cigarro no
  se usa** aunque se generó (§3.1). La carroza con gallinazos queda como cama tenue opcional bajo el recorrido de la cámara.

## 2. La lista, momento por momento

Columnas: **Ancla** = el texto de la voz (v4) del que cuelga, como lo pide `sonido_construir.py` (`F(s, texto)` es el final de esa
frase y `calla()` su silencio); **Cat.** = la categoría de nivel de `sonido_spotting.OBJETIVO`; **Estado:** *nuevo* (generado hoy),
*ChatGPT* (ya en la carpeta del episodio), *compartido-M* (en `public/compartido/audio/`, generado con Mirelo: se reutiliza sin
trámite), *compartido-ES* (bajado del catálogo de Epidemic Sound para el Ep. 1: la regla de «una descarga por video» obliga a
volver a bajarlo para el Ep. 3, ver §5), *nada* (decisión de no poner sonido).

Ruta corta: `E/` = `public/videos/003-la-deuda-defraudada/sonido/higgsfield/`; `S/` = `public/compartido/audio/sfx/higgsfield/`;
`A/` = `public/compartido/audio/ambiente/higgsfield/`.

### ESC 0 · Una deuda que casi se quintuplicó

| Momento (ancla) | Qué suena | Por qué (audiovision) | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| Toda la escena | Mesa (tono de sala, −45 LUFS) | Capa de la mesa: el expediente se oye seco | `E/amb-mesa` | ambiente | ChatGPT (o `A/13-tono-sala-mesa`, compartido-ES) |
| «¿Cómo se infló la deuda…» (con la apertura) | Folio grueso que se abre | La serie abre con las pruebas de imprenta; el papel da materia a la primera imagen | `E/folio-abre` | mesa | ChatGPT |
| Pausa después de «veinticuatro millones» | La segunda pila se asienta | Primer punto de sincronización: el peso visible de la cifra. Es el motivo chico de la pila | `E/e3-03-pila-asienta` | golpe | **nuevo** (reemplaza `pila-vales`) |
| Regreso a la mesa | Cuervo esconde la migaja | Respiro con mascota, foley chico | `E/cuervo-migaja` | mascota | ChatGPT |

### ESC 1 · Cuándo vale algo un reclamo

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| Final de «…para alimentar a la tropa» | Ganado que se aleja (cascos, sin voces) | Fuera de campo activo: el ganado sale del cuadro y deja el papel RECLAMO; la deuda nace de un hecho físico. Tenue, sale antes de «Quedó una deuda» | `E/e3-06-ganado-arreo` (tramo ≤ 3 s, con salida) | mundo −6 dB | **nuevo** |
| «comerciantes con mejor suerte» / «le prestaban al gobierno» | Monedas sobre madera, pocas | Lo que el comerciante sí cobró: materia de dinero frente al papel que espera | `S/17-monedas-madera-a` o `S/39-cuervo-pico-moneda` | mesa | compartido-ES |
| Ventana de Chincha (entra con la cámara, J/L) | Costa de la isla, viento, aves | El mundo entra con la cámara | `E/amb-chincha` | ambiente −30 | ChatGPT |
| Pausa después de «Sacarlo exige muchos brazos» | Pala que raspa | Indicio materializador del trabajo | `E/pala-chincha` | mundo | ChatGPT |
| Pausa después de «…trabajo forzoso» | Saco en cubierta | El trabajo forzoso tiene peso: un solo golpe sordo en el respiro, sin mascota | `E/saco-cubierta` | mundo | ChatGPT |
| Vuelta a la mesa | Papel que acerca la escucha | Corte L del mundo a la mesa | `E/folio-abre` o `E/hoja-fina-limpio` | mesa | ChatGPT |
| «la ley de mil ochocientos cincuenta» | (si v5 muestra el Congreso) sala del Congreso, fuera de campo | Ver §2.1 | `A/15-congreso-lima-1850` | ambiente | **nuevo**, reserva |
| RECLAMO → EXPEDIENTE → VALE (tres palabras) | Tres papeles de materia creciente: hoja fina, carpeta, vale con sello seco | La transformación se oye como cambio de materia (rendering), un sonido por definición, en sus pausas | `E/hoja-fina-limpio`, `E/traspaso-funcionario-limpio`, `E/sello-acta` | mesa | ChatGPT (limpiados) |
| Foto de Echenique | Chinche | Gramática del corcho | `S/34-chinche-a…e` | mesa | compartido-M |

### ESC 2 · Las dos decisiones que dejó abiertas la ley

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| «El dueño original ya había vendido» | Pocas monedas junto al primer dueño | El dinero de la venta se queda; el papel sigue | `S/17-monedas-madera-a` | mesa | compartido-ES |
| «firmas falsificadas» | Pluma que firma | La firma se oye cuando se nombra el fraude | `E/pluma-firma-limpio` | mesa | ChatGPT (limpiado) |
| Las cuatro manos («Una persona vendía. Otra compraba…») | Un roce distinto por traspaso, de fino a grueso | Tres contactos que se distinguen por materia (cap. 5) | `E/traspaso-vendedor-limpio`, `E/traspaso-gestor`, `E/traspaso-funcionario-limpio` | mesa | ChatGPT |
| La definición de Quiroz | Nada: mesa sola | La definición se escucha sin competencia | — | — | nada |

### ESC 3 · El expediente de Ignacia Novoa

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| «quinientas personas esclavizadas» y la abolición | Nada más que la mesa | Respeto: ningún efecto sobre víctimas | — | — | nada |
| «entre quinientos mil y seiscientos mil» | Carpeta de Elías | Gramática de la mesa | genérico `hoja`/`carpeta` | mesa | ChatGPT |
| Pausa después de «el gobierno aprobó el expediente» | **Sello de aprobación con peso** | El Estado se obliga: punto de sincronización con la entrada del vale. Es el último sonido antes de la cifra y del silencio, así el silencio es una retirada (H10) | `E/e3-02-sello-peso-a` (o `-b`) | golpe | **nuevo** (2 variantes) |
| «…en vales» → 2 s | **Silencio**: ni música, ni mesa, ni foley | Silencio deliberado del episodio (CLAUDE §6) | — | — | nada |
| «¿Qué pasó entre esas dos respuestas?» | Carta que se abre | El papel rompe el silencio | `E/carta-desdobla` | mesa | ChatGPT |
| «En agosto de mil ochocientos cincuenta y tres publicó dos cartas» | Periódico que se abre | Otra materia de papel (hoja fina de diario frente a carta gruesa): distingue el documento público | `E/e3-09-periodico` | mesa | **nuevo** |
| «probablemente recibió» | Hoja | Tercer papel | genérico `hoja` | mesa | ChatGPT |
| Acta de Novoa, CONTINÚA | Sello seco | Marca del corrector, igual en las tres actas | `E/sello-acta` | sello | ChatGPT |

### ESC 4 · Dos cartas al ministro

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| Carta de enero | Carta que se abre | | `E/carta-desdobla` | mesa | ChatGPT |
| Final de la cita «me los firmara de preferencia» | Firma | El trazo al terminar la cita | `E/pluma-firma-limpio` | mesa | ChatGPT |
| «En junio» | Segunda hoja | | `E/hoja-fina-limpio` | mesa | ChatGPT |
| Respiro de las tres etiquetas | Cuervo quita el lápiz | Respiro de mascota | `E/lapiz-cuervo` | mascota | ChatGPT |
| Fichas de los coroneles (cadenas y lentes) | Cadena y lentes por ficha | La exageración acordada se oye igual que se ve | `S/30-cadena-oro`, `S/48-lentes-a/b` | mascota | compartido-ES |
| Recorrido de la cámara por el grabado de 1855 | (opcional) carroza y alas, tenue, bajo la voz; sale antes de «Fíjate» | Animación temporal de una imagen fija (cap. 1); **oír**: si vuelve literal la sátira, se quita | `E/e3-07-carroza-gallinazos` | tenue | **nuevo**, opcional |
| «Fíjate en el cigarro» | **Nada** | La palabra ya señala (cap. 1); un acento ahí sería gag | (`E/e3-08-cigarro` no se usa) | — | nada |

### ESC 5 · Cuánto se reconoció y a quién fue a parar

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| «Una cayó en junio. La otra, en octubre» | Reloj hasta el plazo; se detiene en la cuenta | Vectorización hacia la fecha (cap. 1) | `E/reloj-plazos` | tenue | ChatGPT |
| «Miremos otra vez las dos pilas del comienzo» | La pila chica, otra vez | Recurrencia del motivo | `E/e3-03-pila-asienta` | golpe −4 dB | **nuevo** |
| «buscó los nombres de los tenedores… registros de los notarios» | **Vales que se cuentan**, textura baja | El trabajo de archivo de Quiroz, laxo (linealiza, no sincroniza) | `E/e3-04-vales-cuenta` | tenue | **nuevo** |
| «unos dieciséis» (regla de cien casillas) | Nada encima de la cifra; casillas sin tic por casilla | Mickey-mousing de 16 tics taparía la cifra | — | — | nada |
| «Los papeles acabaron concentrados en pocas manos» | **Vales que se amontonan** | Un gesto: el papel se junta | `E/e3-05-vales-amontonan-a` | mesa +3 dB | **nuevo** |
| Palabra del episodio «los consolidados» | Música (audiovision-2); después una sola hoja | | `E/hoja-fina-limpio` | mesa | ChatGPT |
| Acta de Torrico, CONTINÚA | Sello seco | Anempatía de la serie | `E/sello-acta` | sello | ChatGPT |
| Pausa después de «Al aprobarlos, el Estado asumió la obligación de pagarlos» | **El clímax: los vales caen como deuda** | El encuentro fuerte del episodio, preparado por la cuenta y el amontonamiento; mismo material que la pila de la ESC 0 | `E/e3-01-deuda-golpe-a` (o `-b`) | golpe +4 dB (ver §4.2) | **nuevo** (2 variantes) |

### ESC 6 · La defensa de Echenique

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| «Echenique publicó su defensa» | Libro que se abre | | `E/folio-abre` | mesa | ChatGPT |
| «en manos de unos cuantos» | Vales que se amontonan (la otra toma) | Recurrencia: el mismo gesto que en la ESC 5, más chico | `E/e3-05-vales-amontonan-b` | mesa | **nuevo** |
| Acta de Echenique, CONTINÚA | Sello seco | Igual que las otras actas | `E/sello-acta` | sello | ChatGPT |
| Gato sorprendido (fondo ocre) | Nada | La sorpresa es visual; un sonido la volvería chiste sobre la contradicción | — | — | nada |
| Pausa después de «la grava en un engranaje» | Grava que traba el engranaje, una vez | Un único golpe mecánico; la serie ya tiene su engranaje que se traba | `E/grava-engranaje` (pasa-altos en la mezcla) o `compartido/audio/sfx/traba` | golpe | ChatGPT / compartido |

### ESC 7 · Quién lo contó y hacia dónde fueron los vales

| Momento (ancla) | Qué suena | Por qué | Archivo | Cat. | Estado |
|---|---|---|---|---|---|
| Final de «…*La deuda defraudada*» | Libro que se cierra | Gramática de la serie: el libro se cierra | `E/libro-cierra` | mesa | ChatGPT |
| «Nos queda una carta en la mesa» | Carta | | `E/carta-desdobla` | mesa | ChatGPT |
| «lo envió a Londres» (el pliego recorre el riel) | Tics del riel y una hoja al llegar; sin mar | La música (`ep3-cierre`) lleva el viaje; un mar sería literal (CLAUDE §4: «el sonido cuenta el camino») | genéricos `tic`, `hoja` | mesa | — |
| La pregunta final | **Nada**: punto evitado | El clímax ya pasó; la pregunta queda abierta | — | — | nada |
| Negro: las mascotas salen | Pasos del gato, uñas del cuervo | Foley chico bajo la entrada del tema | `E/e3-11-gato-pasos` (reemplaza `pasos-gato`), `E/pasos-cuervo` | mascota | **nuevo** / ChatGPT |

### 2.1 Reservas para el guion v5

- **El Congreso.** El v4 no lo tiene. Si el v5 muestra el Congreso (la ley de 1850, una votación, la deuda reconocida), queda
  `A/15-congreso-lima-1850` (bucle a −30 LUFS) y `E/e3-10-campanilla` (la campanilla del presidente de la cámara, un punto de
  decorado sonoro, cap. 3: una sola vez). Sin el Congreso en pantalla, no se usan: serían sonido sin imagen que lo ancle.
- **Hacienda.** Si el v5 abre una ventana de hacienda en la ESC 1, el ganado va dentro de ella; no se generó un ambiente rural
  porque el Ep. 1 y el Ep. 2 solo tienen grabaciones del catálogo (`e2-03-valle-costa`, licencia del Ep. 2).

### 2.2 Las anclas en el borrador del guion v5

Al cerrar este documento apareció `guion-v5.md` (sin cerrar). Los momentos sonoros siguen ahí; cambian algunas frases:

| Efecto | Ancla en el v5 | Nota |
|---|---|---|
| Sello de aprobación (ESC 3) | «Días después, el gobierno aprobó el expediente. [PAUSA 0,8s]» | Cabe entero en la pausa (0,62 s) |
| Ganado (ESC 1) | «…el ejército se llevó el ganado de tu hacienda para alimentar a la tropa. [PAUSA 0,5s]» | Pausa corta: entra en la pausa y sale bajo la voz (`cuida_voz`) |
| La pila vuelve (ESC 5) | «…reconocidos en vales que el Estado tendría que pagar. [PAUSA 0,5s]» | |
| Vales que se cuentan (ESC 5) | «…en los registros de los notarios quién recibió los vales.» | Textura bajo la frase, sale antes de «De cada cien» |
| Vales que se amontonan (ESC 5) | «Los vales terminaron concentrados en pocas manos. [PAUSA 0,4s]» | Pausa de 0,4 s: usar solo el primer barrido de `-a` (0–0,4 s) |
| **Clímax** (ESC 5) | «…y parte de esos vales acabó en manos de los consolidados. [PAUSA 1,5s]» + respiro de 1,5 s (pila de 24, regla de 16 y acta de Torrico juntas) | La frase «Al aprobarlos, el Estado asumió…» ya no está; el golpe va en este respiro, el que junta la respuesta |
| Grava (ESC 6) | «…la traba, como grava. [PAUSA 0,5s]» | |
| Cigarro (ESC 4) | «…y él va fumando un cigarro carísimo.»; «Fíjate en el cigarro» pasa a la pantalla | Sigue sin sonido (§1) |

### 2.3 Los genéricos del motor para el Ep. 3 (propuesta para `FAMILIAS`)

Hoy `sonido_spotting.FAMILIAS` reemplaza los genéricos por las variantes del Ep. 1, casi todas del catálogo (§5). Para no
depender de volver a bajarlas, el Ep. 3 puede usar sus propios archivos de Mirelo:

| Genérico | Ep. 3 |
|---|---|
| `hoja` | `hoja-fina-limpio`, `folio-abre`, `carta-desdobla` |
| `pluma` | `pluma-firma-limpio` |
| `sello` | `sello-acta` (los CONTINÚA: siempre este, como `SELLO_SECO`) |
| `tic` (solo) | `34-chinche-a…e` (compartido-M) |
| `tic` (ráfaga) | `35-clic-madera-a…d` (compartido-ES) o la misma chinche con −6 dB |
| `golpe` | `e3-03-pila-asienta` solo donde el plan lo pida; si no, `traspaso-gestor` |
| `monedas` | `17-monedas-madera-a` (compartido-ES) |

## 3. Qué se generó

Todos con `mirelo_text_to_audio`, el 4 de diciembre de 2026 (07:35–07:43 UTC). Mirelo entrega MP3 mono a 44,1 kHz. Proceso (el
del Ep. 1, `recursos_sonido_2026-12-03` §2): tramo elegido midiendo; pasa-altos de 2.º orden (30–80 Hz) para quitar corriente
continua y retumbo subsónico; sin silencio inicial (recorte a 40 dB bajo el pico, 3 ms de margen); entrada de 4 ms; salida de
30 ms (120 ms si es un corte de una toma más larga); pico a −1,5 dBFS; **estéreo** 44,1 kHz, MP3 192 kb/s.

### 3.1 Elegidos

Medidas del archivo final con el mismo decodificador del proyecto: duración (s), LUFS integrado, pico verdadero (dBFS, ffmpeg
`ebur128=peak=true`), nivel400 (máximo RMS en ventanas de 400 ms, lo que usa `sonido_spotting.volumen`). La mezcla fija el nivel
por categoría; el pico no pasa de −6,2 dBFS salvo excepción declarada.

| Archivo (`E/`) | Job de Higgsfield | Prompt (literal) | Tramo y tratamiento | Dura | LUFS | Pico | nivel400 |
|---|---|---|---|---|---|---|---|
| `e3-01-deuda-golpe-a` | `67e8b2c6-1a17-403f-82dd-b47af6cd2242` (4 s) | «Close foley in a quiet room: a tall stack of bundled paper vouchers dropped all at once onto a heavy oak table. One dense, weighty thud of paper mass with a dry wooden knock, then the bundles settle with a brief soft paper rustle, then silence. No metal, no bass boom, no rumble, no music, no voices.» | 2,05–3,45 s (dos impactos: el grave y el de cuerpo entero, 0,19 s después, y la cola), HP 30 Hz | 1,40 | −22,5 | −1,8 | −22,9 |
| `e3-01-deuda-golpe-b` | `9714badb-7375-4010-908d-e6bc40c01fd3` (3 s) | «large stack of paper bundles dropped on a wooden table, loud heavy paper thud, close foley» | 2,35–3,00 s (dos golpes densos, 0,29 s entre ellos); **la cola la corta la propia generación** al final del archivo: salida de 120 ms | 0,65 | −16,4 | −1,8 | −17,1 |
| `e3-02-sello-peso-a` | `084652ec-68aa-434e-bbf9-9bf04a57a1b5` (2 s) | «Close dry foley: one heavy wooden hand stamp pressed down hard on a thick stack of documents on a solid oak desk. A single firm, deep, compact thump with a short wooden knock, no ring, no echo. Only one strike, then silence. No music, no voices.» | 0–0,62 s: el primero de cuatro golpes, un solo ataque con caída limpia, HP 30 Hz | 0,62 | −18,2 | −1,8 | −20,3 |
| `e3-02-sello-peso-b` | `43bb1d99-a1c6-4bd3-b466-ab89c82b9bac` (2 s) | «wooden rubber stamp slammed hard on paper on a wooden desk, loud sharp office thud, close foley» | 0,55–1,17 s: el segundo de cuatro (el más fuerte), HP 30 Hz | 0,60 | −20,4 | −1,8 | −22,9 |
| `e3-03-pila-asienta` | `67e8b2c6-…` (la misma toma que `deuda-golpe-a`) | ídem | 0,45–1,00 s: el impacto chico de la toma | 0,55 | −16,2 | −1,8 | −16,9 |
| `e3-04-vales-cuenta` | `4a8794ee-e5c5-4b8e-a783-8d0c6965a6b3` (6 s) | «Close foley: a clerk counts a stack of stiff old paper vouchers by hand, flicking them one by one at a steady pace, crisp dry paper flicks in a quiet room. No voices, no counting aloud, no music.» | entera, HP 40 Hz. 23 golpes detectados, irregulares (más densos en 0–1,4 s y 4,0–4,4 s): textura, no reloj | 5,99 | −26,5 | −0,3 ¹ | −26,4 |
| `e3-05-vales-amontonan-a` | `4e18c7bd-2831-4be1-837d-099c32a89e44` (4 s) | «papers and folded envelopes tossed one after another onto a growing pile on a desk, loud close paper rustle foley» | 0–1,85 s (un barrido de 0,3 s y un segundo en 0,64–0,79), HP 40 Hz | 1,85 | −23,1 | −1,6 | −21,9 |
| `e3-05-vales-amontonan-b` | `72604d55-b89c-4bfe-ab4f-21b61935fa3e` (5 s) | «Close foley: many paper documents, folded vouchers and small bundles are swept across a wooden table by hand and pile up on top of each other, sliding paper and soft landings, a growing pile. No voices, no music.» | 0–1,6 s (seis contactos), HP 40 Hz. Venía muy débil (pico −42 dBFS antes de normalizar): **oír** el ruido de fondo | 1,60 | −25,6 | −1,5 | −28,8 |
| `e3-06-ganado-arreo` | `cc984546-6593-4eb4-aec1-ac56d0df7d57` (7 s) | «A small herd of cattle driven away along a dirt road in the countryside: hooves on dry earth, several cows lowing, moving away into the distance. Outdoors, early nineteenth century, no human voices, no engines, no music.» | entera, HP 30 Hz. Cascos rítmicos claros; los mugidos **no se distinguen** en el espectrograma (armonicidad 23 %): **oír** | 6,99 | −24,7 | −1,7 | −21,5 |
| `e3-07-carroza-gallinazos` | `fec234a0-c82c-425b-a327-0d2112424003` (6 s) | «An old wooden horse-drawn carriage rolling slowly over cobblestones with creaking wooden wheels and axle, while large vultures flap heavy wings close by. No horse neigh, no voices, no music.» | entera, HP 30 Hz. Golpes de rueda y textura; **oír** si hay alas | 6,00 | −25,4 | −1,8 | −19,7 |
| `e3-08-cigarro` (no se usa, §1) | `69d644e8-662c-4355-935c-0ba64d026e21` (3 s) | «close up of a burning cigar being puffed, soft crackling of tobacco embers» | 0,9–2,2 s, HP 60 Hz: dos chasquidos agudos sobre un piso grave | 1,30 | −29,6 | −1,3 | −33,6 |
| `e3-09-periodico` | `86a30fcb-cf03-4b80-bd48-f3a5a1654a44` (3 s) | «A large sheet of nineteenth-century newspaper unfolded and snapped open with both hands, crisp rustle of thin paper, close and dry. A single gesture. No voices, no music.» | 1,95–2,95 s (el tramo agudo: centroide 3–6 kHz; los primeros 1,1 s son golpes graves que no suenan a papel), HP 80 Hz | 1,00 | −23,6 | −1,2 | −27,3 |
| `e3-10-campanilla` (reserva v5) | `2b96d0c0-7b07-4493-8b3c-a0ebafe7b7c9` (2 s) | «small brass hand bell ringing, two rings, clear bright ding ding, indoor hall» | 0,2 s–fin, HP 60 Hz. Tono estable en 1841 Hz (es la campana) | 1,80 | −11,5 | −1,2 | −13,9 |
| `e3-11-gato-pasos` | `b682dea9-3f51-4b50-8df4-b9901a0817ac` (3 s) | «a small cat walking away on a wooden table, soft padded paw steps, close foley» | 0,9 s–fin, HP 40 Hz: cuatro contactos suaves | 2,10 | −23,1 | −1,8 | −24,1 |

¹ Pico verdadero −0,3 con pico de muestra −1,77: sobreoscilación entre muestras del MP3. No importa en la mezcla (el volumen
lo deja bajo −6,2 dBFS), pero si se usa suelto, bajarlo 1,5 dB.

**El ambiente compartido.**

| Archivo (`A/`) | Job | Prompt | Tratamiento | Dura | LUFS | Pico | Empalme |
|---|---|---|---|---|---|---|---|
| `15-congreso-lima-1850` | `8e0e443f-cfc3-42a2-b55c-bfb8cab5e2d0` (30 s) | «Interior ambience of a mid nineteenth century legislative chamber in Lima: low indistinct murmur of many men, wooden benches and chairs creaking, papers shuffled, occasional distant footsteps on a wooden floor, high-ceilinged stone hall. No intelligible words, no bell, no applause, no modern sounds, no music. Even and continuous from start to end.» | Tramo 2,5–24,5 s, elegido para que el nivel de la cola (23,0–24,5 s) y el de la cabeza (2,5–4,0 s) coincidan (diferencia medida: 0,08 dB); después `sonido_spotting.prepara_bucle(…, 1.5)`: fundido cruzado de potencia constante de 1,5 s, −30 LUFS, MP3 128 kb/s; registrado en `bucles.json` (huella `c695f4500448f349`) | 20,50 | −30,45 | −11,4 | ver abajo |

**Cómo se midió el empalme.** Nivel en ventanas de 250 ms cada 125 ms en el último segundo y el primero del bucle, relativo a la
mediana del archivo: de −2,7 a +0,7 dB (rango del archivo entero en ventanas de 1 s: 4,0 dB); salto de muestra en la unión,
0,0014. Con el primer tramo (el archivo entero) el empalme pasaba de +3,9 a −3,5 dB en un segundo: se notaba como una caída;
por eso se recortó. Para comparar, `14-murmullo-juicio` del Ep. 1 mide de −0,8 a +1,0 dB. **Es un murmullo de hombres por
diseño (walla)**: hay que **oír** que no se entienda ninguna palabra.

### 3.2 Los de ChatGPT, limpiados

Los originales quedan intactos (su `sha256` está en `sonido_v4.json`). Las copias `-limpio` llevan pasa-altos de 40 Hz (quita la
corriente continua, que hace un golpe grave cuando el volumen sube o baja en rampa), pico a −1,5 dBFS y estéreo.

| Archivo (`E/`) | Defecto del original | Dura | LUFS | Pico | nivel400 |
|---|---|---|---|---|---|
| `hoja-fina-limpio` | DC −0,0026 | 2,00 | −23,1 | −1,3 | −25,2 |
| `pluma-firma-limpio` | DC −0,0062 | 3,00 | −24,4 | −1,8 | −22,5 |
| `traspaso-funcionario-limpio` | DC −0,0096 | 2,00 | −29,1 | −1,5 | −26,4 |
| `traspaso-vendedor-limpio` | DC −0,0044 | 2,00 | −31,3 | −1,4 | −32,4 |

No se limpiaron (se probó y se borró): `grava-engranaje` (con pasa-altos de 120 Hz queda un soplo parejo: el retumbo era el
sonido; usar el original con pasa-altos suave en la mezcla, o `compartido/audio/sfx/traba`) y `pasos-gato` (después del sonido
armónico no quedan pasos: se reemplaza por `e3-11-gato-pasos`). `pila-vales` se reemplaza por `e3-03-pila-asienta`.

Otra observación medida: casi todos los efectos de ChatGPT son **texturas parejas de 2–3 s**, sin un gesto con ataque
(`traspaso-vendedor`, `pluma-firma`, `hoja-fina`, `folio-abre` tienen la envolvente plana; solo `sello-acta`,
`traspaso-funcionario` y `traspaso-gestor` atacan al principio). En la mezcla conviene recortarlos a 0,4–0,8 s alrededor del
punto más fuerte; **oír**.

### 3.3 Descartados (medidos, no guardados en el repo)

| Pedido | Job | Por qué |
|---|---|---|
| Pila (1) | `af6e1f1d-5d84-4f96-b13f-60ac56ff2f85` | sin golpe: soplo continuo a −34 dB |
| Pila (2) | `15a97820-120a-4128-95a6-1885c1776167` | casi mudo (−56 LUFS) |
| Pila (3) | `e5babfee-da0f-43e9-968d-d18942b3371a` | golpes agudos y delgados a −28 dB; quedó `e3-03` de la toma del clímax |
| Pila (4) | `39dcd495-0e90-4a35-be56-383abc81bcad` | casi mudo (−57 LUFS) |
| Clímax, libro mayor | `68628dbc-ef7d-4e83-aeb5-c9ed02f38835` | retumbo grave continuo (armonicidad 86 %), no un golpe |
| Sello con sala | `5c42409c-29e3-4ff6-911b-7ce378cf0849` | retumbo grave continuo (84 %) |
| Cigarro (1) | `4a7a6e9f-6541-4215-aa9a-ce34896c3b6c` | retumbo grave (centroide 300–1600 Hz), sin chasquidos |
| Campanilla (1) | `8c51100e-6be2-45d6-bd01-fd2d873b1e34` | sin campana: ruido parejo a −43 dB |

**Lección para los próximos prompts de Mirelo:** los prompts largos con palabras de peso («heavy», «deep», «weighty») y muchas
negaciones dieron retumbos o silencio (5 de 8 fallos); los cortos y concretos («stack of paper dropped on a desk, loud close
paper slap») salieron mejor. Mirelo casi nunca da «un solo golpe»: da tres o cuatro, y se elige uno midiendo (como en el Ep. 1).

## 4. Escucha objetiva

### 4.1 Qué se midió

Scripts propios en el directorio temporal de la sesión (no en el repo, como en el Ep. 1): duración y LUFS (pyloudnorm, mismo
decodificador `-ac 2` que `musica_spotting.decodifica`), pico de muestra y pico verdadero (ffmpeg `ebur128`), nivel400, silencio
inicial y final (40 dB bajo el pico), corriente continua, muestras recortadas (ninguna en ningún archivo), **tonos estables**
(espectro medio de Welch: el pico más prominente entre 300 Hz y 12 kHz, cuánto sobresale de su entorno de ±200 Hz y en qué
porcentaje de cuadros), **armonicidad** (autocorrelación entre 80 Hz y 1 kHz en cuadros con energía: voz, música o retumbos la
suben), centroide espectral por tramos de 0,25 s (papel y brasas son agudos; los retumbos, graves), envolvente cada 50 ms con
golpes detectados, y espectrograma (`showspectrumpic`, escala de frecuencia logarítmica).

### 4.2 Resultados

- **Voces:** ningún efecto nuevo tiene la firma de voz (armonicidad sostenida con formantes en el espectrograma). La armonicidad es
  0 en 11 de 14 y baja en `carroza` (0,8 %); la campanilla da 80 % porque es una campana. **No puedo descartar voz de oído**;
  no hay detector de voz instalado (Silero no está). El congreso es un murmullo de hombres a propósito.
- **Música:** ningún tono estable en los efectos nuevos (prominencia máxima 12,5 dB, en `sello-peso-b`, sin persistencia en
  ningún cuadro), salvo la campanilla (29,6 dB en 1841 Hz, toda la duración: es su nota).
- **Artefactos:** `vales-amontonan-a` y `-b` muestran líneas horizontales tenues entre 2 y 6 kHz en el espectrograma (≤ 9,4 dB
  sobre su entorno, −49 a −53 dBFS): **oír** si se oyen como silbido. Ninguna corriente continua (|DC| ≤ 0,0004) ni recorte.
- **El clímax y la pila:** `deuda-golpe-b` es el más denso (−16,4 LUFS en 0,65 s); `-a` es más largo y tiene cola (1,40 s). El
  plan de §2 propone `-a` (preparado, con aire) y `-b` como alternativa más seca. Para que el clímax sea «el encuentro fuerte»
  con un tope de −6,2 dBFS, sugiero la categoría `golpe` con +4 dB (llega a −22 dBFS de nivel400, 4 dB sobre la pila); si se
  quiere más, declarar una excepción en `PICO_EXCEPCION` como el derrumbe del Ep. 1. Decisión de oído.

### 4.3 Mono contra estéreo

Los 20 MP3 de ChatGPT y las salidas crudas de Mirelo son **mono**. `musica_spotting.decodifica` y `sonido_spotting` decodifican
con `ffmpeg -ac 2`, que reparte el mono a −3 dB por canal (medido: pico 0,50 → 0,35 en `pila-vales`). Consecuencia: los niveles
que el método del Ep. 1 calcula para esos archivos salen 3 dB por encima de lo que suenan en el navegador (que reproduce el
mono a nivel completo en los dos lados). Los efectos nuevos y los `-limpio` se guardaron en **estéreo** para evitarlo. Para los
mono de ChatGPT hay dos salidas: convertirlos a estéreo (cambia su `sha256` registrado) o que la mezcla lo compense. No lo decidí.

## 5. Qué falta y qué decide Gerson

1. **Oír** las marcas «oír» de §3 y §4 (en particular: el congreso sin palabras, los mugidos del ganado, las alas de la carroza, el
   silbido de los amontonados) y elegir entre las dos variantes del clímax (`e3-01-…-a/b`) y del sello (`e3-02-…-a/b`).
2. **El spotting** (después de la voz nueva): pasar §2 a un `sonido_construir.py` del Ep. 3 con las anclas de texto de la voz v5.
   Dos cambios de código que no hice (fuera del encargo): `sonido_spotting.ruta_sfx`/`ruta_amb` y `estilo/recursos.ts` solo
   buscan en `public/compartido/audio/`; los efectos del episodio están en `public/videos/003-…/sonido/higgsfield/`. Hay que
   darles una ruta del video (como `delVideo()`), o copiar a `compartido` lo que se elija. Y `FAMILIAS` es del Ep. 1: el Ep. 3
   necesita las suyas (§2.3).
3. **Catálogo de Epidemic Sound** (pendiente desde el Ep. 1, `recursos_sonido_2026-12-03` §7.4): si se usan los compartido-ES de
   §2 (monedas, cadena, lentes, clics, tono de sala de la mesa), la regla de la herramienta pide **volver a bajarlos para el
   Ep. 3** (no cuesta créditos). No los bajé: es la decisión abierta de Gerson. El plan de §2 se puede montar sin ninguno
   (todas las filas tienen una opción de Mirelo menos monedas, cadena y lentes).
4. **Licencia de Mirelo** para uso comercial en YouTube: `[VERIFICAR]`.
5. **v5:** el Congreso y la hacienda (§2.1).

## 6. Créditos y tiempo

| Concepto | Créditos | Cómo se midió |
|---|---|---|
| Mirelo, 22 generaciones (100 s pedidos) | 25,75 | `transactions`, líneas «Sound Effects» de 07:35:56 a 07:42:49 UTC (0,25 por segundo) |
| Catálogo | 0 | no se usó |

Saldo al empezar: 2626,01 (`balance`). La cuenta la usaban otros agentes a la vez (líneas de GPT Image, Kling y Seedance en el
mismo minuto), así que el gasto propio se mide por línea y no por diferencia de saldo. Tiempo humano: ninguno. Tiempo del
agente: sin medir con precisión (las generaciones van de 07:35 a 07:43 UTC; la lectura previa y la medición, aparte). Render:
ninguno.

## Elección de variantes (4 de diciembre, por medidas; Gerson delegó la elección)

- **Clímax: `e3-01-deuda-golpe-a`.** Tiene la cola entera (1,40 s: golpe, asiento y silencio), mientras que en la `-b` la
  generación corta la cola en 120 ms y el golpe termina en seco. Además sale de la misma toma que la pila de la ESC 0
  (`e3-03`): el clímax es el mismo sonido que el espectador oyó al principio, ahora grande (rima sonora, audiovision). La `-b`
  es 6 dB más fuerte, pero el nivel se fija en la mezcla (+4 dB, §4.2); la forma no se puede arreglar.
- **Sello: `e3-02-sello-peso-a`.** Es un solo ataque con caída limpia y grave («el Estado que se obliga»), y es 2,2 dB más
  fuerte en LUFS que la `-b` con el mismo pico. La `-b` es el más fuerte de cuatro golpes seguidos, más seco y «de oficina»:
  le quita peso al último sonido antes del silencio de Novoa.
- Las `-b` quedan en el repositorio como reserva.
