import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { anticipa, mix, tramo } from '../../direction/anim';
import type { Peso } from '../../direction/easings';

/**
 * Cámara con profundidad para el corcho (DIRECCION_EXPEDIENTE §17.5), con perspectiva de CSS: sin WebGL, así que `--scale`
 * la abarata igual que al resto y no necesita GPU (la muestra 04, con R3F, no baja con `--scale`).
 *
 * El mundo es un plano (el corcho, z = 0) y las piezas pueden separarse de él en Z (`<Capa z={…}>`): lo que está más cerca
 * de la cámara se ve más grande y, cuando la cámara panea o mueve el punto de fuga, se desplaza más (paralaje real, no
 * simulado). La cámara tiene:
 *
 *  - `x`, `y`: el punto del mundo que queda en el centro del cuadro;
 *  - `escala`: el acercamiento (se interpola en logaritmo, como `camaraCorcho`);
 *  - `fugaX`, `fugaY`: el punto de fuga, en px de pantalla desde el centro. Moverlo es mover el punto focal: las capas
 *    elevadas se abren hacia el lado contrario;
 *  - `giroY`, `giroX`: inclinación del tablero en grados (un viaje por el riel inclina el tablero hacia donde va).
 *
 * Reglas de costo (medido en la muestra 20): transformar en 3D no encarece; lo caro son los filtros. Un `filter` o un
 * `overflow: hidden` en un elemento **aplana** a sus hijos (dejan de tener Z propio): por eso el desenfoque se pone en una
 * capa entera y plana (`<Capa z={0} filtro="blur(4px)">`), nunca en el mundo.
 */

export type Toma3D = {
  en: number; dura: number; peso?: Peso;
  x?: number; y?: number; escala?: number; fugaX?: number; fugaY?: number; giroY?: number; giroX?: number;
  /** Retroceso antes de arrancar (fracción del recorrido): para la cámara que se lanza a un viaje (CLAUDE.md §4). */
  anticipa?: number;
};

export type Camara = { x: number; y: number; escala: number; fugaX: number; fugaY: number; giroY: number; giroX: number };

export const CAMARA_QUIETA: Camara = { x: 960, y: 540, escala: 1, fugaX: 0, fugaY: 0, giroY: 0, giroX: 0 };

/** Estado de la cámara en `t`, encadenando las tomas (cada una parte de donde quedó la anterior; lo que no nombra, no cambia). */
export const camara3D = (t: number, inicio: Partial<Camara>, tomas: Toma3D[]): Camara => {
  const c: Camara = { ...CAMARA_QUIETA, ...inicio };
  for (const m of tomas) {
    const p = m.peso ?? 'pesado';
    const k = m.anticipa ? anticipa(t, m.en, m.dura, p, m.anticipa, 0.4) : tramo(t, m.en, m.dura, p);
    if (k === 0) continue;
    if (m.x !== undefined) c.x = mix(c.x, m.x, k);
    if (m.y !== undefined) c.y = mix(c.y, m.y, k);
    if (m.escala !== undefined) c.escala = Math.exp(mix(Math.log(c.escala), Math.log(m.escala), k));
    if (m.fugaX !== undefined) c.fugaX = mix(c.fugaX, m.fugaX, k);
    if (m.fugaY !== undefined) c.fugaY = mix(c.fugaY, m.fugaY, k);
    if (m.giroY !== undefined) c.giroY = mix(c.giroY, m.giroY, k);
    if (m.giroX !== undefined) c.giroX = mix(c.giroX, m.giroX, k);
  }
  return c;
};

/** Un movimiento que va y vuelve dentro de una toma (la inclinación de un viaje: sube en el primer tercio y se endereza al llegar). */
export const vaYVuelve = (t: number, en: number, dura: number, entrada = 0.3, salida = 0.4): number =>
  tramo(t, en, dura * entrada, 'natural') * (1 - tramo(t, en + dura * (1 - salida), dura * salida, 'pesado'));

/** Distancia de la cámara al tablero, px. Con 1600, una pieza a 120 px del corcho se ve 8 % más grande. */
export const PERSPECTIVA = 1600;

/** Rectángulo del mundo que puede verse (con margen para el giro y las capas elevadas): para dibujar solo lo cercano. */
export type Vista = { x0: number; x1: number; y0: number; y1: number };
export const vistaDe = (c: Camara, ancho = 1920, alto = 1080, margen = 1.25): Vista => {
  const inclinado = 1 + Math.abs(c.giroY) / 40 + Math.abs(c.giroX) / 40;
  const mx = (ancho / 2 / c.escala) * margen * inclinado, my = (alto / 2 / c.escala) * margen * inclinado;
  return { x0: c.x - mx, x1: c.x + mx, y0: c.y - my, y1: c.y + my };
};

/** ¿La caja (centro x, y; ancho w, alto h) toca la vista? Lo que no, no se monta: ni imágenes ni SVG. */
export const enVista = (v: Vista, x: number, y: number, w = 0, h = 0, holgura = 80): boolean =>
  x + w / 2 + holgura >= v.x0 && x - w / 2 - holgura <= v.x1 && y + h / 2 + holgura >= v.y0 && y - h / 2 - holgura <= v.y1;

/**
 * El mundo en perspectiva. Los hijos van en coordenadas del mundo (px); los que quieran profundidad, dentro de `<Capa z>`.
 * `plano` desactiva la perspectiva (misma cámara, sin Z): para comparar costo o para una escena que no la necesita.
 */
export const Mundo3D: React.FC<{ camara: Camara; ancho?: number; alto?: number; perspectiva?: number; plano?: boolean; fondo?: string; children: ReactNode }> = ({
  camara: c, ancho = 1920, alto = 1080, perspectiva = PERSPECTIVA, plano = false, fondo = '#3a2716', children,
}) => (
  <AbsoluteFill style={{ overflow: 'hidden', background: fondo, perspective: plano ? undefined : perspectiva,
    perspectiveOrigin: `${ancho / 2 + c.fugaX}px ${alto / 2 + c.fugaY}px` }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: plano ? undefined : 'preserve-3d',
      transform: `translate3d(${ancho / 2}px, ${alto / 2}px, 0) rotateX(${c.giroX}deg) rotateY(${c.giroY}deg) scale(${c.escala}) translate(${-c.x}px, ${-c.y}px)` }}>
      {children}
    </div>
  </AbsoluteFill>
);

/**
 * Una capa a `z` px del corcho (positivo = hacia la cámara). Sus hijos son planos entre sí. `filtro` (desenfoque, tono)
 * y `opacidad` valen para la capa entera: es la forma barata de un cambio de foco entre capas.
 */
export const Capa: React.FC<{ z?: number; filtro?: string; opacidad?: number; style?: CSSProperties; children: ReactNode }> = ({ z = 0, filtro, opacidad, style, children }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 0, height: 0, transform: `translateZ(${z}px)`, filter: filtro, opacity: opacidad, ...style }}>
    {children}
  </div>
);

/**
 * Luz del tablero en coordenadas de pantalla: la misma lámpara de `TableroCorcho` (arriba a la izquierda), encima de todo,
 * para que el corcho sin fin tenga una sola luz aunque la cámara viaje. Va fuera de `Mundo3D`.
 */
export const LuzTablero: React.FC<{ fuerza?: number }> = ({ fuerza = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', opacity: fuerza,
    background: 'radial-gradient(ellipse 80% 90% at 28% 20%, rgba(255,226,170,.16) 0%, rgba(255,226,170,0) 50%, rgba(20,10,0,.42) 100%)' }} />
);
