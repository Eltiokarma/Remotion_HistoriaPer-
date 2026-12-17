/**
 * sh10 · V3 · los PLANOS del animatic (sin voz). Uno por oración o grupo de 2–3 (`videos/shorts/ep1/sh10/planos.md`), cada uno con su
 * entrada anclada a una palabra (`W`, `F` de `t10.ts`): nada entra en pantalla antes de que la voz lo diga.
 *
 * Estilo y piezas REUTILIZADOS (sh03 V4e, aprobado; las láminas V2 de `Laminas10.tsx`): elenco de `personajes2`, `Plana`, `Rotulo3`,
 * fondos de `planos/fondos.tsx`, mapas con costas de Natural Earth (`mapas10.ts`). Nada generado con IA, sin casitas ni relleno.
 * El marqués es el TIPO «virrey» del elenco, no un retrato (no se inventa su cara; biblia §5 [VERIFICAR] 2).
 * Cada plano recibe `t` = segundo GLOBAL del short (no local), para anclar a las palabras sin restar nada.
 */
import { useMemo } from 'react';
import { tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { FONDO3 } from '../sh03v3/Lima';
import { MapaVirreinato } from '../sh03v3/MapaVirreinato';
import { FondoMapaCorr } from '../sh03v3/MapaCorregimientos';
import { MAPA } from '../sh03v3/beats';
import { armar, Plana, Rotulo3 } from '../sh03v3/elenco3';
import { rigDe2 } from '../sh03v3/personajes2/elenco';
import { corona2, libro2, sitial2 } from '../sh03v3/personajes2/objetos2';
import { FondoSalon } from '../sh03v3/planos/fondos';
import { Conversion, NotaPlata, Obj } from '../sh03v3/planos/PlanosB1B2';
import { Cinta, CORONITA, Peso } from '../sh03v3/planos/PlanosB3B4';
import { Nave } from '../sh03v3/planos/PlanosB5B6';
import { Cedula, Fardo, ROJO_APAGADO, Tag } from '../sh03v3/planos/PlanosVirreyV4e';
import { Carta, Lugar, Muro, NaveFrancesa, Pagare, PILA3, preocupado } from './Laminas10';
import { en, geoAtlantico, geoCostaPeru, geoEspanaFrancia, LUGAR, proyeccion, type Pt } from './mapas10';
import { F, Ffin, W } from './t10';

const W_ = 1080, H_ = 1920;
type P = { t: number };
/** entrada de 0 a 1 que empieza en el segundo `a` (una palabra) */
const k = (t: number, a: number, dur = 0.45) => tramo(t, a, dur, 'natural');
const CORONA = corona2();
const SITIAL_ON = sitial2(true);
const SITIAL_OFF = sitial2(false);
const LIBRO_C = libro2(false);
const LIBRO_A = libro2(true);

/** un trazo que se dibuja (k 0 → 1) conservando su punteado: máscara con el mismo camino en continuo */
const Trazo: React.FC<{ id: string; d: string; k: number; ancho?: number; color?: string }> = ({ id, d, k: kk, ancho = 6, color = TINTA.tinta }) =>
  kk <= 0.002 ? null : (
    <g>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={W_} height={H_}>
          <path d={d} pathLength={1} fill="none" stroke="#fff" strokeWidth={ancho + 24} strokeDasharray={`${kk} 1`} strokeLinecap="round" />
        </mask>
      </defs>
      <path d={d} mask={`url(#${id})`} fill="none" stroke={color} strokeWidth={ancho} strokeDasharray="3 15" strokeLinecap="round" />
    </g>
  );

/** texto a máquina que se escribe letra por letra (k 0 → 1) */
const Maquina: React.FC<{ x: number; y: number; texto: string; k: number; tam?: number; color?: string; ancla?: 'start' | 'middle' }> = ({
  x, y, texto, k: kk, tam = 44, color = TINTA.tinta, ancla = 'start',
}) => (kk <= 0.002 ? null : (
  <text x={x} y={y} fontFamily={fuente.maquina} fontSize={tam} fill={color} textAnchor={ancla}>{texto.slice(0, Math.ceil(texto.length * Math.min(1, kk)))}</text>
));

/** un sello de corrector (rojo del canal): entra pasado de tamaño y se asienta */
const Sello: React.FC<{ x: number; y: number; texto: string; k: number; rot?: number; tam?: number; color?: string }> = ({ x, y, texto, k: kk, rot = -8, tam = 60, color = TINTA.rojo }) => {
  if (kk <= 0.002) return null;
  const s = 1 + 0.25 * (1 - kk);
  const w = texto.length * tam * 0.62 + 50;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, kk * 1.6)}>
      <rect x={-w / 2} y={-tam * 0.85} width={w} height={tam * 1.35} rx={8} fill="none" stroke={color} strokeWidth={7} />
      <text x={0} y={tam * 0.25} textAnchor="middle" fontFamily={fuente.maquina} fontSize={tam} fill={color}>{texto}</text>
    </g>
  );
};

/** la hoja de papel de la ficha y del acta */
const Hoja: React.FC<{ x: number; y: number; w: number; h: number; k?: number }> = ({ x, y, w, h, k: kk = 1 }) => (kk <= 0.002 ? null : (
  <g opacity={kk}>
    <rect x={x + 14} y={y + 16} width={w} height={h} fill={TINTA.tinta} opacity={0.12} />
    <rect x={x} y={y} width={w} height={h} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
  </g>
));

/* ═══════════════ P01 · F01 «Lima, mil setecientos siete» · el mapa real de la época ═══════════════ */
const P01: React.FC<P> = ({ t }) => {
  const L = MAPA.pantalla;
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={TINTA.papel} />
      <MapaVirreinato f={99999} opacidad={1} zoom={1} />
      <g opacity={k(t, W('F01', 'lima'))}>
        <circle cx={L.x} cy={L.y} r={MAPA.anillo} fill="none" stroke={TINTA.tinta} strokeWidth={5} />
      </g>
      <Rotulo3 id="p01-vir" texto="Virreinato del Perú" linea2="límites aproximados" x={340} y={240} ancla={{ x: 560, y: 1000 }} k={k(t, W('F01', 'lima'), 0.6)} />
      <Rotulo3 id="p01-lima" texto="Lima · 1707" x={600} y={1120} ancla={{ x: L.x + 14, y: L.y }} k={k(t, W('F01', 'siete'), 0.6)} />
    </g>
  );
};

/* ═══════════════ P02 · F02 «Llega un nuevo virrey» · el medallón de Lima y el Callao, la nave que llega ═══════════════ */
const MED = { x: 540, y: 900, r: 380, px: 800 };
const P02: React.FC<P> = ({ t }) => {
  const p = useMemo(() => proyeccion(MED.px, [-77.25, -12.06], [MED.x - 100, MED.y], false), []);
  const geo = useMemo(() => geoCostaPeru(p), [p]);
  const lima = en(p, LUGAR.lima);
  const callao = en(p, LUGAR.callao);
  // la nave navega hacia el Callao mientras la voz dice «Llega un nuevo virrey» (motivo: llega)
  const v = tramo(t, F('F02'), W('F02', 'virrey', 1, 'fin') - F('F02') + 0.3, 'pesado');
  const nx = callao.x - 330 + 230 * v;
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={TINTA.papel} />
      <defs><clipPath id="p02-med"><circle cx={MED.x} cy={MED.y} r={MED.r} /></clipPath></defs>
      <circle cx={MED.x} cy={MED.y} r={MED.r + 12} fill={TINTA.tinta} />
      <g clipPath="url(#p02-med)">
        <FondoMapaCorr geo={geo as never} id="p02" escala={1.2} />
        <path d={`M${callao.x - 520} ${callao.y + 60}Q${nx - 80} ${callao.y + 70} ${nx} ${callao.y + 40}`} fill="none" stroke={TINTA.tinta}
          strokeWidth={5} strokeDasharray="2 16" strokeLinecap="round" />
        <Nave x={nx} y={callao.y + 40} s={0.5} cabeceo={Math.sin(t * 2.2) * 1.5} />
        <Lugar p={lima} />
      </g>
      <circle cx={MED.x} cy={MED.y} r={MED.r} fill="none" stroke={TINTA.tinta} strokeWidth={6} />
      <Rotulo3 id="p02-lima" texto="Lima · 1707" x={560} y={300} ancla={{ x: lima.x + 14, y: lima.y - 10 }} k={1} />
    </g>
  );
};

/* ═══════════════ P03 · F02 «el marqués de Castelldosrius… lleno de deudas» ═══════════════ */
const C3 = { x: 300, y: 820, s: 1.5 };
const P03: React.FC<P> = ({ t }) => {
  const a = armar('virrey', preocupado('quieto'), {}, C3);
  const d0 = W('F02', 'lleno'), d1 = Ffin('F02') + 0.5;
  const n = Math.round(PILA3.length * tramo(t, d0, d1 - d0, 'tenso'));
  return (
    <g>
      <Muro piso={1500} />
      {PILA3.slice(0, n).map((q, i) => <Pagare key={i} x={q.x} y={q.y} rot={q.rot} s={0.95} />)}
      <Plana id="p03-v" fig={a.fig} c={C3} k={k(t, W('F02', 'marqués') - 0.1, 0.5)} />
      <Rotulo3 id="p03-n" texto="el marqués de" linea2="Castelldosrius" x={460} y={300} ancla={{ x: a.anclas.cabeza.x + 40, y: a.anclas.cabeza.y - 150 }}
        k={k(t, W('F02', 'marqués'), 0.6)} />
    </g>
  );
};

/* ═══════════════ P04 · F03 promesa «un escándalo que llegó hasta Madrid» · el trazo de Lima a Madrid, sin rótulo de institución ═══════════════ */
const useAtlantico = () => {
  const p = useMemo(() => proyeccion(10.4, [-40, 15], [560, 980]), []);
  const geo = useMemo(() => geoAtlantico(p), [p]);
  const lima = en(p, LUGAR.lima);
  const mad = en(p, LUGAR.madrid);
  const panama = en(p, [-79.5, 9.0]);
  // esquemático, no es una ruta documentada (biblia §5 [VERIFICAR] 3)
  const via = `M${lima.x} ${lima.y}C${lima.x - 60} ${lima.y - 120} ${panama.x - 40} ${panama.y + 80} ${panama.x} ${panama.y}C${panama.x + 260} ${panama.y - 260} ${mad.x - 420} ${mad.y + 120} ${mad.x} ${mad.y}`;
  return { geo, lima, mad, via };
};
const P04: React.FC<P> = ({ t }) => {
  const { geo, lima, mad, via } = useAtlantico();
  return (
    <g>
      <FondoMapaCorr geo={geo as never} id="p04" />
      <Trazo id="p04-via" d={via} k={tramo(t, W('F03', 'escándalo'), W('F03', 'madrid') - W('F03', 'escándalo'), 'solemne')} />
      <Lugar p={lima} />
      <g opacity={k(t, W('F03', 'madrid'))}><Lugar p={mad} /></g>
      <Rotulo3 id="p04-lima" texto="Lima" x={300} y={1360} ancla={{ x: lima.x + 20, y: lima.y + 10 }} k={1} />
      <Rotulo3 id="p04-mad" texto="Madrid" x={560} y={330} ancla={{ x: mad.x, y: mad.y - 30 }} k={k(t, W('F03', 'madrid'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P05 · F04 «El virrey gobernaba el Perú en nombre del rey de España» ═══════════════ */
const C5 = { x: 330, y: 1050, s: 1.45 };
const S5 = { x: 760, y: 1500, s: 1.25 };
const P05: React.FC<P> = ({ t }) => {
  const a = armar('virrey', rigDe2('virrey', 'quieto'), {}, C5);
  const kr = k(t, W('F04', 'rey'), 0.6);
  return (
    <g>
      <FondoSalon cx={S5.x} piso={S5.y} e={1} />
      <Obj fig={SITIAL_ON} x={S5.x} y={S5.y} s={S5.s} />
      <Plana id="p05-v" fig={a.fig} c={C5} />
      {/* la Corona, lejos, de la que baja el hilo del mando (en nombre del rey) */}
      <g opacity={kr}>
        <Obj fig={CORONA} x={760} y={420} s={1.3} />
        <path d={`M760 450C700 560 560 560 ${a.anclas.cabeza.x + 30} ${a.anclas.cabeza.y - 150}`} fill="none" stroke={TINTA.tinta} strokeWidth={5}
          strokeDasharray="3 15" strokeLinecap="round" />
      </g>
      <Rotulo3 id="p05-vir" texto="virrey" linea2="la autoridad más alta" x={96} y={260} ancla={{ x: a.anclas.cabeza.x - 10, y: a.anclas.cabeza.y - 150 }}
        k={k(t, W('F04', 'virrey'), 0.5)} k2={k(t, W('F04', 'autoridad'), 0.6)} />
      <Rotulo3 id="p05-rey" texto="rey de España" x={600} y={560} k={kr} />
    </g>
  );
};

/* ═══════════════ P06 · F05 «hasta ese cargo se podía comprar… un virrey del Perú pagó por el suyo» ═══════════════ */
const S6 = { x: 560, y: 1440, s: 1.5 };
const P06: React.FC<P> = ({ t }) => {
  const kv = k(t, W('F05', 'comprar'), 0.5);
  const kp = tramo(t, W('F05', 'pagó'), 1.2, 'tenso');
  return (
    <g>
      <FondoSalon cx={S6.x} piso={S6.y} e={1} />
      <Obj fig={SITIAL_OFF} x={S6.x} y={S6.y} s={S6.s} />
      {/* la etiqueta del precio cuelga del sitial */}
      <g opacity={kv} transform={`translate(${S6.x + 80} ${S6.y - 760}) rotate(6)`}>
        <line x1={0} y1={-80} x2={30} y2={0} stroke={TINTA.tinta} strokeWidth={4} />
        <Tag w={330} h={110} texto="en venta" tam={56} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const ki = Math.min(1, Math.max(0, kp * 5 - i));
        return ki > 0 ? <Peso key={i} x={260 + i * 18} y={1400 - i * 30 - (1 - ki) * 200} op={ki} /> : null;
      })}
      <Rotulo3 id="p06-1690" texto="década de 1690" linea2="un virrey del Perú lo compró" x={96} y={260} k={k(t, W('F05', 'década'), 0.6)}
        k2={k(t, W('F05', 'pagó'), 0.6)} />
    </g>
  );
};

/* ═══════════════ P07 · F06 «no le hizo falta comprarlo: se lo dieron como premio» ═══════════════ */
const C7 = { x: 330, y: 900, s: 1.55 };
const P07: React.FC<P> = ({ t }) => {
  const a = armar('virrey', rigDe2('virrey', 'pregunta'), {}, C7);
  const palma = a.anclas.palmaD;
  const fin = { x: palma.x + 30, y: palma.y - 10 };
  const cor = { x: 790, y: 470 };
  const kc = tramo(t, W('F06', 'premio') - 0.4, 1.1, 'pesado');
  const ced = { x: cor.x + (fin.x - cor.x) * kc, y: cor.y + 80 + (fin.y - cor.y - 80) * kc };
  const kt = k(t, W('F06', 'comprarlo'), 0.4);
  return (
    <g>
      <Muro piso={1500} />
      <Obj fig={CORONA} x={cor.x} y={cor.y} s={1.5} />
      <Plana id="p07-v" fig={a.fig} c={C7} />
      {/* «no le hizo falta comprarlo»: la etiqueta de venta, tachada con el rojo del corrector */}
      <g transform="translate(600 1250) rotate(6)" opacity={kt}>
        <Tag w={330} h={110} texto="en venta" tam={56} />
        <path d={`M-10 ${40}L${340 * kt} ${80 - 20 * kt}`} stroke={TINTA.rojo} strokeWidth={12} strokeLinecap="round" />
      </g>
      {kc > 0.002 ? <g transform={`translate(${ced.x} ${ced.y}) rotate(${-8 * kc}) scale(0.82)`}><Cedula /></g> : null}
      <Rotulo3 id="p07-1702" texto="1702" linea2="el cargo, como recompensa" x={96} y={260} ancla={{ x: fin.x + 60, y: fin.y - 60 }} k={k(t, W('F06', 'premio') + 0.5, 0.6)} />
    </g>
  );
};

/* ═══════════════ P08–P10 · F07–F09 · la guerra, la corte de Francia, Barcelona (un mismo mapa que se acerca y se aleja) ═══════════════ */
const useEuropa = () => {
  const p = useMemo(() => proyeccion(62, [-0.6, 48.8], [540, 560]), []);
  const geo = useMemo(() => geoEspanaFrancia(p), [p]);
  return { geo, bcn: en(p, LUGAR.barcelona), ver: en(p, LUGAR.versalles), mad: en(p, LUGAR.madrid) };
};
const Europa: React.FC<{ t: number; zoom: number; foco: Pt; children?: React.ReactNode }> = ({ zoom, foco, children }) => {
  const { geo } = useEuropa();
  return (
    <g transform={`translate(${foco.x} ${foco.y}) scale(${zoom}) translate(${-foco.x} ${-foco.y})`}>
      <FondoMapaCorr geo={geo as never} id="p08" />
      <path d={geo.frontera} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="12 9" strokeLinecap="round" />
      {children}
    </g>
  );
};
const P08: React.FC<P> = ({ t }) => {
  const { mad } = useEuropa();
  return (
    <g>
      <Europa t={t} zoom={1} foco={{ x: 540, y: 960 }}>
        <g opacity={k(t, W('F07', 'españa'))}><Lugar p={mad} /></g>
      </Europa>
      <Rotulo3 id="p08-esp" texto="España" x={140} y={1380} ancla={{ x: mad.x - 10, y: mad.y + 20 }} k={k(t, W('F07', 'españa'), 0.5)} />
      <Rotulo3 id="p08-g" texto="Guerra de Sucesión" linea2="1701–1714" x={96} y={260} k={k(t, W('F07', 'guerra'), 0.6)} />
    </g>
  );
};
const P09: React.FC<P> = ({ t }) => {
  const { ver, mad } = useEuropa();
  // la cámara se acerca a la corte de Francia porque la voz la nombra (motivo); vuelve en P10 para Barcelona
  const z = 1 + 0.35 * tramo(t, F('F08'), 1.4, 'solemne');
  const kf = k(t, W('F08', 'felipe'), 0.5);
  const flecha = `M${ver.x} ${ver.y + 30}C${ver.x - 80} ${ver.y + 260} ${mad.x + 160} ${mad.y - 220} ${mad.x + 10} ${mad.y - 30}`;
  return (
    <g>
      <Europa t={t} zoom={z} foco={ver}>
        <Lugar p={ver} />
        <g opacity={k(t, W('F08', 'francia'))}><Obj fig={CORONITA} x={ver.x} y={ver.y - 40} s={1.1} /></g>
        <Lugar p={mad} />
        <Trazo id="p09-fel" d={flecha} k={tramo(t, W('F08', 'felipe'), 1.2, 'solemne')} />
      </Europa>
      <Rotulo3 id="p09-corte" texto="corte de Francia" x={96} y={260} k={k(t, W('F08', 'francia'), 0.5)} />
      <Rotulo3 id="p09-fel" texto="Felipe V" linea2="nieto de Luis XIV" x={420} y={1380} k={kf} k2={k(t, W('F08', 'nieto'), 0.6)} />
    </g>
  );
};
const P10: React.FC<P> = ({ t }) => {
  const { bcn, ver, mad } = useEuropa();
  const kb = k(t, W('F09', 'barcelona'), 0.4);
  return (
    <g>
      <Europa t={t} zoom={1} foco={{ x: 540, y: 960 }}>
        <Lugar p={ver} />
        <Obj fig={CORONITA} x={ver.x} y={ver.y - 40} s={1.1} />
        <Lugar p={mad} />
        <circle cx={bcn.x} cy={bcn.y} r={46 + 20 * k(t, W('F09', 'cayó'), 0.6)} fill="none" stroke={ROJO_APAGADO} strokeWidth={6} opacity={k(t, W('F09', 'cayó'), 0.4)} />
        <g opacity={kb}>
          <Lugar p={bcn} color={ROJO_APAGADO} />
          <path d={`M${bcn.x - 16} ${bcn.y - 16}L${bcn.x + 16} ${bcn.y + 16}M${bcn.x + 16} ${bcn.y - 16}L${bcn.x - 16} ${bcn.y + 16}`} stroke={TINTA.luz} strokeWidth={5} strokeLinecap="round" />
        </g>
      </Europa>
      <Rotulo3 id="p10-bcn" texto="Barcelona" linea2="perdió sus propiedades" x={96} y={1340} ancla={{ x: bcn.x - 6, y: bcn.y + 26 }} k={kb} k2={k(t, W('F09', 'propiedades'), 0.6)} />
      <Rotulo3 id="p10-aus" texto="partido rival" linea2="los Austrias" x={300} y={260} ancla={{ x: bcn.x + 10, y: bcn.y - 30 }} k={k(t, W('F09', 'rival'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P11 · F10 «con favores por devolver y con un séquito enorme» ═══════════════ */
const C11 = { x: 320, y: 860, s: 1.4 };
const SEQUITO = [
  { tipo: 'comerciante' as const, x: 640, pal: 'parientes', s: 0.95 },
  { tipo: 'funcionario' as const, x: 790, pal: 'criados', s: 0.9 },
  { tipo: 'comerciante' as const, x: 930, pal: 'franceses', s: 0.95 },
];
const P11: React.FC<P> = ({ t }) => {
  const a = armar('virrey', preocupado('quieto'), {}, C11);
  return (
    <g>
      <Muro piso={1500} />
      {SEQUITO.map((q, i) => {
        const f = armar(q.tipo, rigDe2(q.tipo, 'quieto'), {}, { x: q.x, y: 900, s: q.s, mira: -1 });
        return <Plana key={i} id={`p11-s${i}`} fig={f.fig} c={{ x: q.x, y: 900, s: q.s, mira: -1 }} k={k(t, W('F10', q.pal) - 0.1, 0.5)} />;
      })}
      <Plana id="p11-v" fig={a.fig} c={C11} />
      <g opacity={k(t, W('F10', 'favores'))}>
        {PILA3.slice(0, 8).map((q, i) => <Pagare key={i} x={q.x - 560} y={q.y + 120} rot={q.rot} s={0.8} />)}
      </g>
      <Rotulo3 id="p11-fav" texto="favores por devolver" x={96} y={260} k={k(t, W('F10', 'favores'), 0.6)} />
      <Rotulo3 id="p11-seq" texto="su séquito" x={560} y={420} ancla={{ x: 790, y: 640 }} k={k(t, W('F10', 'séquito'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P12 · F11 el puente «deudas + poder de un virrey → el propio cargo» ═══════════════ */
const C12 = { x: 300, y: 900, s: 1.35 };
const S12 = { x: 780, y: 1430, s: 1.3 };
const P12: React.FC<P> = ({ t }) => {
  const kc = k(t, W('F11', 'cargo'), 0.5);
  const a = armar('virrey', preocupado('pregunta'), {}, C12);
  return (
    <g>
      <FondoSalon cx={S12.x} piso={S12.y} e={1} />
      <g opacity={k(t, W('F11', 'poder'))}>
        <Obj fig={kc > 0.5 ? SITIAL_ON : SITIAL_OFF} x={S12.x} y={S12.y} s={S12.s} />
      </g>
      {/* el cargo se enciende: la luz ocre detrás del sitial */}
      <circle cx={S12.x} cy={S12.y - 380} r={320} fill={FONDO3.ocre} opacity={0.35 * kc} />
      {kc > 0.5 ? <Obj fig={SITIAL_ON} x={S12.x} y={S12.y} s={S12.s} /> : null}
      <Plana id="p12-v" fig={a.fig} c={C12} />
      {/* «una salida a la mano»: el camino de sus deudas al cargo */}
      <Trazo id="p12-sal" d={`M${a.anclas.palmaD.x + 30} ${a.anclas.palmaD.y}C${a.anclas.palmaD.x + 160} ${a.anclas.palmaD.y - 160} ${S12.x - 260} ${S12.y - 520} ${S12.x - 140} ${S12.y - 420}`}
        k={tramo(t, W('F11', 'salida'), 1.0, 'natural')} />
      {PILA3.slice(0, 10).map((q, i) => <Pagare key={i} x={q.x - 560} y={q.y + 100} rot={q.rot} s={0.8} />)}
      <Rotulo3 id="p12-deu" texto="deudas" x={96} y={260} ancla={{ x: 230, y: 1250 }} k={k(t, W('F11', 'deudas'), 0.5)} />
      <Rotulo3 id="p12-car" texto="el cargo" x={640} y={600} ancla={{ x: S12.x, y: S12.y - 700 }} k={kc} />
    </g>
  );
};

/* ═══════════════ P13 · F12 la ficha a máquina con la cita de Quiroz y su página ═══════════════ */
const CITA = ['«contando tal vez con la', 'posibilidad de recuperar', 'su fortuna y enriquecerse', 'en el Perú»'];
const P13: React.FC<P> = ({ t }) => {
  const c0 = W('F12', 'tal'), c1 = Ffin('F12');
  const kk = tramo(t, c0, c1 - c0, 'natural');
  const kv = k(t, W('F12', 'vez', 1, 'fin'), 0.5);
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
      <Hoja x={120} y={420} w={840} h={760} />
      <Maquina x={170} y={510} texto="Quiroz, 2013, p. 94" k={k(t, W('F12', 'quiroz'), 0.7)} tam={46} color={TINTA.sombra} />
      <path d="M170 540H910" stroke={TINTA.tinta} strokeWidth={3} opacity={k(t, W('F12', 'quiroz'))} />
      {CITA.map((l, i) => <Maquina key={i} x={170} y={650 + i * 90} texto={l} k={Math.min(1, Math.max(0, kk * CITA.length - i))} tam={50} />)}
      {/* «tal vez»: la cautela del autor, subrayada en rojo de corrector */}
      <path d={`M448 ${672}H${448 + 220 * kv}`} stroke={TINTA.rojo} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/* ═══════════════ P14–P16 · F13–F15 · el bando del rey, la aduana, «contra · bando» ═══════════════ */
const POSTE = { x: 430, y0: 700, y1: 1420 };
const TRANCA = { y: 1110, x1: 936 };
const Aduana: React.FC<{ t: number; kAduana: number; kFardo: number; kPalabra: number }> = ({ kAduana, kFardo, kPalabra }) => {
  const ced = { x: POSTE.x, y: 1040 };
  const rodeo = 'M1100 1500C900 1500 560 1520 420 1480C360 1462 330 1440 250 1420';
  const L = 1;
  const px = 1100 - 900 * kFardo, py = 1500 - 80 * kFardo;
  return (
    <g>
      <Muro piso={1420} />
      <g opacity={kAduana}>
        <rect x={POSTE.x + 70} y={TRANCA.y - 20} width={TRANCA.x1 - POSTE.x - 70} height={40} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={POSTE.x + 70 + i * 130} y={TRANCA.y - 20} width={60} height={40} fill={TINTA.tinta} />)}
        <rect x={TRANCA.x1 - 20} y={TRANCA.y - 20} width={30} height={POSTE.y1 - TRANCA.y + 20} fill={TINTA.tinta} />
        <Peso x={690} y={TRANCA.y + 110} op={1} />
      </g>
      <rect x={POSTE.x - 26} y={POSTE.y0} width={52} height={POSTE.y1 - POSTE.y0} fill={TINTA.tinta} />
      <g transform={`translate(${ced.x} ${ced.y}) rotate(-3)`}><Cedula /></g>
      {kFardo > 0.002 ? (
        <g>
          <Trazo id="p15-rodeo" d={rodeo} k={kFardo * L} />
          <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)})`}><Fardo w={210} h={120} /></g>
        </g>
      ) : null}
      {kPalabra > 0.002 ? (
        <g opacity={kPalabra}>
          <text x={540} y={450} textAnchor="middle" fontFamily={fuente.imprenta} fontSize={150} fill={TINTA.tinta}>
            contra<tspan fill={ROJO_APAGADO}> · </tspan><tspan>bando</tspan>
          </text>
          <path d="M640 486H930" stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
          <line x1={785} y1={490} x2={ced.x + 80} y2={ced.y - 290} stroke={TINTA.tinta} strokeWidth={4} />
        </g>
      ) : null}
    </g>
  );
};
const P14: React.FC<P> = ({ t }) => (
  <g>
    <Aduana t={t} kAduana={0} kFardo={0} kPalabra={0} />
    <g opacity={k(t, W('F13', 'corona'))}><Obj fig={CORONITA} x={POSTE.x} y={POSTE.y0 - 40} s={1.3} /></g>
    <Rotulo3 id="p14-cb" texto="contrabando" x={520} y={300} ancla={{ x: POSTE.x + 80, y: 760 }} k={k(t, W('F13', 'contrabando'), 0.5)} />
  </g>
);
const P15: React.FC<P> = ({ t }) => (
  <g>
    <Aduana t={t} kAduana={k(t, W('F14', 'impuestos'), 0.5)} kFardo={tramo(t, W('F14', 'sin'), 1.6, 'natural')} kPalabra={0} />
    <Obj fig={CORONITA} x={POSTE.x} y={POSTE.y0 - 40} s={1.3} />
    <Rotulo3 id="p15-ad" texto="aduana · impuesto del rey" x={250} y={920} ancla={{ x: 820, y: TRANCA.y - 22 }} k={k(t, W('F14', 'impuestos'), 0.6)} />
  </g>
);
const P16: React.FC<P> = ({ t }) => (
  <g>
    <Aduana t={t} kAduana={1} kFardo={1} kPalabra={k(t, W('F15', 'contra'), 0.5)} />
    <Obj fig={CORONITA} x={POSTE.x} y={POSTE.y0 - 40} s={1.3} />
    <Rotulo3 id="p16-ord" texto="bando · orden del rey" x={500} y={700} ancla={{ x: POSTE.x + 90, y: 900 }} k={k(t, W('F15', 'orden'), 0.5)} />
  </g>
);

/* ═══════════════ P17 · F16 «comerciar con barcos extranjeros estaba prohibido, aunque fueran de un país aliado, como Francia» ═══════════════ */
const P17: React.FC<P> = ({ t }) => {
  const v = tramo(t, W('F16', 'barcos'), 1.8, 'pesado');
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
      <rect x={0} y={1180} width={W_} height={H_ - 1180} fill={FONDO3.cerroLejos} />
      <path d="M0 1180H1080" stroke={TINTA.tinta} strokeWidth={4} />
      <g opacity={k(t, W('F16', 'barcos'))}><NaveFrancesa x={-200 + 760 * v} y={1240} s={1.25} rot={Math.sin(t * 2) * 1.2} espejo /></g>
      <Sello x={560} y={600} texto="prohibido" k={k(t, W('F16', 'prohibido'), 0.35)} tam={76} />
      <Rotulo3 id="p17-fr" texto="Francia" linea2="aliada de España" x={96} y={260} k={k(t, W('F16', 'francia'), 0.5)} k2={k(t, W('F16', 'aliado'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P18 · F17 «se hizo socio de grandes comerciantes venidos de España» ═══════════════ */
const C18 = { x: 760, y: 900, s: 1.3, mira: -1 as const };
const SOCIOS = [{ x: 260, s: 1.15 }, { x: 470, s: 1.1 }];
const P18: React.FC<P> = ({ t }) => {
  const a = armar('virrey', rigDe2('virrey', 'reparte'), {}, C18);
  const ks = k(t, W('F17', 'socio'), 0.5);
  return (
    <g>
      <Muro piso={1500} />
      {SOCIOS.map((q, i) => {
        const c = { x: q.x, y: 920, s: q.s };
        const f = armar('comerciante', rigDe2('comerciante', i === 0 ? 'quieto' : 'paga'), {}, c);
        return <Plana key={i} id={`p18-s${i}`} fig={f.fig} c={c} k={Math.min(1, ks * 1.4 - i * 0.3)} />;
      })}
      <Plana id="p18-v" fig={a.fig} c={C18} />
      <Rotulo3 id="p18-mar" texto="el marqués" x={640} y={480} ancla={{ x: a.anclas.cabeza.x, y: a.anclas.cabeza.y - 140 }} k={k(t, W('F17', 'marqués'), 0.5)} />
      <Rotulo3 id="p18-soc" texto="socios" linea2="comerciantes venidos de España" x={96} y={260} ancla={{ x: 360, y: 1420 }} k={ks} k2={k(t, W('F17', 'españa'), 0.6)} />
    </g>
  );
};

/* ═══════════════ P19 · F18 la costa: barcos franceses que llegan a Pisco, al sur de Lima ═══════════════ */
const P19: React.FC<P> = ({ t }) => {
  // con recorte: sin él, la costa 1:10 m a 470 px/grado es un trazado de miles de km y Chrome no termina de pintarlo en el render
  // (cuadros en mosaico de 380 px, medido en la 1.ª pasada; leccion_sh10 L11)
  const p = useMemo(() => proyeccion(470, [-76.62, -12.9], [670, 860], true), []);
  const geo = useMemo(() => geoCostaPeru(p), [p]);
  const lima = en(p, LUGAR.lima);
  const pisco = en(p, LUGAR.pisco);
  const v = tramo(t, W('F18', 'barcos'), W('F18', 'pisco') - W('F18', 'barcos') + 0.4, 'pesado');
  const naves = [{ dx: -250, dy: -40, s: 0.5 }, { dx: -470, dy: -170, s: 0.46 }, { dx: -450, dy: 50, s: 0.46 }];
  return (
    <g>
      <FondoMapaCorr geo={geo as never} id="p19" escala={1.1} />
      {naves.map((n, i) => (
        <g key={i} opacity={k(t, W('F18', 'barcos') + i * 0.2)}>
          <NaveFrancesa x={pisco.x + n.dx - 260 * (1 - v)} y={pisco.y + n.dy} s={n.s} espejo />
        </g>
      ))}
      <Lugar p={lima} />
      <g opacity={k(t, W('F18', 'pisco'))}><Lugar p={pisco} /></g>
      <Rotulo3 id="p19-lima" texto="Lima" x={96} y={300} ancla={{ x: lima.x - 20, y: lima.y }} k={1} />
      <Rotulo3 id="p19-pis" texto="Pisco" linea2="puerto al sur de Lima" x={250} y={1390} ancla={{ x: pisco.x + 10, y: pisco.y + 26 }} k={k(t, W('F18', 'pisco'), 0.5)}
        k2={k(t, W('F18', 'sur'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P20 · F19 «Y las autoridades del lugar eran cómplices» ═══════════════ */
const C20 = { x: 620, y: 880, s: 1.4, mira: -1 as const };
const P20: React.FC<P> = ({ t }) => {
  const a = armar('funcionario', rigDe2('funcionario', 'quieto'), {}, C20);
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
      <rect x={0} y={1240} width={W_} height={H_ - 1240} fill={FONDO3.cerroLejos} />
      <path d="M0 1240H1080" stroke={TINTA.tinta} strokeWidth={4} />
      <NaveFrancesa x={150} y={1290} s={0.8} espejo />
      {/* los fardos que bajan a tierra, a la vista de la autoridad */}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${320 + i * 130} ${1500 - (i % 2) * 20})`}><Fardo w={120} h={90} /></g>)}
      <Plana id="p20-a" fig={a.fig} c={C20} k={k(t, F('F19'), 0.5)} />
      <Rotulo3 id="p20-r" texto="autoridades de Pisco" linea2="cómplices" x={96} y={260} ancla={{ x: a.anclas.cabeza.x, y: a.anclas.cabeza.y - 140 }}
        k={k(t, W('F19', 'autoridades'), 0.5)} k2={k(t, W('F19', 'cómplices'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P21–P25 · F20–F25 · la carga en cuartos, quién gana, el cuarto del virrey, la cuenta, el asesor (tablero que acumula) ═══════════════ */
const CARGA = { x: 96, y: 480, lado: 190, sep: 14 };
const celdas = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => ({ x: CARGA.x + i * (CARGA.lado + CARGA.sep), y: CARGA.y + j * (CARGA.lado + CARGA.sep) }));
const C23 = { x: 880, y: 860, s: 1.1, mira: -1 as const };
const Carga: React.FC<{ t: number; llega: number[]; sale?: number; suyo?: Pt }> = ({ llega, sale = 0, suyo }) => {
  const { lado } = CARGA;
  return (
    <g>
      {celdas.map((c, i) => {
        const kk = Math.max(0, Math.min(1, llega[i]));
        if (kk <= 0.002) return null;
        const esElCuarto = i === 3 && sale > 0.002 && suyo;
        const x = esElCuarto ? c.x + (suyo.x - c.x) * sale : c.x;
        const y = (esElCuarto ? c.y + (suyo.y - c.y) * sale : c.y) - (1 - kk) * 220;
        return (
          <g key={i} opacity={kk}>
            {i === 3 && sale > 0.002 ? <rect x={c.x} y={c.y} width={lado} height={lado} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="10 10" /> : null}
            <g transform={`translate(${x + lado / 2} ${y + lado})`}>
              {i === 3 && sale > 0.5 ? (
                <g>
                  <path d={`M${-lado / 2} 0V${-lado}H${lado / 2}V0Z`} fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
                  <text x={0} y={-lado / 2 - 6} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.luz}>1 de</text>
                  <text x={0} y={-lado / 2 + 44} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.luz}>cada 4</text>
                </g>
              ) : <Fardo w={lado} h={lado} />}
            </g>
          </g>
        );
      })}
    </g>
  );
};
const Naves3: React.FC = () => (
  <g>
    <rect x={-20} y={300} width={W_ + 40} height={70} fill={FONDO3.cerroLejos} />
    {[0, 1, 2].map((i) => <NaveFrancesa key={i} x={240 + i * 300} y={320} s={0.42} espejo />)}
  </g>
);
const P21: React.FC<P> = ({ t }) => {
  const a = W('F20', 'tres'), b = W('F20', 'ilegal', 1, 'fin');
  const llega = celdas.map((_, i) => tramo(t, a + ((b - a) * i) / 4, 0.45, 'tenso'));
  return (
    <g>
      <Muro piso={1500} />
      <g opacity={k(t, W('F20', 'barcos'))}><Naves3 /></g>
      <Carga t={t} llega={llega} />
      <Rotulo3 id="p21-3m" texto="≈ 3 000 000 pesos" x={96} y={1000} ancla={{ x: CARGA.x + CARGA.lado, y: CARGA.y + 2 * CARGA.lado + CARGA.sep }} k={k(t, W('F20', 'millones'), 0.6)} />
    </g>
  );
};
/** el tablero de quién gana: una fila por actor, en el tercio de abajo */
const Fila: React.FC<{ y: number; quien: string; que: string; k: number; color?: string }> = ({ y, quien, que, k: kk, color = TINTA.tinta }) => (kk <= 0.002 ? null : (
  <g opacity={kk}>
    <text x={96} y={y} fontFamily={fuente.maquina} fontSize={42} fill={TINTA.tinta}>{quien}</text>
    <path d={`M330 ${y - 14}H380`} stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" />
    <path d={`M384 ${y - 14}l-16 -11v22z`} fill={TINTA.tinta} />
    <text x={400} y={y} fontFamily={fuente.maquina} fontSize={42} fill={color}>{que}</text>
  </g>
));
const P22: React.FC<P> = ({ t }) => (
  <g>
    <Muro piso={1500} />
    <Naves3 />
    <Carga t={t} llega={[1, 1, 1, 1]} />
    <Fila y={1120} quien="franceses" que="la plata" k={k(t, W('F21', 'plata'), 0.4)} />
    <Fila y={1220} quien="socios" que="la mercadería" k={k(t, W('F21', 'mercadería'), 0.4)} />
    {/* el rey pierde: solo en pantalla (la voz ya lo dijo en F14; regla 19) */}
    <Fila y={1320} quien="el rey" que="0 de impuesto" k={k(t, Ffin('F21') + 0.15, 0.4)} color={ROJO_APAGADO} />
  </g>
);
const P23: React.FC<P> = ({ t }) => {
  const a = armar('virrey', rigDe2('virrey', 'cobra'), {}, C23);
  const palma = a.anclas.palmaD;
  const suyo = { x: palma.x - CARGA.lado / 2 - 20, y: palma.y - CARGA.lado - 10 };
  const ks = tramo(t, W('F23', 'uno'), 0.9, 'pesado');
  const hueco = celdas[3];
  return (
    <g>
      <Muro piso={1500} />
      <Naves3 />
      <Carga t={t} llega={[1, 1, 1, 1]} sale={ks} suyo={suyo} />
      {ks > 0.05 ? <Cinta d={`M${hueco.x + CARGA.lado / 2} ${hueco.y + CARGA.lado / 2 - 20}Q${(hueco.x + CARGA.lado + suyo.x) / 2} ${hueco.y - 90} ${suyo.x - 6} ${suyo.y + CARGA.lado / 2 - 30}`} k={ks} ancho={18} /> : null}
      <Plana id="p23-v" fig={a.fig} c={C23} k={k(t, W('F22', 'virrey') - 0.15, 0.5)} />
      <Fila y={1120} quien="franceses" que="la plata" k={1} />
      <Fila y={1220} quien="socios" que="la mercadería" k={1} />
      <Fila y={1320} quien="el rey" que="0 de impuesto" k={1} color={ROJO_APAGADO} />
      <Fila y={1420} quien="el virrey" que="1 de cada 4" k={k(t, W('F23', 'uno'), 0.5)} />
    </g>
  );
};
const virreyConCuarto = () => {
  const a = armar('virrey', rigDe2('virrey', 'cobra'), {}, C23);
  const palma = a.anclas.palmaD;
  return { a, suyo: { x: palma.x - CARGA.lado / 2 - 20, y: palma.y - CARGA.lado - 10 } };
};
const P24: React.FC<P> = ({ t }) => {
  const { a, suyo } = virreyConCuarto();
  return (
    <g>
      <Muro piso={1500} />
      <Naves3 />
      <Carga t={t} llega={[1, 1, 1, 1]} sale={1} suyo={suyo} />
      <Plana id="p24-v" fig={a.fig} c={C23} />
      <g transform="translate(96 1140) rotate(-3) scale(0.86)">
        <g opacity={k(t, W('F24', 'setecientos'))}><Tag w={610} h={124} texto="≈ 750 000 pesos*" tam={64} ojal={FONDO3.palacio} escribe={k(t, W('F24', 'setecientos'), 1)} /></g>
        <Conversion k={k(t, W('F24', 'pesos'), 0.5)} fila={0} texto="≈ S/ 93 millones*" />
      </g>
      <NotaPlata k={k(t, W('F24', 'pesos') + 0.4, 0.5)} y={1460} />
    </g>
  );
};
const C25a = { x: 380, y: 900, s: 1.35 };
const C25v = { x: 860, y: 860, s: 1.05, mira: -1 as const };
const P25: React.FC<P> = ({ t }) => {
  const ase = armar('funcionario', rigDe2('funcionario', 'quieto'), {}, C25a);
  const v = armar('virrey', rigDe2('virrey', 'quieto'), {}, C25v);
  const ka = k(t, W('F25', 'asesor') - 0.1, 0.5);
  const fardo = { x: ase.anclas.palmaD?.x ?? 460, y: (ase.anclas.palmaD?.y ?? 1100) + 40 };
  return (
    <g>
      <Muro piso={1500} />
      <Plana id="p25-v" fig={v.fig} c={C25v} apagado={ka > 0.5} />
      <Plana id="p25-a" fig={ase.fig} c={C25a} k={ka} />
      <g opacity={ka}><g transform={`translate(${fardo.x} ${fardo.y})`}><Fardo w={150} h={110} /></g></g>
      {/* «a su nombre»: el hilo del fardo al virrey */}
      <Trazo id="p25-hilo" d={`M${fardo.x + 40} ${fardo.y - 80}C${fardo.x + 200} ${fardo.y - 400} ${v.anclas.cabeza.x - 60} ${v.anclas.cabeza.y + 200} ${v.anclas.cabeza.x - 40} ${v.anclas.cabeza.y + 60}`}
        k={tramo(t, W('F25', 'nombre'), 0.9, 'natural')} />
      <Rotulo3 id="p25-no" texto="no cobraba en persona" x={96} y={260} k={k(t, W('F25', 'persona'), 0.5)} />
      <Rotulo3 id="p25-mar" texto="Antonio Marí Ginovés" linea2="su asesor" x={96} y={400} ancla={{ x: ase.anclas.cabeza.x, y: ase.anclas.cabeza.y - 140 }} k={ka} />
    </g>
  );
};

/* ═══════════════ P26–P27 · F26–F27 · los comerciantes de Lima que estaban en contra, y su palabra: «corrupto» ═══════════════ */
const GRUPO = [{ x: 240, s: 1.05 }, { x: 440, s: 1.12 }, { x: 650, s: 1.0 }];
const Grupo: React.FC<{ t: number; kk: number }> = ({ kk }) => (
  <g>
    {GRUPO.map((q, i) => {
      const c = { x: q.x, y: 930, s: q.s, mira: (i === 2 ? -1 : 1) as 1 | -1 };
      const f = armar('comerciante', rigDe2('comerciante', 'espera'), {}, c);
      return <Plana key={i} id={`p26-g${i}`} fig={f.fig} c={c} k={Math.min(1, kk * 1.5 - i * 0.25)} />;
    })}
  </g>
);
const P26: React.FC<P> = ({ t }) => (
  <g>
    <Muro piso={1500} />
    <Grupo t={t} kk={k(t, W('F26', 'comerciantes'), 0.7)} />
    {/* «ese negocio», aparte y del otro lado de una raya: la carga de contrabando en la que ellos no estaban */}
    <g opacity={k(t, W('F26', 'negocio'), 0.5)}>
      <path d="M800 520V1480" stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="14 12" />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${880 + (i % 2) * 100} ${1000 + Math.floor(i / 2) * 100})`}><Fardo w={90} h={90} /></g>)}
    </g>
    <Rotulo3 id="p26-r" texto="comerciantes de Lima" linea2="en contra del contrabando" x={96} y={260} ancla={{ x: 440, y: 560 }} k={k(t, W('F26', 'lima'), 0.5)}
      k2={k(t, W('F27', 'contra'), 0.5)} />
  </g>
);
const P27: React.FC<P> = ({ t }) => {
  const kc = k(t, W('F27', 'dañino'), 0.5);
  return (
    <g>
      <Muro piso={1500} />
      <Grupo t={t} kk={1} />
      <Rotulo3 id="p27-r" texto="comerciantes de Lima" linea2="en contra del contrabando" x={96} y={260} ancla={{ x: 440, y: 560 }} k={1} />
      {/* la carta de la denuncia, grande, con la palabra de ellos */}
      <g opacity={kc} transform={`translate(${560 + 20 * (1 - kc)} 1180) rotate(-5)`}>
        <rect x={-300} y={-150} width={600} height={300} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
        <path d="M-260 -100H200M-260 -60H240M-260 70H120" stroke={TINTA.medio} strokeWidth={4} />
        <circle cx={240} cy={100} r={22} fill={ROJO_APAGADO} stroke={TINTA.tinta} strokeWidth={4} />
        <Maquina x={0} y={30} texto="«corrupto»" k={k(t, W('F27', 'corrupto'), 0.6)} tam={86} ancla="middle" />
      </g>
    </g>
  );
};

/* ═══════════════ P28 · F28 la denuncia viaja de Lima al Consejo de Indias, en Madrid (contesta la promesa de P04) ═══════════════ */
const P28: React.FC<P> = ({ t }) => {
  const { geo, lima, mad, via } = useAtlantico();
  const a = W('F28', 'denunció'), b = W('F28', 'indias', 1, 'fin');
  const kv = tramo(t, a, b - a, 'solemne');
  // la carta viaja por el trazo: una curva cuadrática aproximada entre Lima y Madrid basta para el animatic
  const cx = lima.x + (mad.x - lima.x) * kv - 120 * Math.sin(Math.PI * kv);
  const cy = lima.y + (mad.y - lima.y) * kv - 200 * Math.sin(Math.PI * kv);
  return (
    <g>
      <FondoMapaCorr geo={geo as never} id="p28" />
      <Trazo id="p28-via" d={via} k={1} />
      <Lugar p={lima} />
      <Lugar p={mad} />
      <g opacity={k(t, W('F28', 'consejo'))}><Obj fig={CORONITA} x={mad.x} y={mad.y - 40} s={1.1} /></g>
      <Carta x={cx} y={cy} rot={-14} s={1.3} />
      <Rotulo3 id="p28-con" texto="Consejo de Indias" linea2="Madrid · vigilaba las colonias" x={300} y={260} ancla={{ x: mad.x, y: mad.y - 100 }} k={k(t, W('F28', 'consejo'), 0.5)}
        k2={k(t, W('F28', 'vigilaba'), 0.5)} />
      <Rotulo3 id="p28-lima" texto="Lima" x={300} y={1360} ancla={{ x: lima.x + 20, y: lima.y + 10 }} k={1} />
    </g>
  );
};

/* ═══════════════ P29 · F29–F30 la espera: el marqués junto a su sitial; la luz baja mientras la música se retira ═══════════════ */
const S29 = { x: 720, y: 1430, s: 1.6 };
const C29 = { x: 300, y: 900, s: 1.4 };
const P29: React.FC<P> = ({ t }) => {
  const a = armar('virrey', rigDe2('virrey', 'quieto'), {}, C29);
  // empuje lento de la cámara (motivo: la espera de F29) y la luz que baja con «virrey»
  const z = 1 + 0.06 * tramo(t, F('F29'), Ffin('F29') - F('F29') + 0.6, 'solemne');
  const sombra = 0.28 * k(t, W('F29', 'virrey'), 1.0);
  return (
    <g>
      <g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}>
        <FondoSalon cx={S29.x} piso={S29.y} e={1.1} />
        <Obj fig={SITIAL_ON} x={S29.x} y={S29.y} s={S29.s} />
        <Plana id="p29-v" fig={a.fig} c={C29} />
      </g>
      <rect x={0} y={0} width={W_} height={H_} fill={TINTA.tinta} opacity={sombra} />
      <Rotulo3 id="p29-1709" texto="1709" x={96} y={260} k={k(t, W('F30', 'nueve'), 0.5)} />
    </g>
  );
};

/* ═══════════════ P30 · F30 EL GOLPE «lo separaron del cargo» · el sitial vacío, quieto en el silencio ═══════════════ */
const S30 = { x: 700, y: 1430, s: 1.9 };
const P30: React.FC<P> = ({ t }) => (
  <g>
    <FondoSalon cx={S30.x} piso={S30.y} e={1.2} />
    <ellipse cx={S30.x + 30} cy={S30.y + 8} rx={300} ry={34} fill={FONDO3.lineaMedia} opacity={0.35} />
    <Obj fig={SITIAL_OFF} x={S30.x} y={S30.y} s={S30.s} />
    <Rotulo3 id="p30-1709" texto="1709" linea2="separado del cargo" x={96} y={260} k={1} k2={k(t, W('F30', 'separaron'), 0.5)} />
  </g>
);

/* ═══════════════ P31 · F31–F33 «¿Era corrupto?» · el cuadro 1.1 de Quiroz (p. 124), columna I ═══════════════ */
const BARRAS = [0.1, 0.2, 0.1, 0.4, 0.1, 0.3, 0.1, 0.3];
const SUYA = 3;
const G = { x0: 216, base: 1260, ancho: 66, paso: 94, alto: 1800 };
const P31: React.FC<P> = ({ t }) => {
  const b0 = W('F32', 'ocho');
  const ks = k(t, W('F32', 'él'), 0.4);
  const kcor = k(t, W('F32', 'altas'), 0.4);
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
      {[0.1, 0.2, 0.3, 0.4].map((v) => (
        <g key={v} opacity={k(t, b0)}>
          <line x1={G.x0 - 30} x2={G.x0 + 8 * G.paso - 10} y1={G.base - v * G.alto} y2={G.base - v * G.alto} stroke={FONDO3.lineaLejos} strokeWidth={3} strokeDasharray="8 10" />
          <text x={G.x0 - 42} y={G.base - v * G.alto + 14} textAnchor="end" fontFamily={fuente.maquina} fontSize={36} fill={TINTA.sombra}>{v.toFixed(1).replace('.', ',')}</text>
        </g>
      ))}
      {BARRAS.map((v, i) => {
        const kb = tramo(t, b0 + i * 0.22, 0.5, 'pesado');
        if (kb <= 0.002) return null;
        const x = G.x0 + i * G.paso;
        const h = v * G.alto * kb;
        const suya = i === SUYA && ks > 0.5;
        return (
          <g key={i}>
            <rect x={x} y={G.base - h} width={G.ancho} height={h} fill={suya ? TINTA.tinta : TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
            {suya && kcor > 0.5 ? <Obj fig={CORONITA} x={x + G.ancho / 2} y={G.base - h - 18} s={1} /> : null}
          </g>
        );
      })}
      <line x1={G.x0 - 30} x2={G.x0 + 8 * G.paso - 10} y1={G.base} y2={G.base} stroke={TINTA.tinta} strokeWidth={6} />
      <Maquina x={96} y={G.base + 80} texto="8 virreyes · millones de pesos al año" k={k(t, b0, 0.8)} tam={36} />
      <Rotulo3 id="p31-suya" texto="≈ 400 000 pesos al año*" linea2="≈ S/ 50 millones al año*" x={96} y={260}
        ancla={{ x: G.x0 + SUYA * G.paso + G.ancho / 2, y: G.base - 0.4 * G.alto - 110 }} k={k(t, W('F33', 'cuatrocientos'), 0.6)} k2={k(t, W('F33', 'año'), 0.5)} />
      <Maquina x={96} y={G.base + 136} texto="*Quiroz, «de modo conservador», pp. 122–124" k={k(t, W('F33', 'bajo'), 0.8)} tam={30} color={TINTA.sombra} />
    </g>
  );
};

/* ═══════════════ P32 · F34–F35 los dos «premios»: el del rey (la cédula de 1702) y el que él se cobró (el cuarto) ═══════════════ */
const P32: React.FC<P> = ({ t }) => {
  const kc = k(t, W('F35', 'cargo'), 0.5);
  const ko = k(t, W('F35', 'otro'), 0.5);
  const l = CARGA.lado;
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
      <Rotulo3 id="p32-pr" texto="«premio»" linea2="Quiroz, p. 122" x={330} y={260} k={k(t, W('F34', 'premio'), 0.5)} />
      <g opacity={kc} transform="translate(300 1180) rotate(-6) scale(1.05)"><Cedula /></g>
      <Maquina x={300} y={1360} texto="1702 · del rey" k={kc} tam={44} ancla="middle" />
      <g opacity={ko} transform={`translate(${780} ${1180})`}>
        <path d={`M${-l / 2} 0V${-l}H${l / 2}V0Z`} fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
        <text x={0} y={-l / 2 - 6} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.luz}>1 de</text>
        <text x={0} y={-l / 2 + 44} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.luz}>cada 4</text>
      </g>
      <Maquina x={780} y={1260} texto="el que se cobró" k={ko} tam={44} ancla="middle" />
    </g>
  );
};

/* ═══════════════ P33–P34, P38 · el ACTA del marqués (gramática del expediente): se llena renglón a renglón y termina sellada ═══════════════ */
const ACTA = { x: 110, y: 300, w: 860, h: 1160 };
const Acta: React.FC<{ t: number; renglones: { texto: string; k: number }[] }> = ({ renglones }) => (
  <g>
    <Hoja x={ACTA.x} y={ACTA.y} w={ACTA.w} h={ACTA.h} />
    <text x={ACTA.x + 50} y={ACTA.y + 90} fontFamily={fuente.maquina} fontSize={52} fill={TINTA.tinta}>ACTA</text>
    <text x={ACTA.x + 50} y={ACTA.y + 160} fontFamily={fuente.maquina} fontSize={40} fill={TINTA.tinta}>el marqués de Castelldosrius</text>
    <text x={ACTA.x + 50} y={ACTA.y + 210} fontFamily={fuente.maquina} fontSize={32} fill={TINTA.sombra}>Manuel de Oms de Santapau · virrey 1707–1710</text>
    <path d={`M${ACTA.x + 50} ${ACTA.y + 250}H${ACTA.x + ACTA.w - 50}`} stroke={TINTA.tinta} strokeWidth={3} />
    {renglones.map((r, i) => {
      const lineas = r.texto.split('\n');
      return lineas.map((l, j) => <Maquina key={`${i}-${j}`} x={ACTA.x + 50} y={ACTA.y + 340 + i * 150 + j * 52} texto={l} k={r.k * lineas.length - j} tam={42} />);
    })}
  </g>
);
const R1 = '1709 · separado del cargo';
const R2 = 'castigo: …';
const R3 = '1710 · murió en Lima,\nesperando su apelación';
const R4 = '1717 · juicio de residencia:\nsus herederos';
const P33: React.FC<P> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
    <Acta t={t} renglones={[{ texto: R1, k: k(t, W('F36', 'perder'), 0.6) }, { texto: R2, k: k(t, W('F36', 'castigo'), 0.5) }]} />
  </g>
);
const P34: React.FC<P> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
    <Acta t={t} renglones={[{ texto: R1, k: 1 }, { texto: R2, k: 1 }, { texto: R3, k: k(t, W('F37', 'murió'), 1.2) }]} />
    {/* «apeló»: la apelación, sellada, que no tuvo respuesta */}
    <g opacity={k(t, W('F37', 'apeló'))}><Carta x={780} y={1300} rot={8} s={1.6} /></g>
    <Maquina x={780} y={1440} texto="apelación" k={k(t, W('F37', 'apeló'), 0.6)} tam={38} ancla="middle" />
    {/* «esperaba la respuesta»: el camino de vuelta, punteado y vacío */}
    <Trazo id="p34-vuelta" d="M860 1240C940 1100 960 960 900 860" k={tramo(t, W('F37', 'respuesta'), 0.9, 'natural')} />
    <Maquina x={900} y={830} texto="?" k={k(t, W('F37', 'respuesta') + 0.6, 0.3)} tam={70} ancla="middle" />
  </g>
);

/* ═══════════════ P35–P37 · F38–F40 · el juicio de residencia, cómo terminaban, los herederos ═══════════════ */
const S35 = { x: 540, piso: 1430 };
const Mesa: React.FC = () => (
  <g>
    <rect x={180} y={1240} width={720} height={40} fill={TINTA.tinta} />
    <rect x={220} y={1280} width={30} height={150} fill={TINTA.tinta} />
    <rect x={830} y={1280} width={30} height={150} fill={TINTA.tinta} />
  </g>
);
const P35: React.FC<P> = ({ t }) => {
  const ka = k(t, W('F38', 'revisar'), 0.4);
  return (
    <g>
      <FondoSalon cx={S35.x} piso={S35.piso} e={1} />
      <Mesa />
      <Obj fig={ka > 0.5 ? LIBRO_A : LIBRO_C} x={540} y={1240} s={1.4} />
      <Rotulo3 id="p35-j" texto="1717" linea2="juicio de residencia" x={96} y={260} k={k(t, W('F38', 'diecisiete'), 0.5)} k2={k(t, W('F38', 'residencia'), 0.5)} />
      <Rotulo3 id="p35-q" texto="revisar y castigar abusos" x={300} y={760} ancla={{ x: 560, y: 1000 }} k={k(t, W('F38', 'castigar'), 0.5)} />
    </g>
  );
};
const P36: React.FC<P> = ({ t }) => {
  const sellos = ['absuelto', 'reprendido', 'absuelto', 'absuelto', 'reprendido'];
  const a = W('F39', 'absolución'), b = W('F39', 'regaño', 1, 'fin');
  return (
    <g>
      <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
      {sellos.map((s, i) => {
        const y = 420 + i * 220;
        return (
          <g key={i} opacity={k(t, F('F39') + i * 0.25)}>
            <Hoja x={160} y={y} w={760} h={180} />
            <path d={`M200 ${y + 50}H520M200 ${y + 90}H470M200 ${y + 130}H500`} stroke={TINTA.medio} strokeWidth={4} />
            <Sello x={730} y={y + 110} texto={s} k={tramo(t, a + ((b - a) * i) / sellos.length, 0.35, 'tenso')} tam={44} color={TINTA.sombra} rot={-6 + i * 3} />
          </g>
        );
      })}
      <Maquina x={96} y={300} texto="la mayoría de las veces · Quiroz, p. 69" k={k(t, W('F39', 'mayoría'), 0.8)} tam={36} color={TINTA.sombra} />
    </g>
  );
};
const HEREDEROS = [{ x: 260, s: 1.0 }, { x: 470, s: 1.08 }, { x: 680, s: 0.96 }];
const P37: React.FC<P> = ({ t }) => {
  const kh = k(t, W('F40', 'herederos') - 0.15, 0.6);
  return (
    <g>
      <FondoSalon cx={S35.x} piso={S35.piso} e={1} />
      {/* el sitial apagado, al fondo: él ya no está */}
      <g opacity={k(t, F('F40'), 0.6)}><Obj fig={SITIAL_OFF} x={900} y={1430} s={0.9} /></g>
      {HEREDEROS.map((q, i) => {
        const c = { x: q.x, y: 930, s: q.s };
        const f = armar('comerciante', rigDe2('comerciante', 'quieto'), {}, c);
        return <Plana key={i} id={`p37-h${i}`} fig={f.fig} c={c} k={Math.min(1, kh * 1.5 - i * 0.25)} />;
      })}
      <Rotulo3 id="p37-h" texto="sus herederos" x={96} y={260} ancla={{ x: 470, y: 560 }} k={kh} />
    </g>
  );
};

/* ═══════════════ P38 · F41 el cierre: el acta sellada «sin pena seria», quieta (regla 23) ═══════════════ */
const P38: React.FC<P> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={W_} height={H_} fill={FONDO3.palacio} />
    <Acta t={t} renglones={[{ texto: R1, k: 1 }, { texto: R2, k: 1 }, { texto: R3, k: 1 }, { texto: R4, k: k(t, F('F41'), 0.8) }]} />
    <Sello x={560} y={1330} texto="sin pena seria" k={k(t, W('F41', 'serio'), 0.3)} tam={72} rot={-7} />
  </g>
);

/* ───────────────────────── la lista de planos, con su entrada (segundo global, anclado a la voz) ───────────────────────── */
export type Plano = { id: string; desde: number; C: React.FC<P>; frases: string };
export const PLANOS10: Plano[] = [
  { id: 'P01', desde: 0, C: P01, frases: 'F01' },
  { id: 'P02', desde: F('F02'), C: P02, frases: 'F02' },
  { id: 'P03', desde: W('F02', 'marqués') - 0.25, C: P03, frases: 'F02' },
  { id: 'P04', desde: F('F03'), C: P04, frases: 'F03' },
  { id: 'P05', desde: F('F04'), C: P05, frases: 'F04' },
  { id: 'P06', desde: F('F05'), C: P06, frases: 'F05' },
  { id: 'P07', desde: F('F06'), C: P07, frases: 'F06' },
  { id: 'P08', desde: F('F07'), C: P08, frases: 'F07' },
  { id: 'P09', desde: F('F08'), C: P09, frases: 'F08' },
  { id: 'P10', desde: F('F09'), C: P10, frases: 'F09' },
  { id: 'P11', desde: F('F10'), C: P11, frases: 'F10' },
  { id: 'P12', desde: F('F11'), C: P12, frases: 'F11' },
  { id: 'P13', desde: F('F12'), C: P13, frases: 'F12' },
  { id: 'P14', desde: F('F13'), C: P14, frases: 'F13' },
  { id: 'P15', desde: F('F14'), C: P15, frases: 'F14' },
  { id: 'P16', desde: F('F15'), C: P16, frases: 'F15' },
  { id: 'P17', desde: F('F16'), C: P17, frases: 'F16' },
  { id: 'P18', desde: F('F17'), C: P18, frases: 'F17' },
  { id: 'P19', desde: F('F18'), C: P19, frases: 'F18' },
  { id: 'P20', desde: F('F19'), C: P20, frases: 'F19' },
  { id: 'P21', desde: F('F20'), C: P21, frases: 'F20' },
  { id: 'P22', desde: F('F21'), C: P22, frases: 'F21' },
  { id: 'P23', desde: F('F22'), C: P23, frases: 'F22–F23' },
  { id: 'P24', desde: F('F24'), C: P24, frases: 'F24' },
  { id: 'P25', desde: F('F25'), C: P25, frases: 'F25' },
  { id: 'P26', desde: F('F26'), C: P26, frases: 'F26' },
  { id: 'P27', desde: W('F27', 'lo'), C: P27, frases: 'F27' },
  { id: 'P28', desde: F('F28'), C: P28, frases: 'F28' },
  { id: 'P29', desde: F('F29'), C: P29, frases: 'F29–F30' },
  { id: 'P30', desde: W('F30', 'separaron'), C: P30, frases: 'F30 (golpe) + silencio' },
  { id: 'P31', desde: F('F31'), C: P31, frases: 'F31–F33' },
  { id: 'P32', desde: F('F34'), C: P32, frases: 'F34–F35' },
  { id: 'P33', desde: F('F36'), C: P33, frases: 'F36' },
  { id: 'P34', desde: F('F37'), C: P34, frases: 'F37' },
  { id: 'P35', desde: F('F38'), C: P35, frases: 'F38' },
  { id: 'P36', desde: F('F39'), C: P36, frases: 'F39' },
  { id: 'P37', desde: F('F40'), C: P37, frases: 'F40' },
  { id: 'P38', desde: F('F41'), C: P38, frases: 'F41 + cola' },
];
