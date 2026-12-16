# Ronda 1 · silla Dibujo (`arte-generativo-svg` + `arte-vectorial`)

## 1. Veredicto
**APROBADO CON CAMBIOS.** La foja sobre papel es dibujable y la tinta SVG es lo que mejor se hace en Remotion; faltan trucos de técnica y varias piezas que la propuesta da por dibujadas no lo están.

## 2. Lo que está bien y debe quedarse
- La tinta (flechas, rutas, discos, cruz) es geometría pura: exacta, rotulable y barata. Es el terreno fuerte del SVG.
- Imagen y tinta lado a lado, no en el mismo píxel: la textura de la tinta no compite con la de la foto.
- Un solo líquido (la gota) y como mucho dos veces por short: es el único dibujo con volumen, y escaso rinde.
- La tabla de contraste ya medida sobre papel y las señales redundantes (forma además de color).
- El negro sin movimiento para el golpe.

## 3. Cambios

**DIBUJO-1 · Todo se anima por cuadro, nada de SMIL ni CSS.** Remotion renderiza cuadro a cuadro: `<animate>`, `@keyframes` y WAAPI no son deterministas. Cada trazo es función de `useCurrentFrame()`. Los puntos sobre una ruta (piña, mitayo, punta de flecha) salen de una tabla de muestras de Bézier calculada en JS (función `recorrido`), no de `getTotalLength()` en el navegador. Afecta a Diseño y animación: sus curvas (`corto`/`medio`) se aplican a `k` de 0 a 1.

**DIBUJO-2 · Trazado progresivo con `pathLength="1"`.** `strokeDasharray="1"`, `strokeDashoffset={1-k}`. El código actual (`piezas.tsx` l. 323, 337) usa un `largo = 1100` fijo: si la curva mide otra cosa, el trazo arranca tarde o sobra. Dos trampas: con `round` el cap dibuja un punto en `k=0` (ocultar si `k<0.01`), y en `k=1` quitar el dasharray para evitar un hueco. Afecta a Diseño y animación (la «punta delante»: la cabeza se coloca con la tangente en `k`, no con el path).

**DIBUJO-3 · Las cuatro flechas no se trazan igual.**
- *Dinero (lisa roja)*: trazo directo, 8 px, cabeza 44 px a ±28°.
- *Denuncia (rayada)*: ya usa `dasharray` para ser rayada, así que no se puede usar para trazarse. Se revela con una `mask` cuyo trazo sólido (22 px) sí se anima; el rayado, 28/18 px, queda fijo debajo.
- *Cargo (en L)*: dos segmentos, `k` repartido por longitud, esquina con `Q` de radio 24.
- *Despojo (dentada)*: zigzag con amplitud ≥ 14 px, paso 36 px y `miterlimit` 2. Misma `mask`. A 360 px de ancho el diente se pierde si baja de 14 px.
- *Flujo hueca (SF1)*: un relleno no se traza; es contorno de 6 px con `mask`, o un trazo ancho con otro encima del color del papel.
Afecta a Color (la señal de forma, no el matiz, sostiene el daltonismo de §5) y a Alineación (la cabeza llega al contorno visible, no a la caja).

**DIBUJO-4 · Textura de tinta mínima.** Un solo `feDisplacementMap` (`scale` 2–3, `baseFrequency` 0,03, semilla fija: el rng, no `Math.random`) sobre el grupo de flechas, con la región en `filterUnits="userSpaceOnUse"` al tamaño del grupo, nunca de 1080×1920. Rótulos y cifras van en capa superior sin filtro. Con semilla que cambia por cuadro el borde hierve; si se quiere «hervor», cambiarla cada 3 cuadros y declararlo. Afecta a Color (la tinta pierde 1–3 niveles de contraste) y a Diseño y animación (coste de render, riesgo 6).

**DIBUJO-5 · El grano del papel, una sola vez.** Un `feTurbulence` a 1080×1920 por cuadro pesa con 4 hilos. Se prueba como fondo estático (data URI en `background-image`, rasterizado una sola vez) y se mide un short antes de generalizar. El grano de 0,12 va debajo de la tinta; probar contraste en grises antes y después (el grano lava). Afecta a Diseño y animación y a Color.

**DIBUJO-6 · La gota sobre papel necesita ajuste.** `GotaMercurio` ya existe en SVG, con aplastamiento y temblor: se reutiliza, no se rehace. Pero su sombra es negra al 45 % (hecha para negro) y su brillo #f4f6f7 sobre #ede4d3 no separa: la masa se lee por el borde oscuro #2a2f33. Sobre papel: sombra marrón cálida al 25 % y un contorno fino. La **bisagra gota → pella → piña** cruza de un dibujo de degradado a un PNG grabado: el salto de estilo se nota. Se resuelve igualando silueta, posición y escala en el cuadro de cambio y cubriendo 6 cuadros con un cruce desde la silueta, no con un corte seco. Afecta a Dirección (la transformación debe ser creíble) y a Color.

**DIBUJO-7 · Lo que el SVG NO hace bien aquí: no se dibuja.** Rostros y manos (los de v7 ya existen), el horno y la mina como lugar (las láminas), humo y vapor realistas, cuerpos en marcha. «Silueta a pluma» del mitayo es ambigua: si es el PNG `mitayo-carga`, el SVG solo pone el suelo y la sombra; si se dibuja en SVG, exige esqueleto y 7,5 cabezas, y la marcha queda sin ciclo creíble. Propuesta: PNG + sombra SVG. Los 6 volutas de vapor se pueden hacer como trazos con `feGaussianBlur` 6–10 y puntos de control animados por ruido; no con turbulencia animada. Afecta a Dirección y a Diseño y animación.

**DIBUJO-8 · La ruta de SF2 se contradice.** El panorama se recorre de lado (coordenadas del mundo), pero la ruta de tinta está en y 1180 de pantalla, es decir, sobre la foto: rompe «cada una en su tercio». O la ruta va dentro del grupo del panorama (en coordenadas del mundo) o es una barra fija sobre papel debajo de la lámina. Hay que decidirlo. Afecta a Alineación (posición), Diseño y animación y Enseñar.

**DIBUJO-9 · Mapa con puntos medidos.** Para dibujar Huancavelica–Lima–Potosí sobre `mapa-virreinato-peru-original.png` hay que medir los píxeles de cada ciudad en la imagen, no ponerlos a ojo. Afecta a Alineación y a Texto (rigor geográfico).

**DIBUJO-10 · Unidades a escala.** 10×10 discos a paso 44 px ocupan 440 px: o las preguntas ceden espacio o la rejilla baja a paso 34 (disco r = 12, ≈ 8 px a 360 px, justo). Se enciende por filas, y la cantidad es exacta, no probabilística. Afecta a Alineación (y 900–1240 es insuficiente para paso 44) y a Enseñar (que se cuente, no que se estime).

**DIBUJO-11 · Hechos que Remotion exige.** Los `id` de filtros y máscaras llevan prefijo por pieza (varias flechas en el mismo plano). Fuentes cargadas antes del cuadro 0. Sin `Math.random`.

## 4. Riesgos de equilibrio
- Sobrecarga de tinta: flecha + rótulo + cifra + lámina juntos pasan de «2 nuevos, 4 encendidos». La tinta debe retirarse (pasar a gris) al llegar la siguiente.
- La textura de pluma, el grano y el filtro de tinta juntos pueden lavar el contraste: un efecto por vez, probado en grises.
- Coste de render subestimado: filtros animados y el grano en cada cuadro.
- Si la gota es el único dibujo «con vida» y las flechas son todas lisas y mecánicas, el conjunto parece de plantilla: variar la curvatura (sagita 8–15 % de la cuerda) y no repetir la misma flecha.
- Falta especificar: el `d` de cada flecha de los 4 style frames, la sagita, el tamaño de cabeza, la semilla y la hoja de jerarquía (normal, miniatura 64 px, grises, sin detalle) de cada style frame.
