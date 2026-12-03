# Ep. 2 · Bloque A: revisión del guion v5, cotejo y rótulos del riel (3 de diciembre de 2026)

Reúne tres pasadas independientes hechas por subagentes en Opus 5.5 y revisadas por el orquestador. Este documento dice qué se
corrige, dónde y qué queda abierto.

| Pasada | Informe | Resultado |
|---|---|---|
| Redacción (`escribidor-escribano`) | [`revision_escribano_v5_2026-12-03.md`](revision_escribano_v5_2026-12-03.md) | 34 hallazgos: 3 altos, 24 medios y 7 bajos. 21 tocan la voz y 12 solo la pantalla |
| Cotejo contra Quiroz, sin leer la fe anterior | [`revision_cotejo_v5_2026-12-03.md`](revision_cotejo_v5_2026-12-03.md) | Ninguna cifra, fecha ni nombre que dice la voz contradice el libro. 17 problemas: 5 medios (4 de pantalla, 1 de voz) y 12 leves |
| Rótulos del riel con `[VERIFICAR]` y las tres imágenes | [`verificar_riel_2026-12-03.md`](verificar_riel_2026-12-03.md), `linea.json`, `fuentes.md` | 3 de 10 cerrados con página; 7 siguen. Las tres imágenes siguen sin cotejo |

**Lo que comprobó el orquestador en el libro** (`bibliografia/quiroz-2013-texto/`), antes de aceptarlo: el «Mersey» (p. 142, n. 33);
«diez dólares la tonelada» (p. 165, n. 99); «procurador general de Londres … virtualmente nulo por motivo de usura» (p. 138); que la
crisis venga del secuestro mismo («Esta política provocó mayores problemas económicos y una caída de la inversión», p. 131), y que
Cochrane «se apropió» de las barras de plata (p. 132).

## 1. Por qué no se tocó `guion-v5.md`

Casi todo lo que piden los informes cae en uno de dos lugares:

- **La voz**: cambiar una frase pide una toma nueva en ElevenLabs, que esta cuenta no tiene conectada (bloque D), y mover las anclas
  de `linea.json` y `tomas_v5.md`. El guion es de Gerson (`historia/CLAUDE.md` §2): los cambios de voz se le proponen.
- **La pantalla**: los rótulos, flechas y sellos se escriben en `animatic_escenas.py`, que no se puede tocar hasta que Gerson avise.

Por eso el guion queda como está, con esta lista ordenada. Cuando se aplique, nace `guion-v6.md`.

## 2. Qué corregir, por prioridad

### 2.1 Errores de verdad (antes de cualquier render final)

| # | Dónde | Qué | Corrección | Toca | Origen |
|---|---|---|---|---|---|
| V1 | ESC 9, flecha | `NO LO LLEVAN A JUICIO` afirma algo que la n. 30 (p. 140) no dice | `JUICIO: NO REGISTRADO` (la lógica de `SIN PENA REGISTRADA`), o sacarla | pantalla | escribano 3, cotejo |
| V2 | ESC 9, voz | «Contra Kinder… un solo remedio: un juicio en Inglaterra.» perdió con el recorte del A3 la cautela «un mal mayor» | Devolver la cautela (frase propuesta en el informe del escribano, n.º 2) | voz | escribano 2, cotejo |
| V3 | `escenas.json`, s00 | `«NULO EN LA PRÁCTICA, POR USURA»` va entre comillas y no es textual: Quiroz dice «virtualmente nulo por motivo de usura» (p. 138) | Quitar las comillas o copiar la frase textual | pantalla | verificar_riel |
| V4 | ESC 2, voz | «con la economía por los suelos eran difíciles de vender»: en la p. 131 la crisis la provoca el secuestro mismo | Que la frase lo diga («el mismo secuestro había hundido la economía…»; texto en el cotejo) | voz | cotejo |
| V5 | ESC 9, pantalla | El 65 % de Quiroz va en el mismo plano que £1 854 700, cifra de Vizcarra calculada con el 75 % | Separarlas y atribuir cada una, o quitar el 65 % | pantalla | cotejo, verificar_riel |
| V6 | ESC 9, voz | «recibieron su comisión»: Quiroz dice «una comisión» (p. 179); «su» la confunde con el 0,5 % pedido a Gibbs | «una comisión» | voz | escribano, cotejo |

### 2.2 Cautelas perdidas en pantalla

| # | Dónde | Qué | Corrección |
|---|---|---|---|
| C1 | ESC 8 | `ADELANTOS: 12 % AL AÑO` pierde el «hasta» de la p. 166 | `HASTA 12 % AL AÑO` |
| C2 | ESC 9 | `SOLO SI SE JUSTIFICA…` pierde el «habría» de la p. 178 | `HABRÍA PAGADO SOLO SI…` |

### 2.3 Regla del canal: «el rey» con cara y nombre (§20.9)

Seis veces «el rey» en la voz de las ESC 1 a 3 y una en pantalla, sin decir cuál. La salida corta, sin dato nuevo, es cambiar «del rey»
por «de la Corona española», «realista» o «virreinato». Nombrar a Fernando VII es un dato que Quiroz no da en el texto del repositorio:
pide fuente antes. **Decide Gerson**.

### 2.4 Redacción (voz)

El vicio que más se repite es dar por sabido lo que la voz no dijo: «el mismo que lo había depuesto» (nadie contó la deposición),
«la vicepresidencia», «la otra pila», La Mar sin cargo y Quiroz nombrado en la ESC 1 sin presentarlo (su nombre completo llega en
la ESC 9). Además, «De ahí salen las dos deudas» no se sostiene: la deuda de Londres no sale de los préstamos del rey. Detalle y
propuestas: informe del escribano, n.º 4 a 21.

### 2.5 Pantalla

Cuatro rótulos a la vez en la ESC 5 (el máximo es dos, §5 del canal); Murrieta escrito antes de su ancla; `≥ 200 000` sin unidad
(`AL MENOS 200 000 PESOS`); `75 EN MONEDA` sin fuente. Detalle: informe del escribano, n.º 22 a 33.

### 2.6 Leves del cotejo

El sello `DESTITUIDO` de La Fuente viene de una pugna de facción (pp. 152-153), no de un castigo; el año de `LO DEPONE, 1823` no está en
el libro; «se cobró por su cuenta» atribuye un motivo («se apropió», p. 132); el 41 % colonial incluye también el contrabando; cinco
páginas mal puestas en las tablas «Línea» (el impago de 1826 está en la p. 140; los 14 millones, en las pp. 135-136). Lista completa en
el informe del cotejo.

## 3. El cierre de la ESC 1 (para el bloque D)

La toma actual termina con «En cada caso vamos a anotar quién se llevó qué, y qué le pasó.», que sube al final (−3,9 st con s02).

| | Frase | De |
|---|---|---|
| **A (recomendada)** | «En cada caso vamos a anotar lo que se llevó cada uno y lo que le pasó después.» | escribano |
| B | «En cada caso vamos a anotar dos cosas: lo que se llevó cada uno y lo que le pasó.» | escribano |
| C | «En cada caso vamos a anotar lo que se llevó cada uno. Y vamos a anotar también lo que le pasó.» | escribano |
| D | «En cada caso vamos a anotar quién se llevó qué. Y después, qué le pasó.» | auditoría de sonido §9.5 |

**Decidido por Gerson el 3 de diciembre de 2026: A**, después de la prueba en Higgsfield ([`prueba_voz_higgsfield_2026-12-03.md`](prueba_voz_higgsfield_2026-12-03.md)): fue la única que cayó al tono de s02 (+0,3 st). Entra en `guion-v6.md`.

A cambia la pregunta implícita («quién… qué») por una afirmación que cae en «después». Se elige al oír: se generan las candidatas y se
mide el tono final de cada una contra el comienzo de s02.

## 4. Los rótulos del riel y las imágenes

**Cerrados (3):** `h-witt-1825`, `h-pickett-1841` y `h-abogado-1823`, con página.

**Siguen `[VERIFICAR]` (7)**, cada uno con lo que falta escrito en `linea.json`:

- `h-cochrane` (retrato y licencia): Commons no respondió desde esta sesión.
- `h-bolsa-1825` (cómo se publicaban los precios): sin fuente abierta.
- `h-ricketts` (pabellón británico): sin fuente abierta. **Decisión posible de Gerson:** los barcos sin enseña, como ya están, y la
  marca sale de la pantalla sin dato nuevo.
- `h-vidal` (año del ofrecimiento): la memoria de 1855 está en una revista de la BNP que no abrió.
- `h-intereses` (25 % de Vizcarra contra 65 % de Quiroz): pide Mathew 1970.
- `h-doble` (conversión a soles de 1849): sin índice. **Decisión posible de Gerson:** dejar £3 613 800 sin conversión.
- `h-la-mar-1827` (fecha del premio y la devolución): pide Basadre, vol. 1, que no está en el repositorio. Una biografía en línea
  (sin abrir) pone el premio bajo Bolívar, 1824-1826: si se confirma, el hito va antes de 1827.

**Las tres imágenes sin cotejo** (Cochrane, la lista de precios, el pabellón) siguen así. Lo que trajo el buscador está en `fuentes.md`
como pista, no como fuente.

**Lo que nadie pudo resolver:** por qué un barco de guerra extranjero protegía la plata del contrabando (ESC 6). Es el paso clave del
mecanismo y no tiene página en el Quiroz del repositorio.

## 5. Para aplicar después (orden)

1. Gerson elige lo de §2.3 y los cambios de voz de §2.4 (o los rechaza).
2. Se escribe `guion-v6.md` con V2, V4, V6, el cierre de la ESC 1 y lo aprobado.
3. Tomas nuevas: solo las escenas que cambian (bloque D; ninguna de las ESC 5 y 7 tiene cambios altos o medios de voz).
4. Anclas en `linea.json` y `tomas_v5.md` (incluido el `despues_de` de M2); `linea_comprobar.py` sin errores.
5. Con el aviso de Gerson sobre el motor: V1, V3, V5, C1, C2 y §2.5 en `animatic_escenas.py`.

## Estado de la revisión (3 de diciembre de 2026)

Gerson confirmó todo lo recomendado: V2, V4, V6, «el rey» por la opción sin dato nuevo y el cierre A. Están aplicados en
[`guion-v6.md`](guion-v6.md), con las frases marcadas `<!-- CAMBIA v6 -->`. Faltan:

- las tomas nuevas de las ESC 1, 2, 3 y 9, en ElevenLabs cuando haya créditos (bloque D);
- las anclas;
- V1, V3, V5, C1, C2 y §2.5, en el animatic, cuando Gerson avise que el motor está libre.

Los cambios de redacción de §2.4 (n.º 4 a 21 del escribano) no entraron: no se confirmaron uno por uno.
