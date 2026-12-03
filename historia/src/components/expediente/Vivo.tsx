import type { CSSProperties } from 'react';
import { Img } from 'remotion';
import { clamp, mix, tramo } from '../../direction/anim';
import { azar } from '../../direction/azar';

/**
 * Fondos vivos y cifras hechas cantidad (DIRECCION_EXPEDIENTE §20.6 y §20.12; notas de Gerson al Ep. 1 A4, 2 de diciembre de
 * 2026). Piezas baratas que se ponen ENCIMA de una imagen plana o entre las capas de un fondo: ninguna usa filtros de SVG
 * (lo caro, ver `AguaViva` en la Mesa), solo degradados, transformaciones y trazos. Todo el azar sale de una semilla.
 *
 * Todas dibujan en una caja `w × h` con el origen arriba a la izquierda; la Mesa las ubica (capas `nubes`, `fuego`,
 * `viento`, `caida`, `reflejo`, `monedas`, `muro` y `equis`).
 */

/** Ruido de valor suave en 1D: `hz` muestras por segundo, interpoladas. Siempre entre 0 y 1; el mismo en cada render. */
export const ruido = (t: number, hz: number, semilla: number): number => {
  const x = t * hz, i = Math.floor(x), f = x - i;
  const a = azar(semilla * 7919 + i).n(), b = azar(semilla * 7919 + i + 1).n();
  const s = f * f * (3 - 2 * f);
  return a + (b - a) * s;
};

/**
 * Nubes que derivan sobre un cielo pintado: manchas blandas (degradados radiales, sin desenfoque) que cruzan despacio y
 * vuelven por el otro lado. `sombra`: en vez de aclarar, oscurecen (sombras de nube sobre la pampa o el mar).
 */
export const Nubes: React.FC<{ t: number; w: number; h: number; n?: number; vx?: number; semilla?: number; color?: string; opacidad?: number; sombra?: boolean }> = ({
  t, w, h, n = 7, vx = 9, semilla = 3, color = '#fff6e6', opacidad = 0.34, sombra = false,
}) => {
  const r = azar(semilla);
  const nubes = Array.from({ length: n }, () => ({ x: r.n(), y: r.rango(0.08, 0.8), ancho: r.rango(0.22, 0.46) * w, alto: r.rango(0.16, 0.34) * h, v: r.rango(0.6, 1.4), a: r.rango(0.55, 1), fase: r.n() * 6.28,
    bultos: Array.from({ length: 4 }, () => ({ dx: r.rango(-0.3, 0.3), dy: r.rango(-0.18, 0.18), k: r.rango(0.45, 0.8) })) }));
  return (
    <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden', mixBlendMode: sombra ? 'multiply' : 'screen', opacity: opacidad }}>
      {nubes.map((c, i) => {
        const largo = w + c.ancho * 1.6;
        const x = ((((c.x * largo + vx * c.v * t) % largo) + largo) % largo) - c.ancho * 0.8;
        const respira = 1 + 0.05 * Math.sin(t * 0.21 + c.fase);
        return (
          <div key={i} style={{ position: 'absolute', left: x, top: c.y * h - c.alto / 2, width: c.ancho, height: c.alto, opacity: c.a, transform: `scale(${respira})` }}>
            {c.bultos.map((b, j) => (
              <div key={j} style={{ position: 'absolute', left: `${(0.5 + b.dx - b.k / 2) * 100}%`, top: `${(0.5 + b.dy - b.k / 2) * 100}%`, width: `${b.k * 100}%`, height: `${b.k * 100}%`,
                background: `radial-gradient(ellipse at center, ${sombra ? '#3a3440' : color} 0%, ${sombra ? '#3a344088' : `${color}88`} 38%, transparent 70%)` }} />
            ))}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Luz de fuego que vibra (hornos, fogatas, antorchas; §20.6: «toda fogata lleva luz que vibra»). Un resplandor ancho que
 * baña lo de alrededor y un núcleo chico; la intensidad sale de dos ruidos (uno lento que respira y otro rápido que
 * parpadea), con semilla. La caja es el alcance del resplandor; el fuego está en su centro. `chispas`: pavesas que suben.
 */
export const Fuego: React.FC<{ t: number; w: number; h: number; semilla?: number; color?: string; fuerza?: number; chispas?: number }> = ({ t, w, h, semilla = 5, color = '#ffb347', fuerza = 1, chispas = 0 }) => {
  const lento = ruido(t, 1.3, semilla), rapido = ruido(t, 9, semilla + 1), golpe = ruido(t, 3.1, semilla + 2);
  const k = clamp(0.62 + 0.2 * lento + 0.16 * rapido + 0.1 * (golpe > 0.8 ? 1 : 0)) * fuerza;
  const corre = { x: (ruido(t, 2.2, semilla + 3) - 0.5) * w * 0.035, y: (ruido(t, 2.7, semilla + 4) - 0.5) * h * 0.03 };
  const r = azar(semilla + 9);
  const pavesas = Array.from({ length: chispas }, () => ({ x: r.rango(-0.08, 0.08), v: r.rango(0.14, 0.3), per: r.rango(1.6, 3.4), fase: r.n(), s: r.rango(2.5, 5.5), vaiven: r.rango(0.01, 0.05) }));
  return (
    <div style={{ position: 'relative', width: w, height: h, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, mixBlendMode: 'screen', opacity: 0.55 * k, transform: `translate(${corre.x}px, ${corre.y}px) scale(${0.94 + 0.1 * lento})`,
        background: `radial-gradient(ellipse at center, ${color} 0%, ${color}88 22%, ${color}33 48%, transparent 70%)` }} />
      <div style={{ position: 'absolute', left: '36%', top: '36%', width: '28%', height: '28%', mixBlendMode: 'screen', opacity: 0.8 * k, transform: `scale(${0.85 + 0.3 * rapido})`,
        background: 'radial-gradient(ellipse at center, #fff3c4 0%, #ffd27acc 30%, transparent 70%)' }} />
      {pavesas.map((p, i) => {
        const u = (((t / p.per + p.fase) % 1) + 1) % 1;
        return <div key={i} style={{ position: 'absolute', left: w * (0.5 + p.x + p.vaiven * Math.sin(u * 9 + i)), top: h * (0.5 - u * p.v * 1.6), width: p.s, height: p.s, borderRadius: '50%',
          background: '#ffe08a', opacity: (1 - u) * (u < 0.1 ? u * 10 : 1) * 0.9, mixBlendMode: 'screen' }} />;
      })}
    </div>
  );
};

/**
 * Viento en la pampa: polvo con estela y briznas de pasto que cruzan, por rachas (la velocidad y la opacidad suben y bajan
 * juntas). `vel` en px/s (negativa: hacia la izquierda).
 */
export const Viento: React.FC<{ t: number; w: number; h: number; n?: number; vel?: number; semilla?: number; color?: string; briznas?: number; opacidad?: number }> = ({
  t, w, h, n = 40, vel = 260, semilla = 8, color = '#e9dcc0', briznas = 8, opacidad = 0.7,
}) => {
  const r = azar(semilla);
  const racha = 0.45 + 0.55 * ruido(t, 0.45, semilla + 30);                  // el viento llega por rachas
  const corrido = vel * (t * 0.62 + 0.38 * (t + 1.9 * Math.sin(t * 0.45)));  // el polvo acelera y frena con la racha
  const largo = w + 300;
  const motas = Array.from({ length: n }, () => ({ x: r.n() * largo, y: r.rango(0.06, 0.96), v: r.rango(0.6, 1.5), s: r.rango(1.4, 3.6), est: r.rango(18, 70), a: r.rango(0.25, 0.9), fase: r.n() * 6.28, onda: r.rango(4, 18) }));
  const pastos = Array.from({ length: briznas }, () => ({ x: r.n() * largo, y: r.rango(0.3, 0.95), v: r.rango(0.5, 0.95), l: r.rango(16, 34), giro: r.rango(1.5, 4), fase: r.n() * 6.28, a: r.rango(0.5, 0.95) }));
  const dir = Math.sign(vel) || 1;
  return (
    <svg width={w} height={h} style={{ display: 'block', overflow: 'hidden', opacity: opacidad }}>
      {motas.map((p, i) => {
        const x = ((((p.x + corrido * p.v) % largo) + largo) % largo) - 150;
        const y = p.y * h + p.onda * Math.sin(x * 0.006 + p.fase + t * 0.5);
        const y0 = p.y * h + p.onda * Math.sin((x - dir * p.est) * 0.006 + p.fase + t * 0.5);
        return <line key={i} x1={x - dir * p.est * racha} y1={y0} x2={x} y2={y} stroke={color} strokeOpacity={p.a * racha} strokeWidth={p.s} strokeLinecap="round" />;
      })}
      {pastos.map((p, i) => {
        const x = ((((p.x + corrido * p.v) % largo) + largo) % largo) - 150;
        const y = p.y * h - 26 * Math.abs(Math.sin(x * 0.004 + p.fase));    // rebota contra el suelo mientras rueda
        const ang = (x * p.giro * 0.02 + p.fase) * 57.3;
        return <path key={`b${i}`} d={`M${-p.l / 2} 0 Q0 ${-p.l * 0.3} ${p.l / 2} 0`} transform={`translate(${x} ${y}) rotate(${ang})`} fill="none" stroke="#c9b178" strokeOpacity={p.a * (0.5 + 0.5 * racha)} strokeWidth={2.4} strokeLinecap="round" />;
      })}
    </svg>
  );
};

/**
 * Piedritas y tierra que caen (la mina en malas condiciones, §20.6): cada piedra sale de la franja de arriba, cae con
 * gravedad, gira y desaparece al tocar el piso (el borde de abajo de la caja), y vuelve a salir tras su espera; los hilos
 * de tierra fina caen a su lado. `rachas`: segundos de una caída más fuerte (un crujido), que multiplica la cantidad.
 */
export const Caida: React.FC<{ t: number; w: number; h: number; n?: number; semilla?: number; color?: string; hilos?: number; rachas?: number[] }> = ({ t, w, h, n = 14, semilla = 4, color = '#8a7458', hilos = 3, rachas = [] }) => {
  const r = azar(semilla);
  const g = 1500;                                         // px/s²: una piedra chica cae 600 px en ~0,9 s
  const fuerte = rachas.reduce((m, a) => Math.max(m, tramo(t, a, 0.15, 'tenso') * (1 - tramo(t, a + 0.9, 0.8, 'natural'))), 0);
  const piedras = Array.from({ length: n }, (_, i) => ({ x: r.rango(0.04, 0.96), per: r.rango(1.7, 4.6), fase: r.n(), s: r.rango(4, 11), vx: r.rango(-26, 26), giro: r.rango(-500, 500), tono: r.rango(0.75, 1.15), extra: i >= n * 0.45 }));
  const tierra = Array.from({ length: hilos }, () => ({ x: r.rango(0.1, 0.9), per: r.rango(3.5, 7), fase: r.n(), dura: r.rango(0.9, 1.8), ancho: r.rango(3, 7) }));
  const tCae = Math.sqrt((2 * h) / g);
  return (
    <svg width={w} height={h} style={{ display: 'block', overflow: 'hidden' }}>
      {tierra.map((q, i) => {
        const u = ((((t + q.fase * q.per) % q.per) + q.per) % q.per);
        if (u > q.dura + tCae) return null;
        const y1 = Math.min(h, 0.5 * g * u * u), y0 = u > q.dura ? Math.min(h, 0.5 * g * (u - q.dura) * (u - q.dura)) : 0;
        if (y1 - y0 < 2) return null;
        return <g key={`t${i}`} opacity={0.5}>
          <line x1={q.x * w} y1={y0} x2={q.x * w + 3 * Math.sin(t * 7 + i)} y2={y1} stroke={color} strokeWidth={q.ancho} strokeDasharray="2 7" strokeDashoffset={-u * 420} strokeLinecap="round" />
          <line x1={q.x * w + 2} y1={y0} x2={q.x * w + 2} y2={y1} stroke="#d9c8a6" strokeOpacity={0.5} strokeWidth={q.ancho * 0.5} strokeDasharray="1 9" strokeDashoffset={-u * 300} strokeLinecap="round" />
        </g>;
      })}
      {piedras.map((p, i) => {
        if (p.extra && fuerte < 0.2) return null;        // la mitad de las piedras solo cae en las rachas
        const u = ((((t + p.fase * p.per) % p.per) + p.per) % p.per);
        if (u > tCae + 0.25) return null;
        const y = Math.min(h - p.s, 0.5 * g * u * u);
        const rebote = u > tCae ? Math.max(0, 18 * Math.sin(((u - tCae) / 0.25) * Math.PI)) : 0;
        const op = u > tCae ? 1 - (u - tCae) / 0.25 : clamp(u * 12);
        return <rect key={i} x={-p.s / 2} y={-p.s * 0.4} width={p.s} height={p.s * 0.8} rx={p.s * 0.28} transform={`translate(${p.x * w + p.vx * u} ${y - rebote}) rotate(${p.giro * u})`}
          fill={color} opacity={op} style={{ filter: `brightness(${p.tono})` }} />;
      })}
    </svg>
  );
};

/**
 * El reflejo de la luna (o de un farol) sobre el agua: una columna de rayas horizontales que vibran, cada una con su
 * ancho, su corrimiento y su brillo; más anchas cerca de la orilla (abajo). La caja es la columna del reflejo.
 */
export const Reflejo: React.FC<{ t: number; w: number; h: number; n?: number; semilla?: number; color?: string; opacidad?: number }> = ({ t, w, h, n = 16, semilla = 6, color = '#f4ecd0', opacidad = 0.8 }) => {
  const r = azar(semilla);
  const rayas = Array.from({ length: n }, (_, i) => ({ y: (i + r.rango(0.1, 0.9)) / n, k: r.rango(0.45, 1), v: r.rango(0.5, 1.5), fase: r.n() * 6.28, hz: r.rango(1.6, 3.4) }));
  return (
    <div style={{ position: 'relative', width: w, height: h, mixBlendMode: 'screen', opacity: opacidad, pointerEvents: 'none' }}>
      {rayas.map((q, i) => {
        const abre = mix(0.3, 1, q.y);                    // la columna se abre hacia la orilla
        const ancho = w * abre * q.k * (0.55 + 0.45 * Math.sin(t * q.v * 1.9 + q.fase));
        const dx = w * 0.12 * abre * Math.sin(t * q.v * 1.3 + q.fase * 2);
        const brillo = 0.35 + 0.65 * ruido(t, q.hz, semilla + i);
        const alto = Math.max(2, (h / n) * 0.34);
        return <div key={i} style={{ position: 'absolute', left: w / 2 + dx - Math.abs(ancho) / 2, top: q.y * h, width: Math.abs(ancho), height: alto, borderRadius: alto,
          background: `linear-gradient(to right, transparent, ${color} 30%, ${color} 70%, transparent)`, opacity: brillo }} />;
      })}
    </div>
  );
};

/** Una moneda dibujada (oro o plata), de canto variable: `giro` 0–1 es la fase de la vuelta (se ve como elipse que se abre y se cierra). */
const Moneda: React.FC<{ d: number; giro: number; plata?: boolean }> = ({ d, giro, plata = false }) => {
  const ancho = Math.max(0.16, Math.abs(Math.cos(giro * Math.PI * 2)));
  const [luz, base, canto] = plata ? ['#f2f4f5', '#b9bec2', '#70767b'] : ['#ffe9a3', '#e2b23a', '#8a6414'];
  return (
    <svg width={d} height={d} viewBox="-52 -52 104 104" style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(2px 4px 2px rgba(0,0,0,.45))' }}>
      <g transform={`scale(${ancho} 1)`}>
        <circle r={48} fill={base} stroke={canto} strokeWidth={6} />
        <circle r={33} fill="none" stroke={canto} strokeWidth={3} opacity={0.7} />
        <path d="M-22 -30 A38 38 0 0 1 22 -30" fill="none" stroke={luz} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
      </g>
    </svg>
  );
};

/**
 * Lluvia de monedas de un punto a otro (el cobro exagerado: muchas moneditas por una mula, §20.12). Salen de la caja `de`
 * (centro y radio de dispersión), vuelan en arco hasta `a` girando, y al llegar se apilan en un montón que crece.
 * Coordenadas dentro de la caja `w × h` de la capa. `dura`: cuánto tarda en salir la última; cada vuelo dura `vuelo`.
 */
export const LluviaMonedas: React.FC<{ t: number; en: number; w: number; h: number; de: [number, number]; a: [number, number]; n?: number; dura?: number; vuelo?: number; tam?: number; abre?: number;
  semilla?: number; plata?: boolean; monton?: boolean; hasta?: number }> = ({ t, en, w, h, de, a, n = 60, dura = 3, vuelo = 0.75, tam = 34, abre = 60, semilla = 12, plata = false, monton = true, hasta }) => {
  if (t < en) return null;
  const sale = hasta === undefined ? 1 : 1 - tramo(t, hasta, 0.5, 'natural');
  if (sale <= 0) return null;
  const r = azar(semilla);
  const ms = Array.from({ length: n }, (_, i) => ({ t0: en + (dura * (i + r.rango(-0.4, 0.4))) / n, ox: r.rango(-abre, abre), oy: r.rango(-abre * 0.5, abre * 0.5), alto: r.rango(90, 240), giro: r.rango(1.2, 3), fase: r.n(),
    px: r.rango(-1, 1), py: r.n(), s: r.rango(0.8, 1.15) }));
  return (
    <div style={{ position: 'relative', width: w, height: h, pointerEvents: 'none', opacity: sale }}>
      {ms.map((m, i) => {
        const k = clamp((t - m.t0) / vuelo);
        if (k <= 0) return null;
        const llego = k >= 1;
        if (llego && !monton) return null;
        const e = k * k * (3 - 2 * k) * 0.35 + k * 0.65;   // casi parejo, con una salida y una llegada blandas
        // el montón: una pirámide baja alrededor de `a` (las primeras abajo y más abiertas)
        const fila = Math.floor(Math.sqrt(i / 2.2)), xm = a[0] + m.px * Math.max(10, (tam * 2.6 * Math.sqrt(n)) / 6 - fila * tam * 0.2) , ym = a[1] - m.py * Math.min(tam * 3.2, tam * 0.11 * Math.sqrt(i) * 3);
        const x = llego ? xm : mix(de[0] + m.ox, xm, e);
        const y = llego ? ym : mix(de[1] + m.oy, ym, e) - m.alto * 4 * k * (1 - k);
        const cae = llego ? clamp((t - m.t0 - vuelo) / 0.18) : 0;
        return (
          <div key={i} style={{ position: 'absolute', left: x - (tam * m.s) / 2, top: y - (tam * m.s) / 2 + (llego ? 3 * Math.sin(cae * Math.PI) : 0), opacity: clamp(k * 6), zIndex: llego ? i : 1000 + i }}>
            <Moneda d={tam * m.s} giro={llego ? 0.02 + 0.06 * m.fase : m.fase + k * m.giro} plata={plata} />
          </div>
        );
      })}
    </div>
  );
};

/**
 * Una cifra hecha cantidad (§20.12: «cien millones en plata son muchas barras, no una»): un muro de `cols` × `filas`
 * copias de `src` que se levanta de abajo hacia arriba, hilera por hilera (trabadas como ladrillos), mientras el encuadre
 * se aleja (`aleja` > 1: empieza así de cerca y termina a escala 1), para que el muro no deje de crecer. Anclado abajo al centro.
 */
export const Muro: React.FC<{ t: number; en: number; dura: number; w: number; src: string; cols: number; filas: number; aspecto?: number; aleja?: number; semilla?: number; hueco?: number }> = ({
  t, en, dura, w, src, cols, filas, aspecto = 2.6, aleja = 2.4, semilla = 21, hueco = 0.06,
}) => {
  if (t < en) return null;
  const r = azar(semilla);
  const cw = w / cols, ch = cw / aspecto;
  const total = cols * filas;
  const k = tramo(t, en, dura, 'pesado');
  const hechas = k * total;
  const esc = mix(aleja, 1, tramo(t, en, dura, 'solemne'));
  const brillo = Array.from({ length: total }, () => r.rango(0.82, 1.08));
  return (
    <div style={{ position: 'relative', width: w, height: ch * filas, transform: `scale(${esc})`, transformOrigin: '50% 100%' }}>
      {Array.from({ length: total }, (_, i) => {
        if (i > hechas + 1) return null;
        const fila = Math.floor(i / cols), col = i % cols;
        const kk = clamp(hechas - i);
        if (kk <= 0) return null;
        const x = col * cw + (fila % 2 ? cw / 2 : 0) - cw / 4;    // hileras trabadas, como ladrillos
        return <Img key={i} src={src} style={{ position: 'absolute', left: x + cw * hueco * 0.5, top: (filas - 1 - fila) * ch - (1 - kk) * ch * 1.4, width: cw * (1 - hueco), height: ch * (1 - hueco),
          objectFit: 'contain', opacity: clamp(kk * 3), filter: `brightness(${brillo[i]})` }} />;
      })}
    </div>
  );
};

/**
 * La X de recorte (§ nota 35: «tachados con una X de recorte o periódico»): dos tiras de papel rasgado que se pegan una
 * tras otra sobre la pieza; con `quita`, se despegan y caen. La caja `w × h` es la de la pieza que se tacha. El paso de
 * color a gris de lo tachado lo hace la pieza (`apaga` en la Mesa, `gris` en el Riel).
 */
export const Equis: React.FC<{ t: number; en: number; w: number; h: number; quita?: number; color?: string; semilla?: number; grosor?: number }> = ({ t, en, w, h, quita, color = '#b3261e', semilla = 17, grosor }) => {
  if (t < en) return null;
  const sale = quita === undefined ? 0 : tramo(t, quita, 0.55, 'tenso');
  if (sale >= 1) return null;
  const r = azar(semilla);
  const g = grosor ?? Math.max(18, Math.min(w, h) * 0.16);
  const largo = Math.hypot(w, h) * 0.98;
  const ang = (Math.atan2(h, w) * 180) / Math.PI;
  const tira = (i: number) => {
    // borde rasgado: un polígono con dientes irregulares arriba y abajo
    const n = 14;
    const arriba = Array.from({ length: n + 1 }, (_, j) => `${((j / n) * 100).toFixed(1)}% ${r.rango(0, 16).toFixed(1)}%`);
    const abajo = Array.from({ length: n + 1 }, (_, j) => `${(100 - (j / n) * 100).toFixed(1)}% ${r.rango(84, 100).toFixed(1)}%`);
    const k = tramo(t, en + i * 0.16, 0.14, 'tenso');
    if (k <= 0) return null;
    const estilo: CSSProperties = { position: 'absolute', left: w / 2 - largo / 2, top: h / 2 - g / 2, width: largo, height: g,
      transform: `translate(${sale * (i ? 40 : -30)}px, ${sale * sale * 260}px) rotate(${(i ? -ang : ang) + sale * (i ? 28 : -22)}deg) scale(${mix(1.5, 1, k)})`, opacity: clamp(k * 3) * (1 - sale * sale),
      filter: 'drop-shadow(2px 5px 3px rgba(0,0,0,.5))' };
    return (
      <div key={i} style={estilo}>
        <div style={{ position: 'absolute', inset: 0, background: color, clipPath: `polygon(${[...arriba, ...abajo].join(', ')})` }}>
          <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 3px, transparent 3px 9px)' }} />
        </div>
      </div>
    );
  };
  return <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, pointerEvents: 'none' }}>{tira(0)}{tira(1)}</div>;
};
