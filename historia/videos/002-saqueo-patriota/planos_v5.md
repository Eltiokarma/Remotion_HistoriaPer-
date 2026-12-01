# Ep. 2 «Saqueo patriota» · planos y recursos del guion v5

1 de diciembre de 2026. Lista de planos de `guion-v5.md`, escena por escena, con su transición, su cámara y sus recursos, y la lista de lo que habría que generar en Higgsfield. **No se generó nada**: ni imagen ni voz. Es el paso 2c de `../DIRECCION_EXPEDIENTE.md` §18; los recursos se generan en el paso 4, después del visto bueno de Gerson y con aviso de créditos por tanda.

Cada plano entra con las palabras de la voz que se citan («ancla»). Las piezas y sus anclas exactas están en `linea.json`; aquí se dice qué se ve.

## 1. Convenciones

**Transiciones** (catálogo de §17.5; prohibido el deslizar-y-fundir de diapositiva):

| Código | Transición | Cuándo conviene |
|---|---|---|
| **R** | Viaje por el riel de fechas | Cuando la voz cambia de año. Arranca despacio, viaja y frena (`pesado` o `solemne`) |
| **Z** | Zoom a una foto o un papel que cobra vida (capas con paralaje) | Para salir del riel a una situación |
| **F** | Corte por coincidencia de forma | Cuando dos imágenes dicen lo mismo con otra materia (una línea que cae y el corte del riel) |
| **O** | Un objeto cruza y tapa | Para volver al riel, o para cambiar de lugar sin cambiar de año |
| **C** | Cambio de foco entre capas | Cuando lo nuevo ya estaba en el cuadro, atrás o adelante |
| **K** | Corte seco | Solo en la sorpresa del gato (M7), de ida y de vuelta |
| **=** | Mismo plano: sigue | La imagen suma algo; no hay transición |

Ninguna se repite tres veces seguidas (comprobado en las tablas de abajo, sin contar los «=»).

**Cámara.** `quieta` · `viaje` (por el riel) · `paneo` (sobre una imagen grande) · `dolly` (avanza en profundidad, con capas separadas en Z) · `abre` / `cierra` (cambia de escala sobre el riel). Si la cámara se mueve, las piezas están quietas, y al revés (`CLAUDE.md` §4). Una sola luz para todo el tablero, arriba a la izquierda; sombra de contacto y sombra arrojada según la altura de la pieza (§17.5).

**Recursos.** `E` = ya existe (sección 4) · `N00` = nuevo, por generar (sección 3) · `P` = por programación en Remotion, sin créditos (rótulos, flechas, barras, sellos, banderas, marcos de bando).

## 2. Planos, escena por escena

### ESC 0 — Gancho: Londres, 1822 (8 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 0.1 | (1 s sin voz) | La tarjeta `PRÓXIMO · LONDRES, 1822` del Ep. 1, clavada en el borde del riel, con la costura de 1821 | abre | quieta | E corcho, P |
| 0.2 | «Londres, octubre de…» | El riel pasa de 1821 a octubre de 1822; la cámara sube al carril de afuera, vacío. Una chinche clava el contrato | R | viaje, `pesado` | E `obj-22-contrato-emprestito` |
| 0.3 | «Al otro lado del mar» | El contrato se vuelve la mesa de una casa bancaria de la City, de noche; sobre la mesa, la carta náutica con Londres arriba y el Callao abajo | Z | dolly corto y quieta | N18, E `fondo-mapa-ruta-1825` |
| 0.4 | «un millón doscientas mil libras esterlinas» | La cifra sola y su equivalencia en soles; la balanza con una libra y cinco pesos | = | quieta | E `obj-31-balanza`, `obj-43-moneda-oro-libra`, `obj-27-moneda-plata` |
| 0.5 | «Un abogado de la Corona británica» | Una hoja de periódico cruza el cuadro y tapa la mesa; queda la silueta del abogado y el recorte del *Lincoln's Sun* (`RECREACIÓN`) | O | quieta | E `medallon-silueta-civil-1830`, `obj-11-pagina-periodico` |
| 0.6 | «recibía setenta y cinco» | Las columnas del periódico se vuelven filas de monedas: cien; medio segundo quietas, y veinticinco se apartan en rojo apagado. Tira: `EL PERÚ SE COMPROMETE A DEVOLVER 100 · RECIBE 75` | F | quieta | E `obj-27-moneda-plata`, P |
| 0.7 | «Con un segundo préstamo» / «dejó de pagar» | La fila se duplica (`+ 1825`); la mitad sale; cae el sello `IMPAGO · 1826` | = | quieta | P |
| 0.8 | «¿Cómo nace endeudado…?» | De vuelta en el riel, 1822: el contrato con su sello y la ficha de la pregunta. 2 s quietos; después, M1: el gato se lleva una moneda | O (el sello tapa y descubre el riel) | quieta | P, N40 (gato: moneda) |

### ESC 1 — Una guerra sin caja (11 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 1.1 | «empieza dos años antes» | El riel retrocede de 1822 a 1820. El contrato queda arriba a la derecha, apagado | R | viaje, `pesado` | P |
| 1.2 | «el general José de San Martín desembarcó» | Una costa desierta con una bahía, en panorama; un transporte de la expedición fondeado. La foto de San Martín se clava en 1820 | Z (la marca de 1820 se abre a la costa) | paneo lento | N22, N09, E `medallon-san-martin` |
| 1.3 | «Venía a terminar con el virreinato» | Tira `VIRREINATO = TERRITORIO QUE GOBIERNA UN VIRREY EN NOMBRE DEL REY`; al fondo, un navío de guerra español | C | quieta | N08, P |
| 1.4 | «el virrey Joaquín de la Pezuela» | Del otro lado de la costura, en el tablero del Ep. 1, la foto de Pezuela (con su cadena y sus lentes) se enciende | R corto | viaje | E `medallon-pezuela`, E `cadena-oro`, `lentes-oscuros` |
| 1.5 | «lo depuso uno de sus propios generales» | La foto de La Serna y la flecha de cargo `LO DEPONE, 1821`, que cruza la costura | = | quieta | E `medallon-la-serna`, P |
| 1.6 | «proclamó la independencia» | Lima desde el río, en panorama; la marca `28 DE JULIO DE 1821 · SE PROCLAMA LA INDEPENDENCIA` | Z | paneo lento | N23 (o E `lima-plaza-colonial`), P |
| 1.7 | «la guerra duró hasta fines de…» | Sobre el riel, la barra `LA GUERRA · 1820–1824` se dibuja de izquierda a derecha. 2 s sin voz | O (la barra entra tapando el panorama) | quieta | P |
| 1.8 | «La caja del Estado, el erario» / «les habían sacado préstamos» | Se escribe `EL ERARIO · LA CAJA DEL ESTADO` en el borde del riel; el papel del riel, gastado entre 1816 y 1821. La nota `COMERCIANTES Y NOBLEZA DE LIMA` y la flecha de despojo `PRÉSTAMOS DE GUERRA` (y debajo, chico, `DEL VIRREINATO`). 2 s sin voz | C | quieta | N32 (recibo), P |
| 1.9 | «La deuda de adentro…» | Los dos carriles reciben su nombre: `ADENTRO · EL PERÚ` abajo, `AFUERA · LONDRES` arriba, donde brilla el contrato | = | abre | P |
| 1.10 | «el crédito público de la colonia» … «siete millones de pesos más» | El riel va a la izquierda, a 1777: el pagaré del Ep. 1 y su flecha de deuda, que llega a 1821 con `+14 MILLONES DE PESOS`; medallón de Quiroz abajo; los cuatro reclamos caen en cascada. 2 s sin voz para leerlos | R | viaje y quieta | E `pagare`, `obj-26-legajo-atado`, `obj-03-folio-reclamo-pestana-roja`, medallón de Quiroz |
| 1.11 | «Vamos a seguirlas año por año» | El riel completo, de 1777 a 1850, casi vacío a la derecha de 1822. 5 s sin voz; M2: el cuervo y la galleta | abre | abre, `solemne`, y quieta | P, N41 (cuervo: galleta) |

### ESC 2 — Saqueo patriota (12 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 2.1 | «los jefes de la independencia tomaron lo que había» | El riel en 1821, carril de adentro: San Martín, ya clavado | R | cierra | P |
| 2.2 | «San Martín y su ministro Bernardo Monteagudo» | La foto de Monteagudo y la flecha `SU MINISTRO`; marcos almagre | = | quieta | E `medallon-monteagudo` |
| 2.3 | «expropiaron a la élite comercial de Lima» | La foto de Monteagudo se abre a una calle de Lima con casas de comerciantes; el lacre marca tres | Z | dolly, con capas | N23, E `sello-lacre` |
| 2.4 | «Algunos peruanos indignados protestaron» / «los tesoros de las iglesias» | El folleto de 1822 cruza y tapa la calle (`RECREACIÓN`); su cita; la flecha de denuncia, marco añil. El cáliz y el candelero | O | quieta | E `obj-23-folleto-cerrado`, `obj-49-caliz-candelero` |
| 2.5 | «lo expulsaron de Lima» | El acta de Monteagudo, grande, se llena y se sella (6 s sin voz). Vuelve doblada a su foto, con la pestaña almagre | C | quieta | P (Acta) |
| 2.6 | «El método tenía nombre: secuestro» | Tira `SECUESTRO = …` y `JUZGADO DE SECUESTROS`; un legajo con sello | = | quieta | N32 (legajo), P |
| 2.7 | «las haciendas y las casas de los realistas» / «dos millones de pesos» | Un valle de la costa central, en panorama grande; sobre él entran cinco propiedades recortadas, una por una, cada una con su lacre `SECUESTRADA`. 3 s sin voz | Z | paneo lento, de izquierda a derecha | N06, N01–N05, E `sello-lacre` |
| 2.8 | «eran difíciles de vender» | El letrero `SE VENDE` cuelga de las cinco; la flecha punteada `CASI NADA A LA CAJA` | = | quieta | E `obj-61-letrero-se-vende`, P |
| 2.9 | «se entregó a oficiales» / «La cuenta queda así» | Las cinco viajan en arco a la nota de los oficiales premiados. Después, los tres pasos en fila: `TOMAR` · `NO VENDER` · `PREMIAR`. 3 s sin voz | F (el arco de las haciendas es el trazo de la flecha) | quieta | P |
| 2.10 | «el premio era lo que se llevaba el virrey» / «José Rufino Echenique» | El piso `PREMIO DEL VIRREY` se enciende al otro lado de la costura; hilo crudo; la foto chica de Echenique | R corto | viaje y quieta | E `medallon-echenique` |
| 2.11 | «el almirante Thomas Cochrane» | Una fragata de la escuadra chilena fondeada; las barras de plata suben; el barco sale del cuadro por la izquierda. La marca del riel, vacía. 3 s sin voz | Z | quieta (se mueve el barco) | N10, E `barra-plata`, N34 (barras apiladas), N46 (Cochrane) |
| 2.12 | «Saqueo patriota.» | Todo se apaga; la palabra a pantalla completa, quieta | O (la vela de la fragata tapa el cuadro) | quieta | P |

### ESC 3 — Lo tomado se vuelve deuda (10 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 3.1 | «el cónsul de Estados Unidos llamó invasores» | El riel en mayo de 1824; la carta de Tudor llena el cuadro (`RECREACIÓN`), «invasores» subrayado; los cuatro adjetivos entran en la pausa | R | viaje y quieta | E `obj-13-carta-elias` (papel), `medallon-tudor` |
| 3.2 | «Para entonces mandaba Simón Bolívar» | Dos marcas en el riel (`1822 · SAN MARTÍN DEJA EL PERÚ`, `1823 · LLEGA BOLÍVAR`); la foto de Bolívar | O (la carta se dobla y descubre el riel) | quieta | E `medallon-bolivar` |
| 3.3 | «la fortaleza del Callao» | La foto de Bolívar se abre al Real Felipe visto desde el mar, con un mercante español fondeado | Z | dolly | N24, N08 |
| 3.4 | «los adornos de plata de las iglesias» | El cáliz y el candelero pasan al cofre del ejército; no se dibuja a nadie arrancándolos | C | quieta | E `obj-49`, `obj-50-cofre-caudales` |
| 3.5 | «el Congreso lo recompensó» | El acta de Bolívar, grande (6 s sin voz); sello `RECOMPENSADO · 1826` | O | quieta | P (Acta) |
| 3.6 | «Bolívar y su mariscal Sucre» | Sucre junto a Bolívar; hilo crudo a La Serna, al otro lado de la costura | R corto | viaje | E `medallon-sucre` |
| 3.7 | «le quedaba un reclamo contra el Estado» / «un billete del gobierno» | De cada cosa tomada sale un papel `RECLAMO`; uno se vuelve billete | C | quieta | N32 (billete, recibo), E `obj-15-recibo-novoa` |
| 3.8 | «emitía más billetes sin respaldo» / «ya nadie quería prestarle» | Los billetes se multiplican y pierden color; una mano cierra un cofre. 2 s sin voz | = | quieta | E `obj-51-fajo-billetes`, N33 (mano) |
| 3.9 | «tapar el saqueo con más deuda pública» / «la gente común» | Hojas `DEUDA PÚBLICA` cubren los papeles; la flecha larga `SE PAGARÁ MÁS CARO` sale del cuadro hacia la derecha. Silencio de 2 s | F (la hoja que cae tiene la forma del billete) | quieta | P |
| 3.10 | «se volvió deuda» | Vista del tramo 1820–1826, carril de adentro, sin rótulos de flecha. 5 s | abre | abre y quieta | P |

### ESC 4 — El primer préstamo (10 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 4.1 | «Volvamos a mil ochocientos veintidós, a Londres» | El riel retrocede de 1826 a 1822 y la cámara sube al carril de afuera | R | viaje, `pesado` | P |
| 4.2 | (pausa) | Panorama de la City desde el Támesis, con paralaje: barcazas, el puente viejo, la cúpula de San Pablo | Z | paneo lento | N16 |
| 4.3 | «dos enviados y amigos de San Martín» | Un paquebote llega al muelle; las fotos de García del Río y de Paroissien bajo un clip; flecha `ENVIADO A LONDRES`, que viene desde 1821 | C | quieta | N12, E `medallon-garcia-del-rio-v2`, `medallon-paroissien-v2` |
| 4.4 | «un banquero de Londres, Thomas Kinder» | Una calle de la City con faroles de gas; la silueta de Kinder; su acta se abre | O (un coche de caballos cruza) | quieta | N19, E `medallon-silueta-civil-1830-chistera` |
| 4.5 | «Un bono es un papel de deuda» / «prometía devolverle cien libras» | Pizarra: el bono `£100`; una mano con chistera entrega monedas y recibe el bono; `DEBE: 100 · 6 % AL AÑO · 30 AÑOS` | C | quieta | E `obj-10-bono-deuda-externa`, N21 (figura de espaldas) |
| 4.6 | «al Perú le llegaban setenta y cinco» / «habló de usura» | Dos barras, `LO QUE DEBE: 100` y `LO QUE RECIBE: 75`; el rótulo `6 % AL AÑO` colgado de la de cien. 2 s sin voz. Tira `USURA = …` y el recorte del periódico | = | quieta | P, E `obj-11` |
| 4.7 | «hacía negocios privados con el mismo Kinder» | Las dos piezas en el riel; flecha doble `NEGOCIOS PRIVADOS`; se pegan los dos puros. M3: el gato y la pluma | O (el bono se dobla) | quieta | N33 (puros), N40 (gato: pluma), N47 (Paroissien) |
| 4.8 | «José de la Riva-Agüero como primer presidente» | La cámara baja al carril de adentro en 1823: una sala con bancas; la foto de Riva-Agüero | R (vertical: cambia de carril) | viaje | N25, E `medallon-riva-aguero` |
| 4.9 | «cien mil pesos del préstamo y valiosas tierras» | La flecha acusada, con su «?» y `SEGÚN LA ACUSACIÓN` | = | quieta | P |
| 4.10 | «el general La Fuente, el mismo que lo había depuesto» | La foto de La Fuente, con medio marco añil y la expresión de acusador; las flechas `LO DEPONE, 1823` y `«DILAPIDACIÓN»`. 4 s | C | quieta | N48 (La Fuente acusador) |

### ESC 5 — El segundo préstamo y el impago (10 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 5.1 | «se firmó un segundo préstamo» | El riel en enero de 1825, carril de afuera: el segundo contrato | R | viaje | E `obj-22` |
| 5.2 | «el comerciante John Parish Robertson» | La otra silueta y sus dos flechas; 3,5 s | = | quieta | E `medallon-silueta-robertson` |
| 5.3 | «Kinder no entregó el dinero convenido» | En la carta náutica, el barco del dinero se detiene a mitad del Atlántico | Z | quieta (se mueve el barco) | E `fondo-mapa-ruta-1825`, N11 |
| 5.4 | «la otra mitad se fue en comisiones…» | Las cien monedas: cincuenta en tres montones arriba; cincuenta cruzan el riel. 3 s sin voz; M4 | F (la estela del barco es la fila de monedas) | quieta | E `obj-12-monedas`, N40 (gato: esconde) |
| 5.5 | «pagos exagerados a oficiales del ejército de Bolívar» | Carril de adentro: las monedas van a la nota de los oficiales; Bolívar con el reloj | C | quieta | N49 (Bolívar ansioso), E `reloj-bolsillo` |
| 5.6 | «se desplomó la bolsa de Londres» | El patio de la bolsa con gente de espaldas; la lista impresa de precios; la línea del bono peruano cae | Z | dolly | N17, N20 |
| 5.7 | «el Perú dejó de pagar» | La línea que cae es el corte rojo del carril de afuera en 1826; sello `IMPAGO` | F | quieta | P |
| 5.8 | «sus bonos llegaron a caer a treinta» | El bono llena su blanco: `PRECIO: 30 DE CADA 100`; la carta de Olmedo y Paredes; M5; el libro de 1826 con su hilo crudo. 4 s | = | quieta | E `obj-10`, `libro-londres-1826`, N41 (cuervo: suelta la galleta) |
| 5.9 | «esos diplomáticos terminaron siendo acreedores» / «no volvió a abrirse» | La legación vacía; la nota de los diplomáticos y su flecha; después la barra `BOLSA CERRADA · 1826–1849` corre por el riel y la cámara la sigue, ida y vuelta | O (la carta cruza), después R | viaje | N18 (variante vacía), P |
| 5.10 | «¿Con qué iba a pagar el Perú…?» | Vista del tramo 1822–1826, carril de afuera, con la pregunta sobre el corte. 4 s | abre | abre y quieta | P |

### ESC 6 — La plata que se iba por mar (11 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 6.1 | «la plata y el oro del país salían por mar» | El riel vuelve a 1819 y la cámara baja a la franja de mar | R | viaje, `pesado` | N13 (mar), P |
| 6.2 | «El cónsul británico en Lima hizo una cuenta» / «veintisiete millones» | La cuenta de Ricketts; sobre la barra `1819–1825`, tres barcos de guerra distintos cargan de día; la cifra | C | paneo lento sobre los tres barcos | N07, N14, N15, E `obj-52-fragata-guerra` |
| 6.3 | «una parte salía de contrabando» | La barra de plata de los contrabandistas y su flecha; M6: el gato en el muelle. 3 s | = | quieta | E `barra-plata`, N40 (gato: muelle) |
| 6.4 | «La plata piña era la plata recién sacada del mineral» / «debía pagarle un impuesto al Estado» | Pizarra: la piña sale de la mina y pasa por la caja `IMPUESTO A LA PLATA` (chico: `PAGARLO ERA «QUINTAR»`); una parte baja al riel, sin dibujarla como un quinto | O (una vela cruza) | quieta | E `obj-30-plata-pina`, `plata-pina-cono`, P |
| 6.5 | «el minero podía vendérsela antes…» / «sin pagar nada» | La piña esquiva la caja, pasa a la mano del comerciante y sube al barco; la parte del impuesto queda punteada: `NO PAGÓ`. 2,5 s sin voz | = | quieta | N33 (mano), P |
| 6.6 | «Heinrich Witt, lo dejó escrito en su diario» / «Antony Gibbs» | El diario abierto (`RECREACIÓN`); la ficha ocre de Gibbs | Z | dolly corto | E `obj-25-cuaderno-manuscrito-abierto` |
| 6.7 | «el arriero que había traído plata piña desde Arequipa» | Arequipa con su volcán y una recua que baja; el arriero de espaldas | C (de la página al paisaje) | paneo | N26, N27 |
| 6.8 | «Se hizo esa noche, sin contratiempos» | El muelle del Callao de noche, en tres capas: el farol y los cajones; el bote; la fragata. 6 s sin voz, solo el agua | F (el perfil del volcán es la proa en sombra) | quieta | E `fondo-callao-noche`, `obj-53-bote-remos`, `obj-59-farol`, N07 |
| 6.9 | «protegía el contrabando y desvió fondos públicos» | El riel a fines de los años veinte: La Fuente, con su segunda expresión; las dos flechas; se pegan la cadena, los lentes y el reloj | R | viaje y quieta | N48 (La Fuente mañoso), E `cadena-oro`, `lentes-oscuros`, N33 (reloj de oro) |
| 6.10 | «era el mismo La Fuente» | El marco se completa: mitad añil, mitad almagre; brilla su cita de 1824. 4 s | = | quieta | P |
| 6.11 | «protegida por las autoridades que debían detenerla» | La ley de aduanas como recorte; la flecha de castigo, tachada. 5 s | O (la hoja de la ley cruza) | quieta | E `obj-18-hoja-ley` |

### ESC 7 — Un tesoro de excremento (10 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 7.1 | «estaba en las islas de la costa: el guano» | El riel corre de 1826 a 1840 siguiendo la barra de la bolsa cerrada; el papel del riel vuelve a estar entero | R | viaje, `solemne` | P |
| 7.2 | (pausa de 3 s) | Las islas, en panorama grande; las aves, en una capa aparte | Z | paneo lento | N29, N30 |
| 7.3 | «Unos experimentos de los años treinta» | El frasco con `N` y `P`; el hueso y la sangre seca, en gris | C | quieta | E `obj-54-frasco-laboratorio`, `obj-60-hueso-harina-sangre` |
| 7.4 | «el presidente Agustín Gamarra y su ministro…» | En el riel, noviembre de 1840: las dos fotos, la flecha de cargo, el contrato con su lacre; las medallas en la ficha de Gamarra | O (un ave cruza cerca de cámara) | quieta | E `medallon-gamarra`, `medallon-castilla`, N34 (medallas) |
| 7.5 | «Por nueve años, una sola sociedad» | La barra punteada `MONOPOLIO PACTADO: 1840–1849` | = | quieta | P |
| 7.6 | «El peruano había sido socio de Kinder y de Robertson» | La cámara retrocede a 1822–1825 por el carril de afuera; aparece la ficha de Quirós; se desclava y cruza el riel en arco hasta 1840. 5 s sin voz | R | viaje largo: sigue a la ficha | P |
| 7.7 | «pagó solo noventa mil pesos» / «una guerra con Bolivia» | La flecha `SOLO 90 000 PESOS`, el saco de guano; el corrector corta la barra en 1841: `RESCINDIDO` | = | quieta | E `saco-guano`, P |
| 7.8 | «al menos cincuenta por ciento» | El informe de Pickett (`RECREACIÓN`); un barco guanero carga junto a la isla. Después, M7: la sorpresa del gato sobre ocre, 1,4 s | C, y K de ida y de vuelta | quieta | N31, E gato-sorpresa |
| 7.9 | «fuentes independientes dan fe de sobornos» / «El general Francisco de Vidal» | El sobre; cadena chica y lentes en la esquina de la cartulina de Quirós; Vidal firme; Fonseca en silueta con el fajo; la flecha punteada | O (el sobre cruza) | quieta | E `sobre` (hoja Ep. 2), `medallon-silueta-fonseca`, N33 (fajo), N50 (Vidal firme) |
| 7.10 | «fue a parar a un antiguo socio del banquero…» | El acta de Quirós, grande, con su sello. 6 s | C | quieta | P (Acta) |

### ESC 8 — La década de los adelantos (9 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 8.1 | «casas comerciales llamadas consignatarias» | Pizarra: `ESTADO (DUEÑO)` → `CONSIGNATARIO` → `COMPRADORES`; un barco guanero cruza el esquema | R (de 1841 a 1842) y C | quieta | N31, P |
| 8.2 | «cobraba una comisión y le cargaba al Estado los gastos» / «préstamos a cuenta» | Dos papeles van al Estado; la flecha de vuelta, `ADELANTO = …`. 2 s sin voz | = | quieta | P |
| 8.3 | «Son doce al año» | Dos barras: `12 %` y `6 %` | = | quieta | P |
| 8.4 | «sobornar a funcionarios de sucesivos gobiernos» | La nota de los funcionarios y la flecha `SOBORNOS` | O (un saco de guano cae y tapa) | quieta | E `saco-guano` |
| 8.5 | «el consignatario más importante fue la casa Gibbs» | En el riel, 1842: la ficha ocre de Gibbs, que viene de 1825 con un hilo; la barra `1842–1861` sale del cuadro | R corto | viaje y quieta | P |
| 8.6 | «llevaba las cuentas, y además era el prestamista» | Los dos sombreros de papel sobre el consignatario; `1846: EL GOBIERNO ORDENA INVESTIGAR…` | C | quieta | P |
| 8.7 | «Un diplomático de Estados Unidos contó…» | La carta de Clay (`RECREACIÓN`), 11 de enero de 1848 | O (la carta cruza) | quieta | E `medallon-clay`, `obj-09-folio-sencillo` |
| 8.8 | «una cuarta parte» / «la quinta parte» / «unos cinco» | La barra de cien: 75 en moneda y 25 en papel; el trozo de 25 se encoge a 5; `75 + 5 = 80`. 4 s sin voz; M8 | = | quieta | E `papeles-deuda`, N41 (cuervo: papel), N33 (mano de la ventanilla) |
| 8.9 | «unos cinco millones y medio» / «Entonces…» | La ficha de Vizcarra y la cifra; después, vista del tramo 1840–1848. 5 s | F (la barra de 80 es la barra de la década sobre el riel) y abre | abre y quieta | P |

### ESC 9 — El arreglo de 1849 y el balance (15 planos)

| # | Ancla de la voz | Qué se ve | Trans. | Cámara | Recursos |
|---|---|---|---|---|---|
| 9.1 | «había que arreglar la deuda vieja» | El riel en 1849, carril de afuera; el corte rojo de 1826 al fondo; el decreto de 1842, tachado | R | viaje | E `obj-18-hoja-ley` |
| 9.2 | «se lo encargó a dos comisionados peruanos» | Castilla, ahora `PRESIDENTE · 1845–1851`; el collage de los comisionados | = | quieta | E `cuerpo-levita`, `bono-londres`* |
| 9.3 | «se cambiaron por bonos nuevos» / «también se les dio su bono» / «casi el doble» | La mesa del canje: bonos viejos a la izquierda, nuevos a la derecha; la segunda pila; las dos, junto al contorno de lo prestado | Z | quieta | N35 (bonos viejos y nuevos), E `fondo-mesa-expediente` |
| 9.4 | «la mitad de lo que dejara el guano» | La flecha sale de las islas en 1840, cruza el riel y sube a los bonistas en 1849; la costura ocre cierra el corte. 3 s sin voz | O (la flecha cruza el cuadro) | abre | P |
| 9.5 | «le pidieron para ellos una comisión de medio por ciento» | La mano tendida hacia Gibbs, con la flecha punteada; el papel de vuelta | C | quieta | N33 (mano), P |
| 9.6 | «Terminaron eligiendo a otra casa» / «un premio no revelado» | La mano gira hacia Murrieta; el contrato; `«PREMIO»` en rojo; los dos puros | = | quieta | N33 (puros), E `sobre` |
| 9.7 | «más que duplicaron esa ganancia» | Cadena chica y lentes sobre el collage; el recorte de Mendiburu; M9; el acta de Osma y Barreda. 6 s | O (el recorte cruza) | quieta | E `cadena-oro`, `lentes-oscuros`, N40 y N41 (M9) |
| 9.8 | «la cuenta que sacó Alfonso Quiroz» … «casi catorce» | El riel vuelve a la costura de 1821: dos barras sobre sus años, `1810–1820: 41 %` y `1821–1829: 139 %`; el medallón de Quiroz; el hilo crudo al pliego del Ep. 1. 3 s sin voz | R | viaje largo y quieta | E medallón de Quiroz, `lupa`, P |
| 9.9 | «un juicio en Inglaterra» | El acta de Kinder, en 1826: la denuncia, el castigo tachado, el sello | C | cierra | P |
| 9.10 | «por la sospecha de que ellos mismos…» | El riel hasta 1849: el sello de los comisionados. Al pasar se encienden los sellos de Bolívar y de Quirós | R | viaje | P |
| 9.11 | «lo sacaron de la vicepresidencia» / «llegó a ministro de Hacienda» | De vuelta a 1831 y después a 1843: los dos pasos del sello de La Fuente. M10. 5 s | R | viaje, se detiene, viaje | N40 y N41 (M10), P |
| 9.12 | «José de La Mar devolvió a su legítimo dueño la hacienda» | 1827: La Mar con marco añil; la viña de Ocucaje con su cinta `DEVUELTA A SU DUEÑO`; el acta corta. 4 s | Z | dolly lento | E `medallon-la-mar`, N02 |
| 9.13 | «Londres quedó arreglado» / «Eran reclamos que casi no valían nada» | El carril de adentro, de 1821 a 1849: los papeles `RECLAMO`, grises | O (la cinta de la hacienda cruza) | paneo por el carril | P, N32 |
| 9.14 | «una ley abrió el camino para pagarlos» | 1850: la hoja con lacre `LEY DEL 16 DE MARZO DE 1850`; los papeles recuperan el color. Después, el riel completo. 6 s | = y abre | abre, `solemne` | E `obj-18`, `sello-lacre` |
| 9.15 | «Próximo episodio: La deuda defraudada.» | Pruebas de imprenta, índice, tarjeta `PRÓXIMO · 1850 · LA DEUDA DEFRAUDADA` y la pregunta | F (la hoja de la ley es la prueba de imprenta) | quieta | P |

\* `bono-londres.png` trae el Parlamento posterior a 1834 (informe del A2): no se usa; va el bono `obj-10`.

**Cuenta de planos:** 106. **Cámara quieta** en la mayoría; los viajes por el riel son 22, y cada uno coincide con un cambio de año que dice la voz.

## 3. Recursos nuevos, por generar en Higgsfield

Tamaños: **G** = grande, para paneo y zoom sin pixelar (lado largo de 4096 px o más, apaisado, con fondo); **M** = medio (2k, con fondo); **R** = recorte sin fondo (2k, sobre un color plano que se quita por programación). Todo en el estilo de la serie (grabado coloreado sobre papel), **sin texto dentro de la imagen** y **sin banderas** (se dibujan aparte, sección 3.1). Sin personas en las haciendas; las figuras humanas, de espaldas o en silueta.

| # | Qué | Tam. | Planos | Cuidado de época |
|---|---|---|---|---|
| N01 | Hacienda de caña con trapiche, costa central | R | 2.7 | Sin chimenea de vapor |
| N02 | Viña con casa-hacienda y lagar (Ocucaje) | R | 2.7, 9.12 | `[VERIFICAR]` que Ocucaje fuera viña en la década de 1820: el libro solo dice «una valiosa hacienda en la costa» |
| N03 | Casa-hacienda con portada y capilla | R | 2.7 | — |
| N04 | Huerta con acequia y tapial, cerca de Lima | R | 2.7 | — |
| N05 | Casona de Lima con balcón de cajón | R | 2.7 | — |
| N06 | Valle de la costa central con varias haciendas, vista alta | G | 2.7 | Fondo del paneo |
| N07 | Fragata de guerra británica, de costado | R | 6.2, 6.8 | Velas, sin vapor |
| N08 | Navío de guerra español, de costado | R | 1.3, 3.3 | — |
| N09 | Transporte de tropas de la expedición de 1820 | R | 1.2 | — |
| N10 | Fragata de la escuadra chilena (Cochrane), tres cuartos | R | 2.11 | — |
| N11 | Bergantín mercante británico | R | 5.3 | — |
| N12 | Paquebote de pasajeros, 1822 | R | 4.3 | Sin ruedas de vapor |
| N13 | Franja de mar del Pacífico, apaisada, para repetir sin costura | G | 6.1 | — |
| N14 | Corbeta de guerra británica | R | 6.2 | — |
| N15 | Bergantín de guerra británico | R | 6.2 | — |
| N16 | La City desde el Támesis: barcazas, el puente viejo de Londres, San Pablo | G | 4.2 | **Sin** la torre del reloj del Parlamento (terminada en 1859), sin Tower Bridge (1886–1894), sin ferrocarril. El puente es el viejo, el medieval: sin casas encima desde 1761 y con balaustrada; siguió en uso hasta que se abrió el nuevo, el 1 de agosto de 1831. Para 1822 no se dibuja la obra del puente nuevo (empezó en 1824). Fuente: `fuentes.md`, «Pasada de fe del guion v5» |
| N17 | Patio de la bolsa de Londres con comerciantes de espaldas | M | 5.6 | El Royal Exchange de 1825 es el segundo edificio (Edward Jarman, abierto en 1669), con patio y arcadas; se quemó el 10 de enero de 1838, y el actual es de 1844. `[VERIFICAR]`: los bonos extranjeros no se negociaban allí sino en la Stock Exchange de Capel Court (abierta en 1801) o en su sala de fondos extranjeros; si el plano quiere ser «la bolsa» donde cayó el bono peruano, falta fuente del interior de esa sala. Mientras tanto, el patio va rotulado `LA CITY DE LONDRES, 1825`, no «la bolsa» |
| N18 | Interior de una casa bancaria: pupitres altos, libros mayores, ventana con lluvia; y la misma, vacía | M ×2 | 0.3, 5.9 | Velas o lámparas de aceite adentro; sin máquinas de escribir |
| N19 | Calle de la City con faroles de gas, coches de caballos y lluvia | M | 4.4 | Chisteras, no sombreros hongo (de memoria: 1849, `[VERIFICAR]`); sin buzones ni estampillas (de memoria: 1840) |
| N20 | Lista impresa de precios de la bolsa, en blanco | R | 5.6 | `[VERIFICAR]` cómo se publicaban los precios |
| N21 | Caballero de la City de espaldas, con chistera (dos poses) | R | 4.5 | — |
| N22 | Bahía desierta de la costa sur del Perú, con dunas | G | 1.2 | — |
| N23 | Lima hacia 1821: desde el río, con torres; y una calle de comerciantes | G + M | 1.6, 2.3 | — |
| N24 | El Real Felipe desde el mar | M | 3.3 | — |
| N25 | Sala con bancas de madera (el Congreso de 1823) | M | 4.8 | Genérica: `[VERIFICAR]` el local |
| N26 | Arequipa con su volcán y un camino que baja a la costa | G | 6.7 | — |
| N27 | Arriero de espaldas con mulas cargadas | R | 6.7 | — |
| N29 | Islas guaneras, panorama grande, con oleaje | G | 7.2 | Sin muelles ni rieles (son posteriores) |
| N30 | Hoja de aves guaneras en vuelo (piquero, guanay, pelícano) | R | 7.2, 7.4 | — |
| N31 | Barco de carga de la década de 1840 junto a una isla | R | 7.8, 8.1 | Velas |
| N32 | Hoja de papeles: billete del gobierno, recibo de préstamo forzoso, legajo de secuestro con sello | R | 1.8, 2.6, 3.7, 9.13 | Sin texto legible |
| N33 | Hoja de utilería: dos puros, reloj de oro, fajo de billetes verdes de historieta, tres manos de levita (tendida, que recibe, que cierra un cofre) | R | varias | Los billetes verdes y los puros son exageración de hoy, a propósito (§17.7) |
| N34 | Hoja de plata: barras apiladas, cajón de barras, medallas de oro y de plata | R | 2.11, 7.4 | — |
| N35 | Hoja de bonos: los viejos de 1822 y 1825 y uno nuevo de 1849, con cupones | R | 9.3 | Sin viñetas de edificios |
| N40 | Gato, cinco hojas de poses: la moneda (M1), la pluma (M3), la moneda escondida (M4), el muelle y el pescado (M6), la chistera pisada y la caída (M9, M10) | R ×5 | M1–M10 | Con la hoja de personaje como referencia; con sombra de contacto por programación (pendiente 8 del A2) |
| N41 | Cuervo, cuatro hojas de poses: la galleta (M2), la galleta que cae (M5), la ventanilla y el papel (M8), el ala en la cara y la mandíbula (M9, M10) | R ×4 | M2–M10 | Igual |
| N46 | Cochrane: medallón desde un retrato de dominio público | R | 2.11 | `[VERIFICAR]` retrato y licencia; sin retrato, silueta |
| N47 | Paroissien, expresión «cerrando un trato» | R | 4.7 | Desde su medallón; `RECREACIÓN` |
| N48 | La Fuente, dos expresiones: acusador y mañoso | R ×2 | 4.10, 6.9 | Desde `medallon-la-fuente-1825`; `RECREACIÓN` |
| N49 | Bolívar, expresión ansiosa, con reloj de bolsillo | R | 5.5 | Desde su medallón; `RECREACIÓN` |
| N50 | Vidal, expresión firme | R | 7.9 | Desde su medallón; `RECREACIÓN` |

(Los números N28, N36 a N39 y N42 a N45 quedaron libres.)

### 3.1 Banderas (por programación; cotejadas el 1 de diciembre de 2026: lo abierto está en la última columna)

Se dibujan como vector propio sobre cada casco, desaturadas, para que el generador no las invente. La pasada de fe abrió una fuente para cada una (`fuentes.md`, «Pasada de fe del guion v5», «Banderas»); lo que sigue de memoria va dicho.

| Bandera | Para | Diseño cotejado | Queda abierto |
|---|---|---|---|
| Británica de guerra, 1819–1825 | N07, N14, N15 | Pabellón liso (rojo, blanco o azul) con la Unión de 1801 en el cantón. Hasta 1864 el color era el de la escuadra del barco; el blanco llevaba además la cruz roja de San Jorge | `[VERIFICAR]` cuál de los tres llevaban los barcos de la estación de Sudamérica y el Pacífico. Sin fuente, no se elige: los tres barcos van con el pabellón recogido o visto de canto |
| Británica mercante | N11, N12 | Pabellón rojo con la Unión en el cantón (las instrucciones navales de 1808 lo mandan para los mercantes) | — |
| Española de guerra | N08 | La de 1785: tres franjas, roja, amarilla y roja, la amarilla del doble de ancho, con el escudo reducido a Castilla y León. Desde 1793 ondea también en plazas marítimas y castillos de la costa (vale para el Real Felipe, N24) | — |
| Española mercante | (si aparece) | La de 1785 para «las demás embarcaciones»: los mismos colores sin escudo, en cinco franjas (amarilla, roja, amarilla ancha, roja, amarilla) | — |
| Chilena | N10 | La de la estrella solitaria, oficial desde el 18 de octubre de 1817: franja blanca arriba y roja abajo, cantón azul con una estrella blanca | `[VERIFICAR]` si la escuadra de 1820–1821 llevaba esa u otra propia de la expedición; con la nacional no se afirma nada falso |
| Peruana, 21 de octubre de 1820 | marca de 1820–1821 | Decreto de San Martín: dividida por diagonales en cuatro campos, blancos el de arriba y el de abajo, encarnados los de los lados; al centro, corona de laurel con un sol que sale detrás de sierras, sobre el mar | — |
| Peruana, 15 de marzo de 1822 | marca de 1822 | Decreto de Torre Tagle: franja blanca horizontal entre dos encarnadas, con un sol al centro. Se confundía con la española | — |
| Peruana, 31 de mayo de 1822 | marcas de 1822–1824 | Tres franjas verticales, encarnada, blanca y encarnada, con el sol al centro | El día del decreto sale de un artículo sin nota; la *Gaceta* que lo publica es del 12 de junio de 1822 |
| Peruana, 25 de febrero de 1825 | marcas desde 1825 | Ley del Congreso: tres franjas verticales, las de los extremos encarnadas, con el escudo nuevo al centro; el pabellón de los mercantes, «sencillo, sin escudo ni otra insignia» | — |
| Francesa | mercante apagado del plano 6.2 | Blanca lisa: es la bandera de la Restauración, de 1815 a 1830; la tricolor vuelve con la revolución de julio de 1830 | — |
| De Estados Unidos | mercante apagado del plano 6.2 | Trece franjas y 24 estrellas desde el 4 de julio de 1822 (23 entre julio de 1820 y julio de 1822) | La disposición de las estrellas no estaba fijada: se dibujan en filas, chicas, sin contarlas en primer plano |

### 3.2 Créditos (estimación)

| Tanda | Imágenes | Créditos a ≈ 1 por imagen | Con la tarifa medida en el A2 (2 por generación a 2k y calidad alta) |
|---|---|---|---|
| A · Haciendas (N01–N06) | 6 | 6 | 12 |
| B · Barcos y mar (N07–N15, N31) | 10 | 10 | 20 |
| C · Londres (N16–N21) | 7 | 7 | 14 |
| D · El Perú (N22–N27, N29, N30) | 9 | 9 | 18 |
| E · Hojas de objetos (N32–N35) | 4 | 4 | 8 |
| F · Mascotas (N40, N41) | 9 | 9 | 18 |
| G · Retratos y expresiones (N46–N50) | 6 | 6 | 12 |
| **Total** | **51** | **≈ 51** | **≈ 102** |

Con un 25 % de repeticiones, entre 64 y 128 créditos. Las imágenes grandes (N06, N13, N16, N22, N23, N26, N29) pueden costar más que las de 2k: `[VERIFICAR]` con el estimador de Higgsfield antes de la tanda. El último saldo medido es el del A2: 669 créditos.

## 4. Recursos que ya existen

Están en la galería del Ep. 3 (`public/videos/003-la-deuda-defraudada/imagenes/`, fuera de git: `chatgpt/` para objetos y fondos, `retratos/` para medallones), en `public/compartido/imagenes/expediente/` y en la del Ep. 1 (`public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/`). `public/videos/002-saqueo-patriota/` no tiene carpeta de imágenes: el Ep. 2 usa esas galerías (`imagenes_ep2.md`).

- **Medallones** (para las fotos de expediente, recortadas por programación): San Martín, Monteagudo, Bolívar, Sucre, Riva-Agüero, La Fuente (y `medallon-la-fuente-1825`), García del Río (v2), Paroissien (v2), Echenique, Gamarra, Castilla, Vidal, La Mar, Osma, Mendiburu, Tudor, Clay, Pezuela, La Serna, Ulloa, Jorge Juan; siluetas: `civil-1830` (el abogado), `civil-1830-chistera` (Kinder), `robertson`, `fonseca`, `barrere`, `ricketts`, `pickett`, `barreda`, `rivero`, `proctor`, `sanchez-carrion`.
- **Objetos y papeles** (`chatgpt/`): `obj-22-contrato-emprestito`, `obj-10-bono-deuda-externa`, `obj-11-pagina-periodico`, `obj-27-moneda-plata`, `obj-43-moneda-oro-libra`, `obj-31-balanza`, `obj-12-monedas`, `obj-26-legajo-atado`, `obj-03-folio-reclamo-pestana-roja`, `obj-09-folio-sencillo`, `obj-13-carta-elias`, `obj-15-recibo-novoa`, `obj-18-hoja-ley`, `obj-23-folleto-cerrado`, `obj-25-cuaderno-manuscrito-abierto`, `obj-29-barra-plata`, `obj-30-plata-pina`, `obj-49-caliz-candelero`, `obj-50-cofre-caudales`, `obj-51-fajo-billetes`, `obj-52-fragata-guerra`, `obj-53-bote-remos`, `obj-54-frasco-laboratorio`, `obj-59-farol`, `obj-60-hueso-harina-sangre`, `obj-61-letrero-se-vende`, `obj-65-cajon-escritorio`, `obj01-06-islas`, `obj01-06-mar`, `obj01-07-barco`.
- **Fondos** (`chatgpt/`): `fondo-callao-noche`, `fondo-mapa-ruta-1825`, `fondo-mesa-expediente`. Del Ep. 1: `callao-puerto`, `lima-plaza-colonial`, `libro-londres-1826`.
- **Expediente** (`compartido/imagenes/expediente/`): el corcho (`corcho-fondo.jpg`), las chinches, las cartulinas, y los recortes `barra-plata`, `bolsa-monedas`, `bono-londres` (no se usa), `cadena-oro`, `cuerpo-levita`, `exclamacion`, `lentes-oscuros`, `lupa`, `moneda-plata`, `pagare`, `papeles-deuda`, `plata-pina-cono`, `reloj-bolsillo`, `saco-guano`, `sello-lacre`; las hojas del gato, del cuervo y `cuervo-hoja-moneda`.
- **Lo que el v5 deja de usar:** las dos poses del cuervo con la moneda (el cuervo de la ESC 8 ya no roba: le roban) y el bono con el Parlamento.

## 5. Lo que este plan le pide al código (no se tocó)

Va a `src/` y al laboratorio, que son de la muestra 20 (paso 2a): el riel con tramos de ancho distinto y la barra de duración; el corcho sin fin; el marco de bando (almagre, añil, partido y rayado) con su pestaña; la regla del foco (apagar y ocultar rótulos fuera de la zona encendida); el acta doblada que cuelga de una foto; el constructor que falla si una pieza entra antes de su ancla; la cámara con profundidad para los planos «dolly». Siguen pendientes del A2: el estado `acusada` de la flecha, el hilo crudo, la sombra de contacto de los recortes de las mascotas.
