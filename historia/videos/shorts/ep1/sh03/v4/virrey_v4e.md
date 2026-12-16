# sh03 · V4e · el virrey (voz nueva y planos V1–V4)

**Decisión de Karma (2026-12-13):** quitar «Pero en el camino, alguien se quedaba con una parte.» y poner en su lugar:

> «Así, la Corona ganaba dos veces: cobraba por los cargos y recibía el tributo en sus cajas. ¿Y el virrey, cómo recuperaba lo que
> pagó? Repartiendo puestos: el que quería uno le llevaba regalos. También cobraba comisiones y hacía negocios por su cuenta, aunque
> el rey ya empezaba a prohibirlos.»

No se dice nada de Cañete en particular ni del sueldo del virrey. Las fuentes (Quiroz 2013, pp. 68, 70–71 n. 24–25 y 122 n. 152) están
con sus citas textuales en `../biblia.md` · Registro, «V4e · el virrey».

Hoja antes/después: `virrey_v4e.jpg` (arriba Q13 y Q13b de 9663c1de; abajo los planos nuevos, en segundos de la voz V4).

## La voz

- Empalme aprobado reproducido en la onda (toma **t2**, `voz/generacion.json` · `virrey_v4e`, con las tres tomas y por qué t2):
  corte en 55,5496 s y 59,7649 s de la voz anterior; la toma entra con +6,1 dB, fundidos lineales de 10 ms, limitador a −2,2 dBFS
  sobremuestreado (el borrador WAV aprobado venía recortado en 164 muestras por la ganancia: el limitador las recupera; residuo
  contra el MP3 oído: −30,7 dB en el tramo nuevo, −48,8 dB fuera).
- Voz oficial `voz/sh03_v4_voz.mp3`: **195,866 s**, −16,0 LUFS, LRA 3,7, pico −1,9 dBTP. Copia pública a 80 kb/s: −16,5 LUFS (el
  +0,5 dB de `VOZ_GANANCIA` la vuelve a −16).
- Scribe sobre el MP3 final: 485 palabras sin eventos; cotejo 501/501 (100 %). 298/299 palabras posteriores dentro de ±0,05 s del
  corrimiento esperado (solo «¿Era», ruido conocido de Scribe).
- Delta: **+15,4047 s** (462,14 cuadros). `DURACION_V4` = **5876** (era 5415). Actualizados `palabras.json`, `tiempos.json`,
  `cotejo.json`, `generacion.json`, `mapa_v3_a_v4.json` (el tramo nuevo como «inserción (reemplazo sin equivalente)», V3 55,52–59,98
  ↔ V4 54,81–75,41; 848 anclas estrictamente crecientes), `voz_trabajo.txt` y `voz/README.md`.
- Segundos V4 escritos a mano después del empalme, corridos: `PASO_V4` (B9B10, «pasó» 154,438) y `PERU_V4` (B11B12, «Perú.»
  170,438); `HUECO.trimBefore` de la música (el pulso de la chacona 24 tiempos después: 604 cuadros) para que no quede negativo.

### Palabras del tramo nuevo (segundos V4, Scribe sobre el MP3 final) — para la música

| Palabra | s | Palabra | s | Palabra | s |
|---|---|---|---|---|---|
| Así | 55,66 | ¿Y | 62,06 | También | 68,88 |
| Corona | 56,44 | virrey | 62,36 | cobraba | 69,20 |
| dos | 57,26 | cómo | 63,06 | comisiones | 69,58 |
| veces | 57,52 | recuperaba | 63,30 | hacía | 70,44 |
| cobraba | 58,36 | pagó | 64,12 (fin 64,35) | negocios | 70,74 |
| cargos | 59,14 | Repartiendo | 64,88 | cuenta | 71,50 |
| recibía | 59,82 | puestos | 65,50 | aunque | 72,20 |
| tributo | 60,46 | El (que) | 66,42 | rey | 72,62 |
| cajas | 61,20 (fin ~61,59) | llevaba | 67,52 | prohibirlos | 73,56 (fin 74,15) |
| | | regalos | 67,90 | «Y» (el cargo) | 75,405 |

Después del tramo: «Al» 106,67 · golpe 143,18 (cuadro 4295) · «corregidor» 145,18–145,80 · silencio desde 145,86 · «pasó» 154,44 ·
«Perú.» 170,02 · «pesos.» 193,34–193,78.

## La imagen: cuatro planos, uno por idea (`src/shorts/animatic/sh03v3/planos/PlanosVirreyV4e.tsx`)

El texto nuevo no tiene cuadros V3: `retiempo.ts` sostiene el V3 en 1690 de V4 55,62 a 75,41 (`VIRREY`, `enVirrey`) y `ArbolSh03`
dibuja estos planos en segundos de la voz V4. Q13 y Q13b (el camino de P10 y la cinta que se adelgaza) se quitaron. Cortes duros en
la palabra; cada imagen nueva llega con su palabra (±0,5 s). NEGRO quien manda o cobra (el arca, la Corona, el virrey), CLARO quien
paga (los aspirantes). Sin rojo de culpa; el lacre de la cédula va en rojo apagado (#8A4B3C), un sello, no la culpa. No adelanta la
doble cuenta.

| Plano (V4 s) | Palabra → imagen | Peso |
|---|---|---|
| **V1** 55,66–62,06 · ocre | «Así» corte: el arca de las cajas reales (la de Q11, de cerca, con su coronita) · «Corona» 56,44: la Corona baja y se asienta sobre la tapa · «dos» 57,26: los dos caminos punteados, a la vez (el destino antes de llegar) · «cobraba» 58,36: la etiqueta «250 000 pesos» (la de P2) entra por la izquierda · «cargos» 59,14: su cinta sube y entra por el hombro de la tapa; rótulo «venta de cargos» · «recibía» 59,82: tres pesos a la derecha y la segunda cinta · «tributo» 60,46: rótulo «tributo» · «cajas» 61,20: el arca se asienta y cae «×2» junto a la Corona | tenso (Corona), ligero (anuncio), pesado (cintas), tenso + impacto lámina (×2) |
| **V2** 62,06–64,88 · salón | «virrey» 62,36: el virrey (figura nueva, negro) entra en aguada junto a su sillón, con el precio prendido al respaldo · «recuperaba» 63,30: abre la mano hacia adelante y en la palma se dibuja la bolsa punteada (la de lo que se espera recuperar, P5) · «pagó» 64,12: el precio se mece en su chinche. La pregunta queda abierta | natural, pesado |
| **V3** 64,88–68,88 · palacio | «Repartiendo» corte: el virrey (a la derecha, mirando a la izquierda) tiende una etiqueta · «puestos» 65,50: se abren dos más detrás (abanico) y la de adelante dice «cargo interino» (Quiroz p. 71 n. 24) · «El que» 66,42: entra la fila de tres aspirantes (comerciantes criollos, en luz, rostros distintos) con bolsa, cofre y plata labrada · «llevaba» 67,52: el primero tiende la bolsa · «regalos» 67,90: rótulo «regalos» · 68,30: el cargo pasa en arco a la mano del aspirante | ligero, pesado (fila en cascada de 0/4/7 c), natural (arco) |
| **V4** 68,88–75,41 · palacio | «También» corte: los pagos pasan por delante en una cinta horizontal · «cobraba» 69,20: la mano se abre · «comisiones» 69,58: una tajada sube del paso a su palma; rótulo «comisiones» · «negocios» 70,74: caen sus fardos a su lado, en cascada (impacto cartón 0,05) · «rey» 72,62: baja la cédula real (pliego con coronita y lacre) · «prohibirlos» 73,63: se clava sobre la tajada (impacto papel 0,025), que adelgaza pero sigue corriendo; rótulo «cédula real». Quieto hasta el corte a «Y el cargo» | pesado, tenso, natural |

Rótulos: como mucho 2 nuevos a la vez y 4 encendidos (V1: «venta de cargos», «tributo», la etiqueta y «×2»). Ninguno repite la frase
de la voz; todos se leen a 17 c/s antes del corte («venta de cargos» 2,8 s en pantalla, «regalos» 1,0 s, «cédula real» 1,7 s).

**Figura nueva** `virrey` en `personajes2/elenco.ts`: cuerpo tinta, peluca, golilla, bigote y perilla, vista de tres cuartos; poses
`quieto`, `pregunta`, `reparte`, `cobra`. El traje es genérico de fines del XVII: **[VERIFICAR]** contra un retrato de época si se quiere
más que una silueta.

**Sonido** (`SonidoVirreyV4e`, `Sfx` del canal con fundidos de 6 cuadros, en segundos V4): monedas en el arca (61,32 s, 0,16), saco
sordo de la bolsa (67,82 s, 0,10), hoja del cargo que cambia de mano (68,32 s, 0,13), fajos de los fardos (70,94 s, 0,12), hoja de la
cédula al clavarse (73,63 s, 0,14; sin golpe: la cédula no detiene el negocio). Ninguno encima de una sílaba tónica.

## Auditoría (estructura-visual-motion) y lo que se corrigió

Primera pasada (cuadros 1700–2230), lo que se vio y lo que se cambió, una variable por vez:

| Observación | Hipótesis | Cambio | Comprobado |
|---|---|---|---|
| V1: las dos cintas subían por encima de la Corona y bajaban a la ranura: se leía «la Corona reparte», no «recibe» | el camino pasa por el lugar equivocado | las cintas suben por los costados y entran por los hombros de la tapa; la Corona más grande (1,5) | `virrey_v4e.jpg`, V1 61,9 s |
| V2: el precio colgaba del brazo del sillón fuera de cuadro; la bolsa punteada caía sobre el asiento | el sillón quedaba bajo la mano | precio prendido al respaldo con una chinche; virrey a x 230, sillón a x 900 y 1,25; bolsa 1,3 sobre la palma | V2 64,7 s |
| V3: la etiqueta salía del cuadro por la izquierda y «regalos» cruzaba al virrey con su filete | etiqueta y rótulo demasiado grandes y lejos | etiqueta 270 × 64; «regalos» a la altura de los sombreros | V3 68,0 s |
| V4: los fardos flotaban en el aire; la cédula tapaba la mano del virrey | fuera del piso; la cédula no tocaba la tajada | fardos apilados sobre el piso (y 1310); cédula 230 × 300 clavada en el medio de la tajada | V4 71,7 y 75,2 s |

Tramo renderizado: cuadros 1640–2290 (incluye el corte de Q12 al arca en 1670 y el del virrey a «Y el cargo» en 2263).

## Mediciones

- `npx tsc --noEmit` sin errores; `npm run reglas`: 250 archivos sin violaciones (1 excepción declarada, del laboratorio).
- Render solo de audio de la composición entera (`--codec=wav`, 40 s): **−16,0 LUFS**, LRA 3,6, **pico −3,8 dBTP**.
- Restando la voz (ganancia 1,059, desfase 0): la música suena por todo el tramo nuevo, 19–20 dB bajo la voz (residuo −34 a −36 dB);
  el **silencio deliberado** va de 145,80 a 147,60 s (residuo < −60 dB), justo después de «corregidor» (fin 145,80); el **tema**
  entra a 193,4 s, sobre «pesos.» (193,34). El **golpe** (`golpe_ini` 143,18) sigue en su cuadro: la música crece desde 143,45 s.
- Monotonía de `v3DeV4` en los 5876 cuadros; `enVirrey` verdadero en 1670–2262 (593 cuadros); 2263 → V3 1800 (corte de B5B6 en «Y»).

## Pendiente

- **§8 de CLAUDE.md:** con el párrafo nuevo quedan 39 s de voz (35,0–74,2 s) sin una pausa de ≥ 1 s; las pausas reales tras
  «libro.» (0,75 s) y antes de «Y el cargo» (1,20 s) son más cortas que las del guion. No se tocaron porque el empalme está aprobado:
  si se quiere un respiro, el lugar natural es después de «pagó» (64,35 s) o de «cajas» (61,59 s).
- La música no se oyó con criterio (solo se midió): el paso siguiente la monta.
- Las tres tomas y el WAV del empalme están en el scratchpad de esta sesión, **no en R2**.
- El traje del virrey, [VERIFICAR] (ver arriba).
- Roadmap sin tocar (lo actualiza quien orquesta).
