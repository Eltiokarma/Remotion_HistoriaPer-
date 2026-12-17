# sh10 · lo aprendido para el flujo (V3, 2026-12-17)

De la reescritura de sh10 con las reglas 1–28 y la orden de Karma del 17-dic (sin audio, sin gastar en Higgsfield). Formato de
`LECCIONES_SHORTS.md`: qué pasó → qué se aprendió → regla propuesta. **No se editaron** `FLUJO_SHORTS.md`, `LECCIONES_SHORTS.md`,
el roadmap ni `registro.ts`/`Root.tsx` (hay otras 9 sesiones en paralelo). Lo que aquí se propone para el flujo, lo integra quien
cierre la tanda.

Etiquetas: **medido** (con instrumento y registro), **observado** (lo vio el agente), **inferido**.

## 1. Lecciones

**L1 · Un animatic sin voz necesita el guion escrito en pantalla.**
- **Qué pasó:** sin toma, un animatic de 3:39 es una sucesión de láminas que nadie puede juzgar: no se sabe qué frase va con qué
  imagen (observado en la hoja de contactos).
- **Regla propuesta:** cuando no hay voz, el animatic de revisión lleva una banda con el texto de la frase que sonaría, y el número
  de plano y de frase para anotar (`Animatic10.tsx`, `guion: true`). Una segunda composición sin banda (`sh10-v3-limpio`) queda
  lista para la voz real.

**L2 · Anclar cada entrada a una palabra, no a un segundo.**
- **Qué pasó:** la lección 10 pide un mapa de tiempos desde el primer día. En sh03 se armó después (`retiempo.ts`), para mapear una
  voz vieja a una nueva.
- **Qué se hizo:** `t10.ts` da `W('F23', 'uno')`, el segundo en que empieza la palabra «uno» de la frase F23. Todo plano, rótulo
  o movimiento se ancla así. Hoy los tiempos vienen de un estimado (`v3/estimar_tiempos.py`, 5,8 sílabas/s); mañana, de whisper,
  en el **mismo JSON**. Si el texto cambia y una palabra ancla desaparece, el render falla y dice cuál.
- **Regla propuesta:** el mapa de tiempos de un short es `frases[].palabras[]` desde V1, y los planos se anclan a palabras. Esto
  vuelve verificable «nada en pantalla antes de que la voz lo diga» (regla 18): se lee en el código.

**L3 · El estimado de duración tiene que contar las pausas cortas.**
- **Qué pasó (medido con el script):** contar sílabas a 5,8/s y sumar solo las pausas largas da 3:32. Si se suman también las
  pausas cortas entre frases (0,3–0,6 s) y el aire de las comas, da **3:39**. La V2 decía 3:15 porque no contaba las cortas.
- **Regla propuesta:** el estimado incluye todas las pausas escritas, también las cortas, y 0,15 s por coma. Falta calibrarlo
  contra una toma medida, que en sh10 todavía no existe.

**L4 · La tabla de repeticiones encuentra más de lo que parece.**
- **Qué pasó:** la V2 parecía limpia, pero la tabla dato → voz → pantalla encontró siete repeticiones:
  - «endeudado» tres veces;
  - el rey que pierde, tres veces (la definición de contrabando, «menos el rey», «ni un peso»);
  - la plata, dos veces (la cadena y la denuncia);
  - «escasos precedentes» y «casi nunca le pasaba», que son el mismo dato;
  - «de cada cuatro… uno», dos veces (la cadena y el cierre);
  - «fortuna», dos veces (Quiroz y «buscó aumentar su fortuna»);
  - «Quiroz» dos veces seguidas en el remate.
- **Regla propuesta:** la tabla distingue entre **repetición** (sale) y **retorno con cambio** (queda): «premio» (el que le dio el
  rey → el que él se cobró) y la promesa → respuesta (Madrid). Si no hay cambio de sentido, es repetición.

**L5 · «No compró el cargo» necesita su propio contexto.**
- **Qué pasó:** «no había comprado el cargo» solo se entiende si se sabe que el cargo se compraba, y eso lo cuenta sh03. Eso
  rompe la regla del chisme aparte.
- **Qué se hizo:** F05 da el dato propio, sin nombrar a nadie de otro short: «en la década de mil seiscientos noventa, un virrey del
  Perú pagó por el suyo» (Q p. 71).
- **Regla propuesta:** cuando un short se define por contraste con otro («este no compró»), el término de comparación se cuenta
  dentro del short, con su página.

**L6 · Lo que la fuente no dice de un actor también va en la tabla de actores.**
- **Qué pasó:** de tres actores (las autoridades de Pisco, el asesor y los socios), Quiroz no dice qué ganaba cada uno. La
  tentación es llenar el hueco.
- **Regla propuesta:** la tabla de actores lleva «la fuente no dice» como valor válido. La voz no lo rellena: dice solo lo que hay
  («eran cómplices»).

**L7 · Leer la página entera trae giros que la tarjeta no tenía.**
- **Qué pasó:** el cotejo de la p. 95 trajo un dato que la V0 había dejado afuera. El virrey cobraba por nombrar corregidores
  interinos, y el titular de Pisco, al que reemplazaron, es quien encabeza la denuncia.
- **Regla propuesta:** un dato así no entra solo porque es mejor historia. Se deja en la biblia como opción, con sus riesgos (un
  tercer concepto y un motivo que la fuente no da), y decide Karma.

**L8 · Una entrada propia de Remotion por short evita choques entre sesiones paralelas.**
- **Qué pasó:** `Root.tsx` y `registro.ts` son compartidos, y hay diez sesiones a la vez. El animatic de sh10 tiene su raíz
  (`sh10/indice.ts` → `RaizSh10.tsx`) y su script de cuadros (`v3/cuadros_sh10.mjs`, con el paquete en `out/.paquete-sh10`).
- **Propuesta (cambio compartido, no aplicado):** `scripts/cuadros_short.mjs` podría aceptar `--entrada <archivo>`. Hoy siempre
  empaqueta `src/index.ts`, así que `--paquete sh10` no alcanza para un short que no está en `Root.tsx`. Por eso se copió el
  script con la entrada cambiada.
- **Para fusionar a `main`:** registrar `sh10-v3-animatic` en `Root.tsx` (una línea) o mantener la entrada propia.

**L9 · El elenco no tiene «herederos» ni «nobles».**
- **Qué pasó (observado en la hoja):** los herederos (P37) son el mismo tipo «comerciante» que los denunciantes (P26). Se distinguen
  por la pose y el lugar, no por la silueta, y la regla 18 pide la silueta.
- **Propuesta:** un tipo «familiar» o «noble» en `personajes2` (ropa clara de corte, sin sombrero de copa), para sh10 y los shorts
  que vengan con herederos o séquitos. No se hizo, porque es un cambio de elenco compartido.

**L10 · Las láminas fijas de V2 se vuelven planos con poco trabajo si se exportan sus piezas.**
- **Qué pasó:** las diez láminas de V2 eran monolíticas. Bastó con exportar sus piezas (`Pagare`, `Carta`, `Lugar`, `NaveFrancesa`,
  `Muro`, `preocupado`) para armar los 38 planos con entradas por palabra.
- **Regla propuesta:** una lámina propuesta se escribe ya como piezas más una composición, para que pase a animatic sin
  reescribirse.

**L11 · Chrome puede entregar cuadros a medio pintar, y el render no avisa.**
- **Qué pasó (medido):** en la primera pasada, todo P19 (98,6–104,6 s) salió en mosaico: la franja de arriba, de 380 px,
  repetida hacia abajo, sin las naves ni la banda. El cuadro fijo del mismo segundo salía bien. La causa (inferida, y confirmada
  al arreglarla) es la costa 1:10 m proyectada a 470 px por grado **sin recorte** (`proyeccion(…, false)`): un trazado de miles de
  km que el raster por mosaicos no termina. Con recorte, el mosaico desaparece.
- **Regla propuesta:**
  - un mapa de detalle siempre se proyecta con recorte;
  - antes de mandar un MP4, se pasa un detector de mosaico (`v3/medir_cambios.py` lo trae), porque la hoja de cuadros fijos no lo
    ve: los cuadros fijos se pintan completos.
  - El detector marca también fondos lisos (P02 y P32 dieron falso positivo, revisados a ojo): es un aviso, no un veredicto.

## 2. Mediciones del animatic

Laptop: no aplica. Todo se midió en el contenedor de esta sesión (Linux, Chromium 1243, `--concurrency=4`).

| Qué | Valor | Cómo |
|---|---|---|
| Duración del MP4 | **219,07 s** (3:39), 540 × 960, 30 cps, 4,7 MB | ffprobe |
| Duración estimada en el guion | 219,0 s | `v3/estimar_tiempos.py` |
| Render completo | 12 min 56 s (1.ª pasada) y 11 min 9 s (2.ª) | `time` |
| Planos | 38 (P01–P38), uno por oración o grupo de 2–3 | `Planos10.tsx` |
| Cambios visibles detectados | 331 en 219 s (cuadros cada 0,2 s, umbral 0,3 % de píxeles, banda del guion tapada) | `v3/medir_cambios.py` |
| Cuadros en mosaico | 1.ª pasada: P19 entero (98,6–104,4 s). 2.ª pasada: ninguno real (2,4–3,0 s y 178,0 s son fondo liso, revisados a ojo) | ídem |

**Tramos de más de 3 s sin un cambio sobre el umbral (2.ª pasada):**

| Tramo | Plano | Qué pasa ahí | Veredicto |
|---|---|---|---|
| 190,4–194,8 (4,4 s) | P34 | El camino de vuelta de la apelación, punteado, y el «?» (cambios finos, bajo el umbral), y luego la pausa de 1,0 s | Cambio visible pero chico. Si Karma lo siente quieto, el «?» puede ser más grande |
| 68,2–72,6 (4,4 s) | P13 | La cita a máquina que se escribe (bajo el umbral) y el **respiro de 1,5 s después del puente** (regla 12) | Intencional: es la pausa de lectura sobre la ficha |
| 7,2–11,2 (4,0 s) | P04 | El trazo Lima → Madrid se dibuja (línea fina) hasta «Madrid» | Cambio continuo pero fino. Candidato: la cámara sigue el trazo |
| 59,4–63,0 (3,6 s) | P12 | El trazo de la «salida» hacia el sitial (fino), hasta que el sitial se enciende | Mejorable: que la mano se mueva |
| 168,6–172,0 (3,4 s) | P31 | La barra suya ya en tinta; la coronita entra con «altas» (chica) | Mejorable: que el rótulo entre antes |

Lo que esto **no** mide: si el cambio se entiende, ni la curva de actividad contra la del golpe. El golpe (P30) es un corte duro
al sitial vacío, seguido de 2,8 s quietos (el silencio de 1,6 s), y es la quietud más larga después del cierre. Falta medir la
curva px/s (V2 del flujo, Animación).

**Revisión visual del agente (observado en la hoja de 38 cuadros y en cuadros del MP4):** se corrigieron, antes de la 2.ª pasada,
rótulos cortados en el borde (P07) o tapados por la banda (P18, P25), el subrayado de «tal vez» corrido (P13), la tabla de quién
gana tapada por el virrey (P23) y el séquito, que salía punteado como fantasma (P11). **Sin aprobación de Karma.**
