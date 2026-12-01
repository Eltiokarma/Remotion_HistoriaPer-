import type { ReactNode } from 'react';
import { Img, staticFile } from 'remotion';

/**
 * Mini-escenario de collage (DIRECCION_EXPEDIENTE §17.5): una foto del corcho que, al entrar la cámara, resulta ser un
 * escenario de capas recortadas (fondo grande para paneo, figuras, primer plano). Es la transición «entrar por zoom a una
 * foto que cobra vida».
 *
 * El escenario se diseña en 1920 × 1080 y se dibuja en una ventana de `ancho` px del mundo (la ventana de la foto): mientras
 * la cámara está lejos se ve como una foto chica; cuando la cámara llena el cuadro con la ventana, es la escena.
 *
 * El paralaje aquí se calcula a mano (la ventana recorta con `overflow: hidden`, y eso aplana el 3D de CSS): cada capa
 * tiene una `profundidad` de 0 (el fondo, casi no se mueve) a 1 (el primer plano, se mueve más y crece más con el empuje).
 * `mirada` es el paneo de la cámara dentro de la escena (px de diseño) y `empuje` el avance (0–1): un empuje no es un zoom,
 * porque las capas cercanas crecen más que las lejanas.
 *
 * Costo: son imágenes y transformaciones, sin filtros. Las capas con silueta no llevan `drop-shadow` (es lo caro): la
 * sombra de contacto de una figura es una elipse (`sombra`).
 */
export type CapaEscenario = {
  id: string;
  /** Ruta desde public/. Sin ella, la capa dibuja `nodo` (polvo, bruma: algo hecho por programa), centrado en (x, y). */
  src?: string;
  nodo?: ReactNode;
  /** Centro y ancho en px de diseño (1920 × 1080); `alto` solo si hay que forzarlo. */
  x: number; y: number; ancho: number; alto?: number;
  profundidad: number;
  opacidad?: number; giro?: number; voltea?: boolean;
  /** Sombra de contacto (elipse en el suelo): ancho en px de diseño y cuánto baja desde el centro de la capa. */
  sombra?: { ancho: number; dy: number; alfa?: number };
  /** Punto de apoyo del giro (por defecto, la base). */
  origen?: string;
};

export const Escenario: React.FC<{
  /** Ancho de la ventana en px del padre; el alto sale de 16:9 salvo `aspecto`. */
  ancho: number; aspecto?: number; capas: CapaEscenario[];
  mirada?: [number, number]; empuje?: number; fondo?: string;
  /** Lo que va encima de todas las capas, en px de diseño (fichas, citas): no tiene paralaje. */
  children?: ReactNode;
}> = ({ ancho, aspecto = 16 / 9, capas, mirada = [0, 0], empuje = 0, fondo = '#cdb892', children }) => {
  const e = ancho / 1920;
  const altoDiseno = 1920 / aspecto;
  return (
    <div style={{ position: 'relative', width: ancho, height: ancho / aspecto, overflow: 'hidden', background: fondo }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: altoDiseno, transform: `scale(${e})`, transformOrigin: '0 0' }}>
        {capas.map((c) => {
          const p = c.profundidad;
          const mueve = 0.12 + p * 0.95;
          const crece = 1 + empuje * (0.03 + p * 0.3);
          const dx = -mirada[0] * mueve, dy = -mirada[1] * mueve;
          return (
            <div key={c.id} style={{ position: 'absolute', left: 960, top: altoDiseno / 2, width: 0, height: 0, transform: `scale(${crece}) translate(${c.x - 960 + dx}px, ${c.y - altoDiseno / 2 + dy}px)` }}>
              {c.sombra ? (
                <div style={{ position: 'absolute', left: -c.sombra.ancho / 2, top: c.sombra.dy - c.sombra.ancho * 0.06, width: c.sombra.ancho, height: c.sombra.ancho * 0.12, borderRadius: '50%',
                  opacity: (c.opacidad ?? 1) * (c.sombra.alfa ?? 0.5), background: 'radial-gradient(ellipse at center, rgba(40,22,8,.75) 0%, rgba(40,22,8,.3) 50%, transparent 72%)' }} />
              ) : null}
              {c.src ? <Img src={staticFile(c.src)} style={{ position: 'absolute', left: -c.ancho / 2, top: 0, width: c.ancho, height: c.alto, maxWidth: 'none', opacity: c.opacidad ?? 1,
                transform: `translateY(-50%) scaleX(${c.voltea ? -1 : 1}) rotate(${c.giro ?? 0}deg)`, transformOrigin: c.origen ?? '50% 100%' }} /> : <div style={{ position: 'absolute', left: 0, top: 0, opacity: c.opacidad ?? 1 }}>{c.nodo}</div>}
            </div>
          );
        })}
        {children}
      </div>
    </div>
  );
};
