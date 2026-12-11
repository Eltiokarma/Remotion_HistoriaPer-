# Flujo de los largos · ronda 2 · silla de PANTALLA

2026-12-11. Skills cargados de nuevo con la herramienta Skill, los tres: `teoria-del-color` (repo), `alineacion-visual` y
`skill-tipografico` (plugin de la cuenta). Leí mi r1, las de las otras diez sillas (las partes que tocan pantalla, color,
letra, puertas y artefactos), `buzon/README.md` y `ENCARGO.md`. Las cifras de color son las de mi r1 (cálculo).

## 1. Propuestas que me tocan

| Propuesta (silla) | Posición | Regla |
|---|---|---|
| Biblia de una página que solo cierra Dirección (Dirección) | **ACEPTO.** Yo redacto el apartado «Pantalla» y Dirección lo firma; si pasa de media página va a un anexo citado | `alineacion-visual` §5: la retícula se declara una vez y no cambia en el episodio |
| Tira de 1 cuadro en grises por párrafo, E1 (Dirección) | **AJUSTO.** Una tira por **escena** a 128 px; por párrafo solo en las escenas de pantalla densa | `teoria-del-color` §2: se comprueba la luminancia, no hace falta un cuadro por frase |
| Color script con 6–8 masas por acto (Estructura) | **AJUSTO.** Estructura dice qué cambia en cada masa; yo fijo los valores (Y, par crítico) en una línea por tramo | `teoria-del-color` protocolo, pasos 1 y 4 |
| «El rojo se cuenta por episodio y se reserva» (Estructura, Dirección) | **ACEPTO.** Es mi bloqueo 3, con lista cerrada en la biblia | CLAUDE §1.3: rojo solo para corrector y culpa |
| `TINTA` y paleta con luminancia, grado de las hojas (Imagen) | **ACEPTO.** Pido que cada hoja nueva traiga su fondo medido contra el papel y el corcho | `teoria-del-color` §6: el contraste vale por par, no por paleta |
| Miniatura a 360 px y letra legible (Plataforma) | **ACEPTO.** `sello.png` (160 px) y miniatura se miden en V0 y V4. Tres a cinco palabras, que digan algo que el título no dice | `skill-tipografico`, «Según el tipo de pieza» |
| Render de teléfono a 540×960 (Plataforma) | **AJUSTO.** Sirve para subtítulos y rótulos, no para composición: el largo se compone en 16:9 | `skill-tipografico` §5: nada bajo 14 px aparentes |
| Zonas y tipografía como constantes del motor (Constructor) | **ACEPTO.** Dueño: el Duet. Todo cambio de zona o de cuerpo se anuncia antes, porque reposiciona el episodio | `alineacion-visual` §14: un origen fijo equivocado desplaza toda la serie |
| Cuánto texto cabe y su segmentación (Enseñar, Escribano) | **AJUSTO.** El tope se queda en 2 rótulos nuevos, 4 encendidos y 6 visibles (`COMPOSICION_PANTALLA.md`). Lo que no cabe pasa a otra hoja del corcho; Escribano debe poder partir el texto | `alineacion-visual` §2: proximidad y región común |
| Tiempos de entrada y px/s (Animación) | **ACEPTO.** El texto que se lee no se mueve mientras se lee. Mover una pieza cambia su relación con la rejilla, así que se avisa | CLAUDE §4: nunca deformar texto |
| `escucha.md` (Sonido) | **No me toca.** Mi equivalente es «medido» frente a «visto en teléfono» en la columna `pantalla` | — |

## 2. Choques que resuelvo

1. **Unidad de iteración.** Composición y letra: la **escena**. Color: el **tramo** (varias escenas). Serie (rejilla, paleta, subtítulos): el **episodio**, fijados en la vuelta 0. Rechazo el acto como unidad de pantalla, porque un acto de 3 min esconde un plano de 75 s con letra ilegible (Ep. 3, hallazgo 5). Rechazo el párrafo como unidad de composición, y lo dejo solo como fila del tablero. Regla: la retícula se revisa en el tamaño real de cada plano.
2. **Voz de trabajo.** Me alcanza una voz de trabajo del episodio entero con duraciones dentro de ±10 %. Con eso mido el tiempo de lectura a 17 caracteres por segundo. Los subtítulos y los tiempos finales esperan la voz definitiva (CLAUDE §10).
3. **Qué se itera entero.** Acepto el acto piloto para la composición: se escoge el acto más denso en texto. Pero la paleta, el reparto del rojo, el color script y la ficha de subtítulos se cierran **antes**, para todo el episodio, y son baratos.
4. **Qué bloquea.** Sostengo tres: (a) texto entregado bajo 4,5:1 (3:1 si es grande), también atenuado; (b) una señal que solo existe en color; (c) rojo fuera del reparto declarado. **Bajo a aviso** el resto: más de 4 piezas con texto, zona dura y los subtítulos. Los subtítulos solo bloquean en la puerta del render final. El motivo: se miden con script, y mientras el script no exista no deben detener una vuelta.
5. **Prioridad.** Acepto «se entiende» sobre «emoción». Si el texto no se lee, no se entiende, y lo que no se entiende no emociona. Tiene que quedar escrito que la legibilidad entra en «se entiende» y que «ojo» no la sustituye.
6. **Dueño del motor y scripts.** Acepto que el dueño sea la cuenta del Duet. Los pedidos van por el buzón (`PEDIDO`). **El flujo debe poder correr sin `color_comprueba.py`.** Mientras no exista, la biblia lleva una tabla de unos diez pares críticos calculados con las funciones del skill (`contraste()` y `dist()` con `simular()`), con la fecha. Lo mismo vale para la actividad en px/s y la curva medida: el script mejora el flujo, no lo habilita.
7. **Prueba con 3 personas.** Solo sobre una pantalla densa por acto y sobre la miniatura a 360 px. La pregunta es «¿qué ves?», no «¿te gustó?». Si Gerson no consigue a las personas, el flujo no se detiene: se hace la tira en grises, `sello.png` y la mirada en teléfono, y la biblia anota «no probado con personas». Un agente no cuenta como persona.
8. **Entrada del Ep. 3.** Entro en la vuelta 0 y antes que nadie. Cierro con Dirección las cuatro contradicciones de pantalla: rojo, tamaño de letra (30 px de Lecciones frente a 46/34/24 de Dirección), texto por minuto y casillas del 65 %. Después mido el contraste **entregado** en las muestras A y B. La paleta del Ep. 3 es idéntica a la del Ep. 1, y eso se declara como excepción o se cambia.
9. **Artefactos.** Necesarios: el apartado «Pantalla» de la biblia y una columna `pantalla` por **escena** en el tablero, en JSON si el Constructor lo lee. Sobran por mi parte: columna por párrafo, `escucha.md` y `imagenes.json` (no me tocan). `MOTOR.md` me sirve solo si fija zonas y cuerpos de letra.

## 3. Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo (vuelta) | Dónde (archivo) |
|---|---|---|---|
| Dirección | Intención, golpe e intensidad por escena; decisión sobre las cuatro contradicciones | 0 | `biblia.md` |
| Enseñar | Qué debe entenderse y qué señal (¿bando, cifra, cadena?) | 1 | tablero, por escena |
| Estructura | Verbo, escala, qué cambia en cada masa de color y qué sale a otra hoja | 1 | biblia (color script) y tablero |
| Escribano | Texto de pantalla que se pueda partir, con tildes y glosario | 1 | tablero |
| Imagen | Hojas de R2 con su luz y su grado, y el estado de cada pieza (`existe`/`falta`/`rehacer`) | 1–2 | `imagenes.json` o el tablero |
| Sonido | Duraciones reales de la voz | 2 | tablero, fila de tiempos |
| Constructor / Animación | Posición real de las piezas, cámara y empuje | 2 | `escenas.json` y tablero |
| Yo → todos | Paleta y pares medidos, reparto del rojo, color script, ficha de subtítulos | 0 | `biblia.md`, apartado «Pantalla» |

## 4. Del buzón entre cuentas

Sirve tal cual. Dos ajustes: (1) los **pedidos de motor** que afectan zonas, cuerpos o paleta llevan `Bloquea: sí` solo si
reposicionan escenas ya cerradas. (2) La otra cuenta quizá no tenga `alineacion-visual` ni `skill-tipografico`. Un `AVISO`
debe decirlo, y el sustituto escrito de mi r1 §8 (`COMPOSICION_PANTALLA.md`, las comprobaciones de color y las reglas de
CLAUDE §10) pasa a la biblia como «no cubierto: familia y prueba de miniatura». No hay que improvisar ahí.
