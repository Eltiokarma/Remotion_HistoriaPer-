# Revisión A7 · motor, tanda 2: personajes que actúan, luz de foco y ciclos (3 de diciembre de 2026)

Construye lo que `DIRECCION_EXPEDIENTE.md` §23 marcaba *por construir* (puntos 3, 4 y 7) y cierra dos abiertos de la tanda 1
(`revision_A7_motor_2026-12-03.md` §6). La norma corta quedó en `DIRECCION_EXPEDIENTE.md` §25. No se renderizó ningún MP4:
solo cuadros sueltos con `renderStill` (a media escala, 960 × 540, para las hojas).

**Decisión de Gerson sobre las familias por nivel (decisión 9 de la auditoría):** descartada por Gerson el 3 dic: las cifras
en letra de máquina pierden peso. La bandera `--familias` y `FAMILIAS_POR_NIVEL` se quitaron del motor (§24.7).

## 1. Qué quedó construido

| Pedido | Estado | Dónde |
|---|---|---|
| A · Luz de foco desde datos (`S.foco`, o la propia ancla de la pieza) | hecho | `riel_motor.py` (`foco`, `_luz`), `riel_compone.LUZ`, `Riel/Escena.tsx` (`LUZ`, `filtroSombra`, halo en el corcho) |
| A · Un foco a la vez; entra y sale con peso (0,7 s pesado; 0,9 s solemne) | hecho | `_luz` corta cada tramo donde empieza el siguiente |
| A · Sin chocar con la entrada a una ventana ni con el cambio de foco entre capas | hecho: el motor corta el tramo y la escena lo apaga con la escala de la cámara | `_luz`, `kVentana` en `Riel/Escena.tsx` |
| A · Texto en sombra ≥ 4,5:1; el sello en foco no se atenúa | hecho; la más justa, la cabecera DENUNCIÓ, 5,11:1 | `riel_compone.contraste_pieza(sombra=True)`, `riel_comprueba.py` |
| B · Expresiones ancladas a la frase (`S.expresion`), bustos y siluetas con postura | hecho | `riel_piezas.expresion`, `riel_motor.expresion`, `Foto.tsx` (`capas`), `Riel/Escena.tsx` (`carasEn`) |
| B · Corte con fundido corto (0,15 s), sin deformar | hecho | `Mesa/ciclo.ts` (`FUNDE_EXPRESION`) |
| B · Falla si la expresión no existe (dice cuáles hay) o si es ambigua | hecho | `riel_piezas.expresion` |
| B · Falla si una foto mostraría la imagen de otro personaje | hecho | `riel_motor._caras`, `riel_piezas.dueno` |
| B · Siluetas que cambian de postura dentro de una ventana | hecho | `Mesa/Escena.tsx` (`expresiones` de una capa imagen) |
| C · Ciclos con cadencia y semilla declaradas; bucle o una vez | hecho | `Mesa/ciclo.ts` (`esquemaCiclo`, `pasoCiclo`), `riel_piezas.figura`, `grupo` |
| C · Quietos mientras la cámara se mueve | hecho: el motor pone `pausas` (tomas del corcho + cámara de la ventana); una ventana con figuras empuja solo al entrar | `riel_motor._pausas_ciclos`, `ventana()` |
| C · No todos a la vez | hecho: cada semilla da otro cuadro de arranque y otro retraso; dos figuras con la misma semilla en una ventana son error | `_pausas_ciclos` |
| C · Grupo de figuras en el corcho | hecho: `figuras` de un recorte | `Riel/esquema.ts`, `Riel/Escena.tsx` |
| E · Letra chica ocre en ventana ≥ 4,5 con el 83 % | hecho: pasa sola a `#cbb488` (4,98:1 al 83 %); el `#c2a878` daba 4,42 (lo medido fue 4,46) | `riel_compone.VENTANA_PANTALLA`, `OCRE_CHICO`, `contraste_cartela` |
| E · La entrada de REPARTO que no se veía | hecho: un concepto o una cita que llega mientras la cámara entra espera a que termine de entrar (25,56 → 26,56 s), si queda tiempo para leerlo | `riel_motor._compone_ventanas` (`ENTRA_VENTANA`) |
| `S.cuenta` con «CASI N AÑOS» | hecho: se calcula si las fechas de `linea.json` traen mes; si no, `casi=True` como dato | `riel_motor.cuenta`, `_no_llega` |

## 2. Lo aplicado al Ep. 1 (`animatic_escenas.py`, línea a línea, sin reordenar)

**Expresiones** (25 cambios, todas con su frase):

| Escena | Pieza | Expresiones |
|---|---|---|
| s00 | ULLOA, VEGA | firme → señala («qué hizo»); aferra los papeles → se niega |
| s01 | JJ | neutral → secreto («un informe secreto») |
| s03 | CASTELL | trama («Se asoció») → contento («la cuarta parte») → ofendido («Lo denunciaron») → abatido («fue separado») |
| s03 | ESPINOSA, FISCAL; fiscal en V_MADRID | acusa; señala; cuenta → señala («un burdel») |
| s04 | corregidor en V_PUEBLO (antes, la silueta del virrey) | erguido → cobra → exige → se frota las manos |
| s04 | CACIQUE, CURA, APONTE, JUECES | papel oculto; escribe el libro; alarma; recibe la bolsa |
| s06 | ULLOA2 | decidido → acusado-golpe («lo acusaron») → cansado («dejó el Perú») |
| s06 | AGUIRRE, MESIA, HOLGADO | escribe; suelta → rompe el papel («cortó su proceso»); documento → acusa |
| s06 | AMAT | furioso-neutral → ceño («nuevas investigaciones») → mirada fría («Esa copia la mandó») |
| s08 | GUIRIOR, AMAT_R, MINERO | ansioso → alivio (con ABSUELTO); inquieto → desdén (fiadores) → ofendido (sin pena); testifica → advierte |
| s10 | PEZUELA, AMAT10, CASTELL10, LASERNA | neutral → ofendido → trato → humillado; satisfecho; contento; brazos cruzados |

Personas declaradas donde la base es una silueta genérica: `CURA` (cura), `JUECES` (juez), `HOLGADO` (holgado; antes
mostraba la silueta del juez, que ahora es de JUECES: el constructor lo marcaría si no la tapara su expresión).

**Luz de foco:** s03 SOCIOS → ESPINOSA → CASTELL (al caer SEPARADO DEL CARGO); s08 GUIRIOR → AMAT_R → FIADORES →
ACREEDORES → AMAT_R (al caer SIN PENA REGISTRADA). El tramo de CONTRABANDO no se hizo: quedaba más corto que 1,2 s antes de
entrar a Pisco.

**Ciclos:** la mula del reparto (12 cuadros a 12 c/s; camina cuando la cámara ya entró); dos mitayos que cargan y uno con
barreta en V_MINA (reemplazan a la lámina quieta que se deslizaba); el comprador de 1633 que paga por el cargo (una vez); los
cuatro criollos que demandan a Amat (s08, en el corcho, desfasados, mirando a Amat). `tupac-amaru-de-pie.png` ya estaba en
V_CUZCO y en TUPAC (s07); no se tocó s07.

## 3. Hojas de cuadros

- `historia/out/cuadros/a7-foco-corcho.jpg`: s03 y s08, antes y después, incluido un paso de luz y la entrada a una ventana.
  A media escala la sombra (0,86) se nota poco: es a propósito (el texto apagado no baja de 4,5:1), pero hay que juzgarla en
  movimiento.
- `historia/out/cuadros/a7-expresiones-en-escena.jpg`: Ulloa en cuatro frases (s00 firme y señala; s06 decidido y golpe),
  Amat (ceño, mirada fría, y tres cuadros de s08), Castelldosrius (trama, abatido y el fundido entre ellos), el corregidor
  dentro de la ventana (cobra, exige, se frota las manos) y Holgado (documento, acusa). Castelldosrius no está en cuatro
  frases: su «contento» y su «ofendido» caen con la pieza fuera de cuadro (ver §4·9).
- `historia/out/cuadros/a7-ciclos-en-escena.jpg`: tiras de los criollos, la mula, los mitayos y el comprador; y los criollos
  detenidos mientras la cámara se mueve.

## 4. Qué queda abierto

1. **s07 no se tocó**: otra sesión regraba su voz y sus anclas. Quedan por poner las expresiones de ARECHE (avanza con el
   informe → se va), INTEND (ordena → pesa monedas), ESCOBEDO (retirado; declarar `persona="escobedo"`) y el corregidor
   derrotado de V_CUZCO y V_ABOLIDO, y la mula terca (Gerson no decidió). Ver §6 para la cuenta 1776 → 1781.
2. **La cola de s06** (Alasta preso y desesperado; Amat «En venganza») no se tocó: la regraba otra conversación.
3. **Los bustos v7 no son el medallón**: son la misma persona en el mismo estilo, pero con fondo crema liso y otra mano. El
   cambio de medallón (V_LIMA, s03) a busto (corcho) se nota en Castelldosrius: hay que mirarlo en movimiento. Felipe IV y
   Felipe V dentro de las ventanas siguen en medallón.
4. **La utilería sobre el busto** (lentes «thug», gorra, puro de CASTELL; lentes y anillos de AMAT_R): está puesta en
   fracciones de la foto, y el busto tiene la cara a la misma altura; revisado solo en los cuadros de la hoja. En s08 los
   lentes tapan los ojos de Amat: sus gestos se leen por la boca y el ceño, no por la mirada.
5. **La entrada de CONTRABANDO** queda sin luz propia (tramo de menos de 1,2 s).
6. **El trabajador (s00, «doscientos») y el comerciante de Lima (s05)** no se montaron: la ventana de las cuentas de s00 no
   tiene sitio libre sin mover las barras, y el comerciante de s05 es una ficha del corcho junto al contrabando.
7. **«EL MEDIO PREFERIDO» · Q, P. 92** (s05, V_PLAYA) se lee como cita y también espera a la cámara (1 s): es una fuente.
8. Las pausas solo cuentan las tomas y la cámara de la ventana; la deriva lenta (§19) queda fuera por ser la excepción
   declarada.
9. **Castelldosrius «contento» y «ofendido»** (s03) están en los datos y anclados a su frase, pero en esos momentos la cámara
   mira otra parte del corcho (o la gorra y los lentes tapan la cara): o se mueve la pieza al cuadro, o se quitan esas dos.
   Lo decide Gerson.

## 5. Lo que le tocará al Ep. 2 (`002-saqueo-patriota`, no se regeneró; su `escenas.json` valida)

- Declarar `persona=` en las fotos cuya base sea una silueta genérica y que compartan imagen con otra persona: el constructor
  ahora falla con «mostraría la imagen de …».
- Si quiere caras que cambian, pedir bustos o siluetas v7 de sus personajes (San Martín, Monteagudo, Riva-Agüero…): hoy no
  hay ninguno en `expresiones/v7/` y `S.expresion` falla.
- Poner `S.foco` en los tramos que explican a varios actores, y revisar que sus ventanas con texto chico en ocre pasen al
  ocre de letra chica (es automático: verlo en los arreglos).
- Una ventana con figuras pierde el empuje largo (queda quieta tras 1,6 s): revisar los planos donde se contaba con él.
- Lo pendiente de la tanda 1 (quitar `tono` de los sellos, dar `clase` a MINISTRO DE HACIENDA y RARA VEZ) sigue igual.

## 6. Preparado para s07 (sin aplicar)

**Actualización al cierre.** Los hitos ya llegaron (commit c7ebc48). Su `fecha` es «1776» (solo el año) y «1781-05», así que la
cuenta lleva `casi=True` y el ancla es «La ejecución fue en mayo». Se probó en tres cuadros (56, 60 y 62 s) y se deshizo, por
tres razones:

- el motor ya pone sobre el riel la fuente [EXT] del hito («Laviana Cuetos…») y se monta sobre el chip «1776 · CASI 5 AÑOS»;
- la tira en `YP + 300` cae sobre la foto de V_CUZCO, lejos de Túpac, cuando la cámara ya se fue de su foto;
- la cuenta entra en 59,4 s, después de la frase.

Antes de aplicarlo hay que decidir tres cosas: si la tira repite la fuente del riel (o la reemplaza); ponerla bajo TUPAC
(`1780, -130, YP + 330`), con un `S.plano` que la sostenga; y separar la fuente del riel del chip de la cuenta.

Cuando estén en `linea.json` (con `fecha` «1776-07» y «1781-05», como propone `fuentes_amat_tupac_2026-12-03.md`), van dos
líneas en s07, cada una debajo de la que pone su hito:

```python
S.hito("h-amat-deja-1776", "Amat dejó el cargo en mil setecientos setenta y seis")
S.hito("h-ejecucion-1781", "Era mayo de mil setecientos ochenta y uno")
S.cuenta("h-amat-deja-1776", "h-ejecucion-1781", ancla="Era mayo de mil setecientos ochenta y uno")
S.pz("FUENTE_1781", "tira", 1781, 0, YP + 300, 620, "en la plaza del Cuzco", texto="FECHA: REAL ACADEMIA DE LA HISTORIA · CH. WALKER (2014) · NO ESTÁ EN QUIROZ", tam=26)
```

- El motor escribe «CASI 5 AÑOS» solo: de 1776-07 a 1781-05 no se cumplen cinco años. En el riel de cuadro la pestaña dice
  «1776 · CASI 5 AÑOS». El rótulo solo mide tiempo entre dos marcas; no lleva flecha ni verbo, así que no sugiere que Amat
  tuviera que ver con la ejecución. Si alguna fecha quedara solo con el año, se escribe `casi=True` en la llamada.
- La tira de fuente va al nivel 3 (26 px); su `dx`/`y` los corrige el motor si choca.

## 7. Verificación

- Constructor del Ep. 1: sin errores (regenerado al final). `npm run typecheck`, `npm run reglas`: pasan.
  `npx tsx scripts/validar.ts 005-la-plata-y-el-mercurio` y `002-saqueo-patriota`: sin errores.
- Prueba de las reglas de fallo: una expresión que no existe («amat», «sonrie») y una ambigua («amat», «neutral») detienen el
  constructor con la lista de gestos. Sin la expresión de HOLGADO, el constructor falla: «la foto HOLGADO es de «holgado» y
  mostraría la imagen de «juez» (medallon-silueta-juez.png)».

## Tanda 3 (3 de diciembre de 2026)

Encargo del coordinador. Sin commits ni render de video; solo `renderStill`. No se tocaron el audio ni `musica_*`.
Hojas: `historia/out/cuadros/a7-s07-cuenta-fuente.jpg` y `historia/out/cuadros/a7-foco-corcho-v2.jpg`.

### 1. s07: la cuenta y la fuente

La cuenta y la fuente se aplicaron en s07, y §6 queda sustituido.

**Hitos.** `S.hito("h-amat-deja-1776")` va al empezar la escena, con el rótulo «AMAT DEJA EL CARGO». `S.hito("h-ejecucion-1781")`
lleva el rótulo «EJECUTAN A TÚPAC AMARU II».

**La cuenta.** `S.cuenta("h-amat-deja-1776", "h-ejecucion-1781", ancla="La ejecución fue en mayo", casi=True)`.
- Lleva `casi=True` porque `linea.json` trae solo «1776» (el mes está en la fuente; la distancia es [INF]).
- La frase empieza en 56,0 s de la escena. La voz dice «ochenta y uno» y el cursor llega a 1781 en 57,4–57,8 s. La pestaña
  «1776 · CASI 5 AÑOS» entra en 57,77 s, con la fecha que la cierra: dentro de la frase y no después.
- Antes entraba en 59,4 s, porque el plano tomaba el año de TUPAC (1780) y el cursor no llegaba a 1781. Ahora el plano lleva
  `ano=1781`.
- Sale en 62,96 s, cuando la voz dice 1784.
- Nada la pisa: se miró a escala completa en 57,9 y 60,0 s.

**La fuente, una sola vez.** El riel ya no la escribe. El dato nuevo `fuente_en` (§25.6) la manda a la tira FUENTE_1781.
- La tira va a la derecha de la foto de Túpac, a su altura.
- Entra con «mayo de mil setecientos ochenta y uno» (57,26 s). El plano de la cámara («TUPAC», «FUENTE_1781», ×1,1) la sostiene
  desde 56,5 hasta 65,5 s: más del doble de los 4,4 s que piden sus 75 caracteres a 17 por segundo.
- Se descuelga dentro de V_ABOLIDO (64,94 s), y por eso no le quita sitio a s08: las piezas de s08 quedan donde estaban.
- La tira no nombra a Amat. La pestaña solo pone dos fechas y una distancia, sin flecha ni verbo.

### 2. Expresiones de s07

Siguen `recursos_v7.md`.
- **ARECHE:** «avanza-informe» desde que se clava.
- **El corregidor:** en V_CUZCO pasa a la silueta v7 «erguido» (antes era el juez con vara). En V_ABOLIDO está «erguido» y queda
  «derrotado» cuando lo tacha la X.
- **El intendente:** en V_ABOLIDO «pesa-monedas» y pasa a «manda» con «la misma autoridad despótica». La foto INTEND del corcho
  queda en «manda».
- **ESCOBEDO:** `persona="escobedo"`, «retirado».
- **No van:**
  - el «se va» de Areche: cuando la voz lo dice, la cámara está en V_ABOLIDO y él queda 1300 px fuera de cuadro. Un plano que lo
    alcance abre a 0,6 y corta a Escobedo; mismo criterio que en s03;
  - la mula «terca», que Gerson no ha decidido.

### 3. Castelldosrius en s03

Se quitaron el «contento» y el «ofendido». La pieza no se movió. Quedan «trama» y «abatido».

### 4. Luz de foco más visible

Los números están en §25.6.

| Brillo y realce | Tanda 2 | Tanda 3 |
|---|---|---|
| Sombra de imagen (foto, imagen, recorte) | 0,86 | 0,70 |
| Sombra de letra (tira, ficha, ventana) | 0,86 | 0,80 |
| Corcho | 0,88 | 0,72 |
| Pieza en foco | — | brillo 1,08 · saturación 1,12 · halo de 26 px |

La mancha de luz del corcho es más grande y va fuera de la sombra.

**Medida.** La razón es la luminancia relativa media del foco sobre la del resto, en `renderStill` a escala completa. Las
máscaras salen de comparar el cuadro con luz y el mismo cuadro sin luz. El detalle está en `historia/out/a7/mide-foco-t3.json`
y el script en `historia/out/a7/mide_foco.py`.

| Cuadro | Sin luz | Tanda 2 | Tanda 3 |
|---|---|---|---|
| s03 ESPINOSA | 1,17 | 1,52 | 2,36 |
| s03 CASTELL | 0,70 | 0,78 | 1,12 |
| s08 GUIRIOR | 1,80 | 2,28 | 3,49 |
| s08 la luz pasa a Amat | 1,33 | 1,54 | 2,10 |
| s08 AMAT | 1,35 | 1,64 | 2,45 |
| s08 FIADORES | 1,57 | 1,89 | 2,66 |
| s08 los criollos | 0,53 | 0,69 | 1,01 |

En la tanda 3, el foco sube un 20 % sobre la imagen sin luz y el resto baja un 20–40 %. En «Se asoció» (s03, SOCIOS, 21,8 s)
la luz no está encendida en ese cuadro: no hay medida.

**La letra** (`contraste_pieza`; `riel_comprueba` revisa los tres estados):
- en sombra, la más justa es la cabecera DENUNCIÓ: 4,81:1;
- en sombra y atenuada: 4,64:1;
- en foco: 5,67:1;
- el pie de una foto en sombra: 7,68:1.

### 5. El trabajador (s00) y el comerciante (s05)

Los dos están en recursos v7 y tienen su frase; se montaron.
- **El trabajador** (`trabajador`, tramo «cobra», una vez, 6 c/s) va en V_CUENTAS, a la derecha de la barra de sus 200 pesos. Entra
  con «Un trabajador libre de la mina».
- **El comerciante de Lima** (`comerciante-lima`, una vez, 5 c/s) es un recorte junto a la ficha COMERCIANTES. Entra con «los
  comerciantes de Lima».
  - Se descuelga antes de que llegue la ficha de los pisos, para no correrla.
  - La toma de la cámara de «vuelve de la foto al corcho» (s05, 110 s) pasa de ×0,90 a ×1,06 para incluirlo. Hay que mirarla
    en movimiento.

### 6. Lo que queda abierto

- La pestaña de la cuenta dice «1776 · CASI 5 AÑOS» junto al cursor en 1781; no escribe «1776 → 1781». Así es el formato de la
  memoria del riel (§24.6). Si Gerson quiere la flecha, es un cambio del riel, no de s07.
- El hito 1776 se pone al empezar s07, cuando la cámara todavía no ha llegado a esa parte del riel: su etiqueta no se ve hasta
  que la cámara pasa por ahí.
- La luz más fuerte hay que verla en movimiento. Las entradas y salidas de 0,7 y 0,9 s no cambiaron.

### 7. Verificación

Está en el informe final (constructor, aplanadas, `recursos:subir`, typecheck, reglas, validar 005 y 002).

## Tanda 4 (3 de diciembre de 2026)

Pedido de Gerson por el coordinador: la mula terca, los lentes después de los gestos y por ángulo de la cara, los soles de hoy
y, a mitad de la tanda, las referencias chicas en la esquina. Reglas nuevas: DIRECCION_EXPEDIENTE.md §24.8, §25.7 y §26.
Solo `renderStill`; el Ep. 2 no se regeneró.

### 1. Referencias chicas en la esquina (§24.8)

- 47 referencias salieron del cuerpo de su pieza (cuenta del constructor). El constructor falla si una queda dentro de
  `titulo`, `texto`, `sub` o de un campo del acta.
- FUENTE_1781 pasó a «FECHA DE LA EJECUCIÓN» / «NO ESTÁ EN QUIROZ», con «REAL ACADEMIA DE LA HISTORIA · CH. WALKER (2014)» en la
  esquina. En el acta, FUENTE dejó de ser campo; el acta dura lo mismo (los sellos y la cola no se movieron).
- Las tarjetas de los hitos de la cinta también llevan su fuente chica (13 px, a la derecha): `Linea.tsx` es compartido, así que
  el Ep. 2 la verá igual cuando se renderice.
- Una referencia más ancha que el cuerpo ensancha la caja (`AnchoRef`); en el primer render se salía por la izquierda en
  FUENTE_1781 y PREMIO6_SOLES.
- **Piso de 13 px:** quedan 16 avisos, de 8,4 a 11,5 px con la cámara más cercana (fichas y tiras de 25-27 px vistas a ×0,65).
  Decide Gerson: aceptarlo o subir `REF.min` (con 20 px del mundo, por ejemplo, llegarían a 13 px).
- La nota larga de los soles (118 caracteres) no suma tiempo de lectura, por la misma regla. Está en pantalla desde 42,61 s
  hasta el final de V_CANETE; no se midió si alcanza para leerla entera.

Hoja: `out/cuadros/a7-referencias.jpg` (10 piezas, 1:1, antes y después; la 1 es la tira de la captura).

### 2. Lentes después de los gestos (§25.7)

| Foto | Último gesto | Sello | Lentes | Acta |
|---|---|---|---|---|
| Castelldosrius (s03) | abatido, 57,16 s | 57,26 s | 58,26 s (y la gorra y el puro) | 63,16 s |
| Amat (s08) | ofendido, 48,22 s | 48,57 s | 49,02 s | 50,58 s |
| Pezuela (s10) | humillado, 39,06 s | (desde 7,56 s) | 39,96 s | — |

- La regla encontró 6 errores en el orden anterior: los lentes caían antes de gestos posteriores, y la gorra y el puro de
  Castelldosrius también tapan la cara. Se arreglaron con `S.lentes(…, con=("gorra", "puro"))`.
- **Pezuela:** el gesto y los lentes caían fuera de cuadro (la cámara estaba en los tres virreyes, a y = 1464). Se agregó un
  plano en «lo depuso» a La Serna y Pezuela (38,35 s, ×0,77, motivo de la voz). Ahora el constructor mide si la cara está en
  cuadro: los lentes fuera de cuadro son error; un gesto, aviso.
- **Cinco gestos anteriores a esta tanda dan ese aviso** y no se tocaron: s00 ULLOA (66,18 s), s03 CASTELL «trama» (20,79 s),
  s04 CACIQUE y CURA (25,41 y 25,81 s), s06 ULLOA2 (78,16 s). Puede que alguno sea falso (la medida no sabe si la cámara está
  dentro de una ventana). Hay que mirarlos.

### 3. Lentes por ángulo (§25.7)

- Poses y anclas de ojos de 9 expresiones en `scripts/caras_v7.json` (tabla en `recursos_v7.md`, «Tanda 4»).
- Castelldosrius queda de frente; Amat (ofendido), de tres cuartos a la derecha (variante en espejo); Pezuela, de tres cuartos
  a la izquierda.
- Variante nueva: `lentes-oscuros-34.png` (Higgsfield `gpt_image_2_6`, job `a9b11675-…`, 0,75 créditos). En R2.

Hoja: `out/cuadros/a7-lentes-angulos.jpg`.

### 4. La mula terca

En V_ABOLIDO (s07), sobre la mula del reparto, cuando la voz dice que la venta forzada siguió. Arranca a 86,28 s, 8 cuadros a
8 c/s, una vez. La cámara siguiente se mueve a 88,74 s. Hoja: `out/cuadros/a7-mula-terca.jpg` (12 cuadros cada 4).

### 5. Soles de hoy (§26)

| Escena | Cifra | Línea | Entra | Respiro |
|---|---|---|---|---|
| ESC 2 | 250 000 PESOS | ≈ 25 MILLONES DE SOLES DE HOY* (nota larga) | 42,61 s | el de «Murió antes de llegar a Lima» (el de la cifra mide 0,44 s) |
| ESC 4 | TRIBUTO: ENTRE 4 Y 9 PESOS AL AÑO | ≈ DE UNA A DOS SEMANAS DE TRABAJO EN LA MINA* (sin soles) | — | 0,42 s, declarado (`respiro_min=0.4`) |
| ESC 6 | PREMIO 10 000 PESOS | ≈ 1 MILLÓN DE SOLES DE HOY* | 63,33 s | 63,18 → 69,68 s |
| ESC 8 | DEMANDAS: MÁS DE 750 000 PESOS | ≈ 75 MILLONES DE SOLES DE HOY* | 43,21 s | 43,06 → 43,70 s |

- **No se montaron:**
  - **ESC 0.** La llave `MÁS DE 150 VECES` entra a 53,88 s y la foto sale a 56,68 s. Ya le falta tiempo de lectura (2,5 s
    de 2,7) y con los soles y la nota serían tres rótulos nuevos. Por eso la nota larga pasó a la ESC 2.
  - **ESC 3.** «cien millones» tiene 0,36 s de respiro (51,62 → 51,98 s).
- **ESC 9:** nada, como se pidió.
- **Cifras que se podrían convertir (propuesta, sin montar):**
  - ESC 3, «tres millones» de mercancía: ≈ 300 millones, y la cuarta parte del virrey ≈ 75 millones. Tiene 3,8 s de respiro
    (38,04 → 41,84 s), pero ahí va el gato «thug life» y el estudio desaconseja una línea más en esa escena.
  - Las demás no cumplen:
    - s10, 300 000 pesos: es de 1818 y el sueldo de la p. 85 es de los años de Ulloa;
    - los fiadores de s08: son dos cifras seguidas y el respiro es de 0,4 s;
    - los dos millones de s09: el respiro es de 0,44 s y la escena ya los traduce en sueldos.

Hoja: `out/cuadros/a7-soles.jpg`.

### 6. Para el Ep. 2

Está en DIRECCION_EXPEDIENTE.md: §24.8 punto 7, §25.7 punto 5 y §26 punto 7. Su `escenas.json` no se regeneró y valida; la
tarjeta de hito con la fuente chica le llega por el componente compartido.

### 7. Verificación

- Constructor sin errores.
- Aplanadas regeneradas.
- `recursos:subir`: 17 archivos, entre ellos `lentes-oscuros-34.png` y las aplanadas; el manifiesto cambió.
- `typecheck` y `reglas` limpios.
- `validar` 005 y 002 sin errores.
- No se midieron los tiempos de la tanda (humano, agente, render): quedan en `null`.
