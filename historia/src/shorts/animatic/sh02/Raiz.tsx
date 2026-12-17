/**
 * Entrada PROPIA del animatic de sh02, para no tocar `src/Root.tsx` ni `src/shorts/animatic/registro.ts`, que son compartidos
 * (hay otras conversaciones en paralelo). Cuando sh02 se fusione, la composición se registra en `Root.tsx` y esta entrada se borra.
 *
 *   npx remotion still src/shorts/animatic/sh02/entrada.ts animatic-sh02 out/sh02/c.jpg --frame=100
 *   npx remotion render src/shorts/animatic/sh02/entrada.ts animatic-sh02 out/sh02/animatic_sh02_v1b.mp4
 */
import { Composition } from 'remotion';
import '../../../estilo/fuentes';
import { Sh02 } from './Sh02';
import { DURACION, FPS } from './tiempos';

export const RaizSh02: React.FC = () => (
  <Composition id="animatic-sh02" component={Sh02} durationInFrames={DURACION} fps={FPS} width={540} height={960} />
);
