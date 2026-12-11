import { tramo } from '../../../direction/anim';
import type { Peso } from '../../../direction/easings';

/**
 * Cámara virtual sobre un mundo de tinta (S6 v3, guion §3.2). Pantalla = (mundo − C) · s + centro de la banda. Entre dos
 * encuadres se interpolan C y ln s con la misma curva (así el zoom se siente parejo); los movimientos tienen cuadro de inicio,
 * duración y peso, y fuera de ellos la cámara está quieta en su encuadre.
 */
export type Pt = { x: number; y: number };
export type Encuadre = { cx: number; cy: number; s: number };
export type Movimiento = { id: string; desde: number; dura: number; de: string; a: string; peso?: Peso; motivo?: string };
export type Camara = Encuadre & { k: number; moviendo: boolean };

export const camaraEn = (f: number, encuadres: Record<string, Encuadre>, movs: Movimiento[], inicial: string): Camara => {
  let actual = encuadres[inicial];
  for (const m of movs) {
    if (f < m.desde) break;
    const de = encuadres[m.de], a = encuadres[m.a];
    const k = tramo(f, m.desde, m.dura, m.peso ?? 'pesado');
    if (k < 1) {
      return {
        cx: de.cx + (a.cx - de.cx) * k,
        cy: de.cy + (a.cy - de.cy) * k,
        s: Math.exp(Math.log(de.s) + (Math.log(a.s) - Math.log(de.s)) * k),
        k, moviendo: k > 0,
      };
    }
    actual = a;
  }
  return { ...actual, k: 1, moviendo: false };
};

/** Centro de la banda del mundo en pantalla (x 0–1080, y 500–1260). */
export const CENTRO = { x: 540, y: 880 };

export const aPantalla = (p: Pt, c: Encuadre): Pt => ({ x: (p.x - c.cx) * c.s + CENTRO.x, y: (p.y - c.cy) * c.s + CENTRO.y });

/**
 * Velocidad en px/s del punto de pantalla más rápido dentro de la banda (x0–x1, y0–y1) en el cuadro f: v = −dC·s + (q − centro)·ds/s
 * con q en las esquinas de la banda. Es lo que se mide contra el tope de 1000 px/s.
 */
export const velocidadPico = (f: number, enc: Record<string, Encuadre>, movs: Movimiento[], inicial: string, fps: number, banda = { x0: 0, x1: 1080, y0: 500, y1: 1260 }): number => {
  const a = camaraEn(f - 0.5, enc, movs, inicial), b = camaraEn(f + 0.5, enc, movs, inicial);
  const s = (a.s + b.s) / 2, ds = b.s - a.s;
  let pico = 0;
  for (const qx of [banda.x0, banda.x1]) {
    for (const qy of [banda.y0, banda.y1]) {
      const vx = -(b.cx - a.cx) * s + (qx - CENTRO.x) * (ds / s);
      const vy = -(b.cy - a.cy) * s + (qy - CENTRO.y) * (ds / s);
      pico = Math.max(pico, Math.hypot(vx, vy) * fps);
    }
  }
  return pico;
};
