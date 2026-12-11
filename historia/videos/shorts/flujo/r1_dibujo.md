# Flujo de los shorts · ronda 1 · silla DIBUJO

2026-12-11. Skills cargados con la herramienta Skill: `arte-generativo-svg`, `arte-vectorial`, `alineacion-visual` y
`teoria-del-color`. Leí `FLUJO_SHORTS.md`, `SKILLS_SHORTS.md`, `ep1/PROTOCOLO_MESA.md`, los dos informes del S6, el arbitraje de la
muestra 2, las tres auditorías del S6 v3 y el inventario.

## 1. Cómo trabaja un ilustrador o un motion designer de verdad

No dibuja al final un guion cerrado. Trabaja en paralelo con el guion y sube de fidelidad solo cuando la decisión anterior quedó firme:

- **Afirmación antes que dibujo.** Según el skill, «un tema no es una idea»: cada plano necesita una frase de 25 palabras o menos con una relación, y «la composición afirma».
- **Miniaturas en silueta.** Hace 6 conceptos que sean relaciones distintas, sin juzgarlos mientras los genera. Después los evalúa en otra etapa por claridad y por pertinencia.
- **Hoja de modelo y cuadros de estilo** al tamaño final, antes de construir. En animación, el *model sheet* fija la silueta, la luz y los grosores de cada objeto para toda la serie.
- **Revisión al tamaño final.** Aquí es un celular de 360 px y en grises.
- **Corrección dirigida.** Ante un fallo vuelve a «la decisión más pequeña capaz de resolverlo», y prueba una hipótesis por ronda.

## 2. Por qué el flujo lineal falla en mi parte (comprobado en el S6)

| Qué pasó | Por qué lo causa la secuencia |
|---|---|
| El guion se aprobó sin ver una imagen, y en la mesa mi silla solo respondía «¿se puede dibujar?» | El dibujo no pudo proponer la otra mitad de la afirmación («la imagen no repite el título: le suma»). Por eso el guion cargó todo en la voz y en los rótulos |
| Se dibujó sin saber el tiempo: piezas de 150 a 260 px, rayado de 2 px que desaparece y planos de 1,5 s con detalle que nadie alcanza a leer | El nivel de detalle depende del tiempo en pantalla y de la escala, y los dos se conocieron recién en el render |
| Hubo dos lenguajes en un mismo cuadro: el grabado de R2 y el pictograma de 6 px | Nadie puso una pieza de tinta junto a su lámina hasta la auditoría |
| El constructor no cargó los skills de dibujo y salió un boceto: un grosor, dos valores, sin luz ni `FiltroTinta` | El estándar de acabado se escribió después, en `S06v3_svg.md`, y no antes de construir |
| El zoom-out del golpe achica la pérdida | La composición afirmó lo contrario del guion, y eso solo se ve con imagen y tiempo juntos |

## 3. Qué necesito, de quién, cuándo y qué entrego

**Necesito:**

| De | Qué | Cuándo | Formato |
|---|---|---|---|
| Dirección | Afirmación e intensidad de cada plano | Vuelta 1 | Una fila por plano en la biblia |
| Texto | La frase de voz de cada plano, en borrador | Vuelta 1 | La misma fila |
| Sonido (voz temporal) | Duración de cada plano ±10 % | Vuelta 2 | Animatic con tiempos |
| Alineación | Rejilla 9:16, zona útil y bbox de cada plano | Vuelta 1 (una vez por serie) | `REJILLA` en `paleta.ts` |
| Color | Paleta con su luminancia, el acento y el papel entregado (#E0D7C7) | Vuelta 0 | `TINTA` en `paleta.ts`, con los valores L medidos |
| Inventario | La lámina de R2 que es pariente de cada objeto | Vuelta 1 | Ruta en la biblia |

**Entrego:**

- **Miniaturas** en silueta gris a 360 px, con la frase de lo que afirma cada una.
- **Hoja de modelo de la serie**: silueta, 3 grosores (8, 4 y 2–3 px), 3 valores, luz arriba a la izquierda y sombra de contacto.
- **Cuadros de estilo** con su hoja de jerarquía (normal, 64 px, grises y sin detalle).
- **Piezas como componentes** en `src/shorts/tinta/`, con semilla y 0 avisos en la auditoría de puntos.

## 4. Artefacto compartido

**La biblia del short**: una tabla que todos editan, con una fila por plano y estas columnas: afirmación · frase de voz ·
duración (sale del animatic) · dominante y su escala en px · pieza y su lámina pariente · tono e intensidad · sonido ·
fidelidad actual (palabra → miniatura → animatic → estilo → final).

**El animatic** (las miniaturas puestas en el tiempo de la voz temporal) es el objeto común que todos revisan juntos. La biblia dice qué se quiere y el animatic muestra qué pasa.

Por serie hay además **una hoja de estilo de tinta**, que se hace una sola vez y es la que firma Karma.

## 5. Ciclos, puertas y dónde intervengo

- **Vuelta 0 (una vez por serie): estilo.**
  - Hago una pieza (la piña) con el estándar completo, puesta junto a su lámina de R2.
  - **Puerta:** Karma responde «¿parece del mismo libro?». Sin ese sí, no se dibuja nada más.
- **Vuelta 1: palabras y miniaturas, con el guion en borrador.**
  - Hago 6 conceptos en silueta para los 3 planos que cargan el short: portada, proceso y golpe.
  - Tengo voto sobre la pertinencia: si la composición afirma otra cosa, lo digo con la frase de lo que se ve.
  - Y propongo qué puede decir la imagen para que la voz no lo diga.
  - **Puerta:** el director elige con una tabla de concepto → claridad → pertinencia.
- **Vuelta 2: animatic con voz temporal.**
  - Pongo las miniaturas elegidas en el tiempo de la voz.
  - Compruebo tres cosas: que cada dominante mida 350 px o más en cercanía, que lo que dura menos de 2 s se lea en silueta y que la cámara revele en vez de solo trasladar.
  - **Puerta:** la mesa revisa el mismo animatic y decide el director. El guion se puede reescribir aquí, porque todavía es barato.
- **Vuelta 3: cuadros de estilo.**
  - Hago 2 o 3 cuadros con el acabado final, a 360 px y en grises.
  - Compruebo que el acento esté a 40/255 o más de su vecino.
  - **Puerta:** aprobación C.
- **Vuelta 4: muestra.**
  - El constructor usa mis piezas y carga mis skills.
  - Audito con la lista del skill, una hipótesis por ronda y comparando siempre con la versión anterior.

**Voz temporal:** para mí basta la del banco o una TTS barata. Lo que necesito es la duración. Si la voz definitiva corre algún plano más de un 10 %, vuelvo a revisar ese plano en el animatic.

**Regla de retroceso:** ante un fallo se vuelve a la vuelta más baja que lo resuelve. Si es la pertinencia, a la 1. Si es la escala, a la 2. Si es el acabado, a la 3.

## 6. Qué ve Karma y cuándo

1. **Vuelta 0:** una pieza de tinta junto a su lámina de R2, al tamaño del celular. Es una sola pregunta: ¿el estilo es el del canal?
2. **Fin de la vuelta 2:** el animatic con voz temporal y la biblia al lado. Es la primera vez que ve el short entero, antes de que se dibuje en serio.
3. **Vuelta 3:** 2 o 3 cuadros de estilo en pantalla de celular.
4. **Vuelta 4:** la muestra.

Las auditorías internas y las 6 miniaturas descartadas quedan guardadas como evidencia, pero no se le muestran salvo que las pida.
