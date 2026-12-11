/**
 * Shorts de foja del Ep. 1 (dirección v2): cada uno, su componente (la composición de su guion) y sus datos resueltos
 * (`videos/shorts/ep1/SNN/sNN.json`, de `scripts/shorts_foja_construir.py`; la v3 de S6, de `scripts/shorts_foja_tramos.py`).
 * Las piezas de tinta son comunes (`../tinta/` y `../tinta/mundo/`). La v2 de S6 queda registrada para comparar.
 */
import type { FojaData } from '../tinta/tipos';
import s06 from '../../../videos/shorts/ep1/S06/s06.json';
import s06v3 from '../../../videos/shorts/ep1/S06/v3/s06_v3.json';
import { S06 } from './S06';
import { S06v3 } from './S06v3';

export const FOJAS_EP1: { id: string; componente: React.FC<{ data: FojaData }>; data: FojaData }[] = [
  { id: 'ep1-S06', componente: S06, data: s06 as unknown as FojaData },
  { id: 'ep1-S06v3', componente: S06v3, data: s06v3 as unknown as FojaData },
];
