---
name: "arte-vectorial"
description: "Criterio técnico de SVG y JavaScript destilado del cuaderno de estudio propio de Generative Art with JavaScript and SVG (David Matthew), con hallazgos verificados contra la especificación y el código de SvJs. Usar SIEMPRE que se escriba, revise o depure código que dibuja con SVG - viewBox y encuadre, cuadrículas, azar con semilla y distribuciones, ruido Perlin, trazados, curvas Bézier y arcos, animación, rebotes y eventos de puntero, filtros (feTurbulence, feDisplacementMap, luces), fractales y autómatas; cuando algo salga recortado, estirado, desalineado, con costuras, con saltos o distinto entre pantallas; y cuando se retome el cuaderno o una de sus hipótesis. Para concepto, composición y personajes, cargar además arte-generativo-svg."
---

# Arte vectorial con SVG y JavaScript

Criterio técnico destilado del cuaderno de estudio propio de *Generative Art with JavaScript and SVG* (David Matthew, Apress, 2024). Reúne lo que el cuaderno comprobó ejecutando los ejemplos y contrastándolos con la especificación de SVG, MDN y el código fuente de SvJs, incluidas las partes donde el libro o la librería dicen una cosa y el navegador hace otra.

**Reparto con `arte-generativo-svg`**: ese skill decide *qué* dibujar y cómo pulirlo (idea, composición, curvas con carácter, personajes, render y crítica). Este asegura que el código dibuje *exactamente eso*: encuadre, reglas, azar, ruido, trazados, tiempo y filtros con comportamiento predecible. Para una pieza completa, cargar los dos. Para entender, corregir o depurar código SVG/JS, basta este.

## Método: una pieza que se pueda explicar y probar

Una pieza generativa es un sistema de reglas, y cada regla debe poder decirse en una frase y comprobarse con un número. Trabajar así evita el ciclo de "cambio algo, miro, no sé qué pasó".

1. **Separar lo fijo, lo sorteado y lo calculado.** Ejemplo de la roseta: fijos el centro (500, 500) y el `viewBox`; sorteados una vez la cantidad, el tono inicial y el ángulo inicial; todo lo demás sale del índice `i` (`rx = 100 + 3i`, `ry = 300 + 2i`, ángulo `+2i`, tono `±3i`).
2. **Calcular el caso extremo en vez de mirarlo.** Con 99 elipses el radio mayor llega a `300 + 2·98 = 496`; hay 500 unidades del centro al borde, así que cabe con cualquier ángulo. Ese margen es un dato, no una impresión.
3. **Depurar los números antes de renderizar.** Imprimir los atributos de los índices 0, medio y último y compararlos con lo esperado (con 48 figuras: `rx` = 100, 172 y 241). Si los números están mal, mirar el SVG no ayuda.
4. **Predecir, ejecutar, comparar.** Escribir qué debería pasar al cambiar una regla, correr el boceto y anotar la diferencia. La diferencia es lo que se aprende.
5. **Una relación por prueba.** Cambiar un solo parámetro con la semilla fija; si se cambian dos, no se sabe cuál produjo el efecto.
6. **Reproducir = semilla + versión del algoritmo.** Guardar los valores iniciales o la semilla. `Math.random()` no permite fijarla.
7. **Comprobar al tamaño final** (por ejemplo 320 px de ancho en celular) y en dos tamaños de ventana.
8. **Una sola función por línea calculada.** Si algo se apoya sobre una línea generada (una balsa sobre una ola, una etiqueta sobre una curva), definir `y(fila, x)` y usarla tanto para el trazado como para el apoyo. Buscar el punto con una comparación exacta contra la grilla de muestreo falla en silencio: en la práctica la condición nunca se cumplió y la balsa quedó en y = 0. No inicializar posiciones en 0; sin valor, el error se nota.
9. **Probar con números y mirar una sola vez.** Para practicar o verificar varias ideas gastando poco: una hoja de contacto (todas las piezas en un HTML en grilla, una sola captura) y sondas numéricas en lugar de imágenes (leer un píxel, `getBBox()`, contar tramos). En la segunda ronda, mirar solo las piezas que cambiaron. En la nube suele haber Chrome con Playwright (Python) y `rsvg-convert`; revisar qué hay instalado antes de planear el render.

Al entregar, decir qué regla controla qué rasgo visual y qué comprobación se hizo. Si no se puede decir, falta entender la pieza.

## Encuadre y coordenadas

- **`viewBox="min-x min-y ancho alto"`** elige el rectángulo interno que se proyecta sobre la ventana (*viewport*). Dibujar siempre en unidades del `viewBox` (p. ej. `0 0 1000 1000`) y dejar el tamaño en pantalla al CSS. Unidades y píxeles solo coinciden por casualidad. En un archivo suelto conviene dar también `width` y `height` como tamaño por defecto: usado como `img` sin CSS, uno con solo `viewBox` reporta 300 × 150 de tamaño natural y se estira al ancho del contenedor; con `width="400" height="200"` se muestra a 400 × 200 (medido en Chrome). En línea basta el `viewBox` y que el CSS mande.
- **`preserveAspectRatio`** decide qué pasa cuando las proporciones no coinciden. Un cuadrado de 200 × 200 en una ventana de 600 × 300:

| Valor | Resultado |
|---|---|
| `xMidYMid meet` (por defecto) | Se ve todo, centrado a 300 × 300; sobran 150 px por lado. |
| `xMidYMid slice` | Cubre la ventana a 600 × 600; solo se ve la franja y = 50…150. |
| `none` | Se ve todo pero estirado: un círculo queda como elipse. |

- **Limitar el ancla no limita la figura.** Un ancla en [200, 800] rotada 45° alrededor de (500, 500) llega a (500, 76), y el radio, el medio trazo o el desenfoque agregan más. Decidir: si importa la región visible, recortar con `clipPath`; si la figura debe caber entera, medir la geometría final.
- **`clipPath` oculta, no cambia la geometría.** Los círculos recortados siguen ocupando su caja completa. Para centrar o alinear, usar los límites planeados de la cuadrícula, no la caja que devuelve el navegador.
- **Grosor de trazo**: escala con el `viewBox`. `vector-effect="non-scaling-stroke"` lo mantiene constante en pantalla.
- **Orden de documento = orden de pintura.** Lo que se crea después queda encima. Invertir el bucle cambia los cruces sin cambiar ningún atributo.
- **Rotar con pivote explícito**: `rotate(ángulo cx cy)`. Si varias figuras giran alrededor de un pivote fijo y se les cambia el centro, la figura se "abre" (cada una se desplaza en su propia dirección). Para mover el conjunto rígidamente, trasladar el `g` que las contiene.
- **Texto derecho sobre un grupo rotado**: dejar rótulos y marcadores fuera del grupo y calcular su posición con la misma rotación: `x' = cx + (x − cx)·cos θ − (y − cy)·sin θ`, `y' = cy + (x − cx)·sin θ + (y − cy)·cos θ`. El ángulo de un marcador que sigue una línea del grupo es el de la tangente más θ.
- **Repartir sobre el tramo visible**: si una línea entra y sale del marco, buscar el primer y el último punto que caen dentro (con margen) y distribuir paraderos, rótulos o marcas sobre ese tramo, no sobre el largo total.
- **Texto**: `y` es la línea base, no el borde superior. En piezas informativas, `role="img"` con `title` y `desc`; en decorativas, `aria-hidden="true"`.
- **IDs únicos por pieza**: los `id` son globales al documento. Si varios SVG van en línea en el mismo HTML, un `clipPath`, filtro o degradado con el mismo `id` toma el de otra pieza. Prefijar por pieza (`ro-clip`, `se-papel`).
- **Puntero a coordenadas del dibujo**: convertir con la inversa de la matriz de pantalla; restar `getBoundingClientRect()` a mano falla con `meet`/`slice` y con transformaciones.

```js
const puntoSvg = (svg, evt) =>
  new DOMPoint(evt.clientX, evt.clientY).matrixTransform(svg.getScreenCTM().inverse());
```

## Pintura y reutilización

- **Alfa apilado**: n capas de alfa a dan `1 − (1 − a)ⁿ`. Dos capas de 10 % dan 19 %, no 20 %. Sirve para predecir cuándo una superposición se empasta.
- **`paint-order="stroke"`** pinta el trazo primero y el relleno encima: queda solo la mitad exterior del trazo (contorno limpio en texto y siluetas). Rótulo legible sobre cualquier fondo: `paint-order="stroke"` con trazo del color del fondo, grosor ≈ 1/4 del tamaño de letra y `stroke-linejoin="round"`.
- **Ancho de texto para saber si cabe** (medido en Chrome, DejaVu Sans): negrita en minúsculas ≈ 0,60 × tamaño por carácter; mayúsculas y cifras en negrita ≈ 0,72; regular en mayúsculas ≈ 0,51 más el `letter-spacing`. Estimar, elegir `text-anchor` según el lado libre y correr el rótulo si se sale del marco. En el navegador, `getComputedTextLength()` da el valor exacto.
- **`stroke-dasharray` con cantidad impar se duplica**: `10 30 60` se lee como `10 30 60 10 30 60`, así que trazo y espacio se alternan distinto de lo que parece.
- **Gradientes**: con `objectBoundingBox` (por defecto) el recorrido empieza de nuevo en cada pieza y aparece una costura entre piezas contiguas. Con `gradientUnits="userSpaceOnUse"` todas comparten un mismo recorrido.
- **`pattern`** con `patternUnits="userSpaceOnUse"` mide la celda en unidades del dibujo. Ocho rectángulos en una celda bastan para 400 apariciones.
- **`symbol` + `use`**: el `symbol` necesita su propio `viewBox` para que `width`/`height` de cada instancia lo escalen. Definir una vez y corregir una vez. Además, el `symbol` recorta su contenido a ese `viewBox`: sirve de recorte por celda sin un `clipPath` por celda. Los hijos que no fijan `stroke` o `fill` heredan el de cada `use`, así que una definición da varios colores (comprobado en Chrome y rsvg).
- **Máscara de luminancia**: blanco opaco revela, negro oculta; bajar el alfa del blanco desvanece. (El libro lo explica al revés en la p. 115; el código está bien.)
- **Agrupar en `defs`** gradientes, patrones, filtros y símbolos: se sabe qué recurso editar para cambiar todas sus apariciones.
- **`currentColor` para íconos que heredan el color del texto**: funciona en línea y a través de `use`; dentro de un `img` no hay de quién heredar y sale negro (medido). Convenciones de otros skills, sin medir aquí: trazo de 1,5 en retícula de 16 o 20, de 2 en 24 o 32 y de 2,5 en 48; contraste mínimo 3:1 para íconos con significado; en un botón de solo ícono, la etiqueta va en el botón.
- **El contexto engaña al ojo**: un mismo color parece distinto según sus vecinos, y separadores horizontales pueden verse inclinados. Antes de "corregir" un color o una alineación, tapar los vecinos con gris y medir.

## Regla por índice

- **El mismo índice alimenta progresiones y ciclos**: `i * k` crece, `i % n` vuelve a empezar (radio que aumenta mientras la paleta rota).
- **Normalizar para comparar densidades**: con pasos fijos por `i`, cambiar la cantidad cambia a la vez tamaño, giro total y recorrido de tono (20 elipses giran 38°; 80 giran 158°). Con `t = i / (N − 1)` y propiedades interpoladas entre los mismos extremos, N solo cambia cuántas muestras hay.
- **Un condicional es un salto**: si el tono sube cuando el inicial es menor que 180° y baja en caso contrario, pasar de 179° a 180° invierte toda la secuencia (la elipse 30 recibe 269° o 90°). Si no se quiere el salto, usar una función continua.
- **Tono HSL: envolver, no acotar.** 350° + 36° envuelto da 26° y conserva las diferencias; acotado a 360° aplasta todo lo que pasó el límite.
- **Tipos de JavaScript que deforman sin avisar**:
  - `100 + "20"` es `"10020"`. Leer controles con `valueAsNumber` y validar con `Number.isFinite()`.
  - `0` es falso: `valor ? … : "falta"` rechaza un giro de 0° legítimo. Comparar con `=== undefined` o usar `??`.
  - La expresión va en la misma línea que `return`, o la inserción automática de punto y coma devuelve `undefined`.
  - `const` impide reasignar, no modificar el objeto. `4e2` es 400; `4 ** 2` es 16.

## Azar

**La escala a la que entra el azar decide la coherencia**: paleta por pieza, orientación por celda, altura por elemento. Sortear la paleta por celda rompe el parentesco salvo que las paletas compartan luminosidad y contraste. Antes de sortear algo, decidir qué relación debe conservarse.

- **Elegir de una lista con piso, no con redondeo.** `arr[Math.round(u * (N − 1))]` da a los extremos la mitad de probabilidad (con tres opciones: 25–50–25, comprobado en 200 000 sorteos). Lo correcto es `arr[Math.floor(u * N)]` con `0 ≤ u < 1`. Lo mismo para enteros en un rango: `a + Math.floor(u * (b − a + 1))`.
- **Probabilidad no es cantidad.** Pintar cada una de 36 celdas con 60 % da en promedio 21,6 con desviación 2,94: unas veces 18, otras 25. Para una cantidad exacta, barajar los índices y tomar k. Si además las elegidas deben formar zonas, ordenar las celdas por su valor de ruido y tomar las k primeras: cantidad exacta con vecindad (barajar las deja salpicadas).
- **Distribuciones a propósito**: uniforme = sin forma; normal = nube densa al centro (media y desviación); Pareto = muchos chicos y pocos enormes (`min / (1 − u)^(1/α)`). Box–Muller correcto: `media + desv · √(−2·ln u₁) · cos(2π·u₂)`; sin el 2 dentro de la raíz la dispersión real es `desv / √2`.
- **Acotar o resortear**: acotar (`Math.min`) apila valores en el tope y los alinea (torres todas a la misma altura); un tope variable por elemento rompe esa línea. Resortear hasta caer dentro da la distribución condicionada, sin pila en el borde.
- **Cuadrículas: iterar índices enteros.** Acumular `x += 700 / 15` deja el último valor apenas debajo de 700 y entra una vuelta más: sale 16 × 16 (comprobado). Usar `for (let c = 0; c < columnas; c++) { const x = c * paso }`, con `0 ≤ separación < paso`.
- **Azar direccionable por celda**: si cada celda saca sus valores de (semilla, fila, columna, canal), editar o quitar una celda no corre la secuencia de las demás, cosa que sí pasa con un generador secuencial. Para resortear sin perder eso (una estrella que cayó dentro del halo de la luna), usar el número de intento como clave extra: `hash01(semilla, i, intento, canal)`.

```js
// Mismo (semilla, …claves) → mismo valor en [0, 1). Uniforme y sin correlación entre vecinos.
const mix = h => {
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return (h ^ (h >>> 16)) >>> 0;
};
const hash01 = (semilla, ...claves) =>
  claves.reduce((h, k) => mix(h ^ mix(k + 0x9e3779b9)), mix(semilla + 0x51ed270b)) / 4294967296;

// hash01(semilla, fila, col, 0) → orientación; hash01(semilla, fila, col, 1) → color.

// Exactamente k de n (cantidad fija en vez de probabilidad).
function tomarExactos(n, k, u) {               // u(i) devuelve un valor en [0, 1)
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(u(i) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx.slice(0, k);
}
// const activas = new Set(tomarExactos(36, 22, i => hash01(semilla, i)));
```

Para un generador secuencial con semilla (`rng.range`, `rng.pick`, `rng.gauss`, `rng.pareto`), usar `makeRng` de `arte-generativo-svg`, que ya cumple estas reglas.

## Ruido

**Distribución y vecindad son cosas distintas.** Dos dibujos con exactamente los mismos niveles de brillo pueden verse como nube o como punteado: lo que cambia es qué valores quedan juntos. Si barajar las posiciones no cambia la textura, el ruido no está aportando nada.

- **Dos perillas**: el **paso** entre muestras fija el tamaño de las manchas (0,08 suave; 0,5 o más, casi sin relación entre vecinos); el **rango de salida** fija la intensidad del efecto. Ajustarlas por separado.
- **Los vértices enteros valen cero** en ruido de gradiente. Muestrear en coordenadas enteras (o con paso 0,5 desde el origen) llena la pieza de ceros exactos. Usar un origen fraccionario: `noise(0.37 + col * 0.08, 0.61 + fila * 0.08)`.
- **Mapear antes de usar, con el rango medido**: el rango depende de la implementación. SvJs se mapea desde [−1, 1], pero un ruido de gradiente 2D con gradientes unitarios no pasa de ±0,71 y en la práctica queda en ±0,5–0,6 (medido en tres semillas con `noise2`). Mapear desde [−1, 1] desperdicia casi la mitad del contraste: imprimir mínimo y máximo, dividir por ~0,55 y acotar. Usar 0,12 como "0,12 %" de luminosidad deja todo negro. Mapear a [0, 100] y acotar después, porque un mapeo lineal extrapola si la entrada se sale. `Math.abs()` mantiene la continuidad pero pliega los valles sobre los picos (aparecen crestas).
- **Orientar sin girar**: pasos distintos por eje. `pasoX = 0,20` y `pasoY = 0,05` alarga las manchas en vertical.
- **El recorrido también dibuja**: consultar ruido 1D siguiendo el orden de las celdas mete la estructura del recorrido en la imagen (cascadas verticales si se avanza poco al bajar y mucho al cambiar de columna). Para controlar la dirección, muestrear en 2D con un paso por eje.
- **Dos propiedades con el mismo valor de ruido se mueven juntas** (longitud y tono, por ejemplo). Si se sincronizan demasiado, consultarlas con desfases de coordenadas.
- **Animar** = mover el punto de consulta con el tiempo. Una caché por coordenada crece sin límite en animaciones largas: acotarla o usar gradientes calculados por hash.
- **Costo**: una cuadrícula de 80 × 80 son 6 400 nodos. Poner los estilos comunes en el grupo reduce el marcado y redondear coordenadas reduce bytes, pero ninguna de las dos cosas reduce nodos. Medido en una pieza de 112 KB con `viewBox` de 1000: pasar de 2 decimales a 1 quita 10 % de bytes sin cambio visible (diferencia media 0,2 de 255 a 800 px); pasar a enteros quita 25 % pero ya mueve las líneas finas (2,0).

```js
// Ruido de gradiente sin caché: el gradiente de cada vértice sale de hash01. Rango práctico ±0,55.
function noise2(semilla) {
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, y) => {
    const i = Math.floor(x), j = Math.floor(y);
    const g = (gx, gy) => {
      const a = 2 * Math.PI * hash01(semilla, gx, gy);
      return Math.cos(a) * (x - gx) + Math.sin(a) * (y - gy);
    };
    const u = fade(x - i), v = fade(y - j);
    const arriba = g(i, j) + (g(i + 1, j) - g(i, j)) * u;
    const abajo = g(i, j + 1) + (g(i + 1, j + 1) - g(i, j + 1)) * u;
    return arriba + (abajo - arriba) * v;
  };
}
```

## Trazados

Los nodos fijan por dónde pasa la curva; las manijas, cómo llega y cómo sale. Se puede cambiar el carácter de una silueta sin mover un solo nodo.

| Comandos | Qué hacen |
|---|---|
| `M`, `Z` | Mover el punto de trabajo; cerrar el subtrazado. Un nuevo `M` empieza otro subtrazado. |
| `L`, `H`, `V` | Recta; solo horizontal; solo vertical. |
| `Q`, `T` | Cuadrática con una manija; `T` refleja la anterior. |
| `C`, `S` | Cúbica con dos manijas; `S` deduce la primera por reflexión. |
| `A rx ry rot arcoLargo sentido x y` | Arco de elipse hasta (x, y). |

- **Mayúscula = absoluto, minúscula = relativo.** Con comandos relativos, cambiar el `M` inicial traslada la figura completa.
- **`Z` cierra con una recta**, aunque lo anterior sea una curva (el libro dice otra cosa en la p. 140). Para una silueta cerrada y fluida: llevar la última Bézier hasta el primer nodo y *luego* `Z`, que así solo convierte el empalme en una unión.
- **Cuadrática**: en la mitad del parámetro la curva está en `(P0 + 2·P1 + P2) / 4`, es decir, recorre la mitad del camino hacia la manija. `M 50 150 Q 150 350 250 150` pasa por (150, 250). Con extremos a la misma altura, para que el ápice quede a una distancia dada hay que poner la manija al doble.
- **Reflexión de `S`/`T`**: la manija implícita es `2J − H` (J = nodo, H = manija entrante). Mover H 20 a la derecha mueve la implícita 20 a la izquierda.
- **Continuidad en un empalme**:

| Tipo | Coincide | Comprobación |
|---|---|---|
| C0 | El punto | Se tocan; puede haber esquina. |
| G1 | La dirección | Manijas alineadas a lados opuestos del nodo, largos libres. |
| C1 | La derivada | Manijas reflejo exacto una de otra. |

  Alinear manijas da un empalme suave de dirección, pero la curvatura todavía puede saltar. Si queda un bulto, revisar el largo de las manijas y las manijas lejanas, no solo las del nodo.
- **Arcos**:
  - Si los radios no alcanzan para unir los extremos, el navegador los agranda: `M 0 0 A 30 30 0 0 1 100 0` se dibuja con radio 50, igual que pidiendo 40.
  - A 180° la bandera de arco largo no distingue nada.
  - Una circunferencia completa necesita dos arcos; con extremos iguales el segmento se omite.
- **Suavizar puede inventar picos.** Una curva que infiere manijas de los vecinos (tipo Catmull-Rom, como `createCurve` de SvJs con factor 1) pasa por (0,0), (1,1), (2,1), (3,0) y llega a 1,125 entre los dos puntos de altura 1. Para ilustración sirve; para datos medidos, polilínea o una interpolación monótona (PCHIP).
- **Extremos fijos, forma variable**: para un trazo que sale y llega siempre a los mismos lugares, meter el ruido en las manijas y no en los nodos. Si aparecen bucles, alguna manija hace retroceder la curva cerca de un extremo: bajar la amplitud.
- **Silueta cerrada suave** (piedras, manchas, hojas): pasar una curva cerrada por N nodos, con la última Bézier llegando al primer nodo antes de `Z`. Con factor 1 y pocos nodos queda aplanada entre nodos y con puntas (un círculo de 5 nodos baja a radio 0,949; uno de 7, a 0,986). El factor `4·tan(π/2N) / sin(2π/N)` la redondea (radio 1,000 en ambos casos).
- **Medir la curva, no los nodos**: una cerrada irregular sobrepasa a sus nodos entre 3 y 6 %. Para apoyar una forma sobre otra o comprobar que cabe, muestrear la curva.

```js
const f2 = n => +n.toFixed(2);
function cerrada(pts, f = 1) {                 // pts = [[x, y], …] en orden; devuelve { d, segs }
  const n = pts.length, segs = [];
  let d = `M${f2(pts[0][0])} ${f2(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) * f / 6, p1[1] + (p2[1] - p0[1]) * f / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) * f / 6, p2[1] - (p3[1] - p1[1]) * f / 6];
    d += `C${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p2[0])} ${f2(p2[1])}`;
    segs.push([p1, c1, c2, p2]);
  }
  return { d: d + 'Z', segs };
}
const redondeo = N => 4 * Math.tan(Math.PI / (2 * N)) / Math.sin(2 * Math.PI / N);
const muestrear = (segs, m = 24) => segs.flatMap(([a, b, c, e]) =>
  Array.from({ length: m }, (_, k) => {
    const t = k / m, u = 1 - t;
    return [0, 1].map(j => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * e[j]);
  }));
// Apoyo: fondo = Math.max(...muestrear(segs).map(p => p[1])); techo de la forma de abajo = Math.min(…) cerca del x de apoyo.
```

### Colocar cosas a lo largo de una línea

Para paraderos equidistantes, un marcador orientado o rótulos al costado: muestrear la línea una vez y ubicar todo por largo de recorrido. La normal (tangente + 90°) da el lado para el rótulo.

```js
// Polilínea con esquinas redondeadas: cada esquina es una Q con la manija en el vértice.
function esquinas(pts, r) {                    // devuelve { d, m }: el trazado y sus muestras
  let d = `M${pts[0][0]} ${pts[0][1]}`; const m = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const c = pts[i];
    const hacia = q => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + (q[0] - c[0]) * r / l, c[1] + (q[1] - c[1]) * r / l]; };
    const p = hacia(pts[i - 1]), q = hacia(pts[i + 1]);
    d += `L${p[0]} ${p[1]}Q${c[0]} ${c[1]} ${q[0]} ${q[1]}`; m.push(p);
    for (let k = 1; k <= 10; k++) { const t = k / 10, u = 1 - t;
      m.push([u * u * p[0] + 2 * u * t * c[0] + t * t * q[0], u * u * p[1] + 2 * u * t * c[1] + t * t * q[1]]); }
  }
  const z = pts[pts.length - 1]; m.push(z);
  return { d: d + `L${z[0]} ${z[1]}`, m };
}
// Punto y ángulo de la tangente (en grados) a una distancia s del inicio.
function recorrido(m) {
  const acc = [0];
  for (let i = 1; i < m.length; i++) acc.push(acc[i - 1] + Math.hypot(m[i][0] - m[i - 1][0], m[i][1] - m[i - 1][1]));
  return { largo: acc[acc.length - 1], en(s) {
    let i = 1; while (i < m.length - 1 && acc[i] < s) i++;
    const a = m[i - 1], b = m[i], t = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
    return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], ang: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI };
  } };
}
```

Sirve igual con las muestras de `muestrear(cerrada(…).segs)`.

## Movimiento e interacción

Elegir el mecanismo por el control que hace falta, no por costumbre:

| Necesidad | Mecanismo |
|---|---|
| Secuencia conocida (énfasis, transición) | CSS `@keyframes` |
| Animación que viaja dentro del archivo SVG | SMIL (`animate`, `animateTransform`, `animateMotion`) o CSS interno |
| Controlar inicio, pausa o cancelación desde JS | Web Animations API |
| El siguiente estado depende del actual (colisiones, física) | `requestAnimationFrame` con estado numérico |

- **Velocidad por segundo, no por fotograma.** 5 unidades por fotograma recorren 150, 300 o 600 por segundo a 30, 60 o 120 Hz. Calcular todo desde el tiempo transcurrido.
- **Capturar el primer *timestamp* como origen.** El reloj del callback ya viene corriendo: si se asume que empieza en 0 y el primer cuadro llega en 8 000 ms, el primer paso acumula todo ese tiempo de golpe (en el ejemplo del libro la escala salta a −0,6).
- **Ciclos por fase**, no por acumulación:

```js
let inicio;
function cuadro(ahora) {
  inicio ??= ahora;
  const fase = ((ahora - inicio) % 5000) / 5000;          // 0 → 1 cada 5 s
  const estiramiento = Math.min(fase, 1 - fase);           // 0 → 0,5 → 0
  // ángulo = fase * 360; escala x = 1 − estiramiento; escala y = 1 + estiramiento
  requestAnimationFrame(cuadro);
}
```

- **Límites reales de un rebote**: descontar radio y medio trazo. Marco de 200 a 800 con trazo de 60 y círculo de radio 20: el centro puede ir de 250 a 750.
- **Predecir y reflejar el exceso**, en vez de revisar la posición anterior y dibujar fuera. Desde 748 con paso 5: previsto 753, sobran 3, queda en 747 con la velocidad invertida.

```js
function rebote(pos, vel, dt, min, max) {      // un eje; resuelve todos los contactos del paso
  let p = pos + vel * dt, v = vel;
  while (p < min || p > max) { p = p > max ? 2 * max - p : 2 * min - p; v = -v; }
  return [p, v];
}
```

- **Física independiente de la pantalla**: paso fijo y el callback visual solo para mostrar. Así 30, 60 y 120 Hz siguen la misma trayectoria, con la misma dirección y los mismos rebotes (comprobado: tras 5 s simulados, las tres frecuencias terminan en el mismo estado).

```js
const PASO = 1 / 120;
let acumulado = 0, previo;
function cuadro(ahora) {
  previo ??= ahora;
  acumulado += Math.min((ahora - previo) / 1000, 0.25);   // tope: una pestaña dormida no dispara miles de pasos
  previo = ahora;
  while (acumulado >= PASO) { actualizar(PASO); acumulado -= PASO; }
  dibujar();
  requestAnimationFrame(cuadro);
}
```

- **Web Animations API**: tres fotogramas sin posición explícita caen en 0, 0,5 y 1; `offset: [0, 0.75, 1]` mueve el hito. El *easing* global va como cadena (`easing: 'ease-in-out'`).
- **Qué sobrevive al guardar el SVG**: los atributos escritos, el SMIL y el CSS interno. Los *listeners* y las animaciones WAAPI viven fuera del marcado y se pierden.
- **Eventos**: `pointermove` cubre ratón, lápiz y toque. Un `button` nativo con `click` ya responde al teclado. `input` sigue el arrastre de un control; `change`, el valor final (buen momento para anunciar el estado con `aria-live`).
- **Movimiento reducido**: con `prefers-reduced-motion: reduce`, saltar al estado final y conservar una señal equivalente (cambio de color, texto de estado).
- **Feedback atribuible**: una reacción breve disparada por la acción se asocia a ella; la misma animación en bucle no. Medir si el usuario vuelve a pulsar.

### Animación que viaja en el archivo

Recorrido con paradas, copia fija para donde no hay animación y movimiento reducido, todo dentro del SVG (comprobado en Chrome y rsvg):

```svg
<style>@media (prefers-reduced-motion: reduce){.movil{display:none!important}.quieta{display:inline!important}}</style>
<g class="quieta" transform="translate(x y) rotate(a)"><set attributeName="display" to="none"/>…</g>
<g class="movil" display="none"><set attributeName="display" to="inline"/>
  <animateMotion dur="15.2s" repeatCount="indefinite" rotate="auto" calcMode="linear"
    keyPoints="0.11;0.14;0.14;…;0.78" keyTimes="0;0.03;0.09;…;1" path="M…"/>…</g>
```

- **Tiempos desde distancias**: `keyPoints` son fracciones del largo del trazado; `keyTimes`, el tiempo acumulado sobre el total, con cada tramo = distancia / velocidad. Repetir un punto con más tiempo es una espera. Contra `recorrido`, el error medido fue ≤ 0,6 u.
- **Mismas coordenadas**: el elemento móvil va dentro del mismo grupo (rotado, recortado) que la línea. Si debe pintarse encima de los rótulos, repetir el grupo más abajo en el documento.
- **Copia fija y copia móvil**: donde SMIL no corre (rsvg, exportar a PNG, imprimir), un elemento con `animateMotion` queda en el origen de su grupo. Con los dos `set`, la animación misma hace el cambio y, si no corre, se ve la copia fija en un paradero.
- **Movimiento reducido**: el CSS interno con `!important` le gana al valor animado por SMIL. Dentro de un `img`, la emulación de Playwright no llega a la imagen; probar con la bandera del navegador `--force-prefers-reduced-motion` (la imagen se detuvo y mostró la copia fija).
- **Sondear sin video**: `svg.pauseAnimations(); svg.setCurrentTime(t)` y leer `getBoundingClientRect()`. Antes de capturar un `img`, esperar a que cargue (dio un falso negativo).
- **Alternativa en CSS**: `offset-path` con `offset-distance` en `@keyframes` también se mueve en línea, como `img` y como documento.
- **Qué anima dónde**: otros skills dicen «en `img` o fondo CSS, solo SMIL». Medido: el CSS interno (`style` dentro del SVG) también anima ahí; lo que no llega es el CSS de la página ni JavaScript. Tampoco cargan recursos externos (un `image href` a otro archivo salió en blanco): incrustar como data URI. Archivo que viaja (img, README): sin `script`, sin atributos `on*`, sin `foreignObject`.
- **Girar o escalar sobre el propio centro con CSS**: `transform-origin: center` solo no basta, porque la caja de referencia es el `viewBox` (un cuadrado en (320, 70) terminó en (280, 270)). Agregar `transform-box: fill-box`. En SMIL, dar el centro: `rotate` de `0 cx cy` a `360 cx cy`.
- **`fill="freeze"`** en las animaciones SMIL de una sola pasada, o el elemento vuelve al inicio (x = 0 en vez de 100).
- **Encadenar y suavizar en SMIL**: `begin="a1.end+0.5s"` arranca medio segundo después de que termina `a1`. `calcMode="spline"` con `keySplines="0.42 0 0.58 1"` da entrada y salida suaves: a un cuarto del tiempo va por 12,9 % y no por 25 %.
- **Dibujar un trazo**: `pathLength="1"` con `stroke-dasharray="1"` y animar `stroke-dashoffset` de 1 a 0. No hay que medir nada y viaja en el archivo. Si hace falta el largo real, `getTotalLength()` en el navegador o `recorrido(m).largo` en Node (1929,1 contra 1929). `stroke-linecap="round"` mejora el remate.
- **Transformar una forma en otra** (atributo `d` con SMIL o propiedad CSS `d`): las dos rutas necesitan los mismos comandos en el mismo orden; si no, no interpola y salta (medido: ancho 125 a medio camino contra 80). Dos siluetas de `cerrada` con el mismo número de nodos son compatibles por construcción.
- **Costo de animar** (de otros skills, sin medir aquí): `transform` y `opacity` son baratos; `d`, `points` y filtros obligan a repintar, así que van en pocos elementos.
- **Rótulos más lejos que el radio del marcador móvil**: a 30 u. de la línea, un marcador de radio 46 tapaba el rótulo al detenerse; a 58 queda libre. Si de ese lado se sale del marco, pasarlo al otro.

### Laboratorio: simular una vez y reproducir

- **Una sola simulación**: correr todo el recorrido con paso fijo a un arreglo de posiciones. La animación muestra el índice `floor(transcurrido / PASO)`; con movimiento reducido se salta al último. Animado e inmediato dan el mismo resultado porque no hay dos integraciones.
- **Llegar exacto al límite**: el último paso es parcial, `dt = PASO · min(1, falta)`, con `falta = (límite − x) / (vx · PASO)`.
- **Oráculo para rebotes entre dos paredes**: desplegar las reflexiones. Con H = distancia entre paredes y `u = recorrido mod 2H`, la posición es `u` si `u ≤ H` y `2H − u` si no.
- **El puntero es un atajo del control accesible**: `pointerdown` convierte con `puntoSvg`, escribe el valor del `range` y dispara `input` y `change`. Un solo estado, dos entradas; `touch-action: none` en el SVG.

## Filtros

Una cadena de filtros es un grafo de imágenes intermedias. La conexión decide el papel de cada una: una lleva el color, otra la silueta, otra sirve de mapa.

- **Entradas**: `in`, `in2` y `result`. Sin `in`, la primera primitiva toma `SourceGraphic` y las siguientes la salida anterior. `SourceAlpha` es solo la cobertura (base de sombras).
- **Un corte recto es la región, no el desenfoque.** Por defecto la región es −10 % / 120 % de la caja de la figura: un objeto de 100 unidades recibe apenas 10 de margen por lado. Ampliar `x`, `y`, `width`, `height` del `filter` y dejar el efecto como está.
- **Fijar unidades y espacio de color** al comparar o portar un filtro. SVG nativo usa `objectBoundingBox` y `linearRGB`; SvJs crea los filtros con `userSpaceOnUse` y `sRGB`. Promediar negro y blanco da 128 en sRGB y 188 en luz lineal: la misma cadena se ve distinta. Declarar `color-interpolation-filters` explícitamente.
- **`feDisplacementMap` indica desde dónde se lee**: cada píxel de salida toma el original desplazado `escala × (canal − 0,5)`. Con escala 80 y canal 0,75 lee 20 unidades a la derecha: una raya en x = 100 aparece en x = 80. El desplazamiento máximo es la mitad de la escala por eje. Esto vale con `color-interpolation-filters="sRGB"`. Con el valor nativo (`linearRGB`), un mapa pintado con colores (`feFlood`, degradado, imagen) se convierte a luz lineal antes de leerse: 0,75 pasa a 0,52 y la raya apenas se mueve (medido en Chrome: x = 98 en lugar de x = 80). Un mapa de `feTurbulence` generado en la misma cadena no cambia (diferencia medida: 0).
- **Canales**: A/A mueve x e y con el mismo valor (todo se va por una diagonal); R/G da un vector por punto. Subir `baseFrequency` afina el detalle; la amplitud máxima la sigue fijando `scale`.
- **Desplazar en un solo eje**: pasar el ruido por `feColorMatrix` dejando el otro canal fijo en 0,5 (`values="1 0 0 0 0  0 0 0 0 0.5  0 0 1 0 0  0 0 0 0 1"` deja R y fija G) y usar R para x, G para y. Con `baseFrequency="0.004 0.085"` (baja en x, alta en y) el borde se deshace en láminas horizontales: reflejo en el agua.
- **Romper en franjas**: una segunda turbulencia igual de anisotrópica convertida en alfa con umbral (`values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  7 0 0 0 -2.9"`) y `feComposite operator="in"`. El primer número es la dureza del corte; el segundo, cuánto se pierde.
- **Máscara afuera, filtro adentro**: para desvanecer algo ya filtrado, poner el `filter` en un `g` interior y la `mask` (degradado de blanco a gris, `userSpaceOnUse`) en el `g` exterior.
- **`feTurbulence`**: `baseFrequency` = tamaño del detalle (admite un valor por eje), `numOctaves` = capas más finas, `seed` = reproducible, `stitchTiles="stitch"` = tesela sin costura. `fractalNoise` suma con signo (nubes); `turbulence` suma valores absolutos (vetas).
- **`feComposite`**: `in` multiplica alfas (0,4 y 0,5 dan 0,20); `atop` conserva el alfa de la segunda entrada (0,50). Si un borde semitransparente se atenúa, comparar `in` con `atop`.
- **`feColorMatrix type="matrix"`** lleva 20 valores (4 filas × 5), no 25; la fila `0 0 0 1 0` deja pasar el alfa. `saturate` 0 desatura; `luminanceToAlpha` convierte brillo en alfa.
- **Las luces leen el alfa como altura.** Un degradado RGB con alfa constante solo da relieve en el contorno; para pendientes interiores, variar el alfa o pasar antes por `luminanceToAlpha`. `surfaceScale` amplifica el relieve; difusa = mate, especular = brillos.
- **Depurar una cadena**: fijar la semilla, nombrar cada `result` y mostrar un paso a la vez (terminar temporalmente la cadena en ese resultado).
- **Filtros y texto son lo que más cambia entre motores**: comparando Chrome con rsvg, las piezas de pura geometría difirieron 0,1–1,4 niveles de 255 en promedio; la que lleva filtros y texto, 7,1. Revisar esas piezas en el motor donde se van a ver.
- **Textura en capas decorativas**: el papel, el grano y la luz van debajo; texto y cotas en una capa superior sin filtro, con contraste comprobado al tamaño final.
- **El grano pesa más sobre fondo oscuro**: motas blancas con alfa medio de 8 % se vieron como estática de televisor y tapaban las formas; con 3 % quedó sutil (`feColorMatrix` con alfa `0.26·R − 0.1`). Si el filtro se nota antes que la forma, bajarlo. Medir la desviación de luminancia en un parche liso antes y después.

Recetas completas (papel, tinta, acuarela, nebulosa, resplandor) están en `arte-generativo-svg`.

## Sistemas: trigonometría, fractales y autómatas

- **Polares**: `x = cx + R·cos θ`, `y = cy + R·sin θ`, en radianes y con y hacia abajo (θ = 60° con R = 100 queda 50 a la derecha y 86,6 abajo). Intercambiar seno y coseno arranca la vuelta desde abajo.
- **Seno y coseno con un mismo reloj** dan dos movimientos relacionados con un cuarto de ciclo de desfase.
- **Paso angular**: con ángulos `2π·k·i / N` solo hay `N / mcd(N, k)` posiciones distintas. Con N = 24 y k = 6, veinticuatro elementos caen en cuatro lugares; con k = 5 visitan los 24. Revisarlo antes de agregar elementos.
- **Costo de un nivel fractal**: antes de subir un nivel, calcular cuántos segmentos salen y cuánto mide cada uno al tamaño final. Koch: `3 × 4ⁿ` segmentos de `L / 3ⁿ`. Con lado de 900 px, del nivel 6 al 7 se pasa de 12 288 a 49 152 segmentos y de 1,23 a 0,41 px: cuatro veces el costo por detalle que no se ve. Un solo `path` reduce nodos pero procesa igual todos los segmentos.
- **Recursión con caso base explícito** (profundidad máxima).
- **Autómatas: doble búfer.** Cada celda lee la generación anterior completa y escribe en otra cuadrícula. Escribir sobre el mismo tablero cuenta nacimientos del mismo paso y cambia el sistema sin dar error.

```js
function generacion(prev, cols, filas) {       // Vida B3/S23; fuera del tablero cuenta como muerto
  const sig = new Uint8Array(prev.length);
  for (let y = 0; y < filas; y++) for (let x = 0; x < cols; x++) {
    let n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if ((dx || dy) && nx >= 0 && nx < cols && ny >= 0 && ny < filas) n += prev[ny * cols + nx];
    }
    sig[y * cols + x] = +(n === 3 || (n === 2 && prev[y * cols + x] === 1));
  }
  return sig;
}
```

- **El conteo total esconde cambios**: tres patrones pueden sumar 12 celdas durante ocho generaciones mientras dos de ellos cambian de forma. Probar con la distribución, no con el total.
- **Misma figura, dos caminos**: el triángulo de Sierpiński sale subdividiendo el espacio o haciendo evolucionar la regla 90 (XOR de los dos vecinos diagonales). Elegir el camino según lo que se quiera animar.
- **Contar antes de acentuar**: en un patrón generado por reglas, darle el acento a un elemento que la regla llena. En la regla 90, la fila 2ⁿ − 1 tiene 2ⁿ celdas vivas (la 31 tiene 32). Dos filas cualesquiera en rojo dieron cuatro motas sueltas; las dos filas centrales llenas dieron una línea.

## Ejemplos de nivel medio (comprobados en Chrome)

Salieron bien al primer render, con una sola corrección (el grano). Sirven de plantilla: el orden de capas es el orden de documento.

**Nocturno atmosférico: luna y reflejo en el lago.** Paleta de azules noche y un solo color cálido.
1. Cielo con degradado `userSpaceOnUse`; 90 estrellas (cantidad exacta, radios Pareto con tope variable, resorteo fuera del halo).
2. Halo radial y luna con resplandor (`feGaussianBlur` + `feMerge`); volumen con un disco claro corrido y recortado por `clipPath` al disco base.
3. Dos cordilleras: polilíneas de ruido; la lejana, más cercana al color del cielo.
4. Agua con degradado y destellos (un solo `path` de trazos cortos, más finos y juntos hacia el horizonte).
5. Reflejo: elipse del color de la luna, con desplazamiento en un solo eje, franjas, y máscara de desvanecido por fuera.
6. Totoras en primer plano: cuadráticas con extremos fijos e inclinación coherente, cortadas por el borde.
7. Grano al final, con alfa medio de 3 %.

**Mapa plano: ruta de combi.** Papel, tres colores apagados y rojo solo para la ruta y la combi.
1. Grupo rotado y recortado por `clipPath`: manzanas con índices enteros, lotes por azar de celda, un `path` por color; parques = las manzanas con más ruido; lotes de color por cantidad exacta.
2. Vía del tren: un trazo fino y encima otro grueso con `stroke-dasharray="3 12"` (durmientes).
3. Ruta por el eje de las calles con `esquinas`, dibujada dos veces: trazo ancho del color del papel y encima el rojo.
4. Fuera del grupo rotado: paraderos (`symbol` + `use`) repartidos con `recorrido` sobre el tramo visible, rótulos con halo del lado de la normal, y la combi orientada con la tangente dentro de un círculo marcador.
5. Tarjeta de título y marco.

**Mapa animado: la combi recorre la ruta.** El mapa anterior más tiempos por distancia con espera en cada paradero, copia fija y copia móvil, y CSS interno para movimiento reducido. Pesa 9 KB y se anima usado como `img`.

**Laboratorio de predicción: ¿a qué altura llega?** Dos `range` con `label` y `output` (ángulo y predicción), botón nativo, SVG con `viewBox` fijo y ancho fluido, clic en el dibujo como atajo de la predicción, rastro punteado, estado en texto y `aria-live` al terminar. Un `section` con `id` y todos los estilos e `id` internos con ese prefijo; 6 KB.

## Si se usa SvJs

Hallazgos sobre el código fuente consultado al hacer el cuaderno. Antes de afirmarlos sobre una versión nueva, abrir `src/gen.js`, `src/noise.js` y `src/sv.js` del repositorio y confirmar.

- `Gen.random(lista)` y los rangos enteros eligen con redondeo: los extremos salen la mitad de veces.
- `Gen.gaussian(media, desv)` omite un factor √2: pedir 150 da una dispersión real de unos 106.
- `Gen.chance(a, b)` trata los argumentos como razón: `Gen.chance(7, 2)` usa 2/9.
- `Gen.map()` extrapola fuera de sus límites; acotar después.
- El ruido vale 0 en coordenadas enteras y guarda en caché cada par consultado.
- `createCurve(puntos, factor)` puede sobrepasar los puntos (factor 0 = rectas).
- `createFilter()` usa `userSpaceOnUse`, margen de 25 % y `sRGB`, distinto del SVG nativo.
- `save()` serializa el marcado: no guarda *listeners* ni animaciones WAAPI.
- Los atributos con guion se escriben con guion bajo (`stroke_width`, `paint_order`, `stroke_dasharray`).

## Diagnóstico rápido

| Síntoma | Causa probable | Prueba de una variable |
|---|---|---|
| Recortado o estirado | `viewBox` o `preserveAspectRatio` | Cambiar solo `meet` / `slice` / `none`. |
| Se sale del lienzo en algunas semillas | Se limitó el ancla, no la geometría | Calcular el alcance máximo con rotación, radio y trazo. |
| Sobra una fila o columna | Bucle que acumula decimales | Iterar con índices enteros. |
| La opción del medio sale el doble | Índice elegido con `Math.round` | Contar frecuencias en 10 000 sorteos. |
| La cantidad de celdas pintadas varía | Probabilidad por celda | Barajar y tomar k. |
| Elementos apilados en un mismo tope | Valores acotados | Tope variable o resorteo. |
| Costura entre dos piezas con gradiente | `objectBoundingBox` | Pasar a `userSpaceOnUse`. |
| Textura con puntos o rayas regulares | Muestreo en vértices enteros o paso grande | Origen fraccionario y paso menor. |
| Todo casi negro o saturado | Ruido sin mapear | Imprimir mínimo y máximo. |
| Dos propiedades se mueven idénticas | Mismo valor de ruido | Desfase de coordenadas. |
| Esquina al cerrar una silueta | `Z` cierra con recta | Última Bézier hasta el primer nodo. |
| Quiebre o bulto en un empalme | Manijas desalineadas o largos dispares | Alinear; luego variar solo el largo. |
| El arco no tiene el radio pedido | Radios menores que la media distancia | Comparar con la mitad de la cuerda. |
| Pico que no está en los datos | Interpolación suavizada | Superponer la polilínea de los puntos. |
| Velocidad distinta según el monitor | Avance por fotograma | Pasar a unidades por segundo. |
| Salto en el primer cuadro | Origen de tiempo en 0 | Usar el primer *timestamp*. |
| El objeto atraviesa el borde un cuadro | Se revisa la posición anterior | Predecir y reflejar el exceso. |
| Sombra o brillo con corte recto | Región del filtro | Ampliar la región sin tocar el efecto. |
| El filtro se ve distinto en otra herramienta | Unidades o espacio de color | Declarar ambos. |
| Todo se desplaza en diagonal | Mapa A/A | Cambiar a R/G. |
| El desplazamiento también mueve en el eje que no quería | El mapa tiene ruido en los dos canales | Fijar un canal en 0,5 con `feColorMatrix`. |
| La imagen parece estática de televisor | Grano con alfa alto sobre fondo oscuro | Bajar el alfa medio a ~3 %. |
| Rótulos girados o corridos sobre un mapa rotado | Texto dentro del grupo rotado | Sacarlo y rotar su posición a mano. |
| Marcas amontonadas en un extremo o fuera del marco | Repartidas sobre el largo total | Repartir sobre el tramo visible. |
| Relieve solo en el contorno | Alfa constante | `luminanceToAlpha` o variar el alfa. |
| Varios elementos en el mismo lugar del anillo | `mcd(N, k) > 1` | Calcular `N / mcd`. |
| El autómata evoluciona raro | Se escribe sobre el tablero que se lee | Oscilador de tres celdas. |
| La animación desaparece al exportar | WAAPI o *listeners* | SMIL o CSS interno. |
| En el PNG o al imprimir, lo animado aparece en una esquina | `animateMotion` sin motor de animación deja el elemento en el origen | Copia fija y copia móvil con `set`. |
| El marcador tapa un rótulo al detenerse | Rótulo más cerca que el radio del marcador | Alejarlo o pasarlo al otro lado. |
| El resultado cambia entre animado e inmediato | La animación integra por su cuenta | Simular una vez y reproducir. |
| El elemento gira lejos de su sitio | `transform-origin` relativo al `viewBox` | `transform-box: fill-box`. |
| La animación termina y vuelve al inicio | Falta `fill="freeze"` | Agregarlo. |
| El morph salta en vez de fluir | Rutas con comandos distintos | Igualar número y tipo de comandos. |
| El ícono sale negro dentro de un `img` | `currentColor` sin de quién heredar | Ponerlo en línea o con `use`. |
| El SVG suelto se ve enorme o reporta 300 × 150 | Solo `viewBox`, sin `width` ni `height` | Dar tamaño por defecto. |
| Un elemento aparece en (0, 0) o pegado arriba | Posición inicializada en 0 que nunca se asignó | Calcularla con la misma función que la línea. |
| El desplazamiento casi no mueve nada | Mapa pintado leído en `linearRGB` | Declarar `sRGB` en el filtro. |
| Silueta cerrada con puntas o lados planos | Factor 1 con pocos nodos | Factor de redondeo según N. |
| Un recorte, filtro o degradado toma el de otra pieza | `id` repetido entre SVG en línea | Prefijo por pieza. |
| Textura de ruido lavada, sin contraste | Mapeo desde [−1, 1] con rango real menor | Medir mínimo y máximo. |

## Casos de prueba

Números del cuaderno para validar funciones propias antes de confiar en ellas (todos verificados ejecutándolos; los de SVG, además, medidos en Chrome leyendo píxeles):

- **Roseta**: 99 trazos → último índice 98, radio mayor 496. Con 48: `rx` de los índices 0, 24 y 47 = 100, 172, 241.
- **Azar**: tres opciones con redondeo ≈ 25/50/25; con piso ≈ 33/33/33. Acumular `700 / 15` da 16 vueltas.
- **Ruido**: coordenadas enteras → 0 exacto.
- **Curvas**: `Q` con manija 200 abajo → la curva baja 100. Curva suavizada sobre (0,0), (1,1), (2,1), (3,0) → máximo 1,125.
- **Arco**: radios 30 entre extremos a 100 de distancia → se dibuja con radio 50.
- **Movimiento**: previsto 753 con borde en 750 → queda en 747 con velocidad invertida. 300 u/s recorre lo mismo a 30, 60 y 120 Hz.
- **Filtros**: mapa constante 0,75 con escala 80 y `sRGB` declarado → una línea en x = 100 aparece en x = 80 (con `linearRGB`, en x = 98). Desenfoque de negro contra blanco: el borde da ~188 en `linearRGB` y ~128 en `sRGB`. Alfas 0,4 y 0,5: `in` → 0,20; `atop` → 0,50.
- **Sistemas**: N = 24, k = 6 → 4 posiciones. Koch nivel 7 con lado 900 → 49 152 segmentos de 0,41 px.
- **Vida**: el bloque no cambia; el oscilador vuelve en 2 pasos; el planeador repite su forma cada 4, una fila abajo y una columna a la derecha. Línea horizontal de tres en 5 × 5: simultáneo → columna de tres; sobre el mismo tablero → cuatro celdas dispersas.
- **Encuadre**: `viewBox` de 200 × 200 en 600 × 300. Con `meet`, el centro de la ventana da (100, 100) y el punto (150, 0) da (0, 0); con `slice`, la esquina superior izquierda da (0, 50).
- **Pintura**: `stroke-dasharray="10 30 60"` → trazos de 10, 60 y 30 con espacios de 30, 10 y 60. Degradado por caja en dos piezas contiguas: salto de ~249 niveles en la unión; con `userSpaceOnUse`, 3.
- **Curva cerrada**: círculo de 5 nodos con factor 1 → radio mínimo 0,949; con `redondeo(5)` → 1,000.
- **Ruido propio**: `noise2` da mínimo y máximo cerca de ±0,55 y ningún cero exacto con origen fraccionario.
- **SVG como imagen**: tanto CSS interno como SMIL se animan dentro de un `img`.

- **Texto**: DejaVu Sans negrita a 27 px, «Salida Cusco» (12 caracteres) → ancho real ≈ 193 px (0,595 por carácter).
- **Resorteo**: 90 estrellas con exclusión de 175 alrededor de la luna → distancia mínima medida 176,7.
- **Animación**: 11 sondas con `setCurrentTime` sobre un recorrido con paradas → error máximo 0,6 u.
- **Laboratorio**: a 15°, 35°, 50° y 70°, simulado menos analítico = 0. A 35° el resultado es 223 u. animado e inmediato. Clic en (570, 124) del dibujo mostrado a escala 0,73 → predicción 200.
- **SMIL y CSS**: spline `0.42 0 0.58 1` en t = 0,25 → 12,9 %. Con `begin="a1.end+0.5s"` y `a1` de 1 s, la segunda animación (1 s) va por la mitad en t = 2,0. `pathLength="1"` con `stroke-dashoffset="0.5"` → se ve la primera mitad del trazo.

## Recetas del cuaderno para Mesa de Estudios

- **Portadas por unidad**: conservar centro y regla de crecimiento de la roseta; gama de tonos por materia; giro distinto por unidad; semilla estable por unidad. Mirar tres portadas juntas al tamaño final para comprobar parentesco y legibilidad.
- **Ficha de geometría**: retícula de 20 unidades, figura y cotas agrupadas en un `g`, etiquetas legibles a 320 px.
- **Motivo de interfaz**: silueta en `symbol`, dos tamaños con `use`, una sola definición que corregir.
- **Papel para fichas**: ruido fino con luz difusa recortado a la silueta del papel; texto y cotas arriba, sin filtro.
- **Cola o silueta de mascota**: pocos nodos, solo en los cambios importantes de dirección; alinear manijas en los empalmes; ajustar largos al final; revisar el bulto al tamaño del celular.
- **Laboratorio de predicción**: pedir al alumno que marque las celdas vivas de la próxima generación antes de animar y luego inspeccione los vecinos de una celda inesperada.
- **Laboratorios interactivos**: control nativo con `label` y `output`, estado visible en texto, anuncio con `aria-live` al soltar el control, `ResizeObserver` para recalcular el `viewBox`, y respeto por `prefers-reduced-motion`.

## Contraste con otros skills públicos de SVG (noviembre de 2026)

Revisados: `svg-animations` de EpicenterHQ, `svg-animations` de supermemoryai, `svg-creation` de dvy1987 e `ink` de simota. Regla para incorporar algo de afuera: medirlo primero en Chrome y anotar el número; lo que no se midió lleva la marca «sin medir aquí».

- **Coinciden con lo nuestro**: `id` con prefijo por pieza, recursos en `defs`, `role="img"` con `title` y `desc`, salida para movimiento reducido, hasta 2 decimales.
- **Incorporado tras medir**: `transform-box`, `fill="freeze"`, encadenado con `begin`, `keySplines`, trazo que se dibuja, compatibilidad para el morph, `currentColor`.
- **Donde lo nuestro difiere**: el CSS interno sí anima dentro de un `img` (ellos dicen solo SMIL); una regla CSS de movimiento reducido no detiene SMIL (por eso la copia fija y la copia móvil); y un archivo suelto con solo `viewBox` no tiene tamaño por defecto útil (ellos recomiendan omitir `width` y `height`).
- **Fuera de alcance**: retículas y sistemas de íconos, sprites y SVGO; quedan como referencia en esos skills.

## Erratas y precisiones del libro detectadas en el cuaderno

Útiles al retomar el estudio o al copiar un ejemplo:

- p. 22: `4e2` es 400, no una potencia (`4 ** 2` = 16).
- p. 40: el ternario de `squareNumber()` trata `0` como argumento faltante.
- p. 41: `var a` dentro de una función no existe fuera de ella.
- p. 115: la explicación de la máscara está invertida (blanco revela).
- p. 129: el código genera 6 400 etiquetas, no 2 500.
- p. 140: `Z` cierra con recta, no siguiendo la manija.
- p. 189: el CSS interno también puede animar un SVG usado como imagen, no solo SMIL.
- p. 200: las posiciones se mapean a 200–800, no a 150–850.
- p. 215: `feColorMatrix` lleva 20 coeficientes, no una matriz de 5 × 5.
- p. 247: la regla de Koch viene abreviada; el tercio central se reemplaza por dos lados de un triángulo equilátero saliente.
- Ejemplo de la cuadrícula 15 × 15: produce 16 × 16 por acumulación de decimales.
- Ejemplo de animación con `prevTime = 0`: salta en el primer cuadro.
