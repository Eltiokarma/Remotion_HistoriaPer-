# 19 · Las mascotas dentro del video: un respiro en el Ep. 2 y el corcho con el gato y el cuervo

Pedido de Gerson del 1 de diciembre de 2026 ([`DIRECCION_EXPEDIENTE.md`](../../../videos/DIRECCION_EXPEDIENTE.md) §14): antes
de fijar cuántas apariciones lleva cada episodio, ver cómo se integran en un video ya hecho. Dos ejemplos de 15 s, con
sonido. **Estado:** render técnico correcto y revisión visual del agente; **sin aprobar por Gerson**. Nada de esto toca un
episodio.

| Ejemplo | MP4 (fuera de git) | Cuadros (ffprobe) | Render (s, pared) | Pico PSS (MB) | Sonoridad integrada |
|---|---|---|---|---|---|
| 19a · relajar un tramo duro (Ep. 2 A1, s05) | `historia/laboratorio/out/19a-respiro/final.mp4` | 450 (15,0 s) | 51,9 | 5391 | −17,2 LUFS (lleva la voz) |
| 19b · mascotas en el corcho (reparto del Ep. 2) | `historia/laboratorio/out/19b-corcho-mascotas/final.mp4` | 450 (15,0 s) | 32,8 | 2759 | −26,5 LUFS (sin voz: música baja y efectos) |

**Medido** con `scripts/medir.py` en el contenedor de la sesión (Xeon 2,1 GHz, 4 hilos, sin GPU), en caliente, 1920 × 1080,
30 fps. Registros en `resultados/19*/final-caliente.json`; `revisar.py`: **cero parpadeos y cero cuadros vacíos** en los dos
(`resultados/19*/revision.json`, hojas en `resultados/19*/hoja.jpg`). Antes, el tramo del episodio: `npx remotion render
v002-saqueo-patriota-s05 public/laboratorio/19-mascotas-en-el-video/ep2-s05-tramo.mp4 --frames=1170-1499` (62,7 s de pared,
330 cuadros con sonido; fuera de git) y su cuadro 228 extraído con ffmpeg (`congelado-ep2-s05.png`). Otras máquinas en la
misma sesión trabajaban a la vez: los tiempos no se comparan con los de la 18.

Capturas en [`resultados/19-mascotas-en-el-video/`](../../resultados/19-mascotas-en-el-video/):

![el respiro del gato](../../resultados/19-mascotas-en-el-video/respiro-gato.jpg)
![el corcho con las mascotas](../../resultados/19-mascotas-en-el-video/corcho.jpg)

Más: `cuadros-clave.jpg` (las ocho poses nuevas) y `sorpresa-fondos.jpg` (la sorpresa sobre negro, verde y ocre).

## Lo que se hizo

1. **Cuadros clave nuevos en Higgsfield** (4 créditos de 16; detalle, ids y revisión en
   [`18-expediente/RECURSOS.md`](../18-expediente/RECURSOS.md)): gato con orejas abajo, de reojo, con el pescado escondido
   detrás y tirando de un hilo con la boca; cuervo posado en chinche de frente y de tres cuartos, soltando la galleta y con
   las alas abiertas. Dos hojas, cada una con nuestra hoja vigente como referencia. El «ladeado en la chinche» salió sin
   la cabeza inclinada: el gesto se arma con la pose `ladeado` de la primera hoja posada sobre la chinche nueva.
2. **La sorpresa en fondos de la paleta** (negro, verde y ocre), por programación, cambiando solo el fondo plano. Mientras
   se hacía la muestra, Gerson fijó **el ocre para toda la serie** (§15): la 19b lo usa.
3. **Piezas para el catálogo** (`src/components/expediente/`): `Gato.tsx` suma las cuatro poses (con su altura relativa, para
   que el gato no cambie de tamaño al cambiar de pose), `giro`, `aplasta` (suspiro, anticipación; el área no cambia),
   `filtro`, `bocaDelGato()` (dónde termina el hilo) y `SorpresaGato` con `fondo`. **Nuevo `Cuervo.tsx`**: las nueve poses
   del cuervo con un punto de apoyo medido en cada una (patas o punta de la aguja), `enChinche` para posar cualquier pose de
   pie en una chinche, `voltea`, `giro`, `salto`, y `Galleta`. Nada del canal las importa todavía.
4. **Las dos muestras** (`MuestraRespiro.tsx`, `MuestraCorchoMascotas.tsx`), registradas como `lab-19a-respiro` y
   `lab-19b-corcho-mascotas` (15 s: excepción declarada en `laboratorio/remotion/Root.tsx`).

## 19a · Relajar un tramo duro: el impago de 1826 (Ep. 2 A1, s05)

**El tramo.** «Ese año, según los diplomáticos peruanos, sus bonos llegaron a caer a treinta: treinta libras por cada cien
que prometían.» En pantalla, la pizarra de «la bolsa de Londres» con la curva que cae, «PRECIO: 30 DE CADA 100» y la cita
de Olmedo y Paredes (Q, p. 140, n. 30). Es de los momentos más duros del episodio (el país quiebra en su primer préstamo,
intensidad 4) y **no tiene una víctima directa en el plano**: es el precio de unos papeles en Londres. Por eso se eligió este
y no la ESC 3 («la terminaría pagando la gente común, y más cara»), que está pegada a un dato de sufrimiento y además lleva
el único silencio deliberado del episodio, que no se toca.

**El respiro.** Después de «que prometían» la voz calla 1,2 s y la cámara se va a los diplomáticos. Ahí se abre el respiro:
la imagen se queda quieta en la pizarra 5,0 s, la música de la escena sigue sin cortes (sube de −15 dB a nivel de
respiro y vuelve a bajar antes de la voz), y después el episodio retoma con su cámara y su voz, en sincronía.

| Aparición | Cuándo (s de la muestra) | Dura | Función de tono | Por qué ahí |
|---|---|---|---|---|
| El gato asoma por detrás del riel con **las orejas abajo** y **suspira** | 7,72–9,57 | 1,85 s | **Mantiene la coherencia**: acompaña lo triste en vez de negarlo; es el gesto tierno que pidió Gerson | Justo después del dato más duro de la escena, cuando la voz ya calló; mira hacia abajo, a la curva, sin taparla |
| Mira **de reojo**, pone **cara de inocente con el pescado escondido** y se lo lleva de puntillas | 9,57–11,77 | 2,2 s | **Relaja**: la travesura chica; un ladrón de pescado al lado de un país que no paga | Cierra el respiro antes de que vuelva la voz; deja el riel vacío 0,5 s para que la escena siga sola |

- **Lo que cuesta en el episodio (medido):** la escena s05 dura **5,0 s más** (150 cuadros). Ese es el precio de cada
  respiro con acción. En un episodio de ~13 min, 0,6 %.
- **El congelado (corregido):** la primera versión dejaba la imagen quieta en los 46,87 s de la escena, con la cámara ya en
  marcha (medido: a esa altura corría 10–20 px por cuadro), y el corte se notaba como un frenazo. Ahora la imagen se queda en
  los 46,60 s, antes de que la cámara arranque (46,62 s), y el sonido original sigue hasta los 46,87 s para terminar la
  palabra. Diferencia de estructura entre el último cuadro del episodio y el primero del respiro (media móvil de 25 px):
  **58,6 antes, 4,7 ahora**; al retomar, 3,8 (solo el grano). El clip anterior quedó en `out/19a-respiro/antes-congelado-en-marcha.mp4`.
- **Sonido (medido, RMS por cuartos de segundo):** −25 dBFS de música durante el respiro, sin huecos; la música venía
  baja bajo la voz (−26 a −31) y sube; antes de volver la voz baja hasta −46 a los 13,5 s (es la pista misma, que se apaga
  ahí: no llega al silencio de −55). Efectos chicos: un soplo en el suspiro, un tic en el reojo, una hoja al mostrar el
  pescado, un tic al irse.
- **Contraste (medido, WCAG):** el ultramar del gato contra el verde de la pizarra da **1,22:1** de luminancia (ΔE OKLab
  0,188: se separan por el tono, no por la luz). Por eso lleva un **contorno de papel** de ~1 px (drop-shadow del `papel`,
  8,75:1 contra la pizarra) y un 7 % menos de brillo, para no quedar más luminoso que la escena. Ocupa el 1,0 % del cuadro
  (caja 151 × 283 px, abajo a la derecha) y queda a más de 100 px de la punta de la curva y del rótulo.
- **Visto de paso (no es de la muestra):** en el A1, la cita de Olmedo y Paredes tapa el título «LA BOLSA DE LONDRES» de la
  pizarra (se ve en todo el tramo). Es del episodio; conviene corregirlo allá.

## 19b · Las mascotas en el corcho (reparto del Ep. 2)

**El tramo.** La Fuente acusa a Riva-Agüero de «dilapidación» (Q, p. 138, n. 27; C3: la acusación va con flecha) y, según
un diplomático francés, él mismo desvió al menos 200 000 pesos como prefecto de Arequipa (Q, pp. 142-143, n. 36). Es la
ironía que dice la voz del Ep. 2 en la ESC 6 («Era el mismo La Fuente que había acusado a Riva-Agüero…»). Todos los textos
salen de `reparto.json` (rótulos de flecha, nombres, cargos) o son los pies de foto; no se escribió ningún dato nuevo.

| Aparición | Cuándo (s) | Dura | Función de tono | Por qué ahí |
|---|---|---|---|---|
| El cuervo **posado en su chinche**, entre los dos retratos, quieto | 0–2,4 | 2,4 s | **Mantiene la coherencia**: el corcho es su casa; estar ahí sin moverse no compite con la lectura | Gerson pidió presencia en el corcho, asociada a todo el documental |
| El cuervo **ladea la cabeza y mira al acusado** | 2,4–6,4 | 4,0 s | **Potencia** la sospecha, sin burla | Entra 0,5 s después de que la flecha de la denuncia terminó de dibujarse: no compite con el trazo; mira a Riva-Agüero, el acusado |
| El gato cruza la mesa, **muerde el hilo rojo y tira tres veces**; el hilo entre La Fuente y el Estado **se tensa** y sobre él se dibuja la flecha del dinero | 3,0–8,3 | 5,3 s | **Potencia**: es «tirar del hilo»; el gesto es la causa de que aparezca la relación, no un adorno al lado | El hilo flojo cuelga desde el principio (se anuncia); cada tirón baja la comba (125 → 82 → 40 → 5 px) con un sonido de papel |
| El cuervo **gira hacia La Fuente** | 6,4 | — (cambio de pose) | **Mantiene la coherencia** y guía el ojo: del acusado al acusador | Va un segundo antes de que se dibuje la flecha nueva |
| **La sorpresa del gato sobre ocre** | 9,5–10,9 | 1,4 s | **Potencia** el asombro: el acusador también | Después de la cifra y de 0,4 s quieto (la cámara fue a «≥ 200 000 DESVIADOS» por el dato); golpe y campana en el corte |
| El gato **se asusta, suelta el hilo y se va** | 10,9–12,6 | 1,7 s | **Relaja** | La cámara se abre (solemne): el tablero queda entero |
| El cuervo **abre las alas** en su chinche | 12,2–12,8 | 0,6 s | **Relaja** (y es la segunda reacción seguida) | Con el tablero entero a la vista. **Candidata a cortar**: después de la sorpresa, una reacción más se siente como relleno |
| El cuervo **ladea la cabeza hacia la cámara** | 13,4–15,0 | 1,6 s | **Mantiene la coherencia**: es su gesto propio (§4), complicidad | Cierre quieto |

- **Medido:** cámara quieta 0–8,4 s y 12,2–15 s (75 %); dos tomas con motivo (ir a la cifra, volver al tablero). Cambio medio
  en el último segundo, 0,001 (quieto de verdad). Las mascotas no tapan ningún rótulo ni ficha (revisado en las hojas y a
  tamaño real en los tramos de movimiento: cuadros 60–76, 170, 200, 260, 300, 327–345, 372–420).
- **Corregido:** la primera toma a la cifra se pasaba del borde del tablero (se veía el fondo negro; a ×1,45 la cámara ve
  1324 px de ancho) y el rótulo del dinero caía sobre el cargo de La Fuente; se movieron la cartulina del Estado y las dos
  chinches del hilo y la cámara apunta más adentro. Las alas del cuervo caían mientras la cámara estaba en la cifra y no se
  veían (`out/19b-corcho-mascotas/antes-alas-fuera-de-cuadro.mp4`): ahora van con el tablero abierto. La primera sorpresa
  fue verde; se rehízo en ocre por la decisión de §15 (`antes-sorpresa-verde.mp4`).
- **Contraste:** gato contra corcho 1,43:1 de luminancia y ΔE OKLab 0,233 (más separación de tono que en la pizarra); se lee
  por el tono y el rayado blanco, sin contorno. El cuervo negro sobre el corcho se separa por luz.

## Pase de imagen (procedimiento §3)

- **Profundidad y separación:** en 19a el gato está detrás del riel (lo tapa al asomar y al irse): queda dentro del mundo de la
  pizarra, no pegado encima. En 19b las mascotas llevan sombra de contacto; la mesa va delante del corcho. Cumple.
- **Luz:** las mascotas no tienen lado de luz propio (son grabado plano); se bajó el brillo del gato en la pizarra para que no
  brille más que la escena. Cumple a medias.
- **Encuadre:** en 19a el gato ocupa el tercio de abajo a la derecha, lejos de la curva y del rótulo. En 19b el cuervo
  está en el hueco entre los retratos y el gato en la mesa. Cumple.
- **Ritmo:** quietud antes de cada golpe (0,45 s antes de asomar; 0,4 s antes de la sorpresa); cada gesto con su sonido. Cumple.
- **Algo que se sienta:** 19a, ternura y después alivio; 19b, sospecha, ironía y asombro. Lo nombra el agente; falta la
  prueba con otra persona.
- **Paleta:** el ultramar, el ocre y el negro de las mascotas son los de su hoja (§4); la sorpresa, sobre ocre (§15).

## Qué funcionó, qué no

- **Funcionó (observado):** el gato con las orejas abajo se lee como «a mí también me duele» sin restarle peso al dato; la
  travesura del pescado alivia porque es chica y porque es un robo en miniatura (el tema de la serie). En el corcho, tirar del
  hilo es la mejor idea de las dos muestras: la mascota hace avanzar la explicación.
- **No del todo:** la animación es pose a pose con cuadros clave (cambio de pose, un cuadro de anticipación, suspiro y
  tirones con giro y aplastamiento); entre poses no hay dibujos intermedios. Se nota en el gato que camina (las mismas poses
  de la hoja, mecidas). Para que se sienta «cuadro a cuadro» de verdad hacen falta intermedios de los gestos más usados
  (2–3 por gesto) o una prueba de animación con video de Higgsfield desde la hoja.
- **Riesgo:** dos reacciones seguidas (sorpresa y alas) ya se sienten de más. Y el mismo gag repetido episodio tras episodio
  (tirar del hilo, el pescado) se gasta: hay que variarlo.

## Recomendación: cuántas y dónde (para que Gerson decida)

Con lo que mostraron estas dos muestras, propongo tres niveles, porque no cuestan lo mismo ni hacen lo mismo:

| Nivel | Qué es | Cuántas por episodio | Dónde | Cuesta |
|---|---|---|---|---|
| **Presencia** | El cuervo posado en su chinche (o el gato en la mesa), quieto | En cada vuelta al corcho | En el corcho, fuera de las piezas y de los hilos | 0 s |
| **Reacción** | Un gesto de una pose, ≤ 1,5 s: ladear la cabeza, mirar al acusado, girar hacia el que sigue | 3 a 5 | En el corcho, **después** de que termina de escribirse un rótulo o un acta, nunca mientras se escribe | 0 s (va dentro del tiempo de la escena) |
| **Respiro con acción** | Gesto tierno + travesura chica (como la 19a), ~4–5 s | **1 o 2** | Después de los dos tramos más duros **sin víctima**, en una pausa de párrafo o al final de una sección | +5 s cada uno |
| **Sorpresa** | El corte a fondo ocre, 1,4 s | **1** | En la cifra más grande del episodio (Ep. 1 en el gancho; Ep. 4 después del pico) | ~1,5 s |

Total por episodio: unas 6 a 9 apariciones, de las que solo 2 a 3 agregan tiempo (≤ 12 s en ~13 min). Es «más presente»
que la regla anterior de §4 («uno o dos por episodio»), como pidió Gerson, sin que las acciones largas pierdan efecto.
Para cada aparición, el guion o el storyboard dice su función (mantiene, potencia, relaja). Lo que no cambia: nunca encima
de una víctima ni de un dato de sufrimiento (el derrumbe de 1786 del Ep. 1, los mitayos, la gente que paga la deuda), y
nunca se burlan de nadie.

**Lo que se mide en cada episodio:** segundos que agregan los respiros (meta ≤ 12 s); que ninguna mascota se mueva mientras
se escribe un rótulo o un acta (por los beats); que ninguna tape un dato (cajas en la hoja de cuadros); contraste o contorno
contra el fondo (en pizarra verde, contorno de papel); y, lo que falta, la prueba con otra persona: ¿se acuerda del dato del
tramo después del respiro? Si el respiro le hace olvidar el dato, sobra.

## Qué costó

- Render: 62,7 s el tramo del Ep. 2; 51,9 s (19a) y 32,8 s (19b) los finales vigentes, más dos repeticiones de la 19b y una
  de la 19a por las correcciones (los registros vigentes pisan a los anteriores con `LAB_SOBRESCRIBIR=1`; uno de la 19b quedó
  fallido a mitad porque `Flecha.tsx` estaba siendo editada por otra tarea y se volvió a medir).
- Higgsfield: **4 créditos** (697 → 693, `balance` antes y después), tope 16.
- Agente y humano: no medidos.

## Cómo reproducirlo

Desde `historia/`:

```bash
python3 laboratorio/muestras/19-mascotas-en-el-video/recortar_mascotas.py   # piezas nuevas y sorpresa en la paleta
npx remotion render v002-saqueo-patriota-s05 public/laboratorio/19-mascotas-en-el-video/ep2-s05-tramo.mp4 --frames=1170-1499
ffmpeg -i public/laboratorio/19-mascotas-en-el-video/ep2-s05-tramo.mp4 -vf "select=eq(n\,228)" -frames:v 1 \
  public/laboratorio/19-mascotas-en-el-video/congelado-ep2-s05.png
./laboratorio/scripts/remotion.sh 19a-respiro final
./laboratorio/scripts/remotion.sh 19b-corcho-mascotas final
```

Recursos: los de Higgsfield (`RECURSOS.md` de la 18, licencia **[VERIFICAR]** como allá); medallones de Riva-Agüero y de La
Fuente (1825) de la galería del Ep. 3 (`imagenes_ep2.md`); voz, música (provisional del A1) y efectos del canal. Los PNG
nuevos de mascotas viven en `public/compartido/imagenes/expediente/` (fuera de git): **no se subieron a R2** en este paso
(`npm run recursos:subir` pendiente).

## Verificación

- `npm run typecheck` y `npm run reglas`: sin errores (156 archivos, sin excepciones nuevas).
- ffprobe: 450 cuadros y 15,0 s en los dos; audio presente.
- `revisar.py`: cero parpadeos, cero cuadros vacíos.
- Cuadros mirados a tamaño real en los tramos de movimiento (listados arriba) y en los dos cortes del respiro.
- **No verificado:** el sonido escuchado con criterio (los niveles están medidos, nadie lo escuchó), la prueba con otra
  persona, el render en la laptop de Gerson.
