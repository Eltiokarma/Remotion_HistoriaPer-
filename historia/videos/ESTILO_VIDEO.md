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
- **Video generado:** cámara casi quieta y cambios graduales (la luz, las fachadas, la gente que camina). Un clip largo se
  arma encadenando clips cortos por su último cuadro, sin costuras visibles.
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
