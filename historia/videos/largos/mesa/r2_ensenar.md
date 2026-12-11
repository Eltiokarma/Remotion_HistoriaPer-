# Flujo de los videos largos · ronda 2 · silla ENSEÑAR

2026-12-11. Skill `multimedia-learning`, cargado de nuevo con la herramienta Skill. Leí mi r1, las otras diez r1, `buzon/README.md` y `ENCARGO.md`.

## 1. Propuestas que me tocan

| Propuesta (silla) | Posición | Regla |
|---|---|---|
| Tablero con una fila por párrafo y una columna por silla (Dirección, Constructor) | **ACEPTO.** Mis columnas (`se_entiende`, `senal`, `sostiene`, `pausa_prediccion`) van como texto libre. Si el tablero es una vista generada de `escenas.json`, pido al Constructor un campo de texto libre por párrafo. | Segmentación: se corta por idea, no por reloj |
| Tira de cuadros en grises con la voz de trabajo de todo el episodio (Dirección E1) | **AJUSTO.** Sirve para ver si la cadena cuenta. No la necesito con voz: V1 lee texto. La voz real la exijo solo donde se mide la contigüidad. | Contigüidad temporal: importa el tiempo real de voz e imagen |
| Prueba con 3 personas sobre el gancho y un acto (Dirección, Plataforma, Animación) | **ACEPTO.** Una sola sesión sirve a Plataforma («¿qué esperas?») y a mí («cuenta la cadena»). | Prueba con principiantes reales (§7) |
| Apertura de 60 s como «puerta grande» (Plataforma) | **AJUSTO.** Es una de dos piezas probadas. La otra es el acto de mayor carga conceptual. | Preentrenamiento: la comprensión de la cadena se juega en el acto que presenta las piezas |
| Mapa de bucles, ≤ 1 concepto nuevo sin personaje (Plataforma) | **ACEPTO.** Es la misma regla que mi mapa de conceptos. Se escribe una vez, en la biblia. | Preentrenamiento |
| Cortes de anuncio en pausas naturales (Plataforma) | **ACEPTO**, con la condición de que caigan tras el «entonces» de un acto. | Segmentación |
| Toma única por escena, congelada por escena (Sonido) | **ACEPTO.** | Voz: inteligibilidad y prosodia se prueban, no se asumen |
| Marcar qué dato tiene que oírse para que ningún efecto lo pise (Sonido) | **ACEPTO.** Lo marco en `se_entiende`. | Coherencia: el sonido añadido no compite con la cifra |
| `escucha.md` aparte (Sonido) | **AJUSTO.** Una sola `bitacora_pruebas.md` con campo «tipo»: medido, oído por Gerson, probado con personas. | Medir por separado cada métrica |
| Tope de carteles: ≤ 2 nuevos a la vez, ≤ 5 encendidos (Animación, Pantalla) | **ACEPTO** como tope por plano. Yo cuido el ritmo por minuto (≈ 8 rótulos nuevos/min), que no se duplica. | Coherencia, carga esencial |
| Orden de prioridad «se entiende» sobre «emoción» (Dirección) | **ACEPTO** con límite (ver 2·5). | Objetivo de comprensión manda sobre lo estético |
| Prueba con 3 personas sobre todo el video (mi r1, V3) | **RECHAZO mi propia propuesta.** Mairena y Animación tienen razón: 18 min × 3 personas es inviable. | Segmentar también la evaluación |

## 2. Choques que resuelvo

1. **Unidad.** El **acto** es la unidad de cierre y de prueba. La fila del tablero es el **párrafo audiovisual**. Una excepción: el mapa de conceptos y la comprobación «nada se usa antes de presentarse» se hacen sobre **todo el episodio**, porque los conceptos cruzan actos (en el Ep. 3, «consolidación» y «consolidados»).
2. **Voz.** Voz del clon con tiempos reales solo para el acto piloto (V2), porque ahí se mide la contigüidad. El resto de actos la toma al congelar su texto, antes de V3. No pido voz de todo el episodio al inicio: regrabar cuesta (G23). Sí pido que la voz del piloto sea del clon, sin TTS barata.
3. **Qué se itera entero.** V0 y V1 (texto, mapa, tablero) cubren el episodio entero. Es barato y es lo único que atrapa conceptos usados antes de presentarse. Después, piloto en V2 y los demás actos en V3.
4. **Bloqueos.** Sostengo dos: (a) concepto o nombre usado antes de presentarse, o término con dos sentidos; (b) eslabón de la cadena que solo existe en la voz. **Bajo a aviso** el umbral «2 de 3»: es hipótesis nuestra y no dato del skill. Un resultado bajo manda a Dirección a diagnosticar, no bloquea solo. Sigue siendo obligatorio hacer la prueba o declarar «no se probó».
5. **Prioridad.** Acepto «se entiende» sobre «emoción», con tres límites. «Verdad» va antes. Coherencia no autoriza borrar evidencia contraria ni la incertidumbre que el autor conserva. Y el golpe emocional no se borra por «no enseñar»: se coloca fuera de la cadena causal.
6. **Motor y scripts nuevos.** No dependo de ninguno. Mido con `npm run escaleta` (voz ≤ 80 %, ≤ 6 nombres y cifras/min, pausa ≥ 1 s) y con conteo a mano del tablero. Si `actividad px/s` o `color_comprueba` aparecen, los leo, pero no se les pone puerta mía.
7. **Prueba con 3 personas.**
   - **Cuándo y sobre qué:** V2 sobre el piloto (2–4 min). V3 en una sola sesión sobre un recorte de unos 6 min: el cierre de cada acto y el tablero final. Ahí se pregunta por la cadena y el caso nuevo. Solo si falla el recorte se prueba el episodio entero. V5 solo repite los actos que cambiaron, con otras personas.
   - **Si Gerson no consigue personas:** (1) cualquiera sin contexto del tema vale, aunque sean 2, y se anota. (2) Si no hay nadie, un agente lector lee solo el texto y el resultado se rotula «prueba de texto, no de comprensión». (3) La puerta queda como «no probado, declarado por Gerson», igual que «no se escuchó» de Sonido. No se inventa un resultado.
8. **Ep. 3.** Primero V0: mapa de conceptos de todo el episodio desde `guion-v7.md`, y los hallazgos 1–10 de `auditoria_visual_multimedia_2026-12-04.md` convertidos en filas del tablero. Después, regrabar las frases cambiadas de la v7 en el acto que se va a probar. La prueba con personas va sobre ese acto ya regrabado, no sobre las muestras A y B con voz v6, porque mediría un texto que ya no existe. El acto piloto es el de mayor carga conceptual (la cadena de s02, si cae en A o B se aprovecha, y si no, se arma una tercera muestra).
9. **Artefactos.** *Necesarios:* `biblia.md` (con una sección mía), un solo tablero y `bitacora_pruebas.md`. *Sobran como archivo propio:* la hoja de carga (la genera `escaleta`), `escucha.md` (entra en la bitácora). No me pronuncio sobre `imagenes.json` ni `MOTOR.md`, que no son míos.

## 3. Lo mínimo que necesito para moverme coordinado

| Quién | Me pasa | Cuándo (vuelta) | Dónde |
|---|---|---|---|
| Dirección | Intención, golpe y curva; decisión de qué acto es piloto | V0 | `biblia.md` |
| Escribano | Hechos con página; cifras con su base | V0, V1 | `biblia.md`, tablero |
| Texto | Guion por acto con cierre «entonces» | V1 | guion, tablero (columna «dice») |
| Imagen, Estructura | Ancla de imagen por párrafo (boceto o miniatura) | V1 | tablero |
| Sonido | Voz del piloto con tiempos reales por frase | V2 | `narracion_tiempos*.json` |
| Constructor | Escaleta y animatic gris del acto; campo libre por párrafo | V2, V3 | `escaleta.md`, tablero |
| Gerson | Las personas sin contexto y su respuesta cruda | V2, V3, V5 | `bitacora_pruebas.md` |

Yo devuelvo `se_entiende`, `senal`, `sostiene` y `pausa_prediccion` en el tablero (V1), y las pruebas con su diagnóstico en la bitácora, con fecha, vuelta y silla dueña de cada arreglo.

## 4. Buzón entre cuentas

Me sirve para dos cosas: avisar un resultado de prueba que cambia otra silla (`AVISO`) y pedir personas a Gerson. No me sirve como lugar de la bitácora: las respuestas crudas de las personas van en el archivo del episodio y el buzón solo las cita. No necesito `PREGUNTA` con bloqueo para mi trabajo, salvo cuando falten las personas.
