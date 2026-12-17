/**
 * sh03 partido en dos (Karma, 2026-12-15/16; guiones en `videos/shorts/ep1/sh03/partido/guiones.md`).
 *
 * Cada parte es un MONTAJE de trozos de la V4e: no se redibuja nada, se elige qué cuadro de la V4e (`f4`, en segundos de su voz)
 * se ve en cada segundo de la parte. La voz de cada parte está montada aparte (`videos/shorts/ep1/sh03/partido/voz/`) y sus
 * piezas mandan: los segundos de abajo salen de `parte1.json` y `parte2.json` (mapa del montaje y palabras de Scribe).
 *
 * Un tramo empieza con un corte duro y dura hasta que empieza el siguiente. Dentro, la imagen sigue sus `anclas`
 * ([segundo de la parte, segundo V4e]) interpolando en línea recta; después de la última ancla corre a velocidad 1, y nunca pasa
 * de `hasta` (ahí se sostiene: el plano terminado respira en la pausa, sin asomar el plano siguiente de la V4e).
 */
export type Ancla = readonly [number, number];
export type Tramo = { anclas: readonly Ancla[]; hasta: number; que: string };

/**
 * PARTE 1 · «El virrey que pagó 250 000 pesos» (voz 104,385 s).
 * Cortes de plano tomados de la V4e (segundos V4e): P10 24,255 · Q4 34,756–38,356 · Q10 48,756 · T5 147,56 · R6 180,958.
 */
export const PARTE1: readonly Tramo[] = [
  { que: 'mapa, comerciante, precio, balanza, Lima y el virrey (V4e tal cual); P8 se sostiene en la pausa tras «España»', anclas: [[0, 0]], hasta: 24.2 },
  { que: 'Q4 · «Y abajo de todo, cada indio varón adulto…» (la fila de tributarios); se sostiene en la pausa', anclas: [[24.109, 34.756]], hasta: 38.34 },
  {
    que: 'Q10–Q12 · «y esa plata… un libro» (sin el corregidor de Q9); el libro se sostiene 0,15 s más; el virrey V4e hasta la cédula',
    anclas: [[28.849, 48.756], [35.656, 55.563], [35.803, 55.563]],
    hasta: 75.38,
  },
  {
    que: 'T5 en adelante · «La venta de cargos…» hasta el final; R5 (el barco) se estira sobre el silencio nuevo tras «al Perú»',
    anclas: [[55.582, 147.56], [88.351, 180.329], [89.48, 180.958]],
    hasta: 195.83,
  },
];
/** voz 104,385 s; «pesos.» termina en 102,30 s; cola de 2,5 s (guion) */
export const DURACION_PARTE1_S = 104.8;

/**
 * PARTE 2 · «Las dos cuentas del corregidor» (voz 79,236 s; rondas 4 y 5 de Karma, 2026-12-17). Ronda 5: sin «se llamaba revisita» ni
 * «la segunda era más corta»; el final es N6 y el 1812 va en su propia etiqueta, al final (`Epilogo1812.tsx`).
 * N5 (0–41,0 s) dice en orden lo que la V4e decía en sus frases 0, 5–9 y 15–19; cada frase de N5 va sobre el plano de la V4e
 * que dice lo mismo, anclado palabra por palabra (Scribe de `parte2.json` contra `v4/voz/palabras.json`):
 *   «Virreinato del Perú, fines del siglo diecisiete.» → P0, el mapa
 *   «En cada provincia mandaba un corregidor.» → `MapaCorregidor.tsx` (mapa 70 % + corregidor 30 %), encima de P10–P11
 *   «Era la autoridad del rey: hacía de juez, castigaba y podía desterrar.» → P11–P13 (frase 6), y la pausa de párrafo
 *   «Desde 1678, la Corona vendía ese cargo, sobre todo a criollos ricos» → R1 (la etiqueta cae en la pausa), R2, R3, R4
 *   «y el que lo compraba esperaba recuperar su plata, cobrando en su provincia.» → R6–R8 (frase 16), y la pausa de párrafo
 *   «Cada indio varón adulto debía pagar un tributo» → Q4 (frase 7) · «de 4 a 9 pesos al año.» → Q8 (frase 8)
 *   «Esa plata tenía que subir a las cajas reales, el tesoro del rey.» → Q10–Q11 (frase 9, desde «esa plata»)
 *   «Pero el corregidor cobraba incluso a los que la ley eximía» → R9, con «exentos por ley»
 *   «y al que no podía pagar… por la fuerza.» → R12–R13 (frase 19); de ahí la V4e corre tal cual: revisita, dos cuentas, golpe
 * Salen el sillón del virrey (P3), R5 («hijos de españoles…»), la lista hablada de los exentos (R11) y la regla hasta 1812 (T5).
 * el final N6 es `FinalSh03.tsx` desde 69,496 s.
 */
export const PARTE2: readonly Tramo[] = [
  // ronda 6: P0 queda debajo de MapaCorregidor, que ya dibuja este mismo mapa desde el cuadro 0; se deja por el tic del disco (c 29)
  { que: 'P0 · debajo de MapaCorregidor (solo por sus efectos)', anclas: [[0, 0]], hasta: 3.3 },
  // 4,10–6,64: lo tapa MapaCorregidor; P10 y P11 siguen debajo por sus efectos
  { que: 'P10 · los corregimientos (debajo de MapaCorregidor)', anclas: [[4.1, 25.2]], hasta: 26.97 },
  {
    que: 'P11 · el corregidor y su autoridad (frase 6), palabra por palabra; se sostiene en la pausa tras «desterrar»',
    anclas: [[5.38, 26.99], [6.64, 28.22], [8.8, 31.14], [9.46, 31.8], [10.82, 33.16]],
    hasta: 34.7,
  },
  {
    que: 'R1–R4 · la etiqueta cae en la vara en la pausa; «Desde 1678» (R2), la Corona, criollos ricos',
    anclas: [[11.75, 76.8], [12.45, 77.585], [12.8, 78.685], [14.5, 80.945], [14.86, 81.405], [16.8, 82.985], [17.28, 83.465]],
    hasta: 83.95,
  },
  {
    que: 'R6–R8 · «y el que lo compraba esperaba recuperar su plata, cobrando en su provincia»; se sostiene en la pausa',
    anclas: [[17.95, 86.665], [18.54, 87.085], [19.66, 88.525], [20.32, 89.205], [21.56, 90.405]],
    hasta: 91.95,
  },
  { que: 'Q4 · la fila: «Cada indio varón adulto debía pagar un tributo»', anclas: [[23.0, 36.03], [23.72, 36.787], [24.8, 38.347]], hasta: 39.4 },
  { que: 'Q8 · la mano y los 4 a 9 pesos', anclas: [[26.2, 44.067], [27.54, 45.367], [28.06, 45.887]], hasta: 46.64 },
  // ronda 6 (Karma, 2026-12-17): fuera Q10–Q11 («Esa plata tenía que subir a las cajas reales, el tesoro del rey»); Q8 se
  // sostiene en la pausa tras «año.» y R9 entra con «Pero»
  {
    que: 'R9 · «Pero el corregidor cobraba incluso a los que la ley eximía», con «exentos por ley»',
    anclas: [[28.91, 92.005], [29.21, 92.145], [30.21, 93.125], [31.23, 94.165], [31.45, 94.345]],
    hasta: 95.25,
  },
  {
    que: 'R12 en adelante · la fuerza (el látigo toca el suelo en «fuerza»), Castelfuerte y «se volvió a contar a los indios»',
    anclas: [[32.51, 106.665], [35.25, 109.565], [36.47, 110.885], [37.498, 111.933], [45.74, 120.175]],
    hasta: 120.6,
  },
  {
    // ronda 5: sin «Ese recuento se llamaba revisita»; el rótulo «revisita · recuento de indios» (que se escribe en V4e 122,2) lo
    // define en pantalla bajo «y la revisita descubrió el truco»; el libro se abre rápido (2,4×) y llega a «Con ayuda» en su cuadro
    que: 'R8 · la revisita con su rótulo; el libro se abre; las dos cuentas',
    anclas: [[46.36, 123.35], [47.81, 124.9], [47.91, 126.8], [48.89, 129.205], [59.85, 140.158]],
    hasta: 140.95,
  },
  {
    // ronda 5: sin «La segunda era más corta»: la línea punteada que compara las dos columnas pasa en el aire antes del golpe (2,8×)
    que: 'T1–T4 · la comparación de las dos columnas, sin voz; el golpe; quieto en el silencio',
    anclas: [[61.2, 143.24]],
    hasta: 147.5,
  },
];
/** voz 75,146 s (ronda 6); «castigo.» termina en ~75,0 s; el sello en 74,75; desde 76,05 el epílogo del 1812 (`Epilogo1812.tsx`), 4,2 s */
/** ronda 10: +2,5 s para el cartel «síguenos para más» después del 1812 (Epilogo1812) */
export const DURACION_PARTE2_S = 82.71;
/** «ley» de «la ley eximía» (R9): entra el rótulo «exentos por ley» */
export const EXENTOS_P2_S = 31.24;

const inicio = (t: Tramo) => t.anclas[0][0];

/** segundo de la parte → segundo V4e que se dibuja */
export const v4DeParte = (tramos: readonly Tramo[], s: number): number => {
  let i = 0;
  while (i + 1 < tramos.length && s >= inicio(tramos[i + 1])) i++;
  const { anclas, hasta } = tramos[i];
  if (s <= anclas[0][0]) return Math.min(anclas[0][1], hasta);
  for (let k = 0; k + 1 < anclas.length; k++) {
    const [a0, b0] = anclas[k], [a1, b1] = anclas[k + 1];
    if (s <= a1) return Math.min(b0 + ((s - a0) * (b1 - b0)) / (a1 - a0 || 1), hasta);
  }
  const [aN, bN] = anclas[anclas.length - 1];
  return Math.min(bN + (s - aN), hasta);
};

/**
 * Los efectos (programados en segundos V4e) en la parte: suenan donde su momento se ve a velocidad casi real (0,8–1,25) y si caben
 * enteros antes del corte siguiente. Lo que cae en un plano sostenido o fuera de la parte no suena.
 */
export const salidaDeV4 = (tramos: readonly Tramo[], finParte: number) => (s4: number, dura: number): number | null => {
  for (let i = 0; i < tramos.length; i++) {
    const { anclas, hasta } = tramos[i];
    const fin = i + 1 < tramos.length ? inicio(tramos[i + 1]) : finParte;
    const [aN, bN] = anclas[anclas.length - 1];
    const pares: [Ancla, Ancla][] = anclas.slice(1).map((a, k) => [anclas[k], a]);
    pares.push([[aN, bN], [aN + (hasta - bN), hasta]]);
    for (const [[a0, b0], [a1, b1]] of pares) {
      if (a1 <= a0 || b1 <= b0) continue;
      const v = (b1 - b0) / (a1 - a0);
      if (v < 0.8 || v > 1.25 || s4 < b0 || s4 >= b1) continue;
      const s = a0 + (s4 - b0) / v;
      if (s >= inicio(tramos[i]) && s + Math.min(dura, 2) <= fin + 0.05) return s;
    }
  }
  return null;
};
