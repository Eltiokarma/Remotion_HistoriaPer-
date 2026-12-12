import { Sfx as SfxBase } from '../../../components/audio/Sfx';
import { v4DeV3s } from './retiempo';

/**
 * El `Sfx` del canal, con `en` en segundos de la voz V3: lo lleva a la voz V4 con el mapa de `retiempo.ts`, así cada golpe,
 * moneda o chinche sigue cayendo sobre su palabra. Lo que sonaba dentro del tramo cortado (las fichas de P9) no suena.
 */
export const Sfx: React.FC<React.ComponentProps<typeof SfxBase>> = ({ en, ...resto }) => {
  const en4 = v4DeV3s(en);
  if (!Number.isFinite(en4)) return null;
  return <SfxBase en={en4} {...resto} />;
};
