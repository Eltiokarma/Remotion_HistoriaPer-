# sh08 · Lo que pidió Túpac Amaru · guion para voz

**Estado (2026-12-17):** listo para que Karma lo lea (regla 17: el texto lo aprueba Karma antes de generar la voz). **Sin voz
generada** (restricción del 17-dic). Fuente única del texto y las pausas: `frases.json`; los tiempos salen de `estimar.mjs`
(`tiempos_estimados.json`). Si se cambia una frase, se cambia en `frases.json`, se corre `node videos/shorts/ep1/sh08/estimar.mjs`
y se rehace este archivo.

- **Duración estimada:** voz 151 s a 5,8 sílabas/s (877 sílabas, contadas por programa, sin sinalefa: del lado largo) + pausas y
  cola = **2:53** (172,6 s).
- **Tramo más largo sin pausa de 1 s o más:** 23,5 s (F23–F26). Ninguno pasa de 25 s (`historia/CLAUDE.md` §8, lección 8).
- **Gancho elegido:** el de escena, de la tarjeta aprobada (F01–F02). Los otros dos quedan como promesa (F03–F06) y giro (F23).
- **Marcas:** `[PAUSA n]` = aire escrito después de la frase, en segundos. `[SILENCIO n]` = también se retira la música (regla 11:
  después del golpe, nunca antes). Entre frases sin marca, 0,35 s. `[slow]` en la toma (regla 14): F16, F23 y F27.

## 1. El texto, tal como se graba

```
Tinta, Cuzco, mil setecientos ochenta. [PAUSA 0.4]
Un cacique que vivía de transportar mulas, José Gabriel Condorcanqui, se alza en rebelión y toma el nombre de Túpac Amaru segundo.

Pedía quitar cuatro cargas que pesaban sobre los indios.
Lo ejecutaron. [PAUSA 0.7]
Y tres años después, el rey quitó dos. [PAUSA 0.5]
¿Le sirvió de algo a la gente que defendía? [PAUSA 1.2]

Primero, las cuatro cargas. [PAUSA 0.3]
El corregidor era la autoridad del rey en cada provincia: hacía de juez y cobraba el tributo.
El tributo: cada indio varón adulto le pagaba al rey de cuatro a nueve pesos al año.
La mita: el trabajo forzado en las minas.
Y el reparto: el corregidor obligaba a los indios a comprarle mulas, ropa y fierro, a precios exorbitantes. [PAUSA 1]

Y el reparto era legal. [PAUSA 0.4]
A mediados del siglo dieciocho, la Corona fijó una lista oficial: qué podía repartir cada corregidor y a qué precio.
Lo que más se repartía eran mulas, traídas desde Tucumán y Salta, en lo que hoy es Argentina.
Y en el reparto, una mula costaba más del doble que en el mercado. [PAUSA 1]
¿Por qué tan cara? El precio se justificaba con lo que costaba el cargo: para conseguirlo, el corregidor pedía préstamos con intereses.
Si el indio no necesitaba la mula, igual la pagaba. Y para cubrir su deuda, la revendía más barata en el mercado.
Y el rey también ganaba: cobraba la alcabala, el impuesto a cada venta, también sobre lo repartido. [PAUSA 1]

Túpac Amaru criticaba sobre todo a los corregidores.
Antes de alzarse, intentó frenar los abusos por la vía legal. Llevó sus apelaciones en persona hasta la Audiencia de Lima, el tribunal del rey. Y todo terminó frustrado. [PAUSA 1]
Cuando se alzó, lo siguieron sobre todo indios del campo, hartos de esos abusos. Los criollos y los indios nobles del Cuzco se le opusieron.
Lo apresaron y lo ejecutaron en la plaza del Cuzco, en mayo de mil setecientos ochenta y uno. [SILENCIO 2]

Y aquí viene lo curioso. Los funcionarios del rey que aplastaron la rebelión llegaron a la misma conclusión que él: el corregidor y el reparto tenían que desaparecer.
En mil setecientos ochenta y cuatro, el rey abolió los corregimientos y el reparto. [PAUSA 0.6]
En su lugar creó intendencias: un intendente al mando de cada región, y debajo de él, subdelegados.
¿Y se acabó la venta forzada? [PAUSA 1.5]

No. Los intendentes y los subdelegados empezaron a asumir la misma autoridad despótica que los corregidores. [SILENCIO 1.6]  ← golpe, con [slow]
Se metían en los repartos prohibidos. Y hubo quejas contra intendentes que vendían el puesto de subdelegado. Quien lo compraba, otra vez, esperaba recuperar su plata. [PAUSA 1]
Túpac Amaru pagó con su vida una lista de cuatro cargas. El rey tachó dos en el papel. Y una de ellas, el reparto, siguió en el campo. [PAUSA 2.5]
```

## 2. Frase por frase, con tiempos estimados y fuente

| # | s (estimado) | Voz | Síl. | Fuente |
|---|---|---|---|---|
| F01 | 0.1–2.2 | Tinta, Cuzco, mil setecientos ochenta. [PAUSA 0.4] | 12 | Q p. 112 (1780; «provincia de Tinta, obispado de Cuzco») |
| F02 | 2.6–10.2 | Un cacique que vivía de transportar mulas, José Gabriel Condorcanqui, se alza en rebelión y toma el nombre de Túpac Amaru segundo. | 44 | Q p. 112 («un cacique indio que poseía un sólido negocio de transporte de mulas»; «asumió el nombre de Túpac Amaru II») |
| F03 | 10.5–13.6 | Pedía quitar cuatro cargas que pesaban sobre los indios. | 18 | Q p. 113 («la abolición del cargo de corregidor, el reparto, el tributo y la mita») |
| F04 | 14.0–15.0 | Lo ejecutaron. [PAUSA 0.7] | 6 | Q p. 113 («apresado y ejecutado») |
| F05 | 15.7–17.6 | Y tres años después, el rey quitó dos. [PAUSA 0.5] | 11 | Q p. 114 (1784: corregimientos y reparto); [INF] 1781 → 1784 |
| F06 | 18.1–20.7 | ¿Le sirvió de algo a la gente que defendía? [PAUSA 1.2] | 15 | pregunta del guion (regla 27: dice qué pregunta) |
| F07 | 21.9–23.3 | Primero, las cuatro cargas. [PAUSA 0.3] | 8 | señal de estructura |
| F08 | 23.6–29.2 | El corregidor era la autoridad del rey en cada provincia: hacía de juez y cobraba el tributo. | 33 | Q p. 67 (los corregidores cobraban el tributo); juez: Q p. 76 y Seminario f. 429, como en sh03 (rótulo 'corregidor · juez y autoridad del rey') |
| F09 | 29.6–34.8 | El tributo: cada indio varón adulto le pagaba al rey de cuatro a nueve pesos al año. | 30 | Q p. 67 («Los indios varones adultos debían pagar un tributo anual de entre cuatro y nueve pesos») |
| F10 | 35.1–37.5 | La mita: el trabajo forzado en las minas. | 14 | Q p. 70 («el trabajo forzado de la mita»); Q p. 80 (indios reclutados por la mita para la mina de Huancavelica) |
| F11 | 37.9–44.3 | Y el reparto: el corregidor obligaba a los indios a comprarle mulas, ropa y fierro, a precios exorbitantes. [PAUSA 1] | 37 | Q p. 68 («la venta forzada o reparto de mercancías y mulas entre los indígenas a precios exorbitantes»); ropa y fierro: C3 p. 86 (cuadro 27, arancel de 1754) |
| F12 | 45.3–46.8 | Y el reparto era legal. [PAUSA 0.4] | 9 | C3 p. 85 («En el siglo XVIII, este comercio quedó legalizado por medio de la introducción de un arancel para cada provincia») |
| F13 | 47.2–54.3 | A mediados del siglo dieciocho, la Corona fijó una lista oficial: qué podía repartir cada corregidor y a qué precio. | 41 | C3 p. 86 («A mediados del siglo XVIII, la corona estableció aranceles para el reparto, es decir, listas de productos susceptibles de ser repartidos con indicación de sus precios») |
| F14 | 54.6–60.1 | Lo que más se repartía eran mulas, traídas desde Tucumán y Salta, en lo que hoy es Argentina. | 32 | C3 p. 86 («En el arancel, las mulas eran el elemento más importante. La mayor parte procedía de las provincias de Tucumán y Salta») |
| F15 | 60.5–64.5 | Y en el reparto, una mula costaba más del doble que en el mercado. [PAUSA 1] | 23 | C3 p. 87 (Alto Perú: 12 pesos en el mercado libre, 24,6 en el arancel, «una diferencia de más del 100%»; Lima: 15–17 contra 36) |
| F16 | 65.5–73.2 | ¿Por qué tan cara? El precio se justificaba con lo que costaba el cargo: para conseguirlo, el corregidor pedía préstamos con intereses. | 45 | C3 p. 88 («la obtención del cargo requería que se contrajesen préstamos a interés que luego debían ser devueltos»; «La cuestión del precio excesivo o sobreprecio se justificaba por el gasto que implicaba la obtención del puesto burocrático de corregidor») |
| F17 | 73.6–80.6 | Si el indio no necesitaba la mula, igual la pagaba. Y para cubrir su deuda, la revendía más barata en el mercado. | 41 | C3 p. 87 («los indios que, habiendo recibido una mula al precio del arancel por el reparto, se veían precisados a venderlas para cubrir sus deudas en el mercado libre») |
| F18 | 81.0–86.8 | Y el rey también ganaba: cobraba la alcabala, el impuesto a cada venta, también sobre lo repartido. [PAUSA 1] | 34 | alcabala = «el impuesto a la compraventa»: C3 p. 16 (Contreras, introducción); sobre el reparto: C3 p. 89, cuadro 28 («Alcabala del 4% del monto repartido», Chancay). [VERIFICAR] cifra de cuadro: cotejar con el PDF (LEEME de Contreras) |
| F19 | 87.8–91.3 | Túpac Amaru criticaba sobre todo a los corregidores. | 20 | Q p. 112 («criticaba la corrupción de los funcionarios coloniales, la de los corregidores en particular») |
| F20 | 91.7–101.5 | Antes de alzarse, intentó frenar los abusos por la vía legal. Llevó sus apelaciones en persona hasta la Audiencia de Lima, el tribunal del rey. Y todo terminó frustrado. [PAUSA 1] | 57 | Q p. 112 («experiencia negativa al intentar remediar, por medios legales, los abusos»; «Todos sus intentos formales terminaron frustrados, en particular sus apelaciones, presentadas personalmente ante la Audiencia de Lima») |
| F21 | 102.5–110.1 | Cuando se alzó, lo siguieron sobre todo indios del campo, hartos de esos abusos. Los criollos y los indios nobles del Cuzco se le opusieron. | 44 | Q p. 113 («Los criollos e indios nobles urbanos del Cuzco se opusieron decididamente»; «su apoyo principal radicaba en los indios del campo hartos de los abusos») |
| F22 | 110.4–116.3 | Lo apresaron y lo ejecutaron en la plaza del Cuzco, en mayo de mil setecientos ochenta y uno. **[SILENCIO 2]** | 34 | Q p. 113 («apresado y ejecutado»); fecha y lugar: [EXT] DB~e RAH y Walker 2014, aprobado por Gerson el 2026-12-03 (biblia) |
| F23 | 118.3–127.9 | Y aquí viene lo curioso. Los funcionarios del rey que aplastaron la rebelión llegaron a la misma conclusión que él: el corregidor y el reparto tenían que desaparecer. | 56 | Q p. 113 (Areche y Avilés, «encargado de aplastar el levantamiento», coincidían «paradójicamente también con Condorcanqui»: «el cargo de corregidor debía abolirse, así como el reparto y la mita») |
| F24 | 128.3–133.1 | En mil setecientos ochenta y cuatro, el rey abolió los corregimientos y el reparto. [PAUSA 0.6] | 28 | Q p. 114 («Con la abolición de los corregimientos y el reparto, así como con la implementación […] de las intendencias en 1784») |
| F25 | 133.7–139.6 | En su lugar creó intendencias: un intendente al mando de cada región, y debajo de él, subdelegados. | 34 | Q p. 114 (intendencias, 1784); Q pp. 116-117 (subdelegados, «bajo la supervisión de los intendentes») |
| F26 | 139.9–141.8 | ¿Y se acabó la venta forzada? [PAUSA 1.5] | 11 | pregunta del guion (regla 27) |
| F27 | 143.3–150.0 | No. Los intendentes y los subdelegados empezaron a asumir la misma autoridad despótica que los corregidores. **[SILENCIO 1.6]** | 39 | Q p. 117 («los intendentes y los subdelegados comenzaron a asumir la misma autoridad despótica que los corregidores») |
| F28 | 151.6–161.3 | Se metían en los repartos prohibidos. Y hubo quejas contra intendentes que vendían el puesto de subdelegado. Quien lo compraba, otra vez, esperaba recuperar su plata. [PAUSA 1] | 56 | Q p. 117 («se inmiscuían cada vez más en los prohibidos repartos»; «Hubo quejas contra intendentes que habían vendido el puesto de subdelegado de su jurisdicción para su lucro personal»). [INF] «esperaba recuperar su plata» (dicho como deducción, regla 6) |
| F29 | 162.3–170.1 | Túpac Amaru pagó con su vida una lista de cuatro cargas. El rey tachó dos en el papel. Y una de ellas, el reparto, siguió en el campo. [PAUSA 2.5] | 45 | Q p. 113 (la lista), p. 114 (las dos), p. 117 (los prohibidos repartos; «el revivido reparto», comienzos del siglo XIX) |

## 3. Recortes posibles (si Karma lo quiere más corto)

Ninguno rompe la cadena; lo que se pierde está al lado.

| Sale | Ahorra | Se pierde |
|---|---|---|
| F14 «traídas desde Tucumán y Salta, en lo que hoy es Argentina» (queda «Lo que más se repartía eran mulas.») | ≈ 3,5 s | de dónde venían (por eso subían de precio) |
| F21, segunda oración («Los criollos y los indios nobles del Cuzco se le opusieron.») | ≈ 3,5 s | que no todos los indígenas lo siguieron (matiz de Rigor) |
| F18 entera (la alcabala) | ≈ 7 s | el rey como ganador del reparto: la cadena queda sin su punta (lección G3). No se recomienda |
| F20, segunda oración (la Audiencia) | ≈ 5,5 s | el puente «por qué se alzó» se queda en «intentó la vía legal» |

## 4. Tabla de repeticiones: dato → voz → pantalla (regla 19)

Una fila por dato. Si la voz lo dice dos veces, o lo dice cuando la pantalla ya lo escribió, se anota qué se hizo.

| Dato | La voz lo dice | La pantalla lo escribe | Qué se hizo |
|---|---|---|---|
| Lugar y año (Tinta, Cuzco, 1780) | F01 | cartela «Virreinato del Perú · 1780» y rótulos de ciudad en el mapa (P01) | Una vez cada uno. La cartela da lo que la voz no dice (el virreinato) |
| Nombre: José Gabriel Condorcanqui / Túpac Amaru II | F02 (los dos) | rótulo «José Gabriel Condorcanqui» → «Túpac Amaru II» (P03) | La voz dice los dos una vez; desde ahí, siempre «Túpac Amaru» (regla 8) |
| Cacique | F02 | rótulo «cacique · jefe de su comunidad» (P02) | La voz no lo define: lo define el rótulo (regla 26) |
| Mulas (su negocio) | F02 | — (la mula aparece recién en F11, en el reparto) | Promesa: se paga en F11–F17 (regla 5) |
| Cuatro cargas | F03 (promesa), F07 (señal), F29 (anillo) | la lista de cuatro (P04 en adelante) | **Tres veces, a propósito**: promesa, estructura y cierre del anillo (regla 9). Ninguna dice la lista: la lista la escribe la pantalla |
| Las cuatro, por nombre | F08–F11, una vez cada una | la lista, que se escribe ítem por ítem con su palabra | Una vez cada una |
| Ejecución | F04 (promesa: «Lo ejecutaron.») y F22 (cuándo y dónde) | ficha «Cuzco · 18 de mayo de 1781» (P25) | F04 es la promesa y F22 la paga con dato nuevo (lugar y fecha). **A decidir por Karma**: si siente repetición, F04 pasa a «Le costó la vida.» |
| «el rey quitó dos» / «abolió» | F05 (promesa) y F24 (cuándo y cuáles) | tachados en la lista (P06 y P27) | Igual que la ejecución: promesa → pago. F24 ya no dice «dos de las cuatro»: lo muestran los tachados (regla 26) |
| Tributo, 4 a 9 pesos | F09 | rótulo «4 a 9 pesos al año» (P12) | Una vez |
| Corregidor cobra el tributo | F08 | — | Una vez (F09 dice a quién se paga, no quién cobra) |
| Reparto = venta forzada | F11 | rótulo «reparto · venta forzada» (P14) | La palabra «venta forzada» vuelve en F26 como pregunta, no como definición |
| Arancel (lista oficial) | F13 | la hoja del arancel con «1754» (P16) | La voz dice «lista oficial», la pantalla «arancel de 1754» (aporta el nombre y el año) |
| Precio de la mula | F15 («más del doble») | etiquetas «mercado 12 pesos» y «reparto 24,6 pesos» (P18) | La voz da la relación, la pantalla las cifras. No se repite |
| Préstamos por el cargo | F16 | rótulo «préstamo con intereses» (P19) | Una vez. F28 lo retoma con «otra vez» (eco a propósito, con dato nuevo: el subdelegado) |
| Revende la mula | F17 | — | Una vez |
| Alcabala | F18 | rótulo «alcabala · impuesto a cada venta» | La voz la define; el rótulo no repite la definición sino el porcentaje, **solo si** el [VERIFICAR] del cuadro 28 se cumple; si no, solo «alcabala» |
| Vía legal, Audiencia | F20 | rótulo «Audiencia de Lima» (P23) | La voz la define («el tribunal del rey»); el rótulo solo nombra |
| Apoyo y oposición | F21 | dos grupos con su rótulo (P24) | Una vez |
| La paradoja | F23 | — | Una vez |
| Intendente y subdelegado | F25 (qué son), F27 (qué hicieron), F28 | la palabra reescrita en la lista (P30) y la cadena (P28) | Tres frases, tres datos distintos |
| «la misma autoridad despótica» | F27 | — (la imagen es el relevo de la palabra; la cita **no** se escribe: el golpe es la palabra, no la frase) | Una vez |
| Venta del puesto de subdelegado | F28 | rótulo «puesto en venta» | Una vez |
| El reparto siguió | F29 | el tachado del reparto se retira (P31) y el anillo papel/campo (P33); epílogo «en el Cuzco, el reparto / siguió hasta 1795» después del sello (regla 28) | La voz no dice 1795: va solo en pantalla, en su propia etiqueta |

**Términos clave, siempre iguales (regla 10):** corregidor, reparto, tributo, mita, intendente, subdelegado, cargo. No hay sinónimos
(«repartimiento» y «venta forzada» solo en la definición de F11 y en la pregunta de F26).

## 5. Lo que tomó de cada skill (regla 16)

**`taller-de-mairena`** (cargado el 2026-12-17 en esta sesión):

- **Ángulo:** el rey ejecutó al rebelde, le dio la razón en dos de cuatro, y el abuso siguió. Es un cambio, no un tema.
- **Escena:** la mula. El indio que no la necesitaba la paga al doble y la revende barata (F17): es lo único que «se ve» en el short y
  por eso tiene su plano más largo. Las demás frases son cadena; el taller las acepta porque es un guion para explicar (regla 3).
- **Dato que se pesa:** «más del doble» (F15), en lugar de «precios abusivos».
- **Giro:** F23, «los que aplastaron la rebelión llegaron a la misma conclusión que él».
- **Cierre (antes → después):** «Y una de esas dos volvió por la puerta de atrás» → «El rey tachó dos en el papel. Y una de ellas, el
  reparto, siguió en el campo.» La primera era frase hecha (§6). La segunda usa una **correlación** papel/campo y un **retorno con
  cambio**: la lista del comienzo vuelve, tachada, y lo tachado no sirve.
- **Prueba del folleto:** ninguna frase se muda a otro tema cambiando nombres, salvo F07 («Primero, las cuatro cargas»), que es una
  señal de estructura y se queda.
- **Prueba del cierre tapado:** sin F29, el short termina en «esperaba recuperar su plata» (un dato, regla 23). F29 está pedida.

**`escribidor-escribano`** (cargado en esta sesión; acta corta, escala 1 a 5, guion para el oído):

| # | Escala | Grav. | Dice (antes) | Vicio | Debe decir (aplicado) |
|---|---|---|---|---|---|
| 1 | 1 Verdad | Media | F16 «Y esa deuda la terminaba pagando el indio.» | deducción dicha como hecho | «El precio se justificaba con lo que costaba el cargo: para conseguirlo, el corregidor pedía préstamos con intereses.» (C3 p. 88, casi textual) |
| 2 | 1 Verdad | Media | F25 «En lugar de los corregidores, puso intendentes.» | impreciso: el intendente gobernaba una región; en el lugar de cada corregidor quedó un subdelegado | «En su lugar creó intendencias: un intendente al mando de cada región, y debajo de él, subdelegados.» |
| 3 | 1 Verdad | Baja | F28 «quejas de intendentes» | la fuente dice «quejas **contra** intendentes» | aplicado |
| 4 | 5 Palabra | Baja | F29 «por la puerta de atrás» | frase hecha | ver Mairena |
| 5 | 4 Oración | Baja | F04 «Lo ejecutaron.» (2 palabras) | bajo el mínimo de 10 de la casa | **Se queda**: guion para el oído, la oración breve de remate es la función (§9.1, Blair y Coll y Vehí); el mínimo es de las lecturas de Mesa de Estudios |

Fila de largos del bloque más parejo (F08–F11, palabras): 17, 17, 8, 18. El 8 («La mita…») cae donde la lista cambia de ritmo; se queda.
Datos de memoria: ninguno; los dos [VERIFICAR] de Contreras están en la biblia. **Doy fe**, con la salvedad de los [VERIFICAR] (no
salen en el render final hasta cotejarse) y de que el Escribano es la misma sesión que escribió: falta la pasada de otro agente.
