# Ficha de video · s04, la calle de Lima en un minuto (para aprobar por Gerson)

Punto 8 de la revisión del 2026-12-09. Es el rehecho, con Happy Wan, del clip provisional hecho con Seedance 2.5
(`imagenes/higgsfield/s04/lima-1955-2000.mp4`). Regla de la ficha: skill `producir-episodio`, Fase 3. **No se genera nada
hasta que Gerson la apruebe en su conversación.**

| Plano (escena y segundos) | Modelo | Resolución | Segundos | Costo cotizado |
|---|---|---|---|---|
| s04, franja «economía y sociedad · lento», 0,0–56,0 s de la escena | Happy Wan (`happy_wan`), sin audio | 1080p, 16:9 | 45 (un solo clip) | 180 créditos (`estimate_video_cost`, 2026-12-09) |

**Por qué un solo clip de 45 s y no dos.** El plano dura 56 s y Happy Wan llega a 45 s. Se pide entero, en un solo trabajo, y
la Mesa lo pasa a `ritmo` 0,8: 45 / 0,8 = 56,25 s. Ya se probó con el clip anterior, a 0,5. Así no hay ninguna unión ni costura,
y el paso de la gente y de los autos queda un 20 % más lento, que es lo que pide la franja («lento»). La alternativa sería
45 s más una extensión de unos 11 s con `video_extend`. Costaría unos 44 créditos más (inferido de la tarifa de 4 por segundo
a 1080p; no se puede cotizar sin el primer clip) y agrega un tramo que se pega. No se recomienda.

**Cuadros.**
- Inicial: `s04/lima-1955.png` (trabajo `8331bc21-6511-4d49-bc68-e3374c224599`).
- Final: `v9/lima-2000.png` (`3822837f-f221-4db1-ba71-ae04c0b0f064`).

Los estados intermedios (1968, 1980 y 1992) no entran como imagen, porque Happy Wan no combina cuadro inicial y final con
`image_references`. Van descritos en el pedido, con sus segundos.

**Pedido** (el mismo que se cotizó, completado con los estados):

> Locked-off static camera, no zoom, no pan, no cut, no dissolve, nothing ever becomes transparent: one continuous 45-second
> shot of the same colonial street in Lima with the cathedral at the end, in engraved ink and sepia watercolor illustration
> style. Time passes slowly and evenly, from the mid-1950s to the year 2000, and every change happens physically and
> gradually. 0–10 s: mid-1950s; the cream-and-green streetcar drives slowly away toward the cathedral and out of sight,
> rounded 1950s American sedans drive away, people in hats and 1950s dresses walk calmly out of frame. 10–20 s: late 1960s; a
> Volkswagen Beetle, a finned sedan and a two-tone city bus arrive from the far end; wooden poles and cables appear one by
> one; people in 1960s clothes walk in. 20–30 s: around 1980; boxy Japanese sedans; the paint fades and plaster peels patch
> by patch; metal shutters slide down one at a time. 30–38 s: early 1990s crisis; street vendors arrive one by one on the
> left sidewalk with blue tarps, carts and blankets; a white minibus, an old Beetle and a small yellow taxi drive slowly far
> away. 38–45 s: the vendors pack up and leave; the facades are repainted wall by wall in yellow, blue, terracotta and green;
> a small red hatchback and a beige station wagon arrive and park. No vehicle ever crosses in the foreground or covers the
> view. People are small, without recognizable faces, and stay solid. The buildings, balconies and cathedral never move or
> deform. No readable text, no logos.

**Después, sin generar.** Se revisa con hojas de cuadros a 2–3 por segundo (`ESTILO_VIDEO.md` §2). Se corrige el color con un
solo grado medido en la banda visible (60–92 % del alto). Se reemplaza el clip provisional con `ritmo` 0,8 y se quita la
«nube» del 5,6–7,3 s, que solo tapaba la disolvencia de Seedance. Si el resultado no sirve, se informa y se para: la ficha es el
tope.
