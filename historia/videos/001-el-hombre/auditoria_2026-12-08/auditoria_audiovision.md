# Auditoría de sonido (audiovisión, Chion) — Prólogo · Alfonso W. Quiroz

Fecha: 2026-12-08. Video: `001-el-hombre` (8:00,7). Solo audito: no toqué código ni `escenas.json`.
Criterio: skill `anthropic-skills:audiovision` + `historia/CLAUDE.md` §6 + `lecciones.md` («Música», «Efectos y ambientes»).
La música como spotting, tema y paleta es de la otra auditoría (audiovision-2); aquí va la percepción: valor añadido, síncresis, ambientes y fuera de campo, silencio, mezcla.

**Veredicto.** La voz y los cortes de música están bien resueltos y el único silencio funciona con la imagen, pero el Prólogo suena «de mesa»: no tiene ningún ambiente (ni mundo ni fuera de campo), los efectos son pocos y casi inaudibles, y la música queda más profunda de lo que pide la regla y respira en cada cola de escena.

**Conteo: 10 hallazgos — 1 grave, 5 medias, 4 leves.**

## Cómo se midió

Todo sobre `historia/out/prologo-auditoria.mp4` (render de esta sesión, 960×540, AAC 48 kHz estéreo). Los stems son `voz/sNN.mp3`, `musica/sNN-p6.mp3` y `public/compartido/audio/sfx/*.mp3`.

- `ebur128` del total y por escena (inicios de escena de `ENCARGO_COMUN.md`).
- `silencedetect` (−45 dB / 0,4 s) para huecos de música y silencio deliberado.
- Alineé cada `voz/sNN.mp3` contra el mp4 por correlación (desfase ≤ 4 ms en todas, salvo s10 con `voz_retraso_s` 2,2 s, que cuadra). Con eso medí, por ventanas de 0,25 s, la mezcla en pausas de voz (voz < −60 dB, ≥ 0,75 s) y en habla.
- Cotejé el nivel nominal bajo la voz con la cuenta `LUFS del stem + 20·log10(nivel) + duck_db` (`MezclaEscena.tsx`).
- Sincronía: cuadros del mp4 alrededor de cada `Sfx` (`props.sfx` de `escenas.json`) y, para el golpe de s01, diferencia de píxeles cuadro a cuadro a 30 fps.

**Límite.** No pude aislar la música *bajo* la voz. La resta voz − mezcla queda contaminada por el desfase de submuestra y por el códec AAC. En habla, la mezcla coincide con el stem de voz dentro de ±0,1 dB en casi todas las ventanas, y el resto (música + AAC) queda ≥ 22 dB bajo la voz en las escenas con alineación limpia (s03, s08, s04 mediana). Eso solo da una cota superior. El nivel bajo voz por escena es, entonces, **medido en pausas** + **inferido** por el cálculo nominal.

## Mediciones de base (medido)

| | valor |
|---|---|
| Sonoridad integrada del video | −16,2 LUFS; LRA 5,5 LU; pico verdadero −1,2 dBFS |
| Por escena (s00…s09) | −15,9 · −16,8 · −16,5 · −16,1 · −15,9 · −16,1 · −15,9 · −16,1 · −16,0 · −16,1 LUFS |
| Tarjeta final s10 | −18,6 LUFS (tema + «Próximo episodio…») |
| Voz en habla (media) | −15,1 a −16,4 dB RMS en todas las escenas |
| Silencio deliberado (s07) | 5:43,95–5:46,21 (haz declarado `sil_desde`/`sil_hasta`, 2,26 s); `silencedetect` lo ve de 5:44,15 a 5:45,94 (1,79 s a −45 dB); piso −78 dB |
| Música continua | sin huecos < −50 dB, salvo el silencio de s07 y el cierre de s09 (ver H7) |

Diferencia voz − música medida en pausas de voz (mediana de la mezcla en pausas; voz a −15,3 a −16,4 dB RMS en habla):

| escena | s00 | s01 | s02 | s03 | s04 | s05 | s06 | s07 | s08 | s09 |
|---|---|---|---|---|---|---|---|---|---|---|
| dB bajo la voz | 20,4 | 20,9 | 22,2 | 23,6 | 26,8 | 22,1 | 28,9 | 27,7 | 29,4 | 32,2 |
| nivel nominal bajo voz (stem+nivel+duck, inferido) | 25 | 22,5 | 26 | 25,4 | 26,8 | 25,3 | 29 | 28 | 28,8 | 26,4 |

---

## Hallazgos

### H1 · GRAVE — No hay ningún ambiente: el mundo no suena (supercampo, fuera de campo)

- **Dónde:** todo el video. Se nota más en s02 (Lima 1950 y piscina, 1:00–1:27), s04 (mar / ciudad / sierra en tres franjas, 2:04–3:00), s06 (París, Nueva York, 3:48–4:10), s09 (Huancavelica, 7:28–7:48).
- **Qué pasa:**
  - **Medido:** `escenas.json` no declara `audio.ambientes` en ninguna de las 11 escenas. El único canal de «mundo» es la música.
  - **Observado:** los cuadros de s04 muestran literalmente tres bandas (mar, calle de Lima con balcones, terrazas de sierra), pensadas para tres velocidades de sonido, y suenan igual que la mesa. Lo mismo ocurre con la piscina, París y Nueva York.
  - **Observado:** la guía del propio guion para s09 pide «viento de altura; la gota; en “Y perdió”, todo se corta con el negro», y no hay viento ni gota. Sin ambiente establecido, ese corte no corta nada (ver H7).
- **Chion:** extensión mínima y fuera de campo pasivo; el sonido da lugar al plano (H12, H8). Sin ambiente que atraviese los cortes, «los planos no se unen» y «no hay espacio». Además, la voz nunca se ancla a un lugar: queda como «radio ilustrada».
- **Regla incumplida:** `CLAUDE.md` §6 (ambientes −30 LUFS, −8 dB bajo voz; ambiente real); `lecciones.md` E2 («el mundo entra con la cámara», ambiente 12 cuadros antes y 15 después) y E6 («los sonidos que se ven deben oírse»).
- **Cambio concreto:** hay grabaciones reales en `public/compartido/audio/ambiente/higgsfield/` (`01-viento-puna`, `02-cielo-altura-aves`, `03-plaza-lima-1707`, `04-costa-pisco`…) y `agua.mp3`, `mar.mp3`, `ciudad.mp3`, `viento.mp3` (revisar cuáles son los no sintetizados antes de usarlos: E1). Declarar `audio.ambientes` por escena en `escenas.json` (`nombre`, `nivel`, `desde_beat`, `hasta_beat`, `rampa_s`), con propuesta de arranque:
  - s02: ciudad al beat `lugar`, agua/agua de piscina al beat `piscina`.
  - s04: viento y mar en las capas (`capas`, `capa1`…).
  - s06: ciudad al beat `paris`, ciudad al llegar a Nueva York.
  - s09: `01-viento-puna` desde `lista` hasta el negro (la guía ya lo pedía).
  
  El motor ya duckea (−8 dB) y fundea (`MezclaEscena.tsx`).

### H2 · MEDIA — La música queda más hundida que la regla (25–29 dB bajo la voz en 9 de 10 escenas)

- **Medido:** en pausas, 20,4–32,2 dB bajo la voz; el nivel nominal bajo voz sale 22,5–29 dB. s06–s09 están entre 27,7 y 32,2.
- **Observado (inferido):** la música solo se percibe en las colas y en pausas largas; bajo la voz es un fantasma. Chion: música que nunca se oye actuando no suma valor añadido, solo cumple con el contrato de continuidad de §6.
- **Regla:** §6 «20 a 24 dB bajo la voz» y `lecciones.md` Mu3. La orden es *entre* 20 y 24, no «lo más bajo posible».
- **Cambio:** subir `audio.musica.nivel` (o bajar `duck_db`, que está en −14 a −16 en todas las escenas de `escenas.json`) hasta caer en 22–23 dB. Aproximación:
  - s06: 0,29 → ~0,65.
  - s07: 0,34 → ~0,68.
  - s08: 0,34 → ~0,74.
  - s02, s03, s05 y s09: ×1,5 aprox.
  - s00 y s04: ×1,4–1,7.
  - s01 se queda (0,39).
  
  Volver a medir con el mismo método tras remezclar. Ojo: subir el nivel agranda el bombeo de H3.

### H3 · MEDIA — La música «respira»: sube 7–15 dB en la cola de casi cada escena y baja de golpe cuando entra la voz siguiente

- **Medido** (mezcla en la última medio segundo antes del corte frente a 2 s antes, en el mp4):

| corte | cambio |
|---|---|
| 0:26,53 | +12 dB |
| 1:00,03 | +10–12 dB |
| 1:27,90 | +7 dB |
| 4:48,50 | +10 dB |
| 6:30,70 | +7 dB |
| 7:27,90 | +15 dB |

  - 2:04 y 3:00 no suben.
  - 3:47 queda plano en −28 dB RMS (cola larga de s05, 4,8 s, con la música sola a ~12 dB de la voz).
- **Regla:** `lecciones.md` Mu2 (en las pausas la música sube **como máximo 5 dB**, en 1,5 s, y vuelve despacio). `MezclaEscena.tsx` suelta con `SUELTA_S` = 1,1 s y sin tope, y no declara pausas libres; el efecto es una marejada audible en cada cola de escena.
- **Cambio:** tope de recuperación de 5 dB en `MezclaEscena.tsx` (la curva del ducking se limita a `1 − (1 − duck)·habla`, con `habla` mínima igual a la que corresponde a −5 dB bajo el nivel en habla) y, donde la cola es larga (`cola_s` ≥ 2,3: s03, s04, s05), declararla como respiro libre. Alternativa más barata: dejar que la cola suba solo en las escenas de s05 (el acorde que no resuelve) y no en las demás.

### H4 · MEDIA — Efectos y foley escasos, pequeños y fuera de las imágenes que más los piden

- **Medido:** `props.sfx` solo tiene eventos en s00 (8), s01 (2), s02 (1), s03 (4), s05 (3) y s08 (9). Hay cero en **s04, s06, s07 y s09**, que suman 3:23 de 8:00. Los rótulos aportan teclas (0,18), cartel (0,22) y tiza (0,16) por `SonidoRotulo` (`Rotulos.tsx`), también muy bajos.
- **Medido (nominal):** `LUFS del archivo + 20·log10(volumen)` da monedas ~−34 LUFS, golpe ~−37, hoja ~−31, afiche ~−29, lápiz ~−28 y soplo ~−40, es decir 12–24 dB bajo la voz. No hay ducking de efectos y los más fuertes caen sobre habla.
- **Observado:** las imágenes sin sonido en s06 son París y Nueva York (sin ambiente), el papel de regresión con puntos que aparecen, los dos libros amarillo/azul, el fajo de «De trotskista…». En s07, los escalones del gráfico y la banda roja que se enciende; en s04, las bandas del gráfico y las tizas. Todas piden foley de mesa (papel, tiza, madera) o una nota.
- **Chion:** los indicios materializadores dan cuerpo; sin ellos «los objetos flotan». El sonido con peso está concentrado en s00–s03 y s08; el resto de la mesa queda muda.
- **Regla:** E6 («los sonidos que se ven deben oírse»); E7 (no tapar cifras: se cumple con holgura, pero a costa de inaudibles).
- **Cambio:** en `escenas.json` → `props.sfx` de s04, s06, s07, s09 (`nombre`, `en` = beat, `volumen`): hoja/papel en `regresion`/`puntos`, tiza (`lapiz`) en las capas, libro (`hoja`) en `estante`. Subir los efectos clave a 0,35–0,5 y colocarlos en las pausas, no bajo la frase (E4).

### H5 · MEDIA — Los efectos suenan ~0,2–0,25 s antes del contacto visual (síncresis floja)

- **Observado** (cuadros cada 0,25 s alrededor de cada `Sfx`; para el golpe de s01, 30 fps):
  - s01, golpe a 53,32: el libro se funde de 53,17 a 53,63 (contacto ≈ 53,55–53,63); el golpe suena ≈ 0,25 s antes.
  - s01, hoja a 30,17: los papeles aparecen a ~30,4.
  - s03, afiche a 100,87: la tira «UN PAÍS NUEVO» se ve desde ~101,1; la hoja de 109,26 va también ~0,2 s antes.
  - s05, golpe a 214,33: la tacha roja aparece a ~214,58.
  - s05, hoja a 220,44: el libro de la consolidación aparece a ~220,7.
  - s02, soplo a 67,39: la etiqueta entra a ~67,6.
  - s00 monedas y golpes: coinciden mejor (la imagen entra a 10,0–10,26 y 17,9–18,4).
- **Chion:** la síncresis necesita caer en el punto de sincronización, no antes: un golpe que llega antes de que el libro toque no se pega a la imagen.
- **Regla:** E3 (anclar al cuadro, no al segundo escrito a mano).
- **Cambio:** mover cada `en` de esos `sfx` ~+0,2 s (contacto de la animación, no inicio), o derivarlos del beat con el mismo desfase de la animación de entrada; y sacar el `en` de los beats resueltos, no de los de la voz (`beats_ajustados`).

### H6 · MEDIA — El silencio de 5:44 está bien puesto sobre la imagen, pero la música no está «preparada» antes (Mu5) y es cero digital

- **Medido:** silencio 343,95–346,21 s, piso −78 dB (digital cero, sin tono de sala), con rampas de 0,35 s. Dura 2,26 s, dentro de 1,5–3 s.
- **Observado (bien):** cae justo después de «Ninguna de corrupción baja» y la imagen enseña la banda «BAJA» vacía en el gráfico; es un punto de sincronización silencio-imagen (la ausencia es la prueba).
- **Medido (problema):** antes del corte la música va a −43…−49 dB RMS, ~28–33 dB bajo la voz. El oyente no tiene una música establecida de la que echar de menos; Mu5 pide que esté presente «para que se sienta» y H10 (Chion) dice que retirar un sonido establecido pesa más.
- **Cambio:** subir la música en s07 (`nivel`, ver H2) y/o dejarla sin ducking en la frase anterior; opcional, un tono de sala mínimo (solo si es grabación real) que se corte con el silencio. Dejar el silencio donde está.

### H7 · LEVE — Cierre de s09: la música casi no suena y el silencio de «Y perdió» no está declarado

- **Medido:** en s09 la mezcla en pausas está a −47,9 dB mediana (32,2 dB bajo la voz); entre el final de «Y perdió.» (467,1) y el negro (468,2) la mezcla va a −46…−48 dB y luego hay 0,5 s de cero digital (468,3–468,6). El tema entra a 468,7 con −19 dB RMS, ~+25 dB de salto.
- **Observado:** el efecto como «golpe seco» funciona y el negro lo ayuda; pero `estado_musica` de s09 dice «ausente», aunque `audio` tiene `s09-p6.mp3` a 0,34. La música del Mu1 («de punta a punta») no existe en la práctica, y ese ~1,6 s de silencio no está declarado como `sin-silencio`/`largo-silencio` y compite con el de s07.
- **Cambio:** subir `s09-p6` (H2) y, si el corte a negro se queda, declarar la excepción en `escenas.json` (`excepciones`: `sin-silencio`/`largo-silencio`, con motivo). La entrada del tema a +25 dB es defendible como contraste (J = 0, corte duro); dejar un fundido ≥ 6 cuadros.

### H8 · LEVE — Se repite el mismo archivo en ráfagas (ametralladora)

- **Medido:** s00 usa `monedas` ×4 a 0,18 s y `golpe` ×4 a 0,25 s; s08 usa `golpe` ×5 y `lapiz` ×4. Son archivos únicos; `golpe.mp3` dura 3,03 s, así que cada ráfaga solapa colas.
- **Regla:** E6 («nunca repitas la misma variante dos veces seguidas»); varía con semilla.
- **Cambio:** en `props.sfx` de s00 y s08, alternar `golpe` con `carpeta`/`metal`/`sello` y usar `dura` corta (0,3–0,5 s) para que las colas no se amontonen.

### H9 · LEVE — Hueco de música de 0,4 s en s04, justo antes del «remate»

- **Medido:** `silencedetect` a −45 dB: 168,97–169,40 s (s04, t = 44,5 s). Pausas de s04 con mediana de −53 dB en 2:49–2:55.
- **Observado:** el hueco no está declarado y llega justo antes del beat `remate` (45,52 s). En su estado «solo el fondo en la palabra» es defendible, pero a −53 dB ya es ausencia, no música baja (Mu1: sin tramos vacíos).
- **Cambio:** `musica.nivel` de s04 (0,31 → ~0,54, H2) o dejar el fondo en el hueco.

### H10 · LEVE — Los textos de `estado_musica` y las excepciones ya no describen lo que suena

- **Medido:** s04, s07, s08 y s09 dicen «ausente: no hay pista para esta escena…» y todas tienen `musica` en `audio` (`s04-p6`, `s07-p6`, `s08-p6`, `s09-p6`). La excepción `estados-musica` («las pistas de las ESC 7 a 9 no existen») ya no es cierta.
- **Por qué importa:** el siguiente que lea el JSON creerá que la música falta, y el validador la silencia (`estados-musica`).
- **Cambio:** actualizar `estado_musica` y quitar o corregir la excepción en `escenas.json`.

---

## Qué funciona y no debe tocarse

- **La voz:** −15,9 a −16,8 LUFS por escena (−16,2 integrado), una toma por escena, sin saltos de distancia. Es el ancla de la mezcla; los cambios de H2 se hacen subiendo música, no tocando la voz.
- **El silencio de 5:44 sobre la banda «BAJA» vacía** (H6): la ausencia de sonido ilustra la ausencia de datos (síncresis negativa); mantener dónde está y cuánto dura.
- **La música cruza los cortes sin huecos** (J/L: ninguna caída < −50 dB en los cortes, salvo el corte duro de s09→s10 declarado) y el cuerpo musical suena de punta a punta.
- **El tema final** (468,7–480,7): entra con el negro, se queda sobre la tarjeta y sale con 0,3 s de fundido (≥ 6 cuadros); pico verdadero −1,2 dBFS (E8).
- **Sincronía de s00:** las monedas y los golpes del sistema caen con los lingotes, el guano y las etiquetas (17,9–18,4 s) dentro de ±0,1 s; es el mejor ejemplo de punto de sincronización del video.
- **Rótulos con teclas** (una cada tres letras, volumen 0,18): se oyen sin tapar la voz.
- **Efectos bajos en volumen:** E7 se cumple (ningún efecto tapa cifra ni nombre); el problema es que sobran bajos, no que tapen.
