/**
 * sh03 v3 · personajes2: los OBJETOS en el estilo aprobado (silla DIBUJO, 2026-12-12): bolsa de monedas, sitial del virrey
 * (apagado y encendido), corona real, libro de dos cuentas y padrón. Masas de un valor con un solo contorno, como las figuras.
 * Cada objeto devuelve una `Figura2` (piezas + anclas para colgar flechas, hilos y rótulos). Origen: el punto de apoyo.
 */
import { cap, circulo, conExtremos, elipse, esq, forma, linea, punto, reloj, suma, type Figura2, type P, type Pieza, type Valor } from './figura';
import { bolsaPiezas } from './elenco';

const fin = (piezas: Pieza[], anclas: Record<string, P>): Figura2 => ({
  piezas: piezas.map((pz) => ({ ...pz, formas: pz.formas.map(reloj), lineas: pz.lineas?.map((l) => ({ ...l, segs: reloj(l.segs) })) })),
  anclas,
});

/**
 * Bolsa suelta (origen = el fondo). `llena`: cerrada; `abierta`: con las monedas; `vacia`: desinflada después de pagar.
 * La bolsa «punteada» (lo que se espera recuperar, A10) es la llena pintada con `apagado`.
 */
export const bolsaObj = (estado: 'llena' | 'abierta' | 'vacia', brillo = false): Figura2 => {
  const b = bolsaPiezas([0, 0], estado === 'abierta' ? 1 : 0, estado === 'vacia' ? 0 : 1, brillo);
  const ps = [...b.atras, ...b.cuerpo];
  if (b.lineas.length) ps.push({ nombre: 'brillo', valor: 'luz', formas: [], lineas: b.lineas });
  return fin(ps, { boca: [0, -140], fondo: [0, 0] });
};

/**
 * Sitial del virrey: sillón de aparato con respaldo alto y cresta. Apagado: el tapiz en tinta (galón y clavos en luz).
 * Encendido («virrey», A8): el tapiz pasa a luz. La madera siempre en tinta. Forma genérica: [VERIFICAR] (README).
 */
export const sitial2 = (encendido: boolean): Figura2 => {
  const tap: Valor = encendido ? 'luz' : 'tinta';
  const det: Valor = encendido ? 'tinta' : 'luz';
  const ps: Pieza[] = [];
  // patas traseras y postes del respaldo
  ps.push({ nombre: 'postes', valor: 'tinta', formas: [cap([-118, 0], 11, [-112, -520], 12), cap([118, 0], 11, [112, -520], 12)] });
  ps.push({ nombre: 'remates', valor: 'tinta', formas: [conExtremos(elipse([-112, -540], 15, 19)), conExtremos(elipse([112, -540], 15, 19))],
    lineas: [punto([-112, -544], 4, 'luz'), punto([112, -544], 4, 'luz')] });
  // cresta tallada
  ps.push({ nombre: 'cresta', valor: 'tinta',
    formas: [forma([esq([-112, -470]), [-96, -500], [-40, -506], [-18, -530], [0, -556], [18, -530], [40, -506], [96, -500], esq([112, -470]), esq([112, -452]), esq([-112, -452])])],
    lineas: [linea([[-70, -478], [-30, -486], [0, -500], [30, -486], [70, -478]], { color: 'luz', ancho: 0.8 }), punto([0, -522], 5, 'luz')] });
  // tapiz del respaldo, con galón y clavos
  const clavos: P[] = [];
  for (let i = 0; i <= 8; i++) { clavos.push([-82 + i * 20.5, -432], [-82 + i * 20.5, -238]); }
  ps.push({ nombre: 'tapiz', valor: tap, formas: [forma([esq([-96, -446]), esq([96, -446]), esq([96, -222]), esq([-96, -222])])],
    lineas: [{ segs: forma([esq([-80, -424]), esq([80, -424]), esq([80, -246]), esq([-80, -246])]), cerrado: true, color: det, ancho: 0.9 },
      ...clavos.map((c) => punto(c, 3.4, det))] });
  // brazos con voluta
  for (const s of [-1, 1]) {
    ps.push({ nombre: `brazo${s}`, valor: 'tinta', formas: [cap([s * 112, -250], 10, [s * 136, -250], 12), cap([s * 136, -250], 12, [s * 130, -150], 9)],
      lineas: [punto([s * 138, -252], 4, 'luz')] });
  }
  // cojín del asiento
  ps.push({ nombre: 'asiento', valor: tap, formas: [forma([[-128, -196], [-60, -214], [0, -216], [60, -214], [128, -196], esq([124, -160]), [0, -150], esq([-124, -160])])],
    lineas: [linea([[-100, -186], [0, -194], [100, -186]], { color: det, ancho: 0.8 })] });
  // faldón, patas delanteras torneadas y travesaño
  ps.push({ nombre: 'faldon', valor: 'tinta', formas: [forma([esq([-124, -162]), esq([124, -162]), esq([120, -128]), [0, -122], esq([-120, -128])])] });
  for (const s of [-1, 1]) {
    ps.push({ nombre: `pata${s}`, valor: 'tinta', formas: [cap([s * 112, -130], 11, [s * 114, 0], 10), conExtremos(elipse([s * 113, -80], 14, 12)), conExtremos(elipse([s * 114, -34], 13, 11))] });
  }
  ps.push({ nombre: 'travesaño', valor: 'tinta', formas: [cap([-112, -52], 7, [112, -52], 7)] });
  return fin(ps, { cresta: [0, -556], panel: [0, -334], asiento: [0, -206], pie: [0, 0] });
};

/**
 * Corona real cerrada (Corona de España): aro claro con piedras, florones, arcos de tinta sobre el casquete claro, orbe y cruz.
 * `simple`: la coronita de tres puntas (la perilla de la vara, el frente del arca; plan C3, C11, C17).
 */
export const corona2 = (simple = false): Figura2 => {
  const ps: Pieza[] = [];
  if (simple) {
    ps.push({ nombre: 'coronita', valor: 'luz',
      formas: [forma([esq([-40, 0]), esq([-44, -38]), [-30, -22], esq([-20, -46]), [-8, -24], esq([0, -54]), [8, -24], esq([20, -46]), [30, -22], esq([44, -38]), esq([40, 0])])],
      lineas: [linea([[-40, -10], [40, -10]], { ancho: 0.8 }), punto([0, -54], 5), punto([-20, -46], 4), punto([20, -46], 4)] });
    return fin(ps, { base: [0, 0], cruz: [0, -60] });
  }
  // casquete detrás de los arcos
  ps.push({ nombre: 'casquete', valor: 'luz', formas: [forma([[-74, -52], [-70, -110], [-40, -150], [0, -160], [40, -150], [70, -110], [74, -52]])] });
  // arcos: tres visibles, de tinta, que se juntan arriba
  ps.push({ nombre: 'arcos', valor: 'tinta', formas: [
    forma([[-76, -50], [-72, -120], [-36, -158], [0, -164], esq([0, -150]), [-28, -146], [-58, -114], [-62, -50]]),
    forma([[76, -50], [72, -120], [36, -158], [0, -164], esq([0, -150]), [28, -146], [58, -114], [62, -50]]),
    cap([0, -52], 7, [0, -158], 7),
  ], lineas: [[-66, -100], [-46, -136], [66, -100], [46, -136], [0, -90], [0, -126]].map((p) => punto(p as P, 3.4, 'luz')) });
  // orbe y cruz
  ps.push({ nombre: 'orbe', valor: 'tinta', formas: [conExtremos(circulo([0, -178], 15))], lineas: [linea([[-15, -178], [15, -178]], { color: 'luz', ancho: 0.8 })] });
  ps.push({ nombre: 'cruz', valor: 'tinta', formas: [cap([0, -192], 4.5, [0, -226], 4.5), cap([-12, -212], 4.5, [12, -212], 4.5)] });
  // florones sobre el aro
  ps.push({ nombre: 'florones', valor: 'luz', formas: [-60, -30, 0, 30, 60].map((x) => forma([esq([x - 10, -46]), [x - 9, -58], esq([x, -72]), [x + 9, -58], esq([x + 10, -46])])) });
  // aro con piedras (rombos y óvalos alternos)
  ps.push({ nombre: 'aro', valor: 'luz', formas: [forma([esq([-84, -50]), [0, -58], esq([84, -50]), esq([80, 0]), [0, 6], esq([-80, 0])])],
    lineas: [-56, -28, 0, 28, 56].flatMap((x, i) => (i % 2
      ? [punto([x, -24], 7)]
      : [{ segs: forma([esq([x, -36]), esq([x + 8, -24]), esq([x, -12]), esq([x - 8, -24])]), cerrado: true, lleno: 'tinta' as Valor, ancho: 0 }])) });
  return fin(ps, { base: [0, 0], cruz: [0, -226], aro: [0, -26] });
};

/**
 * Libro de dos cuentas (plan §2.9): abierto, dos páginas con su columna de rayas (COBRÓ a la izquierda, DECLARÓ a la derecha;
 * los títulos los pone el rótulo, no el objeto). `filas` = rayas de cada columna; la segunda se corta antes (11 contra 5).
 * Cerrado: tapa de tinta con el canto de las hojas claro. Origen: el centro del lomo, abajo.
 */
export const libro2 = (abierto = true, filas: [number, number] = [11, 5]): Figura2 => {
  const ps: Pieza[] = [];
  if (!abierto) {
    ps.push({ nombre: 'hojas', valor: 'luz', formas: [forma([esq([-140, -20]), esq([140, -20]), esq([146, -6]), esq([-134, -6])])] });
    ps.push({ nombre: 'tapa', valor: 'tinta', formas: [forma([esq([-150, -24]), esq([-140, -220]), esq([150, -220]), esq([150, -24]), [0, -20]])],
      lineas: [{ segs: forma([esq([-120, -200]), esq([130, -200]), esq([130, -44]), esq([-124, -44])]), cerrado: true, color: 'luz', ancho: 0.7 }] });
    return fin(ps, { centro: [0, -120], lomo: [-150, -120] });
  }
  ps.push({ nombre: 'tapas', valor: 'tinta', formas: [forma([esq([-168, -10]), [-160, -226], [-80, -238], esq([0, -222]), [80, -238], [160, -226], esq([168, -10]), [80, -2], esq([0, 8]), [-80, -2]])] });
  const pagina = (s: 1 | -1) => forma([esq([0, -6]), [s * 40, -22], [s * 100, -20], esq([s * 154, -14]), esq([s * 150, -220]), [s * 100, -226], [s * 40, -228], esq([0, -214])]);
  const ancla: Record<string, P> = { centro: [0, -110] };
  const rayas = (s: 1 | -1, n: number) => Array.from({ length: n }, (_, i) => {
    const y = -186 + i * 14;
    return linea([[s * 46, y], [s * 82, y]], { ancho: 0.55 });
  });
  ps.push({ nombre: 'pagina-cobro', valor: 'luz', formas: [pagina(-1)],
    lineas: [linea([[-132, -200], [-28, -202]], { ancho: 0.8 }), ...rayas(-1, filas[0])] });
  ps.push({ nombre: 'pagina-declaro', valor: 'luz', formas: [pagina(1)],
    lineas: [linea([[28, -202], [132, -200]], { ancho: 0.8 }), ...rayas(1, filas[1]),
      // raya de cierre bajo la última fila de DECLARÓ
      linea([[30, -186 + filas[1] * 14 - 4], [130, -186 + filas[1] * 14 - 4]], { ancho: 1.1 })] });
  ps.push({ nombre: 'lomo', valor: 'tinta', formas: [], lineas: [linea([[0, -214], [0, -6]], { ancho: 0.8 })] });
  ancla.cobro = [-64, -200]; ancla.declaro = [64, -200];
  ancla.fila6 = [-64, -186 + 5 * 14]; ancla.cierre = [80, -186 + filas[1] * 14 - 4];
  return fin(ps, ancla);
};

/**
 * Padrón de la revisita (plan F5, F8): tira de papel que se desenrolla de izquierda a derecha. `avance` 0–1; el rollo se achica
 * mientras avanza. Marcas: una raya bajo cada adulto (`rayas`), nada bajo los exentos. Origen: el borde izquierdo, al centro.
 * Forma (rollo o cuaderno): [VERIFICAR] (README).
 */
export const padron2 = (largo = 760, avance = 1, rayas: number[] = []): Figura2 => {
  const x1 = largo * avance;
  const rr = 22 - 10 * avance;
  const ps: Pieza[] = [];
  if (x1 > 4) {
    ps.push({ nombre: 'tira', valor: 'luz', formas: [forma([esq([0, -34]), esq([x1, -34]), esq([x1, 34]), esq([0, 34])])],
      lineas: [linea([[16, -18], [x1 - 8, -18]], { ancho: 0.5 }),
        ...rayas.filter((x) => x < x1 - 10).map((x) => linea([[x - 16, 6], [x + 16, 6]], { ancho: 1 }))] });
  }
  ps.push({ nombre: 'rollo', valor: 'luz', formas: [conExtremos(elipse([x1, 0], rr * 0.7, 38))], lineas: [{ segs: conExtremos(elipse([x1 + 2, 0], rr * 0.3, 14)), cerrado: true, ancho: 0.7 }] });
  ps.push({ nombre: 'varilla', valor: 'tinta', formas: [cap([0, -40], 5, [0, 40], 5)] });
  return fin(ps, { inicio: [0, 0], rollo: [x1, 0] });
};

export { suma };
