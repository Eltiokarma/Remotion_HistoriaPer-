# Auditoría del trabajo de ChatGPT en el Ep. 3 «La deuda defraudada»

Fecha: 2026-12-04. Alcance: los cinco commits de ChatGPT («Eltiokarma», 3 dic: `81593a5`, `54c80c7`,
`d3b9eac`, `30e1c0d`, `20484e5`). También se revisa el lote anterior `imagenes/chatgpt/`, generado por
Gerson en ChatGPT en noviembre, porque es el que más se aleja del estilo.
Solo se audita: no se corrigió nada, no hubo commits ni renders, no se tocó `roadmap/` y no se gastaron
créditos de Higgsfield. Las hojas de contacto están en `historia/out/cuadros/auditoria-ep3-*.jpg`.

---

## Veredicto (una pantalla)

| Bloque | Veredicto | En una línea |
|---|---|---|
| Guion v4: datos | **USA** | Cotejé unos 30 datos con Quiroz (2013) y todos son correctos, con su página. |
| Guion v4: prosa | **RETOCA** | Frases entrecortadas, jerga de producción dicha en voz, «vales» usado antes de definirlo, la ESC 4 sobrecargada y tres hallazgos aprobados de la v3 perdidos. |
| Guion v4: duración | **RETOCA** | 15:22 de voz contra los ≈12:40 aprobados por Gerson (el máximo es 20 min). |
| `linea.json` | **USA** | El formato es válido, los 25 hitos tienen fuente y las 36 anclas están en el guion y en la voz. Hay que retocar anclas de una sola palabra y años ausentes. |
| Voz (8 tomas) | **USA con reserva** | −16 LUFS exactos y texto fiel. Hay un salto de F0 de −2,1 st entre s03 y s04, la voz ocupa el 81–85 % de cada escena y el timbre es un 10 % más oscuro que el del Ep. 1. |
| Retratos v4 (9 × 4) | **RETOCA** | Técnica e identidad cercanas. Expresiones 2,4× más tímidas que en el Ep. 1, uniformes enfriados hacia el índigo y la mitad de resolución. |
| Siluetas v4 | **RETOCA / REHACE** | No van dentro del disco de medallón. Rivas y Coz son casi la misma figura. |
| Figuras del papeleo | **RETOCA / REHACE** | Mitad de resolución y mitad de detalle. Dos «ciclos» que en la práctica son estáticos. |
| Trabajadores de Chincha | **RETOCA** | El movimiento sirve, pero faltan los chinos, los esclavizados y los presos que nombra el guion. |
| Ganado | **REHACE** | Es una vaca lechera moderna, pintada en digital liso y en naranja saturado. |
| Mascotas | **REHACE lo nuevo, USA lo del Ep. 1** | El gato-asombro no es la sorpresa aprobada (primer plano sobre ocre). Las salidas duplican ciclos que ya existen. |
| Lote de noviembre `imagenes/chatgpt/` | **REHACE** | Fondos y utilería en pintura digital lisa con «filtro sepia». Aquí está la mayor parte del «no es nuestro estilo». |
| Sonido (plan y efectos) | **USA el material, REHACE el spotting** | Niveles correctos y efectos nuevos con su registro. El formato no es el del Ep. 1 y hay una contradicción en el nivel de la música. |
| Reglas de trabajo | **USA** | No tocó archivos prohibidos, el roadmap es honesto (tiempos en `null`) y `fuentes.md` está completo. |

**Por qué «no tiene nuestro estilo», en tres medidas:**

1. **Detalle de trazo** (varianza del laplaciano, mediana). La utilería de noviembre mide 30,7 contra 69,0 de los recortes del Ep. 1. Las figuras v4 miden 24–27 contra 55–69. Donde nosotros grabamos con trama, ChatGPT pinta.
2. **Color de las sombras** (Lab b\* del 35 % más oscuro). Los retratos GPT están en 2–3 contra 10–18 de los medallones v7: las sombras pasaron de tabaco a gris azulado. El propio prompt pedía «veladuras de índigo».
3. **Actuación.** El cambio medio de cabeza entre gestos es 6,2 contra 15,1 en el Ep. 1. Hay figuras que no se mueven, con un 1−IoU de 0,03 contra 0,20.

---

## 1. Imágenes

### 1.1 Método

- Hojas de contacto con cada imagen GPT junto a su equivalente del Ep. 1 o v7.
- Medidas por imagen sobre los píxeles opacos:
  - L\* media.
  - Saturación HSV media.
  - Tono medio.
  - Lab b\* del 35 % más oscuro (frío o cálido de las sombras).
  - Detalle de trazo (varianza del laplaciano).
  - Resolución y alfa.
- Ciclos: 1−IoU de la máscara entre cuadros consecutivos.
- Expresiones: diferencia media de la región de cabeza entre gestos y deriva del registro.
- Los scripts y los JSON de medida están en el scratchpad de la sesión (`aud/medir.py`, `medidas_grupos.json`). No se agregaron al repo.

### 1.2 Hojas

| Hoja | Qué compara |
|---|---|
| `auditoria-ep3-retratos-mismos-personajes.jpg` | Echenique, La Fuente, Mendiburu y Torrico: GPT v4 frente a su medallón v7 |
| `auditoria-ep3-retratos-resto.jpg` | Los otros cinco retratos v4 frente a las expresiones v7 del Ep. 1 |
| `auditoria-ep3-siluetas.jpg` | Siluetas GPT frente a los medallones-silueta v7 |
| `auditoria-ep3-figuras-papel.jpg` | Reclamante, comprador, intermediario, funcionario, tenedores y reclamantes-espera frente a los ciclos del Ep. 1 |
| `auditoria-ep3-figuras-trabajo.jpg` | Trabajadores de Chincha, ganado y aves frente a la mula y los arrieros del Ep. 1 |
| `auditoria-ep3-mascotas.jpg` | Gato y cuervo GPT frente al compartido (incluye `gato-sorpresa-ocre`) |
| `auditoria-ep3-fondos-utileria.jpg` | Lote de noviembre (fondos y obj-\*) frente a los recortes y fondos del Ep. 1 |
| `auditoria-ep3-hojas-originales.jpg` | Hojas fuente 1254² de GPT frente a las hojas 3840×2160 de Higgsfield |
| `auditoria-ep3-paletas.jpg` | Paleta extraída de cada lote frente a la de `escenas.json` del Ep. 1 |

### 1.3 Clasificación

| Grupo | Medidas (GPT frente a referencia) | Veredicto | Retoque o motivo |
|---|---|---|---|
| **Retratos v4** (9 personajes × 4 gestos, 36 PNG) | Resolución ≈600×610 frente a ≈950×990 (hojas 1254² frente a 3840×2160). L\* 43,6 frente a 47,9. S 0,30 frente a 0,45. Detalle 33 frente a 46. Actuación 6,2 frente a 15,1. Deriva de registro 0,31 % frente a 2,29 %. | **Usar con retoque** | (a) Calentar abrigos y uniformes al color de su medallón. Sombras en b\*: Echenique 3,0 frente a 11,2; La Fuente 2,3 frente a 12,8; Mendiburu 2,1 frente a 17,8; Torrico 2,5 frente a 10,0. (b) Reescalar ×1,6. (c) Lo ideal es rehacer los gestos con más amplitud y manos que actúen (en Amat y Ulloa las manos casi no cambian). La identidad es buena: el La Fuente de GPT se parece más a su medallón que nuestro v7, que lo había rejuvenecido. |
| **Siluetas** (Novoa, Carrión, Albertini, Rivas, Saco, Coz) | Son recortes de medio cuerpo sin el disco de papel. Los medallones v7 miden L\* 56,7 con disco y detalle 14,5. | **Retoque** en Novoa, Saco y Carrión (meterlas en el disco de medallón). **Rehacer Coz o Rivas.** | Rivas y Coz salen de la misma base `medallon-silueta-coronel` y comparten el mismo perfil de quepí, cuando el guion exige que se distingan los tres coroneles. Albertini casi no varía de pose. El quepí en 1852 es plausible pero está al límite; hay que verificarlo. |
| **Figuras del papeleo** (reclamante, comprador, intermediario, funcionario) | ≈350×510 frente a 686×1008. Detalle 24–27 frente a 55–69. Movimiento 1−IoU: 0,092–0,17 frente a 0,201. | **Retoque o rehacer** | El grabado es aceptable, pero rígido y menos caricaturesco que en el Ep. 1. Funcionario (0,092) e intermediario (0,097) se mueven la mitad. Rehacer a la resolución de los ciclos v7. |
| **Tenedores-vales, reclamantes-espera** | 1−IoU de 0,029 y 0,035 | **Rehacer** | No son ciclos: son la misma imagen repetida. |
| **Trabajadores de Chincha** | Pala 0,315 (buen movimiento) | **Retoque** | El del pañuelo rojo es genérico. El guion nombra chinos, esclavizados y presos, pero solo se dibujaron jornaleros mestizos. El lote de noviembre sí traía un trabajador con sombrero cónico. |
| **Ganado** | S 0,656 y detalle 24,9, frente a la mula del Ep. 1 con detalle 54,2 | **Rehacer** | Vaca lechera moderna de ubre grande, en pintura lisa y naranja saturado: anacronismo y estilo ajeno. |
| **Aves de Chincha** | Detalle 27 | **Retoque** | Cormoranes naturalistas. Comprobar la especie: al guanay le falta el anillo ocular rojo. |
| **Cuervo (ciclos)** | ≈384–477 px frente a 620 | **Usar con retoque** | El estilo coincide con el del Ep. 1; solo hay que reescalar. El lápiz amarillo moderno con borrador es «nuestro» lápiz: dejarlo como decisión explícita. |
| **gato-asombro** | Gato pequeño de cuerpo entero, 1−IoU 0,072 | **Rehacer o reusar** | No es la «sorpresa del gato» aprobada (primer plano sobre ocre, escalón 3). Ya existe `gato-sorpresa-ocre.png`. |
| **gato-salida, cuervo-salida** | Menor resolución que lo existente | **No usar** | Duplican ciclos de caminata del Ep. 1 que ya están en compartido. |
| **Lote de noviembre: fondos** | Texturas digitales planas | **Rehacer** | `fondo-archivo` es madera saturada. `fondo-mesa-historiador` tiene una lámpara moderna. No son grabado. |
| **Lote de noviembre: utilería (obj-\*)** | Detalle 30,7 frente a 69,0. L\* 67,9 frente a 59,9. Paleta durazno (#f3d7ae, #f0cd9a) frente a crema y gris con oscuros fuertes. | **Rehacer** | Pintura digital lisa, sin trama y sin el borde blanco de sticker. Contraste bajo, se lee como un «filtro sepia». |
| **Lote de noviembre: personajes** | — | **Rehacer** | Cortados por abajo. Superados por los retratos v4. |

**Paleta** (`auditoria-ep3-paletas.jpg`): los oscuros de GPT son grises neutros (#483e38, #3e3836). En
el Ep. 1 son marrones cálidos (#544031, #413125). La paleta del canal (fondo #1c1b19, papel #ede4d3,
ocre #c2a878) pide oscuros tabaco, no gris.

**Video:** ChatGPT no hizo ninguna prueba de video ni render. No hay nada que evaluar.

**Alfa:** todos los PNG v4 tienen canal alfa limpio. Las imágenes están en R2 a través de
`recursos/manifiesto.json`, no en git; eso es correcto.

---

## 2. Guion v4

### 2.1 Cotejo con Quiroz (2013), `bibliografia/quiroz-2013-texto/`

Cotejé unos 30 datos y todos coinciden. Detalle:

| Dato del guion | Quiroz |
|---|---|
| La deuda interna pasa de 5 a 24 millones entre 1851 y 1852 | p. 170 |
| Ley del 16 de marzo de 1850 y sus dos defectos | p. 170 |
| Plazos de junio y octubre de 1852 | p. 170 |
| Primer gobierno de Castilla y el crédito público | p. 169 |
| Echenique gastaba más de lo que ganaba. Carta de Clay sobre «préstamos personales» | p. 168, n. 108 |
| Novoa: 500 esclavos, 32 años, de 500–600 mil a 200 mil, 948 500, «probablemente» 180 000, intervención de Torrico | p. 171 |
| Segunda carta de Novoa (16 ago 1853, *El Comercio*) | n. 112 |
| «No hizo nada para procesar» | p. 172 |
| 16 % y «más del 30 %» | p. 172 |
| Concentración de los vales. «Miles de familias» de Echenique | p. 173, n. 117 (*Vindicación* 1855) |
| «Varias docenas», consolidados, Echenique y sus ministros | p. 174 |
| Torrico 23 100 | n. 120 |
| 82 500. Carta del 7 ene 1852 por 98 000, «me los firmara de preferencia» | n. 121 |
| 3 jun: «me pertenecen a mí exclusivamente», «40 mil y pico» | p. 175 |
| Rivas, Coz, Saco, La Fuente «y sobre todo Torrico» | p. 175 |
| Coz 731 200, el quinto mayor. Tristán 124 000. Saco, sobrino | n. 122 |
| 13 800 | n. 126 |
| La Fuente vicepresidente, expulsado en abril de 1831 por «conspiración y peculado» | p. 153 |
| Caricatura «Cabecilla de los consolidados»: gallinazos, cigarro | p. 159, fig. 3 (en el pie no aparece «carroza») |
| Murrieta, arreglo de enero de 1849, carta del 10 sep 1852 | pp. 178–179, n. 139 |
| Mendiburu a Londres en 1853 con dos encargos | pp. 178–179 |
| Tesis de 1980, libro de 1987, «artículos de lujo» | prólogo, p. 17 |
| Echenique: 65 % del gasto público, 5,0 % del PBI | cuadro A.7, p. 551 |
| «Grava en la maquinaria» | p. 536 |

**Matiz para el riel:** la carta de Clay (8 feb 1851) es anterior a la toma de mando de Echenique
(abril de 1851). Si el riel la pone después de la asunción, el orden queda mal.

**Mejora sobre la v3:** «no registra ninguna pena» pasó a «dejó sin procesar», que se ajusta más a la
p. 172.

### 2.2 Pase escribidor-escribano (contra `historia/CLAUDE.md` §7–§8)

| Medida | v3 | v4 |
|---|---|---|
| Frases | 125 | 212 |
| Palabras por frase (media) | 15,1 | 10,8 |
| Frases de más de 25 palabras | 0 | 0 |
| Frases de 6 palabras o menos | 10 % | **18 %** |
| Dos puntos en la voz | 25 | **0** |

La v4 cumple el tope de 25 palabras, pero se pasó al otro extremo: es prosa entrecortada, como «Una
persona vendía. Otra compraba.». Eliminó todos los dos puntos, que en la v3 sostenían la relación
causa-consecuencia.

Fallas:

1. **Jerga de producción en la voz:** «Ahí empieza la respuesta del gancho». El espectador no sabe qué es «el gancho».
2. **Conceptos usados antes de definirlos:** «vales» aparece en la ESC 0 y se define en la ESC 1. «Especulador» y «tenedores» no se definen nunca.
3. **Carga de la ESC 4:** unos 19 nombres o cifras nuevos en 2:32, es decir ≈7,5 por minuto, por encima del tope de 6. La ESC 3 está al límite.
4. **«Quiroz» 23 veces y «según» 9.** La atribución se vuelve muletilla.

### 2.3 Qué se perdió de lo que Gerson había aprobado en la v3

- **«Toque de Midas»** (Q, p. 170). Desapareció.
- **«No era un préstamo nuevo: eran papeles viejos»**, la paradoja de D1. Desapareció.
- **La línea de recapitulación del cierre** de la v3. Desapareció.
- **Se conservaron:** el párrafo de Torrico de D2 (Torrico en nivel 2), Elías, la frase de los trabajadores de D6 al pie de la letra, los actos CONTINÚA y el nombre completo de Quiroz con medallón.
- **Duración:** la voz dura 15:22 y el plan 15:52, contra los ≈12:20–12:40 aprobados (D7). Sigue bajo el máximo de 20 min, pero se pasa de lo acordado en casi 3 min. No existe un archivo `revision_gerson` del Ep. 3 que autorice el cambio.

---

## 3. `linea.json`

- Pasa `expediente_lib.leer_linea`. Sus claves contienen todas las del Ep. 1 y agrega `frase_guion`, `rotulo`, `contextos` y `url_fuente`.
- Tiene 25 hitos, todos con fuente. Escalas por tramo:

  | Tramo | Escala |
  |---|---|
  | 1831–49 | 20 |
  | 1849–56 | 240 |
  | 1856–1980 | 12 (pliegue) |
  | 1980–87 | 60 |

- Las 36 `ancla_voz` aparecen literalmente en la VO de `guion-v4.md` y en `narracion.json`.
- **Puntos débiles:**
  - Las anclas «junio.» y «octubre.» son de una sola palabra; son frágiles en el cotejo y pueden repetirse.
  - Varios hitos de Novoa de 1852 no dicen el año en la frase, así que no dejan memoria en el riel (§24.6).
  - Ids de pieza como `la_fuente` todavía no existen en ningún reparto ni animatic.
  - Falta `voz_palabras.json`. Los tiempos por palabra están dentro de `cotejo_voz_v4.json` y habría que extraerlos. `narracion_tiempos.json` tiene el mismo formato que en el Ep. 1.

---

## 4. Voz

- **Voz usada:** elemento Higgsfield `c46b4749…`, «Gerson prueba (de la toma s02 del Ep. 2)», con el motor text2speech_v2 (MiniMax). Se hicieron 14 tomas por 79,05 créditos. Quedó una toma por escena: 8 MP3 a 44,1 kHz, mono, 128 kb/s.
- **Volumen:** entre −15,9 y −16,0 LUFS, con picos entre −1,7 y −2,0 dBFS. Cumple.
- **Duraciones (s):**

  | s00 | s01 | s02 | s03 | s04 | s05 | s06 | s07 | Total |
  |---|---|---|---|---|---|---|---|---|
  | 41,7 | 171,3 | 112,7 | 125,3 | 152,5 | 119,5 | 121,8 | 77,5 | 922,3 |

- **Saltos de F0 entre escenas (semitonos):**

  | s00→01 | s01→02 | s02→03 | s03→04 | s04→05 | s05→06 | s06→07 |
  |---|---|---|---|---|---|---|
  | −1,00 | +1,40 | +1,20 | **−2,10** | +1,65 | −0,30 | −0,60 |

  El salto s03→s04 supera el umbral de 2 st. ChatGPT midió −2,00 y lo dio por bueno.
- **Cotejo de texto** (transcripción con Whisper small): coincide con el guion. Las únicas diferencias son cifras escritas como dígitos, homófonos («Cos», «graba»), «de fraudada» y una alucinación de Whisper en un silencio.
- **Timbre comparado con el Ep. 1:**

  | Medida | Ep. 3 | Ep. 1 |
  |---|---|---|
  | F0 mediana | 112–119 Hz | 113–120 Hz |
  | Centroide espectral | 1408–1451 Hz | 1541–1620 Hz |
  | Velocidad | 2,48 palabras/s | 2,67 palabras/s |

  La altura es la misma. El centroide indica una voz un 10 % más oscura, quizás por el motor o el códec: escucharlo antes de decidir. La voz también es más lenta.
- **Proporción de voz en cada escena** (según el plan): 81–85 %, con s07 en 71 %. La regla es ≤80 % con un objetivo de 70 %. El plan solo agrega unos 30 s de respiraciones en todo el episodio.

---

## 5. Sonido

- **Formato.** `sonido_v4.json` usa un esquema propio: una lista de escenas con `ancla_voz`, `borde_frase`, `t` y `margen`. No es el método del Ep. 1, que usa `sonido_construir.py` y `scripts/sonido_spotting.py`, con claves por escena, beats (`amb0_d`, …) y ambientes de mundo anclados a las tomas de cámara. Se puede convertir, porque las anclas literales existen. Los ambientes de mundo tendrán que rehacerse cuando haya animatic.
- **Efectos.** Son 22 trabajos de Mirelo, todos nuevos y sin duplicados md5 con otros episodios. Pican a −6 dBFS, igual que el `PICO_MAX` del Ep. 1.
- **Ambientes.** `amb-chincha` mide −30,2 LUFS y `amb-mesa` −29,9 LUFS. El plan baja la mesa a −45 con ganancia, lo cual es correcto. Los loops duran 62,5 s.
- **Música.**
  - **Contradicción:** el plan dice «música presente 20–22 dB bajo voz» y, a la vez, un duck de 12–18 dB. CLAUDE.md fija 12–18; hay que unificar.
  - Los prompts de `musica_suno_v4.md` siguen la forma STYLE/LYRICS de `REGLAS_SUNO.md`.
- **Silencio.** El silencio de 2 s sobre el 948 500 está previsto.
- **Licencias.** El uso comercial de Mirelo y MiniMax figura como [VERIFICAR] en `fuentes.md`. Sigue pendiente, pero está declarado.
- **Git.** Hay 20 MP3 pequeños (≤1 MB) en `public/videos/003…/sonido/higgsfield/`, lo que coincide con la norma actual: hay 146 MP3 compartidos en git.

---

## 6. Reglas de trabajo

- **Archivos tocados.** Fuera de la carpeta del Ep. 3 solo cambió `recursos/manifiesto.json` y el roadmap. No tocó `src/`, `scripts/`, DIRECCION, el Ep. 1, el Ep. 2 ni el Ep. 4.
- **Archivos pesados.** Las 187 imágenes chatgpt-v4 están en R2 y no en git.
- **Roadmap.** Las entradas tienen los tiempos en `null` y no inventan cifras. `node roadmap/generar.mjs --comprobar` pasa en `81593a5` y en `20484e5`, comprobado en un worktree.
- **`fuentes.md`.** El bloque C registra origen, prompt, referencias y [VERIFICAR] para imágenes, voz y efectos.
- **Falta de proceso.** No hay revisión de Gerson antes de alargar el guion. Además, la autoevaluación aceptó el salto de F0 de −2,0 st, que está justo en el umbral.

---

## 7. Reglas para el próximo encargo a ChatGPT

*(Esta sección se copia tal cual al encargo.)*

### Prompt de imagen

1. **Técnica:** grabado a buril o aguafuerte con trama cruzada visible. Prohibido: pintura digital lisa, aerógrafo, degradados suaves, acuarela, look de render.
2. **Color:** solo tabaco, siena, ocre y crema sobre papel #ede4d3. Las sombras son marrón cálido (#413125 a #544031), nunca grises ni azules. **No uses «índigo», «azul» ni «veladuras frías».** Los uniformes conservan el color de su medallón de referencia.
3. **Actuación:** cada gesto debe leerse a 3 m de distancia. Pide expresiones exageradas de caricatura de prensa del siglo XIX, con las manos actuando (señalar, contar, esconder, levantar). Si dos gestos se parecen, rehaz uno.
4. **Formato:**
   - Hojas de 3840×2160 (o ≥2048 px por lado). Cada busto mide ≥900 px de alto.
   - Fondo liso para recortar y entrega con alfa.
   - Personajes enteros, sin cortes por abajo.
5. **Siluetas:** siempre dentro del disco de papel del medallón v7, nunca como un recorte suelto.
6. **Identidad:** cada persona nombrada en el guion tiene un perfil propio: nariz, barba, sombrero, postura. Dos personajes nunca salen de la misma base.
7. **Utilería:** grabado con trama y borde blanco de sticker, como los recortes del Ep. 1.
8. **Época:** nada posterior a 1860. No pongas lámparas modernas, ganado lechero moderno ni ropa genérica. Los trabajadores de Chincha incluyen chinos culíes, esclavizados y presos, como dice el guion.
9. **No regeneres lo que ya existe en compartido:** los ciclos de caminata del gato y del cuervo, y `gato-sorpresa-ocre.png` para la sorpresa del gato.

### Referencias que adjuntar

- Los PNG individuales v7 (expresiones, medallones y ciclos), no las hojas de contacto en JPG.
- Los recortes del Ep. 1 para la utilería y la mula del Ep. 1 para animales.
- La paleta de `escenas.json` del Ep. 1.

### Controles antes de entregar (medidos, no a ojo)

| Control | Umbral |
|---|---|
| Lab b\* del 35 % más oscuro | ≥8 (sombras cálidas) |
| Detalle de trazo (varianza del laplaciano) | ≥45 |
| Movimiento de cada ciclo (1−IoU mediana) | ≥0,15 |
| Resolución | busto ≥900 px, figura ≥680×1000 |
| Alfa | presente y limpio |
| Voz en cada escena | ≤80 % del tiempo (objetivo 70 %) |
| Salto de F0 entre escenas | <2 st (2,0 no pasa) |
| Datos nuevos | ≤6 nombres o cifras por minuto |

### Guion

- No uses palabras de producción en la voz: gancho, escena, beat, riel.
- Define cada concepto antes de usarlo («vales», «tenedores», «especulador»).
- No borres líneas que Gerson aprobó. Si propones quitar una, ponlo en una tabla de cambios para que él decida.
- Si la duración se aleja más de un minuto de la acordada, pregunta antes de grabar.

### Sonido

- Entrega el spotting en el formato de `scripts/sonido_spotting.py` del Ep. 1, no en un esquema propio.
- Usa un solo número para la música bajo la voz: duck de 12–18 dB.
