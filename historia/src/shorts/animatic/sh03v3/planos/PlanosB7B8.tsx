/**
 * sh03 · bloques 7 y 8 (90–120 s, cuadros 2700–3599), versión v3e: el mismo MONTAJE DE PLANOS CERCANOS CON CORTES que 0–60 s.
 * Una oración o idea por plano; el corte cae en la palabra que lo dispara; dentro del plano se mueve la acción, no la cámara
 * (ningún movimiento de cámara en el tramo). Guion de planos, fondos, bordes y motivo de cada corte:
 * `videos/shorts/ep1/sh03/v3/b7b8_v3e_planos.md`. Regla del short (Karma): NEGRO quien manda o cobra (corregidor, Castelfuerte,
 * cura), CLARO quien paga (tributarios, exentos, cacique). Lienzo de pantalla 1080 × 1920.
 *
 * Bordes: R1 (2700) entra como corte duro desde cualquier plano de los exentos; R15 deja el libro listo para el bloque 9
 * (página de la izquierda con dos rayas, sin cabecera: «COBRÓ» llega en 3618).
 */
import { clamp, mix, tramo } from '../../../../direction/anim';
import { Sfx } from '../SfxV4'; // en segundos V3: suena en V4 (retiempo.ts)
import { fuente } from '../../../../estilo/fuentes';
import { useContext } from 'react';
import { TINTA } from '../../../tinta/estilo';
import { FlechaFlujo } from '../../../tinta/Flechas';
import { FONDO3 } from '../Lima';
import { armar, medidaRotulo, Plana, Rotulo3 } from '../elenco3';
import type { Pt } from '../mundo3';
import { filaTributarios, rigDe2, type Tipo2 } from '../personajes2/elenco';
import { mezclaRig, SUELO, type Figura2, type Rig } from '../personajes2/figura';
import { libro2, padron2 } from '../personajes2/objetos2';
import { COLOR_OBJETO, FiguraPlana } from '../personajes2/Personaje2';
import { VarianteSh03 } from '../variante';
import { ROT } from '../personajes2/Rotulo2';
import { Altiplano, Con, FondoPueblo, FondoSalon, Liso, MuroMesa, R, SombraPie } from './fondos';
import { Fondo, Obj } from './PlanosB1B2';

const FPS = 30;

/* ═════════════════════ tiempos: cortes y palabras (voz/palabras.json, cuadro = round(s × 30)) ═════════════════════ */
/** el tramo que dibuja este archivo: [desde, hasta) */
export const B7B8 = [2700, 3600] as const;
export const PLANOS78 = {
  R1: [2700, 2737], R2: [2737, 2785], R3: [2785, 2850], R4: [2850, 2906], R5: [2906, 2991], R6: [2991, 3043], R7: [3043, 3107],
  R8: [3107, 3157], R9: [3157, 3235], R10: [3235, 3324], R11: [3324, 3398], R12: [3398, 3458], R13: [3458, 3498], R14: [3498, 3565],
  R15: [3565, 3600],
} as const;
type IdR = keyof typeof PLANOS78;
const planoR = (f: number): IdR => (Object.keys(PLANOS78) as IdR[]).find((k) => f >= PLANOS78[k][0] && f < PLANOS78[k][1]) ?? 'R15';

/** palabras que disparan algo dentro de los planos */
export const BR = {
  comunidad: 2701, noPodia: 2746, sacaban: 2785, amenazas: 2824, fuerza: 2863, fines: 2911, decada: 2926, castelfuerte: 3010,
  militar: 3047, contar: 3107, indios: 3127, recuento: 3164, revisita: 3204, cuantos: 3269, pagar: 3299, descubrio: 3350,
  caciques: 3416, curas: 3437, llevaban: 3482, dos: 3498, cuentas: 3507, una: 3570, anotaban: 3582,
} as const;

/* ═════════════════════ piezas comunes ═════════════════════ */
const cuelloDe = (pie: number, s: number) => pie - s * (SUELO + 14);
/** la fila con la pose de tres cuartos (la de `noPuede`): el que no puede pagar es el cuarto, sin chuspa en la mano */
const FILA_Q = filaTributarios(7, 1696, 'quieto');
const FILA_F = filaTributarios(7, 1696, 'fila');
const UNO = FILA_Q[3];
const rigNoPuede = (k: number): Rig => mezclaRig(UNO.rig, rigDe2('tributario', 'noPuede'), k);
const EXENTOS: Tipo2[] = ['muchacho', 'anciano', 'muleta', 'cacique'];
/** alto relativo de cada exento (plan §2.6: el muchacho, 0,78 del adulto) */
const ALTO_EX: Record<string, number> = { muchacho: 0.8, anciano: 0.97, muleta: 1, cacique: 1.02 };
const CINTA = { color: TINTA.tinta, relleno: TINTA.luz, contorno: 4 } as const;

/** La pluma (la misma de Q12): punta en (0, 0), inclinada hacia arriba a la derecha. */
const Pluma: React.FC<{ p: Pt; e?: number }> = ({ p, e = 1 }) => (
  <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(-52) scale(${e})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0L18 -6L60 -6C120 -40 230 -40 300 -6C230 26 120 26 60 6L18 6Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M6 0L300 -4" stroke={TINTA.tinta} strokeWidth={4} fill="none" />
    {[100, 150, 200, 250].map((x) => <path key={x} d={`M${x} -2L${x + 26} -22M${x} 2L${x + 26} 20`} stroke={TINTA.tinta} strokeWidth={2.5} fill="none" />)}
  </g>
);

/** Muro del salón y la mesa (como Q12): el libro es de la misma casa que el arca. */
const FondoMesa: React.FC<{ mesa?: number }> = ({ mesa = 1180 }) => (
  <Fondo>
    <MuroMesa borde={mesa} />
  </Fondo>
);

/** El libro abierto SIN filas: tapas, páginas y lomo; las cabeceras y las rayas las pone cada plano. */
const LIBRO_VACIO: Figura2 = (() => {
  const b = libro2(true, [0, 0]);
  return { ...b, piezas: b.piezas.map((p) => (p.nombre.startsWith('pagina') ? { ...p, lineas: [] } : p)) };
})();
/** cabecera y guía de cada columna, en unidades del libro (origen: el lomo, abajo) */
const COL = [
  { cab: [[-132, -200], [-28, -202]], guia: [[-80, -188], [-80, -34]] },
  { cab: [[28, -202], [132, -200]], guia: [[80, -188], [80, -34]] },
] as const;
const Columnas: React.FC<{ k: [number, number]; s: number }> = ({ k, s }) => (
  <g>
    {COL.map((c, i) => (k[i] > 0.002 ? (
      <g key={i}>
        <line x1={c.cab[0][0]} y1={c.cab[0][1]} x2={mix(c.cab[0][0], c.cab[1][0], k[i])} y2={mix(c.cab[0][1], c.cab[1][1], k[i])} stroke={TINTA.tinta} strokeWidth={6 / s} strokeLinecap="round" />
        <line x1={c.guia[0][0]} y1={c.guia[0][1]} x2={c.guia[1][0]} y2={mix(c.guia[0][1], c.guia[1][1], k[i])} stroke={TINTA.medio} strokeWidth={3 / s} strokeDasharray={`${8 / s} ${8 / s}`} strokeLinecap="round" />
      </g>
    ) : null))}
  </g>
);

/* ═════════════════════ R1 · «comunidad»: los exentos también pagan ═════════════════════ */
const NIVEL1 = 820;
const C1C = { x: 420, y: 330, s: 1.0 };
const CORR1 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C1C);
const PIE1 = 1780;
const EX1 = EXENTOS.map((t, i) => {
  const s = 0.86 * ALTO_EX[t];
  const c = { x: 140 + i * 238, y: cuelloDe(PIE1, s), s };
  return { c, a: armar(t, rigDe2(t, 'quieto'), { entero: true }, c) };
});
const R1: React.FC<{ f: number }> = ({ f }) => {
  const palma = CORR1.anclas.palmaD;
  return (
    <g>
      <Fondo>
        <Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} />
        <Con d={R(-20, NIVEL1, 1120, 1120)} fill={FONDO3.campo} linea={FONDO3.lineaMedia} ancho={3} />
      </Fondo>
      <defs><clipPath id="v3e-r1-nivel"><rect x={0} y={0} width={1080} height={NIVEL1} /></clipPath></defs>
      <SombraPie c={C1C} />
      <Plana id="v3e-r1-corr" fig={CORR1.fig} c={C1C} clipMundo="v3e-r1-nivel" />
      <line x1={0} y1={NIVEL1} x2={1080} y2={NIVEL1} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
      {EX1.map((g, i) => <g key={i}><SombraPie c={g.c} /><Plana id={`v3e-r1-ex${i}`} fig={g.a.fig} c={g.c} /></g>)}
      {EX1.map((g, i) => {
        const cab = g.a.anclas.cabeza;
        return (
          <FlechaFlujo key={i} id={`v3e-r1-cinta${i}`} desde={{ x: cab.x + 10, y: cab.y + 150 * g.c.s }} hasta={{ x: palma.x + 6 - i * 6, y: palma.y + 24 }}
            sagita={[-60, -30, 30, 60][i]} k={tramo(f, BR.comunidad + 2 * i, 16, 'pesado')} {...CINTA} anchoCinta={14} />
        );
      })}
    </g>
  );
};

/* ═════════════════════ R2 · «Al que no podía pagar»: las manos vacías ═════════════════════ */
const C2 = { x: 540, y: 900, s: 1.7 };
const R2: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BR.noPodia, 20, 'pesado');
  const a = armar('tributario', rigNoPuede(k), { ...UNO.opciones }, C2);
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} /></Fondo>
      <SombraPie c={C2} />
      <Plana id="v3e-r2-t" fig={a.fig} c={C2} />
    </g>
  );
};

/* ═════════════════════ el látigo (Karma 12-12) ═════════════════════ */
/**
 * Karma 12-12: la vara que se inclinaba no se entendía como amenaza. Ahora el corregidor (tinta) lleva un LÁTIGO en la mano de
 * adelante; la vara de justicia sigue en la otra (es su cargo). Nadie golpea a nadie en pantalla: el látigo se levanta en
 * «amenazas» y en «fuerza» su punta toca el SUELO delante de los pies del tributario, como antes la vara; no hay sonido
 * (guion: «no se sonoriza la violencia»). El orden lo pidió Karma: primero el arma y la amenaza, DESPUÉS sale la cinta del
 * tributo (R4), para que se lea que el tributo sale por la amenaza.
 *
 * La tralla es una cúbica de Bézier con grosor que se afina de la mano a la punta (polígono por normales).
 */
type Cubica = [Pt, Pt, Pt, Pt];
const mixPt = (a: Pt, b: Pt, k: number): Pt => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) });
const mixCub = (a: Cubica, b: Cubica, k: number): Cubica => [mixPt(a[0], b[0], k), mixPt(a[1], b[1], k), mixPt(a[2], b[2], k), mixPt(a[3], b[3], k)];
const enCub = ([p0, p1, p2, p3]: Cubica, t: number): Pt => {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
};
/** tralla de grosor w0 (en la mano) a w1 (en la punta), con un nudo de cuero al final */
const Tralla: React.FC<{ c: Cubica; w0: number; w1: number }> = ({ c, w0, w1 }) => {
  const { pulido } = useContext(VarianteSh03); // ronda 2: cuero propio con contorno de tinta; sin la bandera, tinta plana
  const cuero = pulido ? COLOR_OBJETO.cuero : TINTA.tinta;
  const N = 28;
  const pts = Array.from({ length: N + 1 }, (_, i) => enCub(c, i / N));
  const izq: Pt[] = [], der: Pt[] = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
    const w = mix(w0, w1, i / N) / 2;
    izq.push({ x: p.x - (dy / l) * w, y: p.y + (dx / l) * w });
    der.push({ x: p.x + (dy / l) * w, y: p.y - (dx / l) * w });
  });
  const d = [...izq, ...der.reverse()].map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('') + 'Z';
  const fin = pts[N];
  return (
    <g>
      {pulido ? <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" /> : null}
      <path d={d} fill={cuero} stroke={pulido ? cuero : TINTA.tinta} strokeWidth={1.5} strokeLinejoin="round" />
      {pulido ? <circle cx={fin.x} cy={fin.y} r={w1 * 1.2 + 2.5} fill={TINTA.tinta} /> : null}
      <circle cx={fin.x} cy={fin.y} r={w1 * 1.2} fill={pulido ? TINTA.tinta : cuero} />
    </g>
  );
};
/** el mango: un palo corto de tinta desde el puño, con su remate */
const Mango: React.FC<{ g: Pt; ang: number; largo: number; s: number }> = ({ g, ang, largo, s }) => {
  const { pulido } = useContext(VarianteSh03);
  const cuero = pulido ? COLOR_OBJETO.cuero : TINTA.tinta;
  return (
    <g transform={`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) rotate(${ang.toFixed(2)}) scale(${s})`}>
      {pulido ? <rect x={-25} y={-12} width={largo + 28} height={24} rx={11} fill={TINTA.tinta} /> : null}
      {pulido ? <circle cx={-22} cy={0} r={16} fill={TINTA.tinta} /> : null}
      <rect x={-22} y={-9} width={largo + 22} height={18} rx={8} fill={cuero} />
      <circle cx={-22} cy={0} r={13} fill={cuero} />
    </g>
  );
};
const puntaMango = (g: Pt, ang: number, largo: number, s: number): Pt => ({
  x: g.x + Math.cos((ang * Math.PI) / 180) * largo * s, y: g.y + Math.sin((ang * Math.PI) / 180) * largo * s,
});
/** el corregidor con el látigo: abajo (cuelga) y arriba (amenaza). La vara, quieta en la otra mano. */
const brazo = (hombro: number, codo: number): Rig['D'] => ({ hombro, codo, mano: 0, tipo: 'agarra' });
const RIG_LATIGO_BAJO: Rig = { ...rigDe2('corregidor', 'quieto'), D: brazo(78, 52) };
const RIG_LATIGO_ALTO: Rig = { ...rigDe2('corregidor', 'amenaza'), vara: 0, D: brazo(-58, -104) };

/* ═════════════════════ R3 · «sacaban igual, con amenazas»: los dos en su pueblo ═════════════════════ */
const SUELO3 = 1700;
const C3C = { x: 290, y: cuelloDe(SUELO3, 1.12), s: 1.12, mira: 1 as const };
const S3T = 1.08 * UNO.escala;
const C3T = { x: 800, y: cuelloDe(SUELO3, S3T), s: S3T, mira: -1 as const };
const T3 = armar('tributario', rigNoPuede(1), { entero: true, ...UNO.opciones }, C3T);
const R3: React.FC<{ f: number }> = ({ f }) => {
  // «sacaban»: el látigo ya está en su mano, colgando (el arma se ve desde el corte); «amenazas»: lo levanta (pesado) y la
  // tralla queda en alto, sobre el espacio entre los dos, sin tocar a nadie
  const k1 = tramo(f, BR.sacaban, 10, 'natural');
  const k2 = tramo(f, BR.amenazas - 4, 16, 'pesado');
  const rig = mezclaRig(RIG_LATIGO_BAJO, RIG_LATIGO_ALTO, k2);
  const a = armar('corregidor', rig, { entero: true }, C3C);
  const g = a.anclas.puñoD;
  const angM = mix(mix(70, 40, k1), -112, k2);
  const tip = puntaMango(g, angM, 70, C3C.s);
  const s = C3C.s;
  // tralla colgando: baja hasta el suelo y se enrosca un poco; en alto: se arquea hacia el tributario y queda en el aire
  const baja: Cubica = [tip, { x: tip.x + 40 * s, y: tip.y + 160 * s }, { x: tip.x + 120 * s, y: SUELO3 - 10 }, { x: tip.x + 30 * s, y: SUELO3 - 8 }];
  const alta: Cubica = [tip, { x: tip.x - 60 * s, y: tip.y - 150 * s }, { x: tip.x + 230 * s, y: tip.y - 230 * s }, { x: tip.x + 330 * s, y: tip.y + 30 * s }];
  const tr = mixCub(baja, alta, k2);
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={780} e={0.8} horizonte={1080} /></Fondo>
      <SombraPie c={C3C} />
      <Plana id="v3e-r3-corr" fig={a.fig} c={C3C} />
      <Tralla c={tr} w0={13 * s} w1={4 * s} />
      <Mango g={g} ang={angM} largo={70} s={s} />
      <SombraPie c={C3T} />
      <Plana id="v3e-r3-t" fig={T3.fig} c={C3T} />
    </g>
  );
};

/* ═════════════════════ R4 · «o por la fuerza»: el látigo toca el suelo; DESPUÉS sale el tributo ═════════════════════ */
const SUELO4 = 1770;
const S4 = 1.42 * UNO.escala;
const C4 = { x: 660, y: cuelloDe(SUELO4, S4), s: S4, mira: -1 as const };
const T4 = armar('tributario', rigNoPuede(1), { entero: true, ...UNO.opciones }, C4);
const R4: React.FC<{ f: number }> = ({ f }) => {
  // el látigo entra en alto desde la izquierda: la manga negra y el puño del corregidor asoman por el borde (su cuerpo queda
  // fuera de cuadro), el mango apunta arriba y la tralla se arquea y cuelga en el aire, lejos de la persona
  const entra = tramo(f, PLANOS78.R4[0], 8, 'natural');
  // «fuerza»: la punta baja de golpe al suelo delante de sus pies (tenso 5 c), sin tocarlo; y vuelve a quedar en alto
  const golpe = tramo(f, BR.fuerza - 5, 5, 'tenso');
  const vuelve = tramo(f, BR.fuerza + 8, 14, 'pesado');
  const dx = mix(-260, 0, entra);
  const puño: Pt = { x: 96 + dx, y: 600 };
  const angM = mix(-62, -48, golpe * (1 - vuelve));
  const tip = puntaMango(puño, angM, 80, 1.5);
  const tocar: Pt = { x: C4.x - 400, y: SUELO4 + 2 };
  const alto: Cubica = [tip, { x: tip.x + 150, y: tip.y - 260 }, { x: tip.x + 430, y: tip.y - 170 }, { x: tip.x + 330, y: tip.y + 170 }];
  const suelo: Cubica = [tip, { x: tip.x + 150, y: tip.y - 140 }, { x: tip.x + 160, y: tip.y + 600 }, tocar];
  const tr = mixCub(alto, suelo, golpe * (1 - vuelve));
  // el tributo: la cinta sale de sus manos vacías hacia el corregidor DESPUÉS de la amenaza (desde «fuerza» + 6, pesado 14)
  const pm: Pt = { x: (T4.anclas.palmaD.x + T4.anclas.palmaI.x) / 2, y: (T4.anclas.palmaD.y + T4.anclas.palmaI.y) / 2 + 40 };
  const hacia: Pt = { x: -40, y: 1250 };
  return (
    <g>
      <Fondo>
        <Altiplano hz={1240} />
      </Fondo>
      <ellipse cx={C4.x} cy={SUELO4 + 6} rx={150} ry={16} fill={TINTA.tinta} opacity={0.12} />
      {/* detrás de la persona: el látigo nunca pasa por encima de ella */}
      {entra > 0.002 ? (
        <g>
          <Tralla c={tr} w0={20} w1={6} />
          <line x1={puño.x - 260} y1={puño.y + 150} x2={puño.x - 20} y2={puño.y + 14} stroke={TINTA.tinta} strokeWidth={84} strokeLinecap="round" />
          <Mango g={puño} ang={angM} largo={80} s={1.5} />
          <circle cx={puño.x} cy={puño.y} r={34} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
        </g>
      ) : null}
      <Plana id="v3e-r4-t" fig={T4.fig} c={C4} />
      <FlechaFlujo id="v3e-r4-lleno" desde={pm} hasta={hacia} sagita={60} k={tramo(f, BR.fuerza + 6, 14, 'pesado')} {...CINTA} anchoCinta={16} />
    </g>
  );
};

/* ═════════════════════ R5 · «A fines de la década de 1720»: la regla del tiempo ═════════════════════ */
const REGLA = { y: 1010, x0: 96, x1: 984, a0: 1690, a1: 1740 };
/** ronda 4 (parte 2, `pulido`): la regla arranca en 1678, cuando la Corona empieza a vender el corregimiento (la parte 2 ya no
 *  dice 1696); en la V4e, 1696 como siempre */
const reglaDe = (pulido: boolean) => {
  const a0 = pulido ? 1670 : REGLA.a0, inicio = pulido ? 1678 : 1696;
  const xAnio = (a: number) => mix(REGLA.x0, REGLA.x1, (a - a0) / (REGLA.a1 - a0));
  return { a0, inicio, xAnio, LLAVE: { a: xAnio(1725), b: xAnio(1730), y: REGLA.y - 60 } };
};
const ROT_FECHA = { texto: 'fines de la década', linea2: 'de 1720' };
const ROT_FECHA_POS = { x: 936 - medidaRotulo(ROT_FECHA.texto, ROT_FECHA.linea2).w, y: 660 };
const R5: React.FC<{ f: number }> = ({ f }) => {
  const { a0, inicio, xAnio, LLAVE } = reglaDe(useContext(VarianteSh03).pulido);
  const k = tramo(f, BR.fines, 30, 'solemne');
  const xm = mix(xAnio(inicio) + 114, (LLAVE.a + LLAVE.b) / 2 - 20, k);
  const kL = tramo(f, BR.decada, 8, 'ligero');
  const llave = `M${LLAVE.a} ${LLAVE.y + 14}Q${LLAVE.a} ${LLAVE.y} ${LLAVE.a + 16} ${LLAVE.y}L${(LLAVE.a + LLAVE.b) / 2 - 8} ${LLAVE.y}L${(LLAVE.a + LLAVE.b) / 2} ${LLAVE.y - 14}L${(LLAVE.a + LLAVE.b) / 2 + 8} ${LLAVE.y}L${LLAVE.b - 16} ${LLAVE.y}Q${LLAVE.b} ${LLAVE.y} ${LLAVE.b} ${LLAVE.y + 14}`;
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={TINTA.papel} /></Fondo>
      {/* la regla: línea en valor medio, marcas por década; lo recorrido se entinta */}
      <line x1={REGLA.x0} y1={REGLA.y} x2={REGLA.x1} y2={REGLA.y} stroke={TINTA.medio} strokeWidth={10} strokeLinecap="round" />
      {[1680, 1690, 1700, 1710, 1720, 1730].filter((a) => a > a0).map((a) => <line key={a} x1={xAnio(a)} y1={REGLA.y - 36} x2={xAnio(a)} y2={REGLA.y + 36} stroke={TINTA.medio} strokeWidth={6} />)}
      {Array.from({ length: REGLA.a1 - a0 }, (_, i) => a0 + i).filter((a) => a % 10 !== 0).map((a) => <line key={a} x1={xAnio(a)} y1={REGLA.y - 14} x2={xAnio(a)} y2={REGLA.y + 14} stroke={TINTA.medio} strokeWidth={3} />)}
      <line x1={xAnio(inicio) + 114} y1={REGLA.y} x2={xm} y2={REGLA.y} stroke={TINTA.tinta} strokeWidth={16} strokeLinecap="round" />
      {/* el disco del año de partida (1696, el de la cartela del principio; en la parte 2, 1678) */}
      <circle cx={xAnio(inicio) + 30} cy={REGLA.y} r={84} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={7} />
      <text x={xAnio(inicio) + 30} y={REGLA.y + 18} textAnchor="middle" fontFamily={fuente.maquina} fontSize={52} fill={TINTA.tinta}>{inicio}</text>
      {/* la punta que recorre los años */}
      {k > 0.002 ? <path d={`M${xm + 46} ${REGLA.y}L${xm - 8} ${REGLA.y - 38}L${xm - 8} ${REGLA.y + 38}Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" /> : null}
      {kL > 0.002 ? <path d={llave} fill="none" stroke={TINTA.tinta} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${kL} 1`} /> : null}
      <Rotulo3 id="v3e-r5-r" texto={ROT_FECHA.texto} linea2={ROT_FECHA.linea2} x={ROT_FECHA_POS.x} y={ROT_FECHA_POS.y}
        ancla={{ x: (LLAVE.a + LLAVE.b) / 2, y: LLAVE.y - 18 }} k={tramo(f, BR.decada + 4, 12, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R6 y R7 · Castelfuerte ═════════════════════ */
const ROT_CAST = { texto: 'virrey Castelfuerte', linea2: '1724-1736 · militar estricto' };
const ROT_CAST_POS = { x: 936 - medidaRotulo(ROT_CAST.texto, ROT_CAST.linea2).w, y: 216 };
/** El rótulo de Castelfuerte: la primera línea y «1724-1736» con su nombre; «· militar estricto», cuando la voz lo dice. */
const RotuloCastelfuerte: React.FC<{ f: number; ancla: Pt }> = ({ f, ancla }) => {
  const { x, y } = ROT_CAST_POS;
  const { w, h } = medidaRotulo(ROT_CAST.texto, ROT_CAST.linea2);
  const k = tramo(f, BR.castelfuerte + 2, 12, 'ligero');
  const kM = tramo(f, BR.militar, 12, 'ligero');
  const x2 = x + ROT.padX + '1724-1736'.length * ROT.chico * ROT.em + 4;
  const y2 = y + ROT.padY + ROT.grande * 0.82 + 4;
  return (
    <g>
      <Rotulo3 id="v3e-r6-r" texto={ROT_CAST.texto} linea2={ROT_CAST.linea2} x={x} y={y} ancla={ancla} k={k} />
      {(() => {
        // la tapa de «· militar estricto» no pasa de lo que el rótulo ya escribió (se escribe de izquierda a derecha)
        const xa = mix(x2, x + w - ROT.borde, kM);
        const xb = Math.min(x + w - ROT.borde, x - 6 + (w + 12) * clamp((k - 0.2) / 0.8));
        return k > 0.002 && kM < 0.999 && xb > xa ? <rect x={xa} y={y2} width={xb - xa} height={y + h - ROT.borde - y2} fill={TINTA.luz} /> : null;
      })()}
    </g>
  );
};
const C6 = { x: 470, y: 930, s: 1.75, mira: 1 as const };
const CAST6 = armar('castelfuerte', rigDe2('castelfuerte', 'quieto'), {}, C6);
/** ronda 7 (parte 2, `pulido`): el virrey con su bastón de mando y galón de oro (lo que dice «virrey» y no solo «militar») */
const CAST6_AT = armar('castelfuerte', rigDe2('castelfuerte', 'quieto'), { atuendo: true }, C6);
const R6: React.FC<{ f: number }> = ({ f }) => {
  const { pulido } = useContext(VarianteSh03);
  const cast = pulido ? CAST6_AT : CAST6;
  const cab = cast.anclas.cabeza;
  return (
    <g>
      <Fondo><FondoSalon cx={C6.x + 60} piso={1720} e={1.25} /></Fondo>
      <SombraPie c={C6} op={tramo(f, PLANOS78.R6[0], 10, 'natural')} />
      <Plana id="v3e-r6-c" fig={cast.fig} c={C6} k={tramo(f, PLANOS78.R6[0], 10, 'natural')} caja={[-320, 460]} />
      <RotuloCastelfuerte f={f} ancla={{ x: cab.x + 60, y: cab.y - 150 }} />
    </g>
  );
};
const C7 = { x: 520, y: 1420, s: 4.3, mira: 1 as const };
const R7: React.FC<{ f: number }> = ({ f }) => {
  const base = rigDe2('castelfuerte', 'quieto');
  const k = tramo(f, BR.militar, 14, 'solemne');
  const rig: Rig = { ...base, cabeza: mix(base.cabeza, base.cabeza - 7, k), hombros: mix(0, -2, k), cara: { ...base.cara, cejaIn: mix(base.cara.cejaIn, base.cara.cejaIn + 2, k) } };
  const { pulido } = useContext(VarianteSh03);
  const a = armar('castelfuerte', rig, { atuendo: pulido }, C7);
  const cab = a.anclas.cabeza;
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} /></Fondo>
      <SombraPie c={C7} />
      <Plana id="v3e-r7-c" fig={a.fig} c={C7} />
      <RotuloCastelfuerte f={f} ancla={{ x: cab.x + 140, y: cab.y - 330 }} />
    </g>
  );
};

/* ═════════════════════ R8 y R10 · la fila de once y el padrón ═════════════════════ */
const PIE8 = 1290;
const S8 = 0.62;
const PASO8 = 83;
const X8 = (i: number) => 92 + i * PASO8;
const FILA11 = [
  ...FILA_F.map((v, i) => ({ tipo: 'tributario' as Tipo2, rig: v.rig, op: v.opciones, s: S8 * v.escala, x: X8(i), paga: true })),
  ...EXENTOS.map((t, j) => ({ tipo: t, rig: rigDe2(t, 'quieto'), op: {}, s: S8 * ALTO_EX[t], x: X8(7 + j), paga: false })),
].map((g) => {
  const c = { x: g.x, y: cuelloDe(PIE8, g.s), s: g.s };
  return { ...g, c, a: armar(g.tipo, g.rig, { entero: true, ...g.op }, c) };
});
/** el padrón: tira de papel bajo los pies, de x 50 a 1030 */
const PAD = { x: 50, y: PIE8 + 70, s: 980 / 760 };
const xPad = (x: number) => (x - PAD.x) / PAD.s;
/** retrasos que se acortan (la pluma cuenta cada vez más rápido) */
const CASCADA = [0, 5, 9, 12, 15, 17, 19, 21, 23, 24, 25];
const ROT_REV = { texto: 'revisita', linea2: 'recuento de indios' };
const ROT_REV_POS = { x: 96, y: 1560 };

const Fila: React.FC<{ f: number; rayas: boolean }> = ({ f, rayas }) => {
  const avance = rayas ? 1 : tramo(f, BR.contar, 20, 'natural');
  const nR = rayas ? FILA11.filter((g) => g.paga).length : 0;
  const rayasX = FILA11.slice(0, nR).map((g, i) => ({ x: xPad(g.x), k: tramo(f, BR.cuantos + i * 3, 6, 'ligero') }));
  const grueso = rayas ? tramo(f, BR.pagar, 6, 'ligero') : 0;
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      <line x1={0} y1={PIE8 + 4} x2={1080} y2={PIE8 + 4} stroke={FONDO3.lineaMedia} strokeWidth={4} />
      {FILA11.map((g, i) => <g key={i}><SombraPie c={g.c} /><Plana id={`v3e-r8-${i}`} fig={g.a.fig} c={g.c} /></g>)}
      {/* un punto de tinta sobre cada cabeza: los contaban */}
      {FILA11.map((g, i) => {
        const k = rayas ? 1 : tramo(f, BR.indios + CASCADA[i], 4, 'ligero');
        return k > 0.002 ? <circle key={i} cx={g.a.anclas.cabeza.x} cy={g.a.anclas.cabeza.y - 150 * g.s} r={10 * k} fill={TINTA.tinta} /> : null;
      })}
      <Obj fig={padron2(760, Math.max(0.001, avance))} x={PAD.x} y={PAD.y} s={PAD.s} />
      <g transform={`translate(${PAD.x} ${PAD.y}) scale(${PAD.s})`}>
        {rayasX.map((r, i) => (r.k > 0.002 ? (
          <line key={i} x1={r.x - 24} y1={10} x2={mix(r.x - 24, r.x + 24, r.k)} y2={10} stroke={TINTA.tinta} strokeWidth={mix(5, 9, grueso)} strokeLinecap="round" />
        ) : null))}
      </g>
    </g>
  );
};
const R8: React.FC<{ f: number }> = ({ f }) => <Fila f={f} rayas={false} />;
const R10: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Fila f={f} rayas />
    <Rotulo3 id="v3e-r10-r" texto={ROT_REV.texto} linea2={ROT_REV.linea2} x={ROT_REV_POS.x} y={ROT_REV_POS.y} ancla={{ x: 300, y: PAD.y + 36 * PAD.s }} k={1} />
  </g>
);

/* ═════════════════════ R9 · «Ese recuento se llamaba revisita»: el padrón de cerca ═════════════════════ */
const PAD9 = { x: 110, y: 1000, s: 3.4 };
/** una línea de escritura sin letras (no se inventa un texto de padrón): ondas cortas con su semilla fija */
const ESCRITURA9 = (() => {
  const y0 = PAD9.y - 24 * PAD9.s + 6;
  let d = `M${PAD9.x + 70} ${y0}`;
  for (let x = PAD9.x + 70; x < 1060; x += 22) {
    const a = 9 + ((x * 7) % 5);
    d += `C${x + 6} ${y0 - a} ${x + 14} ${y0 - a} ${x + 16} ${y0}S${x + 20} ${y0 + a * 0.6} ${x + 22} ${y0}`;
  }
  return d;
})();
const R9: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BR.recuento, 26, 'natural');
  const y0 = PAD9.y - 24 * PAD9.s + 6;
  const punta: Pt = k < 0.999 ? { x: mix(PAD9.x + 70, 1060, k), y: y0 + 6 * Math.sin(k * 60) } : { x: 1060 + 40 * tramo(f, BR.recuento + 26, 10, 'natural'), y: y0 - 60 * tramo(f, BR.recuento + 26, 10, 'natural') };
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      <Obj fig={padron2(760, 1)} x={PAD9.x} y={PAD9.y} s={PAD9.s} />
      {/* los puntos de la fila, ya anotados en el borde de arriba del padrón (la misma cuenta de R8, de cerca) */}
      {k > 0.002 ? <path d={ESCRITURA9} fill="none" stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`} /> : null}
      <Pluma p={punta} />
      <Rotulo3 id="v3e-r9-r" texto={ROT_REV.texto} linea2={ROT_REV.linea2} x={ROT_REV_POS.x} y={ROT_REV_POS.y} ancla={{ x: 300, y: PAD9.y + 34 * PAD9.s }} k={tramo(f, BR.revisita, 12, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R11 · EL PICO: «Y la revisita descubrió el truco» ═════════════════════ */
/*
 * El padrón está cruzado sobre el libro cerrado (la revisita ya lo tiene en la mano). En «descubrió» el padrón se desliza fuera
 * y la tapa de tinta se abre sobre el lomo mientras el libro se corre al centro: aparecen las dos páginas en luz. La mancha de
 * tinta que se vuelve luz es el cambio más grande del bloque, a propósito.
 */
const S11 = 2.5;
const PISO11 = 1520;
/** ancho de una página (unidades del libro): el libro cerrado mide eso */
const PAG = 160;
const R11: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BR.descubrio, 20, 'pesado');
  const kP = tramo(f, BR.descubrio - 2, 12, 'pesado');
  // el lomo: con el libro cerrado al centro, el lomo está a la izquierda; abierto, al centro
  const lomo = mix(540 - (PAG * S11) / 2, 540, k);
  const kDer = clamp(k * 2);
  const kIzq = clamp(k * 2 - 1);
  const alto = 224 * S11;
  return (
    <g>
      <FondoMesa mesa={1120} />
      <ellipse cx={540} cy={PISO11 + 10} rx={mix(230, 450, k)} ry={22} fill={TINTA.tinta} opacity={0.14} />
      <defs>
        <clipPath id="v3e-r11-der"><rect x={0} y={-400} width={400} height={500} /></clipPath>
        <clipPath id="v3e-r11-izq"><rect x={-400} y={-400} width={400} height={500} /></clipPath>
      </defs>
      <g transform={`translate(${lomo.toFixed(1)} ${PISO11}) scale(${S11})`}>
        {/* la mitad derecha del libro abierto (debajo de la tapa) */}
        <g clipPath="url(#v3e-r11-der)"><FiguraPlana fig={LIBRO_VACIO} /></g>
        {/* la mitad izquierda se despliega sobre el lomo después de la tapa */}
        {kIzq > 0.002 ? <g transform={`scale(${kIzq.toFixed(4)} 1)`} clipPath="url(#v3e-r11-izq)"><FiguraPlana fig={LIBRO_VACIO} /></g> : null}
        {/* la tapa de tinta, que gira sobre el lomo hasta quedar de canto */}
        {kDer < 0.999 ? (
          <g transform={`scale(${(1 - kDer).toFixed(4)} 1)`}>
            <path d={`M0 -4L${PAG + 6} -10L${PAG + 6} ${-alto / S11 - 4}L0 ${-alto / S11 + 6}Z`} fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={2} strokeLinejoin="round" />
            <path d={`M18 -28L${PAG - 14} -32L${PAG - 14} ${-alto / S11 + 22}L18 ${-alto / S11 + 26}Z`} fill="none" stroke={TINTA.luz} strokeWidth={1.4} />
          </g>
        ) : null}
      </g>
      {/* el padrón cruzado sobre el libro, que se desliza fuera */}
      <g transform={`translate(${mix(250, 980, kP).toFixed(1)} ${mix(1190, 1460, kP).toFixed(1)}) rotate(${mix(-14, 6, kP).toFixed(2)})`}>
        <FiguraPlana fig={padron2(470, 1, [60, 100, 140, 180, 220, 260, 300])} />
      </g>
    </g>
  );
};

/* ═════════════════════ R12 · «Con ayuda de caciques y curas» ═════════════════════ */
const MESA12 = 1400;
const LIB12 = { x: 540, y: 1760, s: 1.55 };
const C12A = { x: 240, y: 840, s: 1.35, mira: 1 as const };
const C12B = { x: 830, y: 1020, s: 1.35, mira: -1 as const };
const CAC12 = armar('cacique', rigDe2('cacique', 'mira'), {}, C12A);
const CURA12_V4 = armar('cura', rigDe2('cura', 'quieto'), { libro: true }, C12B);
/** ronda 9: con la cruz grande en el pecho (solo la parte 2) */
const CURA12_AT = armar('cura', rigDe2('cura', 'quieto'), { libro: true, atuendo: true }, C12B);
const Punteada: React.FC<{ a: Pt; b: Pt; k: number }> = ({ a, b, k }) => (k <= 0.002 ? null : (
  <g>
    <line x1={a.x} y1={a.y} x2={mix(a.x, b.x, k)} y2={mix(a.y, b.y, k)} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 16" />
    {k > 0.97 ? <circle cx={b.x} cy={b.y} r={8} fill={TINTA.tinta} /> : null}
  </g>
));
const R12: React.FC<{ f: number }> = ({ f }) => {
  const kA = tramo(f, BR.caciques, 10, 'natural');
  const kB = tramo(f, BR.curas, 10, 'natural');
  const CURA12 = useContext(VarianteSh03).pulido ? CURA12_AT : CURA12_V4;
  const manoA = CAC12.anclas.palmaI ?? CAC12.anclas.cabeza;
  const manoB = CURA12.anclas.breviario ?? CURA12.anclas.cabeza;
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} /></Fondo>
      <SombraPie c={C12A} op={kA} />
      <Plana id="v3e-r12-a" fig={CAC12.fig} c={C12A} k={kA} caja={[-260, 800]} />
      <SombraPie c={C12B} op={kB} />
      <Plana id="v3e-r12-b" fig={CURA12.fig} c={C12B} k={kB} caja={[-260, 900]} />
      {/* la mesa delante de los dos: el libro está sobre ella */}
      <Con d={R(-20, MESA12, 1120, 1940 - MESA12)} fill={FONDO3.plaza} />
      <Obj fig={LIBRO_VACIO} x={LIB12.x} y={LIB12.y} s={LIB12.s} />
      <g transform={`translate(${LIB12.x} ${LIB12.y}) scale(${LIB12.s})`}><Columnas k={[1, 1]} s={LIB12.s} /></g>
      <Punteada a={{ x: manoA.x + 20, y: manoA.y + 20 }} b={{ x: LIB12.x - 90 * LIB12.s, y: LIB12.y - 120 * LIB12.s }} k={tramo(f, BR.caciques + 8, 8, 'ligero')} />
      <Punteada a={{ x: manoB.x - 20, y: manoB.y + 30 }} b={{ x: LIB12.x + 90 * LIB12.s, y: LIB12.y - 120 * LIB12.s }} k={tramo(f, BR.curas + 8, 8, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R13 · «los corregidores llevaban» ═════════════════════ */
const C13 = { x: 540, y: 700, s: 1.7, mira: 1 as const };
const CORR13 = armar('corregidor', rigDe2('corregidor', 'quieto'), {}, C13);
const MESA13 = 1330;
const R13: React.FC<{ f: number }> = ({ f }) => {
  // auditoría 12-12: salía de x 1240 y su borde izquierdo (≈ 990) asomaba en el cuadro desde el corte (111,99 s V4) hasta
  // «llevaban» (112,79): un trozo de libro pegado al borde 0,8 s. Ahora espera entero fuera de cuadro (borde ≈ 1110)
  const k = tramo(f, BR.llevaban, 16, 'pesado');
  const x = mix(1360, 600, k);
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} /></Fondo>
      <SombraPie c={C13} />
      <Plana id="v3e-r13-c" fig={CORR13.fig} c={C13} />
      <Con d={R(-20, MESA13, 1120, 640)} fill={FONDO3.plaza} />
      <ellipse cx={x} cy={MESA13 + 252} rx={250} ry={18} fill={TINTA.tinta} opacity={0.14} />
      <Obj fig={LIBRO_VACIO} x={x} y={MESA13 + 250} s={1.45} />
      <g transform={`translate(${x} ${MESA13 + 250}) scale(1.45)`}><Columnas k={[1, 1]} s={1.45} /></g>
    </g>
  );
};

/* ═════════════════════ R14 · «dos cuentas»: el libro abierto, desde arriba ═════════════════════ */
const LIB14 = { x: 540, y: 1460, s: 3.0 };
const R14: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FondoMesa />
    <Obj fig={LIBRO_VACIO} x={LIB14.x} y={LIB14.y} s={LIB14.s} />
    <g transform={`translate(${LIB14.x} ${LIB14.y}) scale(${LIB14.s})`}>
      <Columnas k={[tramo(f, BR.dos + 1, 8, 'ligero'), tramo(f, BR.cuentas + 1, 8, 'ligero')]} s={LIB14.s} />
    </g>
  </g>
);

/* ═════════════════════ R15 · «En una, anotaban a los»: la página de la izquierda ═════════════════════ */
const LIB15 = { s: 5.4, x: 540 + 80 * 5.4, y: 980 + 112 * 5.4 };
const aL15 = (p: [number, number]): Pt => ({ x: LIB15.x + LIB15.s * p[0], y: LIB15.y + LIB15.s * p[1] });
const FILAS15 = [0, 1, 2].map((i) => ({ y: -176 + i * 16, x0: -118, x1: -46, en: BR.anotaban + 2 + i * 8, dura: 6 }));
const R15: React.FC<{ f: number }> = ({ f }) => {
  const entra = tramo(f, BR.una, 8, 'natural');
  const r0 = FILAS15[0];
  let punta: Pt = { x: mix(1200, aL15([r0.x0, r0.y]).x, entra), y: mix(1700, aL15([r0.x0, r0.y]).y, entra) };
  FILAS15.forEach((r, i) => {
    if (f >= r.en) {
      const k = tramo(f, r.en, r.dura, 'natural');
      punta = aL15([mix(r.x0, r.x1, k), r.y]);
      const sig = FILAS15[i + 1];
      if (sig && f >= r.en + r.dura) {
        const kv = tramo(f, r.en + r.dura, sig.en - r.en - r.dura, 'natural');
        const a = aL15([r.x1, r.y]), b = aL15([sig.x0, sig.y]);
        punta = { x: mix(a.x, b.x, kv), y: mix(a.y, b.y, kv) - 40 * Math.sin(Math.PI * kv) };
      }
    }
  });
  return (
    <g>
      <FondoMesa mesa={1700} />
      <Obj fig={LIBRO_VACIO} x={LIB15.x} y={LIB15.y} s={LIB15.s} />
      <g transform={`translate(${LIB15.x} ${LIB15.y}) scale(${LIB15.s})`}>
        <Columnas k={[1, 1]} s={LIB15.s} />
        {FILAS15.map((r, i) => {
          const k = tramo(f, r.en, r.dura, 'natural');
          return k > 0.002 ? <line key={i} x1={r.x0} y1={r.y} x2={mix(r.x0, r.x1, k)} y2={r.y} stroke={TINTA.tinta} strokeWidth={2.4} strokeLinecap="round" /> : null;
        })}
      </g>
      <Pluma p={punta} />
    </g>
  );
};

/* ═════════════════════ el montaje ═════════════════════ */
export const PlanosB7B8: React.FC<{ f: number }> = ({ f }) => {
  switch (planoR(f)) {
    case 'R1': return <R1 f={f} />;
    case 'R2': return <R2 f={f} />;
    case 'R3': return <R3 f={f} />;
    case 'R4': return <R4 f={f} />;
    case 'R5': return <R5 f={f} />;
    case 'R6': return <R6 f={f} />;
    case 'R7': return <R7 f={f} />;
    case 'R8': return <R8 f={f} />;
    case 'R9': return <R9 f={f} />;
    case 'R10': return <R10 f={f} />;
    case 'R11': return <R11 f={f} />;
    case 'R12': return <R12 f={f} />;
    case 'R13': return <R13 f={f} />;
    case 'R14': return <R14 f={f} />;
    default: return <R15 f={f} />;
  }
};

/**
 * Sonido de 90–120 s (además de la voz y la música de `ArbolSh03`). Nada en «amenazas» ni en «fuerza»: no se sonoriza la
 * violencia (guion). Un tic en la llave de la regla; las hojas del padrón al desenrollarse («contar»); la pluma de la cabecera
 * del padrón; la tapa del libro en «descubrió»; la pluma de las dos primeras rayas, corta, para que termine antes de 3600 (la
 * pluma de COBRÓ es del bloque 9).
 */
export const SonidoB7B8: React.FC = () => (
  <>
    <Sfx nombre="tic" en={(BR.decada + 6) / FPS} fps={FPS} volumen={0.11} />
    <Sfx nombre="higgsfield/33-hoja-a" en={BR.contar / FPS} fps={FPS} volumen={0.2} dura={0.8} />
    <Sfx nombre="higgsfield/36-pluma-c" en={BR.recuento / FPS} fps={FPS} volumen={0.1} dura={0.9} />
    <Sfx nombre="carpeta" en={(BR.descubrio + 2) / FPS} fps={FPS} volumen={0.22} dura={0.9} />
    <Sfx nombre="higgsfield/36-pluma-a" en={(BR.anotaban + 2) / FPS} fps={FPS} volumen={0.08} dura={0.5} />
  </>
);

