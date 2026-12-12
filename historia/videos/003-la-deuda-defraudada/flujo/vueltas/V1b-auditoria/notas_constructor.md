# Notas de Constructor · V1b-auditoria (Ep. 3 fusionado)

- **Skills cargados:** `canal-historia` y `remotion-best-practices`, con la herramienta Skill. El primer intento respondió «Unknown
  skill» porque la lista del repo todavía no había cargado; cuando apareció, los dos se invocaron con Skill y cargaron. El
  `SKILL.md` de cada uno se leyó también desde `historia/.claude/skills/`. Aparte se leyó
  `remotion-markup/motion-blur.md`, que es la parte del enrutador que trata del desenfoque de movimiento.
  - `canal-historia`, §2 «Antes de escribir código»: «Buscar si una pieza del catálogo ya lo resuelve (`src/components/`,
    `src/escenas/`, carpeta «catalogo» del Studio).»
  - `remotion-best-practices`, «Preserve user changes»: «If you detect a surprising change made in the meanwhile, don't overwrite
    it, assume it was intentional or ask for confirmation.»
  - `remotion-markup/motion-blur.md`: «`<HtmlInCanvasMotionBlur>` is the state of the art in Remotion for blurring animated HTML.»
- **Pieza revisada:** guion congelado `guion-fusion-v1.md` y la tira de V1, en el commit `e2130552`. También el motor tal como está
  en la rama `claude/lucid-turing-14usf1` (HEAD `834b01e9`): `escenas.json` de la v7, `src/esquema.ts`, `src/escenas/`,
  `src/components/`, `scripts/riel_*.py` y los constructores del episodio. **No corrí nada:** el contenedor no tiene `node_modules`
  (observado) y el encargo prohíbe generar. Las cuentas de velocidad salen de los parámetros del código; las marco como
  **inferidas**.

## Notas

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad (§0) | ¿Bloquea? Regla | Medido / observado / sin ver |
|---|---|---|---|---|---|---|
| 1 | Carpeta del episodio: `voz/`, `narracion_tiempos.json`, `voz_palabras.json` y `voz-provisional/tiempos.json` | Las cuatro cosas son de la **v7** y usan los ids `s00`–`s07`. Las escenas nuevas `s01`–`s07` **comparten id** con las viejas y no cuentan lo mismo. `src/direction/voz.ts` busca primero `voz/<id>.mp3`: la s01 nueva sonaría con la toma vieja de s01 y su `duracion_s` saldría de esa toma. `scripts/narracion.py` saca los respiros de `voz-provisional/tiempos.json`: con el archivo de la v7, las pausas nuevas no se aplican y no avisa (NIVEL_EP1, Parte C, primera trampa). → **Antes de la voz de trabajo**, el orquestador archiva todo lo de la v7 con sufijo, en un commit propio: `voz/` → `voz-v7/`, `narracion_tiempos_v7.json`, `voz_palabras_v7.json`, `voz-provisional/tiempos_v7.json`. Después se regenera `voz-provisional/tiempos.json` desde `guion-fusion-v1.md` con `tiempos_desde_narracion.py` | Sonido, orquestador | verdad (la toma tiene que decir el texto que tiene fe) | **Sí, bloquea la voz.** NIVEL_EP1 C1 y la lista «nivel Ep. 1» («`tiempos.json` tiene el mismo número de frases que el guion») | observado (ids en los cuatro archivos; `voz/` está en git) |
| 2 | `narracion_construir.py` (lee `guion-v6.md`), `voz_estimada.py` (por defecto `guion-v5.md`) y `animatic_construir.py` (`GUION = "guion-v5.md"`) | Ninguno apunta al guion fusionado. Los tres tienen nombre de archivo fijo. → Se apuntan a `guion-fusion-v1.md`. El formato ya calza: el guion fusionado tiene 15 bloques `**VO:**`, `## ESC n —` da `s01`–`s15` y las etiquetas van en `<!-- {tono … etiquetas} -->`. Hay que revisar a mano la tabla `EMOCION` de `narracion_construir.py`: exige una etiqueta por frase (Parte C, segunda trampa) | Sonido | verdad | Sí, bloquea la voz (por lo mismo que la n.º 1) | observado |
| 3 | Antes de pedir la voz | **Corrida en seco del episodio entero con voz estimada:** `voz_estimada.py guion-fusion-v1.md`, después de archivar lo de la v7 (si no, el script se niega a pisar la voz real), y luego `animatic_construir.py` con las 15 escenas. El constructor termina con error si una pieza se ancla a un texto que la voz no dice, o si entra antes de que lo nombre. Es la prueba barata de que el texto de voz y las 115 anclas de las tablas «Piezas y anclas» dicen lo mismo. Si algo no calza, se corrige el guion **antes** de grabar, no después. Para la pregunta de puerta, el s01 y el acto III (s07–s09) son lo mínimo. Para «sin volver a preguntar», lo mejor es pasar las 15 | Texto, Escribano, Sonido | verdad | **Sí, bloquea la voz,** con la regla de FLUJO §V2 (el texto del acto con fe es el que se graba) y la de no regrabar | sin ver (no corrido) |
| 4 | Cómo se monta el episodio | **Se reescribe en la misma carpeta, no se abre otra.** Razones: Gerson decidió que el episodio vive en `003-la-deuda-defraudada/` (biblia, 2026-12-11); `src/registro.ts` ya importa ese `escenas.json` (`v003-la-deuda-defraudada`); los 434 recursos del manifiesto, `linea.json`, `fuentes.md` y `flujo/` están ahí. `escenas.json` es **generado y no se edita a mano** (FLUJO §3): lo que se reescribe es `animatic_escenas.py`, en un archivo nuevo `animatic_escenas_fusion.py` (el de la v7 queda como historial, igual que quedó `animatic_v4_construir.py`), y el constructor lo ejecuta. Ids `s01`–`s15`. La tarjeta `PRÓXIMO · EPISODIO 4 · EL CONTRATO DREYFUS` va en la `cola_s` de s15, como la v7 la llevaba en la cola de s07 | Todas | historia | no | observado (código) |
| 5 | `linea.json` | Los hitos llegan hasta 1855 y la Tesis de Quiroz. Faltan los de la mitad del Ep. 4: el contrato de Hegan, la denuncia de Elías y su prisión, la caída de Echenique, la indemnización, la junta (1855–1856), la ley del 11 de marzo de 1857, la salida de Elías del gabinete y 1869 (Dreyfus). Cada uno lleva `ancla_voz` y fuente. También hay que rehacer los tramos de escala (`ESCALAS` t1/t2/t3 y el pliegue): el tramo denso pasa a ser 1849–1857 y el pliegue va de 1857 a 1869. **Las fechas las pone Escribano con fuente** (o `[VERIFICAR]`); yo no invento ninguna | Escribano, Pantalla | verdad | no para la voz; **sí para el animatic del piloto** (el cursor no puede llegar a un año antes de que la voz lo diga, §17.3) | observado |
| 6 | Paneos (la lección del Prólogo) | Diagnóstico y solución en la sección «Paneos» de abajo. En corto: los puentes del Prólogo se pisaban **960 px** con máscaras de borde suave. Eran imágenes generadas por separado, con horizonte y punto de fuga distintos, y durante el viaje dejaban las dos a media opacidad. La cámara cruzaba a **~3700 px/s en el pico**, nítida cuadro por cuadro. → Regla del motor: **una sola imagen ancha antes que dos unidas**. Si hay que unir: calce medido, costura angosta en la columna donde más se parecen, desenfoque horizontal proporcional a la velocidad y un tope de velocidad. Si no calza, corte seco o un objeto que cruce y tape (`CruzaYTapa`, ya en el catálogo) | Animación, Imagen, Pantalla | imagen | no bloquea la voz; **sí bloquea el piloto** si el acto III lleva una unión | inferido (código de la otra rama y revisión del 9-dic) |
| 7 | s06 ¶6 → s07 ¶2 (corcho → postal del Támesis → mapa del Atlántico) | Es la única unión de lugares del acto piloto. La postal **falta** (lote B; con fal.ai, según el encargo). → No es un paneo lateral: es la transición 1 del expediente, la cámara que entra en una ventana (`tomaAVentana`). La postal queda clavada en el corcho y la cámara entra en ella. Mientras la cámara la llena, la postal pasa a ser el mapa con un **corte por coincidencia de forma** (la línea del Támesis sobre la línea de la costa, en el mismo lugar del cuadro), o con un fundido corto si el calce lo permite. Ninguna imagen nueva entre las dos | Imagen, Animación | imagen | no | sin ver |
| 8 | s07 ¶2–3 y s08–s09 sobre el mapa | El viaje de Lima a Londres se hace **dentro de una sola imagen**: el mapa `fondo-mapa-ruta-1825.jpg`, que ya está en R2, o la capa `mapa` de la Mesa (`MapaPapel`, Natural Earth, solo costas). Los sobres se mueven por la ruta y la cámara se queda quieta o hace un paneo corto sobre esa misma imagen. Sin unión no hay fantasma. Lo que el Ep. 2 resolvió con puentes (`puente-lima-londres.jpg`, `puente-londres-islas.jpg`) **no hace falta aquí**, y además vive en otra rama | Imagen, Estructura | imagen | no | observado (inventario y manifiesto) |
| 9 | s08 ¶1, las dos balanzas (lote A) | Ya hay una balanza en el catálogo: `src/components/graficos/Balanza.tsx`, con la lámina vectorcraft `balanza-video01`. Trae **cruz, platillos y fiel en capas separadas** y gira con `angulo`; las palabras de la lámina se apagan con `cae: [0, 0]`. → En vez de dibujar un SVG desde cero, se reusa como capa nueva `balanza` de la Mesa. Va dos veces, el mismo modelo a la misma escala, con el plato del bono más abajo, un objeto en cada platillo (vale y bono, de R2) y `angulo` por tiempos con peso `pesado`. Eso es la «silueta distinta» que pidió V1 sin una segunda pieza. Hay que confirmar con Imagen que la lámina tiene el trazo de la Mesa | Imagen, Animación, Estructura | imagen | no para la voz; sí para el piloto | observado (código) |
| 10 | s09 ¶3, el lavado: **la secuencia propia del tema** (§1.1·4) | Falta y es lo que el episodio tiene de propio: vales con la mancha roja entran por un lado y salen bonos limpios por el otro. → Se construye con lo que ya hay. Los papeles en fila (`recorte` con `mueve` o `pila`) pasan detrás de algo que tapa: la carpeta del canje o el sello, en primer plano. **Detrás de lo que tapa, el vale se cambia por el bono:** el cambio queda escondido, igual que la regla de los paneos. La mancha se borra en el cambio, no a la vista. `LAVAR` va en tiza (existe) y el cuervo con la moneda (`CX:mascotas/cuervo/cuervo-moneda.png`, Mesa `mascota`) entra después. Se registra como pieza del catálogo (`src/escenas/` o capa de la Mesa), con su `esquema.ts` (CLAUDE §11) | Animación, Enseñar, Estructura | historia (es el concepto del acto) | no para la voz; **sí para el piloto** (§13: «una secuencia visual propia de este tema») | sin ver |
| 11 | Motor compartido (`Riel`, `Mesa`, `riel_motor.py`) | Lo que propongo para los paneos (desenfoque, tope de velocidad, costura) y la capa `balanza` tocan piezas que usan cuatro episodios. → Todo detrás de una opción que viene apagada (como `EP.bajo_riel`), para que los otros salgan idénticos. Después de tocar el motor, se reconstruyen 001, 002 y 005 y se comparan sus `escenas.json` byte a byte (RETOMAR_EP3 §4). Aviso por el buzón a la otra cuenta (FLUJO, tabla de dueños) | Pantalla, Animación, la otra cuenta | ritmo | no | observado (código) |
| 12 | Peldaño por escena (V0 y V0b) | La biblia dice «Peldaño por escena: sin medir… Lo mide Constructor en V0b», y en `V0-episodio/` y `V0b-episodio/` no hay `pieza.md` de Constructor. → Al montar el piloto se escribe `vueltas/V2-acto3/pieza.md` con el commit, las hojas, el tiempo del constructor y el peldaño de s01 y s07–s09 | Dirección | adorno | no | observado |
| 13 | `fuentes.md` y el guion | `fuentes.md` tiene 29 `[VERIFICAR]` y el guion tiene 3. Con `npm run validar -- 003-la-deuda-defraudada --final` no pasa; sin `--final`, sí puede pasar. No afecta al piloto ni a la voz de trabajo. Sí afecta al render final | Escribano | verdad | no (bloquea solo el final, §1.1·2) | medido (`grep -c`) |
| 14 | `musica_v6.json`, `sonido_v6.json` | También usan los ids de la v7. `animatic_construir.py` lee `musica_v2.json` y `sonido_v2.json`, que no existen, así que hoy no se cruzan. → Los de la fusión van con nombre propio (`musica_fusion.json`, `sonido_fusion.json`) y el orden de siempre: animatic → música → sonido → animatic (RETOMAR_EP3 §4) | Sonido | ritmo | no | observado |

## Cómo se monta, escena por escena (qué del catálogo sirve y qué falta)

La gramática es la de la v7: **una escena `Riel` por escena del guion**, el corcho sin fin con la línea de tiempo y las
**ventanas** con una `Mesa` adentro para los lugares (mesa, islas, mapa). Las piezas del corcho son `foto`, `ficha`, `tira`,
`recorte`, `imagen`, `ventana` y `fuera`. Las capas de la Mesa incluyen `pila`, `tiza`, `flecha`, `relacion`, `hilo`, `acta`,
`mascota`, `equis`, `mapa`, `monedas`, `siluetas` y `sorpresa`. Los fondos salen de la tira V1 (`tira.json`).

| Escena | Fondo (tira) | Lo que ya resuelve el catálogo | Lo que falta construir |
|---|---|---|---|
| s01 Fuera de plazo | corcho | `Riel`: medallones (Echenique, silueta con chistera), carpeta `APROBADO` con el hueco de la cifra (motor v7), reloj, la pregunta en tiza. Se adapta de la s00 de la v7 | Nada de código; es reescribir las anclas |
| s02 Papeles viejos | corcho → mesa → chincha → corcho | Ventanas `fondo-mesa-expediente` y `fondo-chincha-limpio`; ciclos de figuras (`chincha-pala`, `chino-carga`); se entra por zoom, no por paneo | Nada |
| s03 Los dos huecos | papel y corcho | Tira del circuito `PRÉSTAMO → PAGO → CONFIANZA` (v7, `CIRC`) | Que el circuito **vuelva** en s07 ¶3 y s09 ¶2 (V1, Enseñar): es la misma pieza otra vez, sin código nuevo |
| s04 El expediente de Novoa | corcho y papel | Actas con `CONTINÚA`, hueco `948 500`, silencio (`audio.silencio`) | Nada |
| s05 «Me los firmara…» | corcho y papel | Cartas de La Fuente; litografía de los gallinazos y su transición calzada (`gallinazos_calce.py`, `gallinazos_transicion.py`) | Grabado clavado a ≤ 45 % y cigarro en recuadro (V1): son props |
| s06 Los consolidados | corcho y papel | Palabra a pantalla completa (motor); `REG16` | Las **16 casillas** en una cuadrícula de 10 × 10 con casillas de 40 px o más (arbitraje M3): hoy son caracteres dentro de una tira, no una pieza. Se puede hacer como capa de la Mesa. No es para el piloto |
| **s07 Hacia Londres** | corcho → mapa | Medallones (Mendiburu con `HACIA 1879`), carta a Murrieta, flecha `favor`, sobres, mapa de la ruta, `bono-londres.png` | **Postal del Támesis** (lote B, fal.ai) y la entrada a la ventana (n.º 7). Variante de la carta a Murrieta (Imagen, por programación) |
| **s08 Un vale de mil pesos** | mapa (V1: ya no la Mesa) | `pila` (fajos iguales), `relacion` (arco `CANJE`), silueta de Hegan, vale y bono | **Capa `balanza`** (n.º 9) |
| **s09 El lavado** | mapa | Tiza `LAVAR`, cuervo con moneda, vale y bono, circuito que vuelve con su cordel | **Secuencia del lavado** (n.º 10) |
| s10 La denuncia | corcho | Recorte de periódico (`v5/utileria/periodico.png`), cabecera y fecha por motor con `RECREACIÓN` | Medallón de Elías sin banda (lote D, Imagen) |
| s11 Cae Echenique | corcho | Medallones, folio del manifiesto con cita por motor | Nada de código |
| s12 La lista de pagos | mesa | `acta`, `pila`, fichas | Nada de código |
| s13 La junta | corcho | Pila con todo el rojo acumulado, carpeta abierta | Nada de código |
| s14 Tabla rasa | mesa → chincha plano → corcho | Sello que cae, `sorpresa` del gato, silencio sin ambiente | **El único plano cerrado a sangre** (pila ≥ 60 %, sin corcho) y **el rojo que se borra**: un `apaga` o una capa con salida; hay que probarlo. Barcos de guerra (lote B, fal.ai) |
| s15 El viejo consolidado | corcho | Lista de Dreyfus (`E1:v8/carta-lista-abierta.png`) con los renglones por motor; tarjeta en la cola | Las dos pilas del cuadro A.3 a la misma escala: `pila` o `barra`. Nada nuevo |

## Paneos: por qué fallaron en el Prólogo y qué hace el motor ahora

**Dónde estaba.** El patrón vive en la rama `claude/optimistic-mayer-m6r5mu` y **no está ni en `main` ni en esta rama**
(observado: `git grep puente` en `src/escenas/Riel/` da 0 en las dos). Está en dos lugares:

- En `001-el-hombre/animatic_construir.py`, `celdas_puente()` pone los lugares a 4000 px y, entre dos lugares, una imagen
  **puente** de 2600 px que aparece solo mientras dura el paneo. En la transición de 1:08 (Lima → piscina) se encadenaron tres
  puentes (`puente-lima-avenida`, `puente-miraflores`, `puente-costa-verde`) con **`SOL = 960` px de solape** entre vecinos.
- En `src/escenas/Riel/Escena.tsx`, la pieza `puente` lleva máscaras de borde suave del 14 % por lado (`linear-gradient`), y el
  Ep. 2 las inserta solas en los viajes del riel (`puentes()`, Lima ↔ Londres ↔ islas).

**Por qué fallaron** (inferido del código y de lo que anotó la revisión del 2026-12-09: «en los solapes de los puentes hay una
doble imagen breve en pleno paneo»):

1. **Horizonte y fuga distintos.** Cada puente se generó aparte. En la franja de solape se ven **las dos** imágenes a media
   opacidad, y lo que no calza se ve dos veces: el acantilado de la Costa Verde doblado y los edificios de la avenida como
   fantasmas. `ESTILO_VIDEO.md` (en esa rama) ya lo había notado: «un fundido ancho deja dobles imágenes». La cadena de 1:08 igual
   usó 960 px.
2. **Sin desenfoque de movimiento, a mucha velocidad.** 6000 px en 4,6 s con peso `solemne` dan 1300 px/s de media. La pendiente
   máxima de `bezier(0.65, 0, 0.35, 1)` es 2,86 (calculada), así que el pico ronda **3700 px/s, unos 124 px por cuadro**. Cada
   cuadro sale nítido: el ojo recibe saltos y no un barrido, y en la revisión cuadro a cuadro el doble se ve entero. En el riel
   pasa lo mismo, y peor: un viaje dura `D = min(4.2, max(2.4, dx/2600))`, así que la media llega a 2600 px/s del mundo.
3. **Más imágenes a la misma velocidad no arreglan nada.** Cada puente nuevo agrega una costura más: esa misma revisión lo dice.

**Qué propongo en el motor** (en orden, y cada paso solo si el anterior no basta):

1. **Una sola imagen ancha antes que dos unidas.** Si el viaje es de lugar, se pide (o se extiende con relleno lateral en fal.ai)
   **una** imagen que contenga los dos lados, y la cámara se mueve sobre ella. Así el horizonte es uno solo por construcción. En el
   Ep. 3 eso cubre el mapa del Atlántico (n.º 8).
2. **Si hay que unir, el calce se mide antes de montar.** Ya existe la herramienta en este episodio: `gallinazos_calce.py` (SIFT
   + RANSAC + refinamiento ECC; dio 0,92 contra la litografía). Se generaliza a `scripts/calce_union.py <izq> <der>`, que mide
   en la franja de solape el corrimiento del horizonte (px), la diferencia de escala y la correlación ECC. **Umbral propuesto**
   (sin probar): ECC ≥ 0,9 y horizonte a ≤ 8 px a 1080 de alto. Si pasa, se funde; si no, se rehace la imagen (con la vecina
   como referencia, sacando el horizonte de ella) o se pasa al punto 5. El puente se genera con **sus dos vecinos de
   referencia**, a 21:9, y el pedido fija la altura del horizonte en px.
3. **Se corta por donde más se parecen.** En la franja de solape se busca la columna (o la costura en zigzag, como en las
   panorámicas: costo mínimo por programación dinámica sobre la diferencia de bordes) donde las dos imágenes difieren menos, y se
   funde **solo ahí**: 150 a 260 px, los números que ya probó `ESTILO_VIDEO.md`, nunca 960. La costura se guarda como una máscara
   PNG que va en el JSON de la pieza (`mascara` o una `puente.costura`), para que el render no calcule nada.
4. **Cuadros intermedios con desenfoque de movimiento suave.** Con qué hacerlo en Remotion:
   - **a. Desenfoque horizontal por filtro SVG** (`feGaussianBlur stdDeviation="σx 0"`) sobre la capa plana del mundo, nunca dentro
     de `Mundo3D`: `Camara3D.tsx` advierte que un filtro dentro aplana el 3D. `σx` sale de la velocidad de la cámara en ese
     cuadro, que el motor ya conoce por `tramo()`: `σx ≈ 0,5 · v` (px por cuadro, obturador de 180°), con tope cerca de 14 px y
     en cero por debajo de 8 px por cuadro, así que los planos quietos no se tocan. Es determinista, es un solo filtro y sirve en
     el contenedor sin GPU. **Lo propongo para producción.**
   - **b. `@remotion/motion-blur`**: `<CameraMotionBlur>` o `<HtmlInCanvasMotionBlur>`, que `remotion-best-practices` señala como lo
     más avanzado. Promedia sub-cuadros: es el desenfoque real, pero cuesta las veces que diga `samples` (8 por defecto) sobre el
     DOM del riel, que ya es pesado. La vista previa pide Chrome con HTML-in-canvas, y el render en el contenedor está **sin probar**.
     Además el paquete **no está instalado** (el `package-lock` tiene `@remotion/effects` pero no `motion-blur`). Instalarlo, fijado a
     4.0.539, lo decide Gerson.
   - **c. `@remotion/effects`** (muestra 13): tiene `zoomBlur` (WebGL2, funciona sin GPU), que sirve para **entrar a una ventana**
     (n.º 7), pero no trae un desenfoque direccional de movimiento.
   - **Antes de usar a o b en el episodio**, una muestra en `laboratorio/` (canal-historia §2: «Una prueba de herramienta va en
     `laboratorio/`»): el mismo viaje de 4 s con a y con b, medido (tiempo por cuadro, hoja a 6 por segundo con la receta de
     `ESTILO_VIDEO.md`) y mirado a tamaño real en la costura.
   - **Tope de velocidad:** la costura no cruza el centro del cuadro a más de unos 40 px por cuadro de pantalla. Si el viaje es
     más rápido, se alarga o se pasa a varios tirones `natural` que se pisan (la receta del carrusel vertical del Prólogo). Ningún
     rótulo entra mientras dura el viaje.
5. **Si no se puede alinear: corte seco, o un movimiento que tape la unión.** Las dos piezas ya están en el catálogo y no hace
   falta generar nada: `CruzaYTapa` (`Transiciones.tsx`: el cambio ocurre cuando el objeto cubre todo el cuadro), o el corte por
   coincidencia de forma (transición 5 del expediente, todavía sin muestra). El lavado (n.º 10) usa la misma idea dentro de la
   escena.

**Comprobación nueva** (propuesta): `scripts/union_comprueba.py <video> <escena> <desde> <hasta>` saca **cada cuadro** del tramo de
la unión, sin saltarse ninguno, y marca los dobles. En la franja de solape busca un segundo pico en la autocorrelación horizontal
de los bordes, que es lo que deja un acantilado doblado. También compara la diferencia media entre cuadros seguidos contra la del
resto del viaje. Corre en el constructor como **aviso**, junto a `composicion_comprueba.py`. La revisión cuadro a cuadro de una
persona sigue haciendo falta: el defecto del estudio de Quiroz duraba diez cuadros y no salía en la hoja de uno por segundo.

**Uniones del Ep. 3 fusionado que piden este cuidado** (sacadas de los cambios de fondo en `tira.json`):

| Unión | Tipo | Riesgo | Propuesta |
|---|---|---|---|
| s06 ¶6 → s07 ¶2: corcho → postal del Támesis → mapa | entrar a una ventana y pasar de una imagen a otra | **alto** (dos imágenes distintas, una por generar) | Coincidencia de forma, o fundido corto con calce medido (n.º 7); `zoomBlur` en la entrada |
| s07 ¶2 → s09: viaje por la ruta | paneo sobre **una** imagen | bajo | Sin puente (n.º 8) |
| s02 ¶2 → ¶3 → ¶5: mesa → islas → corcho | entrar y salir de ventanas | bajo (es zoom y no hay solape lateral) | Como en la v7 |
| s14 ¶1 → ¶2 → ¶3: mesa → islas (plano) → corcho | entrar y salir de ventanas; barcos nuevos sobre el horizonte de las islas | **medio**: los barcos (lote B) tienen que caer sobre el horizonte de `fondo-chincha-plano.jpg` | Se generan con ese fondo de referencia y se mide el horizonte con `calce_union.py` |
| s05: litografía → readaptación de los gallinazos | transformación ya calzada (ECC 0,92) | bajo | Se reusa tal cual |
| s14 → s15 (1857 → 1869) y cualquier salto de más de 2400 px | viaje por el riel (corcho que se repite sin costura) | bajo de fantasma, **alto de velocidad** | Tope de velocidad y desenfoque (punto 4) |

## Qué hay que construir antes del piloto III (s01 + s07–s09), en orden

1. **Archivar la v7** con sufijo (n.º 1) y apuntar los tres scripts al guion fusionado (n.º 2). Lo hace el orquestador en un commit propio.
2. `voz_estimada.py guion-fusion-v1.md`, para tener tiempos estimados de `s01`–`s15`.
3. `animatic_escenas_fusion.py` con s01 y s07–s09 completos, desde las tablas «Piezas y anclas» del guion. Para la corrida en seco
   (n.º 3), las anclas de las 15. Como el corcho guarda lo clavado («lo clavado queda»), para que el acto III herede lo de los
   actos I y II basta con declarar las piezas que siguen a la vista. Se itera con `--solo=`.
4. `linea.json` con los hitos que faltan, con fuente del Escribano (n.º 5).
5. Capa `balanza` de la Mesa sobre `Balanza.tsx` (n.º 9), con su esquema y su ejemplo en el catálogo.
6. La secuencia del lavado (n.º 10), registrada en el catálogo.
7. La entrada corcho → postal → mapa (n.º 7). La postal la genera Imagen con fal.ai.
8. Muestra de laboratorio del desenfoque (punto 4) y `calce_union.py` / `union_comprueba.py`, **solo si** el piloto conserva
   alguna unión. Con las propuestas 7 y 8, el acto III queda sin paneo entre imágenes distintas.
9. Bajar de R2 lo del episodio (`npm run recursos:bajar`) y `npm ci`. Lo hace el orquestador; yo no toqué R2.
10. Voz de trabajo (Sonido) → `tiempos_desde_narracion.py` → `marcas_voz.py` → constructor otra vez → música → sonido →
    constructor (el orden de RETOMAR_EP3 §4).

## Validaciones que correrán (desde `historia/`)

| Paso | Comando | Qué tiene que dar |
|---|---|---|
| Constructor | `python3 videos/003-la-deuda-defraudada/animatic_construir.py [--solo=s07]` | 0 errores de §20 (anclas, nada antes de ser nombrado, el cursor no se adelanta a la voz). Avisos M7 y de composición a la vista |
| Composición | `python3 scripts/composicion_comprueba.py videos/003-la-deuda-defraudada/escenas.json --todo` y `python3 scripts/riel_bajo_mide.py` | ≤ 2 rótulos nuevos, ≤ 4 encendidos, ≤ 6 visibles; ninguna pieza bajo el riel |
| Código | `npm run typecheck` y `npm run reglas` | Sin errores (las capas nuevas usan `tramo()` y pesos, nunca `Easing.bezier` suelto; azar con semilla) |
| Datos | `npm run validar -- 003-la-deuda-defraudada` | ✓. Las excepciones se trasladan a los ids nuevos con su motivo (`texto-repite-voz`, `paleta`, `camara-con-motivo`). `--final` queda para el final (n.º 13) |
| Tiempo y enseñar | `npm run escaleta -- 003-la-deuda-defraudada` | ≈ 19:20 con la voz estimada (biblia: ≈ 18:40, techo 20:00); el semáforo de enseñar por escena |
| Cuadros | `node scripts/cuadros_episodio.mjs 003-la-deuda-defraudada <dir> <cada_s> --escala 0.5 --solo s01,s07,s08,s09`, `scripts/rejilla_cuadros.py` | Hoja de contactos y rejilla. En cada unión y cada viaje, **todos los cuadros** a tamaño real |
| Uniones | `scripts/union_comprueba.py` (propuesto) | Sin doble pico en la franja de solape |
| Otros episodios | Reconstruir 001, 002 y 005 y comparar sus `escenas.json`, si se tocó el motor | Idénticos (la opción nueva viene apagada) |
| Voz | Cotejo de `narracion.py` y `marcas_voz.py` (whisper `small`; si hay duda, `medium`) | Mismo número de frases que el guion; las pausas nuevas medidas en la toma |

## Pregunta de puerta, desde el motor

- **¿El texto de voz es el definitivo?** Desde aquí **todavía no se puede afirmar**. Falta la corrida en seco (n.º 3), la prueba
  barata de que las 115 anclas están en la voz. Además la plomería de la voz apunta a la v7 (n.º 1 y 2): si hoy se pidiera la voz,
  los respiros saldrían mal sin aviso. Con las dos cosas hechas y sin errores del constructor, el texto queda listo para grabar
  sin volver a preguntar.
- **¿Qué recursos faltan?** Para el piloto, la postal del Támesis (fal.ai). La balanza y el lavado se hacen con código del
  catálogo y no se generan. Para el resto: los barcos de 1857 (fal.ai, con el fondo de las islas de referencia) y el medallón de
  Elías sin banda (recorte por programación). Las listas completas son de Imagen.
- **¿Qué uniones piden cuidado de paneo?** Una sola de verdad: la del corcho a la postal y al mapa (s06 → s07). Las demás son
  entradas a ventanas o viajes sobre una sola imagen. El riesgo que queda es de velocidad, y se trata con el punto 4.

## Lo que no hice

No corrí `validar`, `typecheck`, `reglas`, `escaleta` ni el constructor: no hay `node_modules` y el encargo pide no generar. No
abrí cuadros del Prólogo: el diagnóstico sale del código y de la revisión escrita de la otra rama, no de mirar el video. No toqué
código, R2, el roadmap ni ningún otro archivo.

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| (todavía no hay notas de otras sillas en esta carpeta) | — | — |
