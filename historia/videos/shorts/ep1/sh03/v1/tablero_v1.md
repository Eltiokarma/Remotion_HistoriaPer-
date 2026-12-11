# sh03 · El sillón de 250 000 pesos · V1 · tablero (sillas ESTRUCTURA VISUAL y ENSEÑAR)

2026-12-11. Skills cargados con la herramienta Skill antes de empezar: `estructura-visual-motion`, `multimedia-learning` y
`alineacion-visual`. Leídos: `FLUJO_SHORTS.md` (§3 V1 y la regla de Karma), `biblia.md`, `v1/guion.md`,
`v1/voz_trabajo.txt` (la versión que manda), `v1/av1.md` (segundos reales, Scribe ±0,05 s), `v1/voz/palabras.json`,
`v1/miniaturas.md` y las dos hojas (`hoja_miniaturas.jpg` y `hoja_miniaturas_grises.jpg`), que miré.

**Cómo se leen las cifras.**
- **Segundo:** el inicio real de la frase en la toma (`av1.md` y `palabras.json`). No se usan los segundos viejos de las miniaturas.
- **Escala:** el alto del sujeto en % del **alto útil**, que es la zona segura y 216–1500 (1284 px). Sale del «dominante» que
  midió Dibujo (px del lienzo de 1920) dividido entre 1284. Con ≈ es una estimación mía sobre la hoja. Con *(propuesta)* es un
  cuadro que Dibujo todavía está haciendo (M7b, M7c, M11a y M11b): la cifra es el encargo, no una medida.
- **Tinta:** el valor del cuadro, del 1 (papel) al 5 (casi negro), a partir del gris medio que midió Dibujo (luma de PIL a
  360 × 640): 1 = 190 o más · 2 = 160–189 · 3 = 120–159 · 4 = 60–119 · 5 = menos de 60.
- **Plano:** general, medio, detalle o primerísimo.

## Tablero

| Seg. | Frase (voz_trabajo) | Miniatura | Verbo visual | Escala | Tinta | Plano | Se entiende | Señal |
|---|---|---|---|---|---|---|---|---|
| 0,00 | *(cuadro 0, sin voz)* | M1 | el sillón **tiene precio colgado** | 67 % (sillón, 860 px) | 1 (201,6) | detalle | «Un sillón de virrey se vende: tiene precio.» | rótulo (la etiqueta «250 000 pesos») |
| 0,10 | Perú, mil seiscientos noventa y seis. | M2 | la regla **marca** 1696 (entra en «1696», 0,90) | 59 % (760 px) | 1 (203,6) | general | «Estoy en el Perú, en 1696.» | rótulo de la regla «1696 · Perú, virreinato» + movimiento (el disco que entra) |
| 3,00 | Un comerciante paga doscientos cincuenta mil pesos por ser virrey. | M3 | el comerciante **paga** frente al sillón | 50 % (640 px) | 1 (198,6) | medio | «Un comerciante, el conde de Cañete, compró el cargo de virrey.» | rótulo «el conde de Cañete, comerciante» (la regla sale entre 4,0 y 4,6 s) |
| 6,94 | Debajo, el corregidor cobraba el tributo en su provincia. | M4 | el eje **baja** del sillón al corregidor | 47 % (600 px) | 1 (204,5) | general, eje vertical | «Debajo del virrey hay otro cargo: el corregidor, que cobra.» | rótulo «corregidor» sobre su figura + la línea del eje (la palabra «debajo» coincide con la imagen) |
| 10,28 | Cada indio varón adulto debía pagar de cuatro a nueve pesos al año. | M5 | la base **aparece** y paga | 33 % (420 px) | 1 (205,9) | general, tres pisos | «Abajo, cada indio pagaba de 4 a 9 pesos al año.» | rótulo «4 a 9 pesos al año» junto a la fila |
| 14,52 | Y ese cargo también se vendía, desde mil seiscientos setenta y ocho. | M6 | la etiqueta de precio **se cuelga** del corregidor | 70 % (900 px) | 1 (197,7) | medio | «El cargo de corregidor también se compraba, igual que el de virrey.» | rótulo «en venta desde 1678», con la misma forma que la etiqueta del sillón (la semejanza enlaza los dos cargos) |
| 18,50 | Cobraba incluso a los que la ley eximía. | M7 | la base **crece**: entran las figuras claras | 44 % (560 px) | 1 (204,1) | general | «Cobraba también a los que no debían pagar.» | luz (las figuras claras son los exentos) + rótulo «también a los exentos» |
| 20,84 | Al que no podía pagar, se lo sacaban a la fuerza. | M7b *(en curso)* | la vara **baja** sobre la fila, sin golpe | ≈ 44 % (la base); la vara ≤ 30 % *(propuesta)* | 1 | general | «El cobro se hacía a la fuerza.» | movimiento (la vara, peso `pesado`, sin sonido según AV-1) |
| 23,72 | Una revisión de fines de la década de mil setecientos veinte lo descubrió: | M7c «1720» *(en curso)* | la regla **vuelve** y marca un tramo a fines de la década de 1720 | regla a lo ancho; libro cerrado ≈ 40 % *(propuesta)* | 1–2 | general | «Esto lo descubrieron unos treinta años después, en una revisión.» | rótulo en la regla «revisión · fines de la década de 1720» + movimiento (el tramo se marca en «1720», 25,52) |
| 27,60 | para ganar más, los corregidores llevaban dos cuentas. | M8 | el libro **se abre** en dos columnas | 59 % (760 px) | 2 (164,9) | detalle | «El corregidor llevaba dos cuentas.» | rótulos «COBRÓ» y «DECLARÓ» en «dos cuentas» (30,12) |
| 30,92 | En una anotaban a los indios que cobraban. | M8 | la pluma **llena** «COBRÓ» | 59 % | 2 | detalle | «En una, a quienes cobraba.» | movimiento (la pluma) + el rótulo «COBRÓ» ya encendido |
| 33,32 | En la otra, a los que declaraban. | M8 | la pluma **llena** «DECLARÓ», y queda más corta | 59 % | 2 | detalle | «En la otra, a quienes declaraba.» | movimiento (la pluma se detiene antes) |
| 35,38 | La segunda era más corta. | M9 | las columnas **no cuadran** | 70 % (900 px) | 3 (132,2) | detalle más cerrado | «Declaraba menos de los que cobraba.» | luz (el fondo cae a sombra y el libro queda iluminado) + la diferencia de largo |
| 36,46 | *[C1 · 1,60 s, sin voz ni música]* | M9 quieto | **nada se mueve** | 70 % | 3 | detalle | «¿Y la diferencia?» (la pregunta queda abierta) | la quietud |
| 38,06 | **La diferencia se la quedaba el corregidor.** | **M10 · GOLPE** | el recuadro rojo **encierra** las filas de más (38,18 → 40,24, `solemne`) | **92 % (1180 px, el mayor)** | **4 (114,9, el más oscuro; fondo casi negro)** | **primerísimo** | «Lo que cobraba de más y no declaraba, se lo quedaba él.» | **rojo** (el recuadro y «la diferencia», la única vez a tamaño grande) + luz (el libro claro sobre tinta) |
| 40,24 | *[C2 · 1,16 s]* | M10 quieto | **se queda** | 92 % | 4 | primerísimo | (asienta el golpe) | el rojo quieto |
| 41,40 | La venta de cargos duró hasta mil ochocientos doce. | M11a *(en curso)* | el sillón **vuelve vacío**, con su precio | 55 % (700 px) | 1 (205,6) | general | «Esto no fue un caso: los cargos se vendieron hasta 1812.» | rótulo «hasta 1812» (ver nota 5) |
| 44,48 | ¿Y el comerciante que compró el virreinato? | M11b *(en curso)* | el sillón **se acerca** (el rótulo de 1812 sale) | ≈ 70 % *(propuesta)* | 1 | medio | «Volvemos a Cañete.» | movimiento (el acercamiento lento, `solemne`) |
| 46,60 | El conde de Cañete nunca se sentó en el sillón. | M11b | el sillón **sigue vacío**; vuelve el nombre | ≈ 70 % | 1 | medio | «Pagó y nunca ocupó el cargo.» | rótulo «el conde de Cañete», en el mismo lugar y letra que en M3 (es un ancla) |
| 49,42 | Murió en el viaje, antes de llegar a Lima. | M11b | el sillón **se queda** vacío | ≈ 70 % | 1 | medio | «Murió antes de llegar.» | ninguna nueva: la voz manda y la imagen calla |
| 51,52 | *(cola de 2,06 s, sin voz)* | M12 | **precio arriba, cobro abajo**: la base cargada bajo el sillón | 47 % (600 px); la base es el 48 % de la zona segura | 1 (203,1) | general, quieto | «Se compraba arriba y se cobraba abajo.» | la composición vertical (sillón arriba, libro y fila abajo) + el rojo chico de la diferencia |
| 53,60 | *(sello)* | M12 | el anillo de la regla **se cierra** (0,4 s) y empalma con M1 | regla a lo ancho | 1 | general | «Terminó.» | movimiento (el trazo de pluma) + el tic de pluma (AV-1, H2) |

## 1. La curva de intensidad visual (0–100), beat por beat

| Seg. | Beat | Intensidad | Por qué |
|---|---|---|---|
| 0,00 | M1, el cuadro 0 | 45 | El objeto y la cifra: es la promesa, no el clímax |
| 0,10 | M2, la regla | 40 | Afinidad: el papel y el anclaje |
| 3,00 | M3, el comprador | 50 | Primera relación (persona con objeto) |
| 6,94 | M4, el eje | 40 | Exposición; la escala baja |
| 10,28 | M5, el tributo | 45 | Aparece la base |
| 14,52 | M6, el corregidor en venta | 50 | Salto de escala (de 47 a 70 %) |
| 18,50 | M7, los exentos | 50 | La base crece |
| 20,84 | M7b, la fuerza | **60** | El segundo punto más alto antes del golpe. Es el riesgo de la curva (nota 3) |
| 23,72 | M7c, 1720 | 45 | Respira: un cambio de tiempo, no de tensión |
| 27,60 | M8, dos cuentas | 55 | Empieza la escalera de tono (de 1 a 2) |
| 30,92 | M8, «COBRÓ» | 60 | La pluma escribe |
| 33,32 | M8, «DECLARÓ» | 65 | La columna queda corta |
| 35,38 | M9, «más corta» | 70 | Tinta 3 y plano cerrado |
| 36,46 | C1, la quietud | 75 | La quietud sostiene la pregunta |
| **38,06** | **M10, el golpe** | **95** | **El más oscuro, el más grande, el único rojo grande y el único primerísimo** |
| 40,24 | C2, el respiro | 80 | El golpe quieto |
| 41,40 | M11a, 1812 | 40 | Vuelve el papel: afinidad |
| 44,48 | M11b, la pregunta | 45 | |
| 46,60 | M11b, «nunca se sentó» | 50 | El remate: es el segundo giro, pero en papel |
| 49,42 | M11b, la muerte | 45 | |
| 51,52 | M12, la imagen quieta | 30 | El cierre queda quieto ≥ 1,5 s (2,06 s) |
| 53,60 | El sello | 35 | |

**¿El golpe es el pico? Sí, con dos condiciones.** M10 es el cuadro más oscuro (114,9), el más grande (1180 px) y el único en
primerísimo plano, y lleva el único rojo grande. Pasa la puerta de V1 («en grises, ¿es el golpe el cuadro más oscuro y más
grande?»). Las dos condiciones:
1. **El salto de tono hacia el golpe es el más chico de la escalera:** de M7 a M8 baja 39 niveles; de M8 a M9, 33; de M9 a
   M10, solo 17. El golpe gana por su valor absoluto, pero no por el contraste con el cuadro anterior. La intensidad la da
   el contraste, no el valor solo (Block). Ver la nota 2.
2. **M7b no puede pasar de 60.** Es la única acción violenta del short y llega antes del golpe. Si la vara se mueve más
   rápido que el trazo rojo, o lleva sonido, o la escala crece, la curva medida en V2 tendrá un pico falso en 21 s.

Cambia respecto de la biblia: la biblia ponía el tributo en 60 y el golpe en 80. Aquí el tributo baja a 45 (es contexto), M7b
entra en 60 y el golpe sube a 95, para que lo separen 20 puntos de todo lo anterior.

## 2. La regla de Karma: cada short es un chisme aparte

- **¿Sabe dónde y cuándo está antes de 12 s? Sí, a los 2,5 s.** La voz dice «Perú, 1696» (0,10–2,50) y la regla escribe
  «1696 · Perú, virreinato» desde 0,90. El quién llega con el rótulo «el conde de Cañete, comerciante» (3,00).
- **El contexto no termina antes de 12 s:** termina a **14,14 s** («al año»), 2,1 s tarde (`av1.md`). Es la parte del
  sistema de la serie que no se cumple (nota 4).
- **El salto a 1720 pone en riesgo el «cuándo».** El short se ancla en 1696 y a los 23,72 s salta unos treinta años. Si M7c no
  lo muestra en la misma regla del anclaje, quien llega suelto le atribuye la doble cuenta al tiempo de Cañete. Eso es
  justamente lo que el reparo del Escribano quiso evitar (nota 1).
- **¿El cierre es un final? Sí.** La pregunta del cuadro 0 («¿quién compraba un virreinato?») queda contestada: un
  comerciante que pagó y nunca se sentó. Después, imagen quieta de 2,06 s, sello y bucle. No hay «continuará».
  Condición: el short cuenta dos historias (la de Cañete arriba y la del corregidor abajo), y las une **solo** la imagen de
  M12. Si M12 no se lee a 360 px, el final se siente como un dato suelto sobre Cañete (nota 6).

## 3. Carga

**Conceptos nuevos: 4.**
- Contexto (2, como pide la biblia): **corregidor** (6,94) y **tributo** (10,28).
- Después del contexto (2 más): **exentos** (18,50) y **la revisión de 1720** (23,72), que es un marcador de tiempo.
- La venta de cargos y la doble cuenta son el tema, no se cuentan.
- Es manejable porque cada uno llega con su imagen y su rótulo en el mismo segundo (±0,5 s).

**Nombres y cifras nuevos: 9 en 53,6 s, unos 10 por minuto.** Son Perú, 1696, 250 000, Cañete, 4 a 9, 1678, 1720, 1812 y
Lima. La meta de los episodios es ≤ 6 por minuto (`historia/CLAUDE.md` §8). Un short es más denso, pero hay tres años
después de 1696 (1678, 1720 y 1812). Además, 1678 y 1812 caen **fuera** de la regla de la serie (1696–1784), así que no se
pueden ubicar en ella. Es un aviso, no un bloqueo (nota 7).

**Rótulos por plano** (el máximo es 2 nuevos y 4 encendidos):

| Plano | Nuevos | Encendidos | ¿Repite la voz? |
|---|---|---|---|
| M1 | 1 | 1 | No |
| M2 | 1 (regla) | 2 | No: la voz dice «Perú, 1696» y el rótulo agrega «virreinato» |
| M3 | 1 | 3 (precio, regla, Cañete) | No: agrega el nombre, que la voz no dice |
| M4 | 1 | 2 | Es solo el término clave, en su referente |
| M5 | 1 | 1 | La cifra, que es un dato clave, permitido |
| M6 | 1 | 2 | Casi: «en venta desde 1678» frente a «se vendía, desde 1678». Se acepta como dato clave |
| M7 | 1 | 1 | No: agrega el término «exentos» a la paráfrasis de la voz |
| M7b | 0 | 0–1 | — |
| M7c | 1 | 1 | Usar la misma palabra que la voz, **«revisión»**, no «revisita» (el término clave se repite igual) |
| M8 | 2 | 2 | Son las cabeceras en su referente. Se aceptan |
| M9 | 0 | 2 | — |
| M10 | 1 | 3 | «la diferencia» repite una palabra, pero es el término clave en su referente. Se acepta |
| M11a | 1 | 2 | **Sí:** «cargos en venta hasta 1812» casi transcribe «La venta de cargos duró hasta 1812» (nota 5) |
| M11b | 1 | 2 | No |
| **M12** | 0 | **5** (precio, regla, «COBRÓ», «DECLARÓ» y «la diferencia») | **Pasa del máximo de 4** (nota 6) |

## 4. Notas para Dibujo y para Mairena

Orden de prioridad: rigor > emoción > historia > ritmo > ojo.

| # | Seg. | Prioridad | Silla | Nota |
|---|---|---|---|---|
| 1 | 23,72–27,60 | **rigor** | Dibujo (M7c) | El salto a 1720 tiene que verse en **la misma regla** del anclaje: la regla vuelve, se marca un **tramo** «fines de la década de 1720» (no un año exacto: Quiroz no lo da) a la derecha de 1696, y lleva el rótulo «revisión · fines de la década de 1720». El tramo entra en «1720», a los 25,52 s. Sin esto, la imagen deja que la doble cuenta se atribuya a 1696. El libro puede entrar cerrado para preparar M8. Escala propuesta: la regla a lo ancho y el libro ≈ 40 %, con tinta 1–2. |
| 2 | 35,38–38,06 | emoción | Dibujo (M9) | El salto de tono de M9 a M10 es de 17 niveles, el menor de la escalera (39 y 33 antes). Que M9 suba a sombra clara (gris medio ≈ 150, tinta 3) y deje el casi negro solo para M10, para que el corte al golpe sea **el mayor salto de tono del short** (≥ 35 niveles). Se comprueba en la hoja de grises. |
| 3 | 20,84–23,72 | emoción | Dibujo y Animación (M7b) | La vara es el único gesto violento y va antes del golpe. Debe quedar por debajo del golpe en todo: tinta 1 (papel), vara ≤ 30 % del alto útil, peso `pesado`, sin sonido (AV-1) y menos px/s que el trazo rojo de M10. Si no, la curva medida tendrá un pico falso en 21 s. |
| 4 | 10,28–14,14 | historia | Mairena y Dirección | El contexto termina a 14,14 s, no antes de 12. El dónde y el cuándo ya están a los 2,5 s, así que la prueba de Karma no se cae. La cifra «4 a 9 pesos al año» puede entrar en «cuatro» (12,42 s), dentro de la tolerancia de ±0,5 s. Si Dirección no quiere recortar voz (no se puede quitar «adulto»: es reparo del Escribano), que lo declare como excepción con motivo. |
| 5 | 41,40 | ojo | Dibujo (M11a) | El rótulo «cargos en venta hasta 1812» transcribe la voz. Que quede en **«hasta 1812»**, colgado de la etiqueta del precio, para que el año se ate al sillón y no flote. |
| 6 | 51,52–53,60 | historia | Dibujo (M12) | M12 lleva 5 rótulos encendidos, y a 360 px las cabeceras y «la diferencia» no se leen. Que salgan «COBRÓ» y «DECLARÓ», y que quede el recuadro rojo con las filas de más, a un tamaño que se lea en el celular. Es la imagen que une las dos historias («se compraba arriba, se cobraba abajo»): si no se lee, el final se queda solo en Cañete. La base en el 48 % de la zona segura **vale** (la diferencia con el 50 % de la biblia no se percibe): Estructura no pide bajar el sillón. |
| 7 | 14,52–18,16 | ritmo | Mairena | Hay 9 nombres y cifras en 53,6 s. Propuesta para aliviar el oído sin perder el dato: la voz dice «Y ese cargo también se vendía.» y el año 1678 queda **solo en el rótulo** («en venta desde 1678»), porque la pantalla aporta la fecha exacta. Se ganan unos 1,5 s. Si el año pesa en la historia, que se quede: es un aviso, no un bloqueo. |
| 8 | 6,94–20,84 | ojo | Dibujo (M4–M7) | La etiqueta del precio cambia de un cuadro a otro: «250 000 pesos» en M4, nada en M5, «250 000» en M6 y nada en M7. Es un punto de anclaje: que quede **en todos** los cuadros donde se ve el sillón, con el mismo texto, escalada con él. |
| 9 | 44,48–49,42 | ojo | Dibujo (M11b) | «el conde de Cañete» vuelve en el mismo lugar respecto del sillón y en la misma letra que en M3, para que se reconozca como la misma pieza. |
| 10 | 38,18–40,24 | ritmo | Animación (para V2) | En el short, lo que más se mueve es el trazo rojo de M10. Que la pluma de M8 y el acercamiento de M11b vayan más lentos. La curva de V2 debe medir la diferencia entre cuadros, para que el corte de M9 a M10 cuente como actividad. |
| 11 | — | historia | Dirección (biblia, Enseñar) | La pregunta de transferencia («si el cargo costara el doble…») pide una relación causal entre la compra y el cobro que el short **no dice**, a propósito por rigor: solo la sugiere M12 [INF]. Propongo medir lo que el short sí enseña: «Si un corregidor declarara a todos los indios que cobró, ¿qué perdería él? ¿Por qué?». Se contesta con la doble cuenta, sin necesidad de la inferencia. |

## Lo que no se midió

- La curva es declarada, no medida: se mide sobre el animatic en V2.
- Las escalas de M7b, M7c, M11a y M11b son encargos, porque esos cuadros están en curso. Las demás salen del «dominante» de
  Dibujo, que es una cifra de coordenadas, no una medición sobre el raster.
- Tiempo de trabajo de estas sillas: humano `null`, agente `null`, render `null`. No hubo commit ni se tocó `videos/00x-*`.
