# Notas de Enseñar · V1b-auditoria (Ep. 3 fusionado)

- **Skills cargados (herramienta Skill):**
  - `multimedia-learning:multimedia-learning`. Frase textual de §6 («Listas de revisión por formato», apartado «Video o animación
    narrada»): «Texto en pantalla: nombres, cifras, fórmulas, términos clave. No la transcripción.»
  - `dataviz` (está, y lo cargué). Frase textual de «Non-negotiables (true in every design system)»: «**One axis.** Never a
    dual-axis chart (two y-scales). Two measures of different scale -> two charts, small multiples, or indexed to a common base.»
- **Pieza revisada:** commit `e2130552` (congelada). `guion-fusion-v1.md` (2427 palabras), la tira `V1-episodio/tira/` (leí
  `tira.md`, no volví a abrir las hojas JPG) y `biblia.md`. Entre `e2130552` y `HEAD` solo cambió el encargo de esta vuelta.
- **Leí además:** mis informes `V0b-episodio/ensenar.md`, `V0b-episodio/ensenar-guion.md` y `V1-episodio/ensenar.md`; las
  decisiones de V0b y de V1; `V1-episodio/pantalla.md` (rótulos y cifras por escena); las actas del Escribano sobre s09, s12 y s13
  (`V0b-episodio/escribano-fe.md`); `historia/CLAUDE.md` §8 y §13; `NIVEL_EP1.md` (lista de chequeo); `FLUJO_LARGOS.md` §5 y §6.
- **Cómo medí:** las palabras y los tramos de voz salen de un script sobre el bloque VO del guion, que corta en cada
  `[PAUSA ≥ 1 s]` o `[SILENCIO]`. Los segundos son **estimados** a 0,4 s por palabra hablada (sin respiros), no una toma. Todo lo
  de imagen es **observado en la tira y en las tablas** o **razonado**: un agente no ve el movimiento.

## Veredicto en corto

**Desde Enseñar, la voz está cuadrada para grabarse.** No encuentro nada en la voz que **bloquee** con mi regla (FLUJO §6: «un
concepto o un nombre usado antes de presentarse, o un término con dos sentidos»; «un eslabón que solo está en la voz»). Las cinco
correcciones de voz que pedí en V0b están aplicadas, y el Escribano les dio fe. Propongo **tres retoques baratos** antes de grabar
(n.º 1–3 de la tabla): ninguno bloquea, pero después de la toma cuestan regrabar una escena.

**Lo que falta está en la imagen, y no bloquea la voz.** De las correcciones de V1 que Dirección aceptó, **siete tienen una
solución concreta** (pieza, lugar y momento). **Cuatro todavía no la tienen**, o chocan con otra nota también aceptada:

- las dos «mitades» de la pila (n.º 7);
- el objeto de las pilas de la década en s15 (n.º 8);
- el hito de 1849 de s02 ¶5 (n.º 10);
- el circuito del crédito, que Pantalla deja al 70 % justo cuando la voz lo explica (n.º 4).

Además, en pantalla quedan **tres juegos de cifras con dos bases o dos formas a la vez**: s04, s08 y s09 (n.º 11–13).

---

## Tabla de notas

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad (§0) | ¿Bloquea? Regla | Medido / observado / sin ver |
|---|---|---|---|---|---|---|
| **1** | **s13 ¶1 (voz)** | «La junta encontró **unos doce** millones… **más de la mitad** de los veinticuatro.» Al oído, doce es la mitad justa de veinticuatro, y «más de la mitad» suena a error de cuenta. El dato es 12,2 (Q, n. 147). **Texto exacto:** «La junta encontró **algo más de doce** millones de pesos en expedientes irregulares o ilegales: más de la mitad de los veinticuatro.» Suma una palabra. | Texto, Escribano (cotejo de una palabra: 12,2 = «algo más de doce»), Sonido (toma de s13) | historia (la cifra se oye coherente) | **No.** Recomendado antes de grabar: después cuesta la toma de s13 | medido (texto) |
| **2** | **s09 ¶1 (voz)** | «…y ganaron **con la subida**.» Es la única vez que sale «subida», y no dice de qué. Es justo el mecanismo del acto: quien tenía el vale antes del canje cobraba la diferencia. **Texto exacto:** «Esas casas habían juntado vales antes de firmar, y ganaron **cuando subió el precio de los vales**.» Suma cuatro palabras. **Condición:** que el Escribano confirme que «el alza repentina» de Q, p. 180 es el alza del precio de los vales. Si no, la frase se queda como está y la aguja del vale en la balanza miniatura (n.º 6) sube de 400 hacia mil en ese momento, sin voz | Texto, Escribano, Sonido (toma de s09), Animación | historia | **No** | medido (texto) · razonado (imagen) |
| **3** | **s07 ¶2 (pausa de toma)** | Es el tramo de voz más largo del episodio: **59 palabras sin una pausa ≥ 1 s, ≈ 24 s** a 0,4 s por palabra. El tope de CLAUDE §8 es 25 s, y con una voz algo más lenta lo pasa. Además, aquí entra el concepto nuevo del acto («cambiar… la interna, por deuda nueva de afuera, la externa»). **Cambio sin tocar palabras:** después de «El otro es el que importa aquí.» la `[PAUSA 0,4s]` pasa a `[PAUSA 1s]`. Corta por la frontera de la idea y anuncia lo importante | Texto (marca de pausa), Sonido (`tiempos.json`, lección V10) | ritmo | **No** (lo bloquea la escaleta si pasa de 25 s; mejor prevenirlo en el guion) | medido (estimado) |
| 4 | s07 ¶3 y s09 ¶2 · **el circuito del crédito** (V1 n.º 1, aceptada, «bloquea V2») | **Hay solución concreta**: es la pieza de s03 ¶1, solo motor, la misma forma `PRÉSTAMO → PAGO → CONFIANZA`. **Choque:** `V1-episodio/pantalla.md` (s09 P2) la deja «al 70 %… no se relee», y Dirección aceptó Pantalla entera. Pero en s07 ¶3 y en s09 ¶2 es justo lo que la voz explica («había recuperado su crédito público»; «comprometía su crédito público»). **Propongo:** el circuito al **100 %** desde la palabra «crédito» hasta el fin de la frase, y al 70 % después. Para respetar el tope de 4 encendidas en s09 ¶2, son `6 %` y `4,5 %` los que bajan al 70 % mientras habla del crédito. En s07 ¶3 el bono entra **dentro** del circuito y el vale queda fuera, del lado de Lima | Pantalla, Animación, Constructor | historia (eslabón 5) | **Sí, en V2**, si queda al 70 % mientras se explica (eslabón 5 solo en la voz). La voz no cambia | observado en `pantalla.md` |
| 5 | s08 ¶1 · **la balanza** (V1 n.º 2, aceptada; lote A en vector propio) | Hay dueño y forma (siluetas distintas, el plato del bono abajo, el par en ≥ 60 % del ancho). **Para que sea concreta, faltan tres cosas.** (a) **Un solo eje:** las dos balanzas con la **misma esfera**, el mismo cero y las mismas marcas (0 · 500 · 1 000). La aguja del vale en ≈ 400 y la del bono en casi 1 000, con el rótulo junto a cada aguja (`≈ 400`, `CASI 1 000`). (b) **Que se distingan los dos números de cada papel:** cada papel muestra `1 000 PESOS` impreso, igual en los dos (es la suma escrita). La esfera lleva una sola vez `EN EL MERCADO` (18 px), que entra con «En el mercado», la palabra de la voz. Así el 1 000 del papel y el 400 de la aguja no compiten. (c) La ganancia («Tus cuatrocientos pesos se vuelven casi mil») es la **distancia entre las dos agujas**, sin cifra nueva. Va en vector, nunca con fal.ai: una imagen generada no garantiza la escala | Imagen (lote A), Pantalla | historia | No (V2 la pide; ya está aceptada) | razonado |
| 6 | s09 ¶1 y ¶3 · cierre del III (V1 n.º 3, aceptada) | **Concreta.** Vales apilados junto a las cartulinas, antes de `FIRMA DEL CONTRATO`; al final, cuatro encendidas: pila con la mitad en ocre, balanza miniatura, canje vale manchado → bono limpio, y la palabra del lavado; el cuervo 1,5 s después. **Falta una cosa:** la voz dice «Quiroz llama a esos canjes **un lavado**» y la tiza dice `LAVAR`. Voz y tiza tienen que decir la misma palabra (CLAUDE §8: «el término clave se repite igual»). **Sin tocar la voz:** la tiza dice `LAVADO · Q, P. 181` y entra con «un lavado». La biblia guarda el concepto, no la forma del verbo | Pantalla, Animación | historia | No | observado (`pantalla.md`, s09 P3) |
| 7 | s09 ¶1 y s13 ¶1 · **las dos mitades de la misma pila** (V0b n.º 3, aceptada; V1 decidió los colores, no el lugar) | Cerca de la mitad **se volvió deuda externa** (ocre, s09) y más de la mitad **era irregular** (rojo, s13). Son dos mitades de los mismos 24 millones. Quiroz no dice que sean la misma mitad ni que sean distintas. Por la cuenta, comparten al menos 0,2 millones: 12 + 12,2 > 24. Hoy Pantalla rodea en ocre «12 de los 24 vales», y la marca roja va «sobre más de la mitad». Si caen sobre el mismo bloque, la imagen afirma que lo lavado fue justo lo fraudulento, y eso no lo dice la fuente. **Propongo, concreto:** en s09, el ocre va en **vales alternos** (1 de cada 2, 12 en total, repartidos en toda la altura), con su flujo ocre a Londres. En s13, el rojo es un **corchete al costado** de la pila, desde la base hasta el 51 % de su altura (12,2 de 24), con `12 200 000 PESOS · MÁS DE LA MITAD DE LOS 24 MILLONES`, y no pinta vales. Se ve que se cruzan en parte y que no son la misma mitad. El rojo acumulado de la decisión de V1 sigue igual | Pantalla, Animación, Imagen (cotejo: no afirma más que la fuente) | **verdad** | **No bloquea la voz.** En V3 del acto V bloquearía con la regla de Imagen («una imagen que afirma más que la fuente») si las dos marcas coinciden | razonado |
| 8 | s15 ¶2 · **pilas de la década** (V1 n.º 5.1, aceptada para V3, sin objeto elegido) | Hoy es `pila-vales.png` con 25 y 50 millones. Es **otro concepto con otra base**: el costo de la corrupción por década, un estimado que incluye la inversión que no llegó, no la deuda. Además, una pila de vales de 50 es **más alta que la de 24**, y se lee como «la deuda siguió creciendo». **Propongo, concreto:** dos **columnas de monedas** en vector propio (pesos de plata en elipses de tinta), con el mismo cero, la misma escala y rótulos directos `1840–1849 · 25 MILLONES` / `1850–1859 · 50 MILLONES`, más `ESTIMADO · INCLUYE LA INVERSIÓN QUE NO LLEGÓ · CUADRO A.3, P. 546`. **La escala se fija con el Ep. 4** (Dreyfus pone al lado la de 108 millones, biblia «Lo que el cierre deja planteado»): la de 50 ocupa como mucho el 45 % del alto útil, para que la de 108 quepa después con la misma escala. **Nunca** en el mismo plano que la pila de 24: en s15 ¶5, la imagen que junta lleva la pila de 24 y no las monedas. **El 63 % del gasto no entra en pantalla** (guion, línea 742, «si Dirección lo quiere»): sería una tercera base (el gasto público) junto a «el doble» | Imagen, Pantalla, Constructor, Ep. 4 (Dreyfus) | historia | No (V3) | razonado |
| 9 | s14 ¶1, ¶4, ¶5 (V1 n.º 4, aceptada) | **Concreta a medias.** `TABLA RASA · Q, P. 185` junto a `ABSUELTO`: sí. El vale de frente con endosos: sí, pero falta decir **cómo**. Propongo hacerlo por programación: el frente de `vale.png` (el mismo de s02) con las firmas del reverso recortadas de `vale-reverso.png` encima, sin generar nada. **Faltan dos piezas de la corrección:** (a) el **bono** al lado del vale en s14 ¶1. La voz dice dos veces «vales y bonos», y la tira no muestra ningún bono. (b) En el eco (¶5), el vale endosado **brilla** con «Pero los vales ya habían cambiado de manos», entre la junta y el bono | Pantalla, Animación, Imagen | historia (eslabón 8) | No (V3) | observado (`tira.md` s14 ¶1) |
| 10 | s02 ¶5 · **hito de 1849** (V1 §4.1, aceptada en «seis párrafos») | **Choque entre dos notas aceptadas.** Mi plano A (aceptado) pide que el hito diga **acreedores de Londres**, porque *deuda externa* se define recién en s07. `pantalla.md` (también aceptada) mantiene `1849 · ARREGLO DE LA DEUDA EXTERNA`. **Texto exacto del hito:** `1849 · PAGOS A LOS ACREEDORES DE LONDRES`. Es la palabra de la voz de ese mismo párrafo. Dirección elige | Pantalla, Dirección | historia (concepto antes de usarse) | No en la voz; **en pantalla toca mi regla** (concepto escrito antes de presentarse), con poca gravedad: la voz no lo usa | observado |
| 11 | s04 ¶4–¶7 · **cifras con dos bases** | Al pie de la columna va `948 500 = 1,58 VECES 600 000 Y 1,90 VECES 500 000 · CÁLCULO NUESTRO`: son dos razones sobre dos bases a la vez, y la voz no las dice (NIVEL_EP1: «nada se ve sin que la voz lo explique»). **Propongo:** que salga. La columna a escala ya lo dice sin aritmética: banda `PEDIDO 500 000–600 000`, barra `APROBADO 948 500` y barra `RECIBIDO ≈ 180 000 · PROBABLEMENTE`, con el mismo cero. Además, la banda del pedido muestra el rango sin elegir una base | Pantalla, Escribano (sale un cálculo nuestro) | historia | No | observado (`pantalla.md` s04 P7) |
| 12 | s08 ¶1 · **nota de cálculo** | `CÁLCULO NUESTRO SOBRE Q, N. 143 · VALES ≈ 40 %, BONOS CASI A LA PAR · CANJE PESO POR PESO`. El «≈ 40 %» repite en porcentaje lo que la aguja dice en pesos, y «a la par» es el término que Dirección cambió por «suma escrita» (decisión de V1, fila de Pantalla). Además, un párrafo después entran `6 %` y `4,5 %`, que son **intereses**: son dos porcentajes de cosas distintas en menos de un minuto. **Texto exacto:** `CÁLCULO NUESTRO SOBRE Q, N. 143 · CANJE PESO POR PESO` | Pantalla, Escribano | historia | No | observado |
| 13 | s09 ¶1–¶2 · **millones de las casas e intereses** | (a) `URIBARREN · … HASTA 6 MILLONES` y `MONTANÉ · … 3 MILLONES` están en el mismo plano que `≈ LA MITAD DE LOS 24 MILLONES`: invitan a sumar 6 + 3 = 9, que no da la mitad, y la voz no dice esas cifras («con esos y otros contratos»). **Propongo:** las cartulinas quedan sin monto: `URIBARREN · PARÍS · FIRMÓ MENDIBURU EN LONDRES` y `MONTANÉ · PARÍS · FIRMADO EN LIMA`. (b) `6 %` / `4,5 %` pasan a `INTERÉS 6 %` / `INTERÉS 4,5 %`, con la palabra de la voz («pagaba menos interés»), para que no se lean como precios | Pantalla, Escribano | historia | No | observado |
| 14 | s06 ¶2 · **16 de cada 100** | Hoy van dos figuras para la misma base: la pila de 24 y una cuadrícula aparte de 100 casillas. **Propongo una sola base:** la cuadrícula de 10 × 10 se dibuja **sobre la cara de la pila de 24** (tinta al 30 %), con 16 casillas de filete rojo. No lleva cifra en millones: el cálculo de 3,84 millones sería un número que la voz no dice. `MÁS DEL 30 %` sigue fuera (ya salió en Pantalla) | Pantalla, Animación | historia | No | razonado |
| 15 | s12 ¶2 · **el vale de la indemnización junto al vale de 400** | El respiro del guion pone «el vale de manumisión junto al vale de 400 de la ESC 8». Eso junta dos medidas distintas: un **precio de mercado de 1852** (400) y lo que **el Estado amortizaba en 1860–1861** (casi la suma escrita; Q, p. 182: «se amortizaban casi a la par»). Además, la tira usa `vale.png` para los dos, que son **dos emisiones**. **Propongo:** que el vale de 400 no entre. El vale nuevo sale de `vale.png` por programación, con otro marco y otro sello, para que se distinga, y lleva el rótulo `VALES DE LA INDEMNIZACIÓN · 1855` y `1860–1861 · CASI POR SU SUMA ESCRITA` (no `«CASI A LA PAR»`) | Pantalla, Imagen, Constructor | **verdad** (no comparar dos medidas como una) | No | observado (guion l. 502, `tira.md` s12 ¶2) |
| 16 | Los seis párrafos sin cuadro y las anclas cambiadas (V1 §4 y §5.5, aceptadas para V3) | **Concretos:** s04 ¶6 (la carta sobre la flecha `favor`), s12 ¶2 (flechas `favor` desde los medallones), s02 ¶3 (`folio-reclamo` en vez del billete), s04 ¶7 (un vale chico) y s06 ¶3 (los medallones atenuados con *los consolidados*). Todos usan piezas o motor que ya existen. **Dependen de piezas que faltan:** s12 ¶1–¶3 (libro de cuentas, lote C), s15 ¶4–¶5 (lista de acciones de Dreyfus) y s15 ¶3 (ficha `CASA EXTRANJERA` y flecha `soborno`: motor, rótulo nuevo) | Imagen, Constructor | historia | No | observado |

### Lo que sí tiene solución concreta y se conserva (corrección de V1 → solución)

| Corrección de V1 aceptada | Solución concreta | Estado |
|---|---|---|
| Sale la carpeta `INVESTIGACIÓN` (s09 ¶2) | Fuera. `pantalla.md` todavía la lista en s09 P2: hay que borrarla de allí | Concreta |
| `CANJE` sin cifra en el arco (s08 ¶2) | Arco ocre con `CANJE`. Las fajas de 2 000 000 llevan la cifra | Concreta |
| Dos fajos iguales de verdad (s08 ¶2) | Pila de vales y pila de bonos del mismo alto, con `pila-vales.png` y una pila de `bono-londres.png` | Concreta |
| `ESPECULADOR` (s03 ¶3) | Pizarrita `ESPECULADOR` (Pantalla s03 P3) | Concreta |
| `TABLA RASA` (s14 ¶4) | `TABLA RASA · Q, P. 185` junto a `ABSUELTO` | Concreta |
| Cierre del III | n.º 6, con el cambio `LAVADO` | Concreta |
| Imagen que junta los actos I y II | El vale en s03 ¶5; las cuatro manos atenuadas en s06 ¶5 | Concreta (V3) |

---

## Checklist de `historia/CLAUDE.md` §13 «Enseñar» sobre el episodio entero

| Punto | Estado | Detalle |
|---|---|---|
| La escaleta no tiene escenas en rojo | **Sin ver** (no hay escaleta sin toma) | **Estimado sobre el guion:** ningún tramo pasa de 25 s sin pausa ≥ 1 s. Los más largos: s07 ¶2 ≈ 24 s (n.º 3), s12 ¶2 ≈ 22 s, s02 ¶5 ≈ 20 s, s09 ¶1 ≈ 20 s. Los nombres y cifras por minuto se midieron en V0b; con la fecha de Hegan fuera, la s08 bajó a ≈ 5 por minuto |
| Cada concepto se presenta antes de usarse | **Voz: sí. Pantalla: falta uno** | En la voz, todos tienen definición antes del uso: reclamo, expediente, consolidación, vale, deuda interna, crédito público, especulador, corrupción, *los consolidados*, deuda externa, bono, canje, lavado, tabla rasa. En pantalla: el hito `ARREGLO DE LA DEUDA EXTERNA` de s02 (n.º 10). `TABLA RASA`, `ESPECULADOR` y `CANJE` ya tienen su rótulo |
| Cada sección cierra con un «entonces» y una imagen que junta lo dicho | **Voz: sí en los cinco. Imagen: tres de cinco, con solución** | Los «entonces» están en s03 («Entonces, el guano…»), s06 («Así se infló la deuda»), s09 («Entonces, por un lado…»), s12 («Entonces, para Quiroz…») y s14 (el eco). El episodio cierra con «Esa es la cuenta que sigue». La imagen que junta está aceptada y es concreta en I, II y III (tabla de arriba). En IV ya estaba bien (s12 ¶3). En V el eco necesita el n.º 9(b), y el cierre del episodio, la lista de Dreyfus (pieza que falta) |
| Prueba final: ¿el espectador explica la idea central? | **Sin personas** (decisión de Gerson, 2026-12-12) | Solo oyendo, la cadena se cuenta en 9 de 9 eslabones desde que entró la frase del crédito público en s07. Mirando, se cuenta en 4 enteros y 5 a medias (V1). Las correcciones n.º 4, 5, 7 y 9 son las que cierran la parte de imagen del eslabón 5 y del 8. Nadie puede declarar «se entiende» sobre esto (FLUJO §6) |

**Nivel Ep. 1 (lo que me toca):** «Nada se ve sin que la voz lo explique» falla en tres rótulos con cifras: n.º 11, 13a y, si entra,
el 63 %. «Operaciones escritas con palabras» se cumple, con la nota de s12 ya escrita con palabras. Si el n.º 11 sale, desaparece la
única operación con «=».

---

## Las cifras y los gráficos: una base por plano

| Plano | Base | ¿Una sola? | Nota |
|---|---|---|---|
| s01 pilas de 5 y 24 | deuda interna reconocida | Sí, misma escala | Bien. Es la escala madre: un vale = un millón |
| s01 y s13, «más de la mitad», 12,2 | los 24 | Sí | n.º 1 (voz) y n.º 7 (dónde va el rojo) |
| s04 pedido / aprobado / recibido | pesos del reclamo de Novoa | **No**: 1,58× y 1,90× sobre dos bases | n.º 11 |
| s06 16 de cada 100 | los 24 | Dos figuras para una base | n.º 14 |
| s08 balanza ≈ 400 / casi 1 000 | la suma escrita (1 000) | Sí, si va con un eje y un cero | n.º 5; sale el «≈ 40 %» (n.º 12) |
| s09 la mitad externa | los 24 | Sí, pero con 6 y 3 millones al lado | n.º 13a |
| s09 6 % / 4,5 % | interés sobre la suma escrita | Sí, si dice `INTERÉS` | n.º 13b |
| s12 300 pesos, 8 millones, 111 000 | la indemnización | Sí | Sin el vale de 400 al lado (n.º 15) |
| s15 25 / 50 millones (A.3) | costo de la corrupción por década, estimado | Sí entre las dos; **otra base que la pila de 24** | n.º 8: otro objeto, la escala acordada con el Ep. 4, y sin el 63 % |

**Las pilas, el A.3 y la balanza se dibujan en vector propio o en el motor, nunca con fal.ai.** Para lo que sí falta generar (lo
decide Imagen), mi condición de Enseñar es una: **ninguna imagen generada lleva texto ni cifras**. El libro de cuentas de la
indemnización, el informe de la junta, las hojas de ley y la lista de Dreyfus se generan como papel en blanco, con el sello
`RECREACIÓN`, y el motor escribe las cabeceras y los renglones. Así la cifra de la voz y la de la pantalla son la misma, y el
Escribano puede cotejarla. Los barcos de s14 y la postal del Támesis no cargan conceptos: no pongo condiciones.

---

## Pregunta de puerta, desde Enseñar

- **¿El texto de voz es el definitivo?** Sí, con tres retoques recomendados que no bloquean: n.º 1 (s13, «algo más de doce»),
  n.º 2 (s09, «cuando subió el precio de los vales», si el Escribano lo confirma) y n.º 3 (s07, una pausa de 0,4 a 1 s). Ninguna
  corrección de imagen pendiente obliga a cambiar una palabra de la voz: todas se resuelven con piezas, rótulos y motor.
- **Si Dirección no aplica los retoques**, la voz igual se puede grabar: el n.º 1 queda como una pequeña rareza aritmética al
  oído, el n.º 2 lo cubre la aguja de la balanza en imagen, y el n.º 3 se mide en la escaleta y, si pasa de 25 s, se resuelve con
  un respiro de montaje.
- **Aviso de medida (no es mío, lo dejo anotado):** la pregunta central empieza después de 36 palabras (≈ 14–15 s). La regla del
  guion ya prevé la forma corta si la toma de s01 pasa de 15 s. Se decide con la toma, no antes.

## Evidencia e hipótesis

- **Apoyado por el skill:** contigüidad temporal (el circuito encendido cuando se dice «crédito», n.º 4); coherencia y un objeto
  para un concepto (n.º 8 y 15); el término clave igual en voz y pantalla (n.º 6 y 12); texto en pantalla solo para nombres,
  cifras y términos clave, no cálculos que la voz no dice (n.º 11 y 13).
- **Regla de `dataviz`, no evidencia de aprendizaje:** un eje y un cero para comparar (n.º 5), una base común (n.º 8 y 14).
- **Hipótesis nuestra, sin personas para probarla:** que el corchete rojo junto a los vales ocres alternos se lea como «dos
  mitades que se cruzan» y no como ruido (n.º 7). Si en V3 no se lee, la alternativa honesta es mostrar las dos marcas en dos
  planos separados, nunca sobre el mismo bloque.
- **Límite:** no vi movimiento ni color. Lo que digo del 70 %, del brillo y de la aguja que sube es razonado sobre las tablas.

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| Pantalla V1, s09 P2: el circuito «vuelve al 70 %… no se relee» | **Ajusto:** al 100 % mientras la voz dice «crédito público», y al 70 % después. Para el tope bajan `6 %` y `4,5 %` | Contigüidad temporal; FLUJO §6 (eslabón solo en la voz) |
| Pantalla V1, s02 P5: hito `1849 · ARREGLO DE LA DEUDA EXTERNA` | **Ajusto:** `1849 · PAGOS A LOS ACREEDORES DE LONDRES` | CLAUDE §8: concepto antes de usarse |
| Pantalla V1, s09 P1: `FIRMÓ MENDIBURU EN LONDRES` se queda aunque la voz no lo dice | **Acepto** (paga el bucle de s07). Lo que pido es que salgan los montos de las cartulinas (n.º 13a) | — |
