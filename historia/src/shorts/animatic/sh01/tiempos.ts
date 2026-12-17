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

/** `python3 videos/shorts/ep1/sh01/estimar_tiempos.py frases.json tiempos.json` (2026-12-17) */
export const FRASES_ESTIMADAS: readonly Frase[] = [
  { n: 1, entra: 0.1, sale: 3.2 },
  { n: 2, entra: 3.6, sale: 12.05 },
  { n: 3, entra: 12.35, sale: 15.63 },
  { n: 4, entra: 16.23, sale: 20.88 },
  { n: 5, entra: 22.08, sale: 28.81 },
  { n: 6, entra: 29.11, sale: 35.49 },
  { n: 7, entra: 36.49, sale: 43.38 },
  { n: 8, entra: 43.78, sale: 49.3 },
  { n: 9, entra: 49.6, sale: 54.77 },
  { n: 10, entra: 55.07, sale: 59.21 },
  { n: 11, entra: 60.21, sale: 66.24 },
  { n: 12, entra: 66.84, sale: 69.95 },
  { n: 13, entra: 70.25, sale: 80.94 },
  { n: 14, entra: 81.94, sale: 87.63 },
  { n: 15, entra: 88.43, sale: 95.67 },
  { n: 16, entra: 95.97, sale: 99.93 },
  { n: 17, entra: 101.43, sale: 103.33 },
  { n: 18, entra: 103.83, sale: 110.56 },
  { n: 19, entra: 110.96, sale: 117.51 },
  { n: 20, entra: 118.51, sale: 123.07 },
  { n: 21, entra: 124.67, sale: 127.6 },
  { n: 22, entra: 127.9, sale: 132.21 },
  { n: 23, entra: 133.01, sale: 135.42 },
  { n: 24, entra: 135.82, sale: 144.44 },
  { n: 25, entra: 144.74, sale: 147.33 },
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

export const DURACION_S = NODOS[NODOS.length - 1][0];
export const DURACION_SH01 = Math.ceil(DURACION_S * FPS);
