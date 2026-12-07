# 22 · La cuenta del interino con su proporción verdadera

Propuesta de la auditoría `videos/005-la-plata-y-el-mercurio/auditoria_cuenta_2026-12-07.md` para el tramo de la cuenta del
Ep. 1 (ESC 0, ventana `V_CUENTAS`, 0:48–0:60 del episodio). Hecha el 7 de diciembre de 2026. **No toca el episodio**: es
una muestra de laboratorio; se integra solo si Karma (y Gerson) la aprueban.

**Estado:** render técnico correcto (cuadros fijos y previa de 12 s a media escala) y revisión visual del agente;
**sin aprobar**.

| | |
|---|---|
| Composición | `lab-22-cuenta-150` (12 s = 360 cuadros, 1920 × 1080, 30 fps), registrada en `laboratorio/remotion/Root.tsx` |
| Código | `Muestra.tsx` (SVG a mano, azar con semilla; sin dependencias nuevas) |
| Voz | la real del episodio, `public/videos/005-la-plata-y-el-mercurio/voz/s00.mp3`, desde el segundo 45,0 |
| Cuadros clave | `laboratorio/resultados/22-cuenta-150/` (`clave-1-muro.jpg`, `clave-2-calza.jpg`, `clave-3-cuenta.jpg`, `clave-4-final.jpg`) |
| Clip | `historia/laboratorio/out/22-cuenta-150/previa.mp4` (fuera de git) |

Excepción declarada a la regla de 5 s del laboratorio: la muestra es el tramo real de la voz (como la 20), porque lo que se
prueba es si la cuenta cabe en la pausa de 1,4 s que la voz deja después de «unos doscientos».

## La afirmación

> Lo que el interino sacaba en un año era la paga de un año de más de 150 trabajadores juntos.

## Conceptos evaluados (arte-generativo-svg, «del encargo a la idea»)

Seis relaciones distintas, evaluadas después de generarlas, con dos criterios fijados antes: **claridad** (¿se entiende a
1920 y en un celular?) y **pertinencia** (¿dice la relación correcta y conserva la escala?).

| # | Concepto | Claridad | Pertinencia | Veredicto |
|---|---|---|---|---|
| 1 | **150 montoncitos de un año de paga contra uno** (muro de 15 × 10) | Alta: se cuentan de a 10, la unidad se ve | Alta: la unidad es la de la fuente (200 al año); 150 × 200 = 30 000 | **Elegido** |
| 2 | 150 siluetas de trabajadores contra Vega solo | Alta | Media: cambia «pesos» por «personas» y sugiere que Vega les quitaba a ellos, que el libro no dice | Descartado |
| 3 | 150 años de trabajo de un hombre (una línea de vidas) | Media: hay que convertir años a vidas | Alta, pero agrega un paso de inferencia | Reserva para otro dato |
| 4 | Balanza: un platillo con 150, otro con 1 | Media: la balanza se va a tope y no muestra cuánto | Baja: una balanza trabada no mide | Descartado |
| 5 | Dos cuadrados de área proporcional | Baja: el área se juzga mal (≈ 12 a 1 de lado) | Alta en el dato, baja en la lectura | Descartado |
| 6 | Dos barras sobre la misma base (lo que hay hoy) | Baja: la de 200 mide 6 px y no se ve | Alta en el dato | Es el punto de partida |

## Qué hace, beat por beat (segundos de la muestra; la voz empieza en 45,0)

| Seg. | Voz | Imagen | Peso |
|---|---|---|---|
| 0,0–0,6 | «Según Ulloa…» | Las tres cuentas no entregadas se van hacia arriba: ya se leyeron y la cifra necesita la mesa | `ligero` |
| 3,65–5,0 | «…más de treinta mil pesos al año» | Sube el muro de 150 montoncitos, de a fila y desde el suelo. Rótulo `EL INTERINO: MÁS DE 30 000 PESOS AL AÑO` y debajo `SEGÚN ULLOA (QUIROZ, P. 85)` | `tenso` (lo que cae) |
| 5,3–5,7 | — | Tres montoncitos punteados siguen al último y se desvanecen: **«más de»** (30 000 es un piso, no un total) | `natural` |
| 5,55 | «Un trabajador libre de la mina» | El trabajador (ciclo v7 «cobra»), mirando hacia su paga | `ligero` |
| 7,95 | «…unos doscientos» | Cae **un** montoncito a sus pies, sobre el **mismo suelo** que el muro. Rótulo `UN TRABAJADOR LIBRE: UNOS 200 PESOS AL AÑO` | `tenso` |
| 8,45–8,9 | pausa | Una copia de ese montoncito vuela en arco al muro y **calza exacta** en la primera celda (es la misma medida) | `pesado` |
| 8,95–9,8 | pausa | Un barrido cuenta las columnas con un tic cada una: 10, 20… 150 | lineal por columnas |
| 9,85 | «Con este caso…» | `MÁS DE 150 VECES` (grande), el «150» subrayado en rojo de corrector, y `LO QUE COBRABAN EN UN AÑO 150 TRABAJADORES JUNTOS`; en la esquina `CÁLCULO NUESTRO: 30 000 ENTRE 200 · UN MONTONCITO = 200 PESOS` | `natural` |

Sonido en los golpes (`Sfx`): monedas al subir el muro y al caer la paga, metal al calzar, un tic por columna.

## Datos honestos

- **Escala:** 150 montoncitos idénticos contra 1. El azar con semilla solo corre cada moneda ±0,9 px y su brillo; ningún
  alto ni ancho cambia (CLAUDE.md §4: los datos no se estiran ni se comprimen).
- **Unidad:** un montoncito = 200 pesos = un año de un trabajador libre de la mina (Q, p. 85: «4 pesos a la semana o unos
  200 pesos anuales»). Las dos cantidades son por año: se comparan año contra año.
- **Cautela:** «más de» vive en el rótulo y en la cola punteada; `SEGÚN ULLOA` va pegado a la cifra (la fuente es su
  «Relación», vía Quiroz, p. 85 y n. 59). El 150 es **cálculo nuestro** y lo dice la referencia de la esquina.
- **Plata, no oro:** los pesos eran de plata; el color de las monedas es el de la plata, no el dorado de las barras de hoy.

## Qué salió mal y se corrigió

- La imprenta del canal (IM Fell) solo tiene números antiguos: `30 000` se leía «3o ooo» y `200`, «2oo». Las cifras van en
  EB Garamond con números de caja alta (`Cifra`). (En el episodio no pasa: sus rótulos de barra ya salen con números modernos.)
- El subrayado rojo caía bajo «DE 15»: se midió el ancho real con fontTools («MÁS DE » = 278,7 px y «150» = 99,7 px a
  72 px en Playfair) y se ancló ahí.
- La fila de arriba del muro caía desde 60 px y cruzaba `SEGÚN ULLOA`: la caída pasó a 24 px.
- La placa de Vega quedaba a 5 px del muro (un «casi», COMPOSICION_PANTALLA): se angostó a 430 px.

## Costo y revisión (medido)

Contenedor de la nube de Claude (4 hilos), `--scale 0.5`, JPEG 70, con el Chrome de `/opt/pw-browsers`. **No es la laptop de
Gerson ni se midió a 1080p.**

| Render | Pared | Pico de memoria | Registro |
|---|---|---|---|
| Previa 1 (antes de corregir la caída) | 16,9 s | PSS 2171 MB | `resultados/22-cuenta-150/previa.json` |
| Previa 2 (caída corregida) | 14,9 s | PSS 1849 MB | `resultados/22-cuenta-150/previa-20261207T220244Z.json` |
| Previa 3 (la que vale: `SEGÚN ULLOA` a 26 px) | 14,8 s | PSS 1845 MB | `resultados/22-cuenta-150/previa-20261207T220907Z.json` |

`scripts/revisar.py` sobre la previa 3: 360 cuadros, sin parpadeos, sin cuadros vacíos (`revision.json`, `hoja.jpg`).
Contados con ffprobe: 360 cuadros de video, 960 × 540, y pista de audio (la voz y los efectos).

## Pendiente para integrarla

- Llevar el muro al motor (`scripts/riel_piezas.py`, una pieza `muro_unidades(n, unidad, …)` que escriba capas de la `Mesa`,
  como `i-muro` y `j-monedas` de la muestra 21), en vez de este SVG a mano.
- El cuervo (mascota 1): hoy se lleva una moneda de la barra de 30 000 justo mientras la voz pasa al trabajador. Con el muro,
  que se lleve **un** montoncito de la cola punteada **después** del 150 (en «Con este caso…»), no durante la cuenta.
- Probarlo con alguien que no lo vio: «¿cuántas veces más ganaba el interino?, ¿cómo lo sabes?».
