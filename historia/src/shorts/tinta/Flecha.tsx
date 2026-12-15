import { mezclar } from '../../estilo/color';
import { FlechaDespojo, FlechaFlujo } from './Flechas';
import { TINTA } from './paleta';

type Pt = { x: number; y: number };

/**
 * Una flecha de la foja por su tipo de relación (como mucho 2 tipos por short, §11·3). `rastro` 0–1 la lleva al gris del
 * paso anterior (#5f666c, §9 SF1, «Rastro»).
 */
export const Flecha: React.FC<{ tipo: 'flujo' | 'despojo'; id: string; desde: Pt; hasta: Pt; sagita?: number; k: number; rastro?: number; anchoCinta?: number; escala?: number; lienzo?: { w: number; h: number }; punteada?: boolean }> = ({
  tipo, rastro = 0, ...p
}) => {
  if (tipo === 'flujo') return <FlechaFlujo {...p} color={mezclar(TINTA.ocre, TINTA.rastro, rastro)} />;
  const { punteada: _p, anchoCinta: _a, ...q } = p;
  return <FlechaDespojo {...q} color={mezclar(TINTA.despojo, TINTA.rastro, rastro)} />;
};
