#!/usr/bin/env node
/**
 * Recursos pesados del canal en Cloudflare R2 (bucket «historia-recursos»). Lo decidió Gerson el 2026-11-28.
 *
 * Las imágenes, la música de Suno y los stems no van a git (CLAUDE §1.1·5). Viven en R2, y en git queda solo
 * `recursos/manifiesto.json`, con la ruta, la huella sha256 y el tamaño de cada archivo.
 *
 *   node scripts/recursos.mjs subir      sube lo local que falta en R2, o lo que cambió, y actualiza el manifiesto
 *   node scripts/recursos.mjs bajar      baja de R2 lo que figura en el manifiesto y falta en disco, o es distinto
 *   node scripts/recursos.mjs estado     compara disco, manifiesto y R2, sin tocar nada
 *   node scripts/recursos.mjs bajar --video NNN-slug
 *                                        baja solo las imágenes que nombran ese episodio o el código (para el render en
 *                                        GitHub: ~0,9 GB en vez de los 5 GB del bucket entero)
 *
 * Autenticación: el token de la API de Cloudflare va en la variable CLOUDFLARE_API_TOKEN, con permiso
 * «Workers R2 Storage: Edit». En la nube de Claude, el proxy inyecta el token y la variable puede quedar vacía.
 * Las transferencias usan curl, que respeta el proxy y viene instalado en Windows 10 o posterior.
 */
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CUENTA = process.env.CLOUDFLARE_ACCOUNT_ID || 'b4f8e2c261b518999da0e8fc3d29fa05';
const BUCKET = process.env.R2_BUCKET || 'historia-recursos';
const API = `https://api.cloudflare.com/client/v4/accounts/${CUENTA}/r2/buckets/${BUCKET}/objects`;
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); // historia/
const MANIFIESTO = path.join(RAIZ, 'recursos/manifiesto.json');

/** Lo que vive en R2: rutas relativas a historia/, como expresiones regulares. */
const INCLUIR = [
  /^public\/videos\/[^/]+\/imagenes\/.+/,
  /^public\/videos\/[^/]+\/bocetos\/.+/,
  /^public\/videos\/[^/]+\/musica\/suno\/.+/,
  /^public\/videos\/[^/]+\/voz\/.+\.wav$/,
  /^public\/compartido\/imagenes\/.+/,
];
const IGNORAR = /(^|\/)(\.DS_Store|Thumbs\.db|desktop\.ini)$/;

const TIPOS = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', wav: 'audio/wav', mp3: 'audio/mpeg', zip: 'application/zip', json: 'application/json', mp4: 'video/mp4' };

const auth = () => {
  const t = process.env.CLOUDFLARE_API_TOKEN;
  return t ? ['-H', `Authorization: Bearer ${t}`] : [];
};
const curl = (args, { binario = false } = {}) => {
  const r = spawnSync('curl', ['-sS', '--fail-with-body', ...auth(), ...args], { encoding: binario ? 'buffer' : 'utf8', maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(`curl falló (${r.status}): ${(r.stderr || r.stdout || '').toString().slice(0, 300)}`);
  return r.stdout;
};

const huella = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const leerManifiesto = () => (fs.existsSync(MANIFIESTO) ? JSON.parse(fs.readFileSync(MANIFIESTO, 'utf8')) : { bucket: BUCKET, archivos: {} });
const guardarManifiesto = (m) => {
  m.archivos = Object.fromEntries(Object.entries(m.archivos).sort(([a], [b]) => a.localeCompare(b)));
  fs.mkdirSync(path.dirname(MANIFIESTO), { recursive: true });
  fs.writeFileSync(MANIFIESTO, JSON.stringify(m, null, 2) + '\n');
};

function locales() {
  const out = [];
  const recorrer = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, e.name);
      const rel = path.relative(RAIZ, abs).split(path.sep).join('/');
      if (e.isDirectory()) recorrer(abs);
      else if (INCLUIR.some((re) => re.test(rel)) && !IGNORAR.test(rel)) out.push(rel);
    }
  };
  recorrer(path.join(RAIZ, 'public'));
  return out.sort();
}

function remotos() {
  const claves = new Set();
  let cursor = '';
  do {
    const r = JSON.parse(curl([`${API}?per_page=1000${cursor ? `&cursor=${cursor}` : ''}`]));
    for (const o of r.result || []) claves.add(o.key);
    cursor = r.result_info?.cursor && r.result_info?.is_truncated ? r.result_info.cursor : '';
  } while (cursor);
  return claves;
}

function subir() {
  const m = leerManifiesto();
  const enR2 = remotos();
  let n = 0;
  for (const rel of locales()) {
    const abs = path.join(RAIZ, rel);
    const sha = huella(abs);
    const ya = m.archivos[rel];
    if (ya && ya.sha256 === sha && enR2.has(rel)) continue;
    const ext = rel.split('.').pop().toLowerCase();
    curl(['-X', 'PUT', `${API}/${encodeURI(rel)}`, '-H', `Content-Type: ${TIPOS[ext] || 'application/octet-stream'}`, '--data-binary', `@${abs}`]);
    m.archivos[rel] = { sha256: sha, bytes: fs.statSync(abs).size, subido: new Date().toISOString().slice(0, 10) };
    n++;
    console.log(`↑ ${rel}`);
  }
  guardarManifiesto(m);
  console.log(`Subidos ${n}. El manifiesto tiene ${Object.keys(m.archivos).length} archivos: hay que commitear recursos/manifiesto.json.`);
}

/**
 * Las imágenes que puede usar un episodio: las que su escenas.json o el código de src/ nombran (por el nombre del archivo,
 * con o sin extensión, porque el código arma algunas rutas). Sobra algo, pero no falta nada.
 */
function delVideo(video) {
  const escenas = path.join(RAIZ, 'videos', video, 'escenas.json');
  if (!fs.existsSync(escenas)) throw new Error(`No existe videos/${video}/escenas.json`);
  let texto = fs.readFileSync(escenas, 'utf8');
  let delEpisodio = texto;
  const recorrer = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) recorrer(abs);
      else if (/\.(tsx?|json)$/.test(e.name)) texto += fs.readFileSync(abs, 'utf8');
    }
  };
  recorrer(path.join(RAIZ, 'src'));
  // el constructor del episodio (animatic_*.py) dice qué mascotas salen, aunque escenas.json todavía no las tenga
  const carpetaVideo = path.join(RAIZ, 'videos', video);
  for (const f of fs.readdirSync(carpetaVideo)) if (f.endsWith('.py')) delEpisodio += fs.readFileSync(path.join(carpetaVideo, f), 'utf8');
  texto += delEpisodio;
  return (rel) => {
    if (!/\/imagenes\//.test(rel)) return false;
    // los cuadros de los ciclos de una mascota viajan juntos: el constructor los descubre en el disco
    // (scripts/riel_piezas.py, `_v6` y `ciclos_de`) y escenas.json los nombra sin la especie («ciclos/v6/asoma-der-01»), así que
    // por nombre no se encontraban y una sesión nueva reconstruía las mascotas distinto (auditoría del piso, 2026-12-08)
    const ciclo = rel.match(/\/mascotas\/([^/]+)\/ciclos\//);
    // (la especie se busca solo en el episodio: src/ nombra a todas)
    if (ciclo) return new RegExp(`["']${ciclo[1]}["']|mascotas/${ciclo[1]}/`).test(delEpisodio);
    // las poses sueltas de una mascota también viajan juntas: el código arma el nombre con la pose (`cuervo-${pose}.png` en
    // Cuervo.tsx), así que «cuervo-chinche-frente» no aparece escrito en ningún lado y el render moría con un 404 (2026-12-08)
    const pose = rel.match(/\/mascotas\/([^/]+)\/\1-[^/]+$/);
    if (pose) return new RegExp(`["']${pose[1]}["']|mascotas/${pose[1]}/`).test(delEpisodio);
    const base = path.posix.basename(rel), raiz = base.replace(/\.[^.]+$/, '');
    if (texto.includes(base) || (raiz.length > 3 && texto.includes(raiz))) return true;
    // nombres que el código arma con una variable (`corcho/chinches/chinche-${color}.png`): carpeta y comienzo del nombre
    const carpeta = path.posix.dirname(rel).split('/').slice(-2).join('/');
    const comienzo = base.replace(/[-_]?[^-_]*\.[^.]+$/, '');
    return comienzo.length > 3 && texto.includes(`${carpeta}/${comienzo}`);
  };
}

function bajar() {
  const m = leerManifiesto();
  const i = process.argv.indexOf('--video');
  const quiere = i > 0 ? delVideo(process.argv[i + 1]) : () => true;
  let n = 0;
  const distintos = [];
  for (const [rel, info] of Object.entries(m.archivos)) {
    if (!quiere(rel)) continue;
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs) && huella(abs) === info.sha256) continue;
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    curl(['-o', abs, `${API}/${encodeURI(rel)}`]);
    // R2 manda: las imágenes se generan en Higgsfield y se suben directo a R2, sin otro original (Gerson, 2026-12-07). Si
    // R2 tiene otra versión, el manifiesto quedó viejo: se le pone la huella de R2 y hay que commitearlo.
    const sha = huella(abs);
    if (sha !== info.sha256) { m.archivos[rel] = { ...info, sha256: sha, bytes: fs.statSync(abs).size, corregido: new Date().toISOString().slice(0, 10) }; distintos.push(rel); continue; }
    n++;
    console.log(`↓ ${rel}`);
  }
  if (distintos.length) {
    guardarManifiesto(m);
    console.log(`El manifiesto tenía la huella vieja de ${distintos.length} archivos; ahora tiene la de R2. Hay que commitear recursos/manifiesto.json:\n  ${distintos.join('\n  ')}`);
  }
  console.log(`Bajados ${n}. ${i > 0 ? `Lo que usa ${process.argv[i + 1]} está en disco.` : 'Todo lo del manifiesto está en disco.'}`);
}

function estado() {
  const m = leerManifiesto();
  const enR2 = remotos();
  const loc = new Set(locales());
  const sinSubir = [...loc].filter((r) => !m.archivos[r] || !enR2.has(r));
  const sinBajar = Object.keys(m.archivos).filter((r) => !loc.has(r));
  console.log(`Manifiesto: ${Object.keys(m.archivos).length} · R2: ${enR2.size} · disco: ${loc.size}`);
  console.log(`Sin subir: ${sinSubir.length}${sinSubir.length ? '\n  ' + sinSubir.join('\n  ') : ''}`);
  console.log(`Sin bajar: ${sinBajar.length}${sinBajar.length ? '\n  ' + sinBajar.join('\n  ') : ''}`);
}

const acciones = { subir, bajar, estado };
const accion = acciones[process.argv[2]];
if (accion) accion();
else console.log('Uso: node scripts/recursos.mjs subir | bajar | estado');
