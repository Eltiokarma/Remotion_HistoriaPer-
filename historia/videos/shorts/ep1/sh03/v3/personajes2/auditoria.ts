/**
 * Auditoría de curvas de la prueba de estilo (personajes2): cuenta, pose por pose, los avisos de `auditar` (método del reloj,
 * `arte-generativo-svg` § Auditoría obligatoria). Desde `historia/`: `npx tsx videos/shorts/ep1/sh03/v3/personajes2/auditoria.ts`.
 */
import { auditar } from '../../../../../../src/shorts/animatic/sh03v3/personajes/geometria';
import { figura2, rigDe2, type Opciones2, type Tipo2 } from '../../../../../../src/shorts/animatic/sh03v3/personajes2/figura';

const casos: [Tipo2, string, Opciones2][] = [
  ['comerciante', 'quieto', { bolsa: true }], ['comerciante', 'paga', { bolsa: true, brillo: true }],
  ['corregidor', 'quieto', {}], ['corregidor', 'cobra', {}],
  ['tributario', 'quieto', {}], ['tributario', 'entrega', { monedas: 4 }], ['tributario', 'noPuede', {}],
];
console.log('| figura · pose | piezas | curvas | extremo sin punto | casi recta | casi liso | manija larga | diminutas |');
console.log('|---|---|---|---|---|---|---|---|');
for (const [t, p, o] of casos) {
  const f = figura2(t, rigDe2(t, p), o);
  const contornos = f.piezas.flatMap((pz) => [
    ...pz.formas.map((segs) => ({ segs, cerrado: true })),
    ...(pz.lineas ?? []).map((l) => ({ segs: l.segs, cerrado: !!l.cerrado || !!l.lleno })),
  ]);
  const a = auditar(contornos);
  console.log(`| ${t} · ${p} | ${f.piezas.length} | ${a.segmentos} | ${a.extremoSinPunto} | ${a.casiRecta} | ${a.casiLiso} | ${a.manijaLarga} | ${a.diminuto} |`);
}
