# De dónde sale cada regla

Léelo antes de afirmar que algo «está demostrado», al responder una objeción o al diseñar una prueba con lectores.

## Tres clases de fuente, tres clases de afirmación

| Clase | Qué responde | Cómo se cita |
|---|---|---|
| Norma o convención (WCAG, RAE/Fundéu, notas de composición del W3C, NIST) | qué hay que cumplir en un contexto | «la norma pide…» |
| Investigación (experimentos, metaanálisis) | qué pasó cuando ciertas personas hicieron cierta tarea | «en ese estudio…», con la tarea medida |
| Oficio y archivo (USWDS, GOV.UK, Adobe, Butterick, piezas históricas) | un punto de partida que se ensaya en la pieza real | «como primera prueba…» |

Antes de trasladar una regla a otro trabajo, di qué clase de fuente la sostiene y en qué condiciones se aplicó.
Un requisito de accesibilidad no es un hallazgo sobre comodidad, y la decisión de un editor no es una norma.

## Lo que midieron los estudios del cuaderno

**Remates y lectura — Arditi y Cho (2005).** Letras construidas para variar solo el tamaño del remate; midieron umbral
de reconocimiento y velocidad de lectura. Los remates no dieron ventaja significativa de velocidad. → No elijas
«serif para leer, sans para pantalla» por principio: compara párrafos a tamaño aparente parecido en el soporte final.

**Tamaño aparente — Legge y Bigelow (2011).** El cuerpo nominal no predice el tamaño visto; importa la altura de x y la
distancia de lectura. → Iguala altura de x al comparar familias.

**Cambio de estilo — Dyson y Beier (2016).** Palabras mostradas brevemente con estilos alternados: pasar de redonda a
cursiva perturbó menos la identificación que introducir negrita o una variante más ancha. → Cursiva para el matiz
dentro de la frase; negrita para lo que debe encontrarse al hojear. Tarea breve: en lectura larga, vuelve a probar.

**Longitud de renglón — Dyson y Kipping (1998).** En pantalla, renglones de 100 caracteres se leyeron más deprisa que
los de 25, con comprensión parecida; la gente prefirió los intermedios, de unos 55. → Velocidad, comprensión y
preferencia son resultados distintos y pueden contradecirse. Decide cuál pesa en tu pieza.

**Resaltado — Ponce, Mayer y Méndez (2022), 36 artículos.** Cuando el docente resalta, mejoran en promedio memoria y
comprensión; cuando resalta el estudiante, mejora la memoria y la comprensión queda incierta. → El resaltado lo
elige quien sabe qué pregunta debe contestar el pasaje.

**Cuánto subrayar — Lorch y colaboradores (1995).** Las afirmaciones subrayadas se recordaron mejor; la ventaja
desapareció al subrayar también la mitad de las demás oraciones. → Si todo un párrafo pide negrita, dale un
encabezado y reserva el peso para la condición que podría pasarse por alto.

**Señalización — Fiorella y Mayer (2021).** Destacar la relación que hay que aprender, junto al gráfico que la muestra,
sirve a la aplicación; destacar el término sirve a la búsqueda. → Decide qué hará el lector después de leer.

**Letra difícil — Weissgerber, Brunmair y Rummer (2021).** Los resultados sobre «disfluencia» son contradictorios y un
metaanálisis previo tenía errores de cálculo. → No dificultes la lectura para «mejorar el recuerdo». El esfuerzo
debe recaer en el problema, no en descifrar los trazos.

**Tono de la letra — Hazlett y colaboradores.** Con exposiciones breves, la gente juzgó más deprisa una palabra cuando
la impresión de la letra concordaba con su significado, y la tipografía influyó en el tono percibido de una página.
→ La letra comunica tono a primera vista.

**Empatía — Shen y colaboradores (140 personas).** Trasladar rasgos de la voz y la emoción a la presentación de
relatos no produjo diferencias de empatía distinguibles del azar. → Reconocer un tono no es sentirlo. No prometas
que una tipografía «genera empatía».

**Diferenciación — Moys (2013).** En maquetas de revista, la diferenciación tipográfica intensa se asoció con una
página llamativa, fácil de hojear y de tono sensacionalista; la moderada, con lectura detenida. → Calibra cuánto
contraste entre niveles conviene al tono de una página informativa.

## Hallazgos añadidos desde los casos prácticos

El detalle y las fuentes están en `casos-practicos.md`. En una línea cada uno:
- **Interletrado y dislexia (Zorzi et al., 2012)**: más espacio entre letras mejoró la lectura de niños con dislexia;
  en adultos expertos, el espaciado normal es el óptimo. Las fuentes «para dislexia» no mostraron efecto propio.
- **Clearview (FHWA, 2016)**: la ventaja inicial de una fuente se debía en parte al material y al tamaño; no se
  sostuvo en otras condiciones.
- **Letras altas (FDA/ISMP)**: recurso recomendado por norma, con evidencia mixta sobre su eficacia.
- **Precio sin símbolo (Cornell, 2009)**: un restaurante, 201 comensales, efecto de un 8 %; no generalizable sin probar.
- **Miniaturas**: pautas de oficio y de herramientas comerciales, no experimentos.

## Cómo probar con personas

Qué medir según lo que necesitas que ocurra:
- **Búsqueda**: pide que señalen dónde está el dato. Registra tiempo y acierto al primer intento.
- **Comprensión**: retira el texto y pide que expliquen la relación con sus palabras.
- **Transferencia**: entrega un caso nuevo con otras condiciones y pide resolverlo.
- **Experiencia**: pregunta dónde perdieron el renglón o tuvieron que acercarse. Regístrala aparte del desempeño.
- **Tono**: sin nombrar tu intención, pregunta qué palabra vieron primero y cómo imaginan a quien habla.

Para comparar dos diseños sin enseñar la respuesta dos veces:
1. Prepara dos pasajes de dificultad y extensión parecidas y compón cada uno en ambos diseños.
2. Cambia una sola variable (si pruebas el interlineado, misma familia, cuerpo, anchura y redacción).
3. Reparte las cuatro secuencias posibles: cada persona lee ambos pasajes una vez y ve ambos diseños, alternando el
   orden y la combinación de pasaje y diseño.
4. Decide antes qué resultado pesa más. Si los resultados se contradicen, informa de la diferencia sin promediarla.

Pruebas de un minuto, sin lectores:
- Miniatura durante tres segundos: ¿qué palabras sobreviven?
- Ojos entornados: ¿qué masa domina y merece ese puesto?
- Leer seguidos todos los fragmentos en negrita: ¿prometen algo que el texto limita o desmiente?
- Tapar un elemento (borde, adorno, imagen): ¿cuánto de la agrupación ya daban el espacio y el tamaño?
- Titular y promesa: ¿qué promete el titular y qué pasaje sostiene esa promesa?

## Sobre el OCR como instrumento

En el cuaderno se usó un reconocimiento automático para cotejar las láminas y las familias. Sirve para localizar
dónde una forma es ambigua (I/1, O/0, m/rn, R/P, s larga/f, palabras abiertas por el interletrado) y para ver que
una transcripción lineal pierde marcos, filetes y pesos. No mide la dificultad de una persona, y un mismo fallo
puede deberse a varias condiciones de la muestra a la vez.
