# Segunda revisión de la V0 del Ep. 2 contra el manual de largos actualizado (2026-12-12)

Pedido de Gerson, 2026-12-12: «Antes de renderizar, quiero que revises si seguimos bien los pasos que decía el manual para videos
largos. Creo que ha habido un error con el manual para videos cortos y se han actualizado ambos manuales.»

**Qué cambió en el manual.** La V0 se hizo el 11-dic con el `FLUJO_LARGOS.md` del PR #12. Ese mismo día a las 22:52 entraron a
`main` tres commits (`6223717e`, `26cad2d1` y `fbf84d69`; aviso en el buzón `2026-12-11_2252_flujo-a-largos_…`). Vienen del sh03
de los shorts, que salió como diapositivas porque la silla de Animación solo medía y nadie comprobó que cargara su skill. Son
tres cambios:

1. **El ritmo visual.** Mientras habla la voz, algo cambia en pantalla cada 3 s como máximo, salvo en las quietudes declaradas.
   Además, en V2 y V3 Animación escribe un **plan de animación** por acto antes de que el Constructor monte: sin plan, no se
   monta.
2. **El render de revisión del movimiento.** Es el acto a 960 × 540 en su puerta (V2 y V3) y solo se hace con el pedido
   permanente de Gerson (§11, punto 3). Las hojas sirven para la composición, no para el movimiento.
3. **Tres skills en el repo:** `alineacion-visual`, `skill-tipografico` y `design-interface-animation`. Animación tiene ahora
   apoyo obligatorio.

La rama ya tiene el manual nuevo: `main` se fusionó en `365a6d2f`.

## Paso por paso

| Paso del manual | ¿Se hizo? | Evidencia o corrección |
|---|---|---|
| §9.1 Cada silla carga su skill y cita una frase textual; Dirección la comprueba con `grep -F` | Sí, en las 10 sillas y el cotejo. **Falló el apoyo de Animación**: `design-interface-animation` no se cargó porque entonces no estaba en el repo | **Corregido:** Animación lo cargó en la adenda. Frase: «Lo que no viste moverse se reporta como «no visto en movimiento», y su diagnóstico es hipótesis.» |
| §9.1 Pantalla con `alineacion-visual` y `skill-tipografico` | Sí, los dos cargados como plugins de esta cuenta | `notas_pantalla.md`, cabecera |
| V0 · Animación: qué se anima, qué se congela, la escena clímax **y las quietudes declaradas** | Se hicieron las tres primeras; **faltaban las quietudes** | **Corregido:** adenda en `notas_animacion.md` y línea en `biblia_animacion.md` |
| V0 · Escribano: registro de hechos, el diff contra la última versión con fe y **fe por acto con acta** | El registro y el diff sí. La fe estaba **por escena**, no por acto, y el cotejo de la v8 cubría solo las frases nuevas | **Corregido:** `acta_fe_v8_2026-12-12.md` da fe de los cinco actos (0 altas, 0 medias). La plata piña quedó cerrada (Q, pp. 84, 92, 129, 141 y 142) |
| V0 · Texto, Enseñar, Plataforma, Estructura, Pantalla, Sonido, Imagen y Constructor | Sí | Sus `notas_` y `biblia_` |
| V0 · Plataforma: la prueba de promesa con 3 personas | **No** | Depende de Gerson, que consigue las personas (§11, punto 4) |
| V0 · El Constructor corre **sin render** | Sí | `pieza.md` y `notas_constructor.md` |
| §12 · Sonido marca qué escenas se regraban y crea la tarea en el roadmap | Las escenas sí; **faltaba la tarea** | **Corregido:** `e2-v8-regrabar` en `roadmap/roadmap.json` |
| §12 · Puerta V0 → Gerson en un solo mensaje | Sí | Gerson aprobó la v8 el 2026-12-12 |
| §9.4 Los agentes no hacen commits ni tocan el roadmap o R2 | Sí | Todos los commits son de Dirección |
| §9.6 Render solo con pedido | Sí: en la V0 no se renderizó nada | — |
| §9.9 Las pruebas en verde antes de cada commit | Se corrieron una vez (el Constructor) y otra hoy | Hoy: typecheck ✓, reglas ✓, validar ✓ y el roadmap ✓ |
| §9.9 `git pull --no-rebase origin main` antes de cada push | **No** se hizo en los pushes del 11-dic | Desde hoy, sí. Así entró el manual nuevo |
| §8 El Ep. 2 no es de la cuenta `largos` | Excepción declarada en la biblia por pedido de Gerson | Aviso en el buzón `2026-12-11_1905_largos-a-flujo_v0-ep2.md` |

## Lo que dice el ritmo visual del Ep. 2 tal como está montado

Medido sobre `escenas.json` con los segundos de la voz v7, **no visto** (`huecos_sin_evento.py`, que hizo Animación y corrige mi
primera medida, que mezclaba el reloj de la toma con el de la escena):

- **65 huecos de más de 3 s** sin un cambio en pantalla mientras habla la voz. Suman 296 s de 917 s de voz, el 32 %. **11**
  pasan de 6 s.
- 12 son quietudes que se declaran (10 de sentido del párrafo, 1 de palabra clave y 1 de respiro). **52 se llenan en el plan
  de animación** y 1 es mixto.
- Por acto, según la biblia:

| Acto | Escenas | Huecos de más de 3 s | De más de 6 s |
|---|---|---|---|
| 1 | s00–s01 | 10 | 3 |
| 2 | s02–s03 | 13 | 2 |
| 3 | s04–s05 | 12 | 3 |
| 4 | s06–s07 | 7 | 0 |
| 5 | s08–s09 | 23 | 3 |

  Animación agrupó los actos de otra manera (A1 = s00–s03 …). Manda la biblia, que tiene cinco actos.

Es el mismo problema que el sh03, en menor grado. El montaje actual se hizo sin plan de animación, así que **no pasaría la puerta
de V2 tal cual**. La mayoría se arregla moviendo a su palabra un evento que ya existe o partiendo un rótulo de dos líneas en dos.
Hacen falta pocas piezas nuevas.

## Antes de renderizar

Según el manual, **todavía no toca renderizar**. El orden es:

1. **V1 · tira:** cuadros en grises, sin render.
2. **V2 · acto piloto.** Pasos:
   1. Regrabar la voz del acto, que ya tiene fe.
   2. **Animación escribe `plan_animacion.md`** sobre esa voz.
   3. El Constructor monta desde el plan.
   4. Spotting de la música.
   5. **El render de revisión a 960 × 540**, solo si Gerson da el pedido permanente de §11, punto 3.
   6. La revisión conjunta y la prueba con 3 personas.
3. V3 por acto y V4 con el episodio entero. El render final va al final y con su propio pedido.

La vista m4 que ya existe (6-dic) es de la voz v7 y del montaje sin plan: no sirve como render de revisión de la v8.
