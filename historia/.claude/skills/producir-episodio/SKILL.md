---
name: producir-episodio
description: Cómo producir un episodio completo del canal de historia (historia/) con agentes en paralelo, desde el libro hasta las muestras renderizadas. El orquestador (el modelo más avanzado) reparte el trabajo a agentes intermedios, cada uno con su skill; las auditorías van en paralelo y un árbitro resuelve sus contradicciones. Úsalo cuando Gerson pida «arma el episodio N», «produce el siguiente video», «sigue con el Ep. X», o retome un episodio a medias.
---

# Producir un episodio con agentes en paralelo

Decidido por Gerson el 4 de diciembre de 2026, después de cerrar el Ep. 1 y rehacer el Ep. 3: **esta es la forma de
trabajo de todos los episodios que vienen**. La meta es que baste un prompt («Produce el Ep. N: <slug>») para que se
cree todo, y que Gerson solo intervenga en las puertas marcadas con **[Gerson]**.

Antes de empezar, lee: `historia/CLAUDE.md`, `historia/videos/DIRECCION_EXPEDIENTE.md`, `historia/videos/mapa-serie.md`,
el skill `canal-historia` y **[`lecciones.md`](lecciones.md)** (todas las correcciones de Gerson, por fase). Lo que dice
`lecciones.md` es obligatorio para cada agente: cópiale la sección de su fase en el encargo.

**Para llevar un episodio al nivel del Ep. 1 después del A7** (rondas G, H e I de Gerson del 2026-12-05), sigue
**[`NIVEL_EP1.md`](NIVEL_EP1.md)**: qué cambió y dónde quedó cada regla, la rutina con comandos y la lista de chequeo.

## 1. Quién hace qué

- **Orquestador: el modelo más avanzado disponible** (el de la sesión principal). Lee, decide, reparte, revisa con sus
  propios ojos lo que vuelve (abre las imágenes, escucha midiendo, mira cuadros), resuelve lo que el árbitro no pudo,
  hace los commits, sube a R2 (`npm run recursos:subir`) y actualiza el roadmap. Toca el motor (`historia/src/`,
  `historia/scripts/`) solo él, o un agente con encargo explícito de motor.
- **Agentes: modelos intermedios** (`model: "sonnet"` en la herramienta Agent). Cada uno con **un** skill principal y un
  entregable en archivo. Ningún agente hace commits, toca `roadmap/` ni sube a R2.
- **Árbitro:** un agente intermedio aparte, sin haber hecho ninguna de las auditorías, que lee todas y decide (§4).

Reglas del reparto:

1. **Un archivo, un dueño.** Dos agentes en paralelo nunca escriben el mismo archivo. Si dos necesitan `fuentes.md`, uno
   escribe su parte en un archivo propio y el orquestador la junta.
2. **El encargo es lo único que el agente sabe.** Cada encargo lleva: objetivo, archivos a leer (rutas exactas), skill a
   cargar, la sección de `lecciones.md` de su fase, qué no tocar, entregables con ruta, cómo se verifica y el formato del
   informe final (breve: veredicto, cifras, rutas).
3. **Créditos.** Las imágenes y el sonido de Higgsfield se gastan sin pedir permiso cuando Gerson lo autorizó para el
   episodio, pero siempre: una prueba, revisarla, y luego el lote. **El video generado no entra en ese permiso:** ningún
   trabajo de video se lanza sin su ficha aprobada por Gerson (§2, Fase 3, «Video generado»). Fuera de esa ficha, no se
   habla de créditos con Gerson (pedido suyo).
4. **Si Gerson habla mientras trabajan**, el orquestador reenvía la indicación al agente que corresponde (SendMessage) en vez
   de esperar a que termine.

## 2. Las fases

Cada fase termina en una **puerta**: no se pasa a la siguiente sin cumplirla. Lo que no depende de la puerta corre en
paralelo.

### Fase 0 · Lectura y plan (orquestador, 1 agente)

- Agente **cotejo** (skill `escribidor-escribano` + el libro en `historia/bibliografia/`): expediente del tramo del libro con
  páginas, cifras y citas textuales. Si el episodio ya tiene `expediente.md` o manuscrito, solo verifica.
- El orquestador revisa qué existe del episodio (git, R2 con `recursos/manifiesto.json` y la API de listado, otras ramas,
  carpetas de `diseno/`) **antes** de mandar a crear nada. Lección del Ep. 3: había 368 piezas en R2, de tres lotes distintos, y Gerson tuvo que recordar que ChatGPT había hecho más.

### Fase 1 · Guion (1 agente) → auditoría en paralelo → árbitro

1. Agente **guionista** (`taller-de-mairena`, luego `escribidor-escribano`; `multimedia-learning` y `direccion-historia`
   para el párrafo audiovisual): guion con las marcas del Ep. 1 (`guion-v6.md` de `005-…` es el modelo), pausas, rótulos,
   `[SILENCIO]`, palabra clave, **marcas de tono por párrafo** que se traducen a etiquetas de ElevenLabs (§Fase 2).
   Duración meta: la de `mapa-serie.md`; la voz calmada lee ≈140 palabras por minuto con pausas.
2. Agente **YouTube** (`experto-youtube`), en paralelo con el guionista desde el expediente: `gancho_youtube_<fecha>.md` con
   5 títulos, 3 ganchos de los primeros 15–30 s y 2 miniaturas, cada uno con su razón. El guionista usa el gancho elegido.
3. **Auditoría del guion en paralelo**, un agente por skill, cada uno escribe `auditoria_guion_<skill>.md`:
   `escribidor-escribano` (claridad, frase ≤ 25 palabras, conceptos antes de usarse), `taller-de-mairena` (ángulo, escena,
   giro, cierre), `multimedia-learning` (segmentación, carga, ≤ 6 datos nuevos por minuto, voz ≤ 80 % de cada escena),
   `direccion-historia` (párrafos, respiros, pregunta abierta y tardía), `experto-youtube` (gancho, retención, promesa del
   título), **cotejo** (≥ 15 datos contra el libro, citas textuales con página).
4. **Árbitro** (§4) → `arbitraje_guion_<fecha>.md` → el guionista (o el orquestador) aplica.
5. **Puerta:** el escribano aprueba el guion final (si no aprueba, otra vuelta corta solo con él) y el cotejo no deja
   `[VERIFICAR]` sin marcar. **[Gerson]** ve el gancho y el título elegido; el guion sigue aunque no conteste, porque la voz
   se puede regrabar por escena.

### Fase 2 · Voz (orquestador o 1 agente)

- **Voz: «Joder Jolines» de Higgsfield**: clon `voice_id c46b4749-6c40-4424-9fd2-ce02afcbb0aa`, `voice_type element`, con el
  motor **`elevenlabs_v4`** de Higgsfield (`dialogue: [{text, voice_type, voice_id}]`, hasta 10 000 caracteres).
- **Tono: el de la toma B** de `videos/003-la-deuda-defraudada/voz_eleven_v4_prueba_2026-12-04.md` (elegida por Gerson):
  calmado y lento, con etiquetas en inglés entre corchetes que el motor interpreta y no lee: `[serious]`, `[calm]`,
  `[slowly]`, `[pause]`, y con mesura `[thoughtful]`, `[ironic]`, `[sad]`. Estabilidad por defecto. Es un narrador que
  explica, no un actor.
- **Una toma por escena**, `batch_size` 2–4 para elegir la mejor; −16 LUFS; cotejo texto–audio con faster-whisper (decodificar
  con ffmpeg a PCM 16 kHz y pasar el arreglo: la versión instalada de `av` no acepta el archivo directo); salto de F0 entre el
  final de una escena y el comienzo de la siguiente ≤ 2 semitonos (`medir_tono.py` del Ep. 2). Si una escena salta, se regraba
  esa escena, no se acepta «−2,00 justo en el umbral».
- Luego `beats_a_la_voz` / `narracion_tiempos.json` como en el Ep. 1.
- **Puerta:** cotejo limpio y saltos de tono dentro del umbral.

### Fase 3 · Recursos en paralelo (desde que el guion pasa la puerta; imágenes y sonido pueden empezar antes)

- Agente **imágenes** (`estructura-visual-motion`, `teoria-del-color`, `arte-generativo-svg`): inventario de lo existente →
  solo lo que falta o se rehace. Método v7 del Ep. 1 (`005-…/recursos_v7.md`): una generación = una hoja en cuadrícula del
  mismo personaje con su imagen previa como referencia, corte con `recortar_*.py`, medidas, cebollas y GIF. **8–12
  expresiones por personaje con voz** (Gerson: «va a faltar») y ciclos de 8–12 cuadros que se muevan (1−IoU 0,15–0,25).
  Comprobación contra el Ep. 1: trama (detalle ≥ 55), sombras tabaco (b* ≥ 10), cambio entre gestos ≈15, busto ≈950 px.
- Agente **efectos y ambientes** (`audiovision`; **audiovision decide todo lo de sonido**, decisión de Gerson): lista por
  momento con el porqué, reutiliza `public/compartido/audio/`, genera en Higgsfield (`mirelo_text_to_audio`) lo que falta,
  ambientes en bucle a −30 LUFS registrados en `bucles.json`.
- Agente **música** (`audiovision-2` + `docs/REGLAS_SUNO.md`): spotting y prompts de Suno; **[Gerson]** aprueba antes de
  generar música.
- Agente **secuencia propia** (§1.1·4 de `historia/CLAUDE.md`), cuando el episodio tiene un documento de época que pide vida
  (el modelo: los gallinazos del Ep. 3, `gallinazos_2026-12-04.md`): original → readaptación en nuestro estilo (8 s) →
  animación de 10–20 s, con Higgsfield.
- **Video generado** (regla de Gerson del 2026-12-09, después de que dos conversaciones gastaran el saldo de la cuenta en
  un modelo que él no había pedido). Antes de lanzar **cualquier** trabajo de video, también una prueba o un reintento:
  1. **Ficha de video, aprobada por Gerson.** Una fila por plano, con las cuatro cosas definidas:

     | Plano (escena y segundos) | Modelo | Resolución | Segundos | Costo cotizado |
     |---|---|---|---|---|

     El costo sale de `estimate_video_cost` (cotiza sin generar). La ficha la aprueba **Gerson**, con su respuesta en la
     conversación: no la aprueba otra conversación, ni la segunda opinión, ni el orquestador. Sin ficha aprobada no se
     genera, aunque el encargo diga «sin bloquearte»: se sigue con lo que no depende del video (cuadros clave, integración
     con un cuadro fijo, rótulos) y se espera.
  2. **El modelo lo dice Gerson.** Hoy es **Happy Wan** (2026-12-09). Nunca «el mejor que encuentres» ni otro «mientras
     tanto». Un encargo no puede delegar la elección del modelo.
  3. **Un plano, un clip, con su largo completo.** Happy Wan hace clips de hasta 45 s con transiciones naturales: el plano
     se pide entero, en un solo trabajo, con su cuadro inicial (y el final, si es el mismo encuadre). **No se generan clips
     de 5 s para pegarlos:** no sirven, y cada unión es una costura. Solo si el plano pasa de 45 s se continúa con
     `video_extend`.
  4. **De a uno.** Nada de lotes ni de dos tomas de lo mismo en paralelo. Se lanza un trabajo, se revisa cuadro por
     cuadro (`videos/ESTILO_VIDEO.md` §2) y recién entonces el siguiente. Un reintento es una fila nueva de la ficha y pide
     aprobación otra vez.
  5. **Antes de generar se leen los mensajes pendientes** de Gerson y de las otras conversaciones: una decisión suya puede
     estar en la cola.
  6. **Tope.** La ficha aprobada es el tope del plano. Si el resultado no sirve, se informa y se para; no se gasta más por
     cuenta propia.

  Tarifas cotizadas el 2026-12-09, en créditos por segundo (volver a cotizar antes de cada ficha): Happy Wan 1 a 480p, 2 a
  720p y 4 a 1080p; Seedance 2.5, 16 a 1080p.
- **Puerta:** hojas de contacto junto a la referencia del Ep. 1, revisadas a ojo por el orquestador.

### Fase 4 · Animatic en el motor (orquestador, o 1 agente con encargo de motor)

- Motor Riel: `scripts/riel_motor.py`, `riel_compone.py`, `riel_piezas.py`, `riel_comprueba.py`; por episodio
  `animatic_construir.py` + `animatic_escenas.py` (modelo: `005-la-plata-y-el-mercurio/`), que escriben `escenas.json`
  (generado: se regenera, nunca se fusiona a mano). APIs: `S.foco`, `S.expresion`, ciclos con cadencia y semilla,
  `S.cuenta(..., casi=True)`, `S.lentes`, `S.equivale`, `ref=`, `fuente_en:` en hitos.
- Música: `musica_construir.py` + `scripts/musica_spotting.py`; sonido: `sonido_construir.py` + `scripts/sonido_spotting.py`
  (`cuida_voz`; los efectos que deben oírse van en las pausas de la voz).
- Comprobaciones: `npm run typecheck`, `npm run reglas`, `npx tsx scripts/validar.ts <video>`, `sonido_construir.py --medir`.

### Fase 5 · Auditoría visual en paralelo → árbitro

Sobre una hoja de cuadros (uno cada 10–20 s, más los momentos clave) y extractos cortos renderizados, un agente por skill:
`estructura-visual-motion` (composición, contraste y afinidad, intensidad, cámara), **`diseno-y-animacion`** (disposición
de carteles: cuántos a la vez, jerarquía, que la pantalla no se sature; Gerson pidió que este skill guíe los carteles),
**`teoria-del-color`** (siempre: paleta del episodio, contraste de texto WCAG, rojo solo para corrector/culpa),
`multimedia-learning` (imagen con su palabra ±0,5 s, tableros que acumulan), `audiovision` (mezcla, silencios, síncresis),
`direccion-historia` (pase final). Luego el **árbitro** y el orquestador aplica.
**Puerta:** el árbitro no deja fallas «graves» abiertas.

### Fase 6 · Render y entrega

- Muestras para Gerson: `scripts/render_tramos.sh <comp> <desde> <hasta> out/<carpeta> 0.5` y
  `scripts/unir_tramos.sh out/<carpeta> out/<nombre>.mp4 30`; la vista sale `-vista.mp4`. Dos minutos a 960×540 con crf 30
  quedan muy por debajo de 40 MB (el Ep. 1 entero, 19:44, quedó en 45,8 MB). Medir el tamaño antes de enviar.
- Commit y push (mensajes en español), roadmap (`roadmap/roadmap.json` → `node roadmap/generar.mjs` → `--comprobar`; si
  `ROADMAP.md` choca al fusionar, se regenera desde el JSON), R2 al día (`recursos:estado` en «Sin subir: 0»).

## 3. Plantilla de encargo para un agente

```
Trabajas en /home/user/Remotion_HistoriaPer- (canal de historia, Remotion; todo en español). `git pull --no-rebase origin main` al empezar.
Objetivo: <una frase>.
Skill que mandas: <ruta del skill>. Léelo de verdad y aplícalo.
Lee: <rutas exactas>.
Lecciones de tu fase (obligatorias): <pegar la sección de lecciones.md>.
No toques: roadmap/, historia/src/, historia/scripts/ (salvo encargo de motor), archivos de otros agentes: <lista>. Sin commits, sin recursos:subir.
Video generado: ninguno sin la ficha aprobada por Gerson (modelo, resolución, segundos y costo cotizado; SKILL.md, Fase 3). El modelo no lo eliges tú.
Entregables: <rutas>.
Verificación: <medidas y umbrales>.
Informe final breve: veredicto, cifras, rutas, lo que no salió.
```

## 4. El árbitro

Las auditorías de skills distintos se contradicen (ejemplos reales: `experto-youtube` pide más ritmo y frases cortas;
`escribidor-escribano` y `multimedia-learning` piden menos frases entrecortadas y más respiros; `estructura-visual-motion`
pide contraste creciente y `teoria-del-color` limita el rojo). El árbitro:

1. Lee todas las auditorías y hace una tabla: hallazgo, quién lo pide, quién lo contradice.
2. Decide con este orden de autoridad: **decisiones de Gerson** (revisiones `revision_gerson_*`, `lecciones.md` [Gerson]) →
   **innegociables** de `historia/CLAUDE.md` §1.1 (rigor, voz, licencias) → **enseñar** (§8: que el espectador pueda decirlo
   después) → **emoción** (Murch, §3) → la regla del skill. Una excepción a una regla de oficio se declara en `escenas.json`
   con motivo.
3. Entrega una sola lista ordenada de cambios a aplicar, con el motivo y qué auditoría se descartó y por qué. Lo que no
   puede decidir lo marca **[Gerson]** con las opciones y una recomendación.

## 5. Prompt de arranque (lo que Gerson escribe)

> Produce el Ep. N «<título>» (`videos/NNN-slug`) con el skill producir-episodio. Gasta en Higgsfield lo necesario. Entrégame
> el gancho y los títulos, y al final dos muestras de 2 minutos de menos de 40 MB.

El orquestador responde con el plan de agentes (quién, con qué skill, qué entrega) y los lanza en la misma respuesta.
