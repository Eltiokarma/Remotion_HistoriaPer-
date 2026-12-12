# Preparación de la toma · V1b · Ep. 3 fusionado

**Silla:** Constructor. **Fecha:** 2026-12-12. **Rama:** `claude/lucid-turing-14usf1`. Primero se corrió sobre `b8a81369`; después, a pedido del coordinador, **se volvió a correr sobre el texto de voz definitivo** (commit `2201daa9`: s10 «Pero alguien habló.», s02 «El reclamo que movía aquel intermediario no lo cumplió.», s09 «…y ganaron cuando esos vales subieron de precio.», sin las marcas `FE PENDIENTE` en la voz). Todo lo que sigue es de esa segunda corrida. **Máquina:** el
contenedor de la sesión (Linux, Python 3.13, ffmpeg y numpy instalados; **sin `node_modules`**, y no hizo falta: la corrida
en seco es solo Python).

**Skill cargado** con la herramienta Skill: `canal-historia`. Frase textual, §1: «Lo que pide el usuario en la conversación.
Si rompe una regla del canal, se avisa cuál.» (Aquí: el pedido de Gerson de no tocar la versión vigente cambia el paso 1 de
«Antes de pedir las tomas» de `decision.md`, que decía archivar la v7 con sufijo. En lugar de mover la v7, la fusión vive
aparte. Ver «Desvío del plan de decision.md».)

**Qué no hice:** no generé audio, no llamé a ElevenLabs ni a Scribe, no subí nada a R2, no toqué el roadmap ni hice commits.
No moví, renombré ni borré nada de la v7: `voz/s00–s07.mp3`, `narracion.json`, `narracion_tiempos*.json`,
`voz_palabras.json`, `voz-provisional/`, `escenas.json`, `guion-v7.md` y los constructores de la v7 siguen como estaban
(observado con `git status`: el único cambio fuera de `fusion/` está en los dos scripts compartidos, abajo).
`notas_escribano.md` de esta carpeta aparece modificado en el árbol, pero no lo toqué yo: lo cambió otra silla en paralelo.

## Qué creé

Todo lo de la fusión vive en `historia/videos/003-la-deuda-defraudada/fusion/`:

| Archivo | Qué es |
|---|---|
| `narracion_construir_fusion.py` | Constructor nuevo. Lee `guion-fusion-v1.md` y escribe `fusion/narracion.json`. Se niega a escribir si en el texto de voz queda un comentario HTML, una marca de fe (`[VERIFICAR]`, `[INF]`, `FE PENDIENTE`, `NUEVA`), un corchete que no sea etiqueta, un dígito o un resto de tabla |
| `narracion.json` | **Generado, no se edita a mano.** Voz `sku3dGbfu1taqEDqvHsQ` («Joder Jolines», clon de Gerson), `eleven_v4`, `voice_settings` `{stability: 0.65, similarity_boost: 0.8}` y `respiro_minimo: 1.0`, como el Ep. 1 y el Ep. 2. Quince escenas `s01`–`s15` y 173 frases `[texto con etiquetas, pausa después en s]`. Cortes `{"s04": {"9": 2.0}, "s14": {"10": 2.0}}`. También lleva `rutas` (abajo), `titulos` y `respiros_montaje` (195 s; no van a la voz) |
| `voz_provisional_tiempos.json` | Tiempos de referencia para `narracion.py` (dónde respira cada frase). Lo escribe `tiempos_desde_narracion.py --config`. Tiene las mismas 173 frases que `narracion.json` (comprobado en seco) |
| `voz_estimada_fusion.py` | La corrida en seco: tiempos estimados, anclas y comprobaciones (sección siguiente) |
| `narracion_tiempos_estimados.json`, `voz_palabras_estimadas.json` | Tiempos estimados por frase y por palabra, con `"_estimado": true`. El formato es el de los reales, pero con otro nombre, para que no se mezclen con `fusion/narracion_tiempos.json`, que escribirá la toma real |

**Rutas de la toma** (en `narracion.json → rutas`, relativas a `historia/`), separadas de las de la v7:

- tomas crudas: `public/videos/003-la-deuda-defraudada/voz-pruebas/fusion/tomas/` (queda fuera de git por la regla `voz-pruebas/`)
- escenas terminadas: `public/videos/003-la-deuda-defraudada/voz-fusion/sNN.mp3` (los MP3 sí van a git, como `voz/`)
- tiempos reales: `videos/003-la-deuda-defraudada/fusion/narracion_tiempos.json`
- tiempos de referencia: `videos/003-la-deuda-defraudada/fusion/voz_provisional_tiempos.json`

Ninguna de las tomas nuevas puede pisar ni heredar una de la v7. `narracion.py` no regenera una toma que ya existe, pero la
carpeta de tomas de la fusión es nueva y está vacía.

**Formato del texto de voz.** Una frase por oración o por cada marca `[PAUSA n s]` / `[SILENCIO n s]`. Las frases sin marca
llevan 0,35 s si siguen dentro del párrafo y 0,8 s si lo cierran (los valores del Ep. 2 y de la v7). Las etiquetas del
comentario `{… | etiquetas: …}` van delante de la primera frase de cada párrafo, porque el guion fusionado está dirigido así,
con un tono por párrafo. El Ep. 1 y el Ep. 2 ponían etiquetas en cada frase desde una tabla `EMOCION`. Una pausa de 1 s o más
lleva además `[pause]`, como indica «Formato para los scripts y para la voz» de `guion-v7.md`; la frase que cierra un tramo
antes de un corte no lo lleva. El Ep. 1 y el Ep. 2 no usaban `[pause]`. Para volver a ese formato basta `PAUSE_TAG = False` en
el constructor. **Inferido:** con `respiro_minimo: 1.0` esas pausas quedan garantizadas de todos modos, así que `[pause]` es
redundante y no hace daño. Con la API directa está sin probar, igual que `[thoughtful]` (notas_sonido n.º 3).

## Cambios en los scripts compartidos (sin romper su uso actual)

- **`historia/scripts/narracion.py`**: opciones nuevas `--config RUTA`, `--provisional`, `--tomas`, `--voz`, `--tiempos` y
  `--seco`, más `--help`. Las cuatro rutas también se pueden leer del `rutas` del narracion.json; la línea de comandos manda
  sobre ellas. Sin opciones, todo queda como antes: `python3 scripts/narracion.py <video> [sNN …]`, con las rutas de siempre.
  `--seco` no pide nada ni escribe nada. Muestra voz, modelo, ajustes, rutas, los tramos de cada escena con sus caracteres, y
  avisa si una toma ya existe. Termina con error si `narracion.json` y los tiempos de referencia no tienen las mismas escenas y
  el mismo número de frases (NIVEL_EP1 A3, la trampa de las pausas que no se aplican sin aviso).
- **`historia/scripts/tiempos_desde_narracion.py`**: opciones `--config RUTA` y `--salida RUTA`. Con `--config`, escribe en el
  `rutas.provisional` de esa configuración. Sin opciones, hace lo de siempre.

Comprobado (**medido**, salida de los comandos): `--help` imprime la ayuda. `--seco` sobre la fusión pasa. `--seco` sobre
`001-el-hombre`, sin opciones, pasa igual que antes (11 escenas).

**Hallazgo de paso (medido):** `python3 scripts/narracion.py 003-la-deuda-defraudada --seco`, es decir la configuración
**vigente** de la v7, falla la comprobación A3. Su `narracion.json` (v6, Higgsfield) y su `voz-provisional/tiempos.json` no
tienen el mismo número de frases: s04 18 contra 13, s05 12 contra 11, s06 15 contra 12, s07 13 contra 12. No lo toqué. Es
otra razón para no generar nada de la fusión con las rutas por defecto.

## Cómo se genera (el comando exacto)

Desde `historia/`, con la clave de ElevenLabs puesta por el proxy de la sesión (secreto de red para `api.elevenlabs.io`) o con
`ELEVENLABS_API_KEY` en la laptop:

```bash
cd historia
# 0. (ya hecho; repetir solo si cambia el guion fusionado)
python3 videos/003-la-deuda-defraudada/fusion/narracion_construir_fusion.py
python3 scripts/tiempos_desde_narracion.py 003-la-deuda-defraudada --config videos/003-la-deuda-defraudada/fusion/narracion.json
python3 videos/003-la-deuda-defraudada/fusion/voz_estimada_fusion.py
python3 scripts/narracion.py 003-la-deuda-defraudada --config videos/003-la-deuda-defraudada/fusion/narracion.json --seco

# 1. La toma, en el orden de decision.md: s01, s08 (Hegan), s04 y s14 (silencios); oír cada una antes de seguir
python3 scripts/narracion.py 003-la-deuda-defraudada s01 --config videos/003-la-deuda-defraudada/fusion/narracion.json
python3 scripts/narracion.py 003-la-deuda-defraudada s08 --config videos/003-la-deuda-defraudada/fusion/narracion.json
python3 scripts/narracion.py 003-la-deuda-defraudada s04 s14 --config videos/003-la-deuda-defraudada/fusion/narracion.json
# 2. Las once restantes
python3 scripts/narracion.py 003-la-deuda-defraudada s02 s03 s05 s06 s07 s09 s10 s11 s12 s13 s15 --config videos/003-la-deuda-defraudada/fusion/narracion.json
```

(Sin lista de escenas, el mismo comando genera las quince seguidas.) Antes del paso 1 falta la **prueba de una frase** con
«Joseph Hegan» y «Dreyfus» (punto 4 de `decision.md`). Si suenan mal, la grafía de toma va en `narracion.json` a través del
constructor: un reemplazo en `narracion_construir_fusion.py`, nunca en el guion. **Pendiente aparte:** `beats_a_la_voz.py`,
`marcas_voz.py` y los constructores del animatic todavía leen las rutas de la v7. Habrá que apuntarlos a `fusion/` cuando se
monte la fusión. No es parte de esta tarea.

## Resultado de la corrida en seco (medido, `voz_estimada_fusion.py`, salida 0)

| Esc. | Frases | Palabras | s estimados (12,5 car./s + pausas) | s × 0,478 |
|---|---|---|---|---|
| s01 | 11 | 147 | 73,6 | 70 |
| s02 | 22 | 324 | 165,7 | 155 |
| s03 | 11 | 157 | 81,8 | 75 |
| s04 | 17 | 213 | 117,8 | 102 |
| s05 | 11 | 153 | 79,2 | 73 |
| s06 | 11 | 164 | 91,4 | 78 |
| s07 | 8 | 136 | 67,8 | 65 |
| s08 | 8 | 95 | 49,8 | 45 |
| s09 | 10 | 162 | 86,1 | 77 |
| s10 | 10 | 129 | 71,5 | 62 |
| s11 | 8 | 101 | 55,5 | 48 |
| s12 | 9 | 160 | 84,4 | 76 |
| s13 | 6 | 93 | 49,9 | 44 |
| s14 | 17 | 216 | 114,0 | 103 |
| s15 | 14 | 207 | 112,7 | 99 |
| **Total** | **173** | **2457** | **1301 (21,7 min)** | **1174 (19,6 min)** |

- **15 escenas** `s01`–`s15`. **2457 palabras.** La cabecera del guion y su tabla «Palabras por escena» siguen diciendo
  2459: esa cuenta es anterior al texto definitivo, en el que s02 sube a 324 (+1), s09 baja a 162 (−1) y s10 a 129 (−2).
  Contra la versión anterior, el constructor daba exactamente 2459 y coincidía escena por escena. Texto debería actualizar la
  cabecera y la tabla. **173 frases.** Sonido contó 171 sobre la versión anterior; las dos de más están en s02 (22) y
  s09 (10), por la nota 6.
- **Texto limpio:** en las 173 frases no queda ningún comentario HTML, marca de fe, corchete ajeno, dígito ni resto de tabla.
  Las únicas etiquetas son `[calm]`, `[serious]`, `[slowly]`, `[thoughtful]` y `[pause]`. Las marcas `FE PENDIENTE` ya no están en el texto de voz: quedan 2 menciones, fuera de la voz.
- **Silencios como corte:** s04 después de la frase 9 («…cuarenta y ocho mil quinientos pesos en vales.») y s14 después de la
  frase 10 («…en los hechos, los absolvía.»), con 2,0 s de aire cada uno. No hay otros cortes. Coinciden con notas_sonido n.º 3.
  En seco, s04 sale en dos pedidos de 906 y 583 caracteres, y s14 en dos de 1104 y 275. El pedido más largo es s02, con 2037
  caracteres (el Ep. 2 mandó hasta 3483).
- La `[PAUSA 1s]` de s04 antes de la cifra (notas_sonido n.º 5) ya está en el guion: llega como frase con pausa de 1,0 y `[pause]`.
- **Duración:** el reloj de pulsera da entre 18,5 min (`tiempos_desde_narracion`, 2,6 palabras/s) y 21,7 min (12,5 car./s)
  de voz sola. A 0,478 s por palabra, con respiros, da 19,6 min. **Es estimado, no medido:** la cifra buena la da la toma.
- **La pregunta de s01:** según el estimado, «¿Cómo se infló la deuda…» empieza entre 14,1 s y 15,7 s. Queda en el filo de los
  15 s. En la v6, con casi el mismo texto, la toma real la puso en 12,4 s (notas_sonido). Por eso s01 va primera: si pasa de
  15 s, se usa la forma corta de la biblia y se regenera solo s01.

## Anclas «Al oír» (medido)

Las 15 tablas «Piezas y anclas» tienen **108 filas**. 102 llevan anclas entre «», **111 en total**. Las otras 6 son de imagen
sin voz y no cuentan: los respiros de s02, s03, s05 y s10, la fila de después del silencio en s14 y la tarjeta de s15. Cada
ancla se buscó como secuencia de palabras en el texto de voz de su escena, sin distinguir mayúsculas ni tildes y sin
puntuación; un «…» dentro del ancla exige que sus trozos aparezcan en orden. Para comprobar que el buscador no aprueba todo,
se probó con un ancla falsa («Joseph Pérez» en s08) y no la encontró.

**Anclas que fallan: ninguna (0 de 111).**

Lo que esta comprobación **no** cubre: que cada pieza entre *después* de su palabra (la entrada con ±0,5 s). Eso lo hace
`animatic_construir.py` cuando haya un `animatic_escenas_fusion.py`, que todavía no existe. Las notas de Constructor hablaban de
115 anclas; ese número era de una versión anterior de las tablas, o se contó de otra manera. Hoy son 111 (observado).

## Desvío del plan de `decision.md`

El paso 1 pedía archivar la voz de la v7 con sufijo (`-v7`). Gerson pidió no tocar las versiones vigentes, así que no se archivó
nada. La separación se logra con rutas propias, que cumplen el mismo fin («ninguna toma nueva puede pisar o heredar una
vieja»). El paso 2 quedó hecho en `fusion/narracion.json`, en vez de reescribir el `narracion.json` de la carpeta del
episodio. El paso 3 está hecho (esta corrida en seco). Los pasos 4 (prueba de una frase con Hegan y Dreyfus) y 5 (el orden de
las tomas) quedan para quien genere, con los comandos de arriba.
