/**
 * Hoja de estilo de tinta de la serie (shorts del Ep. 1, flujo v2 §2 «Vuelta S»). Una sola fuente para los grosores, los
 * valores, la luz, la sombra de contacto, la textura de pluma, el rojo y la rejilla 9:16. Las decisiones y sus medidas están
 * en `videos/shorts/ep1/S/README.md`.
 *
 * `paleta.ts` sigue siendo la de S6 v2/v3 (no se toca, para que esas muestras compilen y se vean igual). Las piezas nuevas
 * importan de aquí.
 */

/**
 * Tintas y valores. Medidos contra el papel ENTREGADO (#E0D7C7, con el grano encima), no contra el papel declarado.
 * Gris = luminancia relativa recodificada a 0–255 (la «prueba de grises»).
 *
 * | valor   | hex      | gris | contraste con el papel | uso                                              |
 * |---------|----------|------|------------------------|--------------------------------------------------|
 * | papel   | #E0D7C7  | 216  | 1,00                   | fondo                                            |
 * | luz     | #F1E9DA  | 234  | 1,18                   | cara que mira a la luz (más clara que el papel)  |
 * | medio   | #B49B80  | 159  | 1,85                   | cara que gira, mar, achurado ralo                |
 * | sombra  | #6B5646  |  90  | 4,83                   | sombra propia y de contacto, citas (≥ 4,5)       |
 * | tinta   | #2A231C  |  36  | 10,85                  | silueta, aristas, rótulos                        |
 * | rojo    | #B3261E  |  93  | 4,58                   | el único acento: corrector y culpa               |
 *
 * Entre valores vecinos hay ≥ 55 niveles de gris (luz 234 · medio 159 · sombra 90 · tinta 36). El rojo cae en el gris de
 * la sombra (93 contra 90): **nunca va pegado a la sombra**, va sobre luz o papel, y siempre con una forma que lo nombra
 * (anillo, rótulo), porque en grises o con daltonismo deja de separarse por color.
 */
export const TINTA = {
  papel: '#E0D7C7',
  luz: '#F1E9DA',
  medio: '#B49B80',
  sombra: '#6B5646',
  tinta: '#2A231C',
  rojo: '#B3261E',
} as const;

/** Tres grosores, en px del lienzo de 1080 (S06v3_svg.md, estándar mínimo §1). */
export const GROSOR = {
  /** contorno exterior de la silueta: 6 del lado de la luz, 10 del lado de la sombra (promedio 8) */
  silueta: 8,
  siluetaLuz: 6,
  siluetaSombra: 10,
  /** aristas interiores, bordes de cara, pliegues */
  arista: 4,
  /** achurado y punteado: nunca carga la lectura sola (a 360 px mide 0,8 px) */
  achurado: 2.5,
} as const;

/**
 * Una sola luz para toda la serie: arriba a la izquierda, como en los grabados de R2. `dir` apunta HACIA la luz (unitario,
 * y hacia abajo positivo). La sombra de contacto cae del lado contrario: abajo a la derecha.
 */
export const LUZ = {
  dir: [-0.6, -0.8] as const,
  /** desplazamiento de la sombra de contacto, en fracción del ancho del objeto */
  contacto: { dx: 0.06, alto: 0.07, ancho: 1.05, desenfoque: 9, alfa: 0.5 },
} as const;

/** Textura de pluma: `FiltroTinta` de `components/graficos/svg.tsx` sobre los grupos de tinta; los rótulos, sin filtro. */
export const PLUMA = { fuerza: 2.2 } as const;

/**
 * Rejilla 9:16 de la serie (auditoría `ep1/auditoria/S06v3_alineacion_color.md` §6). Lo indispensable vive dentro del área
 * segura; las bandas son las del libro, el mundo y el subtítulo.
 */
export const REJILLA = {
  ancho: 1080,
  alto: 1920,
  /** área segura: fuera de ella tapan la interfaz de TikTok, Shorts y Reels */
  segura: { x0: 96, x1: 936, y0: 216, y1: 1500 },
  eje: 516,
  /** 4 columnas de 192 con medianil de 24 */
  columnas: [[96, 288], [312, 504], [528, 720], [744, 936]] as const,
  tercios: [644, 1072] as const,
  bandas: {
    cabecera: [216, 276] as const,
    libro: [376, 440] as const,
    mundo: [480, 1296] as const,
    subtitulo: [1320, 1480] as const,
  },
  centroMundo: [516, 888] as const,
  /** dentro de un grupo ≤ 16; entre grupos ≥ 48; rótulo a su objeto 24 */
  separacion: { grupo: 16, entre: 48, rotulo: 24 },
  cuerpos: { subtitulo: 64, rotulo: 56, cita: 40, riel: 36 },
  /** objeto principal en cercanía ≥ 350 px de ancho; en plano general, nada nombrado bajo 120 */
  escalaMin: { cercania: 350, general: 120 },
} as const;

/** Gris equivalente (0–255) de un color: para la prueba de grises y la hoja de estilo. */
export const gris = (hex: string): number => {
  const c = hex.replace('#', '');
  const lin = [0, 2, 4].map((i) => {
    const v = parseInt(c.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  const e = y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055;
  return Math.round(e * 255);
};

/** Razón de contraste WCAG entre dos colores. */
export const contraste = (a: string, b: string): number => {
  const Y = (hex: string) => {
    const c = hex.replace('#', '');
    const lin = [0, 2, 4].map((i) => {
      const v = parseInt(c.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  };
  const [o, c] = [Y(a), Y(b)].sort((x, y) => x - y);
  return (c + 0.05) / (o + 0.05);
};
