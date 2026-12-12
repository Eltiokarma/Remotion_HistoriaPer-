import { azar, semillaDe } from '../../../direction/azar';
import { TINTA } from '../../tinta/estilo';
import { circulo, elipse, rect, rectR, type Elem } from './Dibujo';

/**
 * Piezas del árbol de sh03 (plan_animacion.md §8). Se dibujan en las coordenadas de sus miniaturas de V1
 * (`videos/shorts/ep1/sh03/v1/svg/m01.svg`, `m03.svg`, `m05.svg`) y un grupo las lleva al mundo de 1080 × 2000:
 * mundo = t + e · fuente (e < 0 refleja en x). Los nodos finales (coordenadas de mundo) están en `bloque1.md` §2.
 */
export type Colocacion = { tx: number; ty: number; ex: number; ey: number };
export const aMundo = (c: Colocacion, x: number, y: number) => ({ x: c.tx + c.ex * x, y: c.ty + c.ey * y });
const coloca = (fx: number, fy: number, wx: number, wy: number, e: number, refleja = false): Colocacion => ({
  tx: wx - (refleja ? -e : e) * fx, ty: wy - e * fy, ex: refleja ? -e : e, ey: e,
});

/* ───── P1 · sillón del virrey (m01) ───── */
/** cresta (516, 524) → mundo (600, 130); patas (1330) → 510 */
export const SILLON = coloca(516, 524, 600, 130, 0.4715);
/** índice del panel interior del respaldo: el «asiento» que se ilumina en «virrey» */
export const SILLON_PANEL = 4;
export const SILLON_CAJA: [number, number, number, number] = [242, 524, 790, 1350];
export const sillon: Elem[] = [
  { d: elipse(543.4, 1336, 250.8, 27.4), relleno: TINTA.sombra, alfa: 0.5, borrosa: true },
  { d: rect(324.5, 1026, 31.9, 304), relleno: TINTA.sombra, trazo: 4 },
  { d: rect(675.6, 1026, 31.9, 304), relleno: TINTA.sombra, trazo: 4 },
  { d: 'M315.4 1026 L315.4 661.2 Q516 554.8 716.6 661.2 L716.6 1026 Z', relleno: TINTA.medio, trazo: 8 },
  { d: 'M365.5 1003.2 L365.5 699.2 Q516 623.2 666.5 699.2 L666.5 1003.2 Z', relleno: TINTA.sombra, trazo: 4 },
  { d: 'M424.8 596.6 Q479.5 592.8 493.2 554.8 L516 524.4 L538.8 554.8 Q552.5 592.8 607.2 596.6 Z', relleno: TINTA.luz, trazo: 4 },
  { d: 'M269.8 1026 L762.2 1026 L734.9 1079.2 L297.1 1079.2 Z', relleno: TINTA.luz, trazo: 8 },
  { d: rect(297.1, 1079.2, 437.8, 45.6), relleno: TINTA.medio, trazo: 4 },
  { d: rectR(242.4, 904.4, 73, 38, 15.2), relleno: TINTA.luz, trazo: 4 },
  { d: rectR(716.6, 904.4, 73, 38, 15.2), relleno: TINTA.medio, trazo: 4 },
  { d: 'M274.3 942.4 L274.3 1026', trazo: 5 },
  { d: 'M757.7 942.4 L757.7 1026', trazo: 6 },
  { d: rect(306.2, 1124.8, 36.5, 205.2), relleno: TINTA.medio, trazo: 5 },
  { d: rect(689.3, 1124.8, 36.5, 205.2), relleno: TINTA.sombra, trazo: 6 },
];
/** el reflejo de luz del panel (m01): aparece cuando el panel se ilumina, para que no quede plano */
export const SILLON_REFLEJO = 'M365.5 1003.2 L365.5 699.2 Q470.4 646 461.3 653.6 L424.8 1003.2 Z';

/* ───── P5 · Cañete con su bolsa (m03) ───── */
/** sombrero (270, 721) → mundo (220, 249); pies (1300) → 510 */
export const CANETE = coloca(270, 1300, 220, 510, 0.52);
export const CANETE_CAJA: [number, number, number, number] = [113, 674, 427, 1320];
export const canete: Elem[] = [
  { d: elipse(288.8, 1306, 172.5, 18.8), relleno: TINTA.sombra, alfa: 0.5, borrosa: true },
  { d: 'M186 863.2 Q270 835.2 354 863.2 L426.8 1266.4 L113.2 1266.4 Z', relleno: TINTA.sombra, trazo: 8 },
  { d: rect(214, 1260.8, 39.2, 39.2), relleno: TINTA.tinta },
  { d: rect(286.8, 1260.8, 39.2, 39.2), relleno: TINTA.tinta },
  { d: circulo(270, 790.4, 50.4), relleno: TINTA.luz, trazo: 6 },
  { d: 'M184.3 767.7 Q270 674.5 355.7 767.7 Q270 745 184.3 767.7 Z', relleno: TINTA.tinta, trazo: 3 },
];
export const BOLSA_CAJA: [number, number, number, number] = [367, 1150, 533, 1316];
export const bolsa: Elem[] = [
  { d: elipse(459, 1306, 82.5, 9), relleno: TINTA.sombra, alfa: 0.5, borrosa: true },
  { d: 'M432 1165 Q367.5 1217.5 375 1277.5 Q382.5 1300 450 1300 Q517.5 1300 525 1277.5 Q532.5 1217.5 468 1165 Z', relleno: TINTA.luz, trazo: 6 },
  { d: 'M472.5 1210 Q517.5 1247.5 502.5 1288', trazo: 9, color: TINTA.medio },
  { d: 'M420 1162 L480 1162', trazo: 5 },
];
/** de dónde sale la plata: el nudo de la bolsa */
export const BOLSA_NUDO = { x: 450, y: 1150 };

/* ───── P8 · corregidor (m05, reflejado: la vara a su derecha, que en pantalla es la izquierda; el papel a la otra) ───── */
/** sombrero (516, 615) → mundo (330, 960); pies (1050) → 1320. Debajo de la muralla de Lima (bloque1_v2_diseno.md §5) */
export const CORREGIDOR = coloca(516, 615, 330, 960, 0.828, true);
export const CORREGIDOR_CAJA: [number, number, number, number] = [395, 600, 640, 1070];
export const corregidor: Elem[] = [
  { d: elipse(527.1, 1056, 101.6, 11.1), relleno: TINTA.sombra, alfa: 0.5, borrosa: true },
  { d: 'M453 722.4 Q516 701.4 579 722.4 L608.4 1024.8 L423.6 1024.8 Z', relleno: TINTA.sombra, trazo: 8 },
  { d: rect(474, 1020.6, 29.4, 29.4), relleno: TINTA.tinta },
  { d: rect(528.6, 1020.6, 29.4, 29.4), relleno: TINTA.tinta },
  { d: circulo(516, 667.8, 37.8), relleno: TINTA.luz, trazo: 6 },
  { d: 'M451.7 650.8 Q516 580.9 580.3 650.8 Q516 633.8 451.7 650.8 Z', relleno: TINTA.tinta, trazo: 3 },
  // el papel del cobro, en la mano que recibe (sobresale del cuerpo)
  { d: 'M400 790 L484 778.2 L492.8 841 L408.8 852.8 Z', relleno: TINTA.luz, trazo: 4 },
];
/** P9 · la vara, aparte (se traza de arriba abajo) — en las coordenadas de m05 */
export const VARA = { x: 642, y0: 672, y1: 1050, perilla: 667.8 };
/** a dónde llega la plata del tributo: el borde del papel */
export const PAPEL_MANO = { x: 430, y: 851 };

/* ───── P11 · figura de la fila (m05) ───── */
/** 10 lugares de la fila (7 adultos y, desde el bloque 2, 3 exentos), pies en y 1690 (provincia comprimida, bloque1_v2_diseno.md §5) */
export const FILA = { x0: 185, paso: 82, pie: 1690, escala: 0.92 };
export const filaX = (i: number) => FILA.x0 + i * FILA.paso;
export const FIGURA_CAJA: [number, number, number, number] = [130, 1135, 230, 1352];
export const figura = (valor: string): Elem[] => [
  { d: elipse(185.3, 1346, 48.4, 5.3), relleno: TINTA.sombra, alfa: 0.5, borrosa: true },
  { d: 'M150 1184 Q180 1174 210 1184 L224 1328 L136 1328 Z', relleno: valor, trazo: 4 },
  { d: rect(160, 1326, 14, 14), relleno: TINTA.tinta },
  { d: rect(186, 1326, 14, 14), relleno: TINTA.tinta },
  { d: circulo(180, 1158, 18), relleno: TINTA.luz, trazo: 3 },
];
/** variación con semilla: nunca dos figuras iguales, siempre el mismo alto (puerta M7b) */
export const variacion = (i: number) => {
  const a = azar(semillaDe(`sh03-fila-${i}`));
  return { inclina: a.rango(-2.5, 2.5), ancho: a.rango(0.94, 1.06), cabeza: a.rango(-3, 3) };
};
export const figuraColoca = (i: number): Colocacion => coloca(180, 1340, filaX(i), FILA.pie, FILA.escala);
/** cabeza de la figura i en el mundo (de ahí sale su flecha) */
export const cabezaFila = (i: number) => aMundo(figuraColoca(i), 180, 1132);

/* ───── P7 · el tronco: del pie del sillón al sombrero del corregidor ───── */
/** baja por la plaza y las manzanas y sale de Lima por la puerta de la muralla (PUERTA, en `Lima.tsx`) */
export const TRONCO_P = [[600, 514], [600, 760], [332, 700], [332, 952]] as const;
export const TRONCO = `M${TRONCO_P[0].join(' ')} C${TRONCO_P[1].join(' ')} ${TRONCO_P[2].join(' ')} ${TRONCO_P[3].join(' ')}`;
/** punto del tronco a la fracción u (la cúbica muestreada) — la cámara va con la punta */
export const puntaTronco = (u: number) => {
  const [p0, p1, p2, p3] = TRONCO_P;
  const m = 1 - u;
  const f = (j: 0 | 1): number => m * m * m * p0[j] + 3 * m * m * u * p1[j] + 3 * m * u * u * p2[j] + u * u * u * p3[j];
  return { x: f(0), y: f(1) };
};

/* ───── P10 · contorno de la provincia ───── */
/** puntos del contorno (mundo), empezando arriba al centro: las dos plumas salen de ahí y se encuentran abajo */
export const CONTORNO: [number, number][] = (() => {
  const a = azar(semillaDe('sh03-provincia'));
  const base: [number, number][] = [
    [560, 822], [790, 832], [972, 884], [1016, 1080], [1010, 1400], [1020, 1680], [972, 1866], [760, 1896], [540, 1888],
    [300, 1898], [104, 1868], [62, 1680], [68, 1380], [58, 1080], [104, 886], [320, 834],
  ];
  // la base es la de la primera versión (x 58–1020, y 822–1898), llevada a la provincia comprimida: x 175–900, y 925–1745
  return base.map(([x, y]) => [175 + ((x - 58) * 725) / 962 + a.rango(-8, 8), 925 + ((y - 822) * 820) / 1076 + a.rango(-6, 6)]);
})();

/* ───── P6b · el cobro agrupado (punto 3: las siete flechas «parecían un arpa») ───── */
/** el nudo donde se juntan los hilos de la fila; de ahí sube la única flecha hueca del tributo al papel del corregidor */
export const NUDO = { x: 430, y: 1420 };
/** hilo de la figura i al nudo: una cuadrática que sube de la cabeza y dobla hacia el nudo */
export const hilo = (i: number) => {
  const h = cabezaFila(i);
  const desde = { x: h.x, y: h.y - 14 };
  const ctrl = { x: h.x + (NUDO.x - h.x) * 0.15, y: NUDO.y + 8 };
  return `M${desde.x.toFixed(1)} ${desde.y.toFixed(1)} Q${ctrl.x.toFixed(1)} ${ctrl.y.toFixed(1)} ${NUDO.x} ${NUDO.y}`;
};

/* ───── P10 · la corona del rey (plan §2, B2) y su rima chica, la coronita (C3: perilla de la vara; luego tributo, arca) ───── */
/**
 * Coordenadas locales: el centro de la base en (0, 0), 120 × 76 u. Tres puntas (la del centro más alta) con su perla, una
 * banda con tres piedras. En valor medio: la corona queda «lejos», arriba, y no compite con el sillón. La coronita es la
 * misma geometría a escala 0,18 (22 × 14 u): rima de forma, no un dibujo nuevo.
 */
export const CORONA_CAJA: [number, number, number, number] = [-62, -84, 62, 2];
export const corona: Elem[] = [
  { d: 'M-58 -24 L-54 -62 L-28 -38 L0 -76 L28 -38 L54 -62 L58 -24 Z', relleno: TINTA.medio, trazo: 6 },
  { d: rectR(-60, -26, 120, 26, 5), relleno: TINTA.medio, trazo: 6 },
  { d: circulo(-54, -64, 6) + circulo(0, -79, 7) + circulo(54, -64, 6), relleno: TINTA.luz, trazo: 3 },
  { d: circulo(-30, -13, 4.5) + circulo(0, -13, 5) + circulo(30, -13, 4.5), relleno: TINTA.luz, trazo: 2 },
];
/** dónde va la corona: sobre el sillón, en el cielo de Lima (la base a 140 u de la cresta) */
export const CORONA_EN = { x: 600, y: -10 };
/** la rama que baja de la corona al respaldo: gobierna en su nombre */
export const RAMA_CORONA = 'M600 -4 C600 42 606 86 600 126';
