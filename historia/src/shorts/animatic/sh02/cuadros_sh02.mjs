// Cuadros fijos del animatic de sh02 desde su entrada propia (cuadros_short.mjs empaqueta src/index.ts, que no lo registra).
//   node src/shorts/animatic/sh02/cuadros_sh02.mjs out/sh02/cuadros 0,100,200 [--escala 1] [--reusar]
// Paquete en out/.paquete-sh02 (no choca con los de otros shorts).
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [carpeta, lista] = process.argv.slice(2);
const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const paquete = path.resolve('out/.paquete-sh02');
fs.mkdirSync(carpeta, { recursive: true });
const serveUrl = process.argv.includes('--reusar') && fs.existsSync(path.join(paquete, 'index.html'))
  ? paquete
  : await bundle({ entryPoint: path.resolve('src/shorts/animatic/sh02/entrada.ts'), publicDir: path.resolve('public'), outDir: paquete, enableCaching: true });
const navegador = await openBrowser('chrome', { browserExecutable: process.env.REMOTION_BROWSER || null });
const composition = await selectComposition({ serveUrl, id: 'animatic-sh02', puppeteerInstance: navegador });
for (const c of lista.split(',').map(Number)) {
  const output = path.join(carpeta, `c${String(c).padStart(4, '0')}.jpg`);
  await renderStill({ composition, serveUrl, output, frame: c, scale: Number(arg('--escala', '1')), imageFormat: 'jpeg', jpegQuality: 85, puppeteerInstance: navegador, logLevel: 'error' });
  console.log(output);
}
await navegador.close({ silent: true });
