# Ep. 3 · A1 · arbitraje de las cinco auditorías visuales (4 de diciembre de 2026)

Árbitro: agente intermedio, sin haber hecho ninguna de las cinco auditorías. Leí `historia/CLAUDE.md`, `producir-episodio/SKILL.md` §4, `lecciones.md` (G5, P1–P22, C1–C10, «Contradicciones abiertas» y las resueltas por Gerson), `DIRECCION_EXPEDIENTE.md` §1, §17.4, §22, §24–§26, `guion-v6.md`, las cinco auditorías (`diseno`, `color`, `estructura`, `multimedia`, `direccion`), `animatic_escenas.py` y `animatic_construir.py`, y miré los cuadros t0003, t0050 y t0113 y los medallones de Echenique y Elías. No edité código ni hice commits. Los tiempos son segundos del animatic con la voz real (inicio de escena: s00 0 · s01 34 · s02 186 · s03 281 · s04 391 · s05 508 · s06 599 · s07 689 · fin 774). Las líneas de código son aproximadas (`animatic_escenas.py` = AE, `animatic_construir.py` = AC).

Orden de autoridad aplicado: decisiones de Gerson → innegociables (rigor) → enseñar → emoción → regla del skill.

---

## 0. Resumen de decisiones (las diez que pediste)

| # | Tema | Decisión |
|---|---|---|
| 1 | Tope de rótulos y de carteles | **Rótulos nuevos: media ≤ 8/min del episodio, ≤ 10 en cualquier ventana de 60 s, ≤ 6 en las ventanas de 60 s que presentan un concepto (la cadena de s02, «los consolidados» de s05), ≤ 2 nuevos a la vez (ya vigente), y ≤ 6 nombres+cifras nuevos por minuto, contados sobre lo que se ve.** Un «rótulo» es ficha, tira, pie de foto nuevo, acta o línea de equivalencia; no cuentan el riel, los `ref`, los sellos ni los recortes sin texto. **Carteles: 5 encendidos como mucho (ya existe) y ≤ 12 visibles dentro del cuadro de la cámara** (no del tablero entero). Piso de lectura a 1080p: afirmación ≥ 24 px de pantalla (`tam × escala`), `ref` ≥ 13 px (se mantiene el piso de Gerson, P12), nota que condiciona una cifra ≥ 18 px (pregunta 3). Una toma con escala < 0,7 («mapa») dura ≤ 4 s y la voz no dice en ella nada que haya que leer. |
| 2 | «Nada se borra» | **Salida compatible: se saca de cuadro, no del tablero.** Cada escena queda en su propia hoja del corcho (filas separadas ≥ 1000 px) y la cámara se va a la siguiente; la hoja vieja sigue clavada y se ve en el «tablero» de cierre de sección (≤ 4 s). **No se añade ningún `S.quita` sobre evidencia** (fotos, actas, citas, cifras, hitos). Se mantienen solo los tres retiros ya declarados de andamiaje (`CIRC`, `GANADO`, `CONSOLID` tras su golpe) y se **quita** el de `QUIN`. Lo que queda en cuadro conserva ≥ 4,5:1 (C1): se apaga con foco y con menos piezas, no con gris. Rechazo la lista de `S.quita` de diseño (DEPREC, CITA_C, ESPEC, GASTO, CONSOL, M1–M4, JUN, OCT, DOC, NOTAR…). Pregunta 1 solo para confirmar. |
| 3 | Planos abiertos de cierre | **Máximo 4 s en total (viaje 1,2–1,6 s + espera ≤ 2,5 s), y solo al cierre de sección (s02, s04, s06, s07).** Los cierres de s01, s03 y s05 son planos medios (`emax` ≥ 1,0, ≤ 4 piezas contiguas). **Toda escena abre con un `S.plano` sobre su primera pieza, a más tardar 1,5 s después de empezar su voz:** la vista abierta de 18–24 s (t0027–t0033, t0045–t0048, t0099–t0102) nace de que la escena siguiente no tiene plano propio hasta tarde. |
| 4 | Rojo | Rojo `#b3261e` = corrector (subrayar/tachar/señalar), culpa (suma reconocida de más, favor obtenido, deuda inflada) y castigo (IMPUNE, APRESADO, EJECUTADO). Nada más. Piezas que lo conservan: ver C06. **INVESTIGADO en almagre no es «culpa»:** el almagre es el color de *bando* (identidad de quien aparece en el expediente), definido aparte en §17.4 y C4 («rojo teñido de marrón», «ningún sello va en azul ni en almagre»); INVESTIGADO significa que Quiroz lo investiga, no que haya condena (P11: «SIN PENA REGISTRADA no es IMPUNE»). Se queda como está (excepción de paleta ya declarada en `escenas.json`) y solo se le añade contorno claro por accesibilidad (M6). |
| 5 | Bandos | Clay sin DENUNCIÓ; acta de Novoa sin INVESTIGADO; Quiroz (hito de la tesis) sin añil. **Elías con banda: verificado en t0003, la lleva el medallón** (roja y blanca); es además su retrato histórico de Commons, así que en s03 se deja, pero **en el gancho se usa la silueta sin nombre que manda el guion** (ESC 0). |
| 6 | Clímax | 948 500 fuera del riel del gancho; `LOS CONSOLIDADOS` ≈ 2× y solo en cuadro; 100/65 en casillas exactas (20 y 13), sin PBI; regla de 16 casillas en cuadrícula de 10 × 10. |
| 7 | Cadena de las cuatro manos | Cuatro siluetas en fila, una por palabra, con un objeto que viaja (la carpeta del gancho), el vale visible en la mano 2 y el sello APROBADO en la mano 4. |
| 8 | ESC 7 | Imágenes: dos sobres, el vale asomando, la carta, Quiroz con su tesis y el libro; ruta Lima → Londres con una flecha. |
| 9 | Cifras solo en pantalla | Quitar: cifra de `COMIS`, nombres y 98 000 del vale de enero, `OFIC` 82 500, `REG30`, `PBI`. Conservar: `MITAD` ≈ 50 % (con su base y chica). Detalle en C07. |
| 10 | Etiquetas del acta | **Motor.** M1/M2. |

Contradicciones entre auditorías y cómo se resolvieron (las que no están en la tabla de arriba):

- **Diseño (quitar con `S.quita`) vs «nada se borra» (§1) y vs color (no bajar de 4,5:1):** gana la separación por hojas; sin retiros nuevos.
- **Estructura/Direccion (tablero de cierre de sección) vs Diseño/Multimedia (nunca abierto):** se concilian con la regla de ≤ 4 s y solo al cierre de sección (CLAUDE §8: «al final de cada sección, una imagen que junta lo dicho»).
- **Multimedia (poner La Fuente y Tristán bajo «los consolidados») vs rigor:** **se rechaza.** Quiroz solo llama «cabecilla de los consolidados» a Torrico (Q, p. 159); poner a los otros bajo la palabra afirma algo que la fuente no dice. El enlace se hace con el grabado de Torrico, que ya entra después.
- **Estructura (casillas 50/33) vs rigor:** 33/50 = 66 %, no 65 %. Se usan **20 y 13 casillas (13/20 = 65 % exacto)**.
- **Multimedia (quitar PBI) vs guion v6 (PBI solo en pantalla):** gana G5 de Gerson (una cifra, una base; «define cada medida antes de usarla»): sale. Pregunta 2.
- **Color (quitar rojo a QUIN) vs CLAUDE §1.3 («apagado, para una pérdida»):** gana la decisión de Gerson del 4-dic («nada más» que corrector, culpa y castigo) y la regla «nunca sobre víctimas»: sin rojo.
- **Dirección #8 («la culpa es del sistema, rojo apagado») vs color (ocre):** ocre.
- **Multimedia #10 y Dirección piden quitar o relativizar `MITAD`; el guion y la fuente lo piden en pantalla:** se conserva. CLAUDE §5 dice que la pantalla aporta lo que la voz no dice (la cifra exacta) y `fuentes.md` l.123 lo cubre (Q, p. 172: «alrededor del 50 por ciento»).
- **`DIRECCION §22.5` (el rojo nunca es texto) vs casillas rojas:** las casillas son marcas, no texto; pasan 3:1 sobre papel (5,4:1). Requieren pieza propia (M3); mientras tanto, casillas en tinta y filete rojo.

---

## 1. Lista de cambios, en orden de aplicación

Prioridad: **P0** contradice el guion, el rigor o una decisión de Gerson · **P1** comprensión · **P2** emoción · **P3** estética. «Vent.»: A = muestra 0–120 s, B = muestra 236–356 s, Comp = versión completa. Cada fila: qué hacer · quién lo pide · oposición y resolución.

### P0 — rigor, guion y decisiones de Gerson

**C01 · La cifra 948 500 sale del riel del gancho.** Vent. A+B.
- `AC` l.71: `"h-aprobacion-novoa": {"rotulo": "APROBADO"}` (sin cifra). El mismo hito se declara dos veces con el mismo id (AE l.54 en s00 y AE l.157 en s03); dejar uno por escena **sin cifra en el rótulo**; la cifra vive una sola vez, en la pieza `APR` del corcho (multimedia #13).
- Que ningún hito del gancho asome recortado en el borde del cuadro (t0003–t0005, 12–30 s): `etiqueta=False` en `S.hito("h-aprobacion-novoa", …)` de s00.
- Pide: dirección #3, multimedia #13. Sin oposición. Motivo: el guion dice «la cifra no aparece: queda un hueco» y el silencio de 2 s de s03 existe para que llegue sola.

**C02 · Elías del gancho = silueta, sin nombre y sin banda.** Vent. A.
- AE l.50: `foto(S, "ELI0", "elias", 1852, 40, YP, "un intermediario", src=RT + "medallon-silueta-civil-1830-chistera.png", rot=1.5)` (la silueta existe en `imagenes/retratos/`). Echenique (`ECH0`) se queda.
- AE l.151 (s03): al decir «Domingo Elías» la silueta se vuelve su retrato: si `S.mod` no admite cambiar `src`, clavar un `ELI1` (foto con `medallon-elias.png`) en la hoja de s03 con su pie `DOMINGO ELÍAS · CAPITALISTA`, y dejar la silueta del gancho como está.
- Pide: dirección #19. Verificado: el medallón de Elías lleva banda roja y blanca, el de Echenique solo una banda blanca; el espectador puede leer al revés quién es el presidente. No mover `FUERA` (ya está entre las dos fotos). Pregunta 5 sobre el retrato en s03.

**C03 · Clay sin bando.** Vent. Comp (aparece a 150 s).
- AE l.108: quitar `bando="denuncio"`. AC l.67: `"h-testimonio-clay": {"rotulo": "CLAY"}` (sin `bando`).
- Pide: dirección #1, color #2. Motivo: el expediente lo define testigo y C4 dice «sin respaldo, sin color».

**C04 · Acta de Novoa sin INVESTIGADO.** Vent. Comp.
- AE l.168: pasar `None` (sin bando) en `S.acta(...)`; si `riel_motor.acta` lo rechaza, es M2.
- Pide: dirección #2. Sin oposición.

**C05 · Hito de la tesis sin añil.** Vent. Comp. AC l.84: `"h-tesis-quiroz": {"rotulo": "TESIS DE QUIROZ"}` (sin `bando`); AE l.268 `TESIS`: sin filete rojo (ocre). Pide: dirección #22, color #3 (el filete rojo le pone culpa al denunciante).

**C06 · Rojo: quién lo conserva.** Vent. A+B (s00, s01, s02, s03) y Comp.
Quitar el argumento `filete="#b3261e"` (el motor usa ocre por defecto, §22.5.5) en estas piezas, todas de AE:
- s00: `FUERA` (l.51: es un hecho de plazo; la culpa es la aprobación).
- s01: `RECLAMO`, `DEUDAINT`, `PLAZO`, `MIDAS`.
- s02: `HUECO1`, `HUECO2`, `M4` (se rehace, C10), `CORR`.
- s03: `QUIN` (nunca rojo sobre víctimas), `VENC` (se retira, C16), `INTERV`, `CARTA2`.
- s04: `ACUS` (una acusación no es culpa probada).
- s05: `OCT`, `CONSOLID` (la palabra del episodio va en tinta y papel; el rojo, además, le pone culpa a la «red» entera sin respaldo).
- s06: `CINIC`.
- s07: `TESIS`, `SOB2`.

**Conservan rojo** (culpa o corrector): `PREG` (la deuda inflada), `T52` (la deuda ya inflada), `SELLO2` («reconocido por muchas veces más»), `APR` (suma reconocida de más), `PREFER` y `PERT` (favor y apropiación, citas textuales de La Fuente), `REG16` (casillas: dinero a funcionarios corruptos), `B65` (casillas llenas: costo estimado, C28), el tachón del corrector sobre `LUJOS` (C30) y el sello IMPUNE donde la voz lo afirme. `PED → CARP` («más de lo pedido») conserva su flecha de culpa.
- Pide: color #3, direccion #8; descarta estructura #11 («reservar el rojo» ya cubierto). Medida: de 58/129 cuadros con rojo a los de culpa y corrector.

**C07 · Cifras que solo estaban en pantalla.** Vent. B (COMIS) y Comp.
- `COMIS` (AE l.154): `texto="COMISIÓN POR SU GESTIÓN"`, `ref="Q, P. 171"`. Rigor: la fuente dice que Elías *esperaba* 200 000 y que no se acredita que los cobrara (`fuentes.md` l.47); en el momento del 948 500 y del 180 000, un tercer importe de seis cifras confunde. Se queda en `fuentes.md`.
- `VALES98` (AE l.188): quitar el `pie` (sin 98 000, sin Carrión ni Albertini); mantener `RECREACIÓN` y `ref="Q, N. 121"`. Dos nombres nuevos sin función en el resto del episodio y ninguna de las tres cifras de la escena (98 000, 82 500, «cuarenta y pico») la dice la voz con ese orden.
- `OFIC` (AE l.193) y su id en el plano de l.205: **retirar la pieza.** La contradicción enero/junio ya la llevan las dos cartas lado a lado (respiro de 3 s).
- `REG30` (AE l.224): **retirar**: la voz no dice el 30 %; G5 prohíbe dos porcentajes juntos; la «nota de que no se suman» exige una explicación que no hay.
- `PBI` (AE l.254): **retirar** (pregunta 2).
- `MITAD` (AE l.278): conservar, chica y sola, `texto="≈ 50 % DE LOS VALES SE CONVIRTIÓ EN DEUDA EXTERNA"`, `ref="Q, P. 172"`, en el golpe de «cruzar el mar» (el guion la pide así).
- Pide: multimedia #5, #10; dirección #17. Oposición: el guion v6 las quería en pantalla. Resolución: el guion mismo dice que las sacó de la voz «para bajar de 6 datos nuevos por minuto»; mostrarlas es volver a subirlas.

### P1 — comprensión

**C10 · La cadena de las cuatro manos se ve.** Vent. B (imprescindible).
AE l.118–135 (s02).
1. Quitar `M1`–`M4` y `EJEMPLO` (l.129–133).
2. Entran **cuatro siluetas en una fila horizontal** (misma Y, una nueva banda de s02), cada una **en su palabra** (`desfase=0`): vende («Alguien lo vendía barato»), compra («otro lo compraba»), mueve («un tercero movía el expediente»), aprueba («un funcionario lo aprobaba»). Usar siluetas anónimas ya existentes: `medallon-silueta-civil-1830-chistera`, `civil-1830`, y dos de las de `imagenes/v5/siluetas/` cuya persona no sale en la voz v6 (p. ej. `coz-erguido`, `rivas-saluda`, `saco-entrega`), sin repetir ninguna y **sin nombre** (nunca Carrión ni Albertini). Debajo de cada una, una sola palabra (`VENDE`, `COMPRA`, `MUEVE`, `APRUEBA`) y la nota `EJEMPLO DE RECORRIDO · RECONSTRUCCIÓN` una vez (`ref`).
3. **Un objeto que viaja:** la carpeta del gancho (`UT + "carpeta-cerrada.png"` o `folio-reclamo.png`) pasa de mano en mano con tres `S.fl(..., "contrato", "", ancla)` anclados a «lo compraba», «movía el expediente», «lo aprobaba»; la mano 4 recibe `S.mod(..., sello={"texto": "APROBADO"})` (eco del gancho). La mano 2 lleva el vale a la vista (`UT + "vale.png"`, C11).
4. `S.plano(A("Alguien lo vendía barato") - 0.2, [las 4 siluetas], emax=1.0, dura=1.2)` hasta `A("lo aprobaba") + 1.5`: la cámara abarca las cuatro (hoy M3 y M4 caían fuera de cuadro).
5. **Capitalistas y funcionarios** (voz 227–241 s, hoy sin ninguna imagen): la silueta de la mano 1 entra en «Algunos capitalistas» y la de la mano 4 en «ciertos funcionarios», con una `S.fl(…, "favor", …)` entre ambas. Así la cadena ya está presentada cuando llegan las «cuatro manos»; saldo neto −4 fichas, 0 rótulos nuevos.
- Pide: multimedia #1 y #3 (alta), diseño #9. Oposición: ninguna; la restricción de rigor es que son siluetas de ejemplo, no personas.

**C11 · El vale se ve entero.** Vent. Comp (138–156 s; en B reaparece en la mano 2).
AE l.99: `VALE` con `z=80` y, sobre todo, la separación de hojas (C13) retira `PILA51/52` de ese cuadro. `S.plano(A("entregaba un vale") - 0.2, ["VALE", "PLAZO"], emax=1.2, dura=1.2)`. `pie="GANA INTERESES"`. Pide: multimedia #2.

**C12 · Dos escenas por hoja y filas sin colisión (re-bandeo).** Vent. A+B (imprescindible).
El constructor movió 64 de 107 piezas por choques (19 en s01, 15 en s03, 13 en s02, 13 en s04; `out/ep3-a1/constructor.json`); s01–s03 reutilizan las filas `YP`, `Y2`, `Y3`, `Y4` del gancho, y s04 y s05 repiten exactamente las mismas Y (1960…2710).
- Cada escena toma su **base** y sus filas son `base + {0, 250, 500, 750, …}`; las bases se separan **≥ 1000 px** de la última fila de la escena anterior (s02 y s04, que son altas, más). s00 queda como está. Orden orientativo: s01 ≈ 1900, s02 ≈ 3100, s03 ≈ 4600, s04 ≈ 5900 (el grabado en su propia banda), s05 ≈ 8000, s06 ≈ 9200, s07 ≈ 10400. Se verifica con el constructor: **cero «chocaba con» entre piezas de escenas distintas** y ninguna escena tira de piezas de otra salvo los retornos declarados (C16, C19).
- Además, **corregir los `ano` de s05/s06**: todas las piezas están en `1849`, por eso el cursor del riel marca 1849 durante el costo del gobierno de Echenique (t0095, t0109–t0115). `JUN/OCT/REG16/DOC/NOTAR` → 1852; `CONSOLID` → 1853; `GRAB2` y `LIB55/FAM/CINIC/POCOS/FUERA6` → 1855; `GRAVA`, `A7`, `B100`, `B65` → 1853 (centro de 1851–1855). Recalcular los `dx` tras el cambio y mirar `constructor.json`.
- Pide: diseño #3 y regla 4, multimedia #7 y #12, estructura #6, dirección #16. Opuesta: la lista de `S.quita` de diseño (rechazada, ver 0.2).

**C13 · Cada escena abre con plano propio, y los cierres se acortan.** Vent. A+B (imprescindible).
- Apertura (≤ 1,5 s tras empezar la voz): s02 `S.plano(A("el crédito público") - 0.3, ["CIRC"], emax=1.2, dura=1.0)`; s03 `S.plano(A("Ignacia Novoa de Arredondo") - 0.3, ["NOVOA", "HACIENDA"], emax=1.2, dura=1.2)`; s04 sobre `LF`; s05 sobre `JUN`/`OCT`; s06 sobre `LIB55`/`FAM`; s07 sobre `HIST`/`CUETO`.
- Cierres (AE l.112, 135, 171, 205, 231, 255, 274): máximo 4 s (`dura` 1,2–1,6 + hold ≤ 2,5 s) y solo en cierre de sección; los de s01, s03 y s05 con ≤ 4 piezas contiguas y `emax` ≥ 1,0:
  - s01 l.112: `["LEY", "VALE", "ECH0"]`, `emax=1.0` (sin CLAY ni MIDAS).
  - s02 l.135 (cierre de sección I: tablero permitido): `["LEY2", "HUECO1", "HUECO2", "CORR"]`, `dura=1.2`, ≤ 4 s.
  - s03 l.171: se queda (`PEDIDO`, `APR`, `RECIB` caben).
  - s04 l.205: ver C26.
  - s05 l.231: `["PILA52", "REG16"]`, `emax=1.0`, **sin GRAB2**, que arranque en `A("Y los especuladores") - 0.2` (ver C19).
  - s06 l.255: `["B100", "B65"]`, `emax=1.3`.
  - s07 l.274: `emax=1.0`.
- s00 l.69: añadir `T52` a la lista y `emax=0.9` para que las pilas entren completas bajo el riel (estructura #7).
- Pide: diseño #1, estructura #5, dirección #6, multimedia #7. Resolución del choque «tablero sí / tablero no»: arriba (0.3).

**C14 · La palabra del episodio.** Vent. Comp.
AE l.225–227: `tam=96`, `ancho=1500`, `sub="NO ES LA LEY: SON LAS PERSONAS"` (separa consolidación y consolidados, prueba de transferencia 2 de multimedia), `texto` con la definición de Q (p. 174, n. 119) en la línea de abajo; sin filete rojo (C06). `S.plano(A("los consolidados") - 0.2, ["CONSOLID"], emax=1.2, dura=1.0, peso="solemne")` y **nada más en cuadro durante los 2,5 s del respiro** (la hoja de s05 ya está sola). Se mantiene el único retiro de la ficha tras su golpe.
- Pide: estructura #2, dirección #9, diseño #14, multimedia #4(c). Rechazada multimedia #4(a): ver 0.

**C15 · La cifra de Novoa con su silencio.** Vent. B (imprescindible).
AE l.156: `APR` con `tam=60`, `ancho=650`; `S.foco("APR", A("novecientos cuarenta y ocho mil quinientos"))`; `S.plano(A("novecientos cuarenta y ocho mil quinientos") - 0.2, ["APR"], emax=1.6, dura=1.2, peso="solemne")` y **sin ninguna pieza nueva entrando durante los 2 s de silencio** (335,5–337,5 s). La primera en entrar después es `VECES` («una vez y media»). Retirar `VECES` hasta su ancla si hoy se enciende antes (diseño #6). `VECES` a `948 500 ÷ 600 000 = 1,58` y `÷ 500 000 = 1,90`, con `CÁLCULO NUESTRO` (dirección #17).
- Pide: estructura #3, diseño #6, dirección #17. Opcional (Comp, solo si `S.mod` admite `texto`): llenar el hueco de `CARP` («SUMA APROBADA: ________») con la cifra en lugar de la pieza `APR` (multimedia #6); si no, queda `APR`.

**C16 · `VENC` repite palabra por palabra a `FUERA`.** Vent. B.
AE l.155: retirar `VENC`. En su lugar, `S.plano(A("no había cumplido el plazo oficial") - 0.2, ["FUERA", "RELOJ", "ECH0", "ELI0"], emax=1.0, dura=1.6, peso="pesado", motivo="vuelve el gancho: el plazo vencido de la ESC 0")`. Es el único retorno largo permitido en s03; si el viaje a la hoja de s00 supera ~1,6 s o rompe el encuadre, usar el fallback: dejar `VENC` pero con `titulo="VENCIDO"`, `texto="PLAZO OFICIAL"`.
- Pide: multimedia #6. Resolución: reutilizar lo ya clavado (P3 «sin doble presentación») y resta un rótulo en el minuto más cargado.

**C17 · Las 500 personas esclavizadas se quedan.** Vent. B (imprescindible).
AE l.148: **quitar** `S.quita("QUIN", …)`. `S.foco("QUIN", …)` y `S.plano(A("quinientas personas esclavizadas") - 0.2, ["QUIN"], emax=1.2, dura=1.0, peso="solemne")`; `ABOL` entra después, en el respiro. `QUIN` sin filete rojo (C06). Pide: dirección #8. Sin oposición: ambos criterios (nada se borra, lo humano más quieto) coinciden.

**C18 · PEDIDO y equivalencia juntos; nota legible.** Vent. B.
`S.equivale("PEDIDO", …)` entra en su respiro (1,5 s) y la cámara abarca `["PEDIDO"]` con la equivalencia; la nota queda ≥ 18 px de pantalla durante todo el tiempo que la tira esté encendida (pregunta 3). El constructor la acorta hoy al texto corto (AC l.99): conservar el texto, subir tamaño. Fusionar `COMIS` en la ficha `PEDIDO` como segunda línea si hace falta para cumplir el tope de rótulos (s03 pasa de 17 a ≈ 15 en 102 s).

**C19 · Retornos que integran lo ya visto.** Vent. Comp.
- s05, en «los especuladores, con ayuda de capitalistas y funcionarios» (≈ 579–588 s): plano de retorno sobre las cuatro siluetas de s02 y `PILA52` (`emax=1.0`, repite vendedor → comprador → mueve → aprueba). Es el cierre visual de la cadena que hoy es un muro de 60 fichas (t0099–t0102).
- s07, `S.plano(A("el ministro al que La Fuente le pidió firmar") - 0.2, ["MEND", "ENERO", "JUNIO"], …)` se queda (es un retorno declarado); `emax=1.0`.
- Pide: multimedia #4(b), dirección #10.

**C20 · REG16 legible.** Vent. Comp.
AE l.223: cuadrícula de 10 × 10 (diez filas de diez casillas; 16 llenas: una fila de 10 y una de 6), `tam=30`, en una ficha propia; `S.plano(A("aproximadamente dieciséis de cada cien") - 0.2, ["REG16"], emax=1.3, dura=1.2)` y que sea lo único encendido. Casillas llenas en rojo corrector cuando exista M3; mientras tanto, en tinta con filete rojo (culpa). Pide: multimedia #8, diseño #4.

**C21 · Las barras 100/65.** Vent. Comp.
AE l.251–254: dos reglas de casillas con **la misma casilla y el mismo origen**: `B100` = 20 casillas llenas, `B65` = 13 llenas + 7 vacías (13/20 = 65 % exacto), cada una con su rótulo aparte («GASTO PÚBLICO = 100», «65 · COSTO ESTIMADO»), al menos 40 px por casilla a 1080p, la de 65 con rojo de culpa (M3) y debajo de la de 100. `B100` se llena en 0,7 s al decir «gasto» y `B65` sobre ella en «sesenta y cinco» (`desfase=0.4`). Pie de `B65`: `ESTIMACIÓN PROVISIONAL · TODO EL GOBIERNO DE ECHENIQUE · Q, P. 551` (≥ 18 px). Cuadro quieto 2 s antes de la barra de 65. Quitar `GRAVA`/`A7` del cuadro mientras suena la cifra (`S.foco("B65")`). Sin `PBI`.
- Pide: estructura #1, diseño #4, multimedia #9, dirección #11. Oposición: estructura propone 50/33 (66 %, no exacto): rechazado. Alternativa preferida si el motor lo permite: dos barras de ancho fijo 600 y 390 (M3).

**C22 · ESC 7 con imágenes.** Vent. Comp.
AE l.262–285: `SOB1`/`SOB2` pasan de tiras a dos piezas `imagen` (`UT + "sobre-pago.png"`; la segunda con `UT + "vale.png"` asomando encima, `sobre=` declarado), la carta a Murrieta con `UT + "carta-elias.png"` o `oficio-echenique.png` y `RECREACIÓN`; el medallón de Quiroz junto a `TESIS` (el guion lo pide) y `libro-cuero.png` junto a `LIBRO87`; una `S.fl("LIMA", "LONDRES", "dinero", "")` durante «iba a cruzar el mar» (dos etiquetas de lugar muy chicas). Centrar la composición: `S.plano(…, ["HIST", "CUETO"], emax=1.3)` y la tesis en el tercio inferior. Tachón del corrector (rojo) sobre `LUJOS` cuando la voz dice «se había exagerado el valor de la deuda»: `S.mod("LUJOS", A("encontró que se había exagerado"), tacha={"en": None})` (el motor admite `tacha`, `riel_motor.py` l.153; copiar el formato del Ep. 1). `MITAD`: C07.
- Pide: dirección #5, #21, estructura #6. Es una ESC de intensidad baja: lo que se añade es aire con imagen, no más texto.

**C23 · Chincha con su sello y su quietud.** Vent. A.
AE l.90: `rot="RECREACIÓN · CHINCHA, EL GUANO"` en `S.ventana("V_CHINCHA", …)` (si la ventana no muestra el sello, M-pendiente) y que la cámara pase 3 s quieta en medio, no 12 s de plano idéntico; `fondo_img(…, nivel=0.9)` (l.88) → `nivel=0.78` para bajar la ilustración al valor del corcho (color #8). Pide: dirección #12, estructura #8, color #8. Oposición: ninguna.

**C24 · Hitos del riel: etiquetas cortas.** Vent. A+B.
AC l.50–76, `RIEL`: año + ≤ 2 palabras y **sin cifras que ya diga el corcho** (multimedia #13, diseño #2): `h-arreglo-londres` «ARREGLO 1849» · `h-ley-consolidacion` «LEY DE 1850» · `h-saldo-1851` «5 MILLONES» · `h-saldo-1852` «24 MILLONES» · `h-testimonio-clay` «CLAY» · `h-aprobacion-novoa` «APROBADO» · `h-carta-la-fuente-enero` «ENERO · CARTA» · `h-carta-la-fuente-junio` «JUNIO · CARTA» · `h-segunda-carta-elias` «AGOSTO · CARTA» · `h-abolicion` «ABOLICIÓN» · `h-mision-mendiburu` «A LONDRES». Si tras acortar siguen pisándose (1851), alternar `fila` 0/1. Los títulos de tramo del riel se ocultan cuando la cámara está a escala > 1,1 (M5).

**C25 · Mapa de s04: el grabado.** Vent. Comp.
AE l.199: `pie="CÁNDIDO · ADEFESIOS · 1855"`, `ref="BNP · Q, P. 159, FIG. 3"` (el pie sale de cuadro por la derecha hoy). AE l.228 (`GRAB2`): `ancho=760`, quitar `libre=True` si el constructor lo permite, y con la separación de hojas no vuelve a aparecer «de sticker» en s06.

**C26 · Después del cigarro: la red.** Vent. Comp.
AE l.205: abrir el cierre de s04 ya en `g0 + 17.0` (3 s antes de «millones»): `S.plano(g0 + 17.0, ["LF", "TRIS", "GAL2"], emax=0.8, dura=2.0, peso="solemne")`, de modo que «del mariscal al suegro del presidente» se apoye en las dos fotos ya clavadas y el cigarro no se gaste en una espera (hoy 14 s de la misma tarjeta). La atribución «según Quiroz» en el pie del grabado: `EL CIGARRO, SEGÚN QUIROZ · Q, P. 159`. El calce del cigarro con la voz real es bueno (estructura, tabla): no tocar `desde`.

**C27 · Actas: un plano de «después».** Vent. Comp.
Tras cada `S.acta`, `S.plano(hasta + 0.2, ["NOVOA"] / ["TORR"] / ["ECH0"], emax=1.2, dura=1.0)` sobre la foto que queda clavada (el motor devuelve `hasta`). Diseño #10.

### P2 — emoción

**C30 · Curva de intensidad del guion (4·3·2·5·3·4·3·2).** Vent. Comp. AE: `Esc("s04", …, 3, …)`, `Esc("s06", …, 3, …)`, `Esc("s07", …, 2, …)` (hoy 4·4·4·3). Con más aire: un solo documento en cuadro en s04 y s06; s07 quieto y bajo. Pide: dirección #15.

**C31 · Entrada del 5 % y mascotas.** Comp. Gato (ESC 6, acta de Echenique) y cuervo (ESC 4): sin pieza de animal en el manifiesto, se deja un marcador visible y no se inventa (dirección #14, regla del orquestador). No entra en las muestras.

**C32 · Sello de la acta de Novoa más pesado.** Comp. Sello 1,3× y entrada `tenso` justo tras «180 000» (estructura #9): requiere opción en `S.acta` (M1).

### P3 — estética (versión completa; una variable por versión)

**C40 · Progresión de color por tramo** (color #7): exposición algo más clara y cálida, tramo de impunidad más profundo, cierre hacia añil. Un solo cambio por tramo. **C41 · Cambio de espacio a papel entero en s02** (estructura #8) y Chincha pequeño en s01. **C42 · Un corte duro** en lugar de un pan al cambiar la idea en s02 (estructura #12). **C43 · Apertura de s00:** no tocar (el corcho vacío del segundo 0 es el «nada entra antes de la voz», P1; solo verificar que la foto entra en «presidente» ±0,5 s).

---

## 2. Cambios de motor (los hace el orquestador; marcados aparte)

| ID | Dónde | Qué | Prio. | Vent. |
|---|---|---|---|---|
| M1 | `src/components/expediente/Acta.tsx` l.391 y `scripts/riel_motor.py` `acta()` l.665 | La etiqueta del segundo campo se escribe siempre `CARGO Y AÑOS` y el contenido del episodio (`PEDÍA`, `DECLARÓ`, `OFICIALMENTE`) se pierde: Echenique parece tener como cargo «no haberse beneficiado personalmente». Que `S.acta` reciba `cargo=` y `etiqueta_cargo=` (por defecto `CARGO`) y que `PEDÍA`/`DECLARÓ`/`OFICIALMENTE`/`SE APROBÓ`/`RECIBIÓ` salgan como **filas** con su etiqueta. Datos: Echenique `PRESIDENTE · 1851-1855` (Q, p. 551); Novoa `RECLAMANTE · 1852`; Torrico `MINISTRO`. Su declaración, atribuida: `DECLARÓ EN SUS ESCRITOS: NO HABERSE BENEFICIADO PERSONALMENTE` (Q, n. 126). Si un cargo no tiene fuente, campo vacío, no equivocado. | P0 | Comp |
| M2 | `riel_motor.acta` / `Acta.tsx` | Permitir `bando=None` («sin respaldo, sin color») para C04. | P0 | Comp |
| M3 | nueva pieza `casillas` (`riel_piezas.py` + `Riel/Escena.tsx`) | Cuadrícula o regla de N casillas con M llenas, casilla ≥ 40 px, relleno en rojo de culpa o tinta; sirve para `REG16` (10 × 10) y para `B100/B65` (20 y 13, o barras de ancho fijo 600 y 390 si prefiere). La tira de texto no puede dar proporciones (se ciñe al texto: 228 y 225 px). | P1 | Comp |
| M4 | atenuación (`riel_compone`) | Lo atenuado baja saturación y brillo pero **la tinta no baja de 4,5:1** (color #4: 3,97:1 en t0119); para lo que sale por `S.quita`, fundido de opacidad y no cartela gris. | P1 | Comp |
| M5 | cinta del riel | Que el título de tramo no se pise («EL ANTECEDENTE DE LA FU|DEUDA Y LOS VALES») ni con la ventana dorada (t0009–t0011, t0050); texto de la cuña en tinta `#3A2A0F`; ocultar el rótulo fijo bajo la cuña activa; `fila` automática para etiquetas a < 120 px. | P1 | A+B |
| M6 | `Bandos.tsx` / marco de bando | El almagre `#7F3A29` contra el corcho da 1,09:1 y 0,014 en deuteranopía: sumar **contorno interior claro `#EFE7D6` de 3 px** y sombra de 6 px del lado del corcho (no cambia el almagre fijado en C4). Comprobar con el simulador deutan que sube a ≥ 0,08 en OKLab. | P1 | B (Torrico) |
| M7 | constructor (`riel_comprueba`) | Tres comprobaciones nuevas: (a) rótulos nuevos por ventana móvil de 60 s y media del episodio (tope de arriba); (b) piezas visibles por cuadro de cámara (≤ 12) y encendidas (≤ 5); (c) toma con escala < 0,7 de más de 4 s y texto de afirmación < 24 px a 1080p. Falla o avisa; avisos no bloquean. | P1 | todas |
| M8 | `Escena.tsx` del `Riel` | Pie de foto que se sale del cuadro: que la foto ensanche hasta 45 % antes de dejar `libre` (diseño #5). | P2 | Comp |
| M9 | fondo de acta | Fondo `#2A1D13` y papel `#E7DCC4` (el mismo crema del corcho) para bajar el salto de luminancia de las actas (color #6: 0,2 en un corte). | P3 | Comp |
| M10 | recorte «sticker» | Sombra de contacto más larga y suave y borde blanco al 40 % (estructura #13). | P3 | Comp |
| M11 | `S.ventana` | Si no admite el sello `RECREACIÓN` en pie, añadirlo (C23). | P1 | A |

---

## 3. Las dos muestras de 2 minutos

### Ventana A: 0 – 120 s (gancho + papeles viejos)

**Por qué.** Es lo que decide si alguien se queda: el caso, la pregunta (≈ 15 s), las dos pilas a escala (4,8×), el folio que cruza al papel viejo, el ejemplo del ganado (el concepto de reclamo), el cambio de espacio de Chincha (78–90 s) y el primer corcho que se llena. Aquí están las tres fallas que más dañan la primera impresión: la cifra filtrada, Elías leído al revés y el muro de papel que empieza hacia el segundo 90. Es el único tramo que contiene el gancho, que pidió Gerson.

**Imprescindibles dentro de A:** C01 (la cifra, hoy a 12 s en el borde) · C02 (silueta de Elías) · C12 (re-bandeo de s01 contra s00: 19 piezas movidas, la mayor parte dentro de 34–120 s) · C13 (apertura y planos de s00/s01, incluida la corrección de las pilas cortadas) · C24 (hitos del riel truncados a 54–66 s) · C23 (Chincha con sello y quietud) · C06 (filetes ocre de `FUERA`, `RECLAMO`, `DEUDAINT`, `PLAZO`, `MIDAS`) · M5 (cinta del riel) · M7 (comprobaciones, para medir la muestra con la regla nueva).

### Ventana B: 236 – 356 s (cadena de las cuatro manos → «corrupción» → caso Novoa → 948 500 y su silencio)

**Por qué.** Contiene el mecanismo que el espectador tiene que poder contar («reclamo → vale → especulador → funcionario → aprobado»), la primera aparición del caso con nombre, el dato humano (500 personas), el plazo vencido, la cifra con su silencio de 2 s (335,5–337,5 s) y la comparación con lo pedido y con los soles de hoy. Es el pico (intensidad 5) y la escena más cargada (≈ 10 rótulos/min), así que prueba el tope, el rojo, las cifras y la jerarquía. Queda fuera la secuencia de los gallinazos, que las cinco auditorías dan por buena y no se toca; se excluye también el clímax de s05–s06 (consolidados y barras), que queda para la versión completa. Si Gerson prefiere ver el clímax contable en vez del caso Novoa, la ventana alternativa es 540–660 s (s05 final + s06), pero no incluye la cadena.

**Imprescindibles dentro de B:** C10 (cadena y siluetas, con el vale en la mano 2) · C12 (hoja propia de s02 y de s03) · C13 (apertura de s03 sobre Novoa, que mata los 24 s de vista abierta; cierre de s02 ≤ 4 s) · C15 (la cifra, el foco y el silencio) · C16 (retiro de `VENC`, retorno al gancho) · C17 (`QUIN` se queda y solo) · C18 (PEDIDO + equivalencia + nota legible) · C07 (`COMIS` sin cifra) · C06 (sin rojo en `QUIN`, `VENC`, `M4`, `CORR`, `INTERV`; rojo solo en `APR` y `SELLO2`) · C24 (hitos cortos de 1850–1854) · M5 · M6 (marco de Torrico, entra hacia 350 s) · M7.

Comprobación sugerida para las dos muestras: hoja de cuadros cada 2,5 s a 1080p (P20) y el conteo de rótulos por ventana de 60 s con la regla nueva; renders con `render_tramos.sh` (A: 0–120, B: 236–356).

---

## 4. Preguntas para Gerson (máximo 5)

1. **«Nada se borra» (§1) y el montaje.** Propongo que dentro del episodio no se retire ninguna pieza de evidencia: se saca de cuadro cambiando de hoja del corcho, y solo se quitan los tres andamios ya existentes (`CIRC`, `GANADO`, la palabra `LOS CONSOLIDADOS` tras su golpe). ¿Lo confirmas? (Recomiendo sí; la alternativa, una lista larga de `S.quita`, contradice §1 y deja tableros vacíos.)
2. **PBI.** Tu regla G5 pide una cifra, una base y definir cada medida; el guion v6 mostraba `≈ 5 % DEL PBI · MISMO COSTO, OTRA BASE` justo después del 65 %. Recomiendo quitarlo. Si lo quieres, entraría solo después de retirar las barras 100/65 y con su definición («lo que produce el país en un año»). ¿Sale o se queda?
3. **Nota de honestidad más grande.** La regla P12 deja las referencias a 13 px (la mitad de la letra); la nota `* EQUIVALENCIA APROXIMADA, POR SUELDOS · CÁLCULO NUESTRO` y la de «estimación provisional» condicionan una cifra y hoy miden ≈ 11–12 px a 1080p. Propongo 18 px solo para esas notas. ¿Autorizas la excepción?
4. **Rojo en el 16 y el 65.** Las 16 casillas (dinero a funcionarios corruptos) y las 13 casillas del 65 % (costo estimado) serían las dos mayores manchas rojas del episodio, como «culpa». El 65 es un cálculo provisional de Quiroz sobre todo el gobierno de Echenique. ¿Lo dejas en rojo de culpa o prefieres tinta y rojo solo en el filete?
5. **Elías con banda.** El retrato histórico de Elías (Commons) lleva banda roja y blanca; en el gancho uso su silueta sin banda, pero en s03 el retrato aparecería junto a Echenique, que es el presidente. ¿Dejo el retrato tal cual, o prefieres un medallón sin banda para que no se lea como presidente?

---

## 5. Lo que no se aplica y por qué (resumen)

- Lista de `S.quita` de diseño (hallazgo 3 y regla 5): contradice §1 y C1.
- Estructura #1 con 50/33 casillas: no es 65 %.
- Multimedia #4(a), La Fuente y Tristán bajo «los consolidados»: la fuente solo llama así a Torrico.
- Multimedia #10 quitar `MITAD`: la fuente y el guion lo piden; se conserva, chico.
- Color #7 (progresión de color) y #9 (halo cálido): estéticos, a la versión completa, una variable por versión.
- Color #5 (cinta roja del fajo pasa a marrón tras su beat): no la vi en el código del episodio (es del recurso); queda como revisión del orquestador en la completa.
- Dirección #7 (ancla de `CIRC` tarde): el constructor garantiza que ninguna pieza entra antes de su frase; con la voz real basta comprobar `narracion_tiempos.json`, sin cambio de código.
