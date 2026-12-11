# Flujo de los videos largos · ronda 1 · silla SONIDO

**Skills cargados.** `audiovision` y `audiovision-2`: los dos con la herramienta Skill (se cargaron al empezar). Comprobación textual:

- `audiovision`, introducción: «sonido e imagen no se suman, se modifican mutuamente».
- `audiovision-2`, §3 (flujo para musicalizar una escena): «el orden importa porque los errores tempranos son los caros: se puede resolver impecablemente el problema musical equivocado (BF43)».

Notación: [Chion §n] = `audiovision`; [Davis BFn / §n] = `audiovision-2`; [D] = deducción mía. **Yo no oigo**: todo lo mío es medición y razonamiento, y lo declaro (V13 de `lecciones.md`).

## 1. Cómo trabaja un profesional en un largo

- **El diagnóstico dramático va antes que las notas.** Se describe el cambio de la escena sin palabras musicales («pasa de resistirse a justificarse») [Davis §3.1]. Después se hace el spotting con el director, sobre imagen con tiempos: decidir dónde no hay música ya es componer [Davis §3.3].
- **En un largo manda la forma entera.** Cada escena de 2 minutos se afina, pero nadie la escucha sola: una paleta (timbres y comportamientos que vuelven) da identidad a lo largo de 18 minutos, con margen para lo excepcional [Davis §5, bloque 6; BF31].
- **Pocos encuentros fuertes, preparados.** Si todo recibe acento, nada destaca [Chion §3.4; Davis H15]. El punto fuerte se prepara con relaciones laxas y se pone sobre la decisión, no sobre la acción (BF30).
- **El silencio se construye con una expectativa previa** [Chion §6]; no se firma en una tabla.
- **El oficio es escuchar.** La mezcla no arregla una intención equivocada (BF24), y una escena se juzga con los ocultadores: conjunto, solo sonido, solo imagen, conjunto [Chion §2.2].

## 2. Qué falló en mi parte

| Falla | Prueba |
|---|---|
| **Nadie oyó.** Todo es medición; el cierre de cada informe deja la escucha «pendiente». | `videos/003-la-deuda-defraudada/sonido_a1_2026-12-04.md` («nada se escuchó»), `pendientes_2026-12-05.md` §2; `auditoria_sonido_2026-12-03.md` §1 («No puedo oír») |
| **La música bombeaba y no se oía.** Bajo la voz quedaba 24 a 32 dB abajo y subía 10 a 17 dB en cada pausa: 88 subidas de 8 dB o más en 18 min. El Ep. 2 midió un ducking real de −8,9 a −13,3 dB, contra una regla de 12 a 18 (hoy 20 a 24). | `005-…/auditoria_sonido_2026-12-03.md` §0 y §9.1; `lecciones.md` Mu1–Mu3 |
| **Huecos que no eran decisiones:** el tema del canal entraba 20 s antes y los últimos 10 s del Ep. 1 y 10,9 s de la ESC 4 del Ep. 2 quedaban mudos. | `auditoria_sonido_2026-12-03.md` §0.2; Mu7 |
| **Saltos de tono entre escenas** (−3,0 st en el Ep. 1, −3,9 st en el Ep. 2). Se descubrieron después de grabar, no al escribir el cierre de la escena. | `auditoria_sonido_2026-12-03.md` §0.4; V4–V5; `voz_higgsfield_v4.md` (una toma repetida por +2,10 st) |
| **El sonido llega al final.** Plan de sonido y música sobre un guion que sigue cambiando: el aviso «plan de sonido v2 desactualizado» deja a s03 con efectos genéricos. | `005-…/revision_gerson_2026-12-05_HI_aplicada.md` (aviso de contexto) |
| **Música por episodio, luego biblioteca.** Piezas con el ducking de otra voz horneado, sin maestro ni stems; Gerson tuvo que fijar la biblioteca común. | `musica/BIBLIOTECA.md` (regla 2); `lecciones.md` Mu1, Mu10 |
| **Efectos que no se oían** («el punzón estaba mal puesto») y repetidos (50 `tic` y 44 `hoja` iguales). | `lecciones.md` E4, E6 |
| **El Ep. 3 no tiene tarea de sonido en el roadmap.** | `sonido_a1_2026-12-04.md`, duda 6 |

## 3. Del short al largo

- **Adopto tal cual:** AV-1 a AV-4 (guion sonoro, spotting, voz, mezcla); la voz de trabajo desde la primera vuelta, con el mismo motor y el mismo clon que la definitiva (lo acepté en `r2_sonido.md` de shorts); el temp desde el **maestro de la biblioteca**, nunca una pieza mezclada (BF19, BF20, BF23); la hoja de spotting por tramo con su motivo; el rechazo de Piper y del banco (cadencia falsa = problema equivocado, BF43).
- **Ajusto:**
  - Un short tiene unos 3 hit points; el largo tiene un **presupuesto por episodio** (uno o dos golpes fuertes, un silencio, motivos que vuelven) y por escena solo lo que el episodio no cubre. Ejemplo: en el Ep. 3 hay un solo golpe fuerte (s05) y un solo silencio (s03) (`sonido_a1_2026-12-04.md`).
  - El short pasa la prueba con 3 personas. En el largo hace falta una **escucha completa de solo audio** de 18 min [CLAUDE §13], y la hace Gerson.
  - La toma definitiva sigue la regla G23: no se regenera hasta tener la versión final de la sección. En el largo se congela por **escena**, no por episodio.
- **No sirve en 18 minutos:** una sola vuelta de «mezcla y escucha en celular» al final. Si el fallo se descubre entonces, rehacer cuesta tomas, créditos y un montaje de música entero (`sonido_construir.py` reescribe `escenas.json`).

## 4. Escalera de fidelidad y unidad de trabajo

**Unidad:** la escena (≈ 1 a 3 min, un párrafo audiovisual con su cierre) para iterar; el episodio entero solo en tres revisiones baratas de **forma**: curva de estados de música, mapa de saltos de F0 y de LUFS por escena, y costuras entre escenas (últimos y primeros 20 s). No se escucha el episodio entero hasta la vuelta 4. [D]

| Vuelta | Fidelidad que necesito | Qué reviso |
|---|---|---|
| **0 · palabras** | Guion con `[PAUSA n]`, `[SILENCIO n]` | Leo el episodio en voz alta: dónde calla, si el cierre de cada escena **cae** (V5), qué se entiende de oído (G1, G7). Escribo la **curva de estados** del episodio (bajo, presente, protagonista, pico, nota) con su motivo, y el silencio con su expectativa. |
| **1 · voz de trabajo + miniaturas** | Una toma por escena, `voz_palabras.json`, tiempos reales | AV-1. Mido F0 en cada costura entre escenas (`medir_tono.py` del Ep. 2) y LUFS. Corrijo el cierre de la escena antes que la toma. |
| **2 · animatic con tiempos** | Animatic de la escena (no del episodio) sobre la voz, más el temp del maestro | AV-2: spotting, hit points calculados con código (Davis §6), ocultadores sobre la escena ancla, y la música bajo la voz **por registro y actividad**, no por fader (BF28). Una escena por vuelta en las más cargadas; el resto en lote. |
| **3 · ventana de muestra** | 2 a 3 ventanas de 2 min con la imagen ya vestida (el golpe, el silencio, una costura) | Escucha de Gerson. Es la vuelta en que rechazar es barato. Si rechaza, ubico el nivel (BF16): composición, ubicación, nivel o lectura dramática. |
| **4 · episodio montado** | Todas las escenas con la voz definitiva | AV-3 y AV-4: cotejo de tomas con el Escribano, mezcla completa (−16 LUFS, música 20 a 24 dB abajo, LRA), prueba de solo audio de 18 min. |

**Cómo entra el Ep. 3 (guion v7, voz y sonido ya hechos sobre la v6).** Entra en la **vuelta 2 para música y efectos, y en la vuelta 1 para la voz**:

1. Leo el diff v6→v7 (`cotejo_v6_cambios_2026-12-04.md`) y marco qué escenas cambiaron de texto. Solo esas se vuelven a grabar (V10, V15, V16); `tiempos.json` se rehace antes de pedir tomas.
2. `musica_v6.json` y `sonido_v6.json` se leen como **borrador sin oír**: se anclan a la voz nueva con `animatic_construir.py` → `musica_construir.py` → `sonido_construir.py` (orden E12).
3. Las dudas del 2026-12-04 (fin de los ciclos de tensión, el enlace tema → elegía de s07, los artefactos de `vales-amontonan`, el silencio de 1,5 s medido contra 2 s del guion) pasan a la vuelta 3 como preguntas concretas para Gerson.
4. Crear la tarea de sonido del Ep. 3 en `roadmap/roadmap.json`; los tiempos no medidos van en `null`.

## 5. Artefactos compartidos

Nombro `biblia.md` y `tablero` según el modelo de shorts; Dirección decide la forma final en largos.

| Qué | De quién | Cuándo | Formato |
|---|---|---|---|
| Intención de la escena, el golpe y dónde calla la voz (una línea) | Dirección | V0 | biblia, por escena |
| Texto por tramo con `[PAUSA n]` y `[SILENCIO n]`; frases con su etiqueta de emoción | Texto y Escribano | cada vuelta, al cerrar | tablero, columna «se dice» |
| Cada cambio de momento de entrada de una pieza | Animación y Constructor | al hacerlo | tablero, fila de tiempos |
| Qué dato tiene que oírse (cifra, nombre) | Enseñar | V1 | tablero: «se entiende», para que ningún efecto ni música lo pise (E7) |
| Qué escena es de mecanismo (mesa sola) y cuál de golpe | Estructura | V1 | verbo e intensidad por escena |
| **Entrego:** voz de trabajo, `voz_palabras.json`, tiempos por frase | Sonido | V1 y cada vez que cambia el texto | `voz-provisional/` y tablero |
| **Entrego:** curva de estados, hoja de spotting (música, efectos, ambiente, silencio, cada uno con su motivo) | Sonido | borrador V1, firme V2 | tablero, columna «sonido» |
| **Entrego:** hit points con frase de ancla (no segundos a mano, E3) | Sonido | V2 | tablero |
| **Entrego:** mapa de saltos de F0 y de LUFS entre escenas | Sonido | V1 y V4 | tabla en la biblia |
| **Entrego:** lista de lo que **no oí** | Sonido | cada vuelta | cierre de cada informe |

## 6. Puertas

- **Pregunta de puerta (mía, a Dirección):** «¿Qué debe sentir el espectador al oír cada escena, y qué haría falta quitar para que se sintiera más?» [Davis §3.1, BF43]
- **BLOQUEA (pocas):**
  1. Una toma que dice otra palabra que el guion (V7, V8) o un nombre propio mal dicho.
  2. Un salto de F0 entre escenas superior a 2 st, o una escena fuera de ±0,5 LU de −16 LUFS (V3, V4; ver la contradicción abierta n.º 6 de `lecciones.md`, que Gerson no ha cerrado: propongo usar 2 st).
  3. Una escena o un tramo sin música que no sea el silencio declarado (BIBLIOTECA regla 1).
  4. Un efecto o una música que tapa una cifra o un nombre (E7).
  5. El silencio deliberado sin música presente justo antes, o con algo que suene dentro (Mu5).
  6. Para renderizar: la escucha de Gerson de las ventanas, o su declaración «no se escuchó».
- **Solo AVISA:** ducking real fuera de 20 a 24 dB, repetición de un mismo efecto, tonalidades vecinas iguales (Mu8), cualquier cosa de gusto de mezcla, LRA alto.

## 7. Impactos en las otras sillas

| Si cambio… | Aviso a |
|---|---|
| El cierre de una escena para que caiga (V5) | Texto y Escribano (cambia una frase) |
| Una pausa o un respiro (`[PAUSA]`, `voz_respiros`) | Animación, Constructor y Enseñar (la pieza entra en la palabra, P1) |
| El silencio deliberado de lugar | Dirección, Estructura (el golpe visual y el sonoro caen en el mismo cuadro) |
| Un golpe de efecto o el momento de un hit point | Animación y Pantalla (la imagen se corre al hit; no al revés) |
| Un estado de música (a pico o a nota) | Estructura (su curva de intensidad) y Plataforma (retención) |
| La toma de una escena | Constructor (`narracion_tiempos.json`, beats) |
| Una pista de la biblioteca (nueva o reasignada) | Dirección y Gerson (licencia, aprobación) |
| Qué efecto suena sobre un dato | Enseñar (que la cifra se entienda) |

## 8. Coordinación entre dos cuentas

Lo que la otra cuenta no puede preguntar tiene que quedar escrito:

1. **Qué voz y qué motor** en un solo sitio (`producir-episodio/SKILL.md` ya lo dice; `docs/RUTINA_ELEVENLABS.md` y `docs/HERRAMIENTAS.md` lo contradicen: ver contradicción n.º 5 de `lecciones.md`). Debe corregirse antes de la primera vuelta.
2. **Qué se oyó y qué no.** Un registro `escucha.md` por episodio: cada línea dice «medido» o «oído por Gerson», con fecha y vuelta. El Duet no puede decir «suena bien»: solo «mide bien, sin oír».
3. **El orden de construcción** (E12) y qué regenera qué: cualquier cambio de voz reescribe la música y el sonido. Dejarlo escrito en el tablero con una línea: «cambió la voz de s03 → correr los tres constructores».
4. **Lo que Gerson ya decidió** (ducking 20 a 24, música continua, silencio de 1,5 a 3 s, voz Joder Jolines) en un solo bloque que la biblia cite, no en cuatro documentos.
5. **Lo que no se hace sin él:** generar música en Suno (REGLAS_SUNO), nuevas pistas a la biblioteca, regenerar toda una voz, renderizar el video (RETOMAR_EP3 §2). Todas las sesiones lo leen antes de gastar.
6. **Un registro de decisiones por vuelta** (Dirección lo escribe) con «fecha, quién, regla»; si no está escrito, no se decidió.
