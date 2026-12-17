# Voz de sh03 partido en dos (2026-12-16)

Las dos partes salen de la voz de sh03 V4e (`../../v4/voz/sh03_v4_voz.mp3`, 195,87 s), cortadas en el aire entre frases, más dos
tomas nuevas. El guion es `../guiones.md`, con los cambios de Karma del 2026-12-16 y el cotejo con Quiroz.

| Archivo | Qué es |
|---|---|
| `../../../../../../public/shorts/ep1/sh03/partido/parte1_voz.mp3` | Voz montada de la parte 1, mono, 128 kb/s (la que usa Remotion) |
| `../../../../../../public/shorts/ep1/sh03/partido/parte2_voz.mp3` | Ídem, parte 2 |
| `parte1.json`, `parte2.json` | `mapa`: las piezas en orden, con su tramo de salida y su tramo de la V4e (o la toma nueva, con sus palabras); `palabras`: Scribe sobre el MP3 final |
| `tomas/` | Las seis tomas originales de ElevenLabs (MP3 a 192 kb/s) y su Scribe. Están en git para que no se pierdan como las de V3–V4e |
| `generacion.json` | Los pedidos exactos de cada toma y cuál se eligió |
| `gen.py`, `scribe.py`, `medir.py`, `montaje.py` | Los scripts que se usaron (rutas del scratchpad de la sesión; se corren desde la carpeta de las tomas) |

## Tomas nuevas

- **Voz y ajuste:** «Joder Jolines» B (`sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, stability 0.35, similarity_boost 0.8, style 0.35,
  `language_code` es, sin `speed`). Tres tomas por tramo.
- **N1** (el gancho, texto de Karma): `[serious] En una tierra donde el cargo de virrey se compraba, en cada provincia, un corregidor
  les exigía a los indios, el pueblo conquistado, de cuatro a nueve pesos al año: el tributo para el rey. [thoughtful] Aunque no es de
  sorprender que este cargo también se comprara.` `previous_text` = «Virreinato del Perú, mil seiscientos noventa y seis.»;
  `next_text` = la frase 15 («Desde mil seiscientos setenta y ocho…»).
- **N2** (el cierre): `[calm] Y aun así, la venta de cargos duró hasta mil ochocientos doce.` `previous_text` = el golpe.

Las seis dicen el texto completo (Scribe) y no tienen eventos de audio. Medido sobre el habla (graves 80–300 Hz contra medios
300–3000 Hz; sílabas por segundo sin las pausas de más de 0,15 s; fundamental de la última palabra):

| Toma | Graves − medios | Síl/s | F0 última | Nota |
|---|---|---|---|---|
| N1_t1 | +0,3 dB | 6,34 | 111 Hz | la más rápida |
| N1_t2 | +0,6 dB | 6,20 | 193 Hz | termina arriba (o error de octava del estimador) |
| **N1_t3** | **+1,0 dB** | 6,26 | 108 Hz | **elegida:** la más cercana en graves a sus vecinas (frase 0: +5,9; frase 15: +0,4) y el final cae |
| N2_t1 | 0,0 dB | 5,18 | 120 Hz | |
| **N2_t2** | **+0,9 dB** | 5,24 | 120 Hz | **elegida:** graves más cerca de las vecinas (golpe −1,3; frase 27 +4,6) |
| N2_t3 | +0,8 dB | 5,35 | 123 Hz | |

N1 va a unas 6,3 síl/s en las tres tomas, por encima de las 5,8 de referencia (`FLUJO_SHORTS.md` regla 13): es la frase más rápida
de la parte 2. Si Karma la oye apurada, la salida es regenerarla con `[slow]` (regla 14). **Nadie la escuchó todavía.**

## Montaje

Por muestras, a 44,1 kHz (`montaje.py`):

- Cada toma se recorta de 0,06 s antes de la primera palabra a 0,12 s después de la última, se iguala a la sonoridad de las frases
  vecinas de la V4e (N1: +7,3 dB, a −15,4 LUFS; N2: +6,5 dB, a −16,3 LUFS) y pasa por el limitador de V3/V4 (alimiter a −2,2 dBFS
  sobremuestreado a 176,4 kHz).
- Los cortes de la V4e caen en el punto de menor energía del aire entre dos frases (−70 a −81 dBFS, o silencio digital donde la
  auditoría del 12-12 había insertado silencio). Fundidos de 10 ms en cada pieza. Derivada máxima en ±5 ms de cada empalme: −64 a
  −90 dBFS (sin salto de muestra).
- Pausas: donde el aire que queda no llega a la pausa del guion, se agrega silencio digital entre las piezas.

| Parte 1 | Pausa (palabra a palabra) |
|---|---|
| «España.» → «Y abajo de todo» | 1,0 s (guion [PAUSA 1.0]) |
| «tributo.» → «Y esa plata» | 0,6 s (corte de Karma: entra desde «y esa plata») |
| «libro.» → «Así» | 1,0 s (guion; era 0,85) |
| «prohibirlos.» → «La venta de cargos» | 1,2 s (guion) |
| «al Perú.» → «¿Era corrupto?» | 1,8 s (guion; era 1,3): el silencio de la parte 1 |

| Parte 2 | Pausa |
|---|---|
| «1696.» → N1 | 0,64 s, como en la V4e |
| N1 → «Desde 1678» | 0,66 s |
| «provincia.» → «El corregidor cobraba el tributo» (frase 9, repuesta) | 1,0 s |
| «libro.» → «El corregidor cobraba incluso» | 0,9 s |
| el golpe → N2 | 1,74 s (el [SILENCIO] de la V4e, sin tocar) |

## Mediciones (MP3 final, ffmpeg)

| | Parte 1 | Parte 2 |
|---|---|---|
| Duración (ffprobe) | 104,385 s | 102,766 s |
| Sonoridad integrada | −16,0 LUFS | −16,0 LUFS |
| LRA | 3,6 LU | 3,6 LU |
| Cotejo Scribe contra el guion | completo, sin eventos de audio | completo, sin eventos de audio |

Silencios a −50 dB de 0,75 s o más (fin, duración): parte 1 en 19,0 (1,52), 24,1 (0,91), 35,8 (0,89), 55,5 (1,09), 89,5 (1,71),
99,6 (0,91); parte 2 en 33,8 (0,97), 42,9 (0,86), 63,2 (1,01), 77,7 (0,98), 98,3 (1,54).

**Costo:** lo que viene de la V4e pasa por otra codificación MP3 (la séptima en lo que no cambió desde V3). Desconocido de oído.

## Ronda 1 de Karma sobre la parte 2 (2026-12-16)

Karma vio la parte 2: «Quitar 0.33 al 0.42» (la frase 9, «El corregidor cobraba el tributo… un libro», repetía lo que N1 ya dice y lo
que está escrito en pantalla) y «cambiemos el final, es muy súbito… como nunca se les castigó, el final es triste y eso está bien».

- **Fuera la frase 9.** «provincia.» sigue a «El corregidor cobraba incluso» con la pausa original de la V4e (1,08 s): la V4e ya
  iba así, así que es una sola pieza continua `v4[78,357–147,381]`.
- **El final N3**, tras N2 y 1,1 s de pausa: «[serious] ¿Y los corregidores? Al dejar el cargo, a cada uno le hacían un juicio.
  [sad] Pero le pagaban al juez… y se iban sin castigo.» Fuente: Quiroz (2013), p. 68, citando el «Discurso» de Jorge Juan y
  Antonio de Ulloa: «al finalizar su mandato, los corregidores y otras autoridades locales, incluidos los virreyes, simplemente
  sobornaban al juez encargado de la tradicional averiguación oficial, para evitar el castigo efectivo» (el juicio de residencia,
  pp. 68–69 de la ficha). Tres tomas (`gen.py`, mismos ajustes), las tres completas en Scribe y sin eventos de audio:

  | toma | habla | síl/s | f0 última | pausas |
  |---|---|---|---|---|
  | N3_t1 | 7,86 s | 6,51 | 114 Hz | 0,62 · 0,26 · 0,60 · 0,54 |
  | N3_t2 | 8,12 s | 6,27 | 124 Hz | 0,56 · 0,30 · 0,62 · 0,58 |
  | **N3_t3** | 8,30 s | 6,38 | 109 Hz | 0,64 · 0,24 · 0,68 · 0,62 |

  Elegida **N3_t3**: las pausas más largas (en «juicio» y «juez», donde cae el peso) y la caída más grave en «castigo» (cierra).
  Nadie la escuchó.
- **Pausa tras «en cada provincia,»:** se probó +1,0 s para el mapa de cinco ciudades. En la ronda 2 Karma la sintió como un
  vacío («corriendo el audio un segundo hacia atrás») y se quitó: la voz vuelve a ser la de la ronda 1, muestra por muestra
  (comprobado), y el mapa comparte plano con el corregidor.
- **Parte 2 nueva:** 103,116 s; −16,0 LUFS integrados (ebur128 sobre el MP3), LRA 4,3 LU; Scribe completo («¿Y los corregidores?…
  se iban sin castigo.»), sin eventos de audio. `montaje.py solo2` rehace solo la parte 2 (la parte 1 no se tocó).
  Mapa: v4[0–3,375] · silencio · N1 [3,80–20,06] · silencio · v4[78,357–147,381] → 20,272 · N2 [89,296–93,716] · silencio ·
  N3 [94,656–103,116].

## Ronda 4 (2026-12-17): la parte 2 rearmada

- **N5** (`gen5.py`): de «Virreinato del Perú, fines del siglo diecisiete» a «por la fuerza» (texto en `../guiones.md`), mismo ajuste B;
  `next_text` = la frase 20. t1 sin etiqueta de ritmo, t2 y t3 con `[slow]` (casi no frena: 6,7 / 6,5 / 6,4 síl/s). **Elegida t2**:
  las pausas más largas, final que cae (163 Hz) y graves +0,8 dB, entre la frase 0 (+5,9) y la 20 (−1,0). N4 (`gen4.py`, el mismo
  texto sin el ancla) quedó en `tomas/` sin usar: Karma cambió el ancla mientras se generaba.
- **Montaje** (`montaje4.py`): N5 con dos pausas de párrafo abiertas a 1,0 s (tras «desterrar.» y «provincia.»); 1,08 s; la V4e de
  111,933 s (frase 20) al silencio del golpe; N3. Salen la frase 0, N1, N2 y las frases 15–19 reusadas.
- **Medido:** 85,496 s, −16,0 LUFS; Scribe completo, sin eventos. Sigue a ~6,5 síl/s, por encima de la referencia de 5,8
  (`FLUJO_SHORTS.md` regla 13). **Nadie la escuchó.**

## Ronda 5 (2026-12-17)

- **N6** (`gen6.py`, 3 tomas, ajuste B): «¿Y alguna vez castigaron a los corregidores? Al dejar el cargo… y se iban sin castigo.»
  Elegida **t1**: la pausa más larga tras la pregunta (0,90 s) y el final más grave (126 Hz), cerca de N3 (109 Hz).
- **Montaje** (`montaje6.py`): sin la frase 21 (V4e 120,175–126,055) ni «La segunda era más corta» (140,832–142,720); pausas
  «indios.» → «Y la revisita» 0,83 s (natural) y «reales.» → golpe 0,90 s; cierra N6. 79,236 s, −16,0 LUFS; Scribe completo, sin
  eventos (Scribe pone el «¿Y» de N6 en 67,96 s, dentro del silencio: el habla empieza en 69,56 s según el mapa).

## Ronda 6 (2026-12-17)

- **Montaje** (`montaje7.py`): N5 se corta tras «año.» (27,657 s de la toma) y sigue en «Pero» (32,239 s): fuera «Esa plata tenía
  que subir a las cajas reales, el tesoro del rey.». Pausa 0,65 s (0,16 s naturales + 0,49 de silencio). 75,146 s, −16 LUFS
  (−15,9 medido en el MP4); Scribe completo, sin eventos.
