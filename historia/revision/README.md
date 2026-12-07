# Página de revisión de episodios

Gerson revisa los episodios en una página de claude.ai, desde la laptop, el celular o la tablet, sin render.
Ahí lee el guion frase por frase con sus segundos reales y deja notas por escrito o dictadas. Las notas
quedan en la base de datos de la página, y Claude las lee desde cualquier sesión.

- Página: https://claude.ai/artifact/EFs3astzo6UAJpAVoZ65Y5 (slug `6b5a0e70-fed0-4ed3-9bdc-c139d6ea05a2`).
- Base de datos: `notas` (las notas), `borradores/actual` (lo que Gerson tiene a medio hacer, guardado solo
  cada pocos segundos para retomarlo en otro equipo) y `puntos` (los puntos que guarda a mano, se conservan los 20 más recientes).
- Archivos: `index.html` (la página), `cajas.mjs` (mide los objetos de cada escena) y `datos.mjs` (arma `salida/datos.json` desde el repositorio).
  `archivar.mjs` copia las notas a `videos/<episodio>/revision.json`.

## Actualizar los datos de la página

Las cajas del visor y de «Disposición» se miden con `npm run revision:cajas`. Abre cada escena real de Remotion
en un navegador y salta a la mitad de cada frase y a un momento por segundo de toda la escena (`CAJAS_PASO=0.5` lo afina). Un momento igual al anterior no se guarda. Ahí anota la caja
de cada imagen, texto y dibujo visible. No baja imágenes de R2: las que no están en disco se miden con un cuadro gris,
así que el alto de una imagen puede no ser el real. En la página, el cabezal de la línea de tiempo se arrastra (o se toca la regla) y el visor muestra el último momento medido que ya pasó; «Disposición» pone cada pieza en línea recta entre sus keyframes (ver «Pistas y keyframes»). Cada caja guarda su orden de pintado (`z`); en la página se agrupan en capas (fondo, imágenes, dibujos y textos) que se bloquean enteras o por objeto. Al mover una pieza, las piezas cercanas muestran su eje central (vertical y horizontal) y la pieza se pega a él («Ejes de objetos»). Con Mayús o Alt (o el botón «Mover recto», pensado para el celular) la pieza se arrastra solo en horizontal o solo en vertical, según hacia dónde se arrastró más, y al estirarla conserva su proporción. Una disposición guardada lleva el segundo de la escena en que se guardó (`momento`), por pieza su capa, si estaba bloqueada, si cambió y su posición de antes, y el campo `pistas`. Tarda unos tres minutos con todos los episodios y escribe
`salida/cajas.json`; `datos.mjs` lo incluye si existe, así que se corre antes que él.

Cuando cambia un episodio (guion, escenas, voz medida, rondas de revisión, roadmap), se regenera y
se republica:

1. `npm run revision:datos` desde `historia/`. Publica sin voz: Claude no sube archivos que no puede revisar, y un MP3 no lo puede escuchar.
2. Republicar con `list_files` y luego `publish_files` (modo patch), con `index.html` y
   `salida/datos.json`. Nunca se republica con `mode: replace` sin mirar antes la lista.

Un episodio nuevo aparece solo: basta con que su carpeta se llame `videos/NNN-nombre`.

## Pistas y keyframes

Bajo el escenario de «Disposición», cada objeto de la escena tiene su pista: una barra de su entrada a su salida.
La página arma las pistas con los momentos medidos (una caja sigue a la del momento anterior si tiene el mismo
tipo y nombre, y se queda con la más cercana). Los rombos grises son los keyframes medidos: solo los momentos donde
el movimiento cambia; una deriva lenta en línea recta no deja rombos. Entre dos keyframes, la pieza va en línea recta.

- Gerson corrige las decisiones de Claude, no arma el movimiento de nuevo. Mover, estirar o alinear una pieza deja un
  keyframe suyo (rombo naranja) en el segundo del cabezal; si el cabezal está a un fotograma o menos de un rombo gris,
  el naranja toma el segundo exacto de ese rombo y lo reemplaza. La entrada cuenta como un rombo: la punta izquierda de
  la barra lleva al primer fotograma en que la pieza se ve, y moverla ahí corrige la posición de partida. Si la pieza
  estaba quieta en ese momento, todo el tramo quieto se corre con ella; el resto de los rombos grises no cambia.
- `aplicar_pistas.mjs` hace lo mismo en `escenas.json`: un keyframe donde la pieza está quieta corrige esa posición (la
  de partida o el destino del `mueve` que terminó antes); uno a mitad de un `mueve` lo parte en dos, con el mismo peso,
  para que pase por ahí. Tiempos, pesos, forma de entrar y los demás movimientos de Claude quedan como estaban.
- La regla marca los segundos con números grandes y tira una línea vertical por cada marca sobre todas las pistas,
  como cuadrícula.
- Las pistas van agrupadas por capa (textos, dibujos, imágenes); cada capa se pliega con su flecha y, plegada, muestra
  un resumen de sus barras. La página recuerda qué capas dejaste plegadas.
- Arriba va la regla del tiempo con su cabezal: tocarla o arrastrarla mueve el cabezal, al fotograma. El zoom (barra,
  botones − y +, o Ctrl con la rueda) va de la escena entera a 16 px por fotograma (30 por segundo); con zoom aparece
  la barra de desplazamiento, y la vista sigue al cabezal cuando sale de ella. «Ver toda» vuelve a la escena entera.
- Al acercar el mouse a un rombo (en el celular, al tocarlo) un recuadro dice qué hace: si es medido o tuyo, su
  segundo y fotograma, dónde está y qué cambia desde el keyframe anterior. Las asas y las barras también se explican.
- «Agregar keyframe» pone un keyframe a la pieza elegida en el segundo del cabezal, sin moverla, con la acción que
  se escriba al lado («brilla», «se tacha»…). El rombo de una acción es lila con borde naranja; elegirlo trae su acción
  al campo para cambiarla. En la nota va como `accion` en ese keyframe, y Claude la convierte en un beat o una
  animación de la escena.
- Los botones de anterior y siguiente del panel saltan al keyframe, la entrada o la salida más cercana de cualquier
  objeto (la salida es su último fotograma visible) y eligen esa pieza; al lado se lee qué pasa en ese fotograma. Con
  «Solo la elegida» recorren solo los momentos de la pieza elegida. El cabezal del editor de escena se mueve con ellos.
- Arrastrar un extremo de la barra cambia la entrada o la salida; un clic en él, sin arrastrar, lleva el cabezal ahí. Un clic en el carril lleva el cabezal a ese
  segundo; un clic en un rombo, a su keyframe. «Quitar el keyframe elegido» borra uno naranja.
- Los botones lilas «◂ ESC N» y «ESC N ▸» marcan la continuidad: el objeto viene de la escena anterior (estaba en su
  último momento, con el mismo tipo y nombre, a menos de 80 px) o sigue en la siguiente. Llevan a esa escena. Las
  piezas que solo asoman al empezar, porque vienen saliendo de la anterior, van al final de la lista.
- El visor de la escena (arriba) muestra la vista final con lo que cambiaste, sin las marcas del editor: se mueve con
  cada cambio, con deshacer y con las piezas nuevas. Las capas escondidas con el ojo solo se esconden en «Disposición».
- Lo cambiado se guarda por escena: cambiar de escena no lo pierde, y el borrador (`ed`) lo devuelve al recargar.
  La barra de abajo avisa en qué escenas hay una disposición sin guardar como nota.

## Guardar y enviar

Una nota guardada queda con `est: "lote"`: está en la base de datos, pero Claude no la procesa. El botón
«Enviar todo a Claude» pasa todo el lote a `abierta`, o a `regla` si su alcance es todo el canal, y le pone
`enviada`. En el lote entran las notas, las disposiciones de piezas y las frases corregidas.

Lo dibujado en la disposición (keyframes, entradas y salidas, piezas quitadas o nuevas) viaja siempre: si una escena tiene
cambios que ninguna nota lleva, «Enviar todo» la guarda primero como nota de disposición, con sus `pistas`, y la manda con
el resto. Cada nota con pistas lleva `firma` (el estado exacto de lo dibujado), así que al recargar la página sabe qué ya
viajó y no lo repite. Antes del 2026-12-07 solo viajaba si se tocaba «Adjuntarla a mi nota» o «Guardar esta disposición»,
y unos keyframes de la ESC 0 del Ep. 1 de la plata se quedaron en el borrador.

## Procesar la bandeja

Al empezar una sesión de trabajo en el canal, Claude consulta la bandeja:
`db_query` sobre el slug, colección `notas`, con `est` igual a `abierta`. También busca las reglas con
`decision` igual a `aprobada`.

Por cada nota abierta:

1. La marca `est: "curso"` con `db_write` (update, con su `ifVersion`), para que Gerson vea que se tomó.
2. Lee solo lo que pide el alcance, sin pasar skills por todo el video:

   | Alcance | Qué lee el agente |
   |---|---|
   | Esta escena | la frase o el tramo marcados, su escena y su entrada en `escenas.json` |
   | El episodio | la lista de escenas con su intención |
   | Todo el canal | nada: es una regla propuesta y espera la aprobación de Gerson |

3. Usa el skill que corresponde al tipo de nota. Si la nota pide otro skill en `pide`, manda ese.

   | Tipo | Skills |
   |---|---|
   | Guion | taller-de-mairena, escribidor-escribano, direccion-historia |
   | Estructura | direccion-historia, multimedia-learning |
   | Visual | estructura-visual-motion, más teoria-del-color si habla de color |
   | Sonido | audiovision, o audiovision-2 si habla de música |
   | Rigor | ningún skill de estilo: decide la fuente (`fuentes.md`, `bibliografia/`) |

4. Si el cambio toca el texto de una escena, la cascada es: volver a generar la voz de esa escena (una
   toma por escena, según `docs/RUTINA_ELEVENLABS.md`), luego `beats_a_la_voz`, luego `montar_musica`, y
   al final `npm run validar` sobre el episodio entero. Si dos notas se contradicen, decide el árbitro de
   producir-episodio.
   Una disposición manda por su campo `pistas`: una entrada por cada pieza que Gerson tocó, con `entrada` y
   `salida` (y las medidas, `entrada_medida` y `salida_medida`), `keyframes` en orden con `t` (segundo de la escena),
   `x`, `y`, `w`, `h` en el cuadro de 1920 × 1080, `origen` (`medido` o `Gerson`) y, si Gerson la escribió, `accion` (lo que la pieza hace en ese segundo), y además `quitada`, `bloqueada`,
   `viene_de` y `sigue_en` (la escena con la que continúa). Las piezas nuevas llevan `nueva: true`. Entre dos keyframes
   la pieza va en línea recta; en la escena se traduce a sus props o a sus beats con el peso que corresponda (§4 del
   CLAUDE.md del canal), no con una recta. Si la pieza sigue en otra escena, se cambia en las dos para que el corte no
   salte. Las notas viejas sin `pistas` valen como posición de reposo desde su `momento`.
   Las pistas se aplican con `node revision/aplicar_pistas.mjs <episodio> <escena> <nota.json>` (la nota bajada de la
   bandeja): busca cada pieza en `escenas.json`, pasa los segundos de la página a los de la escena, escribe la posición y
   los `mueve`, y mide la escena hasta que todo cae a 2 px de lo dibujado (unos 90 s). Al final lista lo que hay que hacer
   a mano: piezas nuevas o quitadas, acciones escritas, una línea suelta de un rótulo de varias. `--probar` no escribe.
   Para medir una sola escena: `node revision/cajas.mjs <episodio>:<escena>` (unos 20 s).
   Para que Gerson vea el cambio: `npm run previa -- <episodio> <escena> <desde> <hasta>`, con los segundos de la página;
   sale en baja (960 × 540) y solo ese tramo, en menos de un minuto (`out/previa-…mp4`), y se le manda por el chat. Nada
   en HD para una previa (Gerson, 2026-12-07).
5. Responde en la misma nota con `update`: `est: "hecha"`, `resp` (qué cambió y por qué, en dos o tres
   frases claras), `skill` (el skill que usó), `commit` (el hash corto) y `respondida`
   (`AAAA-MM-DD HH:MM`).

Solo Gerson pasa una nota a `verif`, o la reabre (`reabierta: true`). Una regla con
`decision: "aprobada"` la escribe Claude en `historia/.claude/skills/producir-episodio/lecciones.md` o en
`historia/CLAUDE.md`, con la fecha y el número de la nota. Después la marca con `est: "hecha"` y `resp`.

## Archivar

La base de datos guarda hasta 25 000 notas, pero el historial también debe quedar en git. Cada cierto tiempo, o
cuando la bandeja crece, Claude vuelca las notas con `db_query` (`as_file: true`) y corre
`node revision/archivar.mjs <volcado>`. Eso escribe `videos/<episodio>/revision.json`. Las notas
verificadas y ya archivadas se pueden borrar de la base de datos.

## Límites conocidos

- **Dictado.** Funciona en Chrome y Edge, y en la app de escritorio de Claude. No funciona en Safari,
  el iPhone, el iPad ni las apps móviles de Claude. Ahí se usa el micrófono del teclado, que escribe en
  el mismo cuadro.
- **Audio.** No se pueden grabar notas de audio: la página no tiene acceso al micrófono. Tampoco se
  publica la voz del episodio, porque Claude no sube archivos que no puede revisar.
- **Concurrencia.** Si dos personas cambian la misma nota al mismo tiempo, gana el último cambio.
