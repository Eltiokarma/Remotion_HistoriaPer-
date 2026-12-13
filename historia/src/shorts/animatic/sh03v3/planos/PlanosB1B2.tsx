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
import { azar, semillaDe } from '../../../../direction/azar';
import { Sfx } from '../SfxV4'; // en segundos V3: suena en V4 (retiempo.ts)
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { MapaVirreinato } from '../MapaVirreinato';
import { MAPA } from '../beats';
import { armar, Plana, Rotulo3 } from '../elenco3';
import { type Pt } from '../mundo3';
import { bolsaPiezas, entrePoses2, rigDe2 } from '../personajes2/elenco';
import { mano, cap, type Figura2, type P, type Pieza } from '../personajes2/figura';
import { bolsaObj, corona2, sitial2 } from '../personajes2/objetos2';
import { FiguraPlana } from '../personajes2/Personaje2';
import { aD } from '../personajes/geometria';
import { Con, FondoPlaza, FondoPueblo, FondoSalon, M, Pueblo, R } from './fondos';
import { APERTURA_V4, BE, PLANOS, planoEn } from './tiempos';
import { v4sImagen } from '../retiempo';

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
const PilaYEtiqueta: React.FC<{ conv?: number }> = ({ conv = 0 }) => (
  <g>
    {PILA.map((p, i) => <Moneda key={i} x={p.x} y={p.y} />)}
    {/* en el sillón entero (escala 0,62 de P2) la tira va ×1,35 para que la cifra se lea a 540 × 960 (≈ 21 px de cuerpo) */}
    <g transform={`translate(${ETQ.x} ${ETQ.y}) rotate(${ETQ.rot})`}><Etiqueta /><Conversion k={conv} e={1.35} /></g>
  </g>
);

/* ─────────── Karma 12-12: los 250 000 pesos a moneda de hoy (valor de su plata), con asterisco y su nota ─────────── */
/**
 * Cálculo y fuentes en `biblia.md` (Registro, 2026-12-12 · conversión): 250 000 pesos de a ocho × 25,56 g de plata fina
 * (27,468 g de ley 0,9306, estándar de 1497) = 6 390 kg ≈ 205 400 onzas troy; × 43,7–45,1 USD/oz (10–12 dic. 2026) =
 * 9,0–9,3 millones de dólares → «≈ US$ 9 millones». Soles: × 3,472 (SUNAT, 10 dic. 2026) ≈ 31–32 millones → «≈ S/ 31 millones».
 */
export const CONVERSION = { usd: '≈ US$ 9 millones*', nota: ['*valor de su plata al precio', 'de hoy (dic. 2026)'], soles: '≈ S/ 31 millones' } as const;
/** la tira de la conversión, colgada bajo la etiqueta del precio (coordenadas de la etiqueta: origen arriba a la izquierda) */
export const Conversion: React.FC<{ k: number; e?: number }> = ({ k, e = 1 }) => (k <= 0.002 ? null : (
  <g opacity={k} transform={`translate(26 ${ETQ.h + 12 - 14 * (1 - k)}) scale(${e})`}>
    <path d="M0 0H600V84H0Z" fill={TINTA.papel} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
    <text x={22} y={60} fontFamily={fuente.maquina} fontSize={54} fill={TINTA.tinta}>{CONVERSION.usd}</text>
  </g>
));
/**
 * La nota del asterisco: pantalla (1080 × 1920), abajo a la izquierda sobre una banda de papel. `soles` agrega la cifra en soles
 * (solo en el plano final, donde queda quieta). Dura lo que tarda en leerse a 17 c/s (47 caracteres ≈ 2,8 s) o queda quieta.
 */
export const NotaPlata: React.FC<{ k: number; soles?: boolean; y?: number }> = ({ k, soles = false, y = 1720 }) => {
  if (k <= 0.002) return null;
  const lineas = soles ? [...CONVERSION.nota.slice(0, 1), `${CONVERSION.nota[1]}: ${CONVERSION.soles}`] : [...CONVERSION.nota];
  // banda con el mismo aire arriba y abajo (18 px sobre la altura de mayúsculas, 18 bajo los descendentes)
  const h = 74 + (lineas.length - 1) * 50;
  return (
    <g opacity={k}>
      <rect x={72} y={y - 46} width={936} height={h} fill={TINTA.papel} opacity={0.94} />
      {lineas.map((l, i) => (
        <text key={i} x={96} y={y + i * 50} fontFamily={fuente.maquina} fontSize={40} fill={TINTA.tinta}>{l}</text>
      ))}
    </g>
  );
};
/** del lienzo de P2 al de otro plano con el sitial en `S` (mismo pie, otra escala) */
const desdeP2 = (S: { x: number; y: number; s: number }) => `translate(${S.x} ${S.y}) scale(${S.s / S2.s}) translate(${-S2.x} ${-S2.y})`;

/* ═════════════════════ P0 + iris + P1 · el mapa, el anillo de Lima y el comerciante ═════════════════════ */
const C1 = { x: 400, y: 1010, s: 2.0 };
/** apertura V4c: el rótulo del nombre (ROTULOS2: «el conde de Cañete / comerciante», 29 c → 1,7 s a 17 c/s) */
const ROT_CONDE = { texto: 'el conde de Cañete', linea2: 'comerciante' } as const;
const P1: React.FC<{ f: number }> = ({ f }) => {
  // apertura V4c: la pose quieta se estira sobre «conde de Cañete, un comerciante» (retiempo.ts · APERTURA); lo que entra con esas
  // palabras se cuenta en cuadros de la voz V4
  const f4 = v4sImagen(f / FPS) * FPS;
  // solo empieza a ofrecer (k hasta 0,7): el gesto completo lo hace la mano del plano siguiente, que es el pico. En «paga» (V4)
  const k = 0.7 * tramo(f4, APERTURA_V4.paga * FPS - 2, 20, 'pesado');
  const a = armar('comerciante', entrePoses2('comerciante', 'quieto', 'paga', k), { bolsa: { abre: 'modo', lleno: 1 } }, C1);
  const sombrero = { x: a.anclas.cabeza.x, y: a.anclas.cabeza.y - 128 * C1.s };
  return (
    <g>
      <Fondo><FondoPlaza portada={860} e={1.3} piso={1560} /></Fondo>
      <Plana id="v3e-com1" fig={a.fig} c={C1} k={tramo(f, BE.comerciante, 10, 'natural')} caja={[-260, 920]} />
      {/* el nombre se escribe con «conde» y la segunda línea con «comerciante» (Karma 12-13: el título no se decía hasta el final) */}
      <Rotulo3 id="v3e-r-com" texto={ROT_CONDE.texto} linea2={ROT_CONDE.linea2} x={96} y={330} ancla={sombrero}
        k={tramo(f4, APERTURA_V4.conde * FPS, 9, 'ligero')} k2={tramo(f4, APERTURA_V4.comerciante * FPS, 9, 'ligero')} />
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
/*
 * b3b4 (Karma: «la mano del precio es tosca»): la mano agarra la bolsa por el CUELLO con el puño del elenco (`agarra`: una masa
 * con nudillos, tres líneas de dedos y el pulgar encima, el que se aprobó para la vara) y la da vuelta para vaciarla. Antes la
 * bolsa iba sobre la palma abierta y la mano quedaba escondida detrás: se veían un pulgar y tres muñones. El giro se reparte
 * entre el antebrazo (que sigue al puño) y la muñeca (≤ 50°): antes giraba solo la muñeca, 118°, con la manga quieta.
 */
/** escala de la mano y la bolsa en el detalle */
const SB = 2.9;
/** giro máximo del puño al vaciar la bolsa (grados): la boca queda hacia abajo y un poco hacia el cojín */
const GIRO_VUELCA = 150;
/** el puño (centro del agarre): entra por la izquierda en arco y se detiene sobre la pila (sigue el gesto de tender la bolsa de P1) */
const puno = (f: number): Pt => {
  const k = tramo(f, BE.manoEntra - 8, BE.manoDura + 8, 'pesado');
  const kv = tramo(f, BE.vuelca, BE.vuelcaDura, 'natural') - tramo(f, BE.vuelve, BE.vuelveDura, 'natural');
  // al vaciar, el puño sube un poco (levanta la bolsa para darla vuelta) y se corre hacia el cojín
  return { x: mix(-360, 360, k) + 60 * kv, y: mix(1260, 600, k) - 120 * Math.sin(Math.PI * k) - 90 * kv };
};
/** giro del puño: se vuelca y vuelve */
const giroMano = (f: number) => GIRO_VUELCA * (tramo(f, BE.vuelca, BE.vuelcaDura, 'natural') - tramo(f, BE.vuelve, BE.vuelveDura, 'natural'));
/** en coordenadas locales del puño (centro del agarre en 0, dedos hacia +x, el cuello de la bolsa vertical): la muñeca y la boca */
const MUNECA_L: P = [-24, 0];
const BOCA_L: P = [0, -40];
const aMundo = (p: P, w: Pt, g: number): Pt => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return { x: w.x + SB * (p[0] * c - p[1] * s), y: w.y + SB * (p[0] * s + p[1] * c) };
};
/** el antebrazo acompaña el giro: de abajo a la izquierda (−40°) hacia la izquierda (+57°); la muñeca dobla como mucho 53° */
const antebrazo = (g: number) => -40 + 0.65 * g;

const ManoBolsa: React.FC<{ f: number }> = ({ f }) => {
  const F = puno(f);
  const g = giroMano(f);
  // la bolsa: llena y cerrada al entrar; se abre al darla vuelta; las monedas salen por la boca (ya no se dibujan dentro); se
  // desinfla y, al volver, cuelga del puño vacía, cerrada y aplastada (como en P4)
  const kSale = tramo(f, BE.monedas - 2, SALIDA[SALIDA.length - 1] - BE.monedas + 4, 'natural');
  const abre = f < BE.monedas - 2 ? tramo(f, BE.vuelca + 2, 8, 'natural') : mix(0.5, 0, tramo(f, BE.vuelve, BE.vuelveDura, 'natural'));
  const lleno = 1 - kSale;
  // el cuello (cordón, y ≈ −116 de la bolsa) pasa por el puño
  const b = bolsaPiezas([0, 112], abre, lleno, false);
  const m = mano('v3e-mano', MUNECA_L, 0, -1, 'agarra');
  const sin = m.slice(0, -1), pulgar = m.slice(-1);
  // la manga (luz) y el puño de la camisa (tinta), del codo a la muñeca, en el mundo
  const W = aMundo(MUNECA_L, F, g);
  const fa = (antebrazo(g) * Math.PI) / 180;
  const L = 116 * SB;
  const codo: Pt = { x: W.x - L * Math.cos(fa), y: W.y - L * Math.sin(fa) };
  const lx = (codo.x - W.x) / SB, ly = (codo.y - W.y) / SB;
  const largo = Math.hypot(lx, ly);
  const u: P = [lx / largo, ly / largo];
  const manga: Pieza[] = [
    { nombre: 'manga', valor: 'luz', formas: [cap([lx * 1.4, ly * 1.4], 25, [u[0] * 8, u[1] * 8], 19)] },
    { nombre: 'puño-camisa', valor: 'tinta', formas: [cap([u[0] * 14, u[1] * 14], 19, [-u[0] * 4, -u[1] * 4], 17)] },
  ];
  const fig: Figura2 = { piezas: [...b.atras, ...b.cuerpo, ...sin, ...pulgar], anclas: {} };
  return (
    <g>
      <g transform={`translate(${W.x.toFixed(2)} ${W.y.toFixed(2)}) scale(${SB})`}>
        <FiguraPlana fig={{ piezas: manga, anclas: {} }} />
      </g>
      <g transform={`translate(${F.x.toFixed(2)} ${F.y.toFixed(2)}) rotate(${g.toFixed(3)}) scale(${SB})`}>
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
        const boca = aMundo(BOCA_L, puno(t0), giroMano(t0));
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
          {/* Karma 12-12: la conversión baja a colgar de la etiqueta cuando ésta ya se asentó (1 rótulo nuevo) */}
          <Conversion k={tramo(f, BE.conversion, 8, 'ligero')} />
        </g>
      ) : null}
      <ManoBolsa f={f} />
      <NotaPlata k={tramo(f, BE.conversion + 14, 8, 'ligero')} />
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
        <g transform={desdeP2(S3)}><PilaYEtiqueta conv={1} /></g>
      </g>
      {/* la nota sigue en el mismo sitio desde P2: 158–264 = 3,5 s para leer 47 caracteres (2,8 s a 17 c/s) */}
      <NotaPlata k={1} />
      <Rotulo3 id="v3e-r-virrey" texto="virrey" x={S3.x - 113} y={216} ancla={{ x: cresta.x, y: cresta.y + 6 }} k={tramo(f, BE.virrey, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ P4 · «tenía su lógica» ═════════════════════ */
const C4 = { x: 330, y: 960, s: 1.5 };
const SITIAL_P4 = { x: 830, y: 1352, s: 0.36 };
const P4: React.FC<{ f: number }> = ({ f }) => {
  // Karma 12-12: en «tenía su lógica» el comerciante ya NO lleva la bolsa (pagó: no le queda nada en la mano). La mano baja de
  // la palma tendida a colgar relajada (pesado); la única bolsa que vuelve es la punteada de P5 (lo que espera recuperar).
  const k = mix(0.45, 1, tramo(f, PLANOS.P4[0], 18, 'pesado'));
  const r = entrePoses2('comerciante', 'paga', 'quieto', k);
  const a = armar('comerciante', { ...r, D: { hombro: r.D.hombro, codo: r.D.codo, mano: r.D.mano, escorzo: r.D.escorzo, tipo: 'relajada' } }, {}, C4);
  // «inversión» se ancla al sitial del palacio: lo que compró (antes, a la bolsa vacía)
  const sitial = { x: SITIAL_P4.x, y: SITIAL_P4.y - 130 };
  return (
    <g>
      <Fondo>
        <FondoPlaza portada={SITIAL_P4.x} e={0.9} piso={SITIAL_P4.y} />
        <Obj fig={SITIAL_LUZ} x={SITIAL_P4.x} y={SITIAL_P4.y} s={SITIAL_P4.s} />
      </Fondo>
      <Plana id="v3e-com4" fig={a.fig} c={C4} />
      <Rotulo3 id="v3e-r-inv" texto="inversión" x={600} y={1424} ancla={sitial} k={tramo(f, BE.inversion, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ la bolsa de lo que se espera recuperar (P5 de la balanza; B5B6) ═════════════════════ */
const BOLSA_ESPERA = bolsaObj('llena');
/** el cuerpo y el cordón de la bolsa esperada, como trazados (sin rellenos ni líneas interiores) */
const BOLSA_ESPERA_D = BOLSA_ESPERA.piezas.filter((p) => p.formas.length).map((p) => p.formas.map((fo) => aD(fo)).join(''));
/**
 * La bolsa que espera recuperar (plan A10, pedido de Karma): SOLO el contorno, discontinuo, sin relleno. Antes salía con
 * `apagado` (contorno punteado + relleno del color del muro) y se leía como otra bolsa, más oscura. Ahora es un hueco con forma
 * de bolsa: lo que todavía no tiene. Un velo de luz muy tenue la separa del muro; el trazo se dibuja con `k`.
 */
export const BolsaPunteada: React.FC<{ x: number; y: number; s: number; k: number }> = ({ x, y, s, k }) => (
  <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`} strokeLinecap="round" strokeLinejoin="round">
    <path d={BOLSA_ESPERA_D[0]} fill={TINTA.luz} opacity={0.22 * k} />
    {BOLSA_ESPERA_D.map((d, i) => (
      <path key={i} d={d} fill="none" stroke={TINTA.tinta} strokeWidth={9 / s} strokeDasharray={`${20 / s} ${15 / s}`} opacity={k} />
    ))}
  </g>
);
/* ═════════════════════ P5 · LA BALANZA del comerciante (apertura V4c, 2026-12-13) ═════════════════════ */
/*
 * Karma (12-13): «no pongas esas imágenes de 3 casitas… busquemos otra forma de explicar sin usar lo que usaremos luego». La pirámide
 * (virrey → corregidor → indio, flechas de plata que suben) se explica DESPUÉS; aquí la idea es solo la cuenta del que compró:
 * «pagó tanto, espera recuperarlo y más, y lo saca de los de abajo». Afirmación del plano: LO QUE ESPERA COBRAR PESA MÁS QUE LO QUE
 * PAGÓ. Una balanza colgada (sin pie: el cuadro de abajo queda libre para las manos):
 *  - «Quien lo compraba»: el platillo de lo pagado (las monedas y la etiqueta «250 000 pesos», la misma de P2) está abajo; el otro, vacío.
 *  - «esperaba recuperar»: en el platillo vacío se dibuja la bolsa punteada (la de lo que todavía no tiene, como en B5B6).
 *  - «y más»: la bolsa punteada crece ×1,5: lo esperado es más que lo pagado (la balanza todavía no se mueve: es solo una cuenta).
 *  - «cobrándoles a los funcionarios de abajo»: suben tres manos anónimas desde el borde de abajo (sin cuerpos, sin casas, sin
 *    flechas) y dejan caer sus monedas en el platillo; la bolsa se llena, la balanza baja de su lado, pasa el fiel en «abajo» y en la
 *    pausa se asienta del lado de lo cobrado. La bolsa, llena, deja de ser punteada.
 * Claro quien paga (las manos); el comerciante no aparece: es su cuenta. Un contorno, tinta plana, ocre del canal.
 */
/** el pivote (gancho) y la geometría de la balanza, en px del lienzo de 1080 × 1920 */
const BAL = { x: 540, y: 640, brazo: 350, cuelga: 440, plato: 160, hondo: 50 };
/** inclinación del astil (grados, + = baja el platillo derecho, el de lo cobrado) */
const INCL_PAGO = -13;
const INCL_FIN = 11;
/** las manos: muñeca (pantalla), ángulo muñeca → dedos, retraso de entrada (cuadros desde «cobrándoles») */
const MANOS = [
  { x: 640, y: 1520, a: -58, d: 0 },
  { x: 850, y: 1590, a: -86, d: 5 },
  { x: 1040, y: 1500, a: -114, d: 9 },
];
const SM = 1.9;
/** las monedas: cada mano deja caer tres; caen en el orden de las manos, con retrasos que se acortan */
const MONEDAS_BAL = (() => {
  const r = azar(semillaDe('sh03-v4c-balanza'));
  const out: { mano: number; sale: number; dx: number; dy: number }[] = [];
  const base = BE.cobrandoles + 16;
  const salidas = [0, 4, 7, 11, 14, 17, 20, 23, 25];
  salidas.forEach((t, i) => out.push({ mano: i % 3, sale: base + t + MANOS[i % 3].d, dx: r.rango(-70, 70), dy: r.rango(-6, 10) }));
  return out;
})();
const CAE_BAL = 9;
/** lo pagado, en el platillo izquierdo: un montículo de 10 monedas sobre el borde */
const PILA_PAGO: Pt[] = [
  { x: -96, y: -6 }, { x: -32, y: -8 }, { x: 32, y: -7 }, { x: 96, y: -5 },
  { x: -64, y: -26 }, { x: 0, y: -28 }, { x: 64, y: -25 },
  { x: -32, y: -46 }, { x: 32, y: -47 }, { x: 0, y: -66 },
];
/** fracción de lo cobrado que ya llegó al platillo (0 → 1), suave */
const llegado = (f: number) => MONEDAS_BAL.reduce((acc, m) => acc + tramo(f, m.sale + CAE_BAL - 2, 6, 'pesado'), 0) / MONEDAS_BAL.length;
const inclinacion = (f: number) => {
  const t = f / FPS;
  const fin = MONEDAS_BAL[MONEDAS_BAL.length - 1].sale + CAE_BAL;
  return mix(INCL_PAGO, INCL_FIN, llegado(f)) + (f >= fin ? asienta(t, fin / FPS, 2.2, 8, 3) : 0);
};
const rad = (g: number) => (g * Math.PI) / 180;
/** el extremo del astil de cada lado (−1 izquierda, +1 derecha) y el centro del borde de su platillo (cuelga vertical) */
const extremo = (lado: -1 | 1, g: number): Pt => ({ x: BAL.x + lado * BAL.brazo * Math.cos(rad(g)), y: BAL.y + lado * BAL.brazo * Math.sin(rad(g)) });
const platillo = (lado: -1 | 1, g: number): Pt => { const e = extremo(lado, g); return { x: e.x, y: e.y + BAL.cuelga }; };

/** un platillo con sus tres cordones (borde en `p`) */
const Platillo: React.FC<{ e: Pt; p: Pt; children?: React.ReactNode }> = ({ e, p, children }) => {
  const { plato: w, hondo: h } = BAL;
  const cuenco = `M${p.x - w} ${p.y}C${p.x - w * 0.8} ${p.y + h * 1.3} ${p.x + w * 0.8} ${p.y + h * 1.3} ${p.x + w} ${p.y}Z`;
  return (
    <g>
      {[-w + 6, 0, w - 6].map((dx, i) => (
        <line key={i} x1={e.x} y1={e.y + 10} x2={p.x + dx} y2={p.y - (i === 1 ? 12 : 0)} stroke={TINTA.tinta} strokeWidth={i === 1 ? 3 : 4} strokeLinecap="round" opacity={i === 1 ? 0.55 : 1} />
      ))}
      <path d={cuenco} fill={TINTA.medio} stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={p.x} cy={p.y} rx={w} ry={12} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
      {children}
    </g>
  );
};

/** una mano anónima que sube desde el borde de abajo (antebrazo claro con el puño de la camisa), palma arriba */
const ManoAbajo: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const m = MANOS[i];
  const k = tramo(f, BE.cobrandoles + m.d, 14, 'pesado');
  if (k <= 0.002) return null;
  // sube desde fuera del cuadro y se pasa apenas al llegar (acción continuada)
  const t = f / FPS;
  const llega = BE.cobrandoles + m.d + 14;
  const y = mix(2180, m.y, k) + (f >= llega ? asienta(t, llega / FPS, 10, 9, 5) : 0);
  // al soltar cada moneda la mano se inclina un poco hacia el platillo
  const suelta = MONEDAS_BAL.filter((mo) => mo.mano === i).reduce((acc, mo) => acc + Math.sin(Math.PI * tramo(f, mo.sale - 3, 7, 'natural')), 0);
  const a = m.a - 10 * suelta * Math.sign(m.a + 90 || 1);
  const dir: P = [Math.cos(rad(a + 180)), Math.sin(rad(a + 180))];
  const manga: Pieza[] = [
    { nombre: 'manga', valor: 'luz', formas: [cap([dir[0] * 420, dir[1] * 420], 30, [dir[0] * 10, dir[1] * 10], 22)] },
    { nombre: 'puño-camisa', valor: 'tinta', formas: [cap([dir[0] * 24, dir[1] * 24], 21, [dir[0] * 4, dir[1] * 4], 19)] },
  ];
  const piezas = [...manga, ...mano(`v4c-mano-${i}`, [0, 0], a, i === 2 ? -1 : 1, 'abierta')];
  return (
    <g transform={`translate(${m.x} ${y.toFixed(2)}) scale(${SM})`}>
      <FiguraPlana fig={{ piezas, anclas: {} }} />
    </g>
  );
};
/** la palma de la mano i (donde espera su moneda), en pantalla */
const palma = (i: number, f: number): Pt => {
  const m = MANOS[i];
  const k = tramo(f, BE.cobrandoles + m.d, 14, 'pesado');
  const y = mix(2180, m.y, k);
  return { x: m.x + Math.cos(rad(m.a)) * 30 * SM, y: y + Math.sin(rad(m.a)) * 30 * SM - 14 };
};

const P5: React.FC<{ f: number }> = ({ f }) => {
  const g = inclinacion(f);
  const eI = extremo(-1, g), eD = extremo(1, g);
  const pI = platillo(-1, g), pD = platillo(1, g);
  // la bolsa de lo que espera: se dibuja con «esperaba»…«recuperar», crece en «más», se llena y deja de ser punteada al pasar el fiel
  const kEsp = tramo(f, BE.espera, BE.recuperar - BE.espera + 6, 'natural');
  const kMas = tramo(f, BE.mas, 12, 'natural');
  const sBolsa = 0.95 * (1 + 0.5 * kMas);
  const kReal = tramo(f, BE.abajo + 4, 10, 'natural');
  const kRot = tramo(f, BE.funcionarios, 12, 'ligero');
  return (
    <g>
      <Fondo><FondoSalon cx={BAL.x} piso={2040} e={1.3} /></Fondo>
      {/* el cordón del gancho, que sale de arriba del cuadro */}
      <line x1={BAL.x} y1={-20} x2={BAL.x} y2={BAL.y - 18} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
      {/* lo pagado: la pila y la etiqueta del precio (la misma de P2), en el platillo izquierdo */}
      <Platillo e={eI} p={pI}>
        {PILA_PAGO.map((q, i) => <Moneda key={i} x={pI.x + q.x} y={pI.y + q.y} r={32} ry={12} />)}
      </Platillo>
      <g transform={`translate(${pI.x - 150} ${pI.y + 96}) rotate(${(-3 + 0.4 * g).toFixed(3)}) scale(0.62)`}>
        <line x1={ETQ.w / 2 - 20} y1={-110} x2={ETQ.w / 2 - 20} y2={0} stroke={TINTA.tinta} strokeWidth={5} />
        <Etiqueta />
      </g>
      {/* lo que espera cobrar: la bolsa punteada en el platillo derecho, que se llena y se vuelve real */}
      <Platillo e={eD} p={pD}>
        {kEsp > 0.002 ? (
          <g>
            {kReal > 0.002 ? <g opacity={kReal}><Obj fig={BOLSA_ESPERA} x={pD.x} y={pD.y + 6} s={sBolsa} /></g> : null}
            <g opacity={1 - kReal}><BolsaPunteada x={pD.x} y={pD.y + 6} s={sBolsa} k={kEsp} /></g>
          </g>
        ) : null}
        {/* las monedas que ya llegaron, apiladas dentro de la bolsa */}
        {MONEDAS_BAL.map((mo, i) => (f >= mo.sale + CAE_BAL && kReal < 0.999 ? (
          <g key={i} opacity={1 - kReal}><Moneda x={pD.x + mo.dx * 0.8} y={pD.y - 8 - 15 * Math.floor(i / 3) + mo.dy} r={32} ry={12} /></g>
        ) : null))}
      </Platillo>
      {/* el astil, el fiel y el gancho */}
      <path d={`M${eI.x} ${eI.y}L${eD.x} ${eD.y}`} stroke={TINTA.tinta} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${eI.x} ${eI.y}L${eD.x} ${eD.y}`} stroke={TINTA.medio} strokeWidth={14} strokeLinecap="round" />
      {[eI, eD].map((e, i) => <circle key={i} cx={e.x} cy={e.y} r={12} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />)}
      <g transform={`translate(${BAL.x} ${BAL.y}) rotate(${g.toFixed(3)})`}>
        <path d="M-9 0L0 -96L9 0Z" fill={TINTA.tinta} />
      </g>
      {/* la marca del fiel: cuando la aguja pasa por aquí, lo cobrado ya pesa lo que se pagó */}
      <path d={`M${BAL.x - 30} ${BAL.y - 118}L${BAL.x + 30} ${BAL.y - 118}M${BAL.x} ${BAL.y - 132}L${BAL.x} ${BAL.y - 104}`} stroke={TINTA.tinta} strokeWidth={5} strokeLinecap="round" />
      <circle cx={BAL.x} cy={BAL.y} r={22} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
      {/* las monedas en el aire: de la palma al platillo, en arco (caen: tenso) */}
      {MONEDAS_BAL.map((mo, i) => {
        if (f < mo.sale || f >= mo.sale + CAE_BAL) return null;
        const k = tramo(f, mo.sale, CAE_BAL, 'tenso');
        const de = palma(mo.mano, mo.sale);
        const a = { x: pD.x + mo.dx * 0.8, y: pD.y - 8 - 15 * Math.floor(i / 3) + mo.dy };
        const x = mix(de.x, a.x, k), y = mix(de.y, a.y, k) - 170 * Math.sin(Math.PI * k);
        return <Moneda key={i} x={x} y={y} r={30} ry={11 + 14 * Math.abs(Math.sin(k * Math.PI * 1.6))} />;
      })}
      {MANOS.map((_, i) => <ManoAbajo key={i} i={i} f={f} />)}
      {/* las monedas que esperan en la palma (hasta que salen) */}
      {MONEDAS_BAL.map((mo, i) => {
        if (f >= mo.sale) return null;
        const pa = palma(mo.mano, f);
        const pila = MONEDAS_BAL.filter((o, j) => o.mano === mo.mano && j < i && f < o.sale).length;
        return tramo(f, BE.cobrandoles + MANOS[mo.mano].d, 2, 'ligero') > 0.5 ? <Moneda key={i} x={pa.x} y={pa.y - 12 * pila} r={30} ry={11} /> : null;
      })}
      <Rotulo3 id="v3e-r-func" texto="funcionarios" linea2="de abajo" x={96} y={1560} ancla={{ x: MANOS[0].x - 40, y: MANOS[0].y + 90 }} k={kRot} />
    </g>
  );
};

/* ═════════════════════ P7 · «Arriba, en Lima»: el mapa del virreinato del inicio, que se acerca a Lima (apertura V4c) ═════════════════════ */
/*
 * Antes: Lima con el sillón y la plata que subía por los ramales desde tres pueblos (adelantaba la pirámide que se explica después).
 * Ahora: vuelve el mapa del inicio, entero (el virreinato pintado), y la cámara se acerca a Lima con peso: el motivo es la voz, que
 * va «arriba, en Lima». En «Lima» el anillo se dibuja alrededor del punto y entra su rótulo. Corte duro a P8 en «el virrey».
 */
const ZOOM_P7 = 2.6;
const P7: React.FC<{ f: number }> = ({ f }) => {
  const z = Math.exp(Math.log(ZOOM_P7) * tramo(f, BE.arriba + 4, BE.lima - BE.arriba + 4, 'pesado'));
  const kAnillo = tramo(f, BE.lima - 2, 9, 'ligero');
  const L = MAPA.pantalla;
  return (
    <g>
      {/* f alto: sin la cartela del inicio ni su anillo (ya se leyeron); solo el mapa y el punto de Lima */}
      <MapaVirreinato f={10_000} opacidad={1} zoom={z} />
      {kAnillo > 0.002 ? (
        <circle cx={L.x} cy={L.y} r={MAPA.anillo + 6} fill="none" stroke={TINTA.tinta} strokeWidth={5} pathLength={1} strokeDasharray={`${kAnillo} 1`}
          transform={`rotate(-90 ${L.x} ${L.y})`} />
      ) : null}
      <Rotulo3 id="v3e-r-lima" texto="Lima" x={96} y={560} ancla={{ x: L.x - MAPA.anillo - 4, y: L.y - 10 }} k={tramo(f, BE.lima, 10, 'ligero')} />
    </g>
  );
};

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
/**
 * P9b (b3b4, Karma: «P9 dura 4,5 s y queda quieto 2,1 s»): P9 se parte en «forma.» (23,80). La pausa es un plano de lectura: las
 * dos fichas de cerca (×1,45, centradas: el ojo ya estaba en ellas), con el sitial y la corona fuera de cuadro a la derecha
 * (los filetes siguen apuntando hacia allá). Cada ficha, recién clavada por una sola chinche, se mece una vez y se aquieta
 * (`asienta`, 1,6°): no se mueve por estilo, es el papel que acaba de caer.
 */
const CERCA9 = { de: { x: 346, y: 889 }, a: { x: 540, y: 930 }, s: 1.45 };
const P9: React.FC<{ f: number; cerca?: boolean }> = ({ f, cerca }) => {
  const t = f / FPS;
  const cresta = { x: S9.x, y: S9.y - 556 * S9.s };
  return (
    <g transform={cerca ? `translate(${CERCA9.a.x} ${CERCA9.a.y}) scale(${CERCA9.s}) translate(${-CERCA9.de.x} ${-CERCA9.de.y})` : undefined}>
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
            <g transform={`translate(${chinche.x} ${chinche.y - 50 * (1 - cae)}) rotate(${(fi.rot + asienta(t, fi.cae / FPS, 1.6, 9, 2.4)).toFixed(3)}) scale(${g.sx.toFixed(4)} ${g.sy.toFixed(4)}) translate(${-FICHA.w / 2} -20)`}>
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
export const PROV = [
  { pueblo: { x: 250, y: 760 }, e: 0.55, c: { x: 250, y: 700, rx: 205, ry: 165 } },
  { pueblo: { x: 830, y: 920 }, e: 0.6, c: { x: 830, y: 860, rx: 215, ry: 170 } },
  { pueblo: { x: 540, y: 1360 }, e: 0.85, c: { x: 540, y: 1290, rx: 340, ry: 240 } },
];
/** contorno irregular (provincia) alrededor de un centro, cerrado */
export const contornoProv = (c: { x: number; y: number; rx: number; ry: number }, i: number) => {
  const pts: [number, number][] = [];
  for (let j = 0; j < 28; j++) {
    const a = (j / 28) * Math.PI * 2;
    const r = 1 + 0.08 * Math.sin(3 * a + i * 1.7) + 0.05 * Math.sin(7 * a + i);
    pts.push([c.x + c.rx * r * Math.cos(a), c.y + c.ry * r * Math.sin(a)]);
  }
  return M(pts);
};
export const CAMINO10 = 'M540 150C540 260 552 330 540 420';
export const RAMAL10 = ['M540 420C470 520 330 600 280 740', 'M540 420C640 560 760 760 800 900', 'M540 420C510 700 600 1000 560 1330'];
const TRONCO10 = 'M540 -20L540 150C540 260 552 330 540 420';
/** b3b4 (Karma: «los pueblos casi no se mueven»): el mando baja por el tronco y en la horqueta se abre en tres, uno por
 *  provincia («en CADA provincia»); cada contorno se traza cuando su rama llega a su pueblo. Antes bajaba una sola línea
 *  fina a la provincia del centro y los tres contornos salían juntos. Orden de las ramas = orden de `PROV`. */
const RAMA10 = [
  { d: 'M540 420C470 520 330 600 280 700', dura: 18, prov: 0 },
  { d: 'M540 420C640 560 760 700 810 860', dura: 22, prov: 1 },
  { d: 'M540 420C510 700 600 1000 560 1250', dura: 26, prov: 2 },
];
/** El fondo de P10 (las tres provincias, sus caminos y la muralla de Lima cortada arriba). Lo usan también Q10 y Q13 (b3b4). */
export const FondoProvincias: React.FC = () => (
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
);
const P10: React.FC<{ f: number }> = ({ f }) => {
  const TRONCO_DURA = 28;
  const kTronco = tramo(f, BE.debajo, TRONCO_DURA, 'solemne');
  const abre = BE.debajo + TRONCO_DURA - 2;
  const ramas = RAMA10.map((r, i) => {
    const desde = abre + [0, 2, 3][i];
    return { ...r, k: tramo(f, desde, r.dura, 'natural'), llega: desde + r.dura };
  });
  return (
    <g>
      <FondoProvincias />
      {ramas.map((r, i) => {
        const p = PROV[r.prov];
        const k = tramo(f, r.llega - 2, 14, 'ligero');
        if (k <= 0.002) return null;
        const d = contornoProv(p.c, r.prov);
        return (
          <g key={i}>
            <defs>
              <mask id={`v3e-prov-${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
                <path d={d} fill="none" stroke="#fff" strokeWidth={20} pathLength={1} strokeDasharray={`${k} 1`} />
              </mask>
            </defs>
            <path d={d} fill="none" stroke={TINTA.sombra} strokeWidth={7} strokeDasharray="22 14" strokeLinecap="round" mask={`url(#v3e-prov-${i})`} />
          </g>
        );
      })}
      <path d={TRONCO10} fill="none" stroke={TINTA.tinta} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${kTronco} 1`} />
      {ramas.map((r, i) => (r.k > 0.002 ? (
        <g key={i}>
          <path d={r.d} fill="none" stroke={TINTA.tinta} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${r.k} 1`} />
          {/* al llegar, un punto de tinta en el pueblo: el mando se asienta ahí */}
          {f >= r.llega ? <circle cx={Number(r.d.split(' ').slice(-2)[0])} cy={Number(r.d.split(' ').slice(-1)[0])} r={13 * tramo(f, r.llega, 5, 'ligero')} fill={TINTA.tinta} /> : null}
        </g>
      ) : null))}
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
export { Obj, Moneda, Fondo, SOLO };
export const PlanosB1B2: React.FC<{ f: number }> = ({ f }) => {
  const id = planoEn(f);
  switch (id) {
    case 'P0': return <MapaVirreinato f={f} opacidad={1} />;
    case 'P1': return <Iris f={f}><P1 f={f} /></Iris>;
    case 'P2': return <P2 f={f} />;
    case 'P3': return <P3 f={f} />;
    case 'P4': return <P4 f={f} />;
    case 'P5': return <P5 f={f} />;
    case 'P7': return <P7 f={f} />;
    case 'P8': return <P8 f={f} />;
    case 'P9': return <P9 f={f} />;
    case 'P9b': return <P9 f={f} cerca />;
    case 'P10': return <P10 f={f} />;
    default: return <P11 f={f} />;
  }
};

/**
 * Sonido de 0–30 s (además de la voz y la música de `ArbolSh03`): el golpe de la etiqueta, la bolsa SOLO mientras se mueve llena
 * (P2 al volcarse) y las monedas al tocar el cojín y el platillo de la balanza (P5, apertura V4c); una chinche por ficha.
 */
export const SonidoB1B2: React.FC = () => (
  <>
    <Sfx nombre="golpe" en={BE.etiquetaGolpe / FPS} fps={FPS} volumen={0.5} />
    <Sfx nombre="saco" en={(BE.vuelca + 1) / FPS} fps={FPS} volumen={0.3} dura={0.6} />
    <Sfx nombre="higgsfield/17-monedas-madera-a" en={(SALIDA[0] + CAIDA) / FPS} fps={FPS} volumen={0.4} dura={1.0} />
    {/* apertura V4c · la balanza: las monedas caen en el platillo (una por mano, la primera de cada una) y el fiel pasa en «abajo» */}
    {[0, 1, 2].map((i) => (
      <Sfx key={i} nombre="higgsfield/17-monedas-bolsa-b" en={(MONEDAS_BAL[i].sale + CAE_BAL) / FPS} fps={FPS} volumen={0.16} dura={0.35} />
    ))}
    <Sfx nombre="tic" en={(BE.abajo + 2) / FPS} fps={FPS} volumen={0.08} />
    <Sfx nombre="higgsfield/34-chinche-a" en={BE.ficha1 / FPS} fps={FPS} volumen={0.22} />
    <Sfx nombre="higgsfield/34-chinche-b" en={BE.ficha2 / FPS} fps={FPS} volumen={0.22} dura={1.0} />
  </>
);
