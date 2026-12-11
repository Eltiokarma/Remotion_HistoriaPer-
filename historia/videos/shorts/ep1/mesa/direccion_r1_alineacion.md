# Dirección v1 · Ronda 1 · Silla Alineación (`alineacion-visual`)

Traducción de `COMPOSICION_PANTALLA.md` a 9:16: bandas del 10 % contra el tercio (±36 x, ±64 y); esquemas A/B/C, «casi alineado» (7–48 px = error), horizonte nunca en el centro (640 o 1280). Cambia el marco: el borde derecho útil es 900, no 1080.

## 1. Veredicto

**APROBADO CON CAMBIOS.** El ángulo (foja, referencia estable, imagen y tinta en zonas distintas) es sólido; fallan tres cosas de geometría: la retícula, el eje central y dos colisiones en los style frames.

## 2. Lo que está bien y se queda

- La foja quieta como marco estable: el movimiento se atribuye a lo que se dibuja.
- Imagen y tinta lado a lado, cada una en su zona; flechas hasta el contorno visible, no la caja.
- Zona sin texto x > 900 en y 700–1500 (botones) y y > 1500.

## 3. Cambios

**ALINEACION-1 · Una sola retícula de texto.** §4 declara 4 columnas de 220 (márgenes 64, medianil 24) y, a la vez, texto en x 96–900 y escalones 96/316/536. No coinciden: las columnas empiezan en 64/308/552/796, y la cuarta (796–1016) cae entera en la zona de botones. Retícula única: marco de texto x 96–900 (804 px), 4 columnas de 183, medianil 24 → bordes en **96 · 303 · 510 · 717**. Escalones B: 96/303/510 (paso 207). Borde derecho de texto: 900.
- Dirección: los esquemas B ganan un paso de 207, no de 220.
- Diseño y animación: los desplazamientos por columna se recalculan.
- Dibujo: SF1 y SF4 se recolocan (ver −5, −6).

**ALINEACION-2 · El centro útil es 540 solo con medio ancho 360 (180–900).** El marco 96–900 está centrado en 498, no en 540. Todo lo «centrado» (esquema A, «…y perdió», citas, subtítulos) se centra en 540 con ancho máximo 720 (180–900). Subtítulo: x **180–900**, no 140–940 (hoy invade la columna de botones en x 900–940). Los tercios en x son **360 y 720**; 540 es el centro, no un tercio: corregir el rótulo de §4.

**ALINEACION-3 · SF3 (acta) no es simétrica.** Ulloa 96–500 (404 px) y Amat 580–900 (320 px): anchos distintos (±6 px exigido), centros a 242 y 200 de 540, y el hueco es de 80 px. Propuesta (esquema A, marco 180–900): Ulloa x 180–470, Amat x 610–900 (290 px cada uno, mismo borde superior y 290 px de alto, y 380–670, por encima de la zona de botones). Hueco central de 140 px: la flecha rayada va ahí, en y 525 (centro del acta), con su rótulo de 36 px **encima** de la flecha, centrado en 540. Las tres preguntas (44 px) dejan x 96 (otro esquema dentro de un plano A) y van en una caja x 180–900, renglones alineados a la izquierda, en y 760–960. Las flechas rojas de los veedores deben entrar a Amat por su borde izquierdo desde abajo, sin cruzar la flecha de denuncia: falta ubicar las siluetas de los veedores (hoy no tienen sitio).
- Dibujo: rostro v7 a 290 px, no 360.
- Diseño y animación: el sello cae sobre Amat (centro x 755).

**ALINEACION-4 · SF2: colisión y referencia.** El recuadro de `refinacion-noche` (y 860–1200) pisa la ruta de tinta en y 1180, y el rótulo «QUINTO REAL» en x 540 choca con el recuadro (hasta x 620). Mover el recuadro a **x 96–620, y 800–1115** (524×315) y dejar la ruta en y 1180 (hueco de 65 px). Rótulo «QUINTO REAL · la décima» sobre banda opaca, borde izquierdo en x 303, en y 700 (fuera de la imagen donde lo permita). Mientras viaja la piña hacia la derecha, el sujeto va en el tercio izquierdo (x 360) para dejar aire delante del movimiento; al llegar, el almacén queda con puerta y escudo centrados en 540. El panorama de 10 640 px en 6 s es ~53 px por cuadro: que Diseño y animación confirme que se lee.
- Sonido: `28-tachon` cae en «sin quintar» sobre la palabra QUINTO; no cambia.

**ALINEACION-5 · SF1: nodos fuera de la rejilla.** Los nodos en x 300 (centro) quedan a 60 px del tercio (360 ± 36) y los rótulos en x 450 no son ninguna línea. Propuesta: PNG de 240 px con borde izquierdo en **96** (centro 216), rótulos en x **372** (36 px de hueco), alineados a la izquierda, ancho hasta 900 (≈ 18 caracteres a 56 px; si no cabe, a dos líneas). Pasos en y de 300 se mantienen (420 · 720 · 1020). La lámina pegada no debe sangrar: x 64–1016 (con su sombra de 6 px visible), y 300–1180.
- Dibujo: gota cae en x 216.
- Diseño y animación: las flechas huecas en arco se acortan.

**ALINEACION-6 · SF4: la cifra no cabe y las unidades no se comparan.** «≈ 2 000 000 pesos al año» a 120 px mide ~1 580 px; el marco tiene 804. Va en dos líneas: «≈ 2 000 000» a 120 px (~726 px) y «pesos al año» a 56 px. La fila de 10 discos (y 700–820) y la rejilla de 10×10 (y 900–1240) no tienen el mismo tamaño de disco: 6 de 10 y 4 de 100 deben leerse con la misma unidad. Mismo paso de 34 px en ambas, x 96–436, fila en y 740–774 y rejilla en y 900–1240; rótulos en x 480, alineados a la izquierda, dos líneas de 44 px.
- Color/Enseñar: el ocre oscuro de una fila y el rojo apagado de la otra son dos colores para la misma operación. Se acuerda con Color.

**ALINEACION-7 · Zona del riel y marcas fijas.** El folio ocupa x 860–1000 (borde a 80 del lado) y el texto termina en 900. Alinear el folio con el margen derecho: borde derecho en **984** (x 884–984), y el número de folio a la misma línea base que la rúbrica. Hipótesis sin teléfono: el riel (y 150–230) queda pegado a la interfaz superior de Shorts/Reels; medir en un teléfono o bajarlo a y 190–260, con texto desde y 300.
- Plataforma: confirmar la zona superior.
- Dirección: el riel nunca lleva otra pieza hasta y 260.

## 4. Riesgos del conjunto

1. **Todo a la izquierda.** El marco 96–900 y los rótulos a la izquierda cargan el plano en x < 540; el contrapeso debe ser la imagen a la derecha o abajo, no más texto. Prueba a 1/8 del tamaño en cada style frame.
2. **Densidad vertical.** Entre texto (hasta 1240) y subtítulo (desde 1270) hay 30 px: no hay aire para un tercer elemento en SF4 mientras corre la voz.
3. Nada de lo anterior se probó en un teléfono: las zonas son hipótesis.
