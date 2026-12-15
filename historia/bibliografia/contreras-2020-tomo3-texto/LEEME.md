# Compendio de historia económica del Perú, tomo 3, en Markdown

Carlos Contreras (ed.), *Compendio de historia económica del Perú. Tomo 3: Economía del período colonial tardío*. Lima: Banco Central de Reserva del Perú / Instituto de Estudios Peruanos, 2020 (Serie Historia Económica, 7; 1.ª ed. digital, abril de 2020; ISBN 978-9972-51-987-1). La introducción del editor está fechada en Lima, abril de 2010.

Texto entregado por Karma el 2026-12-15 como extracción en texto plano del PDF (471 páginas). El PDF no se guarda en el repositorio. Cubre de 1700 a 1821: población y agricultura, minería, industria urbana y rural, comercio atlántico y reformas borbónicas, Real Hacienda e impuestos, y un apéndice cuantitativo.

## Qué abrir

Un archivo por capítulo (cada uno con su autor). Dentro, cada página impresa tiene su ancla `#pagina-N`, así que una cita se enlaza como `02_…md#pagina-113`.

| Archivo | Capítulo | Autor | Páginas impresas |
|---|---|---|---|
| [00_preliminares-e-introduccion.md](00_preliminares-e-introduccion.md) | Preliminares e introducción | Carlos Contreras | 2–17 |
| [01_poblacion-produccion-agraria-y-mercado-interno-170.md](01_poblacion-produccion-agraria-y-mercado-interno-170.md) | Población, producción agraria y mercado interno, 1700-1824 | Magdalena Chocano | 19–101 |
| [02_la-mineria-en-el-peru-en-la-epoca-colonial-tardia-.md](02_la-mineria-en-el-peru-en-la-epoca-colonial-tardia-.md) | La minería en el Perú en la época colonial tardía, 1700-1824 | Carlos Contreras Carranza | 103–168 |
| [03_industria-urbana-y-rural-en-el-peru-colonial-tardi.md](03_industria-urbana-y-rural-en-el-peru-colonial-tardi.md) | Industria urbana y rural en el Perú colonial tardío | Francisco Quiroz | 169–222 |
| [04_el-comercio-colonial-a-lo-largo-del-siglo-xviii-y-.md](04_el-comercio-colonial-a-lo-largo-del-siglo-xviii-y-.md) | El comercio colonial a lo largo del siglo XVIII y su transformación frente a las coyunturas de cambio | Cristina Mazzeo | 223–294 |
| [05_fiscalidad-y-gastos-de-gobierno-en-el-peru-borboni.md](05_fiscalidad-y-gastos-de-gobierno-en-el-peru-borboni.md) | Fiscalidad y gastos de gobierno en el Perú borbónico | Ramiro Alberto Flores Guzmán | 295–380 |
| [06_apendice-cuantitativo-el-peru-entre-1700-1821.md](06_apendice-cuantitativo-el-peru-entre-1700-1821.md) | Apéndice cuantitativo: el Perú entre 1700-1821 | — | 381–469 |
| [07_sobre-los-autores.md](07_sobre-los-autores.md) | Sobre los autores, y la lista de títulos del Compendio | — | 471–473 |

El Francisco Quiroz del capítulo 3 es Francisco Quiroz Chueca, no Alfonso W. Quiroz (Quiroz 2013, la otra fuente de la serie).

- **Indice_paginas.csv**: correspondencia de cada posición de la extracción con su página impresa, su archivo y su ancla, y si el número se leyó del folio o se infirió.
- **Control_conversion.json**: conteos de la conversión.
- **Catalogo_cuadros_y_figuras.md**: todos los cuadros, gráficos, mapas e imágenes que el texto rotula, de los capítulos y del apéndice cuantitativo, con su número, título, fuente y enlace a la página. Los gráficos, mapas e imágenes no están en el texto: el catálogo dice en qué página impresa verlos en el PDF.
- **Cuadros_reconstruidos.md**: los cuadros que se pudieron rearmar como tabla a partir del texto o del PDF, con su estado, su página, sus notas y su fuente.

## Criterios y límites

- Se separaron 469 páginas por los saltos de página de la extracción. 395 toman su número del folio impreso; 74 (preliminares, aperturas de capítulo, láminas y casi todo el apéndice cuantitativo, cuyas tablas descolocan el folio) lo infieren de las vecinas. Ningún número sale duplicado.
- Faltan las páginas 18, 102 y 470: son las páginas en blanco antes de las aperturas de capítulo y no dejaron texto. La apertura de cada capítulo cae en la página que da el índice del libro.
- **Páginas que faltan en la fuente.** La extracción avisó que las páginas 1 y 471 del PDF no se leyeron. Cotejado con el PDF el 2026-12-15: la 1 es la cubierta y la 471 la contracubierta, las dos imágenes sin texto. La cubierta queda como la primera posición, vacía; la contracubierta no tiene posición aquí. La extracción también se saltó la página 4 del PDF, que está en blanco. Ninguna otra página perdió texto: se comparó, página por página, cuánto texto trae la extracción y cuánto el PDF. Por ese salto, las tres primeras posiciones llevan un número de página una unidad más alto que el que les toca; no se renumeraron para no romper enlaces.
- Los números de los preliminares (antes de la introducción, p. 11) son inferidos y aproximados.
- Se retiraron los folios y titulillos corridos («NN | Autor», «Título | NN»). Todo lo demás se conserva, incluidas las marcas «sigue...» y «... viene» de los cuadros partidos.
- Las líneas se unen en párrafos por longitud de línea y puntuación final. Los títulos de apertura de capítulo quedan pegados al primer párrafo, y algún párrafo puede quedar partido o unido de más.
- Los cortes de palabra marcados en la extracción se cierran cuando ambos lados son minúsculas («espe-cializó» → «especializó»); los demás conservan el guion.
- Las notas al pie quedan en la página donde aparecen, con su número original, sin marcar. Las llamadas de nota quedan como cifra pegada a la palabra.
- **Cuadros, gráficos e imágenes.** En el texto de los capítulos los cuadros salen como texto corrido, celda tras celda, y en el apéndice las cifras de columnas o filas vecinas pueden quedar pegadas. Los cuadros se rearmaron primero del texto; los que así no se podían rearmar o comprobar se rehicieron desde el PDF, con la posición de cada cifra en la página. Están como tablas en Cuadros_reconstruidos.md, marcados *verificados* (sus totales o sumas cuadran) o *sin verificar*; el catálogo dice el estado y el origen de cada uno y, si no se rearmó, por qué. Ninguna cifra se corrigió ni completó. Los gráficos, mapas e imágenes no están en el texto. Para citar una cifra de un cuadro, cotejarla con el PDF.
- Se cotejó con el PDF cuánto texto trae cada página y se rearmaron cuadros desde él, pero no hubo revisión editorial palabra por palabra. Las citas para los videos se copian de aquí con su página y, si la cifra importa, se comprueban en el PDF.
