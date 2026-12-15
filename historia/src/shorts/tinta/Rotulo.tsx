import { alfa } from '../../estilo/color';
import { fuente } from '../../estilo/fuentes';
import { TINTA } from './paleta';

export type Alinea = 'izq' | 'der' | 'centro';

type Props = {
  texto: string;
  /** borde izquierdo (izq), derecho (der) o centro (centro), en px de la foja */
  x: number;
  /** caja vertical del rótulo (o de su placa): [y0, y1] del guion */
  y: [number, number];
  tam: number;
  alinea?: Alinea;
  color?: string;
  /** opacidad de la tinta (α ≥ 0,75 para texto que se lee, §4) */
  alfa?: number;
  /** placa de papel (obligatoria sobre una lámina, §5); `ancho` fija su ancho (si no, se ajusta al texto) */
  placa?: boolean;
  ancho?: number;
  /** halo del color del papel (`paint-order: stroke`), ≈ ¼ del cuerpo, para la lámina atenuada */
  halo?: boolean;
  /** entrada 0–1: opacidad (el texto nunca se deforma, CLAUDE §4) */
  k?: number;
  /** escrito a mano: se descubre de izquierda a derecha con `k` en lugar de fundirse */
  aMano?: boolean;
  familia?: string;
  cursiva?: boolean;
  peso?: number;
  mayusculas?: boolean;
  /** para el tachón y el subrayado: se le pasa el ancho medido del texto (ver `medirTexto`) */
  children?: React.ReactNode;
};

/**
 * Rótulo de la foja: una palabra de la voz, corta, en tinta, en su lugar de la rejilla. Sobre una lámina va en placa de
 * papel con halo (§5). Entra por opacidad o, si es «escrito a mano», descubriéndose con una máscara de izquierda a derecha.
 */
export const Rotulo: React.FC<Props> = ({
  texto, x, y, tam, alinea = 'izq', color = TINTA.tinta, alfa: a = 1, placa = false, ancho, halo = false, k = 1, aMano = false,
  familia = fuente.libro, cursiva = false, peso = 600, mayusculas = false, children,
}) => {
  if (k <= 0.001) return null;
  const alto = y[1] - y[0];
  const pad = placa ? Math.round(tam * 0.3) : 0;
  const left = alinea === 'izq' ? x - pad : undefined;
  const right = alinea === 'der' ? 1080 - x - pad : undefined;
  const centro = alinea === 'centro';
  const reveal = aMano ? `inset(-20% ${(1 - k) * 100}% -20% -2%)` : undefined;
  return (
    <div style={{
      position: 'absolute', top: y[0], height: alto, left: centro ? x - 540 : left, right, width: centro ? 1080 : ancho,
      display: 'flex', alignItems: 'center', justifyContent: centro ? 'center' : alinea === 'der' ? 'flex-end' : 'flex-start',
      opacity: aMano ? 1 : k,
    }}>
      <div style={{
        position: 'relative', padding: placa ? `0 ${pad}px` : 0, height: placa ? alto : undefined, display: 'flex', alignItems: 'center',
        background: placa ? alfa(TINTA.papel, 0.94) : undefined, boxShadow: placa ? `0 2px 6px ${TINTA.sombra}` : undefined,
        width: placa && ancho ? ancho : undefined, boxSizing: 'border-box',
      }}>
        <span style={{
          fontFamily: familia, fontStyle: cursiva ? 'italic' : 'normal', fontWeight: peso, fontSize: tam, lineHeight: 1, whiteSpace: 'nowrap',
          color: alfa(color, a), textTransform: mayusculas ? 'uppercase' : undefined, letterSpacing: mayusculas ? '0.04em' : undefined,
          WebkitTextStroke: halo ? `${Math.round(tam / 4)}px ${TINTA.papel}` : undefined, paintOrder: halo ? 'stroke fill' : undefined,
          clipPath: reveal, position: 'relative', display: 'inline-block',
        }}>
          {texto}
          {children}
        </span>
      </div>
    </div>
  );
};
