/**
 * sh03 v3 · personajes2: el ESTILO APROBADO por Karma (prueba del 2026-12-12) y su núcleo de dibujo: rig, manos, cabezas en tres
 * vistas, pelo, sombreros (con el chullo) y el pintado por piezas. Ilustración plana: masas de UN valor (tinta o luz; el ocre del
 * canal solo como acento del ribete del chullo) con un contorno de un solo grosor, cara con expresión y manos con dedos.
 * Por qué cada decisión: `videos/shorts/ep1/sh03/v3/personajes2/README.md`. El elenco (quién lleva qué) está en `elenco.ts`.
 *
 * Unidades: las de la figura, con el ORIGEN EN LA BASE DEL CUELLO y la y hacia abajo. Cabeza (mentón–coronilla) = 120 u;
 * hombros = 196 u (dos anchos de cabeza). De cuerpo entero, los pies apoyan en y = SUELO (≈ 6 cabezas de alto).
 *
 * Esqueleto: la pose son números (`Rig`). Entre dos poses se mezcla el rig (`mezclaRig`), no el dibujo, así se anima con
 * `tramo()`. El tipo de mano no salta: cambia en un cruce corto (k 0,42–0,58) con las dos manos superpuestas en opacidad.
 */
import {
  capsula, circulo, conExtremos, contorno, elipse, extremos, girar, largo, mapa, mezcla, resta, suma, type Nodo, type P, type Seg,
} from '../personajes/geometria';

export type Valor = 'tinta' | 'luz' | 'ocre' | 'cuero' | 'tejido' | 'tela' | 'plata' | 'oro' | 'unku';
/** Ronda 2 (`pulido`): los objetos llevan color propio; sin la bandera cada uno cae a su valor de siempre (`FiguraPlana`). */
export const VALOR_BASE: Record<Valor, 'tinta' | 'luz' | 'ocre'> = { tinta: 'tinta', luz: 'luz', ocre: 'ocre', cuero: 'tinta', tejido: 'luz', tela: 'luz', plata: 'luz', oro: 'ocre', unku: 'luz' };
/** Un trazo interior (pliegue, ceja, botón, raya). `lleno` = forma rellena sin contorno (ojo, botón). */
export type Linea = { segs: Seg[]; color?: Valor; cerrado?: boolean; ancho?: number; lleno?: Valor };
/**
 * Una pieza: varias formas con UN valor; se pinta con el truco de la unión (trazo doble debajo y relleno encima).
 * `opacidad` < 1: la pieza va en un grupo con su vecina de la misma opacidad (el cruce de manos).
 */
export type Pieza = { nombre: string; formas: Seg[][]; valor: Valor; lineas?: Linea[]; sinContorno?: boolean; opacidad?: number; grosor?: number;
  /** filete de luz alrededor del contorno: separa una pieza tinta que cruza otra tinta (la vara sobre la capa) */
  halo?: boolean };
export type Figura2 = { piezas: Pieza[]; anclas: Record<string, P> };

/** Grosor del contorno, en u de la figura (uniforme, extremos redondos). */
export const LINEA = 5;
/** Suelo de las figuras de cuerpo entero (planta de los pies). */
export const SUELO = 586;
/** Cadera (de ahí salen las piernas). */
export const CADERA = 300;

/* ───────────────────────── ayudas ───────────────────────── */

const rad = (g: number) => (g * Math.PI) / 180;
/** Punto a `r` de `o` en el ángulo de pantalla `g` (0 = +x, 90 = abajo). */
export const pol = (o: P, r: number, g: number): P => [o[0] + r * Math.cos(rad(g)), o[1] + r * Math.sin(rad(g))];
export const forma = (nodos: Nodo[], cerrado = true, f = 1): Seg[] => conExtremos(contorno(nodos, cerrado, f));
export const esq = (p: P): Nodo => ({ p, esquina: true });
export const linea = (nodos: P[], o: Partial<Linea> = {}): Linea => ({ segs: forma(nodos, false), ...o });
export const punto = (c: P, r: number, v: Valor = 'tinta'): Linea => ({ segs: conExtremos(circulo(c, r)), cerrado: true, lleno: v, ancho: 0 });
export const cap = (a: P, ra: number, b: P, rb: number): Seg[] => conExtremos(capsula(a, ra, b, rb));
export const desde = (o: P) => (ps: P[]): P[] => ps.map((p) => suma(o, p));
const smooth = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
export const ang = (a: P, b: P) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

/**
 * Repaso final del método del reloj, DESPUÉS de girar (girar una forma saca los puntos de sus extremos): parte cada cúbica en
 * sus extremos de x e y con un margen de 0,02 y descarta los cortes que dejarían un tramo de menos de 1,5 u.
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

/** Aplica una transformación de puntos a piezas enteras (formas y líneas). */
export const mapaPiezas = (ps: Pieza[], f: (p: P) => P): Pieza[] => ps.map((pz) => ({
  ...pz, formas: pz.formas.map((s) => mapa(s, f)), lineas: pz.lineas?.map((l) => ({ ...l, segs: mapa(l.segs, f) })),
}));

/* ───────────────────────── rig ───────────────────────── */

/** `sostiene` (nueva, 3.ª vuelta): la mano que sujeta un objeto plano por el canto, con los dedos DETRÁS (la masa va antes del
 * objeto) y el pulgar delante, sobre la tapa (la última pieza, encima). Es la del cura con el breviario. */
export type TipoMano = 'abierta' | 'agarra' | 'relajada' | 'cuenco' | 'oculta' | 'sostiene' | 'señala';
/**
 * Ángulos de pantalla del brazo y del antebrazo, giro de la mano, `escorzo` (0–1: el antebrazo que viene hacia la cámara se
 * acorta) y tipo de mano. `tipo2` y `cruce` los pone `mezclaRig`: durante el cruce se ven las dos manos, `tipo` con opacidad
 * 1 − cruce y `tipo2` con opacidad cruce.
 */
export type Brazo = { hombro: number; codo: number; mano: number; tipo: TipoMano; escorzo?: number; tipo2?: TipoMano; cruce?: number };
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
export type Vista = 'tres' | 'frente' | 'perfil';
export type Rig = {
  /** alto de los hombros (− = sube, el encogerse de «no puede») */
  hombros: number;
  /** inclinación de la cabeza en grados (+ = hacia adelante) */
  cabeza: number;
  /** cuánto baja la cabeza (cansancio) */
  baja: number;
  D: Brazo; I: Brazo;
  cara: Cara;
  /** vista de la cabeza (no se mezcla: cambia en el cruce) */
  vista?: Vista;
  /** inclinación del cuerpo sobre la cadera (anciano), grados */
  inclina?: number;
  /** la bolsa: 0 = colgada del puño (cerrada), 1 = apoyada en la palma; se mezcla, así la bolsa viaja y no salta */
  bolsa?: number;
  /** la vara del corregidor: giro en grados alrededor del puño (+ = la punta hacia adelante), para «amenaza» y «golpea» */
  vara?: number;
  /** pierna levantada (la del hombre con muleta), 0–1 */
  rodilla?: number;
  /** vaivén de las trenzas del chullo, grados (acción secundaria al animar) */
  vaiven?: number;
};

const num = (a: number, b: number, k: number) => a + (b - a) * k;
/**
 * Mezcla dos poses: ángulos y gestos se interpolan. El tipo de mano no salta: entre k = 0,42 y 0,58 se cruzan las dos manos
 * (con `tramo()` de peso pesado ese tramo dura 2–4 cuadros, el momento de más velocidad del brazo).
 */
export const mezclaRig = (a: Rig, b: Rig, k: number): Rig => {
  const c = smooth((k - 0.42) / 0.16);
  const br = (x: Brazo, y: Brazo): Brazo => ({
    hombro: num(x.hombro, y.hombro, k), codo: num(x.codo, y.codo, k), mano: num(x.mano, y.mano, k),
    escorzo: num(x.escorzo ?? 1, y.escorzo ?? 1, k),
    ...(x.tipo === y.tipo ? { tipo: x.tipo } : c <= 0 ? { tipo: x.tipo } : c >= 1 ? { tipo: y.tipo } : { tipo: x.tipo, tipo2: y.tipo, cruce: c }),
  });
  const cara = Object.fromEntries(Object.keys(a.cara).map((q) => [q, num(a.cara[q as keyof Cara], b.cara[q as keyof Cara], k)])) as Cara;
  const n = (q: keyof Rig, d = 0) => num((a[q] as number | undefined) ?? d, (b[q] as number | undefined) ?? d, k);
  return {
    hombros: n('hombros'), cabeza: n('cabeza'), baja: n('baja'), D: br(a.D, b.D), I: br(a.I, b.I), cara,
    vista: k < 0.5 ? a.vista : b.vista, inclina: n('inclina'), bolsa: n('bolsa'), vara: n('vara'), rodilla: n('rodilla'), vaiven: n('vaiven'),
  };
};

/* ───────────────────────── manos ───────────────────────── */

/**
 * Una mano con dedos. `w` = muñeca, `a` = dirección muñeca → dedos (grados de pantalla), `lado` = de qué lado queda el pulgar
 * (+1 = a la derecha de la dirección). Proporciones del skill (§ Manos): palma ≈ 1,1 muñeca, dedos en dos falanges con
 * k = 0,92 · 1,06 · 1,0 · 0,8, mano total ≈ 0,7 de la cabeza (84 u). La ÚLTIMA pieza es siempre el pulgar (va encima del
 * objeto que la mano sostiene).
 */
export const mano = (nombre: string, w: P, a: number, lado: 1 | -1, tipo: TipoMano): Pieza[] => {
  if (tipo === 'oculta') return [];
  const L = (x: number, y: number): P => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [w[0] + x * c - y * lado * s, w[1] + x * s + y * lado * c]; };
  const da = (g: number) => a + g * lado;
  const piezas: Pieza[] = [];
  const kDedo = [0.92, 1.06, 1.0, 0.8];
  const yDedo = [13, 4.5, -4.5, -13]; // índice (lado del pulgar) → meñique
  const yAbierta = [17, 5.7, -5.7, -17];
  if (tipo === 'agarra') {
    // puño cerrado alrededor de un palo: UNA masa con los nudillos en el borde (no cuatro dedos sueltos: se leían como pinza),
    // tres líneas cortas que separan los dedos y el pulgar cruzado por encima.
    const nud = [-15, -5, 5, 15];
    const borde: P[] = [];
    nud.forEach((y, i) => { borde.push(L(47, y)); if (i < 3) borde.push(L(43.5, y + 5)); });
    piezas.push({
      nombre: `${nombre}-puño`, valor: 'luz',
      formas: [forma([L(-2, -15), L(14, -20), L(34, -21), ...borde, L(36, 21), L(16, 20), L(-2, 15)])],
      lineas: [0, 1, 2].map((i) => linea([L(43, nud[i] + 5), L(33, nud[i] + 5.4)], { ancho: 0.75 })),
    });
    piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(L(6, 15), 8, L(34, 17), 7.2)] });
    return piezas;
  }
  if (tipo === 'señala') {
    // V4c («desterrar», Karma 2026-12-13): el puño cerrado con el ÍNDICE extendido, que señala hacia afuera. El puño es el de
    // `agarra` sin el nudillo del índice; el índice sale recto del lado del pulgar en dos falanges (k 0,92 del skill, algo más
    // largo para que se lea a 360 px) y el pulgar va recogido debajo del índice.
    const nud = [-15, -5, 5];
    const borde: P[] = [];
    nud.forEach((y) => { borde.push(L(47, y)); borde.push(L(43.5, y + 5)); });
    piezas.push({
      nombre: `${nombre}-puño`, valor: 'luz',
      formas: [forma([L(-2, -15), L(14, -20), L(34, -21), ...borde, L(40, 18), L(16, 20), L(-2, 15)])],
      lineas: [0, 1].map((i) => linea([L(43, nud[i] + 5), L(33, nud[i] + 5.4)], { ancho: 0.75 })),
    });
    piezas.push({ nombre: `${nombre}-indice`, valor: 'luz', formas: [cap(L(30, 13), 7.4, L(58, 14), 6.8), cap(L(58, 14), 6.8, L(82, 14), 5.8)] });
    piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(L(6, 16), 8, L(30, 21), 6.8)] });
    return piezas;
  }
  if (tipo === 'sostiene') {
    // dorso de la mano visto de canto: palma y dedos juntos en una masa recta y redondeada (los dedos se esconden detrás del
    // objeto), dos líneas cortas de nudillos, y el pulgar extendido por delante, casi paralelo a los dedos (sujeta, no aprieta)
    piezas.push({
      nombre: `${nombre}-dedos`, valor: 'luz',
      formas: [forma([L(-2, -15), L(22, -18), L(46, -17), L(62, -12), L(70, -2), L(68, 8), L(58, 14), L(36, 17), L(14, 17), L(-2, 15)])],
      lineas: [linea([L(36, -14), L(39, -4)], { ancho: 0.65 }), linea([L(48, -13), L(51, -3)], { ancho: 0.65 })],
    });
    piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(L(10, 13), 8.4, L(30, 21), 7.4), cap(L(30, 21), 7.4, L(50, 22), 6.4)] });
    return piezas;
  }
  if (tipo === 'relajada') {
    // mano relajada en «manopla»: palma y dedos juntos en una masa que se curva, con las separaciones de los dedos en la punta
    // y el pulgar suelto a lo largo. Se lee como mano a 360 px (cuatro cápsulas paralelas se leían como garra).
    const c = (x: number, y: number) => L(x, y);
    piezas.push({
      nombre: `${nombre}-dedos`, valor: 'luz',
      formas: [forma([c(-2, -14), c(20, -17), c(40, -16), c(56, -11), c(66, -1), c(67, 9), c(60, 16), c(44, 17), c(22, 18), c(-2, 14)])],
      lineas: [[-8, -3], [-1, 4], [6, 10]].map(([y0, y1]) => linea([c(46, y0), c(57, y0 + 1), c(64, y1)], { ancho: 0.7 })),
    });
    piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(c(6, 13), 8, c(30, 19), 6.6)] });
    return piezas;
  }
  // abierta (palma arriba) y cuenco (dedos y pulgar hacia arriba)
  const abre = tipo === 'abierta' ? 12 : 3;
  const curva = tipo === 'abierta' ? -4 : -34;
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
    lineas: [linea([L(14, 9), L(22, 2), L(32, -1)], { ancho: 0.7 })],
  });
  const gp = da(tipo === 'cuenco' ? -64 : 48);
  const t0 = L(10, tipo === 'cuenco' ? -12 : 14), t1 = pol(t0, 20, gp), t2 = pol(t1, 15, gp + (tipo === 'cuenco' ? 24 : -24) * lado);
  piezas.push({ nombre: `${nombre}-pulgar`, valor: 'luz', formas: [cap(t0, 8, t1, 7), cap(t1, 7, t2, 6)] });
  return piezas;
};

/* ───────────────────────── cabeza y cara ───────────────────────── */

/** Contornos de la cabeza, relativos al centro. Tres cuartos: el mentón adelante (+x), la nuca atrás. */
const CABEZA: Record<Vista, Nodo[]> = {
  tres: [[-4, -62], [-38, -50], [-50, -16], [-46, 20], [-30, 46], [-4, 58], [16, 60], [36, 44], [48, 16], [50, -20], [32, -52]],
  frente: [[0, -63], [-36, -54], [-49, -24], [-48, 10], [-38, 38], [-20, 55], [0, 60], [20, 55], [38, 38], [48, 10], [49, -24], [36, -54]],
  // perfil hacia +x: frente, puente de la nariz, punta (esquina), labios, mentón, quijada y nuca
  perfil: [[2, -63], [-34, -54], [-50, -24], [-48, 12], [-30, 40], [-6, 52], [14, 60], [30, 58], [40, 46], [40, 38], [37, 33], [42, 27],
    [41, 19], esq([56, 12]), [45, -4], [45, -18], [43, -38], [28, -56]],
};

/** Nodos del contorno de la cabeza ya colocados en el centro `c` (las esquinas siguen siendo esquinas). */
export const cabezaNodos = (v: Vista, c: P, ancho = 1, quijada = 1): Nodo[] => {
  // `ancho` escala la cabeza en x; `quijada` solo la parte de abajo (y > 10): cara más ancha o más afilada
  const k = ([x, y]: P): P => suma(c, [x * ancho * (y > 10 ? 1 + (quijada - 1) * Math.min(1, (y - 10) / 40) : 1), y]);
  return CABEZA[v].map((n) => (Array.isArray(n) ? k(n) : esq(k(n.p))));
};

/** Centro de la cabeza en coordenadas de la figura, por vista. */
export const CENTRO_CABEZA: Record<Vista, P> = { tres: [6, -92], frente: [0, -92], perfil: [2, -92] };

/**
 * Rasgos que distinguen a una persona de otra con la misma expresión (opcionales; sin ellos, la cara de siempre).
 * `nariz` −1…1 (corta → larga), `ojos` separación extra en u, `boca` ancho extra en u, `edad` 18–55: desde 32 los surcos de la
 * nariz a la boca, desde 44 las patas de gallo y una arruga de frente (si la frente no la tapa el chullo: `frente` = false).
 */
export type Rasgos = { nariz?: number; ojos?: number; boca?: number; edad?: number; frente?: boolean };

export const cara = (c: P, k: Cara, vista: Vista, arrugas = false, rs: Rasgos = {}): Linea[] => {
  const out: Linea[] = [];
  const nz = rs.nariz ?? 0, dOjo = rs.ojos ?? 0, dBoca = rs.boca ?? 0, edad = rs.edad ?? 0;
  const surcos = edad >= 32, patas = edad >= 44, frenteL = edad >= 44 && rs.frente !== false;
  const ceja = (o: P, s: number, largoEx = 13) => {
    const yIn = o[1] - 16 + k.cejaIn, yEx = o[1] - 16 + k.cejaEx;
    const xIn = o[0] - s * 5, xEx = o[0] + s * largoEx;
    out.push(linea([[xIn, yIn], [(xIn + xEx) / 2, (yIn + yEx) / 2 - 2], [xEx, yEx]], { ancho: 1.15 }));
  };
  const ojo = (o: P, r: number) => {
    out.push(punto(o, r));
    if (k.parpado > 0.02) {
      // párpado: una línea recta que tapa la mitad de arriba del ojo (mirada de quien ya sabe el precio)
      const y = o[1] - r + 2 * r * 0.55 * k.parpado;
      out.push({ segs: forma([[o[0] - r - 3, y + 1], [o[0] + r + 3, y - 1]], false), ancho: 1.1 });
      out.push({ segs: conExtremos(contorno([[o[0] - r - 1, y - 0.5], [o[0] - r, o[1] - r - 2], [o[0] + r, o[1] - r - 2], [o[0] + r + 1, y - 0.5]], true)), lleno: 'luz', ancho: 0, cerrado: true });
    }
    if (k.ojeras > 0.02) out.push(linea([[o[0] - 7, o[1] + 9], [o[0], o[1] + 11 + 2 * k.ojeras], [o[0] + 7, o[1] + 9]], { ancho: 0.6 }));
  };
  const boca = (M: P, ext: number) => {
    const iz: P = [M[0] - ext, M[1] - k.boca * 0.5 + k.torcida * 0.4];
    const de: P = [M[0] + ext, M[1] - k.boca * 0.5 - k.torcida];
    const medio: P = [M[0], M[1] + k.boca * 0.5];
    if (k.abre > 0.5) out.push({ segs: forma([iz, [M[0], M[1] - k.abre * 0.35 + k.boca * 0.2], de, [M[0], M[1] + k.abre]]), cerrado: true, lleno: 'tinta', ancho: 0 });
    else out.push(linea([iz, medio, de], { ancho: 1 }));
    if (k.torcida > 2) out.push(linea([[de[0] + 1, de[1] - 4], [de[0] + 3, de[1] + 2]], { ancho: 0.7 }));
  };
  if (vista === 'tres') {
    const F = suma(c, [14, 6]);
    [suma(F, [-18 - dOjo, -4]), suma(F, [16 + dOjo * 0.6, -4])].forEach((o, i) => { ojo(o, i === 0 ? 5.4 : 4.8); ceja(o, i === 0 ? -1 : 1); });
    if (k.ceño > 0.02) out.push(linea([[F[0] - 2, F[1] - 22], [F[0] - 1, F[1] - 13]], { ancho: 0.7 }));
    out.push(linea([[F[0] + 5, F[1] - 2], [F[0] + 13 + nz * 2, F[1] + 13 + nz * 3], [F[0] + 5, F[1] + 16 + nz * 3]], { ancho: 0.9 }));
    boca(suma(F, [2, 31 + nz]), 12 + dBoca);
    if (surcos) out.push(linea([suma(F, [-10, 14]), suma(F, [-13, 24])], { ancho: 0.55 }), linea([suma(F, [16, 15]), suma(F, [18, 25])], { ancho: 0.55 }));
    if (patas) out.push(linea([suma(F, [-28, -6]), suma(F, [-33, -8])], { ancho: 0.5 }), linea([suma(F, [-28, 0]), suma(F, [-33, 2])], { ancho: 0.5 }));
    if (frenteL) out.push(linea([suma(F, [-22, -28]), suma(F, [-4, -30]), suma(F, [14, -28])], { ancho: 0.5 }));
    if (arrugas) {
      out.push(linea([suma(F, [-26, -30]), suma(F, [-6, -33]), suma(F, [14, -30])], { ancho: 0.6 }));
      out.push(linea([suma(F, [-12, 22]), suma(F, [-14, 30])], { ancho: 0.6 }), linea([suma(F, [16, 22]), suma(F, [18, 30])], { ancho: 0.6 }));
    }
  } else if (vista === 'frente') {
    const F = suma(c, [0, 6]);
    [suma(F, [-17 - dOjo, -4]), suma(F, [17 + dOjo, -4])].forEach((o, i) => { ojo(o, 5.1); ceja(o, i === 0 ? -1 : 1, 11); });
    if (k.ceño > 0.02) out.push(linea([[F[0], F[1] - 22], [F[0], F[1] - 13]], { ancho: 0.7 }));
    out.push(linea([[F[0] + 1, F[1] + 1], [F[0] + 4 + nz, F[1] + 13 + nz * 3], [F[0] - 3, F[1] + 15 + nz * 3]], { ancho: 0.9 }));
    boca(suma(F, [0, 30 + nz]), 11 + dBoca);
    if (surcos) out.push(linea([suma(F, [-11, 14]), suma(F, [-15, 25])], { ancho: 0.55 }), linea([suma(F, [11, 14]), suma(F, [15, 25])], { ancho: 0.55 }));
    if (patas) out.push(...[-1, 1].flatMap((q) => [linea([suma(F, [q * 27, -7]), suma(F, [q * 32, -9])], { ancho: 0.5 }), linea([suma(F, [q * 27, -1]), suma(F, [q * 32, 1])], { ancho: 0.5 })]));
    if (frenteL) out.push(linea([suma(F, [-16, -30]), suma(F, [0, -32]), suma(F, [16, -30])], { ancho: 0.5 }));
    if (arrugas) {
      out.push(linea([suma(F, [-18, -32]), suma(F, [0, -35]), suma(F, [18, -32])], { ancho: 0.6 }));
      out.push(linea([suma(F, [-15, 20]), suma(F, [-17, 30])], { ancho: 0.6 }), linea([suma(F, [15, 20]), suma(F, [17, 30])], { ancho: 0.6 }));
    }
  } else {
    // perfil: un solo ojo, la nariz es el contorno; la boca, un trazo corto que entra desde el labio
    const o = suma(c, [28, -2]);
    ojo(o, 4.8); ceja(o, 1, 9);
    out.push(linea([suma(c, [37, 33]), suma(c, [30, 34 + k.boca * 0.3]), suma(c, [26, 33 - k.boca * 0.4])], { ancho: 0.9 }));
    if (arrugas) out.push(linea([suma(c, [22, -34]), suma(c, [36, -36])], { ancho: 0.6 }), linea([suma(c, [30, 16]), suma(c, [26, 26])], { ancho: 0.6 }));
  }
  return out;
};

/** Orejas visibles por vista (cabeza descubierta). Van ANTES de la cabeza: su borde interior queda bajo el contorno. */
export const orejas = (c: P, vista: Vista): Pieza[] => {
  if (vista === 'frente') return [-1, 1].map((s) => ({ nombre: `oreja${s}`, valor: 'luz' as Valor, formas: [conExtremos(elipse(suma(c, [s * 49, 4]), 8, 12))] }));
  if (vista === 'perfil') return [{ nombre: 'oreja', valor: 'luz', formas: [conExtremos(elipse(suma(c, [-12, 4]), 8, 12))] }];
  return [{ nombre: 'oreja', valor: 'luz', formas: [conExtremos(elipse(suma(c, [-30, 10]), 6.5, 10))] }];
};
/** La oreja del perfil y de tres cuartos va ENCIMA de la cabeza (cae dentro del contorno). */
export const orejaEncima = (vista: Vista) => vista !== 'frente';

export type Pelo = 'melena' | 'corto' | 'liso' | 'canas' | 'peluca' | 'ninguno';

/** Pelo: la masa de atrás (debajo de la cabeza) y la de adelante (encima, marca la línea del pelo). Relativo al centro. */
export const pelo = (c: P, t: Pelo, vista: Vista): { atras: Seg[]; adelante: Seg[]; valor: Valor; lineas: Linea[] } => {
  const R = desde(c);
  const valor: Valor = t === 'canas' || t === 'peluca' ? 'luz' : 'tinta';
  if (t === 'ninguno') return { atras: [], adelante: [], valor, lineas: [] };
  if (t === 'melena' || t === 'peluca') {
    // melena de fines del XVII (peluca larga, en luz, para la moda borbónica de 1724), rizos en el borde de abajo
    const rizos: P[] = [[-60, -38], [-70, -22], [-62, -8], [-74, 8], [-64, 22], [-74, 40], [-60, 50], [-64, 68], [-46, 68], [-40, 84], [-26, 72], [-14, 80], [-6, 64]];
    const lineas = t === 'peluca' ? [linea(R([[-46, -6], [-56, 10], [-50, 26]]), { ancho: 0.7 }), linea(R([[-40, 34], [-50, 50], [-42, 62]]), { ancho: 0.7 }),
      linea(R([[-20, -50], [-34, -40], [-38, -24]]), { ancho: 0.7 })] : [];
    return {
      atras: forma(R([[20, -64], [-24, -68], [-50, -54], ...rizos, [-12, 30], [-10, -20]])),
      adelante: forma(R(t === 'peluca'
        ? [[42, -44], [24, -46], [0, -42], [-22, -20], [-28, 22], [-40, 48], [-52, 20], [-54, -24], [-34, -58], [4, -68], [32, -60]]
        : [[40, -48], [18, -40], [-6, -34], [-22, -14], [-28, 22], [-40, 48], [-52, 20], [-54, -24], [-34, -56], [4, -66], [30, -60]])),
      valor, lineas,
    };
  }
  const fleco = t !== 'liso';
  if (vista === 'frente') {
    const fl: P[] = fleco ? [[40, -26], [27, -34], [14, -26], [0, -34], [-14, -26], [-27, -34], [-40, -26]] : [[38, -40], [0, -46], [-38, -40]];
    return {
      atras: forma(R([[0, -70], [-46, -56], [-56, -20], [-54, 14], [-46, 20], [46, 20], [54, 14], [56, -20], [46, -56]])),
      adelante: forma(R([...fl, [-48, -14], [-50, 8], [-56, 4], [-58, -26], [-44, -60], [0, -72], [44, -60], [58, -26], [56, 4], [50, 8], [48, -14]])),
      valor, lineas: [],
    };
  }
  if (vista === 'perfil') {
    const fl: P[] = fleco ? [[46, -30], [38, -38], [30, -30], [18, -38], [6, -32]] : [[44, -44], [20, -48]];
    return {
      atras: forma(R([[10, -68], [-36, -60], [-56, -26], [-54, 14], [-36, 30], [-24, -4]])),
      adelante: forma(R([...fl, [-6, -26], [-26, -16], [-34, 18], [-48, 22], [-56, -10], [-48, -46], [-14, -68], [24, -66], [44, -50]])),
      valor, lineas: [],
    };
  }
  // tres cuartos: corto con flequillo (como los dibuja Guaman Poma), a la altura de la oreja
  const fl: P[] = fleco ? [[50, -24], [40, -32], [30, -24], [18, -31], [6, -24], [-6, -31], [-18, -24]] : [[46, -42], [10, -46], [-16, -40]];
  return {
    atras: forma(R([[10, -66], [-30, -60], [-54, -30], [-54, 10], [-40, 22], [-24, -6]])),
    adelante: forma(R([...fl, [-30, -18], [-38, 6], [-36, 26], [-48, 30], [-56, 0], [-52, -38], [-26, -64], [14, -70], [44, -52]])),
    valor, lineas: [],
  };
};

/* ───────────────────────── sombreros ───────────────────────── */

export type Sombrero = 'copa' | 'alaAncha' | 'chambergo' | 'tricornio' | 'bonete' | 'chullo' | 'ninguno';

/**
 * Sombreros en tres cuartos (los españoles solo se dibujan así). Devuelve las piezas de adelante (encima de la cabeza y el pelo).
 * Relativo al centro de la cabeza `H0`.
 */
export const sombrero = (H0: P, t: Sombrero, vista: Vista): Pieza[] => {
  const R = desde(H0);
  if (t === 'copa') {
    const g = (segs: Seg[]) => mapa(segs, (p) => girar(p, suma(H0, [0, -50]), -5));
    return [
      { nombre: 'copa', valor: 'tinta', formas: [g(forma([esq(R([[-44, -50]])[0]), R([[-40, -110]])[0], esq(R([[-34, -128]])[0]), esq(R([[40, -128]])[0]), R([[46, -110]])[0], esq(R([[50, -50]])[0])]))] },
      { nombre: 'cinta', valor: 'luz', formas: [g(forma(R([[-44, -56], [-43, -72], [49, -72], [50, -56]]).map(esq)))] },
      { nombre: 'ala', valor: 'tinta', formas: [g(forma(R([[-84, -46], [-60, -58], [0, -60], [64, -58], [92, -50], [70, -40], [0, -38], [-66, -38]])))] },
    ];
  }
  if (t === 'alaAncha') {
    return [
      { nombre: 'copa', valor: 'tinta', formas: [forma(R([[-48, -50], [-42, -88], [0, -104], [44, -90], [52, -50]]))] },
      { nombre: 'cinta', valor: 'luz', formas: [forma(R([[-48, -52], [-46, -64], [51, -64], [52, -52]]).map(esq))] },
      // ala ancha, levantada adelante
      { nombre: 'ala', valor: 'tinta', formas: [forma(R([[-118, -40], [-80, -58], [0, -60], [86, -62], [132, -76], [124, -58], [80, -40], [0, -36], [-84, -32]]))] },
    ];
  }
  if (t === 'chambergo') {
    // sombrero bajo de ala corta y caída: el del funcionario (más chico que el del corregidor, sin pluma de mando)
    return [
      { nombre: 'copa', valor: 'tinta', formas: [forma(R([[-46, -48], [-40, -78], [0, -88], [42, -80], [50, -48]]))] },
      { nombre: 'ala', valor: 'tinta', formas: [forma(R([[-76, -36], [-58, -52], [0, -56], [62, -54], [84, -40], [62, -34], [0, -36], [-60, -30]]))] },
    ];
  }
  if (t === 'tricornio') {
    // tricornio de los 1720: ala levantada en tres picos, galón claro en el borde
    return [
      { nombre: 'copa', valor: 'tinta', formas: [forma(R([[-44, -50], [-40, -84], [2, -96], [42, -86], [48, -50]]))] },
      { nombre: 'ala', valor: 'tinta',
        formas: [forma([esq(R([[-74, -56]])[0]), R([[-40, -78]])[0], R([[2, -84]])[0], R([[40, -82]])[0], esq(R([[78, -70]])[0]), R([[56, -54]])[0], esq(R([[30, -40]])[0]), R([[-4, -48]])[0], R([[-40, -44]])[0]])],
        lineas: [linea(R([[-64, -56], [-36, -72], [2, -77], [38, -76], [68, -68]]), { color: 'luz', ancho: 1.1 })] },
    ];
  }
  if (t === 'bonete') {
    // bonete del clero: copa cuadrada con crestas y borla
    const x = vista === 'perfil' ? -2 : 0;
    return [
      { nombre: 'bonete', valor: 'tinta', formas: [forma([esq(R([[-50 + x, -40]])[0]), R([[-52 + x, -62]])[0], esq(R([[-44 + x, -86]])[0]), R([[-18 + x, -94]])[0], esq(R([[6 + x, -88]])[0]), R([[28 + x, -96]])[0], esq(R([[48 + x, -86]])[0]), R([[54 + x, -62]])[0], esq(R([[52 + x, -40]])[0])])],
        lineas: [linea(R([[-18 + x, -92], [-16 + x, -62]]), { color: 'luz', ancho: 0.8 }), linea(R([[28 + x, -94], [26 + x, -62]]), { color: 'luz', ancho: 0.8 })] },
      { nombre: 'borla', valor: 'tinta', formas: [conExtremos(elipse(R([[6 + x, -96]])[0], 9, 8))] },
    ];
  }
  if (t === 'chullo') return chullo(H0, vista, 0).adelante;
  return [];
};

/**
 * Opciones del chullo (todas opcionales; sin ellas sale el chullo de la fila).
 * `cerca`: la vista cercana (cabeza y hombros): la franja lleva rombos anidados como el tejido de la referencia y una segunda
 * fila de rombos en la copa. `franja`: el motivo tejido de la franja lejana (0 = zigzag, 1 = rombos chicos, 2 = dos rayas con
 * puntos), para que cada tributario tenga el suyo. `trenza`: largo de las trenzas (1 = normal). `alto`: cuánto sube la copa.
 */
export type OpcionesChullo = { cerca?: boolean; franja?: 0 | 1 | 2; trenza?: number; alto?: number };

/**
 * CHULLO (decisión de Karma; su fecha en 1690–1720 es [VERIFICAR], ver README). Tercera versión (2026-12-12, pedido de Karma:
 * «parece casco o corona a tamaño de celular»). Lo que hace que se lea como GORRO TEJIDO y no como casco:
 * - copa blanda que se ajusta a la cabeza (6–10 u por encima del cráneo, no una cúpula rígida) y un borde que BAJA hasta las
 *   cejas;
 * - copa y orejeras son UNA sola pieza: las orejeras salen de la copa y bajan sobre las orejas hasta la quijada (antes eran
 *   triángulos sueltos con marco ocre: leían como carrilleras de casco);
 * - sin banda ocre (el borde ocre sobre el fondo ocre dibujaba un ala); el ribete es una línea doble de tinta con puntadas;
 * - el motivo es UNA franja tejida simple (zigzag); los rombos anidados quedan para la vista cercana (`cerca`);
 * - pompón chico y lanudo (borde festoneado), no una esfera con brillo (leía como joya de corona).
 * `atras` va antes de la cabeza (la orejera y la trenza del lado lejano); `adelante`, después del pelo.
 */
export const chullo = (H0: P, vista: Vista, vaiven: number, op: OpcionesChullo = {}): { atras: Pieza[]; adelante: Pieza[] } => {
  const R = desde(H0);
  const r1 = (p: P) => R([p])[0];
  const kt = op.trenza ?? 1, alto = op.alto ?? 0;
  // contorno de la pieza (copa + orejeras) relativo al centro de la cabeza; `borde` = la línea de abajo (frente y orejeras),
  // de un extremo de orejera al otro, sobre la que van el ribete y las trenzas; `puntas` = dónde cuelgan las trenzas
  let copa: Nodo[], borde: P[], puntas: P[], franja: { y: (x: number) => number; x0: number; x1: number }, pompon: P;
  let lejos: { nodos: Nodo[]; punta: P } | null = null;
  const up = (y: number) => y - alto;
  if (vista === 'frente') {
    // las orejeras dejan ver la mejilla: su borde interior va por x ±44 (el contorno de la cara está en ±48)
    borde = [[-48, 36], [-45, 12], [-43, -10], [-24, -23], [0, -26], [24, -23], [43, -10], [45, 12], [48, 36]];
    copa = [esq([-48, 36]), [-56, 14], [-57, -18], [-55, -44], [-42, up(-68)], [-20, up(-81)], [0, up(-84)], [20, up(-81)], [42, up(-68)],
      [55, -44], [57, -18], [56, 14], esq([48, 36]), [45, 12], [43, -10], [24, -23], [0, -26], [-24, -23], [-43, -10], [-45, 12]];
    puntas = [[-48, 36], [48, 36]];
    franja = { y: (x) => -46 + Math.abs(x) * 0.08, x0: -56, x1: 56 };
    pompon = [0, up(-92)];
  } else if (vista === 'perfil') {
    borde = [[-14, 40], [-2, 12], [4, -16], [24, -26], [47, -30]];
    copa = [esq([-14, 40]), [-32, 16], [-52, 0], [-60, -24], [-56, -50], [-38, up(-74)], [-4, up(-88)], [28, up(-80)], [46, -56], [49, -40],
      esq([47, -30]), [24, -26], [4, -16], [-2, 12]];
    puntas = [[-14, 40]];
    franja = { y: (x) => -46 + x * 0.06, x0: -58, x1: 48 };
    pompon = [-6, up(-93)];
  } else {
    // tres cuartos (mira a +x): la orejera cercana cubre la oreja (-30, 10); la lejana asoma detrás de la mejilla
    // el borde interior de la orejera cercana va por detrás del ojo (x −24), justo delante de la oreja (−30, 10)
    borde = [[-38, 38], [-26, 14], [-22, -12], [-2, -25], [26, -28], [52, -24]];
    copa = [esq([-38, 38]), [-50, 16], [-57, -10], [-58, -40], [-42, up(-68)], [-8, up(-83)], [24, up(-79)], [46, up(-60)], [54, -40],
      esq([52, -24]), [26, -28], [-2, -25], [-22, -12], [-26, 14]];
    puntas = [[-38, 38]];
    lejos = { nodos: [esq([44, -30]), [56, -22], [58, 4], esq([56, 30]), [48, 8], [46, -12]], punta: [56, 30] };
    franja = { y: (x) => -46 + Math.abs(x - 4) * 0.07, x0: -58, x1: 54 };
    pompon = [2, up(-92)];
  }
  const ext = (nodos: Nodo[]) => forma(nodos.map((n) => (Array.isArray(n) ? r1(n) : esq(r1(n.p)))));

  // trenza: cordón trenzado de la punta de la orejera hacia abajo y la borla; `s` mece al revés en cada lado
  const trenza = (pt0: P, nombre: string, s: number): Pieza[] => {
    const pt = r1(pt0);
    const g = 90 + vaiven * s;
    const m = pol(pt, 32 * kt, g + 4 * s), f = pol(m, 32 * kt, g - 3 * s);
    const fin = pol(f, 30, g);
    const lados = [-1, 1].map((q) => pol(f, 9, g + 90 * q));
    return [
      { nombre: `${nombre}-trenza`, valor: 'tinta', formas: [cap(pt, 4, m, 3.6), cap(m, 3.6, f, 3.4)],
        lineas: [0.2, 0.4, 0.6, 0.8].map((t) => { const q = mezcla(pt, f, t); return linea([pol(q, 3.2, g + 140), pol(q, 3.2, g - 40)], { color: 'luz', ancho: 0.5 }); }) },
      { nombre: `${nombre}-borla`, valor: 'tinta',
        formas: [forma([pol(f, 4, g + 90), esq(pol(lados[1], 15, g)), pol(fin, 7, g + 90), pol(fin, 7, g - 90), esq(pol(lados[0], 15, g)), pol(f, 4, g - 90)])],
        lineas: [-1, 0, 1].map((q) => linea([pol(pol(f, 11, g), 3 * q, g + 90), pol(pol(fin, -3, g), 6 * q, g + 90)], { color: 'luz', ancho: 0.5 })) },
    ];
  };

  // motivos tejidos (líneas y rellenos dentro de la copa)
  const L: Linea[] = [];
  // de cerca, la franja sube 7 u: la raya de abajo no puede tocar el borde de la frente
  const fy = (x: number) => franja.y(x) - (op.cerca ? 7 : 0);
  const raya = (dy: number) => {
    const xs = Array.from({ length: 9 }, (_, i) => franja.x0 + 4 + ((franja.x1 - franja.x0 - 8) * i) / 8);
    return linea(R(xs.map((x) => [x, fy(x) + dy] as P)), { ancho: 0.7 });
  };
  const rombo = (c: P, w: number, h: number, v: Valor) => ({ segs: forma([esq([c[0], c[1] - h]), esq([c[0] + w, c[1]]), esq([c[0], c[1] + h]), esq([c[0] - w, c[1]])]), cerrado: true, lleno: v, ancho: 0 } as Linea);
  if (op.cerca) {
    // vista cercana: la franja ancha con rombos ANIDADOS (rombo de tinta, anillo de luz, centro de tinta), como el tejido de la ref
    L.push(raya(-14), raya(13));
    const n = vista === 'frente' ? 5 : 4;
    for (let i = 0; i < n; i++) {
      const x = franja.x0 + 12 + ((franja.x1 - franja.x0 - 24) * i) / (n - 1);
      const c = r1([x, fy(x)]);
      L.push(rombo(c, 10, 11, 'tinta'), rombo(c, 6, 6.6, 'luz'), rombo(c, 2.6, 2.9, 'tinta'));
    }
    // segunda fila, más arriba y más chica: medios rombos que siguen la curva de la copa
    for (let i = 0; i < n - 1; i++) {
      const x = franja.x0 + 12 + ((franja.x1 - franja.x0 - 24) * (i + 0.5)) / (n - 1);
      const c = r1([x * 0.8, fy(x) - 24 - Math.abs(x) * 0.08]);
      L.push(rombo(c, 6, 7, 'tinta'), rombo(c, 2.4, 2.8, 'luz'));
    }
  } else {
    // franja tejida simple: dos rayas finas y, entre ellas, el motivo de cada uno
    L.push(raya(-8), raya(8));
    const m = op.franja ?? 0;
    const n = 9;
    const xs = Array.from({ length: n }, (_, i) => franja.x0 + 6 + ((franja.x1 - franja.x0 - 12) * i) / (n - 1));
    if (m === 0) L.push(linea(R(xs.map((x, i) => [x, fy(x) + (i % 2 ? 4.5 : -4.5)] as P)), { ancho: 0.8 }));
    else if (m === 1) xs.filter((_, i) => i % 2 === 1).forEach((x) => L.push(rombo(r1([x, fy(x)]), 4.5, 5, 'tinta')));
    else xs.forEach((x) => L.push(punto(r1([x, fy(x)]), 2.2)));
  }
  // ribete de punto elástico, solo de cerca: puntadas cortas perpendiculares al borde (frente y orejeras), cada ~7 u. Una línea
  // continua paralela al borde se leía como visera de casco (probado: 2.ª ronda), por eso no se dibuja.
  if (op.cerca) {
    for (let i = 0; i < borde.length - 1; i++) {
      const a = borde[i], b = borde[i + 1];
      const t = resta(b, a), l = Math.hypot(t[0], t[1]) || 1, nn: P = [t[1] / l, -t[0] / l]; // hacia adentro de la pieza
      const n = Math.max(1, Math.round(l / 7));
      for (let j = 0; j < n; j++) {
        const q = mezcla(a, b, (j + 0.5) / n);
        L.push(linea(R([suma(q, [nn[0] * 2.5, nn[1] * 2.5]), suma(q, [nn[0] * 8, nn[1] * 8])]), { ancho: 0.5 }));
      }
    }
  }

  // pompón lanudo: borde festoneado (12 lóbulos), en tinta
  const pc = r1(pompon);
  const lob = Array.from({ length: 14 }, (_, i) => pol(pc, i % 2 ? 7.5 : 11, (360 * i) / 14 - 90));

  const atras: Pieza[] = lejos ? [...trenza(lejos.punta, 'chullo-lejos', 1), { nombre: 'chullo-orejera-lejos', valor: 'luz', formas: [ext(lejos.nodos)] }] : [];
  const adelante: Pieza[] = [
    { nombre: 'chullo-pompon', valor: 'tinta', formas: [forma(lob)] },
    { nombre: 'chullo-copa', valor: 'luz', formas: [ext(copa)], lineas: L },
    ...puntas.flatMap((pt, i) => trenza(pt, `chullo-cerca${i}`, i === 0 ? -1 : 1)),
  ];
  return { atras, adelante };
};

/** Brazo por cinemática directa. */
export const brazoFK = (S: P, b: Brazo, l1 = 128, l2 = 116) => {
  const E = pol(S, l1, b.hombro);
  const W = pol(E, l2 * (b.escorzo ?? 1), b.codo);
  return { S, E, W };
};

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

export { circulo, elipse, girar, mapa, mezcla, suma, resta, conExtremos, contorno };
export type { Nodo, P, Seg };
