/**
 * sh02 · piezas del animatic (silla CONSTRUCTOR, 2026-12-17). Nivel de MINIATURA: lo que importa en V2 es qué se ve y cuándo,
 * no el acabado (eso es V3). Todo en el lienzo de 1080 × 1920; la composición lo escala a 540 × 960.
 *
 * Reutiliza el elenco aprobado (`sh03v3/personajes2`) y sus rótulos (`RotuloSvg`). Los mapas son costas de Natural Earth 1:50 m
 * (dominio público) por `world-atlas` (ISC), como en sh03: nada de contornos inventados ni de extensión del virreinato (biblia §3).
 */
import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { useEffect, useMemo, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra50 from 'world-atlas/land-50m.json';
import { tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { RotuloSvg } from '../sh03v3/personajes2/Rotulo2';

export const ANCHO = 1080;
export const ALTO = 1920;
export const OCRE = '#C2A878';

/** aparece de 0 a 1 en `dur` s desde `desde` (s de la composición) */
export const ap = (t: number, desde: number, dur = 0.35) => tramo(t, desde, dur, 'natural');

/* ───────────── rótulo y ficha ───────────── */

export const Rot: React.FC<{ t: number; desde: number; x: number; y: number; texto: string; linea2?: string; ancla?: [number, number] }> = ({ t, desde, ...r }) => {
  const k = ap(t, desde, 0.25);
  if (k <= 0) return null;
  return <g transform={`translate(0 ${(1 - k) * 14})`}><RotuloSvg {...r} opacidad={k} /></g>;
};

/** Ficha a máquina (gramática de la serie): papel luz, cuadrito rojo, líneas en «HA Maquina». */
export const Ficha: React.FC<{ t: number; desde: number; x: number; y: number; lineas: string[]; ancho?: number; tam?: number }> = ({ t, desde, x, y, lineas, ancho = 860, tam = 46 }) => {
  const k = ap(t, desde, 0.3);
  if (k <= 0) return null;
  const alto = 60 + lineas.length * tam * 1.35;
  return (
    <g opacity={k} transform={`translate(${x} ${y + (1 - k) * 20}) rotate(-1.2)`}>
      <rect x={6} y={8} width={ancho} height={alto} fill={TINTA.sombra} opacity={0.25} />
      <rect width={ancho} height={alto} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
      <rect x={ancho - 52} y={18} width={30} height={30} fill={TINTA.rojo} />
      {lineas.map((l, i) => (
        <text key={i} x={34} y={44 + tam + i * tam * 1.35} fontFamily={fuente.maquina} fontSize={i === 0 ? tam * 1.15 : tam} fill={TINTA.tinta}>{l}</text>
      ))}
    </g>
  );
};

/* ───────────── mapa ───────────── */

const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;

export type Lugar = { n: string; ll: [number, number]; k?: number; lado?: 'izq' | 'der' };
export const L = {
  quito: { n: 'Quito', ll: [-78.51, -0.22] },
  lima: { n: 'Lima', ll: [-77.04, -12.05] },
  panama: { n: 'Panamá', ll: [-79.52, 8.98] },
  cartagena: { n: 'Cartagena', ll: [-75.51, 10.39] },
  chile: { n: 'Chile', ll: [-71.62, -33.05] },
  trujillo: { n: 'Trujillo', ll: [-79.03, -8.11] },
  cuzco: { n: 'Cuzco', ll: [-71.97, -13.53] },
  arequipa: { n: 'Arequipa', ll: [-71.54, -16.4] },
  puno: { n: 'Puno', ll: [-70.02, -15.84] },
  huancavelica: { n: 'Huancavelica', ll: [-74.97, -12.79] },
  londres: { n: 'Londres', ll: [-0.13, 51.51] },
} satisfies Record<string, Lugar>;

/**
 * Mapa de costas. `centro` [lon, lat] cae en (540, `cy`); `escala` de d3 (Mercator). Los lugares llevan su propia opacidad `k`.
 * `ruta`: los lugares unidos en orden, encendidos hasta `avance` (0–1 sobre el total de tramos) y punteados después (§4 de
 * `historia/CLAUDE.md`: lo recorrido se enciende y lo que falta queda punteado). `arco`: el arco del meridiano (N–S) por Quito.
 */
export const Mapa: React.FC<{
  centro: [number, number]; escala: number; cy?: number; lugares?: Lugar[]; ruta?: { por: Lugar[]; avance: number }; arco?: number; tierra?: string;
}> = ({ centro, escala, cy = 960, lugares = [], ruta, arco = 0, tierra = TINTA.luz }) => {
  const proy = useMemo(() => geoMercator().center(centro).scale(escala).translate([540, cy]).clipExtent([[-40, -40], [ANCHO + 40, ALTO + 40]]), [centro[0], centro[1], escala, cy]);
  const d = useMemo(() => geoPath(proy)(TIERRA) ?? '', [proy]);
  const xy = (ll: [number, number]) => proy(ll) as [number, number];
  let rutaEl: React.ReactNode = null;
  if (ruta) {
    const ps = ruta.por.map((l) => xy(l.ll));
    const n = ps.length - 1;
    rutaEl = ps.slice(1).map((b, i) => {
      const a = ps[i];
      const k = Math.max(0, Math.min(1, ruta.avance * n - i));
      // arco: el control se aparta hacia el mar (a la izquierda del viaje)
      const cx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.18, cyy = (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.18;
      return (
        <g key={i}>
          <path d={`M${a[0]} ${a[1]} Q${cx} ${cyy} ${b[0]} ${b[1]}`} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="10 14" opacity={0.45} />
          {k > 0 ? <path d={`M${a[0]} ${a[1]} Q${cx} ${cyy} ${b[0]} ${b[1]}`} fill="none" stroke={TINTA.tinta} strokeWidth={7} pathLength={1} strokeDasharray={`${k} 1`} strokeLinecap="round" /> : null}
        </g>
      );
    });
  }
  let arcoEl: React.ReactNode = null;
  if (arco > 0) {
    const a = xy([-78.4, 0.9]), b = xy([-78.6, -2.3]);
    arcoEl = <path d={`M${a[0]} ${a[1]} Q${a[0] + 40} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`} fill="none" stroke={TINTA.tinta} strokeWidth={9} pathLength={1} strokeDasharray={`${arco} 1`} strokeLinecap="round" />;
  }
  return (
    <g>
      <rect width={ANCHO} height={ALTO} fill={TINTA.papel} />
      <Achurado />
      <path d={d} fill={tierra} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
      {arcoEl}
      {rutaEl}
      {lugares.map((l) => {
        const [x, y] = xy(l.ll);
        const k = l.k ?? 1;
        if (k <= 0) return null;
        const der = l.lado !== 'izq';
        return (
          <g key={l.n} opacity={k}>
            <circle cx={x} cy={y} r={14} fill={TINTA.tinta} stroke={TINTA.luz} strokeWidth={4} />
            <text x={der ? x + 26 : x - 26} y={y + 16} textAnchor={der ? 'start' : 'end'} fontFamily={fuente.mono} fontWeight={600} fontSize={46} fill={TINTA.tinta}
              stroke={TINTA.papel} strokeWidth={10} paintOrder="stroke">{l.n}</text>
          </g>
        );
      })}
    </g>
  );
};

/** el mar: achurado horizontal fino (el mismo recurso que sh03), quieto en pantalla */
const Achurado: React.FC = () => (
  <g opacity={0.18}>
    {Array.from({ length: 64 }, (_, i) => <line key={i} x1={0} x2={ANCHO} y1={i * 30 + 8} y2={i * 30 + 8} stroke={TINTA.tinta} strokeWidth={2} />)}
  </g>
);

/* ───────────── retratos (dominio público, póstumos: biblia §8) ───────────── */

const RETRATO = {
  juan: { f: 'videos/003-la-deuda-defraudada/imagenes/retratos/commons-Jorge_Juan_y_Santacilia.jpg', w: 1662, h: 2081, cara: [0.5, 0.36], lado: 0.62 },
  ulloa: { f: 'videos/003-la-deuda-defraudada/imagenes/retratos/commons-Antonio_de_Ulloa.jpg', w: 4500, h: 5724, cara: [0.45, 0.3], lado: 0.42 },
} as const;

/**
 * Los retratos pesan (el de Ulloa es de 4500 × 5724) y un `<image>` de SVG no lo espera Remotion: sin esto, el primer cuadro en
 * que aparece sale con el óvalo vacío. Se monta siempre (en todos los cuadros) y retiene el render hasta tenerlos decodificados.
 */
export const PrecargaRetratos: React.FC = () => {
  const [h] = useState(() => delayRender('sh02: retratos'));
  useEffect(() => {
    Promise.all(Object.values(RETRATO).map((r) => { const im = new Image(); im.src = staticFile(r.f); return im.decode().catch(() => undefined); }))
      .then(() => continueRender(h));
  }, [h]);
  return null;
};

/** Retrato en óvalo con marco de tinta. `r`: radio horizontal. `apaga`: 0 → 1 lo lleva a gris y baja su valor (el final). */
export const Retrato: React.FC<{ cual: 'juan' | 'ulloa'; x: number; y: number; r: number; k?: number; apaga?: number; nota?: boolean }> = ({ cual, x, y, r, k = 1, apaga = 0, nota }) => {
  if (k <= 0) return null;
  const R = RETRATO[cual];
  const ry = r * 1.25;
  // ancho de la imagen tal que el `lado` (fracción del ancho) cubra el diámetro del óvalo
  const W = (2 * r) / R.lado, H = (W * R.h) / R.w;
  const ix = x - R.cara[0] * W, iy = y - R.cara[1] * H;
  const id = `ret-${cual}-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g opacity={k}>
      <defs><clipPath id={id}><ellipse cx={x} cy={y} rx={r} ry={ry} /></clipPath></defs>
      <ellipse cx={x + 8} cy={y + 10} rx={r + 10} ry={ry + 10} fill={TINTA.sombra} opacity={0.3} />
      <g clipPath={`url(#${id})`}>
        <image href={staticFile(R.f)} x={ix} y={iy} width={W} height={H} preserveAspectRatio="none" style={{ filter: `grayscale(${0.35 + apaga * 0.65}) sepia(0.25) brightness(${1 - apaga * 0.35})` }} />
      </g>
      <ellipse cx={x} cy={y} rx={r} ry={ry} fill="none" stroke={TINTA.tinta} strokeWidth={9} />
      {nota ? <text x={x} y={y + ry + 44} textAnchor="middle" fontFamily={fuente.maquina} fontSize={30} fill={TINTA.sombra}>retrato póstumo</text> : null}
    </g>
  );
};

/* ───────────── papeles ───────────── */

/**
 * El manuscrito (el «Discurso»). Cerrado: el legajo con la cinta. Abierto: dos páginas con renglones; `escrito` (0–1) avanza la
 * escritura; `barra` (0–1) tapa un renglón con tinta (la frase que todavía no se dice: la promesa).
 */
export const Manuscrito: React.FC<{ x: number; y: number; s?: number; abierto?: number; escrito?: number; barra?: number; cinta?: string; cintaK?: number; luzRenglon?: number }> = ({
  x, y, s = 1, abierto = 0, escrito = 1, barra = 0, cinta, cintaK = 1, luzRenglon = 0,
}) => {
  const renglones = 11;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-420 + 10} y={-300 + 14} width={840} height={600} fill={TINTA.sombra} opacity={0.3} />
      {abierto < 0.5 ? (
        <g>
          <rect x={-300} y={-380} width={600} height={760} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
          <text x={0} y={-250} textAnchor="middle" fontFamily={fuente.caligrafia} fontSize={58} fill={TINTA.tinta}>Discurso y reflexiones</text>
          <text x={0} y={-180} textAnchor="middle" fontFamily={fuente.caligrafia} fontSize={44} fill={TINTA.tinta}>políticas… de los reinos del Perú</text>
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-220} x2={220} y1={-80 + i * 60} y2={-80 + i * 60} stroke={TINTA.medio} strokeWidth={5} />)}
          {cinta ? (
            <g opacity={cintaK}>
              <rect x={-340} y={150} width={680} height={110} fill={TINTA.tinta} transform="rotate(-6)" />
              <text x={0} y={228} textAnchor="middle" fontFamily={fuente.maquina} fontSize={cinta.length > 14 ? 50 : 66} fill={TINTA.luz} transform="rotate(-6)">{cinta}</text>
            </g>
          ) : null}
        </g>
      ) : (
        <g>
          {[-1, 1].map((lado) => (
            <g key={lado}>
              <rect x={lado < 0 ? -420 : 0} y={-300} width={420} height={600} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
              {Array.from({ length: renglones }, (_, i) => {
                const idx = (lado < 0 ? 0 : renglones) + i;
                const k = Math.max(0, Math.min(1, escrito * renglones * 2 - idx));
                const x0 = lado < 0 ? -380 : 40;
                const largo = 300 + ((idx * 37) % 40);
                return k > 0 ? <line key={i} x1={x0} x2={x0 + largo * k} y1={-240 + i * 50} y2={-240 + i * 50} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" opacity={0.75} /> : null;
              })}
            </g>
          ))}
          {barra > 0 ? <rect x={40} y={-240 + 6 * 50 - 22} width={340 * barra} height={44} fill={TINTA.tinta} /> : null}
          {luzRenglon > 0 ? (
            <g opacity={luzRenglon}>
              <rect x={-420} y={-300} width={840} height={600} fill={TINTA.tinta} opacity={0.55} />
              <rect x={30} y={-240 + 6 * 50 - 30} width={370} height={60} fill={TINTA.luz} />
              <line x1={40} x2={380} y1={-240 + 6 * 50} y2={-240 + 6 * 50} stroke={TINTA.tinta} strokeWidth={6} />
            </g>
          ) : null}
          <line x1={0} x2={0} y1={-300} y2={300} stroke={TINTA.tinta} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/** La pluma: un trazo con su punta, en (x, y) = la punta. */
export const Pluma: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-35)`}>
    <path d="M0 0 L10 -30 Q40 -200 18 -360 Q-30 -220 -10 -30 Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
    <line x1={0} y1={0} x2={14} y2={-330} stroke={TINTA.tinta} strokeWidth={4} />
  </g>
);

/** Una hoja suelta con título y líneas (órdenes, libreta, copias). */
export const Hoja: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; titulo?: string; lineas?: string[]; k?: number; escribe?: number; tam?: number; apagada?: boolean }> = ({
  x, y, w = 620, h = 760, rot = 0, titulo, lineas = [], k = 1, escribe = 1, tam = 52, apagada,
}) => {
  if (k <= 0) return null;
  return (
    <g opacity={k} transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} fill={TINTA.sombra} opacity={0.3} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={apagada ? TINTA.medio : TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
      {titulo ? <text x={-w / 2 + 40} y={-h / 2 + 90} fontFamily={fuente.mono} fontWeight={600} fontSize={tam} fill={TINTA.tinta}>{titulo}</text> : null}
      {lineas.map((l, i) => {
        const kk = Math.max(0, Math.min(1, escribe * lineas.length - i));
        return kk > 0 ? (
          <text key={i} x={-w / 2 + 40} y={-h / 2 + 190 + i * tam * 1.5} fontFamily={fuente.caligrafia} fontSize={tam * 1.05} fill={TINTA.tinta} opacity={kk}>{l}</text>
        ) : null;
      })}
    </g>
  );
};

/** Monedas apiladas (n), en (x, y) = la base. */
export const Monedas: React.FC<{ x: number; y: number; n: number; s?: number }> = ({ x, y, n, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => (
      <ellipse key={i} cx={(i % 3) * 6 - 6} cy={-i * 16} rx={46} ry={16} fill="#7A8A94" stroke={TINTA.tinta} strokeWidth={5} />
    ))}
  </g>
);

/** Fondo liso de papel, con un piso apenas marcado (regla 21: sin casitas). */
export const Fondo: React.FC<{ piso?: number; color?: string }> = ({ piso = 1500, color = TINTA.papel }) => (
  <g>
    <rect width={ANCHO} height={ALTO} fill={color} />
    <rect y={piso} width={ANCHO} height={ALTO - piso} fill={OCRE} opacity={0.55} />
    <line x1={0} x2={ANCHO} y1={piso} y2={piso} stroke={TINTA.tinta} strokeWidth={5} />
  </g>
);
