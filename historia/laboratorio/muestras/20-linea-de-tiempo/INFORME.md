# 20 · La línea de tiempo: riel, corcho sin fin, dos bandos, profundidad y collage

Paso 2a del orden de trabajo de [`DIRECCION_EXPEDIENTE.md`](../../../videos/DIRECCION_EXPEDIENTE.md) §18 (1 de diciembre de
2026). **Estado:** render técnico correcto y revisión visual del agente hechos; **sin aprobar por Gerson**. No toca ningún
episodio: los guiones y los `linea.json` de los episodios los escriben los pasos 2b y 2c.

**Qué demuestra.** Que la dirección v2 (§17) sale por programación en Remotion, con piezas reutilizables y datos por
delante: un tramo real del Ep. 1, con su voz ya grabada, ordenado sobre una línea de tiempo en vez de un corcho único.

## Pasada B (1 de diciembre de 2026): «más detallado y visual», y el riel arriba

Gerson vio la A: le gustó «la mayoría de cosas» (bandos, anclas, viaje, utilería) y pidió dos cambios: el cuadro más
detallado y visual, y **la línea de tiempo en la parte superior**, para que las flechas no crucen el riel. La A queda como
estaba (`out/muestra20.mp4`, `Muestra.tsx`); la B es otra composición con los mismos datos y la misma voz.

| | |
|---|---|
| Previa de entrega (escala 0,5) | `historia/out/muestra20b.mp4` · 960 × 540, 30 fps, **2310 cuadros = 77,0 s**, con sonido |
| Vista ligera (crf 30) | `historia/out/muestra20b-vista.mp4` |
| Composición | `lab-20b-linea-de-tiempo` · `MuestraB.tsx`, `linea-b.json`, `plan-b.json` → `construir.py --b` → `tiempos-b.json` |
| Render (medido, escala 0,5, en caliente, contenedor de 4 hilos) | 115,7 s de pared = **1,50 s por segundo de video** · pico PSS 2579 MB |
| Revisor automático | 2310 cuadros, cero parpadeos globales y cero cuadros vacíos; **un parpadeo local** en el cuadro 359 (el cuervo cambia de pose al posarse en la mesa), observado y sin corregir |

A 1080p la B **no se midió**. Dura 77 s: la voz termina en 47,6 s («diez mil pesos») y el resto son la sorpresa, la
utilería, dos actas con tiempo de lectura (9,5 y 10,3 s) y la leyenda.

| Pedido | Antes (A) | Después (B) | Cómo se comprueba |
|---|---|---|---|
| **Riel arriba** (Gerson) | Cinta al medio, hitos a los dos lados; tres flechas cruzaban la cinta | Cinta en el borde de arriba; todo cuelga debajo en dos franjas (etiquetas a 205 y 356 px), barras apiladas bajo la cinta. **Ninguna flecha cruza la cinta.** Riel de cuadro también arriba | `RielMundo lado="abajo"`, `RielCuadro arriba`; cuadros de 28,5 · 37,5 · 46,0 s |
| Voz | Terminaba en «así se cobraba el premio del virrey» | Termina en «diez mil pesos» (`plan-b.json`); la utilería cae en el silencio después de la sorpresa, con `tarde_motivo` | `construir.py --b` |
| Encuadre | Planos abiertos a ×0,94–1; piezas de 185–205 px | La cámara va a lo que se nombra: ×1,2 al corregidor, ×1,12 al reparto, ×0,92–1,08 en 1761, ×1,5–1,6 a Amat; piezas de 250–460 px. El plano abierto (×0,8) solo es la llegada del viaje | Cuadros de 5 · 8,6 · 33,2 · 37,5 s |
| Densidad con sentido | Solo fichas, fotos y etiquetas | Junto a cada hito, recortes de su mundo, entrando con o después de su ancla: la vara y la casa del corregidor; el horno, la bocamina y el frasco de azogue de Huancavelica; la llave de la caja real (1633); pluma y tintero (1749 y el juicio); el lacre del virrey; la bolsa de monedas del soborno | 2 créditos (una hoja de cuatro recortes); el resto ya existía |
| Profundidad en planos quietos | Todo en z = 0 salvo Amat | Capas reales: corcho 0 · cinta 10 · gato 18 · piezas 26 · cuervo 60 · recortes 90–190. Deriva lenta del punto de fuga (±130 px, 17 s de periodo) y del giro (±1,5°): los recortes se separan del tablero | Se ve en movimiento; en cuadro quieto, por las sombras |
| El reparto con vida | Fondo, tres mulas, mesa | Paneo del doble sobre el fondo 4k, bruma al ras del suelo, polvo de los cascos y de la mesa al asentarse, y el cuervo | Cuadro de 12,9 s |
| Salida de marco hacia el corcho | Solo Amat | El cuervo sale de la foto del reparto con la moneda y se posa en su chinche (14,0–15,2 s) | Cuadro de 14,6 s |
| Mascotas que actúan | El cuervo posado; la sorpresa | **Escalón 1:** el cuervo se mete en la foto, picotea una moneda de la mesa, se la lleva, sale del marco y viaja con ella. **Escalón 2:** el gato se asoma por detrás de la foto de Holgado al aparecer el soborno, salta con la cifra, y después la sorpresa sobre ocre | Cuadros de 12,9 · 14,6 · 46,0 · 47,3 s |
| Actas | Dos actas densas, 3,4 s cada una: no se leían | Tres filas por acta, letra normal (no densa), a máquina a 28 letras por segundo; 161 y 175 letras en 9,5 y 10,3 s de plano (17 por segundo) | Cuadros de 61,5 y 72,5 s |
| La cadena tapaba la boca | Sí | Cuelga del cuello hacia abajo: la boca se ve | Cuadro de 52,5 s |
| Motivo repetido del corcho | Se notaba en planos vacíos | Segunda capa de manchas de baja frecuencia en una loseta de otro periodo (1536 px), corrida 613 px por fila | `CorchoSinFin manchas={1}` |
| Sombras | `Recorte`, `Gato`, `Acta` con su propio desplazamiento | Los tres usan `sombras.ts`. Los sellos son tinta: no llevan sombra | — |
| Riel legible | 86 px, décadas a 35 px | 104 px, décadas a 46 px, etiquetas a 36 / 26 / 20 px | — |

**Añadido al repo en esta pasada:** `scripts/marcas_voz.py` (marcas por palabra con faster-whisper; probado con `s04`), las
poses `moneda`, `picotea-moneda` y `vuela-moneda` en `Cuervo.tsx` (pendiente 3 del A2), `nodo` en las capas de
`Escenario`, y en `DIRECCION_EXPEDIENTE.md` §17.2 el riel arriba (decisión de Gerson) y la escala por tramo (extensión).

**Queda a la vista en la B, sin corregir:**

1. Los dos primeros segundos son la cinta y corcho vacío (la voz nombra al corregidor en 2,6 s y nada entra antes).
2. La llegada del viaje (24–25 s) tiene la mitad derecha vacía: Amat y Holgado todavía no fueron nombrados.
3. En los acercamientos a Amat la cinta sale de cuadro unos 4 s y no hay riel de cuadro (solo aparece dentro de la foto).
4. La etiqueta del juicio (franja lejana) queda pegada a la de Amat (franja cercana): se leen, pero están apretadas.
5. El gato se asoma detrás de la foto de Holgado: es una autoridad, no una víctima, pero conviene que Gerson lo vea.
6. Los recortes nuevos (vara, casa, horno de aludeles, bocamina) llevan `[VERIFICAR]` de cultura material.
7. La deriva de la cámara es movimiento sin beat de voz: se pidió y es lenta, pero choca con «toda cámara con motivo»
   (`CLAUDE.md` §4). Si molesta, se baja a la mitad o se deja solo el punto de fuga.
8. Sin prueba con otra persona. Sin música.

**Decisiones nuevas para Gerson:** (9) deriva de la cámara: así · a la mitad · **solo el punto de fuga**; (10) recortes
junto a cada hito: **dos o tres por hito, solo de su mundo** · menos; (11) actas: **tres filas con tiempo de lectura**
· completas en una escena propia de 20–30 s.

## Versión A: el clip

| | |
|---|---|
| Previa de entrega (escala 0,5) | `historia/out/muestra20.mp4` · 960 × 540, 30 fps, **1875 cuadros = 62,5 s**, con sonido |
| Vista ligera (crf 30) | `historia/out/muestra20-vista.mp4` |
| A 1080p (para medir) | `historia/laboratorio/out/20-linea-de-tiempo/final.mp4` |
| Composición | `lab-20-linea-de-tiempo` (`npx remotion studio laboratorio/remotion/index.ts`) |
| Rehacer | `./laboratorio/scripts/remotion.sh 20-linea-de-tiempo previa` (o `final`), desde `historia/` |

Los MP4 no van a git. Dura 62,5 s y no los 40–60 pedidos: el tramo de voz elegido termina en 52,3 s y después van dos
actas abiertas y la leyenda de los bandos (10 s sin voz). Si sobra, lo primero que se quita es la leyenda final.

**El tramo.** Voz de `005-la-plata-y-el-mercurio`, sin regrabar: `s04` 0,0–5,3 s y 22,2–34,6 s (el corregidor, el reparto,
la década de 1560) y `s06` 23,7–50,5 s (Holgado, Amat, el soborno que Ulloa no pagó). Entre los dos tramos hay dos siglos:
eso es el viaje por el riel. Sin música (es una muestra); efectos de la biblioteca en lo que entra.

| Segundos | Qué pasa | Qué se prueba |
|---|---|---|
| 0,0–8,9 | Corcho, década de 1560. Con «el corregidor» cae su ficha; con «el reparto», la foto y la flecha | Riel en el mundo, corcho sin fin, ancla de voz, marco de bando |
| 8,9–13,7 | La cámara entra en la foto, que es un escenario de capas: pueblo, tres mulas distintas, mesa de mercancías | **Transición 1**, collage con paralaje, riel de cuadro, varias imágenes por mención |
| 13,7–19,5 | Vuelta. Con «década de 1560» cuelga el hito y arranca la barra del cargo. El cuervo se roba una galleta | Hito con fuente, barra de duración, **mascotas: escalón 1** |
| 19,6–24,1 | Viaje de 1560 a 1761: el tablero se inclina, el corredor cuenta los años, pasan 1633 y 1749, la barra sigue | **Transición 2**, punto de fuga animado, hitos previos |
| 24,3–40,3 | Holgado, el juicio, Amat y su barra de 1761–1776. Solo está encendida la flecha de la que se habla | Foco y rótulos, hito `[VERIFICAR]`, dos bandos en el tablero |
| 40,3–44,3 | La foto de Amat sube hacia la cámara y el tablero se desenfoca; con «furioso», Amat sale del marco | Capas en Z, sombra que se separa, salida de marco, expresión con RECREACIÓN |
| 44,3–47,6 | El soborno negado, punteado, y la cifra | Flecha `no_paso`, rótulo en zona libre |
| 47,6–48,8 | La sorpresa del gato sobre ocre | **Mascotas: escalón 2** |
| 48,8–53,0 | Vuelta al plano abierto; con «el premio del virrey», a Amat: lentes, cadena, gorra, reloj y fajo | Utilería |
| 53,0–54,0 | Una carpeta cruza y tapa | **Transición 3** |
| 53,5–60,2 | Acta de Amat (almagre, INVESTIGADO) y acta de Ulloa (añil, DENUNCIÓ, CONTINÚA) | Bando en la cabecera, la pestaña y la foto del acta |
| 60,2–62,5 | Corte: los dos bandos y el marco partido (La Fuente, del Ep. 2) | Marco partido |

Cámara quieta: 0–8,9 · 15,2–19,6 · 24,1–40,3 · 45,3–50,2 · 51,1–53,0 y los planos de actas y leyenda (≈ 67 %).

## Las piezas (en `historia/src/components/expediente/`)

| Archivo | Qué es | Punto del encargo |
|---|---|---|
| `Linea.tsx` | Esquema zod de `linea.json` (§17.2), `xDeAno()` y sus inversas, `RielMundo` (cinta, marcas, hitos, barras, corredor) y `RielCuadro` (tira al pie) | 1 |
| `CorchoSinFin.tsx` | El corcho en loseta sin costura: solo monta las losetas que toca la cámara | 2 |
| `Camara3D.tsx` | `camara3D()`, `Mundo3D`, `Capa z`, `vistaDe()` / `enVista()` (dibujar solo lo cercano), `LuzTablero` | 2, 6 |
| `sombras.ts` | Una sola luz: `sombraCaja()` y `sombraSilueta()` por altura. `Pieza`, `Chinche`, `Cuervo` y `Pegado` ya las usan | 7 |
| `Foco.ts` | `enFoco()`: opacidad del trazo y del rótulo según las ventanas en que se habla de la relación | 4 |
| `Bandos.tsx` | `ALMAGRE`, `ANIL`, `bandoDe()`, `MarcoBando`, `PestanaBando` | 5 |
| `Escenario.tsx` | El mini-escenario de collage con paralaje por profundidad | 6, 10 |
| `Transiciones.tsx` | `tomaAVentana()`, `CruzaYTapa`, `CarpetaQueCruza`; el catálogo comentado | 8 |
| `Utileria.tsx` | Catálogo de utilería, `Utileria`, y `FueraDeMarco` (lo que sale de su foto) | 6, 10 |
| `Acta.tsx` (cambio) | Prop `bando`: franja, pestaña y marco de la foto | 5 |
| `Flecha.tsx` (cambio) | Prop `opacidadRotulo`, aparte del trazo | 4 |
| `Corcho.tsx` (cambio) | `Pieza` con `caja` (sombra barata para la pieza a la que entra la cámara) y sombras de `sombras.ts` | 7 |
| `scripts/expediente_lib.py` (añadido) | `leer_linea()`, `x_de_ano()`, `tiempo_de_ancla()`, `resolver_anclas()`, `AnclaError` | 1, 3 |

Nada de esto rompe los episodios: `expediente_lib.Expediente` y las capas de la Mesa no cambiaron de forma.

## 1 · La línea de tiempo

- **Datos:** [`linea.json`](linea.json), con el esquema de §17.2 tal cual (`desde`, `hasta`, `px_por_ano`, `tramos`, `hitos`
  con `id`, `fecha`, `hasta`, `carril`, `piezas`, `ancla_voz`, `fuente`). Es una línea de **ejemplo**; la del Ep. 1 la escribe
  el guion v4.
- **Extensiones propuestas** (opcionales; un `linea.json` sin ellas funciona): `rotulo`, `precision` (`decada`, `aprox`),
  `barra`, `bando`, `previa` (escena donde ya se nombró), `verificar`, y **`px_por_ano` por tramo**. Esta última es la que
  hace viable la cinta: con una sola escala, de 1560 a 1761 hay o 12 000 px de corcho vacío o tres años apretados en
  450 px. Aquí el siglo XVI va a 60 px por año, de 1580 a 1750 a 16, y 1750–1790 a 200; donde cambia la escala la cinta
  hace un doblez, para que se vea que el tiempo se comprime.
- **Riel en el mundo:** cinta de papel con marcas de año, lustro y década, título del tramo, hitos colgados arriba o abajo
  con su fecha, su rótulo y su página, y barras de duración sobre el borde. Un hito sin estado no se dibuja. Un hito con
  `verificar` sale con el tallo punteado y la palabra `[VERIFICAR]` (aquí, el juicio de residencia, que el libro no fecha).
- **Riel de cuadro:** tira al pie con el tramo entero y una cuña en el año. Aparece al entrar en la foto y se va al volver.
- **El corredor de latón** marca el año donde está la atención y, en el viaje, cuenta los años (un tic al cruzar 1600, 1633,
  1650, 1700, 1749 y 1758).

## 2 · Corcho sin fin

Loseta de 1024 px sacada por programación del corcho de Higgsfield de la muestra 18 (`recortar.py`): se aplana la luz, se
corre media loseta y se funde la cruz central. **Medido:** la diferencia media entre la primera y la última columna es
13,2 niveles, contra 12,4 entre dos columnas vecinas del interior (lo mismo en vertical: 13,1 y 13,2). Las filas van
corridas como ladrillos; espejar losetas se probó y dibuja «mariposas». La versión de lectura va horneada en el archivo.
El mundo de la muestra mide 12 220 px de ancho y cada cuadro monta entre 6 y 12 losetas. **Pendiente:** a media
resolución se alcanza a ver el motivo repetido en los planos vacíos; una loseta de 2048 lo taparía.

## 3 · Nada entra antes de ser nombrado

- Cada pieza de [`plan.json`](plan.json) declara su `ancla_voz` (texto exacto de la narración) o dice que es `previa`.
- [`construir.py`](construir.py) busca el ancla en `narracion_tiempos.json` (frases del guion) y afina con las marcas por
  palabra de `voz_palabras.json` (faster-whisper `small`, solo `s04` y `s06`); escribe [`tiempos.json`](tiempos.json),
  que es lo único que lee la escena. 16 de 17 anclas salieron por palabra; «diez mil pesos» salió por reparto de letras
  (whisper escribe «10 000»): cayó 0,17 s después de la palabra real.
- **La comprobación falla de verdad:** `python3 laboratorio/muestras/20-linea-de-tiempo/construir.py --probar-falla` pone
  a los corregidores en 1,90 s, antes de su ancla (2,60 s), y el constructor termina con error y código 1:
  `corregidores: entra en 1.90 s y la voz la nombra en 2.60 s (0.70 s antes)`.
- Trampa encontrada: `Pieza` empieza a caer 0,42 s antes de `cae`. La entrada es `cae − 0,42`; la muestra lo corrige con
  `cae = entrada + 0,42`. Al llevarlo a `expediente_lib.Expediente.pieza()` hay que hacer lo mismo.

## 4 · Foco y limpieza

`enFoco(t, ventanas)` devuelve dos opacidades: el trazo que no se usa baja a 0,28 y **su rótulo se oculta** (pendiente 7 del
A2). En el plano de 1761 hay tres flechas entre las mismas personas y nunca más de un rótulo encendido, salvo cuando la
voz dice «lo acusaron», que enciende a los dos acusadores a la vez. Ningún texto sale de su papel: las tiras y las
etiquetas miden su ancho con el texto, y la barra solo escribe su rótulo cuando ya es más larga que él.

## 5 · Dos bandos

**Almagre `#7B2D18`** para investigados y **añil `#3E5C9E`** para denunciantes, comprobados con la skill
`teoria-del-color` ([`medir_bandos.py`](medir_bandos.py) → [`bandos.json`](bandos.json)). La propuesta inicial (`#8F3A1F`
y `#2A3C7C`) se descartó: el añil quedaba a 0,058 OKLab del ultramar del gato y a 0,047 del azul de la flecha de cargo.

| Par | Medida |
|---|---|
| Almagre / añil | 0,220 OKLab · contraste 1,45:1 |
| Con deficiencia cromática simulada (Machado 2009, severidad 1) | protanopía 0,222 · deuteranopía 0,198 · tritanopía 0,237 (el peor caso sigue lejos de 0,12) |
| En gris | `#464646` y `#5E5E5E`, 1,45:1: **apenas se distinguen** |
| Letra de papel sobre la pestaña | 8,3:1 (almagre) · 5,7:1 (añil) |
| Marco sobre el papel de la foto | 8,1:1 · 5,6:1 |
| Almagre / rojo del corrector | 0,115 OKLab |
| Añil / ultramar del gato · / azul de Prusia (flecha de cargo) | 0,146 · 0,086 |
| Almagre / marrón de chinches y lacre | 0,037: se parecen, y es a propósito (§14: el rojo teñido de marrón) |

Como en gris apenas se distinguen, el color no carga solo con la señal. Van tres redundantes: **color** del marco, **forma y
lado** de la pestaña (esquina cortada a la izquierda; lomo redondo a la derecha) y **palabra** (INVESTIGADO / DENUNCIÓ).
El marco partido lleva las dos pestañas, una arriba y otra abajo. El bando sale de `bandoDe(papel)` del reparto: Holgado
es `autoridad` y no lleva marco. **Hipótesis sin probar:** que el espectador lea el bando en el primer segundo; hay que
mostrárselo a alguien sin explicarle nada.

## 6 · Cámara con profundidad

Perspectiva de CSS 3D (`perspective` 1600 px), no R3F: no usa WebGL, así que `--scale` la abarata y no depende de la GPU.
Hay paralaje real en tres momentos: el viaje (el tablero gira 17° y el punto de fuga se corre 420 px), el cambio de foco
(la foto de Amat sube 120 px y su sombra se queda en el tablero) y la salida de marco (el busto, 95 px más cerca). En el
escenario el paralaje se calcula a mano, porque la ventana de la foto recorta y eso aplana el 3D de CSS.
**Lo que no hace:** en los planos quietos del tablero no se nota profundidad; las piezas clavadas están todas en z = 0.

## 7 · Sombras

`sombras.ts`: dirección única (abajo y a la derecha, la de la lámpara) y dos sombras por pieza según su altura: de
contacto, que se va al levantarse, y arrojada, que se aleja y se ablanda. Antes cada pieza traía su propio
desplazamiento (3/4, 4/7, 26/40 px). Cambiadas: `Pieza`, `Chinche`, `Cuervo`, `Pegado`. **Sin cambiar todavía:** `Recorte`
(su sombra vive en un filtro SVG propio), `Gato`, `Acta` y los sellos.

## 8 · Transiciones

1. **Zoom a una foto que cobra vida** (8,9 s y vuelta en 13,7 s).
2. **Viaje por el riel** (19,6 s), con anticipación.
3. **Un objeto que cruza y tapa** (53,0 s): la carpeta de las actas.
4. De yapa, **cambio de foco entre capas** (40,3 s). Es la más cara.

No hay ningún deslizar-y-fundir. El «corte por coincidencia de forma» queda sin muestra.

## 9 · Mascotas

- **Escalón 1, roban poquito** (18,4–24,8 s): el cuervo toma una galleta que estaba sobre la cinta, vuela delante de la
  cámara todo el viaje y la suelta al llegar. Función de tono: relaja y guía el ojo. Va en la transición, lejos del reparto.
- **Escalón 2, se impresionan** (47,6–48,8 s): la sorpresa del gato sobre ocre, después de «diez mil pesos».
- Además, el cuervo abre las alas cuando Amat grita y lo mira de lado (mantiene).
- Con los cuadros que ya existían; la galleta en vuelo es el recorte suelto puesto en el pico de cada pose.

## 10 · Utilería, expresión y escenario

Detalle, prompts e ids en [`RECURSOS.md`](RECURSOS.md); hoja en [`contactos.jpg`](contactos.jpg). **11,25 créditos** de 40.

- **Expresión:** Amat furioso, desde su medallón. Respaldo: «Según Ulloa, Amat estaba furioso…» (Quiroz, p. 88 y n. 68).
  En pantalla lleva `RECREACIÓN · SEGÚN ULLOA`. **No se generó «cerrando un trato»**: aquí el trato no se cerró.
- **Utilería:** reloj de oro, gorra, fajo de billetes verdes y puro. Sobre Amat van los tres primeros, con los lentes y la
  cadena grande que su ficha del reparto ya respalda (p. 106, pp. 123–124). **El puro no sale**: es para cuando dos partes
  negocian.
- **Escenario:** fondo del pueblo a 3840 × 1648 para paneo, tres mulas distintas y la mesa de mercancías. Sin personas.
- **Banderas: no se generó ninguna.** El tramo no tiene barcos. Siguen como `[VERIFICAR]` para el paso 4.

## Costo de render

**Medido** con `scripts/medir.py` en el contenedor de la sesión (Xeon 2,1 GHz, 4 hilos, sin GPU), en caliente, un solo render a
la vez. `scripts/revisar.py` sobre la previa: 1875 cuadros, **cero parpadeos y cero cuadros vacíos**
(`resultados/20-linea-de-tiempo/revision.json`, hoja en `hoja.jpg`).

| Render | Pared | Por segundo de video | Pico PSS |
|---|---|---|---|
| Completo a escala 0,5 (`resultados/20-linea-de-tiempo/previa-caliente.json`) | 67,3 s | **1,08 s** | 2816 MB |
| Completo a 1080p (`final-caliente.json`) | 177,4 s | **2,84 s** | 2895 MB |

Por tramo (120 cuadros = 4 s, cronometrado aparte y restado el arranque de 5,2 s a escala 0,5 y 5,7 s a 1080p; los tramos se
midieron antes del último ajuste de composición, salvo el del escenario):

| Tramo | Escala 0,5 | 1080p |
|---|---|---|
| Tablero quieto, casi vacío (1–5 s) | 0,8 s por s | sin medir |
| Tablero con fotos y flechas (25–29 s) | 1,4 | 2,2 |
| Viaje por el riel (20–24 s) | 2,0 | sin medir |
| Escenario de collage (10–14 s) | 2,2 | 3,1 |
| Cambio de foco con desenfoque (40,8–44,8 s) | 2,4 | **9,1** |

- **La perspectiva no es lo caro; los filtros sí.** El desenfoque del tablero cuadruplica el costo a 1080p.
- **Corregido:** el escenario costaba 12,3 s por segundo a 1080p, porque la foto a la que entra la cámara llevaba
  `drop-shadow` y ese filtro se rasteriza a ×4,6. Con sombra de caja (`<Pieza caja>`) bajó a 3,1.
- **Inferido, no medido:** en la laptop (i7-11370H) los tiempos serán otros. Nada se traslada.

## Revisión visual del agente

Tres renders completos y unos 60 cuadros mirados (hojas de 6 y cuadros a tamaño real). Corregido entre versiones:

- las chinches tapaban la palabra de la pestaña → van en la esquina libre;
- la flecha de «nuevas investigaciones» cruzaba la etiqueta de 1758, y el rótulo del soborno caía sobre la cinta y
  después sobre la etiqueta de Amat → Ulloa pasó a la derecha de su etiqueta y los rótulos van a zona libre;
- el plano de 1761 cortaba fotos arriba y abajo → fotos de 205 px y cámara a 0,94;
- la cinta era fina y sus números, chicos → 86 px de alto, décadas a 35 px;
- el corredor tapaba el rótulo de la barra de Amat → va debajo de barras y etiquetas;
- el corcho salía apagado y con «mariposas» → loseta más viva y filas corridas;
- tras la sorpresa se perdía la cifra (0,9 s en pantalla) → se vuelve al plano abierto 1,4 s antes de ir a Amat.

**Queda a la vista, sin corregir:**

1. Los planos abiertos del tablero tienen mucho corcho vacío (arriba a la izquierda en 1761; todo el viaje).
2. La cadena grande tapa la boca de Amat y parte de su etiqueta. Es la talla que pide §14.
3. Las dos actas del final duran 3,4 s cada una: se ve el bando, no se llega a leer.
4. La flecha punteada del soborno sale pegada a la pestaña DENUNCIÓ.
5. La etiqueta de un hito lleva la página en 18 px: a 1080p se lee; en un teléfono, no.
6. No se probó con otra persona.

## Decisiones para Gerson

| # | Decisión | Opciones | Recomendada |
|---|---|---|---|
| 1 | Escala de la cinta | una sola · **por tramo, con doblez** | Por tramo: sin eso, o hay siglos de corcho vacío o los años densos no caben |
| 2 | Colores de los bandos | `#8F3A1F` / `#2A3C7C` · **`#7B2D18` / `#3E5C9E`** | Los segundos: no se confunden con el gato ni con el corrector |
| 3 | Señal redundante del bando | solo palabra · **pestaña con forma, lado y palabra** | La pestaña |
| 4 | Fecha dudosa (`[VERIFICAR]`) | no dibujar · **dibujar punteada en animatic y bloquear el render final** | La segunda: se ve el hueco |
| 5 | Desenfoque en el cambio de foco | con blur (9,1 s por s a 1080p) · **solo oscurecer** · blur en dos o tres planos por episodio | Dos o tres por episodio |
| 6 | Dónde vuela el cuervo | solo en vueltas al corcho · **también guía los viajes por el riel** | Que guíe los viajes |
| 7 | Expresiones nuevas | generar por lista · **solo con frase del libro que cuente el gesto** | La segunda (§17.7) |
| 8 | El puro y «cerrando un trato» | forzarlos en el Ep. 1 · **esperar una negociación con página** | Esperar |

## Cómo usar las piezas (para quien arme un episodio)

**Desde la pasada B el punto de partida es `MuestraB.tsx`** (riel arriba, capas en Z, recortes por hito). Lo de abajo
vale igual, con estos cambios: `<RielMundo lado="abajo">`, `<RielCuadro arriba>`, la cámara con `y = 540 / escala − 110` para
que la cinta quede en el borde de arriba, las etiquetas a 205 y 356 px bajo el eje (`FRANJA`), las fotos desde 470 px, y cada
grupo en su `<Capa z>`: flechas e hilos en 0, cinta en 10, piezas en 26, recortes (`<Recorte>` con `semitono={false}`) entre 90 y 190.

1. **Escribe `videos/<ep>/linea.json`** con el esquema de `Linea.tsx`. Un hito por suceso con fecha. `ancla_voz` es texto
   exacto de la narración. Sin página, `"verificar": "motivo"`.
2. **En el constructor del episodio** (Python): `import expediente_lib as X`; `linea = X.leer_linea(ruta)`;
   `X.x_de_ano(linea, 1761)` da la x del mundo. Para cada pieza, `X.tiempo_de_ancla(ancla, frases, palabras)` da el segundo
   de la toma; súmale el inicio de la escena y pásalo a `X.resolver_anclas(piezas, None)`. Si lanza `AnclaError`, no
   construyas. Recuerda: `cae = entrada + 0,42`.
3. **Arma el mundo** (ver `Muestra.tsx`):
   ```tsx
   const cam = camara3D(t, { x, y, escala: 1 }, tomas);      // tomas: Toma3D[]
   <Mundo3D camara={cam}>
     <Capa z={0} filtro={…}>                                   {/* el tablero: plano */}
       <CorchoSinFin vista={vistaDe(cam)} />
       <RielMundo linea={linea} camara={cam} t={t} estados={estados} cursor={año} />
       {/* piezas, flechas, hilos: en px del mundo; x = xDeFecha(linea, '1761') */}
     </Capa>
     <Capa z={120}>{/* lo que se levanta */}</Capa>
   </Mundo3D>
   <LuzTablero />
   <RielCuadro linea={linea} cursor={año} k={dentroDeLaFoto} rotulo="DÉCADA DE 1560" />
   ```
   El rail está en `y = 0`; las etiquetas cuelgan a ±142 px (±176 si el hito tiene barra) y miden unos 100 px de alto.
   Las fotos van más allá de ±230. Deja libre un pasillo entre etiquetas para las flechas que cruzan la cinta.
4. **`estados`** dice qué hitos existen en este cuadro: `{}` (no nombrado, no se dibuja), `{ en: segundo }`, `{ en: -1 }`
   (ya estaba) y, para barras, `barraHasta: año`.
5. **Flechas:** `const f = enFoco(t, [[desde, hasta]])` y pásale `opacidad={f.opacidad} opacidadRotulo={f.opacidadRotulo}`.
   El rótulo va con `rotulos={[{ texto, pos, lado }]}` a una zona libre; mira el cuadro, no lo supongas.
6. **Bandos:** `<MarcoBando bando={bandoDe(persona.papel)} ancho={w}>…</MarcoBando>` y `<Acta bando={…} />`. La chinche,
   en la esquina que deja libre la pestaña. `doble` lo declara el guion, con página.
7. **Entrar a una foto:** `tomaAVentana({ x, y, ancho }, en, dura)`; dentro, `<Escenario ancho capas mirada empuje>`. La
   `Pieza` de esa foto lleva `caja`. Las capas se calculan por cuadro (posición en px de diseño de 1920 × 1080).
8. **Salir del marco:** `FueraDeMarco` en una `Capa` más cercana que la foto; `k = salida(t, en)`.
9. **Costo:** nada de `filter` en piezas grandes ni en el mundo; el desenfoque, solo en una `Capa` plana y pocos segundos.
   Un render a la vez; para corregir, `--frames=a-b`.
10. **Antes de entregar:** `npm run typecheck`, `npm run reglas`, el constructor sin errores de ancla, y mirar cuadros a
    tamaño real en cada entrada de pieza.

## Reproducir

```bash
cd historia
python3 laboratorio/muestras/20-linea-de-tiempo/recortar.py        # piezas y mosaico (necesita los PNG de Higgsfield)
python3 laboratorio/muestras/20-linea-de-tiempo/medir_bandos.py    # bandos.json
python3 laboratorio/muestras/20-linea-de-tiempo/construir.py       # tiempos.json (falla si algo entra antes)
./laboratorio/scripts/remotion.sh 20-linea-de-tiempo previa
```

`voz_palabras.json` se sacó con faster-whisper 1.2.1 (modelo `small`, CPU, `word_timestamps`), decodificando el MP3 con
ffmpeg. No hay script en el repo para eso: es un pendiente si el método se adopta (`scripts/beats_voz.py` es el lugar).
