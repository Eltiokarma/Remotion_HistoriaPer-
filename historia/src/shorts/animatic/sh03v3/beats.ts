import type { Encuadre, Movimiento } from '../../tinta/mundo/camara';

/**
 * sh03 · animatic V3 · bloque 1 (cuadros 0–449). Beats en CUADROS a 30 fps, anclados a la palabra de
 * `videos/shorts/ep1/sh03/v1/voz/palabras.json` (Scribe, ±0,05 s). Plan: `videos/shorts/ep1/sh03/v2/plan_animacion.md` §3,
 * beats 0–13. Lo que cambié respecto del plan, y por qué, está en `v2/bloque1.md`.
 */
export const FPS = 30;
const c = (s: number) => Math.round(s * FPS);

export const B = {
  // 1 · «1696.» 0,96 — el disco cae (tic de sfx en c 29), la regla se traza, el rótulo se escribe
  disco: c(0.96),
  regla: c(0.96),
  reglaRotulo: c(1.26),
  // 2 · pausa — E0 → E1
  cam01: 70,
  cam01Dura: 30,
  // 3 · «comerciante» 3,32 — Cañete se dibuja; la bolsa se asienta; la regla sale
  canete: c(3.32),
  bolsa: c(3.32) + 12,
  caneteRotulo: c(3.86),
  reglaSale: c(4.0),
  // 4 · «250 000» 4,48 — la flecha de plata sube de la bolsa a la etiqueta; la etiqueta se mece al llegar
  plata: c(4.48),
  plataDura: 27,
  // 5 · «virrey» 6,20 — el asiento se ilumina
  asiento: c(6.2),
  virrey: c(6.2),
  // 6 · «Debajo,» 7,22 — salen los rótulos de arriba; el tronco baja y arrastra la cámara (adelantado 0,22 s, ver bloque1.md)
  rotulosArribaSalen: c(6.86),
  tronco: 207,
  troncoDura: 41,
  // destino: el contorno del corregidor se anuncia mientras baja el tronco
  destino: 222,
  // 7 · «corregidor» 8,20
  corregidor: 248,
  corregidorRotulo: c(8.4),
  gobernaba: c(8.6),
  // 8 · «cobraba» 8,76 · «tributo» 9,22
  vara: c(8.76),
  tributo: c(9.22),
  tributoRotulo: c(9.4),
  // 9 · «provincia» 9,80 — E3 → E4 con la tinta quieta
  cam34: 289,
  cam34Dura: 36,
  // 10 · «Cada» 10,94 — el contorno de la provincia da la vuelta (dos plumas desde arriba)
  contorno: 325,
  // 11 · «indio» 11,22 — la fila se asienta de izquierda a derecha, retrasos que se acortan
  fila: c(11.22),
  filaRetrasos: [0, 5, 9, 13, 16, 19, 21],
  // 12 · «debía pagar» 12,56 — abanico de flechas, la del centro primero
  abanico: c(12.56),
  // 13 · «4» 13,06 · «9» 13,70 · «pesos» 14,04 · «al año» 14,54 — la cifra se escribe con la voz
  cifra4: c(13.06),
  cifra9: c(13.7),
  cifraPesos: c(14.04),
  finBloque: 449,
} as const;

/**
 * Encuadres (centro en el mundo y escala). Mundo de 1080 × 2000; la banda del mundo en pantalla es y 400–1480 (centro 940,
 * propio de este short: `ArbolSh03.tsx`, CENTRO_SH). Coordenadas finales, medidas en el render (bloque1.md §2).
 */
export const ENCUADRES: Record<string, Encuadre> = {
  E0: { cx: 600, cy: 330, s: 1.6 },
  E1: { cx: 433, cy: 370, s: 1.4 },
  E3: { cx: 410, cy: 1000, s: 1.35 },
  E4: { cx: 550, cy: 1357, s: 0.9 },
};

export const MOVIMIENTOS: Movimiento[] = [
  { id: 'E0-E1', desde: B.cam01, dura: B.cam01Dura, de: 'E0', a: 'E1', peso: 'solemne', motivo: 'abrir hacia la izquierda: deja el hueco donde se dibuja Cañete' },
  { id: 'E1-E3', desde: B.tronco, dura: B.troncoDura, de: 'E1', a: 'E3', peso: 'solemne', motivo: 'recorrer: la cámara va con la punta del tronco, del virrey al corregidor' },
  { id: 'E3-E4', desde: B.cam34, dura: B.cam34Dura, de: 'E3', a: 'E4', peso: 'solemne', motivo: 'abrir a la provincia: deja aire abajo, donde va a estar la fila' },
];
