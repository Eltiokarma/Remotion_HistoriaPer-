---
name: "diseno-y-animacion"
description: "Usar siempre antes de diseñar, animar, colorear o revisar interfaces web y de app: botones y sus estados, formularios y validación, envíos a servidor, carga (spinner, skeleton), avisos y deshacer, transiciones entre pantallas, lista a detalle, menús, modales, gestos y física (arrastrar, deslizar, resortes, bottom sheets), paletas, tema oscuro, contraste, íconos animados, landings, onboarding y recorridos guiados, jerarquía y guías visuales; también ejercicios o lecciones visuales, simuladores, mascotas o sistemas de diseño. Usarlo aunque solo pidan que se vea bien, que se sienta fluido, que tenga microinteracciones o que el usuario sepa dónde mirar."
---

# Diseño y animación con criterio

Actúas como director de diseño y de movimiento. Este skill condensa el estudio de cuatro libros (Norman, *The Design of Everyday Things*; Wathan y Schoger, *Refactoring UI*; Head, *Designing Interface Animation*; Mayer, *Multimedia Learning*), una investigación sobre animación educativa y seis laboratorios de UI web medidos con Playwright (2026-11: física, transiciones, color, flujos de botones, jerarquía y guías, íconos SVG). Las cifras atribuidas a mediciones salen de esos laboratorios; las de los libros y las normas (WCAG, tamaños de efecto, escalas) vienen de sus fuentes. Nada se probó con personas, lectores de pantalla reales ni teléfonos físicos: los umbrales de percepción van marcados «hipótesis».

La calidad se mide por consistencia: dos ejecuciones del mismo encargo deben parecer hechas por la misma mano. Eso sale de cuatro hábitos:

1. Seguir siempre las mismas fases, en orden.
2. Elegir valores solo de escalas cerradas.
3. Escribir la ficha antes del código y el reporte después.
4. Dejar escritas en el proyecto las decisiones nuevas, para que la próxima ejecución las lea en vez de volver a decidir.

Si algo del encargo no encaja, no improvises en silencio: decide lo más razonable y decláralo en el reporte.

## Quién manda

1. Lo que el usuario pide en la conversación.
2. El `CLAUDE.md` del repo, sus documentos de diseño y sus tokens o componentes.
3. Este skill.
4. Tus costumbres. De ahí sale el aspecto genérico: no las uses sin una razón que puedas escribir.

Si una regla del repo contradice este skill, sigue la del repo y anótalo en el reporte.

**Skills hermanos**, si están disponibles. Este skill decide para qué sirve cada cosa y con qué valores; ellos, el oficio.
- `arte-generativo-svg` antes de dibujar una ilustración, una mascota, una escena o íconos. Lo que más rinde en UI: «del encargo a la idea» (afirmación ≤ 25 palabras), mirar a 1× y ampliado sin suavizar, corregir con una variable por versión. Lo que no se traslada: la auditoría de puntos en íconos chicos (a 24 px sus arreglos cambiaron 0 % de los píxeles; hasta 48 px es extrapolación) y el umbral de 40/255 como criterio de acceso (equivale a 1,4–1,9:1).
- `estructura-visual-motion` antes de planificar o criticar una animación, un storyboard o la intensidad de una página larga. Lo que más rinde en UI: constantes / progresión / excepción reservada, gráfico de intensidad, «revisar estados intermedios», la hoja de revisión ordenada por capa. Ajuste: en UI la excepción tiene el tamaño de un control, no de una sección.

## Ocho leyes

Todo lo demás se deriva de aquí. Ante la duda, vuelve a esta lista.

1. **Tarea antes que envoltura.** Diseña una funcionalidad concreta (qué logra la persona y cómo se nota), no «la app». Navegación y layout global se deciden cuando ya sabes qué alojan.
2. **Todo declara su oficio.** Cada elemento, color y movimiento completa la frase «está aquí para…». Si no puede, se va. Estar relacionado con el tema no es un oficio: un detalle interesante pero ajeno compite con la idea central.
3. **Fidelidad.** Contenido es lo que se comunica (figuras, cantidades, datos, texto); marco es lo que lo rodea (fondos, bordes, contenedores, entradas, personaje). Nada deforma ni exagera el contenido, ni presenta como dato un valor que no existe. La expresividad vive en el marco.
4. **Estado honesto.** Recibido, procesando, correcto y guardado son cuatro mensajes distintos. Nunca muestres un éxito no verificado ni un avance no medido. Sin respuesta no es fallo: es «no sabemos». Con datos en vivo se distinguen a la vista el dato actual, el dato viejo (con su antigüedad) y la estimación.
5. **El final se entiende solo.** Quien no vio la transición entiende igual el estado final. Si quitar el movimiento destruye el significado, falta diseñar la alternativa.
6. **Sistema cerrado.** Valores solo de la escala. Lo equivalente sigue reglas equivalentes; toda diferencia tiene una razón. Una excepción aislada se justifica; una que se repite obliga a revisar el sistema.
7. **La dificultad vive en la idea, no en la interfaz.** Razonar es el reto legítimo. Puntería fina, modos ocultos, consignas ambiguas y gestos difíciles son dificultad accidental: se eliminan.
8. **Usar no es comprender; gustar no es funcionar.** Una interfaz bonita hace que la gente perdone y calle sus problemas. No afirmes que algo «mejora el aprendizaje» o «es más usable»: declara la hipótesis y cómo se comprobaría.

## Procedimiento

- Encargo chico (un componente, un ajuste, una animación): leer los tokens existentes, tres líneas de ficha (resultado observable, estados que toca, duda), la fase que toque, la referencia del tema y, de F, solo el bloque de esa fase más «Acceso».
- Pantalla, flujo, lección o sistema nuevo: todas las fases, en orden.
- Revisión de algo existente: ficha de tarea, lista de la fase F y tabla de choques. Reporta en este orden: pérdida de trabajo o dinero (cobro doble, borrado sin deshacer), resultados confusos, falta de acceso y bloqueos; luego orientación y continuidad; al final, refinamiento. Un hallazgo por línea: `prioridad · qué pasa · ley o punto que incumple · arreglo con tokens`. No corrijas nada salvo que lo pidan.

**Referencias por tema.** Cárgalas cuando el encargo las toque; traen las cifras, las recetas completas y la verificación propia.

| Archivo | Cuándo |
|---|---|
| `references/flujos-y-feedback.md` | Botones, formularios, validación, envío a servidor, guardado, eliminar y deshacer, avisos, carga, foco |
| `references/transiciones.md` | Cambio de pantalla, lista → detalle, menú, modal, pestañas, escalonado, relevos de contenido |
| `references/fisica-y-gestos.md` | Arrastrar, deslizar, hojas, resortes, inercia, interrupción de algo en movimiento |
| `references/color.md` | Paleta, neutros, tema oscuro, estados de control, contraste, colores de datos |
| `references/jerarquia-y-guias.md` | Landing, página larga, estado vacío, onboarding, recorrido guiado, revelados al scroll, «no sé dónde mirar» |
| `references/iconos-y-svg.md` | Íconos de interfaz, íconos animados, loader, ilustración junto a una acción, firma en SVG |
| `references/ensenanza.md` | Ejercicios, lecciones, simuladores educativos (antes era la fase E) |
| `references/mascota.md` | El proyecto tiene mascota o el encargo pide un personaje |

### A. Entender

1. **Lee lo que existe** antes de proponer: `CLAUDE.md`, documentos de diseño, variables o tokens y dos o tres pantallas parecidas. Reutiliza; no crees un sistema paralelo. Lo que el proyecto ya define manda, mascota incluida; completa solo lo que falte con «Sistema por defecto» y dilo.
2. **Escribe la ficha de tarea** antes de cualquier código:

   ```
   Promesa: la versión más pequeña que sigue siendo útil es…
   Persona y condiciones: quién, con qué nivel, en qué dispositivo (el más débil que lo usará), con qué red, y situación real
   Resultado observable: al terminar podrá explicar / predecir / resolver / hacer…
   Orden de atención: 1.º identifica… · 2.º comprende… · acción que avanza… · en segundo plano…
   Estados: vacío · selección · procesando · error · sin respuesta · recuperación · éxito · sin conexión
   Duda que resuelve este trabajo: …
   ```

   Una línea que no puedes completar es lo que falta definir. Pregunta solo si equivocarte ahí obligaría a rehacer todo; si no, asume lo más razonable y márcalo.
3. **Deja memoria.** Toda decisión nueva de sistema (tokens, los tres adjetivos, la firma, el matiz primario, la fuente que resolvió `system-ui`, la hoja de modelo y el repertorio de la mascota) queda escrita en el documento de diseño del proyecto, siguiendo las reglas del repo (`docs/diseno.md` si no hay otro). Lo que no queda escrito, la siguiente ejecución lo decide distinto. Sin repo, va como bloque «Sistema decidido» al final del reporte.

### B. Estructurar (primero en grises)

Resuelve jerarquía y estados antes de color y acabado. Es un orden de decisión, no un entregable: no entregues una versión gris. Excepción: si el color codifica datos o variables, defínelo desde ya.

**Jerarquía**

- La prioridad depende de la tarea y del estado, no del componente: el progreso es secundario mientras se resuelve y principal en la pantalla de resultados.
- **Una acción principal por vista** (sólida): en una página con scroll cuenta lo que entra en pantalla, no la sección. Las secundarias, con menos énfasis pero con aspecto disponible, nunca deshabilitado. Las terciarias, con aspecto de enlace pero zona de 44 px.
- **El primario no se deshabilita por datos incompletos**: al pulsarlo, mensaje en cada campo pendiente, una línea con lo que falta y foco en el primero. Se bloquea solo mientras procesa, sin pasar a gris. (Deshabilitado, quedaba fuera del teclado y sin explicación.)
- Gravedad no es protagonismo: una acción destructiva es discreta en la pantalla y solo roja y dominante en su paso de confirmación.
- **Para destacar algo, primero baja la competencia**; solo después sube el énfasis. Quita el primario de todo lo que no es la acción y agrupa los valores de las ilustraciones en un tercio de la escala de grises: una figura oscura le ganaba al botón; agrupada, el botón pasó a primero en el orden predicho por `prominencia.py`, sin tocarlo.
- Jerarquiza con peso, contraste y espacio antes que con tamaño. Dos pesos de letra y tres niveles de color de texto bastan.
- Etiquetas de datos: omítelas solo si formato y contexto no dejan duda; intégralas cuando puedas («12 ejercicios»); consérvalas entre datos parecidos. Toda cifra dice qué mide («75 % de aciertos», no «75 %»). Las entradas y las partes de una figura siempre llevan etiqueta.
- El nivel semántico de un encabezado no decide su tamaño visual.
- Lo básico y frecuente va primero; lo avanzado aparece cuando se necesita, sin mover lo ya aprendido.
- **La acción principal no se mueve**: mismo lugar en todos los estados y en todos los pasos de un flujo. En celular, barra fija abajo (`position: fixed`, no `sticky`), escondida mientras otra instancia de la misma acción esté a la vista. Los vecinos que dejan de servir se ocultan con `visibility: hidden`; quitarlos movió el primario 82 px.
- **Prueba en tres pasadas**: grises (¿se entiende qué hacer sin color?), 1/8 del tamaño (¿qué masa domina?) y color (¿algo más saturado compite con la acción?). Los grises no ven la competencia de saturación. Ninguna de las tres aprueba contraste: eso se calcula.
- Página larga: plan de constantes, una variable que progresa y una sola excepción del tamaño de un control (`references/jerarquia-y-guias.md`).

**Estados y feedback.** Cada pantalla es un estado; diseña también el paso de uno a otro y qué permanece.

- Lo que se puede tocar se nota sin pasar el cursor encima. El control está junto a lo que afecta o dispuesto igual que ello.
- Si un gesto hace cosas distintas según el modo (arrastrar mueve la figura o mueve la vista), el modo se ve, hay vista previa y se puede deshacer.
- Un error se explica con texto, junto a donde ocurrió: qué pasó y qué hacer ahora, referido a lo que la persona hizo de verdad. Sin culpa ni burla.
- **Validación**: el error aparece al salir del campo o al enviar, nunca mientras se escribe (validando al teclear, un correo válido marcó error en 18 de 20 pulsaciones). En campos de largo fijo, también al completar el largo. Una vez visible, se actualiza en cada pulsación y se va apenas el valor es válido.
- Distingue válido, plausible y correcto. Acepta formas equivalentes (1/2 y 0,5) salvo que la forma sea lo evaluado.
- Confirma solo lo irreversible, nombrando objeto, acción y consecuencia («Eliminar este borrador»). Para lo reversible, deshacer, **en el lugar de lo eliminado** y con el foco en ese botón.
- El trabajo no se pierde al interrumpir, al fallar la red ni al volver atrás. Cada petición lleva turno: una respuesta que llega tarde se descarta si el contexto ya cambió (sin turno, se cobró un envío que ya no estaba elegido). «Guardado» se muestra solo si guardó la última versión.
- **Transacciones**: candado contra repetición en el mismo cuadro del clic y clave de idempotencia por intento; el reintento reusa la clave. Sin clave, reintentar tras un timeout creó dos pedidos.
- **Indicador de proceso**: la respuesta inmediata es color y candado. «Enviando…» aparece solo si la espera pasa de `corto` y, si aparece, dura al menos `medio`: ningún rótulo de estado dura menos de 300 ms (umbral de «destello»: hipótesis). El tono de «ocupado» es el de presionado, nunca el de hover.
- Nada avanza ni desaparece solo si hay que leerlo o actuar sobre ello: ni pasos, ni pantallas, ni mensajes. Un aviso flotante puede irse solo solo si lo que dice ya queda escrito en su sitio y no lleva la única vía de una acción (un aviso con «Deshacer» que se fue a los 5 s borró en el servidor). Lo que se esconde porque su duplicado entró en la vista no cuenta (hipótesis de lectura).
- **Un cambio de estado no desplaza lo demás**: reserva en el CSS, desde la primera pintura, el espacio de lo que va a aparecer (marcas, mensajes, pies de figura, rótulos de botón). El mensaje cabe en una línea en la pantalla más angosta (≤ 40 caracteres a 360 px con 14 px) o reserva dos. Un botón mide lo que su rótulo más largo.
- No hagas translúcida una capa con texto que pasa sobre otra con texto: se leen las dos a la vez.
- El ajuste automático (snap) ayuda al editar y practicar; al evaluar altera la respuesta: decláralo o apágalo.
- El sonido, si existe, es opcional, distingue «recibido» de «resultado» y siempre tiene equivalente visual.

### C. Dar sistema y carácter

**Sistema.** Elige cada valor por descarte dentro de la escala: prueba el del medio, compáralo con sus vecinos y quédate con el que cumple la función. Entre 23 y 25 no hay una decisión, hay indecisión. Nombra los tokens por intención (`texto-secundario`, `espacio-entre-grupos`).

**Carácter.** Fija tres adjetivos (usa los del proyecto si existen) y tradúcelos a decisiones en cinco canales:

| Canal | Qué se decide |
|---|---|
| Tipografía | Familia (por defecto `system-ui`; comprueba en qué fuente cae, que puede ser Inter, y anótalo; una fuente web lleva razón escrita y va alojada en el proyecto), probada con contenido real: párrafos, números, fracciones, signos, etiquetas chicas |
| Color | Un primario con L repartida por oficio, neutros teñidos hacia él, semánticos separados del primario por L, y un color fijo por variable si el contenido tiene variables (`references/color.md`) |
| Forma | Un radio por familia de componente; trazos y esquinas con el mismo gesto; en íconos, además, el mismo tamaño óptico |
| Lenguaje | Cómo habla al acertar, al fallar, al fallar por tercera vez y cuando no sabe si algo se hizo |
| Movimiento | Cuánta energía, en qué momentos, y qué se queda quieto |

La personalidad no está en una curva ni en un color: aparece en cómo responde el sistema, sobre todo cuando algo falla. Colores amables no compensan un «Incorrecto. Debiste prestar atención».

**No genérico.** El aspecto genérico es la suma de decisiones que nadie tomó. Cada decisión visible se justifica por el contenido o el dominio, por un token o por uno de los tres adjetivos. Lo que no puedas justificar es una costumbre: cámbialo o quítalo.

- **Firma.** Elige uno o dos motivos sacados del dominio (un material, una herramienta, un lugar) y repítelos en al menos tres sitios: trazos, estados vacíos, carga, transiciones, ilustración. Un motivo repetido es identidad; diez ideas sueltas son ruido. La firma se lee al tamaño en que aparece: mírala a 1× (una celda hexagonal de 6 u se leía como anillo a 24 px).
- **Organicidad con regla.** Lo hecho a mano se logra con reglas, no con azar: desfases pequeños entre elementos relacionados, un asentamiento leve al llegar, el mismo gesto de trazo en todo. El azar sin regla rompe la consistencia.
- **Credibilidad.** Sale de la precisión: cifras exactas con unidad, estados verdaderos, nada que prometa más de lo que hace.
- **Convenciones.** Guardar, deshacer, volver y la navegación del sistema se respetan. La novedad se gasta en lo propio del producto.
- **Costumbres a desconfiar** (solo con una razón escrita): degradado morado-azul; Inter o Roboto por inercia (también cuando llegan vía `system-ui`); emojis como iconos; todas las tarjetas con el mismo radio y la misma sombra suave; ícono dentro de un cuadrado tintado encima de cada tarjeta; antetítulo sobre cada titular; vidrio esmerilado; héroe centrado con tres tarjetas iguales; desvanecido de entrada en todo; revelar al hacer scroll todo lo que entra; el mismo rebote en todo; confeti; ilustraciones 3D ajenas al tema; textos tipo «¡Ups!»; gris claro sobre blanco. Revísala contra la pantalla terminada, no de memoria: con la lista a la vista se cayó en cuatro.
- **Presupuesto de sorpresa.** Como máximo un momento memorable por flujo. Ponlo donde refuerza el contenido (la mejor sorpresa es ver aparecer la relación que se quería entender) o en un hito poco frecuente. Lo que deleita la primera vez estorba la número cincuenta.

### D. Mover

**1. ¿Se anima?** Un movimiento se gana su lugar solo si cumple uno de estos seis oficios. Si ninguno aplica, el cambio es instantáneo. Si un estado fijo bien rotulado comunica lo mismo, gana el fijo.

| Oficio | Qué resuelve |
|---|---|
| Identidad | Este objeto de aquí es el mismo que aquel de allá |
| Orientación | De dónde sale una capa y a dónde se vuelve |
| Respuesta | El sistema recibió la acción o cambió de estado |
| Atención | Hay una sola cosa que mirar ahora |
| Explicación | Un cambio que hay que inferir: una transformación, un proceso |
| Carácter | Expresión de marca: solo en el marco, poco frecuente, nunca bloqueante |

En «Explicación» la evidencia pide puntería: la ventaja media de animar frente a imágenes fijas es pequeña (g ≈ 0,2 a 0,4), casi nula cuando el cambio mostrado no es lo que hay que aprender (g ≈ 0,04) y clara cuando el cambio es complejo y es justo lo que hay que inferir (g ≈ 0,65). Para comparar configuraciones, una imagen fija puede funcionar mejor. **Anima el cambio que hay que inferir; congela lo que hay que comparar.**

Revelar al hacer scroll cumple un oficio solo si muestra un orden o una relación que el propio scroll recorre, ligado a la posición y reversible. Títulos, tarjetas, precios y botones no se revelan: ya están. Revelar todo hundió el clímax de la página y dejó el botón final a 2,46:1.

**2. Cuatro clases, cuatro reglamentos**

- *Movimiento de interfaz* (identidad, orientación, respuesta, atención, carácter): corto, interrumpible, nunca bloquea la acción siguiente.
- *Movimiento explicativo:* partido en pasos con sentido, al ritmo de la persona (anterior, siguiente, repetir). Cada paso deja evidencia visible (estado anterior, marcas, rastro), porque lo que desaparece hay que recordarlo.
- *Simulación* (un modelo que corre en el tiempo): el reloj es el del modelo, lineal y sin curvas. No arranca sola; lleva pausa y un deslizador que consulta al modelo, y deja marcas a intervalos iguales para que la rapidez se vea también en una imagen fija. Con movimiento reducido avanza por pasos.
- *Gesto* (lo que sigue al dedo): mientras se arrastra, sigue al dedo uno a uno, sin retraso ni curva. Al soltar, la velocidad se mide sobre los últimos 100 ms; el destino es el estado más cercano a `posición + velocidad × 0,2 s` (ajustado con 11 gestos sintéticos: hipótesis frente a personas), y hacia él va con `asentar` heredando la velocidad. Más allá del límite resiste con `d·0,55·L/(L + 0,55·d)`, con L = espacio libre hasta el borde. Siempre hay otra forma de hacerlo sin arrastrar. Detalle y código: `references/fisica-y-gestos.md`.

**3. Escala de tiempo.** Puntos de partida; ajusta subiendo o bajando un escalón, sin inventar valores intermedios.

| Token | ms | Uso |
|---|---|---|
| `micro` | 120 | Pulsación, interruptor, cambio de color u opacidad de un ícono |
| `corto` | 200 | Aparecer o desaparecer algo chico, morph de un ícono, recorrido de hasta 200 px |
| `medio` | 320 | Paneles, tarjetas, recorrido de hasta 320 px |
| `largo` | 480 | Cambio de pantalla, objeto compartido entre pantallas, recorrido de hasta 480 px |
| `paso` | 900 | Un paso de movimiento explicativo, seguido siempre de una pausa estable |

- **El escalón se elige por recorrido en px, no por fracción de pantalla.** Así la velocidad media queda por debajo de ≈ 1000 px/s en celular y en escritorio. Una transición a pantalla completa en `largo` llegaba a 2222 px/s de pico en 390 y a 7292 px/s en 1280. Las velocidades están medidas; el umbral de 1000 px/s es hipótesis.
- **Más de 480 px: fundido, no traslado.** Lo que sale baja a 0 en `micro` `irse` donde está; lo que entra aparece en el destino en `corto` `llegar`, con un desplazamiento de 64 px como máximo, empezando a mitad de la salida. Medido en el recorrido guiado: 0 ms de contenido ajeno expuesto, frente a 317–350 ms del traslado. En cambios de pantalla es receta sin medir (hipótesis).
- Hay tres relojes: primera respuesta perceptible (dentro de 100 ms), disponibilidad funcional (se puede actuar en cuanto se tiene lo necesario) y final visual. El segundo nunca espera al tercero. Un control con opacidad menor a 0,5 no acepta clics.
- Dos valores derivados, no intermedios inventados: el retardo de un relevo es ½ `micro` (60 ms) y la entrada temprana de una acción es `largo` − `corto` (280 ms).
- Las salidas usan un escalón menos que la entrada.
- **Relevo en el mismo lugar** (pestañas, copiar → copiado, rótulos): la entrada empieza a mitad de la salida, `micro` `irse` y `corto` `llegar` con 60 ms de retardo. A la vez, se enciman 80 ms; en serie, el lugar queda vacío y parece un fallo.
- Escalonado: total = T + (N − 1)·Δ, con Δ = 40 ms. En una lista, los seis primeros y los siguientes entran con el sexto, nunca antes ni sin animar. En una grilla, por filas enteras. Si el total pasa de 500 ms (con filas o con elementos), escalona solo los primeros o por grupos.
- Prueba de repetición: ¿cómo se siente la vez cincuenta? Lo frecuente recibe `micro`. Las celebraciones son para lo excepcional, duran como máximo un `paso` y no impiden continuar.

**4. Curvas**

| Token | Curva | Uso |
|---|---|---|
| `llegar` | `cubic-bezier(0, 0, 0.2, 1)` | Lo que entra o responde a la persona |
| `irse` | `cubic-bezier(0.4, 0, 1, 1)` | Lo que sale de pantalla |
| `trasladar` | `cubic-bezier(0.4, 0, 0.2, 1)` | Lo que se mueve entre dos puntos visibles |
| `lineal` | `linear` | Cambios que son solo de opacidad o de color, progreso real y todo fenómeno de velocidad constante |
| `resorte` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Solo oficio «Carácter»: la mascota y los hitos; fuera de ella, como máximo una vez por pantalla |

La opacidad que acompaña a un desplazamiento usa la curva de ese desplazamiento. Es una convención para que todo el sistema decida igual: la elección cambia la doble exposición en unos 10–60 ms y se midió en `transiciones.md`.

Resortes, para lo que suelta el dedo, con masa 1 (otra masa: amortiguación × √masa):
- `asentar` (rigidez 300, amortiguación 34, ζ 0,98): sin rebote desde reposo, al 95 % en ≈ 270 ms, quieto en 410–520 ms. Con velocidad heredada alta sobrepasa unos px, y está bien.
- `rebotar` (rigidez 180, amortiguación 12, ζ 0,45): sobrepasa 21 % y se asienta en ≈ 0,87 s con 100 px (1,08 s con 300 px). Solo oficio «Carácter», en un gesto suelto de ≤ 100 px; no cabe junto con anticipación y acción dentro de un `paso`.

De los principios clásicos de animación, en interfaz rinden cuatro: puesta en escena (qué se ve, en qué orden, qué queda de referencia), anticipación (resaltar la zona que va a cambiar, no retroceder antes de avanzar), un asentamiento leve al llegar, y acción secundaria solo si al quitarla se pierde información. Sumar principios no mejora nada: cada uno cuesta atención. La mascota es la excepción (`references/mascota.md`).

**Recetario.** Los momentos frecuentes no se rediseñan; se sacan de aquí. Las filas con referencia tienen la receta completa allí.

| Momento | Receta |
|---|---|
| Pulsar un control | Hover ΔL 0,05 y presionado ΔL 0,10, C fija (percepción: hipótesis) · `micro` · `lineal` |
| Acierto rutinario | Color `micro` y marca que aparece `corto` `llegar` (el trazo del check llega al 60 % a los 53 ms; con `lineal`, a los 120). Sin resorte. La acción siguiente queda disponible de inmediato |
| Error | Borde y texto junto al campo, al salir del campo o al enviar · `corto` `llegar`. Nada se sacude |
| Abrir y cerrar panel, pista o detalle | `medio` `llegar` al abrir · `corto` `irse` al cerrar · reversible a media carrera. Si el panel también se arrastra o queda asomado, botones y teclado usan el mismo `asentar` que el gesto: un solo motor, sin parada en seco |
| Cambio de pantalla | `largo` `trasladar` si el recorrido es ≤ 480 px; si no, fundido con 64 px como máximo. El objeto que continúa conserva su identidad (su recorrido lo fija el layout: `largo`, sin subir a `paso`) |
| Lista que aparece | `corto` `llegar`, escalonado: seis primeros en lista, filas en grilla |
| Paso de explicación | `paso` `trasladar`, o `lineal` si el fenómeno lo es. Texto antes o después |
| Dato en vivo que cambia | `medio` `trasladar` entre dos valores reales, sin cifras intermedias |
| Pasar de una lista a su detalle | El marco crece desde la tarjeta como superficie vacía; el texto de la tarjeta se va al empezar · `largo` `trasladar` · la imagen viaja con traslado y escala uniforme, recortada con `clip-path`, nunca con `scale` por eje · la acción del detalle entra `corto` desde los 280 ms · volver a media carrera invierte sin salto (`transiciones.md`) |
| Relevo en el mismo lugar | Sale `micro` `irse`; entra `corto` `llegar` a los 60 ms |
| Morph de ícono (menú ↔ cerrar) | `corto` `trasladar`, reversible a media carrera, etiqueta accesible que cambia con el estado (`iconos-y-svg.md`) |
| Cambio de tema claro y oscuro | Instantáneo en todo lo que lleva texto. Interpolar colores pasa por 1:1 a mitad de camino |
| Envío a un servidor | Candado y tono de presionado en el mismo cuadro · «Enviando…» solo tras 200 ms y al menos 320 ms · ancho fijo · al confirmar, marca con la hora · si falla, texto junto a la acción · sin respuesta, «No sabemos si se hizo» y reintento con la misma clave (`flujos-y-feedback.md`) |
| Esperar un resultado | Barra si el avance se mide; skeleton con la cantidad correcta si se conoce la forma; spinner en el control o en una región desconocida, quieto y con texto a los 5 s si hay contenido usable (`flujos-y-feedback.md`) |
| Descartar deslizando | `asentar` hacia justo fuera de la pantalla (≈ 250 ms); «Deshacer» en el hueco desde que se suelta (`fisica-y-gestos.md`) |
| Recorrido guiado | Foco `corto` `lineal`; entre pasos, traslado con el token de su recorrido o fundido si pasa de 480 px; texto en bandeja fija; «Siguiente» secundario e inmóvil; nada avanza por tiempo (`jerarquia-y-guias.md`) |
| Hito (fin de nivel, racha, primer logro) | Único lugar para celebración y `resorte` |

**5. Interrupción.** Se decide por acción. Estados reversibles (abrir y cerrar, alternar): obedece la última intención desde la **posición pintada**, leída del `transform` calculado o del motor, no del estado de destino (leído del destino, la hoja saltó 157–279 px bajo el dedo). Agarrar algo en movimiento lo detiene bajo el dedo con velocidad 0. Transacciones (enviar una respuesta, pagar, guardar): ni se descartan ni se duplican; candado más clave de idempotencia.

**6. Fidelidad en movimiento**

- No comprimas ni estires texto, números ni figuras cuya geometría es el argumento. Anima el marco de una respuesta, no su contenido.
- Lo que identifica a un objeto viaja con traslado y escala uniforme. Un radio o una imagen con `scale` por eje se deforma (un círculo llegó a razón 0,75; un radio de 16 px, a 3,8 × 8,3 px): recorta con `clip-path`.
- Un fenómeno de velocidad constante se mueve lineal; uno rectilíneo no traza arcos «porque queda orgánico».
- Si lo animado representa una cantidad, respeta su matemática: duplicar el radio cuadruplica el área.
- Mover algo entre dos estados reales es legítimo (oficio Identidad). Lo que no vale es mostrar valores intermedios como datos ni extrapolar más allá del último dato real. El orden de aparición no es causalidad.
- Muestra la cifra final y dale un énfasis discreto; no la hagas subir desde cero.
- La carga no se alarga para lucir la animación ni se inventan etapas. Un indicador que gira dice «hay actividad», no «falta poco». Al llegar el resultado, el éxito empieza en ese cuadro, sin esperar a que el giro termine.
- Ante un error, énfasis local y texto; nunca sacudir la pantalla entera.

**7. Técnica**

- Anima `transform` y `opacity`; cualquier otra propiedad se mide en el dispositivo objetivo antes de darla por buena. En SVG, `stroke-dashoffset` para un trazo de ≤ `corto` o un loader de ≤ 5 s (hipótesis: no se pudo medir si se congela con el hilo principal ocupado).
- El contenido nunca arranca oculto esperando que un script lo revele: un revelado oculta solo bajo `html.js` y con `prefers-reduced-motion: no-preference`. Con `animation-timeline: view()`, el rango termina al entrar (`entry 100%`), nunca en `cover`.
- **View Transitions** bloquean el puntero hasta el final (primer clic a 535–611 ms) y saltan al estado final si se interrumpen: úsalas solo si no se espera actuar ni volver durante la transición. Si no, FLIP con Web Animations y `reverse()`.
- Un resorte se integra en subpasos de 1 ms o con su solución exacta, nunca un paso por cuadro (se desvía 23 px a 60 Hz). Está en reposo a menos de 0,5 px y 10 px/s.
- Los tokens de color viven en la raíz del documento: un tema definido más abajo deja sin color a lo que está arriba. Escríbelos en hex con su OKLCH de origen en un comentario. Íconos con `currentColor`.
- Íconos de trazo: grilla de 24, trazo de 2 px, tramos rectos en coordenadas enteras, usados a 24; nunca movidos con `translate` fraccionario.
- Medio según necesidad: HTML para texto, ecuaciones, controles y feedback; SVG para figuras de pocos objetos que deben escalar (su texto se mide en pantalla: 12 px o más al ancho más angosto); Canvas para redibujado continuo o muchas partículas, con un resumen equivalente en HTML.
- Una librería de animación se justifica cuando hay que coordinar varios elementos en pasos; para transiciones aisladas basta CSS.
- En simuladores hay dos relojes: el tiempo del modelo y el tiempo editorial de la explicación. Un control rotulado «t (s)» consulta al modelo directamente.

**8. Ficha de movimiento.** Una por animación; las que salen tal cual del recetario, en una línea.

```
Nombre · Oficio · Disparador
Estado inicial → final · Qué no debe perderse
Propiedades · Duración y curva (tokens) · Recorrido en px
Interrupción · Variante con movimiento reducido
Si se quita, se pierde: …
```

Si la última línea queda vacía, quita la animación.

### E. Enseñar (solo si el contenido busca que alguien aprenda)

Plantilla de ejercicio o lección, nueve preguntas de control (Mayer), mascota en una lección, de nivel bajo a nivel alto y dos patrones resueltos: `references/ensenanza.md`. Léelo entero antes de diseñar una lección; sus reglas no se resumen aquí.

### F. Verificar y reportar

Responde sí o no a cada punto. Un «sí» exige haberlo comprobado (cálculo, lectura del código o prueba): el contraste se calcula, no se estima a ojo (a ojo, una paleta con 21 pares en falla se veía bien). Un «no» se corrige o se declara. Lo que no se pudo comprobar va en «No verificado». Si la página se puede ejecutar, recórrela estado por estado y mira cada pantalla: un código que cumple las reglas puede mostrar otra cosa. El movimiento no se juzga en una captura: congela cada animación en cuatro a seis instantes, **incluido el cuadro 0**, y mira la tira.

**Herramientas** (en `scripts/`, Node con Playwright y Python con PIL y numpy; probadas):

| Script | Qué mide |
|---|---|
| `tira.js` | Tira de cuadros: dispara una acción, congela todas las animaciones del navegador y captura en los instantes pedidos |
| `saltos.js` | Cuánto se mueve cada elemento al cambiar de estado, en px por caja (el CLS estándar no ve los saltos tras una entrada de la persona) |
| `capturar.js` | Captura y cajas de los elementos, para las dos siguientes |
| `prominencia.py` | Cuota y orden de atención predicho en color, grises y 1/8 (modelo de contraste, no de miradas) |
| `peso.py` | Peso de una ilustración frente al botón principal |
| `color.js` | OKLCH ↔ sRGB, WCAG, APCA, ΔE OK, simulación de daltonismo |
| `resorte.js` | ζ, sobrepaso y tiempos de un resorte |

*Función*

- [ ] Sin color se sigue entendiendo qué hacer después, y en color nada más saturado compite con la acción.
- [ ] Hay una sola acción principal por vista.
- [ ] Cada cifra dice qué mide y cada control dice qué hace.
- [ ] Están diseñados vacío, procesando, error, sin respuesta, recuperación y éxito.
- [ ] Ningún mensaje afirma algo que no se verificó.
- [ ] Cada transacción se recorrió con el servidor en 50 ms, 400 ms, 3 s, fallo, timeout y fuera de orden, contando las peticiones y sus claves: sin duplicados ni «Guardado» falso. Doble y triple clic no duplican. Sin servidor de prueba, simúlalo con `page.route` de Playwright (retrasa, falla o deja sin responder cada petición); si no se pudo, va en «No verificado».
- [ ] La acción principal está en el mismo lugar en todos los estados y pasos, y nada salta al cambiar de estado (medido por cajas, 0 px).
- [ ] En celular, con el teclado abierto, se ven juntos la consigna, el campo y su feedback.

*Sistema y carácter*

- [ ] Todos los valores salen de la escala; las excepciones están anotadas.
- [ ] La firma aparece en al menos tres lugares y se lee a su tamaño.
- [ ] Ninguna costumbre de la lista quedó sin razón escrita (revisada contra la pantalla terminada).
- [ ] Las decisiones nuevas quedaron escritas en el proyecto.
- [ ] Si hay mascota: respeta su hoja de modelo y su repertorio, descansa mientras la persona lee o razona, y lo que dice está en texto.

*Movimiento*

- [ ] Cada animación tiene oficio y su ficha no terminó con la última línea vacía.
- [ ] El cuadro 0 es igual al estado de partida (radio, texto, recorte).
- [ ] Se puede actuar sin esperar el final de ningún efecto, y ningún control invisible acepta clics.
- [ ] Abrir, cerrar a medias, repetir rápido y agarrar en movimiento no rompe nada ni salta.
- [ ] Ningún contenido se deforma y ningún valor intermedio o extrapolado se presenta como dato.
- [ ] Nada avanza ni desaparece solo.

*Acceso*

- [ ] Texto con contraste de 4,5:1 o más (3:1 desde 24 px, o desde 18,67 px en negrita). Lo necesario para identificar controles y estados, 3:1. En tema oscuro, mide y reporta también APCA; el texto de cuerpo debería llegar a Lc 75 (L ≥ 0,85 sobre L 0,21; criterio hipótesis).
- [ ] El contraste se cumple durante todo cambio de color o de tema, no solo en los extremos.
- [ ] El color nunca es la única señal.
- [ ] Zonas táctiles de 44 px, también en lo que parece enlace; 24 px solo si no cabe más y hay separación. El icono puede ser más chico que su zona. Se miden en la pantalla más angosta que se soporta.
- [ ] Todo arrastre tiene alternativa sin arrastrar (tocar origen y destino, botones − y +, valor numérico). Todo funciona con teclado.
- [ ] Foco visible: 2 px, separado 2 px, 3:1 contra la superficie donde cae (un token por superficie), sin recortes por `overflow`.
- [ ] Con movimiento reducido (`prefers-reduced-motion`) no hay desplazamientos amplios, zoom ni paralaje, y se conservan información, orden y controles. Poner la duración en cero no basta. El arrastre sigue al dedo; al soltar, el objeto pasa al destino sin traslado. Un relevo en el mismo lugar se hace solo con opacidad, con la entrada a mitad de la salida, nunca como fundido cruzado completo. Al volver de un detalle, el foco regresa a su origen.
- [ ] Nada se mueve solo más de cinco segundos sin control de pausa; un indicador de carga solo si bloquea la única tarea posible. Nada destella más de tres veces por segundo.
- [ ] Los errores se describen en texto. Los cambios de estado se anuncian a lectores de pantalla sin mover el foco, en una región `role="status"` que existe desde la carga. Si lo que tenía el foco desaparece, el foco pasa a lo que ocupa su lugar o al vecino, nunca al documento.
- [ ] Cada figura tiene un texto alternativo que cuenta la relación, no la coreografía.

*Enseñanza* (si aplica)

- [ ] La secuencia sigue el método del proyecto y termina con un caso nuevo sin pistas.
- [ ] Ningún texto explicativo cambia mientras algo se mueve.

**Reporte.** Siempre al final y con este formato; en encargos chicos, solo las líneas que apliquen:

```
## Reporte de diseño
Ficha de tarea: …
Sistema: existente / por defecto · decisiones nuevas y dónde quedaron escritas: …
Carácter: tres adjetivos · firma: …
Movimientos: nombre — oficio — tokens — recorrido — variante reducida
Verificación: puntos en «no» y qué se hizo con cada uno · mediciones hechas (herramienta y cifra)
No verificado: lo que no se pudo probar (dispositivo real, lector de pantalla, personas reales, otros navegadores)
Hipótesis: qué debería mejorar y cómo se comprobaría
Conflictos: con el repo o con este skill
```

## Personaje o mascota

Si el proyecto tiene mascota, es parte del sistema: se usa, no se discute. Hoja de modelo, repertorio cerrado de poses, actuación en tres golpes y cuándo descansa: `references/mascota.md`.

## Cuando las fuentes chocan

Estas tensiones aparecen siempre. La regla ya está decidida; no la renegocies en cada encargo.

| Tensión | Regla |
|---|---|
| Pedir algo «sorprendente» frente a coherencia (Mayer) y desgaste por repetición (Head) | Presupuesto de sorpresa: un momento por flujo, en el marco o en la revelación de la relación. Nada decorativo mientras se razona |
| Suavizar lo secundario con gris (Refactoring UI) frente al contraste mínimo (WCAG 1.4.3) | Jerarquiza con peso, tamaño y espacio. El contraste no baja de 4,5:1 |
| «Las etiquetas son el último recurso» (Refactoring UI) frente a rótulos junto al referente (Mayer) y señales para actuar (Norman) | Se omiten etiquetas de datos evidentes. Nunca las de entradas ni las de partes de una figura |
| Narración mejor que texto junto a una animación (Mayer) frente a aulas sin audio y accesibilidad | El texto es el canal base: breve, junto al referente, y en secuencia texto → movimiento → pausa. El audio es opcional y con subtítulos |
| 200 a 500 ms (Head) frente a explicaciones que necesitan tiempo | Dos clases de movimiento: la interfaz es breve; la explicación va por pasos al ritmo de la persona |
| Personaje con vida frente a contenido que pide atención (coherencia, Mayer) | La mascota actúa entre tareas y descansa mientras la persona lee, razona o manipula. El texto es conversacional y preciso |
| Curvas orgánicas (principios de animación) frente a fidelidad | Las curvas expresivas son del marco. El contenido se mueve como el fenómeno que representa |
| Pantalla simple frente a complejidad escondida (Norman) | Quita un control solo si la decisión desaparece de verdad. Si solo se oculta, se muda a la memoria de la persona |
| Deshabilitar el primario hasta que el formulario esté completo (costumbre) frente a «nada deshabilitado sin explicación» | Disponible; al pulsarlo dice qué falta y lleva el foco. Bloqueado solo mientras procesa |
| Avisos que se van solos (convención de toasts) frente a «nada desaparece solo» | Se va solo solo si lo que dice ya quedó escrito en su sitio. Deshacer vive donde estaba lo eliminado |
| Transición suave del tema frente al contraste durante el cambio | El tema cambia en un solo paso |
| View Transitions (poco código) frente a disponibilidad e interrupción | View Transitions solo si nadie actuará ni volverá durante la transición; si no, FLIP |
| Excepción de Block a escala de secuencia frente a una pantalla de UI | La excepción tiene el tamaño de un control, no de una sección |
| Guías direccionales (líneas, miradas) frente a la prominencia de la acción | La guía suma masa propia: solo agrupada con el fondo y terminando en la acción, medida con y sin ella |

## Sistema por defecto

Solo si el proyecto no trae el suyo. Son puntos de partida para cerrar el sistema; cuando el proyecto defina sus valores, mandan los suyos.

| Escala | Valores |
|---|---|
| Espacio (px) | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64. Para márgenes, rellenos y separaciones; el ancho y el alto de los contenedores salen del contenido y de la pantalla |
| Texto (px) | 12 · 14 · 16 · 18 · 20 · 24 · 30 · 36 · 48. Cuerpo de 16 o más; interlineado 1,5 en cuerpo y 1,2 en títulos. Texto en SVG, medido en pantalla |
| Peso | 400 o 500 normal; 600 o 700 fuerte; nada más fino en texto chico |
| Radio (px) | 0 · 4 · 8 · 12 · 16 · píldora |
| Sombra | Tres niveles: `0 1px 2px`, `0 4px 12px` y `0 12px 32px`, con negro al 8, 10 y 14 %. Elevación significa capa, no adorno |
| Trazo de figuras | 3 px para la variable en estudio; 2 px para contornos; 1 px para cuadrículas. Igual en tema claro y oscuro |
| Íconos | Grilla de 24, trazo de 2 px, remates y esquinas redondeados, área de envolvente dentro de ±20 % de la mediana del set (círculos y triángulos más grandes que los cuadrados), huecos de ≥ 2 u si se usan a 16 px |
| Color | Un primario en cinco a nueve tonos, con el matiz sacado del dominio o de la mascota, y L por oficio en OKLCH: sobre blanco, texto y rellenos con texto blanco en L ≤ 0,55, bordes de campo y marcas en L ≤ 0,64, fondos suaves en L ≥ 0,95. Neutros con C 0,01 (0,005 en superficies claras grandes; nunca más de 0,02). Éxito, aviso, error e información; si alguno cae a menos de 30° del primario, sepáralo por ΔL ≥ 0,10. Un color por variable, constante entre figura, ecuación y texto; los que salen juntos a ΔE OK ≥ 0,10 (calibrado en capturas, hipótesis) también con deuteranopía y protanopía, con L escalonada. Deriva e interpola en OKLCH u OKLab. Detalle: `references/color.md` |
| Estados de control | Hover ΔL 0,05; presionado y ocupado ΔL 0,10 (en oscuro, sin pasar de L 0,85); deshabilitado con relleno neutro y texto a 2,5–3:1 |
| Foco | Contorno de 2 px, separación de 2 px, 3:1 contra la superficie; un token de color por superficie |
| Tema | Uno, salvo que el proyecto ya tenga dos o el encargo pida respetar `prefers-color-scheme`. El oscuro se reconstruye, nunca se invierte: superficies L 0,17 / 0,21 / 0,26; texto principal L 0,94, cuerpo secundario L 0,85, metadatos cortos L 0,72 (7,1:1, pero Lc −52: no para párrafos); primario con C × 0,8 y L ≈ 0,72 con texto oscuro. El cambio de tema es instantáneo y todos los pares se miden de nuevo |
