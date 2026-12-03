# La deuda defraudada · Plan de música, efectos y ambientes

Bloque E · Guion v4 · 3 de diciembre de 2026

La apertura queda con el peso del papel. La costa entra por primera vez en Chincha. En el centro del episodio, dos segundos vacíos separan el valor aprobado de lo que ocurrió con Novoa. La primera quena se oye en el negro, después de la pregunta a Londres.

Las ocho tomas suman **15 min 22 s**. Los tiempos de las tablas son locales a la escena propuesta e incluyen los respiros de montaje. Cada ancla tiene en el archivo de datos la frase literal y su tiempo en el MP3 original. Las filas se pueden mover con esas palabras si cambia la imagen. La duración prevista con respiros y tarjeta es **15:52,615**. [Guion v4](guion-v4.md) · [Voz medida](narracion_tiempos.json) · [Plan exacto y banco de audio](sonido_v4.json) · [Prompts para Suno](musica_suno_v4.md)

## Criterios de mezcla

La auditoría del episodio 1 encontró 88 subidas de música de al menos 8 dB, algunas al abrirse pausas de un segundo. Aquí la música solo sube en los respiros marcados como protagonistas. Bajo voz, situarla entre 20 y 22 dB por debajo del narrador. En primer plano, entre 8 y 10 dB por debajo de la referencia de voz. Sostener la reducción durante la frase y sus pausas cortas. Abrir en 0,5–1 s únicamente cuando hay al menos 1,5 s y la tabla pide el cambio. Estos niveles son objetivos de montaje con los WAV de Suno. [Auditoría del episodio 1, §§3–4](../005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md)

La narración aprobada está a −16 LUFS. La mesa queda a −45 LUFS. En Chincha, la costa llega a −30 LUFS sin voz y baja otros 8 dB al entrar la narración. Los ambientes tienen fundidos cruzados. Usar al menos seis cuadros a 30 fps para las entradas o salidas de capas largas. En los contactos cortos se conserva el ataque acústico y se suavizan los bordes del recorte. El reloj y la madera musical se alternan. El cierre y las cifras tienen prioridad sobre los pasos y las hojas. [Reglas de sonido del canal](../../CLAUDE.md)

Cada escena parte con la música ausente fuera de las entradas indicadas. Los efectos y ambientes que figuran a continuación son archivos generados en Higgsfield con Mirelo. Al recibir los WAV de Suno se registrarán la toma elegida, la fecha, su enlace y el plan de la cuenta con el que se generó.

## s00 · Una deuda que casi se quintuplicó

La pregunta y el peso de la segunda pila abren el episodio. La diferencia entre cinco y veinticuatro millones se entiende con la voz y un único golpe.

Voz **0:41,705** · Escena propuesta **0:42,09** · Inicio en el episodio **0:00**.

**Música ausente durante toda la escena.**

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 0:42,09 | Aire leve y constante alrededor de la voz y los papeles. |
| [folio-abre](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/folio-abre.mp3) | 0:00 → 0:00,56 | Las pruebas se abren con la pregunta. Acento tenue bajo la primera sílaba. |
| [pila-vales](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/pila-vales.mp3) | 0:17,68 → 0:18,02 | Un golpe grave cuando se asienta la segunda pila, en el aire posterior a la cifra. |
| [cuervo-migaja](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/cuervo-migaja.mp3) | 0:40,74 → 0:41,39 | Un contacto de pico al esconder la migaja en el regreso a la mesa. |

**Respiros sobre la toma**

- Tras «La cuenta era casi cinco veces la del año anterior» añadir 0,385 s al aire existente para disponer de 2,0 s. Dejar las dos pilas a igual escala durante dos segundos.

## s01 · Cuándo vale algo un reclamo

La cámara pasa de la mesa a Chincha. El espectador oye el trabajo antes de seguir el dinero de las casas comerciales al tesoro.

Voz **2:51,275** · Escena propuesta **2:52,8** · Inicio en el episodio **0:42,09**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-respiro` · presente | 0:36,12 → 0:52,53 | Hubo comerciantes con mejor suerte. | Piano de salón del primer bloque. La preferencia en el cobro tiene una cara pública elegante. Retirar al acercarse a las islas. |
| `ep3-recorrido` · protagonista | 1:13,005 → 1:15,155 | En las islas hay jornaleros libres, pero también presos, personas esclavizadas e inmigrantes chinos sometidos a trabajo forzoso. | Primer bloque, piano y claves. Un gesto breve en el aire de la cubierta. La pala y el saco llevan el primer movimiento. |
| `ep3-respiro` · presente | 1:24,365 → 1:52,285 | También le adelantaban dinero al gobierno. | Retomar el piano cuando las casas adelantan dinero. Retirar antes de leer la ley y dejar oír las definiciones. |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 0:53,33 | La mesa cede en fundido a la costa. |
| [amb-chincha](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-chincha.mp3) | 0:52,93 → 1:15,905 | El Pacífico se adelanta doce cuadros a la ventana y permanece quince después del regreso. Reducir la cama cuando hablan del trabajo. |
| [pala-chincha](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/pala-chincha.mp3) | 1:02,145 → 1:03,11 | El raspado anticipa «Sacarlo exige muchos brazos». Aislar el golpe en el aire. |
| [saco-cubierta](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/saco-cubierta.mp3) | 1:12,735 → 1:13,405 | Un saco llega a cubierta una vez terminada la frase sobre el trabajo. |
| [folio-abre](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/folio-abre.mp3) | 1:15,025 → 1:15,375 | El papel acerca la escucha al tesoro al volver de Chincha. |
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 1:15,405 → 2:52,8 | El papel de regreso devuelve la perspectiva cercana. |

**Respiros sobre la toma**

- Tras «En las islas hay jornaleros libres, pero también presos, personas esclavizadas e inmigrantes chinos sometidos a trabajo forzoso» añadir 1,155 s al aire existente para disponer de 2,7 s. Después de la descripción del trabajo forzoso, sostener a los trabajadores y la cubierta.
- Tras «Ya se entiende por qué un comprador podía interesarse en esos papeles» añadir 0,37 s al aire existente para disponer de 2,0 s. Leer reclamo, expediente y vale.

## s02 · Las dos decisiones que dejó abiertas la ley

El piano sostiene las preguntas de la ley. Cuando el reclamo pasa por cuatro manos, se oyen tres contactos de papel, de fino a grueso. La definición queda en voz sola sobre la mesa.

Voz **1:52,685** · Escena propuesta **1:54,655** · Inicio en el episodio **3:34,89**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-tension` · presente | 0:16,955 → 1:14,54 | Pero la ley dejó dos preguntas abiertas. | Piano y woodblock muy bajo. La voz cromática descubre que faltaban reglas. Salir para los tres traspasos y la definición. |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 1:54,655 | Aire leve y constante alrededor de la voz y los papeles. |
| [traspaso-vendedor](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/traspaso-vendedor.mp3) | 1:18,505 → 1:18,925 | Del vendedor al comprador, roce fino sobre madera. |
| [traspaso-gestor](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/traspaso-gestor.mp3) | 1:19,725 → 1:19,945 | Del comprador al intermediario, pliegue entre los dedos. |
| [traspaso-funcionario](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/traspaso-funcionario.mp3) | 1:24,865 → 1:25,475 | Del gestor al funcionario, carpeta recibida y quieta. Dejar el circuito a la vista. |

**Respiros sobre la toma**

- Tras «Un funcionario intervenía en la aprobación» añadir 1,97 s al aire existente para disponer de 3,0 s. Ver las cuatro manos una vez que se completa el recorrido.

## s03 · El expediente de Ignacia Novoa

La cifra aprobada interrumpe la música. Después de dos segundos completos, una carta devuelve la escucha a la investigación de Elías. La cantidad que Novoa habría recibido queda en otro plano.

Voz **2:05,305** · Escena propuesta **2:06,92** · Inicio en el episodio **5:29,545**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-golpe` · presente | 0:46,535 → 1:00,63 | El presidente Echenique le dijo en persona a Elías que el plazo para aprobar el reclamo de Novoa ya había vencido. | Cello sobre do. Adelgazar desde «el plazo para aprobar» y terminar el fundido al acabar «en vales». Reservar el pico para el engranaje. |
| `ep3-golpe` · presente | 1:30,52 → 1:45,55 | Queda una pregunta distinta. | Último bloque, cello grave. Volver al abrir la pregunta por lo recibido y salir en «queda abierto». |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 1:00,63 | Cerrar la rampa antes del silencio del vale. |
| [carta-desdobla](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/carta-desdobla.mp3) | 1:02,78 → 1:03,3 | La carta rompe el silencio. El primer crujido cae antes de «¿Qué pasó entre esas dos respuestas?». |
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 1:03,35 → 2:06,92 | La mesa vuelve después del crujido de la carta. |

**Silencio de Novoa.** Desde **1:00,73** hasta **1:02,73** quedan en mudo la música, la mesa y el foley. La voz ya ha terminado «Por novecientos cuarenta y ocho mil quinientos pesos en vales». El siguiente sonido es el pliegue de la carta.

**Respiros sobre la toma**

- Tras «Por novecientos cuarenta y ocho mil quinientos pesos en vales» añadir 0,66 s al aire existente para disponer de 2,72 s. Mantener los dos segundos de silencio y dar a la carta un espacio propio antes de la pregunta.
- Tras «La historia de ese expediente sigue en el próximo episodio» añadir 0,955 s al aire existente para disponer de 2,5 s. Releer pedido, aprobación y recepción probable.

## s04 · Dos cartas al ministro

El roce y el timbre distinguen las dos cartas. Se oye el trazo al terminar la cita. El grabado permanece quieto mientras la voz llega al cigarro.

Voz **2:32,44** · Escena propuesta **2:35,22** · Inicio en el episodio **7:36,465**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-tension` · presente | 0:25,2 → 0:49,865 | Años después, La Fuente volvió al gobierno. | Primer bloque bajo la vuelta de La Fuente al gobierno. Abrir un hueco para leer en voz alta la primera cita. |
| `ep3-tension` · presente | 0:54,83 → 1:07,245 | En junio, La Fuente volvió a escribirle al mismo ministro. | Segundo bloque con pizzicato tenue. Retirar antes de «me pertenecen a mí exclusivamente». |
| `ep3-tension` · presente | 1:35,08 → 2:09,99 | También aparecen los coroneles Felipe Rivas, Pascual Saco y Felipe Coz. | Piano y cuerda grave, sin percusión bajo nombres e importes. El grabado entra con la música ya fuera. |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 2:35,22 | Aire leve y constante alrededor de la voz y los papeles. |
| [carta-desdobla](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/carta-desdobla.mp3) | 0:28,26 → 0:28,99 | Preparar la carta de enero con un pliegue grueso antes de que se lea la fecha. |
| [pluma-firma](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/pluma-firma.mp3) | 0:53,345 → 0:53,915 | Una firma al terminar la primera cita. |
| [hoja-fina](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/hoja-fina.mp3) | 0:54,28 → 0:54,78 | La segunda hoja entra en el aire antes de «En junio». |
| [lapiz-cuervo](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/lapiz-cuervo.mp3) | 1:32,53 → 1:33,2 | El cuervo retira el lápiz en el respiro de las tres etiquetas. |

**Respiros sobre la toma**

- Tras «Son tres cifras con tres significados» añadir 1,375 s al aire existente para disponer de 3,0 s. Volver a las tres etiquetas y dejar al cuervo quitar el lápiz.
- Tras «El grabado se burla de la red que los repartía» añadir 1,405 s al aire existente para disponer de 3,0 s. Volver del cigarro a la estampa completa.

## s05 · Cuánto se reconoció y a quién fue a parar

El reloj mide el apuro de junio y octubre. La música deja espacio para leer las dos escalas y regresa cuando el grupo recibe el nombre de «los consolidados».

Voz **1:59,46** · Escena propuesta **2:02,93** · Inicio en el episodio **10:11,685**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-recorrido` · presente | 0:02,24 → 0:16,18 | En mil ochocientos cincuenta y dos hubo dos fechas límite para aprobar reclamos. | Célula de piano en do dórico. Dejar el tic al reloj real y reservar las claves del arreglo para el respiro. |
| `ep3-recorrido` · protagonista | 0:16,18 → 0:18,33 | Quiroz encontró que los expedientes más fraudulentos se procesaron en los meses anteriores a esos plazos. | El patrón se completa al correr los expedientes hacia el plazo. Cortar a la cuenta con el reloj detenido. |
| `ep3-recorrido` · presente | 1:04,135 → 1:11,195 | A las varias docenas de personas que integraron la red les dieron un nombre en su tiempo. | Volver muy bajo al anunciar el nombre. Abrir la textura cuando termina «los consolidados». |
| `ep3-recorrido` · protagonista | 1:11,195 → 1:13,695 | Les decían los consolidados. | Sostener el nombre durante 2,50 s con el último bloque. Terminar antes del paso de la hoja. |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 2:02,93 | Aire leve y constante alrededor de la voz y los papeles. |
| [reloj-plazos](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/reloj-plazos.mp3) | 0:02,24 → 0:18,54 | Tic de reloj en dos plazos. Cierre con el último tic antes de volver a las pilas. |
| [hoja-fina](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/hoja-fina.mp3) | 1:13,735 → 1:14,235 | Una sola hoja después de los 2,50 s de la palabra del episodio. |

**Respiros sobre la toma**

- Tras «Quiroz encontró que los expedientes más fraudulentos se procesaron en los meses anteriores a esos plazos» añadir 0,83 s al aire existente para disponer de 2,4 s. Dar la delantera al reloj y al patrón musical al acercarse los expedientes al plazo.
- Tras «Les decían los consolidados» añadir 2,64 s al aire existente para disponer de 3,12 s. Ver la palabra 2,50 s. Después se oye una sola hoja.

## s06 · La defensa de Echenique

El sello cierra el acta. La grava detiene el engranaje una sola vez. Los números que comparan gasto y producción se explican con la mesa en calma.

Voz **2:01,8** · Escena propuesta **2:05,58** · Inicio en el episodio **12:14,615**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-tension` · presente | 0:07,32 → 0:33,455 | Según el resumen de Quiroz, sostenía que miles de familias se habían beneficiado con la consolidación. | Piano grave bajo la defensa y la concentración. Salir antes de la declaración personal y del monto del acta. |
| `ep3-golpe` · presente | 0:52,725 → 1:02,875 | Para medir el efecto de la corrupción en el país, Quiroz abrió una cuenta más amplia. | Abrir brevemente el acorde con séptima mayor de la escena de Novoa. Quitar el ataque antes de la grava para que se distinga el atasco. |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 2:05,58 | Aire leve y constante alrededor de la voz y los papeles. |
| [sello-acta](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/sello-acta.mp3) | 0:51,19 → 0:51,66 | Sello CONTINÚA al acabar la lectura del acta. El gato reacciona con el gesto. |
| [grava-engranaje](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/grava-engranaje.mp3) | 1:03,055 → 1:04,005 | Un atasco con grava en el aire que sigue a «engranaje». Las comparaciones siguientes quedan despejadas. |

**Respiros sobre la toma**

- Tras «Su imagen es la grava en un engranaje» añadir 0,88 s al aire existente para disponer de 1,1 s. Dejar que la grava se trabe antes de que la voz explique la inversión.
- Tras «El costo total que estima Quiroz para ese gobierno equivale a unos sesenta y cinco» añadir 1,52 s al aire existente para disponer de 2,0 s. Mantener 100 de gasto y 65 de costo antes de cambiar de escala.
- Tras «Quien había presentado el reclamo podía quedarse fuera mientras otros conservaban los vales» añadir 1,38 s al aire existente para disponer de 3,0 s. Sostener la defensa frente a quienes conservaron los vales.

## s07 · Quién lo contó y hacia dónde fueron los vales

El libro se cierra y queda la carta a Londres. El acorde suspendido deja abierta la pregunta. La primera entrada del tema del canal coincide con el negro y alcanza el final de la tarjeta.

Voz **1:17,42** · Escena propuesta **1:32,42** · Inicio en el episodio **14:20,195**.

| Música y estado | Entrada → salida | Ancla de entrada | Decisión de montaje |
|---|---|---|---|
| `ep3-cierre` · presente | 0:21,185 → 1:10,325 | En su tesis de mil novecientos ochenta, Quiroz encontró otro camino para ese dinero. | Piano y cello de la tesis a la carta. En el envío a Londres, buscar la salida en si bemol y despejar la pregunta completa. |
| `tema-canal` · protagonista | 1:17,42 → 1:32,42 | Primer cuadro negro tras la pregunta final | Quena, bombo y charango. Entrar con el primer cuadro negro, tres segundos antes de la tarjeta. Mantener cinco segundos después de que se retire. |

| Ambiente o efecto | Ventana local | Qué se oye y por qué |
|---|---|---|
| [amb-mesa](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/amb-mesa.mp3) | 0:00 → 1:17,42 | Aire leve y constante alrededor de la voz y los papeles. |
| [libro-cierra](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/libro-cierra.mp3) | 0:38,7 → 0:39,68 | Cerrar el libro después de oír su título y antes de volver al sobre. |
| [pasos-gato](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/pasos-gato.mp3) | 1:17,77 → 1:18,82 | Pasos suaves en retirada al salir las mascotas, bajo la entrada del tema. |
| [pasos-cuervo](../../public/videos/003-la-deuda-defraudada/sonido/higgsfield/pasos-cuervo.mp3) | 1:18,72 → 1:19,72 | Uñas sobre la madera. Dejan el primer plano al tema antes de la tarjeta. |

**Negro y tarjeta.** Negro en 1:17,42. PRÓXIMO EPISODIO · EL LAVADO permanece desde 1:20,42 hasta 1:27,42. El tema termina en 1:32,42. Adaptar esta entrada al primer cuadro negro definitivo.

## Archivos y derechos

Los 18 efectos y los dos ambientes se entregan como MP3 mono de 44,1 kHz y 128 kb/s. El banco registra el prompt literal de cada toma elegida, su identificador de Higgsfield, la huella del original, los niveles del archivo de montaje y su huella SHA-256. Los dos bucles duran 62,5 s y miden −30,0 LUFS cada uno. Para cada bucle se unieron dos tomas independientes de treinta segundos con fundidos cruzados y una repetición interior corta. El detector de voz Silero no marcó segmentos de habla de medio segundo o más en los 20 archivos. Para la escucha se prepararon dos fragmentos con la voz aprobada, uno en Chincha y otro en el silencio de Novoa. [Banco de audio y marcas](sonido_v4.json) · [Fuentes y licencias](fuentes.md#bloque-e-v4)
