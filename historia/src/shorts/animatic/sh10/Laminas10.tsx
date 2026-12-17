/**
 * sh10 · «El virrey endeudado» (1707) · IMÁGENES PROPUESTAS (cuadros fijos, no animación): una lámina por frase de la voz del guion
 * V1 (`videos/shorts/ep1/sh10/v1/guion.md`). Lienzo de pantalla 1080 × 1920, el de sh03, escalado a 540 × 960.
 *
 * Estilo aprobado de sh03 (V4e, Karma 2026-12-13), REUTILIZADO, no reescrito: el elenco de `sh03v3/personajes2/` (el virrey ya
 * existe: NEGRO, manda y cobra), `armar` / `Plana` / `Rotulo3` de `elenco3`, la corona y el sitial de `objetos2`, los fondos planos
 * de `planos/fondos.tsx`, la nave de `PlanosB5B6`, la etiqueta, la cédula y el fardo de `PlanosVirreyV4e`, la cinta de plata de
 * `PlanosB3B4`, la tira de la conversión y la nota de `PlanosB1B2`, y el fondo de mapa de `MapaCorregimientos` (`FondoMapaCorr`)
 * con costas de Natural Earth (`mapas10.ts`). Lo único dibujado aquí: los pagarés, la tranca de la aduana, la carta y las barras.
 * Azar solo con semilla (`azar`). Nada generado con IA. Ni casitas ni polígonos de relleno.
 *
 * Qué afirma cada lámina, qué reusa y lo que queda [VERIFICAR]: `videos/shorts/ep1/sh10/v2/propuestas/README.md`.
 */
import { useMemo } from 'react';
import { azar, semillaDe } from '../../../direction/azar';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { FONDO3 } from '../sh03v3/Lima';
import { MapaVirreinato } from '../sh03v3/MapaVirreinato';
import { FondoMapaCorr } from '../sh03v3/MapaCorregimientos';
import { MAPA } from '../sh03v3/beats';
import { armar, Plana, Rotulo3 } from '../sh03v3/elenco3';
import { CARA0, rigDe2 } from '../sh03v3/personajes2/elenco';
import type { Rig } from '../sh03v3/personajes2/figura';
import { corona2, sitial2 } from '../sh03v3/personajes2/objetos2';
import { Con, FondoSalon, R } from '../sh03v3/planos/fondos';
import { Conversion, NotaPlata, Obj } from '../sh03v3/planos/PlanosB1B2';
import { Cinta, CORONITA, Peso } from '../sh03v3/planos/PlanosB3B4';
import { BANDERA, Nave } from '../sh03v3/planos/PlanosB5B6';
import { Cedula, Fardo, ROJO_APAGADO, Tag } from '../sh03v3/planos/PlanosVirreyV4e';
import { en, geoAtlantico, geoCostaPeru, geoEspanaFrancia, LUGAR, proyeccion, type Pt } from './mapas10';

const W = 1080, H = 1920;
const CORONA = corona2();
const SITIAL_APAGADO = sitial2(false);

/* ───────────────────────── piezas chicas de sh10 ───────────────────────── */

/** El pabellón blanco de la marina real francesa (fines del s. XVII) [VERIFICAR: qué tela llevaban las naves mercantes de Saint-Malo
 *  que llegaban a Pisco]. La tela en la luz de la paleta (no un blanco aparte), con su contorno, en la misma asta que la de sh03. */
const PabellonBlanco: React.FC = () => {
  const { x0, y0, w, h } = BANDERA;
  const d = `M${x0} ${y0}C${x0 + w * 0.35} ${y0 - 8} ${x0 + w * 0.65} ${y0 + 8} ${x0 + w} ${y0}V${y0 + h}C${x0 + w * 0.65} ${y0 + h + 8} ${x0 + w * 0.35} ${y0 + h - 8} ${x0} ${y0 + h}Z`;
  return <path d={d} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />;
};
export const NaveFrancesa: React.FC<{ x: number; y: number; s: number; rot?: number; espejo?: boolean }> = ({ x, y, s, rot = 0, espejo }) => (
  <g transform={espejo ? `translate(${x} ${y}) scale(-1 1) translate(${-x} ${-y})` : undefined}>
    <Nave x={x} y={y} s={s} cabeceo={rot} pabellon={<PabellonBlanco />} />
  </g>
);

/** Fondo de pared y suelo (el muro del palacio de sh03, sin portada). */
export const Muro: React.FC<{ piso: number }> = ({ piso }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill={FONDO3.palacio} />
    <Con d={R(-20, piso, W + 40, H - piso + 20)} fill={FONDO3.plaza} />
  </g>
);

/** Un pagaré: pliego en luz, renglones, la firma y su lacre (rojo apagado). Origen = el centro. */
export const Pagare: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-150} y={-44} width={300} height={88} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M-124 -20H90M-124 2H60" stroke={TINTA.tinta} strokeWidth={3} />
    <path d="M-120 26c14 -14 24 8 38 -4s18 -12 30 2" fill="none" stroke={TINTA.tinta} strokeWidth={3} />
    <circle cx={112} cy={18} r={15} fill={ROJO_APAGADO} stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);

/** La carta de la denuncia: un pliego doblado con su lacre. Origen = el centro. */
export const Carta: React.FC<{ x: number; y: number; rot: number; s: number }> = ({ x, y, rot, s }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${s})`} strokeLinejoin="round">
    <rect x={-62} y={-40} width={124} height={80} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M-62 -40L0 8L62 -40" fill="none" stroke={TINTA.tinta} strokeWidth={4} />
    <circle cx={0} cy={8} r={13} fill={ROJO_APAGADO} stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);

/** Punto de un lugar en un mapa (pantalla): disco de tinta con un anillo. */
export const Lugar: React.FC<{ p: Pt; color?: string; anillo?: boolean }> = ({ p, color = TINTA.tinta, anillo = true }) => (
  <g>
    <circle cx={p.x} cy={p.y} r={15} fill={TINTA.luz} />
    <circle cx={p.x} cy={p.y} r={11} fill={color} />
    {anillo ? <circle cx={p.x} cy={p.y} r={28} fill="none" stroke={color} strokeWidth={5} /> : null}
  </g>
);

/** El virrey con la cara preocupada (la de los tributarios de sh03: ceño, boca hacia abajo), sobre una pose suya. */
export const preocupado = (pose: string): Rig => ({ ...rigDe2('virrey', pose), cara: { ...CARA0, cejaIn: -4, cejaEx: 4, boca: -3, ojeras: 0.5, parpado: 0.15 } });

/* ═════════════════════ 1 · «Lima, mil setecientos siete. Llega un nuevo virrey…» ═════════════════════ */
/** el medallón de Lima y el Callao (Natural Earth 1:10 m) */
const MED1 = { x: 330, y: 1290, r: 215, px: 800 };
const L1: React.FC = () => {
  const p = useMemo(() => proyeccion(MED1.px, [-77.25, -12.06], [MED1.x, MED1.y], false), []);
  const geo = useMemo(() => geoCostaPeru(p), [p]);
  const lima = en(p, LUGAR.lima);
  const callao = en(p, LUGAR.callao);
  const L = MAPA.pantalla;
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={TINTA.papel} />
      {/* Sudamérica con el virreinato (el mapa de sh03, sin su cartela de 1696, que es de otro short) */}
      <MapaVirreinato f={99999} opacidad={1} zoom={1} />
      {/* el hilo de Lima al medallón */}
      <line x1={L.x} y1={L.y} x2={MED1.x + 40} y2={MED1.y - MED1.r} stroke={TINTA.tinta} strokeWidth={4} />
      <circle cx={L.x} cy={L.y} r={MAPA.anillo} fill="none" stroke={TINTA.tinta} strokeWidth={5} />
      <defs><clipPath id="sh10-l1-med"><circle cx={MED1.x} cy={MED1.y} r={MED1.r} /></clipPath></defs>
      <circle cx={MED1.x} cy={MED1.y} r={MED1.r + 10} fill={TINTA.tinta} />
      <g clipPath="url(#sh10-l1-med)">
        <FondoMapaCorr geo={geo as never} id="sh10-l1" escala={1.2} />
        {/* la estela y la nave que llega al Callao (navega hacia la derecha: la tela ondea hacia la izquierda, con la nave espejada) */}
        <path d={`M${MED1.x - 260} ${callao.y + 40}Q${callao.x - 180} ${callao.y + 60} ${callao.x - 110} ${callao.y + 26}`} fill="none" stroke={TINTA.tinta}
          strokeWidth={5} strokeDasharray="2 16" strokeLinecap="round" />
        <Nave x={callao.x - 95} y={callao.y + 40} s={0.4} cabeceo={0} />
        <Lugar p={lima} />
      </g>
      <circle cx={MED1.x} cy={MED1.y} r={MED1.r} fill="none" stroke={TINTA.tinta} strokeWidth={6} />
      <Rotulo3 id="sh10-l1-lima" texto="Lima · 1707" x={600} y={1120} ancla={{ x: lima.x + 14, y: lima.y }} k={1} />
      <Rotulo3 id="sh10-l1-virr" texto="Virreinato del Perú" linea2="límites aproximados" x={340} y={240} ancla={{ x: 560, y: 1000 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 2 · «se lo dieron como premio» ═════════════════════ */
const C2 = { x: 330, y: 900, s: 1.55 };
const L2: React.FC = () => {
  const a = armar('virrey', rigDe2('virrey', 'pregunta'), {}, C2);
  const palma = a.anclas.palmaD;
  const ced = { x: palma.x + 30, y: palma.y - 10 };
  const cor = { x: 760, y: 470 };
  return (
    <g>
      <Muro piso={1500} />
      {/* la Corona, arriba a la derecha (la institución); de ella baja el cargo hasta la mano del marqués */}
      <Obj fig={CORONA} x={cor.x} y={cor.y} s={1.5} />
      <path d={`M${cor.x} ${cor.y + 20}C${cor.x + 40} ${cor.y + 200} ${ced.x + 120} ${ced.y - 420} ${ced.x + 10} ${ced.y - 300}`} fill="none"
        stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="3 15" strokeLinecap="round" />
      <Plana id="sh10-l2-virrey" fig={a.fig} c={C2} />
      {/* la cédula del nombramiento, con la coronita y el lacre, ya en su mano */}
      <g transform={`translate(${ced.x} ${ced.y}) rotate(-8) scale(0.82)`}><Cedula /></g>
      <Rotulo3 id="sh10-l2-nombre" texto="el marqués de" linea2="Castelldosrius" x={96} y={260} ancla={{ x: a.anclas.cabeza.x - 20, y: a.anclas.cabeza.y - 150 }} k={1} />
      <Rotulo3 id="sh10-l2-1702" texto="1702" linea2="el cargo, como recompensa" x={296} y={1340} ancla={{ x: ced.x + 40, y: ced.y - 20 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 3a · «la guerra le quitó sus propiedades en Barcelona» ═════════════════════ */
const L3a: React.FC = () => {
  const p = useMemo(() => proyeccion(62, [-0.6, 48.8], [540, 560]), []);
  const geo = useMemo(() => geoEspanaFrancia(p), [p]);
  const bcn = en(p, LUGAR.barcelona);
  const ver = en(p, LUGAR.versalles);
  return (
    <g>
      <FondoMapaCorr geo={geo as never} id="sh10-l3" />
      <path d={geo.frontera} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" />
      {/* la corte de Luis XIV (Versalles): la coronita encima del punto */}
      <Lugar p={ver} />
      <Obj fig={CORONITA} x={ver.x} y={ver.y - 40} s={1.1} />
      {/* Barcelona: la pérdida, en rojo apagado */}
      <Lugar p={bcn} color={ROJO_APAGADO} />
      <path d={`M${bcn.x - 16} ${bcn.y - 16}L${bcn.x + 16} ${bcn.y + 16}M${bcn.x + 16} ${bcn.y - 16}L${bcn.x - 16} ${bcn.y + 16}`} stroke={TINTA.luz} strokeWidth={5} strokeLinecap="round" />
      <Rotulo3 id="sh10-l3-corte" texto="corte de Francia" x={96} y={300} ancla={{ x: ver.x - 20, y: ver.y }} k={1} />
      <Rotulo3 id="sh10-l3-bcn" texto="Barcelona" linea2="perdió sus propiedades" x={96} y={1340} ancla={{ x: bcn.x - 6, y: bcn.y + 26 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 3b · «fuertemente endeudado» ═════════════════════ */
const C3 = { x: 300, y: 820, s: 1.5 };
/** la pila de pagarés: 14 pliegos, cada uno un poco corrido y girado (azar con semilla) */
export const PILA3 = (() => {
  const r = azar(semillaDe('sh10-l3b-pagares'));
  return Array.from({ length: 14 }, (_, i) => ({ x: 790 + r.rango(-22, 22), y: 1470 - i * 26 + r.rango(-4, 4), rot: r.rango(-7, 7) }));
})();
const L3b: React.FC = () => {
  const a = armar('virrey', preocupado('pregunta'), {}, C3);
  const tope = PILA3[PILA3.length - 1];
  return (
    <g>
      <Muro piso={1500} />
      {PILA3.map((q, i) => <Pagare key={i} x={q.x} y={q.y} rot={q.rot} s={0.95} />)}
      {/* dos más que llegan a la pila */}
      <Pagare x={tope.x - 40} y={tope.y - 170} rot={-16} s={0.95} />
      <Pagare x={tope.x + 30} y={tope.y - 330} rot={11} s={0.95} />
      <Plana id="sh10-l3b-virrey" fig={a.fig} c={C3} />
      <Rotulo3 id="sh10-l3b-deudas" texto="deudas" linea2="y favores por devolver" x={420} y={300} ancla={{ x: tope.x + 40, y: tope.y - 370 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 4 · «contrabando… ir contra un bando» ═════════════════════ */
const POSTE4 = { x: 430, y0: 700, y1: 1420 };
const TRANCA4 = { y: 1110, x1: 936 };
const L4: React.FC = () => {
  const ced = { x: POSTE4.x, y: 1040 };
  // el camino del fardo: llega por abajo a la izquierda, esquiva el poste por la derecha… por fuera de la tranca, no por debajo
  const rodeo = `M1100 1500C900 1500 560 1520 420 1480C360 1462 330 1440 310 1420`;
  return (
    <g>
      <Muro piso={1420} />
      {/* la palabra partida */}
      <text x={540} y={450} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={150} fill={TINTA.tinta} letterSpacing="0.02em">
        contra<tspan fill={ROJO_APAGADO}> · </tspan><tspan>bando</tspan>
      </text>
      <path d="M640 486H930" stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
      <line x1={785} y1={490} x2={ced.x + 80} y2={ced.y - 290} stroke={TINTA.tinta} strokeWidth={4} />
      <circle cx={ced.x + 80} cy={ced.y - 290} r={7} fill={TINTA.tinta} />
      {/* la aduana: el poste y la tranca (quien cobra el impuesto: tinta) */}
      <Con d={R(POSTE4.x - 26, POSTE4.y0, 52, POSTE4.y1 - POSTE4.y0)} fill={TINTA.tinta} linea={TINTA.tinta} />
      <Con d={R(POSTE4.x, TRANCA4.y - 20, TRANCA4.x1 - POSTE4.x, 40)} fill={TINTA.luz} linea={TINTA.tinta} ancho={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={POSTE4.x + 70 + i * 130} y={TRANCA4.y - 20} width={60} height={40} fill={TINTA.tinta} />)}
      <Con d={R(TRANCA4.x1 - 20, TRANCA4.y - 20, 30, POSTE4.y1 - TRANCA4.y + 20)} fill={TINTA.tinta} linea={TINTA.tinta} />
      {/* por dentro de la aduana se paga: el peso en la tranca */}
      <Peso x={690} y={TRANCA4.y + 110} op={1} />
      <path d="M690 1400V1260" stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="3 13" strokeLinecap="round" />
      {/* el bando del rey, clavado en el poste */}
      <g transform={`translate(${ced.x} ${ced.y}) rotate(-3)`}><Cedula /></g>
      <circle cx={ced.x} cy={ced.y - 286} r={9} fill={TINTA.tinta} />
      {/* el fardo pasa por el costado, sin pagar */}
      <path d={rodeo} fill="none" stroke={TINTA.tinta} strokeWidth={6} strokeDasharray="2 18" strokeLinecap="round" />
      <g transform="translate(200 1420) rotate(-2)"><Fardo w={210} h={120} /></g>
      <Rotulo3 id="sh10-l4-aduana" texto="aduana" x={640} y={920} ancla={{ x: 820, y: TRANCA4.y - 22 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 5 · «barcos franceses que llegaban a Pisco, un puerto al sur de Lima» ═════════════════════ */
const L5: React.FC = () => {
  const p = useMemo(() => proyeccion(470, [-76.62, -12.9], [670, 860], false), []);
  const geo = useMemo(() => geoCostaPeru(p), [p]);
  const lima = en(p, LUGAR.lima);
  const pisco = en(p, LUGAR.pisco);
  const naves = [{ x: pisco.x - 250, y: pisco.y - 40, s: 0.5 }, { x: pisco.x - 470, y: pisco.y - 170, s: 0.46 }, { x: pisco.x - 450, y: pisco.y + 50, s: 0.46 }];
  return (
    <g>
      <FondoMapaCorr geo={geo as never} id="sh10-l5" escala={1.1} />
      {naves.map((n, i) => (
        <g key={i}>
          <path d={`M${n.x - 250} ${n.y + 60}Q${n.x - 150} ${n.y + 20} ${n.x - 70} ${n.y + 4}`} fill="none" stroke={TINTA.tinta} strokeWidth={5}
            strokeDasharray="2 16" strokeLinecap="round" />
          <NaveFrancesa x={n.x} y={n.y} s={n.s} espejo />
        </g>
      ))}
      <Lugar p={lima} />
      <Lugar p={pisco} />
      <Rotulo3 id="sh10-l5-lima" texto="Lima" x={96} y={300} ancla={{ x: lima.x - 20, y: lima.y }} k={1} />
      <Rotulo3 id="sh10-l5-pisco" texto="Pisco" linea2="puerto al sur de Lima" x={250} y={1390} ancla={{ x: pisco.x + 10, y: pisco.y + 26 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 6 · «de cada cuatro pesos de esa carga, uno era del virrey» (tablero que acumula) ═════════════════════ */
/** la carga: un bloque de 2 × 2 fardos iguales (cuatro cuartos de área fiel); el de abajo a la derecha se va al virrey */
const CARGA6 = { x: 96, y: 480, lado: 190, sep: 14 };
const C6 = { x: 880, y: 860, s: 1.1, mira: -1 as const };
const L6: React.FC = () => {
  const a = armar('virrey', rigDe2('virrey', 'cobra'), {}, C6);
  const palma = a.anclas.palmaD;
  const { x, y, lado, sep } = CARGA6;
  const celdas = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => ({ x: x + i * (lado + sep), y: y + j * (lado + sep) }));
  const hueco = celdas[3];
  const suyo = { x: palma.x - lado / 2 - 20, y: palma.y - lado - 10 };
  return (
    <g>
      <Muro piso={1500} />
      {/* las tres naves, chicas, arriba: de ahí sale la carga */}
      <Con d={R(-20, 300, W + 40, 70)} fill={FONDO3.cerroLejos} linea={FONDO3.lineaMedia} ancho={3} />
      {[0, 1, 2].map((i) => <NaveFrancesa key={i} x={240 + i * 300} y={320} s={0.42} espejo />)}
      {/* tres cuartos se quedan */}
      {celdas.slice(0, 3).map((c, i) => (
        <g key={i} transform={`translate(${c.x + lado / 2} ${c.y + lado})`}><Fardo w={lado} h={lado} /></g>
      ))}
      {/* el hueco del cuarto que se fue, punteado */}
      <rect x={hueco.x} y={hueco.y} width={lado} height={lado} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="10 10" />
      <Cinta d={`M${hueco.x + lado / 2} ${hueco.y + lado / 2 - 20}Q${(hueco.x + lado + suyo.x) / 2} ${hueco.y - 90} ${suyo.x - 6} ${suyo.y + lado / 2 - 30}`} k={1} ancho={18} />
      <Plana id="sh10-l6-virrey" fig={a.fig} c={C6} />
      {/* el cuarto del virrey, en su mano: en tinta (es de quien cobra) */}
      <g transform={`translate(${suyo.x + lado / 2} ${suyo.y + lado})`}>
        <path d={`M${-lado / 2} 0V${-lado}H${lado / 2}V0Z`} fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
        <text x={0} y={-lado / 2 - 6} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.luz}>1 de</text>
        <text x={0} y={-lado / 2 + 44} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.luz}>cada 4</text>
      </g>
      <Rotulo3 id="sh10-l6-carga" texto="≈ 3 000 000 pesos" x={96} y={400} ancla={{ x: x + lado, y: y + 4 }} k={1} />
      {/* lo que le tocó: la etiqueta y, colgada, la tira de los soles (la de sh03) */}
      <g transform="translate(96 1140) rotate(-3) scale(0.86)">
        <Tag w={610} h={124} texto="≈ 750 000 pesos*" tam={64} ojal={FONDO3.palacio} />
        <Conversion k={1} fila={0} texto="≈ S/ 93 millones*" />
      </g>
      <NotaPlata k={1} y={1460} />
    </g>
  );
};

/* ═════════════════════ 7 · «lo denunciaron ante el Consejo de Indias, que desde Madrid…» ═════════════════════ */
const L7: React.FC = () => {
  const p = useMemo(() => proyeccion(10.4, [-40, 15], [560, 980]), []);
  const geo = useMemo(() => geoAtlantico(p), [p]);
  const lima = en(p, LUGAR.lima);
  const mad = en(p, LUGAR.madrid);
  // esquemático: de Lima por el Pacífico al istmo de Panamá y de ahí al Atlántico, hasta España (no es una ruta documentada)
  const panama = en(p, [-79.5, 9.0]);
  const via = `M${lima.x} ${lima.y}C${lima.x - 60} ${lima.y - 120} ${panama.x - 40} ${panama.y + 80} ${panama.x} ${panama.y}C${panama.x + 260} ${panama.y - 260} ${mad.x - 420} ${mad.y + 120} ${mad.x} ${mad.y}`;
  return (
    <g>
      <FondoMapaCorr geo={geo as never} id="sh10-l7" />
      <path d={via} fill="none" stroke={TINTA.tinta} strokeWidth={6} strokeDasharray="3 15" strokeLinecap="round" />
      <Lugar p={lima} />
      <Lugar p={mad} />
      <Obj fig={CORONITA} x={mad.x} y={mad.y - 40} s={1.1} />
      <Carta x={560} y={720} rot={-14} s={1.3} />
      <Rotulo3 id="sh10-l7-consejo" texto="Consejo de Indias" linea2="Madrid" x={360} y={330} ancla={{ x: mad.x, y: mad.y - 100 }} k={1} />
      <Rotulo3 id="sh10-l7-lima" texto="Lima" x={300} y={1360} ancla={{ x: lima.x + 20, y: lima.y + 10 }} k={1} />
    </g>
  );
};

/* ═════════════════════ 8 · «En mil setecientos nueve… lo separaron del cargo» (el golpe) ═════════════════════ */
const S8 = { x: 700, y: 1430, s: 1.9 };
const L8: React.FC = () => (
  <g>
    <FondoSalon cx={S8.x} piso={S8.y} e={1.2} />
    {/* la sombra del sillón en el piso: está solo */}
    <ellipse cx={S8.x + 30} cy={S8.y + 8} rx={300} ry={34} fill={FONDO3.lineaMedia} opacity={0.35} />
    <Obj fig={SITIAL_APAGADO} x={S8.x} y={S8.y} s={S8.s} />
    <Rotulo3 id="sh10-l8-1709" texto="1709" linea2="separado del cargo" x={96} y={300} k={1} />
  </g>
);

/* ═════════════════════ 9 · «¿Era corrupto?» · el cuadro 1.1 de Quiroz (p. 124) ═════════════════════ */
/** columna I del cuadro 1.1, «Ganancias ilegales del virrey (premio)», millones de pesos al año, en el orden del cuadro; el 4.º es el suyo */
const BARRAS9 = [0.1, 0.2, 0.1, 0.4, 0.1, 0.3, 0.1, 0.3];
const SUYA9 = 3;
const G9 = { x0: 216, base: 1260, ancho: 66, paso: 94, alto: 1800 /* px por millón */ };
const L9: React.FC = () => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill={FONDO3.palacio} />
    {/* el eje y las guías de 0,1 en 0,1 */}
    {[0.1, 0.2, 0.3, 0.4].map((v) => (
      <g key={v}>
        <line x1={G9.x0 - 30} x2={G9.x0 + 8 * G9.paso - 10} y1={G9.base - v * G9.alto} y2={G9.base - v * G9.alto} stroke={FONDO3.lineaLejos} strokeWidth={3} strokeDasharray="8 10" />
        <text x={G9.x0 - 42} y={G9.base - v * G9.alto + 14} textAnchor="end" fontFamily={fuente.maquina} fontSize={36} fill={TINTA.sombra}>{v.toFixed(1).replace('.', ',')}</text>
      </g>
    ))}
    {BARRAS9.map((v, i) => {
      const x = G9.x0 + i * G9.paso;
      const h = v * G9.alto;
      const suya = i === SUYA9;
      return (
        <g key={i}>
          <rect x={x} y={G9.base - h} width={G9.ancho} height={h} fill={suya ? TINTA.tinta : TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
          {suya ? <Obj fig={CORONITA} x={x + G9.ancho / 2} y={G9.base - h - 18} s={1} /> : null}
        </g>
      );
    })}
    <line x1={G9.x0 - 30} x2={G9.x0 + 8 * G9.paso - 10} y1={G9.base} y2={G9.base} stroke={TINTA.tinta} strokeWidth={6} />
    <text x={96} y={G9.base + 80} fontFamily={fuente.maquina} fontSize={36} fill={TINTA.tinta}>8 virreyes · millones de pesos al año</text>
    <Rotulo3 id="sh10-l9-suya" texto="≈ 400 000 pesos al año*" x={96} y={300} ancla={{ x: G9.x0 + SUYA9 * G9.paso + G9.ancho / 2, y: G9.base - 0.4 * G9.alto - 110 }} k={1} />
    <text x={96} y={G9.base + 136} fontFamily={fuente.maquina} fontSize={33} fill={TINTA.sombra}>*cálculo de Quiroz, «de modo conservador»</text>
  </g>
);

/* ───────────────────────── el catálogo ───────────────────────── */
export const LAMINAS10 = [
  { id: '01-lima-1707', C: L1 },
  { id: '02-premio', C: L2 },
  { id: '03a-barcelona', C: L3a },
  { id: '03b-endeudado', C: L3b },
  { id: '04-contra-bando', C: L4 },
  { id: '05-pisco', C: L5 },
  { id: '06-un-cuarto', C: L6 },
  { id: '07-consejo-indias', C: L7 },
  { id: '08-separado', C: L8 },
  { id: '09-era-corrupto', C: L9 },
] as const;

/** rejilla de tercios del lienzo vertical y el área segura de sh03 (x 96–936 · y 216–1500), para revisar */
export const Rejilla: React.FC = () => (
  <g fill="none" strokeWidth={2}>
    <path d="M360 0V1920M720 0V1920M0 640H1080M0 1280H1080" stroke="#2266CC" strokeDasharray="12 10" />
    <rect x={96} y={216} width={840} height={1284} stroke="#CC2222" />
  </g>
);
