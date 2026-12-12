# Encargo · V1-episodio (Ep. 2 «Saqueo patriota»)

- **Unidad:** el episodio entero (s00–s09), con las 61 filas de `flujo/tablero.json`, una por párrafo.
- **Fidelidad:** tira en grises. Va un cuadro por párrafo, sin voz y con los tiempos **estimados** sobre `guion-v8.md` (140 palabras
  por minuto, más las pausas escritas). No se renderiza video, no se graba voz y no se genera ninguna imagen: Higgsfield no
  está permitido por ahora, y en V1 tampoco fal.ai (FLUJO §4 V1; reglas de Gerson del 2026-12-12 en la biblia).
- **Producen:** Constructor e Imagen. **Revisan sobre la pieza:** Estructura, Enseñar, Pantalla, Texto y Escribano.
- **Pregunta de puerta:**
  - Con la voz tapada, ¿la tira cuenta?
  - ¿Cada párrafo tiene un sustantivo y un verbo visibles?
  - ¿Está cada concepto antes de usarse?

  En la puerta, Dirección **elige el acto piloto**. El tentativo es el acto 1, que lleva el gancho. Enseñar puede mostrar que el
  acto de más carga conceptual es el que más arriesga.
- **Bloqueos que se aplican** (FLUJO §6):
  - Imagen bloquea una imagen que afirma más que la fuente: una cara inventada o un anacronismo.
  - Enseñar bloquea un eslabón de la cadena que solo está en la voz, o un concepto usado antes de presentarse.
  - Dirección bloquea si el planteo no se entiende sin conocer el tema.
- **Lo que vale como regla, de la V0** (`vueltas/V0-episodio/decision.md` y `biblia.md`):
  - **Retratos:**

    | Persona | Qué va |
    |---|---|
    | La Fuente (s09) | `medallon-la-fuente-1825` |
    | Echenique (1821) | rótulo «RETRATO DE 1851» |
    | Monteagudo | rótulo «RETRATO PÓSTUMO» |
    | Osma | silueta |

  - **Bandera chilena de 1817:** se queda solo con fuente; si no, la nave va sin enseña.
  - **Rojo:** sobre lo oscuro, la letra va en papel y el rojo en el filete.
  - **Londres:** se recuerda en pantalla entre 0:43 y 6:02.
  - **Curva declarada:** `3·1·3·4·2·4·3·5·2·3`.
  - **Actos:**
    1. s00–s01
    2. s02–s03
    3. s04–s05
    4. s06–s07
    5. s08–s09

## Orden

1. **Constructor e Imagen, en paralelo.**
   - El Constructor saca los cuadros y los tiempos estimados.
   - Imagen escribe la afirmación de cada párrafo y decide qué cuadro la sostiene y qué hace falta bocetar.
2. **Constructor** arma `tira_v1.jpg` con los bocetos de Imagen y escribe `pieza.md`. Desde ahí, nadie toca la pieza.
3. **Revisión en paralelo** sobre esa pieza: Estructura, Enseñar, Pantalla, Texto y Escribano. Cada una escribe su
   `notas_<silla>.md`.
4. **Dirección:** primero mira la tira sola y después escribe `decision.md`.

## Encargo por silla

Cada silla, antes de nada, invoca su skill con la herramienta Skill y copia en la cabecera de su archivo una frase textual con su
sección (FLUJO §9, regla 1). Ninguna silla hace commits ni toca `roadmap/`, R2, `escenas.json`, `guion-v7.md` ni `guion-v8.md`.

| Silla | Skill | Qué entrega | Dónde |
|---|---|---|---|
| Constructor | `canal-historia` | Un cuadro por fila del tablero, tomado del motor actual en el momento en que el párrafo queda completo (la imagen que junta lo dicho), pasado a grises a 360 px de ancho. Lleva los tiempos estimados de la v8 por fila. Con eso arma la tira (`tira_v1.jpg`, por acto, con id de fila y segundo estimado bajo cada cuadro) y escribe `pieza.md` | `vueltas/V1-episodio/` |
| Imagen | `arte-generativo-svg` + `arte-vectorial` | Por fila: la **afirmación** en 25 palabras o menos, el cuadro que la sostiene y si la imagen afirma lo mismo que el guion. Bocetos en grises (SVG o PNG a 360 px) para lo que falta o lo que la V0 manda cambiar (los retratos y la bandera) | `vueltas/V1-episodio/notas_imagen.md`, `bocetos/` y su columna en `tablero_imagen.json` |
| Estructura | `estructura-visual-motion` | La curva medida a mano en las escenas de intensidad 4 o más (escala del dominante, porcentaje de tinta y plano) contra la declarada, y la prueba de silueta | `notas_estructura.md` |
| Enseñar | `multimedia-learning` | Que cada eslabón de la cadena de 7 esté **en la imagen** y no solo en la voz, y que cada concepto esté antes de usarse. Cuál es el acto de mayor carga conceptual | `notas_ensenar.md` |
| Pantalla | `teoria-del-color` + `alineacion-visual` + `skill-tipografico` | Los rótulos por escena contados antes de dibujarlos (como mucho 2 nuevos a la vez y 4 encendidos), y el reparto del rojo en la tira | `notas_pantalla.md` |
| Texto | `taller-de-mairena` | Las frases sin cuadro: si sobra la frase o falta la escena | `notas_texto.md` |
| Escribano | `escribidor-escribano` | Lo mismo desde la verdad: una imagen que afirma algo que el texto no dice, o un rótulo con base vieja (`CASI EL DOBLE DE LO PRESTADO · V, P. 26` y la tira `DUPLICAN`) | `notas_escribano.md` |
