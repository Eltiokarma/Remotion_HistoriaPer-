# sh03 · El sillón de 250 000 pesos · V3 · apertura nueva (silla GUION + RIGOR)

**Versión 2 (2026-12-12).** La primera versión de esta apertura (commit 64ab2f3) la devolvió Karma:

> «Tendría que ser escrito por escribidor escribano o taller de Mairena. Que le falta un poquito de explicación, hay que
> sobreexplicarnos un poquito en TikTok.»

El pedido original de Karma, sobre el bloque de 0 a 15 s de V1, sigue siendo la meta:

> «Tal vez hay que crear un poco más de guión, tal vez exagerar un poco, porque al final sigue siendo TikTok. Podemos intuir que
> si el esquema de ganar dinero era ese, podemos intuir que él pagaba eso porque quería ganar cobrando con corregidores. Esa
> parte, ese puente no lo decimos. Y así como que describir todo el esquema de cómo es el robo, ¿no? Creo que para que se sienta
> mejor la explicación podemos hacer 25 segundos.» Y además: «no se entiende el mensaje».

Encargo de esta vuelta, según el coordinador:

- Que explique más, para quien llega de un TikTok aleatorio y no sabe qué es un virrey, un corregidor ni el tributo. Cada
  concepto va en palabras simples y con una imagen.
- El puente se tiene que entender a la primera, y el esquema tiene que quedar claro como cadena, paso por paso.
- El tramo puede durar de 30 a 35 s.
- Las reglas de rigor no cambian.
- Cambio de gramática: «El corregidor cobraba incluso a los que la ley eximía».

Skills invocados con la herramienta Skill: `taller-de-mairena` y `escribidor-escribano` en esta vuelta, en ese orden. En la
primera versión ya se habían invocado esos dos, `direccion-historia`, `multimedia-learning` y `experto-youtube`. `canal-historia`
se leyó del archivo (`historia/.claude/skills/canal-historia/SKILL.md`), porque la herramienta responde «Unknown skill».

Fuentes leídas:
- **Reglas:** `historia/CLAUDE.md` §1.1·2, §7 y §8.
- **El short:** `../biblia.md`, `../v1/voz_trabajo.txt`, `../v1/voz/palabras.json`, `../v1/voz/tiempos.json`,
  `../v1/escribano_fe_v1.md` y `../v1/guion.md`.
- **La animación:** `../v2/plan_animacion.md` y `../v2/bloque1_v2_diseno.md`.
- **La serie:** `../../SERIE_V0.md` y `historia/videos/shorts/FLUJO_SHORTS.md`.
- **Quiroz:** todo dato se cotejó en `historia/bibliografia/quiroz-2013-texto/Parte_01_PDF_001-103.md`, pp. 67-78, 88-89, 94
  y 102-103.

**No se generó la voz.** Todos los tiempos de este archivo son estimados.

---

## 1. El texto nuevo (de «Perú, 1696» a «…con una parte»)

> Perú, mil seiscientos noventa y seis. Un comerciante paga doscientos cincuenta mil pesos por ser virrey. Pagar tanto por un
> cargo tenía su lógica: quien lo compraba esperaba recuperar esa plata, y más, cobrándoles a los de abajo. Arriba, en Lima, el
> virrey gobernaba en nombre del rey de España. Debajo, en cada provincia, mandaba un corregidor. Abajo de todo, cada indio
> varón adulto debía pagar el tributo: de cuatro a nueve pesos al año. El corregidor cobraba el tributo, y esa plata tenía que subir,
> anotada en un libro. Pero en el camino, alguien se quedaba con una parte.

**El empalme con el guion que no cambia:**

> Y el cargo de corregidor también se vendía. El corregidor cobraba incluso a los que la ley eximía.

- En V1 decía «Y ese cargo también se vendía. Cobraba incluso…».
- «El cargo de corregidor» va porque «ese» ya no tiene a qué volver: el corregidor quedó tres oraciones atrás.
- «El corregidor cobraba» es el cambio de gramática pedido. Con «Cobraba» solo, el sujeto gramatical era «el cargo».
- Desde «Al que no podía pagar…» hasta el final, el guion es el de V1, letra por letra. El golpe y su silencio C1 no se tocan.

El guion completo, con las etiquetas, está en `voz_trabajo.txt`.

**La cadena, paso por paso:**

| Paso | Qué dice la voz |
|---|---|
| 1 | Se compra arriba: 250 000 pesos por ser virrey. |
| 2 | El puente: quien compra espera recuperar, y más, cobrando abajo. |
| 3 | Arriba de la escalera, el virrey, en Lima. |
| 4 | Debajo, el corregidor, en cada provincia. |
| 5 | Abajo de todo, el indio, que paga el tributo. |
| 6 | El corregidor cobra y la plata sube, anotada en un libro. |
| 7 | En el camino, alguien se queda con una parte. |
| 8 | El cargo de corregidor también se vendía. |
| 9 | El golpe revela quién se quedaba con la parte y cómo: las dos cuentas. |

**Un concepto, una explicación simple y una imagen:**

| Concepto | Qué dice la voz | Imagen (§9) |
|---|---|---|
| Virrey | «gobernaba en nombre del rey de España», «en Lima» | El sillón en Lima y, sobre él, la corona |
| Corregidor | «en cada provincia, mandaba» | Una figura con vara al pie del tronco, dentro del contorno de una provincia |
| Tributo | Lo que «cada indio varón adulto debía pagar», «de cuatro a nueve pesos al año» | Una fila de hombres; de cada uno sale una flecha de plata |
| El puente | Pagar tanto «tenía su lógica»: recuperar «esa plata, y más», cobrando «a los de abajo» | La bolsa vacía de Cañete y, a su lado, una bolsa punteada más grande |

## 2. Duración estimada

**Método pedido: palabras por segundo de `../v1/voz/palabras.json`.**
- Scribe transcribe 137 palabras entre 0,12 y 51,18 s. Son **2,68 palabras por segundo, con las pausas incluidas**.
- El tramo de 3,20 a 14,74 s, que deja fuera el rótulo lento «Perú, 1696», da 2,69.
- Las palabras se cuentan como las escribe Scribe: «1696», «250 000», «4», «9».

| | Palabras (Scribe) | Duración |
|---|---|---|
| Apertura de V1 | 33 | 14,74 s (medido) |
| Primera versión de V3, devuelta | 69 | 25,8 s (estimado) |
| **Esta versión** | **95** | **95 ÷ 2,68 + 0,12 = 35,5 s** (estimado) |
| Control por sílabas | 100 dichas | 34,6 s (estimado) |

Detalles del control por sílabas:
- Ritmo: 6,57 sílabas por segundo de habla, con pausas de 0,53 s.
- Las dos primeras frases llevan su tiempo medido en V1.

**El tramo dura entre 34,5 y 35,5 s.** Queda en el borde alto de lo aceptado (30–35 s).

**El short entero, inferido y no medido:**

| Tramo | Duración |
|---|---|
| Apertura nueva | unos 35,5 s |
| De «Y ese cargo» al final, en V1 (15,24 a 53,26 s) | 38,0 s |
| Palabras que suma el empalme (4 palabras) | unos 1,5 s |
| **Total** | **unos 75 s** |

La biblia pide de 45 a 60 s. El contexto termina hacia los 26 s, y la serie pide que termine antes de los 12 s. Las dos
excepciones las deciden Dirección y Karma.

## 3. Cada dato, con su fuente

Claves: Q = Quiroz 2013, con página. [INF] = inferencia nuestra, que el guion dice como inferencia. [EXT] = dato de fuera del
libro.

| Frase | Qué afirma | Fuente |
|---|---|---|
| Perú, 1696. | El año de la compra | [EXT] Domínguez Ortiz, «Un virreinato en venta» (1965), citado en Q p. 71, n. 25. Ya verificado en la biblia |
| Un comerciante paga 250 000 pesos por ser virrey. | Comprador, cargo y precio | Q p. 71, n. 25: «El comerciante Francisco de Villavicencio, conde de Cañete, compró el cargo de virrey del Perú en 250.000 pesos». Se pagaba a la Corona: Q p. 71, «mediante un contrato privado con la Corona española» |
| Pagar tanto por un cargo tenía su lógica: quien lo compraba esperaba recuperar esa plata, y más, cobrándoles a los de abajo. | **El puente.** Es una expectativa general de los compradores, no un plan de Cañete | **[INF]**, apoyada en Q pp. 68, 70, 78, 94 y 103 (ver §4). La marcan como inferencia el sujeto general («quien lo compraba») y el verbo «esperaba». No dice a quién cobraba cada comprador |
| Arriba, en Lima, el virrey gobernaba en nombre del rey de España. | Qué es un virrey | Definición del cargo. Q p. 72 lo llama «la más alta autoridad» del virreinato. Lima era la sede del virrey: el que no llegó a ella fue Cañete (Q p. 71, n. 25). Ver la nota de §3 |
| Debajo, en cada provincia, mandaba un corregidor. | Qué es un corregidor | Q pp. 67-68 lo presenta como la autoridad que cobraba el tributo a los indios. «Gobernaba una provincia» es la glosa de la biblia, ya aceptada por el Escribano en V1 (fe, frase 3) |
| Abajo de todo, cada indio varón adulto debía pagar el tributo: de cuatro a nueve pesos al año. | Qué es el tributo y su tasa | Q p. 67: «Los indios varones adultos debían pagar un tributo anual de entre cuatro y nueve pesos». Se conservan «adulto» y «debía pagar» (reparo M de `../v1/escribano_fe_v1.md`, frase 4) |
| El corregidor cobraba el tributo, y esa plata tenía que subir, anotada en un libro. | El cobro y el registro | Q p. 67: «el cobro del tributo a los indios por parte de los corregidores». Q p. 68: había un «monto oficialmente declarado», los corregidores «reportaban oficialmente» y debían pagar a «las cajas reales». Q p. 68 llama «registro» a la lista de los tributarios |
| Pero en el camino, alguien se quedaba con una parte. | Hay una fuga, y no se dice quién | Q p. 68: «se apropiaban de la diferencia entre el monto del tributo cobrado y el monto oficialmente declarado». Quién y cómo lo dice el golpe |
| Y el cargo de corregidor también se vendía. | La venta del corregimiento | Q p. 70: «La venta de cargos se extendió para incluir al de corregidor en 1678». La vendía la Corona (§5) |
| El corregidor cobraba incluso a los que la ley eximía. | El cobro a los exentos (frase de V1, con sujeto) | Q pp. 67-68: «cobraban el tributo de tantos indios como les fuera posible sin importarles los exentos» |

**Nota sobre «en nombre del rey de España».**
- Es la definición del oficio: el virrey era el representante del rey en el virreinato.
- No se apoya en una página de Quiroz, que no define el cargo. Es un dato menor de enciclopedia y no se cita en el short.
- Que el virrey era la autoridad más alta del Perú sí está en Quiroz (p. 72).

**Por qué la voz dice «tenía que subir» y no «subía hasta el rey».**
- En 1696 todavía había encomiendas, y parte del tributo iba al encomendero.
- Las encomiendas se suprimieron recién en 1718-1720 [EXT]. El año exacto queda como [VERIFICAR], fuera del guion.
- «Tenía que subir» vale para todo el tributo. Hacia dónde subía lo muestra la imagen, sin afirmar que llegaba entero al rey.
- Fuentes del dato menor, consultadas el 2026-12-12:
  - Revista de Indias (CSIC): orden de extinción de 1720.
  - dia.upenn.edu: abolición final en 1718.
  - Memoria Chilena: cédula de 1720 que manda el tributo a las cajas reales. Es para Chile.

## 4. El puente: qué dice Quiroz y qué ponemos nosotros

Quiroz **no** dice que Cañete esperara recuperar los 250 000 pesos, ni lo dice con esas palabras de ningún comprador. Esto es lo
que sí dice, de lo más fuerte a lo más débil:

1. **p. 103.** Una carta anónima de 1662 culpa a la venta de oficios del desorden de la real hacienda, «pues aquel que compraba
   también vendía». Es lo más cercano al puente, 34 años antes de 1696.
2. **p. 70.** Los cargos «eran vendidos mayormente a criollos acaudalados e interesados».
3. **p. 78.** Según Juan de Aponte (1622), los virreyes no se interesaban en la reforma «debido al beneficio privado que
   esperaban llevarse consigo a su regreso a España».
4. **p. 94.** De Castelldosrius, un virrey que no compró el cargo, Quiroz escribe que contaba «tal vez con la posibilidad de
   recuperar su fortuna y enriquecerse en el Perú». El «tal vez» es de Quiroz.
5. **p. 68.** El corregidor llevaba doble cuenta «para complementar e incrementar sus ingresos».

Por eso el guion dice la inferencia en general y como expectativa: «quien lo compraba esperaba recuperar esa plata, y más».

- No dice que Cañete planeara cobrar, ni cuánto.
- Sigue en pie la cautela A.1·11 de la biblia: «No suponer que Cañete habría cobrado».
- «Cobrándoles a los de abajo» no dice quién le cobraba a quién. Lo concreta la cadena que sigue: el corregidor le cobra al
  indio.

**Lo que Karma intuyó y no entra.** Karma propuso que Cañete pagaba porque quería ganar cobrando con los corregidores. Hay
apoyo para que los virreyes les cobraran a los corregidores, pero no para 1696 ni para Cañete:

| Página | Qué dice | Quién y cuándo |
|---|---|---|
| p. 76 | Los virreyes «imponían un gravamen obligatorio a quienes ya habían sido nombrados corregidores por el rey» | Machado de Chaves, 1747 |
| p. 72 | «Varios virreyes» recibían sobornos «por conceder cargos vacantes» | Ulloa y Juan, 1748-1749 |
| pp. 88-89 | «La escandalosa venta de corregimientos» | Ulloa, sobre los virreyes Superunda y Amat (1745-1776) |

Quedan anotados por si el video largo los usa, siempre atribuidos.

## 5. ¿Nombraba el virrey a los corregidores o los vendía la Corona?

- **Los vendía la Corona, desde 1678** (p. 70). La p. 76 habla de corregidores «nombrados por el rey».
- **El virrey intervenía en los interinos y las vacantes, a cambio de regalos:**
  - p. 71: los «regalos o dádivas a las más altas autoridades responsables de asignar cargos interinos»;
  - p. 71, n. 28: corregimientos vacantes conseguidos «con regalos de valor»;
  - p. 72: los sobornos «por conceder cargos vacantes».
- **La venta de corregimientos por virreyes** la denuncia Ulloa para Superunda y Amat (pp. 88-89), no para la década de 1690.

Por eso la voz dice, sin sujeto, «el cargo de corregidor también se vendía». Nunca dice que lo vendiera el virrey.

## 6. El reparto

No entra.
- Quiroz lo menciona en la p. 68, dentro del informe de Ulloa y Juan (década de 1740), y no lo fecha en 1696.
- La biblia ya lo había sacado de la voz.

## 7. Taller y Escribano

### 7.1 Taller de Mairena: las cinco decisiones, por escrito y antes de redactar

1. **Ángulo.** Un cargo se compraba como un negocio: se pagaba una vez arriba y se cobraba todos los años abajo.
   - Lo que contradice lo esperado: el que paga por gobernar espera ganar con el cargo.
   - Lo que no sirve al ángulo sale aunque sea cierto: el reparto, el gravamen de los virreyes y la fecha de 1678 en la voz.
2. **Escena.** Una sola imagen sostenida: la escalera de tinta.
   - Arriba, el sillón en Lima. En medio, el corregidor con su vara. Abajo, la fila que paga.
   - La plata sube por la escalera y el cargo baja.
   - Es el árbol del plan V2, contado ahora como escalera. Tres pisos de una misma imagen, no tres imágenes distintas.
3. **Dato que se pesa.** «De cuatro a nueve pesos al año», por cada hombre adulto de la fila.
   - Es la cifra que se mide con el cuerpo: lo que paga una persona, cada año.
   - Arriba queda la otra cifra, 250 000. La comparación la hace el oído y la voz no hace la cuenta: hacerla sería suponer
     cuánto recuperaba Cañete.
4. **Giro.** «Pero en el camino, alguien se quedaba con una parte.»
   - Hasta ahí, la cadena funciona como se supone que funcione.
   - Ahí el esquema cambia de dirección: deja de ser un orden y se vuelve un robo.
5. **Cierre.** La última palabra del tramo es «parte». Vuelve cambiada en el golpe como «la diferencia», con nombre:
   «La diferencia se la quedaba el corregidor».

**Herramientas, una vez cada una:**

| Herramienta | Dónde |
|---|---|
| Enumeración con rumbo | «Arriba… Debajo… Abajo de todo…». Baja de lo grande a lo chico, y no se puede cambiar el orden sin que se note |
| Retorno con cambio | «los de abajo» → «Abajo de todo» (lo abstracto se vuelve gente); «una parte» → «la diferencia»; «anotada en un libro» → «dos cuentas» |
| La espera | «alguien» queda pendiente unos 15 s, hasta el golpe |
| Verbo del cuerpo | «paga», «compraba», «cobraba», «subir», «se quedaba». Nadie «cuenta con» ni «aporta» |

**Tres arranques probados para el puente** (`taller-de-mairena` §5):

| Arranque | Texto | Qué pasó |
|---|---|---|
| Por la pregunta | «¿Por qué pagar tanto por un cargo?» | Descartado: el short ya tiene su pregunta al final, y `direccion-historia` §2.7 pide una sola |
| Por el dato | «Doscientos cincuenta mil pesos, cuando un indio pagaba cuatro al año» | Descartado: empuja una cuenta que Quiroz no hace |
| Por la paradoja | «Pagar tanto por un cargo tenía su lógica» | **Elegido.** Anuncia que hay una lógica y la paga en la misma oración |

**Las cuatro pruebas** (`taller-de-mairena` §4):

| Prueba | Resultado |
|---|---|
| Del folleto | Ninguna oración sirve para otro lugar cambiando nombres. La más mudable es «Pero en el camino…», y la sostiene la escalera que viene antes |
| De la imagen | Se ve una bolsa, un sillón, una vara, una fila de hombres, un libro y la plata que sube |
| Del cierre tapado | Sin «Pero en el camino…», el tramo pide qué pasa con la plata. El cierre está ganado |
| Del corte | En verso libre, cada renglón entrega un piso de la escalera o deja algo pendiente. «Mira la escalera de arriba abajo» no hacía ninguna de las dos cosas y salió (abajo) |

### 7.2 Redacción

**Primer borrador:** 120 palabras dichas, unos 41 s.

> Perú, mil seiscientos noventa y seis. Un comerciante paga doscientos cincuenta mil pesos por ser virrey, el que gobernaba el
> Perú en nombre del rey de España. Pagar tanto por un cargo tenía su lógica: quien lo compraba esperaba recuperar esa plata, y
> más, cobrándoles a los de abajo. Mira la escalera de arriba abajo. Arriba, en Lima, gobernaba el virrey. Debajo, en cada
> provincia, mandaba un corregidor. Y abajo de todo estaban los indios, que pagaban el tributo. El tributo era un pago al año:
> cada indio varón adulto debía de cuatro a nueve pesos. El corregidor lo cobraba, y esa plata tenía que subir, anotada en un
> libro. Pero en el camino, alguien se quedaba con una parte.

### 7.3 Escribidor Escribano: pase completo, con cada cambio

**Escala 1, la verdad.**

| Frase | Veredicto | Fuente o cambio |
|---|---|---|
| Perú, 1696 · 250 000 pesos | Doy fe | p. 71, n. 25 |
| El puente | Doy fe como inferencia | El sujeto es general, «esperaba» es verbo de expectativa y no nombra a Cañete. Apoyo en §4 |
| «gobernaba en nombre del rey de España» | Doy fe | Definición del oficio y dato menor (§3). Un virrey de 1696 sirve al rey de España |
| «en cada provincia, mandaba un corregidor» | Doy fe | pp. 67-68 y la glosa de la biblia |
| La tasa del tributo | Doy fe | p. 67. Quedan «adulto» y «debía pagar» |
| «tenía que subir» | Doy fe | p. 68. Se descartó «hasta el rey» (§3) |
| «alguien se quedaba con una parte» | Doy fe | p. 68 |
| «El cargo de corregidor también se vendía» | Doy fe | p. 70. Sin sujeto, porque lo vendía la Corona (§5) |
| Lo que no se dice | Comprobado | No se dice que el virrey vendiera corregimientos. No se dice nada del reparto. No se dice «hasta el rey». No se dice que Cañete cobrara |

**Escalas 2 a 5: los cambios sobre el primer borrador, uno por uno.**

| # | Antes | Después | Escala y porqué |
|---|---|---|---|
| E1 | «por ser virrey, el que gobernaba el Perú en nombre del rey de España» | «por ser virrey.», y la definición pasa a «Arriba, en Lima, el virrey gobernaba en nombre del rey de España» | **2, composición.** El borrador definía al virrey dos veces («gobernaba» en la frase 2 y en la escalera). Queda una sola definición, en el piso de la escalera donde se usa. El gancho vuelve a sus 10 palabras medidas en V1 |
| E2 | «Mira la escalera de arriba abajo.» | *(sale)* | **4, oración que solo anuncia** (§9.1, Hermosilla: cada miembro trae un pensamiento nuevo). La escalera ya la dice el orden «Arriba… Debajo… Abajo de todo». Ahorra unos 2,6 s |
| E3 | «Arriba, en Lima, gobernaba el virrey.» | «Arriba, en Lima, el virrey gobernaba en nombre del rey de España.» | **2, mostrar antes de calificar.** El piso de arriba se queda con la definición que salió del gancho (E1) |
| E4 | «Y abajo de todo estaban los indios, que pagaban el tributo. El tributo era un pago al año: cada indio varón adulto debía de cuatro a nueve pesos.» | «Abajo de todo, cada indio varón adulto debía pagar el tributo: de cuatro a nueve pesos al año.» | **5, norma (falta).** «Debía de cuatro pesos» se oye como «deber de», que en el habla culta indica suposición y no obligación. Vuelve «debía pagar», como dio fe el Escribano en V1. **4, verbo que solo presenta** («estaban», §9.3): la fila se dice por lo que hace, pagar. **4, oración que repite** («El tributo era…»): se integra como aposición tras los dos puntos, y la definición del tributo queda en una sola oración. «Y» al inicio sale porque el «Pero» de más abajo es el enlace que importa |
| E5 | «Debajo, en cada provincia, mandaba un corregidor.» | Igual | Se conserva. El paralelismo «Arriba… / Debajo… / Abajo de todo…» responde a un contenido paralelo, tres pisos de la misma escalera. Es compás (§9.5) y no plantilla (§10.1) |
| E6 | «cobrándoles a los de abajo» | Igual | **5, norma.** Se revisó: «cobrar algo a alguien» lleva complemento indirecto y el «les» duplicado es correcto. El gerundio es de modo y simultáneo, así que la norma lo admite |
| E7 | «Abajo de todo» | Igual | **5, variedad.** «Abajo de» es uso americano normal (en el DPD, «abajo»). «Debajo de todo» también es correcto; se queda «Abajo», porque hace retorno con «los de abajo» |
| E8 | «Y ese cargo también se vendía. Cobraba incluso…» | «Y el cargo de corregidor también se vendía. El corregidor cobraba incluso…» | **4, sujeto que no cuadra.** Con «Cobraba» solo, el sujeto gramatical era «el cargo». Repetir «corregidor» es deliberado: `historia/CLAUDE.md` §8 pide repetir igual el término clave |
| E9 | «El corregidor lo cobraba, y esa plata tenía que subir…» | «El corregidor cobraba el tributo, y esa plata tenía que subir…» | **6 (A10), pronombre huérfano.** En el oído, «lo» podía apuntar al tributo o a los pesos, y la oración anterior termina en «al año». Se repite el término clave, como pide `historia/CLAUDE.md` §8. Suma una palabra (unos 0,4 s) |

**Escala 4, ritmo y compás (§9.5).**

- **Fila de largos**, en palabras dichas: 6 · 10 · 22 · 12 · 7 · 18 · 15 · 10, y en el empalme 8 · 10.
  - La oración más larga es el puente, donde va la explicación.
  - La más corta, «Debajo, en cada provincia, mandaba un corregidor», va en el medio de la escalera.
  - Ninguna pasa de 22 palabras (el tope del canal es 25).
- **Figuras:** lineal · lineal · dos puntos con gerundio · marco y lineal · marco y lineal · marco y dos puntos · dos miembros ·
  marco y lineal.
  - Hay tres «marcos» seguidos, y se dejan a propósito: son la escalera, y el contenido es paralelo.
  - Varía lo que sigue al marco: una definición, una frase corta y una frase con dos puntos.
- **Últimos acentos:** «seis», «virrey», «abajo», «España», «corregidor», «año», «libro», «parte».
  - Agudos y llanos alternados.
  - Ningún par de vecinos rima en consonante: «abajo» y «España» no riman, y «año» y «libro» tampoco.
  - La cola del tramo, «parte», es llana y carga la idea.
- **El «Pero» de «Pero en el camino»** corrige una expectativa real (§9.2): la plata tenía que subir entera.
- **Sujeto y verbo:** nada se mete entre ellos. En «el virrey gobernaba», «un corregidor» (detrás de su verbo), «cada indio…
  debía pagar» y «esa plata tenía que subir», los marcos van delante.
- **Mínimo de 10 palabras (§9.4):** no se aplica. Esto es voz de short, no texto de corrido de la app. La regla del canal es la
  de `historia/CLAUDE.md` §8, frases de 25 palabras o menos.

**Escala 5, palabra.**

- La lista negra de `direccion-historia` §2.7 y §7 se pasó con `grep` sobre `voz_trabajo.txt`. Hay un solo acierto, «viaje», en
  «Murió en el viaje», que es literal y viene de V1.
- No hay adjetivos de valor ni tríadas. Hay una sola pregunta en todo el video, la de V1.
- «Tenía su lógica» es registro de sobremesa peruana, no muletilla, porque anuncia algo que la misma oración paga.
- «Virrey… rey de España»: el eco es útil, porque el oído oye que el virrey hace las veces del rey.

**Lo que no verifiqué:** la definición de virrey con una enciclopedia abierta en esta sesión. Es definición de oficio, de
memoria, y no se cita en el short.

**Acta del Escribano:** 0 altas, 0 medias. Queda una baja: tres marcos seguidos, que se mantienen por paralelismo.
**Doy fe** del tramo nuevo y del empalme. La fe de esta silla no reemplaza la de otro agente: el Escribano de la mesa revisa
aparte.

## 8. Qué cambió en esta versión y por qué

| Primera versión de V3 | Esta versión | Por qué |
|---|---|---|
| «Quien compraba un cargo esperaba sacarle más de lo que costaba: se pagaba arriba y se cobraba abajo.» | «Pagar tanto por un cargo tenía su lógica: quien lo compraba esperaba recuperar esa plata, y más, cobrándoles a los de abajo.» | Karma: «sobreexplicarnos». La frase nueva anuncia que hay una lógica y la dice con verbos de todos los días: recuperar, cobrar. «Esa plata» ata el puente a los 250 000 pesos recién dichos |
| No había definición de virrey | «Arriba, en Lima, el virrey gobernaba en nombre del rey de España.» | Quien llega de un TikTok aleatorio no sabe qué es un virrey |
| «Abajo, en cada provincia, un corregidor cobraba el tributo: de cuatro a nueve pesos…» | Dos pisos: «Debajo, en cada provincia, mandaba un corregidor» y «Abajo de todo, cada indio varón adulto debía pagar el tributo: …» | Un concepto por frase. La escalera se oye en tres pisos |
| «Esa plata tenía que subir, anotada en un libro.» | «El corregidor cobraba el tributo, y esa plata tenía que subir, anotada en un libro.» | La cadena tenía un hueco: quién cobra. Ahora cada eslabón tiene su verbo |
| «Y el cargo de corregidor también se vendía. Cobraba incluso…» | «… El corregidor cobraba incluso…» | Cambio de gramática pedido (E8) |

**De los otros skills, que siguen valiendo:**

- **`multimedia-learning`.**
  - Cada concepto llega con su imagen y en el mismo momento (§9).
  - El tablero acumula: al final del tramo, la escalera entera queda a la vista.
  - Hay una pausa con sentido antes de «Pero».
- **`experto-youtube`.**
  - El cuadro 0 y los 3 primeros segundos no cambian.
  - El puente es un reenganche a los 7 s, y «alguien se quedaba con una parte» es el bucle que sostiene la atención hasta el
    golpe.
  - **Riesgo:** el contexto ahora dura unos 26 s y ocupa casi todo el indicador de introducción (30 s). Es una hipótesis, sin
    línea base.
- **`direccion-historia`.**
  - Se exagera en el tono y en la imagen (la bolsa que se desinfla, las flechas que llegan flacas), nunca en el dato.

## 9. Beats visuales del tramo nuevo (para el constructor)

**Sistema de partida:**
- `../v2/plan_animacion.md`: la rama que baja es el cargo y la flecha de plata hueca que sube es el pago.
- El arranque de mapa de `../v2/bloque1_v2_diseno.md`.

**Reglas de esta tabla:**
- **Los segundos son estimados.** Se repartieron por sílabas dentro de cada frase. Con la toma nueva, cada beat se ancla a la
  palabra marcada en su `palabras.json`.
- Hay un cambio cada 3 s o menos.
- El rojo sigue reservado para el golpe.

| # | Seg. (estimado) | Palabra ancla | Qué pasa · peso | Rótulo nuevo |
|---|---|---|---|---|
| A0 | 0,00–0,12 | (cuadro 0) | El mapa del virreinato entero, con la cartela y el marcador de Lima. Quieto (bloque 1 b, M0) | «Virreinato del Perú» |
| A1 | 0,20–2,47 | «1696» (0,96 s medido) | Zoom a Lima ×2,1, `solemne`. El disco cae en 1696 (tic, c 29) y «Lima» se escribe (bloque 1 b, M1–M1b) | «1696», «Lima» |
| A2 | 2,47–3,20 | (pausa) | El anillo de Lima se abre en medallón y deja ver el sillón (bloque 1 b, T) | — |
| A3 | 3,2–4,3 | «comerciante» 3,4 | Cañete se dibuja con su bolsa llena | «el conde de Cañete» |
| A4 | 4,3–6,2 | «250 000» 4,3 | La flecha de plata sube de la bolsa al sillón y la etiqueta del precio se mece. **Exageración de imagen:** la bolsa se desinfla al soltar la plata | — |
| A5 | 6,8–8,9 | «lógica» 8,6 | Plano quieto de Cañete, con la bolsa vacía y el sillón | — |
| A6 | 8,9–11,7 | «esperaba» 9,8 · «y más» 11,5 | Junto a la bolsa vacía se traza una **bolsa punteada** del mismo tamaño (`ligero`). En «y más», crece un tercio | — |
| A7 | 11,7–13,3 | «abajo» 12,9 | Debajo del sillón, el **tronco empieza a bajar** y se detiene en el borde del cuadro: la promesa de lo que viene (`pesado`) | — |
| A8 | 13,3–15,2 | «Lima» 14,5 · «virrey» 14,9 | La cámara se abre: el sillón en Lima es el **piso de arriba** de la escalera. Cañete sale de cuadro | «virrey» |
| A9 | 15,2–17,2 | «rey de España» 16,4 | Sobre el sillón entra una **corona**, más chica y lejana: el virrey gobierna en su nombre | «en nombre del rey» |
| A10 | 17,2–20,3 | «provincia» 18,7 · «corregidor» 19,7 | El tronco **termina de bajar** (`pesado`, la cámara va con la punta). Se traza el contorno de la provincia y el corregidor se dibuja con su vara al pie | «corregidor» |
| A11 | 20,9–23,9 | «indio» 22,1 · «tributo» 24,1 | **Abajo de todo**, la fila de 7 hombres adultos se asienta de izquierda a derecha (`natural`, en cascada) | «tributo» |
| A12 | 23,9–26,2 | «cuatro» 24,7 · «año» 25,9 | De cada hombre sale una flecha de plata hacia el corregidor. La tasa se completa y es lo único nuevo en texto | «4 a 9 pesos al año» |
| A13 | 26,7–28,4 | «cobraba» 27,6 · «tributo» 28,2 | La vara del corregidor se levanta y las flechas **llegan a su mano** | — |
| A14 | 28,4–30,0 | «subir» 29,8 | Las flechas **siguen subiendo** por el tronco y la cámara se abre a la escalera entera: fila, corregidor, sillón, corona (`pesado`). Es el tablero que junta lo dicho | — |
| A15 | 30,0–31,3 | «libro» 30,9 | El **libro cerrado** se dibuja como rama lateral del corregidor, a su derecha, donde se abrirá en el golpe | — |
| A16 | 31,3–31,8 | «Pero» 31,8 | Quietud. Nada se mueve, y los rótulos de A10–A12 bajan a valor medio | — |
| A17 | 31,8–33,6 | «camino» 32,4 | Las flechas **se adelgazan** al pasar por el tronco: de la fila salen siete y a la corona llegan menos y más delgadas. Las que faltan se desvanecen en una sombra a media altura, sin marcar dónde (`ligero`). Sin rojo | — |
| A18 | 33,6–35,5 | «parte» 34,2 | Quieto sobre la escalera con el hueco: arriba llega menos de lo que sale abajo | — |
| — | ≈ 36,0 | «Y el cargo» | Sigue el beat 15 de V2: la etiqueta gemela cae sobre el corregidor | «en venta desde 1678» |

**Notas para el constructor:**

- **Rótulos:** como máximo uno nuevo por beat, salvo en A1, que trae dos. «virrey», «corregidor» y «tributo» son los tres
  conceptos, cada uno en el momento en que la voz lo dice.
  - Si se rompe el tope de 4 piezas con texto encendidas, «en nombre del rey» sale y la corona se lee sola.
- **Se exagera la imagen, no el dato:** la bolsa que se desinfla, la bolsa punteada que crece y las flechas que llegan flacas.
  - En pantalla no aparece ningún número inventado. Quiroz no dice cuánto se quedaban.
  - La bolsa punteada no lleva cifra.
- **No se anima:** monedas que caen, una pirámide que se arma sola, el viaje de Cañete como mapa (biblia, «No se anima»).

## 10. Lo que queda abierto

- **[VERIFICAR], fuera del guion:** el año exacto de la supresión de las encomiendas en el Perú, 1718 o 1720. Explica por qué la
  voz no dice «hasta el rey».
- **Excepciones que Dirección tiene que declarar con Karma:**
  - el contexto termina hacia los 26 s, y la serie pide antes de 12 s;
  - el short dura unos 75 s, y la biblia pide de 45 a 60 s.
- **La voz no se generó.** Con la toma nueva, hay que:
  - medir el tramo con su `palabras.json`;
  - anclar los beats a las palabras;
  - comprobar que la toma no acelere en el puente ni antes de «Pero». Los prototipos aceleraban en los remates.
