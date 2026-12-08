# Auditoría de música y efectos · Prólogo (001-el-hombre) · criterio audiovision-2 (Davis)

Fecha: 2026-12-08. Solo audito: no toqué código, `escenas.json` ni R2. Los tiempos son del video (mm:ss) y entre paréntesis la escena y su segundo local.

**Veredicto:** la música cumple la letra de la regla (suena de punta a punta, un silencio deliberado bien puesto, empalmes tonales sanos), pero no está dirigida. Son pistas de biblioteca pegadas por escena, sin anclaje a los beats. Tres de las últimas escenas llevan quena y bombo de otro video, y el tema del canal, que es la llegada, se corta a mitad de frase antes de su acorde final.

**Hallazgos:** 3 graves, 6 medias, 5 leves (14).

## 0. Cómo medí (y qué no se puede afirmar)

- **Música + efectos aislados** (medido): resté la voz del mp4 (`historia/out/prologo-auditoria.mp4`, 48 kHz). Cada `voz/sNN.mp3` entra con ganancia 0,704 constante (ajustada por mínimos cuadrados, alineada al muestreo, bloque a bloque de 1 s). Lo que queda es música + SFX; no hay ambientes en este video. El piso del método (AAC + resta) es de unos −47 a −50 dBFS, así que por debajo de eso solo digo «≤».
- **Pistas sueltas** (medido): `ffmpeg ebur128` y `silencedetect` sobre `public/videos/001-el-hombre/musica/sNN-p6.mp3`, y envolventes de energía y de novedad espectral (numpy) sobre cada una.
- **Tonalidad y tempo** (inferido): croma por FFT con perfiles de Krumhansl. Distingue mal mayor y menor relativos.
- **Lo que el mp4 reproduce** es la mezcla de `MezclaEscena.tsx`: una pista `sNN-p6.mp3` por escena, que arranca 12 cuadros (0,4 s) antes del corte (J) y sigue 15 cuadros (0,5 s) después (L). Cada p6 trae además 1,0 s de fundido de entrada y 0,8 s de salida horneados por `musica_construir.py`.
- **Las pistas `p6` no están compuestas a los beats actuales.** Son recortes de la biblioteca encadenados con `acrossfade` de 3 s (`musica_construir.py`, PLAN). Los JSON de `montaje_musica/` son de la numeración anterior del Prólogo y ya no los usa el render.

## 1. Mapa de spotting (medido salvo donde dice inferido)

«Entra» = inicio del audio (corte −0,4 s). «Sale» = fin de escena +0,5 s. «En voz» = nivel mediano de música+SFX en las ventanas de 0,5 s con voz, en dBFS. «Dif» = cuánto más bajo que la voz, en dB (la regla del canal es 20–24).

| Escena | Pista p6 (origen) | Entra / sale | Estado declarado (`estado_musica`) | Estado medido | En voz / dif |
|---|---|---|---|---|---|
| s00 gancho | `tajadas` (Suno A, plan Pro) | 0:00 / 0:26,5 | presente (pulso) → se apaga sobre el libro | ≈ inaudible 0–5 s (−49 a −55); lecho −36 a −43; sube a −27 en la cola | −43 / 24 |
| s01 muerte | `000/s02-nadador` (síntesis propia) | 0:26,1 / 1:00,5 | «ausente → entra con "Estos videos…"» | presente desde el primer cuadro, arpegio parejo de 0,32 s | −43 / 22 |
| s02 inagotable | `el-hombre` (Suno B) + `s02-nadador` (001; origen sin anotar) | 1:00 / 1:27,9 | presente | elegía hasta ≈ 1:17, arpegios de nadador desde 1:16,7 (inferido), cae a −30 hacia «inagotable» | −44 / 23 |
| s03 su generación | `pais-nuevo` (Suno D) | 1:27,5 / 2:04,9 | presente → en suspenso con el despegue | parejo (±2 dB) hasta el final; no hay suspenso | −43 / 23 |
| s04 larga duración | `tres-velocidades` (Suno E, 3 capas) + `capas` | 2:04 / 3:00,9 | las capas entran con su frase; solo el fondo en «palabra»; vuelven todas | capas en 2:04–2:19 (pista 0, 8 y 14 s); lecho a −31 dB desde 2:44 hasta el final | −44,5 / 24,5 |
| s05 el guano | `la-deuda` (Suno G) + `puente` (origen sin anotar) | 3:00 / 3:48,2 | tensión; acorde sin resolver tras la pregunta | acorde fuerte en 3:29,1 (+17 dB); cola a −31 | −44,6 / 25 |
| s06 método | `aprender-a-medir` (Suno F, sin maestro verificado) | 3:47,3 / 4:48,9 | presente; clarinete en «mide su fuerza» | parejo, F mayor | −46,7 / 27 |
| s07 la cuenta | `000/s07-objeciones` + `s08-cuenta` (síntesis propia) | 4:48,1 / 6:31,2 | «ausente… no hay pista» (desactualizado); silencio 55,45–57,71 s | lecho −48; sube +10 dB en 5:58–6:08; silencio real 5:44,25–5:45,75 | −47 / 27,6 |
| s08 la serie | `000/s10-serie` (síntesis propia) | 6:30,3 / 7:28,4 | «ausente» (desactualizado) | −47; quena en 6:37; hueco de 0,4 s en 7:00,2 | −47,5 / 28 |
| s09 Huancavelica | `000/s06-pregunta` (síntesis propia) | 7:27,9 / 7:48,2 (corte duro) | «ausente: viento» (desactualizado) | latido de bombo cada 1,00 s de 7:28 a 7:36; luego −16 dB | −46 / 26 |
| s10 cierre | `s07-tema` (síntesis propia, provisional) | 7:48,2 (0,5 s de silencio propio) / 8:00,7 | protagonista, entra con el negro | tema a −24 dBFS desde 7:48,7; corte a −22 | −35 / 15 |

**Costuras tonales** (inferido): s00 re m → s01 re m → s02 fa M, relativo de re m → s03 sol M, mixolidio, como el plan pedía → s04 si m, vecino de sol M → s05 re m → s06 fa M → s07 re m → s08 re m → s09 la m → s10 tema, la m ambiguo. No hay choque tonal en ningún empalme.

**Hit points contra beats** (medido en la pista, comparado con `escenas.json`):

| Evento | Beat | Música | Resultado |
|---|---|---|---|
| s00 | `soles` 9,48 | último pulso de 75 BPM en 9,52 | acierta, por coincidencia |
| s00 | `sistema` 17,72 / `colonia` 19,04 | el acorde grave entra en 19,13 | llega 1,4 s tarde al sistema; coincide con «colonia» |
| s02 | `piscina` 6,92 | arpegios de nadador desde 16,7 | 10 s tarde |
| s04 | `capa1` 12,24 / `capa2` 20,44 / `capa3` 25,52 | capas en pista 0, 7,7 y 13,7 (escalones +4 y +5 dB en 8 y 14 s) | 12 s antes cada una |
| s04 | `palabra` 36,26 (solo el fondo) | caída de 40,3 s (−17 → −26 → −31) | 4 s tarde; el lecho bajo se queda hasta `remate` 45,5 y el final |
| s05 | «Y encontró algo peor» 29,36 | acorde fuerte en 28,85 (+17 dB, en la pausa de la voz) | cae 0,5 s antes, justo en la pausa de la voz |
| s07 | silencio 55,45–57,71 | caída de la música en 343,5–344,3; vuelta en 345,75 | acierta |
| s10 | `cerrar` 0,3 | tema en 0,5 | acierta |

## 2. Hallazgos

### GRAVES

**G1. El tema del canal se corta a mitad de frase y nunca llega a su acorde final.** *(medido + inferido por código)*
- **Momento:** 8:00,7, s10, segundo local 12,5.
- **Qué pasa:** el mp4 termina con la música a −22 dBFS y un fundido de 0,2 s (a −34,7 a los 480,6 s y a −65 a los 480,7 s). El tema empieza en 468,2 con 0,5 s de silencio propio del archivo, así que el video acaba en el segundo 12,5 del tema. Según `scripts/generar_audio.py` (`musica_tema`, 80 BPM), la frase de quena dura de 2,25 a 14,25 s y el acorde con bombo y charango que cierra cae en 15,0 s. Cortado a los 12,5 s, el video acaba sobre la nota fa (`65`, 12,0–12,75 s), sin que suenen el re final (`62`, 12,75–14,25 s) ni el acorde con bombo. Esa nota es el grado que pide resolver.
- **Regla:** CLAUDE §6, «ningún sonido entra ni sale en seco»; Mu7 de `lecciones.md`; BF32 de Davis (pocos segundos deciden si algo es cierre o suspensión). Es el momento al que viene toda la serie: el tema solo suena al final.
- **Gravedad:** grave.
- **Cambio:** `escenas.json` s10, `cola_s`: de 6,5 a unos 12 s, para que el acorde final (video 483,2 s) suene al menos 3 s antes de un fundido de 1–2 s. Alternativa: subir `desde_s` del tema o acortar la tarjeta. Esperar a que se decida el tema definitivo no cambia nada de esto.

**G2. Quena y bombo antes del tema, y música de otro video con su dramaturgia.** *(medido en s09; inferido por el código fuente en s07 y s08)*
- **Momento:** s07 (5:58–6:11), s08 (6:37) y s09 (7:28–7:36).
- **Qué pasa:** `musica_construir.py` arma las tres escenas con piezas sintetizadas del video 000. De `generar_audio.py`:
  - `m000_s07` (objeciones): bombo que suma capas, un «engranaje a toda máquina» con melodía de quena (`MELODIA[:7]`) entre `engranaje` 69,9 y `corte` 78,2 s del video 000, y después un zumbido grave que se aprieta hasta «trabarse».
  - `m000_s10` (serie): frase de quena sobre la cordillera (en 5,75 s del 000).
  - `m000_s06` (pregunta): latido de bombo.
  - Lo medido coincide: la curva de s07 sube +10 dB hasta el pico de la pista en los segundos 70–79 y cae −5 dB antes de la cola grave (≈ 358–368 s y 371 s del video). Los onsets de `s09-p6` están cada 1,00 s de 0,3 a 8,3 s, con novedad espectral entre 6,5 y 9,6 (bombo).
  - Esa subida de s07 cae bajo «Lo consideró el más corrupto» y «los niveles más altos coinciden con los gobiernos más autoritarios». La pieza trae un «engranaje que se traba», que no tiene nada que ver con lo que dice la voz.
- **Regla:** CLAUDE §1.3 («el tema del canal, quena sobre bombo y charango, suena solo al final»); Mu9 y REGLAS_SUNO («la quena y la pentatónica andina se reservan para el tema»); BF26 (reservar da peso); BF20 (reubicar una música cambia su función).
- **Gravedad:** grave. El oyente ya oyó quena y bombo en 5:58, 6:37 y 7:28, y la llegada del tema pierde su efecto. No se pudo escuchar la quena misma; el hallazgo se apoya en el código, que es determinista.
- **Cambio:** `musica_construir.py`, PLAN:
  - Para s07–s09 no usar `000/s07-objeciones`, `000/s10-serie` ni `000/s06-pregunta`. Tomar de la biblioteca pistas sin quena ni bombo: `ep1-respiro_v1` o `ep1-tension_v2` (familia re m / mi m, sin percusión), o stems sin Percussion/Woodwinds de `ep1-recorrido_v1`.
  - Mientras tanto, cortar al menos la ventana de la quena y el engranaje (pista s07 en 70–82 s).
  - Registrarlo con `excepciones` si Gerson decide mantenerlo.

**G3. Sin spotting: la música no está anclada a ningún beat y los estados diseñados no ocurren.** *(medido)*
- **Momento:** todo el video; ejemplos en la tabla de hit points.
- **Qué pasa:** las pistas p6 se cortan a la duración de la escena (más cola), no a los beats. Casi todo es la misma intensidad con ±3 dB.
  - s04, la escena donde «la música enseña» (`musicalizacion.md` §1): las tres capas entran 12 s antes que `capa1/2/3`, y el «solo el fondo» cae 4 s tarde.
  - s03 (suspenso en el despegue): la pista sigue pareja hasta el final.
  - s00 («se apaga sobre el libro»): la música está más fuerte en 0:25–0:26,5 que durante la voz.
  - s01 (música ausente hasta «Estos videos son sobre ese hombre»): suena desde el primer cuadro.
  - s06 (clarinete en `pendiente`): no hay entrada reconocible.
  - Los aciertos son accidentales: s00 `soles`, s05 acorde antes de «algo peor», s10 `cerrar`.
- **Regla:** audiovision-2 pasos 3 y 7 (entrada, salida y jerarquía de sincronía); BF17 (una gran música mal situada perjudica) y BF30; CLAUDE §6 («se compone sobre los beats de cada escena»); `lecciones.md` Mu1 (cambia de estado).
- **Gravedad:** grave. Es la diferencia entre «alfombra continua» y música para imagen.
- **Cambio:**
  1. Elegir, por escena, 1–3 hit points de la hoja de beats que valga la pena marcar. Propongo: s00 `sistema` (17,72) y `libro` (23,2); s03 `despegue` (32,68); s04 `capa1`/`capa2`/`capa3`/`palabra`; s05 `hallazgo` (31,52); s07 `sil_hasta` (57,71); s09 `perdio` (18,84).
  2. En `musica_construir.py`, añadir un campo de desfase por escena (`desde_s` en `audio.musica` ya existe en `esquema.ts`) para alinear la entrada de la pista elegida con el hit point, o recortar con `atrim` en el segundo del archivo.
  3. Para s04, reconstruir desde las tres capas (`V01_mus-E01/E02/E03`, stems en `musica/suno/`; la receta ya está en `montaje_musica/s04.json`) con los tiempos de `escenas.json` actuales: `inicio` = beat − `env` de cada capa.

### MEDIAS

**M1. La música «respira» en la cola de cada corte: sube +11 a +16 dB y se vuelve a hundir con la voz nueva.** *(medido)*
- **Momento:** 0:25–0:26,5 (−43 → −27), 0:58–1:00 (−44 → −32), 2:02–2:04 (−44 → −31), 3:45–3:47 (−44 → −31), 4:46–4:48 (−47 → −34), 6:28–6:30 (−47 → −35), 7:26–7:27 (−46 → −30). En s02 (+6) y s04 (+4) casi no sube. Después del corte la música vuelve a −41 a −53 dBFS en 0,5 s.
- **Regla:** `lecciones.md` Mu2 (sube como máximo 5 dB y en 1,5 s en las pausas de la voz) **[Gerson]**; Mu1 (Ep. 1 tenía «88 subidas de 8 dB o más»). `MezclaEscena.tsx` suelta el ducking hasta el tope del nivel de la escena (SUELTA_S = 1,1 s, sin tope de +5 dB) cuando la pausa es larga, y las colas de 1,2–4,8 s son pausas largas.
- **Gravedad:** media (7 de 9 cortes, repetido, y es una regla de Gerson).
- **Cambio:** `MezclaEscena.tsx`: limitar el retorno a +5 dB sobre el nivel con voz salvo respiros declarados (campo nuevo o `audio.silencio`). O bajar `cola_s` donde no haga falta (s05: 4,8 s). Es código: lo decide el orquestador.

**M2. En s05–s09 la música queda por debajo de lo que pide la regla y todo el lecho es plano.** *(medido)*
- **Qué pasa:** 20–24 dB bajo la voz es la regla; s00–s04 están en 22–24,5 (en el límite) y s05–s09 en 25–28 dB (s07, s08 en el piso del método). Los niveles medianos con voz de las diez escenas varían 4,6 dB (−42,7 a −47,5). Fuera de las tres subidas ya citadas (s07 +10 dB, el acorde de s05, el tema +19 dB), la música no cambia de estado de forma audible. Los `nivel` de s06–s09 (0,29–0,34) son los más bajos.
- **Regla:** Mu1 y CLAUDE §6 (cambia de estado «bajo, presente, protagonista, nota»); audiovision-2 BF28 (bajar el volumen no sustituye la escritura).
- **Gravedad:** media. Cumple «al menos tres cambios» solo con accidentes (ver G3).
- **Cambio:** `escenas.json` `audio.musica.nivel`: s06–s09 de 0,29–0,34 a ≈ 0,38–0,42. Dar a al menos una escena un estado «presente» audible (+6 dB) en su momento de peso, por ejemplo s07 a partir de `sil_hasta`.

**M3. s01 suena a «nadador» sobre la muerte, y el motivo de Quiroz no vuelve.** *(medido en la envolvente; inferido el sentido)*
- **Momento:** 0:26–1:00 (s01), y 1:00–1:17 (s02).
- **Qué pasa:** s01 usa `000/s02-nadador` completo: arpegios parejos con onsets cada 0,32 s de 0,4 a 21,5 s, la «brazada incansable». Cae bajo «Murió en enero de dos mil trece» (0:49,7) y «Unas líneas más abajo celebra el nacimiento de su hijo». La elegía a piano (`el-hombre`: re–fa–mi–la, el motivo de `musicalizacion.md`) queda para la presentación de s02. El nadador y la elegía quedan al revés: los arpegios en s01 y la elegía en s02. El motivo no reaparece en s05 ni s06, como el plan pedía.
- **Regla:** audiovision-2 pasos 1 y 6 (diagnóstico dramático y material temático); BF26.
- **Gravedad:** media.
- **Cambio:** `musica_construir.py` PLAN: `s01` → `s01-el-hombre.mp3` (9,5 s) + cola de `s02-el-hombre`; `s02` → `s02-el-hombre` y luego `s02-nadador` anclado a `piscina` (ver G3). Hacer volver el motivo en s06 o s05, por ejemplo con el stem de teclado de `aprender-a-medir`.

**M4. El tema entra bajo la voz: su primera frase queda ducked 12 dB.** *(medido)*
- **Momento:** 7:50,4–7:54, s10 (voz en 470,4, `voz_retraso_s` 2,2).
- **Qué pasa:** el tema suena a −24 dBFS durante 1,7 s sin voz, y cuando entra «Próximo episodio…» baja a −38 (`duck_db` −12). La melodía de quena empieza en el segundo 2,25 del archivo, es decir en 470,45: justo con la voz. La primera aparición de la quena queda tapada.
- **Regla:** audiovision-2 paso 8 (la voz y la melodía compiten por registro, no solo por volumen); BF28; Mu7.
- **Gravedad:** media.
- **Cambio:** `escenas.json` s10: `voz_retraso_s` de 2,2 a unos 8,5 s para que la frase de quena (2,25–8,25 s del tema) suene entera y la voz hable sobre el segundo compás; o `duck_db` de −12 a −6 con el tema en una octava que no pise la voz. Necesita `cola_s` mayor (ver G1).

**M5. Apertura del video: la música es inaudible los primeros 5 s.** *(medido)*
- **Momento:** 0:01–0:05, s00.
- **Qué pasa:** música+SFX entre −48,7 y −54 dBFS (0,25 s de ventana) frente a la voz a −19, más de 30 dB, y el lecho posterior está en −36 a −43. La pista arranca con un fundido de 1 s y el pulso de tajadas («un golpe por compás» en `musicalizacion.md`) no se oye hasta 6,3 s.
- **Regla:** Mu1; audiovision-2 BF17 (la entrada es la decisión que más cuenta).
- **Gravedad:** media.
- **Cambio:** `escenas.json` s00 `audio.duck_db` de −14 a −10 durante la primera frase, o `musica_construir.py` s00 sin el fundido de 1 s horneado (`afade=t=in:d=1.0`) y con el primer pulso a 0,3 s.

**M6. Licencias y registro: origen sin anotar y sin enlaces de Suno.** *(observado en `BIBLIOTECA.md`, `fuentes.md`)*
- **Qué hay:**
  - **Propio sin terceros:** s01, s07, s08, s09 y s10 son síntesis de `scripts/generar_audio.py`.
  - **Suno plan Pro** (10-nov-2026), «uso comercial según el plan, **[VERIFICAR]** términos vigentes y enlace de cada canción»: s00 `tajadas`, s02 `el-hombre`, s03 `pais-nuevo`, s04 `tres-velocidades` y s05 `la-deuda`.
  - **Origen sin anotar o sin maestro:** `s02-nadador` (001), `s04-capas`, `s05-puente` y `s06-aprender-a-medir`. `BIBLIOTECA.md` los marca «sin maestro demostrado»; `fuentes.md` línea 95 sigue en la numeración vieja.
- **Regla:** CLAUDE §1.1·3 (licencia clara) y REGLAS_SUNO regla 16. Solo señalo preguntas, no es asesoría legal. Preguntas: ¿qué plan ve la cuenta de Gerson hoy?; ¿qué cubre la licencia de las pistas hechas antes de suscribirse?; el material generado con IA puede no tener titularidad exclusiva y Content ID puede reclamarlo (verificar, no afirmo).
- **Gravedad:** media.
- **Cambio:** `fuentes.md`: una fila por cada `p6` de s00–s10 con su pista de origen, fecha, plan y enlace; resolver el origen de las cuatro pistas dudosas antes del render final.

### LEVES

**L1. `estado_musica` desactualizado en 8 de 11 escenas y excepción `estados-musica` obsoleta.** *(observado)*
- `escenas.json` s01, s07, s08, s09 dicen «ausente» y las `excepciones` repiten «las pistas de las ESC 7 a 9 no existen»; hoy las tres suenan. Los textos de s00, s03, s04, s06 y s10 describen estados que no se oyen (G3).
- **Regla:** Mu1 (la excepción de «ausente» ya no existe).
- **Cambio:** reescribir `estado_musica` con lo que realmente suena y quitar la excepción `estados-musica`.

**L2. Hueco de 0,4 s en la pista de s08, tapado por la voz.** *(medido)*
- `s08-p6.mp3` tiene silencio digital de 29,86 s a 30,36 s de la pista (`silencedetect` −50 dB), que es 7:00,2 en el video. Queda bajo «Y en cada capítulo de su libro aparece alguien que denunció»: la voz lo tapa, pero la música vuelve +7 dB en 7:00,6 (−33 → −26).
- **Regla:** `musica_construir.py` («sin ningún vacío»); Mu1.
- **Cambio:** se arregla con G2 (otra pista); si se mantiene, rellenar el hueco (la pieza 000 lo trae a propósito, `perdio`–`otros`).

**L3. El silencio deliberado funciona, pero casi no se nota como corte de música.** *(medido)*
- **Momento:** 5:44,2–5:46 (s07, `sil_desde` 55,45 – `sil_hasta` 57,71).
- Dura 1,5 s por debajo de −80 dBFS (de 344,25 a 345,75); la música cae en 343,5–344,3 y vuelve en 345,75, 0,45 s antes de la voz. Pero el lecho previo está en −44 dBFS, 24 dB bajo la voz, así que lo que desaparece es casi inaudible; el silencio se oye por la voz que calla, no por la música.
- **Regla:** Mu5 («la música debe estar presente justo antes, para que se sienta»).
- **Cambio:** `escenas.json` s07: subir `nivel` de la pista unos 3–4 dB en los 6 s previos a `sil_desde` (por ejemplo con un tramo `desde_beat`/`hasta_beat`), y volver en `sil_hasta`.

**L4. Silencio propio del archivo del tema al empezar s10.** *(medido)*
- 468,2–468,55 s son −88 a −180 dBFS: 0,5 s de silencio del archivo `s07-tema.mp3` (0,5–22,5 s audibles) y el corte duro de s09. El resultado es una pausa de 0,62 s (`silencedetect` 468,08–468,70) tras «Y perdió»; es un buen hueco, pero nadie lo declaró.
- **Regla:** CLAUDE §1.2 (una decisión se declara).
- **Cambio:** `escenas.json` s10 `estado_musica`: «tema entra en `cerrar` tras 0,5 s de silencio»; o recortar el silencio del archivo para decidir la pausa en el JSON.

**L5. Efectos: sin choque tonal, pero algunos golpes se apilan y salen del pulso.** *(medido en los SFX; observado en el pulso)*
- `golpe.mp3` dura 3 s con dominante de 43 Hz (fa, tercera menor de re m: no choca). En s00 hay cuatro golpes a 0,25 s (17,9–18,65 s) con colas que se pisan, y `monedas` (ruido, centroide 6,3 kHz) cae en 9,76–10,30 s: 0,24 s después del pulso de 75 BPM en 9,52 y 0,02 s antes del de 10,32.
- `hoja`, `lapiz`, `afiche`, `soplo` son ruido o de poca altura tonal: sin choque.
- **Regla:** audiovision-2 paso 7 (jerarquía de sincronía); BF29.
- **Gravedad:** leve.
- **Cambio:** `escenas.json` s00 `props.sfx`: `monedas` en 9,52 y 10,32 (sobre el pulso), o dejarlas como «gotas» fuera de pulso a propósito; dos golpes en vez de cuatro en `sistema`.

## 3. Qué funciona (no tocar)

1. **Música de punta a punta** con 10 empalmes sin hueco: el único silencio total del video es el deliberado de s07 (más el de 0,62 s ya citado antes del tema). La suma cumple Mu1 y la regla de Gerson del 2026-12-05.
2. **Empalmes tonales entre pistas:** todo gira en re menor y su relativo fa mayor, con sol mayor y si menor como vecinos. No hay semitonos chocando en ninguna costura. La paleta tonal del episodio (la de `musicalizacion.md`) se conserva.
3. **Silencio de s07:** bien colocado, justo después del dato más fuerte («Ninguna de corrupción baja»), de duración correcta, con rampa de 0,35 s en vez de corte seco, y la música vuelve antes de la frase siguiente. No tocar su posición ni su duración.
4. **Ducking:** s00–s04 están a 22–24,5 dB de la voz, dentro de la regla de Gerson (20–24), sin bombeo dentro de las frases (sostén de 0,9 s). Las pausas dentro de una escena no hacen que el lecho suba (salvo la cola, M1).
5. **Corte duro s09 → s10 declarado** (`transicion_salida: duro`): el único corte duro del video, y está en el «Y perdió». La pausa que deja antes del tema es buena.
6. **Entrada del tema en `cerrar`:** el tema empieza en 468,7, medio segundo después del cierre del archivador (beat 0,3). Es el hit point mejor anclado del video.
7. **El acorde de s05 en 3:29,1** cae en la pausa de la voz, justo antes de «Y encontró algo peor». Es un acierto; hoy es accidental (G3), así que conviene anclarlo al beat `hallazgo` en vez de dejarlo a la suerte del montaje.
8. **Los SFX** (`hoja`, `lapiz`, `afiche`, `soplo`, `monedas`) tienen volúmenes bajos (0,12–0,35) y no tapan la voz ni la música; ninguno se queda en el lecho.
9. **s00 `soles`:** el último pulso del tema de tajadas cae a 0,04 s del beat.

## 4. Orden sugerido de arreglo

1. G1 (`cola_s` de s10) y M4 (`voz_retraso_s`), porque se resuelven juntos.
2. G2: cambiar las pistas de s07–s09 en `musica_construir.py`; regenerar con `python3 historia/videos/001-el-hombre/musica_construir.py s07 s08 s09`.
3. G3 con s04 primero (reconstruir con las tres capas), luego s00 y s03.
4. M1 (tope de +5 dB) como cambio en `MezclaEscena.tsx`.
5. M2, M5 y L3, que son ajustes de `nivel` y `duck_db` en `escenas.json`.
6. M6 y L1 (documentación) antes del render final.

No audité la mezcla de percepción (síncresis, valor añadido): eso queda para la auditoría con `audiovision`.
