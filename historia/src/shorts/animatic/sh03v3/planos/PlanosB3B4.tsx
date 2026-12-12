/**
 * sh03 · bloques 3 y 4 (30–60 s, cuadros 907–1799), versión v3e: el mismo MONTAJE DE PLANOS CERCANOS CON CORTES que 0–30 s.
 * Una oración o idea por plano; el corte cae en la palabra que lo dispara; dentro del plano se mueve la acción, no la cámara (un
 * solo empuje lento, Q6). Guion de planos, fondos y motivo de cada corte: `videos/shorts/ep1/sh03/v3/b3b4_v3e_planos.md`.
 * Desde 1800 sigue el mundo de la v3d, intacto. Regla del short: NEGRO quien manda o cobra (corregidor, el arca del rey), CLARO
 * quien paga (los tributarios). Lienzo de pantalla 1080 × 1920.
 */
import { getPointAtLength as gpal, getTangentAtLength as gtal, getLength } from '@remotion/paths';
import { asienta, clamp, mix, tramo } from '../../../../direction/anim';
import { Sfx } from '../../../../components/audio/Sfx';
import { TINTA } from '../../../tinta/estilo';
import { FlechaFlujo } from '../../../tinta/Flechas';
import { FONDO3 } from '../Lima';
import { armar, medidaRotulo, Plana, Rotulo3 } from '../elenco3';
import type { Pt } from '../mundo3';
import { entrePoses2, filaTributarios, rigDe2 } from '../personajes2/elenco';
import { cap, forma, esq, linea, mano, SUELO, type Figura2, type P, type Pieza, type Rig } from '../personajes2/figura';
import { corona2, libro2 } from '../personajes2/objetos2';
import { FiguraPlana } from '../personajes2/Personaje2';
import { Con, FondoPueblo, FondoSalon, M, R } from './fondos';
import { contornoProv, Fondo, FondoProvincias, Obj, PROV } from './PlanosB1B2';

const FPS = 30;
const getPointAtLength = (d: string, l: number): Pt => gpal(d, l) ?? { x: 0, y: 0 };
const getTangentAtLength = (d: string, l: number): Pt => gtal(d, l) ?? { x: 1, y: 0 };

/* ═════════════════════ tiempos: cortes y palabras (voz/palabras.json, cuadro = round(s × 30)) ═════════════════════ */
export const PLANOS34 = {
  Q1: [907, 955], Q2: [955, 1019], Q3: [1019, 1064], Q4: [1064, 1172], Q5: [1172, 1256], Q6: [1256, 1291], Q7: [1291, 1343],
  Q8: [1343, 1421], Q9: [1421, 1484], Q10: [1484, 1537], Q11: [1537, 1612], Q12: [1612, 1691], Q13: [1691, 1800],
} as const;
type IdQ = keyof typeof PLANOS34;
const planoQ = (f: number): IdQ => (Object.keys(PLANOS34) as IdQ[]).find((k) => f >= PLANOS34[k][0] && f < PLANOS34[k][1]) ?? 'Q13';

/** palabras que disparan algo dentro de los planos */
export const BQ = {
  rey1: 914, provincia: 927, juez: 970, castigaba: 989, desterrar: 1030, abajo: 1067, indio: 1115, tributo: 1172, rey2: 1221,
  cuatro: 1360, nueve: 1370, cobraba: 1443, plata: 1492, cajas: 1537, rey3: 1592, anotada: 1620, alguien: 1730, quedaba: 1744,
} as const;

/* ═════════════════════ piezas comunes ═════════════════════ */
const CORONITA = corona2(true);
const FILA = filaTributarios(7, 1696, 'fila');
const FILA_TRES = filaTributarios(7, 1696, 'quieto');
const cuelloDe = (pie: number, s: number) => pie - s * (SUELO + 14);

/** Cinta de plata (luz con contorno de tinta) a lo largo de un trazado cualquiera: se dibuja de `a` a `k` (fracciones del largo);
 *  con `punta`, la punta hueca en `k`. Para seguir el camino real (FlechaFlujo solo hace un arco). */
const Cinta: React.FC<{ d: string; k: number; a?: number; ancho?: number; punta?: boolean }> = ({ d, k, a = 0, ancho = 22, punta = true }) => {
  if (k - a <= 0.003) return null;
  const L = getLength(d);
  const largoPunta = 26, anchoPunta = ancho + 22;
  const fin = punta ? Math.max(a, k - (largoPunta - 4) / L) : k;
  const dash = `0 ${a} ${Math.max(0, fin - a)} 2`;
  const p = getPointAtLength(d, k * L), tg = getTangentAtLength(d, k * L);
  const ang = (Math.atan2(tg.y, tg.x) * 180) / Math.PI;
  return (
    <g>
      <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={ancho + 8} pathLength={1} strokeDasharray={dash} />
      <path d={d} fill="none" stroke={TINTA.luz} strokeWidth={ancho} pathLength={1} strokeDasharray={dash} />
      {punta ? (
        <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(2)})`}>
          <path d={`M0 0L${-largoPunta} ${-anchoPunta / 2}L${-largoPunta} ${anchoPunta / 2}Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
};

/** Un contorno de provincia que se traza (discontinuo, sombra), como en P10. */
const ContornoTraza: React.FC<{ id: string; d: string; k: number }> = ({ id, d, k }) => (k <= 0.002 ? null : (
  <g>
    <defs>
      <mask id={id} maskUnits="userSpaceOnUse" x={-100} y={-100} width={1280} height={2120}>
        <path d={d} fill="none" stroke="#fff" strokeWidth={20} pathLength={1} strokeDasharray={`${k} 1`} />
      </mask>
    </defs>
    <path d={d} fill="none" stroke={TINTA.sombra} strokeWidth={7} strokeDasharray="22 14" strokeLinecap="round" mask={`url(#${id})`} />
  </g>
));

/** La coronita que baja a un punto (base) y se asienta. */
const Coronita: React.FC<{ f: number; en: number; base: Pt; s: number; dura?: number; peso?: 'ligero' | 'solemne' }> = ({ f, en, base, s, dura = 6, peso = 'ligero' }) => {
  if (f < en) return null;
  const t = f / FPS;
  const k = tramo(f, en, dura, peso);
  const y = mix(base.y - 70 * s, base.y, k) + (f >= en + dura ? asienta(t, (en + dura) / FPS, 4 * s, 10, 6) : 0);
  return <Obj fig={CORONITA} x={base.x} y={y} s={s} op={clamp(k * 2)} />;
};

/* ═════════════════════ Q1 y Q3 · el corregidor en su provincia (general) ═════════════════════ */
const C1 = { x: 330, y: cuelloDe(1500, 0.95), s: 0.95 };
const CORR1 = armar('corregidor', rigDe2('corregidor', 'quieto'), { entero: true }, C1);
const CAB1 = CORR1.anclas.cabeza;
const PROV1 = contornoProv({ x: 560, y: 1190, rx: 470, ry: 430 }, 5);
const POMO_R = 16 * 1.1;
const BASE_CORONITA1: Pt = { x: CORR1.anclas.vara.x, y: CORR1.anclas.vara.y - POMO_R * C1.s + 4 };
/** destierro: de adentro de la provincia hacia afuera, por el borde de abajo a la derecha */
const DESTIERRO = 'M690 1330C780 1420 880 1560 990 1730';
const ROT_CORR = { x: 572, y: 801 };
const ROT_JUEZ = { texto: 'corregidor', linea2: 'juez y autoridad del rey' };
const ROT_JUEZ_X = 936 - medidaRotulo(ROT_JUEZ.texto, ROT_JUEZ.linea2).w;

const Provincia: React.FC<{ f: number; destierro?: boolean }> = ({ f, destierro }) => {
  const kProv = destierro ? 1 : tramo(f, BQ.provincia, 20, 'ligero');
  const kDes = destierro ? tramo(f, BQ.desterrar, 14, 'ligero') : 0;
  const L = getLength(DESTIERRO);
  const pFin = getPointAtLength(DESTIERRO, kDes * L), tg = getTangentAtLength(DESTIERRO, kDes * L);
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={760} e={0.8} horizonte={1100} /></Fondo>
      <ContornoTraza id={destierro ? 'v3e-q3-prov' : 'v3e-q1-prov'} d={PROV1} k={kProv} />
      <Plana id="v3e-q1-corr" fig={CORR1.fig} c={C1} />
      {destierro ? <Coronita f={f} en={0} base={BASE_CORONITA1} s={0.7 * C1.s} /> : <Coronita f={f} en={BQ.rey1} base={BASE_CORONITA1} s={0.7 * C1.s} />}
      {kDes > 0.01 ? (
        <g>
          {/* puntos: alguien sale de la provincia; la punta hueca queda afuera */}
          <defs>
            <mask id="v3e-q3-des" maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
              <path d={DESTIERRO} fill="none" stroke="#fff" strokeWidth={24} pathLength={1} strokeDasharray={`${Math.max(0, kDes - 0.06)} 1`} />
            </mask>
          </defs>
          <path d={DESTIERRO} fill="none" stroke={TINTA.tinta} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 22" mask="url(#v3e-q3-des)" />
          <g transform={`translate(${pFin.x.toFixed(1)} ${pFin.y.toFixed(1)}) rotate(${((Math.atan2(tg.y, tg.x) * 180) / Math.PI).toFixed(2)})`}>
            <path d="M0 0L-34 -20L-34 20Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
          </g>
        </g>
      ) : null}
    </g>
  );
};

const Q1: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Provincia f={f} />
    <Rotulo3 id="v3e-q1-r" texto="corregidor" x={ROT_CORR.x} y={ROT_CORR.y} ancla={{ x: CAB1.x + 44, y: CAB1.y - 34 }} k={1} />
  </g>
);

const Q3: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Provincia f={f} destierro />
    <Rotulo3 id="v3e-q3-r" texto={ROT_JUEZ.texto} linea2={ROT_JUEZ.linea2} x={ROT_JUEZ_X} y={216} ancla={{ x: CAB1.x + 30, y: CAB1.y - 50 }} k={1} />
  </g>
);

/* ═════════════════════ Q2 · «Hacía de juez, castigaba» (plano medio) ═════════════════════ */
const C2 = { x: 420, y: 900, s: 2.0 };
const Q2: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  // «castigaba»: la vara se levanta (anticipa) y golpea el suelo; el cuerpo acusa el golpe
  const kA = tramo(f, BQ.castigaba - 3, 4, 'natural');
  const kG = tramo(f, BQ.castigaba + 1, 5, 'tenso');
  const golpe = BQ.castigaba + 6;
  const rig: Rig = kG > 0 ? entrePoses2('corregidor', 'amenaza', 'golpea', kG) : entrePoses2('corregidor', 'quieto', 'amenaza', kA);
  const dy = f >= golpe ? Math.abs(asienta(t, golpe / FPS, 10, 12, 8)) : 0;
  const a = armar('corregidor', rig, {}, { ...C2, y: C2.y + dy });
  const cab = a.anclas.cabeza;
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={820} e={1.3} horizonte={1240} /></Fondo>
      <Plana id="v3e-q2-corr" fig={a.fig} c={{ ...C2, y: C2.y + dy }} />
      <Rotulo3 id="v3e-q2-r" texto={ROT_JUEZ.texto} linea2={ROT_JUEZ.linea2} x={ROT_JUEZ_X} y={216} ancla={{ x: cab.x + 40, y: cab.y - 70 }} k={tramo(f, BQ.juez, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ Q4 · «Y abajo de todo, cada indio varón adulto…»: los dos pisos ═════════════════════ */
const NIVEL4 = 742;
const C4C = { x: 230, y: 400, s: 0.78 };
const CORR4 = armar('corregidor', rigDe2('corregidor', 'quieto'), {}, C4C);
const lugar4 = (k: number) => ({ x: 820 - 100 * k, pie: 1560 - 58 * k, s: 0.8 - 0.038 * k });
const FIG4 = FILA.map((v, k) => {
  const l = lugar4(k), s = l.s * v.escala;
  const c = { x: l.x, y: cuelloDe(l.pie, s), s };
  return { c, a: armar('tributario', v.rig, { entero: true, ...v.opciones }, c) };
});
const RETRASO4 = [0, 5, 9, 13, 16, 19, 21];
const SUELO4 = { a: { x: lugar4(6).x - 110, y: lugar4(6).pie - 6 }, b: { x: lugar4(0).x + 140, y: lugar4(0).pie + 8 } };
const ROT_TRIB = 'indio tributario';
const Q4: React.FC<{ f: number }> = ({ f }) => {
  const kSuelo = tramo(f, BQ.abajo, 24, 'solemne');
  const cab = FIG4[1].a.anclas.cabeza;
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      <defs><clipPath id="v3e-q4-nivel"><rect x={0} y={0} width={1080} height={NIVEL4} /></clipPath></defs>
      <Plana id="v3e-q4-corr" fig={CORR4.fig} c={C4C} clipMundo="v3e-q4-nivel" />
      <line x1={0} y1={NIVEL4} x2={600} y2={NIVEL4} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
      {kSuelo > 0.002 ? (
        <line x1={SUELO4.a.x} y1={SUELO4.a.y} x2={mix(SUELO4.a.x, SUELO4.b.x, kSuelo)} y2={mix(SUELO4.a.y, SUELO4.b.y, kSuelo)} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
      ) : null}
      {[6, 5, 4, 3, 2, 1, 0].map((k) => (
        <Plana key={k} id={`v3e-q4-t${k}`} fig={FIG4[k].a.fig} c={FIG4[k].c} k={tramo(f, BQ.indio + RETRASO4[k], 10, 'natural')} caja={[-300, 640]} />
      ))}
      <Rotulo3 id="v3e-q4-r" texto={ROT_TRIB} x={936 - medidaRotulo(ROT_TRIB).w} y={600} ancla={{ x: cab.x + 20, y: cab.y - 60 }} k={tramo(f, BQ.indio + 5, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ Q5 · «tributo. Era lo que el rey les exigía…»: el de la chuspa ═════════════════════ */
const C5 = { x: 470, y: 760, s: 1.6 };
const T5 = armar('tributario', FILA[0].rig, { ...FILA[0].opciones }, C5);
const CORONA5: Pt = { x: 880, y: 300 };
const Q5: React.FC<{ f: number }> = ({ f }) => {
  const ch = T5.anclas.chuspa;
  const k = tramo(f, BQ.tributo + 2, 24, 'pesado');
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={230} e={1.0} horizonte={1120} /></Fondo>
      <Plana id="v3e-q5-t" fig={T5.fig} c={C5} />
      <FlechaFlujo id="v3e-q5-trib" desde={{ x: ch.x + 40, y: ch.y - 20 }} hasta={{ x: CORONA5.x, y: CORONA5.y + 40 }} sagita={-90} k={k}
        color={TINTA.tinta} relleno={TINTA.luz} contorno={4} anchoCinta={22} />
      <Coronita f={f} en={BQ.rey2} base={CORONA5} s={1.3} dura={12} peso="solemne" />
    </g>
  );
};

/* ═════════════════════ Q6 · «indios, el pueblo»: el chullo de cerca (la misma persona) ═════════════════════ */
const Q6: React.FC<{ f: number }> = ({ f }) => {
  const v = FILA_TRES[0];
  const t0 = PLANOS34.Q6[0];
  const rig: Rig = { ...v.rig, vista: 'tres', inclina: 0, vaiven: (v.rig.vaiven ?? 0) + 4 * Math.sin(((f - t0) / 34) * Math.PI * 2) };
  const c = { x: 500, y: 980, s: 3.1 };
  const a = armar('tributario', rig, { ...v.opciones, chuspa: 'cadera', chullo: { ...v.opciones.chullo, cerca: true } }, c);
  // el único empuje lento del bloque: hacia la cara («indios»: la persona, no la plata)
  const e = 1 + 0.04 * tramo(f, t0, PLANOS34.Q6[1] - t0, 'natural');
  return (
    <g transform={`translate(540 760) scale(${e.toFixed(5)}) translate(-540 -760)`}>
      <Fondo><rect x={-100} y={-100} width={1280} height={2120} fill={FONDO3.cielo} /></Fondo>
      <Plana id="v3e-q6-t" fig={a.fig} c={c} />
    </g>
  );
};

/* ═════════════════════ Q7 · «vencido en la conquista»: los pies y la tierra ═════════════════════ */
const PIE7 = 1330;
const S7 = 3.2;
const FIG7 = [0, 3].map((i, j) => {
  const v = FILA[i];
  const s = S7 * v.escala;
  const c = { x: [300, 790][j], y: cuelloDe(PIE7 + j * 30, s), s };
  return { c, a: armar('tributario', v.rig, { entero: true, ...v.opciones }, c) };
});
const SURCOS = [0, 1, 2, 3, 4].map((i) => {
  const y = 1440 + i * 96 + i * i * 6;
  const w = 26 + i * 8;
  return `M-40 ${y}C260 ${y - w} 560 ${y + w} 1120 ${y - 10}`;
});
const Q7: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Fondo>
      <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
      <Con d={R(-20, 1180, 1120, 760)} fill={FONDO3.campo} linea={FONDO3.lineaMedia} ancho={3} />
    </Fondo>
    {SURCOS.map((d, i) => (
      <path key={i} d={d} fill="none" stroke={FONDO3.lineaCerca} strokeWidth={9 + i * 2} strokeLinecap="round" pathLength={1}
        strokeDasharray={`${tramo(f, PLANOS34.Q7[0] + 2 + i * 3, 24, 'natural')} 1`} />
    ))}
    {FIG7.map((g, j) => <Plana key={j} id={`v3e-q7-${j}`} fig={g.a.fig} c={g.c} />)}
  </g>
);

/* ═════════════════════ Q8 · EL PICO: «de cuatro a nueve pesos al año» ═════════════════════ */
/*
 * Rima con P2 (el precio): allí el comerciante vaciaba su bolsa sobre el sitial; aquí el de abajo vacía su chuspa en su propia
 * mano. Cuatro monedas llenas («cuatro») y cinco punteadas que completan el tope («nueve»): es un RANGO, no nueve monedas
 * (lo posible va punteado, como la bolsa esperada de P5). La mano en cuenco cede con cada una.
 */
const SM = 3.4;
/** la mano en cuenco, un poco más grande que el puño: está más cerca y es donde cae el dato */
const SC = 4.0;
const CUENCO_W: Pt = { x: 230, y: 1230 };
const PILA_L = (i: number): P => [26 + (i % 2 ? 2 : -2), -22 - i * 8];
const MONEDA_RX = 22, MONEDA_RY = 7.5;
const CAE8 = [0, 3, 6, 9, 16, 19, 22, 25, 28].map((d) => PLANOS34.Q8[0] + 7 + d);
const DURA_CAE8 = 7;
/** el puño que vuelca la chuspa: centro del agarre y giro (grados) */
const PUNO8: Pt = { x: 610, y: 560 };
const giro8 = (f: number) => mix(-100, -160, tramo(f, PLANOS34.Q8[0], 10, 'natural'));
/** la chuspa en coordenadas del puño: el cuello en el agarre (0, 0), la boca hacia −y, el cuerpo hacia +y */
const CHUSPA8: Pieza[] = [
  { nombre: 'boca', valor: 'luz', formas: [forma([esq([-14, -4]), esq([14, -4]), esq([24, -30]), esq([-24, -30])])] },
  { nombre: 'cuerpo', valor: 'luz', formas: [forma([esq([-30, 10]), esq([30, 10]), [38, 70], [0, 86], [-38, 70]])],
    lineas: [32, 46, 60].map((y) => linea([[-33, y], [33, y]], { ancho: 1.3 })) },
  // los flecos del fondo de la chuspa (Guaman Poma): ahora quedan arriba, porque está volcada
  { nombre: 'flecos', valor: 'luz', formas: [], lineas: [-24, -16, -8, 0, 8, 16, 24].map((x) => linea([[x, 82 - Math.abs(x) * 0.35], [x * 1.12, 98 - Math.abs(x) * 0.3]], { ancho: 0.9 })) },
];
const BOCA8: P = [0, -30];
const rotar = (p: P, g: number): P => { const a = (g * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };
const puno8Mundo = (p: P, g: number): Pt => { const q = rotar(p, g); return { x: PUNO8.x + SM * q[0], y: PUNO8.y + SM * q[1] }; };

const MonedaL: React.FC<{ c: P; punteada?: boolean }> = ({ c, punteada }) => (
  <g>
    <ellipse cx={c[0]} cy={c[1]} rx={MONEDA_RX} ry={MONEDA_RY} fill={TINTA.luz} fillOpacity={punteada ? 0.25 : 1} stroke={TINTA.tinta} strokeWidth={1.5}
      strokeDasharray={punteada ? '4 3' : undefined} />
    {punteada ? null : <ellipse cx={c[0]} cy={c[1]} rx={MONEDA_RX * 0.55} ry={MONEDA_RY * 0.55} fill="none" stroke={TINTA.tinta} strokeWidth={0.9} />}
  </g>
);

const Q8: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const g = giro8(f);
  const llegadas = CAE8.map((c) => c + DURA_CAE8);
  const n = llegadas.filter((l) => f >= l).length;
  // la mano cede con cada moneda (y queda un poco más abajo: pesa más)
  const dy = 2.2 * n + llegadas.reduce((s, l) => s + (f >= l ? Math.abs(asienta(t, l / FPS, 9, 14, 9)) : 0), 0);
  const W: Pt = { x: CUENCO_W.x, y: CUENCO_W.y + dy };
  const cuenco = mano('v3e-q8-cuenco', [0, 0], 0, 1, 'cuenco');
  const sinPulgar = cuenco.slice(0, -1), pulgarC = cuenco.slice(-1);
  const brazoC: Pieza[] = [{ nombre: 'brazo-c', valor: 'luz', formas: [cap([-170, 70], 19, [2, 0], 15)] }];
  // el puño y su antebrazo (sube hacia arriba a la derecha, fuera de cuadro)
  const puno = mano('v3e-q8-puno', [-24, 0], 0, -1, 'agarra');
  const muneca = puno8Mundo([-24, 0], g);
  const dirBrazo = ((g + 180 + 30) * Math.PI) / 180;
  const codo: Pt = { x: muneca.x + 1400 * Math.cos(dirBrazo), y: muneca.y + 1400 * Math.sin(dirBrazo) };
  const boca = puno8Mundo(BOCA8, g);
  const mundoCuenco = (p: P): Pt => ({ x: W.x + SC * p[0], y: W.y + SC * p[1] });
  const kRot = tramo(f, BQ.cuatro, 10, 'ligero');
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} /></Fondo>
      {/* el antebrazo del puño (detrás) */}
      <line x1={codo.x} y1={codo.y} x2={muneca.x} y2={muneca.y} stroke={TINTA.tinta} strokeWidth={15 * SM * 2 + 8} strokeLinecap="round" />
      <line x1={codo.x} y1={codo.y} x2={muneca.x} y2={muneca.y} stroke={TINTA.luz} strokeWidth={15 * SM * 2} strokeLinecap="round" />
      <g transform={`translate(${PUNO8.x} ${PUNO8.y}) rotate(${g.toFixed(3)}) scale(${SM})`}>
        <FiguraPlana fig={{ piezas: [...CHUSPA8, ...puno], anclas: {} }} />
      </g>
      {/* las monedas en el aire: de la boca de la chuspa al cuenco, girando */}
      {CAE8.map((c0, i) => {
        if (f < c0 || f >= c0 + DURA_CAE8) return null;
        const k = tramo(f, c0, DURA_CAE8, 'tenso');
        const destino = mundoCuenco(PILA_L(i));
        const x = mix(boca.x, destino.x, k), y = mix(boca.y, destino.y, k);
        const ry = MONEDA_RY * SC * (0.4 + 2.2 * Math.abs(Math.sin(k * Math.PI * 1.6 + i)));
        return (
          <ellipse key={i} cx={x} cy={y} rx={MONEDA_RX * SC} ry={Math.min(MONEDA_RX * SC, ry)} fill={TINTA.luz} fillOpacity={i >= 4 ? 0.25 : 1}
            stroke={TINTA.tinta} strokeWidth={5} strokeDasharray={i >= 4 ? '14 10' : undefined} />
        );
      })}
      <g transform={`translate(${W.x.toFixed(2)} ${W.y.toFixed(2)}) scale(${SC})`}>
        <FiguraPlana fig={{ piezas: [...brazoC, ...sinPulgar], anclas: {} }} />
        {llegadas.map((l, i) => (f >= l ? <MonedaL key={i} c={PILA_L(i)} punteada={i >= 4} /> : null))}
        <FiguraPlana fig={{ piezas: pulgarC, anclas: {} }} />
      </g>
      <Rotulo3 id="v3e-q8-r" texto="4 a 9 pesos al año" x={240} y={1420} ancla={{ x: W.x + SC * 26, y: W.y + SC * 10 }} k={kRot} />
    </g>
  );
};

/* ═════════════════════ Q9 · «El corregidor cobraba el tributo» ═════════════════════ */
const C9T = { x: 250, y: 1060, s: 2.3, mira: 1 as const };
const C9C = { x: 800, y: 560, s: 1.25, mira: -1 as const };
const CORR9 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C9C);
const Q9: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BQ.cobraba, 16, 'pesado');
  const n = Math.max(0, Math.round(9 * (1 - tramo(f, BQ.cobraba + 2, 14, 'natural'))));
  const v = FILA_TRES[0];
  const a = armar('tributario', rigDe2('tributario', 'entrega'), { ...v.opciones, chuspa: 'cadera', monedas: n || undefined }, C9T);
  const desde = armar('tributario', rigDe2('tributario', 'entrega'), { ...v.opciones, chuspa: 'cadera', monedas: 9 }, C9T).anclas.monedas;
  const palma = CORR9.anclas.palmaD;
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
        <Con d={R(-20, 1000, 1120, 940)} fill={FONDO3.campo} linea={FONDO3.lineaMedia} ancho={3} />
      </Fondo>
      <Plana id="v3e-q9-corr" fig={CORR9.fig} c={C9C} />
      <Plana id="v3e-q9-t" fig={a.fig} c={C9T} />
      <FlechaFlujo id="v3e-q9-cobra" desde={{ x: desde.x + 20, y: desde.y - 60 }} hasta={{ x: palma.x + 10, y: palma.y + 20 }} sagita={-70} k={k}
        color={TINTA.tinta} relleno={TINTA.luz} contorno={4} anchoCinta={20} />
    </g>
  );
};

/* ═════════════════════ Q10 y Q13 · la plata sube por el camino (el encuadre de P10) ═════════════════════ */
const SUBE = 'M560 1250C600 1000 510 700 540 420C552 330 540 260 540 160';
const SUBE_LADOS = ['M280 700C330 600 470 520 540 420', 'M810 860C760 700 640 560 540 420'];
const PARTE = 0.24;
const DESVIO = (() => {
  const L = getLength(SUBE);
  const p = getPointAtLength(SUBE, PARTE * L);
  return `M${p.x.toFixed(1)} ${p.y.toFixed(1)}C${(p.x - 160).toFixed(1)} ${(p.y + 10).toFixed(1)} ${(p.x - 360).toFixed(1)} ${(p.y - 40).toFixed(1)} -60 ${(p.y + 40).toFixed(1)}`;
})();
const Camino: React.FC<{ f: number; final?: boolean }> = ({ f, final }) => {
  const k = final ? 1 : tramo(f, BQ.plata, 40, 'pesado');
  const kLados = SUBE_LADOS.map((_, i) => (final ? 1 : tramo(f, BQ.plata + 4 + 4 * i, 22, 'pesado')));
  const kDesvio = final ? tramo(f, BQ.alguien, 20, 'ligero') : 0;
  const ancho = final ? mix(22, 10, tramo(f, BQ.quedaba, 22, 'natural')) : 22;
  return (
    <g>
      <FondoProvincias />
      {PROV.map((p, i) => <path key={i} d={contornoProv(p.c, i)} fill="none" stroke={TINTA.sombra} strokeWidth={7} strokeDasharray="22 14" strokeLinecap="round" />)}
      {SUBE_LADOS.map((d, i) => <Cinta key={i} d={d} k={kLados[i]} ancho={12} punta={kLados[i] < 0.999} />)}
      <Cinta d={DESVIO} k={kDesvio} ancho={10} />
      {final ? (
        <g>
          <Cinta d={SUBE} a={0} k={PARTE + 0.002} ancho={22} punta={false} />
          <Cinta d={SUBE} a={PARTE} k={1} ancho={ancho} />
        </g>
      ) : <Cinta d={SUBE} k={k} ancho={22} />}
    </g>
  );
};

/* ═════════════════════ Q11 · «cajas reales, el tesoro del rey» ═════════════════════ */
const ARCA = { x: 540, base: 1450, w: 640, h: 330, tapa: 130 };
const RANURA: Pt = { x: ARCA.x, y: ARCA.base - ARCA.h - ARCA.tapa + 18 };
const CORONA11: Pt = { x: ARCA.x, y: ARCA.base - 120 };
const Arca: React.FC = () => {
  const { x, base, w, h, tapa } = ARCA;
  const x0 = x - w / 2, y0 = base - h;
  const tapaD = `M${x0} ${y0}C${x0} ${y0 - tapa * 1.2} ${x0 + w} ${y0 - tapa * 1.2} ${x0 + w} ${y0}Z`;
  return (
    <g strokeLinejoin="round">
      <path d={R(x0 + 20, base, w - 40, 26)} fill={TINTA.tinta} />
      <path d={R(x0, y0, w, h)} fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={6} />
      <path d={tapaD} fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={6} />
      {/* los herrajes en luz: dos fajas, el canto de la tapa y la cerradura */}
      {[x0 + w * 0.18, x0 + w * 0.82].map((bx, i) => (
        <path key={i} d={`M${bx - 16} ${base}V${y0 - 8}C${bx - 16} ${y0 - tapa * 0.7} ${bx + 16} ${y0 - tapa * 0.7} ${bx + 16} ${y0 - 8}V${base}Z`} fill="none" stroke={TINTA.luz} strokeWidth={5} />
      ))}
      <line x1={x0} y1={y0} x2={x0 + w} y2={y0} stroke={TINTA.luz} strokeWidth={6} />
      <path d={M([[RANURA.x - 70, RANURA.y - 6], [RANURA.x + 70, RANURA.y - 6], [RANURA.x + 70, RANURA.y + 6], [RANURA.x - 70, RANURA.y + 6]])} fill={TINTA.luz} />
      <path d={`M${x - 22} ${y0 + 30}h44v52h-44Z`} fill="none" stroke={TINTA.luz} strokeWidth={5} />
    </g>
  );
};
const Q11: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BQ.cajas, 16, 'pesado');
  const luz = tramo(f, BQ.rey3, 8, 'ligero');
  return (
    <g>
      <Fondo><FondoSalon cx={ARCA.x} piso={ARCA.base + 26} e={1.05} /></Fondo>
      <Arca />
      <Obj fig={CORONITA} x={CORONA11.x} y={CORONA11.y} s={1.7} apagado fondo={TINTA.tinta} />
      <Obj fig={CORONITA} x={CORONA11.x} y={CORONA11.y} s={1.7} op={luz} />
      <FlechaFlujo id="v3e-q11-entra" desde={{ x: -30, y: 620 }} hasta={{ x: RANURA.x, y: RANURA.y + 4 }} sagita={-150} k={k}
        color={TINTA.tinta} relleno={TINTA.luz} contorno={4} anchoCinta={22} />
      <Rotulo3 id="v3e-q11-r" texto="cajas reales" x={936 - medidaRotulo('cajas reales').w} y={560} ancla={{ x: ARCA.x + 170, y: ARCA.base - ARCA.h - 60 }} k={tramo(f, BQ.cajas + 3, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ Q12 · «e iba anotada en las cuentas de un libro» ═════════════════════ */
const LIBRO = { x: 540, y: 1430, s: 3.0 };
const LIBRO_FIG: Figura2 = (() => {
  const b = libro2(true, [0, 0]);
  // solo la raya de título de cada página: las filas las escribe la pluma (sin la raya de cierre de DECLARÓ)
  return { ...b, piezas: b.piezas.map((p) => (p.nombre.startsWith('pagina') ? { ...p, lineas: (p.lineas ?? []).slice(0, 1) } : p)) };
})();
const FILAS12 = [0, 1, 2, 3, 4].map((i) => ({ y: -172 + i * 26, x0: -134, x1: -30 + (i % 2 ? -14 : 0), en: BQ.anotada + i * 12, dura: 10 }));
const aLibro = (p: P): Pt => ({ x: LIBRO.x + LIBRO.s * p[0], y: LIBRO.y + LIBRO.s * p[1] });
/** la pluma: el cañón con su barba, la punta en (0, 0), inclinada hacia arriba a la derecha */
const Pluma: React.FC<{ p: Pt }> = ({ p }) => (
  <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(-52)`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0L18 -6L60 -6C120 -40 230 -40 300 -6C230 26 120 26 60 6L18 6Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M6 0L300 -4" stroke={TINTA.tinta} strokeWidth={4} fill="none" />
    {[100, 150, 200, 250].map((x) => <path key={x} d={`M${x} -2L${x + 26} -22M${x} 2L${x + 26} 20`} stroke={TINTA.tinta} strokeWidth={2.5} fill="none" />)}
  </g>
);
const Q12: React.FC<{ f: number }> = ({ f }) => {
  const activa = FILAS12.findIndex((r) => f < r.en + r.dura);
  let punta: Pt;
  if (activa === -1) {
    const ult = FILAS12[FILAS12.length - 1];
    const kSube = tramo(f, ult.en + ult.dura, 12, 'natural');
    const p0 = aLibro([ult.x1, ult.y]);
    punta = { x: p0.x + 60 * kSube, y: p0.y - 90 * kSube };
  } else {
    const r = FILAS12[activa];
    const k = tramo(f, r.en, r.dura, 'natural');
    if (f < r.en) {
      // entre fila y fila, la pluma vuelve al principio del renglón siguiente
      const prev = activa > 0 ? FILAS12[activa - 1] : null;
      const de = prev ? aLibro([prev.x1, prev.y]) : aLibro([r.x0 - 30, r.y - 40]);
      const kv = prev ? tramo(f, prev.en + prev.dura, r.en - prev.en - prev.dura, 'natural') : tramo(f, PLANOS34.Q12[0], r.en - PLANOS34.Q12[0], 'natural');
      const a = aLibro([r.x0, r.y]);
      punta = { x: mix(de.x, a.x, kv), y: mix(de.y, a.y, kv) - 20 * Math.sin(Math.PI * kv) };
    } else {
      punta = aLibro([mix(r.x0, r.x1, k), r.y]);
    }
  }
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
        <Con d={R(-20, 1180, 1120, 760)} fill={FONDO3.plaza} />
      </Fondo>
      <Obj fig={LIBRO_FIG} x={LIBRO.x} y={LIBRO.y} s={LIBRO.s} />
      <g transform={`translate(${LIBRO.x} ${LIBRO.y}) scale(${LIBRO.s})`}>
        {FILAS12.map((r, i) => {
          const k = tramo(f, r.en, r.dura, 'natural');
          return k > 0.002 ? <line key={i} x1={r.x0} y1={r.y} x2={mix(r.x0, r.x1, k)} y2={r.y} stroke={TINTA.tinta} strokeWidth={2.4} strokeLinecap="round" /> : null;
        })}
      </g>
      <Pluma p={punta} />
    </g>
  );
};

/* ═════════════════════ el montaje ═════════════════════ */
export const PlanosB3B4: React.FC<{ f: number }> = ({ f }) => {
  switch (planoQ(f)) {
    case 'Q1': return <Q1 f={f} />;
    case 'Q2': return <Q2 f={f} />;
    case 'Q3': return <Q3 f={f} />;
    case 'Q4': return <Q4 f={f} />;
    case 'Q5': return <Q5 f={f} />;
    case 'Q6': return <Q6 f={f} />;
    case 'Q7': return <Q7 f={f} />;
    case 'Q8': return <Q8 f={f} />;
    case 'Q9': return <Q9 f={f} />;
    case 'Q10': return <Camino f={f} />;
    case 'Q11': return <Q11 f={f} />;
    case 'Q12': return <Q12 f={f} />;
    default: return <Camino f={f} final />;
  }
};

/**
 * Sonido de 30–60 s (además de la voz y la música): tres acentos de acción, bajos, ninguno encima de una cifra de la voz. El
 * golpe de la vara; las monedas al caer en la mano (después de «cuatro», no encima); la pluma en «anotada». Al cobrar, un roce
 * de monedas apenas.
 */
export const SonidoB3B4: React.FC = () => (
  <>
    <Sfx nombre="golpe" en={(BQ.castigaba + 6) / FPS} fps={FPS} volumen={0.22} />
    <Sfx nombre="monedas" en={(CAE8[0] + DURA_CAE8) / FPS} fps={FPS} volumen={0.28} dura={1.4} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={(BQ.cobraba + 4) / FPS} fps={FPS} volumen={0.18} dura={0.8} />
    <Sfx nombre="higgsfield/36-pluma-a" en={BQ.anotada / FPS} fps={FPS} volumen={0.25} dura={2.0} />
  </>
);
