import { Composition } from 'remotion';
import '../../../estilo/fuentes';
import { Animatic10 } from './Animatic10';
import { DURACION_CUADROS, FPS } from './t10';

/** sh10 · la raíz propia: solo el animatic V3 (con y sin la banda del guion). */
export const RaizSh10: React.FC = () => (
  <>
    <Composition id="sh10-v3-animatic" component={Animatic10} defaultProps={{ guion: true }} durationInFrames={DURACION_CUADROS} fps={FPS} width={540} height={960} />
    <Composition id="sh10-v3-limpio" component={Animatic10} defaultProps={{ guion: false }} durationInFrames={DURACION_CUADROS} fps={FPS} width={540} height={960} />
  </>
);
