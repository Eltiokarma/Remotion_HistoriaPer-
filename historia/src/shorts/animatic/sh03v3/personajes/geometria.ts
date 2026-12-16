/**
 * Geometría de los personajes de sh03 v3 (silla DIBUJO). Todo contorno es una lista de cúbicas `Seg` (p0, c1, c2, p3): así
 * se puede partir en sus extremos (método del reloj, `arte-generativo-svg` § Oficio vectorial) y auditar con números
 * antes de mirar (`auditar`). Unidades: las del personaje (adulto de pie = 200 u, pies en y = 0, y hacia abajo).
 */
export type P = [number, number];
export type Seg = [P, P, P, P];
/** Un nodo del contorno: liso (por defecto, tangente de Catmull-Rom) o esquina (las manijas miran a sus vecinos). */
export type Nodo = P | { p: P; esquina: true };

const f2 = (n: number) => Math.round(n * 100) / 100;
const rad = (g: number) => (g * Math.PI) / 180;

export const suma = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
export const resta = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
export const por = (a: P, k: number): P => [a[0] * k, a[1] * k];
export const largo = (a: P): number => Math.hypot(a[0], a[1]);
export const mezcla = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Punto a `r` de `o` en el ángulo `g` (grados) medido desde la VERTICAL hacia abajo; positivo = hacia +x (adelante). */
export const colgar = (o: P, r: number, g: number): P => [o[0] + r * Math.sin(rad(g)), o[1] + r * Math.cos(rad(g))];
/** Gira `p` alrededor de `c` en `g` grados (positivo = sentido horario en pantalla). */
export const girar = (p: P, c: P, g: number): P => {
  const s = Math.sin(rad(g)), k = Math.cos(rad(g));
  const x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * k - y * s, c[1] + x * s + y * k];
};

const nodoP = (n: Nodo): P => (Array.isArray(n) ? n : n.p);
const esEsquina = (n: Nodo) => !Array.isArray(n);

/**
 * Contorno por nodos (Catmull-Rom con factor `f`); en las esquinas cada manija apunta a su vecino a 1/3 (tramo recto si
 * las dos puntas son esquina). `cerrado`: la última curva llega al primer nodo antes de la Z (sin esquina en el cierre).
 */
export const contorno = (nodos: Nodo[], cerrado = true, f = 1): Seg[] => {
  const n = nodos.length;
  const p = nodos.map(nodoP);
  const at = (i: number) => (cerrado ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  const segs: Seg[] = [];
  const tramos = cerrado ? n : n - 1;
  for (let i = 0; i < tramos; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    const e1 = esEsquina(nodos[i]) || (!cerrado && i === 0);
    const e2 = esEsquina(nodos[(i + 1) % n]) || (!cerrado && i + 1 === n - 1);
    const c1: P = e1 ? mezcla(p1, p2, 1 / 3) : [p1[0] + ((p2[0] - p0[0]) * f) / 6, p1[1] + ((p2[1] - p0[1]) * f) / 6];
    const c2: P = e2 ? mezcla(p2, p1, 1 / 3) : [p2[0] - ((p3[0] - p1[0]) * f) / 6, p2[1] - ((p3[1] - p1[1]) * f) / 6];
    segs.push([p1, c1, c2, p2]);
  }
  return segs;
};

/** Arco de circunferencia en cúbicas de ≤ 90° (k = 4/3·tan(θ/4)). Ángulos en grados, en el sistema de pantalla. */
const arco = (c: P, r: number, a0: number, a1: number): Seg[] => {
  const n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 90));
  const segs: Seg[] = [];
  for (let i = 0; i < n; i++) {
    const t0 = rad(a0 + ((a1 - a0) * i) / n), t1 = rad(a0 + ((a1 - a0) * (i + 1)) / n);
    const k = (4 / 3) * Math.tan((t1 - t0) / 4);
    const q0: P = [c[0] + r * Math.cos(t0), c[1] + r * Math.sin(t0)];
    const q3: P = [c[0] + r * Math.cos(t1), c[1] + r * Math.sin(t1)];
    segs.push([q0, [q0[0] - k * r * Math.sin(t0), q0[1] + k * r * Math.cos(t0)], [q3[0] + k * r * Math.sin(t1), q3[1] - k * r * Math.cos(t1)], q3]);
  }
  return segs;
};

/** Elipse en 4 cúbicas con los puntos en los extremos (12, 3, 6 y 9 en punto), girada `g` grados. */
export const elipse = (c: P, rx: number, ry: number, g = 0): Seg[] => {
  const k = 0.5523;
  const E: P[] = [[rx, 0], [0, ry], [-rx, 0], [0, -ry]];
  const segs: Seg[] = [];
  for (let i = 0; i < 4; i++) {
    const a = E[i], b = E[(i + 1) % 4];
    const ta: P = [-a[1] * (rx / ry) * k, a[0] * (ry / rx) * k];
    const tb: P = [b[1] * (rx / ry) * k, -b[0] * (ry / rx) * k];
    segs.push([a, suma(a, ta), suma(b, tb), b]);
  }
  return g ? segs.map((s) => s.map((p) => girar(suma(p, c), c, g)) as Seg) : segs.map((s) => s.map((p) => suma(p, c)) as Seg);
};
export const circulo = (c: P, r: number): Seg[] => elipse(c, r, r);

/**
 * Hueso = cápsula cónica: envolvente de dos círculos (radio `ra` en `a`, `rb` en `b`), dos rectas tangentes y dos arcos.
 * Es la forma de los miembros (`arte-generativo-svg` § Personajes: «huesos = cápsulas cónicas»); no deja serrucho.
 */
export const capsula = (a: P, ra: number, b: P, rb: number): Seg[] => {
  const d = resta(b, a), L = Math.max(largo(d), 1e-6);
  const u: P = [d[0] / L, d[1] / L];
  const c = Math.max(-0.99, Math.min(0.99, (ra - rb) / L));
  const ang = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
  const al = (Math.acos(c) * 180) / Math.PI;
  const m1 = ang + al, m2 = ang - al;
  const pa1: P = [a[0] + ra * Math.cos(rad(m1)), a[1] + ra * Math.sin(rad(m1))];
  const pa2: P = [a[0] + ra * Math.cos(rad(m2)), a[1] + ra * Math.sin(rad(m2))];
  const recta = (p: P, q: P): Seg => [p, mezcla(p, q, 1 / 3), mezcla(p, q, 2 / 3), q];
  const enB = arco(b, rb, m1, m2);
  const enA = arco(a, ra, m2, m1 - 360);
  return [recta(pa1, enB[0][0]), ...enB, recta(enB[enB.length - 1][3], pa2), ...enA.slice(0, -1), [...enA[enA.length - 1].slice(0, 3), pa1] as Seg];
};

/** Parte una cúbica en t (de Casteljau). */
const partir = (s: Seg, t: number): [Seg, Seg] => {
  const [a, b, c, d] = s;
  const ab = mezcla(a, b, t), bc = mezcla(b, c, t), cd = mezcla(c, d, t);
  const abc = mezcla(ab, bc, t), bcd = mezcla(bc, cd, t), m = mezcla(abc, bcd, t);
  return [[a, ab, abc, m], [m, bcd, cd, d]];
};

/** Raíces en (0, 1) de la derivada de una coordenada de la cúbica: los extremos interiores. */
export const extremos = (s: Seg, gap = 0.06): number[] => {
  const ts: number[] = [];
  for (const ax of [0, 1] as const) {
    const [p0, p1, p2, p3] = s.map((p) => p[ax]);
    const a = 3 * (-p0 + 3 * p1 - 3 * p2 + p3), b = 6 * (p0 - 2 * p1 + p2), c = 3 * (p1 - p0);
    const r = Math.abs(a) < 1e-9 ? (Math.abs(b) > 1e-9 ? [-c / b] : [])
      : ((D: number) => (D < 0 ? [] : [(-b + Math.sqrt(D)) / (2 * a), (-b - Math.sqrt(D)) / (2 * a)]))(b * b - 4 * a * c);
    for (const t of r) if (t > gap && t < 1 - gap) ts.push(t);
  }
  return ts.sort((x, y) => x - y);
};

/**
 * Método del reloj por código: parte cada cúbica en sus extremos interiores de x e y, así las manijas quedan horizontales o
 * verticales donde la forma toca sus extremos (lo que hace `addExtrema` del skill con paper.js).
 */
export const conExtremos = (segs: Seg[]): Seg[] => segs.flatMap((s) => {
  const ts = extremos(s);
  const out: Seg[] = [];
  let resto = s, prev = 0;
  for (const t of ts) {
    const [a, b] = partir(resto, (t - prev) / (1 - prev));
    out.push(a); resto = b; prev = t;
  }
  out.push(resto);
  return out;
});

export const aD = (segs: Seg[], cerrado = true): string => {
  if (!segs.length) return '';
  let d = `M${f2(segs[0][0][0])} ${f2(segs[0][0][1])}`;
  for (const [, c1, c2, p] of segs) d += `C${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p[0])} ${f2(p[1])}`;
  return cerrado ? d + 'Z' : d;
};

/** Transforma todos los puntos de un contorno. */
export const mapa = (segs: Seg[], f: (p: P) => P): Seg[] => segs.map((s) => s.map(f) as Seg);

/** Muestreo de los puntos de un contorno (para cajas, apoyo y la sombra de contacto). */
export const muestras = (segs: Seg[], m = 12): P[] => segs.flatMap(([a, b, c, e]) =>
  Array.from({ length: m }, (_, k) => {
    const t = k / m, u = 1 - t;
    return [0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * e[j]) as P;
  }));

/** Auditoría de puntos (`arte-generativo-svg` § Auditoría obligatoria): cuenta avisos por tipo. */
export type Avisos = { extremoSinPunto: number; casiRecta: number; casiLiso: number; manijaLarga: number; diminuto: number; segmentos: number };
export const auditar = (contornos: { segs: Seg[]; cerrado: boolean }[]): Avisos => {
  const r: Avisos = { extremoSinPunto: 0, casiRecta: 0, casiLiso: 0, manijaLarga: 0, diminuto: 0, segmentos: 0 };
  const angulo = (v: P) => (Math.atan2(v[1], v[0]) * 180) / Math.PI;
  for (const { segs, cerrado } of contornos) {
    r.segmentos += segs.length;
    segs.forEach((s, i) => {
      const [a, b, c, d] = s;
      const cuerda = largo(resta(d, a));
      if (cuerda < 1.5 && largo(resta(b, a)) + largo(resta(c, d)) < 1.5) r.diminuto++;
      if (extremos(s, 0.02).length) r.extremoSinPunto++;
      if (cuerda > 1e-6 && (largo(resta(b, a)) > 0.75 * cuerda * 1.34 || largo(resta(c, d)) > 0.75 * cuerda * 1.34)) r.manijaLarga++;
      // en la unión con el siguiente: punto liso con manijas casi alineadas pero no del todo
      const sig = segs[i + 1] ?? (cerrado ? segs[0] : undefined);
      if (!sig) return;
      const hin = resta(d, c), hout = resta(sig[1], sig[0]);
      if (largo(hin) < 1e-6 || largo(hout) < 1e-6) return;
      let q = Math.abs(angulo(hin) - angulo(hout)); if (q > 180) q = 360 - q;
      if (q > 0.5 && q < 12) r.casiLiso++;
      const h = angulo(hout); const m = Math.abs(((h % 90) + 90) % 90);
      const desvio = Math.min(m, 90 - m);
      if (q <= 0.5 && desvio > 2 && desvio < 15 && extremos(sig, 0).length === 0 && extremos(s, 0).length === 0) {
        // liso con manija casi horizontal/vertical que no es inflexión: solo cuenta si la curva vecina no gira más allá
        r.casiRecta++;
      }
    });
  }
  return r;
};
