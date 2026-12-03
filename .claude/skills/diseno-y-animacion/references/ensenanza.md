# Enseñar con visuales (solo si el contenido busca que alguien aprenda)

Leer cuando el encargo es un ejercicio, una lección, un simulador educativo o cualquier pantalla cuyo objetivo es que alguien entienda o aprenda algo. Movido sin cambios desde la sección E del skill. Las reglas de movimiento, color y verificación del SKILL.md aplican igual.

**Plantilla de ejercicio o lección.** Todo ejercicio entra por una representación visual que deja inspeccionar la relación; decorar no cuenta.

1. **Relación objetivo** en una frase: «podrá explicar / predecir / resolver … en un caso nuevo».
2. **Piezas previas.** Como máximo cinco componentes que deben reconocerse antes (nombre, dónde está, cómo se comporta). Se comprueban con una acción mínima, no con un botón «Continuar».
3. **Representación.** Declara qué cambia, qué controla el alumno y qué invariante debe reconocer. Deja fijo todo lo ajeno a la pregunta.
4. **Secuencia.** El orden lo fija el método del proyecto: léelo en el repo y síguelo. Si el proyecto no define uno, usa estos cuatro tiempos:
   - *Predice.* Antes de mostrar el cambio, pide una predicción con un distractor que delate el error típico.
   - *Observa.* Muestra o deja manipular, por pasos y con repetir. El mismo valor se ve a la vez en figura, símbolo y número, con el mismo color y la misma letra, y cada rótulo va pegado a lo que nombra. El texto aparece antes o después del movimiento, nunca durante. Las lecturas en vivo (un valor con su unidad, en cifras de ancho fijo y en un lugar que no salta) no cuentan como texto: son parte del fenómeno.
   - *Explica.* Feedback sobre la respuesta concreta del alumno, que sigue visible junto a la explicación. El feedback vale por lo que informa, no por lo que celebra.
   - *Transfiere.* Un caso nuevo (otros números, otra orientación) sin las pistas que revelan la respuesta.
5. **Clase de interacción:** reloj (fenómeno continuo, control de tiempo), paso discreto (explicación u operación, anterior y siguiente) o gesto con restricción (arrastrar un parámetro). Cada una tiene sus controles; todas comparten datos y estilos.

**Nueve preguntas de control** (principios de Mayer)

| Principio | Pregunta | Error a evitar |
|---|---|---|
| Multimedia | ¿Qué relación deja ver la imagen? | Decorar en vez de explicar |
| Contigüidad espacial | ¿Cada rótulo está junto a lo que nombra? | Leyendas lejanas que obligan a buscar |
| Contigüidad temporal | ¿Lo que debe relacionarse está disponible a la vez? | Explicar todo y después mostrar todo |
| Coherencia | ¿Esto aporta al objetivo o compite con él? | Música, anécdotas, adornos en movimiento; también recortar un paso lógico |
| Modalidad | ¿El texto compite con lo que hay que mirar? | Obligar a leer mientras algo se mueve |
| Redundancia | ¿Repetir aquí da acceso o estorba? | Texto completo encima de la narración; quitar subtítulos a quien los necesita |
| Preentrenamiento | ¿Conoce las piezas antes de ver el sistema? | Glosario sin comprobar |
| Señalización | ¿Se nota la estructura y lo relevante? | Resaltar todo o regalar la respuesta |
| Personalización | ¿El tono invita a pensar con precisión? | Simpatía en lugar de diagnóstico |

Cumplir la lista no prueba calidad: la prueba es la tarea de transferencia. Los efectos de los principios no se suman.

**Mascota en una lección** (ver `mascota.md`). Momento → pose: al dar la consigna, `señala` y vuelve a `reposo` cuando el alumno empieza; mientras piensa o manipula, `reposo`; al responder el sistema, `celebra` o `acompaña`; si pidió ayuda, `ayuda`; al cerrar un nivel, `hito`. El diagnóstico y la explicación van en texto y figura; la mascota les pone voz y gesto.

**De nivel bajo a nivel alto.** La confianza se diseña, no se decora.

- La interfaz no cambia de un nivel a otro: mismos controles, posiciones y gestos. Lo que sube es la idea.
- Los apoyos se retiran por escalones:

  | Nivel | Apoyo visual | Qué se pide |
  |---|---|---|
  | 1 Guiado | Ejemplo resuelto paso a paso, piezas rotuladas, señales completas | Reconocer y predecir |
  | 2 Acompañado | Menos señales; pista disponible a pedido | Completar y explicar un paso |
  | 3 Autónomo | Sin señales; otra orientación, otros números | Resolver y justificar |
  | 4 Examen | Solo el enunciado, como llegará en la prueba real | Resolver y elegir el método |

- La secuencia es la misma en todos los niveles; el nivel cambia cuánto apoyo lleva cada tiempo. En el nivel 1 la transferencia es cercana: otros números, misma orientación.
- La representación madura con el alumno: de figura manipulable a diagrama y de diagrama a notación, dentro del mismo sistema visual.
- El avance es real y dice qué mide. Muestra la ruta completa: dónde está, qué domina ya y qué viene.
- Un error nunca humilla y siempre deja un siguiente paso. Una sola respuesta no clasifica a nadie: puede ser un desliz y no una idea equivocada.
- Los primeros logros son verdaderos, no regalados.

**Dos patrones resueltos** (imita la estructura, no el tema)

*Área del triángulo.* Triángulo con base b y altura h rotuladas, distinguidas de un lado oblicuo → aparece una copia congruente, marcada como copia → la copia gira y se traslada sin deformarse hasta formar un paralelogramo → se rotulan su base b y su altura h → «dos triángulos iguales: cada uno mide b·h/2». Cinco pasos con anterior y siguiente; con movimiento reducido, los mismos cinco estados fijos. Transferencia: mover el vértice en paralelo a la base, ¿cambia el área?

*Conteo de triángulos.* Triángulo con el vértice arriba y la base dividida en n tramos. La figura no se mueve: aquí nada se transforma, así que lo único animado es el resaltado. Piezas previas: numerar las n regiones. Predice: «¿cuántos triángulos hay?» (el error típico es contar solo los chicos). Observa: se iluminan uno por uno y por clases (de una región, de dos contiguas, de tres…), mientras un marcador por clase queda a la vista: n, n − 1, …, 1. Explica: el total es la suma de los marcadores, n(n + 1)/2. Transferencia: otra figura con distinto n, sin resaltado.
