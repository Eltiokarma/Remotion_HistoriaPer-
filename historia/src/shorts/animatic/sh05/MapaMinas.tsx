/**
 * sh05 · el mapa de las minas (reglas 1 y 22). Solo costas reales: Natural Earth 1:50 m (dominio público) por `world-atlas`
 * (paquete ISC), como en sh03 y sh10. No se pinta la extensión del virreinato: se nombra en la ficha.
 *
 * Ciudades de hoy que la gente reconoce (regla 22, siempre una del altiplano): Cerro de Pasco, Huancavelica, Arequipa, Puno y
 * Potosí, más Lima. Cajas mineras del siglo XVIII: Pasco, Cailloma (Arequipa), Chucuito (Puno), Potosí (C p. 111); Huancavelica es
 * la mina de mercurio (Q p. 59). Coordenadas redondeadas a 0,01°: [VERIFICAR] contra un nomenclátor (biblia, Rigor 2).
 */
import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { useMemo } from 'react';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra50 from 'world-atlas/land-50m.json';
import { fuente } from '../../../estilo/fuentes';
import { T } from './dibujos';

export type LonLat = [number, number];
export const LUGAR = {
  lima: [-77.03, -12.05] as LonLat,
  callao: [-77.15, -12.06] as LonLat,
  pasco: [-76.26, -10.68] as LonLat,
  huancavelica: [-74.97, -12.79] as LonLat,
  arequipa: [-71.54, -16.41] as LonLat,
  puno: [-70.02, -15.84] as LonLat,
  potosi: [-65.75, -19.58] as LonLat,
} as const;
export type Lugar = keyof typeof LUGAR;
export const NOMBRE: Record<Lugar, string> = {
  lima: 'Lima', callao: 'Callao', pasco: 'Cerro de Pasco', huancavelica: 'Huancavelica', arequipa: 'Arequipa', puno: 'Puno', potosi: 'Potosí',
};

const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;

/** Encuadres: Sudamérica entera (apertura) y los Andes del Perú y Charcas (las minas). */
export const VISTA = {
  sudamerica: { centro: [-62, -20] as LonLat, escala: 1150 },
  andes: { centro: [-71.2, -15] as LonLat, escala: 3900 },
  costa: { centro: [-77.4, -12.5] as LonLat, escala: 11000 },
} as const;

export type Encuadre = { centro: LonLat; escala: number };
export const mezclaEncuadre = (a: Encuadre, b: Encuadre, k: number): Encuadre => ({
  centro: [a.centro[0] + (b.centro[0] - a.centro[0]) * k, a.centro[1] + (b.centro[1] - a.centro[1]) * k],
  // la escala se mezcla en logaritmo: el acercamiento se siente parejo
  escala: Math.exp(Math.log(a.escala) + (Math.log(b.escala) - Math.log(a.escala)) * k),
});

export const proyeccion = (enc: Encuadre) => geoMercator().center(enc.centro).scale(enc.escala).translate([540, 960]);

/** Puntos encendidos: cada lugar con su opacidad (0 = no se dibuja). `marca`: el lugar del que habla la voz, más grande. */
export type Punto = { lugar: Lugar; op: number; marca?: boolean; izquierda?: boolean };

export const MapaMinas: React.FC<{ enc: Encuadre; puntos?: Punto[]; children?: (pr: ReturnType<typeof proyeccion>) => React.ReactNode }> = ({
  enc, puntos = [], children,
}) => {
  const pr = proyeccion(enc);
  const d = useMemo(() => geoPath(proyeccion(enc))(TIERRA) ?? '', [enc]);
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <pattern id="sh05-mar" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 0 12 L 24 12" stroke={T.medio} strokeWidth={2} />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill={T.papel} />
      <rect width={1080} height={1920} fill="url(#sh05-mar)" />
      <path d={d} fill={T.luz} stroke={T.tinta} strokeWidth={5} strokeLinejoin="round" />
      {puntos.filter((pt) => pt.op > 0).map((pt) => {
        const [x, y] = pr(LUGAR[pt.lugar]) ?? [0, 0];
        const r = pt.marca ? 22 : 14;
        return (
          <g key={pt.lugar} opacity={pt.op}>
            <circle cx={x} cy={y} r={r} fill={pt.marca ? T.rojo : T.tinta} stroke={T.luz} strokeWidth={4} />
            <text x={pt.izquierda ? x - r - 14 : x + r + 14} y={y + 16} textAnchor={pt.izquierda ? 'end' : 'start'} fontSize={pt.marca ? 58 : 48}
              fontFamily={fuente.mono} fontWeight={600} fill={T.tinta} stroke={T.luz} strokeWidth={10} paintOrder="stroke">
              {NOMBRE[pt.lugar]}
            </text>
          </g>
        );
      })}
      {children ? children(pr) : null}
    </svg>
  );
};
