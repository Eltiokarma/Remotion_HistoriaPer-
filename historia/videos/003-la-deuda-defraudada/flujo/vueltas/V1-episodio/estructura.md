# Estructura · V1-episodio · ronda 2 · la curva medida en la tira

**Skill:** `estructura-visual-motion`, cargado con la herramienta Skill. Frase textual:

> «**Contraste ↑ intensidad, afinidad ↓ intensidad** (Block). Intensidad ≠ calidad, ≠ claridad, ≠ emoción. Es herramienta de
> construcción, no fórmula.» (Idea central, n.º 3)

> «La afinidad hace que una diferencia importe. Si todo está enfatizado, pierdes capacidad de enfatizar. Reserva cambios.»
> (Idea central, n.º 4)

**Fecha:** 2026-12-12. **Sobre:** `tira/tira.md`, `tira/tira.json`, las cinco hojas `tira/acto-I.jpg` … `acto-V.jpg` y las 69
miniaturas `tira/min/sNN-pN.jpg` (360 × 203, en grises), contra la biblia (`../../biblia.md`: curva, «Estructura», «Movimiento») y
FLUJO §4 V1. No se tocó la tira ni la biblia.

## Veredicto en dos ejes

- **¿Se entiende?** **A medias.** Los actos I, II y V cuentan con la voz tapada; en el piloto III, el párrafo que tiene que
  enseñar el canje (s08 ¶1) es un boceto cuya silueta no muestra la diferencia que afirma.
- **¿Se siente la curva?** **No, todavía.** El pico **medido** de la tira está en **s05** (el grabado de los gallinazos, declarado
  3), no en **s14** (declarado 5). En el acto III, s09 (declarado 3) pesa más que s08 (declarado 4). La tinta casi no cambia en todo
  el episodio: la única variable que de verdad progresa es la escala del dominante.

**Diagnóstico en una frase:** la tira gasta el contraste máximo (plano cerrado, imagen a sangre y tinta oscura) en el acto II y
llega al golpe con un plano que, en tono, pesa lo mismo que el silencio de Novoa. Es un problema de **progresión**, no de piezas.

## Cómo se midió

- **A mano**, sobre las miniaturas con una rejilla del 10 % encima: el rectángulo del **dominante** (la pieza que el ojo agarra
  primero) como fracción del ancho por el alto del cuadro; el **plano** (abierto: el dominante ocupa < 12 % del cuadro y hay
  4 o más masas; medio: 12–30 %; cerrado: > 30 %, o la pieza toca dos bordes).
- **Con un script** (Python + PIL, en el scratchpad, no queda en el repo): **tinta** = % de píxeles con luminancia < 70 (y < 40,
  el negro de verdad); **contraste** = desviación típica de la luminancia y rango p5–p95; **silueta** = umbral de la diferencia
  contra el fondo (mediana de los bordes, ±22) después de un filtro de mediana que borra la rejilla, mirada a 180 px.
- **Límite:** son grises. El rojo, el ocre y el borrado de s14 no se miden aquí (la tira los codifica con trazo). La segmentación
  automática del dominante falla con piezas de valor medio sobre el corcho; por eso la escala es a mano y el script solo mide tono.

## 1. La curva medida

### Por escena (lo más fuerte de cada escena)

| Escena | Declarada | Dominante máx. (miniatura · % del cuadro) | Plano | Tinta < 70 (media · máx.) | Contraste (σ máx.) | **Medida** | Desvío |
|---|---|---|---|---|---|---|---|
| s01 | **4** | pila de 24 (p3) · 17 % | medio | 1,8 · 3,2 % | 35 | **3** | −1 |
| s02 | 3 | Echenique con levita (p9) · ≈ 25 % | medio | 1,7 · 7,5 % | 38 | 3 | 0 |
| s03 | 2 | hoja de ley con llaves (p2) · 17 % | medio | 2,2 · 4,5 % | 40 (pizarra p4) | 2–3 | +0,5 |
| s04 | **4** | carpeta 948 500 (p4) · 24 % | medio-cerrado | 2,0 · 4,5 % | 37 | **4** | 0 |
| s05 | 3 | grabado a sangre (p4–p5) · ≈ 100 %, cigarro en cerrado | **cerrado** | **4,2 · 13,3 %** | **78** | **5** | **+2** |
| s06 | 3 | LOS CONSOLIDADOS a pantalla completa (p3) | cerrado (palabra) | 2,0 · 4,8 % | 44 | 4 | +1 |
| s07 | 2 | Mendiburu (p1) · ≈ 12 % | abierto | 1,1 · 1,4 % | 31 | 2 | 0 |
| s08 | **4** | dos balanzas en boceto (p1) · 14 % cada una | medio | 2,2 · 3,1 % | 39 | **3** | −1 |
| s09 | 3 | pila con la línea FIRMA (p1) · 20 % | medio | 1,8 · 2,7 % | 41 | **3–4** | +0,5 |
| s10 | 3 | Elías con dos flechas (p2) · ≈ 10 % | abierto | 2,1 · 2,9 % | 32 | 2–3 | −0,5 |
| s11 | 2 | decreto de Huancayo (p3) · 22 % | medio | 2,4 · 4,2 % | 30 | 2–3 | +0,5 |
| s12 | **4** | libro de pagos en boceto (p1) · 32 % | cerrado | 1,9 · 2,3 % | 38 | **3–4** | −0,5 |
| s13 | 3 | pila con marca de la junta (p1) · 19 % | medio | 1,8 · 2,1 % | 34 | 3 | 0 |
| s14 | **5** | pila con ley y ABSUELTO (p4) · 34 % | cerrado | 2,1 · 2,7 % | 34 (42 en p1) | **4** | **−1** |
| s15 | 2 | lista de Dreyfus (p4) · 27 % | medio-cerrado | 2,0 · 5,4 % | 38 | 3 | +1 |

```
declarada  4·3·2 · 4·3·3 · 2·4·3 · 3·2·4 · 3·5·2
medida     3·3·2 · 4·5·4 · 2·3·3 · 2·2·3 · 3·4·3
```

**¿Coincide?** No. La forma general (sube y baja en cada acto) se reconoce, pero:

1. **El pico está en el lugar equivocado.** El máximo medido es s05 ¶4–¶5 (grabado a sangre; ¶5 es el cuadro más oscuro y de más
   contraste de toda la tira: 13 % de tinta, σ 78, rango 236). s14 ¶4 mide 4: tiene la escala más grande del episodio (34 %), pero su
   tono no supera al de los actos I a IV. Desvío de 2 puntos en s05: rompe la regla de la puerta (≤ 1 por escena).
2. **El acto III está invertido.** s08 ¶1 (el pico del acto) son dos rectángulos de 14 % cada uno; s09 ¶1, declarado 3, es una sola
   masa de 20 % con más contraste. La curva medida del piloto es 2·3·3, no 2·4·3.
3. **El gancho (s01) mide 3.** Ningún cuadro de s01 pasa de medio; s01 ¶4 reparte el peso en cuatro masas iguales.
4. **La tinta es plana.** De s01 a s15 la tinta media por escena va de 1,1 a 2,4 % (salvo s05). El contraste no está construyendo la
   curva: la construyen solo la escala y el número de masas. Hay margen sin gastar en tono, y conviene reservarlo para s14.

### Las vecinas de las escenas de intensidad ≥ 4

| Tramo | Lo que se mide | Lectura |
|---|---|---|
| s01 → s02 | 17 % medio → 25 % medio (Echenique de cuerpo entero, s02 ¶9) | El acto I sube al final, al revés de la curva 4·3·2 |
| s03 → **s04** → s05 | 17 % → **24 %** (carpeta sola, esquema A) → grabado a sangre | s04 sube bien sobre s03, pero s05 la supera; después de un 4 viene un 5, no un 3 |
| s07 → **s08** → s09 | 12 % abierto → 14 % ×2 → 20 % medio | El pico del piloto no se distingue de sus vecinas |
| s11 → **s12** → s13 | 22 % → 32 % (boceto) → 19 % | Funciona por escala; el boceto en trama gris le quita contraste |
| s13 → **s14** → s15 | 19 % → **34 %** cerrado → 27 % (lista) | Sube por escala, pero s15 queda solo un punto abajo: el cierre no baja a 2 |

## 2. Prueba de silueta (intensidad ≥ 4)

Umbral contra el fondo y la miniatura a 180 px. ¿Se lee la forma dominante, y dice lo que afirma la escena?

| Miniatura | ¿Se lee? | Qué se ve en silueta |
|---|---|---|
| s01 ¶1 | a medias | Un bulto con dos círculos a los lados: la relación «dos hombres y una carpeta» se lee; el reloj suma ruido |
| s01 ¶2 | **sí** | El saco es la silueta más reconocible del acto I |
| s01 ¶3 | **sí** | Pila grande y pila diminuta: la diferencia de escala se lee sin texto. El mejor cuadro del gancho |
| s01 ¶4 | **no** | Cuatro bloques de masa parecida en fila; no hay dominante |
| s01 ¶5–¶6 | sí, pobre | Un cuadrado; un círculo con sombrero y un rectángulo |
| s04 ¶1, ¶3, ¶5 | sí | Círculo (rostro) + rectángulo: correcto para presentar personas |
| s04 ¶4 | **sí** (forma), no (dato) | Un rectángulo grande y solo. La cifra 948 500 es una franja fina que desaparece en silueta: el dato depende del rótulo |
| s04 ¶7 | **sí** | La escalera pedido–aprobado–recibido se lee por tamaño |
| s04 ¶8 | sí | Círculo pegado a cartulina |
| **s08 ¶1** | **no** | **Dos rectángulos idénticos.** La afirmación («el mismo papel pesa distinto») no está en la forma: los dos bocetos son iguales, platos y fiel a la misma altura |
| s08 ¶2 | no | Tres masas chicas repartidas (círculo, dos fajos); el arco del canje no aparece |
| s12 ¶1 | sí (forma) | Un bloque grande; el renglón de Elías, como en s04 ¶4, solo existe en el rótulo |
| s12 ¶2–¶3 | no | Tres masas iguales |
| s14 ¶1 | a medias | Billete con mano, petición y círculo: tres focos |
| s14 ¶2 | **no** | El fondo claro de Chincha rompe figura y fondo: los barcos y Castilla se pierden |
| s14 ¶3 | sí | Círculo y rótulo |
| **s14 ¶4** | **sí** | Una sola masa compacta con la hoja de ley encima: la mejor silueta del episodio entre las de intensidad ≥ 4 |
| s14 ¶5 | no (a propósito) | Cinco bloques sueltos: es el eco, y después del golpe la dispersión baja la intensidad. Correcto |

Pasan con claridad: s01 ¶2, s01 ¶3, s04 ¶4, s04 ¶7 y s14 ¶4. **Fallan las dos que más importan para el piloto (s08 ¶1 y ¶2)** y s01
¶4, que es la imagen del gancho que promete la ley.

## 3. Constantes, progresiones y lo reservado

### Constantes

| Constante (biblia) | En la tira | Estado |
|---|---|---|
| El corcho, un tablero de punta a punta | Corcho en I, II, IV (s10–s11) y V; Mesa en s02 ¶1–¶2, s08–s09, s12 y s14 ¶1; mapa en s07 | Se cumple en I, II y V. La Mesa de s12 está declarada (color script IV). **La de s08–s09 no**: ver progresión 1 |
| El riel arriba, 1850–1857, que se estira a 1869 en s15 | **No aparece en ninguna miniatura.** Solo como rótulo en s15 ¶3 | **Sin comprobar.** La tira no lo dibuja; sin él, el estirón de s15 no tiene contra qué leerse. Tiene que estar en los cuadros de V2 |
| Las actas con sello | s04 ¶8, s05 ¶1, s06 ¶5, s15 ¶1 | Se cumple |
| El medallón de Quiroz | s02 ¶8 y s03 ¶4; después solo como «Q, p.» en los rótulos | Se cumple como cita; no se exige en cada acto |
| La pila de vales (constante de hecho) | 11 miniaturas, en los cinco actos | Se cumple. Es lo que hace legible el rojo |
| La paleta | — | No se mide en grises |

### Progresiones

1. **El espacio se abre y vuelve** (Lima y la Mesa en I–II, el Atlántico en III, Lima en IV–V). En la tira, el Atlántico dura solo
   s07 ¶2–¶3. En **s08 y s09 se vuelve a la Mesa de Lima**, el mismo fondo oscuro de s02 y de s12. El canje (vale de Lima por bono de
   Londres) y el lavado (mitad de la deuda que se vuelve externa) son precisamente lo que pasa **en el Atlántico**; en la Mesa, el
   espectador lee «volvimos a Lima» justo cuando la deuda se va. La progresión se rompe dentro del acto piloto.
2. **El rojo se acumula sobre la pila** (subrayado de 24 en s01, sello del gancho, mitad del canje en s09, marca de la junta en s13).
   En la tira **no se acumula**:
   - s09 ¶1 rodea la mitad **en ocre** (afirmación de la tira, y Pantalla aceptó «canje en ocre»). Entonces el corrector no suma nada
     en el acto III y el paso de la progresión que la biblia pone en s09 desaparece. Hay que decidir: la mitad del canje en rojo (sigue
     la progresión) o en ocre (sigue Pantalla). Las dos cosas no.
   - **s13 ¶1 es casi idéntica a s01 ¶4**: la misma pila, el mismo recuadro, el mismo tamaño (≈ 16–19 %), el mismo lugar. A los 15 min
     la pila tiene el mismo rojo que a los 30 s. Para que el borrado de s14 se lea como pérdida, s13 tiene que mostrar **la pila con
     más rojo de todo el episodio** (el subrayado, la mitad y la marca de la junta juntos).

### Lo reservado para s14

| Reservado | ¿Se gasta antes? |
|---|---|
| El rojo que se borra | No: ningún cuadro anterior borra rojo. (s14 ¶3 tacha la flecha de Elías un párrafo antes: el corrector actúa por última vez; sirve como contraste) |
| El sello ABSUELTO | No: es el único. APROBADO (s01), CONTINÚA (s04, s15), SIN PENA REGISTRADA y ASCENDIDO (s15) son otros sellos, ya previstos |
| El silencio sin ambiente | No se ve en la tira. La tira marca los dos silencios igual («+ 2,0 silencio»); la diferencia es de Sonido y hay que anotarla en la escaleta de V2 |
| **El contraste máximo del episodio** (no está en la lista de la biblia, pero la curva lo pide) | **Sí, se gasta en s05.** El grabado a sangre y el cigarro en plano cerrado son el cuadro de más tinta y más contraste de la tira, a los 6 min |
| **La composición del golpe** | **En parte, en s04 ¶4.** Los dos silencios tienen casi el mismo cuadro: una sola masa al centro (esquema A) con una franja de rótulo que la cruza (APROBADO · 948 500 / ABSUELTO). La biblia pide que no se lean igual; en la tira solo los separa la escala (24 % contra 34 %) |

## 4. Las 5 correcciones de más peso

Ordenadas por peso; las tres primeras son del acto piloto III. Una variable por corrección.

### 1 · s08 ¶1 (`min/s08-p1.jpg`) — el pico del piloto no se ve

| Campo | Contenido |
|---|---|
| Observación | Dos bocetos de balanza iguales, 14 % del cuadro cada uno, platos y fiel a la misma altura; σ 33. En silueta: dos rectángulos idénticos |
| Hipótesis | La diferencia que es el dato (≈ 400 contra casi 1000) no está en la forma, solo en los rótulos; y ningún cuadro del acto es mayor que s09 ¶1 |
| Cambio | Dibujar la diferencia en la silueta: el mismo modelo de balanza, a la misma escala, con el plato del bono **abajo** y el del vale **arriba** (o el contrapeso de 1000 visiblemente mayor que el de 400), en plano medio-cerrado: el par ocupa ≥ 60 % del ancho y cada balanza ≥ 25 % del cuadro. Nada más en el plano salvo «cálculo nuestro» chico |
| Resultado esperado | Con la voz tapada se lee «el mismo papel vale más del otro lado»; s08 queda como el cuadro más grande del acto III |
| Cómo comprobar | Silueta a 180 px: las dos formas tienen que ser distintas. Escala: s08 ¶1 > s09 ¶1 y > s07 |

Depende de Imagen (lote A, o el SVG propio en tinta que propone `imagen.md`). Si el lote no llega, el SVG en tinta basta para V2.

### 2 · s09 ¶1 (`min/s09-p1.jpg`) — s09 pesa más que s08

| Campo | Contenido |
|---|---|
| Observación | La pila de la línea FIRMA DEL CONTRATO ocupa 20 % y toca casi el borde inferior; σ 41, más que s08 |
| Hipótesis | La escena de intensidad 3 tiene el dominante más grande y de más contraste del acto: la curva del piloto queda 2·3·3 |
| Cambio | Abrir el plano: la pila a ≤ 14 % (menor que cada balanza de s08), con los dos pliegos de Uribarren y Montané como contrapeso. La mitad rodeada se queda; su color (rojo de la progresión u ocre de Pantalla) lo decide Dirección antes de V2 |
| Resultado esperado | El acto III mide 2·4·3; s09 se lee como consecuencia de s08, no como un pico nuevo |
| Cómo comprobar | Escala a mano en los cuadros de V2: s08 ¶1 ≥ 1,5 × s09 ¶1 |

### 3 · s08–s09 enteras (`min/s08-p1` a `s09-p3`) — el canje pasa en Lima

| Campo | Contenido |
|---|---|
| Observación | s07 ¶2–¶3 en el mapa del Atlántico; s08 ¶1 a s09 ¶3 vuelven a la Mesa (el fondo de s02 y de s12) |
| Hipótesis | La progresión «el espacio se abre en el III» dura 56 s de 3:34; el canje y el lavado se leen en el mismo lugar que el expediente de Lima |
| Cambio | Una sola variable: el **fondo** de s08–s09 es el mapa del Atlántico (atenuado para que las balanzas y la pila se lean encima), con la ruta Lima–Londres de s07 ¶2 todavía visible. La Mesa vuelve en s12, como dice el color script |
| Resultado esperado | El vale entra por la izquierda (Lima) y el bono sale por la derecha (Londres) sobre la ruta: *lavar* tiene dirección. El acto III es el único con el espacio abierto, y la vuelta a Lima en s10 se siente |
| Cómo comprobar | Hoja de contactos de V2: los 8 cuadros del acto III tienen el mismo fondo, distinto de los del II y del IV |

### 4 · s05 ¶4–¶5 (`min/s05-p4.jpg`, `s05-p5.jpg`) — el pico del episodio se gasta a los 6 minutos

| Campo | Contenido |
|---|---|
| Observación | El grabado a sangre (¶4) y el cigarro en plano cerrado (¶5): 13 % de tinta, σ 78, el cuadro más intenso de las 69 miniaturas, en una escena declarada 3 |
| Hipótesis | Desvío de 2 puntos (3 → 5); el pico medido del episodio queda en s05 y no en s14 (FLUJO, puerta V2–V4: «¿la escena clímax es el pico medido?») |
| Cambio | El grabado entra **clavado en el corcho como una pieza más**, ≤ 45 % del cuadro, con el papel y el corcho alrededor; el cigarro, en un recuadro de detalle dentro del mismo plano, no a sangre. Los 6 s sin voz se quedan |
| Resultado esperado | s05 baja a 3–4; el grabado sigue siendo la imagen más gráfica del acto II, pero el cerrado a sangre queda libre para s14 |
| Cómo comprobar | σ de s05 ¶5 ≤ σ de s14 ¶4 y tinta < 70 de s05 ¶5 ≤ 6 % |

### 5 · s13 ¶1 → s14 ¶4 (`min/s13-p1.jpg`, `s14-p4.jpg`) — el rojo no se acumula y el golpe se parece al silencio de Novoa

| Campo | Contenido |
|---|---|
| Observación | s13 ¶1 repite s01 ¶4 (la misma pila, el mismo recuadro, 19 %). s14 ¶4 es una masa centrada con una franja de rótulo, como s04 ¶4; mide 34 %, sin más tinta que el resto |
| Hipótesis | Si el rojo nunca llegó a su máximo, borrarlo no se lee como pérdida; y si el golpe tiene la composición del primer silencio, los dos silencios se leen igual |
| Cambio | Que **s14 ¶4 sea el único plano cerrado a sangre del episodio**: la pila llena el cuadro (≥ 60 % del área, toca los bordes inferior y laterales), sin corcho visible, con la hoja de ley encima y ABSUELTO. Antes, s13 ¶1 muestra la pila con **todo** el rojo acumulado (subrayado de 24, mitad del canje, marca de la junta) en el mismo encuadre medio de s01 ¶4, para que se vea crecer |
| Resultado esperado | s14 mide 5 y es el pico; s04 ¶4 (medio, sobre el corcho, con la ficha PEDIDO) y s14 ¶4 (cerrado, sin corcho, sin rojo) se distinguen sin oírlos |
| Cómo comprobar | Escala: s14 ¶4 es el máximo de la tira y supera en 1,5 × al siguiente. Tono: en color, contar el rojo de s13 ¶1 (debe ser el máximo) y el de s14 ¶4 al final del silencio (cero). Comparar s04 ¶4 y s14 ¶4 lado a lado a 180 px |

**Dependencias:** la 2 tiene sentido después de la 1 (se mide s09 contra la s08 nueva). La 5 necesita la 4 para que el cerrado a
sangre no esté gastado. La 3 es independiente.

## Lo que funciona (no romperlo)

- **s01 ¶3** y **s15 ¶2**: las pilas a la misma escala (5 y 24; 25 y 50) se leen sin texto. Es la mejor rima de escala del episodio.
- **s04 ¶4** a 24 %, sola, en el silencio de Novoa: el 4 de s04 se mide donde se declara.
- **s04 ¶7**: la escalera pedido–aprobado–recibido se entiende en silueta.
- **s04 ¶2** en papel claro y bajo contraste (σ 19,5): el renglón de las personas esclavizadas queda aparte y en voz baja. Es afinidad
  a propósito, por respeto, no falta de intensidad.
- **s14 ¶4** ya es la masa más grande y la silueta más limpia de la tira: la corrección 5 la empuja, no la rehace.
- **s14 ¶5** disperso después del golpe: la intensidad baja como tiene que bajar.
- La pila de vales como constante en los cinco actos.

## Pendiente para V2 (no se puede medir en la tira)

- El color: el rojo por miniatura (subrayado, mitad, marca, borrado) y que el borrado se vea como pérdida, no como error de render.
- El riel de fechas en todos los cuadros.
- La diferencia sonora de los dos silencios (ambiente en s04, nada en s14).
- La curva por ventana de 10 s con la voz de trabajo (FLUJO §11), con el mismo método: escala del dominante, tinta y actividad.
