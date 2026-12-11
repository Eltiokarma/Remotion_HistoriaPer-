# Flujo de trabajo de los videos largos (episodios de 15–20 min, 16:9)

**v1, diseñado por la mesa de skills el 2026-12-11. Se aplica desde el Ep. 3** (`videos/003-la-deuda-defraudada`). Es el mismo
tipo de flujo que la mesa diseñó para los shorts (rama `claude/busy-albattani-bi76pt`, `historia/videos/shorts/FLUJO_SHORTS.md`),
adaptado al largo. Las propuestas de las once sillas están en [`mesa/`](mesa/) (`r1_*.md`, `r2_*.md`). Los choques entre ellas
y cómo quedaron están en [`mesa/arbitraje.md`](mesa/arbitraje.md). La síntesis es de Dirección.

**Reemplaza las fases 1 a 6 de `historia/.claude/skills/producir-episodio/SKILL.md`** para los episodios largos. Del skill siguen
valiendo el reparto de agentes (§1), la plantilla de encargo (§3), el árbitro (§4) y la Fase 2 (la voz). También siguen
valiendo `lecciones.md`, `NIVEL_EP1.md` y todo `historia/CLAUDE.md`.

Lo ejecuta **la sesión de la otra cuenta** (el Duet). Si llegas a este archivo desde esa sesión, empieza por
[`README.md`](README.md).

## 1. La idea rectora

El trabajo no avanza por fases. Avanza por **vueltas sobre una sola pieza** que sube de fidelidad.

- **La biblia** fija la intención del episodio y de cada acto. Todas las sillas trabajan para ella.
- **El tablero** pone a todas las sillas sobre los mismos párrafos, cada una en su columna.
- **La pieza** es el animatic del motor Riel: la misma composición, cada vez con más fidelidad. Lo único que se revisa es la
  pieza, no informes sueltos.
- **Todas las sillas revisan la misma versión** de la pieza (el mismo commit) antes de que se cierre una vuelta.
- **Dirección tiene la última palabra.** Cierra cada vuelta con una pregunta de puerta y escribe la decisión con su regla.
- **Gerson** aprueba en pocos momentos, mientras corregir todavía es barato.

Lo que es barato se hace sobre **el episodio entero**: las palabras, la tira en grises, los hechos y la curva. Lo que es caro se
hace **por acto**: la voz, el animatic y la medida. Un acto es una sección del episodio de 2 a 4 minutos, con 3 a 5 escenas.

## 2. Quiénes trabajan

| Silla | Skill que carga | Cuida | Modelo |
|---|---|---|---|
| **Dirección** | `direccion-historia` + `estructura-visual-motion` | La intención, la curva, el golpe y el silencio. Cierra cada puerta | El orquestador: el modelo más avanzado de la sesión |
| Texto | `taller-de-mairena` | El ángulo del episodio y de cada acto, las escenas, el dato que se pesa, el giro y el cierre | intermedio |
| Escribano | `escribidor-escribano` | La verdad (cotejo contra Quiroz, citas con página), la norma y el ritmo. Da fe por acto | intermedio |
| Enseñar | `multimedia-learning` | Que se pueda decir después: el mapa de conceptos, la cadena, el párrafo audiovisual y la prueba con personas | intermedio |
| Plataforma | `experto-youtube` | La promesa (título, miniatura y gancho), el mapa de bucles, la publicación y los datos | intermedio |
| Estructura | `estructura-visual-motion` | La curva medida contra la declarada, el color script por acto, las constantes y lo reservado | intermedio |
| Animación | `diseno-y-animacion` (+ `design-interface-animation`) | **Diseña** el movimiento plano por plano, atado a la voz (el plan de animación), y cuida el ritmo visual: qué se mueve y qué se congela, los pesos, la cámara con motivo y el presupuesto de carteles. No solo mide | intermedio |
| Imagen | `arte-generativo-svg` + `arte-vectorial` | Que cada imagen afirme lo que dice el guion, el inventario de R2 y el estilo medido contra el Ep. 1 | intermedio |
| Pantalla | `teoria-del-color` (+ `alineacion-visual`, `skill-tipografico`) | La rejilla, la saturación, la paleta, el rojo, el contraste, la letra y los subtítulos | intermedio |
| Sonido | `audiovision` + `audiovision-2` | La voz, la música de la biblioteca, el silencio, los efectos y la mezcla | intermedio |
| Constructor | `canal-historia` (+ `remotion-best-practices`) | El motor Riel, `escenas.json`, los cuadros, las comprobaciones y R2 | intermedio |

Qué skill está en el repo y cuál solo en una cuenta, y qué hacer si falta: [`SKILLS_LARGOS.md`](SKILLS_LARGOS.md).

**Dirección es el orquestador.** Lo es el modelo principal de la sesión, con sus dos skills cargados. No produce ninguna
columna. Encarga, mira la pieza, decide, hace los commits, sube a R2, escribe en el buzón y actualiza el roadmap. El
árbitro de `producir-episodio` §4 queda solo para las **apelaciones**.

## 3. Los artefactos

Todo vive en la carpeta del episodio, en una subcarpeta `flujo/`: `historia/videos/<NNN-slug>/flujo/`. Las plantillas están
en [`plantilla/`](plantilla/).

| Archivo | Qué es | Quién escribe |
|---|---|---|
| `biblia.md` | La intención del episodio y de cada acto, el estado vivo y el registro de decisiones. Ver abajo | Cada silla escribe su apartado. **Solo Dirección cambia lo decidido** |
| `tablero.json` | Una fila por párrafo audiovisual y una columna por silla. No repite lo que ya está en `escenas.json`, `linea.json` ni `voz_palabras.json`: tiempos, piezas y beats salen de ahí | Cada silla, solo su columna |
| `vueltas/<vuelta>/encargo.md` | Lo que Dirección encarga en la vuelta: unidad, fidelidad, quién trabaja y la pregunta de puerta | Dirección |
| `vueltas/<vuelta>/plan_animacion.md` | El plan de animación plano por plano del acto, atado a los segundos de la voz (§4, «El ritmo visual») | Animación, **antes** de que el Constructor monte |
| `vueltas/<vuelta>/pieza.md` | Qué versión se revisa: el commit, las hojas de cuadros, las medidas y la voz | Constructor |
| `vueltas/<vuelta>/notas_<silla>.md` | Las notas de cada silla sobre la pieza | Cada silla, en su propio archivo |
| `vueltas/<vuelta>/decision.md` | La decisión de Dirección: qué se aplica, qué se rechaza y con qué regla, y si pasa la puerta | Dirección |
| `bitacora_pruebas.md` | Las pruebas con personas, con las respuestas tal cual y el diagnóstico | Enseñar y Plataforma |
| `escucha.md` | Lo que se oyó, quién lo oyó y en qué vuelta. Separa «medido» de «oído por Gerson» | Sonido |
| `datos_<ventana>.md` | Los datos de YouTube a las 48 h, 7 días y 28 días | Gerson los pega; Plataforma los lee |

`<vuelta>` se nombra con la vuelta y la unidad: `V0-episodio`, `V1-episodio`, `V2-acto2`, `V3-acto4`, `V4-episodio`. Si una
vuelta se repite, se agrega una letra: `V2-acto2b`.

Siguen como estaban: `guion-vN.md`, `fuentes.md`, `glosario.txt`, `linea.json`, `animatic_construir.py`, `animatic_escenas.py`,
`escenas.json` (generado: nunca se edita a mano), `narracion*.json`, `musica_*.json`, `sonido_*.json`, `recursos_vN.md` y las
actas del Escribano (`fe_escribano_<acto>_<fecha>.md`, `cotejo_<acto>_<fecha>.md`).

**La biblia** cabe en unas pocas páginas y lleva:

- **Cabecera de estado:** la vuelta actual, la unidad, el siguiente encargo, «bloqueado por» y la última decisión de Gerson
  (con fecha). La otra cuenta y Gerson saben dónde está el episodio leyendo solo esto.
- **Dirección:** la intención en una frase, la emoción, la pregunta central (antes de los 15 s) y dónde se paga, el golpe del
  episodio, el silencio deliberado y **la curva declarada** por escena (`intensidad` 1–5, con el `cambio` «de X a Y»).
- **Los actos:** qué escenas tiene cada uno y su **tarjeta de cinco líneas**: ángulo, escena, dato que se pesa, giro y cierre
  (Texto, firma Dirección). Más la tarjeta del episodio.
- **Registro de hechos y glosario:** cada afirmación con su página y su estado, y los términos que no cambian (Escribano).
- **Mapa de conceptos:** en qué escena se presenta cada concepto y dónde se usa; la cadena que el espectador debe poder contar y
  la pregunta de transferencia (Enseñar).
- **Promesa:** el título elegido entre 10, tres miniaturas en palabras, la **predicción escrita** y el **mapa de bucles**
  (dónde se abre y dónde se paga cada pregunta) (Plataforma).
- **Estructura:** constantes, progresiones, lo que se reserva y el color script por acto.
- **Movimiento:** qué se anima y qué se congela, la escena clímax y la excepción de movimiento (Animación).
- **Pantalla:** la paleta del episodio con unos diez pares de contraste calculados, el reparto del rojo y la ficha de
  subtítulos.
- **Sonido:** la curva de estados de música por escena, dónde calla la voz y el presupuesto de golpes.
- **Imagen:** qué falta, qué existe y qué se rehace, contra R2 y el manifiesto.
- **Descartado, por qué** y **pendientes de Gerson** (una lista corta).
- **Registro de decisiones:** fecha, decisión, regla que la sostiene y quién la apeló.

**El tablero**, fila mínima (ejemplo):

```json
{ "episodio": "003-la-deuda-defraudada", "filas": [
  { "id": "s04.p2", "escena": "s04", "acto": 2, "v": 3,
    "texto":      { "dice": "Ciento veinticuatro mil pesos.", "pantalla": "124 000 PESOS", "fuente": "Quiroz, p. 142", "estado": "verificado" },
    "ensenar":    { "se_entiende": "un solo hombre cobró lo de un pueblo", "concepto": "consolidado", "senal": "cifra junto al rostro" },
    "estructura": { "intensidad": 5, "verbo": "pesar", "plano": "detalle" },
    "animacion":  { "peso": "solemne", "se_mueve": "la cifra cae", "se_congela": "el rostro", "si_se_quita": "se pierde la escala" },
    "imagen":     { "afirma": "el acreedor, de frente, más grande que el Estado", "estado": "existe", "pieza": "tristan_frente_v7" },
    "pantalla":   { "rotulos_nuevos": 1, "encendidos": 3, "esquema": "C" },
    "sonido":     { "musica": "bajo", "silencio": false, "hit": "golpe seco al caer la cifra" },
    "plataforma": { "bucle": "abre: ¿quién cobró?", "riesgo": "bajo" } } ] }
```

Las cifras de este ejemplo no son datos: solo muestran la forma. Quien cambia una columna sube `v` en la fila y avisa a las sillas
afectadas (tabla de impactos, §7). Una columna que ninguna silla lee se quita.

## 4. Las vueltas

| Vuelta | Unidad | Fidelidad | Puerta | Gerson |
|---|---|---|---|---|
| **V0 · Intención** | episodio | palabras | ¿Cabe en una frase de cambio? ¿Tiene tarjeta cada acto? ¿Están los hechos con página? | **Sí** |
| **V1 · Tira** | episodio | un cuadro en grises por párrafo, sin voz, con tiempos estimados | Con la voz tapada, ¿la tira cuenta? ¿Se entiende el orden de los conceptos? | Ve la tira si quiere |
| **V2 · Acto piloto** | 1 acto: el del gancho y el golpe | voz de trabajo del clon, animatic en el motor, música temporal, medidas y un render de revisión a 960 × 540 | ¿La curva medida coincide con la declarada? ¿Se entiende sin contexto? | **Sí** |
| **V3 · Los demás actos** | 1 acto por vuelta | igual que el piloto | Igual que V2, más la continuidad con los actos vecinos | Solo si se reabre la intención |
| **V4 · Episodio entero** | episodio | voz completa, música, sonido y cuadros finales de todo; muestras por tramos solo con pedido | La curva y la escucha completas, el pase final y el nivel Ep. 1 | **Sí** |
| **V5 · Acabado y publicación** | episodio | render final (con pedido), subtítulos, título, miniatura y descripción | El acta dice «doy fe», la escucha está hecha y el paquete está completo | **Sí** (publica) |
| **V6 · Datos** | episodio | Analytics a 48 h, 7 días y 28 días | — | Entrega los datos |

**Si una puerta falla, se vuelve a la vuelta más baja que lo resuelve.** Nunca se vuelve al inicio, y se reabren solo las
filas afectadas:

| Falla | Se vuelve a |
|---|---|
| La intención, el ángulo o la pregunta central | V0 (solo esa parte de la biblia) |
| Una imagen que no afirma lo que dice el guion, o un concepto fuera de orden | V1 (esas filas) |
| La escala, el ritmo, la curva o el sonido de un acto | V2/V3 de ese acto |
| El acabado | V4 |

Si el piloto cambia la intención del episodio, se reabre V0 solo para esas filas y los actos que todavía no pasaron por V3 la
heredan sin rehacer nada.

### V0 · Intención (todo el episodio, en palabras)

Trabajan en paralelo y cada uno escribe su apartado de la biblia:

- **Escribano:** el registro de hechos desde el libro (`historia/bibliografia/`), con página y estado, y el glosario de
  términos fijos. Si ya hay guion, el diff contra la última versión que tuvo fe.
- **Texto:** la tarjeta del episodio y una por acto. El cierre se elige **antes** de escribir el acto. Cada giro y cada dato que
  se pesa llevan su página desde aquí.
- **Enseñar:** el mapa de conceptos del episodio entero, la cadena a contar y la pregunta de transferencia. Lo que se usa antes
  de presentarse se ve aquí o no se ve nunca.
- **Plataforma:** 10 títulos, de los que quedan 3, y 3 miniaturas en palabras. Escribe la **predicción** antes de ver nada. Hace
  la prueba de promesa con 3 personas sobre los títulos: «¿qué esperas aprender?» (es barata y no necesita video).
- **Estructura:** la curva declarada por escena, las constantes, lo que se reserva y un color script por acto en palabras.
- **Animación:** qué se anima y qué se congela, la escena clímax y **las quietudes declaradas** del episodio (§4, «El ritmo
  visual»): dónde la pantalla se queda quieta a propósito y por qué.
- **Pantalla:** la paleta del episodio con sus pares críticos medidos, el reparto del rojo y la ficha de subtítulos. Cierra con
  Dirección las contradicciones de pantalla que estén abiertas.
- **Sonido:** lee el guion en voz alta (una lectura de agente es una estimación y se marca así), escribe la curva de estados de
  música y dónde calla la voz.
- **Imagen:** cruza el guion con R2 y el manifiesto (`recursos/manifiesto.json`): qué existe, qué falta y qué se rehace.
- **Constructor:** baja de R2 lo del episodio y, si ya hay animatic, corre el constructor **sin render**. Mide el tiempo y los
  errores, y escribe qué peldaño alcanzó cada escena (§5).

Luego, el guion. Texto escribe `guion-vN.md` acto por acto desde las tarjetas. El Escribano da fe **por acto**: «doy fe» o «no
doy fe», con un acta. El cotejo lo hace **otra pasada**, distinta de la de quien escribió (lecciones G21 y A3).

**Puerta (Dirección):** ¿cabe en una frase de cambio? ¿Pasa la prueba de fuego (`direccion-historia` §7)? ¿La pregunta suena
antes de los 15 s y se paga tarde? ¿La curva sube y baja con el golpe en su lugar? ¿Tiene cada acto su tarjeta y su cierre?
→ **Gerson** ve la biblia (la cabecera, las tarjetas, la promesa y la curva), no el guion entero salvo que lo pida.

### V1 · Tira (todo el episodio, cuadros en grises)

- **Imagen** hace una miniatura en grises por párrafo, a 360 px, con su **afirmación** en 25 palabras o menos. Usa las piezas que
  ya existen en R2 y bocetos para lo que falta. No se genera nada en Higgsfield todavía.
- **Constructor** arma la tira con el motor (`cuadros_episodio.mjs` a baja escala, o un cuadro por párrafo) y los tiempos
  **estimados** (140 palabras por minuto con pausas; `npm run escaleta`).
- **Estructura** mide a mano la curva: la escala del dominante, el porcentaje de tinta y el plano, en las escenas de intensidad
  4 o más. Hace la prueba de silueta.
- **Enseñar** comprueba en la tira que cada eslabón de la cadena esté **en la imagen**, no solo en la voz.
- **Pantalla** cuenta los rótulos por escena antes de dibujarlos.
- **Texto y Escribano:** si una frase no tiene cuadro, sobra la frase o falta la escena.

**Puerta (Dirección):** con la voz tapada, ¿la tira cuenta? ¿Cada párrafo tiene un sustantivo y un verbo visibles? ¿Está cada
concepto antes de usarse? Dirección **elige el acto piloto**: el del golpe con el gancho, salvo que Enseñar muestre que el acto de
mayor carga conceptual es el que más arriesga.

### V2 · Acto piloto · V3 · Los demás actos, uno por vuelta

Cada acto sube igual. El piloto va primero y lo que se aprende en él pasa a la biblia como regla para los demás.

1. **El texto del acto tiene fe** (acta del Escribano). Sin fe no hay voz.
2. **Sonido** genera la **voz de trabajo** con el mismo clon y motor que la definitiva (`producir-episodio` Fase 2), **una toma
   por escena**. Coteja la toma contra el guion y mide los saltos de tono en las costuras con los actos que ya tienen voz (menos
   de 2 semitonos). Después corre `beats_a_la_voz` / `narracion_tiempos.json`.
3. **Animación** escribe el **plan de animación** del acto (`plan_animacion.md`), plano por plano y atado a los segundos de la
   voz de trabajo, **antes** de que el Constructor monte (ver «El ritmo visual», abajo). Sin plan, el Constructor no monta.
4. **Constructor** monta el acto en el motor **desde el plan**: `animatic_escenas.py` → `animatic_construir.py` →
   `escenas.json`. Lo que el motor no puede hacer del plan lo anota en `pieza.md` y se lo devuelve a Animación; no lo cambia por
   su cuenta. Saca los cuadros del acto (`cuadros_episodio.mjs --solo`), la hoja de contactos y la rejilla, y corre
   `composicion_comprueba.py`. Escribe `pieza.md` con el commit exacto que se revisa.
5. **Sonido** hace el spotting con temporales de la biblioteca común (`musica/BIBLIOTECA.md`) y fija los hit points:
   `musica_construir.py` → `sonido_construir.py`. Los efectos que deben oírse van en las pausas de la voz.
6. **Imagen**, solo para el piloto o cuando haya un estilo nuevo: **una** hoja de prueba en Higgsfield junto a su pariente del
   Ep. 1, medida (detalle de trazo ≥ 55, sombras con b* ≥ 10, ciclos con 1−IoU entre 0,15 y 0,25). Si pasa, va el lote. Antes de
   generar, avisa en el buzón que hay un **lote en curso**. Las imágenes se suben a R2 en la misma sesión.
7. **Constructor** saca el **render de revisión del movimiento**: el tramo animado del acto, a baja resolución, con la voz de
   trabajo y la música temporal (ver «La revisión del movimiento», abajo).
8. **La revisión conjunta** (§5): todas las sillas sobre la misma pieza. La composición se juzga en las hojas; el movimiento, en
   el render.
9. **Prueba con personas, solo en el piloto:** 3 personas sin contexto, con sonido, sobre el acto (2 a 4 min). Antes del play:
   «¿qué esperas?». Antes del cierre: «¿cómo crees que termina?». Al final: qué pasó, en qué segundo te perdiste, qué frase no
   entendiste, el caso nuevo y qué recuerdas. Nunca «¿te gustó?». Las personas las consigue Gerson y ven el render de revisión
   del acto.

**Puerta (Dirección):** ¿la escena clímax del acto es el pico **medido**? ¿Coincide la curva medida con la declarada (1 punto de
desvío como máximo por escena)? ¿Se entiende sin contexto? ¿Cumple el ritmo visual: ningún hueco de más de 3 s sin un cambio en pantalla fuera de las quietudes
declaradas, y lo montado coincide con el plan de animación? ¿Se juzgó el movimiento sobre el render de revisión y no sobre
las hojas? ¿Respeta los bloqueos (§6)? En V3 se pregunta también si el acto empalma
con sus vecinos: términos, música, tono de voz y lo que queda a la vista.
→ **Gerson**, solo en el piloto: el render de revisión del acto y su hoja de cuadros. Se le entrega con el resultado de la
prueba, las notas que Dirección rechazó y una línea del Escribano.

**Con la puerta pasada, el texto del acto se congela.** Desde ahí la voz de ese acto es la definitiva y no se regraba salvo que
cambie el texto por una nota de verdad.

### El ritmo visual y el plan de animación

**Por qué existe esto.** El animatic del sh03 de los shorts salió como diapositivas: doce miniaturas quietas con cortes, y la
pantalla «se dibuja y se sigue dibujando» sin decir dónde poner el ojo (rechazo de Karma; la respuesta está en
`historia/videos/shorts/ep1/sh03/v2/plan_animacion.md`, rama de los shorts). La causa no fue la herramienta: la silla de
Animación **solo medía** lo que montaba el Constructor y nadie comprobó que hubiera cargado su skill. Aquí la silla de Animación
**diseña** el movimiento antes del montaje, y Dirección comprueba que cargó `diseno-y-animacion` (§9, regla 1) antes de leer
su plan.

**La regla del ritmo visual.** Mientras la voz habla, **algo cambia en pantalla cada 3 s como máximo**: casi una animación por
frase. Un cambio es un evento que se ve: algo que entra, se dibuja, se enciende, se tacha, se mueve con su peso, o un movimiento
de cámara con motivo. Un temblor de papel o una partícula de fondo no cuentan. Esta regla es del **cuadro**; la de
`direccion-historia` §4.2 («algo cambia cada 6–20 segundos»: información, emoción, estado visual o lo que está en juego) es del
**plano o la idea**, y las dos valen a la vez.

Excepciones, solo si están **declaradas** en el plan con su motivo (si no, son huecos):

- el **respiro** del párrafo audiovisual (`historia/CLAUDE.md` §8): 1,5–3 s sin voz con la imagen terminada a la vista;
- el **silencio deliberado** (`historia/CLAUDE.md` §6) y la quietud justo antes del golpe;
- la **palabra clave** a pantalla completa, que es quieta por gramática de la serie (`historia/CLAUDE.md` §1.3);
- el **sentido** del párrafo, donde la imagen se queda quieta (`historia/CLAUDE.md` §8), hasta 6 s.

Lo que no es excepción: una imagen entera que se dibuja durante 10 s sin que nada señale el dato que dice la voz. Más
movimiento tampoco es la respuesta: vale «si todo se exagera, nada pesa» (`historia/CLAUDE.md` §4, principio 10) y «si la cámara se mueve, los
elementos quietos». El cambio cada 3 s es casi siempre algo **chico y dirigido**: el rótulo que entra con su palabra, el
subrayado rojo, la flecha que nace, la pieza que se enciende en el tablero que acumula.

**El plan de animación** (`vueltas/<vuelta>/plan_animacion.md`, plantilla en [`plantilla/plan_animacion.md`](plantilla/plan_animacion.md)).
Lo escribe Animación sobre la voz de trabajo ya cotejada, con los segundos de `voz_palabras.json` (`scripts/marcas_voz.py`), no
con tiempos estimados. Por cada plano:

| Campo | Qué dice |
|---|---|
| Plano y tiempo | `s04.p2` · 12,4–21,0 s de la toma |
| Palabra ancla | la palabra de la voz que dispara el evento y su segundo (`«pesos» 14,2 s`) |
| Qué se dibuja o se mueve | el evento, de dónde a dónde |
| Peso | `solemne`, `pesado`, `natural`, `ligero` o `tenso` (`historia/CLAUDE.md` §4) |
| Cámara y motivo | o «quieta» |
| Qué queda quieto | lo que no se mueve mientras tanto, para que el ojo sepa dónde ir |
| Dónde mira el ojo | un solo punto por evento |
| Quietud declarada | si la hay: cuál de las cuatro de arriba y cuánto dura |

Al final del plan, la **cuenta**: eventos por minuto del acto, el hueco más largo fuera de quietudes declaradas (debe ser ≤ 3 s)
y el porcentaje de tiempo con cámara quieta (≥ 20 %, `historia/CLAUDE.md` §4). Enseñar lee el plan para la regla de imagen y
palabra a ±0,5 s, y Sonido para poner los efectos en los eventos. El Constructor monta desde el plan; si el montaje se aparta,
gana el plan hasta que Animación lo cambie.

### La revisión del movimiento

**Las hojas de cuadros fijos no sirven para juzgar movimiento.** Sirven para la composición, la rejilla, el contraste y la
saturación; no muestran si algo entra a tiempo con su palabra, si el ojo sabe dónde ir ni si la pantalla se queda muerta. En
los shorts se vio así: el sh03 pasó por hojas y solo el animatic renderizado a 540 × 960 mostró que eran diapositivas. Por
eso **la puerta de cada acto (V2 y V3) incluye un render corto de baja resolución del tramo animado**: el equivalente en 16:9
del animatic de los shorts.

- **Qué:** el acto entero, o el tramo animado que se revisa si el acto es largo, con la voz de trabajo y la música temporal.
  A **960 × 540** (`--scale=0.5` sobre 1920 × 1080). Sin pulir: es para ver el movimiento, no para mostrar.
- **Cómo:** `scripts/render_tramos.sh <composición> <cuadro_desde> <cuadro_hasta> out/largos/<NNN>/<vuelta> 0.5` y después
  `scripts/unir_tramos.sh`. Para un tramo corto sirve también `revision/previa.mjs`. Concurrencia 3, como dice el script.
- **Dónde:** en `historia/out/` (fuera de git). No va a git ni a R2: se rehace desde el commit de `pieza.md`.
- **Qué se anota en `pieza.md`:** el comando, la ruta, los cuadros que cubre y el tiempo de render **medido** (si no se midió,
  `null`).
- **Quién lo usa:** Dirección y Animación lo miran antes de leer las notas; Gerson lo ve en el piloto y las personas de la
  prueba también. Un agente no ve el movimiento: de este render saca cuadros densos (cada 0,5 s, con `ffmpeg`) para medir los
  huecos sin evento contra el plan de animación, y lo marca como medido, no como visto.

**El render y `historia/CLAUDE.md` §14.** Esa regla dice que para revisar se usan cuadros fijos y hojas, y que un video se
renderiza solo cuando Gerson lo pide. Este flujo no la cambia: el render de revisión de cada acto se hace **con el pedido de
Gerson**, que se da una sola vez al aprobar este punto (§11, punto 3) y vale solo para estos renders de baja resolución por
acto. Mientras Gerson no lo dé, no se renderiza: la puerta del acto se cierra con las hojas y `decision.md` dice «movimiento
sin revisar». Ese acto no se da por terminado en el movimiento hasta que se vea su render.

### V4 · Episodio entero

- **Constructor** junta todos los actos y saca la hoja de contactos del episodio: un cuadro cada 10 a 20 s **y** un cuadro en
  cada golpe y cada aparición de rótulo.
- **Estructura y Animación** miden la curva del episodio contra la declarada.
- **Sonido** hace el mapa de saltos de tono y de LUFS entre escenas, la mezcla (voz a −16 LUFS, música 20 a 24 dB por debajo,
  fundidos de 6 cuadros o más) y prepara la **escucha de solo audio** de los 18 minutos (`historia/CLAUDE.md` §13). La escucha la
  hace Gerson. Si no la hizo, se escribe «no se escuchó» en `escucha.md`.
- **Enseñar y Plataforma:** la segunda prueba con **otras** 3 personas, sobre un recorte de unos 6 minutos (el gancho, los
  cierres de cada acto y el tablero final). Plataforma lee el mapa de bucles con los tiempos medidos.
- **Escribano:** un barrido del episodio por la continuidad de los términos entre actos.
- **Todas:** el checklist de `historia/CLAUDE.md` §13 y la lista «nivel Ep. 1» de `NIVEL_EP1.md`.

**Puerta (Dirección):** pase final (`direccion-historia` §7) y los bloqueos de V4. → **Gerson** ve las hojas y oye el audio. Las
muestras por tramos (`scripts/render_tramos.sh`) se hacen **solo si las pide**.

### V5 · Acabado y publicación

Render final, solo con el pedido de Gerson y con `npm run validar -- <video> --final` sin errores. Subtítulos con whisper y
`glosario.txt`, corregidos a mano. Título, miniatura, descripción con fuentes, capítulos copiados del MP4 y la declaración de voz
sintética. El roadmap se actualiza y R2 queda en «Sin subir: 0».

### V6 · Datos

Gerson pega los datos a las 48 h, a los 7 días y a los 28 días en `datos_<ventana>.md`. Plataforma los compara con la
predicción y propone **un solo cambio**, que entra en la V0 del episodio siguiente.

## 5. La revisión conjunta (cómo se cierra cada vuelta)

Es lo que reemplaza a las auditorías sueltas. Pasa en V0, V1, V2, V3 y V4.

1. **Encargo.** Dirección escribe `vueltas/<vuelta>/encargo.md`: la unidad, la fidelidad, qué sillas producen, la pregunta de
   puerta y los bloqueos que se aplican. Cada silla recibe un encargo con la plantilla de `producir-episodio` §3 **y** la orden
   de invocar su skill con la herramienta Skill antes de trabajar (§9, regla 1).
2. **Producción en paralelo.** Cada silla trabaja en su columna del tablero y en sus archivos. Un archivo tiene un solo dueño.
3. **La pieza.** Constructor la integra y escribe `pieza.md`: el commit, las hojas, el render de revisión (en V2 y V3), las
   medidas y qué peldaño alcanzó cada escena. **Desde aquí nadie toca la pieza hasta que se decide.**
4. **Revisión en paralelo.** Las once sillas revisan **esa** pieza. Cada una escribe `notas_<silla>.md`. Cada nota dice:
   - el lugar (escena y párrafo, o el segundo);
   - qué pasa y qué propone;
   - a quién afecta (tabla de impactos, §7);
   - la prioridad, según `direccion-historia` §0: verdad > emoción > historia > ritmo > imagen > adorno;
   - si bloquea, con la regla que lo sostiene (§6);
   - si es medido, observado o sin ver. Un agente no oye ni ve el movimiento: lo que dice del sonido o del movimiento es
     medido o razonado, y se marca así.
5. **Respuesta cruzada, solo si hace falta.** Si una nota cambia la columna de otra silla, esa silla responde en su propio
   archivo de notas: acepto, ajusto (cómo) o rechazo (por qué, con su regla). Se hace una ronda corta y nada más.
6. **Proyección y decisión.** Dirección **primero mira la pieza sola** (las hojas, el render de revisión si lo hay y la voz con
   sus tiempos) y anota dónde se
   cae. Después lee las notas y escribe `decision.md`: qué se aplica, qué se rechaza y con qué regla, y si la puerta pasa. Hace un
   **pase de equilibrio**: ¿la pieza quedó cargada hacia un lado (todo texto, todo imagen, todo movimiento, todo música)?
7. **Apelación.** Una silla que cita su regla puede apelar. Va al árbitro de `producir-episodio` §4, que decide con el orden de
   autoridad de ese skill.
8. **Cierre.** Dirección actualiza la cabecera de la biblia y el registro de decisiones, hace el commit (`Ep. N · <vuelta>:
   <decisión en una línea>`), escribe **un** `AVISO` en el buzón y actualiza su tarea del roadmap.

## 6. Qué bloquea (y en qué vuelta)

Bloquea poco y solo cuando se puede comprobar. Todo lo demás es un aviso que Dirección pesa.

| Silla | Bloquea | Vuelta |
|---|---|---|
| Dirección | Algo contradice una decisión escrita de Gerson | todas |
| Dirección | El planteo o la pregunta central no se entiende para quien no conoce el tema | V0, V1, V2 |
| Escribano | Un dato, una cita o una atribución sin fuente, o una cita que no es literal (`[VERIFICAR]` en voz o pantalla) | todas; en V5 no puede quedar ninguno |
| Escribano | Un término o un referente roto («el mismo», «ese») que haría entender otra cosa | V0, V2, V3 |
| Escribano | Un acto sin el cotejo de otra pasada | antes de su voz |
| Texto | Un acto sin ángulo ni cierre elegido, o un cierre del episodio que no responde la pregunta abierta | V0 |
| Texto | Un giro sin página de la fuente | V0 |
| Enseñar | Un concepto o un nombre usado antes de presentarse, o un término con dos sentidos | V0, V1 |
| Enseñar | Un eslabón de la cadena que solo está en la voz | V1, V2, V3 |
| Estructura y Animación | El pico declarado no es el pico medido, o la curva se desvía más de 1 punto en una escena | V2, V3, V4 |
| Animación | Más de 2 rótulos nuevos a la vez o más de 4 piezas con texto encendidas (`historia/CLAUDE.md` §5), o un corte que salta (lecciones M11–M13). Bloquea cuando hay cómo comprobarlo; si no, avisa | V2, V3, V4 |
| Animación | El movimiento de un acto dado por bueno sin su render de revisión (se escribe «movimiento sin revisar») | V2, V3 |
| Animación | Un acto sin plan de animación, o un hueco de más de 3 s sin un cambio en pantalla mientras habla la voz, fuera de las quietudes declaradas (§4, «El ritmo visual») | V2, V3, V4 |
| Imagen | Una imagen que afirma más o algo distinto que la fuente: una cara inventada de una persona real o un anacronismo | V1 en adelante |
| Imagen | Un estilo fuera de las medidas del Ep. 1, o una pieza usada que no está en R2 ni en el manifiesto | V2 en adelante |
| Pantalla | Texto entregado con contraste menor a 4,5:1 (también atenuado), una señal que solo existe en color, o el rojo fuera del reparto declarado | V2 en adelante |
| Sonido | Una toma que dice otra palabra o un nombre mal dicho, o un efecto o una música que tapa una cifra o un nombre | V2, V3, V4 |
| Sonido | Un salto de tono de 2 semitonos o más entre escenas | V4 |
| Sonido | Renderizar sin la escucha de Gerson o sin escribir «no se escuchó» | V5 |
| Plataforma | Un título o una miniatura que prometen lo que el episodio no paga | V0, V4 |
| Plataforma | Publicar sin la declaración de voz sintética o sin el paquete mínimo (título, miniatura, descripción con fuentes y subtítulos) | V5 (solo la subida) |
| Constructor | El constructor termina con errores, o fallan `typecheck`, `reglas` o `validar`, o R2 y el manifiesto no coinciden | toda pieza |

**La prueba con personas no bloquea.** Si se hizo, el resultado entra en la decisión. «2 de 3 resuelven el caso nuevo» es la
meta, pero es una hipótesis nuestra y solo avisa. Si no se hizo, la biblia dice «sin personas» y nadie puede declarar «se
entiende» sobre ese tramo. **Un agente nunca cuenta como persona.** Un agente lector sin contexto puede hacer una «prueba de
texto», que se marca así y solo avisa.

## 7. Tabla de impactos (quién avisa a quién)

| Si cambia… | avisa a… |
|---|---|
| la intención, el `cambio` o la intensidad de una escena (Dirección) | Texto, Escribano, Enseñar, Sonido, Animación, Estructura |
| una frase, su orden o un corte (Texto) | Escribano (fe), Sonido (la toma de esa escena), Enseñar, Plataforma si toca el gancho o un bucle |
| un dato o su página (Escribano) | Texto, Pantalla (el rótulo), Imagen (si la imagen lo afirma) |
| un concepto o su orden (Enseñar) | Texto, Escribano, Imagen, Pantalla |
| el título, el gancho o un bucle (Plataforma) | Texto, Dirección, Sonido |
| la curva, el color script o lo reservado (Estructura) | Dirección, Animación, Pantalla, Sonido |
| el momento en que entra algo o la cámara (Animación) | Sonido (sincronía y efectos), Enseñar (imagen y palabra a ±0,5 s), Pantalla |
| una imagen o su estilo (Imagen) | Pantalla (color y contraste), Animación, Estructura |
| la posición, el tamaño, el color o la letra de una pieza (Pantalla) | Animación, Imagen, Enseñar (legibilidad), Dirección si toca el golpe |
| una toma, un silencio, la música o la mezcla (Sonido) | Dirección, Animación (el golpe visual), Constructor (los tiempos), Plataforma (la apertura) |
| las zonas, los márgenes, el esquema de `escenas.json` o un componente compartido (Constructor) | Pantalla, Animación, Estructura; y la otra cuenta por el buzón |

## 8. Las dos cuentas

Los largos los produce **la sesión de la otra cuenta** (en el buzón: `largos`). Esta cuenta (`flujo`) diseñó este flujo y lleva
los shorts. No comparten conversación: comparten el repo.

**Quién es dueño de qué:**

| Carpeta o archivo | Dueño | La otra cuenta |
|---|---|---|
| `historia/videos/NNN-*/` desde el Ep. 3 | `largos` | No escribe. Lee |
| `historia/src/` y `historia/scripts/` (el motor) | `largos` | Pide por el buzón (`PEDIDO`) |
| `historia/src/shorts/` y lo que sea solo de los shorts | `flujo` | Pide por el buzón |
| `historia/videos/shorts/` | `flujo` | Lee |
| `historia/videos/largos/` (este flujo y el buzón) | `flujo` mantiene el flujo; cada cuenta escribe sus mensajes | Propone cambios con un mensaje `PROPUESTA-FLUJO` |
| `historia/CLAUDE.md`, skills, `COMPOSICION_PANTALLA.md`, `DIRECCION_EXPEDIENTE.md`, `lecciones.md` | Compartidos | Se cambian solo con un `AVISO` previo, o con un `PEDIDO` si el cambio es grande |
| `roadmap/roadmap.json` | Cada cuenta, **solo su propia tarea** | Un choque en `ROADMAP.md` se resuelve en el JSON (`CLAUDE.md` raíz) |
| La página de revisión (`historia/revision/`) | Quien tenga permiso para republicarla | Si no puede, `PEDIDO` a quien pueda |

**Cómo se hablan:** por el buzón, [`buzon/README.md`](buzon/README.md). Un mensaje por archivo, con cabecera fija. Se leen todas
las ramas con `bash historia/videos/largos/buzon/leer.sh <para>`. Se lee al empezar cada sesión y antes de cada puerta. Se escribe
al cerrar cada puerta (solo Dirección), antes de tocar algo común, cuando Gerson decide algo que el otro necesita saber y cuando
falta algo que solo el otro sabe.

**Ramas:** el repo trabaja sobre `main` (`CLAUDE.md` raíz). Si una sesión solo puede empujar a su propia rama, empuja ahí y
`leer.sh` la encuentra igual. Lo que tiene que llegar a `main` (este flujo, el buzón, los episodios) lo fusiona Gerson o quien
él indique. **Este flujo tiene que estar en `main` antes de que la otra cuenta empiece**: si no, no lo ve.

**Las notas de Gerson** llegan por la página de revisión. Cada cuenta procesa solo las de sus episodios
(`historia/revision/README.md`). Una nota que cambia la serie o el flujo se copia al buzón como `DECISIÓN`.

## 9. Reglas de orquestación

1. **Cada silla invoca su skill con la herramienta Skill antes de trabajar** y en la cabecera de su archivo copia una frase
   textual del skill con su sección. Dirección comprueba la frase contra el `SKILL.md` del disco (`grep -F`). Si el skill no se
   cargó, la entrega no cuenta y se rehace. Así se descubrió en los shorts que el constructor del S6 v3 solo había cargado
   `canal-historia` y por eso los dibujos salieron como boceto.
2. **Las sillas se hablan por archivo**: su columna del tablero y sus notas. Ninguna edita la columna ni las notas de otra.
3. **Un archivo, un dueño**, también entre agentes en paralelo (`producir-episodio` §1).
4. **Los agentes no hacen commits**, no tocan `roadmap/` ni suben a R2. Eso es de Dirección (el orquestador).
5. **La voz:** el mismo clon y el mismo motor que se publicarán, una toma por escena, desde V2 y solo en el acto cuyo texto tiene
   fe. Nada definitivo de un acto antes de que pase su puerta.
6. **Render:** solo con el pedido de Gerson (`historia/CLAUDE.md` §14). La composición se revisa con cuadros fijos y hojas; el
   movimiento de cada acto, con su render de revisión a 960 × 540 (§4, «La revisión del movimiento»), que se hace con el pedido
   permanente que Gerson da al aprobar §11, punto 3. Las muestras por tramos de V4 y el render final siguen pidiéndose una por
   una.
7. **Lo que no existe no frena:** si una medida necesita un script que todavía no existe, se hace a mano y se marca «a mano».
8. **Sin secretos ni créditos** en el repo, el buzón o el chat. Gerson pidió que no se hable de créditos.
9. Siguen valiendo el rigor, R2 como única fuente (`historia/CLAUDE.md` §1.1), el roadmap en cada puerta de Gerson y las pruebas
   en verde antes de cada commit: `npm run typecheck`, `npm run reglas`, `npx tsx scripts/validar.ts <video>` y
   `node roadmap/generar.mjs --comprobar`. Antes de cada push, `git pull --no-rebase origin main`.

## 10. Lo que falta en el motor (primer trabajo de la cuenta `largos`)

El flujo corre sin esto. Cada pieza acelera una medida que hoy se hace a mano. Al terminar cada una, se avisa en el buzón.

| Falta | Para qué | Lo pidió |
|---|---|---|
| Constructor con `--solo <escenas>` y su tiempo medido | Iterar un acto sin regenerar todo el episodio | Constructor |
| Hoja «antes y después» del mismo tramo (`cuadros_episodio.mjs` con `vN/` y `vN-1/`) | Revisar el cambio sin render (`APRENDIZAJES_PRODUCCION.md` §4) | Constructor |
| Hoja generada con el peldaño de cada escena | La cabecera de la biblia sin contarlo a mano | Constructor |
| Cuadros en cada beat y en cada rótulo, no solo «cada N s» | Que la revisión no se salte el golpe | Constructor |
| Huecos sin evento: lista de los tramos de más de 3 s sin un cambio en pantalla, contra las quietudes del plan de animación | La puerta del ritmo visual sin contarlo a mano | Animación |
| Curva medida: la escala del dominante, la tinta y la actividad por ventana de 10 s, contra la `intensidad` | Las puertas de V2 a V4 | Estructura y Animación |
| `color_comprueba.py`: contraste entregado de cada rótulo | El bloqueo de Pantalla | Pantalla |
| Vista del tablero: `tablero.json` junto con los tiempos y las piezas medidos | Leer una fila con todo | Constructor |

Los umbrales de actividad (px/s) son hipótesis hasta calibrarlos contra el Ep. 1.

## 11. Lo que decide Gerson

1. **Si aprueba este flujo** para los largos desde el Ep. 3, en lugar de las fases 1–6 de `producir-episodio`.
2. **El dueño del motor:** la cuenta `largos` (§8).
3. **El render de revisión del movimiento:** si da, una sola vez, el pedido permanente de renderizar cada acto a 960 × 540 en
   su puerta (V2 y V3), como pide `historia/CLAUDE.md` §14 para cualquier render. Si no lo da, los actos se cierran con hojas y
   con «movimiento sin revisar». Las muestras por tramos de V4 las sigue pidiendo una por una. Queda a su criterio si prefiere
   actualizar el texto de §14 para que lo diga.
4. **Las personas de prueba:** quién las consigue, 3 para el piloto y otras 3 para V4. Mientras tanto, «sin personas».
5. **El orden de prioridad:** si «se entiende» sube por encima de «emoción». La mesa lo dejó como estaba en
   `direccion-historia` §0.
6. **Los skills de la cuenta:** si `alineacion-visual` y `skill-tipografico` (de esta cuenta) se copian al repo para que la otra
   cuenta los tenga. Son material de su cuaderno.
7. **Los datos de YouTube:** si los comparte a las 48 h, 7 días y 28 días (V6).

## 12. Cómo entra el Ep. 3 (va por el guion v7)

El Ep. 3 no se reinicia. Entra por **una V0 de diagnóstico**: se reconstruye la biblia desde lo que ya existe y cada pendiente
se asigna a la vuelta que lo resuelve. Lo que sigue lo hace la cuenta `largos`, en este orden.

1. **Leer:** `RETOMAR_EP3.md`, `pendientes_2026-12-05.md`, `guion-v7.md`, los arbitrajes y las auditorías del 2026-12-04 y el
   buzón.
2. **V0 de diagnóstico, en paralelo:**
   - **Escribano:** el diff de `guion-v7.md` contra la v6, que tiene fe (`fe_escribano_v6_2026-12-04.md`). Arma el registro de
     hechos de la v7 y cierra las frases marcadas [cotejo], entre ellas «varias docenas», que no coincide con el libro
     (`cotejo_v6_cambios_2026-12-04.md`). Lista las frases que cambiaron: esa lista dice qué tomas de la voz v6 y qué partes de
     las muestras A y B ya no valen. Lista también las frases que aprobó Gerson, que no se tocan.
   - **Dirección:** `flujo/biblia.md` desde la v7. Resuelve la curva: la del guion es `4·3·2·5·3·4·3·2` y la de `escenas.json`,
     `4·3·2·5·4·4·4·3` (`auditoria_visual_direccion_2026-12-04.md`, hallazgo 15; el arbitraje visual, C30). Define los actos.
   - **Texto:** tarjetas retroactivas del episodio y de cada acto, y las cuatro pruebas del taller sobre las escenas débiles ya
     conocidas (la segunda mitad de la ESC 1, la ESC 2 y la ESC 6). Lo que haga falta va a una v8, no se toca la v7.
   - **Enseñar:** el mapa de conceptos desde la v7 («consolidación» frente a «consolidados») y los hallazgos 1–10 de
     `auditoria_visual_multimedia_2026-12-04.md`, convertidos en filas del tablero.
   - **Plataforma:** la ficha de promesa (10 títulos de los que quedan 3, 3 miniaturas y la predicción escrita) **antes** de oír
     la apertura.
   - **Pantalla:** cierra con Dirección las contradicciones de pantalla (el rojo, el tamaño de letra, el texto por minuto y las
     casillas del 65 %) y mide el contraste entregado en las muestras A y B. Lo que solo Gerson decide va a su lista.
   - **Imagen:** cruza `auditoria_chatgpt_2026-12-04.md` y `pendientes` §3–4 con la v7, escena por escena, sin generar nada.
   - **Constructor:** baja de R2 lo del Ep. 3 y corre el constructor sin render. Mide el tiempo y los errores, y escribe qué
     peldaño alcanzó cada escena. Hoy solo las ventanas A (0:00–2:00) y B (3:56–5:56) llegaron a muestra.
   - **Sonido:** crea la tarea de sonido del Ep. 3 en `roadmap/roadmap.json` (lo no medido, en `null`) y marca qué escenas hay
     que regrabar según el diff del Escribano.
3. **Puerta V0 → Gerson**, en un solo mensaje: la biblia y la lista corta de lo que solo él decide.
4. **V1:** la tira del episodio con las piezas que ya existen.
5. **V2, acto piloto:** el del gancho y el golpe, es decir, lo que cubrían las muestras A y B, **regrabado y medido contra la v7**.
   Las muestras A y B no se dan por buenas con la voz v6 porque medirían un texto que ya no existe.
6. **V3** sobre los demás actos y **V4** sobre el episodio, como en §4.

El Ep. 4 (`004-el-lavado`) y los que siguen entran por V0 completa.

## 13. Qué cambió respecto de `producir-episodio`

1. Las seis fases lineales pasan a ser vueltas sobre una pieza que sube de fidelidad.
2. Las auditorías sueltas al final se reemplazan por una revisión conjunta de las once sillas sobre la misma versión, en cada
   vuelta.
3. Hay una dirección única (el orquestador, con `direccion-historia`) que decide en cada puerta y escribe su regla.
4. Lo barato se hace sobre el episodio entero. Lo caro se hace por acto, y el acto piloto va primero.
5. La voz entra por acto, cuando el texto de ese acto tiene fe, y no el episodio entero de una vez.
6. La curva declarada se mide contra la montada en cada acto, y no recién en la auditoría final.
7. Hay una prueba con personas en el piloto y en V4, y una prueba de promesa en V0.
8. Una biblia y un tablero compartidos reemplazan los informes por silla.
9. Si una puerta falla, se vuelve a la vuelta más baja que lo resuelve, nunca al inicio.
10. Las dos cuentas se hablan por un buzón en el repo y cada archivo tiene un dueño.
11. La silla de Animación **diseña** el movimiento antes del montaje: un plan plano por plano atado a la voz, con la regla de un
    cambio en pantalla cada 3 s como máximo y sus quietudes declaradas. Viene del sh03 de los shorts, que salió como
    diapositivas porque Animación solo medía.
12. El movimiento se juzga sobre un render de revisión de cada acto a 960 × 540, no sobre hojas de cuadros fijos, con el pedido
    permanente de Gerson que exige `historia/CLAUDE.md` §14.
