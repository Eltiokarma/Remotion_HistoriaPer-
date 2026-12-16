import sh03 from './sh03.json';
import sh06 from './sh06.json';
import type { AnimaticData } from './tipos';

/** Animatics de V2 (FLUJO_SHORTS.md §3): uno por short, a 540 × 960 (§5.5). El bloque `preparar` de cada JSON lo lee
 * scripts/animatic_preparar.py; la composición lo ignora. */
export const ANIMATICS = [sh03, sh06] as unknown as AnimaticData[];
