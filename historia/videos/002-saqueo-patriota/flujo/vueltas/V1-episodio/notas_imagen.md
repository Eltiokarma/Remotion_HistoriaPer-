# Notas de Imagen · V1 · tira (Ep. 2 «Saqueo patriota»)

- **Skills cargados con la herramienta Skill:**
  - `arte-generativo-svg`, § «Del encargo a la idea (antes de cualquier código)»: «**Un tema no es una idea.** "El guano" permite juntar aves, islas, barcos y monedas, e identifica el asunto sin decir nada.»
  - `arte-vectorial`, § «Método: una pieza que se pueda explicar y probar»: «**Comprobar al tamaño final** (por ejemplo 320 px de ancho en celular) y en dos tamaños de ventana.»
- **Pieza revisada:** el texto de `guion-v8.md` (61 párrafos, los mismos ids que `flujo/tablero.json`), lo que monta hoy `escenas.json`
  (props `piezas` con sus ventanas, `actas`, `encima`, `rielCuadro.abajo`, `flechas` y `mascotas`, escritos por `animatic_escenas.py`),
  `fuentes.md` y `recursos/manifiesto.json`. Las piezas se cruzaron con cada párrafo por tiempo: la ventana del párrafo es la de sus
  frases en `narracion_tiempos.json` (voz v7; la v8 mueve poco) y entra lo que tiene `en` dentro de ella. Lo que estaba desde antes
  (`en = -1`) no se cuenta como nuevo.
- **Tiempos:** la columna «≈ s» es una estimación a 140 palabras por minuto más las pausas escritas de la v8, como pide el encargo. La
  voz real va más rápido (3,15 palabras por segundo): con ella, s00 termina hacia 0:43 y s04 empieza hacia 6:02.
- **Lo que no se hizo:** no se generó nada en Higgsfield ni en fal.ai, y no se tocaron `escenas.json`, los guiones, `roadmap/` ni R2.
  No hay commits. Los bocetos usan solo piezas que están en el manifiesto, copiadas de `historia/public/`, más formas y rótulos en SVG.

## Resumen

| Afirma lo del guion | Filas |
|---|---|
| **sí** | 35 |
| **a medias** | 23 |
| **no** | 3 (s04.p3, s05.p5, s07.p3) |

Hice **15 bocetos** en grises a 360 px (`bocetos/<fila>.svg` y `.png`): 14 filas y la propuesta de Londres. La hoja con todos juntos está en
`bocetos/hoja_bocetos.png`, y `bocetos/bocetos.py` los vuelve a sacar (Python escribe el SVG y Playwright con Chromium lo pasa a PNG).

- **Lo que mandó la V0 (6 bocetos):** s01.p2 y s02.p7 (la nave sin enseña), s02.p2 (Monteagudo), s02.p6 (Echenique), s09.p1 (Osma) y
  s09.p6 (La Fuente).
- **Las 3 filas que no afirman:** s04.p3, s05.p5 y s07.p3.
- **5 filas a medias con un dato o un sujeto sin imagen:**
  - s01.p1: el préstamo de 1822;
  - s03.p3: «perdió el crédito»;
  - s06.p5: el cierre del acto 4;
  - s07.p2: la centésima parte de la deuda, el dato nuevo de la v8;
  - s09.p2: «casi el doble de lo contratado».
- **Londres:** `bocetos/londres.svg`.

Las demás filas a medias se resuelven en el montaje con piezas que ya existen; van anotadas en la tabla.

## Las 61 filas

| Fila | ≈ s (est.) | Afirmación (≤ 25 palabras) | Lo que monta hoy `escenas.json` | ¿Afirma lo del guion? Por qué | Boceto |
|---|---|---|---|---|---|
| s00.p1 | 0:00 | En Londres, en 1822, el Perú en guerra firma un préstamo: promete devolver 100 y recibe 75. | V_BANCO: casa-bancaria-noche, obj-22-contrato-emprestito, obj-12-monedas, «£1 200 000», barras 100 y 75; mapa Natural Earth; abajo «LONDRES · EL PRÉSTAMO» | **sí**: las monedas que se apartan y las dos barras muestran el 75 de 100 cuando la voz lo dice | — |
| s00.p2 | 0:14 | La pregunta queda escrita y quieta: ¿cuán endeudado nace un país que acaba de independizarse? | ficha PREG (la pregunta a pantalla, quieta) | **sí**: palabra clave quieta por gramática de la serie | — |
| s00.p3 | 0:19 | En Lima, el nuevo gobierno confisca las haciendas de los fieles a España, en nombre de la causa patriota. | V_LIMA: valle-costa-central, hacienda-portada-capilla, sello «CONFISCADA», «EN NOMBRE DE LA CAUSA PATRIOTA»; medallón Quiroz | **sí**: hacienda + sello = el verbo confiscar a la vista | — |
| s00.p4 | 0:37 | De los dos préstamos llega solo la mitad, y en 1826 el Perú deja de pagar. | fichas MITAD («1822 + 1825: LLEGA LA MITAD») e IMPAGO · 1826; gato chistera-moneda | **a medias**: dos fichas de texto: la mitad no se ve como cantidad. Montaje: partir en dos las monedas de V_BANCO | — |
| s01.p1 | 0:52 | El préstamo de 1822 tiene historia: la cámara vuelve por el riel dos años, hasta 1820. | viaje de cámara por el riel 1825 → 1821; ninguna pieza nueva | **a medias**: el recorrido se ve, pero el sujeto de la v8 («ese préstamo de 1822») no se enciende | [`s01.p1`](bocetos/s01.p1.png) |
| s01.p2 | 0:59 | En 1820 San Martín desembarca en la costa del Perú con un ejército venido de Chile. | medallón San Martín; V_BAHIA: bahia-desierta-costa-sur, transporte-tropas-1820, bandera chilena-1817, «8 DE SEPTIEMBRE DE 1820 · DESEMBARCA»; tira VIRREINATO | **a medias**: la escena dice lo de la voz, pero la bandera de 1817 afirma algo que fuentes.md no documenta: la nave va sin enseña | [`s01.p2`](bocetos/s01.p2.png) |
| s01.p3 | 1:19 | La Serna depone al virrey Pezuela; San Martín entra en Lima y proclama una independencia que falta ganar. | EP1/PEZUELA con sello DEPUESTO, EP1/LASERNA, flecha «LO DEPONE, 1821»; LIMA21 lima-desde-rimac «LIMA · 28 DE JULIO DE 1821» | **a medias**: deponer y proclamar se ven; «la guerra duró hasta fines de 1824» no tiene marca en el riel | — |
| s01.p4 | 1:48 | La caja del Estado ya está vacía: el virreinato saca préstamos, voluntarios o forzados, a los comerciantes de Lima. | fichas ERARIO21 («EL ERARIO · LA CAJA DEL ESTADO») y ELITE («PRÉSTAMOS VOLUNTARIOS O FORZADOS»); flecha de despojo | **a medias**: dos fichas de texto; no se ve la caja vacía ni el préstamo forzado. Montaje: recibo-prestamo-forzoso ya está en R2 | — |
| s01.p5 | 2:09 | Dos deudas, dos carriles: arriba la de afuera, Londres; abajo la de adentro, el Perú. | tiras CARRIL_A «AFUERA · LONDRES» y CARRIL_B «ADENTRO · EL PERÚ» sobre el riel | **sí**: el riel con sus dos carriles es el concepto; aquí se enciende la tarjeta de Londres (boceto londres) | [`londres`](bocetos/londres.png) |
| s01.p6 | 2:26 | El Perú hereda de la colonia más de catorce millones de pesos de deuda, y era legítima. | LEGAJO papeles-deuda + ficha DEUDA14; medallón Quiroz | **sí**: la pila y la cifra | — |
| s01.p7 | 2:48 | Se suman reclamos contra el Estado, sin pagar, por unos siete millones de pesos más. | ficha RECLAMOS7 «+ UNOS 7 MILLONES DE PESOS» | **a medias**: ficha de texto: la pila de papeles no crece | — |
| s01.p8 | 2:59 | El país nace con dos deudas: la de adentro viene de la colonia y la guerra; la de afuera empieza en Londres. | «EL CAMINO: DE 1820 A 1849»; cuervo con galleta | **a medias**: el camino se ve, pero no las dos pilas frente a frente; Londres no se enciende (boceto londres) | [`londres`](bocetos/londres.png) |
| s02.p1 | 3:29 | Los jefes toman lo que hay; a cada uno se le harán tres preguntas. | velo negro con «¿QUÉ HIZO?», «¿CUÁNTO DINERO SE LLEVÓ?», «¿QUÉ LE PASÓ?»; antes, plano a San Martín y al erario | **sí**: las tres preguntas quietas son la palabra clave del acto | — |
| s02.p2 | 3:45 | San Martín y Monteagudo expropian a la élite de Lima; los vecinos protestan; a Monteagudo lo expulsan en 1822. | medallón MONTEAGUDO con expresiones y sello EXPULSADO · 1822; tira EXPROPIA; ficha VECINOS + vecino-protesta-1822; ficha IGLESIAS; acta | **a medias**: la acción se ve, pero la cara sale de un retrato póstumo y no lo dice: va con placa RETRATO PÓSTUMO | [`s02.p2`](bocetos/s02.p2.png) |
| s02.p3 | 4:16 | El secuestro: el Estado embarga haciendas y casas de realistas, valoradas en unos dos millones de pesos. | tira SECUESTRO; V_VALLE: valle-costa-central, 5 haciendas con sello-lacre, «SECUESTRADAS: ≈ 2 MILLONES», «REALISTAS = FIELES A ESPAÑA» | **sí**: las haciendas caen selladas con su cifra | — |
| s02.p4 | 4:34 | Las haciendas no se venden y terminan entregadas a oficiales que piden recompensa. | obj-61-letrero-se-vende; oficial-reclama ×2 (ciclo v7) | **sí**: letrero sin comprador y oficiales que piden | — |
| s02.p5 | 4:57 | La cuenta: el dueño pierde, el Estado no cobra, el oficial se queda con la tierra. | «1 · TOMAR», «2 · NO VENDER», «3 · PREMIAR» sobre el valle; las haciendas se corren | **sí**: tablero que acumula los tres pasos | — |
| s02.p6 | 5:10 | Ahora el premio es una hacienda, y la recibe el oficial Echenique. | ficha OFICIALES PREMIADOS; medallón ECHENIQUE (busto de 1851); flecha | **a medias**: la cara afirma al hombre de 1851, no al oficial de 1821: va con placa RETRATO DE 1851 | [`s02.p6`](bocetos/s02.p6.png) |
| s02.p7 | 5:25 | Cochrane, jefe de la flota de la expedición, se apropia de la plata en barras; Quiroz no da el monto. | medallón silueta Cochrane; V_COCHRANE: mar-franja, fragata-escuadra-chilena, bandera chilena-1817, barras-plata-apiladas, «COCHRANE · JEFE DE LA FLOTA CHILENA»; acta «NO CONSTA EN EL LIBRO» | **a medias**: la plata y la nave se ven; la bandera no tiene fuente: la fragata va sin enseña | [`s02.p7`](bocetos/s02.p7.png) |
| s02.p8 | 5:52 | Quiroz le pone nombre a todo esto: saqueo patriota. | velo con «SAQUEO PATRIOTA · ASÍ LO LLAMÓ ALFONSO W. QUIROZ» | **sí**: palabra del episodio, quieta | — |
| s03.p1 | 6:01 | En 1824 el cónsul de Estados Unidos llama invasores a los que vinieron a proclamar la libertad. | medallón TUDOR (Sully, póstumo, PD); tira CARTA_TUDOR «CARTA DEL 3 DE MAYO DE 1824: LLAMA “INVASORES” A SAN MARTÍN» | **sí**: testigo con su carta y su fecha | — |
| s03.p2 | 6:14 | Bolívar sigue el mismo camino: confisca los bienes de los refugiados del Callao y la plata de las iglesias. | medallón BOLÍVAR con sello RECOMPENSADO · 1826; V_CALLAO: real-felipe-desde-mar, espanola-guerra-1785, «BOLÍVAR CONFISCA BIENES», obj-49-caliz-candelero; CONGRESO26; acta | **sí**: fortaleza, cáliz y confiscación nombrados en pantalla; no se usa el gesto del reloj | — |
| s03.p3 | 6:58 | Al que perdió algo le queda un reclamo o un billete; el Estado emite más y pierde el crédito. | recibo-prestamo-forzoso; T_RECLAMO; billete-gobierno ×4 en pila; T_BILLETE; T_SINRESP «MÁS BILLETES, SIN RESPALDO»; mano-cierra-cofre | **a medias**: los billetes se apilan, pero «perdió el crédito» no tiene imagen y el rótulo no dice «adecuado» (v8). Aquí la flecha sube a Londres | [`s03.p3`](bocetos/s03.p3.png) |
| s03.p4 | 7:30 | Quiroz ve una costumbre: tapar el saqueo con deuda pública, que pagará la gente común, más cara. | PILA papeles-deuda; T_PILA; ficha GENTE «LA GENTE COMÚN»; Quiroz; silencio de 2 s | **sí**: pila que tapa y la gente que paga | — |
| s03.p5 | 7:44 | Lo que se tomó en nombre de la patria no desapareció: se volvió deuda. | velo con «LO QUE SE TOMÓ EN NOMBRE DE LA PATRIA / SE VOLVIÓ DEUDA» | **sí**: cierre del acto, quieto | — |
| s04.p1 | 7:56 | Sin crédito adentro, se vuelve a Londres en 1822: dos enviados de San Martín negocian con el banquero Kinder. | V_CITY: city-tamesis-1822, paquebote-1822, britanica-mercante; medallones García del Río y Paroissien; tira ENVIADOS; silueta Kinder con chistera; flecha contrato | **sí**: los enviados y el banquero, unidos por la flecha del contrato | — |
| s04.p2 | 8:18 | Kinder vende el préstamo en bonos: un papel de cien libras que se compra y se vende, al seis por ciento. | V_BONO: city-calle-lluvia, bono-viejo-1822, «£100», caballero-compra-bono (ciclo) | **sí**: el bono y quien lo compra | — |
| s04.p3 | 8:42 | Llegan 75 y se deben 100: un abogado de la Corona británica declara el contrato nulo en la práctica, por usura. | barras (cajas), «6 % AL AÑO SOBRE LOS 100», obj-11-pagina-periodico como sustituto del abogado, «USURA = INTERÉS EXCESIVO» | **no**: una página de periódico afirma que lo dijo un diario, no un abogado de la Corona. Las siluetas v8 del abogado están en R2 sin montar | [`s04.p3`](bocetos/s04.p3.png) |
| s04.p4 | 9:15 | Paroissien negocia con Kinder por el Perú y a la vez hace negocios privados con el mismo Kinder. | flecha «NEGOCIOS PRIVADOS» sobre la del contrato (Paroissien–Kinder); tira IMPROPIOS; gato con pluma, cuervo | **sí**: dos flechas entre los mismos dos: la doble relación a la vista | — |
| s04.p5 | 9:30 | El Congreso aprueba el préstamo en 1823; acusan a Riva-Agüero de pedir cien mil pesos y tierras; La Fuente lo acusa. | ficha CONGRESO23; medallón Riva-Agüero; medallón La Fuente 1825; flechas «100 000 PESOS Y TIERRAS» y «ESPANTOSA DILAPIDACIÓN» | **sí**: acusado, acusador y lo pedido, con flechas | — |
| s05.p1 | 10:05 | En 1825 se firma un segundo préstamo con Kinder; Robertson lo contrata cobrando una comisión del dos por ciento. | ficha CONTRATO25; silueta Robertson; flecha «COMISIÓN: 2 %» | **sí**: contrato, agente y su comisión | — |
| s05.p2 | 10:23 | Kinder no entrega lo convenido: la mitad se va en comisiones e intereses, y lo que llega se malgasta. | V_MITAD: casa-bancaria-noche, obj-12-monedas ×3, barras; Quiroz; gato con moneda escondida; ficha OFI_BOL al cierre | **sí**: las monedas se reparten y la mitad no llega | — |
| s05.p3 | 10:52 | A fines de 1825 se desploma la bolsa de Londres; en 1826 el Perú deja de pagar y sus bonos caen a treinta. | V_PATIO: city-patio-corredores (patio anónimo), barras del precio, «EL PRECIO DEL BONO PERUANO», «IMPAGO · 1826», corredor-desplome; tira A30 al empezar p4 | **a medias**: la caída se ve en las barras; la bolsa es un patio anónimo (sin fuente del Royal Exchange: bien) y el «30» entra tarde | — |
| s05.p4 | 11:14 | Sin sueldo, los diplomáticos peruanos se vuelven acreedores de su propio Estado y se enriquecen con comisiones. | ficha OLMEDO («OLMEDO Y PAREDES», sin foto); tira A30; tira SUELDOS «SIN SUELDO: ACREEDORES DE SU PROPIO ESTADO»; cuervo | **sí**: la tira dice el giro; Olmedo y Paredes van sin cara (bien) | — |
| s05.p5 | 11:29 | Queda en Londres una deuda de cerca de 1 800 000 libras, y la bolsa se cierra para el Perú hasta los años cuarenta. | durante el párrafo: Quiroz con «SEGÚN QUIROZ: SE ENRIQUECEN…» (del párrafo anterior); DEUDA18 y «BOLSA CERRADA 1826 → 1849» entran en p6 | **no**: en su tiempo la pantalla repite el párrafo anterior; la cifra y la bolsa cerrada llegan 10 s tarde | [`s05.p5`](bocetos/s05.p5.png) |
| s05.p6 | 11:44 | Queda abierta la pregunta: ¿con qué iba a pagar el Perú, y quién iba a cobrar por arreglarla? | ficha DEUDA18; «BOLSA CERRADA PARA EL PERÚ · 1826 → 1849»; la pregunta a pantalla | **sí**: pregunta quieta sobre la deuda | — |
| s06.p1 | 11:56 | Mientras tanto, los barcos de guerra británicos sacan del Perú veintisiete millones de dólares en plata y oro. | silueta Ricketts; tira CARRIL_M «POR MAR»; V_MAR: mar-franja-mosaico, barcos de guerra británicos sin pabellón, mercantes con bandera francesa y de EE. UU., «27 MILLONES…» | **sí**: los barcos y la cifra; los de guerra sin pabellón, por prudencia | — |
| s06.p2 | 12:31 | La plata piña, sin sellar, se vende al comerciante y sale en un barco de guerra sin pagar impuesto. | red-pescado-sin-nudo; plata-pina-cono; T_PINA; ficha IMPUESTO; mano-recibe-monedas; bergantin-guerra-britanico; T_BARCO «SALE SIN PAGAR NADA»; flechas | **sí**: la cadena del contrabando en piezas y flechas | — |
| s06.p3 | 12:58 | El comerciante Witt despacha sesenta mil dólares de plata piña para Gibbs, en contrabando hacia un barco de guerra. | fichas WITT y GIBBS25; V_AREQUIPA: arequipa-volcan-camino, recua-plata-pina, arriero-camina; V_MUELLE: fondo-callao-noche, fragata-de-popa-noche, obj-53-bote-remos; flecha «60 000 DÓLARES» | **sí**: camino, arriero y bote de noche | — |
| s06.p4 | 13:33 | El prefecto La Fuente protege el contrabando en Arequipa y junta al menos doscientos mil pesos. | tira PREFECTO; silueta Barrère; la-fuente-manoso; ficha FORTUNA «AL MENOS 200 000 PESOS»; flecha «INFORME DE 1831» | **sí**: el testigo, el prefecto y la fortuna | — |
| s06.p5 | 14:02 | Mientras el Perú deja de pagar en Londres, la plata sale por mar protegida por quienes debían detenerla. | ficha LEY_ADUANA «PENA DE MUERTE» con sello «RARA VEZ» | **a medias**: la ley rara vez aplicada dice la protección, pero el cierre no junta Londres, el mar y la tierra | [`s06.p5`](bocetos/s06.p5.png) |
| s07.p1 | 14:16 | En las islas está con qué pagar: el guano, excremento de aves marinas, un abono rico. | V_ISLAS: islas-guaneras, piquero, pelícano, guanay, «GUANO = EXCREMENTO DE LAS AVES MARINAS», obj-54-frasco-laboratorio | **sí**: las aves sobre las islas y el frasco del experimento | — |
| s07.p2 | 14:38 | En 1840 Gamarra y Castilla dan el primer contrato del guano a una sociedad; paga la centésima parte de la deuda. | medallones Gamarra y Castilla; fichas CONTRATO40, SOCIOS, QUIROS_LON; medallón Quirós con sello SIN PENA REGISTRADA; ERARIO40; flecha | **a medias**: el contrato y el socio de Kinder se ven; el dato nuevo de la v8 (18 000 libras, la centésima parte) no tiene imagen | [`s07.p2`](bocetos/s07.p2.png) |
| s07.p3 | 15:30 | Un diplomático de Estados Unidos calcula que el guano deja en Inglaterra al menos cincuenta por ciento de ganancia. | durante el párrafo: Quirós y el erario del párrafo anterior; silueta Pickett y ficha G50 entran 2 s después | **no**: en su tiempo la pantalla no muestra ni al testigo ni la cifra | [`s07.p3`](bocetos/s07.p3.png) |
| s07.p4 | 15:41 | Hubo sobornos a las más altas autoridades: Vidal recuerda el dinero que le ofrecía un agente de la sociedad. | sobre-apreton (no el fajo de billetes); medallón Vidal; Quiroz «SOBORNOS A LAS MÁS ALTAS AUTORIDADES»; sorpresa del gato | **sí**: el sobre ofrecido; el aviso V0 del fajo de billetes ya no aplica | — |
| s07.p5 | 16:06 | Por fin había con qué pagar, y el primer contrato fue a un antiguo socio del banquero de los préstamos. | acta de Quirós con sello SIN PENA REGISTRADA; silueta Fonseca y flecha «SOBORNO OFRECIDO» (del párrafo anterior) | **a medias**: el acta carga el cierre, pero comparte cuadro con Fonseca y el soborno: dos ideas | — |
| s08.p1 | 16:22 | El Estado encarga la venta del guano a consignatarios que cobran comisión y le adelantan dinero. | V_CONSIG: islas-guaneras, barco-guanero-1840, esquema ESTADO → CONSIGNATARIO → COMPRADORES con flechas, «COBRA COMISIÓN…», «ADELANTO = …» | **sí**: esquema con flechas, que se arma con la voz | — |
| s08.p2 | 16:51 | Los adelantos cobran hasta el uno por ciento al mes: doce al año, el doble que Londres. | «HASTA 1 % DE INTERÉS AL MES · SEGÚN QUIROZ», barras; tira SOBORNAR | **sí**: barras de 12 contra 6 | — |
| s08.p3 | 17:13 | Desde 1842 el consignatario mayor es Gibbs, la misma casa para la que Witt despachaba plata. | ficha GIBBS42 «CASA ANTONY GIBBS» | **a medias**: ficha de texto; «la misma» pide un hilo a la ficha GIBBS25 de s06. Montaje | — |
| s08.p4 | 17:26 | El que vende el guano lleva las cuentas y además le presta al gobierno: pocos incentivos para ser honesto. | tiras SOMB1 «VENDE Y LLEVA LAS CUENTAS / Y ADEMÁS LE PRESTA» e INCENT | **a medias**: dos tiras de texto. Los sombreros de papel v8 están en R2 sin montar: montarlos (metáfora, no dato) | — |
| s08.p5 | 17:47 | Un diplomático cuenta que, de cada cien pesos de guano, veinticinco se pagan con papel que vale cinco. | medallón Clay (1853, PD); V_CLAY: fondo-mesa-expediente, «DE CADA 100 PESOS DE GUANO», barras, «DICE 25 · VALE ≈ 5», papeles-deuda, «EL ESTADO RECIBE: 75 MÁS 5, 80» | **sí**: la cuenta se arma en barras | — |
| s08.p6 | 18:22 | El guano se gasta antes de venderse, y el que lo vende es el que le presta al Estado. | tarjeta «EL QUE VENDE EL GUANO ES EL QUE PRESTA · GIBBS: CONTINÚA EN EL EP. 4» | **a medias**: tarjeta de texto; la imagen que junta (el esquema V_CONSIG) no vuelve | — |
| s09.p1 | 18:36 | Castilla, ya presidente, encarga a dos comisionados arreglar la deuda de Londres; firman en enero de 1849. | medallón OSMA (identidad sin verificar) con sello; silueta Barreda; tira ENCARGO | **a medias**: los dos comisionados son los de Q, p. 178, pero la cara de Osma no está verificada: va en silueta | [`s09.p1`](bocetos/s09.p1.png) |
| s09.p2 | 18:52 | Los bonos viejos se cambian por nuevos, intereses incluidos: la deuda llega a casi el doble de lo contratado. | V_CANJE: casa-bancaria-vacia, bono-viejo-1822 y 1825 → bono-nuevo-1849, «≈ £3 600 000», «CASI EL DOBLE DE LO PRESTADO», «SE PAGA CON LA MITAD DEL GUANO…» | **a medias**: el canje se ve, pero el rótulo tiene la base vieja («lo prestado») y el doble no se ve como proporción | [`s09.p2`](bocetos/s09.p2.png) |
| s09.p3 | 19:28 | Los comisionados piden a Gibbs una comisión para ellos; eligen a Murrieta y cobran por arreglar la deuda. | fichas GIBBS49 y MURRIETA; tiras SOLOSI y DUPLICAN; flechas «“PREMIO” NO REVELADO»; gato y cuervo | **a medias**: las flechas dicen el cobro; la tira DUPLICAN tiene gramática rota y el «Entonces» nuevo (guano → deuda) no tiene imagen | — |
| s09.p4 | 20:24 | Quiroz calcula lo que costó la corrupción: cuatro de cada diez pesos del gasto colonial; catorce de cada diez después. | V_CUENTA: fondo-mesa-historiador, barras 41 % y 139 %, «PASA DE 10: INCLUYE COSTOS INDIRECTOS»; Quiroz | **sí**: las dos barras, la segunda pasa la línea | — |
| s09.p5 | 20:59 | ¿Alguien pagó? Contra Kinder, los diplomáticos solo ven un juicio en Inglaterra, y lo llaman un mal mayor. | ficha ACTA_KINDER con sello SIN PENA REGISTRADA; pregunta a pantalla; flecha de denuncia | **a medias**: el sello dice que nadie pagó; el juicio que no se hizo no se ve | — |
| s09.p6 | 21:15 | A La Fuente lo destituyen en 1831 por peculado, vuelve como ministro y en 1843 se sospecha que huyó con dinero. | medallón LA FUENTE (foto de vejez, Courret) con sellos DESTITUIDO · 1831 y MINISTRO DE HACIENDA; tiras PECULADO y SOSPECHA | **a medias**: la cara de vejez afirma una edad que la fuente no da para 1831 y 1843: va el medallón de 1825 | [`s09.p6`](bocetos/s09.p6.png) |
| s09.p7 | 21:53 | Hubo excepciones, pocas: La Mar devuelve a su dueño la hacienda con que lo premiaron. | medallón La Mar (foto 2012, CC BY-SA [VERIFICAR]) con sello DEVOLVIÓ LA HACIENDA; hacienda-vina-lagar (sin nombre); tira CORRECTA | **sí**: la hacienda vuelve; la viña no se rotula Ocucaje | — |
| s09.p8 | 22:09 | Afuera el Perú debe casi el doble de lo contratado; adentro siguen los papeles sin valor, y una ley de 1850 abre el pago. | ficha ARREGLADO «LONDRES» con sello ARREGLADO · 1849; OTRAPILA papeles-deuda; NORECON «LA DEUDA DE ADENTRO»; billete-gobierno ×3; LEY50; la pregunta en eco | **sí**: las dos pilas, Londres sellada y la de adentro abierta | — |
| s09.p9 | 23:03 | Próximo episodio: quién tenía esos papeles el día que empezaron a valer. | «PRÓXIMO · 1850», «LA DEUDA DEFRAUDADA», pregunta; ley-1850-documento con «RAMÓN CASTILLA» y «RECREACIÓN»; tarjeta Echenique 13 800 pesos; gato y cuervo arrastran la bolsa | **sí**: aviso: el rótulo «RAMÓN CASTILLA» bajo la ley se lee como firma; la v8 dice «siendo Castilla presidente» | — |

## Retratos y bandera (lo que mandó la V0)

| Persona o pieza | Fila | Qué va en el boceto | Pieza (en R2) | Lo que falta para V2/V3 |
|---|---|---|---|---|
| La Fuente | s09.p6 | `medallon-la-fuente-1825` con los sellos DESTITUIDO · 1831 y la tira 1843 · SOSPECHA. La foto de vejez sale | `003…/retratos/medallon-la-fuente-1825.png` (ya se monta en s04.p5) | montaje: cambiar `LAFUENTE31` y `LAFUENTE43`, que hoy usan `medallon-la-fuente.png` |
| Echenique | s02.p6 | `medallon-echenique` con la placa **RETRATO DE 1851** bajo el nombre «ECHENIQUE · OFICIAL EN 1821» | `003…/retratos/medallon-echenique.png` | montaje: la placa es un rótulo bajo la foto |
| Monteagudo | s02.p2 | `medallon-monteagudo` con la placa **RETRATO PÓSTUMO** bajo «MONTEAGUDO · MINISTRO» (y en su acta) | `003…/retratos/medallon-monteagudo.png` | montaje: la placa, también en el acta |
| Osma | s09.p1 | **silueta** sin cara: busto en sombra dentro del medallón, con el rótulo OSMA, junto a la silueta v7 de Barreda | no hay silueta de Osma en R2. El boceto la dibuja con un trazado propio | **falta en R2:** una silueta de Osma. Se hace por código, como la del boceto, sin servicio, y se sube con su manifiesto. Quitar `medallon-osma.png` de la foto y del acta |
| Bandera chilena de 1817 | s01.p2, s02.p7 | la nave **sin enseña**: el transporte de 1820 y la fragata, sin bandera encima | `transporte-tropas-1820.png` y `fragata-escuadra-chilena.png`. Los recortes no traen bandera (revisado a la vista): la bandera es una capa aparte | montaje: quitar las dos llamadas `bandera("chilena-1817", …)` de `animatic_escenas.py` (líneas 242 y 394) |

**La bandera: busqué la fuente y no está.**

- `fuentes.md` § «Banderas» (línea 443) documenta la bandera nacional, la de la estrella solitaria, oficial por decreto del 18 de
  octubre de 1817 («Flag of Chile», Wikipedia).
- La misma entrada dice: «**abierto** si la escuadra llevaba la nacional». Agrega que el artículo muestra aparte una «bandera de la
  Expedición Libertadora del Perú (1820)».
- La línea 476 y `planos_v5.md` §3.1 la dejan en `[VERIFICAR]`.

La condición de la V0 pedía las dos cosas: que fuera la nacional de octubre de 1817 y que la escuadra la llevara. La segunda no está
documentada, así que **la nave va sin enseña** en s01.p2 y s02.p7. Si alguien encuentra la fuente, la capa vuelve sin tocar nada más.

**Los dos comisionados** (aviso 17 de la V0): son Joaquín José de Osma y Felipe Barreda, «asistidos por el diplomático Francisco de
Rivero» (Q, p. 178, ya en `fuentes.md`, línea 113). La pareja del montaje está bien, y `silueta-rivero` no hace falta en s09.p1.

## Londres en pantalla entre 0:43 y 6:02

El problema es que entre el gancho (s00) y «Volvamos a mil ochocientos veintidós, a Londres» (s04.p1) la voz casi no nombra Londres.
En la tira, ese tramo va de s01.p1 a s03.p5: de 0:52 a 7:56 con el estimado a 140 palabras por minuto.

**La propuesta:** una sola tarjeta fija en el carril de arriba, el de AFUERA. Es una miniatura de la ventana `V_BANCO` de s00
(`casa-bancaria-noche` con `obj-22-contrato-emprestito`) con la tira «LONDRES 1822 · 100 → 75». Se queda quieta y atenuada todo el tramo
y **se enciende** en cuatro filas, con la palabra que la nombra:

| Fila | Palabra de la voz (v8) | Qué hace la tarjeta |
|---|---|---|
| s01.p1 | «Ese préstamo de mil ochocientos veintidós» | se enciende, y la cámara sale de ella hacia 1820 por el riel (boceto `s01.p1`) |
| s01.p5 | «como el préstamo de Londres» | se enciende sobre la tira AFUERA · LONDRES |
| s01.p8 | «la de afuera empezaba en Londres» | se enciende junto a la pila de adentro: las dos deudas, frente a frente |
| s03.p3 | «ya nadie quería prestarle» | una flecha sube de la pila de billetes a la tarjeta y anuncia s04.p1 (boceto `s03.p3`) |

- **Pieza:** la miniatura de `V_BANCO`, que existe y está en R2.
- **En el riel de cuadro:** la marca 1822 de `memoria` ya existe y hoy sale en s01, a los 25,26 s. Que se quede, con el texto
  «LONDRES · 1822», hasta s04. Así, cuando la cámara está dentro de una ventana de adentro (s02 y s03), Londres sigue a la vista en la
  cinta.
- **Cámara:** la tarjeta no se mueve. Si la cámara va al carril de abajo, la tarjeta queda donde está y no hay paneo entre imágenes
  vecinas.
- **Boceto:** `bocetos/londres.svg`.

## Piezas que faltan: en R2 o solo en el montaje

| Pieza | Fila | ¿Dónde falta? | Nota |
|---|---|---|---|
| Silueta de Osma | s09.p1 | **R2** | se hace por código (forma propia, sin cara) y se sube con su manifiesto |
| `lista-de-precios-bolsa`, `royal-exchange` | s05.p3 | **R2**, y **no se generan** | no hay fuente. El patio anónimo de la City con las barras del precio afirma lo justo |
| Pabellón británico de guerra | s06.p1 | **R2**, y **no se genera** | sin fuente: los barcos de guerra siguen sin pabellón |
| Retrato de Cochrane | s02.p7 | **R2**, y **no se usa** | sin licencia clara: queda la silueta |
| Siluetas v8 del abogado de la Corona | s04.p3 | **montaje** | `v8/medallon-silueta-abogado-corona-*.png` están en R2 y en el manifiesto. Reemplazan a `obj-11-pagina-periodico` |
| Sombreros de papel v8 | s08.p4 | **montaje** | están en R2 sin montar. Los «dos sombreros» son metáfora, no dato: se pueden montar |
| `recibo-prestamo-forzoso` | s01.p4 | **montaje** | ya se usa en s03; aquí daría imagen al préstamo forzado |
| `medallon-la-fuente-1825` en s09 | s09.p6 | **montaje** | está en R2 |
| Placas RETRATO PÓSTUMO y RETRATO DE 1851 | s02.p2, s02.p6 | **montaje** | son rótulos |
| Quitar la capa `chilena-1817` | s01.p2, s02.p7 | **montaje** | dos líneas de `animatic_escenas.py` |
| Cuadrícula de 100 (centésima parte) y barras de lo contratado contra lo reconocido | s07.p2, s09.p2 | **montaje** | se dibujan por programación (cajas del motor) |
| Tarjeta fija de Londres y marca 1822 en la cinta | s01–s03 | **montaje** | ver arriba |
| Hilo de GIBBS42 a GIBBS25 | s08.p3 | **montaje** | «la misma casa» |
| Anclas que llegan tarde: DEUDA18 y BOLSA CERRADA, G50 y Pickett, A30 | s05.p5, s07.p3, s05.p3 | **montaje** | con la voz nueva de ElevenLabs cambian todos los segundos: se anclan a la palabra (§17.3) |

**R2 contra el manifiesto:** todas las piezas que usan los bocetos están en `recursos/manifiesto.json`, y las tomé de la copia local de
`historia/public/`. No comprobé R2 contra el manifiesto en esta sesión: eso lo hace el Constructor.

## La lección de los paneos en los bocetos

- **s01.p2 y s02.p7** juntan un fondo y un recorte de barco. La línea de flotación va debajo del horizonte del fondo, en la franja de
  agua, y no se cruza con ningún borde de otra imagen.
- **s06.p5** junta tres imágenes (Londres, el mar y La Fuente) en **tres franjas separadas por marco**. Es un corte, no un barrido, y
  así no hay bordes dobles.
- **Londres:** la tarjeta queda fija y la cámara se mueve por el carril de abajo, sin paneo entre la casa bancaria y las ventanas del
  Perú.

## Avisos (no bloquean)

1. **s04.p3 es la fila más clara de las que no afirman.** Una página de periódico en el lugar del abogado de la Corona afirma «lo dijo
   un diario». No es una cara ni un anacronismo, así que no entra en el bloqueo de FLUJO §6, pero afirma algo distinto de la fuente.
   Las siluetas v8 resuelven sin generar.
2. **s09.p2:** el rótulo «CASI EL DOBLE DE LO PRESTADO» tiene la base vieja. La v8 dice «lo contratado». El boceto usa la base v8 y la
   muestra en dos barras.
3. **s09.p9:** el rótulo «RAMÓN CASTILLA» bajo la ley de 1850 se lee como firma, y la v8 dice «siendo Castilla presidente». Propongo
   «PRESIDENTE: RAMÓN CASTILLA».
4. **s09.p3:** la tira `DUPLICAN` tiene la gramática rota (ya la marcó el Escribano).
5. **`fuentes.md` se contradice sobre Quirós.** La línea 149 dice que «sigue sin foto a propósito», y la 266 registra su retrato de
   Commons (dominio público), que es el que se monta. Que Fuentes lo deje en una sola versión.
6. **Licencias abiertas de la V0** que siguen igual: La Mar y Vidal (fotos de 2012, CC BY-SA 3.0), Paroissien y Higgsfield. Se cierran
   en V4.
7. **Siguen pendientes de V2:** el estilo contra el Ep. 1 (trazo ≥ 55 y b* ≥ 10, sin medir) y la hoja de prueba en fal.ai.

## Bloqueos (FLUJO §6, Imagen: «una imagen que afirma más o algo distinto que la fuente: una cara inventada de una persona real o un anacronismo»)

En el montaje actual siguen **5 bloqueos**, en 6 filas:

1. la foto de vejez de La Fuente en s09.p6;
2. la cara sin verificar de Osma en s09.p1;
3. Monteagudo sin la placa de póstumo en s02.p2;
4. el busto de 1851 de Echenique sin su año en s02.p6;
5. la bandera chilena sin fuente en s01.p2 y s02.p7.

**Los cinco quedan resueltos en los bocetos.** Cada uno se levanta cuando el Constructor monte el cambio en la vuelta de su acto: s01 y
s02 en los actos 1 y 2, s09 en el acto 5. Ninguno pide generar nada; solo hace falta hacer la silueta de Osma por código.

Fuera de esos cinco, no hay caras inventadas de personas reales. Las siluetas (Cochrane, Kinder, Robertson, Pickett, Barreda, Barrère,
el abogado y Osma) no tienen rasgos. Tampoco encontré otro anacronismo en las 61 filas.
