/**
 * sh03 · bloques 5 y 6 (60–90 s, cuadros 1800–2699), versión v3e: el mismo MONTAJE DE PLANOS CERCANOS CON CORTES que 0–60 s.
 * Una oración o idea por plano; el corte cae en la palabra que lo dispara; dentro del plano se mueve la acción, no la cámara.
 * Guion de planos, fondos y motivo de cada corte: `videos/shorts/ep1/sh03/v3/b5b6_v3e_planos.md`. Desde 2700 sigue el mundo de la
 * v3d, intacto. Regla del short: NEGRO quien manda o cobra (corregidor, la nave de la Corona), CLARO quien paga.
 * Cuadros = round(s × 30) de `v3/voz/palabras.json`, corregidos con la onda donde whisper se corría (ver el guion de planos).
 */
import { asienta, clamp, mix, tramo } from '../../../../direction/anim';
import { Sfx } from '../SfxV4'; // en segundos V3: suena en V4 (retiempo.ts)
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FONDO3 } from '../Lima';
import { armar, Plana, Rotulo3 } from '../elenco3';
import type { Pt } from '../mundo3';
import { entrePoses2, filaTributarios, rigDe2, type Opciones2 } from '../personajes2/elenco';
import { mano, SUELO, type P, type Rig } from '../personajes2/figura';
import { bolsaObj, corona2 } from '../personajes2/objetos2';
import { FiguraPlana } from '../personajes2/Personaje2';
import { useContext } from 'react';
import { VarianteSh03 } from '../variante';
import { claveTipo, medidaRotulo } from '../personajes2/Rotulo2';
import { Altiplano, Con, FondoPlaza, FondoPueblo, FondoSalon, Liso, SombraPie } from './fondos';
import { BolsaPunteada, Fondo, Obj } from './PlanosB1B2';
import { BOCA8, CHUSPA8, Cinta, MonedaL, PalmaCorregidor } from './PlanosB3B4';

const FPS = 30;

/* ═════════════════════ tiempos ═════════════════════ */
export const PLANOS56 = {
  R1: [1800, 1897], R2: [1897, 1961], R3: [1961, 2027], R4: [2027, 2063], R5: [2063, 2137], R6: [2137, 2193], R7: [2193, 2231],
  R8: [2231, 2296], R9: [2296, 2396], R10: [2396, 2486], R11: [2486, 2542], R12: [2542, 2648], R13: [2648, 2700],
} as const;
type IdR = keyof typeof PLANOS56;
const planoR = (f: number): IdR => (Object.keys(PLANOS56) as IdR[]).find((k) => f >= PLANOS56[k][0] && f < PLANOS56[k][1]) ?? 'R13';

/** palabras (cuadro) que disparan algo dentro de los planos */
export const BR = {
  vendia1: 1865, mil: 1907, vendia2: 1979, criollos: 2027, espanoles: 2072, nacidos: 2090, compraba: 2150, recuperar: 2183,
  provincia: 2249, cobraba: 2320, incluso: 2331, eximia: 2368, no: 2437, menores: 2497, dieciocho: 2510, mayores: 2542,
  discapacidad: 2617, caciques: 2657,
} as const;

const cuelloDe = (pie: number, s: number) => pie - s * (SUELO + 14);
const ROT_1678 = 'en venta desde 1678';

/* ═════════════════════ la etiqueta del cargo (rima con la del sillón, P2) ═════════════════════ */
/** Coordenadas locales: el OJAL en (0, 0), la punta hacia −x, el cuerpo hacia +x. `letras` = cuántas letras se ven. */
const ETQ = { w: 760, h: 140, tam: 60 };
/** ronda 4 (Karma, 2026-12-17: «pon en pantalla… que el cargo se siguió vendiendo hasta esa fecha»): con `pulido`, la etiqueta
 *  tiene una segunda línea; el año va en la negrita de las cifras, como 1678. `letras` cuenta las dos líneas seguidas. */
const ROT_1812 = 'hasta 1812';
const H2 = 236;
const EtiquetaCargo: React.FC<{ letras?: number; texto?: boolean }> = ({ letras = 99, texto = true }) => {
  const { pulido } = useContext(VarianteSh03);
  const h = pulido ? H2 : ETQ.h;
  const l1 = ROT_1678.length;
  const l2 = Math.max(0, Math.min(ROT_1812.length, letras - l1));
  return (
  <g>
    <path d={`M40 ${-h / 2}H${40 + ETQ.w}V${h / 2}H40L0 ${h / 2 - 34}V${-h / 2 + 34}Z`} fill={TINTA.luz} stroke={TINTA.tinta}
      strokeWidth={5} strokeLinejoin="round" />
    <circle cx={22} cy={0} r={10} fill={FONDO3.ocre} stroke={TINTA.tinta} strokeWidth={3} />
    {texto ? (
      pulido ? (
        // ronda 2: el año es el dato; el resto, apoyo en regular. Ronda 4: dos líneas alineadas a la izquierda en x 66
        <>
          <text x={66} y={-h / 2 + 50 + ETQ.tam * 0.72} fontFamily={fuente.maquina} fontSize={ETQ.tam} fill={TINTA.tinta}>
            {ROT_1678.slice(0, Math.min(letras, l1 - 4))}
            {letras > l1 - 4 ? <tspan {...claveTipo(true)}>{ROT_1678.slice(l1 - 4, letras)}</tspan> : null}
          </text>
          {l2 > 0 ? (
            <text x={66} y={-h / 2 + 50 + ETQ.tam * 0.72 + 86} fontFamily={fuente.maquina} fontSize={ETQ.tam} fill={TINTA.tinta}>
              {ROT_1812.slice(0, Math.min(l2, 6))}
              {l2 > 6 ? <tspan {...claveTipo(true)}>{ROT_1812.slice(6, l2)}</tspan> : null}
            </text>
          ) : null}
        </>
      ) : (
        <text x={66} y={ETQ.tam * 0.36} fontFamily={fuente.maquina} fontSize={ETQ.tam} fill={TINTA.tinta}>{ROT_1678.slice(0, letras)}</text>
      )
    ) : null}
  </g>
  );
};
/** la etiqueta colgada de un punto (el pomo de la vara) por un cordón; `giro` = balanceo en grados */
const Colgada: React.FC<{ de: Pt; largo: number; s: number; giro: number; letras?: number; texto?: boolean; cae?: number }> = ({ de, largo, s, giro, letras, texto, cae = 0 }) => {
  const a = ((90 - giro) * Math.PI) / 180;
  const ojal: Pt = { x: de.x + largo * Math.cos(a), y: de.y + largo * Math.sin(a) - cae };
  return (
    <g>
      {cae < 1 ? <line x1={de.x} y1={de.y} x2={ojal.x} y2={ojal.y} stroke={TINTA.tinta} strokeWidth={4} strokeLinecap="round" /> : null}
      <g transform={`translate(${ojal.x.toFixed(1)} ${ojal.y.toFixed(1)}) rotate(${(14 + giro).toFixed(2)}) scale(${s})`}>
        <EtiquetaCargo letras={letras} texto={texto} />
      </g>
    </g>
  );
};

/* ═════════════════════ R1 · «Y el cargo de corregidor también se vendía.» ═════════════════════ */
const C_R1 = { x: 470, y: 700, s: 1.62 };
/** en «corregidor» (1820) levanta un poco la vara: el cargo es su poder (rima con Q2, sin golpe); vuelve antes de «vendía» */
const rigR1 = (f: number): Rig => entrePoses2('corregidor', 'quieto', 'amenaza', 0.55 * tramo(f, 1818, 14, 'pesado') * (1 - tramo(f, 1846, 16, 'natural')));
const CORR_R1 = armar('corregidor', rigDe2('corregidor', 'quieto'), {}, C_R1);
const POMO_R1 = CORR_R1.anclas.vara;
const GOLPE_R1 = BR.vendia1 + 13;
const R1: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  // en «vendía» la etiqueta (todavía en blanco) cae del cielo y queda colgada del pomo de la vara: el cargo tiene precio
  const kCae = tramo(f, BR.vendia1, 13, 'tenso');
  const giro = f >= GOLPE_R1 ? asienta(t, GOLPE_R1 / FPS, 16, 7, 3.5) : 0;
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={820} e={1.3} horizonte={1240} /></Fondo>
      <SombraPie c={C_R1} />
      <Plana id="v3e-r1-corr" fig={armar('corregidor', rigR1(f), {}, C_R1).fig} c={C_R1} />
      {f >= BR.vendia1 ? <Colgada de={POMO_R1} largo={520} s={0.5} giro={giro} texto={false} cae={(1 - kCae) * 900} /> : null}
    </g>
  );
};

/* ═════════════════════ R2 · «Desde 1678,» (detalle de la etiqueta) ═════════════════════ */
const POMO_R2: Pt = { x: 150, y: 260 };
const R2: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  // sigue el balanceo de R1 (acción continuada a través del corte) y se escribe a máquina con la cifra
  const giro = asienta(t, GOLPE_R1 / FPS, 16, 7, 3.5);
  const { pulido } = useContext(VarianteSh03);
  // la cifra se escribe con la voz; con `pulido`, «hasta 1812» se escribe después, sin voz (el dato que la pantalla suma)
  const letras = Math.floor(ROT_1678.length * clamp((f - BR.mil + 4) / 30))
    + (pulido ? Math.floor(ROT_1812.length * clamp((f - BR.mil + 4 - 36) / 14)) : 0);
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} /></Fondo>
      {/* el palo de la vara y su pomo: el cargo es del corregidor */}
      <line x1={POMO_R2.x} y1={POMO_R2.y + 30} x2={POMO_R2.x - 30} y2={2000} stroke={TINTA.tinta} strokeWidth={46} strokeLinecap="round" />
      <circle cx={POMO_R2.x} cy={POMO_R2.y} r={44} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={8} />
      <Colgada de={{ x: POMO_R2.x + 10, y: POMO_R2.y + 30 }} largo={420} s={1.0} giro={giro} letras={letras} />
    </g>
  );
};

/* ═════════════════════ R3 · «la Corona lo vendía, sobre todo a» ═════════════════════ */
const CORONA_R3 = corona2(false);
const R3: React.FC<{ f: number }> = ({ f }) => {
  const kV = tramo(f, BR.vendia2, 16, 'ligero');
  const ojal: Pt = { x: 250, y: 1250 };
  return (
    <g>
      <Fondo><FondoSalon cx={540} piso={1700} e={1.2} /></Fondo>
      <Obj fig={CORONA_R3} x={540} y={640} s={2.6} />
      {/* la Corona lo vende: un hilo de la corona a la etiqueta del cargo (la etiqueta cuelga de la Corona) */}
      <Cinta d={`M540 680C520 900 300 1000 ${ojal.x + 20} ${ojal.y - 14}`} k={kV} ancho={12} punta={false} />
      <g transform={`translate(${ojal.x} ${ojal.y}) rotate(8) scale(0.78)`}><EtiquetaCargo /></g>
    </g>
  );
};

/* ═════════════════════ R4 · «criollos ricos,» ═════════════════════ */
const C_R4 = { x: 620, y: 1010, s: 2.0, mira: -1 as const };
const OP_CRIOLLO: Opciones2 = { bolsa: { abre: 0, lleno: 1 }, rostro: { edad: 26, nariz: 3, ojos: 2, ancho: 0.94, quijada: 0.95 } };
const CRIOLLO_R4 = armar('comerciante', rigDe2('comerciante', 'quieto'), OP_CRIOLLO, C_R4);
const R4: React.FC<{ f: number }> = ({ f }) => {
  const cab = CRIOLLO_R4.anclas.cabeza;
  return (
    <g>
      <Fondo><FondoPlaza portada={500} e={1.3} piso={1560} /></Fondo>
      <SombraPie c={C_R4} />
      <Plana id="v3e-r4-cri" fig={CRIOLLO_R4.fig} c={C_R4} />
      <Rotulo3 id="v3e-r4-r" texto="criollos ricos" x={110} y={360} ancla={{ x: cab.x - 30, y: cab.y - 150 }} k={tramo(f, BR.criollos, 8, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R5 · «hijos de españoles nacidos en América.» ═════════════════════ */
const MAR_Y = 860, ORILLA_Y = 1300;
/** el criollo de cuerpo entero, con los pies en la orilla (y corregida con su ancla `pies`) */
const C_R5 = (() => {
  const c0 = { x: 300, y: 1000, s: 1.25, mira: 1 as const };
  const pies = armar('comerciante', rigDe2('comerciante', 'quieto'), { ...OP_CRIOLLO, entero: true }, c0).anclas.pies;
  return { ...c0, y: c0.y + 1780 - pies.y };
})();
const CRIOLLO_R5 = armar('comerciante', rigDe2('comerciante', 'quieto'), { ...OP_CRIOLLO, entero: true }, C_R5);
/**
 * Karma 12-12: la bandera de la nave es la de la Monarquía Hispánica en el s. XVII, la Cruz de Borgoña: aspa roja de troncos
 * nudosos sobre blanco (bandera militar y naval; fuente y cautela en `biblia.md`, Registro 2026-12-12). Ondea hacia atrás (popa,
 * a la derecha: la nave navega hacia la izquierda), en lo alto del palo mayor, por encima de las velas, para que se lea a
 * 540 × 960 (≈ 85 × 59 px). El rojo aquí es la bandera, no el del corrector: EXCEPCIÓN DE PALETA declarada en `biblia.md`
 * (Estructura visual · Excepciones de paleta).
 * Auditoría de color (`v4/auditoria_color.md` §H3): el aspa va en un rojo CONTENIDO (el rojo del canal con 35 % de ocre: croma
 * OKLCH 0,135 contra 0,178) y la tela en la luz de la paleta (no un blanco aparte, que era lo más claro del short, Y 0,94). Así el
 * rojo pleno sigue siendo del corrector y el primero que se ve a toda fuerza es el del golpe (124 s). El aspa contra la tela:
 * 3,98:1 (medido; ≥ 3:1 de parte gráfica).
 */
export const ROJO_BANDERA = '#B8543E';
export const BANDERA = { x0: 4, y0: -342, w: 130, h: 90 };
/** un brazo del aspa: tronco con nudos (muñones cortados) alternados a cada lado */
const TroncoNudoso: React.FC<{ a: [number, number]; b: [number, number] }> = ({ a, b }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang.toFixed(2)})`} fill={ROJO_BANDERA}>
      <rect x={-4} y={-8} width={L + 8} height={16} rx={3} />
      {[0.2, 0.38, 0.62, 0.8].map((u, i) => (
        <rect key={u} x={u * L - 5} y={i % 2 ? 4 : -15} width={10} height={11} rx={2} />
      ))}
    </g>
  );
};
const Bandera: React.FC<{ ola: number }> = ({ ola }) => {
  const { x0, y0, w, h } = BANDERA;
  // ondea: el borde libre sube y baja un poco (la tela, no la cruz, que va recortada por la tela)
  const d = `M${x0} ${y0}C${x0 + w * 0.35} ${y0 - 8 + ola} ${x0 + w * 0.65} ${y0 + 8 - ola} ${x0 + w} ${y0 + ola}`
    + `V${y0 + h + ola}C${x0 + w * 0.65} ${y0 + h + 8 - ola} ${x0 + w * 0.35} ${y0 + h - 8 + ola} ${x0} ${y0 + h}Z`;
  return (
    <g>
      <defs><clipPath id="v3e-r5-bandera"><path d={d} /></clipPath></defs>
      <path d={d} fill={TINTA.luz} />
      <g clipPath="url(#v3e-r5-bandera)">
        <TroncoNudoso a={[x0 + 6, y0 + 6]} b={[x0 + w - 6, y0 + h - 6]} />
        <TroncoNudoso a={[x0 + 6, y0 + h - 6]} b={[x0 + w - 6, y0 + 6]} />
      </g>
      <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={4} />
    </g>
  );
};
/** la nave: casco de tinta (viene de la Corona), velas claras. Origen = la línea de flotación */
/** `pabellon` (sh10, propuestas): otra tela en lugar de la Cruz de Borgoña (el pabellón blanco de las naves francesas). */
export const Nave: React.FC<{ x: number; y: number; s: number; cabeceo: number; ola?: number; pabellon?: React.ReactNode }> = ({ x, y, s, cabeceo, ola = 0, pabellon }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${cabeceo.toFixed(2)}) scale(${s})`} strokeLinejoin="round">
    <line x1={0} y1={-10} x2={0} y2={BANDERA.y0 - 8} stroke={TINTA.tinta} strokeWidth={7} />
    <line x1={-70} y1={-10} x2={-70} y2={-150} stroke={TINTA.tinta} strokeWidth={6} />
    <path d="M6 -200C70 -170 74 -90 6 -40Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M-64 -140C-14 -118 -12 -60 -64 -30Z" fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M-150 -26H140L104 30H-118Z" fill={TINTA.tinta} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M70 -26L140 -60V-26Z" fill={TINTA.tinta} />
    {pabellon ?? <Bandera ola={ola} />}
  </g>
);
const R5: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  // en «españoles» la nave llega por el mar con su estela punteada; en «nacidos» el criollo ya está en la orilla, en tierra
  const kN = tramo(f, BR.espanoles - 4, 30, 'pesado');
  const xN = mix(1300, 760, kN);
  const cabeceo = 2.2 * Math.sin(t * 2.4);
  return (
    <g>
      <Fondo>
        <Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.cielo} />
        <rect x={0} y={MAR_Y} width={1080} height={ORILLA_Y - MAR_Y + 40} fill={FONDO3.cerroLejos} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${-40 + i * 60} ${MAR_Y + 60 + i * 60}c60 -14 120 14 180 0s120 14 180 0s120 14 180 0s120 14 180 0s120 14 180 0s120 14 180 0`}
            fill="none" stroke={FONDO3.lineaMedia} strokeWidth={3} opacity={0.6} />
        ))}
        <Con d={`M-20 ${ORILLA_Y}C300 ${ORILLA_Y - 30} 700 ${ORILLA_Y + 50} 1100 ${ORILLA_Y + 10}V1940H-20Z`} fill={FONDO3.campo} ancho={3} />
      </Fondo>
      <line x1={xN + 170} y1={MAR_Y + 262} x2={1120} y2={MAR_Y + 262} stroke={TINTA.tinta} strokeWidth={6} strokeDasharray="2 22" strokeLinecap="round" />
      <Nave x={xN} y={MAR_Y + 250} s={1.3} cabeceo={cabeceo} ola={5 * Math.sin(t * 3.1)} />
      <SombraPie c={C_R5} op={tramo(f, BR.nacidos - 2, 12, 'natural')} />
      <Plana id="v3e-r5-cri" fig={CRIOLLO_R5.fig} c={C_R5} k={tramo(f, BR.nacidos - 2, 12, 'natural')} caja={[-300, 700]} />
    </g>
  );
};

/* ═════════════════════ R6 · «Y el que lo compraba también esperaba» ═════════════════════ */
const BOLSA_LLENA = bolsaObj('llena'), BOLSA_VACIA = bolsaObj('vacia');
const R6: React.FC<{ f: number }> = ({ f }) => {
  const kC = tramo(f, BR.compraba, 18, 'pesado');
  const vacia = f >= BR.compraba + 16;
  const t = f / FPS;
  const dy = vacia ? asienta(t, (BR.compraba + 16) / FPS, 10, 12, 7) : 0;
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.plaza} /></Fondo>
      <g transform="translate(150 360) rotate(10) scale(0.85)"><EtiquetaCargo /></g>
      <Obj fig={vacia ? BOLSA_VACIA : BOLSA_LLENA} x={420} y={1420 + dy} s={4.2} />
      {/* la plata del criollo sube a la etiqueta: compra el cargo */}
      <Cinta d="M430 1180C460 900 300 700 330 480" k={kC} ancho={22} />
    </g>
  );
};

/* ═════════════════════ R7 · «recuperar su plata,» ═════════════════════ */
const C_R7 = { x: 560, y: 760, s: 1.5, mira: -1 as const };
const CORR_R7 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C_R7);
const R7: React.FC<{ f: number }> = ({ f }) => {
  const kB = tramo(f, BR.recuperar + 8, 22, 'pesado');
  const palma = CORR_R7.anclas.palmaD;
  const x = mix(140, palma.x, kB), y = mix(140, palma.y - 30, kB) - 140 * Math.sin(Math.PI * kB);
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={820} e={1.3} horizonte={1240} espejo /></Fondo>
      <SombraPie c={C_R7} />
      <Plana id="v3e-r7-corr" fig={CORR_R7.fig} c={C_R7} />
      <Colgada de={CORR_R7.anclas.vara} largo={200} s={0.42} giro={0} texto={false} />
      {/* lo que espera recuperar: la bolsa punteada (rima con P5, el comerciante) baja a la palma del corregidor */}
      <BolsaPunteada x={x} y={y} s={1.0} k={clamp(kB * 4)} />
    </g>
  );
};

/* ═════════════════════ R8 · «cobrando en su provincia.» + pausa ═════════════════════ */
const C_R8 = { x: 540, y: cuelloDe(1260, 0.72), s: 0.72 };
const CORR_R8 = armar('corregidor', rigDe2('corregidor', 'cobra'), { entero: true }, C_R8);
const DESDE_R8: Pt[] = [{ x: 170, y: 1620 }, { x: 900, y: 1560 }, { x: 960, y: 1050 }, { x: 150, y: 1060 }];
const R8: React.FC<{ f: number }> = ({ f }) => {
  const palma = CORR_R8.anclas.palmaD;
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={760} e={0.8} horizonte={1100} /></Fondo>
      {/* V4c (Karma, 2026-12-13): sin el contorno punteado de «provincia» (era inventado); la plata viene de los cuatro rincones */}
      {/* de todos los rincones de la provincia, la plata converge en su mano */}
      {DESDE_R8.map((p, i) => (
        <Cinta key={i} d={`M${p.x} ${p.y}Q${(p.x + palma.x) / 2} ${Math.max(p.y, palma.y) + 60} ${palma.x} ${palma.y + 10}`}
          k={tramo(f, BR.provincia - 14 + [0, 6, 11, 15][i], 22, 'pesado')} ancho={14} />
      ))}
      <SombraPie c={C_R8} />
      <Plana id="v3e-r8-corr" fig={CORR_R8.fig} c={C_R8} />
    </g>
  );
};

/* ═════════════════════ R9 · «El corregidor cobraba incluso a los que la ley eximía,» ═════════════════════ */
const NIVEL9 = 742;
const C9C = { x: 230, y: 400, s: 0.78 };
const CORR9 = armar('corregidor', rigDe2('corregidor', 'cobra'), {}, C9C);
const PALMA9 = CORR9.anclas.palmaD;
const lugar9 = (k: number) => ({ x: 930 - 74 * k, pie: 1700 - 44 * k, s: 0.74 - 0.02 * k });
const FILA9 = filaTributarios(7, 1696, 'fila');
type Fig9 = { a: ReturnType<typeof armar>; c: { x: number; y: number; s: number }; exento: boolean };
const EXENTOS: { tipo: 'muchacho' | 'anciano' | 'muleta' | 'cacique'; esc: number }[] = [
  { tipo: 'cacique', esc: 1 }, { tipo: 'muleta', esc: 1 }, { tipo: 'anciano', esc: 0.97 }, { tipo: 'muchacho', esc: 0.82 },
];
const FIGS9: Fig9[] = [
  ...EXENTOS.map((e, k) => {
    const l = lugar9(k), s = l.s * e.esc;
    const c = { x: l.x, y: cuelloDe(l.pie, s), s };
    return { a: armar(e.tipo, rigDe2(e.tipo, 'quieto'), { entero: true }, c), c, exento: true };
  }),
  ...FILA9.map((v, j) => {
    const l = lugar9(j + 4), s = l.s * v.escala;
    const c = { x: l.x, y: cuelloDe(l.pie, s), s };
    return { a: armar('tributario', v.rig as Rig, { entero: true, ...v.opciones }, c), c, exento: false };
  }),
];
/** variante `exentos` (parte 2): el rótulo sobre los cuatro exentos, en lugar de R10; arriba a la derecha (libre de cintas), con el hilo
 *  bajando a la cabeza del primero */
// Karma (ronda 3): en x 600 la tira se salía por la derecha; ahora su borde derecho queda en el margen de 48 px
const ROT_EXENTOS = { x: 1032 - medidaRotulo('exentos por ley').w, y: 300, texto: 'exentos por ley' };
const R9: React.FC<{ f: number }> = ({ f }) => {
  // pulido (Karma, ronda 3): las cintas de los exentos van en rojo de culpa (§1.3): es el cobro que la ley no permitía
  const { exentos, pulido } = useContext(VarianteSh03);
  return (
  <g>
    <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.ocre} /></Fondo>
    <defs><clipPath id="v3e-r9-nivel"><rect x={0} y={0} width={1080} height={NIVEL9} /></clipPath></defs>
    <SombraPie c={C9C} />
    <Plana id="v3e-r9-corr" fig={CORR9.fig} c={C9C} clipMundo="v3e-r9-nivel" />
    <line x1={0} y1={NIVEL9} x2={600} y2={NIVEL9} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
    <line x1={lugar9(10).x - 90} y1={lugar9(10).pie - 4} x2={lugar9(0).x + 120} y2={lugar9(0).pie + 6} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
    {/* los exentos están en la fila desde el corte, punteados: la ley no los cuenta. En «incluso» se llenan; en «eximía» también
        a ellos les sube la cinta a la palma del corregidor */}
    {[...FIGS9].reverse().map((g, i) => {
      const kLleno = g.exento ? tramo(f, BR.incluso + 3 * i - 30, 10, 'natural') : 1;
      return (
        <g key={i}>
          {g.exento && kLleno < 0.999 ? <Plana id={`v3e-r9-s${i}`} fig={g.a.fig} c={g.c} apagado fondo={FONDO3.cerro} /> : null}
          <SombraPie c={g.c} op={kLleno} />
          <Plana id={`v3e-r9-f${i}`} fig={g.a.fig} c={g.c} k={kLleno} caja={[-300, 700]} />
        </g>
      );
    })}
    {FIGS9.map((g, i) => {
      const cab = g.a.anclas.cabeza;
      const en = g.exento ? BR.eximia + 3 * (3 - i) - 6 : BR.cobraba + 3 * (i - 4);
      return (
        <Cinta key={i} d={`M${cab.x} ${cab.y - 40 * g.c.s}Q${(cab.x + PALMA9.x) / 2 + 80} ${PALMA9.y - 40} ${PALMA9.x + 6} ${PALMA9.y}`}
          k={tramo(f, en, 16, 'pesado')} ancho={7} punta={false} relleno={pulido && g.exento ? TINTA.rojo : undefined} />
      );
    })}
    {exentos > 0.002 ? (
      <Rotulo3 id="p2-r9-exentos" texto={ROT_EXENTOS.texto} x={ROT_EXENTOS.x} y={ROT_EXENTOS.y}
        ancla={{ x: FIGS9[0].a.anclas.cabeza.x, y: FIGS9[0].a.anclas.cabeza.y - 70 }} k={exentos} />
    ) : null}
  </g>
  );
};

/* ═════════════════════ R10 · «es decir, a los que no tenían que pagar.» ═════════════════════ */
/** el puño claro que sostiene su chuspa, de pie (la boca arriba) */
const SM10 = 3.6;
const PUNO10: Pt = { x: 560, y: 1290 };
const R10: React.FC<{ f: number }> = ({ f }) => {
  const kAta = tramo(f, BR.no - 2, 14, 'natural');
  const kGuarda = tramo(f, BR.no + 14, 20, 'pesado');
  const x = PUNO10.x - 90 * kGuarda;
  const puno = mano('v3e-r10-puno', [-24, 0], 0, -1, 'agarra');
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} /></Fondo>
      {/* la manga clara del que no tenía que pagar, desde abajo a la izquierda */}
      <line x1={-200} y1={2100} x2={x - 20} y2={PUNO10.y + 70} stroke={TINTA.tinta} strokeWidth={16 * SM10 * 2 + 10} strokeLinecap="round" />
      <line x1={-200} y1={2100} x2={x - 20} y2={PUNO10.y + 70} stroke={TINTA.luz} strokeWidth={16 * SM10 * 2} strokeLinecap="round" />
      <g transform={`translate(${x.toFixed(1)} ${PUNO10.y}) rotate(180) scale(${SM10})`}>
        <FiguraPlana fig={{ piezas: [...CHUSPA8, ...puno], anclas: {} }} />
        {/* «no»: el cordón se anuda en la boca; la chuspa se cierra y se guarda */}
        {kAta > 0.002 ? (
          <g>
            <path d="M-31 100C-10 106 10 106 31 100" fill="none" stroke={TINTA.tinta} strokeWidth={3.2} pathLength={1} strokeDasharray={`${kAta} 1`} strokeLinecap="round" />
            {kAta > 0.95 ? <path d="M2 104C-6 120 -14 126 -18 134M2 104C8 122 16 128 22 132" fill="none" stroke={TINTA.tinta} strokeWidth={2.6} strokeLinecap="round" /> : null}
          </g>
        ) : null}
      </g>
    </g>
  );
};

/* ═════════════════════ R11 · «Eran los menores de dieciocho,» — EL PICO de 60–90 s ═════════════════════ */
/** rima con Q8: la chuspa chica de un muchacho se vuelca en la misma palma del corregidor */
const SM11 = 2.5, SC11 = 4.2;
const PUNO11: Pt = { x: 360, y: 520 };
const PALMA11: Pt = { x: 640, y: 1250 };
const R11_0 = PLANOS56.R11[0];
const CAE11 = [BR.menores + 2, BR.menores + 6, BR.menores + 10];
const DURA11 = 8;
const CIERRA11 = 2529;
const rot = (p: P, g: number): P => { const a = (g * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };
const R11: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const g = mix(-72, 22, tramo(f, R11_0, 10, 'natural'));
  const llegadas = CAE11.map((c) => c + DURA11);
  const n = llegadas.filter((l) => f >= l).length;
  const dy = 1.6 * n + llegadas.reduce((s, l) => s + (f >= l ? Math.abs(asienta(t, l / FPS, 7, 14, 9)) : 0), 0);
  const kCierra = tramo(f, CIERRA11, 6, 'natural');
  const W: Pt = { x: PALMA11.x, y: PALMA11.y + dy + 10 * kCierra };
  const puno = mano('v3e-r11-puno', [-24, 0], 0, -1, 'agarra');
  const enMundo = (p: P): Pt => { const q = rot(p, g); return { x: PUNO11.x + SM11 * q[0], y: PUNO11.y + SM11 * q[1] }; };
  const muneca = enMundo([-26, 0]);
  const dir = ((g + 180) * Math.PI) / 180;
  const codo: Pt = { x: muneca.x + 800 * Math.cos(dir), y: muneca.y + 800 * Math.sin(dir) - 200 };
  const boca = enMundo(BOCA8);
  const ancho = 13 * SM11 * 2;
  return (
    <g>
      <Fondo><Liso x={0} y={0} width={1080} height={1920} fill={FONDO3.campo} /></Fondo>
      {/* el brazo desnudo del muchacho (claro, más delgado que el del adulto de Q8) */}
      <line x1={codo.x} y1={codo.y} x2={muneca.x} y2={muneca.y} stroke={TINTA.tinta} strokeWidth={ancho + 10} strokeLinecap="round" />
      <line x1={codo.x} y1={codo.y} x2={muneca.x} y2={muneca.y} stroke={TINTA.luz} strokeWidth={ancho} strokeLinecap="round" />
      <g transform={`translate(${PUNO11.x} ${PUNO11.y}) rotate(${g.toFixed(3)}) scale(${SM11})`}>
        <FiguraPlana fig={{ piezas: [...CHUSPA8, ...puno], anclas: {} }} />
      </g>
      {CAE11.map((c0, i) => {
        if (f < c0 || f >= c0 + DURA11) return null;
        const k = tramo(f, c0, DURA11, 'tenso');
        const p = [-24 + (i % 2 ? 2.5 : -2.5), -6 - i * 5.2];
        const x = mix(boca.x, W.x + SC11 * p[0], k), y = mix(boca.y, W.y + SC11 * p[1], k);
        const rx = 22 * 0.78 * SC11;
        const ry = 7.5 * 0.78 * SC11 * (0.4 + 2.2 * Math.abs(Math.sin(k * Math.PI * 1.6 + i)));
        return <ellipse key={i} cx={x} cy={y} rx={rx} ry={Math.min(rx, ry)} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />;
      })}
      <PalmaCorregidor id="v3e-r11-palma" x={W.x} y={W.y} s={SC11} pila={n} cierre={kCierra} />
      <Rotulo3 id="v3e-r11-r" texto="menores de 18" x={96} y={1580} ancla={{ x: W.x - SC11 * 30, y: W.y + SC11 * 14 }} k={tramo(f, BR.menores, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R12 · «los mayores de 55, los que tenían una discapacidad» ═════════════════════ */
const C_R12A = { x: 330, y: cuelloDe(1700, 1.15), s: 1.15, mira: 1 as const };
const C_R12M = { x: 790, y: cuelloDe(1700, 1.15), s: 1.15, mira: -1 as const };
const ANC12 = armar('anciano', rigDe2('anciano', 'quieto'), { entero: true }, C_R12A);
const MUL12 = armar('muleta', rigDe2('muleta', 'quieto'), { entero: true }, C_R12M);
/** la palma del corregidor asoma arriba a la derecha: allá va lo que pagan */
const PALMA12: Pt = { x: 900, y: 300 };
const R12: React.FC<{ f: number }> = ({ f }) => {
  const cA = ANC12.anclas.cabeza, cM = MUL12.anclas.cabeza;
  const kM = tramo(f, BR.discapacidad - 4, 12, 'natural');
  return (
    <g>
      <Fondo>
        <Altiplano hz={1640} />
      </Fondo>
      <PalmaCorregidor id="v3e-r12-palma" x={PALMA12.x + 60} y={PALMA12.y} s={2.6} pila={2} rot={-10} />
      <SombraPie c={C_R12A} />
      <Plana id="v3e-r12-anc" fig={ANC12.fig} c={C_R12A} />
      <SombraPie c={C_R12M} op={kM} />
      <Plana id="v3e-r12-mul" fig={MUL12.fig} c={C_R12M} k={kM} caja={[-300, 700]} />
      <Cinta d={`M${cA.x + 40} ${cA.y - 60}C${cA.x + 120} ${cA.y - 400} 640 360 ${PALMA12.x - 40} ${PALMA12.y + 30}`} k={tramo(f, BR.mayores + 14, 20, 'pesado')} ancho={12} />
      <Cinta d={`M${cM.x - 20} ${cM.y - 60}C${cM.x - 40} ${cM.y - 300} 860 520 ${PALMA12.x - 20} ${PALMA12.y + 40}`} k={tramo(f, BR.discapacidad + 10, 18, 'pesado')} ancho={12} />
      <Rotulo3 id="v3e-r12-ra" texto="mayores de 55" x={96} y={820} ancla={{ x: cA.x, y: cA.y - 90 }} k={tramo(f, BR.mayores + 2, 10, 'ligero')} />
      <Rotulo3 id="v3e-r12-rm" texto="con discapacidad" x={440} y={640} ancla={{ x: cM.x, y: cM.y - 90 }} k={tramo(f, BR.discapacidad, 10, 'ligero')} />
    </g>
  );
};

/* ═════════════════════ R13 · «y los caciques, jefes de su» ═════════════════════ */
const C_R13 = { x: 470, y: 760, s: 1.6 };
const CAC13 = armar('cacique', rigDe2('cacique', 'quieto'), {}, C_R13);
const R13: React.FC<{ f: number }> = ({ f }) => {
  const cab = CAC13.anclas.cabeza;
  return (
    <g>
      <Fondo><FondoPueblo y0={0} alto={1920} pueblo={820} e={1.3} horizonte={1240} /></Fondo>
      <SombraPie c={C_R13} op={tramo(f, BR.caciques - 6, 12, 'natural')} />
      <Plana id="v3e-r13-cac" fig={CAC13.fig} c={C_R13} k={tramo(f, BR.caciques - 6, 12, 'natural')} caja={[-360, 1000]} />
      <Rotulo3 id="v3e-r13-r" texto="cacique" linea2="jefe de su comunidad" x={96} y={216} ancla={{ x: cab.x - 30, y: cab.y - 120 }} k={tramo(f, BR.caciques - 4, 10, 'ligero')} />
      {/* auditoría 12-12: entraba en «caciques» + 2 y el plano corta en 2700: 1,36 s para 27 c (19,9 c/s); con − 4, 1,57 s (17,2 c/s) */}
    </g>
  );
};

/* ═════════════════════ el montaje ═════════════════════ */
export const PlanosB5B6: React.FC<{ f: number }> = ({ f }) => {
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
    default: return <R13 f={f} />;
  }
};

/**
 * Sonido de 60–90 s: acentos de acción, bajos, ninguno encima de una cifra ni de una sílaba tónica. La etiqueta que toca la vara
 * (después de «vendía»); la bolsa que se vacía; un tintineo en la pausa después de «provincia»; las monedas del muchacho en el
 * hueco después de «dieciocho»; el del anciano en el hueco después de «cincuenta y cinco».
 */
export const SonidoB5B6: React.FC = () => (
  <>
    <Sfx nombre="hoja" en={GOLPE_R1 / FPS} fps={FPS} volumen={0.16} />
    <Sfx nombre="saco" en={(BR.compraba + 16) / FPS} fps={FPS} volumen={0.1} dura={0.6} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={2268 / FPS - 0.1} fps={FPS} volumen={0.16} dura={0.4} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={CIERRA11 / FPS - 0.1} fps={FPS} volumen={0.2} dura={0.35} />
    <Sfx nombre="higgsfield/17-monedas-bolsa-b" en={2584 / FPS - 0.1} fps={FPS} volumen={0.16} dura={0.35} />
  </>
);

export { MonedaL };
