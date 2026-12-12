# Imagen · V1b-auditoria · Ep. 3 fusionado · la lista definitiva de recursos a generar

**Skills:** `arte-generativo-svg`, `arte-vectorial` y `teoria-del-color`, cargados con la herramienta Skill. Frases textuales:

> «**La composición afirma.** Distancias, escalas y posiciones dicen cosas: una separación grande entre competidores afirma una
> ventaja amplia aunque el texto diga que es reñida.» (`arte-generativo-svg`, sección «Del encargo a la idea»)

> «**Calcular el caso extremo en vez de mirarlo.**» (`arte-vectorial`, sección «Método: una pieza que se pueda explicar y probar»)

> «Casi todos los errores de color vienen de no decir **qué significa "igual"**.» (`teoria-del-color`, sección «La idea que ordena
> todo»)

**Fecha:** 2026-12-12. **No se generó nada, no se subió nada a R2 ni se tocó el manifiesto.** Del catálogo de fal.ai solo se
consultaron los nombres de modelos (búsqueda, sin ejecutar nada).

**Leí:** el encargo de V1b; `../V0b-episodio/imagen.md` (inventario: 60 existen, 5 faltan, 5 se rehacen); la tira de V1
(`../V1-episodio/tira/tira.md`), su `decision.md` y las notas de Estructura, Enseñar y Pantalla en lo que tocan imagen;
`../../biblia.md` (estructura, color script, paleta); `guion-fusion-v1.md` (ESC 6 a 9 y 14 enteras; anclas del resto);
`auditoria_chatgpt_2026-12-04.md` (§1 y §7: las medidas del Ep. 1); `docs/HERRAMIENTAS.md`; `FLUJO_LARGOS.md` §5 y §7.

**Qué miré con mis ojos y qué medí** (piezas que ya estaban bajadas en `public/` desde V1):

| Pieza | Qué hice | Resultado |
|---|---|---|
| `E3:v5/fondos/fondo-chincha-plano.jpg` (3840 × 2160) | Perfil de luminancia por filas (x 40–400) y recorte a 1600 px | **Horizonte en y ≈ 495 px** (23 % del alto; en 1920 × 1080, y ≈ 248). Vista elevada, barcos anclados con velas recogidas, en tres cuartos. Barcos del fondo: ≈ 90–100 px de alto con la línea de flotación en y ≈ 620–680; los del plano medio, ≈ 150–180 px en y ≈ 900 |
| `E3:v5/fondos/fondo-mapa-ruta-1825.jpg` (3840 × 2160) | Vista a 1200 px | Carta plana, sin horizonte. Ruta punteada Callao → cabo de Hornos → Londres ya dibujada; **punto de Londres en ≈ (3338, 294)** (87 % · 14 %), Lima/Callao en ≈ (1030, 1030). Rosa de los vientos al centro (≈ 2470, 920) y cartela vacía abajo a la izquierda |
| `E3:v5/fondos/fondo-mesa-expediente.jpg` | Vista a 1200 px | Cenital, paño verde con trama; **luz desde arriba a la izquierda** (las sombras caen abajo a la derecha) |
| `E3:retratos/medallon-elias.png` (1024²) | Máscara de color | La banda roja empieza en **y = 567**; la franja blanca, hacia y ≈ 555. La cabeza ocupa y ≈ 90–520 |
| `CX:recortes/libro-abierto.png` | Tamaño y vista | **777 × 541 px**: no da un plano cercano (habría que ampliarlo ×3–4). Además es un cuaderno de margen rojo, de aspecto escolar, no un libro de cuentas |
| `CX:recortes/bono-londres.png`, `E3:v5/utileria/vale.png`, `E3:higgsfield/obj-19-carta-1852.png` | Vista a 480 px | Ver nota n.º 13 (el bono) |

Lo demás de esta nota sale de los documentos, sin ver: lo marco **sin ver** donde corresponde.

---

## 0. Respuesta corta a la pregunta de puerta

- **¿Imagen bloquea la voz?** **No.** Ninguna pieza de esta lista obliga a cambiar una palabra de la voz. Todo lo que falta es imagen
  y se resuelve después de grabar.
- **¿Qué se genera con fal.ai?** **Cuatro piezas firmes** (postal del Támesis, libro de cuentas abierto, libro cerrado, vale de
  manumisión) y **cinco condicionales** (dos barcos de 1857, si se verifica el vapor; el bono corregido; y, solo si el programa no
  alcanza, la carta a Murrieta, Elías sin banda y el mapa del Atlántico limpio). **Por programa** (vector o recorte): las balanzas,
  sus pesas, el borde del libro, la carta a Murrieta, Elías sin banda, las caras de los consolidados y el Atlántico de s08–s09.
- **Antes de la primera imagen de fal.ai:** `docs/HERRAMIENTAS.md` **no menciona fal.ai** (cero apariciones; solo nombra
  Higgsfield con GPT Image 2.6). Por `CLAUDE.md` («las pruebas de herramientas nuevas van en `historia/laboratorio/`») y FLUJO §5
  (paso 5: «una hoja de prueba […] junto a su pariente»), va primero **una hoja de prueba en el laboratorio** con su pariente al
  lado y las medidas del Ep. 1, y una fila nueva en `HERRAMIENTAS.md`. Ver §2.
- **Uniones que piden cuidado de paneo:** siete, en §4. La única que encadena dos fondos es **postal → mapa** (s06 ¶6 → s07 ¶3), y
  se resuelve con un punto de anclaje común, no con un barrido; dos más van con corte seco.

---

## 1. La lista definitiva

Rutas abreviadas como en `imagen.md` (todas bajo `public/`): `E3:` = `videos/003-la-deuda-defraudada/imagenes/` · `CX:` =
`compartido/imagenes/expediente/` · `E1:` = `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/` · `E2:` =
`videos/002-saqueo-patriota/imagenes/higgsfield/`.

| N.º | Pieza | Escenas | Cómo se hace | Tamaño y fondo | Pariente para medir | Estado |
|---|---|---|---|---|---|---|
| 1 | **Balanza de mercado** (un solo modelo, ×2 instancias) | s08 ¶1, s09 ¶3 (miniatura), s14 ¶5 (eco) | **Vector propio** (decisión de V1; ver §3.1) | SVG, `viewBox 0 0 1200 1500`; capas separadas: pie y fiel, cruz (brazo), dos platos | `E1:v8/pila-pesos-plata.png` (trama); `E3:v5/utileria/vale.png` (tinta) | FALTA |
| 2 | **Pesas de 400 y de 1000** (contrapesos) | s08 ¶1 | **Vector propio**, mismo archivo que 1 | SVG, en la misma escala que la balanza | ídem | FALTA |
| 3 | **Postal del Támesis hacia 1853** | s01 (franja de promesas), s06 ¶6, s07 ¶3, s14 ¶5 | **fal.ai** (o grabado de época de dominio público, ver §3.2) + marco de postal **por programa** | Vista 3072 × 2048 (3:2), opaca; el marco con borde de sticker y alfa lo pone el programa | `E2:fondos/city-tamesis-1822.jpg`; `E1:capas/londres/londres-sin-cielo.png` (sin ver) | FALTA |
| 4 | **Barco de guerra británico, 1857** | s14 ¶2, s14 ¶5 | **fal.ai, condicional** a verificar el aparejo (§3.3) | Recorte con alfa, ≥ 2048 px de ancho, sin borde (el sticker lo pone el programa al clavarlo) | `E2:recortes/barcos/fragata-guerra-britanica.png`; barcos del propio `fondo-chincha-plano.jpg` | FALTA |
| 5 | **Barco de guerra francés, 1857** | s14 ¶2, s14 ¶5 | **fal.ai, condicional** (§3.3) | ídem | `CX:barcos/fragata-francesa-costado.png` | FALTA |
| 6 | **Libro de cuentas abierto, cenital** | s12 ¶1–¶2 (plano cercano) | **fal.ai** (`libro-abierto.png` no da: 777 px y aspecto escolar) | ≥ 3072 px de ancho, alfa | `CX:recortes/libro-abierto.png` (forma), `E3:v5/utileria/vale.png` (trama) | FALTA |
| 7 | **Libro de cuentas cerrado** | s12 ¶3, hoja IV del corcho | **fal.ai** (misma sesión que 6, con 6 de referencia) | ≥ 2048 px, alfa | 6 | FALTA |
| 8 | **Borde del libro con un renglón encerrado** | s01 ¶6, s10 ¶4 | **Programa**: recorte de 6 (esquina de la página derecha) + renglón encerrado en rojo por el motor | Recorte de 6 con alfa | 6 | FALTA (sale de 6) |
| 9 | **Vale de manumisión** | s12 ¶2 | **fal.ai** | ≥ 2048 px de alto (vertical), alfa | `E3:v5/utileria/vale.png` (tiene que distinguirse de él) | FALTA |
| 10 | **Carta a Murrieta** (variante) | s07 ¶1 | **Programa primero**; fal.ai si no alcanza (§3.7) | ≥ 2048 px, alfa | `E3:higgsfield/obj-19-carta-1852.png` | REHACER |
| 11 | **Elías sin banda** | s04 ¶3 → s15 (10 miniaturas) | **Programa primero** (recorte); fal.ai (edición) si no alcanza (§3.8) | Medallón 1024² con alfa | `E3:retratos/medallon-elias.png`, `E3:retratos/commons-Domingo_Elias.jpg` | REHACER |
| 12 | **Caras de los consolidados** | s06 ¶3 | **Programa**: medallones que ya existen, atenuados (§3.9) | — | — | EXISTE (se compone) |
| 13 | **Bono de Londres corregido** (hallazgo nuevo) | s07 ¶3, s08, s09, s14 ¶1 y ¶5 | **fal.ai (edición)**, o programa que tape la viñeta (§3.10) | 1349 × 795 o más, alfa | `CX:recortes/bono-londres.png` | REHACER |
| 14 | **El Atlántico de s08–s09** | s08 ¶1 – s09 ¶3 | **Programa**: el mapa que existe, atenuado; fal.ai (edición) solo si la rosa de los vientos compite (§3.11) | 3840 × 2160, opaco | `fondo-mapa-ruta-1825.jpg` | EXISTE (se adapta) |

Lo demás que V0b daba por faltante o por rehacer ya tiene con qué hacerse en R2 sin generar (informe de la junta, hojas de ley,
vale endosado, manos anónimas de s03): no entra en esta lista.

---

## 2. Cómo se genera en fal.ai (para todas las piezas)

**Modelo.** Las piezas que hoy dan las medidas del Ep. 3 (v5, v7) salieron de GPT Image 2.6 por Higgsfield. En el catálogo de fal.ai
está el mismo modelo: `openai/gpt-image-2.6/flare/text-to-image` (texto a imagen, admite fondo transparente) y su variante de más
detalle `openai/gpt-image-2.6/sunburst/text-to-image`. Usar el mismo modelo es la forma más corta de caer dentro del estilo medido.
Para las ediciones (Elías, bono, mapa): `blackforestlabs/flux-3.1/edit-image` (ediciones locales sin cambiar el resto) o la
edición de GPT Image 2.6 si fal.ai la ofrece. Para el alfa, si el modelo no lo da limpio: `fal-ai/birefnet/v2`. **Los parámetros
(tamaños admitidos, `background`, calidad) se confirman con el esquema del modelo antes de la prueba**; no los di por buenos.

**Hoja de prueba (antes de todo).** En `historia/laboratorio/`: la postal (3) y el libro abierto (6), cada uno junto a su pariente,
con estas medidas (auditoría §7):

| Control | Umbral | Dónde se mide |
|---|---|---|
| Detalle de trazo (varianza del laplaciano, mediana, sobre píxeles opacos) | **≥ 45** (los recortes del Ep. 1 dan 69) | a la resolución de uso |
| Lab b\* del 35 % más oscuro | **≥ 8** (sombras tabaco, no grises) | toda la pieza |
| Oscuros | marrón cálido `#413125`–`#544031`, nunca gris neutro `#483e38` | paleta extraída |
| Alfa | presente y limpio (sin halo claro en el borde) | piezas recortadas |
| Época | nada posterior a 1860 | a ojo, con la lista de anacronismos de cada prompt |

Si la prueba pasa, se escribe la fila de fal.ai en `docs/HERRAMIENTAS.md` («propuesta», con el enlace a la muestra) y se generan
las demás. Si no pasa, se cambia una variable por vez (modelo, o el bloque de estilo), nunca las dos.

**Bloque de estilo** (se pega al final de cada prompt; viene de la auditoría §7 y de la paleta del Ep. 3: fondo `#1c1b19`, papel
`#ede4d3`, ocre `#c2a878`; el rojo `#b3261e` **no** va en las imágenes: es del corrector y lo pone el motor):

```text
STYLE: mid-19th-century steel engraving / etching, printed on warm cream paper (#ede4d3). Every shadow and volume is built with
dense, clearly visible cross-hatching and parallel line hatching in crisp dark ink; strong darks next to clean lights. Hand-coloured
with thin flat washes of tobacco brown, raw sienna and pale ochre (#c2a878) only. Shadows are warm dark brown (#413125 to #544031),
never grey, never blue, never indigo. No red anywhere.
AVOID: smooth digital painting, airbrush, soft gradients, watercolor blooms, a uniform "sepia filter" look, photorealism, 3D
render, glossy highlights, modern objects. No text, no letters, no numbers, no signatures, no watermark, no frame.
```

Para objetos, además:

```text
OBJECT SHEET: one isolated object, centered, filling about 85% of the canvas, on a transparent background (or a plain flat
light-grey background for cutout), no cast shadow, no table, no hands.
```

**Después de generar:** medir (tabla de arriba), bajar a R2 con su manifiesto **en la misma sesión**, y registrar en `fuentes.md`
modelo, prompt completo, fecha y licencia de uso comercial del modelo (`[VERIFICAR]` hasta leer los términos de fal.ai para ese
modelo). El borde blanco de sticker se pone **por programa** con el mismo ancho que mida en `vale.png` (así todas las piezas nuevas
lo tienen igual).

---

## 3. Pieza por pieza: qué se hace y el prompt

### 3.1 Balanzas y pesas (n.º 1–2) · vector propio

- **Lugar:** s08 ¶1 (32,8 s, intensidad 4, el pico del acto piloto); vuelven en miniatura en el cierre del acto III y en s14 ¶5.
- **Qué pasa:** Dirección (V1) aceptó «balanzas en vector propio, sin generar», con la condición de Estructura: **se distinguen en
  silueta** (el plato del bono abajo), el par ocupa **≥ 60 % del ancho** y cada balanza **≥ 25 % del cuadro**.
- **Qué propongo (la regla, en números):**
  - Un solo modelo de balanza de platos de mercado, de hierro y latón, de mediados del XIX: pie con base escalonada, columna,
    fiel (aguja) arriba, cruz de 1000 u. de largo con el pivote en su centro, dos platos colgados de tres cadenas cada uno.
  - **Capas separadas** para que el motor las mueva: `pie+columna`, `cruz` (gira en su pivote), `plato-izq`, `plato-der` (cuelgan
    siempre en vertical del extremo de la cruz: su posición = extremo rotado, su ángulo = 0). El fiel va con la cruz.
  - Inclinación: 400 contra 1000 sobre el mismo modelo y el mismo cero. Si la cruz gira θ, el extremo baja `500 · sin θ`. Propongo
    θ = 0° en la balanza del vale (el vale y su pesa de 400, en equilibrio) y la del bono con el plato del bono **abajo** a θ = 12°
    (el extremo baja 104 u., ≈ 7 % del alto: se ve en silueta a 180 px). **Caso extremo calculado:** con θ = 12° el plato bajo no
    toca la base si la cadena mide ≤ 520 u. y la columna 900.
  - Las pesas: cilindros de latón apilados, **la misma pesa unitaria** en las dos (4 y 10 unidades de 100), para que la diferencia
    se cuente y no se estime por área. Si se dibujaran una pesa de 400 y otra de 1000 por volumen, la de 1000 se vería 2,5 veces
    más grande en volumen y solo 1,36 veces en alto: afirmaría otra cifra.
  - Tinta: trazo de 2 grosores (3 y 1,5 u.) con trama de líneas paralelas para las sombras, color `#413125` sobre el latón
    `#c2a878`; el grano de papel por filtro (`arte-generativo-svg`, `fPaper`), con alfa medio ≤ 3 %.
- **A quién afecta:** Animación (pivote y cadenas), Pantalla (rótulos `≈ 400` y `≈ 1 000`, `CÁLCULO NUESTRO`), Estructura.
- **Prioridad:** imagen. **No bloquea** la voz. **Bloquea V2** (es la única miniatura del acto piloto en boceto).
- **Cómo se comprueba:** silueta negra de las dos balanzas a 180 px: las formas tienen que ser distintas; detalle ≥ 45 en el PNG
  a 1920; s08 ¶1 ≥ 1,5 × la escala de la pila de s09 ¶1. **Observado** el pedido; el dibujo, sin hacer.

### 3.2 Postal del Támesis hacia 1853 (n.º 3) · fal.ai

- **Lugar:** nace en la franja de promesas de s01; asoma en el borde del corcho en s06 ¶6; **se vuelve mapa** en s07 ¶3; vuelve
  como eco en s14 ¶5.
- **Qué pasa:** `E2:fondos/city-tamesis-1822.jpg` es de 1822 (otra ciudad: Westminster ardió en 1834). El propio
  `CX:recortes/bono-londres.png` trae la torre del reloj terminada, que es de 1859 (n.º 13): no sirve de guía.
- **Qué propongo:** la **City vista desde la orilla sur** (Bankside), no Westminster: la cúpula de San Pablo no cambió entre 1710 y
  hoy, el Parlamento estaba en obra en 1853 y los bonos se negociaban en la City. **Antes de generar**, buscar un grabado de hacia
  1850 en Commons (dominio público): si existe uno con esta vista, **se usa el grabado real** y no se genera (verdad > adorno);
  `[VERIFICAR]`, sin buscar todavía. La postal se arma por programa: la vista + un marco de cartulina con borde de sticker y alfa,
  como las demás piezas del corcho.
- **Horizonte y anclaje (para casar con el mapa, §4):** horizonte a **42 % del alto**; la cúpula de San Pablo **centrada en x =
  55 %**, con la cruz a 16 % del alto. Ese punto (la cúpula) es el **pivote** del paso a mapa: se hace coincidir con el punto de
  Londres del mapa (3338, 294).
- **Prompt (3072 × 2048, 3:2, opaco):**

```text
A topographical print of the City of London seen across the River Thames from the south bank (Bankside), around 1853. The great
dome of St Paul's Cathedral rises above the riverside warehouses, wharves and church spires of the north bank, centred at 55% of
the image width, its cross at 16% from the top. To the right, in the middle distance, an iron bridge of three arches and, beyond
it, London Bridge with its five granite arches. On the water: Thames sailing barges with tan sails, lighters, rowing wherries and
one small paddle steamer with a thin plume of brown smoke drifting to the right. Low overcast sky with a few engraved clouds.
Viewpoint at the water's edge, slightly above the water; horizon line at 42% of the image height from the top; the river banks
recede to a vanishing point on the horizon at 82% of the width (toward London Bridge). Foreground water across the bottom 20%,
calm, with the left third of the foreground empty of boats.
Strictly nothing built after 1853: no Tower Bridge, no railway bridges across the river, no Cannon Street or Blackfriars railway
bridge, no stone embankment, no Houses of Parliament clock tower, no tall modern buildings.
[STYLE block]
```

- **A quién afecta:** Animación (el paso postal → mapa), Pantalla (rótulo de la postal, si lo hay), Estructura (la bisagra del
  espacio que se abre en el III).
- **Prioridad:** historia (es la bisagra de la progresión «el espacio se abre»). **No bloquea** la voz. **Sin ver** el pariente del
  Ep. 2 (no está bajado).

### 3.3 Barcos de guerra de 1857 (n.º 4–5) · fal.ai, condicional

- **Lugar:** s14 ¶2 («Y detrás tenían diplomáticos y barcos de guerra»; «Barcos de guerra» → las islas con barcos en el
  horizonte) y s14 ¶5 (eco: los barcos brillan).
- **Qué pasa:** la v3 pide «vela y vapor». Quiroz (p. 184) dice que había barcos británicos y franceses «prestos a intervenir»,
  **sin nombres ni aparejo**. Tal como está, «vapor» es una afirmación sin fuente.
- **Qué propongo:**
  1. **Verificar primero el aparejo** de los buques de la estación del Pacífico en 1857 `[VERIFICAR]`. Si eran de **solo vela**, una
     fragata de los años 1820 seguía en servicio en 1857 y **sirven las que ya existen** (`E2:recortes/barcos/fragata-guerra-britanica.png`,
     `CX:barcos/fragata-francesa-costado.png`): **no se genera**. Si había vapor, se generan las dos.
  2. **Banderas sin colores legibles** (lacias, recogidas): la enseña británica de escuadra cambió en 1864 y no sé cuál usaba la
     estación del Pacífico en 1857. La nacionalidad la dice la cartulina del motor (`BRITÁNICO`, `FRANCÉS`), no la bandera.
  3. Se distinguen de los mercantes de `fondo-chincha-plano.jpg` por **el casco con franja de portas** y, si hay vapor, **la
     chimenea y el humo**: a 100 px de alto el humo es lo único que se lee.
- **Casar con el fondo** (medido): horizonte del plano en **y ≈ 495 de 2160**. Los barcos «en el horizonte» van con la línea de
  flotación entre y 600 y 720, a **≈ 0,5 × (y − 495)** px de alto (90 a 110 px); misma vista que los barcos pintados: tres cuartos,
  desde arriba (≈ 20°), anclados, velas recogidas. Luz desde arriba a la izquierda (**observado**, a confirmar en el plano a 100 %).
  El humo va hacia el mismo lado en los dos.
- **Prompt británico (alfa, ≥ 2048 px de ancho):**

```text
A British naval steam-and-sail frigate of the 1850s riding at anchor, seen in three-quarter view from the bow, from slightly
above (about 20 degrees of elevation): full ship rig with all sails furled on the yards, a single funnel between the main and
mizzen masts with a thin plume of brown coal smoke drifting to the right, black hull with one pale band of gun ports, anchor
cable out at the bow, a slight reflection on calm water under the hull only. The ensign hangs limp and furled, its colours not
readable. No figures large enough to read.
[STYLE block] [OBJECT SHEET block]
```

- **Prompt francés (alfa, ≥ 2048 px):** el mismo texto con `A French naval steam-and-sail frigate of the 1850s`, el casco **negro
  con una franja de portas ocre pálido** y **la proa hacia la derecha** (para que el par no sea la misma silueta repetida). Si el
  modelo da dos cascos casi iguales, se rehace uno: dos barcos nunca salen de la misma base (auditoría §7·6).
- **A quién afecta:** Pantalla (las cartulinas), Animación (entrada en el horizonte), Escribano (el `[VERIFICAR]` del aparejo).
- **Prioridad:** **verdad** (anacronismo posible). **No bloquea** la voz: la voz dice «barcos de guerra», no «vapor». **Bloquea la
  generación** hasta la verificación (FLUJO §7, Imagen: «un anacronismo»).

### 3.4 Libro de cuentas abierto y cerrado (n.º 6–7) · fal.ai

- **Lugar:** s12 ¶1 (38,1 s, el párrafo más largo del acto IV: «Domingo Elías · 370 · 111 000»), s12 ¶2 (marcas `?` al margen),
  s12 ¶3 (cerrado, junto al recorte de 1853: la yuxtaposición del episodio).
- **Qué pasa:** V0b proponía probar antes `CX:recortes/libro-abierto.png`. **Medido:** 777 × 541 px; en un plano cercano que ocupe
  80 % del ancho habría que ampliarlo ×2,0 sobre 1920 y ×4,0 si se pide a 3840: el detalle no llega a 45. Y es un cuaderno de margen
  rojo, de escuela: en 1855 sería un libro mayor con columnas de importes.
- **Qué propongo:** generar el abierto **cenital y plano** (sin perspectiva), con la luz de la Mesa (arriba a la izquierda), para
  que el motor escriba el renglón de Elías **sobre una pauta horizontal**: si la página viniera en perspectiva, el texto del motor
  flotaría. Escritura ilegible y desvaída en casi todos los renglones, y **un renglón vacío** a media página derecha para el motor.
  Si el modelo llena ese renglón, el programa lo limpia con el color del papel medido a su lado.
- **Prompt abierto (≥ 3072 px de ancho, alfa):**

```text
A large leather-bound account ledger of the 1850s lying open, seen from directly above (flat top-down orthographic view, no
perspective), both pages fully visible. Each page is ruled with thin horizontal lines, perfectly straight, parallel and evenly
spaced, and with three narrow vertical money columns on the right edge of each page, ruled in faded brown ink. Most rows carry
faded, illegible copperplate handwriting in brown iron-gall ink, entries of different lengths; one row in the middle of the right
page (the 12th row from the top) is left completely blank. Worn page edges, a slight curve of the paper toward the spine, a few
small ink blots, a cloth bookmark ribbon. Lighting from the upper left.
[STYLE block] [OBJECT SHEET block]
```

- **Prompt cerrado (≥ 2048 px, alfa; con el abierto como referencia de material):**

```text
The same 1850s account ledger, closed, seen from directly above: worn brown leather cover with blind-tooled border lines, leather
corners, raised bands on the spine at the left edge, the page block visible as a thin band of stacked paper edges. Lighting from
the upper left. No title, no label, no lettering on the cover.
[STYLE block] [OBJECT SHEET block]
```

- **Respeto:** sin figuras, cuerpos ni cadenas en ninguna página (biblia, s12).
- **A quién afecta:** Pantalla (el renglón `DOMINGO ELÍAS · 370 · 111 000` y las `?`), Animación (plano cercano), Enseñar.
- **Prioridad:** historia (la yuxtaposición del episodio). **No bloquea** la voz. **Medido** el pariente; la pieza, sin hacer.

### 3.5 Borde del libro (n.º 8) · programa

Recorte de la esquina inferior derecha de la página derecha del n.º 6 (cuatro renglones, incluido el vacío), con alfa. El motor
encierra el renglón en rojo y lo deja **ilegible** en s01 ¶6 y s10 ¶4 (la escritura se revela en s12). Sale de la misma imagen que
el plano cercano: así el espectador puede reconocer el papel cuando vuelve. **No se genera nada aparte.**

### 3.6 Vale de manumisión (n.º 9) · fal.ai

- **Lugar:** s12 ¶2, junto al vale de consolidación.
- **Qué pasa:** el decreto de Huancayo distingue los billetes de la indemnización de los vales de la consolidación; el plano los pone
  lado a lado **para que se vea la diferencia**. Reusar `vale.png` afirmaría que son el mismo papel.
- **Qué propongo:** que la diferencia esté en la **silueta**, no en el texto: el vale de consolidación es apaisado (1207 × 867); el de
  manumisión, **vertical**, con otra orla y el escudo arriba, chico. Su aspecto real no lo conozco: `[VERIFICAR]` si hay facsímil;
  si lo hay, el prompt se ajusta a él. El texto (`MANUMISIÓN · 1855`, monto) lo escribe el motor con `RECREACIÓN`.
- **Prompt (vertical, ≥ 2048 px de alto, alfa):**

```text
A Peruvian government certificate of the mid-1850s, printed on thick cream paper, in portrait (vertical) format, about 2:3. An
engraved geometric guilloche border in two bands, a small oval with the 1825 coat of arms of Peru at the top centre (a vicuña, a
cinchona tree and a cornucopia spilling coins, under a laurel wreath), a counterfoil stub along the left edge with a perforated
or torn line, an embossed dry seal at the lower right, and blank ruled spaces where the amount and names would be written. The
whole document is clearly different from a landscape bond: tall, narrow, with a plain wide margin. Slightly worn corners, one
fold line across the middle.
[STYLE block] [OBJECT SHEET block]
```

- **Respeto:** sin figuras humanas, cadenas ni grilletes en la orla (biblia, s12: «sin figuras, cadenas ni cuerpos»).
- **A quién afecta:** Pantalla (rótulos), Escribano (`[VERIFICAR]` del aspecto). **Prioridad:** verdad. **No bloquea** la voz.

### 3.7 Carta a Murrieta (n.º 10) · programa primero

- **Lugar:** s07 ¶1. **Qué pasa:** las tres cartas (enero y junio de La Fuente, y la de Echenique a Murrieta) son la misma imagen
  (`obj-19-carta-1852.png`); junto a las de La Fuente, la imagen afirma que es la misma carta (tira V1). El sobre `sobre-pago.png` no
  sirve de salida: ya son los «dos sobres» de s07 ¶2.
- **Programa (intento 1):** la misma hoja, **apaisada y recortada a la mitad superior**, con el papel llevado a un crema más frío
  (ΔL\* ≈ +6 contra la de La Fuente, medido en Lab, sin salir de la paleta), el `CX:recortes/sello-lacre.png` encima y la cabecera
  `LIMA · 10 DE SEPTIEMBRE DE 1852 · A MURRIETA Y CÍA., LONDRES` por motor con `RECREACIÓN`. **Criterio de que alcanza:** a 360 px y
  en grises, la silueta de la carta a Murrieta (proporción y lacre) se distingue de las de La Fuente puestas al lado (relación de
  aspecto distinta en ≥ 30 %). La escritura será la misma letra: si el plano las pone a < 1,5 × de distancia, se nota.
- **fal.ai (si no alcanza):** una carta plegada en paquete (antes del sobre, la hoja se doblaba y se lacraba), que da otra silueta.

```text
A folded letter-packet of 1852: a single sheet of laid paper folded into a flat horizontal rectangle about 2:1, the outer face
bearing a short faded address in brown ink (illegible) and a dark red-brown broken wax seal, the fold edges slightly soft and
creased, one corner lifted showing a few illegible handwritten lines inside. Seen from directly above.
[STYLE block] [OBJECT SHEET block]
```

  (El lacre en rojo pardo es la única excepción de color de la lista: es el material del sello, no el rojo del corrector; si
  Pantalla lo pide, se desatura hacia el siena.)
- **A quién afecta:** Pantalla, Animación. **Prioridad:** verdad (la imagen afirma una sola carta). **No bloquea** la voz.

### 3.8 Elías sin banda (n.º 11) · programa primero

- **Lugar:** s04 ¶3, s04 ¶6, s10 ¶1–¶4, s11 ¶1, s12 ¶1, s12 ¶3, s14 ¶3 (10 miniaturas de la tira con banda).
- **Qué pasa:** con la banda roja y blanca se lee como presidente junto a Echenique, en los años en que fue preso y ministro.
- **Programa (medido):** la banda empieza en **y ≈ 555** (franja blanca) y la roja en **y = 567** sobre el lienzo de 1024. Un disco
  con **centro (490, 320) y radio 230** termina en y = 550: queda cabeza y cuello, sin banda, con 5 px de margen. El disco nuevo mide
  **460 px**: alcanza para cualquier plano donde la foto se vea a ≤ 460 px en 1920 (las fotos del corcho y el acta). El disco de papel
  del medallón se repone por programa con el mismo filete que los demás medallones. **No se reescala ×2** para un plano más grande:
  baja el detalle por debajo de 45; si un plano pide la cara a más de 460 px, se pasa a fal.ai.
- **fal.ai (si un plano lo pide), edición sobre `medallon-elias.png`, con `commons-Domingo_Elias.jpg` de referencia de identidad:**

```text
Edit this engraved portrait medallion. Remove the red-and-white presidential sash completely and replace it with the continuation
of the same dark brown frock coat and lapel, matching its cross-hatching, folds and light from the left. Keep the face, hair,
moustache, collar, bow tie, paper disc and the engraving technique exactly as they are. No sash, no ribbon, no medal, no insignia.
```

- **Gestos v7 de Elías** (`CX:expresiones/v7/elias/`): seis de ocho llevan banda (`recursos_v5.md`). La tira no los usa; si V3 los
  pide, la misma regla: recorte que deje la banda fuera, y edición solo si el recorte come el gesto. **Sin ver** cuáles dos están
  limpios.
- **A quién afecta:** Pantalla, Animación (acto IV). **Prioridad:** verdad (afirma más que la fuente). **No bloquea** la voz.
  **Bloquea la V3 del acto IV** (decisión de V1).

### 3.9 Caras de los consolidados (n.º 12) · programa

- **Lugar:** s06 ¶3 (*los consolidados* a pantalla completa). Enseñar (V1, eslabón 4): sin caras, la palabra se lee como un nombre de
  la ley.
- **Qué propongo:** nada nuevo. Los medallones ya fichados (La Fuente, Torrico, Tristán; si Pantalla quiere más, Echenique, Coz, Saco
  y Rivas) entran **atenuados a los 3 s**, alrededor de la palabra, **a la misma escala** entre sí: un medallón más grande afirmaría
  un consolidado más culpable que los demás. Sin rótulo nuevo. Las siluetas de Coz y Rivas: la auditoría decía que eran casi la
  misma figura; las v5 (`medallon-silueta-coz-erguido.png`, `-rivas-erguido.png`) **sin ver**: si en el mismo cuadro se leen
  iguales a 360 px, se deja una sola.
- **A quién afecta:** Pantalla (tope de 6 piezas visibles: con la palabra, caben 5 medallones), Enseñar. **Prioridad:** historia.
  **No bloquea.**

### 3.10 Bono de Londres corregido (n.º 13) · hallazgo nuevo

- **Lugar:** todas las apariciones del bono: s07 ¶3, s08 ¶1–¶2, s09 ¶2–¶3, s14 ¶1 y ¶5.
- **Qué pasa (observado a 480 px):** `CX:recortes/bono-londres.png` lleva en la cabecera el **escudo real británico** (león y
  unicornio con corona) y una vista de Westminster **con la torre del reloj terminada** (1859). Es un bono **del Perú** emitido en
  Londres hacia 1849–1853: el escudo británico afirma que es deuda inglesa, y la torre, que estamos después de 1859. El bono está en
  el centro del acto piloto (el «otro papel» del canje): es la pieza que más se mira de las dos.
- **Qué propongo:** edición en fal.ai que cambie solo la cabecera; el resto del bono (orla, cupones, sello dorado) se queda.
  Alternativa por programa: tapar la viñeta central con el óvalo del escudo peruano recortado de `vale.png` y las dos vistas con una
  franja de orla. El aspecto real de los bonos peruanos de 1849 `[VERIFICAR]`.

```text
Edit this engraved bond certificate. Replace the British royal coat of arms in the top centre with the 1825 coat of arms of Peru
(a shield with a vicuña, a cinchona tree and a cornucopia spilling coins, under a laurel wreath), engraved in the same line style.
Replace the clock tower and Houses of Parliament vignette at the top left with a plain engraved guilloche rosette. Keep the St
Paul's dome vignette at the top right, the borders, the coupon row, the gold seal and the engraving technique exactly as they are.
No text, no lettering.
```

- **A quién afecta:** Pantalla, Escribano (`[VERIFICAR]`). **Prioridad:** **verdad**. **No bloquea** la voz. Pide decisión de
  Dirección antes de V2, porque el bono está en todos los cuadros del acto piloto. **Observado** (miniatura a 480 px).

### 3.11 El Atlántico de s08–s09 (n.º 14) · programa

- **Lugar:** s08 ¶1 a s09 ¶3 (decisión de V1: «s08 y s09 sobre el mapa del Atlántico»).
- **Qué pasa:** el mapa existe y ya tiene la ruta punteada. Encima tienen que leerse las balanzas (≥ 60 % del ancho), la pila (≤ 14 %)
  y los fajos. La rosa de los vientos queda justo detrás del par de balanzas y compite con su silueta.
- **Qué propongo (programa):** el mismo `fondo-mapa-ruta-1825.jpg`, con un velo de papel `#ede4d3` al 55 % en s08–s09 (en s07 ¶2–¶3 al
  0 %): el paso de s07 a s08 es **solo un cambio de velo**, sin corte ni barrido. La ruta que recorre el motor (el vale entra por Lima,
  el bono sale por Londres) **se mide sobre la ruta pintada** (coordenadas de los puntos del trazado, sacadas del propio JPG) para que
  el trazo del motor vaya encima del punteado y no al lado; una sola función de la ruta para el trazo y para los objetos que viajan
  (`arte-vectorial`, «Una sola función por línea calculada»). La cartela vacía de abajo a la izquierda sirve para `CÁLCULO NUESTRO`.
  **Contraste a comprobar:** la tinta del dibujo sobre el mapa velado; el ocre del arco del canje (`#c2a878`) sobre el papel velado
  casi no contrasta (el ocre nunca es letra sobre papel, Pantalla): el arco necesita su borde de tinta.
- **fal.ai (solo si la rosa compite con las balanzas aun velada):** edición que quite la rosa y deje el agua con sus líneas de rumbo.

```text
Edit this engraved antique sea chart. Remove the compass rose in the middle of the ocean and continue the surrounding paper texture,
the faint rhumb lines and the horizontal sea hatching through that area, seamlessly. Keep the dotted route, the coastlines, the
cartouche, the colours and everything else exactly as they are.
```

- **Una advertencia de verdad (sin resolver, no es de esta silla decidirla):** la ruta pintada va por el cabo de Hornos. Es la ruta
  del guano; Quiroz no dice por dónde viajó Mendiburu en 1853 (en esos años el correo iba también por Panamá). Si la imagen hace
  viajar a Mendiburu por la ruta, afirma un camino sin fuente; si viajan el vale y el bono, es la ruta del dinero y vale.
  `[VERIFICAR]` para Escribano.
- **A quién afecta:** Animación, Pantalla, Estructura. **Prioridad:** historia. **No bloquea.** **Medido** el mapa a 1200 px.

---

## 4. Uniones que piden cuidado (lección del prólogo)

La regla: alinear horizonte, bordes y punto de fuga entre imágenes vecinas; cortar por donde más se parecen; desenfoque de
movimiento suave en los cuadros intermedios; y donde no se puede alinear, corte seco o un movimiento que tape la unión.

| N.º | Unión | Qué casa con qué | Cómo |
|---|---|---|---|
| U1 | s06 ¶6 → s07 ¶1: corcho → postal | Un objeto clavado, no un fondo | Sin problema de horizonte: la postal es una pieza más del corcho. La cámara empuja hacia ella; nada se barre |
| U2 | s07 ¶3: **postal → mapa** | Una vista en perspectiva y una carta plana: **no se pueden alinear** por horizonte | **No se barre.** Se anclan por un punto: la cúpula de San Pablo de la postal (55 % · ≈ 20 %) cae sobre el punto de Londres del mapa (3338, 294 de 3840 × 2160; en 1920 × 1080, ≈ 1669, 147). La cámara se aleja con ese punto quieto; la postal se encoge a ≤ 3 % y se funde en 12 cuadros. El horizonte de la postal (42 %) queda fuera de juego porque el pivote está fijo. Ojo: 147 queda 7 px por encima de la banda y = 140: el mapa entero se baja 40 px en ese plano, o se acepta como esquina |
| U3 | s07 ¶2: recorrido Lima → Londres | Una sola imagen (3840 px) | Sin costura: es un paneo dentro del mismo mapa, con zoom ≤ 2× para no pasar de la resolución nativa |
| U4 | s07 ¶3 → s08 ¶1 → s09 ¶3 | El mismo mapa | Solo cambia el velo (0 % → 55 %). Ninguna imagen nueva entra como fondo |
| U5 | s09 ¶3 → s10 ¶1: mapa → corcho | Espacios distintos | **Corte seco** (la vuelta a Lima tiene que sentirse: Estructura) |
| U6 | s14 ¶1 → s14 ¶2: Mesa → islas con barcos | Cenital contra vista elevada | **Corte seco.** Dentro del plano de las islas, los barcos nuevos se componen con el horizonte medido (y ≈ 495) y la regla de escala de §3.3; si al moverse la cámara un barco «resbala» contra el mar, es que su línea de flotación no está en la fórmula |
| U7 | s12 ¶1: Mesa ↔ libro | Dos cenitales | Libro cenital y luz desde arriba a la izquierda, como la Mesa; la sombra de contacto la pone el motor hacia abajo a la derecha |

---

## 5. Checklist (§13 de `CLAUDE.md` y `NIVEL_EP1.md`, en lo que toca imagen y se comprueba sin video)

| Punto | Estado |
|---|---|
| Imágenes con licencia clara | Las nuevas, con la licencia del modelo de fal.ai `[VERIFICAR]` en `fuentes.md`; la postal, mejor un grabado de dominio público si existe |
| Nada posterior a 1860 | **Falla hoy en una pieza en uso:** el bono (torre del reloj, 1859, y escudo británico), n.º 13. Las nuevas llevan su lista de anacronismos en el prompt |
| Caras inventadas de personas reales | Ninguna: Elías se recorta o se edita sobre su retrato; Mendiburu sigue con `RETRATO DE HACIA 1879` (no se rejuvenece) |
| Estilo dentro de las medidas del Ep. 1 | Sin medir: lo mide la hoja de prueba de §2 |
| Una secuencia visual propia del tema | Las balanzas del canje y el lavado sobre el Atlántico (acto III) |
| Pieza usada que no está en R2 | Ninguna en esta lista: todo lo nuevo se sube con su manifiesto en la sesión que lo genera |

---

## 6. Resumen de prioridades

| Prioridad | Notas | ¿Bloquea? |
|---|---|---|
| Verdad | Bono con escudo británico y torre de 1859 (n.º 13) · barcos «de vapor» sin fuente (n.º 4–5) · Elías con banda (n.º 11) · tres cartas en una (n.º 10) · vale de manumisión igual al de consolidación (n.º 9) · ruta del viaje de Mendiburu (n.º 14, para Escribano) | La voz, no. La generación de los barcos, sí (hasta verificar). El acto IV (V3), sí por Elías |
| Historia | Postal (bisagra del acto III) · libro de cuentas (la yuxtaposición) · caras de los consolidados | No |
| Imagen | Balanzas en vector (pico del acto piloto) · el Atlántico velado | V2, sí (balanzas) |
| Herramienta | fal.ai no está en `HERRAMIENTAS.md`: hoja de prueba en el laboratorio antes de generar para el episodio | Bloquea la primera generación, no la voz |
