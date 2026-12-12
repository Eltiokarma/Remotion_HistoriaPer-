/**
 * sh03 · bloques 1 y 2 (0–30 s), versión v3e: MONTAJE DE PLANOS CERCANOS CON CORTES (decisión de Karma sobre la v3d). Cada
 * oración tiene su plano; el corte es duro y cae en la palabra que lo dispara. Dentro de cada plano se mueve la acción (poses
 * del elenco aprobado con `entrePoses2` y los pesos del canal, la bolsa, las monedas, la corona), no la cámara. Guion de planos
 * y motivo de cada corte: `videos/shorts/ep1/sh03/v3/b1b2_v3e_planos.md`. Lienzo de pantalla 1080 × 1920.
 *
 * Regla del short (Karma): NEGRO para quien manda o cobra (funcionarios, corregidor), CLARO para quien paga (comerciante).
 * `soloFiguras` (input prop): pinta los fondos de blanco para medir cuánto del cuadro ocupan figuras y objetos.
 */
import { getInputProps } from 'remotion';
import { asienta, clamp, impacto, mix, tramo } from '../../../../direction/anim';
import { Sfx } from '../../../../components/audio/Sfx';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FlechaFlujo } from '../../../tinta/Flechas';
import { FONDO3, Lima, LimaFrente } from '../Lima';
import { MapaVirreinato } from '../MapaVirreinato';
import { MAPA } from '../beats';
import { armar, Plana, Rotulo3 } from '../elenco3';
import { HORQUETA, PUERTA, SITIAL as SITIAL_MUNDO, type Pt } from '../mundo3';
import { bolsaPiezas, entrePoses2, rigDe2 } from '../personajes2/elenco';
import { mano, cap, type Figura2, type P, type Pieza } from '../personajes2/figura';
import { bolsaObj, corona2, sitial2 } from '../personajes2/objetos2';
import { FiguraPlana } from '../personajes2/Personaje2';
import { Con, FondoPlaza, FondoPueblo, FondoSalon, M, Pueblo, R } from './fondos';
import { BE, PLANOS, planoEn } from './tiempos';

const FPS = 30;
const SOLO = !!(getInputProps() as { soloFiguras?: boolean }).soloFiguras;
/** en la medición de ocupación, los fondos se pintan de blanco */
const Fondo: React.FC<{ children: React.ReactNode }> = ({ children }) => (SOLO ? <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" /> : <>{children}</>);

const SITIAL_APAGADO = sitial2(false);
const SITIAL_LUZ = sitial2(true);
const CORONA = corona2();

/** Un objeto de `objetos2` (o una figura ya armada) en (x, y) con escala s. */
const Obj: React.FC<{ fig: Figura2; x: number; y: number; s: number; op?: number; apagado?: boolean; fondo?: string }> = ({ fig, x, y, s, op = 1, apagado, fondo }) =>
  op <= 0.002 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op < 0.999 ? op : undefined}>
      <FiguraPlana fig={fig} apagado={apagado} fondo={fondo} />
    </g>
  );

/* ═════════════════════ el precio: la pila de monedas y la etiqueta (en coordenadas del sitial de P2) ═════════════════════ */
/** P2: el sitial en detalle (pie fuera de cuadro, la cresta fuera a propósito) */
const S2 = { x: 600, y: 1960, s: 3.4 };
const COJIN_Y = S2.y - 214 * S2.s;
/** la pila: 12 lugares en montículo sobre el cojín (fila de abajo primero) */
const PX = 560;
const PILA: Pt[] = [
  { x: PX, y: COJIN_Y + 8 }, { x: PX - 84, y: COJIN_Y + 14 }, { x: PX + 84, y: COJIN_Y + 12 }, { x: PX - 160, y: COJIN_Y + 20 }, { x: PX + 160, y: COJIN_Y + 18 },
  { x: PX - 42, y: COJIN_Y - 18 }, { x: PX + 42, y: COJIN_Y - 16 }, { x: PX - 120, y: COJIN_Y - 8 }, { x: PX + 122, y: COJIN_Y - 9 },
  { x: PX, y: COJIN_Y - 44 }, { x: PX - 80, y: COJIN_Y - 36 }, { x: PX + 78, y: COJIN_Y - 37 },
];
/** salida de cada moneda (cuadro): retrasos que se acortan (la bolsa se vacía cada vez más rápido) */
const SALIDA = [0, 3, 5.5, 7.5, 9, 10.3, 11.4, 12.4, 13.2, 14, 14.7, 15.3].map((d) => BE.monedas + d);
const CAIDA = 8;
const ETQ = { x: 270, y: COJIN_Y + 36, w: 610, h: 124, tam: 72, rot: -3 };

const Moneda: React.FC<{ x: number; y: number; ry?: number; r?: number }> = ({ x, y, ry = 17, r = 46 }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r} ry={ry} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <ellipse cx={x} cy={y} rx={r * 0.55} ry={ry * 0.55} fill="none" stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);

/** La etiqueta del precio, con su ojal. (x, y) = esquina superior izquierda en el lienzo de P2. */
const Etiqueta: React.FC<{ escribe?: number }> = ({ escribe = 1 }) => (
  <g>
    <path d={`M0 0H${ETQ.w}V${ETQ.h}H0Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${ETQ.w - 6} 10L${ETQ.w + 34} ${ETQ.h / 2}L${ETQ.w - 6} ${ETQ.h - 10}`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={ETQ.w + 8} cy={ETQ.h / 2} r={8} fill={FONDO3.palacio} stroke={TINTA.tinta} strokeWidth={3} />
    <text x={22} y={ETQ.h / 2 + ETQ.tam * 0.36} fontFamily={fuente.maquina} fontSize={ETQ.tam} fill={TINTA.tinta} opacity={escribe}>250 000 pesos</text>
  </g>
);

/** La pila quieta y la etiqueta asentada, en el lienzo de P2 (P3, P8 y P9 la dibujan con la escala de su sitial). */
const PilaYEtiqueta: React.FC = () => (
  <g>
    {PILA.map((p, i) => <Moneda key={i} x={p.x} y={p.y} />)}
    <g transform={`translate(${ETQ.x} ${ETQ.y}) rotate(${ETQ.rot})`}><Etiqueta /></g>
  </g>
);
/** del lienzo de P2 al de otro plano con el sitial en `S` (mismo pie, otra escala) */
const desdeP2 = (S: { x: number; y: number; s: number }) => `translate(${S.x} ${S.y}) scale(${S.s / S2.s}) translate(${-S2.x} ${-S2.y})`;

/* ═════════════════════ P0 + iris + P1 · el mapa, el anillo de Lima y el comerciante ═════════════════════ */
const C1 = { x: 400, y: 1010, s: 2.0 };
const P1: React.FC<{ f: number }> = ({ f }) => {
  // solo empieza a ofrecer (k hasta 0,7): el gesto completo lo hace la mano del plano siguiente, que es el pico
  const k = 0.7 * tramo(f, BE.paga, 20, 'pesado');
  const a = armar('comerciante', entrePoses2('comerciante', 'quieto', 'paga', k), { bolsa: { abre: 'modo', lleno: 1 } }, C1);
  const sombrero = { x: a.anclas.cabeza.x, y: a.anclas.cabeza.y - 128 * C1.s };
  return (
    <g>
      <Fondo><FondoPlaza portada={860} e={1.3} piso={1560} /></Fondo>
      <Plana id="v3e-com1" fig={a.fig} c={C1} k={tramo(f, BE.comerciante, 10, 'natural')} caja={[-260, 920]} />
      <Rotulo3 id="v3e-r-com" texto="un comerciante" x={110} y={360} ancla={sombrero} k={tramo(f, BE.comercianteRotulo, 8, 'ligero')} />
    </g>
  );
};

const Iris: React.FC<{ f: number; children: React.ReactNode }> = ({ f, children }) => {
  const k = tramo(f, BE.iris, BE.irisDura, 'natural');
  const cx = mix(MAPA.pantalla.x, 540, k), cy = mix(MAPA.pantalla.y, 960, k);
  const r = mix(MAPA.anillo, 1110, k);
  if (k >= 0.999) return <>{children}</>;
  return (
    <g>
      <MapaVirreinato f={f} opacidad={1} />
      <defs>
        <clipPath id="v3e-iris"><circle cx={cx} cy={cy} r={r} /></clipPath>
      </defs>
      <g clipPath="url(#v3e-iris)">{children}</g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={TINTA.tinta} strokeWidth={5} opacity={1 - clamp((k - 0.7) / 0.3)} />
    </g>
  );
};

/* ═════════════════════ P2 · EL PRECIO ═════════════════════ */
/** escala de la mano y la bolsa en el detalle */
const SB = 3.2;
/** la muñeca: entra por la izquierda en arco hasta (70, 660) (sigue el gesto de tender la bolsa de P1) */
const muneca = (f: number): Pt => {
  const k = tramo(f, BE.manoEntra - 8, BE.manoDura + 8, 'pesado');
  const kv = tramo(f, BE.vuelca, BE.vuelcaDura, 'natural') - tramo(f, BE.vuelve, BE.vuelveDura, 'natural');
  return { x: mix(-420, 170, k) + 30 * kv, y: mix(1100, 680, k) - 110 * Math.sin(Math.PI * k) - 20 * kv };
};
/** giro de la mano: se vuelca (+118°) y vuelve */
const giroMano = (f: number) => 118 * tramo(f, BE.vuelca, BE.vuelcaDura, 'natural') - 118 * tramo(f, BE.vuelve, BE.vuelveDura, 'natural');
/** en coordenadas locales de la mano (muñeca en 0, dedos hacia +x): la palma y la boca de la bolsa */
const PALMA: P = [30, 0];
const BOCA_L: P = [PALMA[0], PALMA[1] - 6 - 140];
const aMundo = (p: P, w: Pt, g: number): Pt => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return { x: w.x + SB * (p[0] * c - p[1] * s), y: w.y + SB * (p[0] * s + p[1] * c) };
};

const ManoBolsa: React.FC<{ f: number }> = ({ f }) => {
  const w = muneca(f);
  const g = giroMano(f);
  // la bolsa: abierta y llena hasta que se vuelca; las monedas salen por la boca (ya no se dibujan dentro); se desinfla; al
  // volver queda cerrada y aplastada
  const kSale = tramo(f, BE.monedas - 2, SALIDA[SALIDA.length - 1] - BE.monedas + 4, 'natural');
  const abre = f < BE.monedas - 2 ? 1 : mix(0.4, 0, tramo(f, BE.vuelve, BE.vuelveDura, 'natural'));
  const lleno = 1 - kSale;
  const b = bolsaPiezas([PALMA[0], PALMA[1] - 6], abre, lleno, false);
  const m = mano('v3e-mano', [6, 0], -6, -1, 'abierta');
  const sin = m.slice(0, -1), pulgar = m.slice(-1);
  // la manga va en el mundo, desde abajo a la izquierda hasta la muñeca: al volcar solo gira la mano (no el brazo)
  const codo: Pt = { x: -300, y: 1240 };
  const lx = (codo.x - w.x) / SB, ly = (codo.y - w.y) / SB;
  const largo = Math.hypot(lx, ly);
  const manga: Pieza[] = [
    { nombre: 'manga', valor: 'luz', formas: [cap([lx, ly], 30, [0, 0], 23)] },
    { nombre: 'puño', valor: 'tinta', formas: [cap([(lx / largo) * 16, (ly / largo) * 16], 19, [0, 0], 18)] },
  ];
  const fig: Figura2 = { piezas: [...sin, ...b.atras, ...b.cuerpo, ...pulgar], anclas: {} };
  return (
    <g>
      <g transform={`translate(${w.x.toFixed(2)} ${w.y.toFixed(2)}) scale(${SB})`}>
        <FiguraPlana fig={{ piezas: manga, anclas: {} }} />
      </g>
      <g transform={`translate(${w.x.toFixed(2)} ${w.y.toFixed(2)}) rotate(${g.toFixed(3)}) scale(${SB})`}>
        <FiguraPlana fig={fig} />
      </g>
    </g>
  );
};

const P2: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  // la etiqueta: cae (tenso) y golpea el cojín en c 150; se aplasta desde la base (lámina 0,035)
  const kCae = tramo(f, BE.etiquetaCae, BE.etiquetaGolpe - BE.etiquetaCae, 'tenso');
  const golpe = impacto(t, BE.etiquetaGolpe / FPS, 0.035);
  const yEtq = mix(-420, ETQ.y, kCae);
  const giroEtq = mix(-14, ETQ.rot, kCae) + asienta(t, BE.etiquetaGolpe / FPS, 2.5, 10, 5) * (f >= BE.etiquetaGolpe ? 1 : 0);
  return (
    <g>
      <Fondo>
        <FondoSalon cx={S2.x} piso={S2.y} e={2.2} />
      </Fondo>
      <Obj fig={SITIAL_APAGADO} x={S2.x} y={S2.y} s={S2.s} />
      {/* las monedas: salen de la boca de la bolsa volcada, caen (tenso) y se asientan en la pila */}
      {PILA.map((p, i) => {
        const t0 = SALIDA[i];
        if (f < t0) return null;
        const k = tramo(f, t0, CAIDA, 'tenso');
        const boca = aMundo(BOCA_L, muneca(t0), giroMano(t0));
        const x = mix(boca.x, p.x, k);
        const y = mix(boca.y, p.y, k) - 30 * Math.sin(Math.PI * k) * (i % 2 ? 1 : -0.4);
        const llega = t0 + CAIDA;
        const rebote = f >= llega ? Math.abs(asienta(t, llega / FPS, 10, 16, 9)) : 0;
        const ry = k < 1 ? 13 + 21 * Math.abs(Math.sin(k * Math.PI * (1.5 + (i % 3) * 0.4))) : 13;
        return <Moneda key={i} x={x} y={y - rebote} ry={ry} />;
      })}
      {f >= BE.etiquetaCae ? (
        <g transform={`translate(${ETQ.x} ${yEtq.toFixed(2)}) rotate(${giroEtq.toFixed(3)}) translate(${ETQ.w / 2} ${ETQ.h}) scale(${golpe.sx.toFixed(4)} ${golpe.sy.toFixed(4)}) translate(${-ETQ.w / 2} ${-ETQ.h})`}>
          <Etiqueta />
        </g>
      ) : null}
      <ManoBolsa f={f} />
    </g>
  );
};

/* ═════════════════════ P3 · «por ser virrey» ═════════════════════ */
const S3 = { x: 540, y: 1500, s: 2.1 };
const P3: React.FC<{ f: number }> = ({ f }) => {
  const luz = tramo(f, BE.virrey, 10, 'natural');
  const e = 1 + 0.05 * tramo(f, BE.empuje, BE.empujeDura, 'natural');
  const centro = { x: 540, y: 620 };
  const cresta = { x: S3.x, y: centro.y + (S3.y - 556 * S3.s - centro.y) * e };
  return (
    <g>
      <g transform={`translate(${centro.x} ${centro.y}) scale(${e.toFixed(5)}) translate(${-centro.x} ${-centro.y})`}>
        <Fondo><FondoSalon cx={S3.x} piso={S3.y} e={1.25} /></Fondo>
        <Obj fig={SITIAL_APAGADO} x={S3.x} y={S3.y} s={S3.s} />
        <Obj fig={SITIAL_LUZ} x={S3.x} y={S3.y} s={S3.s} op={luz} />
        <g transform={desdeP2(S3)}><PilaYEtiqueta /></g>
      </g>
      <Rotulo3 id="v3e-r-virrey" texto="virrey" x={S3.x - 113} y={216} ancla={{ x: cresta.x, y: cresta.y + 6 }} k={tramo(f, BE.virrey, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ P4 · «tenía su lógica» ═════════════════════ */
const C4 = { x: 330, y: 960, s: 1.5 };
const SITIAL_P4 = { x: 830, y: 1352, s: 0.36 };
const P4: React.FC<{ f: number }> = ({ f }) => {
  // la mano baja con la bolsa vacía (de la palma a colgar del puño): pesado
  const k = mix(0.45, 1, tramo(f, PLANOS.P4[0], 18, 'pesado'));
  const a = armar('comerciante', entrePoses2('comerciante', 'paga', 'quieto', k), { bolsa: { abre: 0, lleno: 0 } }, C4);
  const bolsa = { x: a.anclas.bolsa.x + 30, y: a.anclas.bolsa.y - 60 * C4.s };
  return (
    <g>
      <Fondo>
        <FondoPlaza portada={SITIAL_P4.x} e={0.9} piso={SITIAL_P4.y} />
        <Obj fig={SITIAL_LUZ} x={SITIAL_P4.x} y={SITIAL_P4.y} s={SITIAL_P4.s} />
      </Fondo>
      <Plana id="v3e-com4" fig={a.fig} c={C4} />
      <Rotulo3 id="v3e-r-inv" texto="inversión" x={600} y={1424} ancla={bolsa} k={tramo(f, BE.inversion, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ P5 · «esperaba recuperar esa plata, y más» ═════════════════════ */
const C5 = { x: 400, y: 1130, s: 2.3 };
const BOLSA_ESPERA = bolsaObj('llena');
const P5: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const kEsp = tramo(f, BE.espera, 14, 'natural');
  const a = armar('comerciante', entrePoses2('comerciante', 'quieto', 'espera', kEsp), { bolsa: { abre: 0, lleno: 0 } }, C5);
  const palma = a.anclas.palmaI;
  // la bolsa punteada baja del palacio (arriba a la derecha) a la palma, y crece ×1,8 en «más»
  const kBaja = tramo(f, BE.recuperar, BE.recuperarDura, 'pesado');
  const kMas = tramo(f, BE.mas, 12, 'natural');
  const crece = 1 + 0.8 * kMas + (f >= BE.mas + 12 ? asienta(t, (BE.mas + 12) / FPS, 0.06, 18, 8) : 0);
  const sb = 1.15 * crece;
  const x = mix(980, palma.x, kBaja), y = mix(120, palma.y - 8, kBaja) - 120 * Math.sin(Math.PI * kBaja);
  return (
    <g>
      <Fondo><FondoPlaza portada={1010} e={1.6} piso={1780} /></Fondo>
      <Plana id="v3e-com5" fig={a.fig} c={C5} />
      {f >= BE.recuperar ? <Obj fig={BOLSA_ESPERA} x={x} y={y} s={sb} apagado fondo={FONDO3.palacio} op={clamp(kBaja * 3)} /> : null}
    </g>
  );
};

/* ═════════════════════ P6 · tríptico: un funcionario por pueblo ═════════════════════ */
const PANEL = 640;
/** de abajo arriba: el orden en que entran (bottom = 0) */
const PANELES = [
  { y0: 2 * PANEL, x: 330, mira: 1 as const, pueblo: 790, espejo: false },
  { y0: PANEL, x: 760, mira: -1 as const, pueblo: 300, espejo: true },
  { y0: 0, x: 330, mira: 1 as const, pueblo: 790, espejo: false },
];
const SF = 0.8;
const P6: React.FC<{ f: number }> = ({ f }) => {
  const figs = PANELES.map((p, i) => {
    const c = { x: p.x, y: p.y0 + 330, s: SF, mira: p.mira };
    const kSube = tramo(f, BE.abajo + BE.subeRetrasos[i], 12, 'pesado');
    const a = armar('funcionario', entrePoses2('funcionario', 'quieto', 'sube', kSube), { bolsa: { abre: kSube, lleno: 1 } }, c);
    return { p, c, a, k: tramo(f, BE.funcionarios + BE.funcRetrasos[i], 10, 'natural') };
  });
  // la plata sube de talega en talega y sale por arriba (de abajo hacia Lima)
  const tope = (i: number) => ({ x: figs[i].a.anclas.bolsa.x, y: figs[i].a.anclas.bolsa.y - 150 * SF });
  const flechas = [
    { desde: tope(0), hasta: { x: figs[1].a.anclas.bolsa.x + 40, y: PANEL + 560 }, k: tramo(f, BE.abajo + 10, 16, 'pesado'), sag: -60 },
    { desde: tope(1), hasta: { x: figs[2].a.anclas.bolsa.x + 40, y: 560 }, k: tramo(f, BE.abajo + 18, 16, 'pesado'), sag: 60 },
    { desde: tope(2), hasta: { x: 560, y: -40 }, k: tramo(f, BE.abajo + 26, 18, 'pesado'), sag: -50 },
  ];
  const medio = figs[1];
  return (
    <g>
      {PANELES.map((p, i) => (
        <g key={i}>
          <Fondo><FondoPueblo y0={p.y0} alto={PANEL} pueblo={p.pueblo} espejo={p.espejo} e={0.8} horizonte={330} /></Fondo>
        </g>
      ))}
      {figs.map(({ p, c, a, k }, i) => (
        <g key={i}>
          <defs><clipPath id={`v3e-panel-${i}`}><rect x={0} y={p.y0} width={1080} height={PANEL} /></clipPath></defs>
          <g clipPath={`url(#v3e-panel-${i})`}>
            <Plana id={`v3e-func-${i}`} fig={a.fig} c={c} k={k} caja={[-260, 920]} />
          </g>
        </g>
      ))}
      {flechas.map((fl, i) => (
        <FlechaFlujo key={i} id={`v3e-plata-${i}`} desde={fl.desde} hasta={fl.hasta} sagita={fl.sag} k={fl.k} color={TINTA.tinta} relleno={TINTA.luz} contorno={4} anchoCinta={18} />
      ))}
      {/* los cortes del tríptico: tres planos, una hoja */}
      <path d={`M0 ${PANEL}H1080M0 ${2 * PANEL}H1080`} stroke={TINTA.tinta} strokeWidth={10} />
      <Rotulo3 id="v3e-r-func" texto="funcionarios" linea2="de abajo" x={96} y={PANEL + 60} ancla={{ x: medio.a.anclas.cabeza.x - 60 * SF, y: medio.a.anclas.cabeza.y }}
        k={tramo(f, BE.funcionarios + BE.funcRetrasos[1], 12, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ P7 · «Arriba, en Lima»: plano general (el mundo de la v3d) ═════════════════════ */
const E7 = { cx: 600, cy: 560, s: 1.5 };
const aP7 = (p: Pt): Pt => ({ x: (p.x - E7.cx) * E7.s + 540, y: (p.y - E7.cy) * E7.s + 940 });
const P7: React.FC<{ f: number }> = ({ f }) => {
  const k = tramo(f, BE.arriba, 26, 'pesado');
  const palacio = aP7({ x: 560, y: 400 });
  return (
    <g>
      <g transform={`translate(540 940) scale(${E7.s}) translate(${-E7.cx} ${-E7.cy})`}>
        <Fondo>
          <Lima s={E7.s} />
          <LimaFrente s={E7.s} camino={1} pueblos={[1, 1, 1]} />
        </Fondo>
        <Obj fig={SITIAL_LUZ} x={SITIAL_MUNDO.x} y={SITIAL_MUNDO.y} s={SITIAL_MUNDO.s} />
      </g>
      <FlechaFlujo id="v3e-sube-lima" desde={aP7({ x: HORQUETA.x, y: HORQUETA.y + 30 })} hasta={aP7({ x: SITIAL_MUNDO.x - 70, y: SITIAL_MUNDO.y - 20 })} sagita={-60}
        k={k} color={TINTA.tinta} relleno={TINTA.luz} contorno={4} anchoCinta={22} />
      <Rotulo3 id="v3e-r-lima" texto="Lima" x={150} y={420} ancla={{ x: palacio.x - 30, y: palacio.y - 20 }} k={tramo(f, BE.lima, 10, 'ligero')} />
    </g>
  );
};
void PUERTA;

/* ═════════════════════ P8 · el virrey y el rey de España ═════════════════════ */
const S8 = { x: 600, y: 1560, s: 1.7 };
const CORONA8 = { x: 600, y: 470, s: 1.4 };
const P8: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const kCor = tramo(f, BE.corona, 16, 'solemne');
  const yCor = mix(-160, CORONA8.y, kCor) + (f >= BE.corona + 16 ? asienta(t, (BE.corona + 16) / FPS, 6, 10, 6) : 0);
  const kRama = tramo(f, BE.corona + 14, 8, 'ligero');
  const cresta = { x: S8.x, y: S8.y - 556 * S8.s };
  return (
    <g>
      <Fondo><FondoSalon cx={S8.x} piso={S8.y} e={1.35} /></Fondo>
      <Obj fig={SITIAL_LUZ} x={S8.x} y={S8.y} s={S8.s} />
      <g transform={desdeP2(S8)}><PilaYEtiqueta /></g>
      {kRama > 0.002 ? <line x1={CORONA8.x} y1={CORONA8.y + 6} x2={CORONA8.x} y2={mix(CORONA8.y + 6, cresta.y - 4, kRama)} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" /> : null}
      {f >= BE.corona ? <Obj fig={CORONA} x={CORONA8.x} y={yCor} s={CORONA8.s} /> : null}
      <Rotulo3 id="v3e-r-virrey2" texto="virrey" x={96} y={1060} ancla={{ x: S8.x - 120 * S8.s, y: 1095 }} k={tramo(f, BE.virrey2, 8, 'ligero')} />
      <Rotulo3 id="v3e-r-rey" texto="rey de España" x={96} y={500} ancla={{ x: CORONA8.x - 84 * CORONA8.s, y: CORONA8.y - 30 * CORONA8.s }} k={tramo(f, BE.rey, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ P9 · «de más de una forma»: las dos fichas ═════════════════════ */
const S9 = { x: 790, y: 1480, s: 1.2 };
const CORONA9 = { x: 790, y: 790, s: 1.0 };
const FICHA = { w: 500, h: 138, tam: 38 };
const FICHAS = [
  { id: 1, x: 96, y: 1040, rot: -1.2, l1: 'Comprado a la Corona', l2: '1696', cae: BE.ficha1, ata: { x: S9.x - 150, y: S9.y - 214 * S9.s - 6 } },
  { id: 2, x: 96, y: 600, rot: 1, l1: 'Premio del rey', l2: 'Castelldosrius, 1702', cae: BE.ficha2, ata: { x: CORONA9.x - 84 * CORONA9.s, y: CORONA9.y - 26 * CORONA9.s } },
];
const P9: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const cresta = { x: S9.x, y: S9.y - 556 * S9.s };
  return (
    <g>
      <Fondo><FondoSalon cx={S9.x} piso={S9.y} e={1.0} /></Fondo>
      <Obj fig={SITIAL_LUZ} x={S9.x} y={S9.y} s={S9.s} />
      <g transform={desdeP2(S9)}><PilaYEtiqueta /></g>
      <line x1={CORONA9.x} y1={CORONA9.y + 4} x2={CORONA9.x} y2={cresta.y - 4} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
      <Obj fig={CORONA} x={CORONA9.x} y={CORONA9.y} s={CORONA9.s} />
      {FICHAS.map((fi) => {
        if (f < fi.cae - 6) return null;
        const cae = tramo(f, fi.cae - 6, 6, 'tenso');
        const g = impacto(t, fi.cae / FPS, 0.025);
        const kFil = tramo(f, fi.cae + 2, 8, 'ligero');
        const kChi = tramo(f, fi.cae - 2, 4, 'tenso');
        const desde = { x: fi.x + FICHA.w, y: fi.y + FICHA.h / 2 };
        const chinche = { x: fi.x + FICHA.w / 2, y: fi.y + 20 };
        return (
          <g key={fi.id}>
            {kFil > 0.002 ? (
              <g>
                <line x1={desde.x} y1={desde.y} x2={mix(desde.x, fi.ata.x, kFil)} y2={mix(desde.y, fi.ata.y, kFil)} stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" />
                {kFil > 0.95 ? <circle cx={fi.ata.x} cy={fi.ata.y} r={7} fill={TINTA.tinta} /> : null}
              </g>
            ) : null}
            <g transform={`translate(${chinche.x} ${chinche.y - 50 * (1 - cae)}) rotate(${fi.rot}) scale(${g.sx.toFixed(4)} ${g.sy.toFixed(4)}) translate(${-FICHA.w / 2} -20)`}>
              <rect x={5} y={5} width={FICHA.w} height={FICHA.h} fill={TINTA.tinta} opacity={0.25} />
              <rect x={0} y={0} width={FICHA.w} height={FICHA.h} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
              <text x={22} y={66} fontFamily={fuente.maquina} fontSize={FICHA.tam} fill={TINTA.tinta}>{fi.l1}</text>
              <text x={22} y={114} fontFamily={fuente.maquina} fontSize={FICHA.tam} fill={TINTA.sombra}>{fi.l2}</text>
            </g>
            {kChi > 0.002 ? (
              <g transform={`translate(${chinche.x} ${chinche.y}) scale(${mix(1.8, 1, kChi).toFixed(3)})`} opacity={clamp(kChi * 3)}>
                <circle cx={0} cy={0} r={9} fill={TINTA.tinta} />
                <circle cx={-3} cy={-3} r={3} fill={TINTA.luz} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/* ═════════════════════ P10 · «Debajo, en cada provincia»: plano general vertical ═════════════════════ */
const PROV = [
  { pueblo: { x: 250, y: 760 }, e: 0.55, c: { x: 250, y: 700, rx: 205, ry: 165 } },
  { pueblo: { x: 830, y: 920 }, e: 0.6, c: { x: 830, y: 860, rx: 215, ry: 170 } },
  { pueblo: { x: 540, y: 1360 }, e: 0.85, c: { x: 540, y: 1290, rx: 340, ry: 240 } },
];
/** contorno irregular (provincia) alrededor de un centro, cerrado */
const contornoProv = (c: { x: number; y: number; rx: number; ry: number }, i: number) => {
  const pts: [number, number][] = [];
  for (let j = 0; j < 28; j++) {
    const a = (j / 28) * Math.PI * 2;
    const r = 1 + 0.08 * Math.sin(3 * a + i * 1.7) + 0.05 * Math.sin(7 * a + i);
    pts.push([c.x + c.rx * r * Math.cos(a), c.y + c.ry * r * Math.sin(a)]);
  }
  return M(pts);
};
const CAMINO10 = 'M540 150C540 260 552 330 540 420';
const RAMAL10 = ['M540 420C470 520 330 600 280 740', 'M540 420C640 560 760 760 800 900', 'M540 420C510 700 600 1000 560 1330'];
const MANDO10 = 'M540 -20L540 150C540 260 552 330 540 420C510 700 600 1000 560 1320';
const P10: React.FC<{ f: number }> = ({ f }) => {
  const kMando = tramo(f, BE.debajo, BE.debajoDura, 'solemne');
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} />
        {/* cerros entre las provincias */}
        <Con d={M([[-20, 1040], [120, 960], [300, 1010], [420, 980], [380, 1120], [-20, 1160]])} fill={FONDO3.cerro} linea={FONDO3.lineaLejos} ancho={3} />
        <Con d={M([[700, 1180], [880, 1090], [1100, 1140], [1100, 1300], [760, 1280]])} fill={FONDO3.cerro} linea={FONDO3.lineaLejos} ancho={3} />
        {/* el camino real que baja de la puerta y se abre */}
        {[CAMINO10, ...RAMAL10, 'M560 1330C580 1500 520 1700 540 1940'].map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke={FONDO3.caminoBorde} strokeWidth={46} strokeLinecap="round" />
            <path d={d} fill="none" stroke={FONDO3.camino} strokeWidth={38} strokeLinecap="round" />
          </g>
        ))}
        {PROV.map((p, i) => <Pueblo key={i} x={p.pueblo.x} y={p.pueblo.y} e={p.e} espejo={i === 1} />)}
        {/* la muralla de Lima, cortada arriba a propósito: venimos de arriba */}
        <Con d={R(-20, -20, 1120, 130)} fill={FONDO3.muro} linea={FONDO3.lineaCerca} />
        <Con d={R(-20, 110, 1120, 40)} fill={FONDO3.muroFrente} linea={FONDO3.lineaCerca} />
        <Con d={R(490, 40, 100, 110)} fill={FONDO3.muro} linea={FONDO3.lineaCerca} />
        <Con d="M515 150v-60a25 25 0 0 1 50 0v60Z" fill={FONDO3.muroFrente} linea={FONDO3.lineaCerca} />
      </Fondo>
      {PROV.map((p, i) => {
        const k = tramo(f, BE.provincia + [0, 4, 6][i], 14, 'ligero');
        if (k <= 0.002) return null;
        const d = contornoProv(p.c, i);
        return (
          <g key={i}>
            <defs>
              <mask id={`v3e-prov-${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
                <path d={d} fill="none" stroke="#fff" strokeWidth={20} pathLength={1} strokeDasharray={`${k} 1`} />
              </mask>
            </defs>
            <path d={d} fill="none" stroke={TINTA.sombra} strokeWidth={6} strokeDasharray="20 14" strokeLinecap="round" mask={`url(#v3e-prov-${i})`} />
          </g>
        );
      })}
      <path d={MANDO10} fill="none" stroke={TINTA.tinta} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${kMando} 1`} />
    </g>
  );
};

/* ═════════════════════ P11 · «mandaba un corregidor» ═════════════════════ */
const C11 = { x: 330, y: 1010, s: 1.5, mira: 1 as const };
/** el rótulo «corregidor» va en el MISMO lugar que en el mundo de la v3d en el cuadro 900 (el corte no lo mueve) */
const ROT_CORR = { x: 572, y: 801 };
const CORR11 = armar('corregidor', rigDe2('corregidor', 'quieto'), {}, C11);
const P11: React.FC<{ f: number }> = ({ f }) => {
  const pomo = CORR11.anclas.vara;
  const kMando = tramo(f, BE.corregidor + 2, 10, 'ligero');
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={720} e={1.0} horizonte={1250} /></Fondo>
      <path d={`M${pomo.x + 120} -20C${pomo.x + 100} ${pomo.y * 0.5} ${pomo.x + 30} ${pomo.y - 60} ${pomo.x} ${pomo.y - 20}`} fill="none" stroke={TINTA.tinta} strokeWidth={9} strokeLinecap="round"
        pathLength={1} strokeDasharray={`${kMando} 1`} />
      <Plana id="v3e-corr" fig={CORR11.fig} c={C11} k={tramo(f, BE.corregidor, 10, 'natural')} caja={[-300, 920]} />
      <Rotulo3 id="v3e-r-corr" texto="corregidor" x={ROT_CORR.x} y={ROT_CORR.y} ancla={{ x: CORR11.anclas.cabeza.x + 70, y: CORR11.anclas.cabeza.y - 40 }} k={tramo(f, BE.corregidor + 3, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ el montaje ═════════════════════ */
export const PlanosB1B2: React.FC<{ f: number }> = ({ f }) => {
  const id = planoEn(f);
  switch (id) {
    case 'P0': return <MapaVirreinato f={f} opacidad={1} />;
    case 'P1': return <Iris f={f}><P1 f={f} /></Iris>;
    case 'P2': return <P2 f={f} />;
    case 'P3': return <P3 f={f} />;
    case 'P4': return <P4 f={f} />;
    case 'P5': return <P5 f={f} />;
    case 'P6': return <P6 f={f} />;
    case 'P7': return <P7 f={f} />;
    case 'P8': return <P8 f={f} />;
    case 'P9': return <P9 f={f} />;
    case 'P10': return <P10 f={f} />;
    default: return <P11 f={f} />;
  }
};

/**
 * Sonido de 0–30 s (además de la voz y la música de `ArbolSh03`): el golpe de la etiqueta, la bolsa SOLO mientras se mueve llena
 * (P2 al volcarse, P6 las talegas que suben) y las monedas al tocar el cojín; una chinche por ficha.
 */
export const SonidoB1B2: React.FC = () => (
  <>
    <Sfx nombre="golpe" en={BE.etiquetaGolpe / FPS} fps={FPS} volumen={0.5} />
    <Sfx nombre="saco" en={(BE.vuelca + 1) / FPS} fps={FPS} volumen={0.3} dura={0.6} />
    <Sfx nombre="higgsfield/17-monedas-madera-a" en={(SALIDA[0] + CAIDA) / FPS} fps={FPS} volumen={0.4} dura={1.0} />
    <Sfx nombre="saco" en={BE.abajo / FPS} fps={FPS} volumen={0.16} dura={0.5} />
    <Sfx nombre="higgsfield/34-chinche-a" en={BE.ficha1 / FPS} fps={FPS} volumen={0.22} />
    <Sfx nombre="higgsfield/34-chinche-b" en={BE.ficha2 / FPS} fps={FPS} volumen={0.22} dura={1.0} />
  </>
);
