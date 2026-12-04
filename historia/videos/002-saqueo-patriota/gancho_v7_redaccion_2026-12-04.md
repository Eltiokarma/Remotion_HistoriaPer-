# Ep. 2 · Redacción del gancho v7 «Las dos orillas» (4 de diciembre de 2026)

**Pedido de Gerson, textual:** «vamos con C» (el candidato C de [`gancho_youtube_2026-12-04.md`](gancho_youtube_2026-12-04.md)) y «la
pregunta de la auditoría del gancho de youtube, en vez de "Cómo" "Cuán?": ¿Cuán endeudado nace un país que acaba de
independizarse? En general revisa con el escribidor escribano ese gancho».

**Qué se hizo:** [`guion-v7.md`](guion-v7.md) es una copia de `guion-v6.md` con la ESC 0 nueva y dos cambios mínimos fuera de ella (ESC 2 y
ESC 4). Criterio: skills `escribidor-escribano`, `taller-de-mairena`, `direccion-historia` y `experto-youtube`; `historia/CLAUDE.md`
§1.1·2, §7 y §8. Todo dato se cotejó en `bibliografia/quiroz-2013-texto/Historia_corrupcion_Peru_partes_2_a_6.md`, pp. 130–140.
No se generó voz ni imagen, no se hizo commit y no se tocaron `linea.json`, `escenas.json`, `animatic_*.py`, `voz/`, `src/` ni
`scripts/`.

---

## 1. La ESC 0, frase por frase

**Cómo se estimaron los tiempos.** Velocidades medidas en la toma Higgsfield v6 de la ESC 0
(`narracion_tiempos_higgsfield_v6.json`): ≈ 3,2 palabras por segundo de habla en frases corrientes, ≈ 3,4 en la frase de las
monedas (la v6 equivalente midió 3,7) y ≈ 2,1–2,7 en frases con un año dicho en letras; las pausas escritas salen casi iguales
en la toma (+0,1 s). Ya incluyen que Higgsfield es ~4 % más lenta que ElevenLabs. Contraste con la regla de Gerson de 2,4
palabras por segundo, con pausas: 29 palabras antes de la pregunta dan 12,1 s, y las 98 de la escena, 40,8 s. Las dos cuentas
coinciden. **Son tiempos de voz:** si la escena sigue abriendo con 1 s sin voz (como hoy en `escenas.json`), en el video hay que
sumar 1 s; el informe del gancho propone abrir con voz a los 0,3 s.

| # | Voz (s, est.) | Texto exacto | Palabras | Pausa después |
|---|---|---|---|---|
| 1 | 0,3–3,2 | Londres, octubre de mil ochocientos veintidós. | 6 | 0,5 s |
| 2 | 3,8–7,6 | Todavía en guerra con España, el Perú firma su primer préstamo extranjero. | 12 | 0,4 s |
| 3 | 8,0–11,3 | Por cada cien libras que promete devolver, recibe setenta y cinco. | 11 | 1,2 s |
| 4 | **12,5–15,6** | **¿Cuán endeudado nace un país que acaba de independizarse?** | 9 | 1 s |
| 5 | 16,6–21,9 | Adentro, en Lima, el nuevo gobierno se quedaba con las haciendas de quienes seguían fieles a España. | 17 | 0,4 s |
| 6 | 22,3–28,6 | Quiroz dice que los jefes de la independencia abusaron de la expropiación y del crédito en nombre de la causa patriota. | 20 | 1,2 s |
| 7 | 29,8–34,5 | Y afuera, sumando ese préstamo y el siguiente, al Perú le llegó solo la mitad. | 15 | 0,4 s |
| 8 | 34,9–38,2 | En mil ochocientos veintiséis, el Perú dejó de pagar. | 9 | 3,5 s (M1, el gato) |

- **La pregunta empieza a los 12,5 s de voz** («Cuán endeudado» suena hacia los 12,5–13,3) y termina hacia los 15,6. Hoy suena a
  los 36,3 s.
- **Duración:** ≈ 41,7 s de voz con la pausa final (v6 medida: 39,6 s). La frase 1 es idéntica a la de la toma v6 (medida: 2,9 s).
- **Si Gerson quiere que la pregunta termine antes de los 15 s:** quitar «Todavía» (−0,3 s) y bajar a 0,8 s la pausa de las
  monedas (−0,4 s) la cierra hacia los 14,9. No lo apliqué: «todavía en guerra» es lo que hace raro el préstamo, y la pausa
  es el aire del dato más fuerte del gancho (§8, el respiro después de la prueba).

**Fuentes de cada frase** (todas de Quiroz 2013; las citas, copiadas de la página):

| # | Página y texto |
|---|---|
| 1 | p. 138: «El primer contrato de préstamo externo se firmó en octubre de 1822» |
| 2 | p. 137: «El primer préstamo extranjero, por un monto de 1,2 millones de libras esterlinas»; p. 130: San Martín y Monteagudo, en 1821-1822, «sin conseguir la independencia definitiva del Perú» (y la guerra hasta fines de 1824, Markham 1892, como en la ESC 1) |
| 3 | p. 138, n. 25: un préstamo «que solamente adelantaba 75 de 100 libras contratadas» |
| 5 | p. 130: San Martín y Monteagudo «expropiaron y dilapidaron a la élite mercantil y económica de Lima» en «el periodo 1821- 1822»; p. 131: «Las propiedades agrícolas y urbanas confiscadas a españoles y criollos realistas, fundamentalmente en la región de la costa central» |
| 6 | p. 130: «los líderes y caudillos militares que apoyaron la causa emancipadora abusaron de la expropiación, las corruptelas y el crédito externo e interno en nombre de la causa patriota». La voz es paráfrasis, sin comillas; en pantalla, entre comillas, solo «en nombre de la causa patriota», que es textual |
| 7 | p. 139: «De la suma nominal total de 1.816.000 libras, contratada por los dos préstamos, el gobierno peruano solamente recibió el 50 por ciento» |
| 8 | p. 136: los préstamos «terminaron por declararse impagos casi de inmediato»; p. 140: «el desastre del incumplimiento de los préstamos peruanos de 1826»; V, p. 11 |

Ningún `[VERIFICAR]` queda en la voz. La cifra de 1 200 000 libras pasa a la pantalla (p. 137).

---

## 2. Qué decidí con el escribidor, y por qué (corto)

Fila de largos: 6 · 12 · 11 · 9 · 17 · 20 · 15 · 9. Las más cortas caen donde el gancho gira (la pregunta) y donde cierra
(el impago). Ninguna pasa de 20 palabras.

1. **La pregunta, exacta como la escribió Gerson.** «Cuán» lleva tilde. Su tensión con la frase 2 («Todavía en guerra») es buena:
   el país ya se proclamó independiente y la guerra sigue; la ESC 1 lo explica («Pero faltaba ganarla»).
2. **Frase 2, marco adelante en vez de inciso.** El candidato C decía «El Perú, todavía en guerra con España, firma…»: un inciso
   entre el sujeto y su verbo, lo que más cuesta al oído (escribidor §9.3). Adelantado, el verbo llega sin espera.
3. **Frase 5, «el nuevo gobierno» y «quienes seguían fieles a España».** El C decía «el gobierno de la independencia» y «los
   realistas». «Realistas» todavía no está presentado (la ESC 2 lo define: §8, presentar antes de usar). Y el sujeto es el
   gobierno, no los jefes: el Estado confiscaba, y la mayor parte terminó en oficiales (p. 131); decir «los jefes se quedaban
   con las haciendas» los haría dueños, y eso el libro no lo dice. «Se quedaba con las haciendas» es el mismo verbo de la ESC 2
   («El Estado se quedaba con las haciendas»): el término se repite igual.
4. **Frase 6, «Quiroz dice que…» y «y del crédito».** La misma oración de Quiroz junta la expropiación y el crédito externo e
   interno «en nombre de la causa patriota» (p. 130): es la bisagra de las dos orillas, dicha por el autor, sin dato nuevo.
   «Quiroz dice que» en vez de «Según Quiroz» rompe la fila de oraciones con marco delante (2, 3, 5 y 7 lo llevan).
   «Los jefes de la independencia» es el término de la ESC 2.
5. **Frase 7, la mitad con su base.** «Sumando ese préstamo y el siguiente» dice que la mitad es de los dos préstamos y el 75 de
   100, del primero (§8: dos proporciones de bases distintas nunca juntas sin decir cuál es cuál).
6. **Frase 8, sujeto explícito.** En la frase 7 el sujeto gramatical es «la mitad»; «dejó de pagar» a secas se le colgaría. Se
   repite «el Perú».
7. **Lo que no entró del C:** «en mil ochocientos veintitrés» para el abogado (ESC 4). El 20 de febrero de 1823 es la fecha del
   *Lincoln's Sun* que publicó la opinión (p. 138, n. 25), no la de la opinión, y `linea.json` ya la tiene en `[VERIFICAR]`.
8. **Queda, de gravedad baja:** las frases 7 y 8 cierran en agudo con la misma vocal («mitad», «pagar»). Es el remate seco del
   gancho y lo dejo. Las frases 1, 4 y 8 bajan de 10 palabras: el mínimo de 10 es de la prosa de la app; aquí manda §8 y la
   frase corta de remate.

Taller de Mairena: el ángulo es el del C (lo pedido afuera y lo tomado adentro, a la vez); la escena, el mapa con las dos
ciudades; el dato que se pesa, 75 de 100; el giro, «Adentro»; el cierre, el impago. Experto YouTube: el título A («saqueo»)
se cumple a los 22–28 s con «en nombre de la causa patriota», y el B («llegó la mitad y dejó de pagar»), a los 30–38 s.

---

## 3. Diff de las escenas que cambian y qué se regraba

### ESC 0 — se regraba entera

**Antes (v6, 7 frases):**
> Londres, octubre de mil ochocientos veintidós. [PAUSA 0,5s] Al otro lado del mar, el Perú todavía pelea su guerra de independencia contra España, y no tiene con qué pagarla. [PAUSA 0,6s] Ese mes firma su primer préstamo extranjero: un millón doscientas mil libras esterlinas. [PAUSA 1,5s]
>
> Un abogado de la Corona británica opinó que ese contrato era nulo en la práctica, por usura. [PAUSA 0,5s] Por cada cien libras que el Perú se comprometía a devolver, recibía setenta y cinco. [PAUSA 1,5s] Con un segundo préstamo, el Perú recibió la mitad de todo lo prestado, y casi de inmediato dejó de pagar. [PAUSA 1,2s]
>
> ¿Cómo nace endeudado un país que acaba de liberarse? [PAUSA 4s]

**Después (v7, 8 frases):**
> Londres, octubre de mil ochocientos veintidós. [PAUSA 0,5s] Todavía en guerra con España, el Perú firma su primer préstamo extranjero. [PAUSA 0,4s] Por cada cien libras que promete devolver, recibe setenta y cinco. [PAUSA 1,2s]
>
> ¿Cuán endeudado nace un país que acaba de independizarse? [PAUSA 1s]
>
> Adentro, en Lima, el nuevo gobierno se quedaba con las haciendas de quienes seguían fieles a España. [PAUSA 0,4s] Quiroz dice que los jefes de la independencia abusaron de la expropiación y del crédito en nombre de la causa patriota. [PAUSA 1,2s]
>
> Y afuera, sumando ese préstamo y el siguiente, al Perú le llegó solo la mitad. [PAUSA 0,4s] En mil ochocientos veintiséis, el Perú dejó de pagar. [PAUSA 3,5s]

Cambian 7 de 8 frases (solo la primera queda igual).

### ESC 2 — se quita una frase entera; no hace falta regrabar

**Antes:** «Con una guerra que pagar y sin dinero, los jefes de la independencia tomaron lo que había. [PAUSA 0,5s] Según Quiroz,
abusaron de la expropiación en nombre de la causa patriota. [PAUSA 1s]»

**Después:** «Con una guerra que pagar y sin dinero, los jefes de la independencia tomaron lo que había. [PAUSA 1s]»

Repetía casi palabra por palabra la frase 6 del gancho. Es una frase entera entre dos pausas: en la toma Higgsfield v6 va de
6,08 a 10,28 s (`narracion_tiempos_higgsfield_v6.json`, s02, frase 2), así que **se puede cortar de la toma** (de 5,46 + 1 s
de aire hasta 11,28, unos 4,8 s menos) en vez de regrabar. Hay que oír el empalme. Si suena mal, se regraba la ESC 2.

### ESC 4 — se regraba

**Antes:** «Por eso aquel abogado habló de usura: un interés excesivo, mayor que el que la ley permitía. [PAUSA 2,5s]»

**Después:** «Por eso un abogado de la Corona británica opinó que el contrato del préstamo era nulo en la práctica. [PAUSA 0,4s] El
abogado habló de usura: un interés excesivo, mayor que el que la ley permitía. [PAUSA 2,5s]»

«Aquel abogado» suponía que el gancho ya lo había presentado. Se parte en dos para no pasar de 25 palabras (18 y 13), y la
segunda conserva «habló de usura», así que el ancla `h-usura` no cambia. «Por eso» se sostiene: la frase anterior dice lo que
el abogado juzgó (100 debidas al 6 %, 75 recibidas; p. 138, n. 25). Unos +5 s en la escena.

### Escenas a regrabar

- **s00**, entera.
- **s04** (una frase pasa a dos).
- **s02**: solo un corte en la toma actual; regrabar solo si el empalme no suena.
- Las demás, nada.

### Opcionales (no los hice: cada uno obliga a regrabar su escena)

- **ESC 1, primera frase.** «Ese contrato tiene una historia, y empieza dos años antes.» El gancho v7 ya no dice «contrato» (dice
  «préstamo»), y el último año que oye el espectador es 1826, así que «dos años antes» puede sonar a 1824 hasta que, a los 5 s,
  la voz dice 1820 (y la cámara viaja por el riel a 1820). Arreglo: «Ese préstamo de mil ochocientos veintidós tiene una
  historia, y empieza dos años antes.» Es el único opcional que recomiendo, si se regraba la ESC 1 por otra razón.
- **ESC 4, eco del 75.** «Ahora se entiende el setenta y cinco del principio», antes de «Por cada bono de cien…» (lo propuso
  el informe del gancho). La ESC 4 ya se regraba, pero la repetición del 75 ya agrega el 6 %: no es imprescindible.
- **ESC 5.** «Ahí está la mitad que vimos al principio» sigue valiendo: el gancho v7 dice la mitad. Sin cambio.

---

## 4. Anclas que dejan de existir o cambian

Comprobado con `narracion_construir.frases_del_guion()` sobre `guion-v6.md` y `guion-v7.md`: cada cadena de abajo está en la voz
v6 de su escena y no en la v7.

### `animatic_escenas.py`

| Línea | Escena | Hoy | Qué pasa | Propuesta |
|---|---|---|---|---|
| 113 | s00 | `S.A("Al otro lado del mar")` (`mar_`) | no existe | quitar |
| 113 | s00 | `S.A("un millón doscientas mil")` (`cif`) | no existe (la cifra solo en pantalla) | `S.A("su primer préstamo extranjero")` |
| 113 | s00 | `S.A("Un abogado de la Corona")` (`abo`) | sale de s00 | pasa a s04: `S.A("un abogado de la Corona británica")` (minúscula) |
| 114 | s00 | `S.A("recibía setenta y cinco")` (`s75`) | cambia | `S.A("recibe setenta y cinco")` |
| 114 | s00 | `S.A("Con un segundo préstamo")` (`seg`) | no existe | `S.A("sumando ese préstamo y el siguiente")` |
| 114 | s00 | `S.A("casi de inmediato dejó de pagar")` (`imp`) | no existe | `S.A("el Perú dejó de pagar")` |
| 114, 147, 151 | s00 | `"¿Cómo nace endeudado"` (`preg`, la ficha `PREG` y `S.F`) | cambia | `"¿Cuán endeudado"` |
| 147 | s00 | título de la ficha `¿CÓMO NACE ENDEUDADO UN PAÍS QUE ACABA DE LIBERARSE?` | cambia | `¿CUÁN ENDEUDADO NACE UN PAÍS QUE ACABA DE INDEPENDIZARSE?` |
| 119 | s00 | `S.A("Ese mes firma")` (`fir`, el zoom del mapa) | no existe | `S.A("el Perú firma")` |
| 121, 128 | s00 | `S.A("el Perú todavía")` (Lima se enciende, y su «tic») | no existe | `S.A("Adentro, en Lima")`; el `sub` de Lima, `EL PERÚ, EN GUERRA CON ESPAÑA`, ya no dice lo que la voz dice ahí |
| 240 | s02 | `quiroz(S, S.A("Según Quiroz, abusaron"), …)` (medallón) | no existe | el primer «Quiroz» de la voz pasa al gancho: `S.A("Quiroz dice que")` en s00, o el medallón con la primera mención de la ESC 1 |

Anclas nuevas del gancho que hoy no tienen pieza: «Adentro, en Lima» y «el nuevo gobierno se quedaba con las haciendas» (Lima y
la hacienda con lacre), y «en nombre de la causa patriota» (la cita en pantalla). En s04 no se pierde ninguna:
`S.A("habló de usura")` y `S.F("mayor que el que la ley permitía")` siguen.

Además, en el bloque s00: la ventana `V_BANCO` cierra en `preg - 0.4`, y la pregunta ahora va en medio del gancho; los rótulos
`1 LIBRA = 5 PESOS`, el del abogado (`«NULO EN LA PRÁCTICA», POR USURA`, comillas que no son textuales) y
`1825 · SEGUNDO PRÉSTAMO: LLEGA LA MITAD DE TODO` (pasa a `1822 + 1825: LLEGA EL 50 %`) ya no van en s00.

### `linea.json`

| Hito | Escena | `ancla_voz` hoy | Qué pasa | Propuesta |
|---|---|---|---|---|
| `h-contrato-1822` | s00 | «Londres, octubre de mil ochocientos veintidós» | sigue | — |
| `h-cifra-1822` | s00 | «un millón doscientas mil libras esterlinas» | no existe | «su primer préstamo extranjero»; `balanza-libra-pesos` sale del hito (a s04 o fuera) |
| `h-abogado-1823` | s00 | «Un abogado de la Corona británica» | cambia de escena | `escena: s04`, «un abogado de la Corona británica» (minúscula) |
| `h-75-de-100` | s00 | «recibía setenta y cinco» | cambia | «recibe setenta y cinco» |
| `h-segundo-anuncio` | s00 | «Con un segundo préstamo» | no existe | «sumando ese préstamo y el siguiente» |
| `h-impago-anuncio` | s00 | «casi de inmediato dejó de pagar» | no existe | «el Perú dejó de pagar» |
| `h-usura` | s04 | «habló de usura» | sigue | — |
| `mascotas` M1 | s00 | `despues_de`: «¿Cómo nace endeudado un país que acaba de liberarse?» | no existe | «En mil ochocientos veintiséis, el Perú dejó de pagar» |
| (campo `guion`) | — | `guion-v6.md` | — | `guion-v7.md` |

Hitos nuevos que el gancho pide (no existen): Lima y la hacienda con lacre («el nuevo gobierno se quedaba con las haciendas»,
1821–1822, adentro, Q, pp. 130–131) y la cita («en nombre de la causa patriota», fuera del riel, Q, p. 130). Ninguna ancla de
s02 en `linea.json` usaba la frase quitada.

### Otros archivos con el texto viejo (no los toqué)

- `narracion_construir.py`: lee `guion-v6.md` por defecto; `EMOCION` pide 7 frases en s00, 21 en s02 y 16 en s04, y el v7 tiene
  **8, 20 y 17** (comprobado con su propia función). Sin ese ajuste, el script se detiene.
- `animatic_construir.py`, l. 56 (rótulo del abogado con comillas no textuales) y l. 384 (`pregunta_central`).
- `escenas.json` (`s00`: la pregunta, el arranque de 1 s sin voz, la duración).
- `musica_plan_v1_2026-12-03.md`: s00 entra «en "¿Cómo nace endeudado…?" y en los 4 s del gato»; s04 empieza «De "Por eso
  aquel abogado habló de usura"».
- `fuentes.md`: la pregunta central y el aviso de `h-abogado-1823`, que ahora es de la ESC 4.
