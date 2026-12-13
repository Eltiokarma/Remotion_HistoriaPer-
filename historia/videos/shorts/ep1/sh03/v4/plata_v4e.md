# sh03 · V4e · de dónde salía la plata (Q10–Q11)

**Pedido de Karma (2026-12-13), textual:** «En el segundo 49, cuando se indica que la plata tenía que subir, ¿se te ocurre otra
forma mejor de mostrar eso? Por ejemplo, mostrar las actividades económicas de las que sale ese dinero en vez de solo casitas y
demás formas poligonales.»

**Voz (sin cambios):** «El corregidor cobraba el tributo, y esa plata tenía que subir hasta las cajas reales, el tesoro del rey, e
iba anotada en las cuentas de un libro.» (V4 46,67–54,81 s, `voz/palabras.json`).

Hoja antes/después: `plata_v4e.jpg` (arriba V4d, abajo V4e; mismos cuadros V4).

## Qué cambió

| | V4d | V4e |
|---|---|---|
| Q10 «y esa plata tenía que subir» (V4 48,8–50,5 s, 1,77 s) | la cinta que sube por el mapa de P10 entre casitas y polígonos (`FondoProvincias`) | **tablero**: tres viñetas de dónde salían los pesos; cada una suelta su peso; las tres cintas se juntan y suben |
| Q11 «hasta las cajas reales, el tesoro del rey» (V4 50,5–53,0 s) | corte al arca en el salón | **el mismo tablero, sin corte**: el arca (negra, quien cobra) se anuncia punteada en «hasta», cae llena en «cajas», la cinta entra por la ranura; la coronita se enciende en «rey» |
| Q9, Q12, Q13, Q13b, voz | — | sin tocar (Q13 sigue usando `Camino` con el encuadre de P10) |

**Afirmación de la imagen (≤ 25 palabras):** los pesos del tributo salían del trabajo de los de abajo —la mina, las llamas, el
ganado— y todos iban a parar a la misma caja del rey.

### Las viñetas (`planos/vinetasPlata.tsx`)

| Viñeta | Qué se ve | Fuente (detalle en `biblia.md` · V4e) | Estado |
|---|---|---|---|
| Mina | el cerro con su bocamina y un tributario delante; rótulo «Potosí» | provincias del short = provincias de la mita de Potosí (Cole 1985, V4c); sueldo del mitayo de Potosí y del mingado (Seminario 2016, p. 395) | documentado; el uso del salario para el tributo, **[VERIFICAR]** (visto en el buscador) |
| Recua | tres llamas cargadas en fila (el trajín) | caravanas de llamas indígenas que abastecían las minas (Glave 1989, citado por un artículo visto en el buscador) | **[VERIFICAR]** para 1696 y su relación con el tributo (**inferido**). La más débil |
| Ganado | el tributario con su llama de la soga | kurakas que reunían el tributo con la venta de animales (dicc. U. de Pensilvania, TL007); collaguas que conmutaban el tributo en carneros de la tierra y los vendían en Potosí (s. XVI) | **[VERIFICAR]** para fines del XVII |

No van chuño, papa, lana ni obrajes: no hallé respaldo para esta región y fecha (ver biblia).

## Tiempos (cuadros V3; V4 = V3 − 21 en este tramo, medido con `retiempo.ts`)

| Palabra (V4 s) | Cuadro V3 | Qué pasa | Peso |
|---|---|---|---|
| «esa» 48,77 | 1484 (corte) | la mina ya está; la recua y el ganado entran a +2 y +5 c | ligero, 7 c |
| «plata» 49,03 | 1490–1496 | un peso sale de cada viñeta (cascada de 3 c); «Potosí» se escribe en 1494 | ligero |
| «tenía» 49,39 | 1501–1521 | las tres cintas van de cada peso a la horqueta | pesado, 16 c |
| «subir» 49,85 | 1512–1547 | la cinta principal sube por la derecha (arranca 0,15 s antes de «subir») | pesado, 35 c |
| «hasta» 50,11 | 1524 | el arca, punteada (el destino se anuncia 0,43 s antes) | ligero, 5 c |
| «cajas» 50,51 | 1537 | el arca cae llena; rótulo «cajas reales» en 1540; la cinta entra por la ranura en 1547 | pesado, 8 c + asienta |
| (después) | 1555 | el caudal (puntos) corre por las cintas | natural |
| «rey» 52,37 | 1592 | la coronita del arca se enciende | ligero, 8 c |
| «e iba» 53,01 | 1612 (corte) | Q12, el libro | — |

## Decisiones

- **Sin corte en «cajas».** Karma propuso «3–4 viñetas o un tablero que acumula»: en 1,77 s de Q10 las viñetas no se alcanzan a
  leer y desaparecerían. Juntando Q10 y Q11 quedan 4,3 s a la vista, y al cortar al libro la idea entera está en pantalla
  (actividad → pesos → cajas reales), como pide `CLAUDE.md` §8 («tableros que acumulan»). Es la ruptura de «un plano por idea»
  del montaje v3e en este tramo, a propósito.
- **Medallones** (el mismo recurso que el medallón de provincia de Q1/Q3) en V: la mina y el ganado arriba, la recua abajo al
  centro, para que las tres cintas converjan en una horqueta (la misma gramática de cintas que se juntan del `Camino`).
- **La subida se sigue leyendo:** la cinta sube por la derecha del arca y entra por la ranura desde arriba (no cruza el frente del
  arca). Llega con «cajas».
- **Color:** claro quien paga (tributarios, llamas, pesos y cintas en luz), negro quien cobra (el arca). Ocre del canal de fondo;
  carga de las llamas en el ocre de acento. Sin rojo (no hay culpa todavía: no se adelanta la doble cuenta ni el robo).
- **Personas:** dos tributarios de `filaTributarios(7, 1696, 'quieto')` (índices 3 y 5), del elenco `personajes2/` (chullo, cara
  del elenco, sin caricatura). La llama es nueva, hecha por código con las piezas de `personajes2/figura.ts` (cuello largo,
  orejas largas en punta, cola corta, patas finas); azar con semilla (`azar(1697)`) solo en el paso de la recua.
- **Rótulos:** dos nuevos en el tramo, nunca a la vez: «Potosí» (6 caracteres, 3,9 s en pantalla) y «cajas reales» (12, 2,4 s;
  a 17 c/s pide 0,7 s). Los dos alineados a x = 96 (margen izquierdo). No se nombran las otras actividades: los dibujos las dicen.
- **Sonido:** no agregué efectos. La cinta entra en el arca sobre «reales» (sílaba tónica), y la pausa siguiente cae 0,47 s
  después: un golpe ahí no coincidiría con la imagen. Q11 de V4d tampoco tenía efecto.

## Medidas y verificación

- `npx tsc --noEmit`: sin errores (**medido**). `npm run reglas`: 249 archivos sin violaciones (**medido**).
- Render del tramo V4 1380–1650 (271 cuadros, 9,045 s por ffprobe), en el contenedor de la sesión: 17 s de pared (**medido**,
  `date`; el de «antes», 44 s, incluyó el primer empaquetado). Tiempo humano: **desconocido**; tiempo de agente: **desconocido**.
- Cuadros mirados a tamaño real (540 × 960): 1463, 1475, 1490, 1500, 1508, 1516, 1530, 1560, 1580, 1595 (**observado**): las
  tres viñetas se distinguen (cerro con bocamina y persona; tres llamas con carga; persona con llama de la soga); la cinta no tapa
  ningún medallón; el arca punteada se lee como destino; los rótulos no se pisan con nada.
- **No corrí** `scripts/rejilla_cuadros.py` ni `composicion_comprueba.py` (la rejilla está escrita para 1920 × 1080).
- **Observado / inferido:** a 540 px de ancho los rostros de los medallones miden ~25 px: se leen como personas con chullo, no
  como expresiones. Que la recua se lea como «trajín» y no solo como «llamas» es **inferido**; falta la prueba con otra persona
  («¿qué ves?», «¿de dónde sale la plata?»).

## Pendiente

1. **[VERIFICAR]** las tres viñetas para fines del siglo XVII (ver `biblia.md` · V4e); la recua es la más débil. Varios hallazgos
   son de resultados del buscador: dia.upenn.edu y dialnet.unirioja.es no se pudieron abrir desde la sesión (dominios no
   permitidos en la red).
2. Aprobación de Karma del cambio de montaje (Q10 + Q11 sin corte).
3. Prueba de lectura con alguien sin contexto.
4. El primer cuadro de Q10 (V4 1463) muestra solo la mina; los otros dos medallones entran en 0,2 s. Si molesta, se ponen los tres
   desde el corte.
