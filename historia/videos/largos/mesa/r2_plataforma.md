# Flujo de los largos · ronda 2 · PLATAFORMA

2026-12-11 · Silla Plataforma. **Skill cargado de nuevo con la herramienta Skill:** `experto-youtube`.
Lo no medido sigue siendo hipótesis: no hay Analytics del canal en el repo.

## 1. Propuestas que me tocan

| Propuesta (silla) | Decisión | Regla |
|---|---|---|
| Mi «puerta grande»: apertura de 60 s como unidad (Plataforma) | **AJUSTO.** No es una unidad de iteración propia: es la primera pieza que sube de fidelidad **dentro del acto piloto**. La apertura se juzga con voz real y tiempos medidos, pero en el mismo acto que el golpe. | «El gancho se mide contra el indicador de introducción» (30 s); el acto es la unidad (Dirección, Enseñar). |
| Tres ganchos en V0 solo para el arranque (Mairena) | **ACEPTO.** Es mi mapa de bucles; en un acto basta uno. | Gancho = pregunta o conflicto primero, contexto después. |
| Prueba con 3 personas sobre gancho, un acto y cierre (Mairena, Dirección) | **ACEPTO** y la parto: la mía es de **promesa** (título + miniatura, sin video). | «Viendo esto, ¿qué esperas aprender?». Nunca «¿te gustó?». |
| Prueba de 3 personas sobre el episodio entero en V3 (Enseñar) | **AJUSTO:** que no sea la única prueba mía; yo uso la de V2 (apertura) y no pido otra. | 18 min × 3 personas por vuelta es inviable. |
| Voz de trabajo del clon desde temprano (Dirección) | **ACEPTO para la apertura**: sin voz real el tiempo del gancho es estimado, y ya se rehizo tres veces por eso. | Tiempos medidos, no estimados (auditoría 4 dic.). |
| Una toma por escena (Sonido) | **ACEPTO** si cada toma queda con su tiempo medido; me basta la apertura. | — |
| Tablero por párrafo audiovisual (Dirección, Constructor) | **ACEPTO**; yo solo escribo en él la fila «miniatura» y «bucle abierto/pagado». | Mapa de bucles por minuto de voz. |
| Pico y curva en la biblia, la cambia solo Dirección (Dirección, Estructura) | **ACEPTO**; yo propongo el minuto de reenganche, no el pico. | Dirección arbitra ritmo (SKILL §4). |
| Pausas de segmentación para predecir (Enseñar) | **ACEPTO**, con aviso: no fijar pausas para anuncio (≥ 8 min) a costa de cortar una frase. | Cortes en pausas naturales del razonamiento. |
| Miniaturas por párrafo como ancla (Mairena, Enseñar, Estructura) | **AJUSTO:** son anclas de **escena**; la miniatura de **publicación** es otra pieza (una sola idea dominante, 360 px). | Una idea visual dominante, probada junto a otras del nicho. |
| Ficha de plataforma en archivo propio (mi R1: «yo escribo») | **AJUSTO:** vive como sección de la biblia, no como archivo aparte. | Menos artefactos. |

## 2. Choques que resuelvo

1. **Unidad:** el acto. La apertura de 60 s va primero dentro del acto piloto. Escena y párrafo son de otros ojos, no míos.
2. **Voz:** voz de clon desde V2 para la apertura (necesito medir los 30 s). El resto del episodio, cuando Dirección y Sonido lo decidan; no me bloquea.
3. **Qué se itera:** piloto primero (apertura + acto del golpe), después los demás a baja fidelidad. Si el gancho no paga a los 30 s, nada de lo demás se rescata.
4. **Qué bloquea:** en las vueltas, **una sola** puerta mía: título o miniatura que prometen lo que el episodio no paga (principio 5). Las otras dos (declaración de voz sintética/IA y paquete mínimo de publicación) **solo bloquean subir**, no ninguna vuelta. Bajo a aviso: pregunta después de 15 s, tramo > 2 min sin bucle, cierre largo, duración y anuncio.
5. **Prioridad:** no me toca decidirla. Un dato: la plataforma mide atención, no comprensión («ninguna métrica de atención demuestra comprensión»), así que «se entiende» sobre emoción no choca con mi skill; lo arbitra Dirección.
6. **Motor y scripts nuevos:** sin postura sobre el dueño. El flujo debe correr sin ellos: leo la retención del mapa de bucles a mano y con tiempos medidos de `narracion_tiempos*.json`.
7. **3 personas:** mi prueba es de promesa, barata (minutos, sin video), en V0 sobre los 3 títulos y en V4 con la miniatura final. La apertura se prueba en V2 junto con Enseñar. Si Gerson no consigue personas: lectura propia en frío de Gerson, marcada **«sin prueba externa»** en la biblia; nunca sustituyen agentes. No lo bajo a bloqueo.
8. **Ep. 3:** entra en V2 sobre la muestra A (0:00–2:00), no en V0. Lo primero que se hace: la ficha de promesa (10 títulos → 3, 3 miniaturas en palabras, predicción escrita) **antes** de oír la apertura con voz v6; sin predicción previa la lectura posterior no sirve.
9. **Artefactos:** necesarios: biblia (con mis dos secciones), tablero (por párrafo, en el formato que decida Constructor) y `datos_<ventana>.md` tras publicar. No necesito `imagenes.json`, `escucha.md` ni `MOTOR.md` para trabajar.

## 3. Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo (vuelta) | Dónde (archivo) |
|---|---|---|---|
| Dirección | Idea en una frase, público, pico elegido | V0 | `biblia.md` |
| Texto (Mairena) | Tres ganchos y primer cuadro | V0 a V1 | `biblia.md` §Texto |
| Texto | Guion con pregunta ≤ 15 s | V1 | `guion.md` |
| Sonido | Voz de la apertura con tiempos medidos | V2 | `narracion_tiempos*.json` |
| Imagen y Pantalla | Miniatura de publicación legible a 360 px | V4 | tablero, fila «miniatura» |
| Constructor | Capítulos reales del MP4 | V5 | `escenas.json` |
| Gerson | Personas para la prueba; capturas de Studio | V0/V2/V4; 48 h, 7 d, 28 d | `bitacora.md`; `datos_<ventana>.md` |

## 4. Buzón entre cuentas

Me sirve: sin él, el Duet de la otra cuenta no sabría de mi predicción ni de mis datos. Lo único que no me sirve es usarlo para datos de Studio: esos van a `datos_<ventana>.md` y el buzón solo apunta a ellos. Pido un `AVISO` al **publicar** y a las 48 h, 7 d y 28 d, para que la lectura vuelva a la V0 del episodio siguiente. Reconfirmar umbrales del Programa de Socios en support.google.com antes de planificar (cambian el 1 de febrero de 2027); no los afirmo aquí.
