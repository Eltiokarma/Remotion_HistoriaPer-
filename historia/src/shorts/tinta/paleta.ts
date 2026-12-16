/**
 * Constantes de la foja (shorts verticales del Ep. 1, `videos/shorts/ep1/direccion_v2.md` §1, §4 y §5). Un solo módulo para
 * los tonos de tinta, los tres rojos, el gris del rastro y la rejilla 9:16: si cambian, cambian para los 11 shorts.
 * Excepción `paleta` declarada en la dirección (pendiente de Gerson) para #2a231c, #e0574b, #5f666c y #7a705c.
 */
export const TINTA = {
  papel: '#ede4d3',
  /** el píxel más oscuro del grano: contra él se mide el contraste (§5) */
  papelOscuro: '#e2d9c8',
  negro: '#1c1b19',
  tinta: '#2a231c',
  almagre: '#7B2D18',
  anil: '#3E5C9E',
  /** rojo del corrector y de la culpa; sobre negro, `rojoNegro` */
  rojo: '#b3261e',
  rojoNegro: '#e0574b',
  /** dentada: lo que se quita */
  despojo: '#5a1f38',
  /** flujo hueco: trazo; la letra va en `ocreLetra` */
  ocre: '#7d5a12',
  ocreLetra: '#6a4c0f',
  /** rastro: el paso anterior pasa a este gris */
  rastro: '#5f666c',
  /** lo que falta: el punteado y el anillo apagado */
  apagado: '#7a705c',
  mercurio: '#5f666c',
  mercurioBrillo: '#c9cfd3',
  mercurioContorno: '#2a2f33',
  /** sombra de lo que se pega en la foja: marrón al 25 % */
  sombra: 'rgba(60, 40, 20, 0.25)',
} as const;

/** Rejilla 9:16 (§4): retícula de texto de 4 columnas y zonas fijas. */
export const REJILLA = {
  ancho: 1080,
  alto: 1920,
  col: [96, 303, 510, 717] as const,
  der: 900,
  centro: 540,
  tercios: { x: [360, 720] as const, y: [640, 1280] as const },
  riel: { x0: 96, x1: 620, y0: 190, y1: 260, linea: 225 },
  rubrica: { x0: 660, x1: 860, y0: 190, y1: 260 },
  folio: { x0: 884, x1: 984, y0: 190, y1: 260 },
  ficha: { x0: 96, y0: 280, y1: 320 },
  subtitulo: { x0: 180, x1: 900, y0: 1270, y1: 1420 },
} as const;
