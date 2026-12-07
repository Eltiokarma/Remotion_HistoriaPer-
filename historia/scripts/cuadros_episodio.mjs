// Un cuadro cada N segundos de un episodio entero, renderizado de a uno desde sus escenas (para revisar un animatic sin el MP4).
//   node scripts/cuadros_episodio.mjs 005-la-plata-y-el-mercurio out/cuadros/a6/despues 3 [--escala 0.33334] [--solo s03,s04] [--n 22,81] [--reusar]
// Los cuadros salen como tNNNN.jpg (t0001 = segundo 0, t0002 = segundo N…), igual que los que saca ffmpeg con fps=1/N.
// Los datos se leen de videos/<video>/escenas.json en el momento (van por inputProps), así que con --reusar no hace falta volver a
// empaquetar si solo cambiaron los datos; lo nuevo de public/<video>/imagenes/aplanadas se copia al paquete.
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const [id, carpeta, cada] = process.argv.slice(2);
const escala = Number(arg('--escala', '0.33334')), solo = arg('--solo', null)?.split(','), ns = arg('--n', null)?.split(',').map(Number);
const video = JSON.parse(fs.readFileSync(`videos/${id}/escenas.json`, 'utf8'));
const paquete = path.resolve('out/.paquete-cuadros');
fs.mkdirSync(carpeta, { recursive: true });
let serveUrl = paquete;
if (!process.argv.includes('--reusar') || !fs.existsSync(path.join(paquete, 'index.html'))) {
  serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public'), outDir: paquete, enableCaching: true });
} else {
  const ap = `videos/${id}/imagenes/aplanadas`;
  if (fs.existsSync(path.join('public', ap))) fs.cpSync(path.join('public', ap), path.join(paquete, 'public', ap), { recursive: true });
}
// el navegador: el de Remotion si ya lo bajó; si no, el que trae la nube de Claude (como revision/previa.mjs)
const chromeNube = (() => {
  const base = '/opt/pw-browsers';
  if (!fs.existsSync(base)) return null;
  for (const d of fs.readdirSync(base).filter((x) => x.startsWith('chromium_headless_shell')).sort().reverse()) {
    const f = path.join(base, d, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
    if (fs.existsSync(f)) return f;
  }
  return null;
})();
const navegador = await openBrowser('chrome', chromeNube ? { browserExecutable: chromeNube } : {});
const paso = Math.round(Number(cada) * video.fps);
let f0 = 0;
for (const e of video.escenas) {
  const n = Math.ceil(Math.round((e.duracion_s + (e.voz_respiros ?? []).reduce((s, r) => s + r.dura, 0) + e.cola_s) * video.fps * 1000) / 1000);
  const ks = [];
  for (let k = Math.ceil(f0 / paso); k * paso < f0 + n; k++) if ((!solo || solo.includes(e.id)) && (!ns || ns.includes(k))) ks.push(k);
  if (ks.length) {
    const inputProps = { video, soloEscena: e.id };
    const composition = await selectComposition({ serveUrl, id: `v${id}-${e.id}`, inputProps, puppeteerInstance: navegador });
    for (const k of ks) {
      await renderStill({ composition, serveUrl, output: path.join(carpeta, `t${String(k + 1).padStart(4, '0')}.jpg`), frame: k * paso - f0, inputProps, scale: escala, imageFormat: 'jpeg', jpegQuality: 80, puppeteerInstance: navegador, logLevel: 'error' });
    }
    console.log(e.id, ks.length, 'cuadros');
  }
  f0 += n;
}
console.log('cuadros del episodio:', f0);
await navegador.close({ silent: true });
