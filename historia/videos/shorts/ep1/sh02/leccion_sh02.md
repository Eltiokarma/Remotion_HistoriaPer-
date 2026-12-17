# sh02 · lo que aprendimos para el flujo (2026-12-17)

De la V1 (~3:29, hilo anterior) a la V1b (~2:38) y al primer animatic sin voz. Formato de `LECCIONES_SHORTS.md`: qué pasó → qué
se aprendió → regla. **No edité `FLUJO_SHORTS.md`, `LECCIONES_SHORTS.md`, el roadmap, `Root.tsx`, `registro.ts` ni otros shorts**
(hay nueve conversaciones en paralelo): lo que es cambio compartido va como **propuesta** al final, para quien integre.

## 1. Guion

**L1 · El guion se pasa de largo por los conceptos de contexto, no por la cadena.**
- **Qué pasó:** la V1 duraba ~3:29. Al recortar, los 50 s salieron casi todos del contexto: la Armada definida, los sabios
  franceses, Araujo y la cárcel, el contrabando definido, los años y nombres dichos en voz (1735, 1736–1744, 1748–1749, Ensenada,
  Fernando VI, Barry), «el Perú ya independiente» y la sospecha de 1827. La cadena (indio → corregidor → juez → Corona → regalos →
  virrey) quedó entera.
- **Qué se aprendió:** sobreexplicar (regla 3) es para la cadena; el contexto que no es eslabón se paga caro. Y los años y nombres
  propios que no son del golpe los puede llevar la pantalla (`historia/CLAUDE.md` §5: «la pantalla aporta la fecha exacta, el nombre
  completo»), mientras la voz dice la idea («durante ocho años», «el ministro principal del rey», «un comerciante inglés»).
- **Regla propuesta:** antes de escribir, la cadena de actores (lección G3) y, por cada frase de contexto, la pregunta «¿es un
  eslabón o lo necesita un eslabón?». Si no, sale o pasa a la pantalla.

**L2 · Una escena viva que no es eslabón se va, aunque duela.** Araujo (el presidente de la audiencia de Quito que los amenazó con
la cárcel, p. 65) era la mejor escena de la V1, pero abría un tercer poder que el short no volvía a usar. Queda en la biblia como
material para otro short.

**L3 · Presentar antes de usar, también en la cadena.** La V1 decía «Hasta los virreyes lo hacían» (f20) tres frases antes de
explicar quién era el virrey (f23). Se movió: el virrey aparece primero como «quien repartía los puestos», con su definición, y el
soborno al juez se cuenta solo de los corregidores.

**L4 · La tabla de repeticiones encontró cinco en la V1 que a la lectura no se notaban** (`guion.md` §4): «informe confidencial
para los ministros» dos veces, «anotar» tres veces en tres frases, «Además» en f11 y f13, «Por eso» abriendo f17 y f22, y el soborno
al juez de los corregidores y de los virreyes. La regla 19 sirve también **antes** de grabar, no solo al partir un short.

**L5 · Las pausas hay que medirlas en el texto, no en la toma.** La V1 tenía un tramo de **55 s** sin una pausa de 1 s (`historia/CLAUDE.md`
§8: máx. 25 s) y nadie lo vio porque no había voz. `v1b/mapa_tiempos.py` lo hace visible con el estimado; la V1b quedó en 21,8 s
como máximo. La lista corta n.º 8 dice «apenas se genera la voz»: se puede (y conviene) medir antes.

**L6 · El estimado a 5,8 síl/s pide aire entre frases.** Con 0,15 s de respiro entre frases, la línea de tiempo (162,6 s) es 4,7 s
más larga que voz + pausas (157,9 s). Cuando llegue la toma real se sabrá cuál de las dos se acerca; hoy no está medido.

## 2. Rigor

**L7 · La página del Markdown de Quiroz es la impresa** (`## Página N`). La biblia V0 citaba la misión del meridiano en p. 63; está en
pp. 63-64. Conviene abrir la página y no copiar la de la ficha.

**L8 · El mapa de 1748 no es el de 1696.** Desde 1739 Quito, Panamá y Cartagena eran de Nueva Granada [EXT, VERIFICAR]. Copiar el
polígono del virreinato de sh03 habría pintado mal la mitad del viaje. Regla: el mapa se decide por el año del short (regla 24 aplicada
a la imagen), y si no hay fuente para la extensión, solo costas y ciudades.

**L9 · Revisar el EXIF de cada imagen de Commons antes de usarla.** El retrato de Ulloa en R2 trae «© PEPE MORON. TODOS LOS DERECHOS
RESERVADOS». La pintura es de dominio público, pero en España la «mera fotografía» tiene 25 años de protección (LPI art. 128). Quedó
como [VERIFICAR LICENCIA] en la biblia y en `planos.md`. Es de toda la serie: el archivo es del Ep. 3 (`003-la-deuda-defraudada`).

**L10 · Una nota de Quiroz puede tener un error.** La n. 6 (p. 64) dice que Newton predijo el achatamiento «alrededor del ecuador»;
fue en los polos. La voz dice solo «la curva de la Tierra» y la nota no se cita.

## 3. Imagen y animatic

**L11 · Anclar los planos a la frase, no al segundo.** Cada plano y cada cambio del animatic se escribe como `T('f05', 0.6)` (el 60 %
de la frase f05) sobre un único JSON de tiempos (`v1b/mapa_tiempos.json`). Con la voz real se cambia ese JSON por el de whisper
(con `entra`/`sale` por frase) y los 36 planos se mueven solos. Es la lista corta n.º 10 hecha desde el primer día, sin `retiempo.ts`.
Lo que no resuelve: un cambio *dentro* de la frase cae en una fracción estimada, no en la palabra; con whisper conviene bajar a
palabra (`T('f05', 'Lima')`).

**L12 · «Nada en pantalla antes de la voz» y «la pantalla aporta años y nombres» se cruzan.** La salida que usé: la pantalla aporta lo
que la voz no dice (`1736–1744`, `marqués de la Ensenada`, `David Barry`) **solo mientras la voz habla de eso** (la ficha del encargo
entra con «Por encargo»). El cuadro 0 es el mapa con la cartela, no el manuscrito: el manuscrito entra con «informe confidencial».

**L13 · Un `<image>` de SVG no lo espera Remotion.** El primer cuadro con el retrato de Ulloa (4500 × 5724) salió con el óvalo vacío.
Se arregló con un `delayRender` que decodifica los retratos antes de cada cuadro (`PrecargaRetratos` en `sh02/piezas.tsx`).

**L14 · Las figuras reales sin cara: silueta del elenco.** El virrey (en 1748 hay uno con nombre), el juez y los «grupos de
intereses» van con el elenco de sh03 (`Personaje2` con `silueta` para el virrey); Juan y Ulloa, con su retrato póstumo y la nota
«retrato póstumo». Cero créditos de Higgsfield.

**L15 · El rojo se gasta rápido.** El plan pedía dos usos (la diferencia, «aquellos») y el tercero apareció solo (las reglas
tachadas, corrector). El sello del final, que salió rojo en el primer cuadro, se pasó a tinta. Conviene contar los rojos en la hoja de
contactos.

## 4. Herramientas (propuestas compartidas, sin aplicar)

1. **`scripts/cuadros_short.mjs` empaqueta siempre `src/index.ts`.** Un short que no está en `Root.tsx` no se puede sacar en
   cuadros. Para no tocar `Root.tsx` (compartido), sh02 tiene su entrada propia (`src/shorts/animatic/sh02/entrada.ts`) y su copia
   mínima (`cuadros_sh02.mjs`, paquete en `out/.paquete-sh02`). **Propuesta:** `--entrada <archivo>` en `cuadros_short.mjs`.
2. **El navegador de Remotion no baja en la nube** (`remotion.media` no resuelve). Funciona con el Chromium preinstalado:
   `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` para los
   scripts y `--browser-executable` para `npx remotion render`. **Propuesta:** anotarlo en `historia/.claude/skills/canal-historia`.
3. **`v1/silabas.py` y `v1b/mapa_tiempos.py` sirven para cualquier short.** **Propuesta:** moverlos a `scripts/` y que el mapa avise
   de los tramos de más de 25 s sin pausa y de las frases de más de 25 palabras.
4. **Retratos pesados:** una copia a 1200 px en R2 para animatics evitaría decodificar 26 Mpx por cuadro.
5. **Registrar sh02 en `Root.tsx`** al fusionar (una línea, como `animatic-sh03-v3`) y borrar `Raiz.tsx`, `entrada.ts` y
   `cuadros_sh02.mjs`.

## 5. Medido en esta sesión

| Qué | Medida | Cómo |
|---|---|---|
| Guion V1b | 834 sílabas, 157,9 s de voz y pausas (~2:38); tramo máximo sin pausa de 1 s: 21,8 s; frase más larga: 24 palabras | `v1/silabas.py`, `v1b/mapa_tiempos.py` (estimado, sin voz) |
| Animatic | 162,8 s, 540 × 960, 3,2 MB | `ffprobe` de `out/sh02/animatic_sh02_v1b.mp4` |
| Render | 1 min 29 s (4 hilos, contenedor de la nube) | `time npx remotion render …` |
| Cambios visibles | 93 eventos (≥ 0,2 % de los píxeles cambia, separados por más de 0,35 s): uno cada 1,75 s en promedio | ffmpeg a 10 cuadros/s, 108 × 192, diferencia entre cuadros |
| Tramos de más de 3 s sin cambio | 2: la cita (103,2–108,6 s, **a propósito**) y P25 (108,6–112,2 s), que es un **falso positivo**: la línea roja se dibuja de 110,1 a 111,7 s, pero es demasiado fina para el umbral (comprobado con dos cuadros) | lo mismo, y cuadros fijos |
| Créditos de Higgsfield | 0 | — |
| Audio generado | ninguno | restricción de Karma, 17-dic |

No medido: tiempo humano y tiempo de agente de esta sesión (no hay reloj fiable de inicio); el ritmo real de la voz en este texto.
