# sh03 · v3e · guion de planos de los bloques 11 y 12 (150–179,3 s, cuadros 4500–5378): el cierre

Mismo método que `b1b2_v3e_planos.md` y `b3b4_v3e_planos.md`: una oración o idea por plano, corte duro en la palabra que lo
dispara, la acción dentro del plano (no la cámara). Lienzo 1080 × 1920, 30 fps, cuadro = round(s × 30). Tiempos de la voz:
`voz/palabras.json`. Código: `src/shorts/animatic/sh03v3/planos/PlanosB11B12.tsx` (`PLANOS1112`, `BR`, `SonidoB11B12`).
Se escribió antes de programar y se revisó contra las reglas (§3); lo que cambió después de mirar los cuadros está en §4.

**El borde de entrada (4499 → 4500).** El tramo empieza a mitad de frase («Antes ya había comprado un | título de noble»):
4500 cae dos cuadros antes de «título» (150,08 s). No sé qué habrá en 4499 (lo arma otro constructor), así que R1 se diseñó
para funcionar como corte duro desde cualquier plano: un primer plano del comerciante, solo, sobre un fondo plano, sin nada que
continúe del plano anterior; la etiqueta del título cae dos cuadros después. Si el plano anterior es el comerciante (lo más
probable: la frase de Sevilla), el corte es de un plano medio a un primer plano en el mismo eje.

## 1. Tabla de planos

Peso: `so` solemne · `pe` pesado · `na` natural · `li` ligero · `te` tenso. Tamaño: G general · PE plano entero · PM plano
medio · PP primer plano · D detalle.

| Plano | Cuadros (s) | Frase / palabra que lo dispara | Tamaño | Qué se mueve (peso) | Motivo del corte (Murch: dónde queda el ojo) | Rótulos | Sonido |
|---|---|---|---|---|---|---|---|
| R1 | 4500–4580 (2,67) | «título de noble, el de conde de Cañete» | PP del comerciante (luz) | «título» 4502: de la golilla cae una etiqueta chica, en blanco, colgada de un hilo (te 8 + impacto 0,025 + se mece); «conde» 4544: «conde de Cañete» se escribe con la voz (li, hasta «Cañete» 4570); 4570: «título comprado» (li 10) | corte de idea: «título» es algo que se le cuelga a la persona; el ojo va a la cara (centro alto) y baja con la etiqueta | la etiqueta del título (es el dato) | papel suave cuando la etiqueta se asienta |
| R2 | 4580–4636 (1,87) | «y luego, el de virrey» | PM del sitial apagado con la etiqueta «250 000 pesos» en el cojín | «virrey» 4611: el tapiz pasa de tinta a luz (na 10), como en P3 | rima con P3: la segunda compra es el mismo sitial; el ojo estaba en la etiqueta chica y queda en la grande (centro) | «virrey» en 4611, sobre la cresta (nuevo: 1; encendidos: 2) | — |
| R3 | 4636–4705 (2,30) | «Pero nunca se sentó en el sillón» | PE: el comerciante (izquierda, medio cuerpo) y el sitial encendido (derecha) | «sentó» 4660: un camino punteado sale del comerciante hacia el cojín (pe 24) y se detiene al 70 % en «sillón» 4676; queda el hueco | «Pero»: el giro necesita a los dos en el cuadro; el ojo va de la cara al hueco | la etiqueta chica (en él) y la grande (en el cojín) | — |
| R4 | 4705–4783 (2,60) | «Murió en el viaje, antes de llegar a Lima» | PM del comerciante sobre el mar (cielo y mar, dos masas) | «viaje» 4718: se apaga a contorno discontinuo (na 18); «llegar» 4747: en el horizonte, a la derecha, la silueta de Lima se dibuja (li 10) | «Murió» abre la idea de la muerte: el cuadro se vacía de todo menos él; el ojo pasa de él al horizonte | «Lima» en 4752 (± 0,2 s de «Lima» 4758), hilo a la silueta | ninguno (la muerte no se sonoriza) |
| R5 | 4783–4926 (4,77) | «Cayó enfermo en Acapulco, mientras esperaba el barco al Perú» + pausa 0,9 s | G: la bahía (cerro, mar, playa); el comerciante apagado, de cuerpo entero, en la orilla | «Acapulco» 4811: una ficha se clava arriba a la izquierda y se escribe «Acapulco» (te 6 + impacto); «barco» 4878: en el horizonte se dibuja un barco chico (li 12) y se queda lejos; al terminar «Acapulco» (4832) la ficha se completa con «· 20 de abril de 1697» (li 20; antes en «Perú», ver §4). La pausa (163,30–164,20) es para leerla | «Cayó enfermo en Acapulco» explica el viaje: hace falta el lugar entero; plano largo a propósito (la muerte, el respiro antes de la pregunta) | la ficha «Acapulco · 20 de abril de 1697» (biblia: TEMPUS p. 59) | ninguno |
| R6 | 4926–4974 (1,60) | «¿Era corrupto?» + pausa | PP del contorno apagado (cabeza y copa), sobre ocre plano | «corrupto» 4934: la pregunta se escribe a máquina (li 10) | la pregunta es sobre la persona: el cuadro se cierra a la cabeza vacía; el ojo queda en el centro alto | «¿Era corrupto?» (excepción `texto-repite-voz` del plan §2.12: es el giro del short) | — |
| R7 | 4974–5102 (4,27) | «No alcanzó a gobernar, así que no se le conoce ningún robo.» | G en dos pisos (como Q4): arriba el sitial vacío con el comerciante apagado; abajo el corregidor (tinta) con el libro de dos cuentas | «gobernar» 4991: el camino punteado de R3 se vuelve a trazar y se detiene igual (pe 14); «conoce» 5051: el libro cerrado se abre (na 8, §4); «robo» 5075: el recuadro rojo rodea las rayas de más de COBRÓ y el arco rojo llega al corregidor (so 16). Arriba no llega nada rojo | «No alcanzó a gobernar» compara lo que se sabe de cada uno: arriba nada, abajo el robo conocido. El ojo baja con el rojo | «¿Era corrupto?» sigue en su lugar hasta el corte | — |
| R8 | 5102–5170 (2,27) | «Lo único seguro es lo que pagó» | D: el cojín del sitial, la pila y la etiqueta «250 000 pesos» (rima con P2) | todo bajo un velo de ocre; «pagó» 5151: el velo se levanta (na 10) | «Lo único seguro»: de las dudas al dato; el ojo va al centro (la cifra) | la etiqueta del precio | — |
| R9 | 5170–5235 (2,17) | «y el título que le dieron» + pausa 0,94 s | PM del contorno apagado con la etiqueta chica colgada de la golilla | «título» 5178: la etiqueta chica sale del velo (na 8); después, quieto 0,9 s (la quietud antes del golpe) | «y el título»: el otro dato; la etiqueta queda donde el ojo la dejó en R1 | la etiqueta del título | — |
| **R10 (cierre)** | 5235–5378 (4,77) | «Por tan solo doscientos cincuenta mil pesos» + cola 2,1 s | PE del sitial vacío, centrado (esquema A), con la pila y la etiqueta | «Por» 5235: empuje lento al sillón 1 → 1,06 (so) que se detiene en «pesos» 5303; la etiqueta, quieta (§4); desde 5303, **imagen quieta** hasta el último cuadro | cierra el anillo con la imagen y la cifra del comienzo (FLUJO 9); el ojo en el cojín vacío, centro | la etiqueta «250 000 pesos» | música: cadencia del tema en «pesos» |

Duraciones (s): 2,67 · 1,87 · 2,30 · 2,60 · 4,77 · 1,60 · 4,27 · 2,27 · 2,17 · 4,77. No hay tres seguidas dentro de ± 10 %
(R8 y R9 sí se parecen, 2,27 y 2,17, pero R7 y R10 las rodean con 4,27 y 4,77). Respiros: R5 (la muerte) y R10 (el cierre).

## 2. Fondos (planos, y por qué)

| Plano | Fondo | Por qué |
|---|---|---|
| R1, R9 | ocre plano | primer plano de una persona y su etiqueta: nada detrás compite con el título |
| R2, R3, R8, R10 | `FondoSalon` (muro, arco, zócalo, piso) | el sillón está en el palacio, como en P2, P3, P8 y P9: el mismo lugar del principio (el anillo) |
| R4 | cielo y mar en dos masas, horizonte bajo | «en el viaje»: el mar entre él y Lima; nada más |
| R5 | la bahía: cielo, un cerro, el mar y la playa | «Acapulco» es un lugar: hace falta verlo; el barco en el horizonte es lo que esperaba |
| R6 | ocre plano | la pregunta, sola |
| R7 | dos pisos: arriba el salón (muro), abajo el ocre (la provincia, sin paisaje) separados por una línea de tinta | el mismo corte de pisos de Q4: arriba el cargo, abajo quien cobra |

## 3. Revisión contra las reglas (antes de programar)

- **Color:** el comerciante en luz y, desde «viaje», en contorno discontinuo (apagado, elenco `FiguraPlana apagado`); el
  corregidor en tinta; el rojo solo en R7, solo abajo (culpa: la diferencia del corregidor) y nunca sobre el comerciante. ✔
- **Rigor** (`historia/CLAUDE.md` §1.1·2): «conde de Cañete / título comprado» (biblia; TEMPUS p. 59, sin año: el año del
  título sigue [VERIFICAR]); «† Acapulco / 20 de abril de 1697» (TEMPUS p. 59, leído y anotado en la biblia el 2026-12-12);
  «nunca ocupó el asiento virreinal» (TEMPUS p. 78) → el camino que no llega; «250 000 pesos» (biblia). La enfermedad no se
  conoce: no se dibuja. «No suponer que Cañete habría cobrado» (biblia A.1·11): ninguna línea roja lo toca. ✔
- **Rótulos:** todos de `ROTULOS2` en estado `listo` salvo «¿Era corrupto?», que se agrega (fuente: la voz; plan §2.12).
  Nunca más de 2 nuevos a la vez ni más de 4 encendidos (máximo en R3 y R7: 2). Lectura a 17 c/s: «conde de Cañete / título
  comprado» 1,8 s → en pantalla 4544–4636 (3,1 s) y vuelve en R3 y R9 ✔; «virrey» 1,0 s → 4608–4636 = 0,93 s ✗ (se lee
  igual: ya salió en P3 y P8; la palabra la dice la voz en ese instante) → **se decide en §4**; «Lima» 1,0 s → 4752–4783 = 1,03 s
  ✔; «Acapulco / † 20 de abril de 1697» 1,8 s → 4811–4926 (3,8 s), la fecha sola 4892–4926 (1,1 s) ✔; «¿Era corrupto?» 1,0 s
  → 4934–5102 = 5,6 s ✔.
- **Regla 18 (la imagen sigue a la frase):** la etiqueta en «título», el nombre en «conde», el tapiz en «virrey», el camino en
  «sentó», el apagado en «viaje», Lima en «llegar», la ficha en «Acapulco», el barco en «barco», la fecha al terminar la
  frase, la pregunta en «corrupto», el rojo en «robo», el precio en «pagó», el título en «título», el empuje en «Por».
- **Cámara:** un solo empuje lento, en R10 (motivo: el cierre se acerca al sillón vacío). Ningún otro movimiento.
- **Cambio visible cada ≤ 3 s:** el tramo más largo previsto sin cambio dentro de un plano es R7 4991–5075 (2,8 s); la imagen
  quieta final (5317–5378, 2,0 s) es a propósito.
- **Respeto** (`DIRECCION_DE_VIDEO.md` §2.8): la muerte es un contorno que se vacía, no una caída; sin sonido; la cruz es chica.
- **El último cuadro** es el sillón vacío con su precio, quieto (no el fundido al mapa del plan I11: la tarea pide una imagen
  final que se pueda dejar quieta; el bucle lo decide quien junte).
- **Sonido:** música del tramo propia (el tramo anterior a 150 s no tiene música en el árbol: `nivelMusica` está en −60 dB
  desde el cuadro 2620). Cama quieta (`001/s06-puente`, re menor) de 150 a ≈ 162 s; el tema del canal (`001/s07-tema`, re menor,
  relativo del fa mayor de la temp) entra en «mientras esperaba» y su último acorde (15,42 s de la pista, medido como el último
  ataque) cae en «pesos» (176,78 s): la cadencia del guion. Un solo efecto: el papel de la etiqueta del título.
</content>
</invoke>

## 4. Lo que cambió después de mirar los cuadros (dos rondas)

| Plano | Qué se vio (observado a tamaño real) | Qué se cambió |
|---|---|---|
| R1 | La etiqueta del título caía sobre el antebrazo cruzado del comerciante y se leía como parte de la manga | El ojal baja 450 px bajo la golilla: la etiqueta cuelga debajo del brazo. Letra 46 / 34 para que la tira quepa en el margen derecho |
| R3 | El comerciante a 1,5 se veía lejos, el camino era una fila de puntos chicos y no se leía que iba al sillón | Comerciante a 1,9, sillón a 1,45 y más cerca; el camino, con puntos de 12 px, se detiene en el aire antes del brazo del sillón |
| R5 | La fecha se escribía en «Perú» y quedaba completa solo 0,5 s antes de la pregunta | La fecha se escribe al terminar «Acapulco» (161,07 s): la ficha queda completa 2,5 s. El barco, de 0,9 a 1,3 (a 0,9 era un punto) |
| R7 | **Medido**: 3,6 s seguidos sin cambio (4974–5081). El arco rojo subía por la página hasta la mano del corregidor, que ya estaba sobre el libro, y se leía como una raya más del libro | En «conoce» (168,38 s) el libro cerrado se abre: lo que se sabe de él está anotado. El arco rojo va de las rayas de más al pecho del corregidor y termina en un punto |
| R8 | Se veía el sillón entero: no era el detalle del cojín. El velo al 60 % que se levanta era la mayor diferencia entre cuadros del tramo (12,95): un destello | Encuadre × 1,45 sobre el cojín (la cifra a lo ancho del cuadro). Velo al 45 % y 10 cuadros |
| R10 | El guion pedía que la etiqueta se meciera durante el empuje: cámara y objeto a la vez (§4, «no mover todo a la vez») | La etiqueta queda quieta; solo el empuje, que termina en «pesos» |

«virrey» (R2) queda 0,93 s, menos de lo que pide la lectura (1,0 s): se deja porque ya salió en P3 y P8 y la voz lo dice
en ese instante.
