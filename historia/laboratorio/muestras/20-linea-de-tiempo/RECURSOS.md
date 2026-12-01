# Muestra 20 · Recursos (expresión, utilería y escenario de collage)

Generados el **2026-12-01** con Higgsfield para la muestra 20 (`DIRECCION_EXPEDIENTE.md` §17.5 y §17.7).
Son recursos de laboratorio: **ninguno está aprobado por Gerson**.

- **Modelo:** `gpt_image_2_6` (OpenAI GPT Image 2.6 vía Higgsfield), calidad `high`. Resolución `2k` (salida 2688 × 1520;
  la expresión, 1792 × 2240) y `4k` para el fondo de paneo (3840 × 1648, 21:9). Fondo `transparent` salvo el fondo del pueblo.
- **Licencia:** uso según los términos de Higgsfield para el plan Plus de la cuenta del canal **[VERIFICAR]** (igual que la
  muestra 18). Antes de publicar, se anota en el `fuentes.md` del episodio que los use.
- **Referencias subidas:** una sola, nuestra: `medallon-amat.png` (redibujo del retrato de Pedro Díaz según Cristóbal Lozano,
  1773, dominio público; `expediente/reparto.json`). Media id `8bc5ac10-a00e-415a-a0ee-238c2db66e2d`. Nada de
  `videos/referencias/` se subió.
- **Dónde están:** `historia/public/compartido/imagenes/expediente/` (fuera de git). **Subidos a R2** el 2026-12-01 con `npm run recursos:subir` (16 archivos; `recursos/manifiesto.json` cambió y hay que incluirlo en el commit).
- **Recorte:** `python3 laboratorio/muestras/20-linea-de-tiempo/recortar.py` (desde `historia/`): corta las hojas por
  componentes conexos del alfa, guarda el fondo en JPG, hace el mosaico del corcho y escribe `medidas.json`.

## Saldo medido

| Momento | Créditos |
|---|---|
| Antes (`balance`, 2026-12-01) | 669 |
| Después de la tanda de 5 imágenes | **657,75** |
| **Gastado** | **11,25** (tope de la muestra: 40). Sin repeticiones: ninguna salida falló la revisión |
| Pasada B: después de la hoja de recortes de los hitos | **655,75** |
| **Gastado en la pasada B** | **2** (tope de la pasada: 40). Total de la muestra: **13,25** |

Costo cotizado con `estimate_image_cost` y coincidente con el saldo: 2 créditos por imagen (`high`, 2k) y 3,25 la de 4k.

## Archivos

Ruta base: `historia/public/compartido/imagenes/expediente/`.

| Archivo | Id de generación | Créditos |
|---|---|---|
| `expresiones/amat-furioso.png` (1775 × 2227, recortado al alfa) | `a7aeec6a-2b66-42c5-830d-73cdc3e60c60` | 2 |
| `hojas/utileria-hoja-1.png` → `utileria/{reloj-oro,gorra,fajo-billetes,puro}.png` | `5ee5c356-9f2d-4ca6-9060-085aa89f442b` | 2 |
| `escenarios/reparto/fondo-pueblo-4k.png` (original) → `escenarios/reparto/fondo-pueblo.jpg` | `de159da0-2353-4b92-9b32-27ee60fb57ae` | 3,25 |
| `hojas/mulas-hoja.png` → `escenarios/reparto/{mula-telas,mula-cajones,mula-sacos}.png` | `ce3f8227-c886-4f4a-bfae-ac755d530d03` | 2 |
| `hojas/mesa-reparto-hoja.png` → `escenarios/reparto/mesa-mercancias.png` | `b6648fcd-5ce0-4e2a-b675-852290d7e2cf` | 2 |
| `hojas/recortes-hoja-hitos.png` → `recortes/{vara-corregidor,casa-corregidor,bocamina,horno-azogue}.png` (pasada B) | `7d0412fc-0b11-4894-85d7-785f891f776f` | 2 |
| `corcho/corcho-manchas.png` (1536 × 1536, manchas de baja frecuencia; pasada B) | por programación | 0 |
| `corcho/corcho-mosaico.jpg`, `corcho/corcho-mosaico-liso.jpg` (1024 × 1024, sin costura) | por programación, desde `corcho/corcho-fondo.jpg` de la muestra 18 | 0 |

## Prompts (tal cual se enviaron)

**1 · Expresión: Amat furioso** (4:5, 2k, transparente, con `medallon-amat.png` de referencia)

> Same man as in the reference image, same hand-coloured copperplate engraving style (fine hatching, sepia ink line, flat
> muted colours, cream skin tone): an 18th-century Spanish viceroy with grey powdered wig with side curls, dark coat with
> gold embroidery, orange-red sash across the chest, lace jabot. Keep his face recognisable: same heavy jowls, same nose,
> same wig. New expression: FURIOUS. Deep frown, eyebrows pulled down hard, eyes wide and glaring at the viewer, mouth open
> shouting showing teeth, cheeks flushed, head thrust forward and slightly tilted, one shoulder raised. Bust cut-out only:
> head, wig, shoulders and chest down to mid-torso, with NO medallion ring, NO frame, NO background: fully transparent
> background, clean cut edge around the figure. No text, no letters, no signature.

**2 · Utilería** (16:9, 2k, transparente)

> Sheet of four separate paper cut-out props in the style of Vox explainer collage: black-and-white newspaper halftone dots
> with one flat colour accent each, every object surrounded by an irregular white scissor-cut paper border, each object
> clearly separated from the others with wide empty transparent gaps, arranged in a row, seen straight on, no shadows
> touching each other. 1) a chunky gold wristwatch with metal link bracelet, seen from the front, flat laid open, gold-ochre
> accent, dial with plain hour marks and no numbers and no brand. 2) a hip-hop snapback baseball cap seen from the front
> with a flat wide brim, plain dark front panel with no logo and no letters, ochre brim. 3) a thick comic-book wad of green
> banknotes held by a paper band, flat green accent, the notes show only simple ornamental lines and a blank oval, no
> numbers, no letters, no faces, no real currency. 4) a fat mafia cigar with a glowing tip and a small curl of smoke, brown
> accent, with a plain gold band without text. Transparent background. No text anywhere, no letters, no numbers, no logos,
> no people.

**3 · Fondo del escenario: el pueblo** (21:9, 4k, opaco; grande para paneo)

> Very wide panoramic backdrop, hand-coloured 18th-century copperplate engraving style with fine hatching, sepia ink line
> and flat muted earth colours on cream paper. An Andean highland village in colonial Peru around 1750, seen from the edge
> of its large EMPTY dirt plaza: in the far distance snow-capped cordillera and layered brown-ochre hills with terraced
> fields, a pale sky with a few engraved clouds; in the middle distance a small whitewashed adobe church with a bell gable,
> low adobe houses with ichu thatch roofs, dry stone walls, a few queñua trees. The whole lower third of the image is open,
> empty, flat packed-earth plaza ground with nothing on it (space for layering other elements later). No people, no
> animals, no carts, no text, no letters, no frame, no border, no vignette. Even daylight from the upper left.

**4 · Tres mulas distintas** (16:9, 2k, transparente)

> Sheet of three clearly DIFFERENT pack mules, hand-coloured 18th-century copperplate engraving style with fine hatching,
> sepia ink line and flat muted earth colours. All three in full side profile walking to the right, whole animal visible
> from ears to hooves, arranged in a row with wide empty transparent gaps between them, none touching or overlapping. 1) a
> dark brown mule loaded with rolled striped woven cloth bales tied with rope. 2) a pale grey mule loaded with two wooden
> crates and a small iron-bound chest. 3) a reddish chestnut mule with a white muzzle loaded with bulging jute sacks and a
> bundle of iron tools. Each with a simple leather halter and a short loose lead rope, colonial Andes around 1750. No
> people, no ground, no cast shadows, fully transparent background, clean cut edges. No text, no letters, no numbers.

**5 · Primer plano: la mesa de mercancías** (16:9, 2k, transparente)

> Foreground cut-out element for a layered collage, hand-coloured 18th-century copperplate engraving style with fine
> hatching, sepia ink line and flat muted earth colours: a long rough wooden trestle table seen straight on from the front
> at eye level, spanning the full width of the image, and on it colonial trade goods of around 1750 laid out for sale:
> stacked bolts of striped and plain woven cloth, a pile of iron knives and scissors, small hand mirrors in gilt frames, a
> pair of buckled leather shoes, a brass merchant's balance scale with two pans, an open ledger book with blank ruled pages
> and a quill in an inkwell, two wooden crates under the table. Only the table and the goods: no people, no hands, no
> background, no ground, fully transparent background above and around, clean cut edges. No text, no letters, no numbers,
> no price tags.

**6 · Pasada B · recortes del mundo de cada hito** (16:9, 2k, transparente)

> Sheet of four separate paper cut-out objects in the style of Vox explainer collage: black-and-white newspaper halftone
> dots with a slight warm sepia tone, every object surrounded by an irregular white scissor-cut paper border, each object
> clearly separated from the others with wide empty transparent gaps, arranged in a row, no shadows touching each other.
> Colonial Peru, 18th century. 1) a tall wooden staff of office of a Spanish colonial magistrate (vara de justicia): a long
> straight dark wooden rod with a small silver knob on top and a short silver ferrule, standing vertically, plain, no
> cross, no flag. 2) a two-storey Spanish colonial town house of a provincial official seen from the front: whitewashed
> adobe walls, clay tile roof, a carved wooden balcony on the upper floor, a large wooden door with studs, no people. 3)
> the timber-framed entrance of a mine adit (bocamina) cut into a rocky Andean hillside, with wooden props and lintel, a
> dark tunnel mouth, a pile of ore rubble and a pickaxe leaning beside it, no people. 4) an 18th-century mercury smelting
> furnace: a low adobe-and-brick kiln with a row of clay pipe condensers (aludeles) laid on a sloping bench beside it and a
> little smoke rising from the chimney, no people. Transparent background. No text anywhere, no letters, no numbers, no
> people, no faces.

Revisión de la hoja 6: sin texto ni personas. **[VERIFICAR]** con fuente de cultura material antes de un episodio: la
vara del corregidor (vara de justicia con puño de plata), la casa de dos pisos con balcón como «casa del corregidor» (es
una casona genérica) y, sobre todo, el **horno de aludeles** de Huancavelica y la forma de la bocamina (Santa Bárbara). En
la pasada B también se usan recortes que ya existían (muestra 18 y A3): frasco de azogue, llave de la caja real, pluma y
tintero, sello de lacre, bolsa de monedas, y las poses del cuervo con la moneda.

## Revisión (cada salida mirada a tamaño de hoja y recortada)

- **Texto legible:** ninguno. El reloj tiene marcas de hora sin números ni marca; los billetes, un óvalo en blanco y
  orlas; el libro de la mesa, renglones en blanco.
- **Caras de personas reales:** solo la de Amat, que parte de su retrato de dominio público. Cotejada con el medallón:
  misma peluca de bucles, papada, banda naranja, casaca bordada y cruces. Es una **RECREACIÓN** y en pantalla lleva esa
  marca, más «SEGÚN ULLOA».
- **Respaldo del libro para la expresión:** «Según Ulloa, Amat estaba furioso porque él se negó a pagarle el soborno
  acostumbrado de ese puesto: diez mil pesos» (voz de s06; Quiroz, p. 88 y n. 68; `reparto.json`, `amat.que_hizo`). El
  enojo lo cuenta Ulloa, no Quiroz: por eso la tira «SEGÚN ULLOA».
- **No se generó «Amat cerrando un trato»:** en este tramo el libro no cuenta ningún trato cerrado (el soborno no se
  pagó). Una expresión sin hecho que la apoye no se dibuja (§17.7).
- **Época:** mulas, fardos, cajones, cuchillos, espejos, zapatos de hebilla, balanza y libro de cuentas valen para el
  reparto del siglo XVIII (Quiroz, p. 68: «mercancías y mulas»). **[VERIFICAR]** con una fuente de cultura material qué
  mercancías se repartían (el guion v3 ya usa telas, cuchillos, espejos y zapatos en `obj-reparto.png`). Reloj de pulsera,
  gorra, billetes verdes y puro son accesorios de exageración de hoy, como pide §17.7: se notan como recorte pegado.
- **Personas indígenas:** ninguna en el escenario. El reparto se cuenta con objetos (guion v3, ESC 4: «nunca se pone
  precio sobre una persona»).
- **Rojo vivo:** ninguno. La brasa del puro es naranja y chica.
- **El puro no sale en el video de la muestra:** va «cuando dos partes negocian» (§17.7) y en este tramo nadie negocia.
  Está en el catálogo (`Utileria.tsx`) y en la hoja de contactos.
- **Banderas:** no se generó ninguna. El tramo elegido no tiene barcos; el escenario es el del reparto (mulas y
  mercancías). Las banderas de época siguen como **[VERIFICAR]** para la tanda de recursos del paso 4 (§17.5).

Evidencia liviana en git: [`contactos.jpg`](contactos.jpg).
