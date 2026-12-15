# sh03 V4c · T10: el mapa de Flandes a Sevilla

Pedido de Karma: «Cuando se diga comerciantes flamencos asentados en Sevilla, poner el mapa de España y Sevilla, Europa o lo
que creas necesario.»

Hoja antes y después: [`sevilla_v4c.jpg`](sevilla_v4c.jpg). Arriba está la ficha V4b; abajo, el mapa V4c, en los mismos siete
cuadros V4.

## Qué cambió

- **T10** (`src/shorts/animatic/sh03v3/planos/PlanosB9B10.tsx`): la ficha a máquina con la bolsa se reemplaza por
  `MapaFlandes` (archivo nuevo `src/shorts/animatic/sh03v3/MapaFlandes.tsx`). `MapaVirreinato.tsx` no se tocó: el tramo de
  0–19 s lo trabaja otra silla.
- **Tiempos** (en cuadros V3, como el resto; `retiempo.ts` los traduce a V4): `BT.flamencos` = 4394 y `BT.asentados` = 4411.
  Salen de `mapa_v3_a_v4.json`: «flamencos» V3 146,46 s y «asentados» V3 147,02 s, con `round(s × 30)`. `BT.sevilla` = 4432
  ya existía.
- **Cortes:** quedan duros y en el mismo lugar, en «comerciantes» (T9 → T10) y en «Antes» (T10 → T11). T8 (el nombre, con la
  ficha «Francisco Núñez de Villavicencio») y T9 (la bolsa) no se tocaron. La ficha del nombre sigue antes: es la persona, y
  el mapa es de dónde venía su dinero, así que el orden persona → bolsa → origen se conserva.
- **Sonido:** sale la chinche de la ficha (ya no hay ficha). Entran un roce de pluma bajo (`36-pluma-c`, volumen 0,08,
  de «asentados» a «Sevilla») mientras viaja el hilo y un `tic` (0,10) al llegar a Sevilla, como pide §4: el sonido cuenta el
  camino.

## Coreografía (cuadros V3 → segundos V4)

| Momento | Palabra | V3 | V4 (medido en el render) | Qué pasa |
|---|---|---|---|---|
| corte | «comerciantes» | 4375 | ≈ 143,6 s (c. 4308) | Europa occidental, cámara algo cerrada sobre el norte (z 1,5). Solo costas |
| Flandes | «flamencos» | 4394 | ≈ 144,2 s | aguada ocre difusa (una región, sin borde) y rótulo «Flandes» (10 c, `ligero`) |
| anuncio | 4 c antes de «asentados» | 4407 | | el camino entero punteado y el anillo de Sevilla, tenue: el destino se anuncia |
| viaje | «asentados» | 4411 → 4432 | ≈ 144,7 → 145,4 s | el hilo de tinta recorre el arco (`solemne`), con un punto al frente; la cámara lo sigue y se abre (z 1,5 → 1, `solemne`, 36 c) |
| llegada | «Sevilla» | 4432 | ≈ 145,4 s | el anillo se cierra, el punto crece y se escribe el rótulo «Sevilla» |
| quieto | | 4446 → 4465 | → 146,9 s | el viaje entero a la vista, quieto (más 0,3 s de sostén V4 antes de «Antes») |

Cada imagen llega con su palabra: Flandes, en «flamencos» (desfase 0 c); el hilo, en «asentados» (0 c); Sevilla, en «Sevilla»
(0 c). Fuente de los tiempos: `palabras.json` y `mapa_v3_a_v4.json`. **Observado** en los cuadros: el rótulo de Flandes se está
escribiendo en c. 4330, el hilo va por la mitad en c. 4352 y Sevilla está escrito en c. 4380.

## Decisiones

1. **Mapa en vez de ficha.** Karma lo pide, y además es un cambio de lugar: por §4 («el movimiento guía») no se salta, se
   recorre. La ficha decía «comerciantes flamencos / Sevilla» y repetía la voz, sin mostrar la distancia.
2. **El mismo lenguaje del mapa del virreinato:** mar achurado fijo en pantalla, tierra en luz con dos anillos de aguas, costa
   en tinta de 4,5 px, retícula punteada cada 10° y ocre para lo que se señala. No hay cartela, porque no hay nada que titular.
3. **Sin fronteras políticas** (ver fuentes). Flandes es una aguada difusa, no un territorio con límite. España no se pinta: se
   reconoce por la península.
4. **Dos rótulos, uno a la vez:** «Flandes» (7 caracteres, 0,41 s de lectura a 17 c/s; queda en pantalla 2,4 s V3 más el
   sostén) y «Sevilla» (7 caracteres; entero desde c. V3 4442, con 0,77 s más 0,3 s de sostén V4 hasta el corte). No se agregó
   «puerto de las Indias»: no hay fuente que lo ate a esta familia y sería un tercer rótulo en 3 s.
5. **Cámara con motivo:** el único movimiento es el viaje que dice la voz («asentados en»). Arranca despacio, viaja y frena
   (`solemne`) y termina abierta, con el camino entero a la vista. Hasta «asentados» (1,2 s) la cámara está quieta, y desde
   c. 4446 (0,6 s más el sostén) también. Mientras se mueve, lo único que se mueve además es el hilo, que es su motivo.
6. **Composición (esquema C, asimetría):** con la cámara abierta, Flandes cae en (730, 600) y Sevilla en (339, 1324), sobre el
   lienzo de 1080 × 1920. Los tercios son x 360 / 720 e y 640 / 1280, así que la diagonal une los dos puntos fuertes opuestos
   (desvíos de 10 a 44 px; calculado por la proyección, **inferido**). Los dos rótulos tienen el borde izquierdo en x 400
   (iguales, sin «casi»): «Flandes» sobre el mar del Norte, «Sevilla» sobre el Estrecho. `scripts/rejilla_cuadros.py` y
   `composicion_comprueba.py` están hechos para 16:9 y escenas.json, así que no se corrieron sobre este short vertical.
7. **El arco es esquemático:** una cuadrática que se abomba un cuarto de su largo hacia el oeste. No dibuja una ruta.
8. **Sin azar:** no hay nada procedural en el plano.
9. **Rojo:** no se usa (no es culpa ni corrección).

## Fuentes y licencia

- Dato: TEMPUS (Universidad de Antioquia), p. 59: «Sus caudales procedían, por rama materna, de comerciantes de origen flamenco
  asentados en Sevilla». Está ya en `biblia.md`.
- Geografía: Natural Earth 1:50 m (dominio público), por `world-atlas` 2.0.2 (`land-50m.json`, ISC). Es la misma fuente que el
  mapa del virreinato. Registro completo en `biblia.md` (2026-12-13 · T10).
- Cautelas: la costa es moderna (el Zuiderzee, mar abierto en 1696, sale como tierra, ~20–25 px). Las coordenadas de Flandes y
  Sevilla son de referencia general, no leídas en esta sesión.

## Medidas

- `npx tsc --noEmit`: sin errores. `npm run reglas`: 247 archivos sin violaciones. **Medido**.
- Render del tramo, cuadros V4 4300–4415 (116 cuadros JPEG, 540 × 960), en el contenedor de la sesión, no en la laptop de
  Gerson: 18,9 s de reloj. **Medido** con `date`. El «antes» se sacó igual del mismo tramo, con el código V4b.
- Revisión visual del agente sobre la hoja y los cuadros: correcta, **observado**. Karma todavía no lo aprobó.

## Pendiente

- Que Karma lo vea. Si quiere «España» rotulada o su contorno, hace falta una fuente del límite de 1696.
- Si el plano se acerca a Holanda en otra versión, resolver la costa del Zuiderzee.
- Con la apertura nueva (la otra silla), los tiempos V4 se corren solos por `retiempo.ts`. Hay que volver a mirar este tramo
  una vez que esté regenerado `mapa_v3_a_v4.json`.
