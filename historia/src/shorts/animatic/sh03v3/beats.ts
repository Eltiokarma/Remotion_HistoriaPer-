import type { Encuadre, Movimiento } from '../../tinta/mundo/camara';

/**
 * sh03 · animatic V3 · voz final (`videos/shorts/ep1/sh03/v3/voz/sh03_v3_voz.mp3`, 179,304 s = 5379 cuadros a 30 fps).
 * Beats en CUADROS, anclados a la palabra de `v3/voz/palabras.json` (Scribe, ±0,05 s), según la tabla de
 * `v3/plan_animacion_v3.md` §1 (cuadro = round(s × 30)). Construidos los bloques 1 y 2 (A1–C2, cuadros 0–899) y C3–C4, que
 * caen en 914 y 927. Lo que sigue (C5 en adelante) solo está retemporizado para que nada aparezca antes de su palabra: lo
 * construyen los bloques siguientes (`v3/b1b2.md`). Bloques 1 y 2 rehechos en la v3d con el elenco de `personajes2/` y la
 * auditoría (`v3/auditoria_b1b2.md`; informe `v3/b1b2_v3d.md`).
 */
export const FPS = 30;
const c = (s: number) => Math.round(s * FPS);

export const DURACION = 5379;

export const B = {
  /* ── Tramo A · el mapa y el precio (P1) ── */
  // A2 · «1696» 0,94: acercamiento ×2,1 alrededor de Lima
  /** Karma 12-12 (correcciones_karma_1212): el virreinato entero se ve quieto 1,33 s (con «1696» ya escrito) antes del viaje a Lima; el acercamiento
   *  termina en el mismo cuadro que antes (74) y con la misma escala final, así el iris de P1 no cambia */
  mapaZoom: 40,
  mapaZoomDura: 34,
  // A3 · el disco cae en la regla de la cartela y toca en c 29 (tic); la línea se traza
  disco: 29,
  /** M-3 (auditoría): la cartela y la regla salen (micro, 4 c) antes de que el borde del medallón las alcance (c ≈ 85) */
  cartelaSale: 78,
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
  /** «paga» 3,96: la bolsa pasa del puño a la palma y se abre (pesado 14 c: llega antes de «250») */
  paga: c(3.96),
  bolsa: c(3.32) + 3,
  /** la etiqueta aparece cuando el medallón ya la contiene entera (antes la recortaba), antes de «250» */
  etiqueta: c(4.2),
  /** v3d: dentro de ±0,5 s de «comerciante» (3,32); antes 3,88 quedaba a 0,56 s */
  caneteRotulo: c(3.7),
  // A7 · «250» 4,50: la flecha de plata sube de la bolsa a la etiqueta (pesado, 27 c) y la bolsa se vacía CON ella (M-2); la
  // cifra se escribe con la voz; el fondo se aclara un paso mientras se escribe (M-7: el precio es el primer pico)
  plata: c(4.5),
  plataDura: 27,
  cifra250: c(4.5),
  cifra000: c(5.26),
  cifraPesos: c(5.54),
  /** «pesos» 5,54: la etiqueta se mece una vez (sonido: bolsa sorda; el vaciado ya empezó con la flecha) */
  desinfla: c(5.54),
  // A8 · «virrey» 6,30: el asiento sube de sombra a luz
  asiento: c(6.3),
  virrey: c(6.3),
  // EL PUENTE (7,30–16,3 s; revisión del coordinador 2026-12-12: el tramo quedaba casi vacío). Cadena: la plata sube del
  // comerciante al sillón (inversión) → vuelve al comerciante (recuperar) → crece (y más) → la ponen los de abajo.
  // A9b · «lógica» 8,84: «inversión» sobre la flecha de plata que ya subió
  inversion: c(8.84),
  // A9 · M1 (E1 → E1b) entre «lógica» y «esperaba»: «inversión» ya está escrita; la cámara baja para que quepa el camino
  m1: c(9.3),
  // A10 · «esperaba» 10,60: la bolsa que espera recuperar aparece punteada en el asiento; el comerciante abre la otra mano
  // (paga → espera)
  vuelve: c(10.6),
  /** v3d: «un comerciante» sale ANTES de «inversión» (8,84): en la v3c se encimaban en 9–10 s */
  caneteSale: c(8.84) - 4,
  // A10b · «recuperar» 11,06: la bolsa baja del asiento al comerciante por una flecha hueca punteada (pesado 20 c)
  viaja: c(11.06),
  viajaDura: 20,
  // A11 · «más» 12,50: la bolsa crece ×1,8 (área ×3,2)
  mas: c(12.5),
  // A11b · «cobrándoles» 13,04: el camino real se dibuja desde la puerta y se abre en tres ramales; cada pueblo entra cuando
  // su ramal llega. Sale «inversión»
  camino: c(13.04),
  caminoDura: 24,
  // A12 · «funcionarios» 13,82: un funcionario en cada pueblo (el del centro primero; retrasos que se acortan, M-4)
  funcionarios: c(13.82),
  /** en el orden de `RAMALES` (C, I, D) */
  funcionariosRetrasos: [0, 5, 8],
  // A12b · «abajo» 14,44: cada funcionario levanta la talega y su plata baja por su ramal a la horqueta; de ahí una sola flecha
  // sube por la puerta al sitial (pesado; retrasos 0, 4, 6)
  subePlata: c(14.44),
  subePlataDura: 14,
  subeRetrasos: [0, 4, 6],
  subeTronco: c(14.44) + 12,
  // A13 · la pausa: la cadena terminada (c ≈ 459) se lee quieta; en c 478 el puente sale (8 c, todo a la vez: M-1) y la cámara
  // sube (M2, 40 c, solemne) y para en c 518, antes de que «Lima» se escriba
  puenteSale: 478,
  /** compatibilidad: el tronco ya no baja en A12; se dibuja entero en C1 («Debajo»), mientras baja la cámara */
  tronco: c(25.42) + 6,
  troncoDura: 88,

  /* ── Tramo B · arriba: el virrey y las dos formas (P2) ── */
  // B1 · «Lima» 17,22: se escribe en c 519, con la cámara ya quieta (M-6; +0,08 s)
  lima: 519,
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
  // C1 · «Debajo» 25,42: sale «virrey» y el comerciante se apaga (8 c: E3 ya no lo corta por el cuello, M-9); E2 → E3 y el
  // tronco baja por el camino real y el ramal del centro hasta la vara del corregidor; su contorno se anuncia punteado
  debajo: c(25.42),
  destino: c(25.42) + 70,
  // C2 · «corregidor» 28,16: se dibuja en c 853 (+0,27 s), cuando M3 ya paró (M3 termina en c 853)
  corregidor: c(28.16) + 8,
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
  /** el precio: comerciante y sitial cerca (el comerciante ≈ 37 % del alto); nada abajo todavía */
  E1: { cx: 525, cy: 420, s: 1.6 },
  /** el puente: del sitial a los tres pueblos */
  E1b: { cx: 560, cy: 600, s: 1.45 },
  /** arriba: cielo para la corona y las fichas, el sitial y el palacio */
  E2: { cx: 520, cy: 400, s: 1.4 },
  /** debajo: el corregidor delante de su pueblo */
  E3: { cx: 460, cy: 970, s: 1.55 },
  E4: { cx: 540, cy: 1400, s: 1.15 },
};

/**
 * Velocidad pico del cuadro completo (esquinas de 1080 × 1920, px de diseño por segundo), calculada con la proyección de
 * `ArbolSh03` (centro 540, 940): M1 761 · M2 699 · M3 901 · M4 972 (`b1b2_v3d.md` §4).
 */
export const MOVIMIENTOS: Movimiento[] = [
  { id: 'M1', desde: c(9.3), dura: 40, de: 'E1', a: 'E1b', peso: 'natural', motivo: '«Quien lo compraba esperaba recuperar»: bajar lo justo para que quepa el camino de los de abajo' },
  { id: 'M2', desde: 478, dura: 40, de: 'E1b', a: 'E2', peso: 'solemne', motivo: '«Arriba» (16,34): subir a Lima, al cargo, después de leer la cadena quieta; aire arriba para la corona' },
  { id: 'M3', desde: c(25.42), dura: 90, de: 'E2', a: 'E3', peso: 'solemne', motivo: '«Debajo»: bajar con el tronco por el camino real hasta el corregidor (recorrer)' },
  { id: 'M4', desde: c(35.48), dura: 80, de: 'E3', a: 'E4', peso: 'solemne', motivo: '«Y abajo de todo»: bajar a la provincia vacía (80 c: con 58 c pasaba de 1000 px/s)' },
];

/**
 * El mapa (pantalla). Lima queda fija en `pantalla` y la escala crece de k0 a k0 × zoom alrededor de ella. Después el anillo
 * de Lima se abre en medallón: fase 1 alrededor de Lima; fase 2, su centro va hacia el centro de la escena de E1.
 */
export const MAPA = {
  lima: { lon: -77.04, lat: -12.05 },
  pantalla: { x: 330, y: 820 },
  /** px por radián en el cuadro 0. Karma 12-12: 960 para que entre Sudamérica entera con Lima en el mismo punto de pantalla
   *  (antes 1300: el Brasil y el sur de Chile quedaban fuera y no se veía el tamaño del virreinato) */
  k0: 960,
  /** escala final = 1300 × 1,4 = 1820 px/rad, la de la v3e (la del iris): 1820 / 960 */
  zoom: 1820 / 960,
  /** radios del marcador de Lima (px de pantalla) */
  punto: 13,
  anillo: 30,
  /** medallón: radio al final de la fase 1 y al final de la fase 2 (cubre la esquina más lejana desde su centro final) */
  r1: 600,
  r2: 1600,
  centro2: { x: 540, y: 700 },
} as const;
