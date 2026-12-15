# sh03 · v3e · guion de planos de los bloques 7 y 8 (90–120 s, cuadros 2700–3599)

Mismo método que `b1b2_v3e_planos.md` y `b3b4_v3e_planos.md`: una oración o idea por plano, corte duro en la palabra que lo
dispara, la acción dentro del plano (no la cámara). Lienzo 1080 × 1920, 30 fps, cuadro = round(s × 30). Tiempos de la voz:
`voz/palabras.json`. Código: `src/shorts/animatic/sh03v3/planos/PlanosB7B8.tsx` (planos R1–R15, tiempos `PLANOS78` y `BR`,
y `SonidoB7B8`). `ArbolSh03.tsx` lo monta de 2700 a 3599 (líneas marcadas `// B7B8`).

**Bordes.** El tramo empieza en 2700, un cuadro antes de «comunidad» (90,02 s, cuadro 2701), y termina en 3599, dentro de «a
los» (119,96 s): la oración «En una, anotaban a los indios que cobraban» sigue en el bloque 9.

- **Entrada (2700).** No se sabe qué habrá en 2699 (otro agente rehace 0–90 s). R1 está hecho para funcionar como corte duro
  desde cualquier plano de los exentos: los cuatro exentos de cuerpo medio, en luz, sobre el campo, y arriba el corregidor
  en tinta. Lo nuevo (las cintas que suben de cada exento a su palma) empieza en el cuadro 2701, con «comunidad».
- **Salida (3599).** R15 es el detalle de la página de la izquierda del libro abierto: dos rayas escritas en la primera
  columna, la pluma levantándose hacia la tercera fila, sin cabecera (la cabecera «COBRÓ» es del bloque 9, en «cobraban»,
  120,60 s, cuadro 3618). El bloque 9 puede cortar en 3600 a cualquier plano del libro.

## 1. Tabla de planos

Peso: `so` solemne · `pe` pesado · `na` natural · `li` ligero · `te` tenso. Tamaño: G general · PM plano medio · PP primer
plano · D detalle.

| Plano | Cuadros (s) | Frase / palabra que lo dispara | Tamaño | Qué se mueve (peso) | Motivo del corte (Murch: dónde queda el ojo) | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| R1 | 2700–2737 (1,23) | «comunidad» (cierra la lista de exentos) | PM: los cuatro exentos abajo, el corregidor arriba | en «comunidad» 2701, de cada exento sube una cinta de plata a la palma del corregidor (pe 16, 2 c entre cintas) | la lista terminó: el corte muestra lo que la voz dijo antes, «cobraba incluso a…»; el ojo va de los cuatro (abajo) a la palma (arriba) | — | — |
| R2 | 2737–2785 (1,60) | «Al que no podía pagar, se lo» | PM de un tributario | en «no podía» 2746 pasa de `quieto` a `noPuede`: hombros arriba, palmas abiertas y vacías (na 12) | «Al que» nombra a una persona: de cuatro a uno, cerca; la cara queda en el tercio de arriba | — | — |
| R3 | 2785–2850 (2,17) | «sacaban igual, con amenazas» | G: los dos de cuerpo entero en su pueblo | en «sacaban» 2785 el corregidor tiende la palma (`cobra`, na 8); en «amenazas» 2824 la vara se inclina hacia el tributario (`amenaza`, pe 18) y su sombra se alarga por el suelo hasta sus pies (pe 18) | «sacaban» necesita a los dos: quien cobra (tinta, izquierda) y quien no puede (luz, derecha, la misma pose de R2) | — | — |
| R4 | 2850–2906 (1,87) | «o por la fuerza» + pausa 1,0 | G cerrado: el tributario de cuerpo entero | el hilo punteado de sus manos vacías sube hacia afuera, al corregidor (li 8, desde 2850); en «fuerza» 2863 la punta de la vara toca el suelo delante de sus pies (te 5, `impacto` 0,035 solo en la vara) y en ese cuadro el hilo se llena (te 5). La vara se retira (na 10, desde 2880). Quieto desde 2890 | la amenaza llega a sus pies: el plano baja a su altura. Nadie cae, nadie se mueve, no hay sonido | — | **ninguno** (no se sonoriza la violencia) |
| R5 | 2906–2991 (2,83) | «A fines de la década de 1720» | D: la regla del tiempo | el disco de 1696 (el del principio) y la regla; una punta recorre los años hasta fines de la década de 1720 y la línea recorrida se entinta (so 30, desde «fines» 2911); en «década» 2926 una llave cubre 1725–1730 (li 8) | cambio de tema (la investigación): un plano de papel, sin personas; el ojo sigue la punta de izquierda a derecha | «fines de la década / de 1720» en 2930 (nuevo, B7B8) | tic en la llave |
| R6 | 2991–3043 (1,73) | «con el virrey Castelfuerte» | PM de Castelfuerte en el salón | entra como aguada que baja (na 10); en «Castelfuerte» 3010 su rótulo | quién: la llave de R5 queda arriba a la derecha y el rótulo aparece en el mismo sitio | «virrey Castelfuerte / 1724-1736 · militar estricto»: primera línea y «1724-1736» en 3012 | — |
| R7 | 3043–3107 (2,13) | «un militar estricto, se volvió a» | PP: la cara y el tricornio | en «militar» 3047 alza el mentón (so 14) y se escribe «· militar estricto» | corte hacia adentro sobre la misma cabeza: el ojo no salta; el rótulo no se mueve | el mismo, completo desde 3047 (3012–3107: 3,2 s) | — |
| R8 | 3107–3157 (1,67) | «contar a los indios» + pausa | G: la fila de once (7 tributarios y los 4 exentos) | en «contar» 3107 el padrón se desenrolla bajo sus pies (na 20); en «indios» 3127 un punto de tinta sobre cada cabeza, de izquierda a derecha (li 4 c, retrasos que se acortan) | «contar» pide ver a todos: el único general de personas del tramo | — | hoja de padrón en 3107 |
| R9 | 3157–3235 (2,60) | «Ese recuento se llamaba revisita» | D: el padrón de cerca | en «recuento» 3164 la pluma escribe la cabecera del padrón (una línea de escritura, sin letras: na 26); en «revisita» 3204 el rótulo | el ojo baja de las cabezas al papel donde se las anota | «revisita / recuento de indios» en 3204, abajo (x 96, y 1500) | pluma en 3164 |
| R10 | 3235–3324 (2,97) | «y servía para saber cuántos tenían que pagar» + pausa | G: la fila de R8 | en «cuántos» 3269 una raya en el padrón bajo cada uno de los 7 adultos (li, cascada); bajo los 4 exentos, nada. En «pagar» 3299 las 7 rayas se engrosan (li 6) | volver a las personas: la raya cae bajo cada una; el hueco bajo los exentos se ve | el mismo rótulo, en el mismo sitio (3204–3324: 4,0 s) | — |
| **R11 (pico)** | 3324–3398 (2,47) | «Y la revisita descubrió el truco» + pausa | D: el libro cerrado sobre la mesa | el padrón está cruzado sobre el libro cerrado; en «descubrió» 3350 el padrón se desliza fuera (pe 12) y la tapa de tinta se abre sobre el lomo (pe 20): aparecen las dos páginas en luz | «descubrió»: el giro del tramo; la mancha de tinta que se vuelve luz es el cambio más grande del bloque | — | la tapa (carpeta) en 3352 |
| R12 | 3398–3458 (2,00) | «Con ayuda de caciques y curas» | PM: el cacique a la izquierda, el cura a la derecha, el libro abajo al centro | en «caciques» 3416 entra el cacique (luz, `mira`, aguada na 10) y una línea punteada de su mano al libro (li 8); en «curas» 3437 entra el cura (tinta, con su breviario) y su línea punteada (li 8) | los que ayudan rodean el libro: el ojo va de un lado al otro y vuelve al libro | — (la voz los nombra; plan §2.9) | — |
| R13 | 3458–3498 (1,33) | «los corregidores llevaban» | PM del corregidor detrás de la mesa | en «llevaban» 3482 el libro abierto se desliza hacia él y queda bajo sus manos (pe 14) | el sujeto de la oración: el libro es suyo | — | — |
| R14 | 3498–3565 (2,23) | «dos cuentas para ganar más» + pausa | D: el libro abierto, desde arriba | en «dos» 3498 se traza la cabecera y la guía de la columna de la izquierda (li 8); en «cuentas» 3507, las de la derecha (li 8). Quieto desde 3517 | «dos»: el número se ve en las dos columnas vacías | — | — |
| R15 | 3565–3600 (1,17) | «En una, anotaban a los» | D: la página de la izquierda | en «una» 3570 la pluma entra a la primera fila (na 8); en «anotaban» 3582 escribe dos rayas (na 6 c cada una) y se levanta | «En una»: corte hacia adentro, a una de las dos columnas | — | pluma en 3582 (corta, termina antes de 3600) |

Duraciones (s): 1,23 · 1,60 · 2,17 · 1,87 · 2,83 · 1,73 · 2,13 · 1,67 · 2,60 · 2,97 · 2,47 · 2,00 · 1,33 · 2,23 · 1,17. No
hay tres seguidas dentro de ± 10 % (máx./mín. ≤ 1,10, la regla de `direction/ritmo.ts`). Ráfaga en la amenaza (R1–R4) y en
la complicidad (R12–R15); respiros en la regla (R5) y en la revisita (R9–R11).

## 2. Fondos (planos, y por qué)

| Plano | Fondo | Por qué |
|---|---|---|
| R1 | campo plano abajo, cielo arriba (dos masas) | el corregidor arriba y los exentos abajo: los dos pisos, sin paisaje que compita con las cintas |
| R2 | campo plano | la persona sola; nada detrás de las manos vacías |
| R3 | `FondoPueblo` | la provincia donde manda: es el mismo pueblo de Q1–Q3 |
| R4 | campo plano con la línea del suelo | la sombra y la punta de la vara tocan el suelo: el suelo tiene que leerse |
| R5 | papel liso | el tiempo es un documento, como la regla del mapa; ningún lugar |
| R6, R7 | `FondoSalon` (R7 de cerca: solo el muro) | Castelfuerte es virrey: el mismo salón del sitial |
| R8, R10 | ocre plano (como Q4) | la fila ya aprobada; el padrón es el dibujo |
| R9 | ocre plano | el papel del padrón es la masa clara; el fondo no compite |
| R11–R15 | muro del salón y la mesa (como Q12) | el libro es de la misma casa que el arca y el libro de Q12 |

## 3. Revisión contra las reglas (antes de programar)

- **Color:** el corregidor, Castelfuerte y el cura en tinta (mandan o cobran); los tributarios, los exentos y el cacique en
  luz. El rojo no aparece en este tramo (es del golpe, bloque 9). ✔
- **Rótulos:** solo de `rotulos.md` sin `[VERIFICAR]`: «virrey Castelfuerte / 1724-1736 · militar estricto» (Q p. 96; Q p. 68)
  y «revisita / recuento de indios» (Q p. 68; S f. 445). Uno nuevo, con su fuente, agregado al final de `ROTULOS2` y de
  `rotulos.md` con el comentario `B7B8`: «fines de la década / de 1720» («a finales del decenio de 1720», Q p. 68; guion_resto
  §10). Nunca más de uno nuevo a la vez ni más de dos encendidos. Lectura (17 c/s): «fines de la década de 1720» 1,5 s → en
  pantalla 2930–2991 = 2,0 s ✔; Castelfuerte 2,8 s → 3012–3107 = 3,2 s ✔; «revisita / recuento de indios» 1,6 s → 3204–3324
  = 4,0 s ✔. El cacique y el cura van sin rótulo (plan §2.9: la voz los nombra; el cacique ya tuvo el suyo en 88,58 s).
- **Respeto a la fila:** de pie, derechos, alto ± 5 % (`filaTributarios`), ceño preocupado; nadie llora, ni cadenas, ni armas,
  ni cabezas gachas. «Amenazas o fuerza» sin violencia dibujada: la vara toca el suelo, no a la persona (plan §2.7); nadie
  cae. El que no puede pagar tiene la cabeza alta (`noPuede`: cabeza −6). ✔
- **Regla 18 (la imagen sigue a la frase):** cintas en «comunidad», manos vacías en «no podía», la palma en «sacaban», la vara
  en «amenazas» y en «fuerza», la regla en «fines», Castelfuerte en «virrey», el padrón en «contar», los puntos en «indios»,
  el rótulo en «revisita», las rayas en «cuántos», el libro en «descubrió», el cacique en «caciques», el cura en «curas», las
  columnas en «dos» y «cuentas», la pluma en «anotaban». Nada sale antes de su palabra.
- **Fidelidad:** la revisita fue «durante el gobierno» de Castelfuerte, no por su orden (guion_resto §10): la imagen no lo
  muestra ordenando nada; Castelfuerte solo está. La llave cubre 1725–1730 (la fuente dice «fines del decenio», no un año).
  Las rayas del padrón son esquemáticas (7 adultos, 4 exentos de este cuadro, no una cuenta real).
- **Cámara:** ninguna. Todos los cambios de tamaño son cortes.
- **Cambio visible cada ≤ 3 s:** el plano más largo dura 2,97 s (R10), y tiene cambio en 3269 y 3299.
- **Pico del tramo:** «Y la revisita descubrió el truco» (R11), el giro del guion (guion_resto §11, punto 4: «hasta ahí, el
  corregidor actúa sin testigos; desde ahí, alguien lo cuenta»). Se mide que sea la ventana más activa de 90–120 s.
- **Sonido:** tres acentos bajos (tic, hoja, carpeta) y dos plumas; ninguno en «amenazas» ni en «fuerza».

> Nota (vuelta 3): las posiciones y escalas finales están en `PlanosB7B8.tsx`; las correcciones hechas después de este guion, en `b7b8_v3e.md` §9.
