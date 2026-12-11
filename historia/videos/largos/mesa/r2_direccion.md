# Flujo de los videos largos · ronda 2 · silla de Dirección

2026-12-11. Skills cargados de nuevo con la herramienta Skill: `direccion-historia` y `estructura-visual-motion`. Leídas mi r1, las de las otras diez sillas (encabezados y puntos de choque), `buzon/README.md` y `ENCARGO.md`.

## 1. Propuestas que me tocan

| Propuesta (silla) | Veredicto | Regla |
|---|---|---|
| Unidad de iteración = el acto (mía, Mairena, Escribano, Enseñar, Estructura) | **ACEPTO**, con la escena como unidad de cierre de puerta y el párrafo como fila del tablero | `estructura-visual-motion` §A.3: se corrige de arriba abajo, la intención antes que el acabado |
| Unidad = la escena (Sonido, Pantalla, Animación) | **AJUSTO**: valen dentro de un acto ya aprobado en intención; no abren un acto nuevo | `direccion-historia` §2.1: cada escena gira, pero el giro se juzga dentro de la curva |
| Apertura de 60 s como «puerta grande» (Plataforma) | **ACEPTO como parte** del acto piloto, no como unidad aparte | `direccion-historia` §2.3: el gancho es de 20 a 60 s con hechos duros; se prueba junto al golpe |
| Párrafo como unidad del Constructor | **ACEPTO** como fila del tablero | `historia/CLAUDE.md` §8 |
| Mi «se entiende» sobre «emoción» (mi r1 §6) | **RETIRO el cambio de orden.** Sin su texto, §0 del skill queda intacto (emoción protegida); «se entiende» pasa a **puerta que bloquea**, no a escalón | `direccion-historia` §0: lo cambia Gerson, no una silla |
| Tablero por párrafo (mía) | **AJUSTO**: `tablero.json` con una fila por párrafo, solo los campos que alguna silla consulta | `estructura-visual-motion` §B: relaciones verificables, no inventario |
| Curva medida contra la declarada (mía, Constructor, Animación) | **ACEPTO** | Fallo del Ep. 3 (hallazgo 15): `4·3·2·5·3·4·3·2` declarada contra otra montada |
| Veto del Escribano sobre datos sin fuente (Escribano) | **ACEPTO** y lo cuento entre mis 4 bloqueos | `direccion-historia` §0.1 y §2.8 |
| Prueba de silueta o masa por escena (Estructura) | **ACEPTO** en E1 | `estructura-visual-motion` §A.5, pruebas de control |
| Un silencio fijo cada tanto (Sonido) | **AJUSTO**: al menos uno por episodio junto al dato más fuerte, más uno por acto solo si el acto tiene golpe | `direccion-historia` §5, decidido por Gerson el 2026-11-03 |
| Prueba con 3 personas sobre 18 min (Enseñar, V3) | **RECHAZO** la entera; **ACEPTO** gancho y acto piloto | Una prueba de 18 min × 3 personas no es repetible; se cambia por la de tramos |

## 2. Choques que resuelvo

1. **Unidad:** el acto. Dentro, el párrafo es la fila; la escena cierra puerta. La apertura de 60 s va dentro del acto piloto. El episodio entero se ve solo a baja fidelidad y en el render final.
2. **Voz de trabajo:** **ajusto mi r1**. Para el episodio entero a baja fidelidad (E1, tira) basta texto y tiempos estimados (`150 palabras/min`, `direccion-historia` §2.6). La voz de trabajo con el clon va **solo en el acto piloto** (E2), porque es lo que fija los tiempos del golpe. Una toma por escena (Sonido) está bien dentro de ese acto. El clon para todo el episodio entra al aprobar el piloto (E3), no antes: cada cambio de texto obliga a regrabar.
3. **Qué se itera entero:** piloto primero (gancho + golpe, el acto que más arriesga), después los otros actos. Antes del piloto, todo a la vez solo en E0 (biblia) y E1 (tira en grises). Si el piloto cambia la intención, E0 se reabre solo para esas filas.
4. **Bloqueos que sostengo (4):** dato sin fuente o `[VERIFICAR]` en voz o pantalla; el planteo no se entiende para quien no conoce el tema; el golpe pesa menos que lo declarado o la curva difiere en más de 1 punto en una escena; algo contradice una decisión escrita de Gerson. **Bajo a aviso:** rojo fuera de culpa o corrector, adjetivo que dice qué sentir, adorno, rótulo corto, pregunta central tardía (la mide Plataforma, avisa).
5. **Orden de prioridad:** vuelvo al de `direccion-historia` §0: Gerson > verdad > emoción > historia > ritmo > imagen > adorno. «Se entiende» se resuelve con la puerta E1, antes de discutir emoción. Quien quiera moverlo, que lo decida Gerson.
6. **Dueño del motor:** acepto al Constructor (la cuenta del Duet); no es decisión de dirección. Mi condición: el flujo corre sin scripts nuevos. La curva medida se hace a mano (conteo de segundos del animatic frente a la `intensidad` declarada) hasta que exista el script; el script solo la acelera.
7. **Prueba con 3 personas:** sobre el gancho y el acto piloto, una vez, después de E2. Si Gerson no consigue a las personas, no se bloquea: se hace la prueba con el guion de `estructura-visual-motion` `revision-video.md` §4 (¿qué pasó?, ¿cuándo lo entendiste?), se anota como «sin personas» en `biblia.md` y la pregunta queda abierta. Un agente no sustituye a una persona (lo dicen Enseñar y Plataforma, y coincido).
8. **Ep. 3:** entra por **E0 de diagnóstico**, no por el principio. Se escribe `biblia.md` desde `guion-v7.md`, con la curva declarada y los puntos abiertos mapeados a su vuelta. Lo primero: regrabar las 5 frases y los respiros de la v7 y re-medir `narracion_tiempos`. Las muestras A y B cuentan como E2 del gancho y del golpe, pero se re-miden contra la v7 antes de darlas por válidas. Después, E3 sobre los demás actos.
9. **Artefactos:**
   - **Necesarios:** `biblia.md` (una página, la cierro yo), `tablero.json` (una fila por párrafo), `notas_vN.md`.
   - **Condicionales:** `escucha.md` (Sonido) solo para la escucha de 18 min de Gerson; `imagenes.json` (Imagen) si ya existe `manifiesto.json` de R2 y no lo duplica.
   - **Sobra:** `MOTOR.md` como archivo nuevo si el dueño del motor cabe en la cabecera de `biblia.md` o en un aviso del buzón. Que decida el Constructor.

## 3. Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo (vuelta) | Dónde (archivo) |
|---|---|---|---|
| Mairena | Ángulo y escenas con su `cambio` «de X a Y» | E0 | `guion.md` |
| Escribano | Veto de datos y lista de afirmaciones con fuente | E0 y antes de cada puerta | `fuentes.md` y `tablero.json` |
| Enseñar | Objetivo observable y orden de conceptos | E0 | `biblia.md`, sección «se entiende» |
| Plataforma | Promesa, tarjeta y pregunta antes de 15 s | E0 | `biblia.md` |
| Estructura | Constantes, progresiones y excepción del acto | E1 | `tablero.json` |
| Animación | Actividad por escena frente a `intensidad` | E2 | `notas_vN.md` |
| Sonido | Estado de música y silencio por escena | E2 | `tablero.json` |
| Constructor | Curva medida y animatic en baja fidelidad | E2 y E4 | `out/` y `notas_vN.md` |
| Imagen y Pantalla | Qué se ve y qué se lee en el golpe | E2 | `tablero.json` |

Yo devuelvo `biblia.md` con la decisión, su regla y quién la apela, al cierre de cada vuelta.

## 4. Del buzón

Sirve: un mensaje por archivo, `DECISIÓN` para lo de Gerson, leer al empezar y antes de cada puerta. Dos ajustes: (a) el aviso de cierre de puerta lo escribo yo, una vez por vuelta, no cada silla; (b) el estado vivo (`vuelta actual`, `siguiente encargo`, `bloqueado por`) va en la cabecera de `biblia.md`, y el buzón solo avisa que cambió. No me sirve que cada silla escriba su propio `AVISO`: son once voces para una sola decisión.
