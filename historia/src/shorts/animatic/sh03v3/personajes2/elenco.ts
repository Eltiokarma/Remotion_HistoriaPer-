/**
 * sh03 v3 · personajes2: el ELENCO en el estilo aprobado (silla DIBUJO, 2026-12-12). Quién lleva qué, sus poses y los objetos que
 * van en la mano (bolsa, vara, pila de monedas, bastón, muleta, espada, breviario). El núcleo (rig, manos, cabezas, sombreros,
 * chullo) está en `figura.ts`; los objetos sueltos (sitial, corona, libro, padrón), en `objetos2.ts`.
 *
 * Medio cuerpo es la base (la ropa sigue hasta y = 900 y la corta el cuadro). `entero` agrega piernas y pies sobre `SUELO`: la
 * fila de tributarios y exentos y el corregidor que golpea el suelo con la vara.
 */
import {
  ang, brazoFK, cap, cara, CADERA, CENTRO_CABEZA, chullo, circulo, conExtremos, desde, elipse, esq, forma, girar, linea, mano,
  mapa, mapaPiezas, mezcla, mezclaRig, orejaEncima, orejas, pelo, pol, punto, reloj, sombrero, suma, SUELO,
  type Brazo, type Cara, type Figura2, type Linea, type P, type Pelo, type Pieza, type Rig, type Seg, type Sombrero, type TipoMano,
  type Valor, type Vista, cabezaNodos, type OpcionesChullo, type Rasgos,
} from './figura';
import { azar } from '../../../../direction/azar';

export type Tipo2 =
  | 'comerciante' | 'corregidor' | 'funcionario' | 'castelfuerte' | 'cura'
  | 'tributario' | 'muchacho' | 'anciano' | 'muleta' | 'cacique' | 'virrey' | 'juez';

export type Opciones2 = {
  /** la bolsa del comerciante o la talega del funcionario. `abre`: 0 cerrada → 1 abierta con monedas; 'modo' = la sigue al rig */
  bolsa?: { abre?: number | 'modo'; lleno?: number; brillo?: boolean };
  /** tributario: monedas en el cuenco de las manos */
  monedas?: number;
  /** de cuerpo entero, sobre el suelo */
  entero?: boolean;
  /** el cura sostiene el breviario */
  libro?: boolean;
  /* ── 3.ª vuelta (todas opcionales; sin ellas, la figura de antes) ── */
  /** el chullo: vista cercana con rombos (`cerca`), motivo de la franja, largo de trenzas, alto de la copa */
  chullo?: OpcionesChullo;
  /** rasgos de la persona: ancho de la cabeza y de la quijada, nariz, ojos, boca y edad aparente (18–55) */
  rostro?: Rasgos & { ancho?: number; quijada?: number };
  /** dónde va la chuspa del tributario: en la cadera con su tira (por defecto) o colgada de la mano de adelante */
  chuspa?: 'cadera' | 'mano';
  /** la yacolla: con dos listas finas (por defecto) o con una franja ancha en el borde */
  yacolla?: 'listas' | 'franja';
  /** mechones de pelo negro que asoman bajo el chullo */
  peloBajo?: boolean;
  /** ronda 7 (Karma, 2026-12-17: «criollos ricos, jueces, virreyes, hay que mejorar el atuendo»): las señas de rango y oficio.
   *  Comerciante → criollo rico (chambergo con pluma, galón y cadena de oro, espada de caballero); castelfuerte → bastón de mando y
   *  galón de oro; juez → anteojos. Solo la pone la parte 2 (`pulido`); sin ella, la figura aprobada de V4e y de la parte 1 */
  atuendo?: boolean;
};

type Cuello = 'golilla' | 'corbatin' | 'alzacuello' | 'ninguno';
type Conf = {
  cuerpo: Valor; ancho: number; manga: Valor; desnudo: boolean;
  pelo: Pelo; sombrero: Sombrero; cuello: Cuello;
  botones: 'centro' | 'pocos' | 'sotana' | 'casaca' | 'ninguno';
  capa?: boolean; yacolla?: boolean; chuspa?: boolean; tocapu?: boolean; bigote?: boolean; arrugas?: boolean;
  /** de cuerpo entero: dónde termina la ropa, valor de las piernas y calzado */
  hem: number; vuelo: number; pierna: Valor; pie: 'zapato' | 'ojota' | 'bota';
  vista: Vista;
};

/**
 * Vestuario de cada uno. Por qué cada rasgo y su certeza: README § Rasgos de época. Valor de la masa: el poder en tinta
 * (corregidor, con capa, la masa más ancha), el comerciante en LUZ (paga, no manda), los andinos en luz (la yacolla también, con listas en tinta).
 */
export const CONF: Record<Tipo2, Conf> = {
  comerciante: { cuerpo: 'luz', ancho: 1, manga: 'luz', desnudo: false, pelo: 'melena', sombrero: 'copa', cuello: 'golilla', botones: 'centro', hem: 360, vuelo: 6, pierna: 'tinta', pie: 'zapato', vista: 'tres' },
  corregidor: { cuerpo: 'tinta', ancho: 0.98, manga: 'tinta', desnudo: false, pelo: 'melena', sombrero: 'alaAncha', cuello: 'golilla', botones: 'pocos', capa: true, bigote: true, hem: 520, vuelo: 10, pierna: 'tinta', pie: 'zapato', vista: 'tres' },
  funcionario: { cuerpo: 'tinta', ancho: 0.86, manga: 'tinta', desnudo: false, pelo: 'corto', sombrero: 'chambergo', cuello: 'golilla', botones: 'pocos', hem: 350, vuelo: 4, pierna: 'luz', pie: 'zapato', vista: 'tres' },
  castelfuerte: { cuerpo: 'tinta', ancho: 1, manga: 'tinta', desnudo: false, pelo: 'peluca', sombrero: 'tricornio', cuello: 'corbatin', botones: 'casaca', hem: 440, vuelo: 18, pierna: 'luz', pie: 'bota', vista: 'tres' },
  cura: { cuerpo: 'tinta', ancho: 0.96, manga: 'tinta', desnudo: false, pelo: 'liso', sombrero: 'bonete', cuello: 'alzacuello', botones: 'sotana', hem: 566, vuelo: 14, pierna: 'tinta', pie: 'zapato', vista: 'tres' },
  tributario: { cuerpo: 'luz', ancho: 0.96, manga: 'luz', desnudo: true, pelo: 'ninguno', sombrero: 'chullo', cuello: 'ninguno', botones: 'ninguno', yacolla: true, chuspa: true, hem: 410, vuelo: 8, pierna: 'luz', pie: 'ojota', vista: 'tres' },
  muchacho: { cuerpo: 'luz', ancho: 0.9, manga: 'luz', desnudo: true, pelo: 'corto', sombrero: 'ninguno', cuello: 'ninguno', botones: 'ninguno', hem: 410, vuelo: 6, pierna: 'luz', pie: 'ojota', vista: 'frente' },
  anciano: { cuerpo: 'luz', ancho: 0.94, manga: 'luz', desnudo: true, pelo: 'canas', sombrero: 'ninguno', cuello: 'ninguno', botones: 'ninguno', yacolla: true, arrugas: true, hem: 410, vuelo: 8, pierna: 'luz', pie: 'ojota', vista: 'frente' },
  muleta: { cuerpo: 'luz', ancho: 0.96, manga: 'luz', desnudo: true, pelo: 'ninguno', sombrero: 'chullo', cuello: 'ninguno', botones: 'ninguno', yacolla: true, hem: 410, vuelo: 8, pierna: 'luz', pie: 'ojota', vista: 'frente' },
  cacique: { cuerpo: 'unku', ancho: 0.98, manga: 'luz', desnudo: true, pelo: 'corto', sombrero: 'ninguno', cuello: 'ninguno', botones: 'ninguno', tocapu: true, hem: 410, vuelo: 8, pierna: 'luz', pie: 'ojota', vista: 'frente' },
  /** sh03 V4e (2026-12-13): EL virrey en general (no Cañete, que no gobernó; no Castelfuerte, que es de 1720). En tinta (manda y
   *  cobra), con peluca larga y golilla de fines del XVII y la cabeza descubierta (el sombrero es del corregidor), sin capa ni vara:
   *  las manos quedan libres para repartir y recibir. Convención de retrato de autoridad, sin un retrato que copiar [VERIFICAR] */
  virrey: { cuerpo: 'tinta', ancho: 1.04, manga: 'tinta', desnudo: false, pelo: 'peluca', sombrero: 'ninguno', cuello: 'golilla', botones: 'pocos', bigote: true, hem: 520, vuelo: 10, pierna: 'tinta', pie: 'zapato', vista: 'tres' },
  /** ronda 7: el juez del juicio de residencia (un oidor de la Audiencia). La GARNACHA que la cédula de 1581 mandó llevar a oidores,
   *  alcaldes y fiscales: ropa talar negra, abierta adelante, con mangas anchas (certeza alta); golilla (alta, la del traje de
   *  golilla de fines del XVII); canas y arrugas (decisión: mayor que el corregidor); anteojos con `atuendo` (decisión, certeza media) */
  juez: { cuerpo: 'tinta', ancho: 1.1, manga: 'tinta', desnudo: false, pelo: 'canas', sombrero: 'ninguno', cuello: 'golilla', botones: 'ninguno', arrugas: true, bigote: true, hem: 566, vuelo: 18, pierna: 'tinta', pie: 'zapato', vista: 'tres' },
};

/* ───────────────────────── objetos en la mano ───────────────────────── */

const num = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpP = (a: P, b: P, k: number): P => [num(a[0], b[0], k), num(a[1], b[1], k)];
const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };

/** Nodos de la bolsa, con el ORIGEN EN EL FONDO. Misma cantidad y orden en cerrada y abierta: se mezclan sin saltar. */
const BOLSA_CERRADA: P[] = [[-9, -134], [-3, -138], [3, -138], [9, -134], [12, -112], [38, -84], [56, -46], [52, -12], [24, 2], [-20, 2], [-52, -12], [-58, -48], [-40, -84], [-12, -112]];
const BOLSA_ABIERTA: P[] = [[-32, -140], [-10, -132], [10, -132], [32, -140], [22, -104], [48, -76], [64, -34], [56, -6], [20, 4], [-20, 4], [-56, -6], [-64, -34], [-48, -76], [-22, -104]];

/**
 * Bolsa de monedas. `abre` 0 → 1: el cuello se abre y las monedas suben (el brillo, solo abierta del todo). `lleno` 1 → 0: se
 * desinfla (después de pagar). `o` = el fondo de la bolsa.
 */
export const bolsaPiezas = (o: P, abre: number, lleno = 1, brillo = false, nombre = 'bolsa'): { atras: Pieza[]; cuerpo: Pieza[]; lineas: Linea[] } => {
  const ky = 0.6 + 0.4 * lleno, kx = 1 + 0.1 * (1 - lleno);
  const R = (ps: P[]): P[] => ps.map(([x, y]) => suma(o, [x * kx, y * ky]));
  const nodos = BOLSA_CERRADA.map((p, i) => lerpP(p, BOLSA_ABIERTA[i], abre));
  const yc = num(-116, -106, abre), w = num(13, 23, abre);
  const s = sm((abre - 0.45) / 0.55);
  const mon: P[] = [[-20, -150], [4, -160], [24, -146]];
  const atras: Pieza[] = s > 0.01 ? mon.map((m, i) => {
    const c = suma(o, [m[0] * s, (-132 + (m[1] + 132) * s) * ky]);
    return { nombre: `${nombre}-moneda${i}`, valor: 'plata' as Valor, formas: [conExtremos(elipse(c, 15 * s, 15 * s))], lineas: [{ segs: conExtremos(elipse(c, 8 * s, 8 * s)), cerrado: true, ancho: 0.7 }] };
  }) : [];
  const arrugas = lleno < 0.6 ? [linea(R([[-30, -40], [-10, -30], [12, -42]]), { ancho: 0.7 }), linea(R([[-20, -70], [4, -62]]), { ancho: 0.7 })] : [];
  const cuerpo: Pieza[] = [
    { nombre, valor: 'tela', formas: [forma(R(nodos))],
      lineas: [linea(R([[-10, -78], [-20, -48], [-16, -18]]), { ancho: 0.7 }), linea(R([[22, -72], [30, -40]]), { ancho: 0.7 }), ...arrugas] },
    { nombre: `${nombre}-cordon`, valor: 'tinta', formas: [forma(R([[-w - 2, yc - 4], [0, yc - 1], [w + 2, yc - 4], [w + 3, yc + 6], [0, yc + 9], [-w - 3, yc + 6]]))] },
  ];
  const lineas: Linea[] = [];
  if (brillo && abre > 0.95) {
    const c = suma(o, [2, -156 * ky]);
    [-135, -95, -55].forEach((g) => lineas.push(linea([pol(c, 34, g), pol(c, 54, g)], { ancho: 1.1 })));
    [-165, -20].forEach((g) => lineas.push(linea([pol(c, 40, g), pol(c, 50, g)], { ancho: 1.1 })));
  }
  return { atras, cuerpo, lineas };
};

/** Palo con pomo (vara de justicia, vara de mando, la vara corta del funcionario) que pasa por el puño `F`. */
const palo = (nombre: string, F: P, arriba: number, abajo: number, giro: number, pomo: number, r = 6.5): { piezas: Pieza[]; punta: P; tope: P } => {
  const a = girar(suma(F, [0, -arriba]), F, giro), b = girar(suma(F, [0, abajo]), F, giro);
  const tope = girar(suma(F, [0, -arriba - pomo * 0.9]), F, giro);
  return {
    piezas: [
      { nombre, valor: 'cuero', formas: [cap(a, r, b, r)], halo: true },
      { nombre: `${nombre}-pomo`, valor: 'plata', formas: [conExtremos(elipse(tope, pomo, pomo * 1.1, giro))],
        lineas: [linea([girar(suma(a, [-pomo * 0.9, 12 - pomo * 0.9]), a, giro), girar(suma(a, [pomo * 0.9, 12 - pomo * 0.9]), a, giro)], { ancho: 0.8 })] },
    ],
    punta: b, tope,
  };
};

/** Monedas apiladas en el cuenco (de canto: elipses). */
const pila = (base: P, n: number): Pieza[] => Array.from({ length: n }, (_, i) => ({
  nombre: `pila${i}`, valor: 'plata' as Valor, formas: [conExtremos(elipse(suma(base, [i % 2 ? 3 : -2, -i * 11]), 27, 9))],
}));

/* ───────────────────────── cuerpo ───────────────────────── */

/** Tronco con la ropa. `hem` > 600: medio cuerpo (la ropa sigue y la corta el cuadro). */
const torso = (ancho: number, h: number, hem = 900, vuelo = 0): Seg[] => {
  const x = (v: number) => v * ancho;
  const izq: (P | ReturnType<typeof esq>)[] = hem > 600
    ? [[x(-100), 110], [x(-88), 250], [x(-94), 380], [x(-98), 600], esq([x(-100), 900])]
    : [[x(-100), 110], [x(-88), 250], [x(-90) - vuelo * 0.4, (250 + hem) / 2 + 20], esq([x(-94) - vuelo, hem])];
  const espejo = (n: P | ReturnType<typeof esq>) => (Array.isArray(n) ? [-n[0], n[1]] as P : esq([-n.p[0], n.p[1]]));
  return forma([[x(-24), -6], [x(-66), 10 + h], [x(-94), 30 + h], ...izq, ...[...izq].reverse().map(espejo), [x(94), 30 + h], [x(66), 10 + h], [x(24), -6], [0, -8]]);
};

/** Piernas y pies (cuerpo entero, vista de frente o tres cuartos). `rodilla` levanta la pierna izquierda (I). */
const piernas = (c: Conf, rodilla: number): Pieza[] => {
  const out: Pieza[] = [];
  ([-1, 1] as const).forEach((s) => {
    const k = s < 0 ? rodilla : 0;
    const H: P = [s * 36, CADERA], K: P = lerpP([s * 34, 446], [s * 30, 420], k), A: P = lerpP([s * 31, SUELO - 28], [s * 20, SUELO - 96], k);
    out.push({ nombre: `pierna${s}`, valor: c.pierna, formas: [cap(H, 24, K, 19), cap(K, 19, A, 14)] });
    const pz: P = suma(A, [s * 8, 18]);
    if (c.pie === 'ojota') {
      out.push({ nombre: `pie${s}`, valor: 'luz', formas: [forma([suma(A, [-14, 2]), suma(A, [14, 2]), suma(pz, [s * 14 + 6, 2]), suma(pz, [0, 9]), suma(pz, [-s * 14 - 6, 4])])],
        lineas: [linea([suma(A, [-12, 10]), suma(pz, [0, -3]), suma(A, [12, 10])], { ancho: 0.9 })] });
      out.push({ nombre: `suela${s}`, valor: 'tinta', formas: [forma([suma(pz, [-22, 6]), suma(pz, [24, 6]), suma(pz, [22, 13]), suma(pz, [-20, 13])])] });
    } else {
      const alto = c.pie === 'bota' ? 46 : 0;
      out.push({ nombre: `pie${s}`, valor: 'tinta', formas: [forma([suma(A, [-15, -alto]), suma(A, [15, -alto]), suma(A, [16, 4]), suma(pz, [s * 16 + 6, 6]), suma(pz, [0, 13]), suma(pz, [-s * 16 - 4, 8])])] });
    }
  });
  return out;
};

/* ───────────────────────── la figura ───────────────────────── */

/**
 * Arma la figura con su pose. Orden de pintura = orden de la lista: piernas → pelo de atrás y orejera lejana → cuello → ropa →
 * brazo de atrás → manta y chuspa → cuello de la ropa → orejas, cabeza, cara, pelo, sombrero → brazos y manos de adelante →
 * objetos (el pulgar siempre encima del objeto que sostiene).
 */
export const figura2 = (tipo: Tipo2, r: Rig, o: Opciones2 = {}): Figura2 => {
  const c = CONF[tipo];
  const entero = !!o.entero;
  const vista: Vista = r.vista ?? c.vista;
  const piezas: Pieza[] = [];
  const anclas: Record<string, P> = {};
  const hy = r.hombros;
  const SD: P = [86, 22 + hy], SI: P = [-86, 22 + hy];
  const H0 = CENTRO_CABEZA[vista];
  const giroCab = (p: P): P => girar(suma(p, [0, r.baja]), [0, -26], r.cabeza);
  const enCab = (ps: Pieza[]): Pieza[] => mapaPiezas(ps, giroCab);
  const bD = brazoFK(SD, r.D), bI = brazoFK(SI, r.I);
  const d = c.desnudo;
  const hem = entero ? c.hem : 900;

  const brazo = (lado: 'D' | 'I', b: ReturnType<typeof brazoFK>, partes: 'todo' | 'arriba' | 'abajo' = 'todo'): Pieza[] => {
    const v: Valor = d ? 'luz' : c.manga;
    const out: Pieza[] = [];
    const formas: Seg[][] = [];
    if (partes !== 'abajo') formas.push(cap(b.S, d ? 21 : 27, b.E, d ? 18 : 23));
    if (partes !== 'arriba') formas.push(cap(b.E, d ? 18 : 23, b.W, d ? 14 : 18));
    if (tipo === 'juez' && partes !== 'arriba') {
      // la manga ancha de la garnacha: se abre en campana hacia la muñeca y cuelga un poco; filete de luz en la boca
      const dir = ang(b.E, b.W);
      const boca = pol(b.W, -14, dir);
      formas.push(forma([pol(b.E, 24, dir + 90), pol(boca, 40, dir + 90), suma(pol(boca, 40, dir - 90), [0, 26]), pol(b.E, 24, dir - 90)]));
      out.push({ nombre: `brazo${lado}-${partes}`, valor: v, formas,
        lineas: [linea([pol(boca, 36, dir + 90), suma(pol(boca, 36, dir - 90), [0, 22])], { color: 'luz', ancho: 1.1 })] });
    } else out.push({ nombre: `brazo${lado}-${partes}`, valor: v, formas });
    if (!d && partes !== 'arriba') {
      // puño de la camisa: separa la manga de la mano (claro sobre manga oscura, tinta sobre manga clara)
      const dir = ang(b.E, b.W);
      const ancho = c.botones === 'casaca' ? 1.35 : 1; // la vuelta grande de la casaca
      out.push({ nombre: `puño${lado}`, valor: c.manga === 'tinta' ? 'luz' : 'tinta', formas: [cap(pol(b.W, -10 * ancho, dir), 19 * ancho, pol(b.W, 4, dir), 17 * ancho)] });
    }
    return out;
  };
  /** La mano: sin el pulgar y el pulgar aparte. Durante el cruce, las dos manos, cada una con su opacidad. */
  const manoDe = (lado: 'D' | 'I', b: ReturnType<typeof brazoFK>, br: Brazo): { sin: Pieza[]; pulgar: Pieza[] } => {
    const dir = ang(b.E, b.W);
    const off = d ? 0 : 6;
    anclas[`mano${lado}`] = pol(b.W, 30, dir + br.mano);
    anclas[`palma${lado}`] = pol(b.W, off + 22, dir + br.mano);
    anclas[`puño${lado}`] = pol(b.W, off + 24, dir + br.mano);
    const una = (t: TipoMano, op?: number) => {
      const ps = mano(`mano${lado}${op !== undefined ? t : ''}`, pol(b.W, off, dir), dir + br.mano, lado === 'D' ? -1 : 1, t).map((p) => (op !== undefined ? { ...p, opacidad: op } : p));
      return { sin: ps.slice(0, -1), pulgar: ps.slice(-1) };
    };
    if (br.tipo2 && br.cruce !== undefined) {
      const a = una(br.tipo, 1 - br.cruce), z = una(br.tipo2, br.cruce);
      return { sin: [...a.sin, ...z.sin], pulgar: [...a.pulgar, ...z.pulgar] };
    }
    return una(br.tipo);
  };
  const todo = (m: { sin: Pieza[]; pulgar: Pieza[] }) => [...m.sin, ...m.pulgar];

  // ── piernas (detrás de todo)
  const piernasP = entero ? piernas(c, r.rodilla ?? 0) : [];
  const cuerpo: Pieza[] = [];

  // ── pelo de atrás, orejera lejana del chullo
  const pel = pelo(H0, c.pelo, vista);
  const chu = c.sombrero === 'chullo' ? chullo(H0, vista, r.vaiven ?? 0, o.chullo) : null;
  if (pel.atras.length) cuerpo.push(...enCab([{ nombre: 'pelo-atras', valor: pel.valor, formas: [pel.atras] }]));
  if (chu) cuerpo.push(...enCab(chu.atras));
  cuerpo.push({ nombre: 'cuello', valor: 'luz', formas: [cap([2, -44], 20, [0, 2], 21)] });

  // ── la ropa
  const ropa: Pieza = { nombre: 'ropa', valor: c.cuerpo, formas: [torso(c.ancho, hy, hem, c.vuelo)], lineas: [] };
  const bot: Valor = c.cuerpo === 'tinta' ? 'luz' : 'tinta';
  const yMax = Math.min(hem - 20, 880);
  if (c.botones === 'centro') {
    ropa.lineas!.push(...[46, 92, 138, 184, 230, 276, 322].filter((y) => y < yMax).map((y) => punto([6, y], 4.2, bot)), linea([[-2, 20], [0, 200], [-2, Math.min(hem, 880)]], { color: bot, ancho: 0.8 }));
  } else if (c.botones === 'pocos') {
    ropa.lineas!.push(...[60, 104, 148, 192].map((y) => punto([4, y], 4, bot)));
  } else if (c.botones === 'sotana') {
    ropa.lineas!.push(...Array.from({ length: 16 }, (_, i) => 34 + i * 22).filter((y) => y < yMax).map((y) => punto([3, y], 3, bot)), linea([[3, 10], [3, Math.min(hem, 880)]], { color: bot, ancho: 0.6 }));
  } else if (c.botones === 'casaca') {
    // casaca abierta: la chupa (chaleco) claro en el centro con su botonadura; los delanteros de la casaca en tinta
    ropa.lineas!.push(linea([[-30, 8], [-34, 160], [-40, Math.min(hem, 880)]], { color: 'luz', ancho: 0.8 }), linea([[30, 8], [34, 160], [40, Math.min(hem, 880)]], { color: 'luz', ancho: 0.8 }));
  }
  if (c.tocapu) {
    // tocapu: una banda de cuadros con diseños distintos a la altura de la cintura (rango; Guaman Poma)
    const y0 = 214, y1 = 252, n = 6, x0 = -86 * c.ancho, w = (172 * c.ancho) / n;
    // ronda 9: la banda es tela clara propia (sobre el unku de añil los diseños en tinta no se leerían); sin la bandera, luz sobre luz
    ropa.lineas!.push({ segs: forma([esq([x0, y0]), esq([-x0, y0]), esq([-x0, y1]), esq([x0, y1])]), cerrado: true, lleno: 'luz', ancho: 0 });
    ropa.lineas!.push(linea([[x0, y0], [-x0, y0]], { color: 'tinta', ancho: 0.9 }), linea([[x0, y1], [-x0, y1]], { color: 'tinta', ancho: 0.9 }));
    for (let i = 0; i < n; i++) {
      const cx = x0 + w * (i + 0.5), cy = (y0 + y1) / 2;
      if (i > 0) ropa.lineas!.push(linea([[x0 + w * i, y0], [x0 + w * i, y1]], { color: 'tinta', ancho: 0.9 }));
      const m = i % 3;
      if (m === 0) ropa.lineas!.push({ segs: forma([esq([cx - 8, cy - 9]), esq([cx + 8, cy - 9]), esq([cx + 8, cy + 9]), esq([cx - 8, cy + 9])]), cerrado: true, lleno: 'tinta', ancho: 0 }, punto([cx, cy], 3.5, 'luz'));
      else if (m === 1) ropa.lineas!.push({ segs: forma([esq([cx, cy - 12]), esq([cx + 10, cy]), esq([cx, cy + 12]), esq([cx - 10, cy])]), cerrado: true, lleno: 'tinta', ancho: 0 });
      else ropa.lineas!.push({ segs: forma([esq([cx - 9, cy - 10]), esq([cx + 9, cy - 10]), esq([cx + 9, cy - 3]), esq([cx - 2, cy - 3]), esq([cx - 2, cy + 10]), esq([cx - 9, cy + 10])]), cerrado: true, lleno: 'tinta', ancho: 0 });
    }
  }
  if (tipo === 'castelfuerte') {
    // la chupa (chaleco largo) clara entre los delanteros abiertos de la casaca, con su botonadura
    ropa.lineas!.push({ segs: forma([esq([-26, 6]), esq([26, 6]), [30, 160], esq([34, Math.min(hem, 880) - 2]), esq([-34, Math.min(hem, 880) - 2]), [-30, 160]]), cerrado: true, lleno: 'luz', ancho: 0 });
    ropa.lineas!.push(...[40, 76, 112, 148, 184, 220].map((y) => punto([0, y], 3.6, 'tinta')));
  }
  const at = !!o.atuendo;
  if (tipo === 'juez') {
    // la garnacha abierta adelante: los dos delanteros se leen por un filete de luz; debajo, la sotanilla del mismo negro
    ropa.lineas!.push(linea([[-26, 8], [-30, 160], [-36, Math.min(hem, 880)]], { color: 'luz', ancho: 0.9 }), linea([[26, 8], [30, 160], [36, Math.min(hem, 880)]], { color: 'luz', ancho: 0.9 }));
  }
  if (at && tipo === 'castelfuerte') {
    // galón de oro en los delanteros de la casaca (el filete de luz pasa a ser galón)
    ropa.lineas!.push(linea([[-30, 8], [-34, 160], [-40, Math.min(hem, 880)]], { color: 'oro', ancho: 2.6 }), linea([[30, 8], [34, 160], [40, Math.min(hem, 880)]], { color: 'oro', ancho: 2.6 }));
  }
  if (at && tipo === 'comerciante') {
    // ropilla corta de caballero: galón de oro en el ruedo y a los lados de la botonadura
    const y = Math.min(hem, 880) - 14;
    ropa.lineas!.push(linea([[-92 * c.ancho - c.vuelo, y], [0, y + 3], [92 * c.ancho + c.vuelo, y]], { color: 'oro', ancho: 3 }));
    ropa.lineas!.push(linea([[-14, 24], [-14, y - 4]], { color: 'oro', ancho: 2.2 }), linea([[24, 24], [24, y - 4]], { color: 'oro', ancho: 2.2 }));
  }
  cuerpo.push(ropa);
  if (at && tipo === 'comerciante') {
    // la espada de caballero al cinto (cadera de atrás): vaina hacia atrás y abajo, guarda de taza y pomo
    const G: P = [-74, 318], fin: P = [-150, 620];
    cuerpo.push({ nombre: 'vaina', valor: 'tinta', formas: [cap(G, 8, fin, 6.5)], halo: true });
    cuerpo.push({ nombre: 'contera', valor: 'oro', formas: [cap(lerpP(G, fin, 0.92), 7.6, fin, 7)] });
    cuerpo.push({ nombre: 'puño-espada', valor: 'tinta', formas: [cap(G, 5, [-58, 262], 5)], halo: true });
    cuerpo.push({ nombre: 'guarda', valor: 'oro', formas: [conExtremos(elipse([-72, 312], 20, 11, -20)), cap([-96, 300], 4.5, [-48, 324], 4.5)] });
    cuerpo.push({ nombre: 'pomo-espada', valor: 'oro', formas: [conExtremos(circulo([-57, 258], 8))] });
  }
  if (c.capa) {
    // capa: masa sobre los hombros que cae a los lados; borde abierto en luz. Más angosta que en la prueba (±112, antes ±130)
    const ch = entero ? hem + 6 : 900;
    cuerpo.push({
      nombre: 'capa', valor: 'tinta',
      formas: [forma([[-30, -4], [-76, 6 + hy], [-108, 36 + hy], [-114, 150], [-116, ch], esq([-50, ch]), [-50, 300], [-38, 120], [-18, 30],
        [18, 30], [38, 120], [52, 300], esq([52, ch]), [116, ch], [112, 150], [108, 36 + hy], [76, 6 + hy], [30, -4]])],
      lineas: [
        linea([[-22, 34], [-40, 124], [-52, 300], [-48, ch]], { color: 'luz', ancho: 0.8 }),
        linea([[22, 34], [42, 124], [56, 300], [54, ch]], { color: 'luz', ancho: 0.8 }),
      ],
    });
  }
  if (c.desnudo && !c.yacolla) {
    // sin manta: la abertura del cuello del unku
    ropa.lineas!.push(linea([[2, -2], [2, 34]], { ancho: 0.9 }));
  }

  // ── brazos de atrás
  const atrasLado: 'I' | null = tipo === 'comerciante' || tipo === 'castelfuerte' || tipo === 'funcionario' ? 'I' : null;
  if (c.yacolla) cuerpo.push(...brazo('I', bI, 'arriba'), ...brazo('D', bD, 'arriba'));
  else if (atrasLado) cuerpo.push(...brazo('I', bI));

  /** la chuspa listada con flecos (Guaman Poma), con la boca en `ch` */
  const chuspaP = (ch: P, vacia: boolean, k = 1): Pieza => {
    const R = (ps: P[]) => ps.map(([x, y]) => suma(ch, [x * k, y * k]));
    return {
      nombre: 'chuspa', valor: 'tejido',
      formas: [forma(R(vacia ? [[-30, -6], [30, -6], [28, 52], [-28, 52]] : [[-32, -6], [32, -6], [36, 50], [0, 62], [-36, 50]]).map((p, i) => (i < 2 ? esq(p) : p)))],
      lineas: [10, 22, 34].map((y) => linea(R([[-32, y], [32, y]]), { ancho: 1.3 })),
    };
  };
  const chuspaMano = c.chuspa && o.chuspa === 'mano';
  if (c.chuspa && !chuspaMano) {
    // tira de la chuspa: del hombro de atrás a la cadera de adelante
    cuerpo.push({ nombre: 'tira', valor: 'tinta', formas: [cap([-58, 24 + hy], 5, [64, 316], 5)] });
    cuerpo.push(chuspaP([64, 336], (o.monedas ?? 0) === 0 && r.hombros < -4));
  }
  if (c.yacolla) {
    // yacolla: manta sobre los hombros anudada ALTA en el pecho; debajo del nudo se ve el unku (antes se comía el pecho)
    const nudo: P = [20, 34];
    cuerpo.push({
      // en LUZ (Gerson: la masa negra es solo del corregidor); la manta se lee por su contorno y dos listas en tinta
      nombre: 'yacolla', valor: 'luz',
      lineas: o.yacolla === 'franja'
        // franja ancha de tinta a lo largo del borde y una lista fina adentro: otra manta, no la misma con otro nudo
        ? [linea([[-119, 92], [-110, 116], [-58, 74], [-24, 46]], { ancho: 2.6 }), linea([[119, 88], [110, 112], [66, 70], [36, 46]], { ancho: 2.6 }),
          linea([[-116, 70], [-100, 96], [-60, 62]], { ancho: 0.7 }), linea([[116, 66], [100, 92], [64, 58]], { ancho: 0.7 })]
        : [linea([[-117, 104], [-108, 124], [-54, 80]], { ancho: 0.9 }), linea([[117, 100], [108, 120], [64, 76]], { ancho: 0.9 })],
      formas: [forma([[-26, -6], [-74, -2 + hy], [-112, 20 + hy], [-124, 62 + hy], [-122, 116], esq([-112, 138]), [-48, 84], esq(nudo), [62, 80], esq([112, 130]), [122, 108], [124, 62 + hy], [112, 20 + hy], [74, -2 + hy], [26, -6]])],
    });
    cuerpo.push({ nombre: 'nudo', valor: 'tinta', formas: [forma([suma(nudo, [-11, -9]), suma(nudo, [11, -11]), suma(nudo, [13, 9]), suma(nudo, [-9, 11])])], lineas: [linea([suma(nudo, [-6, 2]), suma(nudo, [6, -2])], { color: 'luz', ancho: 0.7 })] });
    cuerpo.push({ nombre: 'puntas', valor: 'tinta', formas: [forma([suma(nudo, [-6, 8]), suma(nudo, [5, 8]), suma(nudo, [1, 34]), esq(suma(nudo, [-8, 30]))]), forma([suma(nudo, [6, 6]), suma(nudo, [15, 6]), esq(suma(nudo, [22, 28])), suma(nudo, [11, 30])])] });
  }

  // ── cuello de la ropa
  if (c.cuello === 'golilla') cuerpo.push({ nombre: 'golilla', valor: 'luz', formas: [forma([[-52, -12], [0, -16], [54, -14], esq([58, 2]), [0, 6], esq([-56, 4])])] });
  else if (c.cuello === 'corbatin') {
    cuerpo.push({ nombre: 'corbatin', valor: 'luz', formas: [forma([[-30, -12], [0, -16], [30, -12], esq([28, 4]), [0, 8], esq([-28, 4])]), forma([[-9, 2], [9, 2], [12, 34], [0, 44], [-12, 34]])],
      lineas: [linea([[-4, 14], [-6, 32]], { ancho: 0.6 }), linea([[5, 14], [6, 32]], { ancho: 0.6 })] });
  } else if (c.cuello === 'alzacuello') cuerpo.push({ nombre: 'alzacuello', valor: 'luz', formas: [forma([[-30, -10], [0, -14], [30, -10], esq([30, 2]), [0, 5], esq([-30, 2])])] });
  if (at && tipo === 'comerciante') {
    // cadena de oro sobre el pecho, de hombro a hombro y alta (que la mano con la bolsa no la tape), con una venera: la riqueza a
    // la vista. Una cuerda de oro con su filete de tinta, no cuentas sueltas (sueltas se leían como botones)
    const cad: P[] = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [-54 + 112 * u, 6 + 62 * (1 - (2 * u - 1) ** 2)] as P; });
    cuerpo.push({ nombre: 'cadena', valor: 'oro', formas: [], lineas: [linea(cad, { color: 'tinta', ancho: 4.4 }), linea(cad, { color: 'oro', ancho: 2.4 })] });
    cuerpo.push({ nombre: 'venera', valor: 'oro', formas: [conExtremos(elipse([2, 84], 13, 15))], lineas: [linea([[2, 74], [2, 94]], { ancho: 0.9 }), linea([[-8, 84], [12, 84]], { ancho: 0.9 })] });
  }

  if (at && tipo === 'cura') {
    // ronda 9 (Karma: «agrandar un poquito la cruz, para que se vea que es de la iglesia católica»): cruz latina en el pecho, colgada
    // de un cordón. La del breviario no se leía a tamaño de celular. Convención de lectura: la pectoral es de obispo; un doctrinero
    // llevaba crucifijo o rosario. Brazo largo abajo (latina, no griega) para que no se confunda con un signo más.
    const C: P = [3, 112];
    const cruz = (k: number, s: number) => forma([
      esq(suma(C, [-k, -40])), esq(suma(C, [k, -40])), esq(suma(C, [k, -20])), esq(suma(C, [s, -20])), esq(suma(C, [s, -20 + 2 * k])), esq(suma(C, [k, -20 + 2 * k])),
      esq(suma(C, [k, 50])), esq(suma(C, [-k, 50])), esq(suma(C, [-k, -20 + 2 * k])), esq(suma(C, [-s, -20 + 2 * k])), esq(suma(C, [-s, -20])), esq(suma(C, [-k, -20]))]);
    cuerpo.push({ nombre: 'cordon-cruz', valor: 'luz', formas: [], lineas: [linea([[-24, 2], [-10, 40], suma(C, [0, -40])], { color: 'luz', ancho: 1 }), linea([[28, 2], [16, 40], suma(C, [0, -40])], { color: 'luz', ancho: 1 })] });
    cuerpo.push({ nombre: 'cruz', valor: 'luz', formas: [cruz(7, 27)] });
  }

  // ── cabeza
  const cabeza: Pieza[] = [];
  const descubierta = c.sombrero === 'ninguno' || c.sombrero === 'bonete';
  if (descubierta && !orejaEncima(vista)) cabeza.push(...orejas(H0, vista));
  cabeza.push({ nombre: 'cabeza', valor: 'luz', formas: [forma(cabezaNodos(vista, H0, o.rostro?.ancho ?? 1, o.rostro?.quijada ?? 1))] });
  if (descubierta && orejaEncima(vista) && c.pelo !== 'melena' && c.pelo !== 'peluca') cabeza.push(...orejas(H0, vista));
  cabeza.push({ nombre: 'cara', valor: 'luz', formas: [], lineas: cara(H0, r.cara, vista, c.arrugas, { ...o.rostro, frente: o.rostro?.frente ?? c.sombrero !== 'chullo' }) });
  if (pel.adelante.length) cabeza.push({ nombre: 'pelo-adelante', valor: pel.valor, formas: [pel.adelante], lineas: pel.lineas });
  if (c.bigote) {
    // bigote y perilla: convención de retrato de autoridad del XVII (sin fuente de este corregidor: neutro)
    const F: P = suma(H0, [14, 6]);
    cabeza.push({ nombre: 'bigote', valor: 'tinta', formas: [], lineas: [
      linea([suma(F, [-16, 22]), suma(F, [-6, 23]), suma(F, [2, 21])], { ancho: 1.3 }),
      linea([suma(F, [8, 21]), suma(F, [14, 22]), suma(F, [20, 18])], { ancho: 1.3 }),
    ] });
    cabeza.push({ nombre: 'perilla', valor: 'tinta', formas: [forma([suma(F, [-1, 42]), suma(F, [7, 42]), suma(F, [5, 53]), suma(F, [2, 54])])] });
  }
  if (chu && o.peloBajo) {
    // mechones negros bajo el borde del chullo (a la altura de la sien): una masa de tinta que el borde tapa por arriba
    const R = desde(H0);
    const mech: P[][] = vista === 'frente'
      ? [[[-44, -26], [-20, -30], [-24, -18], [-32, -14], [-40, -2]], [[44, -26], [20, -30], [24, -18], [32, -14], [40, -2]]]
      : vista === 'perfil' ? [[[2, -26], [30, -30], [24, -20], [10, -16], [4, -6]]]
        : [[[-12, -26], [16, -32], [12, -22], [0, -16], [-10, -8]], [[30, -32], [52, -28], [44, -18], [34, -20]]];
    cabeza.push({ nombre: 'pelo-bajo', valor: 'tinta', formas: mech.map((m) => forma(R(m))) });
  }
  if (at && tipo === 'juez') {
    // anteojos de aros redondos sobre los ojos (cara: ojos en F + [-18, -4] y F + [16, -4])
    const F: P = suma(H0, [14, 6]);
    cabeza.push({ nombre: 'anteojos', valor: 'luz', formas: [], lineas: [
      { segs: conExtremos(circulo(suma(F, [-18, -3]), 12)), cerrado: true, ancho: 1.2 },
      { segs: conExtremos(circulo(suma(F, [17, -3]), 12)), cerrado: true, ancho: 1.2 },
      linea([suma(F, [-6, -5]), suma(F, [-1, -8]), suma(F, [5, -5])], { ancho: 1.1 }),
      linea([suma(F, [-30, -5]), suma(F, [-44, -10])], { ancho: 1.1 }),
    ] });
  }
  const somb: Sombrero = at && tipo === 'comerciante' ? 'chambergo' : c.sombrero;
  if (chu) cabeza.push(...chu.adelante);
  else cabeza.push(...sombrero(H0, somb, vista));
  if (at && tipo === 'comerciante') {
    // la pluma del chambergo, que cae hacia atrás: el sombrero de caballero, no la copa alta del comerciante
    const R = desde(H0);
    cabeza.push({ nombre: 'pluma', valor: 'luz', formas: [forma(R([[34, -74], [10, -98], [-30, -110], [-70, -100], [-96, -72], [-92, -54], [-74, -76], [-40, -88], [-4, -82]]))],
      lineas: [linea(R([[30, -76], [-10, -96], [-50, -98], [-86, -66]]), { ancho: 0.9 }), linea(R([[-20, -100], [-34, -90]]), { ancho: 0.7 }), linea(R([[-56, -98], [-66, -86]]), { ancho: 0.7 })] });
    cabeza.push({ nombre: 'toquilla', valor: 'oro', formas: [forma(R([[-46, -50], [-44, -60], [48, -62], [50, -50]]))] });
  }
  cuerpo.push(...enCab(cabeza));
  anclas.cabeza = giroCab(H0);

  // ── brazos, manos y objetos de adelante
  const ad: Pieza[] = [];
  if (tipo === 'comerciante') {
    ad.push(...todo(manoDe('I', bI, r.I)));
    ad.push(...brazo('D', bD));
    const m = manoDe('D', bD, r.D);
    if (o.bolsa) {
      // la bolsa viaja entre colgada del puño (rig.bolsa = 0) y apoyada en la palma (1): su fondo se mezcla, no salta
      const t = r.bolsa ?? 0;
      const fondoColgada = suma(anclas.puñoD, [6, 150]);
      const fondoApoyada = suma(anclas.palmaD, [0, -6]);
      const fondo = lerpP(fondoColgada, fondoApoyada, sm(t));
      const abre = o.bolsa.abre === 'modo' || o.bolsa.abre === undefined ? sm((t - 0.3) / 0.7) : o.bolsa.abre;
      const b = bolsaPiezas(fondo, abre, o.bolsa.lleno ?? 1, !!o.bolsa.brillo);
      anclas.bolsa = fondo;
      if (t < 0.5) ad.push(...b.atras, ...b.cuerpo, ...todo(m));
      else ad.push(...m.sin, ...b.atras, ...b.cuerpo, ...m.pulgar);
      if (b.lineas.length) ad.push({ nombre: 'brillo', valor: 'luz', formas: [], lineas: b.lineas });
    } else ad.push(...todo(m));
  } else if (tipo === 'corregidor' || tipo === 'funcionario') {
    // la vara en la mano de atrás (I), delante del cuerpo; la otra mano cobra (o sube la talega, el funcionario)
    const mI = manoDe('I', bI, r.I);
    if (tipo === 'corregidor') ad.push(...brazo('I', bI));
    const F = anclas.puñoI;
    const largoAbajo = entero ? (SUELO - 4 - F[1]) / Math.max(0.5, Math.cos(((r.vara ?? 0) * Math.PI) / 180)) : 1000 - F[1];
    const v = tipo === 'corregidor' ? palo('vara', F, F[1] + 258, largoAbajo, r.vara ?? 0, 16) : palo('vara', F, F[1] + 150, entero ? SUELO - 40 - F[1] : 1000 - F[1], r.vara ?? 0, 11, 5);
    anclas.vara = v.tope; anclas.varaPunta = v.punta;
    ad.push(...mI.sin, ...v.piezas, ...mI.pulgar);
    if (r.D.tipo !== 'oculta') {
      ad.push(...brazo('D', bD));
      const m = manoDe('D', bD, r.D);
      if (tipo === 'funcionario' && o.bolsa) {
        const t = r.bolsa ?? 0;
        const fondo = lerpP(suma(anclas.puñoD, [6, 150]), suma(anclas.palmaD, [0, -6]), sm(t));
        const b = bolsaPiezas(fondo, typeof o.bolsa.abre === 'number' ? o.bolsa.abre : 0, o.bolsa.lleno ?? 1, false, 'talega');
        anclas.bolsa = fondo;
        if (t < 0.5) ad.push(...b.cuerpo, ...todo(m)); else ad.push(...m.sin, ...b.cuerpo, ...m.pulgar);
      } else ad.push(...todo(m));
    }
  } else if (tipo === 'castelfuerte') {
    // la espada al cinto con la mano de atrás apoyada en la empuñadura; la otra, relajada adelante. 3.ª vuelta (Karma: «casi
    // no se ve»): la espada sale del PUÑO (sigue a la mano al animar), con la empuñadura hacia arriba y adelante y la vaina hacia
    // atrás y abajo, que sale de la silueta de la casaca. Tinta sobre tinta → filete de luz (`halo`) en vaina y puño; la
    // guarda (concha y gavilanes), el pomo, la boquilla y la contera en luz.
    const mI = manoDe('I', bI, r.I);
    const F = anclas.puñoI;
    const aI = ang(bI.E, bI.W) + r.I.mano;
    const th = aI - 90; // eje de la empuñadura: perpendicular a los nudillos (como la vara)
    const G = pol(F, -52, th), pomo = pol(F, 32, th), vainaFin = pol(G, 320, th + 180);
    anclas.espada = G; anclas.vaina = vainaFin;
    ad.push({ nombre: 'vaina', valor: 'tinta', formas: [cap(G, 8.5, vainaFin, 7)], halo: true,
      lineas: [linea([pol(G, 40, th + 180 - 3.5), pol(G, 40, th + 180 + 3.5)], { color: 'luz', ancho: 1.4 })] });
    ad.push({ nombre: 'boquilla', valor: 'luz', formas: [cap(pol(G, 16, th + 180), 9.6, pol(G, 30, th + 180), 9.2)] });
    ad.push({ nombre: 'contera', valor: 'luz', formas: [cap(pol(vainaFin, -26, th + 180), 8.2, vainaFin, 7.6)] });
    ad.push({ nombre: 'puño-espada', valor: 'tinta', formas: [cap(G, 5.5, pomo, 5)], halo: true });
    // guarda: gavilanes (la cruz) y la concha, debajo del puño y separada de él: es lo que dice «espada» y no «bastón»
    ad.push({ nombre: 'guarda', valor: 'luz', formas: [cap(pol(G, 30, th + 90), 6, pol(G, 30, th - 90), 6), conExtremos(elipse(pol(G, -3, th), 17, 10, th + 90))] });
    ad.push(...mI.sin);
    ad.push({ nombre: 'pomo-espada', valor: 'luz', formas: [conExtremos(circulo(pomo, 9))] });
    ad.push(...mI.pulgar);
    if (at) {
      // el bastón de mando del virrey (capitán general): corto, oscuro, con puño de oro, en la mano de adelante
      // el antebrazo se dobla hacia adelante a la altura de la cintura: el bastón se sostiene, no cuelga
      const bD2 = brazoFK(SD, { ...r.D, hombro: 84, codo: -34, mano: 0, tipo: 'agarra', escorzo: 0.8 });
      const mD = manoDe('D', bD2, { ...r.D, mano: 0, tipo: 'agarra' });
      const F2 = anclas.puñoD;
      // de punta hacia arriba (como cetro, no colgando como una segunda espada), el puño de oro arriba
      const G2 = 10;
      const arriba = girar(suma(F2, [0, -170]), F2, G2), abajo = girar(suma(F2, [0, 46]), F2, G2);
      ad.push(...brazo('D', bD2), ...mD.sin);
      ad.push({ nombre: 'baston', valor: 'tinta', formas: [cap(arriba, 7, abajo, 6)], halo: true });
      ad.push({ nombre: 'baston-pomo', valor: 'oro', formas: [conExtremos(elipse(girar(suma(F2, [0, -182]), F2, G2), 13, 15, G2))] });
      ad.push({ nombre: 'baston-contera', valor: 'oro', formas: [cap(girar(suma(F2, [0, 30]), F2, G2), 7.4, abajo, 6.6)] });
      ad.push(...mD.pulgar);
      anclas.baston = arriba;
    } else ad.push(...brazo('D', bD), ...todo(manoDe('D', bD, r.D)));
  } else if (tipo === 'cura') {
    ad.push(...brazo('I', bI), ...brazo('D', bD));
    const mI = manoDe('I', bI, r.I), mD = manoDe('D', bD, r.D);
    if (o.libro) {
      // breviario (3.ª vuelta: las manos parecían garras): el libro va ENTRE las dos manos, sujeto por los cantos. Los dedos
      // quedan detrás (la masa de la mano va antes del libro) y los pulgares delante, sobre la tapa. El ancho del libro sale de la
      // distancia entre las muñecas, así lo sostienen siempre. Tapa en tinta con filete de luz (separa del negro de la sotana),
      // el canto de las hojas en luz abajo y a la derecha, la cruz y la cinta de registro en luz.
      const wI = pol(bI.W, 6, ang(bI.E, bI.W)), wD = pol(bD.W, 6, ang(bD.E, bD.W));
      const B = mezcla(wI, wD, 0.5);
      const gB = ang(wI, wD);
      const hw = Math.max(26, Math.hypot(wD[0] - wI[0], wD[1] - wI[1]) / 2 - 40), hh = 46;
      const Q = (x: number, y: number): P => girar(suma(B, [x, y]), B, gB);
      anclas.breviario = B;
      ad.push(...mI.sin, ...mD.sin);
      ad.push({ nombre: 'breviario-hojas', valor: 'luz', formas: [forma([esq(Q(-hw + 4, -hh + 6)), esq(Q(hw + 5, -hh + 6)), esq(Q(hw + 5, hh + 6)), esq(Q(-hw + 4, hh + 6))])],
        lineas: [linea([Q(-hw + 8, hh + 2.5), Q(hw + 2, hh + 2.5)], { ancho: 0.5 }), linea([Q(hw + 2, -hh + 9), Q(hw + 2, hh + 2)], { ancho: 0.5 })] });
      ad.push({ nombre: 'breviario', valor: 'tinta', halo: true, formas: [forma([esq(Q(-hw, -hh)), esq(Q(hw, -hh)), esq(Q(hw, hh)), esq(Q(-hw, hh))])],
        lineas: [linea([Q(0, -hh * 0.55), Q(0, -hh * 0.05)], { color: 'luz', ancho: 1.1 }), linea([Q(-hw * 0.32, -hh * 0.38), Q(hw * 0.32, -hh * 0.38)], { color: 'luz', ancho: 1.1 }),
          linea([Q(-hw + 7, -hh + 7), Q(hw - 7, -hh + 7), Q(hw - 7, hh - 7), Q(-hw + 7, hh - 7), Q(-hw + 7, -hh + 7)].map((p) => p), { color: 'luz', ancho: 0.45 })] });
      ad.push({ nombre: 'breviario-cinta', valor: 'luz', formas: [cap(Q(hw * 0.3, hh - 2), 3, Q(hw * 0.36, hh + 26), 2.6)] });
      ad.push(...mI.pulgar, ...mD.pulgar);
    } else ad.push(...todo(mI), ...todo(mD));
  } else {
    // andinos: tributario, muchacho, anciano, muleta, cacique
    const mI = manoDe('I', bI, r.I), mD = manoDe('D', bD, r.D);
    const parte = c.yacolla ? 'abajo' : 'todo';
    if (o.monedas) {
      // la pila entre las dos palmas; los pulgares por delante (la sostienen, no la muestran)
      const base: P = mezcla(anclas.palmaD, anclas.palmaI, 0.5);
      anclas.monedas = base;
      ad.push(...brazo('I', bI, parte), ...mI.sin, ...brazo('D', bD, parte), ...mD.sin);
      ad.push(...pila(suma(base, [0, 4]), o.monedas), ...mI.pulgar, ...mD.pulgar);
    } else if (tipo === 'cacique') {
      // vara de mando: más corta que la del corregidor, pomo redondo sin corona (plan v3 §2.6)
      const F = anclas.puñoD;
      const v = palo('vara-mando', F, F[1] + 40, entero ? SUELO - 6 - F[1] : 1000 - F[1], 0, 12, 5.5);
      anclas.vara = v.tope;
      ad.push(...brazo('I', bI, parte), ...todo(mI), ...brazo('D', bD, parte), ...mD.sin, ...v.piezas, ...mD.pulgar);
    } else if (tipo === 'anciano') {
      // bastón: del puño al suelo, con el puño curvo arriba
      const F = anclas.puñoI;
      const abajo: P = [F[0] - 4, entero ? SUELO - 4 : 1000];
      ad.push(...brazo('D', bD, parte), ...todo(mD), ...brazo('I', bI, parte), ...mI.sin);
      ad.push({ nombre: 'baston', valor: 'tinta', formas: [cap(suma(F, [0, -14]), 5.5, abajo, 5), cap(suma(F, [0, -14]), 5.5, suma(F, [20, -22]), 5)] });
      anclas.baston = abajo;
      ad.push(...mI.pulgar);
    } else if (tipo === 'muleta') {
      // muleta en T bajo la axila de adelante: travesaño arriba, el palo hasta el suelo y el agarre donde va la mano
      const A: P = [SD[0] + 30, SD[1] + 44];
      const pie: P = [A[0] + 22, entero ? SUELO - 4 : 1000];
      const F = anclas.puñoD;
      ad.push(...brazo('I', bI, parte), ...todo(mI));
      ad.push({ nombre: 'muleta', valor: 'tinta', formas: [cap(A, 5.5, pie, 5), cap(suma(A, [-30, -6]), 8, suma(A, [30, 6]), 8), cap([F[0] - 16, F[1]], 4.5, [F[0] + 16, F[1] + 2], 4.5)] });
      anclas.muleta = pie;
      ad.push(...brazo('D', bD, parte), ...todo(mD));
    } else if (chuspaMano) {
      // la chuspa colgada de la mano de adelante (la lleva para pagar): el cordón sale del puño y la bolsa cuelga debajo
      const F = anclas.puñoD;
      const boca = suma(F, [0, 46]);
      ad.push(...brazo('I', bI, parte), ...todo(mI), ...brazo('D', bD, parte), ...mD.sin);
      ad.push({ nombre: 'chuspa-cordon', valor: 'tinta', formas: [cap(suma(F, [-8, 4]), 3, suma(boca, [-14, -4]), 3), cap(suma(F, [8, 4]), 3, suma(boca, [14, -4]), 3)] });
      ad.push(chuspaP(boca, false, 0.9), ...mD.pulgar);
      anclas.chuspa = boca;
    } else {
      ad.push(...brazo('I', bI, parte), ...todo(mI), ...brazo('D', bD, parte), ...todo(mD));
    }
  }
  cuerpo.push(...ad);

  // ── inclinación del cuerpo sobre la cadera (el anciano): gira todo lo de arriba; las piernas y lo que apoya en el suelo, no
  let arriba = cuerpo;
  if (r.inclina) {
    const pivote: P = [0, CADERA];
    const apoyo = new Set(['baston', 'muleta']);
    arriba = cuerpo.map((pz) => (apoyo.has(pz.nombre) ? pz : mapaPiezas([pz], (p) => girar(p, pivote, r.inclina!))[0]));
    for (const k of Object.keys(anclas)) if (k !== 'baston' && k !== 'muleta') anclas[k] = girar(anclas[k], pivote, r.inclina);
    // el bastón vuelve a salir del puño girado
    const bi = arriba.findIndex((p) => p.nombre === 'baston');
    if (bi >= 0 && anclas.puñoI) {
      const F = anclas.puñoI;
      arriba[bi] = { ...arriba[bi], formas: [cap(suma(F, [0, -14]), 5.5, [F[0] - 4, entero ? SUELO - 4 : 1000], 5), cap(suma(F, [0, -14]), 5.5, suma(F, [20, -22]), 5)] };
      anclas.baston = [F[0] - 4, SUELO - 4];
    }
  }
  piezas.push(...piernasP, ...arriba);
  if (entero) anclas.pies = [0, SUELO];
  return {
    piezas: piezas.map((pz) => ({ ...pz, formas: pz.formas.map(reloj), lineas: pz.lineas?.map((l) => ({ ...l, segs: reloj(l.segs) })) })),
    anclas,
  };
};

/* ───────────────────────── poses con nombre ───────────────────────── */

export const CARA0: Cara = { cejaIn: 0, cejaEx: 0, parpado: 0, boca: 0, abre: 0, torcida: 0, ojeras: 0, ceño: 0 };
const br = (hombro: number, codo: number, m: number, tipo: TipoMano, escorzo = 1): Brazo => ({ hombro, codo, mano: m, tipo, escorzo });
const QUIETO_ANDINO = (cara: Partial<Cara> = {}): Rig => ({
  hombros: 0, cabeza: 0, baja: 2, vista: 'frente', D: br(80, 90, 6, 'relajada'), I: br(100, 90, -6, 'relajada'),
  cara: { ...CARA0, cejaIn: -2, cejaEx: 1, boca: -2, ...cara },
});

/** Las poses que pide el plan (`plan_animacion_v3.md`), con su beat. Opciones de cada una en `OPC`. */
export const POSES2: Record<Tipo2, Record<string, Rig>> = {
  comerciante: {
    /** A6: la bolsa colgada del puño; satisfecho, el párpado a media asta */
    quieto: { hombros: 0, cabeza: 3, baja: 0, bolsa: 0, D: br(90, 200, 0, 'agarra'), I: br(98, 84, 0, 'relajada'),
      cara: { ...CARA0, parpado: 0.55, boca: 4, torcida: 5, cejaIn: 1, cejaEx: -4 } },
    /** A7 paga: tiende la bolsa abierta en la palma; la otra mano, en la cadera */
    paga: { hombros: -2, cabeza: 6, baja: 0, bolsa: 1, D: br(50, -22, -10, 'abierta', 0.72), I: br(112, 14, 4, 'relajada'),
      cara: { ...CARA0, parpado: 0.5, boca: 7, torcida: 7, cejaIn: 0, cejaEx: -7 } },
    /** A10–A11 espera: la bolsa vacía colgando; la otra mano se abre, esperando recuperar «eso y más» */
    espera: { hombros: 0, cabeza: 2, baja: 0, bolsa: 0, D: br(90, 200, 0, 'agarra'), I: br(108, 40, -30, 'abierta', 0.8),
      cara: { ...CARA0, parpado: 0.3, boca: 3, torcida: 4, cejaIn: -2, cejaEx: -6 } },
  },
  corregidor: {
    /** C2: la vara de justicia en la mano de atrás, delante del cuerpo; la otra, bajo la capa */
    quieto: { hombros: 0, cabeza: -3, baja: 0, vara: 0, D: br(70, 100, 0, 'oculta'), I: br(96, 150, -150, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 5, cejaEx: -3, boca: -3, ceño: 1 } },
    /** C10 cobra: la mano de adelante se tiende con la palma arriba; la vara no se mueve */
    cobra: { hombros: 0, cabeza: 4, baja: 0, vara: 0, D: br(60, -40, 26, 'abierta', 0.6), I: br(96, 150, -150, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 7, cejaEx: -4, boca: -4, ceño: 1 } },
    /** E9 amenaza: la vara se inclina 12° hacia la fila (18° la metía detrás de la cabeza); la cabeza baja hacia ella */
    amenaza: { hombros: -2, cabeza: 8, baja: 2, vara: 12, D: br(70, 100, 0, 'oculta'), I: br(100, 152, -150, 'agarra', 0.5),
      cara: { ...CARA0, cejaIn: 9, cejaEx: -2, boca: -5, ceño: 1, torcida: -2 } },
    /** V4c «desterrar» (Karma 2026-12-13: «el corregidor tiene que tener su expresión»). Anticipación: la mano de adelante sale
     *  de la capa y se recoge, el puño al pecho; el ceño ya se cierra */
    recoge: { hombros: -3, cabeza: -2, baja: 0, vara: 0, D: br(110, -150, 10, 'agarra', 0.7), I: br(96, 150, -150, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 10, cejaEx: -4, boca: -5, ceño: 1, torcida: -2 } },
    /** V4c «desterrar»: el brazo se tiende entero hacia afuera, el índice señala la salida (abajo, hacia el borde); el mentón sube,
     *  el ceño duro y la boca abierta en la orden. La vara no se mueve: la orden la da él, no la vara */
    destierra: { hombros: -4, cabeza: -6, baja: 0, vara: -4, D: br(28, 34, 0, 'señala', 1), I: br(96, 150, -150, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 13, cejaEx: -5, boca: -7, abre: 7, ceño: 1, torcida: -3 } },
    /** E10 golpea el suelo: la punta toca el suelo delante (cuerpo entero); nadie cae */
    golpea: { hombros: -4, cabeza: 10, baja: 4, vara: -14, D: br(70, 100, 0, 'oculta'), I: br(84, 110, -110, 'agarra', 0.6),
      cara: { ...CARA0, cejaIn: 10, cejaEx: -1, boca: -6, abre: 0, ceño: 1 } },
  },
  funcionario: {
    /** quieto: la vara corta y la talega colgada */
    quieto: { hombros: 0, cabeza: 2, baja: 0, bolsa: 0, vara: 0, D: br(90, 200, 0, 'agarra'), I: br(96, 150, -150, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: 2, cejaEx: -2, boca: -1 } },
    /** sube: levanta la talega en la palma, hacia el virrey (la plata que sube de abajo) */
    sube: { hombros: -6, cabeza: -10, baja: 0, bolsa: 1, vara: 0, D: br(-60, -96, 0, 'abierta', 0.95), I: br(96, 150, -150, 'agarra', 0.45),
      cara: { ...CARA0, cejaIn: -4, cejaEx: -6, boca: 1 } },
  },
  castelfuerte: {
    /** F3: militar estricto: la mano en la empuñadura, el mentón alto */
    quieto: { hombros: 0, cabeza: -4, baja: 0, D: br(80, 100, -10, 'relajada', 0.8), I: br(104, 60, -30, 'agarra', 0.55),
      cara: { ...CARA0, cejaIn: 4, cejaEx: -2, boca: -2, ceño: 1 } },
  },
  cura: {
    /** F12: las manos con el breviario */
    quieto: { hombros: 0, cabeza: 6, baja: 2, D: br(85, 105, 80, 'sostiene', 0.36), I: br(95, 62, -67, 'sostiene', 0.49),
      cara: { ...CARA0, parpado: 0.25, cejaIn: 1, cejaEx: 1, boca: 0 } },
  },
  tributario: {
    /** C9 la fila (de tres cuartos, medio cuerpo): de pie, los brazos a los costados; cansado, no vencido */
    quieto: { hombros: 0, cabeza: 4, baja: 4, vista: 'tres', D: br(84, 92, 0, 'relajada'), I: br(96, 88, 0, 'relajada'),
      cara: { ...CARA0, cejaIn: -4, cejaEx: 2, boca: -3 } },
    /** C9 la fila de cuerpo entero, de frente */
    fila: QUIETO_ANDINO(),
    /** C10 entrega: las dos manos en cuenco, adelante, con las monedas; la cabeza algo baja */
    entrega: { hombros: 0, cabeza: 12, baja: 4, vista: 'tres', D: br(80, 121, 69, 'cuenco', 0.78), I: br(100, 59, -69, 'cuenco', 0.78),
      cara: { ...CARA0, cejaIn: -5, cejaEx: 2, boca: -3 } },
    /** E8 no puede pagar: los hombros suben, las palmas abiertas y vacías a los lados, las cejas arriba */
    noPuede: { hombros: -10, cabeza: -6, baja: 0, vista: 'tres', D: br(84, -40, -10, 'abierta', 0.7), I: br(96, 220, 10, 'abierta', 0.7),
      cara: { ...CARA0, cejaIn: -9, cejaEx: -2, boca: -4, abre: 9 } },
    /** la misma cabeza de perfil (disponible; el plan no la pide) */
    perfil: { hombros: 0, cabeza: 0, baja: 2, vista: 'perfil', D: br(84, 92, 0, 'relajada'), I: br(96, 88, 0, 'relajada'),
      cara: { ...CARA0, cejaIn: -3, cejaEx: 2, boca: -2 } },
  },
  muchacho: { quieto: QUIETO_ANDINO({ cejaIn: 0, cejaEx: 0, boca: 0 }) },
  virrey: {
    /** V4e: de pie, las dos manos abajo; satisfecho y serio */
    quieto: { hombros: 0, cabeza: -2, baja: 0, D: br(80, 96, 0, 'relajada'), I: br(100, 86, 0, 'relajada'),
      cara: { ...CARA0, parpado: 0.35, cejaIn: 3, cejaEx: -3, boca: -1 } },
    /** V4e «¿cómo recuperaba lo que pagó?»: la mano de adelante se abre a un lado, vacía (lo pagado, el hueco) */
    pregunta: { hombros: -2, cabeza: 5, baja: 0, D: br(60, -10, -20, 'abierta', 0.75), I: br(100, 86, 0, 'relajada'),
      cara: { ...CARA0, parpado: 0.2, cejaIn: -3, cejaEx: -6, boca: -2 } },
    /** V4e «repartiendo puestos»: tiende el cargo con la mano de adelante; la otra, palma arriba a su lado, espera el regalo */
    reparte: { hombros: -2, cabeza: 6, baja: 0, D: br(18, 4, 0, 'sostiene', 1), I: br(108, 40, -30, 'abierta', 0.8),
      cara: { ...CARA0, parpado: 0.45, cejaIn: 2, cejaEx: -5, boca: 3, torcida: 4 } },
    /** V4e «cobraba comisiones»: la palma de adelante arriba, a la altura del pecho, recibe la tajada */
    cobra: { hombros: 0, cabeza: 8, baja: 2, D: br(60, -40, 26, 'abierta', 0.6), I: br(100, 86, 0, 'relajada'),
      cara: { ...CARA0, parpado: 0.4, cejaIn: 4, cejaEx: -4, boca: 2, torcida: 3 } },
  },
  /** el juez del juicio de residencia: las mismas poses que el virrey (quieto, pregunta, cobra), que actuaba ese papel en la ronda 6 */
  get juez() { return POSES2.virrey; },
  anciano: {
    quieto: { ...QUIETO_ANDINO({ cejaIn: -3, cejaEx: 3, boca: -3, ojeras: 0.6, parpado: 0.25 }), inclina: 6, baja: 6, I: br(104, 96, 0, 'agarra', 0.85) },
  },
  muleta: { quieto: { ...QUIETO_ANDINO({ cejaIn: -3, cejaEx: 2, boca: -2 }), rodilla: 1, D: br(84, 96, -90, 'agarra', 0.9) } },
  cacique: {
    quieto: { ...QUIETO_ANDINO({ cejaIn: 2, cejaEx: -1, boca: -1 }), D: br(70, -50, 0, 'agarra', 0.9) },
    /** F11: de tres cuartos, mirando al libro */
    mira: { hombros: 0, cabeza: 6, baja: 2, vista: 'tres', D: br(70, -50, 0, 'agarra', 0.9), I: br(100, 90, -6, 'relajada'),
      cara: { ...CARA0, cejaIn: 3, cejaEx: -1, boca: -1, parpado: 0.2 } },
  },
};

export const rigDe2 = (t: Tipo2, pose: string): Rig => POSES2[t][pose] ?? POSES2[t].quieto ?? Object.values(POSES2[t])[0];
export const entrePoses2 = (t: Tipo2, a: string, b: string, k: number): Rig => mezclaRig(rigDe2(t, a), rigDe2(t, b), Math.max(0, Math.min(1, k)));

void circulo; void mapa;

/* ───────────────────────── la fila: personas distintas, con semilla ───────────────────────── */

/** Un tributario de la fila con su rig, sus opciones y su escala (1 = alto de referencia; multiplicar a la `s` del cuadro). */
export type Variante2 = { rig: Rig; opciones: Opciones2; escala: number; edad: number };

/**
 * `n` tributarios distintos para la fila (3.ª vuelta, pedido de Karma: «son clones»). Todo sale de `azar(semilla)`: el mismo
 * dibujo en cada render. Varían el alto (de −5 % a +5 %, repartido), la cara (ancho, quijada, nariz, ojos, boca), la expresión dentro de «cansado,
 * no vencido», la postura (hombros, cabeza, peso sobre una cadera), la edad aparente (repartida entre 18 y 55: arrugas y
 * ojeras desde los 32 y 44), el motivo del chullo, el largo y el vaivén de las trenzas y el pelo bajo el chullo. El PRIMERO (índice
 * 0, el que va a pagar) lleva la chuspa en la mano y OTRO, elegido por la semilla, la yacolla con franja ancha. Sin caricatura: los rangos son chicos a propósito.
 * `base` = la pose de partida (`fila`, de frente y entera; vale también `quieto`).
 */
export const filaTributarios = (n = 5, semilla = 1696, base = 'fila'): Variante2[] => {
  const a = azar(semilla);
  const orden = <T,>(xs: T[]) => xs.map((x) => ({ x, k: a.n() })).sort((p, q) => p.k - q.k).map((p) => p.x);
  // edades repartidas en el rango (cantidad fija, no probabilidad): una por tramo, barajadas
  const edades = orden(Array.from({ length: n }, (_, i) => Math.round(18 + ((55 - 18) * (i + a.rango(0.15, 0.85))) / n)));
  // altos repartidos de −5 % a +5 % (cantidad fija: sorteados uno por uno salían todos juntos, 0,943–0,977), con ±0,8 % de juego
  const altos = orden(Array.from({ length: n }, (_, i) => (n > 1 ? -0.05 + (0.1 * i) / (n - 1) : 0) + a.rango(-0.008, 0.008)));
  const idx = orden(Array.from({ length: n }, (_, i) => i));
  // la chuspa en la mano, el primero de la fila (el que va a pagar); la franja, otro elegido por la semilla
  const conChuspa = 0, conFranja = idx.find((i) => i !== 0) ?? 0;
  const r0 = rigDe2('tributario', base);
  return Array.from({ length: n }, (_, i) => {
    const r = azar(semilla * 31 + i * 7919);
    const edad = edades[i];
    const viejo = (edad - 18) / 37; // 0 joven → 1 mayor
    const D: Brazo = { ...r0.D, hombro: r0.D.hombro + r.rango(-4, 3) };
    const I: Brazo = { ...r0.I, hombro: r0.I.hombro + r.rango(-3, 4) };
    if (i === conChuspa) Object.assign(D, { tipo: 'agarra', mano: -90, codo: r0.D.codo - 6, escorzo: 0.92 });
    const rig: Rig = {
      ...r0, D, I,
      hombros: r.rango(-3, 3) + viejo * 2,
      cabeza: r.rango(-4, 6) + viejo * 3, baja: r.rango(0, 5) + viejo * 3,
      inclina: r.rango(-2.2, 2.2),
      vaiven: r.rango(-9, 9),
      cara: {
        ...r0.cara,
        cejaIn: r.rango(-6, 0), cejaEx: r.rango(-1, 3), boca: r.rango(-4.5, -0.5), torcida: r.rango(-2, 2),
        parpado: r.rango(0, 0.2) + viejo * 0.2, ojeras: viejo > 0.7 ? 0.5 : 0, ceño: r.n() < 0.3 ? 1 : 0,
      },
    };
    const opciones: Opciones2 = {
      chullo: { franja: (i % 3) as 0 | 1 | 2, trenza: r.rango(0.82, 1.18), alto: r.rango(-2, 7) },
      rostro: { ancho: r.rango(0.94, 1.06), quijada: r.rango(0.9, 1.1), nariz: r.rango(-1, 1), ojos: r.rango(-1.8, 1.8), boca: r.rango(-2, 2), edad },
      peloBajo: edad < 40 && r.n() < 0.6,
      ...(i === conChuspa ? { chuspa: 'mano' as const } : {}),
      ...(i === conFranja ? { yacolla: 'franja' as const } : {}),
    };
    return { rig, opciones, escala: 1 + altos[i], edad };
  });
};
