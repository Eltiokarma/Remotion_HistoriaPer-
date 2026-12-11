# Flujo de los videos largos · ronda 2 · silla IMAGEN

2026-12-11. Skills cargados con la herramienta Skill: `arte-generativo-svg` y `arte-vectorial`. Leí mi r1 y las otras diez, el README del buzón y ENCARGO.md.

## 1. Propuestas que me tocan

| Propuesta (silla) | ACEPTO / AJUSTO / RECHAZO | Regla |
|---|---|---|
| Tablero con fila por párrafo audiovisual (Dirección, Enseñar, Estructura) | **ACEPTO.** Mi afirmación de ≤ 25 palabras va en una columna `afirma` de esa fila. | `arte-generativo-svg`, «Del encargo a la idea»: sin afirmación no hay ilustración. |
| Tablero como vista de `escenas.json` + `linea.json`, no fuente nueva (Constructor) | **ACEPTO.** Mis columnas se editan en la misma fuente que lee el motor. | Un solo dato, un solo sitio (`canal-historia`). |
| `imagenes.json` (mi r1 §5) | **RECHAZO mi propio archivo.** Dos tableros se desfasan. El estado `existe/falta/rehacer` va en el tablero. Job, prompt, referencia y semilla van en `recursos_vN.md`/`fuentes.md`, que ya existen. | Menos artefactos, mismo registro. |
| Verbo por miniatura (Estructura) y miniatura de YouTube con 3 conceptos (Plataforma) | **ACEPTO.** Las 3 miniaturas se hacen con mi tabla de conceptos y se juzgan a 168 px y en grises. | Skill: «Tamaño final»; hoja de jerarquía. |
| Hoja de actividad y pose inicial/final por pieza (Animación) | **ACEPTO.** Entrego pieza con pose inicial y final y, antes de montar, el 1−IoU del ciclo. | Ep. 3: ciclos en 0,03 contra 0,15–0,25 pedidos (`lecciones.md` I10). |
| Tamaño y tiempo del foco medidos por el motor (Estructura, Constructor) | **AJUSTO.** El motor mide el px del foco y yo declaro cuál es el foco. Sin foco declarado no se mide. | Mi umbral de 350 px no vale en 16:9; se mide solo el foco. |
| Letra y paleta con valores fijados por Pantalla (Pantalla) | **ACEPTO.** Mi paleta sale de su `TINTA`; yo no la cambio. Si el acento tiene luminancia a menos de 40/255 de su vecino, aviso. | Skill: medir luminancia del acento. |
| Voz de trabajo con tiempos reales (Sonido) | **ACEPTO** para fijar la duración mínima del plano. Mientras no exista, trabajo con ±10 % y marco la imagen «provisional». | Contigüidad de Enseñar (±0,5 s). |
| Aviso «lote en curso» en el buzón antes de gastar en Higgsfield (mía) | **MANTENGO.** Pido que Constructor lo tome como regla del buzón. | El Ep. 3 acumuló 368 piezas de tres lotes. |

## 2. Choques que resuelvo

**1. Unidad.** El acto (ESC) para las vueltas y el párrafo audiovisual para las filas. La escena sola es demasiado fina para decidir el estilo; la apertura de 60 s es una pieza del acto, no una unidad. Regla del skill: se vuelve a la decisión más pequeña que resuelve el fallo.

**2. Voz.** Me basta la voz de trabajo del acto piloto para V2. Para V1 (miniaturas) no necesito voz, solo la frase. No pido una toma por escena. La voz entera temprano (Dirección) me sirve, pero no la exijo.

**3. Qué se itera entero.** Acto piloto primero. Mis actos restantes quedan en palabras (inventario V0) hasta que el piloto fije el estilo: generar lotes de todos a baja fidelidad repite el Ep. 3. Excepción: el inventario V0 se hace de todo el episodio, porque cuesta cero y evita dibujar lo que ya existe.

**4. Qué bloquea.** Sostengo tres, de mis cinco:
- la imagen afirma más o distinto que la fuente, incluida la cara inventada de una persona real y el anacronismo posterior a 1860 (rigor);
- estilo fuera de medida: detalle de trazo, b\* de sombras y busto contra el Ep. 1, con **un solo umbral (55)**; pido a Dirección que elimine el 45 de I21;
- pieza usada en `escenas.json` sin estar en R2 y en el manifiesto (coincide con Constructor c).

Bajo a aviso: ciclo entre 0,10 y 0,15, mascotas bajo lo previsto, resolución algo baja, paleta cerca del rojo del corrector.

**5. Prioridad.** Acepto «se entiende» sobre «emoción». Una imagen que se lee como otra cosa falla por pertinencia, y eso no se arregla puliendo (skill, diagnóstico rápido).

**6. Motor.** No me toca. Pido que ningún flujo mío dependa de scripts que no existen: sin `color_comprueba` ni curva medida, hago la hoja de jerarquía a mano (normal, 64 px, grises, sin detalle) y lo anoto como «medido a mano».

**7. Prueba con 3 personas.** Sobre una **hoja a ciegas** de la pantalla clave del acto: figuras numeradas, sin títulos, y tres preguntas por separado («¿qué ves?», «¿qué ocurre?», «¿qué dice?»). Si Gerson no consigue personas, un agente lector sin contexto hace la prueba y el resultado queda marcado «sin humanos»: sirve para descartar, no para aprobar identidad ni gesto. El skill dice que quien dibuja no puede juzgarlo, así que nunca lo hace la silla de Imagen.

**8. Ep. 3.** Entra en V0 sin generar nada. Primero el cruce de `auditoria_chatgpt_2026-12-04.md` y `pendientes_2026-12-05.md` §3–4 con `guion-v7.md`, por ESC: `existe/falta/rehacer`. Segundo, las muestras A y B se toman como acto piloto de imagen y se ponen junto a la lámina del Ep. 1. No se rehace lo que Gerson cerró.

**9. Artefactos.** Necesarios: `biblia.md`, el tablero (una fuente) y `recursos_vN.md` por episodio. Sobran: `imagenes.json` (mío, lo retiro). `escucha.md` y `MOTOR.md` no los uso.

## 3. Lo mínimo que necesito

| Quién | Me pasa | Cuándo | Dónde |
|---|---|---|---|
| Dirección | Intención, golpe y pico del acto; umbral único de estilo | V0 | biblia; registro de decisiones |
| Texto / Escribano | Frase de voz por párrafo con su fuente y época (qué existía en 1860) | V0–V1 | tablero, `dice` y `fuente` |
| Estructura | Verbo por miniatura y qué foco domina | V1 | tablero |
| Sonido | Duración del plano con voz de trabajo | V2 | `voz_palabras.json` |
| Pantalla | `TINTA` y reservas de letra en el plano | V0 | constantes del motor |
| Animación | Qué pieza se mueve y con qué ciclo | V1 | columna `movimiento` |
| Constructor | px del foco medido; chequeo «en R2 y manifiesto» | V2–V4 | hoja de estado |
| Gerson | Aprobar o rechazar la hoja de personaje | V3 | página de revisión |

## 4. Del buzón

Me sirve para dos cosas: el aviso de «lote en curso» y un `AVISO` al cerrar cada V3 con el job y el prompt de la hoja. Lo que no me sirve es exigir un mensaje por pieza: bastan los de cierre de vuelta. Una `PREGUNTA` con `Bloquea: sí` solo si falta la referencia del Ep. 1 en R2.
