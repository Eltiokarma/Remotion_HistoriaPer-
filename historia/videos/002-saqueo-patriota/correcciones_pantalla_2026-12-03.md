# Ep. 2 · Correcciones de pantalla propuestas por la sesión «rigor» (3 de diciembre de 2026)

Para la sesión «Ep. 2 · pantalla», dueña de `animatic_escenas.py`. Aquí no se editó ese archivo. Son los cinco pendientes de
`revision_escribano_v5_2026-12-03.md` (n.º 3, 23, 24, 25 y 27) que no tocan la voz, y uno más que sale del mismo cotejo (el
acta de Kinder). Cada uno lleva la cita de Quiroz (`historia/bibliografia/quiroz-2013-texto/Texto_extraido_por_pagina.txt`)
que lo sostiene. Las líneas son las de `animatic_escenas.py` en `main` el 3 de diciembre (commit `f76c15b`); si se movieron,
buscar por el texto.

## Resumen

| # | Escribano | Dónde | Hoy | Cambio | Estado en el animatic |
|---|---|---|---|---|---|
| 1 | n.º 23 | l. 543, pieza `FORTUNA`, `titulo=` | `FORTUNA DE ≥ 200 000 PESOS` | `FORTUNA: AL MENOS 200 000 PESOS` | Aplicar |
| 2 | n.º 24 | l. 642, ventana `V_CONSIG`, `Tx(...)` | `ADELANTOS: 12 % AL AÑO` | `ADELANTOS: HASTA 12 % AL AÑO` (y `EL DOBLE` → `HASTA EL DOBLE`, l. 644) | Aplicar |
| 3 | n.º 25 | l. 665, ventana `V_CLAY`, `Tx(...)` | `75 EN MONEDA` | `75 · EL RESTO` | Aplicar |
| 4 | n.º 3 | flecha de castigo tachada de Kinder | `NO LO LLEVAN A JUICIO` | No ponerla. Si se repone: `JUICIO: NO REGISTRADO` | **Ya no está** en el animatic; queda en `guion-v6.md` (l. 669) |
| 5 | — (sale del n.º 2 y 3) | l. 759, pieza `ACTA_KINDER`, segunda línea de `texto=` | `REMEDIO: UN JUICIO EN INGLATERRA` | `REMEDIO: UN JUICIO, «UN MAL MAYOR»` | Aplicar (opcional, recomendado) |
| 6 | n.º 27 | plano de «la mitad de lo que dejara el guano» | `GIBBS LE ENTREGA ESA PLATA A MURRIETA SIN QUE PASE POR EL GOBIERNO` | No ponerlo ahí. Si se quiere, después de «Terminaron eligiendo a otra casa» y sin «Murrieta» antes | **Ya no está** en el animatic; queda en `guion-v6.md` (l. 667) |

## 1. `FORTUNA DE ≥ 200 000 PESOS` → `FORTUNA: AL MENOS 200 000 PESOS`

**Por qué.** El «≥» no se lee al oído ni de un vistazo (escribano n.º 23). La unidad ya está; falta decirlo con palabras, y las
palabras son de Quiroz.

**Cita.** Q, p. 143: «fondos públicos hasta amasar una fortuna de al menos 200.000 pesos.³⁶» (n. 36: Barrère al Ministre des
Affaires Étrangères, Lima, 4 de abril de 1831, C. P., Pérou, vol. 4, f. 167v, AMAE). La voz dice «hasta juntar al menos
doscientos mil pesos»: rótulo y voz quedan iguales.

**Cambio exacto (l. 543):**

```python
# antes
titulo="FORTUNA DE ≥ 200 000 PESOS"
# después
titulo="FORTUNA: AL MENOS 200 000 PESOS"
```

Son 31 caracteres frente a 26; la ficha mide 400 px a `tam=26`. Si no cabe en un renglón, que el constructor lo diga (no se
achica la letra).

## 2. `ADELANTOS: 12 % AL AÑO` → `ADELANTOS: HASTA 12 % AL AÑO`

**Por qué.** La voz dice «hasta el uno por ciento al mes» y la línea de arriba en la misma ventana dice `HASTA 1 % DE INTERÉS AL
MES · SEGÚN QUIROZ`. La barra convierte un tope en una tasa fija (escribano n.º 24).

**Cita.** Q, p. 166: «fondos a un interés elevado que llegó hasta el uno por ciento mensual». El 12 % es cuenta nuestra `[INF]`
(1 % al mes, sin capitalizar; `guion-v6.md`, ESC 8, «Fuente»).

**Cambio exacto (l. 642 y 644):**

```python
# antes
rect(1500, 760, 560, 64, "#b3261e", doc), Tx("ADELANTOS: 12 % AL AÑO", 1500, 760, doc + 0.2, 28, fuente="maquina", w=540, respaldo=False),
...
Tx("EL DOBLE", 1640, 930, doc + 2.6, 40, fuente="imprenta", w=400),
# después
rect(1500, 760, 560, 64, "#b3261e", doc), Tx("ADELANTOS: HASTA 12 % AL AÑO", 1500, 760, doc + 0.2, 28, fuente="maquina", w=540, respaldo=False),
...
Tx("HASTA EL DOBLE", 1640, 930, doc + 2.6, 40, fuente="imprenta", w=400),
```

`HASTA EL DOBLE` sigue la misma lógica: el 12 % es el techo, así que solo en el techo es el doble del 6 % de Londres (Q,
p. 137). Si la sesión «pantalla» prefiere no tocar `EL DOBLE`, el n.º 2 se sostiene solo; lo que no se puede es dejar
`12 % AL AÑO` sin «HASTA». A 28 px, 28 caracteres de máquina caben en los 540 px de la barra (unos 470 px); si el constructor
dice que no, ensanchar la barra, no achicar la letra.

## 3. `75 EN MONEDA` → `75 · EL RESTO`

**Por qué.** Clay no dice cómo se pagó el resto; «en moneda» es nuestro (escribano n.º 25).

**Cita.** Q, p. 167, n. 105 (Clay a Buchanan, Lima, 11 de enero de 1848): «Lo más notable es que el gobierno peruano aceptó sus
depreciados papeles, que ahora tienen un descuento de alrededor de 80 por ciento del valor nominal, como pago de una cuarta parte
de la suma producida por la venta del guano». La nota no dice nada de las otras tres cuartas partes: ni «moneda», ni «dinero»,
ni «al contado». Por eso tampoco vale `75 EN DINERO`.

**Cambio exacto (l. 665):**

```python
# antes
Tx("75 EN MONEDA", 810, 400, cua + 1.1, 40, fuente="maquina", w=800, respaldo=False),
# después
Tx("75 · EL RESTO", 810, 400, cua + 1.1, 40, fuente="maquina", w=800, respaldo=False),
```

**Ojo, para Gerson (no es de este encargo):** la suma `EL ESTADO RECIBE: 75 + 5 = 80` (l. 674) supone que esas 75 llegaban
enteras. Es una inferencia nuestra (`[INF]`, ya declarada en `guion-v6.md`, ESC 8): la nota de Clay no lo dice. Se puede dejar
como cuenta del ejemplo, pero no es un dato del libro.

## 4. La flecha `NO LO LLEVAN A JUICIO`

**Hoy no está en `animatic_escenas.py`** (el acta de Kinder solo lleva el sello `SIN PENA REGISTRADA` y la flecha de denuncia
`NO DEVUELVE LOS BONOS`). No hay nada que quitar. Si alguien la repone desde el guion (`guion-v6.md`, ESC 9, viñeta «El recorrido
de los sellos»), que no sea con ese texto.

**Por qué.** La nota 30 no dice que no se le llevó a juicio; dice que el juicio sería un mal mayor.

**Cita.** Q, p. 140, n. 30 (Olmedo y Paredes al Ministerio de Relaciones Exteriores, Londres, 15 de mayo de 1826, n.° 31,
AMRE): «El único remedio de este mal es entrar en un litis que debe reputarse como un mal mayor siendo como son sumamente
dilatorios y extremadamente costosos los pleitos en este país, en donde poca o ninguna protección deben esperar los extranjeros
especialmente los que no pertenecen a estados reconocidos».

**Si se repone:** `JUICIO: NO REGISTRADO`, en la misma lógica que `SIN PENA REGISTRADA`. En `linea.json` se quitó la pieza
`flecha-castigo-tachada-no-lo-llevan-a-juicio` del hito `h-kinder-sello` para que la línea no la pida.

## 5. El acta de Kinder: `REMEDIO: UN JUICIO EN INGLATERRA` → `REMEDIO: UN JUICIO, «UN MAL MAYOR»`

**Por qué.** Es el hallazgo alto n.º 2 del escribano, del lado de la pantalla: el recorte del A3 quitó de la voz la cautela de
la nota 30, y el acta repite solo la mitad que suena a salida. Mientras la voz no se regrabe (no es de esta sesión), el acta puede
devolver la cautela sin tocar la toma. Las comillas son textuales («un mal mayor», n. 30); «en Inglaterra» lo sigue diciendo la
voz en ese momento.

**Cambio exacto (l. 759):**

```python
# antes
texto=["NO ENTREGÓ EL DINERO CONVENIDO", "REMEDIO: UN JUICIO EN INGLATERRA"]
# después
texto=["NO ENTREGÓ EL DINERO CONVENIDO", "REMEDIO: UN JUICIO, «UN MAL MAYOR»"]
```

Es opcional (decide la sesión «pantalla» o Gerson): el texto actual no es falso, solo incompleto.

## 6. Murrieta antes de su ancla

**Hoy no pasa en el animatic.** La ficha `MURRIETA`, su flecha `LA ELIGEN` y el rótulo del riel `ELIGEN A MURRIETA`
(`animatic_construir.py`, l. 83) entran con el hito `h-murrieta-1849`, anclado a «Terminaron eligiendo a otra casa», que en la
voz va después de «la mitad de lo que dejara el guano» (`linea_comprobar.py` lo confirma: el orden está bien). La ventana
`V_CANJE` dice `SE PAGA CON LA MITAD DEL GUANO VENDIDO EN GRAN BRETAÑA`, sin Murrieta.

Lo que sobra está en el guion (`guion-v6.md`, ESC 9, viñeta de «la mitad de lo que dejara el guano»): `GIBBS LE ENTREGA ESA
PLATA A MURRIETA SIN QUE PASE POR EL GOBIERNO` (V, p. 26). **No ponerlo en ese plano.** Si se quiere ese dato en pantalla, va
después de «Terminaron eligiendo a otra casa», como segunda línea de la ficha `MURRIETA`, con su fuente: `V, P. 26` (no es
Quiroz; hay que leer esa página de V antes, porque esta sesión no la tuvo).

## Lo que no se propone aquí

- Los demás hallazgos de pantalla del escribano (n.º 20, 21, 22, 26, 31, 32, 33) no estaban en este encargo.
- Nada de esto cambia la voz ni un `ancla_voz`.
