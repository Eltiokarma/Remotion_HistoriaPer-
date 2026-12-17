import { geoGraticule10, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson';
import { useContext, useMemo } from 'react';
import { feature, merge } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import paises50 from 'world-atlas/countries-50m.json';
import tierra50 from 'world-atlas/land-50m.json';
import { clamp, mix, tramo } from '../../../direction/anim';
import { azar } from '../../../direction/azar';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { MAPA } from './beats';
import { LAVADO } from './Lima';
import { MapaVirreinato } from './MapaVirreinato';
import { medidaRotulo } from './personajes2/Rotulo2';
import { FONDO2 } from './personajes2/Personaje2';
import titicaca from './titicaca_ne50.json';
import { VarianteSh03 } from './variante';

/**
 * sh03 · LOS CORREGIMIENTOS DEL VIRREINATO.
 * V4c (Karma, 2026-12-13: «pon las provincias reales del virreinato Perú de esa época»): en 1696 la «provincia» de un corregidor
 * era un CORREGIMIENTO. V4e (Karma, 2026-12-13: «Debes de poner el mapa del virreinato del Perú y poner los corregimientos, no solo
 * los de Puno»): P10 pasa del mapa del sur andino al MAPA DEL VIRREINATO ENTERO (el de la apertura, `MapaVirreinato`) con los
 * corregimientos de las audiencias de Lima, Charcas y Quito.
 *
 * No hay un mapa de dominio público con los límites de 1696 que se pueda calcar con garantía, así que NO se dibujan bordes: cada
 * corregimiento es un punto en su cabecera (o, si no se halló la de la época, en el pueblo que le da nombre o en la capital actual
 * de la provincia homónima: `verificar`). Fuentes y lo que queda [VERIFICAR]: `videos/shorts/ep1/sh03/biblia.md` (Registro,
 * 2026-12-13 · V4c y V4e), `videos/shorts/ep1/sh03/v4/provincias_v4c.md` y `corregimientos_v4e.md`.
 *
 * Las coordenadas son las del pueblo actual, redondeadas a 0,01°, de memoria del agente: [VERIFICAR] contra un nomenclátor (no se
 * pudo abrir uno en la sesión). En el mapa del virreinato (16,8 px por grado en el cuadro 0; ×2,6 al final de P10) 0,1° son 2–5 px.
 */

export type Audiencia = 'lima' | 'charcas' | 'quito';
/** Un corregimiento: nombre, el punto (lon, lat) donde se marca y qué es ese punto. */
export type Corregimiento = {
  id: string;
  nombre: string;
  lon: number;
  lat: number;
  /** el pueblo del punto */
  pueblo: string;
  audiencia: Audiencia;
  /** true si la cabecera de 1696 no está confirmada por una fuente (el punto es el pueblo homónimo o la capital actual) */
  verificar: boolean;
};

const C = (id: string, nombre: string, pueblo: string, lon: number, lat: number, audiencia: Audiencia, verificar = true): Corregimiento =>
  ({ id, nombre, pueblo, lon, lat, audiencia, verificar });

/**
 * AUDIENCIA DE LIMA · los 48 corregimientos de sus cinco tenencias de gobierno hacia 1776 (Wikipedia en español, «Real Audiencia de
 * Lima», vista solo en el buscador [EXT]; el total, 48, lo da la misma entrada). Que la lista fuera la misma en 1696 es INFERIDO: los
 * corregimientos duran de Toledo (1570s) a las intendencias (1784), pero alguno pudo crearse, partirse o unirse entre 1696 y 1776.
 * Apoyo independiente para el área del Perú actual: Seminario 2016, pp. 1241–1242 (provincias de 1827 «sobre la base del mapa de
 * corregimientos del siglo XVIII» de Tantaleán 2011, p. 256), que en la bibliografía del repo nombra casi todos.
 */
const LIMA: Corregimiento[] = [
  // tenencia de Lima (15)
  C('lima', 'Cercado de Lima', 'Lima', -77.04, -12.05, 'lima', false),
  C('chancay', 'Chancay', 'Chancay', -77.27, -11.57, 'lima'),
  C('canta', 'Canta', 'Canta', -76.62, -11.47, 'lima'),
  C('huarochiri', 'Huarochirí', 'Huarochirí', -76.23, -12.14, 'lima'),
  C('yauyos', 'Yauyos', 'Yauyos', -75.91, -12.46, 'lima'),
  C('canete', 'Cañete', 'Cañete', -76.39, -13.08, 'lima'),
  C('ica', 'Ica', 'Ica', -75.73, -14.07, 'lima'),
  C('santa', 'Santa', 'Santa', -78.62, -8.98, 'lima'),
  C('huaylas', 'Huaylas', 'Huaraz', -77.53, -9.53, 'lima'),
  C('conchucos', 'Conchucos', 'Huari', -77.17, -9.35, 'lima'),
  C('cajatambo', 'Cajatambo', 'Cajatambo', -76.99, -10.47, 'lima'),
  C('huamalies', 'Huamalíes', 'Llata', -76.82, -9.55, 'lima'),
  C('huanuco', 'Huánuco', 'Huánuco', -76.24, -9.93, 'lima'),
  C('tarma', 'Tarma', 'Tarma', -75.69, -11.42, 'lima'),
  C('jauja', 'Jauja', 'Jauja', -75.5, -11.77, 'lima'),
  // tenencia de Trujillo (7)
  C('trujillo', 'Trujillo', 'Trujillo', -79.03, -8.11, 'lima', false),
  C('sana', 'Saña o Lambayeque', 'Saña', -79.58, -6.92, 'lima'),
  C('piura', 'Piura', 'Piura', -80.63, -5.19, 'lima'),
  C('cajamarca', 'Cajamarca', 'Cajamarca', -78.51, -7.16, 'lima'),
  C('pataz', 'Cajamarquilla o Pataz', 'Pataz', -77.6, -7.78, 'lima'),
  C('chachapoyas', 'Chachapoyas', 'Chachapoyas', -77.87, -6.23, 'lima'),
  C('luya', 'Luya y Chillaos', 'Lamud', -77.93, -6.14, 'lima'),
  // tenencia de Arequipa (6)
  C('arequipa', 'Arequipa', 'Arequipa', -71.54, -16.4, 'lima', false),
  C('camana', 'Camaná', 'Camaná', -72.71, -16.62, 'lima'),
  C('condesuyos', 'Condesuyos', 'Chuquibamba', -72.65, -15.84, 'lima'),
  C('caylloma', 'Caylloma', 'Caylloma', -71.77, -15.19, 'lima'),
  C('moquegua', 'Moquegua', 'Moquegua', -70.94, -17.19, 'lima'),
  C('arica', 'Arica', 'Arica', -70.31, -18.48, 'lima'),
  // tenencia de Huamanga (8)
  C('huamanga', 'Huamanga', 'Huamanga', -74.22, -13.16, 'lima', false),
  C('huanta', 'Huanta', 'Huanta', -74.25, -12.94, 'lima'),
  C('huancavelica', 'Huancavelica', 'Huancavelica', -74.98, -12.79, 'lima'),
  C('angaraes', 'Angaraes', 'Lircay', -74.72, -12.98, 'lima'),
  C('castrovirreyna', 'Castrovirreyna', 'Castrovirreyna', -75.31, -13.28, 'lima'),
  C('vilcas', 'Vilcashuamán', 'Vilcashuamán', -73.95, -13.65, 'lima'),
  C('lucanas', 'Lucanas', 'Puquio', -74.13, -14.7, 'lima'),
  C('parinacochas', 'Parinacochas', 'Coracora', -73.78, -15.02, 'lima'),
  // tenencia del Cuzco (12)
  C('cuzco', 'Cuzco', 'Cuzco', -71.97, -13.52, 'lima', false),
  C('quispicanchis', 'Quispicanchis', 'Urcos', -71.62, -13.69, 'lima'),
  C('canas', 'Canas y Canchis o Tinta', 'Tinta', -71.41, -14.14, 'lima'),
  C('abancay', 'Abancay', 'Abancay', -72.88, -13.63, 'lima'),
  C('chumbivilcas', 'Chumbivilcas', 'Santo Tomás', -72.08, -14.45, 'lima'),
  C('calca', 'Calca y Lares', 'Calca', -71.96, -13.32, 'lima'),
  C('andahuaylas', 'Andahuaylas', 'Andahuaylas', -73.39, -13.66, 'lima'),
  C('cotabambas', 'Cotabambas', 'Tambobamba', -72.17, -13.94, 'lima'),
  C('aymaraes', 'Aymaraes', 'Chalhuanca', -73.25, -14.29, 'lima'),
  C('paruro', 'Chilques y Masques o Paruro', 'Paruro', -71.84, -13.76, 'lima'),
  C('paucartambo', 'Paucartambo', 'Paucartambo', -71.6, -13.32, 'lima'),
  C('urubamba', 'Urubamba', 'Urubamba', -72.12, -13.3, 'lima'),
];

/**
 * AUDIENCIA DE CHARCAS · 27 corregimientos en el s. XVIII según la Wikipedia en español («Provincia de Charcas», vista solo en el
 * buscador [EXT]), agrupados por diócesis en «Real Audiencia de Charcas» (espejo kiwix de la Wikipedia en recursos.mec.edu.py, visto
 * solo en el buscador [EXT]): La Plata (Oruro, Paria, Carangas, Chayanta, Cochabamba, Porco, Tarija, Tomina, Yamparaes, Lipes,
 * Atacama, Apolobamba, Pilaya y Paspaya, Pomabamba, y La Plata–Potosí), La Paz (Larecaja, Sicasica, Pacajes, Omasuyos, Chucuito y
 * Paucarcolla), Santa Cruz (Mizque) y el obispado del Cuzco (Lampa, Azángaro, Carabaya, que la entrada de la Audiencia de Lima pone
 * bajo Charcas). Chichas, en la lista de los que dependían de La Plata hacia 1629 (Wikipedia en inglés, «Corregimiento of Potosí»,
 * buscador [EXT]). Los seis del Collao y La Paz ya tenían fuente en la V4c (Cole 1985; Gil Montero 2016/2017). Aquí salen 28 puntos
 * (La Plata y Potosí van separados; La Paz, de la V4c; se suma Chichas): la cuenta exacta de 1696 queda [VERIFICAR] y no se escribe en pantalla.
 */
const CHARCAS: Corregimiento[] = [
  // el Collao y La Paz (los trece de la V4c que no son del Cuzco)
  C('lampa', 'Lampa', 'Lampa', -70.37, -15.36, 'charcas', false),
  C('azangaro', 'Azángaro', 'Azángaro', -70.2, -14.91, 'charcas', false),
  C('carabaya', 'Carabaya', 'Crucero', -70.02, -14.36, 'charcas'),
  C('paucarcolla', 'Paucarcolla', 'Puno (cabecera desde 1668)', -70.02, -15.84, 'charcas', false),
  C('chucuito', 'Chucuito', 'Chucuito', -69.89, -15.89, 'charcas', false),
  C('omasuyos', 'Omasuyos', 'Achacachi', -68.68, -16.05, 'charcas'),
  C('larecaja', 'Larecaja', 'Sorata', -68.65, -15.77, 'charcas'),
  C('pacajes', 'Pacajes', 'Caquiaviri', -68.6, -17.03, 'charcas'),
  C('lapaz', 'La Paz', 'La Paz', -68.15, -16.5, 'charcas', false),
  C('sicasica', 'Sicasica', 'Sicasica', -67.73, -17.33, 'charcas', false),
  C('apolobamba', 'Apolobamba', 'Apolo', -68.41, -14.72, 'charcas'),
  // arzobispado de La Plata
  C('laplata', 'La Plata', 'La Plata (Sucre)', -65.26, -19.04, 'charcas', false),
  C('potosi', 'Potosí', 'Potosí', -65.75, -19.58, 'charcas', false),
  C('oruro', 'Oruro', 'Oruro', -67.11, -17.97, 'charcas', false),
  C('paria', 'Paria', 'Paria', -67.0, -17.87, 'charcas'),
  C('carangas', 'Carangas', 'Corque', -67.68, -18.35, 'charcas'),
  C('chayanta', 'Chayanta', 'Chayanta', -66.42, -18.45, 'charcas'),
  C('cochabamba', 'Cochabamba', 'Cochabamba', -66.16, -17.39, 'charcas', false),
  C('porco', 'Porco', 'Porco', -65.95, -19.83, 'charcas'),
  C('chichas', 'Chichas', 'Tupiza', -65.72, -21.44, 'charcas'),
  C('lipes', 'Lipes', 'San Antonio de Lípez', -66.9, -21.8, 'charcas'),
  C('atacama', 'Atacama', 'San Pedro de Atacama', -68.2, -22.91, 'charcas'),
  C('tarija', 'Tarija', 'Tarija', -64.73, -21.53, 'charcas', false),
  C('pilaya', 'Pilaya y Paspaya', 'Camargo (Cinti)', -65.21, -20.64, 'charcas'),
  C('yamparaes', 'Yamparaes', 'Yamparáez', -65.12, -19.19, 'charcas'),
  C('tomina', 'Tomina', 'Tomina', -64.37, -19.18, 'charcas'),
  C('pomabamba', 'Pomabamba', 'Azurduy', -64.42, -20.1, 'charcas'),
  // obispado de Santa Cruz
  C('mizque', 'Mizque', 'Mizque', -65.34, -17.94, 'charcas'),
];

/**
 * AUDIENCIA DE QUITO · Quito, Otavalo, Ibarra, Latacunga, Riobamba, Chimbo, Cuenca y Loja en la sierra y Guayaquil en la costa
 * (EcuRed, «Real Audiencia de Quito», vista solo en el buscador [EXT]). La entrada NO fecha la lista: que sean los de 1696 es
 * inferido ([VERIFICAR] con Phelan 1967 o Ponce Leiva). Riobamba va en su sitio anterior al terremoto de 1797 (Cajabamba).
 * Las gobernaciones (Popayán, Quijos, Jaén, Maynas, Esmeraldas) no son corregimientos: no se marcan.
 */
const QUITO: Corregimiento[] = [
  C('quito', 'Quito', 'Quito', -78.51, -0.22, 'quito', false),
  C('otavalo', 'Otavalo', 'Otavalo', -78.26, 0.23, 'quito', false),
  C('ibarra', 'Ibarra', 'Ibarra', -78.12, 0.35, 'quito', false),
  C('latacunga', 'Latacunga', 'Latacunga', -78.62, -0.93, 'quito', false),
  C('riobamba', 'Riobamba', 'Cajabamba (Riobamba antigua)', -78.77, -1.7, 'quito'),
  C('chimbo', 'Chimbo', 'San José de Chimbo', -79.04, -1.68, 'quito'),
  C('cuenca', 'Cuenca', 'Cuenca', -79.0, -2.9, 'quito', false),
  C('loja', 'Loja', 'Loja', -79.2, -4.0, 'quito', false),
  C('guayaquil', 'Guayaquil', 'Guayaquil', -79.89, -2.19, 'quito', false),
];

/**
 * Los 85 puntos (48 + 28 + 9). Quedan SIN puntos, a propósito y declarado: Chile, Tucumán, Paraguay, Buenos Aires, Panamá y Santa Fe
 * (no se halló en la sesión una lista citable de sus corregimientos para 1696); el ocre del virreinato sigue diciendo que eran parte.
 */
export const CORREGIMIENTOS: Corregimiento[] = [...LIMA, ...CHARCAS, ...QUITO];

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

/** la misma proyección que `MapaVirreinato`, con Lima en el origen (px del mapa sin zoom) */
const proyVirr = () => geoMercator().scale(MAPA.k0).center([MAPA.lima.lon, MAPA.lima.lat]).translate([0, 0]);

/** P10: zoom final alrededor de Lima, el mismo ×2,6 de P7 («Arriba, en Lima»): entran de Quito a Tarija y Paucarcolla queda en el
 *  centro-derecha. Con ×3 Quito tocaba el rótulo «corregimientos» y el sur se salía. */
const ZOOM_P10 = 2.6;
/** los dos rótulos (px de pantalla, esquina superior izquierda), elegidos para no tapar ningún punto con zoom ≤ 2,6 (comprobado
 *  con la proyección: ninguno de los 85 cae a menos de 14 px de las cajas ni del hilo, salvo Chucuito, pegado a Puno) */
const ROT_CORR = { x: 96, y: 140 };
const ROT_ELEGIDO = { x: 640, y: 800 };

/**
 * Variante `ciudades` (parte 2, Karma 2026-12-16: «tienes que poner 5 importantes, para que la gente vea y diga: oye, mira, mi ciudad
 * era una provincia… ¿por qué no una en Puno?»). Cinco cabeceras de corregimiento que la gente reconoce hoy, de norte a sur (el
 * orden en que el ojo las recorre); se rotulan con el nombre de la CIUDAD, que es lo que marca el punto. Puno era la cabecera del
 * corregimiento de Paucarcolla desde 1668 (`biblia.md`), así que el punto de Paucarcolla se rotula «Puno» y conserva su anillo.
 * `dx`, `dy`: dónde va la caja respecto del punto (px de pantalla, con el mapa ya en ×2,6); se miran en la hoja de cuadros.
 * Excepción declarada: con «corregimientos» son seis rótulos encendidos (la regla dice cuatro); lo pidió Karma y entran de a uno.
 */
const CIUDADES: { id: string; texto: string; dx: number; dy: number }[] = [
  { id: 'trujillo', texto: 'Trujillo', dx: 40, dy: -100 },
  { id: 'cuzco', texto: 'Cuzco', dx: 50, dy: -120 },
  { id: 'arequipa', texto: 'Arequipa', dx: -330, dy: 40 },
  { id: 'paucarcolla', texto: 'Puno', dx: 60, dy: -110 },
  { id: 'lapaz', texto: 'La Paz', dx: 40, dy: 50 },
];

/**
 * P10 · «Debajo, en cada provincia, mandaba un corregidor» (V4e, Karma 2026-12-13: «Debes de poner el mapa del virreinato del Perú
 * y poner los corregimientos, no solo los de Puno»). El MISMO mapa del virreinato de la apertura y de P7 (Sudamérica entera, el ocre
 * de 1696, Lima con su punto y su anillo en el mismo lugar de pantalla), para que se reconozca.
 *
 * Beats (cuadros V3; d = «Debajo»):
 * | Pieza | Papel | Arranca | Dura | Movimiento y peso | Relación |
 * | pulso de Lima | protagonista (el mando sale de Lima) | d+2 | 26 | anillo que se abre desde Lima, natural, se apaga al abrirse | — |
 * | 85 puntos | protagonista (en CADA provincia) | al pasar el pulso | 5 | se asientan (se pasan y vuelven), ligero | enganchados al pulso: cada uno cae cuando el anillo llega a su distancia (+ azar ±7 px, semilla) |
 * | cámara | apoyo (recorrer hacia el sur andino) | d+26 | 28 | ×1 → ×2,6 alrededor de Lima, pesado | en serie con el pulso (empieza cuando ya llegó casi a todo) |
 * | «corregimientos» | apoyo (el nombre de la provincia en 1696) | provincia+2 | 10 | rótulo que se escribe | sin hilo: nombra a todos los puntos |
 * | hilo Lima → Paucarcolla | apoyo (el mando que llega al corregidor del plano siguiente) | d+50 | 10 | arco, ligero | en serie con la cámara (empieza cuando ya frenó) |
 * | anillo y rótulo «Paucarcolla» | protagonista final (el ojo termina ahí) | d+57 | 9 | ligero | al llegar el hilo |
 * Sin movimiento, a propósito: los puntos no laten después de asentarse; no hay rayos a los 85 (serían una telaraña); no se rotulan
 * los demás nombres (en 2,7 s no se leen: se lee que son muchos, y el ojo termina en Paucarcolla); Lima no se rotula de nuevo (lo
 * hizo P7 en el mismo punto de pantalla).
 */
export const MapaCorregimientos: React.FC<{
  f: number;
  /** cuadro (V3) de «Debajo», de «provincia» y del fin del plano */
  debajo: number; provincia: number; fin: number;
  Rotulo: React.FC<{ id: string; x: number; y: number; texto: string; linea2?: string; ancla?: Pt; k: number }>;
  /** zoom al que llega la cámara (la parte 2 usa 2,35 para que entren todos los puntos encima del panel del corregidor) */
  zoomFin?: number;
  /** reloj (cuadros) de la cartela y el «Mar del Sur» del mapa de base; la parte 2 abre con este mismo mapa (ronda 6) y los muestra */
  fVirr?: number;
}> = ({ f, debajo, provincia, fin, Rotulo, zoomFin = ZOOM_P10, fVirr = 10_000 }) => {
  const L = MAPA.pantalla;
  const { ciudades } = useContext(VarianteSh03);
  const puntos = useMemo(() => {
    const p = proyVirr();
    const r = azar(1696);
    return CORREGIMIENTOS.map((c) => {
      const q = aPt(p([c.lon, c.lat]));
      // distancia a Lima (px del mapa sin zoom) con un poco de azar: los que están a la misma distancia no caen juntos
      return { ...c, q, dist: Math.hypot(q.x, q.y) + (c.id === 'lima' ? 0 : r.rango(-7, 7)) };
    });
  }, []);
  const RMAX = Math.max(...puntos.map((c) => c.dist)) + 14;
  // el pulso: un anillo que se abre desde Lima (natural, 26 c) y se apaga mientras se abre
  const kPulso = tramo(f, debajo + 2, 26, 'natural');
  const rPulso = RMAX * kPulso;
  // la cámara: de ×1 (el virreinato entero, como en la apertura) a ×2,6 alrededor de Lima, pesada (arranca despacio y frena)
  const z = Math.exp(Math.log(zoomFin) * tramo(f, debajo + 26, 28, 'pesado'));
  const aPantalla = (q: Pt): Pt => ({ x: L.x + z * q.x, y: L.y + z * q.y });
  const rPunto = 4.2 + 1.6 * z;
  const elegido = puntos.find((c) => c.id === ELEGIDO)!;
  const E = aPantalla(elegido.q);
  // el hilo del mando Lima → Paucarcolla: un arco (que sale hacia el sur y entra por el oeste), ligero
  const kHilo = tramo(f, debajo + 50, 10, 'ligero');
  const ctrl = { x: mix(L.x, E.x, 0.25), y: mix(L.y, E.y, 0.9) + 40 };
  const rAnillo = rPunto + 12 + 8 * tramo(f, debajo + 57, 9, 'ligero');
  const kAnillo = tramo(f, debajo + 57, 9, 'ligero');
  const rotE = medidaRotulo(elegido.nombre);
  void fin;
  return (
    <g>
      <MapaVirreinato f={fVirr} opacidad={1} zoom={z} />
      {/* el pulso del mando: sale de Lima y se apaga al abrirse */}
      {kPulso > 0.002 && kPulso < 0.999 ? (
        <circle cx={L.x} cy={L.y} r={rPulso * z} fill="none" stroke={TINTA.tinta} strokeWidth={4} opacity={0.75 * (1 - kPulso)} />
      ) : null}
      {/* los corregimientos: un punto de tinta con halo de papel, cada uno se asienta cuando el pulso llega a él */}
      {puntos.map((c) => {
        if (c.id === 'lima') return null;
        const k = clamp((rPulso - c.dist) / 18);
        if (k <= 0.002) return null;
        const pasa = 1 + 0.4 * Math.sin(Math.PI * k);
        const P = aPantalla(c.q);
        if (P.x < -20 || P.x > 1100 || P.y < -20 || P.y > 1940) return null;
        return (
          <g key={c.id}>
            <circle cx={P.x} cy={P.y} r={(rPunto + 2.5) * pasa} fill={TINTA.luz} />
            <circle cx={P.x} cy={P.y} r={rPunto * pasa} fill={TINTA.tinta} />
          </g>
        );
      })}
      {/* Lima: el anillo de la apertura, que se queda (el origen del mando) */}
      <circle cx={L.x} cy={L.y} r={MAPA.anillo} fill="none" stroke={TINTA.tinta} strokeWidth={4} />
      {/* el hilo del mando hasta Paucarcolla (en la variante `ciudades` no hay hilo: el ojo recorre las cinco ciudades) */}
      {kHilo > 0.002 && !ciudades ? (
        <path d={`M${L.x} ${L.y}Q${ctrl.x} ${ctrl.y} ${E.x} ${E.y}`} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round"
          pathLength={1} strokeDasharray={`${kHilo} 1`} />
      ) : null}
      {/* Paucarcolla: el anillo (como el de Lima) y su nombre */}
      {kAnillo > 0.002 ? (
        <circle cx={E.x} cy={E.y} r={rAnillo} fill="none" stroke={TINTA.tinta} strokeWidth={5} opacity={clamp(kAnillo * 2)} />
      ) : null}
      <Rotulo id="v4e-p10-corr" texto="corregimientos" x={ROT_CORR.x} y={ROT_CORR.y} k={tramo(f, provincia + 2, 10, 'ligero')} />
      {ciudades ? CIUDADES.map((cd, i) => {
        const c = puntos.find((q) => q.id === cd.id)!;
        const P = aPantalla(c.q);
        const m = medidaRotulo(cd.texto);
        const x = Math.max(54, Math.min(1080 - 54 - m.w, P.x + cd.dx));
        // entran de a uno, de norte a sur, cuando la cámara ya frenó (d+50: la misma cita que el hilo de la V4e)
        return <Rotulo key={cd.id} id={`p2-p10-${cd.id}`} texto={cd.texto} x={x} y={P.y + cd.dy} ancla={{ x: P.x, y: P.y }}
          k={tramo(f, debajo + 48 + 5 * i, 9, 'ligero')} />;
      }) : (
        <Rotulo id="v4e-p10-pauc" texto={elegido.nombre} x={Math.min(1080 - 54 - rotE.w, ROT_ELEGIDO.x)} y={ROT_ELEGIDO.y}
          ancla={{ x: E.x + 0.6 * rAnillo, y: E.y - 0.8 * rAnillo }} k={tramo(f, debajo + 58, 10, 'ligero')} />
      )}
    </g>
  );
};

/**
 * Q1–Q3 · el medallón de «su provincia»: el mismo mapa, de cerca, con Paucarcolla (su cabecera, Puno) al centro y su anillo. Reemplaza el contorno
 * punteado inventado. `k` = entrada (0–1).
 */
const ELEGIDO_V4E = ELEGIDO;
export const MedallonProvincia: React.FC<{ x: number; y: number; r: number; k: number; id: string }> = ({ x, y, r, k, id }) => {
  // ronda 5 (Karma, 2026-12-17: «No pongas Paucarcolla, pon cualquier otro corregimiento»): con `pulido` (parte 2), Azángaro;
  // ronda 6 (Karma, 2026-12-17: «No pongas Azángaro, pon Arequipa»): Arequipa
  const ELEGIDO = useContext(VarianteSh03).pulido ? 'arequipa' : ELEGIDO_V4E;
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
