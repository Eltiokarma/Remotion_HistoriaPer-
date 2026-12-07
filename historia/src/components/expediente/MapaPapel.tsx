import { geoMercator, geoPath } from 'd3-geo';
import type { FeatureCollection, MultiPolygon } from 'geojson';
import { useMemo } from 'react';
import { Img, staticFile } from 'remotion';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import tierra50 from 'world-atlas/land-50m.json';
import { asienta, clamp, tramo } from '../../direction/anim';
import { fuente } from '../../estilo/fuentes';

/**
 * Un mapa de papel para abrir un episodio (nota 1 de Gerson al Ep. 1 A4: «abrir con un mapa del Perú del virreinato, ubicar
 * Huancavelica»). Solo costas (Natural Earth 1:50 millones, dominio público, por `world-atlas`): **no dibuja fronteras**, ni
 * las de hoy ni las de la época, porque los límites de un virreinato no salen de este mapa base; lo que el mapa afirma son
 * los lugares, por sus coordenadas. Los nombres entran cada uno en su segundo.
 *
 * Proyección de Mercator ajustada a `encuadre` = [oeste, sur, este, norte] sobre la caja `w × h` (el oeste en x = 0 y el
 * norte en y = 0; si la proporción no coincide, manda el ancho). `xyMapa()` da el mismo punto al constructor de Python
 * (`riel_piezas.xy_mapa`), para llevar la cámara a un lugar.
 */
const topo = tierra50 as unknown as Topology<{ land: GeometryCollection }>;
const TIERRA = feature(topo, topo.objects.land) as unknown as FeatureCollection<MultiPolygon>;
const merc = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

export type LugarMapa = { nombre: string; lon: number; lat: number; en?: number; principal?: boolean; lado?: 'izq' | 'der' | 'arriba' | 'abajo'; sub?: string };

export const xyMapa = (encuadre: [number, number, number, number], w: number, lon: number, lat: number, lineal?: number): [number, number] => {
  const [o, s, e, n] = encuadre;
  // mapa ilustrado (`src`): equirrectangular, lineal en longitud y latitud sobre la caja w × lineal
  if (lineal) return [((lon - o) / (e - o)) * w, ((n - lat) / (n - s)) * lineal];
  const k = w / (((e - o) * Math.PI) / 180);
  return [(((lon - o) * Math.PI) / 180) * k, (merc(n) - merc(lat)) * k];
};

export const MapaPapel: React.FC<{ w: number; h: number; t: number; encuadre?: [number, number, number, number]; lugares: LugarMapa[]; titulo?: string | string[]; mar?: string; tierra?: string; apaga?: number; /** Mapa ilustrado (equirrectangular, de borde a borde de `encuadre`) en vez de las costas dibujadas. */ src?: string }> = ({
  w, h, t, encuadre = [-84, -24, -62, 2], lugares, titulo, mar = '#cdbf9f', tierra = '#efe5cf', apaga, src,
}) => {
  const d = useMemo(() => {
    if (src) return '';
    const [o, , , n] = encuadre;
    const k = w / (((encuadre[2] - o) * Math.PI) / 180);
    const p = geoMercator().scale(k).translate([0, 0]).center([0, 0]);
    const [x0, y0] = p([o, n]) ?? [0, 0];
    p.translate([-x0, -y0]).clipExtent([[-4, -4], [w + 4, h + 4]]);
    return geoPath(p)(TIERRA) ?? '';
  }, [encuadre, w, h, src]);
  const tinta = '#3a2b1c';
  // cuando la cámara entra en un lugar, los letreros se apagan antes: agrandados dieciocho veces taparían el cuadro
  const letras = apaga === undefined ? 1 : 1 - tramo(t, apaga, 0.45, 'natural');
  const lineas = titulo === undefined ? [] : Array.isArray(titulo) ? titulo : [titulo];
  return (
    <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden', background: mar, boxShadow: src ? undefined : 'inset 0 0 120px rgba(60,40,20,.35)' }}>
{src ? <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: w, height: h }} /> : (
      <svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0 }}>
        <defs>
          <pattern id="mapa-mar" width={14} height={14} patternUnits="userSpaceOnUse"><line x1={0} y1={7} x2={14} y2={7} stroke={tinta} strokeOpacity={0.09} strokeWidth={1} /></pattern>
        </defs>
        <rect width={w} height={h} fill="url(#mapa-mar)" />
        <path d={d} fill="none" stroke={tinta} strokeOpacity={0.16} strokeWidth={14} strokeLinejoin="round" />
        <path d={d} fill={tierra} stroke={tinta} strokeWidth={2.2} strokeLinejoin="round" />
      </svg>
      )}
      {lineas.length ? (
        <div style={{ position: 'absolute', opacity: letras, left: w * 0.045, top: h * 0.06, padding: '14px 24px 12px', background: 'rgba(241,234,219,.92)', boxShadow: `inset 0 0 0 2px ${tinta}, 0 3px 8px rgba(0,0,0,.3)` }}>
          {lineas.map((l, i) => <div key={i} style={{ fontFamily: i ? fuente.mono : fuente.imprenta, fontSize: i ? 24 : 46, letterSpacing: i ? '0.12em' : '0.04em', color: i ? '#6b5332' : tinta, lineHeight: 1.15 }}>{l}</div>)}
        </div>
      ) : null}
      {lugares.map((l, i) => {
        const en = l.en ?? 0;
        if (t < en) return null;
        const k = tramo(t, en, 0.3, 'tenso');
        const [x, y] = xyMapa(encuadre, w, l.lon, l.lat, src ? h : undefined);
        const r = l.principal ? 13 : 7;
        const lado = l.lado ?? 'der';
        // el rótulo se aparta del anillo que late alrededor del lugar principal (radio r·2,6, hasta ×1,5): si no, el anillo pisa el nombre
        const aire = l.principal ? Math.ceil(r * 2.6 * 1.5) + 6 : r + 10;
        const pos = lado === 'der' ? { left: aire + 2, top: -20 } : lado === 'izq' ? { right: aire + 2, top: -20 } : lado === 'arriba' ? { left: 0, bottom: aire, transform: 'translateX(-50%)' } : { left: 0, top: aire, transform: 'translateX(-50%)' };
        const late = l.principal ? 1 + 0.5 * (0.5 + 0.5 * Math.sin((t - en) * 3.2)) : 1;
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: y, opacity: clamp(k * 3) * letras }}>
            {l.principal ? <div style={{ position: 'absolute', left: -r * 2.6, top: -r * 2.6, width: r * 5.2, height: r * 5.2, borderRadius: '50%', border: '3px solid #b3261e', opacity: 0.55 / late, transform: `scale(${late})` }} /> : null}
            <div style={{ position: 'absolute', left: -r, top: -r, width: r * 2, height: r * 2, borderRadius: '50%', background: l.principal ? '#b3261e' : tinta, boxShadow: '0 2px 3px rgba(0,0,0,.4)', transform: `scale(${1 + asienta(t, en + 0.3, 0.4, 9, 6)})` }} />
            <div style={{ position: 'absolute', whiteSpace: 'nowrap', ...pos }}>
              <div style={{ fontFamily: fuente.imprenta, fontSize: l.principal ? 40 : 28, color: tinta, letterSpacing: '0.04em', lineHeight: 1.05, textShadow: `0 0 6px ${tierra}, 0 0 6px ${tierra}` }}>{l.nombre}</div>
              {l.sub ? <div style={{ fontFamily: fuente.mono, fontSize: 20, color: '#6b5332', letterSpacing: '0.1em' }}>{l.sub}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};
