// Mide dónde cae cada objeto de cada escena, para que la página de revisión los muestre como cajas.
// Abre la escena real de Remotion en un navegador, salta a la mitad de cada frase y a un momento por segundo de toda
// la escena (CAJAS_PASO lo cambia) y anota la caja de cada imagen, texto y dibujo visible.
// No baja imágenes: las que no están en disco se sirven como un cuadro gris, así que el alto de una imagen
// sin «h» puede no ser el real (queda marcado con aprox).
// Uso (desde historia/): node revision/cajas.mjs [episodio...]   → revision/salida/cajas.json
//   Solo unas escenas: node revision/cajas.mjs 005-la-plata-y-el-mercurio:s00,s03 (unos 20 s por escena en vez de minutos
//   por episodio); las demás escenas conservan su medida anterior.
import { bundle } from "@remotion/bundler";
import { NoReactInternals } from "remotion/no-react";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, statSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const AQUI = dirname(fileURLToPath(import.meta.url));
const HISTORIA = join(AQUI, "..");
const SALIDA = join(AQUI, "salida");
// «episodio» o «episodio:s00,s03»: el episodio por el comienzo de su carpeta y, si se dan, solo esas escenas.
const pedidos = process.argv.slice(2).map((a) => { const [ep, esc] = a.split(":"); return { ep, escenas: esc ? esc.split(",").filter(Boolean) : null }; });
// Cada cuántos segundos se mide la escena, además de la mitad de cada frase (CAJAS_PASO=0.5 para más detalle).
const PASO = Math.max(0.25, Number(process.env.CAJAS_PASO) || 1);
// Playwright: el del proyecto si está instalado; si no, el global (en la nube de Claude viene preinstalado).
let chromium;
try { ({ chromium } = createRequire(import.meta.url)("playwright")); }
catch { ({ chromium } = createRequire(join(execSync("npm root -g", { encoding: "utf8" }).trim(), "x.js"))("playwright")); }

// PNG gris de 16×16: ocupa el lugar de las imágenes que no están en disco.
function pngGris() {
  const crc = (b) => { let c = ~0; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
  const trozo = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(16, 0); ihdr.writeUInt32BE(16, 4); ihdr[8] = 8; ihdr[9] = 2;
  const filas = Buffer.alloc(16 * (1 + 48)); for (let y = 0; y < 16; y++) { filas[y * 49] = 0; filas.fill(150, y * 49 + 1, y * 49 + 49); }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), trozo("IHDR", ihdr), trozo("IDAT", deflateSync(filas)), trozo("IEND", Buffer.alloc(0))]);
}
const GRIS = pngGris();
const TIPO = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".wav": "audio/wav", ".woff2": "font/woff2", ".ttf": "font/ttf" };
const IMAGEN = /\.(png|jpe?g|webp|gif)$/i;

const vozAEscena = (e, t) => t + (e.voz_respiros ?? []).reduce((a, r) => a + (r.en <= t ? r.dura : 0), 0);

// Lo que corre dentro de la página: las cajas visibles del cuadro.
function medir() {
  const W = 1920, H = 1080, out = [], vistos = new Set();
  const nombreImg = (u) => decodeURIComponent(u.split("?")[0].split("/").pop() || "").replace(/\.[a-z0-9]+$/i, "");
  const visible = (el) => (el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true);
  const opac = (el) => { let o = 1; for (let x = el; x && x !== document.body; x = x.parentElement) o *= +getComputedStyle(x).opacity; return o; };
  const agrega = (el, k, n) => {
    const r = el.getBoundingClientRect();
    const x = Math.max(0, r.left), y = Math.max(0, r.top), x2 = Math.min(W, r.right), y2 = Math.min(H, r.bottom);
    if (x2 - x < 10 || y2 - y < 10 || !visible(el) || opac(el) < 0.08) return;
    if (r.width >= W * 0.98 && r.height >= H * 0.98 && k !== "imagen") return; // contenedores que llenan el cuadro
    const clave = [k, n, Math.round(r.left), Math.round(r.top)].join("|");
    if (vistos.has(clave)) return; vistos.add(clave);
    out.push({ z: out.length, k, n: n.slice(0, 60), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) });
  };
  for (const el of document.querySelectorAll("*")) {
    if (el.tagName.toLowerCase() === "img") { agrega(el, "imagen", nombreImg(el.currentSrc || el.src)); continue; }
    if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
    const bg = getComputedStyle(el).backgroundImage;
    const m = bg && /url\(["']?([^"')]+)/.exec(bg);
    if (m && !m[1].startsWith("data:")) agrega(el, "imagen", nombreImg(m[1]));
    if (el.tagName.toLowerCase() === "svg" && !el.parentElement.closest("svg")) {
      const t = el.getAttribute("aria-label") || (el.textContent || "").trim();
      agrega(el, "dibujo", t || "dibujo");
      continue;
    }
    const propio = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" ").replace(/\s+/g, " ").trim();
    if (propio.length > 1) agrega(el, "texto", (el.textContent || "").replace(/\s+/g, " ").trim());
  }
  const grandes = new Set(out.slice().sort((a, b) => b.w * b.h - a.w * a.h).slice(0, 40));
  return out.filter((c) => grandes.has(c)).map((c, i) => ({ ...c, z: i }));
}

console.log("Empaquetando el proyecto…");
const serve = await bundle({ entryPoint: join(HISTORIA, "src", "index.ts"), publicDir: join(HISTORIA, "public") });
const navegador = await chromium.launch();
const page = await navegador.newPage({ viewport: { width: 1920, height: 1080 } });
const faltan = new Set();
await page.route("http://cajas.local/**", (r) => {
  const p = decodeURIComponent(new URL(r.request().url()).pathname);
  const f = join(serve, p === "/" ? "index.html" : p);
  if (existsSync(f) && statSync(f).isFile()) return r.fulfill({ status: 200, body: readFileSync(f), contentType: TIPO[extname(f).toLowerCase()] || "application/octet-stream" });
  if (IMAGEN.test(p)) { faltan.add(p); return r.fulfill({ status: 200, body: GRIS, contentType: "image/png" }); }
  return r.fulfill({ status: 404 });
});
// Lo que Remotion pide por su proxy (imágenes leídas con fetch): también es un cuadro gris si no está en disco.
await page.route(/\/proxy\?src=/, (r) => {
  const src = decodeURIComponent(new URL(r.request().url()).searchParams.get("src") || "");
  const p = src.startsWith("http://cajas.local") ? decodeURIComponent(new URL(src).pathname) : "";
  const f = p && join(serve, p);
  if (f && existsSync(f) && statSync(f).isFile()) return r.fulfill({ status: 200, body: readFileSync(f), contentType: TIPO[extname(f).toLowerCase()] || "application/octet-stream" });
  faltan.add(p || src);
  return r.fulfill({ status: 200, body: GRIS, contentType: "image/png" });
});
await page.addInitScript(() => {
  Object.assign(window, { remotion_puppeteerTimeout: 60000, remotion_isMainTab: true, remotion_mediaCacheSizeInBytes: 1e9, remotion_initialMemoryAvailable: 4e9, remotion_sampleRate: 48000,
    remotion_inputProps: "{}", remotion_initialFrame: 0, remotion_attempt: 1, remotion_proxyPort: 0, remotion_audioEnabled: false, remotion_videoEnabled: false, remotion_logLevel: "error", remotion_envVariables: "{}" });
  window.process = window.process || {}; window.process.env = { NODE_ENV: "production" };
});
const listo = () => page.waitForFunction(() => window.remotion_renderReady === true || window.remotion_cancelledError !== undefined, null, { timeout: 60000 })
  .then(() => page.evaluate(() => { if (window.remotion_cancelledError) throw new Error(window.remotion_cancelledError); }));

const previo = existsSync(join(SALIDA, "cajas.json")) ? JSON.parse(readFileSync(join(SALIDA, "cajas.json"), "utf8")) : {};
const res = { ...previo };
for (const id of readdirSync(join(HISTORIA, "videos")).sort()) {
  const pedido = pedidos.find((p) => id.startsWith(p.ep));
  if (!/^\d{3}-/.test(id) || (pedidos.length && !pedido)) continue;
  const soloEstas = pedido?.escenas;
  const fe = join(HISTORIA, "videos", id, "escenas.json");
  if (!existsSync(fe)) continue;
  const escenas = JSON.parse(readFileSync(fe, "utf8")).escenas;
  const ft = join(HISTORIA, "videos", id, "narracion_tiempos.json");
  const tiempos = existsSync(ft) ? JSON.parse(readFileSync(ft, "utf8")) : {};
  res[id] = soloEstas ? { ...(previo[id] || {}) } : {};
  for (const e of escenas) {
    if (soloEstas && !soloEstas.includes(e.id)) continue;
    const comp = `v${id}-${e.id}`;
    try {
      await page.goto("http://cajas.local/index.html");
      await page.evaluate(() => { window.remotion_setBundleMode({ type: "evaluation" }); });
      await listo();
      const m = await page.evaluate((c) => window.remotion_calculateComposition(c), comp);
      await page.evaluate((a) => void window.remotion_setBundleMode({ type: "composition", compositionName: a.id, serializedResolvedPropsWithSchema: a.props,
        compositionDurationInFrames: a.dur, compositionFps: a.fps, compositionHeight: a.h, compositionWidth: a.w, compositionDefaultCodec: a.codec,
        compositionDefaultOutName: a.out, compositionDefaultVideoImageFormat: a.img, compositionDefaultPixelFormat: a.pix, compositionDefaultProResProfile: a.prores, compositionDefaultSampleRate: a.sr }),
        { id: comp, props: m.serializedResolvedPropsWithCustomSchema, dur: m.durationInFrames, fps: m.fps, h: m.height, w: m.width, codec: m.defaultCodec, out: m.defaultOutName, img: m.defaultVideoImageFormat, pix: m.defaultPixelFormat, prores: m.defaultProResProfile, sr: m.defaultSampleRate });
      await listo();
      const frases = tiempos[e.id]?.frases;
      // Segundos de la página: los de la voz si hay frases; si no, los de la escena. Se mide la mitad de cada frase
      // y, además, un momento cada PASO segundos de toda la línea de tiempo, para que lo que aparece entre frases
      // también llegue a la página. Un momento igual al anterior no se guarda: la página muestra el último que ya pasó.
      const fin = frases?.length ? (tiempos[e.id]?.duracion || Math.max(...frases.map((f) => f.hasta))) : e.duracion_s;
      const enPag = new Set();
      for (let t = 0; t <= fin + 1e-6; t += PASO) enPag.add(Math.round(t * 100) / 100);
      for (const f of frases ?? []) enPag.add(Math.round(((f.desde + f.hasta) / 2) * 100) / 100);
      // Momentos extra (segundos de la página), para comprobar keyframes que no caen en la grilla: CAJAS_MOMENTOS=31,32.97
      for (const x of (process.env.CAJAS_MOMENTOS || "").split(",").map(Number).filter((x) => x >= 0 && x <= fin)) enPag.add(Math.round(x * 100) / 100);
      const momentos = [...enPag].sort((a, b) => a - b).map((t) => [t, frases?.length ? (e.voz_retraso_s ?? 0) + vozAEscena(e, t) : t]);
      const cuadros = [];
      let antes = "";
      for (const [tPag, tEsc] of momentos) {
        const f = Math.max(0, Math.min(m.durationInFrames - 1, Math.round(tEsc * m.fps)));
        await page.evaluate(([fr, c]) => void window.remotion_setFrame(fr, c, 1), [f, comp]);
        await listo();
        const cajas = await page.evaluate(medir), firma = JSON.stringify(cajas);
        if (firma !== antes) cuadros.push({ t: tPag, cajas });
        antes = firma;
      }
      res[id][e.id] = cuadros;
      console.log(`${id} ${e.id}: ${cuadros.length} momentos, ${Math.max(...cuadros.map((c) => c.cajas.length))} cajas como máximo`);
    } catch (err) {
      console.warn(`${id} ${e.id}: no se pudo medir (${String(err.message || err).split("\n")[0].slice(0, 160)})`);
    }
  }
}
await navegador.close();
mkdirSync(SALIDA, { recursive: true });
writeFileSync(join(SALIDA, "cajas.json"), JSON.stringify(res));
console.log(`cajas.json listo. Imágenes que no estaban en disco y se midieron con un cuadro gris: ${faltan.size}${faltan.size ? ` (${[...faltan].join(", ")})` : ""}`);
