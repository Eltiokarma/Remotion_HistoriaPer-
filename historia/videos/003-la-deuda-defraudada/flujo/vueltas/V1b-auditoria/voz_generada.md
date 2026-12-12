# Voz de la fusión generada (2026-12-12)

- **Clon:** «Joder Jolines» (`sku3dGbfu1taqEDqvHsQ`), `eleven_v4`, stability 0,65, similarity_boost 0,8; una toma por escena
  (CLAUDE §1.1·1). Configuración: `../../../fusion/narracion.json`. Tomas en `public/videos/003-la-deuda-defraudada/voz-fusion/`
  (la voz de la v7 en `voz/` no se tocó). Tiempos reales: `../../../fusion/narracion_tiempos.json`.
- **Prueba previa de pronunciación:** «Hegan» se transcribía «Higgins»; con la grafía de toma «Jígan» se transcribe «Heegan».
  «Dreyfus» y `[pause]` (1,56 s) salieron bien. La grafía va solo en el constructor; el guion sigue diciendo «Hegan».
- **Cotejo de cada toma contra el guion:** `narracion.py` (cobertura por frase) y una transcripción con `scribe_v1`. Las quince
  dicen el texto completo; los avisos «REVISAR» de s04, s07 y s08 eran cifras que el transcriptor escribe con dígitos. Nivel entre
  −15,8 y −16,4 LUFS.
- **Silencios:** s14, 2,27 s después de «absolvía». s04 salió con ≈ 4,2 s después de «en vales»; Dirección recortó 2,0 s de aire
  (queda en 2,22 s, dentro de 1,5–3 s) y corrió los tiempos posteriores.
- **Duración medida de la voz:** 15 tomas, ≈ 926 s (15:26). Con los respiros de montaje del guion (≈ 195 s), el episodio queda en
  ≈ 18:40 más la tarjeta.

| Escena | s | Escena | s | Escena | s |
|---|---|---|---|---|---|
| s01 | 52,8 | s06 | 65,5 | s11 | 40,4 |
| s02 | 116,0 | s07 | 48,1 | s12 | 61,0 |
| s03 | 58,7 | s08 | 35,6 | s13 | 35,8 |
| s04 | 85,4 | s09 | 63,1 | s14 | 80,9 |
| s05 | 54,6 | s10 | 49,0 | s15 | 78,6 |

- **Gancho:** la pregunta entra a los 11,3 s (≤ 15 s).
- **Para oír primero (Gerson):** s01 y el acto III (s07–s09) y, uno tras otro, el silencio de s04 y el de s14. «Hegan» en s08 y
  s14: si no suena bien al oído, se cambia la grafía y se regeneran solo esas dos tomas.

## Notas de Gerson al oír la voz (2026-12-12) y tomas regeneradas

| # | Al oír | Nota de Gerson | Cambio | Toma |
|---|---|---|---|---|
| 1 | 0:11 | Otra pregunta inicial | «¿A dónde fue a parar el dinero que se ganó con la venta del guano?»; «la deuda **interna** que el Estado reconocía dentro del país». Respuesta nueva en la ESC 6: «Ahí fue a parar el dinero del guano. Según Quiroz, la consolidación se diseñó para beneficiar a unos pocos con los recursos públicos del guano» (Q, p. 169) | s01, s06 |
| 2 | 0:41 | Quitar esa pregunta | Sale «¿Cómo se le quita la mancha a una deuda?» de la ESC 1; queda solo en la ESC 14 (toma sin cambios) | s01 |
| 3 | 1:46 | Poner el meme de Bugs Bunny | No cambia la voz (s02, «le dio una riqueza repentina»). El archivo no está en el repo, en R2 ni en el Drive con ese nombre: se le pidió a Gerson. Ojo de licencia (CLAUDE §1.1·3): personaje de Warner Bros. | — |
| 4 | 3:48 | «Un ejemplo de esos reclamos es el de Ignacia Novoa» | Reemplaza «Aquel reclamo fuera de plazo era el de…» | s04 (toma 0) |
| 5 | 8:28 | ¿Quién le da vales a quién? | «…con el contratista Joseph Hegan. El Estado le entregó por adelantado dos millones en bonos. A cambio, Hegan le iría entregando dos millones en vales: al comienzo, solo quinientos mil, y el resto en dos años.» (Q, p. 180, n. 143) | s08 |

Duraciones nuevas: s01 48,6 s (la pregunta entra a los 11,3 s), s04 85,2 s (el silencio volvió a salir de ≈ 4,2 s y se recortó
a 2,2 s, como la primera vez), s06 73,7 s, s08 42,8 s. Cotejo con scribe_v1: s01, s04 y s08 completas; «Hegan» se oye bien.
Las tomas anteriores quedaron fuera del repo (scratchpad de la sesión). Voz completa: 937 s (15:37).

**Segunda nota de Gerson sobre Hegan (2026-12-12).** «No se termina de entender… ¿con qué excusa?». La s08 suma «Un vale era un
papel en el que el Estado reconocía que te debía», el gobierno de Echenique como el que firma, el ferrocarril de Tacna a Arica
como razón del contrato y «Con ese negocio financió el ferrocarril» (Q, p. 180). En la pausa de 3 s entra la cuenta lado a lado
del Estado y de Hegan (pedido de Gerson; cálculo nuestro sobre la n. 143). Toma regenerada: 50,5 s, −16,1 LUFS.

**Tercera nota de Gerson (2026-12-12).** «No fue el Estado bajo una determinación nacional, sino corruptos en nombre del
Estado.» En s08 y s09 el sujeto de los canjes pasa a ser quien firma en nombre del Estado, y el país queda como el que paga;
entra en s09 «No fue una decisión del país. Según Quiroz, redes de autoridades corruptas y sus amigos usaron la deuda pública
para sus propios intereses» (Q, p. 173; p. 188). El tablero de la s08 ya no dice que el país «recibe el ferrocarril» (Quiroz no
lo dice). Tomas regeneradas: s08 52,1 s, s09 73,3 s, −16,0 LUFS.

**Cuarta nota de Gerson (2026-12-12): la progresión 1849 → 1853.** La s02 suma, con sus palabras, «Desde entonces, en Londres
volvieron a confiar en el Perú, y un papel que se emitiera allá valía casi lo que decía». En la s08 vuelve la fecha de Hegan,
atada a los plazos de 1852 («En agosto de mil ochocientos cincuenta y dos, entre los dos plazos de la consolidación, Echenique ya
había aprobado un canje así con Joseph Hegan, el contratista del ferrocarril de Tacna a Arica»), y en pantalla entra la línea de
tiempo del acto III. «El contratista»: así lo llama Quiroz en agosto de 1852; según el Museo Ferroviario de Tacna, el contrato
del ferrocarril es del 6 de agosto de 1852 [VERIFICAR]. Tomas regeneradas: s02 124,8 s, s08 55,0 s. Voz completa: 968 s.

**Quinta nota de Gerson (2026-12-12): el contrato de Hegan.** «Hay que buscarlo y expandirlo»; «no se siente lo escandaloso».
La s08 suma el contrato original del 6 de agosto de 1852 (fuente primaria, `flujo/vueltas/V2-voz/investigacion_hegan.md`):
rúbrica de Echenique; los intereses pagados con el guano; el tren de Hegan por 99 años; la ganancia del 6,5 % garantizada por
25 años; el traspaso en Londres en 1853, antes de que corriera el tren; y el déficit que pagó el Erario (1859, 1863). Sin
adjetivos: la lista en tres («Primero… Segundo… Tercero…») y el giro, más bajo. Toma: 126,1 s. Voz completa: 1039 s (17:19).
El guion pasa el techo de 2500 palabras (≈ 2630): se avisa a Gerson.
