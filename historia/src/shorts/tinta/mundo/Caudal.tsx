import { azar, semillaDe } from '../../../direction/azar';
import { clamp } from '../../../direction/anim';
import { TINTA } from '../paleta';
import type { Pt } from './camara';
import { useTrazo } from './Mundo';

/** Polilínea con su tabla de largo: punto y tangente a una distancia del inicio. */
export const recorrido = (pts: Pt[]) => {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const largo = acc[acc.length - 1];
  const en = (s: number) => {
    const d = Math.max(0, Math.min(largo, s));
    let i = 1;
    while (i < acc.length - 1 && acc[i] < d) i++;
    const a = pts[i - 1], b = pts[i];
    const u = (d - acc[i - 1]) / Math.max(1e-6, acc[i] - acc[i - 1]);
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, ang: Math.atan2(b.y - a.y, b.x - a.x) };
  };
  return { largo, en, d: pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') };
};

/** Una gota del caudal: su índice y el cuadro en que entró al cauce (para decidir si sigue por este eje o por otro). */
export type GotaCaudal = { i: number; entra: number };

type Props = {
  id: string;
  puntos: Pt[];
  /** cuadro actual */
  f: number;
  /** trazo del cauce 0–1 (se dibuja desde el inicio) */
  k: number;
  /** desde qué cuadro corren las gotas */
  corre?: number;
  /** cuántas gotas caben en el cauce a la vez (24–40 en todo el mundo) */
  gotas?: number;
  /** px del mundo por cuadro (constante: es un flujo, `lineal`) */
  vel?: number;
  /** filtro: qué gotas pasan por este cauce, según su índice y el cuadro en que entraron */
  pasa?: (g: GotaCaudal) => boolean;
  /** distancia desde la que el filtro se aplica (el punto de la bifurcación; antes, todas pasan) */
  bifurca?: number;
  /** 0–1: el cauce y sus gotas pasan al gris del rastro, α 0,6 */
  rastro?: number;
  /** solo el cauce punteado (lo que aún no se contó) */
  punteado?: boolean;
  /** ancho interior del cauce (px del mundo a escala 1) */
  ancho?: number;
  /** las gotas no se dibujan (el cauce vacío) */
  sinGotas?: boolean;
  /** sin cauce: solo las gotas (corren sobre otra pieza, p. ej. la dentada del desvío) */
  sinCauce?: boolean;
};

/**
 * D2 · Caudal de mercurio (guion §3.4): un cauce hueco (contorno ocre de 6 px, relleno de papel, 36 px de ancho: el mercurio va
 * siempre sobre papel) y gotas en cápsula de 20–28 px (#5f666c, contorno #2a2f33 de 4 px) que corren a paso constante con un
 * temblor lateral de semilla. Mudo. Va dentro de un `Lienzo` del mundo.
 */
export const Caudal: React.FC<Props> = ({ id, puntos, f, k, corre = 0, gotas = 12, vel = 5, pasa, bifurca = 0, rastro = 0, punteado = false, ancho = 36, sinGotas = false, sinCauce = false }) => {
  const g = useTrazo();
  if (k <= 0.001) return null;
  const r = recorrido(puntos);
  const contorno = rastro > 0 ? TINTA.rastro : TINTA.ocre;
  const alfaRastro = 1 - 0.4 * clamp(rastro);
  const paso = r.largo / gotas;
  const az = azar(semillaDe(id));
  const forma = Array.from({ length: gotas * 2 }, () => ({ largo: az.rango(20, 28), fase: az.rango(0, 1), lado: az.rango(-1, 1) }));
  const avance = Math.max(0, f - corre) * vel;
  const items: React.ReactNode[] = [];
  if (!sinGotas && f >= corre && !punteado) {
    // la gota n entró al cauce cuando su posición era 0: s = avance − n·paso
    const n0 = Math.floor((avance - r.largo * k) / paso);
    const n1 = Math.floor(avance / paso);
    for (let n = Math.max(0, n0); n <= n1; n++) {
      const s = avance - n * paso;
      if (s < 0 || s > r.largo * k) continue;
      const entra = corre + (n * paso) / vel;
      const fo = forma[n % forma.length];
      if (pasa && s >= bifurca && !pasa({ i: n, entra: entra + bifurca / vel })) continue;
      const p = r.en(s);
      const temblor = Math.sin((f + fo.fase * 30) * 0.45) * 3 * fo.lado;
      const nx = -Math.sin(p.ang) * temblor, ny = Math.cos(p.ang) * temblor;
      // al llegar al final se encoge (entra al almacén o al nodo)
      const fin = clamp((r.largo - s) / 24);
      const L = fo.largo * (0.5 + 0.5 * fin);
      items.push(
        <g key={n} transform={`translate(${(p.x + nx).toFixed(1)} ${(p.y + ny).toFixed(1)}) rotate(${((p.ang * 180) / Math.PI).toFixed(1)})`} opacity={fin < 1 ? 0.4 + 0.6 * fin : 1}>
          <rect x={-L / 2} y={-7} width={L} height={14} rx={7} fill={TINTA.mercurio} stroke={TINTA.mercurioContorno} strokeWidth={g(4) * 0.75} />
          <ellipse cx={-L / 2 + 7} cy={-2.5} rx={3.2} ry={2} fill={TINTA.mercurioBrillo} />
        </g>,
      );
    }
  }
  const dash = k >= 1 ? undefined : `${r.largo * k} ${r.largo + 40}`;
  return (
    <g opacity={alfaRastro}>
      {sinCauce ? null : punteado ? (
        <path d={r.d} fill="none" stroke={TINTA.apagado} strokeWidth={g(4)} strokeDasharray={`${g(6)} ${g(12)}`} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
      ) : (
        <>
          <path d={r.d} fill="none" stroke={contorno} strokeWidth={ancho + g(12)} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
          <path d={r.d} fill="none" stroke={TINTA.papel} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash ? `${r.largo * k} ${r.largo + 40}` : undefined} />
        </>
      )}
      {items}
    </g>
  );
};
