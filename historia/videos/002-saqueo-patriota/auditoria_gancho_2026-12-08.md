# Ep. 2 «Saqueo patriota» · Auditoría del gancho (8 de diciembre de 2026)

Alcance: primeros 15–40 s, pregunta abierta, retención, promesa del empaque y eco de la pregunta en el clímax. Skills: `experto-youtube` y `direccion-historia`. Reglas: `historia/CLAUDE.md` §7 y §13, `NIVEL_EP1.md` A1.
Solo se auditó: no se tocó nada fuera de este informe.

**Qué se leyó.** El guion vigente es **`guion-v7.md`**. `guion.md` es el borrador del 21 de noviembre (8 escenas, pregunta «¿Cómo nace…?» al final de la ESC 0) y no coincide con `escenas.json` ni con la voz grabada. Conviene archivarlo o marcarlo como obsoleto para que nadie audite sobre él por error.
Además: `escenas.json`, `narracion_tiempos.json` y `voz_palabras.json` (s00 y s09), `animatic_escenas.py` y `animatic_construir.py`, los dos informes del gancho, la auditoría de nivel del 5 de diciembre, y los cuadros `out/ep2-a/cuadros` (t0001–t0012 y t0248–t0271) y `viaje/t0161`.

## 1. Veredicto

**El gancho cumple, con una falla de pantalla que se arregla sin tocar la voz.**
- La voz dice qué se encontró (100 prometidos, 75 recibidos) antes de preguntar. La pregunta no deja sospechas falsas, se abre antes de los 15 s y el clímax la repite exacta.
- **La falla:** la pregunta escrita no se lee entera mientras suena. En los cuadros de 15,6 s y 16,1 s la ficha está cortada por el borde derecho: se lee «¿CUÁN EN… NACE UN P… ACABA DE… INDEPEND…».
- **Segunda observación:** la pantalla entre 8 s y 13 s lleva cinco rótulos a la vez, uno más que el máximo de §5.
- **Dos excepciones declaradas en `escenas.json` son falsas:** dicen que la pregunta suena hacia los 0:37 y tras los 0:32, y suena a los 13,2 s.

## 2. Cifras medidas

| Medida | Valor | Fuente |
|---|---|---|
| Primera palabra de voz | 0,0 s («Londres,»). No hay segundo de silencio al inicio (`RET s00 = 0`). | `voz_palabras.json` |
| Hecho del hallazgo («recibe setenta y cinco») | termina a 12,0 s | `narracion_tiempos.json` |
| Pregunta suena | **13,20 s** («¿Cuán» a 13,22) → 16,24 s (3,04 s de voz) | ídem |
| Margen respecto de los 15 s | abre 1,8 s antes; **termina 1,24 s después** | cálculo |
| Pregunta escrita: entrada programada | `S.A("¿Cuán endeudado")` = **13,22 s** (la ficha PREG entra con la palabra) | `animatic_escenas.py` l. 199 |
| Lectura necesaria | 57 caracteres a 17 c/s = **3,4 s**; la voz dura 3,04 s, así que la ficha debe estar entera desde ≈12,8 s | cálculo |
| Pregunta escrita, estado visible | cuadro ≈15,6 s y `viaje/t0161` (16,1 s): **ficha cortada** al borde derecho (≈40 % visible). La cámara `cerca(preg−0,4; dura 1,4)` llega a ≈14,2 s y deja la ficha fuera de cuadro. Faltan cuadros entre 13,2 y 15,5 s: no se pudo ver cuándo entra ni si hay un instante entero. | cuadros |
| Fin de la pregunta en pantalla | la ventana de Lima entra a ≈16,7 s | `viaje/t0167` |
| Respuesta parcial en voz | «llegó solo la mitad» 29,4–35,5 s; «dejó de pagar» a 38,98 s | `narracion_tiempos.json` |
| Voz termina / fin de escena | 38,98 s / 39,49 s + cola 3,6 s → s01 a 43,1 s. **4,1 s sin voz** al final del gancho (la más larga del primer minuto, con el gato M1). | `escenas.json` |
| Eco en el clímax | s09 empieza en 842,4 s; «Entonces, ¿cuán endeudado nace un país que acaba de independizarse?» suena a 154,86–158,9 s de la escena = **997,3 s (16:37)–1001,3 s**. Pantalla: velo negro desde 996,9 s, texto de 96 px desde 997,6 s hasta 1001,9 s (4,3 s, más que los 3,4 s de lectura). | `narracion_tiempos.json`, `animatic_escenas.py` l. 1088–1092 |

## 3. Qué hay en pantalla antes de los 15 s

- **0–4 s:** mapa limpio, Londres encendida (rótulo «OCTUBRE DE 1822») y luego Lima. Bien: orienta sin adelantar nada. Solo hay una nota chica abajo a la derecha, «COSTAS SEGÚN NATURAL EARTH · SIN FRONTERAS».
- **≈5–12 s:** el contrato sobre la mesa, `£1 200 000`, las barras «DEVOLVER: 100» y «RECIBE: 75» y las monedas. Todo dice lo mismo que la voz o lo precisa (la cifra de 1,2 millones no se dice). **Nada adelanta la respuesta.** La mitad y el impago llegan a 29–39 s, como piden.
- **Saturación a ≈11–12 s (cuadro t0004):** `£1 200 000`, la tira «LONDRES · EL PRÉSTAMO», las dos barras y la etiqueta «CONTRATO DEL PRÉSTAMO» son cinco piezas con texto. El máximo de `COMPOSICION_PANTALLA` es cuatro. Se suman «25 SE APARTAN» y la pregunta (13,2 s) mientras las anteriores siguen encendidas hasta `preg − 0,3` (12,9 s): el tramo que más pesa en pantalla es justo el que introduce la pregunta.

## 4. Título y miniatura

`publicacion.md` **no tiene título ni miniatura todavía** (dice que no se escriben hasta el visto bueno). Se evaluó lo que sí hay: las finalistas de `auditoria_youtube_guion_2026-12-01.md` §5 y `gancho_youtube_2026-12-04.md` §4.
- **Título B («Los primeros préstamos del Perú: llegó la mitad y dejó de pagar»):** el gancho lo cumple a los 35,5 y 39 s. Riesgo: la promesa entera se agota a los 0:39 y el resto lo sostiene solo la pregunta central, que se responde a los 16:37. Aceptable porque la pregunta ya suena a los 13 s, pero el indicador de los 30 s mide poco de la pregunta.
- **Título A («"Saqueo patriota": cómo nació endeudado el Perú»):** «cómo nació endeudado» coincide con la pregunta. «Saqueo patriota» **no suena en la voz hasta la palabra del episodio al final de la ESC 2 (≈4:30)**; antes solo hay «en nombre de la causa patriota» (≈26 s) y la hacienda «CONFISCADA». La promesa se insinúa a los 23–29 s y no se nombra durante 4 minutos. Es una promesa tardía, no falsa.
- **Miniatura propuesta** («las dos orillas»: pagaré `100 → 75` + llave de hacienda con lacre): cumple lo que el gancho enseña (75 y la hacienda confiscada, 8–25 s). Para el teléfono falta probarla; la alternativa del pagaré solo es más segura.
- **Capítulos de `publicacion.md` desactualizados** (calculados con A3, 16:48): s02 figura a 2:35 y empieza a 2:39; s09 figura a 13:49 y empieza a 14:02 (842,4 s). El 0:00 y el 0:43 sí coinciden. Se rehacen sobre el MP4 final.

## 5. Lista (a): cambios solo de pantalla o montaje, aplicables ya

Todos en `videos/002-saqueo-patriota/`. Después de cada cambio: regenerar `escenas.json` y sacar cuadros a 12,9 · 13,8 · 14,6 · 15,4 · 16,2 s (los cuadros actuales cada 4 s no alcanzan para comprobar esto).

1. **Que la pregunta escrita se lea entera mientras suena (la falla principal).** En `animatic_escenas.py`, s00, cadena `S.p("PREG", "ficha", "h-contrato-1822", 640, YA - 22, 470, "¿Cuán endeudado"`:
   - (1a) Mover la ficha para que quede dentro de x 96–1824 una vez que la cámara llegue (hoy su borde derecho cae fuera del cuadro). Alternativa: ampliar el encuadre de la toma.
   - (1b) Adelantar la entrada de la ficha y la llegada de la cámara. Hoy la ficha entra con `S.A("¿Cuán endeudado")` (13,22 s) y la cámara termina a ≈14,2 s. Cambiar a entrada a ≈12,8 s (`anclado a "recibe setenta y cinco"` + 1,0 s, dentro de la pausa de 1,2 s) y la línea `cerca(S, preg - 0.4, ["V_BANCO", "PREG"], dura=1.4` a `cerca(S, preg - 1.0, [...], dura=0.9`. Así llega antes de que se diga «Cuán» y el texto está 3,4 s completos hasta ≈16,2 s. Desfase de 0,4 s respecto de la palabra: dentro de ±0,5 s.
2. **Bajar a cuatro los rótulos entre 8 y 13 s.** Misma escena, cadena `"etiqueta":{"texto": "CONTRATO DEL PRÉSTAMO", "en": ..., "hasta": round(preg - 0.3, 2)}`: cambiar el `hasta` a `s75 - 2.0` (la etiqueta nombra algo que la voz ya dijo como «préstamo»). Y en `Tx("£1 200 000", 520, 260, ext, 80, ... sale=round(preg - 0.3, 2)` cambiar `sale` a `s75 - 0.5`.
3. **Quitar las excepciones falsas.** En `animatic_construir.py` l. 449, cadena `{"regla": "pregunta-tardia", "motivo": "la pregunta central suena hacia los 0:37`: borrar la entrada (ya cumple la regla de los 15 s). En `animatic_a2_construir.py` l. 1333 y 1336 (builder del A2: pregunta antigua «¿Cómo nace…?» y excepción «hacia los 0:32»): marcar el archivo como histórico o actualizarlo para que ningún build lo reviva.
4. **Cola del gancho, solo si Gerson quiere acelerar.** `escenas.json` s00 `cola_s: 3.6` (se genera desde `animatic_construir.py`, cadena `"s00": ` en la tabla de colas): bajar a ≈2,0 s deja 2,5 s sin voz tras «dejó de pagar» en lugar de 4,1 s. Es criterio, no regla: el respiro con el gato fue decisión de dirección. Se puede dejar tal cual.
5. **Capítulos de `publicacion.md`:** rehacerlos con las duraciones actuales (`escenas.json`: s02 2:39, s03 4:33, … s09 14:02) cuando salga el MP4 definitivo.

## 6. Lista (b): cambios de voz, decisión de Gerson

1. **Terminar la pregunta antes de los 15 s.** Hoy termina a 16,24 s (abre a 13,2 s, que cumple la regla de «abrirla» en los primeros 15 s). Para que termine antes habría que quitar «Todavía» (−0,3 s) y bajar la pausa de 1,2 s a 0,8 s (−0,4 s): llegaría a ≈15,5 s, aún no a 15,0. Costaría regrabar la ESC 0 entera (39,5 s) y la frase «Todavía en guerra con España» es lo que hace rara la operación. **Opción recomendada: no cambiar.** La regla se cumple tal como la redacta `NIVEL_EP1.md` A1 («se abre»), y regrabar no compra una mejora medible.
2. **«Saqueo patriota» sonando antes.** Para que el título A se cumpla en voz y no a los 4:30, habría que decir la expresión en el gancho (por ejemplo, en la frase de Quiroz de 23–29 s: «lo que Quiroz llama un saqueo patriota»). Eso cambia una frase de la ESC 0 y obliga a regrabarla. **Opción recomendada:** no tocar la voz; si se elige el título A, que la miniatura y el primer capítulo lleven la palabra («0:00 Saqueo patriota: Londres, 1822»), y dejar a la prueba A/B decidir. Si A gana con claridad, regrabar la ESC 0 en una próxima ronda.
3. **Nada más grave.** Ni el hallazgo previo a la pregunta ni la pregunta ni el eco requieren cambio de voz.

## 7. Observaciones sin acción

- La pregunta se repite como `¿CUÁN ENDEUDADO NACE UN PAÍS QUE ACABA DE INDEPENDIZARSE?` en negro y a 96 px en el clímax. Es eco exacto y cumple A1. Los cuadros disponibles del final (t0248–t0252) corresponden a una construcción anterior de la ESC 9 (aparece «La cuenta de Clay», que ya no está en el guion v7); el eco se comprobó en el código y en `narracion_tiempos.json`, no en un cuadro. Conviene sacar un cuadro a 998 s cuando se vuelva a construir.
- El guion marca la pregunta como «hacia los 0:12»; se midió 13,2 s (`voz_palabras.json` manda).
- Los tiempos de los cuadros se calcularon suponiendo ≈3,9 s entre cuadros (271 cuadros en 1054,4 s), no 4,0 exactos. Error posible de ±0,5 s en las lecturas de pantalla; no afecta a las medidas de voz.
