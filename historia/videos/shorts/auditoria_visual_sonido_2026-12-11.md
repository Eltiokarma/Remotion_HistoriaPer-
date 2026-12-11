# Auditoría de sonido y rendimiento de los 9 shorts (2026-12-11)

Etiquetas: **[M]** medido (ffmpeg ebur128/astats sobre `out/shorts/*.mp4`, o sobre stems reconstruidos desde `short.json` con la envolvente de `Short.tsx`); **[O]** observado (cuadros extraídos; transcripción faster-whisper `small` de la voz sola); **[I]** inferido. Nada se escuchó con oído humano.

## 1. Medidas

| Short | Dur. s | LUFS int. | LRA | dBTP | Voz LUFS (rango por clip) | Música bajo voz, dB bajo la voz | Música en respiro 1,2 s (dBFS) | Silencio real | 1.ª palabra | Cuadro 0 |
|---|---|---|---|---|---|---|---|---|---|---|
| sh01 | 44,3 | −16,3 | 4,2 | −3,2 | −16,3 (−15,1…−18,8) | 21,8 | silencio | 1,4 s | 0,36 s | portada |
| sh02 | 45,9 | −16,7 | 5,1 | −2,6 | −16,5 (−15,3…−18,5) | 20,1 | silencio | 2,0 s | 0,49 s | texto tecleándose |
| sh03 | 39,9 | −16,3 | 4,9 | −3,2 | −16,2 (−15,9…−19,4) | 20,1 | silencio | 1,8 s | 0,47 s | portada |
| sh04 | 35,6 | −16,1 | 4,6 | −2,9 | −15,9 (−15,6…−16,1) | 20,8 | −42→−30; −37→−25 | no | 0,55 s | **vacío** |
| sh05 | 36,0 | −16,4 | 3,2 | −3,1 | −16,2 (−15,8…−16,8) | 22,9 | −38→−22 | no | 0,38 s | piña |
| sh06 | 55,0 | −16,0 | 2,8 | −3,0 | −16,0 (−15,5…−16,8) | 20,0 | −37→−28 | no | 0,40 s | pregunta |
| sh07 | 42,2 | −15,9 | 5,0 | −3,2 | −15,8 (−15,5…−16,7) | 20,9 | no hay respiro | no | 0,57 s | **vacío** |
| sh08 | 43,5 | −16,1 | 3,1 | −3,2 | −15,9 (−15,6…−16,2) | 20,5 | −34→−24 | no | 0,38 s | pregunta |
| sh09 | 54,1 | −15,8 | 3,4 | −3,1 | −15,7 (−15,2…−16,0) | 20,8 | −38→−28 | no | 0,53 s | dos iconos chicos |

Los nueve están a −16 ±0,7 LUFS y pico ≤ −2,6 dBTP [M]. La música queda 20–23 dB bajo la voz [M]: cumple §6, en el borde de 20. Sin los clips menores de 3 s (medida poco fiable) la voz es pareja entre episodios (±0,6 LU) [M]. Entradas de música con fundido de 0,6 s y cierres que caen suaves en ≈0,4 s [M].

## 2. Problemas transversales

1. **Bombeo en respiros de 1,2 s (sh04, 05, 06, 08, 09).** La música sube 9–16 dB en 1,2 s y vuelve a bajar [M]. El guion promete «respiro con música −3 dB» y §6 pide sostener el ducking en pausas cortas; `Short.tsx` solo libera 0,6 s tras cada clip (`SUELTA_DUCK`) [O]. Media. Arreglo en el mezclador: unir en `habla()` los tramos de voz separados por menos de 1,5 s y dejar piso de 0,7 en vez de 0.
2. **Cuadro 0 vacío o débil.** sh04 y sh07 empiezan con solo grano; sh09 con dos iconos chicos [O]. El primer cuadro planeado en `gancho_youtube` (etiqueta «VIRREY · 250 000», pilas 100/75) no está. Desde el 24 de agosto de 2026 el contador público cuenta desde el primer fotograma [skill]. Media-grave en sh04 y sh07. Arreglo: la pieza de apertura con `desde: 0`.
3. **Aire inicial.** `inicio: 0.3` más el relleno de la toma deja 0,36–0,57 s sin voz; en sh01, 06 y 08 son 0,3 s de silencio digital (la música arranca en cero) [M]. Leve. Arreglo: `inicio` 0,1.
4. **Silencio deliberado.** Solo sh01–03; sh04–09 declaran `sin-silencio`, contra «al menos uno por video» de §6: decide Gerson. sh01 tiene 1,4 s de música a cero y 1,2 s sin voz, bajo 1,5 s [M].
5. **Fundidos bajo la regla.** Voz 4 cuadros y entrada de sfx 2, contra «mínimo 6» [O]. Leve; 4 cuadros recortan el ataque de palabras que empiezan en el corte [I].
6. **No hay bucle sonoro.** Entre la última y la primera palabra hay ≈2 s (tarjeta 1,5 s + arranque) [M], aunque `gancho_youtube` promete empalme [O].
7. **Tarjeta final de 1,5 s** con título de 2–3 líneas y minuto: se lee justo, sin llamada hablada [O]. Leve: `cola` +0,5 s.
8. **Nota final** (−10 dB): −19/−21 dBFS RMS sobre tarjeta muda, 3–5 dB bajo la voz, empieza después de la última palabra [M]. Sin problema.

## 3. Por short

**sh01.** Leve: silencio de 1,4 s corto; `silencios` 30,80–32,40 y `pausa` del clip h a 1,5. Leve: clips g (−18,8) y h (−17,4) bajos; +2 dB. Gancho bueno: voz y título desde el cuadro 0; 44 s adecuado.

**sh02.** Leve: clips b, h y n (−18,5/−17,8/−17,9) bajos. Media: en el cuadro 0 el texto ya va por «SU LIBR» y el subtítulo repite lo tecleado [O]; ocultar subtítulos en ese plano. Silencio de 2,0 s con hospital retirado antes de «Murió»: correcto.

**sh03.** Leve: clip f «y perdió» (−19,4) 3 dB bajo; subir 3. Silencio 32,96–34,76 con viento −38 dB: cumple [M]. Leve: el subtítulo no lleva punto tras «1758». Gancho: portada desde el cuadro 0.

**sh04.** Media: cuadro 0 vacío; contador en 0 a 0,5 s. Arreglo: apertura con `desde: 0`. Media: bombeo de +11,5 dB en 8,15–9,38 y 26,68–27,88. Arreglo: convertir el primero en silencio real tras «Murió antes de llegar a Lima»: `silencios: [{desde: 8.0, hasta: 9.6}]` y mantener `soplo` a 8,05. Es el dato más fuerte y el short quedaría con su único silencio.

**sh05.** Media: música +16 dB en 20,42–21,62; piso de ducking (punto 1). Leve: el sfx `37-sello-d-seco` dura 0,24 s, pico −15,7 dBFS y cae dentro de la voz [M]: db −14→−8 o a una pausa. Verificar de oído «quintarla» (whisper oyó «quitarla»; manda el subtítulo) [I].

**sh06.** Leve: 55 s, el más denso y sin silencio. Propuesta: hueco de 39,95–41,45 como silencio real tras «casi seis» (decisión de Gerson). Leve: falta el punto en «esos 10. La segunda». Verificar de oído «el gasto» (whisper oyó «al») [I]. Gancho: pregunta de 4 líneas, legible pero lenta.

**sh07.** Media: voz de 0,3 a 39,9 s sin hueco mayor a 0,15 s [M]; falta respiro ante el dato fuerte. Arreglo: `pausa: 1.0` en el clip e (antes de «Por cada bono de 100»). Media: cuadro 0 vacío y 1,5 s con solo «PROMETE DEVOLVER 100 LIBRAS» chico; las pilas entran después [O]. Media (título): «Pidió 100, recibió 75» no coincide con la voz («promete devolver 100, recibe 75»); usar «Por cada 100 libras prometidas, recibió 75». El clip a termina en pleno sonido (−10,6 dB); la transcripción no muestra sílaba perdida [O]. Leve: falta el punto tras «1822».

**sh08.** **Grave: palabra colada.** Entre 29,46 y 30,0 se oye «Tony Gibbs» entre «…en su diario» y «Habló con el arriero»; el subtítulo no la tiene [M]. La fuente (`002·s06`, 58,06–58,86) dice «la casa inglesa Anthony Gibbs»; el clip h empieza en `recorte_desde` 58,28, dentro de la palabra. Arreglo: inicio a ≈59,15 (el silencio de la fuente va de 58,86 a 59,30) en el banco de esa frase; el short baja 0,45 s. Media: bombeo +9 dB en 24,33–25,53; el `metal` (24,23) arranca 0,1 s antes del fin de la voz: moverlo a 24,45.

**sh09.** Media: cuadro 0 casi vacío; música +10 dB en 44,03–45,23. Leve: el último clip termina −20,6 dB bajo el nivel del clip con la fuente aún sonando (−28 dB): la última sílaba de «Estado» puede quedar recortada por el fundido [I]; añadir 0,1 s de cola. 54 s: publicar tarde.

## 4. Gancho y retención

- **Duración** [I]: 35,6–55,0 s, mediana 43,5. El skill (30 nov 2026) no fija un largo recomendado para Shorts. sh06 y sh09 tienen 8–10 datos por minuto (excepción `ensenar`) y ningún silencio: más riesgo de abandono. Los cuatro primeros, ≤45 s.
- **Títulos**: los de `gancho_youtube` caben en 50 caracteres; corregir sh07.
- **Plataforma** [skill]: Shorts y largos corren en recomendadores separados; los puentes son «video relacionado» y comentario fijado. Desde octubre de 2026 el feed reduce el alcance de resubidas sin cambios significativos: la semana 5 («rehacer con otro primer cuadro») puede contar como resubida; cambiar también voz o estructura.
- **Orden**: mantener el de `gancho_youtube` §3 con tres condiciones: sh04 con el cuadro 0 arreglado, sh07 con respiro, sh08 sin «Tony Gibbs». Si sh07 no se arregla, adelantar sh03 y pasar sh07 a la semana 3. sh06 y sh09 al final, sh02 último.

## 5. Arreglos por orden

1. sh08: inicio del clip h (grave).
2. Mezclador: piso de ducking 0,7 con huecos <1,5 s unidos; `FADE_VOZ` 6; entrada de sfx 6 cuadros.
3. sh04, sh07, sh09: apertura en el cuadro 0; `inicio` 0,1 en todos.
4. sh04 silencio de 1,6 s; sh07 pausa de 1,0 s; sh01 silencio a 1,6 s; sh06 silencio de 1,5 s.
5. Normalizar clips cortos (sh01 g/h, sh02 b/h/n, sh03 f) y puntos faltantes (sh03, sh06, sh07).
