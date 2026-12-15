# sh03 V4c · las provincias reales y la expresión de «desterrar»

2026-12-13 · composición `animatic-sh03-v3` (540 × 960, 30 fps, Remotion 4.0.539) · hoja antes/después: `provincias_v4c.jpg`.
Etiquetas: **medido** (instrumento), **observado** (lo vio el agente), **inferido**, **desconocido**.

## El pedido (Karma, textual)

- (a) «En el segundo 23, cuando se diga provincia, no pongas cualquier casita y un perímetro punteado todo feo, pon las provincias
  reales del virreinato Perú de esa época.»
- (b) «Para "Desterrar" el corregidor tiene que tener su expresión.»

## Qué cambió

| Plano (cuadros V3 → V4) | Antes | Después |
|---|---|---|
| P10 «Debajo, en cada provincia» (763–845 → 665–746) | tres pueblos de dibujo con contornos punteados inventados; el mando bajaba de la muralla de Lima en tres ramas | mapa del sur andino (la misma tierra y el mismo ocre del mapa del virreinato, más el lago Titicaca): en «Debajo» el mando sale de Lima (fuera de cuadro, al oeste) en trece rayos, uno por corregimiento; cada rayo llega a su pueblo, se asienta un punto y aparece su nombre; los rayos se aclaran al llegar. En «provincia», el rótulo «corregimientos»; 0,5 s después, Paucarcolla con su anillo y su nombre en versalitas |
| Q1 «autoridad del rey en su provincia» (907–955 → 809–856) | contorno punteado inventado alrededor del corregidor | medallón del mismo mapa, de cerca, con Paucarcolla (cabecera Puno) y su anillo, que entra con «provincia» (ligero, 10 c) |
| Q3 «y podía desterrar» (1019–1064 → 921–965) | corregidor quieto, contorno inventado y la flecha punteada de destierro | el medallón queda; el corregidor da la orden: recoge el puño al pecho (natural, 5 c, desde «desterrar» − 6 c) y tiende el brazo con el índice hacia la salida (tenso, 7 c), ceño duro, mentón arriba, boca abierta; el cuerpo acusa el gesto (`asienta`, 6 px). La flecha de destierro sigue la dirección de la mano |
| Q10 y Q13 «esa plata tenía que subir» / «Pero en el camino» | el fondo de P10 con sus contornos | el mismo camino y los pueblos de dibujo, **sin contornos** (ya no afirman provincias) |
| R8 «cobrando en su provincia» | contorno punteado inventado | sin contorno; las cintas de plata siguen llegando de los cuatro rincones |

Código: `src/shorts/animatic/sh03v3/MapaCorregimientos.tsx` (datos, mapa, medallón), `planos/PlanosB1B2.tsx` (P10),
`planos/PlanosB3B4.tsx` (Q1, Q3, Q10, Q13), `planos/PlanosB5B6.tsx` (R8), `personajes2/figura.ts` (mano `señala`),
`personajes2/elenco.ts` (poses `recoge` y `destierra` del corregidor). La función `contornoProv` se borró: no queda ninguna
provincia inventada en el código (`grep contornoProv` vacío, observado). No se tocaron la voz, `ArbolSh03.tsx`, `MapaVirreinato.tsx`,
0–19 s, el plano de Sevilla, `recursos/manifiesto.json` ni el roadmap.

## Fuentes y decisiones

El detalle con cada fuente y lo que queda [VERIFICAR] está en `../biblia.md` (Registro, 2026-12-13 · V4c). En corto:

- **Provincia = corregimiento** en 1696.
- **Los trece** (sur andino, del Cuzco a Sicasica): Cuzco, Quispicanchis, Canas y Canchis, Carabaya, Lampa, Azángaro, Paucarcolla,
  Chucuito, Omasuyos, Larecaja, Pacajes, La Paz y Sicasica. Fuentes: Cole 1985 (cuotas de la mita 1578–1633, vía el cuadro del
  BCRP), Gil Montero 2016/2017 (retasas de La Palata, 1683), el corregimiento de La Paz (Wikipedia en español) y, en la
  bibliografía del repo, Seminario 2016, p. 1242 (sobre el mapa de corregimientos del s. XVIII de Tantaleán 2011, p. 256).
  Ninguna fuente externa se pudo **abrir** en esta sesión (la red no permite wikipedia, scielo ni bcrp.gob.pe): se leyeron los
  resúmenes del buscador. Por eso van como [EXT] y la lista de 1696 queda **inferida** de las de 1633 y 1683.
- **Sin límites** (decisión): no se halló un mapa de dominio público con los bordes de 1696; el de Tantaleán (2011) no es de
  dominio público. Se muestran los pueblos como puntos y sus nombres; ningún área sombreada.
- **El corregidor elegido es el de Paucarcolla, no el de Chucuito** (decisión): la fuente del castigo y el destierro del short es
  el corregidor Andrés Flores en Laicacota, 1665 (Quiroz 2013, p. 105), y Laicacota quedaba en Paucarcolla (inferido, [VERIFICAR]).
  Para Chucuito no se halló un corregidor que respalde la escena.
- **Lo que llega a Lima** (decisión): los rayos del mando salen de Lima porque los corregidores dependían del virrey, no unos de
  otros; no se dibuja la plata volviendo a Lima por esos rayos (Q10/Q13), porque el tributo iba a cajas reales regionales y a la de
  Lima según el caso (biblia, «La plata»): esa rima queda como propuesta.

## Composición y reglas

- **Rótulos (observado):** P10 lleva dos rótulos de dato («corregimientos», y el nombre de Paucarcolla en versalitas) que entran
  separados por 16 c, y la toponimia del mapa (doce nombres en cursiva de lugar y «‹ Lima»). **Excepción declarada a la saturación
  (≤ 2 nuevos, ≤ 4 encendidos):** los nombres de los corregimientos son la rotulación del mapa, como «Mar del Sur» en el mapa del
  virreinato, y son el pedido de Karma («las provincias reales»). Entran con su punto, en cascada (de 1,6 c en 1,6 c). En 2,7 s no
  se leen todos: se lee que son muchos y con nombre propio; el ojo termina en Paucarcolla.
- Q1 y Q3: el medallón no lleva rótulo aparte; su nombre está dentro. Q1 tiene 2 textos encendidos y Q3, 2 (observado).
- Esquema C (asimetría): el corregidor en el tercio izquierdo, el medallón arriba a la derecha como contrapeso; en Q3 la mano y la
  flecha de destierro abren hacia la derecha.
- Estilo: tinta plana y luz, un contorno; ocre del canal para el virreinato; el corregidor sigue en negro. Sin azar nuevo.
- `npx tsc --noEmit` y `npm run reglas` sin errores (medido: «247 archivos sin violaciones»).
- No se corrió `scripts/rejilla_cuadros.py` ni `composicion_comprueba.py` (pendiente).

## Medidas

- Render de comprobación, cuadros V4 660–980 (321 c, 10,709 s por ffprobe): **100 s** de reloj en el contenedor de la sesión
  (4 núcleos), sin contar el bundle (~25 s) (medido). Archivo de previa fuera de git.
- Tiempo del gesto (medido en cuadros, por código y por fotogramas del render): «desterrar» empieza en V4 932 (31,06 s); el puño
  aparece en V4 ≈ 929; el brazo llega extendido en V4 ≈ 938, **+0,2 s** de la palabra (dentro de ±0,5 s).
- Tiempo del agente y del humano: desconocido (no se midió).

## Pendiente

1. **[VERIFICAR]** cabeceras de Quispicanchis, Canas y Canchis, Carabaya, Omasuyos, Larecaja y Pacajes en 1696; coordenadas de
   los trece pueblos contra un nomenclátor; la lista exacta de 1696; Laicacota dentro de Paucarcolla.
2. Abrir las fuentes (Cole 1985, Gil Montero, Tantaleán 2011) cuando la red lo permita; con Tantaleán, decidir si se dibujan
   límites.
3. Propuesta para Karma: Q10/Q13 sobre el mismo mapa (la plata sube por los rayos por donde bajó el mando), si se resuelve a qué
   caja iba el tributo de cada corregimiento.
4. Sonido: P10 no tiene efecto propio (un tic suave por punto sería la acción secundaria); lo decide quien lleva el sonido.
5. Rutina de composición (`rejilla_cuadros.py`, `composicion_comprueba.py`) sobre P10, Q1 y Q3.
6. Aprobación de Karma (render técnico correcto y revisión visual del agente, no aprobado).
