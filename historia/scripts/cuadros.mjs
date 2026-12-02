// Cuadros sueltos de una composición, con un solo empaquetado (para revisar un animatic sin renderizar tramos).
//   node scripts/cuadros.mjs v005-la-plata-y-el-mercurio-s00 out/cuadros 0.5 30 360 900     (id, carpeta, escala, cuadros…)
//   … --reusar   usa el paquete ya hecho en out/.paquete-cuadros (si no cambió el código, solo los datos de public/ no)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const [id, carpeta, escala, ...resto] = process.argv.slice(2);
const cuadros = resto.filter((x) => !x.startsWith('--')).map(Number);
fs.mkdirSync(carpeta, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public'), outDir: path.resolve('out/.paquete-cuadros'), enableCaching: true });
const navegador = await openBrowser('chrome');
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: navegador });
for (const f of cuadros) {
  const output = path.join(carpeta, `${id.split('-').pop()}-${String(f).padStart(5, '0')}.jpg`);
  await renderStill({ composition, serveUrl, output, frame: f, scale: Number(escala), imageFormat: 'jpeg', jpegQuality: 78, puppeteerInstance: navegador });
  console.log(output);
}
await navegador.close({ silent: true });
