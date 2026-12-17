// Cuadros fijos de un short (composición registrada) en una lista de cuadros, empaquetando una sola vez.
//   node scripts/cuadros_short.mjs short-ep1-S06 videos/shorts/ep1/muestra/cuadros 0,35,330 [--escala 1] [--reusar] [--png] [--paquete out/.paquete-x]
// Salen como cNNNN.jpg (o .png). Para revisar la composición sin renderizar el MP4 (CLAUDE §14).
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const [id, carpeta, lista] = process.argv.slice(2);
const escala = Number(arg('--escala', '1'));
const png = process.argv.includes('--png');
const paquete = path.resolve(arg('--paquete', 'out/.paquete-cuadros-short'));
fs.mkdirSync(carpeta, { recursive: true });
let serveUrl = paquete;
if (!process.argv.includes('--reusar') || !fs.existsSync(path.join(paquete, 'index.html'))) {
  serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public'), outDir: paquete, enableCaching: true });
}
const navegador = await openBrowser('chrome', { browserExecutable: process.env.REMOTION_BROWSER || null });
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: navegador });
for (const c of lista.split(',').map(Number)) {
  const output = path.join(carpeta, `c${String(c).padStart(4, '0')}.${png ? 'png' : 'jpg'}`);
  await renderStill({ composition, serveUrl, output, frame: c, scale: escala, imageFormat: png ? 'png' : 'jpeg', ...(png ? {} : { jpegQuality: 90 }), puppeteerInstance: navegador, logLevel: 'error' });
  console.log(output);
}
await navegador.close({ silent: true });
