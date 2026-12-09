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

