# Muestra 18 · Recursos del expediente (gato, cuervo, corcho, recortes)

Generados el **2026-12-01** con Higgsfield para las piezas de laboratorio de `DIRECCION_EXPEDIENTE.md`
(§1 corcho, §4 gato y cuervo, §11 recortes). Son recursos de prueba: **ninguno está aprobado por Gerson**.

- **Modelo:** `gpt_image_2_6` (OpenAI GPT Image 2.6 vía Higgsfield), 16:9, resolución `2k` (salida 2688 × 1520),
  calidad `high` (corcho: `medium`), fondo `transparent` salvo el corcho y la sorpresa.
- **Licencia:** uso según los términos de Higgsfield para el plan Plus de la cuenta del canal **[VERIFICAR]**
  (uso comercial y titularidad de las salidas de `gpt_image_2_6`). Antes de publicar, anotar en el `fuentes.md`
  del episodio que los use.
- **Referencias:** las de `videos/referencias/direccion-2026-12-01/` se miraron solo como tono. **Ninguna se subió
  a Higgsfield ni se usó como imagen de referencia** (dos llevan marca de agua de iStock). La única referencia
  subida fue nuestra propia hoja del gato, para la sorpresa.
- **Dónde están:** `historia/public/compartido/imagenes/expediente/` (fuera de git por `.gitignore`; van a R2
  con `npm run recursos:subir`, **todavía no subidos**). Evidencia liviana en git: `contactos.jpg`.
- **Recorte:** `python3 laboratorio/muestras/18-expediente/recortar_recursos.py` (desde `historia/`) corta cada hoja
  en PNG separados por componentes conexos del alfa (PIL + scipy). En la hoja de recortes 1 el borde blanco del
  frasco toca el del reloj: se corta por regiones fijas (y = 773).

## Saldo medido

| Momento | Créditos |
|---|---|
| Antes (`balance`, 2026-12-01) | 762,75 |
| Después de la tanda de 7 hojas | 749,00 |
| Después de la sorpresa | **747,00** |
| **Gastado en la primera tanda** | **15,75** (tope 20). Sin repeticiones: ninguna salida falló los criterios |
| Antes de rehacer el cuervo (`balance`, 2026-12-01) | 747 |
| Después de las dos variantes del cuervo | **743** |
| **Gastado en los ajustes** | **4** (tope 8): dos generaciones de 2; gato y rojos, por programación (0) |

Costo por imagen (cotizado con `estimate_image_cost` y coincidente con el saldo): 2 créditos (`high`, 2k),
1,75 (`medium`, 2k).

## Archivos

Ruta base: `historia/public/compartido/imagenes/expediente/`.

| Archivo | Id de generación | Prompt resumido | Créditos |
|---|---|---|---|
| `mascotas/gato-hoja.png` → `mascotas/gato/gato-{frente,perfil,tranquilo,robando,sorprendido}.png` | `c2238f21-a128-4a2a-a710-18a29f089b81` | Hoja de expresiones de un gato original en linóleo de tres tintas (ultramar, ocre, negro) + líneas blancas talladas; ojos redondos ocre con pupila negra, bigotes blancos largos, orejas en punta, cola larga en curva, de pie; frente, perfil, tranquilo, robando un pescado ocre, sorprendido; sin rojo, sin texto; fondo transparente | 2 |
| `mascotas/gato-sorpresa.png` | `cca8aef7-ae2a-4983-a0d3-f1a39a4f89f0` | Mismo gato (referencia: la hoja anterior), sorpresa de medio cuerpo sobre fondo rojo plano, ojos al doble, boca abierta con colmillos, pelo erizado; mismo grabado; sin texto | 2 |
| `mascotas/cuervo-hoja.png` (v2, vigente) → `mascotas/cuervo/cuervo-{frente,perfil,posado,ladeado,galleta}.png` | `f50e10e8-03cb-45f1-b162-19d1b95f8fe6` | Ver «Ajustes de Gerson» abajo | 2 (+2 de la variante descartada `b190bed0-1983-4531-8bba-9f0a5016498d`) |
| `mascotas/cuervo-hoja-v1.png` (primera versión, con ceño) | `04996868-28e6-4f7a-b0f2-fe61c3085ac8` | Hoja de expresiones de un cuervo original en linóleo (negro y gris oscuro) con plumas marcadas en blanco, ojo blanco con pupila chica, pico gris oscuro, patas finas; frente, perfil, posado en un tablón, mirando a cámara con la cabeza ladeada, llevándose una galleta ocre lisa; sin rojo, sin texto; transparente | 2 |
| `hojas/recortes-hoja-1.png` → `recortes/{barra-plata,frasco-azogue,sello-lacre,pluma-tintero,reloj-bolsillo}.png` | `40555284-d420-4e03-9703-5774c938d512` | Cinco recortes estilo Vox, semitono de periódico con borde blanco de tijera, objetos de la colonia (s. XVIII): barra de plata sin marcas, frasco de hierro de azogue con saquito de cuero, sello de lacre con escudo sin letras, pluma de ganso en tintero, reloj de bolsillo con esfera sin números; sin texto ni caras | 2 |
| `hojas/recortes-hoja-2.png` → `recortes/{bolsa-monedas,exclamacion,lupa,apreton-manos,cadena-oro,lentes-oscuros}.png` | `67fd9603-e43f-4bb1-821f-e3861bed1162` | Seis recortes Vox en semitono con acento ocre/oro: bolsa de monedas sin marcas, signo de exclamación de papel ocre, lupa de bronce, apretón de manos con mangas de levita y puños de encaje (c. 1820), cadena de oro gruesa, lentes oscuros de frente; sin texto ni caras | 2 |
| `corcho/corcho-original.png` → `corcho/corcho-fondo.jpg`, `corcho/corcho-fondo-1920.jpg` | `2a13e416-5fb2-4941-9695-923527dd834f` | Superficie de corcho vista de frente que llena el cuadro, sin marco ni objetos ni texto. El original sale naranja y saturado: se entonó por programación (color 0,62, brillo 0,86, contraste 1,12, grano con semilla 18) | 1,75 |
| `hojas/chinches-hoja.png` → `corcho/chinches/chinche-{ocre,verde,azul,crema,negra,roja}.png` | `cae8952c-3809-40de-9331-40e0d0d948b0` | Seis chinches vistas desde arriba en ligera perspectiva, grabado coloreado con rayado fino y contorno de tinta, cabeza abovedada y aguja plateada; sombra de contacto corta; transparente | 2 |
| `hojas/papeles-hoja.png` → `corcho/papeles/{cartulina-a,cartulina-b,nota-amarilla}.png` | `560b63c2-117d-4e87-bf4f-976a7bc113c5` | Dos fichas de cartulina blancas rayadas (líneas celestes, margen rojo fino) y una nota amarilla con la esquina levantada, en blanco, sin texto ni chinches; transparente | 2 |

## Revisión (mirada cada salida a tamaño de hoja y cada pieza recortada)

- **Texto legible:** ninguno. El reloj tiene marcas de hora sin números; el sello, un escudo con corona sin letras.
- **Caras de personas reales:** ninguna (el apretón es solo manos y mangas).
- **Época:** barra, pluma, lacre, reloj, bolsa y apretón con levita están bien para la colonia y 1820–1850. El
  **frasco de hierro de azogue** es el envase de Almadén del siglo XIX; en el XVIII el azogue viajaba sobre todo en
  badanas (bolsas de cuero) dentro de cajones: por eso va con el saquito al lado. **[VERIFICAR]** qué envase
  corresponde a cada episodio antes de usarlo. Cadena de oro y lentes oscuros son accesorios de exageración de hoy, como
  pide §11 (solo sobre responsables con página).
- **Rojo vivo:** solo en `gato-sorpresa.png`, como manda §4. Hay rojos apagados fuera del gato: el lacre (rojo ladrillo,
  es el color del material), la chinche roja y el margen fino de las cartulinas. Si chocan con la paleta del corcho
  (`CLAUDE.md` §1.3, §8 de la dirección), se tiñen por programación o se descarta la chinche roja.
- **Consistencia del gato:** las cinco figuras de la hoja comparten proporciones, color, rayado blanco, ojos y cola;
  la sorpresa (hecha con la hoja como referencia) conserva el diseño. Diferencias: el ocre de los ojos sale más
  amarillo limón que ocre, y en la sorpresa el rayado es más denso y el contorno más «afelpado» que en la hoja.
- **Consistencia del cuervo:** las cinco figuras coinciden (plumas blancas, ojo blanco, pico y patas grises). El gesto de
  cabeza ladeada es leve (se lee mejor por el ojo desplazado que por el giro). El ceño le da una mirada más de «malo» que
  de «vivo»: a decidir con Gerson. *(Resuelto: ver «Ajustes de Gerson».)*
- **Corcho:** la textura generada tiene grano grande, algo blando y repetitivo; sirve de fondo pero se nota a
  pantalla completa. Alternativa sin créditos: textura de corcho por programación (ruido) en Remotion.

## Ajustes de Gerson (2026-12-01)

Decisiones sobre la primera hoja (registradas también en `DIRECCION_EXPEDIENTE.md` §4). Los originales quedan al lado
con sufijo **`-v1`** (`gato-hoja-v1.png`, `gato/gato-*-v1.png`, `gato-sorpresa-v1.png`, `cuervo-hoja-v1.png`,
`cuervo/cuervo-*-v1.png`, `hojas/{chinches,papeles,recortes}-hoja[-1]-v1.png`, `chinche-roja-v1.png`,
`cartulina-{a,b}-v1.png`, `sello-lacre-v1.png`). Se cambiaron las **hojas** y las piezas se volvieron a cortar con las
mismas funciones de `recortar_recursos.py` (mismos nombres y tamaños), así que correr el script otra vez da lo mismo.

1. **Ojo del gato ocre** (por programación, 0 créditos). En HSV, un peso suave para el amarillo (tono 39–55° pleno,
   se apaga hacia 27° y 67°; saturación > 0,25; valor > 0,25), limitado a los iris: los componentes amarillos fuertes
   dilatados 6 px y, en la hoja, solo por encima de y = 620 (las cabezas). Cambio: tono −8°, saturación ×0,84,
   valor ×0,81 (#F5BC14 → ≈ #C8902E), así se conservan el grano y las sombras. Comprobado: en la hoja cambian solo
   9 manchas (los 9 ojos), en la sorpresa solo los 2 ojos; el alfa queda igual, el **pescado sigue amarillo**
   (no es ojo) y el **fondo rojo de la sorpresa no cambia** (0 píxeles rojos tocados). Sin Higgsfield.
2. **Cuervo con mirada de vivo** (Higgsfield, `gpt_image_2_6`, 16:9, 2k, `high`, transparente, referencia: la hoja v1
   subida como `image_references`). Prompt resumido: misma hoja, mismos cinco gestos, cuerpo, plumas y textura; solo
   cambia la cara: curioso y pícaro, sin cejas, sin ceño ni párpado, ojo blanco redondo con pupila chica; en el cuarto
   gesto la cabeza entera inclinada ~30°. La primera salida (`b190bed0…`, descartada) quitó el ceño pero las pupilas
   salieron grandes y centradas (cara de susto). La segunda (`f50e10e8…`, con la primera como referencia) pide la
   pupila chica hacia el borde delantero del ojo, mirando de reojo algo que brilla: **es la vigente**. Mismo cuerpo,
   tablón y galleta; el ladeado se lee por la cabeza girada y el pico en diagonal. Pupilas todavía algo más grandes
   que «chicas»: si Gerson las quiere menores, se puede retocar por programación.
3. **Rojos apagados → marrón** (por programación, 0 créditos). Peso suave para el rojo (tono a ≤ 16° de 2° pleno,
   se apaga hasta 30°; saturación desde 0,10, o 0,06 en la línea fina de las cartulinas), limitado a la chinche roja
   (su componente en la hoja), a la región del sello en `recortes-hoja-1` y, en `papeles-hoja`, a 3 px de la línea roja
   (sin eso el papel blanco se teñía un poco). Tono → 22°, saturación y valor escalados para que el rojo típico de
   cada pieza caiga en #7A4A2E, con lo que luces y sombras guardan su proporción. El nombre `chinche-roja.png` se
   conserva aunque ahora es marrón. Las demás chinches, los otros recortes y la nota amarilla quedan iguales
   (comprobado píxel a píxel; en la nota cambian solo 38 píxeles transparentes).

`contactos.jpg` se regeneró con todas las piezas vigentes (sin los `-v1`), ahora con chinches y papeles.

## Cuadros clave nuevos de las mascotas (muestra 19, 2026-12-01)

Para animar cuadro a cuadro de verdad (DIRECCION_EXPEDIENTE §14: más reacciones, gestos tiernos ante lo triste, presencia en
el corcho). Mismo modelo y ajustes que la primera tanda (`gpt_image_2_6`, 16:9, `2k`, `high`, fondo transparente); cada
hoja se hizo con **nuestra hoja vigente como referencia** (`image_references`): `gato-hoja.png` con el ojo ocre y
`cuervo-hoja.png` con las pupilas chicas, subidas a Higgsfield el 2026-12-01. **Sin aprobar por Gerson.**

| Momento | Créditos |
|---|---|
| Antes (`balance`, 2026-12-01, 17:27 UTC) | 697 (entre el saldo anterior, 743, y este gastaron otras tareas) |
| Después de las dos hojas (`balance`) | **693** |
| **Gastado** | **4** (tope 16): dos generaciones de 2, sin repeticiones |

| Archivo | Id de generación | Prompt resumido | Créditos |
|---|---|---|---|
| `mascotas/gato-hoja-2.png` → `mascotas/gato/gato-{orejas-abajo,reojo,pescado-escondido,tira-hilo}.png` | `18cf38f2-ad3b-4919-9b84-b250751066fa` | El mismo gato de la hoja de referencia (diseño, proporciones, ultramar con trazos blancos, ojo ocre, bigotes, cola, de pie); cuatro poses: triste con las orejas caídas y la mirada abajo; de reojo hacia la derecha con media sonrisa pícara; de frente, cara de inocente, con el pescado escondido detrás que asoma por un costado; de perfil, agachado, tirando con los dientes de un hilo rojo fino. Sin rojo salvo el hilo, sin texto, transparente | 2 |
| `mascotas/cuervo-hoja-2.png` → `mascotas/cuervo/cuervo-{chinche-frente,chinche-perfil,suelta-galleta,alas}.png`, `cuervo/galleta.png` y `cuervo/chinche-cuervo.png` | `ce2aebc8-6e73-4737-90f9-9d0d9881ec76` | El mismo cuervo (plumas blancas, ojo blanco con pupila chica hacia adelante, sin ceño, pico y patas grises); cuatro poses: posado de frente en una chinche marrón; posado en la misma chinche, de tres cuartos, con la cabeza inclinada ~30°; con la cabeza baja dejando caer la galleta ocre; de frente con las alas abiertas. Sin rojo, sin texto, transparente | 2 |

**Recorte:** `python3 laboratorio/muestras/19-mascotas-en-el-video/recortar_mascotas.py` (desde `historia/`), mismo método que
`recortar_recursos.py` (un componente conexo del alfa por pieza, ordenados por x). Dos piezas tienen un paso más:

- `gato-tira-hilo.png`: el hilo de la hoja llegaba al borde de la imagen; se borra lo que sobresale de las manos (el
  punto azul más a la derecha) y Remotion dibuja el hilo y lo tensa. La boca queda en (693, 315) de la pieza
  (`BOCA_TIRA_HILO` en `Gato.tsx`).
- `cuervo-suelta-galleta.png` y `galleta.png` salen separados (la galleta es otro componente), para que la galleta caiga
  por programación. Las tres rayitas de movimiento de la hoja quedan fuera (miden menos que el umbral de pieza).
- `chinche-cuervo.png`: la chinche sola, cortada de `cuervo-chinche-frente` por debajo del 73 % del alto, para posar
  cualquier pose de pie del cuervo sobre una chinche (`Cuervo` con `enChinche`).

**Revisión (mirada cada pieza a tamaño de hoja y recortada):**

- **Consistencia del gato:** mismo ultramar, rayado, bigotes y cola. Ojo **medido**: mediana de los iris (201, 141, 43) en
  la hoja vigente y (206, 141, 46) en la nueva, así que no hizo falta corregir el ocre. Las orejas caídas se leen como
  tristeza, no como enojo; el pescado escondido es el mismo pescado ocre de la pose «robando».
- **Consistencia del cuervo:** mismas plumas y textura; pupila chica y hacia adelante (mirada de vivo), sin ceño. **No
  cumple:** el «ladeado en la chinche» salió de tres cuartos, sin la cabeza inclinada. En las muestras el gesto de ladear la
  cabeza usa la pose `ladeado` de la primera hoja posada sobre `chinche-cuervo.png` (0 créditos); la de tres cuartos se usa
  como «mira hacia un lado» (`chinche-perfil`).
- **Escala:** el gato de pie mide 1206 px en la hoja nueva y 1173–1189 en la primera; triste (1081) y tirando (1087) es
  más bajo por la postura, no más chico. `POSES_GATO` guarda esa altura relativa para que no cambie de tamaño al cambiar
  de pose.
- **Texto, caras reales, rojo:** ninguno, salvo el hilo rojo del gato (que se borra).

## La sorpresa del gato en fondos de la paleta (muestra 19, por programación, 0 créditos)

`mascotas/gato-sorpresa-{negro,verde,ocre}.png`: la misma `gato-sorpresa.png` con **solo el fondo plano cambiado** por
`fondo` `#1c1b19`, `verde` `#5e6b4e` y `ocre` `#c2a878` de la paleta del canal (`recortar_mascotas.py`). Gerson eligió
después el **ocre para toda la serie** (DIRECCION_EXPEDIENTE §15); negro y verde quedan como alternativas.

- Fondo = rojo puro (R > 150, G < 80, B < 80), incluidos los huequitos entre los pelos, dilatado 4 px para el borde suave y
  sin tocar nada con verde ≥ 110 (el ocre de los ojos). En cada píxel de esa zona se estima cuánto es fondo por su
  «exceso de rojo» (R − (G + B)/2, de −40 a 242) y se le suma esa fracción de (color nuevo − rojo): el contorno se
  conserva sin halo.
- **Medido:** 2 467 242 píxeles tocados (60,4 %); rojo puro que queda: 0; ojos tocados: 1 de 201 196 píxeles. Quedan 480
  píxeles rojizos sueltos dentro del pelo (de 4,1 millones), invisibles a tamaño de pantalla.
- Primera versión (descartada): solo cambiaba el fondo que toca el borde y dejaba puntitos rojos entre los pelos; una
  segunda, con solo el umbral de exceso de rojo, teñía 125 929 píxeles de los ojos. Ninguna llegó a un clip final salvo
  la primera, en el render del corcho que se rehízo.

## Recursos del A3 del Ep. 1 (2026-12-01)

Recortes y mascotas que pide el A3 del Ep. 1 (`videos/005-la-plata-y-el-mercurio/recursos_A3.md`; los del episodio, derrumbe
y siluetas, en su `fuentes.md`, «Recursos del A3»). Mismos ajustes (`gpt_image_2_6`, 16:9, `2k`, `high`, transparente); cada
hoja con **nuestra hoja vigente como referencia** (`image_references`, subidas de nuevo el 2026-12-01). **Sin aprobar por
Gerson.** Corte: `python3 laboratorio/muestras/18-expediente/recortar_a3.py` (desde `historia/`): un componente del alfa
opaco (> 200) por pieza; brillos y espinas se pegan a la pieza más cercana; la sombra de papel de los recortes se descarta
(la pone `Recorte.tsx`).

| Momento | Créditos |
|---|---|
| Antes (`balance`) | 693 |
| Después de 8 imágenes (4 de esta tabla y 4 del episodio) | **677** |
| **Gastado en total** | **16** (tope 30), sin repeticiones |

| Archivo | Id de generación | Prompt resumido | Créditos |
|---|---|---|---|
| `hojas/recortes-hoja-3.png` → `recortes/{llave-caja-real,badana-azogue,pagare,moneda-plata}.png` | `e5b85c9b-4962-4cdd-83ad-93fa7a94c804` | Referencia `recortes-hoja-1.png`. Cuatro recortes de fines del XVIII con borde de tijera: llave de hierro de caja real; badana (bolsa de cuero) atada, redonda como llena de azogue; pagaré doblado con lacre marrón y renglones de garabatos sin letras; moneda macuquina de plata con cruz y escudos, sin letras ni números | 2 |
| `mascotas/gato-hoja-3.png` → `mascotas/gato/gato-{escondido,asomado,comiendo,satisfecho}.png` | `ab0031b9-103a-4735-b1d4-f64c945370a6` | Referencias `gato-hoja.png` y `gato-hoja-2.png`. El mismo gato: agachado tapándose la cabeza con las patas (se esconde); solo cabeza y patas sobre un borde recto (se asoma, de reojo); sentado comiendo el pescado ocre con los ojos cerrados; de pie lamiéndose la pata, panza llena, espinas a los pies | 2 |
| `mascotas/cuervo-hoja-3.png` → `mascotas/cuervo/cuervo-{moneda,cono,vuela-cono,vuela-moneda}.png` | `b2709da2-7ff4-4b93-a3a3-e1a43c0e4e3c` | Referencias `cuervo-hoja.png` y `cuervo-hoja-2.png`. El mismo cuervo (pupila chica hacia adelante, sin ceño): posado con una moneda de plata brillante en el pico (destello blanco); posado con el conito de plata piña en el pico; volando a la derecha con el conito; volando con la moneda | 2 |
| `mascotas/cuervo-hoja-4.png` → `mascotas/cuervo/cuervo-{vuela-arriba,vuela-abajo,aterriza,llega-chinche}.png` | `523ef147-d267-48c9-8fd2-aa0ba21589d9` | Mismas referencias. Vuelo y aterrizaje hacia la derecha: alas arriba; alas abajo; frenando con las alas abiertas y las patas adelante; recién posado en la chinche marrón con las alas a medio plegar | 2 |

**Por programación (0 créditos):** `recortes/mula.png` (la mula de adelante de `005…/obj-mulas.png`) y
`recortes/plata-pina-cono.png` (desde `005…/obj-plata-pina.png`), con `semitono_recortes.py`: solo lo opaco (> 200, así sale el
halo rojo que traía la imagen de las mulas), puntos a 45° de tinta `#231a12` sobre papel `#efe8d8` (los colores del filtro de
`Recorte.tsx`) y borde blanco irregular de tijera. Van con `semitono={false}` y `borde={0}` en `Recorte` (ya lo traen).

**Revisión (mirada cada hoja y cada pieza cortada, en `contactos` del agente):**

- **Texto legible:** ninguno. El pagaré tiene renglones de garabatos; la moneda, cruz y escudos sin letras; la moneda del
  cuervo, una corona de laurel sin letras.
- **Caras de personas reales:** ninguna.
- **Época:** llave, badana, pagaré y macuquina sirven para fines del XVIII. La badana es el envase que este archivo ya proponía
  para el azogue del XVIII (en lugar del frasco de hierro del XIX); sigue [VERIFICAR] contra una fuente antes de afirmarlo.
- **Ojo del gato, medido:** mediana del iris (207, 138, 47) en la hoja nueva contra (206, 141, 46) en `gato-hoja-2`: no hizo
  falta corregir el ocre. Mismo ultramar, rayado, bigotes y cola.
- **Cuervo:** mismas plumas, pico y patas; pupila chica y hacia adelante (vivo, sin ceño) en las ocho poses. La moneda y el
  conito los lleva en el pico (el chiste de la ESC 5 sin armarlo por programación). En `cuervo-vuela-abajo` el cuerpo va más
  inclinado que en `vuela-arriba`: entre las dos hace falta un intermedio de rotación en Remotion.
- **Rojo:** ninguno.
- **Escala:** el gato comiendo mide 971 px y de pie 1186 px en la hoja (la de `gato-hoja-2`, 1206): conviene sumar las poses a
  `POSES_GATO` con su altura relativa, como en la muestra 19. `gato-asomado` termina en un corte recto abajo: va detrás de un
  borde (una cartulina, el marco del corcho).
