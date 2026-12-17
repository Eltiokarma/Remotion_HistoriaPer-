/**
 * sh01 · los planos del animatic, uno por fila de `videos/shorts/ep1/sh01/planos.md` (A1–E7). Todo en segundos ESTIMADOS
 * (`tiempos.ts` los lleva a la voz real). Cada plano recibe `t` (segundo estimado del short) y dibuja sobre 1080 × 1920.
 * Corte duro entre planos (regla de sh03 v3e: planos cercanos con cortes duros).
 */
import { tramo, mix, clamp, arqueo, impacto } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { Colocada } from '../sh03v3/personajes2/Personaje2';
import { sitial2 } from '../sh03v3/personajes2/objetos2';
import {
  Barra, Columna, Corona, Ficha, Figura, Fondo, Frasco, H, LibroCuentas, Mesa, MERCURIO, Moneda, OCRE, PLATA, ReglaTinta, Rotulo, Silueta,
  Subraya, Texto, W,
} from './comun';
import { MapaAmerica, MapaVirreinato1758 } from './Mapa1758';

type P = React.FC<{ t: number }>;
export type Plano = { id: string; desde: number; C: P };

const FICHA_VEGA = ['Pablo de la Vega y Bárcena', 'gobernador interino', '1755-1758'];
const FICHA_ULLOA = ['Antonio de Ulloa', 'marino del rey', 'gobernador desde nov. 1758'];

/* ───────── piezas de este short ───────── */

/** El cerro de la mina con la boca del socavón (sin pueblo: regla 21). */
const Cerro: React.FC<{ oscura?: number; sello?: number; s?: number; x?: number; y?: number }> = ({ oscura = 1, sello = 0, s = 1, x = 540, y = 1250 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-700 420L-380 -260L-200 -120L40 -520L330 -160L470 -280L760 420Z" fill="#A88E6A" stroke={TINTA.tinta} strokeWidth={6} />
    <path d="M-110 420V170A110 110 0 0 1 110 170V420Z" fill={TINTA.tinta} opacity={0.4 + 0.6 * oscura} stroke={TINTA.tinta} strokeWidth={6} />
    {sello > 0.002 ? <g transform={`translate(0 ${-30 - (1 - sello) * 260})`} opacity={clamp(sello * 3)}><Corona x={0} y={0} s={0.9} /></g> : null}
  </g>
);

/** Silla del gobernador (sitial del elenco): el CARGO, sin persona. */
const Silla: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 0.6 }) => <Colocada fig={sitial2(false)} x={x} y={y} s={s} />;

/** Trayectoria en arco de a → b con k. */
const enArco = (a: [number, number], b: [number, number], k: number, alto = 160): [number, number] =>
  [mix(a[0], b[0], k), mix(a[1], b[1], k) - arqueo(k, alto)];

/** Las siluetas de «las más altas autoridades»: sin cara, sin insignia de cargo (Quiroz no dice quiénes eran). */
const Autoridades: React.FC<{ y: number; luz: number; s?: number }> = ({ y, luz, s = 0.42 }) => (
  <g>
    {[200, 420, 660, 880].map((x, i) => (
      <Silueta key={i} tipo="virrey" x={x} y={y + (i % 2) * 20} s={s} mira={i < 2 ? 1 : -1} op={0.35 + 0.65 * luz} />
    ))}
  </g>
);

/** Rejilla de 150 trabajadores (10 × 15), por filas: k de 0 a 1. Siluetas claras: son personas, no puntos. */
const Grilla150: React.FC<{ x0: number; y0: number; k: number }> = ({ x0, y0, k }) => {
  const filas = Math.ceil(15 * clamp(k));
  const fig = (x: number, y: number, i: number) => (
    <g key={i} transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-26} r={11} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} />
      <path d="M-17 14Q-17 -12 0 -12Q17 -12 17 14Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
  const out: React.ReactNode[] = [];
  for (let f = 0; f < filas; f++) for (let c = 0; c < 10; c++) out.push(fig(x0 + c * 52, y0 + f * 62, f * 10 + c));
  return <g>{out}</g>;
};

/* ───────── A · ancla, escena y promesa ───────── */

const A1A3: P = ({ t }) => <MapaVirreinato1758 t={t} />;

const A4: P = ({ t }) => (
  <g>
    <Fondo />
    <Silueta tipo="castelfuerte" x={540} y={700} s={0.8} mira={1} marco />
    <Ficha t={t} desde={10.6} x={W / 2} y={1500} lineas={FICHA_ULLOA} />
  </g>
);

const A5: P = ({ t }) => {
  const xV = mix(420, 1320, tramo(t, 12.6, 3.4, 'natural'));
  return (
    <g>
      <Fondo />
      <Silueta tipo="funcionario" x={xV} y={760} s={0.95} mira={1} />
      <Mesa y={1300} abre={tramo(t, 14.6, 0.6, 'pesado')} />
      <Ficha t={t} desde={13.4} x={W / 2} y={160} lineas={FICHA_VEGA} />
    </g>
  );
};

const A6: P = ({ t }) => {
  const kM = tramo(t, 17.0, 0.7, 'natural');
  return (
    <g>
      <Fondo />
      <g transform="translate(-540 -1700) scale(2)">
        <Mesa y={1300} abre={1} />
      </g>
      {/* la pila de monedas, en sombra: no se ve cuántas */}
      <g opacity={0.9}>
        <Columna x={880} base={820} alto={420} k={1} r={60} />
        <rect x={780} y={300} width={220} height={600} fill={TINTA.tinta} opacity={0.82} />
      </g>
      {/* la mano de Ulloa, en tinta, entra desde abajo */}
      <g transform={`translate(${mix(300, 470, kM)} ${mix(1900, 1180, kM)})`} opacity={clamp(kM * 3)}>
        <path d="M-60 0Q-70 -120 -30 -170Q10 -200 40 -160Q70 -120 60 0Z" fill={TINTA.tinta} />
        <rect x={-70} y={0} width={140} height={700} fill={TINTA.tinta} />
      </g>
    </g>
  );
};

const A7: P = ({ t }) => {
  const kC = tramo(t, 18.8, 1.6, 'pesado');
  const kS = tramo(t, 20.4, 0.8, 'natural');
  return (
    <g transform={`translate(0 ${mix(0, 1100, kC)})`}>
      <rect x={0} y={-1100} width={W} height={1100} fill={TINTA.sombra} />
      <rect x={0} y={0} width={W} height={H} fill={OCRE} />
      <Mesa y={1300} abre={1} />
      <g transform="translate(0 -1100)" opacity={kS}>
        <Autoridades y={420} luz={0} s={0.5} />
      </g>
    </g>
  );
};

/* ───────── B · la mina, el rey y el gobernador ───────── */

const B1: P = ({ t }) => {
  const kG = tramo(t, 23.6, 0.6, 'tenso');
  return (
    <g>
      <Fondo color={TINTA.papel} />
      <Cerro oscura={tramo(t, 23.6, 0.6)} />
      {kG > 0.002 ? <ellipse cx={540} cy={1560} rx={30} ry={22} fill={MERCURIO} stroke={TINTA.tinta} strokeWidth={4} opacity={kG} /> : null}
      <Rotulo t={t} desde={22.6} x={W / 2} y={360} texto="mina de Santa Bárbara" />
    </g>
  );
};

const B2: P = ({ t }) => (
  <g>
    <MapaAmerica t={t} t0={25.4} />
    <Rotulo t={t} desde={27.0} x={W / 2} y={1640} texto="mercurio (azogue)" />
  </g>
);

const B3: P = ({ t }) => {
  const kC = tramo(t, 29.4, 0.8, 'tenso');
  const im = impacto(t, 30.2, 0.12);
  const kB = tramo(t, 30.8, 0.8, 'natural');
  return (
    <g>
      <Fondo color={TINTA.papel} />
      {/* el mineral molido */}
      <path d="M200 1300Q540 1180 880 1300Z" fill="#8C7A66" stroke={TINTA.tinta} strokeWidth={6} opacity={1 - kB} />
      {/* la gota: líquido, comprime y estira (0,12) al tocar */}
      {kB < 0.5 ? (
        <g transform={`translate(540 ${mix(300, 1220, kC)}) scale(${im.sx} ${im.sy})`}>
          <path d="M0 -70Q46 -6 40 20A40 40 0 0 1 -40 20Q-46 -6 0 -70Z" fill={MERCURIO} stroke={TINTA.tinta} strokeWidth={5} />
        </g>
      ) : null}
      {kB > 0.002 ? <g opacity={kB}><Barra x={540} y={1240} s={2.2} /></g> : null}
      <Texto x={540} y={1560} texto="mercurio + mineral → plata" tam={46} k={tramo(t, 30.9, 0.6)} familia={fuente.maquina} />
    </g>
  );
};

const B4: P = ({ t }) => {
  const k = tramo(t, 32.8, 1.6, 'pesado');
  const [x, y] = enArco([540, 1240], [540, 560], k, 120);
  return (
    <g>
      <Fondo color={TINTA.papel} />
      <Corona x={540} y={400} s={1.6} />
      <Barra x={x} y={y} s={2.2 - 0.6 * k} />
    </g>
  );
};

const B5: P = ({ t }) => (
  <g>
    <Fondo color={TINTA.papel} />
    <Cerro sello={tramo(t, 37.8, 0.5, 'tenso')} />
    <Rotulo t={t} desde={38.4} x={W / 2} y={360} texto="monopolio del rey" />
  </g>
);

/** B6 · la cadena: mina → frascos → corona (el rey compra) → tres mineros de plata (el rey reparte). Arriba queda en B7–B8. */
const MINEROS_X = [220, 540, 860];
const Cadena: React.FC<{ t: number; viaje1?: number; viaje2?: number; frascos?: boolean }> = ({ t, viaje1 = 40.4, viaje2 = 42.2, frascos = true }) => {
  const k1 = tramo(t, viaje1, 1.4, 'natural');
  const k2 = tramo(t, viaje2, 1.2, 'natural');
  return (
    <g>
      <g transform="translate(200 470) scale(0.3)"><Cerro x={0} y={0} /></g>
      <Corona x={760} y={420} s={0.9} />
      <path d="M330 520H640" stroke={TINTA.tinta} strokeWidth={4} strokeDasharray="12 12" />
      {frascos ? [0, 1, 2].map((i) => {
        const [fx, fy] = enArco([260, 520], [700 + i * 50, 540], clamp(k1 * 1.2 - i * 0.1), 120);
        return k1 > 0.002 && k2 < 0.02 ? <Frasco key={i} x={fx} y={fy} s={0.7} /> : null;
      }) : null}
      {frascos ? MINEROS_X.map((mx, i) => {
        const [fx, fy] = enArco([760, 560], [mx, 1000], k2, 120);
        return k2 > 0.002 ? <Frasco key={`b${i}`} x={fx} y={fy} s={0.7} /> : null;
      }) : null}
    </g>
  );
};

const B6: P = ({ t }) => (
  <g>
    <Fondo color={TINTA.papel} />
    <Cadena t={t} />
    {MINEROS_X.map((x, i) => (
      <g key={i} opacity={tramo(t, 41.6 + i * 0.15, 0.4)}>
        <Figura tipo="comerciante" x={x} y={1180} s={0.42} mira={i === 2 ? -1 : 1} />
      </g>
    ))}
    <Rotulo t={t} desde={42.6} x={W / 2} y={1660} texto="mineros de plata" />
  </g>
);

const B7B8: P = ({ t }) => {
  const kS = tramo(t, 44.2, 0.5, 'pesado');
  const kL1 = tramo(t, 47.0, 0.8, 'natural');
  const kL2 = tramo(t, 48.4, 0.8, 'natural');
  return (
    <g>
      <Fondo color={TINTA.papel} />
      <Cadena t={t} frascos={false} />
      {kS > 0.002 ? <g opacity={kS}><Silla x={540} y={1180 + (1 - kS) * 40} s={0.55} /></g> : null}
      <Rotulo t={t} desde={44.4} x={W / 2} y={1560} texto="gobernador" />
      {/* la línea: corona → silla → mina */}
      {kL1 > 0.002 ? <path d={`M760 520Q700 700 ${mix(760, 600, kL1)} ${mix(520, 900, kL1)}`} fill="none" stroke={TINTA.tinta} strokeWidth={8} strokeLinecap="round" /> : null}
      {kL2 > 0.002 ? <path d={`M470 920Q300 760 ${mix(470, 230, kL2)} ${mix(920, 640, kL2)}`} fill="none" stroke={TINTA.tinta} strokeWidth={8} strokeLinecap="round" /> : null}
      <Rotulo t={t} desde={47.2} x={W / 2} y={1690} texto="en nombre del rey" tam={44} />
    </g>
  );
};

const B9: P = ({ t }) => {
  const kC = tramo(t, 50.0, 0.4, 'pesado');
  const kM = tramo(t, 51.6, 1.8, 'natural');
  return (
    <g>
      <Fondo />
      <g opacity={kC}>
        <rect x={60} y={1080} width={300} height={220} fill="#7C5D3F" stroke={TINTA.tinta} strokeWidth={6} />
        <Corona x={210} y={1020} s={0.6} />
      </g>
      <Figura tipo="comerciante" x={820} y={820} s={0.62} mira={-1} />
      <Mesa y={1300} />
      {[0, 1, 2, 3].map((i) => {
        const [x, y] = enArco([230, 1100], [760, 1200], clamp(kM * 1.3 - i * 0.1), 200);
        return kM > 0.01 ? <Moneda key={i} x={x} y={y} r={34} /> : null;
      })}
      <Rotulo t={t} desde={51.8} x={W / 2} y={300} texto="adelantos del tesoro" />
    </g>
  );
};

const LIBROS = [
  { x: 230, t: 56.1, r: 'tesorería' },
  { x: 540, t: 57.3, r: 'gremio de mineros' },
  { x: 850, t: 58.4, r: 'azogue' },
];

const B10: P = ({ t }) => (
  <g>
    <Fondo />
    <Mesa y={1300} />
    {LIBROS.map((l) => {
      const k = tramo(t, l.t, 0.4, 'tenso');
      const im = impacto(t, l.t + 0.4, 0.05);
      return k > 0.002 ? (
        <g key={l.r}>
          <g transform={`translate(${l.x} ${mix(500, 1180, k)}) scale(${im.sx} ${im.sy})`}><LibroCuentas x={0} y={0} s={0.9} /></g>
          <Texto x={l.x} y={1010} texto={l.r} tam={l.r.length > 12 ? 34 : 42} k={tramo(t, l.t + 0.3, 0.5)} />
        </g>
      ) : null;
    })}
  </g>
);

const B11: P = ({ t }) => {
  const k = tramo(t, 60.5, 0.6, 'natural');
  return (
    <g>
      <Fondo />
      <Mesa y={1300} />
      {LIBROS.map((l) => (
        <g key={l.r}>
          <g opacity={1 - k}><LibroCuentas x={l.x} y={1180} s={0.9} /></g>
          <g opacity={k}><LibroCuentas x={l.x} y={1180} s={0.9} punteado /></g>
        </g>
      ))}
    </g>
  );
};

const B12: P = ({ t }) => {
  const kM = tramo(t, 63.5, 1.6, 'natural');
  const kF = tramo(t, 65.0, 1.4, 'natural');
  return (
    <g>
      <Fondo />
      {/* dos manos de tinta, sin cuerpo */}
      <Mano x={300} y={1250} />
      <Mano x={780} y={1250} mira={-1} />
      {[0, 1, 2].map((i) => {
        const [x, y] = enArco([300, 1150], [780, 1150], clamp(kM * 1.3 - i * 0.15), 300);
        return kM > 0.01 ? <Moneda key={i} x={x} y={y} r={36} /> : null;
      })}
      {[0, 1].map((i) => {
        const [x, y] = enArco([780, 1100], [300, 1100], clamp(kF * 1.3 - i * 0.2), 380);
        return kF > 0.01 ? <Frasco key={i} x={x} y={y} s={0.9} /> : null;
      })}
    </g>
  );
};

/** Una mano abierta, palma arriba, en tinta, con el puño de la manga (sin cara ni cuerpo). */
const Mano: React.FC<{ x: number; y: number; mira?: 1 | -1 }> = ({ x, y, mira = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${mira} 1)`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-260 60H-120V200H-260Z" fill={TINTA.tinta} />
    <path d="M-130 40Q-120 120 -40 130Q60 135 120 90Q140 60 110 50Q60 60 20 60Q60 30 120 20Q150 10 130 -10Q80 -15 20 0Q-40 -40 -100 -10Q-140 10 -130 40Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
  </g>
);

/* ───────── C · el desorden y la cifra ───────── */

const Papeles: React.FC<{ k: number }> = ({ k }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => {
      const kk = clamp(k * 1.6 - i * 0.08);
      const x = 160 + ((i * 337) % 760);
      const y = 700 + ((i * 211) % 700);
      return kk > 0.01 ? (
        <rect key={i} x={x - 110} y={mix(y - 400, y, kk) - 70} width={220} height={150} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4}
          transform={`rotate(${((i * 47) % 50) - 25} ${x} ${y})`} />
      ) : null;
    })}
  </g>
);

const C1: P = ({ t }) => (
  <g>
    <Fondo color="#8E6A46" />
    <rect x={300} y={1450} width={480} height={300} fill={TINTA.sombra} stroke={TINTA.tinta} strokeWidth={6} />
    <Papeles k={tramo(t, 67.2, 1.4, 'natural')} />
  </g>
);

const C2: P = ({ t }) => {
  const kH = tramo(t, 70.4, 0.4, 'ligero');
  const kP = tramo(t, 70.6, 2.4, 'natural');
  return (
    <g>
      <Fondo color="#8E6A46" />
      <Papeles k={1} />
      <g opacity={kH}>
        <rect x={180} y={520} width={720} height={900} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M240 ${700 + i * 90}H${mix(240, 840, clamp(kP * 1.5 - i * 0.2))}`} stroke={TINTA.sombra} strokeWidth={6} strokeLinecap="round" />)}
      </g>
      <Texto x={540} y={470} texto="Relación de gobierno, 1763" tam={38} k={tramo(t, 70.8, 0.6)} familia={fuente.imprentaItalica} halo={TINTA.luz} />
      <Rotulo t={t} desde={72.8} x={W / 2} y={1600} texto="fraudes contra el rey" />
    </g>
  );
};

const C3: P = ({ t }) => {
  const k1 = tramo(t, 74.4, 1.4, 'natural');
  const k2 = tramo(t, 75.8, 1.0, 'pesado');
  return (
    <g>
      <Fondo color={TINTA.papel} />
      <g transform="translate(160 900) scale(0.3)"><Cerro x={0} y={0} /></g>
      <Corona x={900} y={760} s={0.8} />
      <g transform="translate(560 1420)">
        <path d="M-90 60Q-110 -60 -40 -90H40Q110 -60 90 60Z" fill="#5F7A52" stroke={TINTA.tinta} strokeWidth={6} />
      </g>
      {[0, 1, 2].map((i) => {
        const kk = clamp(k1 * 1.3 - i * 0.12);
        const p1 = enArco([220, 880], [600, 860], kk, 90);
        const p = k2 > 0.002 ? [mix(p1[0], 560, k2), mix(p1[1], 1340, k2)] : p1;
        return kk > 0.01 ? <Frasco key={i} x={p[0] + i * 30} y={p[1]} s={0.7} /> : null;
      })}
      <Rotulo t={t} desde={75.9} x={W / 2} y={1680} texto="negocio privado" />
    </g>
  );
};

const C4: P = ({ t }) => {
  const kB = tramo(t, 79.0, 1.0, 'pesado');
  return (
    <g>
      <Fondo />
      <rect x={140} y={900} width={800} height={70} fill="#8E6A46" stroke={TINTA.tinta} strokeWidth={6} />
      <rect x={180} y={970} width={720} height={500} fill="#6E5236" stroke={TINTA.tinta} strokeWidth={6} />
      {/* la vara de la justicia sobre la mesa */}
      <path d="M260 870L820 820" stroke={TINTA.tinta} strokeWidth={22} strokeLinecap="round" />
      <g transform={`translate(${mix(-120, 540, kB)} 1620)`}>
        <path d="M-80 50Q-100 -50 -36 -80H36Q100 -50 80 50Z" fill="#5F7A52" stroke={TINTA.tinta} strokeWidth={6} />
      </g>
      <Rotulo t={t} desde={79.4} x={W / 2} y={420} texto="cohecho = soborno" />
    </g>
  );
};

const C5C6: P = ({ t }) => {
  const kC = tramo(t, 83.4, 0.4);
  const kL = tramo(t, 84.8, 1.8, 'pesado');
  const kR = tramo(t, 87.0, 0.6, 'tenso');
  return (
    <g>
      <Fondo />
      <Silueta tipo="funcionario" x={290} y={900} s={0.8} />
      <g opacity={kC}><Columna x={790} base={1640} alto={1300} k={kL} r={60} contorno /></g>
      <Texto x={540} y={180} texto="más de 30 000 pesos al año" tam={50} k={tramo(t, 86.4, 0.6)} halo={OCRE} />
      <Texto x={790} y={260} texto="según Ulloa" tam={40} k={tramo(t, 86.6, 0.5)} halo={OCRE} />
      <Subraya x0={670} x1={910} y={278} k={kR} />
    </g>
  );
};

const C7: P = ({ t }) => (
  <g>
    <Fondo />
    <Figura tipo="tributario" pose="entrega" x={540} y={700} s={0.95} monedas={Math.round(4 * tramo(t, 90.6, 0.6))} />
    <Rotulo t={t} desde={90.8} x={W / 2} y={240} texto="4 pesos a la semana" />
  </g>
);

/** C8–C9 · la misma escala: la columna de Vega contra la franja del trabajador, y la grilla de 150. */
const C8C9: P = ({ t }) => {
  const kF = tramo(t, 93.4, 0.5);
  const kG = tramo(t, 96.4, 3.5, 'natural');
  return (
    <g>
      <Fondo />
      <Columna x={150} base={1700} alto={1300} k={tramo(t, 92.3, 0.4)} r={56} />
      <Texto x={150} y={300} texto="Vega" tam={44} />
      {/* la franja del trabajador: 1/150 de la columna */}
      <g opacity={kF}>
        <rect x={290} y={1700 - 1300 / 150} width={60} height={1300 / 150 + 6} fill={PLATA} stroke={TINTA.tinta} strokeWidth={3} />
        <Texto x={300} y={1660} texto="~200 al año" tam={40} ancla="start" k={tramo(t, 93.6, 0.5)} />
      </g>
      <Grilla150 x0={330} y0={720} k={kG} />
    </g>
  );
};

/* ───────── D · las barras y el golpe ───────── */

const D1: P = ({ t }) => (
  <g>
    <Fondo />
    {[0, 1, 2].map((i) => (
      <g key={i} opacity={tramo(t, 101.6 + i * 0.7, 0.3)}>
        <Columna x={240 + i * 300} base={1600} alto={1000} k={tramo(t, 101.6 + i * 0.7, 0.6, 'pesado')} r={52} />
      </g>
    ))}
  </g>
);

const D2D3: P = ({ t }) => {
  const kC = tramo(t, 104.0, 1.4, 'pesado');
  const kLuz = tramo(t, 105.4, 0.8);
  return (
    <g>
      <g transform={`translate(0 ${mix(-600, 0, kC)})`}>
        <rect x={0} y={0} width={W} height={H + 600} fill={OCRE} />
        <rect x={0} y={0} width={W} height={980} fill={mix(0, 1, kLuz) > 0.5 ? '#D3BD92' : TINTA.sombra} opacity={0.9} />
        <Autoridades y={470} luz={kLuz} s={0.42} />
        <g transform="translate(0 600)">
          <Columna x={200} base={1800} alto={700} k={1} r={48} />
        </g>
      </g>
      <Rotulo t={t} desde={105.6} x={W / 2} y={140} texto="las más altas autoridades" tam={46} />
      {[0, 1, 2, 3].map((i) => {
        const k = tramo(t, 108.0 + i * 0.5, 1.4, 'pesado');
        const [x, y] = enArco([540, 1900], [200 + i * 225, 700], k, 260);
        return k > 0.002 ? <Barra key={i} x={x} y={y} s={0.6} /> : null;
      })}
    </g>
  );
};

const D4: P = ({ t }) => (
  <g>
    <Fondo color={TINTA.papel} />
    <g opacity={tramo(t, 112.8, 0.4)}>
      <rect x={250} y={420} width={580} height={760} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
      <Texto x={540} y={540} texto="SANTORAL" tam={54} familia={fuente.imprenta} />
      <circle cx={540} cy={760} r={120} fill="none" stroke={TINTA.tinta} strokeWidth={6} />
      <path d="M440 650Q540 560 640 650" fill="none" stroke="#C9A34A" strokeWidth={10} />
    </g>
    <g transform={`translate(0 ${mix(-500, 0, tramo(t, 111.3, 0.6, 'tenso'))})`}>
      <Barra x={540} y={1320} s={2.2} />
      <path d="M380 1290Q540 1200 700 1290" fill="none" stroke={TINTA.rojo} strokeWidth={14} />
    </g>
    <Rotulo t={t} desde={112.0} x={W / 2} y={1650} texto="el día de su santo" />
  </g>
);

const CITA = ['«recibían regalos en la forma', 'de barras de plata por el día', 'de su santo o cuando quiera', 'que enfrentaban alguna', 'dificultad»'];

const D5: P = ({ t }) => (
  <g>
    <Fondo color={TINTA.papel} />
    {CITA.map((l, i) => <Texto key={i} x={120} y={640 + i * 96} texto={l} tam={60} ancla="start" familia={fuente.libro} k={tramo(t, 114.5 + i * 0.35, 0.5)} />)}
    <Texto x={960} y={1260} texto="Quiroz 2013, p. 85" tam={40} ancla="end" k={tramo(t, 116.6, 0.5)} />
  </g>
);

/** D6–D7 · EL GOLPE: abajo la columna de Vega; arriba las siluetas; la vara (el freno) en sus manos; las barras pasan por encima. */
const D6D7: P = ({ t }) => {
  const kV = tramo(t, 119.2, 0.8, 'pesado');
  const kL = 1 - 0.15 * tramo(t, 123.4, 0.8, 'natural');
  return (
    <g>
      <Fondo />
      <rect x={0} y={0} width={W} height={900} fill="#D3BD92" />
      <Autoridades y={420} luz={1} s={0.42} />
      <Columna x={540} base={1820} alto={700} k={1} r={58} />
      {/* la vara de la justicia: el freno, cruzada entre los dos niveles */}
      {kV > 0.002 ? <path d={`M${mix(540, 90, kV)} 1000H${mix(540, 990, kV)}`} stroke={TINTA.tinta} strokeWidth={26} strokeLinecap="round" /> : null}
      {[0, 1, 2, 3].map((i) => {
        const k = tramo(t, 121.4 + i * 0.18, 1.1, 'pesado');
        const [x, y] = enArco([540, 1080], [200 + i * 225, 700], k, 420);
        return k > 0.002 ? <Barra key={i} x={x} y={y} s={0.6} /> : null;
      })}
      <rect x={0} y={0} width={W} height={H} fill={TINTA.tinta} opacity={1 - kL} />
    </g>
  );
};

/* ───────── E · qué les pasó ───────── */

const E1E2: P = ({ t }) => {
  const kS = tramo(t, 130.8, 0.35, 'tenso');
  return (
    <g>
      <Fondo />
      <Silueta tipo="funcionario" x={540} y={980} s={0.85} />
      <Ficha t={t} desde={124.9} x={W / 2} y={160} lineas={FICHA_VEGA} />
      {kS > 0.002 ? (
        <g transform={`translate(540 640) rotate(-8) scale(${mix(1.25, 1, kS)})`} opacity={kS}>
          <rect x={-330} y={-60} width={660} height={110} fill="none" stroke={TINTA.rojo} strokeWidth={9} rx={8} />
          <Texto x={0} y={16} texto="sin juicio registrado" tam={50} color={TINTA.rojo} />
        </g>
      ) : null}
      <Texto x={540} y={1740} texto="Quiroz 2013, pp. 84-87" tam={34} k={tramo(t, 128.4, 0.5)} halo={OCRE} />
    </g>
  );
};

const E3: P = ({ t }) => {
  const k = tramo(t, 134.0, 1.0, 'natural');
  return (
    <g>
      <Fondo />
      <Silueta tipo="castelfuerte" x={540} y={560} s={0.6} marco />
      <Mesa y={1300} cajon={false} />
      <Barra x={mix(540, 1300, k)} y={1270} s={1.2} />
    </g>
  );
};

/** E4–E6 · la mesa de Ulloa: los regalos de los mineros, los naipes y la taza; el tachón rojo; la mesa limpia. */
const E4E6: P = ({ t }) => {
  const kE = tramo(t, 136.2, 1.4, 'natural');
  const kR = tramo(t, 138.6, 0.5, 'pesado');
  const kN = tramo(t, 140.6, 0.6);
  const kT = tramo(t, 142.6, 0.5);
  const kX = tramo(t, 145.0, 0.7, 'tenso');
  const kLimpia = tramo(t, 146.4, 0.6, 'natural');
  return (
    <g>
      <Fondo />
      <Silueta tipo="castelfuerte" x={540} y={560} s={0.6} />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${mix(i ? 1400 : -320, i ? 900 : 180, kE)} 0)`} opacity={1 - kLimpia}>
          <Figura tipo="comerciante" x={0} y={820} s={0.5} mira={i ? -1 : 1} />
        </g>
      ))}
      <Mesa y={1300} cajon={false} />
      <g opacity={1 - kLimpia}>
        {kR > 0.002 ? (
          <g opacity={kR}>
            <path d="M200 1290Q180 1180 250 1150H330Q400 1180 380 1290Z" fill="#5F7A52" stroke={TINTA.tinta} strokeWidth={6} />
            <ellipse cx={820} cy={1280} rx={130} ry={34} fill={PLATA} stroke={TINTA.tinta} strokeWidth={6} />
          </g>
        ) : null}
        {kN > 0.002 ? [0, 1, 2].map((i) => (
          <rect key={i} x={430 + i * 50} y={1170} width={90} height={130} rx={8} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4}
            transform={`rotate(${(i - 1) * 14} ${475 + i * 50} 1300)`} opacity={kN} />
        )) : null}
        {kT > 0.002 ? <g opacity={kT}><path d="M620 1200H720L705 1295H635Z" fill={TINTA.medio} stroke={TINTA.tinta} strokeWidth={5} /><Moneda x={670} y={1190} r={26} /></g> : null}
        <Rotulo t={t} desde={142.8} x={W / 2} y={1640} texto="derecho por las cartas" tam={44} />
        {kX > 0.002 ? <path d={`M140 1120L${mix(140, 940, kX)} ${mix(1120, 1320, kX)}`} stroke={TINTA.rojo} strokeWidth={18} strokeLinecap="round" /> : null}
      </g>
      <Texto x={540} y={1740} texto="Quiroz 2013, p. 86" tam={34} k={tramo(t, 145.4, 0.5)} halo={OCRE} />
    </g>
  );
};

const E7: P = ({ t }) => (
  <g>
    <Fondo />
    <Silueta tipo="castelfuerte" x={540} y={560} s={0.6} />
    <Mesa y={1300} cajon={false} />
    <ReglaTinta t={t} entra={147.6} sale={Infinity} y={250} cierra={148.6} />
  </g>
);

/** Los planos en orden; cada uno dura hasta que empieza el siguiente (corte duro). */
export const PLANOS: readonly Plano[] = [
  { id: 'A1-A3', desde: 0, C: A1A3 },
  { id: 'A4', desde: 9.3, C: A4 },
  { id: 'A5', desde: 12.3, C: A5 },
  { id: 'A6', desde: 16.2, C: A6 },
  { id: 'A7', desde: 18.6, C: A7 },
  { id: 'B1', desde: 22.1, C: B1 },
  { id: 'B2', desde: 25.4, C: B2 },
  { id: 'B3', desde: 29.1, C: B3 },
  { id: 'B4', desde: 32.4, C: B4 },
  { id: 'B5', desde: 36.5, C: B5 },
  { id: 'B6', desde: 40.0, C: B6 },
  { id: 'B7-B8', desde: 43.8, C: B7B8 },
  { id: 'B9', desde: 49.6, C: B9 },
  { id: 'B10', desde: 55.1, C: B10 },
  { id: 'B11', desde: 60.2, C: B11 },
  { id: 'B12', desde: 63.2, C: B12 },
  { id: 'C1', desde: 66.8, C: C1 },
  { id: 'C2', desde: 70.3, C: C2 },
  { id: 'C3', desde: 74.0, C: C3 },
  { id: 'C4', desde: 77.2, C: C4 },
  { id: 'C5-C6', desde: 81.9, C: C5C6 },
  { id: 'C7', desde: 88.4, C: C7 },
  { id: 'C8-C9', desde: 92.0, C: C8C9 },
  { id: 'D1', desde: 101.4, C: D1 },
  { id: 'D2-D3', desde: 103.8, C: D2D3 },
  { id: 'D4', desde: 111.0, C: D4 },
  { id: 'D5', desde: 114.3, C: D5 },
  { id: 'D6-D7', desde: 118.5, C: D6D7 },
  { id: 'E1-E2', desde: 124.7, C: E1E2 },
  { id: 'E3', desde: 133.0, C: E3 },
  { id: 'E4-E6', desde: 135.8, C: E4E6 },
  { id: 'E7', desde: 147.3, C: E7 },
];

void H;
