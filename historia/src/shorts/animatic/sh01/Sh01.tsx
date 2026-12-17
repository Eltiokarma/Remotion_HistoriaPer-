/**
 * sh01 · Las barras del día del santo · ANIMATIC sin voz (V1 → base de la V2 de `FLUJO_SHORTS.md`).
 * 540 × 960 (§5.5 del flujo). Dibuja en 1080 × 1920 y lo reduce con el viewBox. Planos: `planos.tsx`; tiempos: `tiempos.ts`.
 * El rótulo de abajo (frase y plano) es de REVISIÓN: dice qué frase del guion corre, porque no hay voz. Se apaga con `guia={false}`.
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { H, W } from './comun';
import { PLANOS } from './planos';
import { aEstimado, FPS, FRASES_ESTIMADAS } from './tiempos';
import frases from '../../../../videos/shorts/ep1/sh01/frases.json';

const TEXTO: Record<number, string> = Object.fromEntries((frases as { n: number; t: string }[]).map((f) => [f.n, f.t]));

export const Sh01: React.FC<{ guia?: boolean }> = ({ guia = true }) => {
  const f = useCurrentFrame();
  const t = aEstimado(f / FPS);
  let i = 0;
  for (let j = 0; j < PLANOS.length; j++) if (PLANOS[j].desde <= t) i = j;
  const { C, id } = PLANOS[i];
  const frase = FRASES_ESTIMADAS.find((x) => t >= x.entra - 0.05 && t <= x.sale + 0.05);
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <C t={t} />
        {guia ? (
          <g>
            <rect x={0} y={H - 150} width={W} height={150} fill={TINTA.tinta} opacity={0.78} />
            <text x={24} y={H - 112} fontFamily={fuente.mono} fontSize={26} fill={TINTA.luz}>{`${id} · ${t.toFixed(1)} s${frase ? ` · frase ${frase.n}` : ''}`}</text>
            <foreignObject x={24} y={H - 100} width={W - 48} height={96}>
              <div style={{ fontFamily: fuente.libro, fontSize: 30, lineHeight: 1.15, color: TINTA.luz }}>{frase ? TEXTO[frase.n] : ''}</div>
            </foreignObject>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
