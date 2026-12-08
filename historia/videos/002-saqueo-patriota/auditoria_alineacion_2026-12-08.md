# Auditoría de composición y alineación del Ep. 2 «Saqueo patriota» (2026-12-08)

Pedido de Gerson del 2026-12-08. Solo diagnóstico: no se editó nada del episodio. Reglas: `videos/COMPOSICION_PANTALLA.md` y `CLAUDE.md` §5.

**Veredicto.** El episodio mejoró desde el 5-dic: ya existe `abajo_v` (el cursor lleva solo el año), las actas y los negros están limpios y s09 V_CANJE ya no se satura. Siguen tres problemas de fondo:
(1) la cámara de los **respiros y viajes** arrastra piezas por debajo del riel o por los bordes (≈ 20 cuadros);
(2) **s07** mantiene 6–7 piezas con texto encendidas (≈ 45 s);
(3) los **planos de viaje muy abiertos** dejan todo ilegible (≈ 60 s en total). Total: **16 graves, 14 medios, 9 menores.**

## Método

- 271 cuadros de `out/ep2-a/cuadros/` (4 s, escala 0,5). Se vieron los 271 en 17 hojas de contactos (4 columnas, 480 px) y los dudosos a 960 px. Segundo de escena = 4·(NNNN−1) − inicio de la escena.
- `composicion_comprueba.py` sobre `escenas.json`: 25 avisos (20 «casi», 4 zona segura). No marca saturación ni piezas bajo el riel; eso sale de la mirada.
- **Aviso:** los cuadros son de las 20:28 y `animatic_escenas.py` se tocó a las 20:33. Algo de lo de abajo puede estar ya corregido (en particular PREG). Antes de editar, volver a sacar el cuadro.
- Las coordenadas de los cuadros tienen ±10 px de error. Las correcciones son de **dirección y orden de magnitud**: se afinan mirando el cuadro después del cambio.
- Convención de las cadenas: `animatic_escenas.py:cadena` (las líneas se citan solo para ubicar).

## Estado de la auditoría del 5-dic

| # | Hallazgo | Hoy |
|---|---|---|
| 1 | Texto en el cursor del riel | **Resuelto** (`abajo_v`). Queda un detalle menor, M-3 |
| 2 | s07 con 5 encendidas | **Abierto**, peor: G-6 |
| 3 | s05 5 encendidas, 10 visibles | Resuelto (t0125 limpio) |
| 4 | s09 DUPLICAN/V_CANJE | Resuelto en el tramo central; queda la tira de 23 AÑOS, M-9 |
| 5 | Tamaños de medallón | Resuelto (Osma y Barreda iguales en t0221) |
| 6 | PREG cortada en s00 | Posiblemente abierto: G-14 |
| 8 | Fuera de zona segura | **Abierto**: COCHRANE, KINDER, V_CANJE, EP1/LASERNA, EP1/HEREDAN siguen en el comprobador |
| 11 | Frase de s03 a 960,960 | Resuelto (negro a pantalla completa) |
| 12 | Velo del título | **Abierto** (M-12) |
| 14 | Corcho bajo el riel | **Abierto y más frecuente**: G-4, G-10 |

## Graves (se nota a simple vista)

| # | Cuadro (segundo de escena) · escena | Pieza | Qué falla | Corrección |
|---|---|---|---|---|
| G-1 | t0087 (70,9 s), t0089 (78,9 s) · s03 | `T_RECLAMO` («RECLAMO CONTRA EL ESTADO»), `RECIBO`, `BILLETE`, `BILLETE2…4` | La tira de RECLAMO nace cortada por el borde izquierdo (la «R» desaparece). Los recortes de recibo y billetes quedan con el borde de arriba **bajo el riel** (se ven a medias a y 0–100). | `animatic_escenas.py:S.pz("T_RECLAMO"`: x `430` → `520`. `S.pz("RECIBO"`: y `YB - 20` → `YB + 30`. `S.pz("BILLETE", "recorte"`: `YB - 30` → `YB + 20`. En el bucle `for i, (dx, dy, r) in enumerate([(1330, -60, -6)…`: el primer `dy` `-60` → `-10`. |
| G-2 | t0094 (9,4 s) · s04 | `V_CITY` («LONDRES · LA CITY, HACIA 1822») | El pie de la foto de Londres queda **cortado por el borde de abajo**: la base de las letras toca y = 1080. | `animatic_escenas.py:vent(S, "V_CITY", "h-vuelta-1822", 420,`: agregar `empuje=(960, 540, 1.02)` y subir la foto (`y=` ≈ −50 sobre el valor de su carril). El pie debe quedar sobre y ≤ 984. |
| G-3 | t0255 (147 s), t0256 (151 s), t0259 (163 s) · s09 | `HAC_LAMAR` (pie «DEVUELTA A SU LEGÍTIMO DUEÑO») | **El título se sale de su etiqueta:** la «Ñ» y la «O» sobresalen del borde derecho de la foto; en t0259 queda «…LEGÍTIMO DUE» cortado. | `animatic_escenas.py:pie="DEVUELTA A SU LEGÍTIMO DUEÑO"`: acortar a `"HACIENDA DEVUELTA"` (cabe en 420 px) o subir `w` de `420` a `540`. |
| G-4 | t0203 (45,4 s), t0204 (49,4 s), t0208 (65,4 s) · s08 | `VIDAL` (foto), `V_CONSIG` («LA CONSIGNACIÓN DEL GUANO»), `GIBBS42` | La foto de Vidal tiene la cabeza y la pestaña «DENUNCIÓ» **tapadas por el riel**. En t0208 la foto de la consignación queda con el borde de arriba bajo el riel. Además asoman dos piezas cortadas, una en el borde izquierdo («CON / VO») y otra en el derecho («LA CO»). | Las tomas de cámara que siguen a `S.p("SOBORNAR"` y a `S.p("GIBBS42"`: bajar el contenido unos 90–110 px (y de la cámara −100, o subir el `YB` de esas piezas). `S.foto("VIDAL", "h-vidal", 1500, YB + 20`: `YB + 20` → `YB + 90`. |
| G-5 | t0184 (66,2 s), t0185 (70,2 s), t0186 · s07 | `quiroz()` («SEGÚN QUIROZ: SOBORNOS A LAS MÁS ALTAS AUTORIDADES») sobre `ERARIO40` | El avatar y la tira **tapan el texto de la ficha EL ERARIO** («18 000 LIBRAS · EN CUOTAS…» queda ilegible). El avatar está en x ≈ 65, por debajo del margen duro de 70. | `animatic_escenas.py:def quiroz(`: `Im(QUIROZ, 150, 950, 170,` → `Im(QUIROZ, 190, 900, 150,`; `Tx(texto, 440, 990,` → `Tx(texto, 480, 940,`. En `quiroz(S, S.A("Según Quiroz, fuentes independientes")…`: `w=760` → `w=600`. Y que `ERARIO40` no esté debajo: `S.p("ERARIO40"`: `YB2 + 250` → `YB2 + 150`. |
| G-6 | t0179–t0190 (46–90 s) · s07 | `CONTRATO40`, `V_ISLAS` (foto), `CASTILLA`, `QUIROS`, `SOCIOS`, `ERARIO40` (+ `PICKETT`, `G50` en t0185) | **6 piezas con texto a plena luz, 7 en t0185**; tope 4 encendidas, 6 visibles. Los lados no se alinean (contrato x 133, fotos x 153, sociedad x 288). Es el hallazgo #2 de la auditoría del 5-dic, sin resolver. | Antes de que entre `ERARIO40` (`S.p("ERARIO40"`): `S.quita("CONTRATO40", S.F("noventa mil") - 0.3)`. Antes de `S.p("G50"`: `S.quita("SOCIOS", …)` y `S.quita("ERARIO40", …)`. Dejar encendidas como mucho foto + `CASTILLA` + `QUIROS` + una ficha. Lo que sale pasa a la hoja siguiente (§5.3). |
| G-7 | t0017–t0020 (21–33 s) · s01 | Recuento de «lo que ya vimos» (San Martín «DEPUESTO», cartas, tiras, 6 fichas más) | Más de 12 piezas con texto visibles (las atenuadas cuentan). El retrato de «DEPUESTO» queda con la parte de arriba **sobre el riel** (y ≈ 100), y en t0020 hay un texto cortado por el borde izquierdo («…OFICIALES MILITARES»). | Ubicar el bloque de s01 que dibuja ese recuento (`S.h("h-` de 1820). Limitar a las 6 piezas del cierre del tramo y pasar las demás con `S.quita(…)`. Bajar el retrato de San Martín ≥ 40 px (su `y`). |
| G-8 | t0269–t0271 (203–211 s) · s09 cierre | `LEY_CAPAS`: `Tx("ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES…")` | Rojo `#b3261e` sobre velo oscuro (0,9): contraste ≈ 2 : 1, ilegible; además cuelga debajo del borde de la ley, cortado por el pie del documento. Gato y cuervo bajan hasta y ≈ 1065 (por debajo de 1040). | `animatic_escenas.py:Tx("ECHENIQUE RECIBIÓ 13 800 PESOS`: `color="#b3261e"` → `color="papel"` y `round(LY + LH / 2 + 62)` → `round(LY + LH / 2 + 40)`. Mascotas: `pisa("gato-arrastra-bolsa-der", -330, 1010,` → `990`; igual el cuervo. |
| G-9 | t0091–t0093 (86,9 s s03 → 5,4 s s04), t0036–t0041 (97–117 s s01), t0218–t0219 (105–109 s s08), t0238 (79 s s09) | Planos de viaje (`S.tomas_extra` con `escala` ≈ 0,3) | **Todo diminuto**: fichas y fotos de 2–3 px de texto. Ninguno trae una línea legible que explique el plano. Además t0036–t0041 son ≈ 20 s con el corcho casi vacío. | `animatic_escenas.py` líneas 479 (`"escala": round(1860 / (x1 - x0), 3)`) y 1107–1108 (`"escala": 0.32`, `0.3`): subir `escala` a ≥ 0,55 o partir el viaje en dos tomas de 1,5 s. Recortar `dura`. Cada viaje abierto debe llevar una línea legible (como la de t0138: «¿CON QUÉ IBA A PAGAR…»). |
| G-10 | t0244 (103 s), t0252 (135 s), t0259 y t0260 (163–167 s), t0262 (175 s), t0263 y t0264 (179–183 s), t0265 (187 s) · s09 | Pan final del corcho: pies de foto, `OSMA`, `BARREDA`, `SIN PENA`, foto «EL CANJE» | En cada cuadro hay piezas **con texto bajo o sobre el riel**: «LA COSTA CENTRAL · HACIENDAS SECUESTRADAS» encima del riel (t0244); cabezas de Osma/Barreda tapadas (t0260); la foto de «EL CANJE» con el borde de arriba bajo el riel y su pie sobre el riel (t0262–t0264); un texto «…REGISTRADA» asoma bajo la barra (t0252, t0255). | Las tomas del tramo final (`S.plano(` y `cerca(` después de `S.p("HAC_LAMAR"`): bajar la cámara ~110 px o subir el `YB` de las piezas que atraviesan. Regla del manual: «ninguna tira ni foto queda bajo el riel» (§2). |
| G-11 | t0117 (2,1 s), t0118 (6,1 s) · s05 | `IMPAGO` («IMPAGO · 1826») | La tira llega al borde derecho: en t0117 toca x = 1920 (cortada), en t0118 termina en 1860 (> 1824). | `animatic_escenas.py:S.p("IMPAGO", "ficha", "h-segundo-anuncio", 520,`: x `520` → `420`. |
| G-12 | t0110 (73,4 s) · s04 | gato sobre `IMPROPIOS` | **El gato tapa la primera palabra** de «TRATOS IMPROPIOS E INCOMPATIBLES…»: queda «ATOS IMPROPIOS». | `animatic_escenas.py:gx, gy = hx + 200, hy + 105` → `gx, gy = hx - 120, hy + 140` (a la izquierda, bajo el medallón, lejos del texto). |
| G-13 | t0150 (41,9 s), t0154 (57,9 s) · s06 | `T_PILA` («TAPAR EL SAQUEO CON MÁS DEUDA PÚBLICA») | Una tira de s03 reaparece en el plano del contrabando: suelta arriba a la derecha en t0150 y encima del riel en t0154. Texto sin relación con la escena. | `animatic_escenas.py:for _q in ("T_SINRESP", "GENTE", "T_RECLAMO", "T_BILLETE", "IMPAGO"):` agregar `"T_PILA"`, `"PILA"` (o un `S.quita("T_PILA", …)` al cerrar s03). |
| G-14 | t0005 (16 s) · s00 | `PREG` («¿CUÁN ENDEUDADO NACE UN PAÍS…») | La pregunta del episodio entra por la derecha y queda **cortada por el borde** (t0005 lee «¿CUÁN EN… / NACE UN I… / ACABA DE…»). El código ya trae `cerca(S, preg - 0.4, …)`; los cuadros son anteriores. | Volver a sacar t0005 con el código de las 20:33. Si sigue: `S.p("PREG", "ficha", "h-contrato-1822", 640,` → x `560` y `cerca(S, preg - 0.4,` → `preg - 0.8`. |
| G-15 | t0151–t0154 (45,9–57,9 s) · s06 | `MANO` (mano que recibe monedas), `WITT` | La mano con las monedas y la flecha roja están **cortadas por el borde izquierdo**. En t0152 la ficha de WITT llega a x ≈ 1860 (> 1824). | `animatic_escenas.py:S.pz("MANO", "recorte", A24, 1620,`: x `1620` → `1720`. `S.pz("WITT"`: x −60 px. |
| G-16 | t0034 (88,9 s), t0126 (38,1 s), t0183 y t0184 (62–66 s) | `ELITE`, `CONGRESO26`-vecina, `SOCIOS` | Fichas cortadas por el borde izquierdo (t0034 «COMERCIANTES Y NOBLEZA»; t0126 «324: MARTÍN»; t0183 sliver con texto). | `animatic_escenas.py:S.p("ELITE", "ficha", "h-san-martin-1820", -480,` → x `-380`. En t0126 y t0183, abrir el encuadre: toma `cerca(` con `margen` ≥ 110 (§22.2). |

## Medios

| # | Cuadro · escena | Pieza | Qué falla | Corrección |
|---|---|---|---|---|
| M-1 | t0053–t0061 (49–81 s) · s02 | `SECUESTRO` («SECUESTRO = EL ESTADO EMBARGA…») | **Corcho vacío 32 s** con una sola ficha y un «SEGÚN EL FOLLETO» cortado arriba a la derecha (bajo el riel). | Acompañar con la foto o dividir la espera: `S.p("IGLESIAS"` puede quedarse a la vista; mover `x` de «SEGÚN EL FOLLETO» a ≥ 1500 y bajarlo a y ≥ 140. |
| M-2 | t0161 (85,9 s), t0160 (81,9 s) · s06 | `PREFECTO`, `BARRERE` | Una ficha abajo a la izquierda y el medallón arriba a la derecha: diagonal sin escalón y 8 s con el centro vacío. | Esquema B: `PREFECTO` `x 640, y 540`; `BARRERE` `x 1280, y 360`. |
| M-3 | todas las ventanas (t0098, t0123, t0128, t0143, t0155, t0157, t0169, t0222, t0239) | rótulo `abajo_v` («EL BONO», «POR MAR», «LA PLATA PIÑA»…) | El rótulo queda en y ≈ 112–135, sobre el tope de 140. Es el diseño del Ep. 1; se deja constancia. | O se acepta como excepción del rótulo del riel, o `Esc.rotulo_abajo` baja a `y = 148`. |
| M-4 | t0125 (34 s s05), t0133/134 (66–70 s s05), t0183–t0186, t0239–t0241 · varios | chip `quiroz()` | Avatar en x 60–72 (< 96, en t0133 x ≈ 40). Se repite en 9 cuadros. | `def quiroz(`: `Im(QUIROZ, 150,` → `190` (corrige G-5 también). |
| M-5 | t0199, t0200 (29–33 s) · s08 | `V_CONSIG`: ESTADO, CONSIGNATARIO, tira «HASTA 1 ½ %», «ADELANTO», «ADELANTOS 12 %», «LONDRES 6 %» | 5 piezas con texto en el mismo plano. «HASTA 1 ½ %» lleva el número en rojo sobre fondo oscuro. | `animatic_escenas.py:Tx("HASTA 1 % DE INTERÉS AL MES`: `sale=round(doc + 1.6, 2)` → `sale=round(doc + 0.8, 2)`; `enfasis="1 %"` → `color="ocre"`. |
| M-6 | t0110 (73 s) · s04 | `KINDER` | Medallón a x ≈ 48: bajo el margen duro (aviso del comprobador, ep. 428–431). | `S.foto("KINDER", "h-kinder-1822", 60,` → `130`. |
| M-7 | t0226 (31 s) · s09 | `Tx("CASI EL DOBLE DE LO PRESTADO"` | La tira tapa la esquina superior del segundo bono. | Subirla 40 px (`y`) o moverla a x 1280 sobre el bono. |
| M-8 | t0182 (58 s), t0183 · s07 | `PICKETT` | El pie «DIPLOMÁTICO DE EE. UU., TESTIGO» llega a x ≈ 1840 (> 1824); asoman las cabezas de Castilla y Quirós bajo el riel (t0182). | `S.p("PICKETT"`: x −60 px. Toma que lo encuadra: bajar 80 px. |
| M-9 | t0223 (19 s) · s09 V_CANJE | `Tx("23 AÑOS DE INTERESES SIN PAGAR: TAMBIÉN SU BONO", 1330, 900,` | Termina en x ≈ 1840. Es el hallazgo #9 de la auditoría del 5-dic, no corregido. | `1330` → `1300`, `w=1000` → `900`. |
| M-10 | t0261 (171 s) · s09 | foto «EL CANJE · LONDRES, 1849» | Borde izquierdo en x ≈ 40 (< 70). | Subir el `x` de la foto 60 px; toma `cerca(` con margen de 110. |
| M-11 | t0014 (9 s s01), t0253 (139 s s09) | fotos y fichas | Fotos cortadas por el borde de abajo (barco en t0014; «CASTILLA»/«QUIRÓS» en t0253). | Terminar el viaje de cámara 0,4 s antes; o subir `YB` 60 px. |
| M-12 | t0069 (112,8 s) · s02 | título «SAQUEO PATRIOTA» | Se leen fichas de fondo («OFICIALES PREMIADOS»). Es el hallazgo #12 anterior. | `velo … "opacidad": 0.93` → `0.985`. |
| M-13 | t0213–t0215 (81–93 s) · s08 | V_CLAY | La tira «DICE 25 · VALE 5» queda a 20 px del título «DE CADA 100 PESOS DE GUANO» (aire < 24 px). | Bajar la tira 30 px (`y`). |
| M-14 | t0015, t0016 (11–15 s) · s01 | `SAN_MARTIN` y foto de la costa | Bordes izquierdos a 7 px uno del otro (x 1123 y 1130 en hoja); «casi». | Igualar a x 1123 (o separar ≥ 64 px). Comprobador: «casi» s01 14–19 s. |

## Menores

- m-1 t0265 (187 s s09): `LEY` y `DEUDA` (fichas de «LA DEUDA DE ADENTRO» y «LEY DEL 16 DE MARZO»): borde de arriba a 28 px entre sí. Igualar `y`.
- m-2 t0246/t0247 (s09, ≈ 135 s): `ACTA_KINDER` y la ficha £1 800 000 con bordes izquierdos separados 150 px; ok, pero la flecha cruza la tira.
- m-3 t0071, t0072 (s03): la etiqueta «DENUNCIÓ» de la tarjeta de Tudor queda cortada por el alfiler.
- m-4 t0146 (s06): el gato tapa la fuente «CUENTA DEL CÓNSUL RICKETTS · Q. P. 142». Mover el gato 80 px a la derecha.
- m-5 t0006–t0008 (s00): la ventana de Lima deja una franja negra de 100 px abajo; el pie se encaja ahí. Aceptable; declararlo como composición C.
- m-6 t0232, t0233 (s09): «CASA MURRIETA» llega a x ≈ 1840 (límite 1824).
- m-7 t0242 (s09): la tira «PASA DE 10…» ocupa x 80–1840 (límite 96–1824). `w=1700` → `w=1600`.
- m-8 t0176 (s07): «LA SOCIEDAD» y la tarjeta de Castilla con bordes izquierdos a 72 px de distancia (límite «casi» 49): ok.
- m-9 t0201–t0202 (s08): texto de las fichas del plano de viaje de 8 px; ver G-9.

## Avisos del comprobador que se confirman a ojo

`s04 11–12 s COCHRANE`; `s04 66–68 s KINDER`; `s09 169–173 s V_CANJE`; `s02 27–45 s VECINOS/IGLESIAS` (centro 1558/1570); `s06 57–60 s WITT/GIBBS25` (casi, 405/440); `s07 46–55 y 86–97 s CONTRATO40/ERARIO40` (y 912/942); `s08 85–95 s V_CLAY` (x 558/570 y 1350/1362). Los demás no se notan a simple vista; se pueden dejar con su motivo en la nota de revisión.

## Lo que está bien

- Actas de Monteagudo y Bolívar, acta de Quirós (t0191), negros de pregunta, de cierre y «LO QUE SE TOMÓ EN NOMBRE DE LA PATRIA» (centrado en 960).
- Cadenas de dos nodos (Kinder → Robertson, Riva-Agüero ← La Fuente): misma altura y paso regular.
- Los respiros de una sola pieza (t0021, t0155, t0157, t0159) dejan el cuadro limpio.
