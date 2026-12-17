import { mix, tramo } from '../../../../direction/anim';
import { TINTA } from '../../../tinta/estilo';
import { armar, Plana, Rotulo3 } from '../elenco3';
import { FONDO3 } from '../Lima';
import { MapaCorregimientos } from '../MapaCorregimientos';
import { rigDe2 } from '../personajes2/elenco';

/**
 * PARTE 2 · «En cada provincia mandaba un corregidor» (4,10–6,64 s; ronda 4) en UN plano (ronda 2 de Karma, 2026-12-16: «entre el segundo 8 y 9,5
 * hay un error… hay un vacío… la imagen del corregidor y arriba los corregimientos, sería muy chévere que se unan. No importa si el
 * corregidor sale cortado… arriba que los corregimientos salgan… todos. El corregidor puede ser una proporción de 70-30»).
 *
 * Arriba (70 %, y 0–1344): el mapa de corregimientos de la V4e con sus cinco ciudades (variante `ciudades`), con la cámara que llega a
 * ×2,35 (no a ×2,6) para que los 85 puntos queden encima del panel. Abajo (30 %, y 1344–1920): el corregidor de la V4e, grande y
 * cortado por el borde, en su panel ocre con el filo de tinta, como el plano partido del golpe.
 *
 * Tiempo: el mapa de la V4e se dibuja con su propio reloj (cuadros V3) a 1,5× desde la mitad del pulso, para que el zoom y las cinco
 * ciudades terminen antes de «un»: `fMapa = 10 + (t − desde) × 45`.
 * | Pieza | Papel | Entra | Movimiento y peso |
 * | pulso y puntos | protagonista (en CADA provincia) | «en» (a media carrera) | como en la V4e |
 * | cámara ×1 → ×2,35 | apoyo | 7,09–7,71 | pesado |
 * | «corregimientos» | apoyo | «provincia» | rótulo |
 * | Trujillo, Cuzco, Arequipa, Puno, La Paz | protagonistas (reconocerse) | 7,58–8,25, de a una | rótulos |
 * | panel del corregidor | protagonista | «un» (5,38) | sube desde el borde, pesado, 9 cuadros |
 * | «corregidor» | apoyo | «corregidor» (8,54) | rótulo |
 */
// ronda 4 (2026-12-17): «En cada provincia mandaba un corregidor.» de N5; se va con «Era» (la autoridad: P11 de la V4e)
export const MAPA_P2 = { desde: 4.1, provincia: 4.5, hasta: 6.64, un: 5.38, corregidor: 5.48 } as const;
const PANEL_Y = 1344;
const C = { x: 330, y: 1790, s: 1.6 };
const CORR = armar('corregidor', rigDe2('corregidor', 'quieto'), {}, C);

/**
 * Ronda 6 (Karma, 2026-12-17: «se puede aplanar la imagen entre cuando se dice Virreinato del Perú, fines del siglo XVII, y la
 * siguiente imagen del virreinato, cuando se muestran los corregimientos… hay una transición entre mapa 1 y mapa 2 que no debería
 * de haber»): el plano empieza en el cuadro 0. Antes, P0 de la V4e (el mapa con su cartela, que se acercaba a Lima) se cortaba en
 * «En» a este mismo mapa alejado: un salto de cámara hacia atrás. Ahora es UN mapa: entero y quieto con la cartela «Virreinato del
 * Perú · 1696» mientras se dice «Virreinato del Perú, fines del siglo diecisiete»; la cartela sale en la pausa (3,6 s) y en «En»
 * el pulso sale de Lima y la cámara se acerca, como antes. El disco de la cartela cae en su cuadro de la V4e (29), con su tic.
 */
const CARTELA_SALE = 3.6;
/** reloj de la cartela (cuadros V3): corre como en la V4e hasta justo antes de su salida (c 77), espera y sale en la pausa */
const fCartela = (t: number) => (t < CARTELA_SALE ? Math.min(t * 30, 77) : 77 + (t - CARTELA_SALE) * 30);
export const MapaCorregidor: React.FC<{ t: number }> = ({ t }) => {
  if (t >= MAPA_P2.hasta) return null;
  const fMapa = 10 + (t - MAPA_P2.desde) * 45;
  const provincia = 10 + (MAPA_P2.provincia - MAPA_P2.desde) * 45;
  const kPanel = tramo(t, MAPA_P2.un - 0.05, 9 / 30, 'pesado');
  const dy = mix(1920 - PANEL_Y + 20, 0, kPanel);
  const cab = CORR.anclas.cabeza;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={0} width={1080} height={1920} fill={TINTA.papel} />
        <MapaCorregimientos f={fMapa} debajo={0} provincia={provincia} fin={999} Rotulo={Rotulo3} zoomFin={2.35} fVirr={fCartela(t)} />
        {kPanel > 0.002 ? (
          <g transform={`translate(0 ${dy.toFixed(1)})`}>
            <defs>
              <clipPath id="p2-mapa-panel"><rect x={0} y={PANEL_Y} width={1080} height={1920 - PANEL_Y} /></clipPath>
            </defs>
            <rect x={0} y={PANEL_Y} width={1080} height={1920 - PANEL_Y} fill={FONDO3.ocre} />
            <g clipPath="url(#p2-mapa-panel)">
              <Plana id="p2-mapa-corr" fig={CORR.fig} c={C} />
            </g>
            <line x1={0} y1={PANEL_Y} x2={1080} y2={PANEL_Y} stroke={TINTA.tinta} strokeWidth={8} />
            <Rotulo3 id="p2-mapa-corr-r" texto="corregidor" x={600} y={PANEL_Y + 110} ancla={{ x: cab.x + 60, y: cab.y - 20 }}
              k={tramo(t, MAPA_P2.corregidor, 0.3, 'ligero')} />
          </g>
        ) : null}
      </svg>
    </div>
  );
};
