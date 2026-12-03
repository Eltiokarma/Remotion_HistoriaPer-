#!/usr/bin/env node
// Mide cuánto se mueven los elementos pedidos al cambiar de estado (en px, por caja).
// No usa CLS: CLS ignora los saltos que ocurren tras una entrada de la persona.
// Uso: node saltos.js <url> "<js que cambia el estado>" [--espera 600] [--ancho 390] [--alto 844] nombre=selector ...
'use strict';
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const USO = 'uso: node saltos.js <url|archivo> "<js que cambia el estado>" [--espera 600] [--ancho 390] [--alto 844] nombre=selector ...';
  const a = process.argv.slice(2);
  if (a.includes('--help') || a.includes('-h')) { console.log(USO); return; }
  const pos = [], sel = {}, o = { espera: 600, ancho: 390, alto: 844 };
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--espera') o.espera = +a[++i];
    else if (a[i] === '--ancho') o.ancho = +a[++i];
    else if (a[i] === '--alto') o.alto = +a[++i];
    else if (a[i].includes('=') && pos.length >= 2) { const k = a[i].indexOf('='); sel[a[i].slice(0, k)] = a[i].slice(k + 1); }
    else pos.push(a[i]);
  }
  const [url, accion] = pos;
  if (!url || !accion || !Object.keys(sel).length) { console.error(USO); process.exit(1); }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: o.ancho, height: o.alto } });
  await p.goto(url.includes('://') ? url : 'file://' + path.resolve(url));
  await p.waitForTimeout(300);
  const medir = () => p.evaluate(sel => Object.fromEntries(Object.entries(sel).map(([k, s]) => {
    const e = document.querySelector(s); if (!e) return [k, null];
    const r = e.getBoundingClientRect(); return [k, [r.x, r.y, r.width, r.height]];
  })), sel);
  const antes = await medir();
  await p.evaluate(js => (0, eval)(js), accion);
  await p.waitForTimeout(o.espera);
  const despues = await medir();
  let peor = 0;
  for (const k of Object.keys(sel)) {
    const A = antes[k], D = despues[k];
    if (!A || !D) { console.log(`${k}: ${A ? 'desapareció' : 'apareció'}`); continue; }
    const dx = D[0] - A[0], dy = D[1] - A[1], dw = D[2] - A[2], dh = D[3] - A[3];
    peor = Math.max(peor, Math.abs(dx), Math.abs(dy), Math.abs(dw), Math.abs(dh));
    console.log(`${k}: Δx ${dx.toFixed(1)} · Δy ${dy.toFixed(1)} · Δancho ${dw.toFixed(1)} · Δalto ${dh.toFixed(1)} px`);
  }
  console.log(`peor desplazamiento: ${peor.toFixed(1)} px`);
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
