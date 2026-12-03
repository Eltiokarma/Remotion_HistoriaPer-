# Pesos de la colonia en soles de hoy: método y propuesta (Ep. 1)

**3 de diciembre de 2026.** Es una investigación con propuesta. No toca el guion, el código, `linea.json`, las escenas ni el audio. Decide Gerson.

**El pedido.** Gerson quiere que algunas cifras del Ep. 1, que hoy van en pesos, lleven en pantalla su equivalente en soles, para que el espectador se las imagine.

**El problema.** Una equivalencia entre un peso de 1758 y los soles de 2026 no es un dato: es una estimación, y su resultado depende del método. Según el método, un peso vale entre unos 100 y unos 25 000 soles. Por eso este documento elige un método, lo declara y lo marca como aproximación.

---

## 1. Lo que dice Quiroz

**Quiroz no convierte ninguna cifra a moneda de hoy.** Se buscó en todo el texto (`bibliografia/quiroz-2013-texto/Texto_extraido_por_pagina.txt`): «dólares», «soles», «valor actual», «precios constantes», «deflact», «equivalente a». Todas las cifras van en la moneda de su época.

**Su método es la proporción, no la conversión.** En el apéndice (pp. 535-539) mide la corrupción «como porcentaje del gasto gubernamental total y el producto bruto interno (PBI), respectivamente» (p. 535), y advierte que es «un cálculo provisional sujeto a revisiones». Para la colonia, el cuadro 1.2 (p. 125) da los montos «en millones de pesos corrientes y porcentajes». La proporción le sirve para comparar épocas sin convertir monedas.

**Cuando quiere que el lector imagine una suma, la compara con sueldos.** Es la p. 85, la misma que usa la ESC 0:

> «A través de medios ilícitos, Vega había ganado más de 30.000 pesos al año durante su mandato. Esta era una cifra extraordinaria si se considera que el salario legal anual de un oidor de Lima suponía entre 4.000 y 5.000 pesos, y el de un oficial de caja real, 400 pesos al año, mientras que a un trabajador minero libre se le pagaba 4 pesos a la semana o unos 200 pesos anuales.» (Q, p. 85)

**La única equivalencia de monedas que da** es de la república: «1 peso = 8 reales = 1 dólar americano» (Q, p. 546, nota del cuadro A.3). Los Ep. 2 y 3 ya la usaron para el siglo XIX.

**No da el jornal del mitayo.** No aparece «jornal» en el libro. El único sueldo de trabajador de la mina es el de la p. 85. `[VERIFICAR]` en otra bibliografía si se quiere el del mitayo.

### Lo que ya hizo la serie

Los Ep. 2 y 3 convierten pesos y libras a «soles de hoy», con asterisco y la nota fija `* conversión aproximada` al pie. La cifra va solo en pantalla: la voz no la dice. Su método toma 1 peso = 1 dólar (Q, p. 546), lo ajusta con el índice de precios al consumidor de EE. UU. y lo pasa a soles con el tipo de cambio del BCRP.

| Episodio | Año | 1 peso ≈ | Fuente |
|---|---|---|---|
| Ep. 2 | década de 1820 | 115 soles | `../002-saqueo-patriota/fuentes.md`, «Conversión aproximada a soles de hoy» |
| Ep. 3 | 1852 | 143 soles (de 137 a 148) | `../003-la-deuda-defraudada/fuentes.md`, «Conversión aproximada de pesos de 1852» |

Las dos notas dicen sus límites: son precios de EE. UU. y no del Perú, y miden poder de compra, no el peso de la suma en la economía de su tiempo. El Prólogo (000) y el Ep. 0·1 (001) no convierten nada.

---

## 2. Cuatro métodos, con sus fuentes

Los datos de hoy se consultaron el 3 de diciembre de 2026.

### A. Por contenido de plata

**Qué mide.** Cuánto valdría hoy la plata fina que tenía la moneda. Mide el metal, no lo que la moneda compraba.

**La moneda.** El peso era el real de a ocho. Las ordenanzas de 1728 fijaron para la plata, en España y en Indias, una ley de 11 dineros (916,6 milésimas) y una talla de 68 reales por marco, es decir, 8,5 pesos por marco. Desde 1772, una orden secreta de 1771 bajó la ley a 902,7 milésimas sin cambiar el peso, y otra orden secreta, de 1786, la bajó a 895,8.

- Javier de Santiago Fernández (Universidad Complutense de Madrid), «Legislación y reforma monetaria en la España borbónica», cuadro 2 y pp. 411-412 ([PDF](https://www.ucm.es/data/cont/docs/446-2013-08-22-14%20legisla.pdf)): la plata labrada desde 1728 «ya fuese en las cecas peninsulares o en las de Indias, tendría pureza argéntea de 11 dineros (916,6 milésimas) y talla de 68 en marco (3,38 grs. cada real)».
- Wikipedia, «Spanish dollar» ([enlace](https://en.wikipedia.org/wiki/Spanish_dollar)): «In 1728: $8.50 to a mark, 11⁄12 or 0.9167 fine (24.809 g fine silver)»; «In 1772: […] 0.9028 fine (24.443 g fine silver)». Cita a W. G. Sumner, *The American Historical Review* 3 (4), 1898, pp. 616-617, que estima la ley real de 1772 a 1821 en 0,89.

Con el marco de Castilla de 230,0465 g, el peso pesaba unos 27,06 g. La plata fina era esta:

| Años | Ley | Plata fina por peso | Fuentes |
|---|---|---|---|
| antes de 1728 | 930,6 (11 dineros y 4 granos), 67 reales por marco | ≈ 25,6 g | De Santiago `[VERIFICAR para la ceca de Lima]` |
| 1728-1771 | 916,6 | ≈ 24,8 g | De Santiago y Wikipedia |
| 1772-1785 | 902,7 | ≈ 24,4 g | De Santiago y Wikipedia |
| desde 1786 | 895,8 | ≈ 24,2 g | De Santiago `[VERIFICAR]` |

**El precio de hoy.** El BCRP publica la cotización diaria de la plata (serie PD04702XD, H. Harman): **43,14 dólares por onza troy el 1 de diciembre de 2026** ([API del BCRP](https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04702XD/json/2026-11-20/2026-12-03)). Kitco y Meltvalue daban unos 41,5 dólares el 26 de noviembre, igual que el BCRP ese día (41,50).

**El tipo de cambio.** BCRP, serie PD04640PD (tipo de cambio del sistema bancario según la SBS, venta): **3,477 soles por dólar el 2 de diciembre de 2026** ([API del BCRP](https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04640PD/json/2026-11-20/2026-12-03)). `[VERIFICAR]` antes de publicar: es una sola fuente, la oficial, y cambia cada día.

**Resultado.** 24,8 g ÷ 31,1035 g por onza × 43,14 dólares × 3,477 = **1 peso de 1758 ≈ 120 soles**. Antes de 1728 da unos 123; después de 1786, unos 117.

**El problema de este método.** La plata cambió de precio como nunca en el último año. La misma serie del BCRP marca 116,58 dólares el 28 de enero de 2026 y 40,87 el 24 de noviembre. El mismo peso valía unos **310 soles en enero y unos 115 en noviembre**: casi el triple en diez meses. Un número de pantalla que puede valer el triple o la tercera parte entre el guion y la publicación no sirve como serie.

| Mes (promedio, BCRP) | Dólares por onza |
|---|---|
| diciembre de 2025 | 65,5 |
| enero de 2026 | 90,9 |
| abril de 2026 | 75,7 |
| julio de 2026 | 58,6 |
| octubre de 2026 | 57,2 |
| noviembre de 2026 | 47,1 |

### B. Por precios (índice de precios de EE. UU.): el método de los Ep. 2 y 3

**Qué mide.** Cuánto haría falta hoy para comprar lo que se compraba con un dólar de entonces, con precios de EE. UU.

**Datos.** Official Data, calculadora de inflación de EE. UU. (IPC de 2026 = 337,511): 1 dólar de 1758 = 50,37 dólares de 2026 (IPC de 1758 = 6,7) ([1758](https://www.officialdata.org/us/inflation/1758?amount=1)). La página dice que de 1634 a 1773 usa datos de la American Antiquarian Society «using British pound equivalents», y desde 1774, los de Robert Sahr (Oregon State University). Otros años: 1690, 91,22; 1710, 82,32; 1776, 38,79; 1818, 26,58 ([1690](https://www.officialdata.org/us/inflation/1690?amount=1), [1710](https://www.officialdata.org/us/inflation/1710?amount=1), [1776](https://www.officialdata.org/us/inflation/1776?amount=1), [1818](https://www.officialdata.org/us/inflation/1818?amount=1)). In2013dollars da lo mismo para 1758 porque usa la misma serie, así que no cuenta como segunda fuente. `[VERIFICAR]` con John J. McCusker, *How Much Is That in Real Money?* (American Antiquarian Society, 2.ª ed., 2001), que no se abrió.

**Resultado.** 50,37 × 3,477 = **1 peso de 1758 ≈ 175 soles**. El peso de 1690 da unos 320; el de 1710, unos 290; el de 1776, unos 135, y el de 1818, unos 90.

**Sus problemas.** Antes de 1774 son precios de las colonias británicas de Norteamérica, expresados en libras, no precios del Perú. Además, el factor cambia mucho dentro del episodio: el mismo peso vale 320 soles con Cañete y 90 con Pezuela. Ese cambio sale del índice de EE. UU., no de nada que diga el libro.

### C. Por sueldos: el método de Quiroz en la p. 85

**Qué mide.** Cuántos años de trabajo de un trabajador común costaba esa suma, puestos en lo que hoy cobra en un año un trabajador comparable. Mide esfuerzo humano, que es lo que el espectador puede imaginar.

**Entonces.** Un trabajador minero libre ganaba 4 pesos a la semana, unos 200 pesos al año (Q, p. 85).

**Hoy.** La remuneración mínima vital es de 1230 soles desde el 1 de octubre de 2026 (Decreto Supremo 015-2026-TR, publicado el 28 de septiembre de 2026). La remuneración mínima minera, que es la mínima vital más un 25 %, «se eleva a S/ 1,537.50» (El Peruano, 1 de octubre de 2026, [enlace](https://elperuano.pe/noticia/305879-desde-hoy-rige-la-nueva-rmv-sueldo-minimo-sube-a-s-1230-y-cambia-otros-conceptos-laborales); el decreto, en [LP Derecho](https://img.lpderecho.pe/wp-content/uploads/2026/09/DS-015-2026-TR-LPDerecho.pdf)). `[VERIFICAR]` la cifra minera en el texto del decreto o en el portal del MTPE: la tomé solo de la nota de El Peruano.

**Resultado.** Un trabajador minero con sueldo mínimo cobra hoy 1537,50 × 12 = 18 450 soles al año, o 21 525 con las dos gratificaciones (julio y diciembre). Entonces **1 peso de 1758 ≈ 18 450 ÷ 200 a 21 525 ÷ 200, es decir, entre 92 y 108 soles: unos 100 soles**. Con la mínima vital general, en vez de la minera, daría entre 74 y 86.

**Sus problemas.** Supone que el trabajador libre de 1758 y el minero con sueldo mínimo de 2026 ocupan un lugar parecido en su sociedad, y eso es una suposición. El sueldo de la p. 85 es de los años de Ulloa: llevarlo a 1690 o a 1818 es estirarlo. Y la cifra cambia cuando sube el sueldo mínimo: el segundo tramo del decreto lo llevará a 1300 soles en el primer semestre de 2027 (de 1537,50 a 1625 la minera, un 6 % más).

### D. Por proporción del PBI

**Qué mide.** Cuánto pesaría hoy una suma que fuera la misma fracción de la economía. Es la vara de Quiroz (cuadro 1.2, columna VI) aplicada al Perú de hoy.

**Datos.** PBI del virreinato en la década de 1750: 48 millones de pesos (Q, cuadro 1.2, p. 125; estimado con la plata como el 10 % del PBI). PBI del Perú en 2025, a precios corrientes: **1 194 448 millones de soles** (INEI, *Informe técnico n.º 01: Producto Bruto Interno Trimestral 2025*, anexo 12, «Producto bruto interno trimestral por tipo de gasto», [PDF](https://cdn.www.gob.pe/uploads/document/file/9485093/7765400-01-informe-tecnico-pbi-trimestral-2025.pdf)). `[VERIFICAR]` con la serie anual del BCRP, que no se pudo abrir desde esta sesión. El dato es coherente con el crecimiento nominal de 9,5 % de 2025 que informa el BCRP.

**Resultado.** 1 194 448 millones ÷ 48 millones = **1 peso de la década de 1750 ≈ 25 000 soles**. Con el PBI de cada década del cuadro 1.2, va de unos 17 500 (1770-1779) a unos 44 000 (1700-1709).

**Sus problemas.** No traduce a algo que se compra: dice cuánto pesaba la suma en la economía. Y el territorio no es el mismo: hasta 1776, el PBI de Quiroz incluye el Alto Perú (nota a del cuadro 1.2), y la población era otra. Aplicado a sumas de varios años, da cifras absurdas: los «cien millones» del fiscal en diez años equivaldrían a 4,4 billones de soles, más de tres veces el PBI del Perú de hoy.

### Cuánto difieren

| Método | Qué mide | 1 peso de 1758 ≈ | Envejece por |
|---|---|---|---|
| A. Plata | el metal de la moneda | 120 soles (115 a 310 en 2026) | el precio de la plata, cada día |
| B. Precios de EE. UU. | lo que compraba, con precios de EE. UU. | 175 soles | el tipo de cambio; poco por el índice |
| C. Sueldos | años de trabajo de un trabajador minero | 100 soles (92 a 108) | el sueldo mínimo, una vez al año o menos |
| D. PBI | el peso de la suma en la economía | 25 000 soles | el PBI, una vez al año |

**A, B y C caen en la misma franja: de 100 a 175 soles por peso.** Coinciden también con los Ep. 2 y 3 (115 y 143). **D queda unas 200 veces arriba**: mide otra cosa, y el episodio ya la dice en porcentajes en la ESC 9.

---

## 3. Las cifras en pesos del guion v6

| Escena | Frase de la voz | Monto | Año | ¿Conviene? |
|---|---|---|---|---|
| ESC 0 | «el interino había ganado por medios ilícitos más de treinta mil pesos al año» | 30 000 al año | 1755-1758 | **Sí** |
| ESC 0 | «Un trabajador libre de la mina recibía unos doscientos» | 200 al año | ca. 1758 | Es el ancla del método: va en la nota, no como cifra |
| ESC 2 | «el conde de Cañete lo compró por doscientos cincuenta mil pesos» | 250 000 | década de 1690 | **Sí, con cautela** |
| ESC 3 | «De ese negocio, de unos tres millones de pesos, el virrey se quedó con la cuarta parte» | 3 000 000 y su cuarta parte | ca. 1707-1710 | No: la pantalla ya usa `25 %`, y una cifra en soles competiría con la fracción |
| ESC 3 | «los franceses se habían llevado cerca de cien millones de pesos en plata» | 100 000 000 en 10 años | 1700-1710 | Opcional |
| ESC 4 | (solo pantalla) `TRIBUTO … ENTRE 4 Y 9 PESOS` | 4 a 9 al año | sin fecha en la pantalla | No en soles: mejor en semanas de trabajo (ver abajo) |
| ESC 6 | «el soborno acostumbrado de ese puesto: diez mil pesos» | 10 000 | 1761-1762 | **Sí** |
| ESC 8 | «le exigieron fiadores, por cien mil pesos» | 100 000 | 1776 | No: dos cifras seguidas |
| ESC 8 | «lo demandaron por más de setecientos cincuenta mil» | 750 000 | 1776 | **Sí** |
| ESC 9 | «unos dos millones de pesos al año» · «tres millones y medio» · «cuarenta y ocho millones» | 2,0 · 3,4 · 48 millones al año | 1750-1759 | **No**: la escena enseña dos varas de medir, y los soles serían una tercera |
| ESC 10 | «a cambio de trescientos mil pesos de unos comerciantes» | 300 000 | 1818 | No: el sueldo de 1758 no alcanza a 1818, y la escena ya carga la transición |

**Por qué estas cuatro.** Son sumas sueltas y no porcentajes. Están cerca de los años de Ulloa, donde el sueldo de la p. 85 vale. Y en tres de ellas los tres métodos de poder de compra dan casi lo mismo, así que el número es robusto. Cañete es la excepción: va con cautela porque es de sesenta años antes.

### Equivalencias por método (soles de diciembre de 2026)

Los montos de sueldos van con la remuneración mínima minera por 12 y por 14 pagos. Cada columna usa la plata fina y el índice del año de la cifra.

| Cifra | A. Plata | B. Precios de EE. UU. | C. Sueldos | D. PBI | **Rótulo propuesto** |
|---|---|---|---|---|---|
| 30 000 pesos al año (ESC 0) | 3,6 millones | 5,3 millones | 2,8 a 3,2 millones | 750 millones | **≈ 3 millones al año** |
| 250 000 pesos (ESC 2) | 31 millones | 79 millones | 23 a 27 millones | 6600 millones | **≈ 25 millones** |
| 10 000 pesos (ESC 6) | 1,2 millones | 1,8 millones | 0,9 a 1,1 millones | 210 millones | **≈ 1 millón** |
| 750 000 pesos (ESC 8) | 88 millones | 100 millones | 69 a 81 millones | 13 000 millones | **≈ 75 millones** |
| *Opcional:* 100 millones de pesos en 10 años (ESC 3) | 12 000 millones | 29 000 millones | 9200 a 10 800 millones | — (absurdo) | ≈ 10 000 millones |

Para controlar, otras cifras: los 200 pesos del trabajador son, por construcción, un año de sueldo mínimo minero (18 450 a 21 525 soles); el tributo de 4 a 9 pesos da de 370 a 970 soles por sueldos; los 2,0 millones desviados al año en la década de 1750 dan unos 200 millones por sueldos y unos 50 000 millones por PBI (el 4 % de Quiroz aplicado al PBI de hoy).

**Cuentas.** Plata: monto × gramos finos ÷ 31,1035 × 43,1421 × 3,477. Precios: monto × factor del año × 3,477. Sueldos: monto × 92,25 o 107,63. PBI: monto × 1 194 448 millones ÷ PBI de la década en el cuadro 1.2 (45, 27, 57 y 68 millones para las décadas de 1690, 1700, 1760 y 1770).

---

## 4. Recomendación

### El método: por sueldos

**Para el Ep. 1 recomiendo el método por sueldos (C).** Tiene cinco razones:

1. **Es el gesto de Quiroz.** En la p. 85 mide la ganancia de Vega contra los sueldos de un oidor, de un oficial de caja y de un trabajador minero. El método solo continúa esa cuenta hasta hoy.
2. **Sus dos extremos son peruanos y tienen fuente**: el libro por un lado y la remuneración mínima minera por el otro. No pasa por precios de Filadelfia ni por el mercado de metales de Londres.
3. **Es lo que el episodio ya enseña.** La ESC 0 dice `MÁS DE 150 VECES`, y la ESC 9 traduce los dos millones en «el sueldo de un año de diez mil trabajadores libres de la mina». Los soles serían la misma unidad, contada en la moneda del espectador.
4. **Envejece despacio.** El sueldo mínimo cambia una vez al año o menos; la plata cambió casi al triple en diez meses.
5. **Cae en la franja de los Ep. 2 y 3.** Un peso de 1758 da unos 100 soles por sueldos; los Ep. 2 y 3 dan 115 y 143 para el siglo XIX. Quien vea la serie seguida no encontrará un salto que pida explicación.

**Por qué no los otros.** La plata (A) mide el metal y su precio no se sostiene de un mes a otro. Los precios de EE. UU. (B) son de otro país y, antes de 1774, de colonias británicas en libras; se quedan como control en `fuentes.md`. El PBI (D) es la vara de Quiroz, pero ya está en la ESC 9 como porcentaje: pasarla a soles sería una tercera vara en una escena hecha para dos.

**Para la serie.** Los Ep. 2 y 3 quedan como están: su método está aprobado y da números de la misma franja. Desde el Ep. 1, la regla de la sección 6 pide el método por sueldos cuando la bibliografía da el sueldo de un trabajador de la época. Cambiar los Ep. 2 y 3 lo decide Gerson, y para eso falta un sueldo del siglo XIX con fuente `[VERIFICAR]`.

### Cómo se declara

**Solo en pantalla, no en la voz.** Es la regla que ya siguen los Ep. 2 y 3 («Lo que va en pantalla no se lee en voz alta: […] su equivalente en soles de hoy»). Si la voz lo dijera, sumaría una cifra por frase al límite de seis datos nuevos por minuto, y la ESC 0 ya va cargada.

**Con el asterisco de la serie** (`≈ … DE SOLES DE HOY*`) y una nota al pie. La primera vez, en la ESC 0, la nota dice el método completo; después basta la corta.

**Cuándo entra.** La línea en soles entra en el respiro que sigue a la cifra en pesos, nunca junto con ella, para no pasar de dos rótulos nuevos a la vez. La nota al pie cuenta como uno de esos dos.

### Texto exacto de los rótulos

Va en mayúsculas, como los demás rótulos del episodio, y escribe «soles» con todas sus letras, como los Ep. 2 y 3. El símbolo `S/` queda para las tablas y los documentos.

**Nota larga, una sola vez (ESC 0, al pie):**

`* EQUIVALENCIA APROXIMADA, CÁLCULO NUESTRO: NO ESTÁ EN QUIROZ · 200 PESOS DE 1758, EL SUELDO DE UN AÑO DE UN TRABAJADOR DE LA MINA, = UN AÑO DE SUELDO MÍNIMO MINERO DE 2026`

Si no cabe en un renglón legible, va en dos:

`* EQUIVALENCIA APROXIMADA, CÁLCULO NUESTRO: NO ESTÁ EN QUIROZ`
`UN AÑO DE TRABAJO EN LA MINA: 200 PESOS EN 1758, UNOS 20 000 SOLES EN 2026`

**Nota corta, en las demás escenas (al pie):**

`* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO`

**Las cuatro líneas en soles:**

| Escena | Va debajo de | Rótulo |
|---|---|---|
| ESC 0 | `MÁS DE 30 000 PESOS AL AÑO · SEGÚN ULLOA` | `≈ 3 MILLONES DE SOLES DE HOY AL AÑO*` |
| ESC 2 | `250 000 PESOS · DÉCADA DE 1690` | `≈ 25 MILLONES DE SOLES DE HOY*` |
| ESC 6 | `SOBORNO NEGADO: 10 000 PESOS` | `≈ 1 MILLÓN DE SOLES DE HOY*` |
| ESC 8 | `DEMANDAS: MÁS DE 750 000 PESOS` | `≈ 75 MILLONES DE SOLES DE HOY*` |

En la ESC 0 conviene que la línea en soles entre en la pausa de 1,5 s que sigue a «unos doscientos», después de la llave `MÁS DE 150 VECES`, junto con la nota larga. Así el espectador ya vio el ancla (el trabajador) antes de leer el método.

**Alternativa para el tributo (ESC 4), sin soles:** `ENTRE 4 Y 9 PESOS: DE UNA A DOS SEMANAS DE TRABAJO EN LA MINA` (Q, p. 85: 4 pesos a la semana). Es cálculo nuestro, y hay que comprobar antes que el tributo y el sueldo son de la misma época `[VERIFICAR]`.

### Riesgos

- **Anacronismo.** Un peso de 1758 compraba otra canasta, y un trabajador minero de 2026 no vive como uno de 1758. La equivalencia traduce años de trabajo, no lo que se compraba. Por eso dice «por sueldos» y no «valía».
- **Falsa precisión.** Se redondea a una o dos cifras significativas («≈ 3 millones», no «3 228 750») y siempre va con «≈». Entre métodos, la misma suma varía al menos un 50 %.
- **El número cambia.** Por sueldos, cambia con el sueldo mínimo: en 2027 sube un 6 %. Por plata cambiaría cada día, y en 2026 se movió casi al triple. Se fecha la cuenta en `fuentes.md` y se rehace si se publica después de un alza.
- **Sueldo estirado a otra época.** El sueldo de la p. 85 es de los años de Ulloa. Para Cañete (década de 1690), el método por precios da 79 millones y no 25. Si Gerson prefiere no arriesgar, se quita la ESC 2 y quedan tres.
- **Que parezca de Quiroz.** El libro no convierte nada. «Cálculo nuestro» va en la nota, y `fuentes.md` dice el método.
- **Que se lea como suma de hoy.** «Soles de hoy» puede entenderse como «Vega se llevó 3 millones de soles»; la nota «equivalencia aproximada» lo corrige. La voz no lo dice, así que no compite con lo que el libro afirma.
- **Contradicción aparente con los Ep. 2 y 3.** Son métodos distintos que caen en la misma franja. Si un comentario lo señala, la respuesta está en `fuentes.md` de cada episodio.
- **Carga.** Cada línea en soles es un dato más en pantalla. En la ESC 0, que es el gancho, se mide con `npm run escaleta` antes de aprobarla.

---

## 5. El nombre de la moneda

Desde el 15 de diciembre de 2015 la moneda se llama **sol**, no «nuevo sol», y su símbolo es **S/**, sin el punto de «S/.». Lo dispuso la Ley 30381, publicada el 14 de diciembre de 2015 en El Peruano ([norma](https://busquedas.elperuano.pe/dispositivo/NL/1322623-1)). El BCRP reglamentó el cambio con la Circular 047-2015-BCRP, del 18 de diciembre de 2015 ([PDF](https://www.bcrp.gob.pe:443/docs/Transparencia/Normas-Legales/Circulares/2015/circular-047-2015-bcrp.pdf)), y aclaró que cambia la denominación, no el valor. La Circular 027-2016-BCRP permitió las dos formas hasta el 31 de diciembre de 2017 ([PDF](https://www.bcrp.gob.pe/docs/Transparencia/Normas-Legales/Circulares/2016/circular-027-2016-bcrp.pdf)). El BCRP lo difundió con el afiche «Hable y escriba en soles» ([PDF](https://www.bcrp.gob.pe/docs/Billetes-Monedas/afiche-hable-y-escriba-en-soles.pdf)).

**Recomendación.** En pantalla, «soles» con todas sus letras, como en los Ep. 2 y 3. En tablas y documentos, `S/` seguido de un espacio y la cifra: `S/ 1230`. Nunca «nuevos soles» ni «S/.». El pedido de Gerson dice «Nuevos Soles»: la moneda que quiere es esta, con su nombre de hoy.

---

## 6. Regla corta para la dirección (para añadir después)

> **Soles de hoy.** Una cifra en pesos puede llevar en pantalla su equivalente en soles, nunca en la voz. Se convierte por sueldos: la suma se mide en años de sueldo de un trabajador de su época, según la bibliografía, y esos años se pasan a lo que cobra hoy un trabajador comparable con sueldo mínimo. Va redondeada a una o dos cifras, con «≈», el asterisco y la nota `* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO`; la primera vez en el episodio, la nota dice el método entero. No se convierten porcentajes ni sumas de varios años, y no va más de una línea en soles por escena. El cálculo, con su fecha, va en `fuentes.md`, y se rehace si cambia el sueldo mínimo antes de publicar. Si la bibliografía no da un sueldo de la época, se usa el método de los Ep. 2 y 3 (precios de EE. UU.) y la nota lo dice.

---

## 7. Lo verificado y lo pendiente

**Con dos fuentes:** la ley y el peso del real de a ocho de 1728 y 1772 (De Santiago y Wikipedia con Sumner); el precio de la plata a fines de noviembre de 2026 (BCRP, Kitco y Meltvalue); el nombre y el símbolo del sol (Ley 30381 y circulares del BCRP).

**`[VERIFICAR]`, con una sola fuente o sin abrir:**

- la ley anterior a 1728 en la ceca de Lima (930,6) y la de 1786 (895,8): solo De Santiago;
- la remuneración mínima minera de 1537,50 soles: solo la nota de El Peruano; falta el texto del decreto;
- el PBI de 2025 (1 194 448 millones): solo el INEI; falta la serie del BCRP;
- el tipo de cambio de 3,477: solo el BCRP, oficial; se actualiza el día del render;
- el índice de precios de EE. UU. de 1690 a 1773: una sola serie (American Antiquarian Society, vía Official Data); falta McCusker;
- el jornal del mitayo: no está en Quiroz;
- que el tributo de 4 a 9 pesos y el sueldo de 200 pesos sean de la misma época, si se usa la alternativa de la ESC 4.

**Lo que no se hizo:** no se tocó el guion, el código, `linea.json`, las escenas ni el audio. Si Gerson aprueba, la conversión se copia a `fuentes.md` («Conversión aproximada a soles de hoy») y los rótulos pasan al guion v7.
