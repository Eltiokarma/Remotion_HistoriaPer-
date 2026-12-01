# Animatic del Ep. 3 · La deuda defraudada (guion v2) — informe

29 de noviembre de 2026. Pedido de Gerson: armar el animatic con el material que ya teníamos (islas guaneras, barcos, paisaje, mar, papeles, personajes) y usar Higgsfield para mejorar lo que haga falta, porque el material bueno era de la versión anterior del guion.

## Qué se hizo

1. **Guion para el oído.** Antes de la voz, se pasaron por las reglas del Prólogo las 107 frases del guion v2: 26 cambios para que ninguna palabra ni verbo se repita en dos oraciones seguidas. No cambia ningún dato ni cita. La tabla está al final de `guion-v2.md`.
2. **Voz nueva.** `eleven_v4`, una toma por escena, tono parejo (calmo y cálido, calmo y serio; solo baja en las personas esclavizadas, la cifra de Novoa, la palabra del episodio y la última frase). 10 min 12 s; con las colas, el video dura **10 min 30 s**.
3. **Una pieza nueva del catálogo, `Mesa`** (`src/escenas/Mesa/`): una escena que se arma solo con datos (capas que entran con su palabra y su peso, hijos que viajan con su papel, pilas que crecen, barras, flechas, tiza, engranaje, siluetas, velos y una cámara con motivo). Así el episodio es datos (`escenas.json`, generado por `animatic_construir.py` desde los tiempos reales de la voz) y la pieza queda para los demás episodios.
4. **Material reutilizado.** La galería del episodio (mar, islas, barco, Chincha, trabajadores, reclamante, comprador, intermediario, funcionario, vale, carpetas, cartas, oficio, recibo, monedas, libro de la ley, archivo, mesa), los medallones de Echenique, Elías, Torrico y Novoa, el grabado de 1855 y las láminas de VectorCraft de la muestra 15 (mapa del Perú, Estado, Gran Bretaña, flecha comercial). El sistema de la escena 3 que Gerson eligió (versión F: mesa desaturada, presentación en primer plano, un papel por dueño, cartón y tinta) se aplica a todo el episodio.
5. **Higgsfield: 7 imágenes nuevas, 14 créditos** (detalle en `fuentes.md`): tres medallones en silueta (mariscal, coronel, caballero mayor), el hacendado, la pila de reclamos viejos, un libro de 1855 y una carta de 1852. Con la galería como referencia de estilo, para que no se note el cambio de herramienta.
6. **Rótulos (§5).** 66 rótulos: personas con su cargo, fechas, cifras, lugares y citas con su página. `validar` no deja ninguno que no alcance a leerse a 17 c/s, salvo uno en el límite (Elías, 2,4 s justos).
7. **Música provisional** recortada de la biblioteca del canal (regla 16). El tema del canal entra con la tarjeta «Próximo · El lavado».

## Escena por escena

| ESC | Qué se ve | Material |
|---|---|---|
| 0 | La pila de vales crece de 5 a 24 con cámara quieta; el mar y la isla al costado; la pregunta; expediente, vale y carta caen en fila | galería, carta nueva |
| 1 | Recorrido por la mesa, un lugar por idea: mapa del Perú → Pisco → islas y barco → trabajadores en Chincha y el saco que sube al barco → Estado y «arreglada · 1849» → reclamos viejos → comerciante y hacendado → ley de 1850 y reclamo «reconocido» → tiza de «consolidar» → el vale y las monedas → el toque de Midas → Echenique en el archivo → tablero | VectorCraft, galería, Higgsfield |
| 2 | Comerciante ante el Estado; los dos huecos subrayados en la ley; el folio que cambia de mano; intermediario y funcionario; la firma tachada; las cuatro manos con un tic cada una; la pizarra con la definición (brilla la línea que se dice); se abre y quedan juntos el circuito y su nombre | galería |
| 3 | Novoa, Elías, Echenique y Torrico con presentación en primer plano; en «Días después» la mesa se apaga y el vale de 948 500 cae solo; silencio de 2 s; el recibo de Novoa; se abre al tablero | galería, medallones |
| 4 | La Fuente y Mendiburu (siluetas); las dos cartas con su transcripción y el subrayado de «de preferencia»; los vales que se dan vuelta a «La Fuente»; los coroneles alrededor de Torrico; Pío Tristán unido a Echenique; el grabado de 1855 y la cámara al cigarro | Higgsfield, galería, grabado |
| 5 | La línea de 1852 y los expedientes que se apilan antes de junio y octubre; la pila de 5 a 24; dos barras que no se suman; la palabra «los consolidados» quieta; el grabado vuelve desde el cigarro y se abre | galería, grabado |
| 6 | La red de Echenique y sus ministros; la *Vindicación* y «miles de familias» con la nota del corrector; las siluetas que quedaron fuera frente a los vales; el engranaje que se traba con grava; el método del Ep. 1 y la barra de 65 junto a la de 41 | Higgsfield, galería |
| 7 | La pregunta del Prólogo; la tesis de 1980 y el libro de 1987; «lujos» tachado; el viaje de Mendiburu a Londres con la carta a Murrieta y los dos sobres; negro y «Próximo · El lavado» | galería, VectorCraft |

## Auditoría hecha antes de entregar (cuadros a 960 × 540)

Se revisaron 48 cuadros de todo el video. Lo que falló en la primera pasada (A0) y se corrigió en la que se entrega (A1):

- El mapa del Perú salía negro: faltaba su fondo. Ahora va sobre el azul de la lámina.
- La mesa de cada lugar tapaba el borde del lugar anterior: los fondos ahora se dibujan antes que todo.
- El plano completo de Chincha traía un trabajador gigante encima de los chicos: se cambió por el paisaje limpio.
- El barco tapaba la isla; la carpeta de Londres se quedaba en el lugar siguiente; el reclamo de VectorCraft se salía de su lugar (se cambió por el folio de la galería).
- La tiza se cortaba a los lados y quedaba fuera de su caja.
- 17 rótulos no alcanzaban a leerse; se alargaron o se movieron. El ministro Torrico y su cita se movieron para no pisar el vale.

## Lo que falta o queda para Gerson

1. **Música de Suno** del episodio: la de ahora es provisional, de la biblioteca.
2. **Retratos**: La Fuente y Mendiburu van en silueta. El de Mendiburu (Courret) espera la licencia [VERIFICAR].
3. **Las islas de la galería tienen muelle y rampa**: queda el [VERIFICAR] de `fuentes.md` sobre cómo se embarcaba en Chincha.
4. Los vales de la pila no llevan texto: el vale «de cerca» está en la ESC 1.
5. La conversión `≈ 70–85 MILLONES DE SOLES DE HOY*` va como pie chico, como la aprobó Gerson; falta la nota del asterisco en la descripción del video.
