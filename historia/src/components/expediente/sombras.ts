import { clamp, mix } from '../../direction/anim';

/**
 * Sombras del expediente (DIRECCION_EXPEDIENTE §17.5): **una sola luz** para todo el tablero. Cada pieza declara su
 * ALTURA sobre el corcho (px del mundo) y de ahí salen sus dos sombras:
 *
 *  - de **contacto**: pegada al borde, corta y oscura. Es la que dice «esto toca el corcho». Se va cuando la pieza se levanta.
 *  - **arrojada**: se aleja en la dirección contraria a la luz en proporción a la altura, y con la altura se ablanda y se
 *    aclara. Es la que dice «a qué distancia está».
 *
 * La luz es la lámpara de `TableroCorcho` y de `LuzTablero` (arriba a la izquierda): la sombra cae hacia abajo y a la
 * derecha, siempre con el mismo ángulo. Ninguna pieza inventa su desplazamiento: usa estas funciones.
 *
 * Alturas de referencia (px): papel clavado 2 · foto o cartulina 3 · recorte pegado 2 · chinche 7 · hilo 4 ·
 * pieza que cae o levita 30–60 · pieza levantada hacia la cámara 80–160.
 */

/** Dirección en que cae la sombra (unitaria): la luz viene de arriba a la izquierda, a unos 30° de la vertical. */
export const LUZ = { dx: 0.5, dy: 0.866 } as const;

export const ALTURA = { papel: 2, foto: 3, recorte: 2, chinche: 7, hilo: 4, mascota: 5, vuelo: 45, levantada: 120 } as const;

export type Sombra = {
  /** Desplazamiento de la sombra arrojada (px). */
  x: number; y: number;
  /** Desenfoque (px) y opacidad de la arrojada. */
  blur: number; alfa: number;
  /** Opacidad de la sombra de contacto (0 cuando la pieza ya no toca). */
  contacto: number;
};

/** Las dos sombras de una pieza a `altura` px del corcho. `escala` agranda todo si la pieza se dibuja a otra escala. */
export const sombraDe = (altura: number, escala = 1): Sombra => {
  const h = Math.max(0, altura);
  const largo = (2 + h * 0.62) * escala;
  return {
    x: LUZ.dx * largo, y: LUZ.dy * largo,
    blur: (2 + h * 0.42) * escala,
    alfa: mix(0.5, 0.2, clamp(h / 140)),
    contacto: 0.5 * (1 - clamp(h / 14)),
  };
};

const n = (v: number) => v.toFixed(1);

/** `box-shadow` para piezas rectangulares (barato: no rasteriza el alfa). */
export const sombraCaja = (altura: number, escala = 1): string => {
  const s = sombraDe(altura, escala);
  const contacto = s.contacto > 0.01 ? `0 ${n(0.8 * escala)}px ${n(1.6 * escala)}px rgba(0,0,0,${s.contacto.toFixed(2)}), ` : '';
  return `${contacto}${n(s.x)}px ${n(s.y)}px ${n(s.blur)}px rgba(0,0,0,${s.alfa.toFixed(2)})`;
};

/** `filter: drop-shadow(…)` para piezas con silueta (PNG con alfa, SVG). Más caro que `sombraCaja`: solo donde hay silueta. */
export const sombraSilueta = (altura: number, escala = 1): string => {
  const s = sombraDe(altura, escala);
  const contacto = s.contacto > 0.01 ? `drop-shadow(0 ${n(0.8 * escala)}px ${n(1.2 * escala)}px rgba(0,0,0,${s.contacto.toFixed(2)})) ` : '';
  return `${contacto}drop-shadow(${n(s.x)}px ${n(s.y)}px ${n(s.blur)}px rgba(0,0,0,${s.alfa.toFixed(2)}))`;
};
