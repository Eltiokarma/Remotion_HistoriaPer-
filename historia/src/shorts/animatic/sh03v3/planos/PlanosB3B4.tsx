/**
 * sh03 · bloques 3 y 4 (30–60 s, cuadros 907–1799), versión v3e: el mismo MONTAJE DE PLANOS CERCANOS CON CORTES que 0–30 s.
 * Una oración o idea por plano; el corte cae en la palabra que lo dispara; dentro del plano se mueve la acción, no la cámara (un
 * solo empuje lento, Q6). Guion de planos, fondos y motivo de cada corte: `videos/shorts/ep1/sh03/v3/b3b4_v3e_planos.md`.
 * Desde 1800 sigue el mundo de la v3d, intacto. Regla del short: NEGRO quien manda o cobra (corregidor, el arca del rey), CLARO
 * quien paga (los tributarios). Lienzo de pantalla 1080 × 1920.
 */
import { getPointAtLength as gpal, getTangentAtLength as gtal, getLength } from '@remotion/paths';
import { asienta, clamp, mix, tramo } from '../../../../direction/anim';
import { Sfx } from '../SfxV4'; // en segundos V3: suena en V4 (retiempo.ts)
import { TINTA } from '../../../tinta/estilo';
import { FlechaFlujo } from '../../../tinta/Flechas';
import { FONDO3 } from '../Lima';
import { armar, medidaRotulo, Plana, Rotulo3 } from '../elenco3';
import type { Pt } from '../mundo3';
import { entrePoses2, filaTributarios, rigDe2 } from '../personajes2/elenco';
import { cap, forma, esq, linea, mano, SUELO, type Figura2, type P, type Pieza, type Rig } from '../personajes2/figura';
import { corona2, libro2 } from '../personajes2/objetos2';
import { FiguraPlana } from '../personajes2/Personaje2';
import { Con, FondoPueblo, M, R } from './fondos';
import { Fondo, FondoProvincias, Obj } from './PlanosB1B2';
import { MedallonProvincia } from '../MapaCorregimientos';
import { BOCAMINA, R_MED, VinetaGanado, VinetaMina, VinetaRecua } from './vinetasPlata';

const FPS = 30;
const getPointAtLength = (d: string, l: number): Pt => gpal(d, l) ?? { x: 0, y: 0 };
const getTangentAtLength = (d: string, l: number): Pt => gtal(d, l) ?? { x: 1, y: 0 };

/* ═════════════════════ tiempos: cortes y palabras (voz/palabras.json, cuadro = round(s × 30)) ═════════════════════ */
export const PLANOS34 = {
  Q1: [907, 955], Q2: [955, 1019], Q3: [1019, 1064], Q4: [1064, 1172], Q5: [1172, 1256], Q6: [1256, 1291], Q7: [1291, 1343],
  Q8: [1343, 1421], Q9: [1421, 1484], Q10: [1484, 1537], Q11: [1537, 1612], Q12: [1612, 1691], Q13: [1691, 1727], Q13b: [1727, 1800],
} as const;
type IdQ = keyof typeof PLANOS34;
const planoQ = (f: number): IdQ => (Object.keys(PLANOS34) as IdQ[]).find((k) => f >= PLANOS34[k][0] && f < PLANOS34[k][1]) ?? 'Q13b';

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
export const Cinta: React.FC<{ d: string; k: number; a?: number; ancho?: number; punta?: boolean }> = ({ d, k, a = 0, ancho = 22, punta = true }) => {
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

/**
 * El FLUJO de la plata dentro de una cinta (v3e·b5b6, Karma: «Q13 casi no se mueve»): puntos que suben por el trazado a velocidad
 * constante (lineal: es un caudal, no un gesto). `sep` = distancia entre puntos (px), `vel` = px por cuadro.
 */
export const Flujo: React.FC<{ d: string; f: number; ancho?: number; sep?: number; vel?: number; op?: number }> = ({ d, f, ancho = 10, sep = 64, vel = 5, op = 0.75 }) =>
  op <= 0.002 ? null : (
    <path d={d} fill="none" stroke={TINTA.sombra} strokeWidth={ancho} strokeLinecap="round" strokeDasharray={`0.1 ${sep}`}
      strokeDashoffset={(-(f * vel) % sep).toFixed(2)} opacity={op} />
  );

/** La coronita que baja a un punto (base) y se asienta. */
const Coronita: React.FC<{ f: number; en: number; base: Pt; s: number; dura?: number; peso?: 'ligero' | 'solemne' }> = ({ f, en, base, s, dura = 6, peso = 'ligero' }) => {
  if (f < en) return null;
  const t = f / FPS;
  const k = tramo(f, en, dura, peso);
  const y = mix(base.y - 70 * s, base.y, k) + (f >= en + dura ? asienta(t, (en + dura) / FPS, 4 * s, 10, 6) : 0);
  return <Obj fig={CORONITA} x={base.x} y={y} s={s} op={clamp(k * 2)} />;
};

/* ═════════════════════ Q1 y Q3 · el corregidor en su provincia (general) ═════════════════════ */
/*
 * V4c (Karma, 2026-12-13): fuera el contorno punteado inventado. «en su provincia» se dice con el MEDALLÓN del mapa de P10, de
 * cerca: Paucarcolla con su anillo (el corregimiento elegido, por el destierro de Laicacota; `MapaCorregimientos.tsx`). En «desterrar» el corregidor da la orden:
 * ceño duro, el brazo que sale de la capa y señala la salida (pose `destierra`, `personajes2/elenco.ts`).
 */
const C1 = { x: 330, y: cuelloDe(1500, 0.95), s: 0.95 };
const CORR1 = armar('corregidor', rigDe2('corregidor', 'quieto'), { entero: true }, C1);
const CAB1 = CORR1.anclas.cabeza;
const POMO_R = 16 * 1.1;
const BASE_CORONITA1: Pt = { x: CORR1.anclas.vara.x, y: CORR1.anclas.vara.y - POMO_R * C1.s + 4 };
/** el medallón de «su provincia» (cielo, arriba a la derecha, debajo del rótulo de Q3) */
const MED = { x: 790, y: 540, r: 170 };
/** destierro: de junto al corregidor hacia afuera, por el borde de abajo a la derecha (la dirección que señala su mano) */
const DESTIERRO = 'M700 1500C790 1570 890 1650 1000 1760';
const ROT_CORR = { x: 572, y: 801 };
const ROT_JUEZ = { texto: 'corregidor', linea2: 'juez y autoridad del rey' };
const ROT_JUEZ_X = 936 - medidaRotulo(ROT_JUEZ.texto, ROT_JUEZ.linea2).w;

/** «desterrar»: anticipación (recoge, natural 5 c) y la orden (destierra, tenso 7 c), que entra con la palabra; se sostiene */
const rigDestierro = (f: number): Rig => {
  const kR = tramo(f, BQ.desterrar - 6, 5, 'natural');
  const kD = tramo(f, BQ.desterrar - 1, 7, 'tenso');
  return kD > 0 ? entrePoses2('corregidor', 'recoge', 'destierra', kD) : entrePoses2('corregidor', 'quieto', 'recoge', kR);
};

const Provincia: React.FC<{ f: number; destierro?: boolean }> = ({ f, destierro }) => {
  const t = f / FPS;
  const kMed = destierro ? 1 : tramo(f, BQ.provincia, 10, 'ligero');
  const kDes = destierro ? tramo(f, BQ.desterrar + 4, 14, 'ligero') : 0;
  const L = getLength(DESTIERRO);
  const pFin = getPointAtLength(DESTIERRO, kDes * L), tg = getTangentAtLength(DESTIERRO, kDes * L);
  // la orden: el cuerpo acusa el gesto (se pasa 6 px hacia adelante y vuelve) al llegar el brazo
  const llega = BQ.desterrar + 6;
  const dx = destierro && f >= llega ? asienta(t, llega / FPS, 6, 12, 7) : 0;
  const c = destierro ? { ...C1, x: C1.x + dx } : C1;
  const fig = destierro ? armar('corregidor', rigDestierro(f), { entero: true }, c) : CORR1;
  const base = destierro ? { x: fig.anclas.vara.x, y: fig.anclas.vara.y - POMO_R * C1.s + 4 } : BASE_CORONITA1;
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={760} e={0.8} horizonte={1100} /></Fondo>
      <MedallonProvincia id={destierro ? 'v4c-q3-med' : 'v4c-q1-med'} x={MED.x} y={MED.y} r={MED.r} k={kMed} />
      <Plana id="v3e-q1-corr" fig={fig.fig} c={c} />
      {destierro ? <Coronita f={f} en={0} base={base} s={0.7 * C1.s} /> : <Coronita f={f} en={BQ.rey1} base={base} s={0.7 * C1.s} />}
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
const C2 = { x: 470, y: 700, s: 1.62 };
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
/** relleno de la silueta punteada: un paso más claro que el ocre (todavía no es nadie: no compite con el corregidor) */
const SIL4 = FONDO3.cerro;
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
      {/* v3e·b5b6 (Karma: «35–37 s casi vacío»): desde «abajo» la fila ya está, como siluetas punteadas en el suelo que se
          traza (los de abajo, todavía sin nombre); en «indio» cada una se llena con su persona, de adelante hacia atrás */}
      {[6, 5, 4, 3, 2, 1, 0].map((k) => {
        const kSil = 1; // la fila ya está en silueta al cortar: Q4 no empieza con la mitad baja vacía
        const kLleno = tramo(f, BQ.indio + RETRASO4[k], 10, 'natural');
        return (
          <g key={k}>
            {kLleno < 0.999 ? <Plana id={`v3e-q4-s${k}`} fig={FIG4[k].a.fig} c={FIG4[k].c} k={kSil} caja={[-300, 640]} apagado fondo={SIL4} /> : null}
            <Plana id={`v3e-q4-t${k}`} fig={FIG4[k].a.fig} c={FIG4[k].c} k={kLleno} caja={[-300, 640]} />
          </g>
        );
      })}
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
 * Rima con P2 (el precio): allí el comerciante vaciaba su bolsa sobre el sitial; aquí el de abajo vacía su chuspa en la palma
 * del que manda. Cuatro monedas llenas («cuatro») y cinco punteadas que completan el tope («nueve»): es un RANGO, no nueve
 * monedas (lo posible va punteado, como la bolsa esperada de P5).
 * v3e·b5b6 (Karma: «la mano parece un guante con rayas o un cepillo»): antes el puño tomaba la chuspa por el cuello y el cuerpo
 * rayado con sus flecos subía por encima del puño, como un guante. Ahora (1) el puño del que paga toma la chuspa por el FONDO,
 * con la manga clara que entra por la izquierda, y la chuspa cuelga debajo con la boca hacia la palma: se lee «mano que sostiene
 * una bolsa boca abajo»; la chuspa lleva una sola franja de rombos y ningún fleco; (2) la que recibe es la PALMA DEL CORREGIDOR,
 * del elenco (`mano` abierta, dedos simplificados), con su manga negra y el puño claro de la camisa, que entra por la derecha.
 * Al final se cierra sobre las monedas (las toma), en la pausa después de «año».
 * Sonido (Karma: «las monedas caen mientras la voz dice cuatro»): las monedas caen calladas; suena un solo tintineo entre
 * «cuatro» y «a» (45,37 s) y otro cuando la palma se cierra, en la pausa (46,9 s). Ninguno sobre una sílaba tónica.
 */
const Q8_0 = PLANOS34.Q8[0];
/** la voz: «cua-» empieza en 44,94 s (c 1348, medido en la onda; whisper decía 45,32) y «nue-» en 45,66 s (c 1370) */
const CUATRO_REAL = 1348;
const SM = 3.4;
/** la palma del corregidor: un poco más grande que el puño (está más cerca y es donde cae el dato) */
const SC = 4.2;
const PALMA8: Pt = { x: 640, y: 1330 };
/** caídas: cuatro llenas después de «cua-» (llegan 1355–1361) y cinco punteadas con «nueve» (llegan 1373–1385) */
const CAE8 = [0, 2, 4, 6, 18, 21, 24, 27, 30].map((d) => CUATRO_REAL + d);
const DURA_CAE8 = 7;
/** la palma se cierra sobre las monedas en la pausa después de «año» (46,86 s) */
const CIERRA8 = 1405;
/** el puño del que paga (centro del agarre) y su giro: la chuspa pasa de acostada a boca abajo */
const PUNO8: Pt = { x: 400, y: 470 };
const giro8 = (f: number) => mix(-72, 18, tramo(f, Q8_0, 9, 'natural'));
/** la chuspa en coordenadas del puño: el FONDO en el agarre (0, 0), el cuerpo cuelga hacia +y, la boca en +y */
export const CHUSPA8: Pieza[] = [
  { nombre: 'cuerpo', valor: 'luz', formas: [forma([[-30, -14], [30, -14], [36, 40], [30, 88], esq([22, 98]), esq([-22, 98]), [-30, 88], [-36, 40]])],
    lineas: [
      linea([[-34, 34], [34, 34]], { ancho: 1.1 }), linea([[-35, 58], [35, 58]], { ancho: 1.1 }),
      // una franja de rombos entre las dos rayas (el tejido), no rayas sueltas: ya no se lee como dedos de guante
      linea([[-30, 46], [-22, 38], [-14, 46], [-6, 38], [2, 46], [10, 38], [18, 46], [26, 38], [32, 44]].map(([x, y]) => [x, y] as P), { ancho: 0.9 }),
    ] },
  { nombre: 'boca', valor: 'luz', formas: [forma([esq([-22, 98]), esq([22, 98]), esq([28, 112]), esq([-28, 112])])] },
];
export const BOCA8: P = [0, 112];
const rotar = (p: P, g: number): P => { const a = (g * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };
const puno8Mundo = (p: P, g: number): Pt => { const q = rotar(p, g); return { x: PUNO8.x + SM * q[0], y: PUNO8.y + SM * q[1] }; };

const MONEDA_RX = 22, MONEDA_RY = 7.5;
export const MonedaL: React.FC<{ c: P; punteada?: boolean; r?: number }> = ({ c, punteada, r = 1 }) => (
  <g>
    <ellipse cx={c[0]} cy={c[1]} rx={MONEDA_RX * r} ry={MONEDA_RY * r} fill={TINTA.luz} fillOpacity={punteada ? 0.25 : 1} stroke={TINTA.tinta} strokeWidth={1.5}
      strokeDasharray={punteada ? '4 3' : undefined} />
    {punteada ? null : <ellipse cx={c[0]} cy={c[1]} rx={MONEDA_RX * 0.55 * r} ry={MONEDA_RY * 0.55 * r} fill="none" stroke={TINTA.tinta} strokeWidth={0.9} />}
  </g>
);

/**
 * La PALMA DEL CORREGIDOR (elenco: `mano` abierta, palma arriba, dedos simplificados), con la manga negra y el puño claro de la
 * camisa, entrando por la derecha. Coordenadas locales: la muñeca en (0, 0), los dedos hacia −x. `cierre` 0 → 1: la mano se
 * cierra (abierta → relajada → puño) y las monedas quedan adentro. `pila` = monedas en la palma (`punteadas` desde la quinta).
 */
const PILA_PALMA = (i: number): P => [-24 + (i % 2 ? 2.5 : -2.5), -6 - i * 5.2];
export const PalmaCorregidor: React.FC<{ id: string; x: number; y: number; s: number; pila?: number; punteadasDesde?: number; cierre?: number; rot?: number }> = ({
  id, x, y, s, pila = 0, punteadasDesde = 99, cierre = 0, rot = 0,
}) => {
  const tipo = cierre < 0.34 ? 'abierta' : cierre < 0.67 ? 'relajada' : 'agarra';
  const m = mano(`${id}-m`, [0, 0], 180, 1, tipo);
  const manga: Pieza[] = [
    { nombre: 'manga', valor: 'tinta', formas: [cap([14, 2], 19, [190, 22], 24)] },
    { nombre: 'puño-camisa', valor: 'luz', formas: [cap([4, 1], 18.5, [15, 2], 19)] },
  ];
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot}) scale(${s})`}>
      <FiguraPlana fig={{ piezas: [...manga, ...m], anclas: {} }} />
      {cierre < 0.34 ? Array.from({ length: pila }, (_, i) => <MonedaL key={i} c={PILA_PALMA(i)} punteada={i >= punteadasDesde} r={0.78} />) : null}
    </g>
  );
};
/** dónde cae la moneda i en la palma, en el mundo */
const palmaMundo = (W: Pt, s: number, i: number): Pt => { const p = PILA_PALMA(i); return { x: W.x + s * p[0], y: W.y + s * p[1] }; };

const Q8: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const g = giro8(f);
  const llegadas = CAE8.map((c) => c + DURA_CAE8);
  const n = llegadas.filter((l) => f >= l).length;
  // la palma cede con cada moneda (y queda un poco más abajo: pesa más)
  const dy = 1.6 * n + llegadas.reduce((s, l) => s + (f >= l ? Math.abs(asienta(t, l / FPS, 7, 14, 9)) : 0), 0);
  const kCierra = tramo(f, CIERRA8, 6, 'natural');
  const W: Pt = { x: PALMA8.x, y: PALMA8.y + dy + 10 * kCierra };
  // el puño del que paga y su manga clara (entra por la izquierda, desde fuera de cuadro)
  const puno = mano('v3e-q8-puno', [-24, 0], 0, -1, 'agarra');
  const muneca = puno8Mundo([-26, 0], g);
  const dirBrazo = ((g + 180) * Math.PI) / 180;
  const codo: Pt = { x: muneca.x + 900 * Math.cos(dirBrazo), y: muneca.y + 900 * Math.sin(dirBrazo) - 260 };
  const boca = puno8Mundo(BOCA8, g);
  const kRot = tramo(f, CUATRO_REAL + 2, 10, 'ligero');
  // auditoría de color (v4/auditoria_color.md §H1): la manga y la chuspa del que paga son la mayor masa clara del cuadro y se
  // llevaban la mirada (39 % del pico de saliencia, medido) mientras la voz dice la cifra; la cifra tenía 0 %. Cuando cae la
  // cuarta moneda, el que ya pagó se retira a medio valor (sigue claro: «claro quien paga») y quedan la palma, las monedas y el
  // rótulo. Solo opacidad: no cambia ningún tiempo.
  const pago = 1 - 0.5 * tramo(f, CAE8[3] + DURA_CAE8, 12, 'natural');
  const ancho = 16 * SM * 2;
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} /></Fondo>
      {/* la manga clara del que paga, con el puño de tinta del unku (como en el elenco) */}
      <g opacity={pago < 0.999 ? pago : undefined}>
        <line x1={codo.x} y1={codo.y} x2={muneca.x} y2={muneca.y} stroke={TINTA.tinta} strokeWidth={ancho + 10} strokeLinecap="round" />
        <line x1={codo.x} y1={codo.y} x2={muneca.x} y2={muneca.y} stroke={TINTA.luz} strokeWidth={ancho} strokeLinecap="round" />
        <g transform={`translate(${PUNO8.x} ${PUNO8.y}) rotate(${g.toFixed(3)}) scale(${SM})`}>
          <FiguraPlana fig={{ piezas: [...CHUSPA8, ...puno], anclas: {} }} />
        </g>
      </g>
      {/* las monedas en el aire: de la boca de la chuspa a la palma, girando (calladas: el sonido no tapa la cifra) */}
      {CAE8.map((c0, i) => {
        if (f < c0 || f >= c0 + DURA_CAE8) return null;
        const k = tramo(f, c0, DURA_CAE8, 'tenso');
        const destino = palmaMundo(W, SC, i);
        const x = mix(boca.x, destino.x, k), y = mix(boca.y, destino.y, k);
        const rx = MONEDA_RX * 0.78 * SC;
        const ry = MONEDA_RY * 0.78 * SC * (0.4 + 2.2 * Math.abs(Math.sin(k * Math.PI * 1.6 + i)));
        return (
          <ellipse key={i} cx={x} cy={y} rx={rx} ry={Math.min(rx, ry)} fill={TINTA.luz} fillOpacity={i >= 4 ? 0.25 : 1}
            stroke={TINTA.tinta} strokeWidth={5} strokeDasharray={i >= 4 ? '14 10' : undefined} />
        );
      })}
      <PalmaCorregidor id="v3e-q8-palma" x={W.x} y={W.y} s={SC} pila={n} punteadasDesde={4} cierre={kCierra} />
      <Rotulo3 id="v3e-q8-r" texto="4 a 9 pesos al año" x={96} y={1580} ancla={{ x: W.x - SC * 30, y: W.y + SC * 14 }} k={kRot} />
    </g>
  );
};

/* ═════════════════════ Q9 · «El corregidor cobraba el tributo» ═════════════════════ */
const C9T = { x: 250, y: 1060, s: 2.3, mira: 1 as const };
const C9C = { x: 800, y: 560, s: 1.25, mira: -1 as const };
const CORR9 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C9C);
const Q9: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BQ.cobraba, 16, 'pesado');
  // v3e·b5b6: desde Q8 las monedas caen en la palma del corregidor; aquí se ve quién cobra: el que pagó queda con las manos
  // vacías en cuenco y la cinta va de esas manos a la palma (la cuenta del año, no otra moneda)
  const v = FILA_TRES[0];
  const a = armar('tributario', rigDe2('tributario', 'entrega'), { ...v.opciones, chuspa: 'cadera' }, C9T);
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

/* ═════════════════════ Q13 · la plata sube por el camino (el encuadre de P10) ═════════════════════ */
/* (Hasta V4d también Q10; desde V4e, Q10 es el tablero de las viñetas, más abajo. La rama `final = false` queda sin uso.) */
const SUBE = 'M560 1250C600 1000 510 700 540 420C552 330 540 260 540 160';
const SUBE_LADOS = ['M280 700C330 600 470 520 540 420', 'M810 860C760 700 640 560 540 420'];
const Camino: React.FC<{ f: number; final?: boolean }> = ({ f, final }) => {
  const k = final ? 1 : tramo(f, BQ.plata, 40, 'pesado');
  const kLados = SUBE_LADOS.map((_, i) => (final ? 1 : tramo(f, BQ.plata + 4 + 4 * i, 22, 'pesado')));
  // v3e·b5b6: en Q13 («Pero en el camino») la cinta entera con su caudal; la rama y el adelgazamiento pasan a Q13b, de cerca
  return (
    <g>
      <FondoProvincias />
      {SUBE_LADOS.map((d, i) => <Cinta key={i} d={d} k={kLados[i]} ancho={12} punta={kLados[i] < 0.999} />)}
      <Cinta d={SUBE} k={k} ancho={22} />
      {final ? <Flujo d={SUBE} f={f} ancho={8} sep={56} vel={4} op={0.7} /> : null}
    </g>
  );
};

/* ═════════════════════ Q13b · «alguien se quedaba con una parte»: de cerca, en la horqueta ═════════════════════ */
/*
 * v3e·b5b6 (Karma: «Q13, 3,6 s, casi no se mueve»): Q13 se parte en «alguien». Q13 deja el camino entero con su caudal; Q13b
 * se acerca al tramo del medio del camino, donde la cinta es ancha y se ven los puntos de plata que suben. En «alguien» una rama
 * se despega a la izquierda y sale de cuadro (quien se la lleva no se ve: el golpe lo dirá mucho después); en «quedaba» la cinta
 * de arriba se adelgaza y le llegan la mitad de los puntos. La acción es el caudal mismo, que no se detiene.
 */
const ABAJO13 = 'M560 2000C560 1640 520 1380 540 1150';
const ARRIBA13 = 'M540 1150C556 860 528 440 540 -80';
const RAMA13 = 'M540 1150C430 1110 250 1040 -110 1010';
const Q13b: React.FC<{ f: number }> = ({ f }) => {
  const kRama = tramo(f, BQ.alguien, 18, 'ligero');
  const kFino = tramo(f, BQ.quedaba, 22, 'natural');
  const anchoArriba = mix(96, 40, kFino);
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} />
        <path d="M380 2000C380 1600 340 1300 380 1100C400 800 360 400 380 -40L700 -40C720 400 680 800 700 1100C720 1300 740 1600 740 2000Z" fill={FONDO3.camino} />
        <path d="M380 2000C380 1600 340 1300 380 1100C400 800 360 400 380 -40M700 -40C720 400 680 800 700 1100C720 1300 740 1600 740 2000" fill="none" stroke={FONDO3.caminoBorde} strokeWidth={4} />
      </Fondo>
      <Cinta d={RAMA13} k={kRama} ancho={52} />
      {kRama > 0.05 ? <Flujo d={RAMA13} f={f} ancho={12} sep={70} vel={6} op={clamp((kRama - 0.6) * 3) * 0.75} /> : null}
      <Cinta d={ABAJO13} k={1} ancho={96} punta={false} />
      <Flujo d={ABAJO13} f={f} ancho={16} sep={70} vel={6} />
      <Cinta d={ARRIBA13} k={1} ancho={anchoArriba} punta={false} />
      <Flujo d={ARRIBA13} f={f} ancho={mix(16, 12, kFino)} sep={mix(70, 140, kFino)} vel={6} />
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
/*
 * V4e · Q10 + Q11 · «y esa plata tenía que subir hasta las cajas reales, el tesoro del rey» (pedido de Karma, 2026-12-13: mostrar
 * de qué actividades salía ese dinero, no casitas y polígonos). UN TABLERO QUE ACUMULA, sin corte en «cajas»: abajo, las tres
 * viñetas de dónde salían los pesos (`vinetasPlata.tsx`: la mina, la recua de llamas, el ganado); en «plata» cada una suelta su
 * moneda; en «tenía que subir» las tres cintas se juntan en una sola que sube por la derecha; en «cajas» cae el arca (negro: quien
 * cobra) arriba y la cinta entra por la ranura; en «rey» se enciende la coronita. Al cortar a Q12 (el libro) la idea completa está a
 * la vista: actividad → pesos → cajas reales. Fuentes y [VERIFICAR]: biblia.md · «V4e». No adelanta la doble cuenta ni el robo:
 * la cinta llega entera (la rama que se desvía es de Q13b).
 */
const MED_POS: Pt[] = [{ x: 232, y: 1170 }, { x: 540, y: 1446 }, { x: 848, y: 1170 }];
/** entrada de los medallones: el de la mina ya está al cortar («esa»), los otros dos en cascada */
const MED_EN = [PLANOS34.Q10[0] - 6, PLANOS34.Q10[0] + 2, PLANOS34.Q10[0] + 5];
/** la moneda de cada viñeta, en «plata» (cascada de 3 c) */
const MONEDA_EN = [BQ.plata - 2, BQ.plata + 1, BQ.plata + 4];
const monedaDe = (i: number): Pt => ({ x: MED_POS[i].x, y: MED_POS[i].y - R_MED - 30 });
/** la horqueta donde se juntan las tres cintas */
const JUNTA: Pt = { x: 540, y: 850 };
const RAMAS10 = [0, 1, 2].map((i) => {
  const m = monedaDe(i);
  if (i === 1) return `M${m.x} ${m.y}L${JUNTA.x} ${JUNTA.y + 4}`;
  const dx = JUNTA.x - m.x;
  return `M${m.x} ${m.y}C${m.x} ${m.y - 60} ${m.x + dx * 0.55} ${JUNTA.y + 40} ${JUNTA.x} ${JUNTA.y + 4}`;
});
/** el arca, arriba, a escala; la ranura en el mundo */
const ARCA_S = 0.7;
const ARCA_BASE = 640;
/** «hasta» (V4 50,11 s → V3 1524, `retiempo.ts`): el destino se anuncia, punteado, 0,4 s antes de «cajas» (CLAUDE.md §4) */
const HASTA10 = 1524;
const RANURA10: Pt = { x: ARCA.x, y: ARCA_BASE + (RANURA.y - ARCA.base) * ARCA_S };
/** la cinta principal: sube por la derecha del arca y entra por la ranura desde arriba */
const SUBE10 = `M${JUNTA.x} ${JUNTA.y}C556 740 930 790 930 520C928 260 660 150 ${RANURA10.x} ${RANURA10.y - 6}`;
const ROT_CAJAS = { x: 96, y: 168 };
/** un peso de frente (la moneda que sale de cada actividad): disco claro con su gráfila */
const Peso: React.FC<{ x: number; y: number; op: number }> = ({ x, y, op }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={op < 0.999 ? op : undefined}>
    <circle r={28} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
    <circle r={18} fill="none" stroke={TINTA.tinta} strokeWidth={2.5} />
  </g>
);
const ARCA_SILUETA = (() => {
  const { x, base, w, h, tapa } = ARCA;
  const x0 = x - w / 2, y0 = base - h;
  return `M${x0} ${base}V${y0}C${x0} ${y0 - tapa * 1.2} ${x0 + w} ${y0 - tapa * 1.2} ${x0 + w} ${y0}V${base}Z`;
})();
const Tablero: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const kMed = MED_EN.map((en) => tramo(f, en, 7, 'ligero'));
  const kMon = MONEDA_EN.map((en) => tramo(f, en, 7, 'ligero'));
  const kRama = [0, 1, 2].map((i) => tramo(f, BQ.plata + 9 + 2 * i, 16, 'pesado'));
  // «subir»: la cinta sube con peso (35 c, de «tenía» a poco después de «cajas»); entra por la ranura después de que cae el arca
  const kSube = tramo(f, BQ.plata + 20, 35, 'pesado');
  const kArca = tramo(f, BQ.cajas, 8, 'pesado');
  const llegaArca = BQ.cajas + 8;
  const dyArca = (1 - kArca) * -60 + (f >= llegaArca ? Math.abs(asienta(t, llegaArca / FPS, 5, 14, 8)) : 0);
  const luz = tramo(f, BQ.rey3, 8, 'ligero');
  const caudal = tramo(f, BQ.plata + 20 + 35, 8, 'natural');
  const bocaPotosi: Pt = { x: MED_POS[0].x + BOCAMINA.x, y: MED_POS[0].y + BOCAMINA.y };
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      {/* el arca (quien cobra), arriba: punteada en «hasta» (el destino se anuncia), cae llena en «cajas» */}
      {kArca < 0.999 && f >= HASTA10 ? (
        <g opacity={tramo(f, HASTA10, 5, 'ligero') * (1 - kArca)} transform={`translate(${ARCA.x} ${ARCA_BASE}) scale(${ARCA_S}) translate(${-ARCA.x} ${-ARCA.base})`}>
          <path d={ARCA_SILUETA} fill="none" stroke={TINTA.tinta} strokeWidth={8} strokeDasharray="18 16" strokeLinejoin="round" />
        </g>
      ) : null}
      {kArca > 0.002 ? (
        <g opacity={clamp(kArca * 1.6)} transform={`translate(${ARCA.x} ${ARCA_BASE + dyArca}) scale(${ARCA_S}) translate(${-ARCA.x} ${-ARCA.base})`}>
          <Arca />
          <Obj fig={CORONITA} x={CORONA11.x} y={CORONA11.y} s={1.7} apagado fondo={TINTA.tinta} />
          <Obj fig={CORONITA} x={CORONA11.x} y={CORONA11.y} s={1.7} op={luz} />
        </g>
      ) : null}
      {/* las cintas: de cada moneda a la horqueta, y de ahí arriba hasta la ranura */}
      {RAMAS10.map((d, i) => <Cinta key={i} d={d} k={kRama[i]} ancho={14} punta={kRama[i] < 0.999} />)}
      <Cinta d={SUBE10} k={kSube} ancho={24} />
      <Flujo d={SUBE10} f={f} ancho={8} sep={56} vel={4} op={0.7 * caudal} />
      {RAMAS10.map((d, i) => <Flujo key={i} d={d} f={f} ancho={6} sep={48} vel={3} op={0.6 * caudal} />)}
      {/* las tres viñetas */}
      {MED_POS.map((p, i) => {
        if (kMed[i] <= 0.002) return null;
        const e = 0.86 + 0.14 * kMed[i];
        const V = [VinetaMina, VinetaRecua, VinetaGanado][i];
        return (
          <g key={i} opacity={clamp(kMed[i] * 2)} transform={`translate(${p.x} ${p.y}) scale(${e.toFixed(4)})`}>
            <V />
          </g>
        );
      })}
      {/* la moneda de cada viñeta: sale de adentro y queda sobre el aro (el peso que esa actividad da) */}
      {MED_POS.map((p, i) => {
        if (kMon[i] <= 0.002) return null;
        const m = monedaDe(i);
        const y = mix(p.y - R_MED + 30, m.y, kMon[i]) + (f >= MONEDA_EN[i] + 7 ? asienta(t, (MONEDA_EN[i] + 7) / FPS, 4, 14, 8) : 0);
        return <Peso key={i} x={m.x} y={y} op={clamp(kMon[i] * 3)} />;
      })}
      <Rotulo3 id="v4e-potosi" texto="Potosí" x={96} y={1404} ancla={bocaPotosi} k={tramo(f, BQ.plata + 2, 10, 'ligero')} />
      <Rotulo3 id="v4e-cajas" texto="cajas reales" x={ROT_CAJAS.x} y={ROT_CAJAS.y} ancla={{ x: ARCA.x - 120, y: ARCA_BASE - 150 }} k={tramo(f, BQ.cajas + 3, 10, 'ligero')} />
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
    case 'Q10': return <Tablero f={f} />;
    case 'Q11': return <Tablero f={f} />;
    case 'Q12': return <Q12 f={f} />;
    case 'Q13': return <Camino f={f} final />;
    default: return <Q13b f={f} />;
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
    {/* v3e·b5b6: las monedas caen calladas; un tintineo entre «cuatro» y «a» (el primer golpe del archivo está a +0,1 s) y
        otro cuando la palma se cierra, en la pausa después de «año». Ninguno sobre una sílaba tónica */}
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={45.27} fps={FPS} volumen={0.2} dura={0.35} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={(CIERRA8 + 1) / FPS - 0.1} fps={FPS} volumen={0.22} dura={0.4} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={(BQ.cobraba + 4) / FPS} fps={FPS} volumen={0.18} dura={0.8} />
    <Sfx nombre="higgsfield/36-pluma-a" en={BQ.anotada / FPS} fps={FPS} volumen={0.1} dura={2.0} />
  </>
);
