import { getLength, getPointAtLength } from '@remotion/paths';
import { geoArea, geoGraticule10, geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra50 from 'world-atlas/land-50m.json';
import { clamp, mix, tramo } from '../../../direction/anim';
import { TINTA } from '../../tinta/estilo';
import { Rotulo3 } from './elenco3';
import { LAVADO } from './Lima';
import type { Pt } from './mundo3';
import { FONDO2 } from './personajes2/Personaje2';

/**
 * T10 · «comerciantes flamencos asentados en Sevilla» (V4b, pedido de Karma: «poner el mapa de España y Sevilla, Europa o lo que
 * creas necesario»). Hermano de `MapaVirreinato` (no lo toca): el mismo lenguaje (mar achurado fijo en pantalla, tierra en luz
 * con dos anillos de aguas, costa en tinta, paralelos y meridianos punteados cada 10°) sobre Europa occidental.
 *
 * Geografía: SOLO COSTAS. Natural Earth 1:50 m (dominio público) por `world-atlas/land-50m` (paquete ISC), sin islas de menos de
 * ~1 000 km², como el mapa del virreinato. NO hay fronteras políticas: las de hoy no son las de 1696 (Flandes era parte de los
 * Países Bajos españoles, con límites que cambiaron varias veces en el siglo XVII por las paces con Francia) y no hay aquí un mapa
 * de época con fuente. La
 * costa es la moderna: en 1696 el Zuiderzee era mar abierto y en el mapa sale como tierra (a esta escala, ~25 px). Fuentes y
 * cautelas en `biblia.md` (Registro, 2026-12-13 · mapa de Flandes y Sevilla).
 *
 * Coreografía (cuadros V3; `retiempo.ts` la lleva a V4):
 *  - corte duro en «comerciantes»: Europa occidental, la cámara un poco cerrada sobre el norte (z 1,5);
 *  - «flamencos»: Flandes se enciende como REGIÓN (aguada ocre difusa, sin borde: no es un límite) y su rótulo;
 *  - «asentados»: aparece el camino entero punteado hasta Sevilla (el destino se anuncia) y el hilo de tinta lo recorre
 *    (`solemne`); la cámara lo sigue y se abre (z 1,5 → 1, `solemne`) hasta ver el viaje entero;
 *  - «Sevilla»: el hilo llega, el anillo de la ciudad se cierra (brilla más mientras el hilo se acerca) y su rótulo.
 * El arco es ESQUEMÁTICO (de dónde venía la familia, no una ruta documentada). Sin azar: nada procedural.
 */
const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA_TODA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;
const TIERRA: FeatureCollection<MultiPolygon> = {
  ...TIERRA_TODA,
  features: TIERRA_TODA.features.map((ft) => ({
    ...ft,
    geometry: {
      ...ft.geometry,
      coordinates: ft.geometry.type === 'MultiPolygon'
        ? ft.geometry.coordinates.filter((pol) => geoArea({ type: 'Polygon', coordinates: pol }) > 2.5e-5)
        : ft.geometry.coordinates,
    },
  })),
};

/** Flandes: el centro de la aguada, entre Gante (3,72° E · 51,05° N) y Bruselas (4,35° E · 50,85° N), tierra adentro para que la aguada no caiga en el mar. Sevilla: 5,98° O · 37,39° N. */
const FLANDES = { lon: 4.2, lat: 50.85 };
const SEVILLA = { lon: -5.984, lat: 37.389 };
/** px por radián con la cámara abierta (z = 1): Flandes y Sevilla caen en los tercios (720 · 640 y 360 · 1280, ±10 %) */
const K = 2200;
/** recorte en coordenadas de mundo (Flandes en el origen): cubre lo que se ve con z 1 y con z 1,5 */
const RECORTE: [[number, number], [number, number]] = [[-820, -720], [460, 1420]];
const proy = geoMercator().scale(K).center([FLANDES.lon, FLANDES.lat]).translate([0, 0]).clipExtent(RECORTE);
const camino = geoPath(proy);
const GEO = {
  tierra: camino(TIERRA) ?? '',
  reticula: camino(geoGraticule10()) ?? '',
};
const SEV: Pt = (() => { const p = proy([SEVILLA.lon, SEVILLA.lat]) ?? [0, 0]; return { x: p[0], y: p[1] }; })();
/** el hilo de Flandes a Sevilla: una cuadrática que se abomba hacia el oeste (un cuarto del largo), esquemática */
const ARCO = (() => {
  const mx = SEV.x / 2, my = SEV.y / 2;
  const L = Math.hypot(SEV.x, SEV.y);
  const nx = -SEV.y / L, ny = SEV.x / L; // perpendicular, hacia el oeste-norte
  const b = 0.25 * L;
  return `M0 0Q${(mx + nx * b).toFixed(1)} ${(my + ny * b).toFixed(1)} ${SEV.x.toFixed(1)} ${SEV.y.toFixed(1)}`;
})();
const ARCO_L = getLength(ARCO);

/** cámara: dónde cae Flandes en pantalla y el zoom, al empezar (cerrada sobre el norte) y al llegar (abierta) */
const CAM0 = { p: { x: 620, y: 720 }, z: 1.5 };
const CAM1 = { p: { x: 730, y: 600 }, z: 1 };
/** el centro de la pantalla en coordenadas de mundo, en cada extremo (se interpola el centro, no el punto de Flandes) */
const centro = (c: typeof CAM0): Pt => ({ x: (540 - c.p.x) / c.z, y: (960 - c.p.y) / c.z });
const C0 = centro(CAM0), C1 = centro(CAM1);

/** rótulos: los dos con el borde izquierdo en x 400 con la cámara abierta (Flandes arriba, sobre el mar del Norte; Sevilla abajo,
 *  sobre el Estrecho) */
const ROT_X = 400;
const OFF_F = { x: ROT_X - CAM1.p.x, y: -180 };
const OFF_S = { x: ROT_X - (CAM1.p.x + SEV.x), y: 78 };

export type TiemposFlandes = { corte: number; flamencos: number; asentados: number; sevilla: number };

export const MapaFlandes: React.FC<{ f: number; t: TiemposFlandes; soloFiguras?: boolean }> = ({ f, t, soloFiguras }) => {
  // la cámara sigue al hilo: arranca 2 c antes de «asentados» y se asienta 1,2 s después
  const kc = tramo(f, t.asentados - 2, 36, 'solemne');
  const z = Math.exp(mix(Math.log(CAM0.z), Math.log(CAM1.z), kc));
  const c = { x: mix(C0.x, C1.x, kc), y: mix(C0.y, C1.y, kc) };
  const pant = (w: Pt): Pt => ({ x: 540 + z * (w.x - c.x), y: 960 + z * (w.y - c.y) });
  const fl = pant({ x: 0, y: 0 });
  const sv = pant(SEV);

  const kFl = tramo(f, t.flamencos - 2, 12, 'natural');
  const kPunteado = tramo(f, t.asentados - 4, 8, 'ligero');
  const kHilo = tramo(f, t.asentados, t.sevilla - t.asentados, 'solemne');
  const cabeza = getPointAtLength(ARCO, ARCO_L * kHilo) ?? { x: 0, y: 0 };
  // el destino brilla más mientras el hilo se acerca; el anillo se cierra al llegar
  const kAnillo = tramo(f, t.sevilla - 2, 8, 'ligero');
  const brillo = clamp(0.35 + 0.65 * kHilo);
  return (
    <g>
      <defs>
        <pattern id="b910-t10-mar" width={12} height={12} patternUnits="userSpaceOnUse">
          <line x1={0} y1={6} x2={12} y2={6} stroke={LAVADO.l3} strokeWidth={1.6} />
        </pattern>
        <filter id="b910-t10-difusa" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation={16} /></filter>
      </defs>
      {soloFiguras ? <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" /> : (
        <g>
          <rect x={0} y={0} width={1080} height={1920} fill={TINTA.papel} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#b910-t10-mar)" />
          <g transform={`translate(540 960) scale(${z.toFixed(5)}) translate(${(-c.x).toFixed(2)} ${(-c.y).toFixed(2)})`}>
            <path d={GEO.tierra} fill="none" stroke={TINTA.papel} strokeWidth={46 / z} strokeLinejoin="round" />
            <path d={GEO.tierra} fill="none" stroke={LAVADO.l2} strokeWidth={20 / z} strokeLinejoin="round" />
            <path d={GEO.tierra} fill={TINTA.luz} stroke="none" />
            {/* Flandes: una región, no un límite. Aguada ocre difusa, sin borde */}
            {kFl > 0.002 ? (
              <ellipse cx={0} cy={0} rx={84} ry={60} fill={FONDO2.ocre} opacity={kFl} filter="url(#b910-t10-difusa)" />
            ) : null}
            <path d={GEO.tierra} fill="none" stroke={TINTA.tinta} strokeWidth={4.5 / z} strokeLinejoin="round" />
            <path d={GEO.reticula} fill="none" stroke={LAVADO.l3} strokeWidth={2 / z} strokeDasharray={`${10 / z} ${8 / z}`} />
          </g>
        </g>
      )}
      <g transform={`translate(540 960) scale(${z.toFixed(5)}) translate(${(-c.x).toFixed(2)} ${(-c.y).toFixed(2)})`}>
        {/* el camino entero, punteado (el destino se anuncia); lo recorrido, en tinta llena */}
        {kPunteado > 0.002 ? (
          <path d={ARCO} fill="none" stroke={TINTA.sombra} strokeWidth={3.5 / z} strokeDasharray={`${3 / z} ${11 / z}`} strokeLinecap="round"
            opacity={kPunteado} />
        ) : null}
        {kHilo > 0.002 ? (
          <path d={ARCO} fill="none" stroke={TINTA.tinta} strokeWidth={6 / z} strokeLinecap="round" pathLength={1} strokeDasharray={`${kHilo} 1`} />
        ) : null}
      </g>
      {/* marcas en PANTALLA (no crecen con el zoom) */}
      {kHilo > 0.002 && kHilo < 0.995 ? <circle cx={pant(cabeza).x} cy={pant(cabeza).y} r={9} fill={TINTA.tinta} /> : null}
      {kPunteado > 0.002 ? (
        <g opacity={kPunteado}>
          <circle cx={sv.x} cy={sv.y} r={30} fill="none" stroke={TINTA.tinta} strokeWidth={4} opacity={brillo}
            strokeDasharray={kAnillo < 0.999 ? `${mix(4, 190, kAnillo)} ${mix(9, 0, kAnillo)}` : undefined} />
          <circle cx={sv.x} cy={sv.y} r={13 * mix(0.6, 1, kAnillo)} fill={TINTA.tinta} opacity={brillo} />
        </g>
      ) : null}
      <Rotulo3 id="b910-t10-fl" texto="Flandes" x={fl.x + OFF_F.x} y={fl.y + OFF_F.y} ancla={fl} k={tramo(f, t.flamencos, 10, 'ligero')} />
      <Rotulo3 id="b910-t10-sev" texto="Sevilla" x={sv.x + OFF_S.x} y={sv.y + OFF_S.y} ancla={{ x: sv.x + 22, y: sv.y + 22 }}
        k={tramo(f, t.sevilla, 10, 'ligero')} />
    </g>
  );
};
