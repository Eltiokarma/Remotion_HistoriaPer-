/**
 * sh03 · bloques 1 y 2, versión v3d (auditoría `videos/shorts/ep1/sh03/v3/auditoria_b1b2.md`): dónde está cada cosa en el MUNDO
 * (1080 de ancho, y hacia abajo). Arriba lo alto (el cielo y la corona), en medio Lima (el sitial delante del palacio y el
 * comerciante), la muralla como frontera y, fuera de ella, el camino real que se abre en tres ramales hacia tres pueblos: los
 * «de abajo». El ramal del centro es el más largo y lleva al pueblo del corregidor. Arriba = el que cobra el cargo; abajo = los
 * que pagan; el camino es el conducto: la plata sube por él y el mando (el tronco) baja por él.
 *
 * Las figuras son las del elenco aprobado (`personajes2/`), colocadas aquí por su base del cuello (medio cuerpo) o por la planta
 * de los pies (`entero`). Nada de este archivo dibuja: solo números y caminos.
 */
export type Pt = { x: number; y: number };

/** borde superior de la muralla (la cara), apenas curvo: los extremos se van hacia el norte */
export const muro = (x: number) => 730 - 0.00007 * (x - 560) ** 2;
/** grosor de la muralla: cara + frente */
export const MURO_ALTO = 46;
export const PUERTA: Pt = { x: 560, y: muro(560) };

/** el sitial del virrey (objeto `sitial2`, origen en el pie): cresta en y = pie − 556·s */
export const SITIAL = { x: 700, y: 520, s: 0.5 };
export const SITIAL_CRESTA: Pt = { x: SITIAL.x, y: SITIAL.y - 556 * SITIAL.s };
export const SITIAL_ASIENTO: Pt = { x: SITIAL.x, y: SITIAL.y - 206 * SITIAL.s };

/** el comerciante: medio cuerpo, base del cuello; la muralla le tapa de la cadera abajo (se recorta por `muro`) */
export const COMERCIANTE = { x: 350, y: 470, s: 0.58 };

/** la corona del rey (objeto `corona2`, origen en la base) sobre el sitial; la rama baja de su base a la cresta */
export const CORONA = { x: SITIAL.x, y: 80, s: 0.5 };

/** el camino real: de la puerta a la horqueta y de ahí tres ramales (izquierda, centro, derecha) */
export const HORQUETA: Pt = { x: 560, y: 836 };
export type Ramal = { id: 'I' | 'C' | 'D'; via: Pt[]; pueblo: Pt; func: Pt; escala: number };
export const RAMALES: Ramal[] = [
  { id: 'C', via: [HORQUETA, { x: 548, y: 900 }, { x: 520, y: 960 }], pueblo: { x: 560, y: 1000 }, func: { x: 470, y: 1046 }, escala: 0.23 },
  { id: 'I', via: [HORQUETA, { x: 450, y: 868 }, { x: 320, y: 900 }], pueblo: { x: 210, y: 930 }, func: { x: 290, y: 976 }, escala: 0.2 },
  { id: 'D', via: [HORQUETA, { x: 680, y: 866 }, { x: 800, y: 896 }], pueblo: { x: 905, y: 924 }, func: { x: 830, y: 970 }, escala: 0.2 },
];

/** el corregidor, de cuerpo entero, delante de su pueblo (el del ramal del centro, más cerca: más grande) */
export const CORREGIDOR_EN = { x: 400, y: 1172, s: 0.4 };

/** Curva de Catmull-Rom por una lista de puntos, muestreada en `n` tramos por segmento. */
export const catmull = (ps: Pt[], n = 16): Pt[] => {
  const out: Pt[] = [];
  for (let i = 0; i < ps.length - 1; i++) {
    const p0 = ps[Math.max(0, i - 1)], p1 = ps[i], p2 = ps[i + 1], p3 = ps[Math.min(ps.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) });
    }
  }
  out.push(ps[ps.length - 1]);
  return out;
};
export const polilinea = (ps: Pt[]) => 'M' + ps.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L');
/** punto a la fracción u del LARGO de una polilínea */
export const enPolilinea = (ps: Pt[], u: number): Pt => {
  const acc = [0];
  for (let i = 1; i < ps.length; i++) acc.push(acc[i - 1] + Math.hypot(ps[i].x - ps[i - 1].x, ps[i].y - ps[i - 1].y));
  const obj = Math.max(0, Math.min(1, u)) * acc[acc.length - 1];
  let i = 1;
  while (i < ps.length - 1 && acc[i] < obj) i++;
  const f = (obj - acc[i - 1]) / Math.max(1e-6, acc[i] - acc[i - 1]);
  return { x: ps[i - 1].x + (ps[i].x - ps[i - 1].x) * f, y: ps[i - 1].y + (ps[i].y - ps[i - 1].y) * f };
};
