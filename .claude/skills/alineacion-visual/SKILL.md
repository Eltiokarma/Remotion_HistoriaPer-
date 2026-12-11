---
name: "alineacion-visual"
description: "Criterio de composición y alineación visual de Karma: qué se agrupa, contra qué referencia se alinea, cómo se reparte y se encuadra, para que una imagen o video comunique sin esfuerzo. Usar SIEMPRE al componer, revisar o corregir fotogramas, miniaturas, láminas, infografías, diapositivas, fichas o pantallas; al poner texto junto a una imagen, rótulos en gráficos, precios en columnas o subtítulos; al pasar de 16:9 a 9:16; y si algo 'se ve chueco', 'desordenado', 'no se sabe qué va con qué' o 'no se entiende dónde mirar'."
---

# Alineación visual

Destilado del cuaderno propio *Composición y alineación visual* (diciembre de 2026). Los números entre corchetes remiten a las fuentes del final.

La idea que sostiene todo: **el espacio afirma relaciones**. Poner dos cosas cerca, en la misma fila o sobre el mismo eje le dice al espectador "esto va junto" o "esto se compara". Si la relación que afirma el espacio no es la que quieres decir, el espectador tiene que esforzarse para corregirla, o se queda con la lectura equivocada. Alinear bien es hacer que la geometría diga lo mismo que el contenido.

Para color usa `teoria-del-color`; para contraste, ritmo y movimiento entre planos, `estructura-visual-motion`; para piezas que enseñan, `multimedia-learning`. Esta skill decide *dónde* va cada cosa y *respecto de qué*.

---

## La pregunta de revisión

Antes de mover nada, responde para cada pieza:

> ¿Qué dos cosas debe relacionar quien mira, qué referencia se lo permite y qué observaríamos si hubiera interpretado otra cosa?

Si no puedes nombrar las dos cosas, todavía no hay nada que alinear: falta decidir el mensaje.

---

## Procedimiento

### 1. Decide las relaciones antes que las posiciones

Haz una lista corta: qué va junto (pie con su foto, rótulo con su dato), qué se compara (precios, barras, etapas) y qué debe verse primero. Todo lo demás sirve a esas relaciones.

### 2. Revisa cómo se agrupa lo que hay en pantalla

La pertenencia se percibe antes de leerse (Gestalt) [1–3]:

- **Proximidad relativa**: no importa la distancia absoluta sino cuánto separa a un elemento de su vecino *en cada dirección*. Los mismos puntos se leen como filas o columnas según qué hueco sea menor [2]. Regla práctica: el espacio *dentro* de un grupo tiene que ser claramente menor que el espacio *entre* grupos.
- **Semejanza**: forma o color repetidos se vinculan.
- **Buena continuación**: el ojo sigue trayectorias suaves.
- **Región común**: un recinto compartido (tarjeta, banda, fondo) puede imponerse a la cercanía y al parecido [3].
- **Conexión y movimiento común**: una línea que une o dos cosas que se mueven juntas se leen como unidad.

Cuando las pistas se contradicen (un pie más cerca de la foto A pero dentro de la tarjeta de B), **corrige primero el límite** que miente. Añadir color al pie suele dejar la ambigüedad intacta [3].

**Figura y fondo**: un contorno compartido funde dos siluetas; un pequeño intervalo o un solapamiento claro define cuál está delante. El vacío también decide [1].

### 3. Elige la referencia y el rasgo que debe coincidir

"Alinéalo" deja dos decisiones abiertas: **contra qué** y **qué parte visible** de cada objeto.

| Referencia | Sirve para | Ejemplo |
|---|---|---|
| Borde de inicio | Encontrar dónde empieza cada elemento | Preguntas de un listado, alternativas de una ficha |
| Eje central | Leer una pieza breve como unidad simétrica | Un sello sobre el título de una portada |
| Línea base | Leer caracteres de cuerpos distintos en un renglón | Un valor y su unidad |
| Separador decimal | Comparar la misma posición numérica | 12,50 y 9,75 en una columna de soles [12] |
| Origen y escala | Comparar cantidades | Barras desde cero |
| Punto de anclaje | Reconocer la misma pieza a través de un cambio | Un marcador en el mapa al hacer zoom |

Y decide el **marco** de referencia [47, 48]:
- **La página/encuadre** si el elemento organiza toda la composición.
- **Un objeto clave** si el elemento le pertenece a ese objeto (un título que nombra una ilustración va sobre el eje de la ilustración, no de la tarjeta).
- **La selección completa** solo si ninguna de las anteriores aplica.

Si un rótulo debe acompañar a una figura cuando esta se mueve o se escala, **agrúpalos** o ánclalo a ella, no al lienzo. Si el rótulo termina sobre otra cosa al cambiar el tamaño, estaba ligado a la referencia equivocada.

Ojo con dos decisiones que se confunden: **dónde va la caja de texto** y **cómo se alinean los renglones dentro de ella**. Dilo así: "explicación a la derecha del dibujo, renglones alineados a la izquierda". En esa posición, alinear a la izquierda pone el inicio de cada línea junto a la imagen; alinear a la derecha la aleja.

### 4. Alinear no es distribuir

Alinear hace coincidir una coordenada. Distribuir reparte una serie. Con objetos de anchos distintos, **centros equidistantes** y **huecos iguales** dan resultados visiblemente diferentes:

- **Centros equidistantes** cuando la posición significa algo: instantes en una línea de tiempo, valores en un eje.
- **Huecos iguales** cuando importa el vacío percibido: fotos en una repisa, botones en una fila, fichas.

Cálculo con extremos fijos: `hueco = (ancho disponible borde a borde − suma de anchos) / (n − 1)`. Los márgenes exteriores se deciden aparte [49].

Ejemplo del cuaderno: anchos 16, 36 y 60 en 194 unidades → 194 − 112 = 82 → dos huecos de 41. Con centros equidistantes (78 entre centros) los huecos salían 52 y 30.

### 5. Usa una retícula, con las guías justas

Márgenes (contenido–borde), columnas, medianiles (entre columnas) y, si hay mucho texto, una retícula de líneas base derivada del interlineado [6–8, 30]. Pocas divisiones restringen; demasiadas dejan casi cualquier posición disponible y la retícula deja de ordenar [6].

Cálculo: `columna = (ancho − 2·margen − (n−1)·medianil) / n`.

- Infografía de 1024 px (cuaderno): márgenes 64, medianil 24, 4 columnas → 206 px; dos columnas = 436 px.
- Fotograma 1920×1080, 12 columnas, márgenes 96, medianil 24 → (1920 − 192 − 264)/12 = 122 px.
- Vertical 1080×1920, 4 columnas, márgenes 64, medianil 24 → (1080 − 128 − 72)/4 = 220 px.

(Los dos últimos son ejemplos calculados, no normas.) La longitud real de los textos decide si la retícula sirve; el cálculo solo la construye.

En una serie (episodios, láminas, diapositivas) **repite las posiciones**: título, número y logo siempre en el mismo sitio dejan que el espectador sepa dónde buscar. En 7.663 presentaciones reales, el grupo de cajas con posición idéntica más frecuente aparecía en el 82 % de las diapositivas de cada archivo [53].

### 6. Corrige lo óptico, pero solo donde no hay datos

La guía geométrica pasa por coordenadas; el ojo ve tinta, huecos y contornos [9–11]:

- Un triángulo (botón de play, flecha) centrado por su caja parece corrido hacia su lado ancho: desplázalo un poco hacia la punta.
- La "O" sobresale de la línea de la "H" para parecer igual de alta (overshoot) [10].
- Una comilla inicial colgada fuera del margen deja alineadas las *letras* del párrafo [9].
- En familias de iconos, círculo y cuadrado se dibujan con medidas distintas para pesar igual (Material Design 1: cuadrado 18×18 dp ≈ 324 dp², círculo 20 dp ≈ 314 dp²) [11].
- Un PNG con transparencia sobrante se ve desalineado aunque su caja esté en su sitio: recorta los píxeles transparentes o alinea por el contorno visible [57]. Conserva la franja solo si es el margen previsto de la marca.

Corrige la silueta **dentro de su marco**, sin mover el marco: así la fila de botones sigue alineada.

**Nunca** apliques ajuste óptico a una marca que codifica un dato (barra, punto, eje): moverla cambia el valor que representa.

### 7. Texto

- **Párrafos en español: alineados a la izquierda.** El ojo encuentra siempre el mismo retorno.
- **Centrado**: solo para títulos breves; en varias líneas, cada arranque cae en otro sitio.
- **Justificado**: estabiliza ambos bordes, pero en columnas estrechas abre huecos entre palabras. En fichas y cartas angostas, alinea a la izquierda; si debe justificarse, ensancha la columna o activa la partición de palabras [58, 59].
- **Cifras**: separador decimal alineado y mismo número de decimales; en columnas de importes, borde derecho común [12].
- **Fórmulas**: la raya de fracción y el signo menos comparten el eje matemático; las letras, la línea base [13].

Posición de un texto respecto de una imagen: **arriba** se lee como encabezado, **debajo** como pie, **al costado** deja espacio para explicar, **encima** como rótulo integrado. Encima, ponle una banda opaca para el contraste, y si la banda tapa el detalle del que habla el texto, saca el texto fuera de la imagen [26].

### 8. Jerarquía, ritmo y equilibrio

- **Jerarquía**: tamaño, luminosidad, orientación, aislamiento o movimiento hacen destacar algo, pero la tarea y el significado también guían la mirada [4, 5]. La jerarquía ofrece entradas *probables*, no garantizadas. Un solo elemento dominante por plano.
- **Ritmo**: repite la misma estructura (título, icono, explicación en el mismo orden) para que el espectador aprenda dónde buscar. Marca un cambio de fase con más espacio antes del bloque, no con un color nuevo para cada etapa: cada color nuevo obliga a averiguar qué significa [1, 6, 30].
- **Equilibrio**: el peso visual es una impresión (área, contraste, aislamiento), sin unidad para calcularlo [14]. Una foto grande a un lado y una sola cifra oscura rodeada de aire al otro pueden compensarse. La asimetría vale si produce la lectura buscada.
- **Recorrido**: el orden de lectura depende de la disposición; la Z aparece en algunas cuadrículas, no en todas [27]. Si un orden equivocado rompe el sentido (pasos de una explicación), hazlo explícito: numeración, flecha o reorganización.

### 9. Encuadre (foto, ilustración, video)

- **Sujeto frontal**: el centro o sus cercanías suele preferirse. **Sujeto de perfil**: deja aire delante de su mirada o su movimiento [15]. Pegarlo al borde hacia el que mira genera tensión o sugiere a alguien fuera de campo: úsalo solo si esa es la intención narrativa.
- **Tercios y proporción áurea**: son herramientas para ensayar posiciones, no garantías. El ajuste a tercios se relacionó débilmente con la valoración estética y las preferencias por proporciones varían mucho entre personas [16, 17]. No justifiques una composición solo con "está en tercios".
- **Recorte y reencuadre (16:9 → 9:16)**: revisa miradas, manos, objetos señalados y contactos con el borde. Conserva el sujeto, **su acción y el objeto relevante**. Un recorte que guarda el rostro y elimina el documento que el personaje mira cuenta otra historia. El texto en pantalla sigue al encuadre general; los sellos, flechas o rótulos que pertenecen a un objeto viajan agrupados con ese objeto. Lo que la voz menciona tiene que seguir visible.

### 10. Datos

- **Barras**: base común y origen en cero. La posición sobre una escala compartida se juzga con más precisión que ángulos o áreas [18, 33]. Una línea en el tiempo puede tener otros límites de eje si se indican.
- **Vecinos = comparación**: con años × regiones, juntar años de cada región invita a ver cambios por región; juntar regiones por año invita a compararlas en ese año. Elige según la pregunta [19].
- Si hay que leer un valor exacto, una tabla suele servir mejor.
- Si dos gráficos contiguos cambian de escala, decláralo.
- En una fila de carta o tabla, cada precio queda en la fila de su plato aunque la descripción ocupe dos renglones.

### 11. Texto con diagrama (piezas que enseñan)

Pon cada rótulo **junto a la parte que nombra**. Integrar espacialmente texto y gráfico mejoró el aprendizaje en promedio (58 comparaciones, 2.426 participantes, g = 0,63) [20]; la explicación por carga cognitiva tiene menos respaldo que el efecto mismo [21]. Repite los mismos símbolos en figura y expresión, y señala correspondencias: ayuda sobre todo a quien sabe menos [22]. Si el rótulo tapa la curva, sácalo afuera con una línea guía que termine exactamente en el detalle [31].

### 12. Alinear a través del tiempo (video y animación)

- **Marco estable**: si el encuadre y las referencias se mantienen, el movimiento se atribuye al objeto. Si el fondo o la cámara también se mueven, cambia la interpretación.
- **Puntos de anclaje**: un elemento que reaparece en otro plano conserva posición, rótulo y unidad para que se reconozca.
- **Eje de 180°**: filma a dos interlocutores siempre desde el mismo lado. Cruzarlo desorienta; si es a propósito, devuelve la geografía con una referencia compartida [23].
- **Una transformación es una afirmación**: si una partida se convierte en la barra de ese mismo importe, conserva rótulo y unidad. Si la barra es la suma de varias partidas, **muestra la suma**: transformar una sola partida en el total insinúa una equivalencia falsa [24, 32].
- Que el espectador mire donde esperabas no prueba que entendió [25]. Compruébalo aparte.

### 13. Accesibilidad y cambio de soporte

Al cambiar de formato puede variar la coordenada; lo que debe sobrevivir es la **relación**:

| Soporte | Conservar | Puede variar |
|---|---|---|
| Infografía vertical | Cada ejemplo bajo su pregunta | Columnas, largo del texto |
| Móvil | Campo con su etiqueta; imagen con su explicación (de al lado pasa a debajo) | Dos columnas pasan a una |
| Diapositiva proyectada | Se distingue el referente desde la última fila | Cantidad de rótulos, grosor, contraste |
| Video 16:9 → 9:16 | Sujeto, acción y objeto relevante | Encuadre, subtítulos, escala del plano |

Mínimos web (WCAG 2.2) [26]: contraste 4,5:1 en texto normal y 3:1 en texto grande; el color no debe comunicar solo ("requiere revisión" junto al semáforo); orden de lectura correcto cuando la secuencia afecta el sentido; reflujo a 320 px CSS sin scroll en dos direcciones. Son normas para web; fuera de ese ámbito úsalas como piso razonable.

### 14. Errores que se acumulan

- **Mide desde un origen fijo**, no desde la última marca: un error de +1 mm repetido en cadena da 11, 22, 33; desde el mismo cero da 11, 21, 31.
- Un origen fijo equivocado desplaza toda la serie con intervalos correctos; una escala equivocada hace crecer el error aunque midas desde el mismo origen. Comprueba una distancia conocida o el extremo opuesto.
- **Diagnóstico de desajustes** (impresión, plantillas, exportes) [45, 46]: si todo se corre igual, traslada el conjunto; si el error crece fila a fila, el paso o la escala están mal (revisa tamaño real); si un lado encaja y el otro no, es un giro. Compara siempre dos esquinas opuestas.
- **Tolerancia según la función**: un desfase aceptable en una foto decorativa puede cortar una cifra en una etiqueta o mentir en un gráfico.

---

## Cuánta autoridad tiene cada regla

Cuando dos criterios chocan, mira qué se perdería al apartarse de cada uno:

| Tipo | Respaldo | Cómo tratarla |
|---|---|---|
| Norma (WCAG) | Criterio publicado con alcance definido | Cumplir si la pieza está en su ámbito |
| Relación que codifica un dato | Escala, unidad, referencia | Innegociable: es lo que hace verdadera la representación |
| Efecto perceptivo o educativo | Experimentos en condiciones concretas | Hipótesis fundamentada; comprobar en tu contexto |
| Convención de oficio o de familia | Sistema aplicado con consistencia | Mantener mientras ayude a reconocer roles |
| Recurso expresivo | La intención y las lecturas que produce | Ensayar alternativas y juzgar por la lectura |

Soluciones típicas: si acercar una leyenda tapa la curva, deja la curva visible y une la leyenda con una línea. Si centrar ópticamente un icono desplaza su botón, ajusta la silueta dentro del marco. Si romper la simetría crea tensión, júzgalo por lo que comunica.

---

## Cómo comprobar que funcionó

Define qué debería poder hacer el espectador y mídelo por separado:

| Pregunta | Qué observar |
|---|---|
| ¿Localizó el dato? | Acierto y tiempo |
| ¿Asoció bien las partes? | Emparejamientos y confusiones |
| ¿Entendió? | Explicación en sus palabras |
| ¿Puede transferirlo? | Resolver un caso nuevo |
| ¿Llegó la intención expresiva? | Qué interpreta y en qué detalle se apoya |

Para comparar dos versiones: mismo texto, datos, tamaño final y consigna; cambia **una sola relación**; alterna el orden; registra aciertos, errores y tiempo aparte de la preferencia. Lo que la gente prefiere y lo que le funciona pueden diferir: leyeron más rápido líneas de 100 caracteres que de 25 pero prefirieron las medianas [28, 29]. Con pocas personas detectas fallos concretos, no generalizas.

Si no hay espectadores a mano, al menos mira la pieza **al tamaño final** (miniatura en el celular, fotograma en pantalla chica, diapositiva desde lejos) y pregúntate qué agruparía alguien que no sabe lo que quisiste decir.

---

## Formato de salida al revisar una composición

Cuando critiques o corrijas una pieza, entrega una tabla así y luego los cambios concretos (en px, columnas o coordenadas cuando se pueda):

| Relación que debe leerse | Referencia elegida | Rasgo que coincide | Qué falla ahora | Corrección |
|---|---|---|---|---|
| Precio ↔ plato | Fila del plato | Línea base | El precio cae en el renglón de la descripción | Subir el precio a la primera línea |
| Importes entre sí | Columna derecha | Separador decimal | 8,0 y 12,00 | Dos decimales, borde derecho común |

Si produces la composición tú mismo (SVG, HTML, fotograma), declara la retícula usada (márgenes, columnas, medianil) y la referencia de cada grupo, para que el siguiente cambio no rompa las relaciones.

---

## Fuentes (numeración del cuaderno)

1 Wagemans et al. 2012 · 2 Kubovy, Holcombe y Wagemans 1998 · 3 Palmer 1992 · 4 Wolfe 2021 · 5 Castelhano, Mack y Henderson 2009 · 6 Vignelli 2010 · 7 NASA 1976 · 8–9 Adobe InDesign · 10 Monotype · 11 Material Design 1, Icons · 12 Manual editorial ONU, Tables · 13 OpenType MATH · 14 Hübner 2025 · 15 Palmer, Gardner y Wickens 2008 · 16 Amirshahi et al. 2014 · 17 McManus, Cook y Hunt 2010 · 18 Heer y Bostock 2010 · 19 Xiong et al. 2022 · 20 Schroeder y Cenkci 2018 · 21 Schroeder y Cenkci 2020 · 22 Richter, Scheiter y Eitel 2016 · 23 Smith 2012 · 24 Heer y Robertson 2007 · 25 Hutson et al. 2022 · 26 WCAG 2.2 · 27 Cohn y Campbell 2015 · 28 Dyson y Kipping 1998 · 29 Borkin et al. 2016 · 30 IBM 2x Grid · 31 Barth et al. 2019 · 32 Tversky, Morrison y Bétrancourt 2002 · 33 ONS, bar charts · 45–46 Avery · 47 Google Slides · 48 Adobe Illustrator · 49 Figma · 53 Edge et al. 2015 · 57 Adobe Photoshop · 58 CSS Text 3 § 6.1 · 59 Butterick, Justified text.