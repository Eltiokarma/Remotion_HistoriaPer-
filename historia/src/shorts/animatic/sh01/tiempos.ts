/**
 * sh01 · el MAPA DE TIEMPOS (lección corta n.º 10 de `LECCIONES_SHORTS.md`: «montar la voz con un mapa de tiempos desde el primer
 * día»).
 *
 * Los planos (`planos/*.tsx`) están escritos en SEGUNDOS ESTIMADOS: los de `videos/shorts/ep1/sh01/tiempos.json`, a 5,8 sílabas
 * por segundo. Cuando llegue la voz real, se llena `FRASES_VOZ` con el inicio y el fin medidos de cada frase (Scribe o whisper,
 * en el mismo orden) y la composición pasa sola al tiempo de la voz: cada segundo real se lleva al segundo estimado que le
 * corresponde, en proporción, dentro de su frase o de su pausa. Ningún plano se rehace; si una frase cambia de texto, solo se
 * mueve su fila.
 */
export type Frase = { n: number; entra: number; sale: number };

/** `python3 videos/shorts/ep1/sh01/estimar_tiempos.py frases.json tiempos.json` (2026-12-17, guion V1b recortado a ~2:00) */
export const FRASES_ESTIMADAS: readonly Frase[] = [
  { n: 1, entra: 0.1, sale: 3.2 },
  { n: 2, entra: 3.6, sale: 9.98 },
  { n: 3, entra: 10.28, sale: 13.56 },
  { n: 4, entra: 14.16, sale: 18.81 },
  { n: 5, entra: 20.01, sale: 26.74 },
  { n: 6, entra: 27.04, sale: 31.87 },
  { n: 7, entra: 32.87, sale: 38.9 },
  { n: 8, entra: 39.3, sale: 46.02 },
  { n: 9, entra: 47.02, sale: 50.99 },
  { n: 10, entra: 51.59, sale: 54.69 },
  { n: 11, entra: 54.99, sale: 62.23 },
  { n: 12, entra: 63.03, sale: 68.03 },
  { n: 13, entra: 69.03, sale: 73.17 },
  { n: 14, entra: 73.47, sale: 77.44 },
  { n: 15, entra: 78.94, sale: 80.83 },
  { n: 16, entra: 81.33, sale: 88.06 },
  { n: 17, entra: 88.46, sale: 95.01 },
  { n: 18, entra: 96.01, sale: 100.57 },
  { n: 19, entra: 102.17, sale: 105.1 },
  { n: 20, entra: 105.4, sale: 109.02 },
  { n: 21, entra: 109.82, sale: 112.24 },
  { n: 22, entra: 112.64, sale: 116.77 },
  { n: 23, entra: 117.07, sale: 119.66 },
];

/** Los tiempos medidos de la voz, cuando exista (vacío = el animatic corre en tiempos estimados). */
export const FRASES_VOZ: readonly Frase[] = [];

/** Cola quieta después de la última palabra (guion: 2,5 s). */
export const COLA_S = 2.5;
export const FPS = 30;

const usaVoz = FRASES_VOZ.length === FRASES_ESTIMADAS.length;
const REAL = usaVoz ? FRASES_VOZ : FRASES_ESTIMADAS;

/** Nodos [segundo real, segundo estimado]: el inicio y el fin de cada frase, más el 0 y el final. */
const NODOS: [number, number][] = [
  [0, 0],
  ...REAL.flatMap((f, i): [number, number][] => [[f.entra, FRASES_ESTIMADAS[i].entra], [f.sale, FRASES_ESTIMADAS[i].sale]]),
  [REAL[REAL.length - 1].sale + COLA_S, FRASES_ESTIMADAS[FRASES_ESTIMADAS.length - 1].sale + COLA_S],
];

/** De segundo real (el del video) a segundo estimado (el de los planos). */
export const aEstimado = (s: number): number => {
  for (let i = 1; i < NODOS.length; i++) {
    const [r0, e0] = NODOS[i - 1];
    const [r1, e1] = NODOS[i];
    if (s <= r1) return r1 === r0 ? e1 : e0 + ((s - r0) / (r1 - r0)) * (e1 - e0);
  }
  return NODOS[NODOS.length - 1][1];
};

/** El fin de la voz (el sello) en segundos reales. */
export const SELLO_S = REAL[REAL.length - 1].sale;
/** Cartel «síguenos para más» (METODO_SHORTS §2·P6.2): 2,5 s más después de la cola; los planos se quedan quietos en E6. */
export const CARTEL_S = 2.5;
/** Al revés: de segundo estimado (el de los planos y el sonido) a segundo real del video. Sin voz, es la identidad. */
export const aReal = (e: number): number => {
  for (let i = 1; i < NODOS.length; i++) {
    const [r0, e0] = NODOS[i - 1];
    const [r1, e1] = NODOS[i];
    if (e <= e1) return e1 === e0 ? r1 : r0 + ((e - e0) / (e1 - e0)) * (r1 - r0);
  }
  return NODOS[NODOS.length - 1][0] + (e - NODOS[NODOS.length - 1][1]);
};

export const DURACION_S = NODOS[NODOS.length - 1][0] + CARTEL_S;
export const DURACION_SH01 = Math.ceil(DURACION_S * FPS);
