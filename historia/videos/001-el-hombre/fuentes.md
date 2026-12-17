# Fuentes — 001-el-hombre

Episodio 0·1 de la serie. Libro base: Alfonso W. Quiroz, *Historia de la corrupción en el Perú*
(Lima: IEP / IDL, 2013). Las fichas de lectura, con las citas textuales y sus páginas, están en
[`bibliografia/quiroz-2013.md`](../../bibliografia/quiroz-2013.md).

Las escenas s01–s04 vienen de `000-quiroz` (s01, s02, s03 y s05) y sus datos están cotejados allí;
las correcciones al guion (C1–C29) están en [`000-quiroz/fuentes.md`](../000-quiroz/fuentes.md).
Lo que no tenga fuente segura dice `[VERIFICAR]` y hace fallar `npm run validar -- 001-el-hombre --final`.

---

## Datos en pantalla o en la voz

✔ = cotejado con la página indicada · C# = ver la corrección en `000-quiroz/fuentes.md`.

| Escena | Dato | Fuente | Estado |
|---|---|---|---|
| s01 | Revisa las pruebas de la traducción al español | Prólogo, pp. 24–25; nota de los editores; Agradecimientos, p. 33 («traducción del texto, revisada por el autor») | ✔ · C2 |
| s01 | Ficha `NUEVA YORK · 2012` | Vivía y trabajaba en Nueva York (prólogo, p. 21); revisó la edición «hasta poco antes de su fallecimiento en enero de 2013» (nota de los editores) y murió «en pleno esfuerzo» por terminarla (*El Comercio*, 2019): el año es una deducción segura | ✔ (C2) |
| s01 | Frase en pantalla de los médicos | Agradecimientos, p. 35 | ✔ texto exacto en pantalla (C1) |
| s01 | Las líneas del hospital y de Alfonsito se escribieron para la edición de 2013 | Búsqueda en el texto completo de *Corrupt Circles* (2008): sus agradecimientos tienen las líneas del Professional Staff Congress-CUNY, de Mónica Ricketts y de su padre, y no tienen «Sloan», «Kettering» ni «Alfonsito» | ✔ (C2, C4). Es una prueba por ausencia en un texto escaneado: muy probable, no absoluta |
| s01 | La edición en castellano fue deliberadamente póstuma | Contreras, *Economía*, 2013 | Una sola fuente, y otra (*El Comercio*, 2019) lo cuenta distinto: **no va** (C29) |
| s01 | Murió el 2 de enero de 2013; un sarcoma diagnosticado en 2009, con metástasis un año después | Reseña de Carla López Medina en *Histórica* (PUCP) XXXVII.1; *El Comercio*, 2019 | ✔ (el guion dice «enero de 2013»: está bien) |
| s01 | La cruz sobre negro con `2 DE ENERO DE 2013`, después de la frase de la muerte; 2,5 s más tarde, el punto rojo y la línea de tiempo | La fecha: misma fuente de la fila anterior | ✔ (la secuencia es dirección: revisión del director, 30/10/2026) |
| s01 | «Unas líneas más abajo celebra el nacimiento de su hijo»: solo «su hijo», sin nombre y sin la cita en pantalla | Agradecimientos, p. 35; «su hijo»: *El Comercio*, 2019 | ✔ · C4. La línea de «Alfonsito» salió de la pantalla por la revisión del director (30/10/2026): no tenemos esa cercanía (`DIRECCION_DE_VIDEO.md` §2.8) |
| s01 | Murió en enero de 2013; el libro salió en mayo. Línea de tiempo: `FALLECE · 2 ENE 2013`, `PRÓLOGO · RÍO DE JANEIRO` (febrero), `MAYO 2013 · PRIMERA EDICIÓN` | Nota de los editores; créditos («Primera edición: Lima, mayo de 2013»); el día: *Histórica* (PUCP) XXXVII.1 y *El Comercio* (2019); el prólogo: «Río de Janeiro, febrero de 2013» (p. 29) | ✔ |
| s02 | Alfonso W. Quiroz Norris, 1956 — 2013 | Prólogo, p. 15 (título) | ✔ |
| s02 | Nació en Lima | Contreras, *Economía*, 2013, p. 212 | ✔ (C9) |
| s02 | Mapa del Perú que se acerca a Lima; ficha `LIMA · 1956` y `≈ 1,4 MILLONES DE HABITANTES (ESTIMADO)` | CVR, *Informe Final*, tomo IV, cap. 1.5 «La región Lima Metropolitana», p. 400, cuadro «Lima Metropolitana 1940-1993»: 1'397,000 en 1956 (fuente del cuadro: INEI, *Lima Metropolitana, perfil sociodemográfico*, 1996). No hubo censo en 1956 (los de 1940 y 1961 dan 0,6 y 1,85 millones): por eso «estimado» | ✔ · resuelve el `VERIFICAR` de la revisión |
| s02 | En la lámina del mapa: `Océano Pacífico`, `PERÚ`, `LIMA` y la cordillera en montañitas | Natural Earth (contornos); la línea de la cordillera es aproximada, trazada a mano para el dibujo | — (dibujo de mapa viejo, no un dato) |
| s02 | El agua de la piscina, azul | — | Dirección (revisión del director, §2.13); excepción `paleta` declarada en `escenas.json` |
| s02 | Nadador de competencia, categorías infantil y juvenil; la disciplina pasó a sus investigaciones | Prólogo, p. 15 | ✔ |
| s02 | «Inagotable» | Prólogo, p. 15: «encarnó como nadie un adjetivo: inagotable» | ✔ |
| s02 | Ficha `MARCOS CUETO · PRÓLOGO`; «amigo suyo desde los quince años»; «cuenta que esa disciplina de la piscina la llevó después a los archivos» | Prólogo, p. 15: «fue mi amigo desde poco antes que cumpliéramos 16 años»; «Aplicó en sus investigaciones y publicaciones la disciplina y el esfuerzo que aprendió cuando fue un exitoso competidor de natación» | ✔ · C10 |
| s03 | PUCP 1974, entre los primeros puestos (sello `PUCP · 1974`, rótulo `ADMISIÓN · 1974`) | Prólogo, p. 15 | ✔ |
| s03 | Velasco: reforma agraria, nacionalizaciones, fin del «pasado oligárquico» | Prólogo, p. 16 | ✔ |
| s03 | Ficha `GOBIERNO MILITAR DE VELASCO · 1968–1975` (con la frase «El Perú vive el gobierno militar de Velasco»; pedida por Gerson el 2026-11-11) | Inicio: el «régimen militar de 1968» (cap. 6, p. 402). Fechas de Velasco: 3 de octubre de 1968 – 29 de agosto de 1975 (Wikipedia en español, «Juan Velasco Alvarado», consultada el 11/11/2026; la misma fuente general que los gobernantes de s04). En 1974, cuando Quiroz entra a la PUCP, gobernaba Velasco | ✔ (fuente general) |
| s03 | Militancia trotskista contra el régimen | Prólogo, p. 16 | ✔ |
| s03 | El volante con texto: título «Nunca apoyó al gobierno militar», texto «militó por algún tiempo en un pequeño partido trotskista de izquierda que criticaba duramente al régimen castrense», pie `MARCOS CUETO, PRÓLOGO, P. 16` | Prólogo, p. 16 (ficha en `bibliografia/quiroz-2013.md`) | ✔ textual. Lo que él mismo decía en esos años no lo tenemos: por eso el volante cita a Cueto y no le pone palabras a Quiroz |
| s03 | La pregunta de su generación: «¿El país estaba cambiando de verdad? ¿O repetía lo de siempre?» | Prólogo, p. 16: «el estudio de la historia o el conocer realmente los elementos de cambio y continuidad en la historia del Perú parecía una dimensión decisiva para comprender no solo el pasado sino iluminar el presente» | ✔ (dicho con otras palabras; sin comillas en la voz) |
| s03 | Afiches `REFORMA AGRARIA`, `NACIONALIZACIÓN`, `UN PAÍS NUEVO` | — | Tipografía genérica de época, no son afiches reales (así lo pide el guion) |
| s04 | Franklin Pease, Fernand Braudel | Prólogo, p. 16 | ✔ · C11 |
| s04 | Braudel: la historia «no corre a una sola velocidad»; arriba, los acontecimientos («cambian rápido, como las olas»); más abajo, la economía y la sociedad («cambian despacio»); al fondo, la relación del hombre con su medio («casi no se mueve»). Rótulos de las capas: `acontecimientos`, `economía y sociedad`, `la tierra` | Fernand Braudel, *El Mediterráneo y el mundo mediterráneo en la época de Felipe II*, prefacio (México: FCE, 2002): «una historia casi inmóvil, la historia del hombre en sus relaciones con el medio»; «la historia de ritmo lento […] estudia sucesivamente las economías y los Estados, las sociedades y las civilizaciones»; «la historia de los acontecimientos, la agitación de la superficie, las olas […] Una historia de oscilaciones breves, rápidas y nerviosas». Leído en el extracto de la UNAM (ver «Fuentes fuera del libro») | ✔ en el extracto; la voz lo dice con sus palabras, sin comillas |
| s04 | «A esa historia lenta la llamó larga duración» (palabra del episodio; ficha `F. BRAUDEL · LA LARGA DURACIÓN`) | Fernand Braudel, «Histoire et sciences sociales: la longue durée», *Annales E.S.C.*, 13-4, 1958 | ✔ (referencia bibliográfica) |
| s04 | En pantalla: `la larga duración`; debajo, «la longue durée» y `F. Braudel, «Histoire et sciences sociales: la longue durée», Annales, 1958` | Fernand Braudel, «Histoire et sciences sociales: la longue durée», *Annales E.S.C.*, 13-4, 1958 (ver «Fuentes fuera del libro») | ✔ (referencia bibliográfica; pedido del director, 3/11/2026) |
| s04 | «Aprendió a apreciar lo que persiste: las estructuras de la economía» (se enciende la capa del medio) | Prólogo, p. 16: «aprendió a apreciar la persistencia de las estructuras económicas» | ✔ · C11 (la cautela: «casi con seguridad») |
| s04 | La pizarra verde del aula universitaria | — | `LICENCIA`: quizá lo escuchó en un despacho o con un amigo; el prólogo (p. 16) solo dice que en la PUCP se acercó a Pease y leyó a Braudel. Revisión del director, 30/10/2026 |
| s04 | Encabezado de la clase en la pizarra: `Etnohistoria Andina · F. Pease` | Prólogo, p. 16 («en el curso de Etnohistoria Andina de Pease»; la cautela «casi con seguridad» está en la voz) | ✔ |
| s04 | Escrito en tiza: *las estructuras de la economía y la larga duración*; remate: «Hay cosas que no cambian aunque cambien los gobiernos.» | Prólogo, p. 16 («la persistencia de las estructuras económicas») + Braudel (1958). El remate es la frase del guion, no una cita | ✔ (síntesis, sin comillas de cita) |
| s04 | Gobernantes de la capa rápida (Virreinato, San Martín, Castilla, Piérola, Leguía, Benavides, Odría, Prado, Belaúnde, Velasco, Morales Bermúdez, García, Fujimori) | No salen del libro. Cotejados con el anexo de presidentes del Perú de Wikipedia en español: todos gobernaron el Perú y la grafía con tildes coincide. San Martín fue *Protector*, no presidente; «Prado» puede ser Mariano Ignacio o Manuel; «Morales Bermúdez», Remigio o Francisco | ✔ (fuente general; basta para una capa que pasa rápido y no se narra) — o se pueden reemplazar por las autoridades que el propio libro reevalúa (p. 55: Amat, Gamarra, Gutiérrez de la Fuente, Echenique, Piérola, Cáceres, Leguía, Prado, Odría, Velasco, García, Fujimori; la lista trae además a Torrico, que el libro muestra como ministro, y a Haya de la Torre, que no gobernó). |
| s05 | Contador del viaje: ≈ 5900 km de Lima a Nueva York en línea recta | Calculado: distancia ortodrómica entre el centro de Lima (12,05° S, 77,04° O) y el de Nueva York (40,71° N, 74,01° O), radio terrestre de 6371 km: 5875 km, redondeada a 5900 | ✔ (dato geográfico, no histórico) |
| s05 | París como meca; Columbia; beca de Herbert S. Klein; historia cuantitativa y regresiones múltiples | Prólogo, p. 18 | ✔ · C13, C14 |
| s05 | «Era la ciudad de Braudel, el de la larga duración. Ahí se habían formado sus propios profesores.» En pantalla, junto a París: `SUS PROFESORES EN LA PUCP` · `HERACLIO BONILLA` · `ALBERTO FLORES GALINDO`. La ruta llega entera a París (el camino de los demás) y se borra cuando él se va a Nueva York | Sus profesores en la PUCP: prólogo, pp. 15–16. Bonilla: doctorado en Historia Económica por la Universidad de París, 1970 (*Anuario Colombiano de Historia Social y de la Cultura*, índice de autores, p. 299). Flores Galindo: se formó en la École des Hautes Études en Sciences Sociales de París (J. L. Rénique, *Encyclopedia of Latin American History and Culture*). Braudel en París: secretario de la VI Sección de la EPHE, donde estaba el seminario de historia económica americana de Ruggiero Romano, que «se convirtió en un polo de atracción para jóvenes estudiosos que pretendían ocuparse de la América centro-meridional» (M. Carmagnani, citado en la entrevista de S. Pérez Ringuelet a Romano, *Boletín de Historia Social Europea* 3, 1991, pp. 69 y 76) | ✔ (revisión del director, 31/10/2026: explicar por qué París) |
| s05 | Qué es una regresión: la línea que mejor pasa entre los puntos; muestra si hay una tendencia y cuánto pesa (la pendiente) | Concepto, no un dato. El gráfico es una ilustración: puntos sin ejes ni unidades, y la recta de mínimos cuadrados calculada con esos mismos puntos | — |
| s05 | Kenneth Maxwell: profundidad y claridad | Prólogo, p. 19 | ✔ · C15 |
| s05 | «En palabras de Cueto, la máxima autoridad en la historia financiera del Perú»; en el estante, los títulos de sus libros: *La deuda defraudada* (1987), *Banqueros en conflicto* (1989/1990), *Deudas olvidadas* (1993), *Domestic and foreign finance in modern Peru* (1993) | Prólogo, pp. 17 y 20 | ✔ |
| s05 | Ficha `BARUCH COLLEGE · CUNY · NUEVA YORK` (la carrera se lee, no se narra) | Prólogo, p. 21 | ✔ · C17 |
| s05 | Postura liberal; igualdad de oportunidades | Prólogo, pp. 22–23 | ✔ · C16 |
| s05 | Título `Pensar la historia con números, no solo con discursos.` | Frase del canal (revisión del director), resume la historia cuantitativa del prólogo, p. 18 | — (no es cita) |
| s05 | Rótulo `Regresión` mientras se explica el método: la nube y la recta son una ilustración, sin datos | — | — (concepto) |
| s05 | «Le va a sacar la cuenta al Perú»: la nube se vuelve su serie real, `LO QUE MIDIÓ: EL COSTO DE LA CORRUPCIÓN`, % del PBI por década de 1820 a 1990 (6,1 · 4,3 · 4,2 · 4,3 · 3,5 · 4,6 · 5,0 · 2,2 · 1,0 · 1,1 · 3,8 · 3,1 · 3,3 · 3,6 · 3,7 · 4,9 · 3,9 · 4,5); banda `PROMEDIO 1820–2000: ENTRE 3 Y 4 %`; pie `ESTIMADOS PRELIMINARES` | Apéndice, cuadros A.4 (p. 548) y A.6 (p. 550); el promedio, p. 554 y epílogo, p. 532; «preliminares», p. 57 | ✔ (opción B del director, 31/10/2026). No es una regresión: en el libro no hay ninguna; son sus estimados por década, sin recta ajustada |
| s05 | A la izquierda del gráfico: un fichero `ARCHIVO` del que salen los puntos; con la serie, la página `CUADROS A.4 Y A.6` (década y % del PBI), cada fila se enciende con su punto | El fichero es ilustración (de dónde salen los datos; prólogo, p. 18: «sustenta sólidamente sus interpretaciones en hechos irrefutables»); el cuadro, pp. 548 y 550 | ✔ |
| s05 | La brújula llega a los dos topes (`1970s` → `1990s–2000s`). Notas en los polos: `MILITANTE TROTSKISTA` / `CONTRA EL GOBIERNO MILITAR`; `POSTURA LIBERAL` / `IGUALDAD DE OPORTUNIDADES` / «La fragilidad institucional genera, pues, corrupción.» / *Historia de la corrupción en el Perú (p. 531)* | Prólogo, p. 16; pp. 22–23; epílogo, p. 531 (frase suya, textual) | ✔. Del polo trotskista no hay frases suyas en el libro (solo lo cuenta Cueto): haría falta otra fuente |
| s05 | «Cambió de ideas. Sus cálculos eran provisionales: él mismo los dejó abiertos a revisión.» Brújula de tiza; en la pizarra: «Sus cálculos: provisionales, abiertos a revisión.» | Introducción, p. 57 («Estos cálculos son estimados preliminares, obviamente sujetos a revisión»); apéndice, p. 535 («un cálculo provisional sujeto a revisiones») | ✔ (reemplaza «la cuenta que sacó no es la de un partido»: el cambio de ideas no probaba rigor; revisión externa, 3/11/2026) |
| s05 | «Aprendió a trabajar con cifras y a contrastarlas con documentos. Años después, llevaría esa disciplina al estudio de la corrupción en el Perú.» (reemplaza «con lo que aprendió ahí… le va a sacar la cuenta», que hacía pensar que las cifras salían de una regresión) | Prólogo, p. 18 (historia cuantitativa; «sustenta sólidamente sus interpretaciones en hechos irrefutables»); el método del libro: apéndice, pp. 535–536 | ✔ |
| s06 | «Su primer caso lo había encontrado en Lima, en 1980, poco antes de irse a Nueva York»: la tesis de bachiller de 1980 («La consolidación de la deuda interna peruana, 1850-1858»), antes de Columbia (beca de Columbia y verano en el Archivo de Sevilla en 1981). «Poco antes» es deducción: el libro no da el año de la partida, pero en 1981 ya tenía la beca de Columbia (menos de un año entre una y otra). Precisión pedida por Gerson el 2026-11-10 | Prólogo, pp. 17 y 19 | ✔ (deducción segura) |
| s06 | Félix Denegri Luna, «un estudioso de la historia, dueño de una gran biblioteca en Lima», le sugirió mirar el siglo XIX con más cuidado | Prólogo, p. 17: «estudioso de la historia, y dueño de una magnífica biblioteca en Lima», «le sugirió ver el siglo XIX con más cuidado» | ✔ · C12 |
| s06 | Un libro genérico que se hojea hasta `SIGLO XIX`; zoom a su ilustración (el grabado de las islas) | Dirección (revisión del director, §2.12). No es *La deuda defraudada*: esa licencia es una `IDEA` que el director decide | — |
| s06 | Ficha `SIGLO XIX · GUANO`; grabado de las islas, sacos, barco, Estado y vales | Ilustración dibujada en código; no son datos | — |
| s06 | «¿A dónde fue a parar esa plata?» en grande, en el momento en que la voz lo dice | Frase del guion | — |
| s06 | «Y encontró que se había inflado el valor de la deuda para enriquecerse a costa del Estado.» En el vale de arriba de la pila, el monto sube de 1000 a 3000, rotulado `EJEMPLO ILUSTRATIVO` (no es un monto real) | Prólogo, pp. 17–18: «encontró que se había exagerado el valor de la deuda con el fin de enriquecerse a costa del Estado» | ✔ (dicho con otras palabras, sin comillas en la voz) |
| s06 | El Estado decidió pagar su deuda interna con la plata del guano, en 1850 (sello `1850` sobre los vales) | Prólogo, pp. 17–18; cap. 2, p. 169 (la consolidación pagada con los recursos del guano) | ✔ |
| s00 | «Desde 1820, la corrupción le costó al Perú, en promedio, entre el tres y el cuatro por ciento de todo lo que produce. Cada año.» Contador 1820 → 2000; barra con la tajada `3–4 %` (3 % lleno, el cuarto rayado) | Apéndice, p. 554 («entre 3 y 4 por ciento del PBI en el largo plazo (años de 1820 a 2000)»); epílogo, p. 532 | ✔ (gancho propuesto y aprobado por el director, 31/10/2026) |
| s00 | «Del presupuesto del Estado, de cada diez soles, se fueron entre tres y cuatro.» Diez monedas genéricas; `30–40 %` | Apéndice, p. 554 («entre 30 y 40 por ciento de los gastos del presupuesto»); epílogo, p. 532. Los «soles» son una imagen de hoy para el presupuesto, no una moneda de 1820 (el sol es de 1863) | ✔ |
| s00 | Notas bajo la barra y las monedas: `PROMEDIO 1820–2000 · ESTIMADOS PRELIMINARES`; `COSTO ESTIMADO: LO QUE NO LLEGÓ A SU FIN PÚBLICO (DESVÍOS E INVERSIÓN PERDIDA)` | Apéndice, p. 535: el costo son «los fondos que no llegaron a su objetivo público o de desarrollo», directos e indirectos (la inversión perdida es indirecta, pp. 543–545); «cálculo provisional», p. 535; promedio 1820–2000, p. 554 | ✔ (para que el promedio no se lea como pérdida constante ni el costo como robo directo; revisión externa, 3/11/2026) |
| s00 | «No son casos sueltos: es el sistema, y viene desde la colonia.» Regla 1680–2000, `COLONIA` · `REPÚBLICA` (corte en 1820); cita textual «un fenómeno sistémico, no un acontecimiento anecdótico o periódico» | Epílogo, p. 531 (la cita); p. 532 («No ha habido ningún periodo o ciclo histórico de poca o baja corrupción»); la colonia: cap. 1 (1750–1820) y cuadro 1.2 (desde 1680, p. 125) | ✔ |
| s07 | «Ninguna de corrupción baja. Ni una, en toda la historia que estudió.» | Epílogo, p. 532 («No ha habido ningún periodo o ciclo histórico de poca o baja corrupción»); apéndice, p. 554 («no se detectaron evidencias de periodos de corrupción baja o muy baja»; umbral de «moderada»: menos del 20 % del presupuesto); cuadro 1.2 (p. 125): ninguna década de 1680–1819 baja del 28 % del gasto | ✔ (cotejado el 2026-12-01) |
| s00 | Ficha `3–4 % DEL PBI · CADA AÑO` · `30–40 % DEL PRESUPUESTO` · `1820–2000 · ESTIMADOS PRELIMINARES` | Las mismas; «estimados preliminares», p. 57 | ✔ |
| s00 | «Lo calculó un historiador limeño. Y no llegó a ver su libro en español.» Portada `Historia de la corrupción en el Perú · Alfonso W. Quiroz · 2013` (portada tipográfica propia, no la carátula real) | Nació en Lima: Contreras, *Economía*, 2013 (C9); murió el 2 de enero de 2013 y la primera edición es de mayo de 2013 (filas de s01) | ✔ |
| s07 | Próximo: `1850 · La deuda defraudada`: el título del libro de 1987 que salió de esa tesis | Prólogo, p. 17 | ✔ |

## Assets


| Asset | Origen | Licencia |
|---|---|---|
| Mapa, globo y silueta del Perú | Natural Earth vía `world-atlas` (tierras 1:50 M y 1:110 M, países 1:50 M) | Dominio público |
| EB Garamond (texto de libro) | Google Fonts | SIL OFL 1.1 (`public/compartido/fuentes/licencias/`) |
| Oswald (afiches y cartel) | Google Fonts | SIL OFL 1.1 |
| Special Elite | Google Fonts | Apache 2.0 |
| Playfair Display, IBM Plex Mono, IM Fell English, Pinyon Script | Google Fonts | SIL OFL 1.1 |
| Texturas de papel, grano y cáusticas | `scripts/generar_texturas.py` | Material propio |
| Grabados, libro contable, vales, edificio, engranajes, televisor, carteles, portadas… | Dibujados en código (SVG), diseño propio | Material propio |
| Música de s00 a s06 (`musica/s00-tajadas.mp3`, `s01-el-hombre.mp3`, `s02-el-hombre.mp3`, `s03-pais-nuevo.mp3`, `s04-tres-velocidades.mp3`, `s05-aprender-a-medir.mp3`, `s06-la-deuda.mp3`) | Generada por Gerson en Suno, plan **Pro**, el 2026-11-10, con los prompts de `musicalizacion.md` §3: `V01_mus01_ver03` (A), `V01_mus02_ver02` (B), `V01_mus03_ver01_5` (D), `V01_mus-E_ver01_1` (F, mezclada desde sus stems; el clarinete entra en el beat `pendiente`). s04: `V01_mus-E01_ver01_2`, `V01_mus-E02_ver01_2` y `V01_mus-E03_ver01_5`, una pista por capa montada sobre los beats `capa1`–`capa3`. s06: `V01_mus-G_ver01_3`, corrida 2,5 s para que su acorde final caiga en la pregunta. Originales WAV en el Drive de Gerson y en `musica/suno/` (fuera de git); recortadas a los beats | Uso comercial según el plan Pro de Suno (`[VERIFICAR]` los términos vigentes y anotar el enlace de cada canción) |
| Efectos `sello`, `lapiz`, `hoja`, `carpeta`, `monedas`, `saco`, `afiche`, `borrar`, `pluma`, `metal`, `golpe`, `soplo`, `campana` (`public/compartido/audio/sfx/`) y ambientes `cuarto`, `ciudad`, `agua`, `mar` (`ambiente/`, alargados a 115 s con fundidos cruzados para que no se repitan dentro de una escena, a −30 LUFS) | Generados con ElevenLabs (efectos de sonido, API) el 2026-11-10, plan **Creator**; elegidos por Gerson (toma v2 de cada efecto; los cuatro ambientes nuevos), recortados e igualados al volumen percibido del sintetizado que reemplazan (sello y carpeta, algo más suaves para no deformarlos). Prompts en `candidatos-elevenlabs/sfx.json` y `amb.json` (fuera de git) | Uso comercial según el plan Creator de ElevenLabs (`[VERIFICAR]` los términos vigentes) |
| Tema del canal (s07), ambientes `viento` y `hospital` (alargados a 115 s) y los demás efectos | Sintetizados con `scripts/generar_audio.py`, sin muestras de terceros | Material propio |
| **Narración** (`public/videos/001-el-hombre/voz/s00.mp3`–`s10.mp3`, las 11 escenas) | ElevenLabs, «Joder Jolines»: clon de la voz de Gerson (`sku3dGbfu1taqEDqvHsQ`), modelo `eleven_v4` (`narracion.json`, que arma `narracion_construir.py` desde `guion-v2.md`), una toma por escena (`scripts/narracion.py`). Generada el 29 de noviembre de 2026; ese mismo día se regeneraron s01, s04, s05, s06 y s07 por cambios del guion (historial de git). Verificada contra el guion con transcripción por palabra: en `narracion_tiempos.json`, 92 de las 97 frases están completas y la más baja llega al 89 % (s07). Antes, con `eleven_v3`, solo existían s00–s07 (2026-11-10). Decisión de Gerson: esta es la voz del video | Uso comercial según el plan Creator de ElevenLabs. La voz clonada es la de Gerson, que autorizó usarla (confirmado por él el 2026-11-10). Voz sintética: declararla en YouTube (ver `publicacion.md`) |
| Voz **provisional** (`public/videos/001-el-hombre/voz-provisional/`) | TTS Piper, voz `es_MX-claude-high` | Apache 2.0 — **solo para el prototipo**: se reemplaza por la voz de Gerson antes de publicar |

## Fuentes fuera del libro

Consultadas el 27/10/2026.

| Fuente | Qué aporta |
|---|---|
| Fernand Braudel, *El Mediterráneo y el mundo mediterráneo en la época de Felipe II*, prefacio (México: FCE, 2002), en el extracto de la UNAM: [Historia Universal Moderna y Contemporánea 1, unidad 1, anexo 4](https://portalacademico.cch.unam.mx/materiales/al/cont/hist/univ/univ1/introduccionEstudio/docs/HU_U1_OA2_ANEXO4.pdf) (consultado el 28/10/2026) | Los tres niveles de la historia de Braudel (s04). El extracto no da páginas: para citarlo textual, cotejar con la edición |
| Fernand Braudel, «Histoire et sciences sociales: la longue durée», *Annales E.S.C.*, 13-4, 1958 (reimpreso en *Réseaux* 5-27, 1987, en [Persée](https://doi.org/10.3406/reso.1987.1320)); en castellano, «La larga duración», en *La historia y las ciencias sociales* | El nombre: *larga duración* (s04) |
| Carlos Contreras Carranza, reseña de *Historia de la corrupción en el Perú*, *Economía* (PUCP), vol. XXXVI, n.° 72, 2013, pp. 212–214 ([PDF](https://revistas.pucp.edu.pe/index.php/economia/article/download/7707/7953)) | Nació y se educó en Lima; murió «en los primeros días del año 2013», enfermo de cáncer; la edición en castellano fue «deliberadamente póstuma» por amenazas judiciales (C9, C29) |
| Quiroz, *Corrupt Circles* (2008), copia escaneada en [Internet Archive](https://archive.org/details/corruptcircleshi0000quir), buscada en su texto completo con el «buscar dentro» de Open Library: [esta búsqueda la encuentra](https://openlibrary.org/search/inside?q=%22Monica+Ricketts%22+%22Professional+Staff+Congress%22) («…continuous academic support; and the Professional Staff Congress- CUNY for research awards…», «…Monica Ricketts contributed immensely to bringing this project…», «My father, Alfonso Quiroz Muñoz, continued to inspire…»); [con «Sloan» no aparece](https://openlibrary.org/search/inside?q=%22Sloan%22+%22Professional+Staff+Congress%22), ni con «Kettering» ni con «Alfonsito» | Las líneas del hospital y de Alfonsito no estaban en 2008 (C2, C4) |
| Wikipedia, [Anexo: Presidentes del Perú](https://es.wikipedia.org/wiki/Anexo:Presidentes_del_Per%C3%BA) | Grafía y periodos de los gobernantes de la capa rápida de s03 |
| «Alfonso Quiroz: el hombre que estudió la corrupción del Perú», *El Comercio*, 2019, [reproducido por el IEP](https://iep.org.pe/noticias/alfonso-quiroz-el-hombre-que-estudio-la-corrupcion-del-peru/) (17/01/2019); testimonios de Mónica Ricketts y Felipe Portocarrero | Murió el 2 de enero de 2013, a los 56 años, «en pleno esfuerzo» por terminar la versión en español; el sarcoma de 2009; «sus hijos Daniela y Alfonso». Además, nadaba cada mañana («200 metros estilo mariposa»), de adulto también (C4, C29) |
| Carla López Medina, reseña de *Historia de la corrupción en el Perú*, *Histórica* (PUCP) XXXVII.1, p. 158 ([PDF](https://revistas.pucp.edu.pe/index.php/historica/article/download/7648/7898)) | La versión en español «alcanzó a ser revisada por el autor antes de su prematuro deceso, el 2 de enero de 2013» |
| Wilson Center, [página del libro *Corrupt Circles*](https://www.wilsoncenter.org/book/corrupt-circles-history-unbound-graft-peru) | Declaración de Jorge Peschiera contra el libro («false and defamatory») y la respuesta de Quiroz, que reconoce dos errores (C29) |
| Comisión de la Verdad y Reconciliación, *Informe Final*, tomo IV, sección tercera, «Historias regionales», cap. 1.5 «La región Lima Metropolitana», p. 400 ([PDF](https://www.cverdad.org.pe/ifinal/pdf/TOMO%20IV/SECCION%20TERCERA-Los%20Escenarios%20de%20la%20Violencia/Historias%20Regionales/1.5%20REGION%20LIMA%20METROPOLITANA.pdf), consultado el 30/10/2026) | Población estimada de Lima Metropolitana en 1956: 1'397,000 (cuadro tomado de INEI, 1996) (s02) |
| Silvia Pérez Ringuelet, «Entrevista al profesor Ruggiero Romano» (París, febrero de 1989), *Boletín de Historia Social Europea* 3, 1991, pp. 69–76 ([PDF](https://www.sociedadesprecapitalistas.fahce.unlp.edu.ar/article/download/n03a05/1611/2362), consultado el 31/10/2026) | Braudel y la VI Sección de la EPHE en París; la École como «polo de atracción» para los estudiosos de América Latina (s05) |
| *Anuario Colombiano de Historia Social y de la Cultura*, «Índice de autores», p. 299 ([PDF](https://revistas.unal.edu.co/index.php/achsc/article/download/18386/19295/59566), consultado el 31/10/2026) | Heraclio Bonilla, doctorado en Historia Económica por la Universidad de París, 1970 (s05) |
| José Luis Rénique, «Flores Galindo, Alberto C. (1949–1990)», *Encyclopedia of Latin American History and Culture* ([Encyclopedia.com](https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/flores-galindo-alberto-c-1949-1990), consultado el 31/10/2026) | Flores Galindo se formó en la École des Hautes Études en Sciences Sociales de París (s05) |
| Entrevista de Pedro Escribano a Marcos Cueto, *La República*, [reproducida por el IEP](https://iep.org.pe/noticias/la-corrupcion-ha-impedido-el-desarrollo-del-peru/) (14/05/2013); reseñas en [*Apuntes*](https://revistas.up.edu.pe/index.php/apuntes/article/download/699/710/710) (Universidad del Pacífico) y en el [*Anuario Colombiano de Historia Social y de la Cultura*](http://www.scielo.org.co/pdf/achsc/v41n2/v41n2a14.pdf) 41.2 (2014) | Revisadas para C29: llaman póstumo al libro, pero ninguna dice que lo fuera por decisión suya ni menciona amenazas |

## Animatic P3: ilustraciones de Higgsfield (29 de noviembre de 2026)

Pedido de Gerson: el Prólogo en el mismo mundo ilustrado del Ep. 3. 22 imágenes generadas con Higgsfield (`gpt_image_2_6`, calidad alta, 2 créditos cada una, 44 en total), con imágenes de la galería del Ep. 3 como referencia de estilo. Están en `public/videos/001-el-hombre/imagenes/higgsfield/` y en R2. Son ilustración genérica: ningún retrato de una persona real; las personas van en silueta sin cara. Se descartó la del nadador por pedido de Gerson.

- Fondos: estudio en Nueva York (2012), calle de Lima (años cincuenta), piscina de competencia, patio universitario (1974, carteles en blanco), paisaje andino, biblioteca de una casa limeña, París (1980), Manhattan (1980), mina de mercurio de Huancavelica (siglo XVIII).
- Objetos: pruebas de imprenta, libro moderno sin texto, escarpines de bebé, volantes mimeografiados, objetos de lujo de 1850, casetes VHS, riel de ferrocarril, barras de plata, frasco de mercurio, periódicos viejos.
- Siluetas: historiador moderno (Quiroz, sin cara) y marino del siglo XVIII (Ulloa).

Del Ep. 3 se reutilizan la galería (mar, islas, barco, mesa, archivo, vales, Estado, monedas, bono, saco de guano, folio) y sus siluetas (`videos/003-la-deuda-defraudada/fuentes.md`). Los títulos, fechas y nombres sobre los objetos los escribe Remotion.

**Medallón de Quiroz (29 de noviembre de 2026).** `medallon-quiroz-a.png` (camisa) y `medallon-quiroz-b.png` (saco, el que se usa): redibujos en el estilo de los medallones de la serie, hechos con Higgsfield a partir de una fotografía de Alfonso W. Quiroz que entregó Gerson (`fotografía_alfonsoquiroznorris.jpeg`, Quiroz con su perro en su estudio). Origen de la foto: es una foto pública de internet; el repositorio solo guarda el nombre del archivo y no su dirección, así que el enlace y el nombre del fotógrafo quedan por anotar cuando Gerson los tenga. **Decisión de Gerson, 2026-12-01:** el medallón se publica sin pedir permiso al fotógrafo, porque es un boceto redibujado con IA y no la foto. Riesgo: los derechos del fotógrafo sobre la imagen de origen siguen vigentes; si hubiera un reclamo, el medallón se reemplaza por la silueta sin rasgos de la serie. No es una fotografía: es una ilustración basada en ella, y así se presenta.

**La isla completa (29 de noviembre de 2026).** La isla de la galería del Ep. 3 venía cortada y no dejaba mover la cámara. Se generaron con Higgsfield (6 créditos, con esa isla como referencia de estilo) `isla-guano-completa.png` y `isla-guano-lejana.png`, recortadas con todos sus bordes, y `bg-mar-panoramico.png` (21:9, sin islas ni barcos), para componer el guano en planos con profundidad.

**Capas separadas (29 de noviembre de 2026).** Gerson pidió no recortar con máscaras una misma imagen (deformaba la mesa, los edificios). Con cada fondo como referencia, Higgsfield generó las piezas por separado (16 imágenes, 32 créditos): los lugares con el cielo transparente (Lima, el patio, la piscina, París, Manhattan, Huancavelica), las salas vacías y sus muebles aparte (la biblioteca y su mesa, el estudio de Nueva York y su escritorio), el auto de Lima y cuatro cielos anchos (Lima, atardecer de París, otoño sobre el río, los Andes). Están en `imagenes/higgsfield/capas/` y en R2. Se descartaron las nubes sueltas por su dibujo de caricatura.

**Libros y música continua (29 de noviembre de 2026).** Cinco portadas de libro generadas con Higgsfield (10 créditos), de frente y sin texto, para que cada libro real tenga la suya y su título se escriba grande sobre la etiqueta clara: el de Quiroz (IEP, 2013), *La deuda defraudada* (1987), *Banqueros en conflicto* (1989), el homenaje del ensayo de 2000 y la tesis de 1980 (`imagenes/higgsfield/libros/`, en R2). La música de cada escena (`musica/sNN-p6.mp3`) se arma con `musica_construir.py` a partir de pistas de la biblioteca del canal ya registradas; se quitaron los ambientes sintetizados «cuarto» y «ciudad», que sonaban a estática.

**El corte del mar de Braudel (P7, 1 de diciembre de 2026) · generado y descartado por Gerson el 2026-12-01.** Ya no se usa en el animatic (P8: vuelven las tres franjas del P6). `bg-mar-corte.png` (1344 × 752, 16:9): un corte lateral del Pacífico (cielo nublado, superficie picada, columna de agua, fondo de sedimentos y rocas), sin peces, barcos, personas ni texto. Generada con Higgsfield (`gpt_image_2_6`, calidad alta, **1,25 créditos**; trabajo `3a47d8d8-e56b-48c6-9c2d-765b462bb169`), con `bg-mar-panoramico.png` como referencia de estilo. Es ilustración genérica: la metáfora del mar en tres capas es la imagen de Braudel para las tres velocidades (superficie, corrientes, fondo; «La longue durée», *Annales*, 1958, ya citado arriba). El movimiento del agua lo hace Remotion (un filtro de desplazamiento por franja y partículas con semilla), no la imagen. Estado: en disco; **falta subirla a R2** (`npm run recursos:subir`: el permiso para subir se negó en la sesión del 1 de diciembre).

**Braudel con vida en sus tres franjas (P8, 1 de diciembre de 2026).** Vuelven las imágenes del P6: `bg-mar-panoramico.png`, la calle de Lima en capas (`capas/lima-calles.png` sobre `capas/cielo-lima.png`, las mismas de s02) y `bg-andes.png`. Lo nuevo:
- `mar-olas-bucle.mp4` (1678 × 720, 24 fps, 5,0 s, sin sonido): las olas del mar de la franja de arriba. Sale de un clip de Higgsfield, `minimax_hailuo` (variante `minimax-2.3`, 768p, 6 s, **6 créditos**; trabajo `90a35f95-e287-4b7f-89cc-fe03ea14f206`), hecho desde `bg-mar-panoramico.png` como primer cuadro (subida como medio `f0227d38-3942-45f9-9504-c9ba73baa4b2`): cámara fija, solo se mueven olas chicas y lejanas. El clip original está al lado (`mar-olas-original.mp4`). Se igualó la luz de cada cuadro a la media del clip (derivaba de 146 a 154 de 255) y se cerró en bucle fundiendo los últimos 21 cuadros con los primeros (la costura difiere 1,8 de 255, dentro de lo que cambia un cuadro normal: 1,3 de media y 2,1 de máximo). Ilustración genérica, sin personas ni barcos.
- Un primer intento (`minimax-2.3`, **6 créditos**, trabajo `8a6406a3-e9f5-4bfe-a9af-53322b382eb8`) se descartó sin usarlo: a los 1,5 s una ola gigante rompía contra la cámara y el color se iba al turquesa.
- En la calle cruzan los cargadores (`fig-mitayos.png`) y las mulas cargadas (`obj-mulas.png`) del Ep. 1 (`videos/005-la-plata-y-el-mercurio/fuentes.md`, Higgsfield, figuras genéricas sin rostro). Son figuras de época para «economía y sociedad»: no dicen que esa calle tuviera esa gente en una fecha dada.
- Nada más se generó. Total del P8: **12 créditos** (saldo 788,75 antes y 776,75 después, medidos con `balance`). **Falta subir a R2** los dos MP4 (`npm run recursos:subir`).

**Textos nuevos del gancho (P7).** `TODO LO QUE PRODUCÍA EL PAÍS (PBI)` · `3–4 %` · `DEL PBI · CADA AÑO, EN PROMEDIO` y, después, `EL PRESUPUESTO DEL ESTADO` · `3–4 DE CADA 10` · `SOLES QUE GASTABA EL ESTADO`, con la tira `QUIROZ · APÉNDICE, PP. 548–554`. Mismas fuentes que las filas de s00 de la tabla (cuadros A.4 y A.6, pp. 548 y 550; p. 554; epílogo, p. 532). Los «soles» siguen siendo la imagen de hoy para el presupuesto, como dice la fila de las diez monedas.

**Música del montaje actual, escena por escena (auditoría del Prólogo, 2026-12-08, arbitraje cambio 23).** Cada `musica/sNN-p6.mp3` se arma con `musica_construir.py` uniendo pistas de la biblioteca del canal (`musica/BIBLIOTECA.md`). Origen de cada una, según esa biblioteca:

| Escena | Pistas que la forman | Origen | Estado del origen |
|---|---|---|---|
| s00 | `001/s00-tajadas` | Suno de Gerson, plan Pro, 10-nov-2026 (`V01_mus01_ver03`) | demostrado contra el WAV (r = 1,000) |
| s01 | `000/s02-nadador` | familia C del Prólogo largo (pistas de `000-quiroz/musica/`) | **[VERIFICAR] sin origen anotado** |
| s02 | `001/s02-el-hombre`, `001/s02-nadador` | `s02-el-hombre`: Suno, `V01_mus02_ver02`; `s02-nadador`: sin maestro | `s02-nadador` **[VERIFICAR]** |
| s03 | `001/s03-pais-nuevo` | Suno, `V01_mus03_ver01_5` | demostrado (r = 1,000) |
| s04 | `001/s04-tres-velocidades`, `001/s04-capas` | Suno, capas `V01_mus-E01/E02/E03`; `s04-capas` sin maestro (parecido flojo) | `s04-capas` **[VERIFICAR]** |
| s05 | `001/s06-la-deuda`, `001/s06-puente` | `s06-la-deuda`: Suno, `V01_mus-G_ver01_3`; `s06-puente`: sin maestro | `s06-puente` **[VERIFICAR]** |
| s06 | `001/s05-aprender-a-medir` | Suno del Prólogo (familia B), sin maestro demostrado | **[VERIFICAR]** |
| s07 | `001/s00-tajadas`, `001/s06-la-deuda` | Suno (`V01_mus01_ver03`, `V01_mus-G_ver01_3`) | demostrado |
| s08 | `001/s04-tres-velocidades` | Suno, capas E01–E03 | demostrado |
| s09 | `001/s06-puente` | sin maestro | **[VERIFICAR]** |
| s10 | `001/s07-tema` (tema del canal provisional) | sin origen anotado en la biblioteca | **[VERIFICAR]** |

Las cuatro dudosas de verdad (sin WAV que las explique): `s02-nadador` (001 y 000), `s06-puente`, `s05-aprender-a-medir` y `s04-capas`; también el tema provisional `s07-tema`. Licencia de toda la familia B: plan Pro de Suno, **[VERIFICAR]** términos vigentes (fila de arriba). s07–s09 son provisionales hasta que Gerson las apruebe de oído.

**Ronda estética de Gerson (2026-12-08): puentes, París y Nueva York de 1980, el carrusel de s03, Lima del 2000.** Todo en `imagenes/higgsfield/v9/` y en R2. Generadas con Higgsfield (`gpt_image_2_6`, calidad alta) con las ilustraciones del episodio como referencia de estilo; son **recreaciones ilustradas, no fotografías ni documentos de época**. Licencia de uso de las salidas: plan de Higgsfield, **[VERIFICAR]** términos vigentes. Ninguna lleva texto legible; nadie muestra el rostro, salvo el medallón de Cueto (abajo). Se revisaron de cerca por coherencia («que no parezcan AI slop», Gerson): cuatro se corrigieron (multitud clonada, libros sin sentido en la escalinata, París sobre el mar, muelle fundido con una mesa).

| Archivo | Trabajo | Qué es |
|---|---|---|
| `puente-lima-piscina.png` | `54230ced-7d4b-486c-a441-c63c58ece29c` | s02: la calle de Lima se abre al malecón y la piscina |
| `puente-piscina-archivo.png` | `d28b1176-1bd8-4066-89bf-cebe21f9c352` | s02: de la piscina, por los vestuarios, a los estantes del archivo |
| `puente-biblioteca-mar.png` | `ae2bc474-0ffa-49b0-b3fc-b5915b2616cf` | s05: la biblioteca da a un balcón sobre el mar (recortado su marco derecho) |
| `puente-mar-mesa.png` | `14810838-3973-4674-8cf5-0553bb400ada` (reemplaza a `5f16057f…`) | s05: oficina de un puerto del Callao hacia 1850: el mar por la puerta, el escritorio a la derecha |
| `puente-paris-ny.png` | `27890c65-de8e-4c57-ae67-5a2c3975a786` (reemplaza a `ed2d6655…`) | s06: techos de París, un 747 sobre las nubes, Manhattan con las Torres Gemelas |
| `puente-paris-ny-cielo.png` | recorte de `puente-paris-ny.png` (`27890c65…`), hecho con un script en la sesión | s06: el cielo, las nubes y el 747 del puente, sin la segunda Torre Eiffel ni el segundo Manhattan; es el que se usa |
| `paris-1980.png` | `2c21273e-64e6-44fd-92b7-e4cfd759e3a3` | s06: París hacia 1980 (Torre Eiffel, Sacré-Cœur, columna Morris, un 2CV y un Renault 5) |
| `ny-1980.png` | `1cec16d5-3b7d-4642-a266-4b7257590275` | s06: Bajo Manhattan desde Nueva Jersey hacia 1980 (Torres Gemelas, taxis Checker) |
| `lima-2000.png` | `21640e70-9e3f-4f3a-b8e5-c4c16074a9a3` | s04: la misma calle de `lima-calles.png` con fachadas pintadas y autos de la Lima del 2000 |
| `lima-2000-transicion.mp4` | `298ad65f-6990-4dbf-a503-5bf314eca9ef` (`minimax_h3`, 10 s, de `lima-calles` a `lima-2000`) | s04: las fachadas cambian de color (franja «economía y sociedad · lento»); recodificado a 1920 px |
| `s03-columna-a.png` | `202b60df-10f7-4caa-add1-b26217b4c218` (edición de `53a8aa2d…`) | s03, de abajo arriba: postulantes de espaldas ante las listas de ingreso, una hacienda abierta a los campesinos (reforma agraria), una refinería con la bandera (nacionalización) |
| `s03-columna-b.png` | `0a841f17-90d7-4cda-b312-a28fd780ea76` (edición de `ffe3eeb7…`) | s03: oleoducto en el desierto, tanquetas en desfile, la casona de la oligarquía cerrada con cadena, el Palacio con la silueta sin rasgos de Velasco en el balcón |
| `medallon-cueto.png` | `9ce50d7d-c48d-4840-8320-17f861bc30a4` | s02: redibujo de una foto de Marcos Cueto (abajo) |

**Revisión de Gerson del 2026-12-09, punto 7: el carrusel de s03 recreado de fotos reales.** Las dos columnas `s03-columna-a/b.png`
«parecen AI slop» (Gerson) y dejan de usarse. Las reemplazan cinco tramos 16:9 en `imagenes/higgsfield/v10/` (y en R2), uno por
suceso (se generaron seis; la casona quedó fuera, ver su fila), generados el 2026-12-09 con Higgsfield (`gpt_image_2_6`, calidad alta, 4k, 16:9), con `v9/ny-1980.png` como referencia de
estilo y **fotos reales de la época como referencia de composición, vehículos, ropa y arquitectura**. Son **recreaciones ilustradas,
no fotografías ni documentos de época**. Licencia de uso de las salidas: plan de Higgsfield, **[VERIFICAR]** términos vigentes. Las
fotos de referencia no salen en pantalla; las licencias que figuran en Commons van anotadas por si alguna se usa después. Ninguna
imagen lleva texto legible ni rostros reconocibles; Velasco es una silueta sin rasgos (lección I2). Se revisaron de cerca contra
«Lo que delata a la IA» (`../ESTILO_VIDEO.md` §2) y se corrigieron tres editando la misma imagen. Bajadas a 2880 × 1620 y con el
borde de abajo difuminado (los cuatro de arriba), con la saturación a 0,85 para que el rojo de los afiches siga siendo el único
acento y las tanquetas sin su 40 % de arriba (repetía la reja del Palacio), por `diseno/s03_tramos.py`. La gente de las fotos de
referencia no se copia: en la recreación son figuras de espaldas, pequeñas o sin rasgos.

| Archivo | Trabajo | Qué es | Fotos de referencia |
|---|---|---|---|
| `s03-1-pucp.png` | `91cff19f-9128-4ca0-b45a-5393afdf795a` (edición de `f2cd619c…`: los peinados se repetían) | Postulantes de espaldas ante las listas de ingreso, 1974, en una universidad sin edificio reconocible: dónde se publicaron las listas de la PUCP en 1974 (¿Pando o el local del centro?) **[VERIFICAR]**, y por eso la imagen no lo afirma | No se halló foto libre del ingreso a la PUCP en los setenta (el repositorio PUCP cita una de 1983, *Postulantes al examen de admisión entrando a la Universidad*, que no se pudo abrir). Ropa de época tomada de [1971-07-13 – Inauguración del Monumento de los Próceres](https://commons.wikimedia.org/wiki/File:1971-07-13_-_Inauguraci%C3%B3n_del_Monumento_de_los_Pr%C3%B3ceres.png) (Lima, 1971) |
| `s03-2-casona.png` | `3bd7a528-1467-4481-9c7e-aded3982c2ac` | **No se usa** (segunda opinión, 2026-12-09): copiaba la fachada de la Casa de Osambela, un edificio real y reconocible, y mostrarla «cerrada» como la casona de la oligarquía afirma algo sin fuente. Sin generaciones nuevas, el carrusel se acortó a cinco tramos; sigue en R2 | [Casa de Osambela, fines del siglo XIX](https://commons.wikimedia.org/wiki/File:Casa_de_Osambela_late_19th_century.jpg) y [Plaza San Martín, 1970](https://commons.wikimedia.org/wiki/File:Plaza_San_Mart%C3%ADn_1970.jpg) (postal de Swiss-Foto, PD-Peru-photo) |
| `s03-3-reforma.png` | `ab6a714d-bff6-4822-ba3c-9f54c6d06eec` | Asamblea campesina ante una casa hacienda de la costa norte, hacia 1969–70: la entrega de las tierras a una cooperativa. Es una escena genérica inspirada en las fotos de La Huaca; la imagen no nombra la hacienda. Las fechas «1968-1970» y «1968-70» son las de los títulos de Commons, subidas por particulares en 2024 desde la colección del museo: la fecha exacta de la asamblea **[VERIFICAR]** | [Reunión de campesinos (agraria) 1968-1970](https://commons.wikimedia.org/wiki/File:Reuni%C3%B3n_de_campesinos_(agraria)_1968-1970.jpg) y [Reunión de cooperativa agraria de la Huaca 1968-70](https://commons.wikimedia.org/wiki/File:Reuni%C3%B3n_de_cooperativa_agraria_de_la_Huaca_1968-70.jpg) (La Huaca, Piura; CC BY-SA 4.0; colección del Museo Polivalente Elba Aranda de Sarango) |
| `s03-4-talara.png` | `bf30d719-e0cc-4477-819c-734e7e91c978` (edición de `b121f233…`: un arco con dos discos sin sentido sobre la puerta) | Soldados entran a la refinería de La Brea y Pariñas, 9 de octubre de 1968 | [Toma de La Brea y Pariñas, 9 de octubre de 1968](https://commons.wikimedia.org/wiki/File:Toma_de_La_Brea_y_Pari%C3%B1as,_9_de_octubre_de_1968.jpg) (archivo del diario *UNO*, autor desconocido, PD-Peru-anonymous) |
| `s03-5-tanquetas.png` | `d326fc9a-92e7-40d2-b6b0-e7aedb91d2f2` (edición de `1336a32b…`: tres blindados clonados con un emblema inventado) | Blindados ante las rejas de Palacio la mañana del 3 de octubre de 1968: un blindado de seis ruedas tipo M8, un tanque ligero tipo AMX-13, un jeep. Los tipos de vehículo son una elección del dibujo: qué blindados usó el ejército esa madrugada **[VERIFICAR]**; la foto muestra blindados de ruedas | [Golpe estado 68 (Perù) 2](https://commons.wikimedia.org/wiki/File:Golpe_estado_68_(Per%C3%B9)_2.jpg) (tanquetas entrando a Palacio) y [Golpe estado 68 (Perù) 1](https://commons.wikimedia.org/wiki/File:Golpe_estado_68_(Per%C3%B9)_1.jpg) (un soldado cierra las rejas); «Nando M . G», Flickr, CC BY 2.0. El primer intento (`aa5a9202…`) falló en Higgsfield sin imagen |
| `s03-6-palacio.png` | `a488f41b-9bb8-40c7-800c-a6d9d552bdf7` | La fachada de 1938 del Palacio de Gobierno con la silueta sin rasgos de Velasco en el balcón | [Palacio de Gobierno.JPG](https://commons.wikimedia.org/wiki/File:Palacio_de_Gobierno.JPG) (Manuel González Olaechea, 2007, CC BY-SA 3.0); no se halló una foto libre de la fachada hacia 1970 |

**v15 (Gerson, 2026-12-13): el carrusel de s03 con fotos reales, sin ilustraciones.** «Todas las imágenes parecen imágenes genéricas
hechas con inteligencia artificial… Usar imágenes que existan. No importa si tienen derechos de autor, porque es una representación
y una recreación y se usa por menos de 3 segundos.» Las cinco recreaciones de arriba (y el cuadro intermedio
`v13/cuadro-s03-hacienda-pucp.png`) salen del video. **Regla rota a sabiendas: §1.1·3 (imágenes con licencia clara)**: por decisión
de Gerson se usan fotos cuya licencia es dudosa o que tienen derechos (la de *Caretas*), como cita breve de una recreación; quedan
anotados autor y origen de cada una. Descargadas el 2026-12-13 con su permiso; originales en `imagenes/fotos/originales/` (R2);
pasadas al sepia del canal y unidas con costuras por `diseno/fotos_s03.py` (salida `imagenes/fotos/s03-*.png`).

| Archivo | Qué muestra (según su fuente) | Origen y licencia |
|---|---|---|
| `s03-junta-1968.png` | La junta militar desfila en la Plaza de Armas de Lima, «días posteriores al golpe» de 1968 | [Junta Militar de 1968](https://commons.wikimedia.org/wiki/File:Junta_Militar_de_1968.jpg) (Luis E. Fidhel G., tomada de elestimulo.com; CC BY-SA 4.0 en Commons, **dudosa**) |
| `s03-en-contra.png` | Un manifestante se cubre del chorro de agua en una calle de Lima, 1968 (sin pie en la fuente) | Revista *Caretas*, «Proyecto 75: 1968, el año del golpe» ([caretas.pe/?p=741817](https://caretas.pe/?p=741817)), sin crédito. **© Caretas** |
| `s03-velasco-1969.png` | Velasco lee el discurso de la ley de Reforma Agraria, 1969 | [Juan Velasco Alvarado (Reforma Agraria)](https://commons.wikimedia.org/wiki/File:Juan_Velasco_Alvarado_(Reforma_Agraria).jpg) (subida de Flickr por «Nando M . G»; CC BY 2.0, **dudosa**: es una foto de prensa ajena) |
| `s03-reforma-la-huaca.png` | Asamblea de campesinos de la cooperativa agraria La Huaca (Piura), 1968–70 | [Reunión de campesinos (agraria) 1968-1970](https://commons.wikimedia.org/wiki/File:Reuni%C3%B3n_de_campesinos_(agraria)_1968-1970.jpg) (Richi7070, foto de una copia del Museo Polivalente Elba Aranda de Sarango; CC BY-SA 4.0) |
| `s03-brea-parinas-1968.png` | Soldados en la puerta de la International Petroleum (Esso) en Talara, toma de La Brea y Pariñas, 9 de octubre de 1968 | [Toma de La Brea y Pariñas, 9 de octubre de 1968](https://commons.wikimedia.org/wiki/File:Toma_de_La_Brea_y_Pari%C3%B1as,_9_de_octubre_de_1968.jpg) (archivo del diario *UNO*, autor desconocido; dominio público según Commons, **dudoso**; descargada a 960 px) |

**v16 (Gerson, 2026-12-13): las cinco fotos, redibujadas en el estilo del canal.** «Quiero rehacer esas imágenes con nuestro estilo
de IA, recolorear.» Cada foto de arriba se redibujó con fal `fal-ai/nano-banana/edit` (≈ $0,04 por imagen), con la foto como
entrada, un cuadro del canal (`v10/s03-3-reforma.png`) como referencia de estilo y la orden de conservar la composición, la gente y
los letreros. Se cotejó cada salida con su foto: misma escena, mismos letreros («INTERNATIONAL», «ESSO», «NO FUME», «APTL PARADERO»,
«AGRARIA DE HUACA LTDA. BIENVENIDA A CAMPESINOS»), sin texto ni personas inventadas. Las fuentes y licencias siguen siendo las de la
tabla (son obras derivadas de esas fotos). Salidas en `imagenes/fotos/redibujadas/` (R2): `junta-1968.png`, `caretas-golpe.png`
(la primera vez fal la rechazó por su filtro, sin cobro; pasó en el segundo intento con una descripción literal de la escena),
`velasco-1969.png`, `reforma-la-huaca.png`, `brea-parinas-1968.png`. Gasto del segmento: 8 imágenes cobradas en dos rondas (4 + 4),
≈ $0,32 (tope que puso Gerson: $1). `diseno/fotos_s03.py` las une con las mismas costuras (con `--originales` vuelve a las fotos en sepia de v15).

**v17 (Gerson, 2026-12-13): la Católica abre el carrusel y la junta lo cierra, con la bandera detrás.** «Hasta el segundo 5 se tiene
que mostrar una fachada del campus de la Universidad Católica de esa época… readaptada a nuestro estilo… la imagen de los militares
en la plaza, dejarla para el final… Si le puedes poner un rojo, blanco, rojo de fondo, así medio difuminado.»

| Archivo | Qué muestra | Origen y licencia |
|---|---|---|
| `s03-pucp-plaza-francia.png` (de `redibujadas/pucp-plaza-francia.png`) | Recreación dibujada de la fachada del antiguo local de la Universidad Católica en la Plaza Francia (La Recoleta, centro de Lima), con estudiantes de los setenta. Hecha con fal nano-banana/edit a partir de dos fotos del Archivo de la Universidad (abajo); la composición y los estudiantes son del dibujo | [Sarah Hamann y sus compañeros de la doctoral de Historia en la Plaza Francia](https://repositorio.pucp.edu.pe/items/0fe19727-4ff5-46d3-9bd6-f42541061ae0), 1954 (`originales/pucp-plaza-francia-1954.jpg`), y [Marcha de protesta durante la celebración de los 50 años de la Universidad](https://repositorio.pucp.edu.pe/items/a72bbd0a-fb57-4c20-8bb2-13336185b557), 1967 (`originales/pucp-plaza-francia-1967.jpg`): Proyecto Recuperación de Memoria Visual Centenario PUCP, CC BY-NC-SA 2.5 PE (**no comercial**: choca con §1.1·3 si el canal se monetiza; Gerson aceptó el uso como recreación) |
| `s03-junta-1968.png` (de `redibujadas/junta-1968-bandera.png`) | La junta de arriba, con la plaza teñida de rojo-blanco-rojo y desenfocada detrás de los militares (`diseno/junta_bandera.py`; máscara de fal birefnet, < $0,01) | La misma foto de la junta (tabla de v15) |

**Dónde estudiaba un cachimbo de Letras en 1974 [VERIFICAR]:** según el testimonio de Juan Fernando Vega (textos.pucp.edu.pe), en 1971 Letras
todavía funcionaba en la Plaza Francia y Ciencias ya estaba en Pando; no se halló la fecha del traslado de Letras. Si en 1974 ya estaba
en Pando, la fachada correcta sería otra. Gasto de v17: 2 imágenes de nano-banana (se eligió la primera) + la máscara ≈ $0,08; el segmento
suma ≈ $0,40 de $1.

No hay foto libre del ingreso a la PUCP en los setenta (Commons no tiene ninguna anterior al 2000; el repositorio de la PUCP no respondía,
error 503): la ficha `PUCP · INGRESO 1974` va sobre la foto de la junta, que es el contexto de la frase siguiente.

Las fechas de los sucesos: el golpe, 3 de octubre de 1968 (Wikipedia, «1968 Peruvian coup d'état»); la toma de La Brea y Pariñas
por la Primera Región Militar, 9 de octubre de 1968 (Wikipedia, «Expropriation of La Brea y Pariñas»); la ley de reforma agraria
(D. L. 17716), 24 de junio de 1969 (Wikipedia, «Peruvian Agrarian Reform»). Consultadas el 2026-12-09; fuente general, como las
fechas de Velasco de la fila de s03 de arriba; además, las fotos de Commons llevan esas fechas en su título («Toma de La
Brea y Pariñas, 9 de octubre de 1968»; «Golpe estado 68», con el pie «Tanquetas del Ejército peruano, ingresando al Palacio
del Gobierno»). Ningún rótulo nuevo las pone en pantalla, pero la imagen las afirma: por eso van aquí.

**Medallón de Marcos Cueto.** Redibujo con Higgsfield, en el estilo de `medallon-quiroz-b.png`, de la foto *Marcos Cueto ICHST 2025 MRD.jpg* de **Mike Dickison**, licencia **CC BY 4.0**, vía Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Marcos_Cueto_ICHST_2025_MRD.jpg). Crédito: «Foto: Mike Dickison, CC BY 4.0, vía Wikimedia Commons», que va en la descripción del video. La licencia permite obras derivadas con atribución. Se cotejó con la foto: el pelo, la barba, la bufanda y la sonrisa coinciden, y el rostro sale algo más delgado. Es una ilustración basada en la foto, no la foto.

**Revisión de Gerson del 2026-12-09, puntos 1 y 3–6: Lima de 1956, los tres puentes a la piscina y el archivo.** Todo en
`imagenes/higgsfield/v10/` y en R2. Generadas con Higgsfield (`gpt_image_2_6`, calidad alta, 2K) desde **fotos reales** como
referencia de composición, arquitectura, vehículos y ropa, y con las ilustraciones del episodio como referencia de estilo
(`capas/lima-calles.png` y `capas/piscina-recinto.png`, aplanadas con `capas/cielo-lima.png`). Son **recreaciones ilustradas,
no fotografías ni documentos de época**. Licencia de uso de las salidas: plan de Higgsfield, **[VERIFICAR]** términos vigentes.
Ninguna lleva texto legible ni rostro. Los tres puentes de Lima a la piscina son un **tránsito ilustrado**, sin rótulo de lugar: no afirman dónde quedaba la piscina (no lo sabemos). Se revisaron con recortes a resolución completa contra «Lo que delata a la IA»
(`../ESTILO_VIDEO.md` §2); dos se corrigieron con edición sobre la misma imagen.

| Archivo | Trabajo | Fotos de referencia | Qué es |
|---|---|---|---|
| `lima-1956.png` | `d8912282-1e08-4a55-a85b-64f54ea9677b` (edición de `1e0eead4-ea07-4207-8867-54fca28404a9`: la placa del pedestal y los toldos tenían letras falsas; quedan lisos) | *Plaza San Martín, c. 1951* (autor desconocido, PD-Peru-photo, vía Commons: https://commons.wikimedia.org/wiki/File:Plaza_San_Mart%C3%ADn,_c._1951.png) | s02: la Plaza San Martín **hacia 1956** desde lo alto, como la foto (la foto es de c. 1951; el tranvía, los autos y la ropa valen para 1956: los tranvías de Lima corrieron hasta 1965): el monumento, el edificio del cine Metro con su torre, los portales, un tranvía crema y verde con su trole, autos de 1948–1955 y gente con sombrero y faldas a media pierna, cada figura distinta |
| `puente-lima-avenida.png` | `ac3387a6-2fcd-4de6-bd8a-a9eead052deb` | la misma foto y `lima-1956.png` | s02, puente 1: los portales de la plaza siguen en una avenida con palmeras, rieles y tranvía, autos y un ómnibus de los años cincuenta |
| `puente-miraflores.png` | `a751a500-a266-4920-ae91-b030d7533c1b` | `lima-1956.png` y `piscina-recinto.png` | s02, puente 2: una calle de casas de Miraflores de los años cuarenta y cincuenta que termina en el malecón y el mar |
| `puente-costa-verde.png` | `6d785a89-f545-4275-9956-0eb900058f4f` | `piscina-recinto.png` y `lima-1956.png` | s02, puente 3: el acantilado de la Costa Verde, la playa de piedras y la tribuna de la piscina, que sigue en `piscina-recinto.png` |
| `puente-piscina-archivo.png` (v10; reemplaza al de v9) | `73fc3d27-a0b1-40a6-be61-416d1faf7184` (edición de `5c743382-c835-43c0-bb01-bd39397152e6`, que repetía la sala entera junto a la sala: su tercio derecho queda en el estante de rejilla) | `piscina-recinto.png` y `archivo-lima.png` | s02: el borde de la piscina, una puerta y un pasillo de baldosas, y el estante de rejilla con que empieza la sala; bordes fundidos con el mismo perfil del puente de v9 |
| `archivo-lima.png` | `bbed5f74-1ae1-422b-b497-bf481e332699` (edición de `e0af908c-ba5c-4e9e-b7cf-2998e2fc5f15`: los legajos estaban atados con moños de regalo y la pared del fondo tenía un escudo con letras inventadas y retratos con rostros inventados; quedan nudos planos, un mapa del Perú sin letras y un reloj sin números) | *N° 39. Lima. Sala de lectura de la Biblioteca Nacional* y *N° 40. Lima. Sala de los libros BN* (Commons, categoría «Gran Biblioteca Pública de Lima»: https://commons.wikimedia.org/wiki/File:N%C2%B0_39._Lima._Sala_de_lectura_de_la_Biblioteca_Nacional.png y https://commons.wikimedia.org/wiki/File:N%C2%B0_40._Lima._Sala_de_los_libros_BN.png; fecha y licencia **[VERIFICAR]** en su página, solo se usaron como referencia) | s02, el fondo de Cueto y «inagotable»: **una sala de archivo creíble de la época**, compuesta con las fotos de la Biblioteca Nacional como referencia de arquitectura (no dice ni muestra que sea la Biblioteca Nacional: el guion dice «los archivos»), con estantes de rejilla, volúmenes y legajos, mesas largas, ventanas altas con la luz gris de Lima y, en la mesa de adelante, un volumen manuscrito abierto, un lápiz y fichas. Reemplaza a `fondo-archivo.png` del Ep. 3 (que «parecía AI slop») |

Los tres puentes de Lima se solapan 960 px con su vecino y llevan un borde transparente gradual (smoothstep) de 260 px pegado al
borde del vecino; el de la Costa Verde, además, se vuelve transparente antes de su propia tribuna, para que quede solo la de la
piscina. Hecho con un script en la sesión sobre el PNG generado.
**v11 (2026-12-12): las costuras.** `v11/puente-*.png` son los mismos cuatro PNG de v10, con el mismo RGB, sin generar nada.
Solo cambia el alfa: en vez de la rampa de ~960 px, cada borde se corta por la costura de menor diferencia y menor detalle
entre el puente y lo que tiene debajo, buscada con programación dinámica y con un borde suave de 36 px (110 px contra la piscina;
30 px contra Lima, pegada al borde de la foto). El de la piscina al archivo lleva además horneada la rampa de luz del nivel 0,8
al 0,62. Hecho con `diseno/costuras_s02.py` y subido a R2. Recreaciones ilustradas; licencia de la herramienta **[VERIFICAR]**,
como las de v10.

Con el mismo método (solo el alfa, sin generar): `v11/s03-3-reforma`, `s03-4-talara`, `s03-5-tanquetas` y `s03-6-palacio`
(`diseno/costuras_s03.py`), y `v11/puente-biblioteca-mar` y `puente-mar-mesa` (`diseno/costuras_s05_s06.py`), que vienen de los
PNG de v10 y v9 registrados arriba.

**v12 (2026-12-12): retoques en fal.ai, aprobados por Gerson.** Los insumos son imágenes propias de este episodio: los montajes de
los puentes v11 y de la piscina, generados antes en Higgsfield. Los retoques se pidieron con la cuenta fal.ai de Gerson y valen
los términos de uso de cada modelo para salidas generadas: `nano-banana/edit` (Google) y `bria/expand`. Bria declara haber
entrenado solo con datos con licencia comercial. [VERIFICAR] los términos comerciales vigentes de nano-banana en fal.ai. Los
archivos son `fal/costa-verde-retoque.png`, `fal/piscina-expand.png` y `fal/biblioteca-mar-retoque.png`. De ellos salen, por
script, `v12/puente-costa-verde.png`, `v12/piscina-recinto-ext.png` y `v12/puente-biblioteca-mar.png`.

`capas/lima-calles.png` no se toca: la sigue usando s04 (la otra conversación).

**Retratos que no se pudieron conseguir (2026-12-08).** No hay foto libre de **Félix Denegri Luna** (1919–1998, según Wikidata), **Herbert S. Klein** ni **Franklin Pease**. La única de **Fernand Braudel** en Commons (Jerry Bauer, 1988, solapa de un libro, 434 × 563 px) tiene un pedido de borrado. Siguen como silueta sin rasgos (lección I2) hasta que Gerson dé una foto para redibujar.

**Segunda opinión antes del render de revisión (2026-12-08).** Decisiones tomadas con cuadros fijos antes y después, por encargo de Gerson:

| Consulta | Decisión | Motivo |
|---|---|---|
| Medallón de Cueto | Se queda | Se lo reconoce (pelo, barba, bufanda, sonrisa); a 260 px el rostro algo más delgado no se nota, y una silueta le quitaría el único rostro real de la escena además de Quiroz |
| Puente París → Nueva York (s06) | Se ajusta: `puente-paris-ny-cielo.png` | El puente original repetía la Torre Eiffel junto a la de `paris-1980` y las Torres Gemelas junto a las de `ny-1980`. El nuevo es un recorte del mismo original (x 575–1625, y 330–766 de 2688 × 1152, ampliado a 2600 × 1080, bordes fundidos): quedan el cielo, las nubes y el 747. Sin generación nueva; misma licencia que el original. Queda algo blando por la ampliación (2,5 ×); se ve solo durante el paneo de 2,4 s. Además, el medallón de Quiroz entra cuando la cámara ya llegó (antes aparecía en pleno paneo) |
| s03, cinco piezas con texto | Se recorta a cuatro | La tira «GOBIERNO MILITAR · 1968–1980» sale 0,2 s antes del primer afiche (queda 5,5 s en pantalla); después conviven la ficha de Velasco y los tres afiches |
| s04, clip de Lima | `ritmo` 0,5 | A velocidad normal casi todo el color cambiaba en 2 s, contra el rótulo «lento». A la mitad, el cambio ocupa la frase «la economía y la sociedad, a un paso más lento» (21,6–24,4 s). El clip corre a 12 cuadros por segundo efectivos |
| s07, la cita del prefacio | 8,6 s | Entra 0,25 s antes y sale 0,3 s después; la ficha «1995» entra 0,3 s después de su palabra. El validador ya no avisa |
| `[VERIFICAR]` de licencias y música | Sin tocar | No bloquean un render de revisión; siguen pendientes para la publicación |


**s04, la calle de Lima en un minuto (revisión de Gerson del 2026-12-09, punto 8).** **Provisional:** Gerson eligió como modelo de video Happy Wan (`happy_wan`, 2026-12-09). Este clip se hizo con Seedance 2.5 antes de que llegara esa decisión, y queda pendiente de rehacer con Happy Wan desde los mismos cinco cuadros clave. Tiene dos defectos: figuras translúcidas durante algo más de un segundo hacia el 6–7 s, y un ómnibus que tapa en primer plano el paso de 1980 a 1992 hacia el 35 s. La franja «economía y sociedad · lento» es un solo clip de 56,5 s, `imagenes/higgsfield/s04/lima-1955-2000.mp4`, y está en R2. Es la misma calle de `capas/lima-calles.png`, con la cámara quieta, en cinco estados: hacia 1955, 1968, 1980, 1992 y 2000. Es una **recreación ilustrada, no una fotografía ni un documento de época**. Ningún estado reproduce una cuadra precisa: es una calle del Centro de Lima con la Catedral al fondo. Licencia de uso de las salidas: plan de Higgsfield, **[VERIFICAR]** términos vigentes. No hay texto legible: la primera versión del estado de 1992 traía letras inventadas en la combi y se corrigió con una edición sobre la misma imagen.

| Archivo | Trabajo | Qué es |
|---|---|---|
| `s04/lima-1955.png` | `8331bc21-6511-4d49-bc68-e3374c224599` (`gpt_image_2_6`, edición de `lima-calles.png` sobre `cielo-lima.png`) | Tranvía crema y verde con su cable, sedanes americanos de fines de los 40 y comienzos de los 50, gente con sombrero |
| `s04/lima-1968.png` | `22dad571-1b8a-4123-a849-7de0e62fad21` (ídem) | Sin tranvía (dejó de circular en octubre de 1965), rieles bajo el asfalto, un Volkswagen escarabajo, un sedán con aletas, un micro de dos colores, postes y cables |
| `s04/lima-1980.png` | `f9c9acfd-f573-4295-b590-7a84b2cb4937` (ídem) | Sedanes japoneses de los 70, un escarabajo, un ómnibus viejo; fachadas desteñidas y las primeras cortinas metálicas |
| `s04/lima-1992.png` | `54e942ec-ee16-4b43-a9c8-77b5a6b8b2b1` (edición de `58f6c7f3…`, sin las letras inventadas) | La crisis: fachadas sucias y descascaradas, cortinas metálicas, ambulantes con toldos azules, una combi, un escarabajo y un Tico taxi |
| (2000) | `v9/lima-2000.png` (`21640e70…`, ya anotada arriba) | Fachadas pintadas, un auto chico rojo, una camioneta rural; sin ambulantes |
| `s04/lima-1955-2000.mp4` | Clips de Higgsfield (`seedance_2_5`, 14 s, 1080p, sin audio, cuadro inicial y final): `3182a035-4cfd-4798-b09c-580c1eeb1456` (1955→1968), `21e29c19-c85a-43f5-92bf-6708617a5295` (1968→1980), `4460314e-e681-42c0-93fa-0427f6191304` (1980→1992) y `24d333f2-7e59-42c2-abd7-89731e5a1004` (1992→2000) | Unidos con ffmpeg: fundido de 0,5 s en cada unión, entre cuadros casi idénticos; ralentizados ×1,035 hasta 56 s, más 0,5 s del último cuadro; saturación ×0,86 en todo el clip; 1920 × 1080, 24 cps, crf 22 |

Se descartó una segunda versión del primer clip (`2bd13570-b487-490e-897c-415d324fe552`), porque su disolvencia caía sobre el tranvía, en el centro del cuadro.

Fotos de referencia, consultadas el 2026-12-09 para la época, los vehículos y la ropa (no se copia ninguna):
- Gestión, «Así ha cambiado el histórico Jirón de la Unión a través de los años» (27-1-2021): fotos de 1913 (tranvía), 1962, 1971, 1982, 1985 («cuando aún transitaban autos»), 1999 y 2002–2004 (ambulantes). https://gestion.pe/peru/fotos-asi-ha-cambiado-el-historico-jiron-de-la-union-a-traves-de-los-anos-centro-de-lima-nndc-noticia/
- El Comercio, «Tranvías de Lima: historia, fotos e impacto 61 años después de su último viaje»: fotos de 1955 (La Colmena), 1961, 1964 y 1965. Cita la nota del 19 de octubre de 1965: «No volverán a circular más los tranvías en Lima»; después se cubrieron los rieles con asfalto. https://elcomercio.pe/archivo-elcomercio/tranvias-de-lima-historia-fotos-e-impacto-61-anos-despues-de-su-ultimo-viaje-nnsp-noticia/
- RPP, «Jirón de la Unión, entre la nostalgia de su pasado y su caótico presente»: el tránsito de vehículos antes de 1980. https://rpp.pe/cultura/mas-cultura/aniversario-de-lima-jiron-de-la-union-y-el-pasado-y-presente-de-esta-importante-via-noticia-1527761
- Líbero, «¿Qué pasó con los famosos ticos…?» (26-5-2024): el Tico amarillo como taxi de los noventa y los dos mil. https://libero.pe/autos/2024/05/26/paso-famosos-ticos-fueron-boom-en-decada-90-2000-1621375

Ninguna de esas páginas describe el color de las fachadas. Las fachadas pintadas del 2000 y la salida de los ambulantes vienen del cuadro ya aprobado (`lima-2000.png`); **[VERIFICAR]** con una foto fechada del Centro hacia 2000 antes de publicar.

**El video del estudio de Quiroz (s01, 0:26–0:51; revisión de Gerson del 2026-12-09, punto 2).** Todo en `imagenes/higgsfield/v10/` y en R2. Es una **recreación ilustrada**: no hay fotografía ni registro de esa noche. Lo que sí tiene fuente es lo que cuenta la voz (corrigió las pruebas de la traducción hasta el final; murió el 2 de enero de 2013; filas de s01 arriba). El estudio, la manta, la lámpara, la ventana y la vista son puesta en escena nuestra, en el estilo del canal. Quiroz aparece de espaldas y **nunca se le ve el rostro**. El reflejo de su cara en el vidrio, que pedía el punto 2, se generó a partir de `medallon-quiroz-b.png` y **Gerson lo quitó el mismo 2026-12-09** porque el rostro no mantenía la consistencia del personaje: el vidrio queda limpio. Licencia de uso de las salidas: plan de Higgsfield, **[VERIFICAR]** términos vigentes (la misma fila de arriba).

| Archivo | Trabajo de Higgsfield | Modelo | Qué es |
|---|---|---|---|
| `estudio-k1-escritorio.png` | `e7b394ed-64a8-4f17-95a8-6b9f0f8be5d2` | `gpt_image_2_6`, calidad alta, 2K | Cuadro clave 1: el escritorio de noche, él de espaldas en tres cuartos, con la manta y el lápiz rojo. Referencias de estilo: `capas/estudio-sala.png` y `capas/estudio-escritorio.png` (el estudio que ya tenía el Prólogo) |
| `estudio-k2-mira.png` | `aa399335-3670-4c3a-a7d2-ee0de7e10d42` | `seedream_5_5`, edición sobre el cuadro 1 | Cuadro clave 2: lo mismo, con la cabeza alzada hacia la ventana |
| `estudio-k3-ventana.png` | `8ed19eeb-71e5-47af-8956-783d45c26d5f` | `seedream_5_5`, edición | Cuadro clave 3: la ventana, la ciudad a oscuras, estrellas y la primera franja del amanecer a la derecha. Sale de `f95da04d-54cd-4c8c-a503-d8eeaeed6cc6` (`gpt_image_2_6`) y de su edición `703cd46d-7811-4aa2-aebd-bc215026ee26`, que llevaban el reflejo; esta edición lo quita |
| `estudio-k4-amanecer.png` | `cc194314-0ab7-4959-8036-de46f95ae7ad` | `seedream_5_5`, edición | Cuadro clave 4: la misma ventana con el amanecer más avanzado. Sale de `7a4deb8c-7ffe-4ff8-aeaf-2ff076329ad7` (con reflejo); esta edición lo quita |
| `estudio-clip1-escritorio.mp4` | `b10183ce-8b1b-4aac-87bd-f08d1e136ea1` | Happy Wan, 14 s, 1080p, sin audio; cuadro inicial 1 y final 2 | Corrige las pruebas, pasa una hoja a la pila y, al final, levanta la cabeza hacia la ventana. Cámara quieta |
| `estudio-clip2-ventana.mp4` | `1bb143f7-5baf-4cb4-b51c-a77e295f6748` | Happy Wan, 5 s, 1080p, sin audio; solo cuadro inicial (el 2) | La cámara va del escritorio a la ventana. Sin cuadro final: con cuadro final impuesto (trabajos `e2efea5b…` y `495d1cd7…`, descartados) el modelo fundía dos vistas de la ciudad |
| `estudio-clip3-amanecer.mp4` | `95beb49d-078b-48ef-a20a-7fc223b8494d` | Happy Wan, 6 s, 1080p, sin audio; cuadro inicial 3 y final 4 | La ventana quieta; el amanecer gana el cielo desde la derecha y las estrellas quedan a la izquierda |
| `estudio-clip-puente.mp4` | fal `01a27193-59d3-7301-a3ee-cd7ffc32f022` (2026-12-13) | Happy Wan (`alibaba/happy-wan/image-to-video`), 4 s, 720p, sin audio; cuadro inicial = último del clip 2, cuadro final = primero del clip 3; $0,40 | v21: reemplaza el fundido de 1 s entre el acercamiento y el amanecer (Gerson: «un cambio de plano un poco brusco hacia la ventana»). La cámara se abre a la ventana entera mientras aclara; a mitad de camino el modelo funde las dos vistas de la ciudad (~0,6 s a 1,6×) |
| `estudio-quiroz.mp4` | — (hecho en la sesión) | `videos/001-el-hombre/estudio_video.py` (ffmpeg) | Los tres clips unidos (25,2 s, 24 cuadros/s): 1 y 2 encadenados, fundido de 1 s al 3, que va a 0,85 de su velocidad; grado de color medido (negro → tinta `#1c1b19`, blanco → papel `#ede4d3`, saturación ×0,9, grano). Es lo que lee la capa `video` de s01 |

El modelo de video lo indicó Gerson el 2026-12-09 (Happy Wan). Referencias: no se usó ninguna fotografía como entrada ni como modelo de composición. Se consultaron, sin provecho para la imagen, la ficha de Quiroz en el Wilson Center (https://wilsoncenter.org/person/alfonso-w-quiroz) y la nota de *El Comercio* reproducida por el IEP (ya citada arriba; cuenta que en las fotos de familia aparece «entre pilas de libros y papeles»). La única referencia visual fue el estudio que el Prólogo ya tenía (`capas/estudio-sala.png`, `capas/estudio-escritorio.png`), para que sea el mismo cuarto. La vista de Manhattan con el Empire State y el Chrysler es genérica de la ciudad, no la vista real de su casa, que no conocemos: **no se afirma dónde vivía**. Las estrellas sobre Manhattan son licencia de la ilustración (pedido de Gerson), no un dato.

**s05 cuadro a cuadro (v14, 2026-12-12; pedido de Gerson y gasto aprobado: «Sí, con tus tres»).** Todo en `imagenes/higgsfield/v14/` y en R2. Son **recreaciones ilustradas**, generadas con la cuenta fal.ai de Gerson (`fal-ai/nano-banana/edit`, 1344 × 768, ampliadas a 1920 × 1080), cada una como edición de la anterior para que sea el mismo lugar. Licencia: los términos de uso de nano-banana en fal.ai para salidas generadas, **[VERIFICAR]** los comerciales vigentes (la misma fila de v12). Entrada de la primera: `ref-biblioteca.jpg`, montaje de `capas/biblioteca-sala.png` con `capas/biblioteca-mesa.png` (imágenes propias del episodio). Gasto de la ronda: 13 imágenes, ≈ 0,52 USD.

- La puerta (`s05-01-pasillo`, `s05-02-puerta`, `s05-03-sala`): un hombre mayor de espaldas mira por la puerta entreabierta a un joven que estudia. Es puesta en escena: no hay registro de cómo se conocieron Denegri y Quiroz. El hombre **no es un retrato de Denegri** (no hay foto libre, ver arriba) y al joven **nunca se le ve la cara**. El cartel «1980» lo pidió Gerson; fecha la escena por la tesis (1980), no el día del encuentro.
- El libro (`s05-04` a `s05-11`): un libro abierto con grabados inventados (las islas del guano, un salón de lujos, un libro de cuentas) y la tesis escrita a máquina. La tesis real es *La consolidación de la deuda interna peruana, 1850–1858* (tesis de bachiller, PUCP, 1980; Prólogo, pp. 17 y 19, fila de s06 arriba).
- **Torrico** (`s05-07`, `s05-08`, `s05-09`): un general que sella solicitudes, alegre. **No es una reproducción** del grabado de 1855 sino una caricatura nueva inspirada en la descripción que da Quiroz (p. 159, fig. 3): «Ministro Juan Crisóstomo Torrico, 1851-1854. Cabecilla de los consolidados rodeado y halado por gallinazos…», *Cándido, Adefesios*, Lima: L. Williez, 1855, grabado n.° 2 (Biblioteca Nacional del Perú). Su papel en la consolidación: Quiroz, p. 171 (el reclamo de Novoa, aprobado por 948.500 pesos «gracias a la participación directa de Torrico», ministro de Guerra con Echenique). El cartel dice «JUAN CRISÓSTOMO TORRICO · MINISTRO · 1851–1854», con «QUIROZ, PP. 159 Y 171».
- Descartadas: la primera versión del libro (`b1`, la cara del general era otra) y la primera de la sala (`d3`, se le veía el perfil al joven).

**s10, el mapa del Virreinato que se parte (2026-12-12, pedido de Gerson).** Reemplaza las pruebas de imprenta del Cierre; el tarjetón del próximo episodio se conserva. Las piezas salen de `diseno/mapa_virreinato.py` con Natural Earth 1:50m (paquete `world-atlas`, **dominio público**) y son un **esquema aproximado con las fronteras de hoy**, no un mapa histórico: las audiencias y gobernaciones coloniales no coinciden con los países actuales. Los límites de Arica y Tarapacá son paralelos (17,5°, 19,2° y 21,6° S); el Caquetá y la zona del Purús/Yurúa están trazados a mano por pocos puntos. Colores calculados con teoria-del-color sobre el fondo `#1c1b19` (en el docstring del script). Fechas, revisadas el 2026-12-12 en Wikipedia en español:

| Pérdida | Año | Cita | Fuente | Estado |
|---|---|---|---|---|
| Nueva Granada | 1739 | «fue restaurado en 1739» (creado en 1717, suspendido en 1723) | https://es.wikipedia.org/wiki/Virreinato_de_Nueva_Granada | **[VERIFICAR]** la página no dice que el territorio se le quitara al Virreinato del Perú; buscar una fuente que lo diga |
| Río de la Plata | 1776 | «nació de una escisión del virreinato del Perú»; provisional el 1 de agosto de 1776, permanente el 27 de octubre de 1777. Cuyo venía de Chile, no del Perú | https://es.wikipedia.org/wiki/Virreinato_del_R%C3%ADo_de_la_Plata | ✔ |
| Chile | 1798 | «parte del Virreinato del Perú, hasta su separación en 1798» | https://es.wikipedia.org/wiki/Capitan%C3%ADa_General_de_Chile | ✔ |
| Tarapacá | 1883 | Tratado de Ancón, 20 de octubre de 1883: «la cesión perpetua e incondicional del departamento de Tarapacá» | https://es.wikipedia.org/wiki/Tratado_de_Anc%C3%B3n | ✔ |
| Brasil | 1909 | Tratado Velarde–Río Branco, 8 de septiembre de 1909. **En disputa:** para sus críticos el Perú «cedió al Brasil extensas zonas en la cuenca del Yurúa y del Purús»; para Basadre «no perdió territorio sobre el cual ejerciera efectiva posesión». Por eso el cartel dice «TRATADO CON BRASIL», no «pérdida» | https://es.wikipedia.org/wiki/Tratado_Velarde-R%C3%ADo_Branco | ✔ (año) · lectura en disputa |
| Colombia | 1922 | Tratado Salomón–Lozano, firmado el 24 de marzo de 1922, en vigor el 19 de marzo de 1928. **En disputa:** la historiografía peruana dice que el Perú cedió «toda la franja entre los ríos Caquetá y el Putumayo»; la colombiana, lo contrario. El cartel dice «TRATADO CON COLOMBIA» | https://es.wikipedia.org/wiki/Tratado_Salom%C3%B3n-Lozano | ✔ (año) · lectura en disputa |
| Arica | 1929 | Tratado de Lima, 3 de junio de 1929: «el departamento de Tacna se reincorporaba al Perú, en tanto que el de Arica quedaba en poder de Chile» | https://es.wikipedia.org/wiki/Tratado_de_Lima | ✔ |

No se incluye el tratado Polo–Bustamante con Bolivia (1909): fue un canje (Bolivia reconoció unos 250 000 km² al Perú y el Perú, 91 726 km² del Acre a Bolivia). «LA REPÚBLICA · DESDE 1821»: la independencia, como en el tramo II de `linea.json`. Antes de publicar conviene contrastar las fechas con una fuente impresa (Basadre, *Historia de la República*), no solo con Wikipedia.

**s09, Huancavelica (v14).** Gerson eligió el grabado de 1854: `File:FMIB_49737_Matriz_de_San_Antonio--Huancavelica,_Peru.jpeg` (Wikimedia Commons), la Matriz de San Antonio en la plaza de Huancavelica, de *Exploration of the Valley of the Amazon* (Herndon y Gibbon, 1854). **Dominio público** (PD-UWASH-FMIB, Fish and Wildlife Service / University of Washington). Bajado el 2026-12-12 a través de fal (con permiso de Gerson). Tratamiento propio: recorte del cielo, desenfoque leve del moaré del escaneo y virado al sepia del canal con borde de papel (`imagenes/higgsfield/v14/grabado-huancavelica-1854.png`, R2). El grabado es de 1854, casi un siglo después de 1758: el rótulo dice el año del grabado, no el de la escena.

**s10, el Perú por departamentos (v14, 2026-12-12).** Al final el Perú de hoy se rompe en sus 24 departamentos (Gerson: «se tiene que
seguir rompiendo… en cada departamento»). Límites: Natural Earth 1:10m *Admin 1 – States, Provinces* (v5, **dominio público**),
extracto del Perú en `diseno/peru_departamentos.geojson`, simplificado a 0,004°. Natural Earth trae aparte «Lima Province» (Lima
Metropolitana) y el Callao: aquí van unidos al departamento de Lima para contar 24 (el Callao es provincia constitucional, no
departamento). Los límites se recortan al contorno del Perú del resto del mapa (world-atlas 50m); son aproximados, para ver la idea.

**s03, fachada de la Católica más realista (v19, 2026-12-13).** Gerson: «la imagen de la católica desentona mucho con las imágenes
posteriores». La versión v17 era un dibujo de línea; las siguientes están pintadas con volumen. Se repintó con fal
(`fal-ai/nano-banana/edit`, 2 variantes, ≈ $0,08) a partir de la misma foto PUCP de 1954 y con La Brea y La Huaca como referencia de
estilo; se eligió la del revoque gastado en perspectiva (`redibujadas/pucp-plaza-francia-pintada.png`). Luego se igualó su color al de
las vecinas con `diseno/igualar_color.py` (media y desviación en OKLab, mezcla 0,85): L 0,677 → 0,762 y b 0,028 → 0,054, hacia el ocre
de las demás (referencias: L 0,777, b 0,058). Sigue siendo **recreación**, no foto. Gasto del segmento ≈ $0,48 de $1; del video ≈ $2,71 de $7.

**s03, medallón de la PUCP (v20, 2026-12-13).** Gerson: «el logo de esa universidad con nuestro estilo en formato medallón». Base: el
emblema del logo vigente de la PUCP (carabela, estrella y olas), SVG bajado de pucp.edu.pe
(`s3.amazonaws.com/files.pucp.edu.pe/pucp-general/img-header/logo-pucp-new.svg`, guardado en `originales/pucp-logo-2024.svg`).
**LICENCIA:** marca registrada de la universidad, usada para identificarla (uso nominativo), no con licencia libre; Gerson lo pidió
expresamente. El escudo histórico de Wikipedia (*Seal of Pontifical Catholic University of Peru.svg*) no se pudo bajar (Wikimedia
respondía 429). El emblema se rasteriza con `diseno/emblema.js` y se vuelve medallón con `diseno/medallon_pucp.py` (disco de papel,
doble filete de tinta, leyenda en IM Fell). [VERIFICAR] si en 1974 la PUCP ya usaba la carabela en su emblema o solo el escudo
heráldico; la fundación, 1917, sí es el dato conocido de la universidad. Gasto: nada.

**s01, puente a la ventana (v21, 2026-12-13): DESCARTADO.** Gerson aprobó el clip en fal (720p, $0,40) y lo rechazó al verlo:
cuadro a cuadro funde dos ciudades y le quita el color al amanecer («está peor»). Se volvió al video del estudio de v20 (fundido de
1 s). El clip queda en R2 solo como registro; no se usa. Gasto del video ≈ $3,11 de $7 (los $0,40 ya se gastaron).

**s01, paso a la ventana armado con los cuadros (v22, 2026-12-15).** Gerson: «hazlo con las imágenes, sin gastar». No hay imagen
nueva: `estudio_video.py` arma un cruce de 2 s con los cuadros del clip 2 (acercamiento) y del clip 3 (amanecer), que ya estaban.
Gasto: nada (video ≈ $3,11 de $7).

**s01, el amanecer en la misma ventana (v23, 2026-12-15).** Gerson: «parece que eres tú mismo viendo desde otra ventana… tiene que
parecer real». `estudio-clip3-amanecer.mp4` (otra ventana, otra ciudad) deja de usarse. El amanecer se pinta con código sobre el
último cuadro de `estudio-clip2-ventana.mp4` (`diseno/alba_ventana.py`): máscara del cielo, frente de luz desde el horizonte a la
derecha, degradado del ocre al azul de la noche. No hay imagen ni modelo nuevo. Gasto: nada (video ≈ $3,11 de $7).

**s10, el próximo episodio (v24, 2026-12-17).** «Ep. 1 · El Perú en venta (1560–1749)»: título y años del plan de la serie dados por
Gerson; no es un dato del libro. Reemplaza a «La plata y el mercurio · Huancavelica · 1758». Voz: una toma nueva de ElevenLabs.
