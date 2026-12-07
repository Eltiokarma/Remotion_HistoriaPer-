# CLAUDE.md — Canal de Historia del Altiplano

Este archivo es la referencia fija del proyecto. Léelo completo antes de tocar código, escenas o
guiones. Si una instrucción puntual del usuario contradice este archivo, gana el usuario, pero
avísale qué regla se está rompiendo.

## 0. Qué es este proyecto

Canal de YouTube de historia de Puno y el altiplano (Perú + Bolivia: Titicaca, collas, lupacas,
aimaras, quechuas, colonia, rebeliones, república). Meta: ~200 videos, ritmo objetivo de un video
semanal bien hecho, no volumen. Los videos se agrupan en **series** sobre un tema (la primera:
*Historia de la corrupción en el Perú*, a partir del libro de Alfonso W. Quiroz).

- **Autor y narrador:** Gerson. Raíz aimara (Azángaro), vive en Juliaca (3825 m). Su voz y su punto
  de vista son el producto.
- **Idioma:** español peruano. Términos en quechua/aimara con su grafía correcta.
- **Motor:** Remotion (React → video). Licencia gratuita (individuo).
- **Máquina de render:** laptop Huawei, i7-11370H (4 núcleos / 8 hilos), Intel Iris Xe, 16 GB RAM.
  4 hilos de render (`remotion.config.ts`), máximo 6, nunca 8.

**El problema que este proyecto existe para resolver.** Los videos hechos con IA salen correctos
pero robóticos: planos de duración idéntica, la misma curva de easing en todo, música pareja de
inicio a fin, narración que llena cada segundo, texto en pantalla que repite la voz, cámara que se
mueve sin motivo. Nada está mal, pero nada está decidido.

**Regla madre:** cada elemento en pantalla debe existir por una decisión, no por defecto. Si no
puedes explicar por qué un plano dura lo que dura, o por qué algo se mueve, está mal.

**Y el propósito:** educar, no solo exponer y sorprender. El espectador tiene que poder armar
párrafos: entender una idea, verla probada y quedarse con ella antes de la siguiente (§8).

## 1. Tres niveles de reglas

Una serie se hace en el tiempo y necesita libertad para decidir. Por eso las reglas no pesan igual.

### 1.1 Innegociables

No tienen excepción.

1. **Narración: la voz «Joder Jolines» de ElevenLabs**: el clon de la voz de Gerson
   (`sku3dGbfu1taqEDqvHsQ`; modelo v3 en el 0·1 y `eleven_v4` desde el episodio de la deuda, por pedido de Gerson el
   2026-11-19; ese episodio pasó de 0·2 a 0·3 al renumerar el 2026-11-21, y el nuevo 0·2 también va con `eleven_v4`). **Decidido por Gerson el 2026-11-10**, en lugar de grabar.
   Se genera con `scripts/narracion.py`: **una toma por escena** (no frase por frase: suena cortada y a
   distancias distintas del micrófono; ver `videos/001-el-hombre/revision_gerson_2026-11-10.md`), los
   respiros del guion garantizados con el aire de la propia toma, carraspeos limpiados, y después
   `scripts/beats_a_la_voz.py` mueve los beats a la voz y `scripts/montar_musica.py` la música.
   Riesgo a la vista: la política de YouTube de julio de 2025 sobre «contenido inauténtico» puede
   desmonetizar voz sintética sobre material producido en serie; se declara en YouTube que el
   contenido usa voz generada y cada episodio tiene que sostenerse por su guion y su dirección
   propia (§1.1·4), no por volumen. Nunca un clon de una persona real sin su permiso.
   **Desde el 2026-12-03, por decisión de Gerson:** los episodios que produce ChatGPT (Ep. 3 y Ep. 4 de la serie de la
   corrupción) llevan la misma voz clonada en Higgsfield («Joder Jolines» de Higgsfield), aprobada por él al oírla. Valen las
   mismas reglas: una toma por escena, −16 LUFS y cotejo de la toma contra el guion.
2. **Rigor histórico.** Todo dato (fecha, cifra, nombre) tiene su fuente en `fuentes.md` del video.
   Si no la tiene, se marca `[VERIFICAR]` y no se renderiza el final hasta resolverlo. No se
   inventan datos: si falta uno, se marca y se sigue. Una frase entre comillas o compuesta como cita
   es **textual**, copiada de la página (las fichas están en `bibliografia/`); si no, se dice sin
   comillas. Las cautelas del autor («casi con seguridad», «habría», «preliminares») se conservan.
3. **Imágenes con licencia clara.** Dominio público, CC compatible con uso comercial o material
   propio. Origen y licencia de cada asset en `fuentes.md`.
4. **Nada de plantillas clonadas.** Cada video tiene al menos una secuencia visual pensada para su
   tema. La plantilla es gramática, no molde.
5. **Archivos pesados fuera de git, en Cloudflare R2** (bucket `historia-recursos`, decidido por Gerson el 2026-11-28; `npm run recursos:subir` / `recursos:bajar`, con el manifiesto `recursos/manifiesto.json` en git). La voz grabada (WAV), las imágenes pesadas y `out/` están en
   `.gitignore` (excepción: SVG, JSON, fuentes tipográficas y el audio chico: el sintetizado, la
   música ya recortada a la escena en MP3, a 128–192 kb/s y 2 MB o menos por escena, y la narración
   de ElevenLabs en MP3 en `voz/`. Los WAV originales de Suno y sus stems quedan fuera, en
   `musica/suno/`. Decidido por Gerson el 2026-11-10).
   **R2 es la única fuente** (Gerson, 2026-12-07). No hay originales en ninguna computadora: las imágenes se generan en
   Higgsfield (o con un script, como `aplanar.mjs`) y se suben a R2 en la misma sesión, con `npm run recursos:subir` y el
   commit de `recursos/manifiesto.json` en el mismo commit que las usa. Una sesión nueva empieza sin imágenes: antes de
   medir, sacar cuadros o renderizar, baja las del episodio con `node scripts/recursos.mjs bajar --video <carpeta>` (~1 GB,
   unos 2 min), sin pedir permiso aparte, porque es parte del render. Si R2 y el manifiesto no coinciden, manda R2: la bajada
   corrige el manifiesto y hay que commitearlo. Nunca se le pide a Gerson que suba algo «desde su computadora», y el render
   de GitHub Actions no baja de R2 (saldría con huecos): las previas se hacen en la sesión.

### 1.2 Reglas de oficio

Las de §3 a §8. Son el punto de partida: evitan lo robótico. **Se pueden romper**, pero solo a
propósito: la excepción se declara en `escenas.json` con su motivo y `npm run validar` la muestra
como decisión, no como error.

```json
"excepciones": [
  { "regla": "paleta", "escenas": ["s09"], "motivo": "el cartel de obra pide amarillo; sale del ocre y solo aparece ahí" }
]
```

Reglas que se pueden declarar: `duraciones-parejas`, `intensidad-plana`, `pico-temprano`,
`sin-silencio`, `estados-musica`, `ducking`, `largo-silencio`, `paleta`, `texto-repite-voz`,
`pregunta-tardia`, `ensenar` (la lista y su descripción están en `src/esquema.ts`, `REGLAS_DE_OFICIO`).
Una excepción sin motivo no es una decisión.

### 1.3 Gramática de la serie

Lo que se repite en todos los episodios de una serie y le da identidad. Libera al resto del
episodio para inventar. Para *Historia de la corrupción en el Perú*:

- **La ficha a máquina** (`Ficha`): lugar, fecha, institución, en monoespaciada con su cuadrito rojo.
- **Las pruebas de imprenta** abren y cierran: el libro como objeto que se corrige, se limpia y se
  cierra.
- **El índice como mapa de la serie** (`IndiceSerie`): en cada episodio, encendido el capítulo
  donde estamos.
- **Una palabra clave por episodio** a pantalla completa, como conclusión de un párrafo, quieta
  (no más de una: si hay más, se declara `texto-repite-voz`).
- **El rojo** es para el corrector (subrayar, tachar, señalar el dato) y para la culpa (la deuda
  inflada, la flecha hacia el Estado); apagado, para una pérdida (§4). Las dos primeras, decididas
  por Gerson el 2026-11-03. Fuera de eso, no: si el rojo aparece en todo, ya no significa nada.
- **El tema del canal** (quena sobre bombo y charango) suena solo al final.
- **El expediente** (dictado por Gerson el 2026-12-01): el corcho de la evidencia, la galería de flechas
  por tipo de relación, el acta por personaje con su sello (impune o no), los rostros como foto de
  expediente y los respiros del gato y el cuervo. Todo en [`videos/DIRECCION_EXPEDIENTE.md`](videos/DIRECCION_EXPEDIENTE.md),
  que manda sobre los animatics.

## 2. Estructura del repo

```
historia/
├── CLAUDE.md                     ← este archivo
├── bibliografia/                 ← fichas de lectura de los libros de la serie: citas textuales con página
├── src/
│   ├── Root.tsx                  ← registra los videos, cada escena sola y el catálogo
│   ├── esquema.ts                ← forma de escenas.json (zod) y las reglas de oficio
│   ├── registro.ts               ← lista de videos (npm run nuevo-video la actualiza)
│   ├── escenas/<Escena>/         ← catálogo: esquema.ts (props, beats, ejemplo) + Escena.tsx
│   ├── components/               ← piezas reutilizables: graficos/, texto/, atmosfera/, audio/
│   ├── direction/                ← gramática: easings.ts (peso), anim.ts, ritmo.ts, timing.ts, voz.ts
│   ├── estilo/                   ← fuentes, colores, rutas de archivos
│   └── templates/                ← VideoLargo (16:9) y el catálogo del Studio
├── videos/NNN-slug/
│   ├── guion.md                  ← lo escribe/revisa Gerson
│   ├── escenas.json              ← plan de dirección (§9)
│   ├── fuentes.md                ← bibliografía y licencias de assets
│   ├── glosario.txt              ← nombres propios (para los subtítulos)
│   ├── voz_provisional.txt       ← texto para la voz de trabajo (TTS)
│   ├── escaleta.md               ← GENERADA: voz, imagen y sonido segundo a segundo (§8)
│   └── diagnostico.md            ← revisión del guion contra imagen e intención
├── public/
│   ├── compartido/               ← fuentes, texturas, efectos y ambientes de todos los videos
│   └── videos/NNN-slug/          ← música, voz (fuera de git), voz-provisional, imagenes (fuera de git)
├── scripts/                      ← validar, escaleta, nuevo-video, generar_audio, generar_texturas, voz_provisional
└── laboratorio/                  ← muestras de 5 s para probar herramientas (entrada propia de Remotion; ver su README)
```

Cada video es datos (guion + escenas), no un proyecto aparte. Los componentes se comparten.
`README.md` tiene la tabla «quiero cambiar X → archivo Y».

**Dirección de video.** [`DIRECCION_DE_VIDEO.md`](DIRECCION_DE_VIDEO.md) es la guía transversal del
formato «El profe que explica» (gancho, pizarra, brillo de lo que se nombra, remates, contexto de
fechas, respeto en lo humano, música final). Si una escena la contradice, gana la guía, salvo que el
director diga otra cosa en las notas de revisión del video (`videos/NNN-slug/revision_*.md`). Las
etiquetas de esas notas (§5 de la guía): `VERIFICAR` no sale en pantalla hasta confirmarse;
`LICENCIA` se aplica y se registra en `fuentes.md`; `EN OBSERVACIÓN` se aplica la opción recomendada
y se marca; `DEFINIR` no se inventa: queda un marcador visible (`Marcador`); `BLOQUEADO` espera el
manuscrito; `IDEA` no se ejecuta sin aprobación. Al aplicar una revisión, se agrega al final de ese
archivo su «Estado de la revisión».

## 3. Montaje y ritmo

**Prioridades al decidir un corte (Walter Murch, regla de seis):**

1. Emoción (51 %): ¿qué debe sentir el espectador aquí?
2. Historia (23 %): ¿avanza el relato?
3. Ritmo (10 %): ¿se siente el pulso correcto?
4. Trayectoria del ojo: ¿dónde está mirando el espectador al cortar?
5. Plano 2D de la pantalla: continuidad de direcciones.
6. Espacio 3D: continuidad espacial.

Si un corte es técnicamente limpio pero emocionalmente muerto, está mal. Si sirve a la emoción
aunque rompa continuidad, probablemente está bien.

**Reglas de ritmo** (`src/direction/ritmo.ts`, las revisa `npm run validar`):

- No tres planos seguidos con la misma duración (tolerancia ±10 %).
- Alternar compresión y respiro: ráfagas de planos cortos (1,5–3 s) seguidas de un plano largo
  (6–12 s) que deja asentar.
- El plano más largo de cada sección va en su momento de mayor peso emocional, no al inicio.
- Un plano con texto dura al menos lo que se tarda en leerlo (≈ 0,3 s por palabra + 1 s).

**Montaje por choque (Eisenstein) y efecto Kuleshov.** El significado nace de la yuxtaposición. El
orden es el mensaje: antes de fijar una secuencia, pregúntate qué lee el espectador en la
transición. Al menos una yuxtaposición deliberada por video, anotada en `"intencion"`.

## 4. Movimiento y animación

**Los 12 principios de la animación** (Thomas y Johnston, *The Illusion of Life*). Este canal anima
papeles, mapas, gráficos y cámara, no personajes: cada principio se traduce a ese mundo, y algunos
se usan con mesura a propósito.

| # | Principio | Cómo se hace aquí | Herramienta |
|---|---|---|---|
| 1 | Comprimir y estirar | Solo en lo físico que cae, aterriza o se transforma; nunca en texto que se lee ni en datos (ver abajo) | `impacto()`, `estiraCon()` |
| 2 | Anticipación | Lo que arranca con decisión primero va un poco hacia atrás: una cámara que se lanza, una ruta que sale, algo que salta | `anticipa()` |
| 3 | Puesta en escena | Una idea por cuadro; luz y viñeta donde tiene que ir el ojo (§5) | `Luz`, viñetas |
| 4 | Directo y pose a pose | Pose a pose: los beats anclados a la voz. Directo: lo procedural (agua, partículas, papel que tiembla) | `beats`, `azar()` |
| 5 | Acción continuada y superpuesta | Nada se detiene de golpe ni todo a la vez: lo que llega se pasa y vuelve; las piezas se asientan en cascada con 2–6 frames de desfase | `asienta()`, `spring()` |
| 6 | Acelerar y desacelerar | Todo movimiento declara su peso; ninguno es lineal | `tramo(…, peso)` |
| 7 | Arcos | Lo que viaja describe una curva: rutas, flechas, objetos que caen o entran. Una línea recta solo si el guion la pide (una regresión, un borde) | `arco()`, `arqueo()` |
| 8 | Acción secundaria | Algo pequeño que acompaña y no compite: el paralelo que se enciende, el contador que suma, el tic al pasar, el polvo del sello | `Sfx`, detalles |
| 9 | Tiempo | La duración la manda la voz; lo importante se mueve más lento y con más masa | beats, pesos |
| 10 | Exageración | Reservada para el dato fuerte de cada video (el engranaje que se traba, la banda vacía). Si todo se exagera, nada pesa | — |
| 11 | Dibujo sólido | Volumen en un mundo plano: sombras, capas, paralaje, papel con relieve | `Papel`, paralaje |
| 12 | Atractivo | La gramática de la serie (§1.3): papel, tinta, rojo de corrector, grabado | — |

Las variaciones de peso cuentan: si casi todo es `natural`, el video vuelve a sonar a plantilla.
`natural` queda bien para aparecer y desvanecerse; lo que se mueve declara su peso de verdad: lo que
cae acelera (`tenso`) y golpea, lo que se levanta frena (`pesado`), lo importante va `solemne`, un
trazo rápido va `ligero`.

**Comprimir y estirar, sin que se note.** Tiene que ser indetectable: se nota cuando falta (lo que
cae se clava en seco, flota o se hunde en la mesa), no cuando está.

- **Según desde dónde se ve.** De costado (un libro que baja a la repisa, un cartel que se clava,
  una gota): al caer se estira apenas con la velocidad (`estiraCon`) y al tocar se aplasta desde el
  punto de contacto (`transformOrigin` en la base). Desde arriba, cayendo hacia la cámara (un sello):
  no se deforma; se pasa apenas de tamaño y vuelve.
- **Según el material** (`impacto(t, contacto, fuerza)`; aplastamiento máximo en dos cuadros, un
  rebote, vuelve en ~0,25 s): pila de papel 0,025 · lámina o madera 0,035 · cartón y libros 0,05 ·
  líquido 0,12 con más temblor (el mercurio). Piedra y metal macizo: nada, rebotan.
- **El área no cambia:** lo que se aplasta se ensancha lo mismo (`sx · sy = 1`).
- **Nunca** en texto que se lee, en barras o puntos de datos ni en la cámara: esos se mueven (se
  pasan y vuelven, anticipan, van en arco), no se deforman.

**Easings por peso** (`src/direction/easings.ts`): `solemne`, `pesado`, `natural`, `ligero`,
`tenso`. Nunca un easing global; cada animación declara su peso (con `tramo(t, desde, dura, peso)`).
Para lo físico (caída, rebote, asentamiento), `spring()` con `config` explícito.

**Cámara.**

- Toda cámara se mueve por un motivo, y el motivo se anota en `escenas.json` (`"camara"`: beat,
  movimiento, motivo). Lo que no está anotado es cámara quieta. Movimiento sin motivo = protector
  de pantalla.
- Planos estáticos permitidos y necesarios: al menos 20 % del tiempo con cámara quieta.
- No mover todo a la vez: si la cámara se mueve, los elementos quietos; si los elementos se mueven
  (una pluma que escribe, un afiche que se pega), la cámara quieta.

**El movimiento guía.** Cuando el guion pasa de un momento a otro (de una fecha a otra, de un
lugar a otro, de una causa a su efecto), el espectador no salta: **recorre**. Que pueda atravesar
en la cabeza los meses, los kilómetros o los pasos que hay en medio es lo que le permite ordenarlos
(secuenciar), y llegar da satisfacción.

- Un recorrido tiene un camino visible (una línea de tiempo, una ruta en el mapa, una cadena de
  causas), un destino que se anuncia antes de llegar y una cámara que lo sigue con peso: arranca
  despacio, viaja y frena (`solemne` o `pesado`, nunca lineal).
- Elementos que guían el ojo, elegidos por lo que pasa y lo que se siente, no por adorno: lo
  recorrido se enciende y lo que falta queda punteado; una flecha va delante; las marcas se
  iluminan al pasar; el destino brilla más mientras nos acercamos; lo que queda atrás se
  desvanece. Colores con sentido: el rojo apagado para una pérdida, el ocre que brilla para lo que
  se logró.
- El sonido cuenta el camino: un tic por tramo que pasa, un golpe o una hoja al llegar.
- Al llegar, la cámara se abre para que se vea el camino entero: el viaje queda como mapa.
- Recorrer no es mover por mover: sigue valiendo «toda cámara con motivo» (el motivo es el paso del
  tiempo o del espacio que dice la voz) y el silencio es su mejor momento (el viaje ocupa la pausa).
- Los modelos: `LineaDeTiempo` en 000·s01 (de la muerte de Quiroz a la salida del libro, mes por
  mes) y en 000·s10 (los siete capítulos, con el largo real de sus años: la cámara va de un
  denunciante al siguiente, mira hacia atrás cuando la voz une a dos, se abre, los capítulos se
  encienden y la línea se vuelve el índice); el viaje Lima → Nueva York en 000·s05 (`Mapa`). Se
  puede aplicar, por ejemplo, a los años entre la tesis y el libro (000·s04).

## 5. Composición

**Contraste y afinidad (Bruce Block).** Afinidad en la exposición, contraste creciente hacia el
clímax, afinidad en el cierre. Cada escena declara `"intensidad": 1–5`; la curva del video sube
hacia el clímax y no es plana (desviación ≥ 1).

**Reglas de cuadro.**

- Una idea por cuadro. Si hay que leer, escuchar y mirar algo distinto al mismo tiempo, sobra algo.
- El texto en pantalla no transcribe la narración: no se escribe la frase. Pero **cada dato clave que dice la voz se escribe en pantalla, corto, cuando se dice**: la persona con su cargo, la fecha, la cifra, el lugar y el concepto nuevo. Así lo pidió Gerson el 2026-11-29, para que el espectador retenga la información, como al comienzo del proyecto con las fichas y las tiras de cartón. Además, la pantalla aporta lo que la voz no dice: la fecha exacta, el nombre completo, la cifra exacta y la cita con su página. No entran más de dos rótulos nuevos a la vez ni quedan más de cuatro encendidos en pantalla (§ Composición en pantalla), y cada uno dura lo que se tarda en leerlo (17 caracteres por segundo). Excepción de la serie: la palabra clave (§1.3).
- El centro con intención (poder, solemnidad); los tercios para tensión y dirección.
- Aire en la dirección de la mirada o del movimiento.
- **Paleta por video** en `escenas.json`: tinta (`fondo`), `papel` y tres acentos (`ocre`, `rojo`,
  `verde`). No se sale de ahí sin declarar la excepción.

### Composición en pantalla (Gerson, 2026-12-05)

Todo lo que se muestra se alinea a una rejilla; reglas completas y rutina en [`videos/COMPOSICION_PANTALLA.md`](videos/COMPOSICION_PANTALLA.md).

- **Rejilla de tercios** (1920 × 1080): x = 96 · 640 · 960 · 1280 · 1824; y = 140 · 360 · 540 · 720 · 984. Los cuatro puntos fuertes (640/1280, 360/720). Texto dentro de x 96–1824, y 140–984.
- **Tolerancia del 10 %**: ±64 px en x, ±36 px en y. Una pieza está alineada si un borde o su centro cae en una banda. Dos bordes del mismo tipo entre 7 y 48 px («casi») son un error: se igualan o se separan.
- **Un esquema por plano, declarado, sin mezclar**: A simetría sobre 960, B escalones (pasos regulares ±10 %), C asimetría equilibrada por pesos. Masa pesada en un tercio, texto de contrapeso en el opuesto; nunca centro y esquinas a la vez sin razón.
- **Saturación**: como mucho 2 rótulos nuevos a la vez, 4 piezas con texto encendidas y 6 visibles; 2–3 tamaños de letra. Cuando el plano se llena, la salida es pasar a otra hoja del corcho (nada se borra; Gerson, 2026-12-05); dentro de una hoja, lo anterior se agrupa o se atenúa.
- **Rutina en cada plano**: cuadros → `scripts/rejilla_cuadros.py` → hoja de contactos → `scripts/composicion_comprueba.py` (avisos, nunca errores).

## 6. Sonido

El sonido transforma lo que se ve; no lo acompaña nomás (Michel Chion). Es la mitad del video.

- **La voz manda.** Va a −16 LUFS. Los ambientes están normalizados a −30 LUFS (14 dB por debajo)
  y bajan 8 dB más cuando hay voz; la música queda entre 20 y 24 dB por debajo de la voz (`duck_db`;
  Gerson, 2026-12-05: antes eran 12–18 dB). El ducking se
  sostiene en las pausas cortas entre frases y vuelve despacio solo en las pausas largas.
- **Silencio deliberado:** al menos un momento de 1,5–3 s sin música por video, justo antes o
  después del dato más fuerte. Es la única ausencia de música permitida (el de «y perdió» del Ep. 1, 2,35 s, lo
  confirmó Gerson el 2026-12-05: «está dramático»). En el guion: `[SILENCIO 2s]`; en `escenas.json`: `audio.silencio`.
- **Música continua (Gerson, 2026-12-05):** todo el video lleva música de principio a fin, sin
  tramos vacíos; la única ausencia permitida es el silencio deliberado de arriba. Sale de la
  biblioteca común (`musica/BIBLIOTECA.md`), no de piezas hechas para un episodio. Sigue sin ser
  alfombra: cambia de estado (bajo, presente, protagonista, nota) y de pista. Se compone sobre los beats de cada escena (`scripts/generar_audio.py`).
- **Cortes J y L** entre escenas por defecto (12 y 15 frames); un corte duro es la excepción y se
  declara (`"transicion_salida": "duro"`).
- **Ambiente real:** viento, agua del lago, feria, campanas. Preferir grabaciones propias de Gerson.
  Los ambientes sintetizados son provisionales.
- **Fades siempre** (mínimo 6 frames). Ningún sonido entra ni sale en seco salvo intención.

## 7. Historia y guion

**Cada escena cambia algo (Robert McKee).** Campo obligatorio `"cambio"`: de qué a qué pasa el
espectador. Si no se puede llenar, la escena sobra.

**Preguntas abiertas.** Abre una pregunta en los primeros 15 segundos y respóndela tarde. Abre
preguntas secundarias dentro de cada sección. Respuesta antes de pregunta = información muerta.

**Lo específico vence a lo genérico.** Mal: "Los campesinos sufrían abusos." Bien: "Les obligaban
a comprar mulas que no necesitaban, a precio triple." Si una frase podría aparecer en cualquier
video de historia, reescríbela con un detalle concreto.

**Punto de vista (Bill Nichols).** Expositivo para contexto; participativo (Gerson en el lugar:
Sillustani, Chucuito, Juli, la plaza de Azángaro, grabado con celular), mínimo una aparición o
grabación de campo por video cuando sea posible; performativo (su relación personal con la
historia) cuando sea honesto y sume.

## 8. Enseñar

Exponer es decir algo; enseñar es que el otro lo pueda decir después. Un video que fluye sin parar
se siente bien y no deja nada. Estas reglas vienen de la investigación sobre aprendizaje con
imagen y palabra (Richard Mayer): segmentar, presentar los conceptos antes de usarlos, señalar la
estructura, juntar en el tiempo la imagen y su palabra, y sacar lo que distrae.

**El párrafo audiovisual.** La unidad no es la frase ni la escena: es el párrafo.

1. **Planteo:** una afirmación o una pregunta. Aparece la imagen ancla.
2. **Prueba:** un dato o un ejemplo concreto. La imagen **suma** algo; no se reemplaza.
3. **Sentido:** qué significa. La imagen se queda quieta.
4. **Respiro:** 1,5–3 s sin voz, con la imagen terminada a la vista. La música sostiene.

**Escribir para el oído.**

- Una idea por frase; frases de menos de 20–25 palabras. Nada de frases de inventario (cinco datos
  con comas).
- El término clave se repite igual; no se cambia por sinónimos.
- Los conceptos se presentan antes de usarlos (deuda interna, consolidación, larga duración…).
- Señales de estructura: «primero», «la segunda», «entonces». Cada sección cierra con una frase de
  «entonces» que recapitula.
- Las cifras, de a una, traducidas a algo que se imagina; dos porcentajes de bases distintas nunca
  van juntos sin decir cuál es cuál.

**Imagen para aprender.**

- Cada imagen nueva llega con su palabra (±0,5 s). Antes, el espectador mira algo que no entiende;
  sin imagen, la palabra se pierde.
- Tableros que **acumulan** en vez de cuadros que se reemplazan: al final de un párrafo, la idea
  completa a la vista (el modelo: el tablero de tarjetas de 000·s07).
- Al final de cada sección, una imagen que junta lo dicho.

**Medirlo.** `npm run escaleta -- NNN-slug` escribe `videos/NNN-slug/escaleta.md`: voz, imagen y
sonido segundo a segundo, con un semáforo por escena (`ENSENAR` en `src/direction/ritmo.ts`):

- ningún tramo de voz de más de 25 s sin una pausa de párrafo (≥ 1 s);
- la voz en ≤ 80 % del tiempo de cada escena (meta del episodio: ~70 %);
- frases de ≤ 25 palabras;
- ≤ 6 nombres y cifras nuevos por minuto.

**El tiempo es del contenido, no del calendario.** Si un tema no cabe en un episodio con párrafos y
respiros, se parte en dos o tres. Una serie puede tardar más videos de lo previsto con tal de que
cada uno enseñe.

## 9. Esquema de `escenas.json`

La forma completa está en `src/esquema.ts` (con zod); el Studio y `npm run validar` dicen
exactamente qué campo está mal.

- **Video:** `id` (`NNN-slug`), `titulo`, `formato`, `fps`, `ancho`, `alto`, `paleta`,
  `pregunta_central`, `atmosfera`, `excepciones` (§1.2), `escenas`.
- **Escena:** `id` (`sNN`), `seccion`, `componente` (una escena del catálogo), `duracion_s`
  (narración estimada; si hay voz, manda la voz), `cola_s` (lo que sigue después de la voz),
  `intensidad`, `cambio`, `intencion`, `transicion_salida`, `beats` (segundos de cada momento
  clave), `beats_ajustados`, `props` (los datos que dibuja la escena; los valida su `esquema.ts`),
  `camara` (§4), `audio` (`musica`, `ambientes`, `silencio`, `duck_db`, `duck_ambiente_db`),
  `estado_musica`.

## 10. Subtítulos

- Transcribir la narración real con whisper.cpp (modelo `small` o `medium`), con `glosario.txt`
  como prompt inicial para que reconozca nombres andinos.
- Revisar y corregir siempre a mano antes del render final. Whisper falla con quechua y aimara.
- Nativos en Remotion. En el formato largo, legibles y sin animación palabra por palabra estilo
  TikTok; en shorts sí se permite. (Pendiente: se hacen cuando el guion esté cerrado.)

## 11. Convenciones de código (Remotion)

- TypeScript estricto (`npm run typecheck`).
- Animación solo con `useCurrentFrame()` + `interpolate()` / `spring()` (o `tramo()`, que ya hace
  clamp y usa los pesos). Nada de transiciones CSS ni `setTimeout`.
- `interpolate` siempre con clamp salvo intención explícita.
- Easings desde `direction/easings.ts`; nunca `Easing.bezier` suelto en un componente.
- Assets con `staticFile()` a través de `estilo/recursos.ts` (`compartido()`, `delVideo()`, `sfx()`).
- Los componentes reciben los datos por props desde `escenas.json`; ningún contenido de un video
  escrito en un componente. Una escena nueva: `src/escenas/<Escena>/esquema.ts` (esquema, beats,
  ejemplo) + `Escena.tsx`, registrada en `esquemas.ts` e `index.ts`; aparece sola en el catálogo.
- Aleatorio siempre con semilla (`azar()`): el mismo dibujo en cada render.
- `npm run reglas` comprueba lo que se puede comprobar de esta lista (curvas sueltas, azar sin
  semilla, reloj, temporizadores, CSS animado, fuentes remotas, fondos que Remotion no espera); corre
  en la CI. Una excepción se declara con `// reglas-permitir: <regla> — <motivo>`.

## 12. Render

- Desarrollo: `npm run studio`.
- Una escena: `npx remotion render v000-quiroz-s04 out/s04.mp4`.
- Final: `npx remotion render v000-quiroz out/000-quiroz.mp4`.
- Antes de cada render final: `npm run validar -- NNN-slug --final` sin errores.
- En GitHub, sin ocupar la laptop: Actions → **render** → «Run workflow» (video, escena opcional,
  `vista-previa` de ~50 MB a 720p o `final` a 1080p). El MP4 queda como artefacto 14 días
  (`.github/workflows/render.yml`). La narración de ElevenLabs está en git (`voz/*.mp3`), así que
  el `final` ya la encuentra.

## 13. Checklist antes de dar un video por terminado

**Historia**

- [ ] La pregunta central se abre en los primeros 15 s.
- [ ] Toda escena tiene `cambio` real.
- [ ] Ningún `[VERIFICAR]` pendiente; `fuentes.md` completo.
- [ ] Al menos un detalle específico memorable por sección.

**Enseñar**

- [ ] La escaleta no tiene escenas en rojo (o la excepción `ensenar` está declarada con motivo).
- [ ] Cada concepto se presenta antes de usarse.
- [ ] Cada sección cierra con un «entonces» y una imagen que junta lo dicho.

**Ritmo e imagen**

- [ ] No hay tres planos seguidos de duración similar.
- [ ] La curva de intensidad sube hacia el clímax.
- [ ] Toda cámara en movimiento tiene `motivo` en `escenas.json`.
- [ ] ≥ 20 % del tiempo con cámara quieta.
- [ ] El texto en pantalla no repite la narración (salvo la palabra clave).
- [ ] Al menos una yuxtaposición deliberada.

**Sonido**

- [ ] Al menos un silencio deliberado.
- [ ] La música suena de punta a punta (salvo el silencio deliberado) y cambia de estado al menos tres veces.
- [ ] Transiciones con J/L por defecto.
- [ ] Ningún audio entra o sale en seco sin intención.

**Autenticidad**

- [ ] Narración de ElevenLabs en una toma por escena, sin cortes ni cambios de distancia.
- [ ] Hay una secuencia visual propia de este tema (no solo plantilla).
- [ ] Grabación de campo o aparición de Gerson, si el tema lo permite.

Prueba final: ver el video completo sin mirar la pantalla, solo escuchando. Si el audio solo no
sostiene la atención, el video no está listo. Y otra: al terminar, ¿el espectador podría explicar
con sus palabras la idea central? Si no, el video expuso pero no enseñó.

## 14. Cómo trabajar conmigo (Claude Code)

- **Un episodio se produce con agentes en paralelo**: skill `producir-episodio` (orquestador = el modelo más avanzado; agentes
  intermedios con un skill cada uno; auditorías en paralelo y un árbitro que resuelve sus contradicciones; las lecciones de
  todas las correcciones en su `lecciones.md`). Decidido por Gerson el 2026-12-04.
- **Nivel Ep. 1**: para llevar cualquier episodio al nivel que alcanzó el Ep. 1 después del A7, se sigue
  [`.claude/skills/producir-episodio/NIVEL_EP1.md`](.claude/skills/producir-episodio/NIVEL_EP1.md) (rondas G, H e I de Gerson,
  2026-12-05).
- **Render solo con pedido**: para revisar se sacan cuadros fijos y hojas (`scripts/cuadros_episodio.mjs`); un video se renderiza
  solo cuando Gerson lo pide (§15; así se trabajó la ronda de Gerson del 2026-12-05).

- Antes de escribir componentes nuevos, revisa si uno existente con otras props resuelve el caso
  (carpeta «catalogo» del Studio).
- Cuando cambie el guion, primero la voz provisional y la escaleta; después las escenas.
- Cuando propongas escenas, explica en una línea la intención de cada decisión de ritmo, cámara y
  sonido. Si no hay intención, no hay decisión.
- Si un pedido produciría un resultado robótico según este archivo (todo animado, música
  constante, planos iguales, voz sin pausas), dilo y propone la alternativa.
- No inventes datos históricos. Si falta un dato, márcalo `[VERIFICAR]` y sigue.
- **Auditar cada entrega visual con los skills.** Antes de entregar un animatic, una escena o un storyboard, se revisa con `estructura-visual-motion` (y con `direccion-historia` si toca guion o sonido). Se entrega la versión mejorada junto a la anterior, con la auditoría escrita: qué falló, qué se cambió y cómo se midió. Pedido de Gerson el 2026-11-21.
- Lecturas de referencia detrás de estas reglas: Murch (*En el momento del parpadeo*), Block (*The
  Visual Story*), Chion (*La audiovisión*), McKee (*El guion*), Thomas & Johnston (*The Illusion of
  Life*), Williams (*The Animator's Survival Kit*), Nichols (*Introducción al documental*), Mayer
  (*Multimedia Learning*).

## 15. Skills oficiales de Remotion

Instalados en `historia/.agents/skills/` (con enlaces en `historia/.claude/skills/` para Claude
Code), versión fijada en `skills-lock.json`. Son los de `remotion-dev/skills` (13: el enrutador
`remotion-best-practices`, `remotion-markup`, `remotion-render`, `remotion-maps`,
`remotion-captions`, etc.). Sirven para la técnica de Remotion. **Cuando choquen con este archivo,
manda este archivo.** Choques conocidos:

| El skill dice | Aquí se hace | Por qué |
|---|---|---|
| `Easing.bezier()` o `Easing.spring()` directo en cada `interpolate()` | Pesos de `direction/easings.ts` con `tramo(t, desde, dura, peso)`; `spring()` con `config` explícito solo para lo físico (§4, §11) | Cada movimiento declara su peso; si cada componente inventa su curva, el video vuelve a sonar a plantilla |
| `interpolate()` en línea y `<Interactive.*>` para editar en el Studio | Los datos vienen de `escenas.json` por props (§11); para piezas editables en el Studio, ver la fila de `<Interactive.*>` más abajo | El contenido de un video no vive en un componente |
| Imágenes con `<CanvasImage>` | Rutas de `estilo/recursos.ts` y `<Img>`; texturas por `PrecargaTexturas` | `<Img>` es lo que Remotion espera antes de capturar; la precarga del canal depende de eso |
| Google Fonts | Fuentes locales de `public/compartido/fuentes` (`estilo/fuentes.ts`) | El render no depende de internet y sale igual en cualquier máquina |
| `remotion-create`: crear un proyecto o una composición nueva | `npm run nuevo-video` para un video; escenas nuevas en `src/escenas/` (§11); pruebas en `laboratorio/` | El repo ya tiene su estructura |
| «No renderizar salvo pedido explícito; abrir el Studio» | En episodios, igual. En el laboratorio, medir y renderizar **es** la tarea | Las muestras se juzgan por el clip y su registro |
| `<Interactive.*>` con claves en línea (`Easing.bezier` numérico) para editar en el Studio | Se permite en las **piezas del catálogo** (diseñarlas y afinarlas en el Studio), solo con curvas que sean exactamente un peso (`npm run reglas` lo comprueba). Los **episodios** no se editan en el Studio: son datos en `escenas.json` (ver «Para escalar» abajo). **Decidido por Gerson el 2026-11-10** | El Studio escribe las ediciones en el código; los pesos siguen mandando |
| Versión 4.0.540 de las instrucciones | El proyecto usa Remotion 4.0.539 | No se actualiza Remotion solo porque lo diga un skill; se decide aparte (`remotion-upgrade` solo cuando se pida) |

**Para escalar a ~200 videos (decidido por Gerson el 2026-11-10).** Tres capas:

1. **Catálogo de piezas**, diseñado una vez (`src/escenas/`, `src/components/`): se afinan en el Studio
   editable (laboratorio, muestra 12) y quedan para todos los videos. Mejorar una pieza mejora todos.
2. **Cada episodio es datos**: guion, `escenas.json` (qué pieza, qué textos, qué beats) y la voz. No se
   copia código por episodio, salvo la secuencia propia de su tema (§1.1·4), que entra al catálogo.
3. **Revisión y render automáticos**: `npm run reglas`, `npm run validar`, la escaleta y la CI.

El tiempo de cada episodio lo manda la voz, en los beats de `escenas.json`. Pendiente (idea, sin
aprobar): un editor de beats sobre la onda de la voz que escriba en `escenas.json`. Efectos tipo
After Effects: `@remotion/effects` (laboratorio, muestra 13); los que usan WebGPU (pasar página,
esfera, cilindro) necesitan GPU: probarlos en la laptop antes de usarlos en un episodio.

Útiles sin choque: `remotion-render` (opciones de render), `remotion-maps` (técnicas de mapas;
con datos con licencia, §1.1), `remotion-captions` (subtítulos, §10), `remotion-docs` (consultar la
documentación vigente).

**Skills de terceros evaluados** (2026-11-05, a pedido de Gerson): los de Emil Kowalski
(`emilkowalski/skills`, MIT) y Impeccable (`pbakaus/impeccable`, Apache 2.0) son para interfaces web.
No se instalan tal cual porque empujarían a lo que aquí está prohibido (transiciones CSS, curvas
sueltas, «nunca ease-in», menos de 300 ms). Lo que vale para video (decidir si algo se mueve, papeles
y coreografía, lo secundario atado al golpe) está adaptado en
`historia/.claude/skills/canal-historia/movimiento.md`, con la tabla de choques.

El skill propio del canal está en `historia/.claude/skills/canal-historia/` (no lo instala ni lo
actualiza la CLI de Remotion; comprobar que siga después de un `update`).

Actualizarlos: `npx remotion skills update`, revisar el diff (son instrucciones que el agente
obedece) y actualizar esta tabla si aparece un choque nuevo.
