#!/usr/bin/env node
// Captura una página y las cajas de los elementos pedidos (para prominencia.py y peso.py).
// Uso: node capturar.js <url> <salida-sin-extension> [--ancho 390] [--alto 844] [--reducido] [--oscuro] nombre=selector ...
// Escribe <salida>.png (deviceScaleFactor 1) y <salida>.cajas.json { nombre: [x, y, w, h] }.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs');

function args(argv) {
  const o = { ancho: 390, alto: 844, reducido: false, oscuro: false, sel: {} , pos: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--ancho') o.ancho = +argv[++i];
    else if (a === '--alto') o.alto = +argv[++i];
    else if (a === '--reducido') o.reducido = true;
    else if (a === '--oscuro') o.oscuro = true;
    else if (a.includes('=') && o.pos.length >= 2) { const k = a.indexOf('='); o.sel[a.slice(0, k)] = a.slice(k + 1); }
    else o.pos.push(a);
  }
  return o;
}

(async () => {
  if (process.argv.includes('--help') || process.argv.includes('-h')) { console.log('uso: node capturar.js <url|archivo> <salida-sin-extension> [--ancho 390] [--alto 844] [--reducido] [--oscuro] nombre=selector ...'); return; }
  const o = args(process.argv.slice(2));
  const [url, salida] = o.pos;
  if (!url || !salida) { console.error('uso: node capturar.js <url> <salida> [opciones] nombre=selector ...'); process.exit(1); }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: o.ancho, height: o.alto }, deviceScaleFactor: 1,
    reducedMotion: o.reducido ? 'reduce' : 'no-preference', colorScheme: o.oscuro ? 'dark' : 'light' });
  await p.goto(url.includes('://') ? url : 'file://' + require('path').resolve(url));
  await p.waitForTimeout(300);
  const cajas = {};
  for (const [k, s] of Object.entries(o.sel)) {
    const r = await p.locator(s).first().boundingBox();
    if (r) cajas[k] = [r.x, r.y, r.width, r.height].map(v => Math.round(v));
  }
  await p.screenshot({ path: salida + '.png' });
  fs.writeFileSync(salida + '.cajas.json', JSON.stringify(cajas, null, 1));
  console.log(JSON.stringify(cajas));
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
