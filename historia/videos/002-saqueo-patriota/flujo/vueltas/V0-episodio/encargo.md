# Encargo · V0-episodio (Ep. 2 «Saqueo patriota»), V0 de diagnóstico

<!-- Escrito por Dirección el 2026-12-11. Plantilla: historia/videos/largos/plantilla/encargo.md -->

**Por qué una V0 de diagnóstico.** Gerson pidió (2026-12-11) auditar el Ep. 2 con el flujo de los largos, entrando como entra el
Ep. 3 (`FLUJO_LARGOS.md` §12): no se reinicia nada. Se reconstruye la biblia desde lo que ya existe y cada pendiente se asigna a la
vuelta que lo resuelve. **La v7 no se toca.** Lo que haga falta en el guion va a una `guion-v8.md`, que escribe Dirección con
lo que decida de las propuestas de las sillas. Esa v8 la coteja después **otra pasada** del Escribano.

**Excepción declarada:** `FLUJO_LARGOS.md` dice que se aplica «desde el Ep. 3». El Ep. 2 entra por pedido expreso de Gerson.

- **Unidad:** el episodio entero (s00–s09).
- **Fidelidad:** palabras, más las medidas de lo que ya existe (voz v7b, animatic A7 con la música v4, cuadros).
- **Producen:** las diez sillas. **Revisa y decide:** Dirección.
- **Pregunta de puerta:** ¿cabe el episodio en una frase de cambio? ¿Pasa la prueba de fuego (`direccion-historia` §7)? ¿La
  pregunta suena antes de los 15 s y se paga tarde? ¿La curva sube y baja con el golpe en su lugar? ¿Tiene cada acto su tarjeta y
  su cierre? ¿Están los hechos con página?
- **Bloqueos que se aplican** (FLUJO §6, V0): Dirección (contradice una decisión escrita de Gerson; el planteo no se entiende sin
  contexto); Escribano (dato o cita sin fuente; término o referente roto); Texto (acto sin ángulo ni cierre; giro sin página);
  Enseñar (concepto usado antes de presentarse; término con dos sentidos); Plataforma (título o miniatura que prometen lo que el
  episodio no paga); Constructor (el constructor termina con errores; fallan `typecheck`, `reglas` o `validar`; R2 y el
  manifiesto no coinciden).

## Estado de partida (lo que encontró Dirección)

- **Guion vigente:** `guion-v7.md`, editado en su lugar el 2026-12-05 (commit `f2030151`, «v7b»: las tres preguntas en s02, la
  sospecha de La Fuente, «Hubo excepciones, pero pocas», el eco de la pregunta en s09, Castilla firma la ley de 1850 y Echenique
  con voz). Se toma como v7 tal cual está en `main`.
- **Voz:** todas las escenas grabadas (v6 en Higgsfield el 3-dic; s00 y s04 regrabadas con la v7 el 4-dic; s02, s08 y s09 el
  5-dic). Notas: `voz_higgsfield_v6_2026-12-03.md`, `voz_higgsfield_v7_2026-12-04.md`.
- **Animatic:** el motor Riel (`animatic_escenas.py` → `animatic_construir.py` → `escenas.json`), música v4 montada
  (`musica_v4_2026-12-05.md`), rutina de composición del 5-dic (`auditoria_composicion_2026-12-05.md`). En el roadmap,
  `e2-vista-m4` está hecha: una vista previa a 720p con la música v4.
- **Auditorías abiertas:** `auditoria_nivel_guion_2026-12-05.md` (30 hallazgos; parte se aplicó en `f2030151`),
  `auditoria_composicion_2026-12-05.md`, `auditoria_carteles_*_2026-12-04.md`, `salto_cortes_2026-12-04.md`.
- **Las notas de Gerson** de la página de revisión **no se pudieron leer** desde esta sesión (`db_query` responde «not found»).
  Las decisiones de Gerson que valen son las escritas en el repo.

## Contrato de archivos (un archivo, un dueño)

Todo en `historia/videos/002-saqueo-patriota/flujo/vueltas/V0-episodio/`:

1. `notas_<silla>.md`, con la plantilla `historia/videos/largos/plantilla/notas_silla.md`. **En la cabecera, una frase textual
   del skill con su sección**, copiada del `SKILL.md` del disco (Dirección la comprueba con `grep -F`). Cada nota: dónde
   (`sNN.pK` o segundo), qué pasa → qué propones, a quién afecta, prioridad (verdad > emoción > historia > ritmo > imagen >
   adorno), si bloquea (con la regla) y si es **medido, observado o sin ver**. **Y la vuelta que lo resuelve** (V0 = texto y
   biblia; V1 = tira; V2/V3 = acto; V4 = episodio; V5 = acabado).
2. `biblia_<silla>.md`: el apartado de la biblia que te toca (`historia/videos/largos/plantilla/biblia.md`), ya escrito para pegar.
3. `tablero_<silla>.json`: tu columna, `{"columna": "<col>", "filas": {"s00.p1": {...}, ...}}`, con las claves de la plantilla
   del tablero (`historia/videos/largos/plantilla/tablero.json`). Los ids son los de `flujo/tablero.json` (una fila por párrafo de
   la voz de `guion-v7.md`; 63 filas). No edites `flujo/tablero.json`: lo junta Dirección. Llena las filas que puedas
   sostener; una fila sin dato se omite.

**No toques:** `guion-v7.md`, ni ningún archivo fuera de tu propia carpeta de entregas (salvo Constructor, ver su encargo),
`roadmap/`, `historia/src/`, `historia/scripts/`. Sin commits, sin `recursos:subir`, sin generar imágenes, voz ni música, sin
render de video. Sin hablar de créditos.

## Sillas (todas en paralelo)

| Silla | Skill (leer `SKILL.md` con Read si la herramienta Skill no lo muestra) | Entrega, además de notas/biblia/tablero |
|---|---|---|
| Escribano | `.claude/skills/escribidor-escribano` (+ `redaccion-y-edicion-periodistica`) | Registro de hechos de la v7 con página y estado; diff de la v7 contra la última versión con fe; frases aprobadas por Gerson; qué tomas de voz ya no coinciden con el texto |
| Texto | `.claude/skills/taller-de-mairena` | Tarjetas retroactivas (episodio y actos) y las cuatro pruebas del taller sobre las escenas débiles; `propuesta_v8.md` (tabla de cambios de frase, con página) |
| Enseñar | `.claude/skills/multimedia-learning` | Mapa de conceptos, cadena, pregunta de transferencia; hallazgos de enseñar convertidos en filas |
| Plataforma | `.claude/skills/experto-youtube` | Ficha de promesa: 10 títulos → 3, 3 miniaturas en palabras, predicción escrita, mapa de bucles |
| Estructura | `.claude/skills/estructura-visual-motion` | Curva declarada contra `escenas.json`; constantes, progresiones, lo reservado, color script por acto |
| Animación | `.claude/skills/diseno-y-animacion` | Qué se anima y qué se congela; escena clímax; excepción de movimiento; presupuesto de carteles |
| Pantalla | `.claude/skills/teoria-del-color` (+ `alineacion-visual`, `skill-tipografico` si están) | Paleta con pares de contraste calculados; reparto del rojo; ficha de subtítulos; contradicciones de pantalla abiertas |
| Sonido | `.claude/skills/audiovision` + `audiovision-2` | Estados de música por escena, dónde calla la voz, presupuesto de golpes; qué escenas regrabar si cambia el texto; estado de la voz |
| Imagen | `.claude/skills/arte-generativo-svg` + `arte-vectorial` | Qué existe, qué falta y qué se rehace contra la v7, R2 y el manifiesto, escena por escena |
| Constructor | `historia/.claude/skills/canal-historia` (+ `remotion-best-practices`) | Bajar de R2, correr el constructor **sin render**, medir tiempo y errores, peldaño por escena; `pieza.md` |
