# sh03 · El sillón de 250 000 pesos · V1 · miniaturas (silla DIBUJO)

2026-12-11 · **Vuelta 3**: aplica las líneas [Dibujo] de `../../v1_puerta.md` (sh03 pasó la puerta V1 con cambios). Volví a
cargar los skills `arte-generativo-svg`, `arte-vectorial` y `canal-historia` con la herramienta Skill antes de empezar.
No se generaron imágenes con IA ni se hizo render de video.

**Afirmación del short (≤ 25 palabras):** el cargo se compraba arriba y se cobraba abajo; la diferencia entre lo cobrado y lo
declarado se la quedaba el corregidor.

**Tamaño final:** 1080 × 1920, revisado a 360 × 640 (celular). Todo dentro de la zona segura x 96–936 × y 216–1500 (línea
discontinua en cada miniatura).

> **Tiempos provisionales.** Son los de `av1.md` §2 (toma de trabajo). Sonido va a regenerar el tramo T1 sin «desde 1678»,
> así que todo lo que va después de 14,52 s puede correrse unas décimas. Se reemplazan cuando esté el AV-1 nuevo.

## Qué cambió en la vuelta 3 (una línea por pedido de la puerta)

1. **De 15 a 12 miniaturas.** M1 y M2 se funden (la regla entra sobre el cuadro 0); M7b pasa a ser el beat b de M7; M11a y
   M11b quedan en una sola M11 con acercamiento. Quedan M1, M3, M4, M5, M6, M7, M7c, M8, M9, M10, M11 y M12. Se borraron
   `m02.svg`, `m07b.svg`, `m11a.svg` y `m11b.svg`.
2. **M9 más clara:** el fondo pasa de sombra a medio con una capa de sombra al 50 %. Gris medido 154,1 (antes 132,2); el
   salto a M10 es de 39,2 (antes 17,3). M8 (164,9) y M9 se separan por el fondo (medio contra medio-sombra) y por la masa
   (libro de 760 contra 900 px).
3. **M7, beat b:** la vara baja sobre una figura adulta de la fila del medio, del mismo alto (240 px) que las demás. Contacto,
   no golpe; sin rótulo nuevo.
4. **M12 con 3 rótulos:** la etiqueta del precio, la regla con el anillo cerrado y el recuadro rojo con «la diferencia».
   Salen COBRÓ y DECLARÓ. El libro mide 600 px, el 47 % del alto útil (1284), y se lee a 360 px (comprobado en el PNG).
5. **M7c:** la regla vuelve solo en su tramo y en valor medio (1720–1730), con la llave sobre el final de la década y el
   rótulo «revisión · fines de la década de 1720». La lupa queda sobre la tapa del libro cerrado.
6. **La etiqueta del precio es la misma en todos los cuadros con sillón** (M1, M3, M4, M5, M6, M7, M11, M12): «250 000
   pesos», Special Elite a 40, ángulo −4°, la misma forma y el mismo hilo. Se agregó en M5 y M7, que no la tenían. En M11,
   «hasta 1812» cuelga de ella con la misma etiqueta.
7. **Cañete:** el rótulo queda solo «el conde de Cañete» (sin «comerciante»), Special Elite a 44, en x 120 · y 1470, igual en
   M3 (3,00 s) y en M11 (47,12 s). Es una sola constante en el código (`CANETE`), así que no puede divergir.
8. **M6:** la voz queda «Y ese cargo también se vendía.»; 1678 se lee solo en la etiqueta «en venta desde 1678» (p. 70).

## Archivos

| Archivo | Qué es |
|---|---|
| `svg/m01.svg`, `svg/m03.svg` … `svg/m12.svg`, `svg/m07c.svg` | Las 12 miniaturas, de 1080 × 1920 |
| `svg/c_*.svg` | Los 6 conceptos (sin cambios) |
| `hoja_miniaturas.jpg` | Hoja de contactos en color: segundo (provisional), afirmación, sustantivo · verbo, plano, voz y texto en pantalla |
| `hoja_miniaturas_grises.jpg` | Prueba de grises, con el gris medio medido y el alto del elemento dominante |
| `conceptos.jpg` | Los 6 conceptos, con su relación y la evaluación |
| `miniaturas.mjs` | El generador: `OUT=<carpeta temporal> node miniaturas.mjs` (`M9_SOMBRA` regula la capa de M9; por defecto 0,5) |

Los SVG piden la fuente `'HA Maquina'` (Special Elite). Fuera de las hojas, si no está instalada, sale una monoespaciada.

## Las 12 miniaturas

Segundos de inicio de la frase, de `av1.md` §2 (**provisionales**). Dominante: alto del elemento principal, en px de 1920.

| N.º | Segundo | Voz | Afirmación | Sustantivo + verbo | Plano | Texto en pantalla (fuente) | Dominante |
|---|---|---|---|---|---|---|---|
| M1 | 0,00 (regla a 0,90) | Perú, 1696. | El sillón de virrey tiene precio; esto pasa en el Perú, en 1696. | sillón · se vende | Detalle del objeto + regla (cuadro 0) | «250 000 pesos» (p. 71, n. 25) · «1696 · Perú, virreinato» | 760 |
| M3 | 3,00 | Un comerciante paga 250 000 pesos por ser virrey. | Un comerciante, el conde de Cañete, compra el cargo con plata. | comerciante · paga | Medio: el comprador frente al sillón | «el conde de Cañete» (p. 71, n. 25), en el lugar de M11 | 640 |
| M4 | 6,94 | Debajo, el corregidor cobraba el tributo en su provincia. | Debajo del virrey, el corregidor cobra el tributo en su provincia. | corregidor · cobra | General en eje vertical | «corregidor» (pp. 67-68) | 600 |
| M5 | 10,28 («cuatro» a 12,42) | Cada indio varón adulto debía pagar de 4 a 9 pesos al año. | Abajo, cada indio adulto pagaba de 4 a 9 pesos al año. | tributo · se paga | General: tres pisos | «4 a 9 pesos al año» (p. 67), entra con «cuatro» | 420 |
| M6 | 14,52 | Y ese cargo también se vendía. | El cargo de corregidor también se vendía. | cargo de corregidor · se vende | Medio sobre el corregidor | «en venta desde 1678», en su etiqueta (p. 70) | 900 |
| M7 | 18,50 (b, la vara: 20,84) | Cobraba incluso a los que la ley eximía. Al que no podía pagar, se lo sacaban a la fuerza. | El tributo se cobraba también a los exentos, y al que no podía, a la fuerza. | exentos · también pagan / vara · a la fuerza | General: la base crece; en b la vara baja sobre un adulto | «también a los exentos» (pp. 67-68); b sin rótulo (p. 68) | 560 |
| M7c | 23,72–27,28 | Una revisión de fines de la década de 1720 lo descubrió: | La doble cuenta la descubrió una revisión de fines de la década de 1720, no de 1696. | revisión · descubre | General: libro cerrado bajo la lupa + el tramo | «revisión · fines de la década de 1720» (p. 68) | 560 |
| M8 | 27,60 (pluma a 30,92 y 33,32) | Para ganar más, los corregidores llevaban dos cuentas. En una… En la otra… | Los corregidores llevaban dos cuentas: a quiénes cobraron y a quiénes declararon. | libro · se escribe en dos columnas | Detalle: el libro abierto | «COBRÓ» · «DECLARÓ» (p. 68) | 760 |
| M9 | 35,38 (quieta 36,46–38,06) | La segunda era más corta. [C1, 1,60 s] | Las dos columnas no tienen el mismo largo. | columnas · no cuadran | Detalle más cerrado y quieto | Ninguno nuevo | 900 |
| **M10** | **38,06** (quieta hasta 41,40) | La diferencia se la quedaba el corregidor. [C2, 1,16 s] | **Golpe.** La diferencia entre lo cobrado y lo declarado se la quedaba el corregidor. | diferencia · se la queda | Primerísimo plano del libro | «la diferencia», en rojo (p. 68) | **1180** |
| M11 | 41,40 · acercamiento · rótulo a 47,12 | La venta de cargos duró hasta 1812. ¿Y el comerciante…? El conde de Cañete nunca se sentó en el sillón. Murió en el viaje, antes de llegar a Lima. | La venta siguió hasta 1812, y el que pagó el sillón nunca se sentó en él. | sillón · sigue vacío | General → medio: el mismo sillón vacío se acerca (700 → 980 px) | «hasta 1812» colgado de la etiqueta (p. 72) · «el conde de Cañete», igual que en M3 (n. 25) | 980 |
| M12 | 51,52–53,58 quieta, y el sello | (sin voz: cola de 2,06 s) | El cargo se compraba arriba y se cobraba abajo. La regla vuelve y el anillo se cierra. | precio arriba · cobro abajo | General quieto y sello | 3 rótulos: etiqueta, regla con anillo cerrado, «la diferencia» | 600 |

## Prueba de grises (puerta V1)

**Medido:** gris medio de cada miniatura rasterizada a 360 × 640 con Chromium headless (luminancia de PIL, 0 negro – 255
blanco), en este contenedor.

| N.º | M1 | M3 | M4 | M5 | M6 | M7 | M7c | M8 | M9 | **M10** | M11 | M12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Gris medio | 203,6 | 199,6 | 204,6 | 205,8 | 198,3 | 203,9 | 200,4 | 164,9 | 154,1 | **114,9** | 197,9 | 205,4 |

- **El golpe (M10) es el más oscuro** (114,9) y **el más grande** (libro de 1180 px; le sigue el sillón de M11, 980 px, sobre
  papel claro).
- **Salto M9 → M10: 39,2** (pedido: 35 o más). Antes era 17,3.
- La rampa queda M8 164,9 → M9 154,1 → M10 114,9: el último paso es el doble de largo que el anterior.
- **El rojo** sigue solo en la diferencia (M10, y chico en M12), siempre con forma que lo nombra. No hay rojo en M7, M7c, M11
  ni en la regla.

## Los 6 conceptos (`conceptos.jpg`)

No cambian en esta vuelta. Los criterios se fijaron antes de evaluar:
- **claridad:** ¿se entiende a 360 px en 1 s?
- **pertinencia:** ¿dice la relación de la tarjeta sin agregar lo que Quiroz no dice?

| Concepto | Momento | Relación | Afirmación | Claridad | Pertinencia | Veredicto |
|---|---|---|---|---|---|---|
| C0-A | Cuadro 0 | Objeto con precio colgado | Un sillón de virrey tiene precio. | Alta: objeto y cifra en 1 s | Alta: dice «se compraba el cargo» | **Elegido (M1)** |
| C0-B | Cuadro 0 | Equivalencia: el sillón contra la plata, en la balanza | El cargo pesa lo mismo que 250 000 pesos. | Media: hay que leer dos platos | Media: la balanza sugiere «justicia», que compite con «compra» | Descartado |
| P-A | Proceso | Transferencia: el hilo del precio baja de piso en piso | El precio pagado arriba se reparte hacia abajo. | Alta: un eje y tres pisos | Alta, con una cautela: no dice que Cañete cobró | **Elegido (M4–M7)** |
| P-B | Proceso | Carga: el sillón apoyado sobre la gente | El cargo se sostiene sobre los que pagan. | Alta | **Baja:** afirma que la base le pagó a Cañete, cosa que el libro no dice | Descartado (rigor) |
| G-A | Golpe | Comparación: dos columnas lado a lado | Lo cobrado es más largo que lo declarado, y la diferencia va en rojo. | Alta: un largo contra otro | Alta: es la escena de la tarjeta (p. 68) | **Elegido (M10)** |
| G-B | Golpe | Ocultación: la hoja de lo declarado tapa la de lo cobrado, y asoma la diferencia | Lo declarado tapaba lo cobrado. | Media: hay que entender que son dos hojas | Alta, pero agrega un gesto (tapar) que Quiroz no describe | Reserva para V2 |

## Rigor del dibujo

- **Texto en pantalla.** Todo sale de la biblia, de la voz con la fe del Escribano o de `v1_puerta.md`, con su página. Sin
  comillas de cita en pantalla.
- **M7c.** «revisión», como la voz, y no «revisita». La fecha es una década: los topes 1720 y 1730 la enmarcan y la llave
  sobre el último tramo dice «fines»; es esquemática y no marca ningún año (p. 68: «a finales del decenio de 1720»).
- **M6.** 1678 queda solo en pantalla, en su etiqueta, con la p. 70. Rigor tiene que confirmarlo en la biblia (línea
  [Rigor] de la puerta).
- **Las rayas de conteo son esquemáticas.** La proporción de 8 a 5 filas del golpe (y 6 a 4 en M12) solo hace visible el
  largo; Quiroz no da cifras de cobrados ni declarados.
- **M7 b.** La figura bajo la vara es un adulto del mismo alto que el resto, de la fila de los que pagan (no de los exentos,
  que van en luz): no dice nada que la voz no diga.
- **No se especula sobre Cañete.** En M11 queda fuera de cuadro; solo vuelve su rótulo.

## Para las otras sillas

- **Estructura:** cuando llegue el AV-1 nuevo, pasar los segundos al tablero; las miniaturas solo cambian de pie de foto.
- **Animación:**
  - M1: la regla entra a 0,90 s sobre el cuadro 0 y sale antes de 4,6 s (en M3 sigue visible hasta su salida);
  - M7 b: la vara baja `pesado` hasta tocar, sin rebote;
  - M7c: el tramo se traza `ligero`, entra la lupa; la regla sale antes de M8;
  - M10: el recuadro rojo se traza `solemne` a 38,18 s;
  - M11: «hasta 1812» cuelga de la etiqueta a 41,40 s; el acercamiento (700 → 980 px) es la única cámara con motivo; el
    rótulo de Cañete entra a 47,12 s en el mismo lugar que en M3;
  - M12: el trazo rojo es lo que más se mueve en todo el short.

## Pendiente y no hecho

- Los segundos son provisionales hasta el AV-1 nuevo de Sonido.
- Desconocido: los tiempos de trabajo de esta silla (no medidos, `null`).
- No se hizo render de video. No se tocaron `videos/00x-*` ni `recursos/manifiesto.json`. No hay commit.
