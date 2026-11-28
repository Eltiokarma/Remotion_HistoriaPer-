# Inventario de imágenes · episodios 1 a 4 de *Historia de la corrupción en el Perú*

28 de noviembre de 2026. Sale de las secciones **Imagen** de los cuatro guiones:

- Ep. 1: `videos/005-la-plata-y-el-mercurio/guion.md`;
- Ep. 2: `videos/002-saqueo-patriota/guion-v2.md`;
- Ep. 3: `videos/003-la-deuda-defraudada/guion-v2.md`;
- Ep. 4: `videos/004-el-lavado/guion.md`.

Se cruzó con la galería del 0·3 (`videos/003-la-deuda-defraudada/galeria.md`), con sus `fuentes.md` y con los prompts que ya se usaron (`videos/003-la-deuda-defraudada/diseno/prompts-chatgpt-*.md`). El lote para generar está en [`generar-ep1-a-ep4.json`](generar-ep1-a-ep4.json) y tiene las mismas 74 imágenes que la tabla de abajo, con los mismos prompts.

Las escenas se citan como `episodio.escena`: `1.4` es la ESC 4 del Ep. 1.

Los cuatro guiones siguen pendientes de aprobación de Gerson. Si un guion cambia, cambia este inventario.

## Resumen

**Cuántas imágenes de cada clase**

| Clase | Qué es | Cuántas |
|---|---|---|
| (a) | Ya existen en la galería del 0·3 y se reutilizan | Casi toda la galería: unas 40 de sus 43 imágenes (solo queda fuera la composición de referencia `plano-completo-chincha.png`), más los 4 medallones (Elías, Echenique, Torrico y Novoa) y las láminas VectorCraft de las escenas 1 a 3 del 0·3 |
| (b) | Se dibujan en código (Remotion o SVG) | Unas 30 piezas: 20 ya en el catálogo y 10 nuevas (lista en §3) |
| (c) | De época y de dominio público | 25 fuentes. Ya bajadas, 7: los dos grabados de Q y los retratos de Castilla, Mendiburu, Elías, Echenique y Torrico, en `imagenes/retratos/`. Por buscar, 18: 15 retratos, la lámina de Guamán Poma, el plano de Lima y el Real Felipe. Además, las costas de Natural Earth |
| (d) | Hay que generarlas con Higgsfield | **74** |

**Las 74 imágenes (d), por tipo**

| Tipo | Cuántas |
|---|---|
| Objeto | 32 |
| Papel | 12 |
| Fondo | 2 |
| Silueta (6 en medallón, 5 de cuerpo entero) | 11 |
| Medallón redibujado desde un retrato de dominio público | 17 |

No hace falta ninguna textura nueva: se usan `textura-papel-grabado.png` y las de `public/compartido/texturas/`.

**Por prioridad**

| Prioridad | Qué significa | Total | Se pueden generar ya |
|---|---|---|---|
| 1 | Imprescindible para el animatic | 39 | 32 (los otros 7 son medallones que esperan su retrato) |
| 2 | Imprescindible para el final; el animatic usa un sustituto | 26 | 18 |
| 3 | Deseable | 9 | 9 |

**Créditos**

GPT Image 2.6 en Higgsfield, PNG, 2K y calidad alta: 2 créditos por imagen. Lo cotizó Higgsfield el 28 de noviembre de 2026.

| Tramo | Imágenes | Créditos |
|---|---|---|
| Prueba de estilo (§0) | 3 | 6 |
| Prioridad 1 que se puede generar ya | 32 | 64 |
| Todo lo que se puede generar ya (prioridades 1 a 3) | 59 | 118 |
| Las 74, cuando lleguen los retratos | 74 | 148 |
| Margen de repeticiones (una de cada dos se repite una vez) | +37 | +74 |
| **Techo estimado** | | **≈ 230 de los ~1000 disponibles** |

El techo deja unos 770 créditos para los episodios siguientes.

**Lo que bloquea**

1. **Higgsfield todavía no está probado en el canal.** No figura en `docs/HERRAMIENTAS.md`, y toda la galería se hizo con ChatGPT. Antes del lote va una prueba de estilo (§0) en `historia/laboratorio/`, nunca dentro de un episodio.
2. **Quince retratos de dominio público por buscar.** Bloquean 15 medallones:
   - Ep. 1: Ulloa, Jorge Juan, Castelldosrius, Amat, Areche y Pezuela;
   - Ep. 2: San Martín, Monteagudo, Bolívar, Sucre, García del Río, Paroissien, Riva-Agüero, La Fuente y Gamarra.

   La Fuente sale también en el Ep. 3. Cada retrato se baja, se anota con su licencia en `fuentes.md` y solo entonces se redibuja. Si no hay retrato, va la silueta que indica la tabla. Ulloa es el más urgente: es el medallón que sostiene el Ep. 1.
3. **Guamán Poma, f. 495** (Ep. 1, ESC 4): falta verificar las condiciones de la reproducción digital de la Biblioteca Real de Copenhague. Ya está marcado [VERIFICAR] en `005…/fuentes.md`.
4. **Gerson tiene que aprobar las figuras delicadas antes de generarlas**, como se hizo con los trabajadores del 0·3 (`prompts-chatgpt-v2.md`, n.º 5):
   - `obj-40-silueta-tupac-amaru-ii.png`. Su ropa además está [VERIFICAR];
   - `obj-41-siluetas-indigenas-de-pie.png`.
5. **[DEFINIR] la bandera británica** del barco de guerra (Ep. 2, ESC 6). Su rojo choca con la regla del rojo. Propuesta: dibujarla en Remotion, desaturada, y no pedírsela al modelo.
6. **Para publicar, no para generar:**
   - las condiciones de uso de Higgsfield y OpenAI para el contenido generado [VERIFICAR], igual que la galería de ChatGPT;
   - la licencia del retrato de Mendiburu fuera de EE. UU. [VERIFICAR];
   - la etiqueta de EE. UU. del retrato de Elías [VERIFICAR].

## 0. Cómo generar

- **Modelo y parámetros:**
  - `gpt_image_2_6`, `output_format: png`, `resolution: 2k`, `quality: high`;
  - `background: transparent` para objetos, papeles, siluetas y medallones; `opaque` para los dos fondos;
  - la relación de aspecto de cada imagen está en la tabla.
- **Referencias de estilo.** Cada prompt empieza pidiendo que las imágenes adjuntas se usen solo por su técnica, como en los lotes de ChatGPT. En el JSON, el campo `referencias` dice qué subir como `image_references`:
  - las figuras `reclamante-a-ofrece-folio.png` y `trabajador-2b-levanta-saco.png` para los objetos;
  - `obj-09-folio-sencillo.png` y `obj-04-vale.png` para los papeles;
  - `fondo-limpio-chincha.png` y `fondo-archivo.png` para los fondos;
  - `medallon-echenique.png` para el formato de los medallones;
  - `medallon-novoa.png` para las siluetas.

  `fuente-<persona>.jpg` es el retrato de Commons que todavía no se ha bajado.
- **Orden.** Algunas imágenes se generan con otra ya hecha:
  - el estribo (`obj-39`), después del fondo de la mina, y con él adjunto;
  - el caudillo (`obj-57`), con el oficial (`obj-56`) adjunto;
  - el dorso del vale (`obj-21`), con `obj-04-vale.png` adjunto;
  - los medallones: primero Castilla, que se revisa contra su óleo; si queda bien, sirve de referencia de formato para los demás, junto con el de Echenique.
- **Prueba de estilo, antes del lote** (6 créditos). En `historia/laboratorio/`, se generan:
  - `obj-21-vale-reverso.png`: un papel junto a su anverso;
  - `obj-27-moneda-plata.png`: un objeto junto a `obj-12`;
  - `medallon-castilla.png`: un medallón junto al de Echenique.

  Se comparan lado a lado con la galería: grosor de línea, grano, paleta, transparencia real y que no salgan letras. Si no casan, se ajusta el bloque de estilo antes de gastar el resto. Al terminar, la prueba se registra en `docs/HERRAMIENTAS.md` y en el roadmap.
- **Reglas que ya traen los prompts:**
  - nada de texto legible: Remotion escribe nombres, cifras y fechas;
  - nada de escudos ni banderas;
  - nada de rojo vivo: lacres y cintas en marrón u ocre, porque el rojo es del corrector y de la culpa;
  - ninguna cara de persona real inventada: los medallones solo se redibujan desde un retrato de dominio público, y sin retrato va una silueta;
  - las personas indígenas y las personas esclavizadas nunca aparecen como mercancía, con precio encima, encadenadas ni en un gesto de sufrimiento teatral. La manumisión del Ep. 4 se cuenta con listas y montos (código), no con figuras.
- **Al recibirlas:**
  - guardarlas en la galería única, `public/videos/003-la-deuda-defraudada/imagenes/chatgpt/` (fuera de git). La carpeta conserva su nombre aunque estas vengan de Higgsfield;
  - los medallones van en `imagenes/retratos/`;
  - registrar fecha, herramienta, modelo y prompt de cada lote en el `fuentes.md` del episodio que la usa primero, y nombrar el archivo en los demás;
  - correr `python3 galeria.py`.
- **Numeración.** La galería llega a `obj-16`. Los números `obj-17` (informe de la junta) y `obj-18` (hoja de ley) ya estaban reservados en `prompts-chatgpt-s04.md` y se conservan. Lo nuevo va de `obj-19` a `obj-65`, ordenado por prioridad. Los medallones siguen la convención `medallon-<persona>.png`.

## 1. Lo que piden los guiones, escena por escena

`(a)` reutiliza; `(b)` código; `(c)` época y dominio público; `(d)` Higgsfield (el archivo está en la tabla de §4). La gramática de la serie no se repite en cada episodio, porque es código en los cuatro:

- pruebas de imprenta (`PruebasDeImprenta`);
- índice (`IndiceSerie`);
- fichas a máquina (`Ficha`, `MaquinaDeEscribir`);
- pizarra y tiza (`Pizarra`, `Tiza`, `CapasTiza`);
- tarjetas de cita (`Tarjeta`);
- trazos y sellos del corrector (`TrazoRojo`, `Sello`);
- rótulos, tiras de cartón y la palabra del episodio;
- la tarjeta `PRÓXIMO`.

### Ep. 1 · La plata y el mercurio

| Lo que pide el guion | Escenas | Clase | Recurso |
|---|---|---|---|
| Mapa de Sudamérica a Huancavelica, ruta de Quito a Chile, Pisco, Tinta y Cuzco, Atlántico y Londres | 1.0, 1.1, 1.3, 1.5, 1.7, 1.10 | (b) | `Mapa` con Natural Earth, dominio público, sin fronteras de la época |
| Medallón de Ulloa | 1.0, 1.1, 1.6, 1.7 | (c) → (d) | retrato por buscar → `medallon-ulloa.png` |
| Medallones de Jorge Juan, Castelldosrius, Amat, Areche y Pezuela | 1.1, 1.3, 1.6, 1.7, 1.10 | (c) → (d) | retratos por buscar; sin retrato, silueta |
| Siluetas de Vega, los veedores y Alasta | 1.0, 1.6 | (d) | `medallon-silueta-colonial-civil.png` |
| Siluetas de Mesía, Holgado y el juez de residencia | 1.4, 1.6, 1.8 | (d) | `medallon-silueta-colonial-toga.png` |
| Silueta de Aguirre | 1.6 | (d) | `medallon-silueta-clerigo-colonial.png` |
| Túpac Amaru II, de pie, sin rostro | 1.7 | (d) | `obj-40-silueta-tupac-amaru-ii.png` (con la aprobación de Gerson) |
| Gota de mercurio | 1.0, 1.2, 1.10 | (b) | `GotaMercurio` |
| Barra de plata | 1.0, 1.3, 1.9 | (d) | `obj-29-barra-plata.png` |
| Escritorio de Ulloa y mesa de Ulloa | 1.0, 1.6 | (a) | `fondo-mesa-expediente.png` |
| Tres libros de cuentas que llegan y quedan vacíos | 1.0 | (d) + (b) | `obj-36-libro-cuentas-cerrado.png` ×3; el contorno vacío se dibuja en código |
| Columna de monedas y pila mínima | 1.0, 1.9 | (d) | `obj-28-columna-monedas.png` (la pila mínima es la misma, recortada) |
| Llave roja `MÁS DE 150 VECES`, sello `ACUSADO` | 1.0 | (b) | `TrazoRojo`, `Sello` |
| Líneas de tiempo | 1.1–1.3, 1.6–1.8, 1.10 | (b) | `LineaDeTiempo` |
| Arco de meridiano en tiza | 1.1 | (b) | trazo sobre el mapa |
| Dos sobres: el segundo, lacrado, se separa | 1.1 | (a) + (d) | `obj-06-sobre-pago.png` y `obj-42-pliego-lacrado.png` (sustituto: `obj-06` dos veces) |
| Barco en el Atlántico; papeles que caen al agua | 1.1 | (a) | `obj01-07-barco.png` y `obj-09-folio-sencillo.png`; deseable `obj-62-navio-siglo-xviii.png`, porque el barco de la galería es de 1850 |
| El manuscrito de 1749 con una línea legible | 1.1, 1.7 | (d) + (b) | `obj-25-cuaderno-manuscrito-abierto.png`; la línea la escribe `Pluma`; deseable `obj-58-manuscrito-cerrado.png` |
| Corona y sillón del virrey | 1.1, 1.2, 1.3, 1.7, 1.10 | (d) | `obj-48-corona.png`, `obj-33-sillon-virrey.png` |
| Siluetas de los grupos de poder locales y de los particulares | 1.1, 1.5 | (d) | `obj-55-siluetas-grupo-colonial.png` (sustituto: comprador e intermediario de la galería, oscurecidos) |
| Entrada de *corruptela* del *Diccionario de autoridades* | 1.1 | (b) | tipografía propia; el texto de 1729 es de dominio público |
| Mostrador de remate y llave de caja real | 1.2 | (d) | `obj-34-mostrador-remate.png`, `obj-35-llave-caja-real.png`; deseable `obj-50-cofre-caudales.png` |
| Flecha de monedas a Europa y cañones | 1.2 | (b) + (d) | flecha en `Mapa`, `obj-27-moneda-plata.png`; deseable `obj-63-canones.png` |
| Tres barcos franceses en Pisco | 1.3 | (a) | `obj01-07-barco.png` ×3 a escala de mapa; deseable `obj-62` |
| Silueta del palacio (el «burdel») | 1.3 | (b) | silueta en código. No se genera el palacio real |
| Pirámide del botín y su paso a columnas | 1.2–1.5, 1.9, 1.10 | (b) | pieza nueva del catálogo |
| Doble cuenta: dos libros abiertos con columnas de marcas; el libro del rey con casillas vacías; el libro de deudas de los mineros | 1.4, 1.5 | (b) | `LibroContable` |
| Mula y fardos del reparto | 1.4, 1.5 | (d) | `obj-37-mula.png`, `obj-38-fardos-tela.png` |
| Corte de la galería de la mina, estribos, lámpara y desmonte | 1.4, 1.5 | (d) | `fondo-mina-corte.png`, `obj-39-estribo-roca.png`; `obj-45-candil-mina.png` y `obj-44-desmonte.png` en prioridad 2 |
| Las personas indígenas, siluetas dignas de pie | 1.4 | (d) | `obj-41-siluetas-indigenas-de-pie.png` (con la aprobación de Gerson) |
| Lámina de Guamán Poma, f. 495 | 1.4, 1.7 | (c) | ver §2 |
| Juez con balanza; un sobre pasa por debajo de la mesa | 1.4, 1.8 | (d) + (a) | `obj-31-balanza.png`, `obj-47-mesa-juez-frontal.png` (prioridad 2) y `obj-06-sobre-pago.png` |
| Las tres casillas del círculo `PAGAR → RECUPERAR → COMPRAR AL JUEZ` | 1.4 | (b) | rótulos y flechas |
| Camino del mercurio: la línea líquida que se parte | 1.5 | (b) | la secuencia propia del episodio, en código |
| Almacén real de azogue | 1.5 | (a) | `obj01-08-estado.png` chico (sustituto); deseable `obj-64-almacen-azogue.png` |
| Horno y plata piña | 1.5 | (d) | `obj-46-horno-fundicion.png` (prioridad 2), `obj-30-plata-pina.png` |
| Barra del quinto real en la pizarra | 1.5 | (b) | tiza |
| Reja de los veedores y de Alasta | 1.6 | (d) | `obj-32-reja.png` |
| Expedientes: el proceso, `RESIDENCIA DE ULLOA`, la apelación, la fila de sellos | 1.6, 1.7, 1.8 | (a) | `obj-07-carpeta-cerrada.png`, `obj-07-carpeta-abierta.png`, `obj-09-folio-sencillo.png` |
| Sellos verdes, `ABSUELTO`, `REPRENDIDO` | 1.6, 1.8 | (b) | `Sello` |
| Sobre cerrado de los 10 000 pesos | 1.6 | (a) | `obj-06-sobre-pago.png` |
| Pila de 121 piezas de la residencia de Amat | 1.8 | (d) | `obj-26-legajo-atado.png`, apilado en código |
| Cuadros 1.1 y 1.2, los recipientes, las diez monedas y la cuadrícula ×10 000 | 1.9 | (b) + (d) | barras en código; `obj-27-moneda-plata.png` ×10 |
| Pagaré que viaja a la república | 1.10 | (a) | `obj-15-recibo-novoa.png` (tira angosta, sin el nombre de Novoa) |
| El oficial colonial que se vuelve caudillo | 1.10 | (d) | `obj-56-silueta-oficial-colonial.png`, `obj-57-silueta-caudillo.png` |
| *Noticias secretas de América*, Londres, 1826 | 1.10 | (b) | `PortadaLibro` |

### Ep. 2 · Saqueo patriota

| Lo que pide el guion | Escenas | Clase | Recurso |
|---|---|---|---|
| Mesa de un despacho londinense, de noche | 2.0 | (a) | `fondo-mesa-expediente.png` oscurecida en Remotion. No se genera otro escritorio |
| El contrato de 1822 y la pila `AFUERA` | 2.0, 2.1, 2.5, 2.9 | (d) | `obj-22-contrato-emprestito.png` |
| Una libra y cinco pesos en una balanza nivelada | 2.0 | (d) | `obj-31-balanza.png`, `obj-27-moneda-plata.png`, `obj-43-moneda-oro-libra.png` (sustituto: la de plata virada a oro) |
| Silueta del procurador general | 2.0 | (d) | `medallon-silueta-civil-1830.png` |
| El periódico de 1823 y la cita en otro papel | 2.0 | (a) | `obj-11-pagina-periodico.png`, `obj-09-folio-sencillo.png` |
| Fila de cien monedas, de las que 25 se apartan | 2.0, 2.5 | (d) + (b) | `obj-27` ×100, en cascada en código |
| Sello `IMPAGO · 1826` | 2.0, 2.5 | (b) | `Sello` en rojo apagado |
| La mesa de las dos deudas, `ADENTRO` y `AFUERA` | 2.1, 2.3, 2.5, 2.8, 2.9 | (a) | `fondo-mesa-expediente.png` |
| El legajo del crédito público colonial | 2.1 | (d) | `obj-26-legajo-atado.png` |
| Cuatro reclamos que caen sobre la pila | 2.1 | (a) | `obj-03-folio-reclamo-pestana-roja.png`, `obj-09-folio-sencillo.png` |
| Mapa de Lima de la época, en papel | 2.2 | (c) o (b) | plano de Lima de dominio público [VERIFICAR] (§2); si no aparece, un esquema propio en código |
| Medallones de San Martín, Monteagudo, Bolívar, Sucre, García del Río, Paroissien, Riva-Agüero, La Fuente y Gamarra | 2.2–2.4, 2.6, 2.7 | (c) → (d) | retratos por buscar |
| Medallón de Echenique | 2.2 | (a) | `medallon-echenique.png` |
| Medallón de Castilla | 2.6, 2.7, 2.9 | (d) | `medallon-castilla.png` (el retrato ya está bajado) |
| Casas marcadas con lacre, haciendas, fichas de oficiales | 2.2 | (b) | `Sello` y fichas sobre el mapa |
| Letrero `SE VENDE` | 2.2 | (d) | `obj-61-letrero-se-vende.png` (deseable) |
| El folleto *Lima justificada*, 1822 | 2.2 | (d) | `obj-23-folleto-cerrado.png`; el título lo compone Remotion |
| La carta del cónsul Tudor | 2.3 | (a) | `obj-13-carta-elias.png`. En el Ep. 2 Elías no aparece; si Gerson quiere un papel por dueño en toda la serie, se usa `obj-19` |
| Siluetas de Tudor, Kinder, Robertson, Witt, Pickett y Clay | 2.3–2.8 | (d) | `medallon-silueta-civil-1830.png`; `medallon-silueta-civil-1830-chistera.png` para que dos no se repitan en el mismo plano |
| La fortaleza del Callao | 2.3 | (b) | silueta trazada en código desde un grabado o plano de dominio público [VERIFICAR] (§2). No se genera el edificio real |
| Cáliz y candelero; la caja del ejército | 2.3 | (d) | `obj-49-caliz-candelero.png`, `obj-50-cofre-caudales.png` |
| Los préstamos forzosos como recibos; el fajo de billetes | 2.3 | (a) + (d) | `obj-15-recibo-novoa.png` ×n, `obj-51-fajo-billetes.png` |
| Las hojas `DEUDA PÚBLICA` que tapan el saqueo | 2.3 | (a) + (b) | `obj-09-folio-sencillo.png` + `Sello` |
| La ruta Londres–Lima y el barco de los enviados | 2.4, 2.5, 2.9 | (b) + (a) | `Mapa`, `obj01-07-barco.png` |
| La carta de los enviados | 2.4 | (a) | `obj-09-folio-sencillo.png` |
| La pizarra del bono, `PRECIO: __ DE CADA 100` | 2.4, 2.5 | (b) | tiza |
| Barco del dinero detenido; los tres montones de Londres | 2.5 | (a) | `obj01-07-barco.png`, `obj-12-monedas.png` ×3 |
| La línea de precios de la bolsa que cae | 2.5 | (b) | gráfico |
| *Noticias secretas*, 1826 | 2.5 | (b) | `PortadaLibro`, la misma del Ep. 1 |
| Peso y dólar del mismo tamaño | 2.6 | (d) | `obj-27-moneda-plata.png` ×2 |
| El Callao de noche, desde el mar | 2.6 | (d) | `fondo-callao-noche.png` (sustituto: `obj01-06-mar.png` oscurecido) |
| Barco de guerra con bandera británica | 2.6 | (d) + (b) | `obj-52-fragata-guerra.png` (sustituto: `obj01-07-barco`); la bandera en código [DEFINIR] |
| Las barras que suben a la luz de faroles; el bote | 2.6 | (d) | `obj-29-barra-plata.png`, `obj-53-bote-remos.png`, `obj-59-farol.png` (deseable) |
| El diario de Witt | 2.6, 2.8 | (d) | `obj-25-cuaderno-manuscrito-abierto.png` |
| La ficha `PLATA PIÑA` del Ep. 1 y el mapa chico del sur | 2.6 | (b) + (d) | ficha y mapa en código; `obj-30-plata-pina.png` si se quiere el objeto |
| La ley de pena de muerte, subrayada y archivada | 2.6 | (d) | `obj-18-hoja-ley.png`; deseable `obj-65-cajon-escritorio.png` |
| Las islas, con el mar azul | 2.7, 2.9 | (a) | `obj01-06-mar.png`, `obj01-06-islas.png` |
| La cita del huano en un papel de la época | 2.7 | (a) | `obj-09-folio-sencillo.png` |
| Frasco, fichas N y P; hueso y sangre seca | 2.7 | (d) + (b) | `obj-54-frasco-laboratorio.png`; deseable `obj-60-hueso-harina-sangre.png`; las fichas en código |
| El contrato de 1840 y el de Murrieta de 1849 | 2.7, 2.9 | (d) | `obj-22-contrato-emprestito.png` |
| El esquema del consignatario y los adelantos; las barras de la cuarta y la quinta parte | 2.8 | (b) + (a) | tiza y barras; `obj-09` como papeles viejos |
| El decreto de 1842, tachado | 2.9 | (d) | `obj-18-hoja-ley.png` |
| La pila `AFUERA` en dos capas de bonos | 2.9 | (a) | `obj-10-bono-deuda-externa.png` |
| El libro mayor `CASO / CASTIGO`, las barras del A.7 y la caja del A.3 | 2.9 | (b) | pizarra y gráfico |
| El sello `ARREGLADO · 1849` | 2.9 | (b) | `Sello` en ocre |
| *La Zamacueca Política*, n.º 44 (opcional, en los adelantos) | 2.8 | (c) | `grabado-1859-zamacueca-politica-44.png`, ya bajado |

### Ep. 3 · La deuda defraudada

Lo que el guion marca «como está» es el animatic aprobado del 0·3: las láminas VectorCraft de `diseno/recursos-escena01` a `03` y la galería. No se genera nada para eso.

| Lo que pide el guion | Escenas | Clase | Recurso |
|---|---|---|---|
| Pruebas de imprenta, la pila de 5 a 24 millones | 3.0, 3.5 | (a) | `obj-05-pila-vales.png` |
| Islas, mar, aves y mapa | 3.0, 3.1 | (a) | `obj01-06-*` y la lámina 1A |
| Extracción, llenado y embarque (1B) | 3.1 | (a) | trabajadores de la galería, `obj-01` y `obj-02`, y la lámina 1B |
| El diagrama 1C y la carpeta `ARREGLADA · 1849` | 3.1 | (a) + (b) | lámina 1C, `obj-07-carpeta-cerrada.png`, `Sello` |
| Los papeles 2A a 2F: el reclamo, la ley, el vale, la compra y el circuito | 3.1, 3.2 | (a) | láminas de `recursos-escena02`, `obj-03`, `obj-04`, `obj-08`, `obj-12`, `obj01-08-estado`, y los personajes reclamante, comprador, intermediario y funcionario |
| Ficha de Castilla | 3.1 | (d) | `medallon-castilla.png` |
| Medallón de Echenique y tarjeta del Ep. 2 | 3.1 | (a) + (b) | `medallon-echenique.png` |
| La pizarra de la definición y de los tres apellidos | 3.2 | (b) | tiza |
| El expediente de Novoa (3A a 3F) | 3.3 | (a) | `medallon-novoa.png`, `obj-13`, `obj-14`, `obj-15`, `obj-16`, láminas de `recursos-escena03` |
| Los otros dos lomos desenfocados | 3.3 | (a) | `obj-07-carpeta-cerrada.png` ×2 |
| Medallón de La Fuente | 3.4 | (c) → (d) | retrato por buscar; sin retrato, `medallon-silueta-militar-1850.png` |
| Medallón de Mendiburu | 3.4, 3.7 | (d) | `medallon-mendiburu.png` (el retrato ya está bajado) |
| Las dos cartas de La Fuente | 3.4 | (d) | `obj-20-carta-la-fuente.png` ×2 |
| Los vales de Carrión y Albertini que se dan vuelta | 3.4 | (a) + (d) | `obj-04-vale.png` y `obj-21-vale-reverso.png` |
| Los coroneles Rivas, Coz y Saco | 3.4 | (d) | `medallon-silueta-militar-1850.png` ×3 |
| Pío Tristán | 3.4 | (d) | `medallon-silueta-civil-1830.png` |
| «Gratitud de los gallinazos», dos veces | 3.4, 3.5 | (c) | `grabado-1855-gratitud-de-los-gallinazos.png`, ya bajado |
| La mesa cenital | 3.3–3.6 | (a) | `fondo-mesa-expediente.png` |
| La carpeta de Novoa en su estante | 3.5 | (a) | `fondo-archivo.png`, `obj-07-carpeta-cerrada.png` |
| Los expedientes que se apilan antes de junio y de octubre | 3.5 | (d) | `obj-26-legajo-atado.png` |
| Las franjas del 16 % y del 30 %; los montones con nombre | 3.5 | (b) | código, sobre `obj-05` |
| La *Vindicación* de Echenique, que se abre | 3.6 | (d) | `obj-23-folleto-cerrado.png`, `obj-24-folleto-abierto.png` |
| Las figuras chicas de los reclamantes que quedan fuera | 3.6 | (a) | `reclamante-a-ofrece-folio.png` y `reclamante-recibe-vale.png`, oscurecidos a silueta en Remotion |
| El engranaje, el aceite y la grava; la barra de 65 | 3.6 | (b) | `Engranaje` en tiza; barra |
| La tarjeta del Prólogo y las fichas de la tesis y del libro | 3.7 | (b) | `Ficha`, `Tarjeta` |
| El vale que viaja a Londres; la ruta de Mendiburu | 3.7 | (a) + (b) | `obj-04-vale.png`, `Mapa` |
| La carta de Echenique a Murrieta | 3.7 | (d) | `obj-19-carta-echenique-murrieta.png` |
| Los dos sobres, uno con un vale asomando | 3.7 | (a) | `obj-06-sobre-pago.png` ×2 y `obj-04-vale.png` |

### Ep. 4 · El lavado

| Lo que pide el guion | Escenas | Clase | Recurso |
|---|---|---|---|
| La pila de 24 vales con su marca roja | 4.0, 4.5 | (a) + (b) | `obj-05-pila-vales.png` y `TrazoRojo` |
| El sello `LEY DEL 11 DE MARZO DE 1857` | 4.0 | (b) | `Sello` |
| Los medallones de Elías, Echenique y Torrico | 4.0–4.6 | (a) | `medallon-elias.png`, `medallon-echenique.png`, `medallon-torrico.png` |
| Los medallones de Mendiburu y de Castilla | 4.1, 4.2, 4.4–4.6 | (d) | `medallon-mendiburu.png`, `medallon-castilla.png` |
| El vale de Elías, `111 000 PESOS` | 4.0 | (a) | `obj-04-vale.png` |
| La carta de Echenique a Murrieta, con la nota al margen | 4.1, 4.7 | (d) + (b) | `obj-19-carta-echenique-murrieta.png`, con margen ancho; la nota la escribe `Pluma` |
| Las tiras de cartón, las fichas y las etiquetas sin medallón (Hegan, Iturregui, Huet, Sulivan, Gibbs, Cotes) | todo | (b) | código |
| El mapa del plano 4.3a: rutas, la ✕ roja, el saco de guano | 4.1, 4.2 | (b) + (a) | el mapa ya existe en el animatic del laboratorio 17; `obj-02-saco-guano-cerrado.png` |
| El vale y el bono en el Atlántico; el canje | 4.1, 4.2 | (a) | `obj-04-vale.png`, `obj-10-bono-deuda-externa.png` |
| La ruta Tacna–Arica | 4.2 | (b) | trazo en el mapa |
| Los contratos con Uribarren y con Montané | 4.2 | (d) | `obj-22-contrato-emprestito.png` ×2 |
| Las barras de 40 % y casi 100 %, el arco de 2,5 veces, el 6 % y el 4,5 % | 4.2 | (b) | código (animatic A8) |
| El cordel, la línea `FIRMA DEL CONTRATO`, la mancha roja | 4.2 | (b) | código |
| La carpeta `INVESTIGACIÓN` | 4.2 | (a) | `obj-07-carpeta-cerrada.png` |
| Elías en sus dos papeles: su carta y *El Comercio* | 4.3, 4.4 | (a) | `obj-13-carta-elias.png`, `obj-11-pagina-periodico.png` |
| Las carpetas de los herederos de Bolívar, de Montemar y de Aparicio | 4.3, 4.4 | (a) | `obj-07-carpeta-cerrada.png` ×3 |
| Los papeles bajo Elías y el contrato del carguío | 4.3 | (a) + (d) | `obj-09-folio-sencillo.png`, `obj-22-contrato-emprestito.png` |
| El diferencial de los bonos y la pizarra de la percepción | 4.3 | (b) | gráfico y tiza |
| El mapa de la guerra civil y la línea de tiempo de la serie | 4.4, 4.6, 4.7 | (b) | `Mapa`, `LineaDeTiempo` |
| El Manifiesto de Elías de 1855 | 4.4 | (d) | `obj-23-folleto-cerrado.png` |
| El decreto de Huancayo; las leyes de 1856 y de 1857 | 4.4, 4.5 | (d) | `obj-18-hoja-ley.png`, con tres etiquetas |
| El libro de cuentas de la manumisión | 4.4 | (b) | `LibroContable` con los renglones del guion. Solo listas y montos: ninguna figura de persona |
| El informe de la junta | 4.5, 4.7 | (d) | `obj-17-informe-junta.png` |
| Los cuatro huecos entre las carpetas del estante | 4.5 | (a) | `fondo-archivo.png`, que ya tiene cuatro huecos en la balda del medio |
| El vale endosado que pasa de mano en mano | 4.5 | (d) | `obj-21-vale-reverso.png` |
| Las islas con barcos en el horizonte | 4.5 | (a) | `obj01-06-mar.png` + `obj01-06-islas.png` + `obj01-07-barco.png` ×2–3 a escala, como ya decidió `prompts-chatgpt-v2.md`, n.º 2 |
| La nota de Ugarte en el margen | 4.5 | (b) | `Pluma` |
| *La Zamacueca Política*, n.º 44, a media pantalla | 4.6 | (c) | `grabado-1859-zamacueca-politica-44.png`, ya bajado |
| La pizarra con la cita de la p. 43 | 4.6 | (b) | tiza |
| El diario de Witt, 1871 | 4.6, 4.7 | (a) o (d) | el guion pide `obj-09-folio-sencillo.png`; se recomienda `obj-25-cuaderno-manuscrito-abierto.png`, el mismo diario del Ep. 2 |
| Las barras del cuadro A.3 | 4.7 | (b) | gráfico |
| El tablero de los papeles | 4.7 | (a) + (c) | `obj-17`, `obj-13`, `obj-11`, `obj-19`, `obj-25` y los dos grabados |
| La lista de suscriptores de Dreyfus | 4.7 | (b) | renglones en código sobre `obj-09-folio-sencillo.png` |

## 2. De época y de dominio público (c)

Ninguna se descarga sin anotar en el `fuentes.md` del episodio el archivo, el autor, la fecha y la licencia que declara la fuente. Las caras que salen de aquí se redibujan como medallón (§4); no se generan desde cero.

| Imagen | Episodio | Dónde | Licencia | Estado |
|---|---|---|---|---|
| «Gratitud de los gallinazos», Cándido, *Adefesios*, 1855 | 3, 4 | Q, fig. 3; BNP | Dominio público por antigüedad | Ya bajado, a 620 × 404 (media pantalla) |
| *La Zamacueca Política*, n.º 44, 1859 | 2 (opcional), 4 | Q, fig. 4; BNP | Dominio público por antigüedad | Ya bajado, a 621 × 397 |
| Retratos de Elías, Echenique, Torrico, Castilla y Mendiburu | 2, 3, 4 | Wikimedia Commons (`003…/fuentes.md`, «Retratos de época») | Dominio público según Commons; Mendiburu solo en EE. UU. [VERIFICAR] y Elías sin la etiqueta de EE. UU. [VERIFICAR] | Ya bajados en `imagenes/retratos/` |
| Guamán Poma, *Nueva corónica y buen gobierno*, f. 495 | 1 | Biblioteca Real de Copenhague, GKS 2232 4º, edición digital (Q, p. 77, n. 42) | La obra, de hacia 1615, es de dominio público por antigüedad; la reproducción, [VERIFICAR] | Por bajar |
| Antonio de Ulloa | 1 | Commons o Museo Naval de Madrid [VERIFICAR] | [VERIFICAR] | Por buscar; urgente |
| Jorge Juan, Castelldosrius, Areche y Pezuela | 1 | Commons [VERIFICAR] | [VERIFICAR] | Por buscar; si no hay, silueta |
| Manuel de Amat y Junyent: óleo de Cristóbal Aguilar, 1769 (Nazarenas, Lima) u otro retrato | 1 | Otra reproducción que no sea la foto de Giannoni del libro [VERIFICAR] | La pintura es de dominio público; la reproducción, [VERIFICAR] | Por buscar |
| San Martín, Monteagudo, Bolívar (hecho en vida), Sucre, García del Río, Paroissien, Riva-Agüero, Gutiérrez de la Fuente y Gamarra | 2, 3 | Commons [VERIFICAR] (`002…/fuentes.md`, «Retratos (por buscar)») | [VERIFICAR] | Por buscar |
| Plano de Lima hacia 1821 | 2 | Un plano de época con licencia clara [VERIFICAR] | [VERIFICAR] | Por buscar; si no, esquema en código |
| La fortaleza del Real Felipe | 2 | Un grabado o plano de dominio público para trazar su silueta [VERIFICAR] | [VERIFICAR] | Por buscar |
| Costas | 1–4 | Natural Earth, mediante world-atlas 2.0.2 | Dominio público | En uso |
| Entrada de *corruptela*, 1729 | 1 | Transcrita de Q, p. 76, n. 39 | Texto de dominio público, en tipografía propia | Se compone en código |

Sin retrato, la silueta: Vega, Alasta, los veedores, Mesía, Holgado, Aguirre, Túpac Amaru II, Tudor, Kinder, Robertson, Witt, Pickett, Clay, el procurador general, los coroneles Rivas, Coz y Saco, Pío Tristán y Novoa (ya hecha). Hegan, Iturregui, Huet, Sulivan, Cotes, González y Casós van con etiqueta y sin cara, como dice el guion del Ep. 4; si Gerson pide una cara para Hegan [DEFINIR], se usa la silueta civil.

## 3. Lo que se dibuja en código (b)

Ya existen en el catálogo (`src/components/`):

- `Mapa`, `LineaDeTiempo`, `GotaMercurio`, `LibroContable`, `Engranaje`, `Sello`, `PortadaLibro` y `Pluma`;
- `Pizarra`, `Tiza` y `CapasTiza`;
- `Ficha`, `MaquinaDeEscribir`, `Tarjeta` y `TrazoRojo`;
- `IndiceSerie` y `PruebasDeImprenta`;
- `Barra`, `BarraUnidades` y `GraficoNiveles`.

Piezas nuevas para el catálogo:

- la pirámide del botín, que se vuelve columnas (Ep. 1);
- el camino del mercurio, la línea líquida que se parte (Ep. 1);
- los recipientes del gasto y del PBI (Ep. 1);
- la mesa de las dos deudas, una disposición sobre `fondo-mesa-expediente.png` (Ep. 2);
- el pizarrón de la bolsa (Ep. 2);
- la silueta del palacio y la del Real Felipe (Ep. 1 y 2);
- el gráfico del diferencial de Vizcarra (Ep. 4);
- las barras de los cuadros 1.1, 1.2, A.3 y A.7 (Ep. 1, 2, 4);
- la bandera desaturada del barco de guerra [DEFINIR] (Ep. 2);
- y, con filtros sobre imágenes de la galería: los reclamantes en silueta (Ep. 3), el escritorio de noche (Ep. 2) y el mar de noche como sustituto del Callao.

## 4. Lo que se genera con Higgsfield (d)

Ordenado por prioridad y episodio. La columna «Uso» dice para qué sirve, qué sustituto tiene en el animatic y a cuántas escenas sirve la misma imagen.

| Prior. | id | Archivo | Episodio | Escenas | Tipo | Aspecto | Fondo | Uso |
|---|---|---|---|---|---|---|---|---|
| 1 | `f-mina` | `fondo-mina-corte.png` | Ep. 1 | 1.4, 1.5 | fondo | 16:9 | opaque | El corte de la mina (1·4) y los estribos que se roban (1·5). El estribo va aparte, obj-39. |
| 1 | `m-amat` | `medallon-amat.png` | Ep. 1 | 1.6, 1.8 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** reproducción con licencia clara del óleo de Cristóbal Aguilar (1769) u otro retrato; la foto del libro (Giannoni) no se usa [VERIFICAR].  |
| 1 | `m-sil-colonial` | `medallon-silueta-colonial-civil.png` | Ep. 1 | 1.0, 1.6 | silueta | 1:1 | transparent | Vega, los veedores Campuzano, Afino y Gordillo, y el fiador Alasta (con su ficha). |
| 1 | `m-sil-toga` | `medallon-silueta-colonial-toga.png` | Ep. 1 | 1.4, 1.6, 1.8 | silueta | 1:1 | transparent | El oidor Mesía, el fiscal Holgado y el juez de residencia, que no tiene cara. |
| 1 | `m-ulloa` | `medallon-ulloa.png` | Ep. 1 | 1.0, 1.1, 1.6, 1.7 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público por descargar y anotar en fuentes.md [VERIFICAR]. El medallón del episodio: recibe el sello ACUSADO. |
| 1 | `p-cuaderno-abierto` | `obj-25-cuaderno-manuscrito-abierto.png` | Ep. 1 · Ep. 2 · Ep. 4 | 1.1, 1.7, 2.6, 2.8, 4.6, 4.7 | papel | 3:2 | transparent | El «Discurso y reflexiones políticas» de 1749 y su copia de Areche (Ep. 1), y el diario de Heinrich Witt (Ep. 2 y Ep. 4). Remotion escribe la línea legible. |
| 1 | `p-legajo` | `obj-26-legajo-atado.png` | Ep. 1 · Ep. 2 · Ep. 3 | 1.8, 2.1, 2.3, 3.5 | papel | 3:2 | transparent | Se apila en código: las 121 piezas de la residencia de Amat (1·8), el legajo del crédito público colonial y la pila ADENTRO (2·1, 2·3), los expedientes que se apilan antes de junio y octubre de 1852 (3·5). |
| 1 | `o-moneda-plata` | `obj-27-moneda-plata.png` | Ep. 1 · Ep. 2 | 1.0, 1.9, 2.0, 2.5, 2.6 | objeto | 1:1 | transparent | Peso de ocho reales y dólar: fila de diez y fila de cien monedas, balanza, montones de Londres, peso = dólar. obj-12 sirve solo para grupos. |
| 1 | `o-columna-monedas` | `obj-28-columna-monedas.png` | Ep. 1 | 1.0, 1.9 | objeto | 9:16 | transparent | Más de 30 000 pesos al año frente a ~200: se revela de abajo arriba; la pila mínima es la misma imagen recortada. |
| 1 | `o-barra-plata` | `obj-29-barra-plata.png` | Ep. 1 · Ep. 2 | 1.0, 1.3, 1.9, 2.6 | objeto | 3:2 | transparent | La barra de plata sellada: insumo del mercurio, los cien millones de Castelldosrius, la plata del PBI, las barras que suben al barco. |
| 1 | `o-plata-pina` | `obj-30-plata-pina.png` | Ep. 1 · Ep. 2 | 1.5, 2.6 | objeto | 1:1 | transparent | Plata piña, sin sellar ni quintar (Ep. 1·5); vuelve como ficha en el Ep. 2·6. |
| 1 | `o-balanza` | `obj-31-balanza.png` | Ep. 1 · Ep. 2 | 1.4, 1.8, 2.0 | objeto | 4:3 | transparent | La balanza del juez de residencia (Ep. 1·4 y 1·8) y la de la libra contra cinco pesos (Ep. 2·0). Lo que va en los platillos se pone en Remotion. |
| 1 | `o-reja` | `obj-32-reja.png` | Ep. 1 | 1.6 | objeto | 4:3 | transparent | Cae sobre los veedores, sube con Mesía y se cierra sobre Alasta. |
| 1 | `o-sillon` | `obj-33-sillon-virrey.png` | Ep. 1 | 1.1, 1.2, 1.3, 1.7, 1.10 | objeto | 2:3 | transparent | El sillón del virrey: piso de arriba de la pirámide, sube al mostrador, se queda vacío, recupera su color. |
| 1 | `o-mostrador` | `obj-34-mostrador-remate.png` | Ep. 1 | 1.2 | objeto | 3:2 | transparent | El mostrador del remate de cargos: llave, fichas, sillón. |
| 1 | `o-llave` | `obj-35-llave-caja-real.png` | Ep. 1 | 1.2 | objeto | 1:1 | transparent | La llave de caja real con su precio (Remotion escribe el precio en la etiqueta). |
| 1 | `o-libro-cuentas` | `obj-36-libro-cuentas-cerrado.png` | Ep. 1 | 1.0 | objeto | 3:2 | transparent | Los tres libros de cuentas que Vega no entrega (TESORERÍA, GREMIO DE MINEROS, AZOGUE): la misma imagen tres veces con su rótulo en el lomo. |
| 1 | `o-mula` | `obj-37-mula.png` | Ep. 1 | 1.4 | objeto | 3:2 | transparent | El reparto, venta forzada de mercancías y mulas. |
| 1 | `o-fardos` | `obj-38-fardos-tela.png` | Ep. 1 | 1.4, 1.5 | objeto | 3:2 | transparent | Los fardos del reparto que se inflan, y los que deja el barco del contrabando. |
| 1 | `o-estribo` | `obj-39-estribo-roca.png` | Ep. 1 | 1.4, 1.5 | objeto | 2:3 | transparent | El estribo que se daña (1·4) y se adelgaza (1·5). Se genera después del fondo de la mina y con él adjunto. |
| 1 | `s-tupac-amaru` | `obj-40-silueta-tupac-amaru-ii.png` | Ep. 1 | 1.7 | silueta | 2:3 | transparent | Túpac Amaru II: no hay retrato hecho en vida verificado; silueta de pie, sin rostro, y nunca la ejecución. |
| 1 | `s-indigenas` | `obj-41-siluetas-indigenas-de-pie.png` | Ep. 1 | 1.4 | silueta | 21:9 | transparent | Las personas indígenas de la ESC 4: siluetas dignas, de pie. Nunca con precio encima. |
| 1 | `m-bolivar` | `medallon-bolivar.png` | Ep. 2 | 2.3 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato hecho en vida, de dominio público [VERIFICAR].  |
| 1 | `m-castilla` | `medallon-castilla.png` | Ep. 2 · Ep. 3 · Ep. 4 | 2.6, 2.7, 2.9, 3.1, 4.4, 4.5 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | Retrato ya descargado (imagenes/retratos/). Prompt ya planeado en prompts-chatgpt-s04.md, nunca generado. |
| 1 | `m-la-fuente` | `medallon-la-fuente.png` | Ep. 2 · Ep. 3 | 2.4, 2.6, 3.4 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR]; si no hay, medallon-silueta-militar-1850. Sirve a dos episodios: Ep. 2 (Riva-Agüero, Arequipa) y Ep. 3 (las cartas). |
| 1 | `m-monteagudo` | `medallon-monteagudo.png` | Ep. 2 | 2.2 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de época de dominio público [VERIFICAR].  |
| 1 | `m-riva-aguero` | `medallon-riva-aguero.png` | Ep. 2 | 2.4 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR].  |
| 1 | `m-san-martin` | `medallon-san-martin.png` | Ep. 2 | 2.2 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de época de dominio público [VERIFICAR licencia en Commons].  |
| 1 | `m-sil-civil-1830` | `medallon-silueta-civil-1830.png` | Ep. 2 · Ep. 3 · Ep. 4 | 2.0, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 3.4, 4.2 | silueta | 1:1 | transparent | Kinder, Robertson, Tudor, Witt, Pickett, Clay y el procurador general (Ep. 2); Pío Tristán (Ep. 3); Hegan si se pide cara (Ep. 4) [DEFINIR]. |
| 1 | `p-hoja-ley` | `obj-18-hoja-ley.png` | Ep. 2 · Ep. 4 | 2.6, 2.9, 4.4, 4.5 | papel | 3:4 | transparent | Una sola hoja para cinco normas con etiqueta distinta: ley con pena de muerte (Ep. 2·6), decreto de 1842 (2·9), decreto de Huancayo (4·4), leyes de 1856 y 1857 (4·5). Nombre reservado en prompts-chatgpt-s04.md. |
| 1 | `p-contrato` | `obj-22-contrato-emprestito.png` | Ep. 2 · Ep. 4 | 2.0, 2.1, 2.5, 2.7, 2.9, 4.2, 4.3 | papel | 3:4 | transparent | Contratos: préstamo de Londres 1822 (gancho y pila AFUERA), Quirós, Allier & Co. 1840, Murrieta 1849, Uribarren y Montané 1853, carguío del guano de Elías. |
| 1 | `p-folleto-cerrado` | `obj-23-folleto-cerrado.png` | Ep. 2 · Ep. 3 · Ep. 4 | 2.2, 3.6, 4.4 | papel | 3:4 | transparent | «Lima justificada…» (1822), la Vindicación de Echenique (Nueva York, 1855) y el Manifiesto de Elías (1855). Remotion compone el título real. |
| 1 | `m-mendiburu` | `medallon-mendiburu.png` | Ep. 3 · Ep. 4 | 3.4, 3.7, 4.1, 4.2, 4.5, 4.6 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | Retrato ya descargado. En la foto tiene ~74 años; en 1852–1853, ~47: va con «RETRATO DE HACIA 1879». Licencia fuera de EE. UU. [VERIFICAR]. |
| 1 | `m-sil-militar-1850` | `medallon-silueta-militar-1850.png` | Ep. 3 | 3.4 | silueta | 1:1 | transparent | Los coroneles Rivas, Coz y Saco (la misma silueta tres veces, con su nombre); La Fuente si no hay retrato. |
| 1 | `p-carta-echenique` | `obj-19-carta-echenique-murrieta.png` | Ep. 3 · Ep. 4 | 3.7, 4.1, 4.7 | papel | 3:4 | transparent | Carta de Echenique a los Murrieta (10 de septiembre de 1852). Remotion escribe en el margen la nota «no resa [sic] esto en las memorias». Un papel por dueño: no se reutiliza la carta de Elías. |
| 1 | `p-carta-la-fuente` | `obj-20-carta-la-fuente.png` | Ep. 3 | 3.4 | papel | 3:4 | transparent | Las dos cartas de La Fuente a Mendiburu (7 de enero y 3 de junio de 1852): la misma imagen dos veces, corrida. Remotion escribe la transcripción. |
| 1 | `p-vale-reverso` | `obj-21-vale-reverso.png` | Ep. 3 · Ep. 4 | 3.4, 4.5 | papel | 3:2 | transparent | Dorso del vale: los vales de Carrión y Albertini que se dan vuelta y dicen LA FUENTE (Ep. 3), y el vale endosado que pasa de mano en mano «como un billete» (Ep. 4). |
| 1 | `p-folleto-abierto` | `obj-24-folleto-abierto.png` | Ep. 3 | 3.6 | papel | 3:2 | transparent | La Vindicación que se abre: Remotion escribe «MILES DE FAMILIAS» en la franja vacía. |
| 1 | `p-informe-junta` | `obj-17-informe-junta.png` | Ep. 4 | 4.0, 4.5, 4.7 | papel | 3:4 | transparent | Junta de Examen Fiscal de 1855; vuelve en el tablero final. Nombre reservado en prompts-chatgpt-s04.md. |
| 2 | `m-areche` | `medallon-areche.png` | Ep. 1 | 1.7 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR]; si no hay, silueta colonial toga.  |
| 2 | `m-castelldosrius` | `medallon-castelldosrius.png` | Ep. 1 | 1.3, 1.8 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR]; si no hay, silueta colonial civil.  |
| 2 | `m-jorge-juan` | `medallon-jorge-juan.png` | Ep. 1 | 1.1 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR]; si no hay, silueta colonial civil.  |
| 2 | `m-pezuela` | `medallon-pezuela.png` | Ep. 1 | 1.8, 1.10 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR].  |
| 2 | `m-sil-clerigo` | `medallon-silueta-clerigo-colonial.png` | Ep. 1 | 1.6 | silueta | 1:1 | transparent | El clérigo Aguirre. Sustituto: la silueta colonial civil. |
| 2 | `p-pliego-lacrado` | `obj-42-pliego-lacrado.png` | Ep. 1 | 1.1 | papel | 3:2 | transparent | Las «instrucciones separadas» de 1735 que se separan del primer sobre. Sustituto: obj-06-sobre-pago. |
| 2 | `o-desmonte` | `obj-44-desmonte.png` | Ep. 1 | 1.5 | objeto | 3:2 | transparent | El hueco que se rellena con desmonte. Sustituto: mancha en código. |
| 2 | `o-candil` | `obj-45-candil-mina.png` | Ep. 1 | 1.4 | objeto | 1:1 | transparent | La lámpara que se apaga con «mataban a muchos indios». Sustituto: luz en código. |
| 2 | `o-horno` | `obj-46-horno-fundicion.png` | Ep. 1 | 1.5 | objeto | 1:1 | transparent | Donde la plata desviada se vuelve piña. Sustituto: ícono en código. |
| 2 | `o-mesa-juez` | `obj-47-mesa-juez-frontal.png` | Ep. 1 | 1.4, 1.8 | objeto | 3:2 | transparent | La mesa del juicio de residencia: la balanza arriba, el sobre que pasa por debajo. Sustituto: la balanza sola sobre la mesa del expediente. |
| 2 | `o-corona` | `obj-48-corona.png` | Ep. 1 | 1.1 | objeto | 1:1 | transparent | El rey, lejos, en Madrid. |
| 2 | `o-cofre` | `obj-50-cofre-caudales.png` | Ep. 1 · Ep. 2 | 1.2, 2.3 | objeto | 4:3 | transparent | La caja del ejército (Ep. 2·3) y, si se quiere, la caja real (Ep. 1·2). |
| 2 | `s-criollos` | `obj-55-siluetas-grupo-colonial.png` | Ep. 1 | 1.1, 1.5 | silueta | 21:9 | transparent | GRUPOS DE PODER LOCALES (1·1) y PARTICULARES (1·5). Sustituto: comprador e intermediario de la galería oscurecidos. |
| 2 | `s-oficial-colonial` | `obj-56-silueta-oficial-colonial.png` | Ep. 1 | 1.10 | silueta | 2:3 | transparent | El oficial colonial que se vuelve caudillo. |
| 2 | `s-caudillo` | `obj-57-silueta-caudillo.png` | Ep. 1 | 1.10 | silueta | 2:3 | transparent | El caudillo republicano: el mismo uniforme y otra banda. Se genera con obj-56 adjunto. |
| 2 | `f-callao` | `fondo-callao-noche.png` | Ep. 2 | 2.6 | fondo | 16:9 | opaque | El Callao de noche (es un lugar, no la pizarra). Sustituto para el animatic: obj01-06-mar oscurecido en Remotion. |
| 2 | `m-gamarra` | `medallon-gamarra.png` | Ep. 2 | 2.3, 2.7 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR].  |
| 2 | `m-garcia-del-rio` | `medallon-garcia-del-rio.png` | Ep. 2 | 2.4 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR]; si no hay, silueta civil 1830.  |
| 2 | `m-paroissien` | `medallon-paroissien.png` | Ep. 2 | 2.4 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR]; si no hay, silueta civil 1830.  |
| 2 | `m-sucre` | `medallon-sucre.png` | Ep. 2 | 2.3 | medallón redibujado desde un retrato de dominio público | 1:1 | transparent | **bloqueado:** retrato de dominio público [VERIFICAR].  |
| 2 | `o-moneda-oro` | `obj-43-moneda-oro-libra.png` | Ep. 2 | 2.0 | objeto | 1:1 | transparent | La libra esterlina frente a cinco pesos en la balanza. Sustituto: la moneda de plata virada a oro. |
| 2 | `o-caliz` | `obj-49-caliz-candelero.png` | Ep. 2 | 2.3 | objeto | 3:2 | transparent | La plata de las iglesias que pasa a la caja del ejército. Se recortan por separado. |
| 2 | `o-fajo` | `obj-51-fajo-billetes.png` | Ep. 2 | 2.3 | objeto | 3:2 | transparent | El fajo de billetes que se decolora en la pila ADENTRO. |
| 2 | `o-fragata` | `obj-52-fragata-guerra.png` | Ep. 2 | 2.6 | objeto | 3:2 | transparent | El barco de guerra británico del Callao; la bandera, apagada, se pone en Remotion [DEFINIR: su rojo choca con la regla del rojo]. Sustituto: obj01-07-barco. |
| 2 | `o-bote` | `obj-53-bote-remos.png` | Ep. 2 | 2.6 | objeto | 3:2 | transparent | La plata que sube de noche a un bote y del bote al barco. |
| 2 | `o-frasco` | `obj-54-frasco-laboratorio.png` | Ep. 2 | 2.7 | objeto | 2:3 | transparent | Los experimentos de los años treinta: nitrógeno y fósforo. |
| 3 | `p-manuscrito-cerrado` | `obj-58-manuscrito-cerrado.png` | Ep. 1 | 1.7 | papel | 3:4 | transparent | La copia de Areche con su rótulo. Sustituto: el cuaderno abierto. |
| 3 | `o-navio` | `obj-62-navio-siglo-xviii.png` | Ep. 1 | 1.1, 1.3 | objeto | 3:2 | transparent | Los barcos de 1707 y 1744. Sustituto: obj01-07-barco, que es de 1850 [VERIFICAR si se nota el anacronismo en primer plano]. |
| 3 | `o-canones` | `obj-63-canones.png` | Ep. 1 | 1.2 | objeto | 3:2 | transparent | Las guerras en Europa al final de la flecha de monedas. Sustituto: ícono en código. |
| 3 | `o-almacen` | `obj-64-almacen-azogue.png` | Ep. 1 | 1.5 | objeto | 3:2 | transparent | ALMACÉN REAL DE AZOGUE en el mapa. Sustituto: obj01-08-estado chico. |
| 3 | `m-sil-civil-chistera` | `medallon-silueta-civil-1830-chistera.png` | Ep. 2 | 2.4, 2.5 | silueta | 1:1 | transparent | Para que dos civiles sin retrato no tengan la misma silueta en el mismo plano (Kinder y Robertson). |
| 3 | `o-farol` | `obj-59-farol.png` | Ep. 2 | 2.6 | objeto | 2:3 | transparent | Las barras que suben al barco a la luz de faroles. |
| 3 | `o-hueso` | `obj-60-hueso-harina-sangre.png` | Ep. 2 | 2.7 | objeto | 3:2 | transparent | Los otros abonos, más chicos y en gris. |
| 3 | `o-letrero` | `obj-61-letrero-se-vende.png` | Ep. 2 | 2.2 | objeto | 4:3 | transparent | SE VENDE colgado de la hacienda. |
| 3 | `o-cajon` | `obj-65-cajon-escritorio.png` | Ep. 2 | 2.6 | objeto | 4:3 | transparent | La ley de pena de muerte que se archiva en un cajón. Sustituto: la hoja sale del cuadro. |

## 5. Los prompts

Los mismos del JSON, en el mismo orden. Están en inglés, con el bloque de estilo de la casa traducido de los lotes de ChatGPT: contorno de tinta, lápiz y acuarela con grano, grabado coloreado, luz desde arriba a la izquierda, sin texto, fondo transparente, y lacres y cintas que no son rojos.

### `fondo-mina-corte.png` · f-mina · prioridad 1

Ep. 1, escenas 1.4, 1.5 · fondo · 16:9 · fondo opaque · adjuntar: `fondo-limpio-chincha.png`, `fondo-archivo.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine ink outline; colored pencil and watercolor with paper grain and hatched shading, like a hand-colored engraving; warm, muted colors; soft light from the upper left. Horizontal 16:9, full-bleed, opaque background edge to edge. No people, no text, no frame, no signature. A cutaway cross-section of a colonial mercury mine gallery inside a mountain, seen from the side like an engraved diagram: layered grey and ochre rock strata, a low horizontal tunnel crossing the frame, a narrow shaft rising at the left, wooden props and a ladder, two iron picks and a basket leaning on the wall. In the center of the tunnel, an EMPTY space from floor to roof where a rock pillar will be placed later. Dim, warm light. No people, no animals.
```

### `medallon-amat.png` · m-amat · prioridad 1

Ep. 1, escenas 1.6, 1.8 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-amat.jpg`, `medallon-echenique.png`

**No generar todavía:** reproducción con licencia clara del óleo de Cristóbal Aguilar (1769) u otro retrato; la foto del libro (Giannoni) no se usa [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Manuel de Amat y Junyent (1704–1782), viceroy of Peru 1761–1776. Keep the wig, the uniform or court coat and any order sash exactly as in the portrait.
```

### `medallon-silueta-colonial-civil.png` · m-sil-colonial · prioridad 1

Ep. 1, escenas 1.0, 1.6 · silueta · 1:1 · fondo transparent · adjuntar: `medallon-novoa.png`, `intermediario-explica-tramite.png`

```text
Same exact format as the attached medallion: square PNG, transparent background outside the circle, circle of raw cream paper with a thin double sepia ink rule, same size and position of the bust (top of the head about 12 % below the top of the circle, shoulders cut by the lower edge). Technique of the attached style image, without copying its person. Inside: the SILHOUETTE bust of an eighteenth-century Spanish colonial official, in profile facing right, as a solid shape of dark sepia ink with NO interior features (no eyes, mouth or facial details). Recognizable only by the outline: a wig tied in a short queue with a bow at the nape, a high coat collar and a cravat. Natural, sober proportions, no caricature. No text, no name.
```

### `medallon-silueta-colonial-toga.png` · m-sil-toga · prioridad 1

Ep. 1, escenas 1.4, 1.6, 1.8 · silueta · 1:1 · fondo transparent · adjuntar: `medallon-novoa.png`, `intermediario-explica-tramite.png`

```text
Same exact format as the attached medallion: square PNG, transparent background outside the circle, circle of raw cream paper with a thin double sepia ink rule, same size and position of the bust (top of the head about 12 % below the top of the circle, shoulders cut by the lower edge). Technique of the attached style image, without copying its person. Inside: the SILHOUETTE bust of an eighteenth-century colonial judge, in profile facing right, as a solid shape of dark sepia ink with NO interior features (no eyes, mouth or facial details). Recognizable only by the outline: a full wig, a stiff flat ruff collar (golilla) and the folds of a dark judicial gown. Natural, sober proportions, no caricature. No text, no name.
```

### `medallon-ulloa.png` · m-ulloa · prioridad 1

Ep. 1, escenas 1.0, 1.1, 1.6, 1.7 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-ulloa.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público por descargar y anotar en fuentes.md [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Antonio de Ulloa (1716–1795), Spanish naval officer and scientist, governor of Huancavelica.
```

### `obj-25-cuaderno-manuscrito-abierto.png` · p-cuaderno-abierto · prioridad 1

Ep. 1 · Ep. 2 · Ep. 4, escenas 1.1, 1.7, 2.6, 2.8, 4.6, 4.7 · papel · 3:2 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A handwritten notebook bound in worn limp vellum, open flat and seen from above: two facing pages of laid paper, slightly yellowed, filled with dense brown-ink handwriting in illegible strokes, a small blot of ink in one corner. On the right page, one line-height EMPTY band across the middle, clean, where a single legible line will be written later; the lower quarter of the right page is blank. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-26-legajo-atado.png` · p-legajo · prioridad 1

Ep. 1 · Ep. 2 · Ep. 3, escenas 1.8, 2.1, 2.3, 3.5 · papel · 3:2 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. One thick bundle of old court and treasury papers (a legajo) tied crosswise with a faded cloth tape, seen from the front at eye level and slightly above, so the edges of many uneven sheets read as thin bands and the top sheet is barely visible. Straight sides so several copies can be stacked. No label, no seal. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-27-moneda-plata.png` · o-moneda-plata · prioridad 1

Ep. 1 · Ep. 2, escenas 1.0, 1.9, 2.0, 2.5, 2.6 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square, the coin fills 80 % of the width. ONE worn silver coin of the late colonial and early republican period, seen exactly from the front, flat: milled edge, soft relief that is blurred and generic, with no letters, numbers, coat of arms or portrait recognizable. Cool grey silver with warm ochre reflections. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-28-columna-monedas.png` · o-columna-monedas · prioridad 1

Ep. 1, escenas 1.0, 1.9 · objeto · 9:16 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. A tall, straight column of stacked worn silver coins seen from the front at eye level, so the milled edges read as many thin uneven bands; the top coin barely in perspective. The column keeps the same width from bottom to top and fills almost the whole height. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-29-barra-plata.png` · o-barra-plata · prioridad 1

Ep. 1 · Ep. 2, escenas 1.0, 1.3, 1.9, 2.6 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. One silver ingot of the colonial period, a heavy elongated bar with rounded, irregular cast edges, seen from above at a slight angle; a few small stamped marks on its top as blurred punch impressions, no letters or numbers recognizable. Cool grey with warm reflections. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-30-plata-pina.png` · o-plata-pina · prioridad 1

Ep. 1 · Ep. 2, escenas 1.5, 2.6 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square. One cone-shaped lump of porous silver as it came out of amalgamation and roasting (a 'piña'), spongy grey surface with tiny holes, rounded top, flat base, NO stamps or marks of any kind. It must read as unofficial, rough metal next to a clean ingot. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-31-balanza.png` · o-balanza · prioridad 1

Ep. 1 · Ep. 2, escenas 1.4, 1.8, 2.0 · objeto · 4:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. An old bronze beam balance with two hanging pans on chains, standing on a turned wooden base, seen from the front; the beam perfectly LEVEL and both pans EMPTY at the same height. Dark aged bronze with ochre highlights. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-32-reja.png` · o-reja · prioridad 1

Ep. 1, escenas 1.6 · objeto · 4:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A section of a heavy wrought-iron grille of the eighteenth century: thick vertical bars riveted to two horizontal bands, seen exactly from the front, flat. The gaps between the bars are truly transparent. Dark iron with brown rust and faint ochre highlights. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-33-sillon-virrey.png` · o-sillon · prioridad 1

Ep. 1, escenas 1.1, 1.2, 1.3, 1.7, 1.10 · objeto · 2:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. A Spanish colonial chair of state from the early eighteenth century, empty, seen from the front: tall carved dark-wood back, turned legs, armrests, seat and back upholstered in worn dark-green velvet with brass studs. No coat of arms, no crown, no inscriptions. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-34-mostrador-remate.png` · o-mostrador · prioridad 1

Ep. 1, escenas 1.2 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A long plain wooden auction counter of a colonial office, seen exactly from the front at eye level: thick worn top, front panels, nothing on it. The top surface is visible as a thin strip so objects can be placed on it. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-35-llave-caja-real.png` · o-llave · prioridad 1

Ep. 1, escenas 1.2 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square. One large hand-forged iron key of a colonial treasury chest, with an ornate bow, seen flat from above, with a small blank paper tag tied to the bow with a thin dark-brown string. The tag is completely empty. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-36-libro-cuentas-cerrado.png` · o-libro-cuentas · prioridad 1

Ep. 1, escenas 1.0 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. One thick closed ledger of the eighteenth century, lying flat and seen from above at a slight angle so its wide spine faces the viewer: worn brown leather, raised bands on the spine and one EMPTY rectangular paper label on the spine. No text. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-37-mula.png` · o-mula · prioridad 1

Ep. 1, escenas 1.4 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. One Andean pack mule standing calmly in side profile facing right, with an empty wooden pack saddle and girth, no load and no person. Grey-brown coat. Natural proportions, no caricature. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-38-fardos-tela.png` · o-fardos · prioridad 1

Ep. 1, escenas 1.4, 1.5 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. Three bundles of woven cloth of the colonial period, wrapped in coarse sacking and tied with rope, sitting together but clearly separate so they can be cut apart, seen from the front. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-39-estribo-roca.png` · o-estribo · prioridad 1

Ep. 1, escenas 1.4, 1.5 · objeto · 2:3 · fondo transparent · adjuntar: `fondo-mina-corte.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. One natural rock pillar left inside a mine gallery to hold the roof (a 'estribo'), seen from the front: grey-ochre rock with veins and chisel marks, rough top and base that will meet the roof and floor of the attached background, slightly cracked. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-40-silueta-tupac-amaru-ii.png` · s-tupac-amaru · prioridad 1

Ep. 1, escenas 1.7 · silueta · 2:3 · fondo transparent · adjuntar: `medallon-novoa.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Solid silhouette figure(s) in dark sepia ink with soft hand-inked edges and a faint paper grain inside the shape; NO interior features, no faces, no eyes or mouths, no details inside the shape. Full figure from head to feet, nothing cropped. Isolated, no ground, no cast shadow, no text, no frame. Transparent background (PNG with a true alpha channel). Format: vertical. ONE man standing upright and still, facing three-quarters to the right, arms relaxed, dignified posture: an Andean cacique of the 1770s–1780s in colonial dress, recognizable only by the outline of a tricorne hat, long hair falling to the shoulders, a long coat and knee breeches [VERIFICAR the dress against a period description before generating]. No weapons, no chains, no gesture of suffering, no horse.
```

### `obj-41-siluetas-indigenas-de-pie.png` · s-indigenas · prioridad 1

Ep. 1, escenas 1.4 · silueta · 21:9 · fondo transparent · adjuntar: `medallon-novoa.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Solid silhouette figure(s) in dark sepia ink with soft hand-inked edges and a faint paper grain inside the shape; NO interior features, no faces, no eyes or mouths, no details inside the shape. Full figure from head to feet, nothing cropped. Isolated, no ground, no cast shadow, no text, no frame. Transparent background (PNG with a true alpha channel). Format: very wide horizontal. Five Andean people of the eighteenth century, men and women of different ages, standing upright side by side with clear space between each figure (so they can be separated), calm and dignified, facing forward or three-quarters: outlines of ponchos, lliclla shawls, montera hats and long skirts. No tools, no loads, no chains, no bowed heads, no gesture of suffering, no caricature or exaggerated features.
```

### `medallon-bolivar.png` · m-bolivar · prioridad 1

Ep. 2, escenas 2.3 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-bolivar.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato hecho en vida, de dominio público [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Simón Bolívar (1783–1830), dictator of Peru 1824–1826. Use a portrait painted in his lifetime.
```

### `medallon-castilla.png` · m-castilla · prioridad 1

Ep. 2 · Ep. 3 · Ep. 4, escenas 2.6, 2.7, 2.9, 3.1, 4.4, 4.5 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `commons-Castilla1.jpg`, `medallon-echenique.png`

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Ramón Castilla (1797–1867), president of Peru. The portrait is an oil of 1845: keep the dark hair combed back, the moustache, the high gold-embroidered collar of the uniform and the two-color sash across the chest; the accent color is the sash, muted.
```

### `medallon-la-fuente.png` · m-la-fuente · prioridad 1

Ep. 2 · Ep. 3, escenas 2.4, 2.6, 3.4 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-la-fuente.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR]; si no hay, medallon-silueta-militar-1850.

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Antonio Gutiérrez de la Fuente (1796–1878), Peruvian marshal.
```

### `medallon-monteagudo.png` · m-monteagudo · prioridad 1

Ep. 2, escenas 2.2 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-monteagudo.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de época de dominio público [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Bernardo de Monteagudo (1789–1825), minister of San Martín.
```

### `medallon-riva-aguero.png` · m-riva-aguero · prioridad 1

Ep. 2, escenas 2.4 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-riva-aguero.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: José de la Riva-Agüero (1783–1858), first president of Peru, 1823.
```

### `medallon-san-martin.png` · m-san-martin · prioridad 1

Ep. 2, escenas 2.2 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-san-martin.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de época de dominio público [VERIFICAR licencia en Commons].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: José de San Martín (1778–1850), Protector of Peru 1821–1822.
```

### `medallon-silueta-civil-1830.png` · m-sil-civil-1830 · prioridad 1

Ep. 2 · Ep. 3 · Ep. 4, escenas 2.0, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 3.4, 4.2 · silueta · 1:1 · fondo transparent · adjuntar: `medallon-novoa.png`, `intermediario-explica-tramite.png`

```text
Same exact format as the attached medallion: square PNG, transparent background outside the circle, circle of raw cream paper with a thin double sepia ink rule, same size and position of the bust (top of the head about 12 % below the top of the circle, shoulders cut by the lower edge). Technique of the attached style image, without copying its person. Inside: the SILHOUETTE bust of a gentleman of the 1820s to 1850s, in profile facing right, as a solid shape of dark sepia ink with NO interior features (no eyes, mouth or facial details). Recognizable only by the outline: short tousled hair, side whiskers, a high shirt collar with a wide cravat, a tailcoat with wide lapels. Natural, sober proportions, no caricature. No text, no name.
```

### `obj-18-hoja-ley.png` · p-hoja-ley · prioridad 1

Ep. 2 · Ep. 4, escenas 2.6, 2.9, 4.4, 4.5 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical; the sheet fills almost the whole frame. An official printed sheet from the mid-nineteenth century, seen from the front and flat, raw cream paper slightly yellowed, edges barely worn. At the top, a wide EMPTY band framed by a thin double rule, where a title would go. Below, two columns of very small printed lines rendered as even dark-grey texture with no recognizable letters, occupying only the upper half of the sheet. The lower half is blank, with a short horizontal rule in the center. No coat of arms, no seals. It must not look like a newspaper page: one single sheet with two columns and a lot of free paper. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-22-contrato-emprestito.png` · p-contrato · prioridad 1

Ep. 2 · Ep. 4, escenas 2.0, 2.1, 2.5, 2.7, 2.9, 4.2, 4.3 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical; the document fills almost the whole frame. A formal financial contract from the first half of the nineteenth century: a large double sheet of heavy off-white paper, seen from the front and flat, with a narrow ribbon threaded through two slits at the top left and a round dark-brown wax seal holding its ends. A thin printed border, plainer than a bond. In the upper third, a blank heading band and several lines of formal copperplate handwriting in black ink, illegible strokes only; two signature flourishes at the bottom right. The middle and lower part stay blank for figures to be written later. It must be clearly different from the attached debt certificate (no guilloché, no oval) and from a plain sheet. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-23-folleto-cerrado.png` · p-folleto-cerrado · prioridad 1

Ep. 2 · Ep. 3 · Ep. 4, escenas 2.2, 3.6, 4.4 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. A printed pamphlet of the first half of the nineteenth century, a thin stitched booklet of a few leaves, seen from the front and flat, closed. Its title page is plain raw cream paper, a little foxed, with a thin double printed border and, inside it, a LARGE EMPTY area for a title, a short ornamental rule in the middle, and a small empty band near the bottom for a place and year. Slight wear on the edges, leaves visible along the right edge. No legible type, no coat of arms. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `medallon-mendiburu.png` · m-mendiburu · prioridad 1

Ep. 3 · Ep. 4, escenas 3.4, 3.7, 4.1, 4.2, 4.5, 4.6 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `commons-Manuel_de_Mendiburu_Bonet.jpg`, `medallon-echenique.png`

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Manuel de Mendiburu (1805–1885), Peruvian soldier, diplomat and historian. The portrait is a black-and-white photograph from around 1879: keep the baldness, the short grey hair at the sides, the clean-shaven face, the serious expression, and the dark military coat with high collar, buttons and epaulettes. No accent color: all in sepia. Do NOT make him younger.
```

### `medallon-silueta-militar-1850.png` · m-sil-militar-1850 · prioridad 1

Ep. 3, escenas 3.4 · silueta · 1:1 · fondo transparent · adjuntar: `medallon-novoa.png`, `intermediario-explica-tramite.png`

```text
Same exact format as the attached medallion: square PNG, transparent background outside the circle, circle of raw cream paper with a thin double sepia ink rule, same size and position of the bust (top of the head about 12 % below the top of the circle, shoulders cut by the lower edge). Technique of the attached style image, without copying its person. Inside: the SILHOUETTE bust of a Peruvian army officer around 1850, in profile facing right, as a solid shape of dark sepia ink with NO interior features (no eyes, mouth or facial details). Recognizable only by the outline: a kepi cap, a high stiff collar, heavy epaulettes and a row of buttons. Natural, sober proportions, no caricature. No text, no name.
```

### `obj-19-carta-echenique-murrieta.png` · p-carta-echenique · prioridad 1

Ep. 3 · Ep. 4, escenas 3.7, 4.1, 4.7 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical; the sheet fills almost the whole frame. A private letter of recommendation written in Lima around 1852, seen from the front and flat: good writing paper, pale ivory, with one vertical and one horizontal fold mark lightly shaded. Upright, careful handwriting in dark sepia ink, illegible pen strokes only, in the upper half, ending in a short flourish of a signature. A WIDE EMPTY LEFT MARGIN (about a quarter of the width) runs from top to bottom, clean, where a handwritten note will be added later; the lower half is blank. The paper must look clearly different from a folded-in-three business letter and from a government sheet: no seal, no letterhead, no coat of arms, no wax. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-20-carta-la-fuente.png` · p-carta-la-fuente · prioridad 1

Ep. 3, escenas 3.4 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical; the sheet fills almost the whole frame. A short private note from a military man in Lima, 1852, seen from the front and flat: a half sheet of slightly bluish-grey laid paper with visible chain lines, folded once horizontally (one fold mark), the edges a little rough. Quick, slanted, heavy handwriting in black-brown ink, illegible pen strokes only, in the upper third, with a large angular signature flourish. The lower two thirds are blank. No seal, no wax, no letterhead, no coat of arms. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-21-vale-reverso.png` · p-vale-reverso · prioridad 1

Ep. 3 · Ep. 4, escenas 3.4, 4.5 · papel · 3:2 · fondo transparent · adjuntar: `obj-04-vale.png`, `obj-09-folio-sencillo.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. The BACK of the attached public debt certificate (the vale): the same ivory paper, the same size, shape and wear as the attached front, seen from the front and flat, but with no printed frame; only the faint show-through of the front frame in reverse, very pale. On it, three or four short endorsements in different hands, brown and black ink, illegible pen strokes with small flourishes, stacked at the left; the right half stays blank for a name to be written later. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-24-folleto-abierto.png` · p-folleto-abierto · prioridad 1

Ep. 3, escenas 3.6 · papel · 3:2 · fondo transparent · adjuntar: `obj-08-libro-ley-abierto.png`, `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. The same printed pamphlet, now open flat, seen from above: two facing pages of raw cream paper with small printed lines rendered as even grey texture with no recognizable letters. On the right page, a clean EMPTY band across the middle, about a fifth of the page, where a phrase will be set later. A thread visible at the gutter. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-17-informe-junta.png` · p-informe-junta · prioridad 1

Ep. 4, escenas 4.0, 4.5, 4.7 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical; the booklet fills almost the whole frame. An official report from the mid-nineteenth century: a thick booklet of paper gatherings sewn along the left spine with a linen thread cord, with a cover of heavier paper in a muted grey-blue, seen from the front and flat. The edges of the inner sheets show on the right and at the bottom, slightly uneven, so the volume is visible. On the cover, near the top, an empty rectangular box drawn with a thin double ink rule, as if for a title; the rest of the cover is plain with some wear at the corners. No seals, no coat of arms. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `medallon-areche.png` · m-areche · prioridad 2

Ep. 1, escenas 1.7 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-areche.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR]; si no hay, silueta colonial toga.

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: José Antonio de Areche (1731–1789), visitador general of Peru.
```

### `medallon-castelldosrius.png` · m-castelldosrius · prioridad 2

Ep. 1, escenas 1.3, 1.8 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-castelldosrius.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR]; si no hay, silueta colonial civil.

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Manuel de Oms y de Santa Pau, marquis of Castelldosrius (viceroy of Peru 1707–1710).
```

### `medallon-jorge-juan.png` · m-jorge-juan · prioridad 2

Ep. 1, escenas 1.1 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-jorge-juan.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR]; si no hay, silueta colonial civil.

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Jorge Juan y Santacilia (1713–1773), Spanish naval officer and scientist.
```

### `medallon-pezuela.png` · m-pezuela · prioridad 2

Ep. 1, escenas 1.8, 1.10 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-pezuela.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Joaquín de la Pezuela (1761–1830), viceroy of Peru 1816–1821.
```

### `medallon-silueta-clerigo-colonial.png` · m-sil-clerigo · prioridad 2

Ep. 1, escenas 1.6 · silueta · 1:1 · fondo transparent · adjuntar: `medallon-novoa.png`, `intermediario-explica-tramite.png`

```text
Same exact format as the attached medallion: square PNG, transparent background outside the circle, circle of raw cream paper with a thin double sepia ink rule, same size and position of the bust (top of the head about 12 % below the top of the circle, shoulders cut by the lower edge). Technique of the attached style image, without copying its person. Inside: the SILHOUETTE bust of an eighteenth-century colonial priest, in profile facing right, as a solid shape of dark sepia ink with NO interior features (no eyes, mouth or facial details). Recognizable only by the outline: a short-cropped head with a tonsure, a simple clerical collar and a cassock. Natural, sober proportions, no caricature. No text, no name.
```

### `obj-42-pliego-lacrado.png` · p-pliego-lacrado · prioridad 2

Ep. 1, escenas 1.1 · papel · 3:2 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. An eighteenth-century folded letter packet, closed: a sheet of laid paper folded into a flat rectangle, seen from the front, with a round dark-brown wax seal on the flap, the seal impression blurred, no emblem. Address side blank. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-44-desmonte.png` · o-desmonte · prioridad 2

Ep. 1, escenas 1.5 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A low heap of loose mine rubble and broken rock, grey and ochre, seen from the front. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-45-candil-mina.png` · o-candil · prioridad 2

Ep. 1, escenas 1.4 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square. One small iron oil lamp of the kind used in colonial mines, with a hook to hang it, seen from the side, unlit (no flame: the glow is added later). No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-46-horno-fundicion.png` · o-horno · prioridad 2

Ep. 1, escenas 1.5 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square. One small adobe and stone smelting furnace of the colonial Andes, waist-high, with an opening at the base and a short chimney, faint ochre glow inside, seen from the front. No people. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-47-mesa-juez-frontal.png` · o-mesa-juez · prioridad 2

Ep. 1, escenas 1.4, 1.8 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A heavy colonial court table seen exactly from the front at eye level, covered with a long dark-green cloth that falls to the floor at the front; the top surface visible as a thin strip, nothing on it. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-48-corona.png` · o-corona · prioridad 2

Ep. 1, escenas 1.1 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square. A small, generic royal crown of eighteenth-century Spanish style, gold with muted gems, seen from the front. Not a copy of any real crown, no emblem. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-50-cofre-caudales.png` · o-cofre · prioridad 2

Ep. 1 · Ep. 2, escenas 1.2, 2.3 · objeto · 4:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A strong wooden treasury chest of the colonial and early republican period, closed, with iron bands, corner plates and a large lock plate, seen from the front at a slight angle. No emblem, no letters. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-55-siluetas-grupo-colonial.png` · s-criollos · prioridad 2

Ep. 1, escenas 1.1, 1.5 · silueta · 21:9 · fondo transparent · adjuntar: `medallon-novoa.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Solid silhouette figure(s) in dark sepia ink with soft hand-inked edges and a faint paper grain inside the shape; NO interior features, no faces, no eyes or mouths, no details inside the shape. Full figure from head to feet, nothing cropped. Isolated, no ground, no cast shadow, no text, no frame. Transparent background (PNG with a true alpha channel). Format: very wide horizontal. Four colonial men of the eighteenth century standing side by side with clear space between each figure: outlines of tricorne hats, wigs with queues, long coats, waistcoats and canes. Calm poses, no caricature.
```

### `obj-56-silueta-oficial-colonial.png` · s-oficial-colonial · prioridad 2

Ep. 1, escenas 1.10 · silueta · 2:3 · fondo transparent · adjuntar: `medallon-novoa.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Solid silhouette figure(s) in dark sepia ink with soft hand-inked edges and a faint paper grain inside the shape; NO interior features, no faces, no eyes or mouths, no details inside the shape. Full figure from head to feet, nothing cropped. Isolated, no ground, no cast shadow, no text, no frame. Transparent background (PNG with a true alpha channel). Format: vertical. ONE military officer of the late colonial army, around 1815, standing upright facing three-quarters to the right: outline of a bicorne hat, high-collared coat with epaulettes, sword at the hip, boots.
```

### `obj-57-silueta-caudillo.png` · s-caudillo · prioridad 2

Ep. 1, escenas 1.10 · silueta · 2:3 · fondo transparent · adjuntar: `obj-56-silueta-oficial-colonial.png`, `medallon-novoa.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Solid silhouette figure(s) in dark sepia ink with soft hand-inked edges and a faint paper grain inside the shape; NO interior features, no faces, no eyes or mouths, no details inside the shape. Full figure from head to feet, nothing cropped. Isolated, no ground, no cast shadow, no text, no frame. Transparent background (PNG with a true alpha channel). Format: vertical. The SAME figure, same pose, same proportions and same uniform outline as the attached officer silhouette, with one change: a wide sash worn across the chest from shoulder to hip, its outline clearly visible.
```

### `fondo-callao-noche.png` · f-callao · prioridad 2

Ep. 2, escenas 2.6 · fondo · 16:9 · fondo opaque · adjuntar: `obj01-06-mar.png`, `fondo-limpio-chincha.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine ink outline; colored pencil and watercolor with paper grain and hatched shading, like a hand-colored engraving; warm, muted colors; soft light from the upper left. Horizontal 16:9, full-bleed, opaque background edge to edge. No people, no text, no frame, no signature. A calm bay at night seen from the sea: dark teal water with faint moonlit ripples, a low flat coastline along the horizon at about two thirds of the height with a few tiny warm lights, a cloudy night sky. The right two thirds of the water stay empty for ships to be placed later. No recognizable buildings, no ships, no people, no flags.
```

### `medallon-gamarra.png` · m-gamarra · prioridad 2

Ep. 2, escenas 2.3, 2.7 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-gamarra.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Agustín Gamarra (1785–1841), president of Peru.
```

### `medallon-garcia-del-rio.png` · m-garcia-del-rio · prioridad 2

Ep. 2, escenas 2.4 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-garcia-del-rio.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR]; si no hay, silueta civil 1830.

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Juan García del Río (1794–1856), envoy of Peru in London in 1822.
```

### `medallon-paroissien.png` · m-paroissien · prioridad 2

Ep. 2, escenas 2.4 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-paroissien.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR]; si no hay, silueta civil 1830.

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: James Paroissien (1784–1827), British physician and envoy of Peru in London in 1822.
```

### `medallon-sucre.png` · m-sucre · prioridad 2

Ep. 2, escenas 2.3 · medallón redibujado desde un retrato de dominio público · 1:1 · fondo transparent · adjuntar: `fuente-sucre.jpg`, `medallon-echenique.png`

**No generar todavía:** retrato de dominio público [VERIFICAR].

```text
Turn the attached period portrait into a bust MEDALLION with EXACTLY the same format and technique as the other attached medallion (circle of raw cream paper, thin double sepia ink rule on the edge, fine ink outline, colored pencil and watercolor with paper grain, engraving-style hatching). Do not copy the person in the format medallion: only its format and technique. Fidelity: this is a real nineteenth- or eighteenth-century person and this is their period portrait. Keep their features exactly: shape of the face, forehead, hairline or wig, eyebrows, eyes, nose, mouth, moustache or beard, apparent age, and the clothing visible at the neck and shoulders, as they are in the portrait. Do not beautify, do not rejuvenate, do not change the expression, do not add anything that is not in the portrait. Same head orientation as the portrait. Format: square PNG with a true transparent background outside the circle. Bust in the same position and scale as the format medallion: top of the head about 12 % below the top of the circle, chin near the center, shoulders cut by the lower edge. Reduced warm palette: sepia, raw cream, ink brown and at most one muted accent color if the portrait has it (never bright red). Plain light interior, no landscape or objects. No text, no name, no rectangular frame. Person: Antonio José de Sucre (1795–1830).
```

### `obj-43-moneda-oro-libra.png` · o-moneda-oro · prioridad 2

Ep. 2, escenas 2.0 · objeto · 1:1 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: square, the coin fills 80 % of the width. ONE small worn gold coin of the early nineteenth century, seen exactly from the front, flat: milled edge, soft generic relief, no letters, numbers, portrait or emblem recognizable. Muted gold, slightly smaller than a silver peso. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-49-caliz-candelero.png` · o-caliz · prioridad 2

Ep. 2, escenas 2.3 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. Two church silver objects of the colonial period standing apart with clear space between them, seen from the front: a chalice on the left and a tall candlestick on the right. Worn silver, no inscriptions. No people, no hands. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-51-fajo-billetes.png` · o-fajo · prioridad 2

Ep. 2, escenas 2.3 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A thick bundle of early nineteenth-century paper notes tied with a dark-brown string, seen from above: plain off-white notes with a thin printed border and no legible text, numbers or portraits. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-52-fragata-guerra.png` · o-fragata · prioridad 2

Ep. 2, escenas 2.6 · objeto · 3:2 · fondo transparent · adjuntar: `obj01-07-barco.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A three-masted warship (frigate) of the 1820s seen exactly from the side, bow to the left, sails furled, a row of gun ports along the hull, riding at anchor; a single short narrow line of grey-blue water at the hull. NO flags, pennants, ensigns or names (a flag is added later). No people visible. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-53-bote-remos.png` · o-bote · prioridad 2

Ep. 2, escenas 2.6 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A small wooden rowing boat of the early nineteenth century in side profile, bow to the right, oars shipped, with two small wooden crates aboard. No people. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-54-frasco-laboratorio.png` · o-frasco · prioridad 2

Ep. 2, escenas 2.7 · objeto · 2:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. One glass laboratory flask of the 1830s with a narrow neck, half filled with pale ochre powder, a cork stopper, seen from the front. Transparent glass drawn with fine ink lines. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-58-manuscrito-cerrado.png` · p-manuscrito-cerrado · prioridad 3

Ep. 1, escenas 1.7 · papel · 3:4 · fondo transparent · adjuntar: `obj-09-folio-sencillo.png`, `obj-04-vale.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. The same notebook closed, seen from the front and flat: limp vellum cover, warm cream with grey stains, a leather tie, and a small EMPTY paper label glued near the top of the cover for a handwritten title. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-62-navio-siglo-xviii.png` · o-navio · prioridad 3

Ep. 1, escenas 1.1, 1.3 · objeto · 3:2 · fondo transparent · adjuntar: `obj01-07-barco.png`, `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A merchant ship of the early eighteenth century in side profile, bow to the left: high stern castle, three masts with square sails, a lateen sail on the mizzen, a single short line of grey-blue water at the hull. No flags, no names, no people. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-63-canones.png` · o-canones · prioridad 3

Ep. 1, escenas 1.2 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. Two small bronze field cannons of the eighteenth century on wooden carriages, side by side with space between them, side view. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-64-almacen-azogue.png` · o-almacen · prioridad 3

Ep. 1, escenas 1.5 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A low colonial storehouse of adobe and stone with a tiled roof and a single stone doorway; above the door, an EMPTY stone cartouche with no emblem. Front view, isolated, invented building, not a real one. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `medallon-silueta-civil-1830-chistera.png` · m-sil-civil-chistera · prioridad 3

Ep. 2, escenas 2.4, 2.5 · silueta · 1:1 · fondo transparent · adjuntar: `medallon-novoa.png`, `intermediario-explica-tramite.png`

```text
Same exact format as the attached medallion: square PNG, transparent background outside the circle, circle of raw cream paper with a thin double sepia ink rule, same size and position of the bust (top of the head about 12 % below the top of the circle, shoulders cut by the lower edge). Technique of the attached style image, without copying its person. Inside: the SILHOUETTE bust of a gentleman of the 1820s, in profile facing right, as a solid shape of dark sepia ink with NO interior features (no eyes, mouth or facial details). Recognizable only by the outline: a tall top hat, side whiskers, a high collar and the shoulders of a greatcoat. Natural, sober proportions, no caricature. No text, no name.
```

### `obj-59-farol.png` · o-farol · prioridad 3

Ep. 2, escenas 2.6 · objeto · 2:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: vertical. One hand-held iron and glass lantern of the early nineteenth century, unlit (the glow is added later), seen from the front. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-60-hueso-harina-sangre.png` · o-hueso · prioridad 3

Ep. 2, escenas 2.7 · objeto · 3:2 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. Two small items apart: a dry animal bone on the left and a small earthenware bowl of dark dried-blood meal powder on the right, seen from the front, drawn in muted greys (they are shown smaller and greyed out).
```

### `obj-61-letrero-se-vende.png` · o-letrero · prioridad 3

Ep. 2, escenas 2.2 · objeto · 4:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. A small weathered wooden sign hanging from two short ropes, plain board with an EMPTY surface for words to be written later, seen from the front. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```

### `obj-65-cajon-escritorio.png` · o-cajon · prioridad 3

Ep. 2, escenas 2.6 · objeto · 4:3 · fondo transparent · adjuntar: `reclamante-a-ofrece-folio.png`, `trabajador-2b-levanta-saco.png`

```text
Use the attached illustrations only as a reference for technique, palette, paper grain and line weight; do not copy their objects or people. Hand-drawn illustration with a fine, continuous black ink outline; colored pencil and watercolor with visible paper grain and hatched shading, like a hand-colored engraving; warm, muted colors (raw cream, ochre, terracotta, teal green, brown); soft light from the upper left. Isolated object, no ground, no cast shadow, no frame, no legible text, no letters or numbers of any kind. Transparent background (PNG with a true alpha channel; no checkerboard, no white matte). Format: horizontal. One wooden desk drawer pulled half out, seen from the front and slightly above, empty inside, brass knob. No bright red anywhere: any wax seal, ribbon or cord is dark brown, ochre or faded teal (red is reserved for the editor's marks added later).
```
