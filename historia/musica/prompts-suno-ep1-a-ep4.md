# Banda sonora de los episodios 1 a 4: prompts de Suno

*Historia de la corrupción en el Perú*, episodios 1 a 4. Borrador del 2026-11-28, escrito con las
reglas de [`docs/REGLAS_SUNO.md`](../../docs/REGLAS_SUNO.md), en la versión que actualizó Gerson ese
mismo día: LYRICS con líneas de instrumentos y acordes, sin nombres de sección, y STYLE con frases
separadas por comas. También siguen `historia/CLAUDE.md` §1.3 y §6, y la sección **Sonido** de cada
escena de los guiones:

| Episodio | Carpeta | Guion |
|---|---|---|
| 1 · La plata y el mercurio (1750–1820) | `videos/005-la-plata-y-el-mercurio` | `guion.md` |
| 2 · Saqueo patriota (1777–1849) | `videos/002-saqueo-patriota` | `guion-v2.md` |
| 3 · La deuda defraudada (1850–1852) | `videos/003-la-deuda-defraudada` | `guion-v2.md` |
| 4 · El lavado (1852–1871) | `videos/004-el-lavado` | `guion.md` |

**El enfoque es una biblioteca de pistas por episodio, no una pista por escena.** Las voces reales
todavía no existen, y sin ellas no hay beats contra los que cortar. Cada episodio tiene entre cinco
y seis pistas instrumentales de 2 a 3 minutos, una por estado: tensión, respiro, protagonista,
golpe y cierre. Después, `scripts/montar_musica.py` las recorta y las funde sobre los beats de cada
escena. La tabla de uso de cada episodio dice qué pista va en cada escena y en qué estado, según el
guion. Es orientativa: el corte final se decide con la voz.

---

## 0. Lo que hay que subir

**24 pistas en seis zips**, uno por episodio y uno para el tema del canal. Cada archivo se nombra
como su prompt. Si conservas las dos tomas que da Suno, agrega `-a` y `-b` al nombre
(`ep1-tension-a.wav`, `ep1-tension-b.wav`).

| Zip | Pistas |
|---|---|
| `ep1-musica.zip` | `ep1-tension.wav` · `ep1-respiro.wav` · `ep1-recorrido.wav` · `ep1-golpe.wav` · `ep1-rebelion.wav` · `ep1-cierre.wav` |
| `ep2-musica.zip` | `ep2-tension.wav` · `ep2-respiro.wav` · `ep2-recorrido.wav` · `ep2-golpe.wav` · `ep2-cierre.wav` |
| `ep3-musica.zip` | `ep3-tension.wav` · `ep3-respiro.wav` · `ep3-recorrido.wav` · `ep3-golpe.wav` · `ep3-cierre.wav` |
| `ep4-musica.zip` | `ep4-tension.wav` · `ep4-respiro.wav` · `ep4-lavado.wav` · `ep4-golpe.wav` · `ep4-cierre.wav` |
| `tema-canal.zip` | `tema-canal.wav` |
| `prologo-musica.zip` | `prologo-cuenta.wav` · `prologo-serie.wav` (agregadas el 2026-11-29) |

Cada zip lleva también un `enlaces.txt` con una línea por pista: archivo, enlace de la canción en
Suno y fecha. Con eso las registro en el `fuentes.md` del episodio (plan, fecha y prompt). Conviene
bajar también los *stems* de las pistas de tensión y de las protagonistas, porque permiten sacar una
capa que choque con la voz o con un efecto. Los WAV y los stems no van a git (CLAUDE §1.1·5).

**Antes de generar:**
- Hay que tener el plan de pago de Suno activo, por el uso comercial.
- Se usa el modo **Custom**, con el modelo v5 o v5.5. El bloque STYLE va en *Style* y el bloque
  LYRICS en *Lyrics*, como en tu modelo.
- La **duración objetivo** es la que debería salir si cada acorde dura un compás de 4/4 (una línea
  son cuatro compases). Suno no la respeta al segundo y no importa, porque todo se recorta en el
  montaje. Si una pista sale de menos de 1:45, vale la pena una segunda toma.

**Los negativos.** Todas las pistas cierran con
`no vocals, no singing, no humming, no voice, no choir`, porque sus LYRICS llevan solo etiquetas.
Las pistas de episodio suman `no quena, no pan flute, no charango`, por la reserva del tema del canal,
y `no synths, no drum kit`, porque la familia de la serie es acústica y Suno tiende a agregar las dos
cosas. Las de golpe suman además `no epic trailer drums, no braams`.

---

## 1. Cómo suena la serie

**La misma familia de timbres en toda la serie**, para que los episodios suenen a una sola obra:

| Familia | Ep. 1 (1750–1820) | Ep. 2 (1777–1849) | Ep. 3 (1850–1852) | Ep. 4 (1852–1871) |
|---|---|---|---|---|
| Cuerdas de época | violone, viola da gamba, cello y conjunto barrocos | cuarteto de época, cello, contrabajo | cuarteto de época, cello, contrabajo | cuarteto de época, cello, contrabajo |
| Arpa o piano | arpa barroca | fortepiano | piano de salón | arpa de concierto y piano |
| Cuero | frame drum (pandero sin sonajas) | tambor de campaña apagado, frame drum | frame drum | timbales, frame drum |
| Madera | woodblock | woodblock (el reloj) | woodblock, claves | woodblock |

**Cada episodio tiene un color propio**, que sale de su época y de su botín:

| Episodio | Color | Centro | La idea musical |
|---|---|---|---|
| 1 · La plata y el mercurio | barroco colonial | mi frigio y la menor | La chacona: un bajo que se repite sin fin, como el sistema que pasa de un gobierno a otro. Encima, el arpa corre como el mercurio. |
| 2 · Saqueo patriota | clasicismo de la independencia | sol menor | Una marcha patriótica que se agria, el reloj de una oficina de Londres y el mar del viaje. |
| 3 · La deuda defraudada | salón romántico de 1850 | do menor | El cliché cromático (una voz que baja por dentro de un acorde quieto) y la música de proceso: una figura que se multiplica como los expedientes. |
| 4 · El lavado | cámara victoriana | fa menor que pasa a fa lidio | Lavar en armonía: la misma fundamental, sin la mancha. |

**La reserva del tema del canal.** Ninguna pista de episodio usa quena, flauta de pan, charango ni
melodías en pentatónica andina, y tampoco bombo legüero. Así el tema suena a llegada (CLAUDE §1.3).

**Cada cierre entrega al tema**, que está en re menor:
- el del Ep. 1 termina en la mayor, la dominante de re;
- el del Ep. 2, en la quinta re–la;
- el del Ep. 3, en si bemol, que comparte el re y el fa del tema;
- el del Ep. 4, en fa mayor, el relativo mayor de re menor.

Cuando el tema entra con el negro, se oye como una respuesta y no como un cambio de canal.

**El silencio no lo pone Suno.** El `[SILENCIO 2s]` de cada episodio (Ep. 1, ESC 6; Ep. 2, ESC 3;
Ep. 3, ESC 3; Ep. 4, ESC 5) se corta en el montaje, y por eso las pistas de golpe tienen un pico
fuerte donde se puede cortar en seco.

---

## 2. El tema del canal

En `videos/001-el-hombre/musicalizacion.md` hay un prompt para el tema (la pista **H**, en la
eólico), pero quedó como opcional y nunca se generó. En los videos 000 y 001 suena todavía el tema
sintetizado de `scripts/generar_audio.py`: quena en pentatónica de re menor, bombo de huayno y
rasgueo sobre `Dm–C–Bb–A`, a 76 BPM. Este prompt conserva esa identidad (el mismo centro, el mismo
tempo y la misma progresión), reescrita con las reglas nuevas. El tema es de la serie y no de un
episodio: si se aprueba, reemplaza al sintetizado en todos los videos.

### `tema-canal.wav` · 1:15 (el montaje usa de 15 a 25 s)

**STYLE**
```
Andean yaravi-inspired instrumental theme, solo quena carrying a slow dignified D minor pentatonic melody with breathy tone and a late gentle vibrato, bright charango strumming steady eighth notes, deep bombo leguero in a slow huayno pattern with a strong first beat, warm nylon guitar playing the bass line; instrumental, wide open hall reverb with the thin cold air of the high plateau, natural acoustic mix; steady 76 BPM, a quiet call from bombo leguero and charango, the quena phrase stated and then answered, before the quena leaves and one chord rings out; no vocals, no singing, no humming, no voice, no choir, no pan flute, no synths, no drum kit, no electric instruments
```

**LYRICS**
```
[Bombo Leguero] [Charango]
[Dm] [C] [Bb] [A]

[Quena] [Charango] [Bombo Leguero] [Nylon Guitar]
[Dm] [C] [Bb] [A]
[Dm] [F] [C] [Dm]

[Quena] [Charango] [Bombo Leguero] [Nylon Guitar]
[F] [C] [Bb] [A]
[Dm] [C] [Bb] [A]

[Charango] [Bombo Leguero]
[Dm] [Bb] [Asus4] [Dm9]
```

**Teoría.** La melodía está en pentatónica menor de re (re–fa–sol–la–do), la base de la melodía
andina, y el yaraví es el canto lento y triste de los Andes. La progresión baja hasta la dominante
mayor (`Dm–C–Bb–A`); la frase de respuesta va al relativo mayor (fa) y vuelve a re menor, el giro
andino más reconocible. El `Dm9` final queda abierto sobre la tarjeta.
**Dónde va:** al final de cada video. Entra con el negro, de 2 a 4 s antes de la tarjeta, y sigue de
4 a 6 s después (DIRECCION §2.15). Es la única pista con quena.

---

## 2b. Prólogo · Alfonso W. Quiroz · `prologo-musica.zip`

Gerson los pidió el 2026-11-29. Son las dos únicas pistas nuevas del Prólogo. Las demás escenas siguen con lo que ya suena en el 001 (las pistas sintetizadas y la G), y desde aquí **se reutiliza siempre la biblioteca** (`docs/REGLAS_SUNO.md`, regla 16).

**El color:** el estudio del historiador, entre Lima y Nueva York. Es la familia de la serie, pero en su versión de hoy: piano de cola, cuarteto de cuerdas moderno, frame drum y woodblock (el reloj de medir). Está centrado en re menor, el tono del tema del canal, para que el tema llegue como casa y no como cambio.

### `prologo-cuenta.wav` · 2:20 (ESC 7, «Ni una»; también sirve para la ESC 4, la larga duración)

**STYLE**
```
Minimalist modern chamber piece, grand piano repeating a patient low ostinato in D minor, string quartet entering one voice at a time with long sustained notes, cello holding a deep pedal, soft frame drum marking slow pulses like years passing, dry woodblock ticking like a clock that counts; instrumental, close intimate room sound, gentle tape warmth, wide stereo strings; steady 72 BPM, gradual layering decade by decade into a dense unresolved peak, then everything drops to a single held piano chord; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no epic trailer drums
```

**LYRICS**
```
[Grand Piano] [Woodblock]
[Dm] [Dm/C] [Bbmaj7] [A7sus4]

[Grand Piano] [Cello] [Woodblock]
[Dm] [Dm/C] [Bbmaj7] [A7sus4]
[Dm] [Dm/C] [Gm9] [A7sus4]

[Grand Piano] [Cello] [Viola] [Frame Drum] [Woodblock]
[Dm9] [Bbmaj7] [Gm9] [A7b9]
[Dm9] [Bbmaj7] [Gm9] [A7b9]

[Grand Piano] [Cello] [Viola] [Violin] [Frame Drum] [Woodblock]
[Bbmaj7] [Gm9] [Em7b5] [A7b9]
[Bbmaj7] [Gm9] [Em7b5] [A7b9]

[Grand Piano]
[Dm] [Dm/C] [Bbmaj7] [A7sus4]
```

**Teoría.**
- El bajo baja por grados (re, do, si bemol, la), el descenso del lamento. Es la misma idea que la chacona del Ep. 1, pero en el piano de hoy: la cuenta sigue el mismo camino que la historia.
- Los instrumentos entran de a uno, como las barras que suben década por década. El pico se queda en `A7b9` sin resolver; ahí se corta en seco para el `[SILENCIO 2s]` de «Ninguna de corrupción baja».
- El cierre deja el piano solo, con el ostinato del comienzo, y sirve para «Intentó limpiarla. Y perdió.».

**Dónde va:**
- **ESC 7:** del gráfico de niveles al pico. El montaje corta antes del silencio y retoma con el último bloque, solo piano.
- **ESC 4:** los dos primeros bloques sirven para la larga duración de Braudel.

### `prologo-serie.wav` · 2:25 (ESC 8, la serie; ESC 9, el puente a Huancavelica)

**STYLE**
```
Neoclassical journey through centuries, a recurring D minor motif passed from instrument to instrument, baroque harp opening alone, period string quartet joining with light classical phrasing, salon piano taking the motif with romantic rubato, concert harp and soft timpani widening the horizon, frame drum keeping a walking pulse; instrumental, warm hall reverb that grows wider with each era, clear acoustic mix; steady 84 BPM, a map of eras unfolding one after another, then the music thins to harp and a low sustained A for the arrival at a cold mountain mine; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Baroque Harp]
[Dm] [Gm] [A] [Dm]

[Baroque Harp] [Period String Quartet] [Frame Drum]
[Dm] [Gm] [C] [F]
[Bb] [Gm] [A] [Dm]

[Salon Piano] [Period String Quartet] [Frame Drum]
[Dm9] [Bbmaj7] [Gm9] [A7]
[F] [C/E] [Dm9] [A7]

[Concert Harp] [Salon Piano] [Period String Quartet] [Timpani] [Frame Drum]
[Bbmaj7] [F/A] [Gm9] [A7]
[Dm9] [Bbmaj7] [Gm9] [Asus4]

[Baroque Harp] [Cello]
[Dm] [Gm] [Asus4] [A]
```

**Teoría.**
- Un mismo motivo en re menor pasa por los timbres de cada episodio, en el orden de la serie: el arpa barroca (Ep. 1), el cuarteto clásico (Ep. 2), el piano de salón (Ep. 3) y el arpa de concierto con timbales (Ep. 4). Es un mapa sonoro de los tramos, y el espectador lo vuelve a oír cuando llega cada episodio.
- La progresión pasa por el relativo mayor (fa) en el centro, que es la serie abierta, y vuelve.
- Termina en la mayor, la dominante. Queda suspendida, como pide el puente a Huancavelica, y entrega al tema del canal en re menor de la ESC 10, y después al `ep1-tension` en mi frigio cuando empiece el Ep. 1.

**Dónde va:**
- **ESC 8:** cada bloque, con su tramo en la pizarra.
- **ESC 9:** el último bloque, arpa y cello en la, bajo «Ahí llega Antonio de Ulloa».
- El negro de «Y perdió» corta todo, y el tema entra con la tarjeta.

---

## 3. Episodio 1 · La plata y el mercurio (1750–1820) · `ep1-musica.zip`

**Color:** barroco colonial. Arpa barroca, viola da gamba, violone (el contrabajo barroco) y cello,
con frame drum de cuero y woodblock. Seis pistas, porque el episodio tiene dos picos: Ulloa en la
ESC 6 y la rebelión en la ESC 7.

| Escena | Estado | Pista |
|---|---|---|
| ESC 0 · gancho | ausente; con «¿quién podía pararlo?» entra la primera nota, baja | `ep1-tension` (el violone solo) |
| ESC 1 · el informe secreto | presente | `ep1-tension`, primeros bloques |
| ESC 2 · cargos en venta | ausente; en *premio*, solo una nota sostenida que se apaga | la nota final del violone de `ep1-golpe` |
| ESC 3 · el virrey endeudado | presente, contenida | `ep1-tension`; los barcos de Pisco con `ep1-recorrido` |
| ESC 4 · desde abajo | baja; en la mita y en la lámpara, nada | `ep1-respiro`, el arpa sola, y después nada |
| ESC 5 · la mina del rey | protagonista en el camino del mercurio; tensión desde «los vendían por su cuenta» | `ep1-recorrido` → `ep1-tension` |
| ESC 6 · Ulloa | tensión → golpe → **silencio** → muy baja con «una última carta» | `ep1-golpe` → `ep1-respiro`, primer bloque |
| ESC 7 · la rebelión | sube; protagonista en la pausa de 2 s después de «ejecutado»; baja | `ep1-rebelion` |
| ESC 8 · residencias | casi ausente; una nota grave en la cita final | la nota del violone de `ep1-cierre` |
| ESC 9 · la cuenta | presente | `ep1-respiro` |
| ESC 10 · la herencia | presente; se apaga con «Para entonces» | `ep1-cierre` → tema del canal |

### `ep1-tension.wav` · 2:25

**STYLE**
```
Colonial baroque chamber music, deep bowed violone holding a low E pedal, dry woodblock ticking softly like a clerk's pen, dark nasal viola da gamba line leaning on the flat second, baroque harp in muted low plucks, soft frame drum pulse like distant footsteps in a mine; instrumental, close dry stone room with a long dark tail, audible gut-string grain, narrow stereo that slowly widens; steady 66 BPM, a hushed investigation that tightens layer by layer into a tense full ensemble, then thins back to the lone pedal and woodblock; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Violone] [Woodblock]
[Em] [Fmaj7/E] [Em] [Fmaj7/E]

[Violone] [Woodblock] [Viola da Gamba]
[Em11] [Fmaj7/E] [Dm9/E] [Esus4]
[Em11] [Fmaj7/E] [Dm9/E] [Esus4]

[Violone] [Woodblock] [Viola da Gamba] [Baroque Harp]
[Am9] [Gadd9] [Fmaj7] [E7b9]
[Am9] [Gadd9] [Fmaj7] [E7b9]

[Violone] [Woodblock] [Viola da Gamba] [Baroque Harp] [Frame Drum]
[Fmaj7#11] [Dm9] [Am9] [E7b9]
[Fmaj7#11] [Dm9] [Am9] [E7b9]

[Violone] [Woodblock] [Viola da Gamba]
[Em11] [Fmaj7/E] [Dm9/E] [Esus4]
[Em11] [Fmaj7/E] [Dm9/E] [Esus4]

[Violone] [Woodblock]
[Em] [Fmaj7/E] [Em] [Esus4]
```

**Teoría.** Está en mi frigio: la segunda menor (fa) sobre el pedal de mi es la sospecha que nadie
dice. El giro a la cadencia andaluza (la–sol–fa–mi), la armonía española de la época, es el poder
colonial, y `E7b9`, la dominante frigia, aprieta sin resolver. A 66 BPM, la voz pasa por encima sin
pelear con la música.
**Escenas:** ESC 0 (la primera nota), 1, 3, 5 (desde «los vendían por su cuenta») y 6 (hasta la reja
de Mesía).

### `ep1-respiro.wav` · 2:15

**STYLE**
```
Colonial baroque chamber music, solo baroque harp with gentle unhurried broken chords, warm baroque cello singing a slow line, soft viola da gamba answering in the middle register, frame drum brushed by hand very lightly; instrumental, small wooden chapel acoustics, warm and intimate, gut-string grain, gentle stereo; steady 72 BPM, a calm breath that opens from the lone harp to a soft glow of all four and settles back to harp and cello; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Baroque Harp]
[Am9] [D/A] [Am9] [D/A]

[Baroque Harp] [Baroque Cello]
[Am9] [D9/F#] [Cmaj7] [G6]
[Am9] [D9/F#] [Cmaj7] [Esus4]

[Baroque Harp] [Baroque Cello] [Viola da Gamba]
[Fmaj7] [Cmaj7/E] [Dm9] [Am9]
[Fmaj7] [Cmaj7/E] [Dm9] [Esus4]

[Baroque Harp] [Baroque Cello] [Viola da Gamba] [Frame Drum]
[Am9] [D9/F#] [Fmaj7] [G6]
[Dm9] [Am9] [Fmaj7] [G6]
[Am9] [D9/F#] [Fmaj7] [Esus4]

[Baroque Harp] [Baroque Cello]
[Am9] [D9/F#] [Cmaj7] [G6]
[Am9] [D/A] [Am9] [D/A]
```

**Teoría.** Está en la dórico. El fa sostenido (el IV mayor, `D/A`) aclara sin alegrar: es un
respiro, no una fiesta. El arpa sola del primer bloque sirve de hilo bajo la voz; con la pista
entera hay un remanso para la cuenta.
**Escenas:** ESC 4 (el arpa sola, antes de la mita), ESC 6 (después del silencio, muy baja, con «una
última carta») y ESC 9.

### `ep1-recorrido.wav` · 2:20 (protagonista)

**STYLE**
```
Baroque chaconne in stately triple meter, deep bowed violone repeating a four-note descending ground bass, baroque harp in fast rippling arpeggios like liquid mercury running, viola da gamba weaving variations above the ground, frame drum marking each downbeat with a dry leather tone, baroque string ensemble entering with bright interlocking figures; instrumental, resonant colonial church acoustics, clear separation, wide stereo for the harp, gut-string grain; steady 66 BPM in 3/4, each pass of the ground adds a voice until a shining full variation, then the ensemble falls away and the harp and ground bass run on alone; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Violone] [Baroque Harp]
[Am9] [G6] [Fmaj7] [E7sus4]
[Am9] [Em/G] [Fmaj9] [E7b9]

[Violone] [Baroque Harp] [Viola da Gamba]
[Am9] [G6] [Fmaj7] [E7sus4]
[Am9] [Em/G] [Fmaj9] [E7b9]

[Violone] [Baroque Harp] [Viola da Gamba] [Frame Drum]
[Am9] [G6] [Fmaj7] [E7sus4]
[Am9] [Em/G] [Fmaj9] [E7b9]

[Violone] [Baroque Harp] [Viola da Gamba] [Frame Drum] [Baroque String Ensemble]
[Dm9] [Am/C] [Bbmaj7#11] [E7b9]
[Dm9] [Am/C] [Bbmaj7#11] [E7b9]

[Violone] [Baroque Harp] [Viola da Gamba] [Frame Drum] [Baroque String Ensemble]
[Am9] [G6] [Fmaj7] [E7sus4]
[Am9] [Em/G] [Fmaj9] [E7b9]
[Am9] [G6] [Fmaj7] [E7b9]

[Violone] [Baroque Harp]
[Am9] [G6] [Fmaj7] [E7sus4]
[Am9] [Em/G] [Fmaj9] [E7b9]
```

**Teoría.** La chacona es una danza sobre un bajo de cuatro notas que baja (la–sol–fa–mi) y se
repite variación tras variación, y los textos españoles de la época la asociaban con las Indias.
Es el sistema que sigue igual gobierno tras gobierno. El arpa en arpegios rápidos es el mercurio, y
el `Bbmaj7#11` (el napolitano de la) es la línea que se parte en dos: la rama que se desvía.
**Escenas:** ESC 5 (el camino del mercurio: protagonista en los tramos sin voz y presente debajo de
la voz) y ESC 3 (los barcos de Pisco).

### `ep1-golpe.wav` · 2:25 (Ulloa)

**STYLE**
```
Dark colonial baroque lament, bowed violone droning a low E like a verdict, deep frame drum striking slow heavy blows like a judge's gavel, viola da gamba with a strained grieving line on the flat second, baroque string ensemble in tight tremolo, baroque harp striking its low bass strings; instrumental, heavy close mix with a cold cathedral tail, rumbling low end, narrow stereo that opens very wide at the peak; steady 60 BPM, a slow accumulation of weight into one crushing full-ensemble peak, then everything drops away to the lone drone and drum; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no epic trailer drums, no braams
```

**LYRICS**
```
[Violone] [Frame Drum]
[E5] [Fmaj7/E] [E5] [Fmaj7/E]

[Violone] [Frame Drum] [Viola da Gamba]
[Em11] [Fmaj7#11/E] [Dm9/E] [E7b9]
[Em11] [Fmaj7#11/E] [Dm9/E] [E7b9]

[Violone] [Frame Drum] [Viola da Gamba] [Baroque String Ensemble]
[Am9] [Bbmaj7#11] [Dm9] [E7b9]
[Am9] [Bbmaj7#11] [Dm9] [E7b9]

[Violone] [Frame Drum] [Viola da Gamba] [Baroque String Ensemble] [Baroque Harp]
[Fmaj7#11] [Bbmaj7#11] [Am9] [E7b9]
[Fmaj7#11] [Bbmaj7#11] [Am9] [E7b9]
[Fmaj7#11] [Bbmaj7#11] [E7b9] [E7b9]

[Violone] [Frame Drum]
[E5] [Fmaj7/E] [E5] [E5]
```

**Teoría.** Es el mismo frigio de mi que la tensión, pero desnudo y pesado: el tambor de cuero cae
como un mazo de juez. `Bbmaj7#11` está a un tritono de mi, el acorde más lejano del centro, y es la
acusación. El pico se puede cortar en seco para el silencio de «y perdió», y la quinta sola del
final (`E5`) da la nota sostenida de la ESC 2.
**Escenas:** ESC 6, desde la reja de Mesía; el golpe del pico cae con la acusación. ESC 2, la nota
de *premio*.

### `ep1-rebelion.wav` · 2:25 (el segundo pico)

**STYLE**
```
Driving colonial baroque dance turned to revolt, frame drum pounding a hemiola cross-rhythm, bowed violone pushing a restless bass, baroque string ensemble in fierce repeated bowing, viola da gamba crying a stark melody, baroque harp hammering low chords, dry woodblock clicking the off-beats; instrumental, live stone hall, raw and close, strong dynamics, wide stereo at the peak; steady 92 BPM in a driving 6/8 feel, rising from drum and bass into a furious full-ensemble climax, then collapsing back to the lone drum and bass; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no epic trailer drums, no braams
```

**LYRICS**
```
[Frame Drum] [Violone]
[Am] [Am] [Fmaj7] [E7sus4]
[Am] [Am] [Fmaj7] [E7]

[Frame Drum] [Violone] [Baroque String Ensemble]
[Am9] [G6] [Fmaj7] [E7sus4]
[Am9] [G6] [Fmaj7] [E7b9]

[Frame Drum] [Violone] [Baroque String Ensemble] [Viola da Gamba]
[Dm9] [Am9] [Bbmaj7#11] [E7b9]
[Dm9] [Am9] [Bbmaj7#11] [E7b9]

[Frame Drum] [Violone] [Baroque String Ensemble] [Viola da Gamba] [Woodblock]
[Am9] [G6] [Fmaj7] [E7b9]
[Dm9] [Am9] [Bbmaj7#11] [E7b9]
[Am9] [G6] [Fmaj7] [E7b9]

[Frame Drum] [Violone] [Baroque String Ensemble] [Viola da Gamba] [Woodblock] [Baroque Harp]
[Fmaj7#11] [G6] [Am9] [E7b9]
[Fmaj7#11] [G6] [Am9] [E7b9]
[Bbmaj7#11] [Bbmaj7#11] [E7b9] [E7b9]

[Frame Drum] [Violone]
[Am] [Fmaj7] [E7sus4] [Am]
[Am] [Am] [E7sus4] [Am]
```

**Teoría.** La hemiola (dos compases de tres que se oyen como tres de dos) es el ritmo del barroco
colonial, y aquí es el orden que se tropieza. Está en la eólico, con la dominante frigia (`E7b9`)
que nunca descansa. No lleva quena ni pentatónica, por la reserva: la rebelión suena con los
instrumentos del poder que la castigó. Está entre las dudas para Gerson.
**Escenas:** ESC 7. Sube con la rebelión; el pico va en la pausa de 2 s después de «ejecutado», sin
voz; con la reforma entra el último bloque, bajo.

### `ep1-cierre.wav` · 2:30

**STYLE**
```
Slow colonial baroque elegy, baroque harp in sparse falling broken chords, viola da gamba with a long tired melody, warm baroque cello in low sustained notes, bowed violone and baroque string ensemble rising softly like a held breath; instrumental, quiet chapel at dusk, long soft reverb, gut-string grain, gentle stereo; steady 58 BPM, a farewell that swells once and fades back to harp and gamba, ending on a bright major chord left ringing; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Baroque Harp] [Viola da Gamba]
[Am9] [G6] [Fmaj7] [Esus4]
[Am9] [G6] [Fmaj7] [Esus4]

[Baroque Harp] [Viola da Gamba] [Baroque Cello]
[Dm9] [Am/C] [Fmaj7] [Esus4]
[Dm9] [Am/C] [Fmaj7] [E7]

[Baroque Harp] [Viola da Gamba] [Baroque Cello] [Violone] [Baroque String Ensemble]
[Fmaj7] [G6] [Am9] [Esus4]
[Dm9] [G6] [Cmaj7] [E7]

[Baroque Harp] [Viola da Gamba] [Baroque Cello]
[Am9] [G6] [Fmaj7] [Esus4]
[Dm9] [Am/C] [Fmaj7] [Esus4]

[Baroque Harp] [Viola da Gamba]
[Am9] [Fmaj7] [Esus4] [A]
```

**Teoría.** Es la chacona del recorrido, a 58 BPM y sin arpegios: el sistema que sigue, cansado. La
pista termina en la mayor, la tercera de picardía del barroco, y ese acorde es también la dominante
del re menor del tema del canal, que entra como respuesta.
**Escenas:** ESC 10, hasta «Para entonces», y después el tema. ESC 8, la nota grave de la cita final.

---

## 4. Episodio 2 · Saqueo patriota (1777–1849) · `ep2-musica.zip`

**Color:** clasicismo de la independencia. Fortepiano, cuarteto de época, cello y contrabajo, con
tambor de campaña apagado y frame drum de cuero, y un woodblock que hace de reloj de pared. Cinco
pistas. El guion todavía espera al Escribano; si cambia su **Sonido**, cambia esta tabla, no las
pistas.

> **Reemplazada el 3 de diciembre de 2026** por el plan por escena del guion v5:
> [`videos/002-saqueo-patriota/musica_plan_v1_2026-12-03.md`](../videos/002-saqueo-patriota/musica_plan_v1_2026-12-03.md).
> Las cinco pistas y sus prompts no cambian. La tabla de abajo queda como registro.

| Escena | Estado | Pista |
|---|---|---|
| ESC 0 · Londres, 1822 | ausente → presente muy baja con la pregunta | `ep2-tension`, primer bloque |
| ESC 1 · nacer debiendo | presente; sostiene la pausa final | `ep2-respiro` |
| ESC 2 · saqueo patriota | presente; en la palabra, protagonista breve sobre un acorde sostenido | `ep2-golpe`, segundo bloque (el acorde patriótico) |
| ESC 3 · lo tomado se vuelve deuda | tensión que sube con la pila → **silencio** → baja con «Entonces» | `ep2-tension` → `ep2-respiro`, primer bloque |
| ESC 4 · el primer préstamo | protagonista en el viaje; tensión baja en Londres | `ep2-recorrido` → `ep2-tension` |
| ESC 5 · el impago | tensión → golpe en «se desplomó» → vuelve con «Entonces» | `ep2-golpe` → `ep2-tension`, primer bloque |
| ESC 6 · la plata por mar | tensión baja | `ep2-tension`, bloques 1 a 3 |
| ESC 7 · el guano | presente → tensión → el punto más alto con el arco de Quirós | `ep2-recorrido` → `ep2-golpe` |
| ESC 8 · los adelantos | presente: el respiro después del pico | `ep2-respiro` |
| ESC 9 · el arreglo | presente → un hilo en el libro mayor → sola en la pausa final | `ep2-respiro` → `ep2-cierre` → tema del canal |

### `ep2-tension.wav` · 2:20

**STYLE**
```
Early nineteenth century classical chamber music, deep pizzicato double bass walking low, dry woodblock ticking like a wall clock in an empty office, fortepiano repeating a low muted note, period string quartet first in nervous pizzicato then in tight bowed figures, muffled field drum rolling softly in the distance; instrumental, intimate wooden room, dry close mix with a short dark tail, slight period-instrument grain, narrow stereo slowly widening; steady 70 BPM, a quiet suspicion that thickens into a tense full quartet and drum, then empties back to bass and clock; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Double Bass] [Woodblock]
[Gm] [Ebmaj7/G] [Gm] [Ebmaj7/G]

[Double Bass] [Woodblock] [Fortepiano]
[Gm9] [Ebmaj7] [Cm9] [D7sus4]
[Gm9] [Ebmaj7] [Cm9] [D7sus4]

[Double Bass] [Woodblock] [Fortepiano] [Period String Quartet]
[Ebmaj7#11] [Cm7] [Am7b5] [D7b9]
[Ebmaj7#11] [Cm7] [Am7b5] [D7b9]

[Double Bass] [Woodblock] [Fortepiano] [Period String Quartet] [Muffled Field Drum]
[Gm9] [Ebmaj7#11] [Cm9] [D7b9]
[Ebmaj7#11] [Cm7] [Am7b5] [D7b9]

[Double Bass] [Woodblock] [Fortepiano]
[Gm9] [Ebmaj7] [Cm9] [D7sus4]
[Gm9] [Ebmaj7] [Cm9] [D7sus4]

[Double Bass] [Woodblock]
[Gm] [Ebmaj7/G] [Gm] [D7sus4]
```

**Teoría.** Está en sol menor eólico. `Ebmaj7#11` (el VI con la cuarta aumentada) suena a puerto de
noche, y `Am7b5–D7b9` es la cadencia menor que se anuncia y no llega. El reloj es Londres y el
tambor apagado es la guerra, que todavía se oye de lejos.
**Escenas:** ESC 0 (la pregunta), 3 (sube con la pila hasta el corte seco), 4 (Londres), 5 (después
del golpe) y 6.

### `ep2-respiro.wav` · 2:20

**STYLE**
```
Early nineteenth century classical chamber music, fortepiano playing a light rippling broken-chord accompaniment, warm cello with a lyrical singing line, period string quartet adding soft sustained harmony; instrumental, small salon with a warm short reverb, natural period-instrument tone, gentle stereo; steady 76 BPM, a calm, slightly wistful breath that blooms into a full warm quartet and returns to fortepiano and cello; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Fortepiano]
[Bbmaj7] [Gm9] [Ebmaj9] [F6]
[Bbmaj7] [Gm9] [Ebmaj9] [F6]

[Fortepiano] [Cello]
[Bbmaj7] [Dm7] [Ebmaj9] [F7sus4]
[Gm9] [Dm7] [Ebmaj9] [F6]
[Bbmaj7] [Dm7] [Ebmaj9] [F7sus4]

[Fortepiano] [Cello] [Period String Quartet]
[Gm9] [Ebmaj7] [Cm9] [F7sus4]
[Ebmaj9] [Bbmaj7/D] [Cm9] [F6]
[Gm9] [Ebmaj7] [Cm9] [F7sus4]
[Ebmaj9] [Bbmaj7/D] [Cm9] [F7sus4]

[Fortepiano] [Cello]
[Bbmaj7] [Gm9] [Ebmaj9] [F6]
[Bbmaj7] [Gm9] [Ebmaj9] [Bbmaj7]
```

**Teoría.** Está en si bemol mayor, el relativo de sol menor: es el material de la tensión a la luz.
El bajo de Alberti del fortepiano es el estilo clásico de los años de la independencia. `F6` en vez
de `F7` deja la dominante sin empuje, para que la voz se sostenga encima.
**Escenas:** ESC 1, 3 (después del silencio, con «Entonces»), 8 y 9 (el arreglo).

### `ep2-recorrido.wav` · 2:25 (protagonista)

**STYLE**
```
Early nineteenth century seafaring chamber music, fortepiano in rolling triplet arpeggios like ocean swells, bowed double bass rising and falling with the waves, period string quartet with a long hopeful melody, frame drum keeping a soft rocking pulse; instrumental, open airy hall reverb, wide stereo like an open horizon, natural period-instrument grain; steady 80 BPM, a voyage that gathers sail layer by layer into a broad hopeful peak, then the quartet and drum fall away and the fortepiano and bass keep rolling alone; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Fortepiano] [Double Bass]
[Gm9] [C9] [Bbmaj7] [F6/A]
[Gm9] [C9] [Bbmaj7] [Dsus4]

[Fortepiano] [Double Bass] [Period String Quartet]
[Gm9] [C13] [Ebmaj7#11] [Dsus4]
[Gm9] [C13] [Ebmaj7#11] [Dsus4]

[Fortepiano] [Double Bass] [Period String Quartet] [Frame Drum]
[Ebmaj7] [F6] [Gm9] [C9]
[Ebmaj7] [F6] [Gm9] [C9]
[Ebmaj7] [F6] [Bbmaj9] [Dsus4]

[Fortepiano] [Double Bass] [Period String Quartet] [Frame Drum]
[Bbmaj9] [C13] [Gm9] [Dsus4]
[Bbmaj9] [C13] [Ebmaj7#11] [Dsus4]
[Bbmaj9] [C13] [Gm9] [Dsus4]

[Fortepiano] [Double Bass]
[Gm9] [C9] [Bbmaj7] [F6/A]
[Gm9] [C9] [Bbmaj7] [Dsus4]
```

**Teoría.** Está en sol dórico. El mi natural (`C9` y `C13`, el IV mayor) abre el horizonte: es el
viaje y la promesa del préstamo. Los tresillos que ruedan son el barco, y `Dsus4` deja la llegada
siempre abierta.
**Escenas:** ESC 4 (el viaje por el Atlántico), ESC 7 (el mar y las aves, antes del contrato) y
ESC 9 (si se recorre la ruta).

### `ep2-golpe.wav` · 2:15

**STYLE**
```
Patriotic early nineteenth century march that turns sour, muffled field drum beating a dotted march rhythm, bowed double bass stamping the downbeats, fortepiano in proud dotted chords, period string quartet swelling with tension, low frame drum adding heavy blows; instrumental, close and raw, a dry room that grows into a large hall at the peak, deep low end; steady 84 BPM, a proud march that gains confidence, darkens through borrowed minor chords and collapses into a crushing peak, then only drum and bass remain; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no brass, no epic trailer drums, no braams
```

**LYRICS**
```
[Muffled Field Drum] [Double Bass]
[Gm] [D/F#] [Gm] [D7]
[Gm] [D/F#] [Gm] [D7]

[Muffled Field Drum] [Double Bass] [Fortepiano]
[Bb] [F/A] [Gm] [Eb]
[Bb] [F/A] [Cm] [D7]

[Muffled Field Drum] [Double Bass] [Fortepiano] [Period String Quartet]
[Gm9] [Ebmaj7] [Cm9] [D7sus4]
[Bb] [F/A] [Gm9] [Ebmaj7]
[Gm9] [Ebmaj7] [Cm9] [D7]

[Muffled Field Drum] [Double Bass] [Fortepiano] [Period String Quartet] [Frame Drum]
[Ebm6] [Bb/D] [Eb7] [D7b9]
[Ebm6] [Bb/D] [Eb7] [D7b9]
[Ebm6] [Bb/D] [Eb7] [D7b9]

[Muffled Field Drum] [Double Bass]
[Gm] [Eb7] [D7b9] [Gm]
[Gm] [Eb7] [D7b9] [Gm]
```

**Teoría.** Es una marcha patriótica en sol menor, con un giro a si bemol mayor (la promesa) que se
pudre: entran el mi bemol menor prestado (`Ebm6`) y `Eb7`, que sobre re funciona como sexta
aumentada. Eso es el desplome. Lo patriótico es el saqueo.
**Escenas:** ESC 2 (el acorde de si bemol del segundo bloque, solo, sobre la palabra), ESC 5 (la
bolsa crece hasta «se desplomó»; el golpe es el pico) y ESC 7 (el arco de Quirós).

### `ep2-cierre.wav` · 2:25

**STYLE**
```
Slow early nineteenth century chamber elegy, fortepiano with sparse thoughtful chords, cello with a long low melody, period string quartet entering in soft sustained harmony, bowed double bass deepening the floor; instrumental, quiet salon at night, long soft reverb, natural period-instrument grain, gentle stereo; steady 60 BPM, a reflective close that rises once and fades back to fortepiano and cello, ending suspended on an open fifth; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Fortepiano] [Cello]
[Gm9] [Ebmaj7] [Cm9] [Dsus4]
[Gm9] [Ebmaj7] [Cm9] [Dsus4]

[Fortepiano] [Cello] [Period String Quartet]
[Ebmaj9] [Bbmaj7/D] [Cm9] [Dsus4]
[Ebmaj9] [Bbmaj7/D] [Cm9] [Dsus4]

[Fortepiano] [Cello] [Period String Quartet] [Double Bass]
[Gm9] [Ebmaj7#11] [Cm9] [D7sus4]
[Gm9] [Ebmaj7#11] [Cm9] [D7sus4]

[Fortepiano] [Cello] [Period String Quartet]
[Ebmaj9] [Bbmaj7/D] [Cm9] [Dsus4]
[Ebmaj9] [Bbmaj7/D] [Cm9] [Dsus4]

[Fortepiano] [Cello]
[Gm9] [Ebmaj7] [Dsus4] [D5]
```

**Teoría.** No resuelve en sol: se queda en la quinta re–la (`D5`), sin tercera, que es la tónica
del tema del canal. La pregunta del episodio («¿cómo nace endeudado un país?») queda abierta, y el
tema la recibe.
**Escenas:** ESC 9: un hilo en el libro mayor, sola en la pausa larga y después el tema.

---

## 5. Episodio 3 · La deuda defraudada (1850–1852) · `ep3-musica.zip`

**Color:** el salón romántico de la bonanza del guano. Piano de salón, cuarteto de época en
pizzicato, cello y contrabajo, con claves y woodblock de madera y frame drum de cuero. Cinco pistas.

| Escena | Estado | Pista |
|---|---|---|
| ESC 0 · gancho | ausente (solo golpe grave, mar y papel) | — |
| ESC 1 · los papeles viejos | entra con «Con esa plata»; protagonista en la pausa sin voz de la pala y los sacos | `ep3-respiro`; `ep3-recorrido`, primer bloque |
| ESC 2 · la ley de los dos huecos | presente; sostiene las dos pausas finales | `ep3-tension` |
| ESC 3 · Novoa | baja desde «fuera de plazo» → **silencio** → vuelve baja con «Era mucho más» | `ep3-golpe` |
| ESC 4 · «de preferencia» | tensión baja; sale en el grabado | `ep3-tension`, bloques 1 y 2 |
| ESC 5 · de cinco a veinticuatro | protagonista en la carrera; sostiene baja después de la palabra | `ep3-recorrido` |
| ESC 6 · miles de familias | tensión con «miles de familias»; el engranaje se traba | `ep3-tension` → el pico de `ep3-golpe` |
| ESC 7 · el primer caso de Quiroz | se retira con «Al comienzo de esta serie» | `ep3-cierre` → tema del canal |

### `ep3-tension.wav` · 2:25

**STYLE**
```
Mid nineteenth century romantic chamber music, salon piano holding a quiet minor chord whose inner voice slides down chromatically, dry woodblock ticking like each file being stamped, period string quartet in precise pizzicato like wax seals being pressed, bowed double bass in a slow low line, frame drum with a soft muted pulse; instrumental, close dry office acoustics, paper-dry mix with a short dark tail, slight period-instrument grain, narrow stereo slowly widening; steady 72 BPM, a patient investigation that thickens into a tense full texture, then empties back to piano and woodblock; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Salon Piano] [Woodblock]
[Cm] [CmMaj7] [Cm7] [Cm6]
[Cm] [CmMaj7] [Cm7] [Cm6]

[Salon Piano] [Woodblock] [Period String Quartet]
[Cm9] [CmMaj7] [Cm7] [Cm6]
[Abmaj7] [Fm9] [Dm7b5] [G7b9]

[Salon Piano] [Woodblock] [Period String Quartet] [Double Bass]
[Fm9] [FmMaj7] [Fm7] [Fm6]
[Abmaj7] [Fm9] [Dm7b5] [G7b9]

[Salon Piano] [Woodblock] [Period String Quartet] [Double Bass] [Frame Drum]
[Cm9] [CmMaj7] [Cm7] [Cm6]
[Abmaj7#11] [Fm9] [Dm7b5] [G7b9]
[Abmaj7#11] [Fm9] [Dm7b5] [G7b9]

[Salon Piano] [Woodblock]
[Cm9] [CmMaj7] [Cm7] [Cm6]
[Cm] [CmMaj7] [Cm7] [G7sus4]
```

**Teoría.** Es el cliché de línea: do–si–si bemol–la por dentro de un acorde que no se mueve. Es la
deuda que cambia por dentro mientras por fuera todo sigue igual. El pizzicato son los sellos y el
woodblock, el tic de cada expediente. `Dm7b5–G7b9` lleva a casa, pero cada vez vuelve a empezar.
**Escenas:** ESC 2, 4 y 6.

### `ep3-respiro.wav` · 2:30

**STYLE**
```
Mid nineteenth century romantic salon music, salon piano playing a graceful flowing melody, warm cello answering in long phrases, period string quartet adding light sustained harmony, bowed double bass supporting softly; instrumental, elegant drawing room reverb, warm and polished, gentle stereo; steady 70 BPM, a poised, faintly ironic elegance that blooms into a full glow and returns to piano and cello; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Salon Piano]
[Ebmaj9] [Cm9] [Abmaj9] [Bb6]
[Ebmaj9] [Cm9] [Abmaj9] [Bb6]

[Salon Piano] [Cello]
[Gm7] [Cm9] [Fm9] [Bb7sus4]
[Gm7] [Cm9] [Fm9] [Bb7sus4]

[Salon Piano] [Cello] [Period String Quartet]
[Abmaj7] [Ebmaj7/G] [Fm9] [Bb6]
[Abmaj7] [Ebmaj7/G] [Fm9] [Bb6]

[Salon Piano] [Cello] [Period String Quartet] [Double Bass]
[Ebmaj9] [Abmaj7#11] [Fm9] [Bb7sus4]
[Ebmaj9] [Abmaj7#11] [Fm9] [Bb7sus4]
[Cm9] [Abmaj7#11] [Fm9] [Bb6]

[Salon Piano] [Cello]
[Ebmaj9] [Cm9] [Abmaj9] [Bb6]
[Ebmaj9] [Cm9] [Abmaj9] [Ebmaj9]
```

**Teoría.** Está en mi bemol mayor, el relativo de do menor: la bonanza del guano como un salón
limeño. `Abmaj7#11` (lidio sobre el IV) es el brillo de la plata nueva, con algo de ironía. La
elegancia es la cara pública del negocio.
**Escenas:** ESC 1 (entra con «Con esa plata») y ESC 7 (si la tesis lleva un hilo de música: solo
el piano del primer bloque).

### `ep3-recorrido.wav` · 2:25 (protagonista)

**STYLE**
```
Minimalist process chamber music with a nineteenth century salon palette, salon piano playing a short repeating figure, wooden claves clicking an interlocking pattern, period string quartet in hocket pizzicato that multiplies the figure, woodblock adding faster ticks, bowed double bass pulsing, frame drum driving the peak; instrumental, clear transparent room, every layer distinct, a stereo field that fills as the layers stack; steady 88 BPM, a small cell that multiplies itself layer upon layer into a dense relentless peak, then falls away back to piano and claves; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Salon Piano] [Wooden Claves]
[Cm9] [F13] [Cm9] [F13]
[Cm9] [F13] [Cm9] [F13]

[Salon Piano] [Wooden Claves] [Period String Quartet]
[Cm9] [F13] [Ebmaj7] [Bb6]
[Cm9] [F13] [Ebmaj7] [Bb6]

[Salon Piano] [Wooden Claves] [Period String Quartet] [Woodblock] [Double Bass]
[Ebmaj7] [Dm7] [Cm9] [F13]
[Ebmaj7] [Dm7] [Cm9] [F13]

[Salon Piano] [Wooden Claves] [Period String Quartet] [Woodblock] [Double Bass] [Frame Drum]
[Cm9] [F13] [Ebmaj7] [Bb6]
[Cm9] [F13] [Ebmaj7] [Bb6]
[Abmaj7#11] [Bb6] [Cm9] [Cm9]

[Salon Piano] [Wooden Claves] [Period String Quartet]
[Cm9] [F13] [Ebmaj7] [Bb6]
[Cm9] [F13] [Ebmaj7] [Bb6]

[Salon Piano] [Wooden Claves]
[Cm9] [F13] [Cm9] [F13]
[Cm9] [F13] [Cm9] [Cm9]
```

**Teoría.** Es música de proceso: una célula corta que se suma a sí misma, capa sobre capa, como los
expedientes que llevan la deuda de cinco a veinticuatro millones. El do dórico (`F13`, el IV mayor)
da empuje sin drama: la máquina funciona. `Abmaj7#11`, prestado del menor, es en el pico el salto
que no debía estar.
**Escenas:** ESC 5, la carrera hacia cada plazo, protagonista en los tramos sin voz (si hay que
acelerar, se acelera en el montaje con cortes). ESC 1, la pausa sin voz de la pala y los sacos,
con el primer bloque.

### `ep3-golpe.wav` · 2:25 (Novoa)

**STYLE**
```
Dark mid nineteenth century chamber lament, cello holding a low C under a heavy flat second, frame drum beating slowly like a heartbeat, bowed double bass deepening the floor, salon piano striking low octaves, period string quartet in tight tremolo; instrumental, heavy close mix with a cold dark tail, rumbling low end, narrow stereo that opens wide at the peak; steady 60 BPM, slow weight gathering into one crushing peak on an unresolved minor chord with a major seventh, then back to the lone cello and drum; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no epic trailer drums, no braams
```

**LYRICS**
```
[Cello] [Frame Drum]
[Cm] [Dbmaj7/C] [Cm] [Dbmaj7/C]

[Cello] [Frame Drum] [Double Bass] [Salon Piano]
[Cm11] [Dbmaj7#11/C] [Bbm9/C] [Cm]
[Cm11] [Dbmaj7#11/C] [Bbm9/C] [Cm]

[Cello] [Frame Drum] [Double Bass] [Salon Piano] [Period String Quartet]
[Abmaj7] [Dbmaj7] [G7b9] [CmMaj9]
[Abmaj7] [Dbmaj7] [G7b9] [CmMaj9]

[Cello] [Frame Drum] [Double Bass] [Salon Piano] [Period String Quartet]
[Fm9] [Dbmaj7#11] [G7b9] [CmMaj9]
[Fm9] [Dbmaj7#11] [G7b9] [CmMaj9]
[Fm9] [Dbmaj7#11] [G7b9] [G7b9]

[Cello] [Frame Drum]
[Cm] [Dbmaj7/C] [Cm] [Cm]
```

**Teoría.** El re bemol encima del pedal de do es el napolitano: el reclamo fuera de plazo que igual
pasa. `CmMaj9`, el menor con séptima mayor, no cierra, y por eso la cifra queda en el aire. El
guion pide que la música baje desde «fuera de plazo»: la pista va baja en el montaje y su pico se
guarda para el engranaje de la ESC 6.
**Escenas:** ESC 3, desde «fuera de plazo» (el corte para el silencio después de 948 500 se hace en
el montaje; vuelve con el último bloque, bajo, en «Era mucho más»). ESC 6, el golpe del engranaje
que se traba.

### `ep3-cierre.wav` · 2:20

**STYLE**
```
Slow mid nineteenth century romantic elegy, salon piano with sparse falling chords, cello with a long weary melody, period string quartet rising softly in sustained harmony, bowed double bass beneath it, wooden claves ticking faintly like a distant journey; instrumental, quiet drawing room at night, long soft reverb, gentle stereo; steady 62 BPM, a reflective close that swells once and thins back to piano and cello, ending suspended on a chord that does not return home; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Salon Piano] [Cello]
[Cm9] [Abmaj9] [Fm9] [Gsus4]
[Cm9] [Abmaj9] [Fm9] [Gsus4]

[Salon Piano] [Cello] [Period String Quartet]
[Ebmaj9] [Abmaj9] [Fm9] [Gsus4]
[Ebmaj9] [Abmaj9] [Fm9] [G7sus4]

[Salon Piano] [Cello] [Period String Quartet] [Double Bass] [Wooden Claves]
[Abmaj7#11] [Ebmaj7/G] [Fm9] [Bb6]
[Abmaj7#11] [Ebmaj7/G] [Fm9] [Gsus4]

[Salon Piano] [Cello] [Period String Quartet]
[Cm9] [Abmaj9] [Fm9] [Gsus4]
[Ebmaj9] [Abmaj9] [Fm9] [Gsus4]

[Salon Piano] [Cello]
[Cm9] [Abmaj9] [Fm9] [Bbmaj7]
```

**Teoría.** El episodio no termina: Mendiburu sale para Londres. Por eso la pista no vuelve a do y
termina en si bemol (el VII, la subtónica, que no lleva a casa). Si bemol comparte el re y el fa del
re menor del tema, que entra sin chocar.
**Escenas:** ESC 7, hasta «Al comienzo de esta serie», y después el tema.

---

## 6. Episodio 4 · El lavado (1852–1871) · `ep4-musica.zip`

**Color:** cámara victoriana, el Londres de los bonos. Arpa de concierto, piano, cuarteto de época,
cello y contrabajo, con timbales y frame drum de cuero y woodblock. Cinco pistas. La pista
protagonista se llama `ep4-lavado`, como la idea del episodio.

| Escena | Estado | Pista |
|---|---|---|
| ESC 0 · gancho | ausente → entra baja con «Londres» | `ep4-respiro`, primer bloque |
| ESC 1 · de vuelta a Londres | presente, baja; sostiene la pausa final | `ep4-respiro` |
| ESC 2 · el lavado | protagonista en los viajes del vale; baja desde «En el mercado»; se retira en la palabra | `ep4-lavado` |
| ESC 3 · la denuncia | tensión con «una revolución»; baja con «Elías no denunciaba» | `ep4-tension` |
| ESC 4 · los que denunciaron, cobran | se retira en «indemnizó»; vuelve baja con «Entonces» | `ep4-tension`, primer bloque |
| ESC 5 · la tabla rasa | tensión con tambor grave → corte seco → **silencio** → baja con «Entonces» | `ep4-golpe` |
| ESC 6 · los que volvieron | presente, menos tensa; baja en la pizarra; nada con Witt | `ep4-respiro` |
| ESC 7 · los papeles | se retira con «¿Cuánto costó?»; vuelve, protagonista y baja, con el tablero; nada con «el viejo consolidado» | `ep4-cierre` (o el último bloque de `ep4-lavado`) → tema del canal |

### `ep4-tension.wav` · 2:20

**STYLE**
```
Victorian chamber music with a dark edge, cello in a low brooding line, dry woodblock ticking like a London office clock, piano with a stepwise rising bass that never settles, period string quartet tightening in short bowed figures, frame drum with a muted pulse, bowed double bass anchoring the peak; instrumental, close foggy room with a dark tail, slight period-instrument grain, narrow stereo slowly widening; steady 68 BPM, a rising unease that climbs into a tense full texture and recedes to cello and woodblock; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Cello] [Woodblock]
[Fm] [Dbmaj7/F] [Fm] [Dbmaj7/F]

[Cello] [Woodblock] [Piano]
[Fm9] [Eb/G] [Abmaj7] [Bbm9]
[Fm9] [Eb/G] [Abmaj7] [Bbm9]

[Cello] [Woodblock] [Piano] [Period String Quartet]
[Dbmaj7#11] [Bbm9] [Gm7b5] [C7b9]
[Dbmaj7#11] [Bbm9] [Gm7b5] [C7b9]

[Cello] [Woodblock] [Piano] [Period String Quartet] [Frame Drum] [Double Bass]
[Fm9] [Eb/G] [Abmaj7] [Bbm9]
[Dbmaj7#11] [Bbm9] [Gm7b5] [C7b9]
[Dbmaj7#11] [Bbm9] [Gm7b5] [C7b9]

[Cello] [Woodblock]
[Fm9] [Dbmaj7/F] [Fm9] [C7sus4]
[Fm] [Dbmaj7/F] [Fm] [Fm]
```

**Teoría.** Está en fa menor, con un bajo que sube por grados (fa–sol–la bemol–si bemol): algo
asciende y no se detiene, la denuncia y la alarma de Londres. `Gm7b5–C7b9` promete una cadencia que
el bloque siguiente no da.
**Escenas:** ESC 3 y ESC 4 (el «Entonces», con el primer bloque).

### `ep4-respiro.wav` · 2:25

**STYLE**
```
Victorian drawing room chamber music, concert harp in gentle flowing arpeggios, warm cello with a long calm melody, piano adding soft middle-register chords, period string quartet in light sustained harmony; instrumental, warm elegant room reverb, polished and intimate, gentle stereo; steady 74 BPM, a calm breath that opens into a full warm glow and returns to harp and cello; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Concert Harp]
[Abmaj9] [Fm9] [Dbmaj9] [Eb6]
[Abmaj9] [Fm9] [Dbmaj9] [Eb6]

[Concert Harp] [Cello]
[Cm7] [Fm9] [Bbm9] [Eb7sus4]
[Cm7] [Fm9] [Bbm9] [Eb7sus4]

[Concert Harp] [Cello] [Piano]
[Dbmaj7] [Abmaj7/C] [Bbm9] [Eb6]
[Dbmaj7] [Abmaj7/C] [Bbm9] [Eb6]

[Concert Harp] [Cello] [Piano] [Period String Quartet]
[Abmaj9] [Dbmaj7#11] [Fm9] [Eb7sus4]
[Abmaj9] [Dbmaj7#11] [Fm9] [Eb7sus4]
[Cm7] [Dbmaj7#11] [Bbm9] [Eb6]

[Concert Harp] [Cello]
[Abmaj9] [Fm9] [Dbmaj9] [Eb6]
[Abmaj9] [Fm9] [Dbmaj9] [Abmaj9]
```

**Teoría.** Está en la bemol mayor, el relativo de fa menor: el salón y el crédito recuperado. El
arpa y el piano en registro medio le dejan sitio a la voz, y `Eb6` en vez de `Eb7` deja la
dominante sin urgencia.
**Escenas:** ESC 0 (con «Londres», el arpa sola), 1 y 6.

### `ep4-lavado.wav` · 2:10 (protagonista)

**STYLE**
```
Victorian chamber music about washing a stain away, concert harp in shimmering glissandi like rinsing water, bowed double bass holding a steady F pedal, period string quartet moving from a troubled minor color to a bright, too-clean major, piano adding clear crystalline chords, soft timpani rolls swelling under the brightest moment; instrumental, glassy hall reverb, very clean and wide stereo, polished period tone; steady 80 BPM, a murky opening gradually rinsed into a gleaming, almost unnaturally pure peak, before the dark opening chord quietly resurfaces; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Concert Harp] [Double Bass]
[FmMaj7] [Dbmaj7#11] [FmMaj7] [Dbmaj7#11]
[FmMaj7] [Dbmaj7#11] [Bbm9] [C7b9]

[Concert Harp] [Double Bass] [Period String Quartet]
[Fm9] [Dbmaj7] [Bbm9] [C7b9]
[Fm9] [Dbmaj7] [Bbm9] [C7b9]
[FmMaj7] [Dbmaj7#11] [Bbm9] [C7b9]

[Concert Harp] [Double Bass] [Period String Quartet] [Piano]
[Fmaj7] [G/F] [Fmaj7] [G/F]
[Fmaj7] [G/F] [Am7] [Cmaj7/G]

[Concert Harp] [Double Bass] [Period String Quartet] [Piano] [Timpani]
[Fmaj7#11] [G/F] [Am9] [Cmaj7/G]
[Fmaj7#11] [G/F] [Em7] [Fmaj9]
[Fmaj7#11] [G/F] [Am9] [Cmaj7/G]

[Concert Harp] [Double Bass]
[Fmaj7#11] [G/F] [FmMaj7] [Dbmaj7#11]
```

**Teoría.** Es lavar en armonía: de fa menor a fa lidio sobre la misma fundamental. Cuatro notas
suben medio tono (la bemol, re bemol, mi bemol y si bemol) y nada más cambia: el mismo papel, sin la
mancha, como el vale que sale bono casi a la par. `G/F` (el II mayor sobre el pedal) es el brillo
lidio, demasiado limpio. Al final asoma otra vez `FmMaj7`: la mancha sigue ahí.
**Escenas:** ESC 2 (los viajes del vale y del bono; baja desde «En el mercado» y se retira antes de
la palabra *lavar*, que va sin música) y ESC 7 (el último bloque, si el tablero de papeles lo pide).

### `ep4-golpe.wav` · 2:15 (la tabla rasa)

**STYLE**
```
Dark Victorian chamber lament, soft timpani beating slow heavy strokes like ships' drums, bowed double bass droning a low F, cello in a strained line on the flat second, period string quartet in tight tremolo, piano striking low octaves, frame drum adding deep blows at the peak; instrumental, heavy close mix with a cold dark tail, rumbling low end, very wide at the peak; steady 64 BPM, a steady build of dread into one crushing full peak, then everything drops away to timpani and bass; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no epic trailer drums, no braams
```

**LYRICS**
```
[Timpani] [Double Bass]
[F5] [Gbmaj7/F] [F5] [Gbmaj7/F]

[Timpani] [Double Bass] [Cello]
[Fm11] [Gbmaj7/F] [Dbmaj7] [C7b9]
[Fm11] [Gbmaj7/F] [Dbmaj7] [C7b9]

[Timpani] [Double Bass] [Cello] [Period String Quartet]
[Dbmaj7] [Gbmaj7#11] [C7b9] [FmMaj9]
[Dbmaj7] [Gbmaj7#11] [C7b9] [FmMaj9]

[Timpani] [Double Bass] [Cello] [Period String Quartet] [Piano] [Frame Drum]
[Bbm9] [Gbmaj7#11] [C7b9] [FmMaj9]
[Bbm9] [Gbmaj7#11] [C7b9] [FmMaj9]
[Bbm9] [Gbmaj7#11] [C7b9] [C7b9]

[Timpani] [Double Bass]
[F5] [Gbmaj7/F] [F5] [F5]
```

**Teoría.** El napolitano (sol bemol) sobre el pedal de fa es lo más lejano de la tónica, apoyado en
ella: una ley que absuelve con la letra de la ley. Los timbales son el tambor grave de los barcos
que pide el guion. El pico se corta en seco en «se beneficiaron».
**Escenas:** ESC 5, desde «Los que tenían los vales». El corte y los 2 s de silencio se hacen en el
montaje; con el «Entonces» vuelve el último bloque, bajo.

### `ep4-cierre.wav` · 2:25

**STYLE**
```
Slow Victorian chamber elegy, piano with sparse warm chords, cello with a long resigned melody, concert harp adding soft falling arpeggios, period string quartet and bowed double bass swelling once in sustained harmony; instrumental, quiet room at night, long soft reverb, gentle stereo; steady 60 BPM, a resigned close that rises once and thins back to piano and cello, ending on a clear major chord left ringing; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Piano] [Cello]
[Fmaj9] [Dm9] [Bbmaj7#11] [Csus4]
[Fmaj9] [Dm9] [Bbmaj7#11] [Csus4]

[Piano] [Cello] [Concert Harp]
[Dm9] [Am7] [Bbmaj7] [Csus4]
[Dm9] [Am7] [Bbmaj7] [C7sus4]

[Piano] [Cello] [Concert Harp] [Period String Quartet] [Double Bass]
[Bbmaj7#11] [Fmaj7/A] [Gm9] [Csus4]
[Bbmaj7#11] [Fmaj7/A] [Dm9] [Csus4]

[Piano] [Cello] [Concert Harp]
[Fmaj9] [Dm9] [Bbmaj7#11] [Csus4]

[Piano] [Cello]
[Fmaj9] [Dm9] [Bbmaj7#11] [Csus4]
[Bbmaj7#11] [Csus4] [Fmaj9] [Fmaj9]
```

**Teoría.** La pista se queda en fa mayor, limpio y resignado: la tabla rasa ya pasó y los mismos
siguen ahí. `Bbmaj7#11` conserva el brillo lidio del lavado. Fa mayor es el relativo del re menor
del tema: lo limpio le cede el paso al luto.
**Escenas:** ESC 7, el tablero de papeles, protagonista y baja. Sale antes de «el viejo
consolidado», que va solo con la pluma, y después entra el tema.

---

## 7. Dudas para Gerson

1. **El tema del canal.** El prompt de la §2 conserva el re menor, la progresión y el tempo del tema
   sintetizado que ya suena en 000 y 001; la pista H de `musicalizacion.md` proponía la eólico.
   ¿Te quedas con re menor? Si el tema de Suno se aprueba, ¿reemplaza también al sintetizado en
   000 y 001?
2. **La reserva, ampliada.** Además de la quena y la pentatónica andina, ninguna pista de episodio
   usa charango ni bombo legüero, que son los otros dos instrumentos del tema. ¿Te parece bien?
3. **La rebelión de Túpac Amaru (Ep. 1, ESC 7)** suena con los instrumentos coloniales, sin nada
   andino, por la reserva. Es una decisión con carga, y la tomas tú.
4. **La manumisión (Ep. 4, ESC 4).** El guion retira la música en «indemnizó» y no dibuja a las
   personas. Por eso no propongo percusión afroperuana (cajón) para esa escena: ilustrar con folclor
   un libro de cuentas sería decorativo. Confírmalo.
5. **El woodblock y los tics.** Varias pistas usan un woodblock que hace de reloj o de pluma, y los
   guiones piden tics de efecto en las mismas escenas. Si chocan, se saca el woodblock de los stems,
   y por eso conviene bajarlos.
6. **Seis pistas en el Ep. 1.** El Ep. 1 tiene dos picos (Ulloa y la rebelión) y una pista para cada
   uno. Si prefieres cinco, sale `ep1-rebelion` y la ESC 7 usa el pico de `ep1-golpe`.
7. **El Ep. 2 todavía espera al Escribano.** Si cambia la sección **Sonido** de una escena, cambia
   la tabla de uso y no hace falta generar otra vez.


## 7. Serie · las mascotas · `serie-mascotas.wav` (añadido el 3 de diciembre de 2026)

Sale de la auditoría de sonido del Ep. 1 (`historia/videos/005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md`, §7.3).
Unos 1:10 a 104 BPM, instrumental.

**Por qué.** El gato y el cuervo son de toda la serie, tienen un arco en tres escalones (§17.6 de la dirección) y hoy no
tienen sonido propio. Ninguna pista de la biblioteca sirve: las del Ep. 1 son tensión, respiro, recorrido, golpe, rebelión y
cierre, y usar cualquiera en un gag le daría un significado que no tiene. Davis advierte que la música que anuncia «esto es
gracioso» delata el chiste (BF36), así que esta pista **no es música cómica**: es un motivo pícaro, seco y corto, pensado
para cortarse en fragmentos de 3 a 6 s y usarse dos o tres veces por episodio, nunca bajo una víctima. El foley de §5 C hace
el resto.

**Estados.** Ausente en casi todas las apariciones (solo foley). Presente en el escalón 1, cuando la mascota tiene aire
propio (s01, cola del pescado). Protagonista solo en el escalón 3, en la cola final (s10), donde su versión completa y
solemne de broma se funde con la entrada del tema del canal. En la sorpresa del gato y en el *thug* de s03 **no suena**: la
suspensión hace el gag.

**Función, duración y tempo.** Un leitmotiv de la serie, en tres bloques separables: pícaro (pizzicato y woodblock),
impresionado (el mismo motivo suspendido en el arpa), exageración (todos, con un aire solemne de broma, y vuelta al
pizzicato). Unos 1:10 a 104 BPM. Instrumentos de la familia de la serie, sin quena, charango ni pentatónica andina (la
reserva del tema).

**LYRICS**

```
[Pizzicato Cello] [Woodblock]
[Am] [Am/G] [Fmaj7] [E7sus4]

[Pizzicato Cello] [Woodblock] [Baroque Harp]
[Am] [Am/G] [Fmaj7] [E7sus4]
[Dm7] [G6] [Cmaj7] [E7sus4]

[Baroque Harp] [Viola da Gamba]
[Fmaj7] [Fmaj7] [E7sus4] [E7sus4]

[Pizzicato Cello] [Woodblock] [Baroque Harp] [Viola da Gamba] [Violone] [Frame Drum]
[Am] [G6] [Fmaj7] [E7]
[Dm9] [G6] [Cmaj7] [E7b9]
[Am] [G6] [Fmaj7] [E7]

[Pizzicato Cello] [Woodblock]
[Am] [Am/G] [Fmaj7] [Asus4]
```

**STYLE**

```
Playful colonial baroque miniature, dry pizzicato cello tiptoeing a sly staccato motif, crisp woodblock ticking on the off-beats like a pickpocket's footsteps, baroque harp answering in light plucked harmonics, viola da gamba holding a long mock-serious note, bowed violone and frame drum joining for a pompous mock-solemn full statement; instrumental, small dry wooden room, close and intimate, clear separation, narrow stereo; steady 104 BPM, a sneaky tiptoe that pauses in suspense, swells once into a pretend-grand statement, then tiptoes away on a single plucked note; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no comedic slide whistle, no cartoon sound effects
```

**Teoría.** Está en la menor con la dominante sin resolver (`E7sus4`): el ladronzuelo nunca termina de salirse con la suya.
El bloque del arpa y la gamba se queda en fa, a medio tono del mi, como la duda del que fue descubierto. La versión
completa usa la misma cadencia andaluza de la tensión del Ep. 1 (la, sol, fa, mi), pero en pizzicato: el sistema contado
en miniatura, que es lo que las mascotas son (§4 de la dirección). Termina en `Asus4`, que pide el re del tema del canal.
