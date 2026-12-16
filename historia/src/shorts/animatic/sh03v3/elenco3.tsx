/**
 * sh03 · v3d: el elenco aprobado (`personajes2/`) puesto en el árbol. Este archivo NO cambia `personajes2/` (otra silla lo
 * corrige en paralelo): lo usa por su API (`figura2`, `entrePoses2`, `espejar2`, `FiguraPlana`, `medidaRotulo`, `ROT`) y le
 * agrega lo que el árbol necesita:
 *  - colocar una figura en el MUNDO y saber dónde quedan sus anclas (mano, bolsa, vara, cabeza) para colgarle flechas y rótulos;
 *  - la entrada «aguada que baja» (un recorte que crece de arriba abajo, como la tinta que se dibuja de la v3), sin filtros;
 *  - el rótulo que se escribe (la tarjeta de `Rotulo2` con su filete: el hilo sale del ancla y después se escribe la tira).
 */
import { clamp } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { figura2, type Opciones2, type Tipo2 } from './personajes2/elenco';
import { espejar2, type Figura2, type P, type Rig } from './personajes2/figura';
import { FiguraPlana } from './personajes2/Personaje2';
import { medidaRotulo, ROT, useClave } from './personajes2/Rotulo2';
import type { Pt } from './mundo3';

export type Colocar = { x: number; y: number; s: number; mira?: 1 | -1 };

/** La figura armada (con espejo si mira a −x) y sus anclas en el mundo. */
export const armar = (tipo: Tipo2, rig: Rig, o: Opciones2, c: Colocar) => {
  const f0 = figura2(tipo, rig, o);
  const fig = (c.mira ?? 1) < 0 ? espejar2(f0) : f0;
  const mundo = (p: P): Pt => ({ x: c.x + c.s * p[0], y: c.y + c.s * p[1] });
  const anclas: Record<string, Pt> = Object.fromEntries(Object.entries(fig.anclas).map(([k, p]) => [k, mundo(p)]));
  return { fig, anclas, mundo };
};

/** Un objeto (`objetos2.ts`) colocado: sus anclas en el mundo. */
export const anclasObjeto = (fig: Figura2, c: Colocar): Record<string, Pt> =>
  Object.fromEntries(Object.entries(fig.anclas).map(([k, p]) => [k, { x: c.x + c.s * p[0] * (c.mira ?? 1), y: c.y + c.s * p[1] }]));

/**
 * Una figura plana en el mundo, que entra como aguada que baja: `k` 0 → 1 abre un recorte de arriba abajo sobre su caja
 * (`caja` = [y0, y1] en unidades de la figura). `clipMundo`: id de un clipPath en coordenadas de mundo (la muralla).
 */
export const Plana: React.FC<{
  id: string; fig: Figura2; c: Colocar; k?: number; caja?: [number, number]; apagado?: boolean; fondo?: string; opacidad?: number; clipMundo?: string;
}> = ({ id, fig, c, k = 1, caja = [-360, 1000], apagado, fondo, opacidad = 1, clipMundo }) => {
  if (k <= 0.002 || opacidad <= 0.002) return null;
  const lleno = k >= 0.999;
  const [y0, y1] = caja;
  return (
    <g opacity={opacidad < 0.999 ? opacidad : undefined} clipPath={clipMundo ? `url(#${clipMundo})` : undefined}>
      <g transform={`translate(${c.x} ${c.y}) scale(${c.s})`}>
        {!lleno ? (
          <defs>
            <clipPath id={`${id}-aguada`}>
              <rect x={-700} y={y0} width={1400} height={(y1 - y0) * clamp(k)} />
            </clipPath>
          </defs>
        ) : null}
        <g clipPath={lleno ? undefined : `url(#${id}-aguada)`}>
          <FiguraPlana fig={fig} apagado={apagado} fondo={fondo} />
        </g>
      </g>
    </g>
  );
};

/**
 * Rótulo de personaje u objeto (la tira de `Rotulo2`: luz, borde de tinta, «HA Maquina» 52 / 40), en coordenadas de PANTALLA
 * (1080 × 1920). Entra en dos tiempos: el filete sale del ancla (primer 30 % de `k`) y la tira se escribe de izquierda a derecha
 * (el resto). Sale por opacidad (`sale`), entera. `x, y` = esquina superior izquierda de la tira.
 * `k2` (apertura V4c, 2026-12-13): si se da, la segunda línea entra aparte, con SU palabra: la tira crece hacia abajo y la línea se
 * escribe (antes, las dos líneas se escribían juntas con `k`).
 */
export const Rotulo3: React.FC<{ id: string; x: number; y: number; texto: string; linea2?: string; ancla?: Pt; k: number; k2?: number; sale?: number }> = ({
  id, x, y, texto, linea2, ancla, k, k2, sale = 0,
}) => {
  const clave = useClave();
  if (k <= 0.002 || sale >= 0.999) return null;
  const { w, h: h2 } = medidaRotulo(texto, linea2);
  const h1 = medidaRotulo(texto).h;
  const h = k2 === undefined || !linea2 ? h2 : h1 + (h2 - h1) * clamp(k2 / 0.3);
  const kL2 = k2 === undefined ? 1 : clamp((k2 - 0.2) / 0.8);
  const kH = clamp(k / 0.3);
  const kT = clamp((k - 0.2) / 0.8);
  let hilo: [Pt, Pt] | null = null;
  if (ancla) {
    const cx = x + w / 2, cy = y + h / 2;
    const dx = ancla.x - cx, dy = ancla.y - cy;
    const lado = Math.abs(dx) * h > Math.abs(dy) * w;
    const desde: Pt = lado
      ? { x: dx > 0 ? x + w : x, y: Math.max(y + 12, Math.min(y + h - 12, ancla.y)) }
      : { x: Math.max(x + 16, Math.min(x + w - 16, ancla.x)), y: dy > 0 ? y + h : y };
    hilo = [desde, ancla];
  }
  return (
    <g opacity={1 - sale}>
      {hilo ? (
        <g>
          <line x1={hilo[1].x} y1={hilo[1].y} x2={hilo[1].x + (hilo[0].x - hilo[1].x) * kH} y2={hilo[1].y + (hilo[0].y - hilo[1].y) * kH}
            stroke={TINTA.tinta} strokeWidth={ROT.hilo} strokeLinecap="round" />
          <circle cx={hilo[1].x} cy={hilo[1].y} r={6 * clamp(kH * 3)} fill={TINTA.tinta} />
        </g>
      ) : null}
      {kT > 0.002 ? (
        <g>
          {kT < 0.999 ? (
            <defs>
              <clipPath id={`${id}-escribe`}>
                <rect x={x - 6} y={y - 6} width={(w + 12) * kT} height={h + 12} />
              </clipPath>
            </defs>
          ) : null}
          <g clipPath={kT < 0.999 ? `url(#${id}-escribe)` : undefined}>
            <rect x={x} y={y} width={w} height={h} rx={6} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={ROT.borde} />
            <text x={x + ROT.padX} y={y + ROT.padY + ROT.grande * 0.78} {...clave} fontSize={ROT.grande} fill={TINTA.tinta}>{texto}</text>
            {linea2 && kL2 > 0.002 ? (
              <g>
                {kL2 < 0.999 ? (
                  <defs>
                    <clipPath id={`${id}-escribe2`}>
                      <rect x={x - 6} y={y - 6} width={(w + 12) * kL2} height={h + 12} />
                    </clipPath>
                  </defs>
                ) : null}
                <text x={x + ROT.padX} y={y + ROT.padY + ROT.grande * 0.82 + 10 + ROT.chico * 0.78} fontFamily={fuente.maquina} fontSize={ROT.chico} fill={TINTA.tinta}
                  clipPath={kL2 < 0.999 ? `url(#${id}-escribe2)` : undefined}>{linea2}</text>
              </g>
            ) : null}
          </g>
        </g>
      ) : null}
    </g>
  );
};

export { medidaRotulo };
