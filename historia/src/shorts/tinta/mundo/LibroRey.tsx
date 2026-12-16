import { clamp } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../paleta';

/** Un renglón del libro: su línea (y), su numeral y lo que se escribe en él. */
export type Renglon = { n: string; y: number; linea: number; texto?: string; escribe?: number; repaso?: number };

/**
 * El libro del rey (guion §3.1, ARB2-4): una fila FIJA de renglones apilados, quieta toda la pieza (cuenta como marco, igual
 * que el riel). Numerales de 48 px en tinta, líneas punteadas #7a705c de 4 px (raya 14 / hueco 10) que se trazan de izquierda a
 * derecha con `linea`; lo que se pierde se escribe en rojo #b3261e, 48 px, «a mano» (máscara de pluma), borde izquierdo en x 150 y
 * la línea base sobre su renglón. `repaso` subraya en rojo (el golpe). En coordenadas de pantalla.
 */
export const LibroRey: React.FC<{ renglones: Renglon[]; x0?: number; x1?: number; nota?: { texto: string; y: number; k: number } }> = ({ renglones, x0 = 150, x1 = 900, nota }) => (
  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
    <svg width={1080} height={600} style={{ position: 'absolute', left: 0, top: 0 }}>
      {renglones.map((r) => (
        <g key={r.n}>
          {r.linea > 0.001 ? <line x1={x0} x2={x0 + (x1 - x0) * clamp(r.linea)} y1={r.y} y2={r.y} stroke={TINTA.apagado} strokeWidth={4} strokeDasharray="14 10" /> : null}
          {(r.repaso ?? 0) > 0.001 ? <path d={`M${x0} ${r.y + 9} C ${x0 + 160} ${r.y + 5}, ${x0 + 330} ${r.y + 13}, ${x0 + 470 * clamp(r.repaso ?? 0)} ${r.y + 8}`} fill="none" stroke={TINTA.rojo} strokeWidth={6} strokeLinecap="round" /> : null}
        </g>
      ))}
    </svg>
    {renglones.map((r) => (
      <div key={r.n}>
        <div style={{ position: 'absolute', left: 96, top: r.y - 52, height: 52, display: 'flex', alignItems: 'flex-end', fontFamily: fuente.libro, fontSize: 48, fontWeight: 600, lineHeight: 1, color: TINTA.tinta, opacity: clamp(r.linea * 3) }}>
          {r.n}
        </div>
        {r.texto && (r.escribe ?? 0) > 0.001 ? (
          <div style={{
            position: 'absolute', left: x0, top: r.y - 50, height: 50, display: 'flex', alignItems: 'flex-end', fontFamily: fuente.libro, fontStyle: 'italic',
            fontSize: 48, fontWeight: 600, lineHeight: 1, color: TINTA.rojo, whiteSpace: 'nowrap',
            clipPath: `inset(-30% ${((1 - clamp(r.escribe ?? 0)) * 100).toFixed(2)}% -30% -2%)`,
          }}>{r.texto}</div>
        ) : null}
      </div>
    ))}
    {nota && nota.k > 0.001 ? (
      <div style={{ position: 'absolute', left: x0, top: nota.y, height: 36, display: 'flex', alignItems: 'center', fontFamily: fuente.libro, fontSize: 36, fontWeight: 600, color: TINTA.tinta, opacity: 0.85 * nota.k, whiteSpace: 'nowrap' }}>
        {nota.texto}
      </div>
    ) : null}
  </div>
);
