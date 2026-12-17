import { useVideoConfig } from 'remotion';
import { Sfx } from '../../../../components/audio/Sfx';
import { asienta, tramo } from '../../../../direction/anim';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { claveTipo } from '../personajes2/Rotulo2';
import { FINAL_P2 } from './FinalSh03';

/**
 * EPÍLOGO DE LA PARTE 2 · el 1812 en su propia etiqueta (ronda 5 de Karma, 2026-12-17: «No pongas en la misma etiqueta la fecha de
 * inicio de venta de los corregimientos y la fecha donde acaba, 1812. Ponlo en otra parte del video. En otra etiqueta nueva, aparte,
 * diferente, que complemente, que haga peso, que se vea bien»). Fuente: la venta de cargos «sería abolida solo en 1812» (Quiroz, p. 72).
 *
 * - Rima con R2 («Desde 1678»): el mismo encuadre de la vara y su pomo, y de él cuelga una etiqueta; así la venta queda con su
 *   principio y su fin. La etiqueta es otra: invertida (tinta con letra de papel), más grande, y el año a 104 px en la negrita de las
 *   cifras: es lo último que se lee.
 * - Va después del sello IMPUNE (corte duro 1,3 s después): la impunidad no terminó con ellos. Sin voz; la música del tema sigue.
 * - La etiqueta cae con peso (`tenso`, 0,4 s), golpea el cordón y se balancea hasta quedar quieta. Composición C (asimetría): la
 *   vara en el tercio izquierdo, la masa de la etiqueta hacia el derecho; las dos líneas alineadas a la izquierda en x local 70.
 */
export const EPI = { corte: FINAL_P2.sello + 1.3, sigue: FINAL_P2.sello + 4.85 } as const;
// ronda 10 (Karma: «ponle bibliografía de Quiroz igual que la de Ulloa… y al final un cartel de "síguenos para más"»):
// - la cita va en la misma placa de papel y en el mismo lugar que la de Ulloa del plano anterior (borde derecho en 1048), con la
//   página del 1812 (p. 72, «sería abolida solo en 1812»); entra cuando la etiqueta se asienta;
// - el cartel entra 2,9 s después de que la etiqueta toca (tiempo de leerla), en tinta como la etiqueta, con el mismo borde derecho
//   que la placa, encima de ella; la placa se queda hasta el final (57 caracteres: 3,4 s de lectura a 17 por segundo).

/** el pomo baja respecto de R2 para que la etiqueta quede en el centro óptico (y ≈ 1000), no en el tercio de arriba */
const POMO = { x: 200, y: 620 };
const LARGO = 330;
const ETQ = { w: 720, h: 300 };

export const Epilogo1812: React.FC<{ t: number }> = ({ t }) => {
  const { fps } = useVideoConfig();
  if (t < EPI.corte) return null;
  const caer = EPI.corte + 0.25;
  const kCae = tramo(t, caer, 0.4, 'tenso');
  const toca = caer + 0.4;
  const giro = asienta(t, toca, 9, 6.5, 2.6);
  const a = ((90 - giro) * Math.PI) / 180;
  const ojal = { x: POMO.x + 18 + LARGO * Math.cos(a), y: POMO.y + 30 + LARGO * Math.sin(a) - (1 - kCae) * 1300 };
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
        {/* la vara y su pomo, como en R2 */}
        <line x1={POMO.x} y1={POMO.y + 30} x2={POMO.x - 30} y2={2000} stroke={TINTA.tinta} strokeWidth={46} strokeLinecap="round" />
        <circle cx={POMO.x} cy={POMO.y} r={44} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={8} />
        {/* el cordón aparece al final de la caída (antes colgaría del cielo) */}
        {kCae > 0.7 ? <line x1={POMO.x + 18} y1={POMO.y + 30} x2={ojal.x} y2={ojal.y} stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" /> : null}
        <g transform={`translate(${ojal.x.toFixed(1)} ${ojal.y.toFixed(1)}) rotate(${(10 + giro).toFixed(2)})`}>
          {/* sombra de la etiqueta sobre el fondo (la luz viene de arriba a la izquierda) */}
          <path d={`M58 ${-ETQ.h / 2 + 22}H${58 + ETQ.w}V${ETQ.h / 2 + 22}H58L18 ${ETQ.h / 2 - 22}V${-ETQ.h / 2 + 58}Z`} fill={TINTA.tinta} opacity={0.18} />
          <path d={`M40 ${-ETQ.h / 2}H${40 + ETQ.w}V${ETQ.h / 2}H40L0 ${ETQ.h / 2 - 40}V${-ETQ.h / 2 + 40}Z`} fill={TINTA.tinta}
            stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
          {/* filete de papel por dentro: la marca de las etiquetas del cargo, invertida */}
          <path d={`M54 ${-ETQ.h / 2 + 16}H${26 + ETQ.w}V${ETQ.h / 2 - 16}H54`} fill="none" stroke={TINTA.luz} strokeWidth={3} opacity={0.55} />
          <circle cx={24} cy={0} r={12} fill={FONDO3.ocre} stroke={TINTA.luz} strokeWidth={3} />
          <text x={70} y={-38} fontFamily={fuente.maquina} fontSize={54} fill={TINTA.luz}>se siguió vendiendo</text>
          <text x={70} y={96} fontFamily={fuente.maquina} fontSize={104} fill={TINTA.luz}>
            hasta <tspan {...claveTipo(true)}>1812</tspan>
          </text>
        </g>
        {/* cita de Quiroz: placa de papel como la de Ulloa */}
        <g fontFamily={fuente.maquina} fontSize={32} fill={TINTA.tinta} textAnchor="end"
          opacity={tramo(t, toca + 0.3, 0.4, 'natural')}>
          <rect x={376} y={1774} width={672} height={100} rx={6} fill={TINTA.luz} opacity={0.92} stroke={TINTA.tinta} strokeWidth={2} />
          <text x={1024} y={1810}>Quiroz, Historia de la corrupción</text>
          <text x={1024} y={1856}>en el Perú (2013), p. 72</text>
        </g>
        {/* síguenos para más */}
        {t >= EPI.sigue ? (
          <g opacity={tramo(t, EPI.sigue, 0.3, 'natural')} transform={`translate(0 ${(40 * (1 - tramo(t, EPI.sigue, 0.45, 'pesado'))).toFixed(1)})`}>
            <rect x={218} y={1580} width={830} height={170} rx={10} fill={TINTA.tinta} />
            <rect x={232} y={1594} width={802} height={142} rx={6} fill="none" stroke={TINTA.luz} strokeWidth={3} opacity={0.55} />
            <text x={633} y={1690} textAnchor="middle" fontFamily={fuente.maquina} fontSize={64} fill={TINTA.luz}>síguenos para más</text>
          </g>
        ) : null}
      </svg>
      <Sfx nombre="higgsfield/35-clic-madera-a" en={EPI.sigue + 0.25} fps={fps} volumen={0.1} />
      <Sfx nombre="higgsfield/35-clic-madera-c" en={toca - 0.02} fps={fps} volumen={0.1} />
      <Sfx nombre="golpe" en={toca} fps={fps} volumen={0.05} dura={0.6} />
    </div>
  );
};
