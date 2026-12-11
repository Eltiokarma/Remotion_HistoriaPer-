import { AbsoluteFill, Img } from 'remotion';
import { alfa } from '../../estilo/color';
import { fuente } from '../../estilo/fuentes';
import { textura } from '../../estilo/recursos';
import { REJILLA, TINTA } from './paleta';
import { kf } from './tiempos';

/**
 * La foja: el papel parado del teléfono (`direccion_v2.md` §0–§1). Papel #ede4d3 con la fibra y un grano ESTÁTICO (una sola
 * imagen, nunca `feTurbulence` por cuadro) y el margen a lápiz. Quieta siempre: lo que se mueve es lo que se dibuja encima.
 */
export const Papel: React.FC<{ grano?: number }> = ({ grano = 0.07 }) => (
  <AbsoluteFill style={{ background: TINTA.papel }}>
    <Img src={textura.papel} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.22, mixBlendMode: 'multiply' }} />
    <Img src={textura.grano(0)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: grano, mixBlendMode: 'multiply' }} />
    {/* margen a lápiz: la retícula de texto empieza en 96 */}
    <div style={{ position: 'absolute', left: 64, top: 0, bottom: 0, width: 2, background: alfa(TINTA.tinta, 0.16) }} />
  </AbsoluteFill>
);

export type MarcaRiel = { anio: string; x: number };

/**
 * El riel del tiempo (zona x 96–620, línea en y 225). Las marcas encendidas van en tinta con su tramo de 6 px entre la
 * primera y la última; lo que no está en el short queda punteado. En los shorts donde el riel no viaja, está quieto.
 */
export const Riel: React.FC<{ marcas: MarcaRiel[] }> = ({ marcas }) => {
  const r = REJILLA.riel;
  const xs = marcas.map((m) => m.x);
  return (
    <svg width={1080} height={300} style={{ position: 'absolute', left: 0, top: 0 }}>
      <line x1={r.x0} x2={r.x1} y1={r.linea + 8} y2={r.linea + 8} stroke={TINTA.apagado} strokeWidth={3} strokeDasharray="2 10" strokeLinecap="round" />
      {xs.length > 1 ? <line x1={Math.min(...xs)} x2={Math.max(...xs)} y1={r.linea + 8} y2={r.linea + 8} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" /> : null}
      {marcas.map((m) => (
        <g key={m.anio}>
          <circle cx={m.x} cy={r.linea + 8} r={8} fill={TINTA.tinta} />
          <text x={m.x} y={r.linea - 8} textAnchor="middle" fontFamily={fuente.mono} fontSize={34} fill={TINTA.tinta}>{m.anio}</text>
        </g>
      ))}
    </svg>
  );
};

/** La curva de la rúbrica: una sola para toda la serie (§2). Caja de 200 × 70, en la zona x 660–860, y 190–260. */
const RUBRICA = 'M10 46 C 22 18, 42 10, 46 28 C 50 46, 30 56, 24 42 C 18 26, 58 16, 76 34 C 88 46, 96 30, 108 24 C 122 18, 128 40, 140 38 C 156 36, 168 18, 194 20 M 16 60 C 70 50, 132 52, 198 38';

/** La rúbrica: se traza en `k` (0–1), 5 px con remate redondo. En el cierre, 18 cuadros `ligero` en los últimos 36. */
export const Rubrica: React.FC<{ k: number }> = ({ k }) => {
  if (k <= 0.001) return null;
  const z = REJILLA.rubrica;
  return (
    <svg width={220} height={90} viewBox="0 0 220 90" style={{ position: 'absolute', left: z.x0 - 4, top: z.y0 - 6 }}>
      <path d={RUBRICA} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray={k >= 1 ? undefined : '1 1'} strokeDashoffset={k >= 1 ? undefined : 1 - k} />
    </svg>
  );
};

/** El número de folio, «f. N», 40 px, en su zona (x 884–984, misma línea base que la rúbrica). */
export const Folio: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: 'absolute', left: REJILLA.folio.x0, top: REJILLA.folio.y0 + 6, fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 40, color: TINTA.tinta, whiteSpace: 'nowrap' }}>
    f. {n}
  </div>
);

/**
 * El folio siguiente a medio asomar por el borde derecho (el cierre de cada short, 8 cuadros). La esquina de la hoja que
 * viene entra desde fuera de la pantalla y se queda con la mitad de su número cortada por el borde.
 */
export const FolioSiguiente: React.FC<{ n: number; k: number }> = ({ n, k }) => {
  if (k <= 0) return null;
  const x = 1080 - 58 * k;
  return (
    <div style={{ position: 'absolute', left: x, top: 178, width: 140, height: 90, background: '#e6dcc9', boxShadow: `-6px 4px 10px ${TINTA.sombra}`, borderLeft: `1px solid ${alfa(TINTA.tinta, 0.2)}` }}>
      <div style={{ position: 'absolute', left: 14, top: 18, fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 40, color: TINTA.tinta, whiteSpace: 'nowrap' }}>f. {n}</div>
    </div>
  );
};

/**
 * La ficha a máquina para quien llega sin contexto (`Ficha` de la serie, en vertical): cuadrito rojo y monoespaciada de 36 px
 * en x 96, y 280–320. Solo en los cuadros 0–60: sale en `corto`.
 */
export const FichaFoja: React.FC<{ texto: string; f: number; sale: number }> = ({ texto, f, sale }) => {
  const a = 1 - kf(f, sale, 'corto');
  if (a <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: REJILLA.ficha.x0, top: REJILLA.ficha.y0, height: 40, display: 'flex', alignItems: 'center', gap: 16, opacity: a }}>
      <div style={{ width: 20, height: 20, background: TINTA.rojo }} />
      <div style={{ fontFamily: fuente.mono, fontWeight: 600, fontSize: 36, letterSpacing: '0.06em', color: TINTA.tinta, whiteSpace: 'nowrap' }}>{texto}</div>
    </div>
  );
};
