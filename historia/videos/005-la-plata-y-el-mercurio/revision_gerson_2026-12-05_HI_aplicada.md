# Apuntes H e I de Gerson, aplicados en imagen (5 de diciembre de 2026)

Agente de imagen del Ep. 1. Código: `animatic_escenas.py` y `animatic_construir.py` (el constructor corre sin ERROR). Tiempos: segundo del episodio entero (s00 empieza en 0 s, s01 en ≈103 s, s02 en ≈198 s, s03 en ≈276 s, s08 en ≈919 s; incluyen los respiros de montaje). Cuadros revisados con `scripts/cuadros_episodio.mjs` y `scripts/hoja_cuadros.py`. Sin commits y sin subir nada a R2.

**Aviso de contexto.** La voz de s03 cambió dos veces durante el trabajo (v6.2: 16 frases; v6.2b: 19 frases, 111,6 s). Todo lo de s03 está anclado a la v6.2b. Los planes `sonido_v2.json` y `musica_v2.json` no se tocaron y quedan desactualizados para s03: el constructor lo dice como AVISO («plan de sonido v2 desactualizado») y s03 queda con los efectos genéricos hasta que se corra `sonido_construir.py`.

## Lo aplicado

| Apunte | Qué hice | Dónde (s del episodio) | Cuadros |
|---|---|---|---|
| H1–H3 (s00, error «nada entra antes de ser nombrado») | La flecha `LO DENUNCIA` Ulloa → Vega entra con el nombre de Vega (`max(negro + 0,1; «El primero es el de Vega» + 0,05)`). Ya no hay ERROR en s00 | s00, ≈ 60–70 s | visto |
| H4 (cita sobre negro, s01) | «Empieza el abuso…» dura al menos 3,9 s (`t_c1 = max(fin de «corregirlo» + 0,35; entrada + 3,9)`) | s01, ≈ 155–159 s | visto |
| H5 (referencias chicas) | `REG46`, `COAUTORES` y `CORRUPTELA`: referencia con letra mayor (`refTam`) para llegar al piso de 13 px. El brief pedía 24 px «salvo regla del proyecto»: el piso del proyecto es 13 px (§24.8) y es el que se cumple | s01 | sin aviso |
| H6 («TEXTO FUNDADOR») | Entra cuando la voz dice «un texto fundador» y queda hasta que la foto se cierra (antes se heredaba un tiempo del A3) | s01, ≈ 163–168 s | visto |
| H7 (cara de Jorge Juan) | El cambio a «secreto» pasa a «Juan llegó sin problemas», con la cámara cerca: ya no cambia fuera de cuadro (sin aviso) | s01, ≈ 128 s | sin aviso |
| G1–G13 | s00 y s01 vistos en cuadros cada 4 s: mapa, medallones a la misma altura, fondo partido, libro, Quiroz a la derecha, cita sobre negro. Nada se rompió. Observaciones sin tocar: el rótulo de Vega en s00 empieza pegado al borde izquierdo (≈ 112–125 s) y en el tránsito de s01 al riel (≈ 140 s) una tira se cruza un instante con las etiquetas del riel | s00, s01 | visto |
| I1 (corruptela y 1729) | La foto del informe se cierra con «Para ese abuso…»; con «la época ya tenía una palabra» el riel viaja a 1729 y entra la ficha `CORRUPTELA`; con «El diccionario de mil setecientos veintinueve» sale el hito `1729 · «CORRUPTELA», EN EL DICCIONARIO`. La definición queda en la ficha (se lee mientras la voz la dice), no en pantalla negra: así el viaje por el riel se ve. El gato (mascota 3) se baja para que no se corte | s01, ≈ 172–185 s | visto |
| I3 (cámara en «también vendía») | La ventana de Cañete sale con «Esa práctica se abolió» (`hasta = esa − 0,15`); recién entonces viaja a 1812 | s02, ≈ 253–258 s | visto |
| I4 (cadena final) | Corona → flecha azul `VENDE CARGOS` → el criollo comprador de 1633 que se transforma en juez (seis cuadros con fundido, `funde`) → flecha roja `CORRUPTELA` → monedas. Sin silla ni bolsa. Las flechas esperan a sus dos extremos. Antes de la palabra «premio» (negro a pantalla completa) llena el tramo una ficha `LO QUE EL VIRREY GANABA · ILEGALMENTE, DESDE SU PUESTO`, sin decir «premio» antes de la voz | s02, ≈ 257–270 s | visto, la transformación cada 0,6 s |
| I5 (s03, por qué fue recompensa) | Silueta de rey con `LUIS XIV · REY DE FRANCIA` y `FUE EMBAJADOR EN SU CORTE` (no hay retrato de Luis XIV); `1702 · EL VIRREINATO, EN RECOMPENSA` (también en el rótulo del hito, antes «EL CARGO, EN RECOMPENSA») | s03, ≈ 285–300 s | visto |
| I6 (s03, 1706 y Barcelona) | `1706 · RECIÉN PUEDE EMBARCARSE` con el recorte de la guerra; `PIERDE SUS PROPIEDADES EN BARCELONA`. Con «Se asoció con comerciantes» la cámara se corre a la izquierda, a los socios. Anclas rotas arregladas: «se lo dio» → «el rey le dio el virreinato»; golpe n.º 0 → AVISO por plan de sonido viejo. «TAL VEZ CONTABA…» ahora está 3 s | s03, ≈ 295–325 s | visto |
| Voz v6.2b de s03 | `PROMETÍA DEVOLVER FAVORES`; licencia de viaje con séquito grande y muchos franceses (Q, p. 94); `ANTONIO MARÍ GINOVÉS, SU HOMBRE DE CONFIANZA`; `COBRABA POR NOMBRAR AUTORIDADES INTERINAS`; `EN PISCO, UN INTERINO OCUPA EL LUGAR DEL TITULAR FRANCISCO ESPINOSA`; la facción de Espinosa (comerciantes vascos) con `LO DENUNCIA` ante el Consejo de Indias (Q, p. 95). No se dice que el interino pagó ni que Espinosa denunció por haber sido desplazado. RESP de s03: `(9; 4,5)`, `(10; 2,6)`, `(16; 14,0)` | s03, ≈ 318–370 s | visto |
| I7 (criollos ricos, 20 % más chicos) | Alto de la figura 540 → 432 px | s02, ≈ 232–240 s | visto |
| I8 (`CARGO VENAL…`) | 100 px a la derecha (x 1080 → 1180) | s02 | visto |
| I9 (`PARA FINANCIAR GUERRAS`) | Bajo la imagen de la guerra, como etiqueta de dos líneas `PARA FINANCIAR GUERRAS / EN EUROPA` (sustituye a «GUERRAS EN EUROPA»; Q, p. 70) | s02 | visto |
| G (ESC 8) | Pantalla negra `¿HASTA DÓNDE HABÍA LLEGADO?` (118 px, 2,6 s o más, una vez) con «Entonces, ¿hasta dónde había llegado?». La vieja `¿QUIÉN PODÍA PARARLO?` no está en `escenas.json`; solo queda en `animatic_a3_construir.py` y `lugares_a3.json` (insumos del A3, que no se tocan) | s08, ≈ 1027–1030 s | visto |

## F · Actas con las tres preguntas

| Acta | QUÉ HIZO | CUÁNTO DINERO SE LLEVÓ | QUÉ LE PASÓ |
|---|---|---|---|
| Vega (s00, ya estaba) | La explotó sin cuidar que se derrumbara; su venta se volvió un negocio privado | Más de 30 000 pesos al año, según Ulloa | El libro no lo cuenta |
| Ulloa (s06, ≈ 800 s) | Denunció el fraude y encarceló a los veedores | `NO CONSTA EN EL LIBRO · SEGÚN ÉL, NO PAGÓ EL SOBORNO DE 10 000` | Holgado y Amat lo acusaron de lo mismo que él denunció; dejó el Perú en 1764 |
| Castelldosrius (s03, ≈ 380 s) | Se asoció con comerciantes en el contrabando con capitanes franceses | `EL 25 % DE UNOS 3 MILLONES DE PESOS` | Separado del cargo en 1709; murió en Lima en 1710, esperando su apelación |
| Amat (s08, ≈ 970 s) | «Múltiples corruptelas», según Quiroz | `NO CONSTA EN EL LIBRO` (los 750 000 son lo que le demandaron, no lo que se llevó) | Le pidieron fiadores por 100 000 pesos; lo demandaron por más de 750 000; sin sentencia en el libro |

Solo hay cifras del guion, de `fuentes.md` y del libro (pp. 83-90, 94-95, 106-109).

## Recursos nuevos

- Figuras `historia/public/compartido/imagenes/expediente/figuras/v7/criollo-a-juez/criollo-a-juez-01.png … -06.png` (≈ 549 × 1000, lienzo común, pies abajo) y hoja original `historia/public/compartido/imagenes/expediente/hojas/v7/criollo-a-juez-hoja.png` (3840 × 2160). Higgsfield `gpt_image_2_6`, 4k 16:9, job `b0202c73-b209-4505-9671-8364783106a0`, referencia `comprador-1633-01.png`. Sin subir a R2 (`npm run recursos:subir` lo corre el orquestador).
- Motor, opt-in y justificado: `funde` en las figuras de un recorte (`src/escenas/Riel/esquema.ts`, `src/escenas/Mesa/ciclo.ts` con `avanceCiclo`, `src/escenas/Riel/Escena.tsx`). Sin `funde` todo se ve igual. Hacía falta porque la transformación de comprador a juez es de pocos cuadros por segundo y con corte seco se vería como un salto.
- `narracion_tiempos.json`: las entradas de s02 y s03 fueron reconstruidas desde `voz_palabras.json` (y luego la voz de s03 se regeneró con la v6.2b).

## Comprobaciones

- `python3 animatic_construir.py`: sin ERROR. AVISOS que quedan: referencias de 8–11 px en s02 (OCT44, REG46), s05, s06 (MINEROS, COMERCIANTES, CASILLAS, PISOS, FAVOR, FIADOR), s07 y s10, y cambios de cara fuera de cuadro en s04 y s06; son piezas fuera de lo pedido y no se tocaron. Más el aviso del plan de sonido de s03.
- `npx tsc --noEmit`: sin errores. `npm run reglas`: 179 archivos sin violaciones. `npm run validar`: los dos errores son del Ep. 3 (s05 a s07 de duración pareja y curva de intensidad plana), no del Ep. 1.

## Lo que no pude hacer o queda abierto

- No usé Higgsfield para la silueta de Luis XIV: va la silueta de rey con su nombre.
- La definición de «corruptela» queda en la ficha del riel, no en pantalla negra (G11 lo permitía, no lo exigía): el viaje a 1729 es parte de lo que se enseña.
- No se revisó en cuadros el resto de s04 a s10 ni el audio; la música y los efectos de s03 siguen el plan viejo hasta que los regeneren.
- Pendiente de Gerson: si prefiere la definición de 1729 a pantalla negra y si la silueta de Luis XIV le basta.
