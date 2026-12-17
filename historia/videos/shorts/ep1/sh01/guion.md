# sh01 · Las barras del día del santo · guion V1b (para voz), recortado a ~2:00

2026-12-17 · Estado: **listo para que Karma lo lea**. No se generó voz (Karma, 17-dic). Fuentes y cautelas en `biblia.md`
(D1–D21). Texto fuente de los tiempos: `frases.json`; tiempos estimados: `tiempos.json`, con
`python3 estimar_tiempos.py frases.json tiempos.json` (5,8 sílabas/s, ×1,15 en `[slow]`, 0,25 s entre frases sin pausa marcada).

La V1 duraba ~2:30 (25 frases, 760 sílabas). Karma pidió dos minutos: la V1b tiene 23 frases y 603 sílabas, y dura **~2:02**
con la cola (§3). Lo que salió y por qué está en el §6.

## 1. Texto para la voz

Marcas: `[PAUSA n]` aire en segundos · `[SILENCIO n]` sin voz ni música · `[slow]` frenar la toma (regla 14) · `//` respiro
corto dentro de la frase · `{GOLPE}`, `{SELLO}` puntos de sonido. Los números van en letras, como se dicen.

```
Virreinato del Perú, mil setecientos cincuenta y ocho. [PAUSA 0.4]
A Huancavelica, una villa minera en la sierra, // llega un nuevo gobernador: el marino Antonio de Ulloa.
Y el que se va, Pablo de la Vega, no le entrega las cuentas. [PAUSA 0.6]
Ulloa iba a descubrir cuánto ganaba Vega. // Y quiénes, más arriba, lo dejaban. [PAUSA 1.2]

En Huancavelica estaba la mina de Santa Bárbara, la única mina importante de mercurio en toda América.
Con el mercurio se refinaba la plata, // y de la plata vivía el imperio español. [PAUSA 1.0]
La mina era del rey: solo el rey podía comprar ese mercurio y repartirlo entre los mineros de plata. [PAUSA 0.4]
El gobernador la vigilaba en nombre del rey, // y llevaba tres cuentas: la del tesoro, la de los mineros y la del mercurio. [PAUSA 1.0]
Sin esas cuentas, nadie podía saber qué había pasado por sus manos. [PAUSA 0.6]

En lugar de las cuentas, Vega dejó un desorden enorme.
Ulloa escribió lo que escondía ese desorden: fraudes contra el rey. // El mercurio del rey se había vuelto un negocio privado. [PAUSA 0.8]
¿Y cuánto sacaba Vega con eso? // Según el mismo Ulloa, más de treinta mil pesos al año. [PAUSA 1.0]
Un trabajador libre de la mina ganaba unos doscientos pesos al año.
Vega sacaba en un año lo que ciento cincuenta trabajadores juntos. [PAUSA 1.5]

Y gobernó así unos tres años. [PAUSA 0.5]
Según Ulloa, las más altas autoridades permitían esa ganancia. // ¿Por qué? // Porque recibían regalos: barras de plata. [PAUSA 0.4]
Las recibían por el día de su santo, la fiesta del santo de su nombre, // o cada vez que tenían alguna dificultad. [PAUSA 1.0]
[slow] Los que tenían que frenar el abuso… // eran los que recibían la plata. {GOLPE} [SILENCIO 1.6]

¿Y alguna vez castigaron a Vega por lo que ganó?
El historiador Alfonso Quiroz no registra ningún juicio contra él. [PAUSA 0.8]
¿Y Ulloa? // Él no entró en esa costumbre. [PAUSA 0.4]
En Huancavelica, los mineros solían hacerle regalos al gobernador.
Ulloa rechazó y prohibió esos regalos. {SELLO} [cola quieta 2.5]
```

## 2. Frase por frase: fuente y por qué está

| # | Frase (resumen) | Fuente | Regla que la pide |
|---|---|---|---|
| 1 | Virreinato del Perú, 1758 | D6 (p. 59); D20 [VERIFICAR] el mapa | 1, 24 |
| 2 | Huancavelica, villa minera en la sierra; llega el marino Antonio de Ulloa | D1, D2, D6 (p. 59) | 1, 3 |
| 3 | El que se va, Pablo de la Vega, no le entrega las cuentas | D9, D10 (pp. 84-85) | gancho de escena |
| 4 | Promesa: cuánto ganaba y quiénes lo dejaban | — | 5 |
| 5 | La mina de Santa Bárbara, la única importante de mercurio en América | D3, D4 (p. 59) | 3 |
| 6 | El mercurio refina la plata; de la plata vivía el imperio | D5 (p. 59), D7 (p. 84) | 2, 3 |
| 7 | La mina era del rey: solo él compraba y repartía el mercurio | D4 (p. 59), D12 (p. 85: «monopolio de la compra y distribución») | 3, 4 |
| 8 | El gobernador la vigilaba y llevaba tres cuentas | D3 (p. 59), D10 (p. 85) | 3, 4 |
| 9 | Sin cuentas no se sabe qué pasó por sus manos | [INF] | 2 (el puente, dicho en voz alta) |
| 10 | Vega dejó un desorden enorme | D11 (p. 85) | — |
| 11 | Fraudes; el mercurio, negocio privado | D11, D12 (p. 85) [Q→Ulloa] | 6 (atribuido) |
| 12 | Más de 30 000 al año, según Ulloa | D13 (p. 85) [Q→Ulloa] | 6, promesa (cuánto) |
| 13 | Trabajador libre: unos 200 al año | D14 (p. 85) | `historia/CLAUDE.md` §8 (la cifra traducida) |
| 14 | Lo de 150 trabajadores juntos | D15 [INF] | §8; 6 (cálculo dicho como cálculo: «lo que… juntos») |
| 15 | Gobernó así unos tres años | D9 (p. 84: 1755-1758) | 2 (puente a «¿quién lo dejaba?») |
| 16 | Las más altas autoridades lo permitían porque recibían barras | D16 (p. 85) [Q→Ulloa] | promesa (quiénes) |
| 17 | Por el día de su santo o cada vez que tenían una dificultad | D16 (p. 85); D21 [VERIFICAR] la definición | 3 |
| 18 | **Golpe:** los que tenían que frenar el abuso recibían la plata | [INF] de D16 | 11 (silencio después) |
| 19 | ¿Castigaron a Vega? | — | 27, 9, 23 |
| 20 | Quiroz no registra ningún juicio contra él | D19 [VERIFICAR] | 6, 9 |
| 21 | Ulloa no entró en esa costumbre | D17 (p. 85) | 23 |
| 22 | Los mineros le regalaban al gobernador | D18 (p. 86) | 3 |
| 23 | Ulloa rechazó y prohibió esos regalos | D18 (p. 86) | 23, tarjeta |

## 3. Duración estimada (5,8 sílabas por segundo)

| # | Palabras | Sílabas | Entra–sale (s) | Pausa después (s) |
|---|---|---|---|---|
| 1 | 8 | 18 | 0,1–3,2 | 0,4 |
| 2 | 17 | 37 | 3,6–9,98 | 0,3 |
| 3 | 14 | 19 | 10,28–13,56 | 0,6 |
| 4 | 13 | 27 | 14,16–18,81 | **1,2** |
| 5 | 17 | 39 | 20,01–26,74 | 0,3 |
| 6 | 15 | 28 | 27,04–31,87 | **1,0** |
| 7 | 19 | 35 | 32,87–38,9 | 0,4 |
| 8 | 23 | 39 | 39,3–46,02 | **1,0** |
| 9 | 12 | 23 | 47,02–50,99 | 0,6 |
| 10 | 10 | 18 | 51,59–54,69 | 0,3 |
| 11 | 21 | 42 | 54,99–62,23 | 0,8 |
| 12 | 17 | 29 | 63,03–68,03 | **1,0** |
| 13 | 12 | 24 | 69,03–73,17 | 0,3 |
| 14 | 11 | 23 | 73,47–77,44 | **1,5** |
| 15 | 6 | 11 | 78,94–80,83 | 0,5 |
| 16 | 17 | 39 | 81,33–88,06 | 0,4 |
| 17 | 22 | 38 | 88,46–95,01 | **1,0** |
| 18 | 13 | 23 (`[slow]`, ×1,15) | 96,01–100,57 | **1,6 silencio** |
| 19 | 10 | 17 | 102,17–105,1 | 0,3 |
| 20 | 10 | 21 | 105,4–109,02 | 0,8 |
| 21 | 8 | 14 | 109,82–112,24 | 0,4 |
| 22 | 9 | 24 | 112,64–116,77 | 0,3 |
| 23 | 6 | 15 | 117,07–119,66 | cola 2,5 |

- **Total: 603 sílabas · voz hasta 119,7 s · con la cola, 122,2 s (~2:02).**
- **Tramos sin pausa de 1 s o más** (`historia/CLAUDE.md` §8, máximo 25 s): 0–18,8 (18,7 s) · 20,0–31,9 (11,9) · 32,9–46,0
  (13,2) · 47,0–68,0 (21,0) · 69,0–77,4 (8,4) · 78,9–95,0 (16,1) · 96,0–100,6 (4,6) · 102,2–119,7 (17,5). Ninguno pasa de 25 s.
  En el primer recorte el tramo 47,0–77,4 llegaba a 30,2 s; por eso la pausa tras la frase 12 subió de 0,8 a 1,0 s.
- **El golpe cae en 96,0 s** (79 % del short): el pico va tarde, como pide la curva.

## 4. Tabla de repeticiones (regla 19): dato → voz → pantalla

Lo que la pantalla escribe al mismo tiempo que la voz lo dice es el dato clave escrito (`historia/CLAUDE.md` §5), no una
repetición; la repetición prohibida es la voz diciéndolo dos veces, o la voz diciendo lo que la pantalla ya mostró antes.

| Dato | Voz | Pantalla | ¿Choca? |
|---|---|---|---|
| Virreinato del Perú, 1758 | 1 | ficha `1758 · Virreinato del Perú` y la regla de tinta | No |
| Huancavelica, 3 600 m | 2 (solo el lugar) | punto `Huancavelica` y `3 600 m` en el mapa | No: la altura ya no se dice, la aporta la pantalla |
| Ulloa, marino | 2 | ficha `Antonio de Ulloa · marino del rey · gobernador, nov. 1758` | No |
| Vega, el que se va | 3 | ficha `Pablo de la Vega y Bárcena · gobernador interino · 1755-1758` | No |
| Las cuentas no se entregan | 3 | los huecos punteados de los libros sobre la mesa (sin texto) | No. La 9 y la 10 vuelven a «las cuentas»: término clave, no dato nuevo |
| Mina de Santa Bárbara | 5 | `mina de Santa Bárbara · Huancavelica` y `mercurio · «azogue» en los papeles de la época` | No |
| El mercurio refina la plata | 6 | `mercurio` → `plata` → `imperio español` (la gota se vuelve barra) | No |
| Monopolio del rey | 7 (sin la palabra) | `monopolio del rey` | No: la voz lo explica, la pantalla le pone el nombre |
| Gobernador, tres cuentas | 8 | `gobernador · en nombre del rey`; tres libros `tesorería · gremio de mineros · azogue` | No |
| Fraudes, negocio privado | 11 | `Ulloa, 1763`, `fraudes contra el rey`, `negocio privado` | No |
| Más de 30 000 al año, según Ulloa | 12 | `más de 30 000 pesos al año` con `según Ulloa` subrayado en rojo | No |
| ~200 al año | 13 | `unos 200 pesos al año · 4 pesos a la semana` | No: los 4 pesos solo los da la pantalla |
| 150 trabajadores | 14 | la grilla de 150 figuras, sin el número escrito | No |
| Tres años | 15 | `1755-1758` | No |
| Las más altas autoridades; barras | 16 | `las más altas autoridades`; las barras (imagen) | No |
| Día del santo / dificultad | 17 | `el día de su santo`; la cita completa de la p. 85, quieta | **Riesgo bajo:** se acepta porque la cita es la prueba textual |
| Golpe | 18 | sin texto: la imagen | No |
| Vega sin juicio | 20 | `sin juicio registrado` · `Quiroz 2013, pp. 84-87` | No |
| Regalos de los mineros | 22 | `regalos al gobernador` | No |
| Rechazó y prohibió | 23 | el tachón rojo sobre los regalos; `Quiroz 2013, p. 86` | No |

## 5. Comprobación contra las reglas 1–28

| Regla | Cómo se cumple |
|---|---|
| 1 Anclar | Frase 1 sobre el mapa de 1758 y zoom a Huancavelica |
| 2 Puente | 6 (por qué importa la mina), 9 (por qué importan las cuentas), 15 (tres años: alguien lo dejaba) |
| 3 Sobreexplicar | villa minera, gobernador, para qué el mercurio, día del santo |
| 4 Cadena | rey → mina → gobernador (cuentas) → mineros; la plata → arriba |
| 5 Promesa | 4, pagada en 12 y 16–18 |
| 6 Exagerar el tono, no los datos | «según Ulloa» en 12 y 16; el cálculo dicho como cálculo |
| 7 Palabras de la fuente | «las más altas autoridades», «rechazó y prohibió»; «azogue» en pantalla |
| 8 Nombres exactos | «el marino Antonio de Ulloa», «Pablo de la Vega» y en pantalla el nombre entero |
| 9 Remate humano | 19–23: qué les pasó a Vega y a Ulloa |
| 10 Una idea por frase | 11 en dos oraciones; la 8 junta vigilar y cuentas porque son la misma tarea |
| 11 Silencio después del golpe | `[SILENCIO 1.6]` tras la 18 |
| 12 Pausas de lectura | 1,2 tras la promesa, 1,0 tras las cuentas y tras los 30 000, 1,5 tras la grilla, 1,0 tras la cita |
| 13 Duración | ~2:02, pedido de Karma |
| 14 Frenar con etiqueta | `[slow]` en el golpe |
| 19, 25, 26 Nada dos veces | tabla del §4 |
| 23 El final es lo que les pasó | 19–23 |
| 24 La apertura es de esta historia | 1758, el año del short |
| 27 La pregunta dice qué pregunta | «¿Y alguna vez castigaron a Vega por lo que ganó?» |
| 28 Una etiqueta, un dato | ficha de Vega (persona) y «sin juicio registrado» (epílogo) en dos momentos distintos |

## 6. Qué salió en el recorte (V1 → V1b) y adónde fue

| Salió de la voz | Destino | Por qué |
|---|---|---|
| «a tres mil seiscientos metros de altura» | rótulo `3 600 m` en el mapa | la pantalla lo dice sin gastar 3 s de voz |
| «un monopolio» | rótulo `monopolio del rey` | la frase ya explica qué es; el nombre va escrito |
| «gobernaba la provincia» | — | sobraba: la tarea que importa es vigilar la mina |
| Frase de los adelantos del tesoro (D8) | — | era el eslabón menos necesario de la cadena; la biblia lo conserva |
| «Y en la justicia mandaba el cohecho, es decir, el soborno» | — | segundo cargo que abría otra historia; el short es de la plata |
| «por medios ilícitos» | «con eso» | la frase anterior ya dice que eran fraudes |
| «cuatro pesos a la semana» | `linea2` del rótulo de los 200 pesos | una cifra por frase (§8) |
| «el gobernador cobraba por las partidas de cartas» | — | otro dato al final, cuando el remate pide uno solo |
| «que lo cuenta» (frase 20) | — | Quiroz ya está nombrado como historiador |

## 7. Para la grabación (cuando Karma lo apruebe)

- Una toma por tramo, con los cortes en las pausas de 1 s o más (tramos A 1–4 · B 5–8 · C 9–14 · D 15–18 · E 19–23).
- Medir cada frase en sílabas por segundo; regenerar la 18 si pasa de 5,8 o si el aire antes de «eran» queda por debajo de 0,4 s.
- Cotejar la toma contra este texto palabra por palabra y llenar `FRASES_VOZ` en
  `historia/src/shorts/animatic/sh01/tiempos.ts`: el animatic se reacomoda solo, sin rehacer planos.
- Pronunciación: «Huancavelica» (wan-ka-ve-LI-ka), «Ulloa» (u-YO-a).
