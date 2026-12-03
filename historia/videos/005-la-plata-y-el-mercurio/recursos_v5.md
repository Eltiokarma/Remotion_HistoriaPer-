# Recursos generados para la v5 del Ep. 1 «La plata y el mercurio» (3 de diciembre de 2026)

Las imágenes que piden las 45 notas de Gerson al animatic A4 ([`revision_gerson_A4_2026-12-02.md`](revision_gerson_A4_2026-12-02.md)), generadas con el MCP de Higgsfield. **Ninguna está aprobada por Gerson.** Este archivo es el registro (nota, archivo, tamaño, prompt, job, créditos, fuente o cotejo, estado) y guarda la procedencia y la licencia en el formato de `fuentes.md`, para pasarlas allí después: en esta tanda **no se tocaron** `fuentes.md`, los guiones, `escenas.json`, `linea.json`, `src/` ni `scripts/`.

Rutas: `H5` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/` · `EXP` = `public/compartido/imagenes/expediente/` · `RET` = `public/videos/003-la-deuda-defraudada/imagenes/retratos/`. Todo está fuera de git y subido a R2 con `npm run recursos:subir`.

## Cómo se hizo

- **Modelo:** `gpt_image_2_6` vía Higgsfield, calidad `high`. A `4k` (3,25 créditos): el mapa (4:3, 3312 × 2480), los tres gatos «thug life» (16:9, 3840 × 2160), los cielos, mares y costas por capas y los tres paneles del recorrido (21:9, 3840 × 1648). Lo demás a `2k` (2 créditos): hojas con fondo `transparent`, medallones 1:1 (2048 × 2048), locaciones 16:9 (2688 × 1520).
- **Referencias:** por id de trabajos nuestros (hojas de mascotas, hoja de siluetas, hoja de recortes Vox, `medallon-castelldosrius.png` como formato). Subidas nuevas: `gato-hoja.png` y `cuervo-hoja-4.png` (nuestras), la base del mapa (nuestra, ver abajo) y, por `media_import_url` desde Wikimedia Commons, los tres retratos de dominio público. Nada de `videos/referencias/`.
- **Recorte:** `python3 videos/005-la-plata-y-el-mercurio/recortar_v5.py` (desde `historia/`; tarda unos 4 minutos), el flujo de `recortar_v4.py` con cuatro añadidos: (1) **ciclos registrados**: todos los cuadros de un ciclo salen en el mismo lienzo y anclados (el vuelo, al pico; los que pisan, al suelo), para que al alternarlos no salten; (2) **el otro lado es el espejo** del mismo cuadro, por programación; (3) **capas repetibles**: cielos y mares se funden consigo mismos en el borde y se pueden correr en x sin costura; (4) **empalme** de los tres paneles del recorrido (costura por donde menos se diferencian y fundido de ±70 px). Por programación, 0 créditos: versiones `-noche` de nubes y lanchas, el mosaico del muro de barras. Medidas en [`medidas_v5.json`](medidas_v5.json).
- **Mapa calcado de una costa real.** La base que se le pasó al modelo la dibujó el script con la costa de Natural Earth 1:50m (paquete `world-atlas`, dominio público) en proyección equirrectangular. El resultado se cotejó contra esa misma costa: coincide en 0,965 (intersección sobre unión de la tierra). Por eso las ciudades se ubican **por fórmula**, no a ojo: están en `medidas_v5.json` → `ciudades_px` (Lima 1270, 1382 · Huancavelica 1446, 1445 · Potosí 2229, 2020 · Cusco 1701, 1507 · Quito 1146, 379; además Pisco, Callao, Tinta, Arica, Guayaquil y el centro del Titicaca), con el encuadre y la fórmula para ubicar cualquier otro lugar.
- **Revisión:** cada salida se miró al bajarla y otra vez ya cortada. Sin texto (el pliego del nombramiento lleva rayas ilegibles, no letras), sin el ceño del cuervo, mascotas con sus rasgos. Evidencia liviana en git: [`recursos_v5_contactos.jpg`](recursos_v5_contactos.jpg) (163 piezas, con carpeta y tamaño).
- **Cotejo de cultura material** (§19: se intenta y no bloquea): no se llegó a cotejar contra láminas de época; la API de Wikimedia rechazó las consultas (429) y solo se pudieron abrir las páginas de los tres retratos. Todo lo demás lleva «sin cotejo de detalle».

Trozos comunes de los prompts: `[BG]`, `[CUT]`, `[VOX]` y `[PAN]`, los mismos de [`recursos_v4.md`](recursos_v4.md). `[MASC]` = hoja de la mascota como referencia, «same character, same line weight, N poses in a row, wide transparent gaps, no ground, no shadow».

## Saldo y créditos

| Momento | Créditos |
|---|---|
| Antes (`balance`) | 491,5 |
| Después de las primeras 42 (`balance`) | 387,5 |
| Después de la repetición del panel 2 del recorrido, al cerrar (`balance`) | 384,25 |
| **Gastado por esta tanda** (diferencia de saldos) | **107,25** = 17 a `4k` × 3,25 (55,25) + 26 a `2k` × 2 (52). Tope: 160 |

43 generaciones: 39 que se usan y 4 descartadas (una repetición por pieza, como manda el encargo).

## Tabla

Estado «hecha» = generada, mirada, cortada y subida; falta el visto bueno de Gerson en todas.

| Nota | Archivo | Tamaño | Prompt resumido | Job | Cr. | Fuente del retrato o cotejo | Estado |
|---|---|---|---|---|---|---|---|
| 1 | `H5/mapas/mapa-virreinato-peru.jpg` (original `-original.png`) | 3312 × 2480 | Mapa antiguo grabado y coloreado que calca exactamente la costa de la base; Andes en perfil, Titicaca, mar con rayado, sin texto, sin cartela, sin fronteras | `e60e537b-c88b-4072-88b1-3045768f92be` | 3,25 | Costa: Natural Earth 1:50m, coincide 0,965. Ciudades por fórmula. Sin fronteras ni nombres: se ponen en Remotion | hecha |
| 7, 9 | `RET/medallon-felipe-v.png` | 2048 × 2048 | Medallón en el formato de Castelldosrius, redibujo grabado del retrato | `58856302-0b83-494a-ba3d-1e0f5d61c57b` | 2 | Commons «File:Felipe V de España.jpg», Jean Ranc, 1723, Museo del Prado, dominio público | hecha |
| 9 | `RET/medallon-felipe-iv.png` | 2048 × 2048 | Ídem | `f3b78e20-0d40-4009-b92c-fd425709941e` | 2 | Commons «File:Philip IV of Spain - Velázquez 1644.jpg», Velázquez, 1644 («Felipe IV en Fraga»), Frick Collection, dominio público. **Aviso:** el retrato es de 1644 y la venta de cargos que se cuenta arranca en 1633 | hecha |
| 13 | Castelldosrius | — | — | — | 0 | Ya existe `RET/medallon-castelldosrius.png`: no se duplicó | no hacía falta |
| 34 | `RET/medallon-tupac-amaru.png` | 2048 × 2048 | Ídem, a partir de la acuarela | `65409818-63eb-4479-8759-565ecdc87f17` | 2 | Commons «File:Acuarela de Túpac Amaru II crop.jpg», anónimo, c. 1784–1806, **póstuma** (la imagen más antigua conocida, dada a conocer en 2015; «La Independencia: imágenes en construcción», bicentenario.gob.pe), dominio público. **Lleva el rótulo RECREACIÓN y «sin retrato de época»** | hecha |
| 36 | `H5/medallon-silueta-visitador-togado.png` | 648 × 648 | Silueta de magistrado con toga y golilla | hoja `78f81a29-f723-4716-9e23-f36147f1a7ac` | (hoja) | **No se halló retrato de Escobedo**: va silueta. Ya existía `RET/medallon-silueta-escobedo.png`; esta es la variante con toga | hecha (sin retrato) |
| 20, 23, 31 | `H5/medallon-silueta-{curaca, cura-doctrinero, clerigo, intendente, juez-residencia}.png` | 648 × 648 c/u | Hoja de 6 medallones-silueta en el estilo de la hoja A3 | `78f81a29-f723-4716-9e23-f36147f1a7ac` | 2 | sin cotejo de detalle (sombrero y poncho del curaca, teja del cura, peluca y vara del juez). Ya existían `medallon-silueta-cacique.png` y `-juez.png`: estos no los pisan | hecha |
| 16 | `EXP/mascotas/gato/gato-thug-{base, brillo, guino}.png` (originales en `EXP/mascotas/gato-thug-original-*.png`) | 2554 × 2160 c/u, mismo recorte | Gato azul del canal de frente, lentes oscuros de marco dorado, cadena de oro con medalla; `brillo`: destello en lentes y medalla; `guino`: lentes bajados y un ojo guiñado | `f06d92d3-b32c-444c-a094-fe1d94c77469` · `2edc8bd9-49ce-465e-8b77-049c1b45425f` · `582b7c06-cb29-4602-8ac9-f24673fae944` | 9,75 | Anacronismo a propósito (es el chiste). En `guino` la cadena cambia un poco respecto de la base: no alternarlo cuadro a cuadro con las otras dos, usarlo como corte | hecha |
| 2, 11, 29, 38 | `EXP/mascotas/cuervo/ciclos/cuervo-vuelo-{izq,der}-{1..8}.png` | 612 × 706 | `[MASC]` 8 cuadros de aleteo de perfil | `9063ed14-b2f6-4798-8ef9-48d479ee5b44` | 2 | Anclado al pico. Hoja: `EXP/mascotas/cuervo-hoja-7.png` | hecha |
| 2, 11 | `…/cuervo-aterriza-{izq,der}-{1..4}.png` | 785 × 706 | `[MASC]` frena, abre alas, posa, pliega | `a4cc5953-cede-4c3e-9cc9-0bfc2af6bde4` | 2 | Hoja `cuervo-hoja-8.png` | hecha |
| 29 | `…/cuervo-espia-{1..4}.png` | 632 × 815 | `[MASC]` parado, estira el cuello, ladea la cabeza, parpadea | `fa71c198-f113-45ac-802a-8c6240da1162` | 2 | Hoja `cuervo-hoja-9.png` | hecha (repetición) |
| 38 | `…/cuervo-camina-{der,izq}-{1..6}.png` | 620 × 667 | `[MASC]` 6 cuadros de paso | `bc4c68f1-d0e7-47d7-89f7-8802e2a7bd30` | 2 | Hoja `cuervo-hoja-10.png` | hecha |
| 8, 38 | `EXP/mascotas/gato/ciclos/gato-camina-{der,izq}-{1..8}.png` | 515 × 733 | `[MASC]` 8 cuadros de paso en dos patas | `1ac4154b-a8fd-4525-8488-cac54ec306e9` | 2 | Hoja `gato-hoja-5.png` | hecha |
| 4, 8 | `…/gato-asoma-{der,izq}-{1..4}.png` | 519 × 965 | `[MASC]` se asoma por un borde: ojo, media cara, cuerpo, gesto de silencio | `eea0d7bb-332d-4b40-bfc8-495be6958748` | 2 | El borde recto es el del cuadro: se pega a un canto. Hoja `gato-hoja-6.png` | hecha |
| 8, 38 | `…/gato-sentado-{1..4}.png` | 586 × 885 | `[MASC]` sentado, la cola en 4 posiciones | `a2f66476-bd1b-4366-8949-82510d16c4c6` | 2 | Hoja `gato-hoja-7.png` | hecha |
| 29, 38 | `…/gato-espaldas-{1..4}.png` · `EXP/mascotas/cuervo/ciclos/cuervo-espaldas-{1..4}.png` | 441 × 725 · 325 × 639 | `[MASC]` los dos de espaldas, mirando la escena, 4 cuadros cada uno | `1f519a3c-12f0-47b6-9662-bfa152e0cbf9` | 2 | El cuervo de espaldas sobre fondo negro se lee solo por sus líneas blancas. Hoja `EXP/mascotas/mascotas-hoja-espaldas.png` | hecha |
| 14 | `EXP/recortes/contrabando-{telas, loza, barriles, botellas, encajes, cuchilleria}.png` | 828–924 × 665–777 | `[VOX]` seis géneros de contrabando francés de hacia 1707 | `25a41f7d-ac69-409f-8a7c-89482ed3e20f` | 2 | sin cotejo de detalle (el estuche de cuchillería y sus tijeras, la loza azul). Hoja `EXP/hojas/recortes-hoja-contrabando.png` | hecha |
| 12 | `EXP/recortes/{corona-real, bolsa-monedas-cargo, nombramiento-sello, silla-cargo, guerra-europa}.png` | 563–1282 × 703–829 | `[VOX]` venta de cargos: corona, bolsa, pliego con lacre, sillón, cañón y soldados | `96feba9f-2c74-429a-ae18-a421bb59707d` | 2 | sin cotejo de detalle (uniformes de `guerra-europa`). El pliego lleva rayas ilegibles y lacre rojo. Hoja `EXP/hojas/recortes-hoja-cargos.png` | hecha |
| 17 | `EXP/recortes/{barras-plata-muro, barras-plata-pila-grande, barra-plata-suelta-1..3}.png` · `barras-plata-muro-mosaico.jpg` | 980 × 649 · 1324 × 965 · ~450 × 350 · 916 × 580 | `[VOX]` muro de barras, pila grande y tres barras sueltas | `1c493f38-c915-4cf4-8af2-ac90f235f8aa` | 2 | El mosaico se repite en x y en y: con él se llena la pantalla. sin cotejo de detalle (marca de las barras). Hoja `EXP/hojas/recortes-hoja-barras-v5.png` | hecha |
| 19, 35 | `EXP/recortes/{monedas-oro-monton, monedas-oro-pilas, moneda-oro-1..8}.png` | 1164 × 983 · 722 × 973 · ~330 × 330 | `[VOX]` montón, pilas y 8 monedas en distintos giros (sirven de ciclo de volteo) | `eb35bf6c-97b7-494a-a61a-889afb249fcb` | 2 | sin cotejo de detalle: llevan una cruz genérica, no el cuño real. Hoja `EXP/hojas/recortes-hoja-monedas-oro.png` | hecha |
| 19, 35 | `EXP/escenarios/reparto/mula-ciclo-{1..6}.png` | 885 × 681 | `[CUT]` mula cargada, 6 cuadros de paso, hacia la derecha | `0c761d74-db0d-42b5-9eb8-d490b93d3a8c` | 2 | sin cotejo de detalle (aparejo). Hoja `EXP/hojas/mula-ciclo-hoja.png` | hecha |
| 19 | `H5/capas/obraje/obraje-patio-sin-cielo.png` | 2688 × 1520 | `[BG]` patio de obraje con telares y tornos, cielo transparente | `dacbc51d-6d50-478e-b094-3c84b8a4c809` | 2 | sin cotejo de detalle. Va sobre cualquiera de los cielos | hecha |
| 15, 29 | `H5/capas/costa-dia/{cielo.jpg, mar.jpg, costa.png}` | 3456 × 1648 · 3456 × 1648 · 3840 × 1648 | Tres capas de la misma costa de Pisco: cielo, mar y lengua de costa transparente | `cc025fb3-fe8f-4cc5-93b3-2e16f4322cf5` · `bf41c7df-f9d6-4eb4-b15d-3afb73edccf3` · `ca398507-b839-4f05-b099-759a72cae751` | 9,75 | Cielo y mar repetibles en x. sin cotejo de detalle | hecha |
| 15, 29, 43 | `H5/capas/nubes/nube-{1..6}.png` y `-noche` | 351–1217 × 121–562 | `[CUT]` seis nubes grabadas sueltas | `114241f1-11a2-48fb-b332-247cd35dc138` | 2 | Las `-noche` son por programación | hecha |
| 29, 45 | `H5/capas/playa-noche/{cielo.jpg, mar.jpg, costa.png, luna.png, reflejo-luna-1.png, reflejo-luna-2.png, nube-noche-larga.png}` | 3456 × 1648 · 3456 × 1648 · 3840 × 1648 · 469 × 468 · ~405 × 1074 · 1310 × 371 | Playa de noche por capas; la luna, dos cuadros de su reflejo en el agua y una nube larga van sueltos | `89afe3e9-1b70-478e-9b67-5fe5737dc8de` · `78bd3a52-849b-4fc6-b799-dddb2266fc7c` · `362f93d0-5f20-4be3-98f2-f64398ae3be3` · `aeccfab6-fbe5-4a7a-b89c-9190e2035da5` | 11,75 | Alternar los dos reflejos da el titilar. Cielo y mar repetibles en x. Sirve también de fondo para la nota 45 (lo que hoy queda en negro) | hecha |
| 43 | `H5/capas/londres/{cielo.jpg, londres-sin-cielo.png}` | 3456 × 1648 · 2688 × 1520 | Londres hacia 1826 con el cielo transparente, y su cielo aparte | `d5174076-8e3c-4e40-9070-029dba03c4cb` · `ac71b3ec-8236-4443-b316-32ce2e7491b5` | 5,25 | sin cotejo de detalle (cúpula, puente y muelle genéricos). El agua no va aparte: la vibración se hace por programación, como pide la nota | hecha |
| 15, 29 | `EXP/barcos/lancha-fardos-remada-{1..4}.png` y `-noche` | 1286 × 529 | `[CUT]` lancha con fardos y remeros en silueta, 4 cuadros de remada | `29343541-0307-46ac-8208-f427acc03a14` | 2 | **Apuntan a la izquierda**: para ir a la derecha se voltean en Remotion. Hoja `EXP/hojas/lancha-remada-hoja.png` | hecha |
| 24 | `H5/locaciones/recorrido-mina-almacen.jpg` (paneles en `H5/locaciones/originales/recorrido-mina-almacen-{1,2,3}.png`) | 10640 × 1646 | `[PAN]` `[BG]` tres paneles 21:9 que continúan: bocamina de Santa Bárbara → puna con hornos, arroyo y puente → villa y almacén real del azogue | `6d2d2059-2c3b-435f-922f-27f68e28057e` · `fe401292-034e-4adb-aab1-0e7b58a11dd3` · `b35f82e2-04b1-43f1-8d82-a2cfab6ee21f` | 9,75 | Empalmes en x = 3570 y 6965, mirados a tamaño real: el camino y el horizonte continúan. Queda un punto borroso pequeño en la cresta de un cerro en la segunda costura. sin cotejo de detalle (escudo del almacén, forma real del cerro) | hecha (panel 2 repetido) |
| 26 | `EXP/escenarios/mineria/{mineral-molido, gota-mercurio, pella-amalgama, amalgama-en-cuenco, pina-esponjosa}.png` | 390–677 × 286–630 | `[CUT]` los cinco estados para la suma gráfica: mineral molido + mercurio = pella; cuenco; piña | `0862b8d2-efa1-4360-b822-4db7a556ea7b` | 2 | sin cotejo de detalle. Hoja `EXP/hojas/amalgama-hoja.png` | hecha |
| 23 | `H5/locaciones/juicio-residencia.jpg` (original en `originales/`) | 2688 × 1520 | `[BG]` sala de audiencia: estrado con dosel, mesa con paño verde, juez y escribano en silueta sin rostro | `ef488b8d-ce6d-4339-91be-afb18932a1ed` | 2 | sin cotejo de detalle (tapices, crucifijo, baranda). Los **fajos** ya existían: `EXP/utileria/fajo-billetes.png` y `fajo-clip.png` | hecha |
| 37 | `H5/fig-acreedores-lima.png` (original `EXP/hojas/acreedores-lima-original.png`) | 2688 × 1512 | `[CUT]` grupo de nobles y mercaderes de Lima de hacia 1790 señalando hacia la izquierda, uno con un papel | `5775b324-2af2-431a-8037-8b059e782ed1` | 2 | sin cotejo de detalle (casacas, pelucas, vestido). Son figuras con rostro genérico, no personas reales | hecha |

### Descartadas (se pagaron; no se usan)

| Pieza | Job | Cr. | Por qué |
|---|---|---|---|
| Mapa, primera versión | `41250282-7cdc-4116-9bb0-44a068acf027` | 3,25 | Mi base traía una línea horizontal falsa (un polígono que cruza el antimeridiano) y la boca del Amazonas; el modelo las calcó. Se corrigió la base y el encuadre |
| Cuervo espía, primera versión | `f877c6c0-91c4-443d-b0ea-bdd5926114d7` | 2 | Un cuadro con ceño (el cuervo no frunce, §4) |
| Gato thug guiño, primera versión | `b9a08941-5b56-47e5-9e50-fe4988e1914f` | 2 | El ojo quedó flotando en la frente |
| Recorrido, panel 2, primera versión | `6ad9a0b0-85c2-4d92-b1a7-c40437f8b9ed` | 3,25 | El camino quedó unos 190 px más arriba que en los paneles 1 y 3: no empalmaba |

### Lo que no se generó y por qué

- **Castelldosrius** (nota 13): ya hay medallón.
- **Fajos de billetes** (nota 23): ya existen en `EXP/utileria/`.
- **Retrato de Escobedo** (nota 36): no se encontró ninguno; va silueta.
- **Las notas de posición, animación, guion y voz** (3, 5, 6, 10, 18, 21, 22, 25, 27, 28, 30, 32, 33, 39–42, 44) no piden imagen nueva.
- **Nota 45** (barco azul hacia la derecha): es un volteo en Remotion; el fondo para lo que queda en negro son las capas de `playa-noche`.

### Avisos para quien arme las escenas

- El mapa abarca también lo que no era del virreinato en cada fecha: **Quito pasó al virreinato de Nueva Granada en 1739**. Si el mapa se rotula «virreinato del Perú» en 1735 o en 1758, la frontera hay que dibujarla en Remotion y cotejarla.
- Los lados `izq`/`der` de las mascotas son espejos: el gato y el cuervo son simétricos, no se nota.
- Las monedas de oro son para la mula del reparto como pide la nota 35; el reparto se cobraba en pesos de plata: si eso importa, decidirlo en guion.

## Para pasar a `fuentes.md` (mismo formato)

### Recursos de la v5 (3 de diciembre de 2026)

**Modelo:** `gpt_image_2_6` vía Higgsfield, calidad `high`, `2k` (2 créditos) y `4k` (3,25). **Créditos:** 107,25 por diferencia de saldos (43 generaciones, 4 descartadas; tope 160). **Licencia:** términos de Higgsfield para las salidas de `gpt_image_2_6` en el plan Plus de la cuenta del canal [VERIFICAR antes de publicar], como el resto del expediente. **Procedencia:** generadas por nosotros a partir de texto y de nuestras propias hojas; tres medallones son redibujos de retratos de dominio público (abajo); el mapa calca la costa de Natural Earth (dominio público). Piezas cortadas con `recortar_v5.py`. Imágenes fuera de git, en R2.

| Archivo | Nota A4 | Job | Cómo se hizo | Procedencia, licencia y revisión |
|---|---|---|---|---|
| `H5/mapas/mapa-virreinato-peru.jpg` | 1 | `e60e537b-c88b-4072-88b1-3045768f92be` | Imagen a imagen sobre una base nuestra | Base: costa de Natural Earth 1:50m vía el paquete `world-atlas`, dominio público. Coincidencia con la costa real 0,965. Sin texto ni fronteras |
| `RET/medallon-felipe-iv.png` | 9 | `f3b78e20-0d40-4009-b92c-fd425709941e` | Redibujo de retrato | Diego Velázquez, «Felipe IV en Fraga», 1644, Frick Collection. Wikimedia Commons, «File:Philip IV of Spain - Velázquez 1644.jpg», dominio público |
| `RET/medallon-felipe-v.png` | 7, 9 | `58856302-0b83-494a-ba3d-1e0f5d61c57b` | Redibujo de retrato | Jean Ranc, «Felipe V», 1723, Museo del Prado. Wikimedia Commons, «File:Felipe V de España.jpg», dominio público |
| `RET/medallon-tupac-amaru.png` | 34 | `65409818-63eb-4479-8759-565ecdc87f17` | Redibujo de acuarela | Anónimo, acuarela de c. 1784–1806, póstuma. Wikimedia Commons, «File:Acuarela de Túpac Amaru II crop.jpg», dominio público. En pantalla: RECREACIÓN, «sin retrato de época» |
| `H5/medallon-silueta-*.png` (6) | 20, 23, 31, 36 | `78f81a29-f723-4716-9e23-f36147f1a7ac` | Texto a imagen con nuestra hoja de siluetas | Siluetas sin rostro. sin cotejo de detalle |
| `EXP/mascotas/gato/gato-thug-*.png` (3) | 16 | `f06d92d3-…` · `2edc8bd9-…` · `582b7c06-…` | Texto a imagen con la hoja del gato | Mascota del canal |
| `EXP/mascotas/{cuervo,gato}/ciclos/*.png` (76) | 2, 4, 8, 11, 29, 38 | `9063ed14-…` · `a4cc5953-…` · `fa71c198-…` · `bc4c68f1-…` · `1ac4154b-…` · `eea0d7bb-…` · `a2f66476-…` · `1f519a3c-…` | Texto a imagen con las hojas de las mascotas; espejos por programación | Mascotas del canal |
| `EXP/recortes/contrabando-*.png`, `corona-real.png`, `bolsa-monedas-cargo.png`, `nombramiento-sello.png`, `silla-cargo.png`, `guerra-europa.png`, `barras-plata-*`, `barra-plata-suelta-*`, `monedas-oro-*`, `moneda-oro-*` | 12, 14, 17, 19, 35 | `25a41f7d-…` · `96feba9f-…` · `1c493f38-…` · `eb35bf6c-…` | Texto a imagen con nuestra hoja de recortes | sin cotejo de detalle |
| `H5/capas/**` | 15, 19, 29, 43, 45 | ver tabla de arriba | Texto a imagen; repetibles y versiones de noche por programación | sin cotejo de detalle |
| `EXP/barcos/lancha-fardos-remada-*.png`, `EXP/escenarios/reparto/mula-ciclo-*.png`, `EXP/escenarios/mineria/{mineral-molido, gota-mercurio, pella-amalgama, amalgama-en-cuenco, pina-esponjosa}.png` | 15, 19, 26, 29, 35 | `29343541-…` · `0c761d74-…` · `0862b8d2-…` | Texto a imagen | sin cotejo de detalle |
| `H5/locaciones/recorrido-mina-almacen.jpg` | 24 | `6d2d2059-…` · `fe401292-…` · `b35f82e2-…` | Tres paneles empalmados por programación | sin cotejo de detalle |
| `H5/locaciones/juicio-residencia.jpg`, `H5/fig-acreedores-lima.png` | 23, 37 | `ef488b8d-…` · `5775b324-…` | Texto a imagen | Figuras genéricas, no personas reales. sin cotejo de detalle |

Los ids completos de cada job están en la tabla principal de este archivo.
