# sh05 · La plata sin sello · guion para la voz (V1, 2026-12-17)

**Estado:** listo para que Karma lo lea. **No se genera voz** (restricción de Karma, 17-dic): el texto exacto para el motor está en
`guion_voz.txt` (una frase por línea, con `[PAUSA n]`, `[SILENCIO n]` y `//`), y los tiempos estimados en `tiempos_estimados.json`
(`python3 medir_guion.py`). Fuentes y abreviaturas: `biblia.md` (Q = Quiroz 2013; C = Contreras ed. 2020, t. 3).

**Duración estimada (a 5,8 sílabas/s, regla 13):** 817 sílabas → **2:41 de voz** contando sin sinalefa (tira a largo) y **2:28** con
las 75 sinalefas del texto. Con cola (2,5 s) y epílogo en pantalla (3,5 s): **~2:34–2:47**. Ningún tramo pasa de 25 s sin una pausa de
1 s o más (`historia/CLAUDE.md` §8; lo comprueba `medir_guion.py`); ninguna frase pasa de 25 palabras.

Marcas: **negrita** = la palabra de énfasis (una por frase como máximo); `/` respiro corto; `//` respiro de 0,3 s escrito para que la
toma no acelere; `[PAUSA n]` aire después de la frase; `[SILENCIO n]` silencio con la música retirada. Tiempos = segundos estimados.

## 1. Ancla, gancho y promesa (0–10 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F01 | 0,0 | Virreinato del Perú, / mediados del siglo dieciocho. | Q p. 84 (adelantos de mercurio, comienzos de la década de 1750); Q pp. 59, 84 (Ulloa, 1758–1764) |
| F02 | 3,0 | En sus minas nacía una plata / que el rey **nunca** veía. | Q p. 84: plata piña «no registrada ni gravada» |
| F03 | 6,5 | Y los que más la pedían / eran sus **propios** oficiales. `[PAUSA 1.0]` | Q p. 92 |

*Promesa (regla 5):* ¿por qué los oficiales del rey querían una plata que el rey no veía? Se contesta en F20–F21 (93 s).

## 2. Cómo nace la piña (10–31 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F04 | 10,5 | Para sacar la plata, / el mineral molido se mezclaba con **mercurio**. | Q p. 59 (amalgamación); Barba; Bakewell p. 113 [EXT] |
| F05 | 14,5 | Esa pasta se exprimía en un paño / y se **calentaba**. | DLE *pella*; Barba II, XXIII [DEF][EXT] |
| F06 | 18,0 | El mercurio se iba en vapor, / y quedaba una masa de plata esponjosa: // la **piña**. `[PAUSA 1.0]` | DLE *piña*; Bakewell p. 116 [DEF][EXT] |
| F07 | 23,9 | Ese mercurio lo vendía el rey, / y muchas veces se lo adelantaba al minero **a crédito**: / lo pagaba después. `[PAUSA 0.8]` | Q p. 92 («azogue a crédito»); Q p. 84 («precios oficiales») |

## 3. La caja real, el sello y el impuesto (31–63 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F08 | 31,0 | Pero una piña todavía **no** era plata legal. | C p. 336; Q p. 92 |
| F09 | 34,2 | Había que llevarla a la **caja real**, / la oficina del tesoro del rey. | C p. 336 (el minero llevaba sus piñas a las cajas reales); C p. 302 |
| F10 | 38,6 | Ahí la fundían en una barra, / cobraban el impuesto del rey / y le ponían un **sello**. | C p. 336 («sello real»); Q p. 92 («barras selladas oficialmente») |
| F11 | 43,7 | Recién con el sello / se podía **pagar** con ella. `[PAUSA 1.0]` | C p. 336: «Desde ese momento, sus propietarios podían utilizarlas como medio de pago» |
| F12 | 47,3 | Ese impuesto se llamaba **quinto real**, / porque al principio era la quinta parte. | C p. 336 |
| F13 | 52,0 | En mil setecientos treinta y cinco, / el rey lo bajó a la **mitad**, / para evitar el contrabando: // el comercio a escondidas. | C p. 336 («para estimular la minería y evitar el contrabando»); Q p. 93 (contrabando: «contravenir un bando») |
| F14 | 59,0 | Una piña sin sello, / en cambio, / no le había pagado **nada** al rey. `[PAUSA 1.0]` | Q p. 92 («sin sellar ni quintar»); Q p. 84 |

*Entonces (sección):* la plata paga al rey cuando se sella; la piña, no.

## 4. Los oficiales reales: el puente (64–83 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F15 | 63,8 | En cada caja real, / cuatro **oficiales reales** cuidaban esa plata. | C p. 302 (contador, tesorero, factor y veedor; la plata, en una caja de tres llaves) |
| F16 | 68,0 | Uno, el **veedor**, / vigilaba justamente que toda se fundiera y pagara. | C p. 302: «velar por la correcta realización de la fundición y quintado del oro y plata» |
| F17 | 72,5 | Pero esos cargos se **compraban**. | Q p. 70 (desde 1633, «se vendían al mejor postor»); C pp. 302-303 |
| F18 | 74,5 | Y como habían pagado por él, / lo sentían un poco **suyo**: // carta libre para hacer negocios propios con el dinero del Estado. `[PAUSA 1.2]` | C p. 303: «su acceso pagado al cargo les daba cierto sentido de propiedad sobre el mismo y, por lo tanto, carta libre para realizar negocios privados a costa del dinero del Estado» |

*Puente dicho en voz alta (regla 2):* la frase de la fuente explica por qué un oficial del rey haría negocio con la plata del rey.

## 5. El golpe (83–102 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F19 | 83,0 | Y eran esos mismos oficiales / los que repartían ese **mercurio**. | Q p. 92 («los oficiales corruptos de las cajas reales en provincias imponían condiciones interesadas para los adelantos en mercurio») |
| F20 | 87,0 | Y a la hora de cobrarlo, // algunos le exigían al minero / que se lo pagara con **plata piña**. | Q p. 92 |
| F21 | 93,1 | Sin **sello**. `[SILENCIO 1.6]` | Q p. 92 («plata sin sellar ni quintar») |
| F22 | 95,2 | El minero se ahorraba el **impuesto**. | [INF] de Q p. 92 |
| F23 | 97,7 | Y el oficial se quedaba con una plata / que no figuraba en **ningún** libro. `[PAUSA 1.0]` | Q p. 84 («no registrada ni gravada») |

*Silencio después del golpe (regla 11):* la música se retira en «Y a la hora de cobrarlo», la imagen se detiene en «plata piña», y el
silencio de 1,6 s va **después** de «Sin sello».

## 6. Para qué servía y quién perdía (103–130 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F24 | 103,0 | La fuente no dice qué hizo cada oficial con su **piña**. | Q pp. 92-93 (honestidad, regla 9) |
| F25 | 106,3 | Pero sí dice que la plata piña era el medio **preferido** para comprar contrabando, / que traían barcos franceses, ingleses y holandeses. | Q p. 93: «La plata piña era el medio preferido para la adquisición de artículos de importación de contrabando»; franceses, ingleses y holandeses en el Pacífico sur |
| F26 | 114,4 | Y que los que más ganaban eran los comerciantes de **Lima**, / que sobornaban a aduaneros y jueces. `[PAUSA 1.0]` | Q p. 93 («sobornar a los oficiales de aduana y a los jueces del Tribunal del Consulado») |
| F27 | 120,7 | Así, el rey perdía **dos** veces. | [INF] síntesis de Q pp. 93 y 122 |
| F28 | 122,7 | Primero, el impuesto de la plata, / que nunca se selló. | Q p. 122 («el quinto real»), p. 92 |
| F29 | 125,9 | Después, el impuesto de la **mercancía**, / que entró a escondidas. `[PAUSA 1.2]` | Q p. 93 («derechos dejados de cobrar por comercio de importación»); p. 122 («la alcabala») |

## 7. Remate: lo que les pasó (130–163 s)

| # | s | Frase | Fuente |
|---|---|---|---|
| F30 | 130,5 | ¿Y alguna vez castigaron a los oficiales / que cobraban en **piña**? | Regla 27: la pregunta dice qué pregunta |
| F31 | 134,6 | En la fuente no aparece / ni un nombre / ni un **castigo**. `[PAUSA 0.8]` | Q pp. 92-93. **[VERIFICAR]** resto del cap. 1 de Q y cap. 5 de C |
| F32 | 138,4 | Lo que sí se sabe es qué le pasó / al que lo denunció: // el marino Antonio de **Ulloa**. | Q p. 92 y n. 77 (sus informes son la fuente del dato) |
| F33 | 143,5 | Gobernaba **Huancavelica**, / la mina de mercurio del rey. | Q p. 59 (gobernador desde noviembre de 1758) |
| F34 | 146,9 | Chocó con esos mismos intereses, / y en mil setecientos sesenta y cuatro / tuvo que **dejar** el Perú. `[PAUSA 1.0]` | Q p. 92 (raíces de la oposición a Ulloa) [INF]; p. 90 («vencieron a Ulloa»); p. 84 («tuvo que dejar el Perú en 1764») |
| F35 | 153,4 | Siete años después, / desde España, / se lo contó al rey **por escrito**. `[PAUSA 1.2]` | Q p. 92 y n. 57: «Informes de D. Antonio de Ulloa dirigidos a Carlos III», Cádiz, 14-IX-1771 |
| F36 | 158,2 | Era la plata que el rey **nunca** veía. | Anillo con F02 (regla 9) |
| — | 160,7 | *(cola 2,5 s: sello de la serie y último golpe de música)* | Regla 23 |
| — | 163,2 | *(epílogo en pantalla, sin voz, 3,5 s)* «la plata piña se siguió sacando de contrabando / después de la independencia» | Q p. 141; regla 28 |

## 8. Pero / por eso (entre secciones)

Ancla → **por eso** hay que saber cómo nace la piña → **pero** la piña no es legal → **por eso** existe la caja, el sello y el impuesto →
**pero** los que cuidaban la caja habían comprado su cargo → **por eso** pedían la piña (golpe) → **por eso** el rey perdía dos veces →
**pero** nadie fue castigado, y el que lo denunció se tuvo que ir.

## 9. Tabla de repeticiones (regla 19): dato → voz → pantalla

| Dato | Voz | Pantalla | ¿Choca? |
|---|---|---|---|
| Lugar y época | F01 | ficha «Virreinato del Perú · c. 1750» | No: la pantalla aporta el año aproximado |
| Minas | F02 | cinco ciudades de hoy | No |
| Mercurio | F04, F07, F19 | gota, saco «mercurio · azogue» | F19 lo **retoma** para decir quién lo repartía; la segunda mención de «a crédito» salió (19) |
| Piña | F06 | rótulo «piña · plata esponjosa» (sin repetir «en forma de cono»: lo muestra el dibujo) | No |
| Crédito | F07 | pagaré «debe» | No |
| Caja real | F09 | rótulo «caja real · Real Hacienda» | No: la voz ya dice «tesoro del rey», la pantalla no lo repite |
| Sello | F10, F11, F14, F21 | sello en tinta sobre la barra | Término clave (regla 10): se repite igual a propósito; F21 es el golpe |
| Impuesto | F10, F12, F22, F28, F29 | «quinto real · 1/5» → «1735 · diezmo · 1/10» | El nombre «quinto» y la cifra van una vez cada uno |
| 1735 | F13 | etiqueta «1735» | Voz y pantalla a la vez (regla de Gerson: el dato clave también se escribe) |
| Contrabando | F13 (define), F25 (usa) | rótulo en F13 | No |
| Cuatro oficiales | F15 | los cuatro cargos por nombre | No: la voz no los nombra (regla 26) |
| Veedor | F16 | rótulo «veedor · vigila la fundición» | La voz dice «vigilaba»; el rótulo resume. Aceptado: es el concepto nuevo |
| Venta del cargo | F17 | «en venta desde 1633» | No: el año va solo en pantalla |
| «carta libre» | F18 | la cita textual con su página | La voz cita a medias y la pantalla da la cita entera con la fuente |
| Golpe | F20–F21 | círculo rojo vacío del sello | Sin texto en pantalla |
| Contrabandistas | F25 | tres barcos con rótulo de nación | Se acepta: es el dato clave, corto |
| Dos pérdidas | F27–F29 | libro del rey con dos renglones tachados | F28 repite la idea de F14 como «entonces» de sección (`historia/CLAUDE.md` §8); si molesta en la escucha, F28 queda en «Primero, la plata.» |
| Ulloa | F32–F35 | «el marino Antonio de Ulloa», «gobernador 1758–1764», «Cádiz, 1771 · informes a Carlos III» | No: la pantalla da las fechas que la voz no dice |
| Anillo | F02 = F36 | — | Repetición deliberada (regla 9) |
| Epílogo | — | etiqueta propia | Solo en pantalla (regla 28) |

## 10. Recortables (si Karma lo quiere más corto)

- F12–F13 (el nombre del quinto y la rebaja de 1735): −11 s; el impuesto queda sin nombre, como en la V0.
- F16 (el veedor): −4 s.
- «que traían barcos franceses, ingleses y holandeses» (F25): −3 s; queda en pantalla.
- F32–F35 en dos frases («El que lo denunció, el marino Antonio de Ulloa, tuvo que dejar el Perú en mil setecientos sesenta y cuatro.»):
  −9 s.

## 11. Pase final de `direccion-historia` §7

- Lista negra: `grep` sin coincidencias. F30 abre con «¿Y alguna vez…»: no es «¿alguna vez te has preguntado…?», es la pregunta de la
  regla 27.
- Ningún adjetivo le dice al espectador qué sentir; el único juicio («carta libre…») es cita de la fuente.
- Prueba de fuego: con otro país y otro autor el guion no funciona (piña, caja real, 1735, Huancavelica, Ulloa).
- Pendiente: leerlo en voz alta con Karma; la toma de trabajo no se genera hasta su sí.
