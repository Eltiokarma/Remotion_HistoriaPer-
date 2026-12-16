# sh03 · V3 · bloques 1 y 2 (0–30 s) · versión v3d

Constructor, 2026-12-12. Responde a `auditoria_b1b2.md`. Render de trabajo: `out/shorts/ep1/ep1_sh03_v3d_b1b2.mp4` (cuadros 0–899, con
la voz; fuera de git). Hojas: `b1b2_v3d_contactos.jpg` y `b1b2_v3d_contactos_gris.jpg` (un cuadro por segundo).

Etiquetas: **[medido]** (instrumento con registro), **[observado]** (lo vio el constructor en los cuadros), **[inferido]**,
**[desconocido]**. Nada de esto está aprobado por Gerson ni por Karma.

## 1. Qué cambió en el código

- `sh03v3/mundo3.ts` (nuevo): la geografía del mundo en un solo lugar. Muralla, puerta, sitial, comerciante, corona, horqueta del
  camino real, tres ramales con su pueblo y su funcionario, y el corregidor.
- `sh03v3/Lima.tsx` (reescrito): Lima y el campo en estilo plano. Masas de tinta, luz y ocre con un solo contorno. Sin pluma, sin
  huertas y sin río.
- `sh03v3/elenco3.tsx` (nuevo): envoltura del elenco de `personajes2/`, usado solo por su API (`figura2`, `rigDe2`, `entrePoses2`,
  `FiguraPlana`, objetos2). Hace tres cosas: coloca la figura en el mundo, la dibuja con una aguada que baja (`Plana`) y pone el
  rótulo con su filete (`Rotulo3`). No se tocó ningún archivo de `personajes2/`.
- `sh03v3/ArbolSh03.tsx`: rehechos el mundo, la etiqueta, las fichas y los rótulos de 0–30 s. Las poses se animan con
  `entrePoses2` + `tramo` y los pesos del canal. Los bloques siguientes (la fila, los hilos y la provincia) siguen con las piezas
  de la v3.
- `sh03v3/beats.ts`: los beats nuevos y los encuadres E1, E1b, E2 y E3 rehechos para el mundo nuevo.
- `sh03v3/MapaVirreinato.tsx`: la cartela sale en 4 c (M-3) y se quitaron las islas de menos de ~1000 km² (D10).

## 2. Por punto de la auditoría

| Punto | Qué se hizo | Estado |
|---|---|---|
| D1–D2 (quién es quién) | El elenco nuevo distingue a cada figura por la regla del short: NEGRO para quien manda o cobra (funcionarios, corregidor), CLARO para quien paga (comerciante). Cada uno lleva su atributo: el comerciante su bolsa, los funcionarios su talega y su vara, el corregidor su vara de justicia de cuerpo entero | hecho **[observado]** |
| D5 (corona) | La corona va en tinta en su beat. Con «cargo» (21,24) baja un paso (opacidad 0,55) para que las fichas manden | hecho |
| D6 (dónde están «los de abajo») | El camino real sale por la puerta de la muralla y se abre en tres ramales, cada uno con un pueblo y un funcionario. El camino se dibuja con «cobrándoles» (13,04) y cada pueblo aparece cuando llega su ramal | hecho |
| D8 (fondo plano) | Fondo nuevo (§3). Se quitó el filtro de pluma | hecho |
| D10 (islitas) | Filtro por área (`geoArea` > 2,5·10⁻⁵ sr) | hecho; no se midió cuántas islas cayeron **[desconocido]** |
| M-1 (el puente sale entero) | Funcionarios, flechas y bolsa punteada salen juntos en 8 c en c 478 | hecho |
| M-2 (la bolsa se vacía con la flecha) | `lleno = 1 − 0,85 · tramo(plata)` | hecho. En la pose «paga» la bolsa abierta todavía muestra monedas con lleno 0,15 **[observado]** |
| M-3 (cartela) | Sale en c 78–82 | hecho |
| M-4 (cámara bajo 1000 px/s) | Ver §4 | hecho **[medido]** |
| M-5 (fichas junto a lo que explican) | Ficha 1 «Comprado a la Corona / 1696» con su filete a la etiqueta del precio. Ficha 2 «Premio del rey / Castelldosrius, 1702» con su filete a la corona | hecho |
| M-6 («Lima» con la cámara quieta) | M2 termina en c 518 y «Lima» empieza a escribirse en c 519 | hecho |
| M-7 (el precio como primer pico) | El velo de luz sube el fondo un paso (hasta 0,34) entre «250» y «virrey». La cifra va en tinta sobre luz y la plata sube con la flecha mientras la bolsa se vacía | a medias: ver §5 |
| M-8 (los viajes no deben ser el pico) | El fondo se atenúa hacia el ocre liso durante cada viaje (0,62·sin πk), sin rótulos nuevos durante el viaje | **no se logró**: ver §5 |
| M-9 (el tronco termina en la vara) | El tronco baja del pie del sitial, cruza la plaza y la puerta, gira a la izquierda sobre los pueblos y cae sobre el pomo de la vara | hecho **[observado]**, c 895 |
| M-10 (viñeta en B) | El tercio de abajo se funde al ocre entre M2 y «Debajo» | hecho |
| Superposición de rótulos (nueva) | En la primera vuelta, «un comerciante» y «inversión» se encimaban en 9–10 s. Ahora «un comerciante» sale en c 261, antes de «inversión» | corregido en la vuelta 2 |

## 3. Por qué está cada elemento del fondo

- **Ocre de fondo, no papel.** La luz sobre papel da 1,18:1 y las figuras claras desaparecían. Sobre ocre (#C2A878) la tinta da
  6,76:1 y la luz se lee por su contorno **[medido]**.
- **Cielo y cerros lejanos en valores cercanos al ocre.** Son la capa más lejana: dan profundidad por valor, sin dibujo que compita.
- **Caserío, torres y palacio a media luz.** Dicen «Lima, ciudad del virrey» y quedan detrás del sitial, que es el único objeto de
  tinta plena arriba. La portada del palacio es genérica: su forma no viene de una fuente **[VERIFICAR si se quiere afirmar algo]**.
- **Plaza y dos filas de manzanas.** La cuadrícula es la ciudad de españoles y separa el arriba (Lima) del abajo.
- **Muralla con su puerta.** Es la línea que parte el cuadro en arriba y abajo. Por la puerta sale el camino del mando y por ella
  entra la plata. También tapa la cadera del comerciante (que es de medio cuerpo), así la cámara no deja ver el corte.
- **El campo, casi liso.** Es el lugar de «los de abajo». Queda vacío hasta que la voz lo nombra.
- **El camino real con tres ramales a tres pueblos.** Es el «muchos abajo» del guion: un funcionario por pueblo y la plata que
  converge en la horqueta. Sin huertas y sin río: no los nombra la voz y competían con el camino.

## 4. Medidas

**Cámara (pico del cuadro completo, px de diseño/s, esquinas de 1080 × 1920)** **[medido]**, con el script analítico
`vel2.ts`, la misma proyección y el mismo peso que el render:

| Movimiento | Cuadros | Peso | Pico |
|---|---|---|---|
| M1 E1 → E1b | 279–318 | natural | 761 |
| M2 E1b → E2 | 478–517 | solemne | 699 |
| M3 E2 → E3 | 763–852 | solemne | 901 |
| M4 E3 → E4 (bloque 3) | 1064–1143 | solemne | 972 |

- **Cámara quieta:** 730 de 900 cuadros, el 81 % de 0–30 s **[medido]** (suma de las duraciones de M1, M2 y M3).
- **Tramo más largo sin cambio visible** (diferencia media < 0,05 en grises a 135 × 240): 70 cuadros (2,3 s), c 524–593 **[medido]**.
  Ningún tramo supera los 3 s.

**Palabra → imagen** (desfase = imagen − palabra; tiempos de `palabras.json`; inicio de cada `tramo` en `beats.ts`) **[medido]**:

| Imagen | Palabra (s) | Imagen (s) | Desfase |
|---|---|---|---|
| comerciante | «comerciante» 3,32 | 3,33 | 0,0 |
| «un comerciante» | 3,32 | 3,70 | +0,38 |
| etiqueta en blanco | «250» 4,50 | 4,20 | −0,30 (en blanco; la cifra se escribe en 4,50) |
| flecha de plata, «250» | 4,50 | 4,50 | 0,0 |
| sitial en luz, «virrey» | 6,30 | 6,30 | 0,0 |
| «inversión» | «lógica» 8,84 | 8,84 | 0,0 |
| bolsa que espera | «esperaba» 10,60 | 10,60 | 0,0 |
| bolsa que baja | «recuperar» 11,06 | 11,06 | 0,0 |
| bolsa crece | «más» 12,50 | 12,50 | 0,0 |
| camino real | «cobrándoles» 13,04 | 13,04 | 0,0 |
| funcionarios (los tres) | «funcionarios» 13,82 | 13,83–14,10 | +0,0 a +0,27 |
| plata que sube | «abajo» 14,44 | 14,44–14,64 | +0,0 a +0,2 |
| «Lima» | 17,20 | 17,30 | +0,10 |
| corona | «rey» 19,68 | 19,68 | 0,0 |
| «rey de España» | «España» 19,92 | 19,92 | 0,0 |
| ficha 1 / ficha 2 | «una forma» 23,26 / 23,50 | 23,06 / 23,60 (empiezan a caer 6 c antes del golpe) | −0,2 / +0,1 |
| tronco | «Debajo» 25,42 | 25,62 | +0,20 |
| contorno punteado del corregidor | «corregidor» 28,16 | 27,75 | −0,41 (anuncio punteado) |
| corregidor y «corregidor» | 28,16 | 28,43 | +0,27 |

El sitial aparece apagado (tapiz en tinta) desde el medallón, a los 2,4 s, antes de «virrey». Es el escenario; se enciende con la
palabra.

**Rótulos.**
- Contraste **[medido]**: tinta sobre luz 12,84:1; la segunda línea de las fichas (sombra sobre luz) 5,72:1; el borde de la
  tarjeta contra el fondo, 6,76:1.
- Simultaneidad **[observado]**: como máximo 4 con texto encendidos (20 s: etiqueta, virrey, Lima, rey de España; 24 s:
  etiqueta, virrey y las dos fichas), y como máximo 2 nuevos a la vez.
- Lectura **[medido]**: «rey de España» tiene 13 caracteres y queda 1,3 s (necesita 0,76 s); «Lima», 3,9 s.

**Actividad por tramo de 2 s** (suma de la diferencia media entre cuadros, grises a 135 × 240) **[medido]**:

| 0–2 | 2–4 | 4–6 | 6–8 | 8–10 | 10–12 | 12–14 | 14–16 | 16–18 | 18–20 | 20–22 | 22–24 | 24–26 | 26–28 | 28–30 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 122 | 71 | 91 | 19 | 150 | 55 | 4 | 13 | 167 | 1 | 2 | 16 | 39 | 373 | 17 |

Dividido por 60 da la media por cuadro de la auditoría. El precio (4–6 s) sube de 1,18 a 1,52 de media.

## 5. Qué no convence

- **El precio no es el segundo más activo: es el quinto** **[medido]**. Los picos siguen siendo los viajes de cámara (M3, M2, M1)
  y el zoom del mapa. El velo de viaje (0,4 → 0,62) apenas los bajó (M3 de 400 a 373). La métrica premia el área que cambia, y en
  un viaje cambia todo el cuadro. Si el criterio se mantiene, la salida es de montaje y no de acabado: un fundido en lugar de
  traslado en M1 (que es corto y no es un recorrido) o un M3 más corto con E3 más cerca. Eso cambia el recorrido del tronco, así
  que no lo decidí solo.
- La bolsa vacía en la pose «paga» todavía muestra monedas **[observado]**.
- Al final de 0–30 s queda vacía la mitad de abajo del cuadro: el corregidor está arriba y la provincia (bloque 3) todavía no
  llega **[observado]**.
- El hilo de «funcionarios / de abajo» va al pie del funcionario del centro, y su tarjeta queda baja, en el campo vacío. Se lee,
  pero queda lejos de los otros dos **[observado]**.
- Textos que no salen de `rotulos.md`: «Lima» e «inversión» vienen del plan (lugar y concepto que nombra la voz). Las fichas
  tienen su fuente en el plan (§2.1: Quiroz p. 71 y p. 94).
- El sonido de bolsa sigue en «pesos» (5,54), cuando la bolsa ya se vació con la flecha (4,50–5,40). Lo decide la silla de sonido.
- Los bloques 3 en adelante (la fila de tributarios, los hilos, el nudo y la provincia) siguen con las figuras viejas de `piezas.ts`.
  No combinan con el elenco nuevo **[observado]**.
- No se hizo la prueba sin sonido con otra persona ni la revisión en un teléfono **[desconocido]**.

## 6. Render

- Máquina: el contenedor de la sesión (no la laptop de Gerson). Chrome Headless Shell 1243.
- Vuelta 1: 37 s. Vuelta 2: 54 s. Vuelta 3, la final: no la cronometré **[medido / desconocido]**.
- Salida: 900 cuadros, 30,016 s según ffprobe **[medido]**.
- Vueltas de corrección con cuadros a tamaño real: 3.
  - Vuelta 1: tronco con bucle, bolsa punteada enorme, fichas encimadas a la etiqueta.
  - Vuelta 2: rótulos encimados en 9–10 s, la flecha del tronco cruzaba «virrey», «funcionarios» tapaba la convergencia.
  - Vuelta 3: el velo de viaje.
