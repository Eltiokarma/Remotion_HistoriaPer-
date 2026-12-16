import { clamp, mix } from '../../../direction/anim';
import { TINTA } from '../paleta';
import { useTrazo } from './Mundo';

/**
 * Objetos de tinta del mundo (guion §3.4): el almacén del rey con su corona, el fardo, la caseta (punteada: no pasó), el paño
 * que exprime la pella, el sello vacío y el disco de un lugar. Todo en coordenadas del mundo, tinta de 6 px en pantalla.
 */
const traza = (k: number) => ({ pathLength: 1, strokeDasharray: k >= 1 ? undefined : '1 1', strokeDashoffset: k >= 1 ? undefined : 1 - k });

/** Almacén: caja x0–x1, y0–y1 con una corona de tres puntas de 60 × 40. Se traza con `k`. */
export const Almacen: React.FC<{ x0: number; x1: number; y0: number; y1: number; corona: { x: number; y: number }; k: number; alfa?: number; punteado?: boolean }> = ({ x0, x1, y0, y1, corona, k, alfa = 1, punteado }) => {
  const g = useTrazo();
  if (k <= 0.001) return null;
  const c = corona;
  const d = `M${c.x - 30} ${c.y + 20} L${c.x - 30} ${c.y - 12} L${c.x - 15} ${c.y + 2} L${c.x} ${c.y - 20} L${c.x + 15} ${c.y + 2} L${c.x + 30} ${c.y - 12} L${c.x + 30} ${c.y + 20} Z`;
  const linea = punteado ? { strokeDasharray: `${g(6)} ${g(12)}`, stroke: TINTA.apagado } : { ...traza(k), stroke: TINTA.tinta };
  return (
    <g opacity={alfa} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={TINTA.papel} strokeWidth={g(6)} {...linea} />
      {/* puerta y techo: es un depósito, no una casa */}
      <path d={`M${(x0 + x1) / 2 + 30} ${y1} L${(x0 + x1) / 2 + 30} ${y1 - 70} L${(x0 + x1) / 2 + 80} ${y1 - 70} L${(x0 + x1) / 2 + 80} ${y1}`} strokeWidth={g(4)} {...linea} />
      <path d={d} fill={TINTA.papelOscuro} strokeWidth={g(4)} {...linea} opacity={clamp(k * 2 - 1)} />
    </g>
  );
};

/** Disco de un lugar (fundición, refinación, Lima): r, vacío (punteado o anillo) o lleno de tinta con `llena`. */
export const Disco: React.FC<{ x: number; y: number; r: number; llena: number; punteado?: boolean; alfa?: number }> = ({ x, y, r, llena, punteado, alfa = 1 }) => {
  const g = useTrazo();
  return (
    <g opacity={alfa}>
      <circle cx={x} cy={y} r={r} fill={TINTA.papel} stroke={punteado ? TINTA.apagado : TINTA.tinta} strokeWidth={g(punteado ? 4 : 5)} strokeDasharray={punteado ? `${g(4)} ${g(7)}` : undefined} />
      {llena > 0 ? <circle cx={x} cy={y} r={r * llena} fill={TINTA.tinta} /> : null}
    </g>
  );
};

/** Sello vacío: círculo punteado #7a705c (lo que no pasó, mudo). */
export const SelloVacio: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => {
  const g = useTrazo();
  if (k <= 0.001) return null;
  return <circle cx={x} cy={y} r={r * mix(0.85, 1, k)} fill="none" stroke={TINTA.apagado} strokeWidth={g(4)} strokeDasharray={`${g(5)} ${g(8)}`} opacity={k} />;
};

/** Fardo: rectángulo redondeado 200 × 150 con dos cuerdas. */
export const Fardo: React.FC<{ x: number; y: number; alfa?: number; escala?: number }> = ({ x, y, alfa = 1, escala = 1 }) => {
  const g = useTrazo();
  const w = 200 * escala, h = 150 * escala;
  return (
    <g opacity={alfa} transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
      <ellipse cx={4} cy={h / 2 + 4} rx={w * 0.5} ry={10} fill={TINTA.sombra} stroke="none" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34 * escala} fill={TINTA.papelOscuro} stroke={TINTA.tinta} strokeWidth={g(6)} />
      {[-0.22, 0.22].map((u) => <path key={u} d={`M${u * w} ${-h / 2 + 2} C ${u * w + 8} ${-h / 6}, ${u * w - 8} ${h / 6}, ${u * w} ${h / 2 - 2}`} stroke={TINTA.tinta} strokeWidth={g(4)} />)}
      <path d={`M${-w / 2 + 4} ${-4} C ${-w / 4} 6, ${w / 4} -10, ${w / 2 - 4} 2`} stroke={TINTA.tinta} strokeWidth={g(3)} />
    </g>
  );
};

/** Caseta: marco de 80 × 180 punteado (no pasó: el fardo la cruza sin detenerse). */
export const Caseta: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const g = useTrazo();
  if (k <= 0.001) return null;
  return (
    <g opacity={k} fill="none" stroke={TINTA.apagado} strokeWidth={g(4)} strokeDasharray={`${g(6)} ${g(10)}`} strokeLinecap="round">
      <path d={`M${x - 40} ${y + 90} L${x - 40} ${y - 70} L${x} ${y - 100} L${x + 40} ${y - 70} L${x + 40} ${y + 90}`} />
      <line x1={x - 60} y1={y + 90} x2={x + 60} y2={y + 90} />
    </g>
  );
};

/**
 * Paño (D11 / P3): un lienzo de papel con tres pliegues en tinta que envuelve la pella (`envuelve` 0–1) y la exprime con
 * `exprime` 0–1 (sx 1,11 · sy 0,9: área constante); `alfa` para salir.
 */
export const Pano: React.FC<{ x: number; y: number; r: number; envuelve: number; exprime: number; alfa?: number }> = ({ x, y, r, envuelve, exprime, alfa = 1 }) => {
  const g = useTrazo();
  if (envuelve <= 0.001 || alfa <= 0.001) return null;
  const sx = mix(1, 1.11, exprime), sy = 1 / sx;
  const w = r * 2.6, h = r * 2.2;
  const abre = mix(w * 0.9, 0, envuelve);
  return (
    <g opacity={alfa} transform={`translate(${x} ${y}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`}>
      <path d={`M${-w / 2 - abre} ${-h / 2} C ${-w / 4} ${-h / 2 - 14}, ${w / 4} ${-h / 2 + 10}, ${w / 2 + abre} ${-h / 2} L${w / 2 + abre * 0.6} ${h / 2} C ${w / 4} ${h / 2 + 12}, ${-w / 4} ${h / 2 - 8}, ${-w / 2 - abre * 0.6} ${h / 2} Z`}
        fill={TINTA.papelOscuro} stroke={TINTA.tinta} strokeWidth={g(6)} strokeLinejoin="round" />
      {[-0.3, 0, 0.3].map((u) => <path key={u} d={`M${u * w - 6} ${-h / 2 + 8} C ${u * w + 10} ${-h / 6}, ${u * w - 10} ${h / 6}, ${u * w + 4} ${h / 2 - 8}`} fill="none" stroke={TINTA.tinta} strokeWidth={g(3)} strokeLinecap="round" />)}
    </g>
  );
};
