# Auditoría de composición del Ep. 1, s00 a s03 (2026-12-05)

Diagnóstico sin correcciones. Se mide contra [`../COMPOSICION_PANTALLA.md`](../COMPOSICION_PANTALLA.md): rejilla de tercios con bandas de
±10 %, zona segura, máximo 4 piezas con texto encendidas y 6 visibles, esquema declarado por plano.

**Método.** 103 cuadros (uno cada 4 s, escala 0,5) de s00 a s03 con `scripts/cuadros_episodio.mjs`, pasados por
`scripts/rejilla_cuadros.py` y vistos en hojas de contactos; más `scripts/composicion_comprueba.py` sobre `escenas.json`. Los cuadros
y las hojas están en el scratchpad de la sesión (no se versionan). Segundos: «ep.» es del episodio; «escena» es local (s01 empieza en
ep. 102,6; s02 en 198,4; s03 en 276,3). Lo **medido** sale del comprobador; lo **observado** lo vio el agente en los cuadros a ojo
(sobre la hoja a escala 0,5: cifras con ±10 px de error).

**Resumen medido** (los cuatro episodios s00–s03; todo el Ep. 1, 11 escenas, entre paréntesis): corridas de ≥ 1 s con más de 4 piezas
con texto encendidas, 6 (24); con más de 6 visibles, 7 (25); piezas sin ninguna línea de alineación, 8 (20); grupos «casi alineados»,
10 (62); texto fuera de la zona segura, 5 corridas (30). Ninguna escena declara su esquema de composición todavía.

## Por gravedad

### 1. Plaza de Lima, ESC 3 (s03, ep. 284–324, escena 8–48 s). Saturación: 10 rótulos a la vez
- **Qué se ve (medido):** hasta **10** piezas con texto encendidas desde el segundo 22 de la escena (ep. 298); 3 placas de nombre
  (CASTELLDOSRIUS, FELIPE V, LUIS XIV), FUE EMBAJADOR, 1702, 1706, PIERDE SUS PROPIEDADES, «FUERTEMENTE ENDEUDADO», PROMETÍA DEVOLVER
  FAVORES, TAL VEZ CONTABA… y la licencia de viaje. Ninguna capa de texto tiene `sale` (salvo tres hacia el final): se acumulan.
- **Regla:** §5 (máximo 4 encendidas, 6 visibles; las anteriores se agrupan, se atenúan o salen). Además §2: nombre y ficha bajo el
  medallón en un eje; medallones a la misma altura.
- **Detalle observado:** las tres placas de nombre a tres alturas (≈ 428, 380 y 360 px a escala 0,5), medallones de tres tamaños, la placa
  de Luis XIV pegada al borde derecho; columnas de texto que arrancan en x de 135, 150 y 154 («casi»: medido); el 1706 no toca ninguna línea.
- **Cómo debería quedar:** esquema B (escalones): Castelldosrius abajo a la izquierda, Felipe V un escalón arriba al centro, Luis XIV otro
  escalón arriba a la derecha (paso de ≈ 640 px en x y 180 en y), cada nombre bajo su medallón y los tres con el mismo eje. Los datos de
  la vida del virrey (1702, 1706, ruina) pasan a **una ficha de tres renglones** en el tercio izquierdo (columna x = 96–640), y salen cuando
  entra «FUERTEMENTE ENDEUDADO», que con sus dos renglones va como segunda ficha. Nunca más de 4 a la vez.

### 2. Costa de Pisco (s03, ep. 340–362, escena 64–86 s). 7 rótulos y peldaños sin regla
- **Qué se ve (medido):** hasta 7 piezas encendidas; el título «3 BARCOS FRANCESES · PISCO» y su subtítulo arriba a la izquierda,
  «ANTONIO MARÍ GINOVÉS» y «COBRABA POR NOMBRAR…» a la izquierda, «EN PISCO, UN INTERINO…» al centro, y «UNOS 3 MILLONES» y «25 %» abajo a la
  derecha. Casi alineados (medido): x izquierdo 283/296 y 906/944; centros 520/…; «EN PISCO…» sin línea.
- **Regla:** §1 (casi alineados), §5, §4 (parece un escalón pero los pasos no son iguales).
- **Cómo debería quedar:** esquema B declarado: los tres datos del lado izquierdo en una sola columna con borde izquierdo en 96 (o en 640),
  paso vertical igual; el par «3 millones / 25 %» como una ficha de dos renglones en el tercio derecho, bajo y a la derecha. Que
  «ANTONIO MARÍ…» salga cuando entra «EN PISCO…» (máx. 4).

### 3. Quito: Felipe V, Ulloa y Jorge Juan (s01, ep. 112–124, escena 9–21 s). 9 rótulos y ejes sueltos
- **Qué se ve (medido):** hasta 9 piezas con texto a la vista, de ellas 9 encendidas; 10 grupos «casi alineados» (x izquierdo de FELIPE V y
  VIRREINATO DEL PERÚ: 96 y 114; HUANCAVELICA y QUITO: 546 y 580).
- **Observado:** el medallón de Felipe V unos 40 px más arriba que los de Ulloa y Jorge Juan y de menor tamaño por estar atenuado;
  «MEDIR LA FORMA DE LA TIERRA…» y «ORDEN APARTE: INFORMAR…» sobre el paisaje, la segunda con poco contraste.
- **Regla:** §2 (medallones a la misma cy, nombres a la misma y), §5, §3.4 (centro y esquinas).
- **Cómo debería quedar:** esquema A o C. Ulloa y Jorge Juan, par simétrico en torno a 960 (mismo diámetro, misma cy en 360, nombres a la
  misma y); Felipe V, al otro lado del mapa, con su nombre y su ficha sobre un solo eje. Quito, Lima y Huancavelica como etiquetas del
  mapa (nivel 3), no como carteles; «MEDIR LA FORMA…» y «ORDEN APARTE» salen una antes de que entre la otra.

### 4. Cuentas del interino, Vega (s00, ep. 38–64, escena 38–64 s). Placa fuera de la zona segura
- **Medido:** la placa «PABLO DE LA VEGA Y BÁRCENA» queda fuera de la zona segura (x < 70) durante el plano; y en el corcho de ep. 62, `LIBRO` y `QUIROZ`
  quedan «casi alineados» (centros en x: 417 y 425).
- **Observado:** el eje de la placa queda ≈ 110 px a la izquierda del eje del medallón; «MÁS DE 150 VECES» y su nota («CÁLCULO NUESTRO:
  30 000 ÷ 200») con otro eje (centro ≈ 480 contra 405 del medallón); la barra y el texto de la cuenta arrancan en x distintas.
- **Regla:** §2 (nombre centrado bajo el medallón ±6 px), zona segura (x ≥ 96), P26.
- **Cómo debería quedar:** medallón en el tercio izquierdo (centro 320), nombre y ficha centrados en 320, a 96 px del borde como mínimo;
  las tres cuentas no entregadas (hoy bien repartidas, paso 345/351) en el centro y el tercio derecho; la cuenta «30 000 / 200» en
  una sola columna con borde izquierdo en 640. Esquema C.

### 5. Criollos ricos y Felipe IV (s02, ep. 216–233, escena 18–35 s). Placas cortadas
- **Medido:** «CRIOLLOS RICOS NACIDOS AQUÍ · LOS COMPRADORES» fuera de la zona segura (x > 1850); «PARA FINANCIAR GUERRAS EN EUROPA» sin línea.
- **Observado:** la placa de Felipe IV al borde izquierdo (≈ 6 px); las tres piezas (medallón, dos fichas, figura) a tres alturas
  distintas; «CARGO VENAL» flota abajo, a la derecha de una nota que cambia de lado.
- **Regla:** zona segura, §4 (los tres elementos sugieren escalón pero no lo cumplen), §2 (nombres a la misma y).
- **Cómo debería quedar:** esquema B: Felipe IV (tercio izq., arriba) → cargos (centro) → criollos (tercio der., abajo), pasos iguales ≈
  (640, 180) y cada placa centrada bajo su pieza, dentro de x 96–1824.

## Segunda tanda (menos grave)

6. **Cuadros del tramo 1729–1735 (s01, ep. 176–196, escena 74–94 s).** Dos piezas cortadas por el borde derecho («1735 FELIPE V LOS MANDA A
   QUITO…» y la foto de Jorge Juan) y tira «1729 CORRUPTELA» desalineada 51 px de la ficha CORRUPTELA (borde izquierdo 1146 contra
   1197). Regla §1 («casi») y encuadre §22.2 (110 px a los lados). Debería quedar: tira y ficha en el mismo borde izquierdo, la cámara
   un paso a la izquierda para no cortar.
7. **Actas (s00, ep. 76–88; s03, ep. 392–404).** Observado: la etiqueta «QUÉ LE PASÓ» aparece dos veces, una colgando bajo la foto
   (x de la foto) y otra en la columna de campos, mientras los demás campos van todos en la columna. Regla: en el acta, una sola
   columna de etiquetas (§2). No es saturación, es un campo sobrante o mal colocado; hay que revisarlo en `Acta.tsx` o en los datos.
8. **Corcho de 1687–1709 (s03, ep. 384, antes del acta).** Seis tiras con cinco x izquierdas distintas (1000, 1025, 1195, 1340,
   1390 a escala 0,5, aproximadas): no hay columna. Debería quedar: dos columnas (tercio izquierdo y central) y las tiras de una misma
   década juntas.
9. **Caja de plata y medallones (s00, ep. 96, ESC 0).** Esquema diagonal (caja abajo a la izquierda, medallones arriba a la derecha) sin
   pasos iguales; el rótulo «REGALO: BARRAS DE PLATA» pegado al borde de abajo (y ≈ 1014, dentro del tramo duro pero fuera de 984).
10. **El Conde de Cañete (s02, ep. 240–252).** Columna central bien construida pero corrida a x ≈ 480 (a 160 px del tercio 640; por fuera
    de la banda de ±64) y con la nota «≈ 25 MILLONES DE SOLES DE HOY» abajo en otro eje (centro y esquina a la vez).

## Lo que está bien (para no romperlo)

- Las tres preguntas (s00, ep. 72), la cita de Ulloa y Juan (s01, ep. 156) y «Lo grueso se sacaba más abajo.» (s03, ep. 408): negro,
  una idea, centrada o sobre el tercio.
- Las tres cuentas no entregadas (s00, ep. 48): pasos de 345 y 351 px.
- Las actas de Vega y de Castelldosrius como pieza grande y simétrica; el gato de s03 (ep. 344) a pantalla completa.

## Observaciones del método

- `composicion_comprueba.py` encuentra los casos 1 a 5; no ve el 7 (campo duplicado) ni el 9 (peldaños sin regla).
- Falsos positivos probables: «sin línea» en el corcho con la cámara en movimiento lento (se mide con cámara asentada) y «casi alineadas»
  entre piezas de capas distintas que se ven a la vez por casualidad. Se miran en los cuadros antes de corregir.
- No se corrigió nada (encargo de diagnóstico).
