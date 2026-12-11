# Flujo de los videos largos · ronda 1 · silla del Escribano (verdad y norma)

2026-12-11. **Skill cargado:** `escribidor-escribano`, con la herramienta Skill (existe en la lista; no hizo falta leerlo del disco).
Frase textual, §1: «un texto bien escrito con un dato falso es peor que un texto torpe con datos ciertos». Citaré sus secciones
5 (orden de las escalas), 6 (verdad), 7 (composición), 9.1 a 9.5 (oración), 10.3 (norma), 11 (campo), 12.1 (época),
13 y 14 (cómo trabajan el Escribidor y el Escribano) y 18 (lo que no hace). Leí además: el encargo, `FLUJO_SHORTS.md`,
`r1_escribano.md` de shorts, `historia/CLAUDE.md`, `producir-episodio/SKILL.md`, `lecciones.md` (G21, G22, G25, «Lo que más
se repitió»), `RETOMAR_EP3.md`, `fe_escribano_v6_2026-12-04.md`, `auditoria_guion_escribano_2026-12-04.md`,
`cotejo_v6_cambios_2026-12-04.md`, `002-saqueo-patriota/revision_escribano_v5_2026-12-03.md`,
`005-la-plata-y-el-mercurio/recotejo_parte1_2026-12-01.md` y `auditoria_texto_sellos_2026-12-03.md`.

## 1. Cómo trabaja el oficio en un documental largo

El verificador de un documental no lee un guion terminado: lleva un **registro de hechos** donde cada afirmación tiene su
fuente, y revisa cada versión del corte, no solo la final. Mi skill pide lo mismo con otras palabras: la verdad es la
escala 1 y va primero (§5 y §6); «quien escribió no se da fe a sí mismo» (intro); y el trabajo se hace en pasadas distintas
(§13 y §14). En 18 minutos esto cambia de escala: hay cientos de afirmaciones, así que la unidad de revisión no es el
episodio sino la **afirmación con su fila** (voz, pantalla, fuente con página, estado), y la fe se firma por actos, no por
guion. El texto se juzga **al oído**, porque en el largo lo que se escribe es lo que se oirá (§9.5: «Lee el párrafo en voz alta»).

## 2. Qué falló en los largos ya hechos

- **El cotejo llegó tarde y dos veces.** Ep. 3: la v5 tuvo 2 altas y 22 medias de redacción (`auditoria_guion_escribano_2026-12-04.md`);
  después de la fe de la v6 quedaron 4 frases **[cotejo]** que el escribano no podía cerrar (`fe_escribano_v6_2026-12-04.md`) y
  una, la de «varias docenas», no coincidía con el libro (`cotejo_v6_cambios_2026-12-04.md`). La fe de redacción y la del cotejo
  son dos documentos que se leen en orden; el flujo lineal las serializó (G21).
- **El mismo vicio en cada episodio: dar por sabido lo que la voz no dijo.** Ep. 2: «el rey» seis veces sin nombre, La Fuente
  «el mismo que lo había depuesto», Quiroz presentado al revés (`revision_escribano_v5_2026-12-03.md`, hallazgos 1, 5, 8).
  Ep. 3: «el libro» sin antecedente, «ese dinero», «papeles» con tres sentidos (`auditoria_guion_escribano`, 7, 15). Es la lección
  G2–G5 de `lecciones.md` («Lo que más se repitió», n.º 6) y no se atrapó en la vuelta donde nació.
- **Decir más (o menos) que la fuente en la pantalla.** Ep. 2: la flecha `NO LO LLEVAN A JUICIO` afirmaba lo que la nota 30 no
  dice (hallazgo 3). Ep. 1: citas de `fuentes.md` no literales y rótulos de veedores corregidos solo en el recotejo
  (`recotejo_parte1_2026-12-01.md`). Cada vez, el dato iba en un archivo y la pantalla en otro.
- **Revisé el texto de pantalla en una ronda aparte, sobre otro soporte.** `auditoria_texto_sellos_2026-12-03.md` (Ep. 1) tuvo que
  rehacer sellos que el motor no medía; el escribano no vio los sellos en el cuadro, solo el JSON.
- **El mínimo de 10 palabras (§9.4) chocó con la voz.** La fe v6 lo resolvió a mano: para voz manda CLAUDE §8 (≤ 20–25 palabras)
  y se anotó «Hubo más.» como decisión de dirección. Conviene fijarlo una vez (sección 6).

## 3. Del short al largo

| Del flujo de shorts | Decisión |
|---|---|
| Hoja maestra por pieza con fila = frase + fuente + estado | **Adopto tal cual**, con una fila por afirmación de voz y por rótulo de pantalla, versionada. |
| Escalas repartidas por peldaño (verdad en la 0; compás con voz provisional) | **Adopto.** |
| Dar fe una sola vez, al final de la vuelta 3 | **Ajusto:** en el largo se da fe **por acto** y se reabre solo la fila tocada. |
| Revisar el short entero en cada vuelta | **No sirve** en 18 min: una vuelta es un acto o un párrafo audiovisual. |
| Voz provisional TTS de la misma voz | **Adopto**, pero solo el acto en revisión; no el episodio. |
| Mi skill nace para pantalla de alumno | **Ajusto:** para voz, el mínimo de 10 palabras no rige (CLAUDE §8); rigen 9.1, 9.3 y 9.5 y la media de ≤ 25 palabras. |

Lo nuevo del largo: **continuidad de términos entre actos** (un término por concepto en 18 min, §3 ley 4 del skill), y el
**episodio a medio hacer** (Ep. 3, v7): el flujo debe permitir entrar con un guion ya escrito y cotejado a medias.

## 4. Escalera de fidelidad

Unidad de trabajo: el **acto** (una sección del arco, 3 a 5 escenas, ≈ 2–4 min) para escalar fidelidad; la **escena o párrafo
audiovisual** para el hallazgo; el **episodio** solo para dos barridos (inicio y final).

| Peldaño | Qué veo | Qué reviso (escalas del skill) |
|---|---|---|
| 0. Registro de hechos del episodio | Lista de afirmaciones con fuente y página | Escala 1 completa: cifras recalculadas, hipótesis ≠ hechos, atribuciones, citas literales (§6). Nada entra sin fuente o `[VERIFICAR]`. |
| 1. Guion del acto leído en papel | Texto del acto | Escalas 2 y 3: función de cada párrafo, antecedente de cada «por eso», «el libro», «ese», términos fijos (§7, §8). |
| 2. Animatic del acto con voz provisional | Acto con voz y rótulos con tiempo | Escala 4 y 5 **al oído**: ráfaga, molde, cola débil, rimas (§9); rótulos contra su tiempo de lectura; el guion del acto se congela aquí. |
| 3. Cuadros de estilo de los rótulos | Hoja de contactos a 360 px | Escala 6 y norma (§10.3, §11): marco, tildes en mayúsculas, coma decimal, minúscula en genéricos. |
| 4. Acto con imagen y voz definitiva | Acto montado | Cotejo palabra por palabra de la toma contra el guion (V8); fe del acto. |
| 5. Barrido del episodio | Guion completo + rótulos | Término único entre actos, repeticiones (la bisagra aprobada vs. letanía), duración, la fila de largos de los cierres. |

## 5. Artefactos compartidos: qué escribo y qué recibo

| Artefacto | Yo escribo | Recibo | De | Vuelta | Formato |
|---|---|---|---|---|---|
| Biblia del episodio | Registro de hechos; glosario de términos fijos (reclamo, vale, deuda interna…); lista de «presentado en ESC n» | Oración de intención; pregunta central | Dirección | 0 | Una línea y una tabla |
| Tablero por escena | Estado del dato (verificado / de memoria / `[VERIFICAR]`), página de Quiroz, hallazgos con `archivo:línea`, gravedad | Voz y rótulos de la escena | Texto, Pantalla | 1–3 | Fila versionada |
| Acta de fe | «Doy fe / No doy fe» por acto, con escalas verificadas y lo de memoria | Tiempos reales de voz y rótulo | Constructor, Sonido | 2 | Formato §14 |
| Cotejo | Veredicto por frase cambiada | El pasaje del libro en `bibliografia/quiroz-2013-texto/` | otra pasada, otro agente | 1 y 4 | Tabla como `cotejo_v6_cambios` |

La pasada de redacción y la de cotejo **no pueden hacerlas el mismo agente** ni leerse entre sí (G21; §14).

## 6. Mis puertas

**Bloquean (pocas):**
1. **Dato falso o sin fuente** (escala 1, Alta): no se graba el acto.
2. **Cita no literal o sin página**, o atribución cambiada (escala 1): no entra a pantalla ni a voz.
3. **Término sin presentar o referente roto** que haría entender otra cosa (A10, `lecciones` G2–G5): no se congela el acto.
4. **Rótulo con marco roto o letra sin presentar** (escala 6, Media): no pasa el peldaño 3.
5. **Acto sin cotejo independiente**: no se graba (G21).

**Solo avisan:** ritmo, molde repetido, cola débil, foco mal puesto, registro, preferencias de la casa (Baja). La oración corta
de remate en voz la decide Dirección (§9.1, §20 del skill); propongo que **para voz el mínimo de 10 palabras no aplique** y se
anote en la biblia.

Preguntas de puerta, por vuelta: ¿cada afirmación tiene su fila? ¿Qué se dijo antes de cada «el mismo», «ese», «el libro»?
¿La pantalla afirma algo que la voz o la nota no dicen? ¿Qué quedó de memoria?

## 7. Impactos en otras sillas

| Si cambio / pido | Aviso a |
|---|---|
| Una frase de voz cambia por redacción o cotejo | Sonido (regrabar la toma del acto), Constructor (anclas en `linea.json`), Pantalla (rótulo ligado) |
| Un término fijo cambia | Texto, Pantalla, Imagen (carteles, cartelas) |
| Un dato se rebaja a hipótesis o «según X» | Dirección (cambia la fuerza del giro), Enseñar (ya no es mensaje central) |
| Un rótulo debe subir de ritmo/tiempo de lectura | Animación y Pantalla |
| Cambia el eje u orden | Solo con visto bueno de Dirección y Gerson (§5 «corregir no es reescribir», §18) |

## 8. Coordinación entre dos cuentas a través del repo

- **Una sola hoja maestra por episodio** en su carpeta, con versión y fecha, y una sola «biblia» con el registro de hechos y el
  glosario. Quien cambia una fila anota la versión y quién debe revisarla.
- **Actas con nombre y fecha en el repo** (`fe_escribano_<acto>_<fecha>.md`, `cotejo_<acto>_<fecha>.md`), nunca solo en el chat.
  La otra cuenta lee el acta, no la conversación.
- **Estado de entrada de un episodio a medio hacer (Ep. 3, guion v7):** un archivo que diga qué actos tienen fe de redacción,
  cuáles tienen cotejo, cuáles `[VERIFICAR]` quedan y qué frases aprobó Gerson (que no se tocan). Hoy eso está repartido entre
  `RETOMAR_EP3.md`, `fe_escribano_v6` y `cotejo_v6_cambios`; v7 no tiene fe propia.
- **Lo de memoria se marca** («de memoria, por confirmar», §6): la otra cuenta no debe heredar un dato dudoso como verificado.
- **Regla de arbitraje:** si dos pasadas chocan, Dirección decide y deja la decisión escrita en el tablero, no en el chat.
