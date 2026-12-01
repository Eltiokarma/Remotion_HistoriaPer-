# Auditoría de YouTube · Ep. 1 «La plata y el mercurio» (A1, 12:05) · 1 de diciembre de 2026

Se audita lo que está en disco: `guion.md`, `escenas.json`, `narracion_tiempos.json` y `fuentes.md`. No hay datos del
canal (ni Analytics, ni línea base, ni estado del Programa de Socios). Lo que dice cómo va a reaccionar la gente es
**predicción**, y queda anotado para contrastarlo cuando haya curva de retención.

Marcas: **[Libro]** = *The YouTube Formula* (Eves); **[YouTube hoy]** = la foto del skill `experto-youtube` al 30 de
noviembre de 2026 (reconfirmar en Studio al subir); **[Criterio]** = juicio propio aplicado a este video.

**Tiempos.** Salen de `narracion_tiempos.json` más el inicio de cada escena en `escenas.json` (`duracion_s + cola_s`
acumulados, con `cola_s` = 1,6 s). La suma da 724,8 s, la misma que da el validador. Antes de copiar los capítulos hay
que comprobarlos sobre el MP4.

---

## 1. Completitud medida

| Pieza | Estado medido | Fuente de la medida |
|---|---|---|
| Guion | `guion.md`, con los recortes R1–R5 aprobados por Gerson (29 de noviembre) y la reescritura para el oído. El Escribano da fe de la verdad del texto de voz. Su única media abierta era la proporción de voz | `guion.md`, acta y «Recortes aplicados» |
| `escenas.json` | 11 escenas `Mesa` (s00–s10). Intensidad 3·1·3·3·4·3·**5**·4·3·3·1 (desviación 1,13); el pico está en la ESC 6 | validador |
| Voz | 11 MP3 (`voz/s00.mp3`–`s10.mp3`, `eleven_v4`). Las duraciones de ffprobe coinciden con `narracion_tiempos.json` en ±0,05 s | ffprobe |
| Música | **Provisional y continua** (`sNN-a1.mp3`, de `musica_construir.py`): pistas de la biblioteca del 000, el 001 y el 003. Están sin silencios internos y sin estados de música anotados (excepción `estados-musica` declarada). No suena el tema del canal al cierre (CLAUDE §1.3) | `musica_construir.py`, validador |
| Imágenes | Las 46 rutas de imagen y audio de `escenas.json` existen en disco. Las 25 del Ep. 1 en el manifiesto, también, y el manifiesto completo (136) coincide en tamaño. Todas las personas van en silueta: **no se usa ningún retrato ni a Guamán Poma** en el A1 | script de comprobación de esta auditoría |
| `[VERIFICAR]` en `fuentes.md` | **14 según el validador**: 1 es la leyenda (l. 10) y **13 son reales**, en 10 renglones (lista abajo) | `validar.ts` y `grep` |
| Validador | `validar.ts`: sin errores. **`--final`: 1 error**, «fuentes.md tiene 14 [VERIFICAR] pendiente(s)» | ejecutado hoy |
| Duración real | **12:05** (724,8 s), según el validador. Sin MP4 en disco para medirla | validador |
| Subtítulos | **No hay** (ningún `.srt` ni `.vtt`) | `find` |
| Título de YouTube | **No hay.** Solo el interno, «Ep. 1 · La plata y el mercurio» | `grep` |
| Miniatura | **No hay** | `grep` y `find` |
| Descripción | **No hay.** Hay un borrador abajo | — |
| Pantalla final | La voz dice «Próximo episodio: Saqueo patriota» a las **11:58**, y el video termina a las **12:04,8**. Quedan **unos 6,7 s**, con la tarjeta `PRÓXIMO EPISODIO · Saqueo patriota`. Llega al mínimo de 5 s de los elementos de pantalla final, pero apretado | `escenas.json` s10 |
| Declaración de voz sintética | Decidida en CLAUDE §1.1·1 y sin hacer, porque el video no está subido. `fuentes.md` registra la voz (`eleven_v4`, «Joder Jolines») | `fuentes.md`, «Animatic A1» |

**`[VERIFICAR]` abiertos** (número de línea de `fuentes.md`):
1. l. 182. El año de la ejecución de Túpac Amaru II (no está en el libro). *No sale en pantalla en el A1.*
2. l. 251. Las condiciones de la reproducción digital de Guamán Poma, f. 495. *No se usa en el A1.*
3. l. 252. Otra reproducción del retrato de Amat (no la de Giannoni). *No se usa: va en silueta.*
4. l. 253. El retrato de Antonio de Ulloa: origen y licencia (2 marcas). *Silueta en el A1.*
5. l. 254. El retrato de Jorge Juan: origen y licencia (2 marcas). *Silueta.*
6. l. 255. Los retratos de Castelldosrius, Areche y Pezuela (2 marcas). *Silueta.*
7. l. 256. Que no haya un retrato de Túpac Amaru II hecho en vida. *Silueta.*
8. l. 259. El facsímil del «Discurso» (BPR, ms. II/1468), si se busca. *Se usa una reconstrucción propia.*
9. l. 260. El plano de la mina de Vasconcelos (1645). *Opcional; no se usa.*

Hay además pendientes **sin la marca**, en la sección «Pendientes»: las sentencias que el libro no da (Amat, Holgado,
la residencia de Ulloa y Mancera), quién nombró a Vega y la definición de **fiador** en el DLE. Esta última sí está en
la voz: «el que respondía por Ulloa con sus bienes», a las 7:30.

**Lectura [Criterio].** Ninguno de los 13 bloquea lo que muestra hoy el A1, porque todo son siluetas, reconstrucciones
propias y fechas que no salen en pantalla. Bloquean el validador `--final`. Para pasarlo sin mentir, cada renglón
tiene que resolverse o pasar a «no se usa en este corte». Eso lo decide Gerson.

### Qué falta para publicar (en orden)
1. **Presentar a Quiroz en el Ep. 1.** Su nombre suena 19 veces en la voz («Según Quiroz», «Para Quiroz»…) y la primera vez es a la **1:31**, sin decir quién es. El que llega por búsqueda o por Inicio no vio el Prólogo. No hace falta tocar la voz: basta una ficha en la primera mención (1:31), `ALFONSO W. QUIROZ · HISTORIADOR · HISTORIA DE LA CORRUPCIÓN EN EL PERÚ (2013)`. Es el cambio más barato y el que más rinde de esta lista.
2. Los 13 `[VERIFICAR]`: resolverlos o declararlos fuera del corte (punto anterior), y verificar «fiador» en el DLE.
3. La música definitiva (Suno, `musica/prompts-suno-ep1-a-ep4.md`), con estados de música y el tema del canal al final.
4. Alargar la cola de s10 a unos 12 s, como en el Prólogo, para la pantalla final con el tema.
5. Subtítulos (igual que en el Prólogo: un `.srt` generado desde `narracion_tiempos.json` y revisado a mano). Los automáticos van a fallar en Castelldosrius, Condorcanqui, Huancavelica, Areche y Alasta.
6. Título, miniatura, descripción con capítulos, y la declaración de IA al subir.

---

## 2. Títulos

### Coherencia con la serie
- **[Criterio]** «La plata y el mercurio» sugiere historia económica de la minería. El video trata de otra cosa: cómo se robaba en la colonia (cargos comprados, corregidores, la mina, jueces comprados) y quién podía pararlo. La mina y la plata ocupan la ESC 0 y la ESC 5, unos 2 de los 12 min. Como nombre del tramo es fiel al mapa de la serie. Como título de YouTube promete un tema que el video toca de lado.
- **[Criterio]** Lo que el Prólogo promete, el Ep. 1 lo cumple:
  - **las cinco preguntas:** desde cuándo (1633, 2:42), quiénes, cómo (el ciclo de tres pasos, 4:59), cuánto (10:24) y si hubo castigo (9:03–9:52);
  - **la cifra del tramo:** de 3 a 6 de cada 10 pesos del gasto;
  - **un denunciante:** Ulloa.
  Es el episodio que valida la serie.
- **[Criterio]** El Prólogo, con la voz y la tarjeta, anuncia el Ep. 1 como «La plata y el mercurio». Si el título de YouTube es otro, ese nombre tiene que estar en la primera línea de la descripción y en la lista, y la pantalla final del Prólogo tiene que enlazar directo a este video.

### Ejercicio: 10 títulos **[Libro]**

| # | Título | Qué promete | ¿Lo cumple? |
|---|---|---|---|
| 1 | La plata y el mercurio | historia de la minería | A medias: unos 2 de 12 min |
| 2 | Llegó a limpiar la mina del rey y terminó acusado (Perú, 1758) | una historia con giro | **Sí**: 0:40–0:47 lo plantea, 6:13–7:42 lo resuelve. Pero hay un hueco de 5 min (ver §3) |
| 3 | Si los que debían corregir el abuso eran los que abusaban, ¿quién podía pararlo? | la pregunta central | Sí, a las 9:39 («la corrupción… venció»). Demasiado largo y abstracto para un título |
| 4 | Cuando en el Perú se compraba hasta el cargo de virrey | venta de cargos | A medias: 2:08–2:24, un minuto |
| 5 | Cómo funcionaba la corrupción en el Virreinato del Perú | el mecanismo, para búsqueda | **Sí**, completo: ciclo, mina, contrabando, juicios y cifra |
| 6 | «Empieza el abuso desde aquellos que debieran corregirlo»: el informe secreto de 1749 | un documento | Solo la ESC 1 |
| 7 | Pagar el cargo, exprimir a los indios, comprar al juez | el ciclo | **Sí**: la voz lo dice textual a las 4:59 |
| 8 | La colonia perdía 3 a 6 de cada 10 pesos por corrupción | una cifra | Sí a las 10:24, pero sin la cautela («el equivalente», «provisional») el título dice más que Quiroz. **Descartado por rigor** |
| 9 | Huancavelica, 1758: el honesto que perdió | relato, en clave | Sí; pide saber qué es Huancavelica |
| 10 | Antonio de Ulloa contra la corrupción del Virreinato | persona y tema | Sí. Ulloa es conocido como científico (búsqueda posible), pero no es el protagonista de los 12 min |

### 3 finalistas, con idea de miniatura

**A. «Llegó a limpiar la mina del rey y terminó acusado»** (con «Perú, 1758» si cabe)
- Promete una historia, a quien explora (Inicio, Sugeridos).
- Se entiende sin saber nada antes.
- Lo cumple: el gancho la plantea en 47 s y la ESC 6 la resuelve.
- Miniatura: la boca de la mina (`bg-mina-interior.png`), la silueta del marino (`medallon-silueta-marino.png`) pequeña y sola, y un sello rojo de corrector que dice **«ACUSADO»**. Una sola idea: el que llegó a limpiar, marcado.

**B. «Cómo funcionaba la corrupción en el Virreinato del Perú»**
- Promete un mecanismo, a quien busca (estudiantes, profesores, curiosos).
- Lo cumple de punta a punta.
- **Predicción:** menos CTR en Inicio y mejor en Búsqueda, con un público más paciente.
- Miniatura: el ciclo de tres objetos sobre la mesa del expediente, unidos por una flecha roja en círculo: la bolsa de monedas (el cargo), las mulas del reparto (`obj-mulas.png`) y la silueta del juez. Texto: **«3 PASOS»**.

**C. «Pagar el cargo, exprimir a los indios, comprar al juez»**
- Es el mismo mecanismo que B, pero dicho como acción.
- Lo cumple: es la frase de las 4:59.
- Miniatura: el mostrador de remate con un bastón de mando y una etiqueta de precio de **«250 000 pesos»** (el cargo de virrey, 2:08).

**Prueba A/B [YouTube hoy]** (hasta 3 variantes; gana la que da más tiempo de reproducción; las variantes parecidas no concluyen):
- **A contra B** son realmente distintas: un relato con persona contra un mecanismo para búsqueda.
- C es casi B con otras palabras y no se prueba contra B.
- Si no hay funciones avanzadas o hay pocas impresiones, se publica con **A**: es la promesa que el gancho ya cumple en sus primeros 47 s.

---

## 3. Retención: gancho, reenganches, cierre (predicciones)

### Gancho (0:00–0:30) contra la promesa
| Tiempo | Línea | Lectura |
|---|---|---|
| 0:00.3 | «Huancavelica, noviembre de mil setecientos cincuenta y ocho.» | abre con **lugar y fecha**. **[Libro]** Es el error típico de los videos de historia, aunque aquí dura 4 s |
| 0:04.4–0:18 | Ulloa, el mercurio, «azogue» | 14 s de **contexto** antes del conflicto |
| 0:18.8 | el interino «tenía que entregarle las cuentas» | **empieza el conflicto** |
| 0:31.0 | «más de treinta mil pesos al año» / 0:36.4 «unos doscientos» | dato concreto y comparación: el mejor momento del gancho |
| 0:40.7 | «Ulloa intentó limpiar esa mina.» / 0:43.0 «En menos de seis años, el acusado era él.» | **el giro**: la promesa del título A |
| 0:47.1 | la pregunta central | a los 47 s; la regla del canal (CLAUDE §7) pide abrirla en los primeros 15 s |

- **[Criterio]** Con el título A, los primeros 18 s de contexto se leen como la entrada a la historia prometida, y se sostienen.
- Con el título B, el gancho no habla de «cómo funcionaba» hasta la ESC 2.
- **Predicción:** la pérdida en los primeros 30 s es mayor que en el Prólogo, que abre con una cifra.
- **El arreglo más barato es solo de pantalla:** desde el primer segundo, una ficha que adelante el giro (`1758 · LLEGA A LIMPIAR LA MINA` → `1764 · EL ACUSADO ES ÉL`).
- **El arreglo de fondo** es rehacer la toma de s00 (una sola toma de unos 52 s) con el giro en la primera frase. Es una propuesta: decide Gerson.

### El hueco de la promesa
**[Criterio]** El gancho promete saber qué le pasó a Ulloa, y eso se paga recién a las **6:13–7:42**: 5 min y medio después.

En medio hay cuatro escenas de mecanismo, con mucha carga de conceptos:
- s01 · 1735, Quito, la forma de la Tierra;
- s02 · los cargos;
- s04 · corregidor, tributo, reparto, mita, Guamán Poma y juicio de residencia, seis conceptos en 80 s;
- s05 · monopolio, quinto real y plata piña.

Funcionan como preparación **[Libro]**, pero ninguna frase le dice al espectador que eso es lo que necesita para entender la derrota de Ulloa. La propuesta es una sola frase al cerrar la ESC 1 (hoy termina a las 1:31 con «texto fundador»): *«Para entender por qué Ulloa perdió en Huancavelica, primero hay que ver cómo funcionaba ese abuso.»* Es una toma nueva de s01, de unos 43 s.

### Reenganches que ya están
| Tiempo | Línea |
|---|---|
| 1:21.5 | «Empieza el abuso del Perú desde aquellos que debieran corregirlo» |
| 2:08.8 | el cargo de virrey comprado por 250 000 pesos; «Murió antes de llegar a Lima» |
| 3:18.9 / 3:26.8 | «cerca de cien millones de pesos en plata»; el palacio, un «burdel» |
| 3:38.4 | «lo del virrey era de las partes más chicas. Lo grueso se sacaba más abajo» (giro bien puesto) |
| 5:44.8 | «el rey perdía dos veces» |
| 6:53.0 | el soborno «acostumbrado» de 10 000 pesos (pico de la ESC 6) |
| 7:22.5 | «y perdió» |
| 9:39.7 | «Entonces, ¿quién podía pararlo?», y la respuesta |

### Tramos con caída predicha
1. **0:54–1:38 · ESC 1** (intensidad 1, justo después del gancho). Vuelve a 1735 y a la expedición geodésica: es un desvío del conflicto recién abierto.
2. **3:47–5:07 · ESC 4.** Es el tramo de mayor carga del video: seis conceptos nuevos seguidos. Lo salva el «Entonces, el ciclo tenía tres pasos» (4:59), si la imagen lo junta.
3. **5:08–6:13 · ESC 5.** Mecánica fiscal (quinto, plata piña). Es el reenganche «el rey perdía dos veces» lo que tiene que sostenerla.
4. **11:00–12:00 · ESC 10** (intensidad 1). Salida normal del cierre.

### Cierre y puente
- 11:46.5: «Para entonces, el Perú ya le debía plata a Londres.» Es una pregunta abierta buena para el Ep. 2.
- 11:50.9: el «entonces» que recapitula; 11:58.1: «Próximo episodio: Saqueo patriota».
- **[Criterio]** El puente funciona, pero el Ep. 2 no tiene voz ni animatic (CONTINUAR.md). Si este video sale antes, la pantalla final tiene que apuntar al Prólogo o a la lista, no a un video que no existe. Además, «Saqueo patriota» como próximo título vuelve a ser una etiqueta de tramo. Se decide cuando se titule el Ep. 2.

### Anuncios intermedios
**[YouTube hoy]** Desde 8 min, en videos monetizados. YouTube los coloca solo, o se marcan a mano. Los cortes que interrumpen una frase se sirven menos.

Las pausas naturales de este video son los «entonces» que cierran sección, cada uno con una cola de 1,6 s:

| Pausa | Cierra | Lo que sigue |
|---|---|---|
| **2:42,1–2:43,7** | sección I | «Un ejemplo de antes de Ulloa», que arranca limpio |
| **6:11,4–6:13,0** | la ESC 5 | «Por eso Ulloa llegó a encarcelar». Vuelve al protagonista: es un buen reingreso después del anuncio |
| 9:54,9–9:56,5 (opcional) | sección III, con la cita «venció» | la cuenta |

En un video de 12 min sobran dos. Nunca entre las 6:13 y las 7:42 (la recompensa). El estado del canal en el Programa de Socios es desconocido: esto solo sirve si monetiza.

---

## 4. Borrador de descripción

> La plata y el mercurio · episodio 1 de «Historia de la corrupción en el Perú», a partir del libro de Alfonso W. Quiroz (IEP / IDL, 2013).
>
> En 1758, Antonio de Ulloa llegó a gobernar Huancavelica, la única mina importante de mercurio de América. Intentó limpiarla. En menos de seis años, el acusado era él. Este episodio explica cómo funcionaba la corrupción en el Virreinato del Perú entre 1750 y 1820: cargos que se compraban, corregidores que se pagaban con los indios, jueces que se compraban, el mercurio del rey haciendo plata para otros. Y la cuenta: según Quiroz, el equivalente a entre tres y seis de cada diez pesos del gasto del virreinato, una estimación que él mismo llamó provisional y conservadora.
>
> 0:00 Huancavelica, 1758
> 0:54 El informe secreto
> 1:39 Cargos en venta
> 2:44 El virrey que llegó endeudado
> 3:47 Lo que se sacaba desde abajo
> 5:08 La mina del rey
> 6:13 Ulloa contra la red
> 7:43 La rebelión y la reforma
> 9:03 Juicios que no castigaban
> 9:57 La cuenta de la colonia
> 11:00 Lo que hereda la república
>
> Fuentes
> - Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, trad. Javier Flores Espinoza. Lima: IEP / IDL, 2013. Capítulo 1, «El fracaso de las reformas coloniales, 1750-1820», pp. 59–127 (cuadros 1.1 y 1.2, pp. 122–126); introducción, p. 43; apéndice, p. 551.
> - Jorge Juan y Antonio de Ulloa, «Discurso y reflexiones políticas» (1749), publicado en Londres en 1826 como *Noticias secretas de América*. Se cita según Quiroz, p. 61.
> - Felipe Guamán Poma de Ayala, *Nueva corónica y buen gobierno* (c. 1615), Biblioteca Real de Copenhague, GkS 2232 4º. Se cita según Quiroz, pp. 77–79.
>
> Lo que va como «según Ulloa» es la versión de Ulloa, recogida por Quiroz. La comparación con los sueldos de la mina es un cálculo nuestro y se dice como tal.
>
> Anterior: el Prólogo, sobre Alfonso W. Quiroz [enlace]. Próximo: Saqueo patriota [enlace cuando exista].
>
> Cómo está hecho: guion e investigación propios a partir de las fuentes de arriba. **La narración es una voz sintética generada con ElevenLabs a partir de la voz del autor del canal, con su autorización.** Las ilustraciones son dibujo editorial generado con IA y en código: los personajes históricos van en silueta, sin rostros inventados, y ninguna imagen es un documento de archivo. Música: [completar al cerrar la música].

**Declaración de IA [YouTube hoy]:** en el cuestionario de uso de IA al subir, hay que marcar la **voz sintética
realista**. Las ilustraciones son estilizadas y las siluetas no se confunden con material de archivo, así que no la
requieren. Hay que reconfirmar la redacción del cuestionario en Studio el día de la subida.

---

## 5. Decisión comprobable

**Antes de publicar, agregar la ficha de Quiroz en su primera mención (1:31), y en la ESC 0 la ficha que adelanta el
giro (1758 → 1764, «el acusado es él»). Las dos son solo de pantalla, sin voz nueva. Publicar con el título A,
«Llegó a limpiar la mina del rey y terminó acusado», en prueba A/B contra B, «Cómo funcionaba la corrupción en el
Virreinato del Perú», con sus miniaturas.**

- **Predicciones anotadas hoy:**
  - A gana en Inicio y en Sugeridos; B, en Búsqueda.
  - La curva muestra caídas en la ESC 1 (0:54–1:38) y en la ESC 4 (3:47–5:07), y una subida o estabilidad desde las 6:13.
- **Qué mirar:**
  - el ganador de la prueba (hasta 2 semanas);
  - en los primeros 7 días, la retención a los 30 s y si la caída de la ESC 1 aparece donde se predijo;
  - en las fuentes de tráfico, qué parte llega por Búsqueda.
- **Cómo se lee:**
  - si la ESC 1 cae como se predijo, en el próximo animatic se prueba la frase de re-promesa (§3) antes de tocar otra cosa;
  - si B gana, los títulos de la serie pasan a decir el mecanismo y dejan el nombre del tramo para la lista.
