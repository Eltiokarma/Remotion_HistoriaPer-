import { Mesa } from '../../../src/escenas/Mesa/Escena';
import { esquema } from '../../../src/escenas/Mesa/esquema';
import type { EscenaProps } from '../../../src/esquema';
import { FPS, PALETA } from '../../remotion/comun';
import plan from './plan.json';

/**
 * Muestra 21 · fondos vivos, cifras hechas cantidad y mascotas con ciclo (DIRECCION_EXPEDIENTE §20). Cada variante es una
 * `Mesa` armada con datos por `construir.py` (las funciones de `scripts/riel_piezas.py`, las mismas del Ep. 1 A5): aquí no
 * hay nada que animar a mano. Sirve para mirar cada pieza sola y para medir cuánto cuesta (INFORME.md).
 */
type P = EscenaProps<ReturnType<typeof esquema.parse>>;
const video = { id: 'laboratorio', fps: FPS, paleta: PALETA } as unknown as P['video'];
const escena = {} as P['escena'];

export const VARIANTES_21 = Object.keys(plan) as (keyof typeof plan)[];
export const muestra21 = (id: keyof typeof plan): React.FC => {
  const props = esquema.parse(plan[id]);
  const C: React.FC = () => <Mesa props={props} video={video} escena={escena} />;
  return C;
};
