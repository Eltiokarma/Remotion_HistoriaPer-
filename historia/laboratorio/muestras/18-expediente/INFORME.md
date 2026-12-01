# 18 · El expediente en el laboratorio: corcho, flechas, acta, foto, recortes y gato

Paso 3 del orden de trabajo de [`DIRECCION_EXPEDIENTE.md`](../../../videos/DIRECCION_EXPEDIENTE.md) §10 (1 de diciembre
de 2026). **Estado:** render técnico correcto y revisión visual del agente hechos; **sin aprobar por Gerson**. Nada de
esto toca un episodio todavía.

**Qué demuestra.** Que las seis piezas del expediente salen por programación en Remotion, como piezas reutilizables y
alimentadas por datos de [`reparto.json`](../../../videos/expediente/reparto.json), con los recursos de Higgsfield de
[`RECURSOS.md`](RECURSOS.md) donde ya estaban (corcho, chinches, cartulinas, gato, recortes de época).

## Los clips

Los MP4 no van a git (`laboratorio/out/`). Se rehacen con `./laboratorio/scripts/remotion.sh <muestra> final` desde
`historia/` (o en el Studio: `npx remotion studio laboratorio/remotion/index.ts`, carpeta «laboratorio»).

| Muestra | MP4 | Cuadros | s | Render (s, pared) | Pico PSS (MB) |
|---|---|---|---|---|---|
| Corcho | `historia/laboratorio/out/18a-corcho/final.mp4` | 240 | 8,0 | 29,7 | 2696 |
| Flechas (hervido al dibujar, el propuesto) | `historia/laboratorio/out/18b-flechas/final.mp4` | 150 | 5,0 | 13,2 | 1970 |
| Flechas (hervido siempre, para comparar) | `historia/laboratorio/out/18b-flechas-hervidas/final.mp4` | 150 | 5,0 | 14,4 | 1958 |
| Acta (Vega) | `historia/laboratorio/out/18c-acta/final.mp4` | 360 | 12,0 | 19,3 | 1983 |
| Foto desde medallón | `historia/laboratorio/out/18d-foto/final.mp4` | 150 | 5,0 | 14,7 | 2284 |
| Recortes y exageración | `historia/laboratorio/out/18e-recortes/final.mp4` | 150 | 5,0 | 36,3 | 2221 |
| Cameo del gato | `historia/laboratorio/out/18f-gato/final.mp4` | 150 | 5,0 | 11,7 | 2182 |
| Sorpresa del gato (corte) | `historia/laboratorio/out/18g-sorpresa/final.mp4` | 150 | 5,0 | 12,5 | 2106 |

**Medido** con `scripts/medir.py` (ffprobe cuenta los cuadros) en el contenedor de la sesión (Xeon 2,1 GHz, 4 hilos,
sin GPU), en caliente, escala 1, 1920 × 1080, 30 fps, con sonido. Registros en `resultados/18*/final-caliente.json`;
hoja de contactos y cuentas por cuadro (`scripts/revisar.py`) en `resultados/18*/hoja.jpg` y `revision.json`: **cero
parpadeos y cero cuadros vacíos** en los ocho. Los tiempos son de escenas distintas: no son un ranking. Hubo una primera
pasada completa que se repitió porque los recursos de Higgsfield cambiaron mientras renderizaba (ojo ocre del gato,
márgenes marrones de las cartulinas, chinche marrón); sus registros se sobrescribieron. Corcho (8 s) y acta (12 s) no
cumplen los 5 s del laboratorio **a propósito**: ir a la pieza y volver, y leer el acta, necesitan tiempo
(DIRECCION_EXPEDIENTE §12); la excepción está declarada en `laboratorio/remotion/Root.tsx`.

Capturas chicas (≤ 110 KB) en [`resultados/18-expediente/`](../../resultados/18-expediente/):

![corcho](../../resultados/18-expediente/corcho-final.jpg)
![flechas](../../resultados/18-expediente/flechas.jpg)
![acta](../../resultados/18-expediente/acta.jpg)
![recortes](../../resultados/18-expediente/recortes.jpg)

Más: `corcho-dentro.jpg` (la foto vuelta escena), `fotos-clavadas.jpg`, `fotos.jpg` (las ventanas medidas), `gato.jpg`,
`sorpresa.jpg`, `flechas-hervidas.jpg`.

## Las piezas (para el catálogo)

En [`historia/src/components/expediente/`](../../../src/components/expediente/). Reciben todo por props; ningún dato de
un video está escrito en ellas. Nada del canal las importa todavía: los episodios no cambian (validados abajo).

| Archivo | Qué es |
|---|---|
| `relaciones.ts` | La tabla fija de las once flechas: forma, color, grosor, curva y por qué. Fuente única |
| `Flecha.tsx` | Una relación de `de` a `a`: el trazo avanza con peso, la punta llega, el rótulo se apoya en una tira de papel; estados `no_paso` (punteada) y `tachada` (el corrector); hervido `no` / `al_dibujar` / `siempre` |
| `Corcho.tsx` | `TableroCorcho` (marco, corcho de Higgsfield entonado, luz de lámpara), `Chinche`, `Hilo` (se tiende y se tensa), `Pieza` (cae y se clava), `Cartulina`, `Nota`, `camaraCorcho` (entrar a una pieza y volver) |
| `Foto.tsx` | `FotoExpediente`: recorte del medallón en instantánea o foto con clip; sin archivo, silueta sin rasgos |
| `Acta.tsx` | El acta sobre carpeta de manila; campos a máquina con su segundo; `selloDe()` decide el sello desde `que_le_paso` y su base |
| `Recorte.tsx` | `Recorte` (semitono y borde de tijera por filtro SVG, entra con rebote, levita, se pega con golpe), `Pegado` (la exageración encima) |
| `Gato.tsx` | `Gato` pose a pose desde la hoja de personaje, `Pescado`, `SorpresaGato` (el corte rojo) |

Las muestras están en esta carpeta (`Muestra*.tsx`) y sacan los datos de `datos.ts`, que solo elige y acomoda lo que dice
`reparto.json`.

## 1 · Corcho (8 s)

Subconjunto del Ep. 1: Amat, Ulloa, la foto de Huancavelica y la pieza nueva, Vega (sin retrato: silueta). Ya estaba la
flecha del soborno que Ulloa no pagó, **punteada** («SOBORNO NEGADO: 10 000», Q, p. 88 y n. 68). Beats: quieto 0,8 s ·
cae Vega y la chinche la clava (1,3 / 1,42 s, con sonido) · el hilo rojo se tiende de Vega a Huancavelica (culpa: une al
implicado con el lugar) · la cámara entra en la foto (`pesado`, 1,2 s, escala logarítmica para que no se precipite) y
la foto se vuelve la escena (la misma imagen, sin marco ni velo, con un empuje lento y su ficha) · vuelve (`solemne`) ·
la denuncia de Ulloa contra Vega con su rótulo («+30 000 PESOS AL AÑO», Q, p. 85 y n. 59) · quieto.

- **Por qué la escena aparte es la misma imagen:** el corte no se nota; el espectador entra a la foto, no salta a otro
  plano. En un episodio, ahí va la Mesa o el mapa.
- **Cámara quieta ≥ 20 %:** 0–2,8 s y 6,3–8 s (56 %). Las dos tomas tienen motivo (ir a la pieza, volver con lo explicado).
- **Corregido:** la foto de destino llevaba clip y a ×4 el clip cruzaba la escena como rayas (`resultados/18a-corcho/antes/`);
  ahora es instantánea con chinche. Los rótulos tapaban sus flechas: ahora se alejan lo que sobresale el trazo hacia su
  lado (medido sobre la curva, no a ojo).

## 2 · Flechas: las once, con forma y color fijos

Las ocho aprobadas más `contrato`, `despojo` y `favor` (Gerson, 2026-12-01). `golpe` y `antecedente` no son tipos: se
dibujan como `cargo` y `denuncia` (`TIPO_RECLASIFICADO`). El rótulo de cada una es el de su primera relación en el reparto.

| Tipo | Forma | Color | Por qué | Ejemplo (reparto) |
|---|---|---|---|---|
| dinero | lisa y gruesa, punta llena | rojo `#b3261e` | la plata va directo; la única roja (culpa) | 25 % DEL CONTRABANDO (Q, p. 94) |
| cargo | en L | azul de Prusia `#2c4a73` | baja en escalón, como una orden por la jerarquía | CARGO VENAL, 1678 (Q, p. 70) |
| protección | cinta cuadriculada | verde `#3f5a34` | una reja o un muro que cubre | ABSUELVE O REPRENDE (Q, p. 69) |
| denuncia | cinta rayada | tinta negra `#231a12` | el papel escrito a pluma que acusa | DENUNCIA AL CONSEJO (Q, p. 95) |
| deuda | ondulada | violeta `#5b3f78` | el reclamo que va y vuelve y no se salda | DEMANDAS: +750 000 (Q, p. 109) |
| parentesco o negocio | doble, en curva, sin dirección (dos puntas) | siena `#7a4a1c` | dos líneas juntas: lazo entre iguales | SOCIOS (Q, p. 94) |
| castigo | en cadena de puntas | gris hierro `#43474f` | golpes que empujan: la sentencia | SEPARADO EN 1709 (Q, p. 95) |
| flujo | hueca, en curva | ocre oscuro `#7d5a12` | un cauce por donde corre plata, azogue, guano | REPARTO FORZOSO (Q, p. 68) |
| contrato | con sello de lacre en medio | cardenillo `#1d5c5c` | el permiso firmado y lacrado de sacar | GUANO: 9 AÑOS, 1840 (Q, p. 165) |
| despojo | dentada (zigzag) | vino oscuro `#5a1f38` | un rasgón: lo que se arranca | EXPROPIA, 1821-1822 (Q, p. 130) |
| favor | con lazo (rizo) | gris azulado `#4f6470` | da una vuelta para pasar adelante | RECONOCIMIENTO (Q, p. 170) |

**Estados, para cualquier tipo:** punteada = no pasó (README del reparto); tachada = se deshizo o el castigo faltó, con el
rojo del corrector. Por eso «punteada» no es la forma de ningún tipo.

**Paleta de relaciones** (excepción `paleta`, DIRECCION_EXPEDIENTE §8): tintas de época, oscuras. **Medido**
(`medir_contraste.py` → `resultados/18-expediente/contraste.json`, WCAG 2.x): sobre el papel del rótulo, de 4,91:1 (favor)
a 13,55:1 (denuncia), todas ≥ 4,5:1. Sobre el corcho las tintas dan 1,0–2,2:1 (no alcanzan), así que **cada flecha lleva un
halo de papel**: halo/corcho 6,1:1 en la zona media y 5,1:1 en el 5 % más claro del corcho (zona de la lámpara). **El color
no es la señal principal: la forma lo es.** Entre colores hay pares cercanos (ΔE OKLab: parentesco/flujo 0,048,
protección/contrato 0,064, cargo/castigo 0,065); dinero/despojo, 0,199 (el vino no se confunde con el rojo).

**Hervido: decisión propuesta, «al dibujar».** Tres pasadas de la misma mano alternadas cada dos cuadros mientras el
trazo avanza; cuando el rótulo se apoya, la flecha queda quieta. Por qué (skills `canal-historia/movimiento.md` §1 y
`estructura-visual-motion`): un dato que se lee no se mueve por estilo, y en un corcho con veinte flechas que hierven todo
el tiempo nada es excepción (el clip «hervidas» lo muestra: cambio medio en el último segundo 0,82 contra 0,001 del
propuesto, medido por `revisar.py`). El hervido permanente queda para los respiros o para la única flecha que la voz está
diciendo. Aun quieta, la flecha tiene temblor de mano fijo (no es una regla de dibujo técnico).

## 3 · Acta (12 s)

Pablo de la Vega y Bárcena (Ep. 1), con los campos de §3 tal cual el reparto y su fuente: «Quiroz, Historia de la
corrupción en el Perú (2013): p. 84; p. 85 y n. 59; p. 87». Su `que_le_paso` es «impune» con base **INF**, así que el sello
dice **SIN PENA REGISTRADA**, no «IMPUNE» (`selloDe()`); con base Q diría «IMPUNE». Sellos: rojo para impune y sin pena
registrada; tinta para castigado; azul para absuelto; ocre oscuro para ascendido; gris para murió antes o «el libro no
lo dice».

- Adaptada de `ficha-acta.png`, no copiada: se toma la carpeta, la foto con clip y la grilla; los campos, la hoja de papel
  y el sello son del canal.
- **Medido:** tinta/hoja 13,9:1; etiquetas en ocre oscuro `#6b5332`, 5,87:1 (el ocre del canal da 1,86:1 y se descartó);
  sello rojo/hoja 5,31:1.
- **Corregido:** a 10 s y 70 letras por segundo el sello no llegaba a entrar, y los campos de varias líneas empujaban a
  los de abajo mientras se escribían (`resultados/18c-acta/antes/`). Ahora cada campo reserva su lugar desde el principio
  (texto invisible debajo) y la muestra dura 12 s a 80 l/s. En un episodio, cada campo entra con la palabra de la voz
  (`en` de cada campo) y el acta necesita del orden de 20–30 s: es un párrafo, no un plano.

## 4 · De medallón a foto (por programación)

Echenique (con clip), Castilla y Elías (instantáneas con chinche): el corrector marca la ventana, lo de afuera se va, el
marco crece y la foto se clava. Medido con [`medir_fotos.py`](medir_fotos.py) (`resultados/18-expediente/fotos.json`,
hoja `fotos.jpg`):

| | Medallón | Ventana (px de origen) | Fuera del disco | Origen por px a 300 px (corcho) | A 1080 px de alto (pantalla) |
|---|---|---|---|---|---|
| Echenique | 1024 | 471 × 589 | 0,01 % | 1,57 | **0,55** (se ablanda) |
| Castilla | 2048 | 983 × 1229 | 0,04 % | 3,28 | 1,14 |
| Elías | 1024 | 481 × 602 | 0,01 % | 1,60 | **0,56** (se ablanda) |

**Veredicto:** para el corcho (fotos de 200–400 px) **la programación alcanza** en los tres: la cara queda entera, nítida y
sin el aro. Dos límites: el aro corta la coronilla en Echenique y Elías (el medallón pone la cabeza pegada al borde), así
que no hay busto más abierto que este; y para entrar a una cara a pantalla completa los medallones de 1024 px se
ablandan (nitidez de laplaciano 118–132 contra 628 de Castilla, de 2048). Ahí conviene el original de Commons (Echenique
1776 × 2544 está en disco) o regenerar/escalar en Higgsfield. Las siluetas del Ep. 1 (marino, virrey) salen bien igual.

## 5 · Recortes que levitan y la exageración

Retrato de Echenique en **semitono por programación** (filtro SVG: trama a 45°, umbral, dos tintas) con **borde de tijera**
(dilatación del alfa + desplazamiento con ruido) y contorno cortado en tramos rectos; el vale de consolidación del Ep. 3
(ChatGPT) con el mismo filtro; y cuatro recortes de Higgsfield que ya traen semitono (bolsa de monedas, apretón de manos con
levita, signo de exclamación). Entran con rebote corto (el protagonista, el retrato, con el recorrido más largo), levitan
con sombra larga, y se pegan en cascada con retrasos que se acortan (3,4 · 3,52 · 3,62 · 3,7 · 3,95 s), cada uno con su tic.

**La exageración** (lentes oscuros a los 2,7 s, cadena de oro a los 3,05 s) va **solo sobre Echenique** porque el reparto lo
da por responsable con fuente: «con la mayoría de sus ministros encabezó los intereses que buscaban beneficios ilícitos
en la consolidación» (Q, pp. 171, 174) y «impune» con base Q (huyó antes de los juicios, Q, p. 183). Su cautela se
conserva fuera del recorte: los dos millones que habría recibido son «se sospechaba» (campo `cuanto` del reparto); la cadena no dice una cifra.

**Corregido:** la primera versión del semitono salía negra (la resta del filtro también restaba el alfa); ahora se suma
el negativo de la luminancia y el alfa queda en 1. La piel clara se perdía en el blanco: la luminancia entra un poco
oscurecida.

## 6 · Cameo del gato y la sorpresa

Con la hoja de personaje de Higgsfield (`mascotas/gato/`, versión con ojo ocre). El gato entra de perfil (los pasos salen
de la distancia: no patina), se detiene frente al pescado sobre un papel (quietud antes del golpe), lo agarra (pose
«robando», un saltito, sonido de papel) y sale de puntillas acelerando (`tenso`); queda el papel vacío. Está en un respiro,
delante del corcho, sin víctima ni dato de sufrimiento a la vista (§4).

La sorpresa es un **corte seco** de 1,4 s a fondo rojo (la imagen entra pasada de tamaño y vuelve en 0,14 s, con una
sacudida de dos cuadros que se apaga) y corte seco de vuelta al corcho, justo después del dato («+30 000 PESOS AL AÑO»).
Golpe y campana en el cuadro del corte. El rojo vivo es solo de este gesto.

## Pase de imagen (procedimiento §3)

- **Profundidad:** corcho con marco y luz de lámpara; piezas con sombra que se acorta al clavarse; recortes con sombra larga
  en el aire y corta pegados. Cumple. Sin paralaje (el corcho es un plano: así se mira).
- **Luz con dirección:** de arriba a la izquierda en el corcho; la sombra de las piezas cae abajo a la derecha. Cumple.
- **Encuadre:** el corcho está compuesto en tercios; el acta y los recortes, al centro (solemnidad del dato). Cumple.
- **Ritmo:** quietud antes de cada golpe (la pieza, el sello, el robo, el corte). Cumple; con sonido en cada golpe.
- **Algo que se sienta:** el acta, el peso del sello; los recortes, el descaro; el gato, alivio. Lo nombra el agente; falta
  la prueba con otra persona (`estructura-visual-motion`, guion de prueba).
- **Paleta:** fuera de la paleta de tres acentos solo las once tintas de relación (excepción declarada) y el rojo de la
  sorpresa. El corcho de Higgsfield salía naranja: va entonado por programación (RECURSOS.md) y con contraste 0,72 en la
  pieza.
- **No cumple todavía:** el corcho sigue siendo una textura ruidosa detrás de flechas finas; si en un episodio hay muchas,
  conviene un corcho más liso o más oscuro detrás del área de lectura. *(Hecho: ver «Ajustes aprobados».)*

## Movimiento: pesos y papeles

`pesado` para la cámara que entra y para el trazo de las flechas; `solemne` para la vuelta; `tenso` para lo que cae (pieza,
chinche, sello, recorte que se pega, gato que huye); `ligero` para la entrada de los recortes y la punta de la flecha;
`natural` para fundidos y el hilo. Las caídas desde arriba no se deforman (se pasan de tamaño y vuelven). Se le quitó el
movimiento a: los rótulos mientras se leen, las flechas ya dibujadas, las piezas que ya estaban, la cámara durante el
llenado del acta.

## Verificación

- `npm run typecheck` y `npm run reglas`: sin errores (sin excepciones nuevas).
- `npm run validar -- 001-el-hombre`, `-- 005-la-plata-y-el-mercurio` y `-- 002-saqueo-patriota`: «Todo en orden» en los tres.
- Ocho clips con ffprobe (cuadros exactos), `revisar.py` sin parpadeos ni cuadros vacíos, y cuadros mirados a tamaño real
  en cada tramo de movimiento.
- Contraste medido (arriba). **No verificado:** la prueba con otra persona, el sonido escuchado con criterio (los efectos
  están en su cuadro, pero nadie los escuchó), el render en la laptop de Gerson.

## Qué costó

Render: 151,8 s de pared los ocho finales (más una primera pasada repetida, sin registro propio). Agente y humano: no
medidos. Créditos de Higgsfield: los de `RECURSOS.md` (15,75); esta parte no gastó.

## Para Gerson (pendiente de visto bueno)

1. La tabla de las once flechas (forma y color) y que el rótulo vaya al lado de la flecha, no encima tapándola.
2. Hervido «al dibujar» por defecto; «siempre» solo en respiros.
3. Sellos: rojo para IMPUNE y SIN PENA REGISTRADA; los demás colores de arriba. *(Gerson pidió distinguirlos: ver «Ajustes aprobados».)*
4. Fotos por programación para el corcho; original de Commons o Higgsfield cuando se entre a una cara a pantalla completa.
5. La cadena y los lentes sobre Echenique.
6. Duraciones: corcho de 8 s y acta de 12 s en la muestra; en un episodio, el acta como párrafo de 20–30 s.

## Ajustes aprobados (2026-12-01)

Los tres puntos de DIRECCION_EXPEDIENTE §13 que tocan las piezas. **Estado:** render técnico correcto y revisión visual
del agente; falta el visto bueno de Gerson sobre el resultado.

**1 · El sello SIN PENA REGISTRADA ya no se lee como IMPUNE** (`Acta.tsx`: tono `apagado` y tabla `ENTINTADO`; `selloDe()`
lo elige con base INF). IMPUNE sigue en rojo lleno (`#b3261e`, marco de 9 px, filete de 3, letra 700). SIN PENA REGISTRADA
va en marrón rojizo apagado (`#8a4b3e`), marco **punteado** de 4,5 px con **doble filete fino** (1,8 px) por dentro,
letra 500 más espaciada y la tinta más floja (opacidad 0,9): un hueco del registro, no una condena.
[`sello-sin-pena.jpg`](../../resultados/18-expediente/sello-sin-pena.jpg) (antes a la izquierda).

- **Medido** (`medir_contraste.py --sellos`, WCAG 2.x): color nominal sobre la hoja 5,41:1 (IMPUNE: 5,31:1); ΔE OKLab
  entre los dos 0,092 (se separan por tono y luz, no solo por forma).
- **Medido en el cuadro renderizado** (11,5 s, mediana del 4 % más oscuro de la caja del sello contra el papel): 4,76:1
  antes (rojo) y 4,20:1 ahora; cobertura de tinta 23,6 % → 16,9 %. Por debajo de 4,5:1 pero por encima de 3:1, que es lo
  que pide WCAG para letra grande (46 px): se lee, y a propósito pesa menos que IMPUNE.

**2 · Corcho más liso detrás de la lectura** (`Corcho.tsx`: prop `lectura` de `TableroCorcho`). Encima de la textura va
la misma imagen desenfocada (2 px), con contraste 0,5, brillo 0,86 y saturación 1,3 (sin esa saturación el corcho se
volvía fieltro gris: probado y descartado). `lectura: 'todo'` es el valor por defecto, con criterio: en el expediente casi
todo el tablero es zona de lectura (flechas y rótulos cruzan de lado a lado). Una zona (`{x, y, ancho, alto, borde}`)
alisa solo ese rectángulo con borde difuminado; `null` devuelve el corcho de antes. La luz de la lámpara queda encima, igual.
[`corcho-liso.jpg`](../../resultados/18-expediente/corcho-liso.jpg) (antes a la izquierda).

**Medido** (`medir_contraste.py --corcho`, `resultados/18-expediente/contraste-corcho.json`), en dos franjas sin piezas
de la galería de flechas (cuadro de 4,9 s; «antes» del final anterior, `out/18b-flechas/antes-ajustes.mp4`):

| | Antes | Ahora |
|---|---|---|
| Veta fina (contraste RMS local, sin la luz de la lámpara) | 0,192 | **0,073** (−62 %) |
| Energía de borde (gradiente medio × 1000) | 20,45 | **3,77** (−82 %) |
| Contraste RMS total (incluye la lámpara) | 0,372 | 0,326 |
| Corcho: mediana / 5 % más claro | `#83654b` / `#a48465` | `#765c45` / `#917559` |
| Halo de papel sobre la mediana / sobre el 5 % más claro | 4,24 / 2,74 | **4,91 / 3,40** |
| Rótulo (tinta sobre su papel) | sin cambio: 4,91–13,55 | sin cambio |
| Tinta de flecha sin halo sobre el corcho | 1,16–3,20 | 1,00–2,76 |
| Placa oscura de las etiquetas sobre el corcho | 3,19 | 2,75 |

Lectura: lo que competía con un trazo fino era la veta, y bajó a un tercio; el halo de papel, que es lo que separa la
flecha del fondo, gana contraste. Las tintas solas quedan aún más cerca del corcho (era 1–3:1 y no alcanzaba): por eso
el halo sigue siendo obligatorio. **Observado:** el tablero sigue leyéndose como corcho (cálido, con grano), en la toma
que entra a la foto no aparece borde ni costura, y los once tipos se distinguen a tamaño real.

**3 · Pupilas del cuervo más chicas** ([`pupilas_cuervo.py`](pupilas_cuervo.py), 0 créditos). En `cuervo-hoja.png` y en
`cuervo/cuervo-{frente,perfil,posado,ladeado,galleta}.png`: la versión anterior queda al lado con sufijo **`-v2`** (la
`-v1` del ceño sigue igual). El script encuentra los siete ojos de la hoja (manchas blancas redondas; las plumas no pasan
el filtro), ajusta el círculo de cada ojo, borra la pupila y dibuja otra al **70 % del radio** que conserva el punto donde
la vieja tocaba el borde: sigue mirando de reojo al mismo lado. Antialias de 8 × 8 por píxel; fuera del círculo del ojo
no cambia nada. Pupila sobre ojo: 0,36–0,39 → **0,25–0,28**. Píxeles cambiados: 3111 en la hoja, 441–927 por pieza. Una
primera pasada al 62 % dejaba un aro gris fantasma de la pupila vieja y una mirada algo vacía; se corrigió el borrado y se
subió a 70 %. Mirado a ×5: borde limpio, sin aro. [`cuervo-pupilas.jpg`](../../resultados/18-expediente/cuervo-pupilas.jpg).
No hay muestra animada del cuervo todavía, así que no hay clip que rehacer.

**Clips rehechos** (mismo procedimiento, `LAB_CONDICION=ajustes ./laboratorio/scripts/remotion.sh <muestra> final`;
registros en `resultados/18*/final-ajustes.json`; los finales anteriores quedan en `out/<muestra>/antes-ajustes.mp4`):

| Muestra | MP4 | Cuadros (ffprobe) | Render (s, pared) | Antes | Pico PSS (MB) |
|---|---|---|---|---|---|
| Corcho | `historia/laboratorio/out/18a-corcho/final.mp4` | 240 | 47,2 | 29,7 | 2650 |
| Flechas | `historia/laboratorio/out/18b-flechas/final.mp4` | 150 | 16,6 | 13,2 | 1962 |
| Flechas hervidas | `historia/laboratorio/out/18b-flechas-hervidas/final.mp4` | 150 | 16,0 | 14,4 | 1941 |
| Acta | `historia/laboratorio/out/18c-acta/final.mp4` | 360 | 22,9 | 19,3 | 1999 |
| Gato | `historia/laboratorio/out/18f-gato/final.mp4` | 150 | 13,5 | 11,7 | 2132 |
| Sorpresa | `historia/laboratorio/out/18g-sorpresa/final.mp4` | 150 | 14,5 | 12,5 | 2155 |

Mismo contenedor (Xeon 2,1 GHz, 4 hilos, sin GPU), 1920 × 1080. `revisar.py`: cero parpadeos y cero cuadros vacíos en los
seis. Los tiempos subieron entre 11 % y 59 %; **no se atribuye al desenfoque**: otro agente generaba imágenes en la
misma máquina mientras tanto (carga no controlada). Si importa, medir otra vez en reposo.

**Verificación:** `npm run typecheck` y `npm run reglas` sin errores; `npm run validar` de 001, 005 y 002: «Todo en orden».
**Pendiente:** los PNG del cuervo (y sus `-v2`) viven en R2 (`recursos/manifiesto.json`): hay que subirlos con
`npm run recursos:subir` para que otra máquina los tenga; no se subieron en este paso.

## Estados nuevos que piden los manuscritos (2026-12-01)

Lo que las pasadas de fe de los cuatro manuscritos (`videos/*/revision_manuscrito_*_fe.md`, secciones de código y de
recursos que faltan) y DIRECCION_EXPEDIENTE §14–15 le piden a las piezas. **Estado:** render técnico correcto y revisión
visual del agente; **sin aprobar por Gerson**. Ninguna pieza lleva datos de un episodio: todo llega por props. Las muestras
están en [`MuestraNuevos.tsx`](MuestraNuevos.tsx) y toman los datos de `reparto.json` (por `datos.ts`) o, donde el reparto
no los tiene, del guion que los pide (los sellos de La Fuente, `002…/guion-v4.md`; la carta del 7 de enero de 1852,
`003…/guion-v3.md`, ESC 4).

| Muestra | MP4 | Cuadros (ffprobe) | s | Render (s, pared) | Pico PSS (MB) |
|---|---|---|---|---|---|
| Acta de dos pasos con CONTINÚA (La Fuente) | `historia/laboratorio/out/18h-acta-dos-pasos/final.mp4` | 420 | 14,0 | 22,9 | 2522 |
| Acta abierta (Torrico) | `historia/laboratorio/out/18i-acta-abierta/final.mp4` | 240 | 8,0 | 16,0 | 2273 |
| Flecha acusada, varios rótulos y ramas | `historia/laboratorio/out/18j-flechas-nuevas/final.mp4` | 180 | 6,0 | 12,0 | 1945 |
| Hilo crudo, RECREACIÓN y sorpresa en ocre | `historia/laboratorio/out/18k-hilo-recreacion/final.mp4` | 180 | 6,0 | 14,8 | 2181 |
| La exageración en tres niveles | `historia/laboratorio/out/18l-exageracion/final.mp4` | 150 | 5,0 | 43,6 | 2482 |

**Medido** con `scripts/medir.py` en el contenedor de la sesión (Xeon 2,1 GHz, 4 hilos, sin GPU), 1920 × 1080, 30 fps,
con sonido; registros en `resultados/18{h,i,j,k,l}-*/final.json`, hojas de contactos y `revision.json` al lado. Las
actas y los dos corchos pasan de 5 s a propósito (hay que leerlos; la excepción está en `laboratorio/remotion/Root.tsx`).
Capturas: [`actas-nuevas.jpg`](../../resultados/18-expediente/actas-nuevas.jpg),
[`flechas-hilo-exageracion.jpg`](../../resultados/18-expediente/flechas-hilo-exageracion.jpg),
[`sorpresa-ocre.jpg`](../../resultados/18-expediente/sorpresa-ocre.jpg).

![actas](../../resultados/18-expediente/actas-nuevas.jpg)
![flechas, hilo y exageración](../../resultados/18-expediente/flechas-hilo-exageracion.jpg)

### Qué se agregó a cada pieza

| Pieza | Qué hay de nuevo | Cómo se usa |
|---|---|---|
| `Acta.tsx` | **CONTINÚA**, un estado propio: tono `continua` (violeta de tampón `#4a2f7a`, la tinta de copiar de oficina) y **forma propia**, un banderín que apunta a la derecha, hacia el episodio que viene. Ningún sello de pena tiene esa forma (todos son rectángulos), así que no se lee como IMPUNE, SIN PENA REGISTRADA, ASCENDIDO, ABSUELTO, CASTIGADO ni SEPARADO DEL CARGO | `selloContinua(n)` da el texto `CONTINÚA EN EL EP. n`. Como sello principal de un acta sin veredicto (`sello={{ ...selloContinua(4), en }}`) o, chico, al pie de un acta ya sellada (`continua={{ ...selloContinua(3), en, tachaEn? }}`); `tachaEn`: el corrector lo tacha cuando el caso se cierra (Ep. 2, C5, el CONTINÚA de Ulloa) |
| | **Acta abierta**: sin sello (o con el banderín por sello), el lugar del sello se ve como un recuadro punteado vacío; un campo con `valor: ''` queda como línea en blanco | `sello` ahora es opcional |
| | **Sello de dos pasos** (Ep. 2: `DESTITUIDO · 1831` → `MINISTRO DE HACIENDA · 1843`): cae el primero; cuando cae el segundo, más abajo y girado al revés, el primero se aclara (lo que fue antes) y el corrector traza una flecha roja del uno al otro | `sello={[primero, segundo]}` |
| | Los textos de sello se parten por el «·» y, si lo de antes es largo, en tres renglones; la letra se achica hasta caber (Oswald ≈ 0,55 em por letra, medido en estos cuadros) y nunca se sale del marco (`textLength` como último recurso) | — |
| | **Corregido:** `selloDe()` no conocía `sin_pena_registrada`, el valor que el reparto usa ahora (Vega, Amat, Kinder…): caía en «EL LIBRO NO LO DICE». Ahora da SIN PENA REGISTRADA | — |
| `Flecha.tsx` | Estado **`acusada`**: el trazo entero (no es algo que no pasó, es algo que el libro no da por probado), un **«?»** grande del corrector sobre la punta, escrito a mano después de que la punta llega, y la segunda línea `SEGÚN LA ACUSACIÓN` en el rótulo (cambia con `segunAcusacion`) | `estado="acusada"` |
| | **Varios rótulos** sobre un mismo trazo: cada uno en su punto del recorrido (`pos`, 0–1), su lado y su segundo | `rotulos={[{ texto, pos, lado?, en? }]}` |
| | **Ramas**: flechas del mismo tipo que salen de un punto del tronco hacia otra pieza; se dibujan cuando el tronco pasa por ahí | `ramas={[{ desde, a, texto?, en? }]}` |
| | El rótulo ahora se aleja de la flecha según lo que **mide** en esa dirección (en una flecha empinada, medio ancho, no medio alto) y va derecho en una flecha casi vertical. **Observado:** la galería 18b queda igual salvo el rótulo de `cargo` (en L), que ahora se apoya junto a su tramo en vez de alejarse por los otros dos | — |
| `Corcho.tsx` | **`HiloCrudo`**, un enlace aparte (no es un tipo de flecha): algodón sin teñir, hueso `#f4eedf`, mate, más grueso y opaco que el rojo, con la torsión en rayitas oblicuas y fibras sueltas en los extremos. No recibe color (nunca es rojo), no lleva rótulo ni dirección | `<HiloCrudo de a en t />`, de chinche a chinche |
| `Recorte.tsx` | **`Exageracion`** con nivel 1–3 (DIRECCION_EXPEDIENTE §14: a más monto, cadena más grande y hasta dos pares): 1 = cadena chica y un par; 2 = mediana y un par; 3 = grande con segunda vuelta y dos pares (el segundo, subido a la frente). `lentes` cambia los pares cuando el guion lo pide (Amat y Pezuela: grande con un par). `tira` pega una línea de cautela debajo (`SEGÚN ULLOA`). Crece a la vista: lentes, cadena 0,35 s después y lo del nivel 3 de a 0,3 s | `encima={<Exageracion nivel padre ojos tira? />}` sobre un `Recorte` |
| `Sorpresa.tsx` (nuevo) | La sorpresa del gato **en ocre por defecto** (§15), con `gato-sorpresa-ocre.png` de la muestra 19 (fondo `#c2a778` medido, igual al ocre de `FONDOS_SORPRESA`). `Gato.tsx` no se tocó (lo trabaja la muestra 19) y su `SorpresaGato` sigue en rojo por defecto para no cambiar las muestras hechas | `<Sorpresa t en dura />`; otro fondo con `fondo` |
| `Recreacion.tsx` (nuevo) | **`MarcaRecreacion`**: tirita de papel en una esquina del documento generado, a máquina, en tinta, con filete fino; viaja con el documento | `<MarcaRecreacion esquina tam texto? />` dentro del contenedor del papel |

### Contraste (medido)

[`medir_contraste.py --nuevos`](medir_contraste.py) → `resultados/18-expediente/contraste-nuevos.json` (WCAG 2.x;
«en el cuadro» = mediana del 4 % más oscuro de una caja contra la mitad clara, en el MP4 final).

| Qué | Nominal | En el cuadro |
|---|---|---|
| CONTINÚA, violeta sobre la hoja | 8,63:1 | 6,91:1 |
| MINISTRO DE HACIENDA, ocre | 5,11:1 | 4,23:1 (letra grande: pide 3:1) |
| DESTITUIDO aclarado (paso anterior) | 3,20:1 | 3,28:1: a propósito pesa menos; sigue sobre 3:1 |
| SEGÚN LA ACUSACIÓN, tinta sobre su tira | 13,55:1 | 13,48:1 |
| «?» rojo sobre su halo de papel | 5,18:1 | — |
| RECREACIÓN, tinta sobre su tira | 14,28:1 | 11,95:1 |
| Hilo crudo sobre el corcho | — | 3,95:1 (el hilo rojo, 1,55:1: el crudo se ve más que el rojo) |
| Hilo crudo contra la cartulina | 1,06:1 (apenas más claro) | — |
| Gato azul sobre el ocre | — | 5,93:1 |

ΔE OKLab del violeta de CONTINÚA contra las otras tintas de sello: 0,085 con el azul de ABSUELTO (cercano), 0,12–0,25 con
las demás. **Por eso CONTINÚA no se apoya en el color:** su forma (banderín con flecha) y su lugar (al pie, a la derecha,
o en el hueco del sello de un acta abierta) son la señal. Hilo crudo contra hilo rojo: ΔE 0,50.

### Pase de imagen y lo que se corrigió

- **Sello de dos pasos:** en la primera versión `MINISTRO DE HACIENDA` se salía del marco (la letra se calculaba a 0,5 em
  por mayúscula) y, al corregirlo a 0,6 em, quedaba en 21 px, ilegible. Ahora va en tres renglones (`MINISTRO DE /
  HACIENDA / 1843`). Los dos sellos se achicaron a 280 px para que el segundo no se saliera de la hoja.
- **Varios rótulos:** en una flecha diagonal los tres rótulos se pisaban entre sí y tapaban el trazo (el rótulo se alejaba
  medio alto aunque la flecha fuera casi vertical). Se corrigió la regla en `Flecha.tsx` (arriba) y la muestra pasó a una
  deuda vertical con los tres rótulos a la derecha, uno por momento (1822, 1825, 1849).
- **Ramas:** el rótulo de la flecha en L se iba lejos de su tramo; en L, el rótulo se apoya en su tramo.
- **«?» de la acusada:** tapaba el nombre de la ficha; ahora va un poco antes de la punta y hacia arriba.
- **Hilos sobre las fichas:** iban sobre el texto; ahora van de chinche a chinche. El hilo rojo de comparación va entre
  dos chinches sueltas: entre dos personas habría afirmado una relación de culpa que no se muestra aquí.
- **Acta abierta:** el recuadro del sello no aparecía si el acta tenía el banderín por sello; ahora se ve vacío hasta que cae.
- **Observado y no corregido:** `revisar.py` marca un parpadeo local en 18l, cuadro 129 (una zona, salto 10,3 con
  umbral 10). Es el golpe de pegado (`asienta` de la escala, ±0,1 %) sobre la trama de semitono de la cadena grande:
  remuestrea los puntos y hierve un cuadro (**inferido** de los PNG de los cuadros 128–130 y 145). A tamaño real no se
  ve como parpadeo. Las otras cuatro: cero parpadeos y cero cuadros vacíos.

### Para Gerson

1. CONTINÚA en violeta de tampón con forma de banderín, y el acta abierta con el recuadro del sello vacío.
2. El sello de dos pasos: el primero se aclara y el corrector une los dos con una flecha.
3. La flecha acusada con el «?» rojo sobre la punta.
4. El hilo crudo (hueso, mate, con torsión) frente al rojo.
5. Las tres tallas: la grande con segunda vuelta se sale del recorte a propósito (caricatura). En la muestra Vega lleva
   la talla chica solo para enseñarla: §15 dice que en el episodio va **sin** cadena.
6. RECREACIÓN como tirita en la esquina; en la muestra dice `RECREACIÓN · TEXTO DE Q, N. 121`, como pide el guion del Ep. 3.

**Verificación:** `npm run typecheck` y `npm run reglas` sin errores; `npm run validar` de 001, 005 y 002: «Todo en orden».
**No verificado:** el sonido escuchado con criterio, la prueba con otra persona, el render en la laptop de Gerson.
**Qué costó:** render 109,3 s de pared los cinco finales (más un intento de 18h que falló en el cuadro 305 por un efecto de
sonido de 0,4 s, más corto que sus dos fundidos: se alargó a 0,6 s). Agente y humano: no medidos. Créditos: ninguno.
