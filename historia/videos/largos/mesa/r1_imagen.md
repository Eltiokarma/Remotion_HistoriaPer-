# Flujo de los videos largos · ronda 1 · silla IMAGEN

2026-12-11. Skills cargados con la herramienta Skill (los dos existen y se cargaron así, no con Read): `arte-generativo-svg` y `arte-vectorial`.

Prueba de que se cargaron (frase textual y sección):

- `arte-generativo-svg`, «Del encargo a la idea»: «**Un tema no es una idea.**» y, más abajo, «Si no se puede escribir, todavía no hay ilustración.» (la afirmación de ≤ 25 palabras).
- `arte-vectorial`, «Método: una pieza que se pueda explicar y probar», punto 2: «**Calcular el caso extremo en vez de mirarlo.**»

## 1. Cómo trabaja un ilustrador en un documental largo

- **Afirmación antes de dibujo** (`arte-generativo-svg`, «Del encargo a la idea»). Cada imagen lleva una frase de ≤ 25 palabras con una relación (dependencia, conflicto, transformación). En un largo hay unas 40–70 imágenes con voz encima, así que la afirmación se escribe por **párrafo audiovisual** y no por imagen suelta.
- **La imagen pone la otra mitad de la idea.** El skill dice que, si hay título, la imagen «no lo repite: le suma la otra mitad». En el largo, la voz dice el hecho y la imagen dice la relación.
- **Hoja de modelo una vez por personaje o lugar, no por plano.** Un personaje sale de un esqueleto y proporciones anotadas («Personajes y animales: esqueleto → masas → capas»), y después se le piden poses. La hoja se aprueba una vez y los planos solo la usan.
- **Evaluación aparte de la generación** («Proceso» 3–5): seis conceptos que son relaciones distintas, tabla concepto → claridad → pertinencia → veredicto. Esto solo vale para los planos que cargan el episodio: la apertura, el mecanismo y el golpe de cada acto. El resto parte del inventario.
- **Un efecto por prueba, una hipótesis por ronda** («Corregir con hipótesis»). Esto se aplica igual a un prompt de Higgsfield: se cambia una variable y se compara contra la versión anterior.

## 2. Qué falló en mi parte en los largos ya hechos

- **Ep. 3, estilo ajeno, medido.** La auditoría del lote de ChatGPT (`videos/003-la-deuda-defraudada/auditoria_chatgpt_2026-12-04.md`) mide detalle de trazo 24–27 contra 55–69 del Ep. 1, sombras con b\* 2–3 contra 10–18, y busto de 600 px contra 950. La imagen se hizo y se descubrió fuera de estilo después: no había una vuelta donde alguien la pusiera junto a la lámina de referencia (`lecciones.md` I21).
- **Ep. 3, ciclos que no se mueven.** Tenedores-vales y reclamantes-espera miden 1−IoU 0,03; el skill de la fase pide 0,15–0,25 (`lecciones.md` I10). Ninguna vuelta medía el ciclo antes de montarlo.
- **Ep. 3, anacronismo y personajes iguales.** Vaca lechera moderna, lámpara moderna, Rivas y Coz de la misma base (misma auditoría, §1.3). Elías con banda presidencial en 6 de 8 gestos (`pendientes_2026-12-05.md` §4).
- **Ep. 3, lo que el guion pide y no existe.** Mascotas que ni aparecen y chinos, esclavizados y presos sin dibujar (`pendientes_2026-12-05.md` §3; auditoría §1.3). Faltó cruzar inventario contra guion antes de generar.
- **Ep. 1, la imagen se pidió por rondas de Gerson.** Más expresiones, silueta que actúe, Túpac Amaru «santo y vulnerable» (`videos/005-la-plata-y-el-mercurio/recursos_v7.md`, apertura). Cada ronda salió de ver el animatic ya hecho, es decir, tarde.
- **Ep. 2/3, dibujo de personajes sin integrar.** La revisión de noviembre dejó piezas aprobadas «estáticamente» y pendientes de integración (`videos/003-la-deuda-defraudada/revision_personajes.md`, «Estado»): se dibujó sin saber cómo se mueve ni cuánto dura en pantalla.
- **Lo que más se repitió** (`lecciones.md`, «Lo que más se repitió», puntos 3 y 4): escenas planas y mascotas escasas. Las dos son fallas de imagen que se ven con el animatic y no con el guion.

## 3. Del short al largo

| Pieza del flujo de shorts | Veredicto | Por qué |
|---|---|---|
| Afirmación por beat en `biblia.json` | **Adopto**, por párrafo audiovisual | Es el §«Del encargo a la idea». Una por beat, ≤ 25 palabras. |
| Hoja de modelo una vez por serie | **Adopto, por episodio y por serie** | En el largo existen dos hojas: la de estilo (grabado a buril, tabaco, siena, ocre, crema; ya existe en el Ep. 1) y la de cada personaje con voz. |
| Miniaturas a 360 px y en grises | **Adopto**, con tira por acto | 8–12 miniaturas para un short son 8–12 beats; el largo tiene 40–70, así que se hace una tira por acto. |
| 6 conceptos solo para cuadro 0, proceso y golpe | **Adopto, 3 planos por acto** | En 18 minutos son unos 6–9 planos de «concepto», no los 40–70. |
| Dominante ≥ 350 px | **Ajusto** | En 16:9 y con el corcho hay piezas de 80–200 px que son legítimas (fichas, topónimos). Lo mido solo en el foco del plano. |
| Prueba con 3 personas | **No me toca**; sugiero la pregunta «¿qué ves?, ¿qué ocurre?, ¿qué dice?» para la pantalla clave de cada acto | No se puede iterar 18 minutos con personas. |
| Piezas en `src/shorts/tinta/` | **No sirve** | El largo ya usa el motor Riel y R2 (`historia/CLAUDE.md` §1.1·5). |
| Vuelta 0 con tinta junto a su lámina de R2 | **Adopto y refuerzo** | Es exactamente lo que faltó en el Ep. 3 (sección 2). |

## 4. Escalera de fidelidad

**La unidad de trabajo es el acto (grupo de ESC), y dentro de él el párrafo audiovisual.** La hoja de personaje es una pieza de serie con su propia escalera, que corre en paralelo.

| Vuelta | Fidelidad que necesito ver | Qué reviso |
|---|---|---|
| **V0 · Inventario** | Una tabla, sin imágenes nuevas | Qué dice el guion que se ve, qué hay ya en R2 (`recursos/manifiesto.json` y `videos/<ep>/recursos_vN.md`), qué falta, qué se reúsa con retoque. Cruzo cada mención del guion con una imagen (`lecciones.md` I15: varias por mención). |
| **V1 · Tira de afirmaciones** | Miniaturas grises a 360 px por párrafo, del acto en curso | Una afirmación ≤ 25 palabras por miniatura; claridad y pertinencia por separado; que el foco sea lo más contrastado. Los actos siguientes quedan en palabras. |
| **V2 · Animatic con las imágenes que ya hay** | El animatic del acto sobre la voz de trabajo, con las piezas reales de R2 y marcadores donde falta | Tamaño y tiempo del foco; si la composición afirma lo que el guion afirma (puedo devolver a V1); qué piezas nuevas se piden. No se genera nada caro todavía. |
| **V3 · Prueba de hoja** | **Una** hoja de Higgsfield por personaje o lugar nuevo, ya cortada y puesta junto a la referencia del Ep. 1 | Medidas del estilo (sección 6), identidad, época, expresiones. Aprobada la hoja, se genera el lote. |
| **V4 · Lote y ciclos** | Recortes finales, ciclos con cebolla y GIF, 3 cuadros de estilo del acto | 1−IoU del ciclo, resolución, alfa, una persona con un solo vestido a través de los planos (I19). |
| **V5 · Muestra** | Cuadros fijos del acto al tamaño final; render solo si Gerson lo pide | Hoja de jerarquía (normal, 64 px, grises, sin detalle) en los planos clave y miniatura de YouTube a 168 px. |

La regla de retroceso es la del skill: se vuelve a «la decisión más pequeña capaz de resolver» el fallo. Pertinencia falla → V1; tamaño o tiempo → V2; estilo o identidad → V3; recorte o ciclo → V4.

## 5. Artefactos compartidos

Propongo un archivo por episodio, `imagenes.json`, junto a `escenas.json`, para que lo lean las dos cuentas. Mi columna es solo la mía; las demás sillas no la editan.

| Qué | Quién lo escribe | Vuelta | Formato |
|---|---|---|---|
| Afirmación y intensidad por párrafo | Dirección | V0 | texto, 1 frase |
| Frase de voz del párrafo | Texto, Escribano | V0 | texto con su estado de verificación |
| Duración del plano | Sonido (`narracion_tiempos.json`) | V2 | segundos, ±10 % con voz de trabajo |
| Pieza, lámina pariente, ¿existe en R2? | **Imagen** | V0 | ruta, `existe/falta/rehacer` |
| Afirmación de la imagen, concepto elegido, descartados | **Imagen** | V1 | frase + tabla de conceptos |
| Tamaño del foco en px y fidelidad actual | **Imagen** | V2 | número y palabra de la escalera |
| Hoja: prompt, referencia, job, semilla de las piezas por código | **Imagen** | V3 | texto, también en `fuentes.md` |
| Medidas de estilo y de ciclo | **Imagen** | V3–V4 | `medidas_vN.json` |
| Paleta y luminancia, rejilla | Pantalla (Color, Alineación) | V0 | `TINTA`, `REJILLA` |
| Recursos subidos | Orquestador | V3–V4 | commit del manifiesto de R2 |

## 6. Puertas

Preguntas de puerta que propongo:

1. V1: «¿Cada imagen suma la otra mitad de la frase de voz, o la repite?»
2. V2: «¿Qué ve alguien en 2 s y qué cree que significa? ¿Coincide con la afirmación?»
3. V3: «¿Esta pieza está junto a su pariente del Ep. 1 y no se distingue en estilo?»

**Bloquea** (pocas):

- **Una imagen afirma más o distinto que la fuente.** Rigor (`historia/CLAUDE.md` §1.1·2).
- **Una cara inventada de una persona real**, sin retrato de dominio público ni silueta (`lecciones.md` I2).
- **Estilo fuera de medida**: detalle de trazo, sombras b\* y busto, con el umbral de I21. Aviso de contradicción: I21 pide detalle ≥ 45 y la Fase 3 de `producir-episodio/SKILL.md` ≥ 55. Pido que Dirección fije uno (propongo 55, que es el medido en el Ep. 1).
- **Anacronismo** posterior a 1860 en imagen de época.
- **Pieza usada en `escenas.json` sin estar en R2 y en el manifiesto.**

**Solo avisa:** ciclo con 1−IoU entre 0,10 y 0,15; mascotas por debajo de lo previsto; resolución algo baja; paleta con un tono vecino al rojo del corrector.

## 7. Impactos

| Si yo cambio… | Aviso a |
|---|---|
| La afirmación de una imagen (no coincide con el guion) | Dirección y Texto: cambia el guion o cambia la imagen |
| Una pieza nueva o un gesto | Animación (ciclo y cadencia) y Constructor (`escenas.json`, `S.expresion`) |
| El tamaño o la posición del foco | Pantalla (rejilla, carteles) y Estructura (peso del plano) |
| Un personaje (vestido, rostro) | Escribano (identidad y época), Sonido si cambia la acción |
| Los valores o la paleta de una hoja | Pantalla (Color: contraste de texto) |
| La duración mínima de una imagen en pantalla | Sonido (spotting) y Enseñar (palabra ±0,5 s) |

## 8. Coordinación entre las dos cuentas

- **`imagenes.json` y `recursos_vN.md` por episodio**, con el job de Higgsfield, el prompt, la imagen de referencia y la fecha. Sin esto la otra cuenta no puede repetir una hoja (hoy solo está en algunos `fuentes.md`).
- **El manifiesto de R2 en el mismo commit que la imagen** (`historia/CLAUDE.md` §1.1·5). Si una cuenta genera y no sube, la otra ve un hueco.
- **Un aviso de «lote en curso»** en `videos/largos/buzon/` (existe la carpeta con `leer.sh`) antes de gastar en una tanda de Higgsfield, para que las dos cuentas no generen lo mismo (el Ep. 3 tuvo 368 piezas de tres lotes distintos, `SKILL.md` Fase 0).
- **Estado de cada pieza** en tres palabras (`existe`, `falta`, `rehacer`), para que una sesión nueva que entra al Ep. 3 en guion v7 sepa por dónde seguir sin leer 20 archivos. Para el Ep. 3 propongo que mi primer entregable sea el cruce de la auditoría de ChatGPT con `guion-v7.md`, por ESC.
- **Lo que no pido aquí:** gastar créditos, renderizar o decidir la voz.
