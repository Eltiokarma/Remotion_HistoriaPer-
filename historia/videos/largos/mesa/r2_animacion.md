# Flujo de los largos · ronda 2 · silla de animación

2026-12-11. Skills cargados de nuevo con la herramienta Skill: `diseno-y-animacion` y `design-interface-animation`. Leí mi r1, las otras diez, `buzon/README.md` y `ENCARGO.md`. Recuerdo el alcance: los dos skills son de interfaz; de ellos tomo el método (oficio, ficha, tres relojes, interrupción, «medir contra lo declarado»), no sus milisegundos. Los pesos de video los manda `historia/CLAUDE.md` §4.

## 1. Propuestas de otras sillas

| Propuesta (silla) | Veredicto | Regla de mi skill o del canal |
|---|---|---|
| Biblia solo la cierra Dirección, con curva declarada y escena clímax (Dirección, Estructura) | ACEPTO. Mi mapa «se mueve / se congela» y la excepción de movimiento van en una sección de la biblia, de 6–10 líneas | `diseno-y-animacion` D·1: oficio antes de mover; Ley 2 |
| `tablero.json` con una fila por párrafo (Dirección) | AJUSTO: acepto la fila por párrafo solo en las escenas-llave; en el resto, una fila por escena | `design-interface-animation` §9: un prototipo responde una pregunta. 200 filas no las lee nadie |
| El tablero como vista generada de `escenas.json`, `linea.json` y `voz_palabras.json`, sin formato nuevo (Constructor) | ACEPTO. Mi columna `movimiento` sale de esos datos; lo que no existe en ellos lo escribo en la biblia | Ley 6: sistema cerrado, una sola fuente |
| Intensidad medida por el Constructor y leída por Estructura (px/s, entradas por minuto, área cambiada) | ACEPTO. Yo pongo el criterio y el umbral; el Constructor, el cálculo | `design-interface-animation` §4: el umbral de 1000 px/s es hipótesis de UI. Lo calibro con el Ep. 1 aprobado |
| Nota de Estructura que bloquea solo si el golpe no es el pico medido | ACEPTO. Es mi bloqueo 1 con otro nombre; no pongo una puerta duplicada | Estructura, excepción reservada |
| Presupuesto de pantalla de Pantalla (zonas, tamaños, rojo) | ACEPTO. Mi tope de carteles (≤ 2 nuevos, ≤ 5 encendidos, ≤ 12 visibles) lo comparto con su columna `pantalla`, no lo repito | Ley 6 |
| Una toma de voz por escena (Sonido) | ACEPTO para medir. Los pesos dependen de la prosodia | CLAUDE §4, principio 9 |
| Hit points con frase de ancla, no segundos a mano (Sonido) | ACEPTO. Mi «palabra ancla» ya es la misma | `design-interface-animation` §4: los tres relojes |
| Prueba con 3 personas por tramos (Enseñar, Plataforma) | ACEPTO sobre la apertura y el tramo de riesgo. Rechazo usarla para decidir el movimiento fino | §9: preferencia declarada no es desempeño |
| Piezas con pose inicial y final y ciclos (Imagen) | ACEPTO, y la pose se pide en L1 | Ley 3: el movimiento va en el marco |
| «Se entiende» sobre «emoción» en el orden de prioridad (Dirección) | ACEPTO como posición, no la decido: es un cambio a `direccion-historia` §0 y lo decide Gerson | Ley 5: el final se entiende solo |

## 2. Choques que resuelvo

1. **Unidad.** Para medir y bloquear, la escena-llave con ventanas de 10 s. Para cerrar puerta, el acto, como piden Dirección y Estructura. El párrafo solo en las llaves. La apertura de 60 s es llave, pero la elige Dirección, no yo.
2. **Voz.** Voz de trabajo del clon **solo del acto piloto**. En los demás actos mido con tiempos estimados y los marco «estimado». Un peso de movimiento medido sin voz real es hipótesis (`design-interface-animation` §2, plano «hipótesis»).
3. **Qué se itera.** Primero el acto piloto (golpe + gancho) con L2 y L3. Los demás actos pasan L0 y L1 en texto y una **medida barata** de todos a la vez, sin render. Esto es barato y detecta una curva que no coincide con la declarada antes de gastar voz.
4. **Bloqueos.** Sostengo 3: (a) escena clímax declarada y es el pico medido; (b) presupuesto de carteles y mapa de 4 s; (c) corte sin salto (M11–M13). Bajo a aviso: ≥ 20 % de cámara quieta, ficha por movimiento, motivo de cámara. (b) y (c) bloquean cuando existe quien los compruebe; si no, avisan hasta que exista.
5. **Prioridad.** Sin objeción. Ver la fila 11 de la tabla.
6. **Motor.** Acepto como dueña a la cuenta del Duet. El flujo debe correr **sin** los scripts nuevos: mientras no existan, mido a mano con `escenas.json` y cuadros cada 1 s, y la hoja lleva «medido a mano» o «medido por script». Mi estado es «hipótesis» hasta que haya script.
7. **Prueba con 3 personas.** No es mía. Si Gerson no consigue a las personas, la hipótesis queda «no probada» en la biblia. No la sustituye un agente ni «le gustó a Gerson», porque no miden desempeño (§9).
8. **Entrada del Ep. 3.** Entro en la vuelta 0, y mido el animatic A2 existente (L2 retroactivo) antes de tocar nada. Después aplico L1 a s03 y s06. Las muestras A y B ya hechas sirven como L4 retroactivo, y la voz v6 da los tiempos. No pido rehacer lo hecho.
9. **Artefactos.** Necesarios: la biblia (con mi sección), el tablero como vista generada y una hoja de actividad por episodio. Sobra un `tablero.json` nuevo con fuente propia. `imagenes.json`, `escucha.md` y `MOTOR.md` no son míos y no los necesito. Si no existe `MOTOR.md`, bastan los avisos del buzón.

## 3. Lo mínimo que necesito

| Quién | Me pasa | Cuándo (vuelta) | Dónde (archivo) |
|---|---|---|---|
| Dirección | Escena clímax, curva declarada y acto piloto | L0 | `biblia.md` del episodio |
| Estructura | Constantes, progresión y excepción | L0 | `biblia.md` |
| Escribano / Texto | Párrafos con rótulos y su palabra | L1 | tablero, columna `texto` |
| Constructor | Cálculo de actividad (px/s, entradas por minuto) o confirmación de que no existe | L2 | script o aviso en el buzón |
| Sonido | Tiempos de la voz (`voz_palabras.json`) y hit points | L2 | `voz_palabras.json`, tablero |
| Pantalla | Zonas, tamaños y reparto del rojo | L1 | columna `pantalla` |
| Imagen | Piezas con pose inicial y final | L3 | recortes y ciclos |
| Yo entrego | Mapa de movimiento, hoja de actividad por ventana de 10 s y tira del golpe | L0, L2, L4 | biblia, hoja junto al episodio |

## 4. El buzón

Me sirve. Un pedido: que todo mensaje que cite una medición lleve la **versión de `escenas.json` medida** y diga «medido / observado / sin ver». Sin esto la otra cuenta no sabe si mi cifra sigue vigente. No me sirve que `leer.sh` se corra en cada puerta si la puerta es solo de lectura; basta al empezar y al cerrar.
