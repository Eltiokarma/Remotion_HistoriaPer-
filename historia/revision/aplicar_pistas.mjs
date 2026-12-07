// Aplica a escenas.json las pistas que Gerson dibujó en la página de revisión (keyframes, entrada y rótulos), sin calibrar
// a mano. Pide la escena real a cajas.mjs, ajusta y vuelve a medir hasta que cada pieza cae donde la dibujó.
//
// Uso (desde historia/): node revision/aplicar_pistas.mjs <episodio> <escena> <nota.json> [--probar]
//   nota.json: la nota de la bandeja (con su campo `pistas`) o la lista de pistas sola.
//   --probar: mide y muestra qué haría, sin escribir escenas.json.
//
// Cómo traduce (README de revision, «Procesar la bandeja»):
//   - La pieza se busca por su nombre: la imagen por el nombre del archivo, el texto por lo que dice, y el rótulo pegado a
//     un objeto (etiqueta) por su texto. Si hay más de una candidata, no se toca y se avisa.
//   - Los segundos de la página son los de la voz; se pasan a los de la escena con los respiros, como en cajas.mjs.
//   - Imagen o texto: cada keyframe de Gerson corrige la decisión de Claude de ese momento, sin rehacer el movimiento.
//     Si cae donde la pieza está quieta, se corrige esa posición (la de partida o el destino del `mueve` que terminó
//     antes); si cae a mitad de un `mueve`, ese movimiento se parte en dos con el mismo peso y pasa por el punto de Gerson.
//     Los tiempos, los pesos, la forma de entrar y los demás movimientos de Claude no se tocan. Mientras entra no se
//     compara con lo dibujado.
//   - Etiqueta: se queda pegada a su objeto; se elige el lado (arriba, abajo, izquierda, derecha) y la distancia según el
//     último keyframe.
//   - Lo que no sabe traducir (piezas nuevas o quitadas, acciones escritas, una sola línea de un rótulo de dos, cambios
//     de tamaño en un texto) lo lista al final para hacerlo a mano.
// Las coordenadas de pantalla y las de la escena no son las mismas (cámara, ventanas del riel, paralaje): la escala y el
// corrimiento se sacan de la medida y se corrigen con el error que queda, en dos o tres vueltas de unos 20 s.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const HISTORIA = join(AQUI, "..");
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const PROBAR = process.argv.includes("--probar");
const [EP, ESC, ARCHIVO] = args;
if (!EP || !ESC || !ARCHIVO) { console.log("Uso: node revision/aplicar_pistas.mjs <episodio> <escena> <nota.json> [--probar]"); process.exit(1); }

const nota = JSON.parse(readFileSync(ARCHIVO, "utf8"));
const pistas = Array.isArray(nota) ? nota : nota.pistas;
if (!Array.isArray(pistas) || !pistas.length) { console.log("La nota no trae pistas: no hay nada que aplicar."); process.exit(0); }

const FE = join(HISTORIA, "videos", EP, "escenas.json");
const video = JSON.parse(readFileSync(FE, "utf8"));
const escena = video.escenas.find((e) => e.id === ESC);
if (!escena) throw new Error(`No existe la escena ${ESC} en ${EP}`);
let tiempos = {};
try { tiempos = JSON.parse(readFileSync(join(HISTORIA, "videos", EP, "narracion_tiempos.json"), "utf8")); } catch {}
const conVoz = !!tiempos[ESC]?.frases?.length;
// segundo de la página → segundo de la escena (el mismo cálculo que cajas.mjs)
const aEscena = (t) => (conVoz ? (escena.voz_retraso_s ?? 0) + t + (escena.voz_respiros ?? []).reduce((a, r) => a + (r.en <= t ? r.dura : 0), 0) : t);
const r2 = (v) => Math.round(v * 100) / 100, r1 = (v) => Math.round(v * 10) / 10;

// ---------- buscar la pieza en escenas.json ----------
const raiz = (src) => basename(src).replace(/\.[^.]+$/, "");
const lineas = (t) => (Array.isArray(t) ? t : [t]);
function busca(n) {
  const out = [];
  const recorre = (o) => {
    if (Array.isArray(o)) return o.forEach(recorre);
    if (!o || typeof o !== "object") return;
    if (typeof o.src === "string" && raiz(o.src) === n) out.push({ tipo: "imagen", nodo: o });
    if (o.tipo === "texto" && lineas(o.texto).join(" ") === n) out.push({ tipo: "texto", nodo: o });
    else if (o.tipo === "texto" && lineas(o.texto).includes(n)) out.push({ tipo: "texto-linea", nodo: o });
    if (o.etiqueta && lineas(o.etiqueta.texto).includes(n)) out.push({ tipo: lineas(o.etiqueta.texto).length > 1 ? "etiqueta-linea" : "etiqueta", nodo: o });
    for (const v of Object.values(o)) if (v && typeof v === "object") recorre(v);
  };
  recorre(escena.props);
  return out;
}

// ---------- medir ----------
const ultimaMedida = {};
function medir(momentos) {
  execFileSync("node", [join(AQUI, "cajas.mjs"), `${EP}:${ESC}`], { cwd: HISTORIA, stdio: "pipe", env: { ...process.env, CAJAS_MOMENTOS: momentos.join(",") } });
  const m = JSON.parse(readFileSync(join(AQUI, "salida", "cajas.json"), "utf8"))[EP]?.[ESC] ?? [];
  Object.assign(ultimaMedida, { m });
  return m;
}
// la caja de la pieza en el segundo t de la página: la del último momento medido que ya pasó; si hay varias con el mismo
// nombre (la miniatura del riel, por ejemplo), la de tamaño más parecido al esperado
function caja(med, n, t, w) {
  let mom = null;
  for (const c of med) if (c.t <= t + 1e-6) mom = c;
  const cs = (mom?.cajas ?? []).filter((x) => x.n === n.slice(0, 60) && (!w || Math.abs(x.w - w) / w < 0.4));
  return cs.sort((a, b) => Math.abs(a.w - w) - Math.abs(b.w - w))[0] ?? null;
}
const centro = (b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
// Qué decisión de Claude rige en el segundo ts de la escena: la posición de partida, el destino del último `mueve` que ya
// terminó o, a mitad de un `mueve`, su primera mitad (se parte en dos, con el mismo peso).
function destino(nodo, ts) {
  const M = nodo.mueve ?? [];
  for (let i = 0; i < M.length; i++) {
    const m = M[i], fin = m.en + m.dura;
    if (ts > m.en + 0.1 && ts < fin - 0.1) {
      const a = { ...m, dura: r2(ts - m.en) }, b = { ...m, en: r2(ts), dura: r2(fin - ts) };
      M.splice(i, 1, a, b);
      return { obj: a, que: `se parte el movimiento de ${m.en} s y pasa por aquí` };
    }
  }
  let obj = nodo, que = "se corrige la posición de partida";
  M.forEach((m, i) => { if (m.en + m.dura - 0.1 <= ts) { obj = m; que = `se corrige el destino del movimiento ${i + 1} (${m.en} s)`; } });
  return { obj, que };
}

// ---------- plan ----------
const aMano = [], plan = [];
for (const p of pistas) {
  if (p.nueva) { aMano.push(`${p.n}: pieza nueva (hay que elegir qué es y crearla)`); continue; }
  if (p.quitada) { aMano.push(`${p.n}: Gerson la quitó (hay que decidir si sale o se apaga)`); continue; }
  const kfs = (p.keyframes ?? []).filter((k) => k.origen === "Gerson").sort((a, b) => a.t - b.t);
  for (const k of kfs) if (k.accion) aMano.push(`${p.n}, ${k.t} s: «${k.accion}»`);
  const c = busca(p.n);
  if (c.length !== 1) { aMano.push(`${p.n}: ${c.length ? `${c.length} piezas con ese nombre` : "no está en escenas.json"}`); continue; }
  const [{ tipo, nodo }] = c;
  if (tipo === "texto-linea" || tipo === "etiqueta-linea") { aMano.push(`${p.n}: es una línea de un rótulo de varias; separarla es una decisión de diseño`); continue; }
  const dEntrada = Math.abs((p.entrada ?? 0) - (p.entrada_medida ?? 0)) > 0.05;
  if (!kfs.length && !dEntrada) continue;
  plan.push({ p, tipo, nodo, kfs, dEntrada });
}
if (!plan.length) { console.log("Nada que traducir solo."); if (aMano.length) console.log("A mano:\n  " + aMano.join("\n  ")); process.exit(0); }

const momentos = [...new Set(plan.flatMap((x) => x.kfs.map((k) => k.t)))];
let med = medir(momentos);

// escala y corrimiento de cada pieza, sacados de su medida actual en el último keyframe (o en su entrada)
for (const x of plan) {
  const tRef = x.kfs.length ? x.kfs[x.kfs.length - 1].t : x.p.entrada_medida;
  const ref = x.tipo === "etiqueta" ? null : caja(med, x.p.n, tRef, x.kfs.at(-1)?.w ?? 0);
  if (x.tipo !== "etiqueta" && !ref) { aMano.push(`${x.p.n}: no se ve en ${tRef} s, no se puede medir`); x.fuera = true; continue; }
  if (ref) {
    const s = x.nodo.w ? ref.w / x.nodo.w : 1, c = centro(ref);
    x.s = s; x.ax = c.x - s * x.nodo.x; x.ay = c.y - s * x.nodo.y;
  }
}
const vivos = plan.filter((x) => !x.fuera);

// ---------- aplicar ----------
const cambios = [];
for (const x of vivos) {
  const { p, nodo, kfs } = x;
  if (x.dEntrada) {
    const d = r2(aEscena(p.entrada) - aEscena(p.entrada_medida));
    nodo.en = r2(nodo.en + d); cambios.push(`${p.n}: entra ${d > 0 ? "+" : ""}${d} s`);
  }
  if (x.tipo === "etiqueta" || !kfs.length) continue;
  const aNodo = (k) => ({ x: r1((k.x + k.w / 2 - x.ax) / x.s), y: r1((k.y + k.h / 2 - x.ay) / x.s) });
  x.dest = kfs.map((k) => {
    const d = destino(nodo, aEscena(k.t));
    Object.assign(d.obj, aNodo(k));
    cambios.push(`${p.n}, ${k.t} s: ${d.que}`);
    if (d.obj === nodo && x.tipo === "imagen" && nodo.w && Math.abs(k.w - x.s * nodo.w) / k.w > 0.03) { nodo.w = r1(k.w / x.s); cambios.push(`${p.n}: ancho ${nodo.w}`); }
    return d.obj;
  });
  if (x.tipo === "texto" && Math.abs(kfs[0].w - kfs.at(-1).w) > 4) aMano.push(`${p.n}: cambia de tamaño (un texto no se estira)`);
}
// etiquetas: lado y distancia según dónde quedó el rótulo respecto de su objeto, en el último keyframe
for (const x of vivos.filter((z) => z.tipo === "etiqueta" && z.kfs.length)) {
  const k = x.kfs.at(-1), padre = vivos.find((z) => z.nodo === x.nodo && z.tipo === "imagen");
  const pb = padre?.kfs.length ? (() => { let u = padre.kfs[0]; for (const q of padre.kfs) if (q.t <= k.t + 1e-6) u = q; return u; })() : caja(med, raiz(x.nodo.src ?? ""), k.t, 0);
  if (!pb) { aMano.push(`${x.p.n}: no encuentro su objeto en ${k.t} s`); continue; }
  const lado = k.y >= pb.y + pb.h ? "abajo" : k.y + k.h <= pb.y ? "arriba" : k.x + k.w <= pb.x ? "izq" : k.x >= pb.x + pb.w ? "der" : null;
  if (!lado) { aMano.push(`${x.p.n}: quedó encima de su objeto`); continue; }
  if (x.nodo.etiqueta.lado !== lado) cambios.push(`${x.p.n}: pasa ${lado} de su objeto`);
  x.nodo.etiqueta.lado = lado; x.objetivo = { k, lado, pb };
}

// ---------- comprobar y corregir ----------
const informe = [];
for (let vuelta = 1; vuelta <= 3; vuelta++) {
  if (!PROBAR) writeFileSync(FE, JSON.stringify(video, null, 1) + "\n");
  else break;
  med = medir(momentos);
  let peor = 0; informe.length = 0;
  for (const x of vivos) {
    for (const [i, k] of x.kfs.entries()) {
      // mientras entra (cae, se desliza, aparece) todavía no está donde se la dibujó
      if (aEscena(k.t) < (x.nodo.en ?? 0) + (x.nodo.dura ?? 0.8) + 0.25 && x.nodo.entra !== "corte") { informe.push([x.p.n, k.t, `entrando («${x.nodo.entra ?? "aparece"}»)`]); continue; }
      // un rótulo puede haber cambiado de ancho (una línea menos): se compara por el centro y sin filtrar por tamaño
      const b = caja(med, x.p.n, k.t, x.tipo === "etiqueta" ? 0 : k.w);
      if (!b) { informe.push([x.p.n, k.t, "no se ve"]); continue; }
      if (x.tipo === "etiqueta" && i !== x.kfs.length - 1) { informe.push([x.p.n, k.t, "sigue a su objeto"]); continue; }
      const ex = k.x + k.w / 2 - (b.x + b.w / 2), ey = k.y + k.h / 2 - (b.y + b.h / 2);
      informe.push([x.p.n, k.t, `${Math.round(ex)}, ${Math.round(ey)} px`]);
      // corrige solo los keyframes de la pieza (el último, en la etiqueta), y no el de llegada si viene cayendo
      if (x.tipo === "etiqueta") {
        const e = { abajo: ey, arriba: -ey, izq: -ex, der: ex }[x.objetivo?.lado];
        if (e !== undefined && Math.abs(e) > 2) x.nodo.etiqueta.margen = r1((x.nodo.etiqueta.margen ?? 14) + e / (vivos.find((z) => z.nodo === x.nodo && z.s)?.s ?? 1));
        peor = Math.max(peor, Math.abs(ex), Math.abs(ey));
      } else if (x.s) {
        const dest = x.dest?.[i];
        if (dest && (Math.abs(ex) > 2 || Math.abs(ey) > 2)) { dest.x = r1(dest.x + ex / x.s); dest.y = r1(dest.y + ey / x.s); }
        peor = Math.max(peor, Math.abs(ex), Math.abs(ey));
      }
    }
  }
  console.log(`Vuelta ${vuelta}: el error más grande es de ${Math.round(peor)} px`);
  if (peor <= 2) break;
}
if (!PROBAR) writeFileSync(FE, JSON.stringify(video, null, 1) + "\n");

console.log(PROBAR ? "\nPrueba: no se escribió escenas.json." : `\nEscrito ${FE.replace(HISTORIA + "/", "")}.`);
if (cambios.length) console.log("Cambios:\n  " + cambios.join("\n  "));
if (informe.length) console.log("Diferencia con lo dibujado (x, y) en cada keyframe:\n  " + informe.map(([n, t, e]) => `${n} · ${t} s: ${e}`).join("\n  "));
if (aMano.length) console.log("A mano:\n  " + aMano.join("\n  "));
