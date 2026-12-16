/**
 * sh03 · bloques 11 y 12 (150–179,3 s, cuadros 4500–5378), versión v3e: EL CIERRE, con el mismo montaje de planos cercanos con
 * cortes que 0–60 s. Conde de Cañete, el título comprado, el sillón donde nunca se sentó, Acapulco, «¿Era corrupto?» y la cifra.
 * Una oración o idea por plano; el corte cae en la palabra que lo dispara; la acción va dentro del plano y la cámara se mueve una
 * sola vez (R10, el empuje final hacia el sillón vacío). Guion de planos, fondos y motivo de cada corte:
 * `videos/shorts/ep1/sh03/v3/b11b12_v3e_planos.md`. Regla del short: NEGRO quien manda o cobra (el corregidor), CLARO quien paga
 * (el comerciante); desde «viaje», el comerciante es un contorno discontinuo (apagado). Lienzo de pantalla 1080 × 1920.
 *
 * El borde de entrada (4499 → 4500): R1 es un primer plano del comerciante solo, sobre ocre plano, sin nada que continúe del
 * plano anterior, para cortar limpio desde lo que haya en 4499 (lo arma otro constructor).
 */
import { createContext, useContext } from 'react';
import { Audio, interpolate, Sequence, staticFile } from 'remotion';
import { asienta, impacto, mix, tramo } from '../../../../direction/anim';
import { DURACION_V4, v3DeV4s, v4DeV3 } from '../retiempo';
import { Sfx } from '../SfxV4'; // en segundos V3: suena en V4 (retiempo.ts)
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { armar, medidaRotulo, Rotulo3, type Colocar } from '../elenco3';
import type { Pt } from '../mundo3';
import { rigDe2 } from '../personajes2/elenco';
import { LINEA, type Figura2 } from '../personajes2/figura';
import { libro2, sitial2 } from '../personajes2/objetos2';
import { FONDO2, FiguraPlana } from '../personajes2/Personaje2';
import { TextoClave } from '../personajes2/Rotulo2';
import { aD } from '../personajes/geometria';
import { Con, FondoSalon, Liso, M, R } from './fondos';
import { Conversion, Fondo, Moneda, NotaPlata, Obj } from './PlanosB1B2';

const FPS = 30;

/* ═════════════════════ tiempos: cortes y palabras (voz/palabras.json, cuadro = round(s × 30)) ═════════════════════ */
export const INICIO_B11B12 = 4500;
export const PLANOS1112 = {
  R1: [4500, 4597], R2: [4597, 4636], R3: [4636, 4705], R4: [4705, 4783], R5: [4783, 4926],
  R6: [4926, 4974], R7: [4974, 5102], R8: [5102, 5170], R9: [5170, 5235], R10: [5235, 5379],
} as const;
type IdR = keyof typeof PLANOS1112;
const planoR = (f: number): IdR => (Object.keys(PLANOS1112) as IdR[]).find((k) => f >= PLANOS1112[k][0] && f < PLANOS1112[k][1]) ?? 'R10';

/** palabras que disparan algo dentro de los planos */
export const BR = {
  titulo: 4502, conde: 4544, canete: 4557, virrey: 4611, sento: 4660, sillon: 4676, viaje: 4718, llegar: 4747, lima: 4758,
  acapulco: 4811, fecha: 4832, barco: 4878, peru: 4892, corrupto: 4934, gobernar: 4991, conoce: 5051, robo: 5075, pago: 5151,
  /** cierre V4d (Karma, 2026-12-13): la voz dice «el cargo que le dieron» (antes «el título»); V3 «título» 5178 = V4 «cargo» 173,80 s
   *  (retiempo: las anclas emparejan las dos palabras). Antes `titulo2`. */
  cargo: 5178,
  por: 5235, pesos: 5303, finVoz: 5317,
  /** Karma 12-12: la conversión entra con «doscientos» («250» V3 175,62 s = V4 172,44 s). Auditoría de dirección (2026-12-12):
   *  en 5250 caía en «solo», 0,61 s antes de la cifra (medido con palabras.json): se leía «≈ US$ 9 millones» antes de oír el precio */
  conversion: 5269,
  /** cierre V4d (Karma, 2026-12-13: «pasa a soles la tira grande del final»): «≈ S/ 31 millones*» cuelga bajo los dólares cuando la
   *  voz termina «pesos.» (V3 177,22 s = 5317 → V4 178,40 s): no pisa la cifra dicha ni el último golpe del tema, que cae en «pesos» */
  soles: 5318,
} as const;

/* ═════════════════════ piezas comunes ═════════════════════ */
const SITIAL_APAGADO = sitial2(false);
const SITIAL_LUZ = sitial2(true);

/**
 * El contorno apagado, HUECO: la silueta exterior en trazo discontinuo y adentro el fondo que haya detrás (cielo, mar, muro).
 * `FiguraPlana apagado` rellena el interior con un solo color; aquí la figura cruza dos fondos (R4, R5, R7), así que el mismo
 * dibujo se usa como máscara: el contorno discontinuo en blanco y los rellenos en negro encima.
 */
const Hueco: React.FC<{ id: string; fig: Figura2; c: Colocar; op?: number }> = ({ id, fig, c, op = 1 }) => {
  if (op <= 0.002) return null;
  const ds = fig.piezas.map((p) => p.formas.map((f) => aD(f)).join('')).filter(Boolean);
  return (
    <g transform={`translate(${c.x} ${c.y}) scale(${c.s})`} opacity={op < 0.999 ? op : undefined}>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x={-1600} y={-1600} width={3200} height={4000}>
          <g strokeLinecap="round" strokeLinejoin="round">
            {ds.map((d, i) => <path key={`c${i}`} d={d} fill="none" stroke="#fff" strokeWidth={LINEA * 2} strokeDasharray="7 11" />)}
            {ds.map((d, i) => <path key={`f${i}`} d={d} fill="#000" />)}
          </g>
        </mask>
      </defs>
      <rect x={-1600} y={-1600} width={3200} height={4000} fill={TINTA.tinta} mask={`url(#${id})`} />
    </g>
  );
};

/** Una figura entera (no apagada) colocada, con opacidad. */
const Figura: React.FC<{ fig: Figura2; c: Colocar; op?: number }> = ({ fig, c, op = 1 }) => (op <= 0.002 ? null : (
  <g transform={`translate(${c.x} ${c.y}) scale(${c.s})`} opacity={op < 0.999 ? op : undefined}>
    <FiguraPlana fig={fig} />
  </g>
));

/** Coloca al comerciante con un punto de su figura (en unidades de la figura) en un punto de la pantalla. */
const comercianteEn = (s: number, punto: Pt, ancla: [number, number] = [0, 0], entero = false, mira: 1 | -1 = 1) => {
  const c: Colocar = { x: punto.x - s * ancla[0] * mira, y: punto.y - s * ancla[1], s, mira };
  return { c, a: armar('comerciante', rigDe2('comerciante', 'quieto'), { entero }, c) };
};
/** la golilla del comerciante, en unidades de la figura (origen = base del cuello) */
const GOLILLA: [number, number] = [18, 14];

/* ─────────── el precio: la pila y la etiqueta grande (las mismas de P2, en su lienzo; `desdeP2` las lleva a otro sitial) ─────────── */
const S2 = { x: 600, y: 1960, s: 3.4 };
const COJIN_Y = S2.y - 214 * S2.s;
const PX = 560;
const PILA: Pt[] = [
  { x: PX, y: COJIN_Y + 8 }, { x: PX - 84, y: COJIN_Y + 14 }, { x: PX + 84, y: COJIN_Y + 12 }, { x: PX - 160, y: COJIN_Y + 20 }, { x: PX + 160, y: COJIN_Y + 18 },
  { x: PX - 42, y: COJIN_Y - 18 }, { x: PX + 42, y: COJIN_Y - 16 }, { x: PX - 120, y: COJIN_Y - 8 }, { x: PX + 122, y: COJIN_Y - 9 },
  { x: PX, y: COJIN_Y - 44 }, { x: PX - 80, y: COJIN_Y - 36 }, { x: PX + 78, y: COJIN_Y - 37 },
];
const ETQ = { x: 270, y: COJIN_Y + 36, w: 610, h: 124, tam: 72, rot: -3 };
const EtiquetaPrecio: React.FC = () => (
  <g>
    <path d={`M0 0H${ETQ.w}V${ETQ.h}H0Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${ETQ.w - 6} 10L${ETQ.w + 34} ${ETQ.h / 2}L${ETQ.w - 6} ${ETQ.h - 10}`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={ETQ.w + 8} cy={ETQ.h / 2} r={8} fill={FONDO3.palacio} stroke={TINTA.tinta} strokeWidth={3} />
    <TextoClave x={22} y={ETQ.h / 2 + ETQ.tam * 0.36} fontSize={ETQ.tam} fill={TINTA.tinta}>250 000 pesos</TextoClave>
  </g>
);
/** la pila y la etiqueta (giro: grados que se suman a la inclinación de la etiqueta) */
const PilaYEtiqueta: React.FC<{ giro?: number; conv?: number; soles?: number }> = ({ giro = 0, conv = 0, soles = 0 }) => (
  <g>
    {PILA.map((p, i) => <Moneda key={i} x={p.x} y={p.y} />)}
    <g transform={`translate(${ETQ.x} ${ETQ.y}) rotate(${(ETQ.rot + giro).toFixed(3)})`}>
      <EtiquetaPrecio /><Conversion k={conv} e={1.35} /><Conversion k={soles} e={1.35} fila={1} />
    </g>
  </g>
);
const desdeP2 = (S: { x: number; y: number; s: number }) => `translate(${S.x} ${S.y}) scale(${S.s / S2.s}) translate(${-S2.x} ${-S2.y})`;

/** El sillón (apagado o encendido) con la pila y la etiqueta, al pie `S`. `luz` = cuánto se encendió el tapiz. */
const SillonConPrecio: React.FC<{ S: { x: number; y: number; s: number }; luz?: number; conv?: number; soles?: number }> = ({ S, luz = 1, conv = 0, soles = 0 }) => (
  <g>
    {luz < 0.999 ? <Obj fig={SITIAL_APAGADO} x={S.x} y={S.y} s={S.s} /> : null}
    <Obj fig={SITIAL_LUZ} x={S.x} y={S.y} s={S.s} op={luz} />
    <g transform={desdeP2(S)}><PilaYEtiqueta conv={conv} soles={soles} /></g>
  </g>
);

/* ─────────── la etiqueta chica del título (la misma familia que la del precio: tira, punta y ojal) ─────────── */
const TIT = { l1: 'conde de Cañete', l2: 'título comprado', tam1: 46, tam2: 34, padX: 22 };
/** Karma 12-12: la segunda etiqueta, la del cargo de virrey, en el mismo estilo (R9) */
const TIT_VIRREY = { ...TIT, l1: 'virrey del Perú', l2: 'cargo comprado' }; // Karma 12-12: el virreinato fue un cargo, no un título
const TIT_W = TIT.padX * 2 + TIT.l1.length * TIT.tam1 * 0.6;
const TIT_H = 120;
/** origen = el ojal (donde ata el hilo); el cuerpo de la tira sale hacia +x */
const EtiquetaTitulo: React.FC<{ n1?: number; n2?: number; T?: typeof TIT }> = ({ T = TIT, n1 = T.l1.length, n2 = T.l2.length }) => (
  <g strokeLinejoin="round">
    <path d={`M36 ${-TIT_H / 2}H${36 + TIT_W}V${TIT_H / 2}H36Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d={`M42 ${-TIT_H / 2 + 10}L2 0L42 ${TIT_H / 2 - 10}`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <circle cx={16} cy={0} r={7} fill={TINTA.tinta} />
    {n1 > 0 ? <TextoClave x={36 + T.padX} y={-TIT_H / 2 + 14 + T.tam1 * 0.8} fontSize={T.tam1} fill={TINTA.tinta}>{T.l1.slice(0, n1)}</TextoClave> : null}
    {n2 > 0 ? <text x={36 + T.padX} y={TIT_H / 2 - 18} fontFamily={fuente.maquina} fontSize={T.tam2} fill={TINTA.sombra}>{T.l2.slice(0, n2)}</text> : null}
  </g>
);
/** el hilo (con su comba) de la golilla al ojal */
const Hilo: React.FC<{ de: Pt; a: Pt; ancho?: number }> = ({ de, a, ancho = 4 }) => {
  const cx = (de.x + a.x) / 2, cy = Math.max(de.y, a.y) + 30;
  return <path d={`M${de.x.toFixed(1)} ${de.y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${a.x.toFixed(1)} ${a.y.toFixed(1)}`} fill="none" stroke={TINTA.tinta} strokeWidth={ancho} strokeLinecap="round" />;
};
/** La etiqueta del título colgada: hilo de `golilla` a `ojal`; `e` escala; `giro` en grados; `velo` 0–1 */
const TituloColgado: React.FC<{ golilla: Pt; ojal: Pt; e: number; giro?: number; aplasta?: { sx: number; sy: number }; n1?: number; n2?: number; velo?: number; T?: typeof TIT }> = ({
  golilla, ojal, e, giro = 0, aplasta = { sx: 1, sy: 1 }, n1, n2, velo = 0, T,
}) => (
  <g>
    <Hilo de={golilla} a={ojal} ancho={Math.max(3, 4 * e)} />
    <circle cx={golilla.x} cy={golilla.y} r={6 * Math.max(0.6, e)} fill={TINTA.tinta} />
    <g transform={`translate(${ojal.x.toFixed(1)} ${ojal.y.toFixed(1)}) rotate(${giro.toFixed(3)}) scale(${(e * aplasta.sx).toFixed(4)} ${(e * aplasta.sy).toFixed(4)})`}>
      <EtiquetaTitulo n1={n1} n2={n2} T={T} />
      {velo > 0.002 ? <path d={`M0 ${-TIT_H / 2 - 6}H${42 + TIT_W}V${TIT_H / 2 + 6}H0Z`} fill={FONDO2.ocre} opacity={0.62 * velo} /> : null}
    </g>
  </g>
);

/** Un trazado punteado que avanza hasta `k` (fracción del largo), con su punta hueca (el camino al sillón, R3 y R7). */
const Punteado: React.FC<{ id: string; d: string; k: number; ancho?: number }> = ({ id, d, k, ancho = 9 }) => (k <= 0.004 ? null : (
  <g>
    <defs>
      <mask id={id} maskUnits="userSpaceOnUse" x={-100} y={-100} width={1280} height={2120}>
        <path d={d} fill="none" stroke="#fff" strokeWidth={ancho * 3} pathLength={1} strokeDasharray={`${k} 1`} />
      </mask>
    </defs>
    <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={ancho} strokeLinecap="round" strokeDasharray={`1 ${ancho * 2.4}`} mask={`url(#${id})`} />
  </g>
));
/** curva cuadrática de a a b con la comba hacia arriba (`alto` px) */
const arcoD = (a: Pt, b: Pt, alto: number) => `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${((a.x + b.x) / 2).toFixed(1)} ${(Math.min(a.y, b.y) - alto).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;

/* ═════════════════════ R1 · «título de noble, el de conde de Cañete» (PP, ocre) ═════════════════════ */
/* Auditoría de dirección (2026-12-12): la línea 2, «título comprado», empezaba en el FIN de «Cañete» (4570) y terminaba de
   escribirse en el cuadro del corte (4580): nunca se veía entera. Ahora empieza en «Cañete» (V3 151,90 s = 4557) y el corte a R2
   pasa de 4580 a 4597, 0,47 s antes de «virrey»: «título comprado» (15 c, 0,9 s a 17 c/s) queda entero 1,0 s. */
const R1C = comercianteEn(2.7, { x: 290, y: 940 });
const R1_GOL = R1C.a.mundo(GOLILLA);
const R1_OJAL: Pt = { x: R1_GOL.x + 150, y: R1_GOL.y + 450 };
const CAE_TIT = 8;
const R1: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const kCae = tramo(f, BR.titulo, CAE_TIT, 'tenso');
  const toca = (BR.titulo + CAE_TIT) / FPS;
  const ojal = { x: R1_OJAL.x, y: R1_OJAL.y - 300 * (1 - kCae) };
  const n1 = Math.floor(TIT.l1.length * tramo(f, BR.conde, BR.canete - BR.conde, 'ligero'));
  const n2 = Math.floor(TIT.l2.length * tramo(f, BR.canete, 10, 'ligero'));
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO2.ocre} /></Fondo>
      <Figura fig={R1C.a.fig} c={R1C.c} />
      {f >= BR.titulo ? (
        <TituloColgado golilla={R1_GOL} ojal={ojal} e={1} giro={8 + asienta(t, toca, 5, 9, 3)} aplasta={impacto(t, toca, 0.025)} n1={n1} n2={n2} />
      ) : null}
    </g>
  );
};

/* ═════════════════════ R2 · «y luego, el de virrey» (el sillón apagado se enciende, rima con P3) ═════════════════════ */
const S_R2 = { x: 540, y: 1500, s: 2.1 };
/** V4: fin de «Perú» (170,02–170,28 s según Scribe con el virrey V4e del 2026-12-13, +15,405 s; 154,61–155,11 con la apertura V4c,
 *  +2,100 s; 152,51–153,01 antes; 150,48–150,98 antes de los silencios del 12-12) en cuadros V3: el rótulo termina de escribirse con
 *  la palabra (170,438 = 155,033 + 15,405) */
const PERU_V4 = v3DeV4s(170.438);
const R2: React.FC<{ f: number }> = ({ f }) => {
  const luz = tramo(f, BR.virrey, 10, 'natural');
  const cresta = { x: S_R2.x, y: S_R2.y - 556 * S_R2.s };
  return (
    <g>
      <Fondo><FondoSalon cx={S_R2.x} piso={S_R2.y} e={1.25} /></Fondo>
      <SillonConPrecio S={S_R2} luz={luz} />
      {/* V4: la voz dice «el de virrey del Perú» (Karma 12-12): el rótulo dice el cargo entero y se escribe de «virrey» a «Perú» */}
      <Rotulo3 id="v3e-r2-virrey" texto="virrey del Perú" x={S_R2.x - medidaRotulo('virrey del Perú').w / 2} y={216} ancla={{ x: cresta.x, y: cresta.y + 6 }} k={tramo(f, BR.virrey - 3, PERU_V4 - (BR.virrey - 3), 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R3 · «Pero nunca se sentó en el sillón» (los dos: él y el sillón; el camino no llega) ═════════════════════ */
const S_R3 = { x: 830, y: 1640, s: 1.45 };
const R3C = comercianteEn(1.9, { x: 220, y: 820 });
const R3_GOL = R3C.a.mundo(GOLILLA);
const R3_OJAL: Pt = { x: R3_GOL.x + 20, y: R3_GOL.y + 420 };
const R3_CAMINO = arcoD({ x: R3C.a.anclas.cabeza.x + 230, y: R3_GOL.y + 230 }, { x: S_R3.x - 30, y: S_R3.y - 236 * S_R3.s }, 150);
const R3: React.FC<{ f: number }> = ({ f }) => {
  const k = 0.68 * tramo(f, BR.sento, BR.sillon - BR.sento, 'pesado');
  return (
    <g>
      <Fondo><FondoSalon cx={S_R3.x} piso={S_R3.y} e={0.95} /></Fondo>
      <SillonConPrecio S={S_R3} />
      <Figura fig={R3C.a.fig} c={R3C.c} />
      <TituloColgado golilla={R3_GOL} ojal={R3_OJAL} e={0.64} giro={6} />
      <Punteado id="v3e-r3-camino" d={R3_CAMINO} k={k} ancho={12} />
    </g>
  );
};

/* ═════════════════════ R4 · «Murió en el viaje, antes de llegar a Lima» (cielo y mar; se apaga; Lima lejos) ═════════════════════ */
const HORIZONTE4 = 1250;
const R4C = comercianteEn(2.1, { x: 400, y: 900 });
const LIMA4: Pt = { x: 860, y: HORIZONTE4 };
/** Lima en el horizonte: el cerro detrás y la ciudad baja con dos torres y una cúpula (genérica, como el Lima del árbol) */
const LimaLejos: React.FC<{ p: Pt; e: number; k: number }> = ({ p, e, k }) => {
  if (k <= 0.002) return null;
  const { x, y } = p;
  const cerro = `M${x - 170 * e} ${y}C${x - 90 * e} ${y - 60 * e} ${x - 30 * e} ${y - 150 * e} ${x + 30 * e} ${y - 150 * e}C${x + 90 * e} ${y - 150 * e} ${x + 140 * e} ${y - 50 * e} ${x + 200 * e} ${y}Z`;
  const casas = M([[x - 120 * e, y], [x - 120 * e, y - 34 * e], [x + 150 * e, y - 34 * e], [x + 150 * e, y]]);
  const torre = (tx: number) => M([[tx - 9 * e, y - 30 * e], [tx - 9 * e, y - 82 * e], [tx, y - 96 * e], [tx + 9 * e, y - 82 * e], [tx + 9 * e, y - 30 * e]]);
  const cupula = `M${x + 30 * e} ${y - 30 * e}V${y - 52 * e}A${22 * e} ${22 * e} 0 0 1 ${x + 74 * e} ${y - 52 * e}V${y - 30 * e}Z`;
  return (
    <g>
      <defs>
        <clipPath id="v3e-r4-lima"><rect x={x - 200 * e} y={y - 170 * e * k} width={420 * e} height={170 * e * k + 2} /></clipPath>
      </defs>
      <g clipPath="url(#v3e-r4-lima)">
        <Con d={cerro} fill={FONDO3.cerro} linea={FONDO3.lineaLejos} ancho={3} />
        <Con d={casas} fill={FONDO3.puebloMuro} linea={FONDO3.lineaMedia} ancho={3} />
        <Con d={torre(x - 50 * e)} fill={FONDO3.puebloMuro} linea={FONDO3.lineaMedia} ancho={3} />
        <Con d={torre(x - 20 * e)} fill={FONDO3.puebloMuro} linea={FONDO3.lineaMedia} ancho={3} />
        <Con d={cupula} fill={FONDO3.puebloMuro} linea={FONDO3.lineaMedia} ancho={3} />
      </g>
    </g>
  );
};
/** el mar: una masa y unas pocas líneas de ola, quietas (el mar no es la noticia) */
const Mar: React.FC<{ y0: number; y1?: number; olas?: number }> = ({ y0, y1 = 1940, olas = 5 }) => (
  <g>
    <Con d={R(-20, y0, 1120, y1 - y0)} fill={FONDO3.cerroLejos} linea={FONDO3.lineaLejos} ancho={3} />
    {Array.from({ length: olas }, (_, i) => {
      const y = y0 + 60 + i * i * 22 + i * 40;
      const x0 = ((i * 337) % 700) - 60;
      return <path key={i} d={`M${x0} ${y}q40 -12 80 0t80 0`} fill="none" stroke={FONDO3.lineaLejos} strokeWidth={3 + i * 0.6} strokeLinecap="round" />;
    })}
  </g>
);
const R4: React.FC<{ f: number }> = ({ f }) => {
  const kApaga = tramo(f, BR.viaje, 18, 'natural');
  const kLima = tramo(f, BR.llegar, 10, 'ligero');
  return (
    <g>
      <Fondo>
        <Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
        <Mar y0={HORIZONTE4} />
      </Fondo>
      <LimaLejos p={LIMA4} e={0.9} k={kLima} />
      <Figura fig={R4C.a.fig} c={R4C.c} op={1 - kApaga} />
      <Hueco id="v3e-r4-hueco" fig={R4C.a.fig} c={R4C.c} op={kApaga} />
      <Rotulo3 id="v3e-r4-lima" texto="Lima" x={LIMA4.x - medidaRotulo('Lima').w / 2 + 10} y={980} ancla={{ x: LIMA4.x + 30, y: LIMA4.y - 140 }} k={tramo(f, BR.lima - 6, 8, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R5 · «Cayó enfermo en Acapulco, mientras esperaba el barco al Perú» (la bahía) ═════════════════════ */
const HORIZONTE5 = 1080;
const PLAYA5 = 1480;
const R5C = comercianteEn(0.95, { x: 300, y: 1690 }, [0, 586], true);
const BARCO5: Pt = { x: 700, y: HORIZONTE5 };
/** el barco, chico, en el horizonte: casco, dos palos y sus velas (lo que esperaba; no llega) */
const Barco: React.FC<{ p: Pt; e: number; k: number; f: number }> = ({ p, e, k, f }) => {
  if (k <= 0.002) return null;
  const vaiven = 1.6 * Math.sin((f / FPS) * 2.1);
  const casco = `M${-60 * e} ${-16 * e}H${62 * e}L${44 * e} 0H${-46 * e}Z`;
  const vela = (x: number, alto: number) => `M${x * e} ${-20 * e}V${-alto * e}C${(x + 22) * e} ${-alto * 0.8 * e} ${(x + 26) * e} ${-alto * 0.4 * e} ${(x + 20) * e} ${-24 * e}Z`;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${vaiven.toFixed(3)})`} opacity={k}>
      <line x1={-16 * e} y1={-16 * e} x2={-16 * e} y2={-74 * e} stroke={TINTA.sombra} strokeWidth={3} />
      <line x1={18 * e} y1={-16 * e} x2={18 * e} y2={-62 * e} stroke={TINTA.sombra} strokeWidth={3} />
      <path d={vela(-16, 72)} fill={TINTA.luz} stroke={TINTA.sombra} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={vela(18, 60)} fill={TINTA.luz} stroke={TINTA.sombra} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={casco} fill={TINTA.sombra} stroke={TINTA.sombra} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
};
/** la ficha a máquina (la de P9), escrita en dos tiempos: el lugar con la voz, la fecha al terminar la frase */
const FICHA5 = { x: 96, y: 300, tam: 44, l1: 'Acapulco', l2: ' · 20 de abril de 1697' };
const FICHA5_W = 44 + (FICHA5.l1.length + FICHA5.l2.length) * FICHA5.tam * 0.6;
const FICHA5_H = 96;
const R5: React.FC<{ f: number }> = ({ f }) => {
  const kFicha = tramo(f, BR.acapulco - 4, 6, 'natural');
  const n1 = Math.floor(FICHA5.l1.length * tramo(f, BR.acapulco, 8, 'ligero'));
  const n2 = Math.floor(FICHA5.l2.length * tramo(f, BR.fecha, 20, 'ligero'));
  const cab = R5C.a.anclas.cabeza;
  const kHilo = tramo(f, BR.acapulco + 6, 10, 'ligero');
  const desde = { x: FICHA5.x + 120, y: FICHA5.y + FICHA5_H };
  const hasta = { x: cab.x, y: cab.y - 150 * R5C.c.s };
  return (
    <g>
      <Fondo>
        <Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
        {/* el cerro de la bahía, a la izquierda, y la punta del otro lado, lejos */}
        <Con d={`M-20 ${HORIZONTE5 + 30}V700C80 690 200 760 300 860C380 940 470 1010 560 ${HORIZONTE5 + 30}Z`} fill={FONDO3.cerro} linea={FONDO3.lineaMedia} ancho={3} />
        <Con d={`M820 ${HORIZONTE5}C870 1010 960 960 1100 950V${HORIZONTE5}Z`} fill={FONDO3.cerroLejos} linea={FONDO3.lineaLejos} ancho={3} />
        <Mar y0={HORIZONTE5} y1={PLAYA5 + 40} olas={4} />
        <Con d={`M-20 ${PLAYA5}C240 ${PLAYA5 - 40} 620 ${PLAYA5 + 30} 1100 ${PLAYA5 - 20}V1940H-20Z`} fill={FONDO3.camino} linea={FONDO3.lineaMedia} ancho={3} />
      </Fondo>
      <Barco p={BARCO5} e={1.3} k={tramo(f, BR.barco, 12, 'ligero')} f={f} />
      <Hueco id="v3e-r5-hueco" fig={R5C.a.fig} c={R5C.c} />
      {kHilo > 0.002 ? <line x1={desde.x} y1={desde.y} x2={mix(desde.x, hasta.x, kHilo)} y2={mix(desde.y, hasta.y, kHilo)} stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" /> : null}
      {kHilo > 0.95 ? <circle cx={hasta.x} cy={hasta.y} r={7} fill={TINTA.tinta} /> : null}
      {kFicha > 0.002 ? (
        <g opacity={kFicha}>
          <rect x={FICHA5.x + 5} y={FICHA5.y + 5} width={FICHA5_W} height={FICHA5_H} fill={TINTA.tinta} opacity={0.25} />
          <rect x={FICHA5.x} y={FICHA5.y} width={FICHA5_W} height={FICHA5_H} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
          <TextoClave x={FICHA5.x + 22} y={FICHA5.y + FICHA5_H / 2 + FICHA5.tam * 0.34} fontSize={FICHA5.tam} fill={TINTA.tinta}>
            {FICHA5.l1.slice(0, n1)}
            {n2 > 0 ? <tspan fontFamily={fuente.maquina} fontWeight={400} fill={TINTA.sombra}>{FICHA5.l2.slice(0, n2)}</tspan> : null}
          </TextoClave>
        </g>
      ) : null}
    </g>
  );
};

/* ═════════════════════ R6 · «¿Era corrupto?» (el contorno de cerca, sobre ocre) ═════════════════════ */
const R6_S = 5.0;
const R6C = (() => {
  const prueba = comercianteEn(R6_S, { x: 0, y: 0 });
  const cab = prueba.a.anclas.cabeza;
  return comercianteEn(R6_S, { x: 540 - cab.x, y: 1120 - cab.y });
})();
const PREGUNTA = '¿Era corrupto?';
const PREG_X = 540 - medidaRotulo(PREGUNTA).w / 2;
const R6: React.FC<{ f: number }> = ({ f }) => {
  const cab = R6C.a.anclas.cabeza;
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO2.ocre} /></Fondo>
      <Hueco id="v3e-r6-hueco" fig={R6C.a.fig} c={R6C.c} />
      <Rotulo3 id="v3e-r6-preg" texto={PREGUNTA} x={PREG_X} y={216} ancla={{ x: cab.x + 40, y: cab.y - 128 * R6_S - 10 }} k={tramo(f, BR.corrupto, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R7 · «No alcanzó a gobernar, así que no se le conoce ningún robo» (los dos pisos, como Q4) ═════════════════════ */
const NIVEL7 = 940;
const S_R7 = { x: 780, y: 880, s: 0.95 };
const R7C = comercianteEn(0.78, { x: 250, y: 880 }, [0, 586], true);
const R7_CAMINO = arcoD({ x: 370, y: 600 }, { x: S_R7.x - 30, y: S_R7.y - 226 * S_R7.s }, 90);
const C7 = { x: 250, y: 1280, s: 1.3, mira: 1 as const };
const CORR7 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C7);
const LIBRO7 = { x: 740, y: 1800, s: 1.9 };
const LIBRO7_FIG = libro2(true, [11, 5]);
const LIBRO7_CERRADO = libro2(false);
const aLibro7 = (x: number, y: number): Pt => ({ x: LIBRO7.x + LIBRO7.s * x, y: LIBRO7.y + LIBRO7.s * y });
/** las rayas de más de COBRÓ (6.ª a 11.ª), en unidades del libro */
const DEMAS = { x0: -92, x1: -36, y0: -124, y1: -36 };
/**
 * sh03 partido en dos (2026-12-16): en la parte 1 no se cuenta la historia del corregidor, así que el plano de «ningún robo» no
 * puede señalar con el arco rojo al que sí cobró: queda el recuadro y sale el arco (`../partido/guiones.md`, parte 1 · Imagen).
 */
export const VarianteR7 = createContext<{ sinArco: boolean }>({ sinArco: false });
const R7: React.FC<{ f: number }> = ({ f }) => {
  const { sinArco } = useContext(VarianteR7);
  const kCamino = 0.68 * tramo(f, BR.gobernar, 14, 'pesado');
  const kAbre = tramo(f, BR.conoce, 8, 'natural');
  const kRecuadro = tramo(f, BR.robo, 14, 'solemne');
  const kArco = sinArco ? 0 : tramo(f, BR.robo + 10, 12, 'ligero');
  const a = aLibro7(DEMAS.x0, DEMAS.y0), b = aLibro7(DEMAS.x1, DEMAS.y1);
  const rec = `M${a.x} ${a.y}H${b.x}V${b.y}H${a.x}Z`;
  // el arco rojo va de las rayas de más al pecho del que cobró (no a su mano, que ya está sobre el libro)
  const pecho = { x: C7.x + 70 * C7.s, y: C7.y + 170 * C7.s };
  const arco = arcoD({ x: a.x - 8, y: b.y - 10 }, pecho, 50);
  const cab = R7C.a.anclas.cabeza;
  return (
    <g>
      <defs>
        <clipPath id="v3e-r7-arriba"><rect x={0} y={0} width={1080} height={NIVEL7} /></clipPath>
        <clipPath id="v3e-r7-abajo"><rect x={0} y={NIVEL7} width={1080} height={1920 - NIVEL7} /></clipPath>
      </defs>
      <g clipPath="url(#v3e-r7-arriba)">
        <Fondo><FondoSalon cx={S_R7.x} piso={S_R7.y} e={0.75} /></Fondo>
        <SillonConPrecio S={S_R7} />
        <Hueco id="v3e-r7-hueco" fig={R7C.a.fig} c={R7C.c} />
        <Punteado id="v3e-r7-camino" d={R7_CAMINO} k={kCamino} ancho={9} />
      </g>
      <g clipPath="url(#v3e-r7-abajo)">
        <Fondo><rect x={0} y={NIVEL7} width={1080} height={1920 - NIVEL7} fill={FONDO2.ocre} /></Fondo>
        <Figura fig={CORR7.fig} c={C7} />
        {/* «conoce»: el libro de sus cuentas se abre (lo que se sabe de él está anotado); «robo»: el rojo */}
        <Obj fig={LIBRO7_CERRADO} x={LIBRO7.x} y={LIBRO7.y} s={LIBRO7.s} op={1 - kAbre} />
        <Obj fig={LIBRO7_FIG} x={LIBRO7.x} y={LIBRO7.y} s={LIBRO7.s} op={kAbre} />
        {kRecuadro > 0.002 ? <path d={rec} fill="none" stroke={TINTA.rojo} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={`${kRecuadro} 1`} /> : null}
        {/* auditoría de color (v4/auditoria_color.md §H2): el arco y el punto cruzan el traje negro, donde el rojo da 2,37:1 contra
            la tinta (medido); con la orla de luz debajo, como en el golpe (PlanosB9B10), da 5,42:1 contra la orla */}
        {kArco > 0.002 ? <path d={arco} fill="none" stroke={TINTA.luz} strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray={`${kArco} 1`} /> : null}
        {kArco > 0.97 ? <circle cx={pecho.x} cy={pecho.y} r={14} fill={TINTA.luz} /> : null}
        {kArco > 0.002 ? <path d={arco} fill="none" stroke={TINTA.rojo} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={`${kArco} 1`} /> : null}
        {kArco > 0.97 ? <circle cx={pecho.x} cy={pecho.y} r={10} fill={TINTA.rojo} /> : null}
      </g>
      <line x1={0} y1={NIVEL7} x2={1080} y2={NIVEL7} stroke={TINTA.tinta} strokeWidth={6} />
      <Rotulo3 id="v3e-r7-preg" texto={PREGUNTA} x={PREG_X} y={140} ancla={{ x: cab.x + 10, y: cab.y - 128 * R7C.c.s }} k={1} />
    </g>
  );
};

/* ═════════════════════ R8 · «Lo único seguro es lo que pagó» (el cojín de cerca: la pila y la cifra salen del velo) ═════════════════════ */
/** el cojín de cerca: la cifra a lo ancho del cuadro */
const CERCA8 = 1.45;
const R8: React.FC<{ f: number }> = ({ f }) => {
  const velo = 1 - tramo(f, BR.pago, 10, 'natural');
  return (
    <g>
      <g transform={`translate(540 980) scale(${CERCA8}) translate(${-PX} ${-(COJIN_Y + 40)})`}>
        <Fondo><FondoSalon cx={S2.x} piso={S2.y} e={2.6} /></Fondo>
        <Obj fig={SITIAL_LUZ} x={S2.x} y={S2.y} s={S2.s} />
        <PilaYEtiqueta />
      </g>
      {velo > 0.002 ? <rect x={0} y={0} width={1080} height={1920} fill={FONDO2.ocre} opacity={0.45 * velo} /> : null}
    </g>
  );
};

/* ═════════════════════ R9 · «y el cargo que le dieron» (el contorno y su etiqueta; después, quieto) ═════════════════════ */
const R9C = comercianteEn(2.3, { x: 360, y: 900 });
const R9_GOL = R9C.a.mundo(GOLILLA);
const R9_OJAL: Pt = { x: R9_GOL.x + 130, y: R9_GOL.y + 220 };
/** Karma 12-12: debajo, del mismo hilo de la golilla, «virrey del Perú · cargo comprado» (el cargo que compró) */
const R9_OJAL2: Pt = { x: R9_GOL.x + 150, y: R9_GOL.y + 410 };
const R9: React.FC<{ f: number }> = ({ f }) => {
  const velo = 1 - tramo(f, BR.cargo, 8, 'natural');
  // entra con «cargo» (la primera sale del velo en 5178–5186; esta, 5180–5186; V4 173,87–174,07 s, la palabra 173,80–174,06): 1 rótulo
  // nuevo, 2 encendidos. 29 caracteres a 17 c/s = 1,7 s: entra sin escribirse para que dure lo que se tarda en leer hasta el corte
  // (5235 = «Por», V4 175,65 s: 1,78 s en pantalla)
  const k2 = tramo(f, BR.cargo + 2, 6, 'ligero');
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO2.ocre} /></Fondo>
      <Hueco id="v3e-r9-hueco" fig={R9C.a.fig} c={R9C.c} />
      {k2 > 0.002 ? <g opacity={k2}><TituloColgado golilla={R9_GOL} ojal={R9_OJAL2} e={0.92} giro={4} T={TIT_VIRREY} /></g> : null}
      <TituloColgado golilla={R9_GOL} ojal={R9_OJAL} e={0.92} giro={8} velo={velo} />
    </g>
  );
};

/* ═════════════════════ R10 · «Por tan solo doscientos cincuenta mil pesos» (el sillón vacío; la imagen final) ═════════════════════ */
const S_R10 = { x: 540, y: 1500, s: 2.1 };
const CENTRO10: Pt = { x: 540, y: 1000 };
const R10: React.FC<{ f: number }> = ({ f }) => {
  // el único movimiento de cámara del tramo: hacia el cojín vacío, y se detiene en «pesos»
  const e = 1 + 0.06 * tramo(f, BR.por, BR.pesos - BR.por, 'solemne');
  // Karma 12-12: «≈ US$ 9 millones*» cuelga de la etiqueta mientras la voz dice la cifra (entra con «doscientos»). Cierre V4d (Karma,
  // 2026-12-13): «≈ S/ 31 millones*» cuelga debajo, otra tira del mismo tamaño, cuando la voz termina «pesos.» (V4 178,43 s → último
  // cuadro 180,47 s: 2,0 s para 17 caracteres, 1,0 s a 17 c/s). Un rótulo nuevo a la vez; encendidos: etiqueta, dólares, nota, soles = 4.
  // La nota ya no repite los soles: solo «*valor de su plata al precio de hoy (dic. 2026)» (47 c, ya leídos en P2), quieta hasta el
  // final, fuera del grupo con empuje: no se mueve
  return (
    <>
    <g transform={`translate(${CENTRO10.x} ${CENTRO10.y}) scale(${e.toFixed(5)}) translate(${-CENTRO10.x} ${-CENTRO10.y})`}>
      <Fondo><FondoSalon cx={S_R10.x} piso={S_R10.y} e={1.25} /></Fondo>
      <SillonConPrecio S={S_R10} conv={tramo(f, BR.conversion, 8, 'ligero')} soles={tramo(f, BR.soles, 8, 'ligero')} />
    </g>
    <NotaPlata k={tramo(f, BR.conversion + 12, 8, 'ligero')} />
    </>
  );
};

/* ═════════════════════ el montaje ═════════════════════ */
export const PlanosB11B12: React.FC<{ f: number }> = ({ f }) => {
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
    default: return <R10 f={f} />;
  }
};

/* ═════════════════════ sonido de 150–179,3 s ═════════════════════ */
/**
 * Música propia del tramo (en el árbol, la pista TEMPORAL del hueco, `HUECO` en ArbolSh03, se cruza con la cama al entrar).
 * - Cama: 001/s06-puente (re menor, quieta; −18,5 LUFS en sus primeros 12 s), a −19,5 dB → ≈ −38 LUFS, 22 dB bajo la voz.
 * - El tema del canal (001/s07-tema, re menor; el tema «solo al final», §1.3) entra en «mientras esperaba» y su último ataque
 *   (15,42 s de la pista, medido) cae en «pesos» (V3 5303 → V4 5281, 176,02 s): la cadencia del guion. Bajo la voz a −24 dB (≈ −38
 *   LUFS); cuando la voz termina (5317) sube a −15 dB y el tema se apaga solo; un fundido de 12 cuadros al final.
 * Un solo efecto: el papel de la etiqueta del título al asentarse. La muerte, Acapulco y el rojo no se sonorizan.
 */
const CAMA = 'videos/001-el-hombre/musica/s06-puente.mp3';
const TEMA = 'videos/001-el-hombre/musica/s07-tema.mp3';
const db = (x: number) => Math.pow(10, x / 20);
/* V4 (retiempo.ts): la cama y el tema se programan en cuadros V3 y suenan en su cuadro V4; las curvas de volumen van en cuadros
   V4. El tema entra y cadencia en el tramo de desfase constante (−3,180 s): su último ataque sigue cayendo en «pesos». */
const CAMA_4 = v4DeV3(INICIO_B11B12);
/* auditoría de sonido (2026-12-12): con los silencios añadidos a la voz, `v4DeV3(TEMA_DESDE)` deja el tema ANTES del silencio de
   162,76 s y su último ataque caía 0,41 s antes de «pesos» (175,62 contra 176,02 s). El tema corre a tiempo real: se cuenta hacia
   atrás desde «pesos» en V4. */
const TEMA_4 = v4DeV3(BR.pesos) - Math.round(15.42 * FPS);
const FIN_VOZ_4 = v4DeV3(BR.finVoz);
const FIN_4 = DURACION_V4;
/** La música del tramo (cama y tema); el efecto va en `EfectosB11B12`. */
export const SonidoB11B12: React.FC = () => (
  <>
    {/* auditoría de sonido V4 (2026-12-12): la cama se iba en TEMA_4+6…+60 y el tema abre callado (−18 LUFS sus primeros 3 s, −13
        desde el segundo 3,0 de la pista, medido): la música caía 5 dB (−37 → −42 LUFS momentáneo) justo en la pausa de «Acapulco» (160,1–161,0 s de la voz de antes de los silencios del 12-12).
        Ahora la cama se sostiene hasta que el tema se llena (TEMA_4+84 = 2,8 s) y se va en 36 cuadros. Las dos son de re menor. */}
    <Sequence from={CAMA_4} durationInFrames={TEMA_4 + 120 - CAMA_4} layout="none" name="música b11b12 · cama">
      <Audio src={staticFile(CAMA)} trimBefore={14}
        volume={(f) => db(interpolate(f, [0, 18, TEMA_4 + 84 - CAMA_4, TEMA_4 + 120 - CAMA_4], [-60, -19.5, -19.5, -60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))} />
    </Sequence>
    <Sequence from={TEMA_4} durationInFrames={FIN_4 - TEMA_4} layout="none" name="música b11b12 · tema">
      <Audio src={staticFile(TEMA)}
        volume={(f) => db(interpolate(f + TEMA_4, [TEMA_4, TEMA_4 + 24, FIN_VOZ_4, FIN_VOZ_4 + 12, FIN_4 - 12, FIN_4], [-40, -24, -24, -15, -15, -60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))} />
    </Sequence>
  </>
);
/** El único efecto del tramo, aparte de la música (partido en dos, 2026-12-16: las partes ponen su propia música). */
export const EfectosB11B12: React.FC = () => (
  <Sfx nombre="higgsfield/33-hoja-a" en={(BR.titulo + CAE_TIT) / FPS} fps={FPS} volumen={0.16} dura={0.8} />
);

