# Roadmap del laboratorio y la base de producción

<!-- GENERADO por roadmap/generar.mjs a partir de roadmap/roadmap.json. No editar a mano: editar el JSON y regenerar. -->

Actualizado: **2026-12-17**. Fuente única: [`roadmap/roadmap.json`](roadmap/roadmap.json). Para cambiar algo, se edita el JSON y se corre `node roadmap/generar.mjs` (la CI comprueba que este archivo coincida).

- Fechas `prevista` con origen «propuesta» las propuso el agente y esperan que Gerson las confirme; no son compromisos.
- Tiempo humano y tokens: null = desconocido (no medido). No se estiman.
- Render: segundos de pared medidos por laboratorio/scripts/medir.py, con la máquina donde corrió.
- Ninguna fecha prevista está aprobada todavía: todas tienen origen «propuesta».
- Consumo del agente (tokens, llamadas, costo API equivalente): solo existe por sesión; ver historia/laboratorio/INFORME_TECNICO.md §5 y §8.2.

## Resumen

✅ hecho: **126** · 🔄 en curso: **19** · ⏳ pendiente: **8** · 💡 propuesto: **11** · ⛔ bloqueado: **6** · ✖️ descartado: **1**

**Bloqueos y condiciones abiertas**

- `t2-blender` 08 Blender: un objeto de época con material de grabado, montado en Remotion: Sin GPU en el contenedor: Cycles por CPU será lento; Eevee necesita GPU. Medir en la laptop o esperar la PC objetivo.
- `t4-houdini-prueba` Houdini: prueba de pyro o agua al tamaño de un plano: Necesita GPU (PC objetivo) y decidir licencia (Apprentice no es comercial).
- `t4-unreal-prueba` Unreal Engine: render de un recorrido de 5 s: Necesita la PC con GPU; revisar la EULA para contenido lineal.
- `t4-comfyui` ComfyUI: texturas o fondos con licencia clara: Definir qué modelos tienen licencia compatible con la regla 1.1·3 del canal.
- `f5-laptop` Repetir la tanda 1 en la laptop de render: Lo corre Gerson en su máquina (el agente no tiene acceso a ella).
- `f5-pc` Repetir la tanda 1 en la PC objetivo: La PC objetivo no está disponible.
- `e1-musica` Musicalización con Suno (motivo de Quiroz, ocho pistas): Música de Suno integrada de s00 a s06 (2026-11-10); s07 conserva el tema sintetizado. Falta la escucha de Gerson y los enlaces de Suno en fuentes.md.
- `e2-recursos-escena01` Recursos vectoriales de la escena 1 «Las islas y el país» (objetos SVG para personajes PNG): Dibujos entregados y revisados por el agente; falta la revisión de Gerson, generar los PNG de ChatGPT e integrar en Remotion.
- `e2-recursos-escena02` Recursos vectoriales de la escena 2 «El recorrido de un reclamo» (pizarra, tiza, vale y documentos): Dibujos entregados y revisados por el agente; falta la revisión de Gerson, generar los PNG de ChatGPT e integrar en Remotion.
- `e2-recursos-escena03` Recursos vectoriales de la escena 3 «El expediente de Novoa» (despacho, folios del caso, rótulos y conectores): Dibujos entregados y revisados por el agente; falta la revisión de Gerson (retratos o figuras para Echenique y Torrico; frase del storyboard sobre Torrico), generar los PNG de ChatGPT e integrar en Remotion.
- `e2-guion-locucion` Guion del 0·3 escrito como locución completa, con el criterio del Escribidor Escribano: Tres actas del Escribano aplicadas (la última: 0 altas, 12 medias corregidas); falta el lector en frío y el visto bueno de Gerson, y resolver los [VERIFICAR].
- `e2-storyboard-adaptado` Storyboard del 0·3 rehecho sobre la voz real (versión 2), revisado con dirección y estructura visual: Propuesta del agente: falta la revisión de Gerson, el animatic de la escena 3 para comparar versiones A/B/C, y dibujar las piezas que el storyboard marca como faltantes (pila de vales, línea de 1852, página con huecos, flecha de adelantos, ficha de la abolición, bono y mancha del lavado, barcos en el horizonte).
- `e2-narracion` Narración del 0·3 con ElevenLabs (Joder Jolines, eleven_v4), con emoción por frase y tiempos reales: Falta que Gerson la escuche (pronunciación de nombres, emoción, ritmo) antes de cuadrar los beats.
- `e2-arco-guiones` Guiones del Prólogo (puente) y de los episodios 1 a 4, escritos con escribidor-escribano y diseno-y-animacion y revisados por el Escribano: Espera las decisiones de Gerson: recortes propuestos por el Escribano en cada episodio (el Ep. 3 tiene fe; los Ep. 1, 2 y 4 la tienen al aplicar los recortes) y las frases que son inferencia nuestra. Después: adaptar narracion_construir.py y storyboard a los guiones v2 y regenerar la voz.
- `serie-biblioteca-referencias-r2-20261204` Biblioteca R2 completa para la nueva tanda de recursos: La descarga íntegra requiere una conexión de nube con acceso de lectura a historia-recursos.
- `f0-flujo-largos` Flujo de trabajo de los videos largos (desde el Ep. 3), diseñado por la mesa de skills, y buzón entre cuentas: Esperando la aprobación de Gerson (FLUJO_LARGOS.md §11), incluido el pedido permanente del render de revisión por acto (§11, punto 3; historia/CLAUDE.md §14)
- `f0-compendio-figuras` Gráficos, mapas e imágenes del Compendio (tomos 2 a 5) extraídos del PDF: Tomos 3 a 5: las 95 figuras ya están recortadas del PDF (23, 6 y 66; 7,4 MB) y guardadas en la carpeta compartida del proyecto, pero R2 no responde desde la sesión que las hizo y falta decidir si se suben a R2 o al repositorio. Tomo 2: falta su PDF.
- `sh-construir` Construir, renderizar y auditar los 9 shorts: Revisión de Gerson (silencio en sh04–sh09, rojo de sh09, etc.)
- `sh-ep1` Rehacer los shorts del Ep. 1 (1–2 min): dirección con la mesa de skills, guiones, un short de muestra: Revisión de Karma del animatic V4e de sh03 (voz aprobada; párrafo del virrey y pistas de Suno sh03-dos-cuentas y sh03-sillon-vacio montadas, sin escuchar)
- `sh03-partido` Partir sh03 (Ep. 1, el conde de Cañete) en dos shorts que se sostengan solos y armar los videos: Revisión de Karma de la ronda 5 de la parte 2 y sus indicaciones para la parte 1

## Vista temporal

Barras completas: fechas reales. Barras de lo pendiente: fechas previstas (las «propuestas» esperan confirmación). Las tareas sin fecha se listan debajo.

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %d %b
  todayMarker off
  section Fase 0 · Base de producción
  Documentar herramientas y su estado :done, f0herramientas, 2026-11-03, 1d
  Roadmap con fuente única y vista Gantt :done, f0roadmap, 2026-11-03, 1d
  Laboratorio entrada propia, medición y revisión :done, f0laboratorio, 2026-11-03, 1d
  CI que renderiza las muestras y publica los MP4 :done, t1ci, 2026-11-03, 1d
  Skills oficiales de Remotion instalados y revisados :done, f0skillremotion, 2026-11-03, 1d
  Reglas del canal comprobadas en el código :done, f0reglascodigo, 2026-11-03, 1d
  Texturas que Remotion no espera (Papel y otras) prevención común :done, infrapapel, 2026-11-03, 1d
  Convertir las partes 2 a 6 de Quiroz 2013 a Markdown :done, f0quirozmarkdownpartes26, 2026-11-30, 1d
  Convertir la parte 1 de Quiroz 2013 a Markdown y recotejar el Ep. 1 con ella :done, f0quirozmarkdownparte1, 2026-12-01, 1d
  Convertir el Compendio de historia económica del Perú, tomo 2 (Contreras ed. 2020) a Markdown :done, f0contreras2020tomo2markdown, 2026-12-15, 1d
  Convertir el Compendio de historia económica del Perú, tomo 3 (Contreras ed. 2020) a Markdown :done, f0contreras2020tomo3markdown, 2026-12-15, 1d
  Convertir el Compendio de historia económica del Perú, tomo 4 (Contreras ed. 2020) a Markdown :done, f0contreras2020tomo4markdown, 2026-12-15, 1d
  Convertir el Compendio de historia económica del Perú, tomo 5 (Contreras ed. 2020) a Markdown :done, f0contreras2020tomo5markdown, 2026-12-15, 1d
  Índice para navegar el Compendio (tomos 2 a 5) índice temático e índice de cada libro enlazado a las páginas :done, f0compendioindice, 2026-12-15, 1d
  Catálogo de cuadros, gráficos, mapas e imágenes del Compendio (tomos 2 a 5) :done, f0compendiocatalogo, 2026-12-15, 1d
  Cuadros del Compendio (tomos 2 a 5) rearmados como tablas, con su estado de verificación :done, f0compendiocuadros, 2026-12-15, 1d
  Cuadros del Compendio (tomos 3 a 5) cotejados y rearmados desde el PDF, y texto cotejado con el PDF :done, f0compendiocuadrospdf, 2026-12-15, 1d
  Convertir Historia del Perú contemporáneo (Contreras y Cueto 2007) a Markdown, limpiando el OCR :done, f0contrerascueto2007markdown, 2026-12-15, 1d
  Índice para navegar Historia del Perú contemporáneo (Contreras y Cueto 2007) y cruce con el Compendio :done, f0contrerascueto2007indice, 2026-12-15, 1d
  section Fase 1 · Tanda 1 de muestras (5 s)
  01 Diez monedas → 30 % (Manim) :done, t1manim, 2026-11-03, 1d
  02 Cordillera, lago y barco en tinta (SVG + Rough.js) :done, t1tinta, 2026-11-03, 1d
  03 Viento sobre el lago (p5.js) :done, t1viento, 2026-11-03, 1d
  04 Libro 3D que se abre (Three.js + R3F + drei) :done, t1libro3d, 2026-11-03, 1d
  05 Mapa y documento → explicación (Remotion, referencia) :done, t1mapa, 2026-11-03, 1d
  Correcciones de la revisión técnica monedas, rayado, libro vacío :done, t1correcciones, 2026-11-03, 1d
  Revisión de la tanda 1 por Gerson (propuesta) :active, t1revision, 2026-11-04, 3d
  section Fase 2 · Tanda 2 de muestras
  06 PixiJS muchos elementos con filtros (lluvia o multitud de puntos) :done, t2pixi, 2026-11-04, 1d
  09 Puno de noche la ciudad se enciende (primera muestra con el skill v1) :done, t2puno, 2026-11-05, 1d
  10 Inkscape por MCP balsa de totora dibujada por MCP y animada en Remotion :done, t2inkscape, 2026-11-07, 1d
  11 Título animado sin After Effects (Inkscape por MCP + Remotion) :done, t2titulo, 2026-11-07, 1d
  12 Edición visual del Studio ajustar tiempos y posiciones sin tocar código :done, t2studio, 2026-11-07, 1d
  13 Efectos tipo After Effects con @remotion/effects :done, t2efectos, 2026-11-07, 1d
  07 QGIS el altiplano con lagos y ríos, exportado a GeoJSON para MapaLugar (propuesta) :t2qgis, 2026-11-11, 4d
  08 Blender un objeto de época con material de grabado, montado en Remotion (propuesta) :t2blender, 2026-11-16, 5d
  04b Libro 3D con tinta sombreado toon y contornos (propuesta) :t2toon, 2026-11-09, 2d
  14 Grabado a buril motor de lemo-opuscar sobre una lámina de VectorCraft :done, t2grabado, 2026-11-10, 1d
  Beats propuestos desde la voz (librosa) :done, t2beatsvoz, 2026-11-10, 1d
  section Fase 3 · Referencia naval en pruebas chicas
  Naval 1 · Mar y balanceo (propuesta) :n1mar, 2026-11-23, 3d
  Naval 2 · Barco e iluminación entre niebla (propuesta) :n2barco, 2026-11-26, 6d
  Naval 3 · Fogonazo y humo de cañón (propuesta) :n3fogonazo, 2026-12-02, 3d
  section Fase 5 · Medir en las máquinas reales
  Repetir la tanda 1 en la laptop de render (propuesta) :f5laptop, 2026-11-05, 2d
  section Episodio 0·1 · El hombre que le sacó la cuenta al Perú
  Revisión del director aplicada (notas del 30-oct) :done, e1revision, 2026-10-30, 2d
  Gancho del 0·1 :done, e1gancho, 2026-10-31, 1d
  Pasada de pulido de animación :done, e1pulido, 2026-11-03, 1d
  Guion tras la revisión externa :done, e1guionexterno, 2026-11-03, 1d
  Integrar los 16 diseños aprobados de VectorCraft conservando la animación :done, e1laminas, 2026-11-10, 1d
  Narración con la voz de ElevenLabs «Joder Jolines» (una toma por escena) :done, e1voz, 2026-11-10, 1d
  Ambientes y efectos reales (Freesound o ElevenLabs) :done, e1ambientes, 2026-11-10, 1d
  Animatic del Prólogo (guion v2) sobre la voz eleven_v4 11 escenas, rótulos de §5, auditoría P1 → P2 :done, e1animaticprologov2, 2026-11-29, 1d
  Prólogo P5 el mundo ilustrado y vivo (Higgsfield por capas, profundidad, regla de tiempo, regresión en tinta, tipografía auditada) :done, e1animaticprologop5, 2026-11-29, 1d
  Ep. 1 · La plata y el mercurio voz eleven_v4 y animatic A1 con la Mesa, siguiendo LECCIONES_ANIMATIC :done, e1banimaticep1a1, 2026-11-29, 2d
  Auditoría YouTube del Prólogo (P6) y del Ep. 1 (A1) títulos y completitud :done, serieauditoriayoutubepublicados, 2026-12-01, 1d
  Prólogo y Ep. 1 lo no visual para publicar en YouTube :done, seriepublicacionprologoep1, 2026-12-01, 1d
  Prólogo P7 los dos porcentajes del gancho con su base y el agua de Braudel a tres velocidades :done, pprologop7ganchobraudel, 2026-12-01, 1d
  Ep. 1 · La plata y el mercurio revisión A2 (ficha de Quiroz, ficha del giro, re-promesa con toma nueva de s01, cola de 12 s con el tema, [VERIFICAR] de 18 a 1) :done, e1cep1revisiona2, 2026-12-01, 1d
  Ep. 1 · La plata y el mercurio animatic A3, se abre el expediente (corcho en la Mesa, salidas y vueltas, 4 actas, 47 flechas, mascotas por §16 tomas nuevas de s00, s05 y s08 respiros dentro de una toma) :done, e1dep1animatica3, 2026-12-01, 1d
  Ep. 1 · La plata y el mercurio animatic A4 sobre la línea de tiempo (dirección v2 riel arriba y de cuadro, corcho sin fin, anclas de voz comprobadas, dos bandos, ventanas de collage, 10 mascotas tomas nuevas de s00, s02, s05, s06 y s10) :done, e1eep1animatica4, 2026-12-01, 2d
  Ep. 1 · La plata y el mercurio animatic A5 con las 45 notas de Gerson al A4 (apertura en el mapa, fondos vivos, cifras hechas cantidad, mascotas con ciclo, recortes en vez de cajas, reyes con cara, cierre en negro) :done, e1fep1animatica5, 2026-12-02, 2d
  Ep. 1 · La plata y el mercurio animatic A6 con sistema de composición que hace cumplir el motor (auditoría del A5, retícula y zonas, colocación con choques, rutas de flecha, presupuesto de atención, color), empalmes sin salto y mascotas con ciclos v6 :done, e1gep1animatica6, 2026-12-03, 1d
  Auditoría de sonido del Ep. 1 (A5/A6) y del Ep. 2 (A3) Higgsfield, guion y Suno :done, serieauditoriasonidoep1ep2, 2026-12-03, 1d
  Ep. 1 la carta de Panamá (ESC 6) y la cuenta de la colonia (ESC 9), notas 15 y 16 de Gerson al A6 :done, e1hep1revisions06s09, 2026-12-03, 1d
  Ep. 1 música v2 montada por escena con las pistas de Suno :done, e1iep1musicav2, 2026-12-03, 1d
  Ep. 1 seis piezas flojas de recursos v7 regeneradas :done, e1jep1expresionesregeneradas, 2026-12-03, 1d
  Motor A7 sellos, texto y riel con memoria :done, e1kep1motora7sellostextoriel, 2026-12-03, 1d
  Motor A7, tanda 2 luz de foco en el corcho, expresiones y ciclos de figuras como datos :done, e1lep1motora7focoexpresionesciclos, 2026-12-03, 1d
  Ep. 1 v6.3 año de salida de Amat y fecha de la ejecución de Túpac Amaru, con fuentes complementarias :done, e1mep1v63amattupac, 2026-12-03, 1d
  Motor A7, tandas 3 y 4 cuenta 1776–1781, foco más visible, lentes por ángulo, mula terca, soles de hoy y referencias chicas :done, e1nep1motora7tandas34, 2026-12-03, 1d
  Ep. 1 efectos y ambientes montados por escena (sonido v2) :done, e1oep1sonidov2efectosambientes, 2026-12-03, 1d
  Ep. 1 · Apuntes de Gerson sobre los dos primeros minutos (G1–G13) :done, e1revisiongerson20261205, 2026-12-05, 1d
  Ep. 1 · Segunda y tercera ronda de apuntes de Gerson (H1–H7, I1–I9) y música continua de la serie :done, e1revisiongerson20261205hi, 2026-12-05, 1d
  section Episodio 0·3 · La deuda defraudada
  Animatic de la escena 3 del 0·3 sobre la voz real versiones A–D, auditoría E1–E6 y la F (presentación de personajes y un papel por dueño), en revisión de Gerson :done, e2animatics03, 2026-11-20, 2d
  Tres papeles distintos para la escena 3 del 0·3 (carta de Elías, oficio del gobierno, recibo de Novoa), pedidos a ChatGPT :done, e2folioss03, 2026-11-21, 1d
  Estructura escena por escena del arco de presentación (final del 0·1, 0·2, 0·3 partido en dos, ¿se puede medir?), con expedientes de fuentes y acta del Escribano :done, e2arcoestructura, 2026-11-21, 1d
  Animatic del Ep. 3 (guion v2) con el material de la galería y VectorCraft voz eleven_v4, pieza Mesa, 7 imágenes de Higgsfield :done, e2animaticep3v2, 2026-11-29, 1d
  Auditoría YouTube de los guiones del Ep. 2, Ep. 3 y Ep. 4 :done, serieauditoriayoutubeguionesep24, 2026-12-01, 1d
  Bajar de R2 los recursos gráficos (Ep. 3 y Ep. 4) :done, serierecursosr2ep3ep4, 2026-12-01, 1d
  Ep. 2 Saqueo patriota manuscrito v3 para voz y animatic (auditoría YouTube C1–C9 aplicada, pasadas de escribano, YouTube y animación, [VERIFICAR] cerrados con la bibliografía) :done, e2saqueomanuscritov3, 2026-12-01, 1d
  Ep. 2 Saqueo patriota decisiones de Gerson sobre el v3, voz de ElevenLabs (10 tomas) y animatic A1 con la Mesa :done, e2csaqueovozanimatica1, 2026-12-01, 1d
  Ep. 2 Saqueo patriota animatic A2 con el corcho como eje (guion v4), toma 0 de s09 regrabada y recursos del expediente :done, e2dsaqueoanimatica2, 2026-12-01, 1d
  Ep. 2 Saqueo patriota animatic A3 sobre la línea de tiempo (guion v5 con los recortes de la fe ocho tomas nuevas motor compartido con el Ep. 1 dos carriles, dos bandos, 17 ventanas, 10 mascotas y coda) :done, e2esaqueoanimatica3, 2026-12-02, 1d
  Dirección del expediente corcho, flechas, acta, rostros y respiros :done, seriedireccionexpediente, 2026-12-01, 1d
  Reparto del expediente personajes y relaciones de los Ep. 1 a 4, clasificados por tipo de flecha :done, serierepartoexpediente, 2026-12-01, 1d
  Diseño del expediente en el laboratorio corcho, flechas, acta, foto desde medallón, recortes y cameo del gato (muestra 18) :done, lab18expediente, 2026-12-01, 1d
  Ajustes aprobados de la muestra 18 sello SIN PENA REGISTRADA distinto de IMPUNE, corcho liso detrás de la lectura y pupilas del cuervo más chicas :done, lab18ajustes, 2026-12-01, 1d
  Rostros del expediente (Ep. 1–4) :done, expedienterostros, 2026-12-01, 1d
  Manuscritos con el expediente Ep. 1 v3, Ep. 2 v4, Ep. 3 v3, Ep. 4 v2 :done, expedientemanuscritos, 2026-12-01, 1d
  Ep. 3 · La deuda defraudada · Bloque A de guion y cotejo independiente :done, ep3bloqueaguionv4, 2026-12-03, 1d
  Ep. 3 · La deuda defraudada · Bloque B de línea de tiempo :done, ep3bloqueblineav4, 2026-12-03, 1d
  Ep. 3 · La deuda defraudada · Retratos, siluetas y ciclos del guion v4 :done, ep3bloquecimagenesv4, 2026-12-03, 1d
  Ep. 3 · La deuda defraudada · Voz de Joder Jolines y cotejo del guion v4 :done, ep3bloquedvozv4, 2026-12-03, 1d
  Ep. 3 · La deuda defraudada · Música por escena, efectos y ambientes :done, ep3bloqueesonidov4, 2026-12-03, 1d
  Las mascotas dentro del video respiro del gato en un tramo duro del Ep. 2 y el gato y el cuervo en el corcho (muestra 19) :done, lab19mascotas, 2026-12-01, 1d
  Piezas del expediente con lo que piden los manuscritos CONTINÚA, acta abierta y de dos pasos, flecha acusada, varios rótulos y ramas, hilo crudo, tallas de exageración, sorpresa en ocre y RECREACIÓN :done, lab18estadosnuevos, 2026-12-01, 1d
  Dirección v2 del expediente en el laboratorio línea de tiempo (riel en el mundo y de cuadro), corcho sin fin, anclas de voz, foco de flechas, dos bandos, cámara con profundidad, sombras con una sola luz, tres transiciones, arco de mascotas, utilería y expresión (muestra 20) :done, lab20lineadetiempo, 2026-12-01, 1d
  Fondos vivos, cifras hechas cantidad y mascotas con ciclo en el laboratorio (muestra 21) 15 variantes de 5 s con el costo de render de cada una :done, lab21fondosvivos, 2026-12-02, 2d
  Ep. 2 Saqueo patriota plan de música por escena (guion v5) según la auditoría de sonido §9 y REGLAS_SUNO :done, e2fsaqueomusicaplan, 2026-12-03, 1d
  Ep. 2 Saqueo patriota recursos v7 (expresiones por personaje, siluetas con postura y ciclos de figuras) con el método del Ep. 1 :done, e2gsaqueorecursosv7, 2026-12-03, 1d
  Ep. 2 Saqueo patriota recursos v8 (las imágenes que seguían con sustituto abogado de la Corona, Olmedo y Paredes, recorte de 1823, sombreros del consignatario) :done, e2msaqueorecursosv8, 2026-12-03, 1d
  Ep. 2 Saqueo patriota voz completa del guion v6 con «Joder Jolines» de Higgsfield (cierre A de s01 contra el salto de tono s01→s02) :done, e2hsaqueovozs01s02, 2026-12-03, 1d
  Ep. 2 Saqueo patriota vista previa del animatic A4 con la voz de Higgsfield (guion v6), menos de 50 MB :done, e2jsaqueovistahiggsfield, 2026-12-03, 2d
  Ep. 2 Saqueo patriota mapa de apertura (Londres, octubre de 1822), saltos de cuadro en los cortes, gancho y auditoría de carteles :done, e2lsaqueomapasaltoscarteles, 2026-12-04, 1d
  Ep. 2 Saqueo patriota revisión del guion v5 con el escribano, cotejo independiente contra Quiroz y rótulos del riel con [VERIFICAR] :done, e2isaqueorevisionguionv5, 2026-12-03, 1d
  Ep. 2 Saqueo patriota rigor — cerrar con Quiroz los [VERIFICAR] de linea.json, correcciones de pantalla del escribano y cotejo de las tres imágenes :done, e2lsaqueorigor, 2026-12-03, 1d
  Ep. 2 Saqueo patriota animatic al día con el motor A7 (avisos de §24, gestos y ciclos v7, sellos por clase, referencias en la esquina) :done, e2ksaqueopantallaa7, 2026-12-03, 2d
  Ep. 5 El contrato Dreyfus (tramo IV, 1860–1879) expediente y manuscrito v1 :done, e5manuscritotramoiv, 2026-12-03, 1d
  Ep. 5 · Guion v2 más gancho y las nueve decisiones de Gerson (A–I) :done, e5guionv2, 2026-12-11, 1d
  Ep. 3 auditoría de lo entregado por ChatGPT y encargo nuevo (solo recursos) :done, e3auditoriachatgpt, 2026-12-04, 1d
  Mapa de recursos de toda la serie de Quiroz :done, seriemaparecursosportramo, 2026-12-04, 1d
  Ep. 3 · Inventario de recursos y propuestas de título, gancho y miniatura :done, ep3inventariorecursosauditado, 2026-12-04, 1d
  Ep. 2 recursos v9 del cierre (ley de 1850 impresa sin texto legible y cuatro ciclos nuevos de mascotas gato en cuatro patas, gato ratero sigiloso, gato y cuervo arrastrando bolsas de dinero) :done, e2recursosv9cierre, 2026-12-04, 1d
  Ep. 2 gancho C «Las dos orillas» con la pregunta «¿Cuán endeudado…?», voz v7 (s00 y s04 regrabadas, s02 recortada), menos rótulos con los datos verificados, y cierre con la ley de 1850 y las mascotas arrastrando el dinero :done, e2ganchov7cierre, 2026-12-04, 1d
  Ep. 4 · Recursos de El lavado por escena :done, ep4listarecursoslavado, 2026-12-04, 1d
  Ep. 5 · Recursos de El contrato Dreyfus por escena :done, ep5listarecursosdreyfus, 2026-12-04, 1d
  Inventarios de los tramos V a X y del epílogo :done, serieinventariostramosvepilogo, 2026-12-04, 1d
  Eps. 4 y 5 · Primer lote de ambientes y efecto ferroviario :done, serieep45sonidoshiggsfield, 2026-12-04, 1d
  Ep. 3 · Prueba de voz ElevenLabs v4 (tomas A, B, C) :done, e3vozelevenv4prueba, 2026-12-04, 1d
  Ep. 3 · Efectos y ambiente en Higgsfield :done, e3sonidohiggsfield, 2026-12-04, 1d
  Ep. 3 · Guion v6 recorte, gancho de YouTube, seis auditorías y árbitro :done, e3guionv6, 2026-12-04, 1d
  Ep. 3 · Recursos v5 expresiones, ciclos, utilería y fondos :done, e3recursosv5, 2026-12-04, 1d
  Ep. 3 · Gallinazos transición de 8 s y animación de 15 s :done, e3gallinazos, 2026-12-04, 1d
  Ep. 3 · Música por estados con ausencias :done, e3musicav5, 2026-12-04, 1d
  Ep. 3 · Voz final de la v6 (ElevenLabs v4, toma B) :done, e3vozv6, 2026-12-04, 1d
  Serie · Skill producir-episodio (agentes en paralelo) :done, serieskillproducirepisodio, 2026-12-04, 1d
  Ep. 3 · animatic A2 arbitraje visual aplicado a las muestras A (0-120 s) y B (236-356 s) :done, e3animatica2arbitrajevisual, 2026-12-04, 1d
  Ep. 3 · Música y sonido montados sobre la voz final :done, e3sonidomontaje, 2026-12-04, 1d
  Ep. 3 · Cinco auditorías visuales del animatic A1 y árbitro :done, e3auditoriavisuala1, 2026-12-04, 1d
  Ep. 3 · Dos muestras de 2 minutos (< 40 MB) :done, e3muestras2min, 2026-12-04, 1d
  Ep. 3 · Guion v7 decisiones de Gerson sobre los pendientes del 5 de diciembre :done, e3guionv7, 2026-12-11, 1d
  Ep. 2 al nivel del Ep. 1 (NIVEL_EP1.md) riel hasta 1849, Castilla firma la ley de 1850 en la voz, gato en cuatro patas y sigiloso, tres preguntas, «se volvió deuda» y eco de la pregunta en negro, actas de 6 campos, rótulos bajo el riel, saturación y medallones :done, e2nivelep1, 2026-12-05, 1d
  Vista previa del Ep. 2 con la música v4 (720p, menos de 50 MB) :done, e2vistam4, 2026-12-05, 2d
  Ep. 2 V0 de diagnóstico con el flujo de los largos (biblia y guion v8) :done, e2v0largos, 2026-12-11, 2d
  section Shorts verticales · Prólogo, Ep. 1 y Ep. 2
  Manuscrito de 9 shorts (gancho, guion, 6 auditorías y árbitro) :done, shguion, 2026-12-11, 1d
  Motor vertical 1080×1920 (Short.tsx, 17 piezas, subtítulos palabra por palabra, constructor) :done, shmotor, 2026-12-11, 1d
  sh01 (Huancavelica 1758) como ejemplo de METODO_SHORTS animatic 9 16 con sonido, marca, placa y cartel :done, sh01metodo, 2026-12-17, 1d
```

Sin fecha (37): `f0-skill-canal` (🔄 en curso), `f0-skill-medir` (⏳ pendiente), `f0-flujo-largos` (🔄 en curso), `f0-compendio-figuras` (⛔ bloqueado), `es-blueprint` (💡 propuesto), `es-recorte` (💡 propuesto), `es-ticket` (💡 propuesto), `es-isometrico` (💡 propuesto), `es-pincel` (💡 propuesto), `es-descartados` (✖️ descartado), `t4-houdini-preparar` (⏳ pendiente), `t4-houdini-prueba` (⛔ bloqueado), `t4-unreal-preparar` (⏳ pendiente), `t4-unreal-prueba` (⛔ bloqueado), `t4-comfyui` (⏳ pendiente), `t4-elevenlabs` (🔄 en curso), `f4-pagina-revision` (🔄 en curso), `f5-pc` (⛔ bloqueado), `e1-revision-laminas` (⏳ pendiente), `e1-musica` (🔄 en curso), `e1-revision-v8-2026-12-05` (🔄 en curso), `e2-recursos-escena01` (🔄 en curso), `e2-recursos-escena02` (🔄 en curso), `e2-recursos-escena03` (🔄 en curso), `e2-guion-locucion` (🔄 en curso), `e2-storyboard-adaptado` (🔄 en curso), `e2-narracion` (🔄 en curso), `e2-animatic-s04` (🔄 en curso), `e2b-saqueo-guion` (🔄 en curso), `e2b-saqueo-storyboard` (🔄 en curso), `e2-arco-guiones` (⛔ bloqueado), `serie-biblioteca-referencias-r2-20261204` (⛔ bloqueado), `e3-pendientes-version-completa` (⏳ pendiente), `e2-v8-regrabar` (⏳ pendiente), `sh-construir` (🔄 en curso), `sh-ep1` (🔄 en curso), `sh03-partido` (🔄 en curso).

## Tareas

Tiempo: **H** = humano (min), **A** = ejecución del agente (ventana de reloj), **R** = render (s de pared) y máquina. `¿?` = desconocido, no medido.

### Fase 0 · Base de producción

- [x] **Documentar herramientas y su estado** `f0-herramientas` — ✅ hecho
  - Entregable: docs/HERRAMIENTAS.md: función, estado (verificada/propuesta/pendiente), cómo entra al video, licencias
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:47–01:55 UTC · R ¿? · tokens ¿?
  - Evidencia: [docs/HERRAMIENTAS.md](docs/HERRAMIENTAS.md)
- [x] **Roadmap con fuente única y vista Gantt** `f0-roadmap` — ✅ hecho
  - Entregable: roadmap/roadmap.json + roadmap/generar.mjs → ROADMAP.md; comprobación en CI
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:47–01:55 UTC · R ¿? · tokens ¿?
  - Evidencia: [roadmap/roadmap.json](roadmap/roadmap.json) · [ROADMAP.md](ROADMAP.md) · [workflows/roadmap.yml](.github/workflows/roadmap.yml)
- [x] **Laboratorio: entrada propia, medición y revisión** `f0-laboratorio` — ✅ hecho
  - Entregable: historia/laboratorio/ con medir.py, revisar.py, manim.sh, remotion.sh, carrete.sh, todo.sh
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A 01:09–01:22 UTC (lectura del repo e instalación, incluye ~10 min compilando Manim) · R ¿? · tokens ¿?
  - Evidencia: [laboratorio/README.md](historia/laboratorio/README.md)
- [x] **CI que renderiza las muestras y publica los MP4** `t1-ci` — ✅ hecho
  - Entregable: .github/workflows/laboratorio.yml + scripts/ci.sh; artefacto de 14 días
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A turno 2 · R 128 s en ci-github · tokens ¿?
  - Nota: render_s = paso «Render de las cinco muestras» completo (cinco renders, revisión y carrete).
  - Evidencia: [workflows/laboratorio.yml](.github/workflows/laboratorio.yml) · [runs/41566067394](https://github.com/Eltiokarma/Remotion_HistoriaPer-/actions/runs/41566067394)
- [x] **Skills oficiales de Remotion instalados y revisados** `f0-skill-remotion` — ✅ hecho
  - Entregable: historia/.agents/skills (13 skills de remotion-dev/skills, versión fijada en skills-lock.json) y la tabla de choques con las reglas del canal en historia/CLAUDE.md §15
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 11:30–11:50 UTC (incluye fusionar el PR #1) · R ¿? · tokens ¿?
  - Nota: Revisado antes de activar: 291 archivos (markdown, ejemplos .tsx y 2 scripts .mjs de mapas que solo corren si se ejecutan). Mismos hashes que la copia revisada.
  - Evidencia: [historia/skills-lock.json](historia/skills-lock.json) · [historia/CLAUDE.md](historia/CLAUDE.md)
- [x] **Reglas del canal comprobadas en el código** `f0-reglas-codigo` — ✅ hecho
  - Entregable: historia/scripts/reglas.ts (npm run reglas, con prueba propia --probar) y workflow «codigo» (typecheck, reglas, validar) en cada push y PR
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 12:00–12:20 UTC (junto con el skill v0) · R ¿? · tokens ¿?
  - Nota: Siete reglas: easing-suelto, azar-sin-semilla, reloj, temporizador, css-animado, fuente-remota, fondo-sin-espera. Hoy: 113 archivos, 0 violaciones, 1 excepción declarada (muestra 04).
  - Evidencia: [scripts/reglas.ts](historia/scripts/reglas.ts) · [workflows/codigo.yml](.github/workflows/codigo.yml)
- [ ] **Skill propio del canal, encima del oficial** `f0-skill-canal` — 🔄 en curso
  - Entregable: canal-historia (oficio, trampas, procedimiento) enlazado a los criterios del director; choques del criterio para decidir; veredictos de Gerson sobre las muestras
  - Depende de: `t1-revision`, `f0-skill-remotion`
  - Prevista: — · Real: 2026-11-03 → …
  - Tiempo: H ¿? · A ≈ 12:00–12:20 UTC (v0) · R ¿? · tokens ¿?
  - Nota: Versión 0 hecha (oficio técnico). El estilo vive en los documentos del director: direccion-historia (traído a main desde la rama claude/dazzling-cerf-2tctae), DIRECCION_DE_VIDEO.md y las notas de revisión. Los tres choques entre ellos (rojo, gancho, silencio) los decidió Gerson el 2026-11-03 y están aplicados. Falta su veredicto sobre las muestras (t1-revision). Versión 1 (2026-11-05), tras la muestra 06: referencias antes de diseñar, pase de imagen antes de mostrar, sonido en el beat principal, coreografía adaptada de Emil Kowalski (movimiento.md) y dos trampas nuevas; medir.py ahora cuenta la CPU de Chrome y no pisa registros. Sin medir todavía si el skill reemplaza esfuerzo (f0-skill-medir).
  - Evidencia: [canal-historia/SKILL.md](historia/.claude/skills/canal-historia/SKILL.md) · [canal-historia/procedimiento.md](historia/.claude/skills/canal-historia/procedimiento.md) · [canal-historia/movimiento.md](historia/.claude/skills/canal-historia/movimiento.md) · [docs/TRASPASO_2026-11-10.md](docs/TRASPASO_2026-11-10.md)
- [ ] **Medir si el skill reemplaza esfuerzo** `f0-skill-medir` — ⏳ pendiente
  - Entregable: Protocolo en historia/laboratorio/MEDIR_SKILL.md: brazos A (medio con skills), B (alto sin skills) y C opcional (medio sin skills); misma muestra nueva (sugerida es-ticket), sesiones nuevas, mismo pedido, juicio a ciegas de Gerson; consumo con scripts/consumo_sesion.py
  - Depende de: `f0-skill-canal`, `t1-revision`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Protocolo listo el 2026-11-04, sin ejecutar. Espera la revisión de la tanda 1 (para elegir la muestra) y la aprobación de Gerson para gastar dos o tres sesiones.
  - Evidencia: [laboratorio/MEDIR_SKILL.md](historia/laboratorio/MEDIR_SKILL.md) · [scripts/consumo_sesion.py](historia/laboratorio/scripts/consumo_sesion.py)
- [x] **Texturas que Remotion no espera (Papel y otras): prevención común** `infra-papel` — ✅ hecho
  - Entregable: PrecargaTexturas en VideoLargo y en el laboratorio; comprobación frío/caliente y de imagen idéntica
  - Prevista: 2026-11-04 (propuesta) · Real: 2026-11-03
  - Tiempo: H ¿? · A turno 2 (ver INFORME_TECNICO §8.2) · R ¿? · tokens ¿?
  - Nota: El defecto original no se pudo reproducir (6 intentos): la prevención no está validada contra él.
  - Evidencia: [atmosfera/PrecargaTexturas.tsx](historia/src/components/atmosfera/PrecargaTexturas.tsx) · [infra-texturas/sin-cambio-de-imagen.json](historia/laboratorio/resultados/infra-texturas/sin-cambio-de-imagen.json) · [laboratorio/INFORME_TECNICO.md](historia/laboratorio/INFORME_TECNICO.md)
- [x] **Convertir las partes 2 a 6 de Quiroz 2013 a Markdown** `f0-quiroz-markdown-partes-2-6` — ✅ hecho
  - Entregable: Texto por página, cinco partes, versión unificada, nueve cuadros e índice de correspondencia PDF/libro.
  - Prevista: — · Real: 2026-11-30
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 513 páginas del PDF original (104–616); texto del libro impreso 105–615. Conversión automática revisada con controles de continuidad y tablas; ilustraciones referenciadas, no incrustadas. La extracción no implica revisión histórica de todo el contenido.
  - Evidencia: [quiroz-2013-texto/README.md](historia/bibliografia/quiroz-2013-texto/README.md) · [quiroz-2013-texto/Control_conversion.json](historia/bibliografia/quiroz-2013-texto/Control_conversion.json)
- [x] **Convertir la parte 1 de Quiroz 2013 a Markdown y recotejar el Ep. 1 con ella** `f0-quiroz-markdown-parte-1` — ✅ hecho
  - Entregable: Parte 1 (PDF 1–103, libro 2–104) por página, con el mismo formato que las partes 2 a 6; índice, respaldo TXT y control actualizados; tabla de recotejo de las pp. 59–104 que usa el guion v4 del Ep. 1.
  - Depende de: `f0-quiroz-markdown-partes-2-6`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 103 páginas: 96 con texto y 7 sin texto extraíble (carátula y blancos). 82 encabezados numerados verificados: página impresa = PDF + 1, sin discordancias. Las 96 páginas conservan los mismos caracteres alfanuméricos que la extracción; 475 cortes de palabra unidos (67 revisados a mano). Sin cuadros estadísticos en este tramo. El PDF no está en git. Sin cotejo visual palabra por palabra. Recotejo del Ep. 1: la voz no cambia; se corrigieron un rótulo, dos citas de tablas y cuatro páginas; se cerraron el bando de Aguirre, Mesía y Holgado y el decreto del contrabando; sigue abierto el año de la prisión de Alasta, que el libro no da.
  - Evidencia: [quiroz-2013-texto/Parte_01_PDF_001-103.md](historia/bibliografia/quiroz-2013-texto/Parte_01_PDF_001-103.md) · [quiroz-2013-texto/Control_conversion.json](historia/bibliografia/quiroz-2013-texto/Control_conversion.json) · [quiroz-2013-texto/LEEME.md](historia/bibliografia/quiroz-2013-texto/LEEME.md) · [005-la-plata-y-el-mercurio/recotejo_parte1_2026-12-01.md](historia/videos/005-la-plata-y-el-mercurio/recotejo_parte1_2026-12-01.md)
- [ ] **Flujo de trabajo de los videos largos (desde el Ep. 3), diseñado por la mesa de skills, y buzón entre cuentas** `f0-flujo-largos` — 🔄 en curso
  - Entregable: historia/videos/largos/: FLUJO_LARGOS.md (vueltas V0–V6 sobre una sola pieza, revisión conjunta de las once sillas, bloqueos por vuelta, dueños entre cuentas, entrada del Ep. 3), SKILLS_LARGOS.md, plantillas, mesa de 11 sillas en 2 rondas con su arbitraje, y el buzón (README y leer.sh, probado con mensajes de prueba en una rama local). En main por el PR #12. Corregido el 2026-12-11 con lo aprendido en el sh03 de los shorts: ritmo visual (un cambio en pantalla cada 3 s como máximo) y plan de animación plano por plano atado a la voz, render de revisión del movimiento a 960 × 540 en la puerta de cada acto, y alineacion-visual, skill-tipografico y design-interface-animation copiados a .claude/skills/.
  - Prevista: — · Real: 2026-12-11 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Esperando la aprobación de Gerson (FLUJO_LARGOS.md §11), incluido el pedido permanente del render de revisión por acto (§11, punto 3; historia/CLAUDE.md §14)
  - Evidencia: [largos/FLUJO_LARGOS.md](historia/videos/largos/FLUJO_LARGOS.md) · [mesa/arbitraje.md](historia/videos/largos/mesa/arbitraje.md) · [buzon/README.md](historia/videos/largos/buzon/README.md) · [buzon/2026-12-11_2252_flujo-a-largos_ritmo-visual-y-render-de-revision.md](historia/videos/largos/buzon/2026-12-11_2252_flujo-a-largos_ritmo-visual-y-render-de-revision.md)
- [x] **Convertir el Compendio de historia económica del Perú, tomo 2 (Contreras ed. 2020) a Markdown** `f0-contreras-2020-tomo2-markdown` — ✅ hecho
  - Entregable: Un archivo por capítulo con ancla por página impresa, índice de páginas, control de conversión y LEEME con criterios y límites.
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 607 posiciones de página: 568 folios leídos, 39 inferidos, 1 sin texto. Los cuadros y gráficos quedaron como texto corrido, sin reconstruir: una cifra de un cuadro se coteja con el PDF.
  - Evidencia: [bibliografia/contreras-2020-tomo2.md](historia/bibliografia/contreras-2020-tomo2.md) · [contreras-2020-tomo2-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo2-texto/LEEME.md) · [contreras-2020-tomo2-texto/Control_conversion.json](historia/bibliografia/contreras-2020-tomo2-texto/Control_conversion.json)
- [x] **Convertir el Compendio de historia económica del Perú, tomo 3 (Contreras ed. 2020) a Markdown** `f0-contreras-2020-tomo3-markdown` — ✅ hecho
  - Entregable: Un archivo por capítulo con ancla por página impresa, índice de páginas, control de conversión y LEEME con criterios y límites.
  - Depende de: `f0-contreras-2020-tomo2-markdown`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 469 posiciones de página: 395 folios leídos, 74 inferidos. Las páginas 1 y 471 del PDF no se leyeron en la extracción. Los cuadros quedaron como texto corrido, sin reconstruir: una cifra de un cuadro se coteja con el PDF.
  - Evidencia: [bibliografia/contreras-2020-tomo3.md](historia/bibliografia/contreras-2020-tomo3.md) · [contreras-2020-tomo3-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo3-texto/LEEME.md) · [contreras-2020-tomo3-texto/Control_conversion.json](historia/bibliografia/contreras-2020-tomo3-texto/Control_conversion.json)
- [x] **Convertir el Compendio de historia económica del Perú, tomo 4 (Contreras ed. 2020) a Markdown** `f0-contreras-2020-tomo4-markdown` — ✅ hecho
  - Entregable: Un archivo por capítulo con ancla por página impresa, índice de páginas, control de conversión y LEEME con criterios y límites.
  - Depende de: `f0-contreras-2020-tomo3-markdown`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 547 posiciones de página: 473 folios leídos, 74 inferidos. Las páginas 1 y 549 del PDF no se leyeron en la extracción. Los cuadros quedaron como texto corrido, sin reconstruir: una cifra de un cuadro se coteja con el PDF.
  - Evidencia: [bibliografia/contreras-2020-tomo4.md](historia/bibliografia/contreras-2020-tomo4.md) · [contreras-2020-tomo4-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo4-texto/LEEME.md) · [contreras-2020-tomo4-texto/Control_conversion.json](historia/bibliografia/contreras-2020-tomo4-texto/Control_conversion.json)
- [x] **Convertir el Compendio de historia económica del Perú, tomo 5 (Contreras ed. 2020) a Markdown** `f0-contreras-2020-tomo5-markdown` — ✅ hecho
  - Entregable: Un archivo por capítulo con ancla por página impresa, índice de páginas, control de conversión y LEEME con criterios y límites.
  - Depende de: `f0-contreras-2020-tomo4-markdown`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 665 posiciones de página: 535 folios leídos, 130 inferidos. Las páginas 1 y 667 del PDF no se leyeron en la extracción. Los cuadros quedaron como texto corrido, sin reconstruir: una cifra de un cuadro se coteja con el PDF. Del Compendio falta solo el tomo 1 (prehispánico).
  - Evidencia: [bibliografia/contreras-2020-tomo5.md](historia/bibliografia/contreras-2020-tomo5.md) · [contreras-2020-tomo5-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo5-texto/LEEME.md) · [contreras-2020-tomo5-texto/Control_conversion.json](historia/bibliografia/contreras-2020-tomo5-texto/Control_conversion.json)
- [x] **Índice para navegar el Compendio (tomos 2 a 5): índice temático e índice de cada libro enlazado a las páginas** `f0-compendio-indice` — ✅ hecho
  - Entregable: historia/bibliografia/contreras-2020-compendio.md con un índice temático para los videos y el índice de capítulos, secciones y subsecciones de los cuatro tomos, cada entrada enlazada a su página.
  - Depende de: `f0-contreras-2020-tomo5-markdown`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 436 entradas de índice; la página de cada una se comprobó buscando el título en el texto y 5 no se encontraron (marcadas con asterisco). El índice temático es una búsqueda de palabras, no una lectura.
  - Evidencia: [bibliografia/contreras-2020-compendio.md](historia/bibliografia/contreras-2020-compendio.md)
- [x] **Catálogo de cuadros, gráficos, mapas e imágenes del Compendio (tomos 2 a 5)** `f0-compendio-catalogo` — ✅ hecho
  - Entregable: Catalogo_cuadros_y_figuras.md en la carpeta de texto de cada tomo, con número, tipo, título, fuente y enlace a la página de cada cuadro, gráfico, mapa e imagen, y el índice del apéndice cuantitativo; enlazado desde contreras-2020-compendio.md y los LEEME.
  - Depende de: `f0-compendio-indice`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 214 cuadros, 103 gráficos, 10 mapas, 1 figura y 5 imágenes sin número en los capítulos, y 294 cuadros del apéndice. Gráficos, mapas e imágenes solo tienen título y página: no están en el texto. Enlaces comprobados, ninguno roto.
  - Evidencia: [contreras-2020-tomo2-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo2-texto/Catalogo_cuadros_y_figuras.md) · [contreras-2020-tomo3-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo3-texto/Catalogo_cuadros_y_figuras.md) · [contreras-2020-tomo4-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo4-texto/Catalogo_cuadros_y_figuras.md) · [contreras-2020-tomo5-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo5-texto/Catalogo_cuadros_y_figuras.md)
- [x] **Cuadros del Compendio (tomos 2 a 5) rearmados como tablas, con su estado de verificación** `f0-compendio-cuadros` — ✅ hecho
  - Entregable: Cuadros_reconstruidos.md en la carpeta de texto de cada tomo, con los cuadros que se pueden rearmar sin adivinar, marcados verificados o sin verificar, y una columna de estado en cada catálogo con el motivo de los que no se rearmaron.
  - Depende de: `f0-compendio-catalogo`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: De 508 cuadros (capítulos y apéndice): 9 rearmados y verificados (totales o sumas que cuadran), 137 rearmados sin verificar (sin totales, o con alguno que no cuadra, dicho en cada uno) y 362 no rearmados porque el texto extraído no permite alinear las cifras sin adivinar. Ninguna cifra corregida ni completada; no hubo cotejo con el PDF.
  - Evidencia: [contreras-2020-tomo2-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo2-texto/Cuadros_reconstruidos.md) · [contreras-2020-tomo3-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo3-texto/Cuadros_reconstruidos.md) · [contreras-2020-tomo4-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo4-texto/Cuadros_reconstruidos.md) · [contreras-2020-tomo5-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo5-texto/Cuadros_reconstruidos.md)
- [x] **Cuadros del Compendio (tomos 3 a 5) cotejados y rearmados desde el PDF, y texto cotejado con el PDF** `f0-compendio-cuadros-pdf` — ✅ hecho
  - Entregable: Los cuadros que el texto no dejaba rearmar o comprobar, rehechos con la posición de cada cifra en el PDF y comprobados con sus totales; catálogos con el estado y el origen de cada cuadro; LEEME con las páginas que de verdad faltan.
  - Depende de: `f0-compendio-cuadros`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Verificados pasan de 7 a 34 y los no reconstruidos bajan de 285 a 65; 325 de los reconstruidos salen del PDF. Ninguna página perdió texto: lo que la extracción no leyó son la cubierta, la contracubierta y una página en blanco. El PDF del tomo 4 esconde ceros de relleno en blanco que la extracción leía como cifras (0.850 por 850). Los PDF no se suben al repositorio. Tomo 2 y Contreras y Cueto esperan su PDF.
  - Evidencia: [contreras-2020-tomo3-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo3-texto/Cuadros_reconstruidos.md) · [contreras-2020-tomo3-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo3-texto/Catalogo_cuadros_y_figuras.md) · [contreras-2020-tomo3-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo3-texto/LEEME.md) · [contreras-2020-tomo4-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo4-texto/Cuadros_reconstruidos.md) · [contreras-2020-tomo4-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo4-texto/Catalogo_cuadros_y_figuras.md) · [contreras-2020-tomo4-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo4-texto/LEEME.md) · [contreras-2020-tomo5-texto/Cuadros_reconstruidos.md](historia/bibliografia/contreras-2020-tomo5-texto/Cuadros_reconstruidos.md) · [contreras-2020-tomo5-texto/Catalogo_cuadros_y_figuras.md](historia/bibliografia/contreras-2020-tomo5-texto/Catalogo_cuadros_y_figuras.md) · [contreras-2020-tomo5-texto/LEEME.md](historia/bibliografia/contreras-2020-tomo5-texto/LEEME.md)
- [ ] **Gráficos, mapas e imágenes del Compendio (tomos 2 a 5) extraídos del PDF** `f0-compendio-figuras` — ⛔ bloqueado
  - Entregable: Imagen de cada gráfico, mapa e imagen del catálogo, subida a R2 con su manifiesto y enlazada desde Catalogo_cuadros_y_figuras.md.
  - Depende de: `f0-compendio-catalogo`
  - Prevista: — · Real: 2026-12-15 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Tomos 3 a 5: las 95 figuras ya están recortadas del PDF (23, 6 y 66; 7,4 MB) y guardadas en la carpeta compartida del proyecto, pero R2 no responde desde la sesión que las hizo y falta decidir si se suben a R2 o al repositorio. Tomo 2: falta su PDF.
  - Nota: El cotejo de los cuadros con el PDF, que estaba aquí, pasó a f0-compendio-cuadros-pdf.
- [x] **Convertir Historia del Perú contemporáneo (Contreras y Cueto 2007) a Markdown, limpiando el OCR** `f0-contreras-cueto-2007-markdown` — ✅ hecho
  - Entregable: Un archivo por capítulo con ancla por página impresa, índice de páginas, registro de correcciones y de tramos dudosos del OCR, control de conversión y LEEME con método, tasa de corrección y páginas que faltan.
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 421 páginas de PDF; 13 sin texto en el OCR (mapas, láminas y páginas en blanco). 7.653 cambios en el texto (4,7 % de 162.139 palabras), casi todos palabras partidas que se juntaron; 673 tramos dudosos marcados ⟦ ⟧. Sin cotejo con el PDF: citas y cifras se comprueban ahí.
  - Evidencia: [contreras-cueto-2007-texto/LEEME.md](historia/bibliografia/contreras-cueto-2007-texto/LEEME.md) · [contreras-cueto-2007-texto/Correcciones_OCR.csv](historia/bibliografia/contreras-cueto-2007-texto/Correcciones_OCR.csv) · [contreras-cueto-2007-texto/Dudosos_OCR.csv](historia/bibliografia/contreras-cueto-2007-texto/Dudosos_OCR.csv) · [contreras-cueto-2007-texto/Control_conversion.json](historia/bibliografia/contreras-cueto-2007-texto/Control_conversion.json)
- [x] **Índice para navegar Historia del Perú contemporáneo (Contreras y Cueto 2007) y cruce con el Compendio** `f0-contreras-cueto-2007-indice` — ✅ hecho
  - Entregable: historia/bibliografia/contreras-cueto-2007.md con el índice de partes, capítulos y secciones enlazado a las páginas, el catálogo de recuadros, mapas e ilustraciones y un índice temático; el índice temático del Compendio enlaza a este libro.
  - Depende de: `f0-contreras-cueto-2007-markdown`, `f0-compendio-indice`
  - Prevista: — · Real: 2026-12-15
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Todas las secciones del índice impreso se encontraron como título en el texto. 153 recuadros, mapas e ilustraciones catalogados; 5 caen en páginas que el OCR no leyó. El índice temático es una búsqueda de palabras, no una lectura; 79 de 82 temas aparecen en el libro. 4.819 enlaces comprobados, ninguno roto.
  - Evidencia: [bibliografia/contreras-cueto-2007.md](historia/bibliografia/contreras-cueto-2007.md) · [bibliografia/contreras-2020-compendio.md](historia/bibliografia/contreras-2020-compendio.md)

### Fase 1 · Tanda 1 de muestras (5 s)

- [x] **01 Diez monedas → 30 % (Manim)** `t1-manim` — ✅ hecho
  - Entregable: Clip de 5 s, informe, registro de render
  - Depende de: `f0-laboratorio`
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:13–01:26 UTC · R 5.6 s en contenedor · tokens ¿?
  - Evidencia: [01-monedas-manim/INFORME.md](historia/laboratorio/muestras/01-monedas-manim/INFORME.md) · [01-monedas-manim/final-caliente.json](historia/laboratorio/resultados/01-monedas-manim/final-caliente.json) · [01-monedas-manim/hoja.jpg](historia/laboratorio/resultados/01-monedas-manim/hoja.jpg)
- [x] **02 Cordillera, lago y barco en tinta (SVG + Rough.js)** `t1-tinta` — ✅ hecho
  - Entregable: Clip de 5 s, informe, registro de render
  - Depende de: `f0-laboratorio`
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:26–01:31 UTC · R 19.2 s en contenedor · tokens ¿?
  - Evidencia: [02-cordillera-tinta/INFORME.md](historia/laboratorio/muestras/02-cordillera-tinta/INFORME.md) · [02-cordillera-tinta/final-caliente.json](historia/laboratorio/resultados/02-cordillera-tinta/final-caliente.json) · [02-cordillera-tinta/hoja.jpg](historia/laboratorio/resultados/02-cordillera-tinta/hoja.jpg)
- [x] **03 Viento sobre el lago (p5.js)** `t1-viento` — ✅ hecho
  - Entregable: Clip de 5 s, informe, registro de render
  - Depende de: `f0-laboratorio`
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:31–01:35 UTC · R 22.8 s en contenedor · tokens ¿?
  - Evidencia: [03-viento-p5/INFORME.md](historia/laboratorio/muestras/03-viento-p5/INFORME.md) · [03-viento-p5/final-caliente.json](historia/laboratorio/resultados/03-viento-p5/final-caliente.json) · [03-viento-p5/hoja.jpg](historia/laboratorio/resultados/03-viento-p5/hoja.jpg)
- [x] **04 Libro 3D que se abre (Three.js + R3F + drei)** `t1-libro3d` — ✅ hecho
  - Entregable: Clip de 5 s, informe, registro de render
  - Depende de: `f0-laboratorio`
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:35–01:42 UTC · R 69.8 s en contenedor · tokens ¿?
  - Evidencia: [04-libro-3d/INFORME.md](historia/laboratorio/muestras/04-libro-3d/INFORME.md) · [04-libro-3d/final-caliente-3.json](historia/laboratorio/resultados/04-libro-3d/final-caliente-3.json) · [04-libro-3d/hoja.jpg](historia/laboratorio/resultados/04-libro-3d/hoja.jpg)
- [x] **05 Mapa y documento → explicación (Remotion, referencia)** `t1-mapa` — ✅ hecho
  - Entregable: Clip de 5 s, informe, registro de render
  - Depende de: `f0-laboratorio`
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ≈ 01:42–01:46 UTC · R 24.8 s en contenedor · tokens ¿?
  - Evidencia: [05-mapa-documento/INFORME.md](historia/laboratorio/muestras/05-mapa-documento/INFORME.md) · [05-mapa-documento/final-caliente.json](historia/laboratorio/resultados/05-mapa-documento/final-caliente.json) · [05-mapa-documento/hoja.jpg](historia/laboratorio/resultados/05-mapa-documento/hoja.jpg)
- [x] **Correcciones de la revisión técnica: monedas, rayado, libro vacío** `t1-correcciones` — ✅ hecho
  - Entregable: 01 sin solape (distancia 1,10), 02 sombra dentro de la ladera, 04 sin cuadros vacíos; evidencia antes/después
  - Depende de: `t1-manim`, `t1-tinta`, `t1-libro3d`
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A turno 2 (ver INFORME_TECNICO §8.2) · R ¿? · tokens ¿?
  - Evidencia: [laboratorio/INFORME_TECNICO.md](historia/laboratorio/INFORME_TECNICO.md) · [01-monedas-manim/despues-cuadros-56-63.jpg](historia/laboratorio/resultados/01-monedas-manim/despues-cuadros-56-63.jpg) · [02-cordillera-tinta/despues-rayado-ladera.jpg](historia/laboratorio/resultados/02-cordillera-tinta/despues-rayado-ladera.jpg) · [04-libro-3d/despues-cuadros-0-5.jpg](historia/laboratorio/resultados/04-libro-3d/despues-cuadros-0-5.jpg)
- [ ] **Revisión de la tanda 1 por Gerson** `t1-revision` — 🔄 en curso
  - Entregable: Por muestra: aprobada / no aprobada / para qué escena, en historia/laboratorio/revision_tanda1.md (preguntas en INFORME_TECNICO §8.3). Hoy: ninguna aprobada.
  - Depende de: `t1-correcciones`
  - Prevista: 2026-11-04 → 2026-11-06 (propuesta) · Real: 2026-11-04 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Veredicto general de Gerson (2026-11-04): «está bien, pero se ve muy plano». Falta el veredicto muestra por muestra.
  - Evidencia: [canal-historia/criterios.md](historia/.claude/skills/canal-historia/criterios.md)

### Fase 2 · Tanda 2 de muestras

- [x] **06 PixiJS: muchos elementos con filtros (lluvia o multitud de puntos)** `t2-pixi` — ✅ hecho
  - Entregable: Clip de 5 s comparado con la muestra 03 (p5): costo y aspecto
  - Depende de: `t1-revision`
  - Prevista: 2026-11-09 → 2026-11-11 (propuesta) · Real: 2026-11-04
  - Tiempo: H ¿? · A 2026-11-04: renders de la versión 1 entre 12:40 y 12:50 UTC, de la versión 2 entre 20:30 y 20:38 UTC (tiempo de sesión no registrado) · R 200.6 s en contenedor · tokens ¿?
  - Nota: Adelantada a pedido de Gerson (2026-11-04). Versión 1 no aprobada («planos y sin corazón»); la versión 2 aplica sus referencias de paisaje vectorial con profundidad y espera su veredicto. Final caliente 200,6 s (frío 222,1) contra 28,6 s de la 03 en la misma sesión: el costo es pintar a pantalla completa en un solo proceso GPU por software (SwiftShader), no la cantidad de elementos. Con GPU sin probar.
  - Evidencia: [06-lluvia-pixi/INFORME.md](historia/laboratorio/muestras/06-lluvia-pixi/INFORME.md) · [06-lluvia-pixi/final-caliente.json](historia/laboratorio/resultados/06-lluvia-pixi/final-caliente.json) · [06-lluvia-pixi/referencia-03-final-caliente.json](historia/laboratorio/resultados/06-lluvia-pixi/referencia-03-final-caliente.json) · [06-lluvia-pixi/hoja.jpg](historia/laboratorio/resultados/06-lluvia-pixi/hoja.jpg) · [v1/hoja.jpg](historia/laboratorio/resultados/06-lluvia-pixi/v1/hoja.jpg) · [canal-historia/criterios.md](historia/.claude/skills/canal-historia/criterios.md)
- [x] **09 Puno de noche: la ciudad se enciende (primera muestra con el skill v1)** `t2-puno` — ✅ hecho
  - Entregable: Clip de 5 s con sonido: pase de imagen y coreografía por papeles; informe
  - Depende de: `f0-skill-canal`
  - Prevista: — · Real: 2026-11-05
  - Tiempo: H ¿? · A 2026-11-05 (tiempo de sesión no registrado) · R 59.9 s en contenedor · tokens ¿?
  - Nota: Pedida por Gerson («probemos otra cosa con los estilos nuevos»); eligió el tema y que el agente propusiera. Borrador sin aprobar: composición, no el Puno real.
  - Evidencia: [09-puno-noche/INFORME.md](historia/laboratorio/muestras/09-puno-noche/INFORME.md) · [09-puno-noche/final-caliente.json](historia/laboratorio/resultados/09-puno-noche/final-caliente.json) · [09-puno-noche/hoja.jpg](historia/laboratorio/resultados/09-puno-noche/hoja.jpg)
- [x] **10 Inkscape por MCP: balsa de totora dibujada por MCP y animada en Remotion** `t2-inkscape` — ✅ hecho
  - Entregable: MCP de Inkscape probado de punta a punta; clip de 5 s con sonido; informe con límites del MCP
  - Prevista: — · Real: 2026-11-07
  - Tiempo: H ¿? · A 2026-11-07 (tiempo de sesión no registrado) · R 10.1 s en contenedor · tokens ¿?
  - Nota: Pedida por Gerson tras la investigación de MCP. Dibujo por MCP 3,7 s (21 llamadas). Borrador sin aprobar: balsa y boga genéricas, sin fuente. En la laptop de Gerson, sin probar. Gerson (2026-11-10): Inkscape se reemplaza por VectorCraft.
  - Evidencia: [10-balsa-inkscape/INFORME.md](historia/laboratorio/muestras/10-balsa-inkscape/INFORME.md) · [10-balsa-inkscape/final-caliente.json](historia/laboratorio/resultados/10-balsa-inkscape/final-caliente.json) · [10-balsa-inkscape/vista-mcp.jpg](historia/laboratorio/resultados/10-balsa-inkscape/vista-mcp.jpg) · [docs/HERRAMIENTAS.md](docs/HERRAMIENTAS.md)
- [x] **11 Título animado sin After Effects (Inkscape por MCP + Remotion)** `t2-titulo` — ✅ hecho
  - Entregable: Título del 0·1 dibujado letra por letra (trim paths), tinta, ficha y subrayado del corrector, con sonido; informe
  - Depende de: `t2-inkscape`
  - Prevista: — · Real: 2026-11-07
  - Tiempo: H ¿? · A 2026-11-07 (tiempo de sesión no registrado) · R 10.5 s en contenedor · tokens ¿?
  - Nota: Pedida por Gerson como prueba frente a comprar After Effects. Borrador sin aprobar. Falta lo que AE sí tiene: una línea de tiempo para ajustar a mano. Gerson (2026-11-10): Inkscape se reemplaza por VectorCraft.
  - Evidencia: [11-titulo-inkscape/INFORME.md](historia/laboratorio/muestras/11-titulo-inkscape/INFORME.md) · [11-titulo-inkscape/final-caliente.json](historia/laboratorio/resultados/11-titulo-inkscape/final-caliente.json) · [11-titulo-inkscape/hoja.jpg](historia/laboratorio/resultados/11-titulo-inkscape/hoja.jpg)
- [x] **12 Edición visual del Studio: ajustar tiempos y posiciones sin tocar código** `t2-studio` — ✅ hecho
  - Entregable: Pieza editable en Remotion Studio; ediciones probadas que se escriben en el código; regla de curvas = pesos; informe con alternativas
  - Depende de: `t2-titulo`
  - Prevista: — · Real: 2026-11-07
  - Tiempo: H ¿? · A 2026-11-07 (tiempo de sesión no registrado) · R 11.7 s en contenedor · tokens ¿?
  - Nota: Gerson pidió investigar un «After Effects propio». Decidido el 2026-11-10: el Studio editable se usa para el catálogo; los episodios son datos en escenas.json (CLAUDE.md §15). Aprobada para usar por Gerson (2026-11-10).
  - Evidencia: [12-titulo-editable/INFORME.md](historia/laboratorio/muestras/12-titulo-editable/INFORME.md) · [12-titulo-editable/edicion-1-clave.diff](historia/laboratorio/resultados/12-titulo-editable/edicion-1-clave.diff) · [12-titulo-editable/edicion-2-lienzo.diff](historia/laboratorio/resultados/12-titulo-editable/edicion-2-lienzo.diff) · [scripts/reglas.ts](historia/scripts/reglas.ts)
- [x] **13 Efectos tipo After Effects con @remotion/effects** `t2-efectos` — ✅ hecho
  - Entregable: Clip con desenfoque de foco, LUT, resplandor, desenfoque de zoom y pasar página; costo por efecto; informe
  - Depende de: `t2-inkscape`
  - Prevista: — · Real: 2026-11-07
  - Tiempo: H ¿? · A 2026-11-07 (tiempo de sesión no registrado) · R 55.2 s en contenedor · tokens ¿?
  - Nota: Pedida por Gerson. Los efectos WebGL2 funcionan sin GPU; los WebGPU (pasar página) no en el contenedor. Gerson (2026-11-10): no hace falta probarlos en la laptop. Aprobada para usar por Gerson (2026-11-10).
  - Evidencia: [13-efectos/INFORME.md](historia/laboratorio/muestras/13-efectos/INFORME.md) · [13-efectos/final-caliente.json](historia/laboratorio/resultados/13-efectos/final-caliente.json) · [13-efectos/hoja.jpg](historia/laboratorio/resultados/13-efectos/hoja.jpg)
- [ ] **07 QGIS: el altiplano con lagos y ríos, exportado a GeoJSON para MapaLugar** `t2-qgis` — 💡 propuesto
  - Entregable: Datos con licencia (p. ej. Natural Earth, dominio público) + clip de 5 s con el Titicaca
  - Depende de: `t1-revision`
  - Prevista: 2026-11-11 → 2026-11-14 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **08 Blender: un objeto de época con material de grabado, montado en Remotion** `t2-blender` — 💡 propuesto
  - Entregable: Secuencia de imágenes + clip de 5 s; tiempo de render por cuadro
  - Depende de: `t1-revision`
  - Prevista: 2026-11-16 → 2026-11-20 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Sin GPU en el contenedor: Cycles por CPU será lento; Eevee necesita GPU. Medir en la laptop o esperar la PC objetivo.
  - Nota: Ya existe una prueba sin fusionar en la rama experimento-3d-guano: islas de Chincha hacia 1850, Blender 5.2.3 procedural, Cycles CPU, 10 s a 1280×720 en 81 min (contenedor sin GPU). Antes de repetirla: revisarla y decidir si entra (trae PNG de prueba de ~800 KB).
- [ ] **04b Libro 3D con tinta: sombreado toon y contornos** `t2-toon` — 💡 propuesto
  - Entregable: Variante de la muestra 04 que se vea grabado y no render de producto
  - Depende de: `t1-revision`
  - Prevista: 2026-11-09 → 2026-11-10 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [x] **14 Grabado a buril: motor de lemo-opuscar sobre una lámina de VectorCraft** `t2-grabado` — ✅ hecho
  - Entregable: Muestra 14 con informe, medición y revisión; motor copiado con atribución MIT
  - Prevista: — · Real: 2026-11-10
  - Tiempo: H ¿? · A ¿? · R 25.2 s en contenedor · tokens ¿?
  - Evidencia: [14-grabado-buril/INFORME.md](historia/laboratorio/muestras/14-grabado-buril/INFORME.md) · [14-grabado-buril/final.json](historia/laboratorio/resultados/14-grabado-buril/final.json)
- [x] **Beats propuestos desde la voz (librosa)** `t2-beats-voz` — ✅ hecho
  - Entregable: laboratorio/scripts/beats_voz.py: pausas y comienzos de frase → propuesta de beats, sin tocar escenas.json
  - Prevista: — · Real: 2026-11-10
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [scripts/beats_voz.py](historia/laboratorio/scripts/beats_voz.py) · [beats-voz/001-el-hombre-s05.json](historia/laboratorio/resultados/beats-voz/001-el-hombre-s05.json)

### Fase 2b · Tanda de estilos (adaptados al canal)

- [ ] **Blueprint: plano técnico de una obra histórica** `es-blueprint` — 💡 propuesto
  - Entregable: 5 s en cianotipo con la tinta del canal: el plano de un barco, un puente o una mina que se traza y se acota. Tema y fuente a definir con Gerson
  - Depende de: `t1-revision`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Paper Cutout: collage con grabados de dominio público** `es-recorte` — 💡 propuesto
  - Entregable: 5 s: personaje o ciudad que se arma en capas de papel recortado, con grabados de licencia clara registrada
  - Depende de: `t1-revision`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Receipt Printer: cifras que se imprimen renglón a renglón** `es-ticket` — 💡 propuesto
  - Entregable: 5 s: un registro contable o de aduana que sale de la máquina; tipografía de máquina del canal; cifras con fuente o marcadas [VERIFICAR]
  - Depende de: `t1-revision`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Isometric World: un sistema explicado en isométrico** `es-isometrico` — 💡 propuesto
  - Entregable: 5 s: una hacienda, la mita o un puerto en isométrico dibujado a pluma con la paleta del canal, no en colores de juguete
  - Depende de: `t1-revision`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Ink Brush: trazo de pincel con manchas** `es-pincel` — 💡 propuesto
  - Entregable: 5 s: título o mapa a pincel grueso; comparar con la pluma de la muestra 02
  - Depende de: `t1-revision`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Estilos no adoptados para el formato largo** `es-descartados` — ✖️ descartado
  - Entregable: Pixel Arcade y Neon Sign: no encajan con el tema ni el tono. Kinetic Type: solo shorts o la palabra clave (choca con «el texto no repite la voz»). Flat 2D: solo con cuidado, es el estilo más genérico. Whiteboard: el canal ya tiene pizarra; se toma la técnica de la mano que dibuja
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?

### Fase 3 · Referencia naval en pruebas chicas

- [ ] **Naval 1 · Mar y balanceo** `n1-mar` — 💡 propuesto
  - Entregable: 5 s: superficie de mar con oleaje y un casco simple que se balancea (Three.js primero)
  - Depende de: `t2-toon`
  - Prevista: 2026-11-23 → 2026-11-25 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Naval 2 · Barco e iluminación entre niebla** `n2-barco` — 💡 propuesto
  - Entregable: 5 s: un barco con niebla y luz baja; comparar Three.js contra Blender
  - Depende de: `n1-mar`, `t2-blender`
  - Prevista: 2026-11-26 → 2026-12-01 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Naval 3 · Fogonazo y humo de cañón** `n3-fogonazo` — 💡 propuesto
  - Entregable: 5 s: destello y humo que se abre y se lleva el viento (partículas; Houdini si hace falta)
  - Depende de: `n2-barco`
  - Prevista: 2026-12-02 → 2026-12-04 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?

### Fase 4 · Herramientas especializadas

- [ ] **Houdini: licencia, receta de humo y prueba chica por CPU** `t4-houdini-preparar` — ⏳ pendiente
  - Entregable: Decisión de licencia; parámetros del humo de cañón; si Gerson lo instala, una prueba de pyro chica en la laptop
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Houdini: prueba de pyro o agua al tamaño de un plano** `t4-houdini-prueba` — ⛔ bloqueado
  - Entregable: Prueba de 5 s si n3 muestra que las partículas no alcanzan
  - Depende de: `t4-houdini-preparar`, `n3-fogonazo`, `f5-pc`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Necesita GPU (PC objetivo) y decidir licencia (Apprentice no es comercial).
- [ ] **Unreal: EULA para contenido lineal, guion del plano y assets con licencia** `t4-unreal-preparar` — ⏳ pendiente
  - Entregable: Nota de licencia y lista de assets (Fab/Quixel) con origen
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [ ] **Unreal Engine: render de un recorrido de 5 s** `t4-unreal-prueba` — ⛔ bloqueado
  - Entregable: Prueba de 5 s de un escenario con cámara con motivo
  - Depende de: `t4-unreal-preparar`, `f5-pc`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Necesita la PC con GPU; revisar la EULA para contenido lineal.
- [ ] **ComfyUI: texturas o fondos con licencia clara** `t4-comfyui` — ⏳ pendiente
  - Entregable: Un recurso generado con su modelo, licencia y flujo registrados
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Definir qué modelos tienen licencia compatible con la regla 1.1·3 del canal.
- [ ] **ElevenLabs: MCP en la laptop y alineación forzada de la voz real** `t4-elevenlabs` — 🔄 en curso
  - Entregable: MCP conectado en Claude Desktop; prueba de alineación forzada de una escena que reescriba sus beats
  - Prevista: — · Real: 2026-11-10 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [docs/RUTINA_ELEVENLABS.md](docs/RUTINA_ELEVENLABS.md)
- [ ] **Página de revisión de episodios (notas por escena, dictado, bandeja y plan)** `f4-pagina-revision` — 🔄 en curso
  - Entregable: Página en claude.ai (slug 6b5a0e70-fed0-4ed3-9bdc-c139d6ea05a2) con base de datos «notas» y dictado. Lee los 7 episodios del repositorio. Editor de disposición con capas, ejes de objetos y pistas por objeto: keyframes medidos y de Gerson (con acción), entrada y salida arrastrables, continuidad entre escenas, regla con zoom al fotograma y navegación por keyframes; todo viaja en la nota (campo `pistas`). Gerson la probó en la PC el 2026-12-06. Sin voz: los MP3 no se publican. «Enviar todo» lleva siempre lo dibujado (2026-12-07). Claude aplica las `pistas` con `revision/aplicar_pistas.mjs` (mide la escena hasta 2 px, ~90 s) y manda una previa en baja del tramo con `npm run previa` (<1 min).
  - Prevista: — · Real: 2026-12-06 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [revision/README.md](historia/revision/README.md) · [revision/index.html](historia/revision/index.html) · [revision/datos.mjs](historia/revision/datos.mjs) · [revision/aplicar_pistas.mjs](historia/revision/aplicar_pistas.mjs) · [revision/previa.mjs](historia/revision/previa.mjs) · [revision/cajas.mjs](historia/revision/cajas.mjs)

### Fase 5 · Medir en las máquinas reales

- [ ] **Repetir la tanda 1 en la laptop de render** `f5-laptop` — ⏳ pendiente
  - Entregable: resultados/*/final.json con LAB_MAQUINA=laptop; tabla comparada en el README del laboratorio
  - Depende de: `t1-revision`
  - Prevista: 2026-11-05 → 2026-11-06 (propuesta) · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Lo corre Gerson en su máquina (el agente no tiene acceso a ella).
- [ ] **Repetir la tanda 1 en la PC objetivo** `f5-pc` — ⛔ bloqueado
  - Entregable: Mismos registros con LAB_MAQUINA=pc-objetivo; decisión de compra informada
  - Depende de: `f5-laptop`
  - Prevista: — · Real: —
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: La PC objetivo no está disponible.

### Episodio 0·1 · El hombre que le sacó la cuenta al Perú

- [x] **Revisión del director aplicada (notas del 30-oct)** `e1-revision` — ✅ hecho
  - Entregable: Cruz y fecha, Lima 1956, agua azul, volante, pizarra, brújula, libro, paneo, pregunta, música
  - Prevista: — · Real: 2026-10-30 → 2026-10-31
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [001-el-hombre/revision_quiroz_ep01.md](historia/videos/001-el-hombre/revision_quiroz_ep01.md)
- [x] **Gancho del 0·1** `e1-gancho` — ✅ hecho
  - Entregable: Escena Gancho (s00): la cifra, el sistema y el libro
  - Prevista: — · Real: 2026-10-31
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [Gancho/](historia/src/escenas/Gancho/) · [001-el-hombre/guion.md](historia/videos/001-el-hombre/guion.md)
- [x] **Pasada de pulido de animación** `e1-pulido` — ✅ hecho
  - Entregable: Saltos, vacíos y planos congelados (detección de cambios de imagen con ffmpeg)
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [001-el-hombre/revision_quiroz_ep01.md](historia/videos/001-el-hombre/revision_quiroz_ep01.md)
- [x] **Guion tras la revisión externa** `e1-guion-externo` — ✅ hecho
  - Entregable: Método, regresión, promesa de la serie, hallazgo del primer caso; «la larga duración» con la cita en francés
  - Prevista: — · Real: 2026-11-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [001-el-hombre/guion.md](historia/videos/001-el-hombre/guion.md) · [001-el-hombre/fuentes.md](historia/videos/001-el-hombre/fuentes.md)
- [x] **Integrar los 16 diseños aprobados de VectorCraft conservando la animación** `e1-laminas` — ✅ hecho
  - Entregable: Láminas separadas en piezas (scripts/vectorcraft-piezas.mjs) y dibujadas dentro de las animaciones de cada escena; vista previa completa de 720p y 48 MB para revisión
  - Prevista: — · Real: 2026-11-10
  - Tiempo: H ¿? · A ¿? · R 1264 s en contenedor · tokens ¿?
  - Evidencia: [diseno/inventario-graficos-efectos.md](historia/videos/001-el-hombre/diseno/inventario-graficos-efectos.md) · [scripts/vectorcraft-piezas.mjs](historia/scripts/vectorcraft-piezas.mjs) · [vectorcraft/Lamina.tsx](historia/src/components/graficos/vectorcraft/Lamina.tsx)
- [ ] **Revisión de Gerson de la integración de las láminas y de los efectos recuperados (E01–E12)** `e1-revision-laminas` — ⏳ pendiente
  - Entregable: Veredicto sobre la vista previa; decidir los avisos de las láminas y la cruz de DIRECCION_DE_VIDEO
  - Depende de: `e1-laminas`
  - Prevista: — · Real: null
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
- [x] **Narración con la voz de ElevenLabs «Joder Jolines» (una toma por escena)** `e1-voz` — ✅ hecho
  - Entregable: public/videos/001-el-hombre/voz/s00.mp3–s07.mp3 con scripts/narracion.py, beats llevados a la voz y música rearmada; `npm run validar -- 001-el-hombre --final` sin errores
  - Depende de: `e1-guion-externo`
  - Prevista: — · Real: 2026-11-10
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [001-el-hombre/revision_gerson_2026-11-10.md](historia/videos/001-el-hombre/revision_gerson_2026-11-10.md) · [scripts/narracion.py](historia/scripts/narracion.py) · [001-el-hombre/escaleta.md](historia/videos/001-el-hombre/escaleta.md)
- [ ] **Musicalización con Suno (motivo de Quiroz, ocho pistas)** `e1-musica` — 🔄 en curso
  - Entregable: Pistas de Suno recortadas a los beats en public/videos/001-el-hombre/musica/, escenas.json y fuentes.md actualizados, audio de prueba del episodio
  - Prevista: — · Real: 2026-11-10 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Música de Suno integrada de s00 a s06 (2026-11-10); s07 conserva el tema sintetizado. Falta la escucha de Gerson y los enlaces de Suno en fuentes.md.
  - Evidencia: [001-el-hombre/musicalizacion.md](historia/videos/001-el-hombre/musicalizacion.md) · [001-el-hombre/escenas.json](historia/videos/001-el-hombre/escenas.json) · [001-el-hombre/fuentes.md](historia/videos/001-el-hombre/fuentes.md)
- [x] **Ambientes y efectos reales (Freesound o ElevenLabs)** `e1-ambientes` — ✅ hecho
  - Entregable: 13 efectos y 4 ambientes (cuarto, ciudad, agua, mar) de ElevenLabs elegidos por Gerson en public/compartido/audio/, con créditos en fuentes.md. Grabaciones propias o de Freesound siguen siendo preferibles cuando existan (CLAUDE.md §6).
  - Prevista: — · Real: 2026-11-10
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [001-el-hombre/fuentes.md](historia/videos/001-el-hombre/fuentes.md) · [scripts/generar_audio.py](historia/scripts/generar_audio.py)
- [x] **Animatic del Prólogo (guion v2) sobre la voz eleven_v4: 11 escenas, rótulos de §5, auditoría P1 → P2** `e1-animatic-prologo-v2` — ✅ hecho
  - Entregable: historia/videos/001-el-hombre/escenas.json (11 escenas ancladas a la voz) + historia/out/prologo-animatic-P2.mp4 (fuera de git) + informe de auditoría
  - Depende de: `e1-voz`
  - Prevista: — · Real: 2026-11-29
  - Tiempo: H ¿? · A ¿? · R 510 s en contenedor · tokens ¿?
  - Evidencia: [001-el-hombre/escenas.json](historia/videos/001-el-hombre/escenas.json) · [diseno/animatic-prologo-INFORME.md](historia/videos/001-el-hombre/diseno/animatic-prologo-INFORME.md) · [001-el-hombre/escaleta.md](historia/videos/001-el-hombre/escaleta.md)
- [x] **Prólogo P5: el mundo ilustrado y vivo (Higgsfield por capas, profundidad, regla de tiempo, regresión en tinta, tipografía auditada)** `e1-animatic-prologo-p5` — ✅ hecho
  - Entregable: historia/videos/001-el-hombre/animatic_construir.py + escenas.json + historia/out/prologo-animatic-P5.mp4 (fuera de git)
  - Depende de: `e1-animatic-prologo-v2`
  - Prevista: — · Real: 2026-11-29
  - Tiempo: H ¿? · A ¿? · R 682 s en contenedor · tokens ¿?
  - Evidencia: [001-el-hombre/animatic_construir.py](historia/videos/001-el-hombre/animatic_construir.py) · [Mesa/Escena.tsx](historia/src/escenas/Mesa/Escena.tsx) · [scripts/mesa_lib.py](historia/scripts/mesa_lib.py) · [001-el-hombre/fuentes.md](historia/videos/001-el-hombre/fuentes.md)
- [x] **Ep. 1 · La plata y el mercurio: voz eleven_v4 y animatic A1 con la Mesa, siguiendo LECCIONES_ANIMATIC** `e1b-animatic-ep1-a1` — ✅ hecho
  - Entregable: historia/videos/005-la-plata-y-el-mercurio/escenas.json + animatic_construir.py + historia/out/ep1-animatic-A1.mp4 (fuera de git)
  - Depende de: `e1-animatic-prologo-p5`
  - Prevista: — · Real: 2026-11-29 → 2026-11-30
  - Tiempo: H ¿? · A ¿? · R 1157 s en contenedor · tokens ¿?
  - Evidencia: [videos/LECCIONES_ANIMATIC.md](historia/videos/LECCIONES_ANIMATIC.md) · [005-la-plata-y-el-mercurio/animatic_construir.py](historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py) · [005-la-plata-y-el-mercurio/fuentes.md](historia/videos/005-la-plata-y-el-mercurio/fuentes.md)
- [x] **Auditoría YouTube del Prólogo (P6) y del Ep. 1 (A1): títulos y completitud** `serie-auditoria-youtube-publicados` — ✅ hecho
  - Entregable: Una auditoría por video: qué falta para publicar, 10 títulos y 3 finalistas, gancho, caídas predichas, borrador de descripción.
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Skill experto-youtube. Prólogo: validar --final da verde pero quedan 3 [VERIFICAR] que no detecta (Suno, ElevenLabs, permiso de la foto del medallón). Ep. 1: 13 [VERIFICAR] reales; Quiroz nunca se presenta. Ninguno tiene título, miniatura, descripción ni subtítulos.
  - Evidencia: [001-el-hombre/auditoria_youtube_2026-12-01.md](historia/videos/001-el-hombre/auditoria_youtube_2026-12-01.md) · [005-la-plata-y-el-mercurio/auditoria_youtube_2026-12-01.md](historia/videos/005-la-plata-y-el-mercurio/auditoria_youtube_2026-12-01.md)
- [x] **Prólogo y Ep. 1: lo no visual para publicar en YouTube** `serie-publicacion-prologo-ep1` — ✅ hecho
  - Entregable: Subtítulos .srt generados desde la voz (script reutilizable), hoja de publicación por video (títulos A/B, descripción con capítulos y fuentes, lista, pantalla final, cuestionario de IA), validador que cuenta todos los [VERIFICAR] y fuentes.md del Prólogo al día.
  - Depende de: `serie-auditoria-youtube-publicados`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: validar --final: Prólogo, 1 error (2 [VERIFICAR] de licencias de herramientas: Suno y ElevenLabs); Ep. 1, 1 error (18 [VERIFICAR]: 12 marcas y 6 renglones de «Pendientes»). Medallón de Quiroz: decisión de Gerson del 2026-12-01 (se publica sin permiso del fotógrafo; si hay reclamo, silueta); la URL de la foto no está en el repo. Siguen: «Ni una…» del Prólogo, música definitiva, revisión de subtítulos y capítulos sobre el MP4, ficha de Quiroz y cola de s10 del Ep. 1.
  - Evidencia: [scripts/subtitulos.py](historia/scripts/subtitulos.py) · [scripts/validar.ts](historia/scripts/validar.ts) · [001-el-hombre/subtitulos.es.srt](historia/videos/001-el-hombre/subtitulos.es.srt) · [001-el-hombre/publicacion.md](historia/videos/001-el-hombre/publicacion.md) · [001-el-hombre/fuentes.md](historia/videos/001-el-hombre/fuentes.md) · [005-la-plata-y-el-mercurio/subtitulos.es.srt](historia/videos/005-la-plata-y-el-mercurio/subtitulos.es.srt) · [005-la-plata-y-el-mercurio/publicacion.md](historia/videos/005-la-plata-y-el-mercurio/publicacion.md)
- [x] **Prólogo P7: los dos porcentajes del gancho con su base y el agua de Braudel a tres velocidades** `p-prologo-p7-gancho-braudel` — ✅ hecho
  - Entregable: animatic_construir.py (s00 y s04), piezas `agua` y `particulas` de la Mesa, bg-mar-corte.png (Higgsfield, 1,25 créditos), revision_P7_2026-12-01.md con capturas antes y después
  - Depende de: `serie-publicacion-prologo-ep1`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 379 s en contenedor de la nube de Claude (tramo de Braudel, 1661 cuadros a escala 0,5, concurrencia 4) · tokens ¿?
  - Nota: Duración final: 14 421 cuadros, 8:00,7 según Remotion (la cola de s04 pasó de 2,3 a 3,0 s; el P6 medía 8:00,0 justo). Cifras del gancho: 0 cuadros con las dos a la vez, cada una a +0,2 s de su palabra (medido). Falta subir bg-mar-corte.png a R2 (se negó el permiso en la sesión) y la aprobación de Gerson.
  - Evidencia: [001-el-hombre/revision_P7_2026-12-01.md](historia/videos/001-el-hombre/revision_P7_2026-12-01.md) · [001-el-hombre/animatic_construir.py](historia/videos/001-el-hombre/animatic_construir.py) · [Mesa/Escena.tsx](historia/src/escenas/Mesa/Escena.tsx) · [diseno/palabras_P7.json](historia/videos/001-el-hombre/diseno/palabras_P7.json)
- [x] **Ep. 1 · La plata y el mercurio: revisión A2 (ficha de Quiroz, ficha del giro, re-promesa con toma nueva de s01, cola de 12 s con el tema, [VERIFICAR] de 18 a 1)** `e1c-ep1-revision-a2` — ✅ hecho
  - Entregable: historia/videos/005-la-plata-y-el-mercurio/revision_A2_2026-12-01.md + escenas.json + voz/s01.mp3 + musica s01 y s10
  - Depende de: `e1b-animatic-ep1-a1`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A2_2026-12-01.md](historia/videos/005-la-plata-y-el-mercurio/revision_A2_2026-12-01.md) · [005-la-plata-y-el-mercurio/fuentes.md](historia/videos/005-la-plata-y-el-mercurio/fuentes.md) · [005-la-plata-y-el-mercurio/publicacion.md](historia/videos/005-la-plata-y-el-mercurio/publicacion.md) · [005-la-plata-y-el-mercurio/subtitulos.es.srt](historia/videos/005-la-plata-y-el-mercurio/subtitulos.es.srt)
- [x] **Ep. 1 · La plata y el mercurio: animatic A3, se abre el expediente (corcho en la Mesa, salidas y vueltas, 4 actas, 47 flechas, mascotas por §16; tomas nuevas de s00, s05 y s08; respiros dentro de una toma)** `e1d-ep1-animatic-a3` — ✅ hecho
  - Entregable: historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py + escenas.json + revision_A3_2026-12-01.md; historia/src/escenas/Mesa/expediente.tsx; historia/scripts/expediente_lib.py; voz_respiros en el motor; historia/out/ep1-a3.mp4 (fuera de git)
  - Depende de: `e1c-ep1-revision-a2`, `lab-18-estados-nuevos`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 2632 s en contenedor · tokens ¿?
  - Nota: 914,3 s (15:14,3) medidos con ffprobe en el MP4 a escala 0,5 (A2: 741,7 s). Voz: s00, s05 y s08 en una toma cada una, sin alertas REVISAR (74,8 s de pared). 121,5 s de respiros de montaje, intercalados en las tomas por el motor (voz_respiros). render_s es el último render completo (43 min 53 s de pared, con otro render en la misma máquina); hubo uno anterior de 2181 s. Sin aprobar por Gerson.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A3_2026-12-01.md](historia/videos/005-la-plata-y-el-mercurio/revision_A3_2026-12-01.md) · [005-la-plata-y-el-mercurio/narracion_tiempos.json](historia/videos/005-la-plata-y-el-mercurio/narracion_tiempos.json) · [005-la-plata-y-el-mercurio/subtitulos.es.srt](historia/videos/005-la-plata-y-el-mercurio/subtitulos.es.srt) · [005-la-plata-y-el-mercurio/publicacion.md](historia/videos/005-la-plata-y-el-mercurio/publicacion.md) · [005-la-plata-y-el-mercurio/recursos_A3.md](historia/videos/005-la-plata-y-el-mercurio/recursos_A3.md)
- [x] **Ep. 1 · La plata y el mercurio: animatic A4 sobre la línea de tiempo (dirección v2: riel arriba y de cuadro, corcho sin fin, anclas de voz comprobadas, dos bandos, ventanas de collage, 10 mascotas; tomas nuevas de s00, s02, s05, s06 y s10)** `e1e-ep1-animatic-a4` — ✅ hecho
  - Entregable: historia/videos/005-la-plata-y-el-mercurio/animatic_construir.py + animatic_escenas.py + riel_lib.py + escenas.json + revision_A4_2026-12-01.md; historia/src/escenas/Riel/; historia/out/ep1-a4.mp4 y ep1-a4-vista.mp4 (fuera de git)
  - Depende de: `e1d-ep1-animatic-a3`, `lab-20-linea-de-tiempo`
  - Prevista: — · Real: 2026-12-01 → 2026-12-02
  - Tiempo: H ¿? · A ¿? · R 1568 s en contenedor · tokens ¿?
  - Nota: 1033,15 s (17:13,2), 30 994 cuadros, medidos con ffprobe en el MP4 a escala 0,5 (A3: 914,3 s); −16,4 LUFS. render_s es el render completo, de pared (1,52 s por segundo de video); los cuadros de revisión no se cronometraron. 187 anclas de voz comprobadas; el constructor falla si algo entra antes (--probar-falla). Render técnico correcto y revisión visual del agente; sin ver por Gerson. Abierto: corte por coincidencia de forma, tres solapes de posición vistos en la hoja final y lo demás de la revisión, §6.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A4_2026-12-01.md](historia/videos/005-la-plata-y-el-mercurio/revision_A4_2026-12-01.md) · [005-la-plata-y-el-mercurio/narracion_tiempos.json](historia/videos/005-la-plata-y-el-mercurio/narracion_tiempos.json) · [005-la-plata-y-el-mercurio/voz_palabras.json](historia/videos/005-la-plata-y-el-mercurio/voz_palabras.json) · [005-la-plata-y-el-mercurio/subtitulos.es.srt](historia/videos/005-la-plata-y-el-mercurio/subtitulos.es.srt) · [005-la-plata-y-el-mercurio/publicacion.md](historia/videos/005-la-plata-y-el-mercurio/publicacion.md)
- [x] **Ep. 1 · La plata y el mercurio: animatic A5 con las 45 notas de Gerson al A4 (apertura en el mapa, fondos vivos, cifras hechas cantidad, mascotas con ciclo, recortes en vez de cajas, reyes con cara, cierre en negro)** `e1f-ep1-animatic-a5` — ✅ hecho
  - Entregable: historia/videos/005-la-plata-y-el-mercurio/animatic_escenas.py + animatic_construir.py + escenas.json + revision_A5_2026-12-03.md; historia/scripts/riel_piezas.py y riel_comprueba.py; historia/src/escenas/Mesa/ (lugarX); historia/out/ep1-a5.mp4 y ep1-a5-vista.mp4 (fuera de git)
  - Depende de: `e1e-ep1-animatic-a4`
  - Prevista: — · Real: 2026-12-02 → 2026-12-03
  - Tiempo: H ¿? · A ¿? · R 2371 s en contenedor · tokens ¿?
  - Nota: 1096,27 s (18:16,3), 32 888 cuadros, medidos con ffprobe en el MP4 a escala 0,5 (A4: 1033,15 s); −16,4 LUFS. render_s es la suma de los 14 tramos de 2500 cuadros (2,16 s por segundo de video); los cuadros de revisión, la unión y la vista ligera no se cronometraron. 40 notas de imagen, animación y posición marcadas en la columna Estado; la 36 (retrato de Escobedo) no se pudo como se pidió. Render técnico correcto y revisión visual del agente sobre hojas de cuadros; sin ver por Gerson. Abierto: revision_A5, §4 (fotos del corcho vacías, corregidor sin medallón, salto de tono s04→s05, licencia de Higgsfield por verificar).
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A5_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/revision_A5_2026-12-03.md) · [005-la-plata-y-el-mercurio/revision_gerson_A4_2026-12-02.md](historia/videos/005-la-plata-y-el-mercurio/revision_gerson_A4_2026-12-02.md) · [005-la-plata-y-el-mercurio/subtitulos.es.srt](historia/videos/005-la-plata-y-el-mercurio/subtitulos.es.srt) · [005-la-plata-y-el-mercurio/publicacion.md](historia/videos/005-la-plata-y-el-mercurio/publicacion.md) · [005-la-plata-y-el-mercurio/fuentes.md](historia/videos/005-la-plata-y-el-mercurio/fuentes.md)
- [x] **Ep. 1 · La plata y el mercurio: animatic A6 con sistema de composición que hace cumplir el motor (auditoría del A5, retícula y zonas, colocación con choques, rutas de flecha, presupuesto de atención, color), empalmes sin salto y mascotas con ciclos v6** `e1g-ep1-animatic-a6` — ✅ hecho
  - Entregable: historia/scripts/riel_compone.py (nuevo), riel_motor.py, riel_comprueba.py, riel_piezas.py, aplanar.mjs, cuadros_episodio.mjs, empalmes.py; historia/src/escenas/Riel/ y Mesa/; historia/videos/DIRECCION_EXPEDIENTE.md §22; historia/videos/005-la-plata-y-el-mercurio/auditoria_composicion_A5_2026-12-03.md + revision_A6_2026-12-03.md + escenas.json; historia/out/ep1-a6.mp4 y ep1-a6-vista.mp4 (fuera de git)
  - Depende de: `e1f-ep1-animatic-a5`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R 2384 s en contenedor · tokens ¿?
  - Nota: 1096,27 s (18:16,3), 32 888 cuadros, medidos con ffprobe en el MP4 a escala 0,5; −16,4 LUFS. render_s es la suma de los 14 tramos; cuadros sueltos, imágenes aplanadas, unión y vista ligera sin cronometrar. Cuadros con alguna falla de composición (uno cada 3 s, clasificación a ojo del agente, mismo criterio): 257 → 112 de 365. Empalmes con salto: 10 → 0 de 10 (datos de cámara y diferencia de imagen en el MP4). Sin ver por Gerson. Abierto: 97 cuadros con una pieza cortada por el borde, vistas generales con piezas chicas, 21 errores del constructor del Ep. 2 con el motor nuevo (lista en revision_A6 §7), prueba con otra persona.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A6_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/revision_A6_2026-12-03.md) · [005-la-plata-y-el-mercurio/auditoria_composicion_A5_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/auditoria_composicion_A5_2026-12-03.md) · [videos/DIRECCION_EXPEDIENTE.md](historia/videos/DIRECCION_EXPEDIENTE.md)
- [x] **Auditoría de sonido del Ep. 1 (A5/A6) y del Ep. 2 (A3): Higgsfield, guion y Suno** `serie-auditoria-sonido-ep1-ep2` — ✅ hecho
  - Entregable: Diagnóstico con Chion y Davis, medidas de la mezcla, plan de spotting del Ep. 1 y tres listas: pedidos a Higgsfield, cambios de guion por sonido y pistas de Suno.
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Medido sobre una reconstrucción de la mezcla validada contra el MP4 (−16,2 frente a −16,4 LUFS). Hallazgos: música que bombea en cada pausa (4,8 subidas por minuto), todas las pistas en re menor, tema del canal mal anclado y tarjeta final muda (10 s), 10,9 s sin música en la ESC 4 del Ep. 2 (el constructor mide antes de quitar silencios), saltos de −3,0 st (s00→s01, s04→s05) y −3,9 st (Ep. 2, s01→s02), fondos vivos y mascotas sin sonido. No se generó nada.
  - Evidencia: [005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md)
- [x] **Ep. 1: la carta de Panamá (ESC 6) y la cuenta de la colonia (ESC 9), notas 15 y 16 de Gerson al A6** `e1h-ep1-revision-s06-s09` — ✅ hecho
  - Entregable: Guion v6 de las dos escenas con cotejo independiente y prueba de comprensión; hitos nuevos en linea.json; recursos v8 en Higgsfield y R2; tomas nuevas de s06 (cola) y s09; datos de escena; cuadros sueltos auditados (sin video); subtítulos, fuentes e informe.
  - Depende de: `e1g-ep1-animatic-a6`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ≈ 14:30–15:25 UTC · R ¿? · tokens ¿?
  - Nota: Sin render de video: cuadros sueltos en varias tandas (renderStill), más la imagen aplanada de la ventana de la cuenta. s06 pasa de 102,5 a 139,2 s de voz (+36,7) y s09 de 63,8 a 102,0 s (+38,2); el episodio, a 19:33,5 según la escaleta (con un respiro de 2 s en s09). Higgsfield: 6 créditos (3 hojas). ElevenLabs: unos 12 300 caracteres (9 candidatas; no se midió el saldo). La hora de inicio del agente es aproximada (primer archivo de la sesión). v6.1 (tarde): cola de s06 con el texto aprobado por Gerson (tercera pasada de cotejo con 3 correcciones mínimas), toma nueva de la cola que arranca a +0,2 st de «y perdió», s06 en 135,2 s y el episodio en 19:29; Túpac Amaru de pie (candidata E) en la ESC 7. v6.2: una frase de la cola de s06 («había dejado delitos sin castigar»), regrabada. v6.3: dos frases nuevas en s07 (Amat deja el cargo en 1776 [Q]; la ejecución de Túpac Amaru en mayo de 1781 en la plaza del Cuzco [EXT]), toma nueva de s07 (92,8 s) y los hitos h-amat-deja-1776 y h-ejecucion-1781; el episodio, a 1183,5 s.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_s06_s09_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/revision_s06_s09_2026-12-03.md) · [005-la-plata-y-el-mercurio/guion-v6.md](historia/videos/005-la-plata-y-el-mercurio/guion-v6.md) · [005-la-plata-y-el-mercurio/revision_manuscrito_v6.md](historia/videos/005-la-plata-y-el-mercurio/revision_manuscrito_v6.md) · [005-la-plata-y-el-mercurio/tomas_v6.md](historia/videos/005-la-plata-y-el-mercurio/tomas_v6.md) · [005-la-plata-y-el-mercurio/recursos_v8.md](historia/videos/005-la-plata-y-el-mercurio/recursos_v8.md) · [005-la-plata-y-el-mercurio/cuadros_a7_s06_s09.jpg](historia/videos/005-la-plata-y-el-mercurio/cuadros_a7_s06_s09.jpg) · [005-la-plata-y-el-mercurio/cuadros_a7b_s06_s07.jpg](historia/videos/005-la-plata-y-el-mercurio/cuadros_a7b_s06_s07.jpg)
- [x] **Ep. 1: música v2 montada por escena con las pistas de Suno** `e1i-ep1-musica-v2` — ✅ hecho
  - Entregable: Música por escena con entradas y salidas, ducking por frase calculado sobre la voz, silencio de «y perdió» limpio y tema anclado al negro final; mezcla de audio y tres extractos para revisar.
  - Depende de: `e1h-ep1-revision-s06-s09`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ≈ 33 min (agente Opus 5.5) · R ¿? · tokens ¿?
  - Nota: Subidas de 8 dB o más: 98 → 45 (26 sin clasificar, falta oído). Tema del canal provisional. La música queda 21–23 dB bajo la voz: falta declarar la excepción de ducking. Licencia de Suno [VERIFICAR]. Sin render de video.
  - Evidencia: [005-la-plata-y-el-mercurio/musica_v2_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/musica_v2_2026-12-03.md) · [005-la-plata-y-el-mercurio/musica_v2.json](historia/videos/005-la-plata-y-el-mercurio/musica_v2.json) · [scripts/mezcla_audio.py](historia/scripts/mezcla_audio.py)
- [x] **Ep. 1: seis piezas flojas de recursos v7 regeneradas** `e1j-ep1-expresiones-regeneradas` — ✅ hecho
  - Entregable: Viejo minero, corregidor, Escobedo retirado, Felipe IV 02, Castelldosrius 04 y 05 y el comprador de 1633, recortadas, en R2 y documentadas.
  - Depende de: `e1h-ep1-revision-s06-s09`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ≈ 26 min (agente Opus 5.5) · R ¿? · tokens ¿?
  - Nota: 7 generaciones. Siguen sin integrar en las escenas (tanda 2 del motor).
  - Evidencia: [005-la-plata-y-el-mercurio/recursos_v7.md](historia/videos/005-la-plata-y-el-mercurio/recursos_v7.md) · [005-la-plata-y-el-mercurio/recortar_v7.py](historia/videos/005-la-plata-y-el-mercurio/recortar_v7.py) · [005-la-plata-y-el-mercurio/medidas_v7.json](historia/videos/005-la-plata-y-el-mercurio/medidas_v7.json)
- [x] **Motor A7: sellos, texto y riel con memoria** `e1k-ep1-motor-a7-sellos-texto-riel` — ✅ hecho
  - Entregable: Sellos con parche de papel y cuatro clases por forma (rojo solo para IMPUNE); cifras alineadas, letra chica mayor y más oscura, entrada por tipo de dato y un énfasis por cartel; el riel muestra las dos fechas anteriores y los años entre ellas. Dirección §24.
  - Depende de: `e1h-ep1-revision-s06-s09`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ≈ 44 min (agente Opus 5.5) · R ¿? · tokens ¿?
  - Nota: Solo cuadros sueltos (renderStill). Familias por nivel: solo muestra tras la bandera --familias, a la espera de Gerson. Abierto: letra chica ocre en ventana a 4,46:1; la entrada de REPARTO no se ve; el Ep. 2 necesita quitar el tono de sus sellos al regenerarse.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A7_motor_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/revision_A7_motor_2026-12-03.md) · [videos/DIRECCION_EXPEDIENTE.md](historia/videos/DIRECCION_EXPEDIENTE.md)
- [x] **Motor A7, tanda 2: luz de foco en el corcho, expresiones y ciclos de figuras como datos** `e1l-ep1-motor-a7-foco-expresiones-ciclos` — ✅ hecho
  - Entregable: S.foco, S.expresion y ciclos con cadencia y semilla en el motor; aplicados al Ep. 1 (recursos v7 integrados); familias por nivel descartadas por Gerson. Dirección §25.
  - Depende de: `e1k-ep1-motor-a7-sellos-texto-riel`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Solo cuadros sueltos. Abierto: expresiones de s07, cuenta 1776→1781 y tira de fuente en s07, dos gestos de Castelldosrius fuera de cuadro, la sombra del foco se nota poco en cuadro fijo.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A7_motor2_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/revision_A7_motor2_2026-12-03.md) · [videos/DIRECCION_EXPEDIENTE.md](historia/videos/DIRECCION_EXPEDIENTE.md)
- [x] **Ep. 1 v6.3: año de salida de Amat y fecha de la ejecución de Túpac Amaru, con fuentes complementarias** `e1m-ep1-v63-amat-tupac` — ✅ hecho
  - Entregable: Dos frases nuevas en la ESC 7, cotejadas y regrabadas; hitos h-amat-deja-1776 y h-ejecucion-1781; fuentes fuera de Quiroz documentadas; música de s07 reajustada.
  - Depende de: `e1h-ep1-revision-s06-s09`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Aprobado por Gerson el 3 dic. El episodio queda en 19:44. Falta dibujar la cuenta y la tira de fuente en el riel.
  - Evidencia: [005-la-plata-y-el-mercurio/fuentes_amat_tupac_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/fuentes_amat_tupac_2026-12-03.md) · [005-la-plata-y-el-mercurio/guion-v6.md](historia/videos/005-la-plata-y-el-mercurio/guion-v6.md) · [005-la-plata-y-el-mercurio/revision_manuscrito_v6.md](historia/videos/005-la-plata-y-el-mercurio/revision_manuscrito_v6.md)
- [x] **Motor A7, tandas 3 y 4: cuenta 1776–1781, foco más visible, lentes por ángulo, mula terca, soles de hoy y referencias chicas** `e1n-ep1-motor-a7-tandas-3-4` — ✅ hecho
  - Entregable: Cuenta y tira de fuente en la ESC 7; expresiones de la ESC 7; luz de foco reforzada; utilería después de los gestos y lentes por pose; equivalencias en soles con nota al pie (ESC 2, 4, 6 y 8); referencia bibliográfica al 50 % en la esquina. Dirección §24.8, §25.7 y §26.
  - Depende de: `e1l-ep1-motor-a7-foco-expresiones-ciclos`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R 146 s en contenedor · tokens ¿?
  - Nota: render_s: dos fragmentos de 30 s a media escala (61 s el de s08 y 85 s el de s07). Abierto: 16 referencias por debajo de 13 px con la cámara lejos; soles sin montar en ESC 0 y ESC 3 por falta de respiro; plano nuevo en s10 para Pezuela.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_A7_motor2_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/revision_A7_motor2_2026-12-03.md) · [005-la-plata-y-el-mercurio/equivalencia_pesos_soles_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/equivalencia_pesos_soles_2026-12-03.md) · [videos/DIRECCION_EXPEDIENTE.md](historia/videos/DIRECCION_EXPEDIENTE.md)
- [x] **Ep. 1: efectos y ambientes montados por escena (sonido v2)** `e1o-ep1-sonido-v2-efectos-ambientes` — ✅ hecho
  - Entregable: Constructor de sonido anclado a la voz y a las ventanas: mesa seca con tono de sala, mundo que entra con la cámara, crujido de la roca como motivo (mita, roca, derrumbe), sellos iguales en la ESC 8; efectos genéricos pasados a sonidos de Higgsfield; capa de ambientes en la mezcla de medición; bucles que arrancan al abrir su ventana.
  - Depende de: `e1i-ep1-musica-v2`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Huecos de silencio digital: 34 → 1 (el silencio deliberado de «y perdió», intacto). Sin render de video: falta oír en render si el tono de sala hace clic al dar la vuelta en s06, s08 y s09. Faltan en la biblioteca: destello del oro, quintales de azogue, murmullo del juicio, rebuzno de la mula, lentes que caen, gorra, barreta, la pella, la muela, el ala del cuervo y el oleaje de la ESC 1. Licencias [VERIFICAR].
  - Evidencia: [005-la-plata-y-el-mercurio/sonido_v2_2026-12-03.md](historia/videos/005-la-plata-y-el-mercurio/sonido_v2_2026-12-03.md) · [005-la-plata-y-el-mercurio/sonido_v2.json](historia/videos/005-la-plata-y-el-mercurio/sonido_v2.json) · [005-la-plata-y-el-mercurio/sonido_construir.py](historia/videos/005-la-plata-y-el-mercurio/sonido_construir.py) · [scripts/sonido_spotting.py](historia/scripts/sonido_spotting.py)
- [x] **Ep. 1 · Apuntes de Gerson sobre los dos primeros minutos (G1–G13)** `e1-revision-gerson-2026-12-05` — ✅ hecho
  - Entregable: Gancho reescrito, voz de la ESC 0, línea de tiempo clara, composición de la ESC 1 y frase importante a pantalla completa.
  - Prevista: — · Real: 2026-12-05
  - Tiempo: H ¿? · A ¿? · R 674 s en contenedor de la sesión · tokens ¿?
  - Nota: G1–G13 aplicados en s00–s01; muestra 0:00–2:15 entregada (historia/out/ep1-muestra-revision-G-0000-0215.mp4, fuera de git). Pendiente de Gerson: tres preguntas (¿A quién perjudicó? no se responde), «pararlo» en ESC 8, libro de cuentas de fraudes.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_gerson_2026-12-05.md](historia/videos/005-la-plata-y-el-mercurio/revision_gerson_2026-12-05.md) · [005-la-plata-y-el-mercurio/revision_gerson_2026-12-05_aplicada.md](historia/videos/005-la-plata-y-el-mercurio/revision_gerson_2026-12-05_aplicada.md) · [005-la-plata-y-el-mercurio/gancho_v61_2026-12-05.md](historia/videos/005-la-plata-y-el-mercurio/gancho_v61_2026-12-05.md)
- [x] **Ep. 1 · Segunda y tercera ronda de apuntes de Gerson (H1–H7, I1–I9) y música continua de la serie** `e1-revision-gerson-2026-12-05-hi` — ✅ hecho
  - Entregable: Pregunta central nueva, expediente de Vega, regreso de 1744, corruptela con voz, cadena criollo-juez, Castelldosrius con los puntos unidos (fe del Escribano), «¿Cuánto dinero se llevó?», ESC 8 con la pregunta nueva y música de punta a punta desde la biblioteca común.
  - Depende de: `e1-revision-gerson-2026-12-05`
  - Prevista: — · Real: 2026-12-05
  - Tiempo: H ¿? · A ¿? · R 5035 s en contenedor de la sesión · tokens ¿?
  - Nota: Voz nueva de s00, s01, s02 (respiro), s03 y s08. Imagen y música montadas; sin render (Gerson pidió no renderizar todavía). Decididos por Gerson: silencio de s06 se queda, ducking 20–24 dB, corruptela en el corcho, ficha antes de «su premio». Reglas de composición en pantalla escritas (manual, rejilla y comprobador de avisos); falta aplicarlas a s00–s03 según la auditoría.  Composición de s00–s03 corregida (Lima, Pisco, Quito, Vega, Felipe IV, actas) y riel de tiempo de todo el episodio con rótulos de abajo (cuadros fijos revisados, sin render). Antes de la muestra: dos respiros de 1,5 s en la ESC 3 (misma toma), sello de la ESC 8 en la pausa y efectos bajados bajo la voz. Muestra v8 renderizada en el contenedor el 2026-12-05 (GitHub Actions respondió 403 al lanzarla): 21:35, 720p, 64 MB, −16,2 LUFS, historia/out/muestra-ep1/ep1-v8-muestra.mp4 fuera de git (script: historia/scripts/muestra_50mb.sh); se sigue en otra cuenta desde historia/videos/005-la-plata-y-el-mercurio/RETOMAR_EP1.md; render 4494 s y total con compresión 5035 s, para escuchar los cruces de música y la ESC 8 completa. Cerrada al entregar la muestra v8; la revisión de Gerson sobre ella sigue en e1-revision-v8-2026-12-05.
  - Evidencia: [005-la-plata-y-el-mercurio/revision_gerson_2026-12-05b.md](historia/videos/005-la-plata-y-el-mercurio/revision_gerson_2026-12-05b.md) · [005-la-plata-y-el-mercurio/revision_gerson_2026-12-05c.md](historia/videos/005-la-plata-y-el-mercurio/revision_gerson_2026-12-05c.md) · [005-la-plata-y-el-mercurio/revision_gerson_2026-12-05_HI_aplicada.md](historia/videos/005-la-plata-y-el-mercurio/revision_gerson_2026-12-05_HI_aplicada.md) · [005-la-plata-y-el-mercurio/musica_v3_2026-12-05.md](historia/videos/005-la-plata-y-el-mercurio/musica_v3_2026-12-05.md) · [musica/BIBLIOTECA.md](historia/musica/BIBLIOTECA.md) · [videos/COMPOSICION_PANTALLA.md](historia/videos/COMPOSICION_PANTALLA.md) · [005-la-plata-y-el-mercurio/auditoria_composicion_2026-12-05.md](historia/videos/005-la-plata-y-el-mercurio/auditoria_composicion_2026-12-05.md) · [005-la-plata-y-el-mercurio/auditoria_riel_2026-12-05.md](historia/videos/005-la-plata-y-el-mercurio/auditoria_riel_2026-12-05.md) · [005-la-plata-y-el-mercurio/RETOMAR_EP1.md](historia/videos/005-la-plata-y-el-mercurio/RETOMAR_EP1.md) · [scripts/muestra_50mb.sh](historia/scripts/muestra_50mb.sh)
- [ ] **Ep. 1 · Revisión de Gerson de la muestra v8 y corcho bajo el riel en la ESC 5, 6 y 8** `e1-revision-v8-2026-12-05` — 🔄 en curso
  - Entregable: Apuntes de Gerson sobre la muestra v8 aplicados (revision_gerson_<fecha>.md) y ninguna pieza del corcho bajo el riel en la ESC 5 (10:17), la ESC 6 (11:21) y la ESC 8 (16:33–16:58).
  - Depende de: `e1-revision-gerson-2026-12-05-hi`
  - Prevista: — · Real: 2026-12-05 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Retomado en otra cuenta desde RETOMAR_EP1.md. Corcho bajo el riel cerrado en la ESC 5, 6 y 8 desde animatic_escenas.py, sin tocar el motor ni el empuje global: de 309,0 a 228,0 segundos-pieza (scripts/riel_bajo_mide.py, nuevo), cuadros a 1080p revisados; validar, tsc y reglas limpios; sin render. Faltan los apuntes de Gerson sobre la v8 y sus respuestas a la Parte D de NIVEL_EP1. En R2, 18 ventanas aplanadas del Ep. 1 no coinciden con la huella del manifiesto (se bajaron otras versiones): no se tocaron.
  - Evidencia: [005-la-plata-y-el-mercurio/auditoria_riel_2026-12-05.md](historia/videos/005-la-plata-y-el-mercurio/auditoria_riel_2026-12-05.md) · [005-la-plata-y-el-mercurio/riel_v8_antes_despues.jpg](historia/videos/005-la-plata-y-el-mercurio/riel_v8_antes_despues.jpg) · [scripts/riel_bajo_mide.py](historia/scripts/riel_bajo_mide.py)

### Episodio 0·3 · La deuda defraudada

- [ ] **Recursos vectoriales de la escena 1 «Las islas y el país» (objetos SVG para personajes PNG)** `e2-recursos-escena01` — 🔄 en curso
  - Entregable: historia/videos/003-la-deuda-defraudada/diseno/recursos-escena01/: dos originales de VectorCraft, 61 SVG por momento y pieza, hoja de contacto, dos composiciones de prueba, hoja de montaje, inventario y lista de imágenes para ChatGPT
  - Prevista: — · Real: 2026-11-17 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Dibujos entregados y revisados por el agente; falta la revisión de Gerson, generar los PNG de ChatGPT e integrar en Remotion.
  - Evidencia: [recursos-escena01/README.md](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena01/README.md) · [recursos-escena01/inventario.json](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena01/inventario.json) · [recursos-escena01/imagenes-chatgpt.md](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena01/imagenes-chatgpt.md) · [revision/contacto.png](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena01/revision/contacto.png)
- [ ] **Recursos vectoriales de la escena 2 «El recorrido de un reclamo» (pizarra, tiza, vale y documentos)** `e2-recursos-escena02` — 🔄 en curso
  - Entregable: historia/videos/003-la-deuda-defraudada/diseno/recursos-escena02/: dos originales de VectorCraft, 49 SVG por momento y pieza, hoja de contacto, dos composiciones de prueba, hoja de montaje, inventario y lista de imágenes para ChatGPT
  - Depende de: `e2-recursos-escena01`
  - Prevista: — · Real: 2026-11-17 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Dibujos entregados y revisados por el agente; falta la revisión de Gerson, generar los PNG de ChatGPT e integrar en Remotion.
  - Evidencia: [recursos-escena02/README.md](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena02/README.md) · [recursos-escena02/inventario.json](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena02/inventario.json) · [recursos-escena02/imagenes-chatgpt.md](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena02/imagenes-chatgpt.md) · [revision/contacto.png](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena02/revision/contacto.png)
- [ ] **Recursos vectoriales de la escena 3 «El expediente de Novoa» (despacho, folios del caso, rótulos y conectores)** `e2-recursos-escena03` — 🔄 en curso
  - Entregable: historia/videos/003-la-deuda-defraudada/diseno/recursos-escena03/: dos originales de VectorCraft, 82 SVG por momento y pieza, hoja de contacto, dos composiciones de prueba, hoja de montaje, inventario y lista de imágenes para ChatGPT
  - Depende de: `e2-recursos-escena02`
  - Prevista: — · Real: 2026-11-17 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Dibujos entregados y revisados por el agente; falta la revisión de Gerson (retratos o figuras para Echenique y Torrico; frase del storyboard sobre Torrico), generar los PNG de ChatGPT e integrar en Remotion.
  - Evidencia: [recursos-escena03/README.md](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena03/README.md) · [recursos-escena03/inventario.json](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena03/inventario.json) · [recursos-escena03/imagenes-chatgpt.md](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena03/imagenes-chatgpt.md) · [revision/contacto.png](historia/videos/003-la-deuda-defraudada/diseno/recursos-escena03/revision/contacto.png)
- [ ] **Guion del 0·3 escrito como locución completa, con el criterio del Escribidor Escribano** `e2-guion-locucion` — 🔄 en curso
  - Entregable: historia/videos/003-la-deuda-defraudada/guion.md: voz de las escenas 0 a 6, imagen, sonido y fuente por escena, decisiones de escritura, cambios que pide al storyboard y pendientes [VERIFICAR]; fuentes.md: datos nuevos con su página
  - Prevista: — · Real: 2026-11-19 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Tres actas del Escribano aplicadas (la última: 0 altas, 12 medias corregidas); falta el lector en frío y el visto bueno de Gerson, y resolver los [VERIFICAR].
  - Evidencia: [003-la-deuda-defraudada/guion.md](historia/videos/003-la-deuda-defraudada/guion.md) · [003-la-deuda-defraudada/fuentes.md](historia/videos/003-la-deuda-defraudada/fuentes.md)
- [ ] **Storyboard del 0·3 rehecho sobre la voz real (versión 2), revisado con dirección y estructura visual** `e2-storyboard-adaptado` — 🔄 en curso
  - Entregable: historia/videos/003-la-deuda-defraudada/storyboard.json (versión 2: revisión del anterior, sistema visual y 36 planos anclados a las frases de la voz), storyboard.py → storyboard.html y storyboard.md con métricas de lectura, repetición, cámara quieta, voz por escena y datos por minuto
  - Depende de: `e2-guion-locucion`, `e2-narracion`
  - Prevista: — · Real: 2026-11-19 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Propuesta del agente: falta la revisión de Gerson, el animatic de la escena 3 para comparar versiones A/B/C, y dibujar las piezas que el storyboard marca como faltantes (pila de vales, línea de 1852, página con huecos, flecha de adelantos, ficha de la abolición, bono y mancha del lavado, barcos en el horizonte).
  - Evidencia: [003-la-deuda-defraudada/storyboard.json](historia/videos/003-la-deuda-defraudada/storyboard.json) · [003-la-deuda-defraudada/storyboard.html](historia/videos/003-la-deuda-defraudada/storyboard.html) · [003-la-deuda-defraudada/storyboard.md](historia/videos/003-la-deuda-defraudada/storyboard.md)
- [ ] **Narración del 0·3 con ElevenLabs (Joder Jolines, eleven_v4), con emoción por frase y tiempos reales** `e2-narracion` — 🔄 en curso
  - Entregable: historia/public/videos/003-la-deuda-defraudada/voz/s00–s05.mp3 (9 min 28 s, −16 LUFS); narracion.json, narracion_tiempos.json y manuscrito.md con emoción, pausas y segundo de inicio de cada frase
  - Depende de: `e2-guion-locucion`
  - Prevista: — · Real: 2026-11-19 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Falta que Gerson la escuche (pronunciación de nombres, emoción, ritmo) antes de cuadrar los beats.
  - Evidencia: [003-la-deuda-defraudada/manuscrito.md](historia/videos/003-la-deuda-defraudada/manuscrito.md) · [003-la-deuda-defraudada/narracion_tiempos.json](historia/videos/003-la-deuda-defraudada/narracion_tiempos.json)
- [x] **Animatic de la escena 3 del 0·3 sobre la voz real: versiones A–D, auditoría E1–E6 y la F (presentación de personajes y un papel por dueño), en revisión de Gerson** `e2-animatic-s03` — ✅ hecho
  - Entregable: historia/laboratorio/muestras/16-animatic-novoa/ (código, README, INFORME, resultados/hoja.jpg y render-*.json); MP4 fuera de git en laboratorio/out/16-animatic-novoa/
  - Depende de: `e2-storyboard-adaptado`, `e2-narracion`
  - Prevista: — · Real: 2026-11-20 → 2026-11-21
  - Tiempo: H ¿? · A ¿? · R 874.8 s en contenedor · tokens ¿?
  - Evidencia: [16-animatic-novoa/INFORME.md](historia/laboratorio/muestras/16-animatic-novoa/INFORME.md) · [resultados/hoja.jpg](historia/laboratorio/muestras/16-animatic-novoa/resultados/hoja.jpg) · [resultados/versiones-D-E6.jpg](historia/laboratorio/muestras/16-animatic-novoa/resultados/versiones-D-E6.jpg) · [resultados/render-E6.json](historia/laboratorio/muestras/16-animatic-novoa/resultados/render-E6.json) · [resultados/render-F.json](historia/laboratorio/muestras/16-animatic-novoa/resultados/render-F.json)
- [x] **Tres papeles distintos para la escena 3 del 0·3 (carta de Elías, oficio del gobierno, recibo de Novoa), pedidos a ChatGPT** `e2-folios-s03` — ✅ hecho
  - Entregable: historia/videos/003-la-deuda-defraudada/diseno/prompts-chatgpt-folios-s03.md; imágenes obj-13 a obj-15 en la galería (fuera de git)
  - Depende de: `e2-animatic-s03`
  - Prevista: — · Real: 2026-11-21
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [diseno/prompts-chatgpt-folios-s03.md](historia/videos/003-la-deuda-defraudada/diseno/prompts-chatgpt-folios-s03.md) · [003-la-deuda-defraudada/fuentes.md](historia/videos/003-la-deuda-defraudada/fuentes.md)
- [ ] **Animatic de la escena 4 del 0·3 sobre la voz real, en dos partes (A: 4.1–4.3; B: 4.4–4.9), con el sistema de la escena 3** `e2-animatic-s04` — 🔄 en curso
  - Entregable: historia/laboratorio/muestras/17-animatic-s04/ y videos/003-la-deuda-defraudada/diseno/plan-animatic-s04.md; MP4 fuera de git
  - Depende de: `e2-animatic-s03`
  - Prevista: — · Real: 2026-11-21 → …
  - Tiempo: H ¿? · A ¿? · R 736.1 s en contenedor · tokens ¿?
  - Evidencia: [diseno/plan-animatic-s04.md](historia/videos/003-la-deuda-defraudada/diseno/plan-animatic-s04.md) · [17-animatic-s04/README.md](historia/laboratorio/muestras/17-animatic-s04/README.md) · [resultados/render-A.json](historia/laboratorio/muestras/17-animatic-s04/resultados/render-A.json) · [17-animatic-s04/INFORME.md](historia/laboratorio/muestras/17-animatic-s04/INFORME.md) · [resultados/render-A8.json](historia/laboratorio/muestras/17-animatic-s04/resultados/render-A8.json)
- [ ] **0·2 Saqueo patriota (episodio nuevo, Q pp. 130–144): guion con Escribidor y Escribano; renumeración de la serie (la deuda pasa a 0·3)** `e2b-saqueo-guion` — 🔄 en curso
  - Entregable: historia/videos/002-saqueo-patriota/guion.md
  - Prevista: — · Real: 2026-11-21 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [002-saqueo-patriota/guion.md](historia/videos/002-saqueo-patriota/guion.md)
- [ ] **0·2 Saqueo patriota: storyboard (con libras esterlinas en soles de hoy)** `e2b-saqueo-storyboard` — 🔄 en curso
  - Entregable: historia/videos/002-saqueo-patriota/storyboard.json, storyboard.md y storyboard.html
  - Depende de: `e2b-saqueo-guion`
  - Prevista: — · Real: 2026-11-21 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [002-saqueo-patriota/storyboard.html](historia/videos/002-saqueo-patriota/storyboard.html) · [002-saqueo-patriota/fuentes.md](historia/videos/002-saqueo-patriota/fuentes.md)
- [x] **Estructura escena por escena del arco de presentación (final del 0·1, 0·2, 0·3 partido en dos, ¿se puede medir?), con expedientes de fuentes y acta del Escribano** `e2-arco-estructura` — ✅ hecho
  - Entregable: historia/videos/arco-estructura.md y los expedientes en 002/diseno, 003/diseno y 000-quiroz/diseno
  - Depende de: `e2b-saqueo-guion`
  - Prevista: — · Real: 2026-11-21
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [videos/arco-estructura.md](historia/videos/arco-estructura.md) · [diseno/expediente.md](historia/videos/003-la-deuda-defraudada/diseno/expediente.md) · [diseno/expediente.md](historia/videos/002-saqueo-patriota/diseno/expediente.md) · [diseno/expediente-medir.md](historia/videos/000-quiroz/diseno/expediente-medir.md) · [videos/mapa-serie.md](historia/videos/mapa-serie.md)
- [ ] **Guiones del Prólogo (puente) y de los episodios 1 a 4, escritos con escribidor-escribano y diseno-y-animacion y revisados por el Escribano** `e2-arco-guiones` — ⛔ bloqueado
  - Entregable: historia/videos/005-la-plata-y-el-mercurio/guion.md, 002-saqueo-patriota/guion-v2.md, 003-la-deuda-defraudada/guion-v2.md, 004-el-lavado/guion.md y el puente de 001-el-hombre/guion.md
  - Depende de: `e2-arco-estructura`
  - Prevista: — · Real: 2026-11-21 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: Espera las decisiones de Gerson: recortes propuestos por el Escribano en cada episodio (el Ep. 3 tiene fe; los Ep. 1, 2 y 4 la tienen al aplicar los recortes) y las frases que son inferencia nuestra. Después: adaptar narracion_construir.py y storyboard a los guiones v2 y regenerar la voz.
  - Evidencia: [005-la-plata-y-el-mercurio/guion.md](historia/videos/005-la-plata-y-el-mercurio/guion.md) · [002-saqueo-patriota/guion-v2.md](historia/videos/002-saqueo-patriota/guion-v2.md) · [003-la-deuda-defraudada/guion-v2.md](historia/videos/003-la-deuda-defraudada/guion-v2.md) · [004-el-lavado/guion.md](historia/videos/004-el-lavado/guion.md)
- [x] **Animatic del Ep. 3 (guion v2) con el material de la galería y VectorCraft: voz eleven_v4, pieza Mesa, 7 imágenes de Higgsfield** `e2-animatic-ep3-v2` — ✅ hecho
  - Entregable: historia/videos/003-la-deuda-defraudada/escenas.json (8 escenas, 182 capas, 66 rótulos) + historia/src/escenas/Mesa + historia/out/ep3-animatic-A1.mp4 (fuera de git) + informe
  - Depende de: `e2-arco-guiones`
  - Prevista: — · Real: 2026-11-29
  - Tiempo: H ¿? · A ¿? · R 645 s en contenedor · tokens ¿?
  - Evidencia: [003-la-deuda-defraudada/escenas.json](historia/videos/003-la-deuda-defraudada/escenas.json) · [diseno/animatic-ep3-INFORME.md](historia/videos/003-la-deuda-defraudada/diseno/animatic-ep3-INFORME.md) · [003-la-deuda-defraudada/animatic_construir.py](historia/videos/003-la-deuda-defraudada/animatic_construir.py) · [Mesa/Escena.tsx](historia/src/escenas/Mesa/Escena.tsx)
- [x] **Auditoría YouTube de los guiones del Ep. 2, Ep. 3 y Ep. 4** `serie-auditoria-youtube-guiones-ep2-4` — ✅ hecho
  - Entregable: Una auditoría por guion: idea, gancho, caídas predichas, conceptos sin presentar, duración, títulos y rigor visible.
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Sin reescribir guiones. Ep. 2: la pregunta queda respondida a las 6:03 y no hay otra para la segunda mitad. Ep. 3: la paradoja del gancho no se responde en voz. Ep. 4: no se sostiene sin el Ep. 3.
  - Evidencia: [002-saqueo-patriota/auditoria_youtube_guion_2026-12-01.md](historia/videos/002-saqueo-patriota/auditoria_youtube_guion_2026-12-01.md) · [003-la-deuda-defraudada/auditoria_youtube_guion_2026-12-01.md](historia/videos/003-la-deuda-defraudada/auditoria_youtube_guion_2026-12-01.md) · [004-el-lavado/auditoria_youtube_guion_2026-12-01.md](historia/videos/004-el-lavado/auditoria_youtube_guion_2026-12-01.md)
- [x] **Bajar de R2 los recursos gráficos (Ep. 3 y Ep. 4)** `serie-recursos-r2-ep3-ep4` — ✅ hecho
  - Entregable: Las 136 imágenes del manifiesto en disco (64 del Ep. 3).
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: El Ep. 4 no tiene imágenes en R2: sus 10 imágenes de Higgsfield del inventario (unos 20 créditos) no se han generado y esperan el visto bueno de Gerson.
  - Evidencia: [recursos/manifiesto.json](historia/recursos/manifiesto.json)
- [x] **Ep. 2 Saqueo patriota: manuscrito v3 para voz y animatic (auditoría YouTube C1–C9 aplicada, pasadas de escribano, YouTube y animación, [VERIFICAR] cerrados con la bibliografía)** `e2-saqueo-manuscrito-v3` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/guion-v3.md y revision_manuscrito_v3.md
  - Depende de: `serie-auditoria-youtube-guiones-ep2-4`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [002-saqueo-patriota/guion-v3.md](historia/videos/002-saqueo-patriota/guion-v3.md) · [002-saqueo-patriota/revision_manuscrito_v3.md](historia/videos/002-saqueo-patriota/revision_manuscrito_v3.md) · [002-saqueo-patriota/fuentes.md](historia/videos/002-saqueo-patriota/fuentes.md)
- [x] **Ep. 2 Saqueo patriota: decisiones de Gerson sobre el v3, voz de ElevenLabs (10 tomas) y animatic A1 con la Mesa** `e2c-saqueo-voz-animatic-a1` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/revision_A1_2026-12-01.md + animatic_construir.py, escenas.json, musica_construir.py, narracion_tiempos.json, voz/*.mp3, subtitulos.es.srt
  - Depende de: `e2-saqueo-manuscrito-v3`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 1057 s en contenedor · tokens ¿?
  - Nota: Animatic A1 de 702,8 s (11:42,8, ffprobe); voz 676,6 s en 10 tomas sin regenerar (las 6 alertas REVISAR eran de transcripción, cotejadas con Scribe); narracion.py 197 s de pared; render a escala 0,5 de 1057 s (el primero, con siluetas, 1265 s). Decisiones de Gerson aplicadas al v3 y una sola vía de conversión (£1 ≈ 575 soles). Pendiente: cotejar 6 medallones y la licencia de Paroissien, pistas de Suno, revisión a mano de subtítulos, visto bueno de Gerson.
  - Evidencia: [002-saqueo-patriota/revision_A1_2026-12-01.md](historia/videos/002-saqueo-patriota/revision_A1_2026-12-01.md) · [002-saqueo-patriota/escenas.json](historia/videos/002-saqueo-patriota/escenas.json) · [002-saqueo-patriota/sustitutos_A1.json](historia/videos/002-saqueo-patriota/sustitutos_A1.json) · [002-saqueo-patriota/subtitulos.es.srt](historia/videos/002-saqueo-patriota/subtitulos.es.srt)
- [x] **Ep. 2 Saqueo patriota: animatic A2 con el corcho como eje (guion v4), toma 0 de s09 regrabada y recursos del expediente** `e2d-saqueo-animatic-a2` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/revision_A2_2026-12-01.md + animatic_construir.py, escenas.json, narracion_construir.py, musica_construir.py, recursos_A2.py, subtitulos.es.srt
  - Depende de: `e2c-saqueo-voz-animatic-a1`, `expediente-manuscritos`, `lab-19-mascotas`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 6033 s en contenedor · tokens ¿?
  - Nota: Animatic A2 de 798,3 s (13:18,3, ffprobe) a escala 0,5 (historia/out/ep2-a2.mp4, fuera de git). Render medido: 4708 s el completo (concurrency 4) + 1325 s para rehacer la ESC 9 tras corregir dos tramos en negro (+93 s de unión con ffmpeg). Voz: solo la toma 0 de s09 regenerada (eleven_v4); s00–s08 sin cambios y 28 pausas alargadas resueltas en el montaje (voz_respiros, 62,0 s). Higgsfield: 8 créditos medidos (677 → 669). Corcho de 87 piezas, 54 flechas, 8 actas, 4 hilos crudos. Falta: visto bueno de Gerson; subir recursos a R2; pendientes_compartidos_A2.md.
  - Evidencia: [002-saqueo-patriota/revision_A2_2026-12-01.md](historia/videos/002-saqueo-patriota/revision_A2_2026-12-01.md) · [002-saqueo-patriota/escenas.json](historia/videos/002-saqueo-patriota/escenas.json) · [002-saqueo-patriota/pendientes_compartidos_A2.md](historia/videos/002-saqueo-patriota/pendientes_compartidos_A2.md) · [002-saqueo-patriota/mascotas_A2.json](historia/videos/002-saqueo-patriota/mascotas_A2.json)
- [x] **Ep. 2 Saqueo patriota: animatic A3 sobre la línea de tiempo (guion v5 con los recortes de la fe; ocho tomas nuevas; motor compartido con el Ep. 1; dos carriles, dos bandos, 17 ventanas, 10 mascotas y coda)** `e2e-saqueo-animatic-a3` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/revision_A3_2026-12-02.md + animatic_construir.py + animatic_escenas.py + escenas.json + voz_palabras.json; historia/scripts/riel_motor.py; historia/out/ep2-a3.mp4 y ep2-a3-vista.mp4 (fuera de git)
  - Depende de: `e2d-saqueo-animatic-a2`, `e1e-ep1-animatic-a4`
  - Prevista: — · Real: 2026-12-02
  - Tiempo: H ¿? · A ¿? · R 2784 s en contenedor · tokens ¿?
  - Nota: 1008,37 s (16:48,4), 30 251 cuadros, medidos con ffprobe en el MP4 a escala 0,5 (A2: 798,3 s); −16,2 LUFS. render_s es la suma de los trece tramos de 2500 cuadros (concurrency 3; 2,76 s por segundo de video): el contenedor se reinició a mitad del primer render completo, que no se midió. Voz: ocho tomas regeneradas (eleven_v4), s05 y s07 conservadas; sin palabra equivocada confirmada por dos transcriptores. 314 anclas de voz comprobadas; el escenas.json del Ep. 1 sale idéntico con el motor compartido. Revisión visual del agente; sin ver por Gerson. 0 créditos de Higgsfield.
  - Evidencia: [002-saqueo-patriota/revision_A3_2026-12-02.md](historia/videos/002-saqueo-patriota/revision_A3_2026-12-02.md) · [002-saqueo-patriota/escenas.json](historia/videos/002-saqueo-patriota/escenas.json) · [002-saqueo-patriota/narracion_tiempos.json](historia/videos/002-saqueo-patriota/narracion_tiempos.json) · [002-saqueo-patriota/voz_palabras.json](historia/videos/002-saqueo-patriota/voz_palabras.json) · [002-saqueo-patriota/subtitulos.es.srt](historia/videos/002-saqueo-patriota/subtitulos.es.srt) · [002-saqueo-patriota/publicacion.md](historia/videos/002-saqueo-patriota/publicacion.md) · [scripts/riel_motor.py](historia/scripts/riel_motor.py)
- [x] **Dirección del expediente: corcho, flechas, acta, rostros y respiros** `serie-direccion-expediente` — ✅ hecho
  - Entregable: Documento de dirección con las ideas de Gerson, referencias guardadas y orden de trabajo.
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Cambia la dirección de toda la serie; el Ep. 1 y el Ep. 2 se rehacen con el corcho. Cuatro preguntas abiertas en §9.
  - Evidencia: [videos/DIRECCION_EXPEDIENTE.md](historia/videos/DIRECCION_EXPEDIENTE.md)
- [x] **Reparto del expediente: personajes y relaciones de los Ep. 1 a 4, clasificados por tipo de flecha** `serie-reparto-expediente` — ✅ hecho
  - Entregable: historia/videos/expediente/reparto.json, su README con los borradores del acta del Ep. 1 y del Ep. 2, y comprobar.py
  - Depende de: `serie-direccion-expediente`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Paso 2 de DIRECCION_EXPEDIENTE §10. 65 personas y 46 colectivos, 188 relaciones; comprobar.py sin errores. Propone cinco tipos de flecha (contrato, despojo, favor, golpe, antecedente) y el papel «testigo», pendientes de Gerson; 61 [VERIFICAR].
  - Evidencia: [expediente/reparto.json](historia/videos/expediente/reparto.json) · [expediente/README.md](historia/videos/expediente/README.md) · [expediente/comprobar.py](historia/videos/expediente/comprobar.py)
- [x] **Diseño del expediente en el laboratorio: corcho, flechas, acta, foto desde medallón, recortes y cameo del gato (muestra 18)** `lab-18-expediente` — ✅ hecho
  - Entregable: Piezas reutilizables en historia/src/components/expediente/ y ocho clips de la muestra 18 con su INFORME.md
  - Depende de: `serie-reparto-expediente`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 151.8 s en contenedor · tokens ¿?
  - Nota: Paso 3 de DIRECCION_EXPEDIENTE §10. Piezas Corcho, Flecha (once tipos con forma y color fijos), Acta, Foto, Recorte y Gato en src/components/expediente/; ocho clips (corcho 8 s, acta 12 s, el resto 5 s) sin parpadeos ni cuadros vacíos; render 151,8 s de pared los ocho finales (sin contar una primera pasada repetida). 001, 005 y 002 validan. Falta el visto bueno de Gerson: tabla de flechas, hervido al dibujar, sellos, fotos por programación y la exageración sobre Echenique.
  - Evidencia: [18-expediente/INFORME.md](historia/laboratorio/muestras/18-expediente/INFORME.md) · [expediente/](historia/src/components/expediente/) · [18-expediente/](historia/laboratorio/resultados/18-expediente/) · [18a-corcho/final-caliente.json](historia/laboratorio/resultados/18a-corcho/final-caliente.json)
- [x] **Ajustes aprobados de la muestra 18: sello SIN PENA REGISTRADA distinto de IMPUNE, corcho liso detrás de la lectura y pupilas del cuervo más chicas** `lab-18-ajustes` — ✅ hecho
  - Entregable: Acta.tsx y Corcho.tsx ajustados, pupilas_cuervo.py, seis clips rehechos y la sección «Ajustes aprobados (2026-12-01)» del INFORME.md
  - Depende de: `lab-18-expediente`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 130.7 s en contenedor · tokens ¿?
  - Nota: DIRECCION_EXPEDIENTE §13. Sello SIN PENA REGISTRADA en marrón rojizo #8a4b3e, punteado y doble filete fino (5,41:1 nominal; 4,20:1 medido en el cuadro). Corcho liso por defecto: veta fina 0,192 → 0,073 y halo de papel 4,24 → 4,91:1. Pupilas al 70 % del radio (0,36–0,39 → 0,25–0,28 del ojo), con -v2 al lado; falta subirlas a R2. Seis clips sin parpadeos; render 130,7 s de pared con otra carga en la máquina. Falta el visto bueno de Gerson.
  - Evidencia: [18-expediente/INFORME.md](historia/laboratorio/muestras/18-expediente/INFORME.md) · [18-expediente/contraste-corcho.json](historia/laboratorio/resultados/18-expediente/contraste-corcho.json) · [18a-corcho/final-ajustes.json](historia/laboratorio/resultados/18a-corcho/final-ajustes.json)
- [x] **Rostros del expediente (Ep. 1–4)** `expediente-rostros` — ✅ hecho
  - Entregable: 22 retratos de dominio público o CC, 18 medallones nuevos y 28 siluetas propias; 63 de 65 personas con imagen.
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 46 créditos de Higgsfield. Quedan por revisar licencias CC BY-SA (Castelldosrius, Guirior, La Mar, Vidal) y la procedencia de Tristán, Pezet y Osma.
  - Evidencia: [expediente/ROSTROS.md](historia/videos/expediente/ROSTROS.md)
- [x] **Manuscritos con el expediente: Ep. 1 v3, Ep. 2 v4, Ep. 3 v3, Ep. 4 v2** `expediente-manuscritos` — ✅ hecho
  - Entregable: Cuatro guiones reorganizados alrededor del corcho, con su revisión y decisiones para Gerson.
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Falta la pasada del escribano (fe) y las decisiones de Gerson.
  - Evidencia: [005-la-plata-y-el-mercurio/guion-v3.md](historia/videos/005-la-plata-y-el-mercurio/guion-v3.md) · [002-saqueo-patriota/guion-v4.md](historia/videos/002-saqueo-patriota/guion-v4.md) · [003-la-deuda-defraudada/guion-v3.md](historia/videos/003-la-deuda-defraudada/guion-v3.md) · [004-el-lavado/guion-v2.md](historia/videos/004-el-lavado/guion-v2.md)
- [x] **Ep. 3 · La deuda defraudada · Bloque A de guion y cotejo independiente** `ep3-bloque-a-guion-v4` — ✅ hecho
  - Entregable: Guion v4 de ocho escenas, fuentes por dato de voz y pantalla, acta de cotejo y lectura en frío.
  - Depende de: `expediente-manuscritos`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Pregunta en la primera frase. 212 frases de voz de hasta 21 palabras y 40 anclas de imagen cotejadas. El bloque B partirá de esta versión. Licencias comerciales pendientes de verificación antes de publicar.
  - Evidencia: [003-la-deuda-defraudada/guion-v4.md](historia/videos/003-la-deuda-defraudada/guion-v4.md) · [003-la-deuda-defraudada/fuentes.md](historia/videos/003-la-deuda-defraudada/fuentes.md) · [003-la-deuda-defraudada/revision_manuscrito_v4.md](historia/videos/003-la-deuda-defraudada/revision_manuscrito_v4.md)
- [x] **Ep. 3 · La deuda defraudada · Bloque B de línea de tiempo** `ep3-bloque-b-linea-v4` — ✅ hecho
  - Entregable: Línea de tiempo del guion v4 con 25 hitos fechados, fuentes por página y frases literales de voz. Recorrido de las ocho escenas.
  - Depende de: `ep3-bloque-a-guion-v4`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Se cotejaron las 18 menciones de años, las 11 vueltas a hitos anteriores y siete referencias de contexto. Los días documentados se distinguen de los plazos conocidos solo por mes. La sincronización en segundos corresponde a la toma del bloque D.
  - Evidencia: [003-la-deuda-defraudada/linea.json](historia/videos/003-la-deuda-defraudada/linea.json) · [003-la-deuda-defraudada/guion-v4.md](historia/videos/003-la-deuda-defraudada/guion-v4.md) · [003-la-deuda-defraudada/fuentes.md](historia/videos/003-la-deuda-defraudada/fuentes.md)
- [x] **Ep. 3 · La deuda defraudada · Retratos, siluetas y ciclos del guion v4** `ep3-bloque-c-imagenes-v4` — ✅ hecho
  - Entregable: 31 láminas de ChatGPT y 156 recortes para las ocho escenas. Nueve retratos con cuatro expresiones, seis siluetas con cuatro posturas y dieciséis ciclos de seis cuadros.
  - Depende de: `ep3-bloque-b-linea-v4`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Los 187 PNG se recuperaron de R2 y se compararon con su huella y el original local. Cada serie documenta los archivos, el prompt literal, las referencias, la fecha y las frases de voz de cada gesto. Sigue pendiente la verificación del uso comercial.
  - Evidencia: [003-la-deuda-defraudada/recursos_v4.md](historia/videos/003-la-deuda-defraudada/recursos_v4.md) · [003-la-deuda-defraudada/fuentes.md](historia/videos/003-la-deuda-defraudada/fuentes.md) · [recursos/manifiesto.json](historia/recursos/manifiesto.json)
- [x] **Ep. 3 · La deuda defraudada · Voz de Joder Jolines y cotejo del guion v4** `ep3-bloque-d-voz-v4` — ✅ hecho
  - Entregable: Ocho MP3 de Higgsfield, una toma continua por escena, con 15 min 22 s en total. Transcripción de las 2.283 palabras, tiempos de 212 frases y medición de los siete empalmes.
  - Depende de: `ep3-bloque-c-imagenes-v4`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Se usó Gerson prueba en Higgsfield con MiniMax. Los ocho archivos miden −16,0 LUFS a una décima. El mayor salto fue de 2,00 semitonos. La repetición de la escena 5 dejó su entrada en +1,70. El uso comercial de la voz queda pendiente de verificación.
  - Evidencia: [003-la-deuda-defraudada/voz_higgsfield_v4.md](historia/videos/003-la-deuda-defraudada/voz_higgsfield_v4.md) · [003-la-deuda-defraudada/cotejo_voz_v4.json](historia/videos/003-la-deuda-defraudada/cotejo_voz_v4.json) · [003-la-deuda-defraudada/narracion_tiempos.json](historia/videos/003-la-deuda-defraudada/narracion_tiempos.json) · [voz/s00.mp3](historia/public/videos/003-la-deuda-defraudada/voz/s00.mp3)
- [x] **Ep. 3 · La deuda defraudada · Música por escena, efectos y ambientes** `ep3-bloque-e-sonido-v4` — ✅ hecho
  - Entregable: Plan de sonido anclado a las ocho tomas del guion v4, cinco prompts de Suno y el tema del canal, 18 efectos y dos ambientes de Higgsfield.
  - Depende de: `ep3-bloque-d-voz-v4`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Los dos ambientes forman bucles de 62,5 s a −30 LUFS. El vale de Novoa queda en silencio durante 2 s y el tema del canal entra en el negro. Gerson genera la música en Suno. Las licencias de uso comercial siguen pendientes.
  - Evidencia: [003-la-deuda-defraudada/musica_suno_v4.md](historia/videos/003-la-deuda-defraudada/musica_suno_v4.md) · [003-la-deuda-defraudada/sonido_v4.md](historia/videos/003-la-deuda-defraudada/sonido_v4.md) · [003-la-deuda-defraudada/sonido_v4.json](historia/videos/003-la-deuda-defraudada/sonido_v4.json) · [higgsfield/amb-chincha.mp3](historia/public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-chincha.mp3)
- [x] **Las mascotas dentro del video: respiro del gato en un tramo duro del Ep. 2 y el gato y el cuervo en el corcho (muestra 19)** `lab-19-mascotas` — ✅ hecho
  - Entregable: Dos clips de 15 s con sonido (19a respiro, 19b corcho), ocho cuadros clave nuevos del gato y el cuervo, la sorpresa en negro, verde y ocre, Cuervo.tsx y Gato.tsx ampliado, e INFORME.md con la función de tono de cada aparición y la recomendación de cuántas por episodio
  - Depende de: `lab-18-ajustes`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 147.4 s en contenedor · tokens ¿?
  - Nota: DIRECCION_EXPEDIENTE §14 y §15. Higgsfield: 4 créditos (697 → 693). Render: tramo del Ep. 2 62,7 s + finales 51,9 s (19a) y 32,8 s (19b), sin contar las repeticiones. Cada respiro con acción alarga la escena 5,0 s. Recomendación: presencia del cuervo en cada vuelta al corcho, 3–5 reacciones cortas, 1–2 respiros con acción y 1 sorpresa por episodio (≤ 12 s agregados). Falta el visto bueno de Gerson, subir los PNG nuevos a R2 y la prueba con otra persona.
  - Evidencia: [19-mascotas-en-el-video/INFORME.md](historia/laboratorio/muestras/19-mascotas-en-el-video/INFORME.md) · [18-expediente/RECURSOS.md](historia/laboratorio/muestras/18-expediente/RECURSOS.md) · [19a-respiro/final-caliente.json](historia/laboratorio/resultados/19a-respiro/final-caliente.json) · [19b-corcho-mascotas/final-caliente.json](historia/laboratorio/resultados/19b-corcho-mascotas/final-caliente.json)
- [x] **Piezas del expediente con lo que piden los manuscritos: CONTINÚA, acta abierta y de dos pasos, flecha acusada, varios rótulos y ramas, hilo crudo, tallas de exageración, sorpresa en ocre y RECREACIÓN** `lab-18-estados-nuevos` — ✅ hecho
  - Entregable: Acta.tsx, Flecha.tsx, Corcho.tsx (HiloCrudo), Recorte.tsx (Exageracion), Sorpresa.tsx y Recreacion.tsx; cinco clips (18h–18l) y la sección «Estados nuevos que piden los manuscritos» del INFORME.md de la muestra 18
  - Depende de: `lab-18-ajustes`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 109.3 s en contenedor · tokens ¿?
  - Nota: DIRECCION_EXPEDIENTE §14–15 y las pasadas de fe de los cuatro manuscritos. CONTINÚA en violeta de tampón con forma de banderín (8,63:1 nominal, 6,91:1 en el cuadro). selloDe() ahora reconoce sin_pena_registrada. Gato.tsx no se tocó: la sorpresa en ocre por defecto va en Sorpresa.tsx. Un parpadeo local en 18l (golpe de pegado sobre el semitono), observado y no corregido. Falta el visto bueno de Gerson.
  - Evidencia: [18-expediente/INFORME.md](historia/laboratorio/muestras/18-expediente/INFORME.md) · [18-expediente/contraste-nuevos.json](historia/laboratorio/resultados/18-expediente/contraste-nuevos.json) · [18h-acta-dos-pasos/final.json](historia/laboratorio/resultados/18h-acta-dos-pasos/final.json) · [18l-exageracion/final.json](historia/laboratorio/resultados/18l-exageracion/final.json)
- [x] **Dirección v2 del expediente en el laboratorio: línea de tiempo (riel en el mundo y de cuadro), corcho sin fin, anclas de voz, foco de flechas, dos bandos, cámara con profundidad, sombras con una sola luz, tres transiciones, arco de mascotas, utilería y expresión (muestra 20)** `lab-20-linea-de-tiempo` — ✅ hecho
  - Entregable: Un clip de 62,5 s con la voz del Ep. 1 (s04 y s06); piezas nuevas en historia/src/components/expediente/ (Linea, CorchoSinFin, Camara3D, sombras, Foco, Bandos, Escenario, Transiciones, Utileria) y cambios en Acta, Flecha y Corcho; leer_linea y resolver_anclas en scripts/expediente_lib.py; linea.json de ejemplo, plan.json, construir.py, INFORME.md con decisiones para Gerson y guía de uso, y RECURSOS.md; pasada B (riel arriba, encuadre cercano, recortes por hito, capas en Z, actas legibles): MuestraB.tsx, linea-b.json, plan-b.json, scripts/marcas_voz.py
  - Depende de: `lab-19-mascotas`, `e1d-ep1-animatic-a3`
  - Prevista: — · Real: 2026-12-01
  - Tiempo: H ¿? · A ¿? · R 360.4 s en contenedor · tokens ¿?
  - Nota: DIRECCION_EXPEDIENTE §17 y §18 (paso 2a). render_s: último render completo a escala 0,5 (67,3 s; 1,08 s por segundo de video) más el de 1080p (177,4 s; 2,84 s por segundo); hubo tres renders completos de corrección antes, sin contar. Higgsfield: 11,25 créditos (669 → 657,75). Almagre #7B2D18 y añil #3E5C9E: 0,220 OKLab entre sí, 0,198 en el peor caso de deficiencia cromática simulada; en gris apenas se distinguen, por eso van forma y palabra. El constructor falla si una pieza entra antes de su ancla de voz (probado). Falta el visto bueno de Gerson, la prueba con otra persona y llevar las piezas a la Mesa de los episodios. Pasada B (mismo día): Gerson pidió el riel en la parte superior y más detalle; clip de 77,0 s, 115,7 s de render a escala 0,5 (1,50 s por segundo; sumado a render_s), 2 créditos más (657,75 → 655,75). La B no se midió a 1080p.
  - Evidencia: [20-linea-de-tiempo/INFORME.md](historia/laboratorio/muestras/20-linea-de-tiempo/INFORME.md) · [20-linea-de-tiempo/RECURSOS.md](historia/laboratorio/muestras/20-linea-de-tiempo/RECURSOS.md) · [20-linea-de-tiempo/bandos.json](historia/laboratorio/muestras/20-linea-de-tiempo/bandos.json) · [20-linea-de-tiempo/tiempos.json](historia/laboratorio/muestras/20-linea-de-tiempo/tiempos.json) · [20-linea-de-tiempo/previa-caliente.json](historia/laboratorio/resultados/20-linea-de-tiempo/previa-caliente.json) · [20-linea-de-tiempo/final-caliente.json](historia/laboratorio/resultados/20-linea-de-tiempo/final-caliente.json) · [20-linea-de-tiempo/revision.json](historia/laboratorio/resultados/20-linea-de-tiempo/revision.json) · [20b-linea-de-tiempo/previa-caliente.json](historia/laboratorio/resultados/20b-linea-de-tiempo/previa-caliente.json) · [20b-linea-de-tiempo/revision.json](historia/laboratorio/resultados/20b-linea-de-tiempo/revision.json)
- [x] **Fondos vivos, cifras hechas cantidad y mascotas con ciclo en el laboratorio (muestra 21): 15 variantes de 5 s con el costo de render de cada una** `lab-21-fondos-vivos` — ✅ hecho
  - Entregable: historia/laboratorio/muestras/21-fondos-vivos/ (Muestra.tsx, construir.py, plan.json, INFORME.md); funciones nuevas en historia/scripts/riel_piezas.py; historia/laboratorio/resultados/21-fondos-vivos/hoja.jpg
  - Depende de: `lab-20-linea-de-tiempo`
  - Prevista: — · Real: 2026-12-02 → 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Tiempos de pared por variante en el INFORME (7,7 a 19,1 s por 150 cuadros a escala 0,5); no se sumaron como render_s porque dos variantes se renderizaron dos veces y la primera incluye el arranque en frío. Sin medir a 1080p ni memoria. Revisión visual del agente; sin ver por Gerson.
  - Evidencia: [21-fondos-vivos/INFORME.md](historia/laboratorio/muestras/21-fondos-vivos/INFORME.md) · [21-fondos-vivos/hoja.jpg](historia/laboratorio/resultados/21-fondos-vivos/hoja.jpg)
- [x] **Ep. 2 Saqueo patriota: plan de música por escena (guion v5) según la auditoría de sonido §9 y REGLAS_SUNO** `e2f-saqueo-musica-plan` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/musica_plan_v1_2026-12-03.md; nota en historia/musica/prompts-suno-ep1-a-ep4.md §4
  - Depende de: `serie-auditoria-sonido-ep1-ep2`, `e2e-saqueo-animatic-a3`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Plan sobre el papel, anclado a frases de la voz: no se montó música (el motor sigue cambiando). Auditado con audiovision-2: el desplome de s05 pasa a tension para reservar los acordes de golpe al pico de s07. Pistas nuevas de Suno: ninguna (regla 16); faltan generar ep2-tension, ep2-respiro, ep2-golpe, ep2-cierre y tema-canal, con stems de tension y golpe. ep2-recorrido_v1 no se escuchó (sin acceso al Drive). Licencia de Suno [VERIFICAR antes de publicar].
  - Evidencia: [002-saqueo-patriota/musica_plan_v1_2026-12-03.md](historia/videos/002-saqueo-patriota/musica_plan_v1_2026-12-03.md)
- [x] **Ep. 2 Saqueo patriota: recursos v7 (expresiones por personaje, siluetas con postura y ciclos de figuras) con el método del Ep. 1** `e2g-saqueo-recursos-v7` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/recursos_v7.md, recortar_v7.py y fuentes.md; imágenes en R2
  - Depende de: `e2e-saqueo-animatic-a3`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 22 hojas de Higgsfield (gpt_image_2_6) → 126 piezas: 56 bustos de 12 personajes, 26 medallones de silueta y 44 cuadros de 6 ciclos; 56,5 créditos (por tarifa y por saldo: 2936,18 → 2879,68). Subidas a R2 (Sin subir: 0). Sin aprobar por Gerson ni montadas; licencia de Higgsfield [VERIFICAR antes de publicar].
  - Evidencia: [002-saqueo-patriota/recursos_v7.md](historia/videos/002-saqueo-patriota/recursos_v7.md) · [002-saqueo-patriota/recortar_v7.py](historia/videos/002-saqueo-patriota/recortar_v7.py) · [002-saqueo-patriota/medidas_v7.json](historia/videos/002-saqueo-patriota/medidas_v7.json) · [002-saqueo-patriota/contactos_v7_expresiones.jpg](historia/videos/002-saqueo-patriota/contactos_v7_expresiones.jpg) · [002-saqueo-patriota/contactos_v7_ciclos.jpg](historia/videos/002-saqueo-patriota/contactos_v7_ciclos.jpg) · [002-saqueo-patriota/fuentes.md](historia/videos/002-saqueo-patriota/fuentes.md) · [recursos/manifiesto.json](historia/recursos/manifiesto.json)
- [x] **Ep. 2 Saqueo patriota: recursos v8 (las imágenes que seguían con sustituto: abogado de la Corona, Olmedo y Paredes, recorte de 1823, sombreros del consignatario)** `e2m-saqueo-recursos-v8` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/recursos_v8.md, recortar_v8.py y fuentes.md (Recursos v8); imágenes en R2
  - Depende de: `e2g-saqueo-recursos-v7`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Inventario: el A3 ya tenía en R2 todo lo que nombra y el guion v6 no pide imágenes nuevas; faltaban 4 piezas con sustituto o ficha sin foto. 3 hojas de Higgsfield (gpt_image_2_6, 2k) → 11 piezas (6 medallones de silueta, 2 recortes de periódico, 3 sombreros de papel); 6 créditos de un tope de 120, medidos por transacciones (3 × GPT Image 2.6 a −2) y por saldo (2654,17 → 2648,17). Un recorte con anacronismo (torre tipo Big Ben) se descartó y se regeneró. Subidas a R2 (Sin subir: 0). Sin montar (sesión «pantalla») ni aprobar por Gerson; licencia de Higgsfield [VERIFICAR antes de publicar].
  - Evidencia: [002-saqueo-patriota/recursos_v8.md](historia/videos/002-saqueo-patriota/recursos_v8.md) · [002-saqueo-patriota/recortar_v8.py](historia/videos/002-saqueo-patriota/recortar_v8.py) · [002-saqueo-patriota/medidas_v8.json](historia/videos/002-saqueo-patriota/medidas_v8.json) · [002-saqueo-patriota/contactos_v8.jpg](historia/videos/002-saqueo-patriota/contactos_v8.jpg) · [002-saqueo-patriota/fuentes.md](historia/videos/002-saqueo-patriota/fuentes.md) · [recursos/manifiesto.json](historia/recursos/manifiesto.json)
- [x] **Ep. 2 Saqueo patriota: voz completa del guion v6 con «Joder Jolines» de Higgsfield (cierre A de s01 contra el salto de tono s01→s02)** `e2h-saqueo-voz-s01-s02` — ✅ hecho
  - Entregable: historia/public/videos/002-saqueo-patriota/voz/*.mp3, narracion_tiempos.json, voz_palabras.json y voz_higgsfield_v6_2026-12-03.md
  - Depende de: `serie-auditoria-sonido-ep1-ep2`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Por decisión de Gerson (2026-12-03), la voz va con el clon «Joder Jolines» de Higgsfield hasta ver el render. 12 tramos, 80,96 créditos (transacciones de Higgsfield), 978,96 s. El salto s01→s02 baja de −3,7 a −2,5 st; el mayor queda en s08→s09 (−3,1 st). Las tomas de ElevenLabs v5 quedan en el historial de git.
  - Evidencia: [002-saqueo-patriota/voz_higgsfield_v6_2026-12-03.md](historia/videos/002-saqueo-patriota/voz_higgsfield_v6_2026-12-03.md) · [002-saqueo-patriota/prueba_voz_higgsfield_2026-12-03.md](historia/videos/002-saqueo-patriota/prueba_voz_higgsfield_2026-12-03.md) · [002-saqueo-patriota/narracion_higgsfield.py](historia/videos/002-saqueo-patriota/narracion_higgsfield.py) · [002-saqueo-patriota/medir_tono.py](historia/videos/002-saqueo-patriota/medir_tono.py) · [002-saqueo-patriota/guion-v6.md](historia/videos/002-saqueo-patriota/guion-v6.md) · [002-saqueo-patriota/narracion_tiempos.json](historia/videos/002-saqueo-patriota/narracion_tiempos.json)
- [x] **Ep. 2 Saqueo patriota: vista previa del animatic A4 con la voz de Higgsfield (guion v6), menos de 50 MB** `e2j-saqueo-vista-higgsfield` — ✅ hecho
  - Entregable: historia/out/002-saqueo-patriota-hf-vista.mp4 (fuera de git): 960×540, 17:30, 46,5 MB, −16,0 LUFS
  - Depende de: `e2h-saqueo-voz-s01-s02`, `e2i-saqueo-revision-guion-v5`
  - Prevista: — · Real: 2026-12-03 → 2026-12-04
  - Tiempo: H ¿? · A ¿? · R 2493 s en contenedor · tokens ¿?
  - Nota: Render por tramos de 2500 cuadros (--scale=0.5, --concurrency=2), 13 tramos en 2493 s, y unión a dos pasadas (247 kb/s de video). Un render entero a 1080p iba a 2 cuadros/s y se abandonó al 43 %; un reinicio del contenedor cortó el primer intento por tramos. Incluye el A4 de la sesión «pantalla». A 540p no se leen las referencias chicas.
  - Evidencia: [002-saqueo-patriota/escenas.json](historia/videos/002-saqueo-patriota/escenas.json) · [002-saqueo-patriota/animatic_escenas.py](historia/videos/002-saqueo-patriota/animatic_escenas.py) · [002-saqueo-patriota/linea_comprobar.py](historia/videos/002-saqueo-patriota/linea_comprobar.py)
- [x] **Ep. 2 Saqueo patriota: mapa de apertura (Londres, octubre de 1822), saltos de cuadro en los cortes, gancho y auditoría de carteles** `e2l-saqueo-mapa-saltos-carteles` — ✅ hecho
  - Entregable: Mapa en s00; saltos de s02, s05 y s07 resueltos en datos; salto_cortes_2026-12-04.md; gancho_youtube_2026-12-04.md; auditoria_carteles_2026-12-04.md (tres tramos) y 43 correcciones de pantalla más 13 cifras metidas en su barra
  - Depende de: `e2j-saqueo-vista-higgsfield`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Saltos medidos con cuadros sueltos y correlación de fase: en el corte, 0 px de desplazamiento tras quitar la anticipación a las tomas que abren escena (antes, unos 225 px). Lo que toca al motor (anticipación con en < 0,4 s, barrida del acta, corte de la palabra clave) queda propuesto a la sesión del motor. Auditoría: 421 cuadros a 1080p cada 2,5 s; 15–17 rótulos nuevos por minuto y hasta 13 legibles a la vez. Quedan para Gerson el gancho, el cierre (pared de papelitos), la densidad y los [VERIFICAR] de la auditoría.
  - Evidencia: [002-saqueo-patriota/salto_cortes_2026-12-04.md](historia/videos/002-saqueo-patriota/salto_cortes_2026-12-04.md) · [002-saqueo-patriota/gancho_youtube_2026-12-04.md](historia/videos/002-saqueo-patriota/gancho_youtube_2026-12-04.md) · [002-saqueo-patriota/animatic_escenas.py](historia/videos/002-saqueo-patriota/animatic_escenas.py) · [002-saqueo-patriota/auditoria_carteles_2026-12-04.md](historia/videos/002-saqueo-patriota/auditoria_carteles_2026-12-04.md)
- [x] **Ep. 2 Saqueo patriota: revisión del guion v5 con el escribano, cotejo independiente contra Quiroz y rótulos del riel con [VERIFICAR]** `e2i-saqueo-revision-guion-v5` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/revision_A_guion_2026-12-03.md, revision_escribano_v5_2026-12-03.md, revision_cotejo_v5_2026-12-03.md, verificar_riel_2026-12-03.md; linea.json y fuentes.md
  - Depende de: `e2e-saqueo-animatic-a3`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Escribano: 34 hallazgos (3 altos). Cotejo: ninguna cifra, fecha ni nombre de la voz contradice el libro; 17 problemas (5 medios). Riel: 3 de 10 [VERIFICAR] cerrados con página (Witt, Pickett, procurador general); 7 siguen, y las tres imágenes (Cochrane, bolsa, pabellón) siguen sin cotejo: desde la sesión no se abrieron Commons ni otras fuentes web. guion-v5.md no se tocó: los cambios de voz esperan a Gerson y a ElevenLabs, y los de pantalla, a que se libere animatic_escenas.py.
  - Evidencia: [002-saqueo-patriota/revision_A_guion_2026-12-03.md](historia/videos/002-saqueo-patriota/revision_A_guion_2026-12-03.md) · [002-saqueo-patriota/revision_escribano_v5_2026-12-03.md](historia/videos/002-saqueo-patriota/revision_escribano_v5_2026-12-03.md) · [002-saqueo-patriota/revision_cotejo_v5_2026-12-03.md](historia/videos/002-saqueo-patriota/revision_cotejo_v5_2026-12-03.md) · [002-saqueo-patriota/verificar_riel_2026-12-03.md](historia/videos/002-saqueo-patriota/verificar_riel_2026-12-03.md)
- [x] **Ep. 2 Saqueo patriota: rigor — cerrar con Quiroz los [VERIFICAR] de linea.json, correcciones de pantalla del escribano y cotejo de las tres imágenes** `e2l-saqueo-rigor` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/rigor_2026-12-03.md, correcciones_pantalla_2026-12-03.md; linea.json y fuentes.md
  - Depende de: `e2i-saqueo-revision-guion-v5`
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 15 [VERIFICAR] siguen abiertos: Quiroz no da esos años y la red de la sesión bloqueó todas las fuentes web (Commons, Fénix, Cambridge, archive.org), así que cada uno lleva la cita nueva y la fuente que haría falta. Corregidas 4 páginas de fuente y quitada la flecha del juicio. Correcciones de pantalla entregadas a la sesión «pantalla». Las tres imágenes siguen sin cotejo (la candidata para Cochrane es la mezzotinta de Turner de 1809, sin licencia leída).
  - Evidencia: [002-saqueo-patriota/rigor_2026-12-03.md](historia/videos/002-saqueo-patriota/rigor_2026-12-03.md) · [002-saqueo-patriota/correcciones_pantalla_2026-12-03.md](historia/videos/002-saqueo-patriota/correcciones_pantalla_2026-12-03.md) · [002-saqueo-patriota/linea.json](historia/videos/002-saqueo-patriota/linea.json) · [002-saqueo-patriota/fuentes.md](historia/videos/002-saqueo-patriota/fuentes.md)
- [x] **Ep. 2 Saqueo patriota: animatic al día con el motor A7 (avisos de §24, gestos y ciclos v7, sellos por clase, referencias en la esquina)** `e2k-saqueo-pantalla-a7` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/animatic_escenas.py, animatic_construir.py, escenas.json, música a3 y revision_A4_pantalla_2026-12-03.md
  - Depende de: `e2g-saqueo-recursos-v7`, `e2i-saqueo-revision-guion-v5`
  - Prevista: — · Real: 2026-12-03 → 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Constructor: de 73 a 65 avisos, sin errores; 335 anclas (antes 314); 17:29,9 (+3,2 s de respiro en s08). 23 gestos v7 en 17 fotos, 6 ciclos v7, luz de foco en s02, referencias de ventana a la esquina, sellos sin tono (La Mar pasa de «represalia» a «estado»), correcciones 1, 2, 3 y 5 de la sesión «rigor». De los 62 avisos de referencias, 57 son piezas de escenas anteriores medidas en planos generales (medida del motor) y 6 del tablero del Ep. 1. Hojas de cuadros antes/después cada 3 s (350 + 350, renderStill); sin MP4. Abierto para el motor: medida de referencias por escena y caras_v7.json para gestos bajo lentes.
  - Evidencia: [002-saqueo-patriota/revision_A4_pantalla_2026-12-03.md](historia/videos/002-saqueo-patriota/revision_A4_pantalla_2026-12-03.md) · [002-saqueo-patriota/contactos_a4_antes_despues.jpg](historia/videos/002-saqueo-patriota/contactos_a4_antes_despues.jpg) · [002-saqueo-patriota/animatic_escenas.py](historia/videos/002-saqueo-patriota/animatic_escenas.py) · [002-saqueo-patriota/escenas.json](historia/videos/002-saqueo-patriota/escenas.json)
- [x] **Ep. 5 El contrato Dreyfus (tramo IV, 1860–1879): expediente y manuscrito v1** `e5-manuscrito-tramo-iv` — ✅ hecho
  - Entregable: Carpeta historia/videos/006-el-contrato-dreyfus/ solo con documentos: expediente del cap. 3 de Quiroz con páginas y la cuenta del tramo (A.3/A.4), guion v1, pasadas independientes del escribano y de cotejo, fuentes.md y glosario.txt.
  - Prevista: — · Real: 2026-12-03
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Guion v1.1: 9 escenas, 2228 palabras, ≈ 14:21 de voz estimada (sin voz grabada). Escribano: 50 hallazgos; cotejo: 36 (3 altos cada uno, sobre todo el 20 % del A.4 dicho como parte del gasto). Aplicado lo que no pide decisión; 9 decisiones para Gerson al final del guion. [VERIFICAR] abiertos: adelanto mensual de Dreyfus (Q, p. 208 no cuadra), lugar del banquete, fechas fuera de Q (golpe de 1872, asesinato de Pardo, tren a Puno). Sin imágenes, voz ni animatic.
  - Evidencia: [diseno/expediente.md](historia/videos/006-el-contrato-dreyfus/diseno/expediente.md) · [006-el-contrato-dreyfus/guion-v1.md](historia/videos/006-el-contrato-dreyfus/guion-v1.md) · [006-el-contrato-dreyfus/revision_escribano_v1_2026-12-03.md](historia/videos/006-el-contrato-dreyfus/revision_escribano_v1_2026-12-03.md) · [006-el-contrato-dreyfus/revision_cotejo_v1_2026-12-03.md](historia/videos/006-el-contrato-dreyfus/revision_cotejo_v1_2026-12-03.md) · [006-el-contrato-dreyfus/fuentes.md](historia/videos/006-el-contrato-dreyfus/fuentes.md) · [006-el-contrato-dreyfus/glosario.txt](historia/videos/006-el-contrato-dreyfus/glosario.txt)
- [x] **Ep. 5 · Guion v2: más gancho y las nueve decisiones de Gerson (A–I)** `e5-guion-v2` — ✅ hecho
  - Entregable: guion-v2.md: pregunta a los ≈ 13 s; Pardo con Huancané; «abierta»; sin linchamiento ni Talismán; 8 contra 6 solo en pantalla; un rótulo peso→sol; la vía del altiplano como imagen de Higgsfield (sin grabación propia); Lima confirmada.
  - Depende de: `e5-manuscrito-tramo-iv`
  - Prevista: — · Real: 2026-12-11
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 2211 palabras, ≈ 14:15 de voz estimada. Lima confirmada con Stewart (1946, pp. 60–63) y El Comercio del 3 de enero de 1870. Sin merge a main.
  - Evidencia: [006-el-contrato-dreyfus/guion-v2.md](historia/videos/006-el-contrato-dreyfus/guion-v2.md) · [006-el-contrato-dreyfus/fuentes.md](historia/videos/006-el-contrato-dreyfus/fuentes.md)
- [x] **Ep. 3: auditoría de lo entregado por ChatGPT y encargo nuevo (solo recursos)** `e3-auditoria-chatgpt` — ✅ hecho
  - Entregable: Informe con veredicto por recurso (usar, retocar, rehacer), medidas contra el Ep. 1 y reglas para el próximo encargo; prompt nuevo de ChatGPT.
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [003-la-deuda-defraudada/auditoria_chatgpt_2026-12-04.md](historia/videos/003-la-deuda-defraudada/auditoria_chatgpt_2026-12-04.md) · [docs/PROMPT_CHATGPT_RECURSOS_2026-12-04.md](docs/PROMPT_CHATGPT_RECURSOS_2026-12-04.md)
- [x] **Mapa de recursos de toda la serie de Quiroz** `serie-mapa-recursos-por-tramo` — ✅ hecho
  - Entregable: Doce apartados con el prólogo, los tramos I a X y el epílogo, páginas impresas, cifras y personajes que se reutilizan.
  - Depende de: `e3-auditoria-chatgpt`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: El reparto hasta el Ep. 5 viene del plan del canal. Los Eps. 6 a 12 son una propuesta de numeración de trabajo.
  - Evidencia: [recursos_serie/README.md](docs/recursos_serie/README.md) · [videos/mapa-serie.md](historia/videos/mapa-serie.md)
- [x] **Ep. 3 · Inventario de recursos y propuestas de título, gancho y miniatura** `ep3-inventario-recursos-auditado` — ✅ hecho
  - Entregable: Lista para revisión de ChatGPT por indicación de Gerson. Incluye 73 recursos visuales y documentales, 20 archivos de sonido, ocho tomas de voz, cinco títulos, tres ganchos y dos miniaturas propuestas.
  - Depende de: `serie-mapa-recursos-por-tramo`, `e3-auditoria-chatgpt`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Se aplicaron los veredictos y los controles de la auditoría del 4 de diciembre. Por indicación de Gerson, ChatGPT comunicará la aprobación editorial del Ep. 3.
  - Evidencia: [recursos_serie/ep03_la-deuda-defraudada.md](docs/recursos_serie/ep03_la-deuda-defraudada.md) · [003-la-deuda-defraudada/auditoria_chatgpt_2026-12-04.md](historia/videos/003-la-deuda-defraudada/auditoria_chatgpt_2026-12-04.md)
- [ ] **Biblioteca R2 completa para la nueva tanda de recursos** `serie-biblioteca-referencias-r2-20261204` — ⛔ bloqueado
  - Entregable: Descarga y verificación de la biblioteca de historia-recursos en el entorno de producción de recursos.
  - Prevista: — · Real: 2026-12-04 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Bloqueo: La descarga íntegra requiere una conexión de nube con acceso de lectura a historia-recursos.
  - Nota: En esta sesión se cotejaron 28 imágenes conservadas por SHA-256 y se revisaron hojas de contacto del canal. La puerta de lectura del bucket respondió 9106 al descargador oficial.
  - Evidencia: [recursos_serie/ep03_la-deuda-defraudada.md](docs/recursos_serie/ep03_la-deuda-defraudada.md) · [recursos/manifiesto.json](historia/recursos/manifiesto.json)
- [x] **Ep. 2: recursos v9 del cierre (ley de 1850 impresa sin texto legible y cuatro ciclos nuevos de mascotas: gato en cuatro patas, gato ratero sigiloso, gato y cuervo arrastrando bolsas de dinero)** `e2-recursos-v9-cierre` — ✅ hecho
  - Entregable: Ciclos en figuras/v7 (12 cuadros, lienzo común, con espejo), documento de la ley, registro en recursos_v9.md y fuentes.md, y fragmento para pegar al final de s09 (sin montar).
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [002-saqueo-patriota/recursos_v9.md](historia/videos/002-saqueo-patriota/recursos_v9.md) · [002-saqueo-patriota/recortar_v9.py](historia/videos/002-saqueo-patriota/recortar_v9.py) · [002-saqueo-patriota/medidas_v9.json](historia/videos/002-saqueo-patriota/medidas_v9.json) · [002-saqueo-patriota/contactos_v9.jpg](historia/videos/002-saqueo-patriota/contactos_v9.jpg)
- [x] **Ep. 2: gancho C «Las dos orillas» con la pregunta «¿Cuán endeudado…?», voz v7 (s00 y s04 regrabadas, s02 recortada), menos rótulos con los datos verificados, y cierre con la ley de 1850 y las mascotas arrastrando el dinero** `e2-gancho-v7-cierre` — ✅ hecho
  - Entregable: guion-v7, voz v7 en voz/, animatic s00 rehecho, densidad de 14,0 a 10,8 rótulos por minuto, cierre de s09 montado con recursos v9
  - Depende de: `e2-recursos-v9-cierre`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [002-saqueo-patriota/guion-v7.md](historia/videos/002-saqueo-patriota/guion-v7.md) · [002-saqueo-patriota/gancho_v7_redaccion_2026-12-04.md](historia/videos/002-saqueo-patriota/gancho_v7_redaccion_2026-12-04.md) · [002-saqueo-patriota/voz_higgsfield_v7_2026-12-04.md](historia/videos/002-saqueo-patriota/voz_higgsfield_v7_2026-12-04.md) · [002-saqueo-patriota/auditoria_carteles_2026-12-04.md](historia/videos/002-saqueo-patriota/auditoria_carteles_2026-12-04.md) · [002-saqueo-patriota/animatic_escenas.py](historia/videos/002-saqueo-patriota/animatic_escenas.py)
- [x] **Ep. 4 · Recursos de El lavado por escena** `ep4-lista-recursos-lavado` — ✅ hecho
  - Entregable: Cinco títulos, tres ganchos, dos miniaturas y fichas de imagen, documentos, sonidos y voz para las nueve escenas.
  - Depende de: `serie-mapa-recursos-por-tramo`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: La distinción entre rehabilitar vales y mantener la responsabilidad penal tiene página impresa en Ugarte.
  - Evidencia: [recursos_serie/ep04_el-lavado.md](docs/recursos_serie/ep04_el-lavado.md) · [004-el-lavado/fuentes.md](historia/videos/004-el-lavado/fuentes.md)
- [x] **Ep. 5 · Recursos de El contrato Dreyfus por escena** `ep5-lista-recursos-dreyfus` — ✅ hecho
  - Entregable: Inventario para el manuscrito v1.1 y los identificadores de sus nueve escenas, con cinco títulos, tres ganchos y dos miniaturas.
  - Depende de: `serie-mapa-recursos-por-tramo`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: La crónica contemporánea sitúa la inauguración en Lima y diferencia los cubiertos preparados de los invitados contados por Quiroz.
  - Evidencia: [recursos_serie/ep05_el-contrato-dreyfus.md](docs/recursos_serie/ep05_el-contrato-dreyfus.md) · [006-el-contrato-dreyfus/fuentes.md](historia/videos/006-el-contrato-dreyfus/fuentes.md)
- [x] **Inventarios de los tramos V a X y del epílogo** `serie-inventarios-tramos-v-epilogo` — ✅ hecho
  - Entregable: Siete listas con fuentes por pieza, referencias exactas, bloques provisionales y opciones de publicación.
  - Depende de: `serie-mapa-recursos-por-tramo`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Los números 6–12 son provisionales y las letras de cada lista son bloques de contenido. Falta el guion para hacer producción por escena.
  - Evidencia: [recursos_serie/ep06_la-guerra-perdida.md](docs/recursos_serie/ep06_la-guerra-perdida.md) · [recursos_serie/ep07_los-ferrocarriles-por-la-deuda.md](docs/recursos_serie/ep07_los-ferrocarriles-por-la-deuda.md) · [recursos_serie/ep08_los-emprestitos-de-la-modernizacion.md](docs/recursos_serie/ep08_los-emprestitos-de-la-modernizacion.md) · [recursos_serie/ep09_los-pactos-secretos.md](docs/recursos_serie/ep09_los-pactos-secretos.md) · [recursos_serie/ep10_el-contrabando-y-las-empresas-del-estado.md](docs/recursos_serie/ep10_el-contrabando-y-las-empresas-del-estado.md) · [recursos_serie/ep11_el-estado-capturado.md](docs/recursos_serie/ep11_el-estado-capturado.md) · [recursos_serie/ep12_la-reforma-y-su-desgaste.md](docs/recursos_serie/ep12_la-reforma-y-su-desgaste.md)
- [x] **Eps. 4 y 5 · Primer lote de ambientes y efecto ferroviario** `serie-ep45-sonidos-higgsfield` — ✅ hecho
  - Entregable: Tres ambientes de 62,5 s cerca de −30 LUFS y un golpe aislado de riel, con controles de nivel y procedencia.
  - Depende de: `ep4-lista-recursos-lavado`, `ep5-lista-recursos-dreyfus`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Siete tomas de Mirelo en Higgsfield. Los cuatro MP3 de producción quedan por debajo del límite de 2 MB por archivo. Licencia comercial pendiente de verificar.
  - Evidencia: [higgsfield/amb-rada.mp3](historia/public/videos/004-el-lavado/sonido/higgsfield/amb-rada.mp3) · [higgsfield/amb-banquete.mp3](historia/public/videos/006-el-contrato-dreyfus/sonido/higgsfield/amb-banquete.mp3) · [higgsfield/amb-muelle.mp3](historia/public/videos/006-el-contrato-dreyfus/sonido/higgsfield/amb-muelle.mp3) · [higgsfield/golpe-riel.mp3](historia/public/videos/006-el-contrato-dreyfus/sonido/higgsfield/golpe-riel.mp3) · [004-el-lavado/fuentes.md](historia/videos/004-el-lavado/fuentes.md) · [006-el-contrato-dreyfus/fuentes.md](historia/videos/006-el-contrato-dreyfus/fuentes.md)
- [x] **Ep. 3 · Prueba de voz ElevenLabs v4 (tomas A, B, C)** `e3-voz-eleven-v4-prueba` — ✅ hecho
  - Entregable: Tres tomas de la apertura medidas con whisper y F0; Gerson elige la B (calmado y lento).
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Voz «Joder Jolines» en Higgsfield, modelo elevenlabs_v4.
  - Evidencia: [003-la-deuda-defraudada/voz_eleven_v4_prueba_2026-12-04.md](historia/videos/003-la-deuda-defraudada/voz_eleven_v4_prueba_2026-12-04.md)
- [x] **Ep. 3 · Efectos y ambiente en Higgsfield** `e3-sonido-higgsfield` — ✅ hecho
  - Entregable: 14 efectos y un ambiente de Congreso, con variantes elegidas por medida.
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Licencia de Higgsfield en [VERIFICAR].
  - Evidencia: [003-la-deuda-defraudada/recursos_sonido_2026-12-04.md](historia/videos/003-la-deuda-defraudada/recursos_sonido_2026-12-04.md)
- [x] **Ep. 3 · Guion v6: recorte, gancho de YouTube, seis auditorías y árbitro** `e3-guion-v6` — ✅ hecho
  - Entregable: guion-v6.md (≈ 12:40 de voz), arbitraje y fe del escribano.
  - Depende de: `e3-auditoria-chatgpt`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Escribano da fe (11 frases retocadas) y cotejo de las frases cambiadas da fe (2 cambios). 1789 palabras.
  - Evidencia: [003-la-deuda-defraudada/guion-v6.md](historia/videos/003-la-deuda-defraudada/guion-v6.md) · [003-la-deuda-defraudada/arbitraje_guion_2026-12-04.md](historia/videos/003-la-deuda-defraudada/arbitraje_guion_2026-12-04.md) · [003-la-deuda-defraudada/gancho_youtube_2026-12-04.md](historia/videos/003-la-deuda-defraudada/gancho_youtube_2026-12-04.md) · [003-la-deuda-defraudada/fe_escribano_v6_2026-12-04.md](historia/videos/003-la-deuda-defraudada/fe_escribano_v6_2026-12-04.md) · [003-la-deuda-defraudada/cotejo_v6_cambios_2026-12-04.md](historia/videos/003-la-deuda-defraudada/cotejo_v6_cambios_2026-12-04.md)
- [x] **Ep. 3 · Recursos v5: expresiones, ciclos, utilería y fondos** `e3-recursos-v5` — ✅ hecho
  - Entregable: Más cuadros por personaje y hojas de contacto.
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Retoques pendientes: banda de Elías, nota musical de funcionario-aprueba 08, cordillera del Callao.
  - Evidencia: [003-la-deuda-defraudada/recursos_v5.md](historia/videos/003-la-deuda-defraudada/recursos_v5.md)
- [x] **Ep. 3 · Gallinazos: transición de 8 s y animación de 15 s** `e3-gallinazos` — ✅ hecho
  - Entregable: Del grabado de 1855 a nuestro estilo y animación en el mismo estilo.
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [003-la-deuda-defraudada/gallinazos_2026-12-04.md](historia/videos/003-la-deuda-defraudada/gallinazos_2026-12-04.md)
- [x] **Ep. 3 · Música por estados con ausencias** `e3-musica-v5` — ✅ hecho
  - Entregable: 13 piezas recortadas y su plan.
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Licencia de ElevenLabs Music en [VERIFICAR].
  - Evidencia: [003-la-deuda-defraudada/musica_v5_2026-12-04.md](historia/videos/003-la-deuda-defraudada/musica_v5_2026-12-04.md)
- [x] **Ep. 3 · Voz final de la v6 (ElevenLabs v4, toma B)** `e3-voz-v6` — ✅ hecho
  - Entregable: Ocho tomas, −16 LUFS, cotejo con whisper y tiempos por frase.
  - Depende de: `e3-guion-v6`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: 8 tomas, una por escena, sin retomas: 677 s de voz, −15,7 a −15,8 LUFS, guion 96–100 % (las frases marcadas eran nombres mal oídos por whisper). Animatic con voz real ≈ 773,8 s.
  - Evidencia: [003-la-deuda-defraudada/narracion_construir.py](historia/videos/003-la-deuda-defraudada/narracion_construir.py) · [003-la-deuda-defraudada/narracion_higgsfield.py](historia/videos/003-la-deuda-defraudada/narracion_higgsfield.py) · [003-la-deuda-defraudada/narracion_tiempos.json](historia/videos/003-la-deuda-defraudada/narracion_tiempos.json) · [003-la-deuda-defraudada/voz_palabras.json](historia/videos/003-la-deuda-defraudada/voz_palabras.json) · [voz/](historia/public/videos/003-la-deuda-defraudada/voz/)
- [x] **Serie · Skill producir-episodio (agentes en paralelo)** `serie-skill-producir-episodio` — ✅ hecho
  - Entregable: Fases, plantillas de encargo, árbitro y lecciones del Ep. 3.
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Decidido por Gerson el 2026-12-04.
  - Evidencia: [producir-episodio/SKILL.md](historia/.claude/skills/producir-episodio/SKILL.md) · [producir-episodio/lecciones.md](historia/.claude/skills/producir-episodio/lecciones.md)
- [x] **Ep. 3 · animatic A2: arbitraje visual aplicado a las muestras A (0-120 s) y B (236-356 s)** `e3-animatic-a2-arbitraje-visual` — ✅ hecho
  - Entregable: historia/videos/003-la-deuda-defraudada/animatic_a2_2026-12-04.md + motor Riel (M1, M2, M5, M6, M7, M11)
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Decisiones de Gerson pendientes aplicadas de forma provisional (ver el informe). Sin video completo renderizado. Las hojas de contactos (historia/out/ep3-a2/hojaA.jpg y hojaB.jpg) quedaron fuera de git, en out/.
  - Evidencia: [003-la-deuda-defraudada/animatic_a2_2026-12-04.md](historia/videos/003-la-deuda-defraudada/animatic_a2_2026-12-04.md)
- [x] **Ep. 3 · Música y sonido montados sobre la voz final** `e3-sonido-montaje` — ✅ hecho
  - Entregable: Bloque audio en las 8 escenas, medido con mezcla_audio.
  - Depende de: `e3-voz-v6`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Medido, no escuchado: −15,9 LUFS, música 21–23 dB bajo la voz (CLAUDE §6 pide 12–18: decisión de Gerson).
  - Evidencia: [003-la-deuda-defraudada/sonido_a1_2026-12-04.md](historia/videos/003-la-deuda-defraudada/sonido_a1_2026-12-04.md) · [003-la-deuda-defraudada/musica_construir.py](historia/videos/003-la-deuda-defraudada/musica_construir.py) · [003-la-deuda-defraudada/sonido_construir.py](historia/videos/003-la-deuda-defraudada/sonido_construir.py)
- [x] **Ep. 3 · Cinco auditorías visuales del animatic A1 y árbitro** `e3-auditoria-visual-a1` — ✅ hecho
  - Entregable: Diseño, color, estructura, multimedia, dirección y arbitraje con lista de cambios.
  - Depende de: `e3-voz-v6`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Cinco preguntas para Gerson en el arbitraje.
  - Evidencia: [003-la-deuda-defraudada/arbitraje_visual_2026-12-04.md](historia/videos/003-la-deuda-defraudada/arbitraje_visual_2026-12-04.md)
- [x] **Ep. 3 · Dos muestras de 2 minutos (< 40 MB)** `e3-muestras-2min` — ✅ hecho
  - Entregable: Muestra A 0:00–2:00 y B 3:56–5:56, 1440×810, ≈ 35,6 MB cada una.
  - Depende de: `e3-animatic-a2-arbitraje-visual`, `e3-sonido-montaje`
  - Prevista: — · Real: 2026-12-04
  - Tiempo: H ¿? · A ¿? · R 886 s en contenedor de la sesión · tokens ¿?
  - Nota: Render por tramos a escala 0,75: A 390 s, B 496 s (suma de tiempos.txt). Mezcla −15,8 y −15,9 LUFS; silencio de Novoa medido 1,5 s bajo −50 dB. Archivos (fuera de git): historia/out/ep3-muestra-A-gancho-0000-0200.mp4 y ep3-muestra-B-cuatro-manos-novoa-0356-0556.mp4.
  - Evidencia: [003-la-deuda-defraudada/animatic_a2_2026-12-04.md](historia/videos/003-la-deuda-defraudada/animatic_a2_2026-12-04.md) · [scripts/render_tramos.sh](historia/scripts/render_tramos.sh)
- [ ] **Ep. 3 · Pendientes para la versión completa** `e3-pendientes-version-completa` — ⏳ pendiente
  - Entregable: Decisiones de Gerson, arbitraje visual fuera de las muestras, escucha y render completo.
  - Prevista: — · Real: 2026-12-05 → …
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Pausado: Gerson pidió volver al Ep. 1 el 2026-12-05. El 11 de diciembre Gerson decidió los n.º 1–7, 9 y 10 (guion v7); el n.º 8 sigue pendiente.
  - Evidencia: [003-la-deuda-defraudada/pendientes_2026-12-05.md](historia/videos/003-la-deuda-defraudada/pendientes_2026-12-05.md)
- [x] **Ep. 3 · Guion v7: decisiones de Gerson sobre los pendientes del 5 de diciembre** `e3-guion-v7` — ✅ hecho
  - Entregable: guion-v7.md con las decisiones 1–7, 9 y 10 aplicadas; el n.º 8 (seis puntos del arbitraje) decidido por Gerson con la recomendación de cada punto.
  - Depende de: `e3-guion-v6`
  - Prevista: — · Real: 2026-12-11
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Nota: Voz ≈ 79 % de la escena (medida sobre la toma B de la v6): respiros de montaje de 60,5 a 147 s, episodio ≈ 14:18. Cinco frases cambian en la voz (n.º 9): hay que regrabar esos párrafos. Música sin cambio: rige CLAUDE §6 (20–24 dB) y la mezcla de 21–23 dB ya cumple. N.º 8 decidido por Gerson el 11 dic.: van las seis recomendaciones; Coz vuelve solo en pantalla (ficha en el corcho de la ESC 4, Q n. 122).
  - Evidencia: [003-la-deuda-defraudada/guion-v7.md](historia/videos/003-la-deuda-defraudada/guion-v7.md)
- [x] **Ep. 2 al nivel del Ep. 1 (NIVEL_EP1.md): riel hasta 1849, Castilla firma la ley de 1850 en la voz, gato en cuatro patas y sigiloso, tres preguntas, «se volvió deuda» y eco de la pregunta en negro, actas de 6 campos, rótulos bajo el riel, saturación y medallones** `e2-nivel-ep1` — ✅ hecho
  - Entregable: s02, s08 y s09 regrabadas; animatic con las correcciones de composición (A6, A7, A8, A13, A16); música v3 continua de la biblioteca, voz 20,6-23,7 dB sobre la música, un solo silencio (s03, 2,08 s). Los cuatro arreglos que faltaban (PREG de s00, V_BONO, DUPLICAN, V_CUENTA) aplicados el 5-dic; música v3 con cinco pistas leídas de los WAV de Drive (tajadas, país, la deuda, el hombre y tres velocidades), mismas medidas. Sin escuchar: falta que Gerson la oiga. Rutina de composición §6 (5-dic, tarde): saturación 0/0, huérfanas 14→6, casi 51→42, margen 20→5; música v4 (familia A y ep2-recorrido) montada en el animatic
  - Depende de: `e2-gancho-v7-cierre`
  - Prevista: — · Real: 2026-12-05
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [002-saqueo-patriota/voz_higgsfield_v7_2026-12-04.md](historia/videos/002-saqueo-patriota/voz_higgsfield_v7_2026-12-04.md) · [002-saqueo-patriota/auditoria_composicion_2026-12-05.md](historia/videos/002-saqueo-patriota/auditoria_composicion_2026-12-05.md) · [002-saqueo-patriota/auditoria_nivel_guion_2026-12-05.md](historia/videos/002-saqueo-patriota/auditoria_nivel_guion_2026-12-05.md) · [002-saqueo-patriota/animatic_escenas.py](historia/videos/002-saqueo-patriota/animatic_escenas.py) · [002-saqueo-patriota/fuentes.md](historia/videos/002-saqueo-patriota/fuentes.md) · [002-saqueo-patriota/musica_v3_2026-12-05.md](historia/videos/002-saqueo-patriota/musica_v3_2026-12-05.md) · [002-saqueo-patriota/musica_v3_medidas.json](historia/videos/002-saqueo-patriota/musica_v3_medidas.json) · [002-saqueo-patriota/musica_maestros.json](historia/videos/002-saqueo-patriota/musica_maestros.json) · [002-saqueo-patriota/musica_v4_2026-12-05.md](historia/videos/002-saqueo-patriota/musica_v4_2026-12-05.md) · [002-saqueo-patriota/musica_v4_medidas.json](historia/videos/002-saqueo-patriota/musica_v4_medidas.json)
- [x] **Vista previa del Ep. 2 con la música v4 (720p, menos de 50 MB)** `e2-vista-m4` — ✅ hecho
  - Entregable: out/002-saqueo-patriota-m4-vista.mp4 (fuera de git): 1280×720, 1080,9 s, 47,5 MB, video 260 kb/s y audio AAC 80 kb/s, voz integrada −15,9 LUFS, un solo silencio (350,8–352,8 s, el de s03). Render por trozos de 3000 frames a escala 2/3, el audio también por trozos (el render del audio entero de una vez hizo caer la página de Chrome). Sin escuchar: falta que Gerson la oiga.
  - Depende de: `e2-nivel-ep1`
  - Prevista: — · Real: 2026-12-05 → 2026-12-06
  - Tiempo: H ¿? · A ¿? · R 9103 s en contenedor · tokens ¿?
  - Evidencia: [002-saqueo-patriota/musica_v4_2026-12-05.md](historia/videos/002-saqueo-patriota/musica_v4_2026-12-05.md)
- [x] **Ep. 2: V0 de diagnóstico con el flujo de los largos (biblia y guion v8)** `e2-v0-largos` — ✅ hecho
  - Entregable: historia/videos/002-saqueo-patriota/flujo/: biblia, tablero de 61 filas y la V0 con 11 sillas. guion-v8.md con 17 frases cambiadas y cotejadas (0 altas, 0 medias) y 3 preguntas para Gerson; Gerson aprobó la v8 el 2026-12-12 con «siendo Castilla presidente». Segunda revisión contra el manual de largos del 11-dic (ritmo visual, plan de animación, render de revisión). La puerta pasa con condiciones. En la rama claude/exciting-dijkstra-qwzxtm, sin fusionar a main. Gerson aprobó la puerta el 2026-12-12: permiso para regrabar en ElevenLabs, pedido permanente del render de revisión por acto, sin prueba con personas por ahora; fusionado a main.
  - Depende de: `e2-vista-m4`
  - Prevista: — · Real: 2026-12-11 → 2026-12-12
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [flujo/biblia.md](historia/videos/002-saqueo-patriota/flujo/biblia.md) · [V0-episodio/decision.md](historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/decision.md) · [002-saqueo-patriota/guion-v8.md](historia/videos/002-saqueo-patriota/guion-v8.md) · [V0-episodio/revision_manual_2026-12-12.md](historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/revision_manual_2026-12-12.md)
- [ ] **Ep. 2: regrabar la voz de la v8 en ElevenLabs («Joder Jolines», eleven_v4), las 10 escenas, por acto** `e2-v8-regrabar` — ⏳ pendiente
  - Entregable: Una toma por escena, en ElevenLabs por regla de Gerson (2026-12-12), de las 10 escenas: las tomas de hoy son del clon de Higgsfield, y mezclarlas cambiaría el timbre en las costuras. Cada toma cotejada contra la v8, con −16 LUFS y un salto de tono menor a 2 semitonos en las costuras. Primero el acto piloto. Solo en un acto con fe (acta_fe_v8_2026-12-12.md: los cinco la tienen).
  - Depende de: `e2-v0-largos`
  - Prevista: — · Real: null
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [V0-episodio/notas_sonido.md](historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/notas_sonido.md) · [002-saqueo-patriota/guion-v8.md](historia/videos/002-saqueo-patriota/guion-v8.md)

### Shorts verticales · Prólogo, Ep. 1 y Ep. 2

- [x] **Manuscrito de 9 shorts (gancho, guion, 6 auditorías y árbitro)** `sh-guion` — ✅ hecho
  - Entregable: guion-v2.md: 9 shorts de 30–60 s armados con frases ya grabadas del Prólogo, Ep. 1 y Ep. 2, más 4 frases nuevas de gancho (ElevenLabs, eleven_v4, −16 LUFS).
  - Prevista: — · Real: 2026-12-11
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [shorts/guion-v2.md](historia/videos/shorts/guion-v2.md) · [shorts/arbitraje_guion_2026-12-11.md](historia/videos/shorts/arbitraje_guion_2026-12-11.md) · [shorts/banco_tomas.md](historia/videos/shorts/banco_tomas.md)
- [x] **Motor vertical 1080×1920 (Short.tsx, 17 piezas, subtítulos palabra por palabra, constructor)** `sh-motor` — ✅ hecho
  - Entregable: src/shorts/ y scripts/shorts_construir.py: el short es datos (fuente.json → short.json); reusa la voz de los episodios por tramos; música normalizada por short. Prototipo sh04 renderizado: 35,6 s, −16,1 LUFS. Ajustado con el arbitraje visual (centrado, tamaños para teléfono, recorte de voz por clip, ganancia por clip).
  - Depende de: `sh-guion`
  - Prevista: — · Real: 2026-12-11
  - Tiempo: H ¿? · A ¿? · R ¿? · tokens ¿?
  - Evidencia: [shorts/](historia/src/shorts/) · [scripts/shorts_construir.py](historia/scripts/shorts_construir.py) · [sh04/fuente.json](historia/videos/shorts/sh04/fuente.json)
- [ ] **Construir, renderizar y auditar los 9 shorts** `sh-construir` — 🔄 en curso
  - Entregable: 9 MP4 (1080×1920, 36–56 s, −15,8 a −16,5 LUFS), revisados con tres auditorías en paralelo y un árbitro (aplicado). Falta: revisión de Gerson y sus 6 pendientes (arbitraje_visual §4).
  - Depende de: `sh-motor`
  - Prevista: — · Real: 2026-12-11 → …
  - Tiempo: H ¿? · A ¿? · R 770 s en contenedor · tokens ¿?
  - Bloqueo: Revisión de Gerson (silencio en sh04–sh09, rojo de sh09, etc.)
  - Evidencia: [shorts/arbitraje_visual_2026-12-11.md](historia/videos/shorts/arbitraje_visual_2026-12-11.md) · [shorts/auditoria_visual_imagen_2026-12-11.md](historia/videos/shorts/auditoria_visual_imagen_2026-12-11.md) · [shorts/auditoria_visual_ensenar_2026-12-11.md](historia/videos/shorts/auditoria_visual_ensenar_2026-12-11.md) · [shorts/auditoria_visual_sonido_2026-12-11.md](historia/videos/shorts/auditoria_visual_sonido_2026-12-11.md)
- [ ] **Rehacer los shorts del Ep. 1 (1–2 min): dirección con la mesa de skills, guiones, un short de muestra** `sh-ep1` — 🔄 en curso
  - Entregable: Pedido de Karma (2026-12-11): shorts del Ep. 1 rehechos con el flujo v2 (FLUJO_SHORTS.md) y la mesa de skills. Muestras S6 v2 y v3 rechazadas; flujo v2 aprobado; vuelta S (hoja de estilo de tinta) aprobada; voz Joder Jolines B elegida; regla «cada short es un chisme aparte»; gate V0 aprobado el 2026-12-11: 8 shorts cronológicos en tres tandas (sh09 y sh07 de reserva), doble fe del Escribano. Muestras: sh03 y sh06, en V1. V1 de sh03 y sh06 cerrada por Dirección (v1_puerta.md); animatics V2 a 540×960 renderizados (sh03 53,95 s; sh06 54,20 s; mezcla −16,0 LUFS), esperando la prueba de Karma. Karma rechazó el animatic V2 de sh03 («pobremente animado»); plan V2 de animación (sh03/v2/plan_animacion.md) y bloque 1 del animatic V3 construido (composición animatic-sh03-v3, cuadros 0–449: el árbol de tinta que se dibuja con la voz; sh03/v2/bloque1.md). Bloque 1 versión b (pedido de Karma: abrir con el mapa del virreinato y zoom a Lima, transición, fondo vectorial de Lima; los seis puntos flojos corregidos): sh03/v2/bloque1_v2_diseno.md, cámara ≤ 986 px/s, contorno 4,02:1. Voz de sh03 V3 (guion aprobado por Karma el 2026-12-12) generada y aprobada por Karma con dos correcciones, aplicadas: P7 partido y su final regenerado (Acapulco 7,53 → 5,67 síl/s; «¿Era corrupto?» 7,14 → 6,41) y 0,9 s antes de «Por tan solo». eleven_v4, ajuste B, 9 tramos (golpe aparte), 2:59 medidos (se esperaban 2:40), −16,0 LUFS, pico −2,4 dBTP, cotejo Scribe 100 %, pausas y [SILENCIO 1.6] dentro de tolerancia (sh03/v3/voz/README.md). Bloques 1 (rehecho) y 2 del animatic V3 de sh03 construidos sobre la voz V3 (composición animatic-sh03-v3 de 5379 cuadros; cuadros 0–899 renderizados a 540×960 en 50 s, 900 cuadros medidos con ffprobe): ronda 2 tras la revisión del coordinador: el puente (7–16 s) armado paso a paso con la voz (inversión, la bolsa que vuelve y crece ×1,8, tres funcionarios con flechas de plata al virrey), E1b más cerca, fichas acortadas, chinches con su ficha, medallón con borde de tinta contra mapa, voz del animatic a 80 kb/s (1,79 MB); render 0–899 en 53 s, cámara ≤ 994 px/s en el bloque, tramo quieto más largo 1,7 s, ningún beat antes de su palabra; pendiente: música temporal sin pulso (sh03/v3/b1b2.md). Personajes y objetos de sh03 V3 rehechos en SVG por código (silla DIBUJO, skill arte-generativo-svg, con la auditoría b1b2 aplicada): 10 personajes con rig de 10 ángulos animable con tramo(), 12 poses por beat, sitial, corona, libro de dos cuentas y padrón; hojas de personajes, poses y esqueleto con versiones en gris y a 360 px, 27 SVG sueltos y README con rasgos y fuentes (sh03/v3/personajes/); sin integrar todavía en ArbolSh03. Estilo de personajes rehecho con referencias de Karma (personajes2/: plano, tinta y luz, medio cuerpo con cara y manos; chullo; regla negro manda/cobra, claro paga), aprobado por Karma el 2026-12-12. Animatic V3e de sh03 completo como montaje de planos cercanos con cortes (12 bloques; 7–12 hechos por tres agentes en paralelo y unidos): render 0–5378 a 540×960 en 155 s, 179,31 s medidos con ffprobe, −16,4 LUFS, pico −1,9 dBTP (sh03/v3/b1b2_v3e.md … b11b12_v3e.md); pendiente: música entre 87 y 150 s. Voz V4 (cambios de guion de Karma del 2026-12-12) y animatic V4 reajustado. Auditorías en paralelo de dirección y animación, color y audiovisión 1 y 2 (pedido de Karma): cinco pausas de párrafo alargadas en la onda (+2,43 s; ningún tramo de voz de más de 25 s sin pausa), cinco desajustes de imagen y rótulo corregidos, acento rojo reservado al golpe y a R7 (bandera en rojo contenido, excepción declarada), música temporal ep1-cierre_v1 en el hueco 85,6–148 s, silencio deliberado de 1,6 s tras «corregidor», efectos sin cortes en seco; rótulo «virrey del Perú · cargo comprado». Render 5358 cuadros en 155 s, 178,60 s medidos con ffprobe, −16,0 LUFS, pico −3,7 dBFS, un solo tramo bajo −50 dB (el silencio deliberado). Dos prompts de Suno para el hueco (sh03/v4/musica_suno.md). V4c (pedidos de Karma del 2026-12-13, tres agentes en paralelo): la voz abre con «El conde de Cañete, un comerciante» (tramo regenerado, +2,1 s, Scribe 461/461) con su rótulo; 10–21 s sin casitas (una balanza: lo pagado contra lo que espera recuperar) y «Arriba, en Lima» sobre el mapa; 13 corregimientos documentados como puntos sobre el mapa del sur andino (sin bordes inventados; cabeceras [VERIFICAR]) y el corregidor de Paucarcolla con gesto de desterrar; mapa de Flandes a Sevilla. Render 5420 cuadros en 263 s, 180,67 s medidos, −16,0 LUFS, pico −3,6 dBFS. V4d (decisiones de Karma del 2026-12-13): la voz dice «el cargo que le dieron» (frase regenerada, −0,2 s, Scribe 461/461), los soles («≈ S/ 31 millones*») en la tira grande del final y la bandera queda en rojo bajado. Render 5415 cuadros, 180,50 s medidos, −16,0 LUFS, pico −3,9 dBFS. V4e (2026-12-13): voz con el párrafo del virrey aprobada por Karma; las dos pistas de Suno de Drive montadas en el hueco 87,7–166,9 s; render ep1_sh03_v4e.mp4 195,88 s, −16,0 LUFS, −3,9 dBTP, único silencio 145,86–147,47 s.
  - Depende de: `sh-construir`
  - Prevista: — · Real: 2026-12-11 → …
  - Tiempo: H ¿? · A ¿? · R 900 s en contenedor · tokens ¿?
  - Bloqueo: Revisión de Karma del animatic V4e de sh03 (voz aprobada; párrafo del virrey y pistas de Suno sh03-dos-cuentas y sh03-sillon-vacio montadas, sin escuchar)
  - Evidencia: [ep1/PROTOCOLO_MESA.md](historia/videos/shorts/ep1/PROTOCOLO_MESA.md) · [ep1/mapa_contenido.md](historia/videos/shorts/ep1/mapa_contenido.md) · [ep1/direccion_v2.md](historia/videos/shorts/ep1/direccion_v2.md) · [mesa/](historia/videos/shorts/ep1/mesa/) · [mesa/guion_arbitraje.md](historia/videos/shorts/ep1/mesa/guion_arbitraje.md) · [v2/](historia/videos/shorts/ep1/guiones/v2/) · [muestra/informe_S06.md](historia/videos/shorts/ep1/muestra/informe_S06.md) · [tinta/](historia/src/shorts/tinta/) · [shorts/FLUJO_SHORTS.md](historia/videos/shorts/FLUJO_SHORTS.md) · [shorts/SKILLS_SHORTS.md](historia/videos/shorts/SKILLS_SHORTS.md) · [S/README.md](historia/videos/shorts/ep1/S/README.md) · [prototipos_voz/README.md](historia/videos/shorts/ep1/prototipos_voz/README.md) · [ep1/SERIE_V0.md](historia/videos/shorts/ep1/SERIE_V0.md) · [v0/escribano_fe_2.md](historia/videos/shorts/ep1/v0/escribano_fe_2.md) · [ep1/v1_puerta.md](historia/videos/shorts/ep1/v1_puerta.md) · [ep1/animatic_v2.md](historia/videos/shorts/ep1/animatic_v2.md) · [animatic/](historia/src/shorts/animatic/) · [v2/plan_animacion.md](historia/videos/shorts/ep1/sh03/v2/plan_animacion.md) · [v2/bloque1.md](historia/videos/shorts/ep1/sh03/v2/bloque1.md) · [v2/bloque1_contactos.jpg](historia/videos/shorts/ep1/sh03/v2/bloque1_contactos.jpg) · [v2/bloque1_v2_diseno.md](historia/videos/shorts/ep1/sh03/v2/bloque1_v2_diseno.md) · [v2/bloque1_b_contactos.jpg](historia/videos/shorts/ep1/sh03/v2/bloque1_b_contactos.jpg) · [voz/README.md](historia/videos/shorts/ep1/sh03/v3/voz/README.md) · [voz/sh03_v3_voz.mp3](historia/videos/shorts/ep1/sh03/v3/voz/sh03_v3_voz.mp3) · [voz/tiempos.json](historia/videos/shorts/ep1/sh03/v3/voz/tiempos.json) · [voz/cotejo.json](historia/videos/shorts/ep1/sh03/v3/voz/cotejo.json) · [voz/generacion.json](historia/videos/shorts/ep1/sh03/v3/voz/generacion.json) · [v3/plan_animacion_v3.md](historia/videos/shorts/ep1/sh03/v3/plan_animacion_v3.md) · [v3/b1b2.md](historia/videos/shorts/ep1/sh03/v3/b1b2.md) · [v3/b1b2_contactos.jpg](historia/videos/shorts/ep1/sh03/v3/b1b2_contactos.jpg) · [v3/b1b2_contactos_gris.jpg](historia/videos/shorts/ep1/sh03/v3/b1b2_contactos_gris.jpg) · [sh03v3/](historia/src/shorts/animatic/sh03v3/) · [personajes/README.md](historia/videos/shorts/ep1/sh03/v3/personajes/README.md) · [personajes/hoja_personajes.jpg](historia/videos/shorts/ep1/sh03/v3/personajes/hoja_personajes.jpg) · [personajes/hoja_poses.jpg](historia/videos/shorts/ep1/sh03/v3/personajes/hoja_poses.jpg) · [personajes/](historia/src/shorts/animatic/sh03v3/personajes/) · [personajes2/README.md](historia/videos/shorts/ep1/sh03/v3/personajes2/README.md) · [v3/b1b2_v3e.md](historia/videos/shorts/ep1/sh03/v3/b1b2_v3e.md) · [v3/b3b4_v3e.md](historia/videos/shorts/ep1/sh03/v3/b3b4_v3e.md) · [v3/b5b6_v3e.md](historia/videos/shorts/ep1/sh03/v3/b5b6_v3e.md) · [v3/b7b8_v3e.md](historia/videos/shorts/ep1/sh03/v3/b7b8_v3e.md) · [v3/b9b10_v3e.md](historia/videos/shorts/ep1/sh03/v3/b9b10_v3e.md) · [v3/b11b12_v3e.md](historia/videos/shorts/ep1/sh03/v3/b11b12_v3e.md) · [v4/reajuste_v4.md](historia/videos/shorts/ep1/sh03/v4/reajuste_v4.md) · [v4/auditoria_direccion_animacion.md](historia/videos/shorts/ep1/sh03/v4/auditoria_direccion_animacion.md) · [v4/auditoria_color.md](historia/videos/shorts/ep1/sh03/v4/auditoria_color.md) · [v4/auditoria_sonido.md](historia/videos/shorts/ep1/sh03/v4/auditoria_sonido.md) · [v4/musica_suno.md](historia/videos/shorts/ep1/sh03/v4/musica_suno.md) · [v4/apertura_v4c.md](historia/videos/shorts/ep1/sh03/v4/apertura_v4c.md) · [v4/provincias_v4c.md](historia/videos/shorts/ep1/sh03/v4/provincias_v4c.md) · [v4/sevilla_v4c.md](historia/videos/shorts/ep1/sh03/v4/sevilla_v4c.md) · [v4/cierre_v4d.md](historia/videos/shorts/ep1/sh03/v4/cierre_v4d.md) · [animatic_v4/sh03-dos-cuentas_v1_tramo.mp3](historia/public/shorts/ep1/sh03/animatic_v4/sh03-dos-cuentas_v1_tramo.mp3) · [animatic_v4/sh03-sillon-vacio_v1_tramo.mp3](historia/public/shorts/ep1/sh03/animatic_v4/sh03-sillon-vacio_v1_tramo.mp3)
- [ ] **Partir sh03 (Ep. 1, el conde de Cañete) en dos shorts que se sostengan solos y armar los videos** `sh03-partido` — 🔄 en curso
  - Entregable: Pedido de Karma (2026-12-15/16). Guiones aprobados con sus cambios (parte 1 sin «Debajo… corregidor» ni «El corregidor cobraba el tributo»; parte 2 con su gancho N1). Cotejo con Quiroz: 1678 (p. 70) y «entre cuatro y nueve pesos» (p. 67); la fuente no cambia el texto de N1 (el 1668 de Karma cae en la voz reusada, que ya dice 1678). Tomas nuevas N1 y N2 (eleven_v4, ajuste B, 3 tomas c/u, elegidas N1_t3 y N2_t2, en git); voz de cada parte montada desde la V4e, −16,0 LUFS, Scribe completo. Composiciones sh03-parte1 y sh03-parte2 armadas con la imagen de la V4e (tramos.ts), sin el arco rojo en R7 de la parte 1, música propia; render a 540×960: parte 1 104,81 s (−15,9 LUFS, pico −3,8 dBFS), parte 2 105,15 s (−16,0 LUFS, pico −4,5 dBFS), un solo silencio deliberado en cada una. Nadie lo escuchó. Ronda 1 de Karma sobre la parte 2 (2026-12-16): fuera la frase 9 y R10 (la chuspa), sin casitas de fondo, cinco ciudades en el mapa (con Puno), final N3 «sin castigo» (Quiroz p. 68) con sello IMPUNE; parte 2 re-renderizada: 107,01 s, −16,0 LUFS, pico −4,6 dBFS. Reglas 19–23 en FLUJO_SHORTS.md. Ronda 2 (2026-12-16): sin el vacío de 8–9,5 s, mapa y corregidor unidos 70/30, color en los objetos, negritas, fondos con más detalle, sombras y efectos de sonido (variante pulido, solo parte 2); re-render: 106,01 s, −16,0 LUFS, pico −4,4 dBFS. Ronda 3 (2026-12-17): «exentos por ley» dentro de la pantalla, cintas de los exentos en rojo, viento −5 dB, látigo con sonido (Epidemic Sound vía Higgsfield); re-render: 106,01 s, −16,0 LUFS, pico −4,4 dBFS. Ronda 4 (2026-12-17): guion de la parte 2 rearmado por redundancia y confusión (toma nueva N5 con «fines del siglo diecisiete», sin N1, N2 ni la lista hablada; el 1812 solo en pantalla, en la etiqueta del cargo); re-render: 88,41 s, −15,9 LUFS, pico −3,8 dBFS. Ronda 5 (2026-12-17): sin «se llamaba revisita» ni «la segunda era más corta», final N6 con la pregunta explícita, Azángaro en vez de Paucarcolla, el 1812 en su propia etiqueta como epílogo; re-render: 84,31 s, −16,0 LUFS, pico −3,8 dBFS. Reglas 24–28 en FLUJO_SHORTS.md.
  - Depende de: `sh-ep1`
  - Prevista: — · Real: 2026-12-15 → …
  - Tiempo: H ¿? · A ¿? · R 253 s en contenedor · tokens ¿?
  - Bloqueo: Revisión de Karma de la ronda 5 de la parte 2 y sus indicaciones para la parte 1
  - Evidencia: [partido/](historia/public/shorts/ep1/sh03/partido/) · [partido/](historia/src/shorts/animatic/sh03v3/partido/) · [shorts/FLUJO_SHORTS.md](historia/videos/shorts/FLUJO_SHORTS.md) · [shorts/LECCIONES_SHORTS.md](historia/videos/shorts/LECCIONES_SHORTS.md) · [partido/armado.md](historia/videos/shorts/ep1/sh03/partido/armado.md) · [partido/guiones.md](historia/videos/shorts/ep1/sh03/partido/guiones.md) · [voz/README.md](historia/videos/shorts/ep1/sh03/partido/voz/README.md)
- [x] **sh01 (Huancavelica 1758) como ejemplo de METODO_SHORTS: animatic 9:16 con sonido, marca, placa y cartel** `sh01-metodo` — ✅ hecho
  - Entregable: Pedido de Karma (2026-12-17): renderizar una vista previa 9:16 de sh01 aplicando la guía METODO_SHORTS tal cual, sin voz ni créditos. Rótulos en el área segura, marca de agua «Ni Medio Peso» (tipográfica: el logo no existe), placa de Quiroz, cartel «síguenos para más», música del 005 con el tema del canal, atmósfera y 41 efectos. Informe de lo aplicado, lo que no se pudo y diez correcciones a la guía. Falta la voz (puerta de Karma).
  - Depende de: `sh-ep1`
  - Prevista: — · Real: 2026-12-17
  - Tiempo: H ¿? · A ¿? · R 134 s en contenedor · tokens ¿?
  - Evidencia: [sh01/aplicacion_metodo.md](historia/videos/shorts/ep1/sh01/aplicacion_metodo.md) · [sh01/render_r2.json](historia/videos/shorts/ep1/sh01/render_r2.json) · [sh01/SonidoSh01.tsx](historia/src/shorts/animatic/sh01/SonidoSh01.tsx) · [sh01/KitSh01.tsx](historia/src/shorts/animatic/sh01/KitSh01.tsx)

## Máquinas

- `contenedor`: Contenedor en la nube (sesión de Claude Code): Intel Xeon 2,1 GHz, 4 hilos, 15,7 GB RAM, sin GPU
- `laptop`: Laptop Huawei: i7-11370H (4 núcleos / 8 hilos), Iris Xe, 16 GB RAM — la máquina de render actual
- `pc-objetivo`: PC en evaluación: Ryzen 7 9700X, RTX 5070 12 GB, 32 GB RAM, SSD 1 TB — no disponible todavía
- `ci-github`: Runner de GitHub Actions ubuntu-24.04: AMD EPYC 9V45, 4 hilos, 15,6 GB RAM, sin GPU
