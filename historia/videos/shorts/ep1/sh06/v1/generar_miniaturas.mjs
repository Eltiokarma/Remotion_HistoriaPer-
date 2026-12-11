// sh06 «Y perdió» · V1 · miniaturas y conceptos (silla DIBUJO).
// Bocetos de valor en SVG 1080×1920, paleta de la hoja de estilo de tinta (src/shorts/tinta/estilo.ts).
// Uso: node generar_miniaturas.mjs  → escribe m01..m12.svg, c1..c6.svg y datos.json en esta carpeta.
// Azar con semilla (makeRng); el filtro de pluma lleva semilla fija. Sin imágenes de IA.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const W = 1080, H = 1920;
const T = {
  papel: '#E0D7C7', luz: '#F1E9DA', medio: '#B49B80', sombra: '#6B5646', tinta: '#2A231C', rojo: '#B3261E',
  casiNegro: '#15120F', // propuesta para el golpe: el valor más bajo de la serie, sin llegar al negro
  cierre: '#463A30', // fondo de m11-m12 (puerta V1): gris ≈ 60, un escalón sobre el golpe
};
const FUENTES = '../../../../../public/compartido/fuentes';

function makeRng(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.range = (x, y) => x + (y - x) * r();
  return r;
}
const f = n => +n.toFixed(1);

// ---------- marco del SVG ----------
function svg(cuerpo, { fondo = T.papel, guia = true } = {}) {
  const claro = ['#E0D7C7', '#F1E9DA', '#B49B80'].includes(fondo);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>
@font-face{font-family:'HA Mono';src:url('${FUENTES}/IBMPlexMono-Regular.ttf')}
@font-face{font-family:'HA Garamond';src:url('${FUENTES}/EBGaramond-VF.ttf')}
.mono{font-family:'HA Mono',monospace}.serif{font-family:'HA Garamond',Georgia,serif}
</style>
<defs>
<filter id="pluma" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="r"/>
  <feDisplacementMap in="SourceGraphic" in2="r" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="aguada" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="contacto" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="grano" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="11" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.35 0.2"/>
  <feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="${fondo}"/>
<rect width="${W}" height="${H}" fill="${fondo}" filter="url(#grano)"/>
${cuerpo}
${guia ? `<rect x="96" y="216" width="840" height="1284" fill="none" stroke="${claro ? T.sombra : T.medio}" stroke-width="2" stroke-dasharray="10 14" opacity="0.35"/>` : ''}
</svg>`;
}
const pluma = s => `<g filter="url(#pluma)">${s}</g>`;
const texto = (x, y, s, { tam = 56, color = T.tinta, clase = 'serif', ancla = 'start', peso = 400, estilo = 'normal' } = {}) =>
  `<text x="${x}" y="${y}" class="${clase}" font-size="${tam}" fill="${color}" text-anchor="${ancla}" font-weight="${peso}" font-style="${estilo}">${s}</text>`;
const contacto = (cx, cy, rx, alfa = 0.5, color = T.tinta) =>
  `<ellipse cx="${f(cx + rx * 0.06)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(rx * 0.12)}" fill="${color}" opacity="${alfa}" filter="url(#contacto)"/>`;

// ---------- piezas ----------
// Figura de pie, de perfil hacia la derecha (dir 1) o izquierda (-1). (x, y) = pies. h = alto total.
// sombrero: tricornio (Ulloa) | redondo (veedor) | peluca (juez, virrey). brazo: abajo | adelante | puerta
function figura(x, y, h, { dir = 1, cuerpo = T.luz, borde = T.tinta, sombra = T.medio, sombrero = 'tricornio', brazo = 'abajo', grosor = 8, toga = false } = {}) {
  const u = h / 100; // unidades: 100 = alto total
  const P = (px, py) => `${f(x + dir * px * u)} ${f(y - py * u)}`;
  // abrigo (casaca con faldón) o toga larga
  const faldon = toga ? 2 : 30;
  const coat = `M${P(-9, 80)} C${P(-13, 72)} ${P(-14, 55)} ${P(-16, faldon)} L${P(16, faldon)} C${P(15, 50)} ${P(13, 70)} ${P(9, 80)} C${P(5, 83)} ${P(-5, 83)} ${P(-9, 80)}Z`;
  const piernas = toga ? '' : `M${P(-8, 31)} L${P(-7, 3)} L${P(-1, 3)} L${P(-1, 31)}Z M${P(2, 31)} L${P(3, 3)} L${P(9, 3)} L${P(8, 31)}Z`;
  const zapatos = toga ? `M${P(-10, 2)} L${P(12, 2)} L${P(12, 0)} L${P(-10, 0)}Z` : `M${P(-8, 4)} L${P(1, 4)} L${P(3, 0)} L${P(-8, 0)}Z M${P(2, 4)} L${P(10, 4)} L${P(13, 0)} L${P(2, 0)}Z`;
  const cabeza = `M${P(-5, 82)} C${P(-7, 86)} ${P(-7, 93)} ${P(-1, 95)} C${P(5, 96)} ${P(8, 92)} ${P(8, 88)} L${P(10, 86)} L${P(7, 85)} C${P(6, 82)} ${P(3, 81)} ${P(-5, 82)}Z`;
  let somb = '';
  if (sombrero === 'tricornio') somb = `M${P(-12, 93)} C${P(-8, 101)} ${P(-3, 99)} ${P(0, 102)} C${P(4, 99)} ${P(9, 101)} ${P(12, 94)} C${P(5, 96)} ${P(-5, 96)} ${P(-12, 93)}Z`;
  if (sombrero === 'redondo') somb = `M${P(-13, 94)} L${P(13, 94)} L${P(12, 92)} L${P(-12, 92)}Z M${P(-6, 94)} C${P(-6, 101)} ${P(6, 101)} ${P(6, 94)}Z`;
  if (sombrero === 'peluca') somb = `M${P(-8, 90)} C${P(-9, 98)} ${P(6, 99)} ${P(6, 92)} L${P(-1, 92)} L${P(-3, 84)} C${P(-6, 80)} ${P(-10, 78)} ${P(-11, 80)} C${P(-10, 84)} ${P(-9, 87)} ${P(-8, 90)}Z`;
  let arm = '';
  let mano = null;
  if (brazo === 'abajo') { arm = `M${P(-1, 79)} C${P(4, 81)} ${P(8, 79)} ${P(9, 74)} C${P(11, 66)} ${P(12, 58)} ${P(12, 51)} L${P(5, 50)} C${P(5, 58)} ${P(4, 66)} ${P(1, 72)}Z`; mano = [8.5, 46.5]; }
  if (brazo === 'adelante') { arm = `M${P(0, 79)} C${P(8, 76)} ${P(18, 74)} ${P(27, 73)} L${P(27, 66)} C${P(18, 66)} ${P(8, 67)} ${P(2, 70)}Z`; mano = [30, 69.5]; }
  if (brazo === 'puerta') { arm = `M${P(-1, 79)} C${P(8, 80)} ${P(16, 72)} ${P(20, 61)} L${P(14, 59)} C${P(11, 68)} ${P(6, 72)} ${P(1, 72)}Z`; mano = [19, 57]; }
  if (brazo === 'mesa') arm = `M${P(0, 78)} C${P(6, 70)} ${P(14, 58)} ${P(22, 54)} L${P(23, 50)} C${P(14, 53)} ${P(5, 62)} ${P(2, 70)}Z`;
  const puno = mano ? `<ellipse cx="${f(x + dir * mano[0] * u)}" cy="${f(y - mano[1] * u)}" rx="${f(3.4 * u)}" ry="${f(4 * u)}" fill="${cuerpo}" stroke="${borde}" stroke-width="${f(grosor * 0.5)}"/>` : '';
  // sombra propia: cuña del lado contrario a la luz (la luz viene de arriba a la izquierda)
  const cuna = `M${P(4, 80)} C${P(10, 70)} ${P(13, 55)} ${P(16, faldon)} L${P(6, faldon)} C${P(7, 50)} ${P(6, 66)} ${P(4, 80)}Z`;
  const ladoSombra = dir === 1 ? cuna : cuna; // P ya refleja
  return pluma(`${contacto(x, y, 18 * u)}
<path d="${piernas}" fill="${borde}"/><path d="${zapatos}" fill="${borde}"/>
<path d="${coat}" fill="${cuerpo}" stroke="${borde}" stroke-width="${grosor}" stroke-linejoin="round"/>
<path d="${ladoSombra}" fill="${sombra}"/>
<path d="${coat}" fill="none" stroke="${borde}" stroke-width="${grosor}" stroke-linejoin="round"/>
<path d="${cabeza}" fill="${cuerpo}" stroke="${borde}" stroke-width="${grosor * 0.75}"/>
<path d="${somb}" fill="${borde}"/>
${puno}<path d="${arm}" fill="${cuerpo}" stroke="${borde}" stroke-width="${grosor * 0.7}" stroke-linejoin="round"/>`);
}
// Silueta plana (contraluz), para las figuras de la red: una sola masa.
const silueta = (x, y, h, color, opts = {}) => figura(x, y, h, { cuerpo: color, borde: color, sombra: color, grosor: 2, ...opts });

function sillon(x, y, w, color, borde) { // y = base; respaldo alto
  const h = w * 1.6;
  return pluma(`<path d="M${x} ${y} L${x} ${y - h} C${x} ${y - h - w * 0.25} ${x + w} ${y - h - w * 0.25} ${x + w} ${y - h} L${x + w} ${y}
 L${x + w * 0.86} ${y} L${x + w * 0.86} ${y - h * 0.42} L${x + w * 0.14} ${y - h * 0.42} L${x + w * 0.14} ${y}Z" fill="${color}" stroke="${borde}" stroke-width="6"/>`);
}
// Virrey sentado: sillón de respaldo alto (tinta) y la figura sentada encima, de perfil a la izquierda.
function virrey(cx, y, sz, sillonC = T.tinta, figC = T.sombra, borde = T.tinta) {
  const k = v => f(v);
  const back = `M${k(cx - sz / 2)} ${k(y - 0.5 * sz)} L${k(cx - sz / 2)} ${k(y - 1.95 * sz)} Q${k(cx)} ${k(y - 2.3 * sz)} ${k(cx + sz / 2)} ${k(y - 1.95 * sz)} L${k(cx + sz / 2)} ${k(y - 0.5 * sz)}Z`;
  const fin = [-1, 1].map(d => `<circle cx="${k(cx + d * sz / 2)}" cy="${k(y - 2.0 * sz)}" r="${k(sz * 0.07)}" fill="${sillonC}"/>`).join('');
  const patas = `<rect x="${k(cx - sz * 0.62)}" y="${k(y - 0.6 * sz)}" width="${k(sz * 0.1)}" height="${k(0.6 * sz)}" fill="${sillonC}"/><rect x="${k(cx + sz * 0.4)}" y="${k(y - 0.6 * sz)}" width="${k(sz * 0.1)}" height="${k(0.6 * sz)}" fill="${sillonC}"/>`;
  const asiento = `<rect x="${k(cx - sz * 0.66)}" y="${k(y - 0.64 * sz)}" width="${k(sz * 1.2)}" height="${k(sz * 0.1)}" fill="${sillonC}"/>`;
  const fig = `M${k(cx - 0.18 * sz)} ${k(y - 1.3 * sz)} L${k(cx + 0.2 * sz)} ${k(y - 1.3 * sz)} L${k(cx + 0.24 * sz)} ${k(y - 0.66 * sz)} L${k(cx - 0.55 * sz)} ${k(y - 0.66 * sz)} L${k(cx - 0.55 * sz)} ${k(y - 0.02 * sz)} L${k(cx - 0.72 * sz)} ${k(y)} L${k(cx - 0.72 * sz)} ${k(y - 0.06 * sz)} L${k(cx - 0.68 * sz)} ${k(y - 0.08 * sz)} L${k(cx - 0.68 * sz)} ${k(y - 0.82 * sz)} L${k(cx - 0.22 * sz)} ${k(y - 0.86 * sz)}Z`;
  const cab = `<circle cx="${k(cx - 0.05 * sz)}" cy="${k(y - 1.45 * sz)}" r="${k(0.14 * sz)}" fill="${figC}" stroke="${borde}" stroke-width="4"/>
<path d="M${k(cx - 0.02 * sz)} ${k(y - 1.6 * sz)} C${k(cx + 0.2 * sz)} ${k(y - 1.6 * sz)} ${k(cx + 0.24 * sz)} ${k(y - 1.4 * sz)} ${k(cx + 0.2 * sz)} ${k(y - 1.22 * sz)} L${k(cx + 0.06 * sz)} ${k(y - 1.25 * sz)} C${k(cx + 0.08 * sz)} ${k(y - 1.4 * sz)} ${k(cx + 0.04 * sz)} ${k(y - 1.5 * sz)} ${k(cx - 0.02 * sz)} ${k(y - 1.6 * sz)}Z" fill="${borde}"/>`;
  return pluma(contacto(cx, y, sz * 0.8, 0.5) + `<path d="${back}" fill="${sillonC}"/>${fin}${patas}${asiento}<path d="${fig}" fill="${figC}" stroke="${borde}" stroke-width="5" stroke-linejoin="round"/>${cab}`);
}

function hilo(x1, y1, x2, y2, { curva = 0.25, ancho = 6, color = T.rojo, op = 1, casco = false } = {}) {
  const mx = (x1 + x2) / 2 + (y2 - y1) * curva, my = (y1 + y2) / 2 - (x2 - x1) * curva;
  const d = `M${f(x1)} ${f(y1)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`;
  return (casco ? `<path d="${d}" fill="none" stroke="${T.luz}" stroke-width="${ancho + 8}" stroke-linecap="round"/>` : '') + `<path d="M${f(x1)} ${f(y1)} Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round" opacity="${op}"/>`;
}

// Regla de tinta 1696–1784 (sistema de la serie). y = línea. disco en el año; tramo opcional.
const X0 = 120, X1 = 912;
const xa = a => X0 + (a - 1696) / 88 * (X1 - X0);
function regla(y, { anio = 1760, tramo = null, color = T.tinta, rotulo = '1760 · Huancavelica, Perú', anillo = 'abierto', fondoDisco = T.papel } = {}) {
  const cx = xa(anio);
  const tr = tramo ? `<line x1="${xa(tramo[0])}" y1="${y}" x2="${xa(tramo[1])}" y2="${y}" stroke="${color}" stroke-width="12" stroke-linecap="round"/>` : '';
  const ring = anillo === 'cerrado'
    ? `<circle cx="${cx}" cy="${y}" r="26" fill="none" stroke="${color}" stroke-width="6"/>`
    : `<path d="M${f(cx + 26)} ${y} A26 26 0 1 1 ${f(cx + 26 * Math.cos(-0.9))} ${f(y + 26 * Math.sin(-0.9))}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
  return pluma(`<line x1="${X0}" y1="${y}" x2="${X1}" y2="${y}" stroke="${color}" stroke-width="4"/>
<line x1="${X0}" y1="${y - 16}" x2="${X0}" y2="${y + 16}" stroke="${color}" stroke-width="4"/>
<line x1="${X1}" y1="${y - 16}" x2="${X1}" y2="${y + 16}" stroke="${color}" stroke-width="4"/>${tr}
<circle cx="${cx}" cy="${y}" r="12" fill="${color}"/>${ring}`) +
    texto(X0, y + 52, '1696', { tam: 30, clase: 'mono', color }) + texto(X1, y + 52, '1784', { tam: 30, clase: 'mono', color, ancla: 'end' }) +
    (rotulo ? texto(96, y - 44, rotulo, { tam: 36, clase: 'mono', color }) : '');
}

// Pila de legajos (semilla). base en y, centro x, ancho w, n hojas, colores
function pila(cx, yb, w, n, { seed = 5, cara = T.luz, canto = T.medio, borde = T.tinta, cordel = T.sombra, grosor = 4, hMin = 14, hMax = 30 } = {}) {
  const r = makeRng(seed); let y = yb, s = '';
  for (let i = 0; i < n; i++) {
    const hh = r.range(hMin, hMax) * (w / 600), ww = w * r.range(0.82, 1), dx = r.range(-0.06, 0.06) * w, rot = r.range(-2.2, 2.2);
    const x = cx - ww / 2 + dx;
    s += `<g transform="rotate(${f(rot)} ${f(cx + dx)} ${f(y - hh / 2)})"><rect x="${f(x)}" y="${f(y - hh)}" width="${f(ww)}" height="${f(hh)}" fill="${i % 4 === 3 ? canto : cara}" stroke="${borde}" stroke-width="${grosor}"/>`;
    if (i % 6 === 2) s += `<line x1="${f(x + ww * 0.3)}" y1="${f(y - hh)}" x2="${f(x + ww * 0.3)}" y2="${f(y)}" stroke="${cordel}" stroke-width="${grosor * 1.5}"/>`;
    s += '</g>'; y -= hh * 0.92;
  }
  // sombra del lado derecho (luz arriba-izquierda)
  return pluma(contacto(cx, yb, w * 0.55, 0.55) + s + `<path d="M${f(cx + w * 0.38)} ${f(yb)} L${f(cx + w * 0.5)} ${f(yb)} L${f(cx + w * 0.5)} ${f(y)} L${f(cx + w * 0.38)} ${f(y)}Z" fill="${borde}" opacity="0.35"/>`) + `<!--tope ${f(y)}-->`;
}
function topePila(cx, yb, w, n, o = {}) { const m = pila(cx, yb, w, n, o).match(/tope ([\d.-]+)/); return +m[1]; }

// Puerta de piedra con arco. abierta: 0 cerrada · 1 abierta. (x,y) esquina inf. izq. del vano; w ancho; h alto
function puerta(x, y, w, h, abierta, { piedra = T.medio, vano = T.tinta, hoja = T.sombra } = {}) {
  const arco = `M${x} ${y} L${x} ${y - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} L${x + w} ${y}Z`;
  const marco = `M${x - 70} ${y} L${x - 70} ${y - h + w / 2} A${w / 2 + 70} ${w / 2 + 70} 0 0 1 ${x + w + 70} ${y - h + w / 2} L${x + w + 70} ${y}Z`;
  let sill = '';
  for (let i = 0; i < 7; i++) { const yy = y - (i + 1) * (h / 7); sill += `<line x1="${x - 70}" y1="${f(yy)}" x2="${x}" y2="${f(yy)}" stroke="${T.sombra}" stroke-width="4"/><line x1="${x + w}" y1="${f(yy)}" x2="${x + w + 70}" y2="${f(yy)}" stroke="${T.sombra}" stroke-width="4"/>`; }
  let hojaS = '';
  if (abierta < 0.5) {
    hojaS = `<path d="${arco}" fill="${hoja}" stroke="${T.tinta}" stroke-width="6"/>` +
      [1, 2, 3].map(k => `<line x1="${f(x + w * k / 4)}" y1="${y}" x2="${f(x + w * k / 4)}" y2="${f(y - h + w / 2 - (k === 2 ? w / 2 : w / 2 * 0.86))}" stroke="${T.tinta}" stroke-width="4"/>`).join('') +
      `<circle cx="${x + w * 0.82}" cy="${y - h * 0.45}" r="12" fill="${T.tinta}"/>`;
  } else {
    // hoja abierta hacia afuera: un trapecio angosto pegado a la bisagra izquierda
    hojaS = `<path d="M${x} ${y} L${x} ${y - h + w / 2} L${x - w * 0.32} ${y - h + w / 2 + 40} L${x - w * 0.32} ${y + 30}Z" fill="${hoja}" stroke="${T.tinta}" stroke-width="6"/>`;
  }
  return pluma(`<path d="${marco}" fill="${piedra}" stroke="${T.tinta}" stroke-width="8"/>${sill}<path d="${arco}" fill="${vano}"/>${hojaS}`);
}

function ficha(x, y, lineas, { w = 600 } = {}) {
  const h = 40 + lineas.length * 50;
  return pluma(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${T.luz}" stroke="${T.tinta}" stroke-width="4"/>`) +
    lineas.map((l, i) => texto(x + 28, y + 62 + i * 50, l, { tam: 36, clase: 'mono' })).join('');
}

// Cerro con bocamina, achurado
function cerro(seed) {
  const r = makeRng(seed);
  let ach = '';
  for (let i = 0; i < 46; i++) { const yy = 760 + i * 15; const x1 = 120 + r.range(0, 120) + Math.max(0, (1060 - yy)) * 0.9; ach += `<line x1="${f(x1)}" y1="${yy}" x2="${f(x1 + r.range(160, 420))}" y2="${f(yy + 6)}" stroke="${T.sombra}" stroke-width="2.5"/>`; }
  return pluma(`<path d="M-20 1500 L-20 1180 C120 1060 260 820 470 640 C560 570 640 560 720 640 C860 780 980 900 1100 960 L1100 1500Z" fill="${T.medio}" stroke="${T.tinta}" stroke-width="8"/>
<path d="M720 640 C860 780 980 900 1100 960 L1100 1500 L700 1500 C760 1200 760 900 720 640Z" fill="${T.sombra}"/>
<clipPath id="cl-cerro"><path d="M-20 1500 L-20 1180 C120 1060 260 820 470 640 C560 570 640 560 720 640 L700 1500Z"/></clipPath>
<g clip-path="url(#cl-cerro)">${ach}</g>
<path d="M420 1500 L420 1240 A120 120 0 0 1 660 1240 L660 1500Z" fill="${T.tinta}"/>
<path d="M380 1500 L380 1240 A160 160 0 0 1 700 1240 L700 1500" fill="none" stroke="${T.tinta}" stroke-width="10"/>`);
}

// ---------- MINIATURAS ----------
const M = [];
const add = (o) => M.push(o);

// 1 · cuadro 0
add({ n: 1, t: '0,00–0,14', plano: 'general', sv: 'la red + subir',
  af: 'Ulloa está abajo y solo; la red de hilos rojos sube por encima de él hasta el virrey.',
  texto: '«¿Se podía limpiar la mina?» (pregunta de Plataforma, biblia)',
  svg: svg(
    `<rect x="0" y="1380" width="${W}" height="540" fill="${T.sombra}"/>` +
    virrey(760, 640, 200) +
    silueta(700, 1010, 230, T.sombra, { sombrero: 'peluca', dir: -1, toga: true }) +
    silueta(560, 1330, 200, T.sombra, { sombrero: 'redondo', dir: -1 }) + silueta(700, 1340, 210, T.sombra, { sombrero: 'redondo', dir: -1 }) + silueta(840, 1330, 190, T.sombra, { sombrero: 'redondo', dir: -1 }) +
    hilo(560, 1190, 690, 860, { curva: 0.15 }) + hilo(700, 1200, 700, 860, { curva: -0.05 }) + hilo(840, 1200, 710, 860, { curva: -0.2 }) +
    hilo(700, 800, 760, 520, { curva: 0.1, ancho: 8 }) + hilo(660, 820, 740, 520, { curva: -0.25, ancho: 5 }) +
    figura(270, 1400, 760, { brazo: 'abajo' }) +
    texto(96, 330, '¿Se podía limpiar', { tam: 64 }) + texto(96, 400, 'la mina?', { tam: 64 })
  ) });

// 2 · Huancavelica, 1760: la mina, la regla entra
add({ n: 2, t: '0,14–5,28', plano: 'general', sv: 'la mina + gobernar (Ulloa ante la bocamina)',
  af: 'Huancavelica, 1760: Ulloa ante la boca de la mina del rey; la regla marca el año (entra en «1760», 1,30 s; sale a 4,6 s).',
  texto: 'solo la regla 1696–1784 y el rótulo «1760 · Huancavelica, Perú» (biblia, anclaje; puerta V1)',
  svg: svg(cerro(21) + regla(330) + figura(250, 1480, 470, { brazo: 'abajo' }) + `<rect x="0" y="1500" width="${W}" height="420" fill="${T.tinta}"/>`) });

// 3 · ficha de Ulloa
add({ n: 3, t: '5,28–6,92', plano: 'medio', sv: 'Ulloa + gobernar (ficha)',
  af: 'Este es el hombre: un marino que gobierna la mina; la ficha entra en «marino» (5,28 s), antes de que pierda.',
  texto: 'ficha «el marino · Antonio de Ulloa · gobernador de Huancavelica» (p. 88); sin regla. Sigue reducida en m04 hasta 8,84 s',
  svg: svg(`<rect x="0" y="0" width="${W}" height="${H}" fill="${T.medio}" opacity="0.45"/>` +
    pluma(`<path d="M600 1500 C620 1300 700 1180 820 1140 L1080 1100 L1080 1500Z" fill="${T.sombra}"/>`) +
    figura(470, 2330, 1880, { brazo: 'abajo', grosor: 12 }) +
    ficha(96, 1250, ['el marino', 'Antonio de Ulloa', 'gobernador de Huancavelica'], { w: 640 })) });

// 4 · mete presos a los veedores (1760)
add({ n: 4, t: '6,92–12,56', plano: 'medio', sv: 'la puerta + cerrarse',
  af: 'Ulloa encierra a los inspectores (la puerta se cierra en «presos»), que se habían aliado con los mineros.',
  texto: 'rótulo «los inspectores de la mina» (p. 85, glosa [INF]); la ficha de 03, reducida, hasta 8,84 s',
  svg: svg(`<rect x="0" y="1400" width="${W}" height="520" fill="${T.sombra}"/>` +
    puerta(470, 1400, 300, 720, 0) +
    silueta(560, 1395, 330, T.tinta, { sombrero: 'redondo', dir: 1 }) + silueta(660, 1400, 320, T.tinta, { sombrero: 'redondo', dir: 1 }) +
    figura(250, 1420, 600, { brazo: 'puerta' }) +
    hilo(600, 1140, 900, 1290, { curva: -0.25, ancho: 5 }) + silueta(905, 1400, 150, T.sombra, { sombrero: 'redondo', dir: -1 }) +
    texto(96, 330, 'los inspectores', { tam: 56 }) + texto(96, 392, 'de la mina', { tam: 56 }) +
    `<g transform="translate(96 1580) scale(0.6) translate(-96 -1250)">${ficha(96, 1250, ['el marino', 'Antonio de Ulloa', 'gobernador de Huancavelica'], { w: 640 })}</g>`) });

// 5 · al año siguiente, libres (1761)
add({ n: 5, t: '12,56–16,40', plano: 'medio (mismo encuadre que 4)', sv: 'la puerta + abrirse',
  af: 'La misma puerta, un año después: un juez de Lima la abre (en «libres», 14,72 s) y los inspectores salen.',
  texto: 'rótulos «un juez de Lima» y «fines de 1761» (pp. 87-88)',
  svg: svg(`<rect x="0" y="1400" width="${W}" height="520" fill="${T.sombra}"/>` +
    puerta(470, 1400, 300, 720, 1) +
    figura(440, 1410, 560, { cuerpo: T.sombra, sombra: T.tinta, sombrero: 'peluca', dir: 1, toga: true, brazo: 'puerta', grosor: 6 }) +
    silueta(720, 1420, 330, T.sombra, { sombrero: 'redondo', dir: 1 }) + silueta(850, 1430, 320, T.sombra, { sombrero: 'redondo', dir: 1 }) +
    texto(96, 330, 'un juez de Lima', { tam: 56 }) + texto(96, 396, 'fines de 1761', { tam: 40, clase: 'mono', color: T.sombra })) });

// 6 · los 10 000 pesos que no pagó
add({ n: 6, t: '16,40–24,52', plano: 'detalle', sv: 'la bolsa + quedarse (no sube)',
  af: 'El cargo traía un soborno para el virrey: la bolsa manda el cuadro (45 % del ancho), la mano de Ulloa queda quieta y la bolsa no sube.',
  texto: '«10 000 pesos» y «según Ulloa» (p. 88); «para el virrey» lo dice la voz y lo muestra el hilo',
  svg: svg(pluma(`<rect x="0" y="760" width="${W}" height="1160" fill="${T.sombra}"/>
<path d="M0 760 L${W} 760" stroke="${T.tinta}" stroke-width="10"/>
<rect x="0" y="700" width="${W}" height="60" fill="${T.medio}"/>`) +
    `<g transform="translate(-150 0)">` + pluma(`<path d="M-20 1230 C160 1200 320 1190 470 1210 C520 1220 560 1260 540 1300 C520 1340 470 1350 420 1345 L-20 1360Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="8"/>
<path d="M-20 1215 L180 1205 L190 1370 L-20 1380Z" fill="${T.tinta}"/>
<path d="M300 1262 C360 1258 420 1262 480 1272 M300 1300 C360 1298 420 1302 470 1312" fill="none" stroke="${T.medio}" stroke-width="4"/><path d="M300 1215 C340 1170 400 1160 430 1180 C420 1200 380 1210 360 1222Z" fill="${T.luz}" stroke="${T.tinta}" stroke-width="6"/>`) + '</g>' +
    contacto(680, 1250, 300, 0.6) +
    `<g transform="translate(680 1250) scale(2) translate(-740 -1250)">` + pluma(`<path d="M620 1250 C600 1130 640 1050 700 1010 L680 960 C700 940 780 940 800 960 L780 1010 C840 1050 880 1130 860 1250Z" fill="${T.medio}" stroke="${T.tinta}" stroke-width="8"/>
<path d="M780 1020 C830 1060 860 1140 850 1245 L800 1245 C810 1150 800 1070 780 1020Z" fill="${T.sombra}"/>
<path d="M690 985 L790 985" stroke="${T.tinta}" stroke-width="10"/>`) + '</g>' +
    hilo(680, 670, 800, 216, { curva: 0.12, ancho: 7 }) +
    texto(96, 330, '10 000 pesos', { tam: 64 }) + texto(96, 396, 'según Ulloa', { tam: 40, color: T.sombra, estilo: 'italic' }) +
    pluma(`<path d="M640 216 L640 360 L940 360 L940 216" fill="${T.tinta}" opacity="0.0"/>`)) });

// 7 · la red sube: escalera del palacio
const escalera = (() => { let s = ''; for (let i = 0; i < 12; i++) { const x = 360 + i * 50, y = 1480 - i * 70; s += `<rect x="${x}" y="${y - 70}" width="${W - x}" height="70" fill="${T.medio}" stroke="${T.tinta}" stroke-width="4"/><rect x="${x}" y="${y - 22}" width="${W - x}" height="22" fill="${T.sombra}"/>`; } return pluma(s); })();
add({ n: 7, t: '24,52–29,58', plano: 'general', sv: 'la red + subir (escalera)',
  af: 'La red sube más alto que Ulloa: de los inspectores, por varios jueces de Lima, hasta el virrey.',
  texto: 'rótulo «Amat» sobre el virrey (biblia: «el virrey» en voz, «Amat» en rótulo)',
  svg: svg(`<rect x="0" y="0" width="${W}" height="${H}" fill="${T.sombra}" opacity="0.28"/>` + escalera +
    virrey(880, 650, 140) +
    silueta(420, 1410, 190, T.tinta, { sombrero: 'redondo' }) + silueta(490, 1340, 180, T.tinta, { sombrero: 'redondo' }) +
    silueta(630, 1130, 220, T.tinta, { sombrero: 'peluca', toga: true }) + silueta(780, 920, 210, T.tinta, { sombrero: 'peluca', toga: true }) +
    hilo(450, 1270, 655, 1000, { curva: -0.18, casco: true }) + hilo(515, 1200, 660, 1000, { curva: -0.1, casco: true }) +
    hilo(665, 1000, 805, 800, { curva: -0.2, casco: true }) + hilo(810, 800, 850, 470, { curva: -0.12, ancho: 8, casco: true }) +
    figura(190, 1500, 420, { brazo: 'abajo' }) + `<rect x="0" y="1500" width="${W}" height="420" fill="${T.tinta}"/>` +
    texto(760, 420, 'Amat', { tam: 56, ancla: 'end' })) });

// 8 · dos estados: los primeros fallos (a) y la acusación que gira (b)
const base08 = () => `<rect x="0" y="0" width="${W}" height="${H}" fill="${T.sombra}" opacity="0.55"/><rect x="0" y="1380" width="${W}" height="540" fill="${T.tinta}"/>` +
  virrey(840, 1380, 190) + silueta(640, 1380, 430, T.tinta, { sombrero: 'peluca', dir: -1, toga: true, brazo: 'adelante' }) +
  hilo(640, 1060, 820, 1020, { curva: 0.3, ancho: 6, casco: true }) + figura(230, 1400, 520, { brazo: 'abajo' });
add({ n: 8, k: 'm08a', t: '29,58–32,24', plano: 'medio', sv: 'la denuncia + avanzar (hacia ellos)',
  af: 'Los primeros fallos le dan la razón: la flecha punteada sale de Ulloa hacia el virrey y el fiscal.',
  texto: 'ninguno (la voz dice «los primeros fallos le dieron la razón», p. 88)',
  svg: svg(base08() + pluma(`<path d="M330 900 L560 900" stroke="${T.tinta}" stroke-width="20" stroke-dasharray="4 30" stroke-linecap="round"/>
<path d="M590 900 L540 860 L540 940Z" fill="${T.tinta}"/>`)) });
add({ n: 8, k: 'm08b', t: '32,24–37,26', plano: 'medio (mismo encuadre que 08a)', sv: 'la acusación + girar 180° (en «pero»)',
  af: 'La acusación cambia de lado: el que denunciaba queda acusado de los mismos delitos.',
  texto: '«los mismos delitos» (p. 88)',
  svg: svg(base08() +
    pluma(`<path d="M330 760 L540 760" stroke="${T.medio}" stroke-width="12" stroke-dasharray="4 24" stroke-linecap="round"/>
<path d="M440 700 A110 110 0 0 1 660 720" fill="none" stroke="${T.luz}" stroke-width="5" stroke-dasharray="4 14"/>
<path d="M600 900 L380 900" stroke="${T.tinta}" stroke-width="26" stroke-linecap="round"/>
<path d="M350 900 L415 848 L415 952Z" fill="${T.tinta}"/>`) +
    pila(500, 1380, 160, 6, { seed: 8 }) +
    texto(96, 330, 'los mismos', { tam: 64 }) + texto(96, 400, 'delitos', { tam: 64 })) });

// 9 · la pila frente a Ulloa (quietud previa 1,5 s)
add({ n: 9, t: '37,26–45,44', plano: 'general', sv: 'la pila + crecer; la red + sostener (entra en «red», 43,62)',
  af: 'Las investigaciones se apilan frente a Ulloa, y la pila cuelga de la red: detrás suben los hilos rojos hacia el virrey, fuera del cuadro.',
  texto: 'sin rótulo; quietud de 1,56 s (43,88–45,44) antes del golpe',
  svg: svg(`<rect x="0" y="0" width="${W}" height="${H}" fill="${T.sombra}"/><rect x="0" y="1420" width="${W}" height="500" fill="${T.tinta}"/>` +
    hilo(230, 660, 120, 216, { curva: 0.1, casco: true }) + hilo(420, 650, 520, 216, { curva: -0.1, ancho: 8, casco: true }) +
    hilo(640, 660, 760, 216, { curva: -0.12, casco: true }) + hilo(700, 900, 930, 300, { curva: -0.15, casco: true }) +
    pila(440, 1420, 620, 30, { seed: 3, cara: T.medio, canto: T.sombra, hMin: 18, hMax: 34 }) +
    figura(860, 1430, 360, { brazo: 'abajo', dir: -1 })) });

// 10 · GOLPE: «…y perdió» · casi negro, 2 s de silencio
add({ n: 10, t: '45,44–48,20', plano: 'general, quieto', sv: 'Ulloa + perder (la pila lo tapa todo)',
  af: 'Y perdió: la pila oscura llena el cuadro y Ulloa queda como una figura chica de luz al pie.',
  texto: 'ninguno: el corte cae en «perdió» (45,56 s); después, 2,30 s de silencio',
  golpe: true,
  svg: svg(`<rect x="0" y="1640" width="${W}" height="280" fill="#0F0D0B"/>` +
    pila(540, 1640, 1180, 40, { seed: 4, cara: '#1B1712', canto: '#120F0C', borde: '#2E261F', cordel: '#2E261F', hMin: 28, hMax: 46, grosor: 3 }) +
    pluma(`<line x1="96" y1="1640" x2="984" y2="1640" stroke="${T.sombra}" stroke-width="3"/>`) +
    figura(850, 1640, 250, { brazo: 'abajo', dir: -1, cuerpo: T.luz, borde: T.medio, sombra: T.medio, grosor: 5 }),
    { fondo: T.casiNegro }) });

// 11 · la regla vuelve en luz · «Dejó el Perú en 1764»
add({ n: 11, t: '48,20–52,8', plano: 'general, quieto', sv: 'la regla + volver (marca 1764)',
  af: 'Después del silencio vuelve la regla en luz: el tramo 1760–1764 dice cuánto duró y dónde terminó; Ulloa ya no está.',
  texto: 'solo la regla (tramo 1760–1764, disco en 1764, rótulo «1760–1764 · Huancavelica, Perú»); la frase la dice la voz (p. 84)',
  svg: svg(pila(540, 1640, 1180, 40, { seed: 4, cara: '#4F4237', canto: '#4F4237', borde: '#3E332A', cordel: '#3E332A', hMin: 28, hMax: 46, grosor: 3 }) +
    regla(330, { anio: 1764, tramo: [1760, 1764], color: T.luz, rotulo: '1760–1764 · Huancavelica, Perú', fondoDisco: T.cierre }) ,
    { fondo: T.cierre }) });

// 12 · el anillo se cierra · imagen quieta ≥ 1,5 s · bucle
add({ n: 12, t: '52,8–53,5', plano: 'general, quieto (mismo encuadre que 11)', sv: 'el anillo + cerrarse (trazo de pluma)',
  af: 'El cuento se cierra: en el mismo plano general, el anillo del año se completa con un trazo de pluma y vuelve el cuadro 0.',
  texto: 'sin texto nuevo; corte de 6–10 cuadros al cuadro 0',
  svg: svg(pila(540, 1640, 1180, 40, { seed: 4, cara: '#4F4237', canto: '#4F4237', borde: '#3E332A', cordel: '#3E332A', hMin: 28, hMax: 46, grosor: 3 }) +
    regla(330, { anio: 1764, tramo: [1760, 1764], color: T.luz, rotulo: '1760–1764 · Huancavelica, Perú', anillo: 'cerrado', fondoDisco: T.cierre }),
    { fondo: T.cierre }) });

// ---------- CONCEPTOS (6) ----------
const C = [];
C.push({ id: 'c1', grupo: 'Cuadro 0', nombre: 'A · La red sobre su cabeza', af: 'La red está por encima de Ulloa: sube de los inspectores al virrey.',
  rel: 'jerarquía vertical', svg: M[0].svg });
C.push({ id: 'c2', grupo: 'Cuadro 0', nombre: 'B · El hilo que sale por la puerta', af: 'Lo que Ulloa encierra tiene una salida por arriba: el hilo pasa bajo la puerta y sube al sillón.',
  rel: 'contención que falla',
  svg: svg(`<rect x="0" y="1400" width="${W}" height="520" fill="${T.sombra}"/>` + puerta(430, 1400, 320, 760, 0) +
    hilo(600, 1398, 860, 1300, { curva: 0.05, ancho: 6 }) + `<path d="M860 1300 C980 1100 820 900 860 660" fill="none" stroke="${T.rojo}" stroke-width="6"/>` +
    virrey(860, 640, 130) + figura(230, 1420, 640, { brazo: 'puerta' }) +
    texto(96, 330, '¿Se podía limpiar', { tam: 56 }) + texto(96, 392, 'la mina?', { tam: 56 })) });
C.push({ id: 'c3', grupo: 'Proceso', nombre: 'A · La misma puerta, dos años', af: 'Lo que hizo Ulloa se deshace en el mismo lugar: cerrada en 1760, abierta en 1761.',
  rel: 'transformación (se revierte)',
  svg: svg(`<rect x="0" y="1000" width="${W}" height="20" fill="${T.tinta}"/>` +
    `<g transform="translate(206 75) scale(0.5)">${puerta(470, 1400, 300, 720, 0)}${silueta(600, 1400, 330, T.tinta, { sombrero: 'redondo' })}</g>` +
    `<g transform="translate(206 775) scale(0.5)">${puerta(470, 1400, 300, 720, 1)}${silueta(760, 1420, 330, T.sombra, { sombrero: 'redondo' })}</g>` +
    texto(96, 330, '1760', { tam: 56, clase: 'mono' }) + texto(96, 1130, '1761', { tam: 56, clase: 'mono' })) });
C.push({ id: 'c4', grupo: 'Proceso', nombre: 'B · Los papeles cambian de lado (cenital)', af: 'La mesa vista desde arriba: los papeles de la denuncia cruzan la mesa y vuelven contra Ulloa.',
  rel: 'inversión',
  svg: svg(pluma(`<rect x="140" y="420" width="800" height="1040" fill="${T.sombra}" stroke="${T.tinta}" stroke-width="8"/>
<line x1="140" y1="940" x2="940" y2="940" stroke="${T.medio}" stroke-width="4" stroke-dasharray="8 16"/>
<circle cx="540" cy="1560" r="90" fill="${T.luz}" stroke="${T.tinta}" stroke-width="8"/><path d="M450 1540 L630 1540 L600 1500 L480 1500Z" fill="${T.tinta}"/>
<circle cx="540" cy="330" r="80" fill="${T.tinta}"/>`) +
    pila(420, 860, 260, 6, { seed: 12 }) + pila(660, 1300, 300, 12, { seed: 13 }) +
    pluma(`<path d="M420 880 C420 1020 560 1080 640 1140" fill="none" stroke="${T.luz}" stroke-width="10" stroke-dasharray="4 18" stroke-linecap="round"/>`)) });
C.push({ id: 'c5', grupo: 'Golpe', nombre: 'A · La pila (elegido)', af: 'Y perdió: la pila oscura llena el cuadro; Ulloa queda chico, en luz, al pie.',
  rel: 'proporción (aplastamiento)', svg: M.find(m => m.n === 10).svg });
C.push({ id: 'c6', grupo: 'Golpe', nombre: 'B · Picado: el fondo del pozo', af: 'Visto desde arriba, Ulloa es un punto de luz al fondo de la mina: se quedó solo.',
  rel: 'aislamiento',
  svg: svg(pluma(`<ellipse cx="516" cy="420" rx="430" ry="150" fill="${T.medio}" stroke="${T.tinta}" stroke-width="8"/>
<ellipse cx="516" cy="440" rx="380" ry="120" fill="${T.tinta}"/>
<path d="M136 440 L420 1250 L612 1250 L896 440 C700 520 330 520 136 440Z" fill="#1E1914"/>
${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M${136 + k * 127} 450 L${420 + k * 32} 1250" stroke="${T.sombra}" stroke-width="3" opacity="0.7"/>`).join('')}
<ellipse cx="516" cy="1250" rx="96" ry="30" fill="#100D0A"/>
<circle cx="516" cy="1238" r="16" fill="${T.luz}"/><ellipse cx="530" cy="1252" rx="22" ry="7" fill="${T.luz}" opacity="0.5"/>`),
    { fondo: T.casiNegro }) });

// ---------- salida ----------
for (const m of M) { m.k ??= `m${String(m.n).padStart(2, '0')}`; writeFileSync(join(AQUI, `${m.k}.svg`), m.svg); }
for (const c of C) writeFileSync(join(AQUI, `${c.id}.svg`), c.svg);
writeFileSync(join(AQUI, 'datos.json'), JSON.stringify({
  miniaturas: M.map(({ svg: _, ...r }) => r), conceptos: C.map(({ svg: _, ...r }) => r),
}, null, 1));
console.log('ok', M.length, 'miniaturas', C.length, 'conceptos');
