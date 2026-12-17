/**
 * sh10 · entrada PROPIA de Remotion para el animatic V3, para no tocar `src/Root.tsx` ni `registro.ts`, que son compartidos con los
 * otros shorts en paralelo (orden de la sesión, 2026-12-17). Render de revisión:
 *   npx remotion render src/shorts/animatic/sh10/indice.ts sh10-v3-animatic out/sh10_v3_animatic.mp4 --browser-executable=$REMOTION_BROWSER
 * Cuadros fijos: node scripts/cuadros_short.mjs … --paquete sh10 no sirve con esta entrada (empaqueta `src/index.ts`); ver
 * `videos/shorts/ep1/sh10/leccion_sh10.md`.
 */
import { registerRoot } from 'remotion';
import { RaizSh10 } from './RaizSh10';

registerRoot(RaizSh10);
