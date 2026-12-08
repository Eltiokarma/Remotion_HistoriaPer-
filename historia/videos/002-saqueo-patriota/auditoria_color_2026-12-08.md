# Auditoría de color · Ep. 2 «Saqueo patriota» (2026-12-08)

Solo auditoría: no se tocó código, roadmap ni escenas. Método: 271 cuadros de `out/ep2-a/cuadros/` (960×540), 9 hojas (un cuadro de cada dos) y recortes ampliados. Contraste WCAG con las funciones del skill `teoria-del-color`. Dos tipos de medida:

- **Diseño**: el valor de color que escribe `animatic_escenas.py` o el motor, calculado exacto.
- **Cuadro**: muestreo del JPG. El texto fino y la compresión lo suavizan, así que el valor medido sale más bajo que el real y sirve de confirmación visual, no de cifra normativa.

Umbrales: texto ≥ 4,5:1, o ≥ 3:1 si es grande (≥ 24 px a 1080p); marcas y barras ≥ 3:1 contra lo adyacente.

## Veredicto

La paleta base es sana: papel sobre fondo 13,6:1 y ocre sobre fondo 7,5:1. Los textos de papel y de tinta sobre fichas pasan con holgura (tinta sobre papel 7–14:1). Hay un fallo sistemático y varios menores.

**El texto en rojo sobre fondo oscuro no se lee** (ver C1). El rojo de la paleta `#b3261e` sobre el fondo da 2,63:1, y sobre la cartela de texto (negro al 78 %) da 2,0 a 2,9:1. Está en 6 rótulos: `CONFISCADA`, «1 %», «≈ 5», «EL DOBLE», `IMPAGO` y la línea de Echenique. Son los datos que el rojo debía señalar. El rojo como señal está bien usado; lo que falla es su luminancia.

Uso del rojo: con sentido en casi todo, con dos reservas (C5 y C7). Los dos bandos (almagre `#7B2D18` y añil `#3E5C9E`) pasan contra el papel (7,46:1 y 5,15:1) y se distinguen entre sí aun en daltonismo (OKLab simulado ≥ 0,198). El problema de los bandos es de significado, no de contraste (C6).

## Paleta del episodio

Medida: `escenas.json` paleta y excepciones.

| Par | Contraste | Nota |
|---|---|---|
| papel / fondo | 13,64 | bien |
| ocre / fondo | 7,51 | bien |
| verde `#5e6b4e` / fondo | 3,02 | solo texto grande o marca |
| rojo `#b3261e` / fondo | **2,63** | falla como texto sobre oscuro |
| papel / rojo | 5,18 | bien (rótulo claro sobre barra roja) |
| papel / verde | 4,51 | justo; vale a 28 px (grande) |
| rojo / verde | 1,15 (deutan 0,064 en OKLab) | par casi isoluminante: se distingue solo por matiz |
| papel / almagre `#7B2D18` | 7,46 | bien |
| papel / añil `#3E5C9E` | 5,15 | bien |
| almagre / añil | Y 1,45; OKLab 0,22 (deutan 0,198, tritan 0,237) | se separan por matiz y sobreviven a la simulación |

## Tabla de hallazgos

Cuadro · escena · elemento · medida · falla · corrección. «Ep.» = del episodio (`animatic_escenas.py`). «Motor» = común a la serie (`src/` o `scripts/`).

| # | Cuadro | Esc. | Elemento | Medida | Falla | Corrección y dónde | Ámbito |
|---|---|---|---|---|---|---|---|
| C1a | t0007 | s01 | `CONFISCADA`, 46 px imprenta, rojo sobre cartela sobre la foto | Diseño: `#b3261e` sobre cartela ≈ `#3e2f23`: **1,96:1**. Cuadro: ≈ 1,7:1 | Texto grande, exige 3:1. La palabra que marca la culpa queda en penumbra | Subir el rojo del texto sobre oscuro a **`#ff6a5c`** (≈ 4,6:1 sobre `#3e2f23`; 5,1+ sobre `#1f1811`). No tocar la cartela. Ver C1-motor | Motor (+ Ep. línea 207) |
| C1b | t0199 | s06 | «HASTA **1 %** DE INTERÉS AL MES», énfasis rojo | Diseño: `#b3261e` sobre `#1f1811`: **2,68:1**. Cuadro: ≈ 1,5:1 (el «1 %» casi desaparece) | Texto normal (30 px maquina), exige 4,5:1; el dato clave se pierde | Igual: énfasis sobre cartela oscura en `#ff5a4d` o `#ff6a5c` (≥ 5:1). Opcional, `enfasis` con trazo papel. Buscar `"HASTA 1 % DE INTERÉS AL MES · SEGÚN QUIROZ"` | Motor (+ Ep. línea 879) |
| C1c | t0213–t0215 | s07 | «DICE 25 · VALE **≈ 5**», rojo | Diseño: **2,68:1** (cartela `#19120b`). Cuadro: ≈ 1,7:1 | La cifra que el rótulo quiere resaltar es la menos legible | Igual que C1b. Buscar `"DICE 25 · VALE ≈ 5"` | Motor (+ Ep. línea 916) |
| C1d | t0227 | s08 | «CASI **EL DOBLE** DE LO PRESTADO», rojo | Diseño: **2,68:1**. Cuadro: ≈ 1,7:1 | Igual | Igual. Buscar `"CASI EL DOBLE DE LO PRESTADO"` | Motor (+ Ep. línea 966) |
| C1e | t0269–t0271 | s09 | «ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES», 22 px maquina, `color="#b3261e"` fijo, sobre el velo de cierre | Diseño: **2,87:1** (velo `#18100b`). Cuadro: ≈ 1,9:1; lo más apagado de todo el episodio | Texto pequeño de 22 px, sobre fondo negro, a media luz | Cambiar a `#ff6a5c` (5,5:1+). Buscar `"ECHENIQUE RECIBIÓ 13 800 PESOS EN VALES"`, el `color="#b3261e"` literal (línea 1129). Dos líneas, centrado en la ficha | Ep. |
| C1f | t0119–t0121 (y cartel rotulado `IMPAGO`) | s03 | `IMPAGO · 1826`, `color="rojo"` 70 px, rot −5, `enfasis="IMPAGO"` | Diseño: `#b3261e` sobre cartela oscura ≈ 2,3:1 si va con respaldo | Misma familia; en los cuadros s03 aparece en gris azulado (la ficha, no el rótulo): confirmar al renderizar | Resolver con C1-motor. Buscar `"IMPAGO · 1826", 1320, 420` | Motor |
| **C1-motor** | — | todas | `Mesa/Escena.tsx`, bloque `c.tipo === 'texto'`: `colorDe('rojo')` devuelve `pal.rojo` y `respaldo` pone `rgba(20,16,12,.78)` | `#b3261e` sobre ese respaldo: **1,7:1 sobre foto clara, 2,2 a 2,9:1 sobre foto media/oscura** | La causa común de C1a–C1f: el rojo de la paleta es un rojo de papel (5,18:1 sobre papel), no de cartela oscura | En `src/escenas/Mesa/Escena.tsx` (`const color = colorDe(c.color, pal)` y `colorEnfasis`): si el texto lleva `respaldo` (o su fondo es oscuro), mapear `rojo` a un **`ROJO_SOBRE_OSCURO = '#ff6a5c'`** (≥ 4,5:1 sobre todo respaldo ≤ `#3e2f23`; 4,57 en el peor). Sobre papel claro se queda `#b3261e` (4,2 a 5,2:1). Añadir el token a `src/estilo/` y usarlo también en `GraficoNiveles` (ya usa `#d8483a`: 4,1:1 sobre `#1f1811`, subirlo a `#e8584a` = 4,95:1) | **Motor** |
| C2 | t0053–t0061 | s01 | Franja superior gris «SEGÚN EL FOLLETO» (cortada por el borde derecho) | Cuadro: texto gris `#bcb5a6` sobre `#595650`: **≈ 3,6:1**, texto pequeño | Bajo 4,5:1 y cortado: se lee a medias | Texto en `#ede4d3` sobre `#3a3733` (≈ 9:1) y revisar que el rótulo no se salga del cuadro. Buscar `"SEGÚN EL FOLLETO"` en `animatic_escenas.py` | Ep. (rótulo) / Motor (franja) |
| C3 | t0017–t0019 | s01 | Fichas y notas atenuadas del corcho («POR SUS CLARAS FALENCIAS…») mientras entra San Martín | Cuadro: texto `#443f36` sobre `#a8a298` ≈ 4,1:1; las fichas fantasma (figuras, sobres) a 1,3–1,5:1 | Las notas atenuadas pasan por poco y son diminutas (~11 px); las figuras fantasma son decorado (aceptable) | Subir la opacidad mínima de la atenuación para notas con texto a 0,8 (hoy ≈ 0,55). Si se quiere atenuada de verdad, que el texto no sea el dato que se necesita leer. Buscar el parámetro de atenuación del corcho en `Corcho.tsx` (`atenua`) | Motor |
| C4 | t0073–t0075 | s02 | Ficha de Tudor atenuada junto a la de Bolívar (la ficha pasa a segundo plano) | Cuadro: etiqueta del pie ≈ 1,5:1 (marrón sobre marrón) | Atenuada hasta ilegible; el nombre ya salió en cuadros anteriores, así que se tolera | Si el nombre aún debe leerse, mínimo 0,75 de opacidad en la etiqueta del pie | Motor |
| C5 | t0103–t0105; t0123–t0127 | s03/s04 | Barras `LO QUE DEBE: 100` (`#7B2D18`) / `LO QUE RECIBE: 75` (`#5e6b4e`); `SE QUEDA EN LONDRES` / `LLEGA AL PERÚ` | Diseño: papel sobre almagre 7,46:1; sobre verde **4,51:1** (28 a 34 px: pasa como grande). Rojo/verde: Y 1,15–1,65; deutan 0,064–0,100 | Pasa, pero el verde está al límite y las dos barras solo se distinguen por matiz. Los rótulos las distinguen, por eso no es grave. Cuadro: la barra verde entra translúcida y mide 2,7:1 un momento | Subir el texto sobre verde a `#f6efe0` (≈ 5,3:1) o oscurecer el verde de la barra a `#546044` (papel 5,4:1). Líneas 192, 517, 600, 912: `"#5e6b4e"`. Mantener los rótulos | Ep. |
| C6 | t0099–t0105 y otros | s03, s06, s08 | **Colisión de colores de bando**: almagre `#7B2D18` se usa como relleno de barras de deuda (líneas 191, 516, 599, 1017), de la tira `ADENTRO · EL PERÚ` (línea 273) y de la barra de la década; añil `#3E5C9E` en la tira `AFUERA · LONDRES` (línea 272) y `CORRECTA` (línea 1075) | No es contraste: es significado. DIRECCION_EXPEDIENTE §17.4 reserva almagre = **investigado** y añil = **denunció**; el Acta dice «ningún sello va en azul ni en almagre» | El espectador aprende que almagre = robó y añil = denunció; aquí significan «deuda de adentro» y «deuda de afuera». Se lee `AFUERA · LONDRES` en añil como si Londres denunciara. Es el conflicto de significado más serio del color | Declararlo en `escenas.json` → `excepciones` (regla `paleta`, ya cubre bandos) con motivo, **o** cambiar: deuda → `#6b5332` (ocre oscuro, ya usado en la línea 911; papel sobre él 5,72:1); `AFUERA` → `#3a6a78` (el teal de `CARRIL_M`, línea 672). Recomendado cambiar | Ep. |
| C7 | t0241–t0243 | s08 | Barras de gasto, 41 % (almagre) y 139 % (rojo vivo `#b3261e`) sobre papel gris de escritorio | Cuadro: barra 41 % `#7e3c25` vs gris `#7a736c` = 1,76:1; barra 139 % `#a42b21` = 1,5:1 | Barras (marcas) bajo 3:1 contra el fondo; la lectura sigue por los rótulos blancos y la longitud, así que no es grave. Además la barra 41 % usa almagre (bando, ver C6) | Oscurecer el fondo gris del escritorio de la cuenta (`#6e6862` → `#4a4640`, y las barras suben a ≥ 3:1) o añadir un borde `#1c1b19` de 3 px a las barras. Buscar `rect(665, 470, 410, 90, "#7B2D18"` y `rect(1155, 650, 1390, 90, "#b3261e"` | Ep. |
| C8 | t0211–t0215 | s07 | Barra `25 EN PAPELES` (`#b3261e`) junto a `75 · EL RESTO` (verde) | Rojo/verde Y 1,15; deutan 0,064 | Solo por matiz. Cada una lleva su rótulo, así que se entiende sin color | Aceptable. Si se quiere asegurar: borde papel de 2 px entre las dos barras, o 6 px de separación (líneas 912–913) | Ep. |
| C9 | todos los cuadros con corcho | s01–s09 | Rojo de `filete` en 20 tiras de texto (`filete="#b3261e"`: VIRREINATO, BILLETE, PLATA PIÑA, PREFECTO, PECULADO, SOBORNAR, SOMB1…) | Recuento: 20 tiras con filete rojo, 4 con otro color, de ~80 piezas | Regla §1.3: «si el rojo aparece en todo, ya no significa nada». Tiras de definición (`VIRREINATO =`, `PREFECTO =`, `PECULADO =`, `BILLETE =`, `PLATA PIÑA =`) llevan rojo y no son culpa ni corrección | Las definiciones (`texto="X = …"`) con filete **`#c2a878` ocre** (el ocre es «lo que se logró / lo que se sabe»); el rojo, solo en tiras de culpa (SOBORNAR, SOMB1, TAPAR EL SAQUEO, EXPROPIAN). Ver `Mesa/Escena.tsx` línea 99: `e.filete ? … : pal.rojo`; el **valor por defecto** debería ser ocre para clase `concepto`. Líneas 248, 454, 702, 751, 1038 | Motor (default) + Ep. |
| C10 | t0033, t0133, t0185, t0239 | s01/s04/s05/s08 | Pastilla oscura «SEGÚN ALFONSO W. QUIROZ…», «LA CUENTA DE QUIROZ» | Cuadro: texto `#c9c0b7` sobre `#241b12`: **9,4:1**; pastilla ocre sobre gris 4,3:1 (t0239) | Bien. La de t0239 (`EL GASTO DEL ESTADO = 10`, fondo `#4a4034`, texto ocre) queda justa | Texto de t0239 a `#cbb488` (5,0:1 sobre `#4a4034`, ya es la cifra del A7) | Ep. |
| C11 | varios | todas | Regla de la línea de tiempo: etiquetas de año (`1800`, `1822`, `1826`…) en ~9 px | Cuadro: tinta `#3a2a1a` sobre papel `#d8d0be` ≈ 9:1 de contraste; tamaño ~9 px | Contraste bien, tamaño ilegible a pantalla de teléfono; los chips ocre de fecha (`1823`, `1849`) ≈ 4,5:1 (`#8a6c2a` sobre `#d9b95a`) | No es color. Aviso para la revisión de composición: subir a 14 px mínimo | Motor |
| C12 | t0067, t0099, t0171, t0195 | s02/s03/s06 | Rótulos blancos o papel sobre fotos (LA PLATA DEL GOBIERNO, BONO = PAPEL DE DEUDA, ABONO RICO, ESTADO (DUEÑO)) | Cuadro: 4,9 a 10,9:1; el respaldo oscuro al 78 % cumple | Bien. El respaldo protege el texto sobre foto | Sin cambio | — |

## Sobre el rojo: dónde aparece y si tiene sentido

Recuento aproximado sobre las 9 hojas (un cuadro de cada dos).

| Uso del rojo | Cuadros | ¿Tiene sentido? |
|---|---|---|
| Pestaña `INVESTIGADO`/`ACUSADO` de ficha y marco de foto (almagre) | ~90 cuadros del corcho | Sí: es el bando del §17.4 y viene con la palabra |
| Sello `EXPULSADO`, `RECOMPENSADO`, `SIN PENA REGISTRADA`, `ARREGLADO` | t0051, t0081, t0187, t0247, t0261 | Sí; pero §Acta dice que `#b3261e` es solo de IMPUNE. Los sellos de estos cuadros van en tinta negra: bien |
| Filete rojo en tiras y fichas | ~40 cuadros | **Excesivo** (C9): 20 tiras, de las cuales ~7 son definiciones |
| Flechas rojas (Despojo, soborno, impuesto, dinero) | t0113, t0115, t0151, t0187, t0231 | Sí: dinero robado y soborno son culpa (§8 de la dirección). Dudosa: t0113 (el Congreso aprueba el préstamo, flecha roja a Riva-Agüero): es una aprobación, no un robo; mejor flecha de «cargo» |
| `CONFISCADA`, `IMPAGO`, énfasis `1 %`, `≈ 5`, `EL DOBLE`, `RECIBIÓ 13 800` | t0007, t0119, t0199, t0213, t0227, t0269 | Sí (señalar el dato / la culpa). Fallan en legibilidad (C1) |
| Barras `LO QUE DEBE`, `25 EN PAPELES`, barra 139 % | t0103–t0105, t0211–t0215, t0241 | Sí (deuda inflada / culpa); la de `LO QUE DEBE` es almagre y choca con el bando (C6) |
| Rojo apagado para una pérdida | t0243 (desenfocado), barras tenues | Sí: coincide con §4 (rojo apagado) |
| Gato azul y cuervo | t0011, t0251, t0269 | Fuera del rojo; el azul ultramar del gato queda lejos del añil (`#3E5C9E`) |

No encontré rojo ornamental ni rojo sin ninguna lectura de corrector o culpa, salvo C9 (definiciones con filete rojo) y t0113.

## Orden de corrección

Graves (cambian lo que se lee):

1. **C1-motor**: añadir el rojo claro sobre oscuro en `src/escenas/Mesa/Escena.tsx` (un token, un cambio) y reemplazar el `#b3261e` literal de la línea 1129. Resuelve seis rótulos de golpe.
2. **C6**: decidir entre declarar la excepción o separar los colores de «deuda» y «afuera» de los de los bandos. Es una decisión de dirección: pasa a Gerson.

Medios: C9 (filete rojo por defecto → ocre en definiciones), C2 (franja gris cortada), C7 (barras sobre gris).

Menores: C3, C4 (atenuación), C5, C8, C10, C11.

## Limitaciones

- Las cifras de «cuadro» salen de JPG a 960×540: el texto fino sale hasta 1 punto más bajo que lo real. Todas las decisiones de corrección se apoyan en la cifra de diseño.
- Se miró un cuadro de cada dos (136 de 271). Los cuadros impares no se contactaron salvo recortes puntuales.
- No se midió t0257 (negro de transición) ni los rótulos de t0137 ni t0171, cuyas cajas no acertaron en el muestreo.
- No se renderizó nada.
