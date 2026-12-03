// Conversiones OKLCH <-> sRGB con recorte de gama, contraste WCAG 2, APCA,
// ΔE OK y simulación de daltonismo (Machado 2009). Sin dependencias.
'use strict';

const cbrt = Math.cbrt;
const clamp01 = x => Math.min(1, Math.max(0, x));

// sRGB (0..1, codificado) <-> lineal
const toLin = c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
const toGam = c => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

function linRgbToOklab([r, g, b]) {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const l_ = cbrt(l), m_ = cbrt(m), s_ = cbrt(s);
  return [
    0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_,
  ];
}
function oklabToLinRgb([L, a, b]) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
  ];
}
const oklchToOklab = ([L, C, h]) => [L, C * Math.cos(h * Math.PI / 180), C * Math.sin(h * Math.PI / 180)];
function oklabToOklch([L, a, b]) {
  const C = Math.hypot(a, b);
  let h = Math.atan2(b, a) * 180 / Math.PI;
  if (h < 0) h += 360;
  return [L, C, C < 1e-6 ? 0 : h];
}

const EPS = 1e-6;
const inGamut = lin => lin.every(c => c >= -EPS && c <= 1 + EPS);

// Recorte de gama: conserva L y h, baja C por bisección hasta entrar en sRGB.
function oklchToSrgb(lch) {
  let [L, C, h] = lch;
  L = clamp01(L);
  let lin = oklabToLinRgb(oklchToOklab([L, C, h]));
  let clipped = false, Cout = C;
  if (!inGamut(lin)) {
    clipped = true;
    let lo = 0, hi = C;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklabToLinRgb(oklchToOklab([L, mid, h])))) lo = mid; else hi = mid;
    }
    Cout = lo;
    lin = oklabToLinRgb(oklchToOklab([L, lo, h]));
  }
  const rgb = lin.map(c => clamp01(toGam(clamp01(c))));
  return { rgb, clipped, C: Cout };
}
const to255 = rgb => rgb.map(c => Math.round(c * 255));
const hex = rgb => '#' + to255(rgb).map(v => v.toString(16).padStart(2, '0')).join('');
function parseHex(h) {
  h = h.replace('#', '');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
}
function parseCss(str) { // "rgb(r, g, b)" o "rgba(r,g,b,a)" o "#rrggbb"
  if (str.startsWith('#')) return parseHex(str);
  const m = str.match(/rgba?\(([^)]+)\)/);
  if (!m) throw new Error('color no soportado: ' + str);
  const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return { rgb: [p[0] / 255, p[1] / 255, p[2] / 255], a: p.length > 3 ? p[3] : 1 };
}
const srgbToOklab = rgb => linRgbToOklab(rgb.map(toLin));
const srgbToOklch = rgb => oklabToOklch(srgbToOklab(rgb));
const oklch = (L, C, h) => hex(oklchToSrgb([L, C, h]).rgb);

// WCAG 2.x
const relLum = rgb => { const [r, g, b] = rgb.map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
function wcag(a, b) {
  const la = relLum(a), lb = relLum(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// APCA-W3 0.0.98G-4g (Lc con signo; positivo = texto oscuro sobre claro)
function apca(txt, bg) {
  const Y = rgb => { const [r, g, b] = rgb; return 0.2126729 * r ** 2.4 + 0.7151522 * g ** 2.4 + 0.0721750 * b ** 2.4; };
  const clampY = y => (y > 0.022 ? y : y + Math.pow(0.022 - y, 1.414));
  const yt = clampY(Y(txt)), yb = clampY(Y(bg));
  if (Math.abs(yb - yt) < 0.0005) return 0;
  let out;
  if (yb > yt) { const s = (yb ** 0.56 - yt ** 0.57) * 1.14; out = s < 0.1 ? 0 : s - 0.027; }
  else { const s = (yb ** 0.65 - yt ** 0.62) * 1.14; out = s > -0.1 ? 0 : s + 0.027; }
  return out * 100;
}

// ΔE OK (distancia euclidiana en OKLab, escala 0..~1)
function deOk(a, b) { const A = srgbToOklab(a), B = srgbToOklab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }

// Machado, Oliveira y Fernandes (2009), severidad 1.0, en RGB lineal
const MACHADO = {
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
};
function simulate(rgb, tipo) {
  const M = MACHADO[tipo];
  const lin = rgb.map(toLin);
  const o = M.map(r => r[0] * lin[0] + r[1] * lin[1] + r[2] * lin[2]);
  return o.map(c => toGam(clamp01(c)));
}
// Gris "de captura": luma Rec. 709 sobre valores codificados (como en revision-video.md), 0..255
const luma709 = rgb => 255 * (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]);
// Gris perceptual: L de OKLab del color
const okL = rgb => srgbToOklab(rgb)[0];

// Mezcla en sRGB codificado (lo que hace una transición CSS entre dos hex)
const mixSrgb = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

module.exports = {
  toLin, toGam, linRgbToOklab, oklabToLinRgb, oklchToOklab, oklabToOklch, oklchToSrgb,
  srgbToOklab, srgbToOklch, oklch, hex, parseHex, parseCss, to255, relLum, wcag, apca, deOk,
  simulate, luma709, okL, mixSrgb,
};

// Línea de comandos:
//   node color.js contraste <color> <fondo>   → WCAG, APCA Lc, ΔE OK
//   node color.js oklch <L> <C> <h>           → hex (avisa si recortó la gama)
//   node color.js info <color>                → OKLCH y simulación de daltonismo
// Colores en #rrggbb.
if (require.main === module) {
  const [cmd, ...r] = process.argv.slice(2);
  const uso = 'uso: node color.js contraste #texto #fondo | oklch L C h | info #color';
  try {
    if (cmd === 'contraste' && r.length === 2) {
      const [t, f] = r.map(parseHex);
      console.log(`WCAG ${wcag(t, f).toFixed(2)}:1 · APCA Lc ${apca(t, f).toFixed(1)} · ΔE OK ${deOk(t, f).toFixed(3)}`);
    } else if (cmd === 'oklch' && r.length === 3) {
      const out = oklchToSrgb(r.map(Number));
      console.log(hex(out.rgb) + (out.clipped ? ` (recortado a C ${out.C.toFixed(3)})` : ''));
    } else if (cmd === 'info' && r.length === 1) {
      const c = parseHex(r[0]); const [L, C, h] = srgbToOklch(c);
      console.log(`oklch(${L.toFixed(3)} ${C.toFixed(3)} ${h.toFixed(1)}) · deutan ${hex(simulate(c, 'deutan'))} · protan ${hex(simulate(c, 'protan'))} · tritan ${hex(simulate(c, 'tritan'))}`);
    } else { console.log(uso); process.exit(cmd ? 1 : 0); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
