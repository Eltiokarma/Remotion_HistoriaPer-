# Compendio de historia económica del Perú, tomo 5, en Markdown

Carlos Contreras (ed.), *Compendio de historia económica del Perú. Tomo 5: La economía peruana entre la gran depresión y el reformismo militar, 1930-1980*. Lima: Banco Central de Reserva del Perú / Instituto de Estudios Peruanos, 2020 (Serie Historia Económica, 22; 1.ª ed. digital, abril de 2020; ISBN 978-9972-51-990-1).

Texto entregado por Karma el 2026-12-15 como extracción en texto plano del PDF (667 páginas). El PDF no se guarda en el repositorio. Cubre de 1930 a 1980: crecimiento y políticas públicas, minería, petróleo y pesca, agricultura y reforma agraria, industria y mercado interno, política monetaria y cambiaria, política fiscal y deuda, gasto social, y un apéndice cuantitativo.

## Qué abrir

Un archivo por capítulo (cada uno con su autor). Dentro, cada página impresa tiene su ancla `#pagina-N`, así que una cita se enlaza como `03_…md#pagina-194`.

| Archivo | Capítulo | Autor | Páginas impresas |
|---|---|---|---|
| [00_preliminares-e-introduccion.md](00_preliminares-e-introduccion.md) | Preliminares e introducción | Carlos Contreras | 2–18 |
| [01_peru-1920-1980-contexto-internacional-politicas-pu.md](01_peru-1920-1980-contexto-internacional-politicas-pu.md) | Perú, 1920-1980. Contexto internacional, políticas públicas y crecimiento económico | Luis Felipe Zegarra | 19–104 |
| [02_extractivismo-y-crecimiento-economico-en-el-peru-1.md](02_extractivismo-y-crecimiento-economico-en-el-peru-1.md) | Extractivismo y crecimiento económico en el Perú, 1930-1980 | Juana Kuramoto y Manuel Glave | 105–158 |
| [03_historia-de-la-agricultura-peruana-1930-1980.md](03_historia-de-la-agricultura-peruana-1930-1980.md) | Historia de la agricultura peruana, 1930-1980 | Nelson Manrique | 159–215 |
| [04_los-sectores-no-primarios-y-el-mercado-interno-193.md](04_los-sectores-no-primarios-y-el-mercado-interno-193.md) | Los sectores no primarios y el mercado interno, 1930-1980 | Miguel Jaramillo y Rosa Huamán | 217–264 |
| [05_peru-politicas-monetarias-y-cambiarias-1930-1980.md](05_peru-politicas-monetarias-y-cambiarias-1930-1980.md) | Perú: políticas monetarias y cambiarias, 1930-1980 | Gonzalo Pastor | 265–343 |
| [06_politica-fiscal-del-peru-1920-1980.md](06_politica-fiscal-del-peru-1920-1980.md) | Política fiscal del Perú, 1920-1980 | Luis Ponce | 345–414 |
| [07_el-gasto-publico-y-la-inversion-para-el-desarrollo.md](07_el-gasto-publico-y-la-inversion-para-el-desarrollo.md) | El gasto público y la inversión para el desarrollo social, 1930-1980 | Carlos Parodi | 415–464 |
| [08_apendice-cuantitativo-el-peru-entre-1930-y-1980.md](08_apendice-cuantitativo-el-peru-entre-1930-y-1980.md) | Apéndice cuantitativo: el Perú entre 1930 y 1980 | — | 465–662 |
| [09_sobre-los-autores.md](09_sobre-los-autores.md) | Sobre los autores, y la lista de títulos del Compendio | — | 663–669 |

- **Indice_paginas.csv**: correspondencia de cada posición de la extracción con su página impresa, su archivo y su ancla, y si el número se leyó del folio o se infirió.
- **Control_conversion.json**: conteos de la conversión.
- **Catalogo_cuadros_y_figuras.md**: todos los cuadros, gráficos, mapas e imágenes que el texto rotula, de los capítulos y del apéndice cuantitativo, con su número, título, fuente y enlace a la página. Los gráficos, mapas e imágenes no están en el texto: el catálogo dice en qué página impresa verlos en el PDF.
- **Cuadros_reconstruidos.md**: los cuadros que se pudieron rearmar como tabla a partir del texto o del PDF, con su estado, su página, sus notas y su fuente.

## Criterios y límites

- Se separaron 665 páginas por los saltos de página de la extracción. 535 toman su número del folio impreso; 130 (preliminares, aperturas de capítulo, láminas y buena parte del apéndice cuantitativo, cuyas tablas descolocan el folio) lo infieren de las vecinas. Ningún número sale duplicado.
- Faltan las páginas 216, 344 y 664: son páginas en blanco antes de una apertura de capítulo o de sección y no dejaron texto. La apertura de cada capítulo cae en la página que da el índice del libro.
- **Páginas que faltan en la fuente.** La extracción avisó que las páginas 1 y 667 del PDF no se leyeron. Cotejado con el PDF el 2026-12-15: la 1 es la cubierta y la 667 la contracubierta, las dos imágenes sin texto. La cubierta queda como la primera posición, vacía; la contracubierta no tiene posición aquí. La extracción también se saltó la página 4 del PDF, que está en blanco. Ninguna otra página perdió texto: se comparó, página por página, cuánto texto trae la extracción y cuánto el PDF. Por ese salto, las tres primeras posiciones llevan un número de página una unidad más alto que el que les toca; no se renumeraron para no romper enlaces.
- Los números de los preliminares (antes de la introducción, p. 11) son inferidos y aproximados.
- Se retiraron los folios y titulillos corridos («NN | Autor», «Título | NN»), que en este tomo vienen en versalitas mal extraídas («HIstorIa de la agrICultura…»). Donde el folio venía pegado al encabezado de un cuadro, se quitó solo el número y se conservó el encabezado. Todo lo demás se conserva, incluidas las marcas de cuadros partidos.
- Las líneas se unen en párrafos por longitud de línea y puntuación final. Los títulos de apertura de capítulo quedan pegados al primer párrafo, y algún párrafo puede quedar partido o unido de más.
- Los cortes de palabra marcados en la extracción se cierran cuando ambos lados son minúsculas; los demás conservan el guion.
- Las notas al pie quedan en la página donde aparecen, con su número original, sin marcar. Las llamadas de nota quedan como cifra pegada a la palabra.
- **Cuadros, gráficos e imágenes.** En el texto de los capítulos los cuadros salen como texto corrido, celda tras celda, y en el apéndice las cifras de columnas o filas vecinas pueden quedar pegadas. Los cuadros se rearmaron primero del texto; los que así no se podían rearmar o comprobar se rehicieron desde el PDF, con la posición de cada cifra en la página. Están como tablas en Cuadros_reconstruidos.md, marcados *verificados* (sus totales o sumas cuadran) o *sin verificar*; el catálogo dice el estado y el origen de cada uno y, si no se rearmó, por qué. Ninguna cifra se corrigió ni completó. Los gráficos, mapas e imágenes no están en el texto. Para citar una cifra de un cuadro, cotejarla con el PDF.
- Se cotejó con el PDF cuánto texto trae cada página y se rearmaron cuadros desde él, pero no hubo revisión editorial palabra por palabra. Las citas para los videos se copian de aquí con su página y, si la cifra importa, se comprueban en el PDF.
