# sh03 V3 · Plan de animación (silla ANIMACIÓN)

Short vertical 1080 × 1920 a 30 fps del Ep. 1. Anclado a la **voz final** (commit a537fef): `voz/sh03_v3_voz.mp3`,
179,304 s = **5379 cuadros (0–5378)**, palabras de `voz/palabras.json` (Scribe) y golpes de `voz/tiempos.json`. Las frases
0–32 no cambiaron respecto de la toma anterior; el remate (desde «Cayó enfermo en Acapulco», 159,42) está anclado a los
tiempos nuevos, con 0,94 s de aire antes de «Por tan solo» (173,56 → 174,50). **Nada de este plan es provisional.**

Nada se renderiza en esta silla. Las imágenes son SVG por código: no hay imágenes de IA.

**Qué pidió Karma** (palabra por palabra): «intentemos tener algo bien animado. Repetir lo de sacar un frame cada 3 segundos
e intentar de que se mantenga la fluidez en la explicación por cada oración. Si se puede, o si tiene que ser por cada 2 o 3
oraciones, normal, pero que sea fluido. Debes asesorarte con el skill SVG para generar contenido preciso.» Y antes, de la
V3 rechazada: «pobremente animado… no sé dónde poner el ojo… se dibuja y se dibuja y se sigue dibujando».

**Respuesta de diseño en cuatro reglas** (todas medibles):

1. **Un cambio visible cada ≤ 3 s.** 110 beats en 179,3 s (uno cada 1,63 s de media). Contando las llegadas de cámara, el
   tramo más largo sin cambio es **2,94 s** (137,40–140,34, con la cámara subiendo) y el más largo con cámara quieta y
   tinta quieta es **2,80 s** (116,60–119,40). Fuera del cómputo quedan el silencio deliberado (129,84–132,18, 2,34 s) y el
   fundido del bucle.
2. **Un solo foco por beat**, con su señal escrita en la tabla (lo que se traza, cae, se enciende o recibe la flecha). La
   tinta no «se sigue dibujando»: el mundo es **un solo árbol** (corona → virrey → corregidor → fila) que se arma una vez y
   después solo se **enciende, se atenúa, se recorre y se marca**. De las 110 acciones, unas 40 son trazos nuevos; el resto
   cambia valor, mueve una flecha o escribe un rótulo.
3. **Nada aparece antes de que la voz lo nombre.** La etiqueta del precio cuelga en blanco y «250 000 pesos» se escribe
   con la voz (4,50–5,84); «Lima» se rotula en 17,22 (no en 1,33 como en el bloque 1 b); el nombre «conde de Cañete» aparece
   por primera vez en 136,58, cuando la voz lo dice; la ficha 1 dice «un comerciante, 1696».
4. **Cada oración tiene su imagen**, o 2–3 oraciones comparten una que **evoluciona** (la fila de tributarios de 37,18 a
   55,52; el libro de 111,68 a 129,84). Las pausas largas son de la imagen: en cada una se mueve la cámara (viaje) o la
   imagen queda quieta para leer.

---

## 1. Tabla de beats de todo el short

Convenciones: cuadro = round(s × 30). «Rótulos (encendidos)» cuenta las piezas con texto encendidas en pantalla después del
beat (las etiquetas con precio o título cuentan). Pesos de `direction/easings.ts`; tokens de `tinta/tiempos.ts` (micro 4 c,
corto 6, medio 10, largo 14, paso 27, pasoAncho 36). Encuadres y velocidades en §4. Las señales de sonido son las de
`voz_trabajo.txt` (la silla de SONIDO manda sobre ellas; aquí solo se anclan).

Topes que se cumplen en toda la tabla: ≤ 2 rótulos nuevos en el mismo beat; ≤ 4 encendidos; ≤ 6 piezas con texto visibles
(las atenuadas cuentan como visibles).

### Tramo A · El mapa y el precio (P1, 0–14,78 s) · bloque 1 (se rehace)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| A1 | 0,00 · c 0 | (cuadro 0) · «Perú,» 0,10 | El mapa del virreinato con la cartela y el anillo de Lima, sin nombre. Quieto | La cartela · único texto | «Virreinato del Perú» (1) | E0 quieta | Música: bajo, sin pulso |
| A2 | 0,20 · c 6 | «1696» 0,94 | Acercamiento ×2,1 alrededor de Lima (`solemne`, 68 c, hasta 2,47) | El anillo de Lima · todo converge en él | — | E0 zoom (bloque 1 b, 948 px/s medido) | — |
| A3 | 0,94 · c 28 | «1696» 0,94 | El disco cae en la regla de la cartela (`tenso`, toca en c 29) y la línea se traza | El disco · cae | — | zoom | **tic** c 29 |
| A4 | 1,26 · c 38 | «1696» (sigue) | «1696» se escribe bajo el disco (máquina) | La cifra | «1696» (2) | zoom | — |
| A5 | 2,40 · c 72 | (fin de «1696» 2,54) | El anillo de Lima se abre en medallón: radio 22 → 600 px en 36 c (`natural`), centro de Lima al sillón. Dentro, Lima y el sillón con la etiqueta **en blanco**. Fuera, el mapa se apaga al papel en 24 c (`lineal`) | El borde del medallón · es lo único que avanza | sale la cartela con «1696» (0) | quieta (el medallón es máscara, no cámara) | — |
| A6 | 3,32 · c 100 | «comerciante» 3,32 | El comerciante se dibuja a la izquierda del sillón (`natural`, 12 c); la bolsa llena se asienta 3 c después | El comerciante · trazo que se cierra | «un comerciante» en 3,88 (1) | E1 quieta | — |
| A7 | 4,50 · c 135 | «250» 4,50 · «pesos» 5,54 | La flecha de plata hueca sube en arco de la bolsa a la etiqueta (`pesado`, 27 c); «250 000 pesos» se escribe en la etiqueta con la voz (4,50–5,84); en «pesos» la bolsa se desinfla (`natural`, 10 c) y la etiqueta se mece una vez | La punta de la flecha · aterriza en la etiqueta | la etiqueta recibe su texto (2) | E1 quieta | **bolsa sorda** en 5,54 |
| A8 | 6,30 · c 189 | «virrey» 6,30 | El asiento vacío sube de sombra a luz (`natural`, 10 c) | El asiento · luz | «virrey» bajo el sillón (3) | E1 quieta | — |
| A9 | 7,30 · c 219 | «Pagar» 7,30 · «lógica» 8,84 | La cámara se abre un poco y baja: aparece papel y chacras debajo del sillón (aire donde va a estar «abajo»). Tinta quieta | El hueco de abajo · aire en la dirección del próximo movimiento | — | **E1 → E1b**, `natural`, 46 c (313 px/s) | — |
| A10 | 10,60 · c 318 | «esperaba» 10,60 | Junto a la bolsa vacía se traza una bolsa punteada del mismo tamaño (`ligero`, 10 c), sin cifra | La bolsa punteada · lo único nuevo | — | E1b quieta | — |
| A11 | 12,50 · c 375 | «y más» 12,50 | La bolsa punteada crece un tercio (`natural`, 10 c) | La bolsa punteada · crece | — | E1b quieta | — |
| A12 | 14,44 · c 433 | «abajo» 14,44 | Del pie del sillón el tronco (rama de 4 px) baja y se detiene en el borde del cuadro (`pesado`, 14 c): la promesa | La punta del tronco · sale del cuadro | — | E1b quieta | — |
| A13 | 14,78 · c 443 | **pausa 1,5 s** (14,78–16,34) | Sale «un comerciante» (`micro`). La cámara se abre al piso de arriba: el sillón en Lima con aire encima (para la corona) | El sillón · centro del cuadro que se abre | sale «un comerciante» (2) | **E1b → E2**, `solemne`, 55 c (760 px/s) | Música: sube a presente, sin cadencia |

### Tramo B · Arriba: el virrey y las dos formas (P2, 16,34–25,42 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| B1 | 17,22 · c 517 | «Arriba» 16,34 · «Lima» 17,22 | «Lima» se escribe sobre la ciudad, junto al palacio (Fell itálica) | El nombre de la ciudad | «Lima» (3) | E2 quieta | — |
| B2 | 19,68 · c 590 | «rey» 19,68 · «España» 19,92 | Arriba del sillón se dibuja la corona, más chica y en medio (`natural`, 12 c); una rama baja de la corona al respaldo (`ligero`, 10 c): gobierna en su nombre | La corona · trazo que baja al sillón | «rey de España» en 19,92 (4) | E2 quieta | — |
| B3 | 21,24 · c 637 | «cargo» 21,24 | Salen a la vez «Lima» y «rey de España» (`micro`); a la derecha del sillón se clavan dos chinches en el papel, vacías | Las dos chinches · el lugar que se anuncia | salen 2 (2) | E2 quieta | — |
| B4 | 23,26 · c 698 | «una» 23,26 (de «más de una forma») | **Ficha 1** se clava en la chinche de arriba (`tenso` + `impacto` 0,025) | La ficha · cae | «Comprado a la Corona · un comerciante, 1696» (3) | E2 quieta | **ficha 1** en 23,26 |
| B5 | 23,80 · c 714 | **pausa 1,6 s** (23,80–25,42) | **Ficha 2** se clava debajo (`tenso` + `impacto` 0,025). Nada más se mueve: se leen | La ficha 2 · cae; después, quietud para leer | «Premio por servir al rey · Castelldosrius, 1702» (4) | E2 quieta | **ficha 2** en 23,80. Música presente y quieta |

### Tramo C · Debajo: el corregidor y el tributo (P3, 25,42–59,22 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| C1 | 25,42 · c 763 | «Debajo» 25,42 | Salen «virrey» y la etiqueta queda (objeto). El tronco termina de bajar desde el borde y la cámara va con su punta (un solo gesto); el contorno del corregidor se anuncia punteado al final | La punta del tronco · trazo que avanza | sale «virrey» (3: etiqueta y fichas, que salen por arriba) | **E2 → E3**, `solemne`, 97 c (927 px/s) | — |
| C2 | 28,16 · c 845 | «corregidor» 28,16 | El corregidor se dibuja al pie del tronco, con su vara y su papel en la mano (`natural`, 10 c) | El corregidor · el tronco termina en su cabeza | «corregidor» (1) | E3 quieta | — |
| C3 | 30,46 · c 914 | «rey» 30,46 | En la perilla de la vara aparece la corona chica, la misma de arriba (`ligero`, 6 c) | La perilla · rima con la corona | — | E3 quieta | — |
| C4 | 30,90 · c 927 | «provincia» 30,90 | El contorno de la provincia se traza alrededor (sombra, 5 px, con cinta de lavado 3; dos plumas desde arriba, `ligero`, 20 c) | El contorno · da la vuelta y se cierra | — | E3 quieta | — |
| C5 | 32,32 · c 970 | «juez» 32,32 | Bajo «corregidor» se escribe la segunda línea | La definición | «juez y autoridad del rey» (2) | E3 quieta | — |
| C6 | 32,96 · c 989 | «castigaba» 32,96 | Sobre el papel de su mano cae un sello de tinta (`tenso` + `impacto` 0,025): la sentencia | El sello · cae | — | E3 quieta | — |
| C7 | 34,34 · c 1030 | «desterrar» 34,34 | Desde dentro del contorno, una línea punteada sale por un hueco del borde y termina en punta de flecha afuera (`ligero`, 12 c) | La punta · cruza el borde | — | E3 quieta | — |
| C8 | 35,48 · c 1064 | «Y abajo de todo» 35,48 | Tinta quieta; la cámara baja a la provincia vacía | El aire de abajo | — | **E3 → E4**, `solemne`, 58 c (929 px/s) | — |
| C9 | 37,18 · c 1115 | «indio» 37,18 · «adulto» 37,82 | La fila de 7 hombres adultos se asienta de izquierda a derecha, retrasos que se acortan (0, 5, 9, 13, 16, 19, 21 c), `natural` con `asienta()` | La fila · la cascada corre en el sentido de lectura | — | E4 quieta | — |
| C10 | 39,06 · c 1172 | «tributo» 39,06 | Sobre la fila, del nudo a la mano del corregidor, se traza una flecha de plata hueca (`natural`, 14 c) | La punta · llega a la mano | «tributo» (3) | E4 quieta | — |
| C11 | 40,70 · c 1221 | «rey» 40,70 | Junto a «tributo» aparece la corona chica (`ligero`, 6 c): es del rey | La corona · tercera vez | — | E4 quieta | — |
| C12 | 42,74 · c 1282 | «pueblo vencido» 42,74 | Bajo los pies de la fila se traza el suelo de la provincia, con surcos de chacra (`natural`, 24 c). Las figuras no se mueven: de pie, enteras, erguidas; el alto varía ±5 % entre ellas (Karma, 2026-12-12: personas distintas, no clones) | El suelo · trazo lento bajo la fila | — | E4 quieta | Música baja, sin acentos |
| C13 | 45,32 · c 1360 | «4» 45,32 · «9» 45,68 · «año» 46,62 | La cifra se escribe con la voz; nada más se mueve | La cifra | «4 a 9 pesos al año» (4) | E4 quieta | — |
| C14 | 48,10 · c 1443 | «cobraba» 48,10 | De cada cabeza corre un hilo fino de sombra al nudo, el del centro primero (`ligero`, 10 c, 2–3 c entre hilos) | El nudo · todos convergen | — | E4 quieta | — |
| C15 | 49,48 · c 1484 | «esa plata» 49,48 · «subir» 50,56 | Salen «juez…» y «4 a 9…» (`micro`). La flecha de plata sigue subiendo por el tronco y la cámara se abre con su punta a la escalera entera (un gesto) | La punta de la flecha · sube | salen 2 (2) | **E4 → E5**, `solemne`, 108 c (856 px/s) | **brillo continuo** de plata, sube con las flechas |
| C16 | 51,22 · c 1537 | «cajas reales» 51,22 | Junto al sillón, en Lima, se dibuja el arca de las cajas reales con la corona en el frente (`natural`, 12 c): el destino se anuncia | El arca · destino | «cajas reales» (3) | E5 quieta desde 53,08 | — |
| C17 | 53,08 · c 1592 | «rey» 53,08 | La punta llega al arca; la corona del frente sube de medio a luz (`natural`, 8 c) | La corona del arca · luz | — | E5 quieta | el brillo **llega** con «rey» |
| C18 | 55,26 · c 1658 | «libro» 55,26 | A la derecha del corregidor sale una rama corta y en su nodo se dibuja el libro, cerrado (`natural`, 12 c) | El libro · rama que lo saca de la mano | — | E5 quieta | **pluma** sobre papel |
| C19 | 55,52 · c 1666 | **pausa 0,8 s** (55,52–56,36) | Quietud. Salen «corregidor» y «tributo» (`micro`) | El arca y la flecha entera | salen 2 (2) | E5 quieta | Música: se retira el pulso; nota tenida |
| C20 | 56,76 · c 1703 | «camino» 56,76 | La flecha se adelgaza al pasar por el tronco: salen siete hilos de la fila y al arca llegan cuatro, más delgados; los otros tres se desvanecen en una sombra a media altura, sin marcar dónde (`ligero`, 30 c). Sin rojo | El adelgazamiento · a media altura | — | E5 quieta | el brillo se adelgaza, sin golpe |
| C21 | 58,90 · c 1767 | «parte» 58,90 | Quieto: arriba llega menos de lo que sale abajo | El hueco a media altura | — | E5 quieta | — |

### Tramo D · El corregimiento también se vendía (P4, 59,98–75,50 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| D1 | 60,68 · c 1820 | «corregidor» 60,68 | El corregidor sube de medio a su valor; el resto del árbol al 60 % (`natural`, 10 c) | El corregidor · luz | — | E5 quieta | Música baja, sin pulso |
| D2 | 62,16 · c 1865 | «vendía» 62,16 | La etiqueta gemela cae sobre el corregidor: misma forma, hilo y ángulo que la del sillón, **en blanco** (`tenso` + `impacto` 0,05) | La gemela · cae y rima con la de arriba | gemela en blanco (3) | E5 quieta | **etiqueta**, papel suave |
| D3 | 63,56 · c 1907 | «1678» 63,56 | En la gemela se escribe «desde 1678» con la voz | La fecha | la gemela recibe «en venta desde 1678» | E5 quieta | — |
| D4 | 65,52 · c 1966 | «Corona» 65,52 | De la corona baja una línea punteada fina hasta la gemela (`ligero`, 14 c): quien vende | La línea · baja de la corona | — | E5 quieta | — |
| D5 | 67,56 · c 2027 | «criollos» 67,56 · «ricos» 68,04 | Junto a la gemela se asienta una bolsa llena, dos tercios de la del comerciante (`natural`, 10 c) | La bolsa chica · rima de la de arriba | «criollos ricos» (4) | E5 quieta | — |
| D6 | 69,68 · c 2090 | «nacidos» 69,68 | Segunda línea del mismo rótulo | La glosa | «nacidos en América» (misma pieza) | E5 quieta | — |
| D7 | 71,66 · c 2150 | «compraba» 71,66 | Flecha de plata de la bolsa chica a la gemela (`natural`, 14 c); la bolsa se desinfla al llegar | La punta · llega a la gemela | — | E5 quieta | — |
| D8 | 73,10 · c 2193 | «recuperar» 73,10 | Junto a la bolsa chica, su bolsa punteada (`ligero`, 10 c) | La bolsa punteada · rima con A10 | — | E5 quieta | — |
| D9 | 74,98 · c 2249 | «provincia» 74,98 · **pausa 1,0 s** (75,50–76,58) | Salen «criollos…» y «cajas reales» (`micro`). La cámara baja a la fila, con la tinta quieta: la pausa es el viaje | La fila que entra por abajo | salen 2 (2: gemela, etiqueta fuera de cuadro) | **E5 → E6**, `solemne`, 88 c (937 px/s), llega en 77,90 | Música: subida sin cadencia, corta |

### Tramo E · Los exentos y la fuerza (P5, 76,58–96,88 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| E1 | 77,90 · c 2337 | «incluso» 77,70 | La cámara frena sobre la fila de 7 con aire a la derecha | La fila | — | E6 quieta | — |
| E2 | 78,92 · c 2368 | «eximía» 78,92 | A la derecha de la fila, separados 24 px, se trazan cuatro lugares vacíos en punteado de luz (`ligero`, 3 c entre ellos) | Los lugares vacíos · lo único nuevo | — | E6 quieta | — |
| E2b | 81,22 · c 2437 | «no tenían que pagar» 81,22 | Sobre los cuatro lugares se escribe el rótulo; los hilos que irían de esos lugares al nudo quedan sin trazar | El rótulo | «exentos por ley» (2) | E6 quieta | — |
| E3 | 83,22 · c 2497 | «menores» 83,22 · «18» 83,68 | En el primer lugar se asienta un muchacho (luz, 0,78 del alto de un adulto) | El muchacho | tira «menores de 18» (3) | E6 quieta | Música baja y pareja |
| E4 | 84,72 · c 2542 | «mayores» 84,72 · «55» 85,38 | En el segundo, un anciano con bastón, apenas inclinado | El anciano | la tira suma «· mayores de 55» | E6 quieta | — |
| E5 | 87,22 · c 2617 | «discapacidad» 87,22 | En el tercero, un hombre con muleta, de pie | El hombre con muleta | la tira suma «· con discapacidad» | E6 quieta | — |
| E6 | 88,58 · c 2657 | «caciques» 88,58 | En el cuarto, un cacique con su vara de mando | El cacique | la tira suma «· caciques» | E6 quieta | — |
| E7 | 90,02 · c 2701 | «comunidad» 90,02 | De los cuatro exentos suben hilos al nudo, como los de los adultos (`ligero`, 2 c entre hilos) | Los hilos · los exentos también pagan | — | E6 quieta | — |
| E8 | 92,00 · c 2760 | «pagar» 92,00 | Sobre un adulto del medio (el 4.º) aparece su hilo **vacío**: solo el contorno punteado, sin llegar al nudo (`ligero`, 8 c) | El hilo punteado · el único vacío | — | E6 quieta | — |
| E9 | 94,14 · c 2824 | «amenazas» 94,14 | Arriba, la vara del corregidor se inclina hacia la fila (`pesado`, 18 c) y su sombra se alarga sobre el suelo, hasta los pies de ese adulto | La sombra de la vara · se acerca | — | E6 quieta | **ninguno** |
| E10 | 95,44 · c 2863 | «fuerza» 95,44 | La punta de la vara toca el **suelo** delante de sus pies (contacto, sin rebote); en ese cuadro el hilo punteado se llena (`tenso`, 5 c) y llega al nudo. Nadie cae, nadie se mueve | El hilo que se llena | — | E6 quieta | **ninguno** |
| E11 | 95,80 · c 2874 | **pausa 1,0 s** (95,80–96,88) | La vara vuelve a su lugar (`natural`, 10 c); salen «exentos por ley» y la tira (`micro`) | Quietud de la fila | salen 2 (1: gemela, a valor medio) | E6 quieta | — |

### Tramo F · La revisita y las dos cuentas (P6, 96,88–126,62 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| F1 | 97,02 · c 2911 | «fines» 97,02 · «década» 97,54 | Arriba (capa de pantalla) vuelve la regla de tinta desde el disco de 1696; un marcador recorre la línea hasta fines de la década de 1720 (`solemne`, 30 c) y una llave cubre 1725–1730 | El marcador · recorre los años | — | E6 quieta | — |
| F2 | 98,10 · c 2943 | «1720» 98,10 | Bajo la llave se escribe la fecha | La fecha | «fines de la década de 1720» (2) | E6 quieta | **tic** en la llave |
| F3 | 100,32 · c 3010 | «Castelfuerte» 100,32 | Bajo la regla se clava la ficha del virrey (`tenso` + `impacto` 0,025) | La ficha · cae | «virrey Castelfuerte · 1724-1736» (3) | E6 quieta | **ficha** |
| F4 | 101,56 · c 3047 | «militar estricto» 101,56 | En la ficha se escribe la segunda línea | La glosa | «un militar estricto» (misma ficha) | E6 quieta | — |
| F5 | 103,58 · c 3107 | «contar» 103,58 | Bajo los pies de la fila se desenrolla el padrón, una tira de papel de lado a lado (`natural`, 20 c) | El padrón · se abre | — | E6 quieta | **hojas** de padrón |
| F6 | 104,24 · c 3127 | «indios» 104,24 | Una pluma recorre las cabezas de izquierda a derecha y deja un punto sobre cada una de las 11 (cascada, retrasos que se acortan) | La pluma · recorre | — | E6 quieta | — |
| F7 | 106,80 · c 3204 | «revisita» 106,80 | En la cabecera del padrón se escribe el nombre | El concepto | «revisita» (4) | E6 quieta | Música: pulso leve que avanza |
| F8 | 108,98 · c 3269 | «cuántos» 108,98 | En el padrón, bajo cada uno de los 7 adultos, se marca una raya; bajo los 4 exentos, nada (`ligero`, cascada) | Las 7 rayas · y el hueco bajo los exentos | — | E6 quieta | — |
| F9 | 109,96 · c 3299 | «pagar» 109,96 · «descubrió» 111,68 | Salen la regla, la ficha y «1720» (`micro`, a la vez); la cámara sube hasta tener el libro arriba y la fila abajo | El libro, que entra por arriba | salen 3 (2: «revisita», gemela) | **E6 → E8**, `solemne`, 52 c (659 px/s) | Música: empieza a adelgazar en «el truco» |
| F10 | 111,68 · c 3350 | «descubrió» 111,68 | La tapa del libro se levanta y el libro se abre en su nodo (`pesado`, 20 c); en el lomo, la pestaña «1720» | El libro abierto | pestaña «1720» (3) | E8 quieta | — |
| F11 | 113,88 · c 3416 | «caciques» 113,88 | A la izquierda del libro, un cacique chico en medio, con una línea punteada al libro (`ligero`) | El cacique · línea de complicidad | — | E8 quieta | — |
| F12 | 114,58 · c 3437 | «curas» 114,58 | A la derecha, un cura chico en medio (sotana y bonete), con su línea punteada al libro | El cura · línea de complicidad | — | E8 quieta | — |
| F13 | 116,60 · c 3498 | «dos» 116,60 · «cuentas» 116,90 | Salen «revisita» y la gemela (`micro`). En las páginas se trazan dos columnas vacías, con su raya de cabecera (`ligero`, 8 c cada una) | Las dos columnas vacías | salen 2 (1) | E8 quieta | — |
| F14 | 119,40 · c 3582 | «anotaban» 119,40 · «indios» 120,18 | De cada cabeza de la fila sube una guía punteada a la primera columna y deja una raya: 11 rayas, cascada con retrasos que se acortan (119,40–120,60) | La punta de la columna 1 · cada guía termina en ella | — | E8 quieta | — |
| F15 | 120,60 · c 3618 | «cobraban» 120,60 | La pluma escribe la cabecera de la columna 1 | La cabecera | «COBRÓ» (2) | E8 quieta | **pluma** en COBRÓ |
| F16 | 121,10 · c 3633 | «En la otra» 121,60 | Las guías se apagan a la vez (`micro`); la cámara se cierra sobre el libro y el busto del corregidor: el encuadre más cerrado del short | El libro | — | **E8 → E9**, `solemne`, 51 c (793 px/s) | Música: se retira el pulso |
| F17 | 122,84 · c 3685 | «declaraban» 122,84 | La pluma escribe la cabecera 2 y copia las rayas de COBRÓ a la columna 2, una por fila (`ligero`, 4 c por fila, 3 c entre filas) | La punta de la columna 2 | «DECLARÓ» (3) | E9 quieta | **pluma** en DECLARÓ |
| F18 | 123,84 · c 3715 | «cajas reales» 123,84 | Sobre DECLARÓ cae el sello chico de la corona (`tenso` + `impacto` 0,025): esta es la que va a las cajas | El sello · cae | — | E9 quieta | — |
| F19 | 124,66 · c 3740 | (fin de «reales» 124,66) | La copia **se detiene** en la fila 5. La pluma se levanta y queda quieta | El hueco bajo la fila 5 de DECLARÓ | — | E9 quieta | la pluma se detiene; **después, nada** |
| F20 | 126,06 · c 3782 | «más» 126,06 · «corta» 126,28 | Bajo DECLARÓ se traza la raya de cierre (tinta, `pesado`, 10 c) y sigue punteada a través de COBRÓ, marcando dónde se cortó. A la vez, todo lo que no es libro ni corregidor baja al 35 % (`natural`, 24 c) | Las 6 rayas de COBRÓ bajo la raya punteada · lo único que sobra | — | E9 quieta | nota tenida, más baja |

### Tramo G · El golpe y su silencio (127,22–131,60 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| G1 | 127,36 · c 3821 | «diferencia» 127,36 | **El trazo rojo empieza:** rodea las 6 rayas sobrantes de COBRÓ en un recuadro a mano (`solemne`, 32 c, hasta 128,44). En el mismo cuadro el fondo baja un escalón (viñeta a sombra en los bordes, `natural`, 12 c) | El recuadro rojo · primer rojo del short | «la diferencia», en rojo (4) | E9 quieta | **H1**: roce de pluma continuo |
| G2 | 128,44 · c 3853 | «se la quedaba» 128,44 | El mismo trazo, sin levantar la pluma, sale del recuadro y vuelve en arco al corregidor (`solemne`) | La punta roja · va de la diferencia al culpable | — | E9 quieta | roce sigue |
| G3 | 129,22 · c 3877 | «corregidor» 129,22 | La punta toca al corregidor; la cabeza de flecha se cierra en 129,84 (fin de la palabra) | El contacto | — | E9 quieta | **GOLPE**: la nota se corta en seco en 129,84 |
| G4 | 129,84 · c 3895 | **SILENCIO 1,6 s** (129,90–131,60) | **Nada.** Ni tinta, ni cámara, ni grano, ni filtro de pluma | El arco rojo entero | — | E9 quieta | sin voz, sin música, sin efectos |

### Tramo H · 1812 y el comerciante (P7, 131,60–158,86 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| H1 | 132,18 · c 3965 | «cargos» 132,18 · «1812» 133,18 | Vuelve la regla arriba, con 1696 y el tramo de 1720; la línea se alarga hasta 1812 y el marcador la recorre (`solemne`, 60 c); «1812» se escribe en 133,18, antes de que llegue el marcador | El marcador · recorre 116 años | regla con «1812» (4) | E9 quieta | Música: vuelve en una nota, con fundido |
| H2 | 134,94 · c 4048 | «100 años» 134,94 | Salen «COBRÓ» y «DECLARÓ» (las rayas y el rojo quedan); una llave cubre 1696–1812 | La llave | «116 años» en la regla (3) | E9 quieta | — |
| H3 | 136,58 · c 4097 | «conde de Cañete» 136,58 | Junto al disco de 1696 se escribe el nombre. **Es la primera vez que aparece** | El nombre junto a 1696 | «el conde de Cañete» (4) | E9 quieta | — |
| H4 | 137,40 · c 4122 | «¿Y el comerciante…?» 137,88 | La atenuación se levanta; la cámara sube el árbol al revés, del libro al sillón: el destino (la etiqueta) entra por arriba antes de llegar | La etiqueta del sillón, que entra | salen la regla y su nombre en 140,34 (`micro`) | **E9 → E10**, `solemne`, 88 c (632 px/s) | Música: de nota a bajo |
| H5 | 140,34 · c 4210 | «Se llamaba» 140,34 | La cámara frena en el mismo encuadre de A6. El comerciante sube de medio a su valor (`natural`, 10 c) | El comerciante · luz | — | E10 quieta | — |
| H5b | 140,92 · c 4228 | «Francisco» 140,92 · «Villavicencio» 142,08 | Su rótulo se escribe a máquina con la voz, en el lugar de pantalla donde estuvo «un comerciante» | El nombre | «Francisco Núñez de Villavicencio» (2) | E10 quieta | — |
| H6 | 143,46 · c 4304 | «fortuna» 143,46 | La bolsa vacía se vuelve a llenar, en luz (`natural`, 14 c): el antes | La bolsa | — | E10 quieta | — |
| H7 | 145,84 · c 4375 | «comerciantes flamencos» 145,84 · «Sevilla» 147,74 | Arriba a la izquierda se clava una ficha con un hilo a la bolsa | La ficha · hilo a la bolsa | «comerciantes flamencos» (3) | E10 quieta | **ficha** |
| H7b | 147,74 · c 4432 | «Sevilla» 147,74 | Segunda línea de la ficha | El lugar | «· Sevilla» (misma ficha) | E10 quieta | — |
| H8 | 150,08 · c 4502 | «título» 150,08 | Sale la ficha de Sevilla (`micro`). Del cuello del comerciante cuelga una etiqueta chica, en blanco (`tenso` + `impacto` 0,025) | La etiqueta chica · cae | etiqueta del título en blanco (3) | E10 quieta | — |
| H9 | 151,48 · c 4544 | «conde de Cañete» 151,48 | En la etiqueta chica se escribe el título con la voz | El título comprado | «conde de Cañete» (misma pieza) | E10 quieta | — |
| H10 | 153,58 · c 4607 | «el de virrey» 153,58 | La flecha de plata de la bolsa a la etiqueta del sillón se vuelve a llenar de luz (`natural`, 14 c) y la etiqueta se mece: la segunda compra | La etiqueta del sillón | — | E10 quieta | — |
| H11 | 155,34 · c 4660 | «sentó» 155,34 | Del comerciante sale un camino punteado hacia el asiento (`pesado`, 24 c) y **se detiene** al 70 % en «sillón» 155,88 | El hueco entre la punta y el asiento | — | E10 quieta | — |
| H12 | 157,26 · c 4718 | «viaje» 157,26 | El comerciante se apaga a contorno discontinuo en medio (`natural`, 18 c); su nombre baja a medio y sale (`micro`) | El contorno vacío | sale el nombre (2) | E10 quieta | **ninguno** |
| H13 | 158,24 · c 4747 | «llegar a Lima» 158,24 | «Lima» vuelve a encenderse sobre la ciudad, el destino al que no llegó (`corto`) | «Lima» | «Lima» (3) | E10 quieta | — |

### Tramo I · Acapulco y el cierre (159,42–179,30 s)

| # | s · cuadro | Ancla (palabra, s) | Qué cambia · peso | Ojo (foco · señal) | Rótulos (encendidos) | Cámara | Sonido |
|---|---|---|---|---|---|---|---|
| I1 | 160,36 · c 4811 | «Acapulco» 160,36 | Abajo a la izquierda se clava una ficha y se escribe «Acapulco» | El lugar | ficha «Acapulco» (4) | E10 quieta | **ninguno** |
| I2 | 163,06 · c 4892 | «Perú» 163,06 · **pausa 0,9 s** (163,30–164,20) | La frase terminó: se completa la ficha con una cruz chica de tinta y la fecha. Sale «Lima» (`micro`). La pausa es para leerla | La fecha | la ficha completa: «† Acapulco · 20 de abril de 1697» (3) | E10 quieta | **ninguno** |
| I3 | 164,48 · c 4934 | «corrupto» 164,48 | Junto al contorno se escribe la pregunta, a máquina | La pregunta | «¿Era corrupto?» (4) | E10 quieta | — |
| I4 | 165,80 · c 4974 | «No alcanzó» 165,80 · «robo» 169,16 | Sale la ficha de Acapulco (`micro`). La cámara se abre al árbol entero: el rojo vuelve a entrar en cuadro, abajo, y llega al corregidor; nada rojo llega al contorno del comerciante | El arco rojo y el contorno sin línea | sale 1 / entra «la diferencia» (4) | **E10 → EF**, `solemne`, 101 c (697 px/s), frena en «robo» | — |
| I5 | 169,16 · c 5075 | «robo» 169,16 | La cámara frena. Quieto: el árbol entero | El contraste rojo abajo / nada arriba | — | EF quieta | — |
| I6 | 171,70 · c 5151 | «pagó» 171,70 | Sale «¿Era corrupto?» (`micro`); la etiqueta «250 000 pesos» sube a luz (`natural`, 8 c) | La etiqueta del precio | (3) | EF quieta | — |
| I7 | 172,60 · c 5178 | «título» 172,60 | La etiqueta chica del título sube a luz (`natural`, 8 c) | La etiqueta del título | — | EF quieta | — |
| I8 | 174,50 · c 5235 | «Por tan solo» 174,50 (tras 0,94 s) | Todo lo que no es el sillón y su etiqueta se apaga al papel (`natural`, 40 c) mientras la cámara se acerca al sillón vacío | El sillón vacío | salen todos menos la etiqueta (1) | **EF → EZ**, `solemne`, 82 c (687 px/s), frena en 177,22 | — |
| I9 | 176,78 · c 5303 | «pesos» 176,78 | La etiqueta deja de mecerse | El sillón vacío con su precio | — | EZ quieta desde 177,22 | Música: **cadencia** en «pesos» |
| I10 | 177,22 · c 5317 | (cola 2,08 s) | **Imagen quieta** del sillón vacío con su precio: 1,82 s (177,22–179,04) | El sillón | — | EZ quieta | nota final |
| I11 | 179,04 · c 5371 | (últimos 8 c) | Fundido de 8 c al cuadro 0 (el mapa), para el bucle | — | — | — | — |
### Comprobación de la tabla

| Medida | Valor |
|---|---|
| Beats (cambios con ancla) | **110** |
| Intervalo medio | 1,63 s |
| Tramo más largo sin ningún cambio | 2,94 s (137,40–140,34: la cámara sube el árbol, sin tinta nueva) |
| Tramo más largo con todo quieto (ni cámara ni tinta) | 2,80 s (116,60–119,40: se leen las dos columnas vacías) |
| Movimiento de cámara más largo | 3,36 s (M10, 165,80–169,16: el cambio es el propio encuadre que se abre) |
| Silencio deliberado | 129,84 → 131,60 voz; tinta quieta hasta 132,18 (2,34 s), música vuelve en 131,60 |
| Rótulos encendidos máximos | 4 (A8, B2, B5, C13, D5, F7, G1, H1, H3, I1, I3, I4) |
| Rótulos nuevos a la vez máximos | 2 (nunca 3) |

Método: la lista de tiempos (beats más llegadas de cámara 8,84 · 16,60 · 28,66 · 37,40 · 53,08 · 77,90 · 111,68 · 122,80 ·
140,34 · 169,16 · 177,22) ordenada y restada en Python; el script quedó en el scratchpad de la sesión, no en el repo.

---

## 2. Escenas nuevas, diseñadas con precisión SVG

Regla: **si un dibujo afirma un dato, el dato tiene fuente** en `sh03/biblia.md`, `guion_apertura.md` §8.2 o
`guion_resto.md` §2. Lo que no la tiene no se dibuja (las tres llaves del cofre, el año del título de conde, la enfermedad,
cifras de cuántos cobraba un corregidor).

Coordenadas en unidades de **mundo** (el árbol); el constructor puede correrlas ±40 u si la rejilla lo pide, sin cambiar las
relaciones. Pantalla = (mundo − C)·s + (540, 940). Grosores de `TINTA`: silueta 8 (6/10), arista 4, achurado 2,5.

### 2.1 Las dos fichas del cargo de virrey (B3–B5)

- **Qué afirma:** el cargo de virrey se conseguía de dos maneras: comprado o como premio.
- **Dibujo:** dos fichas de papel luz (#F1E9DA) de 300 × 128 u, a la derecha del sillón (x 760, y 160 y 320), cada una con su
  chinche de tinta (r 7) y sombra (desplazamiento 4, 4 u, sombra al 35 %). Texto en «HA Maquina» 44 px, dos líneas,
  alineado a la izquierda a 24 u del borde.
  - Ficha 1: «Comprado a la Corona» / «un comerciante, 1696» — biblia; compras en la década de 1690, Q p. 71.
  - Ficha 2: «Premio por servir al rey» / «Castelldosrius, 1702» — Q p. 94. El nombre no lo dice la voz: es dato de
    pantalla, permitido por §5 («la pantalla aporta lo que la voz no dice»).
- **Animación:** caen de 40 u arriba (`tenso`, 6 c) y se clavan con `impacto` 0,025 desde la chinche; un sonido por ficha.
  Rotación −1,5° y +1° (hechas a mano, no iguales).

### 2.2 El corregidor que juzga, castiga y destierra (C2–C7)

- **Fuentes:** del rey, Q p. 76; «Corregidor y justicia mayor», Seminario folio 429; castigo y destierro, Q p. 105.
- **Dibujo:** la figura existente `CORREGIDOR` (coloca 516, 615, 330, 960, 0,828, espejo) con su vara (`VARA` x 642) y el
  papel en la mano (`PAPEL_MANO` 430, 851).
  - Coronita de la perilla: 3 puntas, 22 × 14 u, misma geometría que la corona del rey a escala 0,18 (rima de forma).
  - **Sentencia:** sello circular r 16 u sobre el papel, tinta al 85 %, con anillo interior (r 11) de 2,5 u; cae `tenso`
    4 c, `impacto` 0,025 sobre el papel (es papel, no el cuerpo).
  - **Destierro:** línea punteada (dash 10 / 8, 4 u, sombra) desde dentro del contorno (380, 1500) hacia afuera, que
    cruza el borde por un hueco de 24 u abierto en el contorno y termina en punta de flecha hueca (abertura 30°) a 90 u
    afuera. No hay figura que se va: el gesto es el borde atravesado.
- **Contorno de la provincia:** `CONTORNO` de `piezas.ts` (sombra 5 u + cinta de lavado 3 #C3B099 de 18 u por dentro),
  dos plumas que salen de arriba y se encuentran abajo (`ligero`, 20 c).

### 2.3 El tributo y «el pueblo vencido en la conquista» (C9–C14)

- **Fuentes:** tributo del rey, S folio 83 y Q p. 69; «indios vencidos», Q p. 75; 4 a 9 pesos, Q p. 67.
- **Respeto (innegociable):** los siete hombres están de pie, erguidos, con alto que varía ±5 % alrededor de la escala 0,92 (Karma, 2026-12-12; `filaTributarios`), con manos a los
  costados. Sin cadenas, sin armas, sin cabezas gachas, sin llanto ni caricatura de tristeza; el ceño preocupado sí se dibuja (Karma, 2026-12-12). «Vencido» lo dice el **suelo**: bajo
  sus pies se traza la tierra de su provincia con surcos de chacra (5 trazos paralelos de 2,5 u, `natural` 24 c). La
  tierra sigue siendo de ellos; el tributo sale de ahí.
- **Fila:** 11 puestos (paso 68 u, x 200–880, pie y 1690): puestos 1–7 adultos, 8–11 libres para los exentos. Cascada
  0, 5, 9, 13, 16, 19, 21 c (retrasos que se acortan: `movimiento.md`, nunca escalonado parejo).
- **Hilos:** de cada cabeza (y ≈ 1540) a `NUDO` (430, 1420), 1,5 u de sombra; el del centro (puesto 4) primero y después
  hacia afuera, 2–3 c entre hilos.
- **Flecha del tributo:** hueca (dos bordes de 2,5 u y relleno papel), de NUDO a la mano; se «llena» de plata (#B49B80 →
  luz con brillo) en 48,56. La plata es **luz**, nunca monedas que caen (biblia: no se anima).

### 2.4 La plata que sube a las cajas reales, y el libro (C15–C21)

- **Fuentes:** cajas reales, Q p. 68 y S folio 81; anotada en libro, guion.
- **Arca:** caja de 150 × 96 u en (860, 470), tapa curva (arco de 18 u), herrajes como dos bandas de arista 4. En el frente,
  la corona chica (misma geometría). **Sin llaves** (sin fuente).
- **Recorrido de la plata:** la flecha sube por el tronco (camino = el propio tronco, `hilo()` de `piezas.ts`), y la cámara
  la sigue (M5). La punta va delante con una luz suave (círculo r 18, luz al 60 %, desenfoque 6). Llega en 53,08 («rey»).
- **Libro:** rama corta de 4 u a la derecha del corregidor (de 600, 980 a 700, 980) y el libro cerrado en (760, 980), 120 ×
  84 u, lomo con 3 nervios. Se abre en F10.
- **«Pero en el camino… una parte»:** salen siete hilos, llegan cuatro (los hilos 2, 4 y 6 bajan de opacidad 1 → 0 entre
  y 900 y y 700 de mundo, con una sombra difusa en y ≈ 800). No se marca dónde: Q no lo dice en ese punto. Sin rojo.

### 2.5 La venta del corregimiento desde 1678 a criollos (D1–D8)

- **Fuentes:** venta del corregimiento desde 1678 a «criollos acaudalados», Q p. 70; criollos = nacidos en América (glosa).
- **Etiqueta gemela:** copia exacta de la etiqueta del sillón (mismo trapecio 190 × 70 u, mismo ojal, mismo hilo y ángulo
  −8°), escala 0,85, colgada del cuello del corregidor. Cae en blanco (`tenso` + `impacto` 0,05, cartón); «en venta desde
  1678» se escribe a máquina 44 px con la voz. La gemela **no lleva cifra**: el precio de un corregimiento no está en las
  fuentes.
- **Línea de la Corona:** punteada fina (dash 6/6, 2 u) que baja de la corona (600, −200) a la gemela, `ligero` 14 c: quien vende.
- **Bolsa chica:** la bolsa de Cañete a escala 0,67, con la misma flecha hueca (rima: el mismo gesto de compra, más chico).

### 2.6 Los exentos (E2–E7)

- **Fuentes:** menores de 18, mayores de 55, incapacidad física, caciques, Q pp. 67-68; cacique = jefe de la comunidad,
  S folio 159, n. 3. Los monaguillos se omiten (decisión del guion).
- **Dibujo:** cuatro lugares (puestos 8–11) a 24 u a la derecha de la fila, marcados con un rectángulo punteado de luz.
  Cada exento se asienta con su palabra, en valor **luz** (más claro que los adultos, sin acento):
  - muchacho: 0,78 del alto de un adulto;
  - anciano: bastón (línea de 4 u hasta el suelo), torso inclinado 6°;
  - hombre con muleta: muleta en T bajo el brazo, de pie;
  - cacique: vara de mando (más corta que la del corregidor, perilla redonda sin corona).
- **El truco:** en 90,02 suben hilos de los cuatro al nudo, iguales a los de los adultos (la imagen dice «cobraba
  incluso a…»). Rótulo en tira que crece: «menores de 18 · mayores de 55 · con discapacidad · caciques» (máquina 40 px,
  una sola pieza de texto).

### 2.7 «Amenazas o fuerza», sin violencia gráfica (E8–E11)

- **Fuente:** «extorsión y fuerza», Q p. 68.
- **Dibujo:** el hilo del adulto 4 aparece **vacío** (contorno punteado, sin llegar al nudo). En «amenazas» la vara se inclina
  18° hacia la fila (`pesado`, 18 c) y su sombra (polígono de sombra al 30 %) se alarga por el suelo hasta los pies del adulto.
  En «fuerza» la punta toca **el suelo delante de sus pies** (contacto sin rebote, la vara es madera: `impacto` 0,035 solo en
  la vara) y en ese cuadro el hilo se llena (`tenso`, 5 c). Nadie cae, nadie se mueve, no hay sonido.

### 2.8 La revisita con Castelfuerte (F1–F8)

- **Fuentes:** revisita a fines de la década de 1720 durante el gobierno de Castelfuerte, Q p. 68; «militar estricto», Q p. 96;
  Castelfuerte 1724-1736; qué es una visita, S folio 445.
- **Regla de pantalla** (capa fija, no mundo): línea de tinta de x 136 a x 936 en y 300, ≈ 6,9 px por año desde 1696. El
  disco de 1696 es el mismo de la cartela (rima con A3). Llave de 1725 a 1730 (no un año: la fuente dice «fines de la década»).
- **Ficha Castelfuerte:** la misma ficha de B4, con «virrey Castelfuerte · 1724-1736» y la segunda línea «un militar estricto».
- **Padrón:** tira de papel luz de 760 × 70 u bajo los pies (y 1760–1830), que se desenrolla de izquierda a derecha (el
  rollo, un cilindro de r 14, se achica mientras avanza). Puntos sobre las 11 cabezas; **rayas bajo los 7 adultos y nada
  bajo los 4 exentos**: la visita contaba a los que tenían que pagar.

### 2.9 Las dos cuentas (F10–F20)

- **Fuentes:** complicidad de caciques y curas, Q p. 68; dos cuentas, guion (Q p. 68).
- **Libro abierto:** 300 × 210 u en (760, 980); dos columnas de 110 u con raya de cabecera. Cacique y cura chicos (escala
  0,4, en medio) a los lados con líneas punteadas al libro. Sin rótulos: la voz los nombra y la forma los distingue (vara;
  sotana y bonete).
- **Filas:** 11 rayas cortas (36 × 2,5 u, paso 14 u) en COBRÓ; la copia en DECLARÓ se detiene en la **fila 5**. Es esquemático:
  no hay cifras en pantalla porque las fuentes no dan una cuenta real; 11 contra 5 solo dice «más corta». Si el guion lo
  pidiera, se declara como diagrama cualitativo.
- **Raya de cierre:** bajo la fila 5 de DECLARÓ en tinta (4 u) y sigue **punteada** a través de COBRÓ: hace visible lo que
  sobra antes del golpe.

### 2.10 El golpe en rojo y el silencio (G1–G4)

- **El único rojo del short hasta aquí.** #B3261E, trazo de 8 u, `stroke-linecap="round"`, `pathLength="1"` animado.
- **Trazado:** un solo `path` que (a) rodea las filas 6–11 de COBRÓ con un recuadro a mano (esquinas con radio 10 u, 2 % de
  temblor de semilla fija) y (b) sin levantar la pluma sale por la esquina inferior izquierda y vuelve en arco (cuadrática
  con manija a 140 u bajo la cuerda) hasta el corregidor; cabeza de flecha que se cierra en 129,84.
  - 127,36–128,44: recuadro (`solemne`, 32 c). 128,44–129,22: arco. 129,22–129,84: la cabeza.
  - Velocidad media de la punta ≈ 640 u/s; pico < 1000 px/s.
- **El rojo nunca pegado a la sombra:** el recuadro pasa por papel con 8 u de aire alrededor de las rayas.
- **Rótulo «la diferencia»** en rojo, máquina 52 px, con halo papel, a 24 u del recuadro.
- **Silencio de 1,6 s después de la frase:** desde 129,84 nada se mueve (ni grano animado ni filtro de pluma: congelar la
  semilla del `FiltroTinta` en ese tramo). La música vuelve en 131,60 con la voz; la tinta, en 132,18.

### 2.11 1812 (H1–H3)

- **Fuentes:** 1812, Q p. 72; 1812 − 1696 = 116 años (cálculo).
- La regla de 2.8 se alarga a 1812 (x = 136 + 116 × 6,9 = 936, el borde del área segura: por eso el paso es 6,9 px/año).
  El marcador recorre de 1720 a 1812 (`solemne`, 60 c, ≈ 810 px/s de pico). Llave 1696–1812 con «116 años»: la voz dice
  «más de 100 años», la pantalla da la cifra exacta.
- «el conde de Cañete» junto al disco de 1696 en 136,58: **primera aparición del nombre**.

### 2.12 El remate (H4–I11)

- **Fuentes:** TEMPUS p. 59 (nombre completo «Francisco José Núñez de Villavicencio y Sandier»; fortuna de la rama materna,
  comerciantes flamencos de Sevilla; título de conde de Cañete de Pinar; 250 000 pesos como donativo; murió en Acapulco
  esperando la Armada del Mar del Sur, enfermo, el 20 de abril de 1697); TEMPUS p. 78 («nunca ocupó el asiento virreinal»).
  El año del título (1668 frente a 1688) está en `[VERIFICAR]`: **no se dibuja año**. La enfermedad no se conoce: no se dibuja.
- **Villavicencio:** el rótulo se reescribe en el mismo lugar de pantalla que «un comerciante» (anclaje: es la misma persona).
- **Título comprado:** segunda etiqueta, 0,6 de la del precio, del cuello; «conde de Cañete» sin año.
- **El camino que no llega:** punteado de 6/6 u de Cañete al asiento, `pesado` 24 c, se detiene al 70 %; queda el hueco.
- **La muerte con respeto** (`DIRECCION_DE_VIDEO.md` §2.8): el comerciante pasa a contorno discontinuo (no se borra, no cae);
  la ficha «Acapulco» y, recién cuando termina la frase (163,06–163,30), la cruz chica de tinta (12 × 16 u) y la fecha:
  **«† Acapulco · 20 de abril de 1697»**. Sin sonido.
- **«¿Era corrupto?»:** máquina 52 px junto al contorno. Excepción `texto-repite-voz` declarada: es el giro del short y
  lo pidió Karma.
- **Lo que se sabe y lo que no:** al abrir al árbol entero (EF, 169,16) el rojo está solo abajo, en el corregidor; al
  contorno de Cañete no llega ninguna línea. La biblia: «no suponer que Cañete habría cobrado».
- **Cierre:** «Por tan solo» (174,50, tras 0,94 s de aire): todo se funde al papel menos el sillón y su etiqueta; la cámara
  empuja al sillón vacío; en «pesos» la etiqueta deja de mecerse y la música cadencia; 1,82 s quietos; fundido de 8 c al
  cuadro 0 para el bucle.

---

## 3. Paleta y tipografía (coherentes con el bloque 1 b)

**Paleta** (`TINTA` de `estilo.ts` más los lavados del bloque 1 b). Contraste WCAG calculado contra papel #E0D7C7:

| Papel | Hex | Gris | Contraste | Oficio en este short |
|---|---|---|---|---|
| papel | #E0D7C7 | 216 | 1,00 | Fondo; halo de los rótulos |
| luz | #F1E9DA | 234 | 1,18 | Fichas, padrón, plata (la luz es la plata), exentos |
| lavado 1 / 2 / 3 | #D6CAB7 / #CEBEA9 / #C3B099 | 203 / 192 / 179 | — | Tierra, sombras de volumen, cinta del contorno |
| medio | #B49B80 | 159 | 1,85 | Lo atenuado: lo que ya pasó, el contorno del muerto, la corona lejana |
| sombra | #6B5646 | 90 | 4,83 | Aristas, hilos, sombras proyectadas |
| tinta | #2A231C | 36 | 10,85 | Siluetas y texto |
| rojo | #B3261E | 93 | 4,58 | **Solo** el trazo del golpe y «la diferencia»; después, el arco queda hasta el final |

- El rojo tiene casi la misma luminancia que la sombra (93 frente a 90): por eso **nunca va pegado a la sombra** y siempre
  lleva una forma que lo nombra (el recuadro, la flecha, el rótulo). En gris, el golpe se lee por la forma, no por el matiz.
- La atenuación al 35 % (F20–G4) baja todo lo que no es libro ni corregidor hacia papel; el rojo queda como lo más
  contrastado del cuadro.
- Una sola luz, arriba a la izquierda. `FiltroTinta` a fuerza 2,2, nunca sobre rótulos.

**Tipografía** (`estilo/fuentes.ts`, la del bloque 1 b):

| Familia | Uso | Cuerpo |
|---|---|---|
| «HA Maquina» (Special Elite) | Fichas, etiquetas, rótulos de concepto, COBRÓ/DECLARÓ, «la diferencia», «¿Era corrupto?» | 52 rótulos · 44 fichas · 40 tira de exentos |
| «HA Imprenta» (IM Fell English SC) | Cartela del mapa (A1) | 64 |
| «HA Imprenta Italica» (IM Fell English Italic) | Nombres de lugar: Lima, Acapulco | 52 |

- Tres cuerpos en pantalla a la vez como máximo (64/52/44; 40 solo en la tira).
- Halo con `paint-order="stroke"`, 1/4 del cuerpo, color papel, `stroke-linejoin="round"`.
- Escribir a máquina: 17 caracteres por segundo como mínimo de permanencia; la escritura sigue a la voz (la palabra aparece
  cuando se dice, nunca antes).
- Cifras con espacio fino: «250 000».

---

## 4. Cámara

Mundo vertical (corona arriba, fila abajo). El **papel no se mueve con la cámara** (textura fija en pantalla); la regla de
fechas es capa de pantalla. Si la cámara se mueve, la tinta está quieta (salvo la punta que la cámara sigue en M3 y M5).

**Encuadres** (cx, cy en mundo; s = escala):

| Id | cx, cy, s | Qué muestra |
|---|---|---|
| E1 | 438, 571, 1,32 | Comerciante, bolsa, sillón y etiqueta (bloque 1 b) |
| E1b | 450, 640, 1,15 | Igual, con aire abajo para «abajo» |
| E2 | 520, 300, 1,00 | Corona, sillón en Lima, fichas, arca |
| E3 | 450, 990, 1,35 | Corregidor y su provincia |
| E4 | 540, 1400, 1,15 | La fila |
| E5 | 540, 720, 0,62 | La escalera entera, de la corona a la fila |
| E6 | 560, 1450, 1,00 | Fila completa con exentos y padrón |
| E8 | 640, 1180, 0,85 | Libro arriba, fila abajo |
| E9 | 650, 1010, 1,30 | Libro y corregidor (golpe) |
| E10 | = E1 | Vuelta al comerciante |
| EF | 540, 720, 0,55 | Árbol entero |
| EZ | 600, 420, 1,00 | Sillón vacío |

**Movimientos** (picos calculados con la réplica en Python de `camaraEn` + `velocidadPico`, esquinas x 0/1080 y 216/1480;
**calculados, no medidos en render**):

| Mov. | De → a | s | Cuadro · duración | Peso | Pico en esquinas | Motivo |
|---|---|---|---|---|---|---|
| M1 | E1 → E1b | 7,30–8,84 | c 219 · 46 | natural | 313 px/s | Dejar aire donde va «abajo» |
| M2 | E1b → E2 | 14,78–16,60 | c 443 · 55 | solemne | 760 | Subir a Lima, al cargo |
| M3 | E2 → E3 | 25,42–28,66 | c 763 · 97 | solemne | 927 | Bajar con el tronco (recorrer) |
| M4 | E3 → E4 | 35,48–37,40 | c 1064 · 58 | solemne | 929 | «Y abajo de todo» |
| M5 | E4 → E5 | 49,48–53,08 | c 1484 · 108 | solemne | 856 | Seguir la plata que sube |
| M6 | E5 → E6 | 74,98–77,90 | c 2249 · 88 | solemne | 937 | Volver a la fila en la pausa |
| M7 | E6 → E8 | 109,96–111,68 | c 3299 · 52 | solemne | 659 | Del padrón al libro |
| M8 | E8 → E9 | 121,10–122,80 | c 3633 · 51 | solemne | 793 | Cerrar sobre el libro antes del golpe |
| M9 | E9 → E10 | 137,40–140,34 | c 4122 · 88 | solemne | 632 | La jerarquía al revés, al comprador |
| M10 | E10 → EF | 165,80–169,16 | c 4974 · 101 | solemne | 697 | Ver dónde está el rojo y dónde no |
| M11 | EF → EZ | 174,50–177,22 | c 5235 · 82 | solemne | 687 | Al sillón vacío |

- **Tope de 1000 px/s en las esquinas: se cumple en los once** (máximo 937). Si la medición en render pasa de 1000, ese tramo
  se reemplaza por un fundido de 8 c (más de 480 px se resuelve con fundido, no con traslado).
- **Cámara quieta:** 27,5 s en movimiento de 179,3 s → **quieta el 85 %** (meta ≥ 20 %).
- **Ninguna transición con más actividad que el golpe:** el segundo 127–130 tiene el trazo rojo (punta a ~640 u/s × 1,30 =
  ~830 px/s), la viñeta que baja y el rótulo nuevo, sobre una cámara quieta. Los movimientos de cámara van con la tinta
  quieta (salvo la punta seguida). Se comprueba con el script de actividad por segundo sobre la previa: el pico debe caer
  en 127–130; si una transición lo supera, se alarga esa transición.
- Medallón del bloque 1 b (A5): su borde corrió a 4939 px/s; ahora abre en 36 c `natural` (r 22 → 600) y es máscara, no
  cámara. **Pendiente de medir en la previa**; si sigue > 1000 px/s, el mapa de fuera se funde al papel antes y el borde
  crece en 48 c.

---

## 5. Bloques de render de 15 s

450 cuadros por bloque; el último tiene 429. Qué debe verse **terminado** en el último cuadro de cada bloque (la prueba
rápida: sacar un cuadro cada 3 s, `historia/CLAUDE.md` §14, y comparar con esta columna).

| Bloque | Cuadros | s | Beats | Terminado al cierre |
|---|---|---|---|---|
| **B1 (se REHACE)** | 0–449 | 0–15,0 | A1–A13 | Mapa ya fundido; comerciante con bolsa vacía y bolsa punteada grande; etiqueta «250 000 pesos»; asiento en luz con «virrey»; el tronco cortado por el borde; M2 arrancando. Sin «Lima» todavía, sin nombre de Cañete |
| B2 | 450–899 | 15–30 | B1–C4 | Corona y rama; fichas leídas y fuera; tronco bajado; corregidor con «corregidor», coronita en la vara, contorno de la provincia cerrado |
| B3 | 900–1349 | 30–45 | C5–C12 | «juez y autoridad del rey», sello en el papel, línea de destierro; cámara en la fila; fila de 7, flecha y «tributo» con su corona, el suelo trazado |
| B4 | 1350–1799 | 45–60 | C13–C21 | «4 a 9 pesos al año» salido; hilos al nudo; plata llegada al arca; libro cerrado; los siete hilos que se vuelven cuatro |
| B5 | 1800–2249 | 60–75 | D1–D9 | Gemela «en venta desde 1678», línea de la Corona, bolsa chica con su flecha y bolsa punteada; M6 empieza en c 2249 |
| B6 | 2250–2699 | 75–90 | E1–E6 | Fila con los 4 lugares ocupados (muchacho, anciano, muleta, cacique); tira completa con «caciques» |
| B7 | 2700–3149 | 90–105 | E7–F6 | Hilos de los exentos; hilo del adulto 4 lleno; vara en su lugar; regla con 1720 y ficha de Castelfuerte; padrón desenrollado con los puntos |
| B8 | 3150–3599 | 105–120 | F7–F14 | «revisita»; 7 rayas y el hueco bajo los exentos; libro abierto con pestaña 1720, cacique y cura; dos columnas; 11 rayas en COBRÓ |
| B9 | 3600–4049 | 120–135 | F15–H2 | COBRÓ y DECLARÓ (5 filas, sello); raya de cierre; **golpe** c 3821–3877, silencio c 3895–3965; regla hasta 1812 con «116 años» |
| B10 | 4050–4499 | 135–150 | H3–H8 | «el conde de Cañete» en la regla; árbol al revés hasta el comerciante; su nombre completo; bolsa llena; ficha «Sevilla» fuera; etiqueta chica colgando en blanco |
| B11 | 4500–4949 | 150–165 | H9–I3 | «conde de Cañete» en la etiqueta chica; flecha llena; camino detenido al 70 %; contorno discontinuo; ficha «† Acapulco · 20 de abril de 1697»; «¿Era corrupto?» |
| B12 | 4950–5378 | 165–179,3 | I4–I11 | Árbol entero con el rojo solo abajo; etiquetas encendidas; sillón vacío con su precio quieto; fundido al cuadro 0 |

**B1 se rehace** respecto del bloque 1 b: «Lima» sale del mapa (se rotula en 17,22), la etiqueta cuelga en blanco hasta 4,50,
la ficha deja de decir «conde de Cañete», el medallón abre más lento y la bolsa punteada se agrega en 10,60.

---

## 6. Piezas SVG para el constructor

Las piezas que ya existen en `src/shorts/animatic/sh03v3/piezas.ts` se reutilizan (marcadas «existe»). Ids P1–P34.

| Id | Pieza | Estado inicial | Estado final | Animación (peso, duración) |
|---|---|---|---|---|
| P1 | Mapa Mercator + cartela (bloque 1 b, existe) | Visible en c 0 | Fundido al papel en A5 | Zoom ×2,1 `solemne` c 6–74; fundido `lineal` 24 c |
| P2 | Disco y regla de 1696 (existe en la cartela) | Disco arriba | Clavado con «1696» | Caída `tenso`, toca en c 29 |
| P3 | Medallón (máscara circular) | r 22 en Lima | r 600 → libre | `natural` 36 c, luego crece despacio |
| P4 | Comerciante `CANETE` + bolsa `BOLSA_NUDO` (existe) | Sin trazar | Silueta y bolsa | Trazo `natural` 12 c; bolsa `asienta()` 3 c después |
| P5 | Etiqueta del precio con hilo (existe) | En blanco | «250 000 pesos» | Texto a máquina 4,50–5,84; mecida 1 vez (±3°) |
| P6 | Flecha de plata hueca | Sin trazar | Llena de luz | Trazo `pesado` 27 c; relleno `natural` 14 c |
| P7 | Bolsa punteada | — | Tamaño 1,0 → 1,33 | `ligero` 10 c; crecer `natural` 10 c |
| P8 | Sillón `SILLON` (existe) | Sombra | Luz | Valor `natural` 10 c |
| P9 | Tronco `TRONCO` (existe) + rama de la corona | Sin trazar | Árbol de 600,514 a 332,952 | `pesado` 14 c hasta el borde; resto con M3 |
| P10 | Corona del rey | — | Corona en medio | Trazo `natural` 12 c; rama `ligero` 10 c |
| P11 | Fichas 1 y 2 + chinches | Fuera, 40 u arriba | Clavadas | `tenso` 6 c + `impacto` 0,025 |
| P12 | Corregidor `CORREGIDOR` + `VARA` + papel (existe) | Punteado | Silueta | `natural` 10 c |
| P13 | Coronita (perilla, tributo, arca, DECLARÓ) | — | Puesta | `ligero` 6 c (en DECLARÓ: `tenso` + `impacto`) |
| P14 | Contorno de la provincia `CONTORNO` (existe) | — | Cerrado | Dos plumas `ligero` 20 c |
| P15 | Sello de sentencia | Arriba | Sobre el papel | `tenso` 4 c + `impacto` 0,025 |
| P16 | Línea de destierro | — | Punta afuera | `ligero` 12 c |
| P17 | Fila de 11 puestos (7 adultos) | — | Asentados | Cascada 0/5/9/13/16/19/21 c, `asienta()` |
| P18 | Suelo con surcos | — | Trazado | `natural` 24 c |
| P19 | Hilos al `NUDO` (existe `hilo()`) | — | 7 (luego 11) | `ligero` 10 c, del centro hacia afuera |
| P20 | Arca de las cajas reales | — | Con corona en luz | Trazo `natural` 12 c; corona a luz 8 c |
| P21 | Libro (cerrado → abierto, columnas) | — | Abierto, 2 columnas | Rama y libro `natural` 12 c; tapa `pesado` 20 c; columnas `ligero` 8 c |
| P22 | Etiqueta gemela | Arriba, en blanco | «en venta desde 1678» | `tenso` + `impacto` 0,05; texto a máquina |
| P23 | Línea punteada de la Corona | — | Hasta la gemela | `ligero` 14 c |
| P24 | Bolsa chica (0,67) con flecha y bolsa punteada | — | Desinflada | Igual que P4–P7, escala 0,67 |
| P25 | Exentos (4 figuras) y lugares punteados | Lugares vacíos | 4 figuras en luz | Lugares `ligero` (3 c entre sí); cada figura `asienta()` con su palabra |
| P26 | Hilo vacío del adulto 4 | — | Lleno | Punteado `ligero` 8 c; llenado `tenso` 5 c |
| P27 | Sombra de la vara | Corta | Hasta los pies → vuelve | `pesado` 18 c; vuelta `natural` 10 c |
| P28 | Regla de pantalla (1696 → 1720 → 1812) con llaves y marcador | — | Hasta 1812 | Marcador `solemne` 30 c y 60 c; llaves `ligero` |
| P29 | Ficha Castelfuerte | Fuera | Clavada | Como P11 |
| P30 | Padrón (rollo, puntos, rayas) | Enrollado | Tira con 11 puntos y 7 rayas | Desenrollar `natural` 20 c; pluma en cascada |
| P31 | Cacique y cura chicos con líneas al libro | — | Puestos | `ligero` 8 c cada uno |
| P32 | Filas de COBRÓ y DECLARÓ, raya de cierre | — | 11 y 5 filas; raya | Guías + rayas en cascada; copia 4 c/fila, 3 c entre filas; raya `pesado` 10 c |
| P33 | **Trazo rojo único** (recuadro + arco + cabeza) | `dashoffset` 1 | 0 | `solemne` 127,36–128,44 y 128,44–129,84; congelado después |
| P34 | Remate: etiqueta del título, camino punteado, contorno discontinuo, ficha Acapulco con cruz, «¿Era corrupto?» | — | Según I1–I9 | Etiqueta `tenso` + `impacto` 0,025; camino `pesado` 24 c; apagado `natural` 18 c |

Capas, de abajo arriba: papel fijo → mundo (tierra, árbol, figuras) → atenuación → rojo → capa de pantalla (regla, fichas de
pantalla) → rótulos sin filtro. Todas las piezas toman su tiempo del cuadro (`useCurrentFrame`), azar con semilla.

---

## 7. Qué tomé de cada skill

**diseno-y-animacion**
- «Anima el cambio que hay que inferir; congela lo que hay que comparar.» → La plata que sube y el rojo que va de la diferencia
  al corregidor se animan; las dos columnas COBRÓ/DECLARÓ y las dos fichas quedan quietas para compararlas.
- «Más de 480 px: fundido, no traslado» y la velocidad media bajo ≈ 1000 px/s → tope de 1000 px/s en las esquinas y el
  fundido de 8 c como salida si una medición lo pasa.

**estructura-visual-motion**
- «Constantes / progresión / excepción reservada» → constante: el árbol y la paleta de tinta; progresión: la plata que sube
  y se adelgaza; excepción reservada: el rojo, que aparece una sola vez (127,36).
- «Movimiento constante no equivale a progresión» → la V3 rechazada «se dibujaba y se seguía dibujando»; aquí el árbol se
  arma una vez y después se recorre, se enciende y se atenúa.

**arte-generativo-svg**
- «La composición afirma» → la gemela es la misma etiqueta a 0,85: afirma «el mismo negocio, más abajo»; la bolsa chica a
  0,67 afirma lo mismo para el comprador.
- «Los objetos no significan solos… el significado sale de la relación» → nada rojo llega al contorno de Cañete: la relación
  ausente es la afirmación del remate.

**arte-vectorial**
- «`pathLength="1"` con `stroke-dasharray="1"` y animar `stroke-dashoffset`» → el trazo rojo es un solo `path` así, sin
  medir su largo.
- «Una sola función por línea calculada» → la punta de la plata se posiciona con la misma función `hilo()` que dibuja el
  tronco, para que la cámara la siga sin despegarse.

**teoria-del-color**
- «Mide el par real» y «cuando la simulación acerca dos colores, lo que salva es el claro-oscuro» → rojo #B3261E y sombra
  #6B5646 dan 93 y 90 de gris: casi iguales; por eso el rojo nunca toca la sombra y siempre lleva forma (recuadro, flecha,
  rótulo).
- «El color guía hacia un subconjunto; no identifica» → la atenuación al 35 % baja todo menos el libro y el corregidor; el
  rótulo «la diferencia» dice qué es lo rojo.

**skill-tipografico**
- «La composición afirma relaciones» y «el dato que la distingue va arriba y grande» → en cada ficha la primera línea es la
  forma de obtener el cargo («Comprado a la Corona» / «Premio por servir al rey»); el nombre va abajo.
- «Mantén unidos con espacio indivisible el número y su unidad» → «250 000 pesos», «4 a 9 pesos al año», «20 de abril de
  1697» nunca se parten.

**alineacion-visual**
- «Puntos de anclaje: un elemento que reaparece en otro plano conserva posición, rótulo y unidad» → «Francisco Núñez de
  Villavicencio» se escribe en el mismo lugar de pantalla que «un comerciante» (E10 = E1).
- «El espacio dentro de un grupo, claramente menor que entre grupos» → los exentos a 24 u de la fila pero en sus propios
  lugares; las fichas a 16 u entre sí y 48 u del sillón.

**multimedia-learning**
- «Contigüidad temporal: ¿están disponibles a la vez las partes que hay que relacionar?» → cada imagen llega con su palabra
  (±0,5 s) y las dos cuentas quedan a la vista juntas cuando llega el golpe.
- «Prueba editorial para cada añadido… relación temática no es necesidad conceptual» → fuera el cofre con tres llaves, el
  año del título y la enfermedad: no tienen fuente ni explican el mecanismo.

**canal-historia** (y `movimiento.md`)
- «Si en un beat se mueven varias cosas: papeles (protagonista, apoyo, decoración, quieto)» → cada beat de la tabla nombra
  un foco; el medallón es decoración (marco), la fila es apoyo, el rojo es protagonista.
- «Escalonado parejo prohibido; retrasos de 2–6 c que se acortan» → la fila cae en 0/5/9/13/16/19/21 c, no cada 4 c.
