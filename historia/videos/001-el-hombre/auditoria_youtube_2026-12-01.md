# Auditoría YouTube — 0·1 «El hombre que le sacó la cuenta al Perú»

1 de diciembre de 2026. Criterio: skill `experto-youtube` (apuntes de *The YouTube Formula*, Eves,
2021, y foto de la plataforma al 30/11/2026). En cada punto se separa **[Libro]** (Eves),
**[YouTube hoy]** (documentación oficial, según la foto del skill; reconfirmar al subir) y
**[Criterio]** (aplicación propia, hipótesis). No hay datos del canal (ni línea base de CTR ni de
retención): todo lo que sigue sobre la audiencia son hipótesis para contrastar.

---

## 1. Completitud: qué hay y qué falta para publicar

Medido en el repo el 1/12/2026.

| Pieza | Estado | Evidencia |
|---|---|---|
| Guion | ✔ aprobado | `guion.md`. Su encabezado dice «~6 min 25 s»: está **desactualizado**; la duración real es 5:38 |
| `escenas.json` | ✔ | 8 escenas (s00–s07), registrado en `src/registro.ts` |
| Voz (clon ElevenLabs) | ✔ | 8 MP3 en `public/videos/001-el-hombre/voz/`, suman 315,5 s de voz |
| Música y efectos | ✔ | 16 pistas recortadas en `public/videos/001-el-hombre/musica/` |
| Validación final | ✔ | `npx tsx scripts/validar.ts 001-el-hombre --final` → «listo para el render final» (5:38). Avisos menores: s05 no usa los beats `observacion`, `residuos`, `tendencia`, `causalidad` |
| Fuentes sin `[VERIFICAR]` | ⚠ 2 abiertos | `fuentes.md` l. 94 (términos vigentes de Suno Pro) y l. 95 (términos de ElevenLabs Creator). No bloquean el validador (están en la tabla de licencias), pero son **licencias de música y efectos de un video monetizable**: hay que cerrarlos antes de subir |
| Render final | ? no verificable aquí | No hay `out/` en el repo (correcto: va fuera de git). Confirmar en la laptop que existe el MP4 de 5:38 y que se revisó entero |
| Subtítulos | ✘ falta | No hay `.srt`/`.vtt` ni componente de subtítulos en `src/`. `narracion_tiempos.json` y `glosario.txt` ya dan lo necesario para generar un `.srt` |
| Título de YouTube | ✘ falta | `grep` de «título/miniatura/descripción/pantalla final» en `videos/001-el-hombre`: sin resultados. Solo existe el título interno |
| Miniatura | ✘ falta | Ninguna en el repo |
| Descripción | ✘ falta | Borrador en §4 |
| Pantalla final | ◐ hay tarjeta, falta configurarla | s07 dura 16,7 s, con la tarjeta «PRÓXIMO · 1850 · LA DEUDA DEFRAUDADA». [YouTube hoy] la pantalla final cubre los últimos 5–20 s: cabe. Pero apunta a un video **que no existe todavía** (0·2 sin locución): al publicar, enlazar la lista o el canal, no un video |
| Declaración de voz sintética | ✘ pendiente (se hace al subir) | Ver §4 |

**Veredicto:** listo para render y técnicamente completo; **no está listo para publicar**: faltan
título, miniatura, descripción, subtítulos y cerrar las dos licencias. Y hay un problema de
calendario: su cierre promete un 0·2 que hoy es un borrador sin voz (ver §5).

---

## 2. Título

### El título interno
«El hombre que le sacó la cuenta al Perú». Funciona como título de episodio dentro de la serie, y
es el mejor punto de partida que hay.
- Promete **una persona** y **una cuenta**. El video entrega a la persona de sobra; la cuenta la da
  en los primeros 12 s (3–4 % del PBI) y después no vuelve: el cómo y el cuánto llegan en 0·3 y 0·4.
- «Sacarle la cuenta» es coloquial peruano y se entiende. Lo que no dice es **de qué** es la cuenta:
  quien explora el Inicio sin conocer a Quiroz no sabe que es de **corrupción**. [Criterio] Esa es
  la palabra que más pesa para el que no conoce el tema, y falta.

### Diez títulos
1. El hombre que le sacó la cuenta a la corrupción en el Perú
2. ¿Quién calculó cuánto le cuesta la corrupción al Perú?
3. Calculó lo que la corrupción le costó al Perú y no vio su libro en español
4. Alfonso Quiroz: el historiador que le puso cifra a la corrupción peruana
5. 3 a 4 % cada año: el historiador que le puso número a la corrupción en el Perú
6. De nadador a historiador de la corrupción: Alfonso Quiroz
7. Quién fue Alfonso Quiroz, el autor de *Historia de la corrupción en el Perú*
8. El último libro de Alfonso Quiroz
9. Medir la corrupción desde 1820: el hombre detrás de la cuenta
10. Historia de la corrupción en el Perú · 1: el hombre que hizo la cuenta

Descartes rápidos: 8 no promete nada a quien no lo conoce; 9 y 5 le prometen al espectador la
cifra y el método, que este episodio **no** desarrolla (se van a ir en 0:33, ver §3); 6 suena a
biografía deportiva y vende lo menos importante; 3 es fuerte pero carga la emoción de la muerte en
el título: puede leerse como explotarla [Criterio].

**Rigor:** «calculó / le puso cifra» sí; «midió con exactitud» o «demostró» no: el autor los llama
«estimados preliminares» (p. 57). Y «no vio su libro» **solo con «en español»**: *Corrupt Circles*
(2008) sí lo vio.

### Tres finalistas

| | Título | Qué promete y a quién | Hay que saber antes | ¿Lo cumple? | Miniatura |
|---|---|---|---|---|---|
| A | **El hombre que le sacó la cuenta a la corrupción en el Perú** | A quien explora: una persona y una hazaña concreta | Nada | Sí: es exactamente el episodio | El libro cerrado en la penumbra con la tajada roja de la barra (3–4 %) saliendo de entre sus páginas. Texto en la miniatura, si hace falta: «3–4 % cada año» (no repite el título) |
| B | **¿Quién calculó cuánto le cuesta la corrupción al Perú?** | A quien busca y a quien explora: una pregunta con respuesta | Nada | Sí, la responde: Quiroz. El «cuánto» queda dicho en 12 s | Las diez monedas, tres caídas y la cuarta a medias, punteada; al lado, la ficha a máquina con «ESTIMADOS PRELIMINARES» (de s00: material ya hecho) |
| C | **Alfonso Quiroz: el historiador que le puso cifra a la corrupción peruana** | A quien ya oyó de Quiroz o del libro (búsqueda, profesores) | Que existe el libro | Sí | Las pruebas de imprenta con la marca roja del corrector y la cruz de enero de 2013 en una esquina |

**Prueba A/B** [YouTube hoy: hasta 3 variantes, gana por tiempo de reproducción, desde escritorio,
requiere funciones avanzadas; variantes muy parecidas no concluyen]: probar **A contra B**, que son
de verdad distintas (relato de una persona frente a pregunta abierta). C es casi A con nombre
propio: no aporta a la prueba hasta que el nombre «Quiroz» tenga búsquedas propias. Con un canal
nuevo y pocas impresiones, es normal que la prueba termine sin ganador: no tomar decisiones de
empaque con eso.

Recomendación: publicar con **A**. Es el título interno con la palabra que faltaba.

---

## 3. Guion y retención

Duraciones reales (validador): s00 33 s · s01 48 s · s02 25 s · s03 38 s · s04 53 s · s05 90 s ·
s06 34 s · s07 17 s = 5:38.

**Gancho (0:00–0:33).** [Libro] Conflicto primero, antecedentes después: el guion lo cumple. Cifra
que duele, «es el sistema», «lo calculó un historiador», «no llegó a ver su libro». Cuatro golpes en
33 s y ninguna fecha de contexto al inicio. Bien.
- **El riesgo es de promesa, no de ritmo.** [Criterio] El gancho abre con **la cifra**; el video
  después es **la persona**. Quien entró por la cifra (sobre todo si el título es B o el 5) descubre
  en 0:33 que viene una biografía. Por eso el título tiene que prometer a la persona (A).
- La **pregunta central** del guion («¿Qué encontró, para que valiera la pena?») **no se dice** en
  voz. Lo más cercano es «Estos videos son sobre ese hombre, y sobre lo que encontró» (~1:15). Es un
  bucle abierto blando. [Criterio] Si se toca algo, que sea esa frase: convertirla en la pregunta
  que el espectador se lleva. No es obligatorio: el corte a la cruz de enero ya sostiene.

**Reenganches.** s01→s02 (la muerte → «se llamaba Alfonso Quiroz», con la piscina); s03 (la
pregunta de una generación: ¿cambia o se repite?); s04 (larga duración, la palabra a pantalla
completa); s06 (el guano y «¿adónde fue a parar esa plata?»). Hay uno cada 40–60 s: suficiente.

**Recompensa.** La idea de la larga duración (s04) y la mirada que cruza la serie («hay cosas que no
cambian aunque cambien los gobiernos»). Es una recompensa intelectual, no un dato: para quien vino
por la cifra es floja. **«Goosh»**: la regresión explicada con puntos (s05).

**Cierre y puente.** s06 abre la pregunta del 0·2 con imagen y acorde sin resolver; s07 la tarjeta
y el tema. Bien construido. El problema está fuera del guion: el 0·2 no existe aún (§5).

**Predicciones de caída** (anotarlas aquí y contrastarlas con la curva de retención a los 7 y 28 días):
1. **0:33–0:45**, al pasar de la cifra a las pruebas de imprenta en silencio (s01 tiene 54 % de voz
   y 7 pausas de párrafo): se va quien vino por el número. La más probable y la más grande.
2. **1:46–2:24 (s03)**: Velasco, reformas, trotskismo. Es contexto político que no paga nada todavía;
   la pregunta llega al final de la escena. Caída moderada.
3. **3:17–4:47 (s05, 90 s)**: la escena más larga, con 29 cambios de imagen y 9 nombres/cifras
   (Columbia, Klein, Maxwell, Baruch…). Predigo caída suave y continua, con un posible **pico** en
   la regresión (gente que vuelve a verla: [Libro] un pico puede ser interés o confusión; mirar cuál).
4. **5:21–5:38 (s07)**: caída al cierre, normal (16 % de voz, tarjeta). No recortar: es la pantalla
   final.

**Anuncios intermedios.** [YouTube hoy] desde 8 min. Con 5:38 **no aplica**. No alargarlo para
llegar a 8.

---

## 4. Lanzamiento

### Borrador de descripción

> Desde 1820, la corrupción le costó al Perú entre el 3 y el 4 % de todo lo que produce, cada año,
> en promedio. Lo calculó un historiador limeño, Alfonso W. Quiroz (1956–2013), y no llegó a ver su
> libro publicado en español. Este episodio cuenta quién era y cómo aprendió a medir el pasado.
>
> Serie «Historia de la corrupción en el Perú», episodio 1 de 4 de la presentación.
> ▶ Siguiente: La deuda defraudada (1850) — [enlace a la lista]
>
> Capítulos
> 0:00 La cuenta
> 0:33 Los días extra
> 1:21 Inagotable
> 1:46 La pregunta de una generación
> 2:24 Larga duración
> 3:17 Aprender a medir
> 4:47 El primer caso
>
> Fuentes
> · Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, Lima: IEP / IDL, 2013 (prólogo de
>   Marcos Cueto, pp. 15–25; apéndice, p. 554; epílogo, pp. 531–532). Cifras: «estimados
>   preliminares» del autor, promedio anual 1820–2000.
> · Fernand Braudel, «Histoire et sciences sociales: la longue durée», *Annales E.S.C.*, 1958.
> · Carlos Contreras, reseña en *Economía* (PUCP), vol. XXXVI, n.° 72, 2013.
> · Carla López Medina, reseña en *Histórica* (PUCP), XXXVII.1.
> Lista completa de fuentes y licencias: [enlace a fuentes.md en el repositorio, si se hace público,
> o a una página propia]
>
> Narración con la voz de Gerson clonada con ElevenLabs, con su autorización. Música generada en
> Suno; ilustración y animación propias.

Notas: los capítulos usan los tiempos del validador; comprobarlos contra el render. **No** enlazar
la copia del libro en aelatina.org que usa `fuentes.md` para cotejar: es un PDF de terceros cuya
licencia no está clara [Criterio]; en la descripción va la referencia editorial.

### Continuidad
Crear ya la lista «Historia de la corrupción en el Perú» y publicar 0·1 dentro de ella. La pantalla
final enlaza la **lista** hasta que exista 0·2.

### Declaración de IA
[YouTube hoy] Desde mayo de 2026 es un cuestionario al subir; se declara lo sintético **que parezca
real**. Una voz clonada que suena a una persona real narrando es justamente eso: **declarar**. La
animación estilizada no lo requiere. Declarar no limita alcance ni monetización. [CLAUDE.md §1.1·1]
ya lo pide. La frase en la descripción lo hace explícito también para la audiencia.

---

## 5. Decisión comprobable

**Publicar 0·1 con el título A y la miniatura de la tajada roja, solo cuando 0·2 tenga fecha de
publicación a menos de tres semanas.** Hoy 0·1 termina en «Próximo: La deuda defraudada» y 0·2 es un
borrador sin locución; un puente a un video que no llega convierte la mejor pregunta del episodio en
una promesa incumplida [Libro: el título y el cierre inician un compromiso].

Qué mirar después (a los 7 días, sin línea base todavía): en qué segundo queda el 70 % de la
audiencia y si la mayor caída está en 0:33–0:45 (predicción 1). Si es así, el problema es la promesa
del gancho, no el ritmo: se corrige en el título y en el gancho del 0·2, no reeditando el 0·1.
