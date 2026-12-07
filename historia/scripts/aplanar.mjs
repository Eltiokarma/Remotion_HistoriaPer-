// Aplana cada ventana del expediente a una imagen (DIRECCION_EXPEDIENTE §22.7): el cuadro de su escenario tal como se veía cuando
// la cámara salió de ella. Con esa imagen, la foto que queda clavada en el corcho en las escenas siguientes ya no se ve vacía.
//   node scripts/aplanar.mjs 005-la-plata-y-el-mercurio [--solo V_PISCO,V_MADRID]
// Lee `out/aplanar-<video>.json` (lo escribe el constructor: escena, ventana, segundo, destino en public/) y `videos/<video>/escenas.json`.
// Para cada ventana renderiza el cuadro de su escena con la cámara adentro, sin riel de cuadro, rótulos, mascotas ni atmósfera.
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const id = process.argv[2];
const solo = process.argv.includes('--solo') ? process.argv[process.argv.indexOf('--solo') + 1].split(',') : null;
const video = JSON.parse(fs.readFileSync(`videos/${id}/escenas.json`, 'utf8'));
const tareas = JSON.parse(fs.readFileSync(`out/aplanar-${id}.json`, 'utf8')).filter((t) => !solo || solo.includes(t.id));
video.atmosfera = { ...video.atmosfera, grano: 0, vineta: 0 };
for (const e of video.escenas) {
  if (e.componente !== 'Riel') continue;
  const p = e.props;
  p.rielCuadro = { oculto: [[-1, 1e6]], tenue: [], rotulos: [] };
  Object.assign(p, { rotulos: [], mascotas: [], actas: [], cruces: [], sorpresas: [], sfx: [], deriva: 0 });
  delete p.encima;
}
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public'), outDir: path.resolve('out/.paquete-cuadros'), enableCaching: true });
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
for (const t of tareas) {
  // la cámara, quieta y dentro de la ventana (aunque en la escena no llegue a entrar): marco de 14 px a los lados y 46 abajo
  const esc = video.escenas.find((e) => e.id === t.escena);
  const pz = esc.props.piezas.find((q) => q.id === t.id);
  esc.props.inicio = { x: pz.x, y: pz.y - 16, escala: 1920 / (pz.ancho - 28) };
  esc.props.tomas = [];
  pz.rot = 0;
  delete pz.atenua;
  delete pz.atras;
  const inputProps = { video: JSON.parse(JSON.stringify(video)), soloEscena: t.escena };
  // Una composición por ventana, nunca guardada por escena: renderStill dibuja con `composition.props` (los props que resolvió
  // selectComposition), no con `inputProps`. Al guardarla por escena, toda ventana que no era la primera de su escena salía con la
  // cámara de la primera: 16 de 26 fotos del Ep. 1 A6 mostraban otra ventana (bug_fotos_transicion_2026-12-03.md).
  const composition = await selectComposition({ serveUrl, id: `v${id}-${t.escena}`, inputProps, puppeteerInstance: navegador });
  const ini = composition.props?.video?.escenas?.find((e) => e.id === t.escena)?.props?.inicio;
  if (!ini || ini.x !== pz.x || Math.abs(ini.y - (pz.y - 16)) > 0.01) {
    throw new Error(`${t.id}: la composición no trae la cámara dentro de la ventana (${JSON.stringify(ini)}); no se aplana`);
  }
  const output = path.resolve('public', t.src);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  await renderStill({ composition, serveUrl, output, frame: Math.round(t.t * video.fps), inputProps, imageFormat: 'jpeg', jpegQuality: 86, puppeteerInstance: navegador });
  console.log(t.id, t.escena, t.t, '→', t.src);
}
await navegador.close({ silent: true });
