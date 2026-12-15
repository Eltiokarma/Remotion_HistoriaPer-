# Ronda 2 · silla Dibujo

## Cambios ajenos que tocan al dibujo

| Cambio ajeno | Respuesta | Ajuste / motivo |
|---|---|---|
| ANIMACION-5 (rayada y dentada con máscara) | ACEPTO | Coincide con DIBUJO-3. Máscara de trazo sólido de 22 px; el patrón queda fijo debajo. |
| ANIMACION-8 y DIRECCION-3 (gota solo cuando el mercurio es contenido; grano estático) | ACEPTO | Coincide con DIBUJO-5. La rúbrica pasa a ser la firma de los demás shorts (ver DIBUJO-12). |
| ANIMACION-2 (rastro #5f666c sólido, sin alfa) | ACEPTO | Con alfa, los cruces del trazo se oscurecen dos veces (`1−(1−a)ⁿ`). Rastro de 6 px en gris sólido; paso activo de 8 px. |
| ENSENAR-2 (rastro con α ≥ 0,6) y COLOR-7 (#8c8578) | RECHAZO la parte de alfa | Choca con ANIMACION-2. Una sola ficha: trazo y PNG del paso previo en #5f666c sólido. Rótulos previos en tinta plena. Decide el árbitro con COLOR-2: el mercurio solo vale en trazo ≥ 6 px. |
| COLOR-3 (gota sobre papel: relleno #5f666c, contorno tinta 4 px, brillo papel) | ACEPTO CON AJUSTE | Se conserva el degradado radial de `GotaMercurio`, pero la paleta oscurece sus cinco paradas para papel (la más clara a #c9cfd3 como brillo) y sube el contorno a 4 px. Sombra marrón al 25 %, no negra. Dos fichas, según fondo. |
| COLOR-4 (disco apagado = anillo hueco; ambos grupos en tinta) | ACEPTO CON AJUSTE | A 360 px de ancho un anillo de 4 px mide 1,3 px y desaparece. Anillo de 6 px hacia adentro (el diámetro no cambia), disco r = 14 con paso 34. El encendido es un relleno sólido que crece desde el anillo. |
| COLOR-5 (rojo #e0574b sobre negro) | ACEPTO | La cruz y el tachón sobre negro usan ese rojo; sobre papel, #b3261e. Son dos constantes del módulo de paleta. |
| COLOR-6 (flechas huecas con contorno 6 px y relleno papel; rótulos en tinta sobre lámina) | ACEPTO CON AJUSTE | Los rótulos sobre lámina llevan además halo (`paint-order="stroke"`, trazo del color del fondo ≈ ¼ del tamaño, `round`). Mejora la lectura sin cajas. |
| COLOR-2 (grano ≤ 0,08, texto fino solo en tinta/almagre) | ACEPTO | El grano es un solo fondo estático (DIBUJO-5). Se mide el fotograma real antes de fijar el valor. |
| ALINEACION-1/2 (retícula 96·303·510·717; centro 540 con ancho 720) | ACEPTO | Todos los `d` de las flechas se calculan desde esas constantes, no a ojo. Cargo en L: la esquina cae en una columna. |
| ALINEACION-3 (SF3: actas de 290 px, hueco de 140, flecha rayada en y 525) | ACEPTO CON AJUSTE | La flecha de 140 px es corta para una rayada de 28/18: dos rayas y media. Subir el hueco a 180 (actas 270 px) o dar rayado 20/14. Decide Alineación. |
| ALINEACION-5 (SF1: nodos con borde izquierdo en 96, rótulos en 372) | ACEPTO | Las flechas del proceso son verticales en x 216, con sagita de 30 px hacia la derecha (arco, principio 7 de §4), sin salir del marco. |
| ALINEACION-6 (paso 34 en ambas rejillas, x 96–436) | ACEPTO | Retiro el paso 44 de DIBUJO-10. El tamaño del disco sale de una sola constante. |
| ALINEACION-7 (folio con borde en 984; riel desde y 190) | ACEPTO | El folio y la rúbrica comparten línea base. |
| ENSENAR-1 (nodo 2 = `amalgama-en-cuenco`, la gota nace ahí) | ACEPTO CON AJUSTE | Una gota vectorial cae sobre un PNG grabado: salto de estilo. Se cubre con la misma sombra y el mismo grano encima de ambas, más un cruce de 6 cuadros al aplastarse. |
| ENSENAR-5 (máximo 2 tipos de flecha, rótulo junto a la punta) | ACEPTO | La flecha termina a 12 px de su rótulo; la punta lleva el rótulo, no lo cruza. |
| ENSENAR-8 (150 veces: moneda frente a montón) | ACEPTO | Reemplaza la barra de ANIMACION-6. Es mejor dibujo: 1 disco frente a 150 discos reales (30 000 / 200), empaquetados con circle packing de semilla fija. Cuenta exacta, no estimada. |
| ENSENAR-9 y ANIMACION-8 (gota solo en amalgama) | ACEPTO | Retiro la «bisagra gota → pella → piña»: ahora es gota → amalgama en cuenco (DIBUJO-6 reformulado). |
| ANIMACION-4 (SF2: ruta y piña ligadas al reloj del paneo) frente a DIRECCION-5 (la piña avanza solo en la quietud) | CHOQUE | Concilio: la **ruta se enciende** con el reloj del paneo (es el mundo que se recorre); la **piña** se mueve después, en los 2 s quietos, por el último tramo. Ruta y piña son dos piezas con dos relojes. |
| ALINEACION-4 (recuadro y 800–1115, ruta en 1180) frente a mi DIBUJO-8 | ACEPTO CON AJUSTE | Resuelvo mi contradicción: el panorama se escala a una ventana de 1150 px de alto (≈ 2680 px de ancho por paneo) y la ruta va en una **franja de papel** debajo (y 1150–1230), fija en pantalla y encendida por progreso. Reduce además la velocidad que preocupa a ANIMACION-4. Pido que Alineación y Diseño y animación lo confirmen. |
| DIRECCION-6 (Amat pesa más, Ulloa se encoge) frente a ALINEACION-3 (esquema A, mismos tamaños) | CHOQUE | Concilio: marcos iguales (constante); el peso progresa dentro del marco: Ulloa escala 1,00 → 0,92 y su trazo de marco baja de 6 a 4 px; Amat sube a 1,04 y 8 px (ANIMACION-7). Las flechas «según Ulloa» llevan su rótulo de atribución junto a la punta. |
| DIRECCION-7, ANIMACION-6 y SONIDO-8 (cómo se encienden los discos) | ACEPTO CON AJUSTE | Tres reglas en tensión. Solución de dibujo: la rejilla aparece por filas (≥ 150 ms entre filas), y la selección se enciende de golpe en un cuadro con un solo tic. Una base a la vez. |
| DIRECCION-4 y SONIDO-7 (vapor: 2 volutas o ninguna) | ACEPTO | Dos trazos con blur 6–10 y una sola subida, en «calienta». Sin turbulencia animada. |
| DIRECCION-1 (el hecho duro en el cuadro 0) | ACEPTO | La cifra se dibuja ya completa en el cuadro 0; la tinta que la acompaña empieza en el 6. |

## Mis cambios, revisados

- **DIBUJO-1, 2, 3, 4, 5, 7, 11:** se mantienen. DIBUJO-3 queda confirmado por Diseño y animación.
- **DIBUJO-6:** reformulado. La gota se usa solo en shorts de amalgama, y el puente es gota → amalgama en cuenco (no pella ni piña), con ficha de color para papel (COLOR-3).
- **DIBUJO-8:** reformulado. Ruta en franja de papel, piña con su propio reloj.
- **DIBUJO-9:** se mantiene. Mapa con puntos medidos en el PNG.
- **DIBUJO-10:** retirado y sustituido por ALINEACION-6 (paso 34, disco r = 14, anillo de 6 px).
- **DIBUJO-12 (nuevo): la rúbrica.** Un solo trazo dibujado a pluma con una curva fija (la misma en toda la serie, ancho de 5 px con remate redondo; si se quiere variación de presión, un polígono relleno revelado con máscara). Se traza una vez, en `paso` (27 cuadros), `ligero`, en los últimos 1,2 s. Afecta a Diseño y animación y a Sonido (`lapiz` a −36), y es la firma de los shorts sin gota.
- **DIBUJO-13 (nuevo): constantes únicas.** Un módulo con la retícula, los pasos de disco, los tres rojos (#b3261e sobre papel, #e0574b sobre negro, #5a1f38 despojo) y el gris del rastro, para que ninguna pieza use un color suelto. Afecta a Color y a Alineación.

## Riesgo que queda
- Cinco sillas piden elementos a la vez en SF1 y SF3: cada pieza dibujada debe entrar por turno, o el trabajo vectorial no se verá. El árbitro debe fijar un tope de piezas por plano antes de pedir más dibujos.
