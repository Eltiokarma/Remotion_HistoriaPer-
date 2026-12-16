# Muestra S6 v3 · informe

2026-12-11. Construcción del guion `guiones/v3/S06.md` (arbitraje `mesa/muestra2_arbitraje.md`). Pedido de Karma: «más gráfica sin
generar imágenes… mucha más animación hecha con código». Sin audio nuevo, sin imágenes nuevas y sin git.

- **Render:** `out/shorts/ep1_S06_v3.mp4` (composición `short-ep1-S06v3`; la v2 sigue registrada como `short-ep1-S06` para comparar).
- **Hoja de contactos:** `muestra/hoja_contactos_S06_v3.jpg` (132 cuadros: cada 2 s y cada beat del guion; 0,88 MB). Los cuadros sueltos
  están en `muestra/cuadros/S06_v3/` (fuera de git).

## 1. Qué se construyó

**Datos.** `videos/shorts/ep1/S06/v3/fuente.json` (la tabla §2 del guion tal cual: 12 tramos medidos de `s05.mp3` = las 17 tomas,
beats, textos, música, efectos y ambientes) → `scripts/shorts_foja_tramos.py` (nuevo: montaje por tramos medidos, sin aires; compara
cada beat con su palabra de whisper) → `s06_v3.json`. Formas → `scripts/shorts_formas.py` (nuevo) → `formas.json`: contornos de
180 puntos del alfa de `pina-esponjosa` y `barra-marcada` (polar, mismo origen: el morph es punto a punto), pella con ruido de semilla,
40 poros empaquetados, y la molienda (17 polígonos Voronoi, 10 anillos, trayectorias 1/d² de las gotitas). También `escenas.json`
(cambio, intensidad e intención por párrafo, las 5 cámaras con motivo, las excepciones `gota`, `ensenar`, `paleta`) y `fuentes.md`
(los rótulos nuevos con su página) en la misma carpeta.

**Piezas reutilizables nuevas** (`src/shorts/tinta/mundo/`):

| Pieza | Qué hace |
|---|---|
| `camara.ts` | encuadres, movimientos (C y ln s con la misma curva), `aPantalla`, `velocidadPico` (el medidor de px/s de la banda) |
| `Mundo.tsx` | capa del mundo recortada a la banda y 500–1260 con la transformación de la cámara; `useTrazo()` mantiene 6 px en pantalla a toda escala |
| `Caudal.tsx` | D2: cauce hueco ocre con gotas-cápsula a paso constante; filtro por gota (el desvío se lleva una de cada dos y después todas), rastro, punteado |
| `Formas.tsx` | D1/D7/D11: forma del alfa, `mezcla` (morph), `afilar` (el «cono»), `Contorno`, `Poros`, `RayasCerro` |
| `Molienda.tsx` | D3: roca que cae, se parte, gotitas a los anillos (que se llenan), lo sin plata al rastro, los anillos a la pella |
| `HornoCorte.tsx` | D4: campana en corte con rayado de tratado, cuenco, tres lenguas de fuego ocre/tinta con parpadeo de semilla |
| `Objetos.tsx` | almacén con corona, disco de lugar, sello vacío, fardo, caseta punteada, paño que exprime (sx · sy = 1) |
| `LibroRey.tsx` | el libro del rey fijo: numerales, renglones punteados, escritura roja con máscara de pluma, repaso, nota |
| `PalabraClave.tsx` | D10: velo de papel α 0,85 y la palabra con máscara de pluma |

Cambios a piezas existentes: `Flechas.tsx`/`Flecha.tsx` (grosor por escala, lienzo del mundo, flecha de flujo **punteada**, y
`puntosCurva` para que el caudal corra sobre la dentada); `Banda.tsx` (recortes de voz en cuadros fraccionarios, fundidos por toma,
`master_db`, suelta del ducking por ambiente; la v2 sigue compilando y suena igual salvo esos recortes, más precisos).

**Composición** `src/shorts/ep1/S06v3.tsx`: P0–P7 como el guion. Láminas de R2: `horno-desazogar` 2,0 s y `refinacion-noche` 2,5 s
(4,5 s, pegadas, sin atenuar, con flecha de señal); grabados con alfa: piña, barra, recua. Todo lo demás es tinta de código.

## 2. Desviaciones del guion (lo más cercano, anotado)

1. **Cámara (la más importante).** El guion pedía `pesado` en 40–43 cuadros, estimando ≤ 1000 px/s. Medido con `velocidadPico`: con
   `pesado`, los cinco movimientos dan 2095–2480 px/s, y `pesado` no baja de 1000 sin 86–102 cuadros. Van en **`solemne`, 61–72
   cuadros** (M1 226+72, M2 **446**+72, M3 973+66, M4 1509+61, M5 1898+72): pico 980–986 px/s. Consecuencias: M2 arranca 6 cuadros
   antes (los rótulos de G salen en 445); «esquema, no a escala» entra en c 300 y en c 1972; la re-entintada del desvío y su
   atribución, en c 1571 (y «Quiroz, p. 84» en 1574); el viaje de la piña a Lima, de 1972 a 2031. Cámara quieta: 85,9 %.
2. **La piña del horno** se forma dentro de la campana, apoyada en el cuenco (centro mundo 780, 1170 → pantalla 780, 960) y no en
   (780, 1040) de pantalla: ahí pisaba el fuego. M3 la lleva desde ahí.
3. **#1 «el rey perdía dos veces»: sin fundido.** Remotion aplica el volumen por cuadro (33 ms): un fundido de 10 ms no se puede
   escribir; el de 1 cuadro dejaría 33 ms a medio volumen. Arranca exacto en 94,56 s (recorte fraccionario, en el valle de −25 dB).
   Medido en el render: el primer salto de muestra es 0,023 (−33 dBFS), sin chasquido visible en la onda. #7 termina en 40,95 s
   (salida de 3 cuadros); #17 en 121,15 s (salida de 1 cuadro, el mínimo; el guion pedía 40 ms).
4. **Recua:** camina de x 120 a **540** (no 600: su cabeza pisaba la barra). Los asientos se escriben cuando la pata delantera
   cruza x 360, 480, 600 → `tic` en **c 1134, 1156, 1178** (guion: 1132, 1147, 1162).
5. **Golpe:** además de los dos círculos de corrector, un **velo de papel α 0,55** apaga el resto del mapa con dos huecos en los lugares
   de la pérdida (los círculos de 6 px no llegaban al umbral de cambio y el foco quedaba difuso).
6. **Paño, pella, vapor:** el paño es un lienzo de 3 pliegues que envuelve y exprime; las gotitas suben antes de las volutas (`Volutas` de v2).
7. **Rótulo «(DLE, *piña*…)»** no se escribe en pantalla (sería la 5.ª pieza con texto en c 958); va en `fuentes.md`.
8. **«¿Y si no la quintaban?»** queda bajo el velo de FRAUDE (c 1478–1508), como todo lo de la banda.
9. **Mezcla −14 LUFS:** voz −16 y toda la banda +1,7 dB al final (`master_db`). Con +2 dB medía −14,0 LUFS y −0,8 dBTP.
10. El riel conserva sus años a 34 px (pieza fija de la serie desde v2): es el único texto bajo 36 px.

## 3. Mediciones

| Qué | Meta | Medido |
|---|---|---|
| Duración | 79,67 s | **79,68 s** (2390 cuadros, 1080 × 1920, 12,7 MB) |
| Mezcla integrada | −14 ± 1 LUFS | **−14,2 LUFS** (LRA 5,2 LU) |
| Pico | ≤ −1 dBTP | **−1,1 dBTP** |
| Render | — | **161 s** (el primero, 162 s) |
| `tsc`, `npm run reglas` | verde | verde (208 archivos) |
| Beats contra la palabra de whisper | ±15 cuadros | máx. 8,4 (`a_barra`); los demás ≤ 7,9 |
| Cambios significativos (2 fps, sin subtítulo, ≥ 0,3 % de píxeles) | ≥ 70 | **87** |
| Mediana entre cambios | ≤ 1,5 s | **0,5 s** |
| Hueco máximo sin cambio | ≤ 3 s fuera de quietudes | **2,5 s**; 3,0 s en c 2010–2100 (contiene la quietud declarada 2040–2070); **4,0 s en el bucle** (c 2265–2389: tachón, «para otros» y rúbrica son trazos finos bajo el umbral) |
| Cambio de patrón | ≤ 10 s | cumple: en B y C el dispositivo cambia cada 2–4 s (molienda, paño, horno, lámina, morph; recua, morph a barra, quinto, venta, FRAUDE) |
| Cámara | ≤ 1000 px/s, ≥ 20 % quieta | 980 / 980 / 986 / 982 / 980 px/s; 85,9 % quieta |
| Láminas de R2 | ≤ 8 s | 4,5 s |
| Texto | rótulos ≥ 48, fuentes ≥ 36 | rótulos 48 (piña 72, pregunta 64, segunda pregunta 56), fuentes 36 α 0,85, subtítulos 64; FRAUDE 175 px = **720 px** de ancho medido (tope 720) |
| Alto útil | ≥ 50 % | 56 %: libro y 340–502, mundo 500–1260, subtítulo 1270–1420; nada indispensable bajo y 1420 (zona de botones de Shorts) |
| Tercio inferior (y > 1280) | ocupado | solo el subtítulo (por diseño del guion: el resto es zona de la interfaz) |
| Voz | 80,7 % | tramos 69,3 s con sus aires internos; audible según el guion 64,3 s |
| Silencio de música | ≥ 1,5 s | la pieza corta en seco en c 2224 (74,13 s); `s06-m3b` entra en c 2261 bajo −50 dBFS RMS los primeros 0,4 s → ≈ 1,6 s de silencio de música; bajo él, tono de sala a ≈ −35 dB RMS |
| Ventanas | — | pausa de 2,0 s del horno −28,5 LUFS (ambiente sin ducking); voz −13,7 LUFS |

## 4. Lo que queda a oído (y para Gerson)

1. **El arranque de #1** sin fundido (¿se oye «iel»?). Respaldo del guion: desde 94,33 s, todo +7 cuadros.
2. **#17:** la respiración antes de «y el» y la salida de 1 cuadro.
3. **Los primeros 2,25 s de la música** (cola de `ep1-tension_v2`) y el pico propio de la pieza bajo FRAUDE y M4 (−3 dB escritos).
4. **El silencio:** ≈ 1,6 s de música medidos en el archivo; el tono de sala queda; decidir si se oye como silencio pleno.
5. **Cámara `solemne`** en lugar de `pesado`: si se siente lenta en M1 y M5 (72 cuadros).
6. Los `tic` a −38 en sus nuevos cuadros, `23-mercurio` adelantado 41 cuadros, el ducking horneado de la pieza bajo esta voz.
7. La prueba con tres personas sin contexto (Enseñar §7, Plataforma §3·8) y la lista de Gerson del arbitraje §5.

**No hecho:** git y `roadmap/roadmap.json` (los hace quien commitea); `recursos/manifiesto.json` no se tocó (todas las imágenes
estaban en disco); `direccion_v2.md` sin editar.
