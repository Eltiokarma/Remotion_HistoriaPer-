import { tramo } from '../../direction/anim';
import type { Peso } from '../../direction/easings';

/**
 * Tokens de tiempo de la foja en cuadros a 30 fps (`direccion_v2.md` §6). Todo se cuenta desde el beat de la voz; las
 * salidas van un escalón por debajo; lo que cae usa `tenso`.
 */
export const TOKEN = {
  micro: { c: 4, peso: 'ligero' },
  corto: { c: 6, peso: 'ligero' },
  medio: { c: 10, peso: 'natural' },
  largo: { c: 14, peso: 'pesado' },
  paso: { c: 27, peso: 'pesado' },
  /** objeto o riel que recorre más de 900 px */
  pasoAncho: { c: 36, peso: 'pesado' },
} as const satisfies Record<string, { c: number; peso: Peso }>;
export type Token = keyof typeof TOKEN;

/** De 0 a 1 en cuadros: desde el cuadro `desde`, lo que dura el token (o `c` cuadros) con su peso (o el pedido). */
export const kf = (f: number, desde: number, dur: Token | number, p?: Peso): number => {
  const t = typeof dur === 'number' ? { c: dur, peso: 'natural' as Peso } : TOKEN[dur];
  return tramo(f, desde, t.c, p ?? t.peso);
};

/** Una pieza encendida entre su entrada y su salida (fundidos por token). Útil para rótulos. */
export const vive = (f: number, entra: number, sale = Infinity, tokEntra: Token = 'corto', tokSale: Token = 'micro'): number =>
  kf(f, entra, tokEntra) * (1 - kf(f, sale, tokSale));
