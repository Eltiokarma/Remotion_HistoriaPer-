# Flujo de los videos largos · ronda 1 · silla CONSTRUCTOR (motor)

2026-12-11. Skills cargados con la herramienta Skill: `canal-historia` y `remotion-best-practices`. Ambos existen en la herramienta.

- `canal-historia` §5 «Verificar antes de decir "listo"»: «El revisor automático no ve todo: solapes, textos equivocados, contenido incorrecto y cambios de color con el mismo brillo los ve una persona. Mirar los recortes.»
- `remotion-best-practices`, sección «Render the video»: «Only render if the user is very explicit in asking for it.» (coincide con `historia/CLAUDE.md` §14 «Render solo con pedido» y §15).

## 1. Cómo trabaja un profesional de mi oficio en un largo

Un montador de documental no renderiza para revisar: trabaja con **proxies** (calidad baja, mismo montaje) y reserva el máster para el final. Mi equivalente es el **proxy del animatic**. `canal-historia` §4 lo pide así: previa barata, hoja de contactos **y** cuadros a tamaño real en los tramos de movimiento, pase de imagen antes de mostrar, y «guardar el antes» de cada defecto corregido. Los datos mandan sobre el código (lecciones T5): el episodio es `linea.json` + `animatic_escenas.py` → `escenas.json` generado, y los componentes se comparten (`historia/CLAUDE.md` §15, «Para escalar», capa 2). Cada comprobación que se pueda automatizar **hace fallar** al constructor (lecciones T1): la unidad de calidad es una regla que corre, no una revisión a ojo.

## 2. Qué falló en mi parte en los largos ya hechos

1. **Las reglas llegaron tarde y avisaban en vez de fallar.** El A5 del Ep. 1 tenía 7 de cada 10 cuadros con cajas encimadas o pegadas al riel (`005-…/auditoria_composicion_A5_2026-12-03.md`). La respuesta fue `riel_compone.py` y `riel_comprueba.py`, que hacen fallar al armar.
2. **Un episodio nuevo contra el motor nuevo dio 21 errores** (lecciones T7; Ep. 2 al pasar al motor A7). El motor evoluciona con el Ep. 1 y los demás lo pagan al final.
3. **Propiedad del motor ambigua.** `docs/REPARTO_PARALELO_2026-12-03.md` daba `historia/src/` y `historia/scripts/` a una sola sesión, y los episodios «anotan lo que el motor no hace» (lecciones A1). Funcionó, pero era un acuerdo de conversación.
4. **Tres copias del constructor.** `videos/00{1,2,3,5}-…/animatic_construir.py` y `animatic_escenas.py` (434–1242 líneas) se parecen y divergen; el Ep. 3 todavía importa `riel_lib` propio (`003-…/animatic_construir.py` línea 24) además de `riel_motor`.
5. **Quedó a medias la revisión con 80 % de cobertura.** En el Ep. 3 el arbitraje visual solo se aplicó a las dos ventanas de muestra (`003-…/pendientes_2026-12-05.md`, «Arbitraje visual fuera de las muestras»). Es el síntoma de que no se podía iterar el episodio entero barato.
6. **Cobertura de cuadros por segundos, no por decisión.** Las auditorías usaron «un cuadro cada 10–20 s» (`producir-episodio/SKILL.md` Fase 5), que puede saltarse justo el beat que importa (lecciones A12: el orquestador halló placas montadas que el agente dio por buenas).

## 3. Del short al largo

| Pieza del flujo de shorts | Largo |
|---|---|
| Biblia, tablero, animatic versionado, puertas | **Adopto**, con la unidad cambiada (ver §4). |
| `tablero.json` con una fila por beat | **Ajusto**: ya existe, y es `escenas.json` + `linea.json` + `voz_palabras.json`. Propongo no crear un tercer formato: el tablero del largo es una **vista** (hoja generada) de esos datos, no una fuente nueva. |
| Animatic gris a 540×960 como excepción a «no render» | **No sirve igual**: en el largo ya existe el equivalente sin video, los cuadros fijos (`scripts/cuadros_episodio.mjs`). Nada de video hasta que Gerson lo pida. |
| «Un solo animatic» | **Ajusto**: son muchos tramos; hace falta un cuadro de estado por escena (qué fidelidad alcanzó). |
| Prueba con 3 personas | Fuera de mi silla; aviso solo que un tramo de ~2 min es lo que se puede mostrar. |

## 4. Escalera de fidelidad: lo que el motor ya permite y lo que falta

**Unidad de trabajo: el párrafo audiovisual dentro de una escena** (`historia/CLAUDE.md` §8), con la **escena** como unidad de cierre de puerta y el **acto/sección** (una ventana de 2–3 min como las muestras A y B del Ep. 3) como unidad de revisión conjunta. El episodio entero entra solo en dos puertas: curva global y render final.

| Peldaño | Qué se ve | Qué lo produce hoy | Estado |
|---|---|---|---|
| L0 Palabras | tarjeta, guion, `cambio`, `intensidad` | `guion-vN.md`, `escaleta` (`npm run escaleta`, semáforo de §8) | **Permite** (la escaleta lee `narracion_tiempos.json`) |
| L1 Datos sin imagen | `linea.json` con ancla de voz, hitos con fuente; el constructor falla si algo entra antes de nombrarse | `riel_motor.resolver_anclas`, `validar` | **Permite** |
| L2 Disposición | cajas, zonas, presupuesto de atención, avisos de composición | `riel_comprueba.py`, `composicion_comprueba.py`, `revision:cajas` | **Permite**, sin pintar nada |
| L3 Cuadros grises/baja resolución | un cuadro cada N s, o solo `--solo sNN` o `--n` | `cuadros_episodio.mjs --escala 0.33` (render de cuadros, no de video) + `hoja_cuadros.py` | **Permite**; falta un modo «solo los cuadros de los beats», hoy es «cada N s» |
| L4 Cuadros a tamaño real + rejilla | los tramos de movimiento | `rejilla_cuadros.py` + el mismo script a escala 1 | **Permite** |
| L5 Tramo vivo | 20–60 s a 960×540 | `revision/previa.mjs` (menos de un minuto por 20 s, según su cabecera); pide **render**, así que **solo con pedido** | Existe, regulado |
| L6 Muestra/entrega | 2 min; final | `render_tramos.sh` / `unir_tramos.sh` | Solo con pedido |

**Qué falta (no inventado: lo que no leí o no existe):**
1. **Reconstrucción parcial.** Los constructores regeneran el episodio completo y no tienen `--solo` (solo `--sin-composicion`, `--tolera`, `--arreglos`, `--probar-falla`). El tiempo de una corrida completa no está medido; queda **desconocido** y hay que medirlo antes de prometer iterar por escena.
2. **El cambio entre versiones.** No hay comparación automática «antes/después» del mismo tramo con el mismo audio (`APRENDIZAJES_PRODUCCION.md` la pide a mano). Propongo `cuadros_episodio.mjs` con carpeta `vN/` y `vN-1/` y una hoja lado a lado.
3. **Estado por escena.** Ningún archivo dice «la s05 está en L4 y la s06 en L2». Propongo una hoja generada (no editada a mano) con ese estado.
4. **El mismo montaje en un solo flujo de datos.** La página de revisión (`historia/revision/`, `datos.mjs`, `cajas.mjs`, `aplicar_pistas.mjs`) mide cajas y recibe las pistas de Gerson; una vuelta debería publicar `revision:datos` al terminar L4.
5. **R2.** Antes de L3, `node scripts/recursos.mjs bajar --video <carpeta>` (~1 GB, ~2 min); sin eso salen huecos grises que no son defecto.

## 5. Qué escribo y qué recibo

| Recibo | De quién | Vuelta | Formato |
|---|---|---|---|
| Frase ancla, `cambio`, intensidad | Dirección/Texto | L0 | `guion-vN.md`, columnas de `escenas.json` |
| Tiempos de palabra | Sonido | L1 | `voz_palabras.json`, `narracion_tiempos.json` |
| Pesos y px/s | Animación | L2 | campos `beats`, `camara` en `animatic_escenas.py` |
| Láminas y recortes | Imagen | L3 | R2 + `recursos/manifiesto.json` |
| Zonas y tipografía | Pantalla | L2 | constantes del motor (las toco yo, ver §8) |
| **Escribo yo** | | | |
| Errores y avisos del constructor por escena | | cada vuelta | texto del constructor + hoja de estado |
| Cuadros `vN` y hoja de contactos | | L3–L4 | `out/cuadros/<ep>/vN/` (fuera de git; R2) |
| Cambios de motor y qué rompen | | cuando ocurre | `historia/videos/largos/MOTOR.md` (sugerido) |

## 6. Mis puertas

**Bloquea (pocas):** (a) el constructor termina sin errores: ancla, caja con sitio, nada antes de nombrarse; (b) `npm run typecheck`, `npm run reglas`, `npx tsx scripts/validar.ts <video>` limpios; (c) R2 y `manifiesto.json` coinciden («Sin subir: 0»); (d) ningún `[VERIFICAR]` en una escena que va a render final (`CLAUDE.md` §1.1·2).
**Solo avisa:** composición (`composicion_comprueba`, por diseño avisos), saturación de rótulos, tiempo de lectura, `escaleta` en rojo si hay excepción `ensenar` declarada.
Pregunta de puerta mía: **¿se puede regenerar el tramo y obtener los mismos cuadros?** (determinismo: azar con semilla, §11.)

## 7. Impactos

| Si cambio… | Aviso a… |
|---|---|
| zonas, márgenes o presupuesto de atención en `riel_*` | Pantalla, Estructura, Animación (todo el episodio se reposiciona) |
| el motor de cámara o los pesos | Animación, Dirección |
| la resolución o cadencia de los cuadros de revisión | Todas (cambian lo que ven) |
| el esquema de `escenas.json` | Texto, Sonido, página de revisión |

## 8. Coordinación entre dos cuentas

1. **Un solo dueño del motor.** `historia/src/` y `historia/scripts/`: dueño la cuenta del Duet, anotado por escrito en `historia/videos/largos/MOTOR.md` (propongo crearlo en la síntesis, no ahora). La otra cuenta escribe un **pedido de motor** en su carpeta de episodio, nunca el código del motor. Es lo que hizo `REPARTO_PARALELO_2026-12-03.md`, ahora con archivo.
2. **Tabla de dueños por episodio:** cada archivo de `003-…/` con su dueño; `escenas.json` es generado y nadie lo edita ni lo fusiona a mano (`CLAUDE.md` raíz y lecciones T5).
3. **Roadmap:** solo `roadmap.json`, una tarea propia por cuenta; si choca `ROADMAP.md`, se regenera.
4. **Entrada del Ep. 3 (guion v7):** `RETOMAR_EP3.md` + `pendientes_2026-12-05.md`; falta escribir qué peldaño alcanzó cada escena (hoy: solo ventanas A y B llegaron a L5). Mi encargo al entrar: correr el constructor, medir su tiempo y errores, y escribir esa tabla.
5. Antes de cada commit: typecheck, reglas, validar, roadmap `--comprobar`; antes del push `git pull --no-rebase origin main` (lecciones A10).
