---
name: canal-historia
description: Cómo trabajar en el canal de historia del altiplano (historia/) — escenas, episodios, muestras del laboratorio, renders, revisión visual y roadmap. Úsalo antes de escribir o cambiar una escena, una muestra o un render, y antes de dar algo por terminado. Reúne el orden de autoridad, las trampas ya encontradas, el procedimiento de una muestra, la verificación y cómo informar.
---

# Canal de historia del altiplano: cómo trabajar

> **Fuera del repositorio** (instalado en la Personalización de claude.ai): los archivos que se citan
> (`historia/CLAUDE.md`, `DIRECCION_DE_VIDEO.md`, los scripts del laboratorio) no están a mano. Vale lo
> que dicen este archivo, `criterios.md`, `procedimiento.md`, `movimiento.md` y `trampas.md`; para lo
> demás, pedirle a Gerson el archivo o decir qué falta en vez de suponerlo.

Versión 1 (2026-11-05). La versión 0 (2026-11-03) salió de la tanda 1; la 1 suma lo aprendido en la
muestra 06: referencias antes de diseñar, pase de imagen, sonido en el beat principal y la
coreografía de [`movimiento.md`](movimiento.md). El estilo del canal **no
está aquí**: está en los documentos del director que lista [`criterios.md`](criterios.md). Este
skill es el oficio técnico; aquellos dicen qué buscamos.

## 1. Quién manda

1. Lo que pide el usuario en la conversación. Si rompe una regla del canal, se avisa cuál.
2. Lo que dijo el director: las notas de revisión del video (`videos/NNN-slug/revision_*.md`) para
   ese video; `historia/DIRECCION_DE_VIDEO.md` (la guía, «en palabras del director»);
   `historia/CLAUDE.md` (las reglas del canal).
3. El criterio de dirección: skill `direccion-historia` (`.claude/skills/direccion-historia/`). Es
   anterior a la guía: donde choquen, gana la guía hasta que Gerson decida (lista en
   [`criterios.md`](criterios.md)).
4. Este skill (el oficio técnico).
5. Los skills oficiales de Remotion (`remotion-*`). Sus choques con el canal: `historia/CLAUDE.md` §15.

No se copian aquí las reglas de esos documentos: se leen allá, antes de trabajar.

## 2. Antes de escribir código

- Leer lo que toca la tarea en `historia/CLAUDE.md` (§4 movimiento, §5 composición, §8 enseñar, §11
  código), en `DIRECCION_DE_VIDEO.md` y en `direccion-historia`; para un video, sus notas de revisión.
  Para un dato histórico, §1.1·2: fuente o `[VERIFICAR]`, nunca inventar.
- Si hay guion o texto en pantalla: el pase de la lista negra de `direccion-historia` §2.7 y §7.
- Buscar si una pieza del catálogo ya lo resuelve (`src/components/`, `src/escenas/`, carpeta
  «catalogo» del Studio).
- Una prueba de herramienta va en `laboratorio/`, nunca dentro de un episodio.
- Decidir los beats y el peso de cada movimiento **antes** de animar: qué entra, cuándo, con qué peso
  (`solemne`, `pesado`, `natural`, `ligero`, `tenso`) y por qué.
- Si en un beat se mueven varias cosas: papeles (protagonista, apoyo, decoración, quieto), relación
  entre cada par y línea de tiempo antes del código. Ver [`movimiento.md`](movimiento.md) (adaptado de
  los skills de Emil Kowalski, con lo que choca con el canal).

## 3. Trampas conocidas

Cada una costó una vuelta en el laboratorio. Detalle, síntoma y arreglo en [`trampas.md`](trampas.md).

- Manim redondea los cuadros de cada animación: los beats van en cuadros.
- Remotion no espera las imágenes de fondo CSS: `<Img>` o `PrecargaTexturas`.
- `ThreeCanvas` solo redibuja al cambiar el cuadro: lo que llega tarde (texturas) no se ve.
- No mutar geometría compartida leyendo valores ya mutados (se acumula entre cuadros).
- `--scale` no achica WebGL (R3F) ni p5: la previa barata es un tramo (`--frames`) o el Studio.
- El primer render en una máquina baja Chrome Headless Shell: no medir ese tiempo como «frío».
- `world-atlas` no tiene lagos: no nombrar en pantalla lo que el mapa no muestra.
- Pixi o WebGL sin GPU: un solo proceso GPU atiende a todas las pestañas; más hilos no ayudan.
- Medir una muestra como referencia ya no pisa su registro (`medir.py` guarda aparte).
- Registros anteriores al 2026-11-05: su `segundos_cpu` no contaba a Chrome.

## 4. Procedimiento de una muestra o escena nueva

Pasos y comandos en [`procedimiento.md`](procedimiento.md). En corto:

0. Referencias antes de diseñar: pedírselas a Gerson o proponerle dos o tres; anotar qué se toma.
1. Código con beats en cuadros, pesos del canal y azar con semilla. Sonido al menos en el beat
   principal (`Sfx`).
2. `npm run typecheck` y `npm run reglas`.
3. Previa barata; mirar la hoja de contactos **y** cuadros a tamaño real en los tramos de movimiento.
   Antes de mostrar: el **pase de imagen** (profundidad, luz, encuadre, ritmo, algo que se sienta).
   Técnicamente correcto no alcanza: así salió plana la primera 06.
4. Corregir y repetir. Guardar «antes» de cada defecto corregido (recorte o cuadros), en `resultados/`.
5. Final medida (`scripts/medir.py` vía `remotion.sh` o `manim.sh`), `scripts/revisar.py`.
6. Informe: qué demuestra, qué salió mal, qué costó, para qué escenas sirve.
7. Roadmap: actualizar `roadmap/roadmap.json` y correr `node roadmap/generar.mjs`.

## 5. Verificar antes de decir «listo»

- Duración y formato contados con ffprobe, no supuestos.
- El revisor automático no ve todo: solapes, textos equivocados, contenido incorrecto y cambios de
  color con el mismo brillo los ve una persona. Mirar los recortes.
- **Composición en pantalla** (Gerson, 2026-12-05): antes de dar una escena de episodio por buena, correr la rutina de
  `videos/COMPOSICION_PANTALLA.md` §6: esquema declarado (A, B o C), cuadros con `scripts/rejilla_cuadros.py`, hoja de contactos y
  `scripts/composicion_comprueba.py` (avisos). Tope de 2 rótulos nuevos, 4 piezas con texto encendidas y 6 visibles; alineación a
  tercios, centro y márgenes con ±10 %.
- Si algo era intermitente, varios renders limpios no lo descartan: decirlo así.
- Si una afirmación anterior resultó inexacta, corregirla en el informe y en la conversación (pasó
  con el «roce» de las monedas, que era un solape de 39 px).

## 6. Cómo informar

- Etiquetar: **medido** (instrumento con registro), **observado** (lo vio el agente),
  **inferido** (deducido) y **desconocido** (no medido). No estimar lo desconocido.
- Tiempos de escenas distintas no son un ranking de herramientas.
- Nombrar la máquina donde se midió. Nada se traslada a otra máquina.
- Tokens y costo solo de registros reales de la sesión; costo API con tarifa y fórmula.
- Separar «render técnico correcto», «revisión visual del agente» y «aprobado por Gerson».

## 7. Git y roadmap

- Commits en español, revisables, uno por idea.
- Conflicto en `ROADMAP.md`: resolver `roadmap.json` conservando las dos ramas, regenerar y comprobar.
- Antes de fusionar: traer `main`, correr typecheck, reglas y validar sobre el resultado, esperar la CI.
- No fusionar ni empezar una tanda nueva sin pedido explícito.
