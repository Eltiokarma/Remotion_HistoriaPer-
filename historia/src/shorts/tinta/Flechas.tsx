import { TINTA } from './paleta';

/**
 * Flechas de tinta que se trazan (`direccion_v2.md` §2, «Flecha que se traza»; formas de `components/expediente/relaciones.ts`).
 * Aquí, las dos que usa el proceso y la ruta: el FLUJO (hueca: contorno ocre de 6 px y relleno de papel; lo que pasa de un
 * estado a otro) y el DESPOJO (dentada, #5a1f38: lo que se quita). Las dos se revelan con una máscara de trazo sólido que se
 * anima, el patrón queda fijo debajo y la punta va delante, puesta con la tangente en `k`. Arco: una sagita en px (+ hacia la
 * izquierda de quien recorre la flecha, con y hacia abajo); la curvatura nunca se repite igual entre dos flechas del mismo short.
 */
type Pt = { x: number; y: number };

const bez = (p0: Pt, c: Pt, p1: Pt, t: number): Pt => ({
  x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x,
  y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y,
});

/** La curva de una flecha con su tabla de largo: punto y tangente a una fracción del largo (no del parámetro). */
const curva = (p0: Pt, p1: Pt, sagita: number) => {
  const dx = p1.x - p0.x, dy = p1.y - p0.y;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  // en una cuadrática el vértice se aparta la mitad que el control
  const c = { x: (p0.x + p1.x) / 2 - nx * 2 * sagita, y: (p0.y + p1.y) / 2 - ny * 2 * sagita };
  const N = 96;
  const pts: Pt[] = [];
  const acc: number[] = [0];
  for (let i = 0; i <= N; i++) {
    pts.push(bez(p0, c, p1, i / N));
    if (i > 0) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  const largo = acc[N];
  const en = (u: number) => {
    const objetivo = Math.max(0, Math.min(1, u)) * largo;
    let i = 1;
    while (i < N && acc[i] < objetivo) i++;
    const a = pts[i - 1], b = pts[i];
    const f = (objetivo - acc[i - 1]) / Math.max(1e-6, acc[i] - acc[i - 1]);
    const p = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    return { p, ang, i };
  };
  return { d: `M${p0.x} ${p0.y} Q ${c.x} ${c.y} ${p1.x} ${p1.y}`, largo, en, pts };
};

/** Los puntos de la curva de una flecha (96 tramos): para que otra pieza (el caudal) corra sobre el mismo eje. */
export const puntosCurva = (desde: Pt, hasta: Pt, sagita = 0): Pt[] => curva(desde, hasta, sagita).pts;

type Props = {
  id: string;
  desde: Pt;
  hasta: Pt;
  /** desvío del vértice en px (+ a la izquierda de quien la recorre; bajando, + es hacia x mayor) */
  sagita?: number;
  /** trazo 0–1 */
  k: number;
  /** color del contorno (rastro: #5f666c) */
  color?: string;
  /** multiplica los grosores (dentro de un mundo con zoom: 1 / escala, para que el trazo quede de 6 px en pantalla) */
  escala?: number;
  /** tamaño del lienzo en el que se dibuja (por defecto, la pantalla 1080 × 1920; en un mundo, el del mundo) */
  lienzo?: { w: number; h: number };
};

const Punta: React.FC<{ p: Pt; ang: number; largo: number; ancho: number; relleno: string; color: string; grosor: number }> = ({ p, ang, largo, ancho, relleno, color, grosor }) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${(ang * 180) / Math.PI})`}>
    <path d={`M0 0 L ${-largo} ${-ancho / 2} L ${-largo} ${ancho / 2} Z`} fill={relleno} stroke={color} strokeWidth={grosor} strokeLinejoin="round" />
  </g>
);

/** Flujo: flecha hueca (cinta de 18 px de papel con contorno ocre de 6 px y punta hueca). `relleno` y `contorno` (px) cambian
 * la cinta y su borde: la flecha de plata de sh03 v3 va en luz con contorno de tinta de 4 px (plan_animacion.md, P6). */
export const FlechaFlujo: React.FC<Props & { anchoCinta?: number; punteada?: boolean; relleno?: string; contorno?: number }> = ({ id, desde, hasta, sagita = 0, k, color = TINTA.ocre, anchoCinta: cinta = 18, escala: e = 1, lienzo = { w: 1080, h: 1920 }, punteada = false, relleno = TINTA.papel, contorno: c0 = 6 }) => {
  if (k <= 0.01) return null;
  const cv = curva(desde, hasta, sagita);
  const anchoCinta = cinta * e;
  const contorno = c0 * e;
  const punta = { largo: 26 * e, ancho: anchoCinta + 22 * e };
  const tip = cv.en(k);
  // la cinta llega a la base de la punta
  const base = Math.max(0, k * cv.largo - punta.largo + 4);
  return (
    <svg width={lienzo.w} height={lienzo.h} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
      <defs>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={lienzo.w + 400} height={lienzo.h + 400}>
          <path d={cv.d} fill="none" stroke="#fff" strokeWidth={anchoCinta + 22 * e} strokeLinecap="butt" strokeDasharray={`${base} ${cv.largo + 10}`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        <path d={cv.d} fill="none" stroke={color} strokeWidth={anchoCinta + 2 * contorno} strokeLinecap="butt" />
        <path d={cv.d} fill="none" stroke={relleno} strokeWidth={anchoCinta} strokeLinecap="butt" />
        {/* lo que no pasó: la cinta cortada a trechos (la flecha prohibida) */}
        {punteada ? <path d={cv.d} fill="none" stroke={relleno} strokeWidth={anchoCinta + 14 * e} strokeLinecap="butt" strokeDasharray={`${10 * e} ${16 * e}`} strokeDashoffset={-14 * e} /> : null}
      </g>
      {/* el arranque cerrado: la cinta sale de un borde, no de la nada */}
      {(() => {
        const a = cv.en(0);
        return <g transform={`translate(${a.p.x} ${a.p.y}) rotate(${(a.ang * 180) / Math.PI})`}><line x1={0} x2={0} y1={-(anchoCinta + 2 * contorno) / 2} y2={(anchoCinta + 2 * contorno) / 2} stroke={color} strokeWidth={contorno} /></g>;
      })()}
      <Punta p={tip.p} ang={tip.ang} largo={punta.largo} ancho={punta.ancho} relleno={relleno} color={color} grosor={contorno} />
    </svg>
  );
};

/** Despojo: flecha dentada (diente de sierra a lo largo de la curva), #5a1f38 de 6 px, con punta llena. */
export const FlechaDespojo: React.FC<Props & { diente?: number; alto?: number }> = ({ id, desde, hasta, sagita = 0, k, color = TINTA.despojo, diente: d0 = 16, alto: a0 = 9, escala: e = 1, lienzo = { w: 1080, h: 1920 } }) => {
  if (k <= 0.01) return null;
  const cv = curva(desde, hasta, sagita);
  const diente = d0 * e, alto = a0 * e;
  const punta = { largo: 30 * e, ancho: 30 * e };
  const util = Math.max(0, cv.largo - punta.largo);
  const n = Math.max(2, Math.round(util / diente));
  const dientes: string[] = [];
  for (let i = 0; i <= n; i++) {
    const { p, ang } = cv.en((i / n) * (util / cv.largo));
    const s = i === 0 || i === n ? 0 : i % 2 ? 1 : -1;
    dientes.push(`${i ? 'L' : 'M'}${(p.x - Math.sin(ang) * alto * s).toFixed(1)} ${(p.y + Math.cos(ang) * alto * s).toFixed(1)}`);
  }
  const tip = cv.en(k);
  const base = Math.max(0, k * cv.largo - punta.largo + 2);
  return (
    <svg width={lienzo.w} height={lienzo.h} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
      <defs>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={lienzo.w + 400} height={lienzo.h + 400}>
          <path d={cv.d} fill="none" stroke="#fff" strokeWidth={alto * 2 + 22 * e} strokeLinecap="butt" strokeDasharray={`${base} ${cv.largo + 10}`} />
        </mask>
      </defs>
      <path d={dientes.join(' ')} fill="none" stroke={color} strokeWidth={6 * e} strokeLinejoin="miter" strokeLinecap="round" mask={`url(#${id}-m)`} />
      <Punta p={tip.p} ang={tip.ang} largo={punta.largo} ancho={punta.ancho} relleno={color} color={color} grosor={4 * e} />
    </svg>
  );
};
