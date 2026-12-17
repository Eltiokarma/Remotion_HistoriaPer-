# sh05 · lo que este short le enseñó al flujo (2026-12-17)

Formato de `LECCIONES_SHORTS.md`: qué pasó → qué se aprendió → propuesta. **No se editó ningún archivo compartido** (había 9
conversaciones en paralelo): lo que toca al flujo, a scripts comunes o a otros shorts va aquí como propuesta, para que lo aplique
quien fusione.

## Guion y rigor

**L1 · El nombre de un impuesto depende del año.**
- **Qué pasó:** la tarjeta aprobada dice «el quinto se cobraba al sellar la barra» (Quiroz p. 92, que escribe «el quinto real… 20 por
  ciento» sin fecha). Contreras (t. 3, p. 336) dice que en 1735 la Corona lo bajó a la mitad «para estimular la minería y evitar el
  contrabando» y que pasó a llamarse diezmo. Los hechos de sh05 son de los años 1750–1764: ya regía el diezmo.
- **Qué se aprendió:** una cifra o un nombre técnico de una fuente general se coteja con una fuente especializada **en la fecha del
  short**. Además, el dato corregido dio el mejor contraste del guion: el rey baja el impuesto para frenar el contrabando y sus propios
  oficiales cobran en la plata del contrabando.
- **Propuesta:** en `SERIE_V0.md`, sh05, cambiar «el quinto» por «el impuesto de la plata (quinto real; diezmo desde 1735, Contreras t. 3
  p. 336)». Revisar si otro short del Ep. 1 dice «quinto» para hechos posteriores a 1735.

**L2 · La duración se estima antes de pulir.**
- **Qué pasó:** el primer borrador sobreexplicado medía 3:10 (estimado). Karma partió sh03 por largo («es muy largo»), así que se recortó
  a 2:41 aplicando solo las reglas 25 y 26 (lo que la imagen ya explica sale de la voz): «en forma de cono», los nombres de los cuatro
  cargos, el año 1633 y «Tribunal del Consulado» pasaron a la pantalla. No se perdió ningún eslabón de la cadena.
- **Propuesta:** correr el medidor (`medir_guion.py`) con el primer borrador, no al final, y declarar en la biblia un techo (aquí, ≤ 2:45)
  y la lista de recortables.

**L3 · La velocidad de 5,8 sílabas/s no dice cómo se contaron las sílabas.**
- **Qué pasó:** con sílabas por palabra salen 2:41; contando las 75 sinalefas del texto, 2:28. Son 13 s de diferencia.
- **Propuesta:** contar las sílabas de la voz V3 de sh03 de las dos maneras y anotar en la regla 13 cuál dio 5,8. Hasta entonces, dar
  la duración como rango.

**L4 · Cuando la fuente no trae castigo, el final es la ausencia, dicha con honestidad.**
- **Qué pasó:** la regla 23 pide cerrar con lo que les pasó a los personajes. De los oficiales de la piña, Quiroz no da nombres ni
  castigos (pp. 92-93). Se cerró con eso («En la fuente no aparece ni un nombre ni un castigo»), con lo que le pasó al que lo denunció
  (Ulloa dejó el Perú en 1764, p. 84) y con el anillo.
- **Propuesta:** sumar a la regla 23: «Si la fuente no trae el destino del personaje, se dice que no lo trae, y el remate pasa al
  personaje cuyo destino sí se conoce (el que denunció, el que pagó).» Queda [VERIFICAR] leer el resto del capítulo.

**L5 · La promesa del cuadro 0 de la V0 choca con la regla 18.**
- **Qué pasó:** la V0 pedía abrir con la piña junto a la barra («¿Cuál pagaba al rey?»). Eso muestra algo que la voz todavía no dijo, y la
  regla 1 pide abrir con el mapa. La pareja se movió a F14 (cuando la voz los compara) y al anillo final.
- **Propuesta:** en las biblias de V0 que quedan, revisar el «cuadro 0» contra las reglas 1 y 18.

## Animatic

**L6 · Anclar los planos a palabras, no a segundos, desde el primer día.**
- **Qué se hizo:** `src/shorts/animatic/sh05/tiempos.ts` da `e('F20')` (inicio de frase) y `p('F20', 'piña')` (inicio de palabra). Sin
  voz, la palabra se estima por sílabas; con voz, se lee de whisper sin tocar los planos. Una palabra que no está en la frase rompe la
  compilación, así que un cambio de guion no deja beats sueltos.
- **Medido:** con este mapa, cada plano declara sus cambios y `medir_planos.ts` comprueba la regla 18: 122 cambios en 166,7 s, hueco
  mayor 2,9 s. El primer intento tenía 10 huecos de 3,1 a 4,1 s y cinco piezas que entraban antes de su palabra (el cofre, el libro,
  la corona de F35, la piña en el fuego, el fardo): el script los encontró, no la vista.
- **Propuesta:** subir `tiempos.ts` y `medir_planos.ts` a una pieza común de `src/shorts/animatic/` para todos los shorts.

**L7 · `cuadros_short.mjs` solo empaqueta `src/index.ts`.**
- **Qué pasó:** para no tocar `src/Root.tsx` (compartido), sh05 tiene su propia entrada (`sh05/index.ts`). `cuadros_short.mjs` no la ve.
- **Cómo se resolvió sin tocar el script:** `npx remotion bundle src/shorts/animatic/sh05/index.ts --out-dir out/.paquete-sh05` y
  después `node scripts/cuadros_short.mjs sh05-animatic <carpeta> <cuadros> --reusar --paquete out/.paquete-sh05`.
- **Propuesta:** agregar `--entrada <archivo>` a `cuadros_short.mjs` (por defecto `src/index.ts`).

**L8 · En este contenedor hacen falta dos cosas antes del primer cuadro.**
- `historia/node_modules` no estaba: `npm ci` (el lockfile del proyecto) tardó ~1 min.
- Remotion necesita el navegador del contenedor: `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  (para `cuadros_short.mjs`) o `--browser-executable` (para `npx remotion render`).

**L9 · Un script de node que importa un componente revienta por las fuentes.**
- `estilo/fuentes.ts` carga las fuentes con `fetch` al importarse; en node la URL relativa no existe y el proceso termina con error
  después de imprimir. Se corre con `NODE_OPTIONS=--unhandled-rejections=warn`.
- **Propuesta:** en `fuentes.ts`, cargar solo si hay `document`.

**L10 · Un nombre de campo no puede significar dos cosas.**
- `tiempos_estimados.json` usaba `palabras` para el conteo y `tiempos.ts` esperaba `palabras` con los tiempos de whisper. Se renombró a
  `n_palabras`. Para la voz real: `palabras: [{ "w": "piña", "s": 92.41 }]`.

## Personas reales

**L11 · Ulloa sin cara en el animatic, con el retrato de dominio público para después.**
- Se usó la silueta de la figura de peluca y tricornio del elenco de sh03 (`castelfuerte`), en negro, sin rasgos. El Ep. 1 largo ya
  tiene un retrato redibujado de dominio público en R2: sirve para V3 sin gastar créditos. El vestuario del elenco es de fines del XVII:
  [VERIFICAR] para mediados del XVIII.

## Cómo se trabajó

- **Una sola sesión**, sin agentes por silla. Skill cargado: `direccion-historia` (pase final §7, lista negra, silencio después del
  golpe). No se cargaron Mairena ni el Escribano: **el texto necesita la fe del Escribano** antes de grabar (FLUJO §5.1).
- **Sin voz ni créditos** (restricción de Karma del 17-dic): nada de ElevenLabs ni de Higgsfield. El animatic es mudo y lleva la marca
  «sin voz» en el cuadro.
- **Tiempos medidos de esta sesión:** no se midieron (no hay registro de reloj por tarea). El render de revisión de 5002 cuadros a
  540 × 960 con 4 hilos estimaba ~12 min al empezar y terminó antes (no se cronometró).
