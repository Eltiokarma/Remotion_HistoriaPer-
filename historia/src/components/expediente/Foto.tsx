import type { ReactNode } from 'react';
import { Img, staticFile } from 'remotion';
import { fuente } from '../../estilo/fuentes';
import { TINTA } from './Corcho';

/**
 * Rostro como foto de expediente (DIRECCION_EXPEDIENTE §5): por programación, se recorta el retrato del medallón (o el
 * original de dominio público) y se monta en un marco de foto. Sin archivo, una silueta sin rasgos (nunca una cara
 * inventada de una persona real, LECCIONES_ANIMATIC n.º 10).
 *
 * `recorte` está en fracciones del ANCHO de la imagen de origen: centro (cx, cy) y ancho de la ventana. Para los
 * medallones se mide que la ventana quede dentro del disco grabado, sin el aro (laboratorio/muestras/18-expediente/
 * medir_fotos.py).
 */

export type Recorte = { cx: number; cy: number; ancho: number };

export type FotoProps = {
  /** Ruta desde public/ (p. ej. `videos/003-…/retratos/medallon-echenique.png`). Sin ruta, silueta. */
  src?: string | null;
  /** Tamaño del archivo de origen en px (para el recorte). */
  origen?: [number, number];
  recorte?: Recorte;
  /** Ancho de la foto en px (con su marco). */
  ancho: number;
  /** Proporción de la ventana (ancho / alto): 0,8 = retrato 4:5. */
  aspecto?: number;
  /** instantánea: borde blanco ancho abajo; clip: foto de expediente con borde fino y clip de metal arriba. */
  estilo?: 'instantanea' | 'clip';
  /** Pie escrito en el borde (solo instantánea): nombre corto. */
  pie?: string;
  /** Tamaño del pie si el de costumbre (10 % del ancho) no entra en el borde. */
  pieTam?: number;
  /** Tinta de la silueta y tono de la foto. */
  sepia?: number;
  /**
   * Otras imágenes de la misma persona encima de la base (las expresiones, DIRECCION_EXPEDIENTE §25.1): cada una con su origen,
   * su encuadre, su papel de fondo si viene sin él, y su opacidad (el fundido corto lo calcula quien la dibuja).
   */
  capas?: { src: string; origen: number; recorte: Recorte; fondo?: string; op: number }[];
  children?: ReactNode;
};

/** Silueta de busto sin rasgos, para quien no tiene retrato. */
const Busto: React.FC = () => (
  <svg viewBox="0 0 100 125" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" style={{ display: 'block' }}>
    <rect width="100" height="125" fill="#cfc3ab" />
    <g fill="#5b4a3a">
      <ellipse cx="50" cy="48" rx="17" ry="21" />
      <path d="M8 125 C10 92 28 78 50 78 C72 78 90 92 92 125 Z" />
    </g>
  </svg>
);

const Clip: React.FC<{ alto: number }> = ({ alto }) => (
  <svg viewBox="0 0 40 110" width={alto * 0.36} height={alto} style={{ display: 'block', overflow: 'visible' }}>
    <path d="M12 104 L12 22 C12 10 28 10 28 22 L28 92 C28 99 19 99 19 92 L19 30" fill="none" stroke="#3a3d42" strokeWidth={6.4} strokeLinecap="round" />
    <path d="M12 104 L12 22 C12 10 28 10 28 22 L28 92 C28 99 19 99 19 92 L19 30" fill="none" stroke="#b9bec4" strokeWidth={3.6} strokeLinecap="round" />
    <path d="M14 30 L14 22 C14 14 22 13 25 18" fill="none" stroke="#eef1f3" strokeWidth={1.4} strokeLinecap="round" />
  </svg>
);

export const FotoExpediente: React.FC<FotoProps> = ({ src, origen = [1024, 1024], recorte = { cx: 0.5, cy: 0.45, ancho: 0.5 }, ancho, aspecto = 0.8, estilo = 'instantanea', pie, pieTam, sepia = 0.25, capas = [], children }) => {
  const borde = estilo === 'instantanea' ? ancho * 0.06 : ancho * 0.035;
  const vw = ancho - 2 * borde;
  const vh = vw / aspecto;
  const abajo = estilo === 'instantanea' ? ancho * (pie ? 0.2 : 0.14) : borde;
  const [W] = origen;
  const cropW = recorte.ancho * W;
  const esc = vw / cropW;
  const left = -(recorte.cx * W - cropW / 2) * esc;
  const top = -(recorte.cy * W - cropW / aspecto / 2) * esc;
  return (
    <div style={{ position: 'relative', width: ancho, height: vh + borde + abajo, background: estilo === 'instantanea' ? '#f3eee3' : '#e9e1cf',
      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)' }}>
      <div style={{ position: 'absolute', left: borde, top: borde, width: vw, height: vh, overflow: 'hidden', background: '#2a221a' }}>
        {src ? (
          <Img src={staticFile(src)} style={{ position: 'absolute', left, top, width: W * esc, maxWidth: 'none',
            filter: `sepia(${sepia}) contrast(1.06) brightness(0.98)` }} />
        ) : <Busto />}
        {capas.map((c, i) => {
          const cw = c.recorte.ancho * c.origen;
          const e = vw / cw;
          return c.op <= 0 ? null : (
            <div key={i} style={{ position: 'absolute', inset: 0, opacity: c.op, background: c.fondo }}>
              <Img src={staticFile(c.src)} style={{ position: 'absolute', left: -(c.recorte.cx * c.origen - cw / 2) * e, top: -(c.recorte.cy * c.origen - cw / aspecto / 2) * e, width: c.origen * e, maxWidth: 'none',
                filter: `sepia(${sepia}) contrast(1.06) brightness(0.98)` }} />
            </div>
          );
        })}
        {/* la foto tiene su propio velo: viñeta y un poco de brillo del papel fotográfico */}
        <div style={{ position: 'absolute', inset: 0, boxShadow: `inset 0 0 ${vw * 0.18}px rgba(30,18,8,.45)`, background: 'linear-gradient(160deg, rgba(255,250,235,.10), rgba(0,0,0,0) 40%)' }} />
      </div>
      {pie && estilo === 'instantanea' ? (
        <div style={{ position: 'absolute', left: borde, right: borde, top: borde + vh + abajo * 0.18, textAlign: 'center',
          fontFamily: fuente.maquina, fontSize: pieTam ?? Math.max(18, ancho * 0.1), color: TINTA, whiteSpace: 'nowrap', lineHeight: 1.3 }}>{pie}</div>
      ) : null}
      {estilo === 'clip' ? <div style={{ position: 'absolute', left: ancho * 0.12, top: -ancho * 0.09 }}><Clip alto={ancho * 0.3} /></div> : null}
      {children}
    </div>
  );
};
