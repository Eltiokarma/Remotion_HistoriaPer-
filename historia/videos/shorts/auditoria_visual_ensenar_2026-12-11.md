# Auditoría de enseñanza, rigor y color · 9 shorts (2026-12-11)

Etiquetas: **[M]** medido, **[O]** observado en cuadros o `short.json`, **[I]** inferido. Fuente: `bibliografia/quiroz-2013-texto/` (páginas del libro). Subtítulos contra `banco_tomas.json`: sin diferencias salvo cifras en dígitos [M]. Citas entre comillas (Cueto pp. 15 y 23; Quiroz pp. 35, 57, 83–84, 122): todas textuales [M].

## A. Transversales

**T1 · GRAVE · Cifra de arranque inexistente [M].** La pieza `cifra` muestra el valor inicial del conteo como dato.
- sh04, 0–4,2 s: «200 000». Quiroz p. 71 n. 25 solo da 250.000. Arreglo: plano `cifra`, `"de": 250000`.
- sh06, 6,5–8,7 s: «≈ 1,6 M». Cuadro 1.2 (p. 125) da 2,0. Arreglo: `"de": 2.0`.
- Regla del motor: `de` es 0 o igual a `a`.

**T2 · GRAVE · sh01, el gráfico contradice la voz [O+M].** La serie (37–42,8 s) muestra 1,0 y 1,1 % (1900–19) pegados al eje mientras la voz dice «nunca llegó a niveles bajos». Quiroz p. 554: moderada = 1–2 % del PBI, alta = 2,1–3,9, muy alta = 4–6. `Serie` solo admite una `banda {hasta}`. Arreglo en el motor: `bandas:[{desde,hasta,etiqueta}]` con MODERADA/ALTA/MUY ALTA y los puntos de 1900–19 rotulados «MODERADA». Cautela: por presupuesto, 1900–09 (25 %) sería «alta» (A.6, p. 550). Valores graficados = A.4 y A.6 [M].

**T3 · MEDIA · Rojo ilegible como texto [M].** `#b3261e` sobre `#1c1b19`: 2,63:1; sobre el grano medido (~`#343230`): 1,95:1. Texto tachado en rojo: sh05 («VENTA», «FUNDICIÓN OFICIAL»), sh08 («IMPUESTO AL ESTADO»), justo el paso causal clave. Como relleno con texto papel: 5,18:1, bien. Arreglo: tachar con línea roja y texto papel α0,6, o `#e8665c` (5,32:1; 3,94:1 con grano).

**T4 · MEDIA · Texto de procedencia bajo 4,5:1 y a 22–26 px [M].** Papel α0,45 = 3,78:1 (3,34 con grano); α0,5 = 4,35; α0,6 = 5,68 (4,71). Afecta `fuente`, pies y etiquetas de `unidades`. En teléfono quedan en ~8 px. Arreglo: ≥34 px y α≥0,7. Subtítulo aún no dicho (α0,38): 2,8:1 con grano; leve, subir a α0,5.

**T5 · MEDIA · Tarjeta final ilegible [O].** 90–121 caracteres en 1,5 s (60–80 car./s; límite 17). El «minuto» es el único puente al largo. Arreglo: 3 s, solo `titulo` + `minuto`.

**T6 · MEDIA · Subtítulos ocultos en `portada`/`palabra` [O].** `Short.tsx` l. 98–99, «la gráfica ya dice el texto». Falla en sh03 (0–5,86 s): la portada dice «EL QUE DENUNCIÓ EL FRAUDE» y la voz otra frase. Arreglo: `"oculta_subtitulos": false` en el plano 0 de sh03.

**T7 · LEVE · Redundancia.** Subtítulo palabra a palabra + rótulos + voz simultáneos en `cadena`/`camino`. Aceptable en shorts mudos (CLAUDE §10); no repetir verbos completos en el plano.

**T8 · LEVE · Ocre y rojo.** Ocre = dato/clave, 7,5:1 (5,5 con grano): bien. Rojo solo en subrayado, relleno y sellos; fugas solo en sh03 y sh09 (abajo).

## B. Por short

**sh01 · «Ninguna época baja».** Idea: Quiroz midió desde 1820 y no halló época baja; el gancho se responde (28,6 s).
- GRAVE: T2.
- MEDIA, 28,2 s [O]: BAJA (vacía) queda debajo de MUY ALTA y se lee como nivel mayor. Arreglo: BAJA arriba, antes de MODERADA.
- MEDIA, 28,56 s [I]: «0 · ÉPOCAS BAJAS · p. 554» da a Quiroz un conteo; él dice «no se detectaron evidencias» (p. 554). Arreglo: `sub` = «NO SE DETECTARON · p. 554».
- MEDIA, 32,4 s: la cita corta «y a errores de subestimación o sobrestimación» (p. 57); la cautela es doble. Arreglo: citarla entera.
- MEDIA, 5,75–22,5 s: 17 s de contexto antes del dato (63 % del short). Acortar clips `d` y `e`.
- LEVE, 3,4 s: persona con 72 car. en 2,3 s y el nombre no lo dice la voz; quitar la `nota`.

**sh02 · «Los días extra».** Idea: terminó el libro enfermo, murió antes de verlo, «inagotable». Respiro narrativo, sin carga de datos.
- LEVE, 42,48 s: INAGOTABLE entra 0,52 s tras la voz (41,96). Arreglo: `desde: "n:inagotable-0.1"`.
- LEVE: cita p. 35 y voz dicen casi lo mismo a la vez; aceptable como evidencia.
- LEVE: el sujeto del gancho no se nombra hasta 31 s.

**sh03 · «El que denunció el fraude fue el acusado».** Idea con giro, cita exacta pp. 83–84, pregunta final al Ep. 1.
- MEDIA: T6.
- MEDIA, 15,3–24,2 s: «Holgado» sin presentar; cuatro nombres en 24 s. Arreglo: rótulo «EL VIRREY AMAT» salvo que la voz presente a Holgado.
- LEVE, 22,4 s [O]: cuadro rojo «LO ACUSAN DE LOS MISMOS DELITOS» puede leerse como culpa de Ulloa. Arreglo: relleno papel; rojo solo en el subrayado.

**sh04 · «Hasta el cargo de virrey se vendía».**
- GRAVE: T1.
- LEVE, 25,9 s: «premio» (p. 122 ✓) sin traducir en pantalla; añadir «ganancia ilegal del virrey».
- LEVE: los dos `cadena` repiten la lógica; fundir.

**sh05 · «La plata que no pagaba al rey».** El mejor: imagen de la piña a 0,3 s, camino acumulativo, sello QUINTADA a 15,52 s con la voz, cierre «dos veces». Fuentes ✓ pp. 92, 93, 129 n. 2.
- MEDIA: T3 (23,2–30,7 s).
- LEVE: «en forma de cono» viene del DLE, no de Quiroz; está en cotejo. Pie «PIÑA DE PLATA» a ≥34 px (T4).

**sh06 · «Dos millones, dos medidas».** Idea: los mismos 2,0 M son 59 % del gasto y 4 % del PBI (p. 125 ✓: 2,0/3,4/48). Gancho plantea y responde.
- GRAVE: T1.
- MEDIA, 48,8–53,5 s: la cita «provisionalmente, de modo conservador» (p. 122 ✓) es del cuadro 1.1; la voz añade «calculado por lo bajo», glosa propia. Arreglo: voz «lo calcula de modo conservador».
- LEVE, 41,4–48,8 s: la barra de 2,0 contra 48 es invisible; recortar.

**sh07 · «Prometió devolver 100 y recibió 75».** Idea visual y clara. Fuentes ✓ pp. 137–138 y n. 25 (75 de 100, 6 %).
- MEDIA, 32 s [O]: fila de 25 monedas desenfocadas pegada a «LLEGAN 75», parece suciedad. Arreglo: sin caída desenfocada cuando `etiqueta_quitadas` es null.
- MEDIA, 33,7–40,7 s: «ABOGADO DE LA CORONA BRITÁNICA»; Quiroz dice «procurador general de Londres» (n. 25: *Solicitor General*). Arreglo: «PROCURADOR GENERAL · LONDRES».
- LEVE: título de tarjeta con «usura», que el short evita. Cambiar a «El primer préstamo: el bono».
- LEVE, 17,7 s: la moneda va de comprador a Perú con «promete 100»; puede leerse «recibió 100».

**sh08 · «La plata que salía por mar».** Todo ✓ (pp. 141–142, n. 33: diario del 4 de julio de 1825, «esa noche»).
- MEDIA: T3 (IMPUESTO tachado, 7,3–23,7 s).
- LEVE, 39,2 s: «Witt, diario» sin página; poner «Quiroz, p. 142 n. 33».
- LEVE: «SIN PAGAR NADA» entra 0,3 s tras la voz (23,67 s); adelantar.

**sh09 · «El que vendía el guano era el que prestaba».** El más cargado: 7 cifras y dos fracciones de bases distintas (cuarta parte del guano, quinta parte del valor) en 22 s; excede «una cifra por vez» (§8). Clay p. 167 n. 105 ✓.
- GRAVE: T2-tipo. 33,3–35,8 s: «≈ 100 % · LO QUE VALÍAN ESOS PAPELES» antes de que la voz diga «la quinta parte» (35,8 s); además sugiere una caída que Quiroz no describe (da el descuento del momento: ~80 %). Arreglo: empezar en 20 o rotular «LO QUE DECÍAN VALER» → «LO QUE VALÍAN».
- MEDIA, 23,2 s: persona «PRÉSTAMO DE 1848». Quiroz da la fecha de la carta (11 de enero de 1848), no la del préstamo (de 850.000 dólares). Arreglo: «CARTA DE ENERO DE 1848».
- MEDIA, 45,4–52,6 s: casillero ESTADO en rojo (G8): rojo = culpa; Quiroz culpa a funcionarios y consignatarios. Arreglo: relleno papel.
- LEVE: «pesos» con símbolo «$» y la carta habla de dólares.

## C. Conservar
Un plano por idea; camino y sellos (sh05, sh08); unidades 100/75 (sh07); planteo-prueba-sentido-respiro en sh03 y sh06; silencios en sh01–sh03; fuentes con página.
