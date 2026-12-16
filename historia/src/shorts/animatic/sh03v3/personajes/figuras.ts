/**
 * Personajes y objetos de sh03 v3 dibujados por código (silla DIBUJO, 2026-12-12). Cada figura sale de un ESQUELETO
 * (cadera, torso, cuello, cabeza, hombro, codo, muñeca; `arte-generativo-svg` § Personajes: esqueleto → masas → capas) y de
 * una POSE (`Rig`): cambiar un ángulo da otra pose sin redibujar. Las masas son cápsulas cónicas (miembros) y contornos de
 * nodos partidos en sus extremos (ropa, cabeza, sombreros). La pintura (valores, aguada, achurado, contorno 6/10) la pone
 * `FiguraSvg`, igual para todas, con las constantes de la hoja S (`tinta/estilo.ts`).
 *
 * Unidades: adulto de pie = 196 u de los pies a la coronilla (cabeza = 28 u, 7 cabezas), pies en y = 0, mira hacia +x.
 * Lo que no tiene fuente se dibuja neutro: la tabla de rasgos está en `videos/shorts/ep1/sh03/v3/personajes/README.md`.
 */
import { capsula, circulo, colgar, conExtremos, contorno, elipse, girar, mapa, mezcla, muestras, suma, type Nodo, type P, type Seg } from './geometria';

/** Valores de la hoja S más los lavados del plan (§3): lavado 1/2/3 = #D6CAB7 / #CEBEA9 / #C3B099. */
export type Valor = 'luz' | 'medio' | 'sombra' | 'tinta' | 'papel' | 'lavado1' | 'lavado2' | 'lavado3';
export type Linea = { segs: Seg[]; ancho: 'arista' | 'achurado'; cerrado?: boolean; valor?: Valor };
export type Capa = {
  nombre: string;
  /** subcontornos cerrados (ya partidos en sus extremos) */
  formas: Seg[][];
  valor: Valor;
  /** aguada propia: corrimiento de la forma iluminada hacia la luz (u); 0 = plano */
  volumen: number;
  /** achurado de 2,5 en el lado de la sombra (masas grandes y oscuras) */
  achurado?: boolean;
  /** forma parte del contorno exterior de 6/10 (por defecto sí) */
  silueta?: boolean;
  /** pliegues, costuras y detalles que pertenecen a esta capa (se pintan con ella, no al final) */
  lineas?: Linea[];
};
export type Figura = {
  capas: Capa[];
  caja: [number, number, number, number];
  /** base de apoyo (x0, x1) para la sombra de contacto, o null si no apoya */
  apoyo: [number, number] | null;
  /** articulaciones del esqueleto, para la hoja de auditoría */
  huesos: P[][];
  /** puntos de enganche para el constructor (flechas, coronita, etiquetas) */
  anclas: Record<string, P>;
};

/* ───────────────────────── esqueleto y pose ───────────────────────── */

/** Pose: ángulos en grados. Brazos: 0 = colgando; + = hacia adelante (hacia donde mira). El codo es relativo al brazo. */
export type Rig = {
  /** inclinación del torso desde la vertical, + hacia adelante (pivote en la cadera) */
  torso: number;
  /** inclinación de la cabeza, relativa al torso */
  cabeza: number;
  hC: number; cC: number;
  hL: number; cL: number;
  /** separación de los pies (u) */
  paso: number;
  /** rodilla lejana: 0 recta; > 0 doblada hacia adelante con el pie en el aire (el hombre de la muleta) */
  rodilla: number;
  /** objeto largo en la mano (vara, bastón): inclinación desde la vertical, + con la punta hacia adelante */
  objeto: number;
  /** 0 = la punta del objeto cuelga de la mano; 1 = toca el suelo (y = 0) */
  apoya: number;
};
export const RIG0: Rig = { torso: 0, cabeza: 0, hC: 4, cC: 6, hL: 6, cL: 8, paso: 14, rodilla: 0, objeto: 0, apoya: 1 };
export const mezclaRig = (a: Rig, b: Rig, k: number): Rig => {
  const r = { ...a };
  (Object.keys(a) as (keyof Rig)[]).forEach((c) => { r[c] = a[c] + (b[c] - a[c]) * k; });
  return r;
};

/** Proporciones en u (adulto). La cabeza manda: 28 u de alto = 1/7 del cuerpo. */
type Prop = { pierna: number; torso: number; cuello: number; rx: number; ry: number; brazo: number; antebrazo: number; mano: number; ancho: number };
const ADULTO: Prop = { pierna: 96, torso: 62, cuello: 7, rx: 11.5, ry: 14, brazo: 32, antebrazo: 29, mano: 5.6, ancho: 1 };
/** muchacho: 0,78 del adulto (plan §2.6); la cabeza achica menos que el cuerpo */
const MUCHACHO: Prop = { pierna: 73, torso: 47, cuello: 6, rx: 10.8, ry: 13.2, brazo: 25, antebrazo: 23, mano: 4.8, ancho: 0.8 };

type Esq = {
  pr: Prop; r: Rig;
  cadera: P; cuello: P; centro: P; angCabeza: number;
  /** del marco del torso (origen en la cadera, y hacia arriba por el eje) al mundo */
  T: (x: number, y: number) => P;
  hombroC: P; codoC: P; munecaC: P; manoC: P; angC: number;
  hombroL: P; codoL: P; munecaL: P; manoL: P; angL: number;
  rodC: P; tobC: P; rodL: P; tobL: P;
};

const esqueleto = (r: Rig, pr: Prop): Esq => {
  const cadera: P = [0, -pr.pierna];
  const t = (r.torso * Math.PI) / 180;
  const T = (x: number, y: number): P => [cadera[0] + x * Math.cos(t) + y * Math.sin(t), cadera[1] + x * Math.sin(t) - y * Math.cos(t)];
  const cuello = T(0, pr.torso);
  const angCabeza = r.torso + r.cabeza;
  const centro = colgar(cuello, pr.cuello + pr.ry, 180 - angCabeza);
  const brazo = (h: P, a: number, c: number) => {
    const codo = colgar(h, pr.brazo, a + r.torso);
    const muneca = colgar(codo, pr.antebrazo, a + c + r.torso);
    const mano = colgar(muneca, pr.mano * 0.9, a + c + r.torso);
    return { codo, muneca, mano, ang: a + c + r.torso };
  };
  const hombroC = T(-11 * pr.ancho, pr.torso - 5);
  const hombroL = T(9 * pr.ancho, pr.torso - 4);
  const bC = brazo(hombroC, r.hC, r.cC), bL = brazo(hombroL, r.hL, r.cL);
  const ap = r.paso / 2;
  const rodC: P = [-ap * 0.55 - 3 * pr.ancho, -pr.pierna * 0.5];
  const tobC: P = [-ap, -6];
  // pierna lejana: con `rodilla` el muslo sube hacia adelante y la canilla cuelga (pie en el aire)
  const caderaL: P = [5 * pr.ancho, -pr.pierna + 4];
  const rodL = colgar(caderaL, pr.pierna * 0.48, -r.rodilla * 0 + r.rodilla * 0.9);
  const tobL: P = r.rodilla > 0 ? colgar(rodL, pr.pierna * 0.45, -r.rodilla * 0.35) : [ap, -6];
  const rodLrecta: P = [ap * 0.55 + 3 * pr.ancho, -pr.pierna * 0.5];
  return {
    pr, r, cadera, cuello, centro, angCabeza, T,
    hombroC, codoC: bC.codo, munecaC: bC.muneca, manoC: bC.mano, angC: bC.ang,
    hombroL, codoL: bL.codo, munecaL: bL.muneca, manoL: bL.mano, angL: bL.ang,
    rodC, tobC, rodL: r.rodilla > 0 ? rodL : rodLrecta, tobL,
  };
};

/* ───────────────────────── utilidades de capas ───────────────────────── */

const forma = (nodos: Nodo[]): Seg[] => conExtremos(contorno(nodos, true));
const abierta = (nodos: P[]): Seg[] => conExtremos(contorno(nodos, false));
/** contorno en el marco del torso */
const enT = (e: Esq, nodos: ([number, number] | { p: [number, number]; esquina: true })[]): Seg[] =>
  forma(nodos.map((n) => (Array.isArray(n) ? e.T(n[0], n[1]) : { p: e.T(n.p[0], n.p[1]), esquina: true as const })));
/** contorno en el marco de la cabeza (origen en su centro, girado con ella) */
const enC = (e: Esq, nodos: Nodo[], s = 1): Seg[] => forma(nodos.map((n) => {
  const q = (p: P): P => girar(suma(e.centro, [p[0] * s, p[1] * s]), e.centro, e.angCabeza);
  return Array.isArray(n) ? q(n) : { p: q(n.p), esquina: true as const };
}));
/** elipse en el marco de la cabeza */
const elipseC = (e: Esq, c: P, rx: number, ry: number, g = 0): Seg[] =>
  conExtremos(mapa(elipse(c, rx, ry, g), (p) => girar(suma(e.centro, p), e.centro, e.angCabeza)));
const lineaT = (e: Esq, nodos: P[]): Seg[] => abierta(nodos.map(([x, y]) => e.T(x, y)));
const E = (x: number, y: number) => ({ p: [x, y] as [number, number], esquina: true as const });

const capa = (nombre: string, formas: Seg[] | Seg[][], valor: Valor, volumen = 3, extra: Partial<Capa> = {}): Capa => ({
  nombre, formas: (Array.isArray(formas[0]?.[0]?.[0]) ? (formas as Seg[][]) : [formas as Seg[]]).map(conExtremos), valor, volumen, ...extra,
});

/* ───────────────────────── piezas del cuerpo ───────────────────────── */

/** Cabeza de tres cuartos, mirando hacia +x: coronilla, nuca, mandíbula, mentón, boca, nariz (esquina) y frente. */
const CABEZA: Nodo[] = [
  [0, -14], [-9.5, -10.5], [-11.5, -1], [-8.6, 8], [-2.5, 12.6], [5, 14], [9.4, 10.4], [10.9, 6.2],
  E(13.4, 2.4), [10.7, -1.4], [11.7, -5.2], [8.8, -11],
];
const cabeza = (e: Esq, valor: Valor = 'luz'): Capa => capa('cabeza', enC(e, CABEZA, e.pr.ry / 14), valor, 2.2);
/** el ojo: un punto que dice hacia dónde mira (sin rostro dibujado: el gesto lo da el cuerpo) */
const ojo = (e: Esq): Capa => capa('ojo', elipseC(e, [6.4 * e.pr.ry / 14, -2.6], 1.5, 1.9), 'tinta', 0, { silueta: false });
const cuelloCapa = (e: Esq): Capa => capa('cuello', capsula(e.cuello, 5.2 * e.pr.ancho + 0.8, suma(e.centro, [0.5, e.pr.ry * 0.45]), 5), 'luz', 1.5);

/** Pelos por tipo, en el marco de la cabeza. */
const PELO = {
  /** melena a la nuca (españoles de fines del siglo XVII) */
  melena: [[7, -12.4], [0, -15.2], [-10.4, -11.4], [-13.6, -1], [-13, 11], E(-8.4, 18.2), [-5, 11.5], [-4, 2], [0.5, -6.5], E(7.2, -9.4)] as Nodo[],
  /** corto con flequillo (tributarios: neutro) */
  corto: [[9.4, -10.6], [2, -15.4], [-9.6, -12.4], [-12.6, -2], E(-10.6, 7.6), [-7.4, 3.6], [-4.6, -2.6], [3, -6.6], E(10, -7)] as Nodo[],
  /** peluca con coleta (1720) */
  peluca: [[8, -11.6], [0, -15.6], [-11, -12], [-14.6, -2], [-14, 8], E(-11.4, 12.4), [-6.4, 7], [-4.6, -1], [1, -7], E(8.6, -8.6)] as Nodo[],
};
const pelo = (e: Esq, tipo: keyof typeof PELO, valor: Valor): Capa => capa('pelo', enC(e, PELO[tipo], e.pr.ry / 14), valor, 2);

/** Sombreros en el marco de la cabeza. */
const sombrero = (e: Esq, tipo: 'copa' | 'ala' | 'tricornio' | 'bonete'): Capa[] => {
  if (tipo === 'copa') {
    // copa alta troncocónica y ala mediana: la silueta del comerciante
    return [
      capa('ala', elipseC(e, [0.5, -12.2], 21, 4.2, -3), 'sombra', 2),
      capa('copa', enC(e, [E(-11.4, -12.4), E(-10, -30.5), [0.6, -32.2], E(11.2, -30.5), E(12.2, -12.4), [0.4, -14]]), 'sombra', 2.4, {
        lineas: [{ segs: abierta([[-11.1, -17], [0.5, -18.6], [11.9, -17]].map((p) => girar(suma(e.centro, p as P), e.centro, e.angCabeza))), ancho: 'arista', valor: 'luz' }],
      }),
    ];
  }
  if (tipo === 'ala') {
    // ala ancha y copa baja: la silueta del corregidor
    return [
      capa('ala', elipseC(e, [0, -11.2], 28, 5.2, -4), 'sombra', 2.2),
      capa('copa', enC(e, [E(-11.4, -11.6), [-9.4, -21], [0.8, -24], [10.4, -21], E(12, -11.6), [0.6, -14]]), 'sombra', 2.2),
    ];
  }
  if (tipo === 'tricornio') {
    return [capa('tricornio', enC(e, [E(-21, -9.6), [-11, -21], [2, -25.4], E(17.6, -17.4), [12, -12.2], E(5.6, -5.4), [-3, -10.6], [-12, -10.4]]), 'sombra', 2.6, {
      // galón: el borde del ala, en luz
      lineas: [{ segs: abierta([[-19.2, -10.6], [-10.6, -19.6], [2, -23.6], [16, -17.2]].map((p) => girar(suma(e.centro, p as P), e.centro, e.angCabeza))), ancho: 'achurado', valor: 'luz' }],
    })];
  }
  // bonete de cuatro picos con borla (clero)
  return [
    capa('bonete', enC(e, [E(-12.6, -8.6), E(-13, -20), E(-8.4, -27.4), E(-3.4, -21.4), E(1, -29.6), E(5.6, -21.4), E(10.6, -27.4), E(13.2, -20), E(12.8, -8.6), [0, -10.4]]), 'sombra', 2.2),
    capa('borla', elipseC(e, [1, -31.6], 3.4, 3), 'sombra', 0),
  ];
};

/** Golilla: el cuello blanco plano de la España de fines del siglo XVII; un plato horizontal bajo el mentón. */
const golilla = (e: Esq): Capa => capa('golilla', conExtremos(elipse(suma(e.cuello, [1.6, -3]), 14.2, 3.9, -4 + e.r.torso * 0.6)), 'luz', 0);

/** Brazo: brazo y antebrazo como cápsulas (la manga), puño opcional y mano. `lado` C = cercano, L = lejano. */
const brazo = (e: Esq, lado: 'C' | 'L', manga: Valor, o: { puno?: Valor; mano?: 'puño' | 'palma' | 'ninguna'; grueso?: number } = {}): Capa[] => {
  const g = o.grueso ?? 1;
  const [h, c, m, mn, ang] = lado === 'C'
    ? [e.hombroC, e.codoC, e.munecaC, e.manoC, e.angC] : [e.hombroL, e.codoL, e.munecaL, e.manoL, e.angL];
  const capas: Capa[] = [
    capa(`brazo${lado}`, capsula(h, 6.8 * g, c, 5.6 * g), manga, 2),
    capa(`antebrazo${lado}`, capsula(c, 5.6 * g, m, 4.6 * g), manga, 2),
  ];
  if (o.puno) capas.push(capa(`puño${lado}`, capsula(colgar(m, -5, ang), 5.6 * g, m, 5.4 * g), o.puno, 1));
  const mano = o.mano ?? 'puño';
  if (mano === 'puño') capas.push(capa(`mano${lado}`, circulo(mn, e.pr.mano), 'luz', 1.2));
  if (mano === 'palma') capas.push(capa(`mano${lado}`, conExtremos(elipse(colgar(m, 4.5, ang), 7.4, 3.6, 90 - ang)), 'luz', 1.2));
  return capas;
};

/** Piernas: canilla (media o piel), pie (zapato u ojota). `calzon`: muslo cubierto hasta la rodilla. */
const piernas = (e: Esq, media: Valor, pie: 'zapato' | 'ojota', lado: 'C' | 'L'): Capa[] => {
  const [rod, tob] = lado === 'C' ? [e.rodC, e.tobC] : [e.rodL, e.tobL];
  const cad: P = lado === 'C' ? [-5 * e.pr.ancho, -e.pr.pierna + 6] : [5 * e.pr.ancho, -e.pr.pierna + 6];
  const zap: Seg[] = pie === 'zapato'
    ? forma([E(tob[0] - 4.5, tob[1] - 1), [tob[0] + 2, tob[1] - 2.6], [tob[0] + 9.6, tob[1] + 2], E(tob[0] + 11.4, tob[1] + 6), E(tob[0] - 5, tob[1] + 6)])
    : forma([E(tob[0] - 5, tob[1] + 4.2), [tob[0] + 6, tob[1] + 3.6], E(tob[0] + 11.6, tob[1] + 5.4), E(tob[0] + 11, tob[1] + 6.2), E(tob[0] - 5.4, tob[1] + 6.2)]);
  return [
    capa(`muslo${lado}`, capsula(cad, 8.4 * e.pr.ancho + 1, rod, 6.4 * e.pr.ancho + 0.6), media, 2),
    capa(`canilla${lado}`, capsula(rod, 6.2 * e.pr.ancho + 0.6, tob, 4.4), media, 2),
    capa(`pie${lado}`, zap, pie === 'zapato' ? 'tinta' : 'sombra', 0, pie === 'ojota'
      ? { lineas: [{ segs: abierta([[tob[0] + 6, tob[1] + 3.6], [tob[0] + 2, tob[1] - 1], [tob[0] - 1, tob[1] - 3]]), ancho: 'achurado' }] } : {}),
  ];
};

/** Objeto largo en la mano: vara de justicia, vara de mando o bastón. Devuelve la capa y los extremos (arriba, punta). */
const objetoLargo = (mano: P, r: Rig, largo: number, agarre: number, grosor: number): { arriba: P; punta: P } => {
  const a = (r.objeto * Math.PI) / 180;
  const d: P = [Math.sin(a), Math.cos(a)];
  const libre = largo - agarre;
  const alSuelo = -mano[1] / Math.max(d[1], 0.2);
  // sin apoyo, la punta queda en el aire (nunca bajo el suelo): a lo sumo al 85 % de la distancia al suelo
  const bajo = Math.min(libre, alSuelo * 0.85) + (alSuelo - Math.min(libre, alSuelo * 0.85)) * r.apoya;
  const punta: P = [mano[0] + d[0] * bajo, mano[1] + d[1] * bajo];
  return { punta, arriba: [punta[0] - d[0] * largo, punta[1] - d[1] * largo] };
};

const caja = (capas: Capa[], margen = 6): [number, number, number, number] => {
  const pts = capas.flatMap((c) => c.formas.flatMap((f) => muestras(f, 4)));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return [Math.min(...xs) - margen, Math.min(...ys) - margen, Math.max(...xs) + margen, Math.max(...ys) + margen];
};

const huesos = (e: Esq): P[][] => [
  [e.tobC, e.rodC, [-5, -e.pr.pierna + 6], e.cadera, [5, -e.pr.pierna + 6], e.rodL, e.tobL],
  [e.cadera, e.cuello, e.centro],
  [e.hombroC, e.cuello, e.hombroL],
  [e.hombroC, e.codoC, e.munecaC, e.manoC],
  [e.hombroL, e.codoL, e.munecaL, e.manoL],
];

/** Espejo en x de toda la figura (para que mire hacia −x); la luz sigue arriba a la izquierda porque la pinta el render. */
export const espejar = (f: Figura): Figura => {
  const m = (p: P): P => [-p[0], p[1]];
  return {
    capas: f.capas.map((c) => ({ ...c, formas: c.formas.map((s) => mapa(s, m)), lineas: c.lineas?.map((l) => ({ ...l, segs: mapa(l.segs, m) })) })),
    caja: [-f.caja[2], f.caja[1], -f.caja[0], f.caja[3]],
    apoyo: f.apoyo ? [-f.apoyo[1], -f.apoyo[0]] : null,
    huesos: f.huesos.map((h) => h.map(m)),
    anclas: Object.fromEntries(Object.entries(f.anclas).map(([k, p]) => [k, m(p)])),
  };
};

const cerrar = (capas: Capa[], e: Esq | null, anclas: Record<string, P>, apoyo: [number, number] | null = null): Figura => {
  const cj = caja(capas);
  return { capas, caja: cj, apoyo: apoyo ?? [cj[0] + 6, cj[2] - 6], huesos: e ? huesos(e) : [], anclas };
};

/* ───────────────────────── objetos que se llevan ───────────────────────── */

/** Talega de plata, colgando de su nudo en `n`; `lleno` 0,7–1,2 la infla. */
export const bolsaSegs = (n: P, lleno = 1): { cuerpo: Seg[]; boca: Seg[]; pliegue: Seg[] } => {
  const s = (x: number, y: number): P => [n[0] + x * lleno, n[1] + y * (0.55 + 0.45 * lleno)];
  return {
    cuerpo: forma([E(...s(-3.6, 2.4)), s(-8.6, 9), s(-14.4, 22), s(-12.6, 32.6), s(0, 36.4), s(12.6, 32.6), s(14.6, 21.6), s(8.8, 9), E(...s(3.6, 2.4))]),
    boca: forma([s(-5.6, -3.2), s(0, -6.4), s(5.6, -3.2), E(...s(3.4, 2.6)), E(...s(-3.4, 2.6))]),
    pliegue: abierta([s(3, 10), s(8.6, 20), s(7.4, 31)]),
  };
};
const bolsaCapas = (n: P, lleno = 1): Capa[] => {
  const b = bolsaSegs(n, lleno);
  // lo que dice «plata» (auditoría b1b2 §2): dos pesos de canto que asoman por la boca, en luz con su arista
  const monedas: Seg[][] = [[-3.4, -6.6, -14], [3.2, -7.8, 12]].map(([x, y, g]) => conExtremos(elipse([n[0] + x, n[1] + y], 4.6, 2.2, g)));
  return [
    capa('bolsa', b.cuerpo, 'lavado3', 3, { lineas: [{ segs: b.pliegue, ancho: 'arista' }] }),
    capa('monedas', monedas, 'luz', 0),
    capa('boca', b.boca, 'lavado3', 1, { lineas: [{ segs: abierta([[n[0] - 4.6, n[1] + 1.4], [n[0], n[1] + 2.6], [n[0] + 4.6, n[1] + 1.4]]), ancho: 'arista' }] }),
  ];
};

/** Libro en la mano (`abierto` 0 = cerrado de canto, 1 = abierto mostrando dos páginas), centrado en `c` y girado `g`. */
const libroMano = (c: P, g: number, abierto: number): Capa[] => {
  const q = (x: number, y: number): P => girar(suma(c, [x, y]), c, g);
  if (abierto < 0.5) {
    return [
      capa('libro', forma([E(...q(-9, -13)), E(...q(9, -13)), E(...q(9, 13)), E(...q(-9, 13))]), 'sombra', 1.5, {
        lineas: [{ segs: abierta([q(9, -10), q(9, 10)]), ancho: 'arista', valor: 'luz' }, { segs: abierta([q(-5, -13), q(-5, 13)]), ancho: 'achurado' }],
      }),
    ];
  }
  return [
    capa('libroTapa', forma([E(...q(-20, -10)), [...q(0, -7.6)] as P, E(...q(20, -10)), E(...q(21, 9)), [...q(0, 11.4)] as P, E(...q(-21, 9))]), 'sombra', 0),
    capa('libroHojas', forma([E(...q(-18, -8.6)), q(-9, -10), E(...q(0, -6.4)), q(9, -10), E(...q(18, -8.6)), E(...q(18.6, 7)), q(9, 5.6), E(...q(0, 9.2)), q(-9, 5.6), E(...q(-18.6, 7))]), 'luz', 1.2, {
      lineas: [
        { segs: abierta([q(0, -6.4), q(0, 9.2)]), ancho: 'arista' },
        ...[-4, 0, 4].flatMap((y) => [
          { segs: abierta([q(-15, y - 1.2), q(-3, y)]), ancho: 'achurado' as const },
          { segs: abierta([q(3, y), q(15, y - 1.2)]), ancho: 'achurado' as const },
        ]),
      ],
    }),
  ];
};

/** Cofre chico de las cajas reales, en las manos del funcionario. `b` = centro de la base. */
export const cofreSegs = (b: P): { cuerpo: Seg[]; tapa: Seg[]; bandas: Seg[][] } => ({
  cuerpo: forma([E(b[0] - 16, b[1]), E(b[0] - 16, b[1] - 14), E(b[0] + 16, b[1] - 14), E(b[0] + 16, b[1])]),
  tapa: forma([E(b[0] - 16.6, b[1] - 13), [b[0] - 9, b[1] - 20.4], [b[0], b[1] - 22], [b[0] + 9, b[1] - 20.4], E(b[0] + 16.6, b[1] - 13)]),
  bandas: [-8, 8].map((x) => abierta([[b[0] + x, b[1] - 21.4], [b[0] + x, b[1] - 13.6], [b[0] + x, b[1]]])),
});

/* ───────────────────────── los personajes ───────────────────────── */

export type Tipo = 'comerciante' | 'corregidor' | 'funcionario' | 'tributario' | 'muchacho' | 'anciano' | 'muleta' | 'cacique' | 'cura' | 'castelfuerte';

/** Opciones que cambian el dibujo sin cambiar la pose. */
export type Opciones = {
  /** comerciante: dónde está la bolsa y cuán llena */
  bolsa?: 'mano' | 'ofrece' | 'ninguna'; lleno?: number;
  /** corregidor: el libro abierto (cobra) o cerrado */
  libroAbierto?: boolean;
  /** tributario: lo que entrega (atado de plata) o nada */
  atado?: boolean;
  /** tributario: las manos abiertas (no puede pagar) */
  palmas?: boolean;
  /** índice de la fila: variación con semilla que NO cambia el alto (puerta M7b) */
  variante?: number;
};

/**
 * El comerciante sevillano (Cañete en 1696). Silueta propia (auditoría b1b2 §2): tres cuartos hacia el sillón, piernas a la
 * vista (calzón y medias), ropilla con faldones cortos en valor MEDIO (el corregidor va en sombra con achurado), golilla y
 * sombrero de copa alta. Sus brazos pagan y reciben.
 */
const comerciante = (r: Rig, o: Opciones): Figura => {
  const e = esqueleto(r, ADULTO);
  const bolsa = o.bolsa ?? 'mano';
  const capas: Capa[] = [
    ...brazo(e, 'L', 'medio', { puno: 'luz', mano: bolsa !== 'ofrece' && r.hL > 25 ? 'palma' : 'puño' }),
    ...piernas(e, 'luz', 'zapato', 'L'),
    ...piernas(e, 'luz', 'zapato', 'C'),
    // calzones hasta la rodilla, anchos
    capa('calzones', enT(e, [[-13, 6], [-17.4, -24], E(-15.6, -48), E(-2.6, -49), [0, -40], E(2.6, -49), E(16, -48), [17.4, -24], [13, 6]]), 'sombra', 3, {
      lineas: [{ segs: lineaT(e, [[-9, -10], [-10, -36]]), ancho: 'achurado' }],
    }),
    // ropilla con faldones cortos: el jubón de fines del siglo XVII
    capa('ropilla', enT(e, [[-7, 63], [-17, 58.4], [-16, 40], [-13, 10], E(-19.4, -26), [-1, -29.6], E(18.6, -26), [13.4, 8], [17.4, 34], [14.2, 57], [6.4, 63]]), 'medio', 4, {
      lineas: [
        { segs: lineaT(e, [[14, 54], [15.4, 32], [13, 8]]), ancho: 'arista' },
        { segs: lineaT(e, [[-13, 9], [0, 6.4], [13.2, 9]]), ancho: 'arista' },
        { segs: lineaT(e, [[3, 4], [4.6, -26]]), ancho: 'achurado' },
      ],
    }),
    cuelloCapa(e),
    golilla(e),
    cabeza(e),
    ojo(e),
    pelo(e, 'melena', 'sombra'),
    ...sombrero(e, 'copa'),
    ...brazo(e, 'C', 'medio', { puno: 'luz' }),
  ];
  const anclas: Record<string, P> = { cabeza: suma(e.centro, [0, -34]), manoC: e.manoC, manoL: e.manoL };
  if (bolsa === 'mano') { capas.push(...bolsaCapas(suma(e.manoC, [0, 3]), o.lleno ?? 1)); anclas.bolsa = suma(e.manoC, [0, 3]); }
  if (bolsa === 'ofrece') { capas.push(...bolsaCapas(suma(e.manoL, [1, 3]), o.lleno ?? 1)); anclas.bolsa = suma(e.manoL, [1, 3]); }
  return cerrar(capas, e, anclas);
};

/**
 * El corregidor: capa larga y ANCHA (autoridad local), sombrero de ala ancha y vara de justicia más alta que él, integrada a
 * la silueta. El cargo le llega por la vara: el ancla `vara` (pomo) es donde termina el tronco y va la coronita.
 * `chico` = funcionario (auditoría b1b2 §2): la misma silueta, con la vara, que anuncia al corregidor; en vez del libro lleva
 * la talega de plata que sube.
 */
const corregidor = (r: Rig, o: Opciones, chico = false): Figura => {
  const e = esqueleto(r, ADULTO);
  // la vara va en la mano lejana, del lado hacia donde mira: queda delante de él y al golpear no cruza el cuerpo
  const vara = objetoLargo(e.manoL, r, 214, 66, 2.4);
  const libroC = colgar(e.munecaC, 8, e.angC);
  const arriba = r.hC > 120;
  // en alto, la mano sostiene la talega desde abajo (el nudo queda arriba, sobre el sombrero)
  const nudo = suma(e.manoC, arriba ? [0, -38 * (0.55 + 0.45 * (o.lleno ?? 1)) - 4] : [0, 3]);
  const lleva: Capa[] = chico ? bolsaCapas(nudo, o.lleno ?? 1) : libroMano(libroC, e.angC - 90, o.libroAbierto ? 1 : 0);
  const capas: Capa[] = [
    ...piernas(e, 'medio', 'zapato', 'L'),
    ...piernas(e, 'medio', 'zapato', 'C'),
    // el traje bajo la capa: se ve una franja adelante
    capa('traje', enT(e, [[-6, 62], [-14, 40], [-14, -40], E(-12, -64), E(17, -64), [17.6, -30], [15.4, 10], [17.4, 36], [13, 58], [6, 63]]), 'medio', 3),
    // vara de justicia: más alta que él, con su pomo (donde el constructor pone la coronita)
    capa('vara', capsula(vara.arriba, 2.8, vara.punta, 2.2), 'tinta', 0, { silueta: false }),
    capa('pomo', circulo(vara.arriba, 4.8), 'medio', 1),
    ...brazo(e, 'L', 'sombra', { puno: 'luz', mano: 'puño' }),
    // capa larga a media pierna, abierta adelante, más ancha que el comerciante (ruedo de 50 u)
    capa('capa', enT(e, [[-6, 66], [-19, 61.6], [-28.6, 20], E(-37, -64), [-14, -69], E(9.6, -65.4), [7.6, -20], [9.6, 30], [10.4, 56], [5, 64.6]]), 'sombra', 5, {
      achurado: true,
      lineas: [
        { segs: lineaT(e, [[-15, 44], [-22, 0], [-26, -52]]), ancho: 'arista' },
        { segs: lineaT(e, [[-4, 46], [-6, 0], [-5, -60]]), ancho: 'achurado' },
      ],
    }),
    cuelloCapa(e),
    golilla(e),
    cabeza(e),
    ojo(e),
    pelo(e, 'melena', 'sombra'),
    ...sombrero(e, 'ala'),
    ...brazo(e, 'C', 'sombra', { puno: 'luz' }),
    ...lleva,
  ];
  const anclas: Record<string, P> = { cabeza: suma(e.centro, [0, -24]), vara: vara.arriba, punta: vara.punta, manoL: e.manoL };
  if (chico) anclas.bolsa = nudo; else anclas.mano = libroC;
  return cerrar(capas, e, anclas);
};

const funcionario = (r: Rig, o: Opciones): Figura => corregidor(r, o, true);

/** Tributario y sus variantes (muchacho, anciano, hombre con muleta, cacique): la misma ropa andina colonial. */
const andino = (tipo: Tipo, r: Rig, o: Opciones): Figura => {
  const pr = tipo === 'muchacho' ? MUCHACHO : ADULTO;
  const e = esqueleto(r, pr);
  const exento = tipo !== 'tributario';
  const unkuV: Valor = exento ? 'luz' : 'medio';
  const mantaV: Valor = exento ? 'medio' : 'sombra';
  const k = pr.ancho;
  const largoT = pr.torso, hemY = -(pr.pierna * 0.52);
  const capas: Capa[] = [];
  // la yacolla (manta) por detrás: ensancha la silueta hacia la espalda
  if (tipo !== 'muchacho') {
    capas.push(capa('manta', enT(e, [[-4, largoT + 2], [-18, largoT - 2], [-24.4 * k, 30], E(-25 * k, hemY + 18), E(-9 * k, hemY + 22), [-8, 20], [2, largoT - 12]]), mantaV, 4, {
      lineas: [{ segs: lineaT(e, [[-18 * k, 40], [-19.4 * k, hemY + 24]]), ancho: 'achurado' }],
    }));
  }
  // objetos largos: bastón del anciano (mano lejana), vara de mando del cacique (mano cercana), muleta (bajo el brazo)
  let vara: { arriba: P; punta: P } | null = null;
  if (tipo === 'anciano') {
    vara = objetoLargo(e.manoL, r, 112, 8, 2.4);
    capas.push(capa('baston', capsula(vara.arriba, 2.6, vara.punta, 2.2), 'sombra', 0, { silueta: false }));
  }
  capas.push(...brazo(e, 'L', 'luz', { mano: o.palmas ? 'palma' : 'puño', grueso: k }));
  capas.push(...piernas(e, 'luz', 'ojota', 'L'), ...piernas(e, 'luz', 'ojota', 'C'));
  // unku: la túnica sin mangas hasta la rodilla, con una franja en el ruedo
  const unku = enT(e, [[-6, largoT], [-16.4 * k, largoT - 3], [-16.6 * k, 20], E(-18.6 * k, hemY), [0, hemY - 1.6], E(18.6 * k, hemY), [16.8 * k, 20], [15.6 * k, largoT - 4], [6, largoT]]);
  const lineasUnku: Linea[] = [{ segs: lineaT(e, [[-18 * k, hemY + 7], [0, hemY + 5.4], [18 * k, hemY + 7]]), ancho: 'arista' }];
  capas.push(capa('unku', unku, unkuV, 4, { lineas: lineasUnku }));
  if (tipo === 'cacique') {
    // tocapu: la franja de cuadros del unku de los señores (distintivo de rango)
    const cuadros: Seg[][] = [];
    for (let i = 0; i < 6; i++) {
      const x0 = -16.2 + i * 5.6;
      cuadros.push(enT(e, [E(x0, 15), E(x0 + 4.6, 15), E(x0 + 4.6, 6.6), E(x0, 6.6)]));
    }
    capas.push(capa('tocapu', cuadros.filter((_, i) => i % 2 === 0), 'sombra', 0));
    capas.push(capa('tocapu2', cuadros.filter((_, i) => i % 2 === 1), 'medio', 0));
  }
  // la manta por delante: cruza los hombros y se anuda en el pecho
  if (tipo !== 'muchacho') {
    capas.push(capa('mantaFrente', enT(e, [[-16.6, largoT - 1.4], [-4, largoT + 2.6], [8, largoT - 4.6], E(12.6, largoT - 16), [5, largoT - 13], [-9, largoT - 9]]), mantaV, 1.5));
    capas.push(capa('nudo', circulo(e.T(12.4, largoT - 16.4), 3.4), mantaV, 0.8));
  }
  // chuspa (bolsa de coca) del tributario, en la cadera, con su correa cruzada
  if (tipo === 'tributario') {
    const ch = enT(e, [E(12, 2), E(23, 3.4), [23.6, -9], E(21.6, -16.4), [17, -17.6], E(12, -15)]);
    capas.push(capa('chuspa', ch, 'medio', 1.4, {
      lineas: [
        { segs: lineaT(e, [[-12, largoT - 3], [4, 30], [15, 3]]), ancho: 'arista' },
        { segs: lineaT(e, [[12.6, -5], [23.2, -4]]), ancho: 'achurado' },
        { segs: lineaT(e, [[12.6, -10], [22.6, -9.6]]), ancho: 'achurado' },
      ],
    }));
  }
  capas.push(cuelloCapa(e));
  capas.push(cabeza(e), ojo(e));
  capas.push(pelo(e, 'corto', tipo === 'anciano' ? 'lavado2' : 'sombra'));
  if (tipo === 'cacique') {
    vara = objetoLargo(e.manoC, r, 150, 40, 2.4);
    capas.push(capa('vara', capsula(vara.arriba, 2.8, vara.punta, 2.3), 'tinta', 0, { silueta: false }));
    capas.push(capa('pomo', circulo(vara.arriba, 4.2), 'medio', 1));
    capas.push(capa('anillo', capsula(suma(vara.arriba, [0, 10]), 3.6, suma(vara.arriba, [0, 14]), 3.6), 'medio', 0));
  }
  if (tipo === 'muleta') {
    // muleta en T bajo el brazo cercano, apoyada; la mano la toma en el travesaño del medio
    const top = suma(e.hombroC, [4, 8]);
    const pie: P = [top[0] + 30, 0];
    capas.push(capa('muleta', capsula(top, 3.2, pie, 2.8), 'tinta', 0, { silueta: false }));
    capas.push(capa('travesaño', capsula(suma(top, [-8, 0]), 3, suma(top, [8, 0]), 3), 'tinta', 0, { silueta: false }));
  }
  capas.push(...brazo(e, 'C', 'luz', { grueso: k, mano: o.palmas ? 'palma' : 'puño' }));
  const anclas: Record<string, P> = { cabeza: suma(e.centro, [0, -pr.ry - 4]), manoC: e.manoC, manoL: e.manoL };
  if (o.atado) {
    // lo que entrega: un atado chico entre las dos manos (la plata es luz, nunca monedas que caen)
    const c = mezcla(e.manoC, e.manoL, 0.5);
    capas.push(capa('atado', conExtremos(elipse(suma(c, [0, -4]), 8.6, 6.6)), 'luz', 1.4, {
      lineas: [{ segs: abierta([[c[0] - 3, c[1] - 10.4], [c[0], c[1] - 12.4], [c[0] + 3, c[1] - 10.4]]), ancho: 'arista' }],
    }));
    anclas.atado = suma(c, [0, -6]);
  }
  if (vara) anclas.vara = vara.arriba;
  return cerrar(capas, e, anclas);
};

const cura = (r: Rig): Figura => {
  const e = esqueleto(r, ADULTO);
  const capas: Capa[] = [
    ...brazo(e, 'L', 'sombra', { puno: 'medio' }),
    capa('zapatos', [...piernas(e, 'tinta', 'zapato', 'L').slice(-1)[0].formas, ...piernas(e, 'tinta', 'zapato', 'C').slice(-1)[0].formas], 'tinta', 0),
    // sotana hasta el tobillo, con su abotonadura
    capa('sotana', enT(e, [[-6, 64], [-17, 58], [-16, 20], E(-21.6, -91), [0, -93.6], E(20.6, -91), [16.4, 10], [17.4, 38], [14, 57], [6, 64]]), 'sombra', 5, {
      achurado: true,
      lineas: [
        { segs: lineaT(e, [[13.6, 56], [16, 30], [16, -20], [15, -90]]), ancho: 'arista' },
        { segs: lineaT(e, [[-8, 30], [-11, -40], [-12, -88]]), ancho: 'achurado' },
      ],
    }),
    cuelloCapa(e),
    capa('alzacuello', conExtremos(elipse(suma(e.cuello, [1.6, -2.4]), 7.6, 2.6, -4)), 'luz', 0),
    cabeza(e),
    ojo(e),
    ...sombrero(e, 'bonete'),
    ...brazo(e, 'C', 'sombra', { puno: 'medio' }),
  ];
  return cerrar(capas, e, { cabeza: suma(e.centro, [0, -32]), manos: mezcla(e.manoC, e.manoL, 0.5) });
};

const castelfuerte = (r: Rig): Figura => {
  const e = esqueleto(r, ADULTO);
  const baston = objetoLargo(e.manoC, r, 118, 10, 2.4);
  const capas: Capa[] = [
    // espada al cinto: la vaina sale por detrás
    capa('espada', capsula(e.T(-10, 4), 2.4, e.T(-46, -36), 1.8), 'tinta', 0, { silueta: false }),
    ...brazo(e, 'L', 'medio', { puno: 'sombra' }),
    ...piernas(e, 'luz', 'zapato', 'L'),
    ...piernas(e, 'luz', 'zapato', 'C'),
    capa('calzon', enT(e, [[-13, 6], [-15.6, -24], E(-14.6, -46), E(-2.4, -47), [0, -38], E(2.4, -47), E(15, -46), [16, -24], [13, 6]]), 'sombra', 3),
    // casaca hasta la rodilla, con faldones abiertos (la moda borbónica de 1720)
    capa('casaca', enT(e, [[-6, 64], [-17.4, 59], [-15.4, 30], [-13, 10], E(-23.6, -46), [-2, -51], E(10, -48), [13.6, 8], [19.2, 36], [14.4, 58.4], [6.4, 64]]), 'medio', 4, {
      lineas: [{ segs: lineaT(e, [[-3, 4], [-5, -46]]), ancho: 'arista' }],
    }),
    // chupa (chaleco) en luz, a la vista por la casaca abierta
    capa('chupa', enT(e, [[6.4, 63], [15.6, 44], [16.6, 10], E(14.6, -26), E(10, -26), [10.6, 10], [9, 44]]), 'luz', 1.5, {
      lineas: [{ segs: lineaT(e, [[12.4, 50], [13.6, 30], [13.4, 0]]), ancho: 'achurado' }],
    }),
    capa('corbatin', conExtremos(elipse(suma(e.cuello, [2.4, -1]), 5.6, 3.4)), 'luz', 0),
    cuelloCapa(e),
    cabeza(e),
    ojo(e),
    pelo(e, 'peluca', 'luz'),
    ...sombrero(e, 'tricornio'),
    capa('baston', capsula(baston.arriba, 2.6, baston.punta, 2.2), 'tinta', 0, { silueta: false }),
    capa('pomo', circulo(baston.arriba, 3.6), 'medio', 0),
    // la manga con su vuelta grande
    ...brazo(e, 'C', 'medio', { puno: 'sombra' }),
  ];
  return cerrar(capas, e, { cabeza: suma(e.centro, [0, -30]), baston: baston.arriba });
};

/* ───────────────────────── poses con nombre (y su función en el guion) ───────────────────────── */

const P_ = (r: Partial<Rig>): Rig => ({ ...RIG0, ...r });
export const POSES = {
  comerciante: {
    /** A3 «un comerciante»: de pie, ya inclinado hacia el sillón (deseo), la bolsa en la mano cercana */
    quieto: P_({ torso: 4, cabeza: -3, hC: -4, cC: 4, hL: 10, cL: 20 }),
    /** A6–A8 paga: ofrece la bolsa con el brazo extendido hacia el sillón */
    paga: P_({ torso: 5, cabeza: -2, hL: 58, cL: 12, hC: -6, cC: 8, paso: 20 }),
    /** A12 y H recibe: el brazo adelante con la palma arriba; la plata vuelve a él */
    recibe: P_({ torso: -2, cabeza: 4, hL: 34, cL: 58, hC: 8, cC: 30 }),
  },
  corregidor: {
    /** C2 «corregidor»: de pie, la vara apoyada delante, el libro cerrado en la otra mano */
    quieto: P_({ hL: 30, cL: -14, hC: -4, cC: 8, objeto: 0, apoya: 1 }),
    /** C11–C13 cobra: abre el libro hacia la fila; la vara sigue apoyada */
    cobra: P_({ torso: 3, cabeza: 3, hL: 30, cL: -14, hC: 38, cC: 42, objeto: 0, apoya: 1 }),
    /** E9 «amenazas»: la vara se inclina hacia la fila, la punta en el aire */
    amenaza: P_({ torso: 3, hL: 38, cL: 6, hC: -4, cC: 8, objeto: 16, apoya: 0.8 }),
    /** E10 «fuerza»: la punta golpea el suelo delante de él; nadie cae */
    golpea: P_({ torso: 6, cabeza: 4, hL: 48, cL: 0, hC: -4, cC: 8, objeto: 18, apoya: 1 }),
  },
  funcionario: {
    /** A12 «funcionarios»: corregidor chico, vara apoyada, la talega en la otra mano */
    quieto: P_({ hL: 30, cL: -14, hC: -4, cC: 8, objeto: 0, apoya: 1 }),
    /** A12 sube la plata: levanta la talega hacia el virrey; la vara no se mueve */
    sube: P_({ torso: -3, cabeza: -10, hL: 30, cL: -14, hC: 186, cC: -6, objeto: 0, apoya: 1 }),
  },
  tributario: {
    /** C9 la fila: de pie, erguido, manos a los costados (plan §2.3, innegociable) */
    quieto: P_({ hC: 3, cC: 4, hL: 5, cL: 6 }),
    /** C12 entrega: las dos manos adelante con el atado; el torso sigue derecho */
    entrega: P_({ hC: 24, cC: 52, hL: 26, cL: 50 }),
    /** E8 no puede pagar: las manos abiertas y vacías; de pie, la cabeza en alto */
    noPuede: P_({ hC: -14, cC: 4, hL: 22, cL: 12, cabeza: -2 }),
  },
  muchacho: { quieto: P_({ hC: 3, cC: 4, hL: 5, cL: 6, paso: 11 }) },
  /** E3: el bastón en la mano lejana, el torso 6° adelante y la cabeza levantada */
  anciano: { quieto: P_({ torso: 6, cabeza: -8, hL: 30, cL: 4, hC: 2, cC: 4, objeto: 4, apoya: 1 }) },
  /** E4: de pie con la muleta bajo el brazo; la pierna lejana no apoya */
  muleta: { quieto: P_({ hC: 8, cC: 14, hL: 6, cL: 8, rodilla: 50, paso: 4 }) },
  /** E6: la vara de mando, más corta que la del corregidor */
  cacique: { quieto: P_({ hC: 36, cC: 34, hL: 5, cL: 6, objeto: 0, apoya: 1 }) },
  /** F12 «curas»: manos juntas */
  cura: { quieto: P_({ hC: 6, cC: 72, hL: 10, cL: 68 }) },
  /** F2 Castelfuerte, «un militar estricto»: pecho afuera, bastón de mando */
  castelfuerte: { quieto: P_({ torso: -3, cabeza: -2, hC: 8, cC: 30, hL: 6, cL: 10, objeto: 6, apoya: 1 }) },
} as const;
export type PoseDe<T extends Tipo> = keyof (typeof POSES)[T];

/** Arma la figura de un tipo con una pose (nombre o `Rig` interpolado) y sus opciones. */
export const figuraDe = (tipo: Tipo, pose: Rig, o: Opciones = {}): Figura => {
  switch (tipo) {
    case 'comerciante': return comerciante(pose, o);
    case 'corregidor': return corregidor(pose, o);
    case 'funcionario': return funcionario(pose, o);
    case 'cura': return cura(pose);
    case 'castelfuerte': return castelfuerte(pose);
    default: return andino(tipo, pose, o);
  }
};
export const rigDe = (tipo: Tipo, nombre: string): Rig => {
  const t = POSES[tipo] as Record<string, Rig>;
  return t[nombre] ?? t.quieto ?? RIG0;
};
