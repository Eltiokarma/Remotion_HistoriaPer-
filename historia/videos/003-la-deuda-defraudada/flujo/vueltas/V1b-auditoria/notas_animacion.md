# Animación · V1b · auditoría conjunta de la fusión (Ep. 3 fusionado)

**Skill:** `diseno-y-animacion`, invocado con la herramienta Skill en esta sesión. Frases textuales:

> «**Anima el cambio que hay que inferir; congela lo que hay que comparar.**» (`diseno-y-animacion`, D «Mover», 1 «¿Se anima?»)

> «Si lo animado representa una cantidad, respeta su matemática: duplicar el radio cuadruplica el área.» (`diseno-y-animacion`, D
> «Mover», 6 «Fidelidad en movimiento»)

**Qué se toma del skill y qué no.** Se toman los oficios del movimiento, la fidelidad (nada deforma un dato, ningún valor intermedio
pasa por dato) y el «congelar para comparar». **No se trasladan** los milisegundos ni las curvas CSS de interfaz (`micro`, `corto`,
`cubic-bezier…`): mandan los cinco pesos de `src/direction/easings.ts` (`solemne`, `pesado`, `natural`, `ligero`, `tenso`) y la voz
(`historia/CLAUDE.md` §4; `canal-historia/movimiento.md`, «Lo que no se toma»).

**Leído:** el encargo; `historia/CLAUDE.md` §3, §4 y §13; `canal-historia/movimiento.md`; `producir-episodio/NIVEL_EP1.md` (A5, A9,
A16, A17 y la lista «nivel Ep. 1»); `producir-episodio/lecciones.md` M1–M19; `guion-fusion-v1.md` (las 15 escenas y sus tablas de
anclas); la biblia («Estructura», «Movimiento»); la tira (`../V1-episodio/tira/tira.md` y `tira.json`, 69 párrafos) con la decisión
de V1 y `estructura.md`. Para el error del prólogo: el commit `e140bf2e` (carrusel de s03 del Prólogo: «Uniones», en
`ESTILO_VIDEO.md` y `revision_gerson_2026-12-09.md` de esa rama; no están en esta) y `gallinazos_2026-12-04.md` con
`gallinazos_transicion.py` (el caso bien hecho: calce afín SIFT + ECC antes de fundir).

**Cómo se lee.** **Medido:** lo que saqué de archivos con un script (tiempos de la tira, horizontes de los fondos, tamaño de las
fuentes). **Observado:** lo que vi en imágenes fijas (los cinco fondos, a 640 px). **Razonado (sin ver):** todo lo que es movimiento.
No hay animatic de esta fusión, así que **ningún juicio de movimiento de esta nota está visto**; se comprueba en V2 con tiras de
cuadros (cuadro 0 incluido) y a tamaño real en cada unión.

---

## 1. Respuesta a la pregunta de puerta (desde Animación)

- **¿El texto de voz es el definitivo para Animación?** **Sí.** Nada de esta nota obliga a regrabar. Lo que el movimiento necesita
  vive en los respiros de montaje (imagen sin voz que se agrega al cortar) y en las tablas de anclas, no en la voz. Los recorridos ya
  tienen su respiro en el guion: Lima–Londres +4 s (s07 ¶2), el lavado y el cuervo +4 s (s09 ¶3), la fila de gallinazos +6 s
  (s05 ¶4), los dos silencios de 2 s.
- **Uniones que piden cuidado de paneo:** las 7 de la tabla del §3 marcadas «armada» o «tapada». La más delicada es **la postal
  del Támesis que se vuelve mapa** (s06 ¶6 → s07), porque junta una vista en perspectiva con un mapa plano: es el mismo caso que los
  edificios fantasma del prólogo.
- **Lo que fal.ai tiene que traer para que esas uniones se puedan armar** está en el §5 (condiciones de encuadre, no estilo).

---

## 2. Notas (una por línea; prioridad: verdad > emoción > historia > ritmo > imagen > adorno)

| # | Lugar | Qué pasa · qué propongo | A quién afecta | Prioridad | ¿Bloquea? · regla | Base |
|---|---|---|---|---|---|---|
| A1 | s08, fila «tras dos millones en bonos, sin voz» | El vale «se detiene **a un cuarto** del camino» mientras el bono llega entero. Si la distancia representa el valor, el vale tiene que parar **al 40 %** (vales a «alrededor del 40 por ciento», n. 143), no al 25 %. Propongo: el camino es la escala, con marcas tenues en 0, 40 y 100, y el vale frena `pesado` **sin pasarse** en el 40 | Pantalla, Enseñar, Constructor | **Verdad** | **Sí**, para el animatic de V2 (no para la voz) · CLAUDE §4 («nunca en barras o puntos de datos»); skill D6 (cantidad con su matemática) | Razonado sobre el guion |
| A2 | s08 ¶1, balanzas 400 / 1000 | El plato o la aguja de cada balanza es un dato: baja con `pesado` y **llega sin rebote** (un sobrepaso mostraría 430 o 1050 por un instante). Lo físico es el papel que cae al plato: ese sí con `impacto` de pila de papel (0,025) y su sombra de contacto. Las dos balanzas se mueven **juntas** (mismo instante, misma pregunta) y después quedan quietas los 6 s del respiro: se comparan | Constructor, Imagen (lote A, vector) | Verdad | Sí para V2 · skill D6; CLAUDE §4 | Razonado |
| A3 | Toda pila de vales (s01 ¶3, s06 ¶2 y ¶5, s09 ¶1, s13 ¶1, s14 ¶4, s15 ¶2) | La pila es una barra: su altura es la cantidad (5 contra 24 = 4,8 veces; 25 contra 50 = 2 veces). **Nunca se aplasta ni se estira**, tampoco cuando «la ley de 1857 cae sobre la pila» en s14 ¶4: el golpe lo dan el sonido, la sombra y el polvo, y la hoja de ley se asienta con `asienta` (papel suelto, no se aplasta). Si una pila crece, crece por fajos que caen (el fajo sí con 0,025), y la cifra final se ve antes o a la vez, nunca subiendo desde cero | Constructor | Verdad | Sí para V2 · CLAUDE §4 («el área no cambia», «nunca en barras») | Razonado |
| A4 | s05 ¶4–¶5, el grabado | El guion pide «la cámara recorre la fila de gallinazos hasta el cigarro» (6 s sin voz), pero V1 decidió el grabado **clavado en el corcho a ≤ 45 % y el cigarro en recuadro** (s05 baja de pico). Propongo: **cámara quieta**, y lo que viaja es el recuadro (una lupa con borde de papel) por la fila de gallinazos, `natural` en tirones que se pisan, hasta asentarse `solemne` en el cigarro cuando entra la voz. Los clips de `gallinazos_2026-12-04.md` (8 s + 15 s a pantalla completa) no caben en ese plano: se usa la readaptación fija dentro del marco | Dirección (confirma), Constructor, Sonido (la voz entra al asentarse) | Emoción | No · CLAUDE §4 («si los elementos se mueven, la cámara quieta») | Razonado; decisión de V1 leída |
| A5 | s06 ¶6 → s07 ¶1–¶3, la postal | La tabla de anclas pone «la postal del Támesis se vuelve mapa» en ¶3 («Desde mil ochocientos cuarenta y nueve»), pero la tira ya muestra la ruta sobre el mapa en ¶2 («con dos encargos»). Dos entradas al mismo mapa rompen M4 («abre con el mapa, ubica y entra una sola vez»). Propongo: la postal se vuelve mapa **al empezar ¶2** («Echenique lo envió a Londres»), una sola vez, y ¶3 queda en el mapa ya abierto. Cómo se arma la unión: §3, U6 | Dirección, Texto (solo la tabla de anclas, no la voz), Pantalla | Historia | No para la voz; sí para V2 · lecciones M4 | Razonado |
| A6 | s07–s09, fondo del acto III | V1 aceptó s08–s09 sobre el mapa del Atlántico atenuado, pero la tira las dibuja sobre la Mesa. Para Animación es mejor: **quita dos uniones** (mapa → Mesa y Mesa → corcho pasa a mapa → corcho) y deja la ruta visible para que el lavado tenga dirección (vale entra por la izquierda, Lima; bono sale por la derecha, Londres). El atenuado del mapa es un cambio de luz (`pesado`, 0,9 s), no un fundido a otra imagen | Constructor, Pantalla | Imagen | No · biblia, registro 2026-12-12 | Observado en la tira |
| A7 | s07 ¶2, fondo `fondo-mapa-ruta-1825.jpg` | El fondo mide 3840 × 2160 y muestra de América a Gran Bretaña. Encuadrar Lima a más de 2× recorta menos de 1920 px de la fuente y pixela. Regla para todo el episodio: **ninguna cámara recorta menos de 1920 × 1080 px de su fuente**. La ruta punteada del fondo baja por el cabo de Hornos: si para 1853 no se avala (o se prefiere el istmo), lo decide Escribano o Imagen; el movimiento sigue la línea que quede | Constructor, Imagen, Escribano | Verdad (la ruta) · imagen (el zoom) | No | **Medido** (tamaño); observado (ruta) |
| A8 | s02 ¶3–¶4 y s14 ¶2, los dos fondos de Chincha | `fondo-chincha-limpio` (s02) y `fondo-chincha-plano` (s14) son dos vistas distintas: horizonte a ≈ 31 % y ≈ 27 % del alto (medido por el salto de luz cielo–mar; ≈ 80 px de diferencia a 2160), una a ras de acantilado y otra aérea. **Nunca se funden ni se panea de una a otra**: sería el acantilado doble del prólogo. No son vecinas (12 min de distancia), así que basta con no unirlas. En s14 ¶2 los barcos de guerra (boceto, lote B) se generan **como edición de la misma placa** (`fondo-chincha-plano` de referencia), no como recortes pegados: así la línea de flotación cae en el mar de esa placa, a su escala | Imagen (fal.ai), Constructor | Imagen | No · lección del prólogo (encargo) | **Medido** (horizontes, aproximado) y observado |
| A9 | s02 ¶4, el trabajo en las islas | Las figuras (pala, carga, embarque) sobre `fondo-chincha-limpio`: los pies en el plano del suelo, más chicas cuanto más cerca del horizonte, y el barco con su flotación en la línea del mar. El guion ya pide «cámara quieta»: bien; mientras los ciclos se mueven, la cámara no (M8). El mar y las nubes viven (M2) | Constructor | Imagen | No | Observado (fondo) |
| A10 | s14 ¶4, el golpe y el silencio de 2 s | El único movimiento grande del episodio y la única excepción de §4 (exageración): **el rojo del corrector se borra**. Propongo que se des-dibuje **al revés de como se trazó** (el trazo se recoge desde su punta, `tenso`, ≈ 0,6 s), para que se lea como «se deshace lo hecho», no como un fundido. Después, el sello `ABSUELTO` cae desde arriba, hacia la cámara: **no se deforma**; se pasa apenas de tamaño y vuelve (CLAUDE §4). Los 2 s de silencio son **congelación total**: sin deriva de cámara (M7 apagada), sin fondo vivo (M2 apagada), sin partículas. Así se distingue del silencio de s04, que conserva el ambiente **y una deriva lenta** sobre los 948 500 | Sonido (golpe en el cuadro de contacto), Constructor, Estructura | Emoción | No · biblia «Movimiento» (se congela) | Razonado |
| A11 | s14, la sorpresa del gato | Corte seco de ida y vuelta, sobre ocre plano: es la excepción de movimiento declarada y la única unión del episodio que **salta a propósito**. Dentro del cameo vale el carácter (rebote, exageración de mascota); fuera, nada. El corte de vuelta cae en el cuadro exacto en que vuelve la voz del eco | Constructor, Sonido | Emoción | No | Razonado |
| A12 | Cámara quieta ≥ 20 % (CLAUDE §4 y §13) | Propongo 21 párrafos de **plano fijo sin deriva** (lista en el §4): suman **374,8 s**, el **27,6 %** de los 1359 s de la tira. Ojo: la tira suma 22:39 porque agrega los respiros encima de los 0,478 s por palabra, que ya los suponen (el guion estima ≈ 19:20); medido contra 1160 s, el mismo plan da ≈ 32 %. La deriva lenta de M7 **cuenta como movimiento** para esta cuenta (decisión razonada; si Dirección la cuenta como quieta, el margen crece) | Constructor, Dirección | Ritmo | No; se mide en V2 con la toma · CLAUDE §13 | **Medido** sobre la tira |
| A13 | Recorridos (biblia: riel 1850–1857, Lima–Londres, riel a 1869) | Cumplen §4 «el movimiento guía» si llevan **camino visible, destino que brilla antes de llegar y apertura al llegar**. Detalle por recorrido en el §4. Falta un cuarto recorrido que el guion ya insinúa y no está declarado: **el vale como objeto único** que cruza s02 (nace), s06 ¶6 (sale de la pila), s07–s09 (cruza el Atlántico y se canjea) y s14 ¶1 (endosado). Si es el mismo recorte con la misma esquina doblada, la cadena se ve sin rótulo | Enseñar, Imagen, Constructor | Historia | No | Razonado |
| A14 | s09 ¶3, el flujo del lavado | «Por un lado entraban vales, por el otro salían bonos»: un flujo de pocos papeles (5–7), cada uno con su retraso **decreciente y desparejo** (prohibido el escalonado parejo), `natural`. La mancha roja **desaparece en el punto del sello**, de golpe, no a lo largo del camino: el canje es un acto legal en un instante. El número de papeles es ilustrativo y no se rotula como cantidad | Constructor, Pantalla | Verdad | No · `movimiento.md` §3; skill D6 | Razonado |
| A15 | s11 ¶1, «la foto de Castilla se vuelve mapa del Perú con manchas de tinta» | Una foto no se transforma en un mapa por fundido (geometrías distintas → fantasma). Propongo: el medallón queda clavado; el mapa del Perú entra al lado como pieza (`cae`) y las manchas de tinta se extienden sobre él (lo procedural: directo, `azar()` con semilla). No hay mapa del Perú en la tira de s11 (sin ver si existe en R2) | Imagen, Constructor | Imagen | No | Razonado |
| A16 | Corcho de varias hojas | `TableroCorcho` estira **una** textura de 1920 px con `objectFit: cover` sobre todo el tablero. Si el tablero mide varias hojas de ancho, la veta se agranda tantas veces como hojas y el paso de hoja puede leerse como un zoom. La alisan el desenfoque y `lectura: 'todo'`, así que puede no notarse | Constructor; Imagen si hace falta una textura de corcho más ancha | Imagen | No · **sin ver** | Leído en `src/components/expediente/Corcho.tsx` |
| A17 | Arranque de cada escena (toma nueva de voz) | Ninguna toma que abra escena lleva `anticipa` con `en` < 0,45 s: el retroceso empieza antes del cuadro 0 y el corte salta (M11, ≈ 225 px medidos en el Ep. 2). Las uniones entre escenas son de imagen; el audio entra con J/L (CLAUDE §13) | Constructor | Ritmo | Sí cuando haya cómo medirlo · lecciones M11 | Leído (lección) |

---

## 3. Regla de transiciones del episodio (para no repetir el prólogo)

**Qué pasó en el prólogo.** En el carrusel de s03 y en la calle de Lima de s04, imágenes vecinas con horizonte, bordes y punto de
fuga distintos se pisaron o se fundieron **mientras la cámara se movía**. En la zona pisada se veían las dos a la vez: edificios
fantasma, gente translúcida, dos rejas, dos horizontes, acantilados dobles. El arreglo de entonces (pisar 150 px con borde
difuminado, recortar el tramo que repetía la reja) redujo el daño pero dejó «los pies de algunas figuras del borde que se funden
unos 0,3 s al pasar». La causa no es el fundido: es **fundir dos geometrías que no coinciden**. Lo bien hecho está en el mismo
episodio: la transición de los gallinazos calzó primero la litografía sobre la readaptación (afín SIFT + ECC, correlación 0,92) y
recién después fundió.

**La regla (vale para todo el Ep. 3 fusionado):**

1. **Superficies planas sin perspectiva** (corcho, papel, pizarra, Mesa vista desde arriba, mapa): entre ellas se puede fundir.
   Fundido corto de 6–8 cuadros (M13) o el empalme propio del canal (barrida de acta de 12–15 cuadros, `pesado`).
2. **Una imagen con perspectiva** (paisaje, postal, grabado, barco en el mar) **nunca se funde ni se panea contra otra imagen con
   perspectiva o contra un plano**, salvo que se calce antes. Hay tres salidas, en este orden de preferencia:
   - **Corte seco en un golpe de la voz** (una palabra que nombra el lugar nuevo, o la pausa después). Es la salida por defecto: no
     deja nada a medias.
   - **Movimiento que tapa la unión:** la cámara empuja hasta que **una sola zona lisa** llena el cuadro (cielo, papel, el plano de
     un objeto), se corta ahí, en la zona donde más se parecen, y del otro lado se abre desde una zona igual de lisa y del mismo
     tono. O un objeto que cruza delante (el cuervo, un papel que cae) y tapa 3–5 cuadros. El tramo rápido lleva desenfoque de
     movimiento suave **solo mientras la velocidad de pantalla es alta** (los 4–8 cuadros alrededor del corte), nunca en el plano
     quieto. Entrada `tenso` hacia el corte, salida `pesado`.
   - **Paneo armado entre imágenes vecinas** (solo si el guion necesita ver el paso, M5): antes de montar, se calza la segunda
     imagen sobre la primera (homografía con SIFT/RANSAC y ajuste ECC, como `gallinazos_transicion.py`) hasta que horizonte,
     bordes y punto de fuga coincidan; la unión va por la franja donde más se parecen (la de menor diferencia, medida); los cuadros
     intermedios llevan desenfoque de movimiento suave en el sentido del paneo. Si después del calce la diferencia en la franja
     sigue alta, no se panea: se vuelve a corte seco.
3. **Velocidad de un paneo largo:** la del carrusel aceptado del prólogo, ≈ 520 px/s de media en pantalla, con pico ≈ 860 (contra
   1450 px/s del rechazado). Un `solemne` único pasa por el doble de la media a mitad de camino; para un viaje largo, tirones
   `natural` que se pisan y un `solemne` que asienta (se simula antes con `easings.ts`).
4. **Nunca un fundido cruzado completo entre dos fotos mientras la cámara se mueve.** Si hay que cambiar de imagen con la cámara
   en marcha, se corta tapado (regla 2).
5. **Se revisa a tamaño real**, cuadro por cuadro en la unión (no en la hoja de contactos), con la diferencia media entre el último
   cuadro de un lado y el primero del otro (en el prólogo, 5,8–8,4 niveles contra 1,4 entre cuadros seguidos).

**Las uniones de este episodio** (de la tira; s08–s09 ya sobre el mapa, por A6):

| U | Dónde | De → a | Tipo | Cómo se arma | Base |
|---|---|---|---|---|---|
| U1 | s01 ¶6 → s02 ¶1, «no era un préstamo nuevo» | corcho → Mesa | **Tapada** (corte por forma) | El guion pide «la cámara entra en la pila de 1852, que se vuelve la Mesa». Empuje `pesado` hasta que **un solo vale** llena el cuadro; corte sobre ese vale; del otro lado el mismo vale, del mismo tamaño y en el mismo lugar, ya sobre la Mesa, y la cámara se abre. No se funde la pila con la Mesa (la pila se ve de frente y la Mesa desde arriba) | Razonado |
| U2 | s02 ¶2 → ¶3, «Hasta que llegó el guano» | Mesa → Chincha | **Corte seco** | En la pausa de 0,4 s después de «guano». Interior plano contra paisaje con horizonte: no hay zona parecida. Si entra el mapa Pisco–Chincha que pide la tabla, el orden es Mesa → mapa (fundido, dos planos) → empuje a las islas hasta el mar liso → corte → paisaje | Observado (fondos) |
| U3 | s02 ¶4 → ¶5 | Chincha → corcho (saco de guano) | **Corte seco** por forma | Último cuadro: un saco cargándose; primero del otro lado: el saco abierto en el corcho, en el mismo tercio | Razonado |
| U4 | corcho ↔ papel (s03 ¶1, s03 ¶4, s04 ¶2, s06 ¶3–¶4) | planos | **Fundido** 6–8 cuadros o barrida de acta | Superficies sin perspectiva (regla 1). La palabra del episodio (s06 ¶3) entra y sale con fundido; nada la mueve mientras se lee | Razonado |
| U5 | dentro del corcho, de hoja a hoja | un solo tablero | **Paneo** sin unión | Un solo mundo: no hay costura de imágenes. Las piezas quietas mientras la cámara pasa (M8); ninguna pieza bajo el riel al llegar (A17 del Ep. 1). Ver A16 | Leído (`Corcho.tsx`) |
| U6 | s06 ¶6 → s07 ¶2, la postal del Támesis se vuelve mapa | postal (perspectiva) → mapa (plano) | **Tapada** | La unión más delicada. La postal está clavada en el corcho; la cámara empuja `pesado` hacia **su cielo** hasta que el cielo llena el cuadro; corte en ese cielo; del otro lado, el **papel vacío del mapa** (el océano, sin líneas de rumbo cerca), del mismo tono; la cámara se abre `pesado` hasta Lima. Para que se pueda: la postal se genera con cielo liso en el tercio de arriba y del tono del papel del mapa (§5). Si en V2 la diferencia en el corte se ve, salida de reserva: corte seco en «Echenique lo envió a Londres». **Nunca** fundir la postal con el mapa: los edificios de Londres quedarían flotando sobre el océano | Observado (mapa); razonado |
| U7 | s07 ¶1 (corcho) → ¶2 (mapa) | — | Desaparece | Con A5, la postal es el puente: corcho → postal → mapa es una sola entrada | Razonado |
| U8 | s09 ¶3 → s10 ¶1, después del cuervo | mapa → corcho | **Tapada** (objeto que cruza) | El cuervo se lleva la moneda y sale volando hacia la cámara; su ala tapa 3–5 cuadros; detrás, el corcho de Lima. Vuelve el espacio cerrado (progresión 1 de la biblia) | Razonado |
| U9 | s11 → s12 y s12 → s13 | corcho ↔ Mesa | **Corte seco** al cambio de escena | Toma nueva; audio J/L; sin `anticipa` al arranque (A17) | Razonado |
| U10 | s13 → s14 ¶1 → ¶2 → ¶3 | corcho → Mesa → Chincha plano → corcho | **Cortes secos** | Tres cambios en ≈ 70 s. En «Barcos de guerra» (o en la pausa de 0,5 s anterior) a la placa de las islas; de vuelta al corcho en «Elías, que se oponía». Ningún paneo contra la placa de Chincha (A8) | Observado (fondos) |
| U11 | s14, la sorpresa del gato | corcho → ocre plano → corcho | **Corte seco** de ida y vuelta | Excepción declarada (A11) | Biblia |
| U12 | s15 ¶5 → tarjeta | corcho → negro | Las pruebas de imprenta se cierran sobre el corcho y tapan; después, fondo negro (M17) | Razonado |

**Conteo:** 4 cortes secos de tipo U2/U3/U9/U10 (siete cortes en total con sus variantes), 4 uniones tapadas (U1, U6, U8, U12), los
fundidos entre planos y **ningún paneo entre imágenes vecinas con perspectiva**. Si V2 necesita uno (por ejemplo, un travelling por
las islas con cuadros intermedios), se arma con la regla 2, tercera salida, y se revisa a tamaño real antes de darlo por bueno. Las
transiciones no se repiten tres veces seguidas (M14): corte, tapada, fundido y barrida se alternan en ese orden aproximado.

---

## 4. Plan de movimiento por escena

Una fila por escena: qué se mueve (protagonista), con qué peso, qué se queda quieto y por qué se mueve la cámara (el motivo va a
`"camara"` en `escenas.json`). **Q** = párrafo de plano fijo sin deriva (los 21 que suman el 27,6 %). Todo razonado.

| Escena | Protagonista y peso | Cámara (motivo) | Quieto | Q |
|---|---|---|---|---|
| s01 Fuera de plazo (4) | El sello `APROBADO` cae desde arriba hacia la cámara: sin deformar, se pasa y vuelve; golpe con el cuadro de contacto. Las dos pilas aparecen **juntas** y ya enteras (se comparan) | Riel de 1850 a 1852, `solemne` (recorrido 1, abajo) en ¶1; quieta en ¶2–¶3 y ¶5 | La pregunta en la pizarrita, las pilas durante los 6,5 s | ¶2, ¶3, ¶5 |
| s02 Papeles viejos (3) | ¶2: el ganado sale caminando (ciclo) y queda el papel. ¶5: los folios pasan de gris a ocre **de a uno, con retrasos desparejos** (`ligero`) junto al saco que brilla | U1 (empuje `pesado` a la pila); ¶3 quieta sobre el paisaje (el mar vive) | ¶4 figuras en ciclo con cámara quieta; ¶7 el reloj | ¶4, ¶7 |
| s03 Los dos huecos (2) | ¶1 el circuito préstamo → pago → confianza se cierra (`natural`, una sola vez); ¶3 las cuatro manos en escalera, **en serie con solape de 1–2 cuadros** (cada una espera a la anterior: el orden es la causa) | ¶3 la cámara baja la escalera con `pesado` siguiendo el papel (motivo: el traspaso); ¶5 se abre al corcho del acto I | La definición en la pizarra (¶4) | ¶1, ¶4 |
| s04 El expediente de Novoa (4) | ¶4 la cifra 948 500 entra al hueco del sello con `solemne` y queda | ¶3 la silueta del gancho recibe cara: va hacia lo que se nombra (M18), `natural` | ¶2 el renglón de las quinientas personas, solo; ¶4 el silencio con deriva lenta (se distingue del de s14, A10) | ¶2, ¶4 |
| s05 «Me los firmara de preferencia» (3) | ¶2 una flecha de favor de La Fuente a Mendiburu (`arco()`), un solo fragmento subrayado; ¶4–¶5 la lupa por los gallinazos (A4) | Quieta en ¶3–¶5 | Las dos cartas lado a lado (¶3: se comparan) | ¶3, ¶4 |
| s06 Los consolidados (3) | ¶2 la regla de cien casillas se llena hasta 16 **sin pasarse**; ¶6 un vale sale de la pila (`anticipa` corto, `natural`) hacia el borde donde asoma la postal | ¶5 «La cámara se abre» (guion): `pesado`, motivo: juntar pila, regla y acta | ¶3 la palabra del episodio, a pantalla completa, **inmóvil** mientras se lee; ¶4 el grabado con su pie | ¶3, ¶4 |
| s07 Hacia Londres (2) | ¶2 los dos sobres viajan por la ruta (recorrido 2); el segundo, subrayado en rojo después de llegar | U6 y el recorrido Lima–Londres | ¶3 vale y bono **quietos** uno junto al otro los 5 s (se comparan) | ¶3 |
| s08 Un vale de mil pesos (4) | ¶1 las balanzas (A2); el vale bajo el sello de lacre y sale bono (el canje como instante); ¶2 los dos fajos, **idénticos y juntos**, y el arco ocre del canje, trazado una vez con `solemne` | Quieta en ¶1; ¶2 un empuje leve a la cartulina de Hegan al nombrarlo (M18) | Las balanzas durante el respiro de 6 s | ¶1 |
| s09 El lavado (3) | ¶1 la línea `FIRMA DEL CONTRATO` cae (`tenso` hacia el golpe) y el corrector rodea en ocre la mitad (trazo `natural`); ¶3 el flujo (A14) y el cuervo (carácter, el único rebote del acto) | ¶1 se abre a la pila entera | ¶2 `6 %` y `4,5 %`, quietos; la carpeta `INVESTIGACIÓN` se cierra y queda | ¶2 |
| s10 La denuncia (3) | ¶1 el recorte de *El Comercio* sale de Elías con la flecha de denuncia; ¶2 la flecha de castigo **cae** (`tenso`) y golpea: `LO APRESA` | Quieta salvo ir a las dos notas de ¶3 (M18) | ¶4 el borde del libro de pagos, ilegible | — |
| s11 Cae Echenique (2) | ¶1 dos flechas a la misma altura, **juntas**; Echenique se tuerce (`pesado`, se pasa y vuelve: es un papel colgado, no un dato) | ¶1 hacia Castilla al nombrarlo | ¶3 el decreto de Huancayo | ¶3 |
| s12 La lista de pagos (4) | ¶1 el renglón de Elías se encierra en rojo (el trazo del corrector, `natural`, ≈ 1 s) | ¶1 la cámara baja por el libro de pagos renglón a renglón y **frena** en Elías (`pesado`; motivo: buscar el nombre) | ¶3 la yuxtaposición: recorte de 1853 y libro de 1855 con la foto entre los dos, **inmóvil** (es la imagen del episodio: se compara) | ¶3 |
| s13 La junta (3) | ¶1 la marca roja de la junta cubre más de la mitad, cruzando la ocre de s09 sin coincidir; ¶2 las tres fotos se tuercen con retrasos desparejos | ¶1 se abre a la pila con todo el rojo acumulado | — | — |
| s14 Tabla rasa (5) | ¶4 el rojo se borra y cae `ABSUELTO` (A10); ¶5 con cada frase brilla una pieza ya escrita (luz de foco M9: entra 0,7 s `pesado`, sale 0,9 s `solemne`) | ¶1 el vale endosado pasa de mano en mano (la cámara lo sigue); ¶4 **cerrado a sangre y quieto** | Los 2 s del silencio, total | ¶4 |
| s15 El viejo consolidado (2) | ¶3 el riel se estira hasta 1869 (recorrido 3); ¶4 la lista de Dreyfus renglón por renglón y el corrector subraya a González (el único rojo del cierre) | ¶3 la cámara sigue el hilo de la ley de 1857 hacia la derecha | ¶1 las dos actas y la pizarra; ¶2 las dos pilas, 25 y 50, quietas los 7 s | ¶1, ¶2 |

**Nunca todo a la vez (revisión de los planos cargados):** s03 ¶3 (cuatro manos: en serie, cámara siguiendo solo el papel), s09 ¶3
(flujo + cuervo: el cuervo entra cuando el flujo termina), s14 ¶5 (las piezas brillan una por una, la cámara quieta), s15 ¶4 (la lista
se escribe con la cámara quieta; el subrayado llega cuando la lista terminó). En cada uno, si la cámara se mueve, las piezas quietas.

**Recorridos** (CLAUDE §4, «el movimiento guía»):

1. **Riel de 1850 a 1857** (s01 y a lo largo del episodio): el cursor va al año que dice la voz con `solemne`; los años recorridos se
   encienden en ocre, lo que falta queda punteado; un tic por año que pasa (Sonido). Al llegar a 1857 en s14, el riel no se mueve: el
   golpe está en la pila.
2. **Lima–Londres** (s07 ¶2): mientras la voz cuenta los encargos, cámara **quieta** sobre Lima (≤ 2× de la fuente, A7) con la foto
   de Mendiburu y las dos tiras. En la pausa de 1,2 s + el respiro de 4 s (≈ 5 s, «el viaje ocupa la pausa»), los dos sobres salen
   con `anticipa` y viajan por la línea punteada; la cámara los sigue y se abre con `pesado` hasta mostrar el Atlántico entero;
   Londres brilla desde que arrancan; un golpe de papel al llegar. A ≈ 520 px/s de media en pantalla el viaje cabe en ≈ 5 s si se hace
   con la cámara abriéndose (la ruta, a escala del mapa entero, mide ≈ 2500–3000 px de pantalla; sin ver: se mide en V2). Al llegar,
   el mapa entero queda quieto: el viaje queda como mapa.
3. **El canje** (s08): no es un viaje de cámara; es un arco ocre entre los dos fajos que se traza una vez (`solemne`) y queda.
   El bono que «viaja entero a Lima» y el vale que se detiene al 40 % (A1) van por ese arco, juntos.
4. **El lavado** (s09 ¶3): sobre la ruta del Atlántico, de izquierda (Lima) a derecha (Londres), A14.
5. **La pila** (I a V): no se mueve; lo que cambia es la tinta encima (subrayado de 24, sello, ocre de la mitad, marca de la junta) y
   en s14 la tinta se va. Cada marca se traza, nunca aparece de golpe (M1), y nunca deforma la pila (A3).
6. **Riel a 1869** (s15 ¶3): el riel se estira hacia la derecha con `pesado`; la cámara sigue el hilo y, al llegar a 1869, se abre
   para que se vean juntos 1857 y 1869.

**Comprimir y estirar, solo donde corresponde:** fajos de vales y folios que caen sobre una superficie vista de costado (0,025, pila de
papel), cartulinas y actas que se clavan (0,035), libros y carpetas (0,05). **Nunca:** las pilas (son barras), las balanzas y sus
agujas, la regla de 16, las cifras, los rótulos, el riel, la cámara. Los sellos (`APROBADO`, `CONTINÚA`, `ABSUELTO`) caen hacia la
cámara: sin deformar, se pasan y vuelven. Los pesos: `solemne` para fechas, cifras clave y el sello del golpe; `pesado` para mapas,
la cámara y bloques grandes; `tenso` para lo que cae hacia un golpe (la flecha de castigo, la línea del contrato, el rojo que se
recoge); `ligero` para acentos (folios que cambian de color, chinches); `natural` para aparecer y desvanecerse. Si casi todo sale
`natural`, el episodio suena a plantilla (CLAUDE §4).

---

## 5. Lo que fal.ai tiene que traer para que el movimiento funcione

No son decisiones de estilo (eso es de Imagen); son condiciones para que las uniones y los recorridos se puedan armar.

| Pieza | Condición de movimiento |
|---|---|
| Postal del Támesis hacia 1853 (s06 ¶6, lote B) | 16:9, a 4K o más; **cielo liso en el tercio de arriba**, del tono del papel del mapa (para U6: se mide la diferencia de color entre el cielo de la postal y el océano del mapa en el recorte del corte); horizonte en el tercio, no al centro |
| Barcos de guerra de 1857 (s14 ¶2, lote B) | **Edición de `fondo-chincha-plano.jpg`** con la placa como referencia, no recortes sobre otra luz; la flotación en el mar de esa placa (A8) |
| Mapa del Perú para la guerra civil (s11 ¶1), si no existe | Plano, sin perspectiva, con margen de papel para que las manchas de tinta tengan dónde extenderse (A15) |
| Corcho más ancho (solo si A16 se confirma) | Textura continua del ancho del tablero, sin costura repetida |
| Toda imagen que reciba empuje o paneo | Al menos 2× el área que se ve en pantalla en el encuadre más cerrado (A7) |

---

## 6. Checklist de `historia/CLAUDE.md` §13 y «nivel Ep. 1» (lo que toca a Animación)

| Punto | Estado sobre guion y tira |
|---|---|
| Toda cámara en movimiento tiene `motivo` | Propuesto en el §4; se escribe en `escenas.json` en V2 |
| ≥ 20 % del tiempo con cámara quieta | Plan: 27,6 % sobre la tira (≈ 32 % sobre la estimación del guion); se mide con la toma |
| No hay tres planos seguidos de duración similar | No es de esta silla; la tira tiene tríos parejos posibles (s04 ¶3–¶5: 21,6 · 17,8 · 19,3 s) que `npm run validar` dirá con la toma |
| La curva sube hacia el clímax | El movimiento la acompaña: la única exageración y la única congelación total van en s14 (A10) |
| Las transformaciones tienen cuadros generados y fundidos (A9 del Ep. 1) | Aplica al vale que se vuelve bono (s08) si se hace como transformación: o cuadros intermedios del mismo encuadre, o el sello que tapa el instante del canje (propuesto lo segundo: más barato y más fiel) |
| Ninguna pieza del corcho bajo el riel | Se mide en V2 con `scripts/riel_bajo_mide.py` en cada llegada de cámara |
| Nada aparece ni desaparece de golpe (M1) | El plan traza, cae o funde todo; los únicos golpes secos son los cortes de U2, U3, U9, U10 y el gato |

---

## 7. Lo que no pude comprobar

- **Ningún movimiento está visto:** no hay animatic de la fusión. Todo el §4 es razonado.
- Las velocidades de los recorridos son estimaciones sobre el tamaño de los fondos, no medidas en un render.
- Los horizontes de Chincha se midieron por el salto de luz en una franja (aproximado, ± 2 %).
- Si existe en R2 un mapa del Perú para s11 y cómo se ve la textura del corcho en un tablero de varias hojas (A16).
- El desenfoque de movimiento no está en el repo (no hay `@remotion/motion-blur`); se puede hacer con un desenfoque direccional
  proporcional a `velocidad()` de `anim.ts`. Lo decide el Constructor.
