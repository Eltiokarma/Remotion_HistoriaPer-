// Estima los tiempos de la voz de sh08 a 5,8 sílabas por segundo (FLUJO_SHORTS regla 13) a partir de frases.json.
//   node videos/shorts/ep1/sh08/estimar.mjs            → escribe tiempos_estimados.json y lo resume en la consola
// Sílabas: núcleos vocálicos por palabra (hiato entre fuertes y con í/ú tildadas; «y» final cuenta como vocal débil). No
// aplica sinalefa entre palabras: cuenta de más, del lado seguro (la voz real suele ir algo más rápido).
// Formato de salida = el del mapa de la voz real: { id, entra, sale, silabas } en segundos. Cuando llegue la voz, se escribe
// el mismo archivo desde los tiempos de whisper (primera y última palabra de cada frase) y el animatic se corre solo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const datos = JSON.parse(fs.readFileSync(path.join(aqui, 'frases.json'), 'utf8'));
const SPS = 5.8;
const INICIO = 0.1; // la voz entra a 0,1 s (biblia)

const FUERTE = new Set([...'aeoáéóíú']);
const VOCAL = new Set([...'aeiouáéíóúü']);
export const silabasPalabra = (p) => {
  const w = p.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
  if (!w) return 0;
  let n = 0;
  let prev = null; // la vocal anterior si la letra anterior fue vocal
  for (let i = 0; i < w.length; i++) {
    let c = w[i];
    const esVocal = VOCAL.has(c) || (c === 'y' && i === w.length - 1 && i > 0);
    if (c === 'y' && esVocal) c = 'i';
    if (!esVocal) { prev = null; continue; }
    // «qu» y «gu» + e/i: la u no suena
    if (c === 'u' && i > 0 && (w[i - 1] === 'q' || w[i - 1] === 'g') && 'eéií'.includes(w[i + 1] ?? '')) { continue; }
    if (prev === null) n++;
    else if (FUERTE.has(c) && FUERTE.has(prev)) n++; // hiato
    prev = c;
  }
  return Math.max(1, n);
};
export const silabas = (t) => t.split(/\s+/).reduce((s, p) => s + silabasPalabra(p), 0);

let t = INICIO;
const salida = [];
for (const f of datos.frases) {
  const s = silabas(f.texto);
  const dura = s / SPS;
  // cada palabra entra cuando la voz llegó a su primera sílaba (lineal en sílabas: así lo dará whisper, palabra por palabra)
  let acc = 0;
  const palabras = f.texto.split(/\s+/).map((p) => { const w = { p: p.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase(), t: +(t + acc / SPS).toFixed(2) }; acc += silabasPalabra(p); return w; });
  salida.push({ id: f.id, entra: +t.toFixed(2), sale: +(t + dura).toFixed(2), silabas: s, palabras });
  t += dura + (f.aire ?? datos.pausa_defecto);
}
const total = +t.toFixed(2);
const mapa = JSON.stringify({ origen: `estimado a ${SPS} sílabas/s desde frases.json (sin voz)`, sps: SPS, total_s: total, frases: salida });
fs.writeFileSync(path.join(aqui, 'tiempos_estimados.json'), mapa + '\n');
// la copia que lee el animatic (src no importa de videos/)
fs.writeFileSync(path.join(aqui, '../../../../src/shorts/animatic/sh08/tiempos.json'), mapa + '\n');
const sil = salida.reduce((a, b) => a + b.silabas, 0);
console.log(`${salida.length} frases · ${sil} sílabas · voz ${(sil / SPS).toFixed(1)} s · con pausas y cola ${total} s (${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, '0')})`);
for (const f of salida) console.log(`${f.id}  ${f.entra.toFixed(2).padStart(6)} → ${f.sale.toFixed(2).padStart(6)}  ${String(f.silabas).padStart(3)} síl · ${f.palabras.length} pal`);
// tramos sin pausa ≥ 1 s (historia/CLAUDE.md §8: ninguno de más de 25 s)
let desde = INICIO, peor = 0;
datos.frases.forEach((f, i) => { if ((f.aire ?? 0) >= 1 || i === datos.frases.length - 1) { peor = Math.max(peor, salida[i].sale - desde); desde = salida[i].sale + (f.aire ?? 0); } });
console.log(`tramo más largo sin pausa de 1 s: ${peor.toFixed(1)} s`);
