/**
 * sh03 · bloques 9 y 10 (120–150 s, cuadros 3600–4499), versión v3e: el mismo MONTAJE DE PLANOS CERCANOS CON CORTES que 0–60 s.
 * Una oración o idea por plano; el corte cae en la palabra que lo dispara; dentro del plano se mueve la acción, no la cámara (un
 * solo empuje lento, T8). Guion de planos, fondos y motivo de cada corte: `videos/shorts/ep1/sh03/v3/b9b10_v3e_planos.md`.
 * Las dos cuentas (T1–T3), EL GOLPE con su silencio (T4, el pico: el único rojo), 1812 (T5–T6) y el comerciante (T7–T11).
 * Regla del short: NEGRO quien manda o cobra (el corregidor), CLARO quien paga (el comerciante). Lienzo de pantalla 1080 × 1920.
 */
import { getInputProps } from 'remotion';
import { getLength, getPointAtLength as gpal, getTangentAtLength as gtal } from '@remotion/paths';
import { asienta, clamp, impacto, mix, tramo } from '../../../../direction/anim';
import { azar } from '../../../../direction/azar';
import { v3DeV4s } from '../retiempo';
import { Sfx } from '../SfxV4'; // en segundos V3: suena en V4 (retiempo.ts)
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { armar, medidaRotulo, Plana, Rotulo3 } from '../elenco3';
import type { Pt } from '../mundo3';
import { entrePoses2, rigDe2 } from '../personajes2/elenco';
import type { Figura2, P } from '../personajes2/figura';
import { bolsaObj, corona2, libro2, sitial2 } from '../personajes2/objetos2';
import { Con, FondoSalon, R } from './fondos';
import { Fondo, Obj } from './PlanosB1B2';

/** con `soloFiguras` (medir ocupación) la mesa y el escalón de luz no se pintan: son fondo, no figura */
const SOLO = !!(getInputProps() as { soloFiguras?: boolean }).soloFiguras;

const FPS = 30;
const getPointAtLength = (d: string, l: number): Pt => gpal(d, l) ?? { x: 0, y: 0 };
const getTangentAtLength = (d: string, l: number): Pt => gtal(d, l) ?? { x: 1, y: 0 };

/* ═════════════════════ tiempos: cortes y palabras (voz/palabras.json, cuadro = round(s × 30)) ═════════════════════ */
export const INICIO_B9B10 = 3600;
export const FIN_B9B10 = 4500;
export const PLANOS910 = {
  T1: [3600, 3648], T2: [3648, 3757], T3: [3757, 3817], T4: [3817, 3948], T5: [3948, 4049], T6: [4049, 4136],
  T7: [4136, 4210], T8: [4210, 4299], T9: [4299, 4375], T10: [4375, 4465], T11: [4465, 4500],
} as const;
type IdT = keyof typeof PLANOS910;
const planoT = (f: number): IdT => (Object.keys(PLANOS910) as IdT[]).find((k) => f >= PLANOS910[k][0] && f < PLANOS910[k][1]) ?? 'T11';

/** palabras que disparan algo dentro de los planos */
export const BT = {
  cobraban: 3618, otra: 3657, declaraban: 3685, cajas: 3715, reales: 3740, mas: 3781, corta: 3788,
  diferencia: 3821, quedaba: 3853, corregidor: 3877, finCorregidor: 3895, cargos: 3965, a1812: 3995, cien: 4061, conde: 4097,
  compro: 4165, virreinato: 4176, francisco: 4228, villavicencio: 4286, fortuna: 4304, familia: 4336, comerciantes: 4375,
  sevilla: 4432, comprado: 4487,
} as const;

/* ═════════════════════ el libro de las dos cuentas (estado continuo de 3600 a 3948) ═════════════════════ */
/** el libro vacío: solo la raya de título de cada página (las filas, las cabeceras y la raya de cierre se escriben aquí) */
const LIBRO_VACIO: Figura2 = (() => {
  const b = libro2(true, [0, 0]);
  return { ...b, piezas: b.piezas.map((p) => (p.nombre.startsWith('pagina') ? { ...p, lineas: (p.lineas ?? []).slice(0, 1) } : p)) };
})();
const rnd = azar(1812);
/** 11 rayas en COBRÓ (izquierda) y 5 en DECLARÓ (derecha): esquemático (plan §2.9), no una cuenta real */
const FILA_Y = (i: number) => -184 + i * 16;
const COBRO = Array.from({ length: 11 }, (_, i) => ({ y: FILA_Y(i), x0: -122, x1: -44 - rnd.rango(0, 14) }));
/** DECLARÓ copia las mismas rayas (mismo largo), pero se detiene en la fila 5 */
const DECLARO = COBRO.slice(0, 5).map((r) => ({ y: r.y, x0: 40, x1: 40 + (r.x1 - r.x0) }));
const CAB = { y: -206, tam: 20, cobro: { x: -122, w: 5 * 12 }, declaro: { x: 30, w: 7 * 12 } };
/** la raya de cierre, bajo la fila 5 de DECLARÓ, y su continuación punteada a través de COBRÓ */
const CIERRE_Y = FILA_Y(4) + 9;
/** cuándo se escribe cada fila de COBRÓ (las 7 primeras ya están cuando empieza el bloque) y de DECLARÓ */
const enCobro = (i: number) => (i < 7 ? -Infinity : INICIO_B9B10 + (i - 7) * 3);
const DURA_FILA = 5;
const enDeclaro = (i: number) => BT.declaraban + 11 + i * 9;
/** el sello de las cajas reales, al pie de DECLARÓ */
const SELLO = { p: [118, -36] as P, r: 22, contacto: BT.cajas + 6 };
const CORONITA = corona2(true);

const libroEstado = (f: number) => ({
  cobro: COBRO.map((_, i) => tramo(f, enCobro(i), DURA_FILA, 'ligero')),
  cabCobro: tramo(f, BT.cobraban, 12, 'natural'),
  cabDeclaro: tramo(f, BT.declaraban, 10, 'natural'),
  declaro: DECLARO.map((_, i) => tramo(f, enDeclaro(i), DURA_FILA, 'ligero')),
  sello: tramo(f, BT.cajas, 6, 'tenso'),
  cierre: tramo(f, BT.mas, 10, 'pesado'),
  punteada: tramo(f, BT.mas + 10, 14, 'ligero'),
  atenua: tramo(f, BT.corta, 20, 'natural'),
});

type Lib = { x: number; y: number; s: number };
const aL = (L: Lib, p: P): Pt => ({ x: L.x + L.s * p[0], y: L.y + L.s * p[1] });

const Libro: React.FC<{ id: string; f: number; L: Lib }> = ({ id, f, L }) => {
  const e = libroEstado(f);
  const t = f / FPS;
  const op = 1 - 0.55 * e.atenua;
  const kS = e.sello;
  const gS = impacto(t, SELLO.contacto / FPS, 0.05);
  const fila = (r: { y: number; x0: number; x1: number }, k: number, i: number, o = 1) =>
    k > 0.002 ? <line key={i} x1={r.x0} y1={r.y} x2={mix(r.x0, r.x1, k)} y2={r.y} stroke={TINTA.tinta} strokeWidth={2.4} strokeLinecap="round" opacity={o < 0.999 ? o : undefined} /> : null;
  const cabecera = (texto: string, c: { x: number; w: number }, k: number, clip: string) => (k <= 0.002 ? null : (
    <g opacity={op < 0.999 ? op : undefined}>
      {k < 0.999 ? <defs><clipPath id={clip}><rect x={c.x - 2} y={CAB.y - 24} width={(c.w + 6) * k} height={32} /></clipPath></defs> : null}
      <text x={c.x} y={CAB.y} fontFamily={fuente.maquina} fontSize={CAB.tam} fill={TINTA.tinta} clipPath={k < 0.999 ? `url(#${clip})` : undefined}>{texto}</text>
    </g>
  ));
  return (
    <g>
      <Obj fig={LIBRO_VACIO} x={L.x} y={L.y} s={L.s} />
      <g transform={`translate(${L.x} ${L.y}) scale(${L.s})`}>
        {cabecera('COBRÓ', CAB.cobro, e.cabCobro, `${id}-cab-c`)}
        {cabecera('DECLARÓ', CAB.declaro, e.cabDeclaro, `${id}-cab-d`)}
        {/* COBRÓ: las 5 de arriba se atenúan en «corta»; las 6 que sobran quedan enteras */}
        {COBRO.map((r, i) => fila(r, e.cobro[i], i, i < 5 ? op : 1))}
        {DECLARO.map((r, i) => fila(r, e.declaro[i], 20 + i, op))}
        {/* la raya de cierre (tinta) y su continuación punteada a través de COBRÓ */}
        {e.cierre > 0.002 ? <line x1={128} y1={CIERRE_Y} x2={mix(128, 34, e.cierre)} y2={CIERRE_Y} stroke={TINTA.tinta} strokeWidth={3.2} strokeLinecap="round" /> : null}
        {e.punteada > 0.002 ? <line x1={34} y1={CIERRE_Y} x2={mix(34, -130, e.punteada)} y2={CIERRE_Y} stroke={TINTA.tinta} strokeWidth={2.4} strokeDasharray="5 4" /> : null}
        {/* el sello de la coronita: cae desde arriba (se pasa de tamaño y vuelve; no se deforma) */}
        {kS > 0.002 ? (
          <g transform={`translate(${SELLO.p[0]} ${SELLO.p[1]}) scale(${(mix(1.5, 1, kS) * (gS.sx * 0.5 + 0.5)).toFixed(4)}) rotate(-8)`} opacity={clamp(kS * 3) * (op * 0.4 + 0.6)}>
            <circle cx={0} cy={0} r={SELLO.r} fill="none" stroke={TINTA.tinta} strokeWidth={2.6} />
            <circle cx={0} cy={0} r={SELLO.r - 4} fill="none" stroke={TINTA.tinta} strokeWidth={1} />
            <g transform="translate(0 9) scale(0.33)"><FiguraSimple fig={CORONITA} /></g>
          </g>
        ) : null}
      </g>
    </g>
  );
};
/** la coronita sin colocar (dentro de un grupo ya escalado) */
const FiguraSimple: React.FC<{ fig: Figura2 }> = ({ fig }) => <Obj fig={fig} x={0} y={0} s={1} />;

/** la pluma: el cañón con su barba, la punta en (0, 0), inclinada hacia arriba a la derecha (la de Q12) */
const Pluma: React.FC<{ p: Pt; e?: number }> = ({ p, e = 1 }) => (
  <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(-52) scale(${e})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0L18 -6L60 -6C120 -40 230 -40 300 -6C230 26 120 26 60 6L18 6Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M6 0L300 -4" stroke={TINTA.tinta} strokeWidth={4} fill="none" />
    {[100, 150, 200, 250].map((x) => <path key={x} d={`M${x} -2L${x + 26} -22M${x} 2L${x + 26} 20`} stroke={TINTA.tinta} strokeWidth={2.5} fill="none" />)}
  </g>
);

/** la mesa: el muro del salón arriba y el tablero abajo, liso */
const Mesa: React.FC<{ borde: number }> = ({ borde }) => (
  <Fondo>
    <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
    <Con d={R(-20, borde, 1120, 1960 - borde)} fill={FONDO3.plaza} />
  </Fondo>
);

/** punta de la pluma (en unidades del libro) mientras escribe una fila: va de x0 a x1 */
const enFila = (r: { y: number; x0: number; x1: number }, k: number): P => [mix(r.x0, r.x1, k), r.y];
/** un viaje en arco entre dos puntos del libro (la pluma levantada) */
const viaje = (a: P, b: P, k: number, alto = 18): P => [mix(a[0], b[0], k), mix(a[1], b[1], k) - alto * Math.sin(Math.PI * k)];
const LEVANTADA = (p: P, k: number): P => [p[0] + 14 * k, p[1] - 30 * k];

/* ═════════════════════ T1 · «…indios que cobraban»: la página de COBRÓ ═════════════════════ */
const L1: Lib = { x: 900, y: 1640, s: 4.4 };
const puntaT1 = (f: number): P => {
  const ult = COBRO[10];
  if (f < enCobro(10) + DURA_FILA) {
    const i = clamp(7 + Math.floor((f - INICIO_B9B10) / 3), 7, 10);
    return enFila(COBRO[i], tramo(f, enCobro(i), DURA_FILA, 'ligero'));
  }
  const ini: P = [CAB.cobro.x, CAB.y + 4];
  if (f < BT.cobraban) return viaje([ult.x1, ult.y], ini, tramo(f, enCobro(10) + DURA_FILA, BT.cobraban - enCobro(10) - DURA_FILA, 'natural'), 40);
  const k = tramo(f, BT.cobraban, 12, 'natural');
  const fin: P = [CAB.cobro.x + CAB.cobro.w * k, CAB.y + 4];
  return LEVANTADA(fin, tramo(f, BT.cobraban + 12, 10, 'natural'));
};
const T1: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Mesa borde={500} />
    <Libro id="b910-t1" f={f} L={L1} />
    <Pluma p={aL(L1, puntaT1(f))} />
  </g>
);

/* ═════════════════════ T2 · «En la otra, a los que declaraban ante las cajas reales»: el libro abierto ═════════════════════ */
const L2: Lib = { x: 540, y: 1305, s: 3.0 };
const puntaT2 = (f: number): P => {
  const sobreCobro: P = LEVANTADA([CAB.cobro.x + CAB.cobro.w, CAB.y + 4], 1);
  const iniD: P = [CAB.declaro.x, CAB.y + 4];
  if (f < BT.otra) return sobreCobro;
  if (f < BT.declaraban) return viaje(sobreCobro, iniD, tramo(f, BT.otra, 14, 'natural'), 30);
  const kCab = tramo(f, BT.declaraban, 10, 'natural');
  if (f < BT.declaraban + 10) return [CAB.declaro.x + CAB.declaro.w * kCab, CAB.y + 4];
  // copia: fila por fila, y entre filas vuelve al principio de la siguiente
  for (let i = 0; i < DECLARO.length; i++) {
    const r = DECLARO[i];
    const a = enDeclaro(i);
    if (f < a) {
      const de: P = i === 0 ? [CAB.declaro.x + CAB.declaro.w, CAB.y + 4] : [DECLARO[i - 1].x1, DECLARO[i - 1].y];
      const desde = i === 0 ? BT.declaraban + 10 : enDeclaro(i - 1) + DURA_FILA;
      return viaje(de, [r.x0, r.y], tramo(f, desde, a - desde, 'natural'), 8);
    }
    if (f < a + DURA_FILA) return enFila(r, tramo(f, a, DURA_FILA, 'ligero'));
  }
  // la copia se detiene en la fila 5: la pluma se queda y en «reales» (fin) se levanta
  const ult = DECLARO[4];
  return LEVANTADA([ult.x1, ult.y], tramo(f, BT.reales, 12, 'natural'));
};
const T2: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Mesa borde={520} />
    <Libro id="b910-t2" f={f} L={L2} />
    <Pluma p={aL(L2, puntaT2(f))} e={0.9} />
  </g>
);

/* ═════════════════════ T3 · «La segunda era más corta»: el pie de las dos columnas ═════════════════════ */
const L3: Lib = { x: 560, y: 1300, s: 4.0 };
const puntaT3 = (f: number): P | null => {
  if (f < BT.mas) return null;
  if (f < BT.mas + 10) return [mix(128, 34, tramo(f, BT.mas, 10, 'pesado')), CIERRE_Y];
  if (f < BT.mas + 24) return [mix(34, -130, tramo(f, BT.mas + 10, 14, 'ligero')), CIERRE_Y];
  const k = tramo(f, BT.mas + 24, 10, 'natural');
  return k >= 0.999 ? null : LEVANTADA([-130, CIERRE_Y], k * 4);
};
const T3: React.FC<{ f: number }> = ({ f }) => {
  const p = puntaT3(f);
  return (
    <g>
      <Mesa borde={300} />
      <Libro id="b910-t3" f={f} L={L3} />
      {p ? <Pluma p={aL(L3, p)} /> : null}
    </g>
  );
};

/* ═════════════════════ T4 · EL PICO: «La diferencia se la quedaba el corregidor» + el silencio ═════════════════════ */
/*
 * El corregidor (tinta) detrás de su mesa, arriba a la derecha; el libro abajo a la izquierda con las 6 rayas que sobran. En
 * «diferencia» el ROJO (el primero del short) las rodea; sin levantar la pluma sale en arco hacia él mientras su mano sale de la
 * capa y se tiende; en «corregidor» la punta toca la palma. Desde 3895 (fin de «corregidor») NADA se mueve: todo se calcula
 * con el cuadro topado (el silencio de 1,6 s es de la imagen terminada).
 */
const L4: Lib = { x: 470, y: 1700, s: 3.0 };
const BORDE4 = 900;
const C4 = { x: 770, y: 563, s: 1.45, mira: -1 as const };
const rigCorr4 = (f: number) => entrePoses2('corregidor', 'quieto', 'cobra', tramo(f, BT.quedaba, 20, 'pesado'));
const PALMA4 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C4).anclas.palmaD;
/** el recuadro a mano alrededor de las filas 6–11 de COBRÓ (8 u de aire), con temblor de semilla fija, y el arco al corregidor */
const ROJO = (() => {
  const a = azar(3821);
  const j = () => a.rango(-2.5, 2.5);
  const x0 = -134, x1 = -32, y0 = FILA_Y(5) - 10, y1 = FILA_Y(10) + 10, rr = 10;
  const q = (p: P): Pt => aL(L4, [p[0] + j(), p[1] + j()]);
  const pts = {
    a: q([x1 - rr, y0]), b: q([x1, y0 + rr]), c: q([x1, y1 - rr]), d: q([x1 - rr, y1]), e: q([x0 + rr, y1]), g: q([x0, y1 - rr]),
    h: q([x0, y0 + rr]), i: q([x0 + rr, y0]), k: q([x1 - rr - 8, y0 - 2]),
  };
  const s = (p: Pt) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  const esqTR = aL(L4, [x1, y0]), esqBR = aL(L4, [x1, y1]), esqBL = aL(L4, [x0, y1]), esqTL = aL(L4, [x0, y0]);
  const caja = `M${s(pts.a)}Q${s(esqTR)} ${s(pts.b)}L${s(pts.c)}Q${s(esqBR)} ${s(pts.d)}L${s(pts.e)}Q${s(esqBL)} ${s(pts.g)}L${s(pts.h)}Q${s(esqTL)} ${s(pts.i)}L${s(pts.k)}`;
  // sin levantar la pluma: del recuadro sale hacia arriba a la derecha y cae sobre la palma del corregidor
  const palma = { x: PALMA4.x + 6, y: PALMA4.y + 26 };
  const arco = `C${(pts.k.x + 260).toFixed(1)} ${(pts.k.y - 120).toFixed(1)} ${(palma.x + 180).toFixed(1)} ${(palma.y + 260).toFixed(1)} ${palma.x.toFixed(1)} ${palma.y.toFixed(1)}`;
  const d = caja + arco;
  return { d, fCaja: getLength(caja) / getLength(d), L: getLength(d) };
})();
const kRojo = (f: number) => {
  if (f < BT.quedaba) return ROJO.fCaja * tramo(f, BT.diferencia, 32, 'solemne');
  if (f < BT.corregidor) return ROJO.fCaja + (0.97 - ROJO.fCaja) * tramo(f, BT.quedaba, 24, 'solemne');
  return 0.97 + 0.03 * tramo(f, BT.corregidor, 14, 'natural');
};
const T4: React.FC<{ f: number }> = ({ f: f0 }) => {
  const f = Math.min(f0, BT.finCorregidor);
  const t = f / FPS;
  const k = kRojo(f);
  const kCab = tramo(f, BT.corregidor + 4, 12, 'tenso');
  const p = getPointAtLength(ROJO.d, k * ROJO.L), tg = getTangentAtLength(ROJO.d, k * ROJO.L);
  const ang = (Math.atan2(tg.y, tg.x) * 180) / Math.PI;
  // la mano acusa el contacto (apenas: la figura baja 6 px y se asienta antes del silencio)
  const dy = f >= BT.corregidor ? Math.abs(asienta(t, BT.corregidor / FPS, 6, 14, 9)) : 0;
  const corr = armar('corregidor', rigCorr4(f), {}, { ...C4, y: C4.y + dy });
  const escalon = tramo(f, BT.diferencia, 12, 'natural');
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
      </Fondo>
      <defs>
        <radialGradient id="b910-t4-escalon" cx={0.42} cy={0.55} r={0.75}>
          <stop offset={0.25} stopColor={TINTA.sombra} stopOpacity={0} />
          <stop offset={1} stopColor={TINTA.sombra} stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <Plana id="b910-t4-corr" fig={corr.fig} c={{ ...C4, y: C4.y + dy }} />
      {SOLO ? null : <Con d={R(-20, BORDE4, 1120, 1960 - BORDE4)} fill={FONDO3.plaza} />}
      {escalon > 0.002 && !SOLO ? <rect x={0} y={0} width={1080} height={1920} fill="url(#b910-t4-escalon)" opacity={escalon} /> : null}
      <Libro id="b910-t4" f={f} L={L4} />
      {/* orla de luz bajo el rojo: sobre la pared en sombra el rojo solo da 2:1 (medido); con la orla, 5,4:1 contra luz */}
      {k > 0.002 ? (
        <path d={ROJO.d} fill="none" stroke={TINTA.luz} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`} />
      ) : null}
      {k > 0.002 ? (
        <path d={ROJO.d} fill="none" stroke={TINTA.rojo} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`} />
      ) : null}
      {kCab > 0.002 ? (
        <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(2)})`}>
          <path d={`M${-40 * kCab} ${-24 * kCab}L4 0L${-40 * kCab} ${24 * kCab}`} fill="none" stroke={TINTA.luz} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${-40 * kCab} ${-24 * kCab}L4 0L${-40 * kCab} ${24 * kCab}`} fill="none" stroke={TINTA.rojo} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
};

/* ═════════════════════ T5 · «La venta de cargos duró hasta 1812»: la regla ═════════════════════ */
const REGLA = { y: 1120, x0: 150, x1: 930, a0: 1696, a1: 1812 };
const xAnio = (a: number) => REGLA.x0 + ((a - REGLA.a0) / (REGLA.a1 - REGLA.a0)) * (REGLA.x1 - REGLA.x0);
/** etiquetas en blanco que cuelgan detrás del marcador: cualitativas (la venta siguió), no una por año ni por cargo */
const ETQS = [1706, 1719, 1733, 1748, 1764, 1779, 1796].map((a, i) => ({ x: xAnio(a), i }));
const SITIAL_LUZ = sitial2(true);
const SITIAL_APAGADO = sitial2(false);
const kMarcador = (f: number) => tramo(f, BT.cargos, 60, 'solemne');
const Texto: React.FC<{ x: number; y: number; texto: string; k: number; tam?: number; ancla?: 'start' | 'end' | 'middle'; id: string; color?: string }> = ({
  x, y, texto, k, tam = 52, ancla = 'start', id, color = TINTA.tinta,
}) => {
  if (k <= 0.002) return null;
  const w = texto.length * tam * 0.6;
  const x0 = ancla === 'start' ? x : ancla === 'end' ? x - w : x - w / 2;
  return (
    <g>
      {k < 0.999 ? <defs><clipPath id={id}><rect x={x0 - 4} y={y - tam} width={(w + 8) * k} height={tam * 1.4} /></clipPath></defs> : null}
      <text x={x0} y={y} fontFamily={fuente.maquina} fontSize={tam} fill={color} clipPath={k < 0.999 ? `url(#${id})` : undefined}>{texto}</text>
    </g>
  );
};
/** etiqueta chica en blanco (la del precio, sin cifra), colgada de un hilo; (x, y) = el punto de donde cuelga */
const EtiquetaBlanca: React.FC<{ x: number; y: number; giro: number; e?: number }> = ({ x, y, giro, e = 1 }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${giro.toFixed(2)}) scale(${e})`}>
    <line x1={0} y1={0} x2={0} y2={34} stroke={TINTA.tinta} strokeWidth={3} />
    <path d="M0 30L22 44V96H-22V44Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={0} cy={48} r={5} fill={FONDO3.ocre} stroke={TINTA.tinta} strokeWidth={2.5} />
  </g>
);
const T5: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const xm = mix(REGLA.x0, REGLA.x1, kMarcador(f));
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      {/* el sitial chico en 1696: el primer cargo comprado */}
      <Obj fig={SITIAL_LUZ} x={REGLA.x0 + 10} y={REGLA.y - 10} s={0.95} />
      {/* lo que falta, punteado; lo recorrido, tinta */}
      <line x1={xm} y1={REGLA.y} x2={REGLA.x1} y2={REGLA.y} stroke={TINTA.sombra} strokeWidth={6} strokeDasharray="14 12" opacity={tramo(f, BT.a1812 - 4, 8, 'ligero')} />
      <line x1={REGLA.x0} y1={REGLA.y} x2={xm} y2={REGLA.y} stroke={TINTA.tinta} strokeWidth={10} strokeLinecap="round" />
      {ETQS.map((q) => {
        const pasa = BT.cargos + 60 * ((q.x - REGLA.x0) / (REGLA.x1 - REGLA.x0)) ** 0.7;
        if (xm < q.x - 2) return null;
        const k = tramo(f, pasa, 6, 'ligero');
        return <g key={q.i} opacity={clamp(k * 2)}><EtiquetaBlanca x={q.x} y={REGLA.y} giro={asienta(t, pasa / FPS, 9, 9, 3.5) + (q.i % 2 ? 2 : -2)} e={1.6} /></g>;
      })}
      <circle cx={REGLA.x0} cy={REGLA.y} r={20} fill={TINTA.tinta} />
      <Texto id="b910-t5-1696" x={REGLA.x0 - 54} y={REGLA.y + 270} texto="1696" k={1} tam={72} />
      {/* 1812: se escribe con la voz, antes de que llegue el marcador (el destino se anuncia) */}
      <Texto id="b910-t5-1812" x={REGLA.x1} y={REGLA.y + 270} texto="1812" k={tramo(f, BT.a1812, 8, 'ligero')} ancla="end" tam={72} />
      {kMarcador(f) >= 0.999 ? <line x1={REGLA.x1} y1={REGLA.y - 40} x2={REGLA.x1} y2={REGLA.y + 40} stroke={TINTA.tinta} strokeWidth={10} strokeLinecap="round" /> : null}
      {/* el marcador */}
      <path d={`M${xm} ${REGLA.y - 20}l-24 -44h48Z`} fill={TINTA.tinta} />
    </g>
  );
};

/* ═════════════════════ T6 · «más de cien años después del conde de Cañete» ═════════════════════ */
const REGLA6 = { y: 400, x0: 150 };
const C6 = { x: 360, y: 1000 + 92 * 1.9, s: 1.9 };
const COM6 = armar('comerciante', rigDe2('comerciante', 'quieto'), { bolsa: { abre: 0, lleno: 0 } }, C6);
const ROT_CONDE = 'el conde de Cañete';
const T6: React.FC<{ f: number }> = ({ f }) => {
  const kLlave = tramo(f, BT.cien, 14, 'ligero');
  const cab = COM6.anclas.cabeza;
  const ly = REGLA6.y - 60;
  const llave = `M${REGLA6.x0} ${ly + 26}Q${REGLA6.x0} ${ly} ${REGLA6.x0 + 30} ${ly}H${600}Q${630} ${ly} ${640} ${ly - 26}Q${650} ${ly} ${680} ${ly}H1120`;
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      <line x1={REGLA6.x0} y1={REGLA6.y} x2={1100} y2={REGLA6.y} stroke={TINTA.tinta} strokeWidth={9} strokeLinecap="round" />
      <circle cx={REGLA6.x0} cy={REGLA6.y} r={18} fill={TINTA.tinta} />
      <Texto id="b910-t6-1696" x={REGLA6.x0 - 54} y={REGLA6.y + 120} texto="1696" k={1} tam={72} />
      {kLlave > 0.002 ? <path d={llave} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${kLlave} 1`} /> : null}
      <Texto id="b910-t6-116" x={640} y={ly - 50} texto="116 años" k={tramo(f, BT.cien + 4, 10, 'ligero')} ancla="middle" tam={72} />
      <Plana id="b910-t6-com" fig={COM6.fig} c={C6} k={tramo(f, BT.conde, 12, 'natural')} caja={[-260, 920]} />
      <Rotulo3 id="b910-t6-r" texto={ROT_CONDE} x={936 - medidaRotulo(ROT_CONDE).w} y={600} ancla={{ x: cab.x + 70, y: cab.y - 60 }}
        k={tramo(f, BT.conde + 2, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ T7 · V4: «¿Y qué pasó con él?» (V3: «¿Y el comerciante que compró el virreinato?») ═════════════════════ */
/**
 * V4 (Karma 12-12): la pregunta ya no nombra el virreinato, así que el sitial NO se enciende aquí (se enciende en R2, con «virrey»):
 * el plano es el comerciante (él) junto al sitial apagado con su precio, y la etiqueta se mece en «pasó» (V4 135,20 s) en lugar de
 * «compró». El cuadro V3 de la palabra nueva sale de `retiempo.ts`.
 */
// «pasó» = 139,033 s con la apertura V4c del 2026-12-13 (+2,100 s); 136,933 desde los silencios del 2026-12-12; antes 135,20
const PASO_V4 = v3DeV4s(139.033);
const S7 = { x: 790, y: 1560, s: 1.0 };
const C7 = { x: 280, y: 640 + 92 * 1.45, s: 1.45 };
const COM7 = armar('comerciante', rigDe2('comerciante', 'quieto'), { bolsa: { abre: 0, lleno: 0 } }, C7);
/** la etiqueta del precio, colgada del brazo derecho del sitial */
const ETQ7 = { cuelga: { x: S7.x + 136 * S7.s, y: S7.y - 250 * S7.s }, w: 440, h: 88, tam: 48 };
const EtiquetaPrecio: React.FC<{ giro: number }> = ({ giro }) => {
  const { cuelga, w, h, tam } = ETQ7;
  return (
    <g transform={`translate(${cuelga.x} ${cuelga.y}) rotate(${giro.toFixed(2)})`}>
      <line x1={0} y1={0} x2={-10} y2={70} stroke={TINTA.tinta} strokeWidth={3} />
      <g transform="translate(-10 70)">
        <path d={`M0 ${h / 2}L-34 0H${-w}V${h}H-34Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={-18} cy={h / 2} r={6} fill={FONDO3.palacio} stroke={TINTA.tinta} strokeWidth={2.5} />
        <text x={-w + 22} y={h / 2 + tam * 0.36} fontFamily={fuente.maquina} fontSize={tam} fill={TINTA.tinta}>250 000 pesos</text>
      </g>
    </g>
  );
};
const T7: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  return (
    <g>
      <Fondo><FondoSalon cx={S7.x} piso={S7.y} e={1.05} /></Fondo>
      <Obj fig={SITIAL_APAGADO} x={S7.x} y={S7.y} s={S7.s} />
      <EtiquetaPrecio giro={-2 + asienta(t, PASO_V4 / FPS, 3, 8, 3.2)} />
      <Plana id="b910-t7-com" fig={COM7.fig} c={C7} />
    </g>
  );
};

/* ═════════════════════ T8 · «Se llamaba Francisco Núñez de Villavicencio»: la cara ═════════════════════ */
const C8 = { x: 440, y: 760 + 91.6 * 3.2, s: 3.2 };
const COM8 = armar('comerciante', rigDe2('comerciante', 'espera'), { bolsa: { abre: 0, lleno: 0 } }, C8);
const ROT_NOMBRE = { texto: 'Francisco Núñez', linea2: 'de Villavicencio' };
const T8: React.FC<{ f: number }> = ({ f }) => {
  const t0 = PLANOS910.T8[0];
  // el único empuje lento del tramo: hacia la cara (nombrar a la persona)
  const e = 1 + 0.04 * tramo(f, t0, PLANOS910.T8[1] - t0, 'natural');
  const cab = COM8.anclas.cabeza;
  const ancla = { x: 540 + (cab.x + 40 - 540) * e, y: 700 + (cab.y + 250 - 700) * e };
  return (
    <g>
      <g transform={`translate(540 700) scale(${e.toFixed(5)}) translate(-540 -700)`}>
        <Fondo><rect x={-100} y={-100} width={1280} height={2120} fill={FONDO3.palacio} /></Fondo>
        <Plana id="b910-t8-com" fig={COM8.fig} c={C8} />
      </g>
      <Rotulo3 id="b910-t8-r" texto={ROT_NOMBRE.texto} linea2={ROT_NOMBRE.linea2} x={936 - medidaRotulo(ROT_NOMBRE.texto, ROT_NOMBRE.linea2).w} y={1520}
        ancla={ancla} k={tramo(f, BT.francisco - 4, BT.villavicencio - 10 - BT.francisco + 4, 'ligero')} />
      {/* auditoría 12-12: terminaba de escribirse en el fin de «Villavicencio» (4286) y el plano corta en 4299: 0,43 s entero para 33 c.
          Termina en 4276 (a mitad de la palabra): 0,77 s entero, y 2,1 s en pantalla escribiéndose al paso de la voz */}
    </g>
  );
};

/* ═════════════════════ T9 · «Su fortuna venía de la familia de su madre»: la bolsa ═════════════════════ */
const S9 = 4.5;
const BOLSA9: Pt = { x: 540, y: 1330 };
const T9: React.FC<{ f: number }> = ({ f }) => {
  const lleno = tramo(f, BT.fortuna, 14, 'natural');
  const c = { x: BOLSA9.x + 45.2 * S9, y: BOLSA9.y - 250 * S9, s: S9 };
  const a = armar('comerciante', rigDe2('comerciante', 'quieto'), { bolsa: { abre: 0, lleno } }, c);
  const cuello = { x: a.anclas.puñoD.x - 30, y: a.anclas.puñoD.y - 40 };
  const kHilo = tramo(f, BT.familia, 16, 'ligero');
  const hilo = `M${cuello.x.toFixed(1)} ${cuello.y.toFixed(1)}C${cuello.x - 120} ${cuello.y - 160} ${180} ${300} -60 ${120}`;
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} /></Fondo>
      <Plana id="b910-t9-com" fig={a.fig} c={c} />
      {kHilo > 0.002 ? <path d={hilo} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${kHilo} 1`} /> : null}
    </g>
  );
};

/* ═════════════════════ T10 · «comerciantes flamencos asentados en Sevilla»: la ficha ═════════════════════ */
const FICHA10 = { x: 110, y: 360, w: 860, h: 190, tam: 56, rot: -1.5 };
const BOLSA_LLENA = bolsaObj('llena');
const B10 = { x: 700, y: 1600, s: 3.2 };
const T10: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const cae = BT.comerciantes + 3;
  const kCae = tramo(f, BT.comerciantes, 6, 'tenso');
  const g = impacto(t, cae / FPS, 0.025);
  const kChi = tramo(f, cae - 1, 4, 'tenso');
  const kHilo = tramo(f, cae + 2, 10, 'ligero');
  const chinche = { x: FICHA10.x + FICHA10.w / 2, y: FICHA10.y + 20 };
  const boca = { x: B10.x, y: B10.y - 140 * B10.s };
  const ata = { x: FICHA10.x + FICHA10.w - 60, y: FICHA10.y + FICHA10.h + 6 };
  const hilo = `M${boca.x} ${boca.y}C${boca.x - 40} ${boca.y - 200} ${ata.x + 60} ${ata.y + 260} ${ata.x} ${ata.y}`;
  const kSev = tramo(f, BT.sevilla, 8, 'ligero');
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} /></Fondo>
      <Obj fig={BOLSA_LLENA} x={B10.x} y={B10.y} s={B10.s} />
      <path d={hilo} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${mix(0.25, 1, kHilo)} 1`} />
      {kHilo > 0.95 ? <circle cx={ata.x} cy={ata.y} r={7} fill={TINTA.tinta} /> : null}
      <g transform={`translate(${chinche.x} ${chinche.y - 60 * (1 - kCae)}) rotate(${(FICHA10.rot + asienta(t, cae / FPS, 1.6, 9, 2.4)).toFixed(3)}) scale(${g.sx.toFixed(4)} ${g.sy.toFixed(4)}) translate(${-FICHA10.w / 2} -20)`}
        opacity={clamp(kCae * 3)}>
        <rect x={5} y={5} width={FICHA10.w} height={FICHA10.h} fill={TINTA.tinta} opacity={0.25} />
        <rect x={0} y={0} width={FICHA10.w} height={FICHA10.h} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
        <text x={24} y={86} fontFamily={fuente.maquina} fontSize={FICHA10.tam} fill={TINTA.tinta}>comerciantes flamencos</text>
        {kSev > 0.002 ? (
          <g>
            {kSev < 0.999 ? <defs><clipPath id="b910-t10-sev"><rect x={20} y={110} width={280 * kSev} height={66} /></clipPath></defs> : null}
            <text x={24} y={160} fontFamily={fuente.maquina} fontSize={FICHA10.tam} fill={TINTA.sombra} clipPath={kSev < 0.999 ? 'url(#b910-t10-sev)' : undefined}>Sevilla</text>
          </g>
        ) : null}
      </g>
      {kChi > 0.002 ? (
        <g transform={`translate(${chinche.x} ${chinche.y}) scale(${mix(1.8, 1, kChi).toFixed(3)})`} opacity={clamp(kChi * 3)}>
          <circle cx={0} cy={0} r={9} fill={TINTA.tinta} />
          <circle cx={-3} cy={-3} r={3} fill={TINTA.luz} />
        </g>
      ) : null}
    </g>
  );
};

/* ═════════════════════ T11 · «Antes ya había comprado un»: la otra compra ═════════════════════ */
const C11 = { x: 380, y: 560 + 92 * 2.0, s: 2.0 };
const T11: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BT.comprado, 14, 'pesado');
  const a = armar('comerciante', entrePoses2('comerciante', 'quieto', 'paga', k), { bolsa: { abre: 'modo', lleno: 1 } }, C11);
  return (
    <g>
      <Fondo><FondoSalon cx={820} piso={1620} e={1.2} /></Fondo>
      <Plana id="b910-t11-com" fig={a.fig} c={C11} />
    </g>
  );
};

/* ═════════════════════ el montaje ═════════════════════ */
export const PlanosB9B10: React.FC<{ f: number }> = ({ f }) => {
  switch (planoT(f)) {
    case 'T1': return <T1 f={f} />;
    case 'T2': return <T2 f={f} />;
    case 'T3': return <T3 f={f} />;
    case 'T4': return <T4 f={f} />;
    case 'T5': return <T5 f={f} />;
    case 'T6': return <T6 f={f} />;
    case 'T7': return <T7 f={f} />;
    case 'T8': return <T8 f={f} />;
    case 'T9': return <T9 f={f} />;
    case 'T10': return <T10 f={f} />;
    default: return <T11 f={f} />;
  }
};

/**
 * Sonido de 120–150 s (además de la voz): acentos de acción bajos, ninguno encima de una cifra y NADA en el silencio
 * (3895–3948). La pluma escribe COBRÓ; copia en DECLARÓ y se detiene con la copia («después de la pluma, nada»); el sello de
 * las cajas, apenas; el roce del trazo rojo mientras rodea y viaja; un tic al llegar a 1812; la bolsa que se llena; la chinche
 * de la ficha; la bolsa llena que sube en «comprado».
 */
export const SonidoB9B10: React.FC = () => (
  <>
    <Sfx nombre="higgsfield/36-pluma-a" en={BT.cobraban / FPS} fps={FPS} volumen={0.1} dura={0.5} />
    <Sfx nombre="higgsfield/36-pluma-b" en={BT.declaraban / FPS} fps={FPS} volumen={0.1} dura={(BT.reales - BT.declaraban) / FPS} />
    <Sfx nombre="higgsfield/37-sello-d-seco" en={SELLO.contacto / FPS} fps={FPS} volumen={0.14} />
    <Sfx nombre="higgsfield/36-pluma-c" en={BT.diferencia / FPS} fps={FPS} volumen={0.12} dura={(BT.corregidor - BT.diferencia) / FPS} />
    <Sfx nombre="tic" en={(BT.cargos + 60) / FPS} fps={FPS} volumen={0.1} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={(BT.fortuna + 2) / FPS} fps={FPS} volumen={0.14} dura={0.7} />
    <Sfx nombre="higgsfield/34-chinche-c" en={(BT.comerciantes + 3) / FPS} fps={FPS} volumen={0.22} />
    <Sfx nombre="saco" en={(BT.comprado + 2) / FPS} fps={FPS} volumen={0.12} dura={0.5} />
  </>
);
