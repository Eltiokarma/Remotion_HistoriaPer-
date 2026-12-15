# Notas de Sonido (voz y escucha) · V0-episodio (Ep. 1 · segunda parte, 1758–1821)

**Fecha:** 15-XII-2026. **Revisa:** `guion-p2-v1.md` (sin voz, sin commit; base del repositorio `52851bba`). **No edita el guion.**

- **Skills cargados** (con la herramienta Skill, al empezar): `audiovision`, `direccion-historia`, `taller-de-mairena`.
- **Frases textuales:**
  - `audiovision` §3, punto 8: «Suele construirse haciendo oír algo tenue (gota, crujido) o retirando un sonido ya establecido. El audio a cero puede sentirse como corte técnico.»
  - `audiovision` §2: «Describe antes de explicar.»
  - `direccion-historia` §2.6: «Prueba obligatoria: léelo en voz alta antes de grabar. Donde te trabas, reescribe.»
  - `taller-de-mairena` §3, «El sonido»: «No se buscan: se escuchan al releer y se corrigen si estorban.»
- **Leído además:** `sonido.md`, `direccion.md`, `texto_tarjetas.md`, `estructura.md`, `decision_direccion_general.md` (V0 de esta parte); las cinco `revision_gerson_2026-12-05*.md`; el final y la costura de `007-ep1-primera-parte/guion-v1.md` y su `notas_sonido.md`; `historia/CLAUDE.md` §6 y §8; `FLUJO_LARGOS.md` §5–§6.

## Lo que sí y lo que no hice

**No oí nada.** No hay voz de Gerson ni TTS de esta versión. Mi «lectura en voz alta» es **estimación de agente**: leí cada frase marcando respiraciones, consonantes repetidas y dónde cae el acento, a 150 palabras por minuto (2,5 palabras por segundo, el estándar de `direccion-historia` §2.6, **no medido en la voz de Gerson**, que suele ir más rápida). Los conteos (palabras por tramo, pausas, apariciones) son **medidos con script sobre el bloque VO**; lo que depende de oír queda como «sin oír». Un agente nunca cuenta como persona (`FLUJO_LARGOS.md` §6). El motor, la música y los efectos no se tocan aquí: eso lo decide `sonido.md`.

**Duración (medida sobre el texto, estimada en voz):** 2564 palabras ≈ 17,1 min a 150 palabras/min, más 116,5 s de pausas (incluye los 5 s de silencio) = **≈ 19,0 min**; la estimación de Dirección es 19:40. Sin medir con voz.

---

## 1. Notas numeradas

Prioridad por `direccion-historia` §0 (verdad > emoción > historia > ritmo > imagen > adorno).

| # | Dónde | Qué pasa → qué propongo (ya redactado) | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado |
|---|---|---|---|---|---|---|
| **S1** | s01, de 0:00 a la pregunta | **La pregunta cae sobre el borde de los 15 s.** Las dos primeras oraciones suman 32 palabras (12,8 s) más 0,4 s y 0,8 s de pausa = **14,0 s** antes de «¿Hasta qué nivel…?». `sonido.md` §5 entra la voz a 1,0 s: la pregunta empieza a los **15,0 s** y termina a los 19 s (11 palabras = 4,4 s). La regla es «abrir en los primeros 15 segundos» (`historia/CLAUDE.md` §7; Dirección: «suena a los ~11 s», que contaba menos pausas). **Propongo (los tres, en este orden de costo):** (a) entrada de voz a **0,6 s**, no 1,0 s (el pedal y el viento ya están desde el cuadro 0); (b) pausas de 0,4 s y 0,8 s a **0,3 s y 0,6 s**; (c) «Nueve años antes, este marino…» → «Nueve años antes, el marino había denunciado…» y, si hace falta, quitar «Antonio de» en esta primera mención (el nombre completo va en pantalla). Con (a)+(b): 0,6 + 12,8 + 0,3 + 0,6 = **14,3 s**; con (c) cae a ≈ 13,9 s. Se mide con la voz. | Dirección, Texto, Constructor | ritmo | **Sí en V2 si pasa de 15 s con voz real** (`historia/CLAUDE.md` §13: «pregunta central se abre en los primeros 15 s»). Hoy avisa | medido (palabras) + razonado (velocidad) |
| **S2** | Frases que traban (lista abajo, §2) | Ocho frases con sujeto lejano, incisos o inversión. Propuestas ya redactadas en §2. | Texto, Escribano | ritmo | no. `direccion-historia` §2.6 (prueba de voz alta) | observado en el texto, sin oír |
| **S3** | s02, s07, s08, s10, s11, s12, s13, s14, s15, s16, s17 | **Tramos largos sin pausa de párrafo:** 11 de 18 escenas pasan de 25 s de voz seguidos sin una pausa ≥ 1 s (`historia/CLAUDE.md` §8). Hay párrafos que cierran en 0,5 s y 0,8 s. Tabla en §3. **Propongo** subir a **1,0 s** las pausas de cierre de párrafo marcadas en §3 (14 sitios; +0,2 a +0,5 s cada uno: ≈ +5 s en total), y en s16 y s17 una pausa de 1,0 s adicional donde dice §3. No cambia ninguna palabra. | Texto, Sonido, Constructor | ritmo | **Sí (Enseñar y `historia/CLAUDE.md` §8, semáforo `ENSENAR`)** si la escaleta lo marca en rojo; hoy avisa | medido (script) |
| **S4** | s14, última palabra antes del silencio | El guion dice «…dejó sepultados a unos doscientos **operarios**. [SILENCIO 3s]». `sonido.md` §3.1 planea cortar en «la última sílaba de **doscientos**». No coinciden: la cifra no es la última palabra. Además `sonido.md` dice 2,5 s y el guion 3 s. **Propongo** (también en Dirección D10): terminar la oración en la cifra («…dejó sepultados a operarios de la mina: unos doscientos.») y `[SILENCIO 2,5s]`. Así rima con la s01, donde la oración termina «…unos doscientos.» (misma cadencia que cae, distinta consecuencia). Decide Dirección general. | Texto, Dirección, Sonido | emoción | no | razonado |
| **S5** | s07, silencio y cita | (a) El guion dice `[SILENCIO 2s]`; Gerson confirmó 2,35 s en el Ep. 1 (`historia/CLAUDE.md` §6, «está dramático»): **volver a 2,35 s** (Dirección D2). (b) La cita de Quiroz se corta a media frase con `[PAUSA 0,5s]` («…altas autoridades coloniales, [PAUSA 0,5s] y perdió»): para una toma única, la voz tiene que **bajar** en «y perdió» y no subir en la coma. Escribir en la nota de dirección de voz: «“y perdió”: tres palabras más bajas que la frase; la última cae; sin `[sad]` en la cita entera, solo en esas tres palabras». (c) El silencio sigue a la última palabra con la **cadencia de cierre afirmativo** (V5). | Sonido (toma), Constructor | emoción | no. (a) es G18 | observado + razonado |
| **S6** | Todas las escenas menos la s01 | **«Entonces,» abre el último párrafo de 17 de las 18 escenas.** Con la voz de Gerson (con aire y distinto largo de frase) suena a coletilla. Además «**Según**» 21 veces y «**es decir**» 4: definiciones intercaladas con el mismo tono. (a) Dejar «Entonces,» solo en el cierre de cada acto (s03, s07, s09, s13, s16, s17) y quitar o cambiar los demás (Dirección D9). (b) «Según X» se tolera mientras cambie el sujeto; los dos «Según Quiroz» seguidos de s08 pueden ser «En palabras de Quiroz». | Texto, Dirección | ritmo | no (Enseñar puede apelar: `historia/CLAUDE.md` §8) | medido |
| **S7** | s10, «Río de la Plata» seguido de «su plata» | **Homófono:** «…nuevo virreinato del **Río de la Plata**, con capital en Buenos Aires» y, dos oraciones después, «el Perú perdió de un plumazo dos tercios de **su plata**». Al oído, «la Plata»/«la plata» se confunden, y la pantalla dice que no se rotula «La Plata» a secas. **Propongo:** «…pasaron a un nuevo virreinato, con capital en Buenos Aires.» (el nombre queda en pantalla, `1776 · VIRREINATO DEL RÍO DE LA PLATA`) y «…dos tercios de su producción de plata». | Texto, Pantalla | verdad (que se entienda) | no | observado |
| **S8** | s01 – s17, «Juan» | **Dos «Juan» distintos:** «Ulloa y Juan» (s02, s18) es Jorge Juan; «Juan de Alasta» (s07). Con la A de Alasta, Amat, Areche, Avilés y Abascal, **cinco nombres con A inicial** en 8 minutos. **Propongo:** «Jorge Juan» **siempre** completo en la voz (s02, s18, y s11 si vuelve), y cuando entra Alasta decir «un partidario de Ulloa, Juan de Alasta». Anotar Avilés/Abascal en el glosario con su cargo en la primera mención (ya lo hace s16). | Texto, Constructor (glosario) | verdad (se entienda quién es) | no | medido (conteo de «Juan») |
| **S9** | s04, s02, s16, s17 (números) | **Números que se oyen mal** (tabla en §4). Lo más urgente: s04 «cuatro mil seiscientos» y «seis mil setecientos» (dos cantidades casi iguales en 2 oraciones); s16 con siete años en 90 s; s17 con **tres sistemas de números** (millones, décimos, pesos por trabajador) en 45 s. | Texto, Enseñar | verdad | no (Enseñar avisa: ≤ 6 datos por minuto) | medido |
| **S10** | s14, última oración | «Entonces, un peligro que Ulloa había denunciado terminó, veintidós años después de su partida, en la tragedia que, según un minero viejo, todos esperaban.» Tres incisos, 24 palabras, sujeto («un peligro») separado de «terminó» por la fecha. Es la oración con más riesgo de toda la parte: va después del silencio, con la voz ya baja. **Propongo** (la misma de Dirección D10): «Entonces, veintidós años después de que Ulloa dejara la mina, se cayó la parte que él había denunciado, como todos decían.» (21 palabras, un solo sujeto). | Texto | emoción | no | observado |
| **S11** | Costura P1 → P2 | (a) **«Ocho años» (cierre de P1) y «nueve años» (inicio de P2) en 15 s**: se oye como un error aunque no lo es (1757 nombrado, 1758 mando). (b) P1 termina con la cadencia de «Ahora le tocaba corregir a él.» (6 palabras, cae); P2 empieza con otra fecha y otro nombre: la rima de «corregir» (`sonido.md` §5) funciona si el oyente la oye **tres veces** y el tono de la primera frase de P2 queda a ≤ 2 semitonos del de la última de P1 (V4). (c) Con la entrada de voz a 0,6 s (S1) el pedal en mi suena **0,6 s antes de la voz**: quien llega de P1 oye el pedal que ya conocía. (d) Quien ve P2 sola oye «Huancavelica, mil setecientos cincuenta y ocho» sin contexto; `sonido.md` lo cubre. **Propongo** (en Dirección D14): P1 «Nueve años después, a uno de ellos le dieron el mando…» y P2 abre con la versión A de `direccion.md`. | Texto P1 y P2, Sonido, Dirección general | ritmo | no (costura: Dirección general decide) | razonado |
| **S12** | s13, s15 (referente) | «llamaron a Escobedo» (s15) sin haberlo oído antes: el oído no puede volver a la pantalla. Ver Dirección D4. | Texto, Escribano | historia | **Sí (Escribano, FLUJO §6: referente roto)**; aviso | medido |
| **S13** | s12, s13, s17, s16, s08, s03 (citas) | **Ocho citas en voz** («purgatorio…», «y perdió» del bastión, «prominente ineficacia», «incorruptibilidad», «la misma autoridad despótica», «claras falencias… venalidad», «heredaron la influencia…», «la corrupción profundamente arraigada venció»). En la voz **no se oyen las comillas**: solo tres están anunciadas («Quiroz lo resume así»). **Propongo** anunciar las demás con una cuña corta que la toma pueda sostener: «en sus palabras:», «Quiroz escribe:». Ej. s13: «…los intendentes empezaron a asumir, en palabras de Quiroz, “la misma autoridad despótica que los corregidores”.» | Texto, Escribano | verdad (la cita se oye como cita) | no (`historia/CLAUDE.md` §1.1·2: una cita se distingue; con voz se distingue con el verbo) | observado |
| **S14** | s17, primer párrafo (4 oraciones, 71 palabras) | **La lista de cuatro partidas se oye mal:** «Sumó cuatro partidas: el premio, que era lo que…, y lo que sacaban los cargos… Las otras dos eran…». El oído cree que «y lo que sacaban los cargos» sigue definiendo el premio. **Propongo** con ordinales: «Sumó cuatro partidas. [PAUSA 0,3s] La primera, el premio: lo que el virrey cobraba ilegalmente. [PAUSA 0,3s] La segunda, lo que sacaban los cargos que se compraban. [PAUSA 0,5s] La tercera, las deudas sin cobrar. [PAUSA 0,3s] La cuarta, los impuestos que el contrabando dejaba de pagar. [PAUSA 0,5s] Y Quiroz avisa que su cálculo es provisional y conservador, es decir, hecho por lo bajo. [PAUSA 1,2s]». (+9 palabras; rompe el tramo de 28 s) | Texto | ritmo | no | observado |

---

## 2. Lectura en voz alta (estimación): dónde se traba

Frases ordenadas por riesgo. «Propuesta» = texto de voz ya redactado.

| Escena | Frase del guion | Por qué se traba | Propuesta |
|---|---|---|---|
| s05 p1 | «Según él, dos mineros, yerno y concuñado de José Campuzano, **uno de ellos**, habían provocado derrumbes con obras ilegales.» | «uno de ellos» no tiene referente claro (¿de los veedores?, ¿de los mineros?); la coma se lee como pausa de lista | «Según él, dos mineros, yerno y concuñado de uno de los veedores, José Campuzano, habían provocado derrumbes con obras ilegales.» |
| s08 p3 | «…evitó una campaña moralizadora más amplia, **pues la mayoría chocaba con su séquito**.» | «la mayoría» ¿de qué?, «chocaba» ¿con qué sentido?: el oído no resuelve | Pedir al Escribano la paráfrasis exacta de Q p. 107. Mientras tanto: «…evitó una campaña moralizadora más amplia, porque casi todos los acusables eran parte de su círculo.» (**[VERIFICAR]** contra la fuente) |
| s11 p3 | «Según Areche, **erró al declararlo buen virrey el juez de su residencia**, amigo cercano de los agentes de Guirior.» | Sujeto pospuesto («el juez») después de un verbo largo | «Según Areche, el juez de su residencia, amigo cercano de los agentes de Guirior, erró al declararlo buen virrey.» |
| s12 p1 | «Era un cacique, jefe de comunidades indígenas, con un negocio de mulas en Tinta, y sus reclamos legales ante la Audiencia de Lima fracasaron.» (25 palabras, dos sujetos: «Era… y sus reclamos…») | Cambio de sujeto a mitad; «Tinta» (lugar) sin marca de lugar | «Era un cacique, jefe de comunidades indígenas, y tenía un negocio de mulas en Tinta. [PAUSA 0,3s] Sus reclamos legales ante la Audiencia de Lima fracasaron.» |
| s14 p4 | «Entonces, un peligro que Ulloa había denunciado terminó, veintidós años después de su partida, en la tragedia que, según un minero viejo, todos esperaban.» | Tres incisos | Ver S10 |
| s15 p1 | «En mil setecientos ochenta y siete, un cambio en Madrid devolvió a los virreyes la autoridad política, militar y fiscal, **y llamaron a Escobedo**.» | Cambio de sujeto («devolvió… y llamaron») y el nombre sin antecedente | «…fiscal. [PAUSA 0,3s] Ese año llamaron a Escobedo a Madrid.» (más D4 de Dirección) |
| s17 p1 | «Sumó cuatro partidas: el premio, que era lo que el virrey cobraba ilegalmente, y lo que sacaban los cargos que se compraban.» | Ver S14 | Ver S14 |
| s18 p1 | «…la república recibió sus préstamos y su deuda, que los gastos militares habían dejado en el tesoro.» | «sus préstamos y su deuda, que…»: «que» ambiguo | Ver Dirección D13 |
| s08 p1 | «…contribuyó a llevar a nuevas alturas el reparto de favores y la corrupción sistemática.» | No se traba; **engaña** (homónimo de «reparto» de mercancías) | Ver Dirección D7 |

No se traban, pero conviene que la toma los diga sin prisa: «Carlos Beranger, un dependiente del propio Amat» (s07), «la residencia… tiene ciento veintiuna piezas» (s09), «Chucuito, el distrito minero de la futura Puno» (s10).

## 3. Tramos de voz de más de 25 s sin pausa de párrafo (≥ 1 s)

Medido con script: palabras entre dos pausas ≥ 1,0 s; el tiempo es solo voz (÷ 2,5 palabras por segundo); suma de 2 a 4 s si se cuentan las pausas cortas internas.

| Escena | Palabras seguidas | ≈ s de voz | Dónde está el corte (pausas de párrafo hoy) | Propuesta (subir a 1,0 s) |
|---|---:|---:|---|---|
| s07 | 145 | **58** | 0,8 · 0,8 · 0,8 | Las tres pausas de cierre de párrafo (tras «…no interferir con su partida», tras «…quedara sin castigo», tras «…señales de locura») a **1,0 s** |
| s08 | 164 | **66** | 0,5 · 0,8 · 0,8 | Subir las tres a 1,0 s (tras «Perricholi…», tras ««escandalosos sobornos»…», tras «…séquito») |
| s10 | 130 | **52** | 0,5 · 0,5 · 0,8 | Subir las tres a 1,0 s (tras «sostener a la Corona», tras «…Buenos Aires», tras «…futura Puno») |
| s12 | 120 | **48** | 0,5 · 0,8 | Subir la de «…fracasaron» y la de «…la mita» a 1,0 s |
| s02 | 102 | **41** | 0,8 | Subir la de «…proponían abolirlo» a 1,0 s |
| s13 | 89 | **36** | 0,8 · 0,5 | Subir la de «…reparto y la mita» y la de «…«los corregidores»» (ya 1,5 s: queda) a 1,0 s |
| s15 | 87 | **35** | 0,8 | Subir la de «…y llamaron a Escobedo» (o «Escobedo a Madrid») a 1,0 s |
| s14 | 84 | **34** | 0,8 · 1,5 | Subir «…se iba a caer» a 1,0 s |
| s11 | 77 | **31** | 1,0 · 0,8 | Subir la de «…en los cafés públicos» a 1,0 s |
| s17 | 71 | **28** | 1,2 (hasta aquí) | Partir en la oración de la segunda partida (ver S14) |
| s16 | 64 | **26** | 1,0 · 1,5 · 1,0 | Pausa de 1,0 s tras «…y a su círculo» (hoy 0,5 s) |
| s01, s03, s04, s05, s06, s09, s18 | ≤ 61 | ≤ 24 | ya con pausas ≥ 1,0 s | Sin cambios |

**Cuenta final:** 11 de 18 escenas incumplen hoy; con las 14 subidas a 1,0 s ninguna pasa de 25 s sin pausa. El costo total es de ≈ 5 s sobre 19 minutos. Es una **estimación**; la escaleta con la voz real manda (`npm run escaleta`).

## 4. Números que se oyen mal

| Escena | Lo que dice | Problema al oído | Propuesta |
|---|---|---|---|
| s04 | «unos **cuatro mil seiscientos** quintales… más de **seis mil setecientos**» | Dos cifras con las mismas piezas («mil», «seis») en dos oraciones; el segundo número parece una repetición del primero | «unos cuatro mil seiscientos quintales de mercurio… y dos años después, casi siete mil.» (6 721 < 7 000: «casi siete mil»; cifra exacta en pantalla; Direccion-historia §2.6: números redondos) |
| s02 | «de **quince** a **diecisiete** pesos… y **treinta y seis**» | Tres cifras con acentos parecidos; «diecisiete» y «treinta y seis» se pisan | «entre quince y diecisiete pesos en el mercado libre, y treinta y seis según esa tarifa, más del doble» (el «más del doble» ancla la proporción) |
| s16 | Siete años en 194 palabras («1804», «1806» ×2, «1812», «1816», «1818», «1821») + dos sumas («550 000», «300 000») | Cadena de años en letras: el oído no retiene fechas; ya están en el riel | Quitar «en mil ochocientos seis» de «sumaban» (la pantalla lo da); quitar «de mil ochocientos dieciocho» («Una carta privada, enviada a Abascal por Manuel González…»); queda 1804, 1806 (Abascal), 1812, 1816, 1821. La suma de 300 000 se queda con «trescientos mil pesos»: no se parece a «quinientos cincuenta mil» si hay ≥ 3 oraciones en medio (hoy las hay) |
| s09 | «**cien mil** pesos… **setecientos cincuenta mil**… **ciento veintiuna** piezas» | «cien mil» y «ciento veintiuna» suenan casi igual; tres cifras en 12 s | Reducir a lo que dice: «le exigieron garantizar con cien mil pesos… lo demandaron por más de setecientos cincuenta mil… Su residencia tiene ciento veintiuna piezas»; **separar** las dos primeras de la tercera con pausa de 1,0 s (ya está: 1,0 s tras «no prueban su culpa») |
| s15 | «mil setecientos ochenta y siete… mil setecientos ochenta y ocho» | Dos años consecutivos casi iguales en la misma oración: «ochenta y siete / ochenta y ocho» | «En mil setecientos ochenta y siete murió Gálvez, y un año después, el rey reformista Carlos Tercero.» |
| s17 | «**casi seis** de cada diez… menos de **tres** de cada diez… **cuatro** de cada diez… **diez mil** mineros» | Cuatro usos de «diez» en 25 s; «diez mil mineros» al final se confunde con «diez pesos» | Ver Dirección D12 (mover la equivalencia antes de los porcentajes y rotularla como «por cuenta nuestra»); decir «diez mil» **una sola vez** |
| s01 | «**treinta mil** pesos al año… unos **doscientos**» | Correcto: son dos cifras a 9 s de distancia, la segunda como frase aparte (pausa 1,0 s) | Sin cambios |

Los porcentajes «casi seis de cada diez», «menos de tres de cada diez» y «cuatro de cada diez» (s17) son **más fáciles de oír** que 59 %, 28 % y 41 %: se mantienen. El 59 % queda en pantalla.

## 5. Homófonos y confusiones de nombre

| Pareja | Dónde | Veredicto |
|---|---|---|
| **corregir** / **corregidor** | «corregir» en s01 (voz); «corregidor» desde s02 (voz, siete oraciones después) y en s12, s13 | Bien resuelto (el guion evita «corregimiento» y los separa). La proximidad con «Ahora le tocaba corregir a él.» (cierre de P1) es **rima buscada** (`sonido.md` §5). Aviso: s13 dice «los corregidores» tres veces en 25 s; está bien porque es el tema |
| **La Plata** / **la plata** | s10 («Río de la Plata… su plata») | **Falla**: S7 |
| **reparto** (venta forzada) / **reparto de favores** | s02 y s08 | **Falla**: Dirección D7 |
| **quinto** (parte del rey) / **quinto** (ordinal) | s03 («el quinto, la parte del rey») | Bien resuelto en la propia frase; no vuelve en voz |
| **premio** (ganancia ilegal del virrey) / **premio** (galardón) | s17 | Definido en la misma oración («lo que el virrey cobraba ilegalmente»): bien |
| **residencia** (juicio) / **residencia** (casa) | s05, s09, s11 | Definido en s05 con una frase y **otra vez en s09 con otras palabras** («la cuenta que se les toma a las autoridades al terminar su mando»). Término con dos definiciones: dejar **una** («la rendición de cuentas de una autoridad por su mando») y repetirla igual en s09 (`historia/CLAUDE.md` §8: el término clave se repite igual) |
| **Juan** (Jorge Juan) / **Juan** (de Alasta) | s02, s07, s18 | S8 |
| **Tinta** (lugar) / **tinta** | s12 | En audio, «un negocio de mulas en Tinta» se oye como lugar por el verbo «tener un negocio»: bien; la pantalla pone la ficha |
| **Amat · Areche · Avilés · Abascal · Alasta** | s05–s16 | Cinco nombres con la misma inicial; el cargo en la primera mención los separa (ya lo hace s05, s11, s16); no hay dos en una misma oración |
| **Gálvez · Guirior · González** | s10–s16 | Mismo patrón; sin choque (son escenas distintas) |
| **mina de Ulloa** / **mina del rey** | s03, s04, s14, s16 | «de Ulloa» solo para marcar el vínculo emocional; se tolera |
| **la cuenta** (cálculo de Quiroz) / **las cuentas** (que Vega no entregó) | s03 y s17 | Dos sentidos del mismo término a 14 minutos de distancia: se tolera, pero en s17 evitar «la cuenta cayó» (D12) |

**Nombres de pronunciación dudosa** (el modelo de voz los puede leer mal: pasar al glosario antes de la toma, **sin oír**): «Croix» (s15; se dice «Croá», cuidado con «Cróis»), «Beranger» (s07; «Beranjér»), «Oselle» (s09; «Osele»), «Jáuregui», «Condorcanqui», «Marroquín», «Almadén» (s16), «Luisiana», «Mesía», «Laviana». Pendiente de `glosario.txt`.

## 6. Los dos silencios que riman (desde el texto)

- **s07 (2 s en el guion; 2,35 s aprobado por Gerson).** Precedido por una frase corta en voz baja y la cita de Quiroz, cuya última palabra es «perdió». La pausa de 0,5 s dentro de la cita da el sitio donde la voz baja (S5). Cumple `audiovision` §3.8 porque la música ya estaba presente y se retira en la última sílaba (`sonido.md` §3.1). El aire de la mesa a −45 LUFS ya está apagado: es un silencio **retirado**, no un audio a cero.
- **s14 (3 s en el guion; 2,5 s en `sonido.md`).** Precedido por el sonido más fuerte (el derrumbe, `sonido.md` §4) y por una oración que **hoy** no termina en la cifra (S4). Si termina en «unos doscientos» queda como la s01: la rima es de cadencia, no de palabra suelta.
- **No se pisan con otras pausas largas:** la pausa más larga fuera de los silencios es 2 s en la s17 (antes de la cifra) y 1,5 s en tres sitios; ninguna de ellas es silencio de música.
- **Lo que se oye después** (sin oír, según `sonido.md`): s07 sale con el pedal en mi solo; s14 sale con el viento de altura. Con S5(c) y S4, el guion lo permite: tras «y perdió» no hay otra voz, tras «doscientos» tampoco hasta que cae el pedal.
- **Una sola cosa más para el segundo:** la oración que entra después del silencio (hoy «Marroquín fue condenado a muerte tras un largo proceso, pero la pena no se cumplió.») **gasta** el silencio con un hecho nuevo. `sonido.md` pide que lo siga el viento y las notas del arpa. Propuesta (Dirección D10): mover Marroquín antes del derrumbe, o a la s15, y que lo primero que se oiga tras el silencio sea la voz baja del «Entonces…» o nada.

## 7. Marcas de tono por acto

Coherente con `sonido.md` §6 (etiquetas del motor `elevenlabs_v4`). Mis ajustes, dichos al oído del texto:

| Acto | Base | Ajustes que propongo |
|---|---|---|
| 1 · La mina sin cuentas (s01–s03) | `[serious] [slowly]` s01; `[calm]` s02–s03 | La **pregunta** a la misma altura que el resto (no subir: «Si la frase es fuerte, se dice más bajo, no más alto», `direccion-historia` §3). «Más de treinta mil… unos doscientos»: la cifra de los doscientos **cae**, la de los treinta mil sube un poco: así lo oye el oído como contraste, sin énfasis añadido |
| 2 · Ulloa contra la red (s04–s07) | `[serious]`; `[calm]` en s04 | s05: sin dramatismo en los «presos»; es información. s07: **«y perdió»** (tres palabras) en `[sad] [slowly]`, y la frase anterior de Quiroz en `[serious]` (`sonido.md` ya lo dice); **la carta de Panamá** («cáustica») en tono llano: no actuar el reproche |
| 3 · Quince años de Amat (s08–s09) | `[calm]` | `[ironic]` **no** en «Perricholi» ni «amorío»: el chisme ya es del libro, el tono no lo comenta. `[calm]` en «sin que el libro registre una pena» (no `[ironic]`: la ironía se oye como burla en un dato que Quiroz presenta con cautela) |
| 4 · Madrid reforma, el Perú se rebela (s10–s13) | `[serious]` | s10: ritmo más ágil: es puente (45 s). s12: ya dicho en `sonido.md`, «la plaza del Cuzco» como hecho; **sin `[sad]`** |
| 5 · Lo que el rey no pudo reformar (s14–s16) | `[serious]`; s14: `[sad] [slowly]` solo en la oración de los doscientos | s14: **la voz baja antes de la cifra** (la frase anterior en `[serious] [slowly]`), no en la cifra. s16: ritmo pausado en las fechas, **sin prisa** aunque sea una lista |
| Cierre (s17–s18) | `[calm] [slowly]`; `[thoughtful]` en el eco | La respuesta en cifras, la más lenta; el **eco de la pregunta** con el mismo tono que en s01 (misma toma o misma etiqueta: la misma frase debe sonar igual dos veces para que el oído reconozca el pago); s18 `[calm]`, la tarjeta «Próximo» sin etiqueta |

**Dos usos de `[sad]`** en toda la parte (s07, s14), como en `sonido.md`. Si Gerson no los quiere, queda `[serious] [slowly]` y el silencio hace el trabajo.

## 8. Prueba de solo audio (CLAUDE.md §13)

Lo que **el oído pierde** si no mira la pantalla:

| Escena | Qué solo se ve | Riesgo | Arreglo (en la voz) |
|---|---|---|---|
| s01 | «30 000 / 200 · AL AÑO» y la pregunta en letra grande | Ninguno: la voz dice todo | — |
| s03 | El proceso (mercurio → pasta → piña → quinto) | **Alto**: tres conceptos nuevos en 100 s sin imagen | La voz ya los dice en orden; mantener el orden y no cortar «Calentada la mezcla, quedaba la piña» |
| s04 | Las dos barras | Medio: solo se oyen dos cifras | S9 |
| s07 | La palabra PERDIÓ | Ninguno: «y perdió» está en la voz (Sonido ya lo vio) | — |
| s10 | El mapa que pierde el Alto Perú | **Alto**: el mapa es el argumento | La voz dice «de un plumazo» y «dos tercios»; S7 quita «La Plata» |
| s11 | Las dos fichas enfrentadas y la carta | Medio | «Gálvez retiró al virrey, y este se enteró por su sucesor…» es una escena en una frase: el oído la entiende |
| s14 | Pilares sacados | Bajo: la voz dice «sacó mineral de las columnas y arcos» | — |
| s16 | El riel comprimido y el candado de 1812 | **Alto**: 5 virreyes y 7 años solo por voz | S9 y Dirección D11 |
| s17 | La gráfica con tres barras | Medio | Los tres porcentajes se **dicen en décimos** (ya: «seis de cada diez…»), no con «por ciento» |

**Veredicto (razonado):** el audio solo sostiene la atención hasta la s07 y de nuevo desde la s12; el tramo **s08–s11** (virrey, juicios, mapa, visitador) pierde sin imagen: es el tramo que la pantalla tiene que salvar con las fichas. No es un bloqueo, es un aviso para Animación y Dirección.

## 9. Cómo suena la costura con el final de la primera parte

Resumen de lo anterior (S1, S11 y D14):
1. Quien ve las dos seguidas oye: «**Ocho años** después, a uno de ellos lo nombraron gobernador de Huancavelica… Ahora le tocaba corregir a él.» → **tarjeta «Próximo» → pedal en mi (0,6 s) → «Huancavelica, mil setecientos cincuenta y ocho: Antonio de Ulloa toma el mando… Nueve años antes… quienes debían corregir el abuso.»**
2. **Lo bueno:** el eco de «corregir» (tres veces: la cita del informe, el cierre de P1, la apertura de P2); el pedal en mi como puente; el dato nuevo (30 000 contra 200) a los ~16 s.
3. **Lo que falla:** «ocho»/«nueve años» y la repetición de la noticia (el mando). Con la propuesta de D14, la segunda parte abre con una frase **que no repite** lo que la primera ya cerró: «Huancavelica, mil setecientos cincuenta y ocho. [PAUSA 0,3s] Antonio de Ulloa, el marino que nueve años antes denunció en secreto a quienes debían corregir el abuso, recibe el mando de la mina del rey.»
4. **Medición pendiente** (V4, Sonido): tono de la última frase de P1 y de la primera de P2 a ≤ 2 semitonos; loudness −16 LUFS; el tema del canal **no** suena al abrir P2 y suena al final de P2 (solo allí, `sonido.md` §2, s18).
5. **Lo que no se puede decidir sin oír:** si el pedal 0,6 s antes de la voz suena a «misma pieza» o a «otro video». Lo decide Gerson de oído.

## Respuestas a notas de otras sillas que me tocan

*(Aún no hay notas de otras sillas en esta vuelta. Pido respuesta de Escribano sobre S12 y Dirección D4, de Dirección general sobre S1 y S4, y de Texto sobre S3.)*

| Nota (silla, n.º) | Acepto / ajusto / rechazo | Regla |
|---|---|---|
| — | — | — |
