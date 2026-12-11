/**
 * Shorts de foja del Ep. 1 (dirección v2): cada uno, su componente (la composición de su guion) y sus datos resueltos
 * (`videos/shorts/ep1/SNN/sNN.json`, de `scripts/shorts_foja_construir.py`). Las piezas de tinta son comunes (`../tinta/`).
 */
import type { FojaData } from '../tinta/tipos';
import s06 from '../../../videos/shorts/ep1/S06/s06.json';
import { S06 } from './S06';

export const FOJAS_EP1: { id: string; componente: React.FC<{ data: FojaData }>; data: FojaData }[] = [
  { id: 'ep1-S06', componente: S06, data: s06 as unknown as FojaData },
];
