# Nivel Ep. 1: cómo llevar un episodio al nivel que alcanzó el Ep. 1 después del A7

Guía escrita el 5 de diciembre de 2026 a pedido de Gerson: «anota todos los cambios que hicimos […] para que en otra cuenta Claude
lleve al mismo nivel el video con el que está trabajando». Sirve para cualquier episodio que se produzca con el motor Riel; el
ejemplo de destino es el Ep. 3 (`historia/videos/003-la-deuda-defraudada/`). No es una crónica: cada cambio de la ronda quedó
convertido en una regla con su ubicación (parte A) o en un paso con su comprobación (parte B).

**Cómo se usa.** Lee la parte A una vez, para saber qué pidió Gerson y por qué. Después sigue la parte B paso por paso sobre tu
episodio, en orden, y no des un paso por cumplido mientras su comprobación no dé lo que dice la tabla. La parte C reúne las trampas
técnicas que ya costaron una vuelta y la parte D, lo que quedó abierto.

**Antes de empezar, lee:** `historia/CLAUDE.md` (§5 Composición, §6 Sonido, §13 Checklist), `historia/videos/DIRECCION_EXPEDIENTE.md`
(§20 a §28), `historia/videos/COMPOSICION_PANTALLA.md`, `historia/musica/BIBLIOTECA.md`, el skill `canal-historia` y, en este mismo
skill, `SKILL.md` y `lecciones.md`. Esta guía no los reemplaza: dice qué cambió en ellos y en qué orden aplicarlos.

## Vocabulario mínimo

- **Ep. 1** es la carpeta `historia/videos/005-la-plata-y-el-mercurio/`. La carpeta no lleva el número del episodio (lección T11):
  Prólogo `001-el-hombre`, Ep. 2 `002-saqueo-patriota`, Ep. 3 `003-la-deuda-defraudada`.
- **A7** es el séptimo animatic del Ep. 1. Gerson lo vio renderizado el 5 de diciembre y dictó tres rondas de apuntes: **G1–G13**
  (`revision_gerson_2026-12-05.md`), **H1–H7** (`…05b.md`) e **I1–I9** con sus decisiones de cierre (`…05c.md`). Lo aplicado está
  en `revision_gerson_2026-12-05_aplicada.md` y `revision_gerson_2026-12-05_HI_aplicada.md`.
- **sNN / ESC N**: la escena N del episodio, con una toma de voz por escena (`public/videos/<carpeta>/voz/sNN.mp3`).
- **Corcho**: el tablero donde se clavan fotos, tiras y fichas. **Ventana**: una foto del corcho a la que la cámara entra a pantalla
  completa. **Hoja del corcho**: un tramo del tablero con su propio grupo de piezas; pasar a otra hoja es mover la cámara.
- **Riel**: la línea de tiempo de arriba (franja de 0 a 104 px). **Cursor**: la marca del año que dice la voz. **Rótulo de abajo**:
  el texto corto con ícono que va debajo de la línea en cada fecha.
- **Acta**: la ficha de un personaje con sus campos («qué hizo», «cuánto dinero se llevó», «qué le pasó»).
- **Q, p. N**: Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, página N (ver `fuentes.md` del episodio).
- **Escribano**: la pasada de fe del skill `escribidor-escribano` sobre todo texto de voz y de pantalla.

---

## Parte A · Qué cambió desde el A7 y por qué

Cada tema dice qué apunte de Gerson lo pidió, qué regla quedó y dónde vive esa regla. Si una regla vive en varios sitios, manda el
primero que se nombra.

### A1. Guion y pregunta central

- **Lo pidió:** G1 y G2 («¿Limpiarlo de qué?»; la pregunta «hace parecer que Antonio Ulloa va a robar») y H1 («Intenta castigar a los
  responsables»; la pregunta tiene que ser «¿Hasta qué nivel había llegado la corrupción durante el virreinato?»). En H2 pidió
  terminar el expediente de Vega, que se abría y no se cerraba; en H4, explicar el barco que se veía sin que nadie lo nombrara; en
  I1, explicar *corruptela*, que aparecía en pantalla sin voz; en I6, contar cómo un virreinato se daba «en recompensa».
- **Regla:** antes de la pregunta central, la voz dice qué encontró el protagonista y qué intentó, con hechos del libro y sin
  inventar encargos que el libro no registra. La pregunta no puede dejar al protagonista bajo sospecha, se abre en los primeros
  15 s y la escena del clímax la repite como eco exacto («Entonces, ¿hasta dónde había llegado?»). Todo lo que la imagen muestra
  (un barco, un año, una palabra de diccionario) la voz lo explica; si no, se quita, porque deja un vacío. Cuando Gerson pregunta
  «¿por qué?», se responde con el libro en la voz y se unen los puntos (Castelldosrius: embajador en la corte de Luis XIV, apoyo a
  Felipe V, virreinato en recompensa en 1702, embarque recién en 1706; Q, pp. 94-95).
- **Dónde vive:** `historia/CLAUDE.md` §13 (pregunta en los primeros 15 s); `lecciones.md` G14, G24 y G25; `DIRECCION_EXPEDIENTE.md`
  §28.1; el modelo es `005-…/guion-v6.md`, ESC 0 («Voz v6 → v6.1» y «v6.1 → v6.2») y `gancho_v61_2026-12-05.md`.

### A2. Escribidor-escribano

- **Lo pidió:** la decisión de cierre de la ronda I: «lo que el Escribano da por bueno se aplica sin esperar confirmación de
  Gerson» (`…05c.md`, «Otras decisiones del día»).
- **Regla:** toda frase nueva de voz o de pantalla pasa por el Escribano contra el libro antes de grabarse o montarse, y lo que el
  Escribano da por bueno se aplica sin esperar a Gerson. El Escribano corrige las inferencias que el libro no afirma. Ejemplos
  reales de esta ronda: «desplazado» (nadie dice que Espinosa fuera desplazado), «por eso llegaba endeudado» (causa no afirmada),
  «esos barcos», «el virrey puso». Además, «Ginovés» es un apellido (Antonio Marí Ginovés), no un gentilicio: no se escribe «el
  genovés».
- **Dónde vive:** `lecciones.md` G21, G22 y G25; `DIRECCION_EXPEDIENTE.md` §28.6; skill `escribidor-escribano` §6 y §14.

### A3. Voz: tomas y respiros

- **Lo pidió:** I3 («que la cámara se detenga ahí un rato más» en «el que compraba un cargo también vendía»). Para cumplirlo, la pausa
  del guion después de esa frase pasó de 1 s a 2,5 s.
- **Regla:** una pausa larga que la imagen necesita se escribe en el guion (`[PAUSA 2,5s]`) y la garantiza `scripts/narracion.py`
  con el aire de la propia toma. Ese script toma los respiros de `public/videos/<carpeta>/voz-provisional/tiempos.json`: si ese
  archivo tiene otro número de frases que el guion, las pausas nuevas no se aplican y el script no avisa. Por eso, antes de pedir
  tomas, se rehace `tiempos.json` desde las pausas del guion. Los respiros de montaje más largos que una pausa de toma van en `RESP`
  del constructor (s03 del Ep. 1: `(9; 4,5)`, `(10; 2,6)`, `(16; 14,0)`).
- **Dónde vive:** `lecciones.md` V10, V15, V16, V17 y M18 (la cámara que se queda); `DIRECCION_EXPEDIENTE.md` §28.7; docstrings de `scripts/narracion.py` y `scripts/tiempos_desde_narracion.py`;
  parte B, paso 2, y parte C de esta guía.

### A4. Las tres preguntas del expediente

- **Lo pidió:** G4 («Esas preguntas se tienen que hacer en la pantalla, en oscuro, con las letras grandes […] rastrear que si esas
  3 preguntas tienen coherencia o si mejor las sacamos») y la decisión de la ronda I: «¿A quién perjudicó?» sale y la reemplaza
  «¿Cuánto dinero se llevó?».
- **Regla:** las tres preguntas son «¿Qué hizo?», «¿Cuánto dinero se llevó?» y «¿Qué le pasó?». Se dicen una vez, en negro y con
  letra grande, y después las responde el acta de cada personaje. Ningún campo queda vacío: si el libro no da la cifra, el campo
  dice `NO CONSTA EN EL LIBRO` (y, si hace falta, qué cifra no es: en Amat, los 750 000 son lo demandado, no lo llevado); si el
  libro no cuenta el final, la voz lo dice («Qué le pasó: el libro no lo cuenta»). Las preguntas viven en una sola lista del
  constructor (`PREGUNTAS_EXPEDIENTE`): si se cambia una, se cambia en la voz y en esa lista a la vez.
- **Dónde vive:** `lecciones.md` P24 y P28; `DIRECCION_EXPEDIENTE.md` §20.14 y §28.2; tabla «F · Actas con las tres preguntas» de
  `revision_gerson_2026-12-05_HI_aplicada.md`.

### A5. Mapas

- **Lo pidió:** G7 (fondo partido en diagonal: mitad mapa del virreinato con Quito señalado, mitad la imagen con nubes) y H3 («pon una
  nuevo mapa y la bibliografía no la pongas en la imagen, pon Lima en el Mapa, Huancavelica también para que se compare»).
- **Regla:** cuando la voz compara lugares, el mapa los muestra todos a la vez (Quito, Lima y Huancavelica), con un punto de tinta y
  su nombre; el lugar de la historia lleva el punto rojo. La bibliografía no va dentro de la imagen del mapa. Los mapas se ubican por
  fórmula y no a ojo. El mapa del Ep. 1 es el ilustrado existente (costa de Natural Earth, sin fronteras), no un mapa de época.
- **Dónde vive:** `lecciones.md` I16 y P30; `COMPOSICION_PANTALLA.md` §5 (topónimos).

### A6. Riel de tiempo y rótulos de abajo

- **Lo pidió:** G5 (quitar «23 años»; cada fecha con un ícono de lo que pasó) y G9 («Usa el espacio de abajo […] es importante que el
  timeline esté claro»). Después pidió llevar ese criterio a todo el video (`auditoria_riel_2026-12-05.md`).
- **Regla:** el cursor lleva solo el año que dice la voz; el lugar o el hecho va debajo de la línea, corto y con ícono, y cada rótulo
  tiene su fuente (si no hay fuente para una fecha, la fecha sale: se quitó «1750 · LOS REGALOS»). No se escriben cuentas de años
  («23 AÑOS», «CASI 5 AÑOS»). Los rótulos de abajo solo aparecen mientras la cámara está dentro de una foto (entran 0,8 s después de
  que la foto llena el cuadro y salen al volver al corcho), con un máximo de dos a la vez. La pestaña de una fecha que ya no se usa
  se borra (`olvida`) y el número del año del riel no queda encimado bajo una pestaña.
- **Dónde vive:** `DIRECCION_EXPEDIENTE.md` §20.15 y §28.3; `lecciones.md` P25 y P29; motor: `Esc.rotulo_abajo`, `RielCuadro.abajo`,
  `Linea.tsx` (`cajasAbajo`).

### A7. Oraciones importantes a pantalla negra

- **Lo pidió:** G11 («Las oraciones importantes siempre se dicen con el fondo negro y el texto en grande […] solamente 2 o 3
  segundos»).
- **Regla:** la oración importante (la cita central, las preguntas del expediente, el eco de la pregunta en el clímax) se dice sobre
  negro, centrada sobre 960 × 540, a pantalla completa y con letra grande (96 a 120 px). Dura de 2 a 3 s, o lo que la voz tarde en
  decirla si es más (la cita del Ep. 1 quedó en 3,9 s), y después no vuelve a salir en la mesa. La definición de *corruptela* se
  quedó en la ficha del corcho, no en negro, por decisión de Gerson: el viaje del riel a 1729 también enseña.
- **Dónde vive:** `DIRECCION_EXPEDIENTE.md` §20.14; `COMPOSICION_PANTALLA.md` §2 (fila «Cita»); `lecciones.md` P23.

### A8. Medallones y alineación

- **Lo pidió:** G6, G8, G12 y G13 («todos los textos alineados, todos los medallones alineados»; texto centrado bajo su medallón;
  la foto de Quiroz a la derecha con una flecha a su texto).
- **Regla:** los medallones de un plano van a la misma altura (±6 px), del mismo tamaño o con dos tamaños como mucho; cada nombre va
  centrado bajo su medallón y todos los nombres a la misma altura; la ficha de datos va debajo, con el mismo eje y el mismo ancho que
  el nombre. Cuando una idea une dos piezas (un texto y la obra que lo funda), una flecha las une. También H5–H7: nada de subrayados
  rojos de adorno, ningún sello flotando sin función y ningún texto que solo ocupa espacio («El capítulo 1 empieza en Huancavelica»).
- **Dónde vive:** `DIRECCION_EXPEDIENTE.md` §20.16; `COMPOSICION_PANTALLA.md` §2; `lecciones.md` P26.

### A9. Cadena criollo → juez, con imágenes nuevas por cuadros

- **Lo pidió:** I4 («Tiene que mantenerse la corona, flechita, vende cargos y la imagen del criollo anterior en un GIF. Con más frames.
  Pasando de criollo a juez») y el hueco de 3:32–3:33, que tenía «mucho silencio».
- **Regla:** una cadena de causa se lee con tres nodos como mucho en pantalla, a la misma altura y con pasos iguales: corona → flecha
  azul `VENDE CARGOS` → el criollo comprador de 1633 que se transforma en juez → flecha roja `CORRUPTELA` → monedas. La palabra de la
  flecha roja es la que el episodio ya definió (CORRUPTELA, un minuto antes). Cada flecha espera a que estén sus dos extremos. Una
  transformación no se hace con un corte seco: se genera una tira de cuadros del mismo personaje y se funde entre ellos (`funde`).
  El tramo vacío antes de la palabra siguiente se llena con una ficha que no adelanta lo que la voz dirá («LO QUE EL VIRREY GANABA ·
  ILEGALMENTE, DESDE SU PUESTO», sin decir «premio» antes de tiempo).
- **Las imágenes nuevas:** seis cuadros, `historia/public/compartido/imagenes/expediente/figuras/v7/criollo-a-juez/criollo-a-juez-01.png`
  a `-06.png` (unos 549 × 1000 px, lienzo común, pies abajo), y la hoja original `…/expediente/hojas/v7/criollo-a-juez-hoja.png`
  (3840 × 2160). Se generaron en Higgsfield con `gpt_image_2_6`, 4k, 16:9, fondo transparente, con la figura del comprador
  (`comprador-1633-01.png`) como referencia, en una sola hoja en cuadrícula que después se cortó y se registró en el lienzo común.
  Higgsfield para imágenes figura como «propuesta» en `docs/HERRAMIENTAS.md`; la licencia queda en `[VERIFICAR]` (`fuentes.md`,
  línea de las figuras). Se suben con `npm run recursos:subir` (desde `historia/`) y se hace commit de `historia/recursos/manifiesto.json`;
  en el Ep. 1 ya están en el manifiesto (commit `377488c`). En el constructor, `PZ.cuadros_figura("criollo-a-juez")` los descubre en
  disco y la figura lleva `funde=0.32`.
- **Dónde vive:** `COMPOSICION_PANTALLA.md` §2 (fila «Flecha y cadena»); `DIRECCION_EXPEDIENTE.md` §28.5; `lecciones.md` I24.

### A10. Música continua desde la biblioteca común

- **Lo pidió:** I2 («Todo el video tiene que tener música. Agarra la música del episodio 2 o en general la música que antes se había
  generado para la introducción y úsala en toda la producción […] no segmentemos la música para un episodio»).
- **Regla:** la música suena de principio a fin, también bajo el gancho y en los cortes, y cambia de estado (bajo, presente,
  protagonista, pico, nota) y de pista; nunca hay huecos de más de 0,5 s. No se hace música por episodio: se toma de la biblioteca
  común, se elige por función (tensión, respiro, recorrido, golpe, cierre, tema) y no se repite el mismo tramo de una pista. Los
  empalmes caen en pulso o compás (`scripts/musica_compas.py`). Las anclas de la música son texto de la voz, no segundos, para que
  sobrevivan a una regrabación. Nadie oyó todavía los cruces entre familias de tonalidad: se declara así.
- **Dónde vive:** `CLAUDE.md` §6 («Música continua»); `musica/BIBLIOTECA.md` («La regla»); `DIRECCION_EXPEDIENTE.md` «Música
  continua»; `lecciones.md` Mu1 y Mu6; modelo: `005-…/musica_v3_2026-12-05.md` y `musica_construir.py`.

### A11. Ducking de 20 a 24 dB

- **Lo pidió:** Gerson al cerrar la ronda I (decisión 2: «se actualiza la regla del canal a 20–24 dB bajo la voz»).
- **Regla:** la música queda entre 20 y 24 dB por debajo de la voz (`duck_db` entre −24 y −20). Antes eran 12–18 dB. La voz va a
  −16 LUFS. En las pausas, la música sube 5 dB como mucho. El validador avisa si una escena sale del rango; el Prólogo y el Ep. 2
  siguen con aviso hasta que se remezclen.
- **Dónde vive:** `CLAUDE.md` §6; `src/direction/ritmo.ts` (`DUCKING_DB = [-24, -20]`); `src/esquema.ts`; `lecciones.md` Mu2 y Mu3.

### A12. Silencio deliberado

- **Lo pidió:** Gerson al cerrar la ronda I (decisión 1: el silencio de 2,35 s después de «y perdió» se queda: «está dramático»).
- **Regla:** cada video tiene al menos un silencio de 1,5 a 3 s sin música, justo antes o después del dato más fuerte, y es la única
  ausencia de música permitida. La música está presente justo antes, para que el silencio se sienta, y durante él no entra nada.
- **Dónde vive:** `CLAUDE.md` §6; `musica/BIBLIOTECA.md` regla 4; `lecciones.md` Mu5.

### A13. Composición en pantalla: rejilla, pesos, saturación y hojas del corcho

- **Lo pidió:** Gerson al cerrar la ronda I: «todos los videos han llegado a sentirse desordenados […] Cuando se satura de notas
  escritas, veo ese desorden», con tercios, pesos, variaciones del 10 % y simetría o escalones. Después confirmó que, cuando el plano
  se llena, la salida es pasar a otra hoja del corcho.
- **Regla:** cada plano declara un esquema (A simetría sobre 960, B escalones, C asimetría equilibrada por pesos) en un comentario
  del constructor («composición: B»). Las piezas con texto tocan una línea de la rejilla (x 96 · 640 · 960 · 1280 · 1824; y 140 ·
  360 · 540 · 720 · 984) con ±64 px en x y ±36 en y; dos bordes del mismo tipo entre 7 y 48 px son un error. Como mucho entran 2
  rótulos nuevos a la vez, quedan 4 encendidos y se ven 6. Si el plano se llena, lo anterior se agrupa, se atenúa o pasa a otra hoja;
  en una ventana, lo viejo sale con fundido y toda capa de texto declara su `sale`. La auditoría del Ep. 1 encontró 10 rótulos a la
  vez en la plaza de Lima; se rehízo en cuatro hojas.
- **Dónde vive:** `COMPOSICION_PANTALLA.md` (todo); `CLAUDE.md` §5 («Composición en pantalla»); `DIRECCION_EXPEDIENTE.md` §27;
  `lecciones.md` P27; diagnóstico modelo: `005-…/auditoria_composicion_2026-12-05.md`.

### A14. Actas

- **Lo pidió:** G4, la decisión de las tres preguntas y el hallazgo 7 de la auditoría de composición (la etiqueta «QUÉ LE PASÓ» salía
  dos veces).
- **Regla:** el acta es una pieza grande y simétrica con una sola columna de etiquetas; sus campos son los tres de A4 y ninguno queda
  con un guion vacío. Solo entran cifras del guion, de `fuentes.md` y del libro.
- **Dónde vive:** `COMPOSICION_PANTALLA.md` §2 («Acta»); `DIRECCION_EXPEDIENTE.md` §3 y §28.2; `lecciones.md` P24 y P28; motor:
  `src/components/expediente/Acta.tsx`.

### A15. Topónimos

- **Lo decidió:** Gerson, durante la aplicación de la composición (5 de diciembre): el nombre de un lugar sobre un mapa es parte del
  mapa, no un rótulo.
- **Regla:** los topónimos (QUITO, LIMA, HUANCAVELICA, VIRREINATO DEL PERÚ) se marcan con `toponimo=True` y no cuentan para el tope de
  rótulos ni para la alineación; igual salen con fundido cuando dejan de servir.
- **Dónde vive:** `COMPOSICION_PANTALLA.md` §5; `lecciones.md` P30; `scripts/composicion_comprueba.py` (`_caja_capa`).

### A16. Empuje de cámara

- **Lo pidió:** nadie lo pidió como tal; salió de cumplir el margen de A13. El empuje lento por defecto dentro de una ventana (1,04)
  corre los bordes unos 45 px hacia afuera, y un texto colocado en el margen terminaba fuera de la zona segura.
- **Regla:** en una ventana con texto cerca de los márgenes, el empuje es suave y centrado: `empuje=(960, 540, 1.02)` (en el
  constructor del Ep. 1, `EMPUJE_SUAVE`). Al colocar una pieza junto al margen, se cuenta el corrimiento del empuje.
- **Dónde vive:** `COMPOSICION_PANTALLA.md` §1 («Zona segura»); `lecciones.md` M19.

### A17. Corcho bajo el riel

- **Lo encontró:** la auditoría del riel (`auditoria_riel_2026-12-05.md`, «Lo que queda pendiente»), a pedido de Gerson de que nada
  quede encimado.
- **Regla:** cuando la cámara se acerca al corcho, ninguna tira ni foto queda debajo del riel. Es encuadre de la cámara del corcho,
  no del riel. En el Ep. 1 queda pendiente en s01 2:30, s04 7:48–8:00, s05 9:51–10:27, s06 11:21–11:24, s07 15:09–15:18 y s08
  15:51–16:09 y 16:42–16:51.. *(Ronda v8: cerrados s05 10:17, s06 11:21 y s08 16:33–16:58;
  lo que sigue asomando, con su medida, está al final de `auditoria_riel_2026-12-05.md`.)*
- **Dónde vive:** `DIRECCION_EXPEDIENTE.md` §20.2 («El riel nunca tapa») y §28.4; `COMPOSICION_PANTALLA.md` §2 (fila «Riel»);
  `lecciones.md` P31.

### A18. Cifras legibles

- **Lo encontró:** la revisión de cuadros de la ronda: «CÁLCULO NUESTRO: 30 000 ÷ 200» no se leía, porque el «÷» de la imprenta
  parece un guion a tamaño de pantalla.
- **Regla:** una operación en pantalla se escribe con palabras («30 000 ENTRE 200»), y una cifra con su cálculo cabe en dos líneas,
  no en tres. Siguen valiendo las cifras grandes que se ven grandes (P16) y la tipografía de cifras (P13).
- **Dónde vive:** `COMPOSICION_PANTALLA.md` §2 (fila «Cifra con su cálculo»); `lecciones.md` P32.

### A19. No renderizar sin pedido

- **Lo pidió:** Gerson, como regla de siempre en los episodios: «No renderizar salvo pedido explícito». En esta ronda se trabajó con
  cuadros fijos y hojas, y solo se renderizó la muestra que él pidió (`ep1-muestra-revision-G-0000-0215.mp4`).
- **Regla:** cuadros fijos sí, siempre que haga falta mirar; render de video solo cuando Gerson lo pide. Cuando lo pide, se renderiza
  por tramos y se mide el tamaño antes de enviar.
- **Dónde vive:** `CLAUDE.md` §14 y §15 (tabla de choques, fila «No renderizar salvo pedido explícito»); `lecciones.md` T6 y R10;
  `SKILL.md` Fase 6.

---

## Parte B · La rutina para otro episodio

Pasos en orden. Los comandos se corren desde `historia/` salvo que se diga otra cosa; `<carpeta>` es el nombre de la carpeta del
episodio (por ejemplo `003-la-deuda-defraudada`), nunca el identificador de la composición (`v003-…`). Quien hace commits, sube a R2
y toca el roadmap es el orquestador (parte C, «Agentes»).

### Paso 0 · Leer y ubicarse

1. `git pull --no-rebase origin main` y `git log --oneline | head -30` para saber qué hay.
2. Lee las fuentes de la cabecera y la revisión más reciente de Gerson del episodio.
3. `npm run recursos:bajar` y `npm run recursos:estado`, para tener las imágenes y la voz en disco.

**Comprobación:** `recursos:estado` no dice que falten piezas en disco.

### Paso 1 · Guion y pregunta central (A1, A2, A4)

1. En el `guion-vN.md` del episodio, revisa el gancho: ¿la voz dice qué encontró el protagonista y qué intentó antes de la pregunta?
   ¿La pregunta deja a alguien bajo sospecha que no la merece? ¿Empieza antes de los 15 s? ¿La repite el clímax como eco?
2. Haz una lista de lo que la imagen muestra sin que la voz lo explique (barcos, años, palabras, objetos). Por cada uno, o la voz lo
   explica con el libro, o la pieza sale.
3. Rastrea las tres preguntas del expediente: por cada personaje con acta, ¿qué hizo, cuánto dinero se llevó y qué le pasó? Escribe
   la tabla (modelo: «F · Actas» en `005-…/revision_gerson_2026-12-05_HI_aplicada.md`). Donde el libro no lo dice, `NO CONSTA EN EL
   LIBRO` o «el libro no lo cuenta».
4. Pasa todas las frases nuevas por el Escribano contra el libro (skill `escribidor-escribano`, actas con `archivo:línea` y página).
   Lo que da por bueno se aplica. Busca en especial causas, desplazamientos y referencias que el libro no afirma.
5. Regenera `narracion.json`: `python3 videos/<carpeta>/narracion_construir.py` (si el episodio lo tiene).

**Comprobación:** el Escribano da fe (cero altas, cero medias); `narracion_construir.py` no falla («el guion tiene N frases y EMOCION
M»); `fuentes.md` tiene una línea por cada dato nuevo con su página.

### Paso 2 · Voz (A3)

1. Rehaz los respiros desde el guion: `python3 scripts/tiempos_desde_narracion.py <carpeta>`. Escribe
   `public/videos/<carpeta>/voz-provisional/tiempos.json` con las pausas de `narracion.json`.
2. Comprueba que cada escena tenga en `tiempos.json` el mismo número de frases que en `narracion.json`.
3. Para pedir una toma nueva de una escena, renombra la anterior (por ejemplo `voz-pruebas/tomas/s03-toma0.mp3` →
   `s03-toma0-v62a.mp3`): el script no regenera una toma que ya existe.
4. `python3 scripts/narracion.py <carpeta> s02 s03` (solo las escenas que cambiaron).
5. `python3 scripts/marcas_voz.py <carpeta> s02 s03` para las marcas por palabra (`voz_palabras.json`).
6. Coteja palabra por palabra la toma contra el guion. Si una palabra parece cambiada, recorta esa frase y transcríbela con el modelo
   `medium` de faster-whisper antes de pedir otra toma: `small` confunde palabras («mi rey», «5 condiciones»).
7. Mide nivel y salto de tono (−16 LUFS; salto de F0 entre escenas ≤ 2 semitonos, lecciones V3 y V4).

**Comprobación:** el número de frases coincide en guion, `EMOCION`, `narracion.json` y `tiempos.json`; las pausas nuevas se oyen
medidas en `narracion_tiempos.json` (una pausa de 2,5 s del guion da un hueco de 2,5 s); el cotejo no deja palabras cambiadas.

### Paso 3 · Imágenes que faltan (A5, A9)

1. Haz la lista de lo que falta por la parte A: mapas que comparan lugares, transformaciones que necesitan cuadros, retratos.
2. Genera en Higgsfield (`gpt_image_2_6`, fondo transparente) una hoja en cuadrícula del mismo personaje con su figura previa como
   referencia; córtala en cuadros sobre un lienzo común con los pies abajo, en `public/compartido/imagenes/expediente/figuras/v7/<acción>/<acción>-NN.png`.
   Primero una prueba, después el lote (`SKILL.md` §1.3).
3. Anota cada pieza en `fuentes.md`: herramienta, modelo, job, referencia y `[VERIFICAR]` de licencia.

**Comprobación:** la hoja se mira al bajarla y otra vez cortada (I13); los cuadros comparten lienzo y apoyo; `PZ.cuadros_figura("<acción>")`
los encuentra (falla con «no existe el ciclo» si no).

### Paso 4 · Animatic (A4–A9, A13–A18)

1. En el `animatic_escenas.py` del episodio, aplica por plano: esquema declarado en un comentario, medallones y nombres a la misma
   altura, rótulos de abajo del riel con su fuente, oraciones importantes en negro, actas con las tres preguntas, topónimos con
   `toponimo=True`, `empuje=(960, 540, 1.02)` en ventanas con texto en el margen, operaciones con palabras y cadenas de tres nodos.
2. Construye en este orden: `python3 videos/<carpeta>/animatic_construir.py`, después `python3 videos/<carpeta>/musica_construir.py`
   y al final `python3 videos/<carpeta>/sonido_construir.py`.
3. Si alguna ventana cambió, vuelve a aplanarla: `node scripts/aplanar.mjs <carpeta> --solo V_PISCO,V_MADRID` (o sin `--solo`).

**Comprobación:** `animatic_construir.py` termina sin ERROR (los AVISOS se leen y se anotan); `sonido_construir.py` no dice «no
encuentro la pieza» ni «no encuentro la ventana»; el comprobador de composición que corre al final del constructor no deja corridas
con más de 4 piezas encendidas ni piezas fuera de la zona segura sin un motivo escrito.

### Paso 5 · Cuadros y revisión con tus ojos (A13, A17)

1. Cuadros de las escenas tocadas: `node scripts/cuadros_episodio.mjs <carpeta> out/<dir> 2 --escala 0.5 --solo s02,s03` (cada 2 s si
   hay carteles; 4 s si no).
2. Rejilla: `python3 scripts/rejilla_cuadros.py out/<dir> out/<dir>/rej`.
3. Hoja: `python3 scripts/hoja_cuadros.py out/<dir>/hoja.jpg out/<dir>/rej/*.jpg --col 3 --ancho 640`.
4. Comprobador: `python3 scripts/composicion_comprueba.py videos/<carpeta>/escenas.json --solo s02,s03`.
5. Mira la hoja «después» con tus propios ojos, cuadro por cuadro: placas montadas, carteles desbordados, texto cortado en el borde,
   rótulos bajo el margen de abajo, tiras del corcho bajo el riel, medallones a distinta altura.

**Comprobación:** los doce pasos de `COMPOSICION_PANTALLA.md` §6 cumplidos y cada aviso corregido o declarado con su motivo en la nota
de revisión del episodio.

### Paso 6 · Música y sonido (A10–A12)

1. Arma la música con la biblioteca común (`musica/BIBLIOTECA.md`): pistas por función, anclas de texto de la voz, empalmes en pulso.
2. Declara el silencio deliberado (`audio.silencio` en `escenas.json`, `[SILENCIO 2s]` en el guion).
3. Mide: `python3 videos/<carpeta>/musica_construir.py --medir` (si el episodio lo tiene) y `python3 videos/<carpeta>/sonido_construir.py --medir`.

**Comprobación:** voz entre −15,8 y −16,2 LUFS por escena; música bajo la voz entre 20 y 24 dB; cobertura de música cercana al 100 %
por escena; un solo hueco de más de 0,5 s bajo −60 dBFS, el del silencio deliberado (1,5–3 s); la tarjeta final no queda muda.

### Paso 7 · Comprobaciones antes de entregar

```
npx tsc --noEmit
npm run reglas
npm run validar
cd .. && node roadmap/generar.mjs && node roadmap/generar.mjs --comprobar
```

**Comprobación:** `tsc` sin errores; `reglas` sin violaciones; `validar` sin errores nuevos (hoy da dos errores conocidos del Ep. 3: s05
a s07 de duración pareja y curva de intensidad plana; si tu episodio es el Ep. 3, esos dos son tuyos de resolver); el roadmap
regenerado y comprobado, con los tiempos que no se midieron en `null`.

### Paso 8 · Subir y entregar (orquestador)

1. `npm run recursos:subir` y commit de `historia/recursos/manifiesto.json` junto con el resto, con mensaje en español.
2. Entrega a Gerson la hoja «antes» y la «después», ya revisadas por ti, y la nota de revisión con qué falló, qué cambió y cómo se
   midió. No renderices video salvo que Gerson lo pida.

**Comprobación:** `npm run recursos:estado` dice «Sin subir: 0»; `git status` limpio después del commit.

### Lista de chequeo «nivel Ep. 1»

- [ ] La pregunta central dice qué se encontró, no deja sospechas falsas, se abre antes de los 15 s y el clímax la repite.
- [ ] Nada se ve sin que la voz lo explique (barcos, años, palabras).
- [ ] El Escribano dio fe de toda frase nueva de voz y de pantalla.
- [ ] `tiempos.json` tiene el mismo número de frases que el guion y las pausas nuevas se midieron en la toma.
- [ ] Las tres preguntas («¿Qué hizo?», «¿Cuánto dinero se llevó?», «¿Qué le pasó?») salen en negro una vez y cada acta las responde.
- [ ] Los mapas que comparan muestran todos los lugares, sin bibliografía dentro.
- [ ] El cursor del riel lleva solo el año; debajo, rótulo corto con ícono y fuente; máximo dos; sin cuentas de años.
- [ ] Las oraciones importantes van en negro, grandes, 2–3 s, y no vuelven.
- [ ] Medallones, nombres y fichas alineados en fila y columna.
- [ ] Las transformaciones tienen cuadros generados y fundidos; las cadenas, tres nodos y pasos iguales.
- [ ] Música de punta a punta desde la biblioteca común, con un solo silencio deliberado.
- [ ] Ducking de 20 a 24 dB.
- [ ] Cada plano con su esquema; ≤ 2 nuevos, ≤ 4 encendidos, ≤ 6 visibles; lo que sobra pasa a otra hoja.
- [ ] Actas con una columna de etiquetas y ningún campo vacío.
- [ ] Topónimos con `toponimo=True`; empuje suave en ventanas con texto al margen.
- [ ] Ninguna pieza del corcho bajo el riel.
- [ ] Operaciones escritas con palabras.
- [ ] Ningún render sin pedido de Gerson; hojas «después» revisadas por el orquestador.
- [ ] `tsc`, `reglas`, `validar`, roadmap y `recursos:estado` como dice el paso 7 y el paso 8.

---

## Parte C · Trampas que ya costaron una vuelta

- **Respiros que no se aplican.** `scripts/narracion.py` toma los respiros de `voz-provisional/tiempos.json`. Si ese archivo es de una
  versión vieja del guion, con otro número de frases, las pausas nuevas (como los 2,5 s después de «también vendía») no se aplican y
  no hay aviso. Se rehace siempre con `scripts/tiempos_desde_narracion.py` antes de pedir tomas.
- **Frases y emociones.** `narracion_construir.py` exige que el número de frases de cada escena coincida con sus etiquetas en
  `EMOCION`; si agregas una frase al guion, agrega su etiqueta.
- **Tomas que no se regeneran.** Una toma que existe no se vuelve a pedir; para forzar otra, se renombra
  `voz-pruebas/tomas/sNN-toma0.mp3` con un sufijo de versión.
- **El cotejo automático se equivoca.** `scripts/marcas_voz.py` usa faster-whisper `small`, que confunde palabras. Una frase dudosa se
  verifica con `medium` sobre un recorte antes de gastar otra toma.
- **Orden de construcción.** Primero `animatic_construir.py`, después `musica_construir.py` y al final `sonido_construir.py`. Si cambia
  una pieza que ancla un efecto (en el Ep. 1 desapareció `BARCO44`), `sonido_construir.py` falla con «no encuentro la pieza»: hay que
  reanclar el efecto a una pieza que exista o a una frase de la voz.
- **Nombre del video en los scripts.** `cuadros_episodio.mjs` y `aplanar.mjs` reciben el nombre de la carpeta
  (`005-la-plata-y-el-mercurio`), no el identificador de la composición (`v005-…`).
- **Ventanas sin aplanar.** Si cambia una ventana, la foto que queda clavada en el corcho sigue mostrando la versión vieja hasta que se
  aplana de nuevo (`node scripts/aplanar.mjs <carpeta> --solo V_X`); después, `recursos:subir` y commit del manifiesto.
- **Una pieza a menos de ~120 px de lo nombrado siempre asoma bajo el riel.** Con el riel de cuadro, lo nombrado lleva 200 px de pantalla
  de aire (`AIRE_RIEL`); si otra pieza está más cerca que eso, ningún recentrado la saca y abrir la toma mete más piezas (`_abre` abre en
  cascada: en la ESC 8 llegó a 0,68). Salidas, de menos a más: una toma con posición fija (`S.tomas_extra`, con `_ids` para lo que queda
  encendido) que deje fuera, de costado, lo que estorba; o pasar lo nombrado a otra hoja del corcho. Se mide con `scripts/riel_bajo_mide.py`
  y se mira con cuadros, porque la medida no ve las etiquetas del propio riel.
- **El agente da por bueno lo que no lo está.** En esta ronda, la revisión del orquestador sobre las hojas «después» encontró placas
  montadas, un cartel desbordado, texto cortado en el borde y un rótulo bajo el margen, que el agente había dado por buenos. El
  orquestador mira las hojas con sus propios ojos antes de pasárselas a Gerson.
- **Agentes.** Los agentes no hacen commits ni `recursos:subir` ni tocan el roadmap; eso lo hace el orquestador. Dos agentes en
  paralelo nunca escriben el mismo archivo.
- **Trato con Gerson.** No se habla de créditos. Ningún secreto (por ejemplo, las credenciales de R2) va en el chat, en un commit ni en
  un archivo. Las licencias de Higgsfield, Suno, ElevenLabs Music, Mirelo y ChatGPT quedan en `[VERIFICAR]` hasta que se verifiquen.

## Parte D · Lo que quedó abierto en el Ep. 1 (5 de diciembre de 2026)

- Corcho bajo el riel (A17): corregido en el motor detrás de la bandera `EP.bajo_riel` (solo Ep. 1; el Ep. 3 sale idéntico). Recentra,
  aleja (×0,93, ×0,86, nunca < 0,7) o abre la toma. Para otro episodio: activar la bandera y comparar antes y después. Lo que quedaba en
  s05 (10:17), s06 (11:21) y s08 (16:33–16:58) se cerró en la ronda de la muestra v8, desde el constructor del episodio y sin tocar el motor
  (`005-…/auditoria_riel_2026-12-05.md`, al final): de 309,0 a 228,0 segundos-pieza, medidos con `scripts/riel_bajo_mide.py`.
- Alasta: el riel ya no muestra año (campo `fecha_texto` del hito, «TRAS LA CARTA DE DICIEMBRE DE 1764»); el hito dejó de estar en `verificar`.
- El Ep. 2 no construye («no existe el ciclo gato-arrastra-bolsa-der»): falla anterior a esta ronda.
- Ventanas cuyo título bajó por los rótulos de abajo: se aplanaron y subieron en el commit `9446ca7`; si se vuelven a tocar, se
  aplanan otra vez.
- Dos huecos de 0,7 s en s09 (pista `aprender-a-medir`) y los cruces entre familias de tonalidad (670, 838 y 951 s): nadie los oyó.
- Pendientes de Gerson: si los esquemas de composición pasan a un campo de `escenas.json`, si el aviso de «casi alineados» sube a
  error en los episodios nuevos y si la silueta de rey le basta para Luis XIV.
- Ep. 2, Ep. 3 y Prólogo: revisar la música con la regla de música continua y remezclar con el ducking nuevo.
