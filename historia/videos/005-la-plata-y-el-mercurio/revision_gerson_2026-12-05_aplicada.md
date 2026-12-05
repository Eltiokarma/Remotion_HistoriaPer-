# Revisión de Gerson 2026-12-05 · apuntes G3–G13 aplicados (ESC 0 y ESC 1)

Cuadros: `historia/out/ep1-g/antes/` (render anterior) y `historia/out/ep1-g/despues/` (3 s por cuadro, t0001 = 0 s).
Hojas: `out/ep1-g/claves_antes.jpg`, `out/ep1-g/claves_despues.jpg`, `out/ep1-g/q.jpg`.
Voz: la nueva de la ESC 0 (commit 7e9aaf7; s00 = 69,19 s). No se tocaron `guion-v6.md` ni `narracion.json`. Sin commits.
Nota de tiempos: en el «después» s01 empieza en 77,29 s; en el «antes» en 74,35 s, así que el mismo momento cae en otro número de cuadro.

| Nota | Qué hice | Antes → después | Lo que no pude |
|---|---|---|---|
| G3 | La silueta del obrero libre (Vega) mira a la izquierda (`voltea`). | antes/t0018 → despues/t0018 | — |
| G4 | Las tres preguntas van en pantalla negra con letra grande (120 px) y ya no hay acta vacía; el acta de Vega entra después y solo con «qué hizo». Tabla abajo. | antes/t0025 → despues/t0025 y t0026 | Recomiendo cambiar la voz (ver abajo); en pantalla dejé tres porque la voz aún dice tres. |
| G5 | Quitado «23 años» del rótulo; la línea de tiempo lleva iconos pequeños de fecha. | antes/t0031 → despues/t0031 | — |
| G6–G8 | Fondo partido en diagonal: mapa del virreinato con Quito marcado a la izquierda. Medallones alineados en una fila. «Medir…» en placa de tinta negra; «Orden aparte…» transparente con texto negro y borde claro, 3 líneas. Ambos centrados bajo Ulloa y Juan. | antes/t0031 → despues/t0033 | El mapa es el ilustrado existente (costa de Natural Earth, sin fronteras), no un mapa de época. |
| G9 | Rótulos de la línea de tiempo debajo de la línea: Quito 1735, Huancavelica 1758, «1749 · el informe secreto» en segunda fila y legible. El cursor ya no se confunde con ellos. | antes/t0043 → despues/t0043 | — |
| G10 | Discurso: título dentro de la cartela; autores fuera, centrados y ordenados. | antes/t0043 → despues/t0043 | — |
| G11 | Regla nueva. «Empieza el abuso del Perú…» va a pantalla negra con letra grande y no vuelve. Registrada en `DIRECCION_EXPEDIENTE.md` §20 (ítems 14–16, «dictado por Gerson el 2026-12-05») y en `lecciones.md` (P23–P26). | antes/t0039 → despues/t0039 | Dura ≈ 3,6 s (sincronizada con la voz), por encima de los 2–3 s pedidos. |
| G12 | Medallón del virrey alineado con el Discurso; texto «El virrey gobierna en nombre del rey, con los poderosos de aquí» centrado debajo. | despues/t0043 | — |
| G13 | Foto de Quiroz a la derecha; «Texto fundador de la tradición anticorrupción según Quiroz» más arriba, con flecha dorada al Discurso. | despues/t0043 | — |

## Pregunta de ESC 0 con la voz nueva
La pregunta (14,96–19,3 s) sale sobre velo oscuro con el texto nuevo («¿Quién podía parar la corrupción si quienes debían corregirla eran los corruptos?»): despues/t0007. El velo deja ver el mapa muy atenuado; si Gerson la quiere totalmente negra, es subir la opacidad del velo en `animatic_escenas.py`.

## Tabla G4 · ¿responde el episodio a las tres preguntas?
Revisé la voz de s02–s10 (`narracion_tiempos.json`) y las actas.

| Pregunta | Dónde se responde | Cobertura |
|---|---|---|
| ¿Qué hizo? | Actas de Castelldosrius, Ulloa, Amat y Vega (campo «qué hizo»); la voz lo dice de casi todos | Buena |
| ¿A quién perjudicó? | En ningún campo de acta; solo aparece de pasada en la voz | Mala |
| ¿Qué le pasó? | Sellos y voz: Castelldosrius (separado, murió), Ulloa (ACUSADO), Alasta (preso), Túpac Amaru (apresado y ejecutado), Guirior (absuelto), Amat (SIN PENA REGISTRADA), Pezuela (depuesto), tres empleados de la mina (presos, sin bienes), veedores (soltados) | Media: faltan Vega, Holgado, Escobedo, caciques, curas, jueces y Beranger |

Conclusión: la coherencia falla. «¿A quién perjudicó?» no tiene respuesta sistemática y «¿Qué le pasó?» la tiene solo para unos diez personajes.
Recomendación: reformular a «¿Qué hizo? ¿Qué le pasó?» (o quitar la del medio). En pantalla es una línea: la lista `PREGUNTAS_EXPEDIENTE` en `animatic_escenas.py`. La voz habría que cambiarla igual (propuesta para el coordinador, no aplicada).

## Verificación
- `npm run typecheck`: sin errores. `npm run reglas`: 179 archivos sin violaciones.
- Cambios de motor opt-in (`rielCuadro.abajo`, `poligono`, `halo`, rama de contraste con halo): el Ep. 3 no cambia con ellos. Su `escenas.json` regenerado difiere del confirmado, pero es idéntico con y sin mis cambios (el confirmado está desactualizado respecto a su constructor); lo dejé como estaba.
- `escenas.json` del Ep. 1 fuera de s00–s01 solo cambia en `derivaFase`, el texto de la ficha PREG y el alto/y de ACTA_VEGA (efecto de la voz nueva y de G4).

## Pendiente / a decidir
- `pregunta_central` en `animatic_construir.py` y `escenas.json` conserva la redacción antigua.
- Voz de ESC 8: «pararlo» debería ser «pararla».
- La placa de Felipe V se atenúa por el presupuesto de «más de 4 carteles» (comportamiento previo).
- Reformulación de G4 y su cambio de voz (arriba).

## Estado de la revisión
G3, G5–G10, G12 y G13 aplicados y verificados en cuadros. G4 y G11 aplicados con las salvedades indicadas. G1 y G2 (guion) quedan a cargo de otro agente.
