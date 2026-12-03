#!/usr/bin/env node
// Simula un resorte amortiguado (masa m, posición en px) con subpasos de 1 ms.
// Uso: node resorte.js [rigidez=300] [amortiguacion=34] [recorrido=300] [velocidad=0] [masa=1]
//   velocidad en px/s, positiva hacia el destino.
// Imprime ζ, sobrepaso, tiempo al 95 %, a 1 px y a 0,5 px (en reposo: < 0,5 px y < 10 px/s).
'use strict';

function simular({ k = 300, c = 34, m = 1, d = 300, v0 = 0, maxMs = 5000 } = {}) {
  let x = 0, v = v0, sobre = 0, t95 = null, t1 = null, tq = null;
  const muestras = [];
  for (let t = 1; t <= maxMs; t++) {
    const a = (-k * (x - d) - c * v) / m;
    v += a * 0.001; x += v * 0.001;
    if (x - d > sobre) sobre = x - d;
    if (t95 === null && x >= 0.95 * d) t95 = t;
    const err = Math.abs(x - d);
    if (err > 1) t1 = null; else if (t1 === null) t1 = t;
    if (err < 0.5 && Math.abs(v) < 10) { if (tq === null) tq = t; } else tq = null;
    if (t % 16 === 0) muestras.push([t, +x.toFixed(2)]);
    if (tq !== null && t - tq > 200) break;
  }
  const zeta = c / (2 * Math.sqrt(k * m));
  return { zeta: +zeta.toFixed(3), sobrepasoPx: +sobre.toFixed(2), sobrepasoPct: +(100 * sobre / d).toFixed(1),
    t95ms: t95, t1pxMs: t1, quietoMs: tq, muestras };
}

if (require.main === module) {
  const a = process.argv.slice(2);
  if (a.includes('--help') || a.includes('-h')) { console.log('uso: node resorte.js [rigidez=300] [amortiguacion=34] [recorrido=300] [velocidad px/s=0] [masa=1]'); process.exit(0); }
  const def = [300, 34, 300, 0, 1];
  const [k, c, d, v0, m] = def.map((v, i) => (a[i] === undefined ? v : Number(a[i])));
  if ([k, c, d, v0, m].some(Number.isNaN) || k <= 0 || m <= 0 || d === 0) { console.error('argumentos no válidos; usa --help'); process.exit(1); }
  const r = simular({ k, c, d, v0, m });
  delete r.muestras;
  console.log(JSON.stringify(r));
}
module.exports = { simular };
