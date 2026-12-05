# Ep. 3 · Bloque 0:00–2:00, primera parte: el gancho en el palacio (5 de diciembre de 2026)

Pedido de Gerson, 5 dic. El video se revisa en bloques de 2 minutos; unos cambios son de todo el episodio y otros solo de su bloque. Este
es el primer tramo del bloque 0, hasta el segundo 20, con su render.

## Qué se pidió y qué se hizo

| Pedido | Hecho |
|---|---|
| Los primeros 8 s no van en el corcho: de fondo, el Palacio de Gobierno de esa fecha | La escena abre **dentro** de una ventana-escenario (`V_PALACIO`, `ya=True`) con el palacio de los virreyes hacia 1850 visto desde la Plaza Mayor. **Es una recreación** (Higgsfield `gpt_image_2_6`) y lleva el sello RECREACIÓN en el riel. La imagen de época no se pudo bajar (ver «Pendiente») |
| Los dos personajes de cuerpo entero, con animaciones distintas, de al menos 6 cuadros cada uno | Echenique (`echenique-fuera-de-plazo`): de pie, habla, levanta el dedo, saca el reloj, lo muestra y lo guarda. El intermediario (`intermediario-presenta`): ofrece la carpeta atada, la señala, se sorprende, protesta y piensa. Son 6 cuadros cada uno, anclados a las palabras de la voz (pose a pose; `pose()` en `animatic_escenas.py`) |
| Desde el segundo 8, otros 6 cuadros por personaje: la silueta de Torrico le aprueba los documentos | Desde «Días después» (7,4 s), el intermediario entrega la carpeta, espera, la recibe con el lacre, la mira y hace una venia (`intermediario-recibe-aprobado`). La silueta (`torrico-sombra-sella`) la recibe, la abre, alza el sello, sella, la devuelve y se retira. Lleva sonido de sello y la plaza se apaga |
| 1 s entre esa escena y la pregunta | Toma nueva de s00 con `[PAUSA 1s]`: de «…lo pedido» (11,82 s) a la pregunta (12,82 s) hay 1,0 s de aire. Antes había 0,5 s. El negro entra a los 12,67 s |
| Pregunta nueva: «¿Cómo se enriquecieron los primeros gobernantes con el dinero del guano?» | Toma completa de s00 regenerada (una toma por escena) con la voz del canal (elevenlabs_v4). Se cotejó con Whisper: 99 % del guion, −15,7 LUFS. Va en negro y en tres líneas parejas, de 12,9 a 16,4 s |
| Después de la pregunta, el corcho con las fotos | Al salir del negro, el corcho clava el caso de a dos: Echenique y la silueta del intermediario, FUERA DE PLAZO con el reloj, el expediente con el sello APROBADO y el saco de guano con su flecha. Siguen las dos pilas (5 → 24 millones), como antes |

**Sonido** (`audiovision` y `audiovision-2`):

- **La plaza suena** mientras la cámara está dentro del palacio (`03-plaza-lima-1707`, a nivel de ambiente) y se va con el negro.
- **El sello tiene su golpe.**
- **La música entra a los 0,3 s, baja**, y sube a «presente» con «Y aquel reclamo no fue un caso suelto». Antes no entraba hasta el
  segundo 18: chocaba con la regla de música continua del 5 de diciembre (CLAUDE.md §6).

## Cómo se midió

- **Render** de los cuadros 0–629 a 1920 × 1080 (`render_tramos.sh`, 110 s en el contenedor de la sesión): **21,0 s, −15,7 LUFS integrados**.
  `silencedetect` (−45 dB, 0,4 s) no encuentra silencios.
- `npm run validar -- 003-la-deuda-defraudada`, `typecheck` y `reglas`: en verde. Los avisos de composición son los de antes.
- **Observado** en cuadros a 1 s y en el render:
  - los personajes cambian de pose con la voz;
  - la silueta sella cuando se dice «aprueba ese reclamo»;
  - la pregunta se lee entera;
  - el corcho entra al salir del negro.
- **Desconocido:** cómo suena. Nadie lo escuchó.

## Pendiente

1. **Imagen de época del palacio.** Commons quedó bloqueado desde esta sesión: el clasificador del entorno negó la descarga. Hay que buscar
   un grabado o una litografía de dominio público de la Plaza Mayor de Lima de 1830–1860 y reemplazar el fondo, que es una línea en
   `animatic_escenas.py`.
2. **Escribano:**
   - «primeros gobernantes» es impreciso: Castilla y Echenique fueron los primeros de la era del guano, no de la república;
   - Torrico como el que aprueba es decisión de dirección: el libro dice «el gobierno» (Q, p. 171).
3. **Escuchar el tramo.**

## ¿Se aplicaron `audiovision` y `audiovision-2` en los otros bloques?

**Sí, el 4 de diciembre, pero con el criterio de ese día.**

- **Qué se aplicó.** `musica_v5_2026-12-04.md`, `recursos_sonido_2026-12-04.md` y `sonido_a1_2026-12-04.md` citan los dos skills: spotting,
  jerarquía bajo la voz, silencio de Novoa, rima sonora de la pila y fuera de campo del ganado.
- **El concepto de entonces.** Música «por estados con ausencias», con piezas propias del episodio.
- **Lo que cambió el 5 de diciembre.** Gerson fijó tres reglas (CLAUDE.md §6):
  - música de punta a punta;
  - música de la biblioteca común;
  - 20–24 dB bajo la voz.
- **Ninguna de las tres está aplicada en los bloques siguientes.** Medido sobre `escenas.json` (inicio de cada pieza más su largo, en
  segundos estimados sin los respiros), la música cubre **≈ 58 %** del episodio. Hay huecos largos:
  - s01, de 0 a 27 s;
  - s02, de 0 a 27 s;
  - s06, de 0 a 55 s.
- **Por qué no se notó.** La muestra completa no tenía «silencios» porque la mesa y los ambientes suenan siempre. Por eso `silencedetect`
  no los detectaba.
- **Qué hacer.** Este es un cambio transversal: hay que aplicarlo en cada bloque de 2 minutos al revisarlo.
