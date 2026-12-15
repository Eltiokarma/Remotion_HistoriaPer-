# V0 · Constructor · Ep. 1 en dos partes (1560–1749 y 1750–1821)

Skill `canal-historia`: no estaba en la lista de la herramienta Skill; **cargado con Read** (`historia/.claude/skills/canal-historia/SKILL.md`).
Frase textual, §6 «Cómo informar»: «Etiquetar: **medido** (instrumento con registro), **observado** (lo vio el agente), **inferido** (deducido) y **desconocido** (no medido). No estimar lo desconocido.»
`remotion-best-practices` no hizo falta: no se tocó código.

Fecha: 2026-12-15. Máquina: la sesión en la nube de esta tanda (no la laptop de render). Sin render, sin voz, sin imágenes, sin R2, sin commits; no se editó `historia/src/` ni `historia/scripts/`.
No se corrió `animatic_construir.py`: escribe `escenas.json` (que está en git) y pide imágenes aplanadas de R2; hacerlo ahora ensuciaría el árbol sin informar nada, porque el texto de la voz ya no coincide con el animatic (ver §1.1).

## 0. Lo que más pesa (leer primero)

1. **Peldaño real contra el texto nuevo: L0.** El animatic de la v6 llegó a L6 (muestra v8 completa), pero con la voz de `guion-v6.md`. Todo el guion v7.2 reescribió la voz de las 11 escenas. El constructor ancla cada pieza a una **frase exacta** de `narracion_tiempos.json` (`Episodio.ancla` → `X.tiempo_de_ancla`): con voz nueva, toda `S.A("…")` cuyo texto cambió falla y el constructor no escribe `escenas.json`. Hasta que haya voz (o voz provisional) del texto nuevo, ninguna escena montada sirve como animatic; sirven sus **piezas** (ventanas, retratos, mascotas, sellos, sonido y música ya dimensionados) y el **diseño** de cada escena.
2. **Los ids `sNN` no pueden quedar como están.** `Esc.k = int(s[1:])` ordena la memoria del riel (lo clavado, lo encendido, lo ya dicho: `k < self.k`, `km <= self.k`, etc.). En el orden cronológico los ids viejos no son crecientes (en la segunda parte: s04b, s00, s05b, s06, s08a, s07, s08b, s09, s10). Hay que renumerar por orden de aparición (propuesta en §2.3).
3. **La cronología deja el riel más simple de un lado y roto del otro.** Ya no hay viajes hacia atrás (cuatro de los cinco viajes largos de `linea.json` → `recorrido` eran retrocesos). Pero `h-abolida-1812` y la barra `h-venta-1633 · 1633–1812` caen fuera del riel de la primera parte (1560–1749): hace falta decidir si el cargo se abolió en 1812 se dice en la escena 4 sin pieza en el riel, o se recorta la frase (pregunta para Dirección; no la resuelvo aquí).
4. **Los dos silencios y la pregunta.** El único silencio deliberado del episodio (2,35 s tras «y perdió», s06) cae en la segunda parte; la primera parte necesita el suyo (`CLAUDE.md` §6: al menos uno por video). La pregunta central y su pago (`s00` fr. 3 y `s08` fr. 14–16) quedan en partes distintas si el gancho nuevo la abre en la primera: es un bucle entre dos videos que Dirección tiene que firmar.
5. **Typecheck:** no se pudo dar por válido en esta máquina (faltan `node_modules`). Ver §3.

## 1. Escenas montadas → cada parte, en orden cronológico

### 1.1 Qué es «peldaño» aquí

El repo no lo fija en un solo documento; uso la escalera del Constructor de la mesa (`videos/largos/mesa/r1_constructor.md` §4), la misma que la plantilla de la biblia llama «L?»:
L0 palabras (guion, escaleta) · L1 datos sin imagen (`linea.json` con anclas, el constructor falla si algo entra antes de nombrarse) · L2 disposición (avisos de composición) · L3 cuadros grises/baja resolución · L4 cuadros a tamaño real + rejilla · L5 tramo vivo (render, con pedido) · L6 muestra o entrega.

Estado de las 11 escenas montadas (`escenas.json`, ids `s00`–`s10`, 1171 s ≈ 19:31 con las colas):

- **Con la voz v6** (`public/videos/005-…/voz/s00–s10.mp3`, 11 MP3 en git; `narracion_tiempos.json` y `voz_palabras.json`): L6 para todas. Fuente: `RETOMAR_EP1.md` §1 (muestra v8 de 21:35, 720p, 64 MB, entregada a Gerson el 2026-12-05; el archivo no está en git y **no lo vi**). Con música v3 (`musica_v3.json`, de la biblioteca común, estados por escena) y sonido v2 (`sonido_v2.json`; avisos de sonido desactualizado: ninguno al 12-05). Después hubo ajustes de la ESC 0 el 2026-12-07 (movimiento dibujado por Gerson; último commit de `animatic_escenas.py`). **Observado en archivos, no medido hoy.**
- **Con el texto v7.2:** L0. Hay guion con actas del Escribano (`acta_escribano_v7_1.md`, `v7_2.md`), pero ni voz, ni `narracion_tiempos`, ni anclas. Las escenas v7 nuevas (1A, 1B, 3A) y las nuevas del reparto (N1, N2, N3) **no existen** en `escenas.json`, `linea.json` ni `lugares_a3.json`. `guion-v7.md` propone hitos nuevos (`h-guevara-1710`, `h-morcillo-1720`, `h-castelfuerte-…`) que no están en `linea.json` (54 hitos hoy).
- Recursos v7 (expresiones, siluetas, figuras, Túpac Amaru II heroico; `recursos_v7.md`, `medidas_v7.json`): **generados y recortados, sin integrar** en el animatic. Sirven a 16, 17 y 18 (Amat, Túpac Amaru).

### 1.2 Tabla: las 20 escenas de `escenas_y_particion_2026-12-15.md` §6

Columna «montado» = qué de `escenas.json`/`animatic_escenas.py` se aprovecha. «Peldaño» = con el texto nuevo (la v6 era L6, ver arriba). «fr.» = índice de frase de `narracion_tiempos.json` en la escena de origen.

#### Primera parte · 1560–1749 · carpeta nueva `007-ep1-primera-parte/` · ~23 min

| # | Escena (años) | Montado que sirve (id de origen) | Peldaño | Qué falta |
|---|---|---|---|---|
| 1 | La mina del rey (1563–1700) | **s05**, fr. 0–15: monopolio, azogue, beneficio, piña, quinto (ventanas de la mina y la fundición, el sello, el ciclo de la piña). Los carteles de ese tramo y su música/sonido | L0 | El 70–75 % de Potosí, Oruro y Chucuito (texto nuevo, Puno/Chucuito); recortar el arranque «Pero no solo se exprimía a los indios…» (hacía de puente desde s04). Hitos `h-monopolio-1758` y `h-pina-fraude-1758` son de 1758: el primero se pasa a 1563; el segundo es de la 14 |
| 2 | Lo de abajo (1560–1622) | **s04**, fr. 0–9: corregidor 1560, tributo, doble cuenta, mita, derrumbes 1622, Guamán Poma (hitos `h-corregidor-1560`, `h-guaman-poma-1615`, `h-aponte-1622`; ventanas y retratos de s04) | L0 | El reparto sale a la 13 (aquí solo se presenta); cierre propio |
| 3 | Cómo se mandaba el Perú (1584–1648) | nada de v6. De v7: la 1A es solo guion | L0 | Todo: voz, hitos (Villar, Mancera, Julca Guamán), piezas, imágenes. Reusar los medallones de silueta (`medallon-silueta-virrey/juez/rey/cacique.png`) |
| 4 | Cargos en venta (1633–) | **s02**, fr. 0–11 casi entera (ficha del tesoro, oidor 1687, Cañete 1690, «premio»; `h-venta-1633`, `h-oidor-1687`, `h-canete-1690`) | L0 | La carta de 1660 pasa a la 5 (la 1B ya la presenta); `h-abolida-1812` y el cuadro de 1812 no caben en el riel hasta 1749 (§0.3) |
| 5 | Quién vigilaba al virrey (1660–1666) | s04 fr. 10–12 (residencia, soborno al juez, ciclo de tres pasos); hito `h-carta-1660` (s02). El resto, 1B nueva | L0 | Laicacota, la visita de Cornejo, la carta anónima completa: nada montado |
| 6 | La guerra que abrió el Pacífico (1701–1714) | nada (N1 no existe) | L0 | Todo. Portobelo cerrado 1707–1720; la barra del riel 1701–1714 |
| 7 | El virrey que llegó endeudado (1707–1710) | **s03**, fr. 0–16 (Castelldosrius: recompensa 1702, séquito, socios, Pisco, Espinosa, fiscal y «burdel», separado). Es la escena más cargada del montaje: 2 pistas de música, 26 efectos, 7 ambientes. Gato (negocio redondo) y acta de Castelldosrius (respiro largo de 14 s) | L0 | Con N1 delante, hay que reescribir su apertura («Un ejemplo de antes de Ulloa» ya no vale) y su cierre («lo grueso se sacaba más abajo» no puede ir aquí: abajo ya pasó en la 2). Su residencia de 1717 viene de **s08** (`h-residencia-1717`) |
| 8 | La red sigue (1710–1716) | de **s08**: `h-oficial-1711` («un oficial denuncia y pierde su puesto») y su pieza. El resto, 3A nueva | L0 | Ladrón de Guevara, Munive, 80 000 pesos: hitos nuevos |
| 9 | Después de Utrecht (1713–1740) | nada (N2) | L0 | Todo |
| 10 | Cerrar Huancavelica (1717–1718) | nada (N3). Las ventanas de la mina de **s05** y la villa de **s00** (`villa-huancavelica.jpg`) como fondo | L0 | Texto, hito y pieza de Santo Buono |
| 11 | Castelfuerte (1724–1736) | nada (3A-b). Barra `1724–1736` propuesta en el guion | L0 | Todo |
| 12 | El informe secreto (1729–1749) | **s01**, fr. 1–14 (misión 1735, viaje, barcos separados, captura de Ulloa, Royal Society, el informe de 1749, «corruptela» 1729). Ventana del «Discurso», gato y cuervo; hitos `h-corruptela-1729`, `h-mision-1735`, `h-viaje-1736`, `h-papeles-1744`, `h-discurso-1749` | L0 | Fr. 0 («No era la primera vez que Ulloa denunciaba…», mira adelante) y fr. 15 («Antes de volver a Huancavelica…») hay que rehacerlas: son los extremos de la costura. Superunda y el terremoto 1746 (3A-c): nuevo |

Cierre de la primera parte con la cifra: de **s09** salen fr. 0–2 (el método, «Quiroz no buscó condenas: sacó la cuenta… calculado por lo bajo») y la ventana de las dos medidas; pero la cifra de s09 es de la década de 1750 y la primera parte necesita el pico 1710–1719 (cuadros 1.1 y 1.2, **no existen en el animatic**).

#### Segunda parte · 1750–1821 · `005-la-plata-y-el-mercurio/` (ya tiene el animatic v6) · ~20 min

| # | Escena (años) | Montado que sirve | Peldaño | Qué falta |
|---|---|---|---|---|
| 13 | El reparto se vuelve ley (1750s) | **s04**, fr. 4 (reparto, mulas) y su collage del reparto («El collage del reparto», `guion-v6.md`) | L0 | Mulas a 36 pesos; una por tributario al norte del Titicaca: texto e imagen nuevos |
| 14 | Ulloa llega a la mina (1758) | **s00**, fr. 1–2 y 4–9, 13–17 (Ulloa, Vega, 30 000 pesos contra 200, el expediente; medallón de Ulloa, `V_HUANCA`, `h-vega-1755`, `h-nombrado-1757`, `h-ulloa-llega-1758`) + **s05**, fr. 16–22 (mercurio desviado, piña sin quintar, contrabando, comerciantes de Lima, deudas sin cobrar, roca de la mina; ventanas `COMERCIANTES`, `CASILLAS`) | L0 | La apertura de s00 (mapa del virreinato, velo negro con la pregunta a 96 px) es de **gancho**: ver §0.4 sobre dónde vive la pregunta. Y el recordatorio de 1–2 frases para quien no vio la primera parte |
| 15 | Ulloa contra la red (1758–1764) | **s06** entera (136 s, 25 frases): veedores presos, Holgado, Amat, soborno de diez mil, silencio de «y perdió», carta de Panamá, Alasta. Es la escena de mayor intensidad (5) y la que más pulida quedó (A7, v6.1) | L0 | Nada de imagen; solo texto. Lleva el único silencio del episodio (`sil_desde`/`sil_hasta`) |
| 16 | Amat (1761–1776) | **s08**, fr. 4–8 (Amat envuelto en corruptelas, fiadores 100 000, demanda de 750 000, residencia larga) y el acta de Amat (respiro de 19,5 s); retrato `AMAT` con sus expresiones v7 | L0 | La Perricholi (texto e imagen nuevos); mascota 8 del sello |
| 17 | La rebelión y la reforma (1765–1784) | **s07** entera (Areche, Túpac Amaru II, 1781, intendencias, `h-amat-deja-1776`, `h-areche-1777`, `h-rebelion-1780`, `h-ejecucion-1781`, `h-intendencias-1784`, `h-recaudacion-1785`, `h-escobedo-1787`) | L0 | Gálvez, plumazo de 1776, fin del monopolio de 1778, Guirior vs. Areche, Croix: texto nuevo. Túpac Amaru II heroico (`recursos_v7.md`): sin integrar |
| 18 | Residencias que no castigaban (1776–1786) | **s08**, fr. 0–3, 9–13, 14–16 (residencias «de prominente ineficacia», castigos a los medianos, derrumbe de 1786, el viejo minero 1791; `h-derrumbe-1786`, `h-minero-1791`, `h-empleados-presos`, `h-guirior-1780`, `h-residencia-amat-1777`) | L0 | Guirior con juez amigo; final de Huancavelica (Avilés, 550 000 pesos, cierre en 1812). Fr. 14–16 («¿hasta dónde había llegado?») pagan la pregunta central |
| 19 | La cuenta (1680–1820) | **s09**, fr. 3–16 (década de 1750, dos millones, tres millones y medio, 48 millones, «seis de cada diez» y «cuatro de cada cien»; `h-cuadro-1750-1819`; la ventana de las dos medidas quietas) | L0 | El método (fr. 0–2) sube a la primera parte (§1.2); aquí va un recordatorio. Ciclos por gobierno (cuadro 1.1): nuevo |
| 20 | Lo que hereda la república (1804–1821) | **s10** entera (Pezuela, deudas, préstamos 1777, informe en Londres 1826, «Próximo: Saqueo patriota»; `h-pezuela-1821`, `h-credito-1777/1815`, `h-prestamo-1822`, `h-noticias-1826`, `h-pina-britanicos`) | L0 | Avilés, Abascal, La Serna; el cierre de la sección en el guion v7 cambió |

**Resumen de lo reutilizable:** de las 11 escenas montadas, a la primera parte van s01, s02, s03 y partes de s04, s05, s08 y s09 (el método de la cuenta); a la segunda van s06, s07, s10 enteras y partes de s00, s04, s05, s08 y s09. Escenas sin nada montado: 3, 5 (casi), 6, 8 (casi), 9, 10 y 11 de la primera parte (1A, 1B, N1, N2, N3 y 3A del guion v7 son solo texto) y el recordatorio de apertura de la segunda.

## 2. Qué hace falta en el motor para dos composiciones

Estado hoy (observado): `src/registro.ts` importa 5 `escenas.json` (000, 001, 002, 003, 005; 004 y 006 existen como carpeta y no están registrados). `src/Root.tsx` registra, por cada video del arreglo, una composición `v<id>` y una por escena `v<id>-<escena>`. `scripts/nuevo-video.ts` **no sirve para 007**: aborta con «ya existe videos/007-…/» porque la carpeta ya tiene `flujo/`.

### 2.1 Archivos y pasos (solo descripción)

1. **Carpeta del video:** `videos/007-ep1-primera-parte/` ya existe con `flujo/` (biblia y tablero). Faltan los archivos que lee el constructor (todos con `AQUI = carpeta del video`; `riel_lib.AQUI`):
   - `linea.json` (nuevo; 1560–1749).
   - `animatic_construir.py`, `animatic_escenas.py` y `riel_lib.py` (puente de 6 líneas: `AQUI = Path(__file__).resolve().parent`; `HIST = AQUI.parent.parent`).
   - `narracion_tiempos.json`, `voz_palabras.json` y `narracion.json` (los generan `scripts/narracion.py` y `scripts/marcas_voz.py`; cuestan voz: no ahora).
   - `lugares_a3.json` **o** cortar su uso: `EP.fijas/lugar/rotulos` leen `A3["escenas"][sNN]` por id y mapean frases con `difflib`; el archivo de 005 está en ids viejos. Para 007 se copia y se reindexa, o se pasa `a3=None` (el constructor lo admite: `Episodio.__init__(..., a3=None)`) y se pierden los lugares reusados.
   - `musica_*.json`, `sonido_*.json` y sus constructores (`musica_construir.py`, `sonido_construir.py`), también por id de escena.
   - `escenas.json` **lo escribe el constructor**; nunca a mano. El video de 007 lleva `id: "007-ep1-primera-parte"` (el regex es `^\d{3}-[a-z0-9-]+$`; el slug es provisional y cambiarlo después implica renombrar carpeta, `public/videos/…`, `registro.ts`, el id de composición y el manifiesto de R2).
2. **Público:** `public/videos/007-ep1-primera-parte/{musica,voz,voz-provisional}/` (las carpetas de `imagenes/` son de R2 y no se necesitan: el animatic nombra las de 005 y las compartidas por ruta, por ejemplo `P5 = "videos/005-…/imagenes/higgsfield/"`, y `estilo/recursos.ts::delVideo` resuelve por `videoId`). Si 007 reusa voz de 005, se **copian** los MP3 (la composición lee `videos/<id>/voz/<escena>.mp3` con `resolverEscenas`).
3. **Registro:** en `src/registro.ts`, un `import v007_ep1_primera_parte from '../videos/007-ep1-primera-parte/escenas.json'` bajo la marca «↑ nuevos videos aquí» y una entrada en `VIDEOS` bajo «↑ y aquí». Con eso `Root.tsx` crea solo `v007-ep1-primera-parte` y sus escenas; **no hay que tocar `Root.tsx` ni `VideoLargo`**. No registrar antes de que exista `escenas.json` (el import falla y rompe el Studio y la CI).
4. **R2 y render:** `recursos.mjs bajar --video 007-ep1-primera-parte` **falla** hasta que exista `007/escenas.json` (`delVideo` lo lee). Mientras tanto, `bajar --video 005-la-plata-y-el-mercurio` trae las mismas imágenes (el manifiesto: 833 entradas de videos y 1385 de `compartido/imagenes`; las de 005 son 217). Subir lo nuevo con `recursos:subir` y el `manifiesto.json` en el mismo commit.

### 2.2 Cambios por escena y por archivo del motor (sin editar hoy)

- **`linea.json` por parte.** Hoy es uno solo (`desde 1560`, `hasta 1826`, `px_por_ano 60`, tramos `t1`–`t6`). Cortarlo en dos:
  - Primera parte, 1560–1749: `t1` (1560–1700, 40 px/año), `t2` (1700–1720, 110) ampliado a ~1728 por Castelfuerte (1724–1736) y los años 1720–1729 hoy en «resto», `t3` (1729–1750, 110). Hitos: los de ESC 1, 2, 3 y 4 de arriba más los nuevos de 1A, 1B, N1–N3 y 3A (sin `escena`, con `ancla_voz`).
  - Segunda parte, 1750–1821 (o 1826 si se mantiene el hito de Londres): `t4` (1755–1765, 480 px/año), `t5` (1776–1792, 150), `t6` (1810–1826, 150). `h-cuadro-1750-1819` y `h-discurso-1749` quedan en lados distintos del corte.
  - `ESCALAS` y `RIEL` (rótulos cortos) de `animatic_construir.py` se parten igual; `riel_motor.Episodio.__init__` hace `t["px_por_ano"] = escalas[t["id"]]`, así que cada tramo **debe** tener su escala o se cae con `KeyError`.
  - `recorrido` (los viajes) se reescribe: en cronológico todos van «adelante»; el único retroceso que sobrevive es el recordatorio de la segunda parte.
- **Ids de escena.** Propuesta: **ids por número de escena cronológica**, no por origen: primera parte `s01`–`s12`, segunda `s13`–`s20`. Así `k` crece por parte y los dos videos no colisionan en archivos de voz, música y sonido. Hay que remapear a mano todo lo que va por id: `RESP`, `COLA`, `narracion_construir.py`, `musica_v3.json`, `sonido_v2.json`, `medidas_*`, `lugares_a3.json`, `voz_palabras.json`, los tableros de `flujo/`. Alternativa más barata y menos riesgosa para el motor: mantener el id de origen y añadir un campo `orden` a `Esc` (cambia el motor, no es de esta silla): `k = int(s[1:])` se usa en unas treinta líneas de `riel_motor.py`.
- **`animatic_escenas.py` (146 KB, 1242 líneas) no se parte.** Las escenas se crean con `S = Esc("sNN", …)` y se acumulan en `ESC`; `exec()` lo ejecuta dentro de `animatic_construir.py`. Un archivo por parte, con las escenas reusadas copiadas y sus **anclas reescritas** (textos exactos de la voz nueva). Para no divergir dos copias de lo mismo, conviene extraer lo común (`vivo(...)`, `abajo_v(...)`, los dicts de retratos) a un módulo, pero eso es motor y lo decide Dirección.
- **Fallos esperables al correrlo (inferido, sin correrlo):**
  - Anclas con texto que ya no existe: `SystemExit` en `Episodio.ancla` (el código dice «sin ancla de voz»).
  - `S.olvida([1812, 1707, 1702], 0.0)` en s04 y los `olvida` similares: años que dejan de existir en un riel que acaba en 1749.
  - Estado que el motor arrastra entre escenas (`EP.cam`, `lit`, `atenuadas`, `dichas`, `cursor`, `sello_ancho`): la primera escena de cada parte empieza con el tablero vacío; la segunda parte ya no hereda lo clavado en s00–s05. Comprobé que las piezas con nombre (`AMAT`, `ALASTA`, `ULLOA2`, `LEG1`, `COMERCIANTES`, `CASILLAS`) nacen y se usan dentro de su propia escena, así que el corte no las deja huérfanas; el riesgo está en la cámara y el riel (la primera escena de la segunda parte no tiene «posición anterior»).
  - `EP.bajo_riel = True` y `escribe_aplanar`: la lista de ventanas a aplanar (`node scripts/aplanar.mjs <id>`) se arma por episodio; cada parte necesita correr `animatic_construir.py --aplanar` y luego `aplanar.mjs` con su id.
  - `riel_piezas.py` lee `medidas_ciclos_v6.json` con la ruta **fija** de 005 (línea 239): sirve a ambos, pero un tercer episodio la heredará.
- **Comprobaciones por video** (ya parametrizadas por id): `npm run validar -- <id>`, `npm run escaleta -- <id>`, `scripts/composicion_comprueba.py videos/<id>/escenas.json`, `scripts/cuadros_episodio.mjs <id> …`, `scripts/riel_bajo_mide.py <id>`, `scripts/mezcla_audio.py <id>`. Salida del constructor: `out/ep1-a6/constructor.json` está **fijo** en `animatic_construir.py` (sobreescribiría el de la otra parte): cambiar a `out/<id>/…` en cada copia.
- **Lo que no hay que reconstruir de golpe:** `FLUJO_LARGOS.md` §10 ya anota que el constructor no tiene `--solo <escenas>` ni tiempo medido. Con dos videos y 20 escenas, esa pieza se vuelve el cuello de botella de V2/V3. **Tiempo de una corrida completa del constructor: desconocido** (no se corrió).

### 2.3 Orden de trabajo propuesto para el Constructor (V1–V2)

1. V1 (tira): sin voz, un cuadro en grises por párrafo; el constructor no corre; vale `tablero.json` de cada parte.
2. Voz provisional (`voz_provisional.py`, TTS barato) del guion nuevo → `narracion_tiempos.json` provisional → recién ahí **L1** (anclas) en una escena piloto de cada parte (propuesta: la 14 de la segunda, por ser la que más reutiliza; y la 7 de la primera).
3. Tras el sí de Gerson sobre la intención: renumerar, copiar y registrar.

## 3. `npm run typecheck`

- **Comando:** `cd historia && npm run typecheck` (`tsc --noEmit && tsc --noEmit -p scripts`).
- **Tiempo medido:** 7,0 s reales (`time` del shell; 9,4 s de usuario, 0,7 s de sistema).
- **Resultado:** **falla**, 5 841 errores, el 100 % por falta de dependencias: `historia/node_modules` no existe en esta máquina. Los errores son `TS2307 Cannot find module` (238, por `remotion` 85 veces, `react` 54, `zod` 45, `@remotion/paths` 9, `topojson-specification` 5…) y los derivados `TS7026`, `TS7031`, `TS7006`, `TS2503` (JSX sin tipos, parámetros implícitos). **Ninguno señala un error del código del repositorio.** Por tanto el typecheck de la rama está **sin medir**, no «verde» ni «rojo».
- **Árbol:** `git status` sin cambios después de correrlo.
- **No hice `npm ci`:** instalaría cientos de MB en `node_modules` para una verificación que esta tanda no necesita (nada de código nuevo). Si Dirección lo quiere, es un paso de la tanda siguiente.
- **No hice `recursos:bajar`.**

## 4. Tomas de voz de la v6 que podrían sobrevivir en la segunda parte (por escena)

**Método (medido sobre archivos, 2026-12-15):** comparé cada frase de `narracion_tiempos.json` (voz v6, una toma por escena) con el texto de voz de la **misma ESC** en `guion-v7.md` (v7.2), sin etiquetas ni pausas, sin tildes ni signos. «Idéntica» = misma oración palabra por palabra. Solo identifico; **no recorto nada**. Dos precauciones:

- La regla del canal es una toma por escena (`CLAUDE.md` §1.1·1): un tramo reciclado solo vale si el empalme se mide como se hizo con s06 (tramo 0 recortado de la v5, `tomas_v6.md`).
- El guion cronológico todavía no está escrito: puede cambiar estas frases otra vez, y las costuras (aperturas y cierres) seguro. Esto es una lista de **candidatos**, no un plan.

Duración v6 de cada toma y cuánto de ella queda idéntico a la v7.2:

| Escena de origen | Va a la parte | Frases idénticas (de total) | Tramos seguidos de 3 o más frases (segundos de la toma v6) | Observación |
|---|---|---|---|---|
| s00 · 94,5 s | 2 (la 14) | 8/18 · 35 s | ninguno | Idénticas: fr. 0, 2, 3, 5, 7, 8, 16, 17. Casi nada seguido: no alcanza para recortar |
| s01 · 84,8 s | **1** (la 12) | 11/16 · 49 s | fr. 0–2 (0,3–13,4) · fr. 10–14 (49,7–76,8: la cita del informe, «texto fundador», «corruptela» 1729) | Va a la primera parte; **no es de la segunda** |
| s02 · 67,4 s | 1 (la 4) | 5/12 · 23 s | ninguno | |
| s03 · 113,9 s | 1 (la 7) | 9/19 · 48 s | fr. 6–8 (33,0–52,3) · fr. 13–18 (80,2–113,5: Espinosa, Madrid, «burdel», separado, cierre) | |
| s04 · 79,0 s | fr. 0–9 a la 1ª (la 2); fr. 4 a la 2ª (la 13) | 10/13 · 54 s | fr. 0–5 (0,3–34,4) · fr. 7–9 (39,5–58,0) | De la segunda parte solo la fr. 4 (reparto, mulas, 22,7–29,3 s) y es de un tramo que cambia con «36 pesos» |
| s05 · 121,3 s | fr. 0–15 a la 1ª; **fr. 16–23 a la 2ª (la 14)** | 20/24 · 92 s | fr. 0–2 (0,3–15,5) · **fr. 12–23 (53,2–121,0)** | **El tramo más largo que podría sobrevivir (68 s):** quinto, quintar, el fraude, la piña sin quintar, el contrabando, los comerciantes de Lima, las deudas de los mineros, la roca, «Entonces, el virrey cobraba su premio…» (cambia el cierre en la 14) |
| s06 · 136,1 s | 2 (la 15) | 16/25 · 69 s | fr. 1–6 (12,1–47,9) · fr. 11–15 (72,0–97,7: la cita de Quiroz, «y perdió», Madrid, Panamá, «no era una denuncia») · fr. 17–19 (103,0–113,6) | El silencio de «y perdió» (fr. 12) está en el tramo 11–15. Las fr. 0, 7, 8, 10 cambiaron (veedores, «Eso es lo que Ulloa escribió», el precio de diez mil pesos, 1764). **Ojo:** el tono del arranque se midió contra la v5 (tomas_v6.md); un recorte nuevo cambia ese empalme |
| s07 · 92,8 s | 2 (la 17) | 8/17 · 38 s | fr. 6–9 (28,5–50,4: Condorcanqui, vía legal, lo que pedía, reformador) · fr. 12–14 (59,6–75,1: abolición 1784, intendencias, la recaudación) | La v7.2 amplió la escena (Gálvez, 1776, 1778): las demás frases se reescriben |
| s08 · 96,9 s | 2 (las 16 y 18) | 14/17 · 72 s | fr. 0–5 (0,3–31,8: «prominente ineficacia», absueltos, Amat «múltiples corruptelas») · fr. 7–9 (38,1–56,1: 750 000, residencia larga, «el historiador no es juez») · fr. 11–13 (62,6–79,4: intendente, derrumbe 1786, viejo minero) · fr. 15–16 | **La más reusable de la segunda parte**; Amat (fr. 4–8) a la 16, el resto a la 18. La v7.2 añade la Perricholi y el final de Huancavelica |
| s09 · 102,0 s | 1 (fr. 0–2, método) y 2 (la 19) | 8/17 · 45 s | ninguno | Fr. 3, 5, 7, 8, 11, 13, 14, 16 idénticas, pero separadas. La v7.2 sumó los ciclos y la cuenta por gobierno |
| s10 · 118,2 s | 2 (la 20) | 9/16 · 48 s | fr. 12–15 (95,7–117,9: «Entonces, la colonia se fue…», plata piña en barcos británicos, «Falta saber quién pagó la guerra», «Próximo episodio: Saqueo patriota») | El cierre cambia con la costura al Ep. 2 |

**Para la segunda parte, en orden de utilidad:** (1) s08 · tramos de 32, 18 y 17 s; (2) s05 · 68 s, **pero** solo si la 14 conserva el fraude de la piña tal cual; (3) s06 · 36 y 26 s; (4) s07 · 22 y 15 s; (5) s10 · 22 s. De s01 y s03, que son de la primera parte, quedan 76 s y 52 s en la misma situación.

**Lo que sí está en git:** los 11 MP3 de `public/videos/005-…/voz/`. Los WAV originales y `voz-pruebas/` (candidatas, tomas v5) no: viven fuera de git y de esta máquina; no se pueden recuperar tomas descartadas sin R2.

## 5. Para la biblia (cabecera, a pedido del flujo)

- **Peldaño por escena (texto nuevo):** primera parte, `s01–s12`: L0. Segunda parte, `s13–s20`: L0. Con la voz de la v6 (para la comparación y el reuso): s00–s10 L6.
- **Bloqueado por:** el texto cronológico (guion v1 de cada parte con fe) antes de cualquier voz; y la decisión de Dirección sobre la pregunta central y el silencio (§0.4).
- **Cosas que solo Dirección o Gerson pueden resolver:** (a) 1812 en el riel de la primera parte; (b) el slug definitivo de `007-…`; (c) renumerar ids o añadir `orden` al motor; (d) dónde vive la pregunta central y dónde se paga.
