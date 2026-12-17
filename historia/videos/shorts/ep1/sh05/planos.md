# sh05 · La plata sin sello · plan plano por plano (V1, 2026-12-17)

**Fuente única:** los planos están escritos en `src/shorts/animatic/sh05/Sh05.tsx`; esta tabla la genera
`npx tsx src/shorts/animatic/sh05/medir_planos.ts` (con `NODE_OPTIONS=--unhandled-rejections=warn`, porque las fuentes del
navegador no cargan en node). Tiempos **estimados** (`tiempos_estimados.json`, sin voz): cuando llegue la voz, cambian solos.

**Reglas que se cumplen y cómo se midió:**

- **Una imagen por oración o grupo de 2–3** (regla 18): 35 planos para 36 frases; solo P27 junta tres frases (las dos pérdidas son
  un mismo libro que se va tachando).
- **Un cambio visible cada 3 s o menos:** 122 cambios en 166,7 s; **hueco mayor, 2,9 s** (lo mide el script; cada plano declara
  sus cambios y cada cambio cae en una palabra).
- **Nada en pantalla antes de que la voz lo diga:** cada pieza entra con `p('Fnn', 'palabra')`. Excepciones declaradas: P03 (la
  corona aparece en la pausa, después de «sus propios oficiales»: «sus» es el rey) y P19 (el minero ya estaba en P07).
- **Cortes duros** al empezar cada frase (lección 7 de sh03); dentro del plano, lo que entra lo hace en 0,35 s con peso `natural`.
- **Sin casitas de relleno** (regla 21): los fondos son el papel liso, la mesa de la caja real (interior que suma al guion) o el
  mapa. Ningún pueblo, iglesia ni camino.
- **Rótulos:** ≤ 2 nuevos a la vez (P15 reparte los cuatro cargos de a dos); el dato clave escrito cuando se dice (`historia/CLAUDE.md`
  §5); lo que la imagen explica no se repite en la voz (regla 26).
- **Rojo:** solo el corrector (1/5 → 1/10, subrayados de la cita) y la culpa (el sello vacío del golpe, las dos pérdidas tachadas).
- **El golpe** (P21) es el cuadro más grande y oscuro: la mano de tinta y la piña llenan el cuadro (a ojo; la tinta en píxeles no se midió).

## Planos

| Plano | Frases | s (estimados) | Dura | Cambios | Qué se ve |
|---|---|---|---|---|---|
| P01 | F01 | 0.0–3.0 | 3.0 | 2 | mapa de Sudamérica con su ficha; se acerca a los Andes (pesado) mientras la voz dice la época |
| P02 | F02 | 3.0–6.5 | 3.5 | 3 | en «minas» se encienden cinco ciudades de hoy (regla 22); en «rey», la corona arriba, lejos |
| P03 | F03 + pausa | 6.5–10.5 | 3.9 | 3 | corte a los cuatro oficiales reales en fila, de tinta; el rótulo en «oficiales» |
| P04 | F04 | 10.5–14.5 | 4.0 | 3 | detalle: el mineral molido; en «mercurio» cae la gota y se hunde |
| P05 | F05 | 14.5–18.0 | 3.5 | 3 | la pasta en el paño que se tuerce (gotas de mercurio que caen); en «calentaba», corte al fuego bajo la campana |
| P06 | F06 + pausa | 18.0–23.9 | 5.8 | 4 | el vapor sube y se va; en «piña» queda sola, grande, con su rótulo; la pausa la deja quieta |
| P07 | F07 + pausa | 23.9–31.0 | 7.2 | 4 | el mercurio del rey: corona sobre el saco → en «minero» entra el minero (claro, paga) → en «crédito» el pagaré «debe» |
| P08 | F08 | 31.0–34.2 | 3.2 | 2 | la piña sola con el lugar del sello vacío, punteado en tinta (no rojo: todavía no hay culpa) |
| P09 | F09 | 34.2–38.6 | 4.4 | 3 | interior de la caja real: el cofre de tres llaves y el libro; la piña llega a la mesa |
| P10 | F10 | 38.6–43.7 | 5.1 | 4 | la piña se funde en barra («barra») → «impuesto»: una bolsa al cofre → «sello»: el sello baja y golpea (metal: no se deforma) |
| P11 | F11 + pausa | 43.7–47.3 | 3.6 | 2 | la barra sellada, de cerca, quieta; en «pagar», la ficha |
| P12 | F12 | 47.3–52.0 | 4.7 | 3 | la ficha del impuesto: «quinto real · 1/5» |
| P13 | F13 | 52.0–59.0 | 7.0 | 5 | «1735»: el corrector tacha 1/5 en rojo y escribe 1/10 · diezmo → «contrabando»: un fardo pasa en sombra por detrás |
| P14 | F14 + pausa | 59.0–63.8 | 4.8 | 3 | la comparación que la V0 quería en el cuadro 0: piña sin sello | barra con sello |
| P15 | F15 | 63.8–68.0 | 4.2 | 4 | los cuatro oficiales detrás de la mesa, con el cofre; los cargos entran de a dos (≤ 2 rótulos nuevos a la vez) |
| P16 | F16 | 68.0–72.5 | 4.6 | 4 | el veedor iluminado, los otros tres se apagan; mira la barra que se funde |
| P17 | F17 | 72.5–74.5 | 2.0 | 2 | la bolsa de pesos pasa de una mano a la corona: el cargo se compra; etiqueta «en venta desde 1633» |
| P18 | F18 + pausa | 74.5–83.0 | 8.5 | 5 | el oficial con la bolsa ya suya → la cita de Contreras entra en «carta» y el corrector subraya «carta libre» |
| P19 | F19 | 83.0–87.0 | 4.0 | 3 | el oficial reparte los sacos de mercurio a dos mineros |
| P20 | F20 | 87.0–93.1 | 6.1 | 5 | frente a frente: el oficial tiende la mano; la música se retira; en «piña» el minero saca la piña (no la barra) |
| P21 | F21 + silencio 1,6 s (GOLPE) | 93.1–95.2 | 2.1 | 2 | GOLPE: detalle enorme; la mano de tinta se cierra sobre la piña; junto a ella, el lugar del sello vacío en rojo. Quieto en el silencio |
| P22 | F22 | 95.2–97.7 | 2.5 | 2 | el minero se guarda la bolsa del impuesto que no pagó |
| P23 | F23 + pausa | 97.7–103.0 | 5.3 | 5 | el oficial guarda la piña en su bolsa → en «libro», corte al libro de la caja: renglones de barras selladas, ninguno de la piña |
| P24 | F24 | 103.0–106.3 | 3.4 | 4 | honestidad: las piñas sobre la mesa y la página de la fuente; sin inventar el destino de cada una |
| P25 | F25 | 106.3–114.4 | 8.0 | 7 | la costa del Callao (mapa real): llegan tres barcos; en cada nación su rótulo; las piñas van al barco y los fardos bajan |
| P26 | F26 + pausa | 114.4–120.7 | 6.3 | 4 | en Lima: el comerciante recibe los fardos y pasa bolsas a dos siluetas (aduanero, juez del Consulado) |
| P27 | F27–F29 + pausa | 120.7–130.5 | 9.8 | 5 | el libro del rey: dos renglones que el corrector tacha en rojo (culpa), uno por frase |
| P30 | F30 | 130.5–134.6 | 4.0 | 4 | los cuatro oficiales en silueta, de nuevo; la pregunta no se escribe (regla 26) |
| P31 | F31 + pausa | 134.6–138.4 | 3.9 | 3 | el expediente con las casillas en blanco: nombre —, castigo — |
| P32 | F32 | 138.4–143.5 | 5.1 | 3 | Ulloa en silueta (sin cara: persona real), de pie con su carta; rótulo de la serie |
| P33 | F33 | 143.5–146.9 | 3.3 | 3 | el mapa de los Andes: Huancavelica marcada en rojo y la ficha de su gobierno |
| P34 | F34 + pausa | 146.9–153.4 | 6.5 | 4 | Ulloa frente al muro de siluetas (oficiales, comerciante) → en «mil», ruta en arco que sale de Lima hacia el norte; ficha 1764 |
| P35 | F35 + pausa | 153.4–158.2 | 4.8 | 4 | la carta lacrada llega a la corona: «Cádiz, 1771 · Informes a Carlos III» |
| P36 | F36 + cola | 158.2–163.2 | 5.0 | 2 | anillo: el mapa de las minas con la piña sin sello y la barra sellada, quietas; el anillo de tinta se cierra (sello de la serie) |
| EPI | epílogo (sin voz) | 163.2–166.7 | 3.5 | 3 | regla 28: el fin va aparte, invertido y más grande, después del sello |

**Medido:** 35 planos · 122 cambios visibles en 166.7 s · hueco mayor 2.9 s
**Medido:** Sin huecos de más de 3 s.

## Mapas

| Mapa | Planos | Fuente y licencia | Qué se rotula |
|---|---|---|---|
| Sudamérica → Andes | P01–P02, P36 | Natural Earth 1:50 m (dominio público) por `world-atlas` 2.x (ISC), `land-50m`. Solo costas: no se pinta la extensión del virreinato | Cerro de Pasco, Huancavelica, Arequipa, Puno, Potosí (ciudades de hoy, regla 22; cajas mineras: C p. 111) |
| Costa del Callao | P25 | ídem | Lima; los barcos van en el mar, sin bandera |
| Andes (Ulloa) | P33–P34 | ídem | Lima, Huancavelica (en rojo, es de la que habla la voz); la ruta de salida en arco hacia el norte (Q p. 90: escribió desde Panamá) |

Coordenadas de las ciudades: `MapaMinas.tsx`, redondeadas a 0,01°, **[VERIFICAR]** contra un nomenclátor (como en sh03 y sh10).

## Retratos e imágenes

| Pieza | Dónde | Origen | Licencia |
|---|---|---|---|
| Oficiales reales, minero, comerciante de Lima | P03, P07, P15–P26, P30, P34 | Elenco de sh03 (`sh03v3/personajes2`), dibujado en código | Propio |
| El rey | P02, P03, P07, P09, P17, P27, P35 | Corona (`corona2`): no se dibuja a ningún rey real | Propio |
| El marino Antonio de Ulloa | P32, P34 | **Silueta sin cara** (figura `castelfuerte` en silueta: peluca y tricornio). Para la versión final hay un retrato de dominio público ya redibujado en R2 (Ep. 1 largo, `EXP/expresiones/ulloa-*`, cotejado con su medallón) | Propio; el retrato, dominio público |
| Piña, pella, barra, sello, mineral, gota, paño, horno, vapor, saco, cofre, fardo, barco, bolsa, carta, mano | todos | `sh05/dibujos.tsx`, en código | Propio |
| Láminas de R2 que pueden reemplazarlas en V3 (sin gastar créditos) | — | Ep. 1 largo: `EXP/escenarios/mineria/{pella-en-pano, barra-marcada, pina-esponjosa, mineral-molido, gota-mercurio}.png`, `EXP/barcos/lancha-pinas.png`, `H5/locaciones/casa-fundicion.jpg` (Higgsfield `gpt_image_2_6`, términos de Higgsfield; detalle en `005-…/fuentes.md`) | Ya pagadas |

**Imágenes nuevas de Higgsfield: ninguna.** Si en V3 se quiere el golpe en lámina (la mano sobre la piña) y el interior de la caja
real con los cuatro oficiales, serían 2 imágenes a 2 créditos (`gpt_image_2_6`, 2k): **4 créditos**, a decidir por Karma antes de
generar.

## Pendiente para V2 (con voz)

- Medir con whisper, reemplazar `tiempos_estimados.json` y volver a correr `medir_planos.ts`: si la voz real acorta los planos, puede
  aparecer algún hueco de más de 3 s o un rótulo que no alcanza su tiempo de lectura (17 caracteres/s).
- La curva de actividad medida contra la declarada en la biblia (el golpe tiene que ser el pico).
- Rejilla vertical: `rejilla_cuadros.py` y `composicion_comprueba.py` son de 16:9 (nota de `FLUJO_SHORTS.md`).
