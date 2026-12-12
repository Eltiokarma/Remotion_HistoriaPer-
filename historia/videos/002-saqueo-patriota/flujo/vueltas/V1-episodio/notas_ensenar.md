# Notas de Enseñar · V1-episodio · tira (Ep. 2 «Saqueo patriota»)

<!-- Plantilla: historia/videos/largos/plantilla/notas_silla.md. Silla Enseñar, 2026-12-12. -->

- **Skill cargado:** `multimedia-learning`, con la herramienta Skill. Frase textual de §6, «Video o animación narrada»: «La voz
  habla de lo que está en pantalla en ese momento. No hace falta atar cada palabra a un cambio, pero sí que la evidencia visual
  esté disponible cuando se explica.» Apoyo: `historia/CLAUDE.md` §8 («Al final de cada sección, una imagen que junta lo dicho»).
- **Pieza revisada:** la de `pieza.md`, con commit base `85cd0d32`: `tira_v1.jpg`, las cinco tiras por acto, `cuadros/` (61),
  `bocetos/` (16 filas en `tablero_imagen.json`), `notas_imagen.md` y `tiempos_v1.json`. El texto es el de `guion-v8.md`. Para leer
  rótulos chicos usé los mismos 61 cuadros a 640 × 360 que dejó el Constructor en el scratchpad de la sesión (`crudos/`), que son el
  mismo instante que la tira. Para saber qué hay en pantalla **durante** la voz, y no solo en el cuadro, leí las `tomas` y las
  `piezas` de `escenas.json`.
- **Base de la cadena:** los 7 eslabones de `flujo/biblia.md` («Mapa de conceptos»), que vienen de mi `V0-episodio/biblia_ensenar.md`.
- **Cómo leer la columna de evidencia:**
  - *Observado en la tira:* lo vi en el cuadro o en el boceto de esa fila.
  - *Leído en el montaje:* está en `escenas.json` mientras habla la voz, pero el cuadro de la tira no lo agarra, porque se toma
    0,3 s antes del párrafo siguiente.
  - *Medido:* son segundos que salen de `escenas.json` o de `tiempos_v1.json`.
  - No oí voz ni vi movimiento.
- **Criterio para «en la imagen»:**
  - **Figura:** la relación se ve, por ejemplo con barras, flechas o piezas que acumulan.
  - **Rótulo:** solo hay una ficha de texto. Cuenta como imagen, pero la marco débil.
  - **Solo voz:** en la fila no hay ni figura ni rótulo. Esto es lo que bloquea (FLUJO §6).

## 1. Los 7 eslabones: dónde se ven

| # | Eslabón | Dónde se ve en la tira (fila → cuadro o boceto) | Nivel | Veredicto |
|---|---|---|---|---|
| 1 | La guerra hay que pagarla y la caja está vacía; los jefes toman lo que hay | **s01.p4**, cuadro: ficha «EL ERARIO · LA CAJA DEL ESTADO · YA EN RUINAS ANTES DE 1820», ficha «COMERCIANTES Y NOBLEZA DE LIMA · PRÉSTAMOS VOLUNTARIOS O FORZADOS» y la flecha de despojo. «Toman»: **s00.p3**, cuadro (hacienda con el sello CONFISCADA); **s02.p2**, boceto (Monteagudo y los tesoros de las iglesias); **s02.p7**, boceto (Cochrane y la plata en barras) | figura para «toman»; **rótulo** para la caja vacía | en la imagen |
| 2 | Lo tomado no sirve para pagar y se vuelve deuda de adentro | (a) Secuestro: **s02.p3**, cuadro con la ficha SECUESTRO = … y nada más. (b) **No se vende y no llena la caja: s02.p4, solo en la voz.** (c) **La cuenta TOMAR · NO VENDER · PREMIAR: s02.p5, solo en la voz.** (d) Premio: **s02.p6**, boceto (hacienda → Echenique, «EL PREMIO: UNA HACIENDA»). (e) Reclamo y billete: **s03.p3**, cuadro (billetes, BILLETE = …, MÁS BILLETES, SIN RESPALDO) y boceto (billetes con flecha a Londres, NADIE LE PRESTA ADENTRO). (f) Se vuelve deuda: **s03.p4**, cuadro (RECLAMO CONTRA EL ESTADO, la pila, LA GENTE COMÚN, «TAPAR EL SAQUEO CON MÁS DEUDA PÚBLICA · LA DEUDA DE ADENTRO CRECE») | figura en (d), (e) y (f); **solo voz en (b) y (c)** | **BLOQUEA en s02.p4–p5** (nota E1) |
| 3 | Sin crédito adentro se pide afuera: el bono entrega 75 y cobra 100 | **s03.p3**, boceto (flecha de los billetes a «1822 · LONDRES»); **s04.p1**, cuadro (Kinder con la flecha del contrato); **s04.p2**, cuadro (el bono de £100, BONO = PAPEL DE DEUDA); **s04.p3**, boceto (barras SE DEBEN 100 · LLEGAN 75, «AL 6 % SOBRE LOS 100», el abogado, USURA = INTERÉS EXCESIVO) | figura | en la imagen (el mejor tramo del episodio) |
| 4 | Llega la mitad y en 1826 el Perú deja de pagar | **s00.p4** y **s05.p1**, cuadro («1822 + 1825: LLEGA LA MITAD», «IMPAGO · 1826»); **s05.p3**, cuadro (la City y «30 LIBRAS POR CADA 100 QUE PROMETÍAN»); **s05.p5**, boceto («≈ £1 800 000», bolsa cerrada 1826–1849, IMPAGO). La mitad como cantidad (`V_MITAD`, las monedas que se reparten) está *leída en el montaje* durante s05.p2: la cámara está dentro de 22,4 a 33,9 s, y el cuadro de 38,5 s ya no la muestra | **rótulo** en la tira; figura solo en el montaje | en la imagen (débil: nota E7) |
| 5 | Solo había guano, y el primer contrato fue a un socio de Kinder (y la plata salía por mar sin impuesto) | **s06.p1**, cuadro (barcos, 27 MILLONES); **s06.p2**, cuadro (la cadena del contrabando con flechas); **s06.p5**, boceto (Londres impago, el mar y el prefecto en tres franjas); **s07.p1**, cuadro (islas, GUANO = …); **s07.p2**, boceto (la cuadrícula de 1/100 de la deuda y Quirós, «ANTIGUO SOCIO DE KINDER»); **s07.p5**, cuadro (acta de Quirós, «SOCIO DE KINDER · 1822-1825») | figura; el lazo con Kinder, **rótulo** | en la imagen (aviso E9) |
| 6 | El que vende el guano también presta | **s08.p1**, cuadro (ESTADO (DUEÑO) → CONSIGNATARIO, la flecha roja de vuelta y «ADELANTO = PRÉSTAMO SOBRE GUANO AÚN NO VENDIDO»); **s08.p4**, cuadro (la miniatura de la consignación, «VENDE Y LLEVA LAS CUENTAS / Y ADEMÁS LE PRESTA», POCOS INCENTIVOS); **s08.p5**, cuadro (la cuenta de Clay: 75 + 5 = 80). «Un gobierno que les debía plata tenía pocos motivos para cambiarlos» (s08.p4) queda en la voz | figura | en la imagen (aviso E10 para la sub-relación) |
| 7 | En 1849 se arregla Londres y la deuda casi se duplica; adentro quedan papeles sin valor | Afuera: **s09.p2**, boceto (barras CONTRATADO ≈ £1 800 000 → RECONOCIDO ≈ £3 600 000, «CASI EL DOBLE DE LO CONTRATADO»); **s09.p3**, cuadro (EL CANJE · LONDRES, 1849). Adentro: las dos pilas de s09.p8 (ARREGLADO · 1849 frente a NO RECONOCIDA, los billetes) están *leídas en el montaje* entre 172 y 188 s. El cuadro de s09.p8 (198,9 s) es el riel entero, donde no se distingue ninguna pila. En la tira, adentro solo asoma en **s09.p9** («¿QUIÉN TENÍA ESOS PAPELES…?») | figura afuera; adentro, solo en el montaje | en la imagen afuera; adentro débil (nota E6) |

**En resumen:** hay seis eslabones en la imagen y uno, el 2, tiene un tramo **solo en la voz** (s02.p4–p5). Ese tramo es la mitad
del mecanismo de «lo tomado».

## 2. Conceptos: dónde se presentan en la imagen y dónde se usan

| Concepto | Lo presenta la voz | Primera imagen (fila → qué) | Se usa en | ¿En orden en la imagen? |
|---|---|---|---|---|
| **deuda de adentro / de afuera** | s01.p5 | s00.p1 «LONDRES · EL PRÉSTAMO» y s00.p3 «LIMA · LO DE ADENTRO» (todavía como lugares). Como **deudas**, en el montaje: las tiras de carril «AFUERA · LONDRES / LA DEUDA CON ACREEDORES EXTRANJEROS» y «ADENTRO · EL PERÚ / LA DEUDA CON LA PROPIA GENTE DEL PAÍS» entran a 62,1 y 65,9 s de s01, y la cámara se va a 69,15 s. **En la tira, s01.p5 sale «BOCETO PENDIENTE»** y el cuadro del motor es un viaje sin carriles. En la tira, la primera imagen de «la deuda de adentro» como deuda es **s03.p4** («LA DEUDA DE ADENTRO CRECE») | s01.p6–p7 (14 y 7 millones; las fichas no dicen ADENTRO), s01.p8 (también pendiente), s03.p3, s03.p4, s06.p5, s09.p8 | **No**: en la tira se usa desde s01.p6 y se ve recién en s03.p4 → **bloquea s01.p5** (nota E2) |
| **reclamo** | s01.p7 («reclamos contra el Estado») | s01.p7, cuadro: «+ UNOS 7 MILLONES DE PESOS · OTROS RECLAMOS SIN PAGAR» | s03.p3 (en el montaje, tira RECLAMO CONTRA EL ESTADO a 51,9 s, atenuada en el cuadro), s03.p4 (cuadro), s09.p8 (montaje) | **Sí** (aviso E11: «contra el Estado» recién se escribe en s03) |
| **bono** | s04.p2 | s04.p2, cuadro: el bono de £100 con «BONO = PAPEL DE DEUDA» | s05.p3 («EL PRECIO DEL BONO PERUANO», 30 de 100), s09.p2–p3 (bonos viejos y nuevos) | **Sí** |
| **consignatario** | s08.p1 | s08.p1, cuadro: ESTADO (DUEÑO) → CONSIGNATARIO; «COBRA COMISIÓN Y LE CARGA LOS GASTOS AL ESTADO» | s08.p3 (GIBBS · CONSIGNATARIO MÁS IMPORTANTE), s08.p4, s09.p3 (la barra GIBBS, CONSIGNATARIO · 1842-1861 del riel) | **Sí** |
| **adelanto** | s08.p1 | s08.p1, cuadro: «ADELANTO = PRÉSTAMO SOBRE GUANO AÚN NO VENDIDO», con la flecha roja | s08.p2 (las barras 12 contra 6, en el montaje; el cuadro no las muestra), s08.p6 | **Sí** |
| **canje** | s09.p2 | En el montaje, s09.p2 (`V_CANJE`: bonos viejos → flecha → bonos nuevos). **El boceto de s09.p2, que reemplaza al cuadro, pierde el canje**: dos bonos a la derecha, sin flecha y sin la palabra. En la tira, la palabra aparece primero en **s09.p3** («EL CANJE · LONDRES, 1849»; «CASA MURRIETA… HACE EL CANJE») | s09.p3 | **No en la tira** (aviso E8; se arregla juntando boceto y montaje) |
| **comisión** | s05.p1 (sin definir) | s05.p1, cuadro: flecha de dinero a Robertson con «COMISIÓN: 2 %» | s05.p2 (costo del préstamo, en el montaje), s05.p4 («SE ENRIQUECEN CON COMISIONES»), s08.p1 (la del consignatario), s09.p3 («COMISIÓN EN BONOS NUEVOS», «“PREMIO” NO REVELADO») | Sí en el orden; **no la separa** (§3, nota E5) |
| **vales** | **nunca**: s09.p8 lo usa («trece mil ochocientos pesos en vales») sin presentarlo | Ninguna en s09.p8. El rótulo «ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES» entra a 201,4 s, ya en s09.p9, y no dice qué es un vale | s09.p8 | **No: concepto sin presentar → bloquea** (nota E3) |

Otros que reviso porque sostienen la cadena:

- **secuestro:** está en orden. La voz y la ficha llegan juntas en s02.p3.
- **realistas:** la voz lo define en s02.p3, pero la ficha «REALISTAS = FIELES A ESPAÑA» queda dentro de `V_VALLE`, fuera de cámara (nota E1).
- **interés:** sale primero en la imagen como «AL 6 % SOBRE LOS 100» (s04.p3, boceto).
- **usura:** está en orden (s04.p3).
- **billete:** el motor lo define en s03.p3 («BILLETE = PAPEL QUE PROMETE PAGAR DESPUÉS»). **El boceto de s03.p3 pierde esa definición y la del reclamo**, que vuelven en s03.p4 (aviso E11).
- **deuda reconocida:** la imagen la muestra en s09.p2 (RECONOCIDO · 1849) y la contrasta en s09.p8 (NO RECONOCIDA), pero no la define. Sigue H29 de la V0 (aviso).

## 3. Los términos de dos sentidos: ¿la imagen los separa?

Dirección los bajó a aviso para V1 (biblia, «Términos con dos sentidos (aviso para V1)»). Por eso marco como bloqueo solo uno, el
que la tira deja sin imagen en su propia fila.

| Término | Los dos sentidos | ¿La imagen los separa? |
|---|---|---|
| **adentro / afuera** | lugar (s00: Lima / Londres) → deuda (s01.p5) | **Puede unirlos bien:** el rótulo «LIMA · LO DE ADENTRO» de s00.p3 se vuelve el carril de abajo. Pero en la tira, s01.p5 y s01.p8 salen **BOCETO PENDIENTE** (`tablero_imagen.json` apunta a `bocetos/londres.svg` y `armar_tira.py` busca `bocetos/s01.p5.png`). Además, el boceto `londres` dice «AFUERA · LONDRES» y «ADENTRO · EL PERÚ» sin la palabra **deuda**. Hoy no los separa → **bloquea s01.p5** (E2) |
| **premio** | el del virrey (Ep. 1) · la hacienda del oficial · el pago escondido a los comisionados | **Sí, en buena parte.** s02.p6 dice «EL PREMIO: UNA HACIENDA» con la hacienda y Echenique, y s09.p3 pone «“PREMIO” NO REVELADO» **entre comillas** sobre una flecha. Hay que conservar esas comillas |
| **interés** | tasa anual (6 %) · intereses cobrados de entrada · tasa mensual (1 %) · intereses atrasados que se vuelven bono | **A medias.** El 6 % va colgado de la barra de 100 (s04.p3) y la comparación 12 contra 6 tiene barras, pero solo en el montaje de s08.p2. «Intereses cobrados de entrada» (s05.p2) y «23 años de intereses sin pagar» son rótulos sueltos. Nada muestra que la tasa es «tantos por cada 100 al año» (E12) |
| **comisión** | pago legítimo al agente (s05.p1) · costo del préstamo (s05.p2) · la del consignatario (s08.p1) · ganancia propia de los comisionados (s05.p4, s09.p3) | **No.** La misma palabra va sobre flechas del mismo tipo. La comisión de Robertson (2 %, s05.p1) y la que piden los comisionados «para ellos» (s09.p3) se ven iguales (E5) |
| **lo prestado / lo contratado** | nominal contra lo recibido | **Sí**, en el boceto de s09.p2: «CONTRATADO · 1822 + 1825» contra «RECONOCIDO · 1849», con la base v8. El rótulo del motor sigue diciendo «CASI EL DOBLE DE LO PRESTADO» (Escribano) |
| **bolsa** (H04 de la V0; la v8 no lo cambió) | el mercado de Londres (s05.p3) · el crédito que «no volvió a abrirse» (s05.p5) | **No, y el boceto lo refuerza:** s05.p5 escribe «LA BOLSA, CERRADA PARA EL PERÚ» (E4) |

## 4. Notas

Prioridad según `direccion-historia` §0. Bloqueo según FLUJO §6, regla de Enseñar para V1: «Un concepto o un nombre usado antes de
presentarse, o un término con dos sentidos» y «Un eslabón de la cadena que solo está en la voz».

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado |
|---|---|---|---|---|---|---|
| E1 | s02.p3, s02.p4, s02.p5 (s02, 46,0–82,8 s) | **La cámara sale de `V_VALLE` a los 0,9 s de entrar.** La toma de 45,13 s entra en la foto y la de 46,02 s («va a lo que nombra la voz: SECUESTRO», x 7020, y 2268) la saca hacia la ficha. No vuelve hasta 82,82 s. Todo lo de la ventana corre fuera de cuadro: las 5 haciendas con lacre, «SECUESTRADAS: ≈ 2 MILLONES», «REALISTAS = FIELES A ESPAÑA», el letrero SE VENDE, los dos oficiales que reclaman y el tablero «1 · TOMAR / 2 · NO VENDER / 3 · PREMIAR». Por eso los tres cuadros son la misma ficha (Estructura y Texto vieron el síntoma; esta es la causa). Imagen marcó «sí» en las tres filas porque leyó las piezas, no la cámara. → **Es montaje, no faltan piezas:** quitar o mover la toma de 46,02 s (por ejemplo, que la ficha SECUESTRO entre dentro de la ventana o que la cámara vuelva a la foto antes de ~50 s) y dejar el tablero de los tres pasos a la vista hasta el final de s02.p5, como la imagen que junta. Si `V_VALLE` se ve, el eslabón 2 queda completo sin generar nada | Constructor, Animación, Imagen | historia | **Sí:** el eslabón 2 («no se vende», «la cuenta») está solo en la voz | medido (`tomas` de s02 en `escenas.json`); observado (3 cuadros iguales) |
| E2 | s01.p5 (y s01.p8) | En la tira, la fila donde la voz presenta las dos deudas no tiene imagen: sale «BOCETO PENDIENTE». El cuadro del motor (70,5 s) está en el viaje de 69,15 s, sin carriles. Las tiras de carril con su definición sí están en el montaje, de 62,1 a 69,1 s. → (1) Imagen o Constructor cablean el boceto a la fila: `bocetos/s01.p5.png`, o `armar_tira.py` lee la ruta de `tablero_imagen.json`. (2) El boceto `londres` lleva en cada carril la palabra que lo vuelve deuda, como en el montaje: «LA DEUDA CON ACREEDORES EXTRANJEROS» y «LA DEUDA CON LA PROPIA GENTE DEL PAÍS». (3) En el montaje, la cámara se queda en los dos carriles hasta el final de s01.p5. (4) Las fichas de 14 y 7 millones (s01.p6–p7) cuelgan visiblemente del carril ADENTRO, y s01.p8 muestra las dos pilas frente a frente (la propuesta de Imagen) | Imagen, Constructor, Animación | historia | **Sí:** es un término con dos sentidos que la imagen no resuelve en su fila. Es el marco de los 7 eslabones | observado (tira y cuadro a 640 px); medido (`en` y `tomas` de s01) |
| E3 | s09.p8 (última frase) | «Vales» se usa una vez y nunca se presenta, ni en la voz ni en la pantalla. El rótulo de Echenique entra 2,5 s después, en s09.p9, y no lo define. El Escribano lo dejó a esta silla (`acta_fe_v8`, §3.5). → **Sin tocar la voz:** con «una ley abrió el camino para pagarlos», el papel del reclamo recibe un sello y se vuelve vale, con la tira «VALE = EL PAPEL CON QUE EL ESTADO RECONOCÍA UN RECLAMO · Q, P. 170». Así, cuando suena «vales», la palabra ya está a la vista. El Escribano coteja la glosa con Q, p. 170 («garantizados con las cédulas y vales de consolidación»). **Con voz:** la redacción literal de `acta_fe_v8` §3.4 presenta «vales» antes de la línea de Echenique, pero la frase es de Gerson (G18) y decide él | Imagen, Pantalla, Escribano, Dirección (Gerson) | historia | **Sí:** es un concepto sin presentar. El arreglo en imagen alcanza para levantarlo | observado (s09.p8 y s09.p9); medido (rótulo a 201,38 s) |
| E4 | s05.p5, boceto | El boceto escribe «LA BOLSA, CERRADA PARA EL PERÚ», justo el segundo sentido de «bolsa» que la V0 señaló (H04) y que la v8 no cambió. → «LONDRES YA NO LE PRESTA · 1826–1849», o «EL CRÉDITO DE AFUERA, CERRADO». La imagen separa lo que la voz junta | Imagen, Pantalla | historia | No: es aviso (Dirección no lo puso en la lista de V1). Se resuelve con un rótulo | observado |
| E5 | s05.p1, s08.p1, s09.p3 | «Comisión» se ve igual en sus tres sentidos. → (a) En s05.p1, la flecha de Robertson lleva una vez la definición: «COMISIÓN = EL % QUE COBRA EL INTERMEDIARIO». (b) En s09.p3, la comisión que piden los comisionados «para ellos» va con la flecha de soborno (`DIRECCION_EXPEDIENTE`, la galería de flechas por tipo) y el rótulo «PARA ELLOS, APARTE DEL CONTRATO». La de s08.p1 queda como cobro del consignatario. La forma de la flecha separa lo que la palabra no separa | Imagen, Pantalla, Animación | historia | No: aviso (biblia, términos con dos sentidos para V1) | observado |
| E6 | s09.p8 (cierre del episodio) | Las dos pilas (Londres ARREGLADO frente a la deuda de adentro NO RECONOCIDA) están en pantalla entre 172 y 188 s. Después la cámara se abre al riel entero (188,18 s), y el cuadro de 198,9 s no deja ver ninguna. Es la respuesta a la pregunta central, y §8 pide que la imagen que junta lo dicho esté al final. → Que el panorama del cierre llegue **después** de la frase de Echenique y de la pausa, o que las dos pilas queden encendidas y grandes dentro del panorama | Animación, Constructor, Estructura | historia | No: el eslabón está en el montaje durante la voz | medido (`tomas` de s09); observado |
| E7 | s05.p2 | La mitad, que es el dato del eslabón 4, es figura solo mientras la cámara está en `V_MITAD` (22,4–33,9 s). Al final del párrafo queda la ficha OFICIALES DEL EJÉRCITO DE BOLÍVAR. → Que la partición de las monedas (llega / no llega) quede de imagen final de s05.p2 y vuelva, chica, en s05.p5 junto a «≈ £1 800 000 contratadas». Así lo contratado y lo recibido se ven a la vez | Animación, Imagen | historia | No | medido; observado |
| E8 | s09.p2, boceto | El boceto mejora la base («de lo contratado») y la proporción, pero pierde el canje que muestra el motor (bonos viejos → flecha → bonos nuevos). En la tira, «canje» se ve primero en s09.p3, donde ya se usa. → Juntar las dos cosas: las barras 1,8 → 3,6 del boceto debajo de la flecha viejos → nuevos del montaje, con el rótulo «CANJE» | Imagen | historia | No (el canje está en el montaje durante la voz) | observado |
| E9 | s07.p2, s07.p5 | Es el golpe del episodio, y la relación «socio de Kinder» vive en un rótulo (acta y boceto). Kinder no está en el cuadro. → Un hilo de Quirós a la tarjeta de Kinder de s04.p1. Es el único cruce de carril que la biblia reserva para s07, y aquí sirve para que la relación se vea | Animación, Imagen, Estructura | emoción | No | observado |
| E10 | s08.p4 | «Un gobierno que les debía plata tenía pocos motivos para cambiarlos» está solo en la voz. Es la mitad del incentivo, y la pregunta (c) de la transferencia depende de él. → Una flecha de deuda ESTADO → CONSIGNATARIO sobre la miniatura de la consignación, con el rótulo «LE DEBE» | Imagen, Animación | historia | No: es una sub-relación; el eslabón 6 ya está en s08.p1 | observado |
| E11 | s01.p7, s03.p3 (boceto) | El boceto de s03.p3 reemplaza al cuadro y deja afuera «RECLAMO CONTRA EL ESTADO» y «BILLETE = PAPEL QUE PROMETE PAGAR DESPUÉS», que el motor sí tiene. En la tira, las dos definiciones se ven recién en s03.p4. → Que el boceto conserve esas dos tiras, atenuadas, junto a la flecha a Londres. En s01.p7, la ficha dice «RECLAMOS **CONTRA EL ESTADO** SIN PAGAR», con las palabras de la voz | Imagen | historia | No | observado |
| E12 | s04.p2–p3 | No hay una imagen de qué es un interés. «6 % AL AÑO» es un rótulo. → En el boceto de s04.p3, bajo la barra de 100, «6 POR CADA 100, CADA AÑO». Es la misma base que s08.p2 compara con «12 por cada 100». Así queda el puente 6 → 12 para cuatro escenas después (H26 de la V0) | Imagen, Pantalla | historia | No | observado |
| E13 | s03.p5, s01.p8, s05.p6, s08.p6 | Los cierres de sección («entonces») tienen su imagen que junta durante la voz. Por ejemplo, el velo «SE VOLVIÓ DEUDA» de s03 está de 80,48 a 86,34 s. Pero el cuadro del final de escena cae en el viaje de salida, y en la tira el cierre es el riel a 360 px. → Para la puerta de V1, son cuadros mal tomados más que imágenes que faltan. Pido al Constructor que, en el **último párrafo de cada escena**, saque el cuadro en el fin de la voz más 0,5 s y no 0,3 s antes de que la escena termine | Constructor | imagen | No | medido |

## 5. El acto piloto

**Recomiendo el acto 1 (s00–s01), el tentativo.** El acto de más carga conceptual por minuto es justamente el del gancho, así que la
excepción de FLUJO §4 no hace falta.

**Carga, contada a mano** (*estimado*). Cuento los conceptos que la cadena usa después, no los nombres de contexto. Las duraciones
son las de la voz v7 de la biblia.

| Acto | Conceptos nuevos de la cadena | Voz | Por minuto | Eslabones | Términos de dos sentidos que nacen aquí | Lo que arriesga en la tira |
|---|---|---|---|---|---|---|
| **1** | 8: 75 de 100, la mitad, impago, erario, préstamo forzoso, deuda de adentro, deuda de afuera, reclamo | 2:32 | **3,2** | 1, y el marco de los 7 | **adentro / afuera** | s01.p5 y s01.p8 vacíos (BOCETO PENDIENTE), justo en las filas del marco (E2); s00.p2 con el corcho vacío; gancho con 9 datos en 39 s (V0) |
| 2 | 6: secuestro, premio, billete, sin respaldo, crédito perdido, deuda pública | 3:17 | 1,8 | 2 | premio | E1: un eslabón solo en la voz. Es de montaje y no de carga |
| **3** | 9: bono, precio sobre cien, interés, usura, comisión, intereses de entrada, la mitad (cifra), bolsa, 30 de 100 | 2:51 | **3,2** | 3 y 4 | **interés, comisión, bolsa** | el mejor tramo de figura (s04.p3); los riesgos son las palabras, no la imagen |
| 4 | 5: contrabando, plata piña e impuesto, prefecto, guano, contrato único | 3:09 | 1,6 | 5 | — | concreto; es el golpe |
| 5 | 11: consignatario, adelanto, interés mensual, papel depreciado, canje, deuda reconocida, garantía, comisión propia, costo y gasto del Estado, peculado, vales | 5:02 | 2,2 | 6 y 7 | (comisión, premio: vuelven) | E3 (vales), E6 (el cierre) |

**Por qué el acto 1:**

1. **Empata en carga con el acto 3** (3,2 conceptos por minuto) **y además carga el marco.** Los siete eslabones se cuentan en dos
   carriles, adentro y afuera. Si el espectador sale de s01 sin saber que «adentro» ya es una deuda, todo lo que sigue cae en el
   lugar equivocado. Un error en el acto 3 se arrastra hasta la respuesta, porque «casi el doble de lo contratado» supone el 75 de
   100. Un error en el acto 1 arrastra **las dos** respuestas.
2. **En la tira, es el que más arriesga.** Las dos filas del marco, s01.p5 y s01.p8, no tienen imagen. El acto 3 es hoy el mejor
   del episodio en figura.
3. **La puerta de V2 es «¿se entiende sin contexto?»** El acto 1 es el único que se puede juzgar así de verdad. Los actos 3 y 5
   suponen haber visto los anteriores.
4. Las razones de Dirección siguen en pie: el gancho, la pregunta antes de los 15 s y que es la escena más barata de regrabar.

**Condición para que el piloto enseñe:** que entre con E2 resuelto (el cuadro de s01.p5 y los carriles con la palabra «deuda»). Pido
además una prueba de texto (un agente sin contexto; no cuenta como persona): al terminar el acto, «¿cuáles son las dos deudas y de
dónde viene cada una?».

**Después del piloto:** si Dirección quiere una segunda lección de carga antes del golpe, que vaya el **acto 3** (bono, interés y
mitad, que son los prerrequisitos de la respuesta) antes que el acto 4. Es una sugerencia, no un bloqueo. El orden de V3 lo decide
Dirección.

## 5 bis. Qué bloqueo y qué lo levanta

| Bloqueo | Filas | Regla (FLUJO §6) | Lo levanta |
|---|---|---|---|
| E1 · el eslabón 2 solo en la voz | s02.p3–p5 | eslabón que solo está en la voz | montaje: la toma de 46,02 s de s02 deja ver `V_VALLE` y el tablero de los tres pasos al final de s02.p5 (no se genera nada) |
| E2 · las dos deudas sin imagen en su fila | s01.p5 (s01.p8 se arregla igual) | término con dos sentidos (adentro / afuera) | el boceto cableado a la fila, con la palabra «deuda» en cada carril, y la cámara en los carriles hasta el final de s01.p5 |
| E3 · «vales» sin presentar | s09.p8 | concepto usado sin presentarse | la glosa en pantalla con cotejo (Q, p. 170), o la frase de `acta_fe_v8` §3.4 si Gerson la acepta |

Ninguno pide generar imágenes ni tocar la voz. E2 cae en el acto piloto y tiene que estar resuelto antes de su V2. E1 y E3 se
levantan en la V3 de los actos 2 y 5.

## Qué se conserva (lo que ya enseña)

- **s04.p3, boceto:** las barras SE DEBEN 100 · LLEGAN 75 con el 6 % colgado de la de cien. Es la mejor figura del episodio y lleva el
  puente a la usura que la V0 pedía (H22).
- **s08.p1 y s08.p5:** el esquema ESTADO → CONSIGNATARIO con el adelanto, y la cuenta de Clay (75 + 5 = 80). Una cifra por vez y la
  conclusión a la vista; aquí se cierra el H27 de la V0.
- **s06.p2:** el contrabando en tres pasos con flechas. **s06.p5, boceto:** tres franjas (Londres, el mar y la tierra) que juntan la
  escena sin paneo.
- **s09.p2, boceto:** contratado contra reconocido, con la base v8.
- **s03.p3, boceto:** la flecha de los billetes a Londres con «NADIE LE PRESTA ADENTRO». Es la bisagra del eslabón 2 al 3 y la
  imagen que le faltaba a «perdió el crédito».
- **Las comillas de «“PREMIO” NO REVELADO» (s09.p3)**, que separan ese premio del de s02.

## Prueba de transferencia

Sigue la de la V0 (biblia): el cobre vendido por una casa que también presta al 2 % mensual y paga con bonos que valen la cuarta
parte. Lo que la tira tiene que dejar visible para que se pueda responder:

- (a) la cuenta de Clay (s08.p5): está;
- (b) el 6 % como «tantos por cada 100 al año», para comparar con el 24: E12;
- (c) el Estado que le debe al consignatario: E10;
- (d) los testigos con su documento: están (Witt, Clay, Vidal, Pickett).

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| Texto, nota 9 y «Recuperar `V_VALLE`» | **Acepto y añado la causa:** la toma de 46,02 s de s02 saca la cámara de la ventana (E1). No es una pieza que falte | FLUJO §6 (eslabón solo en la voz) |
| Texto, «Acto piloto: el acto 1 es el que menos se ve» | **Acepto.** Coincido por otra vía: el acto 1 empata en carga con el 3 y carga el marco (§5) | FLUJO §4 V1 |
| Estructura, s02.p3–p5 «el mismo cuadro tres veces» | **Acepto.** Es el mismo hallazgo que E1 | — |
| Imagen, s02.p3–p5 marcadas «sí» | **Ajusto:** las piezas están, pero la cámara no las mira (E1). En s09.p8 el «sí» vale durante la voz, no en el cuadro (E6) | `multimedia-learning` §6 (evidencia disponible cuando se explica) |
