# sh03 · El sillón de 250 000 pesos · V1 · AV-1, el guion sonoro (silla SONIDO)

**Versión después de la puerta V1** (2026-12-11). Se aplicaron las líneas [Sonido] de `../../v1_puerta.md`: el tramo T1 se
regeneró sin «desde mil seiscientos setenta y ocho», y todos los tiempos de este archivo se volvieron a medir sobre la toma
nueva.

Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). Leídos: `v1_puerta.md`, `FLUJO_SHORTS.md` §3 (V1),
`biblia.md`, `v1/guion.md` y `v1/voz_trabajo.txt` tal como está ahora («Y ese cargo también se vendía.»).

**Todo es medido; nadie escuchó la toma.** Los tiempos salen de ElevenLabs Scribe sobre el archivo final (±0,05 s).

## 1. La toma de trabajo

**Archivo:** `voz/sh03_v1_voz.mp3`. Es la voz con los silencios del guion ya puestos.

**Voz y ajustes:** Joder Jolines con el ajuste B: `sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, `stability 0.35`,
`similarity_boost 0.8`, `style 0.35`, `es`.

**Cómo se armó.** Son tres tramos, uno a cada lado de los cortes C1 y C2. Hay una toma por tramo, como en
`scripts/narracion.py`.

| Tramo | De dónde sale | Cambió en la puerta |
|---|---|---|
| **T1**, de «Perú» a «más corta» | Toma nueva del 2026-12-11, con el texto actual. Lleva `next_text` = la frase del golpe, para que la entonación quede abierta hacia él | **Sí, regenerado.** Salió «desde 1678» |
| **Golpe**, «La diferencia se la quedaba el corregidor» | El tramo de V1 sin cambios (`speed 0.85`, con `previous_text` y `next_text`) | No |
| **T3**, de «La venta de cargos» a «Lima» | La toma principal de V1, desde «La venta» | No: su texto no cambió |

- **Silencios:** se metieron con el aire de la toma, cerca de −80 dBFS. No hay silencio digital.
- **Normalización:** −16,0 LUFS, pico −2,4 dBFS, LRA 4,3 LU. El montaje salió a −22,6 LUFS: se subió 8,0 dB y se usó un
  limitador de picos.
- La petición de T1 y el montaje están en `voz/generacion.json`.

**Cotejo:**
- **Scribe:** el 100 % de las palabras coincide con `voz_trabajo.txt`.
- **faster-whisper `small`:** el 97,6 % coincide. Tiene dos dudas:
  - oye «se **los acaban**», donde el texto dice «se lo sacaban». Es la misma duda de V1 sobre «lo» o «los»;
  - escribe «virrey nato» por «virreinato», un corte de palabra de whisper.

  Las dos son para comprobar al oído.

**Otros archivos:**
- `voz/palabras.json`: las palabras con sus tiempos.
- `voz/tiempos.json`: las frases, los cortes y los hit points.
- `voz/cotejo.json`: el cotejo con Scribe y con whisper.

### Medidas

| Qué | Medido | Meta | Estado |
|---|---|---|---|
| Fin de «al año» (tope del contexto) | **14,74 s** | ≤ 12 s | **Pasa del tope por 2,7 s**: 0,6 s más que en V1, porque la toma nueva arranca más lenta. Lo decide Mairena o Dirección. Sonido no recorta la voz |
| Aceleración del golpe frente al resto | **+5,0 %** en sílabas/s (6,88 contra 6,55) | ≤ 15 % | Cumple |
| Pausa real antes del golpe (C1) | **1,62 s** | 1,5 s | Cumple. Es la pausa más larga antes del golpe. La siguiente es 0,90 s, después de «a la fuerza» |
| Respiro después del golpe (C2) | **1,16 s** | 1 s | Cumple |
| Duración de la voz con silencios y cola | **53,26 s** | 45–60 s | Cumple. Con el sello y el empalme, unos 54,0 s. Son 0,32 s menos que en V1 |

**Duración de los tramos (voz audible):**
- T1: 0,12–36,12 s, es decir, **36,00 s**.
- Golpe: 37,74–39,92 s, **2,18 s**.
- T3: 41,08–51,18 s, **10,10 s**.
- Cola: 51,18–53,26 s, **2,08 s**.

## 2. Tabla de segundos reales por frase (para que Dibujo reajuste las miniaturas)

| Miniatura | Frase | Inicio | Fin | Pausa después | Palabras ancla (segundo de inicio) |
|---|---|---|---|---|---|
| M1 | *(cuadro 0, sin voz)* | 0,00 | 0,12 | — | — |
| M2 | Perú, mil seiscientos noventa y seis. | 0,12 | 2,54 | 0,66 | «1696», 0,96 (la regla entra aquí) |
| M3 | Un comerciante paga doscientos cincuenta mil pesos por ser virrey. | 3,20 | 6,58 | 0,64 | «250 000», 4,48 · «virrey», 6,20 |
| M4 | Debajo, el corregidor cobraba el tributo en su provincia. | 7,22 | 10,32 | 0,62 | «corregidor», 8,20 · «tributo», 9,22 |
| M5 | Cada indio varón adulto debía pagar de cuatro a nueve pesos al año. | 10,94 | 14,74 | 0,50 | «pesos», 14,04 · «al año» termina en 14,74 |
| M6 | Y ese cargo también se vendía. | 15,24 | 16,82 | 0,48 | «cargo», 15,56 · «vendía», 16,42 |
| M7 | Cobraba incluso a los que la ley eximía. | 17,30 | 19,20 | 0,56 | «eximía», 18,70 |
| M7b | Al que no podía pagar, se lo sacaban a la fuerza. | 19,76 | 22,16 | 0,90 | «fuerza», 21,82 (la vara baja aquí) |
| **sin miniatura** | Una revisión de fines de la década de mil setecientos veinte lo descubrió: | 23,06 | 26,52 | 0,54 | «1720», 24,82 |
| M8 | para ganar más, los corregidores llevaban dos cuentas. | 27,06 | 30,00 | 0,46 | «cuentas», 29,56 (las cabeceras) |
| M8 | En una anotaban a los indios que cobraban. | 30,46 | 32,50 | 0,42 | «anotaban», 30,94 (la pluma en «COBRÓ») |
| M8 | En la otra, a los que declaraban. | 32,92 | 34,60 | 0,46 | «declaraban», 34,02 (la pluma en «DECLARÓ») |
| M9 | La segunda era más corta. | 35,06 | 36,12 | **1,62 (C1)** | «corta», 35,82 |
| M10 · **GOLPE** | La diferencia se la quedaba el corregidor. | 37,74 | 39,92 | **1,16 (C2)** | «diferencia», 37,84 · «quedaba», 38,86 · «corregidor», 39,30 |
| M11a | La venta de cargos duró hasta mil ochocientos doce. | 41,08 | 43,70 | 0,44 | «1812», 42,54 |
| M11b | ¿Y el comerciante que compró el virreinato? | 44,14 | 45,86 | 0,42 | — |
| M11b | El conde de Cañete nunca se sentó en el sillón. | 46,28 | 48,70 | 0,38 | «Cañete», 46,80 (vuelve el rótulo) |
| M11b | Murió en el viaje, antes de llegar a Lima. | 49,08 | 51,18 | **2,08 (cola)** | «Lima», 50,94 |
| M12 | *(imagen quieta, sin voz)* | 51,18 | 53,26 | — | sello hacia 53,3 |

**M6 se acortó.** Ahora dura 1,58 s; antes eran 3,64 s. Si M6 conserva un rótulo con fecha, ya no lo dice la voz: Dibujo lo
quita o decide Dirección.

**La frase sin miniatura sigue abierta** (23,06–26,52 s, 3,5 s). Decide Dirección con Mairena y Dibujo: o se adelanta el
libro de M8 con el rótulo «revisita, fines de la década de 1720», o se dibuja una miniatura propia.

## 3. Dónde calla la voz y por qué

| Tramo | Duración | Por qué |
|---|---|---|
| 0,00–0,12 | 0,12 s | Es el cuadro 0: la promesa (el sillón con su precio) se lee antes de que entre la voz |
| Pausas entre frases | 0,38–0,66 s, y 0,90 s después de «a la fuerza» | Son las de la toma, sin tocar. Cada frase lleva una cifra, y la pausa deja que la cifra escrita se lea. Los 0,90 s después de «a la fuerza» separan el cobro de la revisión de 1720; siguen muy por debajo de C1 |
| **C1**, 36,12–37,74 | **1,62 s** | Es la quietud antes del golpe. El silencio funciona si se construyó la expectativa [Chion, cap. 6]: «la segunda era más corta» deja abierta la pregunta (¿y la diferencia?) y el silencio la sostiene. Dura casi el doble que la pausa más larga anterior, así que se oye como decisión |
| **C2**, 39,92–41,08 | 1,16 s | El respiro después del dato más fuerte (`historia/CLAUDE.md` §8). M10 queda quieto |
| Cola, 51,18–53,26 | 2,08 s | La imagen quieta final: M12 dice sin voz lo que la voz calla |

## 4. El silencio y su motivo

- **C1 es el silencio deliberado del short:** sin voz y **sin música** (`historia/CLAUDE.md` §6).
  - Queda el aire de la toma, cerca de −80 dBFS, y en V2 el tono de sala de la foja.
  - No es audio a cero: un silencio total puede oírse como un corte técnico [Chion, cap. 3·8].
- **La música no vuelve con la primera palabra del golpe.** Así la frase cae sobre la voz sola: una palabra rodeada de vacío
  pesa más (la rarefacción de Chion, cap. 9).
- **La música vuelve en nota en «quedaba», a los 38,86 s (c 1166).**
  - Así el tramo sin música va de 36,12 a 38,86 s: **2,74 s**, dentro de los 1,5–3 s de §6.
  - Con la toma nueva, la nota en «el corregidor», como estaba en V1, daría unos 3,2 s y pasaría del tope. Por eso se adelanta
    a «quedaba», que era la alternativa que ya preveía V1.
  - La nota cae en el verbo de la apropiación, que es la consecuencia (BF30).
- **Las otras ausencias no son silencios:** C2 y la cola llevan música en nota baja. El único silencio pleno es C1.

## 5. Síncresis: pocos encuentros, y preparados

La regla: si todo recibe acento, nada destaca (BF30, H15). Hay **dos hit points**; todo lo demás va suelto, sin sincronía
dura. Los cuadros son a 30 fps.

| # | Qué | Segundo y cuadro | Qué se acentúa y por qué |
|---|---|---|---|
| **H1 · golpe** | El recuadro rojo se traza sobre la diferencia, con peso `solemne` | Empieza en «diferencia», **37,84 s (c 1135)**, y se cierra al terminar «corregidor», **39,92 s (c 1198)** | Se acentúa **la consecuencia** («se la quedaba»), no la acción de anotar. Va con un roce de pluma suave y continuo, que dura lo que dura el trazo: no es un golpe. La nota de la música entra en «quedaba» (38,86 s, c 1166), dentro del trazo |
| **H2 · sello** | La regla de tinta cierra el anillo y empalma con M1 | Hacia **53,26 s (c 1598)**, después de los 2,08 s de cola | Un tic de pluma, el mismo de la entrada de la regla en «1696» (0,96 s, c 29). Es el único sonido que se repite al principio y al final: marca el bucle |

**Lo que va suelto, sin acento:**
- la regla entra en «1696» (c 29) con el mismo tic de H2;
- la pluma de M8 raspa bajo «anotaban» (c 928) y «declaraban» (c 1021), como acción secundaria, a −38 dB o menos.

Nada cae sobre «250 000» ni sobre «a la fuerza»: la vara de M7b baja **sin sonido**.

## 6. Lo que queda fuera de campo

- **Los indios que pagan no se oyen:** ni voces, ni quejas, ni golpes. Inventarles sonido sería representar lo que la fuente
  no describe. El sonido se queda en el papel (la pluma y la foja), que es el lugar de la doble cuenta.
- **El cobro a la fuerza:** la vara baja en silencio. Un golpe sonoro lo volvería escena de violencia.
- **El viaje y Lima:** no hay mar, ni barco, ni campanas. «Lima» queda como palabra.
- **Monedas:** ninguna.
- **El ambiente** es el mínimo: la foja y el aire de la sala. Una extensión chica concentra la atención en el libro
  [Chion, cap. 3·5].

## 7. Lo que queda para V2 (AV-2)

- **Spotting de la música** sobre el animatic, con temp sacado del maestro de la biblioteca. Estados:
  - bajo desde 0,12 s;
  - presente en M7 y M7b;
  - corte en seco al terminar «corta» (36,12 s, c 1084);
  - nota en «quedaba» (38,86 s, c 1166);
  - nota baja hasta el sello.
- **Música bajo la voz:** queda 20–24 dB por debajo y se sostiene en las pausas de 0,4–0,9 s; si no, bombea (§6).
- **Posible salto de timbre en el golpe.** El tramo del golpe se generó aparte y con `speed 0.85`. Sobre la toma nueva, su
  centroide espectral es de 2,16 kHz, contra 1,96 kHz del final de T1 (de 30,5 a 36,1 s) y 2,05 kHz del comienzo de T3 (de
  41,1 a 45,9 s). Es decir, sale un 10 % más brillante que lo que lo precede y un 5 % más que lo que lo sigue.
  - Esta medida usa ventanas de 4096 muestras con mediana sobre el habla. No es comparable con la cifra de V1 (2,9 kHz), que
    se midió de otra forma.
  - En V2 se oye en el celular. Si suena a otra distancia del micrófono o a otro día, primero se prueba una EQ suave (un
    estante agudo de −1 a −2 dB sobre el tramo). Si no alcanza, se regenera el golpe a `speed 0.90` con el mismo contexto y se
    vuelve a medir la aceleración (meta ≤ 15 %).
- **Oír:**
  - si «se lo sacaban» se entiende como «se los»;
  - si «¿Y el comerciante…?» suena a pregunta;
  - si la juntura entre T1, que es una toma nueva, y T3, que es de la toma de V1, se oye. Las separan el golpe y dos
    silencios, así que lo más probable es que no se oiga, pero no se escuchó.

## Lo que no se midió

- Nadie escuchó la toma.
- Las sílabas por segundo son aproximadas: núcleos vocálicos, y los diptongos cuentan uno.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
