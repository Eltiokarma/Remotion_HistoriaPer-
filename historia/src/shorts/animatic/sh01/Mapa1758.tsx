/**
 * sh01 · los mapas (planos A1–A3 y B2 de `videos/shorts/ep1/sh01/planos.md`).
 *
 * Costas y países: Natural Earth 1:50 m (dominio público) por `world-atlas` (paquete ISC), como `sh03v3/MapaVirreinato.tsx`.
 * El virreinato del Perú en 1758 se pinta como la unión APROXIMADA de los países actuales de Perú, Bolivia, Chile, Argentina,
 * Paraguay y Uruguay: Panamá, Colombia y Ecuador ya eran del virreinato de Nueva Granada (1739 [VERIFICAR], biblia D20). Ninguna
 * frontera terrestre es dato fino: todas van punteadas.
 * Coordenadas: Huancavelica 12,787° S 74,976° O; Lima 12,046° S 77,043° O (GeoNames [VERIFICAR]).
 */
import { geoArea, geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { feature, merge, mesh } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import paises50 from 'world-atlas/countries-50m.json';
import tierra50 from 'world-atlas/land-50m.json';
import { tramo, mix } from '../../../direction/anim';
import { TINTA } from '../../tinta/estilo';
import { Fondo, Ficha, H, OCRE, ReglaTinta, Texto, W } from './comun';

const grande = (pol: number[][][]) => geoArea({ type: 'Polygon', coordinates: pol } as never) > 2.5e-5;
const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA0 = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;
const TIERRA: FeatureCollection<MultiPolygon> = {
  ...TIERRA0,
  features: TIERRA0.features.map((f) => ({ ...f, geometry: { ...f.geometry, coordinates: f.geometry.coordinates.filter(grande) } })),
};
const PAISES = paises50 as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
/** Perú, Bolivia, Paraguay, Chile, Argentina, Uruguay (ISO 3166 numérico) */
const VIRREINATO_1758 = new Set(['604', '068', '600', '152', '032', '858']);
const geomsV = PAISES.objects.countries.geometries.filter((g) => VIRREINATO_1758.has(String(g.id)));
const V0 = merge(PAISES, geomsV as never);
const VIRR: MultiPolygon = { type: 'MultiPolygon', coordinates: V0.coordinates.filter(grande) };
/** las fronteras terrestres que tocan el virreinato: punteadas */
const FRONTERAS = mesh(PAISES, PAISES.objects.countries as never, (a: { id?: unknown }, b: { id?: unknown }) =>
  a !== b && (VIRREINATO_1758.has(String(a.id)) !== VIRREINATO_1758.has(String(b.id))));

export const HUANCAVELICA: [number, number] = [-74.976, -12.787];
export const LIMA: [number, number] = [-77.043, -12.046];

/** Achurado del mar, fijo en pantalla. */
const Mar: React.FC = () => (
  <g>
    <defs>
      <pattern id="sh01-mar" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
        <path d="M0 13H26" stroke={TINTA.medio} strokeWidth={2.5} />
      </pattern>
    </defs>
    <rect x={0} y={0} width={W} height={H} fill={TINTA.papel} />
    <rect x={0} y={0} width={W} height={H} fill="url(#sh01-mar)" opacity={0.55} />
  </g>
);

/**
 * A1–A3 · el virreinato de 1758 y el zoom a Huancavelica. `t` en segundos estimados del short.
 * 0–3,7: Sudamérica entera · 3,7–8,2: zoom solemne · 7,0: la marca de 3 600 m.
 */
export const MapaVirreinato1758: React.FC<{ t: number }> = ({ t }) => {
  const kz = tramo(t, 3.7, 3.0, 'solemne');
  const centro: [number, number] = [mix(-62, HUANCAVELICA[0], kz), mix(-24, HUANCAVELICA[1], kz)];
  const escala = mix(1150, 7800, kz);
  const pr = geoMercator().center(centro).scale(escala).translate([W / 2, H * 0.52]);
  const path = geoPath(pr);
  const kV = tramo(t, 0.1, 0.9, 'natural');
  const [hx, hy] = pr(HUANCAVELICA) ?? [0, 0];
  const [lx, ly] = pr(LIMA) ?? [0, 0];
  const kH = tramo(t, 4.0, 0.4, 'tenso');
  const kL = tramo(t, 4.6, 0.4, 'natural');
  const kAlt = tramo(t, 5.3, 0.9, 'pesado');
  return (
    <g>
      <Mar />
      <path d={path(TIERRA) ?? ''} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
      <path d={path(VIRR) ?? ''} fill={OCRE} opacity={kV} />
      <path d={path(TIERRA) ?? ''} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
      <path d={path(FRONTERAS) ?? ''} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="10 12" opacity={0.8 * kV} />
      {/* Lima: referencia de lectura (regla 22) */}
      {kL > 0.002 ? (
        <g opacity={kL}>
          <circle cx={lx} cy={ly} r={14} fill={TINTA.tinta} />
          <Texto x={lx - 26} y={ly + 12} texto="Lima" tam={44} ancla="end" halo={TINTA.papel} />
        </g>
      ) : null}
      {kH > 0.002 ? (
        <g>
          <circle cx={hx} cy={hy} r={22 * kH} fill={TINTA.rojo} stroke={TINTA.tinta} strokeWidth={5} />
          <Texto x={hx + 36} y={hy + 16} texto="Huancavelica" tam={54} ancla="start" k={tramo(t, 4.1, 0.6)} halo={TINTA.luz} />
        </g>
      ) : null}
      {kAlt > 0.002 ? (
        <g>
          <path d={`M${hx} ${hy - 30}V${hy - 30 - 260 * kAlt}`} stroke={TINTA.tinta} strokeWidth={6} />
          <path d={`M${hx - 18} ${hy - 30 - 260 * kAlt + 22}L${hx} ${hy - 30 - 260 * kAlt}L${hx + 18} ${hy - 30 - 260 * kAlt + 22}`} fill="none" stroke={TINTA.tinta} strokeWidth={6} />
          <Texto x={hx + 30} y={hy - 30 - 210 * kAlt} texto="3 600 m" tam={58} ancla="start" k={tramo(t, 5.6, 0.5)} halo={TINTA.luz} />
        </g>
      ) : null}
      <ReglaTinta t={t} entra={0.8} sale={4.6} y={330} />
      <Ficha t={t} desde={2.0} x={W / 2} y={1340} lineas={['1758 · Virreinato del Perú']} ancho={760} sale={5.0} />
    </g>
  );
};

/** B2 · América entera con un solo punto encendido: la única mina importante de mercurio. */
export const MapaAmerica: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const pr = geoMercator().center([-78, 8]).scale(560).translate([W / 2, H * 0.5]);
  const path = geoPath(pr);
  const [hx, hy] = pr(HUANCAVELICA) ?? [0, 0];
  const late = tramo(t, t0 + 1.4, 0.5, 'tenso') - tramo(t, t0 + 1.9, 0.6, 'natural');
  return (
    <g>
      <Fondo color={TINTA.papel} />
      <path d={path(TIERRA) ?? ''} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={hx} cy={hy} r={18 + 26 * late} fill={TINTA.rojo} stroke={TINTA.tinta} strokeWidth={5} opacity={tramo(t, t0 + 0.2, 0.4)} />
      <Texto x={hx + 40} y={hy + 70} texto="Huancavelica" tam={40} ancla="start" k={tramo(t, t0 + 0.4, 0.5)} halo={TINTA.luz} />
    </g>
  );
};
