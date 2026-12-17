import { Composition } from 'remotion';
import '../../../estilo/fuentes';
import { Sh05 } from './Sh05';
import { DURACION, FPS } from './tiempos';

/**
 * Entrada propia del animatic de sh05, para no tocar `src/Root.tsx` (compartido por varias conversaciones en paralelo).
 * Render de revisión (540 × 960, FLUJO_SHORTS §5.5):
 *   npx remotion render src/shorts/animatic/sh05/index.ts sh05-animatic out/sh05_animatic_v1.mp4
 * Cuando se fusione, basta con registrar esta misma composición en `src/Root.tsx`.
 */
export const RootSh05: React.FC = () => (
  <Composition id="sh05-animatic" component={Sh05} durationInFrames={DURACION} fps={FPS} width={540} height={960} />
);
