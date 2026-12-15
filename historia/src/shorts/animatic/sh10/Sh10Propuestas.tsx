/**
 * sh10 · «El virrey endeudado» (1707) · la composición de las IMÁGENES PROPUESTAS: cada lámina de `Laminas10.tsx` es una `Sequence`
 * de 10 cuadros (cuadros fijos: la lámina N empieza en el cuadro 10·(N−1)). Con la prop `lamina` se ve una sola en el Studio;
 * con `rejilla`, los tercios y el área segura de sh03 encima. Salida 540 × 960, como sh03: el lienzo de 1080 × 1920 escalado.
 */
import { AbsoluteFill, Sequence } from 'remotion';
import { LAMINAS10, Rejilla } from './Laminas10';

export const CUADROS_LAMINA10 = 10;
export const DURACION_SH10_PROPUESTAS = LAMINAS10.length * CUADROS_LAMINA10;

export const Sh10Propuestas: React.FC<{ lamina?: string; rejilla?: boolean }> = ({ lamina, rejilla }) => (
  <AbsoluteFill style={{ backgroundColor: '#E0D7C7' }}>
    {LAMINAS10.map(({ id, C }, i) => {
      if (lamina && lamina !== id) return null;
      return (
        <Sequence key={id} name={id} from={lamina ? 0 : i * CUADROS_LAMINA10} durationInFrames={lamina ? DURACION_SH10_PROPUESTAS : CUADROS_LAMINA10} layout="none">
          <AbsoluteFill>
            <svg viewBox="0 0 1080 1920" width="100%" height="100%">
              <C />
              {rejilla ? <Rejilla /> : null}
            </svg>
          </AbsoluteFill>
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
