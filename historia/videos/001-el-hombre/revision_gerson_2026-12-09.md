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

### Puntos 1, 3, 4, 5 y 6 · timeline, Lima y archivo (s00, cierre de s01, s02) — hecho el 2026-12-09

- **1 · El timeline de la serie (0:00–0:26).** La escena `Mesa` dibuja ahora el mismo riel de cuadro de los episodios
  (`RielCuadro` de `src/components/expediente/Linea.tsx`, el del motor `scripts/riel_motor.py`), con `props.riel`. Su línea es
  [`linea.json`](linea.json): 1740–2015 con los diez tramos de la serie y el epílogo (`../mapa-serie.md`), leída con el lector del
  motor (`expediente_lib.leer_linea`). En s00 el cursor está en 1820 con «Desde mil ochocientos veinte», cuenta hasta 2000
  («1820–2000», la marca de 1820 queda) y vuelve a 1750 («COLONIA») con «desde la colonia». Reemplaza la regla de arriba
  (1820–2000), que decía lo mismo; **la regla secundaria del 0:17 (1740–2000, los cuatro botines) se mantiene**. El constructor
  falla si el cursor llega a un año antes de que la voz lo diga (`riel_comprueba`).
- **3 · De vuelta a la mesa y al timeline (0:51–0:59).** Con «Murió» entra la mesa de madera, el riel en 2012 llega a 2013 con
  «enero de dos mil trece», y siguen «ENERO DE 2013», el libro (mayo de 2013) y «ESE HOMBRE». Lo anterior es el video del estudio
  (otra conversación); empalma en ese segundo.
- **4 · La foto de Lima (0:59).** `v10/lima-1956.png`: la Plaza San Martín recreada desde una foto real de c. 1951 (Commons,
  dominio público): el cine Metro, los portales, el tranvía, autos y ropa de la época. Cae a la mesa bajo el riel cuando el cursor
  va de 2013 a 1956, y la cámara entra en ella hasta que llena el cuadro, sin corte (la foto es el lugar; la cámara parte de 0,52).
- **5 · La transición Lima → piscina (1:08).** Tres puentes nuevos en vez de uno: la avenida con tranvía, Miraflores y el
  malecón, el acantilado de la Costa Verde que llega a las tribunas. El paneo pasó de 4000 px en 1,8 s a 6000 px en 5,0 s.
- **6 · El fondo del archivo (1:25).** `v10/archivo-lima.png`: la sala de lectura de la Biblioteca Nacional del Perú, desde sus
  fotos de Commons, y un puente nuevo piscina → archivo que termina en su estante. Cueto, el libro e «inagotable» se recompusieron
  sobre el fondo nuevo (la etiqueta de Cueto salía del margen).
- **Cómo se midió.** Cuadros fijos del 0:00 al 1:27 (uno por segundo, y cada 0,5 s en s02) en `historia/out/cuadros/rev1209/`
  (fuera de git), con la rejilla de `COMPOSICION_PANTALLA.md`. Cada imagen se miró con recortes a resolución completa: dos se
  corrigieron con edición (letras falsas en la placa y los toldos; moños, un escudo con letras y retratos con rostros inventados
  en el archivo) y un puente se rehízo porque repetía la sala. Validar, typecheck y reglas sin errores. Trabajos, modelo y fotos
  de referencia en [`fuentes.md`](fuentes.md); lo aprendido, en [`../ESTILO_VIDEO.md`](../ESTILO_VIDEO.md).
- **Pendiente:** que Gerson lo vea; los `[VERIFICAR]` de licencias (Higgsfield y las dos fotos de la Biblioteca Nacional, usadas
  solo como referencia).
