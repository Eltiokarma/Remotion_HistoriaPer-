# Auditoría de YouTube · Prólogo (P6, 8:00) · 1 de diciembre de 2026

Se audita lo que está en disco: `guion-v2.md` (no el `guion.md` viejo), `escenas.json`, `narracion_tiempos.json`,
`fuentes.md` y `storyboard-v2.md`. No hay datos del canal: no hay Analytics, ni línea base, ni estado del Programa de
Socios. Todo lo que diga cómo va a reaccionar la gente es **predicción** y va marcado así, para comprobarla después
de publicar.

Marcas: **[Libro]** = *The YouTube Formula* (Eves); **[YouTube hoy]** = la foto del skill `experto-youtube` al 30 de
noviembre de 2026 (reconfirmar en Studio al subir); **[Criterio]** = juicio propio aplicado a este video.

Los tiempos salen de `narracion_tiempos.json` más el inicio de cada escena en `escenas.json` (`duracion_s + cola_s`
acumulados). El error contra el MP4 es de menos de 0,5 s hasta la ESC 9. Antes de copiar los capítulos a la
descripción hay que comprobarlos sobre el render final.

---

## 1. Completitud medida

| Pieza | Estado medido | Fuente de la medida |
|---|---|---|
| Guion | `guion-v2.md`, con las decisiones de Gerson del 29 de noviembre y la reescritura para el oído. El acta del Escribano no da fe, y las tres medias abiertas las cerró Gerson | `guion-v2.md`, «Fe» y «Decisiones de Gerson» |
| `escenas.json` | 11 escenas (s00–s10), todas `Mesa` salvo el `Cierre`. Curva de intensidad 4·2·2·3·3·4·2·**5**·3·4·1 (desviación 1,13) | validador |
| Voz | 11 MP3 en `public/videos/001-el-hombre/voz/` (s00–s10). Las duraciones de ffprobe coinciden con `narracion_tiempos.json` en ±0,05 s | ffprobe |
| Música | Provisional. `sNN-p6.mp3` armadas por `musica_construir.py` con pistas de la biblioteca del canal: Suno del 0·1 y pistas del `000-quiroz`. Las pistas de Suno del Prólogo no existen todavía (CONTINUAR.md, pendiente 5) | `musica_construir.py`, CONTINUAR.md |
| Imágenes | El manifiesto tiene 136 archivos y están todos en disco, con el tamaño correcto (47 son del Prólogo). Las 59 rutas de imagen y audio de `escenas.json` existen | script de comprobación de esta auditoría |
| `[VERIFICAR]` en `fuentes.md` | **El validador dice 0, y es un falso verde.** Quedan 3 abiertos reales (abajo) que la expresión regular de `scripts/validar.ts` (l. 164) no ve: dos están entre comillas invertidas y el tercero está escrito como `[VERIFICAR antes de publicar…]` | `grep` y `validar.ts` |
| Validador | `validar.ts 001-el-hombre`: sin errores. `--final`: «listo para el render final». Solo da avisos de beats que `Mesa` no usa | ejecutado hoy |
| Duración real | **8:00** (480,2 s: voz real más colas, según el validador). No hay MP4 en disco para medirlo: `out/` está fuera de git y no existe en este contenedor | validador |
| Subtítulos | **No hay.** Ningún `.srt` ni `.vtt` en el repo. CLAUDE §10 sigue «pendiente» | `find` |
| Título de YouTube | **No hay.** El único título es el interno, «Prólogo · Alfonso W. Quiroz». El viejo, «El hombre que le sacó la cuenta al Perú», queda en `guion.md`, `musicalizacion.md` y el README | `grep` |
| Miniatura | **No hay** archivo, boceto ni idea registrada | `grep` y `find` |
| Descripción | **No hay.** Hay un borrador al final de esta auditoría | — |
| Pantalla final | La tarjeta del `Cierre` (s10) dura unos 12,5 s después del negro, con «Huancavelica · La plata y el mercurio». Alcanza para los elementos de pantalla final (de 5 a 20 s). Falta decidir adónde apunta mientras el Ep. 1 no esté publicado | `escenas.json` s10 y validador |
| Declaración de voz sintética | Decidida en CLAUDE §1.1·1, pero **sin hacer**, porque el video no está subido. Además, la fila «Narración» de `fuentes.md` está **desactualizada**: dice `eleven_v3` y s00–s07, y la voz actual es `eleven_v4` con s00–s10 (`narracion_construir.py`, l. 75) | `fuentes.md`, l. 97 |

**Los `[VERIFICAR]` abiertos** (3 reales; la l. 9 solo explica la marca):
1. `fuentes.md`, l. 94. Los términos vigentes de Suno Pro y el enlace de cada canción.
2. `fuentes.md`, l. 95. Los términos vigentes de ElevenLabs Creator para los efectos.
3. `fuentes.md`, l. 130. El medallón de Quiroz (`medallon-quiroz-a.png` y `-b.png`, 6 usos en `escenas.json`): falta decir quién tomó la foto original y con qué permiso. **Esto bloquea la publicación.** Es la cara de una persona real redibujada de una foto de terceros.

**Pendientes del guion que no pasaron a `fuentes.md`** (`guion-v2.md`, «Pendientes [VERIFICAR]» y el acta). El validador tampoco los ve:
- Si Quiroz clasifica las décadas coloniales como moderada, alta o muy alta. De eso depende la frase «Ni una, en toda la historia que estudió» (5:45). Sin esa clasificación, la frase solo se sostiene en la p. 532, y la frase segura es «desde 1820».
- Que Marcos Cueto sea historiador de oficio (1:12).
- Los botines de los tramos IV en adelante, que no se han leído. La voz nombra «los ferrocarriles» (6:45).

**Otras incoherencias menores.** `estado_musica` de s07 y s08 dice «ausente: no hay pista», pero `audio.musica` apunta a `s07-p6.mp3` y `s08-p6.mp3`. Además, la fila de música de `fuentes.md` describe las pistas de Suno del 0·1, no la mezcla P6 (que usa también `000-quiroz/musica/s02, s06, s07, s08, s10`, registradas en `000-quiroz/fuentes.md` como sintetizadas).

### Qué falta para publicar (en orden)
1. El permiso de la foto del medallón, o cambiar el medallón por una silueta. **Bloquea.**
2. Resolver o acotar la frase «Ni una, en toda la historia que estudió» (cuadro 1.2 de la p. 125 contra la escala de la p. 554).
3. La música definitiva (Suno, con enlaces) o aceptar la provisional, registrada como tal en `fuentes.md`.
4. Actualizar la fila «Narración» de `fuentes.md` (`eleven_v4`, s00–s10).
5. Subtítulos en español, revisados a mano (§5 de esta auditoría).
6. Título, miniatura, descripción con capítulos y pantalla final.
7. En la subida: el cuestionario de uso de IA (voz sintética).
8. Arreglar `validar.ts` para que cuente también `[VERIFICAR` sin el cierre inmediato y los que están entre comillas invertidas dentro de una tabla. Mientras tanto, el «listo para el render final» del Prólogo no garantiza nada.

---

## 2. Títulos

### Lo que hay y la coherencia de la serie
- **[Criterio]** El título interno, «Alfonso W. Quiroz», nombra a alguien que casi nadie busca ni reconoce. En Inicio y en Sugeridos no le dice nada a quien no lo conoce. Sirve como rótulo del Prólogo en la lista, no como título de YouTube.
- **[Criterio]** El nombre de la serie, *Historia de la corrupción en el Perú*, es el título del libro. Para búsqueda eso es bueno, porque la gente busca el libro y el tema con esas palabras. La promesa implícita es «el libro de Quiroz contado», y la serie la cumple.
- **[Criterio]** Los títulos internos de los episodios (*La plata y el mercurio*, *Saqueo patriota*, *La deuda defraudada*, *El lavado*) son palabras de Quiroz o el botín del tramo. Como nombres de episodio son coherentes entre sí, y cada uno se cumple en su guion: «lavar» es la palabra de Quiroz en la p. 181, y *La deuda defraudada* es el título de su libro de 1987. Pero ninguno dice qué pregunta responde el video. Funcionan dentro de la lista y no fuera de ella.
- **[Criterio]** Lo que el Prólogo promete para la serie se cumple en el Ep. 1: las cinco preguntas, la cifra de cada tramo y un denunciante por capítulo (ver la auditoría del Ep. 1). El puente es coherente: la voz dice «Próximo episodio: La plata y el mercurio» (7:47) y la tarjeta dice lo mismo.
- **Riesgo de coherencia:** si el Ep. 1 sale con otro título en YouTube, la persona que busque «La plata y el mercurio» no lo va a encontrar. Hay dos salidas: poner el nombre del episodio en la primera línea de la descripción y en la lista, y que el elemento de pantalla final enlace directo al video.

### Ejercicio: 10 títulos **[Libro]** (escribir 10, quedarse con 3)

| # | Título | Qué promete | ¿Lo cumple el video? |
|---|---|---|---|
| 1 | Alfonso W. Quiroz | quién fue | Sí, pero no despierta interés en quien no lo conoce |
| 2 | El historiador que le sacó la cuenta a la corrupción del Perú | una persona y una medición | **Sí**: la cifra (0:00), el método (3:47–4:47) y el resultado (5:30–6:29) |
| 3 | ¿Cuánto le costó la corrupción al Perú? Un historiador lo calculó | una cifra y quién la calculó | **Sí**, la cifra a los 0:00–0:15. Riesgo: quien solo quería la cifra la tiene en 15 s y se va (predicción) |
| 4 | La corrupción le costó al Perú 3 de cada 10 soles | una cifra exacta | A medias: es «3 o 4», es «el equivalente» y los «soles» son anacrónicos desde 1820. **Descartado por rigor** |
| 5 | Casi dos siglos de corrupción en el Perú: ninguna época fue baja | un hallazgo | Sí, desde 1820 (pp. 532 y 554). Si dice «desde la colonia», depende del pendiente del cuadro 1.2 |
| 6 | Murió antes de ver su libro sobre la corrupción en el Perú | una historia humana | Sí (0:23–0:53). Pero vende tristeza, y el video es sobre una cuenta |
| 7 | El hombre que midió la corrupción del Perú década por década | el método | A medias: lo de «década por década» se dice (5:30), no se muestra entero |
| 8 | Por qué la corrupción en el Perú nunca bajó | una explicación | **No**: el «por qué» es la pregunta de la serie (6:30) y aquí no se responde. **Descartado** |
| 9 | *Historia de la corrupción en el Perú*: el libro y su autor | presentar el libro | Sí. Para búsqueda del libro |
| 10 | Midió la corrupción del gobierno contra el que había militado | el giro | Sí (5:49–6:02), pero es un giro de 15 s en un video de 8 min, y empuja la lectura de «se vengó» que el guion quiso frenar. **Descartado** |

### 3 finalistas, con idea de miniatura

**A. «El historiador que le sacó la cuenta a la corrupción del Perú»**
- Promete una persona y su medición, a quien se interesa por historia y por el Perú.
- Se entiende sin saber quién es Quiroz.
- Lo cumple: la cuenta abre el video, el método está en el medio y el resultado al final.
- Miniatura: la mesa con las pruebas de imprenta (las imágenes ya existen). Una mano en silueta con lápiz rojo encierra un **«30–40 %»** escrito a máquina. Una sola idea: alguien corrigiendo una cifra. El texto no repite el título.

**B. «¿Cuánto le costó la corrupción al Perú? Un historiador lo calculó»**
- Promete una cifra, a quien explora o busca.
- Lo cumple en 15 s. **Predicción:** CTR más alto que A, y más abandono después de 0:25, porque el resto es biografía.
- Miniatura: las diez monedas del gancho, con tres caídas y en rojo y la cuarta punteada. Texto: **«1820–2000»**.

**C. «Casi dos siglos de corrupción en el Perú, y ninguna época fue baja»**
- Promete un hallazgo contraintuitivo.
- Lo cumple en 5:37–5:45, con la cautela «estimados preliminares» a las 6:11.
- **Predicción:** es el que más satisface al terminar, porque la recompensa coincide con la promesa, pero llega tarde.
- Miniatura: la franja de décadas en ocre y rojo, sin ninguna banda verde de «baja». Texto: **«NI UNA»**.
- Condición: no escribir «desde la colonia» mientras no se resuelva el cuadro 1.2.

**Prueba A/B [YouTube hoy]:** hasta 3 variantes; gana la que da más tiempo de reproducción, no la de más CTR. Las variantes parecidas no concluyen. **B y C son realmente distintas**: una cifra contra un hallazgo, y una pregunta contra una afirmación. A y B comparten el ángulo de «la medición». Recomiendo probar **B contra C**, con la miniatura de cada una. Si el canal no tiene funciones avanzadas, o tiene pocas impresiones (lo esperable en un canal sin línea base), la prueba puede terminar sin ganador. En ese caso se publica con **A** y se anota la predicción.

---

## 3. Retención: gancho, reenganches, cierre (predicciones)

### Gancho (0:00–0:30) contra la promesa
- 0:00.3 la cifra contra el PBI → 0:09.1 la cifra contra el gasto → 0:15.6 «un sistema que viene desde la colonia» → 0:20.7 «Esa cuenta la hizo un historiador limeño» → 0:23.1 «Y no llegó a ver su libro en español» → 0:26.8 «Nueva York».
- **[Libro]** Conflicto antes que contexto: se cumple. La primera palabra con peso es una cifra, no una fecha de nacimiento.
- **[Criterio]** Hay un riesgo concreto. En 15 s entran **dos cifras de bases distintas con los mismos números**: «tres y cuatro por ciento» y «tres o cuatro de cada diez». Las separa una frase («medida contra el presupuesto») y una diferencia de diez veces que el oído no registra. **Predicción:** es el primer punto de confusión. El arreglo no toca la voz: la pantalla tiene que mostrar las dos bases como dos objetos distintos (la barra del PBI y las monedas del gasto) y no escribir las dos cifras a la vez.
- Contra los finalistas: A y B se cumplen dentro de los 30 s. C no: su promesa llega a los 5:41. Con C, los primeros 30 s tienen que bastar por sí solos. Probablemente bastan, porque el gancho termina en una pregunta abierta: ¿por qué no lo vio?

### Reenganches que ya están
| Tiempo | Línea | Función |
|---|---|---|
| 0:49.6 | «Murió en enero de dos mil trece. El libro salió en mayo.» | cierra el primer bucle |
| 0:55.1 | «Estos videos son sobre ese hombre, y sobre lo que encontró.» | **promesa** del resto («lo que encontró» se paga a las 5:37) |
| 1:36.4 | «Y en contra de él.» | abre el bucle del régimen militar (se cierra a las 5:49) |
| 1:58.3 | «¿El país estaba cambiando de verdad? ¿O repetía lo de siempre?» | la pregunta que el video responde a las 6:16 |
| 3:29.1 | «Y encontró algo peor.» | giro del primer caso |
| 5:41.6 | «Ninguna de corrupción baja.» (con silencio deliberado) | **la recompensa principal** |
| 5:49.4 | «…el régimen contra el que militó…» | cierra el bucle de 1:36: el giro |

### Tramos con caída predicha (anotar y contrastar con la curva cuando exista)
1. **1:00–1:28 · «Inagotable».** Nombre, nacimiento, natación y Cueto. Es biografía de currículum justo después del gancho, el error típico. Lo sostiene la promesa de 0:55.
2. **2:04–2:59 · Braudel.** 55 s de abstracción, que abren con una cautela y dos nombres nuevos («Casi con seguridad… Franklin Pease… Fernand Braudel»). Es el tramo con más riesgo del video. La imagen de las tres velocidades tiene que hacer el trabajo.
3. **4:12–4:28 · La regresión.** Es corta. Se sostiene si los puntos y la línea se ven claros en teléfono.
4. **7:00–7:27 · Método de la serie** («cinco preguntas», «Eso haremos»). Funciona para el que ya decidió seguir. **Predicción:** salida normal de quien no piensa ver más.

### Cierre y puente
- 7:27–7:46: Huancavelica, Ulloa, «Intentó limpiarla. Y perdió.» Es un puente bueno: abre una derrota sin explicarla. **[Libro]** Goosh y cierre: el cierre no se alarga, y en 20 s pasa al próximo episodio.
- 7:47.6: «Próximo episodio: La plata y el mercurio», con la tarjeta unos 12 s.
- **[Criterio]** Lo que no conecta: la pregunta de la serie (6:30, «¿por qué el Perú nunca logró controlarla?») no vuelve al final. El puente va a Ulloa y no a esa pregunta. Es coherente con el guion («el Prólogo termina en una derrota»). No lo cambio: lo anoto como hipótesis a observar en los comentarios.

### Anuncios intermedios
- **[YouTube hoy]** Se permiten desde 8 min, en videos monetizados.
- **[Criterio]** El Prólogo mide **8:00,2**. Está en el umbral: un recorte de un segundo lo deja fuera. **No se alarga para llegar**: el skill lo prohíbe y el estado del canal en el Programa de Socios es desconocido.
- Si el video queda en 8:00 o más y el canal monetiza, hay una sola pausa natural que conviene marcar: **3:42–3:46**, después de «Ese fue su primer caso: su tesis de mil novecientos ochenta». Es la cola de 4,8 s de la ESC 5, y la ESC 6 empieza limpia («A comienzos de los ochenta…»).
- La segunda posible es **6:27–6:29**, después de la respuesta y antes de la serie.
- Nunca entre 5:30 y 6:02: es la recompensa.

---

## 4. Borrador de descripción

> Desde 1820, la corrupción le costó al Perú el equivalente a tres o cuatro de cada diez soles del gasto del Estado. Lo calculó un historiador que murió antes de ver su libro en español: Alfonso W. Quiroz (Lima, 1956–2013). Este prólogo cuenta quién fue, cómo aprendió a medir y qué encontró: ninguna época de corrupción baja desde 1820. Las cifras son estimados que el propio Quiroz llamó preliminares.
>
> Serie «Historia de la corrupción en el Perú», a partir de su libro. Próximo episodio: La plata y el mercurio (Huancavelica, 1758).
>
> 0:00 La cifra
> 0:26 Nueva York: los días extra
> 1:00 Inagotable
> 1:28 En contra del gobierno militar
> 2:04 La larga duración
> 2:59 El primer caso: el guano
> 3:47 Aprender a medir
> 4:48 Ninguna época baja
> 6:30 La serie
> 7:27 Huancavelica, 1758
>
> Fuentes
> - Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, trad. Javier Flores Espinoza. Lima: IEP / IDL, 2013 (prólogo de Marcos Cueto, pp. 15–29; prefacio, p. 31; agradecimientos, p. 35; p. 441; epílogo, pp. 531–532; apéndice, pp. 535–554). Edición en inglés: *Corrupt Circles*, Woodrow Wilson Center Press, 2008.
> - Fernand Braudel, «Histoire et sciences sociales: la longue durée», *Annales E.S.C.* 13-4, 1958: https://doi.org/10.3406/reso.1987.1320
> - Carlos Contreras, reseña en *Economía* (PUCP) XXXVI, n.º 72, 2013: https://revistas.pucp.edu.pe/index.php/economia/article/download/7707/7953
> - Carla López Medina, reseña en *Histórica* (PUCP) XXXVII.1: https://revistas.pucp.edu.pe/index.php/historica/article/download/7648/7898
> - «Alfonso Quiroz: el hombre que estudió la corrupción del Perú», *El Comercio*, 2019, reproducido por el IEP: https://iep.org.pe/noticias/alfonso-quiroz-el-hombre-que-estudio-la-corrupcion-del-peru/
>
> Cómo está hecho: guion e investigación propios a partir de las fuentes de arriba. **La narración es una voz sintética generada con ElevenLabs a partir de la voz del autor del canal, con su autorización.** Las ilustraciones son dibujo editorial (en código y generadas con IA a partir de referencias propias). Ninguna es una fotografía de archivo, y el retrato de Quiroz es una ilustración basada en una fotografía [completar: autor de la foto y permiso]. Música: [completar al cerrar la música].

Los capítulos de YouTube piden que el primero esté en 0:00, al menos tres y de 10 s o más cada uno; estos cumplen. Hay que comprobarlos sobre el MP4.

**Declaración de IA [YouTube hoy]:** al subir, en el cuestionario de uso de IA, hay que marcar la **voz sintética realista**: es una voz clonada que narra. Las ilustraciones son estilizadas y no la necesitan, según la foto del skill. Hay que reconfirmar la redacción del cuestionario en Studio el día de la subida.

---

## 5. Subtítulos: el camino más barato **[Criterio]**
`narracion_tiempos.json` ya tiene cada frase con su inicio y su fin, y el texto es el del guion (la voz se cotejó con el guion al generarla). Un script que sume el inicio de cada escena y escriba un `.srt` por frase da subtítulos exactos sin whisper. Después hay que revisarlos a mano (CLAUDE §10) y subirlos como pista propia. Con eso, los subtítulos automáticos no destrozan «Quiroz Norris», «Denegri», «Huancavelica» ni «Braudel».

---

## 6. Decisión comprobable

**Publicar el Prólogo solo cuando estén resueltos el permiso de la foto del medallón (o puesta la silueta) y la frase «Ni una, en toda la historia que estudió» (o acotada a «desde 1820»). Hacerlo con el título B, «¿Cuánto le costó la corrupción al Perú? Un historiador lo calculó», en prueba A/B contra C, «Casi dos siglos de corrupción en el Perú, y ninguna época fue baja», cada uno con su miniatura.**

- **Predicción anotada hoy:** B gana en CTR, C gana en tiempo de reproducción, que es el criterio de la prueba. La curva va a mostrar caídas en 1:00–1:28 y en 2:04–2:59 (Braudel).
- **Qué mirar y cuándo:**
  - el resultado de la prueba, cuando termine (hasta 2 semanas);
  - en la curva de retención de los primeros 7 días, si las caídas están donde se predijo, y la retención a los 30 s.
- **Cómo se lee:** si C gana, la serie se titula por el hallazgo y no por la cifra. Si no hay ganador, se deja A y la próxima vez se prueban dos ideas más distintas.
