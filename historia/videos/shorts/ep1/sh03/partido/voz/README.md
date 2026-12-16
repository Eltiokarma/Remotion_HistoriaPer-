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
