// Copia las notas de la página de revisión al repositorio, una carpeta por episodio.
// La base de datos de la página solo se lee con las herramientas de Claude (db_query con as_file),
// así que este script recibe ese volcado y escribe videos/<episodio>/revision.json.
// Uso (desde historia/): node revision/archivar.mjs <volcado.json|jsonl>
// El volcado puede ser una lista JSON de {id, data} o un objeto por línea (formato de db_query).
// Es idempotente: cada nota se guarda por su id y se reemplaza con su versión más reciente.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const VIDEOS = join(dirname(fileURLToPath(import.meta.url)), "..", "videos");
const f = process.argv[2];
if (!f || !existsSync(f)) {
  console.error("Falta el volcado de notas: node revision/archivar.mjs <archivo>");
  process.exit(1);
}
const txt = readFileSync(f, "utf8").trim();
const docs = txt.startsWith("[")
  ? JSON.parse(txt)
  : txt.split("\n").filter((l) => l.trim().startsWith("{")).map((l) => JSON.parse(l));

const porEp = {};
for (const d of docs) {
  const n = { id: d.id, ...(d.data || {}) };
  if (!n.ep || n.origen === "prueba") continue;
  (porEp[n.ep] ||= []).push(n);
}
for (const [ep, notas] of Object.entries(porEp)) {
  const dir = join(VIDEOS, ep);
  if (!existsSync(dir)) {
    console.warn(`Se saltan ${notas.length} notas: no existe videos/${ep}`);
    continue;
  }
  const destino = join(dir, "revision.json");
  const previas = existsSync(destino) ? JSON.parse(readFileSync(destino, "utf8")).notas : [];
  const todas = new Map(previas.map((n) => [n.id, n]));
  for (const n of notas) todas.set(n.id, n);
  const lista = [...todas.values()].sort((a, b) => (a.n || 0) - (b.n || 0));
  writeFileSync(destino, JSON.stringify({ episodio: ep, notas: lista }, null, 2) + "\n");
  console.log(`videos/${ep}/revision.json: ${lista.length} notas`);
}
