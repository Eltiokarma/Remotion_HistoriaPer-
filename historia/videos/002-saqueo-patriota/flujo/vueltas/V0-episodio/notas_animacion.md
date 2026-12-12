# Notas de Animación · V0-episodio (Ep. 2 «Saqueo patriota»)

<!-- Plantilla: historia/videos/largos/plantilla/notas_silla.md. Silla Animación, 2026-12-11. -->

- **Skills cargados:** `.claude/skills/diseno-y-animacion/SKILL.md` (Read, entero). Además: `historia/CLAUDE.md` §4 y §5, `historia/.claude/skills/canal-historia/movimiento.md`, `producir-episodio/lecciones.md` («Pantalla y carteles» P1–P32, «Movimiento y cámara» M1–M19), `DIRECCION_EXPEDIENTE.md` §4, §16, §17.6, §25 y §28.
  - Frase textual: «Si un estado fijo bien rotulado comunica lo mismo, gana el fijo.» (§D «Mover», 1. ¿Se anima?)
  - Frase textual: «Anima el cambio que hay que inferir; congela lo que hay que comparar.» (§D «Mover», 1. ¿Se anima?)
  - Frase textual: «Como máximo un momento memorable por flujo.» (§C «Dar sistema y carácter», «No genérico», Presupuesto de sorpresa)
  - Frase textual: «Si la última línea queda vacía, quita la animación.» (§D «Mover», 8. Ficha de movimiento)
  - **Qué tomo y qué no:** del skill, el método (oficio antes de mover, ficha, «si se quita, se pierde», presupuesto de sorpresa). **No** tomo su escala de milisegundos ni sus curvas de interfaz: mandan los pesos del canal (`solemne`, `pesado`, `natural`, `ligero`, `tenso`; `historia/CLAUDE.md` §4 y `movimiento.md`). Las frases en `si_se_quita` del tablero salen de la ficha de movimiento (§D.8).
  - Umbrales de carteles: los del canal (`CLAUDE.md` §5 y FLUJO §6): 2 rótulos nuevos, 4 piezas con texto encendidas, 6 visibles. No uso los números de mi r2 de la mesa (5 y 12), que eran de interfaz.
- **Pieza revisada:** no hay `pieza.md` de V0. Mido `escenas.json` del árbol en HEAD `fd65df53` (sha1 `91a076aaeeb1…`, último commit que lo toca: `ec14fc2e`) y `animatic_escenas.py`. **Sin render y sin cuadros**: todo lo que digo de «se ve» es lectura de datos y va marcado. Duración real de cada escena = `duracion_s` + suma de `voz_respiros` + `cola_s` (así la calculan `composicion_comprueba.py` y `empalmes.py`); episodio entero 1080,8 s (18:00).

## Cifras del episodio (todas de `escenas.json`; «medido» = calculado de los datos, «estimado» = con una suposición que se dice)

| Qué | Cifra | Estado |
|---|---|---|
| Tomas de cámara | 144 (50 `solemne`, 94 `pesado`); 29 son viajes por el riel (91,2 s = 8,4 % del episodio) | medido |
| Tomas con `motivo` anotado | 144 de 144 | medido |
| Motivos: de relato (voz, viaje, ventana, vuelve) / de encuadre (`composición`, `auditoría 4-dic`) | 116 / 28 (19 %) | medido (por el comienzo del texto del motivo) |
| **Cámara quieta, definida por tomas** (tiempo sin ninguna toma en curso) | **865,6 s de 1080,8 = 80,1 %** (por escena: 73 a 86 %) | medido |
| Cámara quieta contando la deriva lenta como movimiento (deriva con peso 1 con escala ≤ 1,5; 0 desde 2,4) | 228,6 s = **21,2 %** | **estimado**: supone que la escala se sostiene tras cada toma y que dentro de una ventana (escala ≥ 2,4) no hay deriva; la ventana lleva su propio paneo, que no cuento |
| Cortes: pose inicial de cada escena = última pose de la anterior | 0 px en las 9 uniones | medido (datos) |
| Aperturas con `anticipa` y `en` < 0,45 s (M11) | 0; hay 3 aperturas «sin anticipación: abre la escena» (s02, s05, s07) | medido |
| `derivaFase` de cada escena = inicio acumulado con respiros y cola (M12) | coincide en las 10 | medido |
| Comprobador de composición (`composicion_comprueba.py`, hoy) | 0 corridas > 4 encendidas; 0 corridas > 6 visibles; 0 sin línea; 21 grupos «casi alineados»; 4 piezas fuera de zona segura. Máximos puntuales: 5 encendidas en s06 (ep. 614 s, < 1 s) y 4 en el resto; 6 visibles como tope | medido |
| Rótulos nuevos por minuto (solo piezas con `en` fijo, capas de ventana, rótulos de abajo y capas de cierre) | 173 entradas = 9,6 por minuto (la auditoría del 4-dic contó 14,8 a 17,1) | **estimado**: el comprobador no mide «nuevos a la vez»; no entran las 666 piezas con `en = −1` (ya estaban en el tablero) |
| Máximo de entradas en 2 s | 2 en ocho escenas; 3 en s02 (45,9 s); 5 en s09 (199,2 s, el cierre) | estimado (misma salvedad) |
| Mascotas: apariciones / segundos / porcentaje | 12 (10 del guion, la coda y el cruce del cierre) / ≈ 36 s / 3,3 % (≈ 23 s y 2,1 % sin el cruce del cierre de 12,8 s) | segundos estimados de las claves; la última clave no trae su salida |
| Viajes seguidos del mismo tipo (M14: «ninguna se repite tres veces seguidas») | corridas de 7 (s01 → inicio de s02) y de 5 (s09) | medido |

## Notas

Prioridad: verdad > emoción > historia > ritmo > imagen > adorno. «Bloquea» se refiere a las reglas de Animación del FLUJO §6; ninguna nota bloquea hoy con base medida. Vuelta: la que resuelve; la V0 solo decide o escribe la biblia. Los actos son los de «partes» del guion (vistas de tramo al cierre de s03, s05, s08 y s09), a confirmar por Dirección: A1 = s00–s03 · A2 = s04–s05 · A3 = s06–s08 · A4 = s09.

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Estado | Vuelta |
|---|---|---|---|---|---|---|---|
| 1 | Episodio · escena clímax | El único 5 de la curva es s07 (`escenas.json`: intensidades 3·2·3·4·3·4·3·5·3·3) y el guion lo llama el pico. Confirmar s07 como clímax en la biblia; la exageración reservada (§4, principio 10) vive ahí. | Dirección, Estructura | emoción | no | medido (curva declarada); el pico **medido** queda para V3 | V0 decide · V3 (A3) mide |
| 2 | s07 · movimiento del pico | La cámara del pico no se distingue: sus viajes duran 4,2 s `solemne` como los otros 25; el «viaje más largo del episodio» (texto de `intencion` y del guion) no es cierto en px (el de abrir s02, 1849→1821, mide 20 808 px; el de Quirós, 11 383) y su ida y vuelta (8,4 s) iguala la de La Mar en s09 (8,2 s). Además llega después de tres viajes en 21 s (s06 a 90,6 s y 102,7 s, y la apertura de s07). Propongo: corregir la frase de `intencion` y, en V3, quitar o fundir uno de los viajes previos para que el del arco de Quirós llegue sobre cámara quieta. No alargar el viaje: la voz lo fija (pausa de 5 s). | Estructura, Constructor | ritmo | no | medido (datos) | V3 (A3) |
| 3 | Episodio · excepción de movimiento | La excepción es M7: la sorpresa del gato sobre fondo ocre, 1,4 s, corte seco de ida y de vuelta, a los 62,67 s de s07 (12:08), en un episodio donde nada entra ni sale de golpe (M1). Es la única vez que un personaje ocupa todo el cuadro. Se protege: ninguna otra pieza usa fondo ocre a pantalla completa ni corte seco dentro de una escena (el corte por forma de s06 dura 0,04 s y es otra transición, la 5). | Dirección, Estructura, Pantalla | emoción | no | medido (datos) · el corte sin ver | V0 decide |
| 4 | s07.p3 · dónde cae la sorpresa | M7 está anclada a «al menos cincuenta por ciento» (ganancia en Inglaterra, dato de un testigo). El A2 la tenía en «90 000 pesos por nueve años» (`mascotas_A2.json`), que es el monto del contrato, y el giro de la escena es p5 («un antiguo socio»). Pregunta a Texto y Dirección: ¿la exageración cae sobre el dato que pesa? Si se mueve, es una línea del tablero, no de la voz. | Texto, Dirección | historia | no | observado (datos) | V0 pregunta · V3 (A3) |
| 5 | Episodio · exageración repartida | Hay cuatro tamaños de exageración y el del pico no es el mayor: M7 (escalón 2, 1,4 s) y Quirós nivel 1 (a los 67 s) contra La Fuente nivel 2 (s06) y M9–M10 (escalón 3, «el gato cae tieso», s09, 15:40 y 16:39). Además la pieza `EP1/PEZUELA` lleva nivel 3 con lentes en las diez escenas (viene del Ep. 1). Propongo dejar escrito el orden: M7 = la reservada; M10 = el remate del arco de mascotas, sin M9 a su lado (dos gags de escalón 3 en 59 s se comen el remate); y comprobar si `EP1/PEZUELA` se ve en las escenas 4 a 9. | Dirección, Estructura, Imagen | emoción | no | observado (datos); qué se ve de Pezuela, sin ver | V0 decide · V3 (A4) |
| 6 | Mascotas · cuenta y arco | 12 apariciones, ≈ 36 s (3,3 %): escalón 1 = M1, M2, M3; escalón 2 = M4 a M8; escalón 3 = M9, M10 + la coda M11 y el cruce del cierre M12 (estos dos no entran en la tabla de diez del guion). El orden no retrocede y cada una declara su función de tono. §17.6 propone de 8 a 12: está en el techo. Tienen arco; el arco sube hasta s09, no hasta s07. | Dirección | historia | no | medido (apariciones) · estimado (segundos) | V0 anota · V4 mide |
| 7 | Mascotas · reparto en el tiempo | Hueco de 4:39 sin mascota (de 2:35 a 7:14: s02, s03 y la mitad de s04), por regla escrita («ninguna en ESC 2 y 3»); y racimo al final: cuatro apariciones entre 15:40 y 17:47, con el cruce del cierre de 12,8 s (el 36 % de todos los segundos de mascota). Sin cambio en V0; en V4 mirar si el hueco se siente (no hay otro alivio en esa tira: solo los viajes y las ventanas). | Dirección, Sonido | ritmo | no | estimado | V4 |
| 8 | `mascotas_A2.json` | Está desfasado: lista el cuervo «ladeado» de s00, s01, s04, s06 y s09 con `hasta: 99`, el gato de s05 «orejas-abajo/reojo» y el de s07 a 56,1 s, y ninguna de las doce apariciones que hoy construye `animatic_escenas.py` (en `escenas.json`, `mascotas` y `sorpresas`). Dirección: marcarlo como histórico del A2 o retirarlo, para que nadie mida contra él. | Dirección, Constructor | verdad | no | medido (comparado con `escenas.json`) | V0 |
| 9 | Cámara · motivos | 144 de 144 con motivo (medido). 28 (19 %) son de encuadre («composición, esquema C…», «auditoría 4-dic…»), no de relato: corrigen un corte por el borde o una alineación. Es aceptable (cuenta como «revelar»), pero cada una es movimiento que baja el tiempo de cámara quieta. En V3 quitar las de encuadre que se puedan resolver moviendo la pieza y no la cámara. | Pantalla, Constructor | ritmo | no (aviso: motivo anotado) | medido | V3 |
| 10 | Cámara · quieta ≥ 20 % | Cumple por tomas: 80,1 % (medido). Cumple justo si la deriva lenta cuenta como movimiento: 21,2 % (estimado). La deriva es la excepción declarada M7/§19 y §25.3.4 dice que no cuenta; lo anoto para que nadie la agregue a otras capas. En V4 medir con cuadros cada 1 s, no con datos. | Estructura, Constructor | ritmo | no (aviso) | medido / estimado | V4 |
| 11 | s03 · silencio | El guion y la biblia dicen «nada se mueve» en el silencio de 2,1 s (5:50–5:52). La deriva sigue (peso 1 con escala 1,16): el punto de fuga recorre hasta ≈ 48 px/s. No sé si se nota: sin ver. Dos salidas: declarar «nada se mueve salvo la deriva» o pedir al motor `deriva` por tramo (no lo hay: `deriva` es 0 a 1 para toda la escena). | Sonido, Constructor (motor) | ritmo | no | medido (datos) · efecto sin ver | V3 (A1) |
| 12 | Cortes M11–M13 | M11 (anticipación al abrir): cerrado en los datos, las tres aperturas van sin `anticipa`. M12 (deriva con el reloj del episodio): cerrado en los datos. M13a (la barrida del acta): los cruces de las tres actas duran 1,0 s y el de la fragata 2,0 s (30 y 60 cuadros, `solemne`), contra los 6 cuadros del A4: cerrado en los datos. **M13b abierto:** las diez escenas salen con `transicion_salida: corte`, y la tarjeta SAQUEO PATRIOTA (s02) corta seco al corcho de s03 (4:33): el arreglo que pedía `salto_cortes` (fundido de 6–8 cuadros) no está. Ninguna medida de cuadros de esta vuelta. | Constructor (motor), Dirección | ritmo | no por ahora: lo comprobable (datos) está cerrado; M13b se confirma con dos cuadros del corte | medido (datos) · imagen sin ver | V3 (A1) pide el fundido · V4 confirma con cuadros |
| 13 | Carteles · presupuesto, tramos que pasan | Con los datos de hoy ningún tramo pasa del tope de 4 encendidas ni de 6 visibles (0 corridas): la auditoría de composición del 5-dic (11 y 9 corridas) ya no se reproduce; las correcciones 1 a 4 están aplicadas. Quedan, sin bloquear: 21 grupos «casi alineados» (s04 373 s, s08 a 773–858 s, s06 a 612–666 s, entre otros) y 4 piezas fuera de zona (s01 LASERNA y HEREDAN, s04 COCHRANE y KINDER, s09 V_CANJE). | Pantalla | ritmo | no | medido | V2/V3 de cada acto: cerrar los 21 «casi» y los 4 márgenes |
| 14 | Carteles · «más de 2 nuevos a la vez» | El comprobador no lo mide. Por mi cuenta (estimado): el único tramo claro es el cierre de s09 (199,2 s de la escena): PRÓXIMO, LA DEUDA DEFRAUDADA, LEY, RECREACIÓN y RAMÓN CASTILLA entran en 1,3 s, y ECHENIQUE 0,9 s después (más la pregunta del anzuelo). Contado por rótulo es un bloqueo (FLUJO §6); contado por pieza (título, ley con sus tres rótulos internos) son 2 nuevos y pasa. Dirección decide cuál es el criterio. Si cuenta por rótulo: escalonar RECREACIÓN y RAMÓN CASTILLA ≥ 1,0 s después de la ley. Segundo caso, menor: s02 a 45,9 s (la tira SECUESTRO y el rótulo de abajo). | Pantalla, Dirección | ritmo | **condicionado al criterio** de Dirección; hay cómo comprobarlo con cuadros | estimado | V0 decide el criterio · V3 (A4) corrige · V4 mide |
| 15 | Carteles · densidad del 4-dic | Las cifras de la auditoría del 4-dic (14,8 a 17,1 rótulos por minuto; 57 de 421 cuadros con más de 2 nuevos en 5 s) son anteriores a las pasadas del 4 y 5-dic y no sirven ya como línea base. Mi estimado es 9,6 por minuto, pero con la salvedad de la tabla de arriba. Falta una medida buena: hoja de cuadros cada 2,5 s con conteo por escena (P20). | Pantalla, Constructor | ritmo | no | estimado | V1 (tira) pide la hoja · V4 |
| 16 | Transiciones (M14) | Repertorio: 29 viajes, 16 zooms a foto (transición 1), 7 cruces (cuatro cruces de acta y el de la fragata, a dos contra uno), 1 corte por forma (transición 5), 0 usos de la 4 salvo s06. Corridas de 7 viajes (de s01 a la apertura de s02) y de 5 (s09, los sellos). El viaje es la constante declarada del episodio («recorrer»); la regla M14 pide no repetir tres seguidas. No las toco en V0: propongo romper las corridas de s01 y de s09 con una vista quieta o un cambio de foco, en V3, y que Dirección decida si el viaje es constante (se queda) o repetición (se alterna). | Dirección, Estructura | adorno | no | medido | V3 (A1, A4) |
| 17 | Pesos | La cámara usa dos pesos (`solemne`, `pesado`): es lo debido para una cámara. No he medido los pesos de las entradas de piezas (viven en componentes, no en `escenas.json`): sin medir; el único `tenso` visible en los datos es el piquero que se clava en s07. Hipótesis: «si casi todo es `natural`, suena a plantilla» no se puede descartar con datos de cámara. | Constructor | adorno | no | sin ver | V4 |
| 18 | Herramientas | Falta quien mida lo que me toca: el comprobador no cuenta rótulos nuevos a la vez ni cámara quieta, y no hay hoja de actividad por ventana de 10 s. Pido al Constructor, sin tocar `scripts/` en V0, un script de solo lectura sobre `escenas.json` con las dos medidas de esta nota. | Constructor | ritmo | no | observado | V1 |

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| Ninguna recibida al cierre de esta nota (solo `notas_plataforma.md`, `tablero_imagen.json` y `tablero_sonido.json` existían, y no tocan movimiento). | — | — |

## Adenda 2026-12-12 · manual nuevo

<!-- Silla Animación, V0-episodio, segunda pasada. Pedido de Dirección tras el cambio de FLUJO_LARGOS.md del 11-dic 22:52 (§4 «El ritmo visual y el plan de animación», «La revisión del movimiento», §6). -->

- **Skills cargados:** `diseno-y-animacion` (con la herramienta Skill) y `.claude/skills/design-interface-animation/SKILL.md` (con Read, de apoyo, obligatorio desde el manual nuevo; `SKILLS_LARGOS.md` §2).
  - `diseno-y-animacion`: «Un movimiento se gana su lugar solo si cumple uno de estos seis oficios.» (§D «Mover», 1. ¿Se anima?)
  - `design-interface-animation`: «Lo que no viste moverse se reporta como «no visto en movimiento», y su diagnóstico es hipótesis.» («Qué te piden y qué entregas»)
  - **Cómo los uso aquí:** el «cambio cada 3 s» se llena con eventos que tienen oficio (casi siempre *Atención*: una sola cosa que mirar, la que nombra la voz), no con más movimiento. Los milisegundos y curvas de interfaz no se trasladan: mandan los pesos del canal (`SKILLS_LARGOS.md` §2).
- **Estado de todo lo que sigue:** medido sobre `escenas.json` y `voz_palabras.json` del árbol de hoy, **no visto**. No hay render ni cuadros (FLUJO §4: la V0 es en palabras).

### 1. Revisión de la medida

Script de Dirección: `/tmp/claude-0/s/194956515770/scratchpad/huecos2.py` (no lo toqué). Versión corregida: `/tmp/claude-0/s/194956515770/scratchpad/huecos3.py` (se corre igual, desde `historia/videos/002-saqueo-patriota`; `B` = regla principal, `C` = además cuenta cada salida). Tres errores en el de Dirección:

1. **Tiempos de voz y de escena mezclados (s05, s07, s08).** `voz_palabras.json` está en segundos de la **toma**; los `en` de `escenas.json` están en segundos de la **escena**, con los respiros de montaje (`voz_respiros`) ya intercalados (`scripts/riel_motor.py`, `ancla`: «con los respiros de montaje ya contados»; el motor convierte con `vozAEscena`, `src/direction/voz.ts`). En s05 (6 respiros, 11,3 s), s07 (6, 11,9 s) y s08 (1, 3,2 s) la voz quedaba corrida contra la imagen. Corregido: la voz pasa a tiempo de escena y los respiros de 1,5 s o más parten el tramo. El hueco «s05 64,9–72,1» era de ese error: en tiempo de escena mide 3,3 s y lo sigue un respiro.
2. **Capas que se ven y no se contaban.** El script saltaba `encima` entero (rótulos a pantalla completa, velos, mapa, créditos, el cierre), `rielCuadro` (el rótulo de abajo y el año del cuadro) y `memoria` (las marcas de año). Son eventos que se ven (entran). El hueco «s02 4,2–17,3» no existe: ahí entran el velo y las tres preguntas (9,1–12,3 s).
3. **Un `dura` largo tapaba huecos (sí, en s00).** `piezas[].mesa.camara` es el empuje de cámara dentro de la ventana que cobra vida: escala 1,00 → 1,02, peso `natural`, de 12 a 29 s (s00: 0–12,9 y 17,8–30,2; s05, s06, s07, s08, s09). Un 2 % en 12 s no se percibe como evento: es de la familia de la deriva y no cuenta. Igual con los `mueve` de ambiente de más de 6 s y peso `natural` (las tres aves que cruzan la ventana de las islas en 13–15 s, s07; el bote de s06; el cruce del cierre en s09). Ahora cuentan 0,4 s al arrancar. Por eso **s00 da 2 huecos, no 0** (1,2–4,6 y 23,8–27,7). Los ciclos de mascota no tapaban nada: sus claves duran 0,2–0,9 s.

Lo que cuenta como evento: algo que entra (pieza, rótulo, ficha, sello, campo de acta, capa de ventana, velo), se dibuja (flecha, barra de hito), se enciende (`luz`, foco, `apaga`), cambia de cara (`expresiones`) o se mueve con motivo (toma de cámara, viaje por el riel, `mueve` corto, clave de mascota). No cuentan: `sfx`, la deriva (`derivaFase`), el empuje de ventana, los `mueve` de ambiente largos, `flota`, `agua`, el temblor de papel ni las partículas (no tienen `en`). Evento sin `dura` = 0,4 s, como en el original.

| Medida (medido sobre escenas.json, no visto) | Huecos > 3 s | > 6 s | Segundos de hueco | Voz que se mide |
|---|---|---|---|---|
| Dirección (`huecos2.py`) | 55 | 12 | 264,2 s | 1005,6 s (primera a última palabra, sin restar pausas) |
| **Corregida, regla B** (`huecos3.py B`) | **65** | **11** | **296,0 s (32 %)** | 917,5 s (voz hablando, en tiempo de escena; pausas de 1,5 s o más fuera) |
| Corregida + salidas como evento (`huecos3.py C`) | 65 | 9 | 286,8 s | 917,5 s |

Uso la B: una salida no está en la lista de FLUJO §4 («entra, se dibuja, se enciende, se tacha, se mueve») y casi nunca dirige el ojo. Los 11 de más de 6 s: s01 25,7–32,1, 81,2–88,6, 96,2–103,4 · s02 54,6–61,6 · s03 14,5–21,0 · s04 47,5–54,4, 78,5–84,6, 85,0–91,4 · s08 58,1–64,4, **74,1–80,8 (nuevo: lo tapaba el empuje de la ventana de Clay)** · s09 155,7–164,2. Salen de la lista: s02 4,2–17,3 (capas no contadas) y s05 64,9–72,1 (tiempos mezclados).

### 2. Quietudes declaradas del episodio

**Fuera de la voz (no entran en la regla de 3 s, pero se declaran):**

- **Respiros:** 40 pausas de voz de 1,5 s o más (114,8 s). Las de 1,5–3 s son respiro de párrafo con la imagen terminada a la vista (`historia/CLAUDE.md` §8). Doce pasan de 3 s y no son respiro sino **acción sin voz**, y así se declaran: el acta que se llena (s02 36,1, 4,0 s; s03 40,6, 4,1 s), el viaje de Quirós a Londres (s07 39,4, 4,9 s), mascotas (s05 53,8, 3,7 s; s08 87,8, 7,1 s; s09 71,1, 4,3 s; s09 150,9, 3,8 s), el bote de «esa noche» (s06 70,4, 5,5 s), la exageración de s06 95,9 (4,1 s; 1,8 s quietos antes), la quietud antes del golpe de s09 194,1 (5,0 s, abajo). **Sin nada declarado:** s09 136,1 (4,6 s tras «dólares», solo el sello SIN PENA REGISTRADA): o se acorta a 3 s en el montaje o se declara respiro largo; lo decide el plan de A4. s05 68,2 (3,1 s) pasa por 0,1 s: respiro.
- **Silencio deliberado:** s03, 77,2 s de la escena, 2,4 s («…cara.»), sin música. 0 eventos medidos; sigue la deriva (nota 11, sin resolver: el motor no la apaga por tramo).
- **Quietud antes del golpe:** s09 192,4–198,8 (vista del tramo entero, quieta, antes del cierre «Próximo episodio»).
- **Palabra clave a pantalla completa:** s02 9,1–14,4 (¿QUÉ HIZO? / ¿CUÁNTO DINERO SE LLEVÓ? / ¿QUÉ LE PASÓ?); s02 109,8 al final (SAQUEO PATRIOTA); s03 80,5–86,3 (LO QUE SE TOMÓ EN NOMBRE DE LA PATRIA · SE VOLVIÓ DEUDA); s09 154,4–159,5 (la pregunta central).

**Dentro de la voz (los 65 huecos de la regla B):** 12 son quietud declarada, 52 hay que llenarlos en el plan de animación y 1 es mixto (s09 155,7: la primera mitad es palabra clave y la segunda se llena). Regla que uso para declarar un «sentido»: la imagen ya está completa, la voz dice la conclusión del párrafo o lee el texto que ya está en pantalla (definición o cifra), no nombra nada nuevo y no pasa de 6 s. Si la voz nombra un sustantivo nuevo, es hueco. Los once de más de 6 s son todos hueco: ninguno cabe en una quietud.

Tiempos en segundos de la escena. En «qué lo llenaría», la palabra ancla con su segundo, siempre un evento chico y dirigido (oficio *Atención*), nunca más cámara.

| Escena | Tramo | Qué dice la voz | ¿Quietud o hueco? | Motivo / qué lo llenaría |
|---|---|---|---|---|
| s00 | 1,2–4,6 | «octubre de 1822. Todavía en guerra» | hueco | la ruta Londres → Lima empieza a trazarse en «guerra» (≈3,5) |
| s00 | 23,8–27,7 | «…abusaron de la expropiación y del crédito» | hueco | subrayado rojo bajo CONFISCADA en «expropiación» (≈25,9) |
| s01 | 0,4–3,7 | «…contrato tiene una historia y empieza dos años [antes]» | hueco | la marca 1822 se enciende en «historia»; el viaje puede anticiparse |
| s01 | 13,1–19,0 | «el virreinato, el Perú gobernado por un virrey en nombre de la corona» | hueco | rótulo de concepto VIRREINATO = … en «gobernado» |
| **s01** | **25,7–32,1** | «…uno de sus propios generales, José de la Serna, que dirigió la última resistencia española» | **hueco** | entra La Serna (rostro o ficha) en «José» 28,0; la flecha LO DEPONE ya está |
| s01 | 46,5–50,9 | «estaba en ruinas antes de que llegara San Martín…» | hueco | sello o tachado sobre el erario en «ruinas» |
| s01 | 74,8–78,2 | «…la élite le hacía al tesoro colonial» | hueco | flecha élite → tesoro en «élite» |
| **s01** | **81,2–88,6** | «14 millones de pesos de deuda colonial. Y aclara que era legítima, se debía de verdad. Los primeros años de la República…» | **hueco** | sello LEGÍTIMA sobre el legajo en «legítima» 84,4; la cámara puede salir en «República» 88,3 |
| **s01** | **96,2–103,4** | «…con dos deudas. La de adentro venía de la colonia y de la guerra. La de afuera empezaba en Londres» | **hueco** | se enciende el carril ADENTRO en «adentro» 98,1 y el carril AFUERA en «afuera» 100,8 |
| s01 | 108,3–111,6 | «vamos a anotar lo que se llevó cada uno y lo que le pasó después» | quietud: sentido (3,3 s) | cierre de la escena con el tramo recorrido a la vista |
| s02 | 4,2–9,1 | «…tomaron lo que había. De cada uno vamos a preguntar tres cosas» | hueco | el foco sobre los tres retratos en «cada uno»; el velo de las preguntas puede adelantarse a «tres» |
| s02 | 12,8–17,3 | «Entre 1821 y 1822, San [Martín]» | quietud: palabra clave (hasta 14,4) | las tres preguntas quietas; sale el velo a 14,4 y quedan 2,9 s |
| s02 | 27,3–32,9 | «…no para salvar a la patria, sino para pagar espías y obras inútiles» | hueco | rótulo ESPÍAS Y OBRAS INÚTILES (o tachado de PATRIA) en «espías» |
| s02 | 41,0–44,6 | «tenía nombre, secuestro. El Estado se quedaba con las…» | hueco | sello SECUESTRO en «secuestro» |
| **s02** | **54,6–61,6** | «La idea era venderlas para llenar la caja. Pero el secuestro espantó la inversión y empeoró la economía» | **hueco** | cartel SE VENDE en «venderlas» 55,8 (`h-se-vende` existe); se apaga o tacha en «espantó» 58,6 |
| s02 | 62,0–68,0 | «…difíciles de vender. No sirvieron para aumentar los ingresos del Estado. Con los años…» | hueco | la caja del Estado queda vacía o tachada en «ingresos» 64,7 |
| s02 | 85,8–89,0 | «…el premio era una hacienda. Entre los oficiales premiados» | hueco | la hacienda pasa al oficial en «hacienda» |
| s02 | 92,9–96,7 | «Tampoco se salvó la plata que el gobierno de San Martín había juntado» | hueco | anticipar la toma de 96,7 a «plata» |
| s03 | 5,4–8,6 | «…a los que vinieron a proclamar la libertad y la independencia» | quietud: sentido (3,2 s) | la paradoja del párrafo, imagen completa; sigue respiro de 2,5 s |
| **s03** | **14,5–21,0** | «San Martín ya se había ido del Perú y Bolívar llegó para la campaña final, la que venció al ejército realista» | **hueco** | San Martín se apaga en «ido» 15,0; marca 1824 (Ayacucho) en «venció» 18,8 |
| s03 | 21,4–25,1 | «…mismo camino. Confiscó los bienes de los que se habían refugiado en la [fortaleza]» | hueco | sello CONFISCA en «Confiscó» |
| s03 | 30,1–33,7 | «…de las iglesias para mantener al ejército. En 1826» | hueco | flecha iglesias → ejército en «ejército» |
| s03 | 47,6–51,1 | «Al dueño de una casa secuestrada o al comerciante obligado a prestar» | hueco | ícono de casa y de comerciante con su palabra |
| s04 | 0,4–3,7 | «…crédito adentro, quedaba pedir afuera. Volvamos» | hueco | se enciende el carril AFUERA en «afuera» |
| s04 | 24,7–28,0 | «…y se vende, y su precio se cuenta sobre 100» | hueco | el «100» del bono en «100» |
| s04 | 31,0–34,8 | «devolverle 100 libras, con un interés del 6 % al año» | hueco | «6 % AL AÑO» en «6» 33,5 (hoy entra a 42,6, con la segunda mención; puede entrar en la primera y encenderse en la segunda) |
| **s04** | **47,5–54,4** | «Por eso, un abogado de la corona británica opinó que el contrato del préstamo era nulo en la práctica» | **hueco** | la etiqueta del abogado entra a 46,4–46,9, **antes** de su palabra: pasarla a «abogado» 48,6 y estampar NULO en «nulo» 52,3 |
| s04 | 54,9–58,8 | «…un interés excesivo, mayor que el que la ley permitía» | quietud: sentido (3,9 s) | la definición USURA = … ya está en pantalla y la voz la lee |
| **s04** | **78,5–84,6** | «…Riva-Agüero como primer presidente del Perú. A Riva-Agüero lo acusaron de presionar por una ley…» | **hueco** | rótulo PRIMER PRESIDENTE en «presidente» 79,6; el hito de la acusación en «acusaron» 81,9 (hoy va con la flecha, a 84,6) |
| **s04** | **85,0–91,4** | «…valiosas tierras del Estado. Según la acusación, eran para él y para sus socios» | **hueco** | la flecha suma Y TIERRAS en «tierras» 86,4; SOCIOS en «socios» 90,1 |
| s05 | 3,8–8,2 | «…otra vez con Kinder. Lo contrató, como agente del Perú» | hueco | rótulo AGENTE DEL PERÚ en «agente» |
| s05 | 11,6–16,5 | «…del 2 %. Kinder» | quietud: respiro de montaje (2,5 s a 12,9) | el respiro cae dentro de la palabra y el script no lo parte; no es hueco |
| s05 | 18,0–21,9 | «…el Estado no pudo cubrir los intereses» | hueco | sello o tachado sobre INTERESES en «cubrir» |
| s05 | 45,0–48,9 | «…Perú dejó de pagar. Ese año, según los diplomáticos peruanos» | hueco | sello IMPAGO en «dejó de pagar» |
| s05 | 64,9–68,2 | «la forma de enriquecerse con comisiones y tratos impropios» | quietud: sentido (3,3 s) | veredicto del párrafo; sigue respiro de 3,1 s |
| s06 | 0,4–6,0 | «…hay que mirar por dónde se iba la plata que sí había» | hueco | foco en la plata (o la pregunta escrita) en «plata» |
| s06 | 29,7–34,6 | «[plata] piña era la plata recién sacada del mineral, todavía sin sellar» | hueco | rótulo de concepto PLATA PIÑA = … en «piña» |
| s06 | 49,9–55,1 | «Witt lo dejó escrito en su diario. En julio de 1825…» | hueco | el diario entra en «diario» |
| s07 | 8,0–13,5 | «…mostraron que era un abono rico en nitrógeno y fósforo» | hueco | las dos líneas de la etiqueta entran juntas a 7,6, antes de su palabra: partirlas en «abono» y «años 30» |
| s07 | 46,8–51,5 | «…El Estado necesitaba dinero con urgencia, porque se…» | hueco | la caja del Estado vacía en «urgencia» |
| s07 | 78,4–82,8 | «…se habría convertido en el mayor millonario de la República» | quietud: sentido (4,4 s) | la cara de Quirós acaba de cambiar (78,0): el alarde se oye sobre la cara quieta |
| s07 | 85,5–89,1 | «el Perú por fin tenía con qué pagar y el primer contrato fue…» | hueco | adelantar la toma o el hito del acta a «contrato» |
| s08 | 0,9–4,8 | «no esperó a vender el guano para gastarlo. Siguió siendo el dueño» | hueco | (DUEÑO) se enciende en «dueño» 4,6 |
| s08 | 12,2–15,8 | «…una comisión y le cargaba al Estado los gastos» | hueco | la segunda línea de la etiqueta en «cargaba» 13,3 |
| s08 | 16,6–20,8 | «…al gobierno. Préstamos a cuenta del guano que todavía no se había vendido» | quietud: sentido (4,2 s) | la definición ADELANTO = … entra con su palabra y la voz la lee |
| s08 | 30,3–36,2 | «…el préstamo de Londres. Y las consignaciones iban a casas dispuestas también…» | hueco | flecha consignatario → casa prestamista en «consignaciones» |
| s08 | 51,6–56,9 | «…y además era el prestamista de su cliente» | hueco | flecha de préstamo consignatario → Estado en «prestamista» |
| **s08** | **58,1–64,4** | «…incentivos para ser honestos con las cuentas y un gobierno que les debía plata tenía pocos motivos para cambiarlos» | **hueco** | INCENT ya entró (57,7); en «gobierno» 60,9 se enciende el Estado con su deuda |
| s08 | 68,1–71,2 | «…contó cómo fue uno de esos préstamos. El» | hueco | adelantar la entrada a la ventana de Clay a «préstamos» |
| **s08** | **74,1–80,8** | «…con sus propios papeles de deuda. Esos papeles valían en la calle alrededor de la quinta parte de lo que decían» | **hueco** | rótulo EN LA CALLE en «calle» 78,5; la barra de 25 se encoge en «quinta» 79,7 (hoy a 80,8) |
| s08 | 81,6–85,4 | «Es decir, de cada 100 pesos de guano, 25 se le pagaban…» | quietud: sentido (3,8 s) | DICE 25 · VALE ≈ 5 ya está: se compara quieto |
| s08 | 96,4–101,9 | «…el que lo vendía era también el que le prestaba al Estado» | quietud: sentido (5,5 s) | conclusión de la escena, imagen completa |
| s09 | 17,9–21,4 | «…A los intereses que el Perú no había pagado en más…» | hueco | INTERESES se suma a la deuda en «intereses» |
| s09 | 25,7–28,9 | «…llegó a unas 3 600 000 libras» | quietud: sentido (3,2 s) | la cifra está en pantalla y la voz la lee |
| s09 | 29,4–32,6 | «el doble de lo prestado. Y para pagarla, se comprometió» | hueco | el guano entra como garantía en «comprometió» |
| s09 | 42,9–46,5 | «…a la casa Gibbs. A cambio de darle el manejo del canje» | hueco | Gibbs se enciende en «Gibbs» |
| s09 | 47,9–51,5 | «…medio por ciento de todo el arreglo. Gibbs, según Quiroz» | hueco | «½ %» en «medio» |
| s09 | 52,7–56,2 | «…pagarlas y quedaba justificada ante el gobierno peruano» | quietud: sentido (3,5 s) | veredicto del párrafo de Gibbs |
| s09 | 57,8–62,8 | «…a otra casa, que Quiroz llama de dudoso prestigio» | hueco | rótulo DUDOSO PRESTIGIO en «dudoso» |
| s09 | 65,4–68,8 | «…recibieron una comisión en bonos nuevos» | hueco | adelantar el hito de la comisión a «comisión» |
| s09 | 85,8–89,7 | «…En la independencia temprana, por cada 10 pesos» | hueco | la segunda barra empieza en «independencia» |
| s09 | 94,0–97,2 | «…porque Quiroz cuenta también costos indirectos» | hueco | adelantar el hito de los indirectos a «indirectos» |
| **s09** | **155,7–164,2** | «¿Cuán endeudado nace un país…?» · «Afuera, el Perú terminó debiendo casi el doble de lo que le prestaron» | **mixto** | 155,7–159,5: palabra clave (la pregunta, quieta) · 159,5–164,2: hueco: CASI EL DOBLE vuelve a encenderse en «doble» 162,8 |
| s09 | 173,5–177,9 | «…o se había garantizado con billetes muy depreciados» | hueco | billetes en «billetes» |
| s09 | 185,2–188,2 | «[firmó] una ley que abrió el camino para pagarlos» | hueco | la LEY entra aquí, en «ley» 185,6. Así se descarga el cierre (nota 14: cinco entradas en 1,3 s) |

**Cuenta por acto** (los actos de la nota de V0, a confirmar): A1 s00–s03: 20 huecos que se llenan, 3 quietudes · A2 s04–s05: 9 y 3 · A3 s06–s08: 13 y 4 · A4 s09: 11 (con el mixto) y 2.

**Dos cosas que salen de la tabla:** (1) Hay **anclas corridas**: rótulos que entran antes de que la voz los nombre (s04 abogado, 2 s; s07 abono, ≈ 3 s) y uno que entra después (s09, ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES, en la tarjeta del cierre, 8 s después de dicho). Enseñar los mide con la regla de ±0,5 s, y el plan los pone en su palabra. (2) Casi todos los huecos se llenan **moviendo un evento que ya existe a su palabra**, o partiendo una etiqueta de dos líneas en dos. Hacen falta pocas piezas nuevas: en V2 el plan es de tiempos y de foco más que de dibujo.

### 3. Para el acto piloto

En su render de revisión (960 × 540, voz de trabajo), Dirección y Animación miran tres cosas. Si en cada hueco de esta tabla que cae en el acto el ojo tiene una sola cosa nueva que mirar en su palabra (±0,5 s). Si las quietudes declaradas se leen como quietud y no como pantalla muerta: el silencio de s03 sin la deriva notándose, las palabras clave quietas y los «sentido» con la imagen terminada. Si el empuje de las ventanas (1,02 en 12–29 s) se percibe o no, porque de eso depende que cuente como evento. Los cuadros cada 0,5 s del render se marcan «medido, no visto».

### 4. Lo que bloquea en V2 (FLUJO §6, Animación)

- Un acto sin `plan_animacion.md`: hoy no hay ninguno (la V0 no lo pide).
- Todo hueco de más de 3 s fuera de las quietudes de esta adenda: hoy son 52 y el mixto, entre ellos los once de más de 6 s. Cada acto los cierra en su plan antes de que monte el Constructor.
- El movimiento sin render de revisión, mientras Gerson no dé el pedido de §11.3: el acto queda «movimiento sin revisar».
- Pendientes que no bloquean pero el plan tiene que resolver: s09 136,1 (4,6 s sin voz y sin declarar); la deriva en el silencio de s03 (nota 11, el motor no la apaga por tramo); y si el empuje de ventana cuenta o no (lo decide el render del piloto; mientras tanto no cuenta).
