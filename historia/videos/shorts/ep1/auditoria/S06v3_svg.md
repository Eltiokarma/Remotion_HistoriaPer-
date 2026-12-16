# Auditoría SVG · S6 v3 «De la piña al fraude»

2026-12-11. Sin render ni git. Cargados `arte-generativo-svg` y `arte-vectorial`. Material: `out/shorts/ep1_S06_v3.mp4` (cuadros
c180, 420, 650, 900, 1245, 1690, 2160 y 2389 a tamaño real), la hoja de contactos, el informe, `src/shorts/tinta/**`, `S06v3.tsx` y
`direccion_v2.md`.

## Por qué todo se lee como boceto

Karma tiene razón: falla el acabado, no la idea. Basta comparar c2389 con c900: la piña de R2 es un grabado con valores, volumen y
textura, y la de código es un contorno de 6 px con círculos. Son dos estilos en el mismo short.

1. **Un solo grosor.** Todo sale de `useTrazo()(6)`, con `g(2)` para los detalles. No hay jerarquía de trazo (skill: «2–3 grosores,
   el grueso solo en ciertas zonas»), así que se lee como un diagrama técnico y no como una pluma.
2. **Sin valores.** La tinta va sobre `papel` o `papelOscuro`, sin nada en medio. Los grabados de R2 tienen 4–5 valores y la tinta de
   código, 2. En grises nada pesa.
3. **Sin volumen ni luz.** Solo el fardo tiene sombra. Ninguna forma tiene su lado oscuro (skill: «cuña 20 % más oscura en el lado
   contrario a la luz»).
4. **Sin textura.** `direccion_v2` §1 pide un `feDisplacementMap` de tinta (escala 2–3, frecuencia 0,03). **Ninguna pieza de
   `mundo/` usa `feTurbulence`.** `FiltroTinta` existe en `components/graficos/svg.tsx` y no se importó. El resultado son bordes de
   computadora.
5. **Primitivas y repetición.** La campana son dos Bézier simétricas; el almacén, un `rect`; las llamas, tres copias del mismo
   trazo; los poros, círculos casi iguales. El skill lo marca como antipatrón: «todo uniforme» e «ilustración de manual».
6. **Escala en 9:16.** Las piezas miden 150–260 px de 1080; en un celular de 360 px quedan en 50–90 px, y el rayado de 2 px
   desaparece. Los vacíos entre el libro y el subtítulo no son espacio negativo elegido.
7. **Coherencia.** Los PNG grabados (mula, barra) comparten plano con pictogramas de contorno (c1245, c2160), y los dos lenguajes no
   son parientes.

## Pieza por pieza

| Pieza | Falla | Arreglo SVG |
|---|---|---|
| **Piña** (`Formas`, `Poros`) | Contorno con 40 círculos uniformes; sin luz; dos versiones del mismo objeto | Poros con radios Pareto (`pareto(3, 1,6)`, tope 14), cada uno con una media luna de sombra de 3 px. Achurado curvo en 2–3 familias, recortado con `clipPath` y más denso a la derecha. Sombra de contacto (elipse, desenfoque 8, α 0,25) y `FiltroTinta` de escala 2. Al cerrar el morph, fundido de 6 cuadros al PNG de R2. |
| **Barra** | Rectángulo con cuadrícula junto a la barra grabada | Prisma de 3 caras en `path` (tapa clara, frente medio, costado oscuro), bisel de 4 px, escudo de `Sello.tsx` y sombra proyectada. Sin la cuadrícula. |
| **Horno en corte** | Rayado de 2 px invisible; 3 llamas clonadas | Pared en corte rellena con un `pattern` a 45° (3 px, paso 10, `userSpaceOnUse`), como en un tratado. Línea exterior de 8 px e interior de 3. Degradado radial ocre α 0,15 en la base. Llamas de alturas distintas por semilla, con núcleo claro y borde con `fRough` (0,04 y 3). Hilada de ladrillos con `bordePapel`. |
| **Caudal** | Cápsulas grises idénticas a paso fijo | 3 tamaños (gaussiana, σ 20 %) y paso con ruido. El degradado `-esfera` de `GotaMercurio`. Borde interior de la cinta en sombra (3 px, α 0,4) para que se lea como canal. |
| **Molienda** | Voronoi blanco con contorno de 6 px: parece un vitral | 3 valores de piedra según el ruido; 3 px en el interior y 6 px solo en el borde exterior. Punteado de 1,5 px en las celdas oscuras y la grieta como trazo quebrado. |
| **Recua / camino** | Mula grabada sobre un pentagrama de 6 líneas | Banda de tierra con bordes `fRough`, achurado horizontal ralo y piedras Pareto. Mojones con sombra en lugar de «/». Sombra de contacto bajo la mula. Fuera las líneas, que compiten con los renglones. |
| **Almacén / mina** | `rect` con corona: un ícono | Edificio en 3/4 con tejado, cara en sombra y sillares sugeridos. Corona dibujada con el método del reloj. La boca del socavón llena de tinta y el cerro achurado. |
| **Libro del rey** | Renglones punteados: parece un formulario | `LibroContable` o sus filtros `-tinta` y `-gastado`, `bordePapel`, lomo con sombra y `trazoManuscrito` α 0,35. El repaso rojo como trazo relleno de presión variable (3 → 7 → 3 px). |
| **FRAUDE** | Serif plana sobre un velo | `FiltroDesgaste` 0,15 (que muerda el papel), almagre como pide la dirección, subrayado con presión variable y sombra de impresión de 1 px α 0,15. Quieta. |
| **Flechas** | Zigzag regular, punta triangular, sin filtro | Dientes con ruido de ±20 %, trazo que adelgaza de 6 a 4 px y punta de lados curvos. Filtro de tinta en un `<g>` exterior **fuera** de la transformación de la cámara (regla del skill sobre filtros en grupos transformados). |
| **Foja** | Grano correcto | Se mantiene. Agregar una viñeta suave (máscara radial, −6 %) para el foco. |

## Estándar mínimo de acabado (shorts)

1. **Tres grosores**: 8 px para la silueta, 4 px para las aristas y 2–3 px para el achurado. El de 2 px nunca carga la lectura.
2. **Tres valores** dentro de la forma (luz, medio y sombra), con achurado, punteado o relleno.
3. **Una luz para todo el short** (arriba a la izquierda, como en las láminas de R2) y sombra de contacto en lo que apoya.
4. **Textura de pluma**: `FiltroTinta` (escala 1,5–3) en los grupos de tinta. Los rótulos, sin filtro.
5. **Variación con semilla**: Pareto o gaussiana, con un 5–10 % de excepciones. Nunca N copias iguales.
6. **Parentesco con R2**: si el objeto tiene lámina, la versión de tinta copia su silueta y su luz, y las dos nunca se ven a la vez.
7. **Escala**: cada pieza mide ≥ 300 px de los 1080 o tiene un rótulo que la nombra.
8. **Curvas**: 0 avisos en la auditoría de puntos de las siluetas propias.

## Lista de verificación visual

- [ ] PNG a tamaño real y a 360 px de ancho: ¿se reconoce en 2 s?
- [ ] Hoja de jerarquía (normal, 64 px, grises y sin detalle): el foco tiene el mayor contraste, y el acento está a ≥ 40/255 de su vecino.
- [ ] Contar los grosores y los valores: tres de cada uno.
- [ ] La luz viene del mismo lado que en la lámina del plano.
- [ ] El filtro no se nota antes que la forma; región amplia, fuera del grupo transformado.
- [ ] Junto a su lámina de R2, ¿parece del mismo libro?
- [ ] Probar 3 semillas.
- [ ] Una frase con lo que se ve (no con lo que se quiso), comparada con la afirmación del plano.
- [ ] Medir el costo de render de un tramo con filtros antes de extenderlos (`direccion_v2` §9·4).

## Qué reutilizar de `src/components`

- `graficos/svg.tsx`: `FiltroTinta`, `FiltroDesgaste`, `FiltroSombra`, `bordePapel` y `trazoManuscrito`. Es lo más urgente.
- `GotaMercurio.tsx`: los degradados `-esfera` y `-reflejo` y la sombra (caudal y gotitas).
- `LibroContable.tsx`: el libro del rey.
- `Sello.tsx`: el escudo de la barra y el quinto.
- `Cordillera.tsx`: el degradado de relieve del cerro.
- `GrabadoGuanero.tsx`: la sombra difusa `-difuso` para asentar la mula y la barra.
- `Mapa.tsx`: `-brillo` para el camino encendido.

**Orden** (una hipótesis por ronda, comparando con la anterior al mismo tamaño): (1) `FiltroTinta` y tres grosores en todo `mundo/`;
(2) valores y luz en la piña, la barra y el horno; (3) variación en los poros, las gotas y la molienda; (4) el libro y FRAUDE.
