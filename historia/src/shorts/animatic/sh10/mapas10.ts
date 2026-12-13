/**
 * sh10 · propuestas · la geometría de los MAPAS (Natural Earth por `world-atlas`, dominio público, paquete ISC). Nada de contornos
 * inventados: cada mapa es una proyección Mercator de las costas reales, con el mismo fondo de sh03 (`FondoMapaCorr`: mar
 * achurado, dos anillos de aguas, tierra en luz, la región que importa en ocre, costa en tinta).
 *  - costa del Perú (Lima, Callao y Pisco): `land-10m` (a 560 px por grado, la de 50 m se ve en escalones);
 *  - Sudamérica (apertura): la de sh03 (`MapaVirreinato`, 50 m, la misma unión de países de 1696);
 *  - España y Francia: `countries-50m` (las dos en ocre; la frontera de los Pirineos punteada: es la de hoy, casi la de 1659);
 *  - el Atlántico, Lima → Madrid: `land-50m`.
 * Coordenadas de los lugares (pueblo o ciudad de hoy, redondeadas a 0,01°): [VERIFICAR] contra un nomenclátor, como en sh03.
 */
import { geoArea, geoBounds, geoGraticule, geoGraticule10, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import type { FeatureCollection, MultiLineString, MultiPolygon } from 'geojson';
import { feature, merge, mesh } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import paises50 from 'world-atlas/countries-50m.json';
import tierra10 from 'world-atlas/land-10m.json';
import tierra50 from 'world-atlas/land-50m.json';

export type Pt = { x: number; y: number };
export type LonLat = [number, number];

/** los lugares que nombra la voz */
export const LUGAR = {
  lima: [-77.03, -12.05] as LonLat,
  callao: [-77.15, -12.06] as LonLat,
  pisco: [-76.22, -13.71] as LonLat,
  barcelona: [2.17, 41.39] as LonLat,
  /** la corte de Luis XIV estaba en Versalles (a 17 km de París) */
  versalles: [2.13, 48.8] as LonLat,
  madrid: [-3.7, 40.42] as LonLat,
} as const;

const sinIslitas = (fc: FeatureCollection<MultiPolygon>, min: number): FeatureCollection<MultiPolygon> => ({
  ...fc,
  features: fc.features.map((ft) => ({
    ...ft,
    geometry: { ...ft.geometry, coordinates: ft.geometry.coordinates.filter((pol) => geoArea({ type: 'Polygon', coordinates: pol }) > min) },
  })),
});
const T10 = tierra10 as unknown as Topology<{ land: GeometryCollection }>;
const T50 = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
/**
 * La costa del Perú a 1:10 m, solo los polígonos que tocan la caja 82–70° O · 20–4° S. Sin este filtro, la Antártida (que en
 * Mercator llega al infinito) o Eurasia (que cruza el antimeridiano) barren la pantalla y la tierra cubre también el mar
 * (visto en la 1.ª y 2.ª pasada).
 */
const CAJA_PERU = { o: -82, e: -70, s: -20, n: -4 };
const TIERRA10_TODA = feature(T10, T10.objects.land) as unknown as FeatureCollection<MultiPolygon>;
const TIERRA10: FeatureCollection<MultiPolygon> = {
  ...TIERRA10_TODA,
  features: TIERRA10_TODA.features.map((ft) => ({
    ...ft,
    geometry: {
      ...ft.geometry,
      coordinates: ft.geometry.coordinates.filter((pol) => {
        const [[o, s], [e, n]] = geoBounds({ type: 'Polygon', coordinates: pol });
        // fuera los polígonos que dan la vuelta al mundo (Eurasia cruza el antimeridiano: su caja va de −180 a 180 y su
        // proyección barría toda la pantalla)
        return o < e && e - o < 180 && e >= CAJA_PERU.o && o <= CAJA_PERU.e && n >= CAJA_PERU.s && s <= CAJA_PERU.n;
      }),
    },
  })),
};
/** a la escala del Atlántico, sin islas de menos de ~1 000 km² (como el mapa del virreinato) */
const TIERRA50 = sinIslitas(feature(T50, T50.objects.land) as unknown as FeatureCollection<MultiPolygon>, 2.5e-5);
const PAISES = paises50 as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;

/** el objeto que pide `FondoMapaCorr` (de sh03): solo usa tierra, virr (la región en ocre), lago y retícula */
export type Geo10 = { tierra: string; virr: string; lago: string; reticula: string; puntos: never[]; lima: Pt; frontera: string };

const aPt = (p: [number, number] | null): Pt => ({ x: p?.[0] ?? 0, y: p?.[1] ?? 0 });
/** `recorte`: con la caja de la pantalla (mapas grandes); sin ella en la costa a 1:10 m, porque el recorte de d3 invertía el
 *  continente y pintaba de tierra también el mar (1.ª y 2.ª pasada: todo en ocre) */
export const proyeccion = (pxGrado: number, centro: LonLat, en: [number, number], recorte = true): GeoProjection => {
  const p = geoMercator().scale((pxGrado * 180) / Math.PI).center(centro).translate(en);
  return recorte ? p.clipExtent([[-60, -60], [1140, 1980]]) : p;
};

/* ─────────── la costa del Perú: Lima, el Callao y Pisco (láminas 1 y 5) ─────────── */
export const geoCostaPeru = (p: GeoProjection): Geo10 => {
  const camino = geoPath(p);
  const tierra = camino(TIERRA10) ?? '';
  return {
    // todo lo que entra en este recorte es tierra del Perú: el ocre del virreinato va encima de toda la tierra
    tierra, virr: tierra, lago: '', reticula: camino(geoGraticule().step([1, 1])()) ?? '', puntos: [], lima: aPt(p(LUGAR.lima)), frontera: '',
  };
};

/* ─────────── España y Francia (lámina 3) ─────────── */
const ESP = '724', FRA = '250', AND = '020';
const DOS = new Set([ESP, FRA, AND]);
export const geoEspanaFrancia = (p: GeoProjection): Geo10 => {
  const camino = geoPath(p);
  const dos: MultiPolygon = merge(PAISES, PAISES.objects.countries.geometries.filter((g) => DOS.has(String(g.id))) as never);
  // la frontera de los Pirineos (España–Francia y Andorra): la de hoy
  const pirineos = mesh(PAISES, PAISES.objects.countries, (a, b) => a !== b && DOS.has(String(a.id)) && DOS.has(String(b.id))) as MultiLineString;
  // y las fronteras de los dos con lo demás (Portugal, Italia, Suiza, Bélgica…): solo para que se vea dónde termina el ocre
  const resto = mesh(PAISES, PAISES.objects.countries, (a, b) => a !== b && DOS.has(String(a.id)) !== DOS.has(String(b.id))) as MultiLineString;
  return {
    tierra: camino(TIERRA50) ?? '', virr: camino(dos) ?? '', lago: '', reticula: camino(geoGraticule10()) ?? '', puntos: [],
    lima: { x: 0, y: 0 }, frontera: (camino(pirineos) ?? '') + (camino(resto) ?? ''),
  };
};

/* ─────────── el Atlántico: de Lima a Madrid (lámina 7) ─────────── */
const VIRREINATO_1696 = new Set(['591', '170', '218', '604', '068', '600', '152', '032', '858']);
export const geoAtlantico = (p: GeoProjection): Geo10 => {
  const camino = geoPath(p);
  const virr: MultiPolygon = merge(PAISES, PAISES.objects.countries.geometries.filter((g) => VIRREINATO_1696.has(String(g.id))) as never);
  const esp: MultiPolygon = merge(PAISES, PAISES.objects.countries.geometries.filter((g) => String(g.id) === ESP) as never);
  return {
    tierra: camino(TIERRA50) ?? '', virr: (camino(virr) ?? '') + (camino(esp) ?? ''), lago: '', reticula: camino(geoGraticule10()) ?? '',
    puntos: [], lima: aPt(p(LUGAR.lima)), frontera: '',
  };
};

export const en = (p: GeoProjection, ll: LonLat): Pt => aPt(p(ll));
