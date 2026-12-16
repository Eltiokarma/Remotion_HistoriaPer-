# Flujo de los shorts · ronda 1 · silla DIBUJO

2026-12-11. Skills cargados: `arte-generativo-svg`, `arte-vectorial`, `alineacion-visual` y `teoria-del-color`.

## 1. Cómo trabaja un ilustrador o un motion designer

Dibuja en paralelo con el guion, no al final de un guion ya cerrado. Sube de fidelidad cuando la decisión anterior quedó firme:

- **Primero, la afirmación.** Para el skill, «un tema no es una idea»: cada plano necesita una frase de 25 palabras o menos con una relación.
- **Después, las miniaturas.** Hace 6 conceptos en silueta que sean relaciones distintas, sin juzgarlos mientras los hace. Los evalúa en otra etapa, por claridad y por pertinencia.
- **Antes de construir**, la hoja de modelo y los cuadros de estilo, al tamaño final: 360 px y en grises.
- **Ante un fallo**, vuelve a «la decisión más pequeña capaz de resolverlo», con una hipótesis por ronda.

## 2. Por qué el flujo lineal falla en mi parte (comprobado en el S6)

- **El guion se aprobó sin imágenes.** Mi silla solo podía responder «¿se puede dibujar?». La imagen no pudo aportar la otra mitad de la afirmación, y la voz y los rótulos cargaron con todo.
- **Se dibujó sin saber el tiempo ni la escala.** Salieron piezas de 150 a 260 px, un rayado de 2 px que desaparece y planos de 1,5 s con un detalle que nadie alcanza a leer.
- **Nadie puso la tinta junto a su lámina de R2.** Por eso convivieron dos lenguajes en el mismo cuadro: el grabado y el pictograma de 6 px.
- **El estándar de acabado se escribió después de construir.** El constructor no cargó los skills de dibujo y salió un boceto: un solo grosor, dos valores, sin luz.
- **El zoom-out del golpe achicó la pérdida.** La composición afirmó lo contrario del guion, y eso solo se ve con la imagen y el tiempo juntos.

## 3. Qué necesito y qué entrego

| De | Qué | Cuándo |
|---|---|---|
| Dirección | La afirmación y la intensidad de cada plano | Vuelta 1 |
| Texto | La frase de voz de cada plano, en borrador | Vuelta 1 |
| Sonido | La duración de cada plano, ±10 %, con voz temporal | Vuelta 2 |
| Alineación | La rejilla 9:16 y la zona útil (`REJILLA`) | Una vez por serie |
| Color | La paleta con su luminancia, el acento y el papel entregado, #E0D7C7 (`TINTA`) | Vuelta 0 |
| Inventario | La lámina de R2 pariente de cada objeto | Vuelta 1 |

**Entrego:**

- Miniaturas en silueta gris a 360 px.
- La **hoja de modelo de la serie**: 3 grosores (8, 4 y 2–3 px), 3 valores, una luz arriba a la izquierda y sombra de contacto.
- Cuadros de estilo con su hoja de jerarquía: normal, 64 px, grises y sin detalle.
- Las piezas como componentes en `src/shorts/tinta/`, con semilla y 0 avisos en la auditoría de puntos.

## 4. El artefacto compartido

- **La biblia del short.** Tiene una fila por plano con estas columnas: afirmación, frase de voz, duración, dominante y su tamaño en px, pieza y lámina pariente, intensidad, sonido y fidelidad actual (palabra, miniatura, animatic, estilo o final).
- **El animatic.** Son las miniaturas puestas sobre el tiempo de la voz temporal, y es lo que la mesa revisa junta.
- **La hoja de estilo de tinta.** Se hace una vez por serie.

## 5. Las vueltas, sus puertas y dónde intervengo

- **Vuelta 0, una vez por serie.**
  - Dibujo una pieza con el estándar completo y la pongo junto a su lámina de R2.
  - Puerta: Karma responde «¿parece del mismo libro?».
- **Vuelta 1, con el guion en borrador.**
  - Hago 6 conceptos en silueta para los 3 planos que cargan el short: la portada, el proceso y el golpe.
  - Tengo voto sobre la pertinencia y propongo qué puede decir la imagen para que no lo diga la voz.
  - Puerta: elige el director, con una tabla de concepto, claridad, pertinencia y veredicto.
- **Vuelta 2, el animatic.**
  - Compruebo que el dominante mida 350 px o más, que lo que dura menos de 2 s se lea en silueta y que la cámara revele en vez de solo trasladar.
  - Puerta: la mesa revisa el mismo animatic y decide el director.
- **Vuelta 3, los cuadros de estilo.**
  - Hago 2 o 3 a 360 px y en grises, con el acento a 40/255 o más de su vecino.
  - Puerta: aprobación C.
- **Vuelta 4, la muestra.**
  - El constructor usa mis piezas y carga mis skills.
  - Audito con la lista del skill, una hipótesis por ronda.

**La voz temporal** puede ser la del banco o una TTS barata, porque de ella solo necesito la duración. Si la voz definitiva corre un plano más de un 10 %, reviso ese plano en el animatic.

**Al retroceder**, se vuelve a la vuelta más baja que resuelve el fallo: la 1 si es de pertinencia, la 2 si es de escala, la 3 si es de acabado.

## 6. Qué ve Karma y cuándo

1. En la vuelta 0, una pieza de tinta junto a su lámina, al tamaño del celular.
2. Al terminar la vuelta 2, el animatic con la biblia. Es la primera vez que ve el short entero.
3. En la vuelta 3, 2 o 3 cuadros de estilo en el celular.
4. En la vuelta 4, la muestra.

Lo descartado se guarda como evidencia.
