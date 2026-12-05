# Auditoría de composición del Ep. 2 «Saqueo patriota» (2026-12-05)

Diagnóstico sin correcciones: no se editó ningún archivo del episodio. Se mide contra `NIVEL_EP1.md` (A5–A8, A13–A18) y
[`../COMPOSICION_PANTALLA.md`](../COMPOSICION_PANTALLA.md). Las líneas son de `animatic_escenas.py` tal como estaba a las ~19:00 del
2026-12-05 (el orquestador lo está editando en paralelo: cada hallazgo trae una cadena única para localizarlo con `grep -n`).

**Veredicto.** Se entiende, pero la pantalla todavía no llega al nivel del Ep. 1 en tres cosas: (1) el riel lleva texto en el cursor y
no hay ni un rótulo de abajo en todo el episodio (A6); (2) s07, s05 y s09 se llenan de 5 piezas encendidas y hasta 10 visibles
(A13); (3) los medallones de una misma escena van a alturas y tamaños distintos (A8). Las actas (A14) y el esquema de preguntas
están bien. 4 hallazgos graves, 7 medios, 5 menores.

## Método

- 263 cuadros del episodio completo (uno cada 4 s, escala 0,5; `s00`–`s09`) y 2 s de desfase en s03, s05, s07 y s09 (render en
  curso al cerrar este informe; los hallazgos de abajo se sostienen con los de 4 s). Hojas de contactos con `scripts/hoja_cuadros.py`
  y rejilla con `scripts/rejilla_cuadros.py`; cuadros y hojas en `out/ep2-comp/` (no se versionan; `hoja_antes.jpg` es la hoja
  de contactos de todo el episodio).
- `scripts/cuadros_episodio.mjs` no deja elegir navegador y en esta máquina no puede bajar el Chrome (ENOTFOUND remotion.media). Se
  usó una copia local, `out/ep2-comp/cuadros_local.mjs`, con `browserExecutable` apuntando al chrome-headless-shell ya instalado.
  Conviene que el script acepte `--navegador`.
- `scripts/composicion_comprueba.py` sobre `escenas.json` (y `--todo`): salidas en `out/ep2-comp/comprobador*.txt`.
- Lo **medido** sale del comprobador; lo **observado** lo vi yo en los cuadros (cifras a escala 0,5 con ±10 px de error).

**Resumen del comprobador (corridas de ≥ 1 s):** más de 4 piezas encendidas, 11; más de 6 visibles, 9; piezas sin línea de
alineación, 15; grupos «casi alineados», 53; texto fuera de la zona segura, 27. Ninguna escena declara su esquema (A/B/C).
El comprobador no ve: cursor del riel con texto, tamaños/alturas de medallones, actas, V_CUENTA ni la opacidad del velo; eso sale de
la lectura de cuadros.

## Graves

| # | Cuándo · escena | Regla | Qué se ve | Corrección (archivo:línea) |
|---|---|---|---|---|
| 1 | Todas las ventanas con foto (14 al menos): s01 198, s02 340, 373, s04 426, 453, s05 524, 545, s06 605, 660, s07 710, s08 790, 827, 873, s09 917 | A6 (el cursor lleva solo el año; el lugar va abajo, con ícono y fuente) | `rot="1825 · LLEGA LA MITAD"` (cadena `LLEGA LA MITAD`, línea 524) y las otras 13 dejan texto en el cursor; en el cuadro t0123 (ep. 492) el cursor dice «1825 · LLEGA LA MITAD» y se monta sobre las pestañas 1822/1823. No hay ningún `rotulo_abajo` ni `abajo_v` en el archivo. | Copiar a este archivo el ayudante `abajo_v` de `videos/005-la-plata-y-el-mercurio/animatic_escenas.py:97` (más los `I_*` que necesite) y por cada ventana: `rot="1825"` (solo el año; `"1819-1825"`, `"1824-1825"` para rangos) y `abajo_v(S, "V_MITAD", 1825, "LLEGA LA MITAD · Q P. 137", iconos=(I_…,))`. Los 14 textos actuales pasan casi tal cual al rótulo de abajo. Dos rótulos abajo a la vez como máximo; en el corcho no se ponen (A17). |
| 2 | s07 ep. 705–744 (`s07` 46–85 s) | A13 (≤ 4 encendidas, ≤ 6 visibles) | Hasta 5 piezas con texto encendidas (SOCIOS, QUIROS, ERARIO40, PICKETT, G50, luego VIDAL y FONSECA) y 7 visibles (más V_ISLAS, GAMARRA, CASTILLA). En t0181 las piezas caen en cinco ejes: Sociedad en x ≈ 175, Erario ≈ 590–910, G50 arriba a la derecha, Pickett al centro. | Líneas 721 (`S.p("SOCIOS"`), 731 (`"ERARIO40"`), 739 (`"G50"`), 737 (`"PICKETT"`). Dar `sale` a SOCIOS y ERARIO40 al entrar PICKETT (`sale=round(S.F("…") ,2)` con el ancla de la ficha de Pickett), y a PICKETT y G50 antes de que entren VIDAL (750) y FONSECA (752). Si no cabe, pasar la pareja Vidal/Fonseca a otra hoja del corcho (`S.h(...)` ya existe en 757). Declarar esquema B: Sociedad (x 640, y 540) → Erario (x 960, y 720) en peldaño ±10 %; Pickett+G50 como par en el tercio derecho (x 1280). |
| 3 | s05 ep. 491–493 (`s05` 36–38 s) | A13 | 5 encendidas y 10 visibles: T_SINRESP, GENTE, CONTRATO25, V_MITAD, OFI_BOL, más MITAD, IMPAGO, T_RECLAMO, T_BILLETE, ROBERTSON. | Líneas 395 (`"T_SINRESP"`), 404 (`"GENTE"`), 389 y 392 (`T_RECLAMO`, `T_BILLETE`), 504 (`"CONTRATO25"`), 532 (`"OFI_BOL"`). Agregar `S.quita("T_SINRESP", …)`, `GENTE`, `T_RECLAMO`, `T_BILLETE`, `IMPAGO` justo antes de la entrada de V_MITAD (línea 515, ancla «Ahí está la mitad»); OFI_BOL (532) entra después de que V_MITAD salga, no a la vez. GENTE (1750, YB2+80) queda fuera de la zona segura (x > 1850 por su ancho): moverla a x=1500. |
| 4 | s09 ep. 926–936 y 1002–1007 | A13, A15 (lo que ya se dijo se quita) | Primer tramo: OSMA, BARREDA, V_CANJE, MURRIETA, DUPLICAN, CLAY, GIBBS49, SOLOSI (7 visibles; en t0233 la tira DUPLICAN tapa la etiqueta «… NO REVELADO» y se cruza con la flecha roja). Segundo: DEUDA18, BARRERE, ACTA_KINDER, LAMAR, HAC_LAMAR (5 encendidas). | Línea 890 (`S.p("DUPLICAN"`): moverla de x=420 a la columna del tercio derecho, x=1280, y `sale` al entrar V_CANJE; quitar la etiqueta de la flecha en 885 al aparecer DUPLICAN. Línea 960: `for _q in ("LF_MANOSO","PREFECTO","FORTUNA","LEY_ADUANA")` no incluye `BARRERE` (670) ni `DEUDA18` (567): agregarlos, con lo que el segundo tramo baja a 3 encendidas. |

## Medios

| # | Cuándo · escena | Regla | Qué se ve | Corrección |
|---|---|---|---|---|
| 5 | s09 ep. 906–917 (OSMA) y s07 | A8 (misma cy ±6, ≤ 2 tamaños) | Osma y Barreda: Barreda más chico (`w=185`, línea 853) y 10 px más abajo (`YA + 10`); lo mismo en s07: PICKETT `w=185` y `YB` (737), FONSECA `w=180` y `YB + 10` (752), QUIROS por defecto (728) y VIDAL por defecto (750); KINDER `w=190` (433), COCHRANE `w=190` (329). Cuatro tamaños (180/185/190/200). | Dejar solo dos: 200 (defecto de `foto`, `animatic_construir.py:273`) para fotos con cara y 185 para siluetas. Quitar `w=190`, `w=180`; igualar `y`: 853 `YA + 10` → `YA`, 752 `YB + 10` → `YB`. |
| 6 | s00 ep. 14–16 | A5 (hoja de tercios), «casi» | `PREG` (línea 154) llega entrando por la derecha y a los 16 s está cortada por el borde (t0005); el comprobador la marca sin línea y «casi» con V_BANCO (y arriba 282 / 291). | Que la cámara de la línea 155 (`cerca(S, preg + 0.1, …)`) arranque antes de que PREG sea visible (`preg - 0.4`) y subir PREG de `YA + 10` a `YA` (igualar el borde superior con V_BANCO) o separarlos > 48 px. |
| 7 | s04 ep. 380–416, V_BONO | «sin línea» | `V_BONO/BONO = PAPEL DE DEUDA` sin ninguna alineación durante 36 s. | Línea 453 (`rot="1822 · EL BONO"`): mover el texto a x = 960 o 640 en coordenadas de ventana. |
| 8 | s02 ep. 170–198; s03 ep. 303–317 y 341–352; s04 ep. 421–431; s05 ep. 494–497; s09 44–56, 72–74, 131–137, 153–157 | A16 (zona segura x 96–1824) | Texto fuera de la zona segura: LIMA21 (210, `dx=150`), RECLAMOS7 (238, `590`), CARTA_TUDOR (361, `420`), T_BILLETE (392, `910`), COCHRANE (329, `2150`), KINDER (433, `60`), RIVA (479), IMPAGO (169), T_RECLAMO (389), OSMA (852, `-120`), DUPLICAN y V_CANJE (859, 890), GAMARRA, CONTRATO40. | Mover cada una 60–120 px hacia dentro: `dx` de KINDER 60 → 130, OSMA -120 → -60, COCHRANE 2150 → 2090, LIMA21 150 → 220. Las ventanas con texto en el margen llevan `empuje=(960, 540, 1.02)` (hoy 1.03–1.06, ej. 198, 340, 373, 426, 545, 710, 827, 873, 917). |
| 9 | V_CANJE, s09 ep. 906–930 | A16, «casi» | Línea 869: `Tx("23 AÑOS DE INTERESES SIN PAGAR: TAMBIÉN SU BONO", 1330, 900, …, w=1000)` termina en x 1830 (límite 1824) y su alto toca la leyenda de la foto. | `1330` → `1300`, `w=1000` → `900`. |
| 10 | V_CUENTA (s09 ep. 1010–1030) | A5 (un esquema), A16 | Líneas 912 y 914: las barras salen todas del mismo borde (460) pero las dos etiquetas tienen centros distintos (`1320` y `960`) y la segunda queda a 90 px de la barra; la fila de 900 (916) a otra altura. | `Tx("FINAL DE LA COLONIA …", 1320, 470, …)` y `Tx("INDEPENDENCIA TEMPRANA …", 960, 760, …)`: ambas con borde izquierdo en 640 (centro = 640 + w/2) y a la misma distancia bajo su barra (+ 70 px). |
| 11 | s03 ep. 276–284 | A7 (frase fuerte: 96–120 px, 2–3 s) | La frase de la línea 408 va a `960, 960` con 40 px, sobre la imagen. | Si es frase importante: negro a pantalla completa, `96–120` px, 2–3 s; si es rótulo, bajarla a y=984 con 40 px. |

## Menores

12. **Velo del título (s03 ep. 65–70, línea 345).** `opacidad: 0.93` deja leer las fichas del fondo (en t0067 se lee «OFICIALES PREMIADOS»); subir a `0.985`. El título va a 150 px (A7 dice 96–120 para frases; como palabra clave se acepta, declararlo). La fuente «Q. P. 130» queda abajo a la derecha, en otro eje: `x=960` con el subtítulo.
13. **Apertura (s00 6–10 s, línea 137).** `apertura_mapa(..., fuente_mapa="COSTAS SEGÚN NATURAL EARTH · SIN FRONTERAS")`: comprobar a resolución completa que Lima se vea; los toponimos de mapa deben llevar `toponimo=True` (no hay ninguno en el archivo).
14. **A17: corcho bajo el riel.** En t0233 (ep. 930) un cartel del corcho queda con su borde bajo el riel, arriba a la izquierda. Bajar `y` de la cámara ~40 px en `cerca(S, fd + 0.2, ["OSMA","BARREDA"]…)` (línea 893) o subir YA.
15. **A18 (operaciones con palabras).** `Tx("23 AÑOS DE INTERESES…")` (869), `titulo="GANANCIA NETA: ≥ 50 %"` (739) llevan símbolos: «AL MENOS 50 %» y «MÁS DE 50 %» con palabras.
16. **Cierre (s09 final, 1034–1035).** Tarjeta bien centrada en x=700 (dentro de ±64 de 640); revisar el contraste del subtítulo en t0261–0263.

## Lo que está bien (no tocar)

- Las tres actas (Monteagudo 288, Bolívar 380, Quirós 763) cumplen A14: tres preguntas, «NO CONSTA EN EL LIBRO» donde corresponde, sello.
- «SAQUEO PATRIOTA» y «LA DEUDA DEFRAUDADA»: negro, una idea, quieta.
- Los respiros con `cerca`/`plano` (ej. 535, 569, 932) dejan la pieza sola y legible.
- Las pestañas y fichas de s07 en t0181 se leen (tamaño de letra 25–30, tres tamaños).

## Pendiente de comprobar a resolución completa

Lima en la apertura (s00), oficiales en V_VALLE (ep. 220–230), etiqueta «doble» de La Fuente frente a la pestaña DENUNCIÓ (t0246–0249), línea roja de la tarjeta final y el corte inferior en t0045–0046.
