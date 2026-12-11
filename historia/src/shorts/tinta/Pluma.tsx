/**
 * Recursos comunes del estilo de tinta (`estilo.ts`): textura de pluma, sombra de contacto y siluetas cerradas suaves.
 * Las piezas los usan con su propio prefijo de `id` (los id de SVG son globales al documento).
 */
import { FiltroTinta } from '../../components/graficos/svg';
import { GROSOR, LUZ, PLUMA, TINTA } from './estilo';

export type Pt = [number, number];
const f2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Curva cerrada que pasa por los puntos (Catmull-Rom → Bézier). La última curva llega al primer nodo antes de la `Z`, así
 * que el cierre no deja esquina. `f` = 1 sirve con muchos nodos (≥ 20).
 */
export const cerrada = (pts: Pt[], f = 1): string => {
  const n = pts.length;
  let d = `M${f2(pts[0][0])} ${f2(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) * f) / 6, p1[1] + ((p2[1] - p0[1]) * f) / 6];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) * f) / 6, p2[1] - ((p3[1] - p1[1]) * f) / 6];
    d += `C${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p2[0])} ${f2(p2[1])}`;
  }
  return d + 'Z';
};

/** Reparte `n` puntos a igual distancia sobre el perímetro de un polígono cerrado. */
export const remuestrear = (poli: Pt[], n: number): Pt[] => {
  const seg = poli.map((p, i) => {
    const q = poli[(i + 1) % poli.length];
    return Math.hypot(q[0] - p[0], q[1] - p[1]);
  });
  const total = seg.reduce((a, b) => a + b, 0);
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    let s = (k / n) * total;
    let i = 0;
    while (s > seg[i]) { s -= seg[i]; i++; }
    const p = poli[i], q = poli[(i + 1) % poli.length], t = s / seg[i];
    out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
  }
  return out;
};

/** Punto dentro de un polígono (paridad de cruces). */
export const dentro = (pt: Pt, poli: Pt[]): boolean => {
  let c = false;
  for (let i = 0, j = poli.length - 1; i < poli.length; j = i++) {
    const [xi, yi] = poli[i], [xj, yj] = poli[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/** Distancia de un punto al borde de un polígono. */
export const alBorde = (pt: Pt, poli: Pt[]): number => {
  let m = Infinity;
  for (let i = 0; i < poli.length; i++) {
    const a = poli[i], b = poli[(i + 1) % poli.length];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / (dx * dx + dy * dy)));
    m = Math.min(m, Math.hypot(pt[0] - a[0] - t * dx, pt[1] - a[1] - t * dy));
  }
  return m;
};

/** Filtros del estilo: pluma (desplaza el borde de la tinta) y desenfoque de la sombra de contacto. */
export const DefsPluma: React.FC<{ id: string }> = ({ id }) => (
  <>
    <FiltroTinta id={`${id}-pluma`} fuerza={PLUMA.fuerza} />
    <filter id={`${id}-contacto`} x="-30%" y="-200%" width="160%" height="500%">
      <feGaussianBlur stdDeviation={LUZ.contacto.desenfoque} />
    </filter>
  </>
);

/**
 * Sombra de contacto bajo un objeto que apoya: elipse en el valor `sombra`, corrida hacia el lado contrario a la luz
 * (abajo a la derecha). `x0`–`x1` es el ancho de la base y `y` la línea de apoyo.
 */
export const SombraContacto: React.FC<{ id: string; x0: number; x1: number; y: number }> = ({ id, x0, x1, y }) => {
  const w = x1 - x0;
  const c = LUZ.contacto;
  return (
    <ellipse cx={(x0 + x1) / 2 + c.dx * w} cy={y} rx={(w * c.ancho) / 2} ry={w * c.alto}
      fill={TINTA.sombra} opacity={c.alfa} filter={`url(#${id}-contacto)`} />
  );
};

/** Muestra de los tres grosores, para la hoja de estilo. */
export const GROSORES = [
  { nombre: 'silueta', px: GROSOR.silueta, nota: '6 del lado de la luz · 10 del lado de la sombra' },
  { nombre: 'arista', px: GROSOR.arista, nota: 'bordes de cara, pliegues, interiores' },
  { nombre: 'achurado', px: GROSOR.achurado, nota: 'achurado y punteado: nunca carga la lectura' },
] as const;
