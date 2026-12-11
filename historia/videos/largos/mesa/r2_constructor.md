# Flujo de los videos largos · ronda 2 · silla CONSTRUCTOR (motor)

2026-12-11. Skills cargados con la herramienta Skill: `canal-historia` y `remotion-best-practices`. Leí mi r1 y las de las otras diez sillas (las cité por sus líneas donde pedían algo al motor), `buzon/README.md`, `buzon/leer.sh` y `ENCARGO.md`. Probé `bash -n` y corrí `leer.sh flujo` (sin mensajes aún): arranca y no falla.

## 1. Tabla de respuestas

| Propuesta (silla) | Respuesta | Regla |
|---|---|---|
| Tablero `tablero.json`, fila por párrafo, columna por silla (Dirección, Pantalla, Animación, Sonido) | **AJUSTO**: no es fuente nueva. Las columnas por silla viven en un archivo por episodio que Dirección crea, pero las que el motor ya conoce (`dice`, tiempos, `cambio`, intensidad) se **derivan** de `linea.json`, `escenas.json` y `voz_palabras.json`; el constructor las lee, no las duplica. Lo que es juicio de una silla (`se_entiende`, `peso`) sí es dato propio. | `canal-historia` §1 (datos mandan sobre el código); lecciones T5 |
| Biblia `biblia.md` (Dirección, Pantalla, Animación) | **ACEPTO** como texto de una página. El motor no la lee. | — |
| `MOTOR.md` (mi r1) | **AJUSTO a la baja**: una sola página con dueño y «pedidos de motor abiertos». No registro de cambios; eso es `git log` y el buzón. | `CLAUDE.md` raíz: lo no escrito no existe para la otra cuenta; nada de archivos de más |
| Curva de actividad medida px/s (Animación §6, Estructura) | **ACEPTO el aviso, RECHAZO el bloqueo hasta que exista el script**. Hoy no hay script; lo escribe el constructor, tras medir el Ep. 3. | `canal-historia` §6: lo no medido es «desconocido» |
| `color_comprueba.py` (Pantalla §141) | **ACEPTO como aviso**, nunca como bloqueo del constructor. | `composicion_comprueba.py` ya avisa por diseño |
| Hoja de actividad en L2 y L4 (Animación) | **ACEPTO** que la imprima el mismo comando que los cuadros; no un script más. | un comando por vuelta |
| `escucha.md` (Sonido) | **ACEPTO**: es texto de Sonido y Gerson, sin motor. No hay nada que construir. | — |
| `imagenes.json` (Imagen) | **ACEPTO si es** el `recursos/manifiesto.json` actual con campos añadidos; **RECHAZO** un segundo manifiesto. | `CLAUDE.md` raíz: R2 única fuente, un manifiesto |
| Voz de trabajo y orden de construcción (Sonido E12) | **ACEPTO**: «cambió la voz de sNN» invalida tiempos, música y sonido. Lo hago cumplir: si `voz_palabras.json` es más nuevo que `escenas.json`, el constructor avisa por escena. | determinismo: «¿mismos cuadros al regenerar?» |
| Prueba con 3 personas sobre un acto de ~2 min (Enseñar, Plataforma) | **ACEPTO**; esa unidad se puede mostrar con L3/L4 sin render de video. | `canal-historia` §5: ver recortes |

## 2. Choques que resuelvo

1. **Unidad.** Se **cierra** por escena, se **revisa conjuntamente** por acto/ventana de 2–3 min, y lo único que mi motor sabe hacer barato es una escena. Me acerco a Sonido y Pantalla. Retiro «el párrafo» como unidad de *cierre*: el constructor no tiene dato por párrafo; el párrafo sigue siendo la fila del tablero. La apertura de 60 s de Plataforma es una ventana más, no otra unidad.
2. **Voz de trabajo.** Es de Sonido y Dirección. Lo que me importa: mientras no haya voz definitiva, el constructor corre con la voz de trabajo y marca esos tiempos como «provisionales»; el render final no sale con ellos. Una toma por escena no me estorba.
3. **Qué se itera.** Todo el episodio a L0–L2 (baratos y sin imagen, los corre el constructor entero), y L3 en adelante solo en el acto piloto. No tengo costo medido de una corrida completa: **desconocido**; lo mido en la vuelta de entrada.
4. **Qué bloquea.** Sostengo cuatro, no más: constructor sin errores (ancla, caja con sitio, nada antes de nombrarse); typecheck, reglas y validar limpios; R2 y manifiesto coinciden; ningún `[VERIFICAR]` en render final. **Bajo a aviso:** composición, saturación de rótulos, lectura, `escaleta` en rojo, color y actividad hasta que existan sus scripts. Suelto mi pregunta de determinismo como bloqueo y la dejo como aviso (el azar ya lleva semilla).
5. **Prioridad.** Fuera de mi oficio; no tengo regla que oponer.
6. **Dueño del motor.** **Mantengo:** `historia/src/` y `historia/scripts/` son de la cuenta del Duet, por escrito en `MOTOR.md`. Pero cambio un detalle: el flujo debe **correr sin los scripts nuevos**. Hoy los bloqueos usan solo lo que existe (`riel_comprueba.py`, `composicion_comprueba.py`, `validar.ts`, `reglas.ts`). Cada script nuevo nace como aviso y se declara en el buzón como `AVISO`. Una cuenta que no es dueña pide, no edita (`PEDIDO`).
7. **3 personas.** No es mío. Aviso técnico: si Gerson no las consigue, la puerta se cierra con «no probado» escrito en `escucha.md`/biblia, no se inventa.
8. **Entrada del Ep. 3.** Primero, antes de cualquier vuelta: correr el constructor sobre `guion v7`, medir tiempo y errores, y escribir qué peldaño alcanzó cada escena (hoy solo las ventanas A y B llegaron a L5). Eso es el diagnóstico de la V0 de Dirección, no una fase aparte.
9. **Artefactos necesarios:** biblia.md, tablero de columnas (archivo de Dirección), manifiesto existente (con campos de Imagen), `escucha.md`. **Sobra:** un segundo manifiesto `imagenes.json` aparte; `MOTOR.md` más largo que una página; hoja de estado por escena **generada** (la saco del constructor, no la edito).

## 3. Lo mínimo que necesito

| Quién | Me pasa | Cuándo | Dónde |
|---|---|---|---|
| Dirección | Frase ancla, `cambio`, intensidad, qué escena es el golpe | V0 | `guion-vN.md`, tablero |
| Sonido | `voz_palabras.json` y tiempos de frase | V1 y al cambiar texto | `voz-provisional/`, `narracion_tiempos.json` |
| Animación | Peso, papeles, recorrido por beat | V1 | `animatic_escenas.py` |
| Pantalla | Esquema A/B/C por escena, color script | V0–V2 | biblia, tablero |
| Imagen | Láminas subidas con manifiesto | V3 | R2 + `recursos/manifiesto.json` |
| Gerson (vía Dirección) | Qué se aprobó, para pasar de L4 a L5 | cada puerta | `DECISIÓN` en el buzón |

## 4. El buzón: funciona en lo grueso, pero tiene cinco fallos

1. **Un mensaje nunca se cierra a la vista.** Una `RESPUESTA` cierra el mensaje original, pero «nadie edita un mensaje ajeno», así que el archivo original dice `abierto` para siempre y `leer.sh` solo imprime el `Estado` de cada archivo. Con dos cuentas el listado siempre parecerá lleno. **Arreglo:** `leer.sh` lee también `Responde a:` de cada mensaje y marca «cerrado por <archivo>» el original cuando exista una `RESPUESTA` con `Estado: cerrado`; por defecto oculta los cerrados y tiene `--todos`.
2. **`leer.sh` requiere bash 4** (`declare -A`). Aquí es 5.2 y sirve; en macOS con bash 3 falla. Basta decirlo en el README o usar un archivo temporal.
3. **El flujo solo se ve si está en `main`.** Si `FLUJO_LARGOS.md` y `leer.sh` viven en la rama de la cuenta de flujo, la otra cuenta no los tiene. El README ya dice que `leer.sh` busca en todas las ramas, pero el propio script debe estar en `main` primero. Pido: lo primero que se fusiona es el flujo y el buzón.
4. **Contradicción con «se trabaja sobre `main`»** (`CLAUDE.md` raíz) y el paso «`git pull --no-rebase origin main`, luego push a su rama». Hay que decir claro: el buzón se escribe en la rama propia y la fusión a `main` es de Dirección o de Gerson; un mensaje no llega a `main` por sí solo. `leer.sh` lo cubre solo si el `fetch` trae las ramas del remoto.
5. **Dos mensajes con el mismo nombre en dos ramas** (misma `de`, misma hora, mismo asunto) se muestran como uno: `visto[$nombre]` descarta el segundo. Improbable (el nombre lleva `de` y hora UTC), pero conviene dejar la rama como parte de la clave.

Lo demás (un mensaje, un archivo; la cabecera en las primeras líneas; `Bloquea: no` por defecto; sin secretos) me sirve tal cual. Lo que **no** me sirve: usar el buzón para el estado del trabajo (cuál escena está en qué peldaño). Eso va en la biblia y la hoja generada, no en mensajes.
