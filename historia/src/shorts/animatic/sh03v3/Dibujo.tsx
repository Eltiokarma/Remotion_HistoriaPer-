import { clamp } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';

/**
 * Tinta que se DIBUJA (sh03 v3, pedido de Karma: «la tinta se dibuja, no se funde»). Una pieza es una lista de elementos en el
 * orden de pintura; con `k` de 0 a 1:
 *  - el contorno de cada elemento avanza como un trazo de pluma (`pathLength` = 1 y el guion que se corre), uno tras otro con
 *    solape, en el primer 80 % de `k`;
 *  - el relleno entra como una aguada que baja de arriba abajo (recorte que crece) entre 25 % y 100 % de `k`, detrás del trazo.
 * Nada se funde por opacidad. Los grosores van en px de PANTALLA: se dividen por `esc` (cámara × escala de la pieza).
 */
export type Elem = {
  d: string;
  relleno?: string;
  alfa?: number;
  /** grosor del contorno en px de pantalla (sin contorno: solo aguada) */
  trazo?: number;
  color?: string;
  /** sombra de contacto: aguada borrosa */
  borrosa?: boolean;
};

export const circulo = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
export const elipse = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
export const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
/** rectángulo de esquinas redondeadas */
export const rectR = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

/** Avance del trazo del elemento i de n (con solape: cada uno ocupa una ventana de ancho w). */
const ventana = (kT: number, i: number, n: number): number => {
  if (n <= 1) return clamp(kT);
  const w = Math.min(1, 2.5 / n);
  const desde = (i / (n - 1)) * (1 - w);
  return clamp((kT - desde) / w);
};

/** Un trazo de pluma que avanza (o entero si k ≥ 1). */
export const Trazo: React.FC<{ d: string; k: number; ancho: number; color?: string; tapa?: 'round' | 'butt'; guion?: string }> = ({ d, k, ancho, color = TINTA.tinta, tapa = 'round', guion }) => {
  if (k <= 0.002) return null;
  const parcial = k < 0.999;
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap={tapa} strokeLinejoin="round"
      pathLength={parcial ? 1 : undefined} strokeDasharray={parcial ? '1 1' : guion} strokeDashoffset={parcial ? 1 - k : undefined} />
  );
};

export const Dibujo: React.FC<{
  id: string;
  elems: Elem[];
  k: number;
  /** escala de pantalla de la pieza: cámara × escala de su grupo */
  esc: number;
  /** caja [x0, y0, x1, y1] en las coordenadas de la pieza, para la aguada */
  caja: [number, number, number, number];
  /** colores que cambian con el tiempo (índice → color) */
  rellenos?: Record<number, string>;
}> = ({ id, elems, k, esc, caja, rellenos }) => {
  if (k <= 0.002) return null;
  const kT = clamp(k / 0.8);
  const kF = clamp((k - 0.25) / 0.75);
  const conTrazo = elems.map((e, i) => (e.trazo ? i : -1)).filter((i) => i >= 0);
  const [x0, y0, x1, y1] = caja;
  const margen = 40;
  const lleno = kF >= 0.999;
  return (
    <g>
      {!lleno ? (
        <defs>
          <clipPath id={`${id}-aguada`}>
            <rect x={x0 - margen} y={y0 - margen} width={x1 - x0 + 2 * margen} height={(y1 - y0 + 2 * margen) * kF} />
          </clipPath>
        </defs>
      ) : null}
      {elems.map((e, i) => {
        const relleno = rellenos?.[i] ?? e.relleno;
        const orden = conTrazo.indexOf(i);
        const kTi = orden >= 0 ? ventana(kT, orden, conTrazo.length) : 0;
        return (
          <g key={i}>
            {relleno && kF > 0.002 ? (
              <path d={e.d} fill={relleno} opacity={e.alfa ?? 1} clipPath={lleno ? undefined : `url(#${id}-aguada)`}
                filter={e.borrosa ? 'url(#sh3v3-contacto)' : undefined} />
            ) : null}
            {e.trazo ? <Trazo d={e.d} k={kTi} ancho={e.trazo / esc} color={e.color ?? TINTA.tinta} /> : null}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Letrero de pantalla (rótulo): letra a máquina, tamaño de pantalla constante, que se ESCRIBE de izquierda a derecha (recorte
 * que crece) y sale por opacidad en `micro` (las salidas no se dibujan al revés, `movimiento.md` §6). Nunca lleva el filtro de
 * pluma ni se deforma.
 */
export const Letrero: React.FC<{
  id: string;
  texto: string;
  x: number;
  /** línea base */
  y: number;
  tam: number;
  k: number;
  sale?: number;
  ancla?: 'start' | 'middle';
  color?: string;
  familia?: string;
  /** ancho del texto en em (medido con fontTools sobre la fuente; si falta, 0,6 em por letra) */
  em?: number;
  /** halo del color del papel detrás de la letra (paint-order: solo la mitad exterior del trazo), para leer sobre el fondo de Lima */
  halo?: boolean;
}> = ({ id, texto, x, y, tam, k, sale = 0, ancla = 'start', color = TINTA.tinta, familia = fuente.maquina, em, halo = false }) => {
  if (k <= 0.002 || sale >= 0.999) return null;
  const ancho = (em ?? texto.length * 0.6) * tam;
  const izq = ancla === 'middle' ? x - ancho / 2 : x;
  const parcial = k < 0.999;
  return (
    <g opacity={1 - sale}>
      {parcial ? (
        <defs>
          <clipPath id={`${id}-escribe`}>
            <rect x={izq - 6} y={y - tam * 1.1} width={(ancho + 12) * k} height={tam * 1.5} />
          </clipPath>
        </defs>
      ) : null}
      <text x={x} y={y} fontFamily={familia} fontSize={tam} fill={color} textAnchor={ancla} clipPath={parcial ? `url(#${id}-escribe)` : undefined}
        stroke={halo ? TINTA.papel : undefined} strokeWidth={halo ? tam / 4 : undefined} strokeLinejoin="round" paintOrder={halo ? 'stroke' : undefined}>
        {texto}
      </text>
    </g>
  );
};
