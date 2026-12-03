# Ciclos v6 de las mascotas: más cuadros (3 de diciembre de 2026)

Nota de Gerson al animatic A5 (`DIRECCION_EXPEDIENTE.md` §21·3): «su movimiento necesita más cuadros todavía». Esta tanda duplica los cuadros de cada ciclo y agrega las acciones y los empalmes que piden las escenas, pensados para **12 cuadros por segundo en pantalla**. **Nada está aprobado por Gerson** y **el episodio todavía no los usa**: los ciclos v5 siguen en su sitio, sin tocar.

**Para quien los adopte (lo que hay que saber en un minuto):**

- Carpeta: `public/compartido/imagenes/expediente/mascotas/{gato,cuervo}/ciclos/v6/`. Nombre: `mascota-accion[-lado]-NN.png`, con **NN de dos cifras** (`01`…`16`); en v5 era de una.
- Todos los cuadros de una acción tienen el **mismo lienzo** y el **mismo punto de apoyo** (columna «apoyo», en píxeles del lienzo, lado de la hoja; en el espejo, `x = ancho − x`). Se alternan sin mover la imagen.
- **12 fps**: a 30 fps de video, cambiar de cuadro cada 2,5 cuadros de video (`Math.floor(frame * 12 / 30) % n`). Un ciclo de 16 dura 1,33 s; uno de 8, 0,67 s. Las acciones de «bucle: no» se tocan una vez y se quedan en su último cuadro, o empalman con la siguiente.
- **El desplazamiento lo pone el motor**: las hojas dan la pose, no el viaje. El vuelo y el paso están «en el sitio». En aterrizar, despegar, robar y saltar, la altura dentro del lienzo sí viene dibujada (los cuadros «en el aire» de la columna de apoyo), para que el salto y el despegue no haya que inventarlos.
- **Talla**: dentro de v6, todas las acciones de una mascota están a la misma talla (se igualó por el área del ojo o por el alto de pie), así que se encadenan sin saltar de tamaño. Excepciones, a la talla de su hoja por ser de primer plano: `cuervo-espia` (× 0,73 para igualarlo al resto) y `gato-asoma`. **Contra v5 la talla cambia** (v5 tenía una talla distinta por acción). Para que la mascota se vea del mismo tamaño que hoy, la escala con que se dibuja el cuadro v6 (píxeles de pantalla por píxel de imagen) es la del v5 por: vuelo 1,00 · cuervo-camina 1,33 · aterriza 0,90 · espía 1,17 · cuervo-espaldas 0,96 · gato-camina 0,92 · gato-cola (antes `gato-sentado`) 1,37 · gato-espaldas 0,91 · asoma ≈ 1,00. Son factores medidos por el ojo o por el alto de pie, no por el lienzo (que también cambió): conviene comprobarlos a ojo al adoptarlos.
- Medidas completas por acción (lienzo, ancla, alto y ancho por cuadro, área del ojo, paso entre cuadros, lista de archivos): [`medidas_ciclos_v6.json`](medidas_ciclos_v6.json).

## Acciones

| Acción | Archivos (en `…/ciclos/v6/`) | Cuadros | Lienzo | Bucle | fps | Apoyo · (x, y) | Método | Créditos | Estado |
|---|---|---|---|---|---|---|---|---|---|
| ciclo de vuelo (v5: 8) | `cuervo-vuelo-{izq,der}-NN.png` | 16 | 513 × 687 | sí | 12 | pico · (10, 366) | hoja 4k 8×2 | 3,25 | hecho |
| NUEVO · vuelo con la moneda en el pico | `cuervo-vuelo-moneda-{izq,der}-NN.png` | 16 | 529 × 677 | sí | 12 | pico (borde de la moneda) · (10, 386) | hoja 4k 8×2, con la hoja del vuelo como referencia | 3,25 | hecho |
| NUEVO · gira en vuelo, de izquierda a derecha | `cuervo-gira-{izq-a-der,der-a-izq}-NN.png` | 12 | 683 × 561 | no | 12 | centro del cuerpo · (343, 295) | hoja 4k 6×2 | 3,25 | hecho |
| de vuelo a posado (v5: 4) | `cuervo-aterriza-{izq,der}-NN.png` | 8 | 754 × 731 | no | 12 | garras; 1–3 en el aire · (330, 557) | hoja 2k 4×2 | 2 | hecho |
| NUEVO · de posado a vuelo | `cuervo-despega-{izq,der}-NN.png` | 8 | 732 × 750 | no | 12 | garras; 5–8 en el aire · (312, 740) | hoja 2k 4×2 | 2 | hecho |
| ciclo de paso (v5: 6) | `cuervo-camina-{der,izq}-NN.png` | 12 | 448 × 521 | sí | 12 | suelo y centro del cuerpo · (232, 511) | hoja 4k 6×2 | 3,25 | hecho |
| estira el cuello, ladea la cabeza, parpadea (v5: 4) | `cuervo-espia-{der,izq}-NN.png` | 8 | 483 × 691 | sí | 12 | suelo y cuerpo (el cuerpo no se mueve) · (181, 681) | hoja 2k 4×2 | 2 | hecho; en 2–3 asoma el otro ojo (cabeza en tres cuartos) |
| de espaldas, caminando en el sitio (v5: 4) | `cuervo-espaldas-NN.png` | 8 | 379 × 663 | sí | 12 | suelo y centro del cuerpo · (196, 653) | hoja 2k 4×2 | 2 | hecho; voltea la cabeza en 3 y 7 |
| NUEVO · picotea la moneda, la agarra y despega con ella | `cuervo-roba-{der,izq}-NN.png` | 16 | 601 × 663 | no | 12 | garras; 12–16 en el aire · (336, 640) | hoja 4k 8×2 | 3,25 | hecho |
| ciclo de paso en dos patas (v5: 8) | `gato-camina-{der,izq}-NN.png` | 16 | 468 × 801 | sí | 12 | suelo y cabeza · (235, 791) | hoja 4k 8×2 | 3,25 | hecho |
| NUEVO · de caminar a sentado | `gato-sienta-{der,izq}-NN.png` | 8 | 506 × 727 | no | 12 | suelo y cabeza · (286, 717) | hoja 2k 4×2 | 2 | hecho |
| sentado, mueve la cola y parpadea (v5: gato-sentado, 4) | `gato-cola-NN.png` | 8 | 452 × 657 | sí | 12 | suelo y cabeza (el cuerpo no se mueve) · (282, 647) | hoja 2k 4×2 | 4 | hecho a la segunda (la primera pasaba la cola de un lado al otro de golpe) |
| de espaldas, caminando en el sitio (v5: 4) | `gato-espaldas-NN.png` | 8 | 414 × 794 | sí | 12 | suelo y cabeza · (232, 784) | hoja 2k 4×2 | 2 | hecho |
| se asoma por un canto y pide silencio (v5: 4) | `gato-asoma-{der,izq}-NN.png` | 8 | 419 × 763 | no | 12 | el canto (borde recto) y la punta de las orejas · (10, 10) | hoja 2k 4×2 | 4 | hecho a la segunda (la primera cerraba los ojos con ceño en 7–8: cambio de rasgos) |
| NUEVO · salto de susto: anticipación, salto, caída | `gato-salta-NN.png` | 12 | 660 × 996 | no | 12 | suelo y pies; 5–9 en el aire · (301, 986) | hoja 4k 6×2 | 3,25 | hecho |
| NUEVO · mira, voltea, agarra el pescado, lo abraza y arranca | `gato-roba-pescado-{der,izq}-NN.png` | 8 | 560 × 753 | no | 12 | suelo y pies · (201, 743) | hoja 4k 8×2 (fila de arriba) | 3,25 | hecho; en el 2 voltea la cabeza (cara de tres cuartos hacia atrás) |
| NUEVO · carrera en bucle con el pescado | `gato-huye-pescado-{der,izq}-NN.png` | 8 | 532 × 688 | sí | 12 | cabeza; la altura es la de la celda · (356, 333) | la misma hoja (fila de abajo) | (misma hoja) | hecho |

180 cuadros distintos; 324 archivos con los espejos. El lado que se nombra primero es el de la hoja; el otro es su espejo por programa (como en v5). Sin espejo: los de espaldas, la cola y el salto (de frente).

## Empalmes (para que no haya cortes)

- **Cuervo, llegar y posarse:** `vuelo` → `aterriza` (01–08) → queda en `aterriza-08`, o sigue `espia` o `camina`.
- **Cuervo, irse:** de pie → `despega` (01–08) → `vuelo`.
- **Cuervo, cambiar de dirección:** `vuelo-izq` → `gira-izq-a-der` (01–12) → `vuelo-der`. El espejo hace el giro contrario.
- **Cuervo, el robo:** `roba` (01–16: mira la moneda, ladea la cabeza, mira a cámara, picotea en el 05, la agarra en el 07, se agacha en el 10 y despega en el 12) → `vuelo-moneda` en bucle.
- **Gato, llegar y sentarse:** `camina` → `sienta` (01–08) → `cola` en bucle.
- **Gato, el robo:** `roba-pescado` (01–08: mira, voltea a ver si lo ven, agarra en el 05, abraza en el 07, arranca en el 08) → `huye-pescado` en bucle.
- **Gato, el susto:** de pie → `salta` (anticipación 03–04, en el aire 05–09, caída 10, se recupera 11–12). Es un susto chico; **no reemplaza** la sorpresa de fondo rojo, que sigue reservada para el escalón 3 (§20·5).
- Entre acciones de hojas distintas el dibujo no es idéntico trazo por trazo (cada hoja es un dibujo nuevo del mismo personaje): el cambio de una a otra se nota menos si cae en un cuadro de movimiento amplio (alas abiertas, paso) que en una pose quieta.

## Cómo se hicieron y por qué así (comparación de métodos)

Se probó la misma acción, el vuelo del cuervo, de cuatro maneras:

| Método | Resultado | Costo | Decisión |
|---|---|---|---|
| **Intermedio suelto**, con los dos cuadros vecinos de v5 como referencia (`gpt_image_2_6`, 1k) | El dibujo es del mismo cuervo, pero salió casi igual al segundo cuadro (no a medio camino) y con otro tamaño y otra posición en el lienzo: habría que registrar cada uno a mano | 1,25 por cuadro (unos 100 créditos para toda la tanda) | descartado |
| **Hoja completa de la acción** (16 poses en una imagen 4k, cuadrícula de 8 × 2; la hoja v5 como referencia) | 16 cuadros del mismo cuervo, cuerpo y ojo iguales (el área del ojo varía 1,3 % entre cuadros), alas en pasos parejos, fondo transparente | 3,25 por acción de 12–16 cuadros; 2 por acción de 8 (2k) | **elegido** |
| **Clip de video** (`seedance_2_0`, modo `fast`, 720p, 4 s, desde el cuadro inicial sobre verde clave) | Mantiene los rasgos y el cuervo no se mueve del sitio, pero el aleteo no es parejo (se queda 6–7 cuadros con las alas abajo y sube de golpe), no cierra en bucle, el cuervo mide unos 330 px y trae la compresión del video; además habría que quitar el verde | 10 por acción | descartado: tres veces más caro y peor |
| **GIF nativo** de `gpt_image_2_6` (16 cuadros, 1024 × 1024) | el trabajo falló en Higgsfield (`cbe656d1-…`); no se cobró | 0 | no disponible |

Pruebas guardadas en `out/mascotas/pruebas/` (`par.jpg`, `video-vuelo.mp4`, `video-zoom.jpg`).

**Corte y registro:** `python3 videos/005-la-plata-y-el-mercurio/recortar_ciclos_v6.py [accion …]` desde `historia/` (unos 3 minutos todo). La tabla de acciones está en `ciclos_v6_acciones.py`. Las hojas originales quedan en `…/mascotas/hojas-v6/` (las dos descartadas, con el sufijo `-descartada`).

## Control de calidad

**Por programa** (en `medidas_ciclos_v6.json`):

- *Tamaño*: área del ojo cuadro a cuadro. En las acciones de perfil del cuervo varía entre 0,7 % y 1,4 %; donde un cuadro se salía más de 1,5 % se igualó a la mediana (`factor_por_cuadro`). En espía, gira, asoma y salta el ojo cambia a propósito (parpadea, se ve de frente, se agranda del susto) y no se usó como regla.
- *Registro*: cada cuadro se pega con su ancla en el mismo píxel. Lo suelto (la moneda en el suelo, el pescado en el aire) no cuenta para el ancla. Se comprobó con la «cebolla» (`out/mascotas/<accion>-cebolla.png`: todos los cuadros encimados; lo que no debe moverse sale nítido).
- *Saltos*: 1 − IoU entre cuadros vecinos; se marca el paso que pasa del doble de la mediana. Marcados: `gato-asoma` tras 01 y 03 (es la entrada: de una oreja a media cara; se suaviza si el motor además lo desliza desde el canto) y `cuervo-vuelo-moneda` tras 11 (el cruce de alas abajo → arriba, igual que en el vuelo).

**A ojo** (tira de cuadros consecutivos `out/mascotas/<accion>-tira.png` y GIF a 12 fps `out/mascotas/<accion>.gif`, sobre papel y sobre tinta):

- Sin saltos de tamaño ni cambio de rasgos en lo entregado: gato azul ultramar de ojo ocre redondo; cuervo negro de ojo blanco con pupila chica, sin ceño.
- **Regenerados una vez (2):** `gato-asoma` (en 7–8 entrecerraba los ojos con ceño: otro personaje) y `gato-cola` (la cola pasaba de la derecha a la izquierda de un cuadro al siguiente). Las segundas hojas pasaron.
- **Descartado:** ningún cuadro suelto. Sí los dos métodos de arriba (intermedio suelto y video).
- **Lo que no quedó perfecto, para decidir al adoptarlos:**
  - `cuervo-vuelo`: el cruce por la horizontal (06→07 y 11→12) es el paso más largo del ciclo; se lee como aleteo, no como salto.
  - `cuervo-despega` y `cuervo-aterriza` tienen pasos amplios (8 cuadros para una acción de mucho recorrido): van bien a 12 fps si el motor mueve la pieza a la vez; quietos en el sitio se ven bruscos.
  - `cuervo-espia`: en 02–03 asoma el segundo ojo.
  - `gato-roba-pescado-02`: la cabeza volteada es el cuadro menos limpio de la tanda.
  - `cuervo-vuelo-moneda` es un redibujo del vuelo, no el mismo dibujo con la moneda pegada: al pasar de `vuelo` a `vuelo-moneda` cambian un poco los trazos de las alas.
  - El contorno oscuro tipo recorte tiene el mismo grosor en todas las hojas; no se vio parpadeo de contorno en los GIF, pero **no se probaron dentro del episodio** ni sobre los fondos reales.

## Saldo y créditos

| Momento | Créditos |
|---|---|
| Saldo antes | 384,25 |
| Saldo después | 327,00 |
| **Gastado** (diferencia de saldos) | **57,25** de un tope de 120 |

Desglose: pruebas de método 14,5 (hoja del vuelo 3,25, que quedó como definitiva; intermedio suelto 1,25; video 10) · 6 hojas 4k más (19,5) · 8 hojas 2k (16) · 2 hojas 2k regeneradas (4) · vuelo con moneda 4k (3,25).

## Procedencia y licencia (para pasar a `fuentes.md`)

**Modelo:** `gpt_image_2_6` vía Higgsfield, calidad `high`, fondo `transparent`, 16:9, `4k` (3840 × 2160) o `2k` (2688 × 1520). **Referencias:** solo trabajos nuestros (las hojas v5 de las mascotas por id de trabajo y las propias hojas v6). **Licencia:** términos de Higgsfield para las salidas de `gpt_image_2_6` en el plan Plus de la cuenta del canal [VERIFICAR antes de publicar], como el resto del expediente. Mascotas del canal, diseño propio.

| Hoja (`…/mascotas/hojas-v6/`) | Trabajo | Referencias |
|---|---|---|
| `cuervo-vuelo.png` | `176a3455-9832-4f48-814b-3f55cb99fdeb` | `9063ed14-…` (vuelo v5) |
| `cuervo-vuelo-moneda.png` | `580a2c9a-97cd-4329-8fa3-9b609d9c83e1` | `176a3455-…`, `4d091ea1-…` |
| `cuervo-gira.png` | `02f9fa9e-cbd2-49cf-9c62-8a34ac9407b0` | `176a3455-…`, `a4cc5953-…` |
| `cuervo-aterriza.png` | `cf3349df-c439-4d24-96b6-3fe5ae3efbed` | `a4cc5953-…` (aterriza v5), `176a3455-…` |
| `cuervo-despega.png` | `de707447-5e7e-4bcd-9160-af52b7b64f72` | `a4cc5953-…`, `176a3455-…` |
| `cuervo-camina.png` | `9ed80934-2591-4c98-9e4e-f5e15f765745` | `bc4c68f1-…` (camina v5), `176a3455-…` |
| `cuervo-espia.png` | `3f69735c-206a-4fbe-80df-1099a6913366` | `fa71c198-…` (espía v5) |
| `cuervo-espaldas.png` | `b225adea-3685-47d0-8489-db734fb4f92a` | `1f519a3c-…` (espaldas v5) |
| `cuervo-roba.png` | `4d091ea1-bda7-4615-a01b-3242021f00ea` | `fa71c198-…`, `176a3455-…` |
| `gato-camina.png` | `867115a4-bb71-4916-8c78-a9f44aeb7c4f` | `1ac4154b-…` (camina v5) |
| `gato-sienta.png` | `baa39ee9-336d-44d1-992b-66504f0600c0` | `1ac4154b-…`, `a2f66476-…` (sentado v5) |
| `gato-cola.png` | `2161aa7e-01b6-4268-af89-714b7d67a5a3` | `a8ad14fb-…` (la descartada) |
| `gato-cola-descartada.png` | `a8ad14fb-ecfc-4214-a7ea-9327039de409` | `a2f66476-…` |
| `gato-espaldas.png` | `cb9aa17c-ea8a-4688-b989-91304414cb2c` | `1f519a3c-…`, `1ac4154b-…` |
| `gato-asoma.png` | `22b6e414-4475-41a2-819a-1c521bfde4f8` | `4321ccdd-…` (la descartada), `eea0d7bb-…` (asoma v5) |
| `gato-asoma-descartada.png` | `4321ccdd-1409-4531-ba86-40d19c6bf2ca` | `eea0d7bb-…` |
| `gato-salta.png` | `45e6bdb6-7278-4d5f-a4b3-693e707a2927` | `1ac4154b-…`, `a2f66476-…` |
| `gato-pescado.png` | `7ad95f14-ab28-404e-9f80-8d462b9d446a` | `1ac4154b-…` |

Pruebas que no quedan en el expediente: intermedio suelto `e834e33c-7600-4600-a48a-77696ee715a0`; video `cda0f30a-8988-4693-a7ec-af38b37f1e9c` (`seedance_2_0`).

## Pendiente

- Que el motor los adopte (otro agente) y verlos **dentro del episodio**, sobre sus fondos y con su desplazamiento.
- Visto bueno de Gerson.
- `roadmap/roadmap.json` no se tocó en esta tanda.
