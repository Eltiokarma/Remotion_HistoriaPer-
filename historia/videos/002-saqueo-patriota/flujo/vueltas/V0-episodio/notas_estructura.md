# Notas de Estructura · V0-episodio (Ep. 2 «Saqueo patriota»)

<!-- Plantilla de historia/videos/largos/plantilla/notas_silla.md. Silla: Estructura. Skill: .claude/skills/estructura-visual-motion. -->

- **Skills cargados:** `estructura-visual-motion` (Read de `SKILL.md`, `references/estructura-y-secuencia.md` y `references/diagnostico.md`).
  Frases textuales: «Movimiento constante no equivale a progresión. Acelerar no construye ritmo.» (SKILL.md, «Brutal facts»);
  «antes de añadir algo, identifica el problema que resolverá.» (SKILL.md, «Jerarquía de corrección»).
- **Pieza revisada:** `guion-v7.md` (v7b, 2026-12-05), `escenas.json` generado por `animatic_construir.py` / `animatic_escenas.py`,
  `narracion_tiempos.json`, las voces `public/videos/002-saqueo-patriota/voz/s00–s09.mp3` (medidas con `ffmpeg silencedetect`) y las hojas
  de `auditoria_composicion_2026-12-05.md` y `salto_cortes_2026-12-04.md`. No hay `pieza.md` de V0 todavía. **No vi cuadros del
  episodio** (no hay render ni hoja de cuadros del animatic A7 en esta sesión): todo lo de «plano» sale de las tomas de cámara de
  `escenas.json`, no de la imagen.
- **Convenciones de lectura.** «Pantalla» = `duracion_s` (voz) + respiros de montaje (`voz_respiros`) + `cola_s`, que es como lo suma
  `src/direction/voz.ts` (`respirosTotal`). `duracion_s` solo es el MP3 sin respiros. Tiempos de párrafo: ±1–2 s (los calculé uniendo
  las frases de `narracion_tiempos.json` con el tablero y corriendo los respiros).

## Veredicto en dos ejes (de la estructura, sin haber visto la imagen)

- **¿Se entiende el orden del episodio?** Sí. La cadena «PERO / POR ESO» del guion (§Encadenamiento) se sostiene y cada acto tentativo cierra
  en un hecho o pregunta (ver «Actos» abajo).
- **¿Se siente la subida hacia el golpe?** A medias. La curva sube, baja y vuelve a subir (3·2·3·4·3·4·3·5·3·3) y el pico cae al 62–71 % del
  tiempo, pero (1) la desviación es 0,78, por debajo del mínimo 1 del validador; (2) el único silencio sin música cae en la escena de
  intensidad 4, no en la del pico; (3) el pico no tiene ninguna excepción de movimiento que lo distinga de otras siete travesías; (4) la
  pausa más larga del episodio (7,1 s) está después del pico, en s08.

## 1. La curva: guion frente a `escenas.json`

La intensidad **declarada en el guion y la de `escenas.json` son la misma** en las diez escenas. No repite la discrepancia 3·2·3·5 vs 4·4·4
del Ep. 3 (`FLUJO_LARGOS.md` §12); aquí el problema es otro: la curva no llega a desviación 1 y lo que acompaña (cambio, excepciones) quedó
viejo.

| Escena | Guion v7 (`**Intensidad:**`) | `escenas.json` | Coincide | `cambio` en `escenas.json` (resumen) | ¿Es el mismo `cambio` que el del guion? |
|---|---|---|---|---|---|
| s00 | 3 | 3 | sí | «nació con una deuda mal hecha afuera y con lo tomado adentro» | casi (guion: «pedida afuera y tomada adentro») |
| s01 | 2 | 2 | sí | «una guerra sin plata… un país que nace con dos deudas» | sí |
| s02 | 3 | 3 | sí | «los libertadores también tomaron… terminó de premio» | sí |
| s03 | 4 | 4 | sí | «quedó escrito como reclamo, y lo pagará… la gente común, más caro» | sí |
| s04 | 3 | 3 | sí | de «un préstamo» a «entrega 75, deja una deuda de 100…» | **no**: guion parte de «el préstamo era la salida» |
| s05 | 4 | 4 | sí | de «un préstamo caro» a «llegó la mitad, se malgastó, dejó de pagar» | **no**: guion parte de «llegó el dinero» |
| s06 | 3 | 3 | sí | de «el Perú no tenía con qué pagar» a «la plata… salía por mar» | **no**: guion parte de «el problema era la deuda» |
| s07 | 5 | 5 | sí | de «por fin hay con qué pagar» a «el primer contrato… antiguo socio» | **no, y está invertido**: el punto de partida de `escenas.json` ya es la respuesta; el guion parte de «no hay con qué pagar» |
| s08 | 3 | 3 | sí | de «el guano es la salida» a «se gasta antes de venderse…» | **no**: guion parte de «el guano es del Estado» |
| s09 | 3 (sube a 4 en los sellos, baja en el puente) | 3 | sí | de «cada caso por separado» a «un patrón…» | **no**: guion parte de «se arregla Londres» |

**Forma de la curva** (`ritmo.ts`: `desviacion` es la población; `DESVIACION_MINIMA = 1`):

```
3 2 3 4 3 4 3 5 3 3      media 3,3 · desviación 0,78 · rango 3 (2–5)      ▄▂▄▆▄▆▄█▄▄
```

- **Sube, baja y vuelve a subir:** sí. Picos locales 4 (s03), 4 (s05), 5 (s07); valles 2 (s01) y 3 (s04, s06, s08).
- **El pico:** s07, escena 8 de 10, del 62 % al 71 % del tiempo en pantalla (≈ 666–763 s de 1081). Dentro de s07 la fila pico es la
  ficha de Quirós que cruza el riel (≈ 36–45 s de la escena). Es un pico bien colocado (no es temprano).
- **El cierre baja:** de 5 a 3 y 3, pero «baja» apenas: s08 y s09 son 3 y s09 dura el 19,6 % del episodio. Dentro de s09 sí baja (tarjeta
  final negra, quieta).
- **¿Coincide con el golpe?** No. Ver nota 2.
- **El `intensidad-plana` declarado en `escenas.json`** dice «un solo pico en la ESC 7» y cita la curva del v5 (3·2·3·4·3·4·3·5·3·3): la
  curva es la misma, pero hay tres picos locales, no uno, y la desviación sigue siendo 0,78. La excepción sigue siendo necesaria mientras
  la curva no cambie; su motivo hay que reescribirlo, o quitarla con la curva propuesta.

### Curva que propongo declarar en la biblia (1–5, una por escena)

`3 · 1 · 3 · 4 · 2 · 4 · 3 · 5 · 2 · 3` → media 3,0 · **desviación 1,10** · rango 4 (quita la excepción `intensidad-plana`).

| Escena | Vigente → propuesta | Razón (relación, no adjetivo) |
|---|---|---|
| s00 | 3 → **3** | gancho: dos orillas y una pregunta; el contraste está en la yuxtaposición (100 que se deben / 75 que llegan; Londres afuera / haciendas adentro). Remata con el sello del impago y 3,5 s de cola con el gato |
| s01 | 2 → **1** | exposición: afinidad. Se establece el mundo (riel, Londres arriba, Perú abajo, dos deudas) sin ninguna excepción. Es el valle de partida y la tarea de la escena es enseñar la regla del riel, no sacudir. Si V1 muestra que su contraste real es mayor, vuelve a 2 y se declara `intensidad-plana` con motivo nuevo |
| s02 | 3 → **3** | primer mecanismo (secuestro en tres pasos) y primer acento visual del episodio: la palabra clave a pantalla completa |
| s03 | 4 → **4** | primer golpe: lo tomado se vuelve reclamo y billete sin respaldo, ráfaga de tomas cortas y el silencio. Cierra el acto 2 |
| s04 | 3 → **2** | segunda pasada por los mismos años, ahora por Londres: la cifra 75/100 ya se oyó en el gancho; aquí se explica el mecanismo (bono, precio sobre cien). Es un valle de explicación, no de conflicto |
| s05 | 4 → **4** | llega la mitad, se desploma la bolsa, el Perú deja de pagar y suena la pregunta de la segunda mitad. Cierra el acto 3 con la pregunta abierta |
| s06 | 3 → **3** | desvío antes de responder: la plata sale por mar. Sube a 3 en el prefecto, que es «el mismo La Fuente» |
| s07 | 5 → **5** | pico: el único cruce de carril del episodio; la respuesta a «¿con qué iba a pagar?» llega ligada a «el mismo socio» |
| s08 | 3 → **2** | mecanismo de adelantos (cuenta de Clay). Valle posterior al pico: da aire antes de la subida del balance |
| s09 | 3 → **3** | balance y respuesta a la pregunta central; sube a 4 solo en «llegó a ministro de Hacienda», baja en La Mar y en la tarjeta (1) |

Convención que uso en el tablero: la intensidad de la escena es el nivel de su beat principal; las filas (párrafos) suben o bajan 1 respecto
de él. Solo hay una fila 5 en el episodio (s07.p2).

## 2. Duraciones

| Escena | Voz (s) | Respiros de montaje | Cola | Pantalla (s) | % del total | Mayor pausa sin voz dentro de la voz |
|---|---|---|---|---|---|---|
| s00 | 39,5 | 0 | 3,6 | 43,1 | 4,0 | 1,2 (la cola de 3,6 es la pausa de remate) |
| s01 | 112,3 | 0 | 3,8 | 116,1 | 10,7 | 2,0 |
| s02 | 111,6 | 0 | 2,3 | 113,9 | 10,5 | 4,5 (antes de «Saqueo patriota») |
| s03 | 85,7 | 0 | 3,8 | 89,5 | 8,3 | 4,5 (tras «con más de un millón de pesos»); silencio sin música 2,08 s (77,33–79,41) |
| s04 | 95,5 | 0 | 3,8 | 99,3 | 9,2 | 3,5 |
| s05 | 75,4 | 11,3 | 5,6 | 92,3 | 8,5 | 4,0 |
| s06 | 108,0 | 0 | 3,6 | 111,6 | 10,3 | **6,0** (el muelle, sin voz) |
| s07 | 80,7 | 11,9 | 4,3 | 96,9 | 9,0 | **5,0** (1,0 de la toma + 4,0 de montaje; el arco de Quirós) |
| s08 | 99,2 | 3,2 | 3,7 | 106,1 | 9,8 | **7,1** (3,9 de la toma + 3,2 de montaje) |
| s09 | 203,0 | 0 | 9,0 | 212,0 | 19,6 | 5,0 y 5,0 (Echenique; ley de 1850) |
| **Total** | 1010,9 | 26,4 | 43,5 | **1080,8 (18:01)** | | |

- **¿El plano o la escena más largos están en el momento de más peso?** No.
  - La escena más larga es s09 (212 s, 19,6 %), de intensidad 3 y estructura de balance; la del pico, s07, mide 96,9 s, menos que la media.
    No es un error por sí: s09 contiene la respuesta a la pregunta central, pero entonces necesita su propia curva (nota 5).
  - La pausa sin voz más larga del episodio (7,1 s) está en s08, **después** del pico y a intensidad 2; la segunda (6,0 s) está en s06 (intensidad 3); la del
    pico mide 5,0 s. El orden de pesos de las pausas no coincide con el de la curva.
  - Quietud de cámara más larga entre tomas: 35,8 s en s02 (≈ 47–83 s) y 35,8 s en s04 (≈ 24–60 s), 27,8 s en s08. En s07, la mayor quietud es de 14,7 s y en s03 de 16,5 s.
    (Medido sobre `tomas` de cámara; dentro de esas quietudes hay una ventana con vida propia que no vi.)
- **¿Tres seguidas de duración pareja (±10 %, `max/min ≤ 1,1`)?** No hay trío. Con `duracion_s` el más cercano es s01–s03 (+31 %); con pantalla, s03–s05 (89,5 / 99,3 / 92,3, +11,0 %), a un punto de
  incumplir la regla. Pero hay un patrón más amplio: **ocho escenas seguidas (s01–s08) entre 89 y 116 s**, con desviación ≈ 9 %. Y s01 y s02 son casi gemelas: 112,3 y 111,6 s (0,6 %). A escala de escena el
  episodio late como un metrónomo de bloques de 1:30–2:00; lo que varía es el interior (tomas de 0,9 a 4,2 s, quietudes de 3 a 36 s).
- **La excepción `duraciones-parejas` declarada** dice «s03, s04 y s05 quedan a menos de 10 %»: es un dato del v5. Con la v7 medida, no hace falta.
- **La pregunta central:** la voz la dice a los 13,2 s (`narracion_tiempos`): cumple los 15 s. La excepción `pregunta-tardia` (motivo «hacia los 0:37») es del v5 y ya no hace falta. El guion dice «hacia los 0:12»: son 1,2 s más.

## 3. Cinco decisiones del episodio

**Qué cambia (frase).** Al principio la relación visual son dos orillas con el mismo dinero (Londres arriba: 100 que se deben, 75 que llegan; Lima abajo: haciendas tomadas) y dos listas
de culpables separadas. El acontecimiento cambia: el riel muestra que lo tomado adentro y lo prestado afuera pasan por las mismas manos (Kinder y Robertson en 1822–1825; Quirós, que cruza de carril en 1840; La Fuente,
acusador en s04 y acusado en s06) y que los que arreglan cobran (los comisionados de 1849). Al final esa relación es un solo riel de 1777 a 1849 con las dos pilas a la vista, afuera arreglada con comisión y
adentro, los reclamos grises, y la moneda del gancho vuelve.

**Qué permanece (constantes).**
1. **El mundo:** corcho con riel de fechas; derecha = después, arriba = Londres, abajo = el Perú; todo cuelga de su año (`DIRECCION_EXPEDIENTE` §17.2). Ninguna pieza cambia de carril salvo una (lo reservado).
2. **La cámara:** viaja por el riel con peso (`solemne` o `pesado`), nunca lineal; las «pasadas» sobre los mismos años están anunciadas por la voz («Volvamos a 1822»). Cuando el riel no se mueve, la cámara está quieta (≈ 80 % del tiempo sin toma activa).
3. **El vocabulario de pieza:** ficha a máquina, foto con marco de bando (almagre = investigado, añil = denunciante, marco partido = ambos), acta con las tres preguntas, sello.
4. **La rejilla y un esquema por plano** (A/B/C; `DIRECCION_EXPEDIENTE` §27): máximo 2 rótulos nuevos a la vez.
5. **La gramática de párrafo** de la voz: planteo, prueba, sentido, respiro; cada escena cierra con «Entonces,»; una toma de voz por escena.
6. **La paleta de escena:** tinta `#1c1b19`, papel `#ede4d3`, ocre `#c2a878`, rojo `#b3261e`, verde `#5e6b4e` (con la excepción `paleta` ya declarada para los dos bandos y el ultramar del gato).

**Qué progresa (dos variables).**
1. **La densidad del riel** (piezas y flechas acumuladas en las ventanas de cada escena, de `escenas.json`): piezas 30→41→51→66→75→83→95→107→110→134 y flechas 2→4→8→10→14→16→21→24→24→28 de s00 a s09. El riel
   se llena como se llena la deuda; esa es la progresión que el espectador ve, aunque ningún número la diga.
2. **La distancia entre carriles:** s02–s03 solo carril de abajo; s04–s05 solo carril de arriba; s06 una franja de mar por debajo del carril de adentro; s07 una pieza cruza de arriba a abajo; s08 los dos ya conviven; s09 vista de tramo
   completo, los dos carriles y los tres bandos a la vez por primera vez. Es afinidad creciente entre los dos lados: lo de afuera y lo de adentro dejan de ser dos historias.
   (Tercera, secundaria y declarada en el guion: el escalón de las mascotas 1→2→3; no la grafico.)

**Qué se interrumpe / se reserva.**
1. El **cruce de carril**: solo la ficha de Quirós (s07). No cruza nada más en todo el episodio.
2. La **sorpresa del gato sobre fondo ocre, 1,4 s, corte seco de ida y de vuelta**: única en el episodio (s07).
3. El **silencio sin música** (1,5–3 s): hoy en s03, ver nota 2.
4. La **tarjeta negra a pantalla completa con una sola palabra, quieta**: «SAQUEO PATRIOTA» (s02) y la tarjeta final (s09). Ninguna otra escena la usa.
5. Una **excepción de movimiento para el pico** (ver nota 3): hoy no existe. Propongo reservar «la cámara acompaña a la ficha en un viaje de 6 s o más» solo para s07; las demás travesías se quedan en ≤ 4,2 s.
6. El **rojo** para corrector y culpa, apagado para pérdida (§1.3): el reparto de verdad lo decide Pantalla; yo señalo que el filete rojo de la tira `G50` (ganancia ≥ 50 %) está en el pico y no es culpa ni corrector: avisar a Pantalla.

**Qué debe verse y cómo se comprueba.**
- *Debe verse:* en s07, que Quirós de 1840 es el mismo que socio de Kinder en 1822–1825 (la ficha cruza y se ve que es la misma pieza); en s06, que La Fuente acusador y La Fuente acusado son la misma cara; en s09, las dos pilas a la vez.
- *Se comprueba* (V2/V3): con la voz tapada, ¿se dice «el mismo hombre estuvo en Londres y en el contrato»? Prueba de silueta/escala de grises sobre la ficha y su cruce; pase de la curva medida (escala del dominante, porcentaje de tinta, plano) contra la declarada en las escenas de 4 y 5.

## 4. Color script por acto (en palabras)

Actos tentativos **confirmados** con una sola mejora: sin cambios de corte; **parto s09 en dos mitades solo para la curva y el color** (5a = s08–s09.p4; 5b = s09.p5–p9). Razón: cada acto cierra en un hecho o pregunta propia (s01 «dos deudas»; s03 «la pagará la gente
común»; s05 la pregunta de la segunda mitad; s07 «antiguo socio del banquero»; s09 el balance) y s09 de 212 s necesita tener dos movimientos.

Lo escribo de las piezas, los bandos y las reglas de `guion-v7.md`, `DIRECCION_EXPEDIENTE.md` y `escenas.json`; no he visto el color final (eso lo mide Pantalla).

- **Acto 1 · s00–s01 (planteo): afinidad.** Gama contenida: tinta y papel. Mapa de costas sin fronteras con Londres encendida (ocre) y Lima apagada; las cien monedas son el único objeto que lleva el ocre. El sello del impago es lo único que
  cierra con acento. En s01 el riel se presenta con la regla (derecha, arriba, abajo); Pezuela y San Martín entran con marco almagre (`RIEL` en `animatic_construir.py`) y no hay ningún sello. Nada brilla más que lo demás.
- **Acto 2 · s02–s03 (adentro): el acento se queda sin ganar peso, la pérdida baja el color.** El ocre se reparte en las haciendas (cinco distintas, con lacre) y en la fragata de Cochrane que cruza y tapa. Los bandos entran: almagre (San Martín, Monteagudo, Cochrane, Bolívar) y los
  únicos añil son el folleto contra Monteagudo (s02) y la carta del cónsul Tudor (s03). La tarjeta negra «SAQUEO PATRIOTA» es el primer momento de contraste máximo. En s03 los billetes pierden color a medida que se multiplican (el color baja, el papel no se deforma): el gris que no vuelve hasta 1850.
- **Acto 3 · s04–s05 (afuera): se llena el carril de arriba.** Aparece el primer añil de peso (La Fuente con **medio marco**: la mitad añil) y el almagre de Kinder, Paroissien y Robertson. Los puros, las cadenas y los lentes son acentos de utilería (no de paleta). Las cien monedas
  vuelven en s05 y la mitad se queda en tres montones en Londres; Riva-Agüero cambia a gris de acusado a propósito. La barra BOLSA CERRADA corre sola hasta 1849: cierra el acto con un grave (la barra ocupa el riel), no con un acento.
- **Acto 4 · s06–s07 (mar y guano): el contraste sube y se reserva.** s06: por primera vez una franja de mar por debajo del carril de adentro, de noche (el corte por coincidencia de forma volcán → velas); la foto de La Fuente completa su otra mitad en almagre: el marco partido
  (añil + almagre) es la comparación del episodio. s07: las islas y las aves en ocre (el valor más claro de la escena), y **fondo ocre liso solo para la sorpresa del gato, 1,4 s**. La ficha de Quirós es lo único que cruza el riel y la cámara la sigue. Aviso a Pantalla: el filete rojo de la tira `G50`
  compite con el cruce de la ficha.
- **Acto 5 · s08–s09 (el balance): convergencia.** s08: el esquema de Clay en una barra: 100, 75 en moneda y 25 en papel que se encoge a 5 (el mismo gris encogido de los reclamos del acto 2). s09-5a: el canje, la cuenta de Quiroz en barras y el acta de los comisionados, sin sellos todavía. s09-5b: sellos en orden de años (almagre INVESTIGADO / SIN PENA REGISTRADA); La Mar es el único añil con la
  pestaña `CUIDÓ` y la única hacienda que **vuelve a color** (cinta `DEVUELTA A SU DUEÑO`, sin lacre); en 1850 la hoja con lacre devuelve el color a los papeles grises. Vista de tramo completa de 1777 a 1849 con todos los bandos, y la tarjeta final negra y quieta.
  La moneda del gancho sobre el riel (coda opcional, nota 6) es el único regreso al encuadre inicial con algo cambiado.

## 5. Notas

| # | Dónde | Qué pasa → qué propongo | Afecta a | Prioridad | ¿Bloquea? | Medido / observado / sin ver | **Vuelta que lo resuelve** |
|---|---|---|---|---|---|---|---|
| 1 | Episodio, curva | La desviación es 0,78 (< 1, `ritmo.ts`) y por eso `escenas.json` declara `intensidad-plana` con un motivo del v5. → Declarar `3·1·3·4·2·4·3·5·2·3` (desviación 1,10) y rebajar a 1, 2 y 2 las escenas s01, s04 y s08. Las tres son exposición o mecanismo que ya se oyó. Si Dirección prefiere no tocar la curva, rescribir el motivo de la excepción (hay tres picos locales, no uno) | Dirección, Sonido (estados), Animación | ritmo | no | medido (cálculo sobre `escenas.json`) | **V0** (biblia); el número en `animatic_escenas.py` va a **V3 de cada acto** |
| 2 | s03.p4 vs s07.p2 | El único silencio sin música (2,08 s, `sil_desde/hasta` 77,33–79,41 de s03, tras «y más cara») cae en la escena de intensidad 4; el pico (5) es s07 y su pausa es solo de voz. CLAUDE §6 pide el silencio junto al dato más fuerte; Dirección pregunta si el golpe coincide con el pico. → **Decidir uno.** A (recomiendo): mover el silencio sin música al arco de Quirós (s07, de «socio de Kinder y de Robertson en Londres» a la vuelta a 1840, ≈ 4–5 s sin voz de los que 2 sin música) y dejar en s03 la quietud visual con música en nota grave; así golpe y pico coinciden. B: dejar el silencio en s03 y declarar el golpe emocional (s03, «la pagará la gente común») distinto del pico estructural (s07, «el mismo socio»); dos pesos con nombre | Dirección, Sonido, Animación, Texto (el guion llama `[SILENCIO 2s]` «una sola vez, ESC 3») | emoción | no | medido (posición); la elección es de Dirección/Gerson | **V0** (decide); **V3 acto 2/acto 4** (ejecuta) |
| 3 | s07.p2 (≈ 36–45 s de la escena), s09 | El pico no tiene excepción de movimiento: sus dos travesías duran 4,2 s, igual que otras seis (s01, s02, s05 y tres en s09), y su salto (11 383 px, de 1840 a 1824) es el quinto de diez; las de s09 (19 246 px) y s02 (20 808 px) son mayores. El texto de `intencion` de s07 dice «es el viaje más largo del episodio»: **no lo es** en píxeles ni en tiempo; lo único exclusivo es que **la ficha cruza de carril**. También dice la de s09 «la cámara vuelve una sola vez»: hay tres retornos hacia atrás (1849→1821 a 74,9 s, 1849→1827 a 141,2 s y 1849→1823 a 188,2 s). → Reservar para s07 (a) el cruce de carril (ya único) y (b) un viaje de cámara de 6 s o más que acompañe a la ficha (`solemne`); dejar las demás travesías en 4,2 s o menos y reducir los retornos de s09 a uno (La Mar) | Animación, Constructor, Sonido (el golpe grave del viaje) | imagen | no | medido (`tomas` de `escenas.json`) | **V3 acto 4** (s07) y **V3 acto 5** (s09); corregir los textos de `intencion` en V0 |
| 4 | s08.p5→p6 (≈ 88–95 s) | Respiro duplicado: la toma de s08 (regrabada el 5-dic) ya trae 3,9 s de silencio tras «unos cinco» y `escenas.json` suma otro respiro de montaje de 3,2 s (`voz_respiros`, desde la A4 del 3-dic, cuando la toma pegaba «unos cinco» con «Entonces» en 0,0 s). Quedan **7,1 s sin voz**, la pausa más larga del episodio y a intensidad 2 (el guion dice 4 s). → Quitar el respiro de montaje o acortarlo a 0,1–1 s para dejar 4–5 s totales, de modo que la pausa del pico (5,0 s) sea la mayor o igual. **Es hipótesis**: no sé si el respiro cubre la mascota 8; hay que mirar el cuadro | Sonido, Constructor, Animación | ritmo | no | medido (`ffmpeg silencedetect` en `s08.mp3` y `voz_respiros`); causa = hipótesis | **V3 acto 5** (s08) |
| 5 | s08–s09 (29 % del tiempo tras el pico); s09 (212 s) | El descenso es largo y s09 tiene un único número (3). Su curva real, de las filas, es 3·3·3·3·3·4·2·3·1. → Declarar en la biblia la curva por fila de s09 (tablero) y tratar s09 como dos movimientos: 5a (s08–s09.p4: arreglo, comisión, cuenta de Quiroz) y 5b (s09.p5–p9: ¿quién pagó?, sellos, La Mar, eco de la pregunta, tarjeta). Que el segundo movimiento tenga su propio «Entonces» ya lo tiene (p8); falta el cierre visual 5a | Texto, Enseñar, Animación | historia | no | medido (porcentajes); lectura = observado en guion | **V0** (biblia, curva por fila); **V3 acto 5** |
| 6 | s09.p8–p9 (coda del gato) | La moneda del gancho sobre el riel es el único retorno al encuadre inicial con algo cambiado (Block: «volver al encuadre inicial con algo cambiado»); el guion la deja como «coda opcional» (D5, decide Gerson). → Recomiendo hacerla: cierra la estructura y baja la intensidad al final | Animación, Imagen | imagen | no | sin ver (lo leo del guion §Mascotas y `animatic_escenas.py`) | **V0** (decisión de Gerson); **V3 acto 5** |
| 7 | s02.p3–p6 (≈ 47–83 s), s04.p2–p3 (≈ 24–60 s) | La cámara no hace ninguna toma en 35,8 s seguidos en s02 y en s04, y es en s04 donde se explica el mecanismo central 75/100 (p3), durante 22 s dentro de una foto viva. Hay que ver si la ventana tiene movimiento propio suficiente o es una imagen larga con voz. → Mirar los cuadros cada 4 s de esas ventanas; si no cambia nada, partir en dos tomas (cifra primero, consecuencia después) | Animación, Pantalla | ritmo | no | **sin ver** (solo medido en tomas) | **V1** (tira) y luego **V3 acto 2/acto 3** |
| 8 | `escenas.json` → `excepciones`, `cambio` de s04–s09 | Tres excepciones están desactualizadas: `pregunta-tardia` («0:37», hoy la pregunta suena a 13,2 s), `duraciones-parejas` («s03, s04, s05 < 10 %», hoy 11 % y 26 %) e `intensidad-plana` (ver nota 1). Y los `cambio` de s04–s09 en `escenas.json` no son los del guion (tabla de la sección 1; el de s07 está invertido). `escenas.json` es generado: se corrige en `animatic_escenas.py`. → Una sola fuente: tomar el `cambio` del guion y pasar la biblia | Dirección, Constructor | verdad (los textos de intención deben decir lo que hay) | no | medido | **V0** (decide qué texto manda); la regeneración va a **V3** |
| 9 | `flujo/tablero.json` | Tiene 61 filas; el encargo dice 63. No afecta a la columna, pero las claves son las del archivo (s00.p1–s09.p9) | Dirección | pulido | no | medido | **V0** |

## Hojas de revisión (solo estructura)

**Veredicto de estructura:** *se entiende* sí; *se siente* a medias. **Diagnóstico en una frase:** la curva y el golpe están bien ubicados pero el episodio no
reserva nada para su pico: el silencio, la pausa más larga y el viaje más largo están repartidos en otras escenas (capa: secuencia). **Pruebas aplicadas:** medida de duraciones y pausas,
tomas por escena, comparación guion–`escenas.json`; **pendientes:** ver el pico y las tres quietudes largas a tamaño final, prueba de escala de grises sobre el cruce de la ficha, y la prueba con una persona (¿cuándo entendió que es el mismo socio?). **Dependencias:** la hoja 3 solo funciona después de decidir la hoja 2; la hoja 4 es independiente.

### Hoja 1 · Curva (intención → secuencia)

| Campo | Contenido |
|---|---|
| Momento | Episodio completo, s01, s04, s08 |
| Observación | 3·2·3·4·3·4·3·5·3·3: desviación 0,78, por debajo del mínimo 1; `intensidad-plana` declarada con motivo del v5 |
| Hipótesis | s01, s04 y s08 tienen el mismo contraste que sus vecinas porque la curva se fijó en el v4 y no se ajustó a la v7 |
| Cambio | Declarar 3·1·3·4·2·4·3·5·2·3 |
| Resultado esperado | Valles más hondos antes de cada subida; el pico (s07) se lee como la subida mayor de las tres |
| Cómo comprobar | Desviación ≥ 1 en `npm run validar`; en V1 medir escala del dominante, % de tinta y plano en las escenas de 4 o más y ver que s07 supera a s03 y s05 |
| **Vuelta** | V0 (declaración) → V3 de cada acto (el número en el animatic) |

### Hoja 2 · El golpe no coincide con el pico (secuencia)

| Campo | Contenido |
|---|---|
| Momento | s03 (77,3–79,4 s) y s07 (≈ 36–45 s) |
| Observación | El único silencio sin música está en s03 (intensidad 4); el pico es s07 (5) y su pausa es de voz |
| Hipótesis | El silencio se puso donde el guion v5 ponía el dato fuerte («la pagará la gente común») y el pico se movió después al arco de Quirós |
| Cambio | Opción A: pasar el silencio sin música al arco de s07. Opción B: declarar dos pesos distintos |
| Resultado esperado | A: el espectador siente el golpe cuando la ficha cruza. B: el episodio tiene golpe emocional (s03) y pico estructural (s07) y los llama por su nombre |
| Cómo comprobar | Escuchar con la música quitada (sin sonido y solo audio); preguntar a una persona «¿cuándo se detuvo todo?» y «¿qué fue lo más fuerte?» |
| **Vuelta** | V0 (decide Dirección/Gerson); V3 acto 2 o acto 4 (ejecuta) |

### Hoja 3 · El pico sin excepción de movimiento (secuencia/comportamiento)

| Campo | Contenido |
|---|---|
| Momento | s07, ≈ 36–45 s de la escena; s09, 74,9 / 141,2 / 188,2 s |
| Observación | Travesías de 4,2 s por todas partes (s01, s02, s05, s07 ×2, s09 ×3); el pico mide 11 383 px, menos que s02 (20 808) y s09 (19 246). La `intencion` de s07 dice «el viaje más largo» y la de s09 «una sola vez» |
| Hipótesis | La cámara usa el mismo recurso para todo, por eso no marca nada. (Movimiento constante no equivale a progresión) |
| Cambio | Reservar para s07 el viaje de 6 s o más que acompaña a la ficha; dejar el resto en ≤ 4,2 s y un solo retorno en s09 |
| Resultado esperado | El cruce de carril se distingue de las demás travesías sin añadir efectos |
| Cómo comprobar | A/B con el mismo plano: viaje de 4,2 s frente a 6 s; revisar el recorrido completo después (una corrección local puede cambiar la lectura de s06) |
| **Vuelta** | V3 acto 4 y acto 5; corregir los textos de `intencion` en V0 |

### Hoja 4 · Pausa de s08 más larga que la del pico (ritmo)

| Campo | Contenido |
|---|---|
| Momento | s08 ≈ 88–95 s |
| Observación | 7,1 s sin voz (3,9 de la toma y 3,2 de montaje) frente a 5,0 s en el pico; el guion dice 4 s |
| Hipótesis | Respiro de montaje de la A4 que quedó cuando se regrabó s08 el 5-dic |
| Cambio | Quitar o reducir el respiro de montaje a 0,1–1 s |
| Resultado esperado | La pausa mayor del episodio queda en el pico o por debajo de él |
| Cómo comprobar | Medir otra vez con `silencedetect`; ver el cuadro de la mascota 8 para comprobar que sigue completa |
| **Vuelta** | V3 acto 5 (Constructor y Sonido) |

### Hoja 5 · El final: descenso largo sin curva propia (secuencia)

| Campo | Contenido |
|---|---|
| Momento | s08–s09 (29 % del tiempo tras el pico); s09 completa (212 s) |
| Observación | Un solo número para 212 s, con una subida a 4 en La Fuente (p6) y una bajada a 1 en la tarjeta; el 19,6 % del tiempo a intensidad 3 |
| Hipótesis | s09 reúne dos movimientos (¿quién cobró?, ¿alguien pagó?) bajo un solo número |
| Cambio | Curva por fila en el tablero; dividir en 5a y 5b para la biblia y el color script; hacer la coda del gato |
| Resultado esperado | El espectador percibe un cierre en dos tiempos y el último baja con claridad |
| Cómo comprobar | Gráfico de curva por fila en V1; prueba con una persona: «¿cuándo sentiste que terminaba?» |
| **Vuelta** | V0 (curva por fila en biblia/tablero) → V3 acto 5 |

### Hoja 6 · Quietudes largas con la cifra central (secuencia, sin ver)

| Campo | Contenido |
|---|---|
| Momento | s02 ≈ 47–83 s; s04 ≈ 24–60 s (la cifra 75/100 va en s04.p3, 22 s dentro de una foto viva) |
| Observación | 35,8 s sin toma de cámara en cada una; no vi qué ocurre dentro de la ventana |
| Hipótesis | Si la ventana no cambia, es la pieza más larga del episodio y cae a intensidad baja; si cambia, está bien |
| Cambio | Ver los cuadros; si no cambia, partir en dos tomas (cifra primero, consecuencia después) |
| Resultado esperado | El plano más largo queda en un momento que lo sostiene |
| Cómo comprobar | Cuadros cada 4 s de esas ventanas y prueba «sin sonido» |
| **Vuelta** | V1 (tira) y luego V3 acto 2 / acto 3 |

## Lo que funciona (no tocar al corregir)

- El pico está en el 62–71 % del tiempo y es la única escena con sorpresa del gato, cruce de carril y música «protagonista» en los respiros.
- El gancho es de afinidad y yuxtaposición (100/75, Londres/Lima) y la pregunta suena a los 13,2 s.
- s03 comprime antes del silencio (seis tomas de 0,9 s entre los 51 y los 74 s) y suelta después: es una subida de tensión bien hecha.
- La estructura de actos: cada uno cierra con un hecho o una pregunta y la cadena «PERO / POR ESO» del guion lo sostiene.
- La tarjeta negra con una palabra quieta («SAQUEO PATRIOTA», tarjeta final) y las tres actas con las tres preguntas (`auditoria_composicion`).

## Orden de versiones (una variable por versión)

1. A = pieza actual. B = solo la curva declarada (hoja 1). C = B + la decisión del silencio (hoja 2). D = C + viaje de 6 s en s07 (hoja 3). E = D + pausa de s08 corregida (hoja 4). F = E + curva por fila y coda en s09 (hoja 5).
2. Todas se comparan con el mismo formato, tamaño y audio.

## Respuestas a notas de otras sillas que me tocan

| Nota (silla, n.º) | Acepto / ajusto (cómo) / rechazo (por qué) | Regla |
|---|---|---|
| (ninguna recibida al cerrar estas notas) | — | — |
