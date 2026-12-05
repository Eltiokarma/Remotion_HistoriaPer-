# Composición en pantalla: dónde va cada cosa (1920 × 1080)

Pedido de Gerson el **5 de diciembre de 2026**: «Necesitamos unas reglas definidas para que lo que mostremos en pantalla esté
alineado. Podemos usar la regla de fotos de dividir la pantalla en 9 y ubicar ahí convenientemente el contenido. Usar bien la
estrategia de pesos para ubicar el texto. Eso tiene que ser una rutina o algo de manual, porque en general todos los videos han
llegado a sentirse desordenados. Cuando se satura de notas escritas, veo ese desorden. No puede ser todo tan recto o estricto:
pueden haber variaciones del 10 %. Sobre el centro, sobre las líneas donde se alinean. O mantener simetría o escalones.»

Este manual vale para todos los episodios. Lo que choca con él está en §8. El motor ya hace cumplir parte (DIRECCION_EXPEDIENTE §22);
lo que sigue pone el criterio detrás de los números y agrega lo que el motor no mide. Herramientas en §9.

**La idea en una línea.** Cada pieza con texto se apoya en una línea de la rejilla o en otra pieza; si no se apoya en nada, el ojo
lo lee como desorden. «Casi» alineado es peor que desalineado: o es la misma línea, o es claramente otra.

---

## 1. La rejilla

Los tercios dividen el cuadro en nueve (3 × 3). Las líneas, en px de pantalla a 1920 × 1080:

| Eje | Línea | Valor | Para qué |
|---|---|---|---|
| x | margen izquierdo | **96** | borde izquierdo de los textos de columna |
| x | tercio izquierdo | **640** | columna de lectura; borde de una masa de texto |
| x | centro | **960** | eje de simetría, poder, solemnidad |
| x | tercio derecho | **1280** | columna del contrapeso |
| x | margen derecho | **1824** | borde derecho de los textos alineados a la derecha |
| y | margen superior | **140** | ningún cartel sube de aquí (el riel llega a 104) |
| y | tercio superior | **360** | horizonte alto, fila de medallones, títulos |
| y | centro | **540** | palabra clave, cita |
| y | tercio inferior | **720** | horizonte bajo, fila de nombres y datos |
| y | margen inferior | **984** | borde de abajo de los textos |

**Puntos fuertes:** (640, 360), (1280, 360), (640, 720), (1280, 720). Lo que el espectador tiene que mirar primero (una cara, el
objeto del dato) va sobre uno o muy cerca. **Columnas:** izquierda 96–640 (centro 320), central 640–1280 (960), derecha 1280–1824
(centro 1552).

**Tolerancia del 10 %: no se mide contra el cuadro, se mide contra el tercio.** Un tercio mide 640 px de ancho y 360 de alto.

- Banda en x: **±64 px** alrededor de 640, 960 y 1280.
- Banda en y: **±36 px** alrededor de 360, 540 y 720.
- Bandas de los márgenes (96, 1824, 140, 984): **±24 px**.

Una pieza **está alineada** si, en x o en y, uno de sus tres puntos (borde, centro, borde) cae dentro de una banda. No hace falta que
el borde y el centro caigan a la vez: la variación del 10 % es lo que evita el cuadro «de regla y escuadra».

**Zona segura.** Texto dentro de x 96–1824, y 140–984. Por fuera de eso hay un tramo duro que el motor sí exige (§22.2: lateral 70,
abajo 1040, ningún cartel de ventana sobre 140). 96 px es el 5 % del ancho, el margen de título seguro de video; la franja 984–1040
queda reservada para los subtítulos, cuando se hagan (CLAUDE §10), y para el rótulo de franja inferior. Un texto entre 70 y 96 px
del borde o entre 984 y 1040 de altura es un aviso; por fuera de 70 o de 1040 es un fallo.

**El empuje de cámara mueve los márgenes** (Ep. 1, ronda de Gerson del 2026-12-05). El empuje lento por defecto dentro de una ventana
(1,04) corre los bordes unos 45 px hacia afuera, y un texto colocado en 96 termina fuera de la zona segura. En una ventana con texto
cerca de los márgenes, el empuje es suave y centrado, `empuje=(960, 540, 1.02)`, y al colocar la pieza se cuenta ese corrimiento.

**Casi alineados.** Entre dos piezas que se ven a la vez, mismo tipo de borde (izquierdo con izquierdo, centro con centro…):

| Diferencia | Se lee como | Qué se hace |
|---|---|---|
| 0–6 px | la misma línea | está bien |
| 7–48 px | error: «casi» | igualar (mover la que tiene menos peso) o separar |
| ≥ 49 px | otra línea, a propósito | está bien si es un escalón (§4) |

(Ejemplo del pedido: tres fichas con x de 410, 432 y 455 son «casi»: se llevan a 432, 432, 432, o se separan 64 o más.)

## 2. Dónde va cada tipo de pieza

| Pieza | Regla | Números |
|---|---|---|
| **Medallón o retrato** | Sobre una línea de x (columna) y todos los de un plano en la **misma y** de centro. Dos tamaños como mucho: protagonista y apoyo. La cara mira hacia el espacio libre (aire en la dirección de la mirada, CLAUDE §5). | misma cy ±6 px; diámetro del apoyo = 0,75 del protagonista |
| **Nombre** | Debajo del medallón, centrado en su eje. Todos los nombres de un plano a la **misma y**. Una sola vez (§20.1). | centro del nombre = centro del medallón ±6 px |
| **Ficha de datos** (cargo, años) | Debajo del nombre, mismo eje y mismo ancho que el nombre. Nombre, ficha y medallón forman una columna con un solo eje. | eje común ±6 px; ancho = ancho del nombre |
| **Texto o ficha suelta** | Se alinea a la izquierda en una columna que ya existe en el plano (el margen 96, el tercio 640 o el 1280). No se centra salvo en el esquema A (simetría) o si es una palabra a pantalla completa. | borde izquierdo en una línea ±64 px; mismo ancho que sus vecinas ±6 px |
| **Cita** | Fondo negro, pantalla completa, 2–3 s, centrada sobre 960 y sobre y = 540 (§20.14). La fuente, una línea de nivel 3 debajo, en el mismo eje. No vuelve a salir. | centro 960 ±64, 540 ±36 |
| **Palabra clave** | Sola. En el centro (poder) o con el borde izquierdo en el tercio 640 sobre la línea 540 (tensión). | |
| **Imagen principal** | Su centro de interés (la cara, el objeto) en un punto fuerte; el horizonte en 360 o en 720, **nunca en 540** (parte la imagen en dos mitades iguales). El texto va en el tercio opuesto. | punto fuerte ±(64, 36) |
| **Flecha y cadena** (corona → flecha → personaje → flecha → tesoro) | Nodos en la **misma y**, sobre 360, 540 o 720. Como mucho **tres nodos por cadena** en pantalla, uno por columna (centros 320, 960, 1552). Pasos iguales: la distancia entre nodos no varía más de 10 %. El rótulo de la flecha, centrado en ella y uno solo. Una cadena más larga se parte en dos planos o en dos hojas del corcho. | misma cy ±6; paso regular ±10 % |
| **Riel y línea de tiempo** | Franja fija 0–104; no se le pone nada encima ni por debajo hasta 140. Las marcas de «de dónde venimos» van pegadas al cursor, no flotando. Los rótulos de abajo (lugar o hecho con ícono) solo dentro de una foto y dos a la vez como mucho. Cuando la cámara se acerca al corcho, ninguna tira ni foto queda bajo el riel (Gerson, 2026-12-05; DIRECCION_EXPEDIENTE §28.3 y §28.4). | §20.2, §20.15, §24.6 |
| **Cifra con su cálculo** | La operación se escribe con palabras: «30 000 ENTRE 200», no «30 000 ÷ 200», porque el «÷» de imprenta se lee como un guion a tamaño de pantalla. La cifra y su cálculo caben en dos líneas (Ep. 1, ronda de Gerson del 2026-12-05). | |
| **Referencia (fuente)** | Esquina inferior derecha de su caja (§24.8). No cuenta como pieza. | |

**Por tipo de plano.**

- *Ventana a pantalla completa (foto viva):* título 140–260; el sujeto en su punto fuerte; los datos en la banda 850–984.
- *Corcho (travelling, varias piezas):* las piezas de una misma idea se agrupan en **una fila o una columna** y el encuadre las
  deja a 110 px de los lados (§22.2). La cámara se corre para que el grupo caiga en un tercio, no en el centro.
- *Acta:* es una pieza grande y simétrica; sus campos van en una sola columna de etiquetas (todas las etiquetas del mismo x), y no
  puede haber una etiqueta que cuelgue sola bajo la foto.

## 3. El peso: dónde va el texto

Peso visual (Block): **tamaño, contraste, tono, color y posición**. Pesa más lo grande, lo oscuro sobre lo claro, lo saturado, una
cara, lo que está arriba o a la derecha, lo aislado. El texto no es adorno: **es el contrapeso de la imagen.**

1. **Primero la masa pesada** (retrato, objeto, imagen principal): se ubica en un tercio o en un punto fuerte.
2. **Después el texto** en el tercio opuesto, o en la franja de abajo (la zona de datos 850–984), con peso de más o menos la mitad
   del de la imagen. Un texto que pesa igual que la imagen compite con ella; uno que pesa un décimo no la equilibra.
3. **El centro se gasta con intención** (poder, solemnidad, la cita, la palabra clave; CLAUDE §5). Si el centro está ocupado, nada
   en los otros dos tercios de esa fila pesa lo mismo.
4. **Nunca centro y esquinas a la vez sin una razón escrita.** Un título centrado más tres notas en las esquinas son cuatro
   centros de atención y ningún orden. Se elige: o la pieza del centro y vacío alrededor, o las piezas en los tercios.
5. **Una jerarquía por plano:** 2–3 tamaños de letra (ventana 46 / 34 / 24; corcho 34 / 28 / 24; §22.5). El tamaño ordena la lectura;
   el contraste y el color se reservan para una sola cosa por cuadro (un acento, §22.5).
6. **Aire.** Cada pieza con texto tiene 24 px como mínimo a su vecina (ventana; 26 px en el corcho). Un plano con la mitad del
   cuadro vacío está bien si el vacío está en la dirección de la mirada o del movimiento.

Prueba de peso: mirar el cuadro a 1/8 del tamaño o con los ojos entrecerrados. Si no se ven dos o tres manchas claras, bien
repartidas entre tercios, el plano está mal pesado.

## 4. Tres esquemas de orden

Todo plano **declara uno**, y no se mezclan en el mismo plano. Si hace falta cambiar de esquema, es otro plano (corte o cambio de hoja
del corcho). Se declara en la nota de la escena (`intencion`) o en el comentario del constructor: «composición: A», «B» o «C».

| | **A · Simetría sobre el eje central** | **B · Escalones** | **C · Asimetría equilibrada por pesos** |
|---|---|---|---|
| Qué es | Dos mitades que se miran sobre x = 960 | Una diagonal de tercio a tercio: cada pieza baja y avanza **un paso regular** | La masa pesada en un tercio y un contrapeso más ligero en el opuesto |
| Números | Pares espejo con centros a la misma distancia de 960 (±64); mismo ancho (±6); misma y | Paso en x de 480–640 (un tercio) y en y de 180–360 (medio a un tercio); cada paso igual al anterior ±10 % (±64 en x, ±36 en y). Máximo 4 escalones | Pesos aproximados 2 : 1 entre los dos lados; el vacío del lado liviano es el aire de la mirada |
| Cuándo | Comparar (dos bandos, antes y después), acta, balanza, una cita | Sucesión y causa → efecto (mina → ingenio → puerto), cadenas de la galería de flechas, una línea de tiempo con tres hitos | Un personaje y sus datos, una foto con su pie, la mayoría de las ventanas |
| Se rompe si | Una pieza de un lado no tiene par; el eje se corre más de 64 px | Un escalón se salta o es más grande que el anterior por más de 10 %; la diagonal cambia de sentido | Los dos lados pesan igual (queda estático) o todo pesa de un lado y nada del otro |
| Texto | Centrado en su columna | Alineado a la izquierda, un renglón por escalón | Alineado a la izquierda, en el tercio opuesto a la masa |

Elegir el esquema por lo que dice la voz: una oposición pide A; un «primero… después… por último» pide B; una persona y lo que
hizo pide C.

## 5. Saturación de notas

Gerson ve el desorden cuando hay demasiadas notas escritas. Una pieza «con texto» es una ficha, tira, cartel, pie, etiqueta de
medallón, rótulo de franja o título; no cuentan las referencias ni los sellos (§24.8). **Tampoco cuentan los topónimos**: el
nombre de un lugar sobre un mapa (QUITO, LIMA, HUANCAVELICA) es parte del mapa, no un rótulo. Se marca con `toponimo=True` y el
comprobador lo salta, aunque igual sale con fundido cuando deja de servir (Gerson, 2026-12-05).

| Límite | Cifra | Por qué |
|---|---|---|
| Rótulos **nuevos** que entran juntos | **2** como mucho, separados 0,5 s o más | ya vigente: CLAUDE §5 y §20.10 |
| Piezas con texto **encendidas** a la vez | **4** como mucho | memoria de trabajo: unas 4 unidades a la vez; es el mismo tope de §22.4 para las ventanas |
| Piezas con texto **visibles** (encendidas + atenuadas) | **6** como mucho | 4 que se leen + 2 de contexto |
| Tamaños de letra en un plano | **2–3** | §22.5 |
| Nodos de una cadena | **3** | §2 |

**Cuando entra la quinta, las anteriores hacen una de estas tres cosas, en este orden de preferencia:**

1. **Se agrupan:** tres datos del mismo personaje son una ficha de tres líneas, no tres tiras.
2. **Se atenúan** al nivel único del motor (§22.4: saturación × 0,4, brillo × 0,74, desenfoque de 1 px; el texto nunca baja de 4,5:1). A
   mano, en las capas de una ventana, que no tienen ese nivel: opacidad **0,55 fija**. Una pieza atenuada solo puede bajar de ahí
   cuando sale. No más de 2 atenuadas a la vez.
3. **Pasan a otra hoja del corcho.** Es la salida cuando el plano se llena (confirmado por Gerson el 2026-12-05). Es el caso de la regla de Gerson «nada se borra» (Ep. 3: «lo ya dicho pasa a otra hoja del
   corcho»): la pieza no desaparece, se queda en su hoja y la cámara se va a la siguiente. En una ventana, el texto viejo sale con un
   fundido de 0,3 s cuando entra el nuevo, y vuelve a estar en la hoja de la foto en el corcho.

Un cartel que no declara cuándo sale está mal: toda capa de texto de una ventana lleva su `sale`.

**Las que se quedan se alinean.** Columna común (mismo borde izquierdo o mismo centro), mismo ancho (±6 px), mismo interlineado
(1,15 del motor), mismo tamaño de letra por nivel de jerarquía, y separaciones iguales entre ellas (±10 %). Si no se puede
alinear lo que queda, falta quitar una.

## 6. Rutina: se corre en cada plano antes de dar una escena por buena

1. **Declarar el esquema** (A, B o C) y el tercio de la masa pesada.
2. **Contar** en el cuadro de más carga: nuevos ≤ 2, encendidas ≤ 4, visibles ≤ 6. Si pasa, agrupar, atenuar o retirar (§5).
3. **Sacar cuadros** de la escena, cada 2 s si lleva carteles (4 s si no):
   `node scripts/cuadros_episodio.mjs <video> <carpeta> 2 --escala 0.5 --solo sNN`
4. **Superponer la rejilla:** `python3 scripts/rejilla_cuadros.py <carpeta> <carpeta>/rej`
5. **Hoja de contactos:** `python3 scripts/hoja_cuadros.py <carpeta>/hoja.jpg <carpeta>/rej/*.jpg --col 3 --ancho 640`
6. **Zona segura:** ninguna pieza con texto en las franjas rojas (x < 70, y > 1040, bajo el riel).
7. **Líneas:** cada pieza con texto toca una banda por un borde o por el centro. Si no, se mueve a la línea más cercana.
8. **Casi alineadas:** ningún par de bordes o centros del mismo tipo entre 7 y 48 px. Se iguala o se separa.
9. **Ejes de la persona:** medallones a la misma altura, nombres a la misma altura debajo, ficha con el mismo eje y ancho que el
   nombre (P26).
10. **Peso:** a 1/8 del tamaño, la masa pesada en un tercio y el texto en el opuesto; ni centro y esquinas a la vez.
11. **Comprobador automático:** `python3 scripts/composicion_comprueba.py videos/<video>/escenas.json --solo sNN`. Cada aviso se
    corrige o se declara en la nota de revisión del episodio con su motivo («composición: se rompe a propósito porque…»).
12. **Anotar** en la revisión el esquema elegido y las excepciones.

El comprobador es **aviso, nunca error**: no frena un episodio terminado. La mirada de los pasos 4 a 10 sigue siendo necesaria: el
programa no ve el peso ni lo que tapa una mascota.

## 7. Ejemplos del Ep. 1 (cuadros reales, `auditoria_composicion_2026-12-05.md`; los segundos son del episodio)

**Bien**

- **Las tres preguntas del expediente** (s00, 72 s): negro, tres líneas centradas sobre 960 y alrededor de 540, la tercera más
  apagada. Esquema A, una idea, sin competencia.
- **«Lo grueso se sacaba más abajo.»** (s03, 408 s, cierre): el borde izquierdo cae sobre el tercio 640 y el renglón sobre 540.
  Esquema C con el vacío a la derecha.
- **Las tres cuentas no entregadas** (s00, 48 s): tres fichas del mismo tamaño, misma altura y paso de 345 y 351 px (un 2 %):
  escalón regular, sin dos que «casi» se alineen.
- **La cita de Ulloa y Juan** (s01, 156 s): fondo negro, centrada, con su fuente debajo en el mismo eje (§20.14).

**Mal**

- **La plaza de Lima, ESC 3** (s03, 8–48 s): llegan a verse **10 rótulos a la vez** (tres placas de nombre, FUE EMBAJADOR, 1702, 1706,
  PIERDE SUS PROPIEDADES, FUERTEMENTE ENDEUDADO, PROMETÍA, TAL VEZ). Ninguno sale; las placas de Castelldosrius, Felipe V y Luis XIV
  están a tres alturas (428, 380 y 360 px en la hoja a escala 0,5) y las tres columnas de datos arrancan en x de 135, 150 y 154:
  «casi alineadas». El 1706 no toca ninguna línea.
- **La placa de Vega** (s00, 48–60 s): el nombre queda pegado al borde izquierdo del cuadro (x < 70) y desplazado a la izquierda del
  eje de su medallón; el «MÁS DE 150 VECES» baja desalineado de los dos.
- **Felipe IV y los criollos ricos** (s02, 218–233 s): dos placas cortadas por los bordes, y entre los tres elementos (medallón,
  dos fichas, figura) no hay línea común.
- **Quito: Felipe V, Ulloa y Jorge Juan** (s01, 112–124 s): 9 rótulos, medallones de dos tamaños y el de Felipe V unos 40 px más
  arriba que los otros dos, y un «ORDEN APARTE» encima del paisaje.

## 8. Choques con las reglas existentes y cómo quedan

| Choca con | Qué dice | Cómo queda |
|---|---|---|
| CLAUDE §5: «No van más de dos rótulos a la vez» | Es del 29-nov, anterior al motor | Se lee como **rótulos nuevos entrando juntos** (así lo aplica P2). Lo que cabe en pantalla son **4 encendidas, 6 visibles** (como §22.4). Propuesta: que CLAUDE §5 diga «dos nuevos a la vez, cuatro en pantalla» |
| §22.2: margen lateral 70 | El motor falla por debajo de 70 | Se mantiene como límite duro. 96 es el objetivo; entre 70 y 96 es aviso, no fallo |
| §22.4: corcho con 5 piezas encendidas (1 sujeto + 2 datos + 1 relación + 1 lugar) | Cuenta fotos, imágenes y flechas, no solo texto | No choca: las 5 piezas incluyen cosas sin texto. Con texto, 4 |
| §22.2: retícula de 20 px | Módulo del motor | Las líneas de §1 se redondean al módulo de 20 cuando una pieza se coloca por el motor: 640, 960, 1280, 360, 540, 720, 140, 980. 96 → 100; 984 → 980 |
| §20.16 / P26 (alineación de medallones y nombres) | Ya vigente | Este manual lo generaliza a todas las piezas y le pone números |
| CLAUDE §5: «El centro con intención; los tercios para tensión» | Principio | Se queda; §3.3 y §3.4 lo vuelven operativo |
| El Ep. 3, «pasa a otra hoja del corcho» (`pendientes_2026-12-05.md`) | Confirmada por Gerson el 2026-12-05 | Cuando el plano se llena, la salida es pasar a otra hoja del corcho (§5.3) |

## 9. Herramientas

- `scripts/rejilla_cuadros.py`: superpone tercios, centro, márgenes y bandas de ±10 % a cuadros sueltos.
- `scripts/composicion_comprueba.py`: avisos de saturación, piezas sin línea, casi alineadas y fuera de zona segura. Los constructores
  de los episodios 1 y 3 lo corren al final (se apaga con `--sin-composicion`). Es opt-out y solo imprime avisos; no escribe en
  `escenas.json` ni cuenta como error.
- Qué no hace: no mide el peso visual, no sabe lo que tapa una mascota ni mide piezas fuera del cuadro de cámara. Las ventanas se
  detectan con la cámara cerca (escala ≥ 2,2) y dentro de la foto; las tomas de mapa (escala < 0,7) no se miden.
