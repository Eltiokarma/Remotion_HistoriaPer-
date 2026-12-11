# Flujo de los videos largos · ronda 2 · silla SONIDO

**Skills cargados de nuevo con la herramienta Skill:** `audiovision` (Chion) y `audiovision-2` (Davis). Notación: [Chion §n], [Davis BFn/§n], [D] = deducción mía. Yo no oigo: lo mío es medición y razonamiento, y lo declaro.

## 1. Propuestas de otras sillas que me tocan

| Propuesta (silla) | Posición | Regla |
|---|---|---|
| Tira E1 con voz de trabajo de todo el episodio (Dirección) | **ACEPTO**, con una toma por escena y solo de escenas cuyo texto el Escribano ya firmó. Sin la voz entera no se miden los saltos de F0 entre escenas, que fueron mi falla mayor (V4–V5). | [Davis §3.3]: el spotting se hace sobre imagen con tiempos |
| «No sirve animatic completo con voz de trabajo» (Mairena, por costo y G23) | **AJUSTO**: la voz entera se genera una vez, tras V1, y se regraba solo la escena cuyo texto cambia (toma B). El costo de regrabar todo es real; el de descubrir un salto de −3,9 st después de grabar fue mayor. | BF43: se resuelve bien el problema equivocado si el error es temprano |
| Biblia que solo cierra Dirección (Dirección, Mairena) | **ACEPTO**. Pido en ella una línea por escena: dónde calla la voz y qué silencio se construye. | [Chion §6]: el silencio se funda en una expectativa previa |
| Fila del tablero = párrafo audiovisual (Dirección, Enseñar) | **ACEPTO** para texto y cifras. Mi columna «sonido» va por escena, no por párrafo: un estado de música dura más que un párrafo. | [Davis §3.7]: jerarquía de sincronía |
| Tablero como vista generada de `escenas.json`/`linea.json`/`voz_palabras.json`, no formato nuevo (Constructor) | **ACEPTO**. No quiero un cuarto archivo con mis datos. | [D] una fuente única evita desajustes |
| Pausa de predicción y datos por minuto (Enseñar) | **ACEPTO**: la pausa es un silencio con expectativa. Pido que nombre qué cifra o nombre debe oírse limpio (E7). | [Chion §5, ch. 9]: inteligibilidad y centralidad son distintas |
| Prueba con 3 personas (Enseñar, Plataforma) | **AJUSTO**: sirve para comprender, no para sonido. La escucha de audio solo la hace Gerson; el agente lector no oye. | Nivel de evidencia: una prueba corta descubre interpretaciones, no predice |
| Apertura de 60 s como «puerta grande» (Plataforma) | **ACEPTO** como ventana de escucha, junto al golpe y el silencio. | [Davis §3.3]: entrada y salida narran |
| Duraciones reales de voz para tiempo de lectura (Pantalla) | **ACEPTO**: se entregan en V1 desde `voz_palabras.json`. | [D] |
| Color script y luminancia por tramo (Pantalla, Estructura) | **ACEPTO** como insumo de la curva de estados de música; no es mía su paleta. | [Chion §3]: pocos encuentros fuertes, preparados |

## 2. Choques que resuelvo

1. **Unidad.** Para *mi* iteración es la escena (se congela la toma por escena, G23). Para la *escucha de Gerson* es el acto o ventana de 2 a 3 min, que coincide con la unidad de Dirección, Enseñar y Estructura. Los dos no chocan: el acto agrupa escenas.
2. **Voz de trabajo.** Del episodio entero en V1 (mismo clon y motor que la definitiva), una toma por escena. Solo un acto piloto no basta para medir costuras. Si Gerson fija presupuesto, empiezo por el piloto y las costuras que lo tocan, y lo declaro como «no medido».
3. **Qué se itera entero.** Acto piloto primero para el *oído* (V3); todos los actos a baja fidelidad en V1 y V2 para la *forma* (curva de estados, mapa de saltos). La escucha completa de 18 min solo en V4.
4. **Bloqueos.** Sostengo cinco: (a) toma que dice otra palabra o nombre mal dicho; (b) efecto o música que tapa cifra o nombre; (c) silencio sin expectativa previa o con algo que suena dentro; (d) antes de renderizar, la escucha de Gerson o su «no se escuchó»; (e) en V4, salto de F0 entre escenas mayor de 2 st (Gerson no cerró la contradicción n.º 6 de `lecciones.md`; propongo 2 st). **Bajo a aviso:** LUFS ±0,5 LU en V1–V3, ducking fuera de 20–24 dB, tramo sin música no declarado como silencio (bloquea solo en V4), efecto repetido, tonalidades vecinas, LRA.
5. **Prioridad.** «Se entiende sobre emoción»: ACEPTO solo cuando chocan *en la misma frase* (la cifra se oye limpia aunque quite pico). No acepto un orden general: el silencio y el golpe son emoción que se prepara, y el skill de Chion no los ordena bajo la comprensión. Que Gerson confirme el cambio de `direccion-historia` §0.
6. **Motor.** Que lo lleve el Duet me da igual. El flujo debe correr sin scripts nuevos: yo uso `medir_tono.py` del Ep. 2 y `animatic_construir.py` → `musica_construir.py` → `sonido_construir.py` (orden E12). Si un script no existe, se mide a mano y se anota «a mano».
7. **Prueba con 3 personas.** En V2 sobre el acto piloto, y solo para comprensión. Si Gerson no consigue personas, se sustituye por la lectura del lector sin contexto (un agente) y se declara «sin personas». Eso no reemplaza su escucha.
8. **Ep. 3.** Voz en V1 (diff v6→v7, regrabar solo escenas con cambio de texto). Música y efectos en V2, leyendo `musica_v6.json` y `sonido_v6.json` como borrador sin oír. Lo primero: crear la tarea de sonido del Ep. 3 en `roadmap/roadmap.json`, tiempos en `null`.
9. **Artefactos.** Necesarios: `biblia.md`, tablero como vista, `escucha.md`. Sobran: un `tablero.json` propio, una hoja de spotting aparte (va en la columna «sonido») y `imagenes.json`/`MOTOR.md` (no míos; no los necesito).

## 3. Lo mínimo que necesito

| Quién | Me pasa | Cuándo | Dónde |
|---|---|---|---|
| Dirección | Intención, golpe y silencio por escena | V0 | `biblia.md` |
| Escribano | Texto firmado por escena, con nombres y cifras verificados | V1, cada cambio | tablero, «se dice» |
| Texto (Mairena) | `[PAUSA n]`, `[SILENCIO n]` y cierre que cae | V0–V1 | guion del acto |
| Enseñar | Qué cifra o nombre debe oírse y dónde va la pausa de predicción | V1 | tablero, «se entiende» |
| Estructura | Verbo e intensidad por escena | V1 | tablero |
| Constructor | `voz_palabras.json` leído por el motor y aviso de qué regenera qué | V1 en adelante | `escenas.json` |
| Animación | Qué pieza entra en qué palabra | V2 | `linea.json` |
| Gerson | Escucha de ventanas y decisión de biblioteca | V3 | `escucha.md` |

Yo entrego: voz de trabajo, tiempos por frase, mapa de saltos de F0 y LUFS (V1, V4), curva de estados (V1 borrador, V2 firme), hit points con frase de ancla (V2), y la lista de lo que **no oí** en cada cierre.

## 4. Del buzón

Me sirve que cada puerta cierre con un `AVISO`. Pido añadir un tipo de cambio: «cambió la voz de una escena → correr los tres constructores». Un mensaje no puede decir «suena bien» desde el Duet: solo «mide bien, sin oír». No me sirve que el buzón sea el único sitio de las decisiones de voz y motor; deben ir también a la biblia, y corregir primero la contradicción entre `producir-episodio/SKILL.md` y `docs/RUTINA_ELEVENLABS.md`.
