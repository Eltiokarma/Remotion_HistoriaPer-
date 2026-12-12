/**
 * Hojas del elenco de sh03 en el estilo aprobado (silla DIBUJO, 2026-12-12): el elenco con sus rótulos, todas las poses del plan,
 * los objetos, el cuadro corregido (el comerciante paga, el corregidor cobra) y el cuadro de la fila con chullo y un exento. Se
 * exportan a `videos/shorts/ep1/sh03/v3/personajes2/`. Stills en `src/Root.tsx` (`hoja-sh03-elenco-*`, `cuadro-sh03-*`).
 */
import { AbsoluteFill } from 'remotion';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { entrePoses2, rigDe2, type Opciones2, type Tipo2 } from './elenco';
import { SUELO, type Figura2, type Rig } from './figura';
import { bolsaObj, corona2, libro2, padron2, sitial2 } from './objetos2';
import { Colocada, FONDO2, Personaje2 } from './Personaje2';
import { lecturaS, medidaRotulo, ROTULOS2, RotuloSvg } from './Rotulo2';

const OCRE = FONDO2.ocre;
const coma = (n: number) => n.toFixed(1).replace('.', ',');

/** Tarjeta de 600 × 840 u dibujada a `w` px; la figura con la base del cuello en `cuello` y escala `s`. */
const Tarjeta: React.FC<{
  id: string; x: number; y: number; w: number; tipo: Tipo2; pose: string | Rig; cuello: [number, number]; s: number; o?: Opciones2; mira?: 1 | -1; apagado?: boolean; fondo?: string;
}> = ({ id, x, y, w, tipo, pose, cuello, s, o, mira = 1, apagado, fondo = OCRE }) => (
  <g transform={`translate(${x} ${y}) scale(${w / 600})`}>
    <defs><clipPath id={`${id}-c`}><rect width={600} height={840} rx={8} /></clipPath></defs>
    <g clipPath={`url(#${id}-c)`}>
      <rect width={600} height={840} fill={fondo} />
      <Personaje2 tipo={tipo} pose={pose} x={cuello[0]} y={cuello[1]} s={s} opciones={o} mira={mira} apagado={apagado} fondo={fondo} />
    </g>
  </g>
);

const Titulo: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <div style={{ position: 'absolute', left: 45, top: 40, right: 45 }}>
    <div style={{ fontFamily: fuente.libro, fontWeight: 600, fontSize: 50, color: TINTA.tinta }}>{a}</div>
    <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 26, color: TINTA.sombra, marginTop: 2 }}>{b}</div>
  </div>
);
const Nota: React.FC<{ x: number; y: number; w: number; a?: string; b?: string; c?: string }> = ({ x, y, w, a, b, c }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: fuente.libro, color: TINTA.tinta, lineHeight: 1.15 }}>
    {a ? <div style={{ fontSize: 24, fontWeight: 600 }}>{a}</div> : null}
    {b ? <div style={{ fontSize: 19, color: TINTA.sombra }}>{b}</div> : null}
    {c ? <div style={{ fontSize: 17, color: TINTA.sombra, fontStyle: 'italic' }}>{c}</div> : null}
  </div>
);

/** Medio cuerpo: cuello en (300, 470) a 1,3. Cuerpo entero: los pies a 807 u de la tarjeta. */
const MEDIO = { cuello: [300, 470] as [number, number], s: 1.3 };
const entero = (s: number, x = 300): { cuello: [number, number]; s: number } => ({ cuello: [x, 808 - s * (SUELO + 14)], s });

type Celda = { tipo: Tipo2; pose: string | Rig; o?: Opciones2; cuello: [number, number]; s: number; apagado?: boolean; de: string; titulo: string; nota?: string };

/* ───────────────────────── hoja del elenco ───────────────────────── */

const ELENCO: Celda[] = [
  { tipo: 'comerciante', pose: 'quieto', o: { bolsa: {} }, ...MEDIO, de: 'comerciante', titulo: 'comerciante', nota: 'en luz: paga, no manda · golilla, copa alta' },
  { tipo: 'corregidor', pose: 'quieto', ...MEDIO, cuello: [330, 470], de: 'corregidor', titulo: 'corregidor', nota: 'la masa negra es el poder · capa, vara [VERIFICAR rótulo]' },
  { tipo: 'funcionario', pose: 'quieto', o: { bolsa: { abre: 0 } }, cuello: [300, 500], s: 1.16, de: 'funcionario', titulo: 'funcionario', nota: 'más chico, sin capa · vara corta y talega' },
  { tipo: 'castelfuerte', pose: 'quieto', ...MEDIO, cuello: [310, 470], de: 'Castelfuerte', titulo: 'Castelfuerte (1724)', nota: 'tricornio, peluca, casaca, espada' },
  { tipo: 'cura', pose: 'quieto', o: { libro: true }, ...MEDIO, de: 'cura', titulo: 'cura', nota: 'bonete, sotana, breviario' },
  { tipo: 'comerciante', pose: 'quieto', o: { bolsa: {} }, ...MEDIO, apagado: true, de: 'Cañete apagado', titulo: 'Cañete al final', nota: 'contorno discontinuo: muerto, no borrado' },
  { tipo: 'tributario', pose: 'quieto', ...MEDIO, cuello: [300, 500], de: 'tributario', titulo: 'tributario', nota: 'chullo · unku, yacolla, chuspa [VERIFICAR]' },
  { tipo: 'cacique', pose: 'quieto', o: { entero: true }, ...entero(0.9), de: 'cacique', titulo: 'cacique', nota: 'vara de mando, tocapu [VERIFICAR]' },
  { tipo: 'muchacho', pose: 'quieto', o: { entero: true }, ...entero(0.9 * 0.78), de: 'muchacho', titulo: 'muchacho', nota: '0,78 del alto de un adulto' },
  { tipo: 'anciano', pose: 'quieto', o: { entero: true }, ...entero(0.9), de: 'anciano', titulo: 'anciano', nota: 'canas, bastón, apenas inclinado' },
  { tipo: 'muleta', pose: 'quieto', o: { entero: true }, ...entero(0.9), de: 'muleta', titulo: 'con muleta', nota: 'muleta en T bajo el brazo' },
  { tipo: 'tributario', pose: 'fila', o: { entero: true }, ...entero(0.9), de: 'tributario', titulo: 'tributario en la fila', nota: 'cuerpo entero, de frente' },
];

const W = 320, X0 = 45, GAP = 30, Y0 = 170, PASO = 448 + 150;

/** El primer rótulo `listo` del personaje, a la escala de la hoja (k = 0,5: como en el short a 540 px). */
const RotuloDe: React.FC<{ de: string; x: number; y: number; k?: number }> = ({ de, x, y, k = 0.5 }) => {
  const r = ROTULOS2.find((q) => q.de === de && q.estado === 'listo');
  if (!r) return null;
  // si el rótulo no cabe en la tarjeta se achica solo en la hoja (en el short, a 1080, cabe: 712 px de 840)
  const kk = Math.min(k, (W - 4) / medidaRotulo(r.texto, r.linea2).w);
  return <g transform={`translate(${x} ${y}) scale(${kk})`}><RotuloSvg x={0} y={0} texto={r.texto} linea2={r.linea2} /></g>;
};

export const HojaElenco: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: TINTA.luz }}>
    <Titulo a="sh03 · elenco" b="Estilo aprobado: tinta y luz, un contorno, ocre del canal de fondo · el rótulo de pantalla bajo cada uno (a escala del short)" />
    <svg width={1080} height={2560} style={{ position: 'absolute', left: 0, top: 0 }}>
      {ELENCO.map((c, i) => {
        const x = X0 + (i % 3) * (W + GAP), y = Y0 + Math.floor(i / 3) * PASO;
        return (
          <g key={i}>
            <Tarjeta id={`e${i}`} x={x} y={y} w={W} tipo={c.tipo} pose={c.pose} cuello={c.cuello} s={c.s} o={c.o} apagado={c.apagado} />
            <RotuloDe de={c.de} x={x} y={y + 460} />
          </g>
        );
      })}
    </svg>
    {ELENCO.map((c, i) => {
      const x = X0 + (i % 3) * (W + GAP), y = Y0 + Math.floor(i / 3) * PASO;
      return <Nota key={i} x={x} y={y + 532} w={W} a={c.titulo} c={c.nota} />;
    })}
  </AbsoluteFill>
);

/* ───────────────────────── hoja de poses ───────────────────────── */

type CeldaPose = Celda & { beat: string };
const P4 = 240, PX = 30, PG = 20;
const MEDIO4 = { cuello: [300, 470] as [number, number], s: 1.2 };
const POSES: CeldaPose[] = [
  { tipo: 'comerciante', pose: 'quieto', o: { bolsa: {} }, ...MEDIO4, de: '', titulo: 'quieto', beat: 'A6 «un comerciante»' },
  { tipo: 'comerciante', pose: 'paga', o: { bolsa: { brillo: true } }, ...MEDIO4, cuello: [170, 470], de: '', titulo: 'paga', beat: 'A7 «250 000 pesos»' },
  { tipo: 'comerciante', pose: 'espera', o: { bolsa: { lleno: 0 } }, ...MEDIO4, de: '', titulo: 'espera (bolsa vacía)', beat: 'A10–A11 «y más»' },
  { tipo: 'comerciante', pose: 'quieto', o: { bolsa: {} }, ...MEDIO4, apagado: true, de: '', titulo: 'apagado', beat: 'H12 «viaje»' },
  { tipo: 'corregidor', pose: 'quieto', ...MEDIO4, cuello: [330, 470], de: '', titulo: 'quieto', beat: 'C2 «corregidor»' },
  { tipo: 'corregidor', pose: 'cobra', ...MEDIO4, cuello: [240, 470], de: '', titulo: 'cobra', beat: 'C10 «tributo»' },
  { tipo: 'corregidor', pose: 'amenaza', ...MEDIO4, cuello: [300, 470], de: '', titulo: 'amenaza', beat: 'E9 «amenazas»' },
  { tipo: 'corregidor', pose: 'golpea', o: { entero: true }, ...entero(0.86, 330), de: '', titulo: 'golpea el suelo', beat: 'E10 «fuerza»: nadie cae' },
  { tipo: 'tributario', pose: 'quieto', ...MEDIO4, cuello: [300, 500], de: '', titulo: 'de pie', beat: 'C9 la fila' },
  { tipo: 'tributario', pose: 'entrega', o: { monedas: 4 }, ...MEDIO4, cuello: [300, 500], de: '', titulo: 'entrega', beat: 'C10 «tributo»' },
  { tipo: 'tributario', pose: 'noPuede', ...MEDIO4, cuello: [300, 520], de: '', titulo: 'no puede pagar', beat: 'E8 «no podía pagar»' },
  { tipo: 'funcionario', pose: 'sube', o: { bolsa: { abre: 0 } }, cuello: [270, 560], s: 1.0, de: '', titulo: 'funcionario sube', beat: 'A9 «funcionarios de abajo»' },
  { tipo: 'cacique', pose: 'mira', ...MEDIO4, cuello: [280, 500], de: '', titulo: 'cacique mira el libro', beat: 'F11 «caciques»' },
  { tipo: 'cura', pose: 'quieto', o: { libro: true }, ...MEDIO4, mira: -1, de: '', titulo: 'cura mira el libro', beat: 'F12 «curas»' } as CeldaPose & { mira: -1 },
];

/** Cabezas: tres cuartos, frente y perfil (el chullo en las tres). */
const CABEZAS: { tipo: Tipo2; rig: Rig; t: string }[] = [
  { tipo: 'tributario', rig: { ...rigDe2('tributario', 'quieto'), vista: 'tres' }, t: 'tres cuartos' },
  { tipo: 'tributario', rig: { ...rigDe2('tributario', 'fila'), vista: 'frente' }, t: 'frente' },
  { tipo: 'tributario', rig: { ...rigDe2('tributario', 'perfil'), vista: 'perfil' }, t: 'perfil' },
  { tipo: 'muchacho', rig: { ...rigDe2('muchacho', 'quieto'), vista: 'perfil' }, t: 'perfil, sin chullo' },
];

/** El cruce al mezclar poses: comerciante quieto → paga. La mano cambia entre k 0,42 y 0,58 y la bolsa viaja. */
const CRUCE = [0, 0.3, 0.45, 0.5, 0.55, 0.7, 1];

const YC = 160 + 4 * 428 + 30;

export const HojaPoses2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: TINTA.luz }}>
    <Titulo a="sh03 · poses" b="Cada pose con su beat del plan · las cabezas en tres vistas · el cruce de manos al mezclar dos poses" />
    <svg width={1080} height={2500} style={{ position: 'absolute', left: 0, top: 0 }}>
      {POSES.map((c, i) => {
        const x = PX + (i % 4) * (P4 + PG), y = 160 + Math.floor(i / 4) * (336 + 92);
        return <Tarjeta key={i} id={`p${i}`} x={x} y={y} w={P4} tipo={c.tipo} pose={c.pose} cuello={c.cuello} s={c.s} o={c.o} apagado={c.apagado} mira={(c as { mira?: 1 | -1 }).mira} />;
      })}
      {/* cabezas */}
      {CABEZAS.map((c, i) => (
        <g key={`c${i}`} transform={`translate(${PX + i * (P4 + PG)} ${YC})`}>
          <defs><clipPath id={`cc${i}`}><rect width={P4} height={200} rx={6} /></clipPath></defs>
          <g clipPath={`url(#cc${i})`}>
            <rect width={P4} height={200} fill={OCRE} />
            <Personaje2 tipo={c.tipo} pose={c.rig} x={120} y={160} s={0.72} />
          </g>
        </g>
      ))}
      {/* cruce de manos */}
      {CRUCE.map((k, i) => (
        <g key={`k${i}`} transform={`translate(${PX + i * 148} ${YC + 280})`}>
          <defs><clipPath id={`kc${i}`}><rect width={136} height={190} rx={6} /></clipPath></defs>
          <g clipPath={`url(#kc${i})`}>
            <rect width={136} height={190} fill={OCRE} />
            <Personaje2 tipo="comerciante" pose={entrePoses2('comerciante', 'quieto', 'paga', k)} x={52} y={62} s={0.27} opciones={{ bolsa: { brillo: true } }} />
          </g>
        </g>
      ))}
    </svg>
    {POSES.map((c, i) => {
      const x = PX + (i % 4) * (P4 + PG), y = 160 + Math.floor(i / 4) * (336 + 92);
      return <Nota key={i} x={x} y={y + 340} w={P4} a={`${c.tipo === 'comerciante' || c.tipo === 'corregidor' || c.tipo === 'tributario' ? c.tipo + ' · ' : ''}${c.titulo}`} b={c.beat} />;
    })}
    {CABEZAS.map((c, i) => <Nota key={`cn${i}`} x={PX + i * (P4 + PG)} y={YC + 204} w={P4} b={c.t} />)}
    <Nota x={PX} y={YC + 476} w={1020} a="quieto → paga, k = 0 · 0,3 · 0,45 · 0,5 · 0,55 · 0,7 · 1"
      b="La mano pasa de puño a palma en un cruce corto (k 0,42–0,58, 2–4 cuadros con tramo pesado); la bolsa viaja del puño a la palma y se abre, no salta." />
  </AbsoluteFill>
);

/* ───────────────────────── hoja de objetos ───────────────────────── */

const OBJ: { fig: Figura2; x: number; y: number; s: number; t: string; b: string; apagado?: boolean; de?: string }[] = [
  { fig: bolsaObj('llena'), x: 130, y: 470, s: 1.3, t: 'bolsa llena', b: 'A6 · H6', de: 'bolsa' },
  { fig: bolsaObj('abierta', true), x: 380, y: 470, s: 1.3, t: 'abierta', b: 'A7 · paga' },
  { fig: bolsaObj('vacia'), x: 630, y: 470, s: 1.3, t: 'vacía', b: 'A7 «pesos»' },
  { fig: bolsaObj('llena'), x: 880, y: 470, s: 1.3, t: 'punteada', b: 'A10 lo que espera', apagado: true },
  { fig: sitial2(false), x: 210, y: 1140, s: 1.05, t: 'sitial apagado', b: 'A5–A7 (forma [VERIFICAR])' },
  { fig: sitial2(true), x: 540, y: 1140, s: 1.05, t: 'sitial encendido', b: 'A8 «virrey»', de: 'sitial' },
  { fig: corona2(false), x: 860, y: 900, s: 1.3, t: 'corona real', b: 'B2 «rey de España»', de: 'corona' },
  { fig: corona2(true), x: 860, y: 1110, s: 1.3, t: 'coronita', b: 'C3 · C11 · C17' },
  { fig: libro2(true), x: 280, y: 1560, s: 1.3, t: 'libro de dos cuentas', b: 'F10–F20: 11 contra 5', de: 'libro' },
  { fig: libro2(false), x: 760, y: 1560, s: 1.0, t: 'cerrado', b: 'C18 «libro»' },
  { fig: padron2(760, 1, [60, 140, 220, 300, 380, 460, 540]), x: 140, y: 1800, s: 1.0, t: 'padrón de la revisita', b: 'F5–F8 · 7 rayas y el hueco de los exentos', de: 'padrón' },
];

export const HojaObjetos2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: TINTA.luz }}>
    <Titulo a="sh03 · objetos" b="Bolsa, sitial, corona, libro de dos cuentas y padrón · en el estilo de las figuras · con su rótulo de pantalla" />
    <svg width={1080} height={2100} style={{ position: 'absolute', left: 0, top: 0 }}>
      <rect x={30} y={160} width={1020} height={1830} rx={8} fill={OCRE} />
      {OBJ.map((o, i) => <Colocada key={i} fig={o.fig} x={o.x} y={o.y} s={o.s} apagado={o.apagado} />)}
      {OBJ.filter((o) => o.de).map((o, i) => {
        const r = ROTULOS2.find((q) => q.de === o.de && q.estado === 'listo');
        if (!r) return null;
        const m = medidaRotulo(r.texto, r.linea2);
        const k = 0.5;
        // posiciones elegidas a mano: fuera de los pies de cada objeto (antes se pisaban con «vacía», «punteada» y el libro)
        const POS: Record<string, [number, number]> = { bolsa: [44, 196], sitial: [600, 1200], corona: [750, 986], libro: [170, 1652], 'padrón': [560, 1862] };
        const [rx0, ry0] = POS[o.de as string] ?? [40, 200];
        const rx = Math.min(1040 - m.w * k, rx0), ry = ry0;
        return <g key={`r${i}`} transform={`scale(${k})`}><RotuloSvg x={rx / k} y={ry / k} texto={r.texto} linea2={r.linea2} /></g>;
      })}
    </svg>
    {OBJ.map((o, i) => {
      const ty = o.fig.anclas.inicio ? o.y + 50 : o.y + 22;
      const tx = Math.max(44, o.fig.anclas.inicio ? o.x : o.x - 110);
      return <Nota key={i} x={tx} y={ty} w={240} a={o.t} b={o.b} />;
    })}
  </AbsoluteFill>
);

/* ───────────────────────── cuadros del short (540 × 960) ───────────────────────── */

/** El cuadro de la prueba, corregido: el comerciante (luz) paga, el corregidor (tinta, más chico, la vara dentro del área segura) cobra. */
export const CuadroPaga2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: OCRE }}>
    <svg width={540} height={960} viewBox="0 0 1080 1920">
      <Personaje2 tipo="corregidor" pose="cobra" x={760} y={900} s={1.12} mira={-1} />
      <Personaje2 tipo="comerciante" pose="paga" x={262} y={1250} s={1.55} opciones={{ bolsa: { brillo: true } }} />
      <RotuloSvg x={110} y={560} texto="un comerciante" ancla={[252, 1040]} />
      <RotuloSvg x={430} y={300} texto="corregidor" linea2="juez y autoridad del rey" ancla={[770, 690]} />
    </svg>
  </AbsoluteFill>
);

/** La fila: cinco tributarios con chullo, de frente y de cuerpo entero, y un exento (el anciano) a 24 u, en su lugar. */
const FILA: { tipo: Tipo2; vaiven: number; cabeza: number; baja: number }[] = [
  { tipo: 'tributario', vaiven: 6, cabeza: -2, baja: 2 },
  { tipo: 'tributario', vaiven: -4, cabeza: 3, baja: 4 },
  { tipo: 'tributario', vaiven: 3, cabeza: 0, baja: 6 },
  { tipo: 'tributario', vaiven: -7, cabeza: -3, baja: 2 },
  { tipo: 'tributario', vaiven: 2, cabeza: 2, baja: 4 },
];
export const CuadroFila2: React.FC = () => {
  // dentro del área segura (x 96–936, y 216–1500): el exento se aparta 40 de la fila
  const s = 0.62, pie = 1440, paso = 128, x0 = 176, aparte = 40;
  const cuelloY = pie - s * (SUELO + 14);
  return (
    <AbsoluteFill style={{ backgroundColor: OCRE }}>
      <svg width={540} height={960} viewBox="0 0 1080 1920">
        <line x1={96} y1={pie} x2={936} y2={pie} stroke={TINTA.tinta} strokeWidth={6} strokeLinecap="round" />
        {FILA.map((f, i) => {
          const r = rigDe2('tributario', 'fila');
          return <Personaje2 key={i} tipo="tributario" pose={{ ...r, vaiven: f.vaiven, cabeza: f.cabeza, baja: f.baja }} x={x0 + i * paso} y={cuelloY} s={s} opciones={{ entero: true }} />;
        })}
        <Personaje2 tipo="anciano" pose="quieto" x={x0 + 5 * paso + aparte} y={cuelloY} s={s} opciones={{ entero: true }} />
        <RotuloSvg x={96} y={600} texto="indio tributario" ancla={[x0 + paso, cuelloY - 130]} />
        <RotuloSvg x={490} y={760} texto="mayores de 55" ancla={[x0 + 5 * paso + aparte, cuelloY - 120]} />
      </svg>
    </AbsoluteFill>
  );
};

/** Lectura mínima de cada rótulo listo (para la hoja y el informe). */
export const lecturas = () => ROTULOS2.filter((r) => r.estado === 'listo').map((r) => `${r.texto}${r.linea2 ? ' / ' + r.linea2 : ''}: ${coma(lecturaS(r.texto, r.linea2))} s`);

export const Hojas2: React.FC<{ hoja: 'elenco' | 'poses' | 'objetos' }> = ({ hoja }) => (
  <>
    {hoja === 'elenco' && <HojaElenco />}
    {hoja === 'poses' && <HojaPoses2 />}
    {hoja === 'objetos' && <HojaObjetos2 />}
  </>
);
