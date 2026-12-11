# Flujo de trabajo de los shorts (TikTok, Shorts, Reels)

Pedido de Karma, 2026-12-11: «ya deberíamos de plantear un flujo de trabajo para que todo esto se haga de una forma
ordenada». Este archivo es ese flujo. Lo completan dos documentos más:

- [`SKILLS_SHORTS.md`](SKILLS_SHORTS.md): qué skill hace qué.
- [`ep1/PROTOCOLO_MESA.md`](ep1/PROTOCOLO_MESA.md): cómo conversan las sillas en dos rondas y cómo decide el árbitro.

**Estado:** propuesta, a la espera de la aprobación de Karma.

## Reglas que valen en todas las fases

1. **Cada agente carga su skill antes de trabajar.**
   - Lo invoca con la herramienta Skill y lo nombra en su informe.
   - El orquestador lo comprueba en el registro del agente. Si un skill no se cargó, la entrega no cuenta y se rehace.
   - Así se descubrió que el constructor del S6 v3 solo había cargado `canal-historia`.
2. **Mesa en dos rondas para cada decisión de fondo.**
   - Ronda 1: cada silla propone y declara qué otras sillas toca su cambio.
   - Ronda 2: cada silla responde a las propuestas de las otras.
   - Después decide el árbitro, que cierra con un pase de equilibrio para que ninguna silla gane de más.
3. **Cuatro aprobaciones de Karma, nunca más tarde:** A, B, C y D, abajo. Sin su aprobación no se pasa a la fase siguiente.
4. **Lo que no se hace sin pedido:** no se genera audio antes de la aprobación B y no se renderiza un video antes de la D.
   - Para revisar sirven cuadros fijos, hojas de contactos y la escaleta.
   - Un render a medio camino solo se hace si Karma lo pide.
5. **Rigor.**
   - Cada cifra, fecha y nombre lleva su fuente con página.
   - Las comillas van solo para citas textuales.
   - Lo que no se pudo verificar se marca `[VERIFICAR]` y no sale en el render final.
6. **Archivos pesados.** R2 es la única fuente.
   - Lo que se genera se sube a R2 en la misma sesión, con su manifiesto.
   - Lo que se usa se baja de R2 antes de medir.
7. **Roadmap.** Se actualiza `roadmap/roadmap.json` en cada aprobación.
   - Los tiempos que no se midieron quedan en `null`.

## Taller de Mairena y Escribidor Escribano: van los dos, en ese orden

Los dos skills se citan entre sí y se reparten el trabajo:

- **El taller de Mairena inventa.** Decide el ángulo, la escena, el dato que se pesa, el giro y el cierre antes de redactar.
- **El Escribidor Escribano revisa lo ya escrito.** Lo pasa por sus seis escalas: verdad, norma y ritmo, y la verdad manda.
- **El orden es fijo:** primero el taller y al final el Escribano.

El taller lo dice así: «Un texto puede salir limpio de las seis escalas y no decir nada. Para eso está este taller». El
Escribano dice que él «no inventa el ángulo, la escena ni la imagen de un texto: eso es del `taller-de-mairena`».

Por eso en la fase 2 el taller escribe y en la fase 3 el Escribano revisa. Si se usara uno solo, el guion saldría correcto
pero plano, o con gancho pero con errores.

## Audiovisión 1 y 2: puntos de control obligatorios

`audiovision` (Chion: relación entre sonido e imagen) y `audiovision-2` (Davis: música para imagen) son controles de
cumplimiento, no consejos. Cada control se escribe como una lista de chequeo en `mesa/` y la firma la silla de sonido.

| Control | Fase | Skill | Qué se comprueba antes de seguir |
|---|---|---|---|
| **AV-1 guion sonoro** | 3 | `audiovision` | Dónde calla la voz. El silencio, con un motivo. Puntos de síncresis (qué golpe visual coincide con qué sonido). Qué queda fuera de campo. Que el texto en pantalla no compita con la voz. Valor añadido de cada efecto |
| **AV-2 spotting musical** | 3 | `audiovision-2` | Dónde entra la música, dónde sale y por qué. Su estado en cada tramo. El pico alineado al golpe. Que la pista exista y tenga licencia. Que no se repita de más en la serie |
| **AV-3 voz** | 4 | `audiovision` | Una toma por escena. Ningún salto de distancia ni de registro. Respiros. Cotejo de la toma con el guion, palabra por palabra |
| **AV-4 mezcla** | 6 | los dos | Voz a −16 LUFS. Música 20–24 dB debajo. Fundidos de al menos 6 cuadros. Ninguna entrada en seco sin motivo. El silencio se oye. Que se oiga en un celular |

## Las fases

| # | Fase | Skills que se cargan | Qué sale | Aprobación |
|---|---|---|---|---|
| 0 | **Material** | `canal-historia`, `producir-episodio`, `dataviz` y `remotion-maps` para mapas | Mapa del contenido del episodio (qué unidades caben en shorts). Inventario de R2 con hojas de contactos. Huecos reales (p. ej. el mapa del Perú de 1750) | — |
| 1 | **Ángulo y dirección de la serie** | `taller-de-mairena` (ángulo), `experto-youtube`, `direccion-historia`, `estructura-visual-motion`, `diseno-y-animacion`, `teoria-del-color`, `skill-tipografico` | `direccion.md`: ángulo de la serie, lenguaje gráfico, paleta, letra, rejilla 9:16, lista de shorts con su gancho y su golpe | **A. Karma aprueba la dirección antes de que se escriba un guion** |
| 2 | **Guion: invención** | `taller-de-mairena`, `experto-youtube` (gancho, retención, bucle), `entrada-pisa` (el choque de los primeros 2 s), `multimedia-learning`, `direccion-historia` | Guion por short escrito para el oído y para la imagen: cada frase con lo que se ve, el dato que se pesa, el giro y el cierre | — |
| 3 | **Guion: mesa** | Escribano (`escribidor-escribano`), rigor (`direccion-historia`), enseñar (`multimedia-learning`), plataforma (`experto-youtube`), sonido (**AV-1** y **AV-2**), estructura visual (`estructura-visual-motion`) y dibujo (`arte-generativo-svg`: ¿se puede dibujar?) | Dos rondas, árbitro, pase de equilibrio y guiones aprobados por la mesa | **B. Karma aprueba el guion terminado antes de generar el audio** |
| 4 | **Voz** | `audiovision` (**AV-3**), `direccion-historia` (cómo se dice), `docs/RUTINA_ELEVENLABS.md` | Tomas nuevas en ElevenLabs (o del banco), cotejadas, a −16 LUFS, subidas a R2. Tiempos de palabra con whisper | — |
| 5 | **Style frames** | `estructura-visual-motion`, `arte-generativo-svg`, `arte-vectorial`, `alineacion-visual`, `teoria-del-color`, `skill-tipografico`, `dataviz` | 2 o 3 cuadros fijos a tamaño real del short de muestra, dibujados con el acabado mínimo (ver `ep1/auditoria/S06v3_svg.md`). Los audita la mesa visual (estructura, dibujo, alineación, color) | **C. Karma aprueba 2 o 3 cuadros de estilo antes de construir** |
| 6 | **Construcción de la muestra** | `canal-historia`, `remotion-best-practices`, `diseno-y-animacion`, `design-interface-animation`, `arte-generativo-svg`, `arte-vectorial`, `alineacion-visual`, `audiovision` y `audiovision-2` (**AV-4**), `remotion-captions` | Un short de la mitad de la serie, construido y verificado con cuadros fijos y hojas. Las piezas nuevas quedan reutilizables en `src/shorts/` | — |
| 7 | **Auditoría de la muestra** | Todas las sillas en paralelo, cada una con su skill. Después el árbitro | Auditorías en `auditoria/` y lista de arreglos. Se corrige y se vuelve a medir. Recién entonces se renderiza **un** video | **D. Karma aprueba la muestra antes de renderizar el resto** |
| 8 | **La serie** | Los mismos de 6 y 7. `experto-youtube` y `skill-tipografico` para títulos y portadas | Los demás shorts por tandas, cada uno con su auditoría corta y su verificación (tsc, reglas, cuadros, LUFS). Orden de publicación, títulos y portadas | Karma revisa cada tanda |

## Dónde estamos con el Ep. 1 (2026-12-11)

- **Fases 0–3:** ya se hicieron, pero sin este flujo.
  - Las aprobaciones B y C no se pidieron.
  - La muestra S6 se construyó dos veces. Karma la rechazó las dos: se ve «verde», como boceto, y el guion suena a extracto.
- **Paso siguiente con este flujo:**
  1. Volver a la fase 1 con las cuatro auditorías: SVG, alineación y color, estructura visual y motion, inventario de R2.
  2. Pedir la aprobación A.
  3. Reescribir el guion desde cero (fases 2 y 3), ahora con voz nueva de ElevenLabs permitida.
  4. Pedir la aprobación B.
  5. Hacer los style frames y pedir la aprobación C.
  6. Recién entonces construir.
