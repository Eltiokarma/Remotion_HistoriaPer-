# Shorts Ep. 1 · V2 · animatics de sh03 y sh06 (silla CONSTRUCTOR)

2026-12-11 · Fase V2 de `videos/shorts/FLUJO_SHORTS.md` §3: «el constructor monta las miniaturas sobre la toma de trabajo».
Antes de empezar cargué con la herramienta Skill `canal-historia`, `remotion-best-practices`, `estructura-visual-motion` y
`alineacion-visual`. Leí `historia/CLAUDE.md` §4 y §11, `v1_puerta.md`, `mesa/solo_arbitraje.md` y, de cada short,
`miniaturas.md`, `av1.md`, `voz/tiempos.json`, `voz/palabras.json` y `tablero_v1.md`.

| | Archivo |
|---|---|
| sh03 | `historia/out/shorts/ep1_sh03_animatic_v2.mp4` |
| sh06 | `historia/out/shorts/ep1_sh06_animatic_v2.mp4` |
| Hojas de cuadros clave | `historia/out/shorts/contactos/ep1_sh03_animatic_v2_clave.jpg` y `…_sh06_…` |

Los MP4 están en `out/`, que no va a git (§5.6: los animatics van en `out/`). Están en este contenedor y todavía no se
subieron a R2.

**Versión renderizada: la completa.** Voz, más la música temp y los efectos de Sonido, que llegaron mientras trabajaba. En
sh06 la pista del cerrojo (`sh06_v1_cerrojo_pista.mp3`) queda apagada porque `sfx.mp3` ya trae los dos cerrojos: medí el
mismo pico (−20 dB) en 6,92 y 14,72 s en las dos pistas, así que encenderlas juntas los duplicaría.

**Sonido seguía cambiando sus archivos** durante la sesión (`musica_temp.mp3` y `sfx.mp3` se reescribieron a las 20:21 y a
las 20:26 UTC). El render usa las copias de las 20:28. Sus md5:

| Archivo | md5 |
|---|---|
| sh03 `musica_temp.mp3` | 1b31539b… |
| sh03 `sfx.mp3` | 0120862d… |
| sh06 `musica_temp.mp3` | 507822f4… |
| sh06 `sfx.mp3` | 333f5050… |

Si Sonido entrega otra versión, basta con `python3 scripts/animatic_preparar.py` y volver a renderizar.

## 1. Qué se construyó

**Composición genérica `AnimaticShort`** (`src/shorts/animatic/`). Lee un JSON por short (`sh03.json`, `sh06.json`) y lo
registra `registro.ts`.
- **Cuadros:** cada uno tiene su SVG y su corte (`desde_s`). Por defecto el corte es seco. Con `entrada`, es un fundido que
  **empieza** en el corte.
- **Capas:** son piezas de la miniatura separadas en su propio SVG transparente, que entran o salen. Pueden barrerse hacia la
  derecha, barrerse hacia arriba o fundirse, cada una con su peso, por `tramo()`.
- **Trazos:** son trazos de pluma que se dibujan de punta a punta, con `pathLength` y su peso.
- **Pistas:** voz, música y efectos, con `activa` y `db`.
- **Hit points:** se guardan como datos y no se dibujan.
- **Sello y empalme:** después de la voz, el anillo dura 0,4 s y el empalme, 8 cuadros de fundido con el cuadro 0.

**Duración:** `ceil(voz × 30) + 12 + 8` cuadros.
- sh03: 1598 + 20 = **1618 cuadros**.
- sh06: 1606 + 20 = **1626 cuadros**.

Sin CSS animado ni curvas sueltas: todo sale de `useCurrentFrame()` con `tramo()` y los pesos de `easings.ts`. No hay azar.

**`scripts/animatic_preparar.py`** lee el bloque `preparar` del JSON. No toca las miniaturas de V1. Hace esto:
- copia los SVG de V1 a `public/shorts/ep1/shNN/animatic/`;
- quita la guía punteada de la zona segura, que es de dibujo y no de imagen;
- **embebe las fuentes como subconjunto WOFF.** Un SVG cargado con `<Img>` no puede pedir archivos de fuera: sin esto,
  Special Elite y Plex Mono caían en otra letra. Cada SVG pesa de 2 a 85 KB;
- arma las variantes `base` (sin la pieza que se anima) y `capa` (solo esa pieza);
- hace los reemplazos: el anillo cerrado de la última miniatura pasa a abierto, como en M1, para que el sello lo cierre;
- copia el audio que exista y avisa del que falta.

**Registro:** `animatic-sh03` y `animatic-sh06` en `Root.tsx`, carpeta «shorts», a **540 × 960 y 30 fps**.

### Cortes (inicio real de la frase o de la palabra, de Scribe)

- **sh03:** M1 0 · M3 3,20 · M4 7,22 · M5 10,94 · M6 15,24 · M7 17,30 · M7c 23,06 · M8 27,06 · M9 35,06 · **M10 37,74** ·
  M11 41,08 · M12 51,18 · sello 53,26.
- **sh06:** m01 0 · m02 0,14 · m03 5,28 («marino») · m04 6,92 («presos») · m05 14,72 («libres») · m06 16,94 · m07 25,16 ·
  m08a 30,22 · m08b 32,90 («pero») · m09 38,00 · **m10 46,30 («perdió»)** · m11 48,94 («Tuvo») · m12 51,96 · sello 53,52.

Decisión mía, a revisar: **m05 entra en «libres» (14,72 s) y no en 12,56 s.** Así la puerta se abre con el cerrojo
(síncresis). El costo es que el rótulo «un juez de Lima» llega 1,0 s después de «juez» (13,70 s), fuera del ±0,5 s.
Decide Dirección.

### Movimiento, uno por pedido de la miniatura o de la puerta

| Short | Qué | Cuándo (s) | Peso | De dónde sale |
|---|---|---|---|---|
| sh03 | La regla se dibuja (barrido a la derecha) | 0,96–1,46 | `ligero` | «1696», árbitro §1 |
| sh03 | La regla sale (fundido, en M3) | 4,00–4,60 | `natural` | árbitro §1 |
| sh03 | «4 a 9 pesos al año» entra | 13,06 (+0,33) | `natural` | puerta V1, decisión 3 |
| sh03 | La vara baja hasta tocar, sin sonido | 21,22–21,82 | `pesado` | M7 b, AV-1 §5 |
| sh03 | **El recuadro rojo se traza** | **37,84–39,92** (H1, c 1135–1198) | `solemne` | puerta V1 [Animación] |
| sh03 | «la diferencia» y su flecha entran | 37,84 (+0,33) | `natural` | con su palabra |
| sh03 | «el conde de Cañete» vuelve en M11 | 46,80 (+0,33) | `natural` | puerta V1, decisión 6 |
| sh03 | El anillo se cierra (sello) | 53,26–53,66 (H2) | `solemne` | árbitro §2 |
| sh06 | La regla se dibuja y sale | 1,30–1,80 · 4,00–4,60 | `ligero` · `natural` | «1760», árbitro §1 |
| sh06 | La ficha reducida sale | 8,84 (+0,33) | `natural` | puerta V1, decisión 2 |
| sh06 | **La pila crece** (barrido hacia arriba) | 38,00–42,70 | `pesado` | «una investigación tras otra» |
| sh06 | Los hilos de la red aparecen | 44,36 (+0,33) | `natural` | «red» |
| sh06 | **Golpe: corte seco al casi negro** | **46,30** (H1, c 1389) | — | m10, quieto 2,64 s |
| sh06 | El anillo se cierra (sello) | 53,52–53,92 (H2) | `solemne` | árbitro §2 |

**Lo demás queda quieto.** Lo que quedó fuera a propósito:
- el acercamiento de M11 en sh03 (700 → 980 px);
- la pluma que escribe en M8;
- el tramo de M7c, que entra por corte.

**Imagen quieta del cierre:**
- sh03: M12 se queda **2,08 s** (51,18–53,26) y después se cierra el anillo;
- sh06: m11 y m12 tienen el mismo encuadre y quedan quietos **3,02 s** (48,94–51,96) más **1,56 s** (51,96–53,52) antes del
  anillo.

## 2. Comprobaciones

| | Resultado |
|---|---|
| `npx tsc --noEmit` | **Pasa** (código de salida 0, sin errores) |
| `npm run reglas` | **Pasa**: «✓ 216 archivos sin violaciones (1 excepción(es) declarada(s))». La excepción es anterior: `laboratorio/muestras/04-libro-3d` |

## 3. Medidas del render

Todo medido en este contenedor (4 núcleos, concurrencia 4 de `remotion.config.ts`, Chrome Headless Shell ya instalado:
no es un primer render). Duración y tamaño con ffprobe; LUFS con `ffmpeg -af ebur128=peak=true` sobre el MP4.

| | sh03 | sh06 |
|---|---|---|
| Video | h264, 540 × 960, 30 fps, 1618 cuadros | h264, 540 × 960, 30 fps, 1626 cuadros |
| Duración | 53,93 s de video (contenedor 53,95) | 54,20 s |
| Tamaño | 2,68 MB | 3,44 MB |
| Mezcla, integrado | **−16,0 LUFS** | **−16,0 LUFS** |
| LRA · pico | 4,4 LU · −4,5 dBFS | 5,6 LU · −5,3 dBFS |
| Voz sola (toma) | −16,0 LUFS | −16,0 LUFS |
| Música temp sola | −34,6 LUFS (**18,6 dB** bajo la voz) | −37,8 LUFS (21,8 dB bajo la voz) |
| Tiempo de render (final) | **66,4 s** | **83,6 s** |
| Renders anteriores | 65,1 s y 64,0 s | 76,9 s y 72,8 s |

Los renders anteriores son el primero, con cortes secos, y el segundo, con fundidos y sin la capa de Cañete. Sus MP4 se
reemplazaron.

- **Los silencios** (medidos en la mezcla):
  - C1 de sh03, de 36,2 a 37,6 s: máximo −63,1 dB;
  - C de sh06, de 46,75 a 48,55 s: música y efectos a −91 dB, la voz a −63,9 dB. El máximo de −32,2 dB que aparece si se
    mide hasta 48,75 s es la inhalación antes de «Tuvo», que es de la toma.
- **Aviso para Sonido:** la música temp de sh03 quedó a 18,6 dB bajo la voz. La regla es de 20 a 24 dB (§6). La de las
  20:16 estaba a −38,2 LUFS.

### Actividad: ¿alguna transición se mueve más que el golpe?

**Cómo se midió.** Es la diferencia media absoluta de luma entre cuadros consecutivos, sobre el MP4 reducido a 270 × 480 en
grises (0–255). Doy dos cifras:
- el **pico por cuadro** dentro de los 10 cuadros desde el corte;
- la **suma en 1 s** alrededor del corte, que es la medida por segundo que propuso Dirección en `v1_puerta.md`.

El script está en el scratchpad de la sesión, no en el repo. Se lo paso a Estructura para su medida.

**Primer render, todo con cortes secos.** Cuatro transiciones superaban al golpe:
- sh03: M10 → M11, la vuelta al papel después del golpe: 126,7 contra 68,1 del golpe;
- sh03: M7c → M8: 70,6;
- sh06: m02 → m03: 71,6 contra 62,3 del golpe;
- sh06: m03 → m04: 63,0.

**Lo que hice.** Toda transición que no es el golpe y cuyo corte llega al 80 % del golpe pasa a un **fundido corto**
(`natural`) que empieza en el corte:
- sh03: M8 con 6 cuadros y M11 con 8;
- sh06: m03, m04 y m07 con 6 cuadros cada una.

El golpe sigue siendo el único corte seco fuerte.

**Resultado (medido sobre el render final):**

| | Golpe (corte) | Mayor pico de otra transición | Transiciones con más suma en 1 s que el golpe |
|---|---|---|---|
| sh03 | **68,1** (M9 → M10) | 37,2 (fundido a M11) | M7c → M8: 70,7 · M10 → M11: 126,8 |
| sh06 | **62,3** (m09 → m10) | 48,8 (m01 → m02, el cuadro 0 a la regla) | m02 → m03: 71,7 · m03 → m04: 63,1 |

- **En pico por cuadro, pasa:** el golpe es el cambio más fuerte de cada short.
- **En suma por segundo, no pasa en cuatro transiciones.** Un fundido reparte el cambio pero no lo achica. Eso solo se
  arregla con la imagen, así que lo deciden Dibujo y Dirección:
  - en sh03, M11 vuelve al papel claro (gris 189) desde el golpe (116). Es la afinidad que pidió el tablero, pero en esa
    medida le gana al golpe;
  - en sh06, m03 es un plano medio claro entre dos planos de otro valor.
- **El movimiento dentro de los cuadros** (regla, vara, recuadro, pila e hilos) no pasa de 0,64 por cuadro. Medido en el
  primer render, sin fundidos.
- **Grises por cuadro en el video** (estimación mía: un cuadro tomado 5 cuadros después de cada corte):
  - sh03: M8 165, M9 154, **M10 116**, M11 189;
  - sh06: m09 77, **m10 23**, m11 66.

  Los dos golpes son el cuadro más oscuro.

### Hojas de cuadros clave (las miré)

**sh03:**
- M9 quieto;
- el recuadro, que empieza en «diferencia», va por la mitad en «quedaba» y se cierra en c 1198;
- C2 quieto;
- el fundido a M11;
- M12 quieto;
- el anillo en H2 y cerrado;
- el empalme con M1.

**sh06:**
- la pila que crece;
- m09 con los hilos;
- el corte al casi negro en «perdió» y la imagen quieta durante el silencio;
- m11 en «Tuvo»;
- m12 quieto;
- el anillo;
- el empalme con m01.

**Lo que vi (revisión visual del agente; no está aprobado por nadie):**
- Las fuentes salen bien (Special Elite y Plex Mono).
- La regla se dibuja de izquierda a derecha.
- El recuadro rojo se traza en el sentido del reloj desde la esquina superior izquierda.
- **El anillo del sello es chico.** Su trazo es de unos 27 px en 1080, o sea unos 13 px en el MP4. A 270 px casi no se ve
  cerrarse. Tal vez pida un detalle o un tic más visible en V3.
- **En sh03, «la diferencia» y su flecha aparecen en «diferencia», antes de que exista el recuadro del que sale la flecha.**
  En un animatic se tolera. La alternativa es que entren cuando se cierra el recuadro (39,92 s), pero entonces el rótulo
  llega 2 s después de su palabra.

## 4. Qué falta

- **La prueba de Karma** (§3 V2) en su celular y con sonido. Un agente no cuenta. Tampoco lo escuchó nadie: ni la mezcla ni
  la juntura de la toma.
- **Estructura:** medir la curva completa por beat y la correlación de rangos con la declarada (`v1_puerta.md`). Aquí solo
  medí los cortes y el golpe.
- **Dirección o Dibujo: las cuatro transiciones que superan al golpe en suma por segundo** (sección 3). También:
  - si m05 corta en «libres» o en 12,56 s;
  - si el rótulo de la diferencia espera al recuadro.
- **Sonido:**
  - la música de sh03 está a 18,6 dB bajo la voz y debe ir a 20 dB o más;
  - entregar el AV-2. Si cambia la música o los efectos, hay que volver a preparar y renderizar.
- **Animación:** medir los px/s y la curva sobre estos MP4. Los movimientos que dejé fuera (el acercamiento de M11, la pluma
  de M8) se suman en V2′ si los pide.
- **R2:** los MP4 están solo en `out/` de este contenedor. Hay que subirlos con su manifiesto (CLAUDE.md §1.1·5); no lo hice.
- **Roadmap:** no edité `roadmap/roadmap.json`. Lo hace el orquestador para no pisar a otras sillas. Datos: render final de
  66,4 s y 83,6 s en el contenedor; tiempo humano y de agente sin medir (`null`).
- No hice commit. No toqué `videos/00x-*` ni `recursos/manifiesto.json`.

## Re-render con el AV-2 final (orquestador, 2026-12-11)

El primer render usó versiones intermedias de `musica_temp.mp3` y `sfx.mp3`. Se volvió a correr
`scripts/animatic_preparar.py` con el AV-2 final de Sonido (`sh03/v1/sonido/av2.md`, `sh06/v1/sonido/av2.md`) y se
renderizaron de nuevo los dos animatics. Mediciones:

| | Duración | Mezcla | Render |
|---|---|---|---|
| sh03 | 53,93 s | −16,0 LUFS | 41 s |
| sh06 | 54,20 s | −16,0 LUFS | 48 s |

Con estas versiones, la música queda entre 20,8 y 23,3 dB por debajo de la voz, frase por frase (AV-2). Ese es el MP4 que
se le manda a Karma.
