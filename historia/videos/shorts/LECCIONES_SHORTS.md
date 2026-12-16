# Lecciones de los shorts: lo que enseñó sh03 del Ep. 1

Destilado del camino de **sh03 · El sillón de 250 000 pesos** (Ep. 1, vertical 540 × 960, animado en código con Remotion),
desde los 9 shorts de la primera fase y las muestras S6 del 11-dic hasta la **V4e**, que Karma aprobó el 2026-12-13 («el video
está muy bien»). Sirve para que el próximo short o TikTok no dé las mismas vueltas.

- **Fuentes:** la transcripción de la sesión (pedidos de Karma, directos y reenviados por otras sesiones), `ep1/sh03/biblia.md`
  (registro de decisiones), los informes de `ep1/sh03/v1` … `v4`, `FLUJO_SHORTS.md` y `git log` de `videos/shorts/ep1` y
  `src/shorts`.
- **Las versiones, en una línea:**
  - **V1** (11-dic): guion de 54 s, miniaturas y toma de trabajo.
  - **V2**: animatic del «árbol de tinta», rechazado por «pobremente animado».
  - **V3** (12-dic): guion rehecho y en parte dictado por Karma, de 2:40 a 2:59; elenco nuevo.
    - **v3d:** mundo con cámara.
    - **v3e:** planos cercanos con cortes duros, más las correcciones del 12-12.
  - **V4** (12-dic): cuatro cambios de guion. La V4b sumó tres auditorías y la música temporal.
  - **V4c** (13-dic): la apertura, las provincias, el gesto de desterrar y Sevilla.
  - **V4d**: «cargo» en la voz y los soles.
  - **V4e**: los corregimientos de todo el virreinato, de dónde salía la plata, el párrafo del virrey y la música de Suno. Dura
    3:16.
- **Formato:** cada lección dice «qué pasó → qué se aprendió → regla». Lo que no se midió no lleva cifra.

Complementa, no reemplaza: `FLUJO_SHORTS.md` (el flujo y la «chicha» del guion, reglas 1–18), `SKILLS_SHORTS.md`,
`historia/CLAUDE.md` y `.claude/skills/producir-episodio/lecciones.md` (las de los videos largos).

---

## Antes de empezar el próximo short (lista corta)

Si esto se hubiera hecho el primer día, se ahorraban la mayoría de las vueltas de sh03:

1. **Leer este archivo y la regla de la chicha de `FLUJO_SHORTS.md`.** El guion se escribe ya «sobreexplicado», con el puente
   dicho en voz alta y para unos 2–3 min si hace falta, no para 45–60 s.
2. **Hacer la lista de actores de la cadena y responder, por cada uno, qué paga, qué cobra y qué gana.** En sh03 faltó el
   virrey hasta la V4e (Karma: «Se entiende cómo roban los corregidores, pero no el Virrey»).
3. **Nombrar en la primera frase a quien después se va a nombrar.** El protagonista se presenta con el nombre o título que
   usará el remate. El lugar y el año van sobre un mapa real de la época.
4. **Hacer la lista de los lugares que dice la voz y conseguir antes de animar su mapa con fuente y licencia:** virreinato,
   provincias o corregimientos, ciudades. Nunca dibujar contornos inventados.
5. **Prohibir de entrada las «casitas» y los polígonos de relleno.** Cada imagen muestra la cosa real que la voz nombra (la
   actividad, el lugar, la persona, el objeto) y no adelanta la explicación de después.
   Tampoco de fondo (Karma, 2026-12-16): un pueblo sale solo si la voz habla de ese pueblo.
6. **Usar el elenco y el estilo ya aprobados** (`src/shorts/animatic/sh03v3/personajes2/`): tinta plana y luz, un contorno,
   medio cuerpo con cara y manos; negro quien manda o cobra, claro quien paga.
7. **Planear desde V2 en planos cercanos con cortes duros,** con un cambio visible cada 3 s o menos y una imagen por oración.
8. **Medir las pausas de la voz apenas se genera:** ningún tramo de más de 25 s sin una pausa de 1 s o más (`historia/CLAUDE.md`
   §8). Si falta, se escribe la pausa en el guion antes de animar.
9. **Escribir los prompts de Suno para el tramo concreto en cuanto se aprueba la voz,** y bajar las pistas de la carpeta de
   Drive anotada en `historia/musica/BIBLIOTECA.md`. Que no quede ningún tramo sin música.
10. **Montar la voz con un mapa de tiempos desde el primer día** (`retiempo.ts` y `mapa_vN_a_vM.json`). El guion va a cambiar
    después del animatic, y así un cambio de voz no obliga a rehacer los planos.
11. **Cuando cambie el texto, mandar a Karma primero solo el audio** y renderizar el video cuando lo apruebe.
12. **Repartir el trabajo en agentes paralelos desde el principio,** cada uno con sus archivos. Karma: «hay que hacerlo en
    paralelo. No sé por qué no avanzamos así hace tiempo».
13. **Hacer la tabla de repeticiones antes de grabar** (dato → voz → pantalla) y rehacerla cada vez que se parte un short o
    cambia un gancho. Lo que sale dos veces se va (`FLUJO_SHORTS.md`, regla 19).

---

## 1. Guion y contenido histórico

**G1 · De extracto a historia propia.**
- **Qué pasó:** los 9 shorts de la primera fase y la muestra S6 v2 se sentían como «un recorte del video largo con otra animación,
  buena pero insuficiente». La S6 v3 todavía era «un boceto» y su guion «debe reestructurarse completamente».
- **Qué se aprendió:** un short no se corta del episodio largo. Se reescribe para el que llega desde videos al azar.
- **Regla:** guion nativo de short. Pasa por taller de Mairena (ángulo, escena, dato, giro, cierre), luego por el Escribano
  completo y por `experto-youtube`. Además, cada short se sostiene solo (regla del «chisme aparte»).

**G2 · El puente y el esquema completo.**
- **Qué pasó:** en V1/V2 el bloque de 0–15 s «no se entiende». Karma: «él pagaba eso porque quería ganar cobrando con
  corregidores. Esa parte, ese puente no lo decimos … podemos hacer 25 segundos». Después pidió «sobreexplicarnos un poquito en
  TikTok» y dictó la apertura.
- **Qué se aprendió:** el motivo se dice en voz alta, y la cadena se cuenta paso a paso, de arriba abajo.
- **Regla:** `FLUJO_SHORTS.md` reglas 2–4. La duración la manda la explicación: sh03 pasó de 54 s (V1) a 2:59 (V3) y a 3:16
  (V4e), y Karma lo aprobó.

**G3 · Cada actor con su ganancia (la lección más cara del final).**
- **Qué pasó:** en V4e Karma preguntó: «¿el virrey ganaba dinero de los tributos? ¿y qué ganaba la Corona española? ¿el virrey
  tenía sueldo? ¿cuál era la jugadita del conde de Cañete? ¿cómo iba a recuperar?».
- **Qué se hizo:** salió «Pero en el camino, alguien se quedaba con una parte» (se entendía como robo del dinero formal). Entró el
  párrafo de la Corona, que «ganaba dos veces», y el de cómo recuperaba el virrey lo pagado (Quiroz pp. 68, 70–71, 122). Ni el
  sueldo del virrey ni el plan de Cañete se dicen, porque no tienen fuente.
- **Regla:** antes de grabar se llena una tabla «actor → qué paga → qué cobra → qué gana → fuente». Si un actor queda sin fila,
  el guion tiene un hueco. Lo que no tiene fuente se dice como pregunta abierta o no se dice.

**G4 · Nombres que se presentan antes de usarse.**
- **Qué pasó:**
  - V1 ponía «el conde de Cañete» solo en el rótulo a los 3 s, y la voz lo nombraba recién a los 47 s.
  - En V4 el remate preguntaba por «el conde» sin que la voz lo hubiera dicho. Karma: «ni lo habíamos escrito, jaja».
  - En V4c la frase pasó a «El conde de Cañete, un comerciante, paga…».
- **Regla:** lo que el cierre retoma (nombre, título, cifra) lo dice la voz al principio, no solo el rótulo. A la persona se le
  llama siempre con la misma forma («el conde de Cañete»).

**G5 · Precisión de las palabras.**
- **Qué pasó:**
  - Karma pidió «Virreinato del Perú» en la voz (V4) y «el de virrey del Perú».
  - En V4d, «el cargo que le dieron» reemplazó a «el título»: el virreinato es un cargo y el título de noble era el de conde.
  - El rótulo pasó a «cargo comprado».
- **Regla:** cargo ≠ título ≠ lugar. La voz y el rótulo usan la misma palabra exacta.

**G6 · Cortar lo que distrae y lo redundante.**
- **Qué pasó:** en V4 salió «Era un cargo que se podía conseguir de más de una forma» (una tangente). «¿Y el comerciante que
  compró el virreinato?» pasó a «¿Y qué pasó con él?», para no repetir.
- **Regla:** cada frase empuja la cadena principal. Las preguntas de transición son cortas y no repiten lo ya dicho.

**G7 · Las cifras de hoy.**
- **Qué pasó:** Karma pidió la conversión de los 250 000 pesos con asterisco, al principio y al final (V3e). Los soles pasaron de
  la nota chica a la tira grande del final (V4d), porque es la cifra que más le dice a un peruano.
- **Regla:** toda cifra de época que pesa lleva su equivalente de hoy con asterisco y una nota del método, cada vez que aparece.
  Los soles van al mismo tamaño que los dólares.
- **Cuidado:** el método está en discusión (ver «Contradicciones»).

---

## 2. Rigor y fuentes

**R1 · La red de la sesión no abre las fuentes.**
- **Qué pasó:** desde el contenedor no se pudieron abrir Wikipedia, SciELO, el BCRP, FOTW, es-academic, ni el artículo de TEMPUS.
  El mapa, la bandera, la ley del peso, los corregimientos y las viñetas de la plata se citaron desde resúmenes del buscador
  ([EXT]) y quedaron como [VERIFICAR].
- **Regla:** al empezar un short se pide que esos dominios entren en la red del entorno (lo aprueba el usuario), o se pide a
  otra sesión que lea la fuente. Lo que solo se vio en el buscador se marca así y no pasa como dato leído.

**R2 · Exagerar el tono, nunca el dato.**
- **Qué pasó:**
  - Se descartaron «formas más turbias» de conseguir el virreinato, «muy corrupto», la enfermedad de la que murió Cañete, su
    plan y el sueldo del virrey, porque no había fuente.
  - Lo inferido («quien lo compraba esperaba recuperar…») se dice como inferencia general y no se le carga a Cañete.
- **Regla:** `FLUJO_SHORTS.md` regla 6. Cada frase nueva entra a la biblia con su página, o como [INF], [EXT] o [VERIFICAR].

**R3 · Las imágenes también afirman.**
- **Qué pasó:** las provincias de contorno punteado, la recua de llamas como fuente del tributo, la bandera de una nave concreta
  y las fronteras del virreinato son datos visuales que necesitaron fuente igual que la voz.
- **Regla:** cada lámina nueva declara su «afirmación» (≤ 25 palabras) y su fuente en la biblia antes de construirse. Si no hay
  fuente para el borde, se dibujan puntos y no áreas, y se rotula «límites aproximados».

**R4 · Datos menores sin cita en pantalla.**
- **Decisión de Karma, 11-dic:** los datos menores salen del libro o de internet y no se citan en el short. La cita va en la
  biblia.

---

## 3. Dirección y ritmo

**D1 · Animación densa y una imagen por frase.**
- **Qué pasó:** con el animatic V2, Karma dijo: «pobremente animado … tienes que sacar una foto cada 3 segundos y tiene que haber
  … un cambio … cada frase debería ser animada … si la frase es larga, se parte a la mitad … no sé dónde poner el ojo».
- **Regla:** se hace un plan plano por plano antes de construir, con un cambio visible cada ≤ 3 s y cada imagen con su palabra
  (±0,5 s). Se renderiza en bloques de 15 s y Karma ve cada uno (`FLUJO_SHORTS.md` regla 18).

**D2 · Planos cercanos con cortes, no un mundo con cámara.**
- **Qué pasó:** v3d era un mundo continuo con cámara. Las figuras quedaban chicas, la mitad inferior vacía entre 7 y 25 s, y los
  picos de actividad eran los viajes de cámara y no el precio. Karma eligió «planos cercanos con cortes» (v3e).
- **Regla:** para shorts, montaje de planos cercanos con cortes duros en la palabra. La cámara se mueve solo cuando la voz recorre
  algo (Flandes → Sevilla, Lima → corregimientos).
- **Medida en v3e:** ningún plano pasa de 4,5 s; no hay tres seguidos de la misma duración; las figuras ocupan del 17 al 30 % del
  cuadro.

**D3 · Tableros que acumulan cuando la idea es una suma.**
- **Qué pasó:** en V4e, la plata que sube (Q10 + Q11) se juntó en un solo tablero sin corte. Así las tres viñetas quedan 4,3 s a la
  vista en vez de 1,8 s.
- **Regla:** «un plano por idea», salvo cuando la idea es «varias cosas van al mismo lugar». Entonces se usa un tablero que se
  completa (`historia/CLAUDE.md` §8).

**D4 · El silencio después del golpe.**
- **Qué pasó:** en V3 Karma movió el silencio de 1,6 s a después de «La diferencia se la quedaba el corregidor». Lo que prepara
  el golpe es la música que se retira y la pluma que se detiene.
- **Regla:** `FLUJO_SHORTS.md` regla 11. Hay un solo silencio deliberado, después del golpe, y la música se retira hacia él.

**D5 · Pausas de párrafo.**
- **Qué pasó:** la V4 tenía tramos de 50, 33 y 48 s sin una pausa de 1 s. «Algunos tiempos no cuadran» no era desincronía (132
  de 137 beats caían a ±0,05 s): era que la voz no respiraba. Se alargaron cinco pausas en la onda (+2,43 s).
- **Excepción:** el párrafo del virrey de la V4e volvió a dejar un tramo de 39 s (35,0–74,2 s). Karma lo aceptó una vez: «No hay
  problema si nos pasa una sola vez esto de la Regla de pausas».
- **Regla:** medir las pausas con `palabras.json` en cada voz nueva. Cuando un párrafo agregado pase de 25 s, el respiro se
  escribe en el texto antes de grabar (en sh03 el lugar natural era después de «pagó» o de «cajas»). La excepción de sh03 no es
  precedente.

**D6 · No adelantar la explicación.**
- **Qué pasó:** en V4c, de 10 a 18 s, las tres franjas con funcionarios y casitas mostraban la pirámide que el short explica
  después. Karma: «no quiero ninguno de esos frames. Busquemos otra forma de explicar sin usar lo que usaremos luego para la
  explicación». Se reemplazaron por una balanza: lo pagado contra lo que se espera recuperar.
- **Regla:** la imagen de una frase dice lo que dice esa frase, no la de dentro de 30 s. Si dos tramos usan la misma imagen, el
  segundo pierde su golpe.

**D7 · Orden causal de aparición.**
- **Qué pasó:** en «amenazas o fuerza», la flecha del tributo aparecía antes que el arma. Karma pidió que «la flechita debe salir
  después de la amenaza».
- **Regla:** si A causa B, A aparece primero en pantalla.

---

## 4. Voz (ElevenLabs)

**V1 · La voz se elige con prototipos y se fija una vez.**
- **Qué pasó:** se probaron «Joder Jolines», «Narrador Historia Puno» («muy robótico») y «Jolines Narrador». Karma eligió
  **Joder Jolines B**: `sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, stability 0.35, similarity_boost 0.8, style 0.35, `language_code`
  es.
- **Trampa:** la clave conectada no tiene el permiso `voices_read`, así que no se pueden listar las voces. El id se pide a Karma.
- **Regla:** no se vuelve a probar voces para los shorts del canal.

**V2 · `speed` no hace nada en `eleven_v4` (medido).**
- **Qué pasó:** todas las tomas aceleran en el golpe y dejan poco aire antes.
- **Regla:** se frena con la etiqueta `[slow]` y con `//` o `[PAUSA n]` en el guion, y se mide el ritmo por frase en sílabas
  por segundo (unas 5,8 en V3).

**V3 · Cambiar una frase sin rehacer la voz.**
- **Qué pasó:** V4, V4c, V4d y V4e regeneraron solo la frase que cambiaba y la empalmaron en la onda.
- **El procedimiento que funcionó:**
  1. `previous_text` y `next_text` con las frases vecinas.
  2. Tres tomas, elegidas por medidas: pausas, ritmo, graves contra medios y entonación del final.
  3. El corte en el aire de menor energía (−70 a −80 dBFS).
  4. Fundidos de 10 ms, la ganancia igualada a la frase que se reemplaza y el mismo limitador.
  5. Cotejo con Scribe al 100 % de las palabras.
  6. `palabras.json`, `tiempos.json` y el mapa de tiempos actualizados en el mismo paso.
- **Regla:** se usa este procedimiento (detalle en `ep1/sh03/v4/voz/README.md`). Al oír el empalme se revisa si la toma nueva
  suena «más lejos del micrófono»: en V4d tenía menos graves que la vecina.

**V4 · Guardar las tomas.**
- **Qué pasó:** las tomas originales de V3 no se guardaron. Todo lo que no cambió pasó dos o tres veces por MP3.
- **Regla:** cada toma (WAV o MP3 original) sube a R2 con su manifiesto en la misma sesión. Se monta desde las tomas y no desde
  el MP3 anterior.

**V5 · Trampas de nivel.**
- Recodificar la copia de `public/` a 80 kb/s baja 0,5 LU (medido). Por eso la composición le suma +0,5 dB (`VOZ_GANANCIA`).
- Remotion no sigue enlaces simbólicos: la voz se copia a `public/`.
- Scribe mete ruido conocido en «4» y «¿Era» (unos 0,3 s): no se corrige la imagen por eso.

**V6 · Primero el audio, después el video.**
- **Qué pasó:** en V4e Karma pidió «mándame el audio completo, no renderices video». Lo aprobó y recién entonces se armó la
  imagen del párrafo nuevo.
- **Regla:** todo cambio de texto va a Karma como voz sola, sin música. El video se construye después de su visto bueno. El
  texto mismo lo aprueba antes de grabar (`FLUJO_SHORTS.md` regla 17).

---

## 5. Música (Suno y Drive)

**M1 · Ningún tramo sin música.**
- **Qué pasó:** la V4 tenía un vacío de 62 s (84–146 s). Las pausas de la voz caían en silencio digital y el silencio deliberado
  del golpe «no se oía como silencio sino como más hueco».
- **Regla:** el spotting cubre el short entero. El único silencio es el deliberado (1,5–3 s), y se construye retirando una música
  que ya estaba.

**M2 · Piezas escritas para el tramo.**
- **Qué pasó:** las pistas de la biblioteca suben a un pico a la mitad. El tramo de sh03 pedía adelgazar en puntos fijos de la voz.
  Se escribieron dos prompts con `docs/REGLAS_SUNO.md` y la familia de timbres del Ep. 1: barroco colonial, sin quena ni charango,
  que son del tema del canal. Son «sh03-dos-cuentas» y «sh03-sillon-vacio» (`ep1/sh03/v4/musica_suno.md`).
- **Trampa:** Suno no respetó el final pedido. «dos-cuentas» suena parejo hasta el último segundo. El adelgazamiento hasta una
  nota grave se hizo en el montaje, con un paso bajo a 320 Hz desde 51,5 s de la pista y la salida al terminar «corregidor».
- **Regla:** el prompt lleva las palabras de la voz donde debe cambiar. Se asume que el final se arma en el montaje y se mide
  la pista bajada antes de montarla.

**M3 · Drive.**
- **Qué pasó:** Karma sube las pistas a una carpeta de Drive. La sesión tardó en encontrar el enlace y no tenía conector.
- **Regla:** el enlace está en `historia/musica/BIBLIOTECA.md` §0. Se baja sin conector: el HTML de la carpeta trae el `data-id`
  y `drive.usercontent.google.com/download?id=<id>&export=download&confirm=t` entrega el WAV. Cada pista se registra en
  BIBLIOTECA con su tramo de uso.

**M4 · La pista temporal y el tema.**
- **Trampa:** una pista temporal sacada del montaje de un episodio trae horneado el ducking de otra voz.
- **Regla:** el último ataque del tema del canal se recalcula hacia atrás desde «pesos» después de cada cambio de voz. Lo que
  corre a tiempo real no se mueve solo con el mapa de tiempos.
- **Regla:** la música queda 20–24 dB bajo la voz (V4e: unos 22 dB, medido).

---

## 6. Sonido y silencios

- **S1 · Efectos más cortos que la acción (trampa).** La pluma pedía 1,8 s y su archivo duraba 0,8–1,0 s: se callaba mientras
  seguía escribiendo. Con `loop` de Remotion la curva de volumen se reinicia en cada vuelta. **Regla:** si `dura` supera al
  archivo, se repite a mano con cruces de 4 cuadros (`SfxV4.tsx`). El fundido llega a 0 en el último cuadro, sin clic.
- **S2 · Síncresis.** Cada efecto cae sobre una acción visible, ninguno sobre una sílaba tónica, y nada entra ni sale en seco.
  Se audita con una hoja de cuadros de −0,3/+0,25 s por efecto.
- **S3 · Medir, no suponer.** Se usan `ebur128` (integrado, momentáneo y pico verdadero), `silencedetect` sobre la mezcla y sobre
  un stem de música más efectos (la voz a 0) y `freezedetect` para el golpe. Meta: −16 LUFS, pico ≤ −1 dBTP y un solo tramo bajo
  −50 dB (el silencio deliberado).
- **S4 · Escuchar es otra cosa.** Todo lo de arriba son números. La prueba de oír el short sin mirar (`historia/CLAUDE.md` §13)
  la hace Karma, y el informe dice «nadie lo escuchó» hasta que la haga.

---

## 7. Color

- **C1 · Nada de fondos verdes ni de grises que se confunden.** La S6 v3 era «todo bastante verde, sigue pareciendo un boceto».
  **Regla:** paleta del canal: tinta `#2A231C`, luz `#F1E9DA`, papel, ocre `#C2A878` de fondo y rojo `#B3261E`. Se distingue
  por valor (tinta contra luz, 12,84:1), que sobrevive al gris y al daltonismo.
- **C2 · El rojo pleno solo en el golpe.** La bandera de la nave gastaba el rojo más fuerte 57 s antes del golpe. Karma decidió el
  **rojo bajado** (`#B8543E`), como excepción de paleta declarada en la biblia. **Regla:** el rojo pleno va solo en el golpe y en
  la culpa. Sobre tinta lleva siempre una orla de luz (rojo contra tinta da 2,37:1 y casi desaparece en protanopía).
- **C3 · Atenuar lo que ya actuó.** En «4 a 9 pesos» el brazo del que ya pagó se llevaba el 42–48 % del contraste. Se bajó a medio
  valor y mandan las monedas. **Regla:** auditar «dónde va el ojo» en los beats clave (mapa de contraste de L*) y atenuar lo que
  ya cumplió su acción.
- **C4 · Si una cifra no se ve, se agranda.** Cuando una cifra no se ve, la salida es tamaño o posición, no color (los soles a la
  tira grande, V4d).

---

## 8. Mapas

- **MP1 · Mapa de la época desde el primer cuadro.** Karma pidió el virreinato del Perú entero, en Sudamérica, «para ese año».
  - Se dibujó sobre Natural Earth 1:50 m (dominio público, `world-atlas`, ISC) como unión de los países de hoy, con el rótulo
    «límites aproximados» y la frontera con Brasil punteada.
  - En el mapa de R2 del Ep. 3 (`mapa-peru.svg`) aparecen el Perú moderno y otro 4:3 con la licencia por verificar. No sirven.
  - **Regla:** reutilizar `MapaVirreinato.tsx`. Dar al mapa entero unos 2,5 s quieto antes del zoom: en V3e el zoom de 1,1 s no
    dejaba leer la cartela.
- **MP2 · Provincias reales, nunca inventadas.** «No pongas cualquier casita y un perímetro punteado todo feo, pon las provincias
  reales del virreinato» (V4c). Después: «no solo los de Puno» (V4e).
  - Se pasó de 13 corregimientos del sur andino a **85 puntos** de las audiencias de Lima, Charcas y Quito, sobre el mismo mapa de
    la apertura.
  - No llevan bordes, porque no hay mapa de dominio público para 1696, y no llevan un número en pantalla.
  - **Regla:** provincia = corregimiento. Se dibujan puntos con nombre, sin áreas, y el ojo termina en el corregimiento del plano
    siguiente (Paucarcolla). La lista de `MapaCorregimientos.tsx` se reutiliza.
- **MP3 · Si la voz nombra un lugar lejano, va su mapa.** Con «flamencos asentados en Sevilla», la ficha a máquina pasó a ser un
  mapa de Europa con solo costas. Flandes va como región difusa y un hilo viaja hasta Sevilla. **Regla:** sin fronteras políticas
  modernas. La cámara recorre lo que la voz recorre.

---

## 9. Personajes y gestos

- **P1 · Personajes claros.** Las figuras de `v3/personajes/` se rechazaron: «cuerpos de muñeco», chicas, sin cara, manos en bola,
  achurado sucio. Karma pasó tres referencias («Te pongo el estilo. Necesitamos imágenes más claras»). **Regla:** el estilo de
  `personajes2/`, todo SVG por código y sin imágenes de IA (no hay créditos de Higgsfield; fal.ai solo como último recurso).
  - Dos valores en la figura y el ocre de fondo.
  - Contorno de un grosor.
  - Medio cuerpo cortado por el borde, cabeza grande, cara con expresión hecha de 8 números y manos con dedos.
  - Pasa por `arte-generativo-svg` y por la auditoría de curvas.
- **P2 · Elenco y reglas fijas (Karma, 12-dic).**
  - Negro para quien manda o cobra (corregidor, funcionario, Castelfuerte, cura, virrey, el arca) y claro para quien paga.
  - Los tributarios varían ±5 % de alto, con semilla (`filaTributarios`), y llevan ceño preocupado, sin llanto ni caricatura.
  - El chullo tiene la forma de la foto que pasó Karma: gorro tejido, no casco.
  - El gesto del comerciante antes del precio se queda.
- **P3 · Los gestos dicen el verbo.**
  - «Desterrar»: el corregidor recoge el puño y señala la salida con ceño duro (V4c, «tiene que tener su expresión»).
  - «Amenazas o fuerza»: un látigo que se levanta y golpea el suelo lejos del tributario, en lugar de «un bastón negro» (V3e).
  - **Regla:** cada verbo de acción de la voz tiene su pose. La amenaza se entiende por el arma en la mano de quien cobra y no
    toca a nadie.
- **P4 · No duplicar objetos.** La bolsa del comerciante sobraba porque luego aparecía la bolsa punteada hipotética: se quitó
  (V3e). **Regla:** un mismo concepto tiene un solo objeto en pantalla.
- **P5 · Escala en el celular.** En los medallones, las caras miden unos 25 px a 540 de ancho: se leen como personas, no como
  expresiones. **Regla:** la expresión que importa va en un plano cercano.

---

## 10. Composición en vertical

- **CO1 · Área segura.** En el lienzo de 1080 × 1920 va de x 96 a 936 y de y 216 a 1500 (la interfaz del celular tapa el resto).
  En las pruebas, la vara del corregidor y el rótulo «corregimientos» quedaron fuera. **Regla:** comprobar el área segura en
  cada still, y no solo a ojo en la hoja.
- **CO2 · Llenar la mitad de abajo.** Entre los 7 y los 25 s de v3d la mitad inferior estaba vacía y las figuras eran chicas.
  **Regla:** en los planos cercanos, la figura u objeto principal ocupa una parte grande del cuadro. Medir con `soloFiguras`.
- **CO3 · Esquema asimétrico.** Protagonista en un tercio y contrapeso (medallón, rótulo) en el opuesto. Los rótulos comparten el
  borde izquierdo exacto.
- **CO4 · Herramienta que falta.** `scripts/rejilla_cuadros.py` y `composicion_comprueba.py` están hechos para 16:9 y
  `escenas.json`, así que no se corrieron en sh03. **Pendiente:** una versión para 9:16.

---

## 11. Texto en pantalla y rótulos

- **T1 · Tiempo de lectura.** A 17 caracteres por segundo, contados con el rótulo entero hasta el corte.
  - «título comprado» nunca se veía entero, y «cacique / jefe de su comunidad» iba a 19,9 c/s. Se corrigieron moviendo la
    entrada o el corte.
  - El nombre «Francisco Núñez de Villavicencio» quedó justo: es la palanca si Karma lo nota.
- **T2 · El rótulo entra con su palabra, ni antes ni después.** «≈ US$ 9 millones*» salía 0,6 s antes de oír el precio y
  adelantaba la cifra. Se arregló para que entre con «doscientos».
- **T3 · Saturación.** Entran como mucho 2 rótulos nuevos a la vez y quedan 4 encendidos. La toponimia de un mapa es una
  excepción declarada, y se lee como «muchos y con nombre propio».
- **T4 · El rótulo no repite la voz:** la completa o la nombra. Cuando hay una palabra clave, es la misma de la voz («cargo
  comprado», «corregimientos»).

---

## 12. Flujo de agentes y git

- **F1 · Paralelo por tramo y con dueño de archivo.** Desde V3e los bloques se construyeron con agentes en paralelo, en worktrees.
  Los choques salieron en los archivos compartidos (`PlanosB1B2.tsx`, `tiempos.ts`, `ArbolSh03.tsx`, el roadmap). **Regla:**
  cada agente recibe la lista de archivos que puede tocar. Los compartidos (voz, mapa de tiempos, roadmap) los toca uno solo, y
  el orquestador fusiona.
- **F2 · Un solo reloj.** `retiempo.ts` traduce los cuadros V3 a la voz vigente, en un solo lugar (`ArbolSh03`), y ningún
  componente lee `useCurrentFrame` por su cuenta. Así cuatro cambios de voz no obligaron a rehacer planos. **Regla:** desde el
  primer animatic, los beats se escriben en el tiempo de una voz base, más un mapa a la vigente. Los segundos escritos a mano
  (`PASO_V4`, `PERU_V4`) se corren en cada empalme. Los comentarios con cuadros viejos se actualizan o se borran.
- **F3 · Los skills se cargan de verdad.** Karma reclamó dos veces «no se ha consultado lo suficiente con el skill» y «parece que
  no estamos trabajando con todos los skills». **Regla:** cada agente invoca sus skills con la herramienta Skill. El orquestador
  lo comprueba en el registro del agente
  (`grep -o '"name":"Skill","input":{"skill":"[^"]*"' <task>.output`) y la entrega no cuenta sin eso.
- **F4 · Auditorías en paralelo, cada una en su capa.** Dirección y animación, color y sonido (audiovisión 1 y 2) auditaron la
  misma V4 sin pisarse, porque cada una tocaba solo su capa. Las tres encontraron fallas reales, y el informe separa lo medido, lo
  observado, lo inferido y lo desconocido.
- **F5 · Mensajes de Karma.** Llegan directos o reenviados por otras sesiones. Si llega una respuesta corta («Sí, sigue») sin
  contexto visible, se pide confirmación antes de actuar. Al reenviado se responde con `send_message` a la sesión que lo mandó.
- **F6 · Git.**
  - Se trabaja en la rama asignada y no se toca `videos/00x-*` ni `recursos/manifiesto.json`.
  - Se hace commit de punto de control cuando `npx tsc --noEmit` pasa.
  - Nunca amend ni force-push sobre lo ya subido: se hace un commit nuevo.
  - El roadmap lo actualiza el orquestador al fusionar.

---

## 13. Render y medición

- **RM1 · Ver rápido.** El animatic va a 540 × 960. Cuando el cambio es de un tramo, se renderizan solo esos cuadros
  (`--frames=a-b`).
  - Medido en el contenedor: unos 17–20 s por tramo con el bundle en caché y unos 97–100 s el primero.
  - El short completo de 176 s tardó 154 s.
  - Cuando el cambio es de imagen, se entrega una hoja antes/después con la palabra que suena bajo cada cuadro.
- **RM2 · Comprobar antes de mandar.** `npx tsc --noEmit` y `npm run reglas`. Se miran los stills a tamaño real en los beats que
  cambiaron (ahí salieron el rótulo cortado y la franja blanca de la V4c, antes de mandarla). Se mide el audio con ebur128.
- **RM3 · Decir lo que nadie vio.** Cada entrega a Karma separa lo medido de lo que falta oír o aprobar, y le deja como mucho tres
  decisiones concretas.

---

## 14. Partir un short (sh03 en dos, 2026-12-16)

Karma pidió partir la V4e (3:16) en dos shorts que se sostengan solos y, al ver la parte 2, mandó la primera ronda.

- **PA1 · Partir sin perder lo aprobado.** Las dos partes son montajes de trozos de la V4e (`src/shorts/animatic/sh03v3/partido/
  tramos.ts`): no se redibuja nada, se elige qué segundo de la V4e se ve en cada segundo de la parte, con cortes en sus palabras y
  planos que se sostienen en las pausas. Lo que una parte necesita distinto va por un contexto de React (`variante.ts`,
  `VarianteR7`) que por defecto deja la V4e tal cual. **Regla:** nunca se edita la pieza aprobada para una variante; se le pasa
  una bandera.
- **PA2 · La repetición nace al partir.** El gancho nuevo de la parte 2 («un corregidor les exigía a los indios… el tributo») ya
  decía lo que la frase 9 repuesta volvía a decir 15 s después, y el rótulo lo tenía escrito. Karma: «se repite y también es
  redundante con el texto. Está muy feo». **Regla 19 del flujo:** tabla dato → voz → pantalla, rehecha al partir.
- **PA3 · La metáfora no se entendió.** R10, la chuspa que se amarra en «no tenían que pagar», era una metáfora de «no pagar».
  Karma: «No se entiende el 48s». Se cambió por el plano anterior (los exentos en la fila, con la cinta del cobro) sostenido con
  el rótulo «exentos por ley». **Regla 20.**
- **PA4 · Las casitas de fondo también sobran.** Karma: «quitemos todos los fondos de casitas cuando no sea preciso y cuando
  podamos mejorar en algo el contexto del guion». La variante `sinPueblo` deja el cerro y el campo. **Regla 21.**
- **PA5 · El mapa con cinco ciudades.** «No pongas solamente Paucarcolla… pon 5 importantes, para que la gente diga: oye, mira,
  mi ciudad era una provincia… ¿por qué no una en Puno?». Trujillo, Cuzco, Arequipa, Puno y La Paz, rotuladas de norte a sur,
  con 1 s más de pausa en la voz. Puno era la cabecera de Paucarcolla desde 1668 (`ep1/sh03/biblia.md`): el punto es el mismo.
  **Regla 22.** Excepción declarada: seis rótulos encendidos con «corregimientos».
- **PA6 · El final súbito.** La parte terminaba en «duró hasta 1812» y la línea del tiempo. Karma: «Es muy súbito. Ponle un final
  sobre que no se castigó a esta gente… el final es triste y eso está bien». Final N3 con fuente (Quiroz, p. 68: sobornaban al
  juez del juicio de residencia «para evitar el castigo efectivo»), un plano propio en el salón, el sello IMPUNE de la serie y el
  último golpe del tema en el sello. **Regla 23.**

---

## Decisiones de Karma ya tomadas (no se vuelven a preguntar)

- **Serie:**
  - Cada short es un chisme aparte, con coherencia de serie.
  - Va en orden cronológico y se produce en tandas.
  - Se publica un animatic por short, siempre a 540 × 960 o menos.
  - La prueba la hace Karma.
- **Sin imágenes de IA:** SVG por código y casi nada de imágenes animadas. Higgsfield es de plan comercial, pero no quedan
  créditos. fal.ai va solo como último recurso.
- **Datos menores:** del libro o de internet, sin cita en el short.
- **Voz:** Joder Jolines B (ver V1).
- **Guion:**
  - La duración la manda la explicación (2:40 aprobado en V3; 3:16 en V4e).
  - Se sobreexplica.
  - Karma puede dictar.
  - Se usa la frase dura de la fuente («el pueblo vencido en la conquista»).
- **Nombres:** siempre «el conde de Cañete», y la voz lo dice desde la primera frase.
- **El virreinato:** se dice «Virreinato del Perú» y va su mapa entero. Para el virrey se usa «cargo», no «título», y el rótulo
  dice «cargo comprado».
- **Cifras:** la conversión con asterisco al principio y al final, y los soles en la tira grande.
- **Estilo:**
  - Tinta plana y luz, medio cuerpo con cara y manos, fondo ocre.
  - Negro quien manda o cobra, claro quien paga.
  - Tributarios con ±5 % de alto y ceño preocupado, y chullo tejido.
- **Montaje:**
  - Planos cercanos con cortes duros, un cambio cada ≤ 3 s y bloques de 15 s.
  - El silencio va después del golpe.
  - El gesto del comerciante antes del precio se queda.
- **Imagen:**
  - Sin casitas tampoco de fondo, salvo que la voz hable del pueblo (2026-12-16).
  - El mapa de corregimientos rotula cinco ciudades reconocibles, con Puno (2026-12-16).
  - La bandera de la nave es la Cruz de Borgoña, en rojo bajado.
  - El arma de la amenaza es un látigo, con la flecha del tributo después de la amenaza.
  - No se adelanta la explicación: sin casitas ni polígonos.
- **Mapas:**
  - Corregimientos reales en todo el virreinato.
  - Flandes → Sevilla en mapa.
  - La lámina de la plata es **mina, agricultura y ganado** (vacuno o de llamas, cualquiera). Así respondió Karma al pedir el
    tablero sin corte. La recua de llamas sale.
- **El virrey y la Corona:** se explica cómo ganaban, con el texto aprobado en V4e. Sale «Pero en el camino…».
- **Flujo de la voz:** cuando cambia el texto, primero el audio y después el video.
- **Finales:** el short termina en lo que les pasó a los personajes (castigo o impunidad), aunque sea triste (2026-12-16).
- **Música:** las pistas de Suno van a la carpeta de Drive de `BIBLIOTECA.md`.
- **Regla de pausas:** el tramo de 39 s sin pausa de 1 s (35,0–74,2 s) se acepta en sh03, **una sola vez**: «No hay problema si
  nos pasa una sola vez».

## Pendientes de control interno (no cambian el video aprobado)

Karma: «es más para un control interno que como para cambiar cosas importantes en el video».

1. **Corregimientos.**
   - La lista es de hacia 1776 (Audiencias de Lima y Charcas; la de Quito no tiene fecha), no de 1696, y se leyó solo en el
     resumen del buscador.
   - Las cabeceras marcadas `verificar` y las coordenadas de los 85 puntos están puestas de memoria (0,1° son 2–5 px).
   - Falta confirmar que Laicacota quedaba en Paucarcolla.
   - Para fijarlo: Lohmann Villena, *El corregidor de indios en el Perú bajo los Austrias* (1957), y Tantaleán (2011, p. 256).
2. **La lámina de la plata.**
   - Falta confirmar el ganado como fuente de los pesos del tributo para fines del XVII y para el sur andino (los casos hallados
     son del XVI y de Collaguas).
   - Falta la fuente de la agricultura, que entra en lugar de la recua (la chacra estaba en curso al escribir esto).
   - Falta confirmar que el sueldo de la mina iba al tributo y el año de los 42 pesos del mitayo (Seminario, p. 395).
3. **Vestuario del virrey:** es un traje genérico de fines del XVII (peluca, golilla), por verificar contra un retrato de época.
4. **Mapas.**
   - El virreinato de 1696 está dibujado con fronteras modernas: falta cotejarlo con un mapa histórico con fuente (Andrien,
     BCRP 2020).
   - En el de Flandes–Sevilla la costa es moderna (el Zuiderzee sale como tierra) y las coordenadas son de referencia general.
5. **La conversión.**
   - Falta confirmar que los 250 000 pesos sean pesos de a ocho y no ensayados. Si fueran ensayados, la cifra sube a unos
     US$ 15 millones.
   - Falta leer la ley y la talla del peso en una fuente numismática.
6. **Otros [VERIFICAR] de la biblia:**
   - el año del título de conde (1668 o 1688);
   - el año del fin de las encomiendas (1718 o 1720);
   - la bandera de una nave concreta de 1696;
   - la fecha del chullo;
   - la licencia vigente de Suno.
7. **Archivos:** confirmar que las tomas de voz de V4–V4e y los WAV de Suno estén en R2 con su manifiesto. En la V4 las tomas
   quedaron en el scratchpad.

## Contradicciones resueltas (Karma, 2026-12-13)

- **Método de los soles:** «hay que quedarnos con la que decimos en el short». Los soles de hoy se calculan como en sh03: el valor
  de la plata al precio de hoy (≈ US$ 9 millones, ≈ S/ 31 millones*, con la nota «valor de su plata al precio de hoy (dic. 2026)»).
  Reemplaza al método por sueldos (1 peso ≈ S/ 100) de `producir-episodio/lecciones.md`.
- **La promesa «Pero en el camino…»:** se quitó de `FLUJO_SHORTS.md`. La herramienta (una promesa antes de la respuesta) sigue
  valiendo, sin ese ejemplo.
