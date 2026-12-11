# Mesa de guiones, ronda 1 · silla IMAGEN (diseno-y-animacion, alineacion-visual, arte-generativo-svg, teoria-del-color)

Revisado contra `direccion_v2.md`, los 11 guiones y los archivos de R2 en disco. Medí: existencia y sha256 de cada PNG contra el manifiesto (53 coinciden, 0 distintos), proporción real de cada PNG, ancho de texto con las fuentes del repo y contrastes WCAG. Todo px/s y legibilidad en teléfono sigue siendo hipótesis.

## 1. Veredictos

| Short | Veredicto | Motivo principal |
|---|---|---|
| S1 | APROBADO | Construible tal cual. Recomiendo sacar la gota (IMAGEN-12) |
| S2 | CON CAMBIOS | Cita de 84 px no cabe en 3 líneas (IMAGEN-5); caja del manuscrito |
| S3 | CON CAMBIOS | Ficha de 30 caracteres no cabe (IMAGEN-1) |
| S4 | CON CAMBIOS | Rostro de Felipe V ausente en disco; «burdel» pasa el margen; fragata (IMAGEN-2, 4, 6) |
| S5 | CON CAMBIOS | Ficha de 34 caracteres (IMAGEN-1) |
| S6 | CON CAMBIOS | Paño inconstruible, QUINTO REAL choca con «y la alcabala», textos de 28 px, ficha de 42 caracteres |
| S7 | CON CAMBIOS | Textos α 0,5 (falla contraste); renglones sin ancla de x |
| S8 | CON CAMBIOS | Cambio de foco a α 0,35 (2,04:1); 28 px; color `castigo` fuera de §5 |
| S9 | CON CAMBIOS | Rostro de Quiroz ausente en disco; `copia-con-nota` choca con su cita; ficha de 39 caracteres |
| S10 | CON CAMBIOS | Ficha de 53 caracteres (1412 px) imposible |
| S11 | CON CAMBIOS | `la-serna-04-frio` ausente; tres cajas con proporción falsa; abre con cifra como S10 |

Ninguno es NO APROBADO: todos se construyen con v2 una vez corregidas cajas y textos.

## 2. Transversal

- **Existencia.** De ~110 PNG citados faltan en disco 3: `felipe-v-03-recompensa`, `quiroz-07-grave` y `la-serna-04-frio`. El manifiesto los lista: bajada incompleta, no necesariamente hueco de R2. Correr `node scripts/recursos.mjs bajar --video 005-la-plata-y-el-mercurio` y mirarlos a 1:1; si faltan, IMAGEN-2.
- **Catálogo §8 incompleto.** Existen y se usan, pero §8 no los lista: `C/recortes/*`, `sillon-virrey`, `medallon-silueta-virrey`, `tinta.png`, `libro-londres-1826`, `fig-acreedores-lima`, `siluetas-v7/*`, `v8/*`, `buque-britanico-1825`. Añadirlos (Dirección).
- **Cajas con proporción falsa.** Varios guiones dan cajas cuadradas a PNG que no lo son (IMAGEN-3). Regla: se fija un lado y el otro sale de la proporción real; nunca `scale` por eje.
- **Fichas.** `Ficha.tsx` es mono con 0,14 em de tracking: a 36 px cada carácter mide ≈ 26,6 px, y con el cuadrito quedan ≈ 767 px útiles, o sea ≤ 28 caracteres. Además escribe a 18 caracteres/s: no está «entera en el cuadro 0».
- **Variedad del cuadro 0** (§11·7): S7-S8 abren con las mismas dos actas, S8-S9 con acta, S10-S11 con cifra de 100 px. Propuesta en IMAGEN-11.
- **Láminas y tinta.** S3, S7 y S10 no llevan lámina; S6, S8 y S11 llevan varias. Balance razonable. `pina-esponjosa` (S6, S11) y `copia-con-nota` (S8, S9) se repiten con el mismo sentido: aceptable.
- **Contraste.** Tinta sobre papel con α 0,5 baja a ≈ 3:1, con α 0,35 a 2,04:1 (cálculo); §5 ya marca α 0,6 como ✗ en texto. Hay α 0,5 y 0,35 en S6, S7, S8.

## 3. Cambios

**IMAGEN-1 · Fichas (S3, S5, S6, S9, S10).** Acortar a ≤ 28 caracteres: S3 «INFORME ULLOA Y JUAN · 1749»; S5 «CORREGIDOR · PERÚ · 1560»; S6 «HUANCAVELICA · MINA DEL REY» (1758-1764 va en el riel); S9 «CORREGIDOR · PERÚ · 1777» (la definición ya está en la línea [DEF]); S10 «PERÚ · 1750-1759». En todos, `Ficha` con `cps` ≥ 120 para que quede completa en ≤ 9 cuadros, o dibujarla entera en el cuadro 0. Regla: marco de texto 96–900 (§4) y cuadro 0 «dibujado entero» (§11·2). Afecta: Texto (lo que sale está en otros rótulos), Dirección, Diseño y animación (cps).

**IMAGEN-2 · Rostros ausentes (S4 `s03·f4`, S9 `s08·f16`, S11 `s10·f4`).** Bajar de R2 y ver a 1:1. Si R2 no los tiene: nombre sin rostro (§10) para Felipe V y Quiroz; `la-serna-03-brazos-cruzados` para La Serna. Afecta: Dirección, Texto, Enseñar.

**IMAGEN-3 · Cajas con la proporción real.** Se fija un lado y el otro sale del PNG; nunca `scale` por eje.
- S11 `f5`: `arca-caja-real` (1,47) 260×177, y 400–577; `fig-acreedores-lima` (1,78) 330×186, x 96–426, y 880–1066 (hoy «260 de alto» da 462 de ancho).
- S11 `f10`: `libro-londres-1826` (0,75) 194×260, x 96–290, y 640–900; sus rótulos a x 303 (hoy 300 de ancho dan 402 de alto y pisan el rótulo de y 876).
- S9 `f3`: `copia-con-nota` (0,80) 240×301, x 630–870, y 760–1061 (hoy 600 vs 630 del acta de Areche es un «casi»); la cita, 670 px de texto, en x 303–900, y 1076–1162, dos líneas.
- S2 `f0`: `libro-manuscrito` (0,75) 522×700, x 378–900. S8 `f5`: `carta-lacrada` 335×240.
- `comerciante-lima` (0,57): 124 de ancho en S4, 147 en S11.
Afecta: Alineación, Dirección, Texto (posición de rótulos).

**IMAGEN-4 · Objetos que cruzan y tapan.**
- S6 (tres veces) y §3.4: `pella-en-pano` mide 580×1350 (vertical). «1100 px de ancho» da 2560 de alto y ×1,9 de ampliación: no se puede construir. Propuesta: cortina de papel de foja (SVG, 1080×1920 con grano, borde de ataque en tinta) y el paño a su alto nativo (1350, escala 1,0) montado en el borde de ataque; la cola L sigue siendo la del paño. 
- S4 `f9`: `fragata-francesa-costado` mide 1779×1430. A 540 de alto (franja 680–1220) tiene 672 de ancho y no tapa lo que está en y 340–670. Hay que sacar acta y cifra en `corto` antes del cruce y dejar bajo el barco solo la franja, o dar al barco 1080×868 (y 600–1468). Recorrido del objeto = foja + su ancho (1752 px): en 36 cuadros son 1460 px/s medios, sobre 1000; sube a 54 cuadros o se mide el pico.
Afecta: Diseño y animación (§3.4, §6), Dibujo (cortina), Dirección.

**IMAGEN-5 · Textos que no caben.**
- S2 `f10` golpe: «Empieza el abuso del Perú» mide 904 px a 84 px en negrita; cabe en x 180–900 (720) solo en 4 líneas («Empieza el abuso / del Perú desde / aquellos que / debieran corregirlo»), que ocupan ≈ 370 de alto en y 720–1080.
- S4 `f13`: «burdel · según el fiscal» a 56 px mide 527 y desde x 400 llega a 927; usar borde derecho en 900 (x 373–900).
- S6 `f16`: «QUINTO REAL» a 56 px mide ≈ 381 desde x 560 y llega a 941, pasa 900. Bajar a 48 px (≈ 327, hasta 887).
Afecta: Texto, Alineación, Enseñar.

**IMAGEN-6 · S6 `f20`, «y la alcabala».** En x 741, y 1120–1156 pisa la zona de QUINTO REAL (y 1120–1176). Ponerla en x 560, y 1190–1226, en el lugar de «(ya era la décima)», que sale en `corto` con «dos». Resultado: dos pérdidas alineadas en el mismo borde de la columna. Afecta: Texto (la décima es [EXT] y se retira), Enseñar, Dirección.

**IMAGEN-7 · Mínimo de 32 px (§4).** Hay 28 px en S6 `f19` («leyes citadas…»), `f22` («según Ulloa»), `f24` («Quiroz, p. 84») y en S8 `f12`, `f20`, `f24`. Subir a 32 y, si no cabe, acortar el texto. Afecta: Texto, Alineación.

**IMAGEN-8 · Alfa y contraste del texto.** S8 `f20`: Alasta, cárcel y copia a α 0,35 dan 2,04:1 y §3.6 pide ≥ 0,75 en el cambio de foco; además `f22` subraya en rojo «fiador de Ulloa» sobre un elemento a α 0,35. Cambiar a α 0,75 (5,98:1). Lo mismo con α 0,5 en S6 `f25`, S7 `f6` y S8 `f12`/`f23`: subir a 0,75 o sacar la pieza. Afecta: Dirección, Enseñar.

**IMAGEN-9 · Color `castigo` #43474f (S8) fuera de §5.** Pasa 7,39:1 sobre papel y 6,66:1 sobre el grano, así que es válido; falta declararlo en la tabla de §5 y en la excepción `paleta`, con la regla de daltonismo: rótulo «castigo» y forma de cadena obligatorios, no se junta con #5f666c (gota) en el mismo plano. Afecta: Dirección, Dibujo.

**IMAGEN-10 · S7 saturación (`f6–f8`).** Con 4 renglones, 2 actas, 2 nombres y la cola hay 8 piezas visibles (tope 6). Los renglones 1 y 2 salen en `corto` cuando entra el 4, en lugar de bajar a α 0,5, y todos nacen con borde izquierdo en x 96. Afecta: Texto, Enseñar.

**IMAGEN-11 · Variedad del cuadro 0.** S8: la carta como pieza principal a 335 px centrada en 540, con las actas a 183 px a cada lado, para que no repita el cuadro de S7. S11: abrir con el acta de Pezuela sola (270 px) y la ruta de fondo; `300 000` entra en `f2` con «trescientos mil pesos». Así S9 (acta) / S10 (cifra) / S11 (acta) alternan. Afecta: Dirección (pregunta del cuadro 0), Texto, Enseñar.

**IMAGEN-12 · S1, gota opcional: quitarla.** La gota es la firma de S6 (SF1 es su estreno con la caída de 430 px y el aplastamiento 0,12); si cae antes en S1 pierde peso y S1 + S6 la repiten. En S1 la excepción es la cuenta de discos. Afecta: Sonido (sale `23-mercurio` de S1), Texto, Dirección.

## 4. Respuestas a «lo que decide Gerson» (silla imagen)

- **S1-4, gota opcional:** quitarla de S1 (IMAGEN-12).
- **S6-4, gota que se vuelve nodo:** sí, es construible (`gota-mercurio` y `amalgama-en-cuenco` tienen alfa).
- **S6-3, pan de 140 o aire para 180:** 140, midiendo el pico. Medí: 3 paneos de 3840 px a ×0,3155 suman 3635 px (la dirección dice ≈ 3360) y 2683 de recorrido con la ventana de 952; a 140 cuadros son 575 px/s medios (pico ≈ 2×), a 180 son 447. La coincidencia de la gota es el tipo 1 de §3: con el paño y el corte duro S6 tiene 3 tipos, no 2; declararlo.
- **S8-1, paralaje:** mantenerlo. Las capas de `playa-noche` existen y 18 px en 60 cuadros es velocidad trivial.
- **S9-2, `tinta.png`:** aprobarla. Mide 2688×1520; entra en 616×360 sin ampliar. Añadir a §8.
- **S9-5 y S10-5/S11-6, variedad:** aceptar el cambio de IMAGEN-11.
- **S10-1, cifra en el cuadro 0:** la cifra desde el cuadro 0 y `pesos al año` en `f4`, como propone el guion; reconcilia §10 con SF4 y nada cambia de coordenada.
- **S11-3, `libro-londres-1826`:** aprobarlo con la caja de IMAGEN-3: es nítido (1744×2336) y distingue el short de S2.
- **S1-6, teléfono:** abierto; medir «× 150» y los rótulos de dos líneas de 270 px.
