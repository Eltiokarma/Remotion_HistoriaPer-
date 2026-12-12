/**
 * sh03 v3 · personajes2: PRUEBA DE ESTILO (silla DIBUJO, 2026-12-12). Ilustración plana de medio cuerpo: masas de UN valor
 * (tinta o luz) con un contorno de un solo grosor, cara con expresión y manos con dedos. Lo que se toma de las referencias
 * de Karma y por qué: `videos/shorts/ep1/sh03/v3/personajes2/README.md`.
 *
 * Unidades: las de la figura, con el ORIGEN EN LA BASE DEL CUELLO y la y hacia abajo. Cabeza (mentón–coronilla) = 120 u;
 * hombros = 196 u (dos anchos de cabeza). La figura mira hacia +x (cabeza de tres cuartos); `espejar` la da vuelta.
 *
 * Esqueleto: la pose son números (`Rig`): hombros, inclinación de la cabeza, ángulos de brazo y antebrazo y la mano. Entre dos
 * poses se mezcla el rig (`mezclaRig`), no el dibujo, así se anima con `tramo()`. Las formas pasan por `conExtremos` (método
 * del reloj) y se pueden auditar con `auditar` de `../personajes/geometria`.
 */
import {
  capsula, circulo, conExtremos, contorno, elipse, extremos, girar, largo, mapa, mezcla, resta, suma, type Nodo, type P, type Seg,
} from '../personajes/geometria';

export type Valor = 'tinta' | 'luz';
/** Un trazo interior (pliegue, ceja, botón, raya de la chuspa). `lleno` = punto relleno (ojo, botón). */
export type Linea = { segs: Seg[]; color?: Valor; cerrado?: boolean; ancho?: number; lleno?: Valor };
/** Una pieza: varias formas con UN valor; se pinta con el truco de la unión (trazo doble debajo y relleno encima). */
export type Pieza = { nombre: string; formas: Seg[][]; valor: Valor; lineas?: Linea[]; sinContorno?: boolean };
export type Figura2 = { piezas: Pieza[]; anclas: Record<string, P> };

/** Grosor del contorno, en u de la figura (uniforme, extremos redondos). */
export const LINEA = 5;

/* ───────────────────────── ayudas ───────────────────────── */

const rad = (g: number) => (g * Math.PI) / 180;
/** Punto a `r` de `o` en el ángulo de pantalla `g` (0 = +x, 90 = abajo). */
export const pol = (o: P, r: number, g: number): P => [o[0] + r * Math.cos(rad(g)), o[1] + r * Math.sin(rad(g))];
const forma = (nodos: Nodo[], cerrado = true, f = 1): Seg[] => conExtremos(contorno(nodos, cerrado, f));
const esq = (p: P): Nodo => ({ p, esquina: true });
const linea = (nodos: P[], o: Partial<Linea> = {}): Linea => ({ segs: forma(nodos, false), ...o });
const punto = (c: P, r: number, v: Valor = 'tinta'): Linea => ({ segs: conExtremos(circulo(c, r)), cerrado: true, lleno: v, ancho: 0 });
const cap = (a: P, ra: number, b: P, rb: number): Seg[] => conExtremos(capsula(a, ra, b, rb));

/**
 * Repaso final del método del reloj, DESPUÉS de girar la cabeza (girar una forma saca los puntos de sus extremos): parte cada
 * cúbica en sus extremos de x e y con un margen de 0,02 y descarta los cortes que dejarían un tramo de menos de 1,5 u.
 */
const partir = (s: Seg, t: number): [Seg, Seg] => {
  const [a, b, c, d] = s;
  const ab = mezcla(a, b, t), bc = mezcla(b, c, t), cd = mezcla(c, d, t);
  const abc = mezcla(ab, bc, t), bcd = mezcla(bc, cd, t), m = mezcla(abc, bcd, t);
  return [[a, ab, abc, m], [m, bcd, cd, d]];
};
export const reloj = (segs: Seg[]): Seg[] => segs.flatMap((s) => {
  const cuerda = largo(resta(s[3], s[0]));
  const ts = extremos(s, 0.02).filter((t) => t * cuerda > 1.5 && (1 - t) * cuerda > 1.5);
  const out: Seg[] = [];
  let resto = s, prev = 0;
  for (const t of ts) {
    if (t - prev < 0.02) continue;
    const [a, b] = partir(resto, (t - prev) / (1 - prev));
    out.push(a); resto = b; prev = t;
  }
  out.push(resto);
  return out;
});

/* ───────────────────────── rig ───────────────────────── */

export type TipoMano = 'abierta' | 'agarra' | 'relajada' | 'cuenco' | 'oculta';
/** Ángulos de pantalla del brazo y del antebrazo, giro de la mano y `escorzo` (0–1: el antebrazo que viene hacia la cámara se acorta). */
export type Brazo = { hombro: number; codo: number; mano: number; tipo: TipoMano; escorzo?: number };
export type Cara = {
  /** ceja: alto del extremo interior y del exterior (− = arriba), en u */
  cejaIn: number; cejaEx: number;
  /** párpado: 0 = abierto, 1 = medio cerrado (satisfecho) */
  parpado: number;
  /** boca: curva (+ = sonrisa), apertura (0 = línea) y torcida (+ = sube el lado de adelante) */
  boca: number; abre: number; torcida: number;
  /** ojeras y arruga del entrecejo */
  ojeras: number; ceño: number;
};
export type Rig = {
  /** alto de los hombros (− = sube, el encogerse de «no puede») */
  hombros: number;
  /** inclinación de la cabeza en grados (+ = hacia adelante) */
  cabeza: number;
  /** cuánto baja la cabeza (cansancio) */
  baja: number;
  D: Brazo; I: Brazo;
  cara: Cara;
};

const num = (a: number, b: number, k: number) => a + (b - a) * k;
/** Mezcla dos poses: ángulos y gestos se interpolan; el tipo de mano cambia a la mitad. */
export const mezclaRig = (a: Rig, b: Rig, k: number): Rig => {
  const br = (x: Brazo, y: Brazo): Brazo => ({
    hombro: num(x.hombro, y.hombro, k), codo: num(x.codo, y.codo, k), mano: num(x.mano, y.mano, k), tipo: k < 0.5 ? x.tipo : y.tipo,
    escorzo: num(x.escorzo ?? 1, y.escorzo ?? 1, k),
  });
  const cara = Object.fromEntries(Object.keys(a.cara).map((c) => [c, num(a.cara[c as keyof Cara], b.cara[c as keyof Cara], k)])) as Cara;
  return { hombros: num(a.hombros, b.hombros, k), cabeza: num(a.cabeza, b.cabeza, k), baja: num(a.baja, b.baja, k), D: br(a.D, b.D), I: br(a.I, b.I), cara };
};

/* ───────────────────────── manos ───────────────────────── */

/**
 * Una mano con dedos. `w` = muñeca, `a` = dirección muñeca → dedos (grados de pantalla), `lado` = de qué lado queda el pulgar
 * (+1 = a la derecha de la dirección). Proporciones del skill (§ Manos): palma ≈ 1,1 muñeca, dedos en dos falanges con
 * k = 0,92 · 1,06 · 1,0 · 0,8, mano total ≈ 0,7 de la cabeza (84 u).
 */
export const mano = (nombre: string, w: P, a: number, lado: 1 | -1, tipo: TipoMano): Pieza[] => {
  if (tipo === 'oculta') return [];
  const L = (x: number, y: number): P => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [w[0] + x * c - y * lado * s, w[1] + x * s + y * lado * c]; };
  const da = (g: number) => a + g * lado;
  const piezas: Pieza[] = [];
  const kDedo = [0.92, 1.06, 1.0, 0.8];
  const yDedo = [13, 4.5, -4.5, -13]; // índice (lado del pulgar) → meñique, en el puño
  const yAbierta = [17, 5.7, -5.7, -17]; // la palma abierta es más ancha: los dedos se separan
  if (tipo === 'agarra') {
    // puño de dorso: la palma, cuatro dedos doblados apilados delante y el pulgar encima
    piezas.push({ nombre: `${nombre}-dorso`, valor: 'luz', formas: [forma([L(-2, -15), L(16, -19), L(32, -18), L(40, -6), L(40, 8), L(30, 19), L(14, 18), L(-2, 15)])] });
    [3, 2, 1, 0].forEach((i) => {
      const y = yDedo[i] * 1.05;
      piezas.push({ nombre: `${nombre}-dedo${i}`, valor: 'luz', formas: [cap(L(33, y), 7.4, L(41, y), 7)] });
    });
    piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(L(8, 15), 7.5, L(30, 18), 6.8)] });
    return piezas;
  }
  // abierta (palma arriba), cuenco (dedos y pulgar hacia arriba) y relajada (dedos juntos, algo doblados)
  const abre = tipo === 'abierta' ? 12 : tipo === 'cuenco' ? 3 : 1.5;
  const curva = tipo === 'abierta' ? -4 : tipo === 'cuenco' ? -34 : 22;
  [3, 2, 1, 0].forEach((i) => {
    const base = L(36, tipo === 'abierta' ? yAbierta[i] : yDedo[i]);
    const g = da((1.5 - i) * abre); // el índice se abre hacia su lado: abanico divergente
    const l1 = 19 * kDedo[i], l2 = 16 * kDedo[i];
    const m = pol(base, l1, g);
    const p = pol(m, l2, g + curva * lado);
    const rd = tipo === 'abierta' ? 0.86 : 1;
    piezas.push({ nombre: `${nombre}-dedo${i}`, valor: 'luz', formas: [cap(base, 7 * rd, m, 6.6 * rd), cap(m, 6.6 * rd, p, 5.8 * rd)] });
  });
  piezas.push({
    nombre: `${nombre}-palma`, valor: 'luz',
    formas: [forma(tipo === 'abierta'
      ? [L(-2, -14), L(20, -20), L(38, -21), L(43, 0), L(38, 22), L(20, 21), L(-2, 14)]
      : [L(-2, -14), L(20, -18), L(38, -17), L(42, 0), L(38, 18), L(20, 19), L(-2, 14)])],
    lineas: tipo === 'relajada' ? [] : [linea([L(14, 9), L(22, 2), L(32, -1)], { ancho: 0.7 })],
  });
  const gp = da(tipo === 'cuenco' ? -64 : tipo === 'abierta' ? 48 : 22);
  const t0 = L(10, tipo === 'cuenco' ? -12 : 14), t1 = pol(t0, 20, gp), t2 = pol(t1, 15, gp + (tipo === 'cuenco' ? 24 : -24) * lado);
  piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(t0, 8, t1, 7), cap(t1, 7, t2, 6)] });
  return piezas;
};

/* ───────────────────────── cabeza y cara ───────────────────────── */

export type Pelo = 'melena' | 'corto';
type Cabeza = { centro: P; giro: number };

/** Contorno de la cabeza de tres cuartos (mira a +x): el mentón adelante, la nuca atrás. Relativo al centro. */
const CABEZA: Nodo[] = [[-4, -62], [-38, -50], [-50, -16], [-46, 20], [-30, 46], [-4, 58], [16, 60], [36, 44], [48, 16], [50, -20], [32, -52]];

const cara = (c: P, k: Cara): Linea[] => {
  const F = suma(c, [14, 6]);
  const ojos: P[] = [suma(F, [-18, -4]), suma(F, [16, -4])];
  const out: Linea[] = [];
  ojos.forEach((o, i) => {
    const s = i === 0 ? -1 : 1; // −1 = ojo cercano (izquierda), +1 = lejano
    const r = i === 0 ? 5.4 : 4.8;
    out.push(punto(o, r));
    if (k.parpado > 0.02) {
      // párpado: una línea recta que tapa la mitad de arriba del ojo (mirada de quien ya sabe el precio)
      const y = o[1] - r + 2 * r * 0.55 * k.parpado;
      out.push({ segs: forma([[o[0] - r - 3, y + 1], [o[0] + r + 3, y - 1]], false), ancho: 1.1 });
      out.push({ segs: conExtremos(contorno([[o[0] - r - 1, y - 0.5], [o[0] - r, o[1] - r - 2], [o[0] + r, o[1] - r - 2], [o[0] + r + 1, y - 0.5]], true)), lleno: 'luz', ancho: 0, cerrado: true });
    }
    // ceja: extremo interior y exterior
    const yIn = o[1] - 16 + k.cejaIn, yEx = o[1] - 16 + k.cejaEx;
    const xIn = o[0] - s * 5, xEx = o[0] + s * 13;
    out.push(linea([[xIn, yIn], [(xIn + xEx) / 2, (yIn + yEx) / 2 - 2], [xEx, yEx]], { ancho: 1.15 }));
    if (k.ojeras > 0.02) out.push(linea([[o[0] - 7, o[1] + 9], [o[0], o[1] + 11 + 2 * k.ojeras], [o[0] + 7, o[1] + 9]], { ancho: 0.6 }));
  });
  if (k.ceño > 0.02) out.push(linea([[F[0] - 2, F[1] - 22], [F[0] - 1, F[1] - 13]], { ancho: 0.7 }));
  // nariz de tres cuartos: sale hacia adelante y vuelve
  out.push(linea([[F[0] + 5, F[1] - 2], [F[0] + 13, F[1] + 13], [F[0] + 5, F[1] + 16]], { ancho: 0.9 }));
  // boca
  const M = suma(F, [2, 31]);
  const ext = 12;
  const iz: P = [M[0] - ext, M[1] - k.boca * 0.5 + k.torcida * 0.4];
  const de: P = [M[0] + ext, M[1] - k.boca * 0.5 - k.torcida];
  const medio: P = [M[0], M[1] + k.boca * 0.5];
  if (k.abre > 0.5) {
    const ab = k.abre;
    out.push({ segs: forma([iz, [M[0], M[1] - ab * 0.35 + k.boca * 0.2], de, [M[0], M[1] + ab]]), cerrado: true, lleno: 'tinta', ancho: 0 });
  } else {
    out.push(linea([iz, medio, de], { ancho: 1 }));
  }
  if (k.torcida > 2) out.push(linea([[de[0] + 1, de[1] - 4], [de[0] + 3, de[1] + 2]], { ancho: 0.7 }));
  return out;
};

/** Pelo: la masa de atrás (debajo de la cabeza) y la de adelante (encima, marca la línea del pelo). */
const pelo = (c: P, t: Pelo): { atras: Seg[]; adelante: Seg[] } => {
  const R = (ps: P[]): P[] => ps.map((p) => suma(c, p));
  if (t === 'melena') {
    // melena de fines del XVII hasta los hombros, con rizos en el borde de abajo
    // rizos: el borde de atrás y de abajo ondula (salientes y entrantes alternos)
    const rizos: P[] = [[-60, -38], [-70, -22], [-62, -8], [-74, 8], [-64, 22], [-74, 40], [-60, 50], [-64, 68], [-46, 68], [-40, 84], [-26, 72], [-14, 80], [-6, 64]];
    return {
      atras: forma(R([[20, -64], [-24, -68], [-50, -54], ...rizos, [-12, 30], [-10, -20]])),
      adelante: forma(R([[40, -48], [18, -40], [-6, -34], [-22, -14], [-28, 22], [-40, 48], [-52, 20], [-54, -24], [-34, -56], [4, -66], [30, -60]])),
    };
  }
  // corto con flequillo (como los dibuja Guaman Poma), a la altura de la oreja
  const fleco: P[] = [[50, -24], [40, -32], [30, -24], [18, -31], [6, -24], [-6, -31], [-18, -24]];
  return {
    atras: forma(R([[10, -66], [-30, -60], [-54, -30], [-54, 10], [-40, 22], [-24, -6]])),
    adelante: forma(R([...fleco, [-30, -18], [-38, 6], [-36, 26], [-48, 30], [-56, 0], [-52, -38], [-26, -64], [14, -70], [44, -52]])),
  };
};

/* ───────────────────────── personajes ───────────────────────── */

export type Tipo2 = 'comerciante' | 'corregidor' | 'tributario';
export type Opciones2 = {
  /** comerciante: la bolsa en la mano (quieto o paga) */
  bolsa?: boolean;
  /** tributario: monedas en el cuenco de las manos */
  monedas?: number;
  /** brillo (líneas de acción) alrededor de las monedas que asoman */
  brillo?: boolean;
};

const brazoFK = (S: P, b: Brazo, l1 = 128, l2 = 116) => {
  const E = pol(S, l1, b.hombro);
  const W = pol(E, l2 * (b.escorzo ?? 1), b.codo);
  return { S, E, W };
};

/**
 * Bolsa de monedas. `colgada`: el puño la sujeta por el cuello (cerrada). `abierta`: apoyada en la palma, con la boca abierta,
 * las monedas que asoman y, si `brillo`, tres líneas de acción (la plata que se ofrece, ref3).
 */
export const bolsa = (o: P, modo: 'colgada' | 'abierta', brillo: boolean): { atras: Pieza[]; cuerpo: Pieza[]; lineas: Linea[] } => {
  const R = (ps: P[]): P[] => ps.map((p) => suma(o, p));
  if (modo === 'colgada') {
    // o = el cuello, bajo el puño
    return {
      atras: [],
      cuerpo: [
        { nombre: 'bolsa', valor: 'luz', formas: [forma(R([[-10, -2], [-26, 26], [-50, 70], [-46, 110], [-12, 128], [28, 126], [54, 104], [54, 64], [28, 24], [10, -2]]))],
          lineas: [linea(R([[-6, 40], [-12, 70], [-10, 98]]), { ancho: 0.7 }), linea(R([[20, 46], [26, 74]]), { ancho: 0.7 })] },
        { nombre: 'cordon', valor: 'tinta', formas: [forma(R([[-12, 2], [0, 0], [12, 2], [13, 10], [0, 9], [-13, 10]]))] },
      ],
      lineas: [],
    };
  }
  // o = el fondo de la bolsa, sobre la palma
  const mon: P[] = [[-20, -150], [4, -160], [24, -146]];
  const atras: Pieza[] = mon.map((m, i) => ({
    nombre: `moneda${i}`, valor: 'luz' as Valor, formas: [conExtremos(elipse(suma(o, m), 15, 15))],
    lineas: [{ segs: conExtremos(elipse(suma(o, m), 8, 8)), cerrado: true, ancho: 0.7 }],
  }));
  const cuerpo: Pieza[] = [
    { nombre: 'bolsa', valor: 'luz',
      formas: [forma(R([[-34, -140], [-14, -132], [0, -138], [16, -131], [36, -140], [26, -118], [20, -102], [48, -76], [64, -34], [56, -6], [20, 4], [-20, 4], [-56, -6], [-64, -34], [-48, -76], [-20, -102], [-26, -118]]))],
      lineas: [linea(R([[-10, -78], [-20, -48], [-16, -18]]), { ancho: 0.7 }), linea(R([[22, -72], [30, -40]]), { ancho: 0.7 })] },
    { nombre: 'cordon', valor: 'tinta', formas: [forma(R([[-22, -110], [0, -106], [22, -110], [24, -98], [0, -95], [-24, -98]]))] },
  ];
  const lineas: Linea[] = [];
  if (brillo) {
    const c = suma(o, [2, -156]);
    [-135, -95, -55].forEach((g) => lineas.push(linea([pol(c, 34, g), pol(c, 54, g)], { ancho: 1.1 })));
    [-165, -20].forEach((g) => lineas.push(linea([pol(c, 40, g), pol(c, 50, g)], { ancho: 1.1 })));
  }
  return { atras, cuerpo, lineas };
};

/** Vara de justicia: palo en tinta, casquillo y pomo de plata (luz). */
const vara = (x: number, arriba: number, abajo = 1000): Pieza[] => [
  { nombre: 'vara', valor: 'tinta', formas: [cap([x, arriba], 6.5, [x, abajo], 6.5)] },
  { nombre: 'pomo', valor: 'luz', formas: [conExtremos(elipse([x, arriba - 14], 16, 18))], lineas: [linea([[x - 15, arriba - 2], [x + 15, arriba - 2]], { ancho: 0.8 })] },
];

/** Monedas apiladas en el cuenco (de canto: elipses). */
const pila = (base: P, n: number): Pieza[] => Array.from({ length: n }, (_, i) => ({
  nombre: `pila${i}`, valor: 'luz' as Valor, formas: [conExtremos(elipse(suma(base, [i % 2 ? 3 : -2, -i * 11]), 27, 9))],
}));

const torso = (ancho = 1, hombros = 0): Seg[] => {
  const h = hombros;
  const x = (v: number) => v * ancho;
  return forma([
    [x(-24), -6], [x(-66), 10 + h], [x(-94), 30 + h], [x(-100), 110], [x(-88), 250], [x(-94), 380], [x(-98), 600], esq([x(-100), 900]),
    esq([x(100), 900]), [x(98), 600], [x(94), 380], [x(88), 250], [x(100), 110], [x(94), 30 + h], [x(66), 10 + h], [x(24), -6], [0, -8],
  ]);
};

/**
 * Arma la figura con su pose. Orden de pintura = orden de la lista: pelo de atrás → cuello → cuerpo y ropa → brazo de atrás
 * → cabeza, cara, pelo de adelante, sombrero → brazo de adelante → objetos que van en la mano.
 */
export const figura2 = (tipo: Tipo2, r: Rig, o: Opciones2 = {}): Figura2 => {
  const piezas: Pieza[] = [];
  const anclas: Record<string, P> = {};
  const hy = r.hombros;
  const SD: P = [86, 22 + hy], SI: P = [-86, 22 + hy];
  const giroCab = (p: P): P => girar(suma(p, [0, r.baja]), [0, -26], r.cabeza);
  const C = giroCab([6, -92]);
  const cab: Cabeza = { centro: C, giro: r.cabeza };
  const enCab = (segs: Seg[]) => mapa(segs, giroCab);
  const enCabL = (ls: Linea[]): Linea[] => ls.map((l) => ({ ...l, segs: mapa(l.segs, giroCab) }));
  const pel = pelo([6, -92], tipo === 'tributario' ? 'corto' : 'melena');
  const bD = brazoFK(SD, r.D), bI = brazoFK(SI, r.I);
  const desnudo = tipo === 'tributario';
  const brazo = (lado: 'D' | 'I', b: ReturnType<typeof brazoFK>, partes: 'todo' | 'arriba' | 'abajo' = 'todo'): Pieza[] => {
    const v: Valor = desnudo ? 'luz' : 'tinta';
    const out: Pieza[] = [];
    const formas: Seg[][] = [];
    if (partes !== 'abajo') formas.push(cap(b.S, desnudo ? 21 : 27, b.E, desnudo ? 18 : 23));
    if (partes !== 'arriba') formas.push(cap(b.E, desnudo ? 18 : 23, b.W, desnudo ? 14 : 18));
    out.push({ nombre: `brazo${lado}-${partes}`, valor: v, formas });
    if (!desnudo && partes !== 'arriba') {
      // puño de la camisa en luz: separa la manga negra de la mano
      const dir = Math.atan2(b.W[1] - b.E[1], b.W[0] - b.E[0]) * 180 / Math.PI;
      out.push({ nombre: `puño${lado}`, valor: 'luz', formas: [cap(pol(b.W, -10, dir), 19, pol(b.W, 4, dir), 17)] });
    }
    return out;
  };
  const manoDe = (lado: 'D' | 'I', b: ReturnType<typeof brazoFK>, br: Brazo) => {
    const dir = Math.atan2(b.W[1] - b.E[1], b.W[0] - b.E[0]) * 180 / Math.PI;
    anclas[`mano${lado}`] = pol(b.W, 30, dir + br.mano);
    anclas[`palma${lado}`] = pol(b.W, (desnudo ? 0 : 6) + 22, dir + br.mano);
    anclas[`puño${lado}`] = pol(b.W, (desnudo ? 0 : 6) + 40, dir + br.mano);
    // el pulgar va hacia arriba en la mano de adelante (D) y hacia arriba también en la de atrás, espejada
    return mano(`mano${lado}`, pol(b.W, desnudo ? 0 : 6, dir), dir + br.mano, lado === 'D' ? -1 : 1, br.tipo);
  };

  // pelo de atrás y cuello
  piezas.push({ nombre: 'pelo-atras', valor: 'tinta', formas: [enCab(pel.atras)] });
  piezas.push({ nombre: 'cuello', valor: 'luz', formas: [cap([2, -44], 20, [0, 2], 21)] });

  if (tipo === 'comerciante') {
    piezas.push({
      nombre: 'ropilla', valor: 'tinta', formas: [torso(1, hy)],
      lineas: [
        ...[46, 92, 138, 184, 230, 276, 322].map((y) => punto([6, y], 4.2, 'luz')),
        linea([[-2, 20], [0, 200], [-2, 880]], { color: 'luz', ancho: 0.8 }),
      ],
    });
  } else if (tipo === 'corregidor') {
    piezas.push({ nombre: 'ropilla', valor: 'tinta', formas: [torso(0.98, hy)], lineas: [...[60, 104, 148, 192].map((y) => punto([4, y], 4, 'luz'))] });
    // capa: masa sobre los hombros que cae a los lados; el borde abierto, en luz
    piezas.push({
      nombre: 'capa', valor: 'tinta',
      formas: [forma([[-30, -4], [-78, 6 + hy], [-118, 40 + hy], [-128, 160], [-130, 900], esq([-46, 900]), [-52, 300], [-40, 120], [-18, 30],
        [18, 30], [40, 120], [56, 300], esq([52, 900]), [130, 900], [126, 160], [118, 40 + hy], [78, 6 + hy], [30, -4]])],
      lineas: [
        linea([[-22, 34], [-42, 124], [-54, 300], [-48, 900]], { color: 'luz', ancho: 0.8 }),
        linea([[22, 34], [44, 124], [58, 300], [54, 900]], { color: 'luz', ancho: 0.8 }),
      ],
    });
  } else {
    // unku de algodón (luz) con la abertura del cuello
    piezas.push({ nombre: 'unku', valor: 'luz', formas: [torso(0.96, hy)], lineas: [linea([[2, -2], [2, 34]], { ancho: 0.9 })] });
    // tira de la chuspa: del hombro de atrás a la cadera de adelante
    piezas.push({ nombre: 'tira', valor: 'tinta', formas: [cap([-58, 24 + hy], 5, [64, 316], 5)] });
  }

  // brazo de atrás (I): el tributario lo lleva bajo la yacolla
  if (desnudo) piezas.push(...brazo('I', bI, 'arriba'), ...brazo('D', bD, 'arriba'));
  else if (tipo === 'comerciante') piezas.push(...brazo('I', bI));

  if (tipo === 'tributario') {
    // chuspa: bolsita listada con flecos (Guaman Poma); colgada a la cadera de adelante
    const ch: P = [64, 336];
    const R = (ps: P[]): P[] => ps.map((p) => suma(ch, p));
    const vacia = (o.monedas ?? 0) === 0 && r.hombros < -4;
    piezas.push({
      nombre: 'chuspa', valor: 'luz',
      formas: [forma(R(vacia ? [[-30, -6], [30, -6], [28, 52], [-28, 52]] : [[-32, -6], [32, -6], [36, 50], [0, 62], [-36, 50]]).map((p, i) => (i < 2 ? esq(p) : p)))],
      lineas: [10, 22, 34].map((y) => linea(R([[-32, y], [32, y]]), { ancho: 1.3 })),
    });
    // yacolla: manta sobre los hombros, anudada en el pecho
    const nudo: P = [34, 70];
    piezas.push({
      nombre: 'yacolla', valor: 'tinta',
      formas: [forma([[-26, -6], [-74, -2 + hy], [-114, 20 + hy], [-128, 70 + hy], [-126, 130], esq([-114, 172]), nudo, esq([114, 164]), [126, 124], [128, 70 + hy], [114, 20 + hy], [74, -2 + hy], [26, -6]])],
    });
    piezas.push({ nombre: 'nudo', valor: 'tinta', formas: [forma([suma(nudo, [-12, -10]), suma(nudo, [12, -12]), suma(nudo, [14, 10]), suma(nudo, [-10, 12])])], lineas: [linea([suma(nudo, [-6, 2]), suma(nudo, [6, -2])], { color: 'luz', ancho: 0.7 })] });
    piezas.push({ nombre: 'puntas', valor: 'tinta', formas: [forma([suma(nudo, [-6, 8]), suma(nudo, [6, 8]), suma(nudo, [2, 44]), esq(suma(nudo, [-8, 40]))]), forma([suma(nudo, [6, 6]), suma(nudo, [16, 6]), esq(suma(nudo, [24, 36])), suma(nudo, [12, 38])])] });
  }

  // golilla (cuello blanco plano de Carlos II) en comerciante y corregidor
  if (tipo !== 'tributario') {
    piezas.push({ nombre: 'golilla', valor: 'luz', formas: [forma([[-52, -12], [0, -16], [54, -14], esq([58, 2]), [0, 6], esq([-56, 4])])] });
  }

  // cabeza
  if (tipo === 'tributario') {
    // oreja visible (el pelo corto llega a la oreja)
  }
  piezas.push({ nombre: 'cabeza', valor: 'luz', formas: [enCab(forma(CABEZA.map((p) => suma([6, -92], p as P))))] });
  if (tipo === 'tributario') {
    const O: P = [6 - 30, -92 + 10];
    piezas.push({ nombre: 'oreja', valor: 'luz', formas: [enCab(conExtremos(elipse(O, 6.5, 10)))] });
  }
  piezas.push({ nombre: 'cara', valor: 'luz', formas: [], lineas: enCabL(cara([6, -92], r.cara)) });
  piezas.push({ nombre: 'pelo-adelante', valor: 'tinta', formas: [enCab(pel.adelante)] });
  if (tipo === 'corregidor') {
    // bigote y perilla: convención de retrato de autoridad del XVII (sin fuente de este corregidor: neutro)
    const F: P = [6 + 14, -92 + 6];
    piezas.push({ nombre: 'bigote', valor: 'tinta', formas: [], lineas: enCabL([
      linea([suma(F, [-16, 22]), suma(F, [-6, 23]), suma(F, [2, 21])], { ancho: 1.3 }),
      linea([suma(F, [8, 21]), suma(F, [14, 22]), suma(F, [20, 18])], { ancho: 1.3 }),
    ]) });
    piezas.push({ nombre: 'perilla', valor: 'tinta', formas: [enCab(forma([suma(F, [-1, 42]), suma(F, [7, 42]), suma(F, [5, 53]), suma(F, [2, 54])]))] });
  }

  // sombreros
  const H0: P = [6, -92];
  if (tipo === 'comerciante') {
    const g = (segs: Seg[]) => enCab(mapa(segs, (p) => girar(p, suma(H0, [0, -50]), -5)));
    piezas.push({ nombre: 'copa', valor: 'tinta', formas: [g(forma([esq(suma(H0, [-44, -50])), suma(H0, [-40, -110]), esq(suma(H0, [-34, -128])), esq(suma(H0, [40, -128])), suma(H0, [46, -110]), esq(suma(H0, [50, -50]))]))] });
    piezas.push({ nombre: 'cinta', valor: 'luz', formas: [g(forma([esq(suma(H0, [-44, -56])), esq(suma(H0, [-43, -72])), esq(suma(H0, [49, -72])), esq(suma(H0, [50, -56]))]))] });
    piezas.push({ nombre: 'ala', valor: 'tinta', formas: [g(forma([suma(H0, [-84, -46]), suma(H0, [-60, -58]), suma(H0, [0, -60]), suma(H0, [64, -58]), suma(H0, [92, -50]), suma(H0, [70, -40]), suma(H0, [0, -38]), suma(H0, [-66, -38])]))] });
  } else if (tipo === 'corregidor') {
    const g = (segs: Seg[]) => enCab(segs);
    piezas.push({ nombre: 'copa', valor: 'tinta', formas: [g(forma([suma(H0, [-48, -50]), suma(H0, [-42, -88]), suma(H0, [0, -104]), suma(H0, [44, -90]), suma(H0, [52, -50])]))] });
    piezas.push({ nombre: 'cinta', valor: 'luz', formas: [g(forma([esq(suma(H0, [-48, -52])), esq(suma(H0, [-46, -64])), esq(suma(H0, [51, -64])), esq(suma(H0, [52, -52]))]))] });
    // ala ancha, levantada adelante
    piezas.push({ nombre: 'ala', valor: 'tinta', formas: [g(forma([suma(H0, [-118, -40]), suma(H0, [-80, -58]), suma(H0, [0, -60]), suma(H0, [86, -62]), suma(H0, [132, -76]), suma(H0, [124, -58]), suma(H0, [80, -40]), suma(H0, [0, -36]), suma(H0, [-84, -32])]))] });
  }

  // brazos y manos de adelante
  if (tipo === 'comerciante') {
    piezas.push(...manoDe('I', bI, r.I));
    piezas.push(...brazo('D', bD));
    const m = manoDe('D', bD, r.D);
    if (o.bolsa && r.D.tipo === 'abierta') {
      // la bolsa abierta, apoyada en la palma: mano (sin el pulgar) → bolsa → pulgar encima
      const fondo = suma(anclas.palmaD, [0, -6]);
      const b = bolsa(fondo, 'abierta', !!o.brillo);
      anclas.bolsa = fondo;
      piezas.push(...m.slice(0, -1), ...b.atras, ...b.cuerpo, m[m.length - 1]);
      if (b.lineas.length) piezas.push({ nombre: 'brillo', valor: 'luz', formas: [], lineas: b.lineas });
    } else if (o.bolsa) {
      const b = bolsa(suma(anclas.manoD, [4, 14]), 'colgada', false);
      piezas.push(...b.cuerpo, ...m);
    } else piezas.push(...m);
  } else if (tipo === 'corregidor') {
    // la vara en la mano de atrás (I), delante del cuerpo; la otra mano cobra
    const mI = manoDe('I', bI, r.I);
    piezas.push(...brazo('I', bI));
    const xv = anclas.puñoI[0];
    piezas.push(...vara(xv, -258));
    anclas.vara = [xv, -272];
    piezas.push(...mI);
    if (r.D.tipo !== 'oculta') piezas.push(...brazo('D', bD), ...manoDe('D', bD, r.D));
  } else {
    const mI = manoDe('I', bI, r.I), mD = manoDe('D', bD, r.D);
    if (o.monedas) {
      // la pila entre las dos palmas; los pulgares por delante (la sostienen, no la muestran)
      const base: P = mezcla(anclas.palmaD, anclas.palmaI, 0.5);
      anclas.monedas = base;
      piezas.push(...brazo('I', bI, 'abajo'), ...mI.slice(0, -1), ...brazo('D', bD, 'abajo'), ...mD.slice(0, -1));
      piezas.push(...pila(suma(base, [0, 4]), o.monedas), mI[mI.length - 1], mD[mD.length - 1]);
    } else {
      piezas.push(...brazo('I', bI, 'abajo'), ...mI, ...brazo('D', bD, 'abajo'), ...mD);
    }
  }
  anclas.cabeza = C;
  void cab;
  return {
    piezas: piezas.map((pz) => ({ ...pz, formas: pz.formas.map(reloj), lineas: pz.lineas?.map((l) => ({ ...l, segs: reloj(l.segs) })) })),
    anclas,
  };
};

/* ───────────────────────── poses con nombre ───────────────────────── */

const CARA0: Cara = { cejaIn: 0, cejaEx: 0, parpado: 0, boca: 0, abre: 0, torcida: 0, ojeras: 0, ceño: 0 };
const br = (hombro: number, codo: number, mano: number, tipo: TipoMano, escorzo = 1): Brazo => ({ hombro, codo, mano, tipo, escorzo });

export const POSES2: Record<Tipo2, Record<string, Rig>> = {
  comerciante: {
    /** A3: la bolsa sujeta delante del vientre; satisfecho, el párpado a media asta */
    quieto: { hombros: 0, cabeza: 3, baja: 0, D: br(90, 200, 0, 'agarra'), I: br(98, 84, 0, 'relajada'),
      cara: { ...CARA0, parpado: 0.55, boca: 4, torcida: 5, cejaIn: 1, cejaEx: -4 } },
    /** A6–A8 paga: tiende la bolsa con el brazo adelante; la otra mano, en la cadera */
    paga: { hombros: -2, cabeza: 6, baja: 0, D: br(50, -22, -10, 'abierta', 0.72), I: br(112, 14, 4, 'relajada'),
      cara: { ...CARA0, parpado: 0.5, boca: 7, torcida: 7, cejaIn: 0, cejaEx: -7 } },
  },
  corregidor: {
    /** C2: la vara de justicia en la mano de atrás, delante del pecho; la otra, bajo la capa */
    quieto: { hombros: 0, cabeza: -3, baja: 0, D: br(70, 100, 0, 'oculta'), I: br(96, 160, -160, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 5, cejaEx: -3, boca: -3, ceño: 1 } },
    /** C11–C13 cobra: la mano de adelante se tiende con la palma arriba; la vara no se mueve */
    cobra: { hombros: 0, cabeza: 4, baja: 0, D: br(60, -40, 26, 'abierta', 0.6), I: br(96, 160, -160, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 7, cejaEx: -4, boca: -4, ceño: 1, abre: 0 } },
  },
  tributario: {
    /** C9 la fila: de pie, los brazos a los costados; cansado, no vencido */
    quieto: { hombros: 0, cabeza: 4, baja: 4, D: br(84, 92, 0, 'relajada'), I: br(96, 88, 0, 'relajada'),
      cara: { ...CARA0, cejaIn: -4, cejaEx: 2, boca: -3 } },
    /** C12 entrega: las dos manos en cuenco, adelante, con las monedas; la cabeza algo baja */
    entrega: { hombros: 0, cabeza: 12, baja: 4, D: br(80, 121, 69, 'cuenco', 0.78), I: br(100, 59, -69, 'cuenco', 0.78),
      cara: { ...CARA0, cejaIn: -5, cejaEx: 2, boca: -3 } },
    /** E8 no puede pagar: los hombros suben, las palmas abiertas y vacías a los lados, las cejas arriba */
    noPuede: { hombros: -10, cabeza: -6, baja: 0, D: br(84, -40, -10, 'abierta', 0.7), I: br(96, 220, 10, 'abierta', 0.7),
      cara: { ...CARA0, cejaIn: -9, cejaEx: -2, boca: -4, abre: 9 } },
  },
};

export const rigDe2 = (t: Tipo2, pose: string): Rig => POSES2[t][pose] ?? POSES2[t].quieto;
export const entrePoses2 = (t: Tipo2, a: string, b: string, k: number): Rig => mezclaRig(rigDe2(t, a), rigDe2(t, b), Math.max(0, Math.min(1, k)));

/** Refleja la figura (mira hacia −x). */
export const espejar2 = (f: Figura2): Figura2 => {
  const m = (p: P): P => [-p[0], p[1]];
  const flip = (s: Seg): Seg => s.map(m) as Seg;
  return {
    piezas: f.piezas.map((pz) => ({
      ...pz,
      formas: pz.formas.map((fs) => fs.map(flip)),
      lineas: pz.lineas?.map((l) => ({ ...l, segs: l.segs.map(flip) })),
    })),
    anclas: Object.fromEntries(Object.entries(f.anclas).map(([k, p]) => [k, m(p)])),
  };
};
