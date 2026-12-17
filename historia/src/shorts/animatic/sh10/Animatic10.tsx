/**
 * sh10 · V3 · ANIMATIC SIN VOZ (orden de Karma, 2026-12-17: nada de audio). Corta entre los planos de `Planos10.tsx` en el segundo
 * en que la voz ESTIMADA los pide (`t10.ts` ← `tiempos10.json`). Como no hay voz, abajo va el texto de la frase que sonaría, en una
 * banda de revisión que se apaga con `guion: false`; arriba, a la derecha, el número de plano y de frase para anotar.
 * Lienzo 1080 × 1920 escalado a 540 × 960 (como sh03).
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { PLANOS10 } from './Planos10';
import { FPS, fraseEn, TIEMPOS } from './t10';

export const planoEn = (t: number) => {
  let i = 0;
  while (i + 1 < PLANOS10.length && PLANOS10[i + 1].desde <= t) i++;
  return PLANOS10[i];
};

/** parte el texto en renglones de hasta `n` caracteres */
const renglones = (s: string, n: number) => {
  const out: string[] = [];
  let l = '';
  for (const w of s.split(' ')) {
    if ((l + ' ' + w).trim().length > n) { out.push(l.trim()); l = w; } else l += ' ' + w;
  }
  if (l.trim()) out.push(l.trim());
  return out;
};

export const Animatic10: React.FC<{ guion?: boolean }> = ({ guion = true }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const plano = planoEn(t);
  const fr = fraseEn(t);
  const lineas = fr && guion ? renglones(fr.texto, 38) : [];
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <plano.C t={t} />
        {guion ? (
          <g>
            <rect x={0} y={1600} width={1080} height={320} fill={TINTA.tinta} opacity={0.82} />
            {lineas.map((l, i) => (
              <text key={i} x={540} y={1672 + i * 56} textAnchor="middle" fontFamily={fuente.maquina} fontSize={42} fill={TINTA.luz}>{l}</text>
            ))}
            <text x={1050} y={1900} textAnchor="end" fontFamily={fuente.mono} fontSize={26} fill={TINTA.medio}>
              {`${plano.id} · ${fr?.id ?? '—'} · ${t.toFixed(1)} s · voz estimada (${TIEMPOS.origen.slice(0, 8)})`}
            </text>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
