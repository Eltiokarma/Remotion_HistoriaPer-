# Revisión del manuscrito v4 · Ep. 1 «La plata y el mercurio» · 1 de diciembre de 2026

Paso 2b de `../DIRECCION_EXPEDIENTE.md` §18. Sobre `guion-v3.md` (el del animatic A3), con el encargo de §17. Se escribieron `guion-v4.md`, `linea.json`, `planos_v4.md`, `tomas_v4.md`, `pendientes_reparto_v4.md` y la sección «Manuscrito v4» de `fuentes.md`. **No se generó voz ni imagen, no se tocó nada fuera de esta carpeta y no hay commit.** Skills: `direccion-historia`, `escribidor-escribano`, `experto-youtube` y `estructura-visual-motion`.

## 1. Qué se corrigió y por qué

### 1.1 La explicación que faltaba (ESC 5)

El A3 decía: «Al fundir la plata en barras selladas, se le pagaba al rey la quinta parte: el quinto real. La plata que no pasaba por esa fundición quedaba como plata piña: sin sellar y sin quintar. Con ella, los comerciantes de Lima pagaban el contrabando.» Tres fallas, en este orden de gravedad:

1. **Definía la piña por lo que no tenía** (sello, quinto) y nunca decía qué era. El espectador se quedaba con un nombre.
2. **Usaba «quintar» sin presentarlo**, pegado a «quinto» como si fueran lo mismo.
3. **Decía algo que el libro no dice**: que los comerciantes de Lima pagaban con piña. El libro dice que la piña era «el medio preferido» para pagar el contrabando y que los comerciantes de Lima eran sus «principales beneficiarios» (pp. 92-93). Es un hallazgo de la escala 1 del Escribano (la verdad), de gravedad media: no cambiaba el fondo, pero atribuía un acto.

La v4 cuenta el mecanismo en cuatro pasos, cada uno con su imagen: para qué sirve el mercurio (se pega a la plata), qué es la piña (lo que queda al calentar la pasta; el mercurio se va en vapor y una parte se recoge), qué es quintar (fundir, dar al rey una parte de cinco, recibir el sello) y dónde entra el fraude (el mercurio desviado hace piñas que no figuran en ningún libro y con las que se paga el contrabando). El rey pierde dos veces, y ahora se entiende por qué.

De dónde sale cada cosa: Quiroz da la definición fiscal y el fraude (pp. 59, 84, 86, 92-93, 122) y una pieza que no estaba en el guion, **el edicto de La Serna de 1824** (p. 129, n. 2), que habla de «las leyes que prohíben el comercio de ellos antes de estar quintados»: de ahí sale «la ley prohibía vender la plata antes de quintarla». Quiroz **no describe** la amalgamación: la forma de la piña y la destilación salen del *Diccionario de la lengua española* («masa esponjosa de plata, de forma cónica, que queda en los moldes, donde se destila en los hornos la pella»). Dos detalles no tienen todavía página: que la pasta se exprimía en un paño y que el mercurio se recuperaba en parte. Están marcados (§4).

### 1.2 Las demás explicaciones

Revisadas una por una (tabla «Revisión de las explicaciones» del guion). Se entienden: cargo venal, premio, tributo, doble cuenta, reparto, mita, juicio de residencia, veedor, fiador, visitador, intendente, PBI y crédito público. Queda a medias el **contrabando** de la ESC 3 («contra un decreto del rey»: no dice qué prohibía). No se le sumó voz porque la página que lo explica (p. 93) no está en el repositorio; va como duda.

### 1.3 La voz que cambia

Tres tomas: s00 (una frase), s05 (se reescribe) y s10 (dos frases). Las otras ocho, iguales. Detalle en `tomas_v4.md`.

- **s00:** «Con este caso empieza el primer capítulo del libro de Alfonso Quiroz, Historia de la corrupción en el Perú.» Recoge la última frase del Prólogo («El libro empieza en Huancavelica…») y, para quien no vio el Prólogo, dice de dónde sale todo antes de que aparezca el corcho. Va después del gancho y de la pregunta: los primeros diez segundos quedan como estaban.
- **s10:** «Y la plata piña siguió saliendo a escondidas, ahora en barcos de guerra británicos. Falta saber quién pagó la guerra de la independencia, y a dónde fue a parar la plata.» Cierra el hilo de la ESC 5 con un dato del libro (p. 141) y deja una pregunta que el Ep. 2 contesta. No repite la pregunta del gancho del Ep. 2 («¿Cómo nace endeudado un país que acaba de liberarse?»): la prepara.

### 1.4 La línea de tiempo

`linea.json`: 6 tramos y 50 hitos, de 1560 a 1826. Cada hito tiene su frase exacta de la voz (comprobado por programa: las 50 anclas están en `guion-v4.md`), su carril y su página. **El orden de las escenas no cambia**: el episodio sigue abriendo en 1758, yendo hacia atrás y volviendo. Lo que cambia es que cada salto se recorre sobre el riel. Cambiar el orden a cronológico sería cambiar el eje del guion y regrabar casi todo: es decisión de Gerson y no se propone (§3, duda 3).

### 1.5 Nada entra antes de ser nombrado

Cada escena tiene su tabla **Piezas y anclas**. Se corrigieron cinco entradas adelantadas de la v3; la principal, la que vio Gerson: los corregidores se clavaban en la ESC 2 y la voz los nombra en la ESC 4. Una regla que hubo que escribir, porque el encargo no la traía: lo que solo va en pantalla (un año, un nombre que la voz no dice) entra colgado del ancla de la frase que lo trae. Guirior, por ejemplo, entra con «Algunos virreyes perdieron el cargo».

### 1.6 Bandos, mascotas, utilería

- **Bandos:** tabla con página por persona. Criterio escrito para que no dependa de una opinión. Nueve personas o grupos quedan sin color, tres de ellos por falta de página.
- **Mascotas:** diez apariciones en tres escalones, en orden. Para cumplir el orden, la sorpresa del gato sale del gancho y va a la ESC 3 (§3, duda 1).
- **Utilería y expresiones:** solo con hecho del libro. Amat furioso y Amat cobrando llevan la tira `SEGÚN ULLOA`, porque el enojo y el soborno son versión de Ulloa. Las joyas de Amat llevan `CARGOS DE SU RESIDENCIA`, porque son cargos, no una sentencia. El reloj de oro no se usa: no hay hecho que lo pida.

### 1.7 Aire, planos y recursos

+45,5 s sin voz, de los cuales 16 en la ESC 5. Duración estimada: unos 17 min 25 s. `planos_v4.md` trae 99 planos, la transición y la cámara de cada uno, y 51 imágenes por generar. Un dato del encargo se corrige: `gpt_image_2_6` costó **2 créditos por imagen** en el A3, no 1; la tanda completa queda entre 102 y 134 créditos.

## 2. La fe del Escribano

**Aviso:** esta pasada la hizo el mismo agente que escribió el texto. La regla de la casa es que quien escribe no se da fe a sí mismo. Lo que sigue es la revisión del Escribidor, en el orden de las escalas; **la fe la tiene que dar otra pasada**, como en la v3.

```
ACTA · guion-v4.md, voz nueva de s00, s05 y s10 · 1 de diciembre de 2026
Textos leídos: 3 tomas (17 frases nuevas o cambiadas) y unos 60 rótulos nuevos
Altas: 0 · Medias: 2 (abiertas) · Bajas: 3
```

| # | Escala | Gravedad | Dónde | Dice | Vicio | Qué se hizo |
|---|---|---|---|---|---|---|
| 1 | 1 · verdad | Media | s05, v3 | «Con ella, los comerciantes de Lima pagaban el contrabando.» | Atribuye un acto que el libro no atribuye | **Corregido:** «era el medio preferido para pagar la mercancía de contrabando. Según Quiroz, los que más ganaban con ese contrabando eran los comerciantes de Lima.» |
| 2 | 1 · verdad | **Media, abierta** | s05, frase 12 | «De cada cinco partes, una era para el rey: el quinto real.» | Posible dato vencido para 1758: de memoria, el quinto bajó al diezmo en el Perú en 1736. Quiroz escribe 20 % sin fecha | Sin cambio; duda 2 |
| 3 | 1 · verdad | **Media, abierta** | s05, frases 7 y 8 | «se exprimía», «una parte se recogía para usarla otra vez» | Dato sin página (de memoria, por confirmar) | Marcado [VERIFICAR]; no se agregó ninguna cifra |
| 4 | 5 · palabra | Media | s05, borrador | «A cada barra que ya había pagado le ponían un sello» | La barra no paga: paga el dueño | **Corregido:** «Pagado el quinto, a la barra le ponían un sello» |
| 5 | 4 · oración | Media | s05, borrador | «…se mezclaba con mercurio, porque el mercurio se pega a la plata y la separa de la piedra.» | 28 palabras para el oído | **Corregido:** dos frases |
| 6 | 5 · palabra | Baja | s10, borrador | «quién se quedó con esa plata» | «esa» no tenía referente claro (¿la piña?, ¿la de la guerra?) | **Corregido:** «a dónde fue a parar la plata» |
| 7 | 5 · término | Baja | s05 | «piña», «plata piña» | Dos formas para una cosa | Se deja: «plata piña» es el término del libro y «piña» su forma corta, presentada antes («…en forma de cono: la piña») |
| 8 | 2 · composición | Baja | s05 | «¿Y para qué servía ese mercurio?» | Segunda pregunta retórica del episodio | Se deja: abre un párrafo de explicación y la contesta la frase siguiente |

Comprobado por programa: ninguna frase de la voz pasa de 25 palabras; ninguna de la lista negra de `direccion-historia` §2.7; las 50 anclas de `linea.json` son frases exactas. Largos de las frases nuevas de s05, por párrafo: `6 · 13 · 12 · 11 · 17 · 14` / `8 · 12 · 12 · 16 · 9` / `4 · 21 · 19 · 18 · 14 · 17`: no hay tres seguidas del mismo molde y cada párrafo cierra en la palabra que carga la idea («la piña», «quintarla», «la mercancía»).

Rótulos nuevos: ninguno repite la frase de la voz. Los largos se parten en dos líneas de 42 caracteres o menos con el punto medio como corte; el más largo de los nuevos es `YERNO Y CONCUÑADO DE UN VEEDOR SACABAN DE AHÍ · SEGÚN ULLOA` (59 caracteres, dos líneas, unos 3,5 s de lectura). No se midió cada rótulo contra su tiempo en pantalla: eso lo hace la escaleta. Dos glosas salen de memoria y están marcadas: `QUINTAR = PAGAR EL QUINTO Y RECIBIR EL SELLO` y `AMALGAMA = MERCURIO + PLATA`.

**Doy fe / no doy fe:** no se da. Quedan dos medias abiertas (2 y 3), que dependen de fuentes que no se pudieron abrir, y falta la pasada de otro agente.

## 3. Dudas para Gerson

1. **La sorpresa del gato sale del gancho.** Aprobaste la sorpresa en la ESC 0 (B4). El arco nuevo (§17.6) pide empezar robando poquito y no saltar escalones; con la sorpresa a los 45 segundos, el arco arrancaría en el escalón 2. La v4 la pasa a la ESC 3 (el 25 % del virrey) y deja en el gancho al cuervo llevándose una moneda. **Recomendación: así.** Si prefieres la sorpresa en el gancho, se devuelve y la ESC 3 queda con una reacción más chica; el orden de escalones se rompe una vez.
2. **¿El quinto era la quinta parte en 1758?** Quiroz dice 20 %. De memoria, en el Perú se había rebajado a la décima parte en 1736. **Recomendación:** no regenerar s05 hasta confirmarlo. Si se confirma, la frase pasa a «Una parte era para el rey: se le llamaba el quinto real», que es cierta con las dos tasas, y la pantalla dice `EL QUINTO REAL: LA PARTE DEL REY` con la tasa que dé la fuente.
3. **El orden del episodio.** La línea de tiempo corre de 1560 a 1826, pero el guion salta: 1758, 1735, 1633, 1707, 1560 y de vuelta a 1758. **Recomendación: no reordenar.** El gancho en 1758 es lo que cumple la promesa del título, y contarlo en orden pondría un siglo de contexto antes del conflicto. Cada salto se recorre sobre el riel. Lo que hay que mirar en la muestra 20 es si cinco viajes hacia atrás cansan.
4. **Ulloa, ¿marco entero o partido?** Lo acusaron de lo mismo que denunció y el libro no da la sentencia. La v4 le pone marco añil (`DENUNCIÓ`) con el sello `ACUSADO`. El marco partido diría que hizo las dos cosas, y el libro no lo dice. **Recomendación: añil con sello.**
5. **La gorra y los billetes sobre Castelldosrius.** Lleva ya cadena y dos pares de lentes sobre una silueta; la v4 le suma gorra, fajo y puro. **Recomendación:** probarlo en la muestra; si se ve cargado, quitar la gorra primero.
6. **La mascota de la ESC 8** (el gato que espera que lo esposen, después del sello de Amat). La v3 dejaba esa escena sin cameos. Está lejos de los presos y del derrumbe, pero es la escena más seria del balance. **Recomendación: probarla; si desentona, se va y quedan nueve apariciones.**
7. **Aire: +45 s y el video en unos 17:25.** Dentro del máximo. Si hay que recortar, lo primero que sale es el collage del reparto (ESC 4, 4 s) y el viaje largo a 1633 (ESC 2, 3 s); la ESC 5 no se toca.

## 4. Todo lo [VERIFICAR] pendiente

**De la voz (bloquean la toma):**

1. El quinto del 20 % en 1758 (duda 2). s05, frase 12.
2. Exprimir la pasta y recuperar el mercurio: falta página en una fuente seria. s05, frases 7 y 8. Candidatos: Bakewell, *Mineros de la montaña roja*; Kendall Brown, *Minería e imperio en Hispanoamérica colonial* (edición del BCRP en línea); Contreras sobre Huancavelica; las láminas de Barba, *Arte de los metales* (1640), para la imagen.
3. *Quintar* en el DLE (el sitio de la RAE devolvió 403; la definición sale de memoria). s05, frase 13.
4. Que el capítulo 1 del libro empieza en la p. 59 con Ulloa. s00, frase 11. La ficha de lectura lo da así; falta el libro.
5. Sigue de la v3: *fiador* en el DLE (s06).

**De la pantalla y de los datos:**

6. Recotejar con el libro las pp. 59-104 (parte 1, que no está en el repositorio): las citas de la ESC 5 (pp. 84, 86, 92, 93), las expresiones (pp. 83 y 88) y los bandos.
7. El bando de Aguirre, Mesía y Holgado.
8. Cinco hitos sin año en `linea.json`: la residencia de Ulloa, el soborno negado, la prisión de Alasta, la prisión de los tres empleados y la piña en barcos británicos. Y el «de esos años» de la carta anónima de 1660, que la voz dice después de la década de 1690 (viene así desde el A2).
9. El año exacto de la compra de Cañete (el libro da la década).
10. Glosas de memoria: `AMALGAMA`, `ALCABALA`, `DESABRIMIENTO`, `SENTARSE`.
11. Qué prohibía el decreto del contrabando (p. 93), para decidir si la ESC 3 necesita una frase.

**De las imágenes (bloquean la tanda):**

12. Las banderas: española anterior a 1785 (búsqueda hecha, falta la fuente primaria), francesa hacia 1707 y británica hacia 1820 (de memoria). Sin confirmar, el barco va sin bandera.
13. El aspecto de un ingenio de amalgamación y de un horno de desazogar del siglo XVIII.
14. El envase del azogue (badana), de la v3.
15. El tamaño de cuatro imágenes que ya existen, para saber si aguantan paneo.
16. El costo de una imagen grande en Higgsfield (solo está medido el de 2688 × 1520: 2 créditos).
17. Siguen de la v3: licencia de las salidas de Higgsfield, CC BY-SA de las fotos de Castelldosrius y Guirior, la lámina de Guamán Poma.

## 5. Lo que no se hizo

- No se editó `narracion_construir.py` ni `narracion.json`: el script sigue leyendo `guion-v3.md` (`tomas_v4.md` dice qué cambiar).
- No se editó `escenas.json`, `publicacion.md`, `reparto.json` ni el roadmap.
- No se abrió el libro impreso ni la parte 1: todo lo de las pp. 59-104 viene de las fichas del proyecto.
- No se vio la muestra 20: la forma del riel, los colores de los bandos y la salida de marco son propuestas hasta que exista.

## Estado de la revisión

Hecho el 1 de diciembre de 2026 por el agente del paso 2b, sin commit ni push (lo pidió el encargo). Espera el paso 3: Gerson lee los cambios de guion y ve la muestra 20.

**Pasada del Escribano independiente (1 de diciembre de 2026, otro agente).** Está en [`revision_manuscrito_v4_fe.md`](revision_manuscrito_v4_fe.md). Cerró las dos medias abiertas del acta de arriba (la 2 era en realidad una alta: en 1758 el quinto ya era el diezmo, y la voz cambió; la 3 quedó con fuente) y corrigió directamente `guion-v4.md`, `linea.json`, `tomas_v4.md`, `planos_v4.md` y `fuentes.md`. Lo que este archivo dice en §2, §3 (duda 2) y §4 (puntos 1 a 5, 8, 9 y 12) quedó superado por esa pasada; no se reescribió para conservar el historial.
