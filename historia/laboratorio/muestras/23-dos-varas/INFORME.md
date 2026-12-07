# 23 · Dos varas de medir: la cuenta de la colonia con su proporción verdadera

Propuesta de la auditoría `videos/005-la-plata-y-el-mercurio/auditoria_cuenta_s09_2026-12-07.md` para el corazón de la ESC 9
del Ep. 1 («la cuenta de la colonia», 18:13–18:58 del episodio). Hecha el 7 de diciembre de 2026. **No toca el episodio.**

**Estado:** render técnico correcto (cuadros fijos y previa de 44,5 s a media escala) y revisión visual del agente;
**sin aprobar**.

| | |
|---|---|
| Composición | `lab-23-dos-varas` (1335 cuadros = 44,5 s, 1920 × 1080, 30 fps), registrada en `laboratorio/remotion/Root.tsx` |
| Código | `Muestra.tsx` (SVG a mano; sin dependencias nuevas) |
| Voz | la real, `public/videos/005-la-plata-y-el-mercurio/voz/s09.mp3`, desde el segundo 43,3 (en este tramo, escena = voz) |
| Cuadros clave | `laboratorio/resultados/23-dos-varas/clave-1-casi-seis.jpg`, `clave-2-cambia-la-vara.jpg`, `clave-3-cuatro-de-cien.jpg`, `clave-4-final.jpg` |
| Clip | `historia/laboratorio/out/23-dos-varas/previa.mp4` (fuera de git) |

Excepción declarada a la regla de 5 s: es el tramo real de la voz (como la 20 y la 22).

## La afirmación

> La misma columna de dos millones mide casi seis rayas en la vara del gasto y cuatro de cien en la del PBI.

## Conceptos evaluados

| # | Concepto | Claridad | Pertinencia | Veredicto |
|---|---|---|---|---|
| 1 | **Columna fija + regla que cambia** (largo sobre base común; la vara es una regla visible) | Alta: el 59 % se cuenta en diez partes; el 4 % se ve como 24 copias | Alta: muestra «lo mismo, otra medida» y no deforma | **Elegido** |
| 2 | Cuadrados de área (lo de hoy) | Baja: el área se subestima | Alta en el dato | Punto de partida |
| 3 | Cámara que recorre el PBI a la misma escala (6 pantallas) y después abre | Alta y física | Alta | Variante B, más cara |
| 4 | Dos rejillas de 100 (gasto = 100, PBI = 100) con lo desviado pintado adentro | Media | **Baja**: lo desviado no es parte del gasto («aparte de esos diez») | Descartado |
| 5 | Balanza con dos platillos | Baja | Baja | Descartado |
| 6 | Torta | Baja (ángulos) | Media | Descartado |

## Beats (segundos de la voz)

| Seg. | Voz | Imagen | Peso |
|---|---|---|---|
| 43,3 | — | La columna roja de lo desviado (2,0) ya está, sobre la base común, con su regla (una raya por millón) | — |
| 44,6 | «La primera es el gasto…» | Sube el gasto (3,4) a la izquierda | `pesado` |
| 48,9 | «…tres millones y medio…» | `GASTO · 3,4` y `lo que gastaba el gobierno` | `natural` |
| 52,7 | «por cada diez pesos…» | El gasto se parte en diez partes numeradas | `natural` |
| 55,0–56,2 | «lo desviado equivalía a casi seis» | Las rayas siguen punteadas sobre la columna roja: 1…5, **casi 6**. `CONTRA EL GASTO · CASI 6 DE CADA 10 · 59 % · APARTE DE ESOS DIEZ` | `natural` |
| 60,9–63,1 | «La segunda es mucho más grande…» | La regla se aprieta 8 veces; los números pasan de 1, 2, 3 a 10, 20, 30, 40. Las columnas no cambian de lugar ni de ancho | `solemne` |
| 67,8 | «a partir de la plata…» | La plata (4,8) y sus diez copias arman el PBI (48). `PBI ≈ LA PLATA × 10 · SUPUESTO DE QUIROZ · Q, P. 125, NOTA A` | `pesado` |
| 73,5 | «los mismos dos millones…» | La columna roja se copia 24 veces por el PBI (tic cada tres) | lineal por copia |
| 75,6 | «cuatro de cada cien» | `CONTRA EL PBI · 4 DE CADA 100 · CABE 24 VECES EN EL PBI` | `natural` |
| 81,4 | «son los mismos dos millones…» | `LOS MISMOS 2 MILLONES, DOS VARAS DE MEDIR` | `natural` |

## Datos honestos

Cuadro 1.2 (Q, p. 125), década 1750-1759, millones de pesos al año: desviado 2,0, gasto 3,4, plata 4,8, PBI 48. Todo en
**largo** desde la misma base y con la misma regla en cada momento; cuando la regla cambia, cambia para todo. 2,0 ÷ 3,4 = 0,59 y
48 ÷ 2,0 = 24 están en `fuentes.md` (fila 824). La plata como 10 % del PBI es el supuesto de Quiroz y se dice así. El rojo queda
solo para lo desviado.

## Qué salió mal y se corrigió

- Los rótulos con cifras en la imprenta del canal salían con números antiguos («2,o», «₂ millones»): pasan a EB Garamond.
- La plata (gris) quedaba debajo de la primera copia roja y se confundían: la plata se apaga cuando suben las copias.
- Dos curvas rojas que unían la columna con sus lecturas cruzaban el PBI y ensuciaban: se quitaron (el rojo de la columna ya
  une las dos lecturas).
- Un corchete dorado junto al PBI no decía nada: se quitó.
- Las rayas de la regla asomaban a la derecha del PBI, debajo del texto: se recortaron.

## Costo y revisión (medido)

Contenedor de la nube de Claude (4 hilos), `--scale 0.5`, JPEG 70. **No es la laptop de Gerson ni se midió a 1080p.**
Previa: 31,0 s de pared, pico PSS 1818 MB (`resultados/23-dos-varas/previa.json`). `scripts/revisar.py`: 1335 cuadros, sin
parpadeos ni cuadros vacíos. ffprobe: 1335 cuadros, 960 × 540, con audio.

## Límites y pendiente para integrarla

- **Es más seca que la del episodio**: perdió la identidad de los objetos (el arca del gasto, la pila de lo desviado, los
  productos del PBI). Al integrarla, ponerlos chicos como remate de cada columna, sin que tapen la regla.
- Cubre 18:13–18:58. El principio (los cuatro pisos que arman la columna) y la raya del 50 % en las décadas quedan en la
  auditoría (hojas 4 y 5).
- El cuadro final tiene 6 piezas con texto (tope 4): es el cuadro que junta el párrafo (CLAUDE §8); declararlo como excepción o
  quitar los subtítulos de las columnas.
- Llevarlo al motor (`scripts/riel_piezas.py`: una pieza de columnas con regla que se reescala) en vez de SVG a mano.
- Probarlo con alguien que no lo vio (guion en la auditoría, §9).
