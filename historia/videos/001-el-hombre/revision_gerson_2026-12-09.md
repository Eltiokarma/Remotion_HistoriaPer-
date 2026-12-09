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
   Para corregir los dos hay que rehacer esos clips (el 1 y el 3), y Higgsfield no aceptó más generaciones en esta sesión.
   El modelo de video lo decide Gerson.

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
  una casona limeña genérica, generada de nuevo.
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
