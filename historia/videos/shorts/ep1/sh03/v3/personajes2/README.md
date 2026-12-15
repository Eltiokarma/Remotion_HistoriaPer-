# sh03 V3 · personajes2: prueba de estilo (silla DIBUJO, 2026-12-12)

Karma rechazó las figuras de `../personajes/` por poco claras (cuerpos de muñeco, figuras chicas de cuerpo entero, sin cara,
manos en bola, achurado sucio, grises que se confunden) y pasó tres referencias de estilo de terceros. Esto es **una prueba de
estilo para aprobar**, no el elenco: tres personajes, medio cuerpo, con cara y manos, en su pose quieta y su pose-gesto. Todo
es SVG por código (`historia/src/shorts/animatic/sh03v3/personajes2/`); no hay imágenes de IA. `../personajes/` queda intacto
como «antes». **Estado: revisión visual del agente; falta la aprobación de Karma.** La segunda vuelta (correcciones, chullo, elenco
completo, objetos y rótulos) está en **§8**; la tercera (chullo tejido, fila variada, manos del cura y espada), en **§9**.

| Archivo | Qué es |
|---|---|
| `hoja_estilo.jpg` | Las 3 figuras en tarjetas verticales (como ref1): quieto, gesto y el gesto sobre papel; el tributario con «entrega» y «no puede pagar» |
| `hoja_estilo_gris.jpg`, `hoja_estilo_360.jpg`, `hoja_estilo_360_gris.jpg` | Prueba de valores y miniatura de celular (360 px de ancho) |
| `cuadro_540x960.jpg` (+ `_gris`, `cuadro_360.jpg`) | Un cuadro del short: el comerciante paga, el corregidor cobra |
| `comparacion.jpg` | Antes (v3, figura entera) y después (prueba), las dos tarjetas a 448 px de alto |
| `hoja_rig.jpg` | El esqueleto entre poses: el rig mezclado a k = 0 · 0,25 · 0,5 · 0,75 · 1 |
| `auditoria.ts` | La auditoría de curvas: `npx tsx videos/shorts/ep1/sh03/v3/personajes2/auditoria.ts` desde `historia/` |

Stills del Studio (`src/Root.tsx`): `hoja-sh03-estilo-tarjetas`, `hoja-sh03-estilo-comparacion`, `hoja-sh03-estilo-rig` y
`cuadro-sh03-estilo` (540 × 960). Los `_gris` y `_360` salen del PNG con la luminancia relativa recodificada (no la media de
canales). La comparación **con las referencias de terceros** quedó fuera del repo, en el scratchpad de la sesión
(`comparacion_con_referencias.jpg`): esas imágenes no son nuestras.

## 1. Las referencias: qué se tomó, qué no y por qué

Lectura propia de las tres (observado), contrastada con la del coordinador:

| Rasgo de las referencias | ref | ¿Se tomó? | Cómo / por qué no |
|---|---|---|---|
| Masas grandes de un valor (negro lleno o blanco) sobre un fondo plano de color, sin achurado ni textura | 1 | **Sí** | Dos valores en la figura: tinta `#2A231C` y luz `#F1E9DA`. El fondo pone el tercero. Se fue el achurado, la aguada, la pluma y la sombra de contacto de la v3 |
| Contorno de un solo grosor, extremos y uniones redondos, del mismo color | 1, 3 | **Sí** | `LINEA` = 5 u en todo (≈ 2,7 px en la tarjeta de 320, ≈ 3,3 px en el cuadro de 540). Las líneas interiores van de 0,6× a 1,3× (cejas, nariz, pliegues) |
| Líneas interiores en blanco sobre las masas negras (costuras, cuellos) | 1 | **Sí** | Botones, abertura de la ropilla, borde de la capa y nudo de la yacolla en luz |
| Medio cuerpo, figura grande cortada por el borde de abajo | 1, 3 | **Sí** | La tarjeta corta a la altura de la cadera; la cabeza mide ≈ 1/5 del ancho de la tarjeta |
| Cara simple con expresión: ojo de punto, ceja, nariz mínima, boca de una línea | 1, 2, 3 | **Sí** | Ojos de punto (el cercano algo mayor), ceja con extremo interior y exterior independientes, nariz de tres cuartos en «L», boca con curva, apertura y torcida. La expresión sale de 8 números (`Cara`) |
| Manos con dedos haciendo un gesto legible | 3 | **Sí** | Mano con palma, cuatro dedos de dos falanges y pulgar; cuatro tipos: `abierta`, `cuenco`, `agarra`, `relajada` (y `oculta`) |
| Pelo como masa negra con rizos en el borde | 1, 2 | **Sí** | Melena rizada de fines del XVII en los dos españoles; corte con flequillo en el tributario |
| Objeto protagonista grande que se lee al instante | 1 | **Sí** | La bolsa abierta con monedas (comerciante), la vara con pomo (corregidor), la pila de monedas (tributario) |
| Acentos de acción (brillo, flecha, objeto que flota) | 3 | **Sí, uno** | Cinco líneas de brillo sobre las monedas del comerciante. El tributario **no** lleva brillo: su plata no luce, se va |
| Proporción de cabeza grande (5–6 cabezas), hombros redondeados | 1, 3 | **Sí** | Cabeza 120 u, hombros 196 u (dos anchos de cabeza), hombros redondos |
| Piel de color, cascos y fondos de colores saturados (azul, verde, morado, naranja vivo) | 2, 3 | **No** | La paleta del canal es tinta + papel + ocre; la piel queda en luz como en ref1, igual para los tres (no se codifica a nadie por el color de piel) |
| El tono de ref1 (gente de hoy, gato, cuerpo relajado de catálogo) | 1 | **No** | Se toma el lenguaje gráfico, no el tono: el tributario no puede sonreír como un empleado de tarjeta (respeto en lo humano, `DIRECCION_DE_VIDEO.md`) |
| El naranja saturado de ref1 | 1 | **No, por ahora** | Se usó el ocre del canal (`#C2A878`, paleta de los episodios). Ver «Lo que no convence» |

No se copió ningún personaje de las referencias: los tres salen de su oficio y de su época.

## 2. El procedimiento de `arte-generativo-svg`

1. **Afirmación** (≤ 25 palabras): «El comerciante paga satisfecho porque recuperará más; el corregidor cobra con la vara; el
   tributario entrega lo que tiene, y a veces no tiene.»
2. **Tamaño final**: el short a 540 × 960 y el celular a ≈ 360 px. Se miró todo a 360 y en grises.
3. **Conceptos** (relaciones distintas, evaluados después de generarlos):

   | Concepto | Claridad | Pertinencia | Veredicto |
   |---|---|---|---|
   | A. La v3 con caras y manos (figura entera) | baja: a 100 px la cara es un punto | buena | descartado: es lo rechazado |
   | B. Medio cuerpo plano, el gesto en la mano y el objeto grande | alta | dice la cadena (bolsa → palma → monedas) | **elegido** |
   | C. Solo cabezas con expresión (ref2) | alta para la emoción | pierde el gesto de pagar/cobrar | descartado |
   | D. Escena con fondo de Lima detrás de las figuras planas | media | suma lugar, resta lectura | para el constructor, no para esta prueba |
   | E. Jerarquía por escala (corregidor más grande) | alta | afirma un rango físico falso | descartado; en el cuadro el corregidor está más chico porque está más atrás |

4. **Esqueleto (rig)**: la pose son números (`Rig` en `figura.ts`): alto de hombros, inclinación y caída de la cabeza, para
   cada brazo ángulo de hombro y de codo, giro de la mano, `escorzo` (0–1, el antebrazo que viene hacia la cámara se acorta)
   y tipo de mano, más los 8 números de la cara. Cinemática directa desde la base del cuello. `mezclaRig`/`entrePoses2`
   mezclan dos poses para animar con `tramo()` (`hoja_rig.jpg`). No hay azar en las figuras (no hace falta `azar()`).
5. **Capas** (orden de pintura): pelo de atrás → cuello → cuerpo y ropa → brazo de atrás → golilla → cabeza, oreja, cara, pelo
   de adelante, sombrero → brazo de adelante → mano → objeto → pulgar. El pulgar va **después** del objeto (la bolsa, la pila):
   así la mano sostiene en vez de mostrar.
6. **Truco de la unión**: cada pieza se pinta con su contorno al doble de grosor debajo y el relleno encima. Brazo y antebrazo
   se funden; cada dedo es su propia pieza y su contorno separa los dedos.
7. **Método del reloj**: cada forma pasa por `conExtremos` al construirse y por `reloj` al final, **después** de girar la
   cabeza (girar saca los puntos de sus extremos).

## 3. Contrastes (medidos con la luminancia relativa de `teoria-del-color`)

| Par | Razón | Grises (0–255) |
|---|---|---|
| Contorno tinta sobre ocre | **6,76:1** (≥ 4,5 ✓) | 36 / 171 |
| Contorno tinta sobre papel | **10,85:1** | 36 / 216 |
| Masa de tinta sobre ocre | 6,76:1 | 36 / 171 |
| Masa de luz sobre ocre | 1,90:1 (la separa el contorno) | 234 / 171 = 63 niveles |
| Masa de luz sobre papel | **1,18:1** | 234 / 216 = 18 niveles |
| Luz contra tinta (dentro de la figura) | 12,84:1 | 234 / 36 |

Medido además en el JPG: el ocre de la tarjeta sale `(194, 167, 120)`, gris 171; el papel, gris 216. En `hoja_estilo_gris.jpg`
los tres valores (36 · 171 · 234) quedan separados por ≥ 63 niveles en el ocre. Sobre papel, luz y fondo quedan a 18 niveles:
las masas blancas solo existen por el contorno. **Por eso el ocre (o un fondo más oscuro que la luz) es necesario**; sobre papel
la figura se lee pero se aplana (ver las tarjetas «sobre papel»).

## 4. Auditoría de curvas (medido, `auditoria.ts`)

| figura · pose | piezas | curvas | extremo sin punto | casi recta | casi liso | manija larga | diminutas |
|---|---|---|---|---|---|---|---|
| comerciante · quieto | 28 | 473 | 41 | 73 | 0 | 0 | 28 |
| comerciante · paga | 32 | 584 | 29 | 69 | 0 | 0 | 31 |
| corregidor · quieto | 23 | 316 | 36 | 45 | 0 | 2 | 10 |
| corregidor · cobra | 31 | 467 | 48 | 61 | 0 | 2 | 23 |
| tributario · quieto | 28 | 426 | 40 | 46 | 0 | 0 | 18 |
| tributario · entrega | 32 | 475 | 23 | 71 | 0 | 0 | 26 |
| tributario · noPuede | 28 | 445 | 39 | 44 | 0 | 0 | 17 |

- **Extremo sin punto**: todos los que quedan están a ≤ 1,5 u de un nodo (medido: 0 a más de 1,5 u en paga, cobra y no puede).
  Partirlos dejaría tramos diminutos; se dejaron. Antes del repaso `reloj` eran 36–60 por figura (la cabeza girada).
- **Casi recta** (punto liso con la manija a 2–15° del eje): vienen de los nodos de Catmull-Rom de ropa, pelo y sombreros. No
  se corrigieron en esta prueba; **0 avisos no se alcanzó**.
- **Manija larga** (2): el ala del sombrero del corregidor.
- **Diminutas**: los ojos, botones y puntas (círculos de 4–5 u de radio partidos en sus extremos), no restos de booleanas.
- La auditoría no evalúa gesto ni anatomía: eso se revisó mirando (§5).

## 5. Rondas (lo que se vio, en orden; las «antes» están en el scratchpad de la sesión, `r/antes_*`)

1. Figuras chicas en la tarjeta (cabeza ≈ 1/7 del ancho) → escala 1,3 y el cuello más abajo.
2. La vara del corregidor cruzaba la cara (mano delante del pecho) → la mano baja a la cintura, del lado de atrás, y la vara
   sube por fuera del pelo.
3. Pelo lacio hasta los hombros: se leía como mujer → melena más corta con rizos en el borde.
4. El bigote en una sola masa se pegaba a la nariz («narizón») → dos trazos finos y una perilla chica.
5. La tira de la chuspa asomaba como una púa sobre el hombro (Catmull-Rom sobre un cuadrilátero fino) → cápsula.
6. Los brazos del tributario asomaban por encima de la yacolla → la yacolla cubre el hombro.
7. La oreja del tributario y las ojeras se leían como anteojos → oreja más chica, sin línea interior; ojeras fuera.
8. «Entrega» con los antebrazos en X → muñecas a ±40 u con `escorzo`; después, manos a los lados de la pila y pulgares delante
   (ref3): la pila sostenida, no mostrada.
9. La bolsa colgada del puño era un nudo ilegible de dedos y cordón → en «paga», la bolsa abierta **apoyada en la palma**, con
   las monedas arriba y el pulgar delante. En «quieto» sigue colgada (cerrada).
10. Manos que salían de la tarjeta en «paga» y «cobra» → brazo más doblado con `escorzo` y la figura corrida.
11. Los dedos de la mano abierta se apilaban en un abanico de rayas → el signo del abanico estaba invertido (convergía); con la
    palma más ancha y el abanico divergente se leen cinco dedos.
12. El cuadro: el corregidor terminaba en el aire (torso de 520 u) → ropa hasta 900 u; la palma quedaba a la izquierda de la
    bolsa (se cruzaban) → la palma del corregidor justo encima de las monedas.

## 6. Rasgos de época y su certeza

Se conservan los del README de `../personajes/` (certeza del rasgo visual, no del dato). Nuevos en esta prueba:

| Rasgo | Fuente | Certeza |
|---|---|---|
| Golilla (cuello blanco plano) en comerciante y corregidor | moda de corte de Carlos II, general, sin página | media-alta |
| Traje negro con botonadura (ropilla) | general | media-alta |
| Sombrero de copa alta del comerciante / ala ancha del corregidor | general; elegidos para distinguirlos en silueta | media |
| Melena rizada de los españoles | moda masculina de fines del XVII, general | media |
| Bigote fino y perilla del corregidor | convención de retrato de autoridad del XVII; **no** es dato de un corregidor concreto | neutro |
| Vara de justicia con pomo de plata (luz) | insignia del oficio (S f. 429 para el oficio; la vara, convención general) | alta |
| Unku, yacolla anudada en el pecho y chuspa listada con flecos | Guaman Poma, 1615; su continuidad en 1696 | media |
| Corte de pelo del tributario con flequillo | como lo dibuja Guaman Poma | media |
| Caras | nadie es retrato: rasgos genéricos; la expresión sale del guion (satisfecho, duro, cansado) | neutro |
| Monedas | la forma (disco) es genérica; no se dibuja cuño | neutro |

## 7. Lo que no convence (honesto)

- **El ocre del canal es apagado** (gris 171, croma bajo). Con él la luz se separa del fondo por 1,90:1; ref1 tiene más
  golpe porque su naranja es saturado. Probar un ocre más vivo es una **excepción de paleta** que decide Gerson/Karma; no se usó.
- **Sobre papel no funciona del todo**: la luz y el papel quedan a 1,18:1; las masas blancas se aplanan. El estilo pide un fondo
  de color o más oscuro que la luz.
- **El corregidor es una columna negra**: capa y ropilla son del mismo valor; solo los separa la línea blanca del borde. En el
  cuadro domina demasiado.
- **El puño sobre la vara** se lee como una pinza con rayas; la mano relajada del comerciante (sobre el vientre) también es
  floja. Las manos abiertas y en cuenco sí se leen.
- **La yacolla** es una masa grande que se come el pecho del tributario; a 360 px el tributario es «cabeza + manta + manos».
- **Cambio de tipo de mano al animar**: el rig cambia el tipo a mitad de la mezcla (k = 0,5): la bolsa pasa de colgada a
  apoyada de golpe y el brazo de cobrar aparece de la nada (`hoja_rig.jpg`). Para animar hace falta un cuadro de transición.
- **El cuadro** deja el tercio de arriba vacío (lugar para rótulos del short) y la vara del corregidor cae fuera del área
  segura (x > 936 de 1080): la tapa la interfaz del celular. Si se aprueba el estilo, la vara pasa al lado de adentro.
- La cabeza es siempre de tres cuartos mirando a +x; de frente o de perfil no existe todavía.
- 0 avisos de curvas no se alcanzó (§4).
- No se probó sobre el fondo de Lima ni con cámara; tampoco los otros 7 personajes.

## 8. Segunda vuelta (2026-12-12): correcciones, chullo, elenco, objetos y rótulos

**Estado: render técnico correcto y revisión visual del agente (dos vueltas por hoja). No aprobado por Karma ni por Gerson.**
Código nuevo en `src/shorts/animatic/sh03v3/personajes2/`: `figura.ts` (núcleo: rig, manos, cabezas en tres vistas, pelo,
sombreros, chullo), `elenco.ts` (los 10 tipos, sus poses y `figura2`), `objetos2.ts`, `Rotulo2.tsx`, `Hojas2.tsx`.
`../personajes/` no se tocó. Las imágenes «antes» de esta vuelta (las JPG de la prueba aprobada) quedaron en el scratchpad de
la sesión, `antes_v2/`; aquí siguen `hoja_estilo*.jpg` y `cuadro_540x960*.jpg` como registro de la prueba.

| Archivo | Qué es | Still |
|---|---|---|
| `hoja_elenco.jpg` (+ `_gris`, `_360`) | Los 12 del elenco con su rótulo de pantalla a escala del short | `hoja-sh03-elenco-elenco` |
| `hoja_poses.jpg` (+ `_gris`, `_360`) | 14 poses con su beat, cabezas en tres vistas y el cruce de manos quieto → paga | `hoja-sh03-elenco-poses` |
| `hoja_objetos.jpg` (+ `_gris`, `_360`) | Bolsa (llena, abierta, vacía, punteada), sitial apagado/encendido, corona y coronita, libro de dos cuentas, padrón | `hoja-sh03-elenco-objetos` |
| `cuadro_540x960_v2.jpg` (+ `_gris`, `_360`) | El cuadro corregido: el comerciante (luz) paga, el corregidor cobra | `cuadro-sh03-paga-v2` |
| `cuadro_fila_540x960.jpg` (+ `_gris`, `_360`) | La fila con chullo (5 tributarios) y un exento (el anciano, apartado 40 px) | `cuadro-sh03-fila` |
| `rotulos.md` | Cada rótulo: texto, beat, fuente, estado y lectura a 17 c/s | — |

### 8.1 Qué se corrigió (de §7)

| Problema de la prueba | Corrección | Cómo se comprobó |
|---|---|---|
| Comerciante en tinta, compitiendo con el corregidor | Comerciante en **luz** (ropilla y mangas), detalles en tinta (puños, botones, copa) | observado en las hojas y en `_gris` |
| Corregidor «columna negra» que domina | Capa más angosta (±112–116 u), encuadre s 1,12 en el cuadro | observado |
| Vara fuera del área segura | La vara cae en x ≈ 890 de 1080 en `cuadro_540x960_v2` (≤ 936) | observado en el PNG |
| Vara invisible sobre la capa (tinta sobre tinta) | Filete de luz alrededor de la vara (`halo`): el intervalo separa figura y fondo | observado en «amenaza» y «golpea» |
| La yacolla se come el pecho | Nudo alto (y 34), puntas cortas, el unku visible debajo; y la yacolla en **luz** con dos listas, para que la masa negra sea solo del poder | observado |
| Puño sobre la vara en pinza | Puño de una sola masa con nudillos, tres líneas de dedos y el pulgar encima | observado; a 360 px se lee como puño, no como mano |
| Mano relajada sin forma | Mitón con líneas de dedos y pulgar | observado, todavía floja (ver 8.5) |
| Salto de mano y de bolsa al mezclar poses | Cruce corto de tipo de mano (k 0,42–0,58 con suavizado, las dos manos con opacidad cruzada) y la bolsa como parámetro `bolsa` 0 → 1 que interpola la forma (14 nodos) y viaja del puño a la palma | fila «cruce» de `hoja_poses.jpg`: 7 instantes, la bolsa no salta |
| Cabeza solo de tres cuartos | Cabezas de frente y de perfil (la fila y el cacique van de frente; el perfil no lo pide el plan, queda disponible) | `hoja_poses.jpg`, fila de cabezas |
| Fondo | Ocre del canal `#C2A878` en todo; la paleta no cambió | — |

### 8.2 Contrastes (medido, luminancia relativa WCAG; grises recodificados 36 · 234 · 171)

| Par | Razón | Lectura |
|---|---|---|
| luz `#F1E9DA` / tinta `#2A231C` | 12,84:1 | el contorno y los detalles se leen siempre |
| tinta / ocre `#C2A878` | 6,76:1 | el corregidor (y la vara) contra el fondo |
| luz / ocre | 1,90:1 | **bajo**: el comerciante y los andinos se separan del fondo por el contorno de tinta, no por su valor |

En `hoja_elenco_gris.jpg` el corregidor, el funcionario, Castelfuerte y el cura son las únicas masas oscuras (observado). La
regla «masa negra solo para el corregidor» se cumplió en el par comerciante–corregidor y en los andinos (yacolla en luz); el
funcionario, el virrey y el cura siguen en tinta porque son el mismo poder (inferido: es una decisión a confirmar).

### 8.3 Auditoría de curvas (medido, `auditoria.ts`, ahora con los 10 tipos y los objetos)

0 «casi liso» en todas las figuras y objetos; «manija larga» solo 1 en el corregidor (la capa). Siguen avisos de «extremo sin
punto» (7 a 67 por pose) y «casi recta» (31 a 88): salen sobre todo de piezas giradas después del pase `reloj` (cabeza
girada, figura inclinada, vara rotada), donde los extremos ya no caen en nodos. No se llegó a 0 avisos. El anciano es el peor
(67 · 88): arrugas y bastón. Objetos: corona, libros y padrón con 0 extremos sin punto; el sitial 4; la coronita 4.

### 8.4 Rasgos de época y su certeza (nuevos)

| Rasgo | Fuente | Certeza |
|---|---|---|
| **Chullo** del tributario (copa redondeada, orejeras, ribete, pompón, trenzas con borlas, rombos) | **decisión de Karma, fecha [VERIFICAR]**. El tejido de punto llega con los españoles y el chullo con orejeras está documentado después; Guaman Poma (1615) dibuja otros tocados para el Collao. Nunca va en un rótulo | baja como dato de 1696; es elección de estilo |
| Tricornio, peluca, casaca y espada de Castelfuerte (1724-1736) | moda militar de corte de principios del XVIII, general | media-alta |
| Bonete y sotana del cura | general | alta |
| Vara de mando del cacique, banda de tocapu | vara: plan v3 §2.6; tocapu: Guaman Poma, sin folio | media; rótulo [VERIFICAR] |
| Muleta en T, bastón | genéricos | neutro |
| Talega y vara corta del funcionario | inferido para distinguirlo del corregidor; sin fuente | baja |
| Sitial | símbolo del cargo; su forma [VERIFICAR] | baja |
| Corona real cerrada con orbe y cruz | convención general de la Corona de España | media |

### 8.5 Lo que no convence

- **Rombos del chullo a 360 px**: en la hoja completa reducida a 360 no se leen (observado en `hoja_elenco_360.jpg`); en el
  cuadro de la fila, con la cabeza a ~40 px, apenas. Leerlos pide la cabeza a ≥ 70 px en el short.
- **La fila es idéntica**: cinco tributarios iguales salvo la cabeza y el vaivén de las trenzas; falta variar alto y gesto.
- **El cura** con las manos cruzadas sobre el breviario: las manos parecen garras. **La mano relajada** sigue floja.
- **Golpea el suelo**: la vara cruza toda la capa en diagonal y el pomo sube por encima de la cabeza; se lee, pero es largo.
- **La amenaza** quedó en 12°, no en los 18° del plan: a 18° la vara pasaba detrás de la cabeza.
- **Castelfuerte**: la espada casi no se ve; la peluca en luz se confunde con la cara a 360 px.
- **Cañete apagado** se lee como silueta punteada, pero sin cara no se sabe que es el comerciante salvo por la copa.
- La auditoría de curvas no llega a 0 (8.3).
- Los objetos no se probaron dentro de un cuadro del short (solo en la hoja).

## 9. Tercera vuelta (2026-12-12): chullo tejido, fila de personas distintas, manos del cura y espada

**Estado: render técnico correcto y revisión visual del agente (de dos a seis rondas por pieza, cada una mirada a tamaño real,
a 360 px y en gris). No aprobado por Karma ni por Gerson.** Pedido de Karma sobre §8.5. Las imágenes «antes» (las JPG de §8:
`hoja_elenco*`, `hoja_poses*`, `cuadro_fila*`) quedaron en el scratchpad de la sesión, `antes_v3/`. La API que usa el
constructor no cambió: mismos nombres, firmas, poses y anclas; todo lo nuevo es opcional y sin pasarlo sale lo de siempre
(salvo el dibujo del chullo, la mano del cura y la espada, que son lo que se pidió cambiar).

| Archivo | Qué es | Still |
|---|---|---|
| `cuadro_fila_540x960.jpg` (+ `_gris`, `_360`) | La fila recompuesta: cinco tributarios distintos en diagonal, el corregidor arriba y el exento aparte | `cuadro-sh03-fila` (con la rejilla de tercios: `cuadro-sh03-fila-rejilla`) |
| `cuadro_chullo_cerca_540x960.jpg` (+ `_gris`, `_360`) | **Nuevo.** Cabeza y hombros con el chullo de cerca, donde los rombos sí se leen | `cuadro-sh03-chullo-cerca` |
| `hoja_elenco.jpg` (+ `_gris`, `_360`) | Regenerada: chullo nuevo, cura con el breviario, Castelfuerte con la espada (tarjeta más alta) | `hoja-sh03-elenco-elenco` |
| `hoja_poses.jpg` (+ `_gris`, `_360`) | Regenerada: chullo nuevo en las tres vistas, cura con el breviario | `hoja-sh03-elenco-poses` |

### 9.1 Qué cambió

| Pedido | Qué se hizo | Dónde |
|---|---|---|
| El chullo parece casco o corona a tamaño de celular | Copa blanda ajustada a la cabeza que baja hasta las cejas; copa y orejeras en **una sola pieza** (las orejeras bajan sobre las orejas hasta la quijada y dejan ver la mejilla); sin banda ocre (el ocre sobre el fondo ocre dibujaba un ala); pompón chico y lanudo (borde festoneado) en vez de esfera con brillo; los rombos pasan a **una franja tejida simple** de dos rayas con un motivo por persona (zigzag, rombos chicos o puntos) | `chullo()` en `figura.ts` |
| Rombos solo en la vista cercana | `chullo: { cerca: true }`: la franja con rombos **anidados** (tinta, anillo de luz, centro de tinta) como la referencia, una fila de rombos chicos arriba y el **elástico** del borde en puntadas cortas | `OpcionesChullo`, `cuadro-sh03-chullo-cerca` |
| Los cinco tributarios son clones | `filaTributarios(n, semilla)`: todo con `azar()`. Alto repartido de −5 % a +5 % (medido en la semilla 1696: 0,943–1,048); edades repartidas en 18–55 (35, 29, 49, 46 y 20 años); cara (ancho, quijada, nariz, separación de ojos, boca); expresión dentro de «cansado, no vencido»; postura (hombros, cabeza, peso sobre una cadera); surcos desde los 32 años y patas de gallo desde los 44; motivo del chullo, largo y vaivén de las trenzas; pelo negro bajo el chullo en dos de los jóvenes. El **primero** (el que va a pagar) lleva la **chuspa en la mano**; otro, la **yacolla con franja ancha** | `elenco.ts` (`Opciones2.rostro`, `chuspa`, `yacolla`, `peloBajo`, `chullo`); `cara(..., rasgos)` y `cabezaNodos(..., ancho, quijada)` en `figura.ts` |
| Variante cercana con chullo grande | Cabeza y hombros a escala 3,1 (la cabeza mide ~1/3 del ancho, 124 px a 360) | `CuadroChulloCerca2` |
| La mitad de arriba del cuadro de la fila, vacía | Esquema C (asimetría equilibrada) sobre la rejilla de tercios: la fila sube en **diagonal y en profundidad** desde abajo a la derecha (escala 0,82 → 0,60, suelo 1496 → 1240) hasta el tercio de arriba a la izquierda, donde está el **ancla**: el corregidor que cobra, cortado por su nivel (y 742, cerca del tercio 640). El exento, aparte a la derecha (plan E2). Los dos rótulos, con el borde derecho en x 936 (margen del área segura), en el aire que deja la diagonal. Todo dentro de x 96–936, y 216–1500 | `CuadroFila2` (prop `rejilla` para la comprobación) |
| Manos del cura como garras | Mano nueva `sostiene`: dorso de canto, dedos juntos en una masa (van **detrás** del libro) y el pulgar **delante**, sobre la tapa. El libro va **entre** las dos manos y su ancho sale de la distancia entre las muñecas: lo sostienen siempre. Tapa en tinta con filete de luz, canto de las hojas, cruz y cinta en luz | `mano(..., 'sostiene')` en `figura.ts`; pose `cura.quieto` |
| La espada de Castelfuerte casi no se ve | La espada sale del **puño** (lo sigue al animar): empuñadura hacia arriba y adelante con filete de luz, pomo en luz sobre el puño, **gavilanes y concha en luz** separados del puño (lo que dice «espada» y no «bastón»), vaina con filete de luz, boquilla y contera en luz, que **sale de la silueta** de la casaca hacia atrás y abajo. La otra mano se apartó (tapaba la guarda). En la hoja, la tarjeta se subió (cuello y 360, escala 1,1) porque cortaba la cadera | `elenco.ts`; anclas nuevas `espada`, `vaina` |

Opciones nuevas, todas opcionales: `Opciones2.chullo`, `rostro`, `chuspa`, `yacolla`, `peloBajo`; tipo de mano `sostiene`;
exportaciones nuevas `filaTributarios`, `Variante2`, `OpcionesChullo`, `Rasgos`, `CuadroChulloCerca2`; anclas nuevas
`espada`, `vaina`, `chuspa`. Cambiaron los números de dos poses (`castelfuerte.quieto`: mano de la espada y la otra mano;
`cura.quieto`: brazos y tipo de mano), no sus nombres.

### 9.2 Contrastes y tamaños

| Par o medida | Valor | Etiqueta |
|---|---|---|
| luz / tinta (rombos del chullo, guarda y pomo sobre la casaca, pulgares sobre la tapa) | 12,84:1 | medido (luminancia relativa) |
| tinta / ocre (vaina fuera de la casaca, trenzas, pompón) | 6,76:1 | medido |
| luz / ocre (copa del chullo contra el fondo) | 1,90:1: la separa el contorno, no el valor | medido |
| Grises en `cuadro_chullo_cerca_540x960_gris.jpg`, zona de la copa | 171 (ocre) · 234 (luz) · 36 (tinta): tres valores separados ≥ 63 niveles | medido en el JPG |
| Cabeza con chullo en la fila, a 360 px | 36–48 px de alto (de atrás hacia adelante) | medido (escala × 180 u) |
| Cabeza con chullo en el cercano, a 360 px | ≈ 124 px | medido |
| Alto de los cinco (semilla 1696) | 0,943 · 0,982 · 1,000 · 1,021 · 1,048 | medido |

### 9.3 Lo que se vio en cada ronda (observado)

1. Chullo de frente: ya se leía como gorro, pero la cara quedaba chica dentro de una capucha → copa más ceñida (±57, techo −84)
   y orejeras que dejan ver la mejilla (borde interior en ±44).
2. Chullo de tres cuartos roto: la línea doble del ribete se escalaba en x desde el centro y cruzaba la cara como una visera; la
   raya de la franja tocaba el borde de la frente → ribete calculado por la normal y, al final, **sin línea continua** (se leía
   como visera de casco): de cerca, solo puntadas cortas perpendiculares; la franja cercana sube 7 u.
3. Fila: la primera recomposición (diagonal hacia la derecha) dejaba sin lugar al rótulo del exento → se reflejó: la fila sube
   hacia la izquierda, al corregidor, y el aire de arriba a la derecha queda para los rótulos.
4. El exento tocaba al primero de la fila → fila más chica y corrida; separación ≈ 36 px a 540.
5. «indio tributario» salía del área segura (borde derecho en x ≈ 1029) → los dos rótulos con el borde derecho en 936; el
   corregidor a x 270.
6. Alturas sorteadas una por una: salieron todas juntas (0,943–0,977, todas bajo 1) → reparto fijo de −5 % a +5 %.
7. La chuspa en la mano le tocó al del medio y la tapaba el de adelante → la lleva el primero de la fila.
8. Espada: primero la tapaba el borde de la tarjeta; después se leía como bastón (la guarda bajo el puño y la otra mano) →
   tarjeta más alta, guarda separada del puño y más grande, la otra mano a un costado.

### 9.4 Lo que no convence (honesto)

- **El chullo sigue siendo [VERIFICAR] como dato de 1696** (§8.4). Esta vuelta cambió cómo se lee, no su certeza.
- **La franja tejida lejana no se lee a 360 px** (observado): a 36–48 px de cabeza solo queda una raya. Es a propósito (el
  motivo era lo que se leía como joyas), pero los motivos distintos por persona solo se ven de cerca o en la hoja.
- **La variación es sutil a 360 px** (observado): se notan el alto, la profundidad, la chuspa en la mano, la yacolla con franja,
  el pelo bajo el chullo y las arrugas del mayor; los rasgos finos (nariz, ojos, boca) apenas. Los brazos siguen todos colgando
  igual: la postura varía en hombros, cabeza y cadera, no en los brazos.
- **Choque con el plan** (inferido): `plan_animacion_v3.md` C12 dice «del mismo alto entre sí»; Karma pidió ±4–6 %. Se hizo lo
  de Karma; el plan hay que actualizarlo o decidir.
- **El cuadro de la fila es una prueba de composición, no el plano del animatic**: el corregidor arriba con su «nivel» y la fila
  en diagonal son una propuesta para el constructor; el plan pide 7 adultos y aquí hay 5 más el exento.
- **La orejera de tres cuartos** tapa el borde de la cara del lado cercano; se lee como gorro con orejera, pero el ojo cercano
  queda justo al lado del borde.
- **La espada** se lee en la hoja y a tamaño de tarjeta; a 360 px de la hoja completa es una raya diagonal con un punto claro.
  En un cuadro del short (Castelfuerte a medio cuerpo) debería bastar; no se probó en un cuadro.
- **El breviario** cae a la altura de la cintura, no del pecho: los brazos cuelgan (el rig no permite subir el codo sin
  escorzo extremo). Se lee como «sostiene el libro», no como «lee».
- La auditoría de curvas sigue sin llegar a 0 (`auditoria.ts`, ahora con el cura con libro, el chullo cercano y los cinco de la
  fila): 0 «casi liso» y 0 «manija larga» en todos; «extremo sin punto» 27–92 y «casi recta» 35–82 (los peores, los de la fila
  con pelo bajo y chuspa en la mano: piezas giradas por la inclinación del cuerpo).
