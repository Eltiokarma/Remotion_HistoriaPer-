# Recursos de sonido desde Higgsfield · Ep. 1 «La plata y el mercurio» (y la lista del Ep. 2)

3 de diciembre de 2026. Encargo de Gerson: «Lanza la creación en Higgsfield de las canciones y de los recursos que faltan. No
te preocupes por los créditos.» Se ejecutaron las listas 1 y 3 de [`auditoria_sonido_2026-12-03.md`](auditoria_sonido_2026-12-03.md)
(§5, §7 y §9.4). **No se integró nada** en `escenas.json`, el motor ni `src/`, y no se renderizó: todo queda como candidatos
para escuchar y elegir.

## 0. En corto

- **Música: no hay Suno en Higgsfield para esta cuenta.** `models_explore` (lista de audio, búsqueda «suno», «music»,
  «song lyrics style instrumental») no devuelve ningún modelo de Suno, y `models_explore get` con `suno` y `suno_v5`
  responde, textual: `Model not found: suno` y `Model not found: suno_v5`. Los únicos modelos de música son **ElevenLabs Music
  v2 y v2.5** (y `sonilo_music`, reservado al pipeline de juegos). Generé las ocho pistas con **ElevenLabs Music v2.5**, una
  candidata por pista (`-c1`), en modo instrumental. **No son Suno**: es un cambio de herramienta que Gerson tiene que aprobar
  (§3).
- **No hay segunda candidata (`-c2`).** Cada pista de 2:25 cuesta unos 21 créditos; las ocho, 146. El saldo es compartido con
  otro agente que generaba imágenes al mismo tiempo y bajó de 327 a 50,5 créditos durante el trabajo. Las `-c2` habrían
  costado otros 146 que no había. Si Gerson las quiere, son 146 créditos más (§3.3).
- **Efectos y ambientes: los 44 pedidos del Ep. 1 y los 11 del Ep. 2 tienen archivo** (95 archivos: 23 ambientes y 72
  efectos). 77 salen de 61 descargas del catálogo de Epidemic Sound y 18 se generaron con Mirelo. 17 son aproximaciones que hay que juzgar de
  oído (columna «Notas» de §4 y lista de §4.3).
- **Costo:** la descarga del catálogo **no gastó créditos** (comprobado en `transactions`: ninguna línea por las 61 descargas).
  Mirelo: 0,25 créditos por segundo generado. Gasto medido de esta tanda: **177,72 créditos** (§5).
- **Licencia:** `[VERIFICAR antes de publicar]`. Lo único que dicen las herramientas está en §6.

## 1. Dónde quedó cada cosa

| Qué | Dónde | ¿En git? |
|---|---|---|
| Música (8 MP3, 128 kb/s, 44,1 kHz; Higgsfield no da WAV para este modelo) | `historia/musica/suno/<pista>-c1.mp3` | **No**: agregué `musica/suno/` a `historia/.gitignore`. Tampoco está en R2 (§1.1) |
| Ambientes (23) | `historia/public/compartido/audio/ambiente/higgsfield/` | Sí, como los ambientes de hoy (MP3 128 kb/s, 0,3 a 1,4 MB cada uno) |
| Efectos y variantes del expediente y de las mascotas (72) | `historia/public/compartido/audio/sfx/higgsfield/` | Sí (MP3 192 kb/s, como los efectos de hoy) |

**Por qué `audio/sfx/higgsfield/` y `audio/ambiente/higgsfield/` y no `efectos/` y `ambientes/`.** Hoy los efectos viven en
`public/compartido/audio/sfx/` y los ambientes en `public/compartido/audio/ambiente/`, y `src/estilo/recursos.ts` los busca así:
`sfx(nombre)` → `compartido/audio/sfx/<nombre>.mp3`, `ambiente(nombre)` → `compartido/audio/ambiente/<nombre>.mp3`. Con la
subcarpeta, el motor los alcanza sin tocar código: `sfx('higgsfield/19-crujido-roca-b')`, `ambiente('higgsfield/01-viento-puna')`.
Los nombres llevan el número de la auditoría (`19-…`, `e2-04-…`) y una letra cuando hay variantes.

### 1.1 La música no subió a R2

`scripts/recursos.mjs` solo sube lo que está bajo `public/` y coincide con `INCLUIR` (entre otros,
`public/videos/*/musica/suno/`); `historia/musica/suno/` no entra. Para subirla habría que cambiar el script, y otro agente lo
estaba usando con el mismo manifiesto, así que no lo toqué. **La copia de respaldo es la de Higgsfield:** cada pista está en la
biblioteca de la cuenta con el job de §3; se vuelve a bajar desde ahí. Opciones para Gerson: agregar `^musica\/suno\/` a
`INCLUIR` (y recorrer `musica/` además de `public/`), o mover la música elegida a `public/videos/005…/musica/suno/`, que ya sube.

## 2. Cómo se procesó

- **Ambientes:** un tramo de 60 a 90 s del original (o el original entero si era más corto), cerrado en bucle con un fundido
  cruzado de igual potencia de 3 s (2 s en los de menos de 40 s) entre la cola y la cabeza, normalizado a **−30 LUFS**
  integrados (CLAUDE.md §6) y con un limitador a −3 dBFS para que los golpes sueltos (un rebuzno, un chasquido del fuego) no
  saturen. Medido después: todos entre −30,3 y −30,7 LUFS, salvo `11-patio-obraje` (−31,4, por el limitador sobre los
  rebuznos).
- **Efectos:** sin silencio inicial (recorte a 40 dB bajo el pico, con 3 ms de margen), entrada de 4 ms, salida de 30 ms (120 ms
  en los cortados de una grabación más larga), pico normalizado a **−1,5 dBFS** (los de hoy, `hoja` y `golpe`, están a −1,7 y
  −1,2). La sonoridad queda la natural de cada sonido; la mezcla la ajusta.
- **Medidas:** `ffprobe` (duración) y `ffmpeg -af ebur128=peak=true` (sonoridad integrada y pico verdadero). En archivos de
  menos de 0,4 s el integrado BS.1770 no se puede medir (dice −70): queda «sin medir».
- Los scripts de proceso (`seg.py`, `procesar.py`, `musica.py`) quedaron en el directorio temporal de la sesión, no en el repo.

## 3. Música (lista 3 de la auditoría)

### 3.1 Qué modelo y cómo se pidió

**Modelo:** `elevenlabs_music_v2_5` (ElevenLabs Music v2.5, vía Higgsfield). Parámetros: `duration` obligatoria (3 a 600 s),
`force_instrumental` (lo puse en `true`), `lyrics` opcional (letra cantada, hasta 120 s; no lo usé) y `batch_size` de 1 a 4.
No tiene campos separados de *Style* y *Lyrics* como Suno.

**El prompt:** el STYLE tal cual del documento de prompts (con sus negativos), y debajo, en el mismo texto, el LYRICS tal cual,
precedido de una línea: `Structure (each block: instruments playing, then one bar per chord):`. No lo pasé como `lyrics`
porque ese campo es para letra cantada (pediría voz y corta en 120 s). Si ElevenLabs respeta o no la estructura de bloques y
los acordes no se puede saber sin escuchar; las medidas de §3.2 dan pistas.

**Duración pedida:** la objetivo de cada prompt (2:25, 2:15, 2:20, 2:25, 2:25, 2:30, 1:15 y, para `serie-mascotas`, 1:10).
ElevenLabs la respeta al segundo.

### 3.2 Las ocho candidatas y sus medidas

| Pista | Archivo | Job de Higgsfield | Créditos | Dura | LUFS | LRA | Pico | Tonalidad estimada (pedida) | Tempo estimado (pedido) | Arco: dB por tramos de 15 s |
|---|---|---|---|---|---|---|---|---|---|---|
| `ep1-tension` | `ep1-tension-c1.mp3` | `379dc144-62aa-4bab-8da9-26b48e6c52b0` | 21,08 | 2:25 | −15,7 | 17,6 | −1,2 | mi (mayor 0,72 / menor 0,64) (mi frigio) | 65 (66) | −14 −15 −15 −15 **−28 −28 −28 −29 −28** |
| `ep1-respiro` | `ep1-respiro-c1.mp3` | `e6a4b887-1d60-44bf-b4e1-a6a1890bc7a9` | 19,62 | 2:15 | −15,6 | 9,5 | −1,4 | re mayor 0,83 (la dórico) | 72 (72) | −19 −17 −13 −16 −14 −18 −18 −17 −20 |
| `ep1-recorrido` | `ep1-recorrido-c1.mp3` | `6e42929f-abaa-4d79-a634-0de6d8095a64` | 20,35 | 2:20 | −14,0 | 3,1 | −1,2 | la menor 0,68 (la eólico, chacona) | 66 (66) | −16 −15 −14 −14 −16 −14 −14 −13 −13 |
| `ep1-golpe` | `ep1-golpe-c1.mp3` | `ce0aadd6-21bb-4ad9-ac41-f05159080977` | 21,08 | 2:25 | −20,4 | 4,8 | −1,3 | mi (mayor 0,60 / menor 0,54) (mi frigio) | 172, poco fiable (60) | −18 plano de punta a punta |
| `ep1-rebelion` | `ep1-rebelion-c1.mp3` | `d413bd30-26e0-4b49-9b04-b761707e78d5` | 21,08 | 2:25 | −13,6 | 16,3 | **+0,4** | re o sol mayor 0,77 (la eólico) | 92 (92) | −30 −24 −18 −16 −15 −15 −14 −14 −13 |
| `ep1-cierre` | `ep1-cierre-c1.mp3` | `5aeb7634-9f6a-4ad3-b62b-4ca51e8939e4` | 21,80 | 2:30 | −14,0 | 6,4 | −0,9 | do mayor 0,90 / la menor; los últimos 8 s, do o sol (la eólico, final en **la mayor**) | 112, poco fiable (58) | −18 −18 −15 −15 −15 −14 −13 −14 −14 −15 |
| `tema-canal` | `tema-canal-c1.mp3` | `d4c2848e-bb8b-4f63-86ac-83c561cc1e19` | 10,90 | 1:15 | −17,8 | 7,5 | −1,5 | **sol menor** 0,74 (re menor) | 60 (76) | −23 −19 −16 −16 −18 |
| `serie-mascotas` | `serie-mascotas-c1.mp3` | `d7cddcf1-5849-44a8-ae1a-e550eed10553` | 10,18 | 1:10 | −16,7 | 3,4 | −1,1 | la♭ menor 0,52, débil (la menor) | 52, ¿la mitad de 104? (104) | −19 −18 −18 −18 |

Cómo se estimó: tonalidad por croma (STFT de la señal entera, 55 Hz a 4 kHz) correlacionada con los perfiles de
Krumhansl-Kessler; tempo por autocorrelación del flujo espectral, entre 40 y 200 BPM. Es un cálculo propio con numpy y scipy
(`librosa` no está instalado y no se pudo instalar), así que **es aproximado**: sirve para ver si algo se fue lejos, no para
afirmar la tonalidad. El número entre paréntesis después del modo es la correlación (1 = perfecto).

**Lo que se infiere de las medidas (no las escuché: no puedo oír):**
- **¿Voz?** Se pidió `force_instrumental: true` y los negativos `no vocals, no singing, no humming, no voice, no choir`. Con
  las medidas no puedo descartar voz, coros ni tarareo: **hay que escucharlas**.
- **Tempo:** `tension`, `respiro`, `recorrido` y `rebelion` caen justo en el pedido (65 a 92). `golpe`, `cierre` y `tema`
  no: puede ser el estimador (los tempos lentos se confunden con su doble o su triple) o la pista.
- **Tonalidad:** `recorrido` (la menor) y `tension` y `golpe` (centro en mi) parecen coincidir. **`tema-canal` salió en sol
  menor, no en re menor**: si se confirma de oído, no entrega con los cierres de los episodios (todos preparan re). `cierre`
  parece terminar en do o sol, no en la mayor, y `serie-mascotas` estaría medio tono abajo. `respiro` en re mayor es
  compatible con la dórico solo en parte (re mayor tiene do sostenido).
- **Arco:** `tension` cae 14 dB al minuto y no vuelve a subir (el prompt pedía crecer y volver al pedal); `golpe` es plano (no
  hay pico que cortar para el silencio de «y perdió»); `rebelion` sube bien pero no se derrumba al final, y su pico pasa
  de 0 dBFS (+0,4): recortar o bajar 1 dB antes de usar. `respiro` sí abre y cierra.
- **Sin stems:** ElevenLabs Music no los da por esta vía. El plan de §4 de la auditoría usaba capas sueltas (el violone solo,
  el arpa sola) de `tension` y `recorrido`; con estas pistas no hay. Higgsfield tiene `separate_stems` y `seed_audio_1_5` en
  modo `stem_separation` (no probados).

### 3.3 Lo que falta en música

- **Las `-c2`:** 146 créditos más con el mismo pedido (o 8 jobs con `batch_size: 2`, que dan dos tomas por el doble).
- **Suno:** si Gerson quiere seguir con Suno, los prompts siguen listos para la web de Suno (REGLAS_SUNO §15).

## 4. Efectos y ambientes (lista 1 de la auditoría)

Duración en segundos; LUFS integrado; pico verdadero en dBFS. Origen: identificador del catálogo de Epidemic Sound (el
`sound_effect_id` sin el prefijo `epidemic_sound:`) con el título y el tramo usado, o el job de Mirelo
(`mirelo_text_to_audio`) con el prompt exacto. Todos se bajaron o generaron el 3 de diciembre de 2026.

| Pedido | Archivo (en `public/compartido/audio/`) | Origen y notas | Dura | LUFS | Pico | Estado |
|---|---|---|---|---|---|---|
| 1 · Viento de puna | `ambiente/higgsfield/01-viento-puna.mp3` | catálogo Epidemic Sound `91fbcd64-4619-46e9-a65b-b7a9cb4c1ce1`: Wind, Gust, Cold, Mountain Wind, Gusts, Varied Intensity 01 (157 s), tramo 5–95 s | 87,04 s | −30,5 | −14,0 | bajado |
| 2 · Cielo de altura con aves | `ambiente/higgsfield/02-cielo-altura-aves.mp3` | catálogo Epidemic Sound `db84c514-9547-461c-9dfd-3702561ffb1e`: Wind, Gust, Wind Blowing In Field, Gusts, Light Whistling, Distant Bird, New Mexico (300 s), tramo 10–100 s. No hay halcón ni cóndor: viento con un pájaro lejano | 87,04 s | −30,5 | −10,1 | bajado |
| 3 · Plaza de Lima, 1707 | `ambiente/higgsfield/03-plaza-lima-1707.mp3` | generado, job `5d1f0edf-0d02-4db8-b0a6-07bdddeab826`: Mirelo, 30 s: «Colonial Spanish town square in the early 1700s: quiet murmur of a small crowd, horse hooves on cobblestones, a cart creaking, a distant church bell ringing, birds, no engines, no cars, no music» | 28,03 s | −30,4 | −12,2 | generado |
| 4 · Costa de Pisco | `ambiente/higgsfield/04-costa-pisco.mp3` | catálogo Epidemic Sound `5597940f-17d1-4dec-b15d-8c7a0da65ac0`: Water, Surf, Beach, Ocean, Waves, Sand, Wind (128 s), tramo 5–95 s | 87,04 s | −30,4 | −18,3 | bajado |
| 5 · Playa de noche | `ambiente/higgsfield/05-playa-noche.mp3` | catálogo Epidemic Sound `446e6078-1fac-4a16-a77c-a61e06a7c17e`: Small Waves Lap On Beach, Close (48 s), entero | 45,24 s | −30,3 | −10,9 | bajado |
| 6 · Interior de mina | `ambiente/higgsfield/06-interior-mina.mp3` | catálogo Epidemic Sound `ce0ebdb0-ef93-4d64-a105-8277ff26bd19`: Ambience, Underground, Cave, Water Drips, Wind Outside (111 s), tramo 5–95 s | 87,04 s | −30,4 | −9,1 | bajado |
| 7 · Horno de desazogar | `ambiente/higgsfield/07-horno-desazogar.mp3` | catálogo Epidemic Sound `aa6732c3-0991-412a-82ac-bf9a022d8af0`: Fire, Crackle, Fireplace, Stove, Flame, Burn, Sizzle, Low Rumble (66 s), tramo 2–64 s | 59,04 s | −30,3 | −7,0 | bajado |
| 8 · Fuego clandestino | `ambiente/higgsfield/08-fuego-clandestino.mp3` | catálogo Epidemic Sound `550085ad-cf34-4ce6-84a8-d8859b4b2f19`: Fire, Burning, Campfire, Close, Crackle, Roar, Moderate Size 01 (41 s), entero | 38,27 s | −30,7 | −1,2 | bajado |
| 9 · Ingenio de amalgamación | `ambiente/higgsfield/09-ingenio-amalgamacion.mp3` | catálogo Epidemic Sound `dd7e0a9b-9020-4242-b50b-3fdceb6c165e`: Machines, Antique, Mill, Cornmeal Stone, Interior 01 (107 s), tramo 5–95 s. Sin mula: el catálogo no la trae junto a la muela | 87,04 s | −30,4 | −11,5 | bajado |
| 10 · Sala del Consejo de Indias | `ambiente/higgsfield/10-sala-consejo-indias.mp3` | catálogo Epidemic Sound `c96c249f-f3bf-44ef-90c8-0c624537a7a3`: Ambience, Room Tone, Empty Hall, Deep 02 (300 s), tramo 10–100 s. Sin papeles lejanos | 87,04 s | −30,5 | −17,5 | bajado |
| 11 · Patio del obraje | `ambiente/higgsfield/11-patio-obraje.mp3` | catálogo Epidemic Sound `6526b721-3977-486a-a941-3da1446555c0`: Animals, Horse, Donkey, Braying, Close, Sniff, Footsteps, Birds, Village, Santa Gertrudis, Mexico 02 (146 s), tramo 0–90 s. Burro y no mula; rebuznos cercanos y fuertes (limitado a −3 dBFS) | 87,04 s | −31,4 | −3,1 | bajado |
| 12 · Imprenta de Londres, 1826 (a) | `ambiente/higgsfield/12-imprenta-a.mp3` | catálogo Epidemic Sound `ff68e1d9-21ba-4578-859b-fbdc03155c2f`: Machines, Antique, Printing Press, Schelter Giesecke Phoenix IV, Operative, Handling (8,5 s). Prensa del siglo XX: sirve como efecto corto, no como cama | 6,53 s | −30,4 | −8,2 | bajado |
| 12 · Imprenta de Londres, 1826 (b) | `ambiente/higgsfield/12-imprenta-londres-b.mp3` | generado, job `514beb25-c6cf-4c78-839c-6bcf1411459a`: Mirelo, 20 s: «Early 19th century wooden hand printing press in a small workshop: wooden platen creak, iron lever pulled and released, paper sheets lifted and laid down, distant horse carriages on a cobblestone street outside, no motors, no engines» | 18,05 s | −30,5 | −11,7 | generado |
| 13 · Tono de sala de la mesa | `ambiente/higgsfield/13-tono-sala-mesa.mp3` | catálogo Epidemic Sound `978fc7fe-4680-4854-aad4-ddbf6dab8809`: Ambience, Room Tone, Library 03 (120 s), tramo 5–95 s (normalizado a −30; la mezcla lo baja a −45) | 87,04 s | −30,5 | −19,8 | bajado |
| 14 · Crujido de casco (barco 1) | `sfx/higgsfield/14-crujido-casco-a.mp3` | catálogo Epidemic Sound `651e60f8-8a0c-441c-ba98-4afb2ae54c45`: Boats, Interior, Sailboat, Wood, Cabin, Sailing, Hull (98 s), 1,2–2,7 s | 1,54 s | −17,0 | −1,8 | bajado |
| 14 · Crujido de casco (barco 2) | `sfx/higgsfield/14-crujido-casco-b.mp3` | catálogo Epidemic Sound `651e60f8-8a0c-441c-ba98-4afb2ae54c45`: el mismo, 4,4–5,9 s | 1,54 s | −20,9 | −1,8 | bajado |
| 14 · Crujido de casco (barco 3) | `sfx/higgsfield/14-crujido-casco-c.mp3` | catálogo Epidemic Sound `651e60f8-8a0c-441c-ba98-4afb2ae54c45`: el mismo, 14,0–15,5 s | 1,54 s | −18,8 | −1,8 | bajado |
| 15 · Remos lentos | `sfx/higgsfield/15-remos-a.mp3` | catálogo Epidemic Sound `61f0981f-73b2-4f60-91ac-d47c66d9d9a9`: Boats, Rowboat, Clinker, Wooden, Rowing, Slow, Uneven (26 s), 2–6 s | 4,05 s | −22,8 | −1,8 | bajado |
| 15 · Remos lentos | `sfx/higgsfield/15-remos-b.mp3` | catálogo Epidemic Sound `61f0981f-73b2-4f60-91ac-d47c66d9d9a9`: el mismo, 10–14 s | 4,05 s | −22,1 | −1,5 | bajado |
| 16 · Pila de barras de plata | `sfx/higgsfield/16-barras-plata.mp3` | generado, job `b4dbb3f1-aaff-43f2-9f3e-a28053871c80`: Mirelo, 4 s: «stack of heavy solid silver bars settling on top of each other on a wooden floor, dense dull metal clunks, no ringing, no bell tone» | 4,05 s | −21,3 | −1,7 | generado |
| 17 · Lluvia de monedas | `sfx/higgsfield/17-monedas-madera-a.mp3` | catálogo Epidemic Sound `528e259c-0839-4835-8fc8-f829cbbe1c0b`: Objects, Coin, Money, Coins, Handful, Drop Onto Wood (2,9 s). Un puñado, no 110 monedas: para la lluvia, superponer dos o tres | 2,82 s | −15,7 | −2,0 | bajado |
| 17 · Lluvia de monedas | `sfx/higgsfield/17-monedas-bolsa-b.mp3` | catálogo Epidemic Sound `acc4e519-6263-41cf-a087-4e4777b7946f`: Objects, Coin, Large Coin Bag Shaking (5,5 s): ocho sacudidas | 5,49 s | −22,2 | −2,1 | bajado |
| 18 · Piedritas en la galería | `sfx/higgsfield/18-piedritas-a.mp3` | catálogo Epidemic Sound `9c6b0192-aa41-40ab-b06e-13117157b037`: Stones Falling Into A Mine Hole, Real De Catorce, Mexico (41 s), 2–4 s | 2,04 s | −16,3 | −1,9 | bajado |
| 18 · Piedritas en la galería | `sfx/higgsfield/18-piedritas-b.mp3` | catálogo Epidemic Sound `9c6b0192-aa41-40ab-b06e-13117157b037`: el mismo, 10–12 s | 2,04 s | −13,1 | −1,6 | bajado |
| 18 · Piedritas en la galería | `sfx/higgsfield/18-piedritas-c.mp3` | catálogo Epidemic Sound `ce05f4b5-2af6-42d2-99c2-7ed4bbd2f1cb`: Trickle, Small Pebbles (27 s), 3,0–4,2 s | 1,12 s | −24,6 | −1,6 | bajado |
| 18 · Piedritas en la galería | `sfx/higgsfield/18-piedritas-d.mp3` | catálogo Epidemic Sound `ce05f4b5-2af6-42d2-99c2-7ed4bbd2f1cb`: el mismo, 11,0–12,6 s | 1,65 s | −23,8 | −0,8 | bajado |
| 19 · Crujido de la roca (corto) | `sfx/higgsfield/19-crujido-roca-a.mp3` | generado, job `c3aab001-6492-4d9e-a6f7-51f7a74321c8`: Mirelo, 1,5 s: «deep groan of a stone pillar under load inside a mine, creak of rock, no impact» | 1,54 s | −15,3 | −1,8 | generado |
| 19 · Crujido de la roca (medio) | `sfx/higgsfield/19-crujido-roca-b.mp3` | generado, job `be5d46aa-8668-4aab-bc03-19798896ca60`: Mirelo, 3 s, el mismo texto | 3,03 s | −15,5 | −1,8 | generado |
| 19 · Crujido de la roca (largo) | `sfx/higgsfield/19-crujido-roca-c.mp3` | generado, job `8ffa20ca-163d-4bcf-9bd3-cc7ae316071a`: Mirelo, 4 s, el mismo texto | 4,05 s | −17,6 | −1,8 | generado |
| 20 · Llama que se ahoga | `sfx/higgsfield/20-llama-ahoga.mp3` | catálogo Epidemic Sound `7311858a-6f68-415d-a66f-6963201f0ba5`: Fire, Burst, Small Flame, Blow Out (1,4 s) | 1,25 s | −22,6 | −1,8 | bajado |
| 21 · Retumbo del derrumbe | `sfx/higgsfield/21-retumbo-derrumbe.mp3` | generado, job `3cfb3af1-711b-4bda-9d51-5db220f66a66`: Mirelo, 4 s: «distant muffled underground collapse, low rumble, earth settling, no thunder» | 4,05 s | −17,2 | −1,8 | generado |
| 22 · Tierra y polvo | `sfx/higgsfield/22-tierra-polvo.mp3` | catálogo Epidemic Sound `9b821f08-33f9-42ba-ab0f-e3147cc78371`: Dirt & Sand, Dust, Settling, Falling, Light (4,8 s). Muy suave: −37,8 LUFS con pico a −1 dBFS | 4,65 s | −37,8 | −1,0 | bajado |
| 23 · El mercurio | `sfx/higgsfield/23-mercurio.mp3` | generado, job `5d95d191-4dbc-4e9c-8ed0-d03b489b7c07`: Mirelo, 2 s: «heavy liquid metal droplets rolling and merging on stone, small dense metallic patter» | 2,04 s | −22,2 | −1,7 | generado |
| 24 · Siseo de vapor | `sfx/higgsfield/24-vapor-siseo.mp3` | generado, job `1b194232-34bc-45b8-bb6c-73c81a4c5c80`: Mirelo, 10 s: «soft steady steam hiss escaping from under a clay bell over a fire, gentle continuous hiss with faint bubbling, no whistle» | 10,03 s | −15,8 | −1,8 | generado |
| 25 · La llama que prende | `sfx/higgsfield/25-llama-prende.mp3` | catálogo Epidemic Sound `bd496d80-df8c-4703-be2a-61273d1eebe0`: Fire, Whoosh, Swoosh, Moving Flame, Low, Big (2,1 s), 0–1,7 s | 1,72 s | −15,6 | −1,8 | bajado |
| 26 · Punzón y martillo | `sfx/higgsfield/26-punzon-barra-a.mp3` | catálogo Epidemic Sound `03bf4f51-04cb-4944-bd87-d32fa454aa44`: Metal, Impact, Hammer Hit, Metal 02 (3,9 s: nueve golpes), un golpe. Sin eco de taller | 0,44 s | −17,0 | −1,3 | bajado |
| 26 · Punzón y martillo | `sfx/higgsfield/26-punzon-barra-b.mp3` | catálogo Epidemic Sound `03bf4f51-04cb-4944-bd87-d32fa454aa44`: el mismo, dos golpes | 0,89 s | −16,4 | −1,5 | bajado |
| 27 · Reja que se cierra | `sfx/higgsfield/27-reja-cierra.mp3` | catálogo Epidemic Sound `d98a53eb-dc71-4ca6-b057-69ea226ac947`: Doors, Prison, Metal Bar Gate, Closed, Bars Ring, Metallic, Corridor (6 s), 1,2–4,0 s | 2,82 s | −18,8 | −1,7 | bajado |
| 27 · Reja que se abre | `sfx/higgsfield/27-reja-abre.mp3` | catálogo Epidemic Sound `f010880a-755b-4673-8c26-752b2f29b421`: Metal, Friction, Squeak, Groan, Gate Open, Long 02 (3,7 s) | 3,58 s | −14,6 | −1,8 | bajado |
| 28 · Tachón de lápiz grueso | `sfx/higgsfield/28-tachon-a.mp3` | catálogo Epidemic Sound `fb230349-8330-4507-bcb0-5761f2c0dfb8`: Objects, Writing, Marker Pen, Scribble Scrub Out On Cardboard Sheet 01 (7,2 s), 0,5–1,1 s. Plumón sobre cartón, no lápiz | 0,63 s | −16,0 | −1,9 | bajado |
| 28 · Tachón de lápiz grueso | `sfx/higgsfield/28-tachon-b.mp3` | catálogo Epidemic Sound `fb230349-8330-4507-bcb0-5761f2c0dfb8`: el mismo, 2,0–2,6 s | 0,63 s | −12,2 | −1,9 | bajado |
| 29 · Martillo de remate | `sfx/higgsfield/29-martillo-remate-a.mp3` | catálogo Epidemic Sound `58112fd3-2705-43ec-8938-721abd7023ae`: Wood, Impact, Gavel Hit, Courtroom, Single 01 (0,8 s) | 0,78 s | −14,5 | −1,7 | bajado |
| 29 · Martillo de remate | `sfx/higgsfield/29-martillo-remate-b.mp3` | catálogo Epidemic Sound `59936633-8ea8-47dd-926b-d782a026fdf7`: Wood, Impact, Gavel Hit, Courtroom, Single 02 (0,6 s) | 0,55 s | −14,4 | −1,7 | bajado |
| 30 · Cadena de oro | `sfx/higgsfield/30-cadena-oro.mp3` | catálogo Epidemic Sound `b143f954-f246-449a-9cce-aefbd22b3e3e`: Objects, Jewelry, Shake, Chain, Gold (6,9 s), 3,2–4,4 s. Sacudida, no caída sobre un cuello; sin destello | 1,20 s | −20,7 | −1,3 | bajado |
| 31 · Fajos sobre la mesa | `sfx/higgsfield/31-fajos-a.mp3` | catálogo Epidemic Sound `bc6116c7-c818-4bfe-bef1-634018d40eba`: Paper, Impact, Money, Notes, Bills, Wad, Bang Table (2,3 s: seis golpes), primer golpe. Billetes modernos: suenan a papel delgado | 0,44 s | −20,8 | −1,6 | bajado |
| 31 · Fajos sobre la mesa | `sfx/higgsfield/31-fajos-b.mp3` | catálogo Epidemic Sound `bc6116c7-c818-4bfe-bef1-634018d40eba`: el mismo, segundo golpe | 0,39 s | sin medir (< 0,4 s) | −1,7 | bajado |
| 31 · Fajos sobre la mesa | `sfx/higgsfield/31-fajos-c.mp3` | catálogo Epidemic Sound `2de72367-9738-4ce5-b63b-0e62fc765545`: Paper, Impact, Money, Notes, Bills, Wad, Throw Down On Surface 02 (0,4 s) | 0,42 s | sin medir (< 0,4 s) | −1,5 | bajado |
| 32 · Casco grande en el agua | `sfx/higgsfield/32-casco-grande.mp3` | catálogo Epidemic Sound `ec958aff-fbae-491d-849a-7248e7beaf89`: Boats, Sailboat, Sailing, Water, Cutting Through Water 02 (33 s), 4–10 s. Velero chico, no buque: bajarle el tono en la mezcla si hace falta | 6,03 s | −17,8 | −1,8 | bajado |
| 33 · Hoja gruesa (1 de 6) | `sfx/higgsfield/33-hoja-a.mp3` | catálogo Epidemic Sound `3e3e1af7-6d5b-4f09-a227-97575f34af7a`: Paper, Handle, Thick, Turn Page (1,7 s) | 1,65 s | −29,0 | −1,7 | bajado |
| 33 · Hoja gruesa (2 de 6) | `sfx/higgsfield/33-hoja-b.mp3` | catálogo Epidemic Sound `70b50a47-7bfe-47b6-ad97-f833fca992d6`: Thick, Paperback, Page Turn 02 (1,1 s) | 1,07 s | −21,8 | −1,8 | bajado |
| 33 · Hoja gruesa (3 de 6) | `sfx/higgsfield/33-hoja-c.mp3` | catálogo Epidemic Sound `8b65534c-0f74-44b4-b6f8-1f11a64118c6`: Paper, Handle, Notepad, Page Turn 06 (1,2 s) | 1,18 s | −25,3 | −0,8 | bajado |
| 33 · Hoja gruesa (4 de 6) | `sfx/higgsfield/33-hoja-d.mp3` | catálogo Epidemic Sound `e9e9ce8d-2a4e-45bf-aa38-68b6da2cd755`: Paper, Handle, Notepad, Page Turn 04 (1,2 s) | 1,20 s | −22,5 | −1,5 | bajado |
| 33 · Hoja gruesa (5 de 6) | `sfx/higgsfield/33-hoja-e.mp3` | catálogo Epidemic Sound `3cc7ba1b-cd6b-41e8-a382-d763b7caa893`: Paper, Handle, Notepad, Small, Page Turn 03 (1,3 s) | 1,28 s | −21,7 | −1,3 | bajado |
| 33 · Hoja gruesa (6 de 6) | `sfx/higgsfield/33-hoja-f.mp3` | catálogo Epidemic Sound `af766588-9c36-4ab8-9d46-59da44d531c1`: Paper, Handle, Notepad, Page Turn 01 (0,9 s) | 0,84 s | −20,4 | −2,0 | bajado |
| 34 · Chinche en corcho (1 de 5) | `sfx/higgsfield/34-chinche-a.mp3` | generado, job `e22dffd2-6172-47be-a6f5-fe9785847836`: Mirelo, 1 s: «a thumbtack pushed into a cork board with a thumb, short dry tick and soft cork thud» | 1,04 s | −21,8 | −1,8 | generado |
| 34 · Chinche en corcho (2 de 5) | `sfx/higgsfield/34-chinche-b.mp3` | generado, job `ad54378c-83db-42a5-8774-4d6b6824a38f`: Mirelo, 2 s: «close-up foley: a metal push pin pressed hard into a cork notice board, one crisp audible click and thud, loud and clear» | 2,01 s | −25,2 | −1,8 | generado |
| 34 · Chinche en corcho (3 de 5) | `sfx/higgsfield/34-chinche-c.mp3` | generado, job `5776ec73-0e95-4baf-99ae-5e73c147d2bd`: Mirelo, 2 s: «close-up foley: a thumbtack jammed into a corkboard, one sharp dry tap, loud and clear» | 2,01 s | −21,0 | −1,8 | generado |
| 34 · Chinche en corcho (4 de 5) | `sfx/higgsfield/34-chinche-d.mp3` | generado, job `ca695340-7ac1-41f2-b34a-75b109befefa`: Mirelo, 2 s: «close-up foley: pinning a paper note to a cork board with a push pin, paper crinkle and one firm pin click, loud and clear» | 2,04 s | −30,4 | −1,0 | generado |
| 34 · Chinche en corcho (5 de 5) | `sfx/higgsfield/34-chinche-e.mp3` | generado, job `82a99923-adf3-4116-bdf2-a106c6347b97`: Mirelo, 1 s: «a brass drawing pin pressed into soft cork, tiny metallic tick and cork squeak». Salió débil (−34 dB de pico antes de normalizar): puede tener ruido de fondo | 1,04 s | −18,5 | −1,6 | generado |
| 35 · Clic de madera (1 de 4) | `sfx/higgsfield/35-clic-madera-a.mp3` | catálogo Epidemic Sound `d8443e7e-8873-4100-b694-ddb81ac0cb65`: Wood, Impact, Wooden Block, Small, Place Down On Others (0,3 s) | 0,26 s | sin medir (< 0,4 s) | −1,7 | bajado |
| 35 · Clic de madera (2 de 4) | `sfx/higgsfield/35-clic-madera-b.mp3` | catálogo Epidemic Sound `8e42d60f-55ee-4fbc-84ad-75efe7c408ca`: Wood, Impact, Wooden Block, Small, Thin, Light, Down On Wood 02 (0,5 s) | 0,42 s | sin medir (< 0,4 s) | −1,1 | bajado |
| 35 · Clic de madera (3 de 4) | `sfx/higgsfield/35-clic-madera-c.mp3` | catálogo Epidemic Sound `518d502b-aa8b-4274-adce-cec58db16e07`: Wood, Impact, Wooden Block, Small, Thin, Light, Down On Hard Ground 02 (0,3 s) | 0,26 s | sin medir (< 0,4 s) | −1,4 | bajado |
| 35 · Clic de madera (4 de 4) | `sfx/higgsfield/35-clic-madera-d.mp3` | catálogo Epidemic Sound `e2de9007-94b1-494a-8e10-21f1475375e0`: Wood, Impact, Wooden Block, Small, Thin, Light, Down On Hard Ground 01 (0,7 s) | 0,68 s | −16,2 | −1,8 | bajado |
| 36 · Pluma que raya (1 de 4) | `sfx/higgsfield/36-pluma-a.mp3` | catálogo Epidemic Sound `615407c3-a478-45e2-a8e6-18051f8fb69d`: Objects, Writing, Pen On Paper, Writing 03 (11,4 s), 0–1,2 s. Bolígrafo, no pluma de ave (el catálogo no trae pluma de ave) | 1,23 s | −15,6 | −1,8 | bajado |
| 36 · Pluma que raya (2 de 4) | `sfx/higgsfield/36-pluma-b.mp3` | catálogo Epidemic Sound `615407c3-a478-45e2-a8e6-18051f8fb69d`: el mismo, 1,7–2,5 s | 0,84 s | −13,4 | −1,7 | bajado |
| 36 · Pluma que raya (3 de 4) | `sfx/higgsfield/36-pluma-c.mp3` | catálogo Epidemic Sound `615407c3-a478-45e2-a8e6-18051f8fb69d`: el mismo, 3,65–4,65 s | 1,04 s | −16,3 | −1,8 | bajado |
| 36 · Pluma que raya (4 de 4) | `sfx/higgsfield/36-pluma-d.mp3` | catálogo Epidemic Sound `615407c3-a478-45e2-a8e6-18051f8fb69d`: el mismo, 6,7–7,4 s | 0,73 s | −14,3 | −1,7 | bajado |
| 37 · Sello (1 de 4) | `sfx/higgsfield/37-sello-a.mp3` | catálogo Epidemic Sound `87fddb71-8128-45ce-bd48-2809b5486f1d`: Objects, Office, Stamp, Press, Marking Document, Variations (9,8 s), 0,85–1,45 s | 0,57 s | −19,8 | −1,5 | bajado |
| 37 · Sello (2 de 4) | `sfx/higgsfield/37-sello-b.mp3` | catálogo Epidemic Sound `87fddb71-8128-45ce-bd48-2809b5486f1d`: el mismo, 2,0–2,8 s | 0,76 s | −22,7 | −1,6 | bajado |
| 37 · Sello (3 de 4) | `sfx/higgsfield/37-sello-c.mp3` | catálogo Epidemic Sound `87fddb71-8128-45ce-bd48-2809b5486f1d`: el mismo, 3,25–4,05 s | 0,76 s | −20,1 | −1,7 | bajado |
| 37 · Sello seco, sin cola (4 de 4) | `sfx/higgsfield/37-sello-d-seco.mp3` | catálogo Epidemic Sound `d530c5b9-3047-42fe-a06a-7c479d637b60`: Office Supplies, Rubber Stamp, Document 01 (0,24 s) | 0,24 s | sin medir (< 0,4 s) | −1,7 | bajado |
| 38 · Cuervo: aleteo | `sfx/higgsfield/38-cuervo-aleteo-a.mp3` | catálogo Epidemic Sound `3a1ffa34-498d-45f9-894a-9de375ef6c9b`: Wings, Bird, Ravens, Flapping, Fly By 01 (3,5 s) | 3,42 s | −22,7 | −1,7 | bajado |
| 38 · Cuervo: aleteo con llegada | `sfx/higgsfield/38-cuervo-aleteo-b.mp3` | catálogo Epidemic Sound `030a087a-7e8a-46dd-89d0-f9aea8cef083`: Wings, Bird, Ravens, Flapping, Fly By, Land On Wood Platform (5,9 s), 0,3–3,3 s | 3,03 s | −21,0 | −1,4 | bajado |
| 39 · Cuervo: patas que se posan | `sfx/higgsfield/39-cuervo-patas-madera.mp3` | catálogo Epidemic Sound `030a087a-7e8a-46dd-89d0-f9aea8cef083`: el mismo, 3,6–5,6 s. El punto de la llegada lo inferí por el título y la envolvente: revisar de oído | 2,04 s | −23,8 | −1,6 | bajado |
| 39 · Cuervo: pico contra moneda | `sfx/higgsfield/39-cuervo-pico-moneda.mp3` | catálogo Epidemic Sound `d0431dfc-a3d9-439a-96fb-205dc5a03369`: Objects, Coin, Money, Single, Down On Table (0,7 s) | 0,68 s | −19,9 | −0,9 | bajado |
| 40 · Cuervo: un graznido | `sfx/higgsfield/40-cuervo-graznido-a.mp3` | catálogo Epidemic Sound `7a5bdf26-33ff-4217-bd32-07be15e91e06`: Birds, Crow, Ravens, Raven Call 04 (2,3 s), 0,15–0,65 s: el primer llamado | 0,55 s | −16,7 | −1,9 | bajado |
| 40 · Cuervo: un graznido | `sfx/higgsfield/40-cuervo-graznido-b.mp3` | catálogo Epidemic Sound `7a5bdf26-33ff-4217-bd32-07be15e91e06`: el mismo, entero (dos llamados) | 2,17 s | −18,8 | −1,8 | bajado |
| 41 · Gato: pasos en madera | `sfx/higgsfield/41-gato-pasos-a.mp3` | catálogo Epidemic Sound `df47ee19-7e00-43ae-b2c0-bc74c26cf9d2`: Foley Stage, Small Cat Paws Softly Walking Indoors 01 (29 s), 0–4,2 s | 4,23 s | −31,2 | −1,8 | bajado |
| 41 · Gato: pasos en madera | `sfx/higgsfield/41-gato-pasos-b.mp3` | catálogo Epidemic Sound `df47ee19-7e00-43ae-b2c0-bc74c26cf9d2`: el mismo, 5–9 s | 4,05 s | −30,2 | −1,8 | bajado |
| 42 · Gato: mordida y masticar | `sfx/higgsfield/42-gato-come.mp3` | catálogo Epidemic Sound `1a5cf5c8-6881-4340-afdb-fa967a012179`: Animal, Cat Domestic, Eating, Dry Food, Close (38 s), 2,2–5,2 s. Croquetas, no pescado | 2,90 s | −27,8 | −1,5 | bajado |
| 42 · Gato: ronroneo corto | `sfx/higgsfield/42-gato-ronroneo.mp3` | catálogo Epidemic Sound `78159399-a4a7-4a8b-8b49-ab574e8f876b`: Animal, Cat Domestic, Purr, Close (34 s), 5–6,5 s | 1,54 s | −24,3 | −1,8 | bajado |
| 43 · Gato: roce sobre papel | `sfx/higgsfield/43-gato-roce-papel.mp3` | generado, job `13461349-01e9-4827-b0fb-a2638e81ea1d`: Mirelo, 2 s: «a cat's paws shifting and settling on loose sheets of paper on a desk, soft paper rustle, cat sitting down, no meow» (el catálogo no lo trae) | 2,04 s | −36,7 | −1,4 | generado |
| 44 · Roce de tela (la banda) | `sfx/higgsfield/44-roce-tela.mp3` | catálogo Epidemic Sound `4e9f7218-a9a1-4bb5-9563-d808edb6482c`: Cloth, Movement, Fast 04 (1,8 s) | 1,75 s | −20,0 | −1,7 | bajado |
| E2-1 · Banco londinense, 1822 | `ambiente/higgsfield/e2-01-banco-londres.mp3` | catálogo Epidemic Sound `78f20c29-6714-4f01-ba5c-ad99a825f309`: Clocks, Tick, Old Wall Clock, Room Tone Ambience (91 s), 0–88 s. Sin plumas ni pasos: sumar `36-pluma` y pasos aparte | 85,03 s | −30,4 | −6,2 | bajado |
| E2-2 · Costa del Perú, 1820 | `ambiente/higgsfield/e2-02-costa-peru-1820.mp3` | catálogo Epidemic Sound `5597940f-17d1-4dec-b15d-8c7a0da65ac0`: el de §5, 4, bajado otra vez para el Ep. 2 (tramo 30–120 s, distinto del Ep. 1) | 87,04 s | −30,4 | −19,0 | bajado |
| E2-3 · Valle de la costa central | `ambiente/higgsfield/e2-03-valle-costa.mp3` | catálogo Epidemic Sound `49dd2271-6433-42ec-a71c-34540714e81b`: Ambience, Rural, Countryside, Dog Barks, Chicken Rooster, Donkey, Wind, Distant Sheep Bell 01 (166 s), 10–100 s | 87,04 s | −30,5 | −8,6 | bajado |
| E2-4 · El Callao, 1821 | `ambiente/higgsfield/e2-04-callao-1821.mp3` | catálogo Epidemic Sound `71bc0108-93ea-4815-bde3-38ef4d24bbab`: Ambience, Nautical, Docks, Floating, Waves, Wind, Sail Flap… (123 s), 5–95 s | 87,04 s | −30,4 | −3,2 | bajado |
| E2-5 · Cañonazos lejanos | `sfx/higgsfield/e2-05-canonazos-lejanos.mp3` | catálogo Epidemic Sound `3d428ea9-17af-4da1-aa9d-9f90782ad969`: Guns, Artillery, Cannon, Fire, Distant (6,9 s) | 6,87 s | −21,9 | −1,7 | bajado |
| E2-6 · La City de Londres, 1822-1825 | `ambiente/higgsfield/e2-06-city-londres-1825.mp3` | generado, job `a430fdc1-2fe5-4da0-8b59-2b3790bc538c`: Mirelo, 30 s: «London street around 1825: horse-drawn carriages rolling on cobblestones, hooves, an English church bell ringing in the distance, murmur of passers-by, no engines, no cars, no music» | 28,03 s | −30,4 | −10,2 | generado |
| E2-7 · El Pacífico en alta mar | `ambiente/higgsfield/e2-07-pacifico-alta-mar.mp3` | catálogo Epidemic Sound `c2bff66b-4500-4ed6-b914-a339602f8f37`: Ambience, Nautical, Interior, Sail, Boat, Cabin, Creak, Squeak, Ocean, Water, Waves (170 s), 10–100 s | 87,04 s | −30,4 | −9,0 | bajado |
| E2-8 · Recua de mulas | `ambiente/higgsfield/e2-08-recua-mulas.mp3` | catálogo Epidemic Sound `638908de-c6aa-4712-aebd-3c3bdf79c5ad`: Footsteps, Horse, Foley, Hooves, Gravel, Walk, Moderate Tempo, With Metal Shoes (31 s), entero. Un solo caballo, sin cencerro | 28,71 s | −30,6 | −3,4 | bajado |
| E2-9 · Muelle de noche | `ambiente/higgsfield/e2-09-muelle-noche.mp3` | catálogo Epidemic Sound `1379b75c-62fd-4274-9e03-74be35015128`: Ambience, Nautical, Harbor, Boat, Lap, Creaks, Wind (78 s), 0–76 s | 73,04 s | −30,4 | −7,0 | bajado |
| E2-10 · Islas guaneras | `ambiente/higgsfield/e2-10-islas-guaneras.mp3` | catálogo Epidemic Sound `6a141498-4cfd-4b98-87dd-9d862bf145f1`: Birds, Sea, Arctic Bird Island, Thousands Of Birds, Windy, Waves… Hornøya, Norway (106 s), 5–95 s. Aves del Ártico, no guanayes ni piqueros: un ornitólogo lo notaría | 87,04 s | −30,4 | −13,1 | bajado |
| E2-11 · Sacos de guano | `sfx/higgsfield/e2-11-sacos-guano-a.mp3` | generado, job `58efb71d-64ba-4aaa-a3d7-aa1c252de31d`: Mirelo, 3 s: «loud close foley: two heavy cloth sacks full of powder thrown down onto wooden boat planks, heavy dull thumps, dust puff» | 3,03 s | −22,3 | −1,8 | generado |
| E2-11 · Sacos de guano | `sfx/higgsfield/e2-11-sacos-guano-b.mp3` | generado, job `b408d319-849b-43ad-8441-92e0230946a1`: Mirelo, 2 s: «heavy burlap sacks of guano dropped onto a wooden ship deck, dull soft thuds, dusty». Salió débil (−35 dB de pico antes de normalizar) | 2,04 s | −15,3 | −1,4 | generado |

### 4.1 Cobertura

- **Ep. 1, §5 de la auditoría: 44 de 44 pedidos tienen al menos un archivo.** Ambientes 1 a 13 (el 12 con dos opciones);
  efectos puntuales 14 a 32; variantes del expediente 33 a 37 con las cantidades pedidas (6 hojas, 5 chinches, 4 clics, 4
  plumas, 4 sellos, uno seco y sin cola); mascotas 38 a 44.
- **Ep. 2, §9.4: 11 de 11.** E2-2 es la misma grabación de la costa de Pisco, bajada otra vez para el Ep. 2 (ver §6) y con otro
  tramo. Las variantes del expediente y las mascotas (33 a 44) sirven igual para el Ep. 2, pero la licencia pide una descarga
  por video (§6): **antes de publicar el Ep. 2 hay que volver a bajarlas a su nombre**.
- **Descartados:** tres de las ocho chinches generadas salieron casi mudas (picos de −40, −45 y −55 dBFS: jobs
  `135ad89c-…`, `44ddb72b-…`, `7eb79fcb-…`); no se guardaron. Se generaron tres más con un texto más explícito.
- **Nada quedó «no encontrado».** Donde el catálogo no tenía el sonido (chinche, mercurio, crujido de roca, derrumbe sin trueno,
  plaza y calle de época, gato sobre papel, sacos de guano, barras de plata) se generó.

### 4.2 Búsquedas que no dieron un candidato exacto

Las doce búsquedas de prueba de la auditoría se repitieron y se sumaron unas cuarenta. No hay en el catálogo: pluma de ave
(solo bolígrafo), chinche en corcho (el buscador devuelve corchos de botella y engrapadoras), lápiz grueso tachando (solo
plumón), un cóndor o un halcón andino con viento de altura, una mula junto a una muela de piedra, una recua con cencerro, aves
guaneras del Pacífico, una prensa de mano de 1826 (solo prensas del siglo XX) ni una plaza o una calle sin motores (por eso la
auditoría ya pedía generarlas).

### 4.3 Aproximaciones que hay que juzgar de oído (17)

`02` (viento con un pájaro lejano, sin rapaz), `09` (muela sin mula), `10` (sala vacía sin papeles), `11` (burro, no mula, y
rebuznos cercanos), `12-imprenta-a` (prensa moderna; la `b` generada es la de época), `17` (un puñado y una bolsa, no la lluvia
de 110 monedas: superponer), `26` (martillo sobre metal sin eco de taller), `28` (plumón sobre cartón), `30` (cadena que se
sacude, no que cae), `31` (billetes modernos), `32` (velero chico, no buque), `36` (bolígrafo), `39-cuervo-patas-madera` (el
punto de la llegada lo deduje del título y de la envolvente), `42-gato-come` (croquetas, no pescado), `E2-1` (reloj sin plumas
ni pasos), `E2-8` (un caballo con herraduras, sin cencerro) y `E2-10` (aves del Ártico noruego). Y los 18 generados con Mirelo
son, por CLAUDE.md §6, provisionales: sonido sintetizado.

## 5. Créditos

| Concepto | Créditos | Cómo se midió |
|---|---|---|
| ElevenLabs Music v2.5, 8 pistas (1145 s) | 146,09 | `transactions`, líneas «ElevenLabs Music v2.5» de 14:32 y 14:33 UTC (≈ 0,145 créditos por segundo) |
| Mirelo, 21 generaciones (las 18 guardadas y las 3 chinches descartadas) | 31,63 | `transactions`, líneas «Sound Effects» de 14:22 a 14:33 UTC (0,25 créditos por segundo) |
| Catálogo de Epidemic Sound, 61 descargas en 320 kb/s y unas 60 búsquedas | 0 | ninguna línea en `transactions` |
| **Total de esta tanda** | **177,72** | |

Saldo antes: 327 créditos (`balance`, 14:19 UTC). Saldo después: 50,53 (14:34 UTC). La diferencia (276,47) incluye unos 99
créditos de «GPT Image 2.6» que otro agente gastó en paralelo en la misma cuenta; por eso el gasto propio se mide por línea y
no por diferencia de saldos.

Tiempo del agente: de las 14:19 a las 14:50 UTC, aproximadamente (medido por las marcas de `transactions` y las descargas; sin
medir con más precisión). Tiempo humano: ninguno. Render: ninguno.

## 6. Licencia

**Lo que dicen las herramientas de Higgsfield** (es todo lo que se pudo verificar desde aquí):
- `download_sound_effect`: «One download covers one track in one video. Call again for every track in every new video and every
  regeneration […]. Never reuse a previous video's link, downloaded file or imported audio asset, even before expiry.» Es
  decir: **cada descarga del catálogo vale para un video**. Lo bajado hoy es para el Ep. 1 (y E2-1 a E2-11 para el Ep. 2). La
  biblioteca compartida (`sfx/higgsfield/`) choca con esa regla: para cada video nuevo hay que volver a pedir la descarga de
  los sonidos que use (no cuesta créditos, sí «download allowance»).
- `preview_sound_effect` y `download_sound_effect` hablan de «preview allowance» y «download allowance», pero ninguna
  herramienta dice cuánto hay ni si el plan Plus incluye uso comercial de Epidemic Sound. **`[VERIFICAR antes de publicar]`**:
  los términos de Higgsfield para el catálogo de Epidemic Sound (uso comercial en YouTube, monetización, Content ID: las
  pistas de Epidemic Sound suelen estar registradas en Content ID y piden que el canal esté autorizado).
- Salidas de Mirelo y de ElevenLabs Music v2.5 vía Higgsfield: términos de Higgsfield para contenido generado en el plan Plus
  **`[VERIFICAR antes de publicar]`**, como las imágenes del expediente. Las herramientas no dicen nada de licencia de música.

Nada de esto bloquea el animatic.

## 7. Decisiones que le tocan a Gerson

1. **¿ElevenLabs Music en lugar de Suno?** Higgsfield no ofrece Suno a esta cuenta. Las ocho candidatas son de ElevenLabs
   Music v2.5. Si se aprueba, hay que actualizar `docs/REGLAS_SUNO.md` (quién genera y con qué) y decidir si el formato de
   prompt (STYLE más estructura en un solo texto) sirve.
2. **¿Las `-c2`?** 146 créditos más. Y para `tema-canal`, ¿otra toma que pida «D minor» con más insistencia, si de oído
   confirma que salió en sol menor?
3. **Elegir de oído** entre las candidatas de efectos (las 17 aproximaciones de §4.3, en particular `11`, `E2-10` y `36`).
4. **Licencia del catálogo de Epidemic Sound** dentro de Higgsfield y la regla de «una descarga por video» (§6): ¿se acepta
   volver a bajar por cada episodio?
5. **Dónde guardar la música** (§1.1): ¿cambiar `recursos.mjs` para que `musica/suno/` suba a R2, o moverla a la carpeta del
   video?

## 8. Segunda tanda: los faltantes, el derrumbe y el punzón (3 de diciembre, notas de Gerson)

Pedido de Gerson después de oír los extractos del sonido v2: generar en Higgsfield los sonidos que faltaban (por prioridad: el
rebuzno de la mula terca, los lentes que caen, la gorra, el murmullo del juicio, el destello del oro, el ala del cuervo, el
oleaje de la ESC 1, los quintales de azogue, la barreta, la pella y la muela), 2–3 candidatas de los importantes, elegidas
midiendo; un derrumbe estrepitoso y un punzón que se oiga. Montaje y medida en
[`sonido_v2_2026-12-03.md`](sonido_v2_2026-12-03.md) §8. Ningún `e2-…`. Todo bajado o generado el 3 de diciembre de 2026 para
este video. **Licencia de todo: `[VERIFICAR antes de publicar]`** (§6: una descarga del catálogo por video; términos de uso
comercial y Content ID del catálogo de Epidemic Sound y de las salidas de Mirelo, sin confirmar).

Medidas: duración, LUFS integrado (sin dato en los de menos de 0,5 s), pico en dBFS; del archivo final, en
`public/compartido/audio/`. Mirelo es `mirelo_text_to_audio` (0,25 créditos por segundo según la tanda anterior).

### 8.1 Elegidos

| Pedido | Archivo | Origen (job o catálogo), prompt y tratamiento | Dura | LUFS | Pico |
|---|---|---|---|---|---|
| Rebuzno de la mula terca (s07) | `sfx/higgsfield/47-mula-rebuzno.mp3` | Mirelo, job `4b8d4c25-f494-4298-b7bc-739cad97d68e` (5 s): «one complete mule bray, about one second long: a high whinny-like intake followed by two hoarse honks, stubborn and annoyed, close, outdoors, then silence». Tramo 0–0,85 s (lo que cabe en la pausa) | 0,85 s | −18,6 | −3,5 |
| Lentes que caen (s03, s08, s10) | `sfx/higgsfield/48-lentes-a.mp3` | catálogo Epidemic Sound `e4e41fff-c4b4-463c-a2f5-d11adc3b4c0e`: Sunglasses Down On Wooden Table; entero | 0,46 s | — | −0,5 |
| Lentes, segundo par (s03) | `sfx/higgsfield/48-lentes-b.mp3` | catálogo Epidemic Sound `14c91f2b-1368-428e-a0d9-1e7441a98f70`: Reading Glasses Drop On Table; entero | 0,50 s | — | −0,5 |
| Gorra (s03) | `sfx/higgsfield/49-gorra.mp3` | catálogo Epidemic Sound `4767969c-d8aa-482b-8ecc-6e1d01d55e6c`: Baseball Cap Throw On Table; entero (aproximación: gorra moderna) | 0,27 s | — | −2,0 |
| Murmullo del juicio (s04) | `ambiente/higgsfield/14-murmullo-juicio.mp3` | Mirelo, job `e8039f44-48c3-4491-9249-0389d8b0ca75` (20 s): «low indistinct murmur of a small group of men in an 18th century colonial courtroom with stone walls, quiet whispers and shuffling, no intelligible words, no modern sounds». Bucle sin costura (1,5 s) y −30 LUFS (`bucles.json`) | 18,5 s | −30,4 | −10,1 |
| Destello del oro (s03) | `sfx/higgsfield/50-destello-oro.mp3` | Mirelo, job `2b95e32a-9f26-4287-8feb-006cd8439a01` (2 s): «heavy gold chain dropped onto a neck and chest, short metallic jingle and a tiny bright sparkle ting at the end». Tramo 0,15–2,0 s | 1,85 s | −24,7 | −13,8 |
| Ala del cuervo (s08) | `sfx/higgsfield/51-ala-cuervo.mp3` | catálogo Epidemic Sound `16d723c7-27e5-4cd4-9fe9-aeeceb255a66`: Wings Bird Wing Flaps Low 01; entero | 1,81 s | −28,0 | −11,0 |
| Oleaje de la ESC 1 | `ambiente/higgsfield/04-costa-pisco.mp3` | el mismo ambiente del video (§4, pedido 4): no hizo falta bajar otro | — | — | — |
| Quintales de azogue (s05) | `sfx/higgsfield/52-quintales-azogue.mp3` | Mirelo, job `9b0d7d92-3623-401b-a0ba-b0524397c997` (3 s): «two heavy leather sacks full of liquid mercury set down on a stone warehouse floor, dense dull thuds with a slight liquid slosh». Tramo 0,1–1,7 s | 1,60 s | −16,9 | −3,7 |
| Barreta del mitayo (s04) | `sfx/higgsfield/53-barreta-a/b/c.mp3` | catálogo Epidemic Sound `02c552df-e546-4e4b-bc01-d34a7f779949`: Hammer Against Rock 01 (24 s); tres golpes sueltos, de 0,07, 0,52 y 0,97 s, de 0,35 s cada uno | 0,35 s | — | −0,3 a −1,0 |
| Pella (s05) | `sfx/higgsfield/54-pella-pano.mp3` | Mirelo, job `e2d8777b-543a-4abf-b658-8343b44f59f4` (2 s): «squeezing a wet cloth full of thick metallic paste by hand, dense squelch and a few heavy drips». Tramo 0,8–2,0 s | 1,20 s | −26,2 | −4,7 |
| Muela de la molienda (s05) | `sfx/higgsfield/55-muela-molienda.mp3` | catálogo Epidemic Sound `2dbaabf2-619d-4b58-b9cc-39b78a4890f4`: Millstone Cornmeal Turning Stone (30,9 s); tramo 10–13 s. Sin mula | 3,00 s | −22,4 | −10,5 |
| Derrumbe de 1786 (s08) | `sfx/higgsfield/45-derrumbe-1786.mp3` | composición: cuerpo de Mirelo, job `545b4668-fd90-4f32-9969-c1e44179cc92` (6 s): «loud rockfall inside a mine tunnel: massive boulders break loose, crash and tumble down, heavy impacts and bouncing rocks, deep booming bass, then gravel and dust settling», tramo 1,6–4,1 s; más dos golpes del catálogo Epidemic Sound `6358c177-1c13-45d5-89fb-1c10baad8244` (Stone Wall Collapsing 01), tramos 2,2–2,9 s (en 0 s) y 4,95–6,05 s (el grande, en 0,80 s). Recortado a 1,70 s, normalizado a −3,5 dBFS de pico | 1,70 s | −18,2 | −3,7 |
| Cola del derrumbe (s08) | `sfx/higgsfield/45-derrumbe-cola.mp3` | del mismo job `545b4668-…`, tramo 3,8–6,0 s (el polvo y la grava que se asientan) | 2,20 s | −25,3 | −9,3 |
| Punzón sobre la barra (s05) | `sfx/higgsfield/46-punzon-golpe-eco.mp3` | Mirelo, job `f66965ff-8edb-4f53-b594-261967d94944` (3 s): «a single loud dry clank of a hammer striking a metal stamp into a bar of silver, short ringing tail and the reverb of a large stone workshop, nothing else». Tramo 0–1,4 s, saturación suave del ataque (tanh, +12 dB de densidad con el mismo pico) y eco de taller sintético (ruido con caída exponencial, RT60 ≈ 0,9 s, retardo 12 ms, sin graves, −10 dB) | 1,60 s | −17,6 | −0,3 |
| Barras de Madrid (s03) | `sfx/higgsfield/56-barras-plata-pila.mp3` | recorte de `16-barras-plata` (§4, Mirelo `b4dbb3f1-…`): solo el golpe de la pila, 1,30–1,58 s | 0,28 s | — | −2,1 |

### 8.2 Candidatas descartadas (medidas en la descarga; no se guardaron en el repo)

| Para | Origen | Por qué no |
|---|---|---|
| Mula | Mirelo `d796dfa2-4f27-4a67-a225-cbb78390592b` (3 s, «a stubborn mule braying loudly, one long hee-haw mixed with a horse-like whinny, close, outdoors on a windy high plateau, no music») | casi muda: −36,2 LUFS |
| Mula | Mirelo `764cb65f-1f11-426f-bfc3-fd12c521b225` (3 s, «close foley: a single mule bray, harsh nasal hee-haw that starts like a whinny and ends in wheezing honks, refusing to move, dry outdoor air») | el rebuzno empieza a 1,6 s y se corta al final |
| Mula | Mirelo `0e110c18-9bab-4e3b-85a1-1229ca531b39` (4 s, «an angry mule snorts, stamps a hoof on dirt and brays once, stubborn, outdoors, close») | −36,5 LUFS |
| Mula | Mirelo `8d7fabd3-f7c5-4326-a900-9511a2c0aaee` (5 s, «a single loud mule bray outdoors on a windy Andean plateau, short and complete, harsh and comic, no other animals, then quiet») | rebuzno de 2 s (1,3–3,5 s): no cabe en la pausa de 0,9 s |
| Mula | catálogo `42f27d98-8489-48bc-960c-380181f46c11` (Donkey Braying, La Preciosita Mexico) | burro, y rebuznos largos |
| Destello | Mirelo `74b7f089-4bd6-4374-a7fd-bf222dc648ee` (1 s, «a single short bright metallic glint of a gold chain catching the light, tiny high shimmer ting, very short, no reverb») | −34,3 LUFS, muy débil |
| Quintales | Mirelo `8ddd2380-5978-4bd7-8e15-9f416c18b679` (3 s, «close foley: a very heavy leather bag set down on stone, deep soft thud, leather creak, dense weight») | −33,5 LUFS |
| Quintales | catálogo `bf293413-77fd-44ef-803e-4e57144822ba` (Leather Holdall Place Down 01) | un solo golpe liviano |
| Pella | Mirelo `8cef2d6e-c8d5-40f8-908d-7fc76b359bfb` (2 s, «a heavy wet lump of silver and mercury paste placed on a wooden board, dense squelch, thick metallic paste») | casi muda: −50,3 LUFS |
| Murmullo | catálogo `412a8804-8eaa-4642-8d36-66425a62cb7f` (Public Place Hall People Walla, 121 s) | sala pública moderna; el generado suena a sala chica de piedra |
| Derrumbe | Mirelo `10b55a1f-3cb8-4d60-a2c3-6ce200762160` (5 s, «violent mine cave-in: huge rocks crash down and bounce on rock, loud thunderous rumble, avalanche of stones, then trailing small pebbles and dust, deep bass, underground») | un rugido parejo de 5 s, sin forma (−14,6 LUFS) |
| Derrumbe | catálogo `9550898b-42b0-4043-bc82-5a4767a40084` (Rocks Crash Falling Heavy Dusty) y `f636bb9d-2dc9-4e38-89c3-e427284b099b` (Avalanche Medium) | débil el primero; tramos de 9 s el segundo |
| Punzón | Mirelo `a815884c-a946-4c78-9292-51bea451458c` (2 s, «a blacksmith hammer strikes a steel punch on a silver bar, one hard dry metallic clang with a short workshop echo») | golpe sin cola (−28,8 LUFS) |
| Punzón | Mirelo `630916ab-4673-4861-969e-7a935d908582` (2 s, «hammer hits a steel stamp on a metal ingot on an anvil, sharp loud ringing clank, short reverb of a stone workshop») | varios golpes (0, 0,2, 0,7, 1,6 s) |
| Punzón | Mirelo `7080e0b1-a8ab-49dd-961f-b5950dda2c51` (3 s, «one single hard strike of a steel hammer on a punch stamping a silver ingot on an anvil, bright metallic clang that rings and echoes in a stone foundry workshop, only one hit, then the echo fades») | dos golpes (0,85 y 2,0 s) |
| Punzón | catálogo `0d010d4c-3986-409d-8841-85380aa6ce81` (Anvil Full Body Precise Attack 02) y `28410e22-e610-4886-bd0f-d1e5a02ddb63` (Anvil Indoors Mid Ranged 03) | yunque, no punzón; golpes en serie |

Lo que sigue faltando: la campana de barro de la pella, la mula que mueve la muela, los papeles al mar de la s01.

### 8.3 Créditos y tiempo

18 generaciones de Mirelo (71 s pedidos; a 0,25 créditos por segundo serían 17,75) y 14 descargas del catálogo (sin costo en la
tanda anterior). Saldo de Higgsfield (`balance`): 2719,67 al empezar, 2648,17 al terminar: −71,50, más de lo que explican las
generaciones propias. No se revisó `transactions`, así que no se sabe si el resto es de otro agente en la misma cuenta o si
Mirelo cuesta más ahora: **sin medir**. Tiempo humano: ninguno. Tiempo del agente: sin medir.
