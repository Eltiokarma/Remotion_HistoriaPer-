# Ep. 2 · Plan de música por escena (3 de diciembre de 2026)

Ejecuta el §9 de [`../005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md`](../005-la-plata-y-el-mercurio/auditoria_sonido_2026-12-03.md)
con lo aprendido en la música v2 del Ep. 1 ([`musica_v2_2026-12-03.md`](../005-la-plata-y-el-mercurio/musica_v2_2026-12-03.md)) y con
las cinco pistas del Ep. 2 que ya tienen prompt (`historia/musica/prompts-suno-ep1-a-ep4.md` §4). **Es un plan: no se montó
nada.** El montaje espera a que el motor quede quieto y a que Gerson genere las pistas en Suno (de las cinco, solo subió
`ep2-recorrido_v1`, y no se ha escuchado ni medido aquí: esta cuenta no tiene acceso a su Drive).

Este plan reemplaza la tabla de escenas de `prompts-suno-ep1-a-ep4.md` §4, que es del guion v3. Donde difiere de la tabla
§9.3 de la auditoría, se dice por qué.

## 1. El concepto

El mismo del Ep. 1, porque es gramática de la serie: **«El expediente se oye seco; el mundo se oye cuando entramos en él; la
música llega cuando la historia se decide.»** Lo propio del Ep. 2:

- **La marcha que se agria es el saqueo** (`ep2-golpe`). Suena cuando un jefe de la independencia toma lo ajeno «en nombre de
  la patria»: San Martín y Monteagudo (ESC 2), Bolívar, que «siguió el mismo camino» (ESC 3), y el monopolio del guano (ESC 7).
  Que vuelva la misma marcha con otro jefe dice, sin palabras, que el método se repite.
- **El reloj del interés.** El woodblock de `ep2-tension` está escrito como un reloj de pared en una oficina vacía. Es el tiempo
  que corre a favor del acreedor: suena en Londres (ESC 0, 4, 5, 9) y nunca en el Perú. Como efecto (no música), el reloj de
  pared de la casa bancaria (E2-1 de la auditoría) puede hacer de leitmotiv de ruido, como el crujido de la roca en el Ep. 1:
  el banco (ESC 0), la legación vacía después del desplome (ESC 5) y «los intereses que el Perú no había pagado en más de
  veinte años» (ESC 9). *Propuesta*: decide Gerson.
- **El mar es uno solo** (`ep2-recorrido`). La misma pista que trae el préstamo por el Atlántico (ESC 4) se lleva la plata por
  el Pacífico (ESC 6): rima de montaje con la música.
- **Mecanismo, seco.** Las explicaciones por pasos (el bono, la plata piña, el papel que vale la quinta parte, la cuenta de
  Quiroz) van sin música, sobre la mesa. La música vuelve con el «entonces» que las cierra.

## 2. Las pistas

| Pista | Estado (3 dic.) | Tonalidad pedida | Función |
|---|---|---|---|
| `ep2-tension` | **Falta generar** | sol menor eólico, 70 BPM | La sospecha y el reloj del interés |
| `ep2-respiro` | **Falta generar** | si bemol mayor, 76 BPM | El remanso: la explicación que se entiende |
| `ep2-recorrido` | `ep2-recorrido_v1` en el Drive de Gerson; **sin escuchar ni medir** | sol dórico, 80 BPM | El mar: el préstamo que viene, la plata que se va |
| `ep2-golpe` | **Falta generar** | sol menor con prestados, 84 BPM | La marcha patriótica que se agria |
| `ep2-cierre` | **Falta generar** | sol menor, termina en la quinta re–la | El balance; entrega al tema |
| `serie-mascotas` | `serie-mascotas_v1` (la del Ep. 1) | la menor | Solo M2, si tiene aire propio (§4) |
| `tema-canal` | **Falta generar**; se usa el provisional (`001-el-hombre/musica/s07-tema.mp3`) | re menor | Desde «Próximo episodio» hasta el último cuadro |

Todas las del Ep. 2 están en sol menor o en su relativo: pueden empalmarse sin choque. La del Ep. 1 que más chocaría es
`serie-mascotas` (la menor contra sol menor), y por eso nunca suena encima de otra pista (§4).

## 3. Escena por escena

Las anclas son **frases de la voz** (`narracion_tiempos.json`), no segundos: si una toma cambia, el ancla se busca de nuevo.
El segundo entre paréntesis es el de la toma actual (A3), solo para orientarse. «Bajo» y «nota» son los dos estados
intermedios de trabajo de la v2 del Ep. 1.

| Escena | Tramo (de ancla a ancla) | Pista y bloque | Estado | Por qué |
|---|---|---|---|---|
| **s00** Londres, 1822 | Desde el comienzo hasta «un millón doscientas mil libras esterlinas» (≈ 15,8) | — | ausente | El banco y su reloj (E2-1). La cifra cae sobre el silencio de la sala. |
| | De la pausa que sigue a la cifra hasta el final | `tension`, bloque 1 (contrabajo y reloj) | bajo → presente en «¿Cómo nace endeudado…?» y en los 4 s del gato | La sospecha entra después del dato, no antes; la pregunta central se oye con música. |
| s00 → s01 | El corte | `tension` sigue | presente | **Cruza el corte**: s01 abre con «Ese contrato tiene una historia», que continúa la idea. (La auditoría no lo dice; es lo que hizo la v2 del Ep. 1 en s05 → s06.) |
| **s01** Una guerra sin caja | De «En mil ochocientos veinte…» a «…la guerra duró hasta fines de mil ochocientos veinticuatro» | `tension`, bloques 2 a 4 (entra el cuarteto y el tambor apagado) | presente; protagonista en la pausa de 2 s antes de «Y una guerra hay que pagarla» | El prompt escribe el tambor apagado como «la guerra, que todavía se oye de lejos»: el marco de la guerra es donde la pista crece. Bajo la voz, la costa de 1820 (E2-2). |
| | De «Y una guerra hay que pagarla» a «Entonces, el país nació con dos deudas» | `tension`, bloque 5 (vuelve a contrabajo, fortepiano y reloj) | bajo | Las dos deudas son un concepto nuevo: la música se aparta para que se entienda. |
| | Desde «Entonces, el país nació con dos deudas» | — | ausente | **La música sale antes del corte** (puente de la auditoría, §9.5·1), en la pausa de 2 s que precede a «Entonces». Si M2 (el cuervo en 1850) tiene aire propio, suena ahí `serie-mascotas` 0–6 s, sola; si no, solo foley. La última frase («En cada caso vamos a anotar…») queda seca: es la que se regraba (bloque D). |
| **s02** Saqueo patriota | Desde el comienzo hasta «En mil ochocientos veintidós lo expulsaron de Lima» | — | ausente | Página nueva (§9.3). Campanas de Lima lejos (v4) y, en las iglesias, ninguna música: no se musicaliza a las víctimas. |
| | De la pausa de 4,5 s antes de «El método tenía nombre: secuestro» a «…la tierra terminó en manos de un oficial» | `golpe`, bloques 1 y 2 (tambor y contrabajo; entra el fortepiano con el giro a si bemol, la promesa) | presente, contenida | La marcha patriótica es el saqueo: entra con el nombre del método. Bajo la voz, el valle (E2-3). |
| | De «En el episodio anterior, el premio era…» a «…se cobró por su cuenta» | — | ausente | El eco del Ep. 1 («premio») y Cochrane se oyen secos: el Callao (E2-4) basta. |
| | De «Quiroz le puso un nombre a todo esto» a la cola | `golpe`, el acorde final sostenido (o el `Gm9` de entrada de `cierre` si la pista no trae uno limpio) | nota → protagonista breve en «Saqueo patriota» | La palabra del episodio, a pantalla completa y quieta, sobre un solo acorde (§1.3 de la serie, como «premio» en el Ep. 1). |
| **s03** Lo tomado se vuelve deuda | Desde el comienzo hasta «…llamó invasores a los que vinieron a proclamar la libertad…» | — | ausente | El Callao de 1824: cañones muy lejanos y apagados (E2-5). La ironía del cónsul se oye seca. |
| | De «Para entonces mandaba Simón Bolívar» a «…el Congreso lo recompensó con más de un millón de pesos» | `golpe`, bloque 3 | presente | **La misma marcha con otro jefe**: «siguió el mismo camino». Difiere de §9.3, que daba `golpe` a toda la escena: aquí la marcha es solo de Bolívar. |
| | De «Falta ver qué pasó con los que perdieron algo» a «Esa deuda la terminaría pagando la gente común, y más cara» | `tension`, bloques 2 a 4 | bajo → presente → **pico** | La pila de reclamos y billetes crece y la tensión con ella (v4: «la tensión sube con la pila»). |
| | `[SILENCIO 2s]` (≈ 75,1 a 77,4) | — | ausente, sin ambiente | **El silencio del episodio** (§6 del canal). Corte en seco de la música justo después de «y más cara»: el pico inmediatamente antes es lo que lo hace sentir. Hoy mide 1,4 s bajo −55 dBFS (§9.2); debe llegar a 2 s. |
| | De «Entonces, lo que se tomó…» a la cola | `respiro`, bloque 1 (fortepiano solo) | bajo | El «entonces» se oye a la luz: es la respuesta a la mitad de la pregunta central. Sale con el fundido de la cola. |
| **s04** El primer préstamo | Desde «Volvamos a mil ochocientos veintidós, a Londres» hasta «…un banquero de Londres, Thomas Kinder» | `recorrido`, bloques 1 y 2 | protagonista en la pausa de 1,5 s del viaje; bajo la voz, solo fortepiano y contrabajo (stems) | El viaje por el riel y el Atlántico: el horizonte abierto, la promesa del préstamo. La melodía del cuarteto no va bajo los nombres de Paroissien y Kinder: compite con la voz aunque se baje el volumen. |
| | De «Kinder vendía el préstamo en bonos» a «…al seis por ciento» | — | ausente | El bono se explica en seco (mecanismo). La City (E2-6). |
| | De «Por eso aquel abogado habló de usura» hasta la cola | `tension`, bloques 1 a 3 (el reloj del interés) | bajo → presente | La usura y los tratos de Paroissien; Riva-Agüero y La Fuente. **Llega hasta el corte** y lo cruza: arregla el hueco de 10,9 s de §9.2, que venía de una pista más corta que la escena. |
| s04 → s05 | El corte | `tension` sigue | bajo | s05 abre con «…otra vez con Kinder»: la misma sospecha. |
| **s05** El segundo préstamo y el impago | De «En enero…» a «Ahí está la mitad que vimos al principio…» | `tension` | bajo | Robertson y el dinero que no llegó. |
| | De «Y lo poco que llegó…» a «…y en mil ochocientos veintiséis el Perú dejó de pagar» | `tension`, bloque 4 (cuarteto y tambor, la cadencia `Am7b5–D7b9` que no resuelve) | presente → corte en seco después de «se desplomó» | La bolsa crece hasta caerse (v4). **No usa `golpe`**: sus acordes de desplome se guardan para el pico de s07 (ver §3 bis). |
| | De «Ese año, según los diplomáticos peruanos…» a «…comisiones y tratos impropios» | — | ausente | Solo el reloj de pared en la legación vacía (v4; efecto, no música). Los bonos a 30 se oyen secos. |
| | De «Entonces, quedó en Londres una deuda…» hasta la cola | `tension`, bloque 1 | presente bajo la pregunta; protagonista en la cola (5,6 s) | La pregunta de la segunda mitad tiene que quedar sonando. La escena ya tiene respiros de montaje: ahí la música es protagonista (§9.3). |
| **s06** La plata que se iba por mar | De «Antes de responder…» a «Según Quiroz, una parte salía de contrabando» | `recorrido`, bloques 3 y 4 | presente | **El mismo mar, al revés**: la pista que trajo el préstamo se lleva la plata. El Pacífico (E2-7). Difiere de §9.3, que proponía `respiro`: el mar ya tiene su música. |
| | De «El contrabando funcionaba así» a «…salía del país sin pagar nada» | — | ausente | La plata piña, paso a paso, en seco. |
| | De «Un comerciante alemán, Heinrich Witt…» a «Se hizo esa noche, sin contratiempos» | `tension`, bloque 1 | bajo | La operación de noche: la recua (E2-8). |
| | La pausa de 6 s del muelle | — | ausente | Solo el agua contra los pilotes (E2-9): lo pide el v5, sin mascota. |
| | De «En tierra, el contrabando tenía protectores» a «…había acusado a Riva-Agüero de dilapidar los fondos» | `tension`, bloques 2 y 3 | presente | La Fuente: el que acusaba protege. |
| | De «Entonces, mientras el Perú dejaba de pagar…» a 1 s después de la frase | `tension`, bloque 6 (contrabajo y reloj) | bajo → sale | **Sale antes del corte**: s07 abre un mundo nuevo (las islas) y debe oírse primero el mundo. |
| **s07** El guano | Desde el comienzo hasta «…con ventaja sobre otros» | — | ausente | La colonia de aves y el oleaje (E2-10). |
| | De «En noviembre de mil ochocientos cuarenta…» a «…ganancia neta de al menos cincuenta por ciento» | `golpe`, bloques 1 a 4 | presente → **pico del episodio** | El contrato, el monopolio de nueve años, el antiguo socio de Kinder (el arco de Quirós), la ganancia: la marcha vuelve y llega a su punto más alto (intensidad 5). |
| | M7, la sorpresa del gato (1,4 s) | — | ausente | **Corte en seco** de la música: la suspensión hace el gag (regla de la v2 del Ep. 1; §7.3 de la auditoría: la sorpresa no suena). |
| | De «Según Quiroz, fuentes independientes dan fe de sobornos…» a «…el mayor millonario de la república» | `golpe`, bloque 4 | presente | Los sobornos, sobre los acordes agriados. |
| | De «Entonces, el Perú por fin tenía con qué pagar…» a la cola | `golpe`, bloque 5 (tambor y contrabajo solos) | bajo → sale con el corte | El derrumbe de la marcha deja solo el pulso. |
| **s08** Los adelantos | De «Pero el Estado no esperó…» a «…para cambiarlos» | `respiro`, bloques 1 y 2 | bajo | El respiro después del pico (v4). Las consignaciones son mecanismo, pero largo: la música baja sostiene sin explicar. |
| | De «Un diplomático de Estados Unidos contó…» a «…con papel que valía unos cinco» | — | ausente | La cuenta del papel (25 que valen 5) va en seco. |
| | De la pausa de 4 s antes de «Entonces, el guano se gastaba…» a la cola | `respiro`, bloque 3 | presente | **Entra en la pausa y cruza el corte**: tapa el hueco de −60,8 dBFS en s08 → s09 (§9.5·3). |
| **s09** El arreglo y el balance | De «Para que Londres volviera a prestar…» a «…la mitad de lo que dejara el guano vendido en Gran Bretaña» | `respiro`, bloques 3 y 4 | bajo → presente | El canje. Londres en 1849. |
| | De «Los comisionados tenían que elegir una casa…» a «…más que duplicaron esa ganancia en poco tiempo» | `tension`, bloques 1 y 2 | bajo | La comisión para ellos. M9 y M10 (escalón 3), sin música: solo foley. |
| | De la pausa de 4,5 s antes de «Falta la cuenta que sacó Alfonso Quiroz» a «…la inversión que no llegó» | — | ausente | La cuenta de Quiroz, en seco: dos proporciones que hay que entender. |
| | De «Queda la última pregunta…» a «Hubo una excepción» | `cierre`, bloques 1 y 2 | bajo (un hilo) | Los sellos: Kinder, La Fuente, los comisionados (el sello sin voz cae en la pausa de 6 s y ahí la música sube a presente). Un solo golpe de sello por acta. |
| | De «José de La Mar devolvió…» a «…una ley abrió el camino para pagarlos» | `cierre`, bloques 3 y 4 | presente; protagonista en la pausa de 4 s antes de «Londres quedó arreglado» | La excepción y el balance. |
| | De la pausa de 5,3 s antes de «Próximo episodio» | `cierre`, bloque 5 (la quinta re–la, `D5`) | presente → sale en «Próximo episodio» | La quinta abierta es la tónica del tema: el cierre la entrega sin resolver. |
| | Desde «Próximo episodio» hasta el último cuadro | `tema-canal` (provisional hasta que exista) | presente → protagonista | Anclado a la frase, como ya hace el A3 (§9.2: «entra bien»); cubre la tarjeta. |

### Lo que este plan cumple

- **Tres estados de verdad** (ausente, presente, protagonista), con ausencias que son decisión: los comienzos de s02, s03 y
  s07, los mecanismos en seco y el silencio de s03. La excepción `estados-musica` del A3 ya no haría falta.
- **Un silencio deliberado** (s03), con el pico de tensión inmediatamente antes, y una ausencia de mundo puro (el muelle, s06).
- **Ningún hueco por error**: s04 llega al corte y s08 → s09 lo cruza.
- **Dos puentes sin música**: s01 → s02 (mientras llega la toma nueva, bloque D) y s06 → s07 (el mundo nuevo se oye primero).
- **La marcha en tres jefes y en el guano**, la misma pista: el método se repite. Sus acordes de desplome suenan una sola vez, en el pico (s07).

## 3 bis. Auditoría con `audiovision-2` (spotting)

Revisado con el flujo del skill (diagnóstico, punto de vista, spotting, concepto, tema, sincronía, convivencia con la voz).
Qué falló en el primer borrador y qué se cambió:

| Qué | Problema (skill) | Cambio |
|---|---|---|
| `golpe` en s02, s03, s05 y s07 | Un tema que suena en todas partes pierde peso (BF26); reservar un recurso aumenta su impacto en el clímax (H14). El desplome de s05 usaba los mismos acordes prestados que el pico de s07 | s05 cae sobre el bloque 4 de `tension`; los acordes de desplome de `golpe` suenan solo en s07. La marcha (bloques 1 a 3) sí vuelve con cada jefe: es el concepto |
| `recorrido` bajo los nombres de s04 | Bajar el volumen no quita la competencia de una melodía activa con la voz (BF28) | Bajo la voz, solo fortepiano y contrabajo (stems); el cuarteto solo en la pausa del viaje |

Lo que se mantuvo a propósito:

- **La sorpresa del gato (s07) sin música, en seco.** La seriedad sostiene el gag; la música que dice «esto es gracioso»
  lo delata (BF36, H18). Se comprueba al oírlo, con la versión sin corte al lado (§7).
- **Las entradas después del dato, no antes** (s00, s02, s07): la música no adelanta una lectura que la voz todavía no dio
  (BF27). La excepción es s03, donde la tensión sube con la pila antes del silencio: ahí anticipar es la idea.
- **Sincronía selectiva**: los puntos exactos son pocos (la cifra de s00, «secuestro», el corte antes del silencio,
  «se desplomó», la sorpresa del gato, «Saqueo patriota», «Próximo episodio»). Lo demás entra y sale en pausas (BF30, H15).

Sin oído no se puede comprobar nada de esto: es diagnóstico sobre el papel, con pistas que todavía no existen.

## 4. Mascotas

Como en la v2 del Ep. 1: casi todas con foley y sin música. `serie-mascotas` suena **sola** y solo en M2 (el cuervo en 1850,
escalón 1), si el animatic le da aire propio. En M7 (la sorpresa) y en M9 y M10 (escalón 3) la música se corta o no está: la
suspensión hace el gag. La coda del gato (después de La Mar) queda sin música, con foley; decide Gerson si va (D5 del A3).

## 5. Montaje (para cuando el motor quede quieto)

No se toca ahora (`musica_construir.py`, `musica_spotting.py` y `mezcla_audio.py` quedan como están). Cuando Gerson dé el
aviso:

1. Llevar el `musica_construir.py` del Ep. 2 al método del Ep. 1: anclas de texto, duración medida con la voz real (no con
   `silenceremove`) y ducking por frase con `scripts/musica_spotting.py`. Así se corrigen de una vez los dos defectos que
   `musica_v2_2026-12-03.md` §3 le anota a este episodio.
2. Declarar la excepción `ducking` si la música queda a 21–23 dB bajo la voz (la v2 del Ep. 1 la dejó sin declarar).
3. Medir con `scripts/mezcla_audio.py 002-saqueo-patriota --medir` y comparar con §9.1 de la auditoría: subidas por minuto
   (hoy 5,6), silencio de s03 (hoy 1,4 s) y huecos.

## 6. Lo que Gerson genera en Suno

Con los prompts **sin cambios** de `historia/musica/prompts-suno-ep1-a-ep4.md` §4 (cumplen `docs/REGLAS_SUNO.md`; se revisaron
contra este plan y cada bloque que el plan usa existe en su prompt):

| Pista | Archivo | Stems | Por qué los stems |
|---|---|---|---|
| `ep2-tension` | `ep2-tension_v1.wav` | **Sí** | El plan usa el contrabajo y el reloj solos (s00, s06, s05) |
| `ep2-respiro` | `ep2-respiro_v1.wav` | No | — |
| `ep2-golpe` | `ep2-golpe_v1.wav` | **Sí** | El acorde final solo (s02) y el tambor con el contrabajo (s07) |
| `ep2-cierre` | `ep2-cierre_v1.wav` | No | — |
| `tema-canal` | `tema-canal_v1.wav` | No | Lo esperan el Ep. 1 y el Ep. 2 |
| `ep2-recorrido` | ya subida (`ep2-recorrido_v1`) | si los tiene, también | El fortepiano y el contrabajo solos, en el final de s04 |

**Dos cosas que aprendimos en el Ep. 1** (`musica_v2_2026-12-03.md` §1):

1. Tres de seis pistas no salieron en la tonalidad del prompt. Al elegir entre las dos versiones que da Suno, conviene quedarse
   con la que suene en sol menor (o si bemol, la `respiro`): todo el plan cuenta con empalmar estas pistas entre sí.
2. Las pistas dejan de oírse unos segundos antes de su duración nominal. No afecta el plan (ninguna escena usa una pista entera),
   pero se mide antes de montar.

**Pistas nuevas: ninguna.** La regla 16 de `REGLAS_SUNO.md` pide reutilizar y justificar cada pista nueva. Cada estado del plan
lo cubre una de las cinco del Ep. 2, `serie-mascotas` o el tema; la única función sin pista propia, el acorde de la palabra del
episodio, sale del final de `golpe` (o de la entrada de `cierre`). Si al escuchar `ep2-golpe` no queda ningún acorde limpio de
2 a 3 s, ahí sí haría falta pedir algo, y se diría.

**Licencia.** La de Suno depende del plan de la cuenta de Gerson: `[VERIFICAR antes de publicar]`, sin resolver aquí.

## 7. Lo que no se puede juzgar sin oído

- Si `ep2-recorrido_v1` sirve: no se escuchó (esta cuenta no tiene acceso al Drive de Gerson).
- Si la marcha de `ep2-golpe` se oye patriótica y después agria, o solo pesada (el riesgo de §9 del Ep. 1: «pesada desde el
  comienzo»).
- Si el corte seco en la sorpresa del gato (s07) se oye como chiste o como error de edición (la misma duda del «thug» del Ep. 1).
- Las ausencias (s02, s03, s07 al abrir, los mecanismos) dependen de los ambientes de Higgsfield E2-1 a E2-10: sin ellos, son
  silencio digital y pueden oírse como huecos.
