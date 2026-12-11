import { clamp } from '../../../direction/anim';
import { TINTA } from '../paleta';
import { useTrazo } from './Mundo';

/**
 * D4 · Horno en corte (guion §3.4): diagrama de tratado, no un lugar. Campana en corte (un cono hueco con su boca), cuenco y tres
 * lenguas de fuego en ocre y tinta (nunca rojo), que parpadean con una semilla fija. `k` traza la campana y el cuenco
 * (`ligero`), `fuego` lo prende y lo apaga (0–1). En coordenadas del mundo: centro de la campana (cx, cy), 260 × 220.
 */
export const HornoCorte: React.FC<{ cx: number; cy: number; cuencoY: number; fuegoY: number; k: number; fuego: number; f: number; alfa?: number }> = ({ cx, cy, cuencoY, fuegoY, k, fuego, f, alfa = 1 }) => {
  const g = useTrazo();
  if (k <= 0.001 || alfa <= 0.001) return null;
  const w = 260, h = 220;
  const top = cy - h / 2, base = cy + h / 2;
  // la campana: dos paredes gruesas en corte, con la boca abierta arriba (por donde sale el vapor)
  const campana = `M${cx - w / 2} ${base} C ${cx - w / 2 + 30} ${cy + 10}, ${cx - 46} ${top + 40}, ${cx - 18} ${top} M${cx + 18} ${top} C ${cx + 46} ${top + 40}, ${cx + w / 2 - 30} ${cy + 10}, ${cx + w / 2} ${base}`;
  const pared = `M${cx - w / 2 + 22} ${base} C ${cx - w / 2 + 50} ${cy + 16}, ${cx - 40} ${top + 50}, ${cx - 16} ${top + 16} M${cx + 16} ${top + 16} C ${cx + 40} ${top + 50}, ${cx + w / 2 - 50} ${cy + 16}, ${cx + w / 2 - 22} ${base}`;
  const cuenco = `M${cx - 96} ${cuencoY - 26} C ${cx - 90} ${cuencoY + 34}, ${cx + 90} ${cuencoY + 34}, ${cx + 96} ${cuencoY - 26}`;
  const lenguas = [-70, 0, 70].map((dx, i) => {
    const t = f * 0.5 + i * 2.1;
    const alto = (46 + 10 * Math.sin(t) + 6 * Math.sin(t * 2.3 + 1)) * fuego;
    const ladeo = 6 * Math.sin(t * 1.7 + i);
    const x = cx + dx, y = fuegoY + 40;
    return `M${x - 18} ${y} C ${x - 22} ${y - alto * 0.5}, ${x + ladeo - 6} ${y - alto * 0.8}, ${x + ladeo} ${y - alto} C ${x + ladeo + 8} ${y - alto * 0.7}, ${x + 22} ${y - alto * 0.45}, ${x + 18} ${y} Z`;
  });
  const traza = (u: number) => ({ pathLength: 1, strokeDasharray: k >= 1 ? undefined : '1 1', strokeDashoffset: k >= 1 ? undefined : 1 - clamp(k * 1.25 - u) });
  return (
    <g opacity={alfa} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={campana} stroke={TINTA.tinta} strokeWidth={g(6)} {...traza(0)} />
      <path d={pared} stroke={TINTA.tinta} strokeWidth={g(2)} {...traza(0.1)} />
      {/* rayado de corte entre las dos paredes (tratado): seis rayas cortas */}
      {[0.2, 0.35, 0.5, 0.65, 0.8].map((u, i) => {
        const y = top + 30 + u * (h - 40);
        const dx = 18 + u * (w / 2 - 30);
        return <g key={i}>
          <line x1={cx - dx - 4} y1={y} x2={cx - dx + 10} y2={y - 10} stroke={TINTA.tinta} strokeWidth={g(2)} opacity={clamp(k * 2 - 1)} />
          <line x1={cx + dx + 4} y1={y} x2={cx + dx - 10} y2={y - 10} stroke={TINTA.tinta} strokeWidth={g(2)} opacity={clamp(k * 2 - 1)} />
        </g>;
      })}
      <path d={cuenco} stroke={TINTA.tinta} strokeWidth={g(6)} {...traza(0.2)} />
      <line x1={cx - 140} y1={cuencoY + 36} x2={cx + 140} y2={cuencoY + 36} stroke={TINTA.tinta} strokeWidth={g(4)} {...traza(0.25)} />
      {fuego > 0.01 ? lenguas.map((d, i) => (
        <g key={i}>
          <path d={d} fill={TINTA.ocre} fillOpacity={0.35} stroke={TINTA.ocre} strokeWidth={g(6)} />
          <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={g(2)} transform={`translate(${cx + [-70, 0, 70][i]} ${fuegoY + 40}) scale(0.55) translate(${-(cx + [-70, 0, 70][i])} ${-(fuegoY + 40)})`} />
        </g>
      )) : null}
    </g>
  );
};
