/**
 * La plata piña en tinta, con el acabado de la hoja de estilo (`../estilo.ts`): silueta de grosor variable, tres valores
 * (luz arriba a la izquierda), achurado de contorno cruzado en la cara que gira, achurado diagonal en la sombra, punteado de
 * esponja, poros con su labio de luz y sombra de contacto.
 *
 * La silueta copia la de la lámina de R2 (`compartido/imagenes/expediente/escenarios/mineria/pina-esponjosa.png`): un cono
 * de punta redonda, más ancho abajo, con bultos en escalones. Todo sale de `semilla`: el mismo dibujo en cada cuadro.
 */
import { useMemo } from 'react';
import { azar } from '../../../direction/azar';
import { GROSOR, TINTA } from '../estilo';
import { alBorde, cerrada, DefsPluma, dentro, remuestrear, SombraContacto, type Pt } from '../Pluma';

/** Caja de dibujo propia: la piña ocupa 0–460 en x y 0–500 en y; lo demás es aire para la sombra de contacto. */
const W = 460;
const H = 500;
const VB = { w: 520, h: 560, x: -30, y: -24 };

/** Contorno base, normalizado (horario desde la punta). Proporciones medidas a ojo sobre la lámina (396 × 433). */
const BASE: Pt[] = [
  [0.5, 0.015], [0.585, 0.05], [0.64, 0.14], [0.7, 0.26], [0.77, 0.39], [0.84, 0.52], [0.91, 0.66], [0.965, 0.79],
  [0.99, 0.89], [0.94, 0.968], [0.72, 0.995], [0.5, 1.0], [0.28, 0.995], [0.06, 0.968], [0.01, 0.89], [0.035, 0.79],
  [0.09, 0.66], [0.16, 0.52], [0.23, 0.39], [0.3, 0.26], [0.36, 0.14], [0.415, 0.05],
];

type Geo = { d: string; poli: Pt[]; poros: { x: number; y: number; r: number }[]; puntos: { x: number; y: number; r: number; a: number; c: number }[] };

const construir = (semilla: number): Geo => {
  const r = azar(semilla);
  const base = remuestrear(BASE.map(([x, y]) => [x * W, y * H] as Pt), 64);
  const cx = W / 2, cy = H * 0.62;
  // bultos: ruido por nodo suavizado con sus vecinos (escalones, no dientes)
  const crudo = base.map(() => r.rango(-1, 1));
  const n = crudo.length;
  const suave = crudo.map((_, i) => (crudo[(i - 2 + n) % n] + 2 * crudo[(i - 1 + n) % n] + 3 * crudo[i] + 2 * crudo[(i + 1) % n] + crudo[(i + 2) % n]) / 9);
  const poli: Pt[] = base.map(([x, y], i) => {
    const nx = x - cx, ny = y - cy, l = Math.hypot(nx, ny) || 1;
    const a = W * 0.11 * suave[i] * (y < H * 0.97 ? 1 : 0.3); // la base apoya: casi sin bultos
    return [x + (nx / l) * a, y + (ny / l) * a];
  });
  // poros: tamaños de cola larga (Pareto), lejos del borde y entre sí
  const poros: Geo['poros'] = [];
  for (let k = 0; k < 600 && poros.length < 30; k++) {
    const p: Pt = [r.rango(0.08, 0.92) * W, r.rango(0.1, 0.95) * H];
    const rad = Math.min(17, 4.5 / Math.pow(1 - r.n(), 1 / 1.6));
    if (!dentro(p, poli) || alBorde(p, poli) < rad + 14) continue;
    if (poros.some((q) => Math.hypot(q.x - p[0], q.y - p[1]) < q.r + rad + 16)) continue;
    poros.push({ x: p[0], y: p[1], r: rad });
  }
  // punteado: denso en la sombra, ralo en la luz (distancia al punto más iluminado)
  const foco: Pt = [W * 0.32, H * 0.36];
  const puntos: Geo['puntos'] = [];
  for (let k = 0; k < 5200; k++) {
    const p: Pt = [r.rango(0, W), r.rango(0, H)];
    if (!dentro(p, poli) || alBorde(p, poli) < 5) continue;
    const dist = Math.hypot(p[0] - foco[0], p[1] - foco[1]) / (W * 0.75);
    const prob = 0.16 + 0.6 * Math.max(0, Math.min(1, (dist - 0.25) / 0.6));
    if (r.n() > prob) continue;
    puntos.push({ x: p[0], y: p[1], r: r.rango(3.5, 7), a: r.rango(0, Math.PI * 2), c: r.rango(-1, 1) });
  }
  return { d: cerrada(poli), poli, poros, puntos };
};

/** Copia de la silueta corrida hacia la luz y achicada: lo que deja ver de la de abajo es la cara que gira. */
const hacia = (dx: number, dy: number, s: number) =>
  `translate(${dx * W} ${dy * H}) translate(${W / 2} ${H * 0.6}) scale(${s}) translate(${-W / 2} ${-H * 0.6})`;
const T_MEDIO = hacia(-0.06, -0.035, 0.98);
const T_LUZ = hacia(-0.15, -0.08, 0.86);

export const PinaTinta: React.FC<{
  id: string;
  /** ancho en pantalla (la altura sale de la proporción) */
  ancho: number;
  semilla?: number;
  /** sin achurado, punteado ni poros: la prueba «sin detalle» de la hoja de jerarquía */
  sinDetalle?: boolean;
}> = ({ id, ancho, semilla = 61, sinDetalle = false }) => {
  const g = useMemo(() => construir(semilla), [semilla]);
  const alto = (ancho * VB.h) / VB.w;
  const arcos = Array.from({ length: 40 }, (_, i) => {
    const y = H * 0.02 + i * 12.5;
    return `M-10 ${y}Q${W / 2} ${y + W * 0.16} ${W + 10} ${y}`;
  }).join('');
  const diagonales = Array.from({ length: 70 }, (_, i) => {
    const x = -H + i * 13;
    return `M${x} ${H + 10}L${x + H + 20} -10`;
  }).join('');
  return (
    <svg width={ancho} height={alto} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} role="img" aria-label="plata piña">
      <defs>
        <DefsPluma id={id} />
        {/* el paso entre valores se funde como una aguada: de lejos son tres valores, de cerca no hay escalón */}
        <filter id={`${id}-aguada`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter>
        <clipPath id={`${id}-sil`}><path d={g.d} /></clipPath>
        {/* lo que no es luz: donde va el achurado de contorno cruzado */}
        <mask id={`${id}-noluz`} maskUnits="userSpaceOnUse" x={VB.x} y={VB.y} width={VB.w} height={VB.h}>
          <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="#fff" />
          <path d={g.d} transform={T_LUZ} fill="#000" />
        </mask>
        {/* la sombra propia: donde se cruza el segundo achurado */}
        <mask id={`${id}-sombra`} maskUnits="userSpaceOnUse" x={VB.x} y={VB.y} width={VB.w} height={VB.h}>
          <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill="#fff" />
          <path d={g.d} transform={T_MEDIO} fill="#000" />
        </mask>
        {/* el contorno engorda del lado de la sombra */}
        <linearGradient id={`${id}-lado`} gradientUnits="userSpaceOnUse" x1={W * 0.25} y1={H * 0.15} x2={W * 0.85} y2={H * 0.95}>
          <stop offset="0.35" stopColor="#000" />
          <stop offset="0.75" stopColor="#fff" />
        </linearGradient>
        <mask id={`${id}-ladoSombra`} maskUnits="userSpaceOnUse" x={VB.x} y={VB.y} width={VB.w} height={VB.h}>
          <rect x={VB.x} y={VB.y} width={VB.w} height={VB.h} fill={`url(#${id}-lado)`} />
        </mask>
      </defs>

      <SombraContacto id={id} x0={W * 0.04} x1={W * 0.96} y={H * 0.99} />

      {/* tres valores: sombra → medio → luz, recortados a la silueta */}
      <g clipPath={`url(#${id}-sil)`}>
        <rect x={0} y={0} width={W} height={H} fill={TINTA.sombra} />
        <g filter={`url(#${id}-aguada)`}>
          <path d={g.d} transform={T_MEDIO} fill={TINTA.medio} />
          <path d={g.d} transform={T_LUZ} fill={TINTA.luz} />
        </g>
      </g>

      <g filter={`url(#${id}-pluma)`}>
        {!sinDetalle && (
          <g clipPath={`url(#${id}-sil)`} fill="none" stroke={TINTA.tinta} strokeWidth={GROSOR.achurado} strokeLinecap="round">
            <path d={arcos} mask={`url(#${id}-noluz)`} opacity={0.5} />
            <path d={diagonales} mask={`url(#${id}-sombra)`} opacity={0.55} />
            {/* textura de esponja: gusanillos cortos (vermiculado), como el grabado de la lámina */}
            <path d={g.puntos.map((p) => {
              const ux = Math.cos(p.a) * p.r, uy = Math.sin(p.a) * p.r, nx = -uy * p.c, ny = ux * p.c;
              return `M${(p.x - ux).toFixed(1)} ${(p.y - uy).toFixed(1)}Q${(p.x - ux / 2 + nx).toFixed(1)} ${(p.y - uy / 2 + ny).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}T${(p.x + ux).toFixed(1)} ${(p.y + uy).toFixed(1)}`;
            }).join('')} strokeWidth={2} opacity={0.42} />
            {g.poros.map((p, i) => (
              <g key={`p${i}`}>
                {/* hueco: pared de arriba a la izquierda en sombra, la de abajo a la derecha recibe luz */}
                <ellipse cx={p.x} cy={p.y} rx={p.r} ry={p.r * 0.78} fill={p.r < 8 ? TINTA.sombra : TINTA.tinta} stroke="none" />
                <ellipse cx={p.x + p.r * 0.32} cy={p.y + p.r * 0.26} rx={p.r * 0.55} ry={p.r * 0.42} fill={TINTA.sombra} stroke="none" />
                <path d={`M${p.x + p.r * 0.95} ${p.y + p.r * 0.1}A${p.r * 1.1} ${p.r * 0.9} 0 0 1 ${p.x - p.r * 0.2} ${p.y + p.r * 0.95}`}
                  stroke={TINTA.luz} strokeWidth={GROSOR.achurado} opacity={0.9} />
              </g>
            ))}
          </g>
        )}
        {/* silueta: fina del lado de la luz, gruesa del lado de la sombra */}
        <path d={g.d} fill="none" stroke={TINTA.tinta} strokeWidth={GROSOR.siluetaLuz} strokeLinejoin="round" />
        <path d={g.d} fill="none" stroke={TINTA.tinta} strokeWidth={GROSOR.siluetaSombra * 2 - GROSOR.siluetaLuz}
          strokeLinejoin="round" mask={`url(#${id}-ladoSombra)`} clipPath={`url(#${id}-sil)`} />
      </g>
    </svg>
  );
};
