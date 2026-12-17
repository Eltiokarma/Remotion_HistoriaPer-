# sh01 · RETOMA (2026-12-17)

> **Actualización (2026-12-17, tarde):** ya están `biblia.md` (V1), `guion.md`, `planos.md`, el animatic sin voz
> (`historia/src/shorts/animatic/sh01/`, render en `historia/out/sh01_animatic_v1.mp4`) y `leccion_sh01.md`. Lo de abajo es el
> estado de la mañana y queda como registro. Pendientes: voz (cuando Karma apruebe el texto), [VERIFICAR] de la biblia y la
> auditoría visual del animatic.

Karma pasó este short a Claude Code. La sesión se detuvo aquí; esto es lo que hay para seguir.

## Dónde quedé

- Leído: `CLAUDE.md`, `historia/CLAUDE.md` (§1, §8), `FLUJO_SHORTS.md` (reglas 1–28), el inicio de `LECCIONES_SHORTS.md`,
  `SERIE_V0.md`, `sh01/biblia.md` (V0) y los guiones de sh03 (`v4/voz_trabajo.txt`, `partido/guiones.md`).
- Releído Quiroz 2013 pp. 59, 76, 80–88 en `historia/bibliografia/quiroz-2013-texto/Parte_01_PDF_001-103.md`.
- **No escrito todavía:** `biblia.md` nueva, `guion.md`, `planos.md`, animatic, `leccion_sh01.md`. No se generó audio ni
  imágenes. No se instaló nada (`historia/node_modules` está vacío; el animatic necesita `npm ci`, que pide el sí de Karma).

## Hallazgos de fuente (para la biblia nueva)

- **Corrección a la biblia V0:** «con el mercurio se refinaba la plata» es de la **p. 59**, no de la p. 80
  («un insumo fundamental en el proceso de amalgamación para refinar la plata»; la mina «bajo monopolio real, era la única
  fuente americana importante del metal líquido»).
- p. 59: nombrado en 1757; Huancavelica «a unos 3.600 metros»; mina de Santa Bárbara; llega en noviembre de 1758 (también p. 83).
- p. 84: Vega = «El interino gobernador anterior, Pablo de la Vega y Bárcena (1755-1758)»; la economía imperial «basada en la
  producción y circulación de la plata»; el gobernador manejaba los adelantos del tesoro real a los mineros de azogue.
- p. 85 (n. 59, Relación de gobierno de Ulloa): no recibió «los acostumbrados informes contables de los tres ramos más
  importantes: tesorería, gremio de mineros y azogue»; «desorden monumental que escondía innumerables abusos y fraudes contra
  los intereses reales»; «el monopolio de la compra y distribución del mercurio se convirtió en objeto de utilidad privada»;
  «el cohecho dominaba la administración de justicia»; «A través de medios ilícitos, Vega había ganado más de 30.000 pesos al
  año»; oidor de Lima 4.000–5.000, oficial de caja real 400, trabajador minero libre «4 pesos a la semana o unos 200 pesos
  anuales»; «Las más altas autoridades permitían tal desmesurada e ilícita ganancia, pues recibían regalos en la forma de barras
  de plata por el día de su santo o cuando quiera que enfrentaban alguna dificultad»; «El no participar en tal costumbre de
  cohecho y soborno…» (la segunda mitad, «muchos problemas», queda fuera: Dirección la sacó por mirar a sh06).
- p. 86: «Los mineros usualmente daban regalos al gobernador de Huancavelica, además de beneficiarlo con lo que cobraba de
  derecho por cobijar juegos de cartas en su morada, costumbres que Ulloa rechazó y prohibió.»
- p. 82: Ulloa dio la información inicial sobre el platino (remate humano posible).
- Vega no vuelve a aparecer en Quiroz salvo la orden para sacarlo de Huancavelica (p. 87, posterior; la biblia V0 la descartó).
  Quiroz no registra juicio ni restitución para él. Quiroz no dice quiénes eran «las más altas autoridades» ni quién entregaba
  cada barra: se dice así en la voz.
- Retrato de Ulloa candidato: Commons «Almirante Antonio de Ulloa.jpg», óleo de Andrés Cortés, c. 1856 (póstumo; etiquetas PD-Art
  y PD-old-100, con un campo contradictorio) **[VERIFICAR licencia]**. Vega: sin retrato conocido → silueta sin cara.
- Mapa: el de `sh03v3/MapaVirreinato.tsx` es de 1696; para 1758 el virreinato ya no tiene Panamá, Colombia ni Ecuador
  (Nueva Granada, 1739) **[VERIFICAR con fuente antes de pintar]**.

## Borrador de guion (no revisado, sin conteo de sílabas)

1. Virreinato del Perú, mil setecientos cincuenta y ocho.
2. A la villa de Huancavelica, en la sierra, a unos tres mil seiscientos metros de altura, llega un nuevo gobernador: el marino
   Antonio de Ulloa.
3. Y el gobernador que se va, Pablo de la Vega, no le entrega las cuentas.
4. Ulloa iba a descubrir cuánto había ganado Vega. Y por qué nadie, más arriba, lo había detenido. [PAUSA 1.2] ← promesa
5. Huancavelica tenía la única mina importante de mercurio de toda América, la de Santa Bárbara.
6. El mercurio servía para refinar la plata, y de la plata vivía el imperio español.
7. La mina era del rey, un monopolio: solo el rey podía comprar ese mercurio y repartirlo entre los mineros de plata.
8. El gobernador de Huancavelica gobernaba la provincia y vigilaba la mina en nombre del rey. Llevaba tres cuentas: la del
   tesoro, la de los mineros y la del mercurio. [PAUSA 1.0]
9. En lugar de las cuentas, Vega dejó un desorden enorme. Y, según Ulloa, ese desorden escondía fraudes contra el rey.
10. El mercurio del rey se había vuelto un negocio privado, y en la justicia mandaba el cohecho, es decir, el soborno.
11. ¿Y cuánto ganaba Vega? Según Ulloa, por medios ilícitos, más de treinta mil pesos al año. [PAUSA 0.8]
12. Para tener una idea: un trabajador libre de la mina ganaba cuatro pesos a la semana, unos doscientos pesos al año.
13. Y un oidor, un juez del tribunal más alto de Lima, tenía un sueldo legal de entre cuatro mil y cinco mil.
14. Vega ganaba lo de ciento cincuenta mineros juntos. [PAUSA 1.5] ← [INF] cálculo nuestro
15. Una ganancia así no se esconde durante tres años.
16. Según Ulloa, las más altas autoridades permitían esa ganancia, porque recibían regalos: barras de plata.
17. Las recibían por el día de su santo, o cuando quiera que enfrentaban alguna dificultad. (en pantalla, la cita entera, p. 85)
18. Quiroz no dice quién entregaba cada barra. Pero la costumbre está clara:
19. [slow] la plata subía hasta los que tenían que frenar el abuso. {GOLPE} [SILENCIO 1.6] ← deducción: revisar con Rigor
20. ¿Y alguna vez castigaron a Vega por lo que ganó? En el libro de Quiroz no aparece ningún juicio contra él.
21. ¿Y Ulloa? No entró en esa costumbre.
22. En Huancavelica, los mineros solían hacerle regalos al gobernador, y el gobernador cobraba por las partidas de cartas que se
    jugaban en su casa.
23. Eran costumbres que Ulloa rechazó y prohibió. {sello, 2–3 s de cola quieta}

## Lo que falta (en orden)

1. Biblia nueva con lista de actores (rey, gobernador, gremio de mineros, trabajador libre, altas autoridades): qué paga, qué
   cobra, qué gana cada uno.
2. `guion.md` con conteo a 5,8 sílabas/s y tabla de repeticiones (regla 19).
3. `planos.md` plano por plano y lista de mapas/retratos con licencia.
4. Animatic sin voz (pide `npm ci`) en `historia/src/shorts/animatic/sh01/`, con entrada propia (no tocar `registro.ts`).
5. `leccion_sh01.md`.
