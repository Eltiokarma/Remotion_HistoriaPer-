// sh01 · cuadros fijos del animatic con su entrada propia (cuadros_short.mjs empaqueta src/index.ts, que no registra sh01).
//   node src/shorts/animatic/sh01/cuadros.mjs <carpeta> <seg1,seg2,...> [--reusar]   (segundos del video, no cuadros)
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [carpeta, lista] = process.argv.slice(2);
const paquete = path.resolve('out/.paquete-sh01');
fs.mkdirSync(carpeta, { recursive: true });
let serveUrl = paquete;
if (!process.argv.includes('--reusar') || !fs.existsSync(path.join(paquete, 'index.html'))) {
  serveUrl = await bundle({ entryPoint: path.resolve('src/shorts/animatic/sh01/entrada.tsx'), publicDir: path.resolve('public'), outDir: paquete, enableCaching: true });
}
const navegador = await openBrowser('chrome', { browserExecutable: process.env.REMOTION_BROWSER || null });
const composition = await selectComposition({ serveUrl, id: 'sh01-animatic', puppeteerInstance: navegador });
for (const s of lista.split(',').map(Number)) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(s * 30));
  const output = path.join(carpeta, `s${String(s.toFixed(1)).padStart(5, '0')}.jpg`);
  await renderStill({ composition, serveUrl, output, frame, imageFormat: 'jpeg', jpegQuality: 85, puppeteerInstance: navegador, logLevel: 'error' });
  console.log(output);
}
await navegador.close({ silent: true });
