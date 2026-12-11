# Las trece familias del cuaderno

Todas están en `assets/fonts/` como subconjuntos latinos y se incrustan con `scripts/fuentes_css.py`.
Cada ficha dice qué trabajo sostuvo la familia en los apuntes, qué mirar al usarla y qué prueba la pone en riesgo.
No son recetas de «personalidad»: una familia se elige por el trabajo que hará y se confirma componiendo una línea real.

## Contenido

1. Tabla rápida: del trabajo a la familia
2. Con remates: EB Garamond, Libre Baskerville, Bodoni Moda, Bitter
3. Sin remates: Alegreya Sans, Source Sans 3, Archivo, Montserrat, Barlow Condensed
4. Tareas particulares: IBM Plex Mono, Allura, Bungee, Atkinson Hyperlegible
5. Lo que mostró el ensayo de OCR
6. Cómo decidir entre familias cercanas

## 1. Del trabajo a la familia

| Trabajo del texto | Empieza probando | Cortes disponibles | Cifras tabulares |
|---|---|---|---|
| Narración, ensayo, capítulo | EB Garamond | 400, 400 cursiva | sí |
| Columna de lectura en pantalla, carta | Libre Baskerville | 400 | no |
| Título de portada o exposición, grande y con aire | Bodoni Moda | 400 | sí |
| Ficha, nota de campo, texto robusto en pantalla | Bitter | 400 | sí |
| Verso, programa de lectura, voz cálida sin remates | Alegreya Sans | 400 | sí |
| Formulario, interfaz, rótulo y valor | Source Sans 3 | 400, 600 | no |
| Titular de noticia con bajada | Archivo | 400, 700 | sí |
| Señal, rótulo corto en mayúsculas | Montserrat | 400, 600 | sí |
| Mucho nombre en poco ancho: entrada, etiqueta | Barlow Condensed | 400, 700 | sí |
| Registro de ancho fijo, código | IBM Plex Mono | 400 | ancho fijo |
| Dedicatoria, un nombre, una línea | Allura | 400 | no |
| Cartel que se reconoce al pasar | Bungee | 400 | no |
| Código que se copia a mano, lectores con baja visión | Atkinson Hyperlegible | 400, 700 | sí |

Solo EB Garamond trae cursiva. En las demás, una cursiva pedida por CSS sale sintética (letra inclinada a la fuerza):
para un título de obra o un énfasis de voz usa EB Garamond, o cambia de recurso. Lo mismo vale para pesos que no
figuran en la tabla. Declara `font-synthesis: none` para que el fallo se vea en vez de disimularse.

## 2. Con remates

### EB Garamond — romana antigua
- Trabajo en los apuntes: apertura de capítulo (título, encabezado de página, narración).
- Qué mirar: cómo descansan las minúsculas sobre sus remates y cómo cambia el dibujo al entrar en cursiva. Título y
  narración comparten parentesco; la cursiva deja oír unas palabras dentro de la misma voz.
- Riesgo: si el encabezado de página tiene el cuerpo del título, el nombre del libro disputa la entrada al capítulo en
  cada página. Prueba: revisa una doble página seguida y di qué lees primero al volver la hoja.
- Altura de x baja: a igual cuerpo se ve más pequeña que Baskerville o Bitter. Compárala por tamaño aparente.

### Libre Baskerville — romana de transición adaptada a pantalla
- Trabajo: columna de correspondencia con un solo eje de entrada e intervalo estable entre renglones.
- Qué mirar: el espacio abierto dentro de la «a» y la «e» a cuerpo de lectura; minúsculas altas y huecos amplios.
- Riesgo: copiar sin ajustes el cuerpo y el ancho de una columna pensada en Garamond cambia los finales de línea.
  Prueba: compón varias frases completas en ambas y decide por tamaño aparente y por los cortes que de verdad salen.
- Es ancha: pide menos caracteres por renglón o más columna.

### Bodoni Moda — didona
- Trabajo: portada de exposición; título centrado con espacio arriba y abajo, fecha fuera de su silueta.
- Qué mirar: la curva de la «S», el contraste entre gruesos y finos. La pausa alrededor deja ver los trazos finos.
- Riesgo: los finos desaparecen antes de que el título parezca pequeño. Prueba: miniatura; si se pierden, sube el
  cuerpo o cambia a un corte más robusto, y repite sobre el papel o la pantalla de destino.
- No la uses para texto corrido pequeño ni sobre fotografía sin placa. Su cero confundió al OCR.

### Bitter — remates de bloque
- Trabajo: ficha de observación de ancho breve (número de estrato y nota).
- Qué mirar: remates gruesos y poco cambio de espesor dan una mancha oscura incluso en redonda.
- Riesgo: una caja oscura, una línea gruesa y una negrita intensa reclaman atención a la vez. En la ficha bastó un
  borde lateral. Prueba: tapa el borde y comprueba cuánto de la agrupación ya daban el espacio y el tamaño.

## 3. Sin remates

La ausencia de remates dice poco sobre la anchura o el ritmo de una letra: compara por trabajo.

### Alegreya Sans — humanista
- Trabajo: dos estrofas en un programa de lectura.
- Qué mirar: modulación y apertura conviven con finales de línea desiguales; el blanco entre estrofas es una pausa
  que pertenece al poema.
- Riesgo: justificar versos altera el espacio entre palabras. Prueba: lee la estrofa en voz alta, conserva los cortes
  del verso y decide después el blanco hasta la siguiente.

### Source Sans 3 — para interfaces
- Trabajo: datos de un punto de recogida (rótulo y valor).
- Qué mirar: el seminegro (600) se reserva para lo que hay que localizar; cada valor queda pegado bajo su rótulo.
- Riesgo: si el espacio entre rótulo y valor iguala al espacio entre registros, la asociación depende solo del orden.
  Acerca cada pareja antes de añadir un borde.
- Sin cifras tabulares en este subconjunto: para columnas de importes usa otra familia en las cifras o IBM Plex Mono.

### Archivo — grotesca
- Trabajo: titular de periódico local, en 700, apoyado en un borde superior; bajada en 400.
- Riesgo: si la bajada también va en negrita, de lejos ambas forman un solo rectángulo oscuro. Devuelve claridad
  bajando su peso o separando los niveles.

### Montserrat — geométrica
- Trabajo: señal de entrada, dos palabras cortas en mayúsculas sobre un eje; aclaración pequeña para leer de cerca.
- Qué mirar: cuánto ancho reclaman las mayúsculas y cómo la «O» arma la silueta.
- Riesgo: un nombre de quince letras. Si para conservar una línea hay que empequeñecer toda la señal, busca un corte
  que respete el nombre o una familia más estrecha.

### Barlow Condensed — condensada
- Trabajo: entrada de concierto; el nombre conserva altura en poco ancho, fila y asiento se reparten el pie.
- Regla: la estrechez pertenece al diseño y trae su propio espaciado. No la aprietes más ni la simules con
  `transform: scaleX()` sobre otra familia: eso deforma los trazos.
- Prueba: el título desde lejos; después, que otra persona señale el asiento al tamaño real.

## 4. Tareas particulares

### IBM Plex Mono — monoespaciada
- Trabajo: registro de tres observaciones; horas y códigos en columnas estables.
- Regla: si solo necesitas alinear importes dentro de una tabla, prueba primero cifras tabulares en la familia del
  documento. En un informe accesible esos datos van en una tabla con cabeceras, no en espacios.
- Su cero lleva punto interior (el OCR lo leyó como Q): bueno para distinguirlo de la O.

### Allura — caligráfica enlazada
- Trabajo: dedicatoria en una invitación, en línea propia; fecha y lugar en una letra de lectura corriente.
- Regla: no abras el interletrado; rompe las uniones que dan unidad al nombre. Para despejarla, amplía márgenes o el
  espacio hasta la fecha. Nunca en mayúsculas ni para datos que alguien deba copiar.
- El tono afectuoso depende también de las palabras, de su aislamiento y de quién firma.

### Bungee — exhibición
- Trabajo: cartel de cine al aire libre; dos líneas breves forman una silueta que se distingue al pasar.
- Regla: solo dibuja mayúsculas y llena pronto la superficie. Deja día y lugar fuera de esa masa, en otra familia.
- Prueba: reduce a tamaño postal; identifica qué se anuncia y después busca dónde será.

### Atkinson Hyperlegible — distinción de caracteres
- Trabajo: código que se copia a mano (I1l · O0 · B8), con cuerpo mayor y espacio propio.
- Prueba: que lo copien sin contexto, a la distancia y con la luz de uso; anota qué pares se confunden y repite tras
  ampliar el cuerpo. La familia resuelve solo una parte de las condiciones de lectura.

## 5. Lo que mostró el ensayo de OCR

La frase «Ágil, plaza 08» en las trece familias, 36 px, tinta oscura sobre blanco, leída por un motor de OCR:
9 de 13 exactas. Fallaron Bodoni Moda («()8»: el contraste partió el cero), IBM Plex Mono («Q8»: el punto del cero),
Allura (ilegible para el motor: enlaces continuos) y Bungee («PLAZA OB»: aspecto mayúsculo, cifra confundida).

Úsalo como alarma barata, no como medida de lectura humana: si una máquina confunde un carácter aislado, comprueba
ese carácter con personas cuando el dato deba copiarse (códigos, precios, horas). Un error del motor no mide la
dificultad de una persona, y un cartel se prueba a su distancia de uso.

## 6. Cómo decidir entre familias cercanas

- Compón el mismo texto real (con apellidos, cifras, abreviaturas, tildes, eñes, comillas y signos monetarios) en
  ambas, sobre el mismo eje de inicio. El cambio de longitud del renglón revela cuánto ocupa cada una.
- Iguala el tamaño aparente (altura de x), no el número de puntos.
- Prueba cruzada del cuaderno: el título «Luz de invierno» con «Sala central · 18 h» en Bodoni Moda, Bungee y Allura.
  Para elegir, pregunta a qué distancia se descubrirá el anuncio y cuál dato deberá poder encontrarse por segunda vez.
- Empieza con una sola familia. Si dos niveles se parecen demasiado, cambia primero la escala o el espacio. Una
  segunda familia entra cuando aporta una diferencia que puedes nombrar: una voz expresiva para el título, cifras
  inequívocas para una tabla.
