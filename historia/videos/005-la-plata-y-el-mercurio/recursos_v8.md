# Recursos generados para la v8 del Ep. 1: la carta de Panamá (ESC 6) y la cuenta (ESC 9)

3 de diciembre de 2026. Las imágenes que piden la cola nueva de la ESC 6 y la ESC 9 reescrita de [`guion-v6.md`](guion-v6.md) (plan: [`plan_revision_s06_s09_2026-12-03.md`](plan_revision_s06_s09_2026-12-03.md), §4). Se llama v8 porque `recursos_v7.md` es de otra tarea del mismo día (expresiones de personajes); este archivo no toca nada de esa. **Ninguna está aprobada por Gerson.**

Ruta: `H8` = `public/videos/005-la-plata-y-el-mercurio/imagenes/higgsfield/v8/` (fuera de git, subida a R2 con `npm run recursos:subir`). Las hojas originales, en `H8/hojas/`.

## Cómo se hizo

- **Antes de generar** se revisó lo que ya había (manifiesto de R2): la reja, el cofre chico, la llave de la caja real, el pliego lacrado y el abierto, el nombramiento con sello, las monedas y barras de plata y el medallón de Alasta. Se reusa lo que sirve (la reja va dentro del medallón nuevo; `moneda-plata.png` y `barra-marcada.png` en la cuenta). Se generó solo lo que faltaba o no servía tal cual: la orden real con sello colgante, la carta con una lista de renglones, la copia con la nota de Amat, el arca de la caja real, lo que el virreinato producía además de plata, y las siluetas de Beranger y de Alasta preso.
- **Modelo:** `gpt_image_2_6` vía Higgsfield, calidad `high`, `2k` (2 créditos cada una), fondo `transparent`, 16:9 (2688 × 1520). Tres hojas.
- **Estilo:** las dos hojas de objetos con la hoja de recortes de cargos de la v5 como referencia (`96feba9f-2c74-429a-ae18-a421bb59707d`, el trozo `[VOX]` de [`recursos_v4.md`](recursos_v4.md)); la de siluetas, con la hoja de medallones de la v5 (`78f81a29-f723-4716-9e23-f36147f1a7ac`).
- **Recorte:** `python3 videos/005-la-plata-y-el-mercurio/recortar_v8.py <carpeta de las hojas>` (desde `historia/`): cada mancha de alfa es una pieza, ordenadas por fila y columna; 0 créditos.
- **Revisión:** cada hoja se miró al bajarla y cada pieza ya cortada en los cuadros sueltos (`out/cuadros/a7-s06-s09.jpg`). Sin texto legible: los renglones de las cartas son garabatos, como pide la regla de no inventar la lista.

## Saldo y créditos

| Momento | Créditos (`balance`) |
|---|---|
| Antes | 50,53 |
| Después | 44,53 |
| **Gastado** | **6** = 3 hojas a `2k` × 2. Ninguna repetición ni descarte |

## Tabla

| Archivo | Tamaño | Escena · frase | Prompt resumido | Job | Cr. | Cotejo | Estado |
|---|---|---|---|---|---|---|---|
| `H8/orden-real-sello.png` | 745 × 1434 | ESC 6 · «Madrid ya había aceptado relevarlo» | `[VOX]` orden real: pliego con corona grabada, renglones ilegibles y sello de lacre colgante de cordón rojo y gualda | `f3385965-a132-4b48-a5df-3056186ea57a` | (hoja) 2 | sin cotejo de detalle (la forma de una real orden de 1764) | hecha |
| `H8/carta-lacrada.png` | 674 × 483 | ESC 6 · «una última carta» | `[VOX]` carta doblada con lacre rojo | ídem | (hoja) | sin cotejo de detalle | hecha |
| `H8/carta-lista-abierta.png` | 616 × 1110 | ESC 6 · «le enumeraba los delitos» | `[VOX]` la misma carta abierta: la página llena de renglones ilegibles en forma de lista, el lacre roto | ídem | (hoja) | Sin texto: la lista no está en el libro | hecha |
| `H8/copia-con-nota.png` | 536 × 672 | ESC 6 · «una copia que el propio Amat mandó a Madrid» | `[VOX]` copia doblada con una nota más chica clavada encima | ídem | (hoja) | Q, n. 74 (la copia va incluida en la carta de Amat al Consejo) | hecha |
| `H8/medallon-silueta-beranger.png` | 865 × 899 | ESC 6 · los delitos (en pantalla, no en la voz) | Medallón-silueta: funcionario recién llegado, tricornio, capa de viaje, cartera de papeles bajo el brazo | `0c797a2b-235d-4ab8-b19c-025fe8a72f56` | 2 | Sin retrato: silueta. Q, p. 90 («Carlos Beranger, un dependiente del propio Amat») | hecha |
| `H8/medallon-silueta-alasta-preso.png` | 868 × 901 | ESC 6 · «Juan de Alasta» | Medallón-silueta: caballero sentado, encorvado, la cabeza entre las manos, tras barrotes | ídem | (hoja) | Sin retrato. Q, p. 90 («Languideciendo en prisión») | hecha |
| `H8/medallon-silueta-alasta-libre.png` | 866 × 901 | — (de reserva) | El mismo caballero de pie, libre | ídem | (hoja) | Para una escena anterior a la prisión, si hace falta. No se usa | hecha, sin uso |
| `H8/arca-caja-real.png` | 1036 × 707 | ESC 9 · «La primera es el gasto» | `[VOX]` arca de caudales de madera con flejes y tres candados | `8c1c151c-3c96-40e3-b57f-153aef27ea3f` | 2 | **En pantalla no se escribe «arca de tres llaves»**: no se buscó respaldo; el rótulo dice solo «gasto del gobierno del virreinato» | hecha |
| `H8/pila-pesos-plata.png` | 505 × 734 | ESC 9 · «unos dos millones de pesos al año» | `[VOX]` pila de pesos de ocho de plata | ídem | (hoja) | sin cotejo de detalle (el cuño es genérico: cruz, castillos y leones) | hecha |
| `H8/saco-maiz-papas.png` · `fardo-tela-obraje.png` · `botija-vino.png` · `alforjas-arriero.png` | 853 × 749 · 927 × 709 · 593 × 778 · 1084 × 735 | ESC 9 · «el PBI, todo lo que producía el virreinato» | `[VOX]` maíz y papas, tela de obraje, botija de vino, alforjas de arriero: lo que no era plata | ídem | (hoja) | Son ejemplos genéricos de producción colonial, no datos: el PBI de Quiroz sale de la plata (nota a del cuadro 1.2) | hecha |

## Lo que no se generó y por qué

- **Un mapa chico Panamá–Lima–Madrid** (plan §4.1). El mapa del episodio llega hasta 4° N y Panamá está a 9° N; un mapa nuevo pedía calcar otra costa (como se hizo en la v5) y no cabía en esta tanda. La carta se cuenta en el tablero: la ficha `PANAMÁ · 5 DE DICIEMBRE DE 1764` y la flecha `A LA CARA: CARTA A AMAT`. Queda como decisión de Gerson.
- **Una pila de monedas en varios tamaños.** No hizo falta: los tamaños de la cuenta son cuadrados de área proporcional, calculados desde el cuadro 1.2 en `animatic_escenas.py`.

## Para pasar a `fuentes.md`

Pasado el 3 de diciembre de 2026, sección «Recursos de la v8».
