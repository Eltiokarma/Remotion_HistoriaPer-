# Flujo de trabajo de los shorts (TikTok, Shorts, Reels)

**v2, diseñado por la mesa de skills, 2026-12-11. Aprobado por Karma el 2026-12-11 con las decisiones del §7.** Reemplaza al v1, que era lineal. Las
propuestas de las nueve sillas están en `flujo/r1_*.md` y `flujo/r2_*.md`; la síntesis es de Dirección. Los skills de cada
silla están en [`SKILLS_SHORTS.md`](SKILLS_SHORTS.md).

## La idea rectora

El trabajo avanza por **vueltas sobre una sola pieza**, no por fases.

- **La biblia** fija la intención del short, y todos trabajan para ella.
- **El tablero** pone a todas las sillas sobre la misma línea de tiempo, cada una en su columna.
- **El animatic** sale del tablero, sube de fidelidad en cada vuelta y es lo único que se revisa.
- **Dirección** cierra cada vuelta con una pregunta de puerta.
- **Karma** aprueba mientras corregir todavía es barato.

## Regla de Karma: cada short es un chisme aparte (2026-12-11)

> «Cada TikTok es un chisme aparte… Cada TikTok, aunque sea episódico, tiene que poder mantenerse por su cuenta… una persona
> puede empezar en el short número 6 y si no tiene el contexto anterior… se va a asquear… Además de mantener la coherencia en
> todos los shorts.»

- **Se sostiene solo.** Quien llega desde videos aleatorios entiende dónde está parado (año, lugar, quién) sin haber visto los
  anteriores. Ningún short da por sabido algo que solo cuenta otro short.
- **Historia completa.** Cada short tiene principio, conflicto y cierre: no termina cortado ni manda a «la próxima parte».
- **Coherencia de serie, sin dependencia.** El orden cronológico y los recursos que se repiten sirven al que ve varios; al
  que ve uno solo no le estorban.
- **Cómo se comprueba.** En V0 cada tarjeta declara su anclaje (qué contexto mínimo da y en qué segundo). En la prueba de
  Karma (V2) se ve el short **suelto**, sin los anteriores, y la pregunta es: «¿sé dónde estoy y me quedo hasta el final?»

## 1. Los artefactos

Todo vive en `historia/videos/shorts/<serie>/<short>/`, por ejemplo `shorts/ep1/sh06/`.

| Archivo | Qué es | Quién escribe |
|---|---|---|
| `biblia.md` | La intención del short, en una página | Cada silla escribe su apartado; **solo Dirección la cambia** |
| `tablero.json` | Una fila por beat y una columna por silla. Fuente única de texto, tiempos, imagen y sonido; de aquí sale el animatic | Cada silla escribe solo su columna |
| `voz-provisional/` y `voz_palabras.json` | Las tomas de trabajo, una por tramo, con los tiempos de whisper | Sonido |
| `miniaturas/` | Siluetas en grises a 360 px | Dibujo |
| Animatic `vN` y su hoja | Composición Remotion que lee el tablero, más una tira en grises a 128 px y la curva de actividad medida contra la declarada | Constructor y Animación |
| `notas_vN.md` | Las notas de la revisión conjunta | Todas las sillas |
| `acta_texto_vN.md` | La revisión del texto, que cierra con «doy fe» o «no doy fe» | Escribano |
| `bitacora.md` | La prueba con personas y su diagnóstico | Enseñar y Plataforma |

**Qué lleva la biblia:**

- intención en una frase, emoción en una palabra, el golpe y dónde calla la voz (Dirección);
- el dato que incomoda, con su página (Rigor);
- la **tarjeta de cinco líneas** (ángulo, escena, dato que se pesa, giro y cierre) y tres ganchos (Mairena, con firma de Dirección);
- el objetivo observable, la pregunta de transferencia y los prerrequisitos (Enseñar);
- la promesa del cuadro 0, el bucle, la duración y la predicción (Plataforma);
- las frases de cambio, constantes, progresiones y la excepción (Estructura);
- el encargo de cada vuelta y el **registro de decisiones**, cada una con su regla (Dirección).

**`tablero.json`, ejemplo mínimo** (una fila; las demás columnas siguen el mismo patrón):

```json
{ "short": "sh06", "filas": [ { "id": "b07", "v": 2, "tiempo": { "entra": 70.2, "sale": 72.4 },
  "texto": { "dice": "Y el rey la perdía otra vez.", "pantalla": "QUINTO, SIN PAGAR", "fuente": "Quiroz, p. 122", "estado": "verificado" },
  "ensenar": { "se_entiende": "el rey pierde dos veces", "senal": "casilla roja" },
  "estructura": { "verbo": "vaciarse", "escala_pct": 40, "tinta_pct": 30, "plano": "detalle", "intensidad": 5 },
  "dibujo": { "afirma": "el mapa se vacía donde se pierde", "dominante_px": 520, "fidelidad": "miniatura" },
  "movimiento": { "peso": "solemne", "px_s": 0, "si_se_quita": "se pierde el foco" },
  "sonido": { "musica": "silencio", "hit": "otra", "motivo": "expectativa antes del golpe" } } ] }
```

Quien cambia una columna sube la versión `v` de la fila y avisa a las sillas afectadas (tabla de impactos de
[`ep1/PROTOCOLO_MESA.md`](ep1/PROTOCOLO_MESA.md)).

## 2. Vuelta S, una vez por serie

- **Dibujo**, con Color y Alineación, hace la hoja de estilo de tinta:
  - 3 grosores y 3 valores;
  - la luz y la sombra de contacto;
  - `TINTA` y `REJILLA` 9:16;
  - una pieza de tinta puesta junto a su lámina de R2.
- **Rigor** e **Inventario** entregan los hechos con página y las hojas de R2.
- **Karma** decide si parece del mismo libro y responde la lista del §6.

## 3. Las vueltas de cada short

Cada vuelta cierra con una **revisión conjunta sobre la misma versión**:

1. Dirección ve la pieza sola y anota dónde se cae.
2. Lee las notas. Cada nota dice el segundo, a quién afecta y su prioridad (rigor > emoción > historia > ritmo > ojo).
3. Decide en la biblia.

**V0 · Intención (palabras)**

- En paralelo, cada silla llena su apartado de la biblia: Mairena con la tarjeta y tres ganchos (escena, dato y paradoja),
  Animación con qué se anima y qué se congela, y Sonido leyendo en voz alta dónde calla la voz. El Escribano revisa **solo la
  verdad**.
- **Puerta:** ¿cabe en una frase? ¿Pasa la prueba de fuego (`direccion-historia` §7)? ¿El golpe es una sola relación que se
  puede mostrar?
- Decide Dirección; después, Karma.
- **Se congela la tarjeta**, con el cierre.

**V1 · Guion y miniaturas**

- Dibujo hace de 8 a 12 miniaturas, más 6 conceptos para el cuadro 0, el proceso y el golpe. Cada una lleva su afirmación.
- Mairena escribe la voz mirando las miniaturas. Si una frase no tiene miniatura, sobra la frase o falta la escena.
- Estructura escribe el verbo y las tres cifras: escala, tinta y plano.
- Enseñar escribe «se entiende» y «señal».
- Sonido genera la **toma de trabajo** apenas llega el texto. Entrega el **AV-1** (guion sonoro): dónde calla la voz, el
  silencio y su motivo, la síncresis y lo que queda fuera de campo.
- **Puerta:** ¿cada beat tiene un sustantivo y un verbo visibles? En grises, ¿es el golpe el cuadro más oscuro y más grande?
- Decide Dirección.

**V2 · Animatic (la puerta grande)**

- El constructor monta las miniaturas sobre la toma de trabajo.
- Animación mide px/s y la curva. Ninguna transición puede tener más actividad que el golpe.
- Sonido hace el **AV-2** (el spotting sobre la imagen, con temp sacado del maestro de la biblioteca) y los hit points.
- Mairena aplica sus cuatro pruebas. El Escribano revisa al oído las escalas 2 a 6 en las filas que cambiaron. Plataforma lo
  ve en el celular y lo compara con su predicción.
- **Prueba de Karma** (decisión del 2026-12-11: la hace él, que es el único de este lado; un agente no cuenta). En el celular y con sonido:
  1. Antes del play y sin sonido: «¿qué esperas?».
  2. Se pausa antes de la última frase: «¿cómo crees que termina?».
  3. Al final: qué pasó, en qué segundo te perdiste o lo habrías pasado, si hubo una frase que no entendiste, el caso nuevo y
     qué más recuerdas.
  4. Nunca «¿te gustó?».
- **Puerta:** ¿la curva medida coincide con la declarada? ¿Karma resuelve el caso nuevo? Si no, Enseñar dice qué silla corrige.
- Decide Dirección; después, Karma.
- Hasta 3 vueltas V2′. Si no pasa, se vuelve a V0.
- **Se congela el guion.** Desde aquí se pueden hacer la voz y la música **definitivas**.

**V3 · Cuadros de estilo**

- Dibujo, Color, Alineación y Tipografía hacen 3 cuadros: el ancla, el proceso y el golpe. Usan los tiempos del animatic y se
  revisan a 360 px y en grises.
- Estructura entrega el color script.
- Animación entrega la tira del golpe (4 a 6 instantes, con el cuadro 0).
- El Escribano revisa la norma de los rótulos.
- **Puerta:** ¿cumplen la hoja de la serie? ¿El cuadro 0 cumple la promesa?
- Decide Dirección; después, Karma.
- Si un cuadro rompe un giro, se reabre solo esa fila.

**V4 · Muestra**

- Sonido genera las tomas definitivas y aplica el **AV-3** (voz). El Escribano coteja palabra por palabra la toma, la fila y el
  subtítulo.
- Un beat que se corre más de 8 cuadros se vuelve a medir.
- El constructor pone las piezas finales en `src/shorts/`. Carga sus skills y los de Dibujo.
- Sonido aplica el **AV-4** (mezcla): voz a −16 LUFS, música 20–24 dB por debajo, fundidos de 6 cuadros o más, y escucha en el
  celular sin mirar.
- Las auditorías van en paralelo. Karma repite la prueba sobre la muestra.
- **Puerta:** pasa el pase final §7, el acta dice «doy fe» y la curva medida cumple.
- Decide Dirección; después, Karma. Recién entonces se hace el render final.

**V5 · Datos (7 días después de publicar)**

- Karma entrega los datos de retención.
- Plataforma los lee contra la línea base y propone **un solo cambio**, que entra en la V0 del short siguiente.

**Si una puerta falla**, se vuelve a la vuelta más baja que lo resuelve, nunca al inicio:

| Falla | Se vuelve a |
|---|---|
| La intención | V0 |
| La pertinencia de una imagen o de una etiqueta | V1 |
| La escala o el ritmo | V2 |
| El acabado | V3 |

## 4. Cuándo ve o escucha algo Karma

| Momento | Qué y en qué formato |
|---|---|
| S | Una pieza de tinta junto a su lámina, en el celular, y las decisiones de serie |
| V0 | La biblia y 3 miniaturas en grises: una página por tanda, unos 2 minutos. «¿Es un ángulo o un tema?» |
| **V2** | El animatic en MP4 de 540 × 960, **en su celular y con sonido**, más el resultado de la prueba, las notas que Dirección rechazó y una línea del Escribano |
| V3 | Los 3 cuadros a tamaño real, en el celular, junto al cuadro del animatic que reemplazan |
| V4 | La muestra en el celular y en altavoz, separando lo medido, lo observado y lo que falta aprobar |
| V5 | Una página de datos y un solo cambio, después de los primeros 2 a 4 shorts publicados |

Karma no recibe guiones sueltos ni auditorías por silla, salvo que los pida.

## 5. Reglas de orquestación

1. **Cada agente invoca sus skills con la herramienta Skill** y los nombra en su entrega. El orquestador lo comprueba en el
   registro. Si un skill no se cargó, la entrega no cuenta y se rehace.
2. **Las sillas se hablan por archivo**: su columna del tablero y `notas_vN.md`. Ninguna silla edita la columna de otra.
3. **Quién decide.**
   - Dirección cierra cada puerta.
   - Cuatro cosas bloquean:
     - una nota de rigor;
     - un «no doy fe» por verdad;
     - un golpe que no es el pico de la curva (Estructura);
     - Karma no resuelve el caso nuevo en la prueba (Enseñar).
   - Dibujo puede devolver la pieza a V1 si la imagen afirma otra cosa que el guion.
   - Una apelación que cita su regla va al árbitro de `producir-episodio`.
   - La mesa en dos rondas (`PROTOCOLO_MESA.md`) queda para las decisiones de serie y las apelaciones.
4. **La voz.** Desde V1 se usan el mismo motor y la misma voz que se publicarán, como toma de trabajo, una por tramo, y se
   regenera cuando cambia el texto. El banco solo sirve si la frase existe tal cual. Nada definitivo antes de V2.
5. **Render.** El animatic se renderiza **siempre** a 540 × 960 o menos (Karma, 2026-12-11: «para que la aprobación sea
   rápida»), uno por short. El render final a 1080 × 1920 espera a V4.
6. Siguen valiendo el rigor, R2 como única fuente (los animatics van en `out/`) y el roadmap en cada puerta de Karma
   (`historia/CLAUDE.md` §1.1).

## 6. Qué cambió respecto del flujo v1

1. Las fases lineales pasan a ser vueltas sobre una pieza que sube de fidelidad.
2. Ya no se aprueba un guion sin imagen: la aprobación B y el congelado del guion pasan al animatic.
3. La voz de trabajo entra en V1. Antes no había audio antes de B.
4. Una biblia y un tablero compartidos reemplazan los informes por silla.
5. La intensidad lleva cifras y se mide en cada animatic.
6. Se agrega la prueba de Karma sin contexto en V2 y en V4.
7. El estilo de tinta se aprueba una vez por serie.
8. Si una puerta falla, se retrocede una vuelta y no al inicio. V5 cierra el círculo.

## 7. Decisiones de Karma (2026-12-11)

1. **La voz: «Joder Jolines» con el ajuste B** (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, `stability 0.35`,
   `similarity_boost 0.8`, `style 0.35`). Karma la eligió el 2026-12-11 entre los prototipos de `ep1/prototipos_voz/`.
   Se descartaron «Narrador Historia Puno» («muy robótico») y «Jolines Narrador» (`av1odf4UIbxJzIjdpKwr`).
   Lo que midieron los prototipos, y vale para todas las voces: el golpe sale acelerado y con poco aire antes. Por eso el
   respiro antes del golpe se escribe en el guion.
2. **El animatic** se renderiza siempre a 540 × 960 o menos, para que la aprobación sea rápida. Es una excepción declarada a
   `historia/CLAUDE.md` §14 (render solo con pedido): el pedido es este.
3. **La prueba** la hace Karma, que es el único de este lado. Reemplaza a las 3 personas.
4. **Un animatic por short.**
5. **Los datos tras publicar (V5)** se quedan como están por ahora.
6. **El flujo queda aprobado.** Se arranca con el Ep. 1 siguiendo las vueltas y sus puertas.
