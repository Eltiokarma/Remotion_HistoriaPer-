// sh10 · cuadros fijos del animatic V3 desde su ENTRADA PROPIA (src/shorts/animatic/sh10/indice.ts). Es `scripts/cuadros_short.mjs`
// con la entrada cambiada: ese script empaqueta `src/index.ts`, y el animatic de sh10 no está en Root.tsx (compartido).
//   node videos/shorts/ep1/sh10/v3/cuadros_sh10.mjs <carpeta> <seg1,seg2,…> [--id sh10-v3-animatic] [--reusar]
// Los cuadros se piden en SEGUNDOS (los del mapa de tiempos) y salen como sNNN.N.jpg. Paquete en out/.paquete-sh10.
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const [carpeta, lista] = process.argv.slice(2);
const id = arg('--id', 'sh10-v3-animatic');
const paquete = path.resolve('out/.paquete-sh10');
fs.mkdirSync(carpeta, { recursive: true });
let serveUrl = paquete;
if (!process.argv.includes('--reusar') || !fs.existsSync(path.join(paquete, 'index.html'))) {
  serveUrl = await bundle({ entryPoint: path.resolve('src/shorts/animatic/sh10/indice.ts'), publicDir: path.resolve('public'), outDir: paquete, enableCaching: true });
}
const navegador = await openBrowser('chrome', { browserExecutable: process.env.REMOTION_BROWSER || null, chromiumOptions: { gl: 'swangle' } });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: navegador });
for (const s of lista.split(',').map(Number)) {
  const output = path.join(carpeta, `s${s.toFixed(1).padStart(5, '0')}.jpg`);
  await renderStill({ composition, serveUrl, output, frame: Math.min(composition.durationInFrames - 1, Math.round(s * 30)), imageFormat: 'jpeg', jpegQuality: 85, puppeteerInstance: navegador, logLevel: 'error' });
  console.log(output);
}
await navegador.close({ silent: true });
