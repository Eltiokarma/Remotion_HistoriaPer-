# sh03 · El sillón de 250 000 pesos · V1 · AV-1, el guion sonoro (silla SONIDO)

2026-12-11. Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). Leídos: `FLUJO_SHORTS.md` §3 (V1), `biblia.md`,
`v1/guion.md` y `v1/voz_trabajo.txt`, en la versión que ya trae los reparos del Escribano.
**Todo es medido; nadie escuchó la toma.** Los tiempos salen de ElevenLabs Scribe sobre el archivo final (±0,05 s).

## 1. La toma de trabajo

**Archivo:** `voz/sh03_v1_voz.mp3`. Es la voz con los silencios del guion ya puestos.

**Voz y ajustes:** Joder Jolines con el ajuste B: `sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, `stability 0.35`,
`similarity_boost 0.8`, `style 0.35`, `es`.

**Cómo se armó:**
- **Toma principal:** una sola toma con todo el texto.
- **Tramo del golpe:** se regeneró aparte. Hay corte a los dos lados (C1 y C2), así que se puede hacer una toma por tramo,
  como en `scripts/narracion.py`.
  - En la toma entera, el golpe aceleraba un 29 % en sílabas por segundo.
  - La regla del guion es regenerar si acelera más de un 15 %.
  - El tramo nuevo se hizo con `speed 0.85` y con la frase anterior y la siguiente como contexto (`previous_text` y
    `next_text`), para que la entonación siga a la toma principal.
  - Quedó en +7,7 %.
- **Silencios:** se metieron con el aire de la propia toma. No hay silencio digital.
- **Normalización:** −16,0 LUFS, pico −2,8 dBFS, LRA 4,0 LU. La toma salió de ElevenLabs a −22,2 LUFS: se subió 7,2 dB y se
  usó un limitador de picos.

**La primera toma, con el texto viejo:** se generó antes de los reparos del Escribano y quedó descartada. No está en el repo.
Cambiaron tres frases que están repartidas por todo el texto, así que se rehízo la toma entera: así no se mezclan tomas
dentro de un mismo tramo.

**Cotejo:**
- **Scribe:** el 100 % de las palabras coincide con el guion.
- **faster-whisper `small`:** el 99 % coincide. Tiene dos dudas:
  - oye «se **los** sacaban», donde el guion y Scribe dicen «lo»;
  - escribe «1678» sin el «mil», un error de transcripción de cifras.

  Las dos son para comprobar al oído.

**Otros archivos:**
- `voz/palabras.json`: las palabras con sus tiempos.
- `voz/tiempos.json`: las frases con sus tiempos.
- `voz/cotejo.json`: el cotejo con Scribe y con whisper.
- `voz/generacion.json`: las peticiones a ElevenLabs y el montaje.

### Medidas que pidió Mairena

| Qué | Medido | Meta | Estado |
|---|---|---|---|
| Fin de «al año» (tope del contexto) | **14,14 s** | ≤ 12 s | **Pasa del tope por 2,1 s.** Dos razones: «adulto debía pagar» suma palabras, y las cifras dichas en letras (1696 y 250 000) duran más que lo que se estimó. Lo decide Mairena o Dirección. Sonido no recorta la voz |
| Aceleración del golpe frente al resto | +7,7 % en sílabas/s (6,88 contra 6,39) | ≤ 15 % | Cumple, con el tramo regenerado. La toma entera daba +29 % |
| Pausa real antes del golpe | **1,60 s** | 1,5 s | Cumple. La toma sola dejaba 0,21 s de aire |
| Respiro después del golpe | 1,16 s | 1 s | Cumple |
| Duración de la voz con los silencios y la cola de 2 s | **53,58 s** | 45–60 s | Cumple. Con el sello y el empalme, unos 54,3 s |

**Duración de los tramos (voz audible):**
- T1, de «Perú» a «más corta»: 0,10–36,46 s, es decir, **36,36 s**.
- T2, el golpe: 38,06–40,24 s, **2,18 s**.
- T3, de «La venta» a «Lima»: 41,40–51,52 s, **10,12 s**.
- Cola: 51,52–53,58 s.

**Hay que oír un salto posible en el golpe.** El tramo regenerado tiene el brillo un poco más alto que sus vecinos
(centroide espectral de 2,9 kHz contra 2,4–2,7 kHz) y está 1 dB más abajo. Si se oye como otra distancia del micrófono, se
igualan con EQ en V2 o se regenera.

## 2. Tabla de segundos reales por frase (para que Dibujo reajuste las miniaturas)

| Miniatura | Frase | Inicio | Fin | Pausa después | Palabras ancla (segundo de inicio) |
|---|---|---|---|---|---|
| M1 | *(cuadro 0, sin voz)* | 0,00 | 0,10 | — | — |
| M2 | Perú, mil seiscientos noventa y seis. | 0,10 | 2,50 | 0,50 | «1696», 0,90 (la regla entra aquí) |
| M3 | Un comerciante paga doscientos cincuenta mil pesos por ser virrey. | 3,00 | 6,38 | 0,56 | «250 000», 4,28 · «virrey», 6,02 |
| M4 | Debajo, el corregidor cobraba el tributo en su provincia. | 6,94 | 9,88 | 0,40 | «corregidor», 7,78 · «tributo», 8,78 |
| M5 | Cada indio varón adulto debía pagar de cuatro a nueve pesos al año. | 10,28 | 14,14 | 0,38 | «al año» termina en 14,14 |
| M6 | Y ese cargo también se vendía, desde mil seiscientos setenta y ocho. | 14,52 | 18,16 | 0,34 | «1678», 16,68 |
| M7 | Cobraba incluso a los que la ley eximía. | 18,50 | 20,42 | 0,42 | «eximía», 19,94 |
| M7b | Al que no podía pagar, se lo sacaban a la fuerza. | 20,84 | 23,30 | 0,42 | «fuerza», 22,94 (la vara baja aquí) |
| **sin miniatura** | Una revisión de fines de la década de mil setecientos veinte lo descubrió: | 23,72 | 27,28 | 0,32 | «1720», 25,52 |
| M8 | para ganar más, los corregidores llevaban dos cuentas. | 27,60 | 30,58 | 0,34 | «dos cuentas», 30,12 (las cabeceras) |
| M8 | En una anotaban a los indios que cobraban. | 30,92 | 33,00 | 0,32 | «anotaban», 31,44 (la pluma en «COBRÓ») |
| M8 | En la otra, a los que declaraban. | 33,32 | 35,02 | 0,36 | «declaraban», 34,46 (la pluma en «DECLARÓ») |
| M9 | La segunda era más corta. | 35,38 | 36,46 | **1,60 (C1)** | «corta», 36,14 |
| M10 · **GOLPE** | La diferencia se la quedaba el corregidor. | 38,06 | 40,24 | **1,16 (C2)** | «diferencia», 38,18 · «corregidor», 39,64 |
| M11a | La venta de cargos duró hasta mil ochocientos doce. | 41,40 | 44,02 | 0,46 | «1812», 42,88 |
| M11b | ¿Y el comerciante que compró el virreinato? | 44,48 | 46,18 | 0,42 | — |
| M11b | El conde de Cañete nunca se sentó en el sillón. | 46,60 | 49,02 | 0,40 | «Cañete», 47,12 (vuelve el rótulo) |
| M11b | Murió en el viaje, antes de llegar a Lima. | 49,42 | 51,52 | **2,06 (cola)** | «Lima», 51,26 |
| M12 | *(imagen quieta, sin voz)* | 51,52 | 53,58 | — | sello hacia 53,6 |

**Una frase nueva no tiene miniatura.** Es «Una revisión de fines de la década de 1720 lo descubrió» (23,72–27,28 s, 3,6 s).
Tiene dos salidas, y decide Dirección con Mairena y Dibujo:
- adelantar el libro de M8 a 23,72 s, con el rótulo «revisita, fines de la década de 1720»;
- o dibujar una miniatura propia.

## 3. Dónde calla la voz y por qué

| Tramo | Duración | Por qué |
|---|---|---|
| 0,00–0,10 | 0,1 s | Es el cuadro 0: la promesa (el sillón con su precio) se lee antes de que entre la voz |
| Pausas entre frases | 0,32–0,56 s | Son las de la toma, sin tocar. Cada frase lleva una cifra; la pausa deja que la cifra escrita se lea (17 car/s) |
| **C1**, 36,46–38,06 | **1,60 s** | Es la quietud antes del golpe. El silencio funciona si se construyó la expectativa [Chion, cap. 6]: «la segunda era más corta» deja la pregunta (¿y la diferencia?) y el silencio la sostiene. Dura más que cualquier pausa anterior (máximo 0,56 s), así que se oye como decisión y no como respiro |
| **C2**, 40,24–41,40 | 1,16 s | El respiro después del dato más fuerte (`historia/CLAUDE.md` §8, el párrafo audiovisual: planteo, prueba, sentido y respiro). M10 quieto |
| Cola, 51,52–53,58 | 2,06 s | La imagen quieta final: M12 dice sin voz lo que la voz calla («se compraba arriba, se cobraba abajo») |

## 4. El silencio y su motivo

- **C1 es el silencio deliberado del short:** sin voz y **sin música**, 1,6 s antes del golpe (`historia/CLAUDE.md` §6).
  - Queda el aire de la toma, cerca de −80 dBFS, y en V2 el tono de sala de la foja.
  - No es audio a cero: un silencio total puede oírse como un corte técnico [Chion, cap. 3·8].
- **La música no vuelve con la primera palabra del golpe.** Así la frase cae en la voz sola: una palabra rodeada de vacío pesa
  más (es la rarefacción de Chion, cap. 9).
  - Propuesta: la música vuelve **en nota** al empezar «el corregidor», a 39,50 s.
  - El tramo sin música queda en 36,46–39,50 = **3,0 s**, en el tope de §6. Se mide en V2. Si pasa de 3 s, la nota entra en
    «quedaba», a 39,18 s.
- **Las otras ausencias no son silencios:** C2 y la cola llevan música baja (en estado «nota»). El único silencio pleno es C1.

## 5. Síncresis: pocos encuentros, y preparados

La regla: si todo recibe acento, nada destaca (BF30, H15). Hay **dos hit points**. Todo lo demás va suelto, sin sincronía
dura, para que esos dos pesen. Los cuadros son a 30 fps.

| # | Qué | Segundo y cuadro | Qué se acentúa y por qué |
|---|---|---|---|
| **H1 · golpe** | El recuadro rojo se traza sobre la diferencia, con el peso `solemne` | Empieza en «diferencia», **38,18 s (c 1145)**, y se cierra al terminar «corregidor», 40,24 s (c 1207) | Se acentúa **la consecuencia** («se la quedaba»), no la acción de anotar. Un roce de pluma suave dura lo que dura el trazo: es un sonido continuo, no un golpe. La nota de la música (39,50 s, c 1185) cae dentro del trazo, en el sujeto |
| **H2 · sello** | La regla de tinta cierra el anillo y empalma con M1 | Hacia **53,6 s (c 1608)**, después de los 2,06 s de cola | Un tic de pluma, el mismo de la entrada de la regla (0,9 s, c 27). Es el único sonido que se repite al principio y al final: marca el bucle |

**Lo que va suelto, sin acento:**
- la regla entra en «1696» (c 27) con el mismo tic de H2: así el sello se reconoce al final;
- la pluma de M8 raspa bajo «anotaban» y «declaraban», como acción secundaria, a −38 dB o menos.

Nada cae sobre «250 000» ni sobre «a la fuerza»: la vara de M7b baja **sin sonido**.

## 6. Lo que queda fuera de campo

- **Los indios que pagan no se oyen:** ni voces, ni quejas, ni golpes. Inventarles sonido sería representar lo que la fuente
  no describe. La fila de la base es imagen; el sonido se queda en el papel (la pluma y la foja), que es el lugar de la
  doble cuenta.
- **El cobro a la fuerza:** la vara baja en silencio. Un golpe sonoro lo volvería escena de violencia, y la biblia pide que
  nada caiga.
- **El viaje y Lima:** no hay mar, ni barco, ni campanas. Quiroz no da el lugar de la muerte y el sonido tampoco lo especula.
  «Lima» queda como palabra.
- **Monedas:** ninguna (biblia: «no se anima»).
- **El ambiente** es el mínimo, la foja y el aire de la sala. Una extensión chica concentra la atención en el libro
  [Chion, cap. 3·5].

## 7. Lo que queda para V2 (AV-2)

- **Spotting de la música** sobre el animatic, con temp sacado del maestro de la biblioteca. Estados:
  - bajo desde 0,1 s;
  - presente en M7 y M7b;
  - corte en seco al terminar «corta» (36,46 s, c 1094);
  - nota en 39,50 s;
  - nota baja hasta el sello.
- **Música bajo la voz:** queda 20–24 dB por debajo y se sostiene en las pausas de 0,3–0,5 s; si no, bombea (§6).
- **Oír:**
  - si «se lo sacaban» se entiende como «se los»;
  - si el tramo del golpe suena a otra distancia;
  - si «¿Y el comerciante…?» suena a pregunta (whisper la transcribió como frase con coma).

## Lo que no se midió

- Nadie escuchó la toma.
- Las sílabas por segundo son aproximadas: núcleos vocálicos, y los diptongos cuentan uno.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
