# Inventario de recursos para los shorts del Ep. 1 («La plata y el mercurio»)

2026-12-11 · a pedido de Karma («¿No hay más recursos en R2? Un mapa del Perú nos falta»). Sin git y sin render de video.
Fuentes del inventario: `recursos/manifiesto.json` (2218 archivos), el disco, `src/`, `musica/BIBLIOTECA.md`, guiones `guiones/v2/S01–S11` y `v3/S06`.

Abreviaturas: `V/` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/` · `C/` = `public/compartido/imagenes/expediente/` ·
`P1/`, `P2/`, `P3/` = `public/videos/00{1,2,3}-…/imagenes/` · **D** en disco · **R→D** bajado hoy de R2 · **R** solo en R2.

## 0. Qué se hizo

- **Bajado de R2: 80 archivos seleccionados (77 nuevos, 3 ya estaban), 0 problemas, todas las huellas sha256 iguales al
  manifiesto.** Se usó un script de selección (lista de rutas, mismo endpoint y mismo `curl` que `scripts/recursos.mjs`) porque
  `bajar` solo filtra por `--video` (nombres de `escenas.json`) o baja el bucket entero (~5 GB). **`recursos/manifiesto.json`
  no cambió** (comparado byte a byte con la copia previa): no hay `manifiesto_diff.txt` ni hubo que restaurarlo.
- Lo del Ep. 1 (005) ya estaba entero en disco: 227 de 227 archivos.
- Hojas de contacto (JPG < 1 MB, revisadas a ojo): `01_mapas` · `02_locaciones` · `03_figuras` · `04_objetos_mineria` ·
  `05_documentos` · `06_rostros` · `07_siluetas_medallones` · `08_texturas_capas` · `09_hojas_bocetos`. Las de `../contactos/`
  (anteriores) siguen valiendo para las ventanas 9:16 de las locaciones.
- `mapa_prototipo.mjs`: genera el mapa vertical de prueba de `01_mapas.jpg` (d3-geo + world-atlas, ya instalados).

## 1. Mapas

| Ruta | Qué muestra | Tamaño | Estado | Sirve para | Juicio |
|---|---|---|---|---|---|
| `V/mapas/mapa-virreinato-peru.jpg` (y `-original.png`, 18,7 MB) | Mapa «antiguo» ilustrado, Andes en perfil, Titicaca, mar rayado, sin texto ni fronteras. 3312 × 2480, **equirrectangular**, encuadre lon −92…−53, lat 4,25…−25 | 3,5 MB | D | S1, S2 (Quito), S7, S10 (Huancavelica), S6 (Lima) | **Usable con cuidado.** Costa calcada de Natural Earth 1:50m (IoU 0,965, `medidas_v5.json`), píxeles de 11 ciudades ya medidos (Lima 1270,1382 · Huancavelica 1446,1445 · Cusco 1701,1507 · Potosí 2229,2020 · Callao · Pisco · Tinta · Arica · Quito · Guayaquil). Origen en `fuentes.md` l. 744 y 997: Higgsfield `gpt_image_2_6` imagen a imagen sobre base propia; **licencia Higgsfield [VERIFICAR antes de publicar]**, como todo el expediente. Problemas: es 4:3 (en 9:16 hay que recortar a ≈ 1400 px de ancho → ampliar ×1,3 para llenar 1080 de ancho; se ablanda); las montañas y el lago son invención del modelo (ARB2-5: «costa y cordillera a mano = geografía sin fuente»). |
| `public/videos/003-la-deuda-defraudada/vectorcraft/mapa-peru.svg` | Silueta **del Perú actual** (un solo `path` M/L/Z), 1920 × 1080, fondo azul | 37 KB | git | — | **No sirve para 1750.** Es la frontera republicana (incluye Tacna, Loreto; excluye Quito, Potosí, Charcas). Origen: Natural Earth 1:10m vía world-atlas 2.0.2 (dominio público), según `laboratorio/muestras/15-islas-y-el-pais/geografia.json`, que ya advierte «no un mapa de las fronteras de 1850». No figura en `005/fuentes.md`. |
| `laboratorio/muestras/15-islas-y-el-pais/` (`mapa-inline.json`, `recorrido/peru.jpg`, `GeografiaIntro.tsx`) | Zoom Perú → Pisco por `viewBox` | — | git | Técnica (zoom sin raster gigante) | La técnica sí; la silueta no (la misma de arriba). |
| `P3/chatgpt/fondo-mapa-ruta-1825.png` | Atlántico «antiguo» con ruta punteada América–Europa | 9,5 MB | R→D | S11 como mucho (ruta a Londres) | Ilustración ChatGPT, sin cotejo. No es un mapa del Perú. |
| `laboratorio/resultados/05-mapa-documento/` | Mapa documento (Puno) | — | git | — | Otro tema. |
| `V/../bocetos/0-2.png`, `0-4.png` | Bocetos a lápiz de mapa | 2 MB | D | — | `direccion_v2` §8: los bocetos no se usan. |

Código ya hecho para mapas (todo Natural Earth, dominio público, por `world-atlas`, sin red):
`src/components/expediente/MapaPapel.tsx` (**el más cercano a lo que hace falta**: costas 1:50m, Mercator ajustado a un encuadre,
**sin fronteras a propósito**, lugares con punto, rótulo y latido; acepta además el mapa ilustrado como `src`; lo usa `Mesa`),
`graficos/MapaLugar.tsx` (país por código ISO + zoom a un lugar; dibuja frontera actual: no), `graficos/Mapa.tsx` y
`escenas/MapaRutas` (rutas en arco, Natural Earth; encuadre mundial), `graficos/SiluetaPais.tsx`, `ViajeLamina.tsx`,
`LugarLamina.tsx`, `RosaDeLosVientos.tsx`, `Globo.tsx`. Casi todos están medidos para 1920 × 1080: en 9:16 hay que pasarles
`w = 1080, h = 1920` (MapaPapel ya lo acepta) o reescribir sus constantes.

## 2. Locaciones y fondos (`02_locaciones.jpg`)

| Ruta | Qué muestra | Tamaño | Estado | Short |
|---|---|---|---|---|
| `V/locaciones/*.jpg` + `originales/*.png` (21) | almacén del azogue, bocamina Santa Bárbara, casa de fundición, costa de Pisco, horno de desazogar, ingenio, juicio de residencia, Londres-imprenta, obraje, playa noche, pueblo de puna, Quito, recorrido mina→almacén (1-2-3), refinación noche, Consejo de Indias, tambo, Tinta, villa de Huancavelica | 1,8–7 MB (jpg), 10–18 MB (png) | D | S6 (horno, recorrido, refinación, fundición), S1/S7 (villa Huancavelica, bocamina), S5/S7 (residencia), S8 (playa noche), S4/S8/S9 (Consejo), S9 (Tinta) |
| `V/bg-carcel.png`, `bg-mina-interior.png`, `derrumbe-1…4` | cárcel, galería, derrumbe en 4 cuadros | 7–11 MB | D | S8 (cárcel de Alasta, nunca Ulloa), S1 |
| `V/callao-puerto.png`, `cuzco-1780.png`, `lima-plaza-colonial.png`, `pueblo-andino.png`, `quito-volcan.png` | ciudades | 5–7 MB | D | `direccion_v2` §8 los descarta para shorts; reserva: S9 (Cuzco), S3/S4 (Lima) |
| `P1/higgsfield/bg-huancavelica.png`, `capas/huancavelica-montes.png`, `bg-andes.png` | Huancavelica con bocaminas y humo; Andes con terrazas | 4–7 MB | **R→D** | S1, S6, S7: alternativa a `villa-huancavelica` (estilo grabado del Prólogo) |
| `P1/higgsfield/bg-mar-panoramico.png` | mar abierto | 3,6 MB | **R→D** | S2 (los papeles al mar) |
| `P2/higgsfield/fondos/*.jpg` (lima-desde-rímac, real-felipe-desde-mar, mar-franja, arequipa-volcán-camino, valle-costa-central, bahía-desierta) | paisajes de los años 1820 | 1,4–3 MB | **R→D** | Con cautela: S8 (mar), S11 (Lima, Real Felipe). El Real Felipe se construyó de 1747 a 1774 [VERIFICAR fechas antes de usarlo] |
| `P3/chatgpt/fondo-archivo.png`, `fondo-mesa-historiador.png`, `fondo-mesa-expediente.png`, `fondo-callao-noche.png` | estante de archivo, mesa del historiador, mesa de madera, Callao de noche | 4–8 MB | D / R→D | S10 (la cuenta del historiador), S1 (legajo) |

## 3. Figuras v7 (ciclos con alfa, `03_figuras.jpg`)

| Ruta (`C/figuras/v7/`) | Cuadros | Estado | Short | Nota |
|---|---|---|---|---|
| `recua-plata-pina/` | 12 | D | S6 (ya en v3), S11 | La recua de la ruta |
| `mula-camina/`, `mula-terca/` | 12, 8 | D | S6, S11 | |
| `mitayo-carga/`, `mitayo-barreta/`, `trabajador/` | 12, 8, 8 | D | S1 (trabajador libre), S5, S9 | `fuentes.md` l. 793: genéricas, ropa sin cotejo |
| `comerciante-lima/`, `criollo-a-juez/`, `criollo-baston/`, `criollo-libro/`, `criollo-papel/`, `criollo-senala/`, `comprador-1633/` | 6 c/u | D | S3 (1633, venta de cargos), S5 (juez), S6 (comerciantes de Lima) | |
| `arriero-camina/` | 8 | **R→D** | S6, S11 (ruta) | De la hoja del Ep. 2; ropa genérica |
| `trabajador-barreta/` | 8 | **R→D** | S1, S5 | Torso desnudo, Ep. 3 |
| `escribano-copia/`, `funcionario-aprueba/` | 8 c/u | **R→D** | **No** | Levita del siglo XIX (Ep. 3): anacrónicos para 1750 |
| `P2/higgsfield/recortes/figuras/recua-mulas-plata-pina.png`, `arriero-espaldas.png` | fijas | D | S6, S11 | |
| `V/fig-mitayos.png`, `obj-mulas.png`, `fig-acreedores-lima.png` | grupos | D | S5, S6 | |
| `C/escenarios/reparto/mula-ciclo-1…6`, `mula-cajones`, `mula-sacos`, `mula-telas`, `mula-frente` | 6 + 4 | D | S5 (reparto) | |
| Resto de `figuras/v7` (chino, guanay, gato y cuervo arrastrando bolsa, vales, bonos, preso-carretilla, esclavizado-barreta…) | — | R | No | Son del Ep. 2/3 o mascotas |

## 4. Objetos de minería, plata y carga (`04_objetos_mineria.jpg`)

| Ruta | Qué | Estado | Short |
|---|---|---|---|
| `C/escenarios/mineria/` (11): mineral-molido, amalgama-en-cuenco, pella-amalgama, pella-en-paño, piña-esponjosa, campana-barro, badana-en-red, gota-mercurio, barra-marcada, punzón-martillo, quintales-azogue | cadena entera de la amalgama, con alfa | D | **S6** (núcleo), S1 (azogue), S10 |
| `V/obj-plata-pina.png`, `V/v8/` (alforjas, arca-caja-real, botija, carta lacrada/abierta, copia-con-nota, fardo de obraje, orden real, pila de pesos, saco) | | D | S6, S7, S8, S5 |
| `P1/higgsfield/obj-mercurio.png` (frasco «Mercurius»), `obj-barras-plata.png` | | D | S1, S6 |
| `C/recortes/` plata: barra-plata, barras sueltas/apiladas/muro/pila, cajón de barras, plata-piña-cono, frasco-azogue, badana-azogue, horno-azogue, moneda(s) de plata, bolsa(s), llave-caja-real, corona-real, contrabando (barriles, botellas, cuchillería, encajes, loza, telas), casa-corregidor, vara-corregidor, silla-cargo | estilo recorte (borde blanco) | D | S1 (barras «el día de su santo»), S3 (silla-cargo, corona), S4 (contrabando francés), S5 (vara), S6, S10 (muro de barras) |
| `C/escenarios/carga/` (barrilito, cajón, cofre-chico, fardos, tonel), `remate/` (mostrador, sillón-virrey) | | D (2 R→D) | S3 (remate del cargo, sillón), S6 |
| `P3/chatgpt/obj-30-plata-pina`, `obj-29-barra-plata`, `obj-31-balanza`, `obj-27-moneda-plata`, `obj-50-cofre-caudales` | ChatGPT, más grandes (5–8 MB) | **R→D** | Reserva; la balanza para S6 (quinto) si no se dibuja |
| `C/utileria/` (fajo de billetes, manos que reciben monedas, mano tendida, puros, anillos…) | | D | S7 (soborno, `direccion_v2`: «solo sobre quien el libro da por responsable»). El **fajo de billetes es anacrónico** para 1750 |

## 5. Documentos y papeles (`05_documentos.jpg`)

| Ruta | Qué | Estado | Short |
|---|---|---|---|
| `V/libro-manuscrito.png`, `V/libro-londres-1826.png` | el informe manuscrito y el impreso de 1826 | D | S2, S11 |
| `C/recortes/` papeles: legajo-secuestro, libro-cuero, libro-pergamino, libro-abierto, nombramiento-sello, pliego abierto/lacrado, pagaré, papeles-deuda, recibo-préstamo-forzoso, sello-lacre, sobre-apretón, pluma-tintero, lupa, reloj | | D | S1 (legajo, folio 1), S3 (nombramiento), S8 (pliego, carta), S11 (préstamos) |
| `P3/chatgpt/obj-26-legajo-atado`, `obj-25-cuaderno-manuscrito-abierto`, `obj-16-sello-papel-sellado`, `textura-papel-grabado` | | **R→D** | S1, S2. El sello de papel sellado es **republicano** (escudo del Perú): no |
| `P1/higgsfield/libros/libro-historia-corrupcion.png` | el libro de Quiroz | **R→D** | S10 (la cuenta del historiador) |
| `C/recortes/bono-londres.png`, `billete-gobierno.png`, `cuerpo-levita.png`, `lentes-oscuros` | | D | No (otra época o tono) |

## 6. Rostros y siluetas (`06_rostros.jpg`, `07_siluetas_medallones.jpg`)

| Ruta (`C/expresiones/v7/`) | Expresiones | Estado | Short |
|---|---|---|---|
| `ulloa/` (acusado ×8, firme ×8) | | D | S1, S2, S7, S8, S11 |
| `amat/` (cobra ×8, furioso ×8, venganza ×8) | | D | S7, S8 |
| `castelldosrius/` (8) | | D | S4 |
| `jorge-juan/` (4) | | D | S2 |
| `pezuela/` (4) | | D | S11 (acta de Pezuela) |
| `felipe-iv/` (4) | | **R→D** | S3 (1633 cae en su reinado; usarlo solo si el guion lo nombra) |
| `felipe-v/` (4) | | **R→D** | S4 **no** (el guion v2 lo saca de pantalla, ENSENAR-5c); reserva |
| `guirior/` (4, dos ya estaban) | | R→D | S9 si entra el virrey de 1777 [según guion] |
| `la-serna/` (4) | | R→D | S11 como reserva |
| `C/expresiones/amat-furioso.png`, `amat-mano-extendida.png`, `ulloa-agobiado.png` | versiones grandes | D | |
| `V/siluetas-v7/` (46 medallones: Aguirre, Alasta, Aponte, Areche, corregidor ×8, cura ×4, curaca ×4, Escobedo, Espinosa, fiscal Ríos, Holgado, intendente ×3, juez ×8, Mesía, Vega ×2, viejo minero ×2), `V/v8/medallon-silueta-alasta-libre/preso`, `beranger` | | D | S1 (Vega), S5 (corregidor, juez, curaca), S8 (Alasta), S9 (Areche, Escobedo, intendente, curaca), S7 (jueces) |
| `C/hojas/v7/sil-corregidor-hoja`, `sil-cacique-cura-hoja`, `sil-reforma-hoja`, `sil-jueces-hoja` | hojas fuente de las siluetas | R→D | Solo para recortar una pose que falte |

## 7. Texturas, corcho y capas (`08_texturas_capas.jpg`)

`public/compartido/texturas/` (papel, grano 0–5, cáustica; git) · `C/corcho/` (fondos, mosaicos, chinches, cartulinas; D) ·
`V/capas/` (costa-día, playa-noche con luna y reflejos, nubes día/noche ×6, obraje, Londres; D): paralaje de S8 (playa noche) y S2 (mar).
`P3/chatgpt/textura-papel-grabado.png` (R→D).

## 8. Sonido

- **Ambientes** `public/compartido/audio/ambiente/higgsfield/` (git, 26): 01 viento de puna, 03 plaza de Lima 1707, 04 costa
  de Pisco, 05 playa noche, 06 interior de mina, 07 horno de desazogar, 08 fuego clandestino, 09 ingenio, 10 sala del Consejo,
  11 obraje, 12 imprenta (Londres), 13 tono de sala, 14 murmullo de juicio, e2-08 recua de mulas, e2-09 muelle de noche, e2-07
  alta mar, `bucles.json`. Más `ambiente/` (agua, ciudad, cuarto, mar, viento).
- **Efectos** `sfx/higgsfield/` (88): 16/56 barras de plata, 17 monedas, 23 mercurio, 24 siseo, 25 llama, 26/46 punzón, 27 reja
  abre/cierra, 28 tachón, 29 martillo de remate, 33 hojas ×6, 34 chinches, 36 pluma ×4, 37 sello ×4, 45 derrumbe, 47 rebuzno,
  52 quintales de azogue, 53 barreta ×3, 54 pella en paño, 55 muela de molienda; y `sfx/` (golpe, hoja, lápiz, sello, monedas,
  tic, campana, saco…). Todo en git, 40 MB; no está en R2.
- **Música:** solo existen en disco los montajes por escena del episodio (`public/videos/005-…/musica/sNN-m3*.mp3`, más
  a1/a3/a4/a5/m2) y los del Ep. 2 (`002-…/musica/sNN-m4.mp3`); el S6 v3 se armó con ellos. **Los WAV de la biblioteca A
  (`ep1-tension_v2`, `respiro_v1`, `recorrido_v1`, `golpe_v1`, `rebelion_v1`, `cierre_v1`, `serie-mascotas_v1`,
  `ep2-recorrido_v1`) y sus stems no están ni en disco ni en R2** (`musica/suno/` no existe en esta copia). En R2 solo hay
  música del Ep. 3 (`003-…/musica/suno/ep3-*`, color de 1850: no sirve).

## 9. Componentes de código que sirven en 9:16

- **Ya verticales:** `src/shorts/piezas.tsx` (Portada, Ficha, Cifra, Unidades, Línea, **Ruta** (dos lugares y un arco, «mapa
  esquemático»), Persona, Cita, Palabra, Barras, Cadena, Lámina, Final, Serie, Sello, Camino, Cruz); `src/shorts/tinta/`
  (Foja, Banda, Flechas, Rótulo, Trazos, Pegados, SubtítulosFoja y el mundo de S6: Caudal, HornoCorte, LibroRey, Molienda,
  Formas, PalabraClave, cámara); `src/shorts/ep1/S06v3.tsx`.
- **Adaptables** (hoy 1920 × 1080 o con constantes de 16:9): `expediente/MapaPapel` (acepta `w`, `h`: el candidato del mapa),
  `expediente/Acta`, `Flecha`, `Linea`, `Recorte`, `Foto`, `Recreacion`, `Utileria`; `graficos/GotaMercurio` (gota → barra),
  `LibroContable` (12 constantes de 16:9), `Balanza` (S6 quinto), `Cordillera` (4 constantes; dibuja relieve a mano: ver
  ARB2-5), `Sello`, `Vale`, `BarraUnidades` (S10), `LineaDeTiempo`, `Pluma`, `LibroHojeable`, `RosaDeLosVientos`;
  `texto/Ficha`, `Renglones`, `TrazoRojo`, `Cifras`, `Odometro`.

## 10. Huecos que de verdad faltan

1. **Mapa del Perú de 1750 vectorial y vertical.** No existe. Lo que hay es la silueta del Perú de hoy (inservible) o un
   mapa ilustrado 4:3 sin licencia cerrada. Se arma con código (abajo); no hace falta generar imagen.
2. **Música de la biblioteca A en WAV** (o MP3 enteros): sin ella cada short reutiliza recortes del montaje del episodio, con
   sus cortes y su voz pensada para 16:9. Hay que subirlos a R2 (o a `musica/suno/`) desde donde los tenga Gerson.
3. **Fuente para la ruta del azogue.** Ningún `fuentes.md` del episodio dice por dónde viajaba el azogue (Huancavelica →
   puerto → Arica → Potosí): hoy sería un [VERIFICAR]. Tampoco ningún short la nombra (Potosí, Arica y Chincha no salen en los
   guiones v2/v3); solo hace falta si se decide mostrarla.
4. **Rostros sin v7:** Vega, Areche, Escobedo, Alasta, Túpac Amaru (hay `C/hojas/v7/tupac-a…f`, una en disco) solo tienen
   silueta. Coherente con `direccion_v2` §10 («a una persona real sin rostro v7 no se le dibuja la cara»): no es hueco a llenar
   sin pedido.
5. **Lima colonial vertical:** `lima-plaza-colonial` y `lima-desde-rimac` (1820) son 16:9 y `direccion_v2` §8 los descarta;
   S6 v3 resolvió Lima como disco en un esquema. No hace falta otra lámina.
6. **Licencia de Higgsfield** para todo lo generado: sigue [VERIFICAR antes de publicar] en `fuentes.md` l. 740.

## 11. Plan del mapa vertical animable

**Base.** Natural Earth por `world-atlas` 2.0.2, ya instalado (dominio público; licencia ya escrita en `fuentes.md` l. 395 y
744): `land-10m.json` para las costas (1:10m, nítida a 1080 px de ancho; la 1:50m de `MapaPapel` alcanza si el mapa no se
acerca más de ×3). Proyección Mercator con `fitExtent` a 1080 × 1920 (`mapa_prototipo.mjs`), dibujada como `<path>` en SVG:
se anima con `strokeDashoffset` (la costa se traza), se acerca cambiando el `viewBox` (técnica de la muestra 15) y no pesa.
Componente: extender `MapaPapel` (ya tiene `w`, `h`, lugares con `en`, latido del principal, `apaga` para el zoom) en vez de
escribir uno nuevo; agregarle la ruta en arco de `Mapa.tsx` (`arco()`) y la costa 1:10m como opción.

**Encuadres probados (`01_mapas.jpg`):**
- **Centro** `[-80, -19.5, -68.5, -3]` (medido): Lima (278, 1025), Huancavelica (472, 1096), Chincha (363, 1157), Cuzco
  (754, 1167) y Tinta (808, 1227, en el borde de la franja de texto y 340–1220); Arica (910, 1652) cae bajo la interfaz y
  Quito fuera de cuadro. Mucho mar vacío arriba: conviene bajar el norte a ≈ −6 para subir las ciudades ≈ 250 px. Es el de
  S1, S6, S7, S9, S10.
- **Panamá–Lima** `[-86, -15, -70, 11]` para S8 (la carta de Panamá): Panamá arriba (y ≈ 210), Quito al medio, Lima abajo
  pero dentro de la zona de la interfaz (y > 1500): hay que subir el encuadre ≈ 300 px o empezar arriba y bajar la cámara.
- Potosí queda en x > 900 en cualquier encuadre que muestre bien Lima: si un short lo necesitara, la cámara viaja a él.

**Ciudades** (coordenadas ya usadas en el episodio, `recortar_v5.py` y `escenas.json`): Huancavelica (−74,97, −12,79) en rojo,
principal; Lima (−77,04, −12,05) y Callao; Cuzco y Tinta (S9); Quito (S2); Panamá (S8). Solo las que dice la voz de ese short,
cada una con su palabra (±0,5 s). Lima y Callao están a 8 px a esta escala: se rotula una sola («Lima»).

**Rigor (1750 no es el Perú de hoy).**
- **Sin fronteras**, ni las de hoy ni inventadas (regla ya escrita en `fuentes.md` l. 395 y en `MapaPapel`). El virreinato de
  1750 ya había perdido Nueva Granada (1739) y aún tenía Charcas (Potosí) hasta 1776 [VERIFICAR fechas con fuente antes de
  escribirlas]: dibujar ese límite pediría una fuente cartográfica que no tenemos.
- Rótulo de región, si hace falta, «VIRREINATO DEL PERÚ · 1758» como título, no como área coloreada.
- **Sin cordillera dibujada a mano** (ARB2-5). Si se quiere relieve: un DEM con licencia libre (Natural Earth «Shaded Relief»
  o SRTM, ambos de dominio público) [VERIFICAR descarga y peso], o el mapa ilustrado de fondo, con el rótulo RECREACIÓN.
- La ruta del azogue solo con fuente; mientras tanto, «esquema, no a escala» (como S6 v3) o ninguna ruta.
- Al pie, la atribución corta: «Costa: Natural Earth (dominio público). Posiciones orientativas».
- No ubicar la amalgamación en Huancavelica: allí se sacaba el azogue; la plata se beneficiaba en las minas de plata (ARB2-5).

**Paso siguiente sugerido (no hecho):** una muestra de laboratorio de 5 s (`laboratorio/`) con `MapaPapel` a 1080 × 1920,
costa 1:10m que se traza, Huancavelica que late y el zoom por `viewBox`; medir cuadros con la rejilla 9:16 de `direccion_v2` §4.
