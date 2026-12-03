#!/usr/bin/env node
// Tira de cuadros de una animación: dispara una acción y captura en los instantes pedidos,
// con todas las animaciones del navegador (CSS, transiciones, Web Animations) congeladas.
// El reloj de la página es virtual (page.clock): los setTimeout y requestAnimationFrame
// avanzan en pasos de 10 ms, y cada animación que aparece se registra con su instante de
// creación. Así también salen bien las entradas lanzadas con retardo (relevos).
// Uso: node tira.js <url|archivo> "<js que dispara>" <salida.png> [--instantes 0,80,160,240,320,480]
//        [--ancho 390] [--alto 844] [--reducido] [--recorte x,y,w,h]
// Un motor propio con requestAnimationFrame (resortes) se mueve con el reloj virtual, pero
// no se congela: para él, muestrea su estado en vez de usar esta tira.
'use strict';
const { chromium } = require('playwright');
const path = require('path');

const USO = 'uso: node tira.js <url|archivo> "<js que dispara>" <salida.png> [--instantes 0,80,160] [--ancho 390] [--alto 844] [--reducido] [--recorte x,y,w,h]';

(async () => {
  const a = process.argv.slice(2);
  if (a.includes('--help') || a.includes('-h')) { console.log(USO); return; }
  const pos = [], o = { instantes: [0, 80, 160, 240, 320, 480], ancho: 390, alto: 844, reducido: false, recorte: null };
  for (let i = 0; i < a.length; i++) {
    if (a[i] === '--instantes') o.instantes = a[++i].split(',').map(Number).sort((x, y) => x - y);
    else if (a[i] === '--ancho') o.ancho = +a[++i];
    else if (a[i] === '--alto') o.alto = +a[++i];
    else if (a[i] === '--reducido') o.reducido = true;
    else if (a[i] === '--recorte') { const [x, y, width, height] = a[++i].split(',').map(Number); o.recorte = { x, y, width, height }; }
    else pos.push(a[i]);
  }
  const [url, disparo, salida] = pos;
  if (!salida) { console.error(USO); process.exit(1); }
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: o.ancho, height: o.alto }, deviceScaleFactor: 1,
    reducedMotion: o.reducido ? 'reduce' : 'no-preference' });
  await p.clock.install();
  await p.goto(url.includes('://') ? url : 'file://' + path.resolve(url));
  await p.clock.runFor(300);
  await p.evaluate(() => { window.__tira = []; });
  // Registra, pausadas, las animaciones nuevas con su instante de creación (t en ms desde el disparo).
  const registrar = (t) => p.evaluate((t) => {
    for (const an of document.getAnimations()) {
      if (!window.__tira.some(x => x.an === an)) { an.pause(); window.__tira.push({ an, t0: t, base: an.currentTime || 0 }); }
    }
  }, t);
  await p.evaluate((js) => { (0, eval)(js); }, disparo);
  await registrar(0);
  const fin = o.instantes[o.instantes.length - 1];
  for (let t = 10; t <= fin; t += 10) { await p.clock.runFor(10); await registrar(t); }
  const cuadros = [];
  for (const t of o.instantes) {
    await p.evaluate((t) => window.__tira.forEach(x => { x.an.currentTime = x.base + Math.max(0, t - x.t0); }), t);
    cuadros.push((await p.screenshot(o.recorte ? { clip: o.recorte } : {})).toString('base64'));
  }
  const n = await p.evaluate(() => window.__tira.length);
  const html = `<body style="margin:0;background:#888;display:flex;gap:8px;padding:8px;font:14px system-ui">${
    cuadros.map((c, i) => `<figure style="margin:0;text-align:center;color:#fff"><img src="data:image/png;base64,${c}" style="display:block"><figcaption>${o.instantes[i]} ms</figcaption></figure>`).join('')}</body>`;
  const w = (o.recorte ? o.recorte.width : o.ancho) * cuadros.length + 8 * (cuadros.length + 1);
  const q = await b.newPage({ viewport: { width: w, height: 200 } });
  await q.setContent(html);
  await q.screenshot({ path: salida, fullPage: true });
  console.log(`${n} animaciones congeladas · ${cuadros.length} cuadros → ${salida}`);
  if (n === 0) console.log('Aviso: no hubo animaciones del navegador. ¿Usa un motor propio con requestAnimationFrame o el disparo no cambió nada?');
  await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
