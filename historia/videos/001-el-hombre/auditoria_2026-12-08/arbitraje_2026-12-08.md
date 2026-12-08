# Arbitraje de la auditoría en paralelo · Prólogo · Alfonso W. Quiroz (001-el-hombre) · 2026-12-08

Árbitro: agente intermedio que no hizo ninguna de las cinco auditorías (tipografía, audiovisión, audiovisión-2, alineación, color).
Procedimiento: `producir-episodio/SKILL.md` §4. Orden de autoridad: decisiones de Gerson → innegociables §1.1 → enseñar (§8) → emoción (§3) → regla del skill.
Solo se escribió este informe. No se tocó código, `escenas.json`, `roadmap/` ni R2.

**Veredicto:** el Prólogo no está listo para el render final. Hay 7 cambios que lo bloquean. Los otros hallazgos son de oficio y se aplican en una pasada. Cuatro propuestas de las auditorías chocan con decisiones de Gerson y se descartan o pasan a **[Gerson]**.

## 0. Nota de método para quien aplique los cambios

- `escenas.json` **se genera** con `videos/001-el-hombre/animatic_construir.py` (líneas 1–8, 402–488). Todo cambio de capas, rótulos, `sfx`, `excepciones` y `audio` se hace **en el script** y se regenera. Si se edita solo el JSON, la próxima corrida lo pisa.
- Los `nivel` de música salen de `diseno/escenas-P2.json` (script, línea ~459: `nivel = (a_.get("musica") or {}).get("nivel", 0.34)`). Para cambiarlos, añadir un diccionario de niveles en el script.
- Los rótulos de franja (ficha, tira, pie) los coloca `a_carriles()` (script, líneas 468–479): `y = 1040 − 44·n_líneas (− 6 tira)`. De ahí viene el fallo de zona segura que dos auditorías ven.
- `musica_construir.py` lee `cola_s` de `escenas.json`. Tras cambiar `cola_s` hay que regenerar las pistas (`python3 historia/videos/001-el-hombre/musica_construir.py s10 …`).
- Las auditorías de alineación y tipografía citan números de línea distintos. Los de alineación apuntan bien al script; los de tipografía apuntan al JSON generado.

## 1. Verificaciones propias (marcadas ✔ en la tabla)

| # | Qué | Cómo | Resultado |
|---|---|---|---|
| V1 | s08 «+ SU CIFRA» sobre las etiquetas (6:58) | cuadro del mp4 a 418 s | **Confirmado.** «+ SU CIFRA» cae encima de la línea 2 de II («1821–1849») y de IV («1860–1879»). Además FERROCARRILES (borde derecho) y HASTA 2000 (izquierdo) se tocan. |
| V2 | s09 placa de Ulloa sobre «SIRVE PARA REFINAR LA PLATA» y margen de «MERCURIO» (7:44) | cuadro a 464 s | **Confirmado.** El texto queda cortado en «…LA PLAT». «MERCURIO / LA ÚNICA MINA…» arranca en x ≈ 38 px (1080p), fuera del margen duro. |
| V3 | s06 placa de París y torre Eiffel (3:58) | cuadro a 238 s | **Confirmado a medias.** La placa llega a x ≈ 1872 (> 1824). Su borde inferior (y ≈ 314) toca la punta de la torre (y ≈ 310), pero no la «decapita»: es leve en eso y grave solo por el margen. |
| V4 | s03 pregunta descentrada (1:59) | cuadro a 119 s + código | **Confirmado y explicado.** La pregunta está en x = 960 en el script, pero la cámara de s03 es `x 1040, escala 1.16`. Posición en pantalla = (960 − 1040)·1,16 + 960 ≈ 867. Se arregla con x = 1040, no con `empuje`. Las placas rojas siguen visibles como fantasma bajo la pregunta. |
| V5 | Rótulos de franja fuera de zona (G2 de tipografía) | stills 1080p `out/tipo/tipo_95/130/456.png`, medición de filas | **Confirmado.** Ficha PUCP: caja de y ≈ 952 a 1068. En los stills de 2 líneas la caja llega a 1056–1079. La regla dura de COMPOSICION_PANTALLA falla por encima de 1040 y avisa entre 984 y 1040. |
| V6 | El tema de s10 se corta (a-v2 G1) | `ffprobe` + `volumedetect` + `escenas.json` | **Confirmado.** `s07-tema.mp3` dura 27,5 s. Entra en 468,2 y el video termina en 480,7: suena 12,5 s. La música está a −21 dB hasta 480,3 y cae a −26,7 en los últimos 0,15 s. Termina en fade, sin haber llegado a su cierre. |
| V7 | Quena y bombo de otro video en s07–s09 (a-v2 G2) | `musica_construir.py` PLAN + `scripts/generar_audio.py` | **Confirmado por código.** PLAN usa `000-quiroz/musica/s07-objeciones`, `s08-cuenta`, `s10-serie`, `s06-pregunta`. `m000_s07` mete `quena(MELODIA[:7])` (la melodía del tema) y bombo; `m000_s10` mete la quena sobre la cordillera; `m000_s06` mete bombo. Viola §1.3 y Mu9. |
| V8 | No existe el tope de +5 dB (Mu2) | lectura de `MezclaEscena.tsx` | **Confirmado por código.** Con `duck_db` −15 el factor en habla es 0,178 y en pausa vuelve a 1 (+15 dB), con `SUELTA_S` = 1,1 s y sin tope. Coincide con las colas de +10 a +15 dB que miden las dos auditorías de sonido. |
| V9 | `+ SU CIFRA` es intencional | `storyboard-v2.md` línea 222 (beat 8.6) | **Confirmado.** «Cada tramo tendrá su cifra; todavía está vacía». No se quitan: se reubican. |
| V10 | Los ambientes se quitaron a propósito | script línea ~460 y `lecciones.md` E1 | **Confirmado.** Gerson, 29-nov: «estática en todo el video». Los ambientes sintetizados salieron «hasta tener grabaciones reales». |

No verifiqué por mi cuenta (quedan como medidos o observados por una sola auditoría): la sincronía de los efectos (+0,2 s), los niveles de música bajo la voz (las dos auditorías de sonido coinciden entre sí), y los contrastes de color (un solo auditor, con método claro).

## 2. Tabla consolidada de hallazgos

Convención: A = auditoría que lo pide. «Contra» = auditoría o regla que lo contradice. Gravedad final del árbitro.

| ID | Hallazgo | A | Contra | Final |
|---|---|---|---|---|
| H01 | Rótulos de franja (ficha/tira/pie) fuera de zona segura: cajas hasta y 1056–1079 | tip G2; alin L5 | — (alin permite hasta 1040 como «aviso»; tip pide 984) | **Grave** ✔V5 |
| H02 | s08: «+ SU CIFRA» pisa las etiquetas; placas a cinco alturas; FERROCARRILES/HASTA 2000 se tocan; guías cruzan años; color salmón fuera de paleta | tip G1, M1, M2; alin G1, M1; color H8 | tip G1 («quitar») vs storyboard 8.6 | **Grave** ✔V1, V9 |
| H03 | s09: placa de Ulloa corta «…LA PLAT»; placa de Mercurio en x < 70 | alin G3, G4 | — | **Grave** ✔V2 |
| H04 | s07–s09 con quena y bombo de otro video (reservados al tema) | a-v2 G2 | — | **Grave** ✔V7 |
| H05 | s10: el tema se corta a los 12,5 s de 27,5, antes de su acorde final | a-v2 G1 | — | **Grave** ✔V6 |
| H06 | La música sube +7 a +15 dB en las colas de escena (falta el tope de +5 dB, regla de Gerson Mu2) | a-v H3; a-v2 M1 | — | **Grave** (decisión de Gerson sin implementar) ✔V8 |
| H07 | Música 25–29 dB bajo la voz en s04–s09 (regla: 20–24) | a-v H2; a-v2 M2 | magnitud: a-v pide ×2 en s06–s08; a-v2 pide solo +2 dB | **Grave** (Mu3 de Gerson). Se resuelve con medida: ver cambio 7 |
| H08 | s06: placa de París fuera de margen y pegada a la torre | alin G5; tip M3b | tip propone x 1380, que la saca de pantalla (ancho ≈ 680) | **Media** ✔V3 |
| H09 | s06: «REGRESIÓN» pegada al borde de la hoja | alin G6; tip M7 | — | **Media** |
| H10 | s03: la pregunta central está 93 px a la izquierda | alin M9 | — | **Media** ✔V4 |
| H11 | s07 gráfico: colonia/república solo por matiz (1,08:1) y puntos rojos 2,30:1 | color H1, H2 | color propone aclarar la zona roja: choca con su propio aviso (el punto rojo baja a 1,91:1) | **Media** |
| H12 | Años de la regla (s00 y s08) en ocre sobre madera, 3,05–4,33:1 | color H3 | — | **Media** |
| H13 | Placas ancladas a la imagen salen del margen al moverse la cámara (s05 «ABONO PARA EUROPA», s09) | alin M7, G4 | — | **Media** |
| H14 | s07: la cita textual está en versales sin forma de cita; su página sale 10 s antes | tip M5 | — | **Media** (rigor §1.1·2) |
| H15 | s02: el pie de la cita (P. 15) flota sin respaldo | tip M4 | — | **Media** |
| H16 | Cuerpos pequeños: ficha l2 = 22 px, tira l2 = 19,7 px, pie 21 px, cita pie 19 px | tip G3 | tip pide piso de 28–30: choca con §24.2 de Gerson (26 px en nivel 3); tip L5a (interletrado) choca con la ficha de la serie | **Media** (corregida a 24–26) |
| H17 | Efectos: ~0,2 s antes del contacto (síncresis), ráfagas del mismo archivo, cero efectos en s04/s06/s07/s09, volúmenes muy bajos | a-v H4, H5, H8; a-v2 L5 | a-v2 L5 (mover monedas al pulso) vs a-v H5 (s00 coincide con la imagen) | **Media** |
| H18 | s08: placa «MARCOS CUETO» bajo el libro y no bajo el retrato; cita pegada a la placa y que pasa de 984 | alin M6; tip M8 | — | **Media** |
| H19 | s07: tarjeta «NUNCA APOYÓ…» pegada a la esquina y fuera de 1824 | alin M5 | — | **Media** |
| H20 | s08: fila de chips de borde a borde (70–1850) | alin M8 | — | **Media** |
| H21 | `estado_musica` y excepción `estados-musica` obsoletos | a-v H10; a-v2 L1 | — | **Media** (el validador silencia la regla) |
| H22 | s07: el silencio de 5:44 está bien, pero la música previa está muy baja para que se sienta | a-v H6; a-v2 L3 | — | **Media** (se arregla con H07) |
| H23 | s02: tira «LA DISCIPLINA DE LA PISCINA…» a 18,3 c/s (> 17) | tip L2 | — | **Media** (regla de §5) |
| H24 | Origen y licencia de pistas sin anotar (4 pistas sin maestro; Suno sin enlace) | a-v2 M6 | — | **Media** → **[Gerson]** |
| H25 | Sin spotting a los beats; s04 capas 12 s antes; «solo el fondo» 4 s tarde | a-v2 G3 | a-v2 pide además s01 «ausente» y s03 «suspenso»: choca con la música continua de Gerson (5-dic) | **Media** (no grave) |
| H26 | s03: afiches en rojo sin significado de la gramática | color H4 | tip («qué funciona»: carteles Oswald sobre rojo) | **[Gerson]** |
| H27 | Sin ambientes ni fuera de campo | a-v H1 | Gerson (29-nov) los quitó por «estática» | **[Gerson]** |
| H28 | s04: título a y = 38 (22 px del borde) | tip M3a; alin M4 | alin dice a la vez «no tocar las franjas de 300 px» | **Media** → **[Gerson]** (opción) |
| H29 | s08 saturación: 22 cajas de texto, cadena de 5 nodos | alin G2 | §8 (tableros que acumulan); storyboard 8.6; `composicion_comprueba` da 0 avisos | **Leve** (decisión, no cambio) |
| H30 | s03 placas 43 px a la izquierda; s00 ejes; s07 periódicos/libro; s05 lujos/Estado; s01/s02 libro y medallón; s00 cadena de 4; saltos de posición del libro | alin L1–L4, L7, L8; M2, M3, M11 | — | **Leve** |
| H31 | s07 cinta de presidentes recorta palabras en los bordes; gráfico muy chico | alin L6 | — | **Leve** |
| H32 | `ficha` de 2 líneas muestra una caja negra vacía con cursor | tip L1 | — | **Leve** |
| H33 | Tarjeta s10: «1758» con cifras de estilo antiguo | tip L4 | — | **Leve** |
| H34 | Excepción `paleta` s00–s09 desactiva el chequeo; tres hex sueltos | color H5 | — | **Leve** |
| H35 | Otros de color: subrayado rojo s00 1,43:1; `¿IMPUNES?` por matiz; mostaza de s06; saltos de luminancia en cortes; cubierta roja del libro | color H6, H7, H9–H12 | color H10 (alargar fundidos) vs contraste creciente de Block y J/L de Gerson | **Leve** (H10 y H11 sin cambio) |
| H36 | s00: música inaudible los primeros 5 s (fundido horneado de 1 s) | a-v2 M5 | — | **Leve** |
| H37 | s01 «nadador» sobre la muerte; el motivo de Quiroz no vuelve | a-v2 M3 | — | **Leve** → **[Gerson]** (de oído) |
| H38 | El tema entra bajo la voz (duck −12) | a-v2 M4 | su arreglo (`voz_retraso_s` 8,5) rompe la sincronía voz-tarjeta (§8) | **Leve** (otro arreglo) |
| H39 | Hueco de 0,4 s en s08 y en s04 | a-v H9; a-v2 L2 | — | **Leve** (se resuelve con H04 y H07) |
| H40 | Corte s09→s10: pausa de ~0,6 s antes del tema, sin declarar | a-v H7; a-v2 L4 | — | **Leve** (declarar) |
| H41 | Texto: fuente escrita de tres maneras; portadas con texto de 11–14 px; interletrado; espacios indivisibles | tip M6, L3, L5 | M6: la tira de fuente de s00 la aprobó Gerson en P7; L5a: la ficha de la serie | **Leve** (solo separadores y espacios indivisibles) |

## 3. Contradicciones y decisiones del árbitro

1. **Ambientes (a-v H1, «grave») contra Gerson.** Gerson quitó los ambientes sintetizados el 29-nov y E1 exige grabaciones o biblioteca real. La auditoría propone los de `ambiente/higgsfield/`, que son generados y de origen no demostrado como real. Se **degrada a [Gerson]** y no bloquea. E2 dice que la mesa suena seca, así que el vacío es una decisión, no un olvido.
2. **«Subir la música» (a-v H2) contra «bajarla» (a-v2 M2 pide solo +2 dB).** Ambas miden s06–s09 a 27–29 dB bajo la voz y la regla de Gerson es 20–24 (CLAUDE §6, Mu3). Subir 2 dB deja 25–27: no cumple. Se descarta la magnitud de a-v2 y se usa el criterio de a-v (llevar a ≈ 22–23 dB), pero **se aplica después** de H04 (cambio de pistas) y H06 (tope), porque subir el nivel con el motor actual agranda el bombeo. Se re-mide al final.
3. **Tope de +5 dB (a-v, a-v2) contra el ducking de 20–24 dB.** No chocan. El ducking es lo que baja la música bajo la voz. El tope limita cuánto sube en las pausas (Mu2, Gerson). Se implementan juntos. Los respiros que el plan declara libres escapan al tope (Mu2): solo s05 (el acorde, Mu4) y s10.
4. **Spotting (a-v2 G3, grave).** Se degrada a media. Gerson decidió el 5-dic música de punta a punta, de biblioteca, con estados. a-v2 pide además que s01 esté «ausente» hasta «Estos videos…» (según un `estado_musica` ya obsoleto) y un «suspenso» en s03. Eso contradice la música continua y se **descarta**. Se conservan los anclajes que sí enseñan: s04 (las tres capas con su frase, `musicalizacion.md` §1) y s05 (el acorde en `hallazgo`).
5. **`voz_retraso_s` de 2,2 a 8,5 s (a-v2 M4).** Se **descarta**. Retrasa 6 s la voz de «Próximo episodio» respecto de la tarjeta y rompe «cada imagen llega con su palabra ±0,5 s» (§8). En su lugar: más `cola_s` (H05) y `duck_db` del tema de −12 a −8, de modo que la frase de quena se oiga completa después de la voz (que dura 3,77 s).
6. **Monedas de s00 al pulso (a-v2 L5) contra sincronía con la imagen (a-v H5).** Se **descarta** a-v2: el golpe debe caer en el contacto visual (E3). a-v mide s00 dentro de ±0,1 s. Solo se evita apilar cuatro golpes (a-v H8).
7. **Quitar «+ SU CIFRA» (tip G1) o dejar uno (alin G1) contra el storyboard 8.6.** Se **descartan ambas**: la promesa «cada tramo tendrá su cifra, todavía vacía» está diseñada por Gerson. Se conservan los cinco, reubicados bajo las placas. Color de H8: el salmón se queda (pasa C2 con 5,9:1); se nombra en el script como constante.
8. **Piso de 28–30 px (tip G3) contra §24.2 de Gerson (26 px).** Se limita a lo coherente: ficha l2 ≥ 26 (hoy 22), tira l2 ≥ 24 (hoy 19,7), pie ≥ 24 (hoy 21), cita pie ≥ 24 (hoy 19). No se sube la base de la ficha a 30. **Interletrado (tip L5a):** se **descarta** el cambio de 0,12–0,14 em a 0,08: es el carácter de la «ficha a máquina» de la serie (§1.3).
9. **Etiquetas de s08, jerarquía invertida (tip M1) contra anchos iguales (alin M1).** Subir `size` a 28 daría placas de hasta 540 px sobre un paso de 335. Compromiso: `size` 22–24 (línea 1 ≈ 24–26 px, ya mayor que 22), centros separados a paso 385 (x = 190 … 1730, dentro de 96–1824), línea 2 de la quinta placa recortada («HASTA 2000 / ESTADO CAPTURADO», sin «X ·» solo si el libro no pide el numeral; si lo pide, partir en dos líneas). Comprobar con `node revision/cajas.mjs 001-el-hombre`: separación ≥ 24 px y ninguna placa pisa a otra.
10. **Placa de París (tip x 1380 / alin x 640).** Gana alin: tip pondría una placa de ≈ 680 px con borde izquierdo en 1380, es decir hasta x ≈ 2060. Esquema C: texto en el tercio izquierdo, torre libre a la derecha.
11. **Color H1: recolorear la zona roja.** Se **descarta** el recoloreo (`#5a2520`): el propio auditor mide que empeora el punto rojo (1,91:1) y el componente dice que «el rojo no puede ser el fondo». Se conservan los rótulos `COLONIA`/`REPÚBLICA` y el relleno claro del punto. Esos rótulos además enseñan (§8).
12. **Saturación de s08 (alin G2) contra §8.** Gana §8 (tableros que acumulan). No se parte la hoja. Se aplican los cambios de H02 y se mira, en el render de revisión, si la placa anterior conviene atenuar al 0,55 (P27). Se declara como decisión en `intencion`.
13. **Fundidos más largos en los cuatro saltos de luminancia (color H10).** Se **descarta**: los cortes J/L de 12 y 15 cuadros son regla de Gerson y los saltos coinciden con cambio de bloque.
14. **Afiches rojos de s03 (color H4) contra «qué funciona» de tipografía.** No se puede cerrar con el orden de autoridad solo: Gerson escribió «rojo: corrector, culpa, castigo. Nada más» (resuelta 3), pero también aprobó los afiches como objetos de época (`texto-repite-voz` s03). Pasa a **[Gerson]**.

## 4. Lista ordenada de cambios

Marca: **[V]** = el árbitro lo verificó; el resto lo toma de la auditoría indicada. Todas las rutas son relativas a `historia/` salvo indicación.

### PRIORIDAD 1 · graves, bloquean el render final (7)

**1. Rótulos de franja inferior dentro de la zona segura** [V5]
- Qué: ficha, tira y pie no pueden pasar de y 984 (texto) ni de 1040 (caja, límite duro). Objetivo: borde inferior de la caja en y ≈ 1000, texto dentro de 984.
- Dónde: `videos/001-el-hombre/animatic_construir.py`, `a_carriles()` (líneas 468–479): sustituir `r["y"] = 1040 − 44·n − …` por un cálculo desde el borde inferior (alto = 44·n + relleno 24; y = 1000 − alto). Los `rot(...)` de capas con y 880–860 (cita, pie de Braudel, pie de s07) se revisan aparte (ver 15 y 18). Para que no vuelva a pasar en otros videos: en `src/components/texto/Rotulos.tsx` (`anclaje`) permitir `bottom: 1080 − 984` en las formas ficha/tira/pie y que `Caja` (padding 12/18) cuente dentro.
- Motivo: tip G2 (15 de 17 rótulos fuera de zona), alin L5; COMPOSICION_PANTALLA «abajo 1040 es fallo».
- Se comprueba: stills 1080p de los 17 momentos de `out/tipo/` con la medición de filas de V5: ninguna caja pasa de 1010; `scripts/composicion_comprueba.py --todo`.
- Nota: si Gerson hace subtítulos nativos en esa franja (§10 pendiente), hay que decidir quién gana (ver [Gerson] 6).

**2. s08, cadena del botín, reordenada** [V1, V9]
- Qué:
  - las cinco placas a la misma `y` (tope 730–740) y mismo ancho (≤ 345), centros a paso 385 (x = 190 … 1730);
  - `+ SU CIFRA` ×5, bajo cada placa a `y` ≈ 880 (debajo del borde más bajo, ≈ 830), mismo `x` que su placa;
  - «EL BOTÍN: LO QUE SE REPARTÍA…» baja de y 900 a ≈ 940 (dentro de 984);
  - etiquetas con `size` 22–24 (línea 1 ≈ 24–26 px, mayor que la línea 2 de 26 solo si se acorta; ver nota); recortar la línea 2 de la quinta placa;
  - hilos punteados (`flecha`) terminan 14 px antes de la línea de años, sin cruzarla;
  - `#f3a08c` pasa a una constante con nombre (`ROJO_CLARO`) y se documenta como «rojo aclarado para pasar C2».
- Dónde: `animatic_construir.py`, bloque s08 (líneas ~351–376).
- Motivo: tip G1, M1, M2; alin G1, M1; color H8. Rigor visual: nada tapa nada (P4/P5).
- Nota de jerarquía: la línea 2 de la etiqueta está fija en 26 px en `src/escenas/Mesa/Escena.tsx` (línea 93). Con `size` 22, la línea 1 queda en 24 px y aún por debajo de la 2. Opción si se quiere la jerarquía correcta: `size` 24 y línea 2 a 24 px solo cuando `size` < 26 (cambio en `Etiqueta`), pero eso toca el motor: lo decide el orquestador.
- Se comprueba: cuadro a 6:58 y 7:03; `cajas.mjs` sin solapes, ≥ 24 px entre placas; ya no se lee «+. SU CIFRA1860».

**3. s09, placas de Huancavelica** [V2]
- Qué:
  - placa de Ulloa: borde izquierdo en x = 1280, arriba en y ≈ 700;
  - «SIRVE PARA REFINAR LA PLATA»: x izquierdo = 640, y ≈ 760, ancho ≤ 600 (termina a 1240);
  - «MERCURIO / LA ÚNICA MINA…»: sube a y ≈ 300, borde izquierdo en 640 (esquema B en escalón). Si queda anclada a la imagen, x de caja ≥ 150 para compensar el empuje de cámara de 1,04, y línea 2 «LA ÚNICA MINA DE AMÉRICA».
- Dónde: `animatic_construir.py`, bloque s09 (líneas ~380–395).
- Motivo: alin G3, G4.
- Se comprueba: cuadro a 7:39 y 7:44: nada en x < 96, ninguna placa tapa texto de otra.

**4. Quitar la quena y el bombo del video 000 de s07, s08 y s09** [V7]
- Qué: reemplazar en el PLAN las pistas `000-quiroz/musica/s07-objeciones`, `s08-cuenta`, `s10-serie`, `s06-pregunta` por pistas **sin quena ni bombo** de la biblioteca (`musica/BIBLIOTECA.md`): candidatas `ep1-respiro_v1` (arpa, sin picos; sol menor) y `ep1-tension_v2` (mi menor, sin percusión si se usan los stems sin Percussion/Woodwinds). Empalmar tonalidades con s06 (fa mayor) y s10 (la menor): < 2 semitonos entre escenas (lecciones, resuelta 6).
- Dónde: `videos/001-el-hombre/musica_construir.py`, PLAN líneas 27–29; regenerar `python3 historia/videos/001-el-hombre/musica_construir.py s07 s08 s09`.
- Motivo: a-v2 G2; §1.3 («el tema suena solo al final»), Mu9. Conserva la música continua (Gerson, 5-dic). La elección se oye: ver [Gerson] 3.
- Se comprueba: `ebur128`/`silencedetect`: sin huecos < −50 dB salvo el silencio de s07 (corta la música a −78 dB) y el corte s09→s10; cuadro de energías sin el «engranaje que se traba» (5:58–6:11).

**5. s10: que el tema llegue a su cierre** [V6]
- Qué:
  - `cola_s` de s10 de 6,5 a ≈ 12 s (el acorde con bombo cae en 15,0 s del archivo = 483,2 s del video; dejar ≥ 3 s sonando y un fundido de 1–2 s). Duración final ≈ 485 s (8:05);
  - `duck_db` del tema de −12 a −8, para que la quena (entra en el segundo 2,25 del archivo, ≈ 470,45) se oiga al terminar la voz (3,77 s);
  - declarar en `estado_musica` de s10: «el tema entra en `cerrar` tras 0,5 s de silencio propio del archivo» (a-v2 L4).
- Dónde: `escenas.json` s10 (en el script, se parte de `diseno/escenas-P2.json`: añadir `esc["s10"]["cola_s"] = 12.0` junto a la línea de s04, ~línea 418; y `esc["s10"]["audio"]["duck_db"] = -8`). Regenerar subtítulos/capítulos si dependen de la duración (`publicacion.md` no cambia: los capítulos van antes).
- Motivo: a-v2 G1; Mu7, §6 («ningún sonido sale en seco»). El P7 de Gerson pidió «margen sobre el umbral de anuncios»: alargar solo suma margen.
- Se comprueba: `volumedetect` de los últimos 6 s con el acorde audible y fundido de ≥ 6 cuadros; cámara de la tarjeta sigue «5 % en 13 s» (revisar su ritmo con la nueva duración).

**6. Tope de +5 dB en las pausas de la voz (Mu2, Gerson)** [V8]
- Qué: en `volumen()` de `MezclaEscena.tsx`, limitar el retorno de la música a +5 dB sobre su nivel con voz (factor máximo = `duck · 10^(5/20)`, no 1), con subida en 1,5 s en vez de 1,1 s (`SUELTA_S`), y una prop `audio.respiro_libre` (lista de beats o tramos) que lo levante. Declarar libres: s05 (el acorde, Mu4, `hallazgo`) y s10 (tema). No tocar el silencio de s07.
- Dónde: `src/components/audio/MezclaEscena.tsx` (líneas 20–23 y 90–99). Es motor: lo hace el orquestador. Documentar en `src/esquema.ts`.
- Motivo: a-v H3; a-v2 M1; `lecciones.md` Mu2 [Gerson]. Hoy sube +7 a +15 dB en 7 de 9 cortes.
- Se comprueba: con el mismo método de las auditorías (música sin voz por ventanas de 0,25 s), ninguna cola sube más de 5 dB, salvo s05 y s10; escuchar el corte 0:26,5 y 1:00.

**7. Nivel de la música bajo la voz: 20–24 dB** (hacerlo **después** de 4 y 6)
- Qué: partiendo de los valores medidos (a-v, en pausas; a-v2, resta de voz) llevar a ≈ 22–23 dB. Valores de partida (a reajustar al medir): s04 0,31 → 0,39; s05 0,40 → 0,53; s06 0,29 → 0,55; s07 0,34 → 0,60; s08 0,34 → 0,64; s09 0,34 → 0,51 (con la pista nueva puede variar). s00–s03 (22–24,5 dB) no se tocan. En s07, que antes del silencio de 5:44 la música esté audible (sube 3–4 dB en los 6 s previos a `sil_desde`, a-v2 L3).
- Dónde: diccionario de niveles nuevo en `animatic_construir.py` (línea ~459) que sobreescriba el valor de `escenas-P2.json`.
- Motivo: a-v H2, H6; a-v2 M2, L3; Mu3 [Gerson].
- Se comprueba: repetir la medición de la tabla de a-v (diferencia voz − música en pausas ≤ 24 y ≥ 20 dB en cada escena); `npm run validar -- 001-el-hombre` sin aviso de `ducking`.

### PRIORIDAD 2 · medias (se aplican antes del render final, no lo bloquean por sí solas) (16)

**8. s06 placa de París.** `animatic_construir.py` línea ~300: `txt([...], 1500, 260, 600, …)` → x = 640 (tercio izquierdo), y ≈ 330, ancho ≤ 600. Se comprueba con cuadro a 3:58: placa a la izquierda, torre libre, nada > 1824. (alin G5; tip M3b descartado en su valor) [V3]

**9. s06 «REGRESIÓN».** Línea 318: `txt("REGRESIÓN", 180, …)` → x = 280 (≈ 100 px de aire interior; a la derecha de la hoja hay 143). Alinear el rótulo rojo «A SIMPLE VISTA: RUIDO» a la misma banda `y`. (alin G6; tip M7)

**10. s03 pregunta centrada.** Línea 185: `txt("¿El país…?", 960, 470, …)` y `txt("¿O repetía…?", 960, 570, …)` → x = 1040 (compensa la cámara `x 1040 / escala 1,16`; y a ≈ 560 / 670 para quedar en 540 ±36). Apagar del todo las placas rojas antes de que entre la pregunta (hoy 0,82 de velo deja el fantasma de «REFORMA AGRARIA»). (alin M9) [V4]

**11. s07 gráfico de niveles.** Añadir rótulos `COLONIA` (x ≈ 330) y `REPÚBLICA` (x ≈ 905) en papel al 80 % dentro de `GraficoNiveles`; relleno del punto `#d8483a` con trazo papel 2 px. **No** recolorear la zona roja. (color H1, H2)

**12. Años de la regla en ocre (s00 y s08).** `src/escenas/Mesa/Escena.tsx`, bloque `tipo === 'regla'`: `color` del año de `ocre` a `#e0d2ac` (o cartela al 86 %); que los hilos punteados terminen antes del año. (color H3; tip M2b)

**13. Placas ancladas a imagen que se deslizan con la cámara.** s05 «ABONO PARA EUROPA» (línea ~279, x ≥ 120) y la placa de Mercurio de s09: compensar el corrimiento del empuje para x ≥ 96 en todo el tramo. (alin M7, G4)

**14. s07 cita textual.** Pasar `capas[3]` («ANECDÓTICO… Y HASTA DE CIERTA UTILIDAD») a un rótulo `forma: "cita"` en minúsculas/mayúsculas del original, con `pie: "PREFACIO, P. 31"` en el mismo instante (≈ 14,86 s locales); quitar el `pie` suelto de `rotulos[0]` (línea 345). (tip M5; rigor §1.1·2)

**15. s02 pie de la cita sobre libros.** `capas[12]`: darle la misma caja que la cita, 26 px. (tip M4)

**16. Cuerpos de rótulo, a los niveles de Gerson.** `Rotulos.tsx`: ficha l2 `size·0.85` → ≥ 26 px (hoy 22); tira l2 de 19,7 a ≥ 24 y opacidad 1; pie de 21 a ≥ 24; pie de cita de 19 a ≥ 24. Revisar anchos de las líneas largas. (tip G3, ajustado a §24.2)

**17. Efectos.** (a-v H4, H5, H8) Mover cada `en` de `sfx` +0,2 s a los contactos observados (s01 golpe 53,32 y hoja 30,17; s02 soplo 67,39; s03 afiche 100,87 y hoja 109,26; s05 golpe 214,33 y hoja 220,44), sin tocar s00. Alternar `golpe` con `carpeta`/`metal`/`sello` en s00 y s08 con `dura` corta. Añadir foley (papel, tiza, madera, libro) a s04, s06, s07 y s09, con volumen 0,3–0,5 y en pausas de la voz (E4, E7). Fuente: `animatic_construir.py`, las listas `sfx` de cada escena.

**18. s08 placa de Marcos Cueto.** Centrar la placa bajo el retrato (cx 1280), libro y retrato a la misma cy; cita a `y` ≈ 800 con `ancho` 1100 para que termine antes de 984; separación ≥ 24 px. (alin M6; tip M8)

**19. s07 tarjeta «NUNCA APOYÓ AL GOBIERNO MILITAR».** Esquina superior izquierda en (1280, 160), ancho ≤ 480. (alin M5)

**20. s08 fila de chips.** Chips de 320 con separación 28, centrados en 960 desde el primero (x 104–1816). (alin M8)

**21. `estado_musica` y excepciones obsoletas.** Reescribir `estado_musica` de s01, s04, s07, s08, s09 y s10 con lo que suena y quitar la excepción `estados-musica` («las pistas de las ESC 7 a 9 no existen»). Declarar el corte duro s09→s10 y la pausa de ~0,6 s en s10. (a-v H7, H10; a-v2 L1, L4)

**22. s02 velocidad de lectura.** `rotulos[1]`: acortar a «DE LA PISCINA A LOS ARCHIVOS» o `hasta` +1,2 s. (tip L2; 17 c/s es regla de §5)

**23. Documentar el origen de las pistas.** `fuentes.md`: una fila por cada `sNN-p6` con pista de origen, fecha, plan y enlace. Resolver las cuatro de origen dudoso (`s02-nadador`, `s04-capas`, `s05-puente`, `s06-aprender-a-medir`). Ver [Gerson] 4. (a-v2 M6; §1.1·3)

### PRIORIDAD 3 · leves (14)

24. s04 «solo el fondo» y capas: anclar las tres capas a `capa1/2/3` (12,24 / 20,44 / 25,52) y la caída a `palabra` (36,26) con `desde_s` o `atrim`; la receta está en `montaje_musica/s04.json`. Anclar el acorde de s05 a `hallazgo`. (a-v2 G3, parte aceptada)
25. s00 sin el fundido horneado de 1 s (`afade=t=in:d=1.0`) en la primera pista, primer pulso a 0,3 s. (a-v2 M5)
26. s00 ejes: medallón (640, 540), libro (1280, 540), placas a la misma `y`; barra y monedas a cy 540; quitar el año «1870». (alin M2, L4, L7)
27. s07 periódicos x 640, libro x 1280, placas en y = 840. (alin M3)
28. s05 lujos/Estado: ambas placas bajo su objeto, misma `y` (760), ancho ≈ 520. (alin M11)
29. s03 placas rojas con centros 445 · 960 · 1475. (alin L1)
30. s01/s02/s08 libro y medallón a ejes fijos (cx 1280 y 640); medallón de s02 a (1552, 300). (alin L2, L3, L8)
31. s07 cinta de presidentes con máscara en x 96–1824 y gráfico a ≈ 70 %. (alin L6)
32. `Rotulos.tsx`/`Ficha`: no dibujar el hueco de la línea 2 hasta que le toque (caja negra con cursor 0,8 s en s04). (tip L1)
33. `src/components/texto/Tarjeta.tsx`: `fontVariantNumeric: 'lining-nums'` y +12 px de `gap`. (tip L4)
34. Textos con espacio indivisible: «3–4 %», «P. 18», «PP. 548–554»; unificar el separador de fuentes («AUTOR, OBRA, P. N»). (tip L5b, M6 parcial)
35. Excepción `paleta`: partirla en «imágenes» y declarar `ROJO_CLARO`, `#26392f`, `#3b1f1a` como constantes del episodio. (color H5)
36. Opcionales de color: subrayado rojo de s00 a `#e0553f` y +1 px; contorno papel al 60 % en `¿IMPUNES?`. (color H6, H7)
37. Declarar en `intencion` de cada escena el esquema A/B/C y el tercio de la masa. (alin M10)

## 5. Puntos [Gerson]

1. **Ambientes.** Opciones: (a) dejar la mesa seca, como hoy; (b) volver a poner solo tres ambientes de bajo nivel (viento de altura en s09 «lista»→«Y perdió», agua en la piscina de s02, mar en s04) con archivos reales; (c) usar los de `ambiente/higgsfield/` (generados). **Recomendación: (b) con grabaciones reales o aprobadas por su oído.** Los de Higgsfield solo si Gerson los oye y los acepta. Mientras no decida, (a).
2. **Rojo de los afiches de s03.** Opciones: (a) dejarlos rojos y declarar en `excepciones` que el rojo de s03 es el de la propaganda del régimen, con `paleta.rojo`; (b) pasarlos al ocre con letra `#1c1b19` (7,5:1), que además separa el afiche de los carteles rojos de la pared (1,11:1). **Recomendación: (b).** Es el rojo de culpa o corrector lo que Gerson reservó; los afiches se leen como objeto, no como señal.
3. **Pistas de reemplazo para s07, s08 y s09** (cambio 4). Se propone una terna de candidatas (arpa/respiro y tensión sin percusión). Hay que oírlas: la elección de música es de oído. También aquí: si Gerson quiere que «el motivo de Quiroz» (elegía de `el-hombre`) vuelva en s05 o s06, y si la elegía debe ir en s01 y el «nadador» en s02 (a-v2 M3). **Recomendación:** invertirlo solo si le gusta al oírlo; no bloquea.
4. **Licencias de Suno y pistas sin maestro** (cambio 23). Hay que confirmar qué plan y qué términos cubren las pistas hechas antes de suscribirse, y pegar los enlaces. Sin eso, §1.1·3 queda abierto. No es consejo legal. Bloquea publicar, no el render de revisión.
5. **s04: título y franjas.** El título está a y = 38 (22 px del borde). Opciones: (a) bajar el título a y ≥ 140 y reducir las tres franjas a ≈ 250–260 px de alto (misma altura, mismo paso), lo que toca las ventanas de agua que Gerson aprobó en P8; (b) declarar una excepción de composición para el título (sin tocar las franjas). **Recomendación: (a)** si el re-render de las franjas mantiene el movimiento; si no, (b). No bloquea.
6. **Franja inferior y subtítulos.** El cambio 1 deja las cajas con borde en ≈ 1000 y la franja 1000–1040 libre. Si Gerson va a incrustar subtítulos (CLAUDE §10), hay que decidir a qué altura. **Recomendación:** subtítulos en 1000–1040; rótulos arriba de eso, como queda.

## 6. Lo que funciona y NO se toca (unión de las cinco auditorías)

**Sonido**
- La voz: −15,9 a −16,8 LUFS por escena, una toma por escena, sin saltos. Todos los cambios de mezcla se hacen subiendo música, no tocando la voz.
- El silencio de 5:44 sobre la banda «BAJA» vacía: posición (343,95–346,21), duración (2,26 s) y rampa de 0,35 s. Solo se prepara mejor (cambio 7).
- La música cruza los cortes sin huecos (J/L) y las costuras tonales no chocan (re menor, fa mayor, sol mayor, si menor).
- El corte duro s09→s10 («Y perdió») y la entrada del tema en `cerrar` (el hit point mejor anclado), con el pico a −1,2 dBFS.
- La sincronía de s00 (monedas, golpes y etiquetas, ±0,1 s), el acorde de s05 en la pausa antes de «algo peor», y s00 `soles`.
- Los rótulos con teclas (una cada tres letras, 0,18) y los efectos que no tapan cifras ni nombres (E7).
- El ducking sin bombeo dentro de las frases en s00–s04.

**Tipografía**
- Las familias y su reparto: EB Garamond, IM Fell versalitas, IBM Plex Mono, Playfair, Oswald (los tres carteles de s03); todas con peso real.
- Las etiquetas de persona (nombre en versalitas, cargo en mono ocre, filete rojo): la forma más lograda.
- La cifra grande + rótulo de s00; las preguntas en Garamond; la palabra clave quieta; la ortografía tipográfica (guillemets, raya, punto medio); ≤ 2 rótulos nuevos a la vez y ≤ 4 encendidos.
- La tarjeta final (salvo `lining-nums`) y la ficha a máquina con su interletrado.

**Alineación y composición**
- s08 cinco medallones (cy igual, paso exacto, centrados en 960): el modelo del resto.
- s04 tres franjas de misma altura y paso, un rótulo por franja, «la larga duración» en 960 (solo se baja el título).
- s10 tarjeta «PRÓXIMO 1758» (eje 960).
- s08 cadena: objetos a paso 335 y cy 600 (ahora se agrandan los pasos a 385 solo si se mantiene la misma `cy`).
- s06 hoja de regresión (simétrica sobre 960, rótulos rojos centrados); s02/s01 placas centradas bajo su retrato; s05 par lujos/Estado simétrico; s03 placas rojas con su arco; las etiquetas de franja inferior como sistema (mismo estilo y borde izquierdo); las citas a pantalla completa centradas en 960.

**Color**
- Las cartelas oscuras al 86 % (8 a 14:1), el rojo-corrector en su sitio (subrayado de s00, lápiz de s01, tachado de s05, rótulos y recta de s06, zona de culpa de s07, `¿IMPUNES?` apagado de s08) y el grado de color único de Mesa.
- El salmón sobre madera para «+ SU CIFRA» (5,9:1), el gráfico de s07 (línea, ejes y números ≥ 7,7:1), la regresión de s06 (11,4:1 y recta a 4,93:1), la pizarra de las cinco preguntas, las monedas de s00 (señal de luminancia) y los pies/fichas de s03, s04 y s08.

## 7. Orden de aplicación recomendado

1. Cambios 1, 2, 3, 8–10, 13 y 18–20 (todo en `animatic_construir.py`); regenerar `escenas.json`; stills y `cajas.mjs`.
2. Cambio 6 (motor de audio) y cambio 4 (pistas): el nivel de 7 depende de los dos.
3. Cambios 5 y 7: regenerar música; medir con el método de las auditorías.
4. Cambios 11, 12, 14–17, 21–23 y los leves.
5. Un solo render de revisión; las cinco auditorías se pasan solo sobre los puntos que cambiaron.

## Estado de la revisión · prioridad 1 aplicada (2026-12-08, orquestador)

Render de revisión: `historia/out/prologo-p1.mp4` (fuera de git), 14 601 cuadros = 8:06,7, 896 s en 6 tramos (escala 0,5, concurrencia 3). Medición de audio: la mezcla del render menos la voz, alineada a la muestra (48 kHz) y con su ganancia ajustada por mínimos cuadrados; vale donde la ganancia sale ≈ 1 (s01–s03, s05, s08–s10).

| # | Hecho | Cómo quedó (medido u observado) |
|---|---|---|
| 1 | Ancla nueva `abajo` en `esquemaRotulos.ts` y `Rotulos.tsx`; `a_carriles()` ancla la franja en y 996 | Observado en stills de 1080p a 0:06, 1:35, 2:10, 3:35 y 7:36: las cajas terminan en y ≈ 995 y el texto queda por encima de 984 |
| 2 | s08: placas a una sola altura (tope en y 740), repartidas de 96 a 1824 por su ancho medido; «+ SU CIFRA» en y 870; botín en y 940; hilos a y 392; `ROJO_CLARO` con nombre | Still de 1080p a 6:57: ninguna pieza pisa a otra; huecos de ≈ 28 px; la caja de la X llega a x ≈ 1832, con el texto dentro de 1824. La línea 1 va a 20 px y no a 22–24: a 22 px las cinco placas suman 1670 de 1728 px. La línea 2 sigue en 26 px (nivel 3 de Gerson). La X dice «ESTADO CAPTURADO / X · 1990–2000» (`mapa-serie.md`) en lugar de «HASTA 2000 / X · ESTADO CAPTURADO» |
| 3 | s09: mercurio x 640 → 740; plata x 1000 → 1080, con su etiqueta a la derecha de las barras. El texto «LA ÚNICA MINA IMPORTANTE DE AMÉRICA» no se acorta: es la cautela del libro | Still a 7:44: «SIRVE PARA REFINAR LA PLATA» completo; la etiqueta del mercurio empieza en x ≈ 160 |
| 4 | `musica_construir.py`: s07 = `s00-tajadas` + `s06-la-deuda`; s08 = `s04-tres-velocidades`; s09 = `s06-puente` (recortes del Prólogo cuyos prompts excluyen quena y bombo; `s03-pais-nuevo` se descartó porque trae bombo y charango) | Provisional: los WAV de `ep1-tension_v2` y `ep1-respiro_v1` no están en la sesión (Mu11). La elección final se hace de oído: **[Gerson] 3** |
| 5 | s10: `cola_s` 6,5 → 12,5; la música se funde en `fin_musica`; `duck_db` −8 declarado como excepción `ducking` | Últimos 8 s del video: −21,8 / −20,8 / −20,4 / −19,7 / −24,7 / −22,6 / −27,9 / −39,6 dB: el acorde suena y se funde. Captura a 8:04: la tarjeta, completa |
| 6 | `MezclaEscena.tsx`: la música no pasa de +5 dB sobre su nivel bajo la voz fuera de `respiros_libres` (nuevo en `esquema.ts`); `SUELTA_S` 1,1 → 1,5 s. Solo afecta a la mezcla `motor` (000 y 001); los Ep. 1–3 usan `pista` | Subida de la música en la cola sobre su nivel bajo la voz: s01 +4,4, s02 +1,4, s03 +6,0, s05 +5,9, s08 +8,1 dB. El tope limita la ganancia; lo que pasa de 5 dB en s03, s05 y s08 lo sube la propia pista (las capas de `tres-velocidades` entran al final de s08) |
| 7 | `duck_db` −20 en s00–s09 (rango del canal; ya no hay aviso), con el nivel compensado para no cambiar lo que se oye bajo la voz. s04–s09 calculados para 22 dB bajo la voz con ebur128 sobre cada pista y su voz | Brecha voz − música bajo la voz: s01 24,0 · s02 24,4 · s03 24,9 · s05 23,9 · s08 22,7 · s09 24,9 dB. s00, s04, s06 y s07: la resta no sale limpia (ganancia 0,71–0,94), sin medir. El silencio de s07 sigue en −80 dB |

`npm run typecheck`, `npm run reglas` (179 archivos) y `npm run validar -- 001-el-hombre` sin errores; solo avisos de beats que la Mesa no usa y los dos `[VERIFICAR]` de licencias.
Pendiente: prioridades 2 y 3, los puntos **[Gerson]** y una escucha de las pistas nuevas de s07–s09.

## Estado de la revisión · prioridades 2 y 3 aplicadas y corte de las cinco preguntas (2026-12-08, orquestador)

**Corte pedido por Gerson.** Quitadas de la voz de s08 las frases «Nos haremos cinco preguntas… ¿impunes?» (36,40–45,05 s de la toma, fundido de 10 ms), con sus chips, el recuadro ¿IMPUNES?, sus efectos y su lugar en el guion (`guion-v2.md`, en comentario). El video pasa de 8:06,7 a 7:58,1. Esto deja sin objeto los cambios 20 y 36b.

**Prioridad 2.**
- **Aplicados:** 8 (París a 719/316), 9 (REGRESIÓN a 280/80), 10 (preguntas de s03 en 1040; velo 0,96), 11, 12, 13 (el barco arranca en 540 y llega a 700), 14 (cita textual del prefacio, p. 31, recortada con «…» para que se lea en 8 s; la ficha 1995 entra con «cinco»), 15, 16, 17 (+0,2 s al contacto; cada botín suena a su material; tic en las capas de s04; foley en s06, s07 y s09), 18, 19, 21 (estados de música reales; fuera la excepción `estados-musica`), 22 y 23 (tabla de origen en `fuentes.md`, con cinco pistas `[VERIFICAR]`).
- **Sin objeto por el corte:** 20.

**Prioridad 3.**
- **Aplicados:** 25 (s00 entra en 0,2 s), 26 (medallón 640/540 y libro 1280/540; se conserva el «1870»), 27, 28 (lujos y Estado a y 420, las dos etiquetas arriba a la misma altura), 29, 30 (s02; s01 queda como está porque su libro centrado es el esquema A), 31 (gráfico a 0,85, no a 0,70: a 0,70 no se leen los rótulos), 32, 33, 34, 35 (excepción de paleta para los rojos aclarados de s00 y s08), 36a y 37.
- **Bloqueado:** 24, porque necesita los WAV de Suno para anclar las capas.

**Arreglo encontrado al medir.** `musica_construir.py` calculaba el largo antes de quitar los silencios, así que s08 salía de 41,6 s para una escena de 48,6 s y los últimos 7 s iban sin música. Ahora mide el resultado y agrega pistas hasta cubrir la escena. Solo cambió `s08-p6.mp3`.

**Medido en `out/prologo-p2.mp4`.** Validador sin errores. Distancia entre la voz y la música, en dB:

| Escena | s01 | s02 | s03 | s05 | s08 | s09 |
|---|---|---|---|---|---|---|
| Música bajo la voz | 23,9 | 24,3 | 25,1 | 23,9 | 23,1 | 24,9 |

Cuando calla la voz, la música sube +4,3 / +1,4 / +6,2 / +5,8 / +8,7 dB en s01, s02, s03, s05 y s08. El tema del cierre llega a su acorde y se funde. s00, s04, s06 y s07 no se pueden medir con la resta de la voz (g ≠ 1).

**Lo que queda para Gerson:** `decisiones_gerson.html` (solo lo urgente) y §5.
