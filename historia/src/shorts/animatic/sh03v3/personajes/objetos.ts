/**
 * Objetos principales de sh03 v3 (silla DIBUJO): el sitial del virrey, la corona del rey, el libro de las dos cuentas y el
 * padrón de la revisita. Misma pintura que los personajes (`FiguraSvg`) y las mismas reglas de curva (contornos partidos en
 * sus extremos). Coordenadas: base del objeto en y = 0, centro en x = 0.
 */
import { capsula, circulo, conExtremos, contorno, elipse, muestras, type Nodo, type P, type Seg } from './geometria';
import type { Capa, Figura, Linea, Valor } from './figuras';

const forma = (nodos: Nodo[]): Seg[] => conExtremos(contorno(nodos, true));
const abierta = (nodos: P[]): Seg[] => conExtremos(contorno(nodos, false));
const E = (x: number, y: number) => ({ p: [x, y] as [number, number], esquina: true as const });
const espejoX = (nodos: Nodo[]): Nodo[] => nodos.map((n) => (Array.isArray(n) ? [-n[0], n[1]] as P : E(-n.p[0], n.p[1])));
const capa = (nombre: string, formas: Seg[][], valor: Valor, volumen = 3, extra: Partial<Capa> = {}): Capa => ({ nombre, formas: formas.map(conExtremos), valor, volumen, ...extra });

const caja = (capas: Capa[]): [number, number, number, number] => {
  const pts = capas.flatMap((c) => c.formas.flatMap((f) => muestras(f, 4)));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return [Math.min(...xs) - 8, Math.min(...ys) - 8, Math.max(...xs) + 8, Math.max(...ys) + 8];
};

/**
 * Pieza torneada (pata, poste): perfil de radios a lo largo de un eje vertical, contorno simétrico. Cada par (y, r) es un
 * nodo liso: los bulbos y gargantas del torneado salen de la alternancia de radios.
 */
const torneado = (x: number, perfil: [number, number][]): Seg[] => {
  const der: Nodo[] = perfil.map(([y, r], i) => (i === 0 || i === perfil.length - 1 ? E(x + r, y) : [x + r, y] as P));
  const izq: Nodo[] = perfil.slice().reverse().map(([y, r], i, a) => (i === 0 || i === a.length - 1 ? E(x - r, y) : [x - r, y] as P));
  return forma([...der, ...izq]);
};

/** Cinta de ancho `w` a lo largo de una polilínea suave (diademas de la corona). */
const cinta = (pts: P[], w: number): Seg[] => {
  const n = pts.length;
  const nor = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    return [-dy / L, dx / L] as P;
  });
  const izq: Nodo[] = pts.map((p, i) => (i === 0 ? E(p[0] + nor[i][0] * w / 2, p[1] + nor[i][1] * w / 2) : [p[0] + nor[i][0] * w / 2, p[1] + nor[i][1] * w / 2] as P));
  const der: Nodo[] = pts.map((p, i) => (i === n - 1 ? E(p[0] - nor[i][0] * w / 2, p[1] - nor[i][1] * w / 2) : [p[0] - nor[i][0] * w / 2, p[1] - nor[i][1] * w / 2] as P)).reverse();
  der[der.length - 1] = E(pts[0][0] - nor[0][0] * w / 2, pts[0][1] - nor[0][1] * w / 2);
  izq[izq.length - 1] = E(pts[n - 1][0] + nor[n - 1][0] * w / 2, pts[n - 1][1] + nor[n - 1][1] * w / 2);
  return forma([...izq, ...der]);
};

/* ───────────────────────── P1 · el sitial del virrey ───────────────────────── */

/**
 * Sitial de respaldo alto con remate, pomos, cojín, patas torneadas y chambrana calada (auditoría b1b2 §2: «que se lea como
 * silla del poder también con el panel apagado»). Vacío siempre: nadie se sienta. Frontal y simétrico: el centro afirma
 * poder (CLAUDE.md §5). El tapiz del respaldo va en MEDIO y no en sombra (en sombra se leía como espejo o ropero); con
 * `encendido` pasa a luz («virrey»). Los detalles de época llevan [VERIFICAR] en el README.
 */
export const sitial = (encendido = false): Figura => {
  const poste: [number, number][] = [[-128, 8], [-170, 7], [-200, 9], [-214, 6.4], [-300, 6.6], [-330, 9], [-352, 7.4], [-364, 5], [-370, 9.2], [-382, 10.6], [-394, 6], [-400, 1.4]];
  const remate: Nodo[] = [E(-78, -340), [-70, -356], [-56, -360], [-44, -352], [-34, -362], [-20, -378], E(-8, -384), [0, -396], E(8, -384), [20, -378], [34, -362], [44, -352], [56, -360], [70, -356], E(78, -340)];
  const chambrana: Nodo[] = [E(-100, -50), E(100, -50), E(100, -32), [86, -30], [72, -36], [58, -30], [44, -36], [30, -30], [16, -36], [0, -28], [-16, -36], [-30, -30], [-44, -36], [-58, -30], [-72, -36], [-86, -30], E(-100, -32)];
  const clavos = (y: number, x0: number, x1: number, n: number): Seg[][] => Array.from({ length: n }, (_, i) => circulo([x0 + ((x1 - x0) * i) / (n - 1), y], 2.6));
  const capas: Capa[] = [
    capa('postes', [torneado(-84, poste), torneado(84, poste)], 'sombra', 2),
    capa('remate', [forma(remate)], 'sombra', 3, { lineas: [{ segs: abierta([[-44, -352], [-22, -366], [0, -372], [22, -366], [44, -352]]), ancho: 'arista', valor: 'medio' }] }),
    capa('respaldo', [forma([E(-78, -344), E(78, -344), E(78, -196), E(-78, -196)])], encendido ? 'luz' : 'medio', 4, {
      lineas: [{ segs: forma([E(-64, -330), E(64, -330), E(64, -210), E(-64, -210)]), ancho: 'arista', cerrado: true, valor: encendido ? 'medio' : 'luz' }],
    }),
    capa('clavos', [...clavos(-337, -70, 70, 9), ...clavos(-203, -70, 70, 9)], 'luz', 0),
    capa('brazos', [capsula([-84, -226], 6.4, [-112, -226], 6.4), capsula([84, -226], 6.4, [112, -226], 6.4)], 'sombra', 1.5),
    capa('volutas', [circulo([-116, -228], 10), circulo([116, -228], 10)], 'sombra', 1.5, {
      lineas: [-1, 1].map((s) => ({ segs: abierta([[s * 116, -222], [s * 112, -228], [s * 116, -233], [s * 121, -228]]), ancho: 'achurado' as const, valor: 'medio' as Valor })),
    }),
    capa('patasDel', [torneado(-106, [[0, 7.4], [-12, 6.4], [-26, 10], [-40, 6.4], [-60, 6.6], [-76, 10.4], [-92, 6.6], [-118, 7], [-140, 7.6], [-224, 6.8], [-234, 7.6]]),
      torneado(106, [[0, 7.4], [-12, 6.4], [-26, 10], [-40, 6.4], [-60, 6.6], [-76, 10.4], [-92, 6.6], [-118, 7], [-140, 7.6], [-224, 6.8], [-234, 7.6]])], 'sombra', 2),
    capa('chambrana', [forma(chambrana)], 'sombra', 2, { lineas: [{ segs: abierta([[-92, -42], [0, -40], [92, -42]]), ancho: 'achurado', valor: 'medio' }] }),
    capa('asiento', [forma([E(-112, -146), E(112, -146), E(112, -124), E(-112, -124)])], 'sombra', 2),
    // cojín: borde abombado, borlas en las esquinas
    capa('cojin', [forma([E(-104, -146), [-96, -160], [-50, -165], [0, -166], [50, -165], [96, -160], E(104, -146), [0, -142]])], 'lavado2', 2.4),
    capa('borlas', [forma(espejoX([E(102, -146), [108, -140], E(106, -132), E(100, -132), [98, -140]])), forma([E(102, -146), [108, -140], E(106, -132), E(100, -132), [98, -140]])], 'lavado2', 0),
  ];
  return { capas, caja: caja(capas), apoyo: [-110, 110], huesos: [], anclas: { cresta: [0, -396], panel: [0, -270], asiento: [0, -166], pie: [0, 0] } };
};

/* ───────────────────────── P10 · la corona del rey de España ───────────────────────── */

/**
 * Corona real CERRADA (diademas que se juntan en un orbe con cruz): la forma heráldica de la corona de los reyes de España
 * en los siglos XVII y XVIII. `encendida` = tinta plena (su beat, B2; auditoría b1b2 §2: hoy contrasta 1,4:1 con el cielo);
 * si no, medio (lo que ya pasó). `simple` = coronita (aro, casquete y cruz), que a escala 0,18 sigue leyéndose.
 */
export const corona = (encendida = true, simple = false): Figura => {
  const metal: Valor = encendida ? 'tinta' : 'medio';
  const piedra: Valor = encendida ? 'luz' : 'lavado1';
  const aro = forma([E(-58, 0), [0, 3.4], E(58, 0), E(56, -26), [0, -22.6], E(-56, -26)]);
  const casquete = forma([E(-50, -24), [-47, -46], [-28, -64], [0, -70], [28, -64], [47, -46], E(50, -24)]);
  const cruz = [capsula([0, -88], 2.8, [0, -112], 2.8), capsula([-7.6, -103], 2.8, [7.6, -103], 2.8)];
  const orbe = circulo([0, -82], 8.4);
  if (simple) {
    const capas = [capa('casquete', [casquete], encendida ? 'sombra' : 'lavado2', 2), capa('aro', [aro], metal, 2), capa('orbe', [orbe, ...cruz], metal, 0)];
    return { capas, caja: caja(capas), apoyo: null, huesos: [], anclas: { base: [0, 0], cruz: [0, -112] } };
  }
  const floron = (x0: number, k: number): Seg[] => forma([
    E(x0 - 7 * k, -24), [x0 - 8.4 * k, -24 - 6.6 * k], [x0 - 3.4 * k, -24 - 6.4 * k], E(x0 - 1.6 * k, -24 - 9 * k),
    [x0 - 2.4 * k, -24 - 14 * k], E(x0, -24 - 20 * k), [x0 + 2.4 * k, -24 - 14 * k], E(x0 + 1.6 * k, -24 - 9 * k),
    [x0 + 3.4 * k, -24 - 6.4 * k], [x0 + 8.4 * k, -24 - 6.6 * k], E(x0 + 7 * k, -24),
  ]);
  const arco = (x0: number, y0: number, xm: number): P[] => [[x0, y0], [x0 * 1.0, y0 - 18], [xm, -64 + Math.abs(xm) * 0.08], [x0 * 0.24, -73], [0, -75]];
  const diademas = [cinta(arco(-50, -32, -38), 5.6), cinta(arco(50, -32, 38), 5.6), cinta(arco(-25, -34, -20), 5.2), cinta(arco(25, -34, 20), 5.2),
    cinta([[0, -36], [0, -50], [0, -62], [0, -75]], 5.4)];
  const perlas: Seg[][] = [[-44, -52], [-28, -67], [44, -52], [28, -67], [-21, -54], [21, -54], [0, -55]].map((p) => circulo(p as P, 2.4));
  const gemas: Seg[][] = [circulo([-36, -12], 4.8), circulo([0, -11], 5.4), circulo([36, -12], 4.8),
    forma([E(-18, -17), E(-14, -12), E(-18, -7), E(-22, -12)]), forma([E(18, -17), E(22, -12), E(18, -7), E(14, -12)])];
  const capas: Capa[] = [
    capa('casquete', [casquete], encendida ? 'medio' : 'lavado2', 4, { achurado: encendida }),
    capa('diademas', diademas, metal, 1.5),
    capa('perlas', perlas, piedra, 0),
    capa('florones', [floron(-50, 0.8), floron(-25, 1), floron(0, 1.08), floron(25, 1), floron(50, 0.8)], metal, 1),
    capa('aro', [aro], metal, 2),
    capa('gemas', gemas, piedra, 0),
    capa('orbe', [orbe], metal, 1.6, { lineas: [{ segs: abierta([[-8.2, -82], [0, -80], [8.2, -82]]), ancho: 'achurado', valor: piedra }] }),
    capa('cruz', cruz, metal, 0),
  ];
  return { capas, caja: caja(capas), apoyo: null, huesos: [], anclas: { base: [0, 0], cruz: [0, -112] } };
};

/* ───────────────────────── P21/P32 · el libro de las dos cuentas ───────────────────────── */

/**
 * Libro de cuentas. Cerrado (120 × 84 u, lomo con tres nervios, plan §2.4) o abierto (300 × 210 u, dos páginas: COBRÓ a la
 * izquierda, DECLARÓ a la derecha; plan §2.9). `filas`: rayas de cada columna (11 y 5 en el golpe). Los títulos de columna
 * los pone el constructor con `Letrero` (texto sin filtro de pluma).
 */
export const libroCuentas = (abierto = true, filas: [number, number] = [11, 5]): Figura => {
  if (!abierto) {
    const capas: Capa[] = [
      capa('hojas', [forma([E(-56, -6), E(58, -6), E(58, -78), E(-56, -78)])], 'luz', 1),
      capa('tapa', [forma([E(-60, 0), E(56, 0), E(56, -84), E(-60, -84)])], 'sombra', 3, {
        lineas: [-66, -42, -18].map((y) => ({ segs: abierta([[-60, y], [-46, y]]), ancho: 'arista' as const, valor: 'medio' as Valor })),
      }),
      capa('lomo', [forma([E(-60, 0), E(-46, 0), E(-46, -84), E(-60, -84)])], 'sombra', 0, { lineas: [{ segs: abierta([[56, -40], [74, -36], [80, -24]]), ancho: 'arista' }] }),
    ];
    return { capas, caja: caja(capas), apoyo: [-60, 60], huesos: [], anclas: { centro: [0, -42] } };
  }
  const pagina = (s: 1 | -1): Seg[] => forma([E(s * 6, -196), [s * 60, -206], [s * 120, -204], E(s * 146, -200), E(s * 146, -12), [s * 90, -14], [s * 40, -10], E(s * 6, -4)]);
  const rayas = (s: 1 | -1, n: number): Linea[] => Array.from({ length: n }, (_, i) => ({
    segs: abierta([[s * 34, -160 + i * 14], [s * 70, -160 + i * 14]]), ancho: 'arista' as const,
  }));
  const capas: Capa[] = [
    capa('tapa', [forma([E(-154, -196), [-80, -212], E(0, -204), [80, -212], E(154, -196), E(156, 6), [80, 0], E(0, 4), [-80, 0], E(-156, 6)])], 'sombra', 3),
    capa('paginaIzq', [pagina(-1)], 'luz', 3, {
      lineas: [{ segs: abierta([[-130, -176], [-22, -176]]), ancho: 'arista' }, { segs: abierta([[-82, -170], [-82, -16]]), ancho: 'achurado' }, ...rayas(-1, filas[0])],
    }),
    capa('paginaDer', [pagina(1)], 'luz', 3, {
      lineas: [{ segs: abierta([[22, -176], [130, -176]]), ancho: 'arista' }, { segs: abierta([[82, -170], [82, -16]]), ancho: 'achurado' }, ...rayas(1, filas[1])],
    }),
    capa('lomo', [forma([E(-6, -198), E(6, -198), E(6, -4), E(-6, -4)])], 'lavado2', 0),
    capa('cinta', [forma([E(-2, -4), E(4, -4), E(6, 30), E(2, 24), E(-2, 30)])], 'sombra', 0),
  ];
  return {
    capas, caja: caja(capas), apoyo: [-150, 150], huesos: [],
    anclas: { cobro: [-82, -184], declaro: [82, -184], fila6: [-52, -160 + 5 * 14 + 7], cierre: [52, -160 + filas[1] * 14] },
  };
};

/* ───────────────────────── P30 · el padrón de la revisita ───────────────────────── */

/** Tira de papel que se desenrolla de izquierda a derecha (plan §2.8): `largo` total, `avance` 0–1; el rollo se achica. */
export const padron = (largo = 760, avance = 1): Figura => {
  const x1 = Math.max(24, largo * avance);
  const r = 14 * (1 - 0.55 * avance) + 4;
  const tira = forma([E(0, -70), [x1 * 0.5, -71.6], E(x1, -70), E(x1, 0), [x1 * 0.5, 1.4], E(0, 0)]);
  const capas: Capa[] = [
    capa('tira', [tira], 'luz', 2, { lineas: [{ segs: abierta([[8, -60], [x1 - 6, -60]]), ancho: 'achurado' }, { segs: abierta([[8, -10], [x1 - 6, -10]]), ancho: 'achurado' }] }),
    capa('rollo', [forma([E(x1 - r * 0.2, -74), E(x1 + r * 1.6, -74), E(x1 + r * 1.6, 4), E(x1 - r * 0.2, 4)]), conExtremos(elipse([x1 + r * 1.6, -35], r * 0.5, 39))], 'lavado2', 3),
  ];
  return { capas, caja: caja(capas), apoyo: [0, x1 + r], huesos: [], anclas: { punta: [x1, -35] } };
};
