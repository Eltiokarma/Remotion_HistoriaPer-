# Auditoría YouTube — 0·2 «La deuda defraudada»

1 de diciembre de 2026. Criterio: skill `experto-youtube` (apuntes de *The YouTube Formula*, Eves,
2021, y foto de la plataforma al 30/11/2026). **[Libro]** = Eves; **[YouTube hoy]** = documentación
oficial según la foto del skill (reconfirmar al subir); **[Criterio]** = aplicación propia, hipótesis.
No hay datos del canal: lo que sigue sobre la audiencia son hipótesis.

---

## 1. Completitud: qué hay y qué falta para publicar

Medido en el repo el 1/12/2026. **Este episodio no se está renderizando como video: no puede
renderizarse todavía.** Lo único que se renderizó es un extracto de prueba de 76 s de la escena 1
(laboratorio, muestra 15, 960×540, voz provisional).

| Pieza | Estado | Evidencia |
|---|---|---|
| Guion | ◐ borrador por ideas | `guion.md`: «borrador por ideas principales para revisión con Gerson… no son citas». **No hay locución escrita**: diez ideas, no párrafos de voz. «Desarrollar la locución por párrafos… duración todavía abierta» |
| Storyboard | ◐ borrador | `storyboard.md`: 5 escenas largas, 24 momentos; 32 láminas y 97 estados en `diseno/escenas-largas/`, revisados estáticamente; aprobación de Gerson pendiente |
| `escenas.json` | ✘ **no existe** | No hay archivo; el video **no está en `src/registro.ts`** (solo `001-el-hombre`) |
| Voz | ✘ | No existe `public/videos/002-la-deuda-defraudada/` |
| Música y efectos | ✘ | Ídem |
| Fuentes sin `[VERIFICAR]` | ⚠ 1 abierto | `fuentes.md` l. 128: la frase «Torrico aseguró a Novoa que solo con él podría aprobarse», no usada; cerrarlo o borrarlo |
| Render | ✘ | Solo el extracto de prueba (`laboratorio/muestras/15-islas-y-el-pais/INFORME.md`), fuera de git |
| Subtítulos, título de YouTube, miniatura, descripción, pantalla final | ✘ | `grep` sin resultados en el video |
| Declaración de voz sintética | ✘ pendiente (al subir) | Ver §4 |
| Personajes 1850 | ◐ | 135 piezas dibujadas; animación e integración en Remotion pendientes (`revision_personajes.md`) |

**Veredicto:** está en preproducción avanzada en lo visual y **atrasado en lo que decide todo lo
demás: la locución**. Sin texto de voz no hay duración, sin duración no hay beats, sin beats no hay
`escenas.json`. Y es el destino del cierre del 0·1, que sí está listo.

---

## 2. Título

### El título interno
«La deuda defraudada» es **el título del libro de Quiroz de 1987**. Para la serie es un buen nombre
(honra la fuente y el 0·1 ya lo anuncia en su tarjeta final), pero como título de YouTube [Criterio]:
- a quien no conoce el libro no le promete nada concreto: ni guano, ni 1850, ni Perú;
- en búsqueda compite con el propio libro (reseñas, catálogos), y el espectador que busca el libro
  espera una reseña, no un caso.
Conservarlo como **nombre del episodio** (en la tarjeta, la lista y la descripción) y usar otro
título en YouTube.

### Diez títulos
1. ¿Adónde fue la plata del guano?
2. Cómo se infló una deuda del Estado peruano con la plata del guano
3. 948 500 pesos aprobados, unos 180 000 recibidos: el expediente Novoa
4. El negocio de cobrarle al Estado: la consolidación de 1850
5. La consolidación de la deuda interna (1850): qué fue y cómo se corrompió
6. De 5 a 24 millones en un año: la deuda que el Perú pagó con guano
7. ¿Cómo demostrabas en 1850 que el Estado te debía dinero?
8. La deuda defraudada: guano, vales y favores en el Perú de 1850
9. El intermediario que denunció el negocio en el que participó
10. Castilla, Echenique y la plata del guano

Descartes: 10 promete política de presidentes, el video es un mecanismo; 9 es el mejor «goosh» del
episodio (Elías) y regalarlo en el título lo gasta; 3 exige saber quién es Novoa; 8 sigue sin
prometer nada a quien no conoce el libro; 2 dice «se infló una deuda», que el guion **no** permite
generalizar («tampoco podemos llamar robo a toda la diferencia»).

**Rigor del 6:** el guion lo dice así (Q, p. 170: «unos cinco millones en 1851 a unos veinticuatro en
1852»), pero son **montos de deuda reconocida, no dinero repartido**; el título lo respeta si dice
«deuda», no «plata». Y «en un año» depende de esas dos fechas: `fuentes.md` dice que «la precisión de
los años y las diferencias con otras series se conserva en las notas» — **cotejar antes de poner el
número en el título**.

### Tres finalistas

| | Título | Qué promete y a quién | Hay que saber antes | ¿Lo cumple? | Miniatura |
|---|---|---|---|---|---|
| A | **¿Adónde fue la plata del guano?** | A quien explora y a quien viene del 0·1: una respuesta con destino | Qué es el guano (lo sabe casi todo peruano escolarizado) | **En parte.** El guion responde «se concentró en pocos, parte pasó a bonos externos» y deja abierto el destino de cada peso. Cumple solo si el video lo dice de frente: «esto sabemos, esto no» | Un saco de guano que se abre y de dentro salen vales sellados (no monedas): el cambio de materia es la idea |
| B | **De 5 a 24 millones en un año: la deuda que el Perú pagó con guano** | A quien explora: una escala sorprendente | Nada | Sí, si el número se cotejó (arriba) | La pila de vales que crece de 5 a 24, con el sello rojo 1850; texto en la miniatura: «×5» |
| C | **¿Cómo demostrabas en 1850 que el Estado te debía dinero?** | A quien busca y a quien le gusta el mecanismo (profesores, estudiantes) | Nada | Sí: es la escena larga 2 (reclamo, reconocimiento, vale, traspaso) | El folio del reclamo con el sello «RECONOCIDO» a medio caer sobre él |

**Prueba A/B** (hasta 3 variantes, por tiempo de reproducción): **A contra C**. Son promesas
distintas: destino del dinero (curiosidad, explorar) frente a mecanismo (aprender, buscar). B es
pariente de A (las dos venden escala o misterio); usarla solo si el cotejo del número sale limpio.

Recomendación: **A**, por continuidad: es literalmente la pregunta con que termina el 0·1 («¿Adónde
fue a parar esa plata?»). Quien llega desde el 0·1 reconoce la promesa.

---

## 3. Guion y retención

Sin locución, esto es una revisión de **estructura**. Duración prevista por el plan: ~7½–8 min
(`000-quiroz/diagnostico.md` §4).

**Gancho.** El guion abre con «Estamos en el Perú, hacia 1850. Han pasado casi treinta años desde
la independencia. Gobierna Ramón Castilla…». [Libro] Es el error típico de los videos de historia:
**abrir con fecha y contexto**. Gerson pidió mantener el contexto al comienzo («Mantener el contexto
al comienzo, como indicó Gerson»): eso es decisión suya y no se discute aquí. Propuesta que no la
contradice [Criterio]: **15–20 s de golpe antes del contexto**, con material que ya está dibujado —
la mesa de Novoa con dos cifras: «Se aprobaron 948 500 pesos en vales. Ella habría recibido unos
180 000. ¿Cómo se llega de una cifra a la otra?» — y después «Estamos en el Perú, hacia 1850». Es lo
que hizo el 0·1 (DIRECCION_DE_VIDEO §2.5: primero el golpe). Cuidado: mantener «probablemente» /
«habría» y no decir adónde fue la diferencia (el guion dice que no se sabe).

La alternativa mínima: que la primera frase sea la pregunta del 0·1 («¿Adónde fue la plata del
guano?») y recién después el contexto. Así el que viene del 0·1 no siente que empezó otro video.

**Promesa contra respuesta.** El guion se organiza por «cómo se aprovechó el pago de deudas del Estado
para obtener beneficios privados». El 0·1 y el título A preguntan «adónde fue». No es lo mismo. La
idea 6 y la 9 son la respuesta: que la voz lo diga explícito, con su límite («se concentró en pocos
tenedores; parte terminó como bonos externos; el destino de cada peso, no lo sabemos»). [Libro] El
título inicia un compromiso: si no se responde la pregunta del título, la promesa se rompe.

**Reenganches.** Buenos y bien repartidos: el vale que cambia de dueño (2D: precio de compra frente a
valor reconocido), el caso Novoa (fuera de plazo → interviene Torrico → se aprueba más), la deuda de
5 a 24, **el intermediario que se vuelve denunciante** (idea 7, el mejor giro del episodio),
la junta que encuentra 141 expedientes, y la rehabilitación de 1857 (giro amargo).

**Recompensa.** El circuito completo a la vista (5A). **«Goosh»**: Elías denunciante; ponerlo
después de la recompensa principal o como su remate, no enterrado al medio. Hoy está en el medio
(idea 7 de 10): bien como reenganche, pero es el detalle que la gente le contaría a un amigo.

**Cierre y puente.** «¿Se puede medir la corrupción?» → 0·3. Bien planteado, y el guion cuida no
adelantar la cifra del 0·4. Ojo: 0·3 tampoco existe aún (ni carpeta); el puente se escribe, pero la
tarjeta final debe apuntar a la lista.

**Predicciones de caída** (anotarlas y contrastarlas con la curva):
1. **0:00–0:40**, si se abre con contexto (independencia, Castilla, tributo indígena, aduanas): la más
   probable; se pierde a quien vino del 0·1 con la pregunta del guano.
2. **Idea 1 (el trabajo en las islas)**: necesaria por respeto a quienes lo extraían, pero si se
   alarga en la extracción antes de la deuda, caída suave. Una frase y una imagen, como dice el guion.
3. **Idea 6, conversión a deuda externa**: abstracta; el guion ya la reduce a «lo necesario». Probable
   caída localizada.
4. **Idea 8, junta fiscal y 1857**: muchas fechas y gobiernos. La línea de tiempo en pantalla
   (storyboard 4D) es lo que la sostiene; que la voz no las recite.

**Anuncios intermedios** [YouTube hoy: desde 8 min, colocación automática en pausas naturales o
manual]: si la locución deja el video en ~8 min, prever **dos pausas reales** donde cerraría un
párrafo, sin alargar para llegar: entre la escena larga 2 y 3 (circuito completo → expediente de
Novoa) y entre la 3 y la 4 (cierre del caso → escala general). **No** alargarlo a 8 para tener
anuncios. Si el canal aún no está en el Programa de Socios, esto no importa todavía.

---

## 4. Lanzamiento

### Borrador de descripción (a completar con tiempos reales)

> En 1850 el Perú decidió pagar sus deudas internas con la plata del guano. Era una buena idea. Este
> episodio sigue un reclamo, un vale y un expediente real —el de Ignacia Novoa de Arredondo— para
> ver cómo ese pago se volvió negocio de unos pocos, qué se investigó y qué se perdonó en 1857.
>
> Serie «Historia de la corrupción en el Perú» · episodio 2 de 4 de la presentación: «La deuda
> defraudada» (título del libro de 1987 de Alfonso W. Quiroz).
> ◀ Anterior: El hombre que le sacó la cuenta al Perú — [enlace]
> ▶ Siguiente: ¿Se puede medir la corrupción? — [enlace a la lista]
>
> Capítulos: [con la locución final]
>
> Fuentes
> · Alfonso W. Quiroz, *Historia de la corrupción en el Perú*, Lima: IEP / IDL, 2013, pp. 164–189
>   y 535–536.
> · Heraclio Bonilla, *Guano y burguesía en el Perú*, 2.ª ed., IEP, 1984 (repositorio del IEP).
> · Carlos Contreras, *La economía pública en el Perú después del guano y del salitre*, BCRP / IEP,
>   2020 (repositorio del IEP).
> · César Antonio Ugarte, *Bosquejo de la historia económica del Perú*, 1926 (edición del BCRP).
> · Decreto de Huancayo, 3 de diciembre de 1854 (archivo legislativo del Congreso).
> Los montos son los que da Quiroz: deuda reconocida en vales, no dinero entregado; lo que recibió
> Novoa es una estimación del autor («probablemente»).
>
> Narración con la voz de Gerson clonada con ElevenLabs, con su autorización. Ilustración y
> animación propias; los personajes son representaciones, no retratos.

Notas: no enlazar la copia del libro en aelatina.org (PDF de terceros, licencia dudosa) [Criterio];
el decreto de 1854 solo si aparece en pantalla. Los enlaces de los repositorios del IEP y el BCRP sí
son institucionales.

### Continuidad
Publicar dentro de la lista de la serie; pantalla final a 0·3 (o a la lista). Al publicarlo, cambiar
la pantalla final del 0·1 para que apunte a este video.

### Declaración de IA
Voz clonada realista: **declarar** en el cuestionario de subida [YouTube hoy]. Los personajes de 1850
son ilustración estilizada: no requieren declaración. Si alguna lámina imitara un documento de
archivo real (el storyboard ya lo prohíbe: «no imitar un facsímil que no tenemos»), habría que
declararla o rotularla como reconstrucción.

---

## 5. Decisión comprobable

**Escribir la locución del 0·2 por párrafos antes de seguir animando**, abriendo con 15–20 s de la
mesa de Novoa (las dos cifras y la pregunta) y luego el contexto de 1850, y cerrar la promesa del
título A en la idea 9 con «esto sabemos / esto no». Comprobación: correr `npm run escaleta` sobre esa
locución con voz provisional y ver (1) que la pregunta se abre antes de 0:15 (CLAUDE.md §13), (2)
duración total, para decidir si hay pausas de anuncios, y (3) ninguna escena en rojo. Hasta que eso
exista, el 0·1 no debería publicarse con «Próximo: La deuda defraudada» (ver su auditoría).
