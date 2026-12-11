import type { Encuadre, Movimiento } from '../../tinta/mundo/camara';

/**
 * sh03 · animatic V3 · bloque 1 (cuadros 0–449), segunda versión (b). Beats en CUADROS a 30 fps, anclados a la palabra de
 * `videos/shorts/ep1/sh03/v1/voz/palabras.json` (Scribe, ±0,05 s). Diseño y razones: `videos/shorts/ep1/sh03/v2/bloque1_v2_diseno.md`
 * (abre con el mapa del virreinato, el zoom a Lima y el medallón; el fondo de Lima; los seis puntos flojos).
 */
export const FPS = 30;
const c = (s: number) => Math.round(s * FPS);

export const B = {
  // M0 · cuadro 0: el mapa del virreinato con su cartela; «Perú,» 0,12
  // M1 · el acercamiento a Lima (×2,1 alrededor del punto de Lima), mientras la voz dice «1696»
  mapaZoom: 6,
  mapaZoomDura: 68,
  // M1a · «1696.» 0,96 — el disco cae en la regla de la cartela (tic de sfx en c 29), la línea se traza, «1696» se escribe
  disco: c(0.96),
  regla: c(0.96),
  reglaRotulo: c(1.26),
  // M1b · el destino se anuncia: «Lima» se escribe junto al punto mientras la cámara se acerca
  limaRotulo: 40,
  // T · el anillo de Lima se abre en medallón y crece hasta cubrir el cuadro (pausa de la voz 2,54–3,20)
  iris: 74,
  irisDura: 26,
  // 3 · «comerciante» 3,32 — Cañete se dibuja; la bolsa se asienta; «un comerciante» al terminar la palabra
  canete: c(3.32),
  bolsa: c(3.32) + 12,
  caneteRotulo: c(3.86),
  // 4 · «250 000» 4,48 — la flecha de plata sube de la bolsa a la etiqueta; la etiqueta se mece al llegar
  plata: c(4.48),
  plataDura: 27,
  // 5 · «virrey» 6,20 — el asiento se ilumina
  asiento: c(6.2),
  virrey: c(6.2),
  // 6 · «Debajo,» 7,22 — el tronco baja atravesando Lima y la cámara va con su punta (E1 → E3). Arranca al terminar «virrey.»
  // (6,58) para que el recorrido quepa bajo 1000 px/s (bloque1_v2_diseno.md §5)
  tronco: 199,
  troncoDura: 52,
  // destino: el contorno del corregidor se anuncia mientras baja el tronco
  destino: 216,
  // 7 · «corregidor» 8,20 — se dibuja cuando la cámara se detiene (8,37 s, dentro de ±0,5 s de la palabra)
  corregidor: 251,
  corregidorRotulo: 254,
  gobernaba: 260,
  // 8 · «cobraba» 8,76 · «tributo» 9,22 — la flecha del cobro sube desde el nudo (abajo, fuera de cuadro) al papel
  vara: c(8.76),
  tributo: 274,
  tributoRotulo: 282,
  // 9 · «provincia» 9,80 — E3 → E4 con la tinta quieta
  cam34: 291,
  cam34Dura: 38,
  // 10 · «Cada» 10,94 — el contorno de la provincia da la vuelta (dos plumas desde arriba)
  contorno: 329,
  // 11 · «indio» 11,22 — la fila se asienta de izquierda a derecha, retrasos que se acortan
  fila: c(11.22),
  filaRetrasos: [0, 5, 9, 13, 16, 19, 21],
  // 12 · «debía pagar» 12,56 — de cada cabeza corre un hilo hasta el nudo de la flecha del cobro, el del centro primero
  hilos: c(12.56),
  // 13 · «4» 13,06 · «9» 13,70 · «pesos» 14,04 · «al año» 14,54 — la cifra se escribe con la voz
  cifra4: c(13.06),
  cifra9: c(13.7),
  cifraPesos: c(14.04),
  finBloque: 449,
} as const;

/**
 * Encuadres (centro en el mundo y escala). Mundo de 1080 × 2000 (el fondo de Lima se extiende de x −620 a 1720). Proyección
 * local con centro de pantalla (540, 940) (`ArbolSh03.tsx`, CENTRO_SH). Coordenadas medidas y razones: bloque1_v2_diseno.md §5.
 */
export const ENCUADRES: Record<string, Encuadre> = {
  E1: { cx: 438, cy: 571, s: 1.32 },
  E3: { cx: 450, cy: 990, s: 1.35 },
  E4: { cx: 520, cy: 1339, s: 1.35 },
};

export const MOVIMIENTOS: Movimiento[] = [
  { id: 'E1-E3', desde: B.tronco, dura: B.troncoDura, de: 'E1', a: 'E3', peso: 'solemne', motivo: 'recorrer: la cámara va con la punta del tronco, del sillón a través de Lima hasta el corregidor' },
  { id: 'E3-E4', desde: B.cam34, dura: B.cam34Dura, de: 'E3', a: 'E4', peso: 'natural', motivo: 'abrir a la provincia: deja aire abajo, donde va a estar la fila' },
];

/**
 * El mapa (pantalla). Lima queda fija en LIMA_PANTALLA y la escala crece de K0 a K0 × ZOOM alrededor de ella. Después, el
 * anillo de Lima se abre en medallón: su centro viaja de Lima al palacio (el sillón en E1) y su radio crece hasta cubrir el cuadro.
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
} as const;
