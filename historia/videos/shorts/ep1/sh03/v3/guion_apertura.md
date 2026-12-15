# sh03 · El sillón de 250 000 pesos · V3 · apertura nueva (silla GUION + RIGOR)

**Versión 3 (2026-12-12): vale la versión de Karma, en §8.** Lo que sigue hasta §7 es la versión 2.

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

## 1. El texto de la versión 2, superado por §8 (de «Perú, 1696» a «…con una parte»)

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

## 2. Duración estimada de la versión 2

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

## 8. Versión de Karma (versión 3, vigente)

**Esta es la apertura que vale.** Las secciones 1 a 7 y la 10 son de la versión 2 (commit 50a07e7) y quedan como registro. Karma
dictó la apertura el 2026-12-12. En el dictado se mezclan el guion y sus instrucciones; él mismo pidió cuidado con eso. Su parte,
palabra por palabra:

> «Perú, 1696. Un comerciante paga 250,000 pesos por ser virrey. Pagar por un cargo tenía su lógica. Quien lo compraba esperaba
> recuperar esa plata y más, cobrándole a los funcionarios de abajo. Ahí supongo que vamos a poner un espacio el narrador va a
> tomarse 1 o 2 segundos y explicamos. Arriba en Lima, el virrey gobernaba en nombre del rey de España. Un cargo que podía ser
> obtenido de muchas formas. Y en pantalla se muestran algunos casos, ¿no? Como que son pagos de favores, o son compras de
> títulos, u otras formas más turbias en las que los virreyes conseguían el título en el Perú. Luego continuamos. Debajo, en cada
> provincia mandaba un corregidor. Ahí explicamos qué hace el corregidor y continuamos. Al final, abajo de todo, cada indio varón
> adulto debía pagar un tributo y explicar por qué el tributo. Y decir después de 4 a 9 pesos al año. Después se dice el corregidor
> cobraba el tributo y esa plata tenía que subir hasta dónde. No se explica eso, hay que decirlo. Anotada en cuentas en un libro.
> Pero en el camino alguien se quedaba con una parte. [...] ese debería ser el guión. Explicarse más en algunos puntitos. Y ya
> supongo que en la narración vamos a tomar en consideración más la emoción y los tiempos. Para eso se va a tener que usar el skill
> de audiovisión 1 y 2.»

Skills de esta vuelta: `audiovision` y `audiovision-2`, invocados con la herramienta Skill. `taller-de-mairena` y
`escribidor-escribano` siguen cargados de la vuelta anterior, en esta misma sesión, y se aplicaron otra vez (8.4 y 8.5).

### 8.1 El texto, sin marcas

Las frases de Karma son la base. Lo que va en **negrita** es nuevo: llena los huecos que él marcó.

> Perú, mil seiscientos noventa y seis. Un comerciante paga doscientos cincuenta mil pesos por ser virrey. Pagar por ese cargo
> tenía su lógica. Quien lo compraba esperaba recuperar esa plata, y más, cobrándoles a los funcionarios de abajo. *(pausa de
> 1,5 s)*
>
> Arriba, en Lima, el virrey gobernaba en nombre del rey de España. Era un cargo que se podía conseguir de más de una forma.
> *(pausa de 1,5 s; en pantalla, dos fichas: «Comprado a la Corona» y «Premio por servir al rey»)*
>
> Debajo, en cada provincia, mandaba un corregidor. **Era la autoridad del rey en su provincia: hacía de juez, castigaba y podía
> desterrar.** Y abajo de todo, cada indio varón adulto debía pagar un tributo. **Era lo que el rey les exigía a los indios, el
> pueblo vencido en la conquista:** de cuatro a nueve pesos al año. El corregidor cobraba el tributo, y esa plata tenía que subir
> **hasta las cajas reales, el tesoro del rey.** Iba anotada en las cuentas de un libro. *(pausa de 0,8 s)* Pero en el camino,
> alguien se quedaba con una parte.

Empalme, igual que en la versión 2: «Y el cargo de corregidor también se vendía. El corregidor cobraba incluso a los que la ley
eximía.» De ahí al final, V1 sin cambios; el golpe y su silencio C1 no se tocan. El texto con las marcas de tono, pausa, música y
efectos está en `voz_trabajo.txt` y se explica en 8.6.

### 8.2 Los huecos que marcó Karma, con su fuente

| Hueco | Qué se puso | Fuente |
|---|---|---|
| a) El respiro después del puente | `[PAUSA 1.5]` tras «…los funcionarios de abajo» | Karma: «el narrador va a tomarse 1 o 2 segundos». Se eligió 1,5 s porque `scripts/narracion.py` garantiza con el aire de la toma toda pausa de 1,4 s o más (`RESPIRO = 1.4`); una de 1 s podía perderse |
| b) Las formas de conseguir el cargo de virrey | **En pantalla, dos fichas:** «Comprado a la Corona · el conde de Cañete, década de 1690» y «Premio por servir al rey · Castelldosrius, 1702» | **Compra:** «En la década de 1690 hubo por lo menos dos virreyes, uno del Perú y otro de México, que compraron sus altísimos puestos mediante un contrato privado con la Corona española» (Q p. 71). **Premio por favores:** a Castelldosrius, «el respaldo incondicional que […] diera a la causa borbónica como embajador español en la corte de Luis XIV le ganó como recompensa, en 1702, el cargo de virrey» (Q p. 94). **«Formas más turbias»: no van.** Quiroz documenta sobornos y regalos que los virreyes **recibían** (pp. 71-72, 76, 101), no sobornos para **conseguir** el virreinato. Tampoco hay un tercer caso documentado de cómo se obtuvo el cargo; los virreyes que eran obispos (Ladrón de Guevara, p. 95; Morcillo, p. 96) dicen quién era, no cómo lo consiguió |
| c) Qué hacía el corregidor | «Era la autoridad del rey en su provincia: hacía de juez, castigaba y podía desterrar.» Que cobraba el tributo lo dice la cadena, dos frases después | **Del rey:** corregidores «nombrados […] por el rey» (Q p. 76). **Juez:** en la nómina de salarios de la Caja Real de Lima figura el cargo de «Corregidor y justicia mayor de Ica» (Seminario 2016, cuadro de funcionarios provinciales, folio 429, que toma la lista de Luque 2011). **Castigaba y desterraba:** en Laicacota, «el corregidor local, Andrés Flores, primero intentó contener la situación dando rienda suelta al castigo y al destierro» (Q p. 105). **Cobraba el tributo:** Q p. 67. Seminario (folio 159, n. 3) lo llama un funcionario público, «similares a los sheriffs ingleses»; no se usa en la voz, pero confirma el papel |
| d) Qué era el tributo y por qué existía | «Era lo que el rey les exigía a los indios, el pueblo vencido en la conquista: de cuatro a nueve pesos al año.» | **Del rey:** en las cuentas de las cajas reales, el ramo «Tributos reales» es el «tributo de indios bajo el control del rey» (Seminario 2016, folio 83, tabla de ingresos); «los intereses del Rey se veían afectados con la pérdida del tributo indígena» (Q p. 69). **Pueblo vencido:** la primera generación de virreyes premió con «encomiendas y cargos» a los españoles que enfrentaron «a millones de indios vencidos» (Q p. 75). **Monto y quiénes:** «Los indios varones adultos debían pagar un tributo anual de entre cuatro y nueve pesos» (Q p. 67). **Cautela:** la voz pone «el pueblo vencido» como aposición y no como causa («por ser vencidos»). La causa jurídica, el vasallaje, sale de memoria y no tiene página en nuestras fuentes; no se dice |
| e) Hasta dónde subía la plata | «hasta las cajas reales, el tesoro del rey» | Los corregidores «retrasaban por años el pago debido a las cajas reales» (Q p. 68). «Los corregidores de indios entregaban el grueso de la recaudación del tributo indígena cuando dejaban su cargo» a la caja de Lima (Seminario 2016, folio 81, citando a Andrien 2011). «Real tesoro» y «reales cajas» van juntos en Q p. 76. **Encomiendas:** en 1696 todavía había encomiendas, y una parte del tributo de esos indios iba al encomendero; al rey le tocaba su parte, las «tercias de encomiendas» (Seminario, folio 83). La frase no contradice eso: no dice que **todo** el tributo fuera del rey, sino que la plata que cobraba el corregidor tenía que llegar a las cajas reales, que es lo que dice Q p. 68. Por eso se dice «cajas reales» y no «hasta el rey». El [VERIFICAR] del año de la supresión (1718 o 1720) sigue abierto y no toca esta frase |
| f) «Anotada en cuentas en un libro» | «Iba anotada en las cuentas de un libro.» | Los corregidores «reportaban oficialmente» un número de tributarios (Q p. 68), y las cajas cerraban «sus libros» (Seminario, folio 81). Prepara el libro de la doble cuenta del golpe |
| g) «cobrándole a los funcionarios de abajo» | **Va casi tal cual**, con dos ajustes: «Pagar por **ese** cargo» y «cobrándo**les**» | Ver 8.3 |

### 8.3 Rigor de «cobrándole a los funcionarios de abajo»

**Es defendible como regla del sistema, siempre que hable del virrey.** Quiroz documenta, para los virreyes del Perú:

- el gravamen: «Para su beneficio privado, los virreyes imponían un gravamen obligatorio a quienes ya habían sido nombrados
  corregidores por el rey», y «todo funcionario, ya fuera de alto o de bajo rango, el clero inclusive, estaba obligado a entregarle
  obsequios para ganarse así el favor del virrey» (p. 76, según Machado de Chaves, que generaliza sobre los virreyes hasta 1747);
- los regalos o dádivas «a las más altas autoridades responsables de asignar cargos interinos» (p. 71);
- los sobornos: «Varios virreyes participaron del cohecho al recibir sobornos abierta o encubiertamente por conceder cargos
  vacantes» (p. 72);
- un caso cercano a 1696: Castelldosrius (1707-1710) cobraba «por el nombramiento de corregidores interinos» (p. 95).

**El ajuste mínimo: «Pagar por un cargo» pasa a «Pagar por ese cargo».** Con «un cargo», la frase habla de cualquier cargo
comprado, y el corregidor también compraba el suyo, pero lo recuperaba cobrándoles a los indios, no a funcionarios. Con «ese»,
el sujeto es el cargo de virrey, que es el que sí cobraba a los funcionarios de abajo. Además deja armada la cascada que sigue: el
virrey les cobra a los funcionarios y el corregidor les cobra a los indios.

**Lo que sigue siendo inferencia.** Que «quien lo compraba esperaba» recuperar la plata es la expectativa general, no algo dicho
de Cañete [INF] (apoyos de la versión 2: pp. 68, 70, 78, 94, 103). Que la manera de recuperarla fuera cobrar a los funcionarios
está documentado como práctica de los virreyes (pp. 71-72, 76, 95), pero no como plan de Cañete, que murió antes de llegar a Lima.

**La segunda corrección es de norma:** «cobrándole a los funcionarios» pasa a «cobrándoles», porque «le» y «les» concuerdan con el
complemento («los funcionarios»). Es una falta en la escala 5 del Escribano.

### 8.4 Taller de Mairena, sobre el dictado

El taller no reinventa: Karma ya tomó las cinco decisiones. Se escribieron para comprobar que los huecos las sirven.

1. **Ángulo:** el cargo se compra arriba y se cobra abajo, y ahora en cascada. El virrey les cobra a los funcionarios, el corregidor
   a los indios, y la plata que sube llega flaca.
2. **Escena:** la escalera de tinta del plan de V2, con el sillón y la corona arriba, la vara en el medio y la fila abajo.
3. **Dato que se pesa:** 250 000 pesos arriba contra 4 a 9 pesos abajo. Es la misma unidad en los dos extremos de la escalera.
4. **Giro:** «Pero en el camino». Va después de la pausa de 0,8 s, para que se oiga como cambio de dirección.
5. **Cierre:** «una parte». Deja la pregunta de quién y cuánto, que responde el golpe de la doble cuenta.

**Herramientas que usan los huecos:**
- **El retorno con cambio:** «cobrándoles a los funcionarios de abajo» vuelve como «El corregidor cobraba el tributo», un piso más
  abajo.
- **El rey:** es el término que repite cada piso: «en nombre del rey», «autoridad del rey», «lo que el rey les exigía», «tesoro del
  rey». Se repite igual, como pide `historia/CLAUDE.md` §8, y en pantalla es la corona.
- **El verbo del cuerpo:** «juez, castigaba, desterrar», en lugar de «administraba».

**Las cuatro pruebas:**
- **Folleto:** las frases del corregidor y del tributo no sirven para otro tema, porque traen el rey, la provincia, el pueblo
  vencido y los pesos.
- **Imagen:** cada concepto tiene la suya: la corona, la vara, la fila y el libro.
- **Cierre tapado:** sin «una parte», el párrafo queda pidiendo qué pasaba en el camino.
- **Corte:** cada pausa larga entrega algo; la de 1,5 s después del virrey entrega las fichas.

### 8.5 Escribidor Escribano: lo que cambió de las palabras de Karma, y por qué

| # | Karma | Queda | Escala y porqué |
|---|---|---|---|
| K1 | «250,000 pesos» | En la voz, «doscientos cincuenta mil pesos»; en pantalla, «250 000» | 5, norma: los miles se separan con espacio, nunca con coma. La voz va en letras para ElevenLabs |
| K2 | «Pagar por un cargo» | «Pagar por ese cargo» | 1, verdad: ata «los funcionarios de abajo» al virrey, que es donde está documentado (8.3) |
| K3 | «esa plata y más, cobrándole» | «esa plata, y más, cobrándoles» | 5, puntuación: «y más» es un inciso y se cierra con dos comas. 5, falta: «le» concuerda en plural con «los funcionarios» |
| K4 | «Arriba en Lima, el virrey» | «Arriba, en Lima, el virrey» | 5, puntuación: el inciso se abre y se cierra |
| K5 | «Un cargo que podía ser obtenido de muchas formas.» | «Era un cargo que se podía conseguir de más de una forma.» | 1, verdad: Quiroz documenta dos formas para virreyes del Perú (compra, p. 71; premio, p. 94); «muchas» no se sostiene. Ley 1: la frase de Karma no tenía verbo principal. 5, palabra de todos los días: «conseguir» en lugar de la pasiva «ser obtenido» |
| K6 | «Debajo, en cada provincia mandaba» | «Debajo, en cada provincia, mandaba» | 5, puntuación: se cierra el marco antepuesto. Conserva el paralelismo «Arriba, en Lima, / Debajo, en cada provincia,» (compás, §9.5) |
| K7 | «Al final, abajo de todo» | «Y abajo de todo» | 5, relleno: «al final» repite lo que dice «abajo de todo», y en el oído suena a «al final de la historia». La «y» remata la serie de tres pisos (Arriba / Debajo / Y abajo de todo; la serie que remata, §9.5) |
| K8 | «debía pagar un tributo y explicar por qué … Y decir después de 4 a 9 pesos al año» | «debía pagar un tributo. Era lo que el rey les exigía a los indios, el pueblo vencido en la conquista: de cuatro a nueve pesos al año.» | Hueco d). El monto va al final, después de los dos puntos, en el orden que pidió Karma, y no queda como frase suelta sin verbo (ley 1). 23 palabras, bajo el tope de 25 |
| K9 | «el corregidor cobraba el tributo y esa plata tenía que subir hasta dónde» | «El corregidor cobraba el tributo, y esa plata tenía que subir hasta las cajas reales, el tesoro del rey.» | Hueco e). Coma ante «y» porque une dos oraciones con sujetos distintos. La aposición «el tesoro del rey» explica qué son las cajas reales |
| K10 | «Anotada en cuentas en un libro.» | «Iba anotada en las cuentas de un libro.» | Ley 1: sin verbo no es oración. 9.5, sirrema: «en cuentas en un libro» encadena dos «en» y tropieza; «las cuentas de un libro» se lee de corrido |
| K11 | «Pero en el camino alguien» | «Pero en el camino, alguien» | 5, puntuación: se cierra el complemento antepuesto |

**Verdad (escala 1):** cada dato nuevo tiene su página en 8.2. No entra ninguna forma de conseguir el virreinato que no esté
documentada, ni «hasta el rey».

**Ritmo (escala 4, §9.5):**
- **Fila de largos:** 6 · 10 · 7 · 15 | 12 · 12 | 7 · 14 · 12 · 23 · 19 · 8 | 10.
- **La más larga** (23) es la del tributo, donde va la explicación. Ninguna pasa de 25.
- **Las cortas** van en los giros: «Pagar por ese cargo tenía su lógica» (7) abre el puente, «Iba anotada en las cuentas de un
  libro» (8) cierra la cadena antes de «Pero».
- **El mínimo de 10 palabras no se aplica:** es un guion para el oído, y manda `historia/CLAUDE.md` §8 (frases de 25 palabras como
  máximo).
- **Figuras:** lineal · lineal · lineal · gerundio · marco · relativa · marco · dos puntos · lineal · dos puntos · aposición ·
  lineal · marco. No hay tres iguales seguidas.

**Lista negra:** se buscó en todo `voz_trabajo.txt`. La única coincidencia es «viaje», en «Murió en el viaje», frase literal de V1.

### 8.6 Emoción y tiempos: las marcas de `voz_trabajo.txt`

**Convención de marcas:**
- `[calm]`, `[serious]`, `[thoughtful]`: etiquetas de tono de `eleven_v4`. Las dos primeras ya iban en V1.
- `[PAUSA n]`: pausa en segundos, la convención de `docs/RUTINA_ELEVENLABS.md`.
- `{MÚSICA: …}` y `{SFX: …}`: notas para el montaje. **No se le mandan a ElevenLabs.**

**Antes de generar la voz** hay que quitar las llaves y convertir cada `[PAUSA n]` en un corte de la toma, o en una pausa real.
`scripts/narracion.py` no lee esas marcas hoy; ver 11.

| Dónde | Marca | Por qué (skill) |
|---|---|---|
| Inicio | `{MÚSICA: bajo, sin pulso marcado}` `[calm] [serious]` | Las etiquetas son las de V1. La música bajo la voz compite más por actividad (ritmo, melodía) que por volumen, así que va sin pulso marcado (audiovision-2, BF28). |
| «noventa y seis» | `{SFX: tic}` | Es el tic de V1 (bloque 1 b, c 29). Primer punto de sincronización, leve (audiovision, cap. 3). |
| «pesos» | `{SFX: bolsa que se vacía, sorda}` | Es el indicio que le da peso y materia a la bolsa que se desinfla (audiovision, cap. 5, rendering). Va sordo y no como golpe: los encuentros fuertes se reservan para el golpe (audiovision H15; audiovision-2 H14). |
| Puente | `[thoughtful]` | El puente es una inferencia: tiene que sonar a razonamiento y no a acusación. Es la misma cautela del rigor llevada al tono. |
| Tras «de abajo» | `[PAUSA 1.5]` y `{MÚSICA: sube a presente, sin cadencia}` | La pausa la pidió Karma. En ella la música sube sin cerrar: pocos segundos deciden si algo se siente cierre o suspensión (audiovision-2, BF32), y aquí el párrafo sigue. La imagen ocupa el respiro con el tronco que baja (A7): «recorrer» (`historia/CLAUDE.md` §4). |
| Virrey | `[calm]` | Es la parte que explica. La palabra conduce la imagen (palabra-texto, audiovision cap. 9), así que la voz va pareja y clara. |
| Tras «una forma» | `[PAUSA 1.5]`, `{SFX: dos fichas que se clavan}`, `{MÚSICA: presente y quieta}` | Las fichas se leen sin voz encima, para que la voz no compita con el texto (verbocentrismo, audiovision cap. 1). Hay un sonido por ficha y no uno por palabra, para evitar el mickey-mousing (audiovision cap. 5). |
| Corregidor y tributo | `[serious]` | «El pueblo vencido» pide respeto: va sin dramatizar, la gravedad sale del dato. La música queda baja y sin acentos en «juez, castigaba, desterrar»: si todo recibe acento, nada destaca (audiovision §3, paso 4). |
| «tesoro del rey» | `[calm]` y `{SFX: brillo continuo que sube y llega con «rey»}` | Un sonido continuo que sube vectoriza hacia una llegada (audiovision cap. 1, vectorización) y acompaña a las flechas que suben (A14). |
| «libro» | `{SFX: pluma sobre papel}` | Indicio materializador del libro (audiovision cap. 5). El libro vuelve en el golpe de la doble cuenta: el sonido prepara ese retorno. |
| Antes de «Pero» | `[PAUSA 0.8]` y `{MÚSICA: se retira el pulso; queda una nota tenida}` | Es una suspensión y no un silencio. Retirar algo ya establecido produce ausencia (audiovision H10, cap. 6), y el silencio deliberado del short queda intacto para el golpe, donde pesa más si antes no se gastó (audiovision H15; regla del canal §6). |
| «Pero en el camino» | `[serious]` y `{SFX: el brillo se adelgaza; sin golpe}` | El sonido adelgaza con la imagen de las flechas flacas, por textura y sin un acento (audiovision cap. 6, transensorialidad). Sin rojo y sin golpe, porque el golpe es de la doble cuenta. |

**Las etiquetas de tono son hipótesis.** Hay que oírlas en la toma. Los prototipos aceleraban en los remates: si `[thoughtful]`
acelera el puente o la pausa de 0,8 s se pierde, se corta la toma ahí (una toma por escena, con cortes donde el guion pide pausa
larga; `historia/CLAUDE.md` §1.1·1).

### 8.7 Duración estimada (sin voz, no medida)

| Método | Tramo, de «Perú, 1696» a «…una parte» |
|---|---|
| Palabras al ritmo de V1 (148 palabras de Scribe ÷ 2,68 + 0,12) | 55,3 s; con las pausas largas por encima de la normal, unos **57,5 s** |
| Sílabas al ritmo de habla de V1 (6,57 síl/s), con las pausas marcadas | **53,9 s** |

**El tramo dura entre 54 y 58 s.** Pasa de lejos los 30–35 s aceptados, porque Karma pidió explicar más y pidió las pausas.

**El short entero:**

| Tramo | Duración |
|---|---|
| Apertura de Karma | 54–58 s |
| Empalme | unos 1,5 s |
| De «Y ese cargo» al final, en V1 | 38,0 s |
| **Total** | **unos 93–97 s** |

La biblia pide de 45 a 60 s: el short dura más de un minuto y medio. El contexto termina hacia los 54 s, y la serie pide antes de
los 12 s. **Las dos excepciones las decide Karma con Dirección.**

Si hay que recortar sin tocar sus frases, se pueden quitar dos cosas:
- la frase «Era un cargo que se podía conseguir de más de una forma» con su pausa, dejando las fichas sobre la frase del virrey
  (unos 4,5 s);
- la explicación del tributo, dejando solo el monto (unos 4 s).

### 8.8 Beats visuales nuevos (resumen para el constructor)

Los beats A0 a A7 de §10 siguen igual, hasta unos 14,3 s. A partir de ahí, los tiempos son estimados:

| Seg. | Ancla | Qué pasa | Rótulo |
|---|---|---|---|
| 14,3–15,8 | (pausa 1,5 s) | El tronco baja y se detiene en el borde (A7, alargado) | — |
| 15,8–19,2 | «virrey» · «rey de España» | El piso de arriba y la corona (A8–A9) | «virrey» |
| 19,7–24,2 | «más de una forma» + pausa | Dos fichas del expediente, clavadas junto al sillón | «Comprado a la Corona · el conde de Cañete, década de 1690» · «Premio por servir al rey · Castelldosrius, 1702» |
| 24,2–31,3 | «corregidor» · «juez» | Baja el tronco, la provincia y el corregidor con su vara (A10). Las fichas bajan a valor medio | «corregidor» |
| 31,9–41,7 | «tributo» · «vencido» · «cuatro» | La fila de hombres adultos y sus flechas (A11–A12) | «tributo», «4 a 9 pesos al año» |
| 42,2–47,7 | «cobraba» · «cajas reales» | Las flechas llegan a la vara y suben por el tronco hasta un cofre bajo la corona (A13–A14) | «cajas reales» |
| 48,2–50,4 | «libro» | El libro cerrado, a la derecha del corregidor (A15) | — |
| 50,4–51,2 | (pausa 0,8 s) | Quietud (A16) | — |
| 51,2–53,9 | «camino» · «parte» | Las flechas se adelgazan (A17–A18) | — |
| ≈ 54,4 | «Y el cargo» | Beat 15 de V2 | «en venta desde 1678» |

**Tope de pantalla:** en el beat de las fichas puede haber 4 piezas con texto encendidas («virrey», «en nombre del rey» y las dos
fichas). Si se pasa del tope, «en nombre del rey» sale y la corona se lee sola.

## 9. Qué cambió en la versión 2 y por qué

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

## 10. Beats visuales del tramo nuevo (versión 2; base de 8.8)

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

## 11. Lo que queda abierto

- **[VERIFICAR], fuera del guion:** el año exacto de la supresión de las encomiendas en el Perú, 1718 o 1720. Explica por qué la
  voz dice «cajas reales» y no «hasta el rey».
- **Sin página en nuestras fuentes, y por eso fuera de la voz:**
  - la causa jurídica del tributo (el vasallaje);
  - cualquier soborno para *conseguir* el virreinato.
- **Excepciones que Karma y Dirección tienen que declarar** (versión de Karma, §8.7):
  - el contexto termina hacia los 54 s, y la serie pide antes de 12 s;
  - el short dura unos 93–97 s, y la biblia pide de 45 a 60 s.
- **Marcas de `voz_trabajo.txt`:** hoy `scripts/narracion.py` no convierte `[PAUSA n]` ni quita las llaves `{…}`.
  - Antes de generar, hay que pasar el texto limpio, cortando la toma en las pausas.
  - Las notas de música y efectos van al spotting del short.
- **La voz no se generó.** Con la toma nueva, hay que:
  - medir el tramo con su `palabras.json`;
  - anclar los beats a las palabras;
  - comprobar que la toma no acelere en el puente ni antes de «Pero». Los prototipos aceleraban en los remates.
  - oír si `[thoughtful]` funciona en `eleven_v4`.

## 12. Ajuste de Karma al final de la apertura (2026-12-12)

Karma pidió que la apertura termine así: «y esa plata tenía que subir hasta las cajas reales, el tesoro del rey, e iba anotado en
las cuentas de un libro. Pero en el camino alguien se quedaba con una parte.»

- Aplicado en `voz_trabajo.txt`: las dos oraciones («…el tesoro del rey. Iba anotada…») quedan en una sola, unida con «e iba».
- «anotado» se escribe «anotada», porque concuerda con «esa plata».
- La oración completa («El corregidor cobraba el tributo, y esa plata… de un libro.») tiene 27 palabras, dos más que el tope de 25
  del canal. Se deja así porque es la redacción pedida por Karma; queda anotado para oír si la toma se apura.
- Se mantiene la coma de «en el camino, alguien», porque cierra el marco.
- Sin respuesta todavía sobre la duración ni sobre «el pueblo vencido en la conquista». La voz no se genera.
