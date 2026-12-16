# Muestra S6 · «De la piña al fraude» · informe

2026-12-11 · rama `claude/busy-albattani-bi76pt` · Remotion 4.0.539 · máquina: contenedor de la nube (4 CPU, 15 GB), **no** la laptop Huawei.
Guion: `guiones/v2/S06.md` (manda). Dirección: `direccion_v2.md` §9 SF1 y SF2. Arbitraje: `mesa/guion_arbitraje.md` §3 y §5.

**Estado:** render técnico correcto y revisión visual del agente (cuadros fijos). **Sin aprobación de Gerson y sin escuchar**: lo de sonido es medido, no oído.

## 1. Qué se construyó

```
src/shorts/tinta/          piezas de tinta reutilizables (los 11 shorts de foja)
src/shorts/ep1/S06.tsx     la composición de S6 (coordenadas del guion y qué pieza responde a qué beat)
src/shorts/ep1/registro.ts los shorts de foja del Ep. 1 → Root.tsx (composición `short-ep1-S06`)
videos/shorts/ep1/S06/fuente.json   lo decidido a mano: voz (tomas del banco), beats en cuadros DEL GUION, textos, música, sfx, ambientes, aires
videos/shorts/ep1/S06/s06.json      resuelto (no se edita): cuadros del short, recortes de voz, subtítulos de whisper
scripts/shorts_foja_construir.py    fuente.json → sNN.json (reusa vecinas/palabras_clip de shorts_construir.py)
scripts/cuadros_short.mjs           cuadros fijos de cualquier composición de short en una lista de cuadros (empaqueta una vez)
```

Los datos no viven en el componente: los beats, los textos, la voz, la música y la mezcla están en `fuente.json`; el componente
solo pone cada pieza en su lugar de la rejilla. Los beats se escriben con el cuadro del guion; el constructor aplica los aires
insertados (con su motivo) y comprueba cada beat atado a una palabra contra whisper: **desvío máximo 0,6 cuadros** (medido;
límite ±15).

### Piezas nuevas (`src/shorts/tinta/`) y para qué sirven en los otros shorts

| Archivo | Pieza | Uso en S6 | Uso previsto en la serie |
|---|---|---|---|
| `paleta.ts` | `TINTA` (tintas, los tres rojos, rastro, despojo, ocre, mercurio) y `REJILLA` 9:16 | todo | un solo módulo de constantes (§2 de la dirección) |
| `tiempos.ts` | tokens `micro/corto/medio/largo/paso/pasoAncho` y `kf()`, `vive()` en cuadros | todo | todos |
| `Foja.tsx` | `Papel` (grano estático), `Riel`, `Folio`, `Rubrica` (curva única de la serie), `FolioSiguiente`, `FichaFoja` | marcas fijas, cierre | los 11 (el cierre de S11 sin folio siguiente) |
| `Rotulo.tsx` | rótulo de rejilla: borde izq./der./centro, placa de papel con halo, α, «escrito a mano» con máscara | 28 rótulos | todos |
| `Trazos.tsx` | `Tachon` (con repaso) y `Subrayado` a mano, con azar de semilla | «del rey», QUINTO REAL | S1, S4, S8, S11 (corrector) |
| `Flechas.tsx` + `Flecha.tsx` | `FlechaFlujo` (hueca) y `FlechaDespojo` (dentada): máscara animada, punta con la tangente, arco por sagita, estado rastro | 3 flujos + 1 despojo | S4, S5, S11 (flujo, despojo); base para dinero, cargo, denuncia, castigo |
| `Materia.tsx` | `GotaTinta` (aplastamiento desde la base, `sx·sy = 1`), `Volutas` (vapor con ruido de semilla), `SelloTinta` (cae hacia la cámara sin deformarse) | gota, vapor, sello | S1 (gota opcional), S2/S8 (sello) |
| `Pegados.tsx` | `Lamina` (banda o ventana, atenuación SF1, pan con desenfoque de movimiento horizontal y fundido de costuras), `Nodo` (PNG con rastro y halo de papel), `Figura` (secuencia de cuadros con vaivén ≤ 4 px), `Cortina` + `barrido()` (objeto que cruza y tapa), `Etiqueta` colgada, `Ruta` (encendida/punteada, discos) | todo | S4 (barcos con `barrido`), S5 (ruta, mitayo con `Figura`), S11 (ruta) |
| `SubtitulosFoja.tsx` | subtítulos en tinta sobre la foja (clave en almagre subrayada) y en papel sobre negro/lámina | — | todos (S7 y S9 con `sobreOscuro`) |
| `Banda.tsx` | voz por tramos, música en piezas con curva de nivel en dB por cuadro, sfx, ambientes en bucle con −8 dB bajo la voz | — | todos |
| `tipos.ts` | `FojaData` (forma de `sNN.json`) | — | todos |

## 2. Desviaciones del guion y por qué

1. **Pan de 180 cuadros, no 140 (§5.6 aplicado).** Medido el de 140 con `pesado`: pico 2311 px/s (2683 px de recorrido). Se
   subió el aire de `f9 → f10` de 1,2 a 2,5 s (+39 cuadros): **el short dura 3151 cuadros (105,03 s), no 3112**, y todo lo que
   sigue al cuadro 1276 del guion corre +39 (escrito en `fuente.json`, `aires`). Aun así el pico no baja de 1000 px/s con
   ninguna curva del canal (ver §3): se usó `solemne` (la cámara con peso, CLAUDE §4) en lugar de `pesado` y se añadió un
   desenfoque horizontal proporcional a la velocidad (σ = 0,15 × px/cuadro, máx. ≈ 6 px). **Abierto.**
2. **Costuras de los paneos fundidas 80 px.** Los tres `recorrido-mina-almacen` no casan en el borde (dif. media de color 18–19
   contra 6–7 dentro de la imagen; cielo, cerros y camino corridos, visto a 1:1). Se funden con una máscara fija; el recorrido
   pasa de 2683 a 2523 px.
3. **El almacén no queda centrado en 540**: el panorama termina antes. Con el pan al tope, puerta y escudo caen en x ≈ 690
   (tercio derecho, 720 ± 36), no en 540. Para centrarlos haría falta otra lámina o escalar el panorama.
4. **`quintar` en x 560 (no 510):** en 510 lo cruzaba la flecha del quinto (510,1012 → 548,1148). Queda apilado sobre
   «QUINTO REAL» (mismo borde 560), y la flecha se arquea hacia la izquierda (sagita −12) con cinta de 16 px.
5. **«Quiroz, p. 84» en x 96, y 868–900 (bajo la ventana, a la izquierda)**: en x 717, y 1190 pisaba la aclaración de la
   décima (x ≈ 390–900, misma franja).
6. **«según Ulloa» y «Quiroz, p. 84» a 32 px**, no 28 (IMAGEN-7: mínimo 32 para lo que se lee).
7. **«y la alcabala» en x 741**, no 717: a 24 px de «despojo»/«según Ulloa» (741) era un «casi» de la rejilla (7–48 px).
8. **Etiqueta «del rey» y «para otros» con el texto en x 664** (el ojal y el hilo ocupan 640–656); «para otros» en y 664–708
   (en 656 tocaba el borde de la etiqueta).
9. **Placa de la ley de dos líneas, y 368–472** (el guion da y 372–444; dos líneas de 36 y 32 px no caben en 72 px).
10. **Sagita de las flechas del proceso 14 y 11 px**, no 30: en una cuerda de 96 px, 30 px (31 %) se leía como un gancho; el
    catálogo de la dirección pide 8–15 % de la cuerda. Dos curvaturas distintas.
11. **Subtítulos siempre en tinta:** van en la franja 1270–1420, que en S6 siempre es foja (la banda del horno termina en 1240 y
    la ventana en 860). Por eso no cambian de color en el corte duro (§5 de la dirección: el color sigue al fondo del tramo).
12. **«mina» entra con el pan** (c 1155), no con `f10`: la voz no la dice y se ve en la ventana al arrancar; así en `f10` entran
    solo dos rótulos nuevos (fundición y recua de plata).
13. **La recua se detiene en x 425**, un cuerpo antes de la marca de la fundición, para dejarle sitio al sello (510, 1000).
14. **Rúbrica:** se traza en el cierre (c 3115–3133); antes, su zona queda vacía. La dirección pide además las tres marcas
    «presentes desde el cuadro 0»: riel y folio lo están; la rúbrica no (no se puede firmar dos veces). Decide Gerson.
15. **Suspensión:** baja 9 dB (de +3 a −6) en 6 cuadros, se sostiene 0,6 s y vuelve con el paño (−4 en c 2968, 0 en 2980).
    La caída-y-sostén dura 0,8 s; la vuelta completa, 1,9 s.

## 3. Mediciones

| Qué | Valor | Tipo |
|---|---|---|
| Duración del MP4 (ffprobe) | 105,045 s (formato); vídeo 3151 cuadros a 30/1, h264 1080 × 1920; audio AAC | medido |
| Cuadros / fps | 3151 / 30 | medido (composición) |
| Sonoridad integrada (ebur128) | −16,0 LUFS (la meta de la dirección §7, −14 ± 1, está en [VERIFICAR]; la voz manda a −16, CLAUDE §6) | medido |
| Pico verdadero | −2,8 dBFS (pico de muestra de `ebur128=peak=true`; ≤ −1) | medido |
| 5,3 LU | LRA | medido |
| Tiempo de render (4 hilos, `date +%s`) | 191 s (render completo, `npx remotion render`, 4 hilos de `remotion.config.ts`); un primer intento cayó a los 182 s (ver abajo) | medido (contenedor de la nube, no la laptop) |
| Peso del MP4 | 19,5 MB | medido |
| Voz | 84,50 s de frases (80,5 % de 105,03 s); 92,07 s con los aires de cada toma | medido (banco) |
| Beats atados a palabra vs. whisper | desvío máx. 0,6 cuadros | medido |
| Pan (2523 px, 180 cuadros, `solemne`) | media 420 px/s · **pico 1201 px/s** (40 px/cuadro) · 22 cuadros sobre 1000 px/s | medido (curva exacta del peso) |
| Pan del guion (2683 px, 140, `pesado`) | media 575 · pico 2311 px/s | medido |
| Otras opciones medidas | `pesado` 180: pico 1691 · `solemne` 140: pico 1543 · `natural` 180: 1165 (sin solape) | medido |
| Costuras de los paneos | dif. media 18,4 y 19,3 (borde) contra 5,8 y 6,6 (dentro) | medido |
| Voz del banco `s05.mp3` | −16,0 LUFS, pico −0,2 dBFS | medido |
| Ambientes 07, 08, 13 | −30,4 / −30,3 / −30,4 LUFS → 0, 0 y −12 dB (tono a −42) | medido |
| Efectos (LUFS medido → ganancia) | mercurio −22,2 → −9,8 · punzón −17,0 → −17 · traba −18,3 → −15,7 · tachón −16,0 → −18 · lápiz −19,3 → −16,7 | medido |
| Música: nivel de las piezas | −38 a −40 LUFS (primeros 20 s) | medido |
| Tramos del MP4 (ebur128 por tramo) | pausa de la piña (36,6–38,9 s) −29,9 LUFS · voz (70–76 s) −16,0 · empalme de la música (72–74 s) −17,0 · rúbrica (103–104,9 s) −31,9 | medido |
| Contraste, daltonismo, teléfono | — | desconocido (no medido) |

**El primer render falló** en la mezcla de audio: Remotion escribe la curva de volumen de cada pista como un `if(between(t…))`
anidado por cada valor distinto, y ffmpeg rechazó la expresión de una de las rampas largas («Missing ')' or too many args»).
`Banda.tsx` escalona ahora las curvas de música y ambientes a 1 dB (y < −50 dB = silencio); el segundo render salió limpio. Sirve
para los otros diez shorts: una curva de nivel larga y continua no se puede pasar tal cual.

## 4. La música: `ep2-recorrido_v1`

- **El id existe** en `musica/BIBLIOTECA.md` (A · Suno de Gerson; 144,8 s; ≈ 75 BPM; sin stems; id de Suno **[VERIFICAR]**) y en
  `musica/rejillas.json`. No se usó la alternativa del §5.5.
- **Pero el maestro no está** ni en el repo ni en R2 (`musica/suno/` no existe en la sesión; el manifiesto no lo lista). Se armó
  la cama con tres piezas ya montadas que contienen la pista: `005…/musica/s06-m3b.mp3` (pista 0,73–74,29 s),
  `005…/musica/s07-m3.mp3` (73,39–≈ 94 s, antes de que entre rebelión) y `002…/musica/s06-m4.mp3` (85,36–117,93 s). Alineadas
  por los datos de `musica_v3.json` / `musica_v4_piezas.json` y comprobadas por correlación (s07-m3 ↔ s06-m4: 0,998 a 10 ms).
  Empalmes: suma en la pista 74,28 s (el cruce J de 0,5 s que ya tenía el episodio) y cruce de 15 cuadros en la pista 90,0 s.
- **Esas piezas traen el ducking del episodio horneado** (bajan bajo la voz del Ep. 1, no bajo la del short): por eso no hay
  ducking automático; la curva de nivel del guion (cama, escalón en la piña, retirada, pulso desde el giro, pico en «dos»,
  suspensión, salida) va escrita en `fuente.json`. Es lo mismo que hicieron los shorts sh07 y anteriores.
- El arranque de la pista se corrió a 1,339 s para que un pulso de `rejillas.json` caiga en «dos» (c 2811).
- **«Entra el pulso de la ventana C» en el giro** no se puede hacer: las piezas son mezclas sin stems. Se marca con +4 dB.

## 5. Lo que queda «a oído»

- Toda la mezcla (no se escuchó): la cama a −22 bajo la voz, el pico en «dos», la suspensión, la salida de la cama.
- Los dos empalmes de la música (pista 74,28 y 90,0 s; c ≈ 2173–2188 y 2652–2667) y si el ducking horneado de las piezas
  bombea bajo la voz del short.
- El tramo de `f23` cortado en 117,76 s (la respiración antes de «y el»).
- Los efectos a sus niveles: el mercurio (su golpe está a 1,38 s del archivo, no al principio), la traba bajo el corte duro.

## 6. Problemas abiertos

1. **El pico del pan (1201 px/s) pasa de 1000.** Con 2523 px y las curvas del canal haría falta ≈ 7 s de pan. Opciones: un pan
   más largo (más aire, o empezar bajo el paño), un recorrido más corto (la mina ya en la ventana al destapar) o aceptar el
   desenfoque como excepción. Decide Gerson; hay que verlo en un teléfono.
2. **El almacén no centrado en 540** (§2·3).
3. **Saturación en el golpe:** a la vista quedan ventana, ruta con tres marcas, recua y su rótulo, quinto tachado, décima,
   despojo con dos rótulos, «Quiroz, p. 84» y «y la alcabala»: más de 4 piezas con texto (el guion lo acepta así).
4. La rúbrica desde el cuadro 0 (§2·14).
5. No se hizo: simulación de daltonismo sobre cuadros reales, contraste medido sobre el grano, `rejilla_cuadros.py` /
   `composicion_comprueba.py` (son de 16:9), prueba en teléfono y en altavoz, `escenas.json` del short (excepciones
   `ensenar`, `sin-silencio`, `paleta` declaradas en el guion, no en un `escenas.json`).
6. `roadmap/roadmap.json` no se tocó (lo actualiza quien commitea).

## 7. Archivos de la revisión

- Cuadros fijos (1080 × 1920, ignorados por git): `muestra/cuadros/cNNNN.jpg`, en los cuadros del short
  0, 35, 330, 404, 420, 505, 640, 800, 1095, 1140, 1240, 1339, 1499, 1689, 1829, 1869, 1999, 2224, 2229, 2469, 2819, 2939, 2989,
  3099 y 3150 (los del guion desde el 1276 van +39).
- Hoja de contactos: `muestra/hoja_contactos_S06.jpg` (378 KB).
- Render: `out/shorts/ep1_S06.mp4` (fuera de git).
- `recursos/manifiesto.json`: sin cambios (las 22 imágenes ya estaban en disco con la huella del manifiesto; se comprobó una a una).
