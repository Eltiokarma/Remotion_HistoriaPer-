# sh03 · El sillón de 250 000 pesos · V1 · miniaturas (silla DIBUJO)

2026-12-11 · Skills cargados antes de dibujar: `arte-generativo-svg`, `arte-vectorial` y `canal-historia`. Leídos:
`FLUJO_SHORTS.md` (§3 V1 y la regla de Karma), `sh03/biblia.md`, `SERIE_V0.md`, `mesa/solo_arbitraje.md` y
`S/README.md` con sus tres hojas, además de la hoja de objetos del inventario (`inventario/04_objetos_mineria.jpg`, que tiene el
sillón de virrey, la silla de cargo y la vara de corregidor como referencia de forma). No se generaron imágenes con IA.

**Afirmación del short (≤ 25 palabras):** el cargo se compraba arriba y se cobraba abajo; la diferencia entre lo cobrado y lo
declarado se la quedaba el corregidor.

**Tamaño final:** 1080 × 1920, revisado a 360 × 640 (celular). Todo queda dentro de la zona segura x 96–936 × y 216–1500,
marcada con línea discontinua en cada miniatura.

## Archivos

| Archivo | Qué es |
|---|---|
| `svg/m01.svg` … `svg/m12.svg` | Las 12 miniaturas, una por cuadro, de 1080 × 1920 |
| `svg/c_*.svg` | Los 6 conceptos: `C0-A`, `C0-B`, `P-A`, `P-B`, `G-A` y `G-B` |
| `hoja_miniaturas.jpg` | La hoja de contactos en color, con la afirmación, el sustantivo · verbo, el plano y el texto en pantalla |
| `hoja_miniaturas_grises.jpg` | La prueba de grises, con el gris medio medido y el alto del elemento dominante en cada cuadro |
| `conceptos.jpg` | Los 6 conceptos, con su relación y la evaluación |
| `miniaturas.mjs` | El generador: `OUT=<carpeta temporal> node miniaturas.mjs` escribe los SVG y los HTML de las hojas |

Los SVG piden la fuente `'HA Maquina'` (Special Elite, la de la ficha a máquina). Si se abren fuera de las hojas y no está
instalada, el texto sale en monoespaciada del sistema.

## Las 12 miniaturas

Los segundos son aproximados: la voz todavía no existe. Salen de la biblia (gancho a los 0,1 s, regla entre 0,5 y 4,6 s,
contexto antes de 12 s, voz callada 1,5 s antes de la diferencia y cierre quieto ≥ 1,5 s). «Dominante» es el alto en px
del lienzo de 1920.

| N.º | Segundo | Afirmación | Sustantivo + verbo | Plano | Texto en pantalla (fuente) | Dominante |
|---|---|---|---|---|---|---|
| 1 | 0,0 | El sillón de virrey tiene precio colgado. | sillón · se vende | Detalle del objeto (cuadro 0) | «250 000 pesos» (tarjeta, p. 71) | 860 |
| 2 | 0,8 | Esto pasa en el Perú, en 1696: el primer punto de la línea. | regla · marca 1696 | General: objeto y regla | «1696 · Perú, virreinato» (anclaje de la biblia) | 760 |
| 3 | 2,5 | Un comerciante, el conde de Cañete, compra el cargo con plata. | comerciante · paga | Medio: el comprador frente al sillón | «el conde de Cañete, comerciante» (p. 71, n. 25) | 640 |
| 4 | 5,0 | Debajo del virrey, el corregidor gobierna una provincia y cobra el tributo. | corregidor · gobierna y cobra | General en eje vertical | «corregidor», rotulado sobre su figura (pp. 67-68) | 600 |
| 5 | 8,5 | Abajo, cada uno pagaba de 4 a 9 pesos al año de tributo. | tributo · se paga | General: tres pisos | «4 a 9 pesos al año» (p. 67) | 420 |
| 6 | 14 | El cargo de corregidor también se vendía, desde 1678. | cargo de corregidor · se vende | Medio sobre el corregidor | «en venta desde 1678», en su etiqueta (p. 70) | 900 |
| 7 | 20 | El tributo se cobraba también a los exentos: la base se llena. | exentos · también pagan | General: la base crece | «también a los exentos» (pp. 67-68) | 560 |
| 8 | 27 | El corregidor llevaba dos cuentas: a quiénes cobró y a quiénes declaró. | libro · se escribe en dos columnas | Detalle: el libro sobre la mesa | «COBRÓ» · «DECLARÓ» (p. 68) | 760 |
| 9 | 32 | Las dos columnas no tienen el mismo largo. | columnas · no cuadran | Detalle más cerrado y quieto; la voz calla 1,5 s | Ninguno nuevo | 900 |
| 10 | 34 | **Golpe.** La diferencia entre lo cobrado y lo declarado se la quedaba el corregidor. | diferencia · se la queda | Primerísimo plano del libro | «la diferencia», en rojo (p. 68) | **1180** |
| 11 | 42 | Cañete murió en el viaje y nunca se sentó; los cargos se vendieron hasta 1812. | sillón · queda vacío | General: el sillón vacío | «cargos en venta hasta 1812» (p. 72) | 700 |
| 12 | 47 | El cargo se compraba arriba y se cobraba abajo. La regla vuelve y el anillo se cierra. | precio arriba · cobro abajo | General quieto ≥ 1,5 s, más el sello | Regla de 1696 con el anillo cerrado, sin rótulo nuevo | 600 |

**Cómo sigue la imagen a la biblia:**
- El sillón de M1 vuelve en M11 y M12 con el mismo precio: así el bucle empalma con el cuadro 0.
- La masa baja de arriba hacia abajo. La base ocupa:
  - el 10 % del alto en M5;
  - el 28 % en M7;
  - el 32 % del lienzo en M12, que equivale al 48 % de la zona segura.
  Las tres cifras salen de las coordenadas, no de una medición sobre la imagen.
- Hay un solo eje vertical, en x 516: arriba el cargo y abajo el tributo.

## Prueba de grises (puerta V1)

**Medido:** el gris medio de cada miniatura rasterizada a 360 × 640 con Chromium headless, en luminancia de PIL (0 es negro y
255 es blanco).

| N.º | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | **10** | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Gris medio | 201,6 | 203,6 | 198,6 | 204,5 | 205,9 | 197,7 | 204,1 | 164,9 | 132,2 | **114,9** | 205,6 | 203,1 |

- **El golpe (10) es el cuadro más oscuro y el más grande.** Tiene gris 114,9 y un libro de 1180 px. Le siguen el 9, con 132,2,
  y el 8, con 164,9.
- Ese oscurecimiento es la escalera que lleva al golpe: el fondo pasa de medio (8) a sombra (9) y a tinta (10), y el libro
  crece en cada paso (760, 900 y 1180 px).
- La exposición (1 a 7) y el cierre (11 y 12) quedan en papel, en afinidad. Ninguna transición es más oscura que el golpe.
- **El rojo** aparece en el golpe y repetido chico en M12. En grises, el rojo da 93 y la página 234: se separa bien porque va
  sobre luz y nunca pegado a la sombra. Además siempre tiene una forma que lo nombra (el recuadro, el subrayado y el rótulo
  «la diferencia»), como pide la hoja de estilo.
- La regla y su disco van sin rojo (`solo_arbitraje.md` §1).

## Los 6 conceptos (`conceptos.jpg`)

Cada concepto es una relación distinta. Los criterios se fijaron antes de evaluar:
- **claridad:** ¿se entiende a 360 px en 1 s?
- **pertinencia:** ¿dice la relación de la tarjeta sin agregar lo que Quiroz no dice?

| Concepto | Momento | Relación | Afirmación | Claridad | Pertinencia | Veredicto |
|---|---|---|---|---|---|---|
| C0-A | Cuadro 0 | Objeto con precio colgado | Un sillón de virrey tiene precio. | Alta: objeto y cifra en 1 s | Alta: dice «se compraba el cargo» | **Elegido (M1)** |
| C0-B | Cuadro 0 | Equivalencia: el sillón contra la plata, en la balanza | El cargo pesa lo mismo que 250 000 pesos. | Media: hay que leer dos platos | Media: la balanza sugiere «justicia», que compite con «compra» | Descartado |
| P-A | Proceso | Transferencia: el hilo del precio baja de piso en piso | El precio pagado arriba se reparte hacia abajo. | Alta: un eje y tres pisos | Alta, con una cautela: no dice que Cañete cobró | **Elegido (M4–M7)** |
| P-B | Proceso | Carga: el sillón apoyado sobre la gente | El cargo se sostiene sobre los que pagan. | Alta | **Baja:** afirma que la base le pagó a Cañete, cosa que el libro no dice (cautela A.1·11) | Descartado (rigor) |
| G-A | Golpe | Comparación: dos columnas lado a lado | Lo cobrado es más largo que lo declarado, y la diferencia va en rojo. | Alta: un largo contra otro | Alta: es la escena de la tarjeta (p. 68) | **Elegido (M10)** |
| G-B | Golpe | Ocultación: la hoja de lo declarado tapa la de lo cobrado, y asoma la diferencia | Lo declarado tapaba lo cobrado. | Media: hay que entender que son dos hojas | Alta, pero agrega un gesto (tapar) que Quiroz no describe | Reserva para V2 |

## Rigor del dibujo

- Todo texto en pantalla sale de la biblia, con su página (tabla de arriba). No hay comillas de cita en pantalla.
- **Las rayas de conteo son esquemáticas.** No representan ninguna cifra: Quiroz no da cuántos se cobraban ni cuántos se
  declaraban. La proporción de 8 a 5 filas del golpe solo sirve para que se vea que una columna es más larga. Si Rigor o el
  Escribano lo piden, se puede rotular «esquema» o igualar a una proporción neutra.
- **No se especula sobre Cañete.** M11 lo deja fuera de cuadro (el sillón vacío) y la base cargada de M12 está bajo el cargo,
  no bajo su persona. P-B se descartó por eso.
- La figura de Cañete (M3) es una silueta genérica de época, sin rostro: no es un retrato.

## Para las otras sillas

- **Mairena:** cada frase necesita su miniatura. Hay tres pares frase-miniatura que quedaron sin cubrir:
  - «el que compraba también vendía» (p. 103, paráfrasis) no tiene cuadro propio: cae entre M6 y M7;
  - el remate de M11 junta dos hechos, la muerte y 1812. Si la voz los separa, hace falta una miniatura más;
  - entre M7 y M8 hay unos 7 s sin miniatura. Si la voz no los llena, se acorta.
- **Estructura:**
  - verbo, escala, tinta y plano están en la tabla;
  - la base de M12 llega al 48 % de la zona segura, no al 50 % del lienzo que declara la biblia;
  - si se exige el 50 % del lienzo, el sillón tiene que bajar a unos 300 px.
- **Animación:**
  - en M8 la pluma escribe las dos columnas;
  - en M10 el recuadro rojo se traza con peso `solemne`;
  - en M12 el anillo se cierra en 0,4 s.
  Nada cae ni se arma solo.

## Pendiente y no hecho

- Desconocido: los segundos reales, que llegan con la toma de trabajo. Los tiempos de trabajo no se midieron (`null`).
- No se hizo render de video. No se tocaron `videos/00x-*` ni `recursos/manifiesto.json`. No hay commit.
