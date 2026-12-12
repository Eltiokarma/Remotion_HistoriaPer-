import type { Encuadre, Movimiento } from '../../tinta/mundo/camara';

/**
 * sh03 · animatic V3 · voz final (`videos/shorts/ep1/sh03/v3/voz/sh03_v3_voz.mp3`, 179,304 s = 5379 cuadros a 30 fps).
 * Beats en CUADROS, anclados a la palabra de `v3/voz/palabras.json` (Scribe, ±0,05 s), según la tabla de
 * `v3/plan_animacion_v3.md` §1 (cuadro = round(s × 30)). Construidos los bloques 1 y 2 (A1–C2, cuadros 0–899) y C3–C4, que
 * caen en 914 y 927. Lo que sigue (C5 en adelante) solo está retemporizado para que nada aparezca antes de su palabra: lo
 * construyen los bloques siguientes (`v3/b1b2.md`).
 */
export const FPS = 30;
const c = (s: number) => Math.round(s * FPS);

export const DURACION = 5379;

export const B = {
  /* ── Tramo A · el mapa y el precio (P1) ── */
  // A2 · «1696» 0,94: acercamiento ×2,1 alrededor de Lima
  mapaZoom: 6,
  mapaZoomDura: 68,
  // A3 · el disco cae en la regla de la cartela y toca en c 29 (tic); la línea se traza
  disco: 29,
  regla: c(0.94),
  // A4 · «1696» se escribe bajo el disco
  reglaRotulo: c(1.26),
  // A5 · fin de «1696» (2,54): el anillo de Lima se abre en medallón. Fase 1: r 22 → 600 sin mover el centro, 48 c
  // (36 c daba 1255 px/s en el borde: plan §4). Fase 2: crece hasta cubrir el cuadro y su centro va al sillón, 100 c.
  iris: c(2.4),
  irisDura: 48,
  iris2: c(2.4) + 46,
  iris2Dura: 100,
  /** el mapa de fuera se apaga al papel cuando el medallón ya casi cubre el cuadro: hasta ahí el borde es mapa contra mundo */
  mapaSale: c(2.4) + 96,
  mapaSaleDura: 30,
  // A6 · «comerciante» 3,32: se dibuja; la bolsa llena se asienta 3 c después; «un comerciante» con el fin de la palabra
  canete: c(3.32),
  caneteDura: 12,
  bolsa: c(3.32) + 3,
  /** la etiqueta aparece cuando el medallón ya la contiene entera (antes la recortaba), antes de «250» */
  etiqueta: c(4.2),
  caneteRotulo: c(3.88),
  // A7 · «250» 4,50: la flecha de plata sube de la bolsa a la etiqueta (pesado, 27 c); la cifra se escribe con la voz
  plata: c(4.5),
  plataDura: 27,
  cifra250: c(4.5),
  cifra000: c(5.26),
  cifraPesos: c(5.54),
  /** «pesos» 5,54: la bolsa se desinfla y la etiqueta se mece una vez (sonido: bolsa sorda) */
  desinfla: c(5.54),
  // A8 · «virrey» 6,30: el asiento sube de sombra a luz
  asiento: c(6.3),
  virrey: c(6.3),
  // EL PUENTE (7,30–16,3 s; revisión del coordinador 2026-12-12: el tramo quedaba casi vacío). Cadena: la plata sube del
  // comerciante al sillón (inversión) → vuelve al comerciante (recuperar) → crece (y más) → la ponen los de abajo.
  // A9 · «Pagar» 7,30: E1 → E1b, más cerca y bajo: deja la mitad de abajo para los funcionarios
  // A9b · «lógica» 8,84: «inversión» sobre la flecha de plata que ya subió
  inversion: c(8.84),
  // A10 · «esperaba» 10,60: la bolsa que espera recuperar aparece punteada en el asiento; sale «un comerciante»
  vuelve: c(10.6),
  caneteSale: c(10.6),
  // A10b · «recuperar» 11,06: la bolsa baja del asiento al comerciante por una flecha hueca punteada (pesado 20 c)
  viaja: c(11.06),
  viajaDura: 20,
  // A11 · «más» 12,50: la bolsa crece ×1,8 (área ×3,2)
  mas: c(12.5),
  // A12 · «funcionarios» 13,84: tres funcionarios (los futuros corregidores) se dibujan abajo, fuera de la muralla
  funcionarios: c(13.84),
  funcionariosRetrasos: [0, 4, 8],
  // A12b · «abajo» 14,44: de cada uno sube una flecha de plata al virrey (pesado 16 c, 3 c de desfase; terminada en c 455)
  subePlata: c(14.44),
  subePlataDura: 16,
  // A13 · la pausa: la cadena terminada (c 455) se lee quieta 27 c más la pausa de la voz; justo antes de «Arriba» (16,34) la
  // cámara sube (M2, 62 c: con 44 c el borde pasaba de 1000 px/s) y el puente se apaga
  puenteSale: c(16.06),
  /** compatibilidad: el tronco ya no baja en A12; se dibuja entero en C1 («Debajo»), mientras baja la cámara */
  tronco: c(25.42) + 6,
  troncoDura: 88,

  /* ── Tramo B · arriba: el virrey y las dos formas (P2) ── */
  // B1 · «Lima» 17,22
  lima: c(17.22),
  // B2 · «rey» 19,68: la corona (natural 12 c) y la rama al respaldo (ligero 10 c); «rey de España» en 19,92
  corona: c(19.68),
  rama: c(19.68) + 12,
  reyRotulo: c(19.92),
  // B3 · «cargo» 21,24: salen «Lima» y «rey de España» (las chinches entran con su ficha)
  chinches: c(21.24),
  // B4 · «una» 23,26: ficha 1 · B5 · 23,80: ficha 2 (tenso 6 c + impacto 0,025)
  ficha1: c(23.26),
  ficha2: c(23.8),

  /* ── Tramo C · debajo: el corregidor (P3) ── */
  // C1 · «Debajo» 25,42: sale «virrey»; E2 → E3 y el tronco termina de bajar; el contorno del corregidor se anuncia al final
  debajo: c(25.42),
  destino: c(25.42) + 66,
  // C2 · «corregidor» 28,16
  corregidor: c(28.16),
  // C3 · «rey» 30,46: la coronita en la perilla de la vara
  coronita: c(30.46),
  // C4 · «provincia» 30,90: el contorno de la provincia
  contorno: c(30.9),
  // C5 · «juez» 32,32
  juez: c(32.32),
  // C9 · «indio» 37,18: la fila
  fila: c(37.18),
  filaRetrasos: [0, 5, 9, 13, 16, 19, 21],
  // C10 · «tributo» 39,06: la flecha del tributo y su rótulo
  tributo: c(39.06),
  // C13 · «4» 45,32 · «9» 45,68 · «pesos» 46,08
  cifra4: c(45.32),
  cifra9: c(45.68),
  cifraPesosAnio: c(46.08),
  // C14 · «cobraba» 48,10: los hilos al nudo
  hilos: c(48.1),
} as const;

/**
 * Encuadres (centro en el mundo y escala), plan §4. Proyección local con centro de pantalla (540, 940) (`ArbolSh03.tsx`).
 * E2 baja 10 u (cy 300 → 290, dentro del margen de ±40 del plan §2): deja el cielo arriba para las dos fichas.
 */
export const ENCUADRES: Record<string, Encuadre> = {
  E1: { cx: 438, cy: 571, s: 1.32 },
  E1b: { cx: 555, cy: 720, s: 1.2 },
  E2: { cx: 520, cy: 290, s: 1.0 },
  E3: { cx: 450, cy: 990, s: 1.35 },
  E4: { cx: 540, cy: 1400, s: 1.15 },
};

export const MOVIMIENTOS: Movimiento[] = [
  { id: 'M1', desde: c(7.3), dura: 46, de: 'E1', a: 'E1b', peso: 'natural', motivo: '«Pagar por ese cargo»: bajar y abrir lo justo para que quepan abajo los funcionarios' },
  { id: 'M2', desde: c(16.06), dura: 62, de: 'E1b', a: 'E2', peso: 'solemne', motivo: '«Arriba» (16,34): subir a Lima, al cargo, después de leer la cadena quieta; aire arriba para la corona' },
  { id: 'M3', desde: c(25.42), dura: 97, de: 'E2', a: 'E3', peso: 'solemne', motivo: '«Debajo»: bajar con el tronco hasta el corregidor (recorrer)' },
  { id: 'M4', desde: c(35.48), dura: 58, de: 'E3', a: 'E4', peso: 'solemne', motivo: '«Y abajo de todo»: bajar a la provincia vacía' },
];

/**
 * El mapa (pantalla). Lima queda fija en `pantalla` y la escala crece de k0 a k0 × zoom alrededor de ella. Después el anillo
 * de Lima se abre en medallón: fase 1 alrededor de Lima; fase 2, su centro va hacia el centro de la escena de E1.
 */
export const MAPA = {
  lima: { lon: -77.04, lat: -12.05 },
  pantalla: { x: 330, y: 820 },
  /** px por radián en el cuadro 0 */
  k0: 1300,
  zoom: 2.1,
  /** radios del marcador de Lima (px de pantalla) */
  punto: 11,
  anillo: 22,
  /** medallón: radio al final de la fase 1 y al final de la fase 2 (cubre la esquina más lejana desde su centro final) */
  r1: 600,
  r2: 1600,
  centro2: { x: 540, y: 700 },
} as const;
