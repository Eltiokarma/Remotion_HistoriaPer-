# Ep. 3 · Nivel Ep. 1 y arbitraje visual aplicados a todo el episodio (5 de diciembre de 2026)

Sigue a `RETOMAR_EP3.md`, `NIVEL_EP1.md` (skill producir-episodio), `arbitraje_visual_2026-12-04.md` y `pendientes_2026-12-05.md`.
Sin render de video: solo cuadros fijos (`historia/out/ep3-n1`, `ep3-n3`, `ep3-n4`, fuera de git). La fe de los textos es la del Escribano:
`fe_nivel_ep1_2026-12-05.md`.

Se trabajó en la rama de la sesión (`claude/sharp-hamilton-bj7omd`), no en `main`: la sesión en la nube obliga a esa rama.

## 1. Qué fallaba

- **Saturación.** Hasta 20 piezas visibles por cuadro (s01) y 20 encendidas (s02), frente a un tope de 6 y 4 (A13). En el conteo de corridas de
  `composicion_comprueba.py`, eran 10 corridas con exceso de encendidas y 13 con exceso de visibles.
- **Tomas de mapa.** Había dos de más de 4 s a escala 0,6, con letra que no se leía.
  - **s02 (≈ 20 s):** la cámara abarcaba la hoja del especulador y la de las cuatro manos (1250 px de alto).
  - **Cierre de s04:** el grabado más el suegro y sus vales.
  - **Cierre de s02:** el plano iba de la ley a CORR (2100 px de alto) y se veía como un mapa.
- **Sin pantallas negras** (A7). La pregunta del gancho, la cita «de preferencia», «los consolidados» y la pregunta del Ep. 4 eran fichas o tiras sobre el corcho.
- **Regla de 16 y barras 100/65 como texto.** Eran tiras sueltas, sin la proporción a la vista.
- **Actas sin las tres preguntas** (A4/A14). Usaban PEDÍA, OFICIALMENTE y PERO, y el campo «QUÉ LE PASÓ» quedaba vacío.
- **Textos que el Escribano no sostiene.**
  - «NO ES LA LEY: SON LAS PERSONAS»;
  - «≈ 50 % DE LOS VALES…», que la voz no dice;
  - «LIMA → LONDRES» como viaje «de los vales»;
  - la página 551 como fuente de «provisional» (está en la 535);
  - el «16 de cada 100» sin «≈», sin «en vales» y sin «directamente».
- **s07.** El viaje Lima → Londres entraba 1,7 s antes del negro de la pregunta y no se leía.
- **Música de s07.** El constructor tomaba el primer velo de la escena como el negro final. Al aparecer el negro de la pregunta, la elegía
  quedaba fuera de orden y `musica_construir.py` borraba `s07-m6a.mp3` y `s07-m6b.mp3`.
- **`validar`.** Daba dos errores: s05, s06 y s07 duraban casi lo mismo (±10 %), y la curva de intensidad era plana (desviación 0,97).

## 2. Qué cambió

- **Motor** (`riel_motor.py`): el presupuesto de piezas encendidas ahora es por episodio (`EP.presupuesto`). El Ep. 3 usa 4 (A13) y los
  demás siguen con 5. **Regresión:** el Ep. 1 se reconstruyó y su `escenas.json` no cambió (`git diff` vacío).
- **Herramientas.** `aplanar.mjs` y `cuadros_episodio.mjs` aceptan `REMOTION_CHROME`, porque en la nube no se puede bajar el Chrome de Remotion.
- **Hojas y cambio de hoja.**
  - s01 pasa a tres hojas, s02 a dos, s03 a tres y s07 a tres. Lo dicho sale al cambiar de hoja.
  - En s02, lo de la hoja 1 sale en «Algunos capitalistas» y la cámara se queda con las manos.
  - El cierre de s02 enmarca las cuatro manos y CORR.
  - El cierre de s04 enmarca solo el grabado.
- **Pantallas negras** (A7, G11):
  - la pregunta del gancho (s00);
  - «…me los firmara de preferencia», con su fuente (s04);
  - «LOS CONSOLIDADOS», con su definición (s05);
  - la pregunta del Ep. 4 (s07).
- **Casillas.**
  - `V_REG16` es una cuadrícula de 10 × 10 con 16 casillas llenas.
  - `V_BARRAS` muestra 20 casillas de gasto público y 13 de 65.
  - Las dos son ventanas aplanadas y subidas a R2.
- **Actas.** Novoa, Torrico y Echenique llevan NOMBRE · CARGO Y AÑOS · QUÉ HIZO · CUÁNTO DINERO SE LLEVÓ · QUÉ LE PASÓ · FUENTE, con la fe del
  Escribano (§1). El acta de Novoa ya no tiene bando.
- **Correcciones del Escribano aplicadas** (§5.1):
  - el pie de las barras cita las pp. 535 y 551;
  - la regla de 16 dice «≈», «en vales», «directamente», «venales» y cita la p. 172;
  - la cita abre con «…me» y cita las pp. 174-175, n. 121;
  - la definición de «los consolidados» dice «robo políticos»;
  - FUERA6 dice «la mayoría…»;
  - TESIS cita las pp. 17-18 de Cueto;
  - LONDRES lleva «MENDIBURU, 1853 · Q, P. 179»;
  - MITAD sale (la voz dice «parte», no «la mitad», y el libro da 50 % y 46 %).
- **Cursor del riel.** El caso Novoa va en 1852 y las cartas en 1853. En s04, el cursor va a 1831 con «En mil ochocientos treinta y uno» y vuelve después.
- **Mascotas.** Entran el cuervo, junto a la carta de junio (s04), y el gato, al cerrarse el acta de Echenique (s06).
- **s07.** Entran el retrato de Quiroz, el tachón sobre «LUJOS», el libro, los sobres con su vale y Lima → Londres anclado a «la deuda que se infló en Lima».
- **`validar`.**
  - Intensidades: s04 = 3, s06 = 3 y s07 = 1.
  - Respiros de s05: 4,5 s tras la regla, 4 s tras el negro, 1,5 s tras la respuesta y 3,5 s al cierre.
  - Con esto, s05, s06 y s07 ya no duran lo mismo.
- **Música** (`musica_construir.py`). s07 toma el último velo, el del cierre. La música y el sonido se reconstruyeron en orden
  (animatic → música → sonido → animatic), sin «no encuentro la pieza».

## 3. Cómo se midió (antes → después)

| Medida | Antes | Después | Instrumento |
| --- | --- | --- | --- |
| Visibles máx. por cuadro | 20 | 9 | `animatic_construir.py` (M7) |
| Encendidas máx. | 20 | 6 (1,5 s en total sobre 5) | M7 |
| Tomas de mapa > 4 s | 2 | 0 | M7 |
| Piezas con texto < 24 px | 41 | 14 | M7 |
| Corridas: exceso de encendidas / visibles | 10 / 13 | 4 / 0 | `composicion_comprueba.py --todo` |
| Corridas «casi alineadas» / fuera de margen | 33 / 12 | 33 / 10 | ídem |
| `npm run validar -- 003…` | 2 errores | sin errores | validar |
| `npm run typecheck`, `npm run reglas` | — | verdes (179 archivos) | — |

**Observado** en cuadros cada 3–4 s (escala 0,5):

- las actas de Torrico y Echenique se llenan y se sellan;
- los cuatro negros se leen;
- en la regla de 16, las casillas se encienden una a una;
- las barras quedan una debajo de otra;
- s02 ya no tiene la toma de mapa;
- Lima → Londres se lee unos 2,5 s antes del negro.

**Desconocido:** cómo suena; nadie escuchó la mezcla nueva.

## 4. Lo que sigue sin hacer

- **Rótulos de abajo** (A6): el Escribano dio 21 con fuente (§2). Casi ningún hito del Ep. 3 cae dentro de una ventana, así que hacen falta
  con `corcho=True`, y eso es decisión de Gerson.
- **Avisos que quedan.**
  - 33 «casi alineadas»;
  - 13 piezas sin línea;
  - 10 fuera de margen;
  - 5 encendidas en cuatro tramos cortos (s01 97–101 y 149–152, s04 22–27, s06 54–57);
  - referencias de menos de 13 px.
- **Pendientes del motor:** M4, M8, M9, M10 y C32.
- **Aperturas de ≤ 1,5 s** en s04–s06.
- **La «doble presentación» de NOVOA.**
- **Hueco de corcho vacío.** Entre el fin de s03 y Torrico hay un tránsito de cámara de ≈ 3 s.
- **Voz para «las tres preguntas»** del expediente y eco de la pregunta en el clímax: el guion del Ep. 3 no las tiene; habría que regrabar.

## 5. Decisiones de Gerson (5 dic., «acepto tus recomendaciones en todo»)

- **Rótulos de abajo con corcho.** Van ACREEDORES DE LONDRES (s01) y MENDIBURU A LONDRES (s07).
  - LEY DE CONSOLIDACIÓN no va: entra con la ficha LEY y la repetiría, que es la condición del Escribano.
  - ACUSACIÓN no va: cuelga de 1831 y el riel de cuadro empieza en 1851, así que no se ve.
- **Sello de Novoa:** CONTINÚA, porque el Ep. 4 retoma «el caso Novoa».
- **Acta de Echenique:** su declaración de no haberse beneficiado personalmente va como subtítulo («DECLARÓ: …»).
- **Se confirman:**
  - casillas sin rojo;
  - PBI fuera;
  - nota de 18 px;
  - Elías con banda;
  - ESC 7 vaga;
  - sin regrabar la voz.
- **Ajuste fino:** queda para después de la muestra.

## 6. Muestra

Episodio completo a 960 × 540 (`out/ep3-muestra-completa-n1-vista.mp4`, fuera de git), renderizado por tramos (`render_tramos.sh` y
`unir_tramos.sh`, crf 30).

**El primer render salió sin música**, por un error de orden. Después de `sonido_construir.py` corrí otra vez `animatic_construir.py`, que
reescribe `escenas.json` y deja vacío el bloque `audio`. Se rehízo en el orden correcto: animatic → música → sonido, sin repetir el animatic.

**Medido en la muestra buena** (26,4 MB, 13:00, −16,0 LUFS integrados): con `silencedetect` a −50 dB y 1,5 s, el único silencio es el
deliberado de Novoa (1,52 s, en el segundo ≈ 334). El tema suena en la tarjeta final.

**A revisar al escuchar.** El plan de música del Ep. 3 (v5/v6, del 4 de diciembre) es «por estados con ausencias», con pistas propias del
episodio. `CLAUDE.md` §6 (5 de diciembre) pide música de la biblioteca común. La medición no encuentra huecos, pero falta oírlo.
