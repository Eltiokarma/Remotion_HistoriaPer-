/**
 * sh08 · el mapa (regla 1 y lección 4: mapa REAL, con fuente). Costas de Natural Earth 1:50 m (dominio público) por el paquete
 * `world-atlas` (ISC) y el Titicaca de Natural Earth (`sh03v3/titicaca_ne50.json`, dominio público). NO se pintan límites del
 * virreinato: en 1780 el Alto Perú y Puno ya eran del Río de la Plata (1776) y el canal no tiene un mapa de límites de 1780 con
 * fuente ([VERIFICAR] en la biblia). Las ciudades son puntos con coordenadas de hoy, rotuladas con el nombre que la gente reconoce.
 *
 * La cámara es la proyección: Mercator con centro y escala interpolados (`vista`), así el zoom acerca la tierra y no los rótulos.
 */
import { geoMercator, geoPath } from 'd3-geo';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra50 from 'world-atlas/land-50m.json';
import { clamp, mix } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import titicaca from '../sh03v3/titicaca_ne50.json';
import { H, ROJO, W } from './piezas';

const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;
const LAGO = titicaca as unknown as Feature<Polygon>;

/** lon, lat (WGS84, hoy) */
export const LUGAR = {
  lima: [-77.03, -12.05], cuzco: [-71.97, -13.53], tinta: [-71.41, -14.14], trujillo: [-79.03, -8.11],
  huamanga: [-74.22, -13.16], arequipa: [-71.54, -16.41], puno: [-70.02, -15.84], tucuman: [-65.22, -26.81], salta: [-65.41, -24.78],
} as const satisfies Record<string, [number, number]>;
export type Lugar = keyof typeof LUGAR;
export type Vista = { lon: number; lat: number; escala: number };
/** Sudamérica entera, el sur andino, el Cuzco de cerca */
export const VISTAS = {
  continente: { lon: -62, lat: -20, escala: 1150 },
  peru: { lon: -74.5, lat: -12.5, escala: 2700 },
  sur: { lon: -70.5, lat: -18.5, escala: 2300 },
  cuzco: { lon: -71.6, lat: -14.2, escala: 7000 },
} satisfies Record<string, Vista>;
export const entreVistas = (a: Vista, b: Vista, k: number): Vista => ({
  lon: mix(a.lon, b.lon, k), lat: mix(a.lat, b.lat, k),
  // la escala se interpola en logaritmo: el zoom se siente parejo
  escala: Math.exp(mix(Math.log(a.escala), Math.log(b.escala), k)),
});

export type Punto = { lugar: Lugar; k: number; nombre?: string; lado?: 'izq' | 'der'; rojo?: boolean; /** corre el rótulo en y (px) para que no choque con el vecino */ dy?: number };
export type Ruta = { de: Lugar; a: Lugar; k: number; apagada?: boolean; curva?: number };

export const MapaSh08: React.FC<{ vista: Vista; puntos?: Punto[]; rutas?: Ruta[]; cartela?: { texto: string; k: number }; centroY?: number }> = ({
  vista, puntos = [], rutas = [], cartela, centroY = 860,
}) => {
  const proy = geoMercator().center([vista.lon, vista.lat]).scale(vista.escala).translate([W / 2, centroY]).clipExtent([[0, 0], [W, H]]);
  const camino = geoPath(proy);
  const P = (l: Lugar) => proy(LUGAR[l] as [number, number]) as [number, number];
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#C9C0AE" />
      {/* el mar con achurado diagonal fino (como sh03) */}
      <defs>
        <pattern id="sh08-mar" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1={0} y1={0} x2={0} y2={22} stroke={TINTA.sombra} strokeWidth={2} opacity={0.35} />
        </pattern>
      </defs>
      <rect x={0} y={0} width={W} height={H} fill="url(#sh08-mar)" />
      <path d={camino(TIERRA) ?? ''} fill={TINTA.papel} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
      <path d={camino(LAGO) ?? ''} fill="#9FB3B8" stroke={TINTA.tinta} strokeWidth={3} />
      {rutas.map((r, i) => {
        if (r.k <= 0.002) return null;
        const [x1, y1] = P(r.de), [x2, y2] = P(r.a);
        const cx = (x1 + x2) / 2 + (r.curva ?? 0) * (y2 - y1), cy = (y1 + y2) / 2 - (r.curva ?? 0) * (x2 - x1);
        const largo = Math.hypot(x2 - x1, y2 - y1) * 1.15;
        return (
          <path key={i} d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} fill="none" stroke={r.apagada ? '#8C5A4E' : TINTA.tinta} strokeWidth={9}
            strokeLinecap="round" strokeDasharray={r.apagada ? '4 22' : `${largo * clamp(r.k)} ${largo * 2}`} opacity={r.apagada ? 0.8 : 1} />
        );
      })}
      {puntos.map((p, i) => {
        if (p.k <= 0.002) return null;
        const [x, y] = P(p.lugar);
        const k = clamp(p.k);
        const nombre = p.nombre ?? p.lugar;
        const der = (p.lado ?? 'der') === 'der';
        const ancho = nombre.length * 46 * 0.6 + 36;
        return (
          <g key={i} opacity={clamp(k * 3)}>
            <circle cx={x} cy={y} r={mix(28, 13, k)} fill={p.rojo ? ROJO : TINTA.tinta} stroke={TINTA.luz} strokeWidth={4} />
            {p.dy ? <line x1={x} y1={y} x2={der ? x + 26 : x - 26} y2={y + p.dy} stroke={TINTA.tinta} strokeWidth={3} /> : null}
            <rect x={der ? x + 26 : x - 26 - ancho} y={y - 34 + (p.dy ?? 0)} width={ancho} height={64} rx={6} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
            <text x={der ? x + 44 : x - 8 - ancho} y={y + 14 + (p.dy ?? 0)} fontFamily={fuente.mono} fontWeight={600} fontSize={46} fill={TINTA.tinta}>{nombre}</text>
          </g>
        );
      })}
      {cartela && cartela.k > 0.002 ? (
        <g opacity={clamp(cartela.k * 2)}>
          <rect x={60} y={120} width={960} height={110} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
          <rect x={92} y={163} width={24} height={24} fill={ROJO} />
          <text x={140} y={196} fontFamily={fuente.maquina} fontSize={58} fill={TINTA.tinta}>{cartela.texto}</text>
        </g>
      ) : null}
    </g>
  );
};
