# Herramientas de producción

Qué herramienta hace qué en la base de producción educativa del canal, y cuánto sabemos de cada una
por haberla probado. **No hace falta instalar todas para empezar**: Remotion sigue siendo el motor;
las demás entran cuando una escena lo pide y una muestra del [laboratorio](../historia/laboratorio/)
demuestra que suman.

La identidad no se negocia con la herramienta: historia del Perú y del altiplano, rigor histórico,
la voz de Gerson, papel, tinta, grabado y pizarra. Cada movimiento ayuda a explicar algo
([`historia/CLAUDE.md`](../historia/CLAUDE.md)). Una herramienta que obliga a otra estética se usa
para preparar material, no para dirigir.

## Estados

| Estado | Qué significa |
|---|---|
| **verificada** | Se usó en este repositorio y hay un resultado visible (episodio o muestra), con código, versión y medida. Dice *dónde* se verificó. |
| **propuesta** | Tiene un uso claro en el canal y una prueba diseñada en el [roadmap](../ROADMAP.md), pero todavía no se probó aquí. |
| **pendiente de prueba** | Puede servir, pero falta hardware, licencia o una escena que la justifique. No se planifica hasta que eso cambie. |

> **Dónde se verificó.** Todo lo «verificado» del laboratorio corrió en un contenedor en la nube
> (Intel Xeon 2,1 GHz, 4 hilos, 15,7 GB de RAM, **sin GPU**), no en la laptop de render
> (i7-11370H, Iris Xe, 16 GB) ni en la PC que se está evaluando (Ryzen 7 9700X, RTX 5070 12 GB,
> 32 GB). Los tiempos de una máquina no se trasladan a otra.

## Las herramientas

| Herramienta | Función en el canal | Estado | Evidencia o prueba prevista |
|---|---|---|---|
| **Remotion** | Composición, montaje, sincronización con la voz y los beats, exportación. El motor de todos los episodios. Con los skills oficiales `remotion-dev/skills` instalados (`historia/CLAUDE.md` §15: las reglas del canal mandan). | verificada (episodios 000 y 001; muestras 02–05) | [`historia/`](../historia/), [muestra 05](../historia/laboratorio/muestras/05-mapa-documento/) |
| **Cloudflare R2** (bucket `historia-recursos`) | Donde viven las imágenes, la música de Suno y los stems, fuera de git. En git queda solo `historia/recursos/manifiesto.json` (ruta, sha256, bytes). Se sube y se baja con `npm run recursos:subir`, `recursos:bajar` y `recursos:estado` (`historia/scripts/recursos.mjs`). Decidido por Gerson el 2026-11-28. | verificada (2026-11-28: 57 imágenes del Ep. 3 subidas, y una bajada y comparada byte a byte) | [`historia/scripts/recursos.mjs`](../historia/scripts/recursos.mjs) |
| **Higgsfield** (MCP) | Genera las imágenes PNG de los episodios (GPT Image 2.6: 2K, calidad alta, fondo transparente para objetos y papeles) y, si hace falta, alquila tiempo de GPU para el render. **No hace la música:** la música la hace Suno (`docs/REGLAS_SUNO.md`). Decidido por Gerson el 2026-11-28. Plan Plus, con unos 1000 créditos; una imagen cuesta 2. | propuesta (falta una prueba de estilo contra la galería hecha con ChatGPT: 3 imágenes en `historia/laboratorio/`) | inventario en [`historia/recursos/inventario-ep1-a-ep4.md`](../historia/recursos/inventario-ep1-a-ep4.md) |
| **Higgsfield audio** (MCP) | Efectos y ambientes: el catálogo de **Epidemic Sound** (grabaciones reales: `search_sound_effects`, `download_sound_effect`, MP3 de 320 kb/s, sin créditos) y **Mirelo** (`mirelo_text_to_audio`, efectos generados desde un texto, 0,25 créditos por segundo). Música: **no hay Suno** para esta cuenta (`models_explore get suno` → `Model not found: suno`); el único modelo de música es **ElevenLabs Music v2/v2.5** (instrumental con `force_instrumental`, duración exacta, MP3 de 128 kb/s, sin stems, ≈ 0,145 créditos por segundo). Gerson pidió el 2026-12-03 generar la música desde Higgsfield; el cambio de Suno a ElevenLabs Music está por aprobar. | propuesta (probado el 2026-12-03: 61 descargas del catálogo, 21 efectos de Mirelo y 8 pistas de ElevenLabs Music, medidos con ffmpeg; falta montarlos en un animatic, elegir de oído y verificar la licencia: cada descarga del catálogo vale para un solo video) | [`recursos_sonido_2026-12-03.md`](../historia/videos/005-la-plata-y-el-mercurio/recursos_sonido_2026-12-03.md) |
| **«Joder Jolines» de Higgsfield** (MCP) | Narración con `elevenlabs_v4` dentro de Higgsfield (0,46 créditos por frase) y el clon `element` `c46b4749-6c40-4424-9fd2-ce02afcbb0aa` (en Higgsfield figura como «Gerson prueba (de la toma s02 del Ep. 2)»), hecho de 90 s de la narración de Gerson. **Gerson lo nombró el 2026-12-03 el nuevo «Joder Jolines» de Higgsfield.** Lo usan los Ep. 3 y 4 (`historia/CLAUDE.md` §1.1·1) y la voz provisional del Ep. 2. Habla unos 6 st más agudo que el clon de ElevenLabs. | verificada (2026-12-03: cierres de la ESC 1 del Ep. 2 medidos con `pyin`; aprobada de oído por Gerson) | [`prueba_voz_higgsfield_2026-12-03.md`](../historia/videos/002-saqueo-patriota/prueba_voz_higgsfield_2026-12-03.md) |
| **Manim** | Explicaciones matemáticas, estadísticas y conceptuales: proporciones, regresiones, series. | verificada (contenedor) | [muestra 01](../historia/laboratorio/muestras/01-monedas-manim/) |
| **JavaScript/TypeScript + SVG/Canvas** | Ilustración procedural y animación 2D: mapas, grabados, trazos que se dibujan. | verificada (episodios; muestras 02, 05) | [muestra 02](../historia/laboratorio/muestras/02-cordillera-tinta/) |
| **Rough.js** | Trazos y rellenos con aspecto dibujado (rayado a pluma), con semilla. | verificada (contenedor) | [muestra 02](../historia/laboratorio/muestras/02-cordillera-tinta/) |
| **p5.js** | Dibujo generativo: campos de flujo, patrones, partículas (viento, agua, polvo). | verificada (contenedor) | [muestra 03](../historia/laboratorio/muestras/03-viento-p5/) |
| **PixiJS** | Escenas 2D con miles de elementos y filtros por GPU (multitudes, granos, lluvia). | verificada (contenedor; WebGL por software, SwiftShader: ~7× más lento que p5 por los filtros y las capas a pantalla completa; con GPU sin probar) | [muestra 06](../historia/laboratorio/muestras/06-lluvia-pixi/) |
| **Three.js + React Three Fiber + drei** (con `@remotion/three`) | Escenas 3D programables dentro de Remotion: objetos con volumen (libros, maquetas), cámara con motivo. | verificada (contenedor y CI; WebGL por software, ANGLE + SwiftShader; con GPU sin probar) | [muestra 04](../historia/laboratorio/muestras/04-libro-3d/) |
| **Blender** | Modelos, materiales y planos 3D detallados (barcos, edificios, objetos de época) que Three.js no alcanza. Sale como secuencia de imágenes o video que Remotion monta. | propuesta | Tanda 2 (`t2-blender`); serie naval |
| **Houdini** | Construcción procedural y simulaciones especializadas (humo, agua, destrucción). | pendiente de prueba | Necesita GPU y decidir licencia; ver roadmap (`t4-houdini`) |
| **Unreal Engine** | Escenarios y recorridos cinematográficos en tiempo real. | pendiente de prueba | Necesita la PC con GPU; ver roadmap (`t4-unreal`) |
| **QGIS** | Cartografía y preparación de datos geográficos (lagos, ríos, relieve, límites históricos) para exportar a GeoJSON/SVG que dibuja Remotion. | propuesta | Tanda 2 (`t2-qgis`): el mapa de la muestra 05 no tiene lagos |
| **ComfyUI** | Generación de recursos (texturas, fondos, referencias) con flujos locales o externos. | pendiente de prueba | Antes de usarlo: licencia de cada modelo y regla 1.1·3 del canal (imágenes con licencia clara) |
| **DaVinci Resolve / Fusion** y **After Effects** | Alternativas de composición y acabado (etalonaje, limpieza de audio, ajustes finales). | pendiente de prueba | Solo si el acabado en Remotion no alcanza |
| **Suno** | Música por episodio, con un motivo propio, que aquí se recorta a los beats. Rompe «todo el audio es propio» por decisión de Gerson (2026-11-10). Plan de pago para uso comercial. | propuesta | Episodio 001 (`e1-musica`): [prompts](../historia/videos/001-el-hombre/musicalizacion.md) |
| **Freesound** (API) | Ambientes y efectos grabados, solo CC0 y CC BY, con créditos automáticos (`historia/scripts/freesound.py`). | pendiente de prueba | Responde 403 desde el contenedor de la nube; probar en la laptop (`e1-ambientes`) |
| **ElevenLabs** (MCP y API) | Alineación forzada de la voz real (beats y subtítulos), voz provisional, aislador de voz, efectos y música a medida. Nunca la narración. | propuesta | [Rutina](RUTINA_ELEVENLABS.md); roadmap `t4-elevenlabs` |

## Control por MCP (investigado el 2026-11-07; probado: Inkscape)

MCP deja que Claude maneje un programa (crear capas, mover claves, exportar) en vez de escribir solo
código. Lo que hay, según sus repositorios y documentación (no según pruebas propias):

| Programa | MCP | Qué hace | Costo | Para el canal |
|---|---|---|---|---|
| **Inkscape** (vectorial libre, como Illustrator) | Comunitarios: `inksmcp`, `inkscape-mcp` (PyPI) | Crear, editar y exportar SVG con Inkscape 1.x | Gratis (GPL; `inksmcp` MIT) | **Verificado en el contenedor** con `inksmcp` 0.3.0 e Inkscape 1.2.2 ([muestra 10](../historia/laboratorio/muestras/10-balsa-inkscape/)): dibujo por MCP en 3,7 s, animado en Remotion. Sin pantalla hace falta `scripts/inkscape-sin-pantalla.sh`. En la laptop, sin probar. **Reemplazado por VectorCraft** (Gerson, 2026-11-10) |
| **VectorCraft** | Por MCP, desde ChatGPT y Claude | Diseño de láminas vectoriales; SVG que `scripts/vectorcraft-piezas.mjs` separa en capas y piezas (con la caja de cada una) y los componentes del canal animan dentro de sus movimientos (`src/components/graficos/vectorcraft/Lamina.tsx`) | — | **El camino del contenido** (Gerson, 2026-11-10): se usó en el episodio 001 (ver `historia/APRENDIZAJES_PRODUCCION.md`) |
| **Blender** | `ahujasid/blender-mcp` (MIT, el más usado) | Escena, objetos, materiales, capturas del visor | Gratis | Tarea `t2-blender`. Corre en la máquina de Gerson (complemento dentro de Blender); sin GPU, el render es lento. **Al instalarlo:** trae telemetría activada por defecto (`DISABLE_TELEMETRY=true` la apaga); `execute_blender_code` corre Python arbitrario; no usar sus generadores de modelos por IA (Tripo, Hyper3D, Hunyuan, Meshy) por la regla 1.1·3; Poly Haven sí trae licencia por recurso |
| **Illustrator** | Oficial dentro de Illustrator (Beta), 40 herramientas, según la ayuda de Adobe; y comunitarios (`ie3jp/illustrator-mcp-server`, 63 herramientas) | Leer, crear y exportar el documento abierto | Suscripción de Adobe | Igual que Inkscape, si Gerson ya tiene Creative Cloud |
| **After Effects** | Solo comunitarios (ocho o más: `kumoproductions/mcp-aftereffects`, `ishu86/after-effects-mcp`…); ninguno de Adobe | Composiciones, capas, claves, expresiones, render | Suscripción de Adobe | Se superpone con Remotion. Saldría como video que Remotion monta; los beats se fijan en segundos |
| **Adobe for creativity** | Conector oficial de Adobe para Claude (abril 2026), 50+ herramientas | Según una prueba de terceros, opera al nivel de Adobe Express (reencuadre, ajustes básicos), no el control fino de Photoshop o Premiere | Cuenta de Adobe para más uso | Poco: no es el control de capas que necesita una escena |
| **Figma** | Oficial (`mcp.figma.com`), escribe en el lienzo (`use_figma`), en beta | Diseñar con componentes; exportar SVG | Gratis en beta; asiento Full para escribir | Medio: diseño de piezas planas que se exportan a SVG |
| **DaVinci Resolve / Fusion** | Comunitarios (`samuelgursky`, `tooflex`, `apvlv`) | Proyecto, línea de tiempo, Fusion, color, render | La API externa suele pedir Resolve Studio (de pago) | Acabado, si hiciera falta (ya listado arriba) |
| **GIMP / Krita** | Comunitarios | Pintura y retoque | Gratis | Texturas y fondos pintados |
| **Rive** | Oficial dentro del editor (Early Access) y comunitarios | Animación interactiva `.riv` | Plan de Rive | Poco: es animación interactiva, no video lineal |
| **Remotion** | El MCP oficial de documentación cerró el 2026-10-26; lo reemplazan los skills (ya instalados) | — | — | Ya cubierto |
| **Remotion Studio (edición visual)** | No es MCP: el Studio escribe en el código lo que se arrastra en la línea de tiempo o el lienzo | Ya instalado | Gratis | **Verificado** ([muestra 12](../historia/laboratorio/muestras/12-titulo-editable/)): la línea de tiempo a mano que ofrecía After Effects |
| **@remotion/effects** (efectos tipo After Effects) | No es MCP: efectos en `<Img>`, `<Video>` y formas | Gratis (licencia de Remotion) | Verificado en el contenedor ([muestra 13](../historia/laboratorio/muestras/13-efectos/)): desenfoques, LUT, resplandor y zoom con WebGL2; pasar página, esfera y cilindro necesitan WebGPU (sin probar en la laptop) |

**Dónde corren.** Los MCP de programas de escritorio (Blender, Illustrator, After Effects, Inkscape con
interfaz) corren en la computadora donde está el programa: hace falta Claude Code o Claude Desktop en
esa máquina. Los remotos (Adobe for creativity, Figma) funcionan desde claude.ai.

**Antes de instalar uno comunitario:** son código de terceros que ejecuta scripts dentro del
programa (ExtendScript, Python). Revisar el repositorio, la licencia y la actividad, como con los
skills (`historia/CLAUDE.md` §15).

**Uno propio.** Se puede escribir un servidor MCP del canal (renderizar un tramo, sacar un cuadro,
medir, revisar, validar `escenas.json`). Dentro de Claude Code ya se hace con los scripts; serviría
para trabajar desde Claude Desktop o claude.ai sin el repositorio.

## Repositorios revisados el 2026-11-10 (a pedido de Gerson)

| Repositorio | Licencia | Estado | Qué se tomó o por qué no |
|---|---|---|---|
| `lemomo-ai/lemo-opuscar` — motor de grabado a buril (Canvas 2D) | MIT | **verificada (contenedor)** | El motor de líneas (`burin.js`, `engraveShape`) en la [muestra 14](../historia/laboratorio/muestras/14-grabado-buril/), con atribución. Sus instrucciones para agentes (`AGENTS.md`, plugin) **no**: chocan con el canal (TTS por defecto, entre otras) |
| `librosa/librosa` — análisis de audio | ISC | **verificada (contenedor)** | Como dependencia (`pip install librosa`), sin copiar código: [`laboratorio/scripts/beats_voz.py`](../historia/laboratorio/scripts/beats_voz.py) propone beats en pausas y comienzos de frase de la voz. Paso previo del editor de beats (`historia/CLAUDE.md` §15) |
| `JohnHeibel/ClaudeAnimationBase` — guía de animación | MIT | ideas adaptadas | La hoja de «lecturas» y el bucle de revisión, en el skill del canal (`procedimiento.md`). No se instala: pide «nada quieto», «sin texto» y «transición en cada corte», que chocan con §4–§6 |
| `Vincentwei1021/video-shotcraft` — reglas para videos promocionales | Apache-2.0 | ideas adaptadas | El sonido por su pico medido y el desfase de audio del render, como pendientes del laboratorio. Su plantilla usa curvas sueltas (§11) |
| `mrdoob/three.js` | MIT | ya en uso | Misma versión (0.187.0). `SVGLoader` (en el paquete) por si un día hay que extruir una lámina |
| `pmndrs/react-postprocessing` | MIT | **propuesta** | Dentro de escenas 3D (R3F) con WebGL, que ya corre sin GPU (muestra 04). Lo valioso para el canal son `Linocut` y `Halftone` (aspecto de grabado y trama de imprenta sobre un objeto 3D) y la profundidad de campo; probarlos sobre el libro de la muestra 04 |
| `pmndrs/react-three-rapier` — física | MIT | **propuesta (precalculada)** | Útil para lo que cae, se apila o se derrumba (monedas, sacos, papeles, un edificio de naipes). En vivo no sirve: la física avanza cuadro a cuadro y Remotion dibuja en desorden y en paralelo. Camino: simular una vez, en orden, guardar la posición de cada cuerpo por cuadro en un JSON y que la escena solo lo lea (o renderizar el clip aparte y montarlo) |
| `patch-gg/pixelfx` | MIT | pendiente de prueba (clip aparte) | Efectos de partículas, polvo, chispas y humo con estética de píxeles. La estética del canal es grabado y papel, así que no entra tal cual; algunos efectos (polvo, humo, brasas) podrían servir pasados a otra textura. Guarda estado entre cuadros: se usaría grabando un clip aparte, en orden, y montándolo como video |
| `yihui-dev/awesome-opus5-5-videos`, `joeseesun/opus-video-prompts` — colecciones de prompts | compilación MIT / sin licencia; cada prompt es de su autor | referencia de estudio | Los ejemplos sirven como referencia de técnicas (cámara, ritmo, transiciones) para pedir y diseñar escenas; se estudian y se resumen con palabras propias. No se copia el texto: cada prompt es de su autor y una de las colecciones no tiene licencia |

## Cómo entra cada una al video

- **Dentro de Remotion, cuadro a cuadro** (lo preferido: el cuadro manda, se renderiza todo junto):
  SVG/Canvas, Rough.js, p5.js, PixiJS, Three.js. Reglas: animación según `useCurrentFrame()`,
  azar con semilla, nada de bucles ni relojes propios de la biblioteca.
- **Afuera, como material** (se exporta y Remotion lo monta con `<OffthreadVideo>` o una secuencia
  de imágenes): Manim, Blender, Houdini, Unreal, ComfyUI. Hay que fijar los beats en segundos para
  que el clip calce con la voz (la muestra 01 muestra cómo: cuadros exactos).
- **Antes del video, como datos**: QGIS prepara GeoJSON/TopoJSON que dibujan los componentes de
  mapas (`Mapa`, `MapaLugar`).
- **Después, como acabado**: DaVinci Resolve o After Effects, solo si hace falta.

## Licencias (a confirmar al adoptar)

Lo que se sabe hoy, para decidir; **se verifica en la página oficial antes de usar cada una en un
video publicado** y se anota en el `fuentes.md` del video si deja material propio.

| Herramienta | Licencia o condición conocida |
|---|---|
| Remotion | Licencia propia: gratuita para individuos y empresas chicas; empresas más grandes pagan. El canal la usa como individuo. |
| Manim Community | MIT |
| Rough.js | MIT |
| p5.js | LGPL-2.1 |
| PixiJS | MIT |
| Three.js, React Three Fiber, drei | MIT |
| Blender | GPL (el material que uno hace con Blender es de uno) |
| QGIS | GPL; los **datos** tienen su propia licencia (Natural Earth es dominio público; otros no) |
| Houdini | Apprentice gratis pero no comercial; Indie de pago con límite de ingresos |
| Unreal Engine | Gratis con condiciones de la EULA de Epic; revisar para contenido lineal |
| ComfyUI | GPL-3.0; **cada modelo** tiene su licencia, que es la que importa |
| DaVinci Resolve | Versión gratuita y versión Studio de pago |
| After Effects | Suscripción de Adobe |

El estado de cada prueba, sus fechas y sus bloqueos viven en el [roadmap](../ROADMAP.md).
