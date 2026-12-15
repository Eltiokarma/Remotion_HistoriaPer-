# sh03 V3 · personajes y objetos en SVG (silla DIBUJO)

Las figuras de personas y los objetos principales de sh03, rehechos por código con el skill
`arte-generativo-svg` y en el estilo de la hoja S. Pedido de Karma: «mejorar los gráficos de la persona…
las imágenes principales mejoren en calidad». No hay imágenes de IA: todo sale del código de
`historia/src/shorts/animatic/sh03v3/personajes/`. **Todavía no están integradas en `ArbolSh03.tsx`:** eso
lo hace el constructor, junto con la auditoría.

| Archivo | Qué es |
|---|---|
| `hoja_personajes.jpg` | Los 10 personajes de pie, los objetos y la prueba de siluetas a ciegas, al tamaño de la fila |
| `hoja_poses.jpg` | Las 12 poses, cada una con su beat del guion |
| `hoja_esqueleto.jpg` | Esqueleto (azul), puntos y manijas, la auditoría de curvas de cada pieza y los valores en gris |
| `*_gris.jpg`, `*_360.jpg`, `*_360_gris.jpg` | Las mismas hojas en grises, a 360 px (el celular) y las dos cosas juntas |
| `svg/` | 27 SVG sueltos: cada personaje en cada pose, Cañete apagado y los objetos |
| `exportar_svg.tsx` | Genera `svg/` con el mismo código que dibuja en Remotion: `npx tsx videos/shorts/ep1/sh03/v3/personajes/exportar_svg.tsx` desde `historia/` |

Las hojas son Stills del Studio: `hoja-sh03-personajes`, `hoja-sh03-poses` y `hoja-sh03-esqueleto` (`src/Root.tsx`).

## Código (reutilizable)

| Archivo | Qué hace |
|---|---|
| `geometria.ts` | Bézier: Catmull-Rom con esquinas, elipse con puntos en los extremos, cápsula cónica, `conExtremos` (el método del reloj por código) y `auditar` |
| `figuras.ts` | Esqueleto por cinemática directa (cadera → torso → cuello → cabeza; hombro → codo → muñeca → mano; cadera → rodilla → tobillo), las piezas del cuerpo, los 10 tipos y la tabla `POSES` |
| `objetos.ts` | Sitial, corona (tinta o medio, y la coronita), libro de dos cuentas (abierto o cerrado) y padrón que se desenrolla |
| `Personaje.tsx` | La pintura en el estilo de la hoja S y los componentes `Personaje`, `Sitial`, `Corona`, `LibroCuentas`, `Padron` y `entrePoses` |
| `HojaPersonajes.tsx` | Las tres hojas |

**La pose va por props y se anima con `tramo()`.** Un rig son 10 números (`torso`, `cabeza`, hombro y codo
de cada brazo `hC cC hL cL`, `paso`, `rodilla`, `objeto` = inclinación de la vara o bastón y `apoya` = si su punta
toca el suelo). Entre dos poses se interpola el rig, no el dibujo:

```tsx
const k = tramo(frame, 120, 18, 'pesado');                    // 0 → 1
<Personaje id="corr" tipo="corregidor" pose={entrePoses('corregidor', 'amenaza', 'golpea', k)}
  x={620} y={1500} escala={1.4} k={dibujado} apagado={0} mira={-1} />
```

`k` dibuja la figura con el trazo de `Dibujo.tsx` (contorno por capas y aguada que baja), `apagado` la vuelve
discontinua (Cañete al final) y `mira={-1}` la espeja.

**Anclas** para colgar cosas sin medir a ojo: cada figura da `cabeza` y sus manos; además el comerciante da
`bolsa`, el corregidor `vara`, `punta` y `mano` (el libro), el funcionario `bolsa`, y los andinos `atado` y `vara`.
La corona da `base` y `cruz`. El sitial da `cresta`, `panel` y `asiento`; el libro da `cobro`, `declaro`, `fila6` y
`cierre`. La línea de mando va de `cruz` (corona) a `cresta` (sitial) (ver § Lima).

## El procedimiento de `arte-generativo-svg`, paso a paso

1. **La afirmación (≤ 25 palabras).** «El comerciante paga y recibe; el corregidor cobra con vara; el indio de pie
   entrega lo que no tiene; el sitial vacío es el poder.» Cada figura tiene que decir su lugar en esa cadena
   por la silueta, antes que por el color.
2. **El tamaño final.** El short se ve a 540 px de ancho (celular, ≈ 360 px). Un adulto mide 196 u (7 cabezas);
   en la fila sale a ≈ 100 px y en primer plano a ≈ 300 px. Todo se probó a esos tamaños, en grises.
3. **Conceptos (relaciones distintas, no adornos).**

   | Concepto | Claridad | Pertinencia | Veredicto |
   |---|---|---|---|
   | A. Todos los españoles iguales con capa (como V2) | alta | baja: comerciante = corregidor, la auditoría lo marcó | descartado |
   | B. Rango por altura (el corregidor más alto) | alta | mala: afirma algo físico falso, y los tributarios deben ser iguales y dignos | descartado |
   | C. Rango por objeto en la mano: bolsa (comerciante), vara (corregidor y funcionario), libro, padrón | alta | dice la cadena: plata → vara → libro | **elegido** |
   | D. Rango por valor: el que manda, oscuro; el que paga, claro | media | suma a C sin pisarla | **elegido, junto con C** |
   | E. Indios agachados o de rodillas | alta | contradice «de pie, dignos» del plan | descartado |
   | F. Caras con expresión | baja a 100 px | compite con el gesto | descartado: caras sin rasgos, un punto de ojo |

4. **Jerarquía en grises** (medida con la fórmula de luminancia de `teoria-del-color`; valores 0–255):
   el que manda es oscuro y contrastado; el que paga es medio; los exentos son claros.

   | Valor | Hex | Gris | Contra papel | Lo lleva |
   |---|---|---|---|---|
   | luz | #F1E9DA | 234 | 1,18:1 | unku de los exentos, medias, golilla, monedas |
   | lavado1 | #D6CAB7 | 203 | 1,13:1 | — (reservado para el fondo) |
   | lavado2 | #CEBEA9 | 192 | 1,27:1 | casquete de la corona apagada, cojín |
   | lavado3 | #C3B099 | 179 | 1,47:1 | la bolsa (antes 232 sobre 234: «una piedra») |
   | medio | #B49B80 | 159 | 1,85:1 | ropilla del comerciante, unku del tributario, tapiz del sitial |
   | sombra | #6B5646 | 90 | 4,83:1 | capa del corregidor y del funcionario (con achurado), sotana, madera del sitial |
   | tinta | #2A231C | 36 | 10,85:1 | contorno, vara, metal de la corona en su beat (antes 1,4:1 contra el cielo) |

   El comerciante (medio, 159) y el corregidor (sombra 90 con achurado) se separan por 2,61:1 de contraste;
   antes los dos eran 89. El fondo, nunca más oscuro que 159 (auditoría §1), deja a las figuras siempre delante.
5. **Silueta.** Hoja de siluetas a ciegas a 0,5 (≈ 100 px): comerciante = sombrero de copa + bolsa;
   corregidor = ala ancha + capa en campana + vara con pomo; funcionario = lo mismo, más chico; Castelfuerte =
   tricornio + espada; cura = bonete + sotana recta; tributario = manta por detrás + chuspa; muchacho = más
   bajo; anciano = encorvado + bastón; el de la muleta = rodilla levantada + muleta; cacique = vara con pomo.
6. **Esqueleto y cápsulas.** Cinemática directa en unidades de cabeza (pierna 96, torso 62, brazo 32, antebrazo
   29). Huesos = cápsulas cónicas; tronco, ropa y sombreros = contornos de Catmull-Rom con esquinas
   declaradas. Las articulaciones se leen por superposición (brazo lejano → cuerpo → brazo cercano, cada uno con
   su arista de 4), no por la silueta.
7. **Método del reloj.** Toda forma pasa por `conExtremos`: cada cúbica se parte en sus extremos de x e y, así
   las manijas quedan horizontales o verticales en los extremos.
8. **Auditoría de curvas** (`hoja_esqueleto.jpg`; números de esta versión):

   | Pieza | Curvas | Extremo sin punto | Casi liso | Manija larga | Diminutas |
   |---|---|---|---|---|---|
   | comerciante · paga | 237 | 17 | 0 | 0 | 29 |
   | corregidor · golpea | 228 | 9 | 0 | 0 | 25 |
   | tributario · entrega | 196 | 10 | 0 | 0 | 24 |
   | muleta | 206 | 7 | 0 | 0 | 31 |
   | funcionario · sube | 265 | 14 | 0 | 0 | 35 |
   | cacique | 224 | 12 | 0 | 0 | 26 |
   | corona | 228 | 2 | 0 | 0 | 40 |
   | sitial | 286 | 16 | 0 | 4 | 16 |
   | libro | 41 | 2 | 2 | 0 | 0 |

   Antes de pasar `conExtremos` por todas las capas, las figuras daban 35–47 extremos sin punto (las cápsulas de
   los brazos y piernas no lo tenían). Los que quedan están a menos del 6 % del extremo de su curva (el corte
   cae a menos de 1 u del nodo y se dejó así para no crear más diminutas). Las «diminutas» son casi todas el
   punto del ojo, las perlas y los clavos (círculos de 1–2 u de radio): no son restos de booleanas.
   **0 avisos no se alcanzó**; ver «Lo que no convence».
9. **Sombra por volumen**, no elipses sueltas: la misma forma corrida hacia la luz (arriba a la izquierda) y
   desenfocada deja la sombra propia del otro lado, recortada a la forma. Sombra de contacto en el suelo.
10. **Revisión al tamaño final.** Se miraron las tres hojas a 1080, a 360 y en grises; cada ronda se escribió
    como lista de lo que se ve y se corrigió una cosa por vez (ver § Rondas).

## Rondas (lo que se vio y qué se cambió)

1. Pelo debajo de la cabeza (todos calvos) → el pelo va después de la cabeza.
2. La «c» de la oreja se leía como una mancha → fuera; queda un punto de ojo.
3. Varas y bastones gordos como troncos (les tocaba el contorno de 12) → los objetos delgados no llevan contorno de silueta.
4. La vara cruzaba el cuerpo en «amenaza» y «golpea» → va en la mano lejana, por delante.
5. La punta de la vara se hundía en el suelo cuando no apoya → se limita al 85 % de la distancia al suelo.
6. Cañete apagado mostraba todas sus piezas punteadas → solo la silueta exterior queda discontinua.
7. La corona se leía como una cúpula negra → casquete en medio, metal en tinta.
8. El funcionario levantaba la bolsa por encima del sombrero sin tocarla → la mano la sostiene desde abajo.
9. Auditoría del coordinador (`auditoria_b1b2.md` §2–§4): comerciante en medio y de tres cuartos con brazos para
   pagar y recibir; corregidor más ancho y con la vara integrada; funcionario = corregidor chico con vara; bolsa
   en lavado3 con monedas que asoman; sitial de poder con tapiz; corona en tinta.
10. Siluetas a ciegas: el de la muleta y el cacique eran iguales al tributario → rodilla levantada y muleta en
    diagonal; la vara del cacique se aparta del cuerpo.
11. Todas las cápsulas sin el método del reloj → `conExtremos` en el constructor de cada capa.

## Rasgos de época y de dónde salen

Fuentes: Q = Quiroz, *Historia de la corrupción en el Perú*; S = Seminario; GP = Guaman Poma, *Nueva corónica*
(1615). «Certeza» es la del rasgo visual, no la del dato histórico.

| Rasgo | Por qué | Fuente | Certeza |
|---|---|---|---|
| Vara de justicia del corregidor (alta, con pomo) | Insignia del oficio; hace del corregidor «el que cobra con autoridad» | Oficio: S f. 429 («corregidor y justicia mayor»). La vara como insignia es convención general, sin página en las fuentes del episodio | alta |
| Funcionario = corregidor chico con vara | Lo pide la auditoría: anuncia al corregidor | Decisión de dirección, no un dato | neutro |
| Golilla y traje negro español de los 1690 | Moda de corte de Carlos II | General, sin página | media-alta |
| Sombrero de copa alta del comerciante | Distinguirlo del ala ancha del corregidor | General, sin página | media |
| Capa española del corregidor | Masa oscura que lo hace más ancho | General | media |
| Castelfuerte (1724): casaca, chupa, corbatín, peluca, tricornio, espada y bastón | Moda borbónica militar | Q p. 96 («militar estricto»); el vestido, general | media |
| Unku, yacolla (manta) y ojotas | Traje andino | GP 1615; su continuidad en el siglo XVIII | media |
| Chuspa (bolsa de coca) del tributario | Lleva lo que entrega | GP | media-alta |
| Tocapu en el unku del cacique | Distintivo de rango | GP; alta para lo inca y colonial temprano, media para el siglo XVIII | media |
| Vara de mando del cacique | Autoridad indígena dentro del sistema | Plan v3 §2 | media |
| Sotana y bonete del cura | Clero secular | General | alta |
| Corona real cerrada con orbe y cruz | Heráldica de la Corona de España | General | alta |
| Sitial con remate tallado, tapiz con galón y clavos | Leerse como asiento de poder, no como armario | **[VERIFICAR]**: forma genérica de sillón de aparato; no hay referencia del sitial del virrey de Lima | baja |
| Exentos: muchacho, anciano, incapacidad, cacique | Las categorías que no pagaban | Q pp. 67–68 | alta (la categoría), neutro (el dibujo) |
| Caras sin rasgos | Nadie es retrato | — | neutro |
| Libro de dos cuentas (dos páginas con renglones distintos) | La contabilidad doble | Plan v3 | neutro (el objeto es un símbolo) |
| Padrón de la revisita como rollo | Lista que se desenrolla | Plan v3; la forma (rollo o cuaderno) **[VERIFICAR]** | baja |

## Lo que se tomó de cada skill

- **arte-generativo-svg:** afirmación, tamaño final, tabla de conceptos, esqueleto → masas → capas, cápsulas
  cónicas, método del reloj, auditoría de curvas, hoja a ciegas, sombras por volumen, revisión a 360 px y en
  grises, una hipótesis por ronda.
- **arte-vectorial:** contornos cerrados que llegan al primer nodo antes de `Z`, ids prefijados por pieza (varias
  figuras en un mismo SVG), región de filtros amplia, `paint-order` resuelto con la capa de contorno debajo,
  `pathLength=1` para dibujar el trazo.
- **teoria-del-color:** valores medidos con luminancia relativa, no a ojo; separar comerciante y corregidor por
  contraste (2,61:1) y no por matiz; la bolsa sube de 1,18:1 a 1,47:1 contra el papel.
- **alineacion-visual:** las hojas con base común (una línea de suelo por fila) y los rótulos debajo de su pieza;
  la vara y la mano comparten eje; la línea de 196 u en rojo como referencia de altura.
- **canal-historia y direccion-historia:** rigor (cada rasgo con fuente o neutro), el rojo no se usa en los
  personajes (queda para la culpa y el corrector), «nadie cae» en el golpe de la vara.

## Fondo de Lima (auditoría §1): especificación para el constructor

No se hizo como pieza; queda especificado para `Lima.tsx`:

1. **Valores de lejos a cerca en 5–7 capas, ninguna más oscura que 159** (el gris de `medio`): cerros lejanos
   203, cerros medios 192, ciudad 179, plaza 159 como mucho en los bordes. Las figuras (90 y 36 en sus partes
   oscuras) quedan siempre delante.
2. **Quitar las huertas.** En su lugar, el **camino real** que sale de la plaza y se abre en **tres ramales a
   tres pueblos** (tres manchas de casitas en 179): es por donde sube la plata y por donde baja el corregidor.
3. **Quitar el río** (o subirlo por encima del horizonte de los personajes): hoy una franja de 234 cruza el pecho
   del comerciante y toca los brazos del sillón.
4. **La corona y el sitial:** la corona arriba, en tinta en su beat; nada de hilo de lámpara. Una **línea de
   mando**: un trazo recto, en tinta, de la cruz de la corona hasta el ancla `cresta` del sitial, que toca el
   respaldo desde arriba (dibujado con `pathLength` en 8–10 cuadros, peso `solemne`).
5. Nadie se sienta en el sitial.

## Lo que no convence

- **El cuerpo es de muñeco.** Brazos de cápsula, manos en bola, caras sin rasgos: se lee a 100 px pero de
  cerca es de catálogo. Manos de verdad (dedos, la palma que entrega) mejorarían «entrega» y «no puede pagar».
- **«No puede pagar» es débil.** Con brazos abiertos y palmas, se entiende solo con la voz. Falta una relación
  con otra cosa (el corregidor delante, la chuspa vacía).
- **Funcionario sube:** la bolsa sobre la cabeza funciona a lo lejos; de cerca la mano casi no se ve bajo ella.
- **El de la muleta:** la muleta sale desde el hombro como un palo en diagonal; el travesaño queda tapado por el
  brazo. Lo que lo distingue en silueta es la rodilla levantada, no la muleta.
- **Exentos parecidos entre sí:** tributario, cacique y el de la muleta comparten cuerpo; en la fila se separan
  por un objeto delgado (≈ 1–2 px a 100 px). Si se ven de lejos, necesitan el rótulo o la puesta en escena.
- **La auditoría no llega a 0:** quedan extremos a menos del 6 % del final de su curva y círculos diminutos.
- **El sitial** no tiene referencia de época: es un sillón de aparato genérico, marcado [VERIFICAR].
- **Corregidor y funcionario son la misma silueta** a propósito (la auditoría lo pidió). Solo se distinguen por
  la escala y por lo que llevan (libro o bolsa).
- **Las hojas no son una escena:** no se probó la figura sobre el fondo de Lima ni con cámara. Eso lo mide el
  constructor al integrar.
