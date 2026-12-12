# sh03 V4 · auditoría de color (2026-12-12)

Pedido de Karma: «haz una auditoría con el skill del color, porque creo que podemos resaltar algunas cosas que sean más
importantes». Skills: `teoria-del-color` y `estructura-visual-motion`. Material: el render `out/shorts/ep1/ep1_sh03_v4.mp4`
(176 s, 540 × 960), la voz por palabra (`voz/palabras.json`) y el código de `src/shorts/animatic/sh03v3/`.

Etiquetas: **medido** (calculado con los HEX del código o sobre los píxeles del render), **observado** (visto en los cuadros),
**inferido** (consecuencia razonada, sin prueba con espectadores).

## 0. Veredicto

- **¿Se entiende lo importante?** Casi siempre sí. El short es una escala de valor (tinta, ocre, luz) y casi no usa el matiz:
  quien cobra en tinta y quien paga en luz da 12,84:1 y sobrevive al gris y a la deuteranopía porque es valor, no color
  (**medido**). Las cifras van en tiras de luz con letra de tinta (12,84:1).
- **¿El acento está donde importa?** No del todo. Hubo tres fallas, las tres corregidas en código (§2): la bandera gastaba el
  rojo más fuerte del short antes del golpe; en «4 a 9 pesos al año» el ojo iba al brazo del que paga, no a la cifra; y el rojo
  de R7 se perdía sobre el traje negro.

## 1. Cómo se midió

1. Cuadros: uno cada 2 s (88) y 26 en los beats que la voz marca como importantes (5,5 · 6,5 · 8 · 42,5 · 43,5 · 46,5 · 48,5 ·
   54 · 55,5 · 125 · 126,5 · 165,5 · 173,5 · 175,5 s…), sacados con ffmpeg del render.
2. Pares de color: luminancia relativa Y, razón WCAG, distancia OKLab y simulación de protan/deutan/tritan (Machado 2009), con
   las funciones del skill `teoria-del-color`.
3. Dónde va el ojo (aproximación, **medido**): mapa centro-entorno de claridad L* (desenfoque gaussiano de 3 px menos el de
   45 px, valor absoluto) sobre cada cuadro; se toma el 2 % de píxeles más contrastados («pico») y se cuenta qué parte cae en
   la caja de cada elemento. Es una medida de contraste de valor, no de atención real; la prueba con una persona queda pendiente.
4. Gris: el cuadro convertido a gris de luminancia equivalente (no promedio de canales).

### La paleta, medida

| Color | HEX | Y | contra ocre | contra luz | contra tinta |
|---|---|---|---|---|---|
| tinta | `#2A231C` | 0,018 | 6,76 | 12,84 | — |
| luz | `#F1E9DA` | 0,820 | 1,90 | — | 12,84 |
| papel | `#E0D7C7` | 0,686 | 1,61 | 1,18 | 10,85 |
| ocre (fondo) | `#C2A878` | 0,408 | — | 1,90 | 6,76 |
| sombra | `#6B5646` | 0,102 | 3,01 | 5,72 | 2,25 |
| rojo | `#B3261E` | 0,111 | 2,85 | 5,42 | **2,37** |
| camino | `#DFD0B5` | 0,641 | 1,51 | 1,26 | 10,20 |

En gris, el rojo (`#5D5D5D`) tiene el mismo valor que la sombra (`#5A5A5A`): el rojo solo destaca por su croma o por lo que
tiene alrededor (**medido**). Por eso el golpe lleva orla de luz.

## 2. Hallazgos y arreglos

| # | Momento | Qué falló (medida) | Arreglo | Después (medida) |
|---|---|---|---|---|
| H1 | Q8 · «de 4 a 9 pesos al año» (41,7–43,3 s) | La manga y la chuspa del que paga, luz sobre campo, tenían el **42 %** del pico de contraste (c. 1295) y el **48 %** (c. 1320); la palma con las monedas, 9 % y 16 %. El brazo ya había hecho su acción y seguía siendo lo más fuerte del cuadro (**medido**). | Cuando cae la cuarta moneda, el que ya pagó baja a opacidad 0,5 en 12 cuadros (`PlanosB3B4.tsx`, Q8). Sigue claro («claro quien paga»); no cambia ningún tiempo. | Brazo 0 % del pico; monedas en la palma **17 %** (c. 1295) y **26 %** (c. 1320) (**medido**). |
| H2 | R7 · «no se le conoce ningún robo» (≈ 165–166 s) | El arco rojo y el punto van del libro al pecho del corregidor, sobre su traje negro: rojo contra tinta **2,37:1**, bajo el 3:1 de parte gráfica; en protanopía simulada **1,77:1** (casi desaparece) (**medido**). | Orla de luz bajo el arco (15 px) y bajo el punto (r 14), como ya tenía el golpe de B9B10 (`PlanosB11B12.tsx`, R7). | Rojo contra la orla **5,42:1**; en protan 7,3:1 (**medido**). |
| H3 | R5 · la nave con la Cruz de Borgoña (≈ 64–67 s) | El aspa (rojo pleno) sobre un blanco `#FBF8F1` fuera de paleta daba **6,16:1**, más que el rojo del golpe sobre la página (5,42:1); la tela era lo más claro del short (Y 0,94). El acento más fuerte aparecía 57 s antes del pico, en un dato secundario («hijos de españoles»), y la excepción de paleta no estaba declarada (**medido**, **observado**). | Aspa en `#B8543E` (el rojo del canal con 35 % de ocre: croma OKLCH 0,135 contra 0,178), tela en `TINTA.luz` (`PlanosB5B6.tsx`, `ROJO_BANDERA`). Excepción declarada en `biblia.md` (Estructura visual · Excepciones de paleta). | Aspa contra tela **3,98:1** (≥ 3:1 de parte gráfica); en deutan, distancia OKLab aspa–tela 0,366 (sigue legible) (**medido**). El golpe vuelve a ser el rojo más fuerte (**inferido**). |

Hoja: `color_antes_despues.jpg` (antes = cuadro del render v4; después = still del código nuevo; a la derecha, los dos en gris de
luminancia). En gris, H1 se lee igual que en color (el arreglo es de valor); H2 se ve en gris como un trazo medio con borde claro
sobre negro; H3 en gris casi no cambia (el arreglo es de croma, a propósito) (**observado**).

## 3. Lo que funciona (no tocar)

- **El precio en el sillón** (P2, 5–8 s): la etiqueta «250 000 pesos» en luz sobre el sitial negro tiene el 16 % del pico con
  8 % del área; compite con la bolsa (36 %), que es la acción del momento («paga… pesos») (**medido**). Correcto.
- **El remate** (R10, 172–176 s): la etiqueta y la conversión tienen el **17,7 %** del pico con el 5,6 % del área; el respaldo
  claro del sillón, el doble de área, solo el 3,4 % (**medido**). La cifra manda.
- **«alguien se quedaba con una parte»** (Q13b, 55 s): la cinta de plata y el camino casi tienen el mismo valor (1,26:1), pero
  el contorno de tinta de la cinta los separa (10,2:1) y la rama que se desvía tiene el **47 %** del pico (**medido**).
- **El golpe** (B9B10, 124–127 s): único rojo pleno con orla; rojo sobre la página 5,42:1, en deutan 4,64:1 (**medido**).
- **La nota del asterisco** (banda de papel al 94 %): letra de tinta a 10,55:1 sobre ocre y 9,74:1 sobre el sillón (**medido**).
- **Rótulos**: todos tinta sobre luz (12,84:1); los de segunda línea en sombra sobre luz o papel, 5,72:1 y 4,83:1 (**medido**).
  El rótulo velado de R9 baja a 2,52:1 mientras sale del velo: es transición, no lectura (**medido**).
- **Daltonismo**: fuera del rojo, nada depende del matiz; la regla negro/claro es de valor y sobrevive a protan, deutan y tritan
  (**inferido** de las Y; los pares de la paleta medidos arriba).

## 4. Para que decida Karma

1. **La bandera** (H3): se bajó el croma del aspa y la tela pasó a luz. Si quieres el rojo pleno de la Cruz de Borgoña, basta
   cambiar `ROJO_BANDERA` por `TINTA.rojo`; la excepción ya está declarada igual.
2. **Los soles** (R10): «≈ S/ 31 millones», la cifra que más le dice a un peruano, va al final de la nota chica (40 px de lienzo,
   20 px en pantalla) y tiene 0 % del pico (**medido**). Propuesta: pasarla a la tira de la conversión, bajo «≈ US$ 9 millones*».
   No lo hice: es cambio de texto y de composición, no de color.
3. **Rótulo de la cifra en Q8**: aun con el brazo atenuado, el rótulo «4 a 9 pesos al año» tiene 0 % del pico (letra de 26 px en
   pantalla) (**medido**). Si se quiere más, la salida es tamaño (de 52 a 64), no color.
4. **Prueba con una persona** (pendiente): mostrar 42–44 s y 172–176 s sin sonido y preguntar «¿qué número viste?»; antes y
   después, en orden alternado.

## 5. Comprobación

`npx tsc --noEmit` sin errores; `npm run reglas`: 246 archivos sin violaciones. Stills con `npx remotion still animatic-sh03-v3`
en los cuadros 1295, 1320, 1990 y 4999 (los cuadros del render v4 coinciden a la vista con los stills salvo lo cambiado,
**observado**). No se tocaron tiempos, beats ni sonido.
