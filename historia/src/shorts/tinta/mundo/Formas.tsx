import { clamp } from '../../../direction/anim';
import { TINTA } from '../paleta';
import type { Pt } from './camara';
import { useTrazo } from './Mundo';

/**
 * D1 · D7 · D11: formas sacadas del alfa de los grabados (`scripts/shorts_formas.py` → `formas.json`) y el morph punto a punto
 * entre ellas. Todas tienen N puntos muestreados en polar desde el centro de su caja con el mismo origen angular, así que
 * mezclar dos formas es mezclar sus puntos (sin remuestreo en el cuadro).
 */
export type FormasJson = {
  N: number;
  contornos: { pina: { w: number; h: number; puntos: number[][] }; barra: { w: number; h: number; puntos: number[][] }; pella: { puntos: number[][] } };
  poros: number[][];
};
export type NombreForma = 'pina' | 'barra' | 'pella' | 'cerro';

/** La forma en coordenadas del mundo: centro (cx, cy) y alto; la barra se mide por su ancho; el cerro es la piña a 360 × 360. */
export const forma = (fj: FormasJson, nombre: NombreForma, cx: number, cy: number, tam: number): Pt[] => {
  const c = fj.contornos;
  if (nombre === 'pella') return c.pella.puntos.map(([x, y]) => ({ x: cx + x * (tam / 2), y: cy + y * (tam / 2) }));
  if (nombre === 'barra') {
    const e = tam / c.barra.w;
    return c.barra.puntos.map(([x, y]) => ({ x: cx + x * e, y: cy + y * e }));
  }
  const e = tam / c.pina.h;
  const ex = nombre === 'cerro' ? tam / c.pina.w : e;
  return c.pina.puntos.map(([x, y]) => ({ x: cx + x * ex, y: cy + y * e }));
};

export const mezcla = (a: Pt[], b: Pt[], k: number): Pt[] => a.map((p, i) => ({ x: p.x + (b[i].x - p.x) * k, y: p.y + (b[i].y - p.y) * k }));

/** Afila la punta: estrecha la mitad de arriba hacia el eje (el «cono» de la voz). */
export const afilar = (pts: Pt[], cx: number, cy: number, alto: number, k: number): Pt[] =>
  pts.map((p) => {
    const u = clamp((cy - p.y) / (alto / 2));
    return { x: cx + (p.x - cx) * (1 - 0.16 * k * u), y: p.y - 6 * k * u * u };
  });

export const caminoCerrado = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + ' Z';

type Props = {
  pts: Pt[];
  /** trazo del contorno 0–1 (se dibuja); 1: entero */
  k?: number;
  relleno?: string;
  /** relleno 0–1 (aparece por opacidad) */
  llena?: number;
  color?: string;
  grosor?: number;
  alfa?: number;
  punteado?: boolean;
};

/** Un contorno de tinta (6 px en pantalla) con su relleno de papel; se traza con `k`. */
export const Contorno: React.FC<Props> = ({ pts, k = 1, relleno = TINTA.papelOscuro, llena = 1, color = TINTA.tinta, grosor = 6, alfa = 1, punteado = false }) => {
  const g = useTrazo();
  if (k <= 0.001 || alfa <= 0.001) return null;
  const d = caminoCerrado(pts);
  return (
    <g opacity={alfa}>
      <path d={d} fill={relleno} fillOpacity={llena} stroke="none" />
      <path d={d} fill="none" stroke={color} strokeWidth={g(grosor)} strokeLinejoin="round" strokeLinecap="round"
        pathLength={punteado ? undefined : 1} strokeDasharray={punteado ? `${g(6)} ${g(12)}` : k >= 1 ? undefined : '1 1'} strokeDashoffset={punteado || k >= 1 ? undefined : 1 - k} />
    </g>
  );
};

/** Los poros de la piña (D1): círculos de tinta de 2 px que se abren por turno con `k`, a la escala de la forma. */
export const Poros: React.FC<{ fj: FormasJson; cx: number; cy: number; alto: number; k: number; color?: string }> = ({ fj, cx, cy, alto, k, color = TINTA.tinta }) => {
  const g = useTrazo();
  if (k <= 0.001) return null;
  const e = alto / fj.contornos.pina.h;
  return (
    <g>
      {fj.poros.map(([x, y, r, t], i) => {
        const a = clamp((k - t * 0.7) / 0.3);
        if (a <= 0) return null;
        return <circle key={i} cx={cx + x * e} cy={cy + y * e} r={r * e * (0.4 + 0.6 * a)} fill={color} fillOpacity={0.28} stroke={color} strokeWidth={g(2)} opacity={a} />;
      })}
    </g>
  );
};

/** El cerro (D11): el contorno de la piña a 360 × 360 con cinco rayas de grabado (tinta 2 px), que se trazan con `k`. */
export const RayasCerro: React.FC<{ cx: number; cy: number; tam: number; k: number }> = ({ cx, cy, tam, k }) => {
  const g = useTrazo();
  if (k <= 0.001) return null;
  const h = tam / 2;
  const rayas = [
    [-0.18, -0.55, -0.32, -0.1], [0.1, -0.42, 0.26, 0.02], [-0.36, 0.05, -0.5, 0.42], [0.02, 0.12, -0.06, 0.48], [0.34, 0.1, 0.48, 0.44],
  ];
  return (
    <g>
      {rayas.map(([x0, y0, x1, y1], i) => (
        <path key={i} d={`M${cx + x0 * h} ${cy + y0 * h} Q ${cx + ((x0 + x1) / 2 + 0.05) * h} ${cy + ((y0 + y1) / 2) * h} ${cx + x1 * h} ${cy + y1 * h}`}
          fill="none" stroke={TINTA.tinta} strokeWidth={g(2)} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(k * 5 - i)} />
      ))}
    </g>
  );
};
