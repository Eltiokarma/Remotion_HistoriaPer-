# Aprobación final · silla Diseño y animación · dirección v2

## Veredicto: APROBADO CON CONDICIONES

Los guiones pueden empezar. Las 6 condiciones son ajustes de números y de orden que el árbitro puede aplicar sin otra ronda. Ninguna cambia el ángulo.

## Verificado y correcto

- **Tabla de tiempos (§6).** 4, 6, 10, 14 y 27 cuadros equivalen a 133, 200, 333, 467 y 900 ms a 30 fps. Los pesos del canal están asignados, las salidas bajan un escalón y lo que cae usa `tenso`.
- **SF2.** El pan de 180 cuadros recorre ≈ 2400–2700 px a unos 400–450 px/s de media, dentro del techo.
- **Resto de lo aprobado.**
  - Foja con grano estático.
  - Ninguna flecha rayada, dentada o hueca se traza con `dashoffset`.
  - Una escala por acta y la quietud antes del golpe.
  - Rúbrica de 18 cuadros más folio de 8 en los últimos 36.
  - Máximo 3 tipos de transición por short.
  - Los 71 cuadros de silencio de S7 con nada moviéndose.
  - Contigüidad de ±15 cuadros.

## Condiciones

1. **Foto que cobra vida (§3.2).** La lámina que crece a pantalla completa mueve unos 1400 px de borde. A 14 cuadros son ≈ 3000 px/s. Pasa a `paso` (27 cuadros, `pesado`, escala uniforme y `clip-path`). `largo` solo vale si el borde recorre ≤ 480 px. El cambio de color del subtítulo se mantiene en el cuadro en que la lámina cubre la franja y 1270–1420.
2. **SF1, caída de la gota.** La gota recorre ≈ 430 px, de y 372 a y 800, y `medio` (10 cuadros) solo cubre ≤ 320 px. Pasa a `largo` (14 cuadros, `tenso`). La gota cruza el nodo 1 y la flecha 1 por x 186: va en capa superior. Antes de escribir el código, el guion de SF1 trae la línea de tiempo del beat `f4` en este orden: nodo 1 (0), flecha 1 (+10), gota (+24), aplastamiento y nodo 2. Hoy seis piezas entran «con `f4`».
3. **SF3, dinero punteado.** Una flecha punteada no puede usar `pathLength` y `dashoffset`, porque el patrón de puntos es el propio dash. Se revela con la máscara de 22 px, igual que la rayada. Lo mismo vale para cualquier «punteado = no pasó».
4. **SF2, orden de entradas.** El pan (180 cuadros) debe terminar antes de que entren la recua y los rótulos de `f10`. Si el banco no da el hueco, el pan baja a un mínimo de 120 cuadros (≈ 600 px/s) y se mide el pico. Se comprueba la costura entre los tres paneos. La barra de ruta encendida con el reloj del pan queda aprobada como un solo gesto, porque es una barra fija y solo cambia su encendido.
5. **Transiciones de tapar y de riel.** Si el recorrido supera 900 px (el paño de ancho completo mide 1080), dura 36 cuadros en vez de 27. Si el cursor del riel recorre ≤ 900 px, se queda en `paso`.
6. **Salida del negro en SF3.** El regreso de «…y perdió» a las actas es un corte duro bajo la cola de sonido. Se declara como tipo de transición en `escenas.json` y cuenta dentro de los 3. El color del subtítulo cambia en ese mismo cuadro. Los discos llenos de SF4 crecen desde el anillo en `corto` (6 cuadros), sin rebote.

## No verificado

- Velocidades pico del pan y de los paneos (se miden en la muestra).
- Coste de render del filtro de tinta y de las máscaras con 4 hilos.
- Ritmo real de la voz en los cuadros de `f4–f8` de S6, que no se leyó del banco.
- Nada se probó en un teléfono.
