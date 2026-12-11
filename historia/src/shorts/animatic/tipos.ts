import type { Peso } from '../../direction/easings';

/**
 * Animatic de un short (FLUJO_SHORTS.md §3, V2): las miniaturas de V1 cortadas en los tiempos reales de la toma de trabajo,
 * con el movimiento mínimo que cada miniatura pide. Un JSON por short (`sh03.json`, `sh06.json`); las coordenadas van en el
 * lienzo de las miniaturas (1080 × 1920), los tiempos en segundos de la voz.
 */
export type MovCapa = { s: number; dura_s: number; peso: Peso; modo: 'barre-der' | 'barre-arriba' | 'funde' };

/** Una pieza de la miniatura separada en su propio SVG transparente, que entra o sale. `caja` = [x, y, ancho, alto]. */
export type Capa = { svg: string; caja: [number, number, number, number]; entra?: MovCapa; sale?: MovCapa; motivo: string };

/** Un trazo de pluma que se dibuja de punta a punta (el recuadro del golpe, la vara, el anillo del sello). */
export type Trazo = { d: string; color: string; grosor: number; s: number; dura_s: number; peso: Peso; motivo: string };

export type CuadroAnimatic = {
  id: string;
  svg: string;
  /** el corte: inicio real de la frase o de la palabra que dispara la miniatura */
  desde_s: number;
  golpe?: boolean;
  /** sin esto, corte seco; con esto, fundido desde el cuadro anterior que empieza en el corte (nunca en el golpe) */
  entrada?: { cuadros: number; peso: Peso; motivo: string };
  nota?: string;
  capas?: Capa[];
  trazos?: Trazo[];
};

export type Pista = { tipo: 'voz' | 'musica' | 'sfx'; src: string; db: number; activa: boolean; nota?: string };

export type AnimaticData = {
  id: string;
  titulo: string;
  fps: number;
  ancho: number;
  alto: number;
  /** carpeta dentro de public/ con los SVG y el audio (la llena scripts/animatic_preparar.py) */
  carpeta: string;
  /** largo de la toma de voz, con sus silencios y su cola */
  voz_s: number;
  /** después de la voz: el anillo que se cierra y el empalme con el cuadro 0 */
  sello: { anillo_s: number; empalme_c: number; nota?: string };
  fuentes: string;
  cuadros: CuadroAnimatic[];
  empalme_svg: string;
  pistas: Pista[];
  hits: { id: string; s: number; cuadro: number; que: string }[];
};

/** Duración exacta: la voz (al cuadro de arriba) más el anillo y el empalme. */
export const duracionAnimatic = (d: Pick<AnimaticData, 'fps' | 'voz_s' | 'sello'>): number =>
  Math.ceil(d.voz_s * d.fps - 1e-6) + Math.round(d.sello.anillo_s * d.fps) + d.sello.empalme_c;
