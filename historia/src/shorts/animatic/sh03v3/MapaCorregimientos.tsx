import { geoGraticule10, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import { useMemo } from 'react';
import { feature, merge } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import paises50 from 'world-atlas/countries-50m.json';
import tierra50 from 'world-atlas/land-50m.json';
import { clamp, tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { LAVADO } from './Lima';
import { FONDO2 } from './personajes2/Personaje2';
import titicaca from './titicaca_ne50.json';

/**
 * sh03 V4c · LAS PROVINCIAS REALES (pedido de Karma, 2026-12-13: «en el segundo 23, cuando se diga provincia, no pongas cualquier
 * casita y un perímetro punteado todo feo, pon las provincias reales del virreinato Perú de esa época»).
 *
 * En 1696 la «provincia» de un corregidor era un CORREGIMIENTO. No hay un mapa de dominio público con sus límites que se pueda
 * calcar con garantía (y los límites de 1696 no están fijados en ninguna fuente consultada), así que NO se dibujan bordes: cada
 * corregimiento es un punto en el pueblo que le da nombre o en su cabecera documentada, sobre la misma tierra del mapa del virreinato
 * (Natural Earth 1:50 m, dominio público, `world-atlas`) y el lago Titicaca (Natural Earth 1:50 m, capa lakes, `titicaca_ne50.json`).
 * Fuentes de cada corregimiento y lo que queda [VERIFICAR]: `videos/shorts/ep1/sh03/biblia.md` (Registro, 2026-12-13 · corregimientos)
 * y `videos/shorts/ep1/sh03/v4/provincias_v4c.md`.
 *
 * Lienzo de PANTALLA, 1080 × 1920. Mercator, 230 px por grado, centrado en el sur andino: Cuzco arriba a la izquierda, el Collao
 * y el lago al centro, La Paz y Sicasica abajo a la derecha. Lima queda fuera de cuadro, al oeste: el mando entra desde ahí.
 */

/** Un corregimiento: nombre, el punto (lon, lat) donde se marca y qué es ese punto. */
export type Corregimiento = {
  id: string;
  nombre: string;
  lon: number;
  lat: number;
  /** el pueblo del punto */
  pueblo: string;
  /** true si la cabecera de 1696 no está confirmada por una fuente (el punto es el pueblo homónimo o la capital actual) */
  verificar: boolean;
  /** dónde va el nombre respecto del punto (px del mapa de P10) y su alineación */
  et: [number, number, 'start' | 'middle' | 'end'];
};

/**
 * Los trece. Orden: de Lima hacia el sureste (así llegan los rayos del mando). Las coordenadas son las del pueblo actual,
 * redondeadas a 0,01° (≈ 1 km; a 230 px/° son 2 px): [VERIFICAR] cotejo con un nomenclátor, no se pudo abrir uno en la sesión.
 */
export const CORREGIMIENTOS: Corregimiento[] = [
  { id: 'cuzco', nombre: 'Cuzco', lon: -71.97, lat: -13.52, pueblo: 'Cuzco', verificar: false, et: [20, -16, 'start'] },
  { id: 'quispicanchis', nombre: 'Quispicanchis', lon: -71.62, lat: -13.69, pueblo: 'Urcos', verificar: true, et: [18, 34, 'start'] },
  { id: 'canas', nombre: 'Canas y Canchis', lon: -71.41, lat: -14.14, pueblo: 'Tinta', verificar: true, et: [20, 30, 'start'] },
  { id: 'lampa', nombre: 'Lampa', lon: -70.37, lat: -15.36, pueblo: 'Lampa', verificar: false, et: [-20, 12, 'end'] },
  { id: 'azangaro', nombre: 'Azángaro', lon: -70.2, lat: -14.91, pueblo: 'Azángaro', verificar: false, et: [20, 10, 'start'] },
  { id: 'carabaya', nombre: 'Carabaya', lon: -70.02, lat: -14.36, pueblo: 'Crucero', verificar: true, et: [20, 10, 'start'] },
  { id: 'paucarcolla', nombre: 'Paucarcolla', lon: -70.02, lat: -15.84, pueblo: 'Puno (cabecera desde 1668)', verificar: false, et: [-26, -12, 'end'] },
  { id: 'chucuito', nombre: 'Chucuito', lon: -69.89, lat: -15.89, pueblo: 'Chucuito', verificar: false, et: [-14, 46, 'end'] },
  { id: 'omasuyos', nombre: 'Omasuyos', lon: -68.68, lat: -16.05, pueblo: 'Achacachi', verificar: true, et: [22, 26, 'start'] },
  { id: 'larecaja', nombre: 'Larecaja', lon: -68.65, lat: -15.77, pueblo: 'Sorata', verificar: true, et: [22, -6, 'start'] },
  { id: 'pacajes', nombre: 'Pacajes', lon: -68.6, lat: -17.03, pueblo: 'Caquiaviri', verificar: true, et: [-20, 30, 'end'] },
  { id: 'lapaz', nombre: 'La Paz', lon: -68.15, lat: -16.5, pueblo: 'La Paz', verificar: false, et: [20, 12, 'start'] },
  { id: 'sicasica', nombre: 'Sicasica', lon: -67.73, lat: -17.33, pueblo: 'Sicasica', verificar: false, et: [14, 46, 'end'] },
];
/**
 * El corregimiento del corregidor que sigue (P11, Q1–Q3): PAUCARCOLLA. El castigo y el destierro que muestra Q3 tienen su fuente en
 * el corregidor Andrés Flores en Laicacota, 1665 (Quiroz 2013, p. 105, «el corregidor local»), y Laicacota quedaba en el
 * corregimiento de Paucarcolla [inferido; VERIFICAR]. Chucuito no tiene en las fuentes leídas un corregidor que respalde la escena.
 * Decisión registrada en biblia.md (2026-12-13).
 */
export const ELEGIDO = 'paucarcolla';
export const LIMA_LONLAT: [number, number] = [-77.04, -12.05];

const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;
/** la extensión del virreinato, la MISMA unión de países que `MapaVirreinato` (ver ahí la fuente y la cautela) */
const VIRREINATO_1696 = new Set(['591', '170', '218', '604', '068', '600', '152', '032', '858']);
const PAISES = paises50 as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
const VIRR: MultiPolygon = merge(PAISES, PAISES.objects.countries.geometries.filter((g) => VIRREINATO_1696.has(String(g.id))) as never);
const LAGO = titicaca as unknown as Feature<Polygon>;

/** px por grado del mapa regional */
export const PX_GRADO = 230;
export const proyCorr = (pxGrado = PX_GRADO, centro: [number, number] = [-69.85, -15.4], en: [number, number] = [540, 1060]): GeoProjection =>
  geoMercator().scale((pxGrado * 180) / Math.PI).center(centro).translate(en);

type Pt = { x: number; y: number };
const aPt = (p: [number, number] | null): Pt => ({ x: p?.[0] ?? 0, y: p?.[1] ?? 0 });

/** Geometría ya proyectada (para el mapa entero o para un medallón). */
export const useMapaCorr = (p: GeoProjection) => useMemo(() => {
  const camino = geoPath(p);
  return {
    tierra: camino(TIERRA) ?? '', virr: camino(VIRR) ?? '', lago: camino(LAGO) ?? '', reticula: camino(geoGraticule10()) ?? '',
    puntos: CORREGIMIENTOS.map((c) => ({ ...c, ...aPt(p([c.lon, c.lat])) })),
    lima: aPt(p(LIMA_LONLAT)),
  };
}, [p]);

/** El fondo del mapa: mar achurado, tierra en luz, el virreinato en ocre, la costa en tinta y el lago como el mar. */
export const FondoMapaCorr: React.FC<{ geo: ReturnType<typeof useMapaCorr>; id: string; escala?: number }> = ({ geo, id, escala = 1 }) => (
  <g>
    <defs>
      <pattern id={`${id}-agua`} width={12} height={12} patternUnits="userSpaceOnUse">
        <rect x={0} y={0} width={12} height={12} fill={TINTA.papel} />
        <line x1={0} y1={6} x2={12} y2={6} stroke={LAVADO.l3} strokeWidth={1.6} />
      </pattern>
    </defs>
    <rect x={-200} y={-200} width={1480} height={2320} fill={`url(#${id}-agua)`} />
    {/* aguas: dos anillos anchos bajo la costa, como en el mapa del virreinato */}
    <path d={geo.tierra} fill="none" stroke={TINTA.papel} strokeWidth={46 * escala} strokeLinejoin="round" />
    <path d={geo.tierra} fill="none" stroke={LAVADO.l2} strokeWidth={20 * escala} strokeLinejoin="round" />
    <path d={geo.tierra} fill={TINTA.luz} />
    <path d={geo.virr} fill={FONDO2.ocre} />
    <path d={geo.tierra} fill="none" stroke={TINTA.tinta} strokeWidth={4.5 * escala} strokeLinejoin="round" />
    {/* el lago: anillo de agua por dentro y el mismo achurado */}
    <path d={geo.lago} fill={`url(#${id}-agua)`} />
    <path d={geo.lago} fill="none" stroke={LAVADO.l2} strokeWidth={14 * escala} strokeLinejoin="round" />
    <path d={geo.lago} fill="none" stroke={TINTA.tinta} strokeWidth={4 * escala} strokeLinejoin="round" />
    <path d={geo.reticula} fill="none" stroke={LAVADO.l3} strokeWidth={2} strokeDasharray="10 8" />
  </g>
);

/** el punto donde un rayo Lima → corregimiento entra al cuadro (fracción del rayo) */
const entrada = (a: Pt, b: Pt) => {
  let t = 0;
  for (let i = 0; i <= 200; i++) {
    t = i / 200;
    const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
    if (x >= -30 && y >= -30) break;
  }
  return t;
};

/**
 * P10 · «Debajo, en cada provincia»: el mapa del sur andino. En «Debajo» el mando sale de Lima (fuera de cuadro, al oeste) en
 * rayos rectos, uno por corregimiento (dependían del virrey, no unos de otros); cada rayo llega a su pueblo y ahí se asienta un
 * punto de tinta. Llegan en cascada alrededor de «cada provincia». En «provincia», el rótulo «corregimientos» (el nombre de la
 * provincia en 1696: el dato que la voz no dice). Después, Paucarcolla se marca con un anillo: el corregidor del plano siguiente es el
 * de Paucarcolla (ver ELEGIDO).
 */
export const MapaCorregimientos: React.FC<{
  f: number;
  /** cuadro (V3) de «Debajo», de «provincia» y del fin del plano */
  debajo: number; provincia: number; fin: number;
  Rotulo: React.FC<{ id: string; x: number; y: number; texto: string; linea2?: string; ancla?: Pt; k: number }>;
}> = ({ f, debajo, provincia, fin, Rotulo }) => {
  const p = useMemo(() => proyCorr(), []);
  const geo = useMapaCorr(p);
  const n = geo.puntos.length;
  // los rayos: salen 5 c después del corte (primero se ve el mapa quieto), en cascada de 1,6 c; 24 c cada uno, natural.
  // Llegan entre ~792 y ~811 (V3): la cascada cubre «cada provincia» (795–803).
  const rayos = geo.puntos.map((q, i) => {
    const sale = debajo + 5 + 1.6 * i;
    const k0 = entrada(geo.lima, q);
    const k = tramo(f, sale, 24, 'natural');
    return { q, k0, k, llega: sale + 24 };
  });
  const elegido = geo.puntos.find((q) => q.id === ELEGIDO)!;
  const kAnillo = tramo(f, provincia + 14, 8, 'ligero');
  const kLima = tramo(f, debajo + 2, 8, 'ligero');
  // «Lima» se escribe junto al abanico, en el borde izquierdo, a la altura media de las entradas
  const yLima = rayos.reduce((s, r) => s + (geo.lima.y + (r.q.y - geo.lima.y) * (-geo.lima.x / (r.q.x - geo.lima.x))), 0) / n;
  void fin;
  return (
    <g>
      <FondoMapaCorr geo={geo} id="v4c-p10" />
      {/* los rayos del mando: tinta, finos (son trece); se dibujan de la entrada al cuadro hacia el pueblo */}
      {rayos.map((r, i) => {
        if (r.k <= 0.002) return null;
        const desde = { x: geo.lima.x + (r.q.x - geo.lima.x) * r.k0, y: geo.lima.y + (r.q.y - geo.lima.y) * r.k0 };
        const x = desde.x + (r.q.x - desde.x) * r.k, y = desde.y + (r.q.y - desde.y) * r.k;
        // al llegar, el rayo se aclara (queda como rastro): manda el punto, no la línea
        const op = 0.85 - 0.6 * tramo(f, r.llega + 2, 10, 'natural');
        return <line key={i} x1={desde.x} y1={desde.y} x2={x} y2={y} stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" opacity={op} />;
      })}
      {/* los puntos: se asientan al llegar su rayo (se pasan y vuelven) */}
      {rayos.map((r, i) => {
        const k = tramo(f, r.llega - 1, 6, 'ligero');
        if (k <= 0.002) return null;
        const pasa = 1 + 0.35 * Math.sin(Math.PI * clamp(k));
        return (
          <g key={i}>
            <circle cx={r.q.x} cy={r.q.y} r={14 * pasa} fill={TINTA.luz} />
            <circle cx={r.q.x} cy={r.q.y} r={10 * pasa} fill={TINTA.tinta} />
          </g>
        );
      })}
      {/* los nombres: rotulación del mapa (cursiva de lugar, con halo de papel), cada uno con su punto. No son rótulos de dato
          sino la toponimia del mapa, como «Mar del Sur» en el del virreinato (excepción de saturación declarada en provincias_v4c.md) */}
      {rayos.map((r, i) => {
        const k = tramo(f, r.llega + 1, 6, 'ligero');
        if (k <= 0.002 || r.q.id === ELEGIDO) return null;
        return (
          <text key={i} x={r.q.x + r.q.et[0]} y={r.q.y + r.q.et[1]} textAnchor={r.q.et[2]} fontFamily={fuente.imprentaItalica} fontSize={32}
            fill={TINTA.tinta} stroke={FONDO2.ocre} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round" opacity={k}>{r.q.nombre}</text>
        );
      })}
      {/* el elegido (Paucarcolla): el anillo (como el de Lima en el mapa del virreinato) y su nombre más grande, en versalitas de imprenta */}
      {kAnillo > 0.002 ? (
        <g opacity={clamp(kAnillo * 2)}>
          <circle cx={elegido.x} cy={elegido.y} r={22 + 10 * kAnillo} fill="none" stroke={TINTA.tinta} strokeWidth={5} />
          <text x={elegido.x + elegido.et[0]} y={elegido.y + elegido.et[1]} textAnchor="end" fontFamily={fuente.imprenta} fontSize={46}
            fill={TINTA.tinta} stroke={FONDO2.ocre} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round" letterSpacing="0.04em">{elegido.nombre}</text>
        </g>
      ) : null}
      {/* «Lima», nombre de lugar en cursiva, con la flecha hacia afuera del cuadro: el mando entra desde ahí */}
      <text x={30} y={yLima - 40} fontFamily={fuente.imprentaItalica} fontSize={50} fill={TINTA.tinta} opacity={kLima}>‹ Lima</text>
      <Rotulo id="v4c-p10-corr" texto="corregimientos" x={330} y={300} k={tramo(f, provincia + 2, 10, 'ligero')} />
    </g>
  );
};

/**
 * Q1–Q3 · el medallón de «su provincia»: el mismo mapa, de cerca, con Paucarcolla (su cabecera, Puno) al centro y su anillo. Reemplaza el contorno
 * punteado inventado. `k` = entrada (0–1).
 */
export const MedallonProvincia: React.FC<{ x: number; y: number; r: number; k: number; id: string }> = ({ x, y, r, k, id }) => {
  const elegido = CORREGIMIENTOS.find((c) => c.id === ELEGIDO)!;
  const p = useMemo(() => proyCorr(520, [elegido.lon, elegido.lat - 0.07], [x, y]), [x, y, elegido.lon, elegido.lat]);
  const geo = useMapaCorr(p);
  if (k <= 0.002) return null;
  const q = geo.puntos.find((c) => c.id === ELEGIDO)!;
  const s = 0.86 + 0.14 * k;
  return (
    <g opacity={clamp(k * 1.6)} transform={`translate(${x} ${y}) scale(${s.toFixed(4)}) translate(${-x} ${-y})`}>
      <defs>
        <clipPath id={`${id}-clip`}><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      <circle cx={x} cy={y} r={r + 10} fill={TINTA.tinta} />
      <g clipPath={`url(#${id}-clip)`}>
        <FondoMapaCorr geo={geo} id={id} escala={1.4} />
        {geo.puntos.filter((c) => c.id !== ELEGIDO && Math.hypot(c.x - x, c.y - y) < r - 12).map((c) => (
          <circle key={c.id} cx={c.x} cy={c.y} r={9} fill={TINTA.tinta} opacity={0.75} />
        ))}
        <circle cx={q.x} cy={q.y} r={16} fill={TINTA.luz} />
        <circle cx={q.x} cy={q.y} r={12} fill={TINTA.tinta} />
        <circle cx={q.x} cy={q.y} r={30} fill="none" stroke={TINTA.tinta} strokeWidth={5} />
        <text x={q.x} y={q.y + 78} textAnchor="middle" fontFamily={fuente.imprentaItalica} fontSize={44} fill={TINTA.tinta}
          stroke={TINTA.luz} strokeWidth={8} paintOrder="stroke">{CORREGIMIENTOS.find((c) => c.id === ELEGIDO)!.nombre}</text>
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={TINTA.tinta} strokeWidth={6} />
    </g>
  );
};
