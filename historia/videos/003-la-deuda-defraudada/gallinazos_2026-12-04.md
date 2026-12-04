# «Gratitud de los gallinazos»: de la litografía a nuestro estilo, y el grabado con vida (2026-12-04)

Pedido de Gerson: una transición de 8 s de la ilustración original a una readaptación en nuestro estilo, y después un
video de 10–20 s en ese estilo, «para darle vida a ese cuadro». Va en la **ESC 4** del guion (`guion-v4.md`, l. 158:
«En mil ochocientos cincuenta y cinco, un grabado de Lima retrató a Torrico en una carroza…»; la fila de anclas pide
«La cámara recorre los gallinazos hasta el cigarro»). El pasaje se queda en la v5.

Nada está montado en `escenas.json` ni en el motor: son clips listos para que se monten.

## Lo que quedó

Todo en `public/videos/003-la-deuda-defraudada/imagenes/gallinazos/` (fuera de git, cubierto por R2; ver «R2» abajo).

| Archivo | Qué es |
|---|---|
| `gallinazos-readaptacion-4k.png` (3840 × 2160) | La readaptación elegida (variante D) |
| `gallinazos-readaptacion-1080.png` | La misma a 1920 × 1080 (lanczos): último cuadro de la transición y primero de la animación |
| `gallinazos-1-transicion-8s.mp4` | Transición, 8,0 s, 240 cuadros |
| `gallinazos-2-animacion-15s.mp4` | Animación, 15,0 s, 451 cuadros |
| `gallinazos-completo-23s.mp4` | Las dos unidas, 23,0 s, 691 cuadros |
| `variantes/` | Las cuatro readaptaciones (A–D), la transición hecha por el modelo y las animaciones descartadas |

Los tres MP4: H.264, 1920 × 1080, 30 fps (el canal usa 30: `fps` del Ep. 1 en `005-la-plata-y-el-mercurio/escenas.json`),
yuv420p, CRF 16, **sin audio**. El empalme no salta: la diferencia media entre el último cuadro de la transición y el
primero de la animación es 0,31 niveles de gris (la de cualquier par de cuadros vecinos en la transición llega a 7,2).

Hojas de control: `out/cuadros/gallinazos-readaptacion.jpg` (original, referencias y las cuatro variantes),
`out/cuadros/gallinazos-cuadros.jpg` (14 cuadros del clip completo, de 0 a 23 s) y, chica, en esta carpeta,
`gallinazos_cuadros_2026-12-04.jpg` (las dos juntas, 316 kB).

## 1. Readaptación fija

Referencias subidas a Higgsfield: la litografía ampliada a 1240 px (lanczos; media `0949268d-dbf0-42ca-ba33-49153d0ae960`),
`compartido/…/escenarios/reparto/fondo-pueblo-4k.png` (media `14c70f03-3961-4943-8e14-08cecaac7274`) y
`compartido/…/figuras/v7/criollo-baston/criollo-baston-01.png` (media `8cb8a0b0-545d-409a-8b4b-3a1ca1101134`), las dos del Ep. 1.
El cuervo del expediente no sirvió de referencia: es de caricatura moderna, no de grabado. No se usó el retrato de Torrico:
la caricatura de Cándido no es un retrato, y meterle la cara del retrato habría cambiado la obra.

| | Modelo | Job | Refs | Costo | Resultado |
|---|---|---|---|---|---|
| A | `gpt_image_2_6`, 4k, high | `3dccffa7-342e-47f1-ab8e-229ef5f7a386` | original + pueblo + criollo | 3,25 cr | Buen grabado, pero agrega nubes y dibuja buitres de collar blanco (del Viejo Mundo), no gallinazos |
| B | `gpt_image_2_6`, 4k, high | `6f793283-cf50-4df5-bc8c-927e8d5d5f97` | original + criollo | 3,25 cr | Cambia la cara (un anciano canoso), rompe el paraguas, buitres de collar |
| C | `seedream_5_5`, 4k | `9f473ef6-41d4-4f0d-806f-6ff795cebc39` | original + criollo | 2,5 cr | Calco fiel de la composición y de la cara de Cándido (651 de 1334 pares SIFT coinciden con el original), gallinazos negros, pero casi sin color: tinta y aguada, no nuestro grabado coloreado |
| **D** | `gpt_image_2_6`, 4k, high | **`4cf4bca6-2d17-42b4-b31c-a4bdbea1e028`** | **C** + original + criollo + pueblo | 3,25 cr | **Elegida.** La composición de C con el estilo del Ep. 1 |

**Por qué D.** Conserva la composición de la litografía elemento por elemento (la carroza de dos ruedas, Torrico con
chistera, patillas, nariz de caricatura y las piernas arriba; el paraguas en una mano y el cigarro en la otra; el
gallinazo posado atrás; la fila enjaezada a la derecha con sus tiros; el grande que vuela arriba a la derecha; la
bandada; la carroña con sus aves; el gallinazo de pie al centro). El calce afín contra el original da correlación ECC
0,92 y el cuadro mezclado al 50 % muestra las líneas una sobre otra (`gallinazos_calce.json`). Tiene el estilo del Ep. 1:
línea sepia con trama, papel crema con las líneas grabadas horizontales del cielo (las de `fondo-pueblo-4k`), aguadas
ocre y sombras tabaco. Las aves son gallinazos (*Coragyps atratus*): todo negro, cabeza desnuda gris. **El único rojo es
la brasa del cigarro**: es la culpa (el cigarro son los millones, según el pie de Quiroz), y es adonde termina la cámara.

Defectos conocidos de D: (1) para llegar a 16:9 el modelo estiró la litografía en vertical respecto del ancho (escala 3,09
en x y 2,72 en y); los cuerpos se ven un poco más bajos y anchos que en Cándido; (2) bajo la rueda trasera quedó un
garabato tipo firma de 5 letras ilegibles, de unos 25 px a 1080p; (3) el borde con el pie, el «N.º 2» y la firma
«L. Williez» se eliminaron a propósito (en la readaptación no va texto; el pie sale entero en la transición).

Prompt de D:

> Keep the FIRST reference image exactly: same 16:9 framing, same composition, same position, size, pose and silhouette of every figure and bird, same caricatured gentleman (big nose, dark side-whiskers and moustache, tall black top hat, dark frock coat, pale trousers, legs raised onto the front of the two-wheeled carriage, open umbrella in one hand, long thick cigar in the other with its tip glowing deep red, the only red). Only change the rendering: make it a hand-coloured 19th-century copperplate engraving like the THIRD and FOURTH reference images, with fine sepia ink hatching and cross-hatching on every form, warm cream aged-paper ground with a faint horizontal engraved line texture in the sky, flat muted watercolour washes (dusty ochre ground, pale cream sky, tobacco-brown shadows, soft grey-brown on the umbrella and coat). The birds are Peruvian gallinazos, black vultures (Coragyps atratus): entirely black-brown plumage, small bare wrinkled dark grey heads with no white ruff, hooked beaks; keep them as many and where they are. Keep the harness traces from the carriage to the row of vultures at the right, the carcass with vultures at lower left, the vulture standing at lower centre, the flock in the upper-left sky, the big vulture flying at upper right. Plain empty sky, no clouds. No text, no letters, no title, no signature, no border.

Prompt de C (seedream):

> Recolour and redraw image 1 in the style of image 2: hand-coloured 19th-century copperplate engraving, fine sepia ink hatching, warm cream aged paper, flat muted watercolour washes, tobacco-brown shadows. Keep the composition of image 1 unchanged: the same caricatured gentleman in top hat reclining in the two-wheeled carriage with umbrella and long cigar (cigar tip deep red, the only red), the same vulture perched on the carriage, the same row of harnessed black vultures pulling at the right, the same flying vultures, the same flock in the sky at upper left, the same carcass with vultures at lower left. Widen to 16:9 by extending only the plain sky and bare ground at the sides. Remove all text, the title, the number and the signature. No border.

(A y B usaron un prompt largo de redibujo con la descripción de cada elemento; quedan en el historial de Higgsfield con
su job.)

## 2. Transición de 8 s (original → readaptación)

**Elegida: la hecha por máscara** (`gallinazos_transicion.py`, en esta carpeta; reproducible: la misma salida bit a bit).

| Tiempo | Qué pasa | Por qué |
|---|---|---|
| 0–1,2 s | La litografía entera, quieta, con su pie («GRATITUD DE LOS GALLINAZOS», «N.º 2», «L. Williez»), sobre la mesa tabaco | El documento primero, tal cual: el espectador ve que es de época antes de que lo toquemos |
| 1,2–4,2 s | Empuje `solemne` (smootherstep) hasta que la litografía calza con la readaptación; la mesa se vuelve papel | El movimiento lleva de «objeto en la mesa» a «cuadro que llena la pantalla»; el pie sale por abajo |
| 2,8–6,2 s | La línea sepia de nuestro estilo pinta de izquierda a derecha, con borde de pincel irregular (ruido con semilla 1855) | La tinta redibuja **las mismas líneas**: el calce afín (SIFT + RANSAC + refinamiento ECC) hace que cada trazo caiga sobre el de Cándido |
| 3,6–7,0 s | El color (la aguada) sigue a la línea, 0,8 s detrás | Primero el dibujo, después el color, como se colorea un grabado |
| 7,0–8,0 s | La readaptación quieta | Asentar antes de que empiece la vida |

El empuje deforma la litografía de forma gradual hasta el estiramiento vertical de D (un 13 %); se nota menos que un
salto de líneas desalineadas y ocurre mientras la tinta la cubre.

**Probada y descartada: `kling4_0` con primer y último cuadro** (job `680e6d39-17f1-4fb8-ae32-e905638e39da`, 8 s, 1080p,
30 cr; en `variantes/transicion-kling4-0-primer-ultimo-cuadro.mp4`, sin su audio y a 30 fps). Hizo un revelado parecido,
pero **reescribió el pie del grabado** («L. WILLIEZ / 18 ORGAL BASTAPENT»: letras inventadas sobre un documento de época)
y coloreó la litografía antes de calzarla. La máscara es más fiel al documento y controlable al cuadro.

Prompt:

> A black-and-white 1855 lithograph lying on a dark tobacco-brown desk. The camera pushes in slowly until the print fills the frame, and sepia ink and warm watercolour washes spread across it from left to right, repainting the very same drawing as a hand-coloured engraving: the same gentleman in the carriage with umbrella and cigar, the same harnessed vultures, the same flock. Nothing moves inside the picture; only the colouring changes. Flat 2D paper, no 3D, no new elements, no morphing of shapes, no text added.

## 3. Animación (desde la readaptación)

Dos modelos, dos intentos cada uno, todos con D como primer cuadro (`start_image` = job `4cf4bca6…`).

| | Modelo | Job | Costo | Cámara | Resultado |
|---|---|---|---|---|---|
| 1a | `seedance_2_5` omni_reference, 12 s, 1080p, sin audio | `05c3e0c1-e972-405d-8b23-949e362fd85c` | 192 cr (devueltos: cashback 100 %) | fija | Estilo intacto. Torrico fuma, el humo sube, las ruedas giran y los gallinazos andan, **en el sitio** (la carroza no avanza: el rastreo de la rueda da 0 px en 12 s). Cielo casi quieto |
| 1b | `kling4_0` image-to-video, 12 s, 1080p | `da989bc9-3b26-4cd5-afef-a3cebbbf19da` | 45 cr | fija | Cielo vivo (la bandada gira) y gallinazos que se mueven mucho; Torrico casi quieto, ruedas quietas, el gallinazo grande sale del cuadro, el paraguas acaba en la mano del cigarro. Trae audio (descartado) |
| **2a** | **`seedance_2_5`**, 15 s, 1080p, sin audio | **`72a7a413-f8c4-4254-a582-90e08df13623`** | 240 cr (devueltos: cashback 100 %) | **el recorrido del guion** | **Elegida** |
| 2b | `kling4_0`, 15 s, 1080p | `f8b4eea3-4b23-4376-84cd-7482a16cd0c1` | 56,25 cr | el recorrido | ver «Estado» al final |

**Por qué 2a.** Hace lo que pide el guion, en una sola toma sin cortes: 2 s quietos con el cuadro entero, empuje hacia la
fila de gallinazos, viaje a la izquierda por la fila, las piernas y la carroza, y llega al cigarro y la cara, donde frena
(la diferencia entre cuadros sube de 0,5 a 22 y vuelve a 4: arranca despacio, viaja y frena; ningún salto mayor que
3 veces la mediana). Es «el movimiento guía» de `historia/CLAUDE.md` §4: el camino es la fila de gallinazos, el destino
es el cigarro (el rojo, la culpa), y se anuncia desde el plano abierto. Mientras viaja, los gallinazos tiran con pasos
pesados, el humo sube, Torrico se lleva el cigarro a la boca y lo baja; la cara de caricatura (nariz, patillas, bigote,
chistera) se mantiene de 11 a 15 s sin morphing. El estilo no se va a 3D ni a foto: en el primer plano el modelo dibuja
más trama, como se vería el grabado de cerca.

Defectos vistos en los cuadros: la carroza no avanza en el espacio (las ruedas giran); en el primer plano final el puño
del paraguas y la mano del cigarro quedan muy juntos; el primer plano es más cerrado que lo pedido (≈ 3,5× en vez de
1,5×), lo que deja el cigarro y la cara solos en el cuadro. Nada inventa hechos: no hay personajes nuevos ni texto.

**Calce del empalme** (`gallinazos_calzar_clip.py`). Seedance reencuadra el primer cuadro (escala 0,987 en x y 0,968 en y,
4 px a la izquierda; ECC 0,996): se aplica la inversa a todo el clip, se pasa de 24 a 30 fps repitiendo cuadros (sin
interpolar: en línea de grabado la interpolación deja fantasmas) y los primeros 0,4 s funden desde la imagen fija.

Prompt de 2a:

> Bring this hand-coloured 19th-century engraving to life while keeping it a flat 2D engraving in every frame: same ink line hatching, same cream paper with engraved horizontal lines in the sky, same muted sepia and ochre colours; not 3D, not photographic, no new characters, no text, no cuts. Action: the harnessed black vultures at the right trudge forward with heavy steps, heads bobbing, a few half-opening their wings as they strain on the traces; the light two-wheeled carriage creeps slowly forward to the right, its spoked wheels turning; the open umbrella sways a little; the stout gentleman stays reclined with his legs up, calmly lifts the long cigar to his lips and lowers it again, his face unchanged; a thin curl of grey smoke rises from the glowing red tip; the flock in the upper-left sky wheels slowly; the big vulture at upper right flaps once and glides; the vultures at the carcass peck. Camera: the first two seconds hold the full picture; then a slow, smooth push-in toward the row of vultures at the right, gliding left along the row of vultures to the gentleman, and settling on the cigar and his face by the end, framed at about one and a half times closer. Single continuous shot.

Los intentos 1a/1b usaron el mismo texto de acción con «Camera locked off, static, no zoom»; 2b, el de 2a con la mano de
cada objeto explícita y «the big vulture… stays in the picture».

## Dónde entra en la ESC 4 y cómo suena

- Entra con «En mil ochocientos cincuenta y cinco, un grabado de Lima…»: los 1,2 s de la litografía quieta coinciden con
  «un grabado de Lima»; el pie histórico de la fila de anclas (CÁNDIDO · ADEFESIOS · LIMA, 1855 · BNP) se monta en
  Remotion encima de esos segundos, no dentro del clip.
- La tinta pinta mientras la voz dice «retrató a Torrico en una carroza. Los gallinazos tiran de ella».
- El recorrido de la animación llega al cigarro con «Fíjate en el cigarro»; el primer plano sostiene «Quiroz explica que
  representa los millones…». Hay que ajustar los beats a la voz real: el clip se puede acortar desde el plano abierto
  (de 8 a 10 s del completo) sin tocar el viaje.
- El guion pide «tres segundos al final para volver del cigarro a la imagen completa»: este clip termina en el cigarro.
  La vuelta se hace en Remotion con `gallinazos-readaptacion-4k.png` (corte o encadenado al plano entero), o se pide un
  clip más.
- Sonido (no va en el clip): el guion dice «al pasar al grabado, el papel queda quieto». Propuesta: silencio de papel en
  los 1,2 s de la litografía; un trazo de pluma muy bajo que acompaña a la tinta (síncresis con el borde que avanza);
  aleteos y pasos de gallinazos sincronizados con la fila cuando la cámara pasa por ella; la brasa del cigarro (una
  calada) al llegar. Es lo que pide `audiovision`: el sonido ancla el movimiento que se ve, no lo decora.

## R2

La carpeta cae en la regla `/^public\/videos\/[^/]+\/imagenes\/.+/` de `scripts/recursos.mjs` y en el `.gitignore`
(`public/videos/*/imagenes/`). **Aviso:** la tabla `TIPOS` de ese script no tiene `mp4`, así que los MP4 subirían como
`application/octet-stream` (se guardan y se bajan igual, pero sin tipo de video). No se tocó el script ni se corrió
`recursos:subir`.

## Gasto en Higgsfield

Imágenes: A, B y D a 3,25 y C a 2,5 = 12,25 cr. Videos: 192 + 45 + 30 + 240 + 56,25 = 563,25 cr, de los que
Seedance devolvió 432 en cashback. Neto: ≈ 147 cr.

## Licencia

Original: dominio público (ficha en `fuentes.md`, «Grabados de época»). Lo generado: `[VERIFICAR]` términos de
Higgsfield, como los demás recursos generados; registrado en `fuentes.md` («“Gratitud de los gallinazos”: readaptación y
animación»).

## Estado

- Readaptación, transición, animación y clip unido: hechos y revisados en cuadros (hojas arriba).
- **2b (`kling4_0`, job `f8b4eea3-4b23-4376-84cd-7482a16cd0c1`) seguía «en proceso» en Higgsfield después de ~25 min** al
  cerrar este registro. No cambia la elección (2a ya cumple el recorrido del guion); si termina, se baja del historial de
  Higgsfield y se deja en `variantes/` solo como comparación.
- Pendiente para Gerson: aprobar D y 2a; decidir la vuelta del cigarro al cuadro entero (Remotion o un clip más); subir a
  R2 (`npm run recursos:subir`, con el aviso del tipo MP4).
