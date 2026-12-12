import { geoArea, geoGraticule10, geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { useMemo } from 'react';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra50 from 'world-atlas/land-50m.json';
import { impacto, mix, tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { B, FPS, MAPA } from './beats';
import { Letrero, Trazo } from './Dibujo';
import { LAVADO } from './Lima';

/**
 * M0–M1 · El mapa del virreinato del Perú (pedido de Karma: «iniciar con un mapa del virreinato, de esa época, y hacer zoom
 * hacia la ciudad»). Capa de PANTALLA, de 1080 × 1920. Solo costas: Natural Earth 1:50 m (dominio público) por `world-atlas`
 * (paquete ISC). NO dibuja fronteras: las del virreinato en 1696 no salen de este mapa base y la regla del canal es que la región
 * se nombra con un título, no con un área pintada (INVENTARIO §11; `MapaPapel.tsx`). El único lugar marcado es Lima.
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

/** pantalla → caja de recorte en coordenadas del mapa sin escalar (z ≥ 1: con zoom se ve menos) */
const RECORTE: [[number, number], [number, number]] = [[-MAPA.pantalla.x - 40, -MAPA.pantalla.y - 40], [1080 - MAPA.pantalla.x + 40, 1920 - MAPA.pantalla.y + 40]];

const proyeccion = () => geoMercator().scale(MAPA.k0).center([MAPA.lima.lon, MAPA.lima.lat]).translate([0, 0]).clipExtent(RECORTE);

export const zoomMapa = (f: number) => Math.exp(Math.log(MAPA.zoom) * tramo(f, B.mapaZoom, B.mapaZoomDura, 'solemne'));

export const MapaVirreinato: React.FC<{ f: number; opacidad: number }> = ({ f, opacidad }) => {
  const geo = useMemo(() => {
    const p = proyeccion();
    const camino = geoPath(p);
    const mar = p([-87, -24]) ?? [0, 0];
    return { tierra: camino(TIERRA) ?? '', reticula: camino(geoGraticule10()) ?? '', mar };
  }, []);
  const z = zoomMapa(f);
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
      </defs>
      {/* el mar del sur: achurado fijo en pantalla */}
      <rect x={0} y={0} width={1080} height={1920} fill="url(#sh3v3-mar)" />
      <g transform={`translate(${L.x} ${L.y}) scale(${z.toFixed(5)})`}>
        {/* aguas: dos anillos anchos bajo la costa, como en las cartas de la época */}
        <path d={geo.tierra} fill="none" stroke={TINTA.papel} strokeWidth={46 / z} strokeLinejoin="round" />
        <path d={geo.tierra} fill="none" stroke={LAVADO.l2} strokeWidth={20 / z} strokeLinejoin="round" />
        <path d={geo.tierra} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4.5 / z} strokeLinejoin="round" />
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
          primer cambio grande sea el viaje a Lima y no dos cosas a la vez */}
      <g opacity={1 - tramo(f, B.cartelaSale, 4, 'ligero')}>
        <rect x={96} y={236} width={840} height={250} fill={TINTA.papel} opacity={0.95} />
        <rect x={96} y={236} width={840} height={250} fill="none" stroke={TINTA.tinta} strokeWidth={4} />
        <rect x={108} y={248} width={816} height={226} fill="none" stroke={TINTA.medio} strokeWidth={2} />
        <text x={136} y={326} fontFamily={fuente.imprenta} fontSize={64} fill={TINTA.tinta} letterSpacing="0.05em">Virreinato del Perú</text>
        <Trazo d="M136 398 L896 398" k={linea} ancho={4} />
        <Trazo d="M896 384 L896 412" k={tope} ancho={4} />
        {f >= B.disco - 6 ? (
          <g transform={`translate(136 ${mix(352, 398, cae) + 15}) scale(${golpe.sx} ${golpe.sy}) translate(-136 -15)`}>
            <circle cx={136} cy={0} r={15} fill={TINTA.tinta} />
          </g>
        ) : null}
        <Trazo d="M166 398 A30 30 0 1 1 154.6 374.5" k={anillo} ancho={5} />
        <Letrero id="sh3v3-r1696" texto="1696" x={186} y={456} tam={44} em={2.331} k={tramo(f, B.reglaRotulo, 8, 'ligero')} />
      </g>
    </g>
  );
};
