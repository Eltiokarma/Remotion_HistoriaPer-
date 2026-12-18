# sh03 partido en dos · armado y render (2026-12-16)

Pedido de Karma: «Arma los video… no se va a cambiar el propósito de lo que se dice». Guiones: `guiones.md` (con el cotejo con
Quiroz). Voz: `voz/README.md`.

## Cómo está hecho

Ninguna imagen nueva: cada parte es un **montaje de trozos de la V4e** aprobada. El código está en
`historia/src/shorts/animatic/sh03v3/partido/`:

- `tramos.ts` dice, para cada segundo de la parte, qué segundo de la V4e se dibuja. Un tramo empieza con un corte duro; dentro, la
  imagen sigue sus anclas (palabra de la parte ↔ palabra de la V4e) y se sostiene en `hasta`, para que en las pausas no asome el
  plano siguiente de la V4e.
- `ParteSh03.tsx` dibuja `ImagenSh03` (lo visual de `ArbolSh03`, separado de su sonido) en ese segundo, pone la voz de la parte, su
  música, y los efectos de la V4e llevados a la parte (`MapaSonidoSh03` en `SfxV4.tsx`: un efecto suena si su momento se ve a
  velocidad casi real y cabe entero antes del corte; si no, no suena).
- Composiciones `sh03-parte1` (3144 cuadros) y `sh03-parte2` (3154), 540 × 960, en `src/Root.tsx`. La V4e (`animatic-sh03-v3`)
  queda igual: solo se separó su imagen de su sonido. Único cambio audible en la V4e: los cinco efectos del virrey pasan por el `Sfx`
  de sh03, cuyo fundido de salida llega a 0 un cuadro antes (el arreglo del clic de la auditoría del 12-12).

## Parte 1 · «El virrey que pagó 250 000 pesos» (104,81 s)

| Segundos | Voz | Imagen (plano de la V4e) |
|---|---|---|
| 0–23,3 | «Virreinato…» hasta «…rey de España.» | P0–P8 tal cual; P8 se sostiene en la pausa |
| 24,1–28,8 | «Y abajo de todo, cada indio varón adulto…» | Q4, la fila de tributarios; se sostiene en la pausa |
| 28,8–55,6 | «y esa plata…» hasta «…prohibirlos.» | Q10–Q12 (sin Q9, el corregidor que cobra) y los planos del virrey de la V4e |
| 55,6–89,5 | «La venta de cargos…» hasta «…al Perú.» | T5 en adelante, tal cual; R5 (el barco) se estira a 0,56 sobre el silencio nuevo |
| 89,5–104,8 | «¿Era corrupto?…» hasta «…pesos.» | R6–R10; **en R7 («ningún robo») sale el arco rojo y queda el recuadro** (guion) |

Música: aprender-a-medir (bajo, presente en los respiros de «abajo» y «España») → sillón vacío (Suno) en la pausa tras
«prohibirlos» → la cama s06-puente → **se retira desde «Pero nunca se sentó» y calla con «al Perú»** → 1,6 s de silencio → el tema
del canal entra con «¿Era corrupto?» y su último ataque cae en «pesos».

## Parte 2 · «Las dos cuentas del corregidor» (105,13 s)

| Segundos | Voz | Imagen |
|---|---|---|
| 0–3,9 | «Virreinato del Perú, 1696.» | P0, el mapa |
| 3,9–7,0 | N1: «En una tierra donde el cargo de virrey se compraba,» | P3: el sillón con «250 000 pesos ≈ US$ 9 millones*»; el rótulo «virrey» entra con «virrey» |
| 7,0–8,4 | «en cada provincia,» | P10, los corregimientos |
| 8,4–9,1 | «un corregidor» | P11, con su rótulo |
| 9,1–16,9 | «les exigía a los indios, el pueblo conquistado, de cuatro a nueve pesos al año: el tributo para el rey.» | Q5–Q8 anclados palabra por palabra (la V4e decía casi lo mismo); «4 a 9 pesos al año» en pantalla |
| 16,9–20,3 | «Aunque no es de sorprender que este cargo también se comprara.» | R1 de B5B6: la etiqueta del cargo cae sobre la vara en «comprara» |
| 20,3–33,9 | «Desde 1678…» hasta «…en su provincia.» | B5B6 tal cual (la etiqueta «en venta desde 1678») |
| 33,9–42,9 | frase 9, repuesta: «El corregidor cobraba el tributo… un libro.» | Q9–Q12 |
| 42,9–98,3 | «El corregidor cobraba incluso…» hasta el golpe y su silencio | B5B6 R9 → T4 tal cual; el golpe con su arco rojo |
| 98,3–99,5 | N2: «Y aun así,» | el golpe, quieto |
| 99,5–105,1 | «la venta de cargos duró hasta 1812.» | T5: la línea 1696 → 1812, anclada a «mil ochocientos doce» |

Música: aprender-a-medir (bajo; presente en el respiro tras «provincia») → sh03-dos-cuentas (Suno) con el mismo relevo y la misma
alineación con la voz que en la V4e, que adelgaza hasta el golpe → **silencio del golpe** → el tema del canal entra con «Y aun así» y
su último ataque cae en «doce».

**Cambio respecto del guion:** el guion ponía N2 «sobre el libro de las dos cuentas, quieto». Va sobre el golpe quieto solo en «Y aun
así»; con «la venta de cargos» corta a la línea 1696 → 1812 de la V4e, porque el año es un dato clave que tiene que estar en
pantalla cuando se dice (`historia/CLAUDE.md` §5) y ocho segundos de la misma imagen quieta rompen el cambio cada 3 s.

## Mediciones (MP4 renderizados en el contenedor, 540 × 960)

| | Parte 1 | Parte 2 |
|---|---|---|
| Composición | `sh03-parte1` | `sh03-parte2` |
| Archivo (en `historia/out/sh03-partido/`, fuera de git) | `sh03_parte1.mp4` | `sh03_parte2.mp4` |
| Duración (ffprobe) | 104,81 s (3144 cuadros) | 105,15 s (3154 cuadros) |
| Sonoridad integrada (ebur128) | −15,9 LUFS | −16,0 LUFS |
| LRA | 3,7 LU | 4,0 LU |
| Pico | −3,8 dBFS | −4,5 dBFS |
| Tramos bajo −50 dB de 0,4 s o más | uno: 87,76–89,37 s (el silencio tras «al Perú») | uno: 96,79–98,33 s (el silencio del golpe) |
| Render | no se midió el inicio | 300 s de pared (del fin de la parte 1 al fin de la parte 2, con el empaquetado) |

- **Cortes de plano** (`select=gt(scene,0.25)`): caen donde los pone `tramos.ts`; ningún plano de 1 a 3 cuadros entre dos cortes
  (no hay destellos del plano siguiente de la V4e). El plano más corto del gancho de la parte 2 es «un corregidor» (0,73 s).
- **Cuadros revisados** a 270 × 480 en los cortes y en los planos nuevos (hojas en el scratchpad de la sesión): todo lo que se ve es de
  la V4e; en R7 de la parte 1 no está el arco.
- **No medido:** la música bajo la voz en dB (los niveles son los de la V4e: −20,6 dB la temporal, −22 dB las de Suno, −24 dB el tema
  bajo la voz), si los cruces de música caen en pulso, y cómo suenan los empalmes. **Nadie lo escuchó.**

## Lo que queda para Karma

1. **La frase 9 en la parte 2** («El corregidor cobraba el tributo, y esa plata…»): es la propuesta nuestra del guion, y Karma no dijo
   nada de ella. Está puesta. Si no la quiere, se quita sin tocar lo demás (−9 s).
2. **El corregidor sin presentar en la parte 1.** En Q4 («Y abajo de todo…») se ve arriba, chico y sin rótulo, la figura negra del
   corregidor (el plano de la V4e tenía la pirámide), y en R7 («ningún robo») queda el recuadro rojo sobre su libro (lo pedía el guion).
   La parte 1 ya no lo nombra. Si molesta, la salida es dibujar esos dos planos sin él.
3. **N1 va rápido:** unas 6,3 sílabas por segundo en las tres tomas (la referencia es 5,8). Si se oye apurado, se regenera con `[slow]`.

## Ronda 1 de Karma sobre la parte 2 (2026-12-16)

Lo que pidió, al ver la parte 2: «Quitar: 0.33 al 0.42» (la frase 9: «se repite y también es redundante con el texto»), «No se
entiende el 48s» (R10, la chuspa que se amarra), «quitemos todos los fondos de casitas cuando no sea preciso», cinco ciudades en el
mapa con una en Puno, y «cambiemos el final. Es muy súbito… como nunca se les castigó, el final es triste y eso está bien».

| Segundos (nuevos) | Voz | Imagen | Cambio |
|---|---|---|---|
| 6,96–9,40 | «en cada provincia,» + 1,0 s de pausa | P10 con **Trujillo, Cuzco, Arequipa, Puno y La Paz** rotuladas de a una | antes: solo Paucarcolla, 1,4 s |
| 17,86–38,19 | «Aunque no es de sorprender…» hasta «…eximía,» | R1 → R9 de corrido, como en la V4e | **fuera la frase 9** (−9,0 s) |
| 38,19–41,22 | «es decir, a los que no tenían que pagar.» | R9 sostenido con el rótulo **«exentos por ley»** | **fuera R10** (la chuspa) |
| todo | — | `FondoPueblo` sin iglesia, casas ni camino (variante `sinPueblo`) | **sin casitas** |
| 95,66–107,0 | N3: «¿Y los corregidores? Al dejar el cargo, a cada uno le hacían un juicio. Pero le pagaban al juez… y se iban sin castigo.» | plano nuevo en el salón (`FinalSh03.tsx`): el corregidor, «juicio de residencia», la bolsa a la mano del «juez», el sello **IMPUNE** en «castigo» y la fuente | **final nuevo** |

Fuente del final: Quiroz (2013), p. 68, citando el «Discurso» de Jorge Juan y Antonio de Ulloa: «simplemente sobornaban al juez
encargado de la tradicional averiguación oficial, para evitar el castigo efectivo».

Música: igual que antes hasta el golpe (el relevo a «dos cuentas» se corre a «El corregidor cobraba incluso», 34,9 s, leída desde
4,86 s de su pista para que su golpe siga cayendo en el de la voz); el tema del canal entra con «Y aun así» y su último ataque cae
en el sello (103,68 s); −24 dB bajo la voz, −18 dB después, se apaga en el último 1,5 s.

**Medido sobre el MP4 (540 × 960):** 107,008 s (3210 cuadros); −16,0 LUFS integrados, LRA 4,6 LU, pico −4,6 dBFS; tramos bajo
−50 dB de 0,4 s o más: el silencio del golpe (88,77–90,31 s) y el fundido final (106,14–107,0 s). Cortes de plano: ninguno de menos
de 4 cuadros. Render: 305 s de pared en el contenedor. **Nadie lo escuchó.**

La V4e (`animatic-sh03-v3`) y la parte 1 no cambian: todo va por `src/shorts/animatic/sh03v3/variante.ts` y solo la parte 2 lo
enciende. Las reglas que salieron de esta ronda están en `historia/videos/shorts/FLUJO_SHORTS.md` (19–23).

## Ronda 2 de Karma sobre la parte 2 (2026-12-16)

| Pedido | Qué se hizo |
|---|---|
| Vacío entre 8 y 9,5 s | Fuera la pausa de 1 s tras «en cada provincia» (voz idéntica bit a bit a la de la ronda 1 sin pausa) y todo re-anclado: −1,0 s |
| Unir el corregidor y los corregimientos | `MapaCorregidor.tsx` (6,96–9,12 s): el mapa arriba (70 %) con las cinco ciudades y casi todos los corregimientos (zoom 2,35); el corregidor abajo (30 %), cortado a media sotana, sube con «un» y se rotula «corregidor» |
| Color en los objetos (teoría del color) | Matiz leve y oscuro, lejos del ocre: cuero `#8E6A46` (látigo, vara, tapas), tejido `#3F6A72` (chuspa), tela `#5F7A52` (bolsa), plata `#7A8A94` (monedas, pomo). Pendiente: la moneda de B1B2 sigue en luz |
| Negritas (tipografía) | La máquina (Special Elite) no tiene negrita: la línea 1 de los rótulos y las cifras clave («1678», «250 000») van en Plex Mono 600 |
| Fondos con más detalle, sin exagerar | Salón, plaza y altiplano redibujados (sillares, cornisa, cerros en capas, pasto); las paredes lisas pasan a `MuroMesa`/`Liso` con textura |
| Sombras | Sombra de contacto bajo objetos y de pie bajo las figuras enteras, y bajo el sitial |
| Efectos de sonido (Audiovisión 1 y 2) | `SonidoParte2.tsx`: destello en «virrey», piedritas en el pulso del mapa, un tic por ciudad, carpeta al subir el corregidor, clics de madera en las etiquetas, roce de tela en la bolsa; viento de puna y murmullo en el juicio. **Sin látigo**: la V4e decidió no sonorizar la violencia. FAL no tiene credencial en la sesión y la clave de ElevenLabs no tiene permiso de `sound_generation` (401): todo sale de la biblioteca |
| (visto en la hoja) | La fuente del final iba en tinta sobre la sotana negra y no se leía: ahora va sobre una placa de papel |

Todo lo visual va detrás de la variante `pulido`, que solo enciende la parte 2: la V4e sale idéntica al píxel (8 cuadros
comparados) y la parte 1 no cambia.

**Medido sobre el MP4 (540 × 960):** 106,005 s; −16,0 LUFS integrados, LRA 4,6 LU, pico −4,4 dBFS; tramos bajo −45 dB de 0,8 s
o más: el silencio del golpe (87,76–89,31 s) y el fundido final (104,96–106,0 s). Render: 307 s de pared. **Nadie lo escuchó.**

## Ronda 3 de Karma sobre la parte 2 (2026-12-17)

| Pedido | Qué se hizo |
|---|---|
| «exentos por ley» se salía por la derecha (37–38 s) | El borde derecho de la tira queda a 48 px del borde (x = 1032 − ancho) |
| Las cintas de los exentos, de otro color | Con `pulido`, las cuatro cintas de los exentos van en rojo de culpa (§1.3: es el cobro que la ley no permitía); las demás siguen en luz. La V4e no cambia |
| El viento («estática») un poco fuerte al entrar | Viento de la puna de 0,40 a 0,22 (≈ −5 dB; queda ≈ 27 dB bajo la voz) y entrada de 2 s en vez de 1 s |
| Ponle sonido al látigo | Revierte la decisión de la V4e («no se sonoriza la violencia»): un chasquido de látigo en «fuerza» (52,8 s) con un golpe sordo bajo. `sfx/higgsfield/57-latigo`: Epidemic Sound «Weapons, Whip, Bull Whip, Short, Classic Whip Crack» (`f454005c-…`), bajado por Higgsfield, recortado a 0,79 s. Licencia: la de Epidemic Sound vía Higgsfield, como los demás efectos del catálogo [VERIFICAR antes de publicar] |

**Medido sobre el MP4 (540 × 960):** 106,005 s; −16,0 LUFS integrados, LRA 4,6 LU, pico −4,4 dBFS; el látigo llega a −8,7 dBFS.
Render: 299 s de pared. **Nadie lo escuchó.**

## Ronda 4 de Karma sobre la parte 2 (2026-12-17): guion rearmado

Voz nueva (N5 + V4e 20–26 + N3, 85,50 s; ver `guiones.md` y `voz/README.md`). Imagen: cada frase de N5 sobre el plano de la V4e
que dice lo mismo, anclado palabra por palabra (`tramos.ts`).

| Pantalla | Qué cambió |
|---|---|
| Fuera | el sillón del virrey con sus 250 000 pesos (era la parte 1), «hijos de españoles», la lista de exentos (R11), la regla hasta 1812 (T5) |
| El 1812 | en la etiqueta del cargo, segunda línea «hasta 1812», escrita justo después de «1678» (R2) y a la vista en la Corona y la bolsa |
| La regla de la revisita | arranca en 1678 (la venta del corregimiento) y no en 1696 (el conde, que esta parte no nombra) |
| Rótulos | «corregidor» una sola vez (el panel del mapa); Q1 ya no lo repite. Etiqueta en dos líneas alineadas a la izquierda; las dos cifras en la negrita de los datos |
| Color | el rojo queda para la culpa: las cintas de los exentos y el sello IMPUNE. El 1812 va en tinta, como el 1678 |
| Sonido | sin el destello del sillón ni los clics de la regla; el viento entra con la fila de tributarios (no en el mapa); la música sube en el respiro tras «provincia.», releva a «dos cuentas» en «Pero el corregidor» y el tema entra con N3 |

**Medido sobre el MP4 (540 × 960):** 88,405 s; −15,9 LUFS integrados, LRA 4,7 LU, pico −3,8 dBFS; bajo −45 dB de 0,8 s o más: el
silencio del golpe (75,50–77,07 s) y el fundido final. 31 cortes de plano, ninguno de menos de 0,5 s. Render: 267 s de pared.
**Nadie lo escuchó.**

## Ronda 5 de Karma sobre la parte 2 (2026-12-17)

| Pedido | Qué se hizo |
|---|---|
| Fuera «se llamaba revisita» | Voz sin la frase 21; la imagen pasa por el rótulo «revisita · recuento de indios» bajo «y la revisita descubrió el truco» |
| Fuera «la segunda era más corta» (~1:10) | Voz sin la frase; la línea que compara las dos columnas pasa en los 0,9 s de aire antes del golpe |
| Final con pregunta explícita | N6: «¿Y alguna vez castigaron a los corregidores?…» (ver `guiones.md`) |
| No Paucarcolla | El medallón «su provincia» (Q1–Q3) centra **Azángaro** con `pulido` |
| El 1812 en otra etiqueta | La etiqueta del cargo vuelve a «en venta desde 1678». Epílogo nuevo, 1,3 s después del sello: la vara de R2 y una etiqueta **invertida** (tinta con letra de papel), «se siguió vendiendo / **hasta 1812**» (año a 104 px en negrita), que cae con peso (clic de madera y golpe sordo) y se balancea hasta quedar quieta en el centro del cuadro |

**Medido sobre el MP4 (540 × 960):** 84,309 s; −16,0 LUFS, LRA 4,6 LU, pico −3,8 dBFS; bajo −45 dB de 0,8 s o más: el silencio del
golpe (67,96–69,56 s) y el fundido final. 32 cortes, ninguno de menos de 0,5 s. Render: 253 s. **Nadie lo escuchó.**

## Ronda 6 de Karma sobre la parte 2 (2026-12-17)

| Pedido | Qué se hizo |
|---|---|
| Fuera «esa plata tenía que subir… el tesoro del rey» | Voz sin la frase (`montaje7.py`): 0,65 s entre «año.» y «Pero». Sale el tramo Q10–Q11; todo lo que sigue corre 4,09 s antes. Rótulo nuevo «cajas reales / el tesoro del rey» (`RotuloCajas.tsx`) en «declaraban ante las cajas reales», con el hilo al sello de la corona de DECLARÓ |
| La imagen tras «¿alguna vez castigaron…?» es muy estática; que se entienda el juicio de residencia | `FinalSh03.tsx` rehecho: el juez (rig del virrey: tinta, peluca y golilla) detrás de su mesa con el libro; el corregidor entra caminando; el juez abre la mano con la pregunta; en «Al dejar el cargo» el corregidor suelta la vara (queda apoyada en el muro, clic de madera) y en «juicio» avanza sin ella; en «pagaban» la bolsa pasa a la palma del juez. Siguen el rótulo «juicio de residencia / al dejar el cargo», «juez», el sello IMPUNE y la fuente |
| Sin la transición entre el mapa 1 y el mapa 2 | `MapaCorregidor` se dibuja desde el cuadro 0: un solo mapa, entero y quieto con la cartela «Virreinato del Perú · 1696», que sale en la pausa (3,6 s); en «En» el pulso y la cámara sobre el mismo mapa. P0 queda debajo solo por el tic del disco |
| No Azángaro: Arequipa | El medallón «su provincia» centra Arequipa con `pulido` |

**Medido sobre el MP4 (540 × 960):** 80,213 s; −15,9 LUFS, LRA 4,6 LU, pico −2,3 dBFS; bajo −45 dB de 0,8 s o más: el silencio del
golpe (63,87–65,47 s) y el fundido final. 31 cortes, ninguno de menos de 0,5 s; el primero en 6,67 s (la apertura ya no corta).
Render: 255 s. **Nadie lo escuchó.**

## Ronda 7 de Karma sobre la parte 2 (2026-12-17)

| Pedido | Qué se hizo |
|---|---|
| Escaneo de tiempos y cuadros | Hoja de contactos a 2 cuadros/s y lista de cortes. Dos restos del recorte de la ronda 6: 4 cuadros de la mano con la chuspa (R10) en 32,40–32,53 s → R9 se sostiene hasta 95,25 (V4e); 0,6 s del mismo corregidor en primer plano con su rótulo repetido (6,64–7,27 s) → el panel del mapa sigue hasta 7,26 s y pasa directo al plano abierto. Los demás cortes (46,37, 47,03, 60,47) duran 0,67–0,9 s y quedan |
| El corregidor queda igual | Sin cambios |
| Mejorar la ropa del criollo rico, el juez y el virrey | Bandera nueva `atuendo` en `figura2` (solo la ponen los planos con `pulido`: V4e y la parte 1 no cambian) y color nuevo **oro** #A8822E (4,35:1 contra la tinta, 2,95 contra la luz; nunca suelto sobre el ocre, 1,55). **Criollo** (R4): chambergo con pluma en vez de la copa alta, ropilla corta con galón de oro, calzones y medias, cadena de oro con venera y espada de caballero. **Virrey Castelfuerte** (R12 en adelante): galón de oro en la casaca y bastón de mando con puño de oro, de punta hacia arriba. **Juez** (final): tipo nuevo `juez`, con garnacha (ropa talar negra, abierta, mangas anchas), golilla, canas, arrugas y anteojos |

**Rasgos y certeza** (fuentes de esta ronda):

| Rasgo | Fuente | Certeza |
|---|---|---|
| Garnacha del juez (oidor) | Cédula del 13-III-1581 que manda a oidores, alcaldes y fiscales llevar garnacha; «hombres de garnacha» = togados de la Audiencia de Lima (abogacia.es, revista *Abogados* 83, p. 68) | alta |
| Golilla en el juez y en el criollo | El traje negro de golilla (jubón, ropilla, calzones, capa y espada) es el de fines del XVII; la moda francesa (casaca, corbata) lo va desplazando desde Carlos II | alta |
| Bastón de mando del virrey | Retratos de virreyes (duque de Linares, Google Arts & Culture) | alta |
| Galón de oro en la casaca de Castelfuerte | Moda de corte de los 1720; no hay un retrato suyo descrito | media |
| Cadena con venera, pluma y espada del criollo | Ostentación de la élite criolla (Giorgi, *De la vanidad y de la ostentación*, digitum.um.es) | media (convención, no retrato) |
| Anteojos del juez | Decisión de lectura (señal de «letrado»); había anteojos en la época | baja: decisión |
| Oro y no carmesí | Gramática del canal: el rojo es del corrector y de la culpa | decisión |

**Medido sobre el MP4 (540 × 960):** 80,213 s; −15,9 LUFS, LRA 4,6 LU, pico −2,3 dBFS; el primer corte ahora en 7,27 s. Render:
260 s. **Nadie lo escuchó** (el audio no cambió).

## Ronda 8 de Karma sobre la parte 2 (2026-12-17): destellos y el pase de la bolsa

| Pedido | Qué se hizo |
|---|---|
| Un destello en los primeros 30 s | Cuadros 335–337 (11,2 s) corruptos en el render de la ronda 7: el cuadro salía con una copia reducida de sí mismo. Sacados sueltos, salían bien (falla del render, no del código); el render nuevo no los tiene. Detector nuevo: `scripts/cuadros_raros.py` (cuadros que no se parecen a sus vecinos + planos cortos) |
| Planos de menos de 1 s | 10,47–11,47: el corregidor abierto («desterrar») duraba 1 s entre dos primeros planos → R1 entra en 11,75 s (abierto 1,28 s, primer plano 1,03 s). 25,33–26,2: el indio con la chuspa, 0,87 s → entra en 24,8 s (1,4 s). 46,37–47,93: el padrón de cerca 0,67 s + la fila 0,9 s → sale el padrón de cerca; la fila sigue con su rótulo «revisita» (1,57 s). 60,47–61,23: el acercamiento al libro, 0,77 s → sale; el libro de R8 se sostiene hasta 61,2 s y entra T3 |
| El pase de la bolsa no se entiende y se ve feo | Las manos se encontraban en el aire, se enredaban, y la bolsa aparecía flotando, subía sobre las cabezas y caía en el nudo. Ahora una acción por persona y la mesa entre los dos: el corregidor saca la bolsa colgada del puño tras el paso de «juicio»; en «pagaban» la lleva y la deja en el borde de la mesa (saco al tocar) y retira la mano; el juez baja la suya antes (no se cruzan) y en «juez» la agarra del cuello y la jala a su lado. Poses calculadas para que el puño caiga en el cuello de la bolsa; la mano del juez va delante de la mesa solo cuando está arriba o agarra |

**Medido sobre el MP4 (540 × 960):** 80,213 s; −15,9 LUFS, LRA 4,6 LU, pico −2,3 dBFS. 32 cambios de plano, ninguno de menos de
1 s salvo el cartel de 1812 que entra en el epílogo (0,6 s, mismo plano). Sin cuadros sueltos. Render: 243 s.

## Ronda 9 de Karma sobre la parte 2 (2026-12-17): ropa de caciques y curas, música y efectos

| Pedido | Qué se hizo |
|---|---|
| Ropa más representativa del cacique, con color | Valor nuevo **unku** (`figura.ts`): sin la bandera `pulido` es luz (V4e y parte 1 iguales); con ella, añil #3E5A8A (5,4:1 contra la piel y la banda de tocapu, 3,0 contra el fondo ocre; lejos del rojo del canal y, por el matiz, del verde azulado de la chuspa). La banda de tocapu va sobre tela clara propia, con sus diseños en tinta, y la abertura del cuello en hilo de luz. Vale para todas sus apariciones de la parte 2: el último de los exentos (30 s) y el cacique de la revisita (49 s) |
| Agrandar la cruz del cura | Cruz latina de ~90 u en el pecho, colgada de un cordón, con `atuendo` (R12 con `pulido`). La del breviario sigue, pero no se leía a tamaño de celular |
| Otras canciones; «se siente vacío» | Salen `aprender-a-medir` y `sh03-dos-cuentas` (Suno). Entran dos pistas de la **biblioteca**, familia mi menor (correlación 0,99, sin choque de tono): `ep1-tension_v2` (recorte `005/s00-m3`, leído desde 3 s) de 0 a 32,1 s, con su pedal grave creciendo hacia «criollos ricos»; y la **chacona** `ep1-recorrido_v1` (recorte `005/s04-m3`, desde 6 s) de 28,9 s al golpe (63,8 s), con su pico en «Castelfuerte… volvió a contar» y adelgazando hacia el golpe. Relevo de 3,2 s a potencia constante en «Pero el corregidor cobraba». Más presencia: −36 LUFS (20 dB bajo la voz, el borde de arriba de la regla), antes −40,4 y −37,7. El silencio del golpe y el tema del final no cambian |
| Más efectos de sonido | 12 nuevos, todos sobre una acción que se ve (medida con la diferencia entre cuadros, cada 2 cuadros) y bajos: destello en el corte a la corona (14,4 s), cadena de oro en el corte al criollo (16,9), monedas en la bolsa cuando se le ata la etiqueta (19,0), una moneda en la palma por cada una que cae (26,65 y 27,27), soplo de los arcos de «exentos» (30,0), roce de tela del tributario que abre los brazos (32,8), hoja del libro de la revisita (48,3), lápiz en la línea del cacique y la del cura (49,6 y 50,3), tachón de la llave roja de la diferencia (61,3), pasos del corregidor en el salón (65,9) y la bolsa que arrastra el juez (73,5) |
| Fal AI para generar sonidos | No está conectado en esta sesión (no hay credencial) y la clave de ElevenLabs no tiene el permiso `sound_generation`. Se usó el catálogo de Epidemic Sound por Higgsfield |

**Efectos nuevos de Epidemic Sound** (vía Higgsfield; licencia de uso por descarga, una por video: este short):

| Archivo | Original | Id | Recorte |
|---|---|---|---|
| `higgsfield/58-pasos-salon.mp3` | «Footsteps, Human, Moderate Tempo, Large Hall, Walk, Scuff, Boots» | d572a75b… | 0–2,35 s (tres pasos), −24 LUFS |
| `higgsfield/59-bolsa-monedas.mp3` | «Money Pouch With Coins In, Movement» | 5c5037ae… | 0,2–2,8 s, −24 LUFS |
| `higgsfield/60-soplo-cinta.mp3` | «Whoosh, Soft, Short 02» | e62847da… | entero, −24 LUFS |

**Certeza del vestuario:**

| Rasgo | Fuente | Certeza |
|---|---|---|
| Unku con banda de tocapu del cacique | Guaman Poma retrata a los caciques principales con unku de tocapu; el añil (índigo) es tinte andino documentado | media: el color exacto es decisión |
| Cruz grande en el pecho del cura | La cruz pectoral es de obispo; un cura doctrinero llevaba crucifijo o rosario | convención de lectura, pedida para que «se vea que es de la iglesia católica» |

**Medido sobre el MP4 (540 × 960):** 80,213 s; −15,9 LUFS, LRA 4,6 LU, pico −2,3 dBFS; el silencio del golpe (63,9–65,3 s) a
−82 dB. Efectos igualados en un render sin voz ni música: picos de −29 a −37 dBFS (50 ms), junto al látigo (−32) y el clic de la
vara (−34); en la primera pasada cinco quedaban entre −40 y −46 (no se oían bajo la voz) y se subieron. 32 cambios de plano, sin
cuadros sueltos. Render: 254 s. **Nadie lo escuchó todavía.**

## Ronda 10 de Karma sobre la parte 2 (2026-12-17): el viento, la cita de Quiroz y el cartel final

| Pedido | Qué se hizo |
|---|---|
| «El viento es más fuerte que la música, no la siento. ¿O hay bugs?» | **Había un bug.** El viento se anclaba a `palabra('Cada')`, que encontraba el «cada» de «en cada provincia» (4,5 s) y no el de «Cada indio» (23,08 s): sonaba desde el mapa, 19 s antes de su plano, donde la música está más baja. Ahora busca desde 20 s. Además baja 4 dB (0,22 → 0,14): medido, el viento iba a −41 LUFS y la música a −36, pero el viento es ruido ancho que la voz no tapa y la música grave sí |
| Bibliografía de Quiroz como la de Ulloa | Placa de papel igual a la de Ulloa (misma letra, mismo borde derecho, mismo lugar) en el epílogo del 1812: «Quiroz, Historia de la corrupción en el Perú (2013), p. 72» (p. 72: «sería abolida solo en 1812»). Entra cuando la etiqueta se asienta y se queda hasta el final |
| Cartel «síguenos para más» al final | 2,5 s más de video (80,21 → 82,71 s). El cartel entra 2,9 s después de que cae la etiqueta (lo que se tarda en leerla), en tinta como la etiqueta, encima de la placa, con un clic de madera. El tema sigue hasta el final y se apaga en el último segundo y medio |
| Cuadros corruptos (encontrados al revisar) | El plano abierto del corregidor (7–12,7 s) salió con cuadros que tienen una copia reducida de sí mismos en tres renders de cuatro (también fue el de la ronda 8). En cuadros sueltos sale bien: falla del render. Se sacaron los cuadros 200–380 sueltos y se empalmaron con ffmpeg (diferencia media en las uniones: 1 nivel de 255) |

**Medido sobre el MP4 (540 × 960):** 82,71 s; −15,9 LUFS, pico −2,3 dBFS; sin cuadros sueltos; el silencio del golpe a −82 dB.
Renders: 287 s y 254 s (dos con cuadros corruptos) más los cuadros sueltos del tramo. **Nadie lo escuchó todavía.**

## Ronda 11 de Karma sobre la parte 2 (2026-12-17): música más arriba, marca de agua y video final

| Pedido | Qué se hizo |
|---|---|
| «Puedes subir la música un poco… no está mal presumir» | +3 dB a las tres pistas (tensión, chacona y tema): −33 LUFS, 17 dB bajo la voz. **Rompe a propósito** la regla de 20–24 dB (CLAUDE §6), por pedido de Karma. La voz y los efectos no cambian |
| Marca de agua arriba y abajo con el nombre del canal, «Ni Medio Peso» | El logo v2 aprobado por Gerson (`marca/logo/`, traído de la rama del logo), reducido a 720 px (`public/compartido/marca/`). Dos copias en diagonal: arriba a la derecha y abajo a la izquierda (recortar un borde no quita las dos), de 250 px de ancho sobre 1080, a 0,75 de opacidad, con un halo de papel para que el texto marrón se lea sobre la tinta (a los 6 s la de abajo cae sobre el corregidor). No tapan rótulos (arriba empiezan en y = 216) ni las placas de las citas (abajo, x 376–1048). Solo la parte 2 |
| Renderizar para subir a YouTube y TikTok y guardarlo en el lugar adecuado | Render a 1080 × 1920 (`--scale=2 --crf=18`). Carpeta nueva `finales/` (fuera de git, en R2 por `scripts/recursos.mjs`, con su README) |

**Video final** (`finales/shorts/ep1/sh03-parte2_las-dos-cuentas-del-corregidor_1080.mp4`, en R2 y en el manifiesto): 1080 × 1920,
30 fps, H.264 (high, `+faststart`) + AAC, 82,71 s, 13,5 MB; −15,9 LUFS, pico −2,3 dBFS (YouTube y TikTok normalizan a −14: lo
subirán ~2 dB, sin recortar). El render a 1080 tuvo dos problemas: (1) la mezcla de audio falló porque la curva de la pista de
tensión pasaba de 100 condiciones anidadas en el filtro de ffmpeg → se partió en dos tramos; (2) volvieron los cuadros corruptos
del comienzo (2,8 s, 4,2 s y de 7,8 a 11,1 s, peores a 1080: algunos en mosaico) → los cuadros 80–400 se sacaron sueltos en PNG y
se empalmaron. Revisado con `cuadros_raros.py`: sin cuadros sueltos; el único plano de menos de 1 s es el cartel del 1812.
Render: ~9 min a 1080, más ~10 min de cuadros sueltos.

**Aprobada por Karma el 2026-12-18 («Aprobada para subir»).** Lista para YouTube y TikTok.
