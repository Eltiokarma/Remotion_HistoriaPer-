# sh01 · Las barras del día del santo · guion V1 (para voz)

2026-12-17 · Estado: **listo para que Karma lo lea**. No se generó voz (Karma, 17-dic). Fuentes y cautelas en `biblia.md`
(D1–D21). Texto fuente de los tiempos: `frases.json`; tiempos estimados: `tiempos.json`, con
`python3 estimar_tiempos.py frases.json tiempos.json` (5,8 sílabas/s, ×1,15 en `[slow]`, 0,25 s entre frases sin pausa marcada).

## 1. Texto para la voz

Marcas: `[PAUSA n]` aire en segundos · `[SILENCIO n]` sin voz ni música · `[slow]` frenar la toma (regla 14) · `//` respiro
corto dentro de la frase · `{GOLPE}`, `{SELLO}` puntos de sonido. Los números van en letras, como se dicen.

```
Virreinato del Perú, mil setecientos cincuenta y ocho. [PAUSA 0.4]
A Huancavelica, una villa minera en la sierra, a tres mil seiscientos metros de altura, // llega un nuevo gobernador: el marino Antonio de Ulloa.
Y el que se va, Pablo de la Vega, no le entrega las cuentas. [PAUSA 0.6]
Ulloa iba a descubrir cuánto ganaba Vega. // Y quiénes, más arriba, lo dejaban. [PAUSA 1.2]

En Huancavelica estaba la mina de Santa Bárbara, la única mina importante de mercurio en toda América.
Y el mercurio era indispensable: con él se refinaba la plata. // Y de la plata vivía el imperio español. [PAUSA 1.0]
La mina era del rey, un monopolio: solo el rey podía comprar ese mercurio y repartirlo entre los mineros de plata. [PAUSA 0.4]
El gobernador de Huancavelica gobernaba la provincia y vigilaba la mina en nombre del rey.
Manejaba el dinero que el tesoro del rey les adelantaba a los mineros del mercurio.
Y llevaba tres cuentas: la del tesoro, la de los mineros y la del mercurio. [PAUSA 1.0]
Sin esas cuentas, nadie podía saber cuánto dinero y cuánto mercurio del rey habían pasado por sus manos. [PAUSA 0.6]

En lugar de las cuentas, Vega dejó un desorden enorme.
Ulloa escribió lo que escondía ese desorden: fraudes contra el rey. // El mercurio del rey se había vuelto un negocio privado. // Y en la justicia mandaba el cohecho, es decir, el soborno. [PAUSA 1.0]
¿Y cuánto sacaba Vega por medios ilícitos? // Según el mismo Ulloa, más de treinta mil pesos al año. [PAUSA 0.8]
Para tener una idea: un trabajador libre de la mina ganaba cuatro pesos a la semana. // Unos doscientos pesos al año.
Vega sacaba en un año lo que ciento cincuenta trabajadores juntos. [PAUSA 1.5]

Y gobernó así unos tres años. [PAUSA 0.5]
Según Ulloa, las más altas autoridades permitían esa ganancia. // ¿Por qué? // Porque recibían regalos: barras de plata. [PAUSA 0.4]
Las recibían por el día de su santo, la fiesta del santo de su nombre, // o cada vez que tenían alguna dificultad. [PAUSA 1.0]
[slow] Los que tenían que frenar el abuso… // eran los que recibían la plata. {GOLPE} [SILENCIO 1.6]

¿Y alguna vez castigaron a Vega por lo que ganó?
El historiador que lo cuenta, Alfonso Quiroz, no registra ningún juicio contra él. [PAUSA 0.8]
¿Y Ulloa? // Él no entró en esa costumbre. [PAUSA 0.4]
En Huancavelica, los mineros solían hacerle regalos al gobernador. // Y el gobernador cobraba por las partidas de cartas que se jugaban en su casa.
Ulloa rechazó y prohibió esas costumbres. {SELLO} [cola quieta 2.5]
```

## 2. Frase por frase: fuente y por qué está

| # | Frase (resumen) | Fuente | Regla que la pide |
|---|---|---|---|
| 1 | Virreinato del Perú, 1758 | D6 (p. 59); D20 [VERIFICAR] el mapa | 1, 24 |
| 2 | Huancavelica, villa minera, 3 600 m; llega el marino Antonio de Ulloa | D1, D2, D6 (p. 59) | 1, 3 («una villa minera en la sierra»), lección corta 3 |
| 3 | El que se va, Pablo de la Vega, no le entrega las cuentas | D9, D10 (pp. 84-85) | gancho de escena |
| 4 | Promesa: cuánto ganaba y quiénes lo dejaban | — | 5 |
| 5 | La mina de Santa Bárbara, la única importante de mercurio en América | D3, D4 (p. 59) | 3 |
| 6 | El mercurio refina la plata; de la plata vivía el imperio | D5 (p. 59), D7 (p. 84) | 2 (por qué importa la mina), 3 |
| 7 | Monopolio: solo el rey compraba y repartía el mercurio | D4 (p. 59), D12 (p. 85: «monopolio de la compra y distribución») | 3, 4 |
| 8 | Qué hace el gobernador | D3 (p. 59) | 3 |
| 9 | Maneja los adelantos del tesoro a los mineros del mercurio | D8 (p. 84) | 4 (por dónde pasa el dinero) |
| 10 | Tres cuentas: tesoro, mineros, mercurio | D10 (p. 85) | 3 |
| 11 | Sin cuentas no se sabe qué pasó por sus manos | [INF] | 2 (el puente, dicho en voz alta) |
| 12 | Vega dejó un desorden enorme | D11 (p. 85) | — |
| 13 | Fraudes; el mercurio, negocio privado; el cohecho, el soborno | D11, D12 (p. 85) [Q→Ulloa] | 6 (atribuido), 7 («cohecho», la palabra de la fuente, y su traducción) |
| 14 | Más de 30 000 al año, según Ulloa | D13 (p. 85) [Q→Ulloa] | 6, promesa (cuánto) |
| 15 | Trabajador libre: 4 pesos a la semana, unos 200 al año | D14 (p. 85) | `historia/CLAUDE.md` §8 (la cifra traducida) |
| 16 | Lo de 150 trabajadores juntos | D15 [INF] | §8 (se imagina); 6 (cálculo dicho como cálculo: «lo que… juntos») |
| 17 | Gobernó así unos tres años | D9 (p. 84: 1755-1758) | 2 (puente a «¿quién lo dejaba?») |
| 18 | Las más altas autoridades lo permitían porque recibían barras | D16 (p. 85) [Q→Ulloa] | promesa (quiénes) |
| 19 | Por el día de su santo o cada vez que tenían una dificultad | D16 (p. 85); D21 [VERIFICAR] la definición | 3 («la fiesta del santo de su nombre») |
| 20 | **Golpe:** los que tenían que frenar el abuso recibían la plata | [INF] de D16 | 11 (silencio después) |
| 21 | ¿Castigaron a Vega? | — | 27 (la pregunta dice qué pregunta), 9, 23 |
| 22 | Quiroz no registra ningún juicio contra él | D19 [VERIFICAR] | 6, 9 (lo que no se sabe, con honestidad) |
| 23 | Ulloa no entró en esa costumbre | D17 (p. 85) | 23 |
| 24 | Los mineros le regalaban al gobernador; él cobraba por las cartas en su casa | D18 (p. 86) | 3 |
| 25 | Ulloa rechazó y prohibió esas costumbres | D18 (p. 86) | 23 (el final es lo que les pasó), tarjeta |

## 3. Duración estimada (5,8 sílabas por segundo)

| # | Palabras | Sílabas | Entra–sale (s) | Pausa después (s) |
|---|---|---|---|---|
| 1 | 8 | 18 | 0,1–3,2 | 0,4 |
| 2 | 24 | 49 | 3,6–12,1 | 0,3 |
| 3 | 14 | 19 | 12,4–15,6 | 0,6 |
| 4 | 13 | 27 | 16,2–20,9 | **1,2** |
| 5 | 17 | 39 | 22,1–28,8 | 0,3 |
| 6 | 19 | 37 | 29,1–35,5 | **1,0** |
| 7 | 21 | 40 | 36,5–43,4 | 0,4 |
| 8 | 15 | 32 | 43,8–49,3 | 0,3 |
| 9 | 15 | 30 | 49,6–54,8 | 0,3 |
| 10 | 15 | 24 | 55,1–59,2 | **1,0** |
| 11 | 18 | 35 | 60,2–66,2 | 0,6 |
| 12 | 10 | 18 | 66,8–70,0 | 0,3 |
| 13 | 33 (3 oraciones) | 60 | 70,3–80,9 | **1,0** |
| 14 | 18 | 33 | 81,9–87,6 | 0,8 |
| 15 | 21 | 42 | 88,4–95,7 | 0,3 |
| 16 | 11 | 23 | 96,0–99,9 | **1,5** |
| 17 | 6 | 11 | 101,4–103,3 | 0,5 |
| 18 | 17 | 39 | 103,8–110,6 | 0,4 |
| 19 | 22 | 38 | 111,0–117,5 | **1,0** |
| 20 | 13 | 23 (`[slow]`, ×1,15) | 118,5–123,1 | **1,6 silencio** |
| 21 | 10 | 17 | 124,7–127,6 | 0,3 |
| 22 | 13 | 25 | 127,9–132,2 | 0,8 |
| 23 | 8 | 14 | 133,0–135,4 | 0,4 |
| 24 | 24 | 50 | 135,8–144,4 | 0,3 |
| 25 | 6 | 15 | 144,7–147,3 | cola 2,5 |

- **Total: 760 sílabas · voz hasta 147,3 s · con la cola, ~2:30.** La V0 pedía 55–70 s con un guion de 8 frases; con las
  reglas 2–4 (puente, sobreexplicar, cadena completa) la explicación pide el doble. sh03 V4e duró 3:16 y Karma lo aprobó.
- **Tramos sin pausa de 1 s o más** (`historia/CLAUDE.md` §8, máximo 25 s): 0–20,9 (20,8 s) · 22,1–35,5 (13,4) · 36,5–59,2
  (22,7) · 60,2–80,9 (20,7) · 81,9–99,9 (18,0) · 101,4–117,5 (16,1) · 118,5–123,1 · 124,7–147,3 (22,6). Ninguno pasa de 25 s.
  La estimación es gruesa: si la toma real estira un tramo por encima de 25 s, se alarga la pausa de 0,6 s tras la frase 11 o
  la de 0,8 s tras la 22.
- **El golpe cae en 118,5 s** (79 % del short): el pico va tarde, como pide la curva.
- **Si Karma lo quiere más corto**, estas frases salen sin romper la cadena: 11 (−6,6 s; se pierde el puente dicho), 9
  (−5,5 s; se pierde por dónde pasaba el dinero), la segunda mitad de la 24 (−4 s; las cartas). No recomiendo sacar la 11.

## 4. Tabla de repeticiones (regla 19): dato → voz → pantalla

Una fila por dato. «Voz» dice en qué frase lo dice (una sola vez); «pantalla», qué se escribe y cuándo. Lo que la pantalla
escribe al mismo tiempo que la voz lo dice es el dato clave escrito (`historia/CLAUDE.md` §5), no una repetición; la
repetición prohibida es la voz diciéndolo dos veces, o la voz diciendo lo que la pantalla ya mostró antes.

| Dato | Voz | Pantalla | ¿Choca? |
|---|---|---|---|
| Virreinato del Perú, 1758 | 1 | ficha `1758 · Virreinato del Perú` (con la 1) y la regla de tinta | No |
| Huancavelica, 3 600 m | 2 | punto `Huancavelica` y `3 600 m` en el mapa (con la 2) | No. «Huancavelica» vuelve en la 5, la 8 y la 24 como lugar de la acción, no como dato nuevo (término clave repetido igual, regla 10) |
| Ulloa, marino | 2 | ficha `Antonio de Ulloa · marino del rey · gobernador desde 1758` | No |
| Vega, el que se va | 3 | ficha `Pablo de la Vega y Bárcena · gobernador interino · 1755-1758` (la pantalla aporta «interino» y los años) | No |
| Las cuentas no se entregan | 3 | el cajón vacío (imagen, sin texto) | No. La 11 y la 12 vuelven a «las cuentas» para hacer el puente: es el término clave, no el dato otra vez |
| Mina de Santa Bárbara, única de mercurio importante en América | 5 | rótulo `mina de Santa Bárbara` y `mercurio (azogue)` | No |
| El mercurio refina la plata | 6 | la gota de mercurio → la barra (imagen) | No. La 18 dice «barras de plata» sin volver a decir para qué servía el mercurio (se sacó del borrador) |
| Monopolio del rey | 7 | rótulo `monopolio del rey` | No |
| Qué hace el gobernador | 8 | rótulo `gobernador · en nombre del rey` | No |
| Adelantos del tesoro | 9 | flecha `adelantos del tesoro` | No |
| Tres cuentas | 10 | tres libros: `tesorería · gremio de mineros · azogue` (las palabras de la fuente; la voz dice otras más simples) | No |
| Desorden, fraudes, negocio privado, cohecho | 12, 13 | rótulos `fraudes contra el rey` y `cohecho = soborno` (con la 13) | No. «Soborno» la dice la voz una sola vez; la pantalla la escribe con ella |
| Más de 30 000 al año, según Ulloa | 14 | `más de 30 000 pesos al año` con `según Ulloa` subrayado en rojo | No |
| 4 pesos a la semana, ~200 al año | 15 | `4 pesos a la semana · ~200 al año` | No. La voz dice las dos cifras porque la segunda traduce a la primera |
| 150 trabajadores | 16 | la grilla de 150 figuras, **sin el número escrito** (la voz ya lo dice; regla 26 al revés: la imagen no repite la cifra) | No |
| Tres años | 17 | `1755-1758` ya estaba en la ficha de Vega; aquí no se escribe | No |
| Las más altas autoridades; barras de plata | 18 | siluetas arriba, rótulo `las más altas autoridades`; las barras (imagen) | No |
| Día del santo / dificultad | 19 | la cita completa de la p. 85, quieta, con su página | **Riesgo bajo:** voz y cita dicen casi lo mismo. Se acepta porque la cita es la prueba textual (`historia/CLAUDE.md` §5: «la cita con su página»); la voz no lee la cita, la explica |
| Golpe | 20 | sin texto: la imagen | No |
| Vega sin juicio | 22 | `sin juicio registrado` en la ficha de Vega | No |
| Regalos de los mineros, cobro por las cartas | 24 | imagen: la mesa con los regalos y los naipes | No |
| Rechazó y prohibió | 25 | el tachón rojo sobre los regalos y los naipes; `Quiroz 2013, p. 86` | No |

**Lo que el borrador de `RETOMA.md` repetía y salió:**

- «Ulloa iba a descubrir… Y por qué nadie, más arriba, lo había detenido» y luego «Una ganancia así no se esconde durante tres
  años»: la pregunta salía dos veces. Ahora la promesa se dice una vez (4) y la 17 solo da el dato que la reabre (tres años).
- «Las recibían por el día de su santo, o cuando quiera que…» y en pantalla la cita entera: igual, pero ahora la voz parafrasea
  y la cita es la prueba (ver la tabla).
- «Quiroz no dice quién entregaba cada barra. Pero la costumbre está clara»: salió. Quien entregaba no se dice ni se dibuja; la
  frase metía al historiador dos veces.
- El oidor (frase 13 del borrador): fuera, una cifra y un cargo menos.

## 5. Comprobación contra las reglas 1–28

| Regla | Cómo se cumple |
|---|---|
| 1 Anclar | Frase 1 sobre el mapa de 1758 y zoom a Huancavelica |
| 2 Puente | 6 (por qué importa la mina), 11 (por qué importan las cuentas), 17 (tres años: alguien lo dejaba) |
| 3 Sobreexplicar | villa minera, gobernador, monopolio, para qué el mercurio, cohecho, día del santo |
| 4 Cadena | rey → mina (monopolio) → gobernador (adelantos y cuentas) → mineros; la plata → arriba |
| 5 Promesa | 4, pagada en 14 y 18–20 |
| 6 Exagerar el tono, no los datos | «según Ulloa» en 13–14 y 18; los cálculos y deducciones dichos como tales |
| 7 Palabras de la fuente | «cohecho», «medios ilícitos», «las más altas autoridades», «rechazó y prohibió» |
| 8 Nombres exactos | «el marino Antonio de Ulloa» (etiqueta de serie), «Pablo de la Vega» y en pantalla el nombre entero |
| 9 Remate humano | 21–25: qué les pasó a Vega y a Ulloa |
| 10 Una idea por frase | 13 se partió en tres oraciones; 9 y 10 se separaron |
| 11 Silencio después del golpe | `[SILENCIO 1.6]` tras la 20 |
| 12 Pausas de lectura | 1,2 tras la promesa, 1,0 tras las cuentas, 1,5 tras la grilla, 1,0 tras la cita |
| 13 Duración | ~2:30, la pide la explicación |
| 14 Frenar con etiqueta | `[slow]` en el golpe |
| 19, 25, 26 Nada dos veces | tabla del §4 |
| 23 El final es lo que les pasó | 21–25 |
| 24 La apertura es de esta historia | 1758, el año del short |
| 27 La pregunta dice qué pregunta | «¿Y alguna vez castigaron a Vega por lo que ganó?» |
| 28 Una etiqueta, un dato | ficha de Vega (persona) y «sin juicio registrado» (epílogo) en dos momentos distintos |

## 6. Para la grabación (cuando Karma lo apruebe)

- Una toma por tramo, con los cortes en las pausas de 1 s o más (tramos A 1–4 · B 5–10 · C 11–16 · D 17–20 · E 21–25).
- Medir cada frase en sílabas por segundo; regenerar la 20 si pasa de 5,8 o si el aire antes de «eran» queda por debajo de 0,4 s.
- Cotejar la toma contra este texto palabra por palabra (Escribano) y armar `voz/tiempos.json`; el animatic se reacomoda con el
  mapa de tiempos (`historia/src/shorts/animatic/sh01/tiempos.ts`) sin rehacer planos.
- Pronunciación: «Huancavelica» (wan-ka-ve-LI-ka), «cohecho» (ko-E-cho), «Ulloa» (u-YO-a).
