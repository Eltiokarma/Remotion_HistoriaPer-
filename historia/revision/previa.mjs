// Previa rápida de un tramo de una escena, para revisar un cambio: baja resolución (960 × 540) y solo los segundos pedidos.
// Un tramo de 20 s sale en menos de un minuto. Para el video de verdad, el render normal (CLAUDE §12).
//
// Uso (desde historia/): node revision/previa.mjs <episodio> <escena> <desde> <hasta> [--escena]
//   desde y hasta: segundos de la página de revisión (los de la voz, como los keyframes); con --escena, los de la escena.
//   Sale en out/previa-<episodio>-<escena>-<desde>a<hasta>.mp4
//
// Antes de renderizar avisa si faltan imágenes en disco (saldrían como huecos): se bajan con
//   node scripts/recursos.mjs bajar --video <episodio>
import { spawnSync } from "node:child_process";
import { readFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const HISTORIA = join(AQUI, "..");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const [EP, ESC, D, H] = args;
if (!EP || !ESC || D === undefined || H === undefined) { console.log("Uso: node revision/previa.mjs <episodio> <escena> <desde> <hasta> [--escena]"); process.exit(1); }

const video = JSON.parse(readFileSync(join(HISTORIA, "videos", EP, "escenas.json"), "utf8"));
const e = video.escenas.find((x) => x.id === ESC);
if (!e) throw new Error(`No existe la escena ${ESC} en ${EP}`);
let tiempos = {};
try { tiempos = JSON.parse(readFileSync(join(HISTORIA, "videos", EP, "narracion_tiempos.json"), "utf8")); } catch {}
const deVoz = !process.argv.includes("--escena") && !!tiempos[ESC]?.frases?.length;
// segundo de la página → segundo de la escena (el mismo cálculo que cajas.mjs)
const aEscena = (t) => (deVoz ? (e.voz_retraso_s ?? 0) + t + (e.voz_respiros ?? []).reduce((a, r) => a + (r.en <= t ? r.dura : 0), 0) : t);
const fps = video.fps ?? 30;
const a = Math.max(0, Math.round(aEscena(+D) * fps)), b = Math.round(aEscena(+H) * fps) - 1;
if (!(b > a)) throw new Error(`Tramo vacío: ${D}–${H}`);

// imágenes que la escena nombra y no están en disco
const faltan = [];
const recorre = (o) => {
  if (Array.isArray(o)) return o.forEach(recorre);
  if (!o || typeof o !== "object") return;
  if (typeof o.src === "string" && /\.(png|jpe?g|webp)$/i.test(o.src) && !existsSync(join(HISTORIA, "public", o.src))) faltan.push(o.src);
  for (const v of Object.values(o)) if (v && typeof v === "object") recorre(v);
};
recorre(e.props);
if (faltan.length) console.log(`⚠ Faltan ${faltan.length} imágenes en disco (saldrán como huecos), p. ej. ${faltan[0]}.\n  Bájalas con: node scripts/recursos.mjs bajar --video ${EP}`);

// el navegador: el de Remotion si ya lo bajó; si no, el que trae la nube de Claude
const chrome = (() => {
  const base = "/opt/pw-browsers";
  if (!existsSync(base)) return null;
  for (const d of readdirSync(base).filter((x) => x.startsWith("chromium_headless_shell")).sort().reverse()) {
    const f = join(base, d, "chrome-headless-shell-linux64", "chrome-headless-shell");
    if (existsSync(f)) return f;
  }
  return null;
})();

mkdirSync(join(HISTORIA, "out"), { recursive: true });
const salida = `out/previa-${EP}-${ESC}-${D}a${H}.mp4`;
const inicio = Date.now();
const r = spawnSync("npx", ["remotion", "render", "src/index.ts", `v${EP}-${ESC}`, salida, `--frames=${a}-${b}`, "--scale=0.5", "--crf=28",
  ...(chrome ? [`--browser-executable=${chrome}`] : [])], { cwd: HISTORIA, encoding: "utf8" });
if (r.status !== 0) {
  const err = (r.stderr + r.stdout).split("\n").filter((l) => /error|cannot|failed/i.test(l) && !/Failed to load resource/.test(l)).slice(0, 6).join("\n");
  console.error(`El render falló:\n${err}`); process.exit(1);
}
console.log(`${salida} · ${D}–${H} s de la ${deVoz ? "página" : "escena"} = ${(a / fps).toFixed(2)}–${((b + 1) / fps).toFixed(2)} s de la escena · ${Math.round((Date.now() - inicio) / 1000)} s`);
