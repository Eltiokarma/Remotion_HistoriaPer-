---
name: "teoria-del-color"
description: "Criterio de teoría del color de Gerson, destilado de su cuaderno de estudio de Applying Color Theory to Digital Media and Visualization (Theresa-Marie Rhyne) y cuatro estudios complementarios de percepción. Usar SIEMPRE que haya que elegir, justificar, auditar o corregir colores con fundamento: paletas para datos (cualitativa, secuencial, divergente, cíclica), mapas de color, armonías y ruedas, mezclas y degradados, sRGB lineal vs codificado, luminancia, HSL/OKLCH/P3 y gama, contraste WCAG de texto y de marcas, daltonismo y simulación, estados de interfaz (marcada, correcta, incorrecta, foco), tema claro y oscuro, impresión y proyección, y efectos de fondo, tamaño, atención y memoria del color. Usarlo también cuando digan que un gráfico 'no se lee', 'los colores se confunden', 'no se distingue la línea', 'el arcoíris engaña', 'en gris se pierde', 'no pasa accesibilidad', o pidan 'una paleta bonita' para un gráfico, mapa, dashboard, simulador o lección, aunque no mencionen teoría del color."
---

# Teoría del color — criterio de trabajo

Destilado del cuaderno de estudio de Gerson sobre *Applying Color Theory to Digital Media and Visualization* (Rhyne, 2.ª ed., 8 capítulos) más cuatro estudios complementarios: corrección e interfaz, contexto, atención, memoria y lenguaje. No es un resumen del libro: es el criterio que salió de estudiarlo, con las cifras que se recalcularon.

## La idea que ordena todo

Casi todos los errores de color vienen de no decir **qué significa "igual"**. Dos colores pueden ser iguales en código, en luminancia, en apariencia, en categoría o en la cantidad que representan, y cada una de esas igualdades se comprueba distinto. Antes de opinar sobre una paleta, fija cuál está en juego.

De ahí salen tres hábitos:

1. **Pide una acción observable.** "Que se vea bien" no se puede probar. "Señalar la categoría", "leer el valor", "seguir la línea en el cruce", "decir qué opción eligió el alumno" sí. Son tareas distintas y un color puede servir para una y fallar en otra.
2. **Mide el par real.** Un número de contraste resuelve un par de colores concreto (este texto sobre este relleno, esta línea sobre este fondo). No resuelve "la paleta". Calcula, no estimes a ojo: las funciones están en la sección de cálculo.
3. **Cambia una cosa a la vez.** Si ajustas color, tamaño y luz juntos no sabrás qué arregló la lectura.

## Protocolo

Sigue este orden; cada paso descarta una clase de error antes de gastar tiempo en la siguiente.

1. **Dato y tarea.** ¿Qué estructura tiene el dato (identidad, orden, signo respecto a una referencia, ciclo)? ¿Qué debe poder hacer el lector?
2. **Regla.** Elige el tipo de paleta por el dato, no por gusto. La armonía ayuda a *construir* colores; la estructura del dato dice cómo *asignarlos*.
3. **Candidatos.** Con herramienta, a mano o con IA. Lo que proponga una IA es un candidato, no un resultado: se lleva a comprobación igual que cualquier otro.
4. **Revisión.** Luminancia y lectura en gris, deficiencias cromáticas, contraste de cada par crítico, restricciones del soporte (pantalla, papel, proyector, fotocopia).
5. **Aplicación.** Monta los colores en la pieza real, con su fondo, tamaño de marca, adyacencias y rótulos, y vuelve a revisar. Pasar la simulación con parches grandes solo permite *proponer* la paleta.

## Diagnóstico rápido

| Síntoma | Causa probable | Qué comprobar |
|---|---|---|
| El degradado o la mezcla sale "sucia" u oscura | Se promediaron canales sRGB codificados | Linealizar, operar, recodificar; o declarar el espacio de interpolación |
| El mapa muestra fronteras que el dato no tiene | Escala arcoíris: la luminancia sube y baja | Pasar a gris de luminancia equivalente; usar secuencial de claridad monótona |
| "Tienen la misma claridad" pero una se pierde | Se confió en L de HSL o V de HSV | Calcular Y; diseñar la claridad en OKLCH/Lab |
| El centro del mapa divergente no significa nada | Normalización min–máx con rango asimétrico | Fijar el neutro en la referencia; escala simétrica |
| Las categorías parecen tener rango | Paleta cualitativa con claridades muy distintas, o secuencial usada para identidades | Igualar pesos; o aceptar el orden si el dato lo tiene |
| Dos series se confunden en el cruce | Par isoluminante en trazo fino | Contraste entre ambas, grosor, etiqueta directa, trazo diferenciado |
| El texto pasa contraste pero los estados no se distinguen | Los rellenos entre sí casi no contrastan | Rótulo + marca; no depender del relleno |
| El color cumplía y dejó de cumplir | Transparencia o `color-mix` cambió el color entregado | Medir el color final aplicado, con margen |
| La línea amarilla no se ve | Buen relleno ≠ buena línea | Contraste de la marca contra su fondo (3:1) |
| En proyector o sala clara se lavan los oscuros | Luz reflejada eleva el negro | Probar con la iluminación real |
| El mismo gris se ve distinto en dos sitios | Contraste simultáneo / efecto de White | Llevar ambos a un fondo común |
| Encuentran el dato pero leen mal la magnitud | El color guía; la posición y los números cuantifican | Preguntar por separado ubicar y leer |
| La animación "cambia" valores que no cambiaron | El rango de la escala se recalcula por fotograma | Fijar el dominio para toda la secuencia |

## 1. Mezcla y modelos

- **RGB** suma luces, **CMYK** modifica la luz que devuelve el papel, **RYB** es la rueda pictórica. "Azul" no dice qué se mezcla: luz, tinta o pigmento. Rojo y azul son primarios en un modelo y secundarios en otro.
- **sRGB codificado no es luz.** `#808080` parece "la mitad" y emite ~21,6 % de luminancia. La mitad en luz lineal se codifica ~`#BCBCBC`.
- Para mezclar luz: linealizar → operar → recodificar. Ejemplo: `#C00080` + `#0050C0` a partes iguales da `#8C38A4` en luz lineal; promediar los códigos da `#6028A0`, ~41 % menos luminoso.
- En CSS la decisión se hace explícita: `color-mix(in srgb …)` opera sobre canales codificados, `in srgb-linear` sobre luz, `in oklab` busca pasos perceptivos más regulares. "Mezclar al 50 %" sin espacio es una decisión implícita.
- Una mezcla de pigmentos reales exige su propio modelo y se comprueba sobre el soporte de destino.

## 2. Visión y luminancia

- Tres tipos de cono (S, M, L) captan; después el sistema combina en claridad y oposiciones aproximadas L−M y S−(L+M). Tricromía y oponencia describen etapas distintas, no teorías rivales.
- El magenta es visible y extraespectral: no hay longitud de onda magenta.
- **Metamerismo:** espectros distintos pueden igualarse para un observador en unas condiciones; al cambiar iluminante u observador la igualación puede romperse. **Constancia:** la apariencia de una superficie se mantiene relativamente estable al cambiar la luz.
- **Luminancia relativa** (canales linealizados): `Y = 0,2126 R + 0,7152 G + 0,0722 B`. El verde aporta diez veces más que el azul.
- **Arcoíris:** azul, cian, verde, amarillo, rojo puros tienen Y = 0,072 → 0,787 → 0,715 → 0,928 → 0,213. El dato sube parejo y el claro-oscuro zigzaguea, así que la escala dibuja estructura propia (el paso amarillo→rojo parece una frontera). Prueba: ver la escala en gris de luminancia equivalente.
- Para dato continuo ordenado, una secuencial con claridad monótona; *cividis* es candidato razonable porque mantiene la progresión con y sin ciertas deficiencias cromáticas.

## 3. Espacios y gama

- **Modelo** = qué atributos se usan. **Espacio** = qué significan las coordenadas (primarios, blanco, función de transferencia). **Gama** = qué colores puede representar o reproducir. Un triplete sin espacio no es un color.
- sRGB, Display P3, Adobe RGB y ProPhoto son espacios RGB distintos: el mismo valor de canal da colores diferentes. El verde puro de P3 cae fuera de sRGB (≈ −0,225, 1,042, −0,079 en lineal), y recortar canales o mapear gama dan resultados distintos.
- **HSL/HSV no son perceptuales.** Azul `hsl(240 100% 50%)` y amarillo `hsl(60 100% 50%)` comparten L = 50 % y sus luminancias son 0,0722 y 0,9278 (grises `#4C4C4C` y `#F7F7F7`, contraste 8,00:1). Nunca uses la L de HSL como "claridad".
- Para diseñar claridad y croma: **OKLCH** (o LCh/HCL). El croma máximo disponible cambia con el matiz y la claridad: no todos los matices alcanzan la misma viveza a la misma L. El árbol de Munsell es la misma idea: no es un cilindro.
- Ojo con los nombres: *luminance* en HCL Wizard es claridad L*, no luminancia relativa Y. Conserva cada magnitud con su espacio.
- xy de CIE sirve para ubicar cromaticidad y dibujar gamas; distancias iguales ahí no son diferencias perceptivas iguales.
- **Impresión:** pantalla, prueba y pieza final se comparan con luz y papel controlados y con muestra física cuando el criterio es reproducir. El intento colorimétrico relativo adapta el blanco de cada medio; el absoluto simula el color del soporte (por ejemplo papel crema).

## 4. Armonías

- **La armonía depende de la rueda.** En RGB/CMY amarillo se opone a azul; en RYB, a violeta. "El complementario de X" exige decir en qué rueda.
- Familias: monocromática, análoga, complementaria, complementaria dividida, análoga complementaria, doble complementaria, tétrada (rectangular 60°/120° o cuadrada 90°), díada, tríada (120°).
- *Tint* aclara con blanco, *tone* agrega gris, *shade* oscurece con negro. Cálido/frío es comparativo y cambia con los vecinos.
- **El ángulo organiza; no mide.** Amarillo–verde y cian–azul están ambos a 60° en HSL; en OKLab distan 0,193 y 0,542 (2,8 veces). Usa el ángulo para construir y la distancia perceptual más el contexto para detectar parejas difíciles.
- **El área cambia la armonía.** La misma pareja complementaria se lee distinto si un color es fondo y el otro un punto. Fija la paleta y varía el reparto de áreas para ver qué pasa al primer plano.
- Dos colores pueden combinar bien y ser difíciles de identificar en símbolos pequeños: preferencia y discriminabilidad son criterios distintos.

## 5. Paletas según el dato

| El dato expresa | Paleta | Condición |
|---|---|---|
| Identidad (clases de peso comparable) | Cualitativa | Claridades parecidas para no sugerir rango; cada par crítico distinguible a tamaño real |
| Cantidad ordenada | Secuencial | Claridad monótona; debe leerse en gris |
| Signo y distancia a una referencia | Divergente | El neutro cae en la referencia y se sabe qué valor es |
| Ángulo, fase, hora | Cíclica | Los extremos se reencuentran (359° y 1° están a 2°) |

**El centro de una divergente es una decisión sobre qué se podrá comparar.** Con desviaciones entre −5 y +15:

- *Min–máx* `(x+5)/20`: el neutro cae en +5, no en 0. Punto medio falso con datos correctos.
- *Cero fijo simétrico* `0,5 + x/30`: ±5 quedan igual de intensos. Sirve para comparar magnitudes iguales.
- *Cero fijo con dos pendientes*: cada lado usa toda su mitad, pero un grado negativo pesa tres veces uno positivo. Solo si la pregunta es "qué proporción del tramo de su lado", y dejándolo dicho.

Mismo dato, dos preguntas: avance (0–100 %) pide secuencial; brecha frente a una meta pide divergente centrada en la meta y en puntos porcentuales. Con metas distintas por curso las dos lecturas pueden dar prioridades distintas. **Un dato ausente se muestra como ausente** (trama, "Sin datos"), nunca como cero ni como el color más claro.

Detalles que se olvidan:

- Además de centrar, compara dos desviaciones de igual magnitud en lados opuestos: si una domina por claridad o croma, ajusta ambas ramas.
- Se puede sacar un par categórico de una divergente omitiendo el neutro (`#D8B365` y `#5AB4AC` de BrBG).
- Fotocopia o gris: Set2 de tres clases da grises 177·171·160 (17 niveles entre extremos); YlGnBu da 241·190·121 (120 niveles). La segunda sobrevive al gris pero impone jerarquía: úsala si el orden es dato; si son identidades, conserva la cualitativa y añade tramas o rótulos.
- En animación o entre paneles, fija el dominio: un punto a 320 K está al 50 % con escala 300–340 y al 25 % con 310–350.
- Lectura de magnitud por color: hay tendencia a leer "más oscuro = más" y, si la escala sugiere opacidad, "más opaco = más"; en fondo oscuro compiten. Rotula los extremos.

## 6. Contraste y accesibilidad

Razón de contraste WCAG: `(Y_claro + 0,05) / (Y_oscuro + 0,05)`.

- Texto normal AA: **4,5:1**. Texto grande AA: 3:1. Partes gráficas necesarias y componentes (líneas, bordes, íconos): **3:1** contra lo adyacente.
- **El mismo color tiene varios contrastes según su papel.** Amarillo `#F8FE00`: 19,17:1 con texto negro, 1,10:1 como línea sobre blanco. Excelente fondo, pésima línea.
- **Negro o blanco siempre alcanza:** sobre cualquier fondo sólido, las dos razones multiplican 21, así que la mejor es ≥ √21 ≈ 4,58. Elegir por cálculo entre negro y blanco puros siempre pasa 4,5:1.
- **Que el texto pase no significa que los estados se distingan.** Textos de "correcta" e "incorrecta" con más de 6:1 sobre sus rellenos, y los rellenos entre sí 1,03:1 (`#F9F9F9` y `#F5F5F5` en gris). Lo que resuelve la identidad es el rótulo y la marca.
- **Mide el color entregado.** `#2563EB` sobre blanco: 5,17:1; mezclado al 50 % con blanco (`#92B1F5`): 2,14:1. Cerca del umbral, el redondeo a 8 bits puede mover el resultado de 4,49 a 4,51: deja margen.
- **No dependas solo del color** (WCAG 1.4.1): forma, rótulo, patrón o posición. El umbral de legibilidad de texto y la separación entre categorías son comprobaciones distintas.
- Pasteles como Peach Fuzz `#FFBE98` y Atomizer `#9AD4EA` son casi opuestos en matiz y casi iguales en luminancia (1,007:1 entre sí, ~1,6:1 sobre blanco): sirven de fondo con texto oscuro, no de línea sobre blanco.

**Estados de respuesta en una interfaz.** Selección, resultado y foco son tres señales y no deben pisarse:

- Elección: control nativo marcado + rótulo "Marcada".
- Tras comprobar: "Tu respuesta · Incorrecta" en la elegida y "Respuesta correcta" en la solución, cuyo control sigue vacío; si coinciden, "Tu respuesta · Correcta".
- Foco: anillo en el control accionable, separado unos píxeles para que se vea fondo entre el anillo y el borde (un anillo puede tener 7,55:1 contra el fondo y 1,18:1 contra el borde vecino).
- La corrección se anuncia como mensaje de estado sin mover el foco, y explica el cálculo ("3 × 7 + 1 = 22. Con 8 se obtiene 25").
- Prueba: mostrar una corrección ajena y preguntar por separado qué eligió y cuál era la solución; contar inversiones, también en gris y en ancho angosto.

## 7. Deficiencias cromáticas

- Protanopía, deuteranopía, tritanopía: conos L, M, S. También hay anomalías parciales y monocromatismo.
- Simular es necesario y no suficiente: mira las marcas que se tocan y da una señal redundante.
- **Cuando la simulación acerca dos colores, lo que salva es el claro-oscuro.** Dos cianes de una análoga (`#62F0E9`, `#59F896`) pasan de 0,120 a 0,019 en OKLab bajo tritanopía simulada, y sus luminancias son 0,708 y 0,715: no queda contraste de claridad que supla el matiz.
- No te quedes en protan y deutan: en el caso Vanitas, la paleta rosa–azul–amarillo pasó esas dos y cayó en tritanopía ya montada en el gráfico (rosa–amarillo de 0,118 a 0,060), mientras la rojo–verde–amarillo mantuvo 0,128 en su peor par.
- Simuladores distintos dan resultados distintos; al comparar dos evaluaciones, conserva modelo y condición y cambia una sola cosa.

## 8. Contexto: fondo, escala, luz, medio

- **Contraste simultáneo:** un gris sobre fondo oscuro parece más claro que el mismo sobre fondo claro; sobre naranja parece más frío, sobre cian más cálido. **Efecto de White:** con franjas la dirección se invierte respecto de lo que predice el borde. Prueba universal: llevar las muestras a un fondo común.
- **Lámpara y superficie se confunden:** la misma señal sale de luz cálida sobre material neutro que de luz neutra sobre material cálido. En fotografía y restauración: referencia neutra en la toma, balance y exposición registrados.
- **Par isoluminante:** naranja `#D45500` y azul `#007FDF` dan el mismo gris `#7D7D7D` (1,0005:1). En áreas grandes se distinguen; en bordes y líneas finas el matiz solo no alcanza, porque el detalle fino lo resuelve sobre todo la luminancia.
- **El tamaño es parte del color.** Un trazo de 2 mm ocupa 13,75 minutos de arco a 0,5 m y 1,72 a 4 m. Las diferencias medidas en parches grandes no describen puntos, líneas o bordes. En el sentido contrario, muestras grandes tienden a verse más claras y más vivas: una pared se prueba con muestra grande.
- **Luz ambiente:** con blanco 120 y negro 1 cd/m², el contraste físico cae de 120:1 a 60,5 · 11,8 · 4,84:1 con 1, 10 y 30 cd/m² reflejadas. El negro es lo primero que se pierde. Esto es luz física; la razón WCAG es otra magnitud.
- Para diagnosticar una proyección: primero pedir señalar el límite, luego cuál zona es mayor. Si falla el límite, ampliar sin tocar la escala y luego probar la luz. Si el límite se ve y la magnitud se invierte, rotular el extremo.

## 9. Atención

- **El color guía hacia un subconjunto; no identifica.** Buscar por un rasgo (naranja entre azules) casi no depende de cuántos elementos haya; buscar por conjunción (círculo naranja entre cuadrados naranjas y círculos azules) sí. El color reduce candidatos y otra señal verifica.
- Un color objetivo se encuentra mejor si puede separarse de los distractores "con una recta" en el espacio de color; si queda *entre* dos colores distractores, cuesta más aunque las distancias sean iguales. Que los distractores se parezcan entre sí también ayuda.
- **La consigna manda sobre la saliencia:** lo que se mira depende de lo que se busca. En un cartel, pregunta qué zona se mira al buscar el horario, no qué color "llama".
- **Mirar no es reconocer:** 20 de 24 radiólogos no reportaron una figura inesperada en la tomografía y 12 de esos 20 la habían mirado. Una fijación no garantiza identificación.
- **Lo raro se omite más:** con el objetivo presente en 50 %, 10 % y 1 % de los ensayos, las omisiones fueron ~7 %, 16 % y 30 %. Si lo que debe detectarse es infrecuente, prueba con esa prevalencia.
- **Encontrar no es leer la magnitud:** una barra naranja hace encontrar abril; comparar si llovió el doble requiere alturas desde una base común o números. Si el color marca un hito, una etiqueta dice por qué.
- En marcas densas, separar puede ayudar más que aumentar el contraste cromático (*crowding*).

## 10. Memoria y lenguaje

- **El color recordado tira hacia el prototipo de su categoría.** Dos tonos de la misma familia se recuerdan más juntos; dos a ambos lados de una frontera, más separados. La demora aumenta el sesgo.
- **El conocimiento del objeto tiñe lo visto:** una banana ajustada "a gris" queda algo azulada, opuesta a su amarillo típico.
- **El nombre comprime.** "Oliva" orienta; el código o la muestra física dice cuál variante. Para reproducir, muestra y candidatas juntas bajo la misma luz y fondo; para enseñar familias, nombres y práctica. Son dos tareas con dos medidas.
- Las categorías del idioma aceleran la discriminación rápida en la frontera (azul claro / azul oscuro en ruso); la ventaja se mantiene con carga espacial y desaparece con interferencia verbal. Usar el límite al elegir rápido y trazarlo cuando se pide son tareas distintas.
- Al medir errores de color, separa **desplazamiento** (promedio firmado) de **dispersión** (promedio absoluto): errores −6, −2, +2, +6 y +4, +4, +4, +4 tienen el mismo error absoluto y significan cosas opuestas. Revisa también si el selector recorta respuestas y qué ejemplos se mostraron antes: ambos crean sesgo sin que intervenga la memoria.

## 11. Herramientas del libro

| Herramienta | Para qué | Luego comprobar |
|---|---|---|
| Adobe Color | Rueda, extracción de imagen, revisión de deficiencias | Marcas y texto reales |
| Adobe Capture | Muestrear desde cámara, armonías | Encuadre y luz: lo pequeño no sale en el muestreo automático |
| COPASO | Muestreo manual, pixelado | El pixelado esconde el detalle chico |
| Paletton | Armonías en rueda RYB | Sus ángulos no son los de HSL |
| Viz Palette | Ver la paleta en barras, líneas, áreas | Fondo, tamaño y adyacencias definitivos |
| ColorBrewer | Elegir por tipo de dato, clases y soporte | Si la claridad implica un orden no deseado |
| HCL Wizard | Ajustar secuencial, divergente, cualitativa | Escalones y emulación |
| Data Color Picker | Escalas desde un color clave o dos extremos | Orden y significado del centro |

## Cálculo

Calcula siempre los pares en disputa; no cites un contraste de memoria. Estas funciones reproducen las cifras del cuaderno.

```python
import math
def dec(c): return c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4      # sRGB -> lineal
def enc(c):
    c = max(0, min(1, c)); return 12.92*c if c <= 0.0031308 else 1.055*c**(1/2.4)-0.055
def lin(h): h = h.lstrip('#'); return [dec(int(h[i:i+2], 16)/255) for i in (0, 2, 4)]
def hexl(l): return '#' + ''.join('%02X' % round(enc(c)*255) for c in l)
def Y(h): r, g, b = lin(h); return 0.2126*r + 0.7152*g + 0.0722*b            # luminancia relativa
def contraste(a, b): a, b = sorted((Y(a), Y(b))); return (b+0.05)/(a+0.05)   # razón WCAG
def gris(h): return hexl([Y(h)]*3)                                           # gris de luminancia equivalente
def mezcla(a, b, t=0.5): return hexl([x+(y-x)*t for x, y in zip(lin(a), lin(b))])  # en luz lineal
def oklab(l):
    r, g, b = l
    L = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    M = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    S = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    L, M, S = (math.copysign(abs(x)**(1/3), x) for x in (L, M, S))
    return [0.2104542553*L + 0.7936177850*M - 0.0040720468*S,
            1.9779984951*L - 2.4285922050*M + 0.4505937099*S,
            0.0259040371*L + 0.7827717662*M - 0.8086757660*S]
def dist(a, b): return math.dist(oklab(lin(a)), oklab(lin(b)))               # diferencia aproximada
CVD = {  # Machado et al. 2009, severidad 1,0, sobre RGB lineal
 'protan': [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
 'deutan': [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
 'tritan': [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]]}
def simular(h, tipo):
    l = lin(h); return hexl([sum(m*c for m, c in zip(fila, l)) for fila in CVD[tipo]])
```

Rutina para auditar una paleta: (1) `gris()` de cada color y mirar si el orden de claridad es el que el dato pide; (2) `contraste()` de cada color contra el fondo y contra el texto que lleva encima; (3) `dist()` entre todos los pares, antes y después de `simular()` en los tres tipos, y señalar el par más cercano; (4) repetir sobre el color realmente entregado si hay transparencias o mezclas. Como orientación, en los casos del cuaderno los pares por debajo de ~0,06 en OKLab simulado fueron los que dieron problemas y los de ~0,12 o más aguantaron; es una referencia de esos casos, no un umbral normativo.

## Cómo responder

- Empieza por la tarea de lectura y por el par que falla, con su cifra. Luego el cambio y la prueba que lo confirmaría.
- Da los colores como HEX (o `oklch()` si se diseñó ahí) y di en qué espacio y sobre qué fondo valen.
- Distingue el nivel de cada afirmación, como hace el cuaderno: **libro** (Rhyne), **ampliación** (literatura externa), **cálculo** (reproducible con las funciones), **ejemplo ilustrativo** (números inventados para enseñar, como las pendientes de búsqueda o el modelo de prototipo) e **hipótesis sin probar** (los ensayos propuestos con lectores, como leyenda frente a etiquetas directas). No presentes una hipótesis del cuaderno como resultado.
- No inventes citas ni cifras de estudios. Si hace falta una fuente que no está aquí, dilo o búscala.
- Si la pieza va a personas reales, propone la prueba mínima: misma pieza, una sola variable cambiada, pregunta concreta, errores antes que tiempos, orden alternado.

## Fuentes del cuaderno

Rhyne (2025), *Applying Color Theory to Digital Media and Visualization*, 2.ª ed. · W3C: CSS Color 4 y 5, WCAG 2.2 (1.4.1, 1.4.3, 1.4.11, 2.4.7, 2.4.13, 4.1.3), luminancia relativa · Ottosson (OKLab) · Machado, Oliveira y Fernandes 2009 · Crameri et al. 2020 (arcoíris) · Núñez et al. 2018 (cividis) · Harrower y Brewer 2003 (ColorBrewer) · Moreland 2009 (divergentes) · Gramazio et al. 2017 (Colorgorical) · Hattab, Rhyne y Heider 2020 · Albers, *Interaction of Color* · White 1979 · Monnier y Shevell 2003 · Foster 2011 (constancia) · Lafer-Sousa et al. 2015 (*The Dress*) · Mullen 1985 · CIE 208 (tamaño) y CIE 248 (CIECAM16) · Szafir 2018 (marcas) · Schloss et al. 2019 · Treisman y Gelade 1980 · Wolfe 2021 (Guided Search) · D'Zmura 1991; Bauer et al. 1999; Duncan y Humphreys 1989 · Drew, Võ y Wolfe 2013 · Wolfe, Horowitz y Kenner 2005 · Pelli y Tillman 2008 · Cleveland y McGill 1984 · Heer y Robertson 2007 · Hansen et al. 2006; Witzel et al. 2018 · Bae et al. 2015 · Winawer et al. 2007 · Gibson et al. 2017 · Allred y Olkkonen 2015; Olkkonen et al. 2014 · Cibelli et al. 2016.