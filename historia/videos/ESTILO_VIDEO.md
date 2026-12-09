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
