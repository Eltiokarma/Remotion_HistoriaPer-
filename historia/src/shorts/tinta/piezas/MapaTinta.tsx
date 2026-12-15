/**
 * Mapa del Perú de 1750 en tinta, vertical. Costa de Natural Earth 1:10m (`world-atlas` 2.0.2, dominio público) en Mercator;
 * **sin fronteras ni cordillera** (no hay fuente cartográfica que las sostenga: `ep1/inventario/INVENTARIO.md` §11 y
 * ARB2-5). Lo que el mapa afirma son los lugares, por sus coordenadas.
 *
 * Parentesco con la lámina de R2 (`mapa-virreinato-peru.jpg`): mar achurado en horizontal, líneas de agua que siguen la
 * costa, tierra clara y costa en tinta. Valores y grosores de `../estilo.ts`. El rojo solo en el lugar principal.
 */
import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { useMemo } from 'react';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra10 from 'world-atlas/land-10m.json';
import { fuente } from '../../../estilo/fuentes';
import { GROSOR, REJILLA, TINTA } from '../estilo';
import { DefsPluma } from '../Pluma';

const topo = tierra10 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;

export type LugarTinta = { nombre: string; lon: number; lat: number; principal?: boolean; lado?: 'izq' | 'der' };

/** Encuadre por defecto [oeste, sur, este, norte]: Lima y Huancavelica cerca del centro, sin el mar vacío del norte. */
export const ENCUADRE_PERU: [number, number, number, number] = [-82.5, -20, -69.5, -4];

export const MapaTinta: React.FC<{
  id: string;
  /** caja del mapa en px del lienzo (w × h); el viewBox es la misma caja */
  w: number;
  h: number;
  encuadre?: [number, number, number, number];
  lugares: LugarTinta[];
  /** atribución al pie (dos líneas) */
  atribucion?: boolean;
}> = ({ id, w, h, encuadre = ENCUADRE_PERU, lugares, atribucion = true }) => {
  const { d, proy } = useMemo(() => {
    const [o, , e, n] = encuadre;
    const k = w / (((e - o) * Math.PI) / 180);
    const p = geoMercator().scale(k).translate([0, 0]).center([0, 0]);
    const [x0, y0] = p([o, n]) ?? [0, 0];
    p.translate([-x0, -y0]).clipExtent([[-60, -60], [w + 60, h + 60]]);
    // solo los polígonos que tocan el encuadre: con la Antártida (u otro anillo lejano) el recorte de d3 invierte el
    // relleno y la tierra tapa el mar (comprobado en el primer cuadro)
    const [, s, , ] = encuadre;
    const cerca = TIERRA.features[0].geometry.coordinates.filter((poli) => poli[0].some(([lon, lat]) =>
      lon > o - 6 && lon < e + 6 && lat > s - 6 && lat < n + 6));
    const geo: MultiPolygon = { type: 'MultiPolygon', coordinates: cerca };
    return { d: geoPath(p)(geo) ?? '', proy: p };
  }, [encuadre, w, h]);
  const mar = Array.from({ length: Math.ceil(h / 10) + 1 }, (_, i) => `M0 ${i * 10 + 4}H${w}`).join('');
  // líneas de agua: anillos a 12 y 23 px de la costa (trazos anchos del valor sombra tapados por trazos de papel)
  const anillos: [number, string][] = [[64, TINTA.papel], [50, TINTA.sombra], [45, TINTA.papel], [28, TINTA.sombra], [23, TINTA.papel]];
  const tam = REJILLA.cuerpos.rotulo;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="mapa de la costa del Perú">
      <defs>
        <DefsPluma id={id} />
        <clipPath id={`${id}-caja`}><rect width={w} height={h} /></clipPath>
        <clipPath id={`${id}-tierra`}><path d={d} /></clipPath>
        <filter id={`${id}-banda`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={6} /></filter>
      </defs>
      <g clipPath={`url(#${id}-caja)`}>
        <rect width={w} height={h} fill={TINTA.papel} />
        <g filter={`url(#${id}-pluma)`}>
          <path d={mar} stroke={TINTA.sombra} strokeWidth={GROSOR.achurado} />
          {anillos.map(([ancho, color], i) => (
            <path key={i} d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinejoin="round" />
          ))}
          <path d={d} fill={TINTA.luz} />
          {/* banda de costa dentro de la tierra, en medio, que se funde hacia adentro: el borde oscuro de la lámina */}
          <path d={d} fill="none" stroke={TINTA.medio} strokeWidth={30} strokeLinejoin="round" clipPath={`url(#${id}-tierra)`}
            filter={`url(#${id}-banda)`} opacity={0.75} />
          <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={GROSOR.arista + 2} strokeLinejoin="round" />
        </g>
        {lugares.map((l) => {
          const [x, y] = proy([l.lon, l.lat]) ?? [0, 0];
          const der = (l.lado ?? 'der') === 'der';
          const r = l.principal ? 13 : 9;
          return (
            <g key={l.nombre}>
              {l.principal && <circle cx={x} cy={y} r={r + 9} fill="none" stroke={TINTA.rojo} strokeWidth={GROSOR.arista} />}
              <circle cx={x} cy={y} r={r} fill={l.principal ? TINTA.rojo : TINTA.tinta} stroke={TINTA.tinta} strokeWidth={GROSOR.achurado} />
              <text x={der ? x + r + 26 : x - r - 26} y={y + tam * 0.33} textAnchor={der ? 'start' : 'end'}
                fontFamily={fuente.imprentaItalica} fontSize={tam} fill={TINTA.tinta}
                stroke={TINTA.papel} strokeWidth={tam / 4} strokeLinejoin="round" paintOrder="stroke">
                {l.nombre}
              </text>
            </g>
          );
        })}
        {atribucion && (
          <rect x={w - 24 - 720} y={h - 74 - 44} width={736} height={108} rx={6} fill={TINTA.papel} opacity={0.92} />
        )}
        {atribucion && (
          <text x={w - 24} y={h - 74} textAnchor="end" fontFamily={fuente.libro} fontSize={REJILLA.cuerpos.cita} fill={TINTA.sombra}
            stroke={TINTA.papel} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">
            <tspan x={w - 24}>Costa: Natural Earth (dominio público)</tspan>
            <tspan x={w - 24} dy={REJILLA.cuerpos.cita * 1.2}>Posiciones orientativas</tspan>
          </text>
        )}
      </g>
    </svg>
  );
};
