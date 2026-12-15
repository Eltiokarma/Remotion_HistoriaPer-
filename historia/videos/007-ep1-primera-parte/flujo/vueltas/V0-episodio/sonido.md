# Sonido · Ep. 1 primera parte (1560–1749) · V0 en palabras

**Silla:** Sonido (propone). **Decide y firma:** Dirección general. Sin voz, sin música nueva, sin créditos, sin commits. Es el apartado Sonido de la biblia.
**Skills cargados (frase textual y sección):**
- `audiovision`, §3 (Flujo para diseñar), punto 4: «Si todo recibe acento, nada destaca.»
- `audiovision-2`, §3 (Flujo para musicalizar), paso 3: «Decidir que no hay música, o que la entrada espera a una mirada, ya es componer.»

**Lo leído:** `ep1_dos_partes.md`; las dos `direccion.md` de V0; `decision_direccion_general.md`; CLAUDE §6 y §13; `musica/BIBLIOTECA.md`; `docs/REGLAS_SUNO.md`; `musica_v3_2026-12-05.md`; `lecciones.md` (Voz V1–V17, Música Mu1–Mu11, Efectos E1–E12); `recursos_sonido_2026-12-03.md` (qué ambientes y efectos existen).
**Honestidad:** nada de esto se oyó. Tonalidad y tempo de las pistas son los **inferidos** de BIBLIOTECA; los tramos en segundos son **propuestas** hasta correr `scripts/musica_compas.py` (los empalmes caen en pulso o compás). Tiempos de escena: los de la Dirección de parte (150 palabras por minuto, **estimados**). La «Prueba final» de CLAUDE §13 («ver el video completo sin mirar la pantalla, solo escuchando») es la que aplica el §7 de abajo.

---

## 1. Lo que el sonido tiene que hacer en esta parte

La imagen deja abierto **cuánto pesa** cada escalón de la escalera (corregidor, mina, virrey, red). El sonido lo caracteriza, no lo etiqueta (audiovision §3.2): abajo suena **cercano y seco** (mesa, papel, tributo); arriba suena **ancho y frío** (sala, plaza, puerto). La curva de intensidad de Dirección (`4·2·3·4·2·3·3·4·3·4·3·5·3·4·2`) se oye en el **estado** de la música y en la **extensión** del ambiente, no en volumen: el 5 de s11 es un **silencio**, no un golpe.

Tres decisiones de diseño:
1. **El golpe de la parte es la ausencia** (s11). No hay efecto fuerte en toda la parte; así la ausencia pesa (audiovision §3.4, H10: retirar un sonido establecido produce más ausencia que no haberlo puesto).
2. **Un motivo propio: el pedal grave en mi** (stem «Keyboard» de `ep1-tension_v2`, el violone). Es «lo que se escribe y no puede decirse de frente». Suena **cuatro veces** y no más: la pregunta (s00), la carta sin firma de 1660 (s06), el informe secreto (s13) y la costura (s14). Reservarlo le da peso (audiovision-2, §3 paso 6).
3. **La música pasa de una familia a otra solo en tarjetas de acto** (donde ya hay una pausa visual), porque los cruces entre familias (mi menor ↔ sol/do, similitud 0,77–0,83) son los más riesgosos y nadie los escuchó (BIBLIOTECA, «Compatibilidad»).

## 2. Curva de estados de música por escena

Estados: **bajo · presente · protagonista · pico · nota** (CLAUDE §6, Mu1). Música de punta a punta; la única ausencia es el silencio de s11. Pistas **solo de la biblioteca común**; no se pide ninguna nueva (ver §2.2).

Acumulado de tiempo = suma de la tabla de Dirección (estimado; sale ≈ 18:00 de voz).

| Escena | Tiempo | Int. | Pista y tramo (s de la pista) | Estado | Qué hace |
|---|---|---:|---|---|---|
| s00 gancho | 0:00–0:40 | 4 | `ep1-tension_v2` 6–46, sin pedal al abrir | bajo → presente | Música desde el primer cuadro (madera y arpa). **El pedal en mi entra con «¿Hasta qué nivel…?» (≈ 9–13 s)** y se sostiene bajo la voz; ningún acorde cae sobre la pregunta (Mu4). En el negro con letra grande de la pregunta: solo el pedal. |
| s01 corregidor | 0:40–1:50 | 2 | `ep1-recorrido_v1` 0–24 | bajo | La chacona (el bajo que se repite) entra tras «Empezamos abajo». Es «el cobro que se repite cada año». Misma familia que el gancho: sin cruce. |
| s02 mina del rey | 1:50–3:20 | 3 | `ep1-recorrido_v1` 24–100 (el pico de 24–38 s en la cifra del 70–75 % de la plata, si la voz lo deja libre) | presente; pico corto | Mecanismo: mercurio, mita, piña. Sin percusión (stems) en la explicación; vuelve en la cifra. |
| s03 Guamán Poma, 1622 | 3:20–4:00 | 4 | `ep1-tension_v2` 60–100 **sin** stem Keyboard | presente → pico moderado | Los derrumbes dibujados. Cuerdas y madera; el pedal queda **fuera** (se reserva). Termina en nota larga de cuerdas para la tarjeta de acto. |
| **Tarjeta acto 2** | ≈ 4:00 | | **Cruce de familia** (mi menor → sol menor): fundido de potencia constante de 5–6 s sobre la tarjeta, empalmado a pulso | | Primer cruce arriesgado: **escuchar primero**. |
| s04 Madrid, el virrey | 4:00–5:20 | 2 | `ep1-respiro_v1` 0–70 (arpa barroca) | bajo | Hilo bajo explicaciones de mesa. La excomunión del conde del Villar: sin acento musical (lo dice la voz). |
| s05 cargos en venta | 5:20–6:45 | 3 | `ep1-respiro_v1` (bucle de compases enteros desde 0–70; vuelve **otro** stem) + una **nota grave** | bajo; nota en «premio» | La pausa de 2,5 s tras «el que compraba un cargo también vendía»: **la música sostiene** (nota larga, no silencio). La nota se toma de la cola de `ep1-golpe_v1` (do–sol, 138–145 s) o del bordón de `ep1-cierre_v1`; a elegir de oído. |
| **Tarjeta acto 3** | ≈ 6:45 | | **Cruce** sol menor → mi menor (respiro → tensión) | | Segundo cruce arriesgado. Plan B: puente por el pedal en mi (nota común) solo si el oído lo pide. |
| s06 la carta de 1660 | 6:45–8:25 | 3 | `ep1-tension_v2` 46–100 (stems sin pedal) → **pedal en mi con «una carta sin firma»** | bajo → presente | Camaleones, visita de Cornejo, Laicacota. El pedal reaparece **solo** en la carta (rima con s13). |
| s07 Cañete | 8:25–9:05 | 4 | `ep1-tension_v2` 46–100, bucle a otro compás; stems recortados | presente | Tras «murió antes de llegar» (pausa 2,5 s) **quedan solo las cuerdas largas**: suspensión, no corte. Paga el gancho: el oído reconoce el estado de s00. |
| **Tarjeta acto 4** | ≈ 9:05 | | Sin cruce: tensión → recorrido (los dos, mi menor, 0,99) | | |
| s08 la guerra | 9:05–10:45 | 3 | `ep1-recorrido_v1` 140–192 | presente | La chacona es «el sistema que pasa de un gobierno a otro»: justo lo que cuenta s08 (Borbón por Austria, el comercio que cambia de manos). Sin tema nuevo: la guerra es contexto. |
| s09 Castelldosrius | 10:45–12:35 | 4 | `ep1-golpe_v1` 0–100; el **pico de 78–90 s anclado a «una cuarta parte»** | presente → pico | Cruce de familia **dentro** del acto (recorrido → golpe, mi → do menor): fundido de 5 s empezado en una pausa de voz, 6 s antes de la cifra. Es el único pico de la parte; tras el «burdel» baja un escalón. |
| s10 la red sigue, 1717 | 12:35–13:40 | 3 | `ep1-cierre_v1` 0–45 (chacona cansada, do mayor) | presente → bajo | «Cambian los virreyes, la red sigue.» Do menor → do mayor, misma familia. |
| **Tarjeta acto 5** | ≈ 13:40 | | Cruce suave a `aprender-a-medir` (fa mayor; croma con cierre 0,97) | | |
| **s11 la cuenta** | 13:40–14:55 | **5** | `V01 · aprender-a-medir` 0–55 (Prólogo, Suno Pro) | presente, calma medida | La cifra la dice la voz; la música no comenta. **Silencio de 2 s tras «casi nueve de cada diez pesos»** (§3). |
| s12 Castelfuerte | 14:55–15:35 | 3 | `ep1-cierre_v1` 45–85 | bajo | La música **sigue como si nada** tras el silencio (ver §3). Palabra «corruptela» sin subrayado musical. |
| s13 el informe | 15:35–17:30 | 4 | `ep1-tension_v2` stems sin pedal + **pedal en mi con «según el informe de 1749»**; sube a presente en la cita en negro | presente → protagonista bajo | La cita («Empieza el abuso del Perú…») va sobre el pedal solo, sin cama. Rima con la carta de s06. |
| s14 cierre y tarjeta | 17:30–18:00 | 2 | solo el pedal en mi; bordón de `ep1-cierre_v1` que decae | nota | **La costura** (§5). |

### 2.1 Reparto con la segunda parte (para que las dos no suenen igual)

Misma biblioteca, **tramos distintos** (la segunda parte lo repite en su propio `sonido.md`):

| Pista | Primera parte | Segunda parte |
|---|---|---|
| `ep1-tension_v2` | 0–100 (stems) | 100–145 + pedal |
| `ep1-respiro_v1` | 0–70 | 70–140 |
| `ep1-recorrido_v1` | 0–100 y 140–192 | 100–140 |
| `ep1-golpe_v1` | 0–100 (pico 78–90) | 100–146 (pico 108–118, cola 138–145) |
| `ep1-cierre_v1` | 0–85 | 100–150 (bordón 138–148) |
| `ep1-rebelion_v1` | no se usa | 0–144 |
| `aprender-a-medir` (Prólogo) | 0–55 | 55–91 |
| `serie-mascotas_v1` | no | solo el gato de s08 |
| tema del canal (provisional) | **no** (Mu7, Mu9: suena una vez, al final de la segunda) | tarjeta final |

### 2.2 Aviso que Dirección general debe pesar

La parte necesita ≈ 18 min de música; la biblioteca tiene ≈ 19 min **audibles** para **las dos partes juntas** (más 4 min de la familia del Prólogo). Cada parte reparte por bucles de compases enteros y por stems (cada pista de la familia A trae 6–7), y así sale, pero el oído va a reconocer los lazos. **No pido pista nueva ahora** (regla 16 de REGLAS_SUNO y Mu10: primero se mide). Pero si tras la primera escucha los bucles de s06–s07 y s04–s05 cansan, la petición razonable a Gerson es **una pista nueva en cada familia** (mi menor «tensión 2» y sol menor «respiro 2», con los prompts de `docs/REGLAS_SUNO.md`), no una por episodio.

## 3. Dónde calla la voz

Respiros que la imagen llena (CLAUDE §8: 1,5–3 s con la imagen terminada a la vista; **se montan, no se regraban**, V10). Los que ya están en la dirección:

| Dónde | Duración | Música | Por qué |
|---|---|---:|---|
| s00, tras «Murió antes de llegar a Lima» | 0,5 s | bajo | avance de un hecho; se paga en s07 |
| s00, tras la pregunta | 1,5 s | pedal solo | el negro con letra grande |
| s05, tras «también vendía» | 2,5 s | **nota sostenida** | una frase para pensar; no es el silencio |
| s07, tras «murió antes de llegar» | 2,5 s | solo las cuerdas | paga el gancho; **no es silencio** |
| **s11, tras «casi nueve de cada diez pesos»** | **2 s** | **silencio deliberado** | el dato más fuerte de la parte |
| s13, antes y después de la cita del informe | 1 s + 1,5 s | pedal | cita en negro |
| s14, antes de la última línea | 1 s, y 1,5 s antes de la tarjeta | pedal | cierre |

**El silencio de s11, cómo se prepara y cómo se sale** (Mu5; audiovision §3.8: se construye retirando un sonido ya establecido, no con el audio a cero de golpe):
- **Antes:** `aprender-a-medir` suena en estado **presente** ≥ 8 s antes de la cifra, para que haya algo que retirar. Ningún efecto de mesa en los 3 s previos.
- **Entrada:** la música se **retira** (6 cuadros, que es el mínimo de CLAUDE §6 y se oye como corte seco) en la última sílaba de «gasto», en el compás, sobre un intervalo abierto, no a medio gesto; así no suena a cinta cortada. Nada de mesa, mundo ni efecto entra durante el silencio.
- **Salida:** `aprender-a-medir` **vuelve en el siguiente compás, al mismo nivel, sin comentario**. Es música anempática a propósito: el mundo sigue igual después de la cifra, y eso es más cruel que un acorde. Es distinto de las dos salidas de la segunda parte (pedal que queda; mundo que vuelve): así los tres silencios del Ep. 1 no se repiten.
- **Riesgo:** la pista tiene dos huecos propios de 0,7 s (v3, 1083 s y 1133 s). Hay que elegir el tramo 0–55 y comprobar que ninguno cae cerca del silencio, o se confundiría con él.

## 4. Presupuesto de golpes y efectos

Regla de base: **«Si todo recibe acento, nada destaca»** (audiovision §3.4). Ningún efecto tapa una cifra ni un nombre (E7); cada efecto se ancla a una palabra o a un cuadro, no a un segundo escrito a mano (E3); cada sonido que se ve se oye (E6); variantes con semilla, nunca el mismo archivo dos veces seguidas.

| Clase | Presupuesto de la parte | Dónde |
|---|---:|---|
| **A · golpe mayor** (pico alto) | **0** | El golpe de s11 es el silencio. |
| **B · acento medio** (≈ −12 dBFS, anclado a imagen) | **4** | s00 una bolsa de monedas en «doscientos cincuenta mil»; s05 el sello seco (`37-sello-d-seco`) en la venta del cargo; s09 barras o monedas en «una cuarta parte» (con el pico de la música); s13 el lacre o sello del informe |
| **C · foley de mesa** (papel, chinche, pluma, clic) | ≤ 6 por minuto | `33-hoja`, `34-chinche`, `35-clic-madera`, `36-pluma`; en s06 y s13 la **pluma** es el mismo gesto (rima) |
| **D · mundo** (ambiente, ver §4.1) | continuo | entra 12 cuadros antes de que la cámara entre en su ventana y sale 15 después (E2) |

Nada se dobla sobre el silencio. La mula de s01 (`47-mula-rebuzno`) es el único efecto «con gracia», **una vez**, anclada al cuadro, y sin música debajo que la acompañe.

### 4.1 Ambiente (viento de altura, puerto, mina)

Existen en `public/compartido/audio/ambiente/higgsfield/` (a −30 LUFS y bajan 8 dB bajo voz). Los ambientes sintetizados no entran (E1).

| Lugar | Escenas | Archivo |
|---|---|---|
| **Viento de altura** | s00 (muy bajo), s01, s03 | `01-viento-puna`, con `02-cielo-altura-aves` en s03 |
| **Mina** | s02 | `06-interior-mina` + `07-horno-desazogar` y `09-ingenio-amalgamacion` cuando la voz explica el mercurio |
| Sala de poder | s04, s05 | `10-sala-consejo-indias` en Madrid; `13-tono-sala-mesa` en la mesa |
| Audiencia / visita | s06 | `14-murmullo-juicio` bajo |
| Lima | s07, s09 | `03-plaza-lima-1707` (el año es del archivo; el oído no distingue año) |
| **Puerto** | s08, s09, s10 | `04-costa-pisco`, `05-playa-noche` (el contrabando), `15-remos`, `14-crujido-casco` |
| Cuenta | s11 | solo el tono de sala de la mesa |
| Informe | s13 | `13-tono-sala-mesa`; ambiente que sale en la cita |

Los ambientes de s09 (puerto) y s02 (mina) dan **lugar**, no geometría (audiovision §3.5). **Licencia:** estos efectos y ambientes salen de descargas de Epidemic Sound hechas para el Ep. 1 antiguo; E11 dice que la descarga vale para un solo video. Cada parte necesita **su propia descarga** de lo que use: `[VERIFICAR]` antes de publicar.

## 5. La costura: lo último que se oye

Se escribe junto con el `sonido.md` de la segunda parte (misma tabla de tiempos) y la firma Dirección general.

**Última línea** (voz baja, afirmativa, que cae; V5): «Y ahora el que debía corregirlo era él.» Etiquetas `[serious] [slowly]`. El tono de cierre y el del arranque de la segunda deben quedar a ≤ 2 semitonos (V4); se mide con `medir_tono.py` entre ambas tomas.

| t tras la última palabra | Sonido |
|---:|---|
| 0–1,0 s | Respiro. Pedal en mi (ya presente) y bordón de do que decae; viento de altura a −36 LUFS. |
| 1,0–7,0 s | **Tarjeta «Próximo»** («EPISODIO 1 · SEGUNDA PARTE — HUANCAVELICA, 1758 · LA MINA DEL REY»). Queda **solo el pedal en mi**, suspendido (do mayor → mi: una tercera abierta, sin resolver). |
| últimos 3 s | Fundido a −40 dBFS. **No termina en seco ni en silencio** (Mu7): una tarjeta muda se siente como corte técnico. |

- **No suena el tema del canal en esta parte.** Es provisional (re menor) y su sitio es el final de la serie (Mu7, Mu9); aquí chocaría con el pedal y gastaría el cierre. **Decisión que pido a Dirección general.**
- **Lo que enlaza:** el pedal en mi y el viento de altura son **lo primero que oye la segunda parte** (desde su cuadro 0, mismo nivel). El oído reconoce que es la misma pregunta abierta aunque no vea la tarjeta.
- **Solo-audio:** la tarjeta es solo texto. Un oyente que no mira no sabe que hay segunda parte. Propongo que Texto agregue una línea hablada de 3 s después de la última («Segunda parte: Huancavelica, mil setecientos cincuenta y ocho.»), siempre que el Escribano la dé por correcta; si no entra, el pedal solo no basta para enterarse.

## 6. Marcas de tono para la voz por acto

Etiquetas del motor (`elevenlabs_v4`): `[serious]`, `[calm]`, `[slowly]`, `[pause]`, `[thoughtful]`, `[ironic]`, `[sad]`. **Con mesura:** se interpretan, no se leen (V9). Un tono por escena, sin picos; solo bajan las frases de pérdida o de muerte. Una toma por escena (V1), nivel −16 LUFS, cierre afirmativo que cae (V5, V16: tantas etiquetas como frases). Emoción de la parte: **indignación contenida**.

| Acto | Base | Excepciones (máx. por parte) |
|---|---|---|
| Gancho (s00) | `[serious] [calm]` | La pregunta: `[thoughtful]`. «Empezamos abajo»: `[slowly]` (cierra afirmativo). |
| 1 · Abajo (s01–s03) | `[calm]` (explica) | s03 los derrumbes de 1622: `[sad]` **solo** en esa frase (muerte). Sin ironía en la mula: el dato ya es duro. |
| 2 · El virrey y su red (s04–s05) | `[calm] [slowly]` | Villar excomulgado: `[serious]`. |
| 3 · Los que vigilaban (s06–s07) | `[serious]` | **`[ironic]` una vez, opcional**: los camaleones de la carta (si la toma suena a burla, se quita). Cañete: **calma, sin chiste** (Dirección). |
| 4 · La guerra (s08–s10) | `[calm]`, ritmo más vivo en quién pelea contra quién | Castelldosrius: `[serious]`; «burdel» es cita, sin ironía. |
| 5 · La cuenta y los testigos (s11–s14) | `[serious] [slowly]` | s11 la cifra: sin etiqueta nueva, más lenta. s13 la cita del informe: `[serious] [slowly]`. s14 última línea: `[serious] [slowly]`, sin `[sad]`: la inquietud no se actúa. |

`[pause]` solo para micro-pausas dentro de una frase (≤ 0,5 s); las pausas largas del §3 se montan (V10). Los saltos de tono entre escenas se miden (V4); el agente no oye, declara «no se escuchó» y decide Gerson de oído (V13). La voz de las dos partes debe ser **la misma toma de clon** y el mismo micrófono virtual: la costura se arruina si cambia.

## 7. Riesgos para la escucha de solo audio

Prueba final de CLAUDE §13: *¿se entiende con los ojos cerrados?* Dónde **una pregunta solo la responde la pantalla** y qué hacer:

1. **«Corregidor» y «corregir».** El eco central de la parte (el informe: «quienes debían corregirlo») suena casi igual que «corregidor», que es la palabra de s01. Por el oído se mezclan. **Hay que decir «corregidor» siempre como cargo («el corregidor de la provincia») y «corregir» solo en el informe y el cierre**; el Escribano lo revisa.
2. **Homófonos con la vida diaria:** «premio» (¿un premio?), «quinto» (¿el quinto?), «piña» (¿la fruta?). La voz define cada uno al presentarlo («el quinto: la parte del rey»; «la piña: plata esponjosa, sin quintar»). Si la definición solo está en la tarjeta, falla.
3. **La guerra (s08):** cinco nombres de bandos en una frase («Borbón contra Austria; Francia y España contra Inglaterra, Holanda y Austria») es inventario y no se retiene a oído. **Partir en dos frases y repetir «Francia» como ancla.** El mapa no ayuda a quien no mira.
4. **La cifra del 88 % (s11):** «casi nueve de cada diez pesos» está en voz. Pero «del gasto», «estimado» y «por lo bajo» están solo en la leyenda del cuadro. Que la voz diga **una vez** «según Quiroz, y calculando por lo bajo».
5. **El silencio de s11, para quien no mira,** puede sonar a falla de reproducción. Para que se entienda como silencio: la frase termina cayendo, la música estaba presente y vuelve igual de limpia. Por eso la salida es anempática y no un acorde.
6. **Fechas:** el riel de años (1560, 1584, 1660, 1707…) es visual. La voz dice el año al abrir cada acto; la tarjeta de acto no basta.
7. **Ulloa y Juan** se siembran en el gancho como «dos marinos del rey» y solo en s13 llevan nombre. Si el oído no los reconoce en s13, la cita pierde dueño. En s13 la voz dice «los dos marinos de los que hablamos al empezar».
8. **La cita del informe** en pantalla negra: la voz la lee **entera**, no «como dice la pantalla».
9. **La cuenta de s11 sin el gráfico:** una sola base (el gasto, G5); no se mezclan porcentajes de bases distintas a oído.
10. **Costura:** la tarjeta «Próximo» (ver §5).

## 8. Para decidir (Dirección general)

1. ¿Se acepta el pedal en mi como motivo con cuatro apariciones (§1)?
2. ¿No suena el tema del canal en esta parte (§5)?
3. ¿Se acepta que Texto agregue la línea hablada de 3 s sobre la segunda parte (§5)?
4. Los tres cruces de familia (acto 2, acto 3 y s09) son una apuesta de oído: **hay que escucharlos antes** (§2). ¿Se firma el plan B (puente por el pedal)?
5. ¿Se pide, **solo después de escuchar**, una pista nueva en mi menor y otra en sol menor (§2.2)?
