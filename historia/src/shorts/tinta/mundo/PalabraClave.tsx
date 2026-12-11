import { clamp } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../paleta';

/**
 * D10 · La palabra clave única del short (guion §3.4, ARB2-8): un velo de papel α 0,85 sobre la banda del mundo y la palabra en
 * tinta, quieta, revelada con una máscara de pluma de izquierda a derecha. Tamaño fijo (175 px en S6, ≤ 720 de ancho medido).
 */
export const PalabraClave: React.FC<{ texto: string; velo: number; k: number; sale?: number; tam?: number; banda?: [number, number]; centro?: { x: number; y: number } }> = ({
  texto, velo, k, sale = 0, tam = 175, banda = [500, 1260], centro = { x: 540, y: 880 },
}) => {
  const a = 1 - clamp(sale);
  if (velo <= 0.001 || a <= 0.001) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, opacity: a }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: banda[0], height: banda[1] - banda[0], background: TINTA.papel, opacity: 0.85 * clamp(velo) }} />
      <div style={{
        position: 'absolute', left: 0, width: 1080, top: centro.y - tam * 0.62, height: tam * 1.24, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: fuente.libro, fontWeight: 700, fontSize: tam, lineHeight: 1, letterSpacing: '0.02em', color: TINTA.tinta, whiteSpace: 'nowrap',
      }}>
        <span style={{ display: 'inline-block', clipPath: `inset(-20% ${((1 - clamp(k)) * 100).toFixed(2)}% -20% -2%)` }}>{texto}</span>
      </div>
    </div>
  );
};
