## Pantalla

<!-- Apartado de la biblia (plantilla historia/videos/largos/plantilla/biblia.md), para pegar en flujo/biblia.md. Escrito por Pantalla el 2026-12-11, V0. Detalle y vueltas en notas_pantalla.md. Colores medidos con las funciones de teoria-del-color (WCAG; sRGB → lineal). -->

- **Paleta del video** (`escenas.json`): fondo `#1c1b19` · papel `#ede4d3` · ocre `#c2a878` · rojo `#b3261e` · verde `#5e6b4e`.
  - **Bandos** (excepción declarada, DIRECCION §17.4): almagre `#7B2D18` (INVESTIGADO) y añil `#3E5C9E` (DENUNCIÓ). Solo en pestaña, marco y cabecera de acta, siempre con forma y palabra; no en barras, carriles ni sellos.
  - **Tintas del motor** (a declarar en la excepción de paleta): papel de pieza `#f1eadb`, papel del riel `#ebe2cf`, tinta de letra `#231a12`, sub `#4f3c22`, referencia `#6b5332` (`#cbb488` sobre cartela), cartela `rgba(20,16,12,.86)`, parche de sello `#efe7d6` con tinta `#1e1712`, latón del cursor `#a8862f`, memoria del riel `#3a2c1e`, SIN BANDO `#5e4f3c`.
  - **Sin declarar todavía:** `#3a6a78` (filete de `CARRIL_M`) y `#4a4034` (barra «EL GASTO DEL ESTADO = 10»).
- **Pares críticos** (contraste WCAG calculado, 2026-12-11; mínimos del canal: 4,5:1 texto chico, 3:1 texto de 46 px o más y marcas):

| # | Par | Contraste | ¿Pasa? |
|---|---|---|---|
| 1 | papel sobre fondo (cita, palabra clave a pantalla completa) | 13,64:1 | sí |
| 2 | ocre sobre fondo | 7,51:1 | sí |
| 3 | letra de ficha/tira `#231a12` sobre papel `#f1eadb` | 14,28:1 (atenuada 8,23) | sí |
| 4 | sub `#4f3c22` sobre papel de pieza | 8,76:1 (atenuada 6,07) | sí |
| 5 | referencia `#6b5332` sobre papel de pieza | 6,03:1 (atenuada **4,67**, margen 0,17) | sí |
| 6 | **rojo `#b3261e` sobre papel de pieza** | 5,46:1 | sí |
| 7 | **rojo sobre cartela oscura** (peor caso / sobre gris medio) | **1,97:1** / **2,48:1** | **NO** |
| 8 | **rojo sobre fondo `#1c1b19`** («SE VOLVIÓ DEUDA», 120 px) | **2,63:1** | **NO** (ni 3:1) |
| 9 | letra clara `#f6f0e2` sobre almagre / sobre añil (pestañas) | 8,28:1 / 5,72:1 (añil atenuada **4,64**) | sí |
| 10 | almagre contra añil | 1,45:1 en luminancia; 0,22 OKLab (peor CVD 0,198) | sí, solo con forma + palabra |
| 11 | almagre contra rojo | 1,44:1; 0,115 OKLab; **0,057 en protanopía** | confusable: nunca sin palabra |
| 12 | rótulo bajo el riel: tinta sobre `#ebe2cf` / marco `#3a2c1e` / fuente del hito (13 px) | 13,28:1 / 10,46:1 / 5,61:1 | sí |
| 13 | papel sobre barra verde `#5e6b4e` («RECIBE: 75») | **4,51:1** | sí, con 0,01 de margen |
| 14 | tinta sobre latón del cursor `#a8862f` | 4,98:1 | sí |
| 15 | rojo sobre ocre (miniatura 1 de Plataforma) | **2,85:1** | NO como marca (3:1) |
| 16 | subtítulo propuesto: papel sobre caja `rgba(20,16,12,.86)` (peor caso / gris medio) | 10,21:1 / ≈ 11,5:1 | sí |

  **Bajo 4,5:1:** los pares 7 y 8 (letra roja sobre fondo oscuro; son 7 capas del Ep. 2) y, como marca de 3:1, el 15. La variante clara `#EE857B` da 5,08:1 sobre la cartela y 6,78:1 sobre `#1c1b19`, a 0,32 OKLab del almagre (propuesta; ver pendientes). No bajar `ATENUA.brillo` (0,74) ni la sombra (0,80) sin volver a medir los pares 5 y 9.

- **Reparto del rojo** (corrector, culpa y castigo; Gerson, 4-dic; nada más):
  - **Corrector:** subrayar y tachar con trazo (hoy: USURA y «EL ESTADO RECIBE: 75 MÁS 5, 80»).
  - **Culpa:** la usura («HASTA 1 % AL MES», «ADELANTOS: HASTA 12 % AL AÑO», la flecha del adelanto), «EL DOBLE», la barra de 139 %, «SE VOLVIÓ DEUDA», CONFISCADA, y los filetes de EXPROPIA, IMPROPIOS, T_PILA, T_BARCO, SOBORNAR, SOMB1 y DUPLICAN. Cada uno con página de Quiroz; sin respaldo del libro, sin rojo (`lecciones.md` C4 y P15).
  - **Castigo:** sellos IMPUNE, APRESADO y EJECUTADO. Hoy el Ep. 2 no tiene ninguno; EXPULSADO, DESTITUIDO y DEPUESTO quedan en tinta hasta que Gerson diga si cuentan.
  - **Pérdida (apagado, no rojo):** el bono que cae (3 barras en s05), «25 EN PAPELES», «≈ 5», la cita A30 → `#6b5332`.
  - **Fuera del rojo** (hoy lo llevan y sobra): filete de 14 piezas (VIRREINATO, SECUESTRO, T_BILLETE, T_PINA, PREFECTO, PECULADO, PREG, A30, LEY50, G50, DEUDA18, FORTUNA y los tres EP1/*) → ocre. IMPAGO queda en duda (culpa o dato).
  - **Forma de uso:** el rojo es un **gesto** (trazo, flecha, sello), no un tinte. Como letra, solo sobre papel (5,46:1); sobre lo oscuro, letra de papel con el trazo rojo aparte (y 3:1 para el trazo).
  - **Estado hoy:** 23 piezas con filete rojo (102 apariciones), 7 capas de texto rojo (todas bajo contraste), 7 cajas rojas, 1 flecha, 2 trazos de corrector, 0 sellos.
- **Tamaños de letra:** corcho 34 / 28 / 26 (`tam`; 59, 254 y 70 piezas); ventana 46 / 34 / 24 (en el archivo: 26–46 en 15 ventanas; `V_CLAY` usa 4 tamaños); palabra clave 96–150; referencia a la mitad del cuerpo con piso de 13 px. **Mínimo duro: 24 px de pantalla** (lo mide el motor); **objetivo ≥ 30 px** para lo que hay que leer sin pausa (aviso). Nunca texto rojo bajo 24 px.
- **Rótulos:** tope de 2 nuevos, 4 encendidas y 6 visibles (COMPOSICION §5). Medido hoy: 8,7 nuevos por minuto (147 en 1010,9 s), 0 corridas sostenidas sobre el tope, 20 grupos «casi alineados» y 4 piezas fuera de la zona segura. Cada plano declara su esquema (A oposición · B sucesión · C persona y su acto); propuesta por párrafo en `tablero_pantalla.json`.
- **Color como única señal:** ninguna confirmada. Los bandos van con forma y palabra; las barras 100/75 con su cifra; los carriles con su título. Riesgo: el filete rojo si alguien le da sentido de «culpa»; las barras rojas y marrones del bono en s05 (sin ver el cuadro).
- **Subtítulos:**
  - **Estado:** `subtitulos.es.srt` es del 2-dic (258 bloques, termina en 16:39 sobre 18:01): **no coincide con la v7** (`subtitulos.py --comprobar` falla desde la palabra 7 de s00). Se regenera con `python3 -I historia/scripts/subtitulos.py 002-saqueo-patriota` con la voz congelada (V4) y se revisa a mano con `glosario.txt` (V5).
  - **Archivo:** ≤ 42 caracteres por línea, 2 líneas, 1–7 s, sin pisarse, 17 c/s como meta (hoy: mediana 17,3 y 15 bloques sobre 20).
  - **Si se queman en Remotion** (CLAUDE §10; **propuesta**, lo decide Gerson): letra de papel `#ede4d3` sobre caja `rgba(20,16,12,.86)` (10,2:1 en el peor caso; sin caja, 1,05:1 sobre el papel del cuadro), centrado en x = 960, minúsculas, sin interletrado ni animación por palabra, familia `HA Libro` (EB Garamond) 600 con `font-synthesis: none`, cuerpo 36–40 px, interlínea 1,2, borde inferior de la caja en y = 1040. Dos líneas más su caja miden 94–112 px y **no caben en la franja de 56 px** (984–1040): los datos tendrían que terminar en ≈ 930 mientras suena la voz.
  - **Si es solo pista de YouTube:** se deja libre la franja 984–1040 y el espectador controla la apariencia.
  - **Recomendación de Pantalla:** pista de YouTube (ya hay saturación de notas y el subtítulo duplica la voz); a confirmar con Enseñar.
- **No cubierto:** la prueba de miniatura (`sello.png` a 160 px) no se hizo, porque no hay miniatura dibujada: queda para V5 con Plataforma. La familia de los subtítulos se eligió por criterio y no se probó en pantalla (`prueba_visual.py` necesita pieza y navegador). La simulación de daltonismo se hizo sobre pares, no sobre cuadros reales. La posición de la fila 1 de los rótulos bajo el riel contra el título de una ventana (y ≈ 138–184 contra 140–260) está sin ver.
- **Contradicciones de pantalla** (`lecciones.md` «Contradicciones abiertas» 3, 8 y 9, y dos nuevas):

| Contradicción | Estado | Con qué se cierra |
|---|---|---|
| 3 · Rojo | Gerson la resolvió el 4-dic (corrector, culpa, castigo). Falta alinear los textos viejos: C3, P11 y DIRECCION §24.1 dicen «solo IMPUNE», y `Acta.tsx` también | Dirección actualiza la regla; Constructor, el motor |
| 8 · Texto por minuto | Resuelta por Gerson (4-dic): sin tope fijo; la saturación decide, máximo dos nuevos a la vez | Regla escrita; Ep. 2 en 8,7 por minuto |
| 9 · Tamaño de letra | Sin decisión de Gerson; se cierra por orden de autoridad (CLAUDE §1.3: el expediente manda sobre los animatics) | 24 px mínimo duro (§22.5, §24.2), 30 px objetivo; «carril de abajo» de LECCIONES §12 queda sustituido por las zonas de §22.2 |
| Nueva · franja inferior 984–1040 | Subtítulos (56 px) contra datos (850–1040) | Solo Gerson (n.º 1) |
| Nueva · bandos fuera de bandos | Almagre y añil en barras y carriles | Dirección, con C4 y la tarjeta de Texto |

- **Pendientes de Gerson (lista corta, solo lo que ninguna regla escrita cierra):**
  1. ¿Subtítulos quemados en el video o solo pista de YouTube? De eso depende la franja inferior.
  2. ¿EXPULSADO, DESTITUIDO y DEPUESTO son «castigo» (rojo) o sellos de estado (tinta)? ¿IMPAGO y la deuda de Londres cuentan como «culpa»?
  3. ¿Un segundo rojo, claro (`#EE857B`), solo para trazos y letra sobre fondo oscuro? Sin él, el rojo en lo oscuro desaparece (1,97:1).
  4. La letra de referencia llega a 8–12 px en vistas lejanas (piso de 13 px): ¿se acepta o sube `REF.min`? (DIRECCION §24.8.4 lo dejó abierto).
  5. ¿Los «casi alineados» suben a error en los episodios nuevos, y el esquema A/B/C pasa a campo de `escenas.json`? (DIRECCION §27.6).
