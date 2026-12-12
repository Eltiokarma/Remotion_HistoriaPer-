/**
 * Auditoría de curvas de la prueba de estilo (personajes2): cuenta, pose por pose, los avisos de `auditar` (método del reloj,
 * `arte-generativo-svg` § Auditoría obligatoria). Desde `historia/`: `npx tsx videos/shorts/ep1/sh03/v3/personajes2/auditoria.ts`.
 */
import { auditar } from '../../../../../../src/shorts/animatic/sh03v3/personajes/geometria';
import { figura2, rigDe2, type Opciones2, type Tipo2 } from '../../../../../../src/shorts/animatic/sh03v3/personajes2/elenco';
import type { Figura2 } from '../../../../../../src/shorts/animatic/sh03v3/personajes2/figura';
import { bolsaObj, corona2, libro2, padron2, sitial2 } from '../../../../../../src/shorts/animatic/sh03v3/personajes2/objetos2';

const casos: [Tipo2, string, Opciones2][] = [
  ['comerciante', 'quieto', { bolsa: {} }], ['comerciante', 'paga', { bolsa: { brillo: true } }],
  ['corregidor', 'quieto', {}], ['corregidor', 'cobra', {}],
  ['corregidor', 'amenaza', {}], ['corregidor', 'golpea', { entero: true }],
  ['funcionario', 'quieto', { bolsa: {} }], ['funcionario', 'sube', { bolsa: {} }],
  ['castelfuerte', 'quieto', {}], ['cura', 'quieto', {}],
  ['tributario', 'quieto', {}], ['tributario', 'entrega', { monedas: 4 }], ['tributario', 'noPuede', {}],
  ['tributario', 'fila', { entero: true }], ['tributario', 'perfil', {}],
  ['muchacho', 'quieto', { entero: true }], ['anciano', 'quieto', { entero: true }], ['muleta', 'quieto', { entero: true }],
  ['cacique', 'quieto', { entero: true }],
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
// objetos (personajes2/objetos2.ts)
const objs: [string, Figura2][] = [['bolsa llena', bolsaObj('llena')], ['bolsa abierta', bolsaObj('abierta', true)], ['sitial', sitial2(true)],
  ['corona', corona2(false)], ['coronita', corona2(true)], ['libro abierto', libro2(true)], ['libro cerrado', libro2(false)], ['padrón', padron2(760, 1, [60, 140, 220])]];
for (const [n, f] of objs) {
  const a = auditar(f.piezas.flatMap((pz) => [...pz.formas.map((segs) => ({ segs, cerrado: true })), ...(pz.lineas ?? []).map((l) => ({ segs: l.segs, cerrado: !!l.cerrado || !!l.lleno }))]));
  console.log(`| objeto · ${n} | ${f.piezas.length} | ${a.segmentos} | ${a.extremoSinPunto} | ${a.casiRecta} | ${a.casiLiso} | ${a.manijaLarga} | ${a.diminuto} |`);
}
