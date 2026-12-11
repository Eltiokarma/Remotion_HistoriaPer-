# Dirección v1 · Ronda 1 · silla Diseño y animación

## 1. Veredicto

**APROBADO CON CAMBIOS** (8 cambios; el SF2 no se aprueba tal cual, ver ANIMACION-4).

## 2. Lo que está bien y debe quedarse

- La foja quieta como marco estable: permite atribuir todo el movimiento a lo que se dibuja (ley 2, «todo declara su oficio»).
- «Anima el cambio que hay que inferir; congela lo que hay que comparar»: lo cumplen la amalgama (animada por pasos) y SF4 (dos escalas que acaban a la vez a la vista).
- Cifra entera, sin contador; el negro reservado al golpe, con nada moviéndose; el paso de 900 ms con pausa; el rótulo que llega al tocar el destino.
- «Ninguna transición por defecto» y la lista de lo prohibido.

Nota de método: este skill es de interfaces. Aquí no aplican reducción de movimiento, zonas táctiles, foco, interrupción ni View Transitions. Aplican oficios, fidelidad, estado final que se entiende solo, escalas de tiempo y presupuesto de sorpresa. Donde chocan con `historia/CLAUDE.md` manda el canal: pesos en vez de curvas, y recorrer en vez de fundir.

## 3. Cambios

**ANIMACION-1 · Tabla de tiempos y pesos (a 30 fps).** La propuesta no da ninguno. Se fija:

| Token | Cuadros | Peso del canal | Uso |
|---|---|---|---|
| micro | 4 | ligero | trazo corto, encendido de un disco, color |
| corto | 6 | ligero | rótulo, cambio de expresión, marca |
| medio | 10 | natural | flecha ≤ 320 px, nodo que cae |
| largo | 14 | pesado | lámina que crece, pieza ≤ 480 px |
| paso | 27 | pesado | un paso de explicación, un recorrido del riel |
| fuera de escala | 90–200 | solemne | solo cámara y lámina viva |

Salidas, un escalón menos. Lo que cae usa `tenso`. Todo se calcula desde el beat de la voz (`beats.golpe + 2`).
Afecta a **Sonido** (tabla de arriba como base de sincronía) y a **Dibujo** (largos de trazo).

**ANIMACION-2 · Paso del proceso: 900 ms es el techo, no el valor fijo.** «Un paso por verbo de la voz» más pausa estable da ≥ 1,4 s por verbo. Los verbos de la voz (moler, mezclar, exprimir, calentar) son cuatro y los nodos son tres: no coinciden. Cambio: el nodo es un estado y el verbo va como rótulo de la flecha entre nodos; el paso dura entre `largo` (14 f) y `paso` (27 f) según el hueco real de la voz (medirlo en el banco), más 9 f de pausa. La entrada se ancla al inicio de la palabra (contigüidad ±0,5 s). El rastro se pinta en #5f666c sólido, nunca con alfa, para que el rótulo siga sobre 4,5:1.
Afecta a **Enseñar** (contigüidad), **Texto** (los rótulos son los verbos), **Color** (rastro sólido) y **Sonido** (vapor y gota siguen al paso, no al revés).

**ANIMACION-3 · Papeles en SF1 (línea de tiempo antes del código).** Hoy se mueven a la vez gota, 3 gotas del paño, nodos, flechas, 6 volutas y el desatúrado de la lámina. Se reparten así:
- Protagonista: el nodo y su flecha.
- Apoyo: la gota, solo en el paso 1.
- Decoración: las volutas, solo en el paso «calentar» y con una sola subida.
- Quieto: lámina y rótulos anteriores.
- Las 3 gotas del paño cuentan como **una** aparición de la gota.
- El desatúrado de la lámina va en `corto` al inicio del paso 1, no en el 2, para no cambiar el fondo mientras se lee.
Afecta a **Dibujo** (volutas con salida a opacidad, sin desplazar el resto), **Sonido** (`24-vapor-siseo` solo en «calentar»; `23-mercurio` en el contacto de la gota) y **Dirección** (un solo golpe por paso).

**ANIMACION-4 · SF2: la cámara y la pieza no se mueven a la vez, y la velocidad no cabe.**
- Los paneos del recorrido miden 3840 × 1648 cada uno; a 1920 px de alto son ≈ 4474 px de ancho. Cruzar el panorama completo en 6 s da ≈ 2000 px/s de media y picos mayores con `pesado`: a 30 fps se ve a saltos. Cambio: usar una sola ventana de ≈ 3600 px (≈ 600 px/s de media) o dar al recorrido la duración que el px pida (≥ 1000 px/s es el techo de media), o enlazar las tres láminas con coincidencia de objeto.
- La ruta de tinta y la piña van **ligadas al mismo reloj** del paneo (un solo gesto: lo recorrido se enciende). La piña no avanza por su cuenta con la cámara en marcha (CLAUDE.md §4: si la cámara se mueve, lo demás quieto).
- «Cámara quieta 2 s» no basta para quinto, flecha en L, segunda piña, flecha dentada, recuadro y tachón: entran de uno en uno durante la voz de `s05·f13–f20`, con la cámara ya quieta.
Afecta a **Alineación** (qué cae en pantalla al llegar), **Dirección** (orden), **Sonido** (`26-punzon-barra` y `28-tachon` en el cuadro de llegada), **Dibujo** (la ruta se enciende por tramos).

**ANIMACION-5 · Flechas rayada y dentada no se trazan con `stroke-dashoffset`.** El truco usa el propio dash; con rayada destruye el patrón. Cambio: revelar con máscara o `clipPath` lineal del largo de la flecha (la dentada es forma, no patrón). La punta va delante y el rótulo entra al tocar. La duración es `medio` (10 f); no se anima nada por tramo.
Afecta a **Dibujo** (construcción) y **Sonido** (`17-monedas` cae 2 f después de que «10 000» se asienta, no al lanzar la flecha).

**ANIMACION-6 · Unidades a escala y cifra honesta.**
- 6 de 10: se encienden **juntos** en un solo cuadro cuando la voz dice «casi seis»; escalonar las filas solo para la aparición de la rejilla (10 filas × 40 ms = 360 ms, dentro del tope de 500 ms). Encenderlos de a uno presenta 1, 2, 3… como valores del dato.
- 4 de 100: igual, los cuatro a la vez.
- El `tic` por fila (Sonido) pasa a ser uno por rejilla.
- 30 000 frente a 200: barra horizontal de x 96 a 900 (804 px); 200 mide 5,4 px, así que se declara «a escala» y se redondea a 6 px (error del 12 %, anotado). El rótulo entra entero; la barra se descubre con un barrido lineal.
Afecta a **Enseñar** (bases rotuladas), **Alineación** (la barra ocupa el ancho de la columna de texto) y **Sonido**.

**ANIMACION-7 · Relevos, foco y riel.**
- Cambio de expresión de las actas: 8–12 f deja una boca doble. Cambio: salida 4 f, entrada 6 f con 2 f de retardo (≈ 8 f en total), anclado al arranque de «acusan».
- Cambio de foco entre actas: no baja la opacidad bajo α 0,75; se resuelve con marco de tinta de 4 px y escala 1,04 en la que gana el foco.
- Viaje por el riel: la regla «más de 480 px, fundido» es de interfaces y contradice «el movimiento guía» (CLAUDE.md §4). Cambio: el cursor recorre el riel en `paso` (27 f), `pesado`, encendiendo las marcas de año, con un tic por marca; fundido solo si la distancia se convierte en saltos (> 1000 px/s).
- Objeto que cruza y tapa: un paño de ancho completo se toma `paso` (27 f); el corte ocurre bajo el paño, cubierto, con su cola en L.
Afecta a **Color** (alfa mínimo), **Alineación** (el marco no toca otro borde), **Sonido** (tics del riel, cola L) y **Dirección** (qué década se lee).

**ANIMACION-8 · Firma y presupuesto de sorpresa.** Un solo momento memorable por short: es el golpe (negro, «…y perdió»). La gota no puede ser a la vez bisagra en todos los shorts: solo en los que el mercurio es contenido (S6, S11 si aparece); en el resto sería carácter sin oficio. En los demás, la firma es la **rúbrica**, que se traza una vez al cierre en `paso` (27 f), `ligero`, con `lapiz` a −36. El grano de la foja es **una textura estática**, nunca `feTurbulence` por cuadro (cuesta render, centellea y rompe «foja quieta»).
Afecta a **Dirección** (qué firma lleva cada short), **Dibujo** (la rúbrica y su trazo), **Sonido** y **Plataforma** (el cierre no cuelga: la rúbrica cabe en los últimos 1,2 s).

## 4. Riesgos de equilibrio

1. **Cargado hacia lo que se mueve.** SF3 junta actas, tres preguntas, dos tipos de flecha, cambio de expresión y sello. Tope: 4 piezas con texto encendidas; las preguntas van de una en una y la anterior pasa a rastro.
2. **Cargado hacia lo quieto.** Si se aplican ANIMACION-4 y 6, SF2 y SF4 quedan sobrios; el fondo se mantiene si la lámina viva (escala 1,00 → 1,08) conserva su motivo anotado en `escenas.json`.
3. **El golpe pierde peso** si llega después de otros cuatro movimientos pesados: la cifra o el sello van en el beat más lento del short y el resto se aquieta una frase antes.
4. **Mitad de estas decisiones son hipótesis**: ninguna se probó en un teléfono ni con espectadores. Los umbrales de px/s vienen de interfaces y quedan marcados así.
