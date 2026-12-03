# Ep. 1 · recursos v7: expresiones, siluetas expresivas, figuras en movimiento y Túpac Amaru II de pie

Pedido de Gerson después de ver el animatic A6 (2026-12-03), en tres puntos:

1. más imágenes por virrey o personaje, con expresiones según el contexto, como se hizo con Amat; que los
   criollos que denunciaron a Amat, la mula y los trabajadores estén más animados, con más cuadros por imagen;
2. que los medallones de silueta sin rostro también expresen, con la silueta;
3. una imagen nueva de José Gabriel Condorcanqui (Túpac Amaru II), más heroica: la actual lo hace ver santo y
   algo vulnerable.

Nada de esto está integrado en `escenas.json` ni en el motor: son recursos listos para que se monten. Lo que
sigue lo decide Gerson (ver «Lo que decide Gerson»).

## Cómo se hizo

- **Una generación = una hoja.** Cada hoja dibuja al mismo personaje 4, 6, 8 o 12 veces en cuadrícula, a la
  misma escala y en la misma posición, con la imagen que ya tenía el personaje como referencia
  (`image_references` de Higgsfield; la referencia de estilo de los medallones es la hoja v5 de siluetas, job
  `78f81a29-f723-4716-9e23-f36147f1a7ac`). Es el método de `ciclos_v6.md`.
- **Corte:** `python3 videos/005-la-plata-y-el-mercurio/recortar_v7.py` (desde `historia/`). Usa las funciones de
  `recortar_ciclos_v6.py` (componentes conexos del alfa; lo suelto se pega al cuadro de su celda: las líneas de
  temblor de Amat, las piedras de la barreta, la bolsa en el aire del comprador). Registra todos los cuadros de una
  hoja en un lienzo común con un ancla: el borde inferior del busto para las expresiones, los pies o los cascos para
  las figuras. Las medidas (lienzo, ancla, alto y ancho por cuadro, salto 1−IoU entre vecinos) quedan en
  `medidas_v7.json`.
- **Revisión a ojo** de cada hoja sobre gris (identidad, manos, época, estilo) y de las «cebollas» (todos los
  cuadros encimados: lo fijo se ve nítido si el registro es bueno) en `out/cuadros/a7-ciclos/*-cebolla.png`, con
  GIF a 12 fps de cada ciclo en `out/cuadros/a7-ciclos/*.gif`. Dos ciclos se recortaron otra vez después de mirar
  la cebolla: la barreta (las piedras caían en el cuadro vecino; se juntan con `une=40`) y el comprador (el ancla de
  celda movía el cuerpo; se ancla a los pies: salto mediano de 0,35 a 0,18).
- **Hojas de contacto:** `out/cuadros/a7-expresiones.jpg` (bustos, medallones y las cinco candidatas de Túpac) y
  `out/cuadros/a7-ciclos.jpg` (figuras en movimiento).
- **R2:** `npm run recursos:subir` subió las 204 piezas y las 35 hojas originales; `recursos:estado` queda en
  «Sin subir: 0». El manifiesto (`recursos/manifiesto.json`) está actualizado y sin commitear.

## Dónde quedó cada cosa

| Qué | Carpeta |
|---|---|
| Expresiones (bustos), una carpeta por personaje | `public/compartido/imagenes/expediente/expresiones/v7/<personaje>/<hoja>-NN-<gesto>.png` |
| Medallones de silueta expresivos | `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/medallon-silueta-<quién>-<gesto>.png` |
| Figuras en movimiento (12 fps) | `public/compartido/imagenes/expediente/figuras/v7/<acción>/<acción>-NN.png` |
| Túpac Amaru II de pie | `public/videos/003-la-deuda-defraudada/imagenes/retratos/tupac-amaru-de-pie.png` (+ `-alt-f`, `-alt-c`, `-alt-a`, `-alt-d`) |
| Hojas originales | `public/compartido/imagenes/expediente/hojas/v7/` |

Los espejos (mirar al otro lado) no se guardan: se hacen por programa, como en v6. Las expresiones son piezas de
toda la serie (Amat, Ulloa, Castelldosrius, los reyes y los virreyes vuelven en otros episodios); las siluetas
son de este episodio.

## A. Inventario (antes de v7)

Lo que había en el A6 (`animatic_escenas.py`) por personaje o figura, y cuándo aparece en el guion (tiempo del A6,
1096,13 s). La emoción anotada es la que **narra el guion**; la expresión que se le dio es una interpretación
(ver B).

| Personaje o figura | Imágenes antes de v7 | Dónde aparece y qué dice el guion |
|---|---|---|
| Manuel de Amat (virrey) | 3: retrato, `amat-furioso`, `amat-mano-extendida` | s06 9:39 lo acusa con Holgado; 9:49 «Amat estaba furioso… soborno»; 9:59 «diez mil pesos… para su bolsillo»; 10:45 «en venganza, metió preso a Alasta»; s08 13:06–13:23 corruptelas, joyas, fiadores, «nobles y mercaderes de Lima lo demandaron»; s10 16:29 de los tres virreyes que más amasaron |
| Antonio de Ulloa | 2: retrato, `ulloa-agobiado` | s00 0:03 «llega… intenta limpiarla»; 0:40 «no se las entregó»; s01 1:19 Felipe V lo manda a Quito; 1:40 informe secreto; s06 9:05 veedores presos; 9:39 lo acusan; 10:14 «purgatorio»; 10:21 deja el Perú; 10:36 carta desde Panamá |
| Criollos que denunciaron a Amat | 1: grupo `fig-acreedores-lima` (quieto) | s08 13:23 «Nobles y mercaderes de Lima lo demandaron» |
| Castelldosrius (virrey) | 1: retrato | s03 3:39–4:33: recompensa, «fuertemente endeudado», «se asoció», «cuarta parte», «lo denunciaron», separado del cargo, murió |
| Guirior (virrey) | 1: retrato | s08 12:59 virreyes que perdieron el cargo |
| Pezuela (virrey) | 1: retrato | s10 16:05 depuesto; 16:14 carta de 1818, 300 000 pesos |
| La Serna (virrey) | 1: retrato | s10 16:38 |
| Felipe V | 1: medallón | s01 1:19 manda a Ulloa a Quito; s03 3:44 recompensa a Castelldosrius |
| Felipe IV | 1: medallón | s02 2:27 «la Corona vendía»; 2:48 guerras |
| Jorge Juan | 1: retrato | s01 1:40 informe secreto |
| Corregidor | 1: silueta (la del juez de residencia con vara, reutilizada) | s04 5:03–5:28 corregidor, tributo, reparto; 6:19 «sobornaban al juez»; s07 12:07 abolidos |
| Jueces (residencia, Audiencia) | 2: siluetas juez y visitador togado | s04 6:13 juicio de residencia; 6:19 sobornos; s08 12:52 «absueltos o reprendidos» |
| Cacique y cura | 2: siluetas | s04 5:18 «caciques y curas… doble cuenta» |
| Vega, Aguirre, Mesía, Holgado | 1 silueta cada uno | s00 0:40 (Vega); s06 9:17 defensores (Aguirre); 9:21 juez de Lima soltó presos (Mesía); 9:32 Holgado |
| Areche, Escobedo, intendente, Alasta | 1 silueta cada uno | s07 11:18 Areche; 12:13–12:22 intendencias, «autoridad despótica»; 12:31 Areche impopular, sucesor; s06 10:45 Alasta preso, 10:52 locura |
| Viejo minero, Aponte, Espinosa, fiscal Ríos | 1 silueta cada uno | s08 14:21 viejo minero; s04 5:51 derrumbes (Aponte, 1622); s03 4:18 «lo denunciaron» (Espinosa, fiscal) |
| Comprador de cargos (1633) | 0 (solo el grupo de acreedores) | s02 2:38 «criollos ricos» compran cargos |
| Comerciante de Lima | 0 | s05 8:25 comerciantes de Lima |
| Mula del reparto | 6 cuadros de `mula-ciclo` (9 c/s), `mula-frente`, `mula-cajones`, `mula-azogue` | s04 5:28 reparto, mulas; s07 11:50 «pedía abolir» el reparto; 12:07 abolido |
| Mitayos y trabajadores | 1: `fig-mitayos` (quieto) | s00 0:50 trabajador libre, doscientos; s04 5:47 mita, 5:51 derrumbes; s08 14:06 tres empleados, 14:15 derrumbe de 1786 |
| Túpac Amaru II | 2: medallón `medallon-tupac-amaru`, silueta de pie | s07 11:39 Túpac Amaru; 11:45 «vía legal… fracasado»; 11:50 «pedía abolir»; 12:03 ejecutado |

## B. Plan de expresiones (personaje → expresión → momento)

**Toda expresión es una RECREACIÓN**: una interpretación del contexto que narra el guion, no un dato. Ningún
documento dice qué cara puso Amat. Donde la emoción la cuenta Ulloa (el furor de Amat), el rótulo lleva además
`SEGÚN ULLOA`. La columna «Por qué» cita lo que el guion dice en ese momento. Los tiempos son del A6.

### Bustos

| Personaje · hoja | Cuadros (gesto) | Momento (tiempo · frase) | Por qué |
|---|---|---|---|
| Amat · `amat-furioso` | 01 neutral → 02 expectante → 03 sospecha → 04 ceño → 05 aprieta → 06 va a gritar → 07 grita → 08 puño | s06 9:49 «Amat estaba furioso… soborno» | La furia la narra el guion siguiendo a Ulloa: se monta como transición de 8 cuadros (la frase entera), rótulo `SEGÚN ULLOA` |
| Amat · `amat-cobra` | 01 mano abierta · 02 llama · 03 gesto de dinero · 04 agarra · 05 bolsillo · 06 satisfecho · 07 silencio · 08 neutral | s06 9:59 «diez mil pesos… para su bolsillo» | El guion habla de un soborno para él: mano que pide (01–03), que guarda (04–05) y que calla (07) |
| Amat · `amat-venganza` | 01 mirada fría · 02 ordena · 03 sonrisa fría | s06 10:45 «En venganza, Amat metió preso a Alasta» | «En venganza»: ordena el arresto |
| | 04 inquieto · 05 cuello · 06 desdén · 07 ofendido | s08 13:06–13:23 corruptelas, joyas, fiadores, demanda | Lo acusan: incomodidad (04–05), desprecio por los demandantes (06–07) |
| | 08 satisfecho | s10 16:29 «los tres virreyes que más amasaron» | Terminó rico |
| Ulloa · `ulloa-firme` | 01 firme | s00 0:03 «Ulloa llega… intenta limpiarla» | Llega a limpiar |
| | 02 lee · 03 sospecha · 04 indignado | s00 0:40 «No se las entregó» (las cuentas) | Pide las cuentas y no se las dan |
| | 05 señala · 06 decidido | s06 9:05 veedores presos | Actúa contra los veedores |
| | 07 rechaza | s06 9:49 «…soborno» | Rechazó el soborno |
| | 08 serio | neutral de reposo | — |
| Ulloa · `ulloa-acusado` | 01 sorpresa · 02 golpe · 03 amargo | s06 9:39 «Amat y Holgado lo acusaron» | Lo acusan |
| | 04 escribe · 05 piensa | s06 10:36 carta desde Panamá | Escribe su defensa |
| | 06 cansado · 07 agotado · 08 resignado | s06 10:14–10:21 «purgatorio», deja el Perú | Empalma con el `ulloa-agobiado` que ya existía |
| Castelldosrius · `castelldosrius` | 01 neutral | s03 3:39 llega el virrey | — |
| | 02 endeudado (bolsa vacía) | s03 3:49 «fuertemente endeudado» | Literal del guion |
| | 03 trama · 04 trato (mano tendida) | s03 3:56 «Se asoció» | El trato con los comerciantes franceses |
| | 05 puro · 06 contento | s03 4:10 «cuarta parte» | La ganancia |
| | 07 ofendido | s03 4:18 «Lo denunciaron» | — |
| | 08 abatido | s03 4:33 «separado del cargo… murió» | — |
| Felipe V · `felipe-v` | 01 neutral · 02 ordena | s01 1:19 «el rey Felipe Quinto lo mandó a Quito» | Da una orden |
| | 03 recompensa · 04 asiente | s03 3:44 «se lo dio como recompensa» | Concede el cargo |
| Felipe IV · `felipe-iv` | 01 neutral · 03 recibe · 04 calcula | s02 2:27 «la Corona vendía» | Vende cargos: cobra |
| | 02 agobiado | s02 2:48 «guerras» | Las guerras vacían la caja |
| Jorge Juan · `jorge-juan` | 01 neutral · 02 escribe · 03 grave · 04 secreto | s01 1:40 «informe secreto» | Escriben el informe; el dedo en los labios es el «secreto» |
| Guirior · `guirior` | 01 neutral · 02 ansioso · 03 alivio · 04 satisfecho | s08 12:59 virreyes que perdieron el cargo | [VERIFICAR con `fuentes.md` antes de usar 03–04: si el guion no dice que salió bien librado, usar solo 01–02] |
| Pezuela · `pezuela` | 01 neutral · 02 trato · 03 ofendido · 04 humillado | s10 16:14 carta de 1818, 300 000 pesos (02); 16:05 depuesto (03–04) | — |
| La Serna · `la-serna` | 01 neutral · 02 ordena · 03 brazos cruzados · 04 frío | s10 16:38 | El guion solo lo nombra: usar 01 o 03; 02 y 04 son reserva |

### Medallones de silueta (sin rostro: la emoción va en la postura)

| Quién | Gestos (archivo `medallon-silueta-…`) | Momento |
|---|---|---|
| Corregidor | erguido · cobra · exige · susurra · frota-manos · soborna · encoge · derrotado | s04 5:03 corregidor (erguido); 5:08–5:14 tributo (cobra, exige); 5:28 reparto (frota-manos); 6:19 «sobornaban al juez» (susurra, soborna); s07 12:07 abolido (derrotado) |
| Juez | solemne · mira-a-otro-lado · recibe-bolsa · guarda-bolsa · absuelve · encoge · papeles · dormita | s04 6:13 juicio de residencia (solemne, papeles); 6:19 sobornos (mira-a-otro-lado, recibe y guarda la bolsa); s08 12:52 «absueltos o reprendidos» (absuelve, encoge, dormita) |
| Curaca y cura | curaca: cuenta · susurra · papel-oculto · mira-atras; cura: escribe-libro · silencio · reza-y-mira · mira-atras | s04 5:18 «caciques y curas… doble cuenta» |
| Vega | aferra-papeles · se-niega | s00 0:40 «No se las entregó» |
| Aguirre | escribe · acusa | s06 9:17 defensores |
| Mesía | rompe-papel · suelta | s06 9:21 el juez de Lima soltó a los presos |
| Holgado | documento · acusa | s06 9:32 y 9:39 Amat y Holgado lo acusaron |
| Areche | avanza-informe · se-va | s07 11:18 llega Areche; 12:31 impopular, se va |
| Escobedo | retirado | s07 12:31 sucesor |
| Intendente | pesa-monedas · ordena · manda | s07 12:13–12:22 intendencias, «autoridad despótica» |
| Alasta | preso · desesperado | s06 10:45 preso; 10:52 locura |
| Viejo minero | testifica · advierte | s08 14:21 |
| Aponte (1622) | escribe · alarma | s04 5:51 derrumbes |
| Espinosa | acusa · susurra | s03 4:18 «Lo denunciaron» |
| Fiscal Ríos | cuenta · señala | s03 4:18–4:33 |

### Figuras en movimiento (12 fps, lienzo común por acción)

| Acción | Cuadros | Uso | Momento |
|---|---|---|---|
| `mula-camina` | 12, bucle | Caminata en el sitio (paso de cuatro tiempos); reemplaza los 6 cuadros a 9 c/s | s04 5:28 reparto, mulas |
| `mula-terca` | 8, una vez | Se planta y rebuzna | s07 11:50 «pedía abolir» el reparto / 12:07 abolido (remate con humor: es la mula, no las víctimas) |
| `mitayo-carga` | 12, bucle | Cargador encorvado con el capacho de mineral | s04 5:47 mita |
| `mitayo-barreta` | 8, bucle | Golpea la roca con la barreta; el 07 se seca la frente | s04 5:47–5:51 mita, derrumbes |
| `trabajador` | 8: 01–04 cobra, 05–08 se protege del derrumbe | s00 0:50 «trabajador libre… doscientos» (01–04); s04 5:51 y s08 14:15 derrumbe (05–08) |
| `criollo-papel` | 6, bucle | Noble con el papel de la deuda, grita | s08 13:23 «Nobles y mercaderes de Lima lo demandaron» |
| `criollo-senala` | 6, bucle | Mercader que señala y protesta | s08 13:23 |
| `criollo-baston` | 6, bucle | Noble viejo que agita el bastón | s08 13:23 |
| `criollo-libro` | 6, bucle | Mercader con el libro de cuentas | s08 13:23 (los fiadores, 13:17) |
| `comprador-1633` | 6, una vez | Criollo rico que paga por un cargo | s02 2:38 «criollos ricos» |
| `comerciante-lima` | 6, una vez | Comerciante que cuenta, muerde la moneda y la esconde | s05 8:25 comerciantes de Lima |

Los cuatro criollos se pueden montar juntos, desfasados (cada uno empieza en otro cuadro), para que el grupo
proteste sin moverse a la vez. Mirando a la izquierda: Amat va a la derecha del cuadro.

## C. Túpac Amaru II de pie

**No existe un retrato suyo hecho en vida.** La acuarela que suele reproducirse es anónima y póstuma (c. 1784–1806; Wikimedia
Commons, dominio público, ya registrada en `fuentes.md` para `medallon-tupac-amaru.png`). Por eso la figura es una **recreación**: un cacique de
Tinta vestido a la española de la década de 1770, con poncho andino encima (Quiroz lo presenta como cacique con
negocio de arriería en Tinta). La descripción clásica de su ropa (casaca de terciopelo negro, chaleco, tricornio)
circula sin fuente primaria a la vista: [VERIFICAR]. No lleva corona, mascapaicha, sol, banda, arma, bandera ni
aureola: ninguna insignia inventada.

Seis candidatas en dos rondas. La primera (A–D) salió con caras demasiado jóvenes y rosadas, de muñeco; la segunda
(E, F) pidió un hombre de unos 40 años, piel morena curtida, pómulos fuertes y un punto de vista un poco bajo.

| Candidata | Archivo | Qué tiene | Estado |
|---|---|---|---|
| **E** | `tupac-amaru-de-pie.png` | De frente, tricornio puesto, poncho rayado sobre la casaca, el memorial doblado en la mano derecha; mirada firme al frente | **aprobada** (propuesta) |
| F | `tupac-amaru-de-pie-alt-f.png` | Sin sombrero, el tricornio bajo el brazo, tres cuartos, mirada a lo lejos | alternativa |
| C | `tupac-amaru-de-pie-alt-c.png` | Primera ronda: poncho y sin sombrero; cara más joven | alternativa |
| A | `tupac-amaru-de-pie-alt-a.png` | Primera ronda: casaca sin poncho, papel en la mano; cara joven y rosada | alternativa (floja) |
| D | `tupac-amaru-de-pie-alt-d.png` | Primera ronda: tres cuartos, mano adelante como hablando; cara joven | alternativa (floja) |
| B | — (solo la hoja) | Mancha roja en la frente | **descartada** |

Por qué E: está de pie, con el peso en los dos pies, el pecho abierto y la mirada al frente; no sonríe ni sufre. El
memorial en la mano dice lo que el guion cuenta en s07 11:45 («vía legal… fracasado»): primero pidió por escrito.
Es heroica sin triunfo. F es la mejor alternativa si se prefiere sin sombrero.

## Saldo y créditos

- Saldo antes (`balance`, al empezar): **327 créditos**, plan Plus.
- Saldo después (`balance`, al terminar): **3000 créditos**, plan Ultra: la cuenta cambió de plan o se recargó
  mientras se trabajaba, y otro agente generaba audio en paralelo. La diferencia no mide este trabajo: **sin medir**.
- Costo cotizado por la herramienta: **98,75 créditos en 35 generaciones** (23 hojas a 4k a 3,25 cr; 12 a 2k a 2 cr).
- Piezas resultantes: 209 archivos (72 bustos, 48 medallones, 84 cuadros de figuras y 5 Túpac) a partir de 35
  generaciones. Se pasó de las ~150 imágenes previstas porque los ciclos a 12 fps y las transiciones
  de expresión necesitan cuadros intermedios; en generaciones, son 35.

## Conteo por personaje

| Personaje o figura | Piezas v7 |
|---|---|
| Amat | 24 (3 hojas × 8) |
| Ulloa | 16 |
| Castelldosrius | 8 |
| Felipe V, Felipe IV, Guirior, Pezuela, La Serna, Jorge Juan | 4 cada uno (24) |
| Corregidor (silueta) | 8 |
| Juez (silueta) | 8 |
| Curaca y cura (silueta) | 4 + 4 |
| Vega, Aguirre, Mesía, Holgado, Areche, Alasta, viejo minero, Aponte, Espinosa, fiscal Ríos (silueta) | 2 cada uno (20) |
| Intendente (silueta) | 3 |
| Escobedo (silueta) | 1 |
| Criollos que denunciaron a Amat | 24 (4 figuras × 6) |
| Comprador de 1633 · comerciante de Lima | 6 + 6 |
| Mula | 20 (12 caminata + 8 terca) |
| Mitayos y trabajador | 28 (12 carga + 8 barreta + 8 trabajador) |
| Túpac Amaru II | 1 aprobada + 4 alternativas |
| **Total** | **209 archivos** (204 cuadros y medallones + 5 Túpac) |

## Lo flojo (avisos)

- ~~**Viejo minero, medallón `testifica`:** tiene el sombrero puesto y otro en las manos.~~ Regenerado (ver
  «Regeneradas el 3 de diciembre»).
- ~~**Corregidor `frota-manos`:** se lee como rezar.~~ Regenerado: cuenta monedas.
- ~~**Escobedo `retirado`:** sostiene un objeto redondo ambiguo.~~ Regenerado: se va con las manos vacías.
- ~~**Felipe IV, cuadro 02 (agobiado):** la cara se corre un poco del retrato.~~ Regenerado.
- ~~**Castelldosrius, cuadro 04 (trato):** cara más delgada; cuadro 05 con puro.~~ Regenerados (el 05 conserva el
  nombre `-puro` para no romper rutas, pero ya no lleva puro).
- ~~**Comprador de 1633:** sombrero con plumas y cadena de oro no pedidos.~~ Hoja regenerada entera.
- **Mitayo de carga:** lleva capacho (canasta) en vez del saco del grupo de referencia; la gorra es un chullo.
  Plausibles, sin fuente: no se rotulan.
- **Ciclos con salto alto entre vecinos** (1−IoU mediano ≈ 0,2: mula y trabajador): es la amplitud del gesto, no
  error de registro (las cebollas muestran pies y cascos quietos). La mula terca y el trabajador están hechos para
  reproducirse una vez, no en bucle.
- **Guirior 03–04 y La Serna 02/04** son reserva: el guion no da pie a esas emociones.

## Lo que decide Gerson

1. ~~**Túpac Amaru:** E (propuesta) o F.~~ **Decidido: E** (`tupac-amaru-de-pie.png`). Queda pendiente si la ropa
   (casaca y poncho, tricornio) va como recreación rotulada.
2. **Créditos:** el saldo subió de 327 a 3000 (plan Ultra) durante la sesión; confirmar que fue él.
3. **Qué gestos se montan** en cada momento (la tabla B es una propuesta) y si las transiciones de Amat y Ulloa
   van completas (8 cuadros) o solo los extremos.
4. ~~**La mula terca** en s07: ¿remate con humor o no?~~ **Decidido: sí** (Gerson, tanda 4 del A7, 3 de diciembre). Va en
   V_ABOLIDO (s07), sobre la mula del reparto, una sola vez (8 c/s), cuando la voz dice que la venta forzada siguió; la
   cámara está quieta mientras se planta y rebuzna. Hoja: `out/cuadros/a7-mula-terca.jpg`.
5. ~~**Regenerar o no** los flojos.~~ Regenerados el 3 de diciembre (sección siguiente).
6. **Licencia comercial de Higgsfield** antes de publicar: sigue `[VERIFICAR antes de publicar]`.

## Regeneradas el 3 de diciembre

Pedido de Gerson: «regenera las flojas» (las seis de «Lo flojo»). Mismo modelo (`gpt_image_2_6`, calidad `high`,
fondo transparente) y mismas referencias de identidad y estilo que la v7. Se regeneró **solo lo necesario**: el
cuadro suelto cuando el resto de la hoja estaba bien, la hoja entera cuando el error estaba en todos los cuadros
(el comprador). Todo salió bien al **primer intento**; no hizo falta repetir ninguno.

**Cómo entra en el corte.** `recortar_v7.py` tiene un diccionario `REGEN` (hoja, número de cuadro → imagen nueva
en `hojas/v7/*-regen.png`): al cortar la hoja original, ese cuadro se cambia por la imagen nueva antes de
registrar. El busto se escala al **alto** del cuadro 01 (de la peluca al corte) y se ancla igual que los demás
(suelo/abajo); el medallón, al tamaño del medallón que reemplaza. (Escalar por el ancho del corte agrandaba la
cabeza de Castelldosrius 04 un 30 %: el óvalo del corte no sale igual en una imagen suelta; se cambió por el alto.)
Los archivos conservan su nombre; los anteriores quedan en `out/cuadros/a7-flojas-v7a/*-v7a.png` (fuera de
`public/`, fuera de R2), con la hoja de contactos y `medidas_v7.json` de antes.

| Pieza | Qué se hizo | Referencias | Job · costo | Resultado |
|---|---|---|---|---|
| `medallon-silueta-viejo-minero-testifica.png` | Un medallón suelto | `medallon-silueta-viejo-minero.png` + hoja v5 de siluetas | `95beb229-991c-4f28-a305-bb1f0d99b58a` · 2 cr | Sin sombrero en la cabeza, el único sombrero en las manos contra el pecho. Bien. |
| `medallon-silueta-corregidor-frota-manos.png` | Un medallón suelto | `medallon-silueta-corregidor-cobra.png` (v7) + hoja v5 | `71b934e0-f5d1-4bb3-877b-2bb52c0dd7e5` · 2 cr | Encorvado, cuenta monedas de una mano a la otra; las manos separadas, no reza. Bien. |
| `medallon-silueta-escobedo-retirado.png` | Un medallón suelto | `medallon-silueta-escobedo.png` + hoja v5 | `feee029f-bbd0-4fc8-9554-bddad0c1977c` · 2 cr | De espaldas, se va, mira atrás; manos vacías a la espalda. Bien. |
| `felipe-iv-02-agobiado.png` | Un busto suelto | `felipe-iv-01-neutral.png` (v7) + `medallon-felipe-iv.png` | `28b5a553-1c1d-403d-93be-813bde31a177` · 2 cr | Cara larga, párpados pesados, bigote y perilla del retrato. Más fiel que el anterior; algo más hinchado de cara que el 01. Aceptable. |
| `castelldosrius-04-trato.png` | Un busto suelto | `castelldosrius-01-neutral.png` (v7) + `medallon-castelldosrius.png` | `dea6c5ff-f8b9-435c-acbe-4128b3e66199` · 2 cr | Cara llena y de la misma edad; mano tendida. Bien. |
| `castelldosrius-05-puro.png` | Un busto suelto | las mismas | `9342c5d8-c2b1-4899-84eb-e8cc4faa4495` · 2 cr | Sonrisa satisfecha, mano en el pecho, **sin puro**. Bien. El nombre del archivo se conserva. |
| `comprador-1633/*.png` (6) | La hoja entera (`comprador-1633-hoja.png`, reemplazada) | `fig-acreedores-lima.png` | `263a9916-a26d-4625-96be-ca04d615162e` · 3,25 cr | Sombrero negro liso, sin plumas, sin cadena ni joyas, golilla blanca. Pies quietos; salto mediano 1−IoU 0,23 (antes 0,18): en 3 y 4 el cuerpo se inclina al ofrecer la bolsa. |

Prompts (el resto de cada prompt es el de la v7 de esa hoja):

- **Medallones:** «ONE single round silhouette medallion […] in exactly the style of the reference medallions […]».
  Minero: «he has TAKEN OFF his wide-brimmed hat: his head is BARE […] holds his one and only hat in both hands
  against his chest […] Exactly ONE hat in the whole image». Corregidor: «GREEDY, counting money: hunched forward
  […] a small pile of round coins […] in his open left palm […] the fingers of his right hand pick one coin up. The
  hands are apart […] NOT joined, NOT pressed together, nothing like praying». Escobedo: «recalled, leaving: body
  turned away […] head bowed and turned back over his shoulder, both hands EMPTY and clasped behind his back. He
  holds NOTHING: no hat, no shield, no round object, no papers».
- **Bustos:** «The SAME man as in the first reference image, drawn ONCE […] the same bust cut-out […] at the SAME
  size, SAME scale and SAME framing as the first reference». Felipe IV: «worried, frowning, eyes looking down and
  aside, burdened […] Keep his face EXACTLY as in both references (it is King Philip IV): the same long pale face,
  the same heavy-lidded eyes, the same long jaw and protruding lower lip […] Do not make him look younger, thinner
  or different». Castelldosrius 04: «leans in slightly with a sly smile, his right hand held out […] for a
  handshake […] the same PLUMP, round, heavy face with full cheeks and double chin, the same age […] Do not make
  his face thinner or younger». Castelldosrius 05: «smug, self-satisfied grin, eyes half closed, chin slightly
  raised, one hand resting flat on his chest […] He holds NOTHING: no cigar, no pipe, no smoke».
- **Comprador:** el de la v7 con «sober and plain […] a PLAIN black wide-brimmed hat with NO feathers, NO plume, NO
  hat band ornament […] NO chain, NO necklace, NO medal, NO jewellery at all on his chest […] The hat is the same
  plain featherless hat in all six frames».

Medallones y bustos a 2k (1:1; Castelldosrius 8:9), comprador a 4k 16:9. **Créditos cotizados: 15,25** (6 × 2 +
3,25) en 7 generaciones; cotización de `estimate_image_cost` (2 cr a 2k, 3,25 a 4k). Saldo por diferencia: sin
medir (otros agentes generaban en paralelo).

**Hojas de control:** `out/cuadros/a7-flojas-antes-despues.jpg` (solo los reemplazos, antes y después, con el
cuadro 01 al lado de los bustos para comparar la cara) y `out/cuadros/a7-expresiones.jpg` y `a7-ciclos.jpg`
rehechas. **R2:** `npm run recursos:subir` subió las piezas y hojas nuevas; `recursos:estado` en «Sin subir: 0».

**Túpac Amaru II:** no se regeneró. La elegida (E) es `public/videos/003-la-deuda-defraudada/imagenes/retratos/
tupac-amaru-de-pie.png`, que ya está en el manifiesto y en R2. Se deja ahí: es la convención de los retratos
compartidos de la serie (los `escenas.json` del Ep. 1 cargan todos los retratos, también `medallon-tupac-amaru.png`,
desde esa carpeta del 0·3); no se duplica.

## Anexo A · Generaciones: prompt, job, costo, archivos y estado

Modelo `gpt_image_2_6`, calidad `high`, fondo transparente. Costo por cotización de la herramienta: 4k 16:9 = 3,25 cr; 2k = 2 cr. URL de cada resultado: `https://d8j0ntlcm91z4.cloudfront.net/user_…/<prefijo>_<job>.png` (prefijo en la tabla). Hoja original guardada en `public/compartido/imagenes/expediente/hojas/v7/<clave>.png`.

### amat-furioso-hoja (lote 1)

- Job: `d6609e2b-f8f0-404b-835f-3d169973a5fd` · prefijo `hf_20261203_142556` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/expresiones/v7/amat/`: `amat-furioso-01-neutral.png`, `amat-furioso-02-expectante.png`, `amat-furioso-03-sospecha.png`, `amat-furioso-04-ceno.png`, `amat-furioso-05-aprieta.png`, `amat-furioso-06-va-a-gritar.png`, `amat-furioso-07-grita.png`, `amat-furioso-08-puno.png`
- Lienzo común 917×992, ancla suelo/abajo en px [457, 980]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 8 times in a 4 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height, so the cells can be alternated as animation frames. Only the face, the head tilt and the hands change, in this order (top row left to right, then bottom row left to right): 1) calm, composed, neutral, as in the reference; 2) eyebrows slightly raised, waiting, expectant; 3) eyes narrowing, suspicious, lips pressed; 4) frowning hard, nostrils flaring, cheeks turning red; 5) jaw clenched, teeth showing, face red; 6) mouth opening to shout, brows down; 7) shouting with the mouth wide open, face red, wig curls shaking; 8) still furious, mouth open, one fist raised beside his face. Keep his face recognisable in every cell: same heavy jowls and double chin, same nose, same grey powdered wig with side curls, same dark coat with gold embroidery, orange-red sash across the chest, lace jabot and the star decoration. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers and lace cuffs.

### amat-cobra-hoja (lote 1)

- Job: `122085b0-6d72-4864-84b0-5e5e871c1ebb` · prefijo `hf_20261203_142557` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/expresiones/v7/amat/`: `amat-cobra-01-mano-abierta.png`, `amat-cobra-02-llama.png`, `amat-cobra-03-gesto-dinero.png`, `amat-cobra-04-agarra.png`, `amat-cobra-05-bolsillo.png`, `amat-cobra-06-satisfecho.png`, `amat-cobra-07-silencio.png`, `amat-cobra-08-neutral.png`
- Lienzo común 970×1027, ancla suelo/abajo en px [474, 1015]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 8 times in a 4 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height, so the cells can be alternated as animation frames. Only the face, the head tilt and the hands change, in this order (top row left to right, then bottom row left to right): 1) head turned a little to the side, eyes looking sideways, cool and entitled, right hand held out open palm up towards the viewer; 2) same, the fingers of the open hand curling twice, beckoning 'give it to me'; 3) rubbing thumb against fingertips (the money gesture), one eyebrow raised; 4) hand closing into a fist as if grabbing; 5) sly half smile, eyes half closed, hand patting his waistcoat pocket; 6) smug satisfied smile, chin up; 7) looking straight at the viewer with a knowing look, finger raised to his lips; 8) calm, composed, neutral, hands down out of frame. The hand is always empty: no coins, no purse. Keep his face recognisable in every cell: same heavy jowls and double chin, same nose, same grey powdered wig with side curls, same dark coat with gold embroidery, orange-red sash across the chest, lace jabot and the star decoration. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers and lace cuffs.

### amat-venganza-hoja (lote 1)

- Job: `4973f837-2a29-4c32-931c-2632775616f7` · prefijo `hf_20261203_142555` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/expresiones/v7/amat/`: `amat-venganza-01-mirada-fria.png`, `amat-venganza-02-ordena.png`, `amat-venganza-03-sonrisa-fria.png`, `amat-venganza-04-inquieto.png`, `amat-venganza-05-cuello.png`, `amat-venganza-06-desden.png`, `amat-venganza-07-ofendido.png`, `amat-venganza-08-satisfecho.png`
- Lienzo común 925×953, ancla suelo/abajo en px [444, 941]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 8 times in a 4 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height, so the cells can be alternated as animation frames. Only the face, the head tilt and the hands change, in this order (top row left to right, then bottom row left to right): 1) cold hard stare, eyes narrowed, chin raised, mouth a thin line; 2) pointing sharply with his index finger to the left, commanding, brows down; 3) thin cruel smile, still cold eyes; 4) uneasy, eyes darting sideways, brows raised in the middle; 5) tugging at his lace collar with one finger, uncomfortable, a drop of sweat on the temple; 6) dismissive wave of the hand, disdainful face, eyes half shut; 7) offended, arms crossed over the chest, chin up, looking away; 8) content and well fed, smug smile, both hands clasped over his belly. Keep his face recognisable in every cell: same heavy jowls and double chin, same nose, same grey powdered wig with side curls, same dark coat with gold embroidery, orange-red sash across the chest, lace jabot and the star decoration. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers and lace cuffs.

### ulloa-firme-hoja (lote 1)

- Job: `ec95f7e1-2193-48fc-ba7a-ef3f60a524fd` · prefijo `hf_20261203_142555` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/expresiones/v7/ulloa/`: `ulloa-firme-01-firme.png`, `ulloa-firme-02-lee.png`, `ulloa-firme-03-sospecha.png`, `ulloa-firme-04-indignado.png`, `ulloa-firme-05-senala.png`, `ulloa-firme-06-decidido.png`, `ulloa-firme-07-rechaza.png`, `ulloa-firme-08-serio.png`
- Lienzo común 930×1025, ancla suelo/abajo en px [457, 1013]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 8 times in a 4 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height, so the cells can be alternated as animation frames. Only the face, the head tilt and the hands change, in this order (top row left to right, then bottom row left to right): 1) firm, calm, attentive, as in the reference; 2) looking down, reading a folded paper held in both hands; 3) frowning at the paper, suspicious; 4) looking up from the paper, indignant, brows down; 5) pointing forward with his index finger, firm and accusing; 6) determined, jaw set, arms crossed; 7) one hand raised with the palm out, refusing, shaking his head slightly; 8) serious, upright, chin level, hands down out of frame. The paper has only illegible scribbles, no letters. Keep his face recognisable in every cell: same long face, same strong eyebrows, same nose, same white powdered wig, same dark embroidered coat and white neckcloth with lace. He looks about 45 years old, not older. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers and lace cuffs.

### ulloa-acusado-hoja (lote 1)

- Job: `e7ee40a1-0e99-4767-af07-2d3611ca98cc` · prefijo `hf_20261203_142556` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/expresiones/v7/ulloa/`: `ulloa-acusado-01-sorpresa.png`, `ulloa-acusado-02-golpe.png`, `ulloa-acusado-03-amargo.png`, `ulloa-acusado-04-escribe.png`, `ulloa-acusado-05-piensa.png`, `ulloa-acusado-06-cansado.png`, `ulloa-acusado-07-agotado.png`, `ulloa-acusado-08-resignado.png`
- Lienzo común 930×1007, ancla suelo/abajo en px [466, 995]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 8 times in a 4 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height, so the cells can be alternated as animation frames. Only the face, the head tilt and the hands change, in this order (top row left to right, then bottom row left to right): 1) surprised, eyebrows up, mouth slightly open; 2) shocked, one hand pressed flat on his chest; 3) bitter, frowning, mouth turned down; 4) writing with a quill pen, looking down, concentrated (the quill hand visible, no paper text); 5) holding the quill, looking up, thinking, serious; 6) tired, shoulders slumped, eyes down; 7) fingertips pressed to his temple, worn out; 8) resigned, eyes closed, a quiet sigh, head slightly bowed. Keep his face recognisable in every cell: same long face, same strong eyebrows, same nose, same white powdered wig, same dark embroidered coat and white neckcloth with lace. He looks about 45 years old, not older. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers and lace cuffs.

### tupac-a (lote 1)

- Job: `e9ffe7db-e714-4609-9a63-79da818ce27a` · prefijo `hf_20261203_142558` · 2k · 2 cr
- Archivo: `videos/003-la-deuda-defraudada/imagenes/retratos/tupac-amaru-de-pie-alt-a.png` (888×2085) · estado: **alternativa**

Prompt:

> Full-length standing figure of an 18th-century Andean cacique (indigenous noble and mule-train owner) of Tinta, Cuzco, around 1780, about 40 years old: José Gabriel Condorcanqui, Tupac Amaru II. Keep the face of the reference image (long black hair, dark eyes, straight nose, brown skin) but with a firm, steady, dignified expression: calm eyes looking ahead, closed mouth, chin level, resolute; not sad, not saintly, not pleading, not triumphant. Upright, feet planted, shoulders square. Dressed as a wealthy cacique in Spanish fashion of the 1770s: plain black velvet coat with plain buttons, waistcoat, white shirt with neckcloth, knee breeches, stockings, buckled shoes. Black three-cornered hat, long black hair tied at the nape. Seen from the front, arms at his sides, the right hand holding a folded petition paper with illegible scribbles. NO crown, NO fringe headdress, NO sun medallion, NO insignia, NO sash, NO weapon, NO flag, NO halo, NO rays of light, NO religious symbols. Cut-out figure on a fully transparent background, no ground, no shadow, no text. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette.

### tupac-b (lote 1)

- Job: `2d46d5fb-c3ec-4d48-8309-49410a58ed92` · prefijo `hf_20261203_142555` · 2k · 2 cr
- Estado: **descartada** (mancha roja en la frente; cara juvenil). La hoja queda en `hojas/v7/tupac-b.png` solo como registro.

Prompt:

> Full-length standing figure of an 18th-century Andean cacique (indigenous noble and mule-train owner) of Tinta, Cuzco, around 1780, about 40 years old: José Gabriel Condorcanqui, Tupac Amaru II. Keep the face of the reference image (long black hair, dark eyes, straight nose, brown skin) but with a firm, steady, dignified expression: calm eyes looking ahead, closed mouth, chin level, resolute; not sad, not saintly, not pleading, not triumphant. Upright, feet planted, shoulders square. Dressed as a wealthy cacique in Spanish fashion of the 1770s: plain black velvet coat with plain buttons, waistcoat, white shirt with neckcloth, knee breeches, stockings, buckled shoes. Black three-cornered hat, long black hair falling over the shoulders, a short dark cape over the shoulders. Three quarter view, looking slightly to the right into the distance, left hand resting on his hip, right arm at his side. NO crown, NO fringe headdress, NO sun medallion, NO insignia, NO sash, NO weapon, NO flag, NO halo, NO rays of light, NO religious symbols. Cut-out figure on a fully transparent background, no ground, no shadow, no text. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette.

### tupac-c (lote 1)

- Job: `72a96e48-3149-4f89-b74e-ba207406f267` · prefijo `hf_20261203_142557` · 2k · 2 cr
- Archivo: `videos/003-la-deuda-defraudada/imagenes/retratos/tupac-amaru-de-pie-alt-c.png` (1105×2058) · estado: **alternativa**

Prompt:

> Full-length standing figure of an 18th-century Andean cacique (indigenous noble and mule-train owner) of Tinta, Cuzco, around 1780, about 40 years old: José Gabriel Condorcanqui, Tupac Amaru II. Keep the face of the reference image (long black hair, dark eyes, straight nose, brown skin) but with a firm, steady, dignified expression: calm eyes looking ahead, closed mouth, chin level, resolute; not sad, not saintly, not pleading, not triumphant. Upright, feet planted, shoulders square. Dressed as a wealthy cacique in Spanish fashion of the 1770s: plain black velvet coat with plain buttons, waistcoat, white shirt with neckcloth, knee breeches, stockings, buckled shoes. Bareheaded, long black hair falling over the shoulders, holding his black three-cornered hat in his left hand against his side; a dark Andean wool poncho with thin stripes worn over the coat. Seen from the front, standing still. NO crown, NO fringe headdress, NO sun medallion, NO insignia, NO sash, NO weapon, NO flag, NO halo, NO rays of light, NO religious symbols. Cut-out figure on a fully transparent background, no ground, no shadow, no text. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette.

### tupac-d (lote 1)

- Job: `02d799f1-57ff-43dd-b256-f9c8e22c9351` · prefijo `hf_20261203_142555` · 2k · 2 cr
- Archivo: `videos/003-la-deuda-defraudada/imagenes/retratos/tupac-amaru-de-pie-alt-d.png` (962×2074) · estado: **alternativa**

Prompt:

> Full-length standing figure of an 18th-century Andean cacique (indigenous noble and mule-train owner) of Tinta, Cuzco, around 1780, about 40 years old: José Gabriel Condorcanqui, Tupac Amaru II. Keep the face of the reference image (long black hair, dark eyes, straight nose, brown skin) but with a firm, steady, dignified expression: calm eyes looking ahead, closed mouth, chin level, resolute; not sad, not saintly, not pleading, not triumphant. Upright, feet planted, shoulders square. Dressed as a wealthy cacique in Spanish fashion of the 1770s: plain black velvet coat with plain buttons, waistcoat, white shirt with neckcloth, knee breeches, stockings, buckled shoes. Black three-cornered hat, long black hair tied at the nape. Three quarter view, one foot a step forward, the right hand open and low, gesturing forward as if speaking calmly to people in front of him. NO crown, NO fringe headdress, NO sun medallion, NO insignia, NO sash, NO weapon, NO flag, NO halo, NO rays of light, NO religious symbols. Cut-out figure on a fully transparent background, no ground, no shadow, no text. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette.

### mula-camina-hoja (lote 1)

- Job: `bf32056c-772a-454a-b8fd-f64fcd24b5af` · prefijo `hf_20261203_142559` · 4k 16:9 · 3,25 cr
- 12 archivos en `compartido/imagenes/expediente/figuras/v7/mula-camina/`: `mula-camina-01.png`, `mula-camina-02.png`, `mula-camina-03.png`, `mula-camina-04.png`, `mula-camina-05.png`, `mula-camina-06.png`, `mula-camina-07.png`, `mula-camina-08.png`, `mula-camina-09.png`, `mula-camina-10.png`, `mula-camina-11.png`, `mula-camina-12.png`
- Lienzo común 645×561, ancla masa/abajo en px [324, 549]

Prompt:

> Animation sheet: the SAME loaded pack mule as in the reference image (brown mule, wooden packsaddle with two burlap sacks tied with rope, striped saddle blanket, halter with a hanging lead rope) drawn 12 times in a 6 x 2 grid, side view, walking to the right, in place (no travel), on a fully transparent background with wide gaps between the cells. Same size, same scale and the same ground line in every cell. The legs go through 12 evenly spaced phases of one natural four-beat walk cycle (frame 13 would equal frame 1); the head nods slightly with each step, ears and tail sway a little, the load bounces a little. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text, no rider.

### criollo-papel-hoja (lote 1)

- Job: `0333ca8c-c8fc-406d-9b2d-10da6444d6cd` · prefijo `hf_20261203_142600` · 4k 16:9 · 3,25 cr
- 6 archivos en `compartido/imagenes/expediente/figuras/v7/criollo-papel/`: `criollo-papel-01.png`, `criollo-papel-02.png`, `criollo-papel-03.png`, `criollo-papel-04.png`, `criollo-papel-05.png`, `criollo-papel-06.png`
- Lienzo común 815×1008, ancla pies/abajo en px [502, 996]

Prompt:

> Animation sheet: ONE single figure taken from the group in the reference image, drawn 6 times in a 3 x 2 grid on a fully transparent background, with wide gaps between the cells. Full body, same size, same scale and same feet position in every cell, so the cells can be alternated as animation frames at 12 frames per second; only the arms, the head and the face change. The figure: a Lima nobleman of about 1777 (powdered wig, tricorne hat, long blue-green embroidered coat, waistcoat, breeches, white stockings, buckled shoes), indignant, demanding payment, facing left. Frames: 1) holding a paper with illegible scribbles up in his right hand, mouth closed, frowning; 2) paper raised higher, mouth opening; 3) shaking the paper, shouting; 4) paper lowered a little, still shouting; 5) pointing to the left with the left hand, paper in the right; 6) back towards frame 1. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text.

### criollo-senala-hoja (lote 1)

- Job: `4353a0e5-48a9-4fc0-9f63-5366b5295a08` · prefijo `hf_20261203_142558` · 4k 16:9 · 3,25 cr
- 6 archivos en `compartido/imagenes/expediente/figuras/v7/criollo-senala/`: `criollo-senala-01.png`, `criollo-senala-02.png`, `criollo-senala-03.png`, `criollo-senala-04.png`, `criollo-senala-05.png`, `criollo-senala-06.png`
- Lienzo común 894×1055, ancla pies/abajo en px [503, 1043]

Prompt:

> Animation sheet: ONE single figure taken from the group in the reference image, drawn 6 times in a 3 x 2 grid on a fully transparent background, with wide gaps between the cells. Full body, same size, same scale and same feet position in every cell, so the cells can be alternated as animation frames at 12 frames per second; only the arms, the head and the face change. The figure: a Lima merchant of about 1777 (brown coat, waistcoat, breeches, stockings, own hair tied back, no wig), angry, demanding, facing left. Frames: 1) arm stretched pointing to the left, frowning; 2) arm pumping, pointing harder, mouth open; 3) fist shaking; 4) both hands up, outraged; 5) pointing again, shouting; 6) back towards frame 1. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text.

### sil-corregidor-hoja (lote 2)

- Job: `face26f5-5dae-43be-a266-44e572069a3b` · prefijo `hf_20261203_143008` · 4k 16:9 · 3,25 cr
- 8 archivos en `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/`: `medallon-silueta-corregidor-erguido.png`, `medallon-silueta-corregidor-cobra.png`, `medallon-silueta-corregidor-exige.png`, `medallon-silueta-corregidor-susurra.png`, `medallon-silueta-corregidor-frota-manos.png`, `medallon-silueta-corregidor-soborna.png`, `medallon-silueta-corregidor-encoge.png`, `medallon-silueta-corregidor-derrotado.png`

Prompt:

> Sheet of 8 round silhouette medallions in a 4 x 2 grid, in exactly the style of the reference medallions: a flat solid dark sepia-brown silhouette bust with NO facial features at all (no eyes, no mouth, no inner face lines: a solid flat shape), on a cream round medallion with a thin double brown ring; flat cream-white shapes only for collars, bands, lace and cuffs, as in the reference. All 8 medallions exactly the same size, with wide transparent gaps between them, fully transparent background outside the rings. The emotion is shown ONLY through the outline: tilt of the head, shoulders, hands (as silhouettes) and hat. Order: top row left to right, then bottom row left to right. Every medallion shows the SAME figure as the reference: a colonial official in profile with a long curly wig, a white falling collar and a dark robe, holding a tall staff of office with a round knob. 1) upright, chin raised, arrogant, staff held straight; 2) one hand held out palm up, demanding payment; 3) leaning forward, pointing the staff ahead, demanding; 4) leaning sideways, one hand cupped at the mouth, whispering; 5) both hands rubbing together, greedy, staff leaning on his shoulder; 6) bowing slightly forward, handing over a small money bag with one hand; 7) shrugging, both palms up, head tilted; 8) slumped, head bowed, staff lowered and tilted, defeated. No text, no letters, no numbers, no faces drawn inside the silhouettes.

### sil-jueces-hoja (lote 2)

- Job: `de9aadba-ae66-4e74-81cb-052c7cf4be08` · prefijo `hf_20261203_143008` · 4k 16:9 · 3,25 cr
- 8 archivos en `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/`: `medallon-silueta-juez-solemne.png`, `medallon-silueta-juez-mira-a-otro-lado.png`, `medallon-silueta-juez-recibe-bolsa.png`, `medallon-silueta-juez-guarda-bolsa.png`, `medallon-silueta-juez-absuelve.png`, `medallon-silueta-juez-encoge.png`, `medallon-silueta-juez-papeles.png`, `medallon-silueta-juez-dormita.png`

Prompt:

> Sheet of 8 round silhouette medallions in a 4 x 2 grid, in exactly the style of the reference medallions: a flat solid dark sepia-brown silhouette bust with NO facial features at all (no eyes, no mouth, no inner face lines: a solid flat shape), on a cream round medallion with a thin double brown ring; flat cream-white shapes only for collars, bands, lace and cuffs, as in the reference. All 8 medallions exactly the same size, with wide transparent gaps between them, fully transparent background outside the rings. The emotion is shown ONLY through the outline: tilt of the head, shoulders, hands (as silhouettes) and hat. Order: top row left to right, then bottom row left to right. Every medallion shows the SAME figure as the reference: a judge in profile with a long curly wig, white bands at the neck, a striped dark robe and a round medal on a cord. 1) upright, solemn, neutral; 2) head turned away, looking aside, chin up; 3) one hand low in front, discreetly receiving a small money bag; 4) tucking the money bag inside his robe; 5) one hand raised, palm out, dismissing, absolving; 6) shrugging, palms up; 7) head bowed over a sheaf of papers, distracted; 8) head drooping forward, dozing, indifferent. No text, no letters, no numbers, no faces drawn inside the silhouettes.

### sil-cacique-cura-hoja (lote 2)

- Job: `590306d4-a43d-4f88-9374-69d11c5c1bb2` · prefijo `hf_20261203_143000` · 4k 16:9 · 3,25 cr
- 8 archivos en `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/`: `medallon-silueta-curaca-cuenta.png`, `medallon-silueta-curaca-susurra.png`, `medallon-silueta-curaca-papel-oculto.png`, `medallon-silueta-curaca-mira-atras.png`, `medallon-silueta-cura-escribe-libro.png`, `medallon-silueta-cura-silencio.png`, `medallon-silueta-cura-reza-y-mira.png`, `medallon-silueta-cura-mira-atras.png`

Prompt:

> Sheet of 8 round silhouette medallions in a 4 x 2 grid, in exactly the style of the reference medallions: a flat solid dark sepia-brown silhouette bust with NO facial features at all (no eyes, no mouth, no inner face lines: a solid flat shape), on a cream round medallion with a thin double brown ring; flat cream-white shapes only for collars, bands, lace and cuffs, as in the reference. All 8 medallions exactly the same size, with wide transparent gaps between them, fully transparent background outside the rings. The emotion is shown ONLY through the outline: tilt of the head, shoulders, hands (as silhouettes) and hat. Order: top row left to right, then bottom row left to right. Medallions 1 to 4 show the figure of the FIRST reference: a cacique in profile with a wide-brimmed hat, hair tied back and a patterned poncho. 1) counting on his fingers, one hand raised; 2) leaning sideways, hand cupped at his mouth, whispering; 3) holding a folded paper half hidden against his chest; 4) glancing back over his shoulder, wary. Medallions 5 to 8 show the figure of the SECOND reference: a parish priest in profile with a wide flat clerical hat, a cassock with buttons, a short cape and a small cross. 5) bent over, writing in an open ledger held in one hand; 6) one finger raised to his lips, shush; 7) hands joined as in prayer while the head turns to look sideways; 8) glancing back over his shoulder, wary. No text, no letters, no numbers, no faces drawn inside the silhouettes.

### sil-investigados-hoja (lote 2)

- Job: `25147140-bc76-438b-8f54-3426b606b0a4` · prefijo `hf_20261203_143003` · 4k 16:9 · 3,25 cr
- 8 archivos en `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/`: `medallon-silueta-vega-aferra-papeles.png`, `medallon-silueta-vega-se-niega.png`, `medallon-silueta-aguirre-escribe.png`, `medallon-silueta-aguirre-acusa.png`, `medallon-silueta-mesia-rompe-papel.png`, `medallon-silueta-mesia-suelta.png`, `medallon-silueta-holgado-documento.png`, `medallon-silueta-holgado-acusa.png`

Prompt:

> Sheet of 8 round silhouette medallions in a 4 x 2 grid, in exactly the style of the reference medallions: a flat solid dark sepia-brown silhouette bust with NO facial features at all (no eyes, no mouth, no inner face lines: a solid flat shape), on a cream round medallion with a thin double brown ring; flat cream-white shapes only for collars, bands, lace and cuffs, as in the reference. All 8 medallions exactly the same size, with wide transparent gaps between them, fully transparent background outside the rings. The emotion is shown ONLY through the outline: tilt of the head, shoulders, hands (as silhouettes) and hat. Order: top row left to right, then bottom row left to right. Medallions 1-2 show the figure of reference 1 (a man in a three-cornered hat, tied hair and lace jabot): 1) clutching a bundle of papers tight against his chest; 2) body turned away, head turned back over his shoulder, refusing. Medallions 3-4 show the figure of reference 2 (a cleric with a round flat hat and white collar bands): 3) writing a letter with a quill; 4) pointing forward, accusing. Medallions 5-6 show the figure of reference 3 (a judge with a three-cornered hat, long curly wig and white bands): 5) tearing a sheet of paper in two; 6) one hand sweeping open to the side, releasing. Medallions 7-8 show the figure of reference 4 (a magistrate with a long curly wig, white bands and a dark robe, no hat): 7) holding up a document, stern; 8) pointing down at the document, accusing. No text, no letters, no numbers, no faces drawn inside the silhouettes.

### sil-reforma-hoja (lote 2)

- Job: `fecf00ca-42dc-4143-82c5-95a48e66d491` · prefijo `hf_20261203_143002` · 4k 16:9 · 3,25 cr
- 8 archivos en `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/`: `medallon-silueta-areche-avanza-informe.png`, `medallon-silueta-areche-se-va.png`, `medallon-silueta-escobedo-retirado.png`, `medallon-silueta-intendente-pesa-monedas.png`, `medallon-silueta-intendente-ordena.png`, `medallon-silueta-intendente-manda.png`, `medallon-silueta-alasta-preso.png`, `medallon-silueta-alasta-desesperado.png`

Prompt:

> Sheet of 8 round silhouette medallions in a 4 x 2 grid, in exactly the style of the reference medallions: a flat solid dark sepia-brown silhouette bust with NO facial features at all (no eyes, no mouth, no inner face lines: a solid flat shape), on a cream round medallion with a thin double brown ring; flat cream-white shapes only for collars, bands, lace and cuffs, as in the reference. All 8 medallions exactly the same size, with wide transparent gaps between them, fully transparent background outside the rings. The emotion is shown ONLY through the outline: tilt of the head, shoulders, hands (as silhouettes) and hat. Order: top row left to right, then bottom row left to right. Medallions 1-2 show the figure of reference 1 (a royal visitor with a three-cornered hat, tied hair, lace jabot, embroidered coat and a sash): 1) striding forward, a thick bound report under his arm, determined; 2) leaving, head bowed, shoulders hunched, unpopular. Medallion 3 shows the figure of reference 2 (a magistrate with a long curly wig, bands and a striped robe): 3) turning away, holding a hat, recalled. Medallions 4-6 show the figure of reference 3 (an official with a wig tied with a ribbon, an embroidered coat and a sash): 4) weighing coins in his open palm; 5) pointing imperiously, chin high; 6) hands on hips, domineering. Medallions 7-8 show the figure of reference 4 (a man with short tousled hair and a loose neckcloth): 7) behind prison bars, head bowed; 8) sitting hunched, both hands holding his head, in despair. No text, no letters, no numbers, no faces drawn inside the silhouettes.

### sil-denuncian-hoja (lote 2)

- Job: `6b37917c-8a3c-4c51-9a82-92c15cdb2067` · prefijo `hf_20261203_143006` · 4k 16:9 · 3,25 cr
- 8 archivos en `videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/siluetas-v7/`: `medallon-silueta-viejo-minero-testifica.png`, `medallon-silueta-viejo-minero-advierte.png`, `medallon-silueta-aponte-escribe.png`, `medallon-silueta-aponte-alarma.png`, `medallon-silueta-espinosa-acusa.png`, `medallon-silueta-espinosa-susurra.png`, `medallon-silueta-fiscal-rios-cuenta.png`, `medallon-silueta-fiscal-rios-senala.png`

Prompt:

> Sheet of 8 round silhouette medallions in a 4 x 2 grid, in exactly the style of the reference medallions: a flat solid dark sepia-brown silhouette bust with NO facial features at all (no eyes, no mouth, no inner face lines: a solid flat shape), on a cream round medallion with a thin double brown ring; flat cream-white shapes only for collars, bands, lace and cuffs, as in the reference. All 8 medallions exactly the same size, with wide transparent gaps between them, fully transparent background outside the rings. The emotion is shown ONLY through the outline: tilt of the head, shoulders, hands (as silhouettes) and hat. Order: top row left to right, then bottom row left to right. Medallions 1-2 show the figure of reference 1 (an old miner with a wide-brimmed hat and a short poncho): 1) holding his hat in both hands against his chest, testifying; 2) one arm stretched out pointing to the side, warning. Medallions 3-4 show the figure of reference 2 (a man of about 1620 with a big pleated ruff collar and a buttoned doublet): 3) writing with a quill; 4) one hand raised high, alarmed. Medallions 5-6 show the figure of reference 3 (a man with a long curly wig, white bands and a dark coat): 5) pointing forward, accusing; 6) leaning sideways, whispering behind his hand. Medallions 7-8 show the figure of reference 4 (a royal prosecutor with a long curly wig, a wide white collar and a dark robe): 7) writing figures with a quill; 8) index finger raised, making a point. No text, no letters, no numbers, no faces drawn inside the silhouettes.

### castelldosrius-hoja (lote 2)

- Job: `ce29cef2-1b90-4c1e-85cb-2fc0eb3f40ca` · prefijo `hf_20261203_143009` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/expresiones/v7/castelldosrius/`: `castelldosrius-01-neutral.png`, `castelldosrius-02-endeudado.png`, `castelldosrius-03-trama.png`, `castelldosrius-04-trato.png`, `castelldosrius-05-puro.png`, `castelldosrius-06-contento.png`, `castelldosrius-07-ofendido.png`, `castelldosrius-08-abatido.png`
- Lienzo común 926×1011 (925×1011 antes de regenerar 04 y 05), ancla suelo/abajo en px [462, 999]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 8 times in a 4 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height, so the cells can be alternated as animation frames. Only the face, the head tilt and the hands change, in this order (top row left to right, then bottom row left to right): 1) calm, composed, neutral, as in the reference; 2) worried, brows knitted, biting his lip, holding up an empty purse turned upside down; 3) eyes narrowing, scheming, a finger on his chin; 4) leaning in with a sly smile, right hand held out for a handshake; 5) smug grin, holding a cigar between two fingers; 6) delighted, rubbing his hands together; 7) shocked and offended, eyebrows up, mouth open, hand on chest; 8) downcast, head bowed, eyes closed, dignified sadness. Keep his face recognisable in every cell: same plump face, same long curled light wig, same dark coat with gold braid and the red cross decoration, same lace jabot. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

### pezuela-hoja (lote 2)

- Job: `d11facb6-5ab6-43d7-9c78-4ede1dff9c24` · prefijo `hf_20261203_143005` · 2k · 2 cr
- 4 archivos en `compartido/imagenes/expediente/expresiones/v7/pezuela/`: `pezuela-01-neutral.png`, `pezuela-02-trato.png`, `pezuela-03-ofendido.png`, `pezuela-04-humillado.png`
- Lienzo común 867×945, ancla suelo/abajo en px [392, 933]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 4 times in a 2 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, hair or wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height. Only the face, the head tilt and the hands change, in this order (top left, top right, bottom left, bottom right): 1) stern, composed, neutral, as in the reference; 2) a discreet sideways glance, one hand raised with the thumb rubbing the fingers, as in a quiet deal; 3) startled and offended, eyebrows up, mouth open; 4) head bowed, humiliated, eyes down. Keep his face recognisable: same thin aged face, grey hair, red-collared dark uniform with gold embroidery and stars. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

### guirior-hoja (lote 2)

- Job: `6d1a5804-2fa8-490c-8c00-0baaaf0e43dc` · prefijo `hf_20261203_143003` · 2k · 2 cr
- 4 archivos en `compartido/imagenes/expediente/expresiones/v7/guirior/`: `guirior-01-neutral.png`, `guirior-02-ansioso.png`, `guirior-03-alivio.png`, `guirior-04-satisfecho.png`
- Lienzo común 967×1004, ancla suelo/abajo en px [463, 992]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 4 times in a 2 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, hair or wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height. Only the face, the head tilt and the hands change, in this order (top left, top right, bottom left, bottom right): 1) composed, neutral, as in the reference; 2) anxious, brows raised, lips pressed; 3) relieved, exhaling, eyes closed, shoulders dropping; 4) satisfied, a faint smile, chin up. Keep his face recognisable: same face, same powdered wig, same blue coat with gold embroidery and the cross decoration. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

### felipe-v-hoja (lote 2)

- Job: `66ba2e8b-2d5b-45c9-8e40-e46571922342` · prefijo `hf_20261203_143004` · 2k · 2 cr
- 4 archivos en `compartido/imagenes/expediente/expresiones/v7/felipe-v/`: `felipe-v-01-neutral.png`, `felipe-v-02-ordena.png`, `felipe-v-03-recompensa.png`, `felipe-v-04-asiente.png`
- Lienzo común 910×988, ancla suelo/abajo en px [416, 976]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 4 times in a 2 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, hair or wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height. Only the face, the head tilt and the hands change, in this order (top left, top right, bottom left, bottom right): 1) regal, composed, neutral, as in the reference; 2) pointing forward with his index finger, giving an order; 3) benevolent, one hand extended palm up, granting a reward; 4) satisfied nod, a slight smile. Keep his face recognisable: same long light curled wig, same face, blue sash, armour and lace. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

### felipe-iv-hoja (lote 2)

- Job: `588fde81-4f92-456e-973b-8383732340bf` · prefijo `hf_20261203_143001` · 2k · 2 cr
- 4 archivos en `compartido/imagenes/expediente/expresiones/v7/felipe-iv/`: `felipe-iv-01-neutral.png`, `felipe-iv-02-agobiado.png`, `felipe-iv-03-recibe.png`, `felipe-iv-04-calcula.png`
- Lienzo común 956×955 (950×955 antes de regenerar el 02), ancla suelo/abajo en px [510, 943]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 4 times in a 2 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, hair or wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height. Only the face, the head tilt and the hands change, in this order (top left, top right, bottom left, bottom right): 1) composed, neutral, as in the reference; 2) worried, frowning, looking aside, burdened; 3) one hand held out palm up, receiving; 4) looking down at a few gold coins in his open palm, calculating. Keep his face recognisable: same long face, same upturned moustache, same hair, same clothes as the reference. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

### jorge-juan-hoja (lote 3)

- Job: `445fa348-fcfe-435f-8a6d-47f17c802da2` · prefijo `hf_20261203_143146` · 2k · 2 cr
- 4 archivos en `compartido/imagenes/expediente/expresiones/v7/jorge-juan/`: `jorge-juan-01-neutral.png`, `jorge-juan-02-escribe.png`, `jorge-juan-03-grave.png`, `jorge-juan-04-secreto.png`
- Lienzo común 944×986, ancla celda/celda en px [475, 491]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 4 times in a 2 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, hair or wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height. Only the face, the head tilt and the hands change, in this order (top left, top right, bottom left, bottom right): 1) composed, neutral, as in the reference; 2) writing with a quill, looking down, concentrated; 3) grave, looking up from the writing, serious; 4) a finger raised to his lips, discreet, secret. Keep his face recognisable: same face, same white wig, same naval coat as the reference. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

### mitayo-carga-hoja (lote 3)

- Job: `0e9cfcaa-b17b-4a84-a74a-2f231ef88dd2` · prefijo `hf_20261203_143147` · 4k 16:9 · 3,25 cr
- 12 archivos en `compartido/imagenes/expediente/figuras/v7/mitayo-carga/`: `mitayo-carga-01.png`, `mitayo-carga-02.png`, `mitayo-carga-03.png`, `mitayo-carga-04.png`, `mitayo-carga-05.png`, `mitayo-carga-06.png`, `mitayo-carga-07.png`, `mitayo-carga-08.png`, `mitayo-carga-09.png`, `mitayo-carga-10.png`, `mitayo-carga-11.png`, `mitayo-carga-12.png`
- Lienzo común 613×941, ancla masa/abajo en px [313, 929]

Prompt:

> Animation sheet: the SAME Andean mine worker as the LEFT figure in the reference image (red and brown striped poncho, knitted cap, knee breeches, sandals, a heavy sack of ore on his back held by a strap) drawn 12 times in a 6 x 2 grid, side view, walking to the right in place (no travel), bent forward under the weight. Same size, same scale and same ground line in every cell; the legs go through 12 evenly spaced phases of one slow, heavy walk cycle (frame 13 would equal frame 1); the body bobs a little with each step. Hand-coloured engraving cut-out style exactly like the reference image (fine hatching, sepia ink line, flat muted colours). Respectful, dignified depiction of a working man, no caricature. Fully transparent background, wide gaps between the cells, no ground, no shadow, no text.

### mitayo-barreta-hoja (lote 3)

- Job: `67529861-ec78-4ae8-9e2c-52661499c6d9` · prefijo `hf_20261203_143144` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/figuras/v7/mitayo-barreta/`: `mitayo-barreta-01.png`, `mitayo-barreta-02.png`, `mitayo-barreta-03.png`, `mitayo-barreta-04.png`, `mitayo-barreta-05.png`, `mitayo-barreta-06.png`, `mitayo-barreta-07.png`, `mitayo-barreta-08.png`
- Lienzo común 956×1007, ancla pies/abajo en px [360, 995]

Prompt:

> Animation sheet: the SAME Andean mine worker as the RIGHT figure in the reference image (blue-grey poncho, brown hat, knee breeches, sandals), without the sack, drawn 8 times in a 4 x 2 grid, side view facing right, working a rock face with a long iron bar held in both hands. Same size, same scale and same feet position in every cell. Frames: 1) bar held low, ready; 2) lifting the bar; 3) bar raised high over the shoulder; 4) striking forward; 5) impact, a few small rock chips flying; 6) pulling the bar back; 7) wiping his brow with the back of one hand, tired; 8) bar low again, ready (like frame 1). No rock wall drawn, only the man and the bar. Hand-coloured engraving cut-out style exactly like the reference image (fine hatching, sepia ink line, flat muted colours). Respectful, dignified depiction of a working man, no caricature. Fully transparent background, wide gaps between the cells, no ground, no shadow, no text.

### trabajador-hoja (lote 3)

- Job: `619c959a-8569-4a1f-bde5-2ac0b58c48e7` · prefijo `hf_20261203_143143` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/figuras/v7/trabajador/`: `trabajador-01.png`, `trabajador-02.png`, `trabajador-03.png`, `trabajador-04.png`, `trabajador-05.png`, `trabajador-06.png`, `trabajador-07.png`, `trabajador-08.png`
- Lienzo común 671×1061, ancla pies/abajo en px [262, 1049]

Prompt:

> Animation sheet: the SAME Andean mine worker as the RIGHT figure in the reference image (blue-grey poncho, brown hat, knee breeches, sandals), without the sack, standing, full body, drawn 8 times in a 4 x 2 grid, facing left. Same size, same scale and same feet position in every cell. Frames 1-4, being paid: 1) standing, waiting, hat on; 2) holding out his open hand; 3) a few small silver coins in his palm, looking down at them; 4) closing his hand over the coins, looking up, sober. Frames 5-8, dust and pebbles falling from above in a mine: 5) looking up, alarmed; 6) raising one arm over his head; 7) crouching, both arms over his head; 8) stepping back, crouched, protecting his head. Hand-coloured engraving cut-out style exactly like the reference image (fine hatching, sepia ink line, flat muted colours). Respectful, dignified depiction of a working man, no caricature. Fully transparent background, wide gaps between the cells, no ground, no shadow, no text.

### mula-terca-hoja (lote 3)

- Job: `4262b64f-0206-479b-818d-8fa9957b7272` · prefijo `hf_20261203_143144` · 4k 16:9 · 3,25 cr
- 8 archivos en `compartido/imagenes/expediente/figuras/v7/mula-terca/`: `mula-terca-01.png`, `mula-terca-02.png`, `mula-terca-03.png`, `mula-terca-04.png`, `mula-terca-05.png`, `mula-terca-06.png`, `mula-terca-07.png`, `mula-terca-08.png`
- Lienzo común 1019×833, ancla cuerpo/abajo en px [457, 821]

Prompt:

> Animation sheet: the SAME loaded pack mule as in the reference image (brown mule, wooden packsaddle with two burlap sacks tied with rope, striped saddle blanket, halter with a hanging lead rope), side view facing right, drawn 8 times in a 4 x 2 grid. Same size, same scale and same hooves position in every cell (it stands still). Frames: 1) standing, ears up; 2) ears turning back, tail swishing; 3) planting the front legs, leaning back, stubborn; 4) head raised, mouth opening; 5) braying loudly, head up, mouth wide open, ears back; 6) still braying; 7) head lowering, tail swishing; 8) standing calm again, like frame 1. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. Fully transparent background, wide gaps, no ground, no shadow, no text, no rider.

### criollo-baston-hoja (lote 3)

- Job: `156770c5-e3bc-4dec-972c-f036cea493d8` · prefijo `hf_20261203_143143` · 4k 16:9 · 3,25 cr
- 6 archivos en `compartido/imagenes/expediente/figuras/v7/criollo-baston/`: `criollo-baston-01.png`, `criollo-baston-02.png`, `criollo-baston-03.png`, `criollo-baston-04.png`, `criollo-baston-05.png`, `criollo-baston-06.png`
- Lienzo común 771×1038, ancla celda/celda en px [416, 529]

Prompt:

> Animation sheet: ONE single full-body figure drawn 6 times in a 3 x 2 grid on a fully transparent background, with wide gaps between the cells, in the style of the reference image. Same size, same scale and same feet position in every cell, so the cells can be alternated as animation frames at 12 frames per second; only the arms, the head and the face change. The figure: an elderly Lima nobleman of about 1777 (white powdered wig, tricorne hat, long dark red embroidered coat, waistcoat, breeches, white stockings, buckled shoes) holding a walking cane, indignant, facing left. Frames: 1) leaning on the cane, frowning; 2) lifting the cane a little, mouth opening; 3) shaking the cane in the air, shouting; 4) cane higher, shouting; 5) lowering the cane, still angry, pointing left with the other hand; 6) back towards frame 1. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text.

### criollo-libro-hoja (lote 3)

- Job: `c320be86-74a6-4b0b-b81e-37f26b730de9` · prefijo `hf_20261203_143146` · 4k 16:9 · 3,25 cr
- 6 archivos en `compartido/imagenes/expediente/figuras/v7/criollo-libro/`: `criollo-libro-01.png`, `criollo-libro-02.png`, `criollo-libro-03.png`, `criollo-libro-04.png`, `criollo-libro-05.png`, `criollo-libro-06.png`
- Lienzo común 863×1071, ancla pies/abajo en px [543, 1059]

Prompt:

> Animation sheet: ONE single full-body figure drawn 6 times in a 3 x 2 grid on a fully transparent background, with wide gaps between the cells, in the style of the reference image. Same size, same scale and same feet position in every cell, so the cells can be alternated as animation frames at 12 frames per second; only the arms, the head and the face change. The figure: a Lima merchant of about 1777 (green coat, waistcoat, breeches, stockings, own hair tied back, no wig) holding an open account ledger, demanding, facing left. Frames: 1) holding the open ledger out towards the left, frowning; 2) tapping the page with his finger; 3) tapping harder, mouth open, protesting; 4) slapping the ledger with the back of his hand, shouting; 5) lifting the ledger high; 6) back towards frame 1. The ledger pages have only illegible scribbles, no letters or numbers. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text.

### comprador-1633-hoja (lote 3)

- Job: `425ed5af-285c-4e6b-9633-cef53f7bb3f6` · prefijo `hf_20261203_143148` · 4k 16:9 · 3,25 cr · **reemplazada** el
  3 de diciembre por `263a9916-a26d-4625-96be-ca04d615162e` (prefijo `hf_20261203_170228`; sin plumas ni cadena)
- 6 archivos en `compartido/imagenes/expediente/figuras/v7/comprador-1633/`: `comprador-1633-01.png`, `comprador-1633-02.png`, `comprador-1633-03.png`, `comprador-1633-04.png`, `comprador-1633-05.png`, `comprador-1633-06.png`
- Lienzo común 773×1057, ancla pies/abajo en px [352, 1045] (con la hoja regenerada; antes 883×1040, [403, 1028])

Prompt:

> Animation sheet: ONE single full-body figure drawn 6 times in a 3 x 2 grid on a fully transparent background, with wide gaps between the cells, in the style of the reference image. Same size, same scale and same feet position in every cell, so the cells can be alternated as animation frames at 12 frames per second; only the arms, the head and the face change. The figure: a rich Creole gentleman of Lima around 1633 (black doublet, stiff white golilla collar, short black cape, black hat, dark breeches and stockings), buying an office, facing right. Frames: 1) standing proudly, a heavy money bag held in his hand; 2) lifting the money bag forward, smiling; 3) holding the bag out at arm's length, offering it; 4) letting go of the bag (bag in the air just below the hand); 5) empty hand, bowing slightly, satisfied; 6) upright again, chin raised, pleased. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text.

### comerciante-lima-hoja (lote 3)

- Job: `ad9d387a-18f0-42f0-a392-da2770db2821` · prefijo `hf_20261203_143143` · 4k 16:9 · 3,25 cr
- 6 archivos en `compartido/imagenes/expediente/figuras/v7/comerciante-lima/`: `comerciante-lima-01.png`, `comerciante-lima-02.png`, `comerciante-lima-03.png`, `comerciante-lima-04.png`, `comerciante-lima-05.png`, `comerciante-lima-06.png`
- Lienzo común 598×1056, ancla pies/abajo en px [299, 1044]

Prompt:

> Animation sheet: ONE single full-body figure drawn 6 times in a 3 x 2 grid on a fully transparent background, with wide gaps between the cells, in the style of the reference image. Same size, same scale and same feet position in every cell, so the cells can be alternated as animation frames at 12 frames per second; only the arms, the head and the face change. The figure: a wealthy Lima merchant of about 1760 (powdered wig, plum-coloured coat, embroidered waistcoat stretched over a round belly, breeches, stockings), counting profits, facing right. Frames: 1) standing, holding a small open money bag, smiling; 2) taking a silver coin out of the bag; 3) biting the coin to test it; 4) dropping the coin back, grinning; 5) patting the bag fondly; 6) tucking the bag under his coat, looking around sideways. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No ground, no shadow, no text.

### tupac-e (lote 3)

- Job: `d6bbc105-388b-46d2-8c62-bf0a61e10c72` · prefijo `hf_20261203_143147` · 2k · 2 cr
- Archivo: `videos/003-la-deuda-defraudada/imagenes/retratos/tupac-amaru-de-pie.png` (1135×2077) · estado: **aprobada**

Prompt:

> Full-length standing figure of José Gabriel Condorcanqui, Tupac Amaru II, an 18th-century Andean cacique of Tinta, Cuzco, around 1780, in the same clothes and engraving style as the reference figure: a mature man of about 40 with a weathered bronze-brown Andean face, strong cheekbones, firm jaw, natural brown skin without rosy cheeks, fine lines around the eyes, long straight black hair; serious, resolute gaze straight ahead; chest open, shoulders back, standing tall with his weight evenly on both feet, seen from a slightly low viewpoint that gives him presence. Dignified and firm, heroic without triumph: not smiling, not sad, not saintly. Black velvet coat, waistcoat, white neckcloth, knee breeches, stockings, buckled shoes. Black three-cornered hat on his head; a dark Andean wool poncho with thin red and ochre stripes over the coat; seen from the front; the right hand at his side holds a folded petition paper with illegible scribbles. NO crown, NO fringe headdress, NO sun medallion, NO insignia, NO sash, NO weapon, NO flag, NO halo, NO rays of light, NO religious symbols. Cut-out figure on a fully transparent background, no ground, no shadow, no text. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette.

### tupac-f (lote 3)

- Job: `55d009d6-5716-428c-adc7-3cb74bd539b4` · prefijo `hf_20261203_143143` · 2k · 2 cr
- Archivo: `videos/003-la-deuda-defraudada/imagenes/retratos/tupac-amaru-de-pie-alt-f.png` (1124×2064) · estado: **alternativa**

Prompt:

> Full-length standing figure of José Gabriel Condorcanqui, Tupac Amaru II, an 18th-century Andean cacique of Tinta, Cuzco, around 1780, in the same clothes and engraving style as the reference figure: a mature man of about 40 with a weathered bronze-brown Andean face, strong cheekbones, firm jaw, natural brown skin without rosy cheeks, fine lines around the eyes, long straight black hair; serious, resolute gaze straight ahead; chest open, shoulders back, standing tall with his weight evenly on both feet, seen from a slightly low viewpoint that gives him presence. Dignified and firm, heroic without triumph: not smiling, not sad, not saintly. Black velvet coat, waistcoat, white neckcloth, knee breeches, stockings, buckled shoes. Bareheaded, hair falling over the shoulders; a short dark cape over the shoulders; three-quarter view turned slightly to the left; the left hand holds the black three-cornered hat against his side, the right hand rests calmly closed at his side. NO crown, NO fringe headdress, NO sun medallion, NO insignia, NO sash, NO weapon, NO flag, NO halo, NO rays of light, NO religious symbols. Cut-out figure on a fully transparent background, no ground, no shadow, no text. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette.

### la-serna-hoja (lote 3)

- Job: `6e04b38d-402a-40ed-874b-581df4855e35` · prefijo `hf_20261203_143149` · 2k · 2 cr
- 4 archivos en `compartido/imagenes/expediente/expresiones/v7/la-serna/`: `la-serna-01-neutral.png`, `la-serna-02-ordena.png`, `la-serna-03-brazos-cruzados.png`, `la-serna-04-frio.png`
- Lienzo común 895×1006, ancla suelo/abajo en px [431, 994]

Prompt:

> Animation sheet: the SAME man as in the reference image drawn 4 times in a 2 x 2 grid on a fully transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out (head, hair or wig, shoulders and chest down to mid-torso), at the SAME size and SAME scale, in the SAME position in its cell, head at the same height. Only the face, the head tilt and the hands change, in this order (top left, top right, bottom left, bottom right): 1) composed, neutral, as in the reference; 2) stern, pointing forward with his index finger, giving an order; 3) resolute, arms crossed; 4) cold, slight satisfied look, chin up. Keep his face recognisable: same face, same grey hair, same uniform with red collar and decorations as the reference. Hand-coloured copperplate engraving style exactly like the reference image: fine hatching, sepia ink line, flat muted colours, cream skin tone, aged-paper palette. No medallion ring, no frame, no background, no ground, no shadow, no text, no letters, no numbers. Hands, when visible, have five fingers.

**Total cotizado: 98,75 créditos en 35 generaciones.**

## Tanda 4: lentes por ángulo (3 de diciembre de 2026)

Los lentes de la exageración caían con la misma imagen de frente sobre caras de tres cuartos. Se midió la pose y el
centro de cada ojo de las expresiones que quedan bajo lentes (`scripts/caras_v7.json`; herramienta `out/a7/mide_ojos.py`):

| Expresión | Pose | Ojo izq. (px) | Ojo der. (px) | Variante |
|---|---|---|---|---|
| castelldosrius-03-trama | frente | 447, 262 | 570, 250 | `lentes-oscuros.png` |
| castelldosrius-08-abatido | frente | 470, 335 | 600, 340 | `lentes-oscuros.png` |
| amat-venganza-04-inquieto | frente | 390, 232 | 495, 230 | `lentes-oscuros.png` |
| amat-venganza-06-desden | tres cuartos, a la derecha | 420, 207 | 527, 193 | `lentes-oscuros-34.png` en espejo |
| amat-venganza-07-ofendido | tres cuartos, a la derecha | 425, 184 | 515, 181 | `lentes-oscuros-34.png` en espejo |
| pezuela-01-neutral | tres cuartos, a la izquierda | 300, 255 | 408, 253 | `lentes-oscuros-34.png` |
| pezuela-02-trato | tres cuartos, a la izquierda | 315, 268 | 432, 270 | `lentes-oscuros-34.png` |
| pezuela-03-ofendido | tres cuartos, a la izquierda | 300, 240 | 412, 240 | `lentes-oscuros-34.png` |
| pezuela-04-humillado | tres cuartos, a la izquierda | 277, 368 | 375, 368 | `lentes-oscuros-34.png` |

Faltaba la variante de tres cuartos; la otra mano sale en espejo (los lentes son simétricos). De perfil no se generó: el
Ep. 1 no la usa.

### lentes-oscuros-34

- Modelo `gpt_image_2_6`, 16:9, referencia `lentes-oscuros.png` (media `2eff93c9-10f4-493c-a40a-0b3048865596`).
- Job `a9b11675-5a15-43c3-b8fa-0ad42917d9da`, **0,75 créditos**. Un solo intento; no se descartó nada.
- Prompt: «The SAME black wayfarer sunglasses as the reference image, same printed halftone dot texture, same thick
  off-white paper sticker border around the whole outline, same two light diagonal reflections on the lenses, same little
  silver rivets. NEW ANGLE: three-quarter view, turned about 35 degrees so the glasses face toward the right of the image:
  the right lens is seen almost frontal and full size, the left lens is foreshortened (narrower, about 70% of the width of
  the right one), the bridge is shifted left of center, and only the LEFT temple arm is visible, going back toward the left
  edge, short. No face, no person, no head. Single isolated object, centered, on a plain flat light beige background
  (#e6dcc8), nothing else, no shadow on the background, no text.»
- Recortada del fondo beige a PNG con transparencia, 1275 × 696; centros de los cristales en (385, 325) y (885, 320).
- Archivo: `public/compartido/imagenes/expediente/recortes/lentes-oscuros-34.png` (en R2). Licencia: `[VERIFICAR antes de
  publicar]`, como las demás salidas de Higgsfield.
- Hoja: `out/cuadros/a7-lentes-angulos.jpg`. Regla: DIRECCION_EXPEDIENTE.md §25.7.
