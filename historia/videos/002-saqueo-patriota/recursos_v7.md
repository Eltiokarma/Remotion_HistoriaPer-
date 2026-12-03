# Ep. 2 «Saqueo patriota» · recursos v7: expresiones, siluetas expresivas y figuras en movimiento

3 de diciembre de 2026. Pedido de Gerson para el Ep. 2: **de 3 a 5 expresiones por personaje con rostro**, siluetas (medallones
sin rasgos) que expresen con la postura, y ciclos de varios cuadros para las figuras que se mueven. Mismo método que el Ep. 1
(`../005-la-plata-y-el-mercurio/recursos_v7.md`).

Nada de esto está integrado en `escenas.json` ni en el motor: son recursos listos para montar. **Toda pieza es RECREACIÓN.**
Los tiempos «A3 m:ss» son los del animatic A3 (`out/ep2-a3.mp4`, guion v5): si el guion pasa a v6, cambian los tiempos, no las
frases.

**Decisiones del orquestador aplicadas** (3 de diciembre):

1. El pedido nuevo de Gerson manda sobre las notas «nada» o «sin expresión nueva» del guion v5. El **lote B** se generó, pero solo
   con **gestos de acciones que la voz narra** (desembarca, proclama, ordena, firma, escribe, recibe, encarga). Lo que no tiene
   apoyo en la voz queda marcado **reserva**: está cortado, pero no se monta sin que Gerson lo apruebe.
2. **Osma** no se generó: se queda el collage de comisionados sin cara (H10 fuera).
3. **El piloto que rema** no se generó: se reusa la lancha del Ep. 1 (`compartido/imagenes/expediente/barcos/lancha-fardos-remada-1…4-noche.png`) sin costo (H24 fuera).
4. **Echenique y Ricketts** no tenían job: se bajaron de R2 sus PNG (`medallon-echenique.png`, `medallon-silueta-ricketts.png`) y se
   subieron a Higgsfield como referencia (`media_upload` + PUT + `media_confirm`; el PUT llevaba `If-None-Match: *` porque estaba
   entre las cabeceras firmadas). Funcionó: media `6000b57f-a601-4aa5-8858-e9dfb5799a82` (Echenique) y
   `f60ff51f-b332-4a1f-bf13-ccb62f9660b1` (Ricketts).
5. **Cochrane**: silueta sin rasgos. «Se cobró por su cuenta» **no** se dibuja como motivo: el cuadro 2 (que en el plan se llamaba
   `reclama`) es solo `brazos-cruzados`, sin «exigir lo que se le debe» en el prompt.
6. Tope de 80 créditos: se gastaron **56,5** (ver «Créditos»).

No se generaron Riva-Agüero (el guion: «expresión neutra; solo fue acusado») ni La Mar («la de su retrato»), García del Río (el
libro no le da acto propio), Pezuela y La Serna (ya tienen v7 del Ep. 1, se reusan) ni el abogado de la Corona (sin silueta base).

## Cómo se hizo

- **Una generación = una hoja.** Cada hoja dibuja al mismo personaje 4, 6, 8 o 12 veces en cuadrícula, a la misma escala y en la
  misma posición, con su imagen ya hecha como `image_references` (los medallones del expediente y las expresiones v5). Formato de
  referencia para los bustos: la hoja v7 de Pezuela (`d11facb6-5ab6-43d7-9c78-4ede1dff9c24`, 2 × 2) y la de Castelldosrius
  (`ce29cef2-1b90-4c1e-85cb-2fc0eb3f40ca`, 4 × 2). A cada prompt de busto se le añadió «(the Nth reference shows the sheet layout
  only, not the man)» para que la hoja de formato no contagie la cara. Estilo de los medallones: hoja v5 de siluetas
  (`78f81a29-f723-4716-9e23-f36147f1a7ac`).
- **Modelo:** `gpt_image_2_6`, `quality: high`, fondo transparente, PNG. 2 × 2 a 2k 1:1 (2048²); 4 × 2 y ciclos a 4k 16:9
  (3840 × 2160); testigos 3 × 2 a 2k 16:9 (2688 × 1520). Dos tandas con `generate_image_batch` (12 y 10) y `jobs_wait`.
- **Corte:** `python3 videos/002-saqueo-patriota/recortar_v7.py` (desde `historia/`). Importa sin tocarlo el `recortar_v7.py` del
  Ep. 1 (y por él `recortar_ciclos_v6.py`): componentes conexos del alfa; lo suelto se pega al cuadro de su celda (el bono en la
  mano del caballero 4–5, la carta que cae del corredor 3, las líneas de temblor del oficial 3 y del vecino 3). Registro en lienzo
  común: bustos al borde inferior (`suelo`/`abajo`), recua `masa`/`abajo`, figuras de espaldas `pies`/`abajo`, medallones en lienzo
  cuadrado centrado. Medidas (lienzo, ancla, alto y ancho por cuadro, salto 1−IoU entre vecinos) en `medidas_v7.json`.
- **Revisión a ojo** de las 22 hojas sobre gris (identidad, manos, época, sin texto ni banderas) y de las cebollas de los seis
  ciclos (`out/cuadros/ep2-v7-ciclos/*-cebolla.png`, con GIF a 12 fps en `*.gif`). Robertson con sombrero de ala curva (cuadros 5–6
  de Londres): se cotejó con su silueta de referencia (`medallon-silueta-robertson.png`), que ya lo lleva; se deja. **No se
  regeneró ningún cuadro**: ninguno falló en identidad, manos o texto.
- **Hojas de contacto:** `out/cuadros/ep2-v7-expresiones.jpg` y `out/cuadros/ep2-v7-ciclos.jpg`; copias livianas en esta carpeta:
  `contactos_v7_expresiones.jpg` y `contactos_v7_ciclos.jpg` (1600 px, calidad 80).
- **R2:** 148 archivos subidos; `recursos:estado` en «Sin subir: 0» (ver «R2» al final).

## Dónde quedó cada cosa

| Qué | Carpeta |
|---|---|
| Expresiones (bustos), una carpeta por personaje | `public/compartido/imagenes/expediente/expresiones/v7/<personaje>/<personaje>-NN-<gesto>.png` |
| Medallones de silueta expresivos | `public/videos/002-saqueo-patriota/imagenes/higgsfield/siluetas-v7/medallon-silueta-<quién>-<gesto>.png` |
| Figuras en movimiento (12 fps) | `public/compartido/imagenes/expediente/figuras/v7/<acción>/<acción>-NN.png` |
| Hojas originales de bustos y ciclos | `public/compartido/imagenes/expediente/hojas/v7/ep2-<clave>-hoja.png` |
| Hojas originales de siluetas | `public/videos/002-saqueo-patriota/imagenes/higgsfield/hojas/sil-ep2-<grupo>-hoja.png` |
| Referencias bajadas de R2 (sin cambios) | `public/videos/003-la-deuda-defraudada/imagenes/retratos/medallon-echenique.png`, `medallon-silueta-ricketts.png` |

Los espejos no se guardan: se hacen por programa. Las expresiones son piezas de la serie (Bolívar, San Martín, La Fuente,
Echenique, Castilla y Gamarra vuelven en otros episodios); las siluetas son de este episodio.

## Inventario

### Personas con rostro

| Persona | Ya tenía | v7 |
|---|---|---|
| Antonio Gutiérrez de La Fuente | medallón 1825, `la-fuente-acusador`, `la-fuente-manoso` | 8 (lote A; 08 reserva) |
| Simón Bolívar | medallón, `bolivar-ansioso` | 8 (05–07 lote A; 02–04 y 08 lote B) |
| James Paroissien | medallón v2, `paroissien-trato` | 4 (lote A) |
| Francisco de Vidal | medallón, `vidal-firme` | 4 (lote A) |
| José de San Martín | medallón | 4 (lote B) |
| Bernardo de Monteagudo | medallón (parecido `[VERIFICAR]`) | 4 (lote B) |
| Francisco Quirós | medallón | 4 (lote B) |
| Ramón Castilla | medallón | 4 (lote B; 04 reserva) |
| Agustín Gamarra | medallón | 4 (lote B; 03–04 reserva) |
| William Tudor | medallón | 4 (lote B) |
| John Randolph Clay | medallón | 4 (lote B) |
| José Rufino Echenique | medallón (sin job; subido) | 4 (lote B; 03–04 reserva) |
| Pezuela, La Serna | v7 del Ep. 1 | se reusan |
| Riva-Agüero, La Mar, García del Río, Osma | medallones | no se generan (ver arriba) |

### Siluetas (sin rasgos)

| Quién | Silueta base | v7 |
|---|---|---|
| Thomas Cochrane | `medallon-silueta-cochrane` (`8a0be584…`) | 4 |
| Thomas Kinder | `civil-1830-chistera` (`6ab184b3…`) | 4 (`encoge` reserva) |
| John Parish Robertson | hoja `888bd600…` | 2 |
| Heinrich Witt | `civil-1830` (`6832ad80…`) | 2 (en el A3 es ficha sin foto) |
| Lucas Fonseca | hoja `888bd600…` | 4 |
| Felipe Barreda | hoja `b72c51ae…` | 4 |
| Charles Ricketts | `medallon-silueta-ricketts` (sin job; subido) | 2 |
| Barrère | hoja `b72c51ae…` | 2 |
| J. C. Pickett | hoja `888bd600…` | 2 |

### Figuras que se mueven (de espaldas o en silueta, como pide el guion v5)

| Figura | Ya tenía | v7 |
|---|---|---|
| Recua con plata piña | `recua-mulas-plata-pina.png`, quieta | 12, bucle |
| Arriero | `arriero-espaldas.png`, quieto | 8, bucle |
| Caballero de la City que compra un bono | `caballero-city-monedas/-bono.png`, quietos | 6, una vez |
| Corredor cuando se desploma la bolsa | `corredores-city-grupo.png`, quieto | 6, una vez |
| Oficial que pide recompensa | nada | 6, bucle |
| Vecino de Lima que protesta, 1822 | nada (los criollos v7 del Ep. 1 visten de 1777) | 6, bucle |
| Piloto que rema | lancha del Ep. 1 | se reusa |

## Plan cuadro → gesto → momento

Lote A = el guion v5 ya les da expresión. Lote B = el pedido nuevo de Gerson; solo acciones que la voz narra. **Reserva** = sin
apoyo en la voz: cortado, no se monta sin aprobación.

### Bustos

| Archivo | Gesto | Momento (A3 · frase) | Lote |
|---|---|---|---|
| `la-fuente-01-neutral` | neutral | s04 7:10, entrada de la foto | A |
| `la-fuente-02-ceno` | ceño, mentón arriba | s04 7:10 «Uno de sus acusadores fue el general La Fuente» | A |
| `la-fuente-03-acusa` | acusa, señala, boca abierta | s04 7:10 (flecha `DILAPIDACIÓN`; Q, p. 138, n. 27) | A |
| `la-fuente-04-senala` | señala, boca cerrada | s04 7:10–7:14 | A |
| `la-fuente-05-de-reojo` | mirada de lado | s06 10:08 «Según un diplomático francés… La Fuente protegía el contrabando…» | A |
| `la-fuente-06-manoso` | media sonrisa, ceja alzada | s06 10:08–10:17 (Q, pp. 142–143) | A |
| `la-fuente-07-satisfecho` | satisfecho, mano en el chaleco | s06 10:08 «…hasta juntar al menos doscientos mil pesos» | A |
| `la-fuente-08-sobresalto` | sobresalto | s09 15:38 (la destitución) | **reserva** (pugna de facción; en 15:47 nada) |
| `bolivar-01-neutral` | neutral | s03 4:31 «Para entonces mandaba Simón Bolívar» | A |
| `bolivar-02-resuelto` | resuelto, la mano sube | s03 4:40 «Siguió el mismo camino» | B |
| `bolivar-03-ordena` | ordena, señala | s03 4:42 «Confiscó…»; 4:48 «Y ordenó tomar los adornos de plata de las iglesias» | B |
| `bolivar-04-firme` | firme, mano baja | s03 4:48–4:52 | B |
| `bolivar-05-mira-reloj` | mira el reloj | s05 7:49 (rótulo `BOLÍVAR ESPERABA «ANSIOSAMENTE» LOS FONDOS`) | A |
| `bolivar-06-ansioso` | ansioso | s05 7:49 (Q, p. 139; el reloj es de la imagen, no del libro) | A |
| `bolivar-07-impaciente` | impaciente, de lado | s05 7:49–7:56 | A |
| `bolivar-08-recibe` | mano en el pecho, inclina | s03 4:52 «…el Congreso lo recompensó con más de un millón de pesos» (sin sonrisa) | B |
| `paroissien-01-neutral` | neutral | s04 5:55 «…James Paroissien» | A |
| `paroissien-02-negocia` | escucha, negocia | s04 5:55 «El primer préstamo lo negociaron dos enviados…» | A |
| `paroissien-03-trato` | cierra un trato | s04 6:41 «…negocios privados con el mismo Kinder» (Q, p. 137) | A |
| `paroissien-04-discreto` | mira atrás, dedo en los labios | s04 6:47 «…impropios e incompatibles con su misión» | A |
| `vidal-01-neutral` | neutral | s07 11:46, entrada | A |
| `vidal-02-escribe` | escribe | s07 11:46 «…recordó en sus memorias…» | A |
| `vidal-03-desconfia` | de reojo | s07 11:46 «…el dinero que le ofrecía un agente…» (`SEGÚN SU MEMORIA DE 1855`) | A |
| `vidal-04-rechaza` | palma en alto | s07 11:51 «Si lo hubiera aceptado, escribió…» | A |
| `san-martin-01-neutral` | neutral | s01 0:48 / s02 4:00 | B |
| `san-martin-02-resuelto` | mira lejos | s01 0:48 «…desembarcó en la costa del Perú…» | B |
| `san-martin-03-proclama` | proclama, mano abierta | s01 1:14 «…entró en Lima y proclamó la independencia» | B |
| `san-martin-04-ordena` | ordena, señala | s02 2:46 «…expropiaron a la élite comercial de Lima» (Q, p. 130) | B |
| `monteagudo-01-neutral` | neutral | s02 2:46 «…su ministro Bernardo Monteagudo» | B |
| `monteagudo-02-firma` | firma | s02 2:46; 3:12 «El método tenía nombre: secuestro» (Q, p. 131) | B |
| `monteagudo-03-ordena` | ordena | s02 2:57 «Según ellos, Monteagudo mandaba sacar los tesoros…» (con `SEGÚN ELLOS`) | B |
| `monteagudo-04-se-va` | se va | s02 3:05 «En mil ochocientos veintidós lo expulsaron de Lima» | B |
| `quiros-01-neutral` | neutral | s07 11:08 «…un capitalista peruano…» | B |
| `quiros-02-firma` | firma | s07 10:52–11:02, el primer contrato | B |
| `quiros-03-cuenta` | cuenta pocas monedas | s07 11:19 «…la sociedad pagó solo noventa mil pesos, en cuotas» | B |
| `quiros-04-satisfecho` | satisfecho | s07 11:58 «…fue a parar a un antiguo socio del banquero» (Q, p. 165) | B |
| `castilla-01-neutral` | neutral | s07 10:52, entrada | B |
| `castilla-02-firma` | firma | s07 10:52 «…Ramón Castilla, dieron el primer contrato del guano» | B |
| `castilla-03-encarga` | entrega un papel | s09 13:54 «Castilla, ya presidente, se lo encargó a dos comisionados» | B |
| `castilla-04-escucha` | escucha, brazos cruzados | — | **reserva** (bando dudoso) |
| `gamarra-01-neutral` | neutral | s07 10:52 «…el presidente Agustín Gamarra…» | B |
| `gamarra-02-firma` | firma | s07 10:52 «…dieron el primer contrato del guano» | B |
| `gamarra-03-apurado` | apurado, mano en el mentón | s07 11:23 (la urgencia es del Estado, no suya) | **reserva** |
| `gamarra-04-ordena` | ordena | — | **reserva** (sin frase en el Ep. 2) |
| `tudor-01-neutral` | neutral | s03 4:21, entrada | B |
| `tudor-02-escribe` | escribe | s03 4:21 «…el cónsul de Estados Unidos…» (la carta; Q, p. 135, n. 18) | B |
| `tudor-03-indignado` | indignado | s03 4:21 «…llamó invasores…» | B |
| `tudor-04-denuncia` | dedo alzado | s03 4:21–4:31 (los cuatro adjetivos) | B |
| `clay-01-neutral` | neutral | s08 13:15, entrada | B |
| `clay-02-escribe` | escribe | s08 13:15 «Un diplomático de Estados Unidos contó…» | B |
| `clay-03-explica` | explica | s08 13:19 «El gobierno aceptó que una cuarta parte…» (Q, p. 167, n. 105) | B |
| `clay-04-esceptico` | escéptico | s08 13:24 «Esos papeles valían en la calle alrededor de la quinta parte…» | B |
| `echenique-01-neutral` | neutral | s02 3:55 «Entre los oficiales premiados estuvo José Rufino Echenique» | B |
| `echenique-02-recibe` | recibe, palma arriba | s02 3:55 (Q, p. 132) | B |
| `echenique-03-titulo` | papel contra el pecho | — | **reserva** (Ep. 3 y 4) |
| `echenique-04-serio` | serio, ojos bajos | — | **reserva** (Ep. 3 y 4) |

### Medallones de silueta (la emoción va en la postura)

| Archivo (`medallon-silueta-…`) | Gesto | Momento (A3 · frase) |
|---|---|---|
| `cochrane-erguido` | erguido | s02 4:04 «…el almirante Thomas Cochrane, el jefe de la flota chilena…» |
| `cochrane-brazos-cruzados` | brazos cruzados, cabeza alta | s02 4:08 «No le habían pagado…» (sin dibujar el motivo) |
| `cochrane-ordena` | señala, el otro brazo como cargando | s02 4:04 «Se la llevó…» (Q, p. 132: «se apropió») |
| `cochrane-se-va` | se va, mira atrás | s02 4:08–4:14 (la fragata sale; 3 s sin voz) |
| `kinder-vende-bono` | alza un papel | s04 6:07 «Kinder vendía el préstamo en bonos» |
| `kinder-trato` | mano tendida | s04 6:41 (pareja de `paroissien-03-trato`) |
| `kinder-retiene` | abraza un cofre | s05 7:34 «Kinder no entregó el dinero convenido…» (Q, p. 139) |
| `kinder-encoge` | encoge los hombros | s09 15:31 — **reserva** (depende de V1–V2 de `revision_A_guion`) |
| `robertson-firma` | firma | s05 7:24 «Lo contrató, como agente del Perú, el comerciante John Parish Robertson» |
| `robertson-presenta` | presenta un papel | s05 7:24 «…que cobraba una comisión del dos por ciento» |
| `witt-escribe` | escribe en un librito | s06 9:35 «…lo dejó escrito en su diario» |
| `witt-conversa` | conversa | s06 9:45 «Habló con el arriero…»; 9:49 «…con un piloto…» |
| `fonseca-ofrece` | palma tendida | s07 11:46 «…el dinero que le ofrecía un agente…» (el fajo se pega aparte) |
| `fonseca-susurra` | susurra | s07 11:46 |
| `fonseca-insiste` | insiste | s07 11:46–11:51 |
| `fonseca-rechazado` | retrocede | s07 11:51 «Si lo hubiera aceptado…» |
| `barreda-erguido` | erguido | s09 13:54 «…dos comisionados peruanos» |
| `barreda-pide` | pide, palma arriba | s09 14:31 «…le pidieron para ellos una comisión de medio por ciento» (Q, p. 178) |
| `barreda-frota-manos` | se frota las manos | s09 14:47 «Ese contrato incluía un premio no revelado» |
| `barreda-guarda` | mano al pecho de la levita | s09 14:50 «…recibieron su comisión en bonos nuevos…» (Q, p. 179) |
| `ricketts-cuenta` | escribe en un libro | s06 8:58 «El cónsul británico en Lima hizo una cuenta» |
| `ricketts-senala` | señala lejos | s06 9:00 «…los barcos de guerra británicos sacaron del Perú…» |
| `barrere-escribe` | escribe | s06 10:08 «Según un diplomático francés…» |
| `barrere-informa` | dedo alzado | s06 10:08 (informa, no acusa: bando dudoso) |
| `pickett-escribe` | escribe | s07 11:30 «Según un diplomático de Estados Unidos…» |
| `pickett-afirma` | afirma una cifra | s07 11:30 «…una ganancia neta de al menos cincuenta por ciento» |

### Figuras en movimiento (12 fps, lienzo común por acción)

| Acción | Cuadros | Momento (A3 · frase) | Salto 1−IoU mediano |
|---|---|---|---|
| `recua-plata-pina` | 01–12, bucle; desfasar para tres mulas | s06 9:45 «Habló con el arriero que había traído plata piña desde Arequipa» | 0,176 |
| `arriero-camina` | 01–08, bucle | s06 9:45 | 0,160 |
| `caballero-compra-bono` | 01–03 paga, 04–06 recibe el bono; una vez | s04 6:14 «Quien lo compraba le prestaba al Perú…» (el `£100` lo escribe Remotion) | 0,209 |
| `corredor-desplome` | 01–06, una vez | s05 7:56 «…se desplomó la bolsa de Londres…» | 0,237 |
| `oficial-reclama` | 01–06, bucle; dos o tres desfasados | s02 3:34 «…oficiales que pedían recompensa…»; s05 7:49 | 0,272 |
| `vecino-protesta-1822` | 01–06, bucle; en espejo y desfasados | s02 2:54 «Algunos peruanos indignados protestaron» (el folleto de 1822; Q, p. 131, n. 5) | 0,240 |

## Créditos

- Saldo antes (`balance`, al empezar): **2936,18**, plan Ultra. Saldo después (`balance`, al terminar): **2879,68**.
  Diferencia: **56,5 créditos**.
- Por tarifa: 10 hojas a 4k × 3,25 = 32,5 (La Fuente, Bolívar, Londres, guano y comisionados, y los seis ciclos) + 12 hojas a 2k × 2
  = 24 (Paroissien, Vidal, San Martín, Monteagudo, Quirós, Castilla, Gamarra, Tudor, Clay, Echenique, Cochrane, testigos) =
  **56,5 créditos en 22 generaciones**. Coincide con el saldo. Sin regeneraciones. Tope: 80.
- Subir las dos referencias (Echenique, Ricketts): sin costo.

## Conteo por personaje

| Personaje o figura | Piezas v7 |
|---|---|
| La Fuente | 8 |
| Bolívar | 8 |
| Paroissien, Vidal, San Martín, Monteagudo, Quirós, Castilla, Gamarra, Tudor, Clay, Echenique | 4 cada uno (40) |
| Cochrane (silueta) | 4 |
| Kinder (silueta) | 4 |
| Fonseca (silueta) | 4 |
| Barreda (silueta) | 4 |
| Robertson, Witt, Ricketts, Barrère, Pickett (silueta) | 2 cada uno (10) |
| Recua (mula con plata piña) | 12 |
| Arriero | 8 |
| Caballero de la City · corredor · oficial · vecino de 1822 | 6 cada uno (24) |
| **Total** | **126 archivos** (56 bustos, 26 medallones, 44 cuadros de figura) de 22 hojas |

De los 56 bustos, 8 son reserva (La Fuente 08, Castilla 04, Gamarra 03–04, Echenique 03–04) y 1 medallón (Kinder `encoge`).

## Lo flojo (avisos)

- **Bandas en dos colores.** Vidal y Gamarra llevan la banda roja y blanca de su retrato; la cinta de Monteagudo es a rayas rojas y
  blancas. No es una bandera, pero se lee cerca de los colores nacionales: mirar en pantalla y, si molesta, bajar la saturación de
  la banda por programa.
- **Bolívar sostiene el reloj con la mano derecha** (el prompt pedía la izquierda). No cambia el gesto.
- **Monteagudo 04 `se-va`** se lee más como una mirada de lado que como irse: los hombros giran poco.
- **Echenique** sale con la cara del medallón de 1851 (un hombre maduro); en 1821–1826 era un oficial joven. El prompt ya no
  pedía la edad (se sacó para no deformar la identidad). Si se monta en s02 3:55, conviene rotular el año o usar solo el 01.
- **Escala entre cuadros de un busto 2 × 2:** el alto del busto varía hasta ~5 % dentro de una hoja (p. ej. Castilla 917–965 px,
  Echenique 925–955): el corte del óvalo inferior no sale igual en cada celda. Registrados al borde inferior, la cabeza puede
  saltar unos píxeles al alternar. Lo mismo pasó en el Ep. 1.
- **Saltos 1−IoU altos** en Paroissien (≈0,26), San Martín 03→04 (0,33) y Echenique 01→02 (0,31): es la amplitud del brazo, no el
  registro. Para alternar, mejor un fundido corto que un corte seco.
- **Corredor `desplome`:** en 05–06 la cabeza baja y el cuerpo se corre un poco de lado en la cebolla (la figura se encoge); los pies
  quedan quietos. Se ve natural en el GIF; se reproduce una vez.
- **Oficial y vecino, cuadro 03:** el modelo dibujó líneas de movimiento junto al papel que se agita. Se pegaron al cuadro; si
  sobran, se borran por programa (son piezas sueltas chicas).
- **Robertson** lleva sombrero de ala curva, como su silueta de referencia. **Cochrane** lleva bicornio de lado y charretera, sin
  anclas ni enseñas.
- **Ropa sin cotejo de detalle** con láminas de época (oficial de 1822 con correaje blanco cruzado, vecino de 1822 con sombrero
  de ala ancha, caballero y corredor de la City, arriero con poncho a rayas), como el resto de `recursos_v5.md`.

## Lo que decide Gerson

1. **Si el lote B se monta.** Sus gestos son de acciones narradas, pero el guion v5 decía «nada» para San Martín, Monteagudo,
   Castilla y Gamarra, y «la del retrato» para Bolívar en la ESC 3.
2. **Las reservas:** La Fuente 08 (sobresalto en la destitución), Castilla 04, Gamarra 03–04, Echenique 03–04, Kinder `encoge`.
3. **Witt:** en el A3 es ficha sin foto; sus dos medallones sirven solo si le da silueta.
4. **Echenique joven o maduro** (ver «Lo flojo»).
5. **Las bandas rojiblancas** de Vidal, Gamarra y Monteagudo: dejarlas, apagarlas o quitarlas.
6. **Qué cuadros se montan en cada momento** (la tabla de arriba es una propuesta) y si las transiciones de La Fuente y Bolívar
   van completas (8 cuadros) o solo los extremos.
7. **Licencia comercial de Higgsfield** antes de publicar: sigue `[VERIFICAR antes de publicar]`.

## Anexo · Generaciones: hoja, job, referencias y costo

Todas: `gpt_image_2_6`, `quality: high`, fondo transparente, 3 de diciembre de 2026. Los prompts son los del plan (copiado abajo
en lo esencial) con los cambios anotados.

| Hoja | Job | Tamaño | Cr | Referencias (`image_references`) |
|---|---|---|---|---|
| `ep2-la-fuente-hoja.png` | `18866f90-d16f-4b87-914c-76aee0a17888` | 3840 × 2160 | 3,25 | `cb0d24d0-7de7-4b2f-96cb-76377e75ffcf`, `4d394eab-7715-4d03-bf7b-b43a69770bf1`, `4d6958e4-7a53-44d3-978e-4a038b17eef0`, formato `ce29cef2-1b90-4c1e-85cb-2fc0eb3f40ca` |
| `ep2-bolivar-hoja.png` | `ce91da01-05d1-4870-aa3d-14c0ff411618` | 3840 × 2160 | 3,25 | `7a922737-ac60-42fc-8840-180b0513cfed`, `b17a603a-a595-470e-801d-0b59aa72384b`, formato `ce29cef2…` |
| `ep2-paroissien-hoja.png` | `9d67c620-f635-42c4-946d-47ddccfddbfd` | 2048² | 2 | `1577eb03-f08e-40e9-a752-53e0c7ce9f80`, `d284b4c3-eee2-4f1b-a91d-1b107bf6bd92`, formato `d11facb6-5ab6-43d7-9c78-4ede1dff9c24` |
| `ep2-vidal-hoja.png` | `54df33e7-6b23-494e-b175-fb8a430b0650` | 2048² | 2 | `2e408d68-7dba-4483-85fa-6d92488f41db`, `2f3bb7c5-5d16-43a7-8313-536aa68c031f`, formato `d11facb6…` |
| `ep2-san-martin-hoja.png` | `76e7d207-0a67-4679-8202-6bcea9fd4ea9` | 2048² | 2 | `e820f5e2-5c4d-466f-8fa3-29ff59682284`, formato `d11facb6…` |
| `ep2-monteagudo-hoja.png` | `9d86f754-2dbe-457f-8b47-2bcea150c615` | 2048² | 2 | `ef13993e-8ae8-4e75-9f03-c0222737fdec`, formato `d11facb6…` |
| `ep2-quiros-hoja.png` | `833bc68d-49d6-40ed-bbc9-461923615b6c` | 2048² | 2 | `0eeb7d30-c0dd-401d-b32c-8747bf2b31ea`, formato `d11facb6…` |
| `ep2-castilla-hoja.png` | `0b59fbea-a49e-42a2-8168-28b4b545eb9e` | 2048² | 2 | `0beb7ebf-63c0-4a50-8902-057a2609f1d0`, formato `d11facb6…` |
| `ep2-gamarra-hoja.png` | `334bdf41-da9a-482f-a9cc-2a2e79dc7e0f` | 2048² | 2 | `166c30cc-239d-4d6c-b99f-e37b145a05c1`, formato `d11facb6…` |
| `ep2-tudor-hoja.png` | `ac576aa2-6a03-438b-a6ee-fff54ae78b8a` | 2048² | 2 | `9e6bd3c7-5820-4dac-ad01-275872f221c3`, formato `d11facb6…` |
| `ep2-clay-hoja.png` | `e2a32b1c-46fb-47fa-b8d8-e69d1848ab8d` | 2048² | 2 | `9f41a0f5-7e83-4789-86dc-e0811e904a7b`, formato `d11facb6…` |
| `ep2-echenique-hoja.png` | `acd883a6-7a24-4f2b-87ef-3d2973c28e76` | 2048² | 2 | media subido `6000b57f-a601-4aa5-8858-e9dfb5799a82` (`medallon-echenique.png`), formato `d11facb6…` |
| `sil-ep2-cochrane-hoja.png` | `c7a398c1-b0c8-4857-950b-247eadade8b8` | 2048² | 2 | `8a0be584-c74f-43e9-9c11-2d7e4337e3ee`, estilo `78f81a29-f723-4716-9e23-f36147f1a7ac` |
| `sil-ep2-londres-hoja.png` | `05e97d9c-9f0b-4afe-9dd3-9516231a61a7` | 3840 × 2160 | 3,25 | `6ab184b3-31d6-40ff-8e03-ac550459f6c9` (Kinder), `888bd600-82c7-4d57-8361-2cd64513004b` (Robertson), `6832ad80-8429-4740-a826-e69625e4a9fd` (Witt), estilo `78f81a29…` |
| `sil-ep2-guano-comisionados-hoja.png` | `9e76a8ce-1ca3-4d52-80b5-65482e962f37` | 3840 × 2160 | 3,25 | `888bd600…` (Fonseca), `b72c51ae-6cfb-4a13-a217-4c9e5849f296` (Barreda), estilo `78f81a29…` |
| `sil-ep2-testigos-hoja.png` | `7cc60a5b-fa1e-4939-87d1-e7e7c9814057` | 2688 × 1520 | 2 | media subido `f60ff51f-b332-4a1f-bf13-ccb62f9660b1` (Ricketts), `b72c51ae…` (Barrère), `888bd600…` (Pickett), estilo `78f81a29…` |
| `ep2-recua-plata-pina-hoja.png` | `565be150-0b43-4fd7-8fbe-76dd2e54f492` | 3840 × 2160 | 3,25 | `19fad81b-c68c-4dde-8bf3-dfc952a25e6f`, `bf32056c-772a-454a-b8fd-f64fcd24b5af` (método, mula del Ep. 1) |
| `ep2-arriero-camina-hoja.png` | `dc540e53-04e3-4011-892d-eda515954904` | 3840 × 2160 | 3,25 | `19fad81b…` |
| `ep2-caballero-compra-bono-hoja.png` | `35b202df-a2a2-4d0f-9fb8-5c66cc6b8ce3` | 3840 × 2160 | 3,25 | `aa8fb0e1-82e5-4d3c-97ed-4c3f1aa4d5b6` |
| `ep2-corredor-desplome-hoja.png` | `dc9600a7-65b5-4d60-a65d-98b9088452ff` | 3840 × 2160 | 3,25 | `aa8fb0e1…` |
| `ep2-oficial-reclama-hoja.png` | `0f6000f3-7b90-4a61-b014-b24d74b49c2a` | 3840 × 2160 | 3,25 | `aa8fb0e1…`, `0333ca8c-c8fc-406d-9b2d-10da6444d6cd` (ciclo de 6 del Ep. 1) |
| `ep2-vecino-protesta-1822-hoja.png` | `703792ee-9a5b-477e-b625-0d75af80f278` | 3840 × 2160 | 3,25 | `0333ca8c…`, `aa8fb0e1…` |

**Prompts.** Bustos: «Animation sheet: the SAME man as in the first reference image drawn N times in a … grid on a fully
transparent background, with wide transparent gaps between the cells, nothing touching. In every cell the same bust cut-out …
at the SAME size and SAME scale, in the SAME position in its cell … Only the face, the head tilt and the hands change, in this
order: 1) … Hand-coloured early-19th-century copperplate engraving style exactly like the reference images … No medallion ring,
no frame, no background, no ground, no shadow, no flags … Hands, when visible, have five fingers. No text, no letters, no
numbers», con los gestos de la tabla de arriba y, al final de las referencias, «(the Nth reference shows the sheet layout only,
not the man)». Medallones: «Sheet of N round silhouette medallions … a flat solid dark sepia-brown silhouette bust with NO facial
features at all … The emotion is shown ONLY through the outline … No flags … No text, no letters, no numbers, no faces drawn inside
the silhouettes». Ciclos: «Animation sheet: ONE single … seen FROM BEHIND … Full body, same size, same scale and same feet position
in every cell, so the cells can be alternated as animation frames at 12 frames per second … His face is never visible … No text, no
letters, no numbers». Cambios respecto al plan: Gamarra «no medals» (sin la nota de recorte aparte); Echenique sin «at the age of a
young officer of the 1820s»; Cochrane 2 «arms folded tightly across his chest, head raised» y «no anchors»; arriero «No mules»;
caballero «trousers, boots» (sin «breeches»). Los prompts completos quedan en el historial de Higgsfield de cada job.

## R2

`npm run recursos:subir` subió **148 archivos** (126 piezas + 22 hojas originales) al primer intento, sin 503. `npm run recursos:estado`:
«Manifiesto: 1607 · R2: 1607 · disco: 154 · **Sin subir: 0**» (los «sin bajar» son los archivos de otros episodios que no están en
este disco). El manifiesto (`recursos/manifiesto.json`) quedó actualizado y sin commitear.
