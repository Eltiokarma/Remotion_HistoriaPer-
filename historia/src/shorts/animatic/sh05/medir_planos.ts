/**
 * sh05 · comprueba el plan de planos contra la regla 18 (un cambio visible cada 3 s o menos) y escribe la tabla de planos
 * con sus tiempos para `videos/shorts/ep1/sh05/planos.md`. Uso: npx tsx src/shorts/animatic/sh05/medir_planos.ts
 */
import { PLANOS } from './Sh05';
import { TOTAL_S } from './tiempos';

const cambios = [...new Set(PLANOS.flatMap((p) => p.cambios.map((c) => Math.round(c * 100) / 100)))].sort((a, b) => a - b);
cambios.push(TOTAL_S);
let peor = 0;
const huecos: string[] = [];
for (let i = 1; i < cambios.length; i++) {
  const h = cambios[i] - cambios[i - 1];
  peor = Math.max(peor, h);
  if (h > 3) huecos.push(`${cambios[i - 1].toFixed(1)}–${cambios[i].toFixed(1)} s (${h.toFixed(1)} s)`);
}
const fila = (p: (typeof PLANOS)[number], i: number) => {
  const hasta = i + 1 < PLANOS.length ? PLANOS[i + 1].desde : TOTAL_S;
  return `| ${p.id} | ${p.frases} | ${p.desde.toFixed(1)}–${hasta.toFixed(1)} | ${(hasta - p.desde).toFixed(1)} | ${p.cambios.length} | ${p.nota} |`;
};
console.log(PLANOS.map(fila).join('\n'));
console.log(`\n${PLANOS.length} planos · ${cambios.length - 1} cambios visibles en ${TOTAL_S.toFixed(1)} s · hueco mayor ${peor.toFixed(1)} s`);
console.log(huecos.length ? `HUECOS DE MÁS DE 3 s: ${huecos.join('; ')}` : 'Sin huecos de más de 3 s.');
