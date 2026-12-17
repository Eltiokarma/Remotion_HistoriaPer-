# Revisión de Gerson · Prólogo, del 0:00 al 3:00 (2026-12-09)

Dictada por Gerson el 2026-12-09 como «una transición en la calidad del video»: mejoras acotadas en segundos. Este segmento
(0:00–3:00) es el piloto. Lo que se aprenda aquí se anota en [`../ESTILO_VIDEO.md`](../ESTILO_VIDEO.md) y vale para los
videos que vienen después.

Los tiempos son los del montaje del 2026-12-08 (vista `prologo-p3`), que reparte así las escenas:

| Escena | Desde | Hasta | Contenido actual |
|---|---|---|---|
| s00 | 0:00 | 0:26,5 | el gancho: PBI y presupuesto, los cuatro botines con su regla (la línea secundaria entra hacia el 0:17), Quiroz y su libro |
| s01 | 0:26,5 | 1:00 | Nueva York: el estudio, las pruebas de imprenta, los médicos, el hijo, enero de 2013, el libro |
| s02 | 1:00 | 1:27,9 | Lima 1956 (calle), la piscina, el archivo con Cueto, «inagotable» |
| s03 | 1:27,9 | 2:04,4 | la Católica y el carrusel vertical hasta Velasco |
| s04 | 2:04,4 | 3:00,4 | Braudel: las tres franjas (mar, calle de Lima, Andes) |

## Lo que pidió, punto por punto

1. **0:00–0:26 · el timeline de la serie.** Agregar al Prólogo el timeline que usamos en los episodios 1, 2 y 3 (el riel
   de `videos/005-la-plata-y-el-mercurio/riel_lib.py` y `videos/003-la-deuda-defraudada/riel_lib.py`; la línea de
   `videos/002-saqueo-patriota/linea.json`). **El timeline secundario que aparece hacia el segundo 17 se mantiene**, para
   explicar su segmento (es la regla 1740–2000 con los cuatro botines).

2. **0:26–0:50 · video nuevo (24 s), el cambio más importante.** Una persona que corrige sus apuntes hasta la noche en su
   biblioteca, con una manta o frazada sobre la espalda, a la luz de una lámpara. **No se muestra su rostro**, pero sí su
   esmero: lee, resalta y corrige sus apuntes en la mesa, sentado. Es Alfonso W. Quiroz Norris en su estudio de Nueva York,
   corrigiendo las pruebas de la traducción de su libro (lo que cuenta la voz de s01).
   - **Hacia el 0:44, transición:** él mira por la ventana de su estudio. La ciudad está a oscuras pero amaneciendo. A la
     izquierda, la noche llena de estrellas; del lado del amanecer aparece un poco de luz, y **la luz del amanecer va
     ganando lentamente espacio en el firmamento**. En el vidrio de la ventana se ve **el reflejo del rostro de Alfonso W.
     Quiroz Norris**. Su expresión en el reflejo muestra **tranquilidad** al ver las estrellas en la oscuridad y la luz del
     amanecer.
   - El rostro del reflejo sale de los medallones de Quiroz (`medallon-quiroz-a/b.png`, redibujos de la foto que dio Gerson),
     nunca de una cara inventada (lección I2). Tenue, como un reflejo.
   - Conversación: con el modelo **Fable 5.2** (pedido de Gerson). El modelo de generación de video lo dirá Gerson; mientras
     no lo diga, decide la conversación de la segunda opinión.

3. **0:51–0:59 · de vuelta a la mesa de madera y al timeline.** Sin problema hasta el 0:59.

4. **0:59 · la foto de Lima.** Se carga una foto de Lima en el timeline y se le hace zoom para seguir hablando. **La foto
   actual parece «AI slop» y pueden criticarnos muy duramente.** Hay que hacer una foto real de Lima en nuestro estilo, de
   esa época (1956): la Plaza Mayor, la Plaza San Martín o la Costa Verde. **Lo más realista posible.**

5. **1:08 · la transición (Lima → piscina) necesita más cuadros.** Ahora está muy mal: necesita al menos **2 imágenes
   intermedias más**, incluso 3, para que el movimiento sea suave.

6. **1:25 · cambiar la imagen** (el fondo del archivo, `fondo-archivo.png`, con Cueto y su libro). **Ese fondo parece «AI slop».**

7. **1:28–1:57 · s03, la transición vertical.**
   - **Más lenta**, con los cuadros necesarios para que no se sienta rígida.
   - **Las imágenes parecen «AI slop».** Hay que buscar fotos reales de esos sucesos (el ingreso a la Católica, la reforma
     agraria, la nacionalización del petróleo, las tanquetas, la casona de la oligarquía, Velasco en Palacio) y pasarlas a
     nuestro estilo.

8. **2:08–3:00 · s04, las tres franjas.**
   - La de arriba (las olas) está bien. La de abajo (el campo) está bien.
   - **La del medio necesita un video de casi 1 minuto, lento:**
     - personas que caminan despacio;
     - la fachada que cambia despacio;
     - los vehículos que cambian, en movimiento, despacio.

## Cómo se trabaja

- **Definir un estilo para los videos** y conservar el aprendizaje en [`../ESTILO_VIDEO.md`](../ESTILO_VIDEO.md). Después de
  este segmento vienen más videos.
- **Skills:**
  - `teoria-del-color` para la corrección de color de los videos;
  - `diseno-y-animacion` para los consejos de dirección y cómo montar;
  - `alineacion-visual` para que todos los objetos queden bien alineados y ordenados en el timeline.
- **Conversaciones en paralelo** para generar el contenido: la del 0:26–0:50 con Fable 5.2; las demás con Opus 5.5.
- **Búsquedas en internet** para las imágenes de referencia. Gerson: «No te preocupes por los permisos: al ser una recreación
  nuestra, no va a ser un gran problema. Va a ser muy ilustrativo y esquemático». Las fotos reales sirven de referencia de
  composición y época; lo que sale en pantalla es nuestra recreación ilustrada (y se anota en `fuentes.md`).
- **Permisos, estética, dirección, un consejo o una decisión extra:** los da la conversación de la segunda opinión y el
  render («Prólogo: segunda opinión y render final», `session_01WwsfbWYdLP8VGba283XpRx`). Ella acepta los cambios por
  Gerson y se los notifica si hace falta.

## Reparto (2026-12-09)

| Conversación | Modelo | Tramo | Escenas |
|---|---|---|---|
| Video del estudio | Fable 5.2 | 0:26–0:51 (punto 2) | s01 |
| Timeline, Lima y archivo | Opus 5.5 | 0:00–0:26, 0:51–1:27 (puntos 1, 3, 4, 5, 6) | s00, cierre de s01, s02 |
| La Católica y Velasco | Opus 5.5 | 1:28–2:04 (punto 7) | s03 |
| La calle de Lima, un minuto | Opus 5.5 | 2:04–3:00 (punto 8) | s04 |
| Segunda opinión y render | Fable 5.2 | aprueba, decide y renderiza la vista cuando las cuatro terminan | — |

## Estado de la revisión

(Lo completa cada conversación al terminar su punto: qué se hizo, con qué trabajo y cómo se midió.)

### Punto 8 · s04, la calle de Lima en un minuto (2026-12-09)

**Qué se hizo.** La franja del medio («economía y sociedad · lento») es ahora un solo video de 56,5 s, que dura toda la
escena: la misma calle de `lima-calles.png`, con la cámara quieta, pasa por cinco estados. Hacia 1955 hay un tranvía,
sedanes americanos y sombreros. Hacia 1968 el tranvía ya no está, y entran escarabajos, un micro, postes y cables. Hacia 1980
llegan los sedanes japoneses y las fachadas se destiñen. Hacia 1992, la crisis: fachadas descascaradas, cortinas metálicas,
ambulantes y combis. Hacia 2000, las fachadas pintadas y el Tico. La gente camina despacio, los vehículos entran y salen
andando, y las fachadas cambian de a poco (en el último tramo se pintan pared por pared). El video empieza con la escena,
apagado como su franja, y ya está en marcha cuando la voz dice «economía».
- Encuadre (`alineacion-visual`): bajó del 52–83 % al 60–92 % del alto del cuadro, para que entren la calzada, los autos y la
  gente. Antes, los autos del 2000 quedaban cortados. El rótulo de la franja no se movió.
- Color (`teoria-del-color`): un solo grado fijo para todo el clip (saturación × 0,86), sin normalizar cuadro por cuadro. Así se
  conserva el gris de 1992, que cuenta la crisis. Medido en la banda visible: mediana de luminancia 0,49–0,59, contra 0,54 de
  los Andes; saturación media 0,26–0,38, contra 0,34.
- Ritmo (`diseno-y-animacion`, `estructura-visual-motion`): cuatro tramos iguales de 14 s, sin acentos. La franja es lo que cambia
  lento, así que no compite con los gobiernos que pasan rápido sobre el mar.

**Con qué trabajo.** Cuatro cuadros clave nuevos, editados sobre la misma calle (Higgsfield, `gpt_image_2_6`). El del 2000 es
`v9/lima-2000.png`. Además, cuatro clips de cuadro inicial a cuadro final (`seedance_2_5`, 14 s, 1080p), unidos con ffmpeg con
fundidos de 0,5 s entre cuadros casi idénticos y recodificados a 1920 px y crf 22. Los trabajos, las fotos de referencia y lo
que queda por verificar están en `fuentes.md`.

**Cómo se midió.** Duración: 56,46 s (ffprobe). Uniones: sin fundido, la diferencia media entre el último cuadro de un clip y el
primero del siguiente era de 5,8 a 8,4 niveles, contra 1,4 entre cuadros seguidos. Por eso van los fundidos. Además, s04 se
renderizó entera a media escala (214 s, 1681 cuadros), se sacaron cuadros cada 5 s y se revisaron. `validar` no da errores;
typecheck y reglas, en verde.

**Lo que queda, para la segunda opinión.**
1. Hacia el 6–7 s del clip, durante algo más de un segundo, las figuras del primer tramo se vuelven translúcidas: es la
   disolvencia del modelo de video. Cae con la franja apagada (al 45 %) y mientras están los rótulos de Pease y de Braudel. Una
   segunda toma la tuvo peor, sobre el tranvía.
2. Hacia el 35 s, el paso de 1980 a 1992 queda tapado por un ómnibus que cruza en primer plano y llena la mitad de la franja.
   Es un cambio físico, pero rápido, y coincide con el rótulo de la tierra.
   Para corregir los dos hay que rehacer esos clips (el 1 y el 3).

**Provisional.** Gerson eligió Happy Wan (`happy_wan`) como modelo de video el 2026-12-09, después de que se hicieran estos
clips con Seedance 2.5. Los cuatro se rehacen con Happy Wan desde los mismos cinco cuadros clave: en el 1, la gente camina sin
disolverse; en el 3, ningún vehículo cruza en primer plano. Higgsfield no aceptó más generaciones en esta sesión (tampoco con
Happy Wan), así que el video actual queda como provisional.

**Ajuste de la segunda opinión.** La franja de la calle, apagada, pasa de 0,45 a 0,6 antes de su palabra, y de 0,6 a 0,8
después. Así el minuto se ve entero. A 0,7 le ganaba al mar cuando habla (lo comprobé en el cuadro del 13 s); a 0,6, no.

**Sin generar más** (Gerson pidió no lanzar generaciones hasta que él lo diga): la disolvencia del 6,5–7,2 s queda atenuada,
no corregida. La franja baja a 0,38 entre los 5,6 y los 7,3 s, como si pasara una nube, y vuelve a 0,6 en 1,6 s. Las figuras
translúcidas siguen ahí, pero grises y oscuras; lo comprobé en cuadros a los 5,5, 6,6, 7,2 y 9 s. El ómnibus del 35 s no se
puede atenuar sin tapar el cambio, así que queda como está. Los dos se corrigen al rehacer los clips 1 y 3 con Happy Wan.

### Punto 7 · s03, la Católica y Velasco (1:28–2:04) — hecho el 2026-12-09, sin aprobar por Gerson

Con los ajustes de la segunda opinión del mismo día, que decide por Gerson.

- **Imágenes.** Las dos columnas collage (`v9/s03-columna-a/b.png`) se reemplazan por **cinco tramos 16:9, uno por suceso**, en
  `imagenes/higgsfield/v10/` (y en R2). Cada uno está recreado con Higgsfield (`gpt_image_2_6`) a partir de fotos reales de
  Wikimedia Commons, que fijan la composición, los vehículos, la ropa y la arquitectura. De abajo arriba:
  1. los postulantes de espaldas ante las listas de ingreso (1974), en una universidad sin edificio reconocible;
  2. una asamblea de la reforma agraria ante una casa hacienda de la costa norte, inspirada en La Huaca, 1968–70;
  3. los soldados que entran a La Brea y Pariñas (9-X-1968);
  4. los blindados ante las rejas de Palacio (3-X-1968);
  5. el Palacio de 1938 con Velasco en silueta sin rasgos.

  Es una cronología hacia atrás que termina en el golpe, con las tanquetas justo debajo de Palacio. Fotos, trabajos, licencias,
  fechas y lo que queda en [VERIFICAR] están en `fuentes.md`.
- **Pendiente:** la casona de la oligarquía. Se generó (`s03-2-casona.png`, en R2), pero copiaba la fachada de la Casa de
  Osambela, un edificio real y reconocible, y queda fuera. No hay generaciones nuevas hasta que Gerson lo diga, así que el
  carrusel se acortó a cinco tramos en vez de usar una imagen inventada. El afiche «fin del pasado oligárquico» no existe (los
  afiches son tres), y la casa hacienda de la reforma ya muestra el fin del latifundio. Si Gerson quiere la casona, hace falta
  una casona limeña genérica, generada de nuevo: el pedido está escrito, con sus fotos de referencia, en
  `diseno/s03_pedidos_pendientes.md`, para lanzarlo cuando Gerson recargue Higgsfield y dé la señal.
- **Lo que delataba a la IA, corregido con edición sobre la misma imagen:**
  - el mismo peinado en todos los postulantes;
  - tres blindados idénticos con un emblema inventado (ahora un blindado tipo M8, un tanque ligero tipo AMX-13 y un jeep);
  - un arco con dos discos sin sentido sobre la puerta de la refinería.
- **Ritmo.** La cámara deja ver las listas y leer la ficha de la PUCP, que entra a los 2,82 s; sale a los 4,4 s (antes, 6,0 s).
  Sube en un solo viaje continuo, sin paradas, hecho de cinco tirones `natural` de 3,5 s que se pisan, más uno `solemne` que lo
  asienta. Arranca despacio, va parejo a ~650 px/s (pico ~860) y frena en Velasco. Las cifras son de una simulación con las
  mismas curvas de `easings.ts`. Son ~3250 px en 6,3 s, unos 520 px/s de media, contra los ~1450 px/s del carrusel anterior.
  - Se descartó un `solemne` único de 6,3 s: a mitad de camino pasaba por ~1430 px/s.
  - Se descartaron cinco frenadas, una por suceso: se sentían rígidas.
- **Tiempos finales** (segundos de la escena, voz medida con faster-whisper en `diseno/palabras_P7.json`; la estimación por letras
  erraba hasta 0,4 s):
  - la cámara se asienta en Velasco a los 10,7 s, a ×1,4, con la silueta en el punto fuerte (640, 400);
  - la ficha de Velasco entra a los 10,82 s y «Velasco» suena a los 11,36 s;
  - los afiches caen con su palabra: «país» 12,42 s, «reforma» 13,40 s, «empresas» 14,60 s, cada uno 0,12 s antes;
  - la ficha de la PUCP sale a los 5,54 s, al cerrar su frase;
  - la tira «GOBIERNO MILITAR · 1968–1980» sale 0,2 s antes del primer afiche, como ayer. Va en el carril derecho para que
    Velasco quede en el izquierdo, bajo su balcón. El tope en pantalla es de cuatro piezas con texto.
- **Uniones** (revisadas en cuadros a tamaño real): los tramos se pisan 150 px, con el borde de abajo difuminado. Con 270 px,
  la gente del borde de cada tramo quedaba translúcida sobre el de abajo. El Palacio pisa 100 px, y al tramo de las tanquetas
  se le recortó su 40 % de arriba, que repetía la reja y la base de la fachada. Así, al pasar y al asentarse, no se ven dos
  rejas. No quedan franjas lavadas ni dos horizontes. Queda un resto menor: los pies de algunas figuras del borde se funden
  unos 0,3 s al pasar.
- **Color:** la saturación de los tramos baja a 0,85, y el rojo de los afiches (`#a3322a`, saturación HSV 0,74) es el único
  acento. Rojo saturado (tono ±20°, saturación > 0,5) por tramo: 0,6 %, 0,5 %, 1,4 % (la bandera y las fajas de Talara), 0 % y
  0,2 %.
- **Cómo se midió:**
  - cuadros fijos de s03 cada 0,5 s (73 por pasada), revisados en hojas y a tamaño real en las uniones; la hoja está en
    `diseno/s03-viaje-2026-12-09.jpg`;
  - `validar`, `typecheck` y `reglas` sin errores, y `composicion_comprueba.py --solo s03` sin avisos;
  - esquema A, como antes;
  - el trabajo de la conversación (minutos y tokens) no se midió.

### Punto 2 · el video del estudio (s01, 0:26,5–0:51) — hecho el 2026-12-09

**Qué se hizo.** De 0 a «Murió» (23,1 s de s01) la escena es un solo video a cuadro completo, `imagenes/higgsfield/v10/estudio-quiroz.mp4`
(25,2 s), puesto como capa `video` de la Mesa en `animatic_construir.py`:

| En s01 | En el video | Qué se ve | Qué dice la voz |
|---|---|---|---|
| 0–14 s | 0:26,5–0:40,5 | El escritorio de noche. Quiroz de espaldas, con la manta, a la luz de la lámpara: lee, marca con lápiz rojo, pasa una hoja a la pila. Al final levanta la cabeza | «…revisa con minuciosidad las pruebas de imprenta… No le queda mucho tiempo… a sus médicos» |
| 14–19 s | 0:40,5–0:45,5 | La cámara va por encima de su hombro hasta la ventana: la ciudad a oscuras y las estrellas | «…que alargaron esos días para que pudiera terminar el trabajo» |
| 19–24 s | 0:45,5–0:50,5 | La ventana quieta: el amanecer gana el cielo desde la derecha; las estrellas quedan a la izquierda | «…celebra el nacimiento de su hijo» |
| 22,8–24 s | 0:49,3–0:50,5 | El velo negro de «Murió» cierra sobre el amanecer | «Murió en enero de dos mil trece» |

- **El rostro.** No se le ve en ningún momento. El reflejo de su rostro en el vidrio se generó (sacado de `medallon-quiroz-b.png`) y
  **Gerson lo quitó ese mismo día**, al verlo: el rostro no mantenía la consistencia del personaje. El vidrio queda limpio.
- **Modelo de video:** Happy Wan, indicado por Gerson durante el trabajo. Cuadros clave con el modelo de imagen por defecto de
  Higgsfield y ediciones encadenadas. Trabajos, modelos y referencias en `fuentes.md`.
- **Lo que la voz nombra.** Salieron de la imagen el objeto de las pruebas y los zapatitos: competían con el video. Quedan cuatro
  rótulos chicos en los carriles de abajo, de a uno o dos, cada uno con su palabra: `NUEVA YORK · 2012`, `PRUEBAS DE IMPRENTA · LA
  TRADUCCIÓN AL ESPAÑOL`, `AGRADECIMIENTOS: A SUS MÉDICOS` y `EL NACIMIENTO DE SU HIJO` (este entra con «celebra» para que alcance a
  leerse: 2,8 s).
- **Cámara de la Mesa:** quieta. La del video tiene su motivo: va a donde él mira.
- **Color:** `estudio_video.py` une los clips y lleva los negros a la tinta y los blancos al papel de la paleta, con la saturación
  a 0,9; la Mesa aplica encima su grado. Medido con `--mide`: en el escritorio, el negro pasa de `#241802` a `#362e18`, el blanco
  de `#fad195` a `#e3c08a` y la saturación media de 0,63 a 0,50.
- **Desde «Murió» en adelante** (el velo, `ENERO DE 2013`, el libro, el medallón) no se tocó nada: es del punto 3, de la
  conversación «Timeline, Lima y archivo». Debajo del video sigue el estudio dibujado de antes, apagado, que es lo que se ve
  detrás del libro; si esa conversación lo cambia por la mesa de madera, el video no depende de él.

**Cómo se revisó.** Cada cuadro clave, con recortes a resolución completa (manos, hojas, ventana). Cada clip, con una hoja de un
cuadro por segundo y, en los movimientos, seis cuadros por segundo. Contra «Lo que delata a la IA»: manos con cinco dedos y sin
cambios; ningún objeto aparece ni desaparece (la hoja que pasa va a la pila de la izquierda); el texto de las pruebas son líneas
ilegibles; la época es coherente (lámpara de banquero, tazón, resaltador, lápiz). Cuadros fijos de s01 con `scripts/cuadros_episodio.mjs`
(cada 2 s). `npm run validar`, `typecheck` y `reglas`, sin errores.

**Lo que queda a la vista, para que Gerson decida.**
1. **El paso del acercamiento al amanecer es un fundido de 1 s** (18,0–19,0 s de s01), no un plano continuo: el acercamiento
   termina en una vista de la ventana y el amanecer se hizo sobre otra (la torre no cae en el mismo sitio). Durante ese segundo
   se ven las dos. Se lee como tiempo que pasa, pero no es la continuidad perfecta que se buscaba. Para dejarlo continuo hay que
   generar de nuevo el clip del amanecer (6 s) a partir del último cuadro del acercamiento.
2. **Tres generaciones no se usan** y quedaron en Higgsfield: dos clips hechos con otro modelo antes de que Gerson indicara
   Happy Wan, y los clips con el reflejo. No están en R2.
3. El último tramo del amanecer (lo más claro) queda debajo del velo de «Murió»: lo que se alcanza a ver es el cielo a medio
   ganar. Si se quiere ver más amanecer, hay que correr el paso a la ventana uno o dos segundos antes.
4. Video sin render: se revisó con cuadros fijos. El render lo hace la conversación de la segunda opinión.

### Puntos 1, 3, 4, 5 y 6 · timeline, Lima y archivo (s00, cierre de s01, s02) — hecho el 2026-12-09

- **1 · El timeline de la serie (0:00–0:26).** La escena `Mesa` dibuja ahora el mismo riel de cuadro de los episodios
  (`RielCuadro` de `src/components/expediente/Linea.tsx`, el del motor `scripts/riel_motor.py`), con `props.riel`. Su línea es
  [`linea.json`](linea.json): 1740–2015 con los diez tramos de la serie y el epílogo (`../mapa-serie.md`), leída con el lector del
  motor (`expediente_lib.leer_linea`). En s00 el cursor está en 1820 con «Desde mil ochocientos veinte», cuenta hasta 2000
  («1820–2000») y vuelve a 1750 («COLONIA») con «desde la colonia». Reemplaza la regla de arriba
  (1820–2000), que decía lo mismo; **la regla secundaria del 0:17 (1740–2000, los cuatro botines) se mantiene** y es la
  protagonista: cuando entra, el riel baja a 75 % y la marca de 1820 se va (dos niveles; tope de piezas con texto encendidas). El constructor
  falla si el cursor llega a un año antes de que la voz lo diga (`riel_comprueba`).
- **3 · De vuelta a la mesa y al timeline (0:51–0:59).** Con «Murió» entra la mesa de madera, el riel en 2012 llega a 2013 con
  «enero de dos mil trece», y siguen «ENERO DE 2013», el libro (mayo de 2013) y «ESE HOMBRE». Lo anterior es el video del estudio
  (otra conversación); empalma en ese segundo.
- **4 · La foto de Lima (0:59).** `v10/lima-1956.png`: la Plaza San Martín hacia 1956, recreada desde una foto real de c. 1951 (Commons,
  dominio público): el cine Metro, los portales, el tranvía, autos y ropa de la época. Cae a la mesa bajo el riel cuando el cursor
  va de 2013 a 1956, y la cámara entra en ella hasta que llena el cuadro, sin corte (la foto es el lugar; la cámara parte de 0,52).
- **5 · La transición Lima → piscina (1:08).** Tres puentes nuevos en vez de uno: la avenida con tranvía, Miraflores y el
  malecón, el acantilado de la Costa Verde que llega a las tribunas: un tránsito, sin rótulo de lugar (no sabemos dónde quedaba
  la piscina). El paneo pasó de 4000 px en 1,8 s a 6000 px en 4,6 s; en la piscina la cámara queda quieta y el rótulo del
  nadador entra con ella asentada.
- **6 · El fondo del archivo (1:25).** `v10/archivo-lima.png`: una sala de archivo de la época, compuesta con fotos de la sala de
  lectura de la Biblioteca Nacional (Commons) como referencia, sin afirmar que sea esa biblioteca, y un puente nuevo piscina → archivo que termina en su estante. Cueto, el libro e «inagotable» se recompusieron
  sobre el fondo nuevo (la etiqueta de Cueto salía del margen).
- **Cómo se midió.** Cuadros fijos del 0:00 al 1:27 (uno por segundo, y cada 0,5 s en s02) en `historia/out/cuadros/rev1209/`
  (fuera de git), con la rejilla de `COMPOSICION_PANTALLA.md`. Cada imagen se miró con recortes a resolución completa: dos se
  corrigieron con edición (letras falsas en la placa y los toldos; moños, un escudo con letras y retratos con rostros inventados
  en el archivo) y un puente se rehízo porque repetía la sala. Validar, typecheck y reglas sin errores. Trabajos, modelo y fotos
  de referencia en [`fuentes.md`](fuentes.md); lo aprendido, en [`../ESTILO_VIDEO.md`](../ESTILO_VIDEO.md).
- **Ajustes de la segunda opinión** (2026-12-09, después del primer empujón): los de arriba sobre el riel, la piscina y el
  archivo (nivel 0,62, para que el texto se lea encima); y el estudio dibujado que quedaba bajo el video se quitó. Desde el aviso
  de saldo de Higgsfield (22:22 UTC) no se generó nada: todas las imágenes de este punto ya estaban hechas (la última, 22:22:12).
- **Pendiente:** que Gerson lo vea; los `[VERIFICAR]` de licencias (Higgsfield y las dos fotos de la Biblioteca Nacional, usadas
  solo como referencia).

## Segunda opinión y vista de revisión (2026-12-09)

Decidido por la segunda opinión, **no aprobado por Gerson todavía**. Revisado con 91 cuadros fijos (uno cada 2 s, del 0:00 al 3:00).

- **Corregido aquí:** en s03, el rótulo «JUAN VELASCO ALVARADO · PRESIDENTE DE FACTO» pasó de ficha a tira opaca; sobre la reja de Palacio la caja translúcida no se leía.
- **Sale provisional en la vista:** la calle de s04 (hecha con Seedance 2.5; pendiente de rehacer con Happy Wan desde los mismos cuadros clave; figuras translúcidas hacia el 6–7 s de la escena y el ómnibus que tapa el paso de 1980 a 1992 hacia el 35 s); el fundido de 1 s entre las dos vistas de la ventana del estudio (18–19 s de s01); la casona de s03, que quedó fuera.
- **Para que Gerson lo decida viendo el video:** el rótulo del nadador entra a los 10,9 s de s02 y la voz dice «nadador» a los 7,0 s, porque el paneo de Lima a la piscina ahora dura 4,6 s; en los solapes de los puentes hay una doble imagen breve en pleno paneo.
- **Vista:** `historia/out/prologo-rev1209/prologo-0a3min-rev1209-720p.mp4` (fuera de git), 1280 × 720, 3:00, 49,7 MB; render medido de 676 s.


## Costuras y obturador del primer minuto (2026-12-12)

Pedido de Gerson el 2026-12-12: seguir con el mismo estilo de imágenes sin gastar créditos en rehacerlas, y que en las transiciones
donde la cámara se desplaza cuadro a cuadro las imágenes queden bien pegadas y con más cuadros, empezando por el primer minuto.

- **Dónde hay desplazamiento.** Entre el 0:00 y el 1:00 solo hay uno: el fundido de 1 s en la ventana del estudio (s01, 18–19 s), que
  es del video generado. Los paneos empiezan justo después: Lima → avenida → Miraflores → Costa Verde → piscina (s02, 6,3–10,9 s;
  1:06–1:11) y piscina → archivo (s02, 13,0–14,7 s). Se trabajaron esos dos.
- **Costuras** (`diseno/costuras_s02.py`, v11 en R2). Se armó la tira entera con las posiciones reales de las capas y se miró a tamaño
  real. Cada puente se fundía con su vecino en una rampa de ~960 px, y en esa franja se veían edificios fantasma: la plaza en la
  avenida, la avenida en Miraflores, la tribuna sobre el mar. Ahora cada borde corta por donde las dos imágenes más se parecen y
  menos detalle tienen. La diferencia media en la costura bajó a la mitad: 0,08–0,10 contra 0,16–0,17 en el solape entero. La de
  Lima va pegada al borde de la foto, para que nada cambie mientras la cámara reposa en la plaza. El puente al archivo trae horneado
  el paso de luz de la piscina al archivo: antes iba parejo a 0,68, entre el 0,8 y el 0,62, y dejaba un escalón en cada borde.
- **Más cuadros: el obturador** (`obturador` de la Mesa, con `@remotion/motion-blur` 4.0.539). Medido entre cuadros con correlación
  de fase, la cámara llega a correrse 124 px por cuadro hacia Miraflores y unos 244 px hacia el archivo. Alargar el viaje no alcanza:
  con 8 s seguiría en 71 px por cuadro, y además movería la voz. Cada cuadro en movimiento se compone con submuestras intermedias,
  una cada 3 px y hasta 24, con un obturador de 90°: un cuarto del recorrido, para que la ciudad se siga leyendo. Con 180° la ciudad
  se borraba y el rótulo del nadador se duplicaba. Con la cámara quieta no cambia nada, y solo s02 lo usa.
- **Cómo se midió.** Cuadros 170–470 de s02, renderizados antes y después a media escala y comparados de a pares. Comparación en
  movimiento, con la voz: `historia/out/prologo-costuras/s02-paneo-antes-despues.mp4` (fuera de git; arriba antes, abajo después,
  13 s). `validar`, `typecheck` y `reglas`, sin errores.
- **Lo que no se arregla sin generar** (saldo de Higgsfield: 8,02 créditos; cotizado sin gastar):
  1. **Costa Verde → piscina.** La tribuna de la piscina llega hasta el borde de su imagen y la piscina tiene paralaje, así que en
     el paneo se ve como un rectángulo que se corre bajo el puente. La costura la deja desvanecerse en el cielo, pero el remate de
     verdad es extender `piscina-recinto.png` hacia la izquierda, con el final de la tribuna y de la pileta. Es una edición con
     `gpt_image_2_6`: **1 crédito**.
  2. **El fundido de la ventana del estudio (0:44,5).** Para que sea continuo hay que generar de nuevo el amanecer (6 s, Happy Wan)
     desde el último cuadro del acercamiento: **12 créditos**, más de lo que hay.
  3. **Piscina → archivo** queda como un barrido rápido (1,75 s), porque llega con Cueto. Hacerlo más lento le quita tiempo de
     lectura al rótulo del nadador: lo decide Gerson.

### Del 1:00 en adelante (corrección de Gerson, 2026-12-12)

Gerson corrigió el encargo: hasta el minuto 1 está bien; de ahí en adelante, mejorar las transiciones cuadro a cuadro, sin
desechar lo avanzado. Lo de s02, de arriba, queda. Se siguió con todos los desplazamientos de cámara del Prólogo.

- **s03, el carrusel vertical (1:28–1:35).** Cada tramo pisaba al de abajo con una rampa pareja de 150 px, y la gente del borde
  quedaba translúcida: la pareja de la plaza sobre el campo petrolero, los soldados y los sauces. Ahora el borde de abajo de cada tramo
  corta por una costura horizontal que sigue la imagen (`diseno/costuras_s03.py`, v11 en R2). En la costura, los tramos se
  diferencian 0,10–0,16, contra 0,16–0,25 en la franja entera. Revisado a tamaño real y en los cuadros 150–330 de la escena: la pareja
  tiene pies y sombra, y los soldados caminan sobre tierra. El viaje llega a ~31 px por cuadro y lleva el mismo obturador.
- **s05, biblioteca → mar → mesa (2:16 y 2:25).** Los puentes aparecían y se iban con la cámara quieta, y su borde se fundía 250 px
  dentro de la vista: los estantes velaban la ventana de la biblioteca, y la baranda del balcón y la pared del cuarto quedaban en
  el borde con la cámara asentada en la isla y en la mesa. La biblioteca y el mar tienen paralaje, así que no hay costura fija que
  los pegue. Ahora cada puente es opaco solo entre las dos vistas en reposo, con su costura justo fuera del cuadro
  (`diseno/costuras_s05_s06.py`). Con la cámara quieta, el cuadro queda limpio. En el barrido, el paso a cada lugar es un corte, con
  obturador.
- **s06, París → Nueva York (2:58).** Se probó lo mismo y quedó peor: el puente es cielo y Nueva York empieza con edificios, así que el
  corte se ve como una pared. Vuelve al fundido ancho de v9, que se lee como bruma, y suma solo el obturador.
- **Cómo se midió.** Cuadros de cada paneo renderizados antes y después a media escala, comparados de a pares. Comparación en movimiento,
  sin sonido: `historia/out/prologo-costuras/s03-s05-s06-antes-despues.mp4` (fuera de git; 22 s). `validar`, `typecheck` y `reglas`,
  sin errores.
- **Lo que queda y pide generar** (saldo 8,02 créditos; cotizado sin gastar):
  1. Extender la piscina a la izquierda, para la unión Costa Verde → piscina: **1 crédito** (`gpt_image_2_6`).
  2. Rehacer el puente biblioteca → mar con una edición de la misma imagen: hoy repite estantes y balcón después de la biblioteca,
     su baranda termina contra el mar y su horizonte está ~130 px más alto que el del mar. **1 crédito** (`gpt_image_2_6`).
  3. El amanecer continuo del estudio (0:44,5), que Gerson ya dio por bueno: 12 créditos, sin urgencia.

### Retoques en fal.ai (aprobados por Gerson el 2026-12-12: «Aprueba los tres»)

Higgsfield no se usa por ahora. El tope es de $7 para este video. Se recotizó en fal.ai y Gerson aprobó tres arreglos
(el amanecer del estudio queda fuera). Gasto estimado por tarifa: **≈ $0,68**. Se cuenta así: flux fill, 7 llamadas de ~1,15 MP
a $0,05/MP, ≈ $0,40; nano-banana/edit, 6 imágenes a $0,04, $0,24; bria/expand, $0,04. fal no devolvió el cargo exacto, así que
la cifra no está verificada.

1. **Malecón → Costa Verde (1:08).** En v11, el acantilado salía dos veces y la playa quedaba como una culebra. Se armó el
   montaje en reposo y se retocó en `nano-banana/edit`; de ahí se toma solo la franja de la junta (x 4740–5300 de mundo), con el
   color igualado y bordes de 60 px. Resultado: un solo acantilado, y el camino sale del malecón. `diseno/costa_verde_v12.py`,
   `v12/puente-costa-verde.png`. Antes se probaron cuatro rellenos con `flux-pro/v1/fill` y se descartaron: hacían viñetas
   enmarcadas, un farol gigante y una segunda piscina.
2. **Costa Verde → piscina (1:09).** La piscina pasa a z = 0 en s02: con paralaje, se deslizaba bajo el puente. Se extendió
   510 px a la izquierda con `bria/expand`: la tribuna termina en un muro de concreto con su torre de luz. El puente llega hasta
   la esquina del muro con un borde duro, y en el cielo con una rampa de 120 px. `v12/piscina-recinto-ext.png`. Ya no queda
   el «rectángulo que patina» ni el borde lechoso. La vista en reposo de la piscina no cambia.
3. **Biblioteca → mar (2:16).** Los horizontes difieren ~130 px y la paralaje no deja alinearlos, así que la junta se tapa:
   el balcón termina en un pilar de piedra en primer plano, tomado del retoque de `nano-banana/edit`, y detrás aparece el mar
   abierto. `diseno/biblioteca_mar_v12.py`, `v12/puente-biblioteca-mar.png`. Los estantes repetidos del puente quedan: el
   retoque no los quitó, y se leen como una sala larga.

Escena: `Mesa` ahora descarta una capa sin profundidad solo si sus bordes están lejos de la cámara, no solo su lugar. La
piscina extendida asoma desde el lugar vecino, y antes salía negra en algunas submuestras del obturador.
Comprobado con cuadros de s02 (256–340) y s05 (352–412) a media escala. `validar`, `typecheck` y `reglas`, sin errores.
Los originales de fal están en R2 (`fal/costa-verde-retoque.png`, `fal/piscina-expand.png`, `fal/biblioteca-mar-retoque.png`).

### Prueba de cuadros intermedios con Kling (2026-12-12, «probemos 1 con kling, si se ve muy ai slop, no lo usamos»)

Gerson pidió más cuadros intermedios en las transiciones, como si la cámara se trasladara o girara en el espacio. Se probó
**un solo clip**: `kling-video/v2.5-turbo/pro/image-to-video`, 5 s, $0,35 por tarifa. La imagen inicial es la vista de la Costa
Verde (cámara en x 4900) y la final, la piscina en reposo (x 6960). Gasto estimado acumulado en fal: **≈ $1,03** de $7.
Resultado: conserva el grabado sepia, sin deformaciones ni objetos inventados. Pero no gira: es casi un deslizamiento lateral, y la
junta vertical entre la costa y la piscina se sigue viendo un instante. Para la prueba se insertó en s02 en los cuadros 114–205,
con el color igualado y fundidos de 6 cuadros a la entrada y 18 a la salida. El rótulo y la viñeta vuelven con la imagen original.
Clip crudo en R2: `fal/kling-costa-piscina-prueba.mp4`. Renders para Gerson en `historia/out/prologo-costuras/kling-*.mp4`, fuera
de git. **Decisión de Gerson (2026-12-12): descartado**, igual que Happy Wan: «no me gusta ninguno… vamos a trabajar con la forma
tradicional, frame a frame». Se vuelve a los cuadros intermedios inventados en el mismo estilo, y ahora más numerosos.

### Frame a frame con más cuadros intermedios (2026-12-12; Gerson: «Sí, las 12»)

Kling y Happy Wan quedan descartados. Se vuelve a los pasos de v12 y se suman dos cosas:

1. **Giro de cámara, sin créditos.** `giro` en la Mesa (s02, s03, s05, s06): mientras la cámara corre de lado, el mundo
   se inclina en perspectiva hacia donde va, hasta 6°, según la velocidad del paneo. Al llegar vuelve a 0. Se suma al
   obturador de 90°, que ya daba submuestras intermedias.
2. **Cuadros intermedios redibujados.** Se sacaron 12 vistas limpias (sin grado, grano, viñeta ni rótulos), dos por
   transición, en los cuadros donde la cámara lleva 1/3 y 2/3 del recorrido (en s03, en las juntas más duras del carrusel).
   Se redibujaron con `nano-banana/edit`. Resultado honesto:
   - 9 de 12 volvieron casi iguales al original: la junta seguía igual. Una (París) metió un segundo Sacré-Cœur.
   - 5 reintentos, con la franja de la junta desenfocada para obligar a pintarla. Sirvieron dos: mar → almacén (un pilar
     de piedra) y almacén → escritorio (un poste de madera). Los otros tres (Costa Verde → piscina y el cielo de
     París → Nueva York) devolvieron la franja borrosa.
   - Quedan **3 cuadros intermedios**, recortados a una franja alrededor de la junta con borde suave: hacienda → PUCP (s03),
     mar → almacén y almacén → escritorio (s05). Están en `v13/` y se ven solo en su `ventana` (campo nuevo de la Mesa).
     Los 17 resultados de fal están en R2, en `fal/intermedio-*.png`.
   - Siguen pendientes: la junta Costa Verde → piscina (s02) y los bordes borrosos del cielo París → Nueva York (s06).

Gasto por tarifa: 17 × $0,0398 ≈ $0,68. Acumulado del video, sin verificar contra el cargo de fal: **≈ $1,71 de $7**.

### Las dos juntas que faltaban, tapadas a mano (2026-12-12; Gerson: «Sí, tápalas a mano»)

No se gastaron créditos. Igual que el pilar de s05, cada junta queda detrás de un objeto dibujado, hecho con lo que ya
estaba en las imágenes:

- **Costa Verde → piscina (s02).** Una columna de concreto en primer plano sobre la junta (mundo x ≈ 5432, 150 px de
  ancho). Es el mismo concreto encofrado del muro de la piscina: la tira reflejada en altura, con juntas de vaciado, la
  cara derecha en sombra y trazo en las aristas. Script: `diseno/costa_piscina_v13.py`; imagen:
  `v13/columna-costa-piscina.png`.
- **París → Nueva York (s06).** Script: `diseno/paris_ny_v13.py`.
  - El puente de cielo ya no tapa nada que no sea cielo. El fundido queda solo entre cielo y cielo, donde no se ve.
  - París llega nítida hasta su borde. Ahí el último edificio de la calle sube un piso (`v13/paris-1980.png`, solo esa
    columna estirada, fuera del cuadro en reposo) y termina en una esquina contra el cielo.
  - El Sacré-Cœur del puente se borró con su propio cielo, para que no haya dos.
  - En Nueva York, el árbol de otoño de su borde pasa al frente (`v13/arbol-ny-primer-plano.png`):
    - las hojas, recortadas por color, y el tronco por forma, prolongado hasta abajo y con trazo de tinta;
    - hojas clonadas del mismo árbol, para que la copa no termine recta.
  - El puente termina detrás del tronco. El avión sigue de largo detrás de las hojas. En sus últimos 500 px, el cielo del
    puente se acerca al color del de Nueva York.

Render para Gerson: `historia/out/prologo-costuras/tapadas-a-mano-v13.mp4` (15,1 s; s02 cuadros 150–480 y s06 300–420),
fuera de git. Gasto de esta ronda: $0. Acumulado del video, sin verificar contra el cargo de fal: ≈ $1,71 de $7.

**París → Nueva York, más largo (2026-12-12; Gerson: «sigue siendo muy corta. Debería tener más frames»).** El viaje pasa de
2,4 s (72 cuadros) a 3,6 s (108), sin créditos y sin mover la voz: sale con «Quiroz, en cambio» (9,92 s), cuando París ya se
dijo y terminó el acercamiento, y llega a 13,52 s, antes de que termine la frase (13,62 s). El medallón de Quiroz, el puente,
el árbol y el rótulo de los ochenta se movieron con él. Render: `historia/out/prologo-costuras/v13c-s06-280-440.mp4`.

**Más cielo entre París y Nueva York (2026-12-12; Gerson: «necesita más cielo, un frame más de cielo, para que no se sienta
tan corto el salto»).** Sin créditos ni imágenes nuevas: el viaje va en tres tramos y dura 4,5 s.
1. De París al cielo (1,8 s): la cámara se posa en una vista de solo cielo, con escala 1,08 y el avión entrando por arriba.
2. Una deriva lenta sobre ese cielo (1,0 s).
3. Del cielo a Nueva York (1,7 s).

Sale al terminar el acercamiento a París (9,32 s) y llega a 13,82 s, con el fin de la frase de Nueva York. La voz no se
movió; el medallón de Quiroz entra 0,25 s después de que termina la frase. Render:
`historia/out/prologo-costuras/v13d-s06-270-450.mp4`.

**Sin imagen congelada (2026-12-12; Gerson: «no le pongas un segundo de duración ahí… y congeles la imagen… para que se
genere movimiento»).** Se quitó la deriva de 1 s. Ahora son dos tramos solapados: hacia el cielo, con peso «natural», que frena
largo; y, antes de que ese llegue, hacia Nueva York, con peso «pesado». La cámara nunca se detiene. Sobre el cielo baja a unos
13 px por cuadro y le da unos 38 cuadros (en v13c pasaba a 147 px por cuadro y le daba 4); en el resto del viaje llega a 92.
Dura 4,4 s (9,32 → 13,70) y la voz no se movió. Render: `historia/out/prologo-costuras/v13e-s06-270-450.mp4`.

**El cielo, un 30 % más rápido (2026-12-12; Gerson: «quiero el cielo un 30% más rápido»).** Los mismos dos tramos solapados,
reajustados: hacia el cielo 2,5 s y, 1,35 s después de arrancar, hacia Nueva York 3,0 s. Sobre el cielo la cámara pasa a unos
17 px por cuadro (era 13: un 31 % más rápido) y el cielo ocupa unos 29 cuadros (eran 38); sigue sin detenerse. Llega a Nueva
York en 13,67 s y la voz no se movió. Render: `historia/out/prologo-costuras/v13f-s06-270-450.mp4`.

## v14 — Pedido del 2026-12-12 (aprobado: «Sí, con tus tres»)

| Minuto | Pedido | Qué se hizo |
|---|---|---|
| 3:00–3:25 | Alguien mira por una puerta a Quiroz joven estudiando, con «1980» | s05 cuadro a cuadro (fal nano-banana, cada cuadro editado del anterior): pasillo → puerta → sala; el joven nunca muestra el rostro; cartel «1980» arriba a la derecha (fecha de la tesis) |
| 3:25–3:47 | El libro en primer plano: cuentas y Torrico sellando | Libro abierto: guano, lujos (tachado), cuentas, Torrico; grabado y sellos; manos con notas; la tesis. Torrico es caricatura nueva inspirada en Quiroz p. 159, fig. 3 |
| 3:58 | Mejorar la transición | Ya rehecha en v13f |
| 4:05–4:11 | Medallón de Klein | Sigue en silueta: no hay foto con licencia libre |
| Todo | Timeline y carteles en vez del texto tipeado abajo a la izquierda | Riel de años arriba en s03, s05, s06, s07, s08, s09 y s10; las fichas y tiras pasan a carteles fijos sobre la rejilla de tercios; las citas y pies siguen como rótulos |
| 5:14–5:30 | Sin biblioteca; madera y timeline | s07 sobre la madera, con riel 1995 → 2000 |
| 6:28–6:55 | Foto en el timeline y cámara 3D a la madera | La cuenta entra como fotografía con borde de papel, gira y la cámara baja a la mesa |
| 6:55 | Cartel adelantado, precedido de «Quiroz calcula cuánto se robaron» | Hecho |
| 7:08 | Transición en el timeline hacia 2013 | El riel viaja 2000 → 2013 («PRÓLOGO · 2013») |
| 7:20–7:36 | Foto real de Huancavelica | Grabado de Herndon y Gibbon, 1854 (Matriz de San Antonio; dominio público), en sepia con borde de papel sobre la madera; el mercurio, la plata y Ulloa a su lado, con sus carteles |
| 7:36 | «intentó acabar con la corrupción y perdió» | Hecho (ElevenLabs) |
| 7:39–7:58 | Mapa del Virreinato que se parte hasta quedar en puntitos | s10 nuevo, Natural Earth (dominio público): ocre lo que queda, rojo apagado lo que se pierde, con fecha y cartel por pérdida; dos etapas («EL VIRREINATO DEL PERÚ», «LA REPÚBLICA · DESDE 1821»); al final, puntitos y la tarjeta del próximo episodio |

**Reglas que se rompen a pedido:** s10 reemplaza el cierre con pruebas de imprenta (§1.3) y las fichas a máquina pasan a carteles.
**Cautelas:** 1739 queda [VERIFICAR]; los tratados de 1909 y 1922 se rotulan «TRATADO CON…» porque su lectura se discute. Fuentes en `fuentes.md`.
**Gasto:** 13 imágenes ≈ $0,52; acumulado ≈ $2,23 de $7.

## v15 · ronda del 2026-12-13

| Minuto | Pedido de Gerson | Qué se hizo |
|---|---|---|
| 1:28–1:57 | Quitar todas las imágenes que parecen IA y usar fotos reales, unidas como las otras transiciones | Cinco fotos de 1968–69 en sepia y con costuras que siguen la imagen (`diseno/fotos_s03.py`): la junta en la Plaza de Armas, el chorro de agua contra un manifestante (*Caretas*), Velasco leyendo la Reforma Agraria, la asamblea de La Huaca y la toma de La Brea y Pariñas. Cada una queda centrada cuando la voz la nombra. Sin foto de la PUCP de 1974 (no hay ninguna libre; el archivo de la PUCP no respondía): la ficha va sobre la junta |
| 4:23 | La regresión: hoja cuadriculada, con ejes, que se entienda | Cuadrícula, ejes con flecha y marcas (DEUDA ↑, AÑOS →), «EJEMPLO» bajo el título y «CADA PUNTO: LA DEUDA DE UN AÑO» |
| 4:49–5:09 | El prefacio no cuadra ahí | Se quita «Después del guano…»; s07 empieza en 1995 y el prefacio va tras «sujetos a revisión», antes de «Entonces». Misma toma, reordenada en sus silencios; la cuenta vuelve ya dibujada |

**Regla que se rompe a pedido:** §1.1·3 (licencia clara): la foto de *Caretas* tiene derechos y tres de Commons tienen licencia dudosa; anotado en `fuentes.md`.
**Gasto:** nada (sin generaciones; la voz es la misma toma).

## v16 · ronda del 2026-12-13 (s03 redibujado)

| Minuto | Pedido de Gerson | Qué se hizo |
|---|---|---|
| 1:28–1:57 | «Quiero rehacer esas imágenes con nuestro estilo de IA, recolorear» (tope: $1 para el segmento) | Las cinco fotos de v15 redibujadas con fal nano-banana/edit, a color y en el estilo de ilustración del canal, con la misma composición y los mismos letreros; mismas costuras, cámara y rótulos. Render `out/prologo-costuras/v16-s03.mp4` |

**Gasto:** fal, 8 imágenes cobradas en dos rondas (4 + 4) ≈ $0,32 (la de *Caretas* fue rechazada una vez sin cobro). Video: ≈ $2,55 de $7.

## v17 · ronda del 2026-12-13 (s03: la Católica primero, la junta al final)

| Minuto | Pedido de Gerson | Qué se hizo |
|---|---|---|
| 1:28–1:33 | Hasta el segundo 5, la fachada de la Católica de esa época, en nuestro estilo | Recreación dibujada del local de la Plaza Francia (de dos fotos del Archivo PUCP, 1954 y 1967), con su ficha «PUCP · INGRESO 1974». Dónde estaba Letras en 1974: **[VERIFICAR]** (en 1971 seguía en la Plaza Francia) |
| 1:45–1:57 | La junta en la plaza, al final del traveling, con rojo-blanco-rojo de fondo difuminado | La junta cierra el viaje (llega con «el fin del pasado oligárquico» y se queda ~10 s, bajo el volante trotskista); detrás de los militares, la plaza desenfocada y teñida con las tres franjas |

**Gasto:** fal ≈ $0,08 (segmento ≈ $0,40 de $1; video ≈ $2,63 de $7). Render `out/prologo-costuras/v17-s03.mp4`.

## v18 · ronda del 2026-12-13 (s03: auditoría de color y alineación)

Pedido: auditar la sección con `teoria-del-color` y `alineacion-visual`, y centrar el color de la imagen final en Velasco (el n.º 7
de `out/prologo-costuras/junta-numerada.png`, señalado por Gerson; la fuente no nombra a nadie). Después: «bajarle la opacidad casi en
un 75 %… y a Velasco también reduce ese color de resaltado un 75 %».

| Hallazgo (medido en el render v17) | Cifra | Corrección |
|---|---|---|
| Los afiches rojos se perdían sobre el fondo rojo de la junta | 1,11–1,18:1; 0,058 en OKLab (0,032 con deuteranopía simulada). Sobre La Brea: 5,22:1 | Salen al arrancar el viaje a la junta (17,0 s) |
| La junta no tenía un centro: el color se repartía parejo | Croma de Velasco igual al de los demás (0,037 contra 0,039) | Velasco conserva su color (realce leve: luz ×1,055, croma ×1,11); los demás pasan al sepia del canal con 15 % de color; croma ×1,9 sobre ellos |
| La franja blanca no tenía relación con nadie | — | Centrada detrás de Velasco: lo enmarcan los dos rojos y la franja clara lo separa por claridad |
| Velasco sin lugar en la rejilla y tapado por los afiches | x ≈ 1169 en pantalla | Cámara 68 px a la izquierda (el máximo que deja el borde): Velasco en x ≈ 1220, tercio derecho (1280 ± 64) |
| El volante le tapaba las piernas y su etiqueta le competía | — | Volante en el tercio izquierdo (x 480), etiqueta arriba: contrapeso de Velasco (esquema C) |
| En el plano final asomaba La Brea por la costura de abajo | La cámara ve hasta 48 px del borde | La última costura se limita a 13–45 px del borde |
| Rojo-blanco-rojo demasiado fuerte (Gerson) | Fuerza del tinte 0,66 | 0,165 (−75 %) |

Lo que se midió y está bien: la secuencia de luz (Y media 0,36 · 0,43 · 0,22 · 0,25 · 0,38 · 0,15) termina en la junta, la más oscura,
y el rojo queda reservado a ella (las otras cinco van en ocre, matiz 72–81° en OKLab). Texto papel sobre afiche: 5,06:1.
Queda por mirar: con el tinte al 25 %, la plaza (croma 0,080) tiene más croma que Velasco (0,042); él se distingue porque es el único
militar a color entre militares en sepia, no por ser lo más saturado del cuadro. Render `out/prologo-costuras/v18-s03.mp4`. Gasto: nada.

## v19 — la Católica con más realismo (2026-12-13)

Gerson: «La imagen de la católica desentona mucho con las imágenes posteriores. Creo que tenemos que darle más realismo.»
Causa: la fachada era dibujo de línea plano y las otras cinco son pintura con volumen. Se repintó (fal, 2 variantes, ≈ $0,08): fachada en
perspectiva, revoque manchado, ventanas enrejadas en arco, el farol doble y estudiantes. Su color se llevó al ocre de las vecinas en OKLab
(claridad 0,68 → 0,76, b 0,028 → 0,054). La ficha «PUCP · INGRESO» se sigue leyendo sobre el cielo. Render `out/prologo-costuras/v19-s03.mp4`.

## v20 — medallón de la PUCP (2026-12-13)

Medallón en el estilo de los del canal (disco de papel, doble filete de tinta) con el emblema de la PUCP y la leyenda «PONTIFICIA
UNIVERSIDAD CATÓLICA DEL PERÚ · LIMA · 1917». Color: sin el azul institucional; el disco del emblema va en la tinta de la ficha y la
carabela en papel, un filete ocre. Composición (esquema C): ficha en el tercio izquierdo y medallón (250 px) en el tercio derecho
(x 1280), con el borde de arriba en la misma línea (y ≈ 148); pesan parecido a los dos lados del portal. Entra 0,5 s después de
«universidad» y sale con la ficha. Render `out/prologo-costuras/v20-s03.mp4`.

## v21 — s01, el paso a la ventana sin salto (2026-12-13)

Gerson: «hay un cambio de plano un poco brusco hacia la ventana». Causa: el acercamiento terminaba en la ventana cerrada de noche y
un fundido de 1 s saltaba a otra ventana, más ancha y con cortinas. Ahora va un clip puente (fal, Happy Wan, 720p, $0,40) que arranca
en el último cuadro del acercamiento y termina en el primero del amanecer: la cámara se abre a la ventana entera mientras el cielo
aclara. Va a 1,6× (2,5 s, de 19,0 a 21,6 s) para que el amanecer siga llegando con «celebra» (19,8 s). Queda a la vista: a mitad
del puente el modelo funde las dos vistas de la ciudad unos 0,6 s (se ven dos Empire State tenues). El video del estudio pasa de
25,2 a 28,6 s; sigue cubriendo hasta que la mesa de «Murió» entra. Render `out/prologo-costuras/v21-s01.mp4`.

### v21 descartado (2026-12-13)

Gerson, al verlo a 1–2 cuadros por segundo: «está terrible… se quitó el color del amanecer… ya no va a ir… los intentos no salen».
Se volvió al video del estudio de v20 (`estudio-quiroz.mp4` con el fundido de 1 s; `DUR_ESTUDIO` 25,21). Lección: con dos vistas
de la ciudad distintas, el modelo de video las funde en vez de mover la cámara; antes de pagar un clip entre dos cuadros clave
muy distintos, probar primero un parche con imágenes (un cuadro intermedio pintado y un movimiento de cámara de la Mesa).

## v22 — s01, el paso a la ventana con los cuadros (2026-12-15)

Gerson: «Hazlo con las imágenes, sin gastar». En `estudio_video.py` el fundido de 1 s pasa a un cruce de 2 s hecho con los cuadros
de los dos clips:
- el último cuadro del acercamiento se sostiene 0,5 s, y el cruce va de 17,5 a 19,5 s; el amanecer queda armado justo antes de
  «celebra» (19,8 s);
- la mezcla va en luz lineal (en sRGB la mitad del cruce se oscurece y se ensucia);
- los dos cuadros se desenfocan hasta 9 px a mitad del cruce: nunca se ven dos ciudades nítidas a la vez, que fue lo que falló con fal;
- la cámara sigue el empuje del acercamiento (×1,06) y se asienta al llegar al amanecer, sin salto de escala;
- el color del amanecer es el del clip 3, sin tocar.
Revisado a 2 y 4 cuadros por segundo. El video del estudio pasa de 25,2 a 24,7 s y sigue tapando hasta que entra la mesa de
«Murió». Render `out/prologo-costuras/v22-s01.mp4`. Gasto: nada.

## v23 — s01, el amanecer en la misma ventana (2026-12-15)

Gerson: «hay un cambio de la imagen que él ve por la ventana a la imagen que nosotros ponemos en la ventana… La torre grande no
cambia de posición… parece que eres tú mismo viendo desde otra ventana… lo importante es mantener ese pequeño contraste entre la
luz que sale al amanecer y la noche que cede. Es como si ganara la luz terreno frente a la corrupción».
- El clip del amanecer era otra ventana con otra ciudad: se quitó. Ahora son clip 1 + clip 2 + un amanecer pintado sobre el último
  cuadro del clip 2, la misma vista que él mira (`diseno/alba_ventana.py`), encadenados y sin fundidos.
- La luz nace sobre el horizonte a la derecha y gana el cielo hacia la izquierda en 3 s (curva `solemne`), con «el nacimiento de su
  hijo». Arriba a la izquierda queda noche con estrellas: la noche cede, no desaparece. Las ventanas encendidas bajan un poco y la
  madera del marco toma algo de luz cálida.
- Del ocre de la paleta en el horizonte al lavanda y al azul de la noche, mezclado en luz lineal; la cámara sigue empujando
  despacio (×1,045) para que el cuadro no quede congelado.
- Queda a la vista: el humo y el cuadro de fondo quedan quietos (es un solo cuadro); de cerca, algunos bordes de los edificios del
  fondo a la derecha se ven recortados.
El video del estudio vuelve a durar 25,2 s, como en v20. Render `out/prologo-costuras/v23-s01.mp4`. Gasto: nada.

## v24 — el enganche al próximo episodio (2026-12-17)

Gerson: «el próximo episodio ya no va a ser Huancavelica… Ep. 1 · El Perú en venta (1560–1749)… ese va a ser el último cambio».
- Voz de s10: «Próximo episodio: El Perú en venta.» (antes: «La plata y el mercurio»). Una toma nueva de ElevenLabs con la misma voz y
  los mismos ajustes (`scripts/narracion.py 001-el-hombre s10`): 3,69 s, guion 100 %.
- Tarjetón: PRÓXIMO · «El Perú / en venta» · «Ep. 1 · 1560–1749», en el mismo lugar y tamaño que el anterior.
- Queda a la vista para Gerson: s09 sigue diciendo que Quiroz empieza su último libro «en Huancavelica… en mil setecientos cincuenta
  y ocho» y que Ulloa «perdió». Es un dato del libro y no se tocó; ya no anuncia el próximo episodio.
Render completo para el visto bueno: `out/prologo-completo-v24.mp4` (comprimido a menos de 30 MB).

## v25 — fuera la escena de Huancavelica (2026-12-17)

Gerson: «habría que revisar bien si Quiroz arranca en Huancavelica en 1758, porque tal vez habla algo de antes… deberíamos quitar
esa parte». Cotejado con el texto del libro (`bibliografia/quiroz-2013-texto/Parte_01_PDF_001-103.md`): el cap. 1 («El fracaso de
las reformas coloniales, 1750-1820») abre con Ulloa en Huancavelica (p. 59), pero el mismo capítulo habla de antes: los corregidores
desde «la década de 1560» (p. 68), la venta de cargos desde 1633 (p. 70), Guamán Poma hacia 1615 y Aponte en 1622 (p. 77), Mancera
en 1645 y la visita de la mina en 1649 (pp. 79–80), la visita de la Audiencia de 1654–1672; el cuadro 1.1 va de 1584 a 1821 (p. 124).
«El libro empieza en Huancavelica, en 1758» llevaba a pensar que su historia empieza ahí: no es así.
- s09 sale entera (voz e imagen). s08 («Eso haremos.») pasa directo al mapa del Virreinato de s10 con el corte del canal.
- El Prólogo queda en 13 643 cuadros: 7:34,8 (antes 7:56,1).
- Queda a la vista para Gerson: s08 dice «seguiremos su libro en orden, desde mil setecientos cincuenta», y la regla y el primer
  tramo dicen «1750–1820». Eso es el título del cap. 1, pero choca con el Ep. 1 (1560–1749). No se tocó: cambia la voz de s08.
Render de la unión: `out/prologo-costuras/v25-union-s08-s10.mp4`. Gasto: nada.
