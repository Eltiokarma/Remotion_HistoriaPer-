# Sonido · V0b-episodio (ronda 2) · Ep. 3 fusionado

**Silla:** Sonido. **Fecha:** 2026-12-11. **Sobre:** `guion-fusion-v1.md` (2412 palabras, 15 escenas, 5 actos), `flujo/biblia.md`
(manda), `historia/CLAUDE.md` §6 y §8, `musica/BIBLIOTECA.md`, `videos/DIRECCION_EXPEDIENTE.md` §4 y §16, `largos/FLUJO_LARGOS.md`.

**Criterio** (skills cargados con la herramienta Skill en esta sesión):
- `audiovision` (Chion): «La idea que sostiene todo: sonido e imagen no se suman, se modifican mutuamente.»
- `audiovision-2` (Davis): «Decidir que no hay música, o que la entrada espera a una mirada, ya es componer.»

**Qué es y qué no es.** Todo lo de abajo es una **lectura de agente: estimación, no medida**. No se oyó ninguna toma ni ninguna
pista (los WAV de la biblioteca no están en este contenedor) y no se generó audio. Las cuentas salen de un script sobre el bloque
**VO** de cada escena (en el scratchpad de la sesión: `lectura.py` y `anclas.py`; no van al repo). La cuenta de palabras coincide
con la de Texto: **2412**.

---

## 1. Lectura estimada

### 1.1 Las dos tasas

- **0,478 s por palabra** (biblia): la razón de la v7, 858 s de episodio para 1796 palabras, respiros incluidos.
- **De abajo arriba**, para poder medir la voz dentro de cada escena: habla a **2,994 palabras por segundo**, medida aquí sobre la
  toma B de la v6 (`narracion_tiempos_v6.json`: 1791 palabras en 598,2 s de frases, sin los huecos entre ellas). A eso se suman
  0,3 s de aire al abrir, las `[PAUSA]` y los `[SILENCIO]` que marca el guion y los `respiro de montaje` que anota.

Hallazgo: **0,334 ÷ 0,478 = 0,70.** La regla de la biblia equivale a decir que la voz ocupa el 70 % de la escena. La cuenta de
abajo arriba da menos tiempo, **18:36 contra 19:13**, y la diferencia (≈ 37 s) son los respiros que le faltan al guion para llegar
a ese 70 % (ver 1.3).

### 1.2 Por escena

Voz % (habla) es la medida de `scripts/escaleta.ts`: suma de las frases dividida por la escena, que es la que usa el semáforo
`ENSENAR`. Voz % (tramo) es la de la v7: de la primera a la última palabra, pausas internas incluidas, dividida por la escena.
«Tramo máx.» es la voz más larga sin una pausa de párrafo de 1 s o más.

| Escena | Acto | Palabras | s (× 0,478) | Empieza (× 0,478) | s (abajo arriba) | Empieza (abajo arriba) | Respiros anotados | Voz % (habla) | Voz % (tramo) | Tramo máx. |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| s01 Fuera de plazo | I | 150 | 71,7 | 0:00 | 64,9 | 0:00 | 5,0 | **77** | 90 | 18,5 s |
| s02 Papeles viejos | I | 328 | 156,8 | 1:12 | 151,9 | 1:05 | 24,0 | 72 | 83 | 17,8 s |
| s03 Los dos huecos | I | 152 | 72,7 | 3:49 | 73,7 | 3:37 | 14,0 | 69 | 79 | 15,6 s |
| s04 El expediente de Novoa | II | 215 | 102,8 | 5:01 | 107,4 | 4:50 | 19,0 | 67 | 81 | 14,3 s |
| s05 «Me los firmara…» | II | 153 | 73,1 | 6:44 | 76,1 | 6:38 | 16,0 | 67 | 77 | 15,7 s |
| s06 Los consolidados | II | 164 | 78,4 | 7:57 | 83,3 | 7:54 | 16,0 | 66 | 78 | 14,8 s |
| s07 Hacia Londres | III | 125 | 59,8 | 9:15 | 54,5 | 9:17 | 6,5 | **77** | 85 | 18,9 s |
| s08 Un vale de mil pesos | III | 103 | 49,2 | 10:15 | 45,2 | 10:12 | 2,0 | 76 | 88 | **21,3 s** |
| s09 El lavado | III | 151 | 72,2 | 11:04 | 67,3 | 10:57 | 8,0 | 75 | 84 | **22,7 s** |
| s10 La denuncia | IV | 129 | 61,7 | 12:17 | 57,3 | 12:04 | 5,0 | 75 | 88 | 13,6 s |
| s11 Cae Echenique | IV | 96 | 45,9 | 13:18 | 45,0 | 13:02 | 6,5 | 71 | 82 | 11,9 s |
| s12 La lista de pagos | IV | 143 | 68,4 | 14:04 | 64,2 | 13:46 | 8,0 | 74 | 84 | **23,0 s** |
| s13 La junta | V | 84 | 40,2 | 15:13 | 38,2 | 14:51 | 5,0 | 74 | 82 | 16,0 s |
| s14 Tabla rasa | V | 215 | 102,8 | 15:53 | 94,3 | 15:29 | 8,0 | 76 | 89 | **21,0 s** |
| s15 El viejo consolidado | V | 204 | 97,5 | 17:35 | 93,0 | 17:03 | 10,5 | 73 | 86 | **24,7 s** |
| tarjeta | — | — | ≈ 10 | 19:13 | ≈ 10 | 18:36 | — | — | — | — |
| **Total** | | **2412** | **1152,9 (19:13)** | | **1116,1 (18:36)** | | **153,5** | **72** | **83** | |

Con la tarjeta: **≈ 19:23** (× 0,478) o **≈ 18:46** (abajo arriba). La cifra buena la da la toma.

### 1.3 Por acto

| Acto | Escenas | Palabras | × 0,478 | Abajo arriba | Voz % (habla) | Biblia |
|---|---|---:|---:|---:|---:|---:|
| I · Por qué justo entonces | s01–s03 | 630 | 5:01 | 4:50 | 72 | 3:57 |
| II · El caso y la red | s04–s06 | 532 | 4:14 | 4:27 | 67 | 4:02 |
| III · El lavado | s07–s09 | 379 | 3:01 | 2:47 | 76 | 3:11 |
| IV · El que denunció | s10–s12 | 368 | 2:56 | 2:46 | 74 | 3:26 |
| V · La tabla rasa | s13–s15 | 503 | 4:00 | 3:46 | 75 | 3:54 |

### 1.4 Las dos comprobaciones

**Voz ≤ 80 % de cada escena (meta del episodio ~70 %).** Con la medida del semáforo (habla), **ninguna escena pasa del 80 %**; las
más llenas son s01 y s07 (77 %). El episodio queda en **72 %**: para bajar a 70 % faltan **≈ 35 s de respiros**. Con la medida
de la v7 (tramo), el episodio queda en 83 % y diez escenas pasan del 80 %; la v7 llegó a 79 % con esa misma medida. Es decir,
la fusión tiene, por palabra, menos aire que la v7 (0,077 s de imagen sin voz por palabra contra 0,099). Para volver a la
densidad de la v7 harían falta ≈ 48 s más. Dónde ponerlos, por orden de necesidad (segundos para llegar al 70 % de habla):

| Escena | Falta | Dónde, sin tocar la voz |
|---|---:|---|
| s14 | 8,3 s | después de «para seguir en el poder» (antes de Elías) y estirar el respiro de Hegan; **no** en el golpe ni en el silencio |
| s01 | 6,7 s | después de «por fin había con qué pagarla» (de +1,5 a +3 s) y en las dos pilas (de +2 a +4 s) |
| s07 | 5,2 s | la ruta Lima–Londres (de +2 a +4 s) y el vale y el bono en el Atlántico |
| s09 | 4,7 s | después de «se volvió deuda externa, en silencio» (la mitad rodeada en ocre) |
| s10, s15, s12, s08 | ≈ 4 s cada una | s10 tras «defendía sus intereses»; s15 tras «el doble» (las dos pilas); s12 tras «ciento once mil pesos en vales»; s08 tras las balanzas |
| s13 | 1,9 s | las fotos que salen |

**Ningún tramo de voz de más de 25 s sin pausa de párrafo ≥ 1 s.** Sobre el papel se cumple en todas: el máximo es **24,7 s**, en
s15. Pero hay que leerlo con cuidado: en la toma B de la v6, las pausas escritas salieron más cortas que en el guion (82 s de huecos
entre frases contra 102,6 s escritos, ≈ 80 %). Una `[PAUSA 0,8s]` llega a la toma como 0,6 s y no corta el tramo. Estos cinco tramos
pasan de 20 s y están a una pausa corta de fundirse con el siguiente. **Ahí falta respiro:**

| Escena | Párrafo | Tramo | Propuesta (la decide Texto; es medida de la toma, no texto) |
|---|---|---:|---|
| s15 | «En mil ochocientos sesenta y nueve… lo llama el viejo consolidado.» (67 palabras, 5 frases) | 24,7 s | `[PAUSA 0,4s]` → `[PAUSA 1,2s]` después de «un hermano de Torrico»: deja oír el apellido y prepara a González |
| s12 | «Ya en el poder… ciento once mil pesos en vales.» (63 palabras) | 23,0 s | `[PAUSA 0,8s]` → `[PAUSA 1,2s]` después de «la mayor parte en vales»: separa la indemnización del renglón de Elías, que es el golpe de la escena |
| s09 | «Con esa diferencia… en silencio.» (62 palabras) | 22,7 s | `[PAUSA 0,8s]` → `[PAUSA 1,2s]` después de «antes del canje»: es el «por eso» que une s08 con s09, y necesita su aire |
| s08 | «Pongamos un vale… casi mil.» (56 palabras) | 21,3 s | `[PAUSA 0,8s]` → `[PAUSA 1,2s]` después de «por casi mil»: el ejemplo cambia de dato a «imagina» |
| s14 | «Los que tenían vales… del canje de los dos millones.» (60 palabras) | 21,0 s | `[PAUSA 0,6s]` → `[PAUSA 1,2s]` después de «no tenía por qué perder»: el argumento del billete se oye completo antes de la fecha |

Y para que las pausas escritas lleguen a la toma, que `narracion.py` garantice el aire de toda pausa de 1 s o más (CLAUDE §1.1·1).

### 1.5 Marcas de tiempo que cambian con la fusión (abajo arriba)

- La primera pregunta empieza hacia **0:13** (antes de los 15 s); la segunda, hacia **0:44**.
- «Así se infló la deuda» (paga la primera mitad): **≈ 8:56** (la biblia decía ≈ 7:40).
- **Pausa de anuncios 1**, al cerrar s06: **≈ 9:15** (la biblia decía ≈ 8:00). **Pausa 2**, al cerrar s12: **≈ 14:50**.
- **Silencio 1** (s04, después de los 948 500): **≈ 5:49**. **Silencio 2** (s14, después de «se beneficiaron»): **≈ 16:37**.
  Quedan a **≈ 10:48** uno del otro.
- Cuervo (s09): **≈ 12:00**. Gato (s14): **≈ 17:00**.

---

## 2. Música, silencios y ambientes

### 2.1 La regla y el material

Hay música de punta a punta, tomada de la biblioteca común. Cambia de estado y de pista, y solo calla en los dos silencios. La
biblioteca tiene dos familias que no conviene empalmar entre sí (`BIBLIOTECA.md`, «Compatibilidad»):

- **mi menor:** `ep1-tension_v2`, `ep1-recorrido_v1` (y `serie-mascotas_v1` cerca);
- **plana sol/do:** `ep1-respiro_v1`, `ep1-golpe_v1`, `ep1-rebelion_v1`, `ep1-cierre_v1`, `ep2-recorrido_v1`, `001/s05-aprender-a-medir`
  y el tema provisional.

**Decisión: un solo cruce de familia, entre el acto I y el II.** El acto I va en mi menor: la chacona es la mecánica que se repite
(reclamo, ley, vale, especulador). Del acto II al final, la familia plana, más cerca del do menor del salón de 1850 que es el color
del Ep. 3. El cruce cae en el respiro del corcho del acto I (s03, +3 s), con un fundido de 5 a 7 s que empieza en un pulso
(`scripts/musica_compas.py`). Ese cambio de color se oye como lo que es: entramos al caso, con nombres.

**Ninguna pista repite un tramo** (regla 3 de la biblioteca). Sumando las dos familias, el material alcanza para ≈ 1180 s sin
repetir; el episodio pide ≈ 1116 s, y ≈ 1150 s con los respiros de 1.4. **El margen es de un minuto.** Si la toma sale más larga,
hay dos salidas, y las dos son de Gerson: aceptar la familia E (`ep3-tension-a`, `ep3-respiro-a`, `ep3-recorrido-a`, `ep3-golpe-b`
y las demás `ep3-*`, en do menor y con piano de salón; ElevenLabs, nunca aprobadas, licencia [VERIFICAR]) o pedir a Suno una pista
de tensión en do o sol para los actos IV y V (`docs/REGLAS_SUNO.md`, regla 16: hoy no hay una tensión en la familia plana).

### 2.2 Mapa por escena

Estados: **bajo** (cama bajo la voz, 20–24 dB por debajo), **presente** (se oye como música, en respiros y bisagras),
**protagonista** (sin voz, la música lleva), **nota** (un sonido sostenido, casi nada). Los tramos son segundos de cada pista,
**aproximados**: los fija `musica_construir.py` con la toma real, con anclas de texto y no de segundos (NIVEL_EP1 A10).

| Escena | Pista (tramo) | Estados, con su ancla en la voz | Ambiente | Golpes y efectos |
|---|---|---|---|---|
| s01 | `ep1-tension_v2` (0–65) | **bajo**, con madera y arpa sin pedal, bajo el caso → con la primera pregunta entra el pedal grave (stem Keyboard) → **presente** en el respiro de las dos pilas → **bajo** en la promesa | mesa (`amb-mesa-bucle`) | sello `APROBADO`; la pila de 24 se asienta (`e3-03-pila-asienta`) |
| s02 | `ep1-recorrido_v1` (≈ 16–168) | **bajo** (chacona) → **nota** en Chincha (stems: solo Bass) → **presente** en la bisagra «Por eso el guano les puso precio» (el pico de 102–108 cae en los folios que pasan a ocre) → **bajo** en ley, expediente, plazo y vale | mesa; **Chincha** (`amb-chincha-bucle`) de «muchos brazos» al barco | sacos de guano (`e2-11-sacos-guano`), bajo |
| s03 | `ep1-tension_v2` (65–143) | **bajo** → **presente** en las cuatro manos (4 s sin voz) → **bajo** en la definición → **presente** en el cierre del acto y en el corcho; **cruce de familia** | mesa | — |
| s04 | `ep1-golpe_v1` (0–54) → **SILENCIO** → `ep1-respiro_v1` (0–47) | **bajo** y creciendo desde «Echenique le dijo en persona» → **presente** sobre «por novecientos cuarenta y ocho mil quinientos» → **silencio 1** (cortado antes del primer pico de la pista, en 78 s: el golpe que se espera no llega) → vuelve **bajo** con el arpa en «¿Qué pasó entre el no y el sí?» | mesa, **que sigue en el silencio** | la cifra llena el hueco del sello; `CONTINÚA` al final |
| s05 | `ep1-respiro_v1` (47–123) | **bajo** en las dos cartas → **protagonista** en los 6 s de los gallinazos (sube el nivel, sin pico) → **bajo** en el cigarro | mesa | carta (`carta`), pluma en el fragmento subrayado |
| s06 | `aprender-a-medir` (0–91) | **bajo** («calma, medida», hecha para una cuenta: la regla de cien casillas) → **presente** en la palabra del episodio (+3,5 s) → **bajo** → **nota** en «Y los vales no se quedaron en Lima»; la cola se lleva la pausa de anuncios | mesa | — |
| s07 | `ep2-recorrido_v1` (0–55) | entra **presente** en el respiro de anuncios (misma familia) → **bajo** en la carta a Murrieta → **presente** en la ruta Lima–Londres y en el Atlántico | mesa → mar abierto (`ambiente/mar`, muy bajo) cuando la postal se vuelve mapa | — |
| s08 | `ep2-recorrido_v1` (55–100) | **bajo** → **presente** en las dos balanzas → **bajo** en Hegan → **presente** en la pausa de 3 s | mesa | balanzas; sello de lacre del canje |
| s09 | `ep2-recorrido_v1` (100–142) → `ep1-golpe_v1` (125–145, la cola) | **bajo** → **presente** en la mitad rodeada en ocre → **nota** (la cola de do y sol de la pista de golpe) bajo «un lavado» y el cuervo | mesa | **cuervo:** `38-cuervo-aleteo`, `39-cuervo-patas-madera`, `39-cuervo-pico-moneda`, sin graznido (es un ladrón vivo y callado) |
| s10 | `ep1-rebelion_v1` (≈ 29–86) | **bajo** («comienzo quieto») → **presente** en *El Comercio* y en `LO APRESA` | mesa; imprenta (`12-imprenta-a`) bajo el recorte, 3–4 s | `LO APRESA` (`28-tachon` o `27-reja-cierra`) |
| s11 | `ep1-rebelion_v1` (86–131) | **bajo** → **protagonista** en «de la cárcel al ministerio» (la pista llega a su altura en ≈ 102) → **bajo** en la defensa de Echenique y en Huancayo; sale antes del golpe grave de la pista (138) | mesa; cañonazos lejanos (`e2-05`), muy bajos, solo bajo el mapa de la guerra civil | — |
| s12 | `ep1-cierre_v1` (0–55) → `ep1-respiro_v1` (123–137) | **bajo** y llano (la Mesa sin corcho, sin cameos) → **nota** en el renglón de Elías → **bajo** → **presente** en la yuxtaposición del episodio; la cola se lleva la pausa de anuncios 2 | mesa sin corcho, más baja (−45 LUFS, como en `sonido_v4.md`) | pluma que encierra el renglón (`36-pluma`) |
| s13 | `V01_mus-G_ver01_3` «la deuda» (0–34) → `ep1-golpe_v1` (54–) | **bajo** → **presente** en la marca roja que vuelve entera → **bajo** con la ley de 1856 y las fugas | mesa; Congreso (`15-congreso-lima-1850`), muy bajo, en «el gobierno y el Congreso» | las fotos que se descuelgan (`34-chinche`) |
| s14 | `ep1-golpe_v1` (≈ 58–118) → **SILENCIO** → `ep1-rebelion_v1` (0–21) → `serie-mascotas_v1` (0–3) | **bajo** en la petición → **presente** en los barcos (primer pico de la pista, 78–90) → **protagonista** en el respiro de Castilla solo → **bajo** y subiendo en la ley de marzo (segundo pico, 108–118) → **silencio 2** en seco después de «se beneficiaron» → **nota** al volver, bajo el eco → la sorpresa del gato: pizzicato, corte seco de ida y vuelta | islas con barcos (`e2-10-islas-guaneras` y `mar`, bajos) en «Barcos de guerra»; **todo calla en el silencio, también la mesa** | `ABSUELTO` (`37-sello-d-seco`) sobre «tabla rasa», **antes** del silencio, nunca dentro |
| s15 | `ep1-cierre_v1` (55–148) | **bajo** (la chacona cansada vuelve: la costumbre sigue) → **presente** en las pilas de 25 y 50 → **bajo** en Dreyfus → **nota** con el bordón de do (138–148) bajo «Esa es la cuenta que sigue» y las pruebas de imprenta | mesa; imprenta al cerrar | `CONTINÚA` sobre González (`34-chinche`) |
| tarjeta | tema del canal provisional (`001-el-hombre/musica/s07-tema.mp3`) | **protagonista**: entra con el negro, de 2 a 4 s antes de la tarjeta, y sigue de 4 a 6 s después. **Es la única vez que suena** | — | — |

**Cambios de estado:** más de cuarenta en el episodio (el mínimo es tres). **Cambios de pista:** catorce. Ninguno cae sobre una
frase con cifra o nombre: todos van en un respiro, en una pausa ≥ 1 s o bajo el ducking.

**Pistas que nadie oyó juntas** (se prueban de oído antes de montar): `V01_mus-G` (familia B, re mayor) no está en la matriz de
compatibilidad, ni con `ep1-cierre_v1` ni con `ep1-golpe_v1`. El cruce de mi menor a do menor (s03 → s04), aunque caiga en un
respiro. Y el final: `ep1-cierre_v1` termina en do mayor y el tema provisional está en re menor. Por eso el bordón tiene que
apagarse en el negro antes de que entre el tema; no se encadenan.

### 2.3 Los dos silencios y por qué no suenan igual

Los dos siguen la biblia y CLAUDE §6: 2 s, justo después del dato más fuerte de su mitad, con la música presente justo antes para
que el silencio se sienta (NIVEL_EP1 A12).

- **s04, sobre los 948 500 (≈ 5:49).** La música (`ep1-golpe_v1`) viene creciendo desde el «no» de Echenique y se retira con fundido
  corto (6 frames) al terminar «en vales», **antes de su primer pico**: es un punto evitado (Chion, cap. 3). El golpe que la música
  prometía no llega, y en su lugar queda la cifra quieta. **El ambiente de la mesa sigue**, a su nivel sin voz (−30 LUFS). Para
  Chion, el silencio se construye «haciendo oír algo tenue». Aquí es una **suspensión**: la música calla, pero el mundo del corcho
  sigue ahí. Sigue el subrayado rojo. Por qué ahí: es el dato del caso (lo pedido contra lo aprobado), y el silencio le da tiempo
  a la cuenta que el espectador hace solo.
- **s14, después de «se beneficiaron» (≈ 16:37).** Es el golpe del episodio, el único 5 de la curva. `ep1-golpe_v1` llega a su
  segundo pico (108–118) bajo la ley de marzo, y se corta **en seco** en el siguiente pulso después de la última sílaba (≤ 0,3 s;
  fundido de 2 frames solo para que no haya clic, una excepción declarada a «Fades siempre»). **Calla todo, también la mesa.** La
  imagen está quieta, el rojo se borra y `ABSUELTO` ya cayó. Por qué ahí: el corrector pierde por única vez, y el sonido pierde
  con él.
- **El riesgo de s14.** Chion advierte que «el audio a cero puede sentirse como corte técnico», sobre todo en YouTube, donde un hueco
  digital se confunde con una caída de la transmisión. Lo que lo protege es lo que lo rodea: un pico protagonista justo antes, un
  sello justo antes y un eco que vuelve en «nota», no a nivel lleno. Es una decisión de Dirección (V0) y se mantiene. Pero conviene
  **oírla en A/B** con una variante de tono de sala a −60 LUFS, sin música (hipótesis H6 y H10 del skill: un sonido tenue puede dar
  más impresión de silencio que el cero). Decide Gerson al oírla.

### 2.4 Dónde calla la voz (y qué suena)

| Momento | ≈ (abajo arriba) | Qué suena |
|---|---|---|
| Cuatro manos (s03, +4 s) | 4:22 | `ep1-tension_v2` presente; un sello en la cuarta mano |
| Silencio 1 (s04, 2 s) | 5:49 | solo la mesa |
| Gallinazos (s05, +6 s) | 7:36 | `ep1-respiro_v1` protagonista; nada más |
| *Los consolidados* a pantalla completa (s06, +3,5 s) | 8:44 | `aprender-a-medir` presente |
| Pausa de anuncios 1 (fin de s06) | 9:15 | cruce `aprender-a-medir` → `ep2-recorrido_v1` |
| Cuervo (s09, +4 s) | 12:00 | nota de `ep1-golpe_v1`; aleteo, patas y pico |
| Silencio 2 (s14, 2 s) | 16:37 | nada |
| Gato (s14, +3 s) | 17:00 | pizzicato de `serie-mascotas_v1`, corte seco de ida y vuelta |
| Tarjeta | 18:36 | tema del canal |

### 2.5 Cortes, fundidos y mezcla

- **J y L** entre escenas (12 y 15 frames), por defecto. Hay **dos cortes duros declarados**: la entrada al silencio de s14 y la
  sorpresa del gato.
- La música cruza los cortes entre escenas sin doble nivel; entre pistas, fundido cruzado de potencia constante, de 3 a 7 s, en
  pulso o compás.
- Voz a −16 LUFS (−15,8 a −16,2 por escena), una toma por escena; música 20–24 dB por debajo; en las pausas sube 5 dB como mucho.
  Ambientes a −30 LUFS, 8 dB más abajo con voz. Mapa de saltos de tono entre escenas: menos de 2 semitonos, con la toma nueva.
- Presupuesto de golpes: los siete de la biblia y nada más.

---

## 3. Cortes del acto I, desde el oído

El acto I tiene 630 palabras contra 495 de la meta: ≈ 45 s de habla más. Al oído, el problema no está en el número. Está en s02, que
dura ≈ 2:30, tiene diez párrafos en el mismo registro `[calm]` y no trae ninguna persona hasta Echenique. Ya tiene 24 s de respiros
(72 % de habla), así que no le falta aire: le sobran frases que no mueven la cadena.

**Recomiendo un corte**, y es de Texto:

1. **«El historiador Alfonso Quiroz cuenta esta historia en su libro sobre la corrupción en el Perú.»** (16 palabras, ≈ 5 s más
   1,2 s de pausa). Al oído es una frase de servicio que interrumpe la cadena vale → Echenique justo cuando arranca. El medallón
   ya presenta a Quiroz. Para que «Según Quiroz» tenga antecedente, el nombre pasa a la frase siguiente: «Según el historiador
   Alfonso Quiroz, había gastado en la elección…» (+2 palabras; ahorro neto ≈ 14 palabras, ≈ 6 s). Esto resuelve también la nota
   de Texto sobre «Para Quiroz» en s15.

**No recomiendo** los otros dos cortes que propone Texto:

- **«Sacar el guano exigía muchos brazos…»** (23 palabras, s02). Es el único momento del acto en que el sonido cambia de mundo: la
  música baja a nota y entra Chincha. Sin esa frase, el acto I suena entero a mesa y a papel, y el guano queda como riqueza sin
  costo humano (`DIRECCION_DE_VIDEO.md`, respeto en lo humano).
- **«Barcos de guerra ingleses y franceses estaban listos para intervenir.»** (10 palabras, s14; no es del acto I). Si sale, el
  eco de la misma escena («Y detrás tenían diplomáticos y barcos de guerra») nombra algo que no se dijo. Además, es la única
  imagen sonora de la presión en todo el acto V.

**Una observación de oído, sin corte:** «Quiroz» se dice 26 veces, y «Según Quiroz», 13 (≈ una cada 85 s). Las cautelas son del
Escribano y se conservan, pero dichas por la misma voz, en el mismo lugar de la frase, pueden volverse un tic. Conviene variar la
posición («…, según Quiroz», «Para Quiroz…») donde el Escribano lo permita.

**Si Dirección quiere llegar a 495:** bajar el acto I cuesta frases que sostienen conceptos usados después (1849 para el bono de
s07, el plazo oficial para Novoa, Echenique para s04). Con el corte de arriba y los respiros de 1.4, el acto queda en ≈ 4:50–5:00.
Al oído, se sostiene si s02 cambia de estado como dice el mapa.

---

## 4. Lo que Gerson tendría que oír primero

Gerson prefiere oír antes que leer (biblia, 2026-12-11). Propongo **una sola escucha de ≈ 5 min**, con voz de trabajo (mismo clon y
motor, una toma por escena) y la música de la biblioteca según 2.2:

1. **s01 (el gancho, ≈ 1:05)** y, sin cortar, **el acto V entero (s13–s15, ≈ 3:45)**: ≈ 4:50. Es el acto piloto de la biblia, y
   s01 abre lo que el V paga: la pregunta, la junta, las dos leyes, el eco. Ahí está casi todo lo que hay que decidir de oído: el
   pico y el corte en seco de s14, el silencio sin ambiente, el eco en «nota», el pizzicato del gato, la chacona que vuelve en s15,
   el bordón y la llegada del tema del canal.
2. **Un apéndice de ≈ 40 s: s04 de «Echenique le dijo en persona…» a «¿Qué pasó entre el no y el sí?»** (≈ 5:30–6:10). Es para
   comparar los dos silencios uno detrás del otro: si la suspensión de s04 (con la mesa) y el cero de s14 se oyen distintos, la
   decisión de la biblia se sostiene; si no, se cambia uno.

Preguntas para después de oír (no antes, y nunca «¿te gustó?»): ¿el silencio de s14 sonó a decisión o a falla? ¿El gato rompió
el golpe o lo alivió? ¿Se entendió que la ley de marzo restauró lo que la junta había encontrado?

Lo hace Sonido en V2 (voz de trabajo y `musica_construir.py`). La escucha se registra en `escucha.md` («oído por Gerson», separado
de «medido»).

---

**Pendientes que esta silla deja para Dirección o Gerson:** (a) el margen de música de un minuto (2.1), si se acepta la familia E
o se pide una pista; (b) la variante A/B del silencio de s14 (2.3); (c) las cinco pausas de 1.4 (Texto); (d) el corte de la frase
de Quiroz en s02 (Texto).
