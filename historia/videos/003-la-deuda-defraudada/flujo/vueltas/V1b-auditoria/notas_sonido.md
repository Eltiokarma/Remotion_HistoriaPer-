# Sonido · V1b-auditoria · Ep. 3 fusionado

**Silla:** Sonido. **Fecha:** 2026-12-12. **Sobre la pieza congelada** (commit `e2130552`): `guion-fusion-v1.md` (2427 palabras,
15 escenas), la tira `../V1-episodio/tira/` y `flujo/biblia.md`, con las decisiones de V0b y V1. Además: mi nota de V0b
(`../V0b-episodio/sonido.md`), `historia/CLAUDE.md` §1.1·1, §6 y §13, `docs/RUTINA_ELEVENLABS.md`, `scripts/narracion.py`,
`scripts/tiempos_desde_narracion.py`, `narracion_construir.py` y `narracion.json` del Ep. 3, los `narracion.json` del Prólogo, el
Ep. 1 y el Ep. 2, `voz_provisional.txt` del Prólogo, `NIVEL_EP1.md` (A3, A10–A12, paso 2) y `musica/BIBLIOTECA.md`.

**Criterio** (skills cargados con la herramienta Skill en esta sesión):
- `audiovision` (Chion), §3 «Flujo para diseñar o sonorizar», punto 8: «Suele construirse haciendo oír algo tenue (gota, crujido)
  o retirando un sonido ya establecido. El audio a cero puede sentirse como corte técnico.»
- `audiovision-2` (Davis), §3 «Flujo para musicalizar una escena», paso 8: «La competencia con la voz viene de registro,
  articulación, densidad rítmica e interés melódico, no solo de nivel».

**Decisiones de Gerson que esta nota da por tomadas:** la voz se genera en ElevenLabs con el clon «Joder Jolines» cuando el video
esté cuadrado, sin volver a preguntarle; la música puede repetirse de otros episodios y sacarse del Drive.

**Qué es y qué no es.** No se generó ni se oyó audio. Lo **medido** sale de un script de prueba sobre el bloque **VO** del guion
(en el scratchpad de la sesión; no va al repo), que repite la lógica de `narracion_construir.py`: 2427 palabras, 171 frases,
ningún dígito, ninguna sigla, ningún signo fuera de `¿ ? « » : , .`. Lo de Drive se **comprobó** con una búsqueda de solo lectura
(nombres y tamaños; no se bajó nada). Lo que dice «sin ver» es predicción sobre cómo leerá el clon.

---

## Respuesta a la pregunta de puerta (desde el sonido)

**El texto de voz está listo para grabar.** No encontré ninguna palabra que obligue a cambiar el texto antes de la toma. Faltan
**tres cosas de preparación**, ninguna de texto: (1) rehacer `narracion.json` para la fusión y para ElevenLabs (hoy es el de la v6,
en Higgsfield); (2) apartar los archivos de voz viejos, que usan los mismos nombres `s01`–`s07`; (3) una marca de pausa en s04
(0,8 → 1 s, sin tocar palabras). Una sola cosa puede pedir regrabar **una** escena: el nombre de Hegan en s08 y s14 (n.º 4). Por eso
propongo un orden de tomas que la descubre primero.

---

## Notas

### 1. `narracion.json` es el de la v6, en Higgsfield, y `narracion_construir.py` lee `guion-v6.md`

- **Lugar:** `videos/003-la-deuda-defraudada/narracion.json` y `narracion_construir.py`.
- **Qué pasa:** el archivo actual tiene la voz `c46b4749-…` (el elemento de Higgsfield), `modelo: elevenlabs_v4`, `voice_settings: {}`
  y las escenas `s00`–`s07` de la v6. `narracion.py` llama a la API de ElevenLabs directa: con ese `voice_id` no encontraría la voz.
  El constructor lee `guion-v6.md` y escribe la configuración de Higgsfield a mano.
- **Qué propongo:** que el constructor lea `guion-fusion-v1.md` (su regex ya sirve: probado, da `s01`–`s15` y 2427 palabras) y
  escriba la configuración de los otros episodios, que es la de CLAUDE §1.1·1:

  ```json
  "voz": "sku3dGbfu1taqEDqvHsQ", "nombre": "Joder Jolines", "tipo": "clon de la voz de Gerson",
  "modelo": "eleven_v4", "voice_settings": {"stability": 0.65, "similarity_boost": 0.8},
  "respiro_minimo": 1.0, "cortes": {"s04": {"9": 2.0}, "s14": {"10": 2.0}}
  ```

  Son los mismos ajustes del Prólogo, el Ep. 1 y el Ep. 2, así que la voz sonará igual que en los episodios ya oídos. `narracion.py`
  ya manda `language_code: "es"` y pide `mp3_44100_128`. Los cortes, en la nota 3.
- **A quién afecta:** Constructor (el script) y Dirección (qué archivo manda).
- **Prioridad:** verdad (la voz tiene que ser el clon de Gerson; §1.1·1). **Bloquea:** sí, la generación, por CLAUDE §1.1·1. No
  bloquea el texto.
- **Medido:** la configuración actual y la de los otros tres episodios (leídas); el constructor, corrido sobre la fusión en el scratchpad.

### 2. Los nombres `s01`–`s07` chocan con la voz vieja

- **Lugar:** `public/videos/003-la-deuda-defraudada/voz/s00–s07.mp3`, `voz-provisional/tiempos.json` (escenas `s00`–`s07`),
  `narracion_tiempos.json`, `voz_palabras.json` y, si existe en la máquina que genere, `voz-pruebas/tomas/`.
- **Qué pasa:** las escenas nuevas se llaman `s01`–`s15` y las viejas `s00`–`s07`. `narracion.py` **no regenera una toma que ya
  existe** (`voz-pruebas/tomas/sNN-toma0.mp3`): si queda una toma vieja con el mismo nombre, monta el texto de la v6 sobre el guion
  nuevo. Y si `tiempos.json` tiene otro número de frases que `narracion.json`, las pausas nuevas no se aplican y el script no avisa
  (NIVEL_EP1 A3).
- **Qué propongo:** antes de generar, renombrar lo viejo con el sufijo `-v6` (como ya está `narracion_tiempos_v6.json`), correr
  `python3 scripts/tiempos_desde_narracion.py 003-la-deuda-defraudada` y comprobar que cada escena tenga el mismo número de frases en
  los dos archivos: **171 en total** (s01 11, s02 21, s03 11, s04 17, s05 11, s06 11, s07 8, s08 8, s09 9, s10 10, s11 8, s12 9,
  s13 6, s14 17, s15 14).
- **A quién afecta:** Constructor.
- **Prioridad:** verdad (que la voz diga el guion congelado). **Bloquea:** sí, la generación (NIVEL_EP1 A3, paso 2).
- **Medido:** nombres de archivos y número de frases; la carpeta `voz-pruebas` no existe en este contenedor.

### 3. El plan de tomas: una por escena, quince escenas

- **Formato que espera `narracion.py`.** `narracion.json → frases → sNN` es una lista de `[texto con etiquetas, pausa después en s]`.
  Las etiquetas del comentario `{… | etiquetas: [calm] …}` van delante de la primera frase de cada párrafo. Una pausa de 1 s o más
  agrega `[pause]` al final de la frase. `[PAUSA n s]` y `[SILENCIO 2s]` pasan a la pausa de la frase; las frases sin marca dentro de
  un párrafo llevan 0,35 s. Los `respiro de montaje +n s` **no** van a la voz: van a `RESP` del constructor (NIVEL_EP1 A3). Suman
  **195 s** en el guion. `voz_provisional.txt` (formato `sNN: texto [PAUSA 1.0]`) no hace falta: `tiempos_desde_narracion.py` lo
  reemplaza.
- **Qué se garantiza:** toda pausa de **1 s o más** (`respiro_minimo: 1.0`) se completa con el aire de la propia toma. Las pausas
  de menos de 1 s quedan como las diga la voz: en la v6 salieron al ≈ 80 % de lo escrito. Por escena hay entre 2 y 10 pausas
  garantizadas (78 en total; 79 con la nota 5).
- **Los dos silencios van con corte, como en el Ep. 1 (s06) y el Ep. 2 (s03):** `s04` después de la frase 9 («…pesos en vales.») y
  `s14` después de la frase 10 («…que se beneficiaron.»), con 2,0 s de aire. Así la frase que sigue al silencio arranca con sus
  propias etiquetas (`[thoughtful]`) y no depende de que el modelo respete un `[pause]`. Sigue siendo una toma por escena en el
  sentido de CLAUDE §1.1·1 (un mismo pedido de voz por tramo, unidos con el aire de la toma). Hay que comprobar que entre los dos
  tramos el tono no salte más de 2 semitonos. Si salta, se pide otra toma del segundo tramo.
- **Largo de cada pedido:** el más largo es s02, con 1829 caracteres. El Ep. 2 mandó escenas de hasta 3483 caracteres (con cortes).
  No hace falta partir ninguna.
- **Etiquetas:** `[calm]`, `[serious]`, `[slowly]` y `[thoughtful]`. Las tres primeras son las de la toma B que eligió Gerson.
  `[thoughtful]` ya se usó en la v6 (Higgsfield) y no se leyó en voz alta, pero con la API directa no está probada. **Sin ver:** `[slowly]`
  puede arrastrarse al párrafo siguiente dentro de la misma toma (s01 ¶3 → ¶4, s04 ¶4, s14 ¶4). Se ve en `narracion_tiempos.json`
  si la escena dura más de lo previsto.
- **Orden de generación, para descubrir pronto lo que obligaría a regrabar:**
  1. **s01**: comprueba el ritmo del clon, las etiquetas y que la primera pregunta empiece antes de los 15 s. En la v6, con el mismo
     texto, empezó a los **12,4 s** (`narracion_tiempos_v6.json`, medido). Si pasa de 15 s, se cambia por la forma corta de la
     biblia, como ya dice el guion, y se regenera **solo** s01.
  2. **s08** (Joseph Hegan, nota 4).
  3. **s04 y s14** (los silencios, nota 7).
  4. Las once restantes.
  Después de cada una: cotejo con Scribe (lo hace `narracion.py`; aviso `REVISAR` si una frase cubre menos del 90 %), −16 LUFS y
  `marcas_voz.py` para `voz_palabras.json`.
- **A quién afecta:** Constructor; Dirección (los cortes).
- **Prioridad:** ritmo. **Bloquea:** no.
- **Medido:** frases, pausas, caracteres y respiros, con el constructor corrido sobre la fusión. **Sin ver:** el arrastre de `[slowly]`.

### 4. Lo que el clon puede leer mal

En el texto de voz no hay dígitos, siglas ni abreviaturas: todas las cifras y los años están en letras. La lista es corta:

| Escena | Palabra | Riesgo (sin ver) | Forma propuesta para la toma |
|---|---|---|---|
| s08 | «Joseph Hegan» | Con `language_code: es`, la H de «Hegan» puede salir muda («Égan») y «Joseph» puede salir a la inglesa o como «Yosef». En s14 se oye «Hegan» solo, y en pantalla va `JOSÉ HEGAN` (Q, n. 150) | **Dejar el texto como está** y oírlo en la segunda toma. Si suena raro, la salida sin cambiar el guion de pantalla es escribir para la toma **«Jégan»** en las dos escenas (y «Yósef», si hace falta). Es grafía de voz, no de texto: el cotejo marcará `REVISAR` en esa palabra, y se acepta a mano. La decide Dirección; Texto no tiene que cambiar nada |
| s15 | «Dreyfus» (3 veces) | Puede salir «Dréifus» o «Dreifús». En Lima se dice «Dréifus» | Dejar; oír. Si sale con el acento en la última sílaba, escribir «Dréifus» para la toma |
| s05 | «La Fuente le pedía un favor» | Apellido que puede sonar a sustantivo común («la fuente») | Dejar: el contexto lo sostiene. Se oye en el cotejo |
| s04 | «¿Qué pasó entre el no y el sí?» | El «no» puede salir átono y la pregunta, ilegible | Dejar; oír. Si se pierde, escribir para la toma «entre el "no" y el "sí"» (las comillas suelen darle acento) |
| s05, s06, s07 | Las citas entre « » | El modelo puede cambiar de voz o leerlas teatral | Dejar: `[calm]` va delante del párrafo y la toma B las leyó planas |
| todas | «Quiroz» (23 veces) | Sale «Quirós» en Scribe. Es el seseo de la voz, **no** un error (pasó en todo el cotejo de la v4) | Nada. `narracion.py` ya compara z = s |
| s02 | «excremento», «Chincha», «Pisco» | Ninguno | — |

**«Quiroz», al oído.** Bajó de 26 a 23 veces. «Según Quiroz» ahora sale 8 veces (antes, 13) y «Para Quiroz», 5. Lo del tic que marqué
en V0b queda resuelto.

- **A quién afecta:** Constructor (las grafías de toma) y Dirección (si se aceptan).
- **Prioridad:** verdad (los nombres bien dichos). **Bloquea:** no. Solo Hegan puede pedir regrabar s08 y s14.
- **Medido:** el recuento de palabras y signos. **Sin ver:** cómo las dice el clon.

### 5. La pausa de s04 antes de la cifra no llegaría a la toma

- **Lugar:** s04 ¶4: «Días después, el gobierno aprobó el expediente `[PAUSA 0,8s]` por novecientos cuarenta y ocho mil quinientos
  pesos en vales. `[SILENCIO 2s]`».
- **Qué pasa:** es la única pausa en medio de una oración (el constructor la parte en dos «frases», la 8 y la 9). Como es menor de
  1 s, no se garantiza, y v4 encadena: dirá «el expediente por novecientos…» de corrido. Se pierde la suspensión que prepara el dato
  más fuerte del acto II.
- **Qué propongo:** `[PAUSA 0,8s]` → `[PAUSA 1s]`. Es medida de la toma, no texto: no cambia ninguna palabra.
- **A quién afecta:** Texto (la marca); Constructor.
- **Prioridad:** emoción (la cifra del caso). **Bloquea:** no, pero conviene antes de generar s04.
- **Medido:** la partición del constructor y la regla de `respiro_minimo`. **Sin ver:** la toma.

### 6. La música: qué hay en el repo y qué se trae del Drive

`BIBLIOTECA.md` dice que los WAV de la familia A están «en `historia/musica/suno/drive/`, fuera de git». **No están en este
contenedor ni en R2** (0 entradas en `recursos/manifiesto.json`). Están en el Drive de Gerson, en la misma carpeta (comprobado):

| Pista del mapa de V0b | Dónde está | Qué hacer |
|---|---|---|
| `ep1-tension_v2` (s01, s03) | Drive: `ep1-tension_v2.wav` y **`ep1-tension_v2 Stems.zip`** | Traer los dos. El pedal grave de s01 sale del stem Keyboard |
| `ep1-recorrido_v1` (s02) | Drive: `ep1-recorrido v1.wav` y **`ep1-recorrido v1 Stems.zip`** | Traer los dos. La «nota» de Chincha sale del stem Bass |
| `ep1-golpe_v1` (s04, s09, s13, s14) | Drive: `ep1-golpe_v1.wav` | Traer |
| `ep1-respiro_v1` (s04, s05, s12) | Drive: `ep1-respiro-v1.wav` | Traer |
| `ep2-recorrido_v1` (s07–s09) | Drive: `ep2-recorrido_v1.wav` | Traer. Ya sonó en el Ep. 1 y en el Ep. 2: Gerson permite repetirla |
| `ep1-rebelion_v1` (s10, s11, s14) | Drive: `ep1-rebelion_v1.wav` | Traer |
| `ep1-cierre_v1` (s12, s15) | Drive: `ep1-cierre_v1.wav` | Traer |
| `serie-mascotas_v1` (gato, s14) | Drive: `serie-mascotas-v1.wav` | Traer |
| `V01_mus-G_ver01_3` «la deuda» (s13) | Drive: `V01_mus-G_ver01_3.wav`; en git, `001-el-hombre/musica/s06-la-deuda.mp3` (34,8 s, a 0,54 del nivel del WAV) | Traer el WAV; el MP3 sirve si el Drive falla |
| `aprender-a-medir` (s06) | **En git**: `001-el-hombre/musica/s05-aprender-a-medir.mp3` (91 s, sin maestro) | Usar el MP3 del repo |
| Tema del canal provisional (tarjeta) | **En git**: `001-el-hombre/musica/s07-tema.mp3` | Usar el del repo |

Los nombres del Drive no son iguales a los de la biblioteca (un espacio en lugar de `_`, `-v1` en lugar de `_v1`). Al bajarlos, que
se guarden con el nombre de la biblioteca, para que `musica_construir.py` y `rejillas.json` los encuentren.

**Margen.** En V0b el material sin repetir alcanzaba para ≈ 1180 s, contra ≈ 1150 s de episodio (un minuto de margen). Con la
decisión de Gerson ya no hay que preguntarle: si la toma sale más larga, se completa **repitiendo de otros episodios**, sin
pistas nuevas y sin la familia E (`ep3-*`, que Dirección excluyó en V0b y sigue sin aprobar). Por orden de preferencia: (1) la
familia B del Prólogo (`V01_mus01`, `02`, `03` y las capas E01–E03 en el Drive; sus recortes, en `001-el-hombre/musica/`), en un
respiro y con prueba de oído, porque están en re y sol y no figuran en la matriz de compatibilidad; (2) un tramo **distinto** de
una pista que ya suena en el episodio, en otro acto (regla 3 de la biblioteca: no el mismo tramo). Los montajes `sNN-m3`/`m4` del
Ep. 1 y el Ep. 2 no sirven de fuente: llevan estados y ganancias de esos episodios mezclados adentro.

**Efectos y ambientes del mapa de V0b: todos están en el repo** (`public/compartido/audio/` y `public/videos/003-…/sonido/higgsfield/`):
`amb-mesa-bucle`, `amb-chincha-bucle`, `e3-03-pila-asienta`, `e2-11-sacos-guano`, `38-cuervo-aleteo`, `39-cuervo-patas-madera`,
`39-cuervo-pico-moneda`, `12-imprenta-a`, `28-tachon`, `27-reja-cierra`, `e2-05-canonazos-lejanos`, `36-pluma`,
`15-congreso-lima-1850`, `34-chinche`, `37-sello-d-seco`, `e2-10-islas-guaneras`, `mar`, `carta-desdobla`. También está
`13-tono-sala-mesa` (para la variante del silencio, nota 7).

- **A quién afecta:** Sonido (V2), Constructor.
- **Prioridad:** emoción. **Bloquea:** no la voz; sí el montaje de la música (hay que bajar del Drive los WAV y los dos zips de stems).
- **Medido:** el repo, el manifiesto y la lista del Drive. **Sin ver:** ningún empalme se ha oído (biblioteca: «la prueba es de
  oído, y todavía no se hizo»).

### 7. Los dos silencios

- **Lugar:** s04, después de «…pesos en vales» (≈ 5:49 en la cuenta de V0b), y s14, después de «…que se beneficiaron» (≈ 16:37). Las
  marcas se corren unos segundos con las 15 palabras de más de la fusión. Se fijan con la toma.
- **Cómo quedan, de punta a punta:**
  - **En la voz:** un corte de 2,0 s en cada escena (nota 3), relleno con el aire de la propia toma (≤ −52 dBFS). Nunca es silencio
    digital.
  - **s04, suspensión:** `ep1-golpe_v1` viene creciendo desde «Echenique le dijo en persona» y se retira con un fundido de 6 cuadros
    al terminar «en vales», **antes** de su primer pico (78 s): es el punto evitado. **La mesa sigue** a −30 LUFS. Vuelve `ep1-respiro_v1`
    en «¿Qué pasó entre el no y el sí?». En `escenas.json`, `audio.silencio`.
  - **s14, cero:** `ep1-golpe_v1` en su segundo pico (108–118) se corta en el pulso siguiente a la última sílaba, con un fundido de
    2 cuadros (la excepción declarada a «Fades siempre»). **Calla todo, también la mesa.** `ABSUELTO` cae antes, nunca dentro.
- **Qué propongo de nuevo:** la variante A/B que pedí en V0b ya no necesita un recurso aparte. **A** = en la mezcla, también se
  silencia el aire de la voz durante los 2 s (cero real). **B** = se deja el aire de la toma (≈ −52 dBFS), o en su lugar
  `13-tono-sala-mesa` a −60 LUFS. Es la hipótesis H6/H10 de `audiovision`: un sonido tenue puede dar más impresión de silencio que
  el cero, y el cero puede oírse como una caída de YouTube. Se arman las dos y se oyen una detrás de la otra, con el apéndice de s04,
  como decidió Dirección en V0b (los dos silencios, uno tras otro). La voz no cambia con esto: se genera una vez.
- **A quién afecta:** Sonido, Constructor (mezcla); Dirección (A o B).
- **Prioridad:** emoción (el único 5 de la curva). **Bloquea:** no. Cumple CLAUDE §6 y NIVEL_EP1 A12: 2 s, junto al dato más fuerte,
  con la música presente justo antes.
- **Observado** (sobre el guion y el mapa de V0b). **Sin ver ni oír.**

### 8. `docs/RUTINA_ELEVENLABS.md` contradice la regla vigente

- **Lugar:** el recuadro «Cambio de regla» y «Lo que no se hace» («Narración principal con TTS ni con un clon de Gerson»; «voz
  diseñada Narrador Historia Puno», «frase por frase»).
- **Qué pasa:** es del 10 de noviembre. CLAUDE §1.1·1, que manda, dice lo contrario: el clon «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`),
  `eleven_v4`, **una toma por escena**. La rutina sí sirve para cómo se conecta la API desde la nube (secreto de red para
  `api.elevenlabs.io`, cabecera `xi-api-key`), que es lo que usa `narracion.py`.
- **Qué propongo:** que quien ordene los documentos ponga en la rutina una línea que remita a §1.1·1. Para este episodio, vale §1.1·1.
- **A quién afecta:** Dirección (documentos). **Prioridad:** adorno. **Bloquea:** no.
- **Medido** (lectura de los dos documentos).

---

## Checklist de `historia/CLAUDE.md` §13 · Sonido (lo que se puede comprobar sobre guion y tira)

- [x] **Al menos un silencio deliberado:** dos, de 2 s, `[SILENCIO 2s]` en s04 y s14 (en el guion).
- [x] **Música de punta a punta y al menos tres cambios de estado:** el mapa de V0b tiene más de cuarenta cambios de estado y catorce de
  pista. Falta montarla (nota 6).
- [x] **J/L por defecto:** sí, con dos cortes duros declarados (la entrada al silencio de s14 y el gato).
- [x] **Ningún audio entra o sale en seco sin intención:** las dos excepciones están declaradas (nota 7).
- [ ] **Narración de ElevenLabs en una toma por escena:** pendiente de generar. Plan en las notas 1–3.
- [ ] **Prueba de escuchar sin mirar:** no se puede hacer sin voz.

**NIVEL_EP1:** A3 (respiros desde el guion y el número de frases igual en los dos archivos), en la nota 2. A10 (música continua de
la biblioteca, anclas de texto), en la nota 6. A11 (ducking de 20 a 24 dB): se aplica en la mezcla, sin cambios desde V0b. A12
(silencio), en la nota 7.

## Resumen para Dirección

| N.º | Qué | Prioridad | ¿Bloquea? |
|---|---|---|---|
| 1 | `narracion.json` y su constructor, de Higgsfield v6 a ElevenLabs y la fusión | verdad | sí, la generación |
| 2 | Apartar la voz vieja (`s01`–`s07` chocan) y rehacer `tiempos.json` (171 frases) | verdad | sí, la generación |
| 3 | Plan de tomas: quince, con cortes en los silencios de s04 y s14; orden s01 → s08 → s04/s14 → resto | ritmo | no |
| 4 | Hegan (y Dreyfus): oír y, si hace falta, grafía de toma «Jégan» | verdad | no (puede regrabar s08 y s14) |
| 5 | s04: `[PAUSA 0,8s]` → `[PAUSA 1s]` antes de la cifra | emoción | no |
| 6 | Música: 8 WAV y 2 zips de stems del Drive; `aprender-a-medir` y el tema, del repo; margen con la familia B | emoción | el montaje de la música, no la voz |
| 7 | Silencios: A/B del cero de s14 sin recurso extra | emoción | no |
| 8 | La rutina de ElevenLabs está desactualizada | adorno | no |
