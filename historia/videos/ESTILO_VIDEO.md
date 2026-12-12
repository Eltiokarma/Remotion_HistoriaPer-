# Estilo de las imágenes y los videos generados

Pedido de Gerson el 2026-12-09: «definamos un estilo para los videos», y que lo aprendido en el piloto (Prólogo, 0:00–3:00,
[`001-el-hombre/revision_gerson_2026-12-09.md`](001-el-hombre/revision_gerson_2026-12-09.md)) quede para los que vienen.
Manda sobre cualquier prompt suelto. Se amplía al final de cada ronda, en «Lo aprendido», con la fecha y el caso.

## 1. El aspecto

- **Ilustración grabada y acuarela sepia:** línea fina de grabado, lavado de acuarela cálido y papel con grano. Es el mundo
  del Ep. 3 y del Prólogo. Nunca fotorrealismo de stock, nunca un 3D brillante ni una caricatura.
- **Realista en lo que muestra, ilustrado en cómo lo muestra.** Cuando se trata de un lugar o un suceso real (la Plaza San
  Martín en 1956, la nacionalización de la IPC), se parte de **fotos reales de la época** buscadas en internet como
  referencia de composición, arquitectura, ropa, vehículos y luz. Se recrea en nuestro estilo; no se inventa la escena.
- **Paleta:** la del episodio (`escenas.json → paleta`). En los videos se corrige el color con `teoria-del-color`: los
  negros levantados al tono de la tinta, las altas luces al papel, y la saturación contenida (como el grado de la Mesa).
  Un clip no se separa del cuadro que lo rodea.
- **Sin texto legible** dentro de la imagen. Los textos los pone Remotion.

## 2. Lo que delata a la IA («AI slop») y se revisa siempre

Cada imagen o video se mira **de cerca**, con recortes a resolución completa, antes de entrar al montaje.

- **Gente clonada:** el mismo pelo, la misma ropa o la misma postura repetidos en una multitud.
- **Objetos sin sentido:** libros apilados donde no van, cosas que flotan, manos con dedos de más.
- **Geografía o perspectiva imposibles:** París junto al mar, un muelle que se funde con una mesa, dos horizontes.
- **Época equivocada:** autos, ropa, carteles o edificios que no son de ese año.
- **Lo genérico de postal:** el atardecer perfecto, el cielo de catálogo, la simetría de render. Si podría ilustrar
  cualquier ciudad, está mal: tiene que verse *esa* plaza.
- **Texto falso:** letras inventadas en carteles, periódicos o listas. Mejor líneas ilegibles.

Se corrige con una edición sobre la misma imagen (el modelo de imagen con ella como referencia y un pedido que diga qué
conservar y qué cambiar) antes que regenerando todo.

## 3. Personas reales

Retrato de dominio público, redibujo de una foto libre (con su autor y su licencia en `fuentes.md`), redibujo de una foto que
dé Gerson, o silueta sin rasgos. **Nunca una cara inventada** (lección I2). Si una escena pide a la persona de espaldas o en
reflejo, el rostro (cuando se ve) sale de su medallón ya aprobado.

## 4. El movimiento

- **Lento y con peso.** Nada de cortes secos entre lugares.
- **Paneos laterales:** pasan por imágenes intermedias que unen los dos lugares (`celdas_puente`, Prólogo). Si el paneo
  todavía salta, se agregan más intermedias (dos o tres) antes que acortar el viaje.
- **Viajes verticales:** carrusel sin cielo, donde cada imagen empieza donde termina la otra (s03 del Prólogo). Tiene que
  durar lo suficiente para leerse y no sentirse rígido.
- **Video generado:** cámara casi quieta y cambios graduales (la luz, las fachadas, la gente que camina). **Un plano se
  pide entero, en un solo clip** (Gerson, 2026-12-09): Happy Wan hace hasta 45 s con transiciones naturales. No se arma un
  plano pegando clips de 5 s: no sirven y cada unión es una costura. Antes de generar, la ficha de video aprobada por
  Gerson (modelo, resolución, segundos y costo cotizado): skill `producir-episodio`, Fase 3.
- **Dirección y montaje:** `diseno-y-animacion` y `estructura-visual-motion`. Toda cámara con motivo (historia/CLAUDE.md §4).

## 5. La composición

`alineacion-visual` con la rejilla de [`COMPOSICION_PANTALLA.md`](COMPOSICION_PANTALLA.md): todo objeto alineado a la
rejilla y al timeline, nada que pise a otro, ningún título que se salga de su etiqueta.

## 6. Registro

Cada imagen y video va en `fuentes.md`, con:
- el trabajo de Higgsfield, el modelo y un resumen del pedido;
- las fotos de referencia usadas (enlace);
- que es una recreación ilustrada;
- la licencia de la herramienta, marcada [VERIFICAR].

Se sube a R2 en la misma sesión (historia/CLAUDE.md §1.1·5).

## Lo aprendido

- **2026-12-08 · Prólogo, ronda estética.** Cuatro imágenes delataban a la IA: multitud clonada, libros sin sentido, París
  sobre el mar, muelle fundido con una mesa. Se corrigieron con edición sobre la misma imagen. Un puente con un marco vertical
  en su borde dejaba una franja visible a media transparencia: se recorta el borde antes de difuminarlo. El puente aparece
  solo durante su paneo (`en` → `sale`), para no velar los bordes de los lugares cuando la cámara descansa.
- **2026-12-09 · Prólogo 0:00–3:00 (Gerson).** La calle de Lima, el fondo del archivo y el carrusel de s03 todavía
  «parecen IA». Desde ahora, los lugares y sucesos reales parten de fotos reales de la época. La transición de 1:08 necesita
  dos o tres imágenes intermedias más.
- **2026-12-09 · Prólogo, s04 (la calle de Lima en un minuto).** Un cambio lento de época se arma con cuadros clave editados
  sobre **la misma imagen** (así no se mueve la arquitectura) y clips de cuadro inicial a cuadro final, de 14 s cada uno.
  - Cuando dos cuadros difieren mucho (un tranvía que está y luego no), el modelo de video tiende a resolverlo con una
    disolvencia de un segundo, con gente translúcida, o tapándolo con un vehículo que cruza en primer plano. Se revisa cada clip
    con hojas de cuadros a 2–3 por segundo, no a 1.
  - Ayuda que de un estado al siguiente cambie poco. Si un objeto grande desaparece, más vale un estado intermedio que lo saque
    del cuadro.
  - El último cuadro de un clip y el primero del siguiente no son idénticos aunque partan del mismo cuadro clave (diferencia
    media de 6–8 niveles, contra 1,4 entre cuadros seguidos). Un fundido de 0,5 s entre ellos no deja fantasmas, porque los dos
    muestran lo mismo.
  - El color se corrige con un solo grado para todo el clip, medido en la banda que se ve en pantalla, no en el cuadro entero.
  - Dentro de una franja angosta, se encuadra lo que cambia: aquí, la calzada y la gente, no los balcones.
- **2026-12-09 · Prólogo, s03 (punto 7, el carrusel vertical).** Un collage con varios sucesos en una sola imagen alta delata a
  la IA: todo se mezcla y nada se ve de época. Va mejor **un suceso por imagen 16:9**, recreado de su foto real, con los
  tramos apilados.
  - **Fotos.** Salen de **Wikimedia Commons**: las categorías «1970 in Lima» y «Land reform in Peru», y las fotos de los
    artículos del golpe y de la IPC. Desde el contenedor, la API de Wikimedia responde 429 y 403. Las páginas se leen con un
    agente de lectura web, y las fotos se importan a Higgsfield por URL (`media_import_url`).
  - **Lo que delató a la IA:**
    - **el mismo peinado** en todos los postulantes: es un clon por el pelo aunque la ropa varíe;
    - **tres blindados idénticos con un emblema inventado**: se pide cada vehículo por su modelo;
    - **un arco con dos discos sin sentido**.

    Se corrigió con edición sobre la misma imagen.
  - **Edificios reales.** Lo que copia un edificio real y reconocible (la Casa de Osambela) afirma algo sobre ese edificio. Si no
    hay fuente, se pide una fachada genérica de la época.
  - **Uniones.**
    - Que se pisen **150 px** con el borde difuminado. Con 270 px, la gente del borde quedaba translúcida sobre el tramo de abajo.
    - Si dos tramos repiten lo mismo en el borde (dos rejas), se recorta uno en vez de fundirlo.
    - Se revisan a tamaño real, no en la hoja de contactos.
  - **Viaje vertical.** Mejor un solo viaje continuo que frenadas en cada suceso, que se sienten rígidas. Pero un `solemne`
    único de 6 s pasa por el doble de la velocidad media a mitad de camino. Unos tirones `natural` que se pisan (cada 0,8 s,
    de 3,5 s, a metas parejas), más un `solemne` que asienta, dan una velocidad pareja. Se simula antes con las curvas de
    `easings.ts`.
  - **Voz.** Sus palabras se miden con `scripts/marcas_voz.py` (faster-whisper) antes de atar la cámara y los afiches. La
    estimación por letras erraba hasta 0,4 s.
  - **Color.** Si la escena tiene un acento rojo (los afiches), los tramos bajan su saturación a 0,85 para quedar en sepia y ocre.
- **2026-12-09 · Prólogo, el video del estudio (s01, 0:26–0:51).** Lo que funcionó y lo que costó:
  - **Los cuadros clave se hacen en cadena, por edición.** Se genera uno (el escritorio) y los siguientes salen de editar
    el anterior («cambia solo la postura», «cambia solo el cielo»). Así la mesa, la lámpara, las pilas de papel y la ventana
    son los mismos en todos y el modelo de video no tiene que inventar nada entre dos cuadros.
  - **Cuadro inicial y final solo entre dos vistas del mismo encuadre.** Con cámara quieta (escribe → levanta la cabeza; la
    ventana de noche → la ventana al amanecer) el clip sale limpio. Entre dos encuadres distintos (del escritorio a la
    ventana), el modelo no mueve la cámara: **funde** una vista en la otra, y durante medio segundo se ven dos torres y una
    cabeza transparente. Pedirle «sin fundido» en el pedido no lo arregla. Un movimiento de cámara se genera **solo con el
    cuadro inicial**, y lo que sigue parte de su último cuadro.
  - **Se revisa el movimiento cuadro por cuadro**, no solo la hoja de un cuadro por segundo: el defecto de arriba dura diez
    cuadros y en la hoja no aparece. Receta: `ffmpeg -ss <t> -i clip.mp4 -vf "fps=6,scale=960:-1,tile=2x3"`.
  - **Rostros en video: no.** El reflejo del rostro salía bien en el cuadro fijo (sacado del medallón) y Gerson lo quitó al
    verlo: en movimiento el rostro no mantiene al personaje. Una persona real, en un clip generado, va de espaldas, en
    silueta o fuera de cuadro; el rostro queda para el medallón.
  - **El color se corrige al unir, con una curva medida**, no a ojo: negro → tinta de la paleta, blanco → papel,
    saturación ×0,9 y grano (`001-el-hombre/estudio_video.py`, con `--mide`). La Mesa aplica encima su grado.
  - **Antes de generar video se confirma el modelo con Gerson.** No se lanzan dos tomas de lo mismo ni se prueba «mientras
    tanto» en otro modelo. Primero una toma corta, se mira de cerca, y recién entonces lo demás.
  - **El plano se pide entero.** El video del estudio se armó con tres clips (14 + 5 + 6 s) y quedó con una costura. Gerson,
    al verlo: los clips de 5 s no sirven; con Happy Wan el plano completo (hasta 45 s) sale en un solo trabajo y las
    transiciones son naturales. Lo de arriba sobre encadenar clips vale solo como registro de lo que se hizo, no como método.
  - **Ningún video sin ficha aprobada por Gerson:** modelo, resolución, segundos y costo cotizado, antes de lanzar. Sin
    lotes, sin tomas duplicadas y sin otro modelo «mientras tanto» (skill `producir-episodio`, Fase 3).
- **2026-12-09 · Prólogo 0:00–1:27 (timeline, Lima de 1956, puentes y archivo).**
  - **Foto real primero, después la recreación.** La Plaza San Martín sale de una foto de c. 1951 (Commons, dominio público):
    el modelo de imagen con la foto y una ilustración del episodio como referencias conserva la composición, el edificio del
    cine Metro, los portales, el tranvía con su trole y los autos de la época. Sin la foto, la calle «parece IA» aunque esté
    bien dibujada.
  - **Lo que todavía se cuela, y se corrige con edición:** letras falsas en placas, toldos y escudos; legajos atados con moños de
    regalo; **retratos colgados en la pared con rostros inventados** (prohibido, lección I2). Pedir en el prompt «sin letras,
    sin rostros» no alcanza: hay que mirar los recortes.
  - **Entrar en una foto sin costura:** la foto ya es el lugar (2040 px en el centro del mundo) y la cámara empieza alejada
    (0,52) sobre una mesa ampliada en la misma proporción, que se ve igual que la de la escena anterior; el acercamiento termina
    en 1, con la foto a resolución completa. Cambiar una foto chica ampliada por el lugar con un corte deja un salto de nitidez
    que se ve (medido: diferencia media 10,3 en el cuadro del corte, contra 0 y 1,2 al lado).
  - **Los puentes se atenúan como sus vecinos** (el mismo `apaga`): sin eso, un puente a plena luz junto a un lugar a 0,5 se ve
    de otro color. Y su borde fundido, angosto (260 px) y pegado al borde del vecino: un fundido ancho deja dobles imágenes
    (la tribuna de la piscina dos veces) y, si el puente está a la vista con la cámara quieta, un fantasma.
  - **Varios puentes encadenados:** generar cada uno con sus dos vecinos como referencia (el de la izquierda y el de la derecha),
    a 21:9, y fundirlos con un borde transparente gradual. Un puente que repite el lugar de destino (la misma sala, el mismo mapa) da dos
    lugares pegados: se pide que su tercio final sea solo el borde del vecino. Más imágenes no bastan si el
    viaje es igual de rápido: el paneo de 1:08 pasó de 4000 px en 1,8 s a 6000 px en 5,0 s.
  - **El riel de la serie en una escena Mesa:** `props.riel` dibuja el mismo `RielCuadro` de los episodios desde un `linea.json`
    (lector del motor: `expediente_lib.leer_linea`). El cursor no llega a un año antes de que la voz lo diga
    (`riel_comprueba` en el constructor del Prólogo). Se retira cuando el viaje es de lugar y no de tiempo.
- **2026-12-12 · Prólogo, costuras del paneo (Gerson: «estudia la imagen para pegarlas frame a frame»).** Un puente no se funde con
  su vecino en una rampa ancha: en la franja se ven las dos imágenes, edificios fantasma. Se arma la tira con las posiciones
  reales, se mira a tamaño real y se corta por la costura de menor diferencia y detalle (`001-el-hombre/diseno/costuras_s02.py`),
  con un borde corto. La costura no cae dentro del cuadro mientras la cámara reposa. Una capa con paralaje no se pega fija a un
  puente: hay que prolongarla para que su borde termine en algo, como el final de una tribuna. Un paneo que pasa de ~40 px por
  cuadro se ve a saltos aunque las costuras estén bien: lleva `obturador` (90°, una submuestra cada 3 px).
  Cuando el lugar vecino tiene paralaje, o cuando el puente se ve con la cámara quieta, el puente va opaco solo entre las dos
  vistas en reposo y corta justo fuera del cuadro (s05). Al revés, cuando un lado es cielo y el otro una ciudad que empieza con
  edificios, el corte queda como una pared y el fundido ancho, que se lee como bruma, es mejor (s06): se decide mirando los
  cuadros de a pares, no por regla.
- **2026-12-12 · Juntas que no se pegan: se retocan o se tapan (Gerson aprobó el retoque en fal.ai).** Cuando dos puentes
  dibujan cosas distintas en el mismo lugar (dos acantilados a distinta distancia), ninguna costura las une: se arma el montaje
  en reposo, se retoca entero en fal.ai (`nano-banana/edit`, «une las juntas en un solo dibujo») y se toma solo la franja de
  la junta, con el color igualado (`001-el-hombre/diseno/costa_verde_v12.py`). `flux-pro/v1/fill` con una máscara vertical
  inventó viñetas, faroles y una segunda piscina. Lo que tiene paralaje y debe empalmar con un puente se deja sin paralaje y se
  extiende hasta un borde que termina en algo (`bria/expand`: la tribuna termina en un muro). Y cuando los horizontes no
  coinciden y la paralaje impide alinearlos, la junta se tapa con un objeto en primer plano, el pilar del balcón en
  `biblioteca_mar_v12.py`. Ojo con mezclar contra píxeles vacíos: una rampa sobre una zona sin imagen deja una raya oscura que
  solo se ve en el render.
