# Rostros del expediente

Paso 4 de [`../DIRECCION_EXPEDIENTE.md`](../DIRECCION_EXPEDIENTE.md) §10 (aprobado por Gerson el 2026-12-01), hecho el 1 de
diciembre de 2026: la cara (o la silueta) de cada persona del reparto para el corcho. La regla de la serie no cambia: **nunca
una cara inventada de una persona real**; o un retrato de dominio público redibujado en el estilo, o una silueta sin rasgos.

El dato vive en [`reparto.json`](reparto.json) (campo `imagen` de cada persona: `ruta`, `tipo`, `retrato_dp` y `nota` con
el motivo). Todos los archivos están en `public/videos/003-la-deuda-defraudada/imagenes/retratos/` (fuera de git; **falta
subirlos a R2**, `npm run recursos:subir`), salvo las siluetas heredadas que ya estaban en otras carpetas. Las licencias y los
jobs, en el `fuentes.md` del episodio donde cada persona aparece primero: Ep. 1 `005…/fuentes.md`, Ep. 2 `002…/fuentes.md`
(ahí también el cotejo y los créditos), Ep. 3 `003…/fuentes.md`, Ep. 4 `004…/fuentes.md`, todos en la sección «Rostros del
expediente».

## En números

- **65 personas** (sin los 46 colectivos, que van como recorte o nota): **29 con medallón** redibujado desde su retrato, **34
  con silueta propia**, **2 sin imagen** a propósito.
- **22 retratos originales bajados de Commons** (los 6 del Ep. 2 que faltaban en disco, el de La Fuente joven de Drexel y 15
  nuevos). Commons limita las descargas desde la nube (error 429); se trajeron con la importación por dirección de Higgsfield,
  que no gasta créditos, sin recomprimir.
- **18 medallones nuevos** con Higgsfield (15 personas que no tenían, La Fuente de 1825, y Paroissien y García del Río
  rehechos) y **28 siluetas nuevas**: 8 por programación ([`siluetas.py`](siluetas.py), sin créditos) y 20 con Higgsfield
  en 5 hojas de cuatro.
- **Créditos medidos: 46** (saldo 743 antes y 697 después; 23 imágenes a 2 créditos). Tope: 70.

## Cotejo de los seis medallones del Ep. 2

Lado a lado con el original bajado (detalle en `002…/fuentes.md`): Bolívar, San Martín, Sucre y Monteagudo **se parecen** y se
quedan. Paroissien salía **más joven y delgado** que su retrato: se rehízo (`medallon-paroissien-v2.png`). La Fuente se parece a
su foto de vejez, que sirve para el Ep. 3 (1852); para el Ep. 2 (1823-1831) se hizo `medallon-la-fuente-1825.png` desde el
retrato de Drexel. García del Río se rehízo desde su miniatura a 2048 px.

## Las siluetas: por qué cada una

Una silueta por persona, que diga el cargo y la época por el contorno (sombrero, peluca, cuello, uniforme), para que en el corcho
no se confundan. Ninguna tiene rasgos ni barba (sería inventar).

- **Por programación** (`siluetas.py` voltea o cambia el sombrero de las siluetas de la serie): Vega (marino de tricornio,
  volteado), Mesía (juez con tricornio de visitador), Areche (funcionario de peluca y banda, con tricornio), Escobedo (el mismo,
  volteado y sin sombrero), Rivas (coronel de quepí, volteado), Saco (bicornio y banda, volteado), Ricketts (civil de 1830 con
  bicornio de cónsul) y Proctor (anciano de 1830 con chistera).
- **Heredan una silueta de la serie, que ya no comparten**: Holgado (juez), Túpac Amaru II (cacique de tricornio y banda), Kinder
  (chistera), Witt (civil de 1830), Coz (coronel de quepí). Novoa conserva la suya.
- **Con Higgsfield**, porque la serie no tenía la figura y voltear no alcanzaba para distinguirlas en el mismo tablero: Aponte
  (gorguera de 1620), Espinosa (peluca larga de 1709), el fiscal De los Ríos (golilla, 1710), el oficial del Consulado (tricornio y
  pluma), Aguirre (clérigo con teja), Alasta (pelo propio atado), Delgado (chacó de 1821), Sánchez Carrión (letrado de 1824),
  Pickett (corbatín alto, 1841), Robertson (carrick de esclavinas), Rivero (anteojos en la frente, 1849), Fonseca (capa y ala
  ancha), Barrère (cuello bordado de diplomático), Barreda (cuello alto y corbata, 1848), Hegan (ala ancha, 1850), Cotes
  (bufanda), Nicanor González (calvo y mayor), Casós (joven con corbatín), Juan Martín Echenique (joven de 1869) y Joaquín Torrico
  (coronel con capa corta).

Las dos siluetas que se repiten con un giro dentro de un mismo episodio son Rivas (la de Coz volteada) y Saco (la del mariscal
volteada), los tres coroneles del Ep. 3; se distinguen por el sombrero y por la ficha. Si en el corcho se confunden, conviene una
hoja más de Higgsfield (2 créditos por cuatro siluetas).

## Quién tiene qué

| Persona | Ep. | Rostro | Archivo | Retrato original |
|---|---|---|---|---|
| Antonio de Ulloa (1716–1795) | 1, 2 | medallón nuevo (2026-12-01) | `medallon-ulloa.png` | `commons-Antonio_de_Ulloa.jpg` |
| Jorge Juan | 1, 2 | medallón nuevo (2026-12-01) | `medallon-jorge-juan.png` | `commons-Jorge_Juan_y_Santacilia.jpg` |
| Pablo de la Vega y Bárcena | 1 | silueta propia, programación | `medallon-silueta-vega.png` | — |
| Juan José de Aguirre | 1 | silueta propia, Higgsfield | `medallon-silueta-aguirre.png` | — |
| Cristóbal de Mesía | 1 | silueta propia, programación | `medallon-silueta-mesia.png` | — |
| Diego de Holgado | 1 | silueta de la serie, ahora solo suya | `medallon-silueta-juez.png` | — |
| Manuel de Amat y Junyent | 1 | medallón nuevo (2026-12-01) | `medallon-amat.png` | `commons-Manuel_de_Amat_y_Junyent.jpg` |
| Juan de Alasta | 1 | silueta propia, Higgsfield | `medallon-silueta-alasta.png` | — |
| Manuel de Oms de Santapau, marqués de Castelldosrius | 1 | medallón nuevo (2026-12-01) | `medallon-castelldosrius.png` | `commons-Manuel_de_Oms_y_de_Santa_Pau.jpg` |
| Francisco Espinosa de los Monteros y su facción | 1 | silueta propia, Higgsfield | `medallon-silueta-espinosa.png` | — |
| Agustín Joseph de los Ríos | 1 | silueta propia, Higgsfield | `medallon-silueta-fiscal-rios.png` | — |
| Francisco de Villavicencio, conde de Cañete | 1 | **sin imagen** | — | — |
| Juan de Aponte | 1 | silueta propia, Higgsfield | `medallon-silueta-aponte.png` | — |
| Felipe Guamán Poma de Ayala | 1 | **sin imagen** | — | — |
| José Antonio de Areche | 1 | silueta propia, programación | `medallon-silueta-areche.png` | — |
| Jorge Escobedo | 1 | silueta propia, programación | `medallon-silueta-escobedo.png` | — |
| José Gabriel Condorcanqui, Túpac Amaru II | 1 | silueta de la serie, ahora solo suya | `medallon-silueta-cacique.png` | — |
| Un oficial del Consulado que destapó un contrabando (1711) | 1 | silueta propia, Higgsfield | `medallon-silueta-oficial-consulado-1711.png` | — |
| Guirior | 1 | medallón nuevo (2026-12-01) | `medallon-guirior.png` | `commons-Manuel_Guirior.jpg` |
| Joaquín de la Pezuela | 1 | medallón nuevo (2026-12-01) | `medallon-pezuela.png` | `commons-Joaquin_de_la_Pezuela.jpg` |
| José de la Serna | 1 | medallón nuevo (2026-12-01) | `medallon-la-serna.png` | `commons-Jose_de_la_Serna.jpg` |
| José de San Martín | 2 | medallón (ya estaba) | `medallon-san-martin.png` | `commons-San_Martin_1818.jpg` |
| Bernardo de Monteagudo | 2 | medallón (ya estaba) | `medallon-monteagudo.png` | `commons-Bernardo_de_Monteagudo.jpg` |
| Capitán Juan Delgado | 2 | silueta propia, Higgsfield | `medallon-silueta-delgado.png` | — |
| Simón Bolívar | 2, 4 | medallón (ya estaba) | `medallon-bolivar.png` | `commons-Simon_Bolivar_1825.jpg` |
| José Faustino Sánchez Carrión | 2 | silueta propia, Higgsfield | `medallon-silueta-sanchez-carrion.png` | — |
| Antonio José de Sucre | 2 | medallón (ya estaba) | `medallon-sucre.png` | `commons-Sucre_Anonimo_006.jpg` |
| William Tudor | 2 | medallón nuevo (2026-12-01) | `medallon-tudor.png` | `commons-William_Tudor.jpg` |
| Juan García del Río | 2 | medallón nuevo (2026-12-01) | `medallon-garcia-del-rio-v2.png` | `commons-Juan_Garcia_del_Rio.jpg` |
| James (Diego) Paroissien | 2 | medallón nuevo (2026-12-01) | `medallon-paroissien-v2.png` | `commons-Diego_Paroissien.jpg` |
| Thomas Kinder | 2 | silueta de la serie, ahora solo suya | `medallon-silueta-civil-1830-chistera.png` | — |
| John Parish Robertson | 2 | silueta propia, Higgsfield | `medallon-silueta-robertson.png` | — |
| Robert Proctor | 2 | silueta propia, programación | `medallon-silueta-proctor.png` | — |
| José de la Riva-Agüero | 2 | medallón (ya estaba) | `medallon-riva-aguero.png` | `commons-Jose_de_la_Riva_Aguero.jpg` |
| Antonio Gutiérrez de la Fuente | 2, 3 | medallón nuevo (2026-12-01) | `medallon-la-fuente-1825.png` | `commons-LaFuente_Drexel_1825.jpg` |
| Charles Ricketts | 2 | silueta propia, programación | `medallon-silueta-ricketts.png` | — |
| Heinrich Witt | 2, 4 | silueta de la serie, ahora solo suya | `medallon-silueta-civil-1830.png` | — |
| Barrère | 2 | silueta propia, Higgsfield | `medallon-silueta-barrere.png` | — |
| Agustín Gamarra | 2 | medallón (ya estaba) | `medallon-gamarra.png` | `commons-Agustin_Gamarra.jpg` |
| Ramón Castilla | 2, 3, 4 | medallón (ya estaba) | `medallon-castilla.png` | `commons-Castilla1.jpg` |
| Francisco Quirós (con s) | 2 | medallón nuevo (2026-12-01) | `medallon-quiros.png` | `commons-Francisco_Quiros.jpg` |
| Lucas Fonseca | 2 | silueta propia, Higgsfield | `medallon-silueta-fonseca.png` | — |
| Francisco de Vidal | 2 | medallón nuevo (2026-12-01) | `medallon-vidal.png` | `commons-Francisco_Vidal.jpg` |
| J. C. Pickett | 2 | silueta propia, Higgsfield | `medallon-silueta-pickett.png` | — |
| John Randolph Clay | 2, 3 | medallón nuevo (2026-12-01) | `medallon-clay.png` | `commons-John_Randolph_Clay.jpg` |
| Joaquín José de Osma | 2 | medallón nuevo (2026-12-01) | `medallon-osma.png` | `commons-Joaquin_Jose_de_Osma.jpg` |
| Felipe Barreda | 2 | silueta propia, Higgsfield | `medallon-silueta-barreda.png` | — |
| Francisco de Rivero | 2 | silueta propia, Higgsfield | `medallon-silueta-rivero.png` | — |
| José de La Mar | 2 | medallón nuevo (2026-12-01) | `medallon-la-mar.png` | `commons-Jose_de_La_Mar.jpg` |
| José Rufino Echenique | 2, 3, 4 | medallón (ya estaba) | `medallon-echenique.png` | `commons-Jose_Rufino_Echenique.jpg` |
| Ignacia Novoa de Arredondo | 3, 4 | silueta propia (ya estaba) | `medallon-novoa.png` | — |
| Domingo Elías | 3, 4 | medallón (ya estaba) | `medallon-elias.png` | `commons-Domingo_Elias.jpg` |
| Juan Crisóstomo Torrico | 3, 4 | medallón (ya estaba) | `medallon-torrico.png` | `commons-Juan_Crisostomo_Torrico.jpg` |
| Manuel de Mendiburu | 2, 3, 4 | medallón (ya estaba) | `medallon-mendiburu.png` | `commons-Manuel_de_Mendiburu_Bonet.jpg` |
| Coronel Felipe Coz | 3 | silueta de la serie, ahora solo suya | `medallon-silueta-coronel.png` | — |
| Coronel Felipe Rivas | 3 | silueta propia, programación | `medallon-silueta-rivas.png` | — |
| Coronel Pascual Saco | 3 | silueta propia, programación | `medallon-silueta-saco.png` | — |
| Pío Tristán | 3 | medallón nuevo (2026-12-01) | `medallon-tristan.png` | `commons-Pio_Tristan.jpg` |
| Joseph Hegan (José Hegan & Co.) | 4 | silueta propia, Higgsfield | `medallon-silueta-hegan.png` | — |
| Manuel María Cotes | 4 | silueta propia, Higgsfield | `medallon-silueta-cotes.png` | — |
| Juan Antonio Pezet | 4 | medallón nuevo (2026-12-01) | `medallon-pezet.png` | `commons-Juan_Antonio_Pezet.jpg` |
| Nicanor González | 4 | silueta propia, Higgsfield | `medallon-silueta-nicanor-gonzalez.png` | — |
| Fernando Casós | 4 | silueta propia, Higgsfield | `medallon-silueta-casos.png` | — |
| Coronel Joaquín Torrico | 4 | silueta propia, Higgsfield | `medallon-silueta-joaquin-torrico.png` | — |
| Juan Martín Echenique | 4 | silueta propia, Higgsfield | `medallon-silueta-juan-martin-echenique.png` | — |

## Lo que sigue sin rostro, y por qué

- **Cañete** (Francisco de Villavicencio): en pantalla va el sillón vacío; es una decisión del guion, no una falta.
- **Guamán Poma**: va su lámina del f. 495, no un retrato (la licencia de la reproducción digital sigue [VERIFICAR]).
- **Retratos que no se usaron**: Sánchez Carrión (el único de Commons es una foto de 2014, CC BY-SA 4.0, de una pintura sin autor
  ni fecha que parece moderna) y Juan Martín Echenique (foto de vejez con autoría dudosa; en 1869 tenía 28 años). Van en silueta
  hasta hallar un retrato de época [VERIFICAR].
- **Sin retrato hallado en Commons**: Areche, Escobedo, Kinder, Robertson, Proctor, Ricketts, Witt, Barrère, Pickett, Barreda,
  Rivero, Hegan, Cotes, Nicanor González, Casós, Joaquín Torrico, y los que el libro solo nombra (Vega, Aguirre, Mesía, Holgado,
  Alasta, Espinosa, De los Ríos, Aponte, el oficial de 1711, Delgado, Fonseca, Coz, Rivas, Saco). Túpac Amaru II: no hay retrato
  hecho en vida (de memoria [VERIFICAR]).

## Pendientes

- Subir a R2 los 22 originales, los 18 medallones y las 28 siluetas.
- Las licencias marcadas [VERIFICAR]: las fotos con CC BY-SA de obras planas antiguas (Castelldosrius, Guirior, La Mar, Vidal:
  si se usan, atribuir y compartir igual), la procedencia de Tristán y de Pezet, el original de Paroissien, y los términos de
  Higgsfield para lo generado.
- Que Osma, el de la ilustración (1812-1896), sea el comisionado de 1848 (el libro no da sus años) [VERIFICAR].
- El visto bueno de Gerson a los medallones y siluetas nuevos.
- De medallón a foto (§5): por programación desde el retrato original o el medallón. `medallon-castelldosrius.png` toca el borde
  inferior del lienzo: se recorta como foto.
