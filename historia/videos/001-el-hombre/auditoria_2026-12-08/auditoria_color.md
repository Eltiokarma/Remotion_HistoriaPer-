# Auditoría de color · Prólogo · Alfonso W. Quiroz (001-el-hombre) · 2026-12-08

Criterio: skill `teoria-del-color` (razón WCAG con luminancia relativa, simulación Machado 2009 severidad 1,0, distancia OKLab), `historia/CLAUDE.md` §1.3 y §5, `lecciones.md` «Color» (C1 a C10).
Etiquetas: **medido** (instrumento y cifra), **observado** (visto en cuadro o hoja), **inferido**.
Instrumentos: Python con PIL y numpy sobre `out/prologo-auditoria-cuadros/` (960×540, cada 2 s) y 8 stills a 1080p (`out/color/color_{420,3180,4200,6300,7980,10260,12480,12960,13070,13110}.png`), muestreando el texto y su fondo real en cada cuadro (percentil extremo contra mediana local), no los hex del código.
Hex de la paleta del episodio: fondo `#1c1b19`, papel `#ede4d3`, ocre `#c2a878`, rojo `#b3261e`, verde `#5e6b4e`.

## Veredicto

El color del Prólogo está muy bien unificado y el rojo casi siempre significa algo (corrector o culpa), pero hay 3 faltas medidas de contraste en texto chico y marcas finas, un uso del rojo que no es corrector ni culpa (los afiches de s03) y un gráfico clave (s07) cuya partición colonia/república depende solo del matiz.

**Hallazgos: 0 graves · 6 medias · 6 leves** (12 en total).

## Tabla de contrastes medidos (texto contra su fondo real)

Umbral: texto chico ≥ 4,5:1, grande ≥ 3:1 (C1); marcas gráficas ≥ 3:1 (WCAG 1.4.11).

| Momento · escena | Forma de rótulo | Texto / fondo medido | Razón | Resultado |
|---|---|---|---|---|
| 0:14 · s00 | pie `QUIROZ · APÉNDICE` (tira cartón) | `#c7bfb1` / `#2f221a` | 8,44:1 | pasa |
| 0:14 · s00 | título `EL PRESUPUESTO DEL ESTADO` sobre madera | `#ede6d8` / `#543c2c` | 8,21:1 | pasa |
| 0:14 · s00 | cifra grande `3–4 DE CADA 10` | `#f0d99b` / `#4e3829` | 7,86:1 | pasa |
| 0:14 · s00 | subtítulo `SOLES QUE GASTABA EL ESTADO` (ocre) | `#c4af85` / `#523b2b` | 4,86:1 | pasa justo |
| 0:14 · s00 | `DESDE` | `#c7c0b5` / `#584231` | 5,22:1 | pasa |
| 0:14 · s00 | **`1820` y `2000` de la regla (mono 24 px, ocre)** | `#ab9972` / `#5f4836` | **3,05:1** | **falla** |
| 0:14 · s00 | subrayado rojo (marca) sobre madera | `#a3281e` / `#523b2b` | **1,43:1** | **falla 3:1** |
| 1:46 · s03 | pie `JUAN VELASCO…` (caja 50 % sobre calle) | `#cac2b4` / `#4d4134` | 5,58:1 | pasa |
| 1:46 · s03 | pie `GOBIERNO MILITAR · 1968–1980` | `#c5beb0` / `#2e2119` | 8,40:1 | pasa |
| 1:46 · s03 | afiche `REFORMA AGRARIA` (papel sobre `#a3322a`, renderizado `#953228`) | `#eee7d9` / `#953228` | 6,17:1 | pasa |
| 1:46 · s03 | afiche rojo contra los carteles rojos de la pared (imagen) | `#953228` / `#793c29` | **1,11:1** | se funden |
| 2:20 · s04 | encabezado `FERNAND BRAUDEL · LA HISTORIA…` | `#c1baae` / `#17120e` | 9,66:1 | pasa |
| 2:20 · s04 | cartela `LOS ACONTECIMIENTOS · RÁPIDO` sobre el mar | `#e6dfd1` / `#271e16` | 12,34:1 | pasa |
| 3:30 · s05 | cartelas `EL ESTADO PAGA SU DEUDA · 1850` y `LO QUE SE DECÍA…` | `#f2e7d6` / `#231912` | 14,09:1 | pasa |
| 4:26 · s06 | texto rojo `LA TENDENCIA Y SU FUERZA` sobre papel | `#9b241b` / `#e8dfca` | 5,95:1 (con `#b3261e` puro: 4,93:1) | pasa, margen corto con el hex puro |
| 4:26 · s06 | recta de regresión roja sobre papel | `#b3261e` / `#e8dfca` | 4,93:1 | pasa |
| 4:26 · s06 | puntos tinta sobre papel / `REGRESIÓN` | `#2a1d13` / `#dfd7c3` | 11,43:1 | pasa |
| 5:42 · s07 | `MUY ALTA`, `ALTA`, `MODERADA` | `#cfc6b9` / `#151413` | 10,89:1 | pasa |
| 5:42 · s07 | años del eje (1680…2000) | `#b2aba0` / `#1a1816` | 7,78:1 | pasa |
| 5:42 · s07 | `4 %`, `2 %`, `1 %` | `#b4ada2` / `#151413` | 8,26:1 | pasa |
| 5:42 · s07 | leyenda `COSTO DE LA CORRUPCIÓN · % DEL PBI…` | `#928d83` / `#1b1917` | 5,31:1 | pasa |
| 5:42 · s07 | línea papel sobre zona gris / sobre zona roja | `#eee6d8` / `#24221f`, `#421e1a` | 12,80:1 / 11,83:1 | pasa |
| 5:42 · s07 | **punto rojo `#b5281f` sobre zona roja `#421e1a`** | | **2,30:1** | **falla 3:1** |
| 5:42 · s07 | punto rojo sobre la línea papel | | 5,15:1 | pasa |
| 6:56 · s08 | **años `1750` · `1821` · `1840` · `1860` (mono 24 px, ocre sobre madera)** | `#bea77b`–`#c2ad82` / `#584130`–`#5c4432` | **3,87:1 y 4,33:1** | **fallan** (`2000`: 5,38:1) |
| 6:56 · s08 | tiras `PLATA Y MERCURIO / I · 1750–1820` | `#c2ad81` / `#21160f` | 8,08:1 | pasa |
| 6:56 · s08 | `+ SU CIFRA` (rojo aclarado, no está en la paleta) | `#e3a18f` / `#412f22` | 5,90:1 | pasa |
| 6:56 · s08 | `EL BOTÍN: LO QUE SE REPARTÍA…` | `#c4af84` / `#473224` | 5,61:1 | pasa |
| 6:56 · s08 | pregunta `¿Por qué el Perú nunca logró controlarla?` | `#ede6d7` / `#4b3627` | 9,11:1 | pasa |
| 7:12 · s08 | tarjeta `¿DESDE CUÁNDO?` (tiza sobre verde `#27372b`) | `#d4d4cc` / `#27372b` | 8,44:1 | pasa |
| 7:14 · s08 | tarjeta `¿IMPUNES?` (tiza sobre `#381c16`) | `#e3e0d8` / `#381c16` | 11,83:1 | pasa |
| 7:17 · s08 | `MARCOS CUETO` / sub `RÍO DE JANEIRO · FEBRERO DE 2013` | `#ede6d7`, `#c5b085` / `#22160f` | 14,21:1 / 8,34:1 | pasa |

Lectura: todas las **cartelas oscuras al 86 %** (tira `#3b2a20` de `Rotulos.tsx`) pasan de sobra (8 a 14:1): la regla C1 de la cartela está bien aplicada. Las fallas están en el texto **sin cartela** que usa el ocre directo sobre madera.

## Simulación de daltonismo (Machado 2009, severidad 1,0; distancia OKLab: normal / protan / deutan / tritan)

| Par donde el color carga significado | Y (luminancia) | WCAG | OKLab n / p / d / t |
|---|---|---|---|
| s07 zona colonia `#24221f` vs zona república `#421e1a` | 0,016 / 0,022 | 1,08:1 | 0,062 / **0,015** / **0,044** / 0,075 |
| s07 punto rojo `#b5281f` vs línea papel | 0,114 / 0,797 | 5,15:1 | 0,453 / 0,514 / 0,416 / 0,447 |
| s07 punto rojo vs zona roja | 0,114 / 0,022 | 2,30:1 | 0,253 / 0,160 / 0,243 / 0,277 |
| s08 tarjeta verde `#27372b` vs `¿IMPUNES?` `#381c16` | 0,033 / 0,017 | 1,24:1 | 0,086 / 0,082 / **0,054** / 0,096 |
| s08 tarjeta verde vs madera `#634936` | 0,033 / 0,077 | 1,52:1 | 0,124 / 0,089 / 0,117 / 0,135 |
| s06 recta roja vs papel | 0,111 / 0,742 | 4,93:1 | 0,436 / 0,494 / 0,398 / 0,429 |
| s03 afiche rojo vs pared roja | 0,088 / 0,075 | 1,11:1 | 0,057 / **0,004** / 0,038 / 0,066 |
| Paleta: rojo `#b3261e` vs verde `#5e6b4e` | 0,111 / 0,134 | **1,15:1** | 0,191 / 0,108 / **0,064** / 0,221 |
| Paleta: rojo vs ocre `#c2a878` | 0,111 / 0,408 | 2,85:1 | 0,283 / 0,320 / 0,233 / 0,274 |
| Paleta: ocre vs papel `#ede4d3` | 0,408 / 0,782 | 1,82:1 | 0,184 / 0,194 / 0,182 / 0,180 |
| Paleta: ocre vs verde | 0,408 / 0,134 | 2,48:1 | 0,240 / 0,216 / 0,242 / 0,247 |

Referencia del skill: pares por debajo de ~0,06 en OKLab simulado dieron problemas; ~0,12 o más aguantaron. **Rojo y verde de la paleta son isoluminantes (1,15:1)**: bajo deutan quedan en 0,064. Eso es seguro mientras nunca se pongan como únicas señales; en este episodio no se usan juntos en la misma marca, salvo el caso de s08 (hallazgo H7).

## Rojo: dónde y cuántas veces aparece, y qué significa

Conteo sobre las hojas por escena y los stills. «Motor» = color que dibuja el código con `paleta.rojo` o un hex rojo; «imagen» = rojo de una ilustración.

| # | Momento · escena | Qué es | Origen | ¿Corrector / culpa / pérdida? |
|---|---|---|---|---|
| 1 | 0:12–0:20 · s00 | subrayado bajo las 3–4 pilas de monedas (la 4.ª más tenue) | motor (`TrazoRojo`) | **corrector (señalar el dato)** ✓ |
| 2 | 0:12 en adelante, en casi todos los rótulos · todo el video | filete o cuadrito rojo a la izquierda de cada tira y ficha | motor (`Rotulos.tsx`, `acento`) | gramática de la serie §1.3 (la ficha con su cuadrito rojo) ✓ |
| 3 | 0:24 · s00 | cubierta roja del libro (`obj-libro`) | imagen | objeto, no significado |
| 4 | 0:30–0:50 · s01 | lápiz rojo y marcas del corrector en las pruebas de imprenta | imagen | **corrector** ✓ |
| 5 | 0:54–1:00 · s01 | cubierta roja del libro | imagen | objeto |
| 6 | 1:14–1:26 · s02 | cubierta roja del libro (Cueto) | imagen | objeto |
| 7 | 1:28–1:56 · s03 | tres afiches `REFORMA AGRARIA` / `NACIONALIZACIÓN` / `UN PAÍS NUEVO` en `#a3322a` y carteles rojos de la pared | motor (`caja` con hex fijo) + imagen | **ninguno de los tres** ✗ (consigna del régimen) |
| 8 | 3:30–3:46 · s05 | tachado rojo sobre los lujos («se derrochó en lujos») | motor (`TrazoRojo`, `tachar`) | **corrector** ✓ |
| 9 | 4:16–4:28 · s06 | tres rótulos en rojo (`CADA PUNTO, UN DATO`, `A SIMPLE VISTA: RUIDO`, `LA RECTA…`) y la recta de regresión | motor (`mono` rojo) | **corrector / señalar el dato** ✓ |
| 10 | 4:52–5:12 · s07 | cubierta roja del libro | imagen | objeto |
| 11 | 5:30–6:28 · s07 | zona 1820–2000 (fondo `#421e1a`), 25 puntos rojos, bandas verticales rojas de 6:08 | motor (`GraficoNiveles`) | **culpa apagada** ✓ |
| 12 | 6:50–6:58 · s08 | `+ SU CIFRA` en salmón `#e3a18f` bajo cada época (×5) | motor | corrector aclarado (señala el dato que falta) ✓ con matiz |
| 13 | 7:14 · s08 | tarjeta `¿IMPUNES?` en `#381c16` | motor (`caja`) | **culpa apagada** ✓ (C3: IMPUNE) |
| 14 | 7:16–7:26 · s08 | cubierta roja del libro | imagen | objeto |
| 15 | 7:28–7:46 · s09 | acantilados rojizos de Huancavelica | imagen | paisaje (no se cuenta como acento) |

Resumen **medido** (conteo): 10 apariciones con significado del canal (1, 2, 4, 8, 9, 11, 12, 13 más el cuadrito de todos los rótulos), 5 cubiertas rojas del libro (objeto), **1 uso sin significado de la gramática: los afiches de s03**. Fuera de s03 el rojo no «aparece en todo»: ningún cuadro lleva dos rojos con significados distintos (C5 se cumple).

## Deriva de paleta entre escenas (medido sobre 125 cuadros)

| Escena | Y medio | Croma OKLab medio | % de píxeles a < 0,10 de la paleta |
|---|---|---|---|
| s00 | 0,061 | 0,039 | 39,9 |
| s01 | 0,185 | 0,039 | 61,6 |
| s02 | 0,140 | 0,035 | 67,0 |
| s03 | 0,158 | 0,042 | 77,3 |
| s04 | 0,104 | 0,024 | 83,4 |
| s05 | 0,123 | 0,043 | 56,5 |
| s06 | 0,222 | 0,037 | 66,8 |
| s07 | 0,051 | 0,026 | 76,6 |
| s08 | 0,050 | 0,037 | 39,5 |
| s09 | 0,165 | 0,031 | 75,8 |
| s10 | 0,011 | 0,005 | 99,5 |

Lectura: el croma medio es parejo (0,024 a 0,043) y el sesgo cálido también (a ≈ 0,007–0,021, b ≈ 0,021–0,036). **El grado de color único de Mesa funciona**: el azul de la piscina (s02) quedó en verde grisáceo `#7b8f81`, la ventana nocturna de Nueva York (s01) en `#424849`, el cielo de París en `#a5938f`; ningún azul saturado ni amarillo fuera del libro ocre de s06 (`#ce8e22`, a 0,083 del ocre). Las diferencias grandes son de **luminancia**, no de matiz.

Saltos de luminancia media en los cortes (medido, cuadro anterior → primero de la escena): 0:26 s00→s01 ×2,7 (0,079→0,212); 1:28 s02→s03 ×2,4; 3:48 s05→s06 ×2,1; 6:30 s07→s08 ×3,0 (0,013→0,039, ya en la oscuridad del gráfico); 7:28 s08→s09 ×3,0 (0,061→0,184).

## Hallazgos

### H1 · media · medido · 5:30–6:28 · s07 (gráfico de niveles, el pico del episodio)
La mitad colonia y la mitad república se distinguen solo por matiz: `#24221f` vs `#421e1a` = **1,08:1**, OKLab 0,062 normal, **0,015 en protan y 0,044 en deutan**. El límite 1820 está solo como una línea muy fina; no hay rótulo `COLONIA` / `REPÚBLICA` dentro del gráfico. Regla: nunca depender solo del color (WCAG 1.4.1); C1. El significado «aquí empieza el costo con culpa» pasa por el color de fondo.
Cambio: en `GraficoNiveles` (props `bandas` de la escena s07 en `escenas.json`) añadir dos rótulos mono sobre las zonas, `COLONIA` (a `x≈ 330` px) y `REPÚBLICA` (a `x≈ 905` px), en papel al 80 % (≈ 10:1 sobre ambas zonas); y subir la zona roja de `#421e1a` a `#5a2520` (Y 0,036; 1,30:1 contra la gris), con el borde 1820 a 2 px en `#c2a878`. No aclarar más: el rojo «no puede ser el fondo» (comentario del propio componente).

### H2 · media · medido · 5:30–6:28 · s07
Los 25 puntos rojos (`#b5281f`) sobre la zona roja (`#421e1a`) dan **2,30:1** (< 3:1 de una marca gráfica; 1,91:1 con la zona propuesta en H1). Los puntos se leen hoy por el anillo claro y por la línea blanca que los cruza (5,15:1), pero el punto aislado no.
Cambio: en `GraficoNiveles`, relleno del punto `#d8483a` (3,43:1 sobre `#421e1a`; 2,85:1 sobre `#5a2520`) y trazo papel `#ede4d3` de 2 px; o mantener `#b5281f` y subir el anillo a 2,5 px.

### H3 · media · medido · 0:02–0:20 · s00; 6:38–6:58 · s08
Texto chico en ocre directo sobre madera, sin cartela: `1820` y `2000` de la regla de s00 = **3,05:1**; `1750`, `1821`, `1840`, `1860` en s08 = **3,87 y 4,33:1** (`2000`: 5,38:1). Regla C1 (texto chico ≥ 4,5:1, mono 24 px). El cartón oscuro de las tiras sí cumple (8:1); estos años quedaron sin él, y la madera cambia de claridad de un punto a otro (`#433022` a `#6a5240`).
Cambio: `src/escenas/Mesa/Escena.tsx`, bloque `tipo === 'regla'`, la línea del año (`fontFamily: fuente.mono, fontSize: 24, color: ocre`): `color` pasa de `ocre` (`#c2a878`) a `#e0d2ac` (5,67:1 sobre `#5f4836`; 4,83:1 incluso sobre `#6a5240`). Alternativa: ponerle la cartela al 86 % como las demás.

### H4 · media · observado + inferido · 1:28–1:56 · s03
Rojo sin significado de la gramática: los tres afiches del régimen (`REFORMA AGRARIA`, `NACIONALIZACIÓN`, `UN PAÍS NUEVO`) están en rojo (`#a3322a`, hex fijo en `escenas.json`, no `paleta.rojo`) y el patio ya trae carteles rojos de la pared. No es corrector, ni culpa, ni pérdida (CLAUDE.md §1.3; C3). Además el afiche rojo se funde con los carteles rojos de la pared: **1,11:1**, 0,004 en protan. La excepción `paleta` declarada para s03 cubre el color de las ilustraciones, no estos tres rótulos. El texto sí pasa (6,17:1).
Cambio, a decidir por Gerson: (a) declarar en `excepciones` que el rojo de s03 es el rojo de propaganda del régimen (motivo y escena) y cambiar el hex a `paleta.rojo`; o (b) pasarlos al ocre `#c2a878` con letra `fondo` `#1c1b19` (7,51:1), que además deja el rojo libre para la pregunta final de la escena. Recomendación: (b); es lo que ya dice C8 para la sorpresa.

### H5 · media · inferido · todas las escenas (`escenas.json`, `excepciones`)
La excepción `paleta` para `s00`…`s09` («ilustraciones de Higgsfield y de la galería del Ep. 3, con un mismo grado de color») desactiva en la práctica el chequeo de paleta de `npm run validar` para todo el video, y se suma a otras tres. El grado sí unifica (ver deriva), pero la excepción debería cubrir las ilustraciones y no los colores del motor: las cajas de `s03` (`#a3322a`) y `s08` (`#26392f`, `#3b1f1a`) son hex sueltos fuera de la paleta (el verde de la tarjeta está a 0,202 de `#5e6b4e` y 2,16:1 más oscuro).
Cambio: partir la excepción en «imágenes» y mantener la comprobación de hex para `caja`/`barra`; o declarar los tres hex como constantes del episodio (`paleta.extra`).

### H6 · leve · medido · 0:12–0:20 · s00
Subrayado rojo (`#a3281e` renderizado) sobre madera `#523b2b`: **1,43:1** (1,59:1 con `#b3261e`). Es la firma del corrector y casi no contrasta, pero el dato se sostiene por la pila de monedas más clara (4 claras / 6 grises) y por la cifra de 7,86:1; por eso es leve. Regla: WCAG 1.4.11 / C7.
Cambio: `escenas.json` s00 `capas[7,9,11,13].color: "rojo"` (subrayado) a `#e0553f` y `grosor` +1 px (2,74:1), o aceptarlo como decorativo y decir que la señal es la luminancia de las monedas.

### H7 · leve · medido · 7:12–7:26 · s08 (pizarra de las cinco preguntas)
`¿IMPUNES?` (`#381c16`) contra las cuatro tarjetas verdes (`#26392f`): 1,22:1 de luminancia, **deutan 0,054, protan 0,082**; la tarjeta se distingue del resto casi solo por el matiz. Mitigante medido: la palabra va en tiza (11,83:1) y es la última de la fila; la identidad no depende del color. Rojo y verde de la paleta son isoluminantes (1,15:1): un daltónico ve cinco cartas iguales y una palabra distinta.
Cambio (opcional): contorno papel de 2 px al 60 % en la tarjeta `¿IMPUNES?` (`escenas.json` s08, `caja` color `#3b1f1a`), que la separa por forma y no por tinte.

### H8 · leve · medido + observado · 6:50–6:58 · s08
`+ SU CIFRA` está en un salmón `#e3a18f` que no es ni `rojo` ni ninguno de los tonos de la paleta (rojo aclarado para pasar C2: 5,90:1 sobre madera, correcto). El rojo puro sobre madera daría 2,6:1. Observado además que bajo la tira `II · 1821–1849` se transparenta un `SU CIFRA` fantasma (visible en el still 6:56, hacia x 600 / y 810): dos textos superpuestos.
Cambio: nombrar el salmón como `rojo_claro` en la paleta del episodio (`#e3a18f`) y adelantar el ocultamiento del texto de la época II (`escenas.json` s08, los `+ SU CIFRA`, `sale`). Pasar la superposición a la auditoría de composición.

### H9 · leve · observado · 4:30–4:46 · s06
Los libros `La deuda defraudada` (mostaza `#ce8e22`, 0,083 del ocre, más saturada) y `Banqueros en conflicto` (azul pizarra `#6c7c87`) introducen un acento amarillo saturado que no está en la paleta. C4 reserva el añil `#3E5C9E` para denunciantes; el azul pizarra apagado queda a 0,129 de ese añil, lo bastante lejos como para no confundirse, pero conviene no acercarlo.
Cambio: ninguno obligatorio; si se regenera la imagen, bajar la saturación del amarillo un 15 % (C5) y mantener el azul grisáceo.

### H10 · leve · medido · cortes de s00→s01, s02→s03, s05→s06, s07→s08, s08→s09
Saltos de luminancia media de ×2,1 a ×3,0 entre el último cuadro de una escena y el primero de la siguiente (0:26, 1:28, 3:48, 6:30, 7:28). En s07→s08 el cambio es de fondo negro a mesa de madera. Block: afinidad en exposición, contraste creciente; un salto de ×3 es un choque de exposición, no de significado.
Cambio: ninguno si el choque es la decisión (s02→s03 y s08→s09 coinciden con cambio de bloque); si no, alargar el fundido J/L de 12 a 18 cuadros en esos cuatro cortes (`escenas.json` `transicion_salida`).

### H11 · leve · observado · s00, s01, s02, s07, s08 (5 apariciones, ~75 s)
La cubierta roja del libro (5 escenas) lleva el mismo rojo de la culpa. Es el objeto que da identidad a la serie y «el libro como objeto que se corrige», pero por área es el mayor rojo del video fuera de s07. En 4:52–5:12 y 7:16–7:26 está en el mismo cuadro que un rótulo con filete rojo.
Cambio: no tocar la imagen (es la portada de la serie); al construir cuadros nuevos, no añadir más rojo mientras el libro esté visible (C5).

### H12 · leve · medido · 6:08–6:28 · s07
Las bandas verticales rojas (periodos de gobierno) sobre la zona roja usan alfa sobre `#421e1a`; entre bandas y zona la diferencia es de matiz y croma, no de claridad (observado en las hojas), y los nombres de gobiernos arriba (`VELASCO`, `FUJIMORI`…) son lo que las identifica. No se midió la razón por banda.
Cambio: ninguno si H1 incorpora rótulos de zona; si se quiere conservar bandas, alternar alfa 0,06 / 0,12 en vez de alternar matiz.

## Qué funciona y no debe tocarse

- **Cartelas oscuras al 86 %** (`TIRA` en `src/components/texto/Rotulos.tsx`: `#3b2a20`): todas las tiras medidas dan de 8 a 14:1 sobre madera, mar, calle y cielo. C1 cumplida donde se aplicó.
- **El rojo-corrector en su sitio:** subrayado de s00, lápiz de s01, tachado de lujos en s05, rótulos y recta de regresión en s06, zona de culpa de s07 y `¿IMPUNES?` apagado de s08. Ningún cuadro mezcla dos rojos con significados distintos.
- **Rojo de s06 sobre papel** (`#9b241b` renderizado, 5,95:1) y la recta (4,93:1): mide bien sobre papel; C2 pide rojo solo sobre papel o con letra clara, y aquí se cumple.
- **Salmón `#e3a18f` sobre madera** (5,90:1) como solución a C2 en `+ SU CIFRA`: correcto en contraste; solo falta nombrarlo (H8).
- **Grado de color único (Mesa):** croma 0,024–0,043 y sesgo cálido parejo; azul de la piscina y de Nueva York domados a grises verdosos; sombras marrón cálido (C9).
- **Gráfico de s07, lectura de la serie:** línea papel (12:1), ejes y números (≥ 7,7:1), leyenda (5,31:1) y el doble eje cualitativo/numérico. Los números no dependen del color.
- **Regresión de s06:** puntos tinta sobre papel (11,4:1) y recta roja: se lee en gris (4,93:1) y bajo los tres tipos de daltonismo (OKLab ≥ 0,40).
- **Pizarra de s08:** tiza `#d4d4cc` / `#e3e0d8` sobre las tarjetas oscuras (8,4 y 11,8:1); el orden de lectura y la palabra identifican cada carta, no el color.
- **Monedas de s00:** cuatro claras contra seis grises: la señal es de luminancia y sobrevive a cualquier simulación.
- **Pies, fichas y encabezados de s03, s04 y s08** (5,6 a 12,3:1).

## Cambios propuestos, resumen

| Hallazgo | Archivo / prop | Hex propuesto |
|---|---|---|
| H1 | `GraficoNiveles` (props de s07): rótulos `COLONIA` / `REPÚBLICA`, fondo de zona roja | `#5a2520`; borde 1820 `#c2a878` |
| H2 | `GraficoNiveles`: relleno y contorno del punto | `#d8483a` + trazo `#ede4d3` 2 px |
| H3 | `src/escenas/Mesa/Escena.tsx`, bloque `regla`, `color` del año | `#e0d2ac` |
| H4 | `escenas.json` s03, `caja` ×3 (`#a3322a`) | ocre `#c2a878` con letra `#1c1b19`, o declarar la excepción |
| H5 | `escenas.json` `excepciones` (paleta, s00–s09) | partir en «imágenes» y «hex del motor» |
| H6 | `escenas.json` s00, `capas[7,9,11,13].color` | `#e0553f` |
| H7 | `escenas.json` s08, `caja` `#3b1f1a` | contorno `#ede4d3` al 60 % |
| H8 | `escenas.json` s08 `+ SU CIFRA` | `rojo_claro` `#e3a18f` |
