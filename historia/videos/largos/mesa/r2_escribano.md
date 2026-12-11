# Flujo de los videos largos · ronda 2 · silla del Escribano

2026-12-11. **Skill cargado de nuevo:** `escribidor-escribano` (herramienta Skill). Leí mi r1, las otras diez, el buzón y el encargo.
Respondo desde sus §1 (la verdad va antes), §5 (orden de escalas), §9.4 (mínimo de 10 palabras), §13 y §14 (quién escribe no da fe).

## 1. Tabla de propuestas

| Propuesta (silla) | ACEPTO / AJUSTO / RECHAZO | Regla |
|---|---|---|
| Registro de hechos con una fila por afirmación, fuente y página (Escribano r1) | **ACEPTO**, es mi base y no cambia | §6; §14 paso 3 |
| Voz de trabajo del episodio entero desde E1 (Dirección) | **RECHAZO.** Cada frase que la fe cambia obliga a regrabar. E1 va en grises con texto, sin voz | §14; G21 y G23 |
| Una toma de voz por escena (Sonido) | **AJUSTO:** la toma se pide cuando el acto ya tiene fe de verdad y de redacción; antes se regraba | §5: verdad antes que oído |
| Acto de muestra con voz solo de ese acto (Mairena) | **AJUSTO:** el acto elegido lleva también cotejo completo, porque es el que Gerson ve | §6; §14 |
| Acto piloto por carga conceptual (Enseñar) | **ACEPTO**, y añado que sea además el de más cifras o citas | §6 |
| Párrafo audiovisual como unidad (Constructor) | **RECHAZO** como unidad de fe; **ACEPTO** como fila que se reabre si cambia | §14 paso 2 |
| Apertura de 60 s como puerta grande (Plataforma) | **ACEPTO** con condición: sus cifras y nombres tienen fe antes de grabarla | §6 |
| Orden «se entiende» sobre «emoción» (Dirección) | **ACEPTO**, siempre bajo «verdad» | §1 |
| Mapa de conceptos con la escena donde cada uno se presenta (Enseñar) | **ACEPTO** y lo fundo con mi glosario de términos fijos: una sola tabla | §3 ley 4 |
| `escucha.md`, «medido» u «oído» (Sonido) | **ACEPTO**; el equivalente mío es «verificado» o «de memoria» | §6 último punto |
| Registro «descartado y por qué» (Mairena) | **ACEPTO**; evita que el Duet repita un cotejo ya hecho | §6 |
| Mi mínimo de 10 palabras no rige en voz (Escribano r1) | **AJUSTO:** lo escribe Dirección en la biblia; para voz rigen 9.1, 9.3 y 9.5 | §9.4 y CLAUDE §8 |

## 2. Choques que resuelvo

**1. Unidad.** La **fe** se da por **acto**; la **fila** se reabre por afirmación o rótulo. No doy fe por párrafo (se pierde la continuidad de términos) ni por episodio (no cabe en una pasada). Regla: §14 paso 2 y §3 ley 4.

**2 y 3. Voz y qué se itera.** Primero, barato y de todo el episodio: el **registro de hechos** y la **tira en grises**, que son texto. Después, el acto piloto con voz de trabajo del clon, pero solo cuando su texto tiene fe. Los demás actos entran uno por vuelta. Todos a la vez a baja fidelidad sirve para verdad y estructura, no para el oído (§9.5 pide leer en voz alta).

**4. Bloqueos.** Reduzco mis cinco a tres.
- **Bloquea:** (a) dato, cita o atribución sin fuente, o cita no literal; (b) término o referente roto que haría entender otra cosa; (c) acto sin cotejo hecho por otra pasada.
- **Bajo a aviso:** el rótulo con marco roto o letra sin presentar (solo bloquea el render si cambia un dato); todo lo de ritmo, molde y cola débil.

**5. Prioridad.** Gerson > verdad > se entiende > emoción. Si una decisión de Gerson contradice un hecho, no la decido: se la señalo con la fila y el pasaje. Dato dudoso nunca baja a aviso.

**6. Motor.** No me toca. Pido solo que el flujo corra sin scripts nuevos: yo cito `archivo:línea` y compruebo la cita con una búsqueda a mano (§14 paso 3). Si existe un comprobador, lo uso; si no, no se detiene nada.

**7. Prueba con 3 personas.** No sustituye mi fe, y un agente no cuenta como persona. Si Gerson no las consigue, la biblia dice «no probado» y se sigue; lo que no se puede declarar es «se entiende». Un lector en frío (agente) vale como aviso, no como prueba.

**8. Entrada del Ep. 3.** Lo primero, antes de voz, imagen o render, es el **diff v6 a v7** de `guion-v7.md` contra la v6 con fe (`fe_escribano_v6_2026-12-04.md`):
- el registro de hechos de la v7 con las 4 frases [cotejo] abiertas, y la de «varias docenas», que no coincide con el libro;
- la lista de frases cambiadas, que marca qué tomas de la voz v6 y qué partes de las muestras A y B ya no valen;
- la fe de la v7 por actos, que hoy no existe;
- las frases que Gerson aprobó se listan y no se tocan.

**9. Artefactos.** Necesarios: la **biblia** (con registro de hechos y glosario) y el **tablero** por escena como vista de `escenas.json` y `linea.json` (Constructor), no una fuente nueva. Mis hechos no caben en una fila de escena: van en una tabla de la biblia, o en un `hechos_vN.md` si crece (nombre propuesto, no existe). `escucha.md` e `imagenes.json` son útiles porque dejan constancia de lo que se oyó y de lo que se generó; no me tocan. `MOTOR.md` es de Constructor. Sobran las columnas del tablero que ninguna silla lee: cada una debe tener un lector nombrado.

## 3. Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo (vuelta) | Dónde (archivo) |
|---|---|---|---|
| Dirección | Intención, pregunta central, términos que fija | V0 | `biblia.md` |
| Mairena | Voz y rótulos del acto, con lo descartado | V1 de cada acto | guion del acto |
| Enseñar | Dato que debe oírse y mapa de conceptos | V1 | biblia y tablero |
| Pantalla | Texto de rótulos y sellos con su tiempo | V3 | fila de la escena |
| Sonido | Tiempos reales de frase tras la toma | V2 | `voz_palabras.json` |
| Constructor | Anclas de `linea.json` que apuntan a una frase | cuando cambia | `linea.json` |
| Plataforma | Cifra o nombre del gancho y del título | V0, antes de grabar | biblia |
| Gerson | Frases aprobadas que no se tocan | al aprobar | biblia, registro de decisiones |

Yo entrego: el registro de hechos (V0), el acta de fe por acto (`fe_escribano_<acto>_<fecha>.md`) y el aviso de frase cambiada a Sonido, Constructor y Pantalla.

## 4. Del buzón

Me sirve: un mensaje por archivo, `leer.sh` por todas las ramas y el tipo `AVISO`. Pido tres cosas:
- Un cambio de frase de voz por cotejo o fe se avisa por el buzón con el campo **Archivos** (la frase y el acto) y **Bloquea: no**, para que la cuenta de los largos regrabe sin esperarme.
- Un `DECISIÓN` de Gerson sobre una frase aprobada se copia a la biblia el mismo día, porque el buzón no es lugar de consulta.
- El acta de fe vive en la carpeta del episodio y el buzón solo la cita: la otra cuenta lee el acta, no la conversación.

Lo que no me sirve: tratar el buzón como registro de hechos. Un hecho dudoso en un mensaje se pierde; en la biblia se hereda marcado «de memoria».
