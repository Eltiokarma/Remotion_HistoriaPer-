/**
 * sh01 · Las barras del día del santo · ANIMATIC sin voz (V1 → base de la V2 de `FLUJO_SHORTS.md`).
 * 540 × 960 (§5.5 del flujo). Dibuja en 1080 × 1920 y lo reduce con el viewBox. Planos: `planos.tsx`; tiempos: `tiempos.ts`.
 * V1b: estilo «pulido» de sh03 (VarianteSh03) y grano. El rótulo de abajo (frase y plano) es de REVISIÓN: dice qué frase del guion corre, porque no hay voz. Se apaga con `guia={false}`.
 */
import { AbsoluteFill, Img, useCurrentFrame } from 'remotion';
import { textura } from '../../../estilo/recursos';
import { VARIANTE_V4E, VarianteSh03 } from '../sh03v3/variante';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { H, W } from './comun';
import { PLANOS } from './planos';
import { aEstimado, CARTEL_S, DURACION_S, FPS, FRASES_ESTIMADAS, SELLO_S } from './tiempos';
import { KitSh01 } from './KitSh01';
import { SonidoSh01 } from './SonidoSh01';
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
      <VarianteSh03.Provider value={{ ...VARIANTE_V4E, sinPueblo: true, pulido: true }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <C t={t} />
      </svg>
      </VarianteSh03.Provider>
      {/* el grano del papel, fijo, como en sh03 */}
      <Img src={textura.grano(0)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.06, mixBlendMode: 'multiply' }} />
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <KitSh01 s={f / FPS} sello={SELLO_S} fin={DURACION_S} cartel={CARTEL_S} />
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
      <SonidoSh01 />
    </AbsoluteFill>
  );
};
