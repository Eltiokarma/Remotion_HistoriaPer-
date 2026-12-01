# Entrega: Quiroz 2013 en Markdown — partes 1 a 6

## Qué abrir

- **[Parte 1](Parte_01_PDF_001-103.md)**: páginas 2–104 del libro: preliminares, prólogo, prefacio, agradecimientos, introducción y el capítulo 1 hasta la página 104. Trae su propio índice.
- **[Texto unificado](Historia_corrupcion_Peru_partes_2_a_6.md)**: texto unificado y navegable por página y capítulo de las partes 2 a 6 (páginas 105–617). No incluye la parte 1.
- Texto dividido como los cinco PDF recibidos: **[parte 2](Parte_02_PDF_104-206.md)** · **[parte 3](Parte_03_PDF_207-309.md)** · **[parte 4](Parte_04_PDF_310-412.md)** · **[parte 5](Parte_05_PDF_413-514.md)** · **[parte 6](Parte_06_PDF_515-616.md)**.
- **[Cuadros_estadisticos.md](Cuadros_estadisticos.md)**: los nueve cuadros del libro presentes en este tramo.
- **[Indice_paginas.csv](Indice_paginas.csv)**: correspondencia de cada una de las 616 páginas.
- **[Texto_extraido_por_pagina.txt](Texto_extraido_por_pagina.txt)**: respaldo literal de la extracción, incluidos encabezados y disposición de columnas.
- **[Control_conversion.json](Control_conversion.json)**: comprobaciones y límites de esta conversión.

## Cobertura

| Parte | Páginas del PDF original | Páginas del libro | Páginas recibidas |
|---|---|---|---|
| 1 | 1–103 | 2–104 (portadilla, índices, prólogo, prefacio, agradecimientos, introducción y capítulo 1 hasta la p. 104) | 103 |
| 2 | 104–206 | 105–207 | 103 |
| 3 | 207–309 | 208–310 | 103 |
| 4 | 310–412 | 311–413 | 103 |
| 5 | 413–514 | 414–515 | 102 |
| 6 | 515–616 | Texto numerado 516–615; dos hojas finales sin texto extraíble | 102 |

La parte 1 se añadió el 2026-12-01, cuando Gerson entregó su PDF (103 páginas); con ella el libro queda completo en esta carpeta, de la posición 2 a la 617. El PDF no se guarda en el repositorio. Las fichas de investigación previas del proyecto son material distinto de esta transcripción: desde esa fecha, las páginas 1–104 se cotejan contra `Parte_01_PDF_001-103.md` y no contra las fichas.

El archivo unificado conserva su nombre y su alcance (partes 2 a 6, páginas 105–617). La parte 1 no se fusionó en él: se lee en `Parte_01_PDF_001-103.md`, que trae su propio índice y enlaza con la página 105 de la parte 2.

## Criterios y límites

- Texto UTF-8. Se mantienen las notas en la página donde aparecen, con su numeración original; una nota puede continuar en la página siguiente.
- Se retiraron los encabezados corridos del Markdown, conservados en el TXT.
- Se unieron líneas y cortes de palabra solo cuando la palabra completa aparece en el texto suministrado. Los cortes dudosos conservan su guion. Las palabras cortadas entre páginas se dejan en su página original. En la parte 1 se cerraron 475 cortes: 408 porque la palabra completa figura en el texto de las seis partes y 67 revisados a mano uno por uno (palabras inequívocas que no aparecían enteras en otro lugar, como «cáus-tico» o «tra-satlántico»); ninguno quedó dudoso.
- Se verificaron 578 encabezados numerados (496 de las partes 2 a 6 y 82 de la parte 1): todos coinciden con **página impresa = página del PDF original + 1**. Las aperturas de capítulo y las páginas preliminares sin folio visible se ubican por esa secuencia. En la parte 1 el primer folio impreso es el 16 (PDF 15) y el último el 104 (PDF 103).
- Las 616 posiciones están representadas (103 de la parte 1 y 513 de las partes 2 a 6). Hay 601 páginas con texto y quince sin texto extraíble: en la parte 1, las posiciones equivalentes 2 (carátula, solo imagen), 4, 8, 14, 30, 36 y 58 (páginas en blanco antes de cada apertura); en las partes 2 a 6, las posiciones 128, 190, 240, 442, 520, 534, 616 y 617. La última hoja tiene contenido gráfico según la lectura del archivo. No se inventó texto para estas páginas.
- El epílogo termina en la página 533; la posición 534 no devolvió texto.
- Se conservaron las leyendas de las 25 ilustraciones (figuras 1 y 2 en la parte 1, páginas 79 y 91; figuras 3 a 25 en las partes 2 a 6) y los rótulos de la figura 7.1. **Las imágenes no están incrustadas**; para verlas se enlaza cada PDF fuente (el de la parte 1 no tiene enlace: lo guarda Gerson). Los rótulos de la figura 7.1 no sustituyen sus flechas y conexiones.
- La parte 1 no contiene cuadros estadísticos: solo la lista «Cuadros y figuras» de la página 12, que remite a las páginas 124, 125, 467 y 541–551. `Cuadros_estadisticos.md` no cambia.
- Los cuadros 1.1, 1.2 y A.2–A.7 se reconstruyeron en tablas Markdown. A.1 conserva la disposición textual original para evitar interpretar sus celdas combinadas. Las tablas originales también permanecen en el TXT.
- Se preserva «1900-1999» en la última fila del cuadro A.5, tal como aparece en la extracción; no se corrige silenciosamente.
- En la parte 1, las páginas preliminares de disposición tipográfica (portadilla, créditos, dedicatoria, índice y listas: páginas 3, 5, 6, 7, 9, 10, 11 y 12) se conservan renglón a renglón; las líneas de puntos conductores del índice se sustituyen por «…». Las letras capitulares se unen a su palabra. Los epígrafes y firmas alineados a la derecha conservan sus renglones. Como en las demás partes, las llamadas de nota quedan como cifra pegada a la palabra y no se marcan las cursivas.
- La parte 1 se convirtió con `pdftotext` (geometría de `-bbox-layout` para separar cuerpo, notas y titulillos por tamaño de letra; respaldo literal de `-layout` en el TXT). La numeración de notas es continua dentro de cada pieza: prólogo 1–12, introducción 1–43 y capítulo 1 del 1 al 102 hasta la página 104.
- Control automático de continuidad, caracteres y estructura de tablas. En la parte 1, las 96 páginas con texto conservan exactamente los mismos caracteres alfanuméricos que la extracción, descontado el encabezado corrido. No hubo cotejo visual integral ni revisión editorial palabra por palabra.

## PDF fuente

- Parte 1: PDF entregado por Gerson el 2026-12-01; no está en el repositorio ni tiene enlace.
- [Parte 2](https://chatgpt.com/library?file_id=libfile_fde3_f-db4ed6e880e8819184af16adcab0f919_b935ec41b1cc8191b007cf5206d527ca&account_id=personal)
- [Parte 3](https://chatgpt.com/library?file_id=libfile_fde3_f-64e2bd6d10048191b4557e3fe15dc725_b935ec41b1cc8191b007cf5206d527ca&account_id=personal)
- [Parte 4](https://chatgpt.com/library?file_id=libfile_fde3_f-9a4f82f3d22c8191b9639a7504a1e8ee_b935ec41b1cc8191b007cf5206d527ca&account_id=personal)
- [Parte 5](https://chatgpt.com/library?file_id=libfile_fde3_f-ee1d9155d3e481918666ea9d8d1f95a7_b935ec41b1cc8191b007cf5206d527ca&account_id=personal)
- [Parte 6](https://chatgpt.com/library?file_id=libfile_fde3_f-de2d8931dcfc819183ca08812830c4c7_b935ec41b1cc8191b007cf5206d527ca&account_id=personal)
