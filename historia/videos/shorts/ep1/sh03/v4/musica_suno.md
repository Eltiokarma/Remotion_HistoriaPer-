# sh03 V4 · dos prompts de Suno para el tramo sin música (84–146 s)

Pedido de Karma el 2026-12-12: «Revisa cómo nos gustan los prompts de Suno. Para la musicalización, dame un par de prompts para
hacer canciones.» Escritos con `docs/REGLAS_SUNO.md` (LYRICS = líneas de instrumentos y acordes, sin nombres de sección; STYLE
en inglés, frases con comas, en el orden de la regla 7, menos de 1000 caracteres; negativos al final) y con la familia de timbres
del Ep. 1 de `historia/musica/prompts-suno-ep1-a-ep4.md` §3 (barroco colonial: violone, viola da gamba, arpa barroca, cello,
frame drum, woodblock; sin quena, charango ni pentatónica andina, que son del tema del canal).

**Por qué piezas nuevas (regla 16).** La biblioteca tiene pistas de la misma familia (`ep1-tension_v2`, `ep1-respiro_v1`), y una
de ellas queda de temporal en el hueco mientras tanto. Pero son de 140–190 s y suben hacia un pico a la mitad; este tramo pide
lo contrario, y en puntos fijos de la voz: un pulso leve que vuelve con Castelfuerte (≈ 93 s), adelgaza en «En una anotaban»
(≈ 114 s), queda en una sola nota tenida hasta «corregidor» (≈ 126 s) y se corta en seco para el silencio de 1,6 s; después, la
historia de Cañete (≈ 129–146 s), tranquila y con algo de curiosidad, que entrega al cierre. Cortar eso de una pista larga deja
el adelgazamiento en el lugar equivocado.

**Cómo se usan.** Modo Custom, v5 o v5.5; STYLE en *Style* y LYRICS en *Lyrics*. Nombres de archivo: `sh03-dos-cuentas.wav` y
`sh03-sillon-vacio.wav` (si guardas las dos tomas, `-a` y `-b`). Suno no respeta la duración al segundo: se recorta en el
montaje. Si una sale de menos de 1:10, vale otra toma.

---

## 1. `sh03-dos-cuentas.wav` · ≈ 1:30 (84–127 s: la fuerza, la revisita y las dos cuentas)

**STYLE**
```
Colonial baroque chamber music, deep bowed violone holding a low E pedal, dry woodblock ticking softly like a clerk's quill on a ledger, soft frame drum pulse like slow footsteps counting doors, dark nasal viola da gamba line leaning on the flat second; instrumental, close dry stone room with a long dark tail, audible gut-string grain, narrow stereo; steady 66 BPM, a lone pedal that gains a quiet walking pulse, tightens without ever reaching a full peak, then the pulse drops out and only one long held low note remains; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit, no epic trailer drums, no braams
```

**LYRICS**
```
[Violone]
[Em] [Fmaj7/E] [Em] [Fmaj7/E]

[Violone] [Woodblock] [Frame Drum]
[Em11] [Fmaj7/E] [Dm9/E] [Esus4]
[Em11] [Fmaj7/E] [Dm9/E] [Esus4]

[Violone] [Woodblock] [Frame Drum] [Viola da Gamba]
[Am9] [Gadd9] [Fmaj7] [E7b9]
[Am9] [Gadd9] [Fmaj7] [E7b9]

[Violone] [Viola da Gamba]
[Fmaj7/E] [Fmaj7/E] [E7b9] [E7b9]

[Violone]
[E5] [E5] [E5] [E5]
```

**Teoría.** Mi frigio, como la tensión del Ep. 1: la segunda menor (fa) sobre el pedal de mi es la sospecha que nadie dice. El
primer bloque, el violone solo, va bajo «con amenazas o por la fuerza» (la violencia no se sonoriza: solo el pedal). El woodblock
es la pluma de las dos cuentas y el frame drum el recuento casa por casa; entran con la revisita. La cadencia andaluza (la–sol–
fa–mi) con `E7b9` aprieta sin resolver: el truco descubierto. Después la música se vacía hasta una sola nota de mi, que en el
montaje se corta en seco al terminar «corregidor» para el silencio de 1,6 s. A 66 BPM la voz pasa por encima sin pelear.

---

## 2. `sh03-sillon-vacio.wav` · ≈ 1:20 (129–146 s y, si sirve, hasta «pesos»: Cañete, el hombre que nunca se sentó)

**STYLE**
```
Colonial baroque chamber music, solo baroque harp with unhurried broken chords like a story being told, warm baroque cello singing a slow questioning line, viola da gamba answering softly in the middle register; instrumental, small wooden chapel acoustics, intimate and dry, gut-string grain, gentle stereo; steady 72 BPM, a calm tale that opens from the lone harp, gathers a quiet warmth, turns once toward a distant unresolved harmony, and thins to the cello resting on a long open A major chord; no vocals, no singing, no humming, no voice, no choir, no quena, no pan flute, no charango, no synths, no drum kit
```

**LYRICS**
```
[Baroque Harp]
[Am9] [D/A] [Am9] [D/A]

[Baroque Harp] [Baroque Cello]
[Am9] [D9/F#] [Fmaj7] [Esus4]
[Am9] [D9/F#] [Fmaj7] [E7]

[Baroque Harp] [Baroque Cello] [Viola da Gamba]
[Fmaj7] [Cmaj7/E] [Dm9] [Esus4]
[Bbmaj7#11] [Am9] [Dm9] [E7b9]

[Baroque Cello] [Baroque Harp]
[Am9] [Am9] [Esus4] [A]
```

**Teoría.** La dórico: el fa sostenido de `D/A` aclara sin alegrar, como la pregunta «¿Y qué pasó con él?», que es curiosidad
y no fiesta. El giro al `Bbmaj7#11` (el napolitano de la) es el viaje que no llega: Acapulco en vez de Lima. Cierra en la mayor,
la dominante de re menor, que es el centro del tema del canal: cuando el tema entra al final, se oye como respuesta y no como
cambio de pista (la misma entrega que el cierre del Ep. 1).

---

**Estado:** prompts escritos, sin generar. Cuando Gerson o Karma suban las pistas (zip en Drive, con `enlaces.txt`), se
registran en `historia/musica/BIBLIOTECA.md` y reemplazan a la temporal del hueco (`HUECO` en `ArbolSh03.tsx`).
