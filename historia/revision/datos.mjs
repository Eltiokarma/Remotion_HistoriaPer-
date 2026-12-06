// Arma revision/salida/datos.json para la página de revisión de episodios.
// Lee solo el repositorio: episodios (videos/*), escenas, frases con sus segundos, beats,
// voz en MP3, archivos, rondas de revisión, roadmap y los últimos commits.
// Uso: node revision/datos.mjs   (desde historia/)  ·  npm run revision:datos
import { readFileSync, readdirSync, existsSync, statSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const AQUI = dirname(fileURLToPath(import.meta.url));
const HISTORIA = join(AQUI, "..");
const RAIZ = join(HISTORIA, "..");
const VIDEOS = join(HISTORIA, "videos");
const SALIDA = join(AQUI, "salida");
// --sin-voz: la página se publica sin los MP3 (Claude no publica archivos que no puede revisar).
const SIN_VOZ = process.argv.includes("--sin-voz");

const leeJSON = (f) => JSON.parse(readFileSync(f, "utf8"));
const hay = (f) => existsSync(f);
const r2 = (n) => Math.round(n * 100) / 100;

// El guion vigente es el de versión más alta (guion-vN.md); si no hay versiones, guion.md.
function guionVigente(dir, archivos) {
  const vs = archivos
    .map((a) => [a, /^guion-v(\d+)\.md$/.exec(a)])
    .filter(([, m]) => m)
    .sort((x, y) => +y[1][1] - +x[1][1]);
  if (vs.length) return vs[0][0];
  return archivos.includes("guion.md") ? "guion.md" : null;
}

function tituloDeGuion(texto) {
  const l = texto.split("\n").find((x) => x.startsWith("# "));
  if (!l) return null;
  const t = l.slice(2).replace(/\s*\(.*\)\s*$/, "").trim();
  const m = /^EPISODIO\s+(\d+)\s*[—-]\s*(.+)$/i.exec(t);
  return m ? `Ep. ${m[1]} · ${m[2]}` : t;
}

// Párrafos legibles del guion: sin encabezados de metadatos ni líneas vacías.
function parrafos(texto) {
  return texto
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p && !/^---+$/.test(p))
    .slice(0, 400);
}

// Rondas de revisión: archivos de revisión, auditoría, arbitraje, fe y cotejo, con su fecha si la tienen.
const RONDA = /^(revision|auditoria|arbitraje|fe_|cotejo|correcciones|rigor)/;
function rondas(archivos) {
  return archivos
    .filter((a) => RONDA.test(a) && a.endsWith(".md"))
    .map((a) => {
      const f = /(\d{4}-\d{2}-\d{2})/.exec(a);
      const tipo = a.startsWith("auditoria") ? "auditoría" : a.startsWith("arbitraje") ? "arbitraje" : a.startsWith("fe_") ? "fe" : a.startsWith("cotejo") ? "cotejo" : "revisión";
      return { archivo: a, fecha: f ? f[1] : null, tipo };
    })
    .sort((a, b) => (a.fecha || "0000").localeCompare(b.fecha || "0000") || a.archivo.localeCompare(b.archivo));
}

// Cajas de cada escena, medidas con revision/cajas.mjs (si ya se corrió).
const CAJAS = hay(join(SALIDA, "cajas.json")) ? leeJSON(join(SALIDA, "cajas.json")) : {};
// Las cajas viajan compactas: con un momento por segundo, el formato largo pesaba 7,8 MB.
// { n: [[nombre, tipo], …], q: [[segundo, [[índice del nombre, x, y, ancho, alto], …]], …] }; el orden es el de pintado.
// La página las expande al cargar.
const compacta = (Q) => {
  if (!Q?.length) return null;
  const N = [], idx = new Map();
  const q = Q.map((c) => [c.t, [...c.cajas].sort((a, b) => (a.z ?? 0) - (b.z ?? 0)).map((z) => {
    const k = `${z.n}\u0000${z.k}`;
    if (!idx.has(k)) { idx.set(k, N.length); N.push([z.n, z.k]); }
    return [idx.get(k), z.x, z.y, z.w, z.h];
  })]);
  return { n: N, q };
};
const voces = [];
const eps = [];
for (const id of readdirSync(VIDEOS).sort()) {
  const dir = join(VIDEOS, id);
  if (!/^\d{3}-/.test(id) || !statSync(dir).isDirectory()) continue;
  const archivos = readdirSync(dir).sort();
  const g = guionVigente(dir, archivos);
  const textoGuion = g ? readFileSync(join(dir, g), "utf8") : "";
  const esc = hay(join(dir, "escenas.json")) ? leeJSON(join(dir, "escenas.json")) : null;
  const tiempos = hay(join(dir, "narracion_tiempos.json")) ? leeJSON(join(dir, "narracion_tiempos.json")) : null;
  const vozDir = join(HISTORIA, "public", "videos", id, "voz");

  const escenas = (esc?.escenas || []).map((e) => {
    const t = tiempos?.[e.id];
    const mp3 = join(vozDir, e.id + ".mp3");
    let voz = null;
    if (hay(mp3) && !SIN_VOZ) {
      voz = `voz/${id}/${e.id}.mp3`;
      voces.push({ as: voz, path: mp3 });
    }
    return {
      id: e.id,
      sec: e.seccion || "",
      dur: r2(e.duracion_s || 0),
      int: e.intensidad || 0,
      intencion: e.intencion || "",
      cambio: e.cambio || "",
      beats: e.beats || {},
      frases: t?.frases ? t.frases.map((f) => [f.texto, r2(f.desde), r2(f.hasta)]) : null,
      durVoz: t?.duracion ? r2(t.duracion) : null,
      voz,
      cuadros: compacta(CAJAS[id]?.[e.id]),
    };
  });

  const etapas = {
    guion: g,
    escenas: !!esc,
    voz: !!tiempos,
    musica: archivos.some((a) => /^musica/.test(a)) || hay(join(dir, "montaje_musica")),
    fuentes: archivos.includes("fuentes.md"),
    animatic: archivos.some((a) => /^animatic/.test(a)),
  };

  eps.push({
    id,
    t: esc?.titulo || tituloDeGuion(textoGuion) || id,
    pregunta: esc?.pregunta_central || "",
    etapas,
    e: escenas,
    // El guion completo solo viaja cuando no hay frases medidas: es lo único que se puede leer.
    guion: escenas.some((x) => x.frases) ? null : { archivo: g, parrafos: parrafos(textoGuion) },
    rondas: rondas(archivos),
    archivos: archivos.map((a) => {
      const s = statSync(join(dir, a));
      return { n: a, dir: s.isDirectory(), kb: s.isDirectory() ? null : Math.max(1, Math.round(s.size / 1024)) };
    }),
  });
}

// Roadmap: conteo por estado y tareas con fecha real (las abiertas y las últimas cerradas).
const rm = leeJSON(join(RAIZ, "roadmap", "roadmap.json"));
const conteo = {};
for (const t of rm.tareas) conteo[t.estado] = (conteo[t.estado] || 0) + 1;
const conFecha = rm.tareas.filter((t) => t.real?.inicio);
const abiertas = conFecha.filter((t) => ["en_curso", "bloqueado", "pendiente"].includes(t.estado));
const cerradas = conFecha.filter((t) => t.estado === "hecho").sort((a, b) => (b.real.fin || "").localeCompare(a.real.fin || "")).slice(0, 8);
const tareas = [...abiertas, ...cerradas]
  .sort((a, b) => a.real.inicio.localeCompare(b.real.inicio))
  .map((t) => [t.titulo, t.real.inicio, t.real.fin || null, t.estado]);

const git = (c) => execSync(c, { cwd: RAIZ, encoding: "utf8" }).trim();
const commits = git("git log -12 --date=format:'%Y-%m-%d %H:%M' --pretty='%h|%ad|%s'")
  .split("\n")
  .map((l) => l.split("|"))
  .map(([h, f, ...s]) => [h, f, s.join("|")]);

const ahora = new Date();
const p2 = (n) => String(n).padStart(2, "0");
const datos = {
  generado: `${ahora.getFullYear()}-${p2(ahora.getMonth() + 1)}-${p2(ahora.getDate())} ${p2(ahora.getHours())}:${p2(ahora.getMinutes())}`,
  commit: git("git rev-parse --short HEAD"),
  eps,
  roadmap: { conteo, tareas },
  commits,
};

mkdirSync(SALIDA, { recursive: true });
writeFileSync(join(SALIDA, "datos.json"), JSON.stringify(datos));
// Lista para publicar: la página, los datos y cada voz con su ruta servida.
const publicar = [
  { as: "index.html", path: join(AQUI, "index.html") },
  { as: "datos.json", path: join(SALIDA, "datos.json") },
  ...voces,
];
writeFileSync(join(SALIDA, "publicar.json"), JSON.stringify(publicar, null, 1));
const kb = Math.round(statSync(join(SALIDA, "datos.json")).size / 1024);
console.log(`datos.json: ${eps.length} episodios, ${eps.reduce((a, e) => a + e.e.length, 0)} escenas, ${voces.length} voces, ${kb} KB`);
