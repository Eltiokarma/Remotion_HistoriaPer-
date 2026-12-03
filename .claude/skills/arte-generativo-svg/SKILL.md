---
name: "arte-generativo-svg"
description: "Usar al crear arte o ilustración vectorial con código (SVG/JavaScript): logos, íconos, mascotas, escenas, miniaturas, storyboards, patrones, fondos y arte generativo. Incluye del encargo a la idea, oficio de curvas Bézier, personajes con esqueleto, auditoría, filtros, composición y verificación visual."
---

# Arte vectorial y generativo con SVG y JavaScript

Objetivo: que cada pieza se vea **intencional y con acabado**, no "puntos al azar en un cuadrado". El azar es el material; la composición y la textura las pones tú.

Los tres saltos de calidad, en orden de impacto:
1. **Mirar el resultado** (renderizar a PNG y criticarlo) antes de entregar.
2. **Composición**: foco, espacio negativo, densidad variable.
3. **Textura con filtros SVG**: grano de papel, bordes irregulares, acuarela. Quita el look "vector plano de computadora".

## Del encargo a la idea (antes de cualquier código)

Una ilustración resuelve un problema de comunicación; las revisiones del skill pulen la ejecución, pero lo que la imagen **afirma** se decide aquí. Marco tomado de *Illustration* de Andrew Hall (según la guía de estudio del usuario) y de pruebas propias.

**Un tema no es una idea.** "El guano" permite juntar aves, islas, barcos y monedas, e identifica el asunto sin decir nada. Hay que escribir una **afirmación de ≤ 25 palabras** con una relación (dependencia, ventaja, transformación, conflicto, duración): "el guano se acabó y la deuda siguió". Si no se puede escribir, todavía no hay ilustración.

**Proceso** (cada etapa entrega algo comprobable):
1. Definir: afirmación, público, formato, **tamaño final** y restricciones.
2. Investigar: referencias que amplían lo que se sabe, no solo lo confirman. En temas históricos, separar hechos documentados de posibilidades visuales; una sucesión de imágenes sugiere causalidad, y eso también tiene que estar respaldado.
3. Generar: **6 conceptos que sean relaciones distintas** (cambiar colores o adornos del mismo concepto no cuenta), bocetos rápidos en silueta, **sin juzgar mientras se generan**.
4. Evaluar, como etapa aparte, con criterios fijados antes: **claridad** (¿se entiende al tamaño final?) y **pertinencia** (¿dice la relación correcta?). Son fallas distintas: algo puede entenderse perfecto y decir otra cosa, y pulir el dibujo no arregla la pertinencia.
5. Seleccionar con razones escritas, en una tabla concepto → claridad → pertinencia → veredicto.
6. Implementar al tamaño y soporte finales.
7. Revisar y sacar una lección concreta para el siguiente trabajo.
No reiniciar por aburrimiento; sí volver atrás ante un fallo verificable, a la **decisión más pequeña capaz de resolverlo** (si una mano se confunde con el torso, separar la mano; si la metáfora dice otro argumento, pulir la mano no sirve).

**La composición afirma.** Distancias, escalas y posiciones dicen cosas: una separación grande entre competidores afirma una ventaja amplia aunque el texto diga que es reñida. Antes de colorear, variar **solo** distancias, escalas, cantidades y recorte, y preguntar qué afirma cada versión (comprobado: un reloj de arena con medio guano arriba contradecía el título "se acabó"; uno desbordado agregaba una afirmación que el título no hacía). El mismo objeto cambia de lectura según el contexto y el campo que lo rodea; el recorte concentra y dramatiza.

**Los objetos no significan solos.** Un objeto se puede leer por **semejanza** (se reconoce), por **convención** (el público tiene que conocer la asociación) o como **indicio** (permite inferir un hecho, como una huella). Reconocer no es interpretar: "veo un barco y dinero" es un inventario; falta decidir si dice comercio, deuda, saqueo o prosperidad. El significado sale de la **relación**: uno contiene, sostiene, bloquea o transforma al otro. Elegir el símbolo por la relación exacta: un cronómetro habla de velocidad y rendimiento; un reloj de arena casi vacío, de algo que se agota y de un límite cercano.

**Ocho decisiones que reparten el significado**: escenario, vestuario, personaje, composición (quién domina), color (importancia o asociación), objetos (¿revelan algo o llenan huecos?), lenguaje corporal (¿confirma o contradice el rostro?) y acción (¿qué cambia y quién responde?). Una tensión entre señales sirve si es deliberada. Las convenciones de vestuario o apariencia orientan la lectura, pero no prueban el carácter de nadie: evitar estereotipos sobre grupos humanos.

**Recursos de idea**: **metáfora** = transferir una propiedad o un contacto, no solo poner un objeto ("economía como máquina" es demasiado amplio hasta decidir si importa el combustible, el desgaste o el control); **alegoría** = sostener las correspondencias a lo largo de la obra; **humor** = alterar una expectativa que el público reconoce; **extrañeza** = conservar objetos y espacio reconocibles y alterar **una** relación (escala, posición, algo imposible).

**El estilo también está en lo que se excluye.** Elegir qué recurso hace el trabajo principal (siluetas, manchas de valor, líneas, ritmo de masas o color) y que los demás aporten algo reconocible. Muchas mejoras razonables por separado (sombra, textura, contorno, degradado) juntas compiten. Prueba: la misma pieza en tres versiones (solo siluetas planas, solo líneas de dos grosores, solo tres valores) para ver qué es imprescindible.

**Del boceto al vector sin perder intención**: al limpiar curvas se puede borrar el carácter (una mandíbula, una inclinación, un ritmo). Antes de eliminar una irregularidad, decidir qué función cumplía; tampoco agregar ruido para simular expresividad. Comparar boceto y vector al mismo tamaño en: silueta, asimetría con intención, superposiciones, huecos, ritmo y tamaño final. Orden de trabajo sugerido: significado y gesto → masas y espacios → superposiciones → valores → color → contornos y detalle.

**Color**: el nombre de un color no dice su claridad (un amarillo oscuro puede ser más oscuro que un azul claro): medir el valor. El contexto cambia cómo se percibe un mismo color. Un acento repetido por todas partes se dispersa; si se repite, que sea para unir dos cosas con intención (ej. el rojo de "LA DEUDA" y el sello de los bonos). La prueba de grises revisa valores, pero no agota el color.

**Imagen y texto, dos velocidades**: en contexto editorial (portadas, miniaturas) la imagen debe atraer, condensar la idea rápido y funcionar junto al título; los matices se descubren después. No es obligatorio en toda obra (hay piezas que piden lectura detenida o una clave). Si hay título, la imagen no lo repite: le suma la otra mitad de la afirmación.

**Tamaño final**: evaluar donde va a vivir la pieza (miniatura de YouTube en la lista lateral ≈ 168 px de ancho; ícono de app ≈ 48 px; publicación impresa reducida). Un detalle que funciona con zoom puede desaparecer. Medir la luminancia de la línea clave contra el fondo: un rojo oscuro (96 de 255) sobre azul noche (36) se perdía en pantallas chicas; uno más claro (137) se lee.

**Diagnóstico rápido** (síntoma → hipótesis → prueba de una variable):
- Se ve limpio pero no dice nada → hay tema, falta afirmación → escribir la relación central en una frase.
- Todo compite → falta jerarquía → reducir a tres masas y reservar un acento.
- El vector perdió vida → la limpieza borró gesto o ritmo → comparar siluetas al mismo tamaño.
- Buena paleta, mala imagen → fallan proporción, vecindad o valor → mismos colores, otras áreas.
- Se entiende otra cosa → un símbolo o relación desvía → preguntar qué detalle produjo esa lectura.
- La metáfora necesita demasiada explicación → falta una relación reconocible → quitar un paso de inferencia.
- Funciona grande y falla chica → detalle y separaciones no sobreviven → revisar al tamaño final.
- Las viñetas parecen estampas sueltas → no hay cambio legible entre momentos → escribir qué cambia en cada transición.
- Atrae pero contradice el texto → la composición afirma otra relación → revisar posiciones, escalas y acciones.

**Lectura externa**: preguntar por separado "¿qué ves?", "¿qué ocurre?" y "¿qué crees que dice?". Si la respuesta difiere de la intención, pedir que señale el detalle que la produjo. Eso vale más que un "me gusta".

**Presentar**: la pieza, la afirmación, la tabla de conceptos evaluados, las variantes de composición con lo que afirma cada una, y la decisión con su razón. Guardar también lo descartado: es la evidencia para aprender.

## Criterio

- **Una idea fuerte > cinco técnicas apiladas.** Si la pieza necesita explicación, sobra algo. Ante la duda, quitar.
- **Reglas simples, resultado complejo**: preferir sistemas de pocas reglas bien elegidas (fractales, autómatas, partículas) a montones de casos especiales.
- **No calcar piezas famosas**: tomar el mecanismo de una referencia y darle un giro propio (otra regla, otra paleta, otro contexto, ej. motivos andinos o paisaje local).
- **Entender lo que se implementa**: poder decir qué parámetro controla qué rasgo visual; si no, no se puede iterar.

## Flujo obligatorio

**Este skill se aplica leyendo, no recordando.** Al empezar cada encargo nuevo (aunque la conversación venga de otros), cargar el skill y dejar a la vista del usuario cada paso cumplido: afirmación, tamaño final, tabla de conceptos, hoja de jerarquía, chequeos de terminación. Comprobado: trabajando "de memoria" se saltaron la afirmación y los conceptos, y el panel principal quedaba bien hecho pero decía otra cosa (una tarjeta de respuesta *al lado* del expediente afirma "llegó una respuesta"; un sello *encima* del contenido afirma "el plazo tapó el reclamo", que era la idea).

1. **Concepto en una frase**: qué domina, qué sensación, qué paleta. Ej: "viento sobre el altiplano: líneas de flujo horizontales, sol rojo como único acento, papel crudo".
2. **Restricciones**: lienzo (viewBox), margen, presupuesto de elementos, 3–5 colores.
3. **RNG con semilla**. Nunca `Math.random()`. Las semillas de `feTurbulence` también salen del rng (`seed + n`).
4. **Capas**: fondo con textura → estructura grande → detalle → acento → marco.
5. **Renderizar y MIRAR** (ver Verificación). Probar 3–4 semillas.
6. **Iterar** con el checklist. Mínimo una corrección.

## Toolkit base

```js
function makeRng(seed) {
  let a = seed >>> 0;
  const rng = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.range = (a, b) => a + (b - a) * rng();
  rng.int = (a, b) => Math.floor(rng.range(a, b + 1));
  rng.pick = arr => arr[Math.floor(rng() * arr.length)];
  rng.chance = p => rng() < p;
  rng.gauss = (m = 0, s = 1) => {
    const u = 1 - rng(), v = rng();
    return m + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  // cola larga: muchos chicos, pocos enormes (edificios, piedras, estrellas)
  rng.pareto = (min = 1, alpha = 1.5) => min / Math.pow(1 - rng(), 1 / alpha);
  rng.shuffle = arr => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  return rng;
}

function makeNoise2D(rng) {          // ruido de gradiente, aprox. -0.7..0.7
  const perm = rng.shuffle([...Array(256).keys()]);
  const p = new Uint16Array(512);
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const G = Array.from({ length: 256 }, () => {
    const a = rng() * Math.PI * 2; return [Math.cos(a), Math.sin(a)];
  });
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const dot = (ix, iy, x, y) => {
    const g = G[p[p[ix & 255] + (iy & 255)]];
    return g[0] * (x - ix) + g[1] * (y - iy);
  };
  return (x, y) => {
    const x0 = Math.floor(x), y0 = Math.floor(y);
    const u = fade(x - x0), v = fade(y - y0);
    return lerp(
      lerp(dot(x0, y0, x, y), dot(x0 + 1, y0, x, y), u),
      lerp(dot(x0, y0 + 1, x, y), dot(x0 + 1, y0 + 1, x, y), u), v);
  };
}

const fbm = (noise, x, y, oct = 4) => {
  let s = 0, amp = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += amp * noise(x * f, y * f); f *= 2; amp *= 0.5; }
  return s;
};
const f2 = n => +n.toFixed(2);
const pathD = pts => 'M' + pts.map(([x, y]) => `${f2(x)} ${f2(y)}`).join('L');
const map = (v, a, b, c, d) => c + (d - c) * ((v - a) / (b - a));
const polar = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
```

**Elegir la distribución a propósito**: uniforme = relleno sin forma (casi nunca); gaussiana = agrupamiento alrededor de un centro; pareto = jerarquía natural de tamaños; ruido = variación coherente en el espacio o el tiempo. Para una secuencia (iteración i), avanzar la entrada del ruido con un paso: 0.01–0.05 suave, > 0.2 nervioso.

## Recetas de filtros (probadas con resvg)

Reglas: dar región amplia (`x="-20%" y="-20%" width="140%" height="140%"`) a filtros que desplazan o difuminan, o se corta el borde. `baseFrequency` es por unidad del viewBox: 0.002–0.01 formas grandes, 0.02–0.05 bordes, 0.3–0.8 grano. `type="fractalNoise"` = nubes suaves; `type="turbulence"` = vetas, mármol, fuego.

```js
const R = 'x="-20%" y="-20%" width="140%" height="140%"';

// Grano de papel: ruido fino iluminado, solo la sombra encima del fondo.
const fPaper = (id, seed, freq = 0.6, k = 0.35) => `
<filter id="${id}" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="${seed}" result="n"/>
  <feDiffuseLighting in="n" surfaceScale="1.2" lighting-color="#fff" result="l">
    <feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting>
  <feColorMatrix in="l" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -${k} 0 0 0 ${k}" result="s"/>
  <feComposite in="s" in2="SourceGraphic" operator="atop"/></filter>`;

// Tinta / borde rasgado: desplaza el contorno. scale 2–4 tinta, 15–30 papel roto.
const fRough = (id, seed, freq = 0.03, scale = 3) => `
<filter id="${id}" ${R}>
  <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${seed}" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>`;

// Acuarela: borde desplazado + suave + anillo más oscuro (pigmento acumulado).
// freq 0.02 / scale 22 = mancha redonda creíble; scale > 35 se vuelve polígono feo.
const fWatercolor = (id, seed, freq = 0.02, scale = 22) => `
<filter id="${id}" ${R}>
  <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${seed}" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feGaussianBlur in="d" stdDeviation="1.5" result="s"/>
  <feMorphology in="s" operator="erode" radius="3" result="i"/>
  <feComposite in="s" in2="i" operator="out" result="rim"/>
  <feColorMatrix in="rim" type="matrix" values="0.7 0 0 0 0  0 0.7 0 0 0  0 0 0.7 0 0  0 0 0 0.6 0" result="rd"/>
  <feMerge><feMergeNode in="s"/><feMergeNode in="rd"/></feMerge></filter>`;

// Nebulosa / mancha orgánica: el ruido adopta la forma de un contorno desenfocado.
const fNebula = (id, seed, freq = 0.004, blur = 18, scale = 300) => `
<filter id="${id}" ${R}>
  <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${seed}" result="n"/>
  <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/>
  <feDisplacementMap in="n" in2="b" scale="${scale}" result="d"/>
  <feComposite in="d" in2="b" operator="in"/></filter>`;

// Resplandor: copia desenfocada debajo.
const fGlow = (id, blur = 6) => `
<filter id="${id}" ${R}>
  <feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="g"/>
  <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

// Unificar color: desatura y tiñe (salva paletas que se fueron de las manos).
const fTint = (id, hex, mode = 'multiply') => `
<filter id="${id}" x="0" y="0" width="100%" height="100%">
  <feColorMatrix type="saturate" values="0" result="g"/>
  <feFlood flood-color="${hex}" result="c"/>
  <feBlend in="c" in2="g" mode="${mode}" result="t"/>
  <feComposite in="t" in2="SourceGraphic" operator="in"/></filter>`;
```

Otras combinaciones útiles:
- **Relieve / roca / metal**: dos turbulencias, una desplaza a la otra, y encima `feSpecularLighting` (brillo) o `feDiffuseLighting` (mate). `surfaceScale` alto = más relieve.
- **Viñeta**: `<mask>` con un círculo de gradiente radial blanco → blanco semitransparente; desvanece los bordes del grupo.
- **Texturas repetibles**: `<pattern>`; con `stitchTiles="stitch"` en la turbulencia para que no se note la costura.
- Aplicar filtros a **grupos**, no a miles de elementos sueltos (rendimiento).

## Técnicas

- **Flow field**: ángulo = `fbm(noise, x*esc, y*esc) * TAU * k`, `esc` 0.0025–0.006. Paso constante (3–5 px), 20–200 pasos. **Rejilla de ocupación** (celdas de ~6 px) para que las líneas no se crucen ni se amontonen. 2–3 grosores; el grueso solo en ciertas zonas.
- **Curvas Bézier**: `Q`/`C` para curvas, `T`/`S` para encadenarlas suaves. Puntos de control con ruido = ondas orgánicas. Arcos `A`: las banderas large-arc y sweep dan 4 variantes del mismo arco.
- **Repetición con cambio incremental**: la misma forma cientos de veces, desplazando un poco posición, rotación o tono en cada iteración, con opacidad baja (0.03–0.15). Da moirés, sedas, "slinkies". El incremento debe ser pequeño y continuo.
- **Deriva de tono**: `hue += paso` por iteración da gradientes analógicos limpios. Saturación y luminosidad fijas.
- **Trigonometría / polares**: pensar en (radio, ángulo) en vez de (x, y) para todo lo radial: rosetones, espirales (`r = a + b·θ`), anillos con radio modulado por ruido (`r + amp·noise(cosθ, sinθ)` para que cierre sin costura), órbitas y ondas (`sin` con fase que avanza). Simetría rotacional: dibujar una porción y rotarla n veces con `<use>`.
- **Empaquetado de círculos**: de radio grande a chico, rejilla espacial para colisiones, padding 1–3 px.
- **Subdivisión recursiva**: cortes en 0.3–0.7 del lado más largo, probabilidad que baja con la profundidad, máx. 5–7 niveles.
- **Fractales** (Koch, Sierpinski, árboles, L-systems): función recursiva con **profundidad tope explícita** (el número de segmentos crece exponencial: Koch ×4 por nivel, Sierpinski ×3); 4–6 niveles suelen bastar a la resolución final. Para que no se vean de libro de texto: romper la autosimilitud perfecta con ruido gaussiano pequeño en ángulos y proporciones, color o grosor por nivel, y cortar ramas al azar.
- **Autómatas celulares** (Game of Life, reglas tipo B3/S23 y variantes): grilla toroidal o con borde fijo; correr N generaciones y renderizar la final, o superponer varias con opacidad creciente para que se vea la historia. Probar reglas alternativas para texturas (cuevas, laberintos).
- **Líneas desplazadas** (paisajes): polilíneas horizontales con y + ruido × envolvente; rellenar cada una con el fondo y pintar de atrás hacia adelante.
- **Grillas con variación**: la grilla da orden; rotación, escala, omisiones (`chance`) y color modulados por ruido dan zonas.
- **Vista aérea / dron** (ciudades, campos, mapas): grilla rotada y deformada con ruido de baja frecuencia (ninguna ciudad real es cuadrícula perfecta) → manzanas → subdivisión recursiva en lotes → altura con pareto, más alta hacia el centro, y algunas torres raras. La altura se lee por dos trucos: **sombra** = envolvente convexa de la base y la base trasladada `h·(dir del sol)` (sol bajo = sombras largas); **fachada** = envolvente de la base y el techo desplazado un poco con la altura (inclinación del dron). Dibujar todas las sombras primero en un grupo con opacidad (no se oscurecen doble), después fachada + techo ordenados de atrás hacia adelante. Escala con detalles diminutos: autos, tanques de azotea, árboles con su sombra. Un elemento único ordena la vista: río, plaza, avenida diagonal.

## Sistemas y simulaciones

Reglas locales simples → comportamiento emergente. Referencia de fondo: *The Nature of Code* (Shiffman, gratis en línea): vectores, fuerzas, partículas, agentes, fractales, autómatas.

- **Partículas con fuerzas**: posición, velocidad, aceleración; cada paso `vel += acc; vel *= fricción (0.9–0.99); pos += vel`. Fuerzas: gravedad, atracción/repulsión a puntos (∝ 1/d², con d mínima para que no explote), campo de ruido.
- **Bandadas (boids)**: separación + alineación + cohesión con radios de vecindad distintos y velocidad máxima. Pesos típicos sep > ali ≈ coh.
- **Crecimiento**: crecimiento diferencial (una curva cerrada cuyos nodos se repelen y se subdividen al estirarse), agregación limitada por difusión (partículas que caminan al azar y se pegan a un núcleo).
- **SVG vs canvas**: SVG es malo para miles de elementos que se mueven. Patrón recomendado: **simular en memoria (o en canvas para previsualizar), y exportar a SVG solo las trayectorias finales** como pocos paths largos. Lo mejor de los dos mundos: simulación rica, salida vectorial liviana.
- Física rígida seria (choques, apilamiento): usar Matter.js y renderizar posiciones a SVG.
- Todo con semilla y paso de tiempo fijo, para que el resultado sea reproducible.

## Escenas figurativas (lugares, personas, objetos)

- **Construir en coordenadas del mundo y proyectar**: definir el espacio en metros y una función de perspectiva (`x = vp.x + X·F/z`, `y = vp.y + Y·F/z`). Tamaño, posición y color salen solos de la profundidad; no posicionar a ojo en píxeles.
- **Ordenar por profundidad (de atrás hacia adelante)** y dibujar TODOS los detalles de un objeto (brillos, accesorios, sombras) dentro de su propia capa. Un detalle dibujado al final en un grupo aparte flota encima de lo que debería taparlo (comprobado: celulares que brillaban a través de otras personas).
- **Perspectiva atmosférica**: aclarar y desaturar con la distancia. Implementarla mezclando cada color en RGB hacia un color de neblina del ambiente: `c + (neblina - c) · t^0.75 · 0.8` (t = profundidad 0..1). Funciona con paletas variadas sin perder la profundidad.
- **Paleta variada sin perder el acento**: colores apagados de valor medio (azul petróleo, vino, oliva, mostaza, camello, morado grisáceo) y QUITAR de la paleta los tonos vecinos al acento (si el acento es rojo, nada de óxido ni naranja), o el acento deja de destacar (comprobado).
- **Volumen barato**: una cuña del mismo color ~20 % más oscura en el lado contrario a la luz, y una sombra elíptica tenue en el piso que se desvanece con la distancia (ancla las figuras al suelo).
- **Enmarcar con primer plano**: 1–2 siluetas grandes cortadas por el borde dan escala e inmersión. Acercarlas hasta que el marco las corte por la cintura (si se les ven las piernas, parecen chupetines). Con un resto colorido, usar un tono muy oscuro de la paleta (azul noche, berenjena), no negro puro: el negro se ve como un hueco.
- **Figuras humanas sin caras** se leen bien si las proporciones son correctas (cabeza ~1/7.5 de la altura, hombros ~2 cabezas, piernas de ~0.12 m de ancho) y hay variación de postura: de frente/de espaldas, brazos colgando o agarrados, cabeza agachada, pelo, gorros, mochilas. Sin esa variación parecen lápidas o bloques.
- **Foco en multitudes**: el acento debe estar relativamente cerca y con un hueco libre delante; si no, la multitud lo tapa en la mitad de las semillas.

## Oficio vectorial: curvas limpias (logos, íconos, mascotas, letras)

Basado en el método sistemático de Von Glitschka (*Vector Basic Training*) y en las reglas de diseño tipográfico, resumido con palabras propias. La idea central: un vector se ve profesional por **dónde** están sus puntos y **cómo** van sus manijas, no por el programa.

**Proceso (de la idea al acabado)**
1. **Boceto primero**: definir la silueta y el gesto antes de tocar coordenadas (en código: describir las formas grandes y sus proporciones en una lista). Un vector perfecto de una idea floja sigue siendo flojo.
2. **Refinar el boceto**: corregir proporción, simetría y ritmo en esa etapa, no después con parches.
3. **Construir** con uno de dos métodos (o mezcla):
   - **Construcción con formas**: unir/restar/intersecar primitivas (círculos, elipses, rectángulos redondeados). Rápido, geométrico, ideal para logos e íconos.
   - **Punto por punto**: trazar la curva colocando cada punto a mano. Para siluetas orgánicas o partes con carácter.
4. **Color plano** equilibrado: ningún color debe dominar ni distraer.
5. **Detalle al final**: luces y sombras como formas (mejor por intersección con la silueta, así coinciden exacto con el borde).
6. **Dirigirse a uno mismo**: revisar como si fuera el cliente: ¿cumple la sensación buscada?

**Reglas de puntos y manijas**
- **Método del reloj**: en cada curva, poner los puntos donde la forma toca sus extremos (12, 3, 6 y 9 en punto: arriba, derecha, abajo, izquierda). En esos puntos las manijas van **perfectamente horizontales o verticales**.
- **Ubicación exacta** del punto en el extremo real, no "más o menos por ahí": un punto corrido produce bultos.
- **Inflexiones**: donde la curva cambia de sentido (la panza de una S) va un punto liso con manijas inclinadas; ahí sí se permite el ángulo.
- **Esquinas** = punto de esquina (manijas independientes o nulas). **Curva continua** = punto liso con manijas colineales; un punto "casi liso" deja un quiebre visible.
- **Puntos necesarios, no mínimos**: los que hacen falta para controlar la forma sin irregularidades. Pocos de más producen ondulaciones; pocos de menos fuerzan y deforman una curva compleja. Un círculo son 4; una mejilla con carácter puede necesitar más.
- **Manijas**: alrededor de 1/3 de la distancia al punto siguiente; nunca cruzadas; si una manija necesita ser enorme, falta un punto.
- **Simetría**: construir media forma y reflejarla; nunca dibujar los dos lados a ojo.
- **No girar primitivas antes de las booleanas**: una elipse girada deja puntos fuera de los extremos. Mejor dibujar esa parte punto por punto (comprobado: orejas giradas = 5 avisos; rehechas con el método del reloj = 0).
- **Esquinas interiores** de uniones (cuello-lomo, brazo-torso): suavizarlas con una pieza de redondeo (cuadrado menos círculo tangente) unida a la forma.

**Herramientas en Node** (paper.js funciona sin navegador: `npm i paper`; `paper.setup(new paper.Size(W, H))`): booleanas con `a.unite(b)`, `a.subtract(b)`, `a.intersect(b)`; limpieza con `path.reduce()`; exportar con `item.pathData`.

```js
// Agrega puntos en los extremos internos de cada curva (lo que hacen los diseñadores de tipografía).
function addExtrema(item, minGap = 0.06) {
  const paths = item.children ? item.children.filter(c => c.segments) : [item];
  for (const path of paths) {
    for (let i = path.curves.length - 1; i >= 0; i--) {
      const crv = path.curves[i]; if (crv.isStraight()) continue;
      const v = crv.getValues(), ts = [];
      for (const ax of [0, 1]) {
        const [p0, p1, p2, p3] = [v[ax], v[ax + 2], v[ax + 4], v[ax + 6]];
        const a = 3 * (-p0 + 3 * p1 - 3 * p2 + p3), b = 6 * (p0 - 2 * p1 + p2), c = 3 * (p1 - p0);
        const r = Math.abs(a) < 1e-9 ? (Math.abs(b) > 1e-9 ? [-c / b] : [])
          : (d => d < 0 ? [] : [(-b + Math.sqrt(d)) / (2 * a), (-b - Math.sqrt(d)) / (2 * a)])(b * b - 4 * a * c);
        for (const t of r) if (t > minGap && t < 1 - minGap) ts.push(t);
      }
      ts.sort((x, y) => y - x);
      let prevT = 1; for (const t of ts) { crv.divideAtTime(t / prevT); prevT = t; }
    }
    for (const seg of path.segments) for (const k of ['handleIn', 'handleOut']) {   // enderezar manijas casi rectas
      const h = seg[k]; if (h.isZero()) continue;
      if (Math.abs(h.x) < h.length * 0.03) seg[k] = new paper.Point(0, h.y);
      else if (Math.abs(h.y) < h.length * 0.03) seg[k] = new paper.Point(h.x, 0);
    }
  }
  return item;
}
```

**Auditoría obligatoria para piezas de curvas limpias**: además del render, generar una vista de **esqueleto** (contorno fino + puntos: cuadrado = esquina, círculo = liso; manijas como líneas con un circulito) y una revisión automática que marque:
- curva con un extremo x/y en su interior (falta punto en el extremo);
- punto liso con manija a 2–15° de horizontal/vertical ("casi recta": alinear) — no marcar inflexiones con ángulos claros;
- punto casi liso (quiebre de 0.5–12° entre manijas);
- manija más larga que ~0.75 de la cuerda o manijas que se cruzan;
- segmentos diminutos (< 1.5 px) que dejan las booleanas.
Objetivo: **0 avisos** con los puntos necesarios para la forma. Mostrar al usuario la pieza junto a su esqueleto cuando el encargo sea un logo, ícono o mascota. **0 avisos solo garantiza una ejecución limpia, no un buen diseño**: después viene la revisión de diseño.

## Diseño de formas: más allá de la técnica

"Sin quiebres" y "bien diseñada" son evaluaciones distintas. Una pieza técnicamente perfecta puede ser monótona, rígida o confusa.

**Antes de construir**
- **Un solo contorno decidido**: el boceto con líneas sueltas esconde problemas; al vectorizar hay que elegir una sola línea. Describir cada forma con medidas concretas antes de codificar. Si la silueta en un solo color (sin ojos, sin sombras) no funciona, el problema está en las formas, no en el acabado.
- **Reconocible no es lo mismo que interesante**: decidir qué domina y qué acompaña, jugando con las relaciones grande/pequeño, ancho/estrecho, recto/curvo, largo/corto, quieto/inclinado. Si todo pesa parecido (curvas del mismo tamaño, puntas iguales, espaciados iguales), sale monótono aunque esté bien ejecutado.
- **Restricciones de estilo fijadas al inicio** y repetidas con intención: nivel de complejidad (ej. 3 masas y pocos detalles), tipo de esquinas (redondeadas con 2–3 acentos puntiagudos), contorno (ninguno o con jerarquía de grosores), volumen (plano + una familia de sombras), y dónde se concentra el detalle (cerca del foco). Piezas bonitas en estilos distintos dan un conjunto incoherente.

**Curvas con carácter**: para cada curva importante revisar dónde empieza a girar, dónde se concentra el giro y cómo llega a la parte siguiente. Fallas típicas: se hincha muy pronto, queda plana en el centro, concentra el giro en un extremo, tiene un bulto antes de terminar o es demasiado circular. Las manijas alineadas dan dirección continua, pero la suavidad del giro depende de su **largo** y de los puntos vecinos. Para decidir, generar 3 copias de la curva con los mismos puntos cambiando solo el largo de las manijas, y compararlas sin el esqueleto.

**Los huecos también son formas**: revisar el fondo como pieza recortada (entre patas, entre brazo y torso, alrededor del cuello, entre letras). Evitar cuñas estrechas que parecen accidentes, separaciones que desaparecen al reducir y contactos ambiguos (¿se tocan o se superponen?): separar claro o superponer con intención. Los huecos no tienen que medir igual, pero sí parecer elegidos.

**Sombras que explican**: antes de cada sombra, decidir qué representa: una superficie que gira lejos de la luz, una sombra proyectada, una zona de contacto u oclusión, o una mancha del material. Pensar el objeto en volúmenes simples (cráneo = esfera, hocico = bloque, cuello = cilindro) para saber qué caras miran a la luz. Empezar con una luz, un color base y un tono de sombra; los brillos después.

**Revisiones de diseño automatizadas** (además de la auditoría técnica):
- **Peine de curvatura**: en cada curva, líneas normales de largo proporcional a la curvatura (`crv.getCurvatureAtTime(t)`, `crv.getNormalAtTime(t)` en paper.js; muestrear con `t = i/N`, nunca sumando decimales, o paper.js revienta en t > 1). Escala tal que el peine más largo sea ~10–15 % del tamaño de la forma y recortar los picos. Muestra saltos de curvatura en las uniones (recta → arco = giro brusco) y formas de curvatura constante (un abanico parejo = arco de círculo = look mecánico).
- **Hoja de jerarquía**, cuatro vistas lado a lado: normal, **miniatura** (reducir a ~64 px y ampliar sin suavizar: ¿qué se reconoce y qué llama primero?), **escala de grises** (¿qué zonas claras/oscuras dominan? el foco debería tener el mayor contraste) y **sin detalles** (¿las masas funcionan solas?). Si quitar detalles mejora la pieza, esos detalles competían con lo importante.
- **Variantes de una sola relación**: parametrizar la pieza y generar 6 versiones cambiando solo una proporción (cuello, orejas, hocico…), en silueta negra, sin ojos ni color, en grilla.

**Lecciones comprobadas en pruebas** (llama, zorro, letra S):
- La hoja de jerarquía detecta el foco equivocado de inmediato: en grises, lo más oscuro/claro debe estar en el foco (ojos, cara). Los interiores de oreja oscuros, las franjas de luz en el cuerpo y las sombras de panza suelen robarle el foco a los ojos.
- Las variantes de una sola relación resuelven la proporción mejor que el ojo: casi siempre hay dos extremos que se leen como otro animal y un rango medio con carácter.
- Una luz o sombra con forma de elipse genérica es decoración aunque esté recortada por la silueta: su borde interno también tiene que seguir la forma.
- **Bordes de color contra el fondo**: una zona clara pegada al borde de la silueta sobre un fondo claro borra el contorno (el hocico blanco desaparece sobre crema). O la zona clara queda adentro con una franja de color **deliberada** (no un filo de 1–3 px, que se ve como accidente), o el fondo tiene que contrastar.
- El método del reloj tiene más puntos que la versión "a ojo" (7 contra 3 en una S), pero cada uno es controlable; la versión a ojo esconde manijas enormes y extremos sin punto.
- Avisos de la auditoría en uniones de booleanas casi tangentes (quiebres de pocos grados donde dos formas se cortan) suelen ser filos o cuñas reales: mirarlos en el render antes de descartarlos.

**Corregir con hipótesis, no a tientas**: formular algo verificable ("la expresión pierde fuerza porque los ojos son chicos respecto al hocico"), conservar la versión original, cambiar solo esa relación, comparar ambas al mismo tamaño y decidir con una razón. Nunca cambiar ojos, color, contorno y proporciones a la vez: después no se sabe qué mejoró la pieza. Si hay dos hipótesis, encadenarlas (A → B1 → B2), cada una comparada con la anterior. Reportar al usuario la hipótesis, el resultado y si se rompió esta regla.

**Límites honestos**: las revisiones detectan problemas (técnicos, de jerarquía, de proporción, de huecos), pero no generan una buena idea. Si el concepto o el estilo son flojos, decirlo y proponer alternativas antes de pulir.

### Qué tan confiable es cada revisión (prueba extrema con hipótesis registradas antes)

| Revisión | Veredicto | Uso correcto |
|---|---|---|
| Auditoría de puntos | Confiable también en formas orgánicas: pocos avisos y los que dio eran bultos reales | Siempre |
| Peine / métricas de curvatura | Detecta defectos (picos, bultos, giros amontonados: pico/media > ~4) pero **no elige entre dos curvas correctas**: prefirió una forma de caja sobre la que se veía mejor | Filtro de defectos; la elección de carácter es de ojo, comparando variantes |
| Detector de huecos | Encontró los huecos feos registrados (cuña brazo-barbilla, muesca brazo-pecho, contacto pata-hocico) y un filo entre orejas | Radio ≈ 1.2–1.5 % del tamaño de la figura; con radios mayores marca huecos sanos (la V entre orejas) |
| Sombra por volúmenes vs franja | La diferencia de volumen es evidente | Sí, pero las sombras de oclusión también deben salir de una forma, no ser una elipse suelta |
| Miniatura + grises | Detectó que el acento (la hoja) desaparecía | Medir además la luminancia del acento contra su vecino: diferencia < ~40 (de 255) = el acento no se lee en grises |
| Nada de lo anterior | **No evalúa anatomía, gesto ni especie**: un brazo rígido como manguera y una vizcacha que se lee como conejo pasaron todas las pruebas | Revisarlo explícitamente: ¿se lee la especie/objeto correcto? ¿el gesto tiene peso y dirección? Comparar contra rasgos distintivos reales (para una vizcacha: cola enroscada larga, orejas medianas, bigotes, pelaje de dos tonos) |

### Especie, gesto y construcción orgánica (experimentos con la vizcacha)

- **Rasgos distintivos antes de dibujar**: buscar referencias reales y anotar qué separa al sujeto de lo que más se le parece (vizcacha vs conejo: cola larga y peluda con punta negra, postura encorvada sobre roca, patitas delanteras sosteniendo comida, bigotes largos). Si el sujeto se confunde con otro en la vida real, esos rasgos son obligatorios y deben leerse en silueta. Dibujar "de memoria" produce el estereotipo del animal más famoso.
- **Línea de acción**: construir el cuerpo sobre una curva guía (columna) y colgar las masas de ella; la cabeza continúa la dirección final de la guía. Cambiar solo la curvatura de la guía cambia el gesto completo (encorvado/concentrado vs erguido/alerta).
- **Cuerpos orgánicos desde una guía**: NO desplazar el contorno a ambos lados de la guía ("tubo") si el grosor supera el radio de curvatura de la guía: el contorno se cruza consigo mismo (comprobado: formas de capa, 14 avisos). Usar una **cadena de cápsulas** (ver abajo) o de círculos a lo largo de la guía con radio según un perfil, unirlos y suavizar con `simplify` (no puede cruzarse). En tramos rectos, la cadena de círculos deja borde de serrucho: ahí van cápsulas.
- **Apoyo**: comprobar que lo que se sienta o pisa toca su superficie (ni hundido ni flotando): calcular el punto más bajo de la figura contra el borde del soporte.
- **Zonas claras internas** (vientre, pecho, cara): con forma y tamaño acotados que sigan la anatomía; un óvalo grande claro dentro de una silueta se lee como un agujero.
- **Las revisiones automáticas no dicen "se ve mal"**: un cuerpo hundido en la roca, un vientre-agujero y orejas con borde de recorte pasaron sin avisos de diseño. Tras cada render, describir en una frase qué se ve (no qué se quiso dibujar) y compararlo con el concepto.
- **Reconocimiento y gesto solo se validan con alguien externo**: quien dibuja sabe qué quiso hacer y no puede juzgarlo. Preparar hojas a ciegas (figuras numeradas, sin títulos ni pistas), pedirle al usuario que se las muestre a alguien sin contexto y preguntar "¿qué animal es?" / "¿cuál transmite X?". Registrar las hipótesis antes de ver las respuestas.

### Personajes y animales: esqueleto → masas → capas (método comprobado)

Los personajes con cuerpo se arman así, nunca uniendo masas sueltas a ojo:
1. **Esqueleto con articulaciones** calculado por cinemática directa: cada articulación = la anterior + largo del hueso en un ángulo (`polar(origen, largo, ángulo)`). Articulaciones mínimas de un cuadrúpedo sentado: cadera, hombro, cuello, cráneo, rodilla, talón, punta del pie, hombro-articulación, codo, muñeca, mano.
2. **Proporciones en unidades de cabeza (H)**, anotadas al inicio desde referencias reales (ej. roedor saltador: torso ≈ 2.6H, muslo 1.3H, canilla 1.0H, pie trasero largo 1.5H, brazo y antebrazo 0.7H cada uno, mano 0.3H, oreja ≈ 1H, cola ≈ 2.4H). Las proporciones dejan de ser una sensación y pasan a ser un dato revisable.
3. **Huesos = cápsulas cónicas** (envolvente convexa de dos círculos, radio inicial → final). No usar cadenas de círculos en tramos rectos (dejan borde de serrucho, comprobado: 24 avisos → 2) ni "tubos" desplazados en guías muy curvas (se cruzan). Para formas curvas, encadenar cápsulas.
4. **Capas para que se lean las articulaciones**: miembros del lado lejano (más oscuros) → cola → tronco (cuerpo + cuello + cabeza + orejas en una sola masa) → zonas claras del tronco → muslo, pierna y brazo cercanos ENCIMA, cada uno con su propia sombra. **Las articulaciones se leen por superposición y por el borde de cada pieza, no por la silueta**: si todo se une en una forma, rodillas y codos desaparecen.
5. **Pose = parámetros**: con el esqueleto armado, cambiar un ángulo (inclinación del torso) debe producir otra pose creíble sin redibujar. Si no, el esqueleto está mal.
6. **Pelo o textura de borde**: trazos suaves a lo largo del borde exterior (con la normal hacia afuera), no triángulos (parecen púas). Volumen de pelo = una segunda forma más ancha corrida hacia afuera.
7. **Ciclo de corrección**: tras cada render, escribir "lo que se ve" en una lista numerada de problemas y corregir esos, uno por hipótesis cuando afecten jerarquía o gesto. En la prueba hicieron falta ~7 rondas: cuerpo hundido → masas fundidas → serrucho → púas → pecho partido → comida que parecía barba → acento que robaba el foco.

### Combinar lo generativo con lo figurativo

Lo generativo (ruido, campos de flujo, filtros) mejora el **acabado**, no la **estructura**: anatomía, proporción y gesto salen del esqueleto; el ruido no los arregla.
- **Pelaje / textura que sigue la forma**: trazos cortos cuya dirección sale del hueso más cercano (ángulo del hueso + ruido suave de ±25–50°), recortados con `clipPath` a la silueta, en dos tonos (uno más oscuro y otro más claro que el base, opacidad 0.5–0.6).
- **"Detalle cerca del foco" significa rasgos, no textura**: en la cara mandan ojo, hocico y bigotes; textura ahí se lee como rayones y compite (comprobado). Cara limpia; textura en masas secundarias (lomo, anca, cola), con densidad que crece lejos del foco.
- **Coherencia**: si una parte lleva textura, las partes del mismo material también (cuerpo y cola con el mismo tipo de trazo), o ninguna.
- **Un efecto por prueba**: grano de papel agregado junto con el pelaje lavó el contraste de toda la pieza y no se supo qué causó qué. Probar cada efecto global por separado y revisar en grises que no aplane los valores.
- La textura es invisible en miniatura: no puede cargar la lectura; si la pieza solo funciona con textura, el problema es de formas.

**Detector de huecos estrechos** (Python, sobre un PNG de la silueta negra en fondo blanco):

```python
import numpy as np; from PIL import Image; from scipy import ndimage as nd
def huecos(png, r):              # r ≈ 1.2–1.5 % del ancho de la figura, en px
    sil = np.array(Image.open(png).convert('L')) < 128
    yy, xx = np.mgrid[-r:r+1, -r:r+1]; disk = xx**2 + yy**2 <= r*r
    gaps = nd.binary_closing(sil, structure=disk) & ~sil   # lo que el cierre rellena = cuñas y ranuras
    lab, n = nd.label(gaps); sizes = nd.sum(gaps, lab, range(1, n + 1))
    return np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 12])   # máscara para pintar en rojo
```

Cada hueco marcado se decide: separar claro, unir con intención o aceptarlo como elegido.

## Secuencias y storyboards (comprobado con "El expediente de Novoa")

- **Diagnosticar contra una referencia mejor, separando decisiones de acabado**: tabla por panel "lo que hace A / lo que hace B / tipo de diferencia" (relación, escala, gesto, jerarquía, luz, cambio entre paneles). La mayor parte del salto de calidad suele estar en decisiones copiables en vector. El acabado pintado de un generador de imágenes no se iguala solo con vector (con fuentes reales y malla de degradado se cierra la mitad de la distancia); si el encargo lo exige, usar el **híbrido** de abajo.
- **Un cambio legible por panel**, en orden: presentar → mostrar el contenido → llega la respuesta → consecuencia. Nada de la viñeta siguiente puede aparecer antes. Si dos paneles muestran el mismo objeto, mantener encuadre y posición para que el cambio se vea (el mismo expediente abierto, y en el siguiente el sello encima). El panel final no puede ser "el anterior sin un elemento": cambiar escala, luz y vacío para que se sienta la consecuencia.
- **El gesto lleva el significado**: la mano que descansa sobre el objeto = control o mediación; que lo sostiene = presentar; que lo aprieta = detener; ausente = abandono. Evitar gestos ambiguos (puño, mano en "alto"). **Contacto antes que señalar**: tocar establece relación; apuntar desde lejos solo indica.
- **Una fuente de luz para toda la secuencia** (rayo de ventana con gradiente a transparente y `mix-blend-mode: screen`), papel o protagonista claro sobre fondos oscuros, viñeta suave.
- **Esconder lo que no se domina con una decisión de puesta en escena**: si el rostro es débil, contraluz de perfil con borde de luz y que la historia la cuente la mano.
- **Revisar cada panel al tamaño de video en celular (~360 px) y en grises**: el elemento que carga la afirmación (sello, título, gesto) tiene que ser lo más contrastado del cuadro.

### Vector propio con acabado pintado (comprobado: panel 1 de Novoa, 6 rondas)

Antes de pasar al híbrido, intentar el vector completo: rindió una ilustración editorial sólida y editable, legible a 360 px. No llega al realismo pintado del generador (rostro estilizado, tela simplificada), pero sí lo supera en control.

- **Escena completa, no silueta**: rostro, manos, ropa, objetos y ambiente, cada forma con su modelado (base → sombra central → sombra proyectada → luz reflejada → brillo → luz de borde). El modelado se hace con formas desenfocadas (`feGaussianBlur` de 1.5 a 30) recortadas con `clipPath` a la forma que sombrean. Organizar el SVG en grupos con nombre (habitación, figura, cabeza, mano…).
- **Cabeza de tres cuartos (Loomis)**: el contorno lejano tiene que mostrar arco ciliar → cuenca → pómulo → hundimiento bajo el pómulo → mandíbula; la punta de la nariz rompe ese contorno; el ojo lejano va comprimido y el puente de la nariz le tapa el lagrimal; el plano lateral cercano va en sombra con su línea de terminador; la luz de borde se dibuja **dentro** del contorno (fuera parece humo). La patilla del lado lejano no se ve. Fallas comprobadas: óvalo de frente con rasgos corridos (no se lee el giro), fosa nasal suelta que parece bigote, mechones claros en manchas que parecen peluca.
- **Mano apoyada**: largo total ≈ 0.75 de la altura de la cabeza; dedos con el esqueleto en falanges y capas (índice atrás, meñique adelante), con borde fino para separarlos y uñas pequeñas. Verificar que la mano quede dentro del objeto que toca (dos veces quedó colgando del borde). Dedos que se doblan sobre el borde del objeto = control.
- **Tela de lana mate**: nada de franjas claras finas con poco desenfoque (se lee como cuero o plástico); cambios de valor amplios con desenfoque de 6 a 10. Los pliegues de manga son formas con lado claro y lado oscuro; una mancha oscura sola parece suciedad.
- **Brazo**: recortar la cápsula del brazo con la línea del hombro (`intersect`), o sobresale como joroba.
- **VectorCraft como taller de pintura**: el SVG entra fiel (los desenfoques quedan como efectos vivos y los grupos como capas). Después:
  1. `object.mesh.create` (rows/cols 6, `flat`) sobre la forma base del rostro.
  2. Leer los puntos con `document.node`.
  3. Calcular el color de cada punto: normal de un elipsoide de la cabeza, Lambert con la luz de la escena, rebote cálido desde abajo.
  4. Aplicarlos con `object.mesh.setPointColor` en un `command_batch` atómico.
  5. Bajar la opacidad de las capas de sombreado difuso que modelaban lo mismo, para no duplicar.
  Comprobado lado a lado: la frente gira y el plano lateral se oscurece en continuo. El mentón salió sucio (la fila inferior quedó muy oscura): darle luz a lo que mira hacia la fuente aunque esté abajo.
- `artistic.underpainting` (canvas, relieve 3, luz `topRight`) aplicado **solo a las capas del fondo** le da textura de lienzo sin ensuciar la figura. Rotulación con `add_text` en una fuente del sistema (Garamond) y formas con `draw_shape`/`draw_path` (con `stylize.dropShadow` para la etiqueta). Guardar `.vectorcraft` editable y exportar el SVG con `outlineText: true`.
- **Para leer los cambios de VectorCraft** desde la nube: exportar a PNG en la carpeta conectada y traerlo con `device_stage_files`.

### Híbrido: base pintada + capa vectorial (comprobado con el panel 1 de Novoa)

Reparto: **el generador pinta la escena** (luz, materia, rostro, manos) y **el vector pone todo lo que debe ser exacto**: texto, nombres, rótulos, identidad de los objetos, el acento de color, líneas guía. El generador escribe mal, inventa rótulos y no garantiza a quién retrata; el vector es nítido, editable y verificable.

1. **Afirmación y bocetos primero**, igual que siempre: el generador ejecuta una puesta en escena ya decidida, no la decide.
2. **Prompt de la base**: "sin texto", la acción que carga la afirmación ("la mano descansa sobre un expediente atado con cinta roja"), una fuente de luz con su dirección, la paleta y **un espacio vacío reservado** donde irá el título ("pared lisa arriba a la izquierda"). Pedir 16:9 al tamaño final.
3. **Costo**: estimar antes (ElevenLabs gpt-image ≈ 190 créditos por imagen; 4 variaciones ≈ 760). Nunca repetir una llamada para reintentar; elegir entre las variaciones que ya se generaron.
4. **Elegir la variación** que mejor cumple la acción, la luz y el espacio libre, no la más bonita.
5. **Medir la luminancia de la zona del texto** antes de rotular (media y desviación). Zona uniforme y oscura (ej. pared con media 21 y desvío 4) = texto claro directo, sin cajas. Zona ruidosa = degradado debajo del texto (ej. pie de viñeta sobre un degradado a negro de 0.8).
6. **El vector le da identidad al objeto pintado**: un expediente anónimo vuelve el panel un retrato genérico. Una etiqueta vectorial atada a la cinta ("Expediente Novoa") devolvió la afirmación. El rojo de la cinta, repetido una sola vez en el filete del título y el hilo de la etiqueta, une las dos cosas.
7. **Componer en SVG**: `<image href="data:image/png;base64,…">` debajo y la rotulación encima, con sombra suave en el texto (`feDropShadow` dy 2, desenfoque 3, opacidad 0.7) para despegarlo de la pintura sin cajas.
8. **Chequeos**: a 360 px, en grises, que el texto quepa (medido con métricas reales) y que el orden de lectura sea foco → gesto → rótulo.

Resultado: el acabado iguala al de la referencia generada, y el texto queda mejor (nítido, en una fuente elegida, sin errores). Límites: el rostro es un genérico de época, no un retrato verificado del personaje; si es histórico, presentarlo como reconstrucción ilustrativa. Coherencia entre paneles: la misma figura no se garantiza de una generación a otra; usar la imagen anterior como referencia (edición) o esconder el rostro en los paneles siguientes (mano, objeto). **Descarga**: los archivos de `elevenlabsusercontent.com` no se pueden bajar desde la nube ni desde la VM de la laptop (proxy 403); solo llega la vista previa de 512 px, que reescalada se ve blanda. Para la versión final, el usuario baja la resolución completa desde el flujo, o se abre en el navegador.

**Tamaño del texto para video en celular (360 px de ancho)**: el texto clave necesita ≥ 40 px en un lienzo de 1600 (≈ 9 px al tamaño final). Comprobado: con rótulos de 19–22 px eran ilegibles y el pie de 31 px apenas se leía; con 30–44 px se lee todo.

**Manos (vista de dorso, apoyadas)**: unidad = ancho de muñeca w. Palma ≈ 1.1w de largo; dedos juntos y casi paralelos (abanico ≤ 5°), en tres falanges de 0.48w·k, 0.32w·k y 0.26w·k (k: índice 0.92, medio 1.06, anular 1.0, meñique 0.8); mano total ≈ 2.3w. Separar dedos con líneas finas en vez de huecos; pliegues y uñas sutiles (si se ven como bolitas, sobran). Comprobado: con dedos en abanico y mano chica respecto al puño, se lee como garra.

**Chequeos de terminación** (fallaron en la prueba y las revisiones de diseño no los ven):
- **Texto que cabe**: calcular el tamaño de fuente según el ancho disponible. Mejor medir con las métricas reales de la fuente (fontTools: sumar `hmtx` de cada glifo / unitsPerEm × tamaño) que estimar. Estimación de respaldo, DejaVu Serif Bold: minúsculas ≈ 0.62 × tamaño por carácter, **mayúsculas ≈ 0.8**; en EB Garamond semibold, ≈ 0.47. Nunca dejar que un título pase el borde de su tarjeta, carpeta o sello.
- **Orden de capas físico**: lo que está debajo se dibuja antes; una tarjeta no puede quedar encima de un brazo que la cruza, ni un objeto tapar el pie de foto.
- **paper.js descarta el signo de `length`** en `new Point({ length, angle })`: para "hacia atrás" calcular con `cos/sin` a mano. Si una manga aparece encima de la mano, revisar esto primero.

## Composición

- **Foco fuera del centro** (tercios) y **espacio negativo alrededor del foco**: reservar en la rejilla de ocupación un halo alrededor del elemento principal. Sin halo, el foco queda tapado y la pieza pierde lectura (comprobado).
- **Densidad variable**: zonas densas y zonas que respiran, moduladas por ruido de baja frecuencia o por distancia al foco.
- **Excepciones**: 5–10 % de elementos que rompen la regla (tamaño, color, dirección).
- **Marco**: margen 6–10 %; `clipPath` para cortar limpio; recuadro con `fRough` da look de pieza impresa. Alternativa: dibujar en un recuadro interior y dejar el exterior como paspartú.
- **Paleta**: 3–5 colores, ~60/30/10, un solo acento saturado. Fondo papel (`#efe8dc`, `#f2ede4`) o casi negro (`#181818`), nunca blanco o negro puros.
- **Grosor** proporcional al lienzo, 2–3 grosores, `stroke-linecap="round"`.
- Opacidades bajas apiladas dan profundidad; demasiadas capas = barro gris.

## Animación

- **CSS `@keyframes`** dentro de `<style>`: transformaciones simples en bucle (`transform-origin` explícito).
- **SMIL** (`<animate>`, `<animateTransform>`): autocontenido en el SVG, sin JS.
- **Web Animations API** (`el.animate(...)`): control (pausa, velocidad) desde JS.
- **`requestAnimationFrame`**: física, colisiones, ruido que evoluciona en el tiempo.
- **Para video**: no animar en vivo; generar cuadros SVG → PNG con resvg → ffmpeg, con semilla y paso fijo.

## Técnico

- Siempre `viewBox` + `width/height`. Lienzos: 1000×1000, 1080×1920 (vertical), 1920×1080.
- Coordenadas a 2 decimales; un solo `<path>` con muchos `M` por estilo.
- Presupuesto: < ~5 000 elementos, < ~2 MB.
- Autocontenido: sin fuentes ni imágenes externas (las imágenes van incrustadas como data URI).
- **Fuentes de verdad, no DejaVu**: el contenedor solo trae DejaVu, y es lo que más delata "hecho por computadora". `npm pack @fontsource/eb-garamond` (o cormorant-garamond, etc.) → convertir los `.woff` latin a `.ttf` con fontTools (`TTFont(f); t.flavor=None; t.save(...)`) → pasarlos a resvg con `font: { fontFiles, loadSystemFonts: false, defaultFontFamily }`. Verificar que estén `Ó`, `ñ` y `·` en el cmap. Para entregar el SVG portable, convertir el texto a contornos o incrustar la fuente.
- **VectorCraft (MCP, en la laptop del usuario)**: `text.replaceFont` cambia DejaVu por fuentes del sistema (Georgia mejora mucho); `object.mesh.create` da volumen pintado, pero su modo `center` pone el brillo en el centro e ignora la dirección de la luz: usarlo solo en piezas chicas (una mano) y revisar que no contradiga la escena. Al importar el SVG se pierden algunos filtros (el grano de papel).
- **Filtros sobre elementos que salen del lienzo** (fondos, ríos, trazos largos): resvg puede caerse con `feDisplacementMap` si la región del filtro excede el lienzo (comprobado). Fijar la región al lienzo: `filterUnits="userSpaceOnUse" x="0" y="0" width="W" height="H"`.
- **No reusar nombres de propiedades** para cosas distintas al armar objetos (ej. `roof` como color y como lista de puntos): el spread `{...obj, roof}` pisa el color y el SVG pinta negro sin error (comprobado). Nombres explícitos: `col`, `roofPts`.
- **Filtro con `filterUnits="userSpaceOnUse"` dentro de un grupo transformado**: la región se mide en el espacio ya trasladado y recorta el contenido (comprobado: un sello cortado por la mitad). Poner el filtro en un `<g>` exterior sin transformación y la transformación en un `<g>` interior.
- **Texturas de tinta (sellos, impresión gastada)**: la máscara de ruido solo debe quitar motas; si se ve tenue al tamaño final o desaparece en grises, el sello deja de ser el foco.
- **Colores calculados**: redondear siempre y usar la sintaxis con comas, `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`. Con decimales largos o la sintaxis con espacios, resvg (y algunos visores) no lo entiende y pinta NEGRO sin avisar (comprobado).

## Entrega

- **Interactiva**: un HTML autocontenido, semilla en la URL (`?seed=123`), botón nueva semilla, botón descargar SVG (`XMLSerializer`), semilla visible.
- **Archivo**: SVG + PNG de vista previa, semilla en el nombre.

## Verificación (no saltar)

1. Generar el SVG como string en Node.
2. Rasterizar: `npm i @resvg/resvg-js` y `new Resvg(svg, { fitTo: { mode: 'width', value: 800 } }).render().asPng()` (soporta turbulencia, desplazamiento, iluminación, máscaras).
3. Abrir el PNG con Read y revisar:
   - ¿El concepto se lee en 2 segundos?
   - ¿Hay foco con aire alrededor, o está tapado?
   - ¿Densidad variable o sopa uniforme?
   - ¿Márgenes limpios, nada cortado feo, filtros sin borde recortado?
   - ¿Textura presente pero sutil? (si se nota el filtro antes que la forma, bajarlo)
   - ¿Paleta con contraste y un acento claro?
   - ¿Se ve propio o como ejemplo de tutorial?
4. 3–4 semillas: debe verse bien en la mayoría.
5. Corregir y repetir. Reportar semilla y parámetros.

## Antipatrones

- `Math.random()` sin semilla (también en `feTurbulence seed`).
- Todo uniforme: tamaño, posición, color.
- Arcoíris de colores aleatorios en RGB.
- Vector plano sin textura cuando la pieza pide calidez.
- Filtros con región por defecto que cortan el borde desplazado.
- Displacement muy alto en formas simples (círculo → polígono).
- Elementos encima del foco.
- Fractales perfectos de libro de texto sin variación.
- Recursión o simulación sin tope de profundidad/pasos.
- Miles de elementos animados en SVG (simular aparte, exportar trazos).
- Entregar sin haber mirado el render.
- Ilustración figurativa "de manual" (cielo celeste, sol amarillo en la esquina, objeto centrado, colores puros): partir del concepto y del lugar concreto, no del ícono genérico del objeto.