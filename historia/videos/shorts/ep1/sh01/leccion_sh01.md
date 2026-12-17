# sh01 · lo que aprendí para el flujo (2026-12-17)

Del paso de sh01 de la tarjeta V0 a guion, planos y animatic sin voz, con las reglas 1–28 y la lista corta de
`LECCIONES_SHORTS.md`. Formato: qué pasó → qué se aprendió → propuesta. **No edité `FLUJO_SHORTS.md`,
`LECCIONES_SHORTS.md`, `roadmap/roadmap.json`, `registro.ts` ni `Root.tsx`** (hay sesiones en paralelo): lo que es compartido
queda aquí como propuesta, para que lo aplique quien integre.

## Lo del guion

**L1 · Las duraciones de `SERIE_V0.md` ya no valen.**
- Qué pasó: la tarjeta aprobada pedía 55–70 s; con el puente dicho (regla 2), sobreexplicar (3) y la cadena completa (4), el
  guion da ~2:30 a 5,8 sílabas/s.
- Qué se aprendió: las duraciones de V0 se estimaron antes de la regla de la chicha. Cada short de la serie va a salir más o
  menos el doble.
- Propuesta (compartida): en `SERIE_V0.md`, marcar las duraciones de las 8 tarjetas como «previas a la regla de la chicha» y
  estimarlas de nuevo con `estimar_tiempos.py` cuando cada short tenga guion.

**L2 · Un gancho aprobado puede ser un inventario.**
- Qué pasó: el gancho V0 («Huancavelica, 1758. Un marino del rey, Antonio de Ulloa, llega a gobernar la mina de mercurio, y el
  que se va no le entrega las cuentas.») mete lugar, año, persona, cargo, mina y conflicto en 25 palabras: la regla 25 lo
  prohíbe.
- Se partió en tres frases sin cambiar ningún dato, y se antepuso «Virreinato del Perú» (regla 1).
- Propuesta: las tarjetas V0 de los otros shorts de Ulloa (sh02, sh06) tienen la misma forma; revisarlas con la regla 25
  antes de escribir el guion.

**L3 · La tabla de actores encuentra los huecos de la fuente, no solo los del guion.**
- Qué pasó: al llenar «qué paga, qué cobra, qué gana», tres casillas quedaron sin dato: el sueldo legal del gobernador, quiénes
  eran «las más altas autoridades» y quién entregaba las barras. Quiroz no lo dice.
- Qué se aprendió: el hueco se declara en la tabla y decide la imagen. Como no se sabe quién entregaba, las barras suben desde
  la mina (el lugar) y no desde la mano de Vega; las autoridades son siluetas sin insignia.
- Propuesta (compartida, para `LECCIONES_SHORTS.md`, lista corta n.º 2): agregar «y lo que la fuente no dice, en blanco: decide
  qué no se dibuja».

**L4 · La cadena de atribución cansa si se repite.**
- Qué pasó: casi todo lo de Vega es «según Ulloa» (Quiroz resume su Relación de gobierno). Dicho en cada frase, suena a
  muletilla; omitido, la regla 6 se rompe.
- Solución: un solo marco al entrar («Ulloa escribió lo que escondía ese desorden…»), un «según el mismo Ulloa» en la cifra y un
  «según Ulloa» en el giro. En pantalla, «según Ulloa» subrayado en rojo junto a la cifra.
- Propuesta: marca `[Q→X]` en las biblias para lo que el historiador cuenta de boca de otro (aquí, `[Q→Ulloa]`), distinta de
  `[Q]`.

**L5 · «Plata» tiene dos sentidos en este episodio.**
- Qué pasó: en Perú, «plata» es dinero, y este short habla del metal. «Manejaba la plata que el tesoro adelantaba» confundía
  la barra con el pago.
- Regla que propongo para el Ep. 1 («La plata y el mercurio»): «plata» solo para el metal; para el dinero, «dinero» o «pesos».

**L6 · El final de la regla 23 pide a los dos personajes.**
- Qué pasó: la tarjeta cerraba solo en Ulloa (rechazó y prohibió). La regla 23 pide lo que les pasó a los personajes, y Vega
  quedaba suelto.
- Se agregó «¿Y alguna vez castigaron a Vega…?» con una respuesta atribuida («el historiador… no registra ningún juicio contra
  él»), porque la fuente no permite decir «nunca lo castigaron». Queda [VERIFICAR] en Whitaker, Molina Martínez y Pearce, que
  Quiroz cita y que no están en `bibliografia/`.
- Propuesta: cuando el remate humano es una ausencia en la fuente, se atribuye la ausencia («no registra») y no se convierte en
  hecho («impune»).

**L7 · La regla 19 necesita una aclaración.**
- Qué pasó: `historia/CLAUDE.md` §5 pide escribir cada dato clave en pantalla cuando la voz lo dice; la regla 19 dice que nada se
  dice dos veces. Al hacer la tabla no estaba claro si «la voz dice 30 000 y la pantalla escribe 30 000» es una repetición.
- Cómo lo resolví (`guion.md` §4): es repetición si la voz lo dice dos veces, o si la voz dice lo que la pantalla ya mostró
  antes. Escribirlo a la vez que se dice no lo es. Y la imagen tampoco escribe lo que ya es imagen (la grilla de 150 va sin el
  número).
- Propuesta (compartida, `FLUJO_SHORTS.md` regla 19): agregar esa frase.

## Lo de la imagen

**L8 · El mapa del virreinato cambia con el año.**
- Qué pasó: `sh03v3/MapaVirreinato.tsx` pinta 1696 (con Panamá, Colombia y Ecuador); en 1758 eso ya era Nueva Granada.
- Hice `sh01/Mapa1758.tsx` aparte para no tocar el de sh03. El año 1739 queda [VERIFICAR]: la bibliografía del repo solo dice
  «en el siglo XVIII» (Contreras y Cueto 2007).
- Propuesta (compartida): un solo `MapaVirreinato` con el año como prop (1696, 1739+, 1776+), con la fuente de cada cambio de
  frontera en una tabla; y agregar a `bibliografia/` una ficha con las fechas de Nueva Granada (1717/1739) y del Río de la Plata
  (1776).

**L9 · Personas reales sin retrato: silueta, siempre igual.**
- Qué pasó: el elenco de sh03 tiene cara para todos. Ulloa (retrato póstumo con licencia por verificar) y Vega (sin retrato) no
  pueden llevar una cara inventada.
- Hice `Silueta` en `sh01/comun.tsx`: el mismo `Personaje2` en `silueta`, con un marco de «retrato pendiente de licencia» para
  quien tiene un retrato candidato.
- Propuesta (compartida): llevar `Silueta` a `personajes2/` para que los otros shorts de Ulloa (sh02, sh06) usen la misma.

**L10 · La franja de guía tapa el tercio de abajo.**
- Qué pasó: sin voz, el animatic lleva abajo una franja con la frase que corre (para que Karma lo revise en silencio). Cuatro
  rótulos quedaron debajo y hubo que subirlos.
- Regla práctica: nada importante por debajo de y = 1760 (de 1920): es la zona de la guía ahora y de los subtítulos después.

**L11 · Planear en segundos estimados y pasar a la voz con un mapa por frase.**
- Qué hice: todos los planos están escritos en los segundos de `tiempos.json`. `tiempos.ts` lleva cada segundo real al segundo
  estimado por frase y por pausa; cuando llegue la voz, se llenan 25 filas (inicio y fin de cada frase) y nada más.
- Diferencia con sh03: allá `retiempo.ts` se armó después de la voz; aquí está desde el primer cuadro (lección corta n.º 10).
- Propuesta: usar este esquema (frases.json → `estimar_tiempos.py` → `tiempos.ts`) como plantilla de los próximos shorts.

## Lo técnico

**L12 · `cuadros_short.mjs` no sirve para un short con entrada propia.**
- Qué pasó: empaqueta siempre `src/index.ts`, y la consigna era no tocar `Root.tsx` ni `registro.ts`. Hice `sh01/cuadros.mjs`
  (la misma lógica, con `src/shorts/animatic/sh01/entrada.tsx` y el paquete en `out/.paquete-sh01`).
- Propuesta (compartida): agregar `--entrada <archivo>` a `scripts/cuadros_short.mjs`; con eso, mi script sobra. Y registrar
  `sh01-animatic` en `Root.tsx` cuando se integre a `main`.

**L13 · En la nube, Remotion no puede bajar su navegador.**
- Qué pasó: `openBrowser` intenta bajar Chrome Headless Shell de remotion.media y falla (ENOTFOUND).
- Solución: `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
  para los scripts y `--browser-executable=$REMOTION_BROWSER` para `npx remotion render`.
- Propuesta: anotarlo en `historia/.claude/skills/canal-historia/` (trampas ya encontradas).

## Lo que queda para Karma

- Leer `guion.md` V1b (~2:02; el texto se aprueba antes de generar la voz: regla 17) y lo que salió en el recorte (§6).
- Ver el animatic sin voz (`historia/out/sh01_animatic_v1b.mp4`, 540 × 960, fuera de git) con la franja de guía.
- Decidir si se gastan créditos de Higgsfield en 3 cuadros de estilo para la V3 (se cotiza antes).

## Medido en esta sesión

- Render del animatic: 149,8 s de video a 540 × 960, **2 min 54 s** de reloj con 4 hilos (`--concurrency=4`), 3,4 MB, sin audio.
- Tiempo humano y de agente: no medidos (`null`).

## Lo flojo del animatic (para la vuelta siguiente)

- **El golpe no es todavía el cuadro más fuerte** (D6): las barras pasan por encima de la vara, pero en grises no es el cuadro
  más oscuro ni el más grande (puerta de V1). Falta la auditoría con `estructura-visual-motion` y `alineacion-visual`, que no
  se corrió en esta sesión.
- Las manos de B12, la gota de B3 y la mesa del juez de C4 son marcadores, no dibujo terminado.
- Las siluetas del elenco son de cuerpo largo (ropa hasta y = 900): en los planos de grupo (D2, D6) quedan delgadas; probar
  medio cuerpo cortado por el borde.
- Sin música ni efectos (Karma, 17-dic: nada de audio en esta vuelta).

## V1b · recorte a ~2:00 y gráficos al nivel de sh03 (2026-12-17)

Pedidos de Karma: «Recorta a dos minutos» y «mejora la animación, es muy básica, mejores gráficos, como en el video que está
más avanzado» (sh03, V4e «pulido»).

**L14 · Recortar sin romper la cadena: sacar de la voz lo que la pantalla ya escribe.**
- Qué pasó: de 760 a 603 sílabas (~2:30 → ~2:02) sin quitar ningún eslabón rey → mina → gobernador → cuentas → Vega → arriba.
  Lo primero que salió fue lo que se podía escribir en vez de decir (3 600 m, «monopolio», 4 pesos a la semana); después, lo
  que abría otra historia (el cohecho en la justicia, las partidas de cartas, los adelantos).
- Regla: antes de recortar, marcar en la tabla de repeticiones qué datos ya tienen rótulo; esos se pueden ir de la voz sin
  perderse.

**L15 · Al recortar, el tramo largo de voz puede aparecer donde antes no estaba.**
- Qué pasó: al sacar frases cortas con pausa, el tramo 47–77 s quedó en 30 s sin una pausa de 1 s (máximo 25, §8 de
  `historia/CLAUDE.md`). Se arregló subiendo a 1,0 s la pausa tras la cifra de los 30 000.
- Regla: después de cada recorte, recalcular los tramos con `estimar_tiempos.py`, no solo el total.
- Costo: correr 0,2 s todos los tiempos de los planos posteriores. Con los planos escritos en segundos estimados, fue un
  reemplazo mecánico (46 números) porque ninguna coordenada del código lleva decimales.

**L16 · Personas reales sin cara inventada, pero con cuerpo del elenco (`sinRostro`).**
- Qué pasó: la silueta plana de la V1 se veía pobre al lado de las figuras de sh03. La V1b usa el mismo cuerpo del elenco
  (`castelfuerte` para Ulloa, `funcionario` para Vega, `virrey` para las autoridades), sin las piezas `cara` y `bigote`, con una
  sombra de tinta sobre la cabeza. Se lee como persona y no inventa un rostro.
- Propuesta (compartida, para `LECCIONES_SHORTS.md`): llevar `sinRostro` a `personajes2` como opción de `figura2`, para que
  todos los shorts lo usen igual.
- Cautela: el traje de `castelfuerte` es el de un virrey de 1724–1736; para Ulloa (marino) es un préstamo de vestuario. Si se
  verifica el óleo de Commons, el retrato va aparte, con su pie.

**L17 · Reusar el «pulido» de sh03 sin tocar sh03.**
- Qué pasó: `VarianteSh03.Provider` con `pulido: true` y `sinPueblo: true` da los fondos con material, la viñeta y las sombras
  de contacto; `comun.tsx` solo reexporta (`MuroMesa`, `FondoSalon`, `SombraContacto`, `Rot` sobre `RotuloSvg`). Ningún archivo
  de sh03 cambió.

**L18 · Revisar con hojas de cuadros antes de renderizar todo.**
- Qué pasó: dos hojas de cuadros (2–50 s y 53–121 s) encontraron coronas diminutas (escala 0,55 → 1,3–2,1), el cerro sin
  contraste con el cielo, la ficha de Vega con el hilo apuntando a nadie (Vega salía antes que su ficha), las líneas de B7
  sueltas (curvas → rectas punteadas), las autoridades chicas con media pantalla vacía (escala 0,5 → 0,72 y la columna de Vega
  abajo) y el pie de fuente de E1 encima de Vega. Corregido antes del render.
- Trampa: `cuadros.mjs --reusar` reusa el paquete anterior y no ve los cambios del código; después de editar, sin `--reusar`.
- Trampa: en el contenedor no hay `/usr/bin/time`; medir con `date +%s`.

### Medido (V1b)

- Render del animatic V1b: 122,2 s de video (3 665 cuadros) a 540 × 960, **148 s** de reloj con 4 hilos, 5,8 MB, sin audio.
- Tiempo humano y de agente: no medidos (`null`).

### Lo flojo que queda

- A6 (la bolsa en sombra) es el plano más débil: un objeto solo, sin gesto.
- En E4–E5 el tachón rojo cruza también las piernas de Ulloa; habría que bajarlo a la altura de la mesa.
- Falta la auditoría escrita con `estructura-visual-motion` y `alineacion-visual` (`historia/CLAUDE.md` §14).
- Sin música ni efectos (Karma, 17-dic: nada de audio en esta vuelta).

