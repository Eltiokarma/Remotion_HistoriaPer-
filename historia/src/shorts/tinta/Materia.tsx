import { azar, semillaDe } from '../../direction/azar';
import { clamp, mix } from '../../direction/anim';
import { TINTA } from './paleta';

/**
 * La gota de azogue sobre papel (`direccion_v2.md` §2, «Gota»): el mercurio no moja y se queda redondo. Relleno #5f666c con
 * brillo #c9cfd3, contorno #2a2f33 de 4 px que se deforma con el cuerpo y sombra marrón al 25 %. La física la decide quien la
 * usa: aquí llegan la escala (`sx · sy = 1` al aplastarse, desde la base) y la opacidad del cruce gota → cuenco.
 */
export const GotaTinta: React.FC<{ id: string; x: number; y: number; cuerpo?: number; sx?: number; sy?: number; alfa?: number; sombra?: number }> = ({
  id, x, y, cuerpo = 48, sx = 1, sy = 1, alfa: a = 1, sombra = 1,
}) => {
  if (a <= 0.001) return null;
  const r = cuerpo / 2;
  return (
    <svg width={cuerpo * 3} height={cuerpo * 3} viewBox={`${-cuerpo * 1.5} ${-cuerpo * 1.5} ${cuerpo * 3} ${cuerpo * 3}`}
      style={{ position: 'absolute', left: x - cuerpo * 1.5, top: y - cuerpo * 1.5, overflow: 'visible', opacity: a }}>
      <defs>
        <radialGradient id={`${id}-g`} cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor="#eef1f2" />
          <stop offset="0.22" stopColor={TINTA.mercurioBrillo} />
          <stop offset="0.62" stopColor={TINTA.mercurio} />
          <stop offset="1" stopColor="#3b4146" />
        </radialGradient>
      </defs>
      <ellipse cx={3} cy={r + 3} rx={r * sx * 0.95} ry={r * 0.22} fill={TINTA.sombra} opacity={sombra} />
      {/* se deforma desde la base (el punto de contacto) */}
      <g transform={`translate(0 ${r}) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(0 ${-r})`}>
        <ellipse cx={0} cy={0} rx={r} ry={r * 0.97} fill={`url(#${id}-g)`} stroke={TINTA.mercurioContorno} strokeWidth={4} vectorEffect="non-scaling-stroke" />
        <ellipse cx={-r * 0.34} cy={-r * 0.42} rx={r * 0.2} ry={r * 0.12} fill="#ffffff" opacity={0.9} />
      </g>
    </svg>
  );
};

/**
 * Vapor: dos volutas que suben del nodo (`direccion_v2.md` §2, «Vapor»): trazos con desenfoque y puntos de control movidos con
 * ruido de semilla fija; una sola subida, con salida por opacidad. `sube` 0–1 es la altura alcanzada (primer tramo hasta 0,5;
 * el segundo, hasta 1), `t` en segundos solo mece los puntos.
 */
export const Volutas: React.FC<{ id: string; x: number; y: number; ancho: number; alto: number; sube: number; alfa: number; t: number }> = ({ id, x, y, ancho, alto, sube, alfa: a, t }) => {
  if (a <= 0.001 || sube <= 0.001) return null;
  const rutas = [0, 1].map((j) => {
    const az = azar(semillaDe(`${id}-${j}`));
    const fases = [0, 1, 2, 3].map(() => az.rango(0, Math.PI * 2));
    const x0 = j ? ancho * 0.55 : ancho * 0.1;
    const h = alto * (j ? 0.85 : 1) * sube;
    const ondea = (i: number) => Math.sin(t * 1.3 + fases[i]) * 10;
    const p = [
      [x0, 0],
      [x0 + ancho * 0.25 + ondea(0), -h * 0.3],
      [x0 - ancho * 0.05 + ondea(1), -h * 0.6],
      [x0 + ancho * 0.35 + ondea(2), -h],
    ];
    return `M${p[0][0]} ${p[0][1]} C ${p[1][0]} ${p[1][1]}, ${p[2][0]} ${p[2][1]}, ${p[3][0]} ${p[3][1]}`;
  });
  return (
    <svg width={ancho + 80} height={alto + 80} viewBox={`-40 ${-alto - 40} ${ancho + 80} ${alto + 80}`} style={{ position: 'absolute', left: x - 40, top: y - alto - 40, overflow: 'visible', opacity: a }}>
      <defs>
        <filter id={`${id}-b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={7} /></filter>
        <linearGradient id={`${id}-l`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={TINTA.mercurio} stopOpacity={0.9} />
          <stop offset="1" stopColor={TINTA.mercurio} stopOpacity={0} />
        </linearGradient>
      </defs>
      {rutas.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={`url(#${id}-l)`} strokeWidth={30} strokeLinecap="round" filter={`url(#${id}-b)`} />
          <path d={d} fill="none" stroke={`url(#${id}-l)`} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

/**
 * Sello pequeño de tinta (la barra quintada). Cae hacia la cámara: no se deforma; se pasa apenas de tamaño y vuelve
 * (CLAUDE §4). `k` 0–1 en `micro`; las tres marcas son las de los punzones, sin texto inventado.
 */
export const SelloTinta: React.FC<{ x: number; y: number; k: number; r?: number; color?: string }> = ({ x, y, k, r = 26, color = TINTA.tinta }) => {
  if (k <= 0.001) return null;
  const s = k < 1 ? mix(1.35, 0.96, k) : 1;
  const a = clamp(k * 1.6);
  return (
    <svg width={r * 4} height={r * 4} viewBox={`${-r * 2} ${-r * 2} ${r * 4} ${r * 4}`} style={{ position: 'absolute', left: x - r * 2, top: y - r * 2, opacity: a }}>
      <g transform={`scale(${s})`} fill="none" stroke={color}>
        <circle r={r} strokeWidth={5} />
        <circle r={r - 8} strokeWidth={2} />
        {[-9, 0, 9].map((dx) => <circle key={dx} cx={dx} cy={0} r={3} fill={color} stroke="none" />)}
      </g>
    </svg>
  );
};
