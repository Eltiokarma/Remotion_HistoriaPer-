# Shorts del Ep. 1 «La plata y el mercurio»: dirección v1 (propuesta)

2026-12-11 · 1080×1920 · 30 fps · 60 a 120 s por short.
Voz: la ya grabada (`public/videos/005-la-plata-y-el-mercurio/voz/s00–s10.mp3`; frases en `videos/shorts/banco_tomas.md`). No hay imágenes nuevas.
Propuesta: la aprueban `direccion-historia` y `diseno-y-animacion` antes del guion.
Las hojas de contactos están en `videos/shorts/ep1/contactos/` (01–08).
Rutas: `V/` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/`; `C/` = `public/compartido/imagenes/expediente/`.

## 0. Diagnóstico y ángulo propio

La primera tanda eran tarjetas de texto sobre negro, con la mitad inferior vacía. Faltaba un mundo visual.

**Ángulo: «la foja».** El teléfono es un papel parado, y cada short es un folio del mismo legajo. Lleva tres marcas fijas: el número de folio («f. 5»), la rúbrica y, arriba, el riel del tiempo. Sobre la foja se **dibuja en tinta, en vivo**, la relación: flechas tipificadas, procesos, cuentas y rutas. La imagen de Higgsfield entra como **prueba pegada** (una lámina con cantos y una sombra corta); a veces la cámara entra en ella. El **negro se reserva para el golpe**: la oración clave, la cruz y el silencio. Block: afinidad (papel), contraste (imagen) y máximo (negro, escaso).

**Firma: la gota de mercurio.** Es el único líquido del canal (aplastamiento 0,12, con temblor) y hace de bisagra por coincidencia de forma: gota → piña, piña → moneda. Aparece como mucho dos veces por short.

**Fuera:** deslizar y fundir, Ken Burns sin motivo, emojis, confeti.

## 1. Lenguaje visual

| Capa | Qué es | Por qué | Peso |
|---|---|---|---|
| **Foja** | Papel #ede4d3 con grano 0,12, un margen a lápiz y el folio | Las 11 flechas del expediente son tintas para papel. Sobre negro, el almagre da 1,83:1 y el añil 2,65:1 | Quieta: es el marco estable que permite atribuir el movimiento a lo que se dibuja |
| **Tinta SVG** | Flechas, procesos, contadores, rutas, siluetas a pluma, la cruz | Es la cuenta y la relación: tiene que ser exacta y rotulable | Se escribe (`ligero`/`natural`); nada rebota |
| **Grabado** (PNG con alfa) | Cuenco, paño, piña, barra, carta | Es el «qué» material | Cae con el aplastamiento de su material: papel 0,025, metal 0, mercurio 0,12 |
| **Lámina** (locación) | Una ventana 9:16 o un recuadro pegado | Es la prueba del lugar | Cámara `solemne`/`pesado`, con motivo |
| **Negro** #1c1b19 | La oración clave, el silencio, la muerte | — | Nada se mueve |

**Cómo conviven.** Imagen y tinta van **lado a lado**, cada una en un tercio, nunca en el mismo píxel. La única excepción es SF1: la tinta va sobre el horno y la lámina se desatura al 40 % con α 0,35, para que en grises gane el trazo. Personas reales: rostros v7; no se inventan rasgos.

## 2. Catálogo de piezas nuevas

| Pieza | Qué afirma | Movimiento | Supervisa |
|---|---|---|---|
| **Flecha que se traza** | Una relación con tipo, según `relaciones.ts`: dinero (lisa roja), denuncia (rayada), cargo (en L), despojo (dentada) | Se traza con `stroke-dashoffset` en `corto`/`medio`, en arco y con la punta delante. El rótulo llega al tocar el destino. Va hasta el contorno visible, no hasta la caja | arte-generativo-svg, alineacion-visual |
| **Proceso de la amalgama** | El mercurio atrapa la plata y el fuego la separa | Pasos de 900 ms con pausa estable. Cada paso deja su rastro en gris. Como mucho 3 nodos visibles | diseno-y-animacion, multimedia-learning |
| **Ruta** | Mina → fundición → almacén, y la piña que se desvía | Lo recorrido se enciende y lo que falta queda punteado. El desvío es despojo (#5a1f38), no rojo | estructura-visual-motion |
| **Cifra honesta** | 30 000 frente a 200 pesos; 2 M | Aparece entera, nunca sube desde cero | teoria-del-color |
| **Unidades a escala** | «Casi 6 de cada 10», «4 de cada 100» | 10 o 100 discos que se encienden por filas, con 40 ms entre fila y fila | diseno-y-animacion |
| **Acta** | Ulloa (añil) frente a Amat (almagre): el rostro v7 y las tres preguntas | La expresión cambia en un fundido de 8–12 cuadros, en el beat de la voz. El sello cae como papel | estructura-visual-motion |
| **Silueta a pluma** | Mitayos y veedores, sin rostro | `mitayo-carga` camina solo mientras avanza la ruta | arte-generativo-svg |
| **Lámina viva** | El lugar | Un solo movimiento: entrar (escala 1,00 → 1,08, `solemne`) o recorrer de lado | estructura-visual-motion |
| **Paralaje** | La noche de la carta desde Panamá | 3–4 capas existentes, con desplazamientos 1 : 0,6 : 0,3; solo en el respiro | estructura-visual-motion |
| **Gota** | La bisagra | Se estira al caer, se aplasta 0,12 en 2 cuadros y tiembla | arte-generativo-svg |
| **Cruz** | Una muerte (DIRECCION_DE_VIDEO §2.8) | Pequeña, en tinta, quieta | direccion-historia |

## 3. Transiciones

Ninguna va por defecto: cada corte declara cuál usa y por qué.

1. **Coincidencia de forma por la gota.** Cuando el material es el mismo (gota → pella → piña). Afirma una transformación real.
2. **Foto que cobra vida.** La lámina pegada crece hasta llenar la pantalla (`largo`, `trasladar`, escala uniforme y `clip-path`) cuando la voz entra al lugar.
3. **Viaje por el riel.** Para saltar de fecha (1758 → 1786). Si el recorrido pasa de 480 px, se hace con un fundido y un desplazamiento de 64 px como máximo.
4. **Objeto que cruza y tapa** (paño, carta, fajo). Para «mientras tanto» o para lo que se esconde.
5. **Corte a negro.** Solo para el golpe, con la cola del sonido en L. Va declarado.
6. **Cambio de foco** entre dos actas de la misma foja. Compara sin cortar.

Los cuadros que se funden quedan para dos casos: `criollo-a-juez 01–06` (I4) y el derrumbe de 1786 (`derrumbe-1…4`, de 0,5 a 0,8 s cada uno). Se prohíben el deslizar y fundir y los iris.

## 4. Rejilla 9:16 y zonas seguras

**Tercios:** x 360 · 540 · 720; y 640 · 960 · 1280. Tolerancia: ±36 px en x, ±64 px en y. **Retícula de texto:** 4 columnas de 220 px, con márgenes de 64 y medianil de 24.

| Zona | Rango | Uso |
|---|---|---|
| Riel, folio y rúbrica | y 150–230 (el folio en x 860–1000) | ≥ 34 px |
| **Texto** | x 96–900, y 260–1240 | Rótulos, actas, cifras |
| Imagen | Libre | Puede sangrar a pantalla completa |
| Subtítulo | x 140–940, y 1270–1420 | 1–2 líneas, 64–74 px |
| **Sin texto** | x > 900 en y 700–1500 (botones); y > 1500 | Solo imagen o papel |

El texto se alinea a la izquierda en x 96, o se centra sobre 540 con un medio ancho de 360 como mucho. Cada plano usa un solo esquema: A (simetría sobre 540), B (escalones en x 96/316/536) o C (masa en un tercio y contrapeso en el otro). Dos bordes que quedan a 7–48 px uno del otro son un error.

**Mínimos** (hipótesis sin teléfono): fuente 32 px α ≥ 0,75; rótulo 36–56; título 84–120; palabra clave 160–220; trazo ≥ 6 px.

Saturación: 2 nuevos, 4 encendidos, 6 visibles; 17 car./s.

## 5. Paleta y color

La del Ep. 1, con su excepción ya declarada: fondo #1c1b19, papel #ede4d3, ocre #c2a878, rojo #b3261e, verde #5e6b4e.

Contraste WCAG medido sobre el papel:

| Color | Contraste |
|---|---|
| Tinta | 13,64 |
| Almagre | 7,46 |
| Cargo | 7,13 |
| Rojo | 5,18 |
| Añil | 5,15 |
| Ocre oscuro #7d5a12 | 4,98 |
| Verde | 4,51 |

Reglas:

- **Rojo solo para la culpa** (la flecha del dinero, el soborno de 10 000) **y para el corrector** (tachón, subrayado). Apagado, para una pérdida. Nunca para el fuego: el fuego lo pone la foto.
- **Ocre claro:** falla como línea o texto sobre papel (1,82:1). Sobre papel va el ocre oscuro; el claro, solo sobre negro (7,51:1).
- **Mercurio:** #8f969c sobre negro (5,75); #5f666c como línea sobre papel (4,62).
- **Bandos:** siempre con una señal redundante, el lado (denunciantes a la izquierda, investigados a la derecha) y el rótulo.
- **Daltonismo:** rojo y ocre oscuro caen a ΔE OK 0,017 en deutan, así que se distinguen por la forma (lisa frente a hueca) y el rótulo, nunca solo por el color. Rojo y almagre caen a 0,056 en protan: el soborno nunca toca el acta de Amat; los separan 24 px de papel.

## 6. Sonido (Audiovisión 1 y 2)

El cambio de cada short: de «parece un trámite» a «era un sistema y ganó». La música sostiene la investigación; el golpe lo dan el silencio y un solo efecto.

- **Voz** a −16 LUFS. Se recorta en las pausas naturales del banco, sin cortar respiraciones. Si falta contexto, un rótulo corto; nunca una oración que imite la voz.
- **Música** de la biblioteca, continua salvo el silencio deliberado:

  | Pieza | Para qué |
  |---|---|
  | `ep1-tension_v2` (≈63 BPM, con stems) | La investigación |
  | `ep1-recorrido_v1` | Rutas y amalgama |
  | `ep1-golpe_v1` | La revelación |
  | `ep1-respiro_v1` | El respiro |
  | `s05-aprender-a-medir` | La cuenta |
  | `serie-mascotas_v1` | Solo si aparece el gato |

  El ducking va de 20 a 24 dB. Los cortes caen en tiempo fuerte: a 63 BPM el pulso dura 0,952 s (28,6 cuadros), y hay que calcularlo en código porque el desfase se acumula. Bajo la voz, el stem sin melodía (BF28).
- **Silencio** de 1,5 a 3 s por short, sobre negro. En el short de Ulloa es «y perdió» (2,35 s). Debajo queda el tono de sala (`13-tono-sala-mesa`, a −40) y no audio cero (H6).
- **Ambientes** a −30 LUFS. Cada uno entra y sale con su lámina (corte J de 12 cuadros), para que la foto pegada tenga territorio:

  | Lámina | Ambiente |
  |---|---|
  | Mina | `06-interior-mina` |
  | Horno | `07-horno-desazogar` |
  | Ingenio | `09-ingenio-amalgamacion` |
  | Consejo | `10-sala-consejo-indias` |
  | Juicio | `14-murmullo-juicio` |
  | Noche | `05-playa-noche` |
  | Puna | `01-viento-puna` |

- **Efectos:** uno fuerte por párrafo. Se sincroniza la consecuencia, no la acción (BF30): el golpe cae cuando «10 000» se asienta, no cuando sale la flecha.

  | Momento | Efecto |
  |---|---|
  | Dinero | `17-monedas` |
  | Sello | `sello` |
  | Tachón | `28-tachon` |
  | Mercurio | `23-mercurio` |
  | Vapor | `24-vapor-siseo` |
  | Quinto | `26-punzon-barra` |
  | Reja | `27-reja-cierra` |
  | Derrumbe | `21-retumbo-derrumbe` |

  `lapiz` a −36, solo en la primera flecha.

## 7. Imágenes de R2

**Se usan.** Los originales se amplían ×1,17–1,26.

| Uso | Ruta | Ventana |
|---|---|---|
| Horno, amalgama | `V/locaciones/originales/horno-desazogar.png` | x≈0,38: campana y cuenco |
| Almacén del azogue | `V/locaciones/originales/almacen-azogue.png` | Puerta, escudo, balanza |
| Bocamina | `V/locaciones/originales/bocamina-santa-barbara.png` | x 0,5 (la ventana automática falló) |
| Quinto | `V/locaciones/originales/casa-fundicion.png` | Balanza y barras |
| Ingenio | `V/locaciones/originales/ingenio-amalgamacion.png` | Rueda y pozas |
| Contrabando | `V/locaciones/originales/refinacion-noche.png` | Fardos y piñas |
| Residencia | `V/locaciones/originales/juicio-residencia.png` | Juez al centro |
| Consejo | `V/locaciones/originales/sala-consejo-indias.png` | Eje central |
| Carta, noche | `V/locaciones/originales/playa-noche.png` + `V/capas/playa-noche/` | Paralaje |
| Recorrido | `V/locaciones/originales/recorrido-mina-almacen-1/2/3.png` | Panorama de 10 640 px |
| Derrumbe | `V/bg-mina-interior.png`, `V/derrumbe-1-intacta…4-escombro.png` | Cuadros fundidos |
| Alasta | `V/bg-carcel.png` | Reja y haz de luz |
| Mapa | `V/mapas/mapa-virreinato-peru-original.png` | Huancavelica, Lima, Potosí |
| Informe secreto | `V/libro-manuscrito.png` | |
| Amalgama | `C/escenarios/mineria/`: mineral-molido, gota-mercurio, amalgama-en-cuenco, pella-en-pano, campana-barro, pina-esponjosa, barra-marcada, punzon-martillo, quintales-azogue | Cadena con alfa |
| Objetos | `V/obj-plata-pina.png`, `V/v8/carta-lacrada.png`, `V/v8/arca-caja-real.png` | |
| Rostros | `C/expresiones/v7/ulloa/`, `…/amat/`, `…/castelldosrius/` | Uno por beat |
| Figuras | `C/figuras/v7/mitayo-carga/`, `…/recua-plata-pina/`, `…/criollo-a-juez/` | |
| Utilería | `C/utileria/` (fajo-billetes, mano-recibe-monedas) | Solo sobre quien el libro da por responsable |

**No se usan:**

- Las **aplanadas V_***: llevan rótulos 16:9 quemados, quedan blandas a ×1,78 y 11 tienen una huella distinta a la del manifiesto.
- Callao, Lima, Cuzco, pueblo andino, Quito (×1,41, blandas), Londres y obraje (fuera del núcleo).
- Los bocetos a lápiz: son de otro estilo. El 0-9 (la gota) queda solo como referencia.

## 8. Style frames

**SF1 · «El mercurio atrapa la plata» (s05).** Esquema C.

- **Fondo:** la lámina `horno-desazogar` pegada en x 0–1080, y 300–1180, con sombra de 6 px. Desde el paso 2 se desatura al 40 % con α 0,35.
- **Cadena:** tres nodos sobre x 300, en y 420 · 720 · 1020 (pasos de 300). Cada nodo es un PNG de 240 px: mineral-molido → pella-en-pano → pina-esponjosa.
- **Rótulos:** en x 450, alineados a la izquierda, de 56 px.
- **Flechas:** de flujo, huecas (#7d5a12), en arco.
- **Gota:** cae de y 260 al nodo 1 y se aplasta 0,12.
- **Ritmo:** un paso de 900 ms por cada verbo de la voz; el paso anterior queda en gris. El paño suelta 3 gotas.
- **Vapor:** 6 volutas SVG `ligero` con `24-vapor-siseo`.
- **Cámara:** quieta.

**SF2 · «La piña sin quintar» (s05).**

- **Viaje:** el panorama del recorrido, a 1920 px de alto, se recorre de lado durante 6 s (`pesado`). El motivo es el viaje de la plata. Al llegar al almacén, la cámara queda quieta 2 s.
- **Riel:** en y 190.
- **Ruta:** la ruta de tinta va en y 1180 y una piña SVG avanza por ella.
- **Quinto:** en x≈540 (la fundición), una flecha de cargo en L sube a «QUINTO REAL · la décima».
- **Desvío:** una segunda piña baja por una flecha de despojo dentada hasta un recuadro de `refinacion-noche` (x 96–620, y 860–1200).
- **Tachón:** rojo sobre «QUINTO», con `28-tachon`, cuando la voz dice «sin quintar».

**SF3 · «Ulloa contra la red» (s06).** Esquema A sobre 540.

- **Actas:** a la izquierda, Ulloa (x 96–500, añil, `ulloa-acusado-02-golpe` de 360 px en y 360–720); a la derecha, Amat (x 580–900, almagre, `amat-venganza`), con el mismo borde superior y el mismo tamaño.
- **Preguntas:** las tres, en y 800–1000, desde x 96, de 44 px.
- **Denuncia:** una flecha rayada en y 560 (`medio`).
- **Dinero:** las flechas rojas de los veedores van hacia Amat; «10 000» se asienta y suena `17-monedas`.
- **Expresión:** Ulloa pasa de 02 a 07 en un fundido, cuando la voz dice «lo acusan».
- **Golpe:** negro, «…y perdió» de 110 px centrada en y 960, quieta, con 2,35 s de silencio.
- **Salida:** cambio de foco a `bg-carcel` con `27-reja-cierra` en L.

**SF4 · «La cuenta» (s09).** Esquema B.

- **Cifra:** «≈ 2 000 000 pesos al año», en x 96, y 400, de 120 px, aparece entera.
- **Gasto:** una fila de 10 discos (y 700–820) en la que se encienden 6 en ocre oscuro: «casi 6 de cada 10 del gasto (3,5 M)».
- **PBI:** una rejilla de 10×10 (y 900–1240) en la que se encienden 4 en rojo apagado: «4 de cada 100 del PBI (48 M)».
- **Bases:** las dos van rotuladas. Nada en la columna de botones.
- **Sonido:** `s05-aprender-a-medir` y un `tic` bajo por fila.
- **Cámara:** quieta.

## 9. Riesgos y decisiones de Gerson

**Riesgos:**

1. **Manifiesto viejo.** 11 aplanadas V_* de R2 no coinciden con su sha256 en `recursos/manifiesto.json`. Falta el commit del manifiesto corregido; esta tarea no usa git, y la propuesta no usa esas imágenes.
2. **Licencias.** Las de Higgsfield y Suno siguen en [VERIFICAR], y hay que resolverlas antes de publicar.
3. **Sin voz nueva.** Los cortes pueden sonar a collage. Hay que medir qué frases del banco arrancan limpias.
4. **Ampliación.** A ×1,17–1,26 pueden verse blandas: hay que revisarlas a 1:1 y preferir la lámina pegada.
5. **Daltonismo.** Los pares rojo/ocre (deutan) y rojo/almagre (protan) están mitigados en §5, pero falta simularlos sobre cuadros reales.
6. **Render.** La foja con grano y el SVG animado pesan con 4 hilos: hay que medir un short antes de hacer 8.
7. **Zonas seguras.** No se probaron en un teléfono.

**Decide Gerson:**

- (a) La foja de papel en lugar del negro.
- (b) La gota como firma.
- (c) Unos 8 shorts:
  1. Huancavelica y el acusado
  2. El informe secreto
  3. Los cargos y Castelldosrius
  4. El ciclo de abajo
  5. La mina del rey
  6. Ulloa y la red
  7. La cuenta
  8. La reforma y la herencia
- (d) El tono de sala bajo el silencio, o silencio total.
- (e) La utilería «Vox» en los shorts: sí o no.
- (f) El gato y el cuervo: el arco de tres escalones no cabe en 1 o 2 respiros.
