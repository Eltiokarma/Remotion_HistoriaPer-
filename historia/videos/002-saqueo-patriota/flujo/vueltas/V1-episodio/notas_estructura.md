# Notas de Estructura · V1 · tira (Ep. 2 «Saqueo patriota»)

**Skill:** `estructura-visual-motion`, invocado con la herramienta Skill. La frase, de «Cómo trabajar con este skill», apartado
A («Cuando piden criticar o diagnosticar una pieza»), paso 5:
> «**Pruebas de control**: ver pequeño (masas), silueta (poses), escala de grises (tono), sin sonido (dependencia de canales)»

Y de «Idea central», punto 3: «**Contraste ↑ intensidad, afinidad ↓ intensidad** (Block).»

- **Pieza revisada:** la de `pieza.md` (commit base `85cd0d32`): `tira_v1*.jpg`, los 61 `cuadros/`, los 12 `bocetos/<fila>.png` y
  `tiempos_v1.json`. No cambié nada de la pieza.
- **Qué se midió:** cada celda tal como entra en la tira. Si hay boceto de la fila, se mide el boceto; si no, el cuadro del motor. Todo
  en grises, a 360 × 202.
- **No se hizo:** commits, render, cambios en `roadmap/`, R2, `escenas.json` ni los guiones.
- **Cómo leer las marcas:**
  - **medido**: sale de los píxeles.
  - **observado**: lo vio el agente en la tira o en las hojas, sin medirlo.
  - **razonado**: es una consecuencia, sin medida directa.
- **Sin personas:** nadie fuera del agente miró la tira. «Cuenta» o «no cuenta» es la lectura de un agente y solo avisa (FLUJO §6).

---

## 0. Veredicto en dos ejes

- **¿Se entiende con la voz tapada?** A medias. Los actos 3 y 4 cuentan, el 2 cuenta la mitad, y el 1 y el 5 se caen en el cierre
  (apartado 4).
- **¿Se siente la curva?** A medias. **s07 sí es el pico medido** entre las escenas medidas, pero por poco. Además, el cuadro que
  lo hace pico es el acta del cierre (s07.p5), que repite la composición del acta de s03.p2. El cruce de carril declarado
  (s07.p2) no aparece en la tira. Esto es un **aviso en V1** y bloquea desde V2 (FLUJO §6). **Hoy no bloqueo nada.**

## 1. Método (para repetirlo)

- **Tinta:** porcentaje de píxeles con luminancia menor que 64 (de 0 a 255), sobre el cuadro entero. Como dato de apoyo se mide
  también el **papel**, que son los píxeles por encima de 192, y el **rango tonal**, que va del percentil 5 al percentil 95.
- **Escala del dominante:**
  - Se mide **a mano**. Sobre cada cuadro, ampliado ×2 y con una rejilla del 10 %, elegí la masa principal: lo primero que mira el
    ojo, que no siempre es lo más grande.
  - Anoté su caja en décimos del cuadro (tabla de abajo, columna «caja») y saqué su área como porcentaje del cuadro.
  - Antes probé una segmentación automática (figura = lo que se aparta del tono modal del fondo). En el corcho falla: toma la
    viñeta o el riel como masa. Por eso se descartó.
- **Plano:**
  - **cerrado**: un solo objeto llena el cuadro (el inserto del acta).
  - **medio**: una hoja del corcho con 2 a 6 piezas, o un grupo.
  - **abierto**: el riel entero, un paisaje o un diagrama del episodio entero.
- **Silueta:** cada celda se pasa a blanco y negro con el umbral de Otsu del propio cuadro. Después se juzga a la vista si la masa
  principal se reconoce como **forma** (un busto, una barra, un barco, un documento) o como **mancha o texto**.
- **Scripts:** el agente los corrió desde su scratchpad (`medir.py`, `curva.py`, `rejilla.py`), que no es durable. Las cajas a mano
  están todas en la tabla, así que la medida se puede repetir.

## 2. La curva medida a mano

### 2.1 Por fila (medido; la caja y el plano los decidió el agente a la vista)

| Fila | Celda | Dominante | Caja (x0–x1 · y0–y1) | Escala % | Plano | Tinta % | Papel % | Rango |
|---|---|---|---|---|---|---|---|---|
| s01.p1 | boceto | tarjeta Londres | .46–.74 · .11–.43 | 9,0 | abierto | 87,1 | 2,8 | 83 |
| s01.p2 | boceto | barco | .50–.80 · .25–.79 | 16,2 | abierto | 2,1 | 8,3 | 138 |
| s01.p3 | motor | pieza mayor del riel | .68–.77 · .21–.32 | 1,0 | abierto | 15,4 | 1,5 | 80 |
| s01.p4 | motor | foto Lima | .48–.71 · .25–.52 | 6,2 | medio | 17,2 | 3,0 | 127 |
| s01.p5 | motor (en la tira: «boceto pendiente») | foto abajo a la izq. | .03–.22 · .77–1 | 4,4 | abierto | 14,5 | 2,7 | 102 |
| s01.p6 | motor | foto Lima | .48–.71 · .22–.49 | 6,2 | medio | 17,1 | 5,2 | 143 |
| s01.p7 | motor | foto Lima | .045–.41 · .095–.495 | 14,6 | medio | 15,9 | 7,1 | 150 |
| s01.p8 | motor (en la tira: «boceto pendiente») | el riel, una línea y no una masa | 0–1 · .20–.30 | 10,0 | abierto | 15,5 | 5,3 | 146 |
| s03.p1 | motor | foto Tudor | .23–.38 · .31–.71 | 6,0 | medio | 15,5 | 6,6 | 151 |
| s03.p2 | motor | acta Bolívar | .10–.90 · .06–.99 | **74,4** | **cerrado** | 30,3 | 49,4 | 208 |
| s03.p3 | boceto | pila de billetes | .18–.47 · .50–.82 | 9,3 | abierto | 82,5 | 6,1 | 161 |
| s03.p4 | motor | ficha LA GENTE COMÚN | .76–.97 · .42–.59 | 3,6 | medio | 16,9 | 4,1 | 136 |
| s03.p5 | motor | pieza mayor del riel | .41–.46 · .37–.43 | 0,3 | abierto | 15,0 | 1,1 | 74 |
| s05.p1 | motor | foto Robertson | .76–.91 · .25–.65 | 6,0 | medio | 16,7 | 5,8 | 148 |
| s05.p2 | motor | ficha OFICIALES | .38–.61 · .40–.60 | 4,6 | medio | 16,4 | 5,2 | 146 |
| s05.p3 | motor | foto City | .055–.47 · .14–.62 | 19,9 | medio | 14,9 | 10,4 | 169 |
| s05.p4 | motor | foto City | .05–.45 · .20–.645 | 17,8 | medio | 16,1 | 8,3 | 175 |
| s05.p5 | boceto | vista de Londres | .13–.40 · .12–.39 | 7,3 | abierto | 84,1 | 5,0 | 152 |
| s05.p6 | motor | banda de la pregunta | .06–.94 · .79–.90 | 9,7 | abierto | 22,4 | 1,9 | 122 |
| s07.p1 | motor | roca de la izq. | 0–.50 · .14–.60 | 23,0 | abierto | 19,4 | 4,1 | 170 |
| s07.p2 | boceto | medallón Quirós | .70–.90 · .21–.56 | 7,0 | abierto | 83,5 | 3,9 | 131 |
| s07.p3 | boceto | barco | .52–.83 · .15–.63 | 14,9 | abierto | 83,4 | 7,9 | 175 |
| s07.p4 | motor | foto Fonseca | .64–.79 · .12–.49 | 5,6 | medio | 15,5 | 4,8 | 139 |
| s07.p5 | motor | acta Quirós | .10–.90 · .06–.99 | **74,4** | **cerrado** | 30,4 | 49,7 | 208 |

**Cuadro del motor de s07.p2**, que en la tira está tapado por el boceto: la hoja del corcho con 6 piezas. La foto de las islas es
el dominante, con 11,8 %. El plano es medio, con 14,6 % de tinta.

### 2.2 Por escena, contra la declarada (medido)

| Escena | Declarada | Escala media | Escala mediana | Escala máx. | Cerrado · medio · abierto | Tinta, motor | Tinta, celdas de la tira | Rango, motor | **Medida relativa** |
|---|---|---|---|---|---|---|---|---|---|
| s01 | 1 | 8,4 | 7,6 | 16,2 | 0 · 3 · 5 | 15,9 | 23,1 | 125 | **1** (ancla) |
| s03 | 4 | 18,7 | **6,0** | 74,4 | 1 · 2 · 2 | 19,4 | 32,0 | 142 | **≈ 3** |
| s05 | 4 | 10,9 | 8,5 | 19,9 | 0 · 4 · 2 | 17,3 | 28,4 | 152 | **≈ 2,5** |
| s07 | 5 | **25,0** | **14,9** | 74,4 | 1 · 1 · 3 | **21,8** | **46,4** | **172** | **5** (ancla) |

- **Cómo sale la medida relativa (razonado):**
  - Se fija s01 = 1 y s07 = 5. Los demás valores se interpolan en línea recta con dos medidas: la escala media del dominante y el
    rango tonal del motor. Después se promedian las dos.
  - Con eso, s03 sale 3,5 por escala y 2,4 por tono, y s05 sale 1,6 por escala y 3,3 por tono.
  - Las anclas suponen que los extremos declarados son ciertos. Por eso la medida relativa **no** sirve para decidir el pico.
- **El pico se decide con las medidas en bruto**, y s07 es la primera en las cuatro:
  - escala media, 25,0;
  - escala mediana, 14,9;
  - tinta del motor, 21,8;
  - rango tonal, 172.

  Ninguna medida la empata salvo la escala máxima. Ahí s03 y s07 empatan con 74,4, porque las dos tienen el mismo cuadro: el acta.
- **Contraste:** el rango tonal del motor crece en el orden de la curva declarada: 125 → 142 → 152 → 172. La tinta del motor casi no
  se mueve (15,9 a 21,8): el corcho gris medio pesa más que cualquier pieza. **La tinta no sirve aquí para separar intensidades;
  el rango y la escala sí.**

## 3. Notas

### Nota 1 · s07.p2 y s07.p5: s07 es el pico medido, pero no por el cuadro que lo declara

- **Lugar:** s07, filas p2 y p5. Estimado v8: de 14:31 a 16:14.
- **Qué pasa:**
  - s07 gana en escala y en tono gracias a dos celdas. Una es s07.p1, el paisaje de las islas (23 %, rango 170). La otra es
    **s07.p5**, el acta de Quirós (74 %, cerrado).
  - La fila declarada 5, **s07.p2**, mide 7 % en el boceto (diagrama abierto) y 11,8 % en el motor (hoja media con 6 piezas). Es de
    las más chicas de su escena.
  - **El cruce de carril, que es la excepción reservada que define el pico, no está en ningún cuadro.**
    - En el cuadro del motor, el riel solo muestra 1819, 1825 y 1840. No hay ninguna línea que vaya del Kinder de 1822 al Quirós
      de 1840 (observado).
    - El boceto quita el riel y dice el vínculo con un rótulo: «ANTIGUO SOCIO DE KINDER».
    - Con la voz tapada, el golpe es **texto** y no estructura.
- **Qué propongo:**
  - **Imagen:** que el boceto de s07.p2 conserve los dos carriles y la ficha de Quirós cruzándolos de 1822 a 1840. Es el único
    cruce del episodio, y va en plano medio o cerrado sobre la ficha que cruza.
  - **Animación, para V2:** que la fila del golpe sea la de **mayor escala del dominante en s07**. Hoy le ganan s07.p1 y s07.p5.
- **A quién afecta:** Imagen (el boceto), Animación (el plan de s07), Dirección (el pico declarado).
- **Prioridad:** emoción.
- **Bloquea:** no en V1. **En V2 bloquea**, por la regla de FLUJO §6 «El pico declarado no es el pico medido»: si s07 se monta así,
  el pico por fila cae en s07.p5 o en s07.p1, no en s07.p2.
- **Marca:** medido (escala y tono) y observado (que el cruce no está).

### Nota 2 · s03.p2 y s07.p5: el acta del cierre del pico repite el acta de s03

- **Lugar:** s03.p2 (6:12) y s07.p5 (16:00).
- **Qué pasa:** las dos celdas dan la misma medida en todo: escala 74,4 %, tinta 30,3 contra 30,4, papel 49,4 contra 49,7, rango 208
  y el mismo encuadre de la plantilla (observado). Eso es **afinidad** en el lugar del golpe. El cuadro más fuerte de s07 ya se vio
  10 minutos antes. A favor: el acta es una constante de la serie y la repetición también construye. En contra: el pico no tiene
  nada que s03 no haya tenido.
- **Qué propongo:** reservar algo del acta para s07 y medirlo:
  - el sello SIN PENA REGISTRADA más grande, como única excepción de escala;
  - o el acta de Quirós con el acta de Kinder al lado: dos actas, el cruce.

  Se cambia **una** sola variable y se compara contra s03.p2.
- **A quién afecta:** Animación, Imagen.
- **Prioridad:** emoción.
- **Bloquea:** no. Es un aviso.
- **Marca:** medido.

### Nota 3 · s05: declarada 4, medida como 2 o 3

- **Lugar:** s05, de p1 a p6 (10:00–11:51).
- **Qué pasa:**
  - Por escala, s05 apenas se separa de s01, la escena de exposición (media 10,9 contra 8,4; mediana 8,5 contra 7,6). No tiene
    ningún plano cerrado.
  - Solo sube por tono: rango 152.
  - El beat de la escena, «llegó la mitad y el Perú dejó de pagar», no tiene una masa que lo cargue:
    - s05.p2 es una ficha de texto al 4,6 %;
    - s05.p5 es un diagrama abierto al 7,3 %;
    - las fotos de la City son las masas mayores (18–20 %), y son de contexto.
- **Desvío:** de 1,5 a 2 puntos contra la declarada (razonado, con la medida relativa).
- **Qué propongo:** una sola masa en plano medio o cerrado para «la mitad». Ya existe en el motor: las monedas que se reparten, que
  `notas_imagen.md` da como «sí» en s05.p2. La propuesta es que esas monedas sean el cuadro del párrafo y no la ficha OFICIALES.
  Como alternativa, que Dirección baje s05 a 3 en la curva.
- **A quién afecta:** Animación, Imagen, Dirección (curva).
- **Prioridad:** emoción.
- **Bloquea:** no en V1. **En V2 o V3 bloquea**, por la regla de FLUJO §6 «la curva se desvía más de 1 punto en una escena».
- **Marca:** medido.

### Nota 4 · s03: un cuadro fuerte entre cuadros vacíos, y el silencio cae sobre fichas sueltas

- **Lugar:** s03.p4 (7:27, el silencio de 2,08 s) y s03.p5 (7:42).
- **Qué pasa:**
  - s03 es bimodal: un cerrado al 74 % (p2) y después tres celdas entre 0,3 y 9,3 %. La mediana (6,0) es **la más baja de las
    cuatro escenas medidas**.
  - **El silencio declarado cae en s03.p4**, sobre una hoja con 5 fichas sin dominante: la mayor mide 3,6 %.
  - El cierre del acto, s03.p5, es el riel entero con piezas de 0,3 % (medido). El velo «SE VOLVIÓ DEUDA» no está en el cuadro.
- **Qué propongo:** que el silencio caiga sobre **una** masa. La pila «que tapa», hoy al 2 %, puede subir a plano medio, con el resto
  atenuado. Después se mide si la escala del dominante de p4 supera la de p3.
- **A quién afecta:** Animación (quietud declarada), Sonido (el silencio).
- **Prioridad:** emoción.
- **Bloquea:** no. Es un aviso.
- **Marca:** medido.

### Nota 5 · los bocetos tienen otro mundo tonal

- **Lugar:** las 12 celdas de boceto.
- **Qué pasa:**
  - Los bocetos son diagramas claros sobre fondo casi negro: tinta del 73 al 87 %, contra el 14 a 22 % del corcho.
  - En s07, 2 de las 5 celdas son boceto, y por eso la tinta de las celdas sube a 46,4 %.
  - Parte del «pico» tonal de s07 en la tira es el cambio de técnica, no una decisión.
- **Qué propongo:** que los bocetos se lean como **contenido** (qué se afirma) y no como tono. La curva de V2 se mide sobre el motor
  montado, no sobre estos fondos. Si Dirección quiere que el fondo oscuro sea la excepción del pico, se declara. Si no, el material
  definitivo vuelve al corcho.
- **A quién afecta:** Imagen, Pantalla.
- **Prioridad:** imagen.
- **Bloquea:** no.
- **Marca:** medido.

### Nota 6 · la viñeta del corcho es la forma más grande de la tira

- **Lugar:**
  - s00.p2, s01.p3, s01.p5, s03.p5, s05.p6, s08.p6 y s09.p8;
  - también, en parte, s04.p4, s06.p3, s08.p1 y s09.p3.
- **Qué pasa:** al umbralizar, en esos cuadros la mayor masa blanca es **el centro iluminado del corcho**, una mancha oval. No es una
  pieza. Son los planos abiertos del riel y los cuadros vacíos (medido con Otsu, juzgado a la vista).
- **Qué propongo:** en los planos abiertos, que la luz caiga sobre la pieza que se nombra y no sobre el centro del corcho. Si no hay
  pieza, es un cuadro sin sustantivo, y eso lo decide Texto o Imagen.
- **A quién afecta:** Constructor (la luz del motor), Animación.
- **Prioridad:** imagen.
- **Bloquea:** no.
- **Marca:** medido y observado.

## 4. La prueba de silueta (medido con Otsu; juzgado a la vista)

- **sí**: la masa principal se reconoce como forma.
- **a medias**: algo se reconoce, pero lo que afirma la fila se pierde.
- **no**: queda mancha o texto suelto.

| Acto | sí | a medias | no |
|---|---|---|---|
| 1 · s00–s01 | s00.p3 | s00.p1 (el contrato sí; las barras 100/75 se funden con el banco), s01.p1 (la tarjeta queda en un punto), s01.p2 (el busto sí; **el barco desaparece**), s01.p4, s01.p6, s01.p7 (el fardo se lee) | s00.p2, s00.p4 (dos fichas de texto), s01.p3, s01.p5, s01.p8 |
| 2 · s02–s03 | s02.p1, s02.p2, s02.p6, s02.p7, s02.p8, s03.p2, s03.p3 | s03.p1 | **s02.p3, s02.p4 y s02.p5 (el mismo cuadro tres veces: una ficha)**, s03.p4, s03.p5 |
| 3 · s04–s05 | s04.p1, **s04.p3 (las barras 100/75 y el abogado: la mejor silueta del episodio)**, s04.p5, s05.p1 | s04.p2, s04.p4, s05.p3, s05.p4 (las fotos quedan como rectángulos negros), s05.p5 (solo texto) | s05.p2, s05.p6 |
| 4 · s06–s07 | s06.p2, s07.p3, s07.p4, s07.p5 | s06.p1, s06.p4, s06.p5, s07.p1, **s07.p2 (el medallón sí; de la cuadrícula de 100 solo queda el cuadrito lleno, y el «1/100» se pierde)** | s06.p3 |
| 5 · s08–s09 | s09.p1, **s09.p2 (dos barras: «casi el doble» se ve)**, s09.p5, s09.p6, s09.p9 | s08.p1, s08.p4, s08.p5, s09.p4 | s08.p2, s08.p3, s08.p6, s09.p3, s09.p7, s09.p8 |
| **Total (61)** | **21** | **21** | **19** |

**Patrón (observado):**
- Se leen como forma los bocetos de Imagen, las actas y las tarjetas negras con palabra.
- No se leen las hojas del corcho con fichas de texto ni los planos abiertos del riel.

**Pedido concreto (aviso):**
- En **s07.p2**, la cuadrícula de 100 tiene que sobrevivir al umbral. Hoy las 99 celdas vacías son líneas finas que desaparecen. Hace
  falta un contorno de grupo más grueso o un tono de relleno distinto. Afecta a Imagen.
- En **s01.p2**, el barco se funde con la bahía. Afecta a Imagen.

## 5. Para la puerta: con la voz tapada, ¿la tira cuenta? (observado; un agente no es persona)

| Acto | ¿Cuenta? | Qué se entiende sin voz | Dónde se cae |
|---|---|---|---|
| 1 · Nace debiendo | **a medias** | un préstamo en Londres (£1 200 000, 100/75), una confiscación «en nombre de la causa patriota», el impago de 1826, San Martín desembarca y las cifras de deuda | **El cierre:** s01.p8, «el país nació con dos deudas», es un hueco («boceto pendiente»), y s01.p5 (los dos carriles) también. La pregunta de s00.p2 no está en el cuadro: el corcho está vacío. s01.p3 es un riel ilegible. Sin las dos deudas frente a frente, el acto no cierra su concepto. |
| 2 · Lo tomado | **a medias** | las tres preguntas; Monteagudo, Echenique y Cochrane con lo que tomaron; SAQUEO PATRIOTA; el acta de Bolívar; billetes sin respaldo | **s02.p3–p5: el mismo cuadro en tres párrafos** (unos 54 s estimados) con una sola ficha («SECUESTRO = …»). Ahí la tira no avanza. **El cierre**, «se volvió deuda» (s03.p5), es un riel vacío. |
| 3 · Lo pedido | **sí** | Kinder, el bono de £100, 100 contra 75 con el abogado, los dos préstamos, la City, «queda en Londres ≈ £1 800 000», la bolsa cerrada y la pregunta | s05.p2 («la mitad se va»): una ficha de texto. El beat central del acto no tiene imagen propia (nota 3). |
| 4 · La plata que había | **sí** | la plata sale por mar, el impuesto, el prefecto, el guano, Quirós con la centésima parte, el 50 % y el soborno; cierra el acta de Quirós | **El golpe se cuenta con rótulos**, no con estructura: el cruce de carril no aparece (nota 1). Sin voz se entiende «Quirós, antiguo socio de Kinder» porque está escrito, no porque se vea. |
| 5 · Quién cobra (5a s08–s09.p4 · 5b s09.p5–p9) | **5a: a medias · 5b: sí, menos el eco** | Estado → consignatario, «de cada 100 pesos de guano», los comisionados, «casi el doble», el acta de Kinder sin pena, La Fuente destituido y la tarjeta final | En 5a: s08.p2–p4 y s09.p3 son hojas de fichas sin dominante, y s08.p6 es un riel vacío. En 5b: **s09.p8, el eco de la pregunta**, es el riel entero con piezas diminutas, y el pago de la pregunta central no se ve. |

**En una línea, para Dirección:**
- La tira cuenta donde hay un objeto que hace algo: el bono, las barras, el acta, el barco con la plata.
- Se cae en los cierres de acto que hoy son planos abiertos del riel: s01.p8, s03.p5 y s09.p8.
- Se cae también en s02.p3–p5, el mismo cuadro tres veces.
- Esos cinco puntos son los que primero hay que resolver en V1. Ninguno es de estructura pura: los resuelven Imagen y Animación.

## 6. Lo que funciona (para no romperlo)

- **El rango tonal sube en el orden de la curva declarada:** s01 125 → s03 142 → s05 152 → s07 172 (medido). La progresión de
  contraste tonal hacia el pico ya existe.
- **s01 es la escena más baja en escala y en tono:** media 8,4, rango 125, cero cerrados. La afinidad de la exposición se cumple.
- **s04.p3** (100 contra 75 con el abogado) y **s09.p2** (las dos barras) son las mejores siluetas del episodio. Afirman su dato sin voz.
- **Las actas** (s03.p2, s07.p5 y s09.p5) son los únicos cerrados: la escala se reserva bien. La nota 2 pide solo que la de s07 se
  distinga.

## 7. Orden de versiones propuesto (una variable por versión, para V2)

1. **A:** s07.p2 con el cruce de carril visible, en plano medio. Se mide si pasa a ser la fila de mayor escala de s07.
2. **B:** s05.p2 con las monedas como dominante, en plano medio. Se mide si s05 se separa de s01 en escala.
3. **C:** s03.p4 con la pila que tapa en plano medio durante el silencio. Se mide si el dominante supera el 10 %.
4. **D:** el acta de s07.p5 con su única excepción (el sello o el cruce). Se compara contra s03.p2.

**Bloqueos de Estructura en esta vuelta: ninguno.** Las notas 1 y 3 pasan a bloqueo en V2 y V3 si el montaje las conserva
(FLUJO §6).
