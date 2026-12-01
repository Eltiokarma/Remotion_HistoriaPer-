# Planos y recursos · Ep. 1 «La plata y el mercurio» · v4 (1 de diciembre de 2026)

Acompaña a [`guion-v4.md`](guion-v4.md) y a [`linea.json`](linea.json). Es la lista que pide `../DIRECCION_EXPEDIENTE.md` §17.9: **antes de generar nada**, qué se ve en cada escena, con qué transición, con qué cámara, y qué recursos faltan. **No se generó ninguna imagen ni ninguna voz.** Revisado con `estructura-visual-motion` (qué permanece, qué progresa, qué se reserva) y con `direccion-historia`.

Rutas: `H5` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/` · `EXP` = `public/compartido/imagenes/expediente/`.

## 1. Las reglas visuales del episodio

Lo que el espectador tiene que poder decir al terminar: **el mercurio del rey hacía plata que no pasaba por el rey, y al que quiso pararlo lo acusaron de lo mismo.** Todo lo de abajo sirve a esa frase.

| | Regla | Por qué |
|---|---|---|
| **Permanece** | El riel de fechas, abajo o en el corcho; la luz de lámpara de arriba a la izquierda; el grabado coloreado sobre papel; el añil y el almagre de los dos bandos | Fijan el mundo: con eso quieto, cualquier cambio se nota |
| **Progresa** | (1) La posición en el riel: cinco viajes hacia atrás y después solo hacia adelante. (2) La profundidad: las escenas de explicación son planas (pizarra, esquema); las de personas tienen capas y paralaje. (3) La pirámide del botín, que suma un piso por sección | La progresión es de **tiempo** y de **acumulación**, no de velocidad |
| **Se reserva** | La salida del marco hacia el espectador: **una sola vez**, la piña de plata (ESC 5). El silencio: una sola vez (ESC 6). La sorpresa sobre ocre: una sola vez (ESC 3). El rojo vivo: el dinero robado y el corrector | Si todo se enfatiza, nada pesa |

**Catálogo de transiciones** (§17.5), con su letra: **Z** entrar por zoom a una foto que cobra vida (capas con paralaje) · **F** corte por coincidencia de forma · **R** viaje por el riel de fechas · **O** un objeto que cruza y tapa · **C** cambio de foco entre capas. Prohibido deslizar y fundir. Ninguna va tres veces seguidas.

Secuencia del episodio: `F · R · C · F · O · Z · R · F · C · Z · Z · R · O`. La **Z** va dos veces seguidas (el derrumbe y la entrada al pliego), nunca tres.

**Cámara:** quieta en el corcho, en la pizarra, en las citas, en el silencio y en el gráfico: unos 6 min de los 17 (más del 20 % que pide `CLAUDE.md` §4). Se mueve con motivo: el viaje del riel (el paso del tiempo), el paneo de una locación grande (llegar a un lugar) y la entrada a una foto (ir a la pieza). Nunca cámara y piezas a la vez.

**Sombras:** una sola luz para todo el tablero; sombra de contacto para lo clavado y sombra arrojada, más separada y blanda, para lo que levita (§17.5).

## 2. Planos, escena por escena

`Tam.`: **G** grande para paneo o zoom (3840 px de ancho o más) · **M** fondo normal (2688 × 1520) · **R** recorte sin fondo.

### ESC 0 — Gancho (1758)

| # | Qué se ve | Transición de entrada | Cámara | Recursos |
|---|---|---|---|---|
| 0.1 | La página del capítulo 1 en las pruebas de imprenta (última imagen del Prólogo); el corrector subraya `1750-1820` | corte desde negro | quieta | por programación |
| 0.2 | Mapa: Sudamérica → Andes centrales → punto rojo | **F**: la gota de mercurio impresa en la página coincide con el punto rojo del mapa | zoom `pesado` | mapa propio |
| 0.3 | La villa de Huancavelica; al fondo, la bocamina. Foto de Ulloa, sello `ACUSADO`, reloj | **Z**: el punto rojo se abre a la villa | paneo corto de izquierda a derecha, `pesado`; después quieta | **N1** villa (G) · `medallon-ulloa.png` · `EXP/recortes/reloj-bolsillo.png` |
| 0.4 | La pregunta sola; debajo se traza el riel | **C**: la villa se desenfoca, la ficha de la pregunta queda en foco | quieta (4,5 s) | por programación |
| 0.5 | Gota, azogue, badana, barra de plata; cuadrante | corte | quieta | `obj-cuadrante.png` · `EXP/recortes/badana-azogue.png`, `barra-plata.png` |
| 0.6 | Silueta de Vega; tres libros de cuentas que quedan vacíos | corte | quieta | `medallon-silueta-*.png` · **N20** libros de cuentas (R) |
| 0.7 | Las dos columnas de monedas; el cuervo se lleva una | corte | quieta | `EXP/recortes/moneda-plata.png` · `EXP/mascotas/cuervo/cuervo-picotea-moneda.png`, `cuervo-vuela-moneda.png` |
| 0.8 | El libro y el medallón de Quiroz, abajo | entra en el carril, sin cambio de plano | quieta | `medallon-quiroz-b.png` · tapa del libro (del Prólogo) |
| 0.9 | El corcho vacío; caen la pregunta, Huancavelica, Ulloa y Vega, cada pieza sobre su año. Flecha `LO DENUNCIA`. Acta vacía. El gato asomado | corte `natural` | quieta 0,8 s; después sigue cada pieza con un acercamiento corto | corcho sin fin (muestra 20) · `EXP/mascotas/gato/gato-asomado.png` |

### ESC 1 — El informe secreto (1735–1749)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 1.1 | El riel, de 1758 a 1735; las décadas pasan | **R** | viaje hacia la izquierda, `pesado`, 2,5 s | por programación |
| 1.2 | Quito con su volcán; Ulloa y Jorge Juan; el arco de meridiano | **Z** desde la marca 1735 | paneo lento | `quito-volcan.png` (¿es G? si no, **N2**) · `medallon-jorge-juan.png` |
| 1.3 | Los dos sobres; el lacrado se separa | **C** | quieta | `EXP/recortes/sello-lacre.png` · **N21** sobres (R) |
| 1.4 | La ruta en el mapa, 1736-1744; el barco; los papeles al mar | corte | la cámara sigue la ruta y se abre al final | mapa propio · **B6** barco de regreso (R), sin bandera |
| 1.5 | El manuscrito; la línea de la cita, a pluma | **F**: un papel que se hunde coincide con la hoja del manuscrito | acercamiento `solemne` a una línea; quieta 1,5 s | `libro-manuscrito.png` · `EXP/recortes/pluma-tintero.png` |
| 1.6 | Vuelta al corcho: Jorge Juan, el «Discurso», el acta de Ulloa, la nota *corruptela*; el gato come detrás del papel | corte | quieta | `EXP/mascotas/gato/gato-comiendo.png`, `gato-satisfecho.png` |

### ESC 2 — Cargos en venta (1633–1812)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 2.1 | El «Discurso» en primer plano se desenfoca; detrás, lejos, el riel con `1633` encendido | **C** | quieta | — |
| 2.2 | El riel, de 1749 a 1633: 116 años | **R** (dentro de la escena) | viaje largo, 3,5 s; frena en 1633 | — |
| 2.3 | El mostrador de remate; la llave con su etiqueta; después la ficha del oidor; los compradores | llega con el riel | quieta | **N22** mostrador de remate (R) · `EXP/recortes/llave-caja-real.png` |
| 2.4 | Pizarra: `CARGO VENAL` | corte | quieta | por programación |
| 2.5 | Mapa del Atlántico: monedas del Perú a España y de ahí a los cañones | corte | paneo de oeste a este | mapa propio · **B4** galeón español (R) |
| 2.6 | El sillón del virrey sube al mostrador; queda vacío; el cuervo se lleva la etiqueta | corte | quieta | **N23** sillón de virrey (R) · **M1** cuervo con etiqueta |
| 2.7 | El mostrador se cierra; el riel llega a 1812: la barra entera | **R** | viaje hacia la derecha y apertura: se ve la barra de 1633 a 1812 | — |
| 2.8 | `premio`, a pantalla completa | corte duro | quieta 2,5 s | por programación |
| 2.9 | Corcho de la sección I | corte | apertura `solemne`; quieta | — |

### ESC 3 — El virrey que llegó endeudado (1707–1710)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 3.1 | El sillón vacío de Cañete se vuelve el de Castelldosrius; el riel viaja a 1707 | **F** | viaje hacia la izquierda | `medallon-silueta-virrey.png` |
| 3.2 | Lima: la plaza y el palacio; la silueta del virrey; el sello de 1702; la cita | **Z** | paneo corto | `lima-plaza-colonial.png` |
| 3.3 | La nota de los socios; los dos puros | corte | quieta | **U4** puros (R) |
| 3.4 | La costa de Pisco; llegan tres barcos franceses, uno por uno; bajan lanchas con fardos | **O**: una vela cruza y tapa | **paneo largo de sur a norte**, 4 s sin voz | **N3** costa de Pisco (G) · **B1, B2, B3** barcos franceses (R) · **B7** lancha (R) · **N24** fardos, cajas y toneles (R) |
| 3.5 | Un cuarto de los fardos viaja en arco al sillón; el fajo; cadena, lentes y gorra | corte | quieta | **U3** fajo de billetes · **U2** gorra · `EXP/recortes/cadena-oro.png`, `lentes-oscuros.png` |
| 3.6 | La sorpresa del gato | corte seco, 1,4 s, y corte seco de vuelta | quieta | `EXP/mascotas/gato-sorpresa-ocre.png` |
| 3.7 | Madrid: la sala del Consejo de Indias; el fiscal; la barra de plata; los barcos se van cargados | **C** | quieta | **N4** sala del Consejo (M) |
| 3.8 | El palacio; la palabra «burdel» con su atribución | corte | quieta | `lima-plaza-colonial.png` |
| 3.9 | El riel: 1709, 1710 y, apagado, 1717. El acta se llena y se sella | **R** | recorre tres marcas y se queda | — |
| 3.10 | La cartulina de la pirámide: del premio al piso vacío | corte | baja `pesado` | — |

### ESC 4 — Lo que se sacaba desde abajo (1560–1622)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 4.1 | Una recua de mulas con fardos cruza el cuadro y lo tapa; detrás, el riel ya en 1678 | **O** | quieta | `EXP/recortes/mula.png` · **N25** segunda mula (R) |
| 4.2 | La nota de los corregidores, que **entra aquí**; pizarra del tributo; los dos libros de la doble cuenta | corte | quieta | **N20** libros (R) |
| 4.3 | Collage del reparto: un pueblo de puna, un tambo, un obraje; la recua deja fardos en los tres | **Z** a la nota del reparto | **paralaje lateral**, 4 s sin voz: tres capas a distinta velocidad | **N5** pueblo de puna (G) · **N6** tambo en camino de herradura (M) · **N7** obraje con telares (M) · `obj-reparto.png`, `pueblo-andino.png` |
| 4.4 | El riel hasta la década de 1560 | **R** | viaje al extremo izquierdo | — |
| 4.5 | La galería de la mina; la lámpara se apaga | corte | quieta 2 s, sin corcho ni riel en el mundo | `bg-mina-interior.png`, `fig-mitayos.png` |
| 4.6 | Guamán Poma: la lámina (o su recreación) | **F**: la lámpara apagada coincide con el sol de la lámina | acercamiento `solemne` a las monedas del dibujo | lámina [VERIFICAR licencia] |
| 4.7 | El juez, la balanza y el sobre | corte | quieta | `medallon-silueta-juez.png` · **N21** sobre (R) |
| 4.8 | Corcho: el ciclo de tres flechas encendidas; lo demás al 25 % | corte | quieta | — |

### ESC 5 — La mina del rey (1758): el camino del mercurio

La secuencia propia del episodio. Va en **dos registros** que se alternan: el **mapa** (por dónde viaja el mercurio) y el **esquema de seis pasos** (qué se hace con él), que se queda chico arriba cuando empieza el fraude. La única salida de marco del episodio es la piña.

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 5.1 | La foto de Huancavelica cobra vida: la bocamina; la línea plateada sale hacia el almacén real | **Z** | entra `pesado`; después sigue la línea | **N8** bocamina de Santa Bárbara (G) · **N9** almacén real de azogue (M) |
| 5.2 | Adelantos: monedas del almacén a los mineros | corte | quieta | `EXP/recortes/bolsa-monedas.png` |
| 5.3 | El mapa: los quintales de azogue viajan a lomo de mula hasta un ingenio de plata | **R** falso: el camino del mercurio hace de riel, pero de lugar | la cámara sigue la recua, `natural` | mapa propio · **N26** quintales de azogue en badanas (R) |
| 5.4 | Paso 1 y 2: el molino; el mercurio cae sobre el mineral molido | **Z** al ingenio | quieta | **N10** ingenio de amalgamación (M) [VERIFICAR aspecto] |
| 5.5 | Las gotas recogen la plata y se juntan (2,5 s sin voz) | **C**: del ingenio al primer plano de las gotas | quieta; solo se mueve el mercurio | por programación (líquido, `impacto` 0,12) |
| 5.6 | Paso 3: la pasta en el paño que se retuerce | corte | quieta | **N27** pella en el paño (R) |
| 5.7 | Paso 4: el molde bajo la campana, sobre el fuego; el vapor sube, gotea, una parte se escapa (3 s sin voz) | corte | quieta | **N11** horno con campana (M) [VERIFICAR aspecto] · vapor por programación |
| 5.8 | Paso 5: se levanta la campana. **La piña**, sola. Se despega del fondo y **sale del marco hacia el espectador**; queda quieta 2,5 s | **F**: la campana y la piña tienen la misma silueta de cono | empuje corto en profundidad, `solemne`; después quieta | `obj-plata-pina.png` (¿resolución? si no, **N28** piña grande, R) |
| 5.9 | Paso 6: la casa de fundición; la piña entra al crisol y sale la barra; una parte va al cofre del rey; la barra se marca en cinco y el corrector la rehace en diez (`EN EL PERÚ, DESDE 1736: LA DÉCIMA PARTE`); el punzón; el sello | corte | quieta | **N12** casa de fundición (M) · **N29** punzón y marca (R) · `EXP/recortes/barra-plata.png`, `sello-lacre.png` |
| 5.10 | Barra con sello y piña sin sello, lado a lado | corte | quieta 2,5 s | — |
| 5.11 | El esquema de seis pasos se achica y sube; el mapa vuelve: la línea de mercurio se parte | **C** | quieta | — |
| 5.12 | De noche: los pasos 2 a 5 en chico; la pila de piñas; el libro del rey con el renglón en blanco; el paso 6 tachado | corte | quieta | **N13** refinación a escondidas, de noche (M) |
| 5.13 | La playa de noche: la lancha lleva las piñas al barco y vuelve con fardos; el cuervo llega tarde (5 s sin voz) | **O**: la lancha cruza y tapa | **paneo lento** de la orilla al barco | **N14** playa de noche (G) · **B7** lancha (R) · el barco, **sin bandera**: la silueta de **B6** (o B1 con la bandera quitada por programación), de noche. El libro no dice de qué país eran los barcos del contrabando de estos años · **M2** cuervo con el pico abierto |
| 5.14 | Los comerciantes de Lima, con fajo y puro | corte | quieta | `callao-puerto.png` · **U3**, **U4** |
| 5.15 | Las dos casillas vacías del libro del rey; el cuervo devuelve su moneda | corte | quieta 5 s | **M3** cuervo deja la moneda · `EXP/mascotas/gato/gato-reojo.png` |
| 5.16 | El libro de deudas; el corte de la mina con el estribo adelgazado | corte | quieta | `bg-mina-interior.png` |
| 5.17 | Corcho de la sección II: la pirámide de cuatro pisos | corte | apertura `solemne`; quieta | — |

### ESC 6 — Ulloa contra la red (1758–1764)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 6.1 | El tramo t4 a todo lo ancho | **R** | recorre de 1758 a 1764 durante toda la escena, con paradas | — |
| 6.2 | 1760: los veedores (que **entran aquí**) tras la reja | parada del riel | quieta | **N30** reja (R) · `bg-carcel.png` |
| 6.3 | 1761: Aguirre (marco almagre, `SEGÚN ULLOA`), la línea de contactos a Lima, Mesía (sin color); la reja sube | parada | quieta | `medallon-silueta-juez.png` |
| 6.4 | Holgado (marco almagre, `SEGÚN MENDIOLAZA`: recotejo con la parte 1, Q, p. 89 y n. 70) y el expediente; dos sellos verdes | parada | quieta | — |
| 6.5 | Amat entra; la denuncia de Ulloa se copia en rojo sobre su propio expediente | **C**: de Ulloa a Amat, en dos capas | quieta | `medallon-amat.png` |
| 6.6 | Amat furioso; Amat con la mano extendida; el sobre cerrado en la mesa de Ulloa | corte entre las dos expresiones | quieta | **E1** Amat furioso · **E2** Amat con la mano extendida |
| 6.7 | Ulloa agobiado; la cita del purgatorio | corte | quieta | **E3** Ulloa agobiado |
| 6.8 | 1764: Ulloa sale del mapa hacia el norte | **R** | llega al extremo y se abre | — |
| 6.9 | «y perdió»: la frase sola | corte duro | quieta, 2 s de silencio; sin riel | por programación |
| 6.10 | Panamá, la carta; Alasta tras la misma reja | corte | quieta | `bg-carcel.png` · `EXP/recortes/pluma-tintero.png` |
| 6.11 | Las tres vueltas al corcho del A3 | corte en cada pausa | quieta | — |

### ESC 7 — La rebelión y la reforma (1777–1787)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 7.1 | El manuscrito de 1749 se vuelve la copia de Areche; el riel viaja a 1777 | **F** | viaje hacia la derecha | `libro-manuscrito.png` |
| 7.2 | Areche; la pizarra del visitador; la cita de las rentas | corte | quieta | silueta propia |
| 7.3 | El mapa baja a Tinta y al Cuzco | corte | viaje `pesado` hacia el sur; después paneo del Cuzco | `cuzco-1780.png` · **N15** Tinta (M) |
| 7.4 | Túpac Amaru II de pie; el expediente que vuelve; sus cuatro pedidos | **Z** | quieta | `H5/siluetas/silueta-tupac-amaru-de-pie.png` |
| 7.5 | El riel abierto: 1615, 1749 y 1780 encendidos a la vez (3 s sin voz) | **R** | apertura grande, `solemne`; quieta | — |
| 7.6 | La silueta sola sobre el negro | corte | quieta 2 s | — |
| 7.7 | 1784: tachados; la nota de los intendentes tapa la de los corregidores; la barra 1785-1795 | corte | quieta | `H5/siluetas/silueta-intendente.png` |
| 7.8 | Vuelta al corcho | corte | quieta | — |

### ESC 8 — Residencias que no castigaban

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 8.1 | El corcho; la cita; Castelldosrius encendido; entra Guirior | **C** | quieta; acercamientos cortos a la pieza nombrada | `medallon-guirior.png` |
| 8.2 | El acta de Amat se llena; cadena y lentes; anillos y cofre de joyas; el sello | corte al acta | quieta | **U5** anillos y cofre de joyas (R) · `EXP/recortes/lupa.png` |
| 8.3 | El gato estira las patas; el cuervo se tapa los ojos (3 s) | sin cambio de plano | quieta | **M4** gato esperando las esposas · **M5** cuervo con el ala en los ojos |
| 8.4 | La cita del historiador; los castigos de abajo; los tres empleados; el acta de Vega | corte | apertura a la columna de sellos | `H5/siluetas/silueta-tres-empleados.png` |
| 8.5 | El derrumbe de 1786, cuatro cuadros | **Z** por la foto de Huancavelica | quieta; temblor de 2–3 px solo en el golpe | `H5/derrumbe-1` a `-4` |
| 8.6 | El viejo minero y su cita | corte al corcho | quieta | `H5/siluetas/silueta-viejo-minero.png` |
| 8.7 | La pregunta y la respuesta de Quiroz; corcho de la sección III | corte | sube a la pregunta; quieta 2,5 s; apertura | `medallon-quiroz-b.png` |

### ESC 9 — La cuenta de la colonia (1750–1819)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 9.1 | La pirámide se vuelve la columna de cuatro rubros | **Z** a la cartulina | entra `pesado` | por programación |
| 9.2 | Los dos recipientes; la barra de plata | corte | quieta | `EXP/recortes/barra-plata.png` |
| 9.3 | Las siete barras crecen **sobre el riel**, cada una en su década | corte | quieta todo el gráfico | `CuadroPorDecada` (catálogo) |
| 9.4 | Las diez monedas; la cuadrícula `× 10 000`; el cambio al PBI | sin cambio de plano | quieta | `EXP/recortes/moneda-plata.png` |
| 9.5 | El pliego se clava en el corcho | corte | quieta | — |

### ESC 10 — Lo que hereda la república (1821–1826)

| # | Qué se ve | Transición | Cámara | Recursos |
|---|---|---|---|---|
| 10.1 | El riel, de 1819 a 1821; Pezuela (que **entra aquí**), La Serna, el sello | **R** | viaje corto | `medallon-pezuela.png`, `medallon-la-serna.png` |
| 10.2 | Pizarra del crédito público; 1777 y 1815 se encienden atrás; el pagaré viaja a `1822 →` | **C** | sigue al pagaré | `EXP/recortes/pagare.png` |
| 10.3 | El oficial colonial se vuelve caudillo; el cuervo con la banda | **F** | quieta | **N31** oficial y caudillo, dos siluetas con la misma pose (R) · **M6** cuervo con banda |
| 10.4 | El mapa se abre al Atlántico; Londres; el libro impreso; la línea 1749-1826 sobre el riel (2,5 s sin voz) | corte | apertura `pesado`; después quieta | **N16** Londres, imprenta junto al río (M) · `libro-londres-1826.png` |
| 10.5 | La línea punteada de Lima a Londres | corte | quieta | — |
| 10.6 | Corcho: caudillo, pagaré, pirámide | corte | quieta | — |
| 10.7 | La playa de noche de la ESC 5; la misma lancha; ahora el buque es británico | **Z** | paneo de la orilla al buque | **N14** (la misma) · **B8** buque de guerra británico (R) |
| 10.8 | El buque zarpa, cruza el cuadro y lo tapa; detrás, el corcho de lejos (3,5 s sin voz) | **O** | quieta: se mueve el buque | — |
| 10.9 | El corcho del episodio; el borde derecho vacío; la tarjeta `PRÓXIMO`; `CONTINÚA`; el gato y el cuervo se van con su maleta | queda del plano anterior | apertura total y quieta, 12 s | **M7** gato con maleta · `EXP/mascotas/cuervo/cuervo-cono.png` |

## 3. Recursos por generar en Higgsfield

Criterio (§17.5): **varias imágenes por mención**, grandes donde hay paneo o zoom y recortes sin fondo donde hay capas. Estilo de la serie (grabado coloreado sobre papel, sin texto dentro de la imagen, sin personas con rostro). Antes de cada tanda se avisa el costo.

### 3.1 Locaciones (16)

| Id | Qué es | Tam. | Escena | Nota |
|---|---|---|---|---|
| N1 | La villa de Huancavelica hacia 1758, en la puna, con la bocamina al fondo | G | 0 | Una sola iglesia, techos de teja y paja; sin el paisaje de hoy |
| N2 | Quito con su volcán, versión grande | G | 1 | Solo si `quito-volcan.png` no alcanza para el paneo |
| N3 | La costa de Pisco: bahía, playa y desierto | G | 3 | Sin puerto construido |
| N4 | La sala del Consejo de Indias, en Madrid: mesa larga, sillas vacías | M | 3 | Sin personas |
| N5 | Un pueblo de puna con plaza e iglesia | G | 4 | Distinto de `pueblo-andino.png` |
| N6 | Un tambo en un camino de herradura | M | 4 | |
| N7 | Un obraje: galpón con telares | M | 4 | Vacío de personas |
| N8 | La bocamina de Santa Bárbara, vista de cerca | G | 5 | Para la entrada por zoom y para el derrumbe |
| N9 | El almacén real de azogue: edificio con escudo | M | 5 | El escudo, genérico de la monarquía, sin texto |
| N10 | Un ingenio de amalgamación: molino y patio con el mineral molido | M | 5 | [VERIFICAR] aspecto de un ingenio andino del XVIII antes de generar |
| N11 | El horno de desazogar: molde, campana de barro y fuego | M | 5 | [VERIFICAR] aspecto |
| N12 | La casa de fundición: crisol, lingotera, barras | M | 5 | |
| N13 | Refinación a escondidas, de noche: un corral, un fogón, bultos | M | 5 | |
| N14 | Una playa de noche con luna, un barco al fondo | G | 5 y 10 | Se usa dos veces a propósito: es la misma playa con otra bandera |
| N15 | El pueblo de Tinta, cerca del Cuzco | M | 7 | |
| N16 | Londres hacia 1826: una imprenta junto al río | M | 10 | Sin letreros legibles |

### 3.2 Barcos (8, todos recorte sin fondo)

| Id | Qué es | Bandera | Escena |
|---|---|---|---|
| B1 | Fragata mercante francesa, de tres palos | **mercante francés: azul con cruz blanca** (norma de 1661). En la ESC 5 no se usa B1 con bandera: ahí el barco va sin bandera (ver abajo) | 3 |
| B2 | Otra fragata francesa, más chica, vista de tres cuartos | azul con cruz blanca | 3 |
| B3 | Navío francés grande, visto de costado | azul con cruz blanca. **No blanco liso**: ese era el de los buques del rey | 3 |
| B4 | Galeón español de la carrera de Indias | **sin bandera**. El plano es del siglo XVII (la venta de cargos desde 1633), antes de los Borbones: el blanco con las armas reales es de Felipe V en adelante y no vale aquí; para los Austrias no se abrió fuente | 2 |
| B5 | Mercante español del Pacífico, hacia 1707 | **blanco con la cruz de Borgoña roja** (mercantes bajo los Borbones, antes de 1785) | 3 (fondo de Pisco, el comercio legal) |
| B6 | El barco del regreso de 1744 | **sin bandera**: el libro no dice de qué país era | 1 |
| B7 | Una lancha de contrabando, a remo | sin bandera | 3, 5 y 10 |
| B8 | Un buque de guerra británico de hacia 1825 | **enseña roja con la Unión de 1801 en el cantón**. Hasta 1864 la Marina Real usaba enseña roja, blanca o azul según la escuadra; la roja era además la mercante, así que no falla en ningún caso | 10 |

**Banderas: verificadas el 1 de diciembre de 2026 por el Escribano** (§17.5; fuentes y citas en `fuentes.md`, «Banderas de los barcos»). (a) **España, de Felipe V a 1785**: buques de guerra, blanco con el escudo real; mercantes, blanco con la cruz de Borgoña «en su color» (rojo). (b) **España desde 1785** (real decreto del 28 de mayo): buques de guerra, tres listas, roja, amarilla y roja, con la amarilla al doble de ancho y el escudo de Castilla y León con corona; mercantes, cinco listas sin escudo (amarilla, roja, amarilla ancha, roja, amarilla). No hace falta en este episodio. (c) **Francia hacia 1707**: el blanco liso era de los buques del rey (orden del 9 de octubre de 1661); a los mercantes les tocaba el azul con cruz blanca. En la práctica muchos mercantes izaban el blanco, y eso se generalizó hacia 1760: por eso los tres barcos de Pisco, que eran mercantes de contrabando, van con el azul de la norma. Es fuente terciaria: si Gerson prefiere no arriesgar, van sin bandera y el país lo dice la ficha. (d) **Gran Bretaña hacia 1825**: enseña roja, blanca o azul según la escuadra, con la Unión de 1801 en el cantón; la roja era también la de los mercantes. (e) **Sin bandera**: el barco del regreso de 1744 (B6), la lancha (B7), el galeón del siglo XVII (B4) y el barco de la playa de la ESC 5.

### 3.3 Objetos (12, recorte sin fondo)

| Id | Qué es | Escena |
|---|---|---|
| N20 | Tres libros de cuentas de lomo distinto (una hoja con los tres) | 0 y 4 |
| N21 | Dos sobres, uno lacrado (una hoja) | 1 y 4 |
| N22 | Mostrador de remate, con martillo | 2 |
| N23 | Sillón de virrey, vacío | 2 y 3 |
| N24 | Fardos, cajas y toneles: seis piezas distintas (una hoja) | 3, 4 y 5 |
| N25 | Una segunda mula con carga, vista de frente | 4 y 5 |
| N26 | Quintales de azogue en badanas de cuero, atados | 5 |
| N27 | La pella dentro de un paño que se retuerce, goteando | 5 |
| N28 | La piña de plata, grande (solo si `obj-plata-pina.png` no alcanza para la salida de marco) | 5 |
| N29 | Punzón y marca del quinto; una barra con la marca recién puesta | 5 |
| N30 | Una reja de cárcel, sola | 6 |
| N31 | Oficial colonial y caudillo: dos siluetas con la misma pose y distinta banda (una hoja) | 10 |

### 3.4 Mascotas (7 poses nuevas, desde las hojas de personaje que ya existen)

| Id | Pose | Aparición |
|---|---|---|
| M1 | Cuervo posado en un respaldo, con una etiqueta de precio en el pico | 4 |
| M2 | Cuervo en una chinche, con el pico abierto, mirando lejos | 6 |
| M3 | Cuervo que deja una moneda en el suelo, con la cabeza baja | 7 |
| M4 | Gato de pie, con un pescado bajo el brazo y las dos patas estiradas hacia adelante | 8 |
| M5 | Cuervo que se tapa los ojos con un ala | 8 |
| M6 | Cuervo con una banda de oficial cruzada, sacando pecho | 9 |
| M7 | Gato de espaldas, con una maleta de la que asoma una cola de pescado | 10 |

Ya existen y alcanzan: `cuervo-picotea-moneda`, `cuervo-vuela-moneda` (1), `gato-asomado` (2), `gato-comiendo`, `gato-satisfecho` (3), `gato-sorpresa-ocre` (5), `gato-reojo` (7), `cuervo-cono` (10).

### 3.5 Utilería y expresiones (8)

| Id | Qué es | Sobre quién |
|---|---|---|
| U2 | Gorra, recorte en semitono | Castelldosrius |
| U3 | Fajo de billetes verdes de historieta (dos tamaños, una hoja) | Castelldosrius; comerciantes de Lima |
| U4 | Puro encendido (dos, una hoja) | Castelldosrius y sus socios; comerciantes de Lima |
| U5 | Anillos y un cofre de joyas (una hoja) | Amat |
| E1 | Amat furioso, desde `medallon-amat.png` | Amat, ESC 6 |
| E2 | Amat con la mano extendida, mirando de lado | Amat, ESC 6 |
| E3 | Ulloa agobiado, desde `medallon-ulloa.png` | Ulloa, ESC 6 |
| E4 | Reserva: una repetición de la expresión que salga peor | — |

Las expresiones se generan como **edición del medallón**, con el rostro de referencia, y se revisan contra el retrato de dominio público: si la cara cambia, no se usa (regla de siempre: nunca una cara inventada de una persona real). Todas llevan `RECREACIÓN`.

### 3.6 Lo que ya existe y se reutiliza

- `H5`: `bg-carcel`, `bg-mina-interior`, `callao-puerto`, `cuzco-1780`, `derrumbe-1` a `-4`, `fig-mitayos`, `libro-londres-1826`, `libro-manuscrito`, `lima-plaza-colonial`, `obj-cuadrante`, `obj-mulas`, `obj-plata-pina`, `obj-reparto`, `pueblo-andino`, `quito-volcan`, los medallones de silueta (cacique, juez, rey, virrey, viejo minero) y las cuatro siluetas de pie (`recursos_A3.md`).
- Medallones de retrato (`fuentes.md`, «Rostros del expediente»): Ulloa, Jorge Juan, Amat, Castelldosrius, Guirior, Pezuela, La Serna, y el de Quiroz.
- `EXP/recortes`: `badana-azogue`, `barra-plata`, `bolsa-monedas`, `cadena-oro`, `lentes-oscuros`, `llave-caja-real`, `lupa`, `moneda-plata`, `mula`, `pagare`, `plata-pina-cono`, `pluma-tintero`, `reloj-bolsillo`, `sello-lacre`.
- `EXP/mascotas`: las hojas y las poses de la lista de 3.4.
- Por comprobar antes de la tanda: el **tamaño** de `quito-volcan`, `cuzco-1780`, `lima-plaza-colonial` y `obj-plata-pina`. Si miden 2688 × 1520, aguantan un paneo corto pero no un zoom; solo entonces se generan N2 y N28.

### 3.7 Créditos

`recursos_A3.md` y `fuentes.md` («Recursos del A3») miden **2 créditos por imagen** con `gpt_image_2_6` a 2688 × 1520 y calidad `high` (16 créditos por 8 imágenes), **no 1**. Las imágenes grandes (G) pueden costar más: no está medido.

| Grupo | Imágenes | Créditos a 2 por imagen |
|---|---|---|
| Locaciones | 16 (6 grandes) | 32 |
| Barcos | 8 | 16 |
| Objetos | 12 | 24 |
| Mascotas | 7 | 14 |
| Utilería y expresiones | 8 | 16 |
| **Subtotal** | **51** | **102** |
| Repeticiones (una de cada cinco) | 10 | 20 |
| Recargo de las 6 grandes, si cuestan el doble | — | 12 |
| **Total estimado** | | **entre 102 y 134 créditos** |

El saldo medido al cerrar el A3 era de 677; no se volvió a medir. Orden propuesto de tandas, cada una con su aviso: (1) ESC 5 completa (N8 a N14, N26 a N29, B1, B7, M2, M3: unas 16 imágenes, 32 créditos), porque es la escena que hay que probar primero; (2) barcos y Pisco, una vez verificadas las banderas; (3) el resto.

## 4. Lo que le toca a la muestra 20 y no a este archivo

- El riel en el mundo y el de cuadro, la escala por tramo (el tramo t1 tiene 140 años y 9 hitos: ver `nota_escala` en `linea.json`) y el corcho sin fin.
- El par de colores de los bandos (contraste y daltonismo).
- La salida de marco de la piña (5.8) y las sombras.
- Que el constructor **falle** si una pieza entra antes de su `ancla_voz`.
