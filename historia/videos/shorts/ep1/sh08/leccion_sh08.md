# Lección del sh08 · «Lo que pidió Túpac Amaru» (2026-12-17)

Lo que aprendí al reescribir el sh08 con las reglas 1–28, para el flujo de shorts. **No edité** `FLUJO_SHORTS.md`,
`LECCIONES_SHORTS.md`, `roadmap/roadmap.json`, `ROADMAP.md` ni `registro.ts` (encargo: nueve conversaciones en paralelo). Lo
que toca esos archivos queda aquí como propuesta, para que lo fusione quien los lleve.

## 1. Para el flujo (propuestas)

1. **Mapa de tiempos por palabra antes de la voz.** `frases.json` (fuente única del texto) → `estimar.mjs` (5,8 síl/s,
   pausas de cada frase) → `tiempos.json` con el tiempo de **cada palabra**. El animatic ancla cada plano y cada rótulo a una
   palabra con `en('F15', 'mercado')`, nunca a segundos escritos a mano. Cuando llegue la voz, se reemplaza un solo archivo
   con los tiempos de whisper y el animatic se reacomoda solo. Propuesta: que sea la forma estándar de todo short
   (hoy cada uno trae su propio `tiempos.ts`). Si se adopta, `estimar.mjs` pasa a `scripts/`.
2. **Medir la regla «un cambio cada 3 s» desde el código.** Al anclar todo a `en(...)`, se puede listar en un comando cada
   instante en que aparece algo y sacar los huecos de más de 3 s (ver `planos.md` §1). Me encontró tres huecos que en la
   hoja de cuadros no se veían (P19, P23, P33). Propuesta: un script común `huecos_short.mjs`.
3. **Una segunda fuente para la cadena económica.** Quiroz cuenta el reparto en una línea (p. 68); la cadena completa
   (arancel legal, precio del doble, préstamos para comprar el cargo, alcabala) está en **Contreras t. 3 (Chocano),
   pp. 84-90**. Para shorts de economía colonial conviene abrir C3 desde el principio.
4. **Personas reales sin retrato de época: silueta llena, sin rasgos.** Túpac Amaru, Areche y Avilés van como silueta del
   tipo de personaje (cacique, funcionario), y la muerte como silueta apagada (trazo punteado), quieta. Propuesta: anotarlo
   como regla en `LECCIONES_SHORTS.md`.
5. **Repetición promesa → pago (regla 19).** «Lo ejecutaron» (F04) y «el rey quitó dos» (F05) se dicen en el gancho y se
   pagan más tarde con dato nuevo (F22: dónde y cuándo; F24: cuáles). No es «decir dos veces» si la segunda trae el dato. La
   regla 19 debería decir esta excepción, o se decide caso por caso (aquí Karma dejó «Lo ejecutaron.» el 2026-12-17).
6. **Límites históricos de un mapa sin fuente: no se pintan.** Para 1780 solo costas + cartela («Virreinato del Perú ·
   1780»). Un mapa histórico de intendencias o virreinato con fuente sería pieza común para varios shorts.

## 2. Técnicas (para quien haga el próximo)

- Una sesión nueva no trae `node_modules` en `historia/`: hay que correr `npm ci` antes de `tsc` o de sacar cuadros.
- `cuadros_short.mjs` con `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell` y `--paquete out/.paquete-sh08`
  (paquete propio, para no pisar el de otras conversaciones).
- Las rejillas (`rejilla_cuadros.py`, `composicion_comprueba.py`) son para 16:9; en 9:16 la revisión fue a ojo sobre hojas de
  cuadros. Pendiente común: rejilla vertical.
- La composición se registró en `src/Root.tsx` (una línea, como `sh10-propuestas`), no en `registro.ts`. **Root.tsx es
  compartido**: al fusionar, puede chocar con otras ramas que también registren su short; es un choque de dos líneas.
- Rótulos de ciudad que chocan en el mapa: `dy` por punto (con su línea guía) en `MapaSh08.tsx`. Si se generaliza el mapa,
  conviene llevarlo al componente común.
- Escala de las mulas: en 540 × 960 una mula a menos de `s = 0,9` no se lee; la primera hoja de cuadros las tenía todas chicas.

## 3. Lo que quedó abierto

- **Voz:** no se generó (restricción de Karma del 17 dic). El texto está listo en `guion.md` §1.
- **Imágenes:** ninguna generada; 0 créditos de Higgsfield. Propuesta de 3 fondos en `planos.md` §2, con el costo a consultar
  antes.
- **[VERIFICAR]:** alcabala sobre lo repartido (tasa, C3 cuadro 28, p. 89); reparto en el Cuzco hasta 1795 (C3 pp. 85-86,
  frase cortada por la nota 96; solo va en el epílogo); mapa histórico de 1780.
- **Decidido por Karma (2026-12-17):** F04 se queda «Lo ejecutaron.».
- **Decidido por Karma (2026-12-17):** el dato de que curas y caciques también repartían (C3 p. 85) queda para
  otro short. Semilla: un short propio sobre quiénes repartían, con el cacique como víctima y cómplice (lección D de sh03).
- **Escribano:** la pasada la hice yo; falta la de otro agente (el que escribe no se da fe a sí mismo).
