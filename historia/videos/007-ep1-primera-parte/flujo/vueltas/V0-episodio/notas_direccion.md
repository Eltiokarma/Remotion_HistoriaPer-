# Notas de Dirección de parte (con la mirada de Texto) · V0-episodio (Ep. 1 · primera parte, 1560–1749)

**Fecha:** 15-XII-2026. **Revisa:** `guion-v1.md` (sin voz, sin commit). **No edita el guion.** Las propuestas son texto para v2; las decide Dirección general.

- **Skills cargados:** `direccion-historia`, `taller-de-mairena`, `audiovision` (herramienta Skill, al empezar).
- **Frases textuales:**
  - `direccion-historia` §7: «Si fallan tres o más, se reescribe, no se maquilla.»
  - `direccion-historia` §2.2: «Si un conector solo puede ser "y además", esa escena se fusiona con otra o se va.»
  - `taller-de-mairena` §4: «Si en su lugar cabe cualquier otra frase solemne, el cierre no está ganado.»
  - `audiovision` §1: «No conviertas nada de esto en receta.» (la uso para no dictar música: eso es de Sonido).
- **Pieza revisada:** `guion-v1.md` del Ep. 1 primera parte (sin commit; la V0 es en palabras). Leído también: `direccion.md`, `texto_tarjetas.md`, `sonido.md`, `estructura.md` (V0), `decision_direccion_general.md` (005), `FLUJO_LARGOS.md` §5–§6.
- **Qué NO hice:** no abrí Quiroz ni `fuentes.md`; no oí ni vi nada (no hay voz ni render). Todo lo que toca verdad queda como pregunta al Escribano, no como veredicto. Tiempos = 150 palabras por minuto, **estimados**.

---

## 1. Veredicto corto

El guion v1 tiene buena columna (el comerciante que no llegó, la cuenta de 88 %, la cita final y la costura «corregir» son nuestros y no servirían para otro país). Tiene **tres problemas que bloquean** y un patrón que hay que romper:

1. **La cronología retrocede dos veces** (s03 → s04 y s08 → s09). Gerson la pidió estricta «porque si no las personas se van a perder». Bloquea.
2. **Falta el «por qué» de la guerra** y s08 queda por debajo de la ≈ 2:30 que decidió Dirección general (ver D3).
3. **El hilo se vuelve historia económica** en s02 (cero actos de corrupción) y en el primer tercio de s08.
4. **Patrón de IA:** 12 de 15 escenas cierran con «Entonces, …» que repite lo que la escena ya dijo.

Pase final §7: fallan o quedan a medias 5 casillas (conectores, una sola reflexión, curva inconsistente, guerra sin «por qué», cronología). Son más de tres, pero son **reescrituras dirigidas** (s02, orden s03/s04, s08–s10, cierres), no del guion entero.

---

## 2. Pase final de `direccion-historia` §7 (casilla por casilla)

Leyenda: [x] cumple · [~] cumple a medias (nota) · [ ] falla · [?] sin ver / no medible en palabras.

**Guion**
- [x] El gancho es el de la guía (§2.3): hecho duro en 19 palabras («pagó doscientos cincuenta mil pesos por ser virrey… murió antes de llegar a Lima»), la pregunta cae a ~9 s (19 palabras + 1 s de pausa), 112 palabras ≈ 45–50 s (dentro de 20–60 s). *Reparo:* «vamos a subir paso a paso… siguiendo al historiador» roza el «En este video vamos a ver» prohibido (nota D12).
- [~] Cada escena tiene `cambio` «de X a Y» con cargas distintas: están las 15. Pero s03 («de quejas sueltas a denuncias escritas y archivadas») y s12 («de práctica sin nombre a abuso con nombre») casi no cambian de carga: enterarse de una palabra no mejora ni empeora nada (D13, D18).
- [ ] Entre cada par cabe «pero» o «por eso»: **7 de 14 pares solo admiten «y entonces»** (ver §4).
- [~] Cada frase tiene nombre, número, objeto, lugar o fecha: sí en el cuerpo; **no** en los cierres «Entonces, …», que son recapitulación pura (D8).
- [x] Lista negra (2.7): el `grep` del skill sobre la voz no encuentra ninguna frase (solo «clave» en la cabecera, que no se dice). Sí aparece el patrón de estructura «cierre-moraleja» (D8) y un «No es X: es Y» en s11 (el único; permitido una vez, D17).
- [~] Ningún adjetivo le dice al espectador qué sentir: casi limpio. Candidatos: «precios exorbitantes» (s01), «testigos confiables» (s05), «fuertemente endeudado» (s09), «militar estricto» (s12). Ver §5.
- [ ] Una sola reflexión grande, preparada con silencio: hay una reflexión al final de **cada** escena. La grande de verdad (s11 + s13) se diluye (D8).
- [?] Leído en voz alta sin trabarse: lo cubre Sonido (estimación de agente). Desde Dirección: s01 p2–p3, s09 y s11 p1 son los candidatos a trabarse.

**Verdad**
- [?] Cero `[VERIFICAR]`: `fuentes.md` no está en esta vuelta. En el guion quedan 1 `[VERIFICAR]` (Felipe Cuarto), 6 `[cotejo]`, 1 `[cotejo; no es de Quiroz]` y 4 `[Escribano…]`. La parte sigue siendo prototipo hasta que el Escribano las cierre.
- [?] Toda cita entre comillas es textual y con página: sin ver el libro. Ver D21 (dos preguntas).
- [~] Las estimaciones suenan a estimación: s11 lo hace bien («provisional», «cautela») y a la vez lo desmiente con «**lo desviado** equivalía a…» (D14).

**Imagen y sonido**
- [?] Cada escena tiene `intencion`: no hay `escenas.json` todavía; el guion trae «Pantalla:» por escena. Se juzga en V1.
- [?] Rótulos ≤ 17 caracteres por segundo: sin ver (no hay tiempos de voz).
- [~] El rojo solo en culpa o corrector: el guion lo declara en s04 (tinta neutra, «acusado»). Falta decir qué lleva rojo en s09 (el 25 %) y s11 (la barra): sin ver.
- [~] Momento quieto antes de cada revelación: sí en s00, s07, s11, s12, s13, s14 (marcas de pausa); **no** antes del «burdel» (s09), de la carta sin firma (s06) ni de «Cañete» cuando llega a s07 desde s06.
- [~] Curva: la lista de la nota final del guion (`4 · 2 · 3 · 4 · 2 · 3 · 3 · 4 · 3 · 4 · 3 · 5 · 3 · 4 · 2`) **no coincide** con las intensidades de los encabezados (`4·2·3·3·4·3·3·3·4·3·3·5·3·4·2`). Difieren s03, s04, s07, s08, s09 (D19). El pico en s11 y el cierre bajo sí se cumplen en las dos.
- [x] Silencio deliberado: `[SILENCIO 2s]` en s11, pegado al dato más fuerte.
- [?] Voz de Gerson con respiraciones: sin voz todavía.

**La prueba de fuego** (cambiar «Perú» por otro país y «Quiroz» por otro nombre): **pasa** en s00, s01, s05, s06, s07, s09, s11, s13, s14 (Cañete, doble cuenta, Laicacota, 250 000, 88 %, Ulloa y Juan, «corregir» solo existen aquí). **Falla** en: s04 p1 («Arriba de todos estaba el virrey… oidores… una red de familiares y protegidos» sirve para cualquier virreinato), s02 p3–p4 (el proceso de amalgama es de manual), s08 p1–p2 (la Guerra de Sucesión de enciclopedia). Esas tres piezas son las candidatas a recorte.

---

## 3. Las dos decisiones de Dirección general: ¿se cumplen?

- **Gancho C1 (avance de un solo hecho):** sí. s00 anuncia el salto («lo reencontraremos en su lugar, la década de mil seiscientos noventa. Antes empezamos por abajo») y se paga en s07. Falta una cosa: el avance no dice año, y s07 llega treinta años después de s06 (1665) sin marcar el salto (D11).
- **Guerra ≈ 2:30 con bandos, impacto en comercio y virreinato; Utrecht en 2–3 frases:** **parcial.**
  - Bandos: sí (Felipe V y Francia / Habsburgo con Inglaterra y Holanda).
  - **Por qué peleaban: no.** s08 dice «empezó la Guerra de Sucesión Española» y nunca dice sucesión de quién ni por qué. Quien no sabe quién era Carlos II no entiende «Borbón contra Austria». Es el «por qué» que pidió Gerson (D3).
  - Impacto en el comercio: sí (feria 1707–1720, franceses, contrabando, ganan/pierden).
  - Impacto en el virreinato: solo en s09 (Castelldosrius). s08 no baja a Lima salvo «comerciantes de Lima prosperaron».
  - Tiempo: s08 = 272 palabras ≈ 1:49 + 5 pausas ≈ 2:05. Queda ~25 s por debajo de lo decidido, justo donde falta el «por qué».
  - Utrecht: sí, 3 frases en s10 (D5 cuida que no contradiga la fecha de s08).

**¿La corrupción es el hilo?** Casi. La tesis (la escalera de cobros) se oye en s01, s04, s05, s06, s07, s09, s10, s11, s13. Se pierde en **s02** (4 de 5 párrafos son proceso de la plata; no hay ni un acto de corrupción) y en el primer tercio de **s08** (dinastías, flota y feria: historia económica) hasta que llega «su principal comprador fue el corregidor del puerto». Ver D2 y D4.

**¿Cronológico sin saltos (salvo el avance)?** No: ver D1.

---

## 4. Conector «pero / por eso» entre cada par

| Par | Conector que cabe | ¿Pasa? |
|---|---|---|
| s00 → s01 | POR ESO empezamos abajo (lo dice la voz) | sí |
| s01 → s02 | «Al lado de ese cobrador había una mina…» = **y además** | **no** |
| s02 → s03 | «Abajo ya había quien **lo** escribía»: «lo» no tiene referente (s02 no contó ningún abuso) = y entonces | **no** |
| s03 → s04 | «Arriba de todos estaba el virrey» = y entonces, y además retrocede de 1622 a 1584 | **no** |
| s04 → s05 | «**Mientras tanto**, el rey vendía cargos» = y entonces, y «mientras tanto» es falso: pasan 50 años | **no** |
| s05 → s06 | «¿Quién vigilaba a todos ellos?» = PERO el rey tenía controles | sí |
| s06 → s07 | POR ESO la venta no tuvo techo | sí (falta marcar el salto de 30 años) |
| s07 → s08 | «En mil setecientos uno empezó la Guerra…» = **y entonces** | **no** |
| s08 → s09 | «Y el virrey que debía perseguir ese contrabando formaba parte de él» = PERO | sí |
| s09 → s10 | «Cambió el virrey, pero la red…» | sí |
| s10 → s11 | «Quiroz hizo una cuenta» = y entonces | **no** |
| s11 → s12 | PERO un virrey apretó | sí |
| s12 → s13 | «En mil setecientos treinta y cinco, el rey… envió a dos tenientes…» = y entonces | **no** |
| s13 → s14 | POR ESO le toca a él | sí |

Siete pares fallan. Propuestas en las notas D6, D7, D9, D10 y D15.

---

## 5. Adjetivos que dicen qué sentir (y los que no)

| Dónde | Palabra | Veredicto | Propuesta |
|---|---|---|---|
| s01 p3 | «precios **exorbitantes**» | dice qué sentir | «a los precios que fijaba él» si Quiroz p. 67–68 lo permite; si no, solo «a la fuerza». Cifra concreta solo si está en el libro (no inventar «triple»). |
| s05 p3 | «testigos **confiables**» | es una garantía de la fuente, no un sentimiento; aceptable si es de Quiroz | dejar, con «según Quiroz» delante. |
| s09 p2 | «**fuertemente** endeudado» | intensificador | «endeudado» (o la cifra si existe). |
| s10 p4 | «a la **desesperada**» | juicio; hoy atribuido a Quiroz | dejar solo si es su palabra («desesperado intento», p. 96). |
| s12 p1 | «militar **estricto**» | rasgo no sustentado en la ficha | decir lo que hizo (ya lo dice después: vigiló, confiscó, repartió un tercio) y cortar «Era un militar estricto». |
| s13 p1 | «**secreto**» | descriptivo, vale | — |

Hallazgo bueno: no hay un solo «incómodo / escalofriante / increíble». El video enseña lo que siente con hechos.

---

## 6. Las cuatro pruebas del taller de Mairena por acto

| Acto | Folleto | Imagen | Cierre tapado | Corte |
|---|---|---|---|---|
| **1 · Abajo** (s01–s03) | s01 pasa (doble cuenta, reparto). **s02 falla** (proceso de amalgama: más de la mitad de las oraciones servirían para cualquier colonia con minas). s03 pasa | s01: libro de cuentas con dos columnas; s02: la piña y el sello; s03: el dibujo de Guamán Poma | **No ganado:** «Entonces, la denuncia salía del Perú, llegaba a Madrid y nadie respondía» repite «lo ignoraron… sin que nadie lo respondiera», dicho 30 palabras antes (D13) | s01 p3 («en la que entraban los caciques… y los curas») no deja nada pendiente ni entrega nada: relleno |
| **2 · Virrey y red** (s04–s05) | **s04 p1 falla** (inventario: virrey, oidores, Audiencia, red). s05 pasa | s04: la excomunión; s05: el sello y el cacique Julca Guamán | **Ganado:** «venía a sacar de abajo lo que había pagado». Verbo del cuerpo y retorno con cambio de «abajo» (gancho). Es la mejor línea del acto | s04 p2 («autoridad para dar a otros el acceso al poder») es abstracta y no se ve: relleno |
| **3 · Controles** (s06–s07) | pasa (camaleones, Laicacota, Cañete) | la carta sin firma; el sillón vacío | **Ganado** en s07 («hasta el cargo más alto se compraba»); s06 cierra con el moralejón «y por eso el virreinato duró unos dos siglos y medio» (D16) | s06 p4 (Laicacota) entrega un hecho sin decir qué fue ni por qué importa: ver D9 |
| **4 · Guerra** (s08–s10) | **s08 p1–p2 falla** (enciclopedia). s09 pasa; s10 pasa | L'Eclair en Arica; Pisco; el «burdel» | **Ganado a medias:** «y la red seguía» lo pide, pero s10 termina con la cola de Santo Buono (Huancavelica) y el recap de tres cláusulas; el golpe queda tapado (D10) | s08 p3 (flota y feria) pierde el corte: 53 palabras con un solo punto de apoyo |
| **5 · Cuenta y testigos** (s11–s14) | pasa | la barra en silencio; los dos marinos; la cita en negro | **Ganado** en s14. s11 cierra con «Entonces, el abuso pesó casi tanto como todo lo que el gobierno gastaba», que repite la cifra ya dicha (D14) | s12 p4 («La palabra era corruptela.») es un buen corte: entrega la palabra |

---

## 7. Tabla de notas

Prioridad según `direccion-historia` §0 (verdad > emoción > historia > ritmo > imagen > adorno). «Observado» = sobre el texto; «sin ver» = depende de algo que no existe todavía.

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? Regla | Medido / observado / sin ver |
|---|---|---|---|---|---|---|
| D1 | s03 → s04; s08 → s09; s05 p1 | **Cronología.** s03 está en 1615–1622 y s04 retrocede a 1584–1589; s05 («Mientras tanto») salta a 1633 y adelanta 1678 y 1687; s08 llega hasta 1714 (con Arica 1712–13) y s09 vuelve a 1706–1710. **Propuesta:** (a) orden s01, s02, **s04**, **s03**, s05: Villar (1584–89) antes de Guamán Poma y Aponte (1615–22); s03 abre «Y desde abajo, alguien lo escribía.» y s05 abre «Treinta años después del Villar…» (b) mover el episodio de *L'Eclair* en Arica (1712–13) de s08 a s10, antes de Utrecht, y que s08 termine en 1707 («sin feria»); (c) en s05 quitar de la voz los años 1678 y 1687: «Más tarde se venderían también el de corregidor y el de oidor» (los años van a pantalla). Así la guerra se cuenta una vez y los años solo suben | Texto, Escribano, Estructura, Pantalla | historia (decisión de Gerson) | **Sí.** Dirección §6: «Algo contradice una decisión escrita de Gerson» (cronología, 15-XII) | observado |
| D2 | s02 completo | **El hilo se pierde.** 4 de 5 párrafos explican cómo se refina la plata; ninguno cuenta un abuso. Y s03 abre «Abajo ya había quien **lo** escribía», con «lo» sin referente. **Propuesta:** dejar solo lo que se necesita después: (1) el rey vende el mercurio, es monopolio; (2) la mita; (3) el quinto. Cortar «Molían el mineral… exprimían… piña» (p4), porque «piña» no vuelve a usarse en todo el guion. Y pedir al Escribano si Quiroz p. 85 u 80 tiene el acto de corrupción de la mina (un reparto, un precio) para ponerlo en su lugar. Texto de cierre: «Entonces, quien trabajaba la mina trabajaba por turnos y a la fuerza, y la plata que salía pagaba su quinto al rey.» (verificar). Gana ≈ 25 s | Texto, Escribano, Enseñar, Imagen | historia + verdad | **Sí** para V1: Dirección §6 «El planteo… no se entiende» no aplica, pero Texto §6 «giro sin página» sí: s02 no tiene giro | observado |
| D3 | s08 p1 | **Falta el «por qué» de la guerra** (Gerson: «entender a fondo la guerra, los bandos y el impacto»). Hoy: «empezó la Guerra de Sucesión Española». **Propuesta** (con página por confirmar, Q p. 94 o fuente de la guerra): «En mil setecientos murió Carlos Segundo, el último rey Habsburgo de España, sin hijos. Dos familias reclamaron el trono: los Borbones de Francia y los Habsburgo de Austria. En mil setecientos uno empezó la Guerra de Sucesión Española.» (+22 palabras ≈ 9 s). Con esto s08 llega a ≈ 2:15; los 15 s restantes los pone el impacto en Lima (D4) | Texto, Escribano, Enseñar | verdad + historia | **Sí si Gerson no acepta una guerra «sin por qué»**: Dirección §6 (decisión de Gerson) | observado; dato histórico general, **sin página** |
| D4 | s08 p3–p5 | **Historia económica antes que corrupción.** La flota, Portobelo y la feria ocupan 50 palabras antes de que aparezca el funcionario. **Propuesta:** conservar la mecánica en 2 oraciones («Los comerciantes de Lima compraban las mercancías de España en la feria de Portobelo, en Panamá, y las pagaban con plata. Esa feria no se hizo entre mil setecientos siete y mil setecientos veinte») y poner **antes** de «Eso es contrabando» el vínculo con el cargo: «El contrabando era un delito, pero el que lo compraba era el funcionario que debía impedirlo.» (hecho de González Balderas p. 147, solo con «según» y cotejo). Y la voz atribuye **toda** la cédula y L'Eclair, no solo el final: «Según el historiador González Balderas, una cédula de…» (hoy el guion promete «según el historiador» y no lo cumple en p3–p4) | Texto, Escribano, Pantalla | historia (hilo) + verdad (atribución) | no; la atribución sí es del Escribano (§6 «atribución sin fuente») | observado |
| D5 | s08 p1 vs s10 p2 | **Dos finales de la guerra.** s08: «duró hasta mil setecientos catorce»; s10: «En 1713, la paz de Utrecht terminó la guerra». El oído oye dos fechas. **Propuesta:** s08 «duró trece años» (sin fecha final) y s10 «En mil setecientos trece, la paz de Utrecht empezó a cerrar la guerra; la última paz llegó en mil setecientos catorce» (fecha por cotejar) | Texto, Escribano | verdad | **Sí** Escribano §6 («referente roto») si no se unifica | observado |
| D6 | s01 → s02, s03 → s04, s04 → s05 | **Conectores.** Propuestas: s02 abre «Pero el rey cuidaba más una mina que sus provincias: Huancavelica…»; s05 abre «Medio siglo después del Villar, el rey ya no esperaba a que un virrey cobrara: vendía los cargos.» (sin «Mientras tanto»); s04 (ahora antes de s03) abre «Esa era la mesa de abajo. Arriba, el virrey…» | Texto | historia | no | observado |
| D7 | s07 → s08 | **Falta el puente 1690 → 1701.** s07 acaba en «hasta el cargo más alto se compraba» y s08 empieza en otra era. **Propuesta:** cerrar s07 con «Pero ese rey, Carlos Segundo, murió sin hijos, y su trono pasó por una guerra» (une el salto con D3, evita repetirlo en s08) | Texto, Escribano | historia | no | observado |
| D8 | 12 cierres «Entonces, …» (s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12) | **Patrón de IA.** Cierre-moraleja que recapitula lo ya dicho, dos reflexiones por acto, ninguna preparada con silencio. `direccion-historia` §2.4: «Nunca dos reflexiones seguidas». `CLAUDE.md` §8 pide «entonces» al final de **sección**, no de cada escena. **Propuesta:** dejar el «entonces» solo en los cinco cierres de acto (s03, s05, s07, s10, s14) y en las otras escenas cerrar con el **dato** (s01: «…un cobrador que cobraba también para sí» ya cierra bien: cortar «Entonces,»; s09: terminar en «murió en mil setecientos diez, esperando su apelación», que es el golpe; s12: terminar en «La palabra era corruptela.» y mover «el abuso tiene un nombre» a la pantalla) | Texto, Enseñar | emoción + historia | no; **aviso a Dirección general**: choca Enseñar (§8) con la lista negra (§2.7). Decide ella | observado |
| D9 | s06 p3–p5 | **Referentes que no se pagaron.** (1) «Pedía una visita… La visita terminó cuando murió el rey y Madrid ordenó acabarla»: la voz nunca dice que la visita **empezó** ni quién la hizo. (2) «Laicacota… dos bandos… murieron muchos. Cornejo Santisteban sostiene que los funcionarios tomaron partido presionados por sus clientes y su familia»: no dice qué fue Laicacota ni qué tiene que ver con el control. **Propuesta:** si Quiroz p. 104 lo permite: «Madrid ordenó la visita. En mil seiscientos sesenta y cinco, en Laicacota, cerca de Puno, un campo minero, dos bandos se enfrentaron y murieron muchos; para Cornejo Santisteban, los funcionarios que debían vigilar tomaron partido, presionados por sus clientes y sus familias. Con la muerte del rey se cortó la visita; solo había logrado documentar los abusos». Si no se puede, cortar Laicacota (pero es nuestro eje: cerca de Puno) | Texto, Escribano, Enseñar | verdad + historia | **Sí**, Escribano §6 («término o referente roto») | observado |
| D10 | s10 p4 | **Cola colgada.** Santo Buono y «cerrar Huancavelica» aparecen sin decir por qué (Contreras: «lo más aconsejable») y apagan el cierre «y la red seguía». **Propuesta:** o (a) una frase con el porqué (según Contreras, con página) y que Huancavelica quede como semilla del cierre de la parte («la mina que el rey no se atrevió a cerrar»), o (b) mover la frase a antes de la residencia de 1717 y terminar con «La red seguía». Recomiendo (b): el golpe queda al final | Texto, Escribano, Estructura | historia | no | observado |
| D11 | s06 → s07 | Treinta años sin marca (1665 → década de 1690). **Propuesta:** abrir s07 «Treinta años después, la venta llegó al cargo más alto» (con «década de 1690» en pantalla) | Texto, Pantalla | ritmo/claridad | no | observado |
| D12 | s00 p3–p4 | «**vamos a subir paso a paso**… siguiendo al historiador» roza la lista negra («En este video vamos a ver…»). **Propuesta:** «Para responder hay que subir. De mil quinientos sesenta a mil setecientos cuarenta y nueve, con el historiador Alfonso Quiroz.» (−8 palabras) | Texto | emoción | no | observado |
| D13 | s03 p1–p3 | Cierre repetido («nadie respondía» ya dicho en p1). **Propuesta** (orden nuevo, ver D1): p3 cierra «Dos denuncias escritas al rey, una en mil seiscientos quince y otra en mil seiscientos veintidós. [PAUSA 1s] El libro no registra respuesta a ninguna.» (**si** Q p. 77/80 lo sostiene; Escribano). Y s03 sube su `cambio` a «de quejas que se oyen a quejas que se archivan» | Texto, Escribano | verdad + emoción | no | observado |
| D14 | s11 p3–p4 | **«Lo desviado»** afirma que el 88 % es plata robada; el guion mismo dice en p4 «No es plata robada». La cuenta suma cuatro costos (premio, ganancias de cargos comprados, ineficiencias, rentas no cobradas): **no es lo desviado**. **Propuesta:** «En la década de mil setecientos diez, esos cuatro costos sumaban casi nueve de cada diez pesos del gasto.» y p4: «No es plata robada que alguien contó una por una: es una estimación, provisional y con cautela, como la presenta Quiroz.» Cortar «Por eso la barra lleva escrita la palabra provisional» (la voz no describe la pantalla) y el «Entonces… pesó casi tanto como todo lo que el gobierno gastaba» (repite la cifra) | Texto, Escribano, Sonido | **verdad** | **Sí**, Escribano §6 («un dato… atribución») | observado |
| D15 | s10 → s11, s12 → s13 | **Puentes.** s11 abre «Hasta aquí, casos. Quiroz quiso saber cuánto costaban todos juntos.» s13 abre «Y esto lo supo alguien de dentro: en mil setecientos treinta y cinco, el rey…» (PERO los casos eran de uno en uno / POR ESO) | Texto | historia | no | observado |
| D16 | s06 p5 final | «**y por eso el virreinato duró unos dos siglos y medio**»: salta de 1665 a 1824 y es una tesis de Quiroz que compite con la reflexión grande. Marcada por el propio guion como `[Escribano: ubicar frase]`. **Propuesta:** o se atribuye y se defiende («Para Quiroz, ese acomodo explica por qué el virreinato duró unos dos siglos y medio»), o se corta y s06 cierra en «…solo había logrado documentar los abusos». Recomiendo cortar: la reflexión grande es la del 88 % y la cita de 1749 | Texto, Escribano | verdad + emoción | **Sí** si no se ubica la frase (Escribano §6) | observado |
| D17 | s11 p4 | «No es plata robada… es una estimación»: es el **único** «no es X, es Y» del video (`direccion-historia` §8: una vez). Vale y no se puede repetir en el resto. Nota: el gancho original de s01 (000) usaba el mismo recurso en otro video; aquí está libre | Texto | estilo | no | observado |
| D18 | s12 p4–p5 | «Entonces, desde 1729 el abuso tiene un nombre, y la costumbre de cobrar de más era tan vieja que el diccionario la anotaba». Dice dos cosas que el diccionario no prueba: que antes **no** tenía nombre y que era «tan vieja». **Propuesta:** terminar con la definición y el golpe: «En mil setecientos veintinueve, el diccionario de la Real Academia definió una palabra: “mala costumbre, o abuso, introducido contra la ley”. [PAUSA 1s] La palabra era corruptela.» Cortar el «Entonces» | Texto, Escribano | verdad | no (aviso Escribano) | observado |
| D19 | nota final vs encabezados | **Curva inconsistente.** Dos listas distintas de intensidades (§2). Decidir una. Por contenido recomiendo la de los encabezados salvo: s07 = 4 (paga el gancho, igual que `direccion.md`), s04 = 3. Queda `4·2·3·3·3·3·3·4·4·3·3·5·3·4·2`; dos 4 seguidos (s07–s08) pasan porque s08 baja de verdad si se corta la cronología (D1) | Estructura, Texto | ritmo | no | observado |
| D20 | s02–s10 | **Carga de nombres** que el oído no puede sostener (límite: ≤ 6 nombres o cifras nuevos por minuto, `CLAUDE.md` §8). s09 (≈ 90 s) introduce 8 nombres (Oms, Castelldosrius, Marí, Tamaris, Betancur, Espinosa de los Monteros, Consejo de Indias, el fiscal) y 4 cifras. **Propuesta:** quedarse con Castelldosrius, Marí, «el Consejo de Indias» y las dos cifras (25 %, tres millones). Cortar Tamaris, Betancur y Espinosa: el episodio del interino de Pisco es una anécdota de proceso, no lo que prueba la tesis. −43 palabras. s10 igual: nombrar a Ladrón de Guevara y soltar «su asesor» (no Munive) | Texto, Enseñar, Sonido | ritmo + claridad | no; Enseñar bloquea V0/V1 si «un nombre usado antes de presentarse» | observado |
| D21 | s03, s08, s12 | Dos preguntas de rigor para el Escribano (no las resuelvo): (a) s04 «la Inquisición lo **excomulgó**»: la excomunión es de la Iglesia; ¿Quiroz p. 102 dice Inquisición o el arzobispo? (b) s08 cita «la garganta por donde se fugaba la plata sin quintar» y s12 «mala costumbre, o abuso, introducido contra la ley»: ¿son textuales (pp. 147 y 76 n. 39)? | Escribano | **verdad** | **Sí** si fallan (Escribano §6) | sin ver (no abrí las fuentes) |
| D22 | s01 p2–p3; s05; s12; s13 | **Términos sin presentar:** «exentos» (s01), «cédula» (s08), «piastras» (s08), «ceca» (s12), «cohecho» (s13), «venal» (s05: se confunde con «penal», ver `notas_sonido.md`). **Propuesta mínima:** «los exentos, que no debían pagar»; «una orden real»; «piastras, la moneda francesa» (o «pesos»); «la casa de moneda»; «el soborno»; «un cargo en venta» | Texto, Enseñar | claridad | no (Enseñar bloquea V1 si no se presentan) | observado |
| D23 | s00 + s07 | El avance de Cañete funciona; falta el nombre en el gancho? **No lo pongo:** «un comerciante» es lo que corresponde al oído. En s07 el nombre aparece con título («Francisco de Villavicencio, conde de Cañete»): dos nombres + un título = tres cosas nuevas en una frase. Propuesta: «Francisco de Villavicencio, comerciante, compró el cargo» y que «conde de Cañete» quede en pantalla | Texto, Pantalla | claridad | no | observado |
| D24 | s13 p1–p2 | Ritmo y rigor: «Araujo… Villagarcía… regresaron por separado… Ulloa fue capturado… echó sus papeles al mar». Son 4 hechos de viaje que no son corrupción (lo mejor del párrafo es la imagen de los papeles al mar). **Propuesta:** conservar «Ulloa fue capturado por los ingleses y echó sus papeles al mar» (imagen, verbo del cuerpo) y cortar Araujo/Villagarcía si Quiroz p. 65 no muestra qué querían encubrir; o dejar la amenaza de cárcel como una frase («Un presidente de la Audiencia los amenazó con la cárcel») y soltar los nombres. −20 palabras | Texto | historia | no | observado |

---

## 8. Resumen de bloqueos para Dirección general

| Nota | Regla de §6 |
|---|---|
| D1 (cronología) | Dirección: contradice decisión de Gerson |
| D3 (guerra sin «por qué») | Dirección: decisión de Gerson sobre entender a fondo la guerra |
| D2 (s02 sin giro ni hilo) | Texto: acto sin giro con página |
| D5, D9, D14, D16, D21 | Escribano: referente roto / dato o atribución sin fuente |
| D20, D22 | Enseñar (V0/V1): nombres y términos usados antes de presentarse |

## 9. Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto / rechazo | Regla |
|---|---|---|
| — | No leí todavía las notas de otras sillas en esta vuelta (se escribieron en paralelo). Las cruzo en la ronda corta si Dirección general la pide. Notas que sé que van a chocar con las mías: Sonido (corregidor/corregir, quinto/Felipe Quinto, números: ver `notas_sonido.md`) y Enseñar (D22) | — |
