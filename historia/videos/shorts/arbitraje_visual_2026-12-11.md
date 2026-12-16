# Arbitraje de las auditorías visuales de los 9 shorts (2026-12-11)

Orden de autoridad: Gerson → §1.1 → §8 → §3 → §4–§6 → criterio del auditor. Pedido: más motion graphics, formato celular, menos imágenes en movimiento. Verificado contra Quiroz (`bibliografia/quiroz-2013-texto/`): p. 71 n. 25 (250.000), p. 554 (niveles; «no se detectaron evidencias de periodos de corrupción baja»), p. 138 («procurador general de Londres»), p. 167 n. 105 (carta de Clay del 11-I-1848, préstamo de 850.000, «descuento de alrededor de 80 por ciento»). Los MP4 auditados son anteriores a c266945 y 651c117.

## 1. Contradicciones y cómo se resuelven

| # | Choque | Decisión | Regla |
|---|---|---|---|
| C1 | sh04: Imagen elogia la cuenta 200 000 → 250 000 del cuadro 0; Enseñar: 200 000 no existe | Se va el 200 000. El 250 000 está entero desde el cuadro 0 y en la palabra lo subraya el rojo | §1.1·2; la excepción de primer plano (portada) ya rige |
| C2 | Imagen T3 (empuje 1→1,04 en planos quietos) vs §8 «la imagen se queda quieta» | Sin empuje global; el plano largo se llena con lo que dice la voz (acumular, carril, encabezado) | §4 cámara con motivo; el pedido |
| C3 | Imagen pide una cadencia fija de pasos (sh08, cada ~3 s) vs P1 y §8 (±0,5 s de la palabra) | Los beats siguen anclados a la voz | §8 |
| C4 | sh03: Imagen ve buena jerarquía en el rojo de «LO ACUSAN…»; Enseñar dice que se lee como culpa de Ulloa | Relleno papel y borde rojo de 6 px (el rojo marca, como corrector; no acusa) | §1.3 rojo |
| C5 | Tarjeta final: Imagen 2,4 s, Enseñar 3 s solo con título y minuto, Sonido cola +0,5 s | Final de 2,5 s, con título, minuto y cinta (sin los rótulos de los otros capítulos) | §1.3 (índice) y 17 car./s (§5) |
| C6 | Respiros de 1,2 s: el guion pide «música −3 dB»; Sonido mide un bombeo de 9–16 dB | Unir los tramos con menos de 1,5 s entre sí: el ducking se sostiene | §6 literal |
| C7 | Zona derecha: Imagen 890, `gancho_youtube` 984 | Se queda en 940; nada de texto a la derecha de x 900 entre y 700 y 1500; subtítulos de 800 px | Columna de botones |

## 2. Hallazgos rechazados

- **Cruz a 220 px (sh02):** §2.8 pide «pequeña cruz»; la fecha ya mide 40 px.
- **Sello ACUSADO tarde (sh03):** falso; cae y suena a 4,70 s.
- **Sello de sh07 a 35 s:** va con «nulo» (P1).
- **«0» que cae o crece; rojo de «BAJA» en el cuadro 0 (sh01):** palabra clave quieta (§1.3); subrayado con la voz.
- **Empuje en la piña (sh05):** sin motivo y contra el pedido.
- **«SIN PAGAR NADA» adelantado (sh08):** el salto se ve con «sin»; la palabra es la conclusión.
- **Partir la ficha de sh02:** una sola idea; solo se corrige el cuadro 0.
- **Voz «calculado por lo bajo» (sh06):** glosa sin comillas, fiel; la cita en pantalla es textual.
- **Tarjeta de sh07 sin «usura»:** es el nombre del capítulo del largo.
- **«$» (sh09):** es el signo del peso. **Fundir cadenas de sh04:** la segunda es el «entonces». **Cortar las tres barras de sh06:** es la imagen que junta (§8); la astilla es el dato.
- **Ya resueltos en parte:** «Tony Gibbs» (651c117, ver B12); monedas sobre «LLEGAN 75» (c266945, ver A9).
- **Entrada de efectos a 6 cuadros:** el golpe es el ataque; excepción con intención (§6).

## 3. Lista de cambios aprobados

### A. Motor (valen para los 9)

1. **`piezas.tsx`, `Cifra`:** el `de` por defecto pasa a ser igual a `a`, y el constructor avisa cuando `de` no es ni 0 ni `a`. El número entra en su beat `cuenta` subiendo 60 px con peso `pesado` en 0,5 s, más `asienta`. Nuevo beat `marca`: subrayado rojo de 10 px bajo el número en 0,4 s. Si `etiqueta` ≤ 0, se ve completo en el cuadro 0, sin fundido. Bloque centrado (`textAlign: center`), con su centro en y = 720. Nuevo beat `sube`: el número pasa a escala 0,45 y sube a top 330 en 0,8 s `pesado`, como encabezado del tablero.
2. **`Serie`:** nueva prop `bandas: [{desde, hasta, etiqueta}]`, con rectángulos de relleno papel α0,05 a 0,12 (de menos a más) y la etiqueta a 36 px a la derecha, dentro de la banda. Ejes a 32 px y α0,7; `fuente` a 32 px y α0,75.
3. **Centrado vertical:** `Ficha`, `Cita`, `Cadena`, `Barras` y `Portada` van en un contenedor `top: 300; height: 860; display: flex; flexDirection: column; justifyContent: center`, en lugar de un `top` fijo. `Cadena`: cajas de `width: 100%` (860 px). `Ficha`: `width: 860`.
4. **Tamaños mínimos:** episodio en `Short.tsx` 24 → 34 px, α0,85 · `fuente` al pie 22 → 32 px, α0,5 → 0,75 · `Rotulo` por defecto 30 → 36 · `Lamina.pie` 24 → 34 · `Cifra.fuente` 24 → 32 · `Cita.fuente` 26 → 32 · `Ruta.sub` 26 → 36 · `Cruz.lugar` 32 → 36 · `Final.serie` 26 → 36 · en la cinta, solo el capítulo actual lleva rótulo (34 px). Grano 0,18 → 0,12. Subtítulo no dicho α0,38 → 0,5.
5. **`Short.tsx`, ducking:** antes de calcular `habla`, se unen los tramos de voz separados por menos de 1,5 s. `SUELTA_DUCK` 0,6 → 0,8. `FADE_VOZ` de salida 4 → 6 cuadros (la entrada queda en 4).
6. **`Camino`:** el paso saltado lleva texto papel α0,6 y tachado rojo de 6 px (`textDecorationThickness: 6`); ya no se escribe en rojo (Enseñar T3: 1,95:1). Nueva prop `miniatura` (src): la imagen a 220×220 en x 680–900, y 320–540, quieta.
7. **`Ruta`:** puntos en x = 540 y control en (900, 740), que no entra en la columna de botones. Moneda r 26 → 40. Desde el cuadro 0 se ven los dos puntos, el arco punteado y el objeto en A. Nuevo beat `a` para el nombre de A (por defecto 0).
8. **`Barras`:** un carril vacío (borde papel α0,25, 2 px, al ancho de `max`) para cada barra desde el cuadro 0; la barra se llena en su beat. Ancho mínimo visible de 12 px.
9. **`Unidades`:** `paso = min(130, floor(720/columnas))`, `lado = paso − 6`, y la cuadrícula centrada en y = 720. Etiquetas centradas sobre x 80–940. Caída de 260 px, con `opacidad = entra·(1 − min(1, caída/0,6))`. La leyenda entra en `marca + 1,1`. Beat `llega` < 0: completa en el cuadro 0.
10. **`Cadena`:** con `ultimo_rojo`, relleno papel α0,08 y borde rojo de 6 px. Nuevas props: `vacio_pos: 'inicio'|'fin'`, `conectores: false` (gap de 24 px) y `cierra: true` (flecha de retorno del último paso al primero por la izquierda, x 60–120, con las cajas desde x = 140; se traza en 0,8 s `solemne` con el beat `cierra`).
11. **`Final`:** entrada por fundido de 0,25 s `natural`.
12. **`Short.tsx`, entradas:** peso por defecto `pesado` en el empuje y `solemne` en el iris. `Persona`, `Cruz`, `SelloShort` y `Lamina` ignoran el empuje y el funde del plano (traen su propia entrada). `Barrido` y su revelado: los dos con `tramo(t, desde, 0.55, 'pesado')`.
13. **`Linea`:** el `clipPath` duro se cambia por `maskImage: linear-gradient(transparent 280px, black 420px, black 1100px, transparent 1170px)`; el año que sube se desvanece en lugar de cortarse.
14. **`Subtitulos`:** `left: 140, width: 800`.
15. **`VozShort`:** `ganancia_db` opcional por clip, aplicada en `volume`.
16. **Todos los `fuente.json`:** `inicio` 0,3 → 0,1; el plano `final` desde `fin-2.5` y `cola` +1,0 s.

### B. Por short (`fuente.json`)

1. **sh04 · cifra:** `de: 250000`, `beats.etiqueta: 0`, `marca: "a:250"`; se va `cuenta_dura`.
2. **sh06 · cifra:** `de: 2.0`, `sube: "d:dos"`. En los planos de barras 2 y 3, `titulo: "≈ 2,0 M AL AÑO"`, en el lugar del encabezado.
3. **sh09 · plano 5:** de `cifra` pasa a `barras`: `{barras:[{etiqueta:"LO QUE DECÍAN",valor:100,color:"tinta"},{etiqueta:"LO QUE VALÍAN",valor:20,texto:"≈ 1/5",color:"ocre"}],max:100,fuente:"Clay a Buchanan, 1848 · Quiroz, p. 167 n. 105"}`, con `b0: "g:decían"` y `b1: "g:quinta"`.
4. **sh09 · persona:** `rotulo: "CARTA DE ENERO DE 1848"`; la ficha del plano 4 lleva `fuente: "Clay, carta de 1848 · Quiroz, p. 167 n. 105"`.
5. **sh01 · serie:** `bandas: [{desde:1,hasta:2,etiqueta:"MODERADA"},{desde:2.1,hasta:3.9,etiqueta:"ALTA"},{desde:4,hasta:6,etiqueta:"MUY ALTA"}]` y `fuente: "Quiroz, cuadros A.4 y A.6; niveles, p. 554"`. **Cadena:** `pasos: ["MODERADA","ALTA","MUY ALTA"]` con `vacio_pos: "inicio"` y `conectores: false`. **Palabra:** `sub: "NO SE DETECTARON · p. 554"`. **Cita p. 57:** `texto` termina en «sujetos a revisión […]». **Persona:** sin `nota`. **Clip h:** `pausa: 1.5`, con el silencio a 1,6 s.
6. **sh07 · plano 0:** `llega: -1`. **Plano 5:** `lineas: ["PROCURADOR GENERAL","DE LONDRES"]`, `fuente: "Quiroz, p. 138"`. **Clip e:** `pausa: 1.0`.
7. **sh09 · plano 7:** `cierra: true`, con beat `cierra: "i:también"`.
8. **sh03 · plano 0:** `oculta_subtitulos: false`.
9. **sh02 · plano 0:** `l0: -1.2` (completa en el cuadro 0). **Palabra INAGOTABLE:** `desde: "n:inagotable-0.1"`.
10. **sh05 · plano 1:** `miniatura` = la piña ya usada en el plano 0. **Sellos:** `y: 1000`. **Efecto `37-sello-d-seco`:** `db: -8`.
11. **sh08 · ficha final:** `fuente: "Quiroz, p. 142 n. 33"`. **Ruta:** `a: "h:Arequipa-0.3"`. **Efecto `metal`:** en 24,45.
12. **sh08 · clip h:** `recorte_desde` 58,88 → **59,10**. RMS medido: −27 dB hasta 59,00 (cola de «Gibbs»), −68 dB desde 59,05; la voz sigue en 59,35.
13. **Personas** (sh01, sh03, sh08, sh09): `entra: "corte"`.
14. **Ganancia de voz:** sh01 g, h `ganancia_db: 2`; sh02 b, h, n `+2`. La de sh03 f queda pendiente (G4).
15. **sh09 · último clip:** 0,1 s más de cola.; si falta el campo, `mas_cola`.
16. **Subtítulos:** el punto que falta tras «1758» (sh03), «10» (sh06) y «1822» (sh07).

Después: regenerar `short.json`, hojas de contactos de los 9, medir el bombeo (≤ 6 dB) y el cuadro 0 (ninguno vacío).

## 4. Pendientes que decide Gerson

- **G1. Silencio en sh04–sh09** (ahora declarados `sin-silencio`). Recomendación: sh04 en 8,0–9,6, tras la cruz; sh06 en 39,95–41,45.
- **G2. ESTADO en rojo** (sh09) y el circuito rojo de sh04. (G8 del guion, abierto).
- **G3. sh01: 17 s de contexto antes del dato.** Recortar d y e cambia el guion aprobado.
- **G4. «y perdió» (sh03, clip f), 3 dB bajo.** Se decide de oído.
- **G5. Título de publicación de sh07 y duración de sh06 y sh09** (54–55 s).
- **G6. Oír «quintarla» (sh05) y «el gasto» (sh06).**
