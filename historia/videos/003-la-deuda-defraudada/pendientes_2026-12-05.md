# Ep. 3 · Pendientes al pausar (5 de diciembre de 2026)

> **Actualización del 5 de diciembre (tarde):** el §3 (arbitraje visual fuera de las muestras) quedó aplicado a todo el episodio, con el nivel del Ep. 1.
> Ver `nivel_ep1_aplicado_2026-12-05.md`, que dice qué cambió, cómo se midió y qué falta, y `fe_nivel_ep1_2026-12-05.md`, con la fe del Escribano.
> Las decisiones del §1 siguen abiertas.

> **Para retomar desde otra sesión, empezar por `RETOMAR_EP3.md`** (escrito el mismo día): ordena la lectura, las herramientas y las decisiones del Ep. 1 que ya cierran parte de esta lista.

Gerson pidió volver al Ep. 1. El Ep. 3 queda así: guion v6 con fe del escribano y del cotejo, voz final (ElevenLabs v4, toma B), música y sonido montados, animatic A2 con el arbitraje visual aplicado **solo en las dos ventanas de muestra** (A 0:00–2:00 y B 3:56–5:56) y las dos muestras entregadas (`historia/out/ep3-muestra-A-gancho-0000-0200.mp4`, `historia/out/ep3-muestra-B-cuatro-manos-novoa-0356-0556.mp4`, ≈ 35,6 MB, fuera de git). Al retomar, empezar por este archivo, por `arbitraje_visual_2026-12-04.md` y por `animatic_a2_2026-12-04.md`.

## 1. Decisiones de Gerson pendientes

Van con la recomendación del árbitro como provisional; nada de esto está confirmado.

1. **Nada se borra:** ¿ninguna pieza de evidencia se retira dentro del episodio y lo ya dicho solo pasa a otra hoja del corcho? (provisional: sí, cambio de hoja; `DIRECCION_EXPEDIENTE.md` §1).
2. **PBI:** ¿sale el «≈ 5 % DEL PBI» que la voz no dice? (provisional: sale, regla G5).
3. **Nota de honestidad a 18 px** (equivalencia en soles, «estimación provisional»): excepción a P12 (provisional: 18 px).
4. **Color de las 16 casillas y del 65 %:** ¿rojo de culpa o tinta con rojo solo en el filete? Serían las mayores manchas rojas del episodio.
5. **Elías en la ESC 3:** ¿retrato histórico con su banda o medallón sin banda para que no se lea como presidente? (provisional: retrato con banda). En el gancho ya va como silueta sin nombre ni banda.
6. **Música bajo la voz:** la mezcla la deja 21–23 dB bajo la voz; `CLAUDE.md` §6 pide 12–18 dB. ¿Se actualiza la regla o se sube la música?
7. **Voz ≤ 80 % de la escena:** la v6 queda en ≈ 87 % (677 s de voz en ≈ 774 s). ¿Se alargan los respiros de montaje?
8. **Del arbitraje del guion** (`arbitraje_guion_2026-12-04.md`, marcas [Gerson]): apertura de dirección, cláusula de Midas, Tristán/Echenique en pantalla, voz de autor, personajes en el mecanismo, Coz.
9. **Detalles de redacción del escribano** (todos Baja): «lo llama» en Midas, la bisagra repetida en ESC 1/2/5, el fragmento «Por novecientos cuarenta y ocho mil quinientos pesos en vales.», «Hubo más.», «el título de este episodio» en la ESC 7.
10. **ESC 7, encargo de Mendiburu:** «el otro tenía que ver con estos mismos vales» es vago; el cotejo propone «el otro era convertir una parte de esos vales en deuda externa» (Q p. 179), pero adelanta la pregunta del Ep. 4. Decisión de dirección.

## 2. Para escuchar (nadie lo oyó; todo está medido)

- Fin de los ciclos de tensión, enlace tema → elegía en la ESC 7, artefactos de `vales-amontonan` (`sonido_a1_2026-12-04.md`).
- El silencio de Novoa mide 1,5 s bajo −50 dB en la muestra B (el guion pide 2 s; la pausa real de la voz es 1,9 s).

## 3. Arbitraje visual fuera de las muestras (versión completa)

De `arbitraje_visual_2026-12-04.md`, sin aplicar todavía:

- **C11, C14, C19–C22, C25–C27, C30–C32** (lista y detalle en el arbitraje).
- **«LOS CONSOLIDADOS» a pantalla completa** (s05): `tam` ≈ 110, ancho ≈ 1500, plano centrado, lo demás a 0.
- **Barras 100/65 con proporción real** (s06): pieza `casillas` (M3, motor) con 20 y 13 casillas; regla de 16 casillas legible (10 × 10, casilla ≥ 40 px). `REG30` fuera.
- **ESC 7 con imagen:** `sobre-pago.png`, `carta-elias.png`, `vale.png`, medallón de Quiroz, flecha de dinero Lima–Londres; quitar la ficha que describe un sobre que no está.
- **Cierre de los gallinazos:** adelantar el plano de cierre a ≈ `g0 + 17` (estructura #4); el clip termina hacia 100,4 s de la ESC 4 y el cierre llega a 114,2. Ver en render si el clip se congela o repite.
- Aperturas ≤ 1,5 s en s04–s06 y planos de retorno largos; corte de regreso de s03 cargado (hoja de s00 a escala 0,72).
- **Riel:** el cursor marca 1854 mientras se cuenta el caso de 1852 (visto en la muestra B, ESC 3).
- **M4** (atenuación sin bajar la tinta de 4,5:1), **M8** (pie de foto que se sale), **M9** (fondo de acta), **M10** (recorte «sticker»).
- Avisos M7 que quedan: visibles por cuadro máx. 20 (s01, ≈ 183 s) y encendidas máx. 20 (s02, 185,5 s) frente a 12 y 5; 41 piezas con texto < 24 px; 2 tomas de mapa > 4 s; «doble presentación de NOVOA» en s03/s04.
- Mascotas: ni el cuervo ni el gato aparecen y el guion los pide.
- Curva de intensidad de `escenas.json` (4·3·2·5·4·4·4·3) distinta de la del guion (4·3·2·5·3·4·3·2).
- Sin verificar en cuadro: actas de Novoa y Echenique con las etiquetas nuevas, banda de ELI1.

## 4. Recursos y retoques

- Elías con banda presidencial anacrónica en 6 de 8 gestos [VERIFICAR]; nota musical en funcionario-aprueba 08; cordillera en fondo-callao-noche.
- Ep. 2: su manifiesto no tiene `gato-arrastra-bolsa-der/izq` ni `cuervo-arrastra-bolsa-der`; su `escenas.json` no regenera hasta que se suban (no es nuestro episodio: avisar a esa sesión).
- Propuestas del agente de sonido para scripts comunes: `prepara_bucle` reescribe el archivo en el sitio; `mapea` deja la carpeta genérica sin `cuida_voz`.
- Licencias de Higgsfield, ElevenLabs Music, Mirelo y ChatGPT: `[VERIFICAR]` antes de publicar.

## 5. Después

Render completo del episodio por tramos (`scripts/render_tramos.sh v003-la-deuda-defraudada 0 <fin> out/ep3-a2`; la escala debe dar alto entero: 0,5 o 0,75, no 0,6667) y revisión de Gerson.
