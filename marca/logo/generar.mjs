// Generador del logo del canal «Ni Medio Peso».
// Uso: node generar.mjs            → escribe svg/ y png/
//      node generar.mjs --hoja DIR → además escribe las hojas de revisión en DIR
// Todo sale de este archivo: geometría, luz, relieve y textura. Semilla fija (sin Math.random).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import opentype from 'opentype.js';
import * as topojson from 'topojson-client';

const require = createRequire(import.meta.url);
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const SEMILLA = 1821;

// ───────────── utilidades ─────────────
function makeRng(seed) {
  let a = seed >>> 0;
  const rng = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.range = (a, b) => a + (b - a) * rng();
  return rng;
}
const f2 = n => +n.toFixed(2);
const RAD = Math.PI / 180;

// ───────────── decisiones cerradas (versión 1) ─────────────
const R = 100;                                   // radio de la moneda
const MORD = { d: 60, ang: -20, r: 88 };         // mordida: círculo que se resta
const BX = MORD.d * Math.cos(MORD.ang * RAD), BY = MORD.d * Math.sin(MORD.ang * RAD);
const C = {                                      // paleta: una sola familia de oro
  brillo: '#FFF6C4', claro: '#F6D86A', oro: '#D4A62A', relieve: '#A9811B',
  sombra: '#8A6712', contorno: '#6B4F0B', hondo: '#3F2C04', texto: '#4A3508',
};
// Una sola fuente de luz: arriba a la izquierda. L apunta HACIA la luz (y crece hacia abajo).
const Ln = Math.hypot(0.62, 0.78), LX = -0.62 / Ln, LY = -0.78 / Ln;

// Cachitos: intersección de los dos círculos.
const aI = (R * R - MORD.r * MORD.r + MORD.d * MORD.d) / (2 * MORD.d);
const hI = Math.sqrt(R * R - aI * aI);
const ux = Math.cos(MORD.ang * RAD), uy = Math.sin(MORD.ang * RAD);
const P_ABAJO = [aI * ux - hI * uy, aI * uy + hI * ux];    // cachito de abajo a la derecha
const P_ARRIBA = [aI * ux + hI * uy, aI * uy - hI * ux];   // cachito de arriba
const LUNA = `M${f2(P_ABAJO[0])} ${f2(P_ABAJO[1])}A${R} ${R} 0 1 1 ${f2(P_ARRIBA[0])} ${f2(P_ARRIBA[1])}` +
  `A${MORD.r} ${MORD.r} 0 0 0 ${f2(P_ABAJO[0])} ${f2(P_ABAJO[1])}Z`;

// ───────────── mapa ─────────────
// v1 usaba k=2.2 y dx=-27; con eso Colombia y Tierra del Fuego se salían del campo (r=83).
const PROY = { k: 2.0, lon0: -60, lat0: -21, dx: -25, dy: 1 };
const proy = ([lon, lat]) => [(lon - PROY.lon0) * PROY.k + PROY.dx, -(lat - PROY.lat0) * PROY.k + PROY.dy];
const SUDAMERICA = ['170', '862', '328', '740', '218', '604', '076', '068', '600', '152', '032', '858'];

function simplificar(pts, tol) {                  // Douglas-Peucker
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const pila = [[0, pts.length - 1]];
  while (pila.length) {
    const [a, b] = pila.pop();
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-9;
    let max = 0, im = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / len;
      if (d > max) { max = d; im = i; }
    }
    if (max > tol && im > 0) { keep[im] = 1; pila.push([a, im], [im, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
function catmull(pts, cerrado, t = 0.5) {         // Catmull-Rom → Bézier cúbicas
  const n = pts.length;
  if (n < 3) return 'M' + pts.map(p => `${f2(p[0])} ${f2(p[1])}`).join('L');
  const g = i => cerrado ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f2(pts[0][0])} ${f2(pts[0][1])}`;
  const fin = cerrado ? n : n - 1;
  for (let i = 0; i < fin; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3];
    d += `C${f2(c1[0])} ${f2(c1[1])} ${f2(c2[0])} ${f2(c2[1])} ${f2(p2[0])} ${f2(p2[1])}`;
  }
  return d + (cerrado ? 'Z' : '');
}
function simplificarAnillo(a, tol) {                // anillo cerrado: se parte en el punto más lejano
  let im = 0, max = 0;
  a.forEach((q, i) => { const d = Math.hypot(q[0] - a[0][0], q[1] - a[0][1]); if (d > max) { max = d; im = i; } });
  const m1 = simplificar(a.slice(0, im + 1), tol), m2 = simplificar([...a.slice(im), a[0]], tol);
  return [...m1.slice(0, -1), ...m2.slice(0, -1)];
}
const areaPol = p => Math.abs(p.reduce((s, q, i) => { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0) / 2);

function construirMapa(tol) {
  const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-50m.json'), 'utf8'));
  const geos = topo.objects.countries.geometries.filter(g => SUDAMERICA.includes(String(g.id)));
  const tierra = topojson.merge(topo, geos);                       // MultiPolygon
  const anillos = tierra.coordinates.map(pol => pol[0].slice(0, -1).map(proy))
    .filter(a => areaPol(a) > 10);                                 // fuera islas chicas
  const dTierra = anillos.map(a => catmull(simplificarAnillo(a, tol), true)).join('');
  const sub = { type: 'GeometryCollection', geometries: geos };
  const malla = topojson.mesh(topo, sub, (a, b) => a !== b);       // fronteras interiores
  const dFronteras = malla.coordinates.map(l => catmull(simplificar(l.map(proy), Math.min(tol, 0.6)), false)).join('');
  const mayor = anillos.reduce((m, a) => areaPol(a) > areaPol(m) ? a : m);
  const dContinente = catmull(simplificarAnillo(mayor, tol), true);   // solo tierra firme, para el modelado interior
  return { dTierra, dFronteras, dContinente };
}

// ───────────── la moneda ─────────────
// opciones: detalle 'completo' | 'mini' | 'plano'; id = prefijo de ids
function moneda({ detalle = 'completo', id = 'm' } = {}) {
  const rng = makeRng(SEMILLA);
  const mini = detalle === 'mini', plano = detalle === 'plano';
  const mapa = construirMapa(mini ? 1.3 : 0.95);
  const u = s => `url(#${id}-${s})`;
  // degradado de Lambert para un bisel circular: la normal es radial, así que el
  // producto con la luz es lineal en la posición → un degradado lineal lo da exacto.
  const bisel = (nombre, cx, cy, r, haciaAfuera, stops) => {
    const s = haciaAfuera ? 1 : -1;
    return `<linearGradient id="${id}-${nombre}" gradientUnits="userSpaceOnUse" x1="${f2(cx + s * r * LX)}" y1="${f2(cy + s * r * LY)}" x2="${f2(cx - s * r * LX)}" y2="${f2(cy - s * r * LY)}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  };
  const rampa = [[0, C.brillo], [0.22, C.claro], [0.5, C.oro], [0.78, C.sombra], [1, '#5A4108']];
  const rampaSuave = [[0, C.claro], [0.45, '#DDB238'], [1, '#B98D1E']];

  if (plano) {                                    // masas solas, para la hoja de jerarquía
    return `<defs><clipPath id="${id}-luna"><path d="${LUNA}"/></clipPath></defs>
<path d="${LUNA}" fill="${C.oro}" stroke="${C.contorno}" stroke-width="2.4" stroke-linejoin="round"/>
<g clip-path="${u('luna')}"><circle r="83" fill="none" stroke="${C.contorno}" stroke-width="1"/><path d="${mapa.dTierra}" fill="${C.relieve}"/></g>`;
  }

  const wB = mini ? 8 : 6;                        // ancho del corte de la mordida
  const rCampo = mini ? 84 : 83;
  let defs = `
<clipPath id="${id}-luna"><path d="${LUNA}"/></clipPath>
<clipPath id="${id}-clipCampo"><circle r="${rCampo}"/></clipPath>
<clipPath id="${id}-tierra"><path d="${mapa.dTierra}"/></clipPath>
${bisel('afuera', 0, 0, R, true, rampa)}
${bisel('adentro', 0, 0, R, false, rampa)}
${bisel('lomo', 0, 0, R, true, [[0, '#FBE694'], [0.4, '#E3B93A'], [1, '#B4881C']])}
${bisel('campo', 0, 0, R, true, [[0, '#F8DC78'], [0.5, '#E0B437'], [1, '#C3961F']])}
${bisel('corte', BX, BY, MORD.r, false, [[0, '#F8DE7C'], [0.28, '#D2A52B'], [0.6, '#93701A'], [1, '#573F08']])}
${bisel('tierraAlta', 0, 0, R, true, [[0, '#BC9122'], [0.5, C.relieve], [1, '#876510']])}
<radialGradient id="${id}-perla" cx="0.5" cy="0.5" r="0.5" fx="${f2(0.5 + LX * 0.3)}" fy="${f2(0.5 + LY * 0.3)}"><stop offset="0" stop-color="${C.brillo}"/><stop offset="0.35" stop-color="${C.claro}"/><stop offset="0.75" stop-color="#C2951F"/><stop offset="1" stop-color="${C.contorno}"/></radialGradient>
<radialGradient id="${id}-halo" cx="0" cy="0" r="150" gradientUnits="userSpaceOnUse"><stop offset="0.6" stop-color="#FFD768" stop-opacity="0.34"/><stop offset="1" stop-color="#FFD768" stop-opacity="0"/></radialGradient>
<linearGradient id="${id}-lustre" gradientUnits="userSpaceOnUse" x1="-80" y1="-60" x2="40" y2="90"><stop offset="0" stop-color="#FFF8D0" stop-opacity="0"/><stop offset="0.3" stop-color="#FFF8D0" stop-opacity="0.34"/><stop offset="0.42" stop-color="#FFF8D0" stop-opacity="0.05"/><stop offset="0.55" stop-color="#FFF8D0" stop-opacity="0.16"/><stop offset="0.7" stop-color="#FFF8D0" stop-opacity="0"/></linearGradient>
<filter id="${id}-b05" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.5"/></filter>
<filter id="${id}-b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.1"/></filter>
<filter id="${id}-b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="${id}-b4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="${id}-b12" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="${id}-grano" filterUnits="userSpaceOnUse" x="-102" y="-102" width="204" height="204">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${SEMILLA + 1}" result="n"/>
  <feDiffuseLighting in="n" surfaceScale="1.1" lighting-color="#fff" result="l"><feDistantLight azimuth="232" elevation="58"/></feDiffuseLighting>
  <feColorMatrix in="l" type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.10  0 0 0 0 0  -1.5 0 0 0 1.32"/>
  <feComposite in2="SourceAlpha" operator="in"/></filter>
<filter id="${id}-patina" filterUnits="userSpaceOnUse" x="-102" y="-102" width="204" height="204">
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="${SEMILLA + 2}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.22  0 0 0 0 0.02  2.6 0 0 0 -1.25"/>
  <feComposite in2="SourceAlpha" operator="in"/></filter>`;

  // ── sombras fuera de la moneda (contacto + ambiente) ──
  const sombras = mini ? '' : `
<g id="${id}-atmosfera">
  <path d="${LUNA}" transform="translate(7 15)" fill="#2B1B02" opacity="0.2" filter="${u('b12')}"/>
  <path d="${LUNA}" transform="translate(3.2 6.5)" fill="#2B1B02" opacity="0.42" filter="${u('b4')}"/>
  <path d="${LUNA}" transform="translate(1 2.2)" fill="#1E1302" opacity="0.5" filter="${u('b1')}"/>
</g>`;

  // ── canto ──
  const estrias = [];
  if (!mini) for (let i = 0; i < 240; i++) {
    const a = i / 240 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    estrias.push(`M${f2(97.2 * c)} ${f2(97.2 * s)}L${f2(99.7 * c)} ${f2(99.7 * s)}`);
  }
  const canto = mini ? `
<circle r="${R}" fill="${u('campo')}"/>
<circle r="92.5" fill="none" stroke="${u('lomo')}" stroke-width="15"/>
<circle r="96.5" fill="none" stroke="${u('afuera')}" stroke-width="7"/>
<circle r="86.5" fill="none" stroke="${u('adentro')}" stroke-width="5"/>` : `
<circle r="${R}" fill="${u('campo')}"/>
<circle r="96.4" fill="none" stroke="${u('lomo')}" stroke-width="3.6"/>
<circle r="98.6" fill="none" stroke="${u('afuera')}" stroke-width="2.8"/>
<path d="${estrias.join('')}" stroke="${C.hondo}" stroke-width="0.45" opacity="0.28"/>
<circle r="93.9" fill="none" stroke="${u('adentro')}" stroke-width="1.8"/>
<circle r="89" fill="none" stroke="#B88C1D" stroke-width="8"/>
<circle r="89" fill="none" stroke="${u('adentro')}" stroke-width="8" opacity="0.38"/>
<circle r="84" fill="none" stroke="${u('afuera')}" stroke-width="1.1"/>
<circle r="83" fill="none" stroke="${u('adentro')}" stroke-width="1"/>
<circle r="95.2" fill="none" stroke="${C.brillo}" stroke-width="0.5" opacity="0.5" stroke-dasharray="150 480" stroke-dashoffset="-322"/>
<circle r="99.1" fill="none" stroke="#FFB648" stroke-width="0.9" opacity="0.55" stroke-dasharray="120 503" stroke-dashoffset="-12" filter="${u('b05')}"/>`;

  // ── perlitas ──
  let perlas = '';
  if (!mini) {
    defs += `<g id="${id}-p"><ellipse cx="${f2(-LX * 0.9)}" cy="${f2(-LY * 0.9)}" rx="2.9" ry="2.9" fill="${C.hondo}" opacity="0.55"/><circle r="2.6" fill="${u('perla')}"/><circle cx="${f2(LX * 1.05)}" cy="${f2(LY * 1.05)}" r="0.62" fill="#FFFDF0" opacity="0.9"/></g>`;
    for (let i = 0; i < 60; i++) {
      const a = (i + 0.5) / 60 * Math.PI * 2;
      perlas += `<use href="#${id}-p" x="${f2(89 * Math.cos(a))}" y="${f2(89 * Math.sin(a))}"/>`;
    }
  }

  // ── campo y mapa (bajorrelieve: la tierra sobresale poco del campo) ──
  const e = mini ? 1.5 : 0.85;                     // desplazamiento del bisel del mapa
  const campo = `
<g clip-path="${u('clipCampo')}">
  <circle r="${rCampo}" fill="${u('campo')}"/>
  ${mini ? '' : `<circle r="${rCampo}" fill="none" stroke="${C.hondo}" stroke-width="5" opacity="0.5" transform="translate(${f2(-LX * 2.4)} ${f2(-LY * 2.4)})" filter="${u('b2')}"/>
  <circle r="${rCampo}" fill="none" stroke="${C.brillo}" stroke-width="3" opacity="0.55" transform="translate(${f2(LX * 1.6)} ${f2(LY * 1.6)})" filter="${u('b1')}"/>
  <rect x="-100" y="-100" width="200" height="200" fill="${u('lustre')}"/>`}
  ${mini ? '' : `<path d="${mapa.dTierra}" transform="translate(${f2(-LX * 2.6)} ${f2(-LY * 2.6)})" fill="${C.hondo}" opacity="0.5" filter="${u('b1')}"/>`}
  <path d="${mapa.dTierra}" transform="translate(${f2(-LX * e)} ${f2(-LY * e)})" fill="${C.hondo}" stroke="${C.hondo}" stroke-width="${mini ? 1.6 : 1.3}" stroke-linejoin="round"/>
  <path d="${mapa.dTierra}" transform="translate(${f2(LX * e)} ${f2(LY * e)})" fill="#FBE596" stroke="#FBE596" stroke-width="1.1" stroke-linejoin="round" opacity="${mini ? 0 : 1}"/>
  <path d="${mapa.dTierra}" fill="${u('tierraAlta')}" stroke="${u('tierraAlta')}" stroke-width="1" stroke-linejoin="round"/>
  ${mini ? '' : `<g clip-path="${u('tierra')}">
    <path d="${mapa.dContinente}" fill="none" stroke="#FFE68A" stroke-width="2.2" opacity="0.75" transform="translate(${f2(-LX * 1.1)} ${f2(-LY * 1.1)})" filter="${u('b05')}"/>
    <path d="${mapa.dContinente}" fill="none" stroke="${C.hondo}" stroke-width="2.6" opacity="0.6" transform="translate(${f2(LX * 1.2)} ${f2(LY * 1.2)})" filter="${u('b05')}"/>
    <path d="${mapa.dFronteras}" fill="none" stroke="#FFE08A" stroke-width="0.55" opacity="0.8" transform="translate(${f2(-LX * 0.5)} ${f2(-LY * 0.5)})" stroke-linecap="round"/>
    <path d="${mapa.dFronteras}" fill="none" stroke="${C.hondo}" stroke-width="0.7" opacity="0.85" stroke-linecap="round"/>
  </g>`}
</g>`;

  // ── textura de metal acuñado y desgaste ──
  let desgaste = '';
  if (!mini) {
    const rayas = [];
    for (let i = 0; i < 16; i++) {
      const a = rng.range(0, Math.PI * 2), r = Math.sqrt(rng()) * 92, x = r * Math.cos(a), y = r * Math.sin(a);
      const dir = -38 * RAD + rng.range(-0.5, 0.5), len = rng.range(2.5, 8);
      rayas.push(`M${f2(x)} ${f2(y)}l${f2(len * Math.cos(dir))} ${f2(len * Math.sin(dir))}`);
    }
    desgaste = `
<rect x="-100" y="-100" width="200" height="200" filter="${u('patina')}" opacity="0.3"/>
<rect x="-100" y="-100" width="200" height="200" filter="${u('grano')}" opacity="0.5"/>
<path d="${rayas.slice(0, 10).join('')}" stroke="#FFF3B8" stroke-width="0.28" opacity="0.5" stroke-linecap="round"/>
<path d="${rayas.slice(10).join('')}" stroke="${C.hondo}" stroke-width="0.3" opacity="0.35" stroke-linecap="round"/>`;
  }

  const rM = MORD.r;
  let desgarro = '';
  if (!mini) {
    const osc = [], cla = [];
    for (let i = 0; i < 0; i++) {
      const a = rng.range(80, 240) * RAD, r0 = rM + rng.range(0.6, 2.5), r1 = rM + wB - rng.range(0.4, 2.2), tw = 0;
      (i % 4 ? osc : cla).push(`M${f2(BX + r0 * Math.cos(a))} ${f2(BY + r0 * Math.sin(a))}L${f2(BX + r1 * Math.cos(a + tw))} ${f2(BY + r1 * Math.sin(a + tw))}`);
    }
    desgarro = `<path d="${osc.join('')}" stroke="${C.hondo}" stroke-width="0.3" opacity="0.22" stroke-linecap="round"/><path d="${cla.join('')}" stroke="${C.brillo}" stroke-width="0.3" opacity="0.2" stroke-linecap="round"/>`;
  }

  // ── el corte de la mordida: grosor visible del metal ──
  const corte = `
<circle cx="${f2(BX)}" cy="${f2(BY)}" r="${rM + wB + 2}" fill="none" stroke="${C.hondo}" stroke-width="5" opacity="${mini ? 0 : 0.42}" filter="${u('b1')}"/>
<circle cx="${f2(BX)}" cy="${f2(BY)}" r="${rM + wB / 2}" fill="none" stroke="${u('corte')}" stroke-width="${wB}"/>
${desgarro}
<circle cx="${f2(BX)}" cy="${f2(BY)}" r="${rM + wB}" fill="none" stroke="${C.brillo}" stroke-width="${mini ? 1.2 : 0.55}" opacity="0.8"/>
<circle cx="${f2(BX)}" cy="${f2(BY)}" r="${rM + wB - 1.3}" fill="none" stroke="#FFE9A0" stroke-width="${mini ? 0 : 1.6}" opacity="0.22"/>
<circle cx="${f2(BX)}" cy="${f2(BY)}" r="${rM + 1.1}" fill="none" stroke="${C.hondo}" stroke-width="2.2" opacity="0.45"/>
<circle cx="${f2(BX)}" cy="${f2(BY)}" r="${rM + 0.4}" fill="none" stroke="${C.hondo}" stroke-width="0.8" opacity="0.8"/>`;

  // ── rajaduras que nacen en el borde mordido ──
  const grietas = [];
  const defGrietas = mini ? [[150, 26, 4.2], [196, 19, 3.6]] : [[124, 12, 2.1], [165, 17, 2.5], [207, 13, 2.1]];
  for (const [angG, largo, ancho] of defGrietas) {
    const a0 = angG * RAD;
    let x = BX + (rM - 1.5) * Math.cos(a0), y = BY + (rM - 1.5) * Math.sin(a0);
    let dir = a0 + rng.range(-0.25, 0.25);
    const eje = [[x, y]], n = 6;
    for (let i = 1; i <= n; i++) {
      dir += rng.range(-0.55, 0.55) * (i % 2 ? 1 : -1);
      const paso = largo / n * rng.range(0.75, 1.25);
      x += paso * Math.cos(dir); y += paso * Math.sin(dir);
      eje.push([x, y]);
    }
    const izq = [], der = [];
    eje.forEach(([px, py], i) => {
      const [qx, qy] = eje[Math.min(i + 1, n)], [ox, oy] = eje[Math.max(i - 1, 0)];
      const tx = qx - ox, ty = qy - oy, tl = Math.hypot(tx, ty) || 1;
      const w = ancho / 2 * Math.pow(1 - i / n, 1.25);
      izq.push([px - ty / tl * w, py + tx / tl * w]); der.push([px + ty / tl * w, py - tx / tl * w]);
    });
    const d = 'M' + [...izq, ...der.reverse()].map(p => `${f2(p[0])} ${f2(p[1])}`).join('L') + 'Z';
    grietas.push(`<path d="${d}" transform="translate(${f2(-LX * 0.55)} ${f2(-LY * 0.55)})" fill="${C.brillo}" opacity="0.75"/><path d="${d}" fill="#2A1B03"/>`);
    if (!mini && largo > 15) {                     // una ramita
      const [mx, my] = eje[3], ra = dir + 0.9;
      grietas.push(`<path d="M${f2(mx)} ${f2(my)}l${f2(4 * Math.cos(ra))} ${f2(4 * Math.sin(ra))}l${f2(3.5 * Math.cos(ra - 0.5))} ${f2(3.5 * Math.sin(ra - 0.5))}" fill="none" stroke="#2A1B03" stroke-width="0.6" stroke-linecap="round" stroke-linejoin="round"/>`);
    }
  }

  // ── grosor de la moneda (pared lateral) y contorno ──
  const pared = '';
  const contorno = `<path d="${LUNA}" fill="none" stroke="${mini ? C.hondo : C.contorno}" stroke-width="${mini ? 3 : 0.9}" stroke-linejoin="round"/>`;

  const gx = f2(LX * 97.6), gy = f2(LY * 97.6);
  const rayo = (l, a) => `<path d="M0 ${-l}Q${f2(l * 0.07)} ${f2(-l * 0.07)} ${l} 0Q${f2(l * 0.07)} ${f2(l * 0.07)} 0 ${l}Q${f2(-l * 0.07)} ${f2(l * 0.07)} ${-l} 0Q${f2(-l * 0.07)} ${f2(-l * 0.07)} 0 ${-l}Z" transform="rotate(${a})"/>`;
  const destello = mini ? '' : `
<g id="${id}-destello">
  <path d="${LUNA}" fill="none" stroke="#FFE9A0" stroke-width="3" opacity="0.5" stroke-dasharray="150 600" stroke-dashoffset="-362" filter="${u('b2')}"/>
  <g transform="translate(${gx} ${gy})"><circle r="5.5" fill="#FFF4C2" opacity="0.55" filter="${u('b2')}"/><g fill="#FFFDF2">${rayo(8.5, 0)}${rayo(3.8, 45)}</g></g>
</g>`;
  return `<defs>${defs}</defs>${sombras}${pared}
<g clip-path="${u('luna')}">${canto}${perlas}${campo}${desgaste}${corte}${grietas.join('')}</g>${contorno}${destello}`;
}

// ───────────── wordmark ─────────────
const fuente = opentype.loadSync(require.resolve('@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff'));
function linea(txt, x, y, tam) {
  const p = fuente.getPath(txt, x, y, tam, { kerning: true });
  return { d: p.toPathData(2), bb: p.getBoundingBox() };
}

function svgLogo({ detalle = 'completo' } = {}) {
  const H = 440, tam = 150, x = 430, inter = 128;
  const capH = linea('N', 0, 0, tam).bb; const alto = -capH.y1;
  const y1 = 220 - (inter + alto) / 2 + alto, y2 = y1 + inter;   // bloque centrado en el eje de la moneda
  const l1 = linea('Ni Medio', x, y1, tam), l2 = linea('Peso', x, y2, tam);
  const W = Math.round(l1.bb.x2 + 45);                              // mismo margen que deja la moneda a la izquierda
  return { W, H, ancho: l1.bb.x2, svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<title>Ni Medio Peso</title>
<g transform="translate(220 220) scale(1.75)">${moneda({ detalle, id: 'm' })}</g>
<path d="${l1.d}${l2.d}" fill="${C.texto}"/>
</svg>` };
}
function svgIcono({ detalle = 'completo' } = {}) {
  const m = detalle === 'mini' ? 104 : 118;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" viewBox="${-m} ${-m} ${2 * m} ${2 * m}">
<title>Ni Medio Peso — moneda</title>
${moneda({ detalle, id: 'i' })}
</svg>`;
}
const png = (svg, ancho, fondo) => new Resvg(svg, { fitTo: { mode: 'width', value: ancho }, background: fondo, font: { loadSystemFonts: false } }).render().asPng();

// ───────────── salida ─────────────
const dSvg = path.join(AQUI, 'svg'), dPng = path.join(AQUI, 'png');
fs.mkdirSync(dSvg, { recursive: true }); fs.mkdirSync(dPng, { recursive: true });
const logo = svgLogo(), icono = svgIcono(), iconoMini = svgIcono({ detalle: 'mini' });
fs.writeFileSync(path.join(dSvg, 'logo-completo.svg'), logo.svg);
fs.writeFileSync(path.join(dSvg, 'icono.svg'), icono);
fs.writeFileSync(path.join(dSvg, 'icono-mini.svg'), iconoMini);
fs.writeFileSync(path.join(dPng, 'logo-completo.png'), png(logo.svg, logo.W * 2));
fs.writeFileSync(path.join(dPng, 'icono-512.png'), png(icono, 512));
fs.writeFileSync(path.join(dPng, 'icono-48.png'), png(iconoMini, 48));
console.log('ancho del texto hasta x =', f2(logo.ancho));

// ───────────── hojas de revisión ─────────────
const iH = process.argv.indexOf('--hoja');
if (iH > 0) {
  const dir = process.argv[iH + 1]; fs.mkdirSync(dir, { recursive: true });
  const uri = b => 'data:image/png;base64,' + Buffer.from(b).toString('base64');
  const papel = '#F2EDE4';
  // 1) hoja de jerarquía del logo completo
  const normal = png(logo.svg, logo.W), chico = png(logo.svg, Math.round(logo.W * 64 / 350));            // moneda ≈ 64 px en la miniatura
  const planoSvg = svgLogo({ detalle: 'plano' }).svg, planoPng = png(planoSvg, logo.W);
  const LW = logo.W, X2 = LW + 60, HW = 2 * LW + 80;
  const cel = (x, y, t) => `<text x="${x}" y="${y}" font-family="DejaVu Sans" font-size="20" fill="#555">${t}</text>`;
  const hoja = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${HW}" height="1040" viewBox="0 0 ${HW} 1040">
<defs><filter id="gris"><feColorMatrix type="saturate" values="0"/></filter></defs>
<rect width="${HW}" height="1040" fill="${papel}"/>
${cel(20, 34, 'normal')}<image x="20" y="50" width="${LW}" height="440" href="${uri(normal)}"/>
${cel(X2, 34, 'miniatura (moneda a 64 px, ampliada sin suavizar)')}<image x="${X2}" y="50" width="${LW}" height="440" href="${uri(chico)}" style="image-rendering:pixelated" image-rendering="optimizeSpeed"/>
${cel(20, 554, 'grises')}<image x="20" y="570" width="${LW}" height="440" href="${uri(normal)}" filter="url(#gris)"/>
${cel(X2, 554, 'sin detalles (solo masas)')}<image x="${X2}" y="570" width="${LW}" height="440" href="${uri(planoPng)}"/>
</svg>`;
  fs.writeFileSync(path.join(dir, 'hoja-jerarquia.png'), new Resvg(hoja, { font: { loadSystemFonts: true } }).render().asPng());
  // 2) ícono: 512 grande, y 48 px real + ampliado, sobre claro, oscuro y blanco
  const i512 = png(icono, 512), i48 = png(iconoMini, 48), i48d = png(icono, 48);
  const fondos = ['#FFFFFF', papel, '#1B1B1F', '#7A1F1F'];
  let cx = '';
  fondos.forEach((f, k) => {
    const x = 560 + k * 330;
    cx += `<rect x="${x}" y="20" width="310" height="560" fill="${f}"/>
<image x="${x + 131}" y="40" width="48" height="48" href="${uri(i48)}"/>
<image x="${x + 35}" y="110" width="240" height="240" href="${uri(i48)}" style="image-rendering:pixelated" image-rendering="optimizeSpeed"/>
<circle cx="${x + 80}" cy="420" r="24" fill="none" stroke="#888" stroke-width="0.5"/><image x="${x + 56}" y="396" width="48" height="48" href="${uri(i48)}"/>
<image x="${x + 180}" y="396" width="48" height="48" href="${uri(i48d)}"/>
<image x="${x + 131}" y="470" width="96" height="96" href="${uri(png(iconoMini, 96))}"/>`;
  });
  const hojaI = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1900" height="600" viewBox="0 0 1900 600">
<rect width="1900" height="600" fill="${papel}"/><image x="20" y="40" width="512" height="512" href="${uri(i512)}"/>${cx}
<text x="566" y="596" font-family="DejaVu Sans" font-size="13" fill="#777">fila 1: 48 px real · fila 2: 48 px ×5 · fila 3: 48 mini (izq.) contra 48 del dibujo completo (der.) · fila 4: 96 px</text></svg>`;
  fs.writeFileSync(path.join(dir, 'hoja-icono.png'), new Resvg(hojaI, { font: { loadSystemFonts: true } }).render().asPng());
  fs.writeFileSync(path.join(dir, 'moneda-grande.png'), png(icono, 1400, papel));
  console.log('hojas en', dir);
}
