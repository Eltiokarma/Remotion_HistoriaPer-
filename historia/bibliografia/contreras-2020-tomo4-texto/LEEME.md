# Compendio de historia económica del Perú, tomo 4, en Markdown

Carlos Contreras (ed.), *Compendio de historia económica del Perú. Tomo 4: Economía de la primera centuria independiente*. Lima: Banco Central de Reserva del Perú / Instituto de Estudios Peruanos, 2020 (Serie Historia Económica, 14; 1.ª ed. digital, abril de 2020; ISBN 978-9972-51-989-5). Imagen de carátula: *Vista del valle de Jauja*, E. Middendorf, c. 1887.

Texto entregado por Karma el 2026-12-15 como extracción en texto plano del PDF (549 páginas). El PDF no se guarda en el repositorio. Cubre de 1821 a 1930: población y trabajo, agricultura y tierras, guano, salitre, minería y petróleo, industria, finanzas públicas y deuda, moneda, y un apéndice cuantitativo.

## Qué abrir

Un archivo por capítulo (cada uno con su autor). Dentro, cada página impresa tiene su ancla `#pagina-N`, así que una cita se enlaza como `03_…md#pagina-188`.

| Archivo | Capítulo | Autor | Páginas impresas |
|---|---|---|---|
| [00_preliminares-e-introduccion.md](00_preliminares-e-introduccion.md) | Preliminares e introducción | Carlos Contreras Carranza | 3–18 |
| [01_poblacion-y-mercado-laboral-1827-1940.md](01_poblacion-y-mercado-laboral-1827-1940.md) | Población y mercado laboral, 1827-1940 | Jesús A. Cosamalón Aguilar | 19–91 |
| [02_tierras-mercados-y-poder-el-sector-agrario-en-la-p.md](02_tierras-mercados-y-poder-el-sector-agrario-en-la-p.md) | Tierras, mercados y poder: el sector agrario en la primera centuria republicana | Fernando Armas Asín | 93–164 |
| [03_guano-salitre-mineria-y-petroleo-en-la-economia-pe.md](03_guano-salitre-mineria-y-petroleo-en-la-economia-pe.md) | Guano, salitre, minería y petróleo en la economía peruana, 1820-1930 | José R. Deustua C. | 165–237 |
| [04_industria-y-mercado-interno-1821-1930.md](04_industria-y-mercado-interno-1821-1930.md) | Industria y mercado interno, 1821-1930 | Martín Monsalve | 239–301 |
| [05_las-finanzas-publicas-entre-1821-y-1930.md](05_las-finanzas-publicas-entre-1821-y-1930.md) | Las finanzas públicas entre 1821 y 1930 | Alejandro Salinas | 303–420 |
| [06_apendice-cuantitativo-el-peru-entre-1821-y-1930.md](06_apendice-cuantitativo-el-peru-entre-1821-y-1930.md) | Apéndice cuantitativo: el Perú entre 1821 y 1930 | — | 421–549 |
| [07_sobre-los-autores.md](07_sobre-los-autores.md) | Sobre los autores, y la lista de títulos del Compendio | — | 551–553 |

- **Indice_paginas.csv**: correspondencia de cada posición de la extracción con su página impresa, su archivo y su ancla, y si el número se leyó del folio o se infirió.
- **Control_conversion.json**: conteos de la conversión.
- **Catalogo_cuadros_y_figuras.md**: todos los cuadros, gráficos, mapas e imágenes que el texto rotula, de los capítulos y del apéndice cuantitativo, con su número, título, fuente y enlace a la página. Los gráficos, mapas e imágenes no están en el texto: el catálogo dice en qué página impresa verlos en el PDF.
- **Cuadros_reconstruidos.md**: los cuadros que se pudieron rearmar como tabla a partir del texto o del PDF, con su estado, su página, sus notas y su fuente.

## Criterios y límites

- Se separaron 547 páginas por los saltos de página de la extracción. 473 toman su número del folio impreso; 74 (preliminares, aperturas de capítulo, láminas y muchas páginas del apéndice cuantitativo, cuyas tablas descolocan el folio) lo infieren de las vecinas. Ningún número sale duplicado.
- Faltan las páginas 92, 238, 302 y 550: son páginas en blanco antes de una apertura de capítulo y no dejaron texto. La apertura de cada capítulo cae en la página que da el índice del libro.
- **Páginas que faltan en la fuente.** La extracción avisó que las páginas 1 y 549 del PDF no se leyeron. Cotejado con el PDF el 2026-12-15: la 1 es la cubierta y la 549 la contracubierta, las dos imágenes sin texto. La cubierta queda como la primera posición, vacía; la contracubierta no tiene posición aquí. La extracción también se saltó la página 4 del PDF, que está en blanco. Ninguna otra página perdió texto: se comparó, página por página, cuánto texto trae la extracción y cuánto el PDF. Por ese salto, las tres primeras posiciones llevan un número de página una unidad más alto que el que les toca; no se renumeraron para no romper enlaces.
- Los números de los preliminares (antes de la introducción, p. 11) son inferidos y aproximados.
- Se retiraron los folios y titulillos corridos («NN | Autor», «Título | NN»). En el apéndice, donde el folio venía pegado al encabezado de un cuadro («508 | Año Tasa de cambio…»), se quitó solo el número y se conservó el encabezado. Todo lo demás se conserva, incluidas las marcas «sigue...» y «...viene» de los cuadros partidos.
- Las líneas se unen en párrafos por longitud de línea y puntuación final. Los títulos de apertura de capítulo quedan pegados al primer párrafo, y algún párrafo puede quedar partido o unido de más.
- Los cortes de palabra marcados en la extracción se cierran cuando ambos lados son minúsculas; los demás conservan el guion.
- Las notas al pie quedan en la página donde aparecen, con su número original, sin marcar. Las llamadas de nota quedan como cifra pegada a la palabra.
- **Cuadros, gráficos e imágenes.** En el texto de los capítulos los cuadros salen como texto corrido, celda tras celda, y en el apéndice las cifras de columnas o filas vecinas pueden quedar pegadas. Los cuadros se rearmaron primero del texto; los que así no se podían rearmar o comprobar se rehicieron desde el PDF, con la posición de cada cifra en la página. Están como tablas en Cuadros_reconstruidos.md, marcados *verificados* (sus totales o sumas cuadran) o *sin verificar*; el catálogo dice el estado y el origen de cada uno y, si no se rearmó, por qué. Ninguna cifra se corrigió ni completó. En este tomo el PDF pone ceros de relleno en blanco delante de algunas cifras, que la extracción leyó (0.850 donde está impreso 850); en las tablas se quitaron, sin cambiar el valor. Los gráficos, mapas e imágenes no están en el texto. Para citar una cifra de un cuadro, cotejarla con el PDF.
- Se cotejó con el PDF cuánto texto trae cada página y se rearmaron cuadros desde él, pero no hubo revisión editorial palabra por palabra. Las citas para los videos se copian de aquí con su página y, si la cifra importa, se comprueban en el PDF.
