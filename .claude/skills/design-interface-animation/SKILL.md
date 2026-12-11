---
name: "design-interface-animation"
description: "Criterio de movimiento en interfaces destilado del cuaderno de estudio propio de Designing Interface Animation (Val Head), ampliado con fuentes actuales. Usar SIEMPRE que haya que decidir si algo se anima, auditar o criticar el movimiento de una pantalla, flujo o producto, escribir la ficha o el storyboard de una interacción, definir un sistema de movimiento, planear el prototipo y la prueba de una animación, revisar su accesibilidad (prefers-reduced-motion, WCAG) o elegir la API web para animar; ante microinteracciones, transiciones, feedback, carga, onboarding o datos animados; si algo 'se siente lento', 'marea' o 'tiene demasiada animación'; y cuando se retome el estudio del libro."
---

# Design Interface Animation: movimiento con significado

Este skill convierte un pedido vago («que se sienta fluido», «ponle animación», «se ve muerto») en **decisiones de movimiento que se pueden defender, especificar y comprobar**. Sale del cuaderno «Designing Interface Animation · Cuaderno integral» (edición del 12 de noviembre de 2026), que estudia el libro de Val Head (*Designing Interface Animation: Meaningful Motion for User Experience*, Rosenfeld Media, 2016) con análisis, ejemplos propios, hipótesis y fuentes externas, y de una ampliación con fuentes consultadas el 16 de noviembre de 2026.

**Cobertura real.** Capítulos 1 a 12. La conclusión del libro no se estudió y no cuenta como aprendida.

**Los ejemplos.** Los casos comerciales del libro son históricos: no afirmes que esos productos se comportan así hoy. Los ejemplos del cuaderno (tabla de azúcar, distributiva, área del triángulo, fracciones en la recta) son aplicaciones didácticas propias, no evidencia.

Resuelve cuatro cosas que un recetario de valores no resuelve: **decidir** si un movimiento se justifica, **auditar** el que ya existe, **especificarlo** para que otro lo construya igual y **probar** si de verdad ayuda.

## Criterio rector

> El movimiento debe ayudar a entender y actuar, representar con fidelidad el estado real y conservar el acceso para quien necesita otra forma de presentación.

Toda decisión se defiende contra esas tres cláusulas. Una animación puede subir la calidad percibida y empeorar el uso: son resultados distintos y se miden por separado.

## Qué clase de afirmación es cada cosa

El cuaderno distingue cuatro planos y trata las hipótesis aparte. Consérvalos al explicar, auditar o recomendar: mezclarlos convierte un consejo en ley.

| Plano | Qué es | Cómo tratarlo |
|---|---|---|
| **Libro** | Lo que propone Head | «Head propone…». Sus rangos y ejemplos son de su contexto |
| **Análisis** | Un límite o corrección a esa propuesta | «El límite es…», con el caso que lo muestra |
| **Aplicación** | Ejemplo o diseño propio | Sirve para pensar; no describe un producto real ni prueba nada |
| **Evidencia externa** | Una fuente concreta respalda algo concreto | Con la fuente y su alcance. Norma (W3C), experimento (con muestra) y guía de oficio (sistema de diseño, practicante) no pesan igual: di cuál es |
| **Hipótesis** | Propuesta por comprobar | «Debería…; se comprobaría con…; la refutaría…». Ninguna se probó con personas |

No escribas como hecho que algo «mejora la comprensión», «reduce la carga cognitiva» o «es más usable». O una fuente lo dice para ese caso, o es hipótesis con su prueba.

## Con el repo y con otros skills

Manda lo que el usuario pide; después, el `CLAUDE.md` del repo, sus tokens y sus documentos de diseño; después, los skills. Los hermanos de abajo se usan cuando estén disponibles.

- **`diseno-y-animacion`**, si está disponible, pone los valores y la ejecución: escala de tiempo (`micro`, `corto`, `medio`, `largo`, `paso`), curvas (`llegar`, `irse`, `trasladar`), recetario, física de gestos, scripts de medición y formato de reporte al construir. Este skill pone lo que aquel no desarrolla: la decisión de animar, la auditoría, la ficha completa, el sistema de movimiento, el plan de prototipo y prueba, el mapa de plataforma y la precisión normativa. Si difieren en un número, vale el del repo y luego el de `diseno-y-animacion`. No abras una segunda escala.
- **`multimedia-learning`**: si el fin es que alguien aprenda, el criterio pedagógico (principios, tamaños del efecto, segmentación, voz o texto) es suyo. Aquí queda lo propio del movimiento.
- **`refactoring-ui`**: para ubicar el nivel del problema (alcance, contenido, comportamiento, jerarquía) antes de pulir movimiento.
- **`estructura-visual-motion`**: para video, storyboard narrativo, composición e intensidad.
- Sin hermanos, usa los puntos de partida de la sección 4 y dilo en la entrega.

## Qué te piden y qué entregas

| Encargo | Ruta | Entrega |
|---|---|---|
| «¿Animo esto?», diseñar un movimiento nuevo | 1 → 2 → 4 → 8 | Decisión razonada y ficha de interacción |
| Auditar, criticar, «se siente raro / lento / recargado» | 10, apoyado en 1 a 6 | Informe de auditoría |
| Especificar para desarrollo | 8 | Storyboard de estados y ficha |
| Definir un sistema o guía de movimiento | 7 | Guía con reglas, tokens y contrato de movimiento reducido |
| Prototipar o comprobar si funciona | 9 | Plan de prototipo y tarjetas de hipótesis |
| Implementar en web | 5 y 6, con los valores del hermano | Código con mejora progresiva y ficha |
| Explicar el tema | 3 y 11, con los planos | Explicación que distingue libro, análisis, evidencia e hipótesis |
| Retomar el estudio del libro | 12 | Actualización de este skill |

Antes de opinar sobre algo existente, míralo: el código, la página en ejecución o capturas. Si hay repo, ábrelo. El movimiento no se juzga en una sola captura: congélalo en cuatro a seis instantes, incluido el cuadro 0 (con el hermano, `scripts/tira.js`). Lo que no viste moverse se reporta como «no visto en movimiento», y su diagnóstico es hipótesis.

## 1. La puerta: ¿se anima?

**Primero sin movimiento.** Recorre la tarea con cambios instantáneos. Si así no se entiende qué pasó, dónde quedó cada cosa o qué hacer después, el problema es de estructura y se arregla ahí: primero se conserva el estado, después se hace legible el cambio.

**Cinco preguntas de control.** Si no puedes responder la primera, no se anima.

1. ¿Qué incertidumbre concreta reduce este movimiento?
2. ¿Qué necesita ver la persona al terminar? ¿Se entiende el estado final sin haber visto la transición?
3. ¿Se puede actuar mientras ocurre?
4. ¿Qué pasa la vez cincuenta? Una demora de 0,8 s repetida 25 veces son 20 s, y además parte el trabajo en trozos. Lo que se dispara decenas de veces al día (atajos, alternar un panel) va instantáneo o casi.
5. ¿Existe una alternativa equivalente con menos movimiento? ¿Qué resultado concreto nos haría retirarlo?

**Seis oficios.** Un movimiento se gana su lugar si cumple uno (mismos nombres que `diseno-y-animacion`; entre paréntesis, el capítulo de Head que lo desarrolla). Si ninguno aplica, el cambio es instantáneo. Si un estado fijo bien rotulado comunica lo mismo, gana el fijo.

| Oficio | Resuelve | Falla típica |
|---|---|---|
| Identidad (4) | Este objeto es el mismo que aquel | Veinte objetos cruzándose; animar hacia un origen que ya no existe |
| Orientación (4) | De dónde sale una capa y a dónde se vuelve | Decir «hijo» cuando solo es «encima» |
| Respuesta (6, 7) | El sistema recibió la acción o cambió de estado | Reacción visual que parece resultado sin serlo |
| Atención (5) | Hay una sola cosa que mirar ahora | Todo reclama a la vez; el énfasis no se apaga |
| Explicación (8) | Un cambio que hay que inferir | Coreografía que se recuerda sin entender la operación |
| Carácter (9) | Expresión de marca, solo en el marco y poco frecuente | El mismo rebote en todo; celebración que bloquea |

## 2. Diagnóstico por propósito

Las distinciones que más errores evitan. Úsalas como preguntas al diseñar y como criterios al auditar.

**Espacio y continuidad**

- Di cuál relación comunicas: jerarquía de navegación, superposición temporal o secuencia de trabajo. Una tarjeta que aparece encima de otra no es por eso su descendiente.
- Si algo entra desde un lugar, se espera que vuelva ahí. Si el origen ya no existe (filtrado, eliminado, fuera de pantalla), no lo animes hacia una posición inventada: eso conserva la apariencia de continuidad mintiendo sobre la estructura.
- Consistencia entre dispositivos es conservar el significado, no la trayectoria: un panel lateral en escritorio puede subir desde abajo en celular.
- La continuidad se diseña, no sale sola de interpolar. Con muchos elementos, destaca el seleccionado, conserva valor anterior y nuevo, o deja comparar dos estados fijos.
- Un control que cambia de función en el mismo sitio (de «Me gusta» a «Enviar») invita al error por doble pulsación: señala la nueva función e impide que una acción residual dispare algo.
- Un giro muestra otra cara y esconde la primera. Si hay que comparar ambas, van juntas.
- Una apertura convincente no resuelve que el control que abre no se descubra.
- Atención visual y foco programático son mecanismos distintos. Que un panel atraiga la mirada no pone el teclado ni el lector de pantalla donde deben estar.

**Atención**

- La cadena es detectar → localizar → comprender → corregir → conservar lo aprendido. Mejorar el primer eslabón no garantiza los demás.
- Intensidad no es tono: un rebote llama mucho la atención y no por eso comunica una advertencia seria. El énfasis corresponde al estado y se apaga cuando ya se entendió o se resolvió.
- La información puede perderse durante su propia animación: un contador que sube desde cero retrasa la lectura y sugiere una evolución que el dato no tiene.
- Capturar atención hacia un objetivo del negocio no es ayudar a la tarea de la persona.
- La novedad se gasta: lo que deleita una vez estorba repetido.

| Situación | Tratamiento | Evitar |
|---|---|---|
| Acción rutinaria | Confirmación local y breve | Celebración que corta la continuidad |
| Error corregible | Identificación estable y explicación accionable | Sacudir la pantalla sin diagnóstico |
| Éxito excepcional | Énfasis acotado y se puede seguir | Bloquear hasta que terminen las partículas |
| Dato actualizado | Conservar la referencia previa y resaltar el cambio | Reconstruir todas las barras desde cero |

**Antes, durante y después de actuar**

- Antes: la posibilidad se nota sin pasar el cursor (un efecto de hover no puede ser la única pista, menos en táctil). Affordance es la posibilidad real; significante, la señal que la deja ver. Hacen falta las dos.
- Durante: una vista previa es una promesa provisional, reversible al cancelar, y no finge que ya ocurrió. «Puedes soltar aquí», «recibí la ficha» y «la respuesta es correcta» son tres mensajes distintos.
- Después: se confirma lo que ocurrió de verdad. La misma salida visual puede significar completar, archivar o borrar; un estado persistente o un deshacer precisa cuál fue.
- El ajuste automático (snap) ayuda al editar y altera lo evaluado: si el sistema corrige en silencio la ficha de 3/4, ya no se sabe si la persona eligió bien. Decláralo o separa práctica de evaluación.
- Con latencia, la respuesta lleva la identidad de su solicitud. Si llega tarde y el contexto cambió, no se inserta.

**Feedback y espera**

- Estados que no se confunden: recibido, procesando, éxito, fallo e incierto. Además, «correcto» no es «guardado». Sin respuesta no es fallo: es «no sabemos».

| Mensaje | Puede afirmar | No demuestra |
|---|---|---|
| Indicador de actividad | Hay una operación pendiente | Cuánto falta ni que avance |
| Etapa identificada | El proceso está en una fase comprobable | Que todas las fases duren igual |
| Porcentaje medido | Una fracción de una unidad definida está completa | Que falte esa misma fracción de tiempo |
| Confirmación de éxito | Se verificó el resultado anunciado | El éxito de operaciones posteriores |

- No se inventan etapas ni se alarga la carga para lucir el final. Un porcentaje dice qué mide.
- Un error de entrada se describe en texto (WCAG 3.3.1). Una sacudida informa rechazo, no diagnóstico; formato inválido, respuesta incorrecta y fallo de red piden mensajes distintos.
- Skeleton, evidencia acotada: en una prueba con 136 participantes móviles y cargas simuladas de igual duración (Viget, 2017), el esqueleto no ganó ni en espera percibida (2,82 s frente a 2,41 del spinner y 2,29 de la pantalla vacía) ni en tiempo de tarea. No prueba que siempre pierda; prueba que la popularidad no reemplaza validar en la tarea propia. Un esqueleto que solo dibuja el marco, sin la forma del contenido, equivale a un spinner (NN/g).
- Parpadeo de indicadores (guía de oficio, Vercel): esperar unos 150 a 300 ms antes de mostrar un loader y, si aparece, sostenerlo 300 a 500 ms. Con el hermano, usa sus valores (200 y 320 ms).
- El ritmo visual de una barra cambia la duración percibida (Harrison y otros, 2007 y 2010), con resultados dispares entre estudios. Úsalo solo sobre progreso real: nunca falsees la fracción medida.
- Espera anormal: di que tarda más de lo habitual, conserva lo ingresado, ofrece recuperar sin duplicar la operación y no declares fallo definitivo si el resultado se desconoce.

**Explicar y enseñar** (lo propio del movimiento; el resto es de `multimedia-learning`)

- Percibir, interpretar y transferir son tres resultados. La fluidez no mide los dos últimos. La prueba es un caso nuevo, resuelto y justificado sin la animación.
- Toda demostración deja ver estado inicial, acción, cambio y resultado, y conserva la referencia para comparar.
- Evidencia: tres metaanálisis dan una ventaja pequeña de la animación sobre imágenes fijas (d = 0,37 en Höffler y Leutner, 2007; g = 0,226 en Berney y Bétrancourt, 2016; g = 0,23 en Castro-Alonso y otros, 2019). La ventaja crece cuando lo que hay que aprender es justo el detalle del cambio mostrado (Ploetzner, Berney y Bétrancourt, 2021). Tversky, Morrison y Bétrancourt (2002) explican los fracasos con dos principios: congruencia (el formato corresponde a lo que se quiere transmitir) y aprehensión (lo mostrado debe poder percibirse con precisión; una animación continua suele costar, y las personas conciben los sucesos como pasos discretos). Señalan además que muchas ventajas publicadas venían de comparar contra un fijo con menos contenido o sin interactividad. Regla de trabajo: **anima el cambio que hay que inferir; congela lo que hay que comparar**; parte en pasos y da control.
- Datos: una transición animada entre dos estados de un gráfico puede mejorar la lectura si está bien diseñada, por ejemplo por etapas (Heer y Robertson, 2007). Para analizar tendencias, la animación fue la forma menos eficaz frente a trazas fijas y pequeños múltiplos, aunque gustara más (Robertson y otros, 2008). Presentar no es analizar: para comparar, gráficos fijos lado a lado.
- Interpolar entre dos datos no mide lo intermedio. El orden de aparición no es causalidad. Si lo animado codifica una cantidad, respeta su matemática: duplicar el radio cuadruplica el área.
- Completar un onboarding no demuestra aprendizaje: reconocer un control con guía, usarlo sin guía y transferirlo a otra tarea son pruebas distintas.
- La variante de movimiento reducido conserva el argumento con los mismos estados, fijos y rotulados. Mostrar solo la fórmula final elimina el razonamiento que se quería enseñar.

**Caso patrón: ejercicio educativo** (resolver, comprobar, revisar, continuar)

| Estado | Qué permanece | Movimiento permitido | Siguiente acción |
|---|---|---|---|
| Edición | Problema, respuesta, instrucciones | Feedback local del control | Editar, pedir pista, comprobar |
| Comprobación pendiente | Respuesta y ejercicio ligados a la solicitud | Actividad discreta, si informa | Esperar o cancelar |
| Incorrecto | Entrada original y explicación del paso | Énfasis local en la relación relevante | Reintentar o abrir explicación |
| Correcto | Resultado verificable | Confirmación breve, sin bloqueo | Revisar o continuar |
| Guardado pendiente | Resultado conceptual y aviso aparte | Indicador distinto del de evaluación | Continuar si es seguro |
| Fallo o incertidumbre | Trabajo conservado y estado conocido | Ninguno que simule éxito o culpe | Recuperar o reintentar sin duplicar |

Una pista se abre como región subordinada, no mueve el campo mientras se escribe ni borra la respuesta, y si llega tarde se descarta cuando el ejercicio ya cambió. Nunca conviertas un problema de guardado en «respuesta incorrecta».

## 3. Los doce principios, traducidos

El criterio de éxito cambia: una escena pide contemplación; una herramienta debe aceptar decisiones, interrupciones y repetición. Cada principio cuesta atención, tiempo o complejidad y debe justificar su aporte.

| Principio | En interfaz sirve para | Límite |
|---|---|---|
| Timing y spacing | Separar cuánto dura de cómo se reparte el avance en ese tiempo | Igual duración no es igual sensación ni igual velocidad instantánea |
| Follow-through y overlapping | Asentar una llegada; desfasar entradas relacionadas | El desfase suma espera; un rebote no expresa masa sin modelo físico |
| Anticipación | Resaltar la zona que va a cambiar | Si la intención ya fue explícita, prepararla retrasa la respuesta |
| Acción secundaria | Reforzar el significado de la principal | Si al quitarla no se pierde información, era adorno |
| Arcos | Seguir un objeto entre origen y destino | Un fenómeno rectilíneo no traza curvas «porque queda orgánico» |
| Squash and stretch | Sugerir material o impacto en el marco | No deformar texto, cifras ni geometría que es el argumento |
| Slow in y slow out | Distinguir arranque, recorrido y llegada | Velocidad constante y progreso real van lineales |
| Exageración | Contraste entre estados; energía en lo excepcional | Nunca sobre dimensiones que codifican valores |
| Dibujo sólido | Capas y profundidad con sombra y escala | Más pequeño puede leerse como lejano, minimizado o menos importante |
| Pose a pose y straight ahead | Fijar estados clave antes que trayectos | El formato final no demuestra el método |
| Appeal | Claridad, ritmo y consistencia | No exige ser llamativo; lo discreto dura más |
| Staging | Qué se ve, en qué orden y qué queda de referencia | No se arregla con curvas: es decidir dónde mirar |

## 4. Tiempo, curva, interrupción y rendimiento

**Tres relojes.** Primera respuesta perceptible (¿me recibió?), disponibilidad funcional (¿ya puedo seguir o cambiar de idea?) y final visual (¿terminó de asentarse?). El segundo nunca espera al tercero. Una animación fluida puede ser bloqueante: bloquear aquí es impedir la siguiente decisión, no ocupar el hilo principal.

- Ancla medible del primer reloj: INP, que mide hasta el siguiente cuadro pintado tras una interacción; bueno es 200 ms o menos y pobre es más de 500 ms, en el percentil 75 (web.dev).
- Los 0,1 s de Nielsen hablan de la impresión de respuesta instantánea; 1 s y 10 s, de continuidad y atención. No dicen que una animación de menos de 100 ms sea invisible ni dan una duración óptima.

**Duración: hipótesis de trabajo, no ley.** Las escalas coinciden en orden de magnitud y ninguna es un umbral perceptivo.

| Fuente | Escala (ms) |
|---|---|
| Head (libro) | 200 a 500; recorridos chicos 200 a 350, mayores 400 a 500 |
| Material 3 (tokens) | corto 50·100·150·200 · medio 250·300·350·400 · largo 450·500·550·600 · extralargo 700 a 1000 |
| Carbon (IBM) | 70·110·150·240·400·700, en dos registros: productivo para tareas y expresivo para momentos significativos |
| `diseno-y-animacion` | 120·200·320·480, y 900 para un paso explicativo |

Lectura común: respuesta de un control, 50 a 150 ms; interfaz corriente, 150 a 300 ms; superficies grandes, 300 a 500 ms; más de 500 ms solo para lo raro o lo explicativo, que va por pasos y al ritmo de la persona. Sin escala del proyecto ni hermano, parte de 120, 200, 320 y 480 ms.

- Importa el recorrido: 200 px en 0,4 s son 500 px/s y 800 px en el mismo tiempo son 2000 px/s. Conservar la duración entre pantallas cambia la experiencia; un ancho intermedio puede dar el peor cruce de objetos.
- Si una transición exige demasiada atención, alargarla rara vez ayuda: reduce objetos, mantén un rótulo, simplifica el recorrido o presenta estados comparables.
- «Calmado» no es «lento»: pesan la estabilidad, la poca simultaneidad, la distancia y el control.

**Curva.** `x(t) = x₀ + (x₁ − x₀) · E(t/T)`: la curva E reparte el avance en el tiempo y no es la trayectoria espacial.

- Lo que entra o responde a la persona desacelera, lo que sale acelera y lo que va entre dos puntos visibles hace ambas cosas. Puntos de partida: `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.4, 0, 1, 1)` y `cubic-bezier(0.4, 0, 0.2, 1)`. Una curva que arranca lenta se siente como falta de respuesta justo después de pulsar (oficio).
- Lineal para cambios solo de color u opacidad, para progreso real y para fenómenos de velocidad constante.
- Material 3 Expressive separa resortes espaciales (posición y tamaño, pueden rebasar) de resortes de efectos (color y opacidad, sin rebote). Aunque no uses Material: no hagas rebotar un color.
- Compresión que conserva área en 2D: `sx · sy = 1` (estirar 1,2 en horizontal pide 0,833 en vertical).

**Escalonado.** Total = `T + (N − 1)·Δ`: veinte tarjetas de 300 ms con 60 ms de separación tardan 1440 ms. Movimientos simultáneos ≈ `min(N, techo(T/Δ))`: con 400 ms y 40 ms coexisten unos diez. Bajar la concurrencia y bajar la duración total son objetivos distintos.

**Interrupción.** Ante una orden nueva hay cuatro políticas: ignorar, encolar, reiniciar o adaptar desde el estado actual. Se elige por la semántica de la acción.

- Estados reversibles (abrir y cerrar, alternar): adaptar desde la posición pintada hacia la última intención.
- Transacciones (enviar, pagar, guardar): ni se descartan ni se duplican. «Gana la última orden» no sirve aquí.
- En CSS, una transición se redirige desde el valor en curso y una animación de keyframes reinicia; un resorte conserva la velocidad. Lo que deba poder invertirse a media carrera va como transición, como Web Animations con `reverse()` o como resorte.

**Rendimiento.** Fluidez técnica y rapidez percibida se relacionan y no son lo mismo. Anima `transform` y `opacity`; cualquier otra propiedad se perfila en el dispositivo objetivo. Nunca `transition: all`: lista las propiedades. El promedio de FPS esconde lo que importa: un tirón justo después de pulsar pesa más que muchos segundos fluidos en reposo.

## 5. Plataforma web: qué herramienta para qué

Estado a noviembre de 2026. Esto envejece rápido: verifica en MDN o caniuse antes de depender de algo y envuélvelo en `@supports` o una comprobación en JS.

| Necesidad | Herramienta | Disponibilidad | Cuidado |
|---|---|---|---|
| Cambio simple entre dos estados | Transición CSS | Universal | Se redirige sola al interrumpir |
| Entrada y salida desde `display: none`, diálogos, popovers | `@starting-style` y `transition-behavior: allow-discrete` | Baseline desde 2024 (Firefox 129) | `allow-discrete` va dentro o después del shorthand `transition` |
| Rebote o resorte sin JS | `linear()` | Chrome 113, Firefox 112, Safari 17.2 | Duración fija: no hereda la velocidad de un gesto |
| Animar a `height: auto` | `interpolate-size` y `calc-size()` | Solo Chromium 129+; Safari en Technology Preview (octubre de 2026); Firefox no | Sin soporte salta al final: aceptable como mejora |
| Cambio de vista o elemento compartido en la misma página | View Transitions (`document.startViewTransition`) | Baseline desde octubre de 2025 (Firefox 144); `<ViewTransition>` estable en React 19.3 | En el laboratorio de `diseno-y-animacion` (Chromium 153) bloqueó el puntero hasta el final y saltó al interrumpir |
| Lo mismo, pero interrumpible | FLIP con Web Animations y `reverse()` | Universal | Más código; conserva recortes y control |
| Transición entre páginas (MPA) | `@view-transition` | Chrome y Edge 126+, Safari 18.2+; Firefox aún no | Mismo origen; sin soporte navega normal |
| Animación ligada al scroll | `animation-timeline: scroll()` o `view()` | Baseline desde octubre de 2026 (Chrome 115, Safari 26, Firefox 159) | Recién llegada: `@supports` y una base sin animación. Solo si el scroll recorre un orden o una relación |
| Escalonado sin JS | `sibling-index()` | Chromium desde 2025; Firefox y Safari, verificar | Respaldo con una propiedad `--i` por elemento |
| Pausar, invertir, buscar o encadenar | Web Animations API | Universal | Lee la posición pintada, no el destino |
| Gestos con inercia, resortes con velocidad, líneas de tiempo largas | Librería (Motion, GSAP) | GSAP sin costo desde abril de 2025, con licencia propia de Webflow | Justificada al coordinar varios elementos; revisa la licencia |

Orden de preferencia (guía de oficio, Vercel): CSS, luego Web Animations, luego una librería. De la misma guía: ancla `transform-origin` donde el movimiento empezaría físicamente y, en SVG, transforma un `<g>` contenedor con `transform-box: fill-box`.

**Mejora progresiva.** La base permite leer y actuar sin el efecto. Si el contenido arranca en opacidad cero y falla el código que lo revela, la mejora se volvió condición de acceso. El movimiento se suma solo cuando existen sus condiciones:

```css
/* Base para todos: solo fundido. El estado cerrado es también el de salida. */
[popover] {
  opacity: 0;
  transition: opacity 200ms linear, display 200ms allow-discrete, overlay 200ms allow-discrete;
}
[popover]:popover-open { opacity: 1; }
@starting-style { [popover]:popover-open { opacity: 0; } }

/* El desplazamiento se añade solo si la persona no pidió reducir movimiento. */
@media (prefers-reduced-motion: no-preference) {
  [popover] {
    translate: 0 8px;
    transition: opacity 200ms linear, translate 200ms cubic-bezier(0, 0, 0.2, 1),
                display 200ms allow-discrete, overlay 200ms allow-discrete;
  }
  [popover]:popover-open { translate: 0 0; }
  @starting-style { [popover]:popover-open { translate: 0 8px; } }
}
```

```js
// View Transition con salida de emergencia: sin soporte o con movimiento reducido, mismo resultado sin transición.
function cambiarVista(actualizarDOM) {
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reducir) return actualizarDOM();
  return document.startViewTransition(actualizarDOM);
}
```

Los dos ejemplos se probaron en Chrome 153 (16 de noviembre de 2026), con y sin movimiento reducido. Sus valores son ilustrativos: usa los del sistema del proyecto.

## 6. Acceso

El tiempo también excluye: un control que cambia antes de que la persona pueda activarlo es inaccesible aunque sea visible, y un avance automático penaliza a quien necesita más tiempo para leer o manejar su dispositivo. Nada avanza ni desaparece solo si hay que leerlo o actuar sobre ello.

| Criterio WCAG 2.2 | Nivel | Qué exige, con sus condiciones |
|---|---|---|
| 2.2.2 Pausar, detener, ocultar | A | Movimiento, parpadeo o desplazamiento que empieza solo, dura más de cinco segundos y va en paralelo con otro contenido necesita un mecanismo para pausarlo, detenerlo u ocultarlo, salvo que sea esencial. La información que se actualiza sola en paralelo pide ese control (o el de su frecuencia) sin el umbral de cinco segundos |
| 2.3.1 Tres destellos | A | No más de tres destellos en cualquier periodo de un segundo, o por debajo de los umbrales de destello general y rojo. Una advertencia previa no sustituye cumplir |
| 2.3.3 Animación por interacción | AAA | El movimiento disparado por interacción puede desactivarse salvo que sea esencial para la función o la información. La identidad de marca no lo vuelve esencial |
| 2.5.7 Movimientos de arrastre | AA | Toda función por arrastre tiene una alternativa de puntero único sin arrastrar. No es lo mismo que tener teclado |
| 3.3.1 Identificación de errores | A | El error de entrada detectado se identifica y se describe en texto. Color o animación solos no bastan |
| 4.1.3 Mensajes de estado | AA | Los mensajes de estado son determinables por programa para anunciarse sin recibir foco. No es anunciar toda mutación ni mover el foco a cada aviso |

Esta tabla relaciona criterios con el movimiento; no es una auditoría de conformidad.

**Riesgo vestibular** (Head, 2015 y 2019). Lo que más dispara mareo o náusea: el tamaño relativo del movimiento en pantalla, direcciones o velocidades distintas a la vez (paralaje), la distancia recorrida y el movimiento constante cerca de un texto. Acortar la duración no lo vuelve seguro: el mismo recorrido más rápido es más intenso.

**Movimiento reducido no es duración cero.**

- Con `prefers-reduced-motion: reduce` se quitan desplazamientos amplios, zoom y paralaje, y se conservan información, orden, foco y controles. Sustituye el traslado por un fundido o por estados fijos. La técnica C39 del W3C es suficiente en su contexto, no la única vía.
- Base sin movimiento: parte del estado estático y añade el movimiento dentro de `prefers-reduced-motion: no-preference`.
- El movimiento nunca es el único canal de una información importante, y lo que se repite a cada rato no lleva movimiento añadido (Apple HIG).
- Si quitar el movimiento destruye el significado, falta diseñar la alternativa.

**Semántica, foco y anuncios.** Que un contenido exista en el documento, que pueda recorrerse, que se anuncie y que reciba el foco son cuatro decisiones. Estructura semántica antes que ARIA. El texto alternativo de una figura cuenta la relación («una copia congruente se coloca para formar un paralelogramo»), no la coreografía («una pieza sube»).

## 7. Personalidad y sistema de movimiento

Coherencia es compartir reglas y responder de forma confiable, no aplicar el mismo efecto a todo: una advertencia, una confirmación rutinaria y una celebración tienen funciones distintas. La personalidad aparece en cómo responde el sistema, sobre todo cuando algo falla.

**Dos rutas que se complementan.**

1. *Inventario de lo que existe.* Por cada movimiento: disparador, estados inicial y final, propósito, propiedades, duración, retraso y trayectoria; además repetición, interrupción, errores, latencia y persistencia del resultado. Separa observación («se desplaza 24 px y rebota dos veces») de interpretación («es amigable»); la interpretación es hipótesis.
2. *De adjetivos a decisiones.* Tres adjetivos, cada uno con su traducción operativa y su límite:

| Atributo | Traducción operativa | Límite |
|---|---|---|
| Precisa | Destinos estables, estados inequívocos, cifras sin deformar | Precisión no es rigidez temporal |
| Cercana | Feedback local, comprensible y no punitivo | No infantilizar ni añadir mascota por obligación |
| Enérgica | Contraste reservado a momentos relevantes | No competir todo el tiempo con el contenido |
| Calmada | Poca simultaneidad y referencias estables | No volver lenta una tarea frecuente |
| Curiosa | Invitar a explorar relaciones reversibles | No esconder controles esenciales para sorprender |

Son propuestas de diseño, no correspondencias psicológicas universales. Se prueban preguntando qué cualidades reconoce la gente sin sugerírselas y midiendo también la tarea: una buena nota de marca no compensa más errores.

**Energía.** Poca en lo rutinario y más en lo excepcional. El contenido (cantidades, relaciones, datos, texto) guarda fidelidad; el marco expresa. Una referencia de marca inspira una cualidad, no un mecanismo literal.

**Interacción representativa.** Para fundar el sistema elige la que obliga a resolver más cosas, no la más vistosa (revisar un error exige atención, explicación, retorno, acceso y repetición). De ella se abstraen reglas, no el efecto: cómo aparece la información subordinada, qué se queda quieto, cuándo se acepta una acción nueva y cómo se muestra un estado incierto.

**Qué contiene una guía de movimiento.** Tres adjetivos con su traducción · tokens de duración y curva con su uso · reglas por oficio · política de interrupción · lista de lo que no se hace · contrato de movimiento reducido · plantilla de ficha · versión y fecha. Queda escrita en el proyecto, no en la conversación.

## 8. Especificar: storyboard y ficha

Pensar el movimiento temprano revela relaciones de información (qué origina un panel, qué se conserva, qué significa volver); no significa animar los bocetos.

**Storyboard de estados.** Relaciones antes que milisegundos: inicial → activación → resultado → retorno, más cancelación y fallo cuando importan. Sirve para discutir estructura y secuencia; no demuestra latencia ni interrupción real. «Abrir suavemente» es una instrucción ambigua; estados anotados no lo son. Elige la representación que resuelve una duda real: una línea de tiempo para simultaneidad y desfases, un storyboard para relaciones.

**Ficha de interacción.**

```
Nombre y propósito: acción concreta e incertidumbre que resuelve · oficio
Disparador y condiciones: acción de la persona, evento del sistema, restricciones
Estado inicial → final: contenido, función, selección, foco, disponibilidad
Invariantes: qué no debe perderse, cambiar ni quedar inaccesible
Movimiento: propiedades, trayectoria, duración y curva (tokens), desfases, repeticiones, recorrido en px
Interrupción: ignorar / adaptar / cancelar / encolar, con su razón semántica
Latencia y fallos: recibido, procesando, éxito, fallo, incierto
Persistencia: qué información queda después y cómo se recupera
Variantes: pantallas, contenido largo, teclado, puntero, movimiento reducido
Validación: pregunta, comparación, medida, criterio de decisión
Si se quita, se pierde: …
Versión, fecha y responsable
```

Si «Si se quita, se pierde» queda vacío, quita la animación. Cada público lee algo distinto (diseño la intención, desarrollo los estados y la interrupción, evaluación los criterios), y un video solo no cubre a ninguno. La ficha lleva versión: un clip viejo no debe competir en silencio con el comportamiento vigente.

## 9. Prototipar y probar

**Un prototipo responde una pregunta.** Fidelidad de movimiento e interactividad son ejes distintos, y el acabado no dice qué preguntas permite responder.

| Formato | Responde | No responde |
|---|---|---|
| Papel o estados fijos | Estructura, secuencia, qué se conserva | Ritmo, interrupción, latencia |
| Clip o composición animada | Ritmo, coordinación, referencia para desarrollo | Descubribilidad, comprensión, decisiones libres (el cursor del video no es una persona eligiendo) |
| Porción interactiva | La parte difícil con decisiones reales | Lo que quedó fuera: responsive, semántica, teclado, textos largos |

- Incluye la parte difícil de la pregunta: si estudias la espera, no precargues las respuestas.
- Dos estados claros no garantizan un trayecto claro: revisa superposiciones e ilegibilidad intermedia.
- Se para al responder la pregunta con la evidencia necesaria, no al pulir. El código de prototipo no pasa a producción si asume contenido fijo, cero fallos o una sola pantalla.

**Pruebas que revelan el sistema.** Abrir y cerrar antes de que termine · repetir rápido sin que se arme una cola absurda · cambiar de selección mientras llegan datos anteriores · cancelar un arrastre o salir de su zona · texto largo, interfaz ampliada y otro método de entrada · separar la tarea del manejo del control · repetir con un problema distinto para ver aprendizaje y no ejecución guiada.

**Tarjeta de hipótesis.**

```
Hipótesis: …
Comparación: alternativa con contenido, acceso y calidad equivalentes
Medida principal: errores, recuperación, tiempo, transferencia (no solo agrado)
Qué la refutaría: …
```

**Hipótesis abiertas.** Ninguna está validada. Úsalas para proponer pruebas, nunca como resultados.

| Hipótesis | Comparación | Medida | Refutación |
|---|---|---|---|
| H1. La continuidad espacial ayuda a regresar | Transición de identidad frente a cambio fijo bien rotulado | Errores y tiempo al recuperar el objeto | Igual desempeño y más espera |
| H2. Un énfasis local facilita corregir | Error localizado frente a reacción global, mismo texto | Corrección del paso relevante | Solo mejora la detección |
| H3. Una secuencia ayuda a transferir | Animación controlable frente a estados fijos comparables | Problema nuevo sin ayuda | Mejora el reconocimiento, no la transferencia |
| H4. La vista previa reduce errores de destino | Vista provisional frente a destino rotulado | Colocaciones equivocadas y cancelaciones | Se confunde con operación terminada |
| H5. Un escalonado ordena una lista | Simultáneo, escalonado corto y fijo | Localizar un elemento; tiempo disponible | La espera sube más que la claridad |
| H6. Lo interrumpible mejora el control | Adaptar desde el estado actual frente a cola | Acciones ignoradas; resultado esperado | Las reversiones confunden el estado |
| H7. La personalidad se reconoce | Valoración sin sugerir adjetivos | Descripciones espontáneas y tarea real | Solo se reconoce si se explica |
| H8. La variante reducida conserva la explicación | Secuencia discreta frente a movimiento | Comprensión y acceso a todos los pasos | Se pierden relaciones o controles |

**Pruebas que se responden solas.** No compares una versión animada bien rotulada contra una fija sin explicación. No digas dónde mirar y luego concluyas que el diseño guía solo. No quites la latencia si estudias la espera. No confundas preferencia declarada con desempeño.

**Registro.** Participantes y contexto, versión, tarea, condiciones, medidas y fallos. Con muestra chica o sin análisis estadístico, describe lo observado sin volverlo ley. Un resultado negativo sirve: puede justificar quedarse con lo más simple. En educación, mide también después y con problemas distintos.

## 10. Auditar un flujo

1. Recorre la tarea sin animación y comprueba que la estructura se entiende.
2. Ubica las transiciones donde se pierde contexto o una acción queda ambigua.
3. Asigna a cada movimiento un oficio y marca para retiro los que no lo tienen.
4. Prueba repetición, interrupción y llegada tardía de datos.
5. Verifica que cada confirmación describe un estado real y que la misma acción conserva su significado en todos los dispositivos.
6. Comprueba que cantidades, datos y contenido se mantienen fieles, sin valores interpolados que parezcan datos.
7. Revisa lectura, foco, anuncios, alternativas de entrada y preferencia de movimiento.
8. Mide la tarea y anota los límites de la evidencia.

**Prioridad.** P1: pérdida de datos, resultados confusos, inaccesibilidad y bloqueo de acciones. P2: continuidad, orientación y recuperación. P3: refinamiento expresivo. La estética no se elimina; solo no se pule una experiencia que todavía falla en su función.

**Informe de auditoría.** No corrijas nada salvo que lo pidan, y no inventes hallazgos para llenarlo: si algo funciona, dilo con la misma evidencia con la que marcarías una falla.

```
## Auditoría de movimiento: [flujo o producto]
Visto: código / página corriendo / capturas / solo descripción (entonces todo es hipótesis) · no visto en movimiento: …
Inventario: nombre · disparador · oficio · propiedades · duración y curva · interrumpible · variante reducida
Hallazgos, de P1 a P3, uno por línea:
  prioridad · qué pasa (observación, no interpretación) · criterio que incumple · arreglo · cómo comprobarlo
Lo que funciona y no hay que romper: …
Para retirar: movimientos sin oficio
Hipótesis y pruebas: tarjetas de la sección 9
No verificado: dispositivo real, lector de pantalla, personas, otros navegadores
```

## 11. Ideas simplificadas y su corrección

Lista de control rápida. Si una recomendación tuya suena como la columna izquierda, corrígela.

| Idea simplificada | Corrección |
|---|---|
| Si se mueve, se comprende | Puede atraer atención sin explicar relaciones |
| Más principios de animación es mejor | Cada recurso justifica su tiempo, atención y complejidad |
| La duración define el movimiento | También la distribución temporal, la distancia y la trayectoria |
| Menos de 100 ms es invisible | La referencia de respuesta instantánea no es un umbral de visibilidad |
| 200 a 500 ms es la duración correcta | Orientación de un contexto, no ley |
| Una animación suave no bloquea | Puede impedir actuar aunque se pinte fluida |
| La última orden siempre gana | Vale para estados reversibles, no para transacciones |
| Un rebote expresa una masa concreta | Sin modelo físico es una convención expresiva |
| La curva temporal es la trayectoria | Avance en el tiempo y recorrido en el espacio son variables distintas |
| Un skeleton siempre mejora la espera | Hay evidencia contextual en contra: se prueba en la tarea propia |
| Un spinner significa progreso | Actividad, etapa, proporción y éxito son mensajes distintos |
| Casi terminado es que falta poco | Una fracción de trabajo no es una fracción de tiempo |
| Un error visible es un error comprensible | Faltan identificación, diagnóstico y forma de corregir |
| El snap facilita toda tarea | Puede alterar una respuesta evaluada |
| La transición arregla la navegación | No recupera un estado que la arquitectura perdió |
| Tutorial completado es aprendizaje | Se comprueba ejecución sin guía y transferencia |
| Una demo convincente valida el producto | Puede mostrar un guion sin decisiones reales |
| Consistencia es repetir el mismo efecto | Se conservan reglas y significado, no geometrías |
| Calmado es lento | Pesan estabilidad, simultaneidad, distancia y control |
| Reducir movimiento es duración cero | Se conservan información, foco, secuencia y alternativas |
| Con teclado se resuelve el arrastre | La alternativa de puntero sin arrastre cubre otra necesidad |
| Menos de cinco segundos siempre es accesible | Ese umbral es condición de un solo criterio |
| La secuencia visual demuestra causalidad | El orden de presentación no reemplaza la evidencia del fenómeno |
| Interpolar datos rellena la historia | Lo intermedio animado puede no haberse observado |
| Animar una tendencia ayuda a analizarla | Sirve para presentar; para comparar rinden más los gráficos fijos lado a lado |
| Es Baseline, entonces va sin respaldo | Recién disponible no es disponible para toda tu audiencia |

Las dos últimas filas vienen de la ampliación; las demás, del cuaderno.

## 12. Cuando se amplíe el cuaderno

Este skill crece con el cuaderno. Al estudiar algo nuevo (la conclusión del libro, una relectura, otra fuente):

1. Agrégalo en la sección que corresponda, con su plano: libro, análisis, aplicación, evidencia externa o hipótesis.
2. Contrástalo con las reglas ya escritas y señala las tensiones en vez de esconderlas.
3. Si es una fuente externa, anota la fecha de consulta y su alcance. La tabla de plataforma se revisa entera cada vez, porque caduca.
4. Propónlo como actualización de este skill, no como un skill nuevo.

## Brutal facts

Conclusiones incómodas del cuaderno. La etiqueta no significa que sean hechos experimentales; solo la quinta cita evidencia, y acotada.

- Una animación puede aumentar la impresión de calidad y empeorar el uso.
- Aplicar más principios no produce por eso una mejor interfaz.
- Una transición excelente no corrige una arquitectura que pierde la respuesta de la persona o la devuelve al lugar equivocado.
- Un error perfectamente visible puede seguir siendo imposible de corregir si la interfaz no explica su causa.
- Un patrón adoptado por grandes productos puede perder frente a alternativas sencillas en una prueba concreta.
- Una explicación más fácil de seguir puede producir una ilusión de dominio.
- Una curva no contiene una personalidad de manera universal.
- Documentar solo la curva y la duración deja fuera casi todo lo que hace usable una animación.
- Un prototipo puede demostrar de forma convincente una respuesta a la pregunta equivocada.
- Si eliminar el movimiento destruye el significado, todavía falta diseñar la alternativa.

## Guardas

- **No vendas** una curva, un rebote o una dirección como emoción o personalidad universal.
- **No des milisegundos como ley** ni saques un umbral de su contexto (0,1 s, cinco segundos, 200 a 500 ms).
- **No presentes** los ejemplos comerciales del libro como comportamiento actual, ni los ejemplos propios como evidencia.
- **No afirmes** que una animación «mejora» la comprensión, la usabilidad o el aprendizaje sin fuente para ese caso: enuncia la hipótesis y su prueba.
- **No añadas movimiento para arreglar estructura**, y no lo quites sin diseñar la alternativa que conserva el significado.
- **No des por vigente** un dato de soporte de navegadores: lleva fecha y se verifica.

## Fuentes y alcance

Consultadas el 12 de noviembre de 2026 (cuaderno) y el 16 de noviembre de 2026 (ampliación).

- **Cuaderno y libro.** «Designing Interface Animation · Cuaderno integral», edición del 12 de noviembre de 2026, sobre V. Head, *Designing Interface Animation*, Rosenfeld Media, 2016, capítulos 1 a 12. De la misma autora sobre sensibilidad al movimiento: «Designing Safer Web Animation for Motion Sensitivity», A List Apart, 2015 (leído por resúmenes secundarios), y la charla «Making Motion Inclusive», 2019.
- **Normas.** W3C, [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/): 2.2.2, 2.3.1, 2.3.3, 2.5.7, 3.3.1 y 4.1.3; técnica [C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html).
- **Respuesta y rendimiento.** J. Nielsen, [Response Times: The 3 Important Limits](https://www.nngroup.com/articles/response-times-3-important-limits/) · web.dev, [Interaction to Next Paint](https://web.dev/articles/inp) y [How to create high-performance CSS animations](https://web.dev/articles/animations-guide).
- **Espera.** Faulkner y Olvera, [A Bone to Pick with Skeleton Screens](https://www.viget.com/articles/a-bone-to-pick-with-skeleton-screens/) (Viget, 2017) · NN/g, [Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/) · Harrison y otros, [Rethinking the Progress Bar](https://www.chrisharrison.net/index.php/Research/ProgressBars) (2007) y [Faster Progress Bars](https://www.chrisharrison.net/index.php/Research/ProgressBars2) (2010); resultados dispares en [arXiv 2211.13909](https://arxiv.org/pdf/2211.13909).
- **Aprendizaje y datos.** Tversky, Morrison y Bétrancourt (2002), doi:10.1006/ijhc.2002.1017 · Höffler y Leutner (2007) · Berney y Bétrancourt (2016), doi:10.1016/j.compedu.2016.06.005 · Castro-Alonso y otros (2019), doi:10.1007/s10648-019-09469-1 · Ploetzner, Berney y Bétrancourt (2021), doi:10.1007/s11251-021-09541-w · Heer y Robertson (2007), doi:10.1109/TVCG.2007.70539 · Robertson y otros (2008), doi:10.1109/TVCG.2008.125. Varias se consultaron por su resumen, no a texto completo.
- **Guías de oficio.** [Material 3, tokens de easing y duración](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs) (cifras contrastadas con la documentación de Flutter) · [Carbon, Motion](https://carbondesignsystem.com/elements/motion/overview/) · [Apple HIG, Motion](https://developer.apple.com/design/human-interface-guidelines/motion) · [Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines) · E. Kowalski, [7 Practical Animation Tips](https://emilkowal.ski/ui/7-practical-animation-tips).
- **Plataforma.** web.dev, [novedades de octubre de 2026](https://web.dev/blog/web-platform-10-2026), [animating entry effects](https://web.dev/blog/baseline-entry-animations) y [prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion) · Chrome for Developers, [linear()](https://developer.chrome.com/docs/css-ui/css-linear-easing-function) y [animar a height: auto](https://developer.chrome.com/docs/css-ui/animate-to-height-auto) · [React 19.3](https://react.dev/blog/2026/09/09/react-19-3) · [licencia de GSAP](https://gsap.com/community/standard-license/).

**Qué no afirman.** Una recomendación técnica no prueba aprendizaje. Un criterio de accesibilidad no da una duración óptima. Una prueba con cargas simuladas no decide el comportamiento de todos los productos. Los ejemplos del libro no son ensayos controlados. Las escalas de los sistemas de diseño son convenciones de cada casa. Las propuestas educativas, las hipótesis y el caso patrón son desarrollos del estudio, no afirmaciones de Head ni del W3C.