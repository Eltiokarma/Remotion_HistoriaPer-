# Íconos, micro-ilustración y SVG dentro de la interfaz

Leer antes de dibujar o animar íconos de interfaz, un loader, una ilustración de estado vacío o la «firma» en SVG. Para el oficio de curva y la idea de una ilustración, carga además `arte-generativo-svg`; aquí va lo que cambia cuando la pieza vive a 16–48 px junto a controles. Cifras medidas con Playwright a DPR 1 y 2 y numpy (laboratorio de SVG, 2026-11, set de 8 íconos de trazo en grilla de 24).

## Set de íconos

- **Grilla de 24, trazo de 2 px.** Los tramos horizontales y verticales van en coordenadas enteras (con trazo impar, en ,5). A 24 px y DPR 1, con coordenadas enteras hubo un 55 % menos de píxeles grises (27,6 % frente a 60,7 % en ,5).
- **Dibuja a 24 y úsalo a 24.** A 16 o 20 px el trazo queda en 1,33 o 1,67 px y no se alinea (la ventaja desaparece: ±4 %). A DPR 2 da igual.
- Nunca muevas un ícono con `translate` fraccionario ni lo centres con `translate(-50%)` en una caja de medida impar: un `translate(.5px)` emborronó un ícono alineado (62,9 % de grises). Una posición de layout en ,5 no le afecta: Chromium la redondea.
- **Mismo tamaño óptico.** Igualar trazo, remates y radio no basta: la lupa quedó con −41 % de tinta y la alerta con −22 %. El área de la envolvente de cada ícono queda dentro de ±20 % de la mediana del set. Círculos y triángulos se dibujan más grandes que los cuadrados: en grilla de 24, círculo de 15 de diámetro y triángulo de 20 de base frente a cuadrados de 16. Con eso la variación bajó de 18,3 % a 11,2 %.
- Si un ícono se usa a 16 px, sus huecos interiores miden ≥ 2 u en la grilla de 24: a 16 px se rellenaron los huecos de 1 u.
- `currentColor` y tokens en la raíz: ningún color literal dentro del SVG. Así los dos temas salen de un atributo (contraste del ícono 8,16:1 claro y 9,48:1 oscuro).

## Lo que no rinde a este tamaño

La auditoría de puntos de `arte-generativo-svg` encuentra defectos reales (15 avisos en una abeja dibujada a ojo), pero corregirlos cambió 0,0 % de los píxeles a 24 px (y 0,3–1,1 % a 96 px). En íconos chicos (medido a 24 px; el límite de 48 px es extrapolación):
- construye con primitivas y arcos (`circle`, `rect rx`, `A`);
- la auditoría solo revisa cúbicas, ignora los tramos de largo cero (puntos `h.01`, que da como falso positivo) y mide en unidades del viewBox;
- un aviso que no cambia píxeles al tamaño final no se corrige.

Lo que sí rindió del hermano: ver a 1× y ampliado sin suavizar (×8 o ×10, vecino más cercano). Mostró los grises de la grilla, la firma que se leía como anillo y los huecos que se cierran.

## Íconos animados

| Caso | Receta |
|---|---|
| Cambio de color u opacidad de un ícono | `micro` `lineal` |
| Morph (menú ↔ cerrar) | Los trazos de arriba y abajo giran ±45° y se juntan al centro; el del medio se va por opacidad `lineal`. `corto` `trasladar`. Reversible a media carrera. Con movimiento reducido, cambio instantáneo. La etiqueta accesible cambia con el estado (Abrir menú / Cerrar menú) |
| Check de éxito (dibujo del trazo, `stroke-dashoffset`) | `corto` `llegar`: el 60 % del largo a los 53 ms, dentro del primer reloj. Con `lineal`, a los 120 ms |
| Reemplazo en el mismo lugar (copiar → copiado) | La entrada empieza a mitad de la salida (60 ms). Encadenadas en serie, el botón queda sin ícono en el ms 120 |

- A `micro` un morph deja 3 cuadros intermedios a 60 Hz; a `corto`, 5. Que 3 cuadros se lean como salto es hipótesis.
- El check «al 60 % a los 53 ms» mide el largo del trazo dibujado, no el momento en que una persona lo reconoce.
- El morph de menú pasa por una pose intermedia en «>» (cuadro del 40 %) con cualquier pivote. Trasladar primero y girar después la evitaría, a costa del doble de tiempo (hipótesis).
- `stroke-dashoffset` para un trazo que dura ≤ `corto` o un loader de ≤ 5 s (hipótesis). Para algo que gira más tiempo, `transform: rotate` en el `<svg>` entero. Si se congela con el hilo principal ocupado no se pudo medir.

## Firma en SVG

- La firma tiene que leerse al tamaño en que aparece: mírala a 1× y ampliada sin suavizar. La celda hexagonal de 6 u dentro de un ícono se leía como anillo a 24 px; con 8 u se lee hexágono.
- En el laboratorio, un solo motivo del dominio repetido en 6 sitios (ranura de fila, skeleton, loader, éxito, un ícono, ilustración) unió la pantalla sin agregar elementos.

## Ilustración junto a una acción (estado vacío, onboarding)

- Antes de dibujar, la afirmación en ≤ 25 palabras (`arte-generativo-svg`, «Del encargo a la idea»). Ejemplo del laboratorio: «Cada inspección que registres llena una celda; el panal de este apiario empieza vacío».
- **Peso visual medido.** Desenfoca la captura en grises (radio ≈ 12 px). El pico de contraste de la ilustración no pasa de la mitad del pico del botón principal. Su color fuerte va solo en el elemento que nombra la acción (la celda «siguiente»); el resto, en neutros teñidos. Medido: con neutros, el pico quedó entre 0,20 y 0,41 del botón; con rellenos de primario empató a 200 px y le ganó desde 280 px. El umbral 0,5 es hipótesis (el cruce medido está en ≈ 1,0).
- La prueba de grises a simple vista no detecta esta competencia: con la ilustración ganándole al botón, «qué hacer después» se seguía viendo.
- La composición también afirma: las celdas rellenas decían «panal lleno» en un estado vacío. Es una falla de pertinencia, no de jerarquía.

Mídelo con `scripts/peso.py captura.png x,y,w,h x,y,w,h` (región de la ilustración, luego la del botón): L* de cada píxel, diferencia con la mediana, desenfoque de radio 12 y pico dentro de cada caja.
