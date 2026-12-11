// sh03 · V1 · miniaturas y conceptos (bocetos de valor). Silla DIBUJO, 2026-12-11.
// Genera un SVG por cuadro (1080×1920) y los HTML de las hojas; las hojas se rasterizan con Chromium (ver miniaturas.md).
// Valores y grosores de src/shorts/tinta/estilo.ts (hoja de estilo congelada). Sin azar: el filtro de pluma usa seed fijo.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const FUENTES = join(AQUI, '../../../../../public/compartido/fuentes');
const OUT = process.env.OUT ?? join(AQUI, 'tmp'); // HTML intermedios (no se entregan)
const T = { papel: '#E0D7C7', luz: '#F1E9DA', medio: '#B49B80', sombra: '#6B5646', tinta: '#2A231C', rojo: '#B3261E' };
const MAQ = "'HA Maquina', monospace";
const f = n => Math.round(n * 10) / 10;

// ---------- piezas ----------
const contacto = (cx, by, w) =>
  `<ellipse cx="${f(cx + 0.06 * w)}" cy="${f(by + 6)}" rx="${f(w * 0.55)}" ry="${f(w * 0.06)}" fill="${T.sombra}" opacity="0.5" filter="url(#des)"/>`;

// Sillón de virrey: respaldo alto con remate, asiento, brazos y patas. Luz arriba a la izquierda.
function sillon(cx, by, h) {
  const w = h * 0.6, x0 = cx - w / 2, x1 = cx + w / 2;
  const yAs = by - h * 0.4, yTop = by - h;
  const s = `stroke="${T.tinta}" stroke-linejoin="round"`;
  return `<g>${contacto(cx, by, w)}
  <rect x="${f(x0 + w * 0.08)}" y="${f(yAs)}" width="${f(w * 0.07)}" height="${f(h * 0.4)}" fill="${T.sombra}" ${s} stroke-width="4"/>
  <rect x="${f(x1 - w * 0.15)}" y="${f(yAs)}" width="${f(w * 0.07)}" height="${f(h * 0.4)}" fill="${T.sombra}" ${s} stroke-width="4"/>
  <path d="M${f(x0 + w * 0.06)} ${f(yAs)} L${f(x0 + w * 0.06)} ${f(yTop + h * 0.12)} Q${f(cx)} ${f(yTop - h * 0.02)} ${f(x1 - w * 0.06)} ${f(yTop + h * 0.12)} L${f(x1 - w * 0.06)} ${f(yAs)} Z" fill="${T.medio}" ${s} stroke-width="8"/>
  <path d="M${f(x0 + w * 0.17)} ${f(yAs - h * 0.03)} L${f(x0 + w * 0.17)} ${f(yTop + h * 0.17)} Q${f(cx)} ${f(yTop + h * 0.07)} ${f(x1 - w * 0.17)} ${f(yTop + h * 0.17)} L${f(x1 - w * 0.17)} ${f(yAs - h * 0.03)} Z" fill="${T.sombra}" ${s} stroke-width="4"/>
  <path d="M${f(x0 + w * 0.17)} ${f(yAs - h * 0.03)} L${f(x0 + w * 0.17)} ${f(yTop + h * 0.17)} Q${f(cx - w * 0.1)} ${f(yTop + h * 0.1)} ${f(cx - w * 0.12)} ${f(yTop + h * 0.11)} L${f(cx - w * 0.2)} ${f(yAs - h * 0.03)} Z" fill="${T.medio}" opacity="0.55"/>
  <path d="M${f(cx - w * 0.2)} ${f(yTop + h * 0.035)} Q${f(cx - w * 0.08)} ${f(yTop + h * 0.03)} ${f(cx - w * 0.05)} ${f(yTop - h * 0.02)} L${f(cx)} ${f(yTop - h * 0.06)} L${f(cx + w * 0.05)} ${f(yTop - h * 0.02)} Q${f(cx + w * 0.08)} ${f(yTop + h * 0.03)} ${f(cx + w * 0.2)} ${f(yTop + h * 0.035)} Z" fill="${T.luz}" ${s} stroke-width="4"/>
  <path d="M${f(x0 - w * 0.04)} ${f(yAs)} L${f(x1 + w * 0.04)} ${f(yAs)} L${f(x1 - w * 0.02)} ${f(yAs + h * 0.07)} L${f(x0 + w * 0.02)} ${f(yAs + h * 0.07)} Z" fill="${T.luz}" ${s} stroke-width="8"/>
  <rect x="${f(x0 + w * 0.02)}" y="${f(yAs + h * 0.07)}" width="${f(w * 0.96)}" height="${f(h * 0.06)}" fill="${T.medio}" ${s} stroke-width="4"/>
  <rect x="${f(x0 - w * 0.1)}" y="${f(yAs - h * 0.16)}" width="${f(w * 0.16)}" height="${f(h * 0.05)}" rx="${f(h * 0.02)}" fill="${T.luz}" ${s} stroke-width="4"/>
  <rect x="${f(x1 - w * 0.06)}" y="${f(yAs - h * 0.16)}" width="${f(w * 0.16)}" height="${f(h * 0.05)}" rx="${f(h * 0.02)}" fill="${T.medio}" ${s} stroke-width="4"/>
  <line x1="${f(x0 - w * 0.03)}" y1="${f(yAs - h * 0.11)}" x2="${f(x0 - w * 0.03)}" y2="${f(yAs)}" ${s} stroke-width="6"/>
  <line x1="${f(x1 + w * 0.03)}" y1="${f(yAs - h * 0.11)}" x2="${f(x1 + w * 0.03)}" y2="${f(yAs)}" ${s} stroke-width="8"/>
  <rect x="${f(x0 + w * 0.04)}" y="${f(yAs + h * 0.13)}" width="${f(w * 0.08)}" height="${f(h * 0.27)}" fill="${T.medio}" ${s} stroke-width="6"/>
  <rect x="${f(x1 - w * 0.12)}" y="${f(yAs + h * 0.13)}" width="${f(w * 0.08)}" height="${f(h * 0.27)}" fill="${T.sombra}" ${s} stroke-width="8"/>
  </g>`;
}
const sillonTop = (cx, by, h) => [cx + h * 0.05, by - h - h * 0.01]; // punto del remate

// Etiqueta de precio colgada de un hilo desde (ax, ay).
function etiqueta(ax, ay, x, y, texto, size, ang = -4, col = T.tinta) {
  const w = texto.length * size * 0.62 + size * 1.4, h = size * 1.7;
  return `<g><path d="M${f(ax)} ${f(ay)} Q${f((ax + x) / 2 - 20)} ${f((ay + y) / 2 + 30)} ${f(x)} ${f(y)}" fill="none" stroke="${T.tinta}" stroke-width="3"/>
  <g transform="rotate(${ang} ${f(x)} ${f(y)})">
  <path d="M${f(x)} ${f(y)} L${f(x + size * 0.6)} ${f(y - h / 2)} L${f(x + w)} ${f(y - h / 2)} L${f(x + w)} ${f(y + h / 2)} L${f(x + size * 0.6)} ${f(y + h / 2)} Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="${f(x + size * 0.55)}" cy="${f(y)}" r="${f(size * 0.13)}" fill="${T.papel}" stroke="${T.tinta}" stroke-width="2.5"/>
  <text x="${f(x + size * 0.95)}" y="${f(y + size * 0.35)}" font-family="${MAQ}" font-size="${size}" fill="${col}">${texto}</text></g></g>`;
}

// Regla de tinta 1696–1784 con disco en 1696 y rótulo a máquina (sin rojo).
function regla(y, cerrada = false, rotulo = true) {
  const x0 = 136, x1 = 896;
  const anillo = cerrada
    ? `<circle cx="${x0}" cy="${y}" r="30" fill="none" stroke="${T.tinta}" stroke-width="5"/>`
    : `<path d="M${x0 + 30} ${y} A30 30 0 1 1 ${f(x0 + 30 * Math.cos(-0.9))} ${f(y + 30 * Math.sin(-0.9))}" fill="none" stroke="${T.tinta}" stroke-width="5"/>`;
  return `<g><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${T.tinta}" stroke-width="4" stroke-linecap="round"/>
  <line x1="${x1}" y1="${y - 14}" x2="${x1}" y2="${y + 14}" stroke="${T.tinta}" stroke-width="4"/>
  <circle cx="${x0}" cy="${y}" r="15" fill="${T.tinta}"/>${anillo}
  <text x="${x0 - 32}" y="${y + 70}" font-family="${MAQ}" font-size="36" fill="${T.tinta}">1696</text>
  <text x="${x1}" y="${y + 70}" font-family="${MAQ}" font-size="36" fill="${T.sombra}" text-anchor="end">1784</text>
  ${rotulo ? `<text x="${x0 - 32}" y="${y - 52}" font-family="${MAQ}" font-size="44" fill="${T.tinta}">1696 · Perú, virreinato</text>` : ''}</g>`;
}

// Figura humana simple (silueta de valor). opts: fill, sombrero (tricornio), vara, libro, manto
function figura(cx, by, h, o = {}) {
  const fill = o.fill ?? T.medio, sw = h > 300 ? 8 : 4;
  const r = h * 0.09, hy = by - h + r;
  const sh = hy + r + h * 0.04;
  const wTop = h * 0.3, wBot = h * (o.manto ? 0.56 : 0.44);
  let s = '';
  if (o.vara) s += `<line x1="${f(cx + h * 0.3)}" y1="${f(sh - h * 0.12)}" x2="${f(cx + h * 0.3)}" y2="${f(by)}" stroke="${T.tinta}" stroke-width="${f(Math.max(6, h * 0.02))}" stroke-linecap="round"/><circle cx="${f(cx + h * 0.3)}" cy="${f(sh - h * 0.13)}" r="${f(h * 0.025)}" fill="${T.luz}" stroke="${T.tinta}" stroke-width="4"/>`;
  s += `<path d="M${f(cx - wTop / 2)} ${f(sh)} Q${f(cx)} ${f(sh - h * 0.05)} ${f(cx + wTop / 2)} ${f(sh)} L${f(cx + wBot / 2)} ${f(by - h * 0.06)} L${f(cx - wBot / 2)} ${f(by - h * 0.06)} Z" fill="${fill}" stroke="${T.tinta}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<rect x="${f(cx - h * 0.1)}" y="${f(by - h * 0.07)}" width="${f(h * 0.07)}" height="${f(h * 0.07)}" fill="${T.tinta}"/><rect x="${f(cx + h * 0.03)}" y="${f(by - h * 0.07)}" width="${f(h * 0.07)}" height="${f(h * 0.07)}" fill="${T.tinta}"/>`;
  s += `<circle cx="${f(cx)}" cy="${f(hy)}" r="${f(r)}" fill="${o.cara ?? T.luz}" stroke="${T.tinta}" stroke-width="${sw * 0.75}"/>`;
  if (o.sombrero) s += `<path d="M${f(cx - r * 1.7)} ${f(hy - r * 0.45)} Q${f(cx)} ${f(hy - r * 2.3)} ${f(cx + r * 1.7)} ${f(hy - r * 0.45)} Q${f(cx)} ${f(hy - r * 0.9)} ${f(cx - r * 1.7)} ${f(hy - r * 0.45)} Z" fill="${T.tinta}"/>`;
  if (o.libro) s += `<rect x="${f(cx - h * 0.2)}" y="${f(sh + h * 0.12)}" width="${f(h * 0.2)}" height="${f(h * 0.15)}" fill="${T.luz}" stroke="${T.tinta}" stroke-width="4" transform="rotate(-8 ${f(cx - h * 0.1)} ${f(sh + h * 0.2)})"/>`;
  return `<g>${contacto(cx, by, wBot)}${s}</g>`;
}

const fila = (x0, x1, by, n, h, o) => Array.from({ length: n }, (_, i) => figura(x0 + (x1 - x0) * (n === 1 ? 0.5 : i / (n - 1)), by, h, o)).join('');

function bolsa(cx, by, s) {
  return `<g>${contacto(cx, by, s)}<path d="M${f(cx - s * 0.12)} ${f(by - s * 0.9)} Q${f(cx - s * 0.55)} ${f(by - s * 0.55)} ${f(cx - s * 0.5)} ${f(by - s * 0.15)} Q${f(cx - s * 0.45)} ${f(by)} ${f(cx)} ${f(by)} Q${f(cx + s * 0.45)} ${f(by)} ${f(cx + s * 0.5)} ${f(by - s * 0.15)} Q${f(cx + s * 0.55)} ${f(by - s * 0.55)} ${f(cx + s * 0.12)} ${f(by - s * 0.9)} Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M${f(cx + s * 0.15)} ${f(by - s * 0.6)} Q${f(cx + s * 0.45)} ${f(by - s * 0.35)} ${f(cx + s * 0.35)} ${f(by - s * 0.08)}" fill="none" stroke="${T.medio}" stroke-width="${f(s * 0.14)}" stroke-linecap="round"/>
  <path d="M${f(cx - s * 0.2)} ${f(by - s * 0.92)} L${f(cx + s * 0.2)} ${f(by - s * 0.92)}" stroke="${T.tinta}" stroke-width="6" stroke-linecap="round"/></g>`;
}

// Rayas de conteo: un grupo de cinco (cuatro verticales y una diagonal). Esquemático: no representa ninguna cifra.
function grupo(x, y, hh, col = T.tinta, sw = 5) {
  let s = '';
  for (let i = 0; i < 4; i++) s += `<line x1="${f(x + i * hh * 0.22)}" y1="${f(y)}" x2="${f(x + i * hh * 0.22 + 2)}" y2="${f(y + hh)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  s += `<line x1="${f(x - hh * 0.12)}" y1="${f(y + hh * 0.85)}" x2="${f(x + hh * 0.8)}" y2="${f(y + hh * 0.15)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
  return s;
}

// Libro de cuentas abierto: izquierda «cobró», derecha «declaró». nL, nR = filas de rayas; marca = la diferencia en rojo.
function libro(x, y, w, h, nL, nR, o = {}) {
  const half = w / 2, fs = o.fs ?? Math.round(w * 0.055), rowH = o.rowH ?? h * 0.085, hh = rowH * 0.6;
  let s = `<rect x="${f(x - 14)}" y="${f(y + 10)}" width="${f(w + 28)}" height="${f(h + 18)}" rx="10" fill="${T.sombra}" stroke="${T.tinta}" stroke-width="8"/>`;
  s += `<path d="M${f(x)} ${f(y)} Q${f(x + half / 2)} ${f(y - 16)} ${f(x + half)} ${f(y + 8)} L${f(x + half)} ${f(y + h)} Q${f(x + half / 2)} ${f(y + h - 16)} ${f(x)} ${f(y + h)} Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="6"/>`;
  s += `<path d="M${f(x + half)} ${f(y + 8)} Q${f(x + half * 1.5)} ${f(y - 16)} ${f(x + w)} ${f(y)} L${f(x + w)} ${f(y + h)} Q${f(x + half * 1.5)} ${f(y + h - 16)} ${f(x + half)} ${f(y + h)} Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="6"/>`;
  s += `<rect x="${f(x + half - 40)}" y="${f(y + 10)}" width="80" height="${f(h - 12)}" fill="url(#lomo)"/>`;
  s += `<line x1="${f(x + half)}" y1="${f(y + 8)}" x2="${f(x + half)}" y2="${f(y + h)}" stroke="${T.tinta}" stroke-width="4"/>`;
  const top = y + fs * 2.4;
  s += `<text x="${f(x + half / 2)}" y="${f(y + fs * 1.5)}" font-family="${MAQ}" font-size="${fs}" fill="${T.tinta}" text-anchor="middle">COBRÓ</text>`;
  s += `<text x="${f(x + half * 1.5)}" y="${f(y + fs * 1.5)}" font-family="${MAQ}" font-size="${fs}" fill="${T.tinta}" text-anchor="middle">DECLARÓ</text>`;
  s += `<line x1="${f(x + half * 0.15)}" y1="${f(top - 10)}" x2="${f(x + half * 0.85)}" y2="${f(top - 10)}" stroke="${T.tinta}" stroke-width="3"/>`;
  s += `<line x1="${f(x + half * 1.15)}" y1="${f(top - 10)}" x2="${f(x + half * 1.85)}" y2="${f(top - 10)}" stroke="${T.tinta}" stroke-width="3"/>`;
  const gx = [0.2, 0.52].map(k => k * half);
  for (let i = 0; i < nL; i++) {
    const rojo = o.marca && i >= nR;
    for (const g of gx) s += grupo(x + g, top + i * rowH + rowH * 0.2, hh, rojo ? T.rojo : T.tinta, o.sw ?? 5);
  }
  for (let i = 0; i < nR; i++) for (const g of gx) s += grupo(x + half + g, top + i * rowH + rowH * 0.2, hh, T.tinta, o.sw ?? 5);
  if (o.pluma) {
    const px = x + gx[1] + hh, py = top + (nL - 1) * rowH + rowH * 0.6;
    s += `<path d="M${f(px)} ${f(py)} L${f(px + 30)} ${f(py - 50)} Q${f(px + 120)} ${f(py - 260)} ${f(px + 230)} ${f(py - 330)} Q${f(px + 150)} ${f(py - 170)} ${f(px + 42)} ${f(py - 42)} Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="5"/>`;
  }
  if (o.marca) {
    const by0 = top + nR * rowH, by1 = top + nL * rowH;
    s += `<rect x="${f(x + half * 0.1)}" y="${f(by0)}" width="${f(half * 0.8)}" height="${f(by1 - by0)}" rx="14" fill="none" stroke="${T.rojo}" stroke-width="${o.swRojo ?? 8}"/>`;
    s += `<line x1="${f(x + half * 1.15)}" y1="${f(by0 - 6)}" x2="${f(x + half * 1.85)}" y2="${f(by0 - 6)}" stroke="${T.rojo}" stroke-width="${o.swRojo ?? 8}" stroke-linecap="round"/>`;
    s += `<path d="M${f(x + half * 0.9)} ${f((by0 + by1) / 2)} Q${f(x + half * 1.2)} ${f((by0 + by1) / 2)} ${f(x + half * 1.3)} ${f(by0 + (by1 - by0) * 0.62)}" fill="none" stroke="${T.rojo}" stroke-width="5" marker-end="url(#flecha)"/>`;
    s += `<text x="${f(x + half * 1.5)}" y="${f(by0 + (by1 - by0) * 0.62 + fs * 1.1)}" font-family="${MAQ}" font-size="${fs}" fill="${T.rojo}" text-anchor="middle">la</text>`;
    s += `<text x="${f(x + half * 1.5)}" y="${f(by0 + (by1 - by0) * 0.62 + fs * 2.2)}" font-family="${MAQ}" font-size="${fs}" fill="${T.rojo}" text-anchor="middle">diferencia</text>`;
  }
  return `<g>${s}</g>`;
}

const rotulo = (x, y, t, size = 44, col = T.tinta, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${MAQ}" font-size="${size}" fill="${col}" text-anchor="${anchor}" paint-order="stroke" stroke="${T.papel}" stroke-width="${f(size / 5)}" stroke-linejoin="round">${t}</text>`;

const eje = (x, y0, y1) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${T.sombra}" stroke-width="2.5" stroke-dasharray="10 12"/>`;

function balanza(cx, by, w) {
  const top = by - w * 1.05, beamY = top + 20, tilt = 0;
  return `<g>${contacto(cx, by, w * 0.4)}<rect x="${f(cx - w * 0.15)}" y="${f(by - 30)}" width="${f(w * 0.3)}" height="30" fill="${T.medio}" stroke="${T.tinta}" stroke-width="6"/>
  <line x1="${cx}" y1="${by - 30}" x2="${cx}" y2="${f(top)}" stroke="${T.tinta}" stroke-width="10"/>
  <line x1="${f(cx - w / 2)}" y1="${f(beamY + tilt)}" x2="${f(cx + w / 2)}" y2="${f(beamY - tilt)}" stroke="${T.tinta}" stroke-width="10" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${f(beamY)}" r="14" fill="${T.luz}" stroke="${T.tinta}" stroke-width="5"/>
  ${[-1, 1].map(k => `<line x1="${f(cx + k * w / 2)}" y1="${f(beamY)}" x2="${f(cx + k * w / 2 - 70)}" y2="${f(beamY + w * 0.5)}" stroke="${T.tinta}" stroke-width="3"/><line x1="${f(cx + k * w / 2)}" y1="${f(beamY)}" x2="${f(cx + k * w / 2 + 70)}" y2="${f(beamY + w * 0.5)}" stroke="${T.tinta}" stroke-width="3"/><path d="M${f(cx + k * w / 2 - 95)} ${f(beamY + w * 0.5)} Q${f(cx + k * w / 2)} ${f(beamY + w * 0.5 + 50)} ${f(cx + k * w / 2 + 95)} ${f(beamY + w * 0.5)} Z" fill="${T.medio}" stroke="${T.tinta}" stroke-width="6"/>`).join('')}
  </g>`;
}

// ---------- lienzo ----------
const DEFS = `<defs>
<filter id="pluma" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="r"/><feDisplacementMap in="SourceGraphic" in2="r" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="des" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="lomo" x1="0" x2="1"><stop offset="0" stop-color="${T.sombra}" stop-opacity="0"/><stop offset="0.5" stop-color="${T.sombra}" stop-opacity="0.45"/><stop offset="1" stop-color="${T.sombra}" stop-opacity="0"/></linearGradient>
<marker id="flecha" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${T.rojo}"/></marker>
</defs>`;

const segura = `<rect x="96" y="216" width="840" height="1284" fill="none" stroke="${T.medio}" stroke-width="3" stroke-dasharray="14 14" opacity="0.8"/>`;
const svg = (fondo, dibujo, textos = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">${DEFS}<rect width="1080" height="1920" fill="${fondo}"/>${segura}<g filter="url(#pluma)">${dibujo}</g>${textos}</svg>`;

// ---------- piezas de la vuelta 2 ----------
// Regla con un tramo marcado (M7c): la misma línea 1696–1784, en valor medio, con el disco de 1696 hueco y el tramo en tinta.
const xAno = a => 136 + ((a - 1696) / 88) * 760;
function reglaTramo(y, a0, a1, l1, l2) {
  const x0 = xAno(a0), x1 = xAno(a1);
  return `<g><line x1="136" y1="${y}" x2="896" y2="${y}" stroke="${T.medio}" stroke-width="4" stroke-linecap="round"/>
  <line x1="896" y1="${y - 14}" x2="896" y2="${y + 14}" stroke="${T.medio}" stroke-width="4"/>
  <circle cx="136" cy="${y}" r="13" fill="${T.papel}" stroke="${T.medio}" stroke-width="5"/>
  <text x="104" y="${y + 70}" font-family="${MAQ}" font-size="36" fill="${T.sombra}">1696</text>
  <text x="896" y="${y + 70}" font-family="${MAQ}" font-size="36" fill="${T.sombra}" text-anchor="end">1784</text>
  <line x1="${f(x0)}" y1="${y}" x2="${f(x1)}" y2="${y}" stroke="${T.tinta}" stroke-width="16" stroke-linecap="round"/>
  <path d="M${f(x0)} ${y + 26} L${f(x0)} ${y + 40} L${f(x1)} ${y + 40} L${f(x1)} ${y + 26}" fill="none" stroke="${T.tinta}" stroke-width="4"/>
  <text x="104" y="${y - 104}" font-family="${MAQ}" font-size="44" fill="${T.tinta}">${l1}</text>
  <text x="104" y="${y - 48}" font-family="${MAQ}" font-size="44" fill="${T.tinta}">${l2}</text>
  <line x1="${f((x0 + x1) / 2)}" y1="${y - 36}" x2="${f((x0 + x1) / 2)}" y2="${y - 12}" stroke="${T.tinta}" stroke-width="3"/></g>`;
}
// Libro cerrado sobre la mesa (vista de tres cuartos): tapa en sombra, canto de hojas en luz.
function libroCerrado(x, y, w, h) {
  return `<g>${contacto(x + w / 2, y + h + 40, w)}
  <path d="M${x} ${y + 40} L${x + w} ${y + 40} L${x + w} ${y + h + 40} L${x} ${y + h + 40} Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="6"/>
  ${Array.from({ length: 5 }, (_, i) => `<line x1="${x + 10}" y1="${y + h + 40 - 8 - i * 6}" x2="${x + w - 10}" y2="${y + h + 40 - 8 - i * 6}" stroke="${T.medio}" stroke-width="2.5"/>`).join('')}
  <rect x="${x - 12}" y="${y}" width="${w + 24}" height="${h}" rx="12" fill="${T.sombra}" stroke="${T.tinta}" stroke-width="8"/>
  <rect x="${x - 12}" y="${y}" width="44" height="${h}" rx="10" fill="${T.tinta}"/>
  <rect x="${x + w * 0.3}" y="${y + h * 0.3}" width="${w * 0.45}" height="${h * 0.18}" fill="${T.luz}" stroke="${T.tinta}" stroke-width="4"/></g>`;
}
function lupa(cx, cy, r) {
  return `<g><line x1="${f(cx + r * 0.72)}" y1="${f(cy + r * 0.72)}" x2="${f(cx + r * 1.7)}" y2="${f(cy + r * 1.7)}" stroke="${T.tinta}" stroke-width="${f(r * 0.22)}" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${T.luz}" fill-opacity="0.55" stroke="${T.tinta}" stroke-width="12"/>
  <path d="M${f(cx - r * 0.6)} ${f(cy - r * 0.2)} Q${f(cx - r * 0.55)} ${f(cy - r * 0.6)} ${f(cx - r * 0.2)} ${f(cy - r * 0.65)}" fill="none" stroke="${T.luz}" stroke-width="8" stroke-linecap="round"/></g>`;
}

// ---------- las 15 miniaturas (tiempos medidos: voz/tiempos.json, AV-1 §2) ----------
const M = [];
const add = (o) => M.push(o);

{ const [ax, ay] = sillonTop(516, 1300, 860);
  add({ n: '1', s: '0,00', plano: 'Detalle del objeto (cuadro 0)', sv: 'sillón · se vende', afirma: 'El sillón de virrey tiene precio colgado.',
    voz: '(sin voz)', pantalla: '«250 000 pesos» (tarjeta, p. 71)', dom: 860,
    svg: svg(T.papel, sillon(516, 1300, 860), etiqueta(ax, ay + 30, 560, 560, '250 000 pesos', 52)) }); }
{ const [ax, ay] = sillonTop(516, 1330, 760);
  add({ n: '2', s: '0,10 (regla a 0,90)', plano: 'General: objeto y regla', sv: 'regla · marca 1696', afirma: 'Esto pasa en el Perú, en 1696: el primer punto de la línea.',
    voz: 'Perú, 1696.', pantalla: '«1696 · Perú, virreinato» (anclaje)', dom: 760,
    svg: svg(T.papel, sillon(516, 1330, 760), regla(330) + etiqueta(ax, ay + 26, 560, 700, '250 000 pesos', 44)) }); }
{ const [ax, ay] = sillonTop(680, 1290, 640);
  add({ n: '3', s: '3,00', plano: 'Medio: comprador frente al sillón', sv: 'comerciante · paga', afirma: 'Un comerciante, el conde de Cañete, compra el cargo con plata.',
    voz: 'Un comerciante paga 250 000 pesos por ser virrey.', pantalla: '«el conde de Cañete, comerciante» (p. 71, n. 25)', dom: 640,
    svg: svg(T.papel, sillon(680, 1290, 640) + figura(270, 1300, 560, { fill: T.sombra, sombrero: true, manto: true }) + bolsa(450, 1300, 150) + bolsa(400, 1300, 110),
      regla(330) + etiqueta(ax, ay + 22, 720, 760, '250 000 pesos', 36) + rotulo(120, 1400, 'el conde de Cañete,', 44) + rotulo(120, 1456, 'comerciante', 44)) }); }
{ const [ax, ay] = sillonTop(516, 640, 380);
  add({ n: '4', s: '6,94', plano: 'General en eje vertical', sv: 'corregidor · cobra', afirma: 'Debajo del virrey, el corregidor cobra el tributo en su provincia.',
    voz: 'Debajo, el corregidor cobraba el tributo en su provincia.', pantalla: '«corregidor» sobre su figura (pp. 67-68)', dom: 600,
    svg: svg(T.papel, sillon(516, 640, 380) + eje(516, 660, 760) + figura(516, 1340, 600, { fill: T.sombra, sombrero: true, vara: true, libro: true }),
      etiqueta(ax, ay + 14, 590, 330, '250 000 pesos', 30) + rotulo(700, 960, 'corregidor', 52)) }); }
{ add({ n: '5', s: '10,28', plano: 'General: tres pisos', sv: 'tributo · se paga', afirma: 'Abajo, cada indio adulto pagaba de 4 a 9 pesos al año de tributo.',
    voz: 'Cada indio varón adulto debía pagar de 4 a 9 pesos al año.', pantalla: '«4 a 9 pesos al año» (p. 67)', dom: 420,
    svg: svg(T.papel, sillon(516, 560, 300) + eje(516, 580, 640) + figura(516, 1050, 420, { fill: T.sombra, sombrero: true, vara: true, libro: true }) + fila(180, 852, 1340, 7, 200, { fill: T.medio }),
      rotulo(660, 800, '4 a 9 pesos', 48) + rotulo(660, 856, 'al año', 48)) }); }
{ const [ax, ay] = sillonTop(220, 520, 260);
  add({ n: '6', s: '14,52', plano: 'Medio sobre el corregidor', sv: 'cargo de corregidor · se vende', afirma: 'El cargo de corregidor también se vendía, desde 1678.',
    voz: 'Y ese cargo también se vendía, desde 1678.', pantalla: '«en venta desde 1678», en su etiqueta (p. 70)', dom: 900,
    svg: svg(T.papel, sillon(220, 520, 260) + figura(560, 1420, 900, { fill: T.sombra, sombrero: true, vara: true, libro: true }),
      etiqueta(ax, ay + 10, 280, 430, '250 000', 28) + etiqueta(830, 600, 560, 700, 'en venta desde 1678', 36, -6)) }); }
{ add({ n: '7', s: '18,50', plano: 'General: la base crece', sv: 'exentos · también pagan', afirma: 'El tributo se cobraba también a los exentos: la base se llena.',
    voz: 'Cobraba incluso a los que la ley eximía.', pantalla: '«también a los exentos» (pp. 67-68)', dom: 560,
    svg: svg(T.papel, sillon(516, 440, 210) + eje(516, 460, 500) + figura(516, 800, 280, { fill: T.sombra, sombrero: true, vara: true, libro: true }) +
      [0, 1, 2, 3, 4, 5].map(i => figura(170 + i * 138.4, 1150, 240, { fill: i >= 4 ? T.luz : T.medio })).join('') + fila(130, 900, 1440, 7, 260, { fill: T.medio }),
      rotulo(660, 680, 'también a', 46) + rotulo(660, 734, 'los exentos', 46)) }); }
{ // M7b: la vara baja sobre la fila. Sin golpe: la punta queda sobre la cabeza, no la toca. Nada cae.
  const hx = 330 + 0.2 * 640, hy = 1250 - 640 + 0.09 * 640 * 2 + 0.04 * 640 + 0.15 * 640;
  add({ n: '7b', s: '20,84', plano: 'Medio: el corregidor frente a la fila', sv: 'vara · baja sobre la fila', afirma: 'Al que no podía pagar, le sacaban el pago a la fuerza.',
    voz: 'Al que no podía pagar, se lo sacaban a la fuerza.', pantalla: 'sin rótulo nuevo (la voz lo dice; p. 68)', dom: 640,
    svg: svg(T.papel, figura(320, 1250, 640, { fill: T.sombra, sombrero: true, libro: true }) +
      figura(860, 1330, 330, { fill: T.medio }) + figura(740, 1330, 330, { fill: T.medio }) + figura(610, 1330, 260, { fill: T.medio }) +
      `<line x1="${f(hx)}" y1="${f(hy)}" x2="640" y2="1100" stroke="${T.tinta}" stroke-width="14" stroke-linecap="round"/><circle cx="${f(hx)}" cy="${f(hy)}" r="16" fill="${T.luz}" stroke="${T.tinta}" stroke-width="4"/>`,
      '') }); }
{ add({ n: '7c', s: '23,72', plano: 'General: regla en valor medio + libro cerrado bajo la lupa', sv: 'revisión · descubre', afirma: 'La doble cuenta la descubrió una revisión de fines de la década de 1720, no de 1696.',
    voz: 'Una revisión de fines de la década de 1720 lo descubrió:', pantalla: '«revisión · fines de la década de 1720» en el tramo de la regla (p. 68)', dom: 560,
    svg: svg(T.papel, libroCerrado(240, 880, 600, 380) + lupa(600, 900, 150),
      reglaTramo(430, 1720, 1729, 'revisión', 'fines de la década de 1720')) }); }
{ add({ n: '8', s: '27,60 (pluma a 30,92 y 33,32)', plano: 'Detalle: el libro abierto sobre la mesa', sv: 'libro · se escribe en dos columnas', afirma: 'Los corregidores llevaban dos cuentas: a quiénes cobraron y a quiénes declararon.',
    voz: 'para ganar más, los corregidores llevaban dos cuentas. En una… En la otra…', pantalla: '«COBRÓ» · «DECLARÓ» (p. 68)', dom: 760,
    svg: svg(T.medio, `<rect x="0" y="1300" width="1080" height="620" fill="${T.sombra}" opacity="0.35"/>` + libro(170, 560, 740, 760, 6, 3, { pluma: true }), '') }); }
{ add({ n: '9', s: '35,38 (quieta 36,46–38,06)', plano: 'Detalle más cerrado, quieto (voz calla 1,60 s)', sv: 'columnas · no cuadran', afirma: 'Las dos columnas no tienen el mismo largo.',
    voz: 'La segunda era más corta. [C1, 1,60 s]', pantalla: 'sin texto nuevo', dom: 900,
    svg: svg(T.sombra, libro(150, 470, 780, 900, 8, 5, {}), '') }); }
{ add({ n: '10', s: '38,06 (quieta hasta 41,40)', plano: 'Primerísimo plano del libro (GOLPE)', sv: 'diferencia · se la queda', afirma: 'La diferencia entre lo cobrado y lo declarado se la quedaba el corregidor.',
    voz: 'La diferencia se la quedaba el corregidor. [C2, 1,16 s]', pantalla: '«la diferencia» en rojo (p. 68)', dom: 1180,
    svg: svg(T.tinta, libro(140, 300, 780, 1180, 8, 5, { marca: true, fs: 50, rowH: 112, sw: 6, swRojo: 9 }), '') }); }
{ const [ax, ay] = sillonTop(516, 1220, 700);
  add({ n: '11a', s: '41,40', plano: 'General: el sillón vacío', sv: 'venta de cargos · dura', afirma: 'La venta de cargos siguió hasta 1812.',
    voz: 'La venta de cargos duró hasta 1812.', pantalla: '«cargos en venta hasta 1812» (p. 72)', dom: 700,
    svg: svg(T.papel, sillon(516, 1220, 700), etiqueta(ax, ay + 24, 560, 640, '250 000 pesos', 40) + rotulo(516, 1400, 'cargos en venta hasta 1812', 44, T.tinta, 'middle')) }); }
{ const [ax, ay] = sillonTop(516, 1400, 980);
  add({ n: '11b', s: '44,48 (rótulo a 47,12)', plano: 'Medio: el mismo sillón, más cerca y vacío', sv: 'sillón · sigue vacío', afirma: 'El que pagó el sillón nunca se sentó en él: murió antes de llegar a Lima.',
    voz: '¿Y el comerciante…? El conde de Cañete nunca se sentó en el sillón. Murió en el viaje, antes de llegar a Lima.', pantalla: '«el conde de Cañete», chico, el mismo de M3 (p. 71, n. 25)', dom: 980,
    svg: svg(T.papel, sillon(516, 1400, 980), etiqueta(ax, ay + 30, 500, 520, '250 000 pesos', 44) + rotulo(516, 1470, 'el conde de Cañete', 40, T.tinta, 'middle')) }); }
{ const [ax, ay] = sillonTop(516, 760, 400);
  add({ n: '12', s: '51,52–53,58 (quieta) + sello', plano: 'General quieto 2,06 s + sello', sv: 'precio arriba · cobro abajo', afirma: 'El cargo se compraba arriba y se cobraba abajo. La regla vuelve y el anillo se cierra.',
    voz: '(sin voz: cola de 2,06 s)', pantalla: 'regla 1696 con anillo cerrado, sin rótulo nuevo', dom: 600,
    svg: svg(T.papel, sillon(516, 760, 400) + fila(160, 300, 1450, 2, 300, { fill: T.medio }) + fila(760, 870, 1450, 2, 300, { fill: T.medio }) + libro(390, 860, 280, 560, 6, 4, { marca: true, fs: 22, rowH: 70, sw: 4, swRojo: 6 }),
      regla(250, true, false) + etiqueta(ax, ay + 16, 560, 420, '250 000 pesos', 34)) }); }

// ---------- 6 conceptos ----------
const C = [];
{ const [ax, ay] = sillonTop(516, 1300, 860);
  C.push({ id: 'C0-A', momento: 'Cuadro 0', rel: 'objeto con precio colgado (se vende)', afirma: 'Un sillón de virrey tiene precio.',
    clar: 'alta: objeto + cifra en 1 s', pert: 'alta: dice «se compraba el cargo»', ver: 'ELEGIDO (M1)',
    svg: svg(T.papel, sillon(516, 1300, 860), etiqueta(ax, ay + 30, 560, 560, '250 000 pesos', 52)) }); }
{ C.push({ id: 'C0-B', momento: 'Cuadro 0', rel: 'equivalencia: sillón = plata en la balanza', afirma: 'El cargo pesa lo mismo que 250 000 pesos.',
    clar: 'media: la balanza pide leer dos platos', pert: 'media: «justicia» compite con «compra»', ver: 'descartado',
    svg: svg(T.papel, balanza(516, 1380, 600) + sillon(216, 1062, 300) + bolsa(816, 1062, 150) + bolsa(750, 1062, 110) + bolsa(880, 1062, 100),
      rotulo(816, 1190, '250 000 pesos', 44, T.tinta, 'middle')) }); }
{ const [ax, ay] = sillonTop(516, 560, 300);
  C.push({ id: 'P-A', momento: 'Proceso', rel: 'transferencia: el hilo del precio baja de piso en piso', afirma: 'El precio pagado arriba se reparte hacia abajo.',
    clar: 'alta: un eje, tres pisos', pert: 'alta, con cautela: no dice que Cañete cobró', ver: 'ELEGIDO (M4–M7)',
    svg: svg(T.papel, sillon(516, 560, 300) + figura(516, 1050, 420, { fill: T.sombra, sombrero: true, vara: true, libro: true }) + fila(180, 852, 1400, 7, 220, { fill: T.medio }) +
      `<path d="M${ax} ${ay} C 760 400, 760 760, 620 690 S 700 1160, 516 1180" fill="none" stroke="${T.tinta}" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>`,
      etiqueta(ax, ay + 12, 600, 300, '250 000', 30)) }); }
{ C.push({ id: 'P-B', momento: 'Proceso', rel: 'carga: el sillón se apoya sobre la gente', afirma: 'El cargo se sostiene sobre los que pagan.',
    clar: 'alta: la carga se ve', pert: 'baja: afirma que la base pagó a Cañete (no lo dice Q)', ver: 'descartado (rigor)',
    svg: svg(T.papel, fila(170, 862, 1440, 6, 300, { fill: T.medio }) + fila(260, 772, 1180, 4, 260, { fill: T.medio }) + sillon(516, 940, 420), '') }); }
{ C.push({ id: 'G-A', momento: 'Golpe', rel: 'comparación: dos columnas lado a lado', afirma: 'Lo cobrado es más largo que lo declarado; la diferencia, en rojo.',
    clar: 'alta: largo contra largo', pert: 'alta: es la escena de la tarjeta (p. 68)', ver: 'ELEGIDO (M10)',
    svg: svg(T.tinta, libro(140, 300, 780, 1180, 8, 5, { marca: true, fs: 50, rowH: 112, sw: 6, swRojo: 9 }), '') }); }
{ const pag = (x, y, w, h, n, label, op = 1) => `<g opacity="${op}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${T.luz}" stroke="${T.tinta}" stroke-width="6"/><text x="${x + w / 2}" y="${y + 70}" font-family="${MAQ}" font-size="46" fill="${T.tinta}" text-anchor="middle">${label}</text>${Array.from({ length: n }, (_, i) => grupo(x + 120, y + 130 + i * 100, 60) + grupo(x + 320, y + 130 + i * 100, 60)).join('')}</g>`;
  C.push({ id: 'G-B', momento: 'Golpe', rel: 'ocultación: la hoja declarada tapa la cobrada; asoma la diferencia', afirma: 'Lo declarado tapaba lo cobrado; lo que asoma es la diferencia.',
    clar: 'media: hay que entender que son dos hojas', pert: 'alta, pero suma un gesto (tapar) que Q no describe', ver: 'reserva para V2',
    svg: svg(T.tinta, pag(200, 300, 620, 1150, 10, 'COBRÓ') + `<g transform="translate(60 -40) rotate(-2 500 600)">${pag(200, 300, 620, 680, 5, 'DECLARÓ')}</g>` +
      `<rect x="250" y="1000" width="520" height="350" rx="16" fill="none" stroke="${T.rojo}" stroke-width="9"/>`,
      `<text x="510" y="1420" font-family="${MAQ}" font-size="50" fill="${T.rojo}" text-anchor="middle">la diferencia</text>`) }); }

// ---------- salida ----------
// m01 … m12, m07b, m07c, m11a, m11b: dos cifras y la letra del beat, para que ordenen bien
const nombre = m => 'm' + m.n.replace(/^(\d+)/, d => d.padStart(2, '0'));
mkdirSync(join(AQUI, 'svg'), { recursive: true });
for (const m of M) writeFileSync(join(AQUI, 'svg', `${nombre(m)}.svg`), m.svg);
for (const c of C) writeFileSync(join(AQUI, 'svg', `c_${c.id}.svg`), c.svg);

const css = `@font-face{font-family:'HA Maquina';src:url('file://${FUENTES}/SpecialElite-Regular.ttf')}
@font-face{font-family:'EBG';src:url('file://${FUENTES}/EBGaramond-VF.ttf')}
body{margin:0;background:${T.papel};font-family:EBG;color:${T.tinta}}h1{font-size:44px;margin:0 0 6px}p.sub{margin:0 0 24px;font-size:22px;color:${T.sombra}}
.wrap{padding:36px 40px}.grid{display:grid;gap:22px 22px}.cell svg{width:100%;height:auto;display:block;border:2px solid ${T.tinta}}
.cap{font-size:19px;line-height:1.22;margin-top:6px}.cap b{font-size:22px}.n{font-family:'HA Maquina';font-size:22px}.golpe svg{border:5px solid ${T.rojo}}`;
const cap = m => `<div class="cap"><span class="n">M${m.n} · ${m.s} s</span><br><b>${m.afirma}</b><br><i>${m.sv}</i> · ${m.plano}<br>voz: «${m.voz}»<br><span style="color:${T.sombra}">pantalla: ${m.pantalla}</span></div>`;
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'hoja_miniaturas.html'), `<html><head><meta charset="utf-8"><style>${css}.grid{grid-template-columns:repeat(5,1fr)}</style></head><body><div class="wrap">
<h1>sh03 · El sillón de 250 000 pesos · V1 · 15 miniaturas · tiempos medidos de la toma de trabajo</h1><p class="sub">Bocetos de valor en la tinta de la serie (papel, luz, medio, sombra, tinta; rojo solo en la diferencia). Línea discontinua: zona segura 96–936 × 216–1500. Afirmación en negrita; sustantivo · verbo en cursiva.</p>
<div class="grid">${M.map(m => `<div class="cell${m.n === '10' ? ' golpe' : ''}">${m.svg}${cap(m)}</div>`).join('')}</div></div></body></html>`);
writeFileSync(join(OUT, 'conceptos.html'), `<html><head><meta charset="utf-8"><style>${css}.grid{grid-template-columns:repeat(6,1fr)}</style></head><body><div class="wrap">
<h1>sh03 · V1 · 6 conceptos (relaciones distintas)</h1><p class="sub">Dos por momento: cuadro 0, proceso y golpe. Cada uno con su relación, su afirmación y la evaluación (claridad / pertinencia).</p>
<div class="grid">${C.map(c => `<div class="cell">${c.svg}<div class="cap"><span class="n">${c.id} · ${c.momento}</span><br><b>${c.afirma}</b><br><i>${c.rel}</i><br>claridad ${c.clar}<br>pertinencia ${c.pert}<br><b>${c.ver}</b></div></div>`).join('')}</div></div></body></html>`);
// una página por miniatura, a 360 px de ancho, para medir el gris
for (const m of M) writeFileSync(join(OUT, `${nombre(m)}.html`), `<html><head><meta charset="utf-8"><style>@font-face{font-family:'HA Maquina';src:url('file://${FUENTES}/SpecialElite-Regular.ttf')}body{margin:0}svg{width:360px;height:640px;display:block}</style></head><body>${m.svg}</body></html>`);
import { existsSync, readFileSync } from 'node:fs';
const GJ = join(OUT, 'grises.json');
if (existsSync(GJ)) {
  const g = JSON.parse(readFileSync(GJ, 'utf8'));
  const orden = [...M].sort((a, b) => g[a.n] - g[b.n]).map(m => m.n);
  const domMax = Math.max(...M.map(m => m.dom));
  writeFileSync(join(OUT, 'hoja_grises.html'), `<html><head><meta charset="utf-8"><style>${css}.grid{grid-template-columns:repeat(5,1fr)}.cell svg{filter:grayscale(1)}</style></head><body><div class="wrap">
<h1>sh03 · V1 · prueba de grises</h1><p class="sub">Gris medio del cuadro (0 negro – 255 blanco), medido sobre cada miniatura rasterizada a 360 × 640 (luminancia de PIL). «Dominante» = alto del elemento principal en px del lienzo de 1920. Puerta V1: el golpe (M10) tiene que ser el más oscuro y el más grande.</p>
<div class="grid">${M.map(m => `<div class="cell${m.n === '10' ? ' golpe' : ''}">${m.svg}<div class="cap"><span class="n">M${m.n} · ${m.s} s</span><br><b>gris medio ${g[m.n].toFixed(1)}</b> · ${orden.indexOf(m.n) + 1}.º más oscuro<br>dominante ${m.dom} px${m.dom === domMax ? ' · <b>el más grande</b>' : ''}</div></div>`).join('')}</div></div></body></html>`);
}
console.log(M.length, 'miniaturas,', C.length, 'conceptos');
