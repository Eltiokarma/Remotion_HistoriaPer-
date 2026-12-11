# V0b · Pantalla (color, letra, alineación) · Ep. 3 fusionado

2026-12-11. Silla **Pantalla**. Trabajo sobre la biblia (`../../biblia.md`), la v7 (`../../../guion-v7.md`) y la v3 del Ep. 4 (copia de
trabajo de la sesión). Todavía no hay `guion-fusion-v1.md`: cuando Texto lo entregue, el reparto del rojo de §2 se coteja frase por
frase contra él.

**Skills cargados con la herramienta Skill, los tres** (`teoria-del-color`, `alineacion-visual:alineacion-visual`,
`skill-tipografico:skill-tipografico`). Frase de control de cada uno:

- `teoria-del-color`, §6 «Contraste y accesibilidad»: «El mismo color tiene varios contrastes según su papel.»
- `alineacion-visual`, §13 «Accesibilidad y cambio de soporte»: «Al cambiar de formato puede variar la coordenada; lo que debe
  sobrevivir es la **relación**».
- `skill-tipografico`, «El criterio en cuatro frases», n.º 3: «Las cifras son puntos de partida.»

**Nivel de las cifras.** Todo número de contraste y de distancia de este archivo es **cálculo** con las funciones del skill de color
(luminancia relativa WCAG, OKLab, simulación Machado 2009 con severidad 1). Script en el scratchpad de la sesión
(`pantalla/c.py`, `d.py`, `e.py`). Las opacidades se componen como lo hace el navegador (mezcla sobre sRGB codificado). Son pares de
colores planos: el texto entregado (antialias, grano, compresión de YouTube) queda **por debajo**, así que lo que pasa justo no
pasa.

Colores usados: paleta del Ep. 3 en `escenas.json` (fondo `#1c1b19`, papel `#ede4d3`, ocre `#c2a878`, rojo `#b3261e`, verde
`#5e6b4e`); tinta de texto `#231a12` (`Corcho.tsx`, `TINTA`); corcho medido `#6E4D32` (auditoría de color del 4-dic); ultramar del
gato `#1b2a8a` (`laboratorio/muestras/20-linea-de-tiempo/medir_bandos.py`; el PNG del gato no está en disco, así que es el valor de
referencia de la serie, no un píxel medido); flechas según `src/components/expediente/relaciones.ts`.

---

## 1. Pares de contraste

Umbrales (WCAG 2.2, que el canal usa como piso, lecciones C1): texto normal **4,5:1**, texto grande **3:1**, marcas gráficas (línea,
filete, flecha, silueta) **3:1** contra lo que tocan.

| # | Par (texto o marca / fondo) | Razón | Papel en el episodio | Veredicto |
|---|---|---|---|---|
| 1 | Papel `#ede4d3` sobre fondo `#1c1b19` | **13,64:1** | Cita a pantalla completa, tarjeta, subtítulo | Pasa con margen |
| 2 | Tinta `#231a12` sobre papel | **13,55:1** | Todas las fichas, cartulinas y actas | Pasa con margen |
| 3 | Ocre `#c2a878` sobre fondo | **7,51:1** | Riel, cifra ocre sobre negro | Pasa |
| 4 | Ocre sobre papel | **1,82:1** | El arco del canje y el rodeo de la mitad (s08–s09) cuando caen sobre papel | **Falla como texto y como marca (< 3:1).** El ocre nunca es letra sobre papel; como trazo sobre papel, con borde de tinta de 1–2 px |
| 5 | Rojo `#b3261e` sobre papel | **5,18:1** | Subrayado, encierro, filete, sello sobre papel | Pasa como marca. Como **texto**, no: lecciones C2 («el rojo nunca es color de texto sobre cartela») manda aunque el número pase |
| 6 | Rojo sobre fondo | **2,63:1** | Rojo sobre negro (tarjeta, cita, palabra clave) | **Falla texto y marca.** El rojo no va sobre fondo oscuro. Si hace falta, con contorno de papel de 2–3 px (papel/fondo 13,64; rojo/papel 5,18) |
| 7 | Rojo sobre corcho `#6E4D32` | **1,16:1** (gris `#5D5D5D` contra `#545454`; OKLab 0,028 en protanopía) | Hilo rojo de s15, flecha `dinero`, tachaduras que cruzan el corcho | **Falla como marca.** Todo rojo que toque corcho lleva contorno de papel de 2 px (papel/corcho 6,01) |
| 8 | Verde `#5e6b4e` sobre papel (o papel sobre verde: misma razón) | **4,51:1** | Tiza sobre la pizarrita (s01), *lavar* en tiza (s09) | **En el borde, sin margen:** la tiza con grano baja de 4,5. Pizarrita a `#4f5a43` (**5,79:1**, a 0,058 del verde en OKLab: se ve igual) o tiza ≥ 46 px (texto grande, 3:1) |
| 9 | Verde sobre fondo | **3,02:1** | — | Solo marca grande; nunca texto |
| 10 | Papel atenuado **al 55 %** sobre fondo (`#8F8A7F`) | **5,01:1** | Texto que baja en una ventana (opacidad fija de `COMPOSICION_PANTALLA` §5) | Pasa justo; no bajar de ahí |
| 11 | Pieza entera (cartela + tinta) **al 55 %** sobre corcho | texto **4,87:1**; cartela contra corcho **3,01:1** | Cartela vieja que queda a la vista | Pasa justo las dos; cualquier oscurecimiento extra del corcho la tumba |
| 12 | Solo la tinta **al 55 %** sobre su papel (`#7E7569`) | **3,59:1** | Si alguien atenúa el texto y no la cartela | **Falla.** Se atenúa la pieza entera, nunca la letra sola. Con la letra sola, ≥ 70 % (**5,61:1**) |
| 13 | Pieza entera **al 70 %** sobre corcho | texto **7,09:1**; cartela/corcho **3,87:1** | Alternativa de la auditoría de color (#9) | Pasa con margen. Recomendado para las cartelas ya leídas del corcho |
| 14 | Atenuado del motor (saturación × 0,4, brillo × 0,74) | texto **7,84:1** | Nivel único de `riel_compone` | Pasa |
| 15 | Ocre **al 55 %** sobre fondo (`#77694D`) | **3,21:1** | Rótulo ocre del riel apagado | **Falla como texto.** Ocre apagado ≥ 75 % (**4,80:1**) |
| 16 | Ultramar del gato `#1b2a8a` sobre ocre plano | **5,25:1**; OKLab 0,458 (≥ 0,405 en los tres daltonismos) | La sorpresa del gato (s14, E2) | Pasa con margen como silueta. Es el par más robusto del episodio: confirma E2 |
| 17 | Ultramar del gato sobre fondo | **1,43:1** | (por qué no fondo negro) | Falla: la silueta se pierde. Razón medida de E2 |
| 18 | Tinta sobre ocre | **7,46:1** | Texto sobre la cuña ocre del riel, cualquier letra sobre ocre | Pasa. Sobre ocre la letra es tinta, nunca papel (1,82) |
| 19 | Rojo contra tinta | **2,62:1** | El filete rojo de las 16 casillas en tinta (n.º 4) | **Falla si el filete toca la casilla.** El filete va por fuera, con 2 px de papel entre casilla y filete, para que se lea contra el papel (5,18) |
| 20 | Rojo contra ocre | **2,85:1** | Mancha roja del vale junto al arco ocre del canje (s09) | Marca bajo 3:1: no se tocan; 6 px de papel entre ellas |
| 21 | Subtítulo papel sobre caja de fondo al 80 % (peor caso: sobre blanco) | **7,15:1** (sobre papel 7,80) | Ficha de §3 | Pasa con margen. Con caja al 60 %: **3,59:1**, falla |

**Pares de daltonismo que hay que vigilar** (OKLab simulada; el cuaderno del skill vio problemas por debajo de ~0,06):

| Par | Normal | Peor simulación | Dónde se juntan | Qué hacer |
|---|---|---|---|---|
| Rojo / flecha `proteccion` `#3f5a34` | 0,220 | **0,040** (protanopía); luminancia 1,18:1 | s14: los diplomáticos y la marca roja de la pila en el mismo cuadro | Lo distingue la forma (cuadriculada contra trazo de corrector). No se tocan |
| Rojo / ocre `flujo` `#7d5a12` | 0,140 | **0,017** (deuteranopía) | Si la flecha `dinero` pasa a `flujo` (§2) | Para un deuterano «rojo» y «no rojo» se ven iguales; lo que lleva el sentido es la forma (lisa gruesa / hueca en curva) |
| Rojo / almagre `#7B2D18` | 0,115 | **0,057** (protanopía) | Subrayado rojo junto al marco INVESTIGADO de Torrico o Echenique | Aviso. La pestaña y la palabra INVESTIGADO ya hacen de señal |
| Rojo / verde de la paleta | 0,191 | 0,064 (deuteranopía) | Pizarrita verde con una marca roja | No se juntan en ninguna escena del episodio |

**Resumen de lo que falla en texto (< 4,5:1) y qué hacer:** rojo sobre fondo (2,63: nunca), ocre sobre papel (1,82: nunca; letra en
tinta), tinta sola al 55 % (3,59: se atenúa la pieza entera o al 70 %), ocre al 55 % sobre fondo (3,21: ≥ 75 %), verde/papel en el
borde (4,51: pizarrita `#4f5a43` o tiza grande), y la caja de subtítulo por debajo del 75 % de opacidad.

---

## 2. Reparto del rojo, escena por escena

Regla: rojo = **corrector** (subrayar, tachar, encerrar, señalar el dato), **culpa** (suma reconocida de más, deuda inflada, favor
obtenido) y **castigo** (sellos IMPUNE, APRESADO, EJECUTADO). Decisión de Gerson del 4-dic (lecciones, «Resueltas por Gerson» n.º 3:
«Nada más»). La **pérdida apagada** de CLAUDE §1.3 **no se usa** en este episodio: las pérdidas que hay son de víctimas (Novoa, las
personas liberadas) y el arbitraje del 4-dic fijó «nunca rojo sobre víctimas». Reserva de la biblia: **el rojo se borra solo en
s14**, y es la única vez que el corrector pierde.

Fuera de la cuenta, porque es constante de la serie: el cuadrito rojo de la ficha a máquina (CLAUDE §1.3). Aun así, **no puede haber
ficha a la vista en el cuadro del silencio de s14**.

Columna «Fuera del reparto»: lo que hoy piden la v7 o la v3 y choca con el color script de la biblia.

| Esc. | Acto | Rojo que queda | Tipo | Fuera del reparto y propuesta |
|---|---|---|---|---|
| s01 | I | Sello `APROBADO` de la carpeta (v7) · subrayado de la pila de 24 (v7) | culpa · corrector | La v3 suma **tres** rojos más en el mismo minuto: `12 200 000 PESOS` escrito y encerrado en el margen, la marca de «más de la mitad» sobre la pila y el renglón sin nombre del libro de cuentas. Son cinco rojos en 55 s y el acto I tiene uno. **Propuesta: los tres de la v3 van en grafito (tinta al 70 %), y cada uno se vuelve rojo cuando se paga**: la mitad en s13, el renglón en s12. El gancho los muestra a lápiz y el pago los entinta, así que el rojo llega como respuesta. La cinta roja del fajo (auditoría de color #5) pasa a marrón después de su golpe |
| s02 | I | ninguno | — | Filetes de `RECLAMO`, `DEUDAINT`, `PLAZO`, `MIDAS` en ocre (arbitraje C06, ya decidido) |
| s03 | I | ninguno | — | El circuito de las cuatro manos lo cierra el mismo sello `APROBADO` de s01 (es el mismo objeto, no un rojo nuevo). `CORRUPCIÓN`, `HUECO1/2` sin filete rojo (C06) |
| s04 | II | Subrayado de `948 500` (pieza `APR`) y el sello que vuelve | culpa · corrector | El silencio de s04 **deja** este rojo a la vista (biblia: así no se lee igual que s14). Sin rojo en `QUIN` (Novoa, víctima), `INTERV`, `VENC` (C06) |
| s05 | II | Subrayado de «me los firmara de preferencia» | corrector (culpa de la carta) | Ficha de Coz en tinta (n.º 4 de la v7). `ACUS` sin rojo (C06) |
| s06 | II | **Filete** de las 16 casillas; las casillas, en tinta | corrector (n.º 4) | `LOS CONSOLIDADOS` en tinta y papel, sin filete rojo (C06). La pila de 24 que vuelve sin voz trae su subrayado de s01 (mismo objeto). **Las barras 100/65 no entran:** el 65 % sale de la voz (biblia) y la tabla de descartes no lo deja en pantalla |
| s07 | III | ninguno | — | La v3 subraya en rojo `2 · CAMBIAR DEUDA INTERNA POR EXTERNA`. Es un encargo, no una culpa, y el acto III tiene un solo rojo (la mancha del vale). **Propuesta: subrayado en tinta.** La **flecha `dinero` roja Lima–Londres** de los pendientes de la v7 (§3, ESC 7) **sale**: el viaje es ocre (color script III: «el ocre viaja en el arco del canje»); hilo y flecha a Londres en `flujo` ocre, como hace la v3 |
| s08 | III | ninguno | — | Arco ocre del canje, flecha `contrato` (cardenillo), balanza. Bien como está en la v3 |
| s09 | III | **La mancha roja del vale** («manchados») | culpa | La v3 rodea **en ocre** la mitad que se volvió externa («no en rojo: es el dato, no la culpa»). La biblia, en cambio, pone «la mitad del canje (s09)» en la progresión del rojo sobre la pila. **Recomiendo la v3:** ocre. Es un dato con un `[VERIFICAR]` abierto (46 %), y un segundo rojo en el acto III le quita a la mancha del vale el lugar de única culpa. La progresión sobre la pila queda: s01 (24), s13 (la junta), s14 (se borra). Lo decide Dirección |
| s10 | IV | ninguno (propuesta) | — | La v3 trae tres rojos. (1) **Tacha** `NO LOS PROCESA` (herederos de Bolívar): **sale**, porque Bolívar sale de la voz y una tachadura roja sobre algo que no se dice no se entiende. (2) `LE QUITA EL CARGUÍO` tachada: es un contrato que se deshizo, no un castigo que faltó; **en tinta**. (3) **Subrayado rojo** del recorte «confirman el grueso»: es corrector legítimo, pero el acto IV tiene un solo rojo. **Propuesta: brillo del recorte, sin subrayado rojo.** La flecha `castigo` `LO APRESA` es gris hierro: queda como está |
| s11 | IV | ninguno | — | Nada rojo en la v3. Bien |
| s12 | IV | **Encierro del renglón de Elías** (`DOMINGO ELÍAS · 370 · 111 000 PESOS EN VALES`) | corrector + culpa | La v3 dibuja **dos flechas `dinero` rojas**: Estado → antiguos dueños (`CASI 8 MILLONES`) y Estado → Elías (`111 000 EN VALES`). Chocan con el color script IV («el rojo solo encierra el renglón de Elías») y la primera pone culpa roja a toda la indemnización, junto a un dato de sufrimiento. **Propuesta:** la de 8 millones pasa a `flujo` (hueca, ocre: «se ve el canal, no la mano»; ya es tipo de la serie, sin excepción). La de Elías, o también `flujo`, o `dinero` roja corta que **nace del encierro** (un solo gesto rojo, no dos). Recomiendo `flujo` para las dos: el rojo del acto es el renglón |
| s13 | V | Marca roja de la junta sobre la pila (la mitad, que se entinta del grafito de s01) · tachaduras de `HUYÓ ANTES DEL JUICIO` | culpa · corrector | Tres tachaduras rojas cortas en 50 s son mucho rojo justo antes del borrado. **Propuesta: una sola tachadura** que cruce las tres flechas, y que esa hoja **quede fuera del cuadro** antes de s14 |
| s14 | V | **Se borra.** Antes del borrado: la marca de la pila (s13). Después: **ningún rojo** | corrector que pierde | (1) **Sello `ABSUELTO` en tinta negra, no en rojo:** absolver no es castigo, y un sello rojo devolvería el rojo en el mismo segundo en que se borra. (2) La v3 **tacha** la flecha `cargo` de Elías cuando deja el gabinete: esa tachadura cae después del borrado. **Propuesta:** la flecha se descuelga o se apaga, sin tacha roja. (3) **Cuadro del silencio (2 s):** pila sin marca, ley, sello en tinta y nada rojo en el encuadre, tampoco el cuadrito de una ficha ni un hilo. (4) La sorpresa del gato, sobre **ocre plano** (E2), no devuelve el rojo (fondo `#c2a878`, no el `#e30d0d` del laboratorio, que sigue en `Gato.tsx` como opción `FONDOS_SORPRESA.rojo`) |
| s15 | V | Subrayado del renglón de González + **hilo rojo corto** a *los consolidados* (biblia: cuentan como un solo gesto) | corrector · culpa | La v3 dibuja **cuatro flechas `dinero` rojas** de Dreyfus a los accionistas. Chocan con el color script V («un solo subrayado rojo, el de González») y adelantan una culpa que juzga el Ep. 4. **Propuesta: `flujo` ocre o `contrato`.** Los sellos de las actas que quedan en pantalla (`SIN PENA REGISTRADA`, `ASCENDIDO`, `CONTINÚA`), en tinta: ninguno es castigo. El hilo rojo cruza el corcho, así que lleva contorno de papel de 2 px (par 7). Las dos pilas (25 y 50 millones) sin rojo: son dato, con su cautela |
| tarjeta | — | ninguno | — | `PRÓXIMO · EPISODIO 4 · EL CONTRATO DREYFUS` en papel sobre fondo (13,64:1) |

**En tres líneas.**
1. **Corrector:** el subrayado de 24 (s01), el de 948 500 (s04), el de la carta (s05), el filete de las 16 casillas (s06), el encierro del renglón de Elías (s12), la tachadura única de las fugas (s13) y el subrayado de González con su hilo (s15).
2. **Culpa:** el sello `APROBADO` (s01, vuelve en s03–s04), la mancha del vale (s09) y la marca de la junta sobre la pila (s13), que es lo que se borra en s14. Después del borrado no vuelve ningún rojo hasta González.
3. **Pérdida apagada:** ninguna (víctimas, nunca en rojo). **Fuera del reparto en la v3/v7:** los tres rojos extra del gancho (pasan a grafito), la flecha `dinero` Lima–Londres (pasa a ocre), el subrayado del encargo (s07), las tres marcas de s10, las flechas `dinero` de s12 y s15 (pasan a `flujo`), la tacha posterior al borrado y el `ABSUELTO`, si fuera rojo.

Cuenta: **11 rojos con significado en ≈ 18:40** (uno por cada 1:40), contra los 58 de 129 cuadros del animatic A1. Ningún acto tiene más de tres.

---

## 3. Ficha de subtítulos del largo

Hoy: `scripts/subtitulos.py` escribe `subtitulos.es.srt` desde la voz real (42 caracteres por línea, 2 líneas, 1–7 s, 17 c/s, cortes
en silencio o signo, nunca dejando un artículo o una preposición al final). Nadie había fijado cómo se ven. CLAUDE §10: «nativos en
Remotion… legibles y sin animación palabra por palabra». Doy las dos formas. **Cuál se usa, quemada o como pista CC, es de Gerson**
(lista aparte).

| Rasgo | Pista CC (`.srt`, YouTube) | Quemados en Remotion |
|---|---|---|
| Texto | La voz real, números en letras como los dice la voz, grafía de `glosario.txt` | Igual |
| Caracteres por línea | **≤ 42** | **≤ 42** |
| Líneas por bloque | **2** como máximo | **1** (ver posición) |
| Lectura | **17 c/s**: duración ≥ caracteres ÷ 17; de 1 a 7 s; 0,04 s entre bloques | Igual; con una línea salen más bloques, de ≤ 2,5 s |
| Familia | La elige el reproductor | **Source Sans 3, 600** (`skill-tipografico`, familias: «Formulario, interfaz, rótulo y valor»): aperturas abiertas, cifras claras, aguanta la compresión. No hay hoy en `public/compartido/fuentes`: hay que incluirla (licencia OFL). Si no se incluye, EB Garamond 600, nunca Oswald (condensada de afiche) ni la máquina de escribir |
| Cuerpo | Lo escala el espectador | **40 px** a 1080 (altura de x ≈ 20 px). En un teléfono horizontal de 14 cm de ancho son ≈ 3 mm de cuerpo, el piso práctico. No bajar |
| Interletrado | — | 0 (prosa); sin versalitas ni mayúsculas sostenidas |
| Posición | La del reproductor | Centrado en x = 960 (columna central de la rejilla), **dentro de la franja 984–1040** que `COMPOSICION_PANTALLA` §1 reserva para los subtítulos: una línea de 40 px con interlínea 1,2 (48 px) y 4 px de aire por arriba y por abajo da exactamente 56 px. Por eso una sola línea: dos líneas pedirían bajar hasta y ≈ 936 y pisarían la banda de datos de las ventanas (850–984) |
| Caja o sombra | — | **Caja**: fondo `#1c1b19` al **80 %**, 16 px de margen lateral, esquinas de 4 px, ancho ceñido al texto. Letra papel `#ede4d3`. Contraste en el peor caso (sobre blanco puro): **7,15:1**; sobre papel, 7,80:1. **No vale solo sombra**: el episodio vive sobre papel y cartulina clara, y papel sobre papel es ≈ 1:1 donde la sombra no alcanza. Con caja al 60 % cae a 3,59:1 |
| Color | — | Uno solo, papel. Nunca rojo ni ocre, tampoco para nombres o cifras: el subtítulo no marca, transcribe |
| Movimiento | — | Corte seco de entrada y de salida (o fundido de 2 cuadros). Sin animación palabra por palabra (CLAUDE §10) |
| Silencios | Sin bloque | **Sin subtítulo** en los dos silencios (s04 y s14), en el respiro de los gallinazos, el del cuervo, la sorpresa del gato y la tarjeta. El cuadro de s14 queda limpio |
| Choques | — | Cuando hay subtítulo, ninguna pieza de texto baja de y = 980 (el motor ya redondea 984 a 980). El rótulo de franja inferior y el subtítulo no conviven: si la escena lo pide, el rótulo sube a la banda de 720 |
| Comprobación | `subtitulos.py --comprobar` | Además: cuadro de cada escena con subtítulo sobre su pieza más clara, y lectura a tamaño de teléfono (`skill-tipografico` paso 10: `estrecha`, `miniatura`) |

---

## 4. Contradicciones de pantalla de la carpeta 003: qué está cerrado y qué sigue

| Tema | Qué chocaba | Estado | Recomendación para el fusionado |
|---|---|---|---|
| **Rojo: qué lo lleva** | CLAUDE §1.3 (corrector, culpa, pérdida apagada) · lecciones C3 («solo el sello IMPUNE») · Dirección §24.1 · notas A4 n.º 34 (APRESADO rojo) | **Cerrada por Gerson (4-dic):** corrector, culpa y castigo (IMPUNE, APRESADO, EJECUTADO). «Nada más». **Queda una costura de texto:** CLAUDE §1.3 sigue diciendo «apagado, para una pérdida» y no nombra el castigo, y lecciones C3 sigue diciendo «solo IMPUNE» | Aplicar la de Gerson. En este episodio, cero rojos apagados. Pedir que CLAUDE §1.3 se alinee (lista aparte) |
| **Filete rojo por defecto** | Motor con filete rojo en cartelas ordinarias (58 de 129 cuadros) contra §22.5 (filete ocre) | **Cerrada** (arbitraje C06; el motor usa ocre por defecto) | Mantener. Ninguna cita de Quiroz ni la palabra *los consolidados* con filete rojo |
| **Casillas del 16 y del 65 %** | ¿Rojo de culpa o tinta con filete rojo? Serían las manchas rojas más grandes (pendientes §1, n.º 4) | **Cerrada por Gerson (11-dic, n.º 4):** tinta, el rojo solo en el filete. **En el fusionado el 65 % desaparece** (sale de voz y de pantalla, biblia) y queda solo la regla de 16 | 16 casillas en tinta en cuadrícula de 10 × 10, casilla ≥ 40 px (arbitraje M3), filete rojo por fuera con 2 px de papel (par 19). Pieza `casillas` del motor: sin confirmar que exista |
| **Tamaño de letra** | Lecciones §14 (≥ 30 px) · Dirección §22/§24 (46/34/24; referencias a 13) · nota de honestidad a 11–12 px | **En parte cerrada:** nota que condiciona una cifra a **18 px** (Gerson, n.º 3); referencia a 13 px (P12, Gerson); niveles 46/34/24 en ventana y 34/28/24 en corcho (`COMPOSICION_PANTALLA` §3). **Sigue abierta** la de 30 px de Lecciones §14 (contradicción n.º 9 de lecciones: la decide el árbitro) y quedaban **41 piezas por debajo de 24 px** en el A2 | Cerrar la n.º 9 así: **lo que la voz pide leer en el momento, ≥ 34 px de pantalla** (`tam × escala`); 24 px solo para lo que se consulta sin perder la frase; 18 px para las notas que condicionan una cifra; 13 px para referencias. Razón: un 1080p en un teléfono deja 24 px en ≈ 1,7 mm de cuerpo, menos de lo que `skill-tipografico` da como piso de teléfono. Las notas nuevas del fusionado entran en la clase del n.º 3 sin pedir otra excepción: `CÁLCULO NUESTRO · CANJE PESO POR PESO` (s08), «cerca del 46 %» (s09) y «estimado, incluye la inversión que no llegó» (s15) |
| **Texto por minuto** | CLAUDE §5 (escribir cada dato) contra lecciones §11–16 (no repetir la voz); sin tope (contradicción n.º 8) | **Cerrada por Gerson (4-dic):** sin tope fijo, decide el árbitro de cada episodio; vale «no más de dos a la vez». **Cerrada después (Gerson, 5-dic):** `COMPOSICION_PANTALLA` §5: 2 nuevos a la vez, **4 encendidas, 6 visibles**. Esto deja atrás el «5 encendidas y 12 visibles» del arbitraje del 4-dic | Para el fusionado, que el árbitro fije los del arbitraje 003: **media ≤ 8 rótulos nuevos/min, ≤ 10 en cualquier ventana de 60 s, ≤ 6 en las ventanas de concepto** (s02 la cadena, s06 *los consolidados*, s07–s08 bono y canje) y ≤ 6 nombres y cifras nuevos por minuto, con 4/6 de `COMPOSICION`. El A2 medía máximos de 20 visibles y 20 encendidas: es trabajo pendiente, no contradicción |
| **Atenuar** | Diseño (gris o `S.quita`) contra color (no bajar de 4,5:1) | **Cerrada** (arbitraje §0.2, M4; «nada se borra», Gerson n.º 1) | Pieza entera al 70 % en el corcho (par 13); 0,55 solo en ventanas y para la pieza entera (pares 10–11); nunca la letra sola (par 12) |
| **Almagre contra corcho** | 1,09–1,24:1; 0,014 en deuteranopía | **Cerrada en criterio** (M6: contorno claro `#EFE7D6` de 3 px); `Bandos.tsx` ya define `CONTORNO` | Comprobar en cuadro que el contorno sale en las actas de Torrico y Echenique, que vuelven en s11–s15 |
| **Rojo de la mitad del canje** (nueva, de la fusión) | Biblia (rojo sobre la pila en s09) contra v3 (ocre, «es el dato») | **Abierta** | Ocre (§2, s09). Decide Dirección |
| **Flecha `dinero` roja** (nueva, de la fusión) | `relaciones.ts`: «Es la única roja (culpa)» contra el color script IV y V (un solo rojo por acto) | **Abierta** | Usar `flujo` donde la relación es un cauce y no un robo directo (8 millones de la indemnización, acciones de Dreyfus) y la ruta Lima–Londres. No hace falta excepción: es otro tipo de la serie. Decide Dirección; si Dirección quiere la `dinero` con otro color, eso sí toca la gramática del expediente y va a Gerson |
| **Sello `ABSUELTO`** (nueva) | Sin color declarado | **Abierta** | Tinta negra (§2, s14) |

### Lo que solo puede decidir Gerson

1. **Subtítulos quemados o pista CC.** CLAUDE §10 dice «nativos en Remotion»; `subtitulos.py` produce un `.srt`. Recomiendo **CC como
   principal**: el espectador lo escala en el teléfono y no compite con la franja de datos. Quemados solo si los quiere siempre a la
   vista, y entonces con la ficha de §3 (una línea, 40 px, caja al 80 %).
2. **Una familia nueva para los subtítulos quemados** (Source Sans 3). Hoy el canal no tiene una sin remates de lectura. Solo hace
   falta si elige quemados.
3. **Redacción de CLAUDE §1.3 sobre el rojo:** quitar «apagado, para una pérdida» y sumar el castigo, como respondió el 4-dic, o
   decir que la pérdida apagada sigue viva para otros episodios. En este no se usa.
4. *(Solo si Dirección no adopta el cambio a `flujo`)* **¿La flecha `dinero` puede ir sin rojo?** Es gramática del expediente que él
   dictó (§8, «el rojo vivo de las flechas queda para el dinero robado»).

---

## 5. Lo no cubierto

- **Skills:** los tres se cargaron con la herramienta Skill; no falta ninguno.
- **No medí píxeles entregados.** Todo es cálculo sobre colores planos. El grano de la tiza, el antialias de la letra fina, el
  sepia de las ilustraciones y la compresión de YouTube bajan el contraste real. Los pares 8, 10 y 11 están justo en el umbral y hay
  que medirlos en el render de la muestra del piloto (acto V) con la rutina de la auditoría de color (tinta = 1 % más oscuro de la
  caja, papel = mediana de la mitad clara).
- **El gato:** el PNG de la sorpresa no está en disco, así que usé el ultramar de referencia `#1b2a8a`. Hay que medir el gato real
  sobre el ocre cuando se monte s14.
- **El acto III no tiene imágenes** (0 piezas en R2 del Ep. 4): el arco ocre, la mancha del vale y la balanza se miden cuando
  existan. Sin ellas no puedo comprobar el par 20 ni el ocre sobre papel del par 4.
- **Alineación por plano:** sin guion fusionado ni animatic no hay planos que medir (`rejilla_cuadros.py`,
  `composicion_comprueba.py`). Lo único que fijo aquí es la franja de subtítulos y el piso de los niveles de letra.
- **Sin personas.** La prueba mínima, cuando haya alguien: el cuadro del silencio de s14 y uno de s13, mostrados por separado, con
  una pregunta («¿qué cambió en la pila?»). Se cuenta quién nota que se fue la marca roja, también en gris.
