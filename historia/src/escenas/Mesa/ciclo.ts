import { z } from 'zod';

/**
 * Ciclo de cuadros como datos (DIRECCION_EXPEDIENTE §25.3): una figura que actúa (la mula, los criollos, los trabajadores) o
 * un objeto que se repite (la lancha). Los cuadros van a `cps` por segundo desde `arranca` (o el `en` de la capa); cada figura
 * empieza en su `desfase` (de su semilla) para que un grupo no se mueva a la vez; `bucle: false` corre una vez y queda en el
 * último cuadro; en las `pausas` (cuando la cámara se mueve, las pone el constructor) el ciclo se detiene en el cuadro en que
 * estaba y sigue desde ahí. Se detiene del todo en `hasta`.
 */
export const esquemaCiclo = z.object({
  lista: z.array(z.string()).min(2),
  cps: z.number().positive().default(8),
  hasta: z.number().optional(),
  arranca: z.number().optional(),
  desfase: z.number().int().min(0).default(0),
  bucle: z.boolean().default(true),
  pausas: z.array(z.tuple([z.number(), z.number()])).default([]),
  semilla: z.number().optional(),
});
export type Ciclo = z.infer<typeof esquemaCiclo>;

/** El cuadro del ciclo que se ve en el segundo `t`. */
export const pasoCiclo = (t: number, cu: Pick<Ciclo, 'lista' | 'cps' | 'hasta' | 'arranca' | 'desfase' | 'bucle' | 'pausas'>, en: number): number => {
  const n = cu.lista.length;
  const t0 = cu.arranca ?? en;
  const t1 = Math.min(t, cu.hasta ?? t);
  let corre = Math.max(0, t1 - t0);
  for (const [a, b] of cu.pausas ?? []) corre -= Math.max(0, Math.min(b, t1) - Math.max(a, t0));
  const i = Math.floor(Math.max(0, corre) * cu.cps + 1e-6) + (cu.desfase ?? 0);
  return cu.bucle === false ? Math.min(i, n - 1) : i % n;
};

/** Opt-in (`funde`, s): la fracción de la transición hacia el cuadro `paso` en el segundo `t` (0 a 1), para fundir un cuadro con el siguiente
 *  en una transformación a pocos cuadros por segundo (Ep. 1, criollo-a-juez). Solo vale con `bucle: false`; ignora las pausas finas. */
export const avanceCiclo = (t: number, cu: Pick<Ciclo, 'lista' | 'cps' | 'arranca' | 'pausas' | 'hasta'>, en: number, funde: number): number => {
  const t0 = cu.arranca ?? en;
  const t1 = Math.min(t, cu.hasta ?? t);
  let corre = Math.max(0, t1 - t0);
  for (const [a, b] of cu.pausas ?? []) corre -= Math.max(0, Math.min(b, t1) - Math.max(a, t0));
  const e = Math.max(0, corre) * cu.cps;
  const dentro = Math.min(e, cu.lista.length - 1) % 1 === 0 && e >= cu.lista.length - 1 ? e - (cu.lista.length - 1) : e % 1;   // el último cuadro se funde una vez y queda
  return Math.min(1, dentro / Math.max(1e-6, funde * cu.cps));
};

/** s: el cambio de expresión de una cara o de una silueta (§25.1), un fundido corto, sin deformar (`riel_piezas.FUNDE_EXPRESION`). */
export const FUNDE_EXPRESION = 0.15;
