# sh06 · «Y perdió» · V1 · AV-1, el guion sonoro (silla SONIDO)

**Versión después de la puerta V1** (2026-12-11). Se aplicaron las líneas [Sonido] de `../../v1_puerta.md`:
- A pasa a 1,8 s;
- se suman 0,1 s a las pausas que siguen a «pagarlo» y a «denunciado»;
- se agrega el cerrojo en «presos» y en «libres».

La toma es la misma de V1: solo cambiaron los huecos. Todos los tiempos de este archivo se volvieron a medir.

Skills cargados: `audiovision` (Chion) y `audiovision-2` (Davis). Leídos: `v1_puerta.md`, `FLUJO_SHORTS.md` §3 (V1),
`biblia.md`, `v1/guion.md` y `v1/voz_trabajo.txt`.

**Todo es medido; nadie escuchó la toma.** Los tiempos salen de ElevenLabs Scribe sobre el archivo final (±0,05 s).

## 1. La toma de trabajo

**Archivo:** `voz/sh06_v1_voz.mp3`. Es la voz con los cortes ya puestos. Es solo voz, sin el cerrojo (punto 5).

**Voz y ajustes:** Joder Jolines con el ajuste B: `sku3dGbfu1taqEDqvHsQ`, `eleven_v4`, `stability 0.35`,
`similarity_boost 0.8`, `style 0.35`, `es`.

**Cómo se armó:**
- **Una sola toma**, la de V1, que no se regeneró.
- **Los huecos** se llevaron a su largo con el aire de la propia toma (unos −80 dBFS), con fundidos de 10 ms. No hay silencio
  digital.
- **En «pagarlo» y «denunciado»** los 0,1 s se sumaron en el punto más quieto de la pausa, antes de la inhalación que lleva a
  la frase siguiente. Así la inhalación queda pegada a su frase.
- **Normalización:** −16,0 LUFS, pico −2,8 dBFS, LRA 5,2 LU. La toma salió de ElevenLabs a −22,0 LUFS: se subió 7,2 dB y se
  usó un limitador de picos.
- El montaje está en `voz/generacion.json`.

**Cotejo:**
- **Scribe:** el 100 % de las palabras coincide con el texto.
- **faster-whisper `small`:** el 98,2 % coincide. Tiene tres dudas:
  - oye «Juancavelica» por «Huancavelica»;
  - escribe «1764» sin el «mil», un error de transcripción de cifras;
  - oye «deja**rlos**» donde el texto y Scribe dicen «dejarlo».

  «Huancavelica» y «dejarlo» son para comprobar al oído.

**Otros archivos:**
- `voz/palabras.json`: las palabras con sus tiempos.
- `voz/tiempos.json`: las frases, los cortes y los hit points en segundos y cuadros.
- `voz/cotejo.json`: el cotejo con Scribe y con whisper.

### Medidas

| Qué | Medido | Meta | Estado |
|---|---|---|---|
| ¿Acelera «y perdió»? | **No.** Va a 6,25 sílabas/s contra 6,44 del resto (−3,0 %): va un poco más lento | ≤ +10 % | Cumple. En palabras por segundo da +21 %, pero esa medida no sirve en una frase de dos palabras |
| Corte A, después de «libres» | **1,80 s** | ≈ 1,8 s | Cumple. En V1 eran 1,26 s |
| Pausa después de «pagarlo» | **0,76 s** | ≥ 0,7 s | Cumple. En V1 eran 0,66 s |
| Pausa después de «denunciado» | **0,66 s** | ≥ 0,6 s | Cumple. En V1 eran 0,56 s |
| Pausa antes de «y perdió» (corte B) | **1,56 s** | 1,5 s | Cumple. Sin cambios |
| Silencio después de «y perdió» (corte C) | **2,28 s** de palabra a palabra: 2,0 s de aire y la inhalación antes de «Tuvo» | 2,0 s | Cumple. Sin cambios |
| Corte D, la cola después de «1764» | **1,56 s** | 1,5 s | Cumple |
| Fin del contexto (después de «órdenes») | 11,88 s | ≈ 11 s | Sin cambios: los huecos nuevos están todos después |
| Duración de la voz con cortes y cola | **53,52 s** | Con el sello, ≈ 54,2 s | Con el trazo del sello (0,4 s) y el empalme de 6 a 10 cuadros, da unos **54,1–54,2 s**. Cumple. Sigue algo por debajo de los 55 s de la biblioteca; ya estaba aceptado en la puerta |

## 2. Tabla de segundos reales por frase (para que Dibujo reajuste las miniaturas)

Las frases hasta «libres» no se movieron. Desde «Según Ulloa» todo se corre +0,54 s; desde «La red» +0,64 s; y desde
«Abrieron» +0,74 s.

| Miniatura | Frase | Inicio | Fin | Pausa después | Palabras ancla (segundo de inicio) |
|---|---|---|---|---|---|
| m01 | *(cuadro 0)* | 0,00 | 0,14 | — | — |
| m02 | Huancavelica, mil setecientos sesenta. | 0,14 | 2,66 | 0,68 | «1760», 1,30 (la regla entra aquí) |
| m02 → m03 → m04 | En la mina de mercurio del rey, el marino Antonio de Ulloa metió presos a sus inspectores. | 3,34 | 8,24 | 0,60 | «Ulloa», 6,16 (ficha) · **«presos», 6,92 (la puerta se cierra con el cerrojo)** |
| m04 | Se habían aliado con los mineros para desobedecer sus órdenes. | 8,84 | 11,88 | 0,68 | — |
| m05 | Al año siguiente, un juez de Lima los dejó libres. | 12,56 | 15,14 | **1,80 (A)** | **«libres», 14,72 (la puerta se abre con el cerrojo)** |
| m06 | Según Ulloa, el cargo de gobernador llevaba un soborno de costumbre: | 16,94 | 20,48 | 0,42 | «Ulloa», 17,24 (el rótulo «según Ulloa») |
| m06 | diez mil pesos para el virrey. | 20,90 | 22,50 | 0,66 | «10 000», 20,90 |
| m06 | Él se negó a pagarlo. | 23,16 | 24,40 | **0,76** | «pagarlo», 23,96 (la bolsa no sube) |
| m07 | La red de sus enemigos subía más alto: | 25,16 | 27,12 | 0,32 | «red», 25,28 |
| m07 | hasta varios jueces de Lima y el virrey. | 27,44 | 29,60 | 0,62 | — |
| m08 (estado 1) | Los primeros fallos le dieron la razón a Ulloa. | 30,22 | 32,32 | 0,58 | «razón», 31,58 |
| m08 (estado 2) | Pero el virrey y un fiscal lo acusaron a él de los mismos delitos que había denunciado. | 32,90 | 37,34 | **0,66** | «Pero», 32,90 (la flecha gira aquí) · «denunciado», 36,76 |
| m09 | Abrieron una investigación tras otra, hasta dejarlo sin ninguna autoridad en la mina. | 38,00 | 42,48 | 0,60 | «autoridad», 41,48 |
| m09 | Ulloa se enfrentó a esa red… | 43,08 | 44,62 | **1,56 (B)** | «red», 44,36 (entran los hilos rojos) |
| m09 congelado | *(quietud)* | 44,62 | 46,18 | — | — |
| **m10 · GOLPE** | y perdió. | 46,18 | 46,66 | **2,28 (C)** | «perdió», 46,30 |
| m10 congelado | *(silencio total)* | 46,66 | 48,94 | — | inhalación hacia 48,6–48,9 |
| m11 | Tuvo que dejar el Perú en mil setecientos sesenta y cuatro. | 48,94 | 51,96 | **1,56 (D)** | «1764», 50,30 |
| m11 → m12 | *(imagen quieta y sello)* | 51,96 | 53,52 | — | sello hacia 53,5 |

## 3. Dónde calla la voz y por qué

| Tramo | Duración | Por qué |
|---|---|---|
| 0,00–0,14 | 0,14 s | Es el cuadro 0: la pregunta «¿Se podía limpiar la mina?» se lee antes de la voz |
| **A**, 15,14–16,94 | **1,80 s** | La puerta abierta se queda en pantalla: el espectador ve sin voz que lo que Ulloa cerró otro lo abrió. Es el respiro del primer párrafo (§8). El cerrojo de «libres» suena justo antes, así que A empieza con la consecuencia ya dicha por el sonido y deja que la imagen la sostenga. A tiene música; el único vacío pleno sigue siendo C |
| Pausas naturales | 0,32–0,76 s | Las de la toma. Solo dos se alargaron 0,1 s: después de «pagarlo» (la negativa se asienta antes de que suba la red) y después de «denunciado» (la vuelta de la acusación se asienta antes de la pila) |
| **B**, 44,62–46,18 | 1,56 s | **La espera.** La coma en alto de «esa red…» deja la frase abierta y la quietud la sostiene [Chion, cap. 6; H15]. Ahora A es más largo (1,80 s) que B. Pero B se distingue por lo que viene: la imagen se congela con la música sostenida, mientras que en A la imagen respira. Si al oírlo B pierde peso al lado de A, la salida es subir B a 1,8–2,0 s, no acortar A. Lo decide Dirección en V2 |
| **C**, 46,66–48,94 | 2,0 s más la inhalación | Es el silencio del short (punto 4) |
| **D**, 51,96–53,52 | 1,56 s | La imagen quieta final con la música en nota; después, el sello |

## 4. El silencio y su motivo

- **C va después del golpe y no antes:** sin voz, sin música y sin ambiente, durante 2,0 s. Es el único silencio largo de la
  serie (`historia/CLAUDE.md` §6).
  - Antes del golpe hay **espera** (B): la música se sostiene y la imagen se congela.
  - Después hay **vacío** (C): la música se retira al terminar «perdió».
  - Lo que se retira es un sonido ya establecido, y eso pesa más que un silencio que nunca tuvo nada (H10).
  - El vacío es la consecuencia, no el anuncio (BF27).
- **No es audio a cero.** Queda el aire de la toma, unos −80 dBFS. En V2 el ambiente se apaga aquí [Chion, cap. 3·8].
- **La inhalación antes de «Tuvo»** se queda. Es un indicio materializador: la voz vuelve con cuerpo antes de que vuelva la
  palabra [Chion, cap. 5].
- **La música vuelve baja con «Tuvo»** (48,94 s, c 1468).

## 5. Síncresis: un golpe, un sello y la rima del cerrojo

La regla: si todo recibe acento, nada destaca (BF30, H15). Los cuadros son a 30 fps.

| # | Qué | Segundo y cuadro | Qué se acentúa y por qué |
|---|---|---|---|
| Cerrojo 1 | La puerta se cierra sobre los inspectores (m04) | **«presos», 6,92 s (c 208)** | La acción con su verbo. Es un sonido de contacto, seco y corto: da peso a la puerta, no dramatiza la prisión |
| Cerrojo 2 | La misma puerta se abre (m05) | **«libres», 14,72 s (c 442)** | **El mismo sonido.** Es la rima: la misma fuente con el gesto contrario. Se oye que lo que Ulloa cerró otro lo abrió, y esa rima enseña el giro del short |
| **H1 · golpe** | Corte a m10, casi negro | El corte cae en «perdió», **46,30 s (c 1389)**. La música se corta en seco al terminar la palabra, **46,66 s (c 1400)** | El corte de imagen va con la palabra que da el resultado (BF30), y la música se va con ella. No lleva efecto: el golpe es la retirada de la música. Sigue siendo el único acento fuerte |
| **H2 · sello** | La regla de tinta cierra el anillo y empalma con m01 | Hacia **53,52 s (c 1606)** | Un tic de pluma, el mismo que cuando entra la regla en «1760» (1,30 s, c 39) |

**Nada más se acentúa:** la flecha que gira en «Pero» (32,90 s, c 987) y la pila de m09 van sin sonido.

### El cerrojo, como se entrega

**Archivos** (en `sonido/`; la voz queda limpia en `voz/`):

| Archivo | Qué es |
|---|---|
| `cerrojo.mp3` | El golpe solo, de 0,25 s |
| `sh06_v1_cerrojo_pista.mp3` | Una pista del largo de la voz con los dos cerrojos en su lugar, lista para la mezcla |
| `sh06_v1_previa_voz_cerrojo.mp3` | La voz con los cerrojos, solo para oír. No es la mezcla de V2 |
| `cerrojo.json` | La fuente, el recorte y los niveles medidos |

**De dónde sale.** No se generó nada con IA. Sale de la biblioteca del repo:
`public/compartido/audio/sfx/higgsfield/27-reja-cierra.mp3`. Según
`videos/005-la-plata-y-el-mercurio/recursos_sonido_2026-12-03.md`, es del catálogo de Epidemic Sound
(`d98a53eb-dc71-4ca6-b057-69ea226ac947`), el mismo que usó el Ep. 1 largo para esta escena.

**Recorte sin cola:**
- Se toma solo el golpe del pestillo, de 0,945 a 1,195 s del archivo.
- Lleva un fundido de entrada de 2 ms y uno de salida de 100 ms.
- Se corta antes de que zumben las barras («bars ring, corridor»).
- Quedan fuera la reverberación de pasillo y el chirrido, que lo volverían escena de cárcel.

**El mismo archivo para cerrar y para abrir.** La biblioteca tiene también `27-reja-abre.mp3`, pero es un chirrido largo de
3,6 s: otro sonido, que rompería la rima y tendría cola.

**Colocación:** el transitorio cae exacto en el arranque de «presos» (6,92 s) y de «libres» (14,72 s).

**Nivel, medido con ebur128 en sonoridad momentánea (ventana de 400 ms):**

| Qué | Máximo momentáneo |
|---|---|
| El cerrojo | **−37,0 LUFS** (pico −19,3 dBFS) |
| La voz en H1 («y perdió», 46,0–47,0 s) | **−24,0 LUFS** |
| La voz en «presos» | −16,6 LUFS |
| La voz en «libres» | −21,5 LUFS |

- **Queda 13,0 dB por debajo de H1.** Cumple los 12 dB o más.
- **Aviso.** «y perdió» se dice bajo, así que la regla deja el cerrojo unos 20 dB por debajo de la voz en «presos», cerca del
  nivel de la música (20–24 dB bajo la voz). Es un transitorio y debería asomar, pero puede quedar tapado.
- Si en V2 no se oye, hay dos salidas que no tocan la regla. Las decide Dirección:
  - correrlo a la pausa que sigue a cada palabra: después de «inspectores», a 8,24 s, y al empezar A, a 15,14 s;
  - medir H1 contra el pico de la mezcla en el golpe y no contra la voz sola.

## 6. Lo que queda fuera de campo

- **La sentencia.** El libro no da un fallo final, ni fecha, ni juez. No hay martillo, ni lectura de sentencia, ni voz de un
  juez. «Y perdió» es el juicio de la voz, y el silencio C ocupa el lugar de la sentencia que no existe.
- **La prisión.** El cerrojo es la puerta y nada más: sin pasos, sin rejas que zumban, sin pasillo, sin voces de presos.
- **El virrey, el fiscal y los jueces** no tienen voz ni sonido propio.
- **La mina:** no lleva ruidos sintetizados (`historia/CLAUDE.md` §6). Si en V2 hay un ambiente real de mina, entra solo en m02
  y se retira antes de m06.
- **La salida del Perú (1764):** sin mar ni barco.

## 7. Lo que queda para V2 (AV-2)

- **Spotting de la música:**
  - bajo desde 0,14 s;
  - presente desde m07 (25,16 s);
  - sostenida en B, sin cambiar de estado;
  - corte en seco en c 1400;
  - silencio en C;
  - entrada baja con «Tuvo» (c 1468);
  - nota en D;
  - sello en c 1606.
- **Bombeo:** la música bajo la voz se sostiene en las pausas de 0,3–0,8 s. En A (1,80 s) puede volver despacio y sostener.
- **Oír:**
  - «Huancavelica» y «dejarlo»;
  - si el cerrojo asoma bajo la voz o queda tapado (punto 5);
  - si B, ahora más corto que A, sigue oyéndose como espera;
  - si 2,0 s de vacío en el celular se oyen como silencio o como falla.

## Lo que no se midió

- Nadie escuchó la toma ni la previa con el cerrojo.
- Las sílabas por segundo son aproximadas: núcleos vocálicos, y los diptongos cuentan uno.
- Tiempo de trabajo de esta silla: humano `null`, agente `null`, render `null`.
- No se hizo commit.
