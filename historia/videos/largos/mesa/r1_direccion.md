# Flujo de los videos largos · ronda 1 · silla de Dirección

2026-12-11. Skills cargados con la herramienta Skill (no por Read): `direccion-historia` y `estructura-visual-motion`.

- `direccion-historia` §0: «Cuando dos decisiones chocan, gana la que está más arriba en la lista.»
- `estructura-visual-motion`, «Idea central»: «Diseña una intención. Hazla visible. Ponla en movimiento. Revisa qué interpreta la persona. Corrige con una razón.»

## 1. Cómo trabaja un director en un documental largo

- **Fija una intención por tramo y la defiende.** En el largo la unidad del guion es la escena con su `cambio` «de X a Y» (`direccion-historia` §2.1) y la unidad de lo que se oye y se ve es el párrafo audiovisual (`historia/CLAUDE.md` §8: planteo, prueba, sentido, respiro).
- **Maneja una curva, no una escena.** La `intensidad` de 1 a 5 no puede ser plana: tras un 4 o 5 viene un respiro y el cierre baja (§6). El golpe del episodio no es el primero ni el último, y hay al menos un silencio de 1,5 a 3 s junto al dato más fuerte (§5).
- **Mide la relación, no el inventario.** Cada escena se escribe como relación verificable («al principio… el acontecimiento cambia… al final…»), con qué cambia, qué permanece, qué progresa y qué se reserva (`estructura-visual-motion`, método de cinco decisiones, B).
- **Revisa con todos delante de la misma pieza.** Primero la ve sola y anota el segundo donde se cae; luego lee las notas y decide. Cada nota va ordenada de la capa alta a la baja: intención, relación, composición, secuencia, comportamiento y acabado.
- **Corrige de arriba hacia abajo.** «Antes de añadir algo, identifica el problema que resolverá.»

## 2. Qué falló en mi parte (Ep. 1, 2, 3)

1. **Se aprobó la intención tarde, con la pieza ya hecha.** Gerson vio el A7 del Ep. 1 y dictó que «la pregunta no se entiende» y que «hace parecer que Ulloa va a robar» (`005-la-plata-y-el-mercurio/revision_gerson_2026-12-05.md`). Es un fallo de intención, la capa más alta, y salió a la luz después de A2–A7. Costó una ronda de Gerson por cada capa de abajo.
2. **El vacío narrativo se vio recién en el render.** «El video se queda vacío y no se habla de nada» (2:08, `revision_gerson_2026-12-05c.md`): un tramo sin relación que mostrar. Con una tira de cuadros por párrafo se habría visto antes.
3. **La curva declarada y la montada no coincidían, y nadie las comparó.** Guion v6: `4·3·2·5·3·4·3·2`; animatic: `4·3·2·5·4·4·4·3` (`003-la-deuda-defraudada/auditoria_visual_direccion_2026-12-04.md`, hallazgo 15). Esa misma auditoría halló 90 s de planos generales ilegibles (hallazgo 6) y la cifra del golpe filtrada en el gancho (hallazgo 3): la imagen contradijo la dirección del guion.
4. **Nadie tenía la última palabra sobre la intención.** `pendientes_2026-12-05.md` §1 dejó diez decisiones «[Gerson]» abiertas seis días (se cerraron el 11 de dic., guion v7). `lecciones.md` («Contradicciones abiertas») lista cuatro choques de regla (música, pausas, rojo, quién genera) que se resolvían por arbitraje de reglas, no por qué quería sentir el espectador.
5. **El nivel se exigió al final.** El Ep. 2 tuvo que auditarse contra el Ep. 1 (`002-saqueo-patriota/auditoria_nivel_guion_2026-12-05.md`: «no pasa» A1 ni A4, cinco hallazgos altos). La vara existía; no había una puerta que la aplicara pronto.

## 3. Del short al largo

- **Adopto tal cual:** biblia que solo Dirección cierra; tablero con una columna por silla; la proyección (veo sola la pieza antes de leer notas); el registro de decisiones con su regla; la tabla «si falla, se vuelve a la vuelta más baja que lo resuelve»; Gerson aprueba mientras corregir es barato.
- **Ajusto:** la fila del tablero deja de ser el «beat» y pasa a ser el **párrafo audiovisual**; la prueba con 3 personas se hace sobre el gancho y un acto (no sobre 18 min); la voz definitiva desde la vuelta que fija los tiempos, como en la r2 de shorts.
- **No sirve:** 8 a 12 miniaturas por short (en un largo son ≈ 50 a 70 párrafos) y la regla «el golpe es el cuadro más oscuro y grande» (un episodio de 18 minutos tiene un golpe por escena y uno mayor por episodio). Tampoco sirve iterar el episodio entero en cada vuelta.

## 4. Escalera de fidelidad

Unidad de iteración: **el acto** (la sección, 2 a 4 min, ≈ un tercio o un cuarto del episodio). El episodio entero se ve solo a baja fidelidad.

| Vuelta | Qué se ve | Qué reviso (mi regla) |
|---|---|---|
| **E0 · Biblia** (palabras) | 1 página + tabla de escenas: `cambio`, intensidad, golpe, silencio, pregunta abierta | Prueba de fuego (§7); pregunta antes de 15 s, respuesta tardía (§2.3); curva sube-baja-sube con cierre bajo (§6) |
| **E1 · Tira del episodio** | 1 cuadro fijo en grises por párrafo, con voz de trabajo de todo el episodio | Tapada la voz, ¿la tira cuenta? (§4.1); cada párrafo tiene sustantivo y verbo visibles; la curva medida contra la declarada |
| **E2 · Acto piloto** (el del golpe, más el gancho) | animatic con voz final, riel y carteles, 2 a 4 min | Una sola idea visual por escena; quietud antes del golpe (§4.3); algo cambia cada 6 a 20 s con motivo (§4.2) |
| **E3 · Los demás actos** | uno por vuelta, al nivel del piloto | Los mismos; más continuidad entre actos |
| **E4 · Episodio entero** | 0,5 de escala, con música y sonido, por tramos (`scripts/render_tramos.sh`) | Pase final §7; la curva medida, el silencio, la palabra quieta |
| **E5 · Acabado** | cuadros finales y render final | Solo pulido; si aparece un problema de intención, se vuelve a E0 |

Gerson ve **E0 y E1 en la página de revisión** (sin render), **E2 en muestra**, **E4 en muestra por tramos**. No ve guiones sueltos ni auditorías por silla. El árbol de fallas del shorts v2 queda igual: intención a E0, pertinencia de imagen a E1, escala o ritmo a E2, acabado a E5.

## 5. Artefactos compartidos

Todo vive en `historia/videos/<NNN-slug>/` (por ejemplo `003-la-deuda-defraudada/`), junto al `escenas.json` que se regenera.

| Archivo | Qué escribo yo | Qué recibo | De quién, vuelta, formato |
|---|---|---|---|
| `biblia.md` (1 página, solo la cambia Dirección) | intención, emoción, golpe, silencio, curva declarada, registro de decisiones con su regla | tarjeta y ganchos; objetivo observable; promesa del cuadro 0 | Texto, Enseñar, Plataforma · E0 · texto |
| `tablero.json`, fila = párrafo | `intensidad`, `cambio`, `golpe`, `silencio`, `plano` | `dice`, `fuente`, `estado`; `se_entiende`; `peso`; `musica`; `afirma` | Escribano, Enseñar, Animación, Sonido, Imagen · E1 en adelante · JSON |
| `notas_vN.md` | decisión y su prioridad | notas con segundo, a quién afectan, nivel Murch y regla | todas las sillas · cierre de cada vuelta · lista |
| curva medida | comparación con la declarada | animatic y su hoja en grises | Constructor · E2, E4 |

## 6. Puertas

**Preguntas de puerta:** E0, ¿cabe en una frase de cambio, pasa la prueba de fuego y suena la pregunta antes de 15 s? E1, ¿la tira cuenta con la voz tapada? E2, ¿la curva medida coincide con la declarada y se entiende el acto sin contexto? E4, ¿pasa el pase final §7?

**Bloquea (pocas):**
1. Un dato sin fuente, o `[VERIFICAR]`, en voz o pantalla (`direccion-historia` §2.8; veto del Escribano).
2. La pregunta o el planteo no se entiende para quien no conoce el tema (caso del Ep. 1).
3. El golpe pesa menos que lo declarado o la curva medida difiere en más de 1 punto en una escena.
4. Algo contradice una decisión de Gerson ya escrita.

Avisan, sin bloquear: adorno, rojo fuera de culpa o corrector, adjetivo que dice qué sentir, rótulo corto de tiempo.

**Orden de prioridad al decidir.** Decisiones de Gerson > verdad > se entiende (Enseñar) > emoción > historia > ritmo > ojo > adorno. Propongo poner «se entiende» sobre «emoción»: es un ajuste a `direccion-historia` §0, no una regla del skill, porque lo que no se entiende no emociona (Gerson, `revision_gerson_2026-12-05.md`). **Cierre de vuelta:** proyección sola, notas, decisión en `biblia.md`, y quién apela va al árbitro con su regla.

## 7. Impactos en otras sillas

| Si cambio… | Aviso a… |
|---|---|
| La intención o el `cambio` de una escena | Texto (reescribe), Escribano (rigor), Enseñar |
| La intensidad de una escena | Sonido (música, silencio), Animación (actividad), Estructura |
| El golpe o dónde calla la voz | Sonido, Constructor, Plataforma (retención) |
| El orden o la fusión de escenas | todas; reabre solo esas filas |
| La curva del episodio | Plataforma, Sonido |

## 8. Coordinación entre las dos cuentas

- **Estado en `biblia.md`:** cabecera con «vuelta actual», «siguiente encargo» y «bloqueado por».
- **Entradas y respuestas:** el buzón (`historia/videos/largos/buzon/`, lector `leer.sh`), un mensaje por archivo, con fecha, para quién, tipo y estado.
- **Decisiones de Gerson:** se escriben en el registro de la biblia el mismo día, con su fuente. Lo que no está escrito no existe para la otra cuenta.
- **Commits** a `main`, en español, uno por vuelta, con la vuelta en el mensaje.
- **Cómo entra el Ep. 3 (guion v7):** vuelta 0 de diagnóstico. Dirección escribe `biblia.md` desde `guion-v7.md`, declara la curva (`4·3·2·5·3·4·3·2`) y mapea cada punto de `pendientes_2026-12-05.md` §3 y del arbitraje visual a la vuelta que lo resuelve. No se reinicia: ya hay voz toma B, música, sonido y las muestras A (0–2:00) y B (3:56–5:56), que cuentan como E2 del gancho y del golpe. Faltan las voces de 5 frases y los respiros de la v7 (solo existe `narracion_tiempos_v6.json`), así que se regraba y se re-mide antes de montar. Siguen E3 sobre los demás actos y E4.
