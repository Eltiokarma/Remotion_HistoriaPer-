import { geoArea, geoGraticule10, geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { useMemo } from 'react';
import { feature, merge, mesh } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import paises50 from 'world-atlas/countries-50m.json';
import tierra50 from 'world-atlas/land-50m.json';
import { impacto, mix, tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { B, FPS, MAPA } from './beats';
import { Letrero, Trazo } from './Dibujo';
import { LAVADO } from './Lima';
import { FONDO2 } from './personajes2/Personaje2';

/**
 * M0–M1 · El mapa del virreinato del Perú (pedido de Karma: «iniciar con un mapa del virreinato, de esa época, y hacer zoom
 * hacia la ciudad»). Capa de PANTALLA, de 1080 × 1920. Solo costas: Natural Earth 1:50 m (dominio público) por `world-atlas`
 * (paquete ISC). El único lugar marcado es Lima.
 *
 * Karma 12-12 (`videos/shorts/ep1/sh03/v3/correcciones_karma_1212.md`): el mapa muestra Sudamérica entera y PINTA LA EXTENSIÓN
 * del virreinato en 1696, para que se vea su tamaño (excepción pedida a la regla «la región se nombra, no se pinta»). Esa
 * extensión es APROXIMADA y así se dibuja: es la unión de los países actuales que salieron de las audiencias de Panamá, Santa Fe,
 * Quito, Lima, Charcas (con Tucumán, Paraguay y Buenos Aires) y Chile, sobre los polígonos de Natural Earth 1:50 m (dominio
 * público, `world-atlas/countries-50m`). Ningún tramo de frontera terrestre es dato fino: todos van punteados, y la frontera con el
 * Brasil portugués, que era difusa, además se desvanece. Fuente y [VERIFICAR] en `biblia.md` (Registro, 2026-12-12 · mapa).
 *
 * Mercator con Lima en el origen; el grupo la pone en MAPA.pantalla y la escala crece ×MAPA.zoom alrededor de ella. El mar
 * (achurado) queda fijo en pantalla: lo que se acerca es la tierra. La cartela con el título y la regla de 1696 no se mueve.
 */
const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA_TODA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;
/**
 * D10 (auditoria_b1b2.md): sin las islitas. Al acercarse, las islas chicas de la costa se volvían manchas sueltas que competían
 * con el punto de Lima; se quedan solo los polígonos de más de ~1 000 km² (geoArea en estereorradianes: 2,5e-5 sr ≈ 1 000 km²).
 */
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

/** Natural Earth, códigos ISO 3166 numéricos: Panamá, Colombia, Ecuador, Perú, Bolivia, Paraguay, Chile, Argentina, Uruguay.
 *  Venezuela (audiencia de Santo Domingo) y el Brasil (Portugal) quedan fuera. Uruguay entra con la frontera desvanecida:
 *  la Banda Oriental era de Buenos Aires, con la Colonia del Sacramento portuguesa en disputa desde 1680. */
const VIRREINATO_1696 = new Set(['591', '170', '218', '604', '068', '600', '152', '032', '858']);
const BRASIL = '076';
const PAISES = paises50 as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
const geomsV = PAISES.objects.countries.geometries.filter((g) => VIRREINATO_1696.has(String(g.id)));
const enV = (g: { id?: string | number }) => VIRREINATO_1696.has(String(g.id));
const VIRR_TODO = merge(PAISES, geomsV as never);
/** sin islas chicas (como la tierra) ni las Malvinas, que no son del virreinato en este dibujo */
const VIRR: MultiPolygon = { type: 'MultiPolygon', coordinates: VIRR_TODO.coordinates.filter((pol) => geoArea({ type: 'Polygon', coordinates: pol }) > 2.5e-5) };
/** fronteras terrestres del virreinato con lo que no lo era: con el Brasil (difusa) y con el resto (Venezuela, Costa Rica) */
const FRONTERA_BRASIL = mesh(PAISES, PAISES.objects.countries, (a, b) => a !== b && ((enV(a) && String(b.id) === BRASIL) || (enV(b) && String(a.id) === BRASIL)));
const FRONTERA_NORTE = mesh(PAISES, PAISES.objects.countries, (a, b) => a !== b && enV(a) !== enV(b) && String(a.id) !== BRASIL && String(b.id) !== BRASIL);

/** pantalla → caja de recorte en coordenadas del mapa sin escalar (z ≥ 1: con zoom se ve menos) */
const RECORTE: [[number, number], [number, number]] = [[-MAPA.pantalla.x - 40, -MAPA.pantalla.y - 40], [1080 - MAPA.pantalla.x + 40, 1920 - MAPA.pantalla.y + 40]];

const proyeccion = () => geoMercator().scale(MAPA.k0).center([MAPA.lima.lon, MAPA.lima.lat]).translate([0, 0]).clipExtent(RECORTE);

/** la cartela (pantalla, 1080 × 1920): en el Atlántico sur, al este de la costa argentina */
const CART = { x: 690, y: 1310, w: 350, h: 366 };

export const zoomMapa = (f: number) => Math.exp(Math.log(MAPA.zoom) * tramo(f, B.mapaZoom, B.mapaZoomDura, 'solemne'));

/** `zoom` (apertura V4c, P7 «Arriba, en Lima»): escala alrededor de Lima dada desde fuera, en lugar del acercamiento del inicio. */
export const MapaVirreinato: React.FC<{ f: number; opacidad: number; zoom?: number }> = ({ f, opacidad, zoom }) => {
  const geo = useMemo(() => {
    const p = proyeccion();
    const camino = geoPath(p);
    const mar = p([-87, -24]) ?? [0, 0];
    const ancla = p([-63, -21]) ?? [0, 0];
    return {
      tierra: camino(TIERRA) ?? '', reticula: camino(geoGraticule10()) ?? '', mar,
      virr: camino(VIRR) ?? '', brasil: camino(FRONTERA_BRASIL) ?? '', norte: camino(FRONTERA_NORTE) ?? '', ancla,
    };
  }, []);
  const z = zoom ?? zoomMapa(f);
  const t = f / FPS;
  const L = MAPA.pantalla;
  // M1a · la regla de la cartela: el disco cae (tenso) y toca la línea en «1696» (c 29, el tic); se aplasta como papel
  const cae = tramo(f, B.disco - 6, 6, 'tenso');
  const golpe = impacto(t, B.disco / FPS, 0.06);
  const linea = tramo(f, B.regla + 2, 15, 'ligero');
  const tope = tramo(f, B.regla + 15, 4, 'ligero');
  const anillo = tramo(f, B.regla + 5, 9, 'ligero');
  // V3 (plan §1, A1): el anillo de Lima va sin nombre; «Lima» se rotula en 17,22, cuando la voz lo dice
  const marSale = tramo(f, B.mapaZoom + 10, 30, 'natural');
  return (
    <g opacity={opacidad}>
      <defs>
        <pattern id="sh3v3-mar" width={12} height={12} patternUnits="userSpaceOnUse">
          <line x1={0} y1={6} x2={12} y2={6} stroke={LAVADO.l3} strokeWidth={1.6} />
        </pattern>
        <filter id="sh3v3-difusa" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={22 / z} /></filter>
      </defs>
      {/* el mar del sur: achurado fijo en pantalla */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sh3v3-mar)" />
      <g transform={`translate(${L.x} ${L.y}) scale(${z.toFixed(5)})`}>
        {/* aguas: dos anillos anchos bajo la costa, como en las cartas de la época */}
        <path d={geo.tierra} fill="none" stroke={TINTA.papel} strokeWidth={46 / z} strokeLinejoin="round" />
        <path d={geo.tierra} fill="none" stroke={LAVADO.l2} strokeWidth={20 / z} strokeLinejoin="round" />
        <path d={geo.tierra} fill={TINTA.luz} stroke="none" />
        {/* la extensión del virreinato: aguada ocre; hacia el Brasil se desvanece (frontera difusa) */}
        <path d={geo.virr} fill={FONDO2.ocre} stroke="none" />
        <path d={geo.brasil} fill="none" stroke={FONDO2.ocre} strokeWidth={70 / z} strokeLinecap="round" strokeLinejoin="round" opacity={0.55}
          filter="url(#sh3v3-difusa)" />
        <path d={geo.tierra} fill="none" stroke={TINTA.tinta} strokeWidth={4.5 / z} strokeLinejoin="round" />
        {/* fronteras terrestres: punteadas (aproximadas); la del Brasil, más clara */}
        <path d={geo.norte} fill="none" stroke={TINTA.tinta} strokeWidth={4 / z} strokeDasharray={`${12 / z} ${9 / z}`} strokeLinecap="round" />
        <path d={geo.brasil} fill="none" stroke={TINTA.sombra} strokeWidth={3.5 / z} strokeDasharray={`${4 / z} ${12 / z}`} strokeLinecap="round" />
        {/* paralelos y meridianos cada 10°: dicen «mapa» sin afirmar fronteras */}
        <path d={geo.reticula} fill="none" stroke={LAVADO.l3} strokeWidth={2 / z} strokeDasharray={`${10 / z} ${8 / z}`} />
        <text x={geo.mar[0]} y={geo.mar[1]} fontFamily={fuente.imprentaItalica} fontSize={46 / z} fill={TINTA.sombra}
          opacity={1 - marSale} letterSpacing="0.08em">Mar del Sur</text>
      </g>
      {/* Lima: el único lugar, sin nombre todavía. Punto y anillo en tinta (el rojo se reserva para el golpe). Desde A5 el anillo
          es el borde del medallón (ArbolSh03), así que aquí se deja de dibujar */}
      {f < B.iris ? <circle cx={L.x} cy={L.y} r={MAPA.anillo} fill="none" stroke={TINTA.tinta} strokeWidth={4} /> : null}
      <circle cx={L.x} cy={L.y} r={MAPA.punto} fill={TINTA.tinta} />

      {/* la cartela: título del mapa y la regla de 1696. M-3: sale en 4 c (ligero) apenas empieza el acercamiento, para que el
          primer cambio grande sea el viaje a Lima y no dos cosas a la vez. Karma 12-12: baja al Atlántico sur (abajo a la derecha,
          el único mar libre con Sudamérica entera) para no tapar Panamá ni la frontera con Venezuela, y se ANCLA al territorio
          pintado con un hilo que termina en su interior (Charcas). Lleva «límites aproximados»: la extensión no es dato fino */}
      <g opacity={1 - tramo(f, B.cartelaSale, 4, 'ligero')}>
        <g opacity={1 - tramo(f, B.mapaZoom, 6, 'ligero')}>
          <line x1={CART.x + 4} y1={CART.y + 40} x2={L.x + z * geo.ancla[0]} y2={L.y + z * geo.ancla[1]} stroke={TINTA.tinta} strokeWidth={3} />
          <circle cx={L.x + z * geo.ancla[0]} cy={L.y + z * geo.ancla[1]} r={8} fill={TINTA.tinta} />
        </g>
        <rect x={CART.x} y={CART.y} width={CART.w} height={CART.h} fill={TINTA.papel} opacity={0.95} />
        <rect x={CART.x} y={CART.y} width={CART.w} height={CART.h} fill="none" stroke={TINTA.tinta} strokeWidth={4} />
        <rect x={CART.x + 12} y={CART.y + 12} width={CART.w - 24} height={CART.h - 24} fill="none" stroke={TINTA.medio} strokeWidth={2} />
        <text x={CART.x + 34} y={CART.y + 82} fontFamily={fuente.imprenta} fontSize={56} fill={TINTA.tinta} letterSpacing="0.05em">Virreinato</text>
        <text x={CART.x + 34} y={CART.y + 146} fontFamily={fuente.imprenta} fontSize={56} fill={TINTA.tinta} letterSpacing="0.05em">del Perú</text>
        <g transform={`translate(${CART.x + 34 - 136} ${CART.y + 212 - 398})`}>
          <Trazo d={`M136 398 L${136 + CART.w - 74} 398`} k={linea} ancho={4} />
          <Trazo d={`M${136 + CART.w - 74} 384 L${136 + CART.w - 74} 412`} k={tope} ancho={4} />
          {f >= B.disco - 6 ? (
            <g transform={`translate(136 ${mix(352, 398, cae) + 15}) scale(${golpe.sx} ${golpe.sy}) translate(-136 -15)`}>
              <circle cx={136} cy={0} r={15} fill={TINTA.tinta} />
            </g>
          ) : null}
          <Trazo d="M166 398 A30 30 0 1 1 154.6 374.5" k={anillo} ancho={5} />
          <Letrero id="sh3v3-r1696" texto="1696" x={186} y={456} tam={44} em={2.331} k={tramo(f, B.reglaRotulo, 8, 'ligero')} />
        </g>
        <text x={CART.x + 34} y={CART.y + CART.h - 30} fontFamily={fuente.imprentaItalica} fontSize={36} fill={TINTA.sombra}
          opacity={tramo(f, 6, 8, 'ligero')}>límites aproximados</text>
      </g>
    </g>
  );
};
