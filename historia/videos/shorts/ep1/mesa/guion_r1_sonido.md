# Mesa · guion · ronda 1 · silla SONIDO (audiovision + audiovision-2)

2026-12-11. Revisión de S1–S11 contra `direccion_v2.md` §7 y `banco_tomas.md`. Lo medido se midió sobre `public/videos/005-la-plata-y-el-mercurio/voz/s00–s10.mp3` con ffmpeg y numpy (envolvente cada 5–10 ms, tono por autocorrelación) y `faster-whisper small`; los pulsos, contra `musica/rejillas.json`. Lo que no se pudo oír queda marcado **[a oído]**. Scripts de medición: `/tmp/claude-0/s/461211486849/scratchpad/son/` (med.py, m2.py, m3.py, tr.py).

## 1. Veredictos

| Short | Veredicto | Motivo de sonido |
|---|---|---|
| S1 | APROBADO | Golpe y silencio bien puestos (pulso en 59,97 s verificado). Solo aplica SONIDO-2 y -4. |
| S2 | CON CAMBIOS | El pico de la pista (6 s) cae bajo la cita (SONIDO-6). |
| S3 | CON CAMBIOS | Su ventana de `tension_v2` choca con S1 y S7 (SONIDO-1). |
| S4 | APROBADO | Pulso del barco en 157,07 s verificado (−1 ms). Ventana ajustada: 189,6 de 190,5 s audibles. |
| S5 | CON CAMBIOS | Cuatro shorts sobre `tension_v2` (SONIDO-1); su hoja de cues no fija el arranque. |
| S6 | CON CAMBIOS | Seis efectos (tope: cinco) y ventana C sin arranque (SONIDO-1, -8). |
| S7 | CON CAMBIOS | Ventana D sin arranque y sin sitio en la pista (SONIDO-1); lo demás, aprobado: el silencio es de aquí. |
| S8 | APROBADO | Empalme `s06·f24→s08·f4` medido: no hace falta subir el silencio a 3,0 s (§4). |
| S9 | APROBADO | Silencio sobre negro con la cruz, bien. Solo SONIDO-2 (cola de `s08·f14`). |
| S10 | CON CAMBIOS | La música vuelve repitiendo la entrada de la misma pista (SONIDO-7). |
| S11 | APROBADO | Pulso del bordón verificado (−2 ms, es compás). Sin tema del canal (§4). |

## 2. Lo transversal

**La música está sobrevendida.** `tension_v2` suena en S1, S3, S5 y S7: 76,7 + 70,0 + 87,9 + 82,8 = 317 s de música sobre 144,7 s de pista (cada segundo suena 2,2 veces). `recorrido_v1` en S2, S4 y S6: 250 s sobre 192 s. «Una ventana distinta por short» es imposible con esa cuenta. Además, S1 a S7 alternan solo dos pistas (A-B-A-B-A-B-A) que la dirección mide parecidas (0,99). Quien vea la serie seguida oirá una sola pieza con cortes.

**La forma del silencio se vuelve fórmula.** Diez de los once shorts llevan el mismo hueco de 1,5–2,6 s entre los 40 y los 90 s, justo después del dato fuerte, con «la cama vuelve en retirada». Un silencio funciona por la expectativa que rompe (Chion, silencio y suspensión); a la tercera vez ya no rompe nada y le quita el sitio al de S7.

**Lo que sí está bien.** Los seis pulsos declarados caen en pulso (±5 ms): S1 59,97, S2 102,26, S3 107,54, S4 157,07, S10 83,61, S11 140,20. Varios son «compás» y otros solo pulso (59,97 de S1 está a 1,7 s del compás): vale, pero no se llama «compás». El lápiz de la rúbrica en los once es un elemento de decorado sonoro: puntúa el folio y es buena identidad de serie. La regla «lo que no pasó no suena» se cumple en S1 (libros punteados) y S8.

**Medido en la voz del banco** (lo que los guiones llaman «sin oír»):
- **Registro:** la mediana de tono por frase es 113–125 Hz en las once escenas. Entre tomas distintas (`s04→s08`, `s06→s08`, `s07→s08`) no hay salto de registro (≤ 1,9 semitonos). Los «+4,4», «+8,6», «+9,3» de los guiones comparan el final caído de una frase con el arranque de la siguiente: es cadencia, no empalme.
- **Nivel:** las frases salen a −14,8…−16,0 dB RMS (±0,6 de la media), salvo `s06·f12` «y perdió» (−17,6, es la caída de la oración) y `s09/s10` en `s08·f14/f16` y `s10·f14` (−16,6…−17,3).
- **Fondo:** entre frases el archivo está en silencio digital (−79…−80 dB, sin tono de sala). Cada pausa natural y cada «aire» suena a nada si el tono de sala no corre sin cortes.
- **Cortes del banco:** los `desde/hasta` están ajustados a la palabra, no a la envolvente (SONIDO-2).
- **`s00·f0`:** «Huancavelica» está entero; Whisper lo lee «Juancavelica» por la h aspirada. El primer ataque cae en 0,30 s. `s00·f1` empieza 40 ms después de su ataque.

## 3. Cambios

**SONIDO-1 · Presupuesto de pistas (S1, S3, S5, S6, S7).**
- **Qué cambia:** adjudicar las ventanas con la cuenta anterior, no por familia. `tension_v2`: S1 (4,9–81,6 s, la única con arpa) y S7 (69–143 s, 73,8 s cabe justo; solapa 12 s con S1, aceptable porque los separa S2 a S6). `recorrido_v1`: S2 (58,7–131,3) y S4 (121,2–189,6), solapan 10 s. **S3, S5 y S6 salen de esas dos pistas:** S5 a `golpe_v1` (los derrumbes de 1622 tienen su pista pesada; no tiene stems, así que se le abre un hueco de voz por EQ en 0,3–3 kHz, o se baja a 24 dB) y S3 y S6 a `respiro_v1` o `ep2-recorrido_v1` (esta última con su identificador [VERIFICAR]); decidir de oído antes de fijarlo. Todos los arranques en la hoja de cues de la serie (hoy S5, S6 y S7 solo dicen «ventana C/D»).
- **Por qué:** audiovision-2, paleta de serie (BF31/H16): una paleta con margen para lo excepcional, no una pista repetida hasta la monotonía. Hay un pulso declarado de S3 (107,54) que se recalcula con la rejilla de la pista nueva.
- **Afecta:** Dirección (columna «familia» de §10); Plataforma (los primeros 3 s: arranque con otra textura); Diseño y animación (los pulsos que caen en un corte se mueven).

**SONIDO-2 · Corte de voz por envolvente, no por `desde/hasta` (todos).**
- **Qué cambia:** en cada empalme y en cada arranque, `desde` se adelanta hasta el primer ataque sobre −60 dB menos 15 ms, y `hasta` se alarga hasta que la cola baje de −60 dB más 30 ms, sin pasar a la frase vecina (el fondo es silencio digital, no hay riesgo). Fundido de entrada de 8 ms y de salida de 40 ms, nunca más largo de 60 ms. Casos que hoy comen más de 70 ms de cabeza (medido sobre −40 dB): `s00·f8` (85 ms, «Según»: la s fricativa), `s01·f0` (80), `s03·f6` (70), `s06·f8` (85), `s08·f4` (75), `s10·f14` (60). Colas que cortan decaimiento sonoro: `s08·f14` (120 ms), `s06·f24` (90), `s03·f2` (80), `s04·f12` (75), `s00·f9` (75).
- **Por qué:** audiovision, indicios materializadores y síncresis: una consonante comida suena a pegote y delata el collage. Davis BF29: el desfase pequeño se acumula.
- **Afecta:** Texto (ninguna frase cambia, pero el corte «sin cortar respiraciones» de §7 se cumple mejor); Diseño y animación (las palabras entran hasta 3 cuadros antes: contigüidad ±15 cuadros sigue holgada).

**SONIDO-3 · Nivelar cada frase a −16 LUFS (±0,5) antes de montar (todos).**
- **Qué cambia:** ganancia por frase, con una excepción: `s06·f12` «y perdió» queda 1,5 dB más baja (es el final caído de una oración; subirla la volvería un grito).
- **Por qué:** diferencia máxima medida de 2,4 dB entre frases que se pegan. No es salto de registro (§2), pero con música a 20 dB y tono a 26 dB bajo la voz se oye como otra grabación.
- **Afecta:** Texto (nada); Dirección (la hoja de cues lleva la ganancia por frase).

**SONIDO-4 · Tono de sala: nivel y papel (todos).**
- **Qué cambia:** (a) el tono de sala corre sin un solo corte de principio a fin, incluido el aire insertado y el silencio, porque el archivo de voz no trae fondo; (b) en cada silencio de música el tono sube +4 dB en 0,5 s (en S7 se queda en +6), en vez de quedarse a −42 LUFS; (c) la cola de 1,2–1,5 s al final es solo tono (música fuera 0,5 s después de la última palabra, como ya dice §7), para que el bucle recomience sin empalme; la música de cada short entra con fundido de 6 cuadros, no seca, porque arranca fuera de pulso (entre 41 y 307 ms antes de un tiempo).
- **Por qué:** audiovision, silencio como relación con una expectativa (H6): un sonido tenue da más silencio que el audio a cero. A −42 LUFS, 26 dB bajo la voz y 2–6 dB bajo la música, el tono queda enmascarado y el «silencio» se acerca a audio a cero.
- **Afecta:** Dirección (la emoción del silencio); Plataforma (la entrada del bucle).

**SONIDO-5 · Ambiente y efectos: unidad de medida (S1, S3–S9, S11).**
- **Qué cambia:** §7 dice «ambiente a −30 LUFS, −8 dB con voz»: son dos cifras distintas (la voz está en −16). Se fija en **−34 LUFS** (18 dB bajo la voz) y la música baja a −24 dB mientras dure la lámina. Los contactos no se miden en LUFS (son menores de 0,5 s y no pasan el bloque de 400 ms de BS.1770): se fijan por pico: 10 dB bajo el pico de la voz si caen en un hueco; 16 dB si caen bajo ella. El «−34 LUFS» actual deja a todos los contactos bajo el ambiente: no se oyen.
- **Por qué:** audiovision, jerarquía de capas; un sonido que no se oye no puede sincronizar. Davis BF28: el nivel no es la única variable.
- **Afecta:** Diseño y animación (el contacto debe caer 0–3 cuadros después de la llegada, en un hueco de voz: ya lo pide §7; a veces hay que mover el contacto entre palabras).

**SONIDO-6 · Silencio: tres fuertes y el resto, suspensión (S1–S11, pendiente SONIDO-5 de Gerson).**
- **Qué cambia:** silencio de música completo (1,5–2,6 s) solo en **S7** (negro, 2,35 s), **S9** (negro con la cruz) y **S1** (1 frente a 150, es el golpe del que depende el short); en S2, S3, S4, S5, S6, S8, S10 y S11, **suspensión ≤ 0,8 s**: la música se retira un escalón (sale el stem de cuerdas), no se apaga, y la pausa del hueco la llena el tono. Si Gerson prefiere seguir con silencio en todos (CLAUDE §6), al menos rotar la duración (1,5 / 2,0 / 2,6 s), no repetirla.
- **Por qué:** audiovision H10, retirar un sonido establecido produce más ausencia que no haberlo puesto; Chion distingue silencio, suspensión y punto evitado. Una fórmula repetida diez veces deja de ser expectativa. En Shorts, 2 s sin música ni movimiento a los 40–54 s también es el riesgo de abandono más claro.
- **Afecta:** Plataforma (retención a mitad); Dirección (la curva de intensidad, el golpe sigue en 5); Diseño y animación (la quietud de 2,0 s en pantalla de S2, S3, S4, S10, S11 se acorta igual: 24 cuadros, no 60).

**SONIDO-7 · S10: no repetir la entrada de la pista.**
- **Qué cambia:** `aprender-a-medir` dura 91,0 s y el short pide 97,8 s; tras el silencio (86 s) solo quedan 3,9 s de pista. En vez de reiniciar «desde su compás de entrada (3,84 s)», la música vuelve en otro compás de la misma pista elegido del `bares` de la rejilla (60–75 s, misma capa de arranque); o, si no suena bien, cruce a `respiro_v1` en el silencio (§7 permite cruzar solo ahí).
- **Por qué:** Davis BF20: una música reubicada cambia de función; repetir el arranque cuenta «empezamos otra vez» justo cuando la cuenta se cierra. **[a oído]** qué compás.
- **Afecta:** Dirección (cierra el short); Diseño y animación (la rúbrica).

**SONIDO-8 · S6: seis efectos con el tope en cinco.**
- **Qué cambia:** sale `24-vapor-siseo` (≤ 0,6 s a −36, en «calienta»: queda por debajo del ambiente del horno y de las sibilantes de la voz); quedan mercurio, punzón, traba, tachón y lápiz de la rúbrica.
- **Por qué:** audiovision, si todo recibe acento nada destaca; §7 pone tope de cinco. El siseo de vapor además repite el ambiente `07-horno-desazogar`, que ya está debajo.
- **Afecta:** Diseño y animación (el vapor sigue en pantalla, sin sonido: «lo que no tiene contacto, no suena»).

**SONIDO-9 · S2: el pico de la pista no va bajo la cita (`s01·f10`).**
- **Qué cambia:** el pico de `recorrido_v1` (102–108 s, 6 s) cae hoy exactamente sobre la frase de la cita (43,5–49,3 s del short). La cama baja a −26 dB durante `f10` y se toma solo el pulso de 102,26 s como golpe breve en el aire de 0,7 s previo (42,8–43,5 s); la subida vuelve tras el silencio, con `f11`.
- **Por qué:** audiovision-2 BF28: compite con la voz por registro y actividad melódica, no por volumen; en el dato central del short no puede haber competencia.
- **Afecta:** Dirección (el golpe de S2 es la cita, no la música); Diseño y animación (pluma a −34 en `f11`, que sigue igual).

## 4. Respuestas a «lo que decide Gerson»

- **Silencio de 2,0 s o suspensión ≤ 0,8 s (todos los shorts):** ver SONIDO-6. Mi recomendación: híbrido (3 silencios, 8 suspensiones).
- **S1 · oír `s00·f0`:** ya medido, entero, ataque en 0,30 s (cuadro 9). No hace falta otra apertura del banco.
- **S8 · empalme `s06·f24→s08·f4` (+4,4):** medido; es cadencia, no salto (registro de `s06` 113 Hz y de `s08` 124 Hz de mediana). El silencio de 2,6 s no hace falta subirlo a 3,0 s por esto.
- **S7 · orden `f12→f10`:** suena bien con la regla de SONIDO-2/-3; `f10` pierde 25 ms de cabeza y 25 de cola en el banco. Dejar el orden de la guía.
- **S9 · `s08·f16→s08·f14`:** −0,2 dB de diferencia; la cola de `s08·f14` pide los 120 ms de SONIDO-2.
- **S10 · segunda ventana de música:** SONIDO-7.
- **S11 · tema del canal en la cola:** no. Son 1,2 s de cola; el tema provisional dura 27,5 s, y el bordón de `cierre_v1` ya es el cierre sin folio siguiente. Si se quiere la marca, un motivo de ≤ 3 s solo en el silencio.
- **Cama a 12 dB (`ducking`) en vez de 20–24 dB:** recomendación: mantener 20–24 dB con stem sin melodía; la competencia con la voz se arregla escribiendo (stem) y no subiendo el nivel (Davis BF28). La prueba en altavoz decide.
- **Tono de sala (pendiente d):** el valor por defecto sirve para el nivel corriente (−42 LUFS); en los silencios sube +4 dB (SONIDO-4).
- **S3, S5, S6 y S7 sobre `tension_v2`:** SONIDO-1; el reparto fino se oye antes de fijarlo.
