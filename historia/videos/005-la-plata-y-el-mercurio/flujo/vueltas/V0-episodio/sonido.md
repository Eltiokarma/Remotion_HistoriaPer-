# Sonido · Ep. 1 segunda parte (1758–1821) · V0 en palabras

**Silla:** Sonido (propone). **Decide y firma:** Dirección general. Sin voz, sin música nueva, sin créditos, sin commits. Apartado Sonido de la biblia.
**Skills cargados (frase textual y sección):**
- `audiovision`, §3 (Flujo para diseñar), punto 8: «El audio a cero puede sentirse como corte técnico.»
- `audiovision-2`, §3 (Flujo para musicalizar), paso 2: «La música puede fijar una interpretación antes de que la historia la confirme (BF27).»

**Lo leído:** `ep1_dos_partes.md`; las dos `direccion.md` de V0; `decision_direccion_general.md`; CLAUDE §6, §8 y §13; `musica/BIBLIOTECA.md`; `docs/REGLAS_SUNO.md`; `musica_v3_2026-12-05.md`; `lecciones.md` (Voz, Música, Efectos); `recursos_sonido_2026-12-03.md`; y el `sonido.md` de la primera parte (el reparto de tramos es de los dos).
**Honestidad:** nada se oyó. Tonalidades y tempos son los inferidos de BIBLIOTECA; los tramos son propuestas hasta correr `scripts/musica_compas.py`. Tiempos: los de Dirección (150 palabras/min, **estimados**).

---

## 1. Qué hace el sonido en esta parte

La emoción es **impotencia**. La imagen guía es la mina como columna que se ahueca (pilares en pie en s03, pilares sacados en s14). El sonido hace dos trabajos:

1. **Caracterizar el peso del sistema** con un sonido que no cambia: la chacona (un bajo que se repite) bajo las escenas del virrey y la reforma. Un sonido continuo da duración compartida a planos distintos (audiovision, §5 cap. 10, H16).
2. **Hacer sentir la ausencia dos veces** (s07 y s14) y que la segunda pese más que la primera.

El motivo de la primera parte vuelve: el **pedal grave en mi** (stem «Keyboard» de `ep1-tension_v2`), «lo que se escribe y no puede decirse de frente». Aquí suena en la apertura (s01), en la salida del primer silencio (s07), en el informe sobre el escritorio de Areche (s11) y en el hilo final del informe publicado en Londres (s18): **cuatro veces**.

## 2. Curva de estados de música por escena

Estados: **bajo · presente · protagonista · pico · nota**. Música de punta a punta; las únicas ausencias son los dos silencios (§3). Pistas solo de la biblioteca común. Reparto de tramos con la primera parte en su `sonido.md` §2.1 (aquí se usan los **otros** tramos).

| Escena | Tiempo | Int. | Pista y tramo (s) | Estado | Qué hace |
|---|---|---:|---|---|---|
| s01 apertura | 0:00–0:55 | 3 | `ep1-tension_v2` 100–145; **pedal en mi desde el cuadro 0** | bajo; el pedal sube con la pregunta (~0:11) y baja en el dato duro (~0:16) | Es lo primero que oye quien viene de la primera parte (§5). Nunca un acorde sobre la pregunta (Mu4). Tras «treinta mil / doscientos», entran las cuerdas y madera sin pedal en la promesa (~0:35). |
| s02 el país de 1758 | 0:55–1:30 | 2 | `ep1-recorrido_v1` 108–140, sin el pico de 102–108 | bajo | La chacona entra: el sistema como estado del país. La mirada atrás del reparto va sin acento. |
| s03 el gobernador sin cuentas | 1:30–3:10 | 3 | `ep1-respiro_v1` 70–140 (arpa) | bajo | **Cruce de familia** (mi menor → sol menor) dentro del acto, en la pausa de «PERO la mina era peor»: fundido de 5 s a pulso. Las barras de plata «el día de su santo» solo con efecto (§4), sin música que las festeje. |
| s04 la mina rinde | 3:10–3:45 | 3 | `ep1-rebelion_v1` 0–35 | bajo → presente | Comienzo quieto que crece: la producción sube. Misma familia que el respiro (sol menor). |
| s05 presos, visita y juicio | 3:45–5:00 | 4 | `ep1-rebelion_v1` 35–100 | presente | La visita del oidor y los presos que se sueltan. Sin pico: la injusticia es administrativa, no heroica. |
| s06 el precio del puesto | 5:00–5:30 | 3 | `ep1-respiro_v1` 70–100 (bucle) | bajo | Los 10 000 pesos de Ulloa: mesa seca, arpa. |
| **s07 «y perdió»** | 5:30–6:35 | 4 | `ep1-cierre_v1` 100–138 (do mayor, chacona cansada) | presente → **silencio** → pedal | Ver §3. Las dos cartas (Panamá, Alasta) van **antes**; «y perdió» es lo último. |
| s08 Amat | 6:35–8:30 | 3 | `ep1-recorrido_v1` 140–192 con **stems rotados** (Bass+Strings → +Percussion en «fiadores» → sin Percussion al final) + `serie-mascotas_v1` solo el motivo del gato | presente | El virrey que, según Quiroz, elevó la corrupción a nuevas alturas. La chacona sigue: «el sistema sigue». El pizzicato del gato no pasa de 6 s. |
| s09 se va Amat | 8:30–9:25 | 3 | misma chacona, **sin percusión**, a otro compás | bajo | La residencia «que el libro no dice cómo terminó»: un cierre sin cierre; termina en una nota larga, no en acorde. |
| s10 el plumazo | 9:25–10:10 | 3 | `ep1-tension_v2` 100–145 (stems Bass+Strings, **sin pedal**) | presente | Potosí pasa a otro virreinato de un plumazo. |
| s11 Areche contra Guirior | 10:10–11:30 | 3 | `ep1-respiro_v1` 70–140 (otro compás) + **pedal en mi con «el informe de Ulloa… en el escritorio»** | bajo | El pedal reaparece solo con el informe (rima con la primera parte). El virrey retirado: sin acento. |
| s12 Túpac Amaru | 11:30–12:35 | 4 | `ep1-rebelion_v1` 100–144 | protagonista (no pico) | Crece hacia el golpe grave final de 138 s, que decae hasta 141,5 s: va **debajo de «la plaza del Cuzco»**, sin fanfarria y sin efecto de ejecución. |
| s13 lo que se abolió | 12:35–13:15 | 3 | `ep1-respiro_v1` (bucle, stems sin Strings) | bajo | La frase en negro «la misma autoridad despótica que los corregidores»: solo el arpa. |
| **s14 la mina se cae** | 13:15–14:10 | **5** | `ep1-golpe_v1` 100–146 (pico de 108–118) | presente → **silencio** → mundo | El golpe y el silencio; ver §3 y §4. |
| s15 la marcha atrás | 14:10–14:45 | 3 | `ep1-respiro_v1` bajo | bajo | Después del 5 viene un 3: respira. |
| s16 los últimos virreyes | 14:45–16:45 | 3 | `V01_mus-G_ver01_3` (la deuda, 34,5 s, bucle) → `ep1-cierre_v1` 138–150 (bordón) | bajo; bordón como nota en «mina cerrada en 1812» | «Una mina fiada» (deuda) y «un virrey depuesto por venal» (Pezuela). |
| s17 la cuenta | 16:45–18:45 | 4 | `V01 · aprender-a-medir` 55–91 (bucle de compases) | presente, calma medida | Mismo gesto sonoro que la cuenta de la primera parte: **cuando se cuenta, suena esta pista**. La cifra va sola; el eco de la pregunta, sobre el pedal ausente. Decisión de Dirección general (§8). |
| s18 lo que hereda la república | 18:45–19:40 | 2 | `ep1-cierre_v1` bordón + **pedal en mi con «publicado en Londres en 1826»** → **tema provisional** en la tarjeta «Próximo» | nota → tema | El pedal se retira antes de que entre el tema (re menor 27,5 s, anclado a la tarjeta; Mu7). Quena solo aquí (Mu9). |

Cruces de familia, todos en pausas de voz o tarjetas, **a escuchar primero**: s02→s03 (mi→sol), s09→s10 (plana→mi) y s13→s14 (plana→do menor, de `respiro` a `golpe`; misma familia plana, riesgo menor). Plan B común: el pedal en mi como nota puente.

**Aviso de material (igual que la primera parte):** esta parte necesita ≈ 19 min y los tramos que le tocan suman ≈ 10 min de música distinta. El resto son bucles de compases enteros y stems rotados. Si al escuchar los bucles de s03/s06/s11/s13 (arpa) cansan, la única petición razonable es una pista nueva en sol menor tipo `respiro 2`, **después** de escuchar (REGLAS_SUNO regla 16, Mu10).

## 3. Los dos silencios que riman

Dirección general los aceptó (CLAUDE §6 pide uno; el segundo es el del dato más fuerte). Evalúo **si la música queda rota** y cómo entra y sale cada uno.

### 3.1 Veredicto

**No queda rota si los dos cumplen cinco condiciones** (Mu5, audiovision §3.8: el silencio se construye retirando algo ya establecido; un audio a cero sin preparación suena a falla técnica):
1. La música estaba **presente** (estado «presente») ≥ 8 s antes; el oído ya la aceptó.
2. Se retira **en la última sílaba** de la frase, en un pulso de la pista, sobre un intervalo abierto (quinta/octava), no a medio gesto.
3. La retirada dura **6 cuadros** (el mínimo de CLAUDE §6 y se oye como corte seco). Es la lectura que se le da a «Ningún audio entra o sale en seco salvo intención»: aquí la hay.
4. **Nada** entra durante el silencio: ni mesa, ni mundo, ni efecto (Mu5).
5. La salida **no comenta** el silencio con un acorde: vuelve un sonido pequeño.

El riesgo real no es que la música «se rompa», sino que **el segundo silencio parezca copia del primero**. Dos silencios iguales son un truco; dos silencios con el mismo gesto y distinta consecuencia son una rima. Por eso:

| | **s07 · «y perdió»** | **s14 · «unos doscientos»** |
|---|---|---|
| Qué precede | Música tranquila (`cierre`, 100–138) y la voz baja | **El sonido más fuerte del episodio**: crujidos de roca que crecen (`19-crujido-roca`), el derrumbe (`45-derrumbe-1786`, en el **respiro**, pico a −3 dBFS como excepción declarada, E5) y su cola |
| Dónde se corta | Última sílaba de «perdió» | Última sílaba de «doscientos» |
| Duración | **2,0 s** | **2,5 s** (puede llegar a 3) |
| Qué se retira | Solo la música (el aire de la mesa a −45 LUFS ya estaba apagado tras la carta) | **Música y mundo a la vez**: es la retirada de un sonido establecido, y eso hace más ausencia (H10) |
| Qué se ve | Palabra `PERDIÓ`, quieta | Pilares sacados, el mismo encuadre de s03 |
| Cómo se sale | **El pedal en mi, solo**, en estado bajo, sin pulso: queda «lo que Ulloa escribió». Después, el respiro de montaje y la chacona de s08 | **El viento de altura** (`01-viento-puna`), 1,2 s, y después las notas sueltas del arpa: el mundo sigue, la mina ya no |
| Qué significa | Perdió un hombre | Murieron doscientos |

El contraste hace que el segundo pese más: el primero cae sobre la quietud, el segundo sobre el ruido. Con esto **se mantienen los dos** y se baja (a) a una pausa de 1,2 s solo si Gerson, al escucharlos, siente que el primero gasta el segundo (Dirección lo ofrece).

### 3.2 Dónde más calla la voz

Respiros montados, no regrabados (V10): s01, 0,4 / 0,8 / 1,2 s alrededor de la pregunta (Dirección); s02, 0,5 s antes de «PERO la mina era peor»; s05, 1,0 s tras «el juez de Lima suelta a los presos»; s12, 1,5 s tras «la plaza del Cuzco» (música sola, sin efecto); s13, 1,5 s tras la frase en negro; s16, 1,5 s tras «mil ochocientos doce»; s17, 2 s **antes** de la cifra de los cincuenta (para cargarla) y 1,5 s después del eco de la pregunta; s18, 1,5 s antes de «Próximo».

## 4. Presupuesto de golpes y efectos

Regla de base: «Si todo recibe acento, nada destaca» (audiovision §3.4). Cada efecto, anclado a una palabra o a un cuadro (E3); ninguno tapa una cifra o un nombre (E7); variantes con semilla (E6).

| Clase | Presupuesto | Dónde |
|---|---:|---|
| **A · golpe mayor** | **1** | **s14**: el derrumbe de 1786 (`45-derrumbe-1786` y `45-derrumbe-cola`): lo más fuerte del episodio, pico a −3 dBFS **como excepción declarada** (E5; `ducking`/`largo-silencio` en `escenas.json`). Cae en el respiro, sin tapar la voz |
| **B · acento medio** (≈ −12 dBFS) | **4** | s03 una barra de plata sobre «el día de su santo» (`16-barras-plata`); s05 la reja que se abre para los presos (`27-reja-abre`); s08 el sello `SIN PENA REGISTRADA` (`37-sello`, **siempre el mismo archivo y nivel**, E9); s11 el lacre del informe (`37-sello`) |
| **C · foley de mesa** | ≤ 6 por minuto | `33-hoja`, `34-chinche`, `36-pluma`; la pluma de s11 es el mismo gesto que las de la primera parte |
| **D · mundo** | continuo | entra 12 cuadros antes de que la cámara entre en su ventana, sale 15 después (E2). **La cámara no entra a la mina hasta s14**: hasta entonces la mina se oye lejana |

No hay efecto de ejecución en la plaza del Cuzco (s12): viento, música sola. El sonido de la violencia no se muestra; el dato lo da la voz. Tampoco hay efecto sobre «y perdió» ni sobre «PERDIÓ» (silencio total).

### 4.1 Ambiente (viento de altura, puerto, mina)

Archivos de `public/compartido/audio/ambiente/higgsfield/` (a −30 LUFS; bajan 8 dB bajo voz). Nada sintetizado (E1).

| Lugar | Escenas | Archivo |
|---|---|---|
| **Viento de altura** | s01 (desde el cuadro 0, ver §5), s14 (la salida), s18 | `01-viento-puna`, `02-cielo-altura-aves` |
| **Mina** (de lejos hasta s14) | s03, s04, s14, s16 | `06-interior-mina`, `07-horno-desazogar`; s14: crujidos y polvo (`19-crujido-roca`, `22-tierra-polvo`) con el derrumbe |
| Lima, salas | s05, s06, s07, s08, s09, s11 | `03-plaza-lima-1707` (el año es del archivo; el oído no lo distingue), `13-tono-sala-mesa`, `14-murmullo-juicio` en la visita y el juicio |
| **Puerto** | s16 (1821, la salida del último virrey) | `04-costa-pisco`, `15-remos`; el Callao de 1821 está en `e2-04-callao-1821` pero es del Ep. 2 (descarga propia, E11): **no usarlo aquí** |
| Cuenta | s17 | solo tono de sala |

**Licencia:** las descargas de Epidemic Sound valen para un solo video (E11): esta parte necesita **su propia descarga** de lo que use: `[VERIFICAR]` antes de publicar.

## 5. La costura: lo primero que se oye

Se escribe junto con el `sonido.md` de la primera parte.

| t | Sonido |
|---:|---|
| 0,0 s | **Desde el cuadro 0, sin fundido de entrada**: el viento de altura (`01-viento-puna`) y el **pedal en mi**, al nivel exacto en que la primera parte terminó (música bajo −30 LUFS en vacío; sube a presente en la pregunta). |
| 1,0 s | Entra la voz: «Huancavelica, mil setecientos cincuenta y ocho.» (`[serious] [slowly]`). |
| ~0:08 | «…denunció en secreto a quienes debían corregir el abuso.» **Misma cadencia** que la última línea de la primera parte («el que debía corregirlo»): el oído reconoce la rima (V4: tono a ≤ 2 semitonos de la última frase). |
| ~0:11 | La pregunta. El pedal sube; ningún acorde sobre la voz. |

- **Si el espectador llega sin ver la primera parte**, no pierde nada: el pedal es una nota sola, un viento, una voz. Sin la primera parte, suena a apertura sobria; con ella, suena a continuación (audiovision §3.5: un ambiente continuo une dos lugares). No se dice «episodio anterior» (G15).
- **Recordatorio, una sola vez**: la voz lo hace con «el marino que nueve años antes denunció en secreto…»; en el oído, la cifra «nueve años» hace de puente.
- **El tema del canal NO suena al abrir**: suena una sola vez al final (Mu7, Mu9).

## 6. Marcas de tono para la voz por acto

Etiquetas del motor (`elevenlabs_v4`): `[serious]`, `[calm]`, `[slowly]`, `[pause]`, `[thoughtful]`, `[ironic]`, `[sad]`. **Con mesura**: un tono por escena sin picos, solo bajan las frases de pérdida o muerte (V9); una toma por escena, −16 LUFS, cierre afirmativo que cae (V5). Emoción: **impotencia**, rabia contenida, no gritada.

| Acto | Base | Excepciones |
|---|---|---|
| 1 · La mina sin cuentas (s01–s03) | `[serious] [slowly]` (s01); `[calm]` (s02, s03) | La pregunta: `[thoughtful]`. «Barras de plata el día de su santo»: sin ironía; el dato basta. |
| 2 · Ulloa contra la red (s04–s07) | `[serious]`; `[calm]` en s04 (la producción sube) | **s07, «y perdió»: `[sad]` y `[slowly]`** (pérdida): la última palabra baja y cae. La frase anterior, `[serious]`. |
| 3 · Quince años de Amat (s08–s09) | `[calm]` | **`[ironic]` una vez, opcional:** «sin pena registrada» solo si la toma lo sostiene (si suena a burla, `[calm]`). La Perricholi, sin tono de chisme. |
| 4 · Madrid reforma, el Perú se rebela (s10–s13) | `[serious]` | s12, la plaza del Cuzco: `[serious] [slowly]`, sin `[sad]` ni dramatismo: «termina» como hecho. |
| 5 · Lo que el rey no pudo reformar (s14–s16) | `[serious]` | **s14, «unos doscientos»: `[sad] [slowly]`**; tras la pausa montada, no hay más voz sobre el silencio. |
| Cierre · La cuenta (s17–s18) | `[calm] [slowly]` (s17); `[thoughtful]` en el eco de la pregunta | La respuesta en cifras: la más lenta del episodio. s18: `[calm]`, afirmativa que cae. |

`[pause]` solo para micro-pausas dentro de una frase (≤ 0,5 s); las largas se montan (V10). Mismas etiquetas con **dos usos de `[sad]` en toda la parte** (s07 y s14): son los dos silencios. Salto de tono entre escenas a ≤ 2 semitonos (V4). Voz clonada y micrófono virtual idénticos a los de la primera parte. El agente no oye (V13): decide Gerson de oído.

## 7. Riesgos para la escucha de solo audio

Prueba final de CLAUDE §13 (escuchar sin mirar). Dónde **una pregunta solo la responde la pantalla** y qué hacer:

1. **La causa del derrumbe (s14).** El sonido da la caída; lo que explica **por qué** es la imagen (pilares sacados). Si la voz no lo dice, el oyente se queda con «se cayó» sin «por qué». La voz debe decir, atribuido a Contreras: «sacaron el mineral de los pilares que sostenían la mina». Y recordar que Quiroz solo dice que «todos aseguraban que se iba a caer» (n. 142), sin culpar a nadie más que lo que dicen las fuentes.
2. **Los dos silencios** son huecos de 2 y 2,5 s: a oído y en un parlante de auto se confunden con una falla. Lo que salva es lo que los precede: la frase cae, la música estaba presente, y vuelve algo pequeño (pedal / viento). No cambiar la cadencia del cierre de frase.
3. **La palabra `PERDIÓ` en pantalla** no existe en el audio: el oyente solo tiene «y perdió». La frase es ya la clave; que la voz la diga igual con o sin el cartel.
4. **Tres porcentajes (59 %, 28 %, 41 %) en s17** y «bajó a la mitad y volvió a subir»: el oído no retiene tres cifras con tres décadas (Enseñar: de a una). La voz las traduce: «más de la mitad del gasto», «menos de un tercio» y «dos de cada cinco». El cuadro 1.2 queda solo de apoyo.
5. **Años y nombres**: Amat (1761–1776), Areche, Guirior, Gálvez y Túpac Amaru suceden en cuatro escenas seguidas. El riel de años es visual: la voz dice el año al abrir cada acto, y cada nombre lleva su cargo en la primera mención («el visitador Areche»).
6. **Términos de la primera parte:** «reparto», «mita», «corregidor», «residencia», «piña», «quinto» y «premio» se recuerdan **en una línea la primera vez** que se usan (decisión de Dirección). Si la línea está solo en una tarjeta, el oyente que no vio la primera parte los pierde. Cuidado con «corregidor» y «corregir» (suenan casi igual y los dos se usan; ver el `sonido.md` de la primera parte).
7. **Unidades de la cuenta** («ciento cincuenta trabajadores», «diez mil trabajadores»): la voz dice «por cuenta nuestra», porque en la pantalla es una nota.
8. **La respuesta a la pregunta central (s17)** suena en voz con las cifras; pero la frase de Quiroz («la corrupción profundamente arraigada venció») va como cita: se dice con «según Quiroz».
9. **Costura**: quien escucha sin ver la tarjeta de la primera parte no sabe que existe esta; ver §5 de aquel archivo.
10. **Dato sin verificar:** los doscientos del 1786 y las cifras de producción de Contreras entran a voz **solo** después del cotejo del Escribano (V0 §8, Dirección). Si no se cotejan, el segundo silencio queda sin dato y se reescribe.

## 8. Para decidir (Dirección general)

1. ¿Se firman los **dos silencios** con la tabla de §3.1 (misma retirada, distinta consecuencia)? ¿O baja el primero a 1,2 s?
2. ¿`aprender-a-medir` como **sonido de la cuenta** en las dos partes (§2, s17)?
3. ¿Se acepta que **solo esta parte** use el tema del canal (s18)?
4. ¿Se acepta el pedal en mi como motivo con cuatro apariciones aquí (s01, s07, s11, s18)?
5. Cruces de familia (s02→s03, s09→s10, s13→s14): **escuchar primero**.
6. ¿Se pide, solo después de escuchar, una pista nueva `respiro 2` en sol menor?
