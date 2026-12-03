import type { CSSProperties } from 'react';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import { azar, semillaDe } from '../../direction/azar';
import type { Peso } from '../../direction/easings';
import { fuente } from '../../estilo/fuentes';
import { estiloDe, PAPEL_ROTULO, type Estilo } from './relaciones';

/**
 * Flecha de relación del expediente (DIRECCION_EXPEDIENTE §2). La forma y el color salen del tipo (`relaciones.ts`);
 * aquí solo se dibuja: el trazo avanza con peso desde `de` hasta `a`, la punta llega al final y el rótulo se apoya
 * encima, en una tira de papel. Coordenadas del padre (el mundo del corcho), en px.
 *
 * Hervido (dibujo cuadro a cuadro): tres dibujos del mismo trazo, apenas distintos, alternados cada dos cuadros
 * (12 dibujos por segundo, «en dos»). Por defecto solo hierve MIENTRAS se dibuja (la mano que traza) y se queda
 * quieta cuando el rótulo se apoya: un dato que se lee no se mueve por estilo (canal-historia/movimiento.md §1).
 */

type Pt = [number, number];

export type FlechaProps = {
  de: Pt;
  a: Pt;
  tipo: string;
  texto?: string;
  /** Segundo en que empieza a dibujarse y cuánto tarda. */
  en: number;
  dura?: number;
  peso?: Peso;
  /** Curvatura (fracción de la distancia); por defecto, la del tipo. Negativa, hacia el otro lado. */
  curva?: number;
  /**
   * normal: pasó · no_paso: punteada · tachada: se dibuja y el corrector la tacha en `tachaEn` · acusada: el trazo entero
   * (no es algo que no pasó: es algo que el libro no da por probado), un «?» grande del corrector sobre la punta y una
   * segunda línea en el rótulo, `SEGÚN LA ACUSACIÓN` (Gerson, 2026-12-01, DIRECCION_EXPEDIENTE §15; Ep. 2, C3).
   */
  estado?: 'normal' | 'no_paso' | 'tachada' | 'acusada';
  /** Segunda línea del rótulo de una flecha acusada (por defecto, SEGÚN LA ACUSACIÓN). */
  segunAcusacion?: string;
  tachaEn?: number;
  hervido?: 'no' | 'al_dibujar' | 'siempre';
  /** Segundo en que se apoya el rótulo (por defecto, cuando el trazo llega al 85 %). */
  rotuloEn?: number;
  /** Lado del rótulo respecto del sentido de la flecha (1 = a la izquierda del sentido, -1 = a la derecha). */
  ladoRotulo?: 1 | -1;
  /** Dónde va el rótulo principal a lo largo del trazo (0–1; por defecto al medio) y cuánto más se separa de él (px). */
  posRotulo?: number;
  alejaRotulo?: number;
  /**
   * Varios rótulos sobre el mismo trazo (la deuda con los bonistas lleva tres): cada uno en su punto del recorrido
   * (`pos`, 0–1), con su lado y su segundo. Se suman a `texto`, que va en el medio.
   */
  rotulos?: RotuloFlecha[];
  /**
   * Ramas: flechas del mismo tipo que salen de un punto del tronco (`desde`, 0–1 del recorrido) hacia otra pieza (Castilla
   * al contrato de Quirós; Echenique a cada premiado). Se dibujan cuando el tronco ya pasó por ese punto, salvo que digan `en`.
   */
  ramas?: RamaFlecha[];
  /** Escala de grosores y rótulo (1 = a 1920 px de ancho). */
  escala?: number;
  /** Escala del rótulo, si no es la del trazo (un corcho lleno pide trazos finos y rótulos que se sigan leyendo). */
  escalaRotulo?: number;
  semilla?: string;
  t: number;
  fps: number;
  /** Se apaga cuando la cámara mira otra cosa (0–1). */
  opacidad?: number;
  /**
   * Opacidad de los rótulos, aparte del trazo (0–1; por defecto, 1). Fuera de la zona encendida el trazo baja y el rótulo se
   * oculta del todo (DIRECCION_EXPEDIENTE §17.3; pendiente 7 del A2): `enFoco()` de `Foco.ts` da los dos valores.
   */
  opacidadRotulo?: number;
};

export type RotuloFlecha = { texto: string; pos: number; lado?: 1 | -1; en?: number };
export type RamaFlecha = { desde: number; a: Pt; texto?: string; en?: number; dura?: number; curva?: number; ladoRotulo?: 1 | -1 };

const N = 140;

/** Centro de la flecha: n puntos de `de` a `a` con la forma de su trayecto. */
const trayecto = (de: Pt, a: Pt, e: Estilo, curva: number, esc: number): Pt[] => {
  const [x0, y0] = de, [x1, y1] = a;
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L; // normal a la izquierda del sentido
  if (e.cuerpo === 'en_l') {
    // codo recto con esquina redondeada: primero por el eje largo, después baja (o sube) al destino
    const horizontal = Math.abs(dx) >= Math.abs(dy);
    const c: Pt = horizontal ? [x0 + dx * 0.62, y0] : [x0, y0 + dy * 0.62];
    const tramoL: Pt[] = horizontal ? [[x0, y0], c, [c[0], y1], [x1, y1]] : [[x0, y0], c, [x1, c[1]], [x1, y1]];
    const r = 26 * esc;
    const pts: Pt[] = [];
    const seg = (p: Pt, q: Pt, n: number) => { for (let i = 0; i < n; i++) pts.push([mix(p[0], q[0], i / n), mix(p[1], q[1], i / n)]); };
    const hacia = (p: Pt, q: Pt, d: number): Pt => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + ((q[0] - p[0]) * d) / l, p[1] + ((q[1] - p[1]) * d) / l]; };
    let prev = tramoL[0];
    for (let i = 1; i < tramoL.length - 1; i++) {
      const v = tramoL[i];
      const rr = Math.min(r, Math.hypot(v[0] - prev[0], v[1] - prev[1]) / 2, Math.hypot(tramoL[i + 1][0] - v[0], tramoL[i + 1][1] - v[1]) / 2);
      const p = hacia(v, prev, rr), q = hacia(v, tramoL[i + 1], rr);
      seg(prev, p, 30);
      for (let k = 0; k < 10; k++) { const t = k / 10, u = 1 - t; pts.push([u * u * p[0] + 2 * u * t * v[0] + t * t * q[0], u * u * p[1] + 2 * u * t * v[1] + t * t * q[1]]); }
      prev = q;
    }
    seg(prev, tramoL[tramoL.length - 1], 30);
    pts.push(tramoL[tramoL.length - 1]);
    return pts;
  }
  const cx = (x0 + x1) / 2 + nx * curva * L, cy = (y0 + y1) / 2 + ny * curva * L;
  const base = (u: number): Pt => { const v = 1 - u; return [v * v * x0 + 2 * v * u * cx + u * u * x1, v * v * y0 + 2 * v * u * cy + u * u * y1]; };
  const tang = (u: number): Pt => { const tx = 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx), ty = 2 * (1 - u) * (cy - y0) + 2 * u * (y1 - cy); const l = Math.hypot(tx, ty) || 1; return [tx / l, ty / l]; };
  const pts: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    let [px, py] = base(u);
    const [tx, ty] = tang(u);
    const [mx, my] = [-ty, tx];
    const s = u * L;
    const atenua = clamp(Math.min(s, L - s) / (40 * esc)); // las ondas nacen y mueren suaves en los extremos
    if (e.cuerpo === 'ondulada') {
      const o = 11 * esc * atenua * Math.sin((s / (58 * esc)) * 2 * Math.PI);
      px += mx * o; py += my * o;
    } else if (e.cuerpo === 'dentada') {
      const per = 30 * esc, f = ((s / per) % 1 + 1) % 1;
      const o = 9 * esc * atenua * (f < 0.5 ? 4 * f - 1 : 3 - 4 * f);
      px += mx * o; py += my * o;
    } else if (e.cuerpo === 'lazo') {
      const a0 = 0.45, a1 = 0.55;
      if (u > a0 && u < a1) {
        const fi = ((u - a0) / (a1 - a0)) * 2 * Math.PI;
        // trocoide de lazo: avanza, baja, vuelve atrás por debajo y sube cruzándose consigo misma (un rizo, no una U)
        const d = 30 * esc;
        const adelante = d * Math.sin(fi), lado = d * 0.95 * (1 - Math.cos(fi));
        px += tx * adelante - mx * lado; py += ty * adelante - my * lado;
      }
    }
    pts.push([px, py]);
  }
  return pts;
};

/** Temblor de mano: suave a lo largo del trazo; cada `dibujo` (0, 1, 2) es otra pasada de la misma mano. */
const temblor = (pts: Pt[], semilla: number, dibujo: number, amp: number): Pt[] => {
  const r = azar(semilla * 7 + dibujo * 131 + 3);
  const f1 = r.rango(0, 6.28), f2 = r.rango(0, 6.28), l1 = r.rango(30, 46), l2 = r.rango(11, 17);
  let s = 0;
  return pts.map((p, i) => {
    if (i > 0) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const o = amp * (Math.sin(s / l1 + f1) + 0.55 * Math.sin(s / l2 + f2));
    const q = pts[Math.min(i + 1, pts.length - 1)], pp = pts[Math.max(i - 1, 0)];
    const tx = q[0] - pp[0], ty = q[1] - pp[1], l = Math.hypot(tx, ty) || 1;
    return [p[0] - (ty / l) * o, p[1] + (tx / l) * o];
  });
};

const largos = (pts: Pt[]): number[] => {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return acc;
};

/** El trazo hasta el largo `s` (corta el último tramo en el punto exacto). */
const hasta = (pts: Pt[], acc: number[], s: number): Pt[] => {
  if (s <= 0) return [];
  const out: Pt[] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (acc[i] <= s) { out.push(pts[i]); continue; }
    const k = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
    out.push([mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]);
    break;
  }
  return out;
};

const enLargo = (pts: Pt[], acc: number[], s: number): { p: Pt; ang: number } => {
  let i = 1;
  while (i < pts.length - 1 && acc[i] < s) i++;
  const a = pts[i - 1], b = pts[i], k = clamp((s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1));
  return { p: [mix(a[0], b[0], k), mix(a[1], b[1], k)], ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
};

const dPoli = (pts: Pt[]): string => (pts.length < 2 ? '' : 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L'));

/** Bordes de una cinta de ancho w a lo largo del trazo. */
const bordes = (pts: Pt[], w: number): { izq: Pt[]; der: Pt[] } => {
  const izq: Pt[] = [], der: Pt[] = [];
  pts.forEach((p, i) => {
    const q = pts[Math.min(i + 1, pts.length - 1)], pp = pts[Math.max(i - 1, 0)];
    const tx = q[0] - pp[0], ty = q[1] - pp[1], l = Math.hypot(tx, ty) || 1;
    const nx = -ty / l, ny = tx / l;
    izq.push([p[0] + nx * w / 2, p[1] + ny * w / 2]);
    der.push([p[0] - nx * w / 2, p[1] - ny * w / 2]);
  });
  return { izq, der };
};

const rot = (p: Pt, o: Pt, ang: number): Pt => [o[0] + p[0] * Math.cos(ang) - p[1] * Math.sin(ang), o[1] + p[0] * Math.sin(ang) + p[1] * Math.cos(ang)];

export const Flecha: React.FC<FlechaProps> = ({
  de, a, tipo, texto, en, dura = 0.9, peso = 'pesado', curva, estado = 'normal', tachaEn, hervido = 'al_dibujar',
  rotuloEn, ladoRotulo = 1, posRotulo = 0.5, alejaRotulo = 0, rotulos = [], ramas = [], segunAcusacion = 'SEGÚN LA ACUSACIÓN', escala = 1, escalaRotulo, semilla, t, fps, opacidad = 1, opacidadRotulo = 1,
}) => {
  const e = estiloDe(tipo);
  const k = tramo(t, en, dura, peso);
  if (k <= 0 || opacidad <= 0) return null;
  const esc = escala;
  const sem = semillaDe(semilla ?? `${tipo}-${de.join(',')}-${a.join(',')}`);
  const cuadro = Math.round(t * fps);
  const hierve = hervido === 'siempre' || (hervido === 'al_dibujar' && k < 1);
  const dibujo = hierve ? Math.floor(cuadro / 2) % 3 : 0;
  const w = e.ancho * esc;
  const cinta = e.cuerpo === 'cuadriculada' || e.cuerpo === 'rayada' || e.cuerpo === 'hueca' || e.cuerpo === 'cadena';
  // la cinta se detiene antes de la punta (la punta es más ancha)
  const largoPunta = cinta ? w * 1.25 : 0;
  const base = trayecto(de, a, e, curva ?? e.curva, esc);
  const pts = temblor(base, sem, dibujo, (hierve ? 2.4 : 1.1) * esc);
  const acc = largos(pts);
  const L = acc[acc.length - 1];
  const s = k * L;
  const cuerpoPts = hasta(pts, acc, Math.min(s, L - largoPunta));
  const fin = enLargo(pts, acc, L);
  const inicio = enLargo(pts, acc, 0.001);
  const llego = k >= 0.985;
  const kPunta = tramo(t, en + dura * 0.96, 0.18, 'ligero');
  const papel = PAPEL_ROTULO;
  const guion = estado === 'no_paso' ? `${(15 * esc).toFixed(1)} ${(11 * esc).toFixed(1)}` : undefined;

  /** Todo el dibujo de la flecha en un color; se llama dos veces: el halo de papel (más grueso) y la tinta. */
  const dibujar = (color: string, halo: number, clave: string) => {
    const el: React.ReactNode[] = [];
    const sw = (v: number) => v + halo * 2;
    const linea = (d: string, ancho: number, k2: string, extra: Partial<React.SVGProps<SVGPathElement>> = {}) =>
      el.push(<path key={`${clave}${k2}`} d={d} fill="none" stroke={color} strokeWidth={sw(ancho)} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={halo ? undefined : guion} {...extra} />);
    const chevron = (o: Pt, ang: number, tam: number, k2: string, ancho = w) => {
      const p1 = rot([-tam, -tam * 0.62], o, ang), p2 = rot([-tam, tam * 0.62], o, ang);
      linea(`M${p1[0]} ${p1[1]}L${o[0]} ${o[1]}L${p2[0]} ${p2[1]}`, ancho, k2);
    };
    const triangulo = (o: Pt, ang: number, tam: number, k2: string, relleno: string) => {
      const p0 = rot([tam * 0.35, 0], o, ang), p1 = rot([-tam, -tam * 0.7], o, ang), p2 = rot([-tam, tam * 0.7], o, ang);
      el.push(<path key={`${clave}${k2}`} d={`M${p0[0]} ${p0[1]}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}Z`} fill={relleno} stroke={color} strokeWidth={sw(3 * esc)} strokeLinejoin="round" />);
    };
    if (cuerpoPts.length < 2) return el;

    if (e.cuerpo === 'lisa' || e.cuerpo === 'en_l' || e.cuerpo === 'ondulada' || e.cuerpo === 'dentada' || e.cuerpo === 'lazo' || e.cuerpo === 'sello') {
      linea(dPoli(cuerpoPts), w, 'c');
      if (e.cuerpo === 'sello' && s > L * 0.5) {
        const m = enLargo(pts, acc, L * 0.5).p;
        const ks = tramo(t, en + dura * 0.5, 0.25, 'ligero');
        el.push(<circle key={`${clave}s`} cx={m[0]} cy={m[1]} r={(15 * esc + halo) * (0.7 + 0.3 * ks)} fill={color} />);
        if (!halo) el.push(<circle key={`${clave}s2`} cx={m[0]} cy={m[1]} r={8 * esc} fill="none" stroke={papel} strokeOpacity={0.55} strokeWidth={2 * esc} />);
      }
    } else if (e.cuerpo === 'doble') {
      const { izq, der } = bordes(cuerpoPts, w * 2.6);
      linea(dPoli(izq), w, 'i');
      linea(dPoli(der), w, 'd');
    } else if (e.cuerpo === 'cadena') {
      // puntas en fila: aparecen a medida que pasa el trazo
      const paso = w * 0.8;
      for (let d = paso; d < Math.min(s, L - w * 0.6); d += paso) {
        const { p, ang } = enLargo(pts, acc, d);
        chevron(p, ang, w * 0.42, `ch${d.toFixed(0)}`, 4.5 * esc);
      }
    } else {
      // cintas: cuadriculada, rayada, hueca (borde, relleno de papel e interior)
      const { izq, der } = bordes(cuerpoPts, w);
      const contorno = `${dPoli(izq)}L${der.slice().reverse().map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}Z`;
      el.push(<path key={`${clave}f`} d={contorno} fill={halo ? color : papel} stroke={color} strokeWidth={sw(3.2 * esc)} strokeLinejoin="round" strokeDasharray={halo ? undefined : guion} />);
      if (!halo) {
        const sc = largos(cuerpoPts), Lc = sc[sc.length - 1];
        if (e.cuerpo === 'cuadriculada') {
          linea(dPoli(cuerpoPts), 2.2 * esc, 'm');
          for (let d = 12 * esc; d < Lc; d += 13 * esc) {
            const { p, ang } = enLargo(cuerpoPts, sc, d);
            const p1 = rot([0, -w / 2], p, ang), p2 = rot([0, w / 2], p, ang);
            el.push(<line key={`${clave}q${d.toFixed(0)}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={color} strokeWidth={2.2 * esc} />);
          }
        } else if (e.cuerpo === 'rayada') {
          for (let d = 4 * esc; d < Lc - w * 0.5; d += 10 * esc) {
            const { p, ang } = enLargo(cuerpoPts, sc, d);
            const q = enLargo(cuerpoPts, sc, d + w * 0.55);
            const p1 = rot([0, w / 2], p, ang), p2 = rot([0, -w / 2], q.p, q.ang);
            el.push(<line key={`${clave}r${d.toFixed(0)}`} x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={color} strokeWidth={2.6 * esc} strokeLinecap="round" />);
          }
        }
      }
    }
    // la punta
    if (llego) {
      const tam = cinta ? w * 1.3 : Math.max(18 * esc, w * 2.6);
      const o = fin.p;
      const crece = 0.6 + 0.4 * kPunta;
      if (e.cuerpo === 'lisa' || e.cuerpo === 'sello') triangulo(o, fin.ang, tam * 0.9 * crece, 'pf', color);
      else if (cinta && e.cuerpo !== 'cadena') {
        const b = enLargo(pts, acc, L - largoPunta).p;
        const p1 = rot([0, -w * 0.95], b, fin.ang), p2 = rot([0, w * 0.95], b, fin.ang);
        const pt = o;
        el.push(<path key={`${clave}pc`} d={`M${p1[0]} ${p1[1]}L${pt[0]} ${pt[1]}L${p2[0]} ${p2[1]}Z`} fill={halo ? color : papel} stroke={color} strokeWidth={sw(3.2 * esc)} strokeLinejoin="round" />);
      } else if (e.cuerpo === 'cadena') chevron(o, fin.ang, w * 0.62 * crece, 'pf', 6 * esc);
      else if (e.cuerpo === 'doble') {
        chevron(o, fin.ang, tam * 0.75 * crece, 'pf', w);
      } else chevron(o, fin.ang, tam * 0.7 * crece, 'pf', w);
    }
    if (e.dosPuntas && cuerpoPts.length > 2) {
      const tam = Math.max(18 * esc, w * 2.6);
      chevron(inicio.p, inicio.ang + Math.PI, tam * 0.75, 'pi', w);
    }
    return el;
  };

  // rótulos: tiras de papel apoyadas al lado del trazo, en su punto del recorrido
  const accB = largos(base), LB = accB[accB.length - 1];
  const medioGrosor = cinta ? w * 0.65 : e.cuerpo === 'doble' ? w * 1.9 : Math.max(w * 1.3, 12 * esc);
  const lugarRotulo = (pos: number, lado: 1 | -1, medida: { w: number; h: number }) => {
    // el rótulo sigue la dirección general (la cuerda de ±15 % alrededor de su punto), no la de una onda o un diente
    const c0 = enLargo(base, accB, LB * clamp(pos - 0.15)).p, c1 = enLargo(base, accB, LB * clamp(pos + 0.15)).p;
    const centro = enLargo(base, accB, LB * pos).p, angM = Math.atan2(c1[1] - c0[1], c1[0] - c0[0]);
    let ang = (angM * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    // se apoya AL LADO de la flecha sin taparla: se aleja lo que sobresale el trazo hacia ese lado cerca de su punto (las
    // puntas de una curva, el lazo), más medio grosor, más lo que mide el rótulo en esa dirección (en una flecha
    // empinada, medio ANCHO del rótulo, no medio alto)
    const nx = -Math.sin(angM) * lado, ny = Math.cos(angM) * lado;
    // el del medio mira todo el trazo (como siempre); los demás, solo su vecindad, para no irse lejos por una curva ajena
    // la en L va pegada a su tramo (sus otros tramos son rectos y lo alejarían de más)
    const vecinos = e.cuerpo === 'en_l' ? [] : pos === 0.5 ? base : base.filter((p) => Math.hypot(p[0] - centro[0], p[1] - centro[1]) < LB * 0.3);
    const sobresale = Math.max(0, ...vecinos.map((p) => (p[0] - centro[0]) * nx + (p[1] - centro[1]) * ny));
    // una flecha casi vertical lleva el rótulo derecho (girarlo 14° no lo alinea y solo lo tuerce)
    const giro = Math.abs(ang) > 60 ? 0 : clamp(ang, -14, 14);
    const medio = Math.abs(nx) * medida.w / 2 + Math.abs(ny) * medida.h / 2;
    const sep = sobresale + medioGrosor + 6 * esc + medio + alejaRotulo;
    return { x: centro[0] + nx * sep, y: centro[1] + ny * sep, ang: giro };
  };
  const acusada = estado === 'acusada';
  const tira = (r: { texto: string; pos: number; lado: 1 | -1; en: number; segunda?: string }, i: number) => {
    const kr = tramo(t, r.en, 0.32, 'tenso');
    if (kr <= 0) return null;
    const esc = escalaRotulo ?? escala;
    // medida aproximada de la tira (máquina de escribir: 0,6 em por letra; relleno y borde incluidos)
    const largoLetras = Math.max(r.texto.length * 0.6 * 30, r.segunda ? r.segunda.length * 0.6 * 22 : 0);
    const medida = { w: (largoLetras + 33) * esc, h: (30 * 1.05 + 13 + (r.segunda ? 22 * 1.05 + 4 : 0)) * esc };
    const l = lugarRotulo(r.pos, r.lado, medida);
    const estilo: CSSProperties = {
      position: 'absolute', left: l.x, top: l.y, whiteSpace: 'nowrap',
      transform: `translate(-50%, -50%) translateY(${(1 - kr) * -18 * esc}px) rotate(${l.ang * 0.6 + asienta(t, r.en + 0.32, 1.3, 15, 7)}deg)`,
      opacity: clamp(kr * 3),
      background: papel, color: e.letra ?? e.color, fontFamily: fuente.maquina, fontSize: 30 * esc, lineHeight: 1.05, letterSpacing: '0.03em',
      padding: `${7 * esc}px ${14 * esc}px ${6 * esc}px`,
      boxShadow: `0 ${2 * esc}px ${3 * esc}px rgba(0,0,0,.35), 0 ${8 * esc}px ${16 * esc}px rgba(0,0,0,.22)`,
      borderLeft: `${5 * esc}px solid ${e.color}`,
    };
    return (
      <div key={`r${i}`} style={estilo}>
        {r.texto}
        {/* la segunda línea de la acusada: en tinta del escribano, más chica (quién lo dice, no el dato) */}
        {r.segunda ? <div style={{ fontSize: 22 * esc, color: '#231a12', marginTop: 4 * esc, letterSpacing: '0.06em' }}>{r.segunda}</div> : null}
      </div>
    );
  };
  const enRotulo = rotuloEn ?? en + dura * 0.85;
  const todas = [
    ...(texto ? [{ texto, pos: posRotulo, lado: ladoRotulo, en: enRotulo, segunda: acusada ? segunAcusacion : undefined }] : []),
    ...rotulos.map((r) => ({ texto: r.texto, pos: r.pos, lado: r.lado ?? ladoRotulo, en: r.en ?? en + dura * clamp(r.pos + 0.1) })),
  ];
  // la acusada sin rótulo propio igual dice quién acusa
  if (acusada && !texto) todas.push({ texto: segunAcusacion, pos: 0.5, lado: ladoRotulo, en: enRotulo, segunda: undefined });
  // el «?» del corrector sobre la punta: se escribe a mano después de que la punta llega
  const kPreg = acusada ? tramo(t, en + dura + 0.1, 0.35, 'ligero') : 0;
  const ROJO_CORRECTOR = '#b3261e';
  const pregunta = (() => {
    if (kPreg <= 0) return null;
    const o = fin.p, tam = 64 * esc;
    // encima de la punta, un poco antes de llegar (no tapa la pieza a la que apunta) y siempre hacia arriba de la pantalla
    const nx = -Math.sin(fin.ang), ny = Math.cos(fin.ang);
    const lado = ny > 0 ? -1 : 1;
    const cx = o[0] - Math.cos(fin.ang) * 34 * esc + nx * lado * 50 * esc, cy = o[1] - Math.sin(fin.ang) * 34 * esc + ny * lado * 50 * esc;
    return (
      <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <g transform={`translate(${cx} ${cy}) rotate(8) scale(${tam / 100})`}>
          {/* halo de papel y tinta roja: el mismo par que la flecha */}
          {[[papel, 22], [ROJO_CORRECTOR, 11]].map(([c, sw], j) => (
            <g key={j} fill="none" stroke={c as string} strokeWidth={sw as number} strokeLinecap="round" strokeLinejoin="round">
              <path d="M-26 -28 C-26 -58 26 -60 26 -30 C26 -8 0 -6 0 18" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(kPreg * 1.25)} />
              {kPreg > 0.85 ? <path d="M0 44 L0.5 45" /> : null}
            </g>
          ))}
        </g>
      </svg>
    );
  })();
  const tachaK = estado === 'tachada' && tachaEn !== undefined ? tramo(t, tachaEn, 0.45, 'tenso') : 0;
  const tachaA = enLargo(pts, acc, L * 0.42).p, tachaB = enLargo(pts, acc, L * 0.58).p;
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, opacity: opacidad }}>
      <svg width={1} height={1} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <g opacity={estado === 'no_paso' ? 0.9 : 1}>
          {dibujar(papel, 4.5 * esc, 'h')}
          {dibujar(e.color, 0, 't')}
        </g>
        {tachaK > 0 ? (
          <g stroke={ROJO_CORRECTOR} strokeWidth={7 * esc} strokeLinecap="round" fill="none">
            <path d={`M${tachaA[0] - 10} ${tachaA[1] - 26 * esc} L${mix(tachaA[0] - 10, tachaB[0] + 10, clamp(tachaK * 2))} ${mix(tachaA[1] - 26 * esc, tachaB[1] + 26 * esc, clamp(tachaK * 2))}`} />
            {tachaK > 0.5 ? <path d={`M${tachaB[0] + 10} ${tachaB[1] - 26 * esc} L${mix(tachaB[0] + 10, tachaA[0] - 10, clamp(tachaK * 2 - 1))} ${mix(tachaB[1] - 26 * esc, tachaA[1] + 26 * esc, clamp(tachaK * 2 - 1))}`} /> : null}
          </g>
        ) : null}
      </svg>
      {pregunta}
      {opacidadRotulo <= 0 ? null : opacidadRotulo >= 1 ? todas.map(tira) : <div style={{ opacity: opacidadRotulo }}>{todas.map(tira)}</div>}
      {ramas.map((r, i) => {
        const p0 = enLargo(base, accB, LB * clamp(r.desde)).p;
        return (
          <Flecha key={`rama${i}`} de={p0} a={r.a} tipo={tipo} texto={r.texto} en={r.en ?? en + dura * clamp(r.desde)} dura={r.dura ?? dura * 0.7} peso={peso}
            curva={r.curva ?? 0} hervido={hervido} ladoRotulo={r.ladoRotulo ?? ladoRotulo} escala={escala} escalaRotulo={escalaRotulo} semilla={`${semilla ?? tipo}-rama${i}`} t={t} fps={fps} opacidadRotulo={opacidadRotulo} />
        );
      })}
    </div>
  );
};
