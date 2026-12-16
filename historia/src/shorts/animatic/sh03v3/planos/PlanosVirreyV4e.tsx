/**
 * sh03 · V4e · EL VIRREY (decisión de Karma, 2026-12-13): el párrafo nuevo que reemplaza a «Pero en el camino, alguien se quedaba con
 * una parte.» (Q13 y Q13b). «Así, la Corona ganaba dos veces: cobraba por los cargos y recibía el tributo en sus cajas. ¿Y el virrey,
 * cómo recuperaba lo que pagó? Repartiendo puestos: el que quería uno le llevaba regalos. También cobraba comisiones y hacía negocios
 * por su cuenta, aunque el rey ya empezaba a prohibirlos.» Fuentes: `videos/shorts/ep1/sh03/biblia.md` · Registro, «V4e · el virrey»
 * (Quiroz 2013, pp. 68, 70–71, 122). Informe: `videos/shorts/ep1/sh03/v4/virrey_v4e.md`.
 *
 * El texto no tiene cuadros V3: este montaje se anima en SEGUNDOS DE LA VOZ V4 (`v4/voz/palabras.json`, Scribe sobre el MP3 final) y
 * `ArbolSh03` lo dibuja mientras `retiempo.ts` · `enVirrey` (de «Así» a «Y»). Cuatro planos, uno por idea, con cortes duros en la
 * palabra; cada imagen nueva llega con su palabra (±0,5 s). Estilo del short: tinta plana y luz, un contorno, ocre del canal; NEGRO quien
 * manda o cobra (el arca, la corona, el virrey), CLARO quien paga (los aspirantes). Sin rojo de culpa: la cédula lleva el lacre en rojo
 * apagado (es un sello, no la culpa; el rojo fuerte sigue siendo el del golpe de «corregidor»). No adelanta la doble cuenta.
 *  V1 «la Corona ganaba dos veces»: el arca de las cajas reales (la de Q11) con la Corona encima; le llegan DOS cintas, la del pago por
 *     los cargos (la etiqueta «250 000 pesos») y la del tributo (los pesos de Q10); al llegar la segunda, «×2».
 *  V2 «¿Y el virrey, cómo recuperaba lo que pagó?»: el virrey junto a su sillón con el precio colgado; su mano se abre y en ella se
 *     dibuja la bolsa punteada (la de lo que se espera recuperar, ya vista en la balanza de P5): la pregunta queda abierta.
 *  V3 «Repartiendo puestos: el que quería uno le llevaba regalos»: el virrey tiende un cargo («cargo interino», p. 71); entra la fila de
 *     aspirantes (criollos ricos, en luz) con sus regalos (bolsa, cofre, plata labrada); el primero da la bolsa y se lleva el cargo.
 *  V4 «comisiones… negocios por su cuenta… el rey empezaba a prohibirlos»: los pagos pasan por delante del virrey y una tajada sube a su
 *     mano; a su lado caen sus fardos; al final la cédula real baja y se clava sobre la tajada, que adelgaza pero no se corta.
 */
import { Sequence } from 'remotion';
import { asienta, clamp, impacto, mix, tramo } from '../../../../direction/anim';
import { azar, semillaDe } from '../../../../direction/azar';
import { SfxEnV4 as SfxBase } from '../SfxV4'; // en segundos V4e; en las partes, llevado a su salida
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { armar, Plana, Rotulo3 } from '../elenco3';
import type { Pt } from '../mundo3';
import { entrePoses2, rigDe2 } from '../personajes2/elenco';
import { corona2, sitial2 } from '../personajes2/objetos2';
import { FiguraPlana } from '../personajes2/Personaje2';
import { TextoClave } from '../personajes2/Rotulo2';
import { Con, FondoSalon, R } from './fondos';
import { BolsaPunteada, Fondo, Obj } from './PlanosB1B2';
import { Arca, ARCA, Cinta, CORONA11, CORONITA, Flujo, Peso } from './PlanosB3B4';

const FPS = 30;
/** segundos V4 → cuadros V4 (fraccionarios) */
const c = (s: number) => s * FPS;

/* ═════════════════════ las palabras (segundos V4, Scribe sobre el MP3 final; `v4/voz/palabras.json`) ═════════════════════ */
export const VV = {
  asi: 55.66, corona: 56.44, dos: 57.26, cobraba: 58.36, cargos: 59.14, recibia: 59.82, tributo: 60.46, cajas: 61.2,
  y: 62.06, virrey: 62.36, recuperaba: 63.3, pago: 64.12,
  repartiendo: 64.879, puestos: 65.5, el: 66.42, queria: 66.66, llevaba: 67.52, regalos: 67.9,
  tambien: 68.88, cobraba2: 69.2, comisiones: 69.58, hacia: 70.44, negocios: 70.74, cuenta: 71.5, aunque: 72.2, rey: 72.62,
  empezaba: 73.04, prohibirlos: 73.56,
  /** «Y» de «Y el cargo de corregidor»: corte a PlanosB5B6 (lo hace `retiempo.ts`) */
  fin: 75.405,
} as const;
/** los cuatro planos: [desde, hasta) en segundos V4 */
const PLANOS_V = { V1: [VV.asi, VV.y], V2: [VV.y, VV.repartiendo], V3: [VV.repartiendo, VV.tambien], V4: [VV.tambien, VV.fin + 1] } as const;
type IdV = keyof typeof PLANOS_V;
const planoV = (s: number): IdV => (Object.keys(PLANOS_V) as IdV[]).find((k) => s < PLANOS_V[k][1]) ?? 'V4';

const CORONA = corona2();
const SITIAL = sitial2(true);

/* ─────────── la etiqueta de un precio o de un cargo (la misma forma que la de P2: rectángulo con punta y ojal) ─────────── */
export const Tag: React.FC<{ w: number; h: number; texto?: string; tam?: number; escribe?: number; ojal?: string }> = ({ w, h, texto, tam = 44, escribe = 1, ojal = FONDO3.ocre }) => (
  <g strokeLinejoin="round">
    <path d={`M0 0H${w}L${w + h * 0.32} ${h / 2}L${w} ${h}H0Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <circle cx={w + 2} cy={h / 2} r={h * 0.08} fill={ojal} stroke={TINTA.tinta} strokeWidth={3} />
    {texto && escribe > 0.002 ? (
      <TextoClave x={18} y={h / 2 + tam * 0.36} fontSize={tam} fill={TINTA.tinta} opacity={clamp(escribe)}>{texto}</TextoClave>
    ) : null}
  </g>
);

/* ═════════════════════ V1 · «Así, la Corona ganaba dos veces» ═════════════════════ */
/** el arca de las cajas reales, más grande que en Q11 y al centro (la misma pieza) */
const ARCA_S1 = 0.78;
const ARCA_Y1 = 1240;
const aArca = (p: Pt): Pt => ({ x: ARCA.x + (p.x - ARCA.x) * ARCA_S1, y: ARCA_Y1 + (p.y - ARCA.base) * ARCA_S1 });
/** la ranura, en pantalla: las dos cintas entran por ahí */
const RANURA1: Pt = aArca({ x: ARCA.x, y: ARCA.base - ARCA.h - ARCA.tapa + 18 });
/** la Corona encima de la tapa */
const CORONA_V1 = { x: 540, y: RANURA1.y - 50, s: 1.5 };
/** la primera entrada (izquierda): el pago por los cargos; la segunda (derecha): el tributo */
const ORIGEN_CARGOS: Pt = { x: 210, y: 1640 };
const ORIGEN_TRIBUTO: Pt = { x: 870, y: 1640 };
const HOMBRO = 150;
const CINTA_CARGOS = `M${ORIGEN_CARGOS.x} ${ORIGEN_CARGOS.y - 30}C${ORIGEN_CARGOS.x - 20} 1380 140 1100 ${RANURA1.x - HOMBRO - 60} ${RANURA1.y + 20}S${RANURA1.x - 60} ${RANURA1.y - 10} ${RANURA1.x - 40} ${RANURA1.y + 6}`;
const CINTA_TRIBUTO = `M${ORIGEN_TRIBUTO.x} ${ORIGEN_TRIBUTO.y - 40}C${ORIGEN_TRIBUTO.x + 20} 1380 940 1100 ${RANURA1.x + HOMBRO + 60} ${RANURA1.y + 20}S${RANURA1.x + 60} ${RANURA1.y - 10} ${RANURA1.x + 40} ${RANURA1.y + 6}`;
/** los pesos del tributo, como en Q10: tres monedas que esperan abajo a la derecha */
const PESOS_TRIB: Pt[] = [{ x: 800, y: 1700 }, { x: 870, y: 1650 }, { x: 940, y: 1702 }];
const ETQ1 = { w: 330, h: 74, tam: 40 };

const V1: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  // «Corona»: la corona baja sobre el arca (tenso) y se asienta; el arca ya estaba (la de Q11, ahora de cerca)
  const kCor = tramo(f, c(VV.corona) - 2, 9, 'tenso');
  const llegaCor = c(VV.corona) + 7;
  const yCor = mix(-260, CORONA_V1.y, kCor) + (f >= llegaCor ? asienta(t, llegaCor / FPS, 10, 14, 7) : 0);
  // «dos»: los DOS caminos se anuncian punteados a la vez (el destino antes de llegar, CLAUDE.md §4)
  const kAnuncia = tramo(f, c(VV.dos), 8, 'ligero');
  // «cobraba por los cargos»: entra la etiqueta del precio por la izquierda; en «cargos», su cinta sube hasta la ranura
  const kEtq = tramo(f, c(VV.cobraba), 10, 'pesado');
  const kCargos = tramo(f, c(VV.cargos), 22, 'pesado');
  // «recibía el tributo»: los pesos ya están; en «recibía» sube la otra cinta
  const kPesos = PESOS_TRIB.map((_, i) => tramo(f, c(VV.recibia) - 8 + 2 * i, 7, 'ligero'));
  const kTrib = tramo(f, c(VV.recibia) + 2, 26, 'pesado');
  // «cajas»: el arca se asienta con lo que entró y aparece «×2» junto a la corona
  const golpe = c(VV.cajas);
  const dyArca = f >= golpe ? Math.abs(asienta(t, golpe / FPS, 7, 14, 8)) : 0;
  const kX2 = tramo(f, golpe + 2, 6, 'tenso');
  const g2 = impacto(t, (golpe + 8) / FPS, 0.035);
  const caudal = (k: number) => clamp((k - 0.95) * 20);
  return (
    <g>
      <Fondo><rect x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
      {/* los dos caminos anunciados: punteados, hasta que la cinta los recorre */}
      {kAnuncia > 0.002 ? (
        <g opacity={kAnuncia * 0.9} fill="none" stroke={TINTA.tinta} strokeWidth={5} strokeDasharray="14 16" strokeLinecap="round">
          <path d={CINTA_CARGOS} opacity={1 - kCargos} />
          <path d={CINTA_TRIBUTO} opacity={1 - kTrib} />
        </g>
      ) : null}
      <Cinta d={CINTA_CARGOS} k={kCargos} ancho={22} punta={kCargos < 0.999} />
      <Cinta d={CINTA_TRIBUTO} k={kTrib} ancho={22} punta={kTrib < 0.999} />
      <Flujo d={CINTA_CARGOS} f={f} ancho={7} sep={56} vel={4} op={0.7 * caudal(kCargos)} />
      <Flujo d={CINTA_TRIBUTO} f={f} ancho={7} sep={56} vel={4} op={0.7 * caudal(kTrib)} />
      {/* el arca (quien cobra: negro) con la coronita encendida de Q11 */}
      <g transform={`translate(${ARCA.x} ${ARCA_Y1 + dyArca}) scale(${ARCA_S1}) translate(${-ARCA.x} ${-ARCA.base})`}>
        <Arca />
        <Obj fig={CORONITA} x={CORONA11.x} y={CORONA11.y} s={1.7} />
      </g>
      {/* la Corona (la institución), encima de la tapa */}
      {kCor > 0.002 ? <Obj fig={CORONA} x={CORONA_V1.x} y={yCor} s={CORONA_V1.s} /> : null}
      {/* el pago por los cargos: la etiqueta del precio (la de P2) */}
      {kEtq > 0.002 ? (
        <g transform={`translate(${mix(-420, ORIGEN_CARGOS.x - ETQ1.w / 2 - 20, kEtq)} ${ORIGEN_CARGOS.y - 10}) rotate(${mix(-10, -4, kEtq)})`}>
          <Tag w={ETQ1.w} h={ETQ1.h} texto="250 000 pesos" tam={ETQ1.tam} ojal={FONDO3.ocre} />
        </g>
      ) : null}
      {/* el tributo: tres pesos */}
      {PESOS_TRIB.map((p, i) => (kPesos[i] > 0.002 ? <Peso key={i} x={p.x} y={p.y + 30 * (1 - kPesos[i])} op={clamp(kPesos[i] * 2)} /> : null))}
      <Rotulo3 id="v4e-v1-cargos" texto="venta de cargos" x={60} y={1780} ancla={{ x: ORIGEN_CARGOS.x - 40, y: ORIGEN_CARGOS.y + ETQ1.h - 6 }}
        k={tramo(f, c(VV.cargos) + 2, 12, 'ligero')} />
      <Rotulo3 id="v4e-v1-tributo" texto="tributo" x={760} y={1780} ancla={{ x: PESOS_TRIB[2].x, y: PESOS_TRIB[2].y + 28 }}
        k={tramo(f, c(VV.tributo), 10, 'ligero')} />
      {/* «×2»: las dos entradas, sumadas (no repite la voz: la cuenta) */}
      {kX2 > 0.002 ? (
        <g transform={`translate(${CORONA_V1.x + 200} ${CORONA_V1.y - 90}) scale(${(mix(1.6, 1, kX2) * g2.sx).toFixed(4)} ${(mix(1.6, 1, kX2) * g2.sy).toFixed(4)})`} opacity={clamp(kX2 * 2)}>
          <circle r={74} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
          <text x={0} y={30} textAnchor="middle" fontFamily={fuente.maquina} fontSize={86} fill={TINTA.tinta}>×2</text>
        </g>
      ) : null}
    </g>
  );
};

/* ═════════════════════ V2 · «¿Y el virrey, cómo recuperaba lo que pagó?» ═════════════════════ */
const S2V = { x: 900, y: 1460, s: 1.25 };
const C2V = { x: 230, y: 860, s: 1.5 };
const ETQ2 = { w: 300, h: 70, tam: 38 };
/** el precio cuelga del brazo del sillón (donde lo dejó P8/T7) */
const CUELGA2: Pt = { x: S2V.x - ETQ2.w / 2 + 10, y: S2V.y - 400 * S2V.s };
const V2: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const kEntra = tramo(f, c(VV.virrey) - 3, 12, 'natural');
  const kPose = tramo(f, c(VV.recuperaba) - 4, 14, 'pesado');
  const a = armar('virrey', entrePoses2('virrey', 'quieto', 'pregunta', kPose), {}, C2V);
  const palma = a.anclas.palmaD;
  const kBolsa = tramo(f, c(VV.recuperaba) + 6, 16, 'natural');
  // «pagó»: el precio se mece (lo que pagó, a la vista); nada más se mueve: la pregunta queda abierta
  const giro = 4 + asienta(t, c(VV.pago) / FPS, 6, 8, 2.6);
  return (
    <g>
      <Fondo><FondoSalon cx={S2V.x} piso={S2V.y} e={1.1} /></Fondo>
      <Obj fig={SITIAL} x={S2V.x} y={S2V.y} s={S2V.s} />
      {/* el precio, prendido con una chinche al respaldo; gira desde la chinche en «pagó» */}
      <g transform={`translate(${CUELGA2.x} ${CUELGA2.y}) rotate(${giro.toFixed(3)}) translate(-8 ${-ETQ2.h / 2})`}>
        <Tag w={ETQ2.w} h={ETQ2.h} texto="250 000 pesos" tam={ETQ2.tam} ojal={FONDO3.palacio} />
      </g>
      <circle cx={CUELGA2.x} cy={CUELGA2.y} r={7} fill={TINTA.tinta} />
      <Plana id="v4e-v2-virrey" fig={a.fig} c={C2V} k={kEntra} />
      {kBolsa > 0.002 && palma ? <BolsaPunteada x={palma.x + 4} y={palma.y - 50} s={1.3} k={kBolsa} /> : null}
    </g>
  );
};

/* ═════════════════════ V3 · «Repartiendo puestos: el que quería uno le llevaba regalos» ═════════════════════ */
const C3V = { x: 790, y: 830, s: 1.45, mira: -1 as const };
/** los aspirantes: comerciantes criollos (en luz, quien paga), de izquierda a derecha el primero de la fila es el más cercano */
const ASP = [
  { x: 380, y: 1080, s: 0.98, d: 0, rostro: { ancho: 1.02, nariz: 1.1, edad: 40 } },
  { x: 190, y: 1060, s: 0.92, d: 4, rostro: { ancho: 0.96, quijada: 1.06, edad: 28 } },
  { x: 10, y: 1050, s: 0.88, d: 7, rostro: { ancho: 1.04, nariz: 0.9, edad: 52 } },
];
/** las etiquetas de cargo en la mano del virrey: la de adelante dice «cargo interino» (Quiroz p. 71: regalos a quien asignaba interinos) */
const TAG3 = { w: 270, h: 64, tam: 30 };
/** un cofre chico (regalo) */
const Cofre: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 0V-56H60V0Z" fill={TINTA.medio} stroke={TINTA.tinta} strokeWidth={6} />
    <path d="M-60 -56C-60 -96 60 -96 60 -56Z" fill={TINTA.medio} stroke={TINTA.tinta} strokeWidth={6} />
    <path d="M-60 -56H60M-34 0V-84M34 0V-84" stroke={TINTA.tinta} strokeWidth={4} fill="none" />
    <path d="M-9 -50h18v20h-18Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);
/** plata labrada: una jarra de pico (regalo) */
const Jarra: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-26 0C-46 -30 -40 -70 -20 -88L-24 -112C-6 -118 14 -118 28 -112L46 -126L36 -96C46 -70 44 -30 26 0Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={6} />
    <path d="M30 -84C64 -80 64 -30 32 -24" fill="none" stroke={TINTA.tinta} strokeWidth={7} />
    <path d="M-30 -40H34M-28 -60H36" stroke={TINTA.tinta} strokeWidth={2.5} />
  </g>
);
const V3: React.FC<{ f: number }> = ({ f }) => {
  const r = rigDe2('virrey', 'reparte');
  const a = armar('virrey', r, {}, C3V);
  const mano = a.anclas.palmaD ?? a.anclas.manoD;
  // «puestos»: detrás de la primera etiqueta se abren dos más (un abanico de puestos)
  const kAbanico = tramo(f, c(VV.puestos), 8, 'ligero');
  // «el que quería uno»: la fila entra desde la izquierda, en cascada (pesado)
  const kFila = ASP.map((p) => tramo(f, c(VV.el) - 4 + p.d, 16, 'pesado'));
  // «llevaba»: el primero levanta la bolsa en la palma hacia el virrey
  const kDa = tramo(f, c(VV.llevaba) - 2, 14, 'pesado');
  // «regalos» +0,4 s: la etiqueta pasa de la mano del virrey a la del aspirante (arco, natural)
  const kPasa = tramo(f, c(VV.regalos) + 12, 12, 'natural');
  const a0 = armar('comerciante', entrePoses2('comerciante', 'quieto', 'paga', kDa), { bolsa: { abre: 0, lleno: 1 }, rostro: ASP[0].rostro }, { x: ASP[0].x - 260 * (1 - kFila[0]), y: ASP[0].y, s: ASP[0].s });
  const otros = ASP.slice(1).map((p, i) => armar('comerciante', rigDe2('comerciante', 'quieto'), { rostro: p.rostro }, { x: p.x - 300 * (1 - kFila[i + 1]), y: p.y, s: p.s }));
  // la etiqueta de adelante: en la mano del virrey → a la mano libre del aspirante (la izquierda, palmaI)
  const destino = a0.anclas.palmaI ?? { x: ASP[0].x, y: ASP[0].y + 200 };
  const desde: Pt = { x: mano.x - TAG3.w - 10, y: mano.y - TAG3.h / 2 };
  const hacia: Pt = { x: destino.x - TAG3.w / 2, y: destino.y - TAG3.h - 10 };
  const pTag: Pt = { x: mix(desde.x, hacia.x, kPasa), y: mix(desde.y, hacia.y, kPasa) - 120 * Math.sin(Math.PI * kPasa) };
  const bolsa0 = a0.anclas.bolsa;
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
        <Con d={R(-20, 1420, 1120, 520)} fill={FONDO3.plaza} />
      </Fondo>
      {/* el abanico de puestos detrás de la etiqueta de adelante (sin texto: son otros) */}
      {kAbanico > 0.002 ? [-14, -28].map((rot, i) => (
        <g key={i} opacity={kAbanico} transform={`translate(${desde.x + TAG3.w} ${desde.y + TAG3.h / 2}) rotate(${rot * kAbanico}) translate(${-TAG3.w} ${-TAG3.h / 2})`}>
          <Tag w={TAG3.w} h={TAG3.h} ojal={FONDO3.palacio} />
        </g>
      )) : null}
      <Plana id="v4e-v3-virrey" fig={a.fig} c={C3V} />
      {otros.map((o, i) => <Plana key={i} id={`v4e-v3-asp${i + 1}`} fig={o.fig} c={{ x: ASP[i + 1].x - 300 * (1 - kFila[i + 1]), y: ASP[i + 1].y, s: ASP[i + 1].s }} opacidad={clamp(kFila[i + 1] * 3)} />)}
      {/* los regalos de los otros dos: el cofre y la plata labrada, delante del cuerpo */}
      {kFila[1] > 0.002 ? <Cofre x={ASP[1].x - 300 * (1 - kFila[1]) + 6} y={ASP[1].y + 300} s={0.95} /> : null}
      {kFila[2] > 0.002 ? <Jarra x={ASP[2].x - 300 * (1 - kFila[2]) + 10} y={ASP[2].y + 300} s={1.0} /> : null}
      <Plana id="v4e-v3-asp0" fig={a0.fig} c={{ x: ASP[0].x - 260 * (1 - kFila[0]), y: ASP[0].y, s: ASP[0].s }} opacidad={clamp(kFila[0] * 3)} />
      {/* la etiqueta del cargo */}
      <g transform={`translate(${pTag.x.toFixed(1)} ${pTag.y.toFixed(1)}) rotate(${mix(-4, 6, kPasa).toFixed(2)})`}>
        <Tag w={TAG3.w} h={TAG3.h} texto="cargo interino" tam={TAG3.tam} escribe={tramo(f, c(VV.puestos) + 2, 8, 'ligero')} ojal={FONDO3.palacio} />
      </g>
      {bolsa0 ? (
        <Rotulo3 id="v4e-v3-regalos" texto="regalos" x={96} y={720} ancla={{ x: bolsa0.x - 10, y: bolsa0.y - 130 * ASP[0].s }} k={tramo(f, c(VV.regalos), 10, 'ligero')} />
      ) : null}
    </g>
  );
};

/* ═════════════════════ V4 · comisiones, negocios propios y la cédula del rey ═════════════════════ */
const C4V = { x: 720, y: 760, s: 1.4, mira: -1 as const };
/** los pagos que pasan por delante del virrey, de izquierda a derecha */
const PASO4 = 'M-80 1380C200 1340 420 1420 640 1380C820 1350 960 1400 1160 1370';
const FARDOS = (() => {
  const r = azar(semillaDe('sh03-v4e-fardos'));
  return [{ x: 190, y: 1310, w: 250, h: 130 }, { x: 130, y: 1182, w: 220, h: 120 }, { x: 300, y: 1184, w: 200, h: 116 }].map((b, i) => ({ ...b, rot: r.rango(-4, 4), d: [0, 4, 8][i] }));
})();
export const Fardo: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g strokeLinejoin="round">
    <path d={`M${-w / 2} 0Q${-w / 2 - 8} ${-h / 2} ${-w / 2} ${-h}H${w / 2}Q${w / 2 + 8} ${-h / 2} ${w / 2} 0Z`} fill={TINTA.medio} stroke={TINTA.tinta} strokeWidth={6} />
    <path d={`M${-w * 0.22} 0V${-h}M${w * 0.22} 0V${-h}M${-w / 2} ${-h / 2}H${w / 2}`} stroke={TINTA.tinta} strokeWidth={4} fill="none" />
  </g>
);
/** la cédula real: un pliego con la coronita y el lacre (rojo apagado: un sello, no la culpa) */
export const ROJO_APAGADO = '#8A4B3C';
export const CEDULA = { w: 230, h: 300 };
export const Cedula: React.FC = () => {
  const { w, h } = CEDULA;
  return (
    <g strokeLinejoin="round">
      <rect x={-w / 2 + 6} y={-h + 6} width={w} height={h} fill={TINTA.tinta} opacity={0.25} />
      <path d={`M${-w / 2} 0V${-h}H${w / 2}V0Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
      <g transform={`translate(0 ${-h + 92}) scale(1.1)`}><FiguraPlana fig={CORONITA} /></g>
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-w / 2 + 34} x2={w / 2 - 34 - (i % 2) * 30} y1={-h + 140 + i * 34} y2={-h + 140 + i * 34} stroke={TINTA.tinta} strokeWidth={3} />)}
      <circle cx={w / 2 - 70} cy={-52} r={32} fill={ROJO_APAGADO} stroke={TINTA.tinta} strokeWidth={4} />
      <circle cx={w / 2 - 70} cy={-52} r={18} fill="none" stroke={TINTA.luz} strokeWidth={2.5} opacity={0.7} />
    </g>
  );
};
const V4: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const kPose = tramo(f, c(VV.cobraba2) - 2, 14, 'pesado');
  const a = armar('virrey', entrePoses2('virrey', 'quieto', 'cobra', kPose), {}, C4V);
  const palma = a.anclas.palmaD ?? a.anclas.manoD;
  // la tajada: sale del paso (en «comisiones») y sube a la palma
  const kTaj = tramo(f, c(VV.comisiones) - 2, 18, 'pesado');
  const sale: Pt = { x: 640, y: 1380 };
  const TAJADA = `M${sale.x} ${sale.y}C${sale.x - 10} ${sale.y - 160} ${palma.x + 40} ${palma.y + 220} ${palma.x + 6} ${palma.y + 26}`;
  // «prohibirlos»: la cédula cae (tenso) y se clava sobre la tajada; la tajada adelgaza pero sigue (progresivamente)
  const cae = c(VV.prohibirlos) + 2;
  const kCed = tramo(f, c(VV.rey), cae - c(VV.rey), 'tenso');
  const gC = impacto(t, cae / FPS, 0.025);
  const kFino = tramo(f, cae, 20, 'natural');
  const ancla: Pt = { x: 540, y: 1300 };
  return (
    <g>
      <Fondo>
        <rect x={0} y={0} width={1080} height={1920} fill={FONDO3.palacio} />
        <Con d={R(-20, 1300, 1120, 640)} fill={FONDO3.plaza} />
      </Fondo>
      <Plana id="v4e-v4-virrey" fig={a.fig} c={C4V} />
      {/* los negocios por su cuenta: fardos de mercadería que caen a su lado, en «negocios» (cartón: 0,05) */}
      {FARDOS.map((b, i) => {
        const llega = c(VV.negocios) + b.d + 6;
        const k = tramo(f, llega - 6, 6, 'tenso');
        if (k <= 0.002) return null;
        const g = impacto(t, llega / FPS, 0.05);
        return (
          <g key={i} transform={`translate(${b.x} ${mix(b.y - 400, b.y, k).toFixed(1)}) rotate(${b.rot.toFixed(2)}) scale(${g.sx.toFixed(4)} ${g.sy.toFixed(4)})`} opacity={clamp(k * 3)}>
            <Fardo w={b.w} h={b.h} />
          </g>
        );
      })}
      {/* los pagos que pasan */}
      <Cinta d={PASO4} k={1} ancho={34} punta={false} />
      <Flujo d={PASO4} f={f} ancho={9} sep={60} vel={5} op={0.75} />
      {/* la tajada: una parte de cada pago sube a su mano */}
      <Cinta d={TAJADA} k={kTaj} ancho={mix(18, 9, kFino)} punta={kTaj < 0.999} />
      {kTaj > 0.95 ? <Flujo d={TAJADA} f={f} ancho={mix(7, 4, kFino)} sep={mix(46, 92, kFino)} vel={4} op={0.75} /> : null}
      <Rotulo3 id="v4e-v4-comisiones" texto="comisiones" x={96} y={1500} ancla={{ x: 655, y: 1300 }} k={tramo(f, c(VV.comisiones) + 6, 10, 'ligero')} />
      {/* la cédula real: baja desde arriba con «rey» y se clava en «prohibirlos» */}
      {kCed > 0.002 ? (
        <g transform={`translate(${ancla.x} ${mix(-60, ancla.y, kCed).toFixed(1)}) rotate(${mix(-12, -5, kCed).toFixed(2)}) scale(${gC.sx.toFixed(4)} ${gC.sy.toFixed(4)})`}>
          <Cedula />
        </g>
      ) : null}
      <Rotulo3 id="v4e-v4-cedula" texto="cédula real" x={620} y={1680} ancla={{ x: ancla.x + 60, y: ancla.y - 30 }} k={tramo(f, cae + 4, 10, 'ligero')} />
    </g>
  );
};

/** El montaje del virrey: `f` = cuadro de la COMPOSICIÓN (voz V4), no V3. */
export const PlanosVirreyV4e: React.FC<{ f: number }> = ({ f }) => {
  switch (planoV(f / FPS)) {
    case 'V1': return <V1 f={f} />;
    case 'V2': return <V2 f={f} />;
    case 'V3': return <V3 f={f} />;
    default: return <V4 f={f} />;
  }
};

/**
 * Sonido de los planos del virrey (segundos V4, con el `Sfx` del canal: fundidos de 6 cuadros). Acentos discretos en los golpes de
 * imagen, ninguno encima de una sílaba tónica de una cifra: las monedas cuando el arca se asienta («cajas»), el saco sordo cuando el
 * aspirante tiende la bolsa, la hoja cuando el cargo cambia de mano, el roce de los fardos, la hoja de la cédula al clavarse (sin golpe:
 * la cédula no detiene el negocio).
 */
export const SonidoVirreyV4e: React.FC = () => (
  <Sequence layout="none" name="sonido · virrey V4e">
    <SfxBase nombre="higgsfield/17-monedas-bolsa-b" en={VV.cajas + 0.12} fps={FPS} volumen={0.16} dura={0.6} />
    <SfxBase nombre="saco" en={VV.llevaba + 0.3} fps={FPS} volumen={0.1} dura={0.5} />
    <SfxBase nombre="higgsfield/33-hoja-a" en={VV.regalos + 0.42} fps={FPS} volumen={0.13} dura={0.7} />
    <SfxBase nombre="higgsfield/31-fajos-a" en={VV.negocios + 0.2} fps={FPS} volumen={0.12} dura={0.6} />
    <SfxBase nombre="higgsfield/33-hoja-b" en={VV.prohibirlos + 0.07} fps={FPS} volumen={0.14} dura={0.8} />
  </Sequence>
);

