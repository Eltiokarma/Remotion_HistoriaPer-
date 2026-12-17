/**
 * sh01 · entrada propia de Remotion (no toca `src/Root.tsx` ni `registro.ts`: hay otras sesiones trabajando en paralelo).
 *   npx remotion render src/shorts/animatic/sh01/entrada.tsx sh01-animatic out/sh01_animatic_v1.mp4
 *   node scripts/cuadros_short.mjs sh01-animatic <carpeta> 0,300 --paquete out/.paquete-sh01 --entrada src/shorts/animatic/sh01/entrada.tsx
 *   (la opción --entrada no existe todavía en cuadros_short.mjs: ver leccion_sh01.md; mientras, `cuadros.mjs` de esta carpeta)
 */
import { Composition, registerRoot } from 'remotion';
import '../../../estilo/fuentes';
import { Sh01 } from './Sh01';
import { DURACION_SH01, FPS } from './tiempos';

const RaizSh01: React.FC = () => (
  <>
    <Composition id="sh01-animatic" component={Sh01} defaultProps={{ guia: true }} durationInFrames={DURACION_SH01} fps={FPS} width={540} height={960} />
  </>
);

registerRoot(RaizSh01);
