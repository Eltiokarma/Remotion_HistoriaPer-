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
 * PARTE 2 · «Las dos cuentas del corregidor» (voz 102,766 s). N1 (3,80–20,06 s) no tiene imagen propia en la V4e: se arma con los
 * planos de la V4e que dicen lo mismo, cortados en sus palabras (planos cercanos con cortes duros, como sh03):
 *   «En una tierra donde el cargo de virrey se compraba» → P3, el sillón con su precio y el rótulo «virrey»
 *   «en cada provincia» → P10, los corregimientos;  «un corregidor» → P11, con su rótulo
 *   «les exigía a los indios, el pueblo conquistado, de cuatro a nueve pesos al año: el tributo para el rey» → Q5–Q8 (la V4e decía
 *     casi lo mismo: «Era lo que el rey les exigía a los indios, el pueblo vencido en la conquista: de cuatro a nueve pesos al año»)
 *   «Aunque no es de sorprender que este cargo también se comprara» → R1 de B5B6: la etiqueta cae sobre la vara en «comprara»,
 *     como caía en «vendía»; desde ahí la V4e sigue tal cual con «Desde 1678».
 */
export const PARTE2: readonly Tramo[] = [
  { que: 'P0 · el mapa del virreinato; se sostiene en la pausa tras «1696»', anclas: [[0, 0]], hasta: 3.06 },
  { que: 'P3 · el sillón con su precio; el rótulo «virrey» entra con «virrey»', anclas: [[3.86, 8.999], [5.3, 8.999], [6.96, 10.66]], hasta: 11.49 },
  { que: 'P10 · los corregimientos, desde «provincia»', anclas: [[6.96, 25.2]], hasta: 26.97 },
  { que: 'P11 · el corregidor y su rótulo', anclas: [[8.4, 26.99]], hasta: 29.04 },
  {
    que: 'Q5–Q8 · el tributario, su cara, la fila y los 4 a 9 pesos, palabra por palabra',
    anclas: [
      [9.12, 40.167], [9.3, 40.347], [10.14, 41.147], [10.82, 41.827], [11.26, 42.327], [12.36, 44.067], [12.58, 44.267],
      [13.26, 44.967], [14.16, 45.887], [14.4, 46.147], [16.84, 46.63],
    ],
    hasta: 46.64,
  },
  {
    que: 'R1 de B5B6 · la etiqueta del cargo; luego la V4e tal cual («Desde 1678…» hasta «provincia»)',
    anclas: [[16.86, 75.43], [19.48, 77.585], [19.94, 78.025], [20.272, 78.357]],
    hasta: 91.95,
  },
  { que: 'Q9–Q12 · frase 9 repuesta: «El corregidor cobraba el tributo… un libro»', anclas: [[33.865, 46.656]], hasta: 55.6 },
  { que: 'R9 de B5B6 en adelante · los exentos, la fuerza, la revisita, las dos cuentas y el golpe (T4), quieto en el silencio y en «Y aun así»', anclas: [[42.894, 91.96]], hasta: 147.5 },
  {
    que: 'T5 · la línea del tiempo hasta 1812, con «la venta de cargos duró hasta mil ochocientos doce»',
    anclas: [[99.495, 147.558], [101.235, 149.238], [102.635, 150.438]],
    hasta: 150.93,
  },
];
/** voz 102,766 s; «1812.» termina en 102,635 s; cola de 2,5 s */
export const DURACION_PARTE2_S = 105.135;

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
