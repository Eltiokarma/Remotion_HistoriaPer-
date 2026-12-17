/**
 * sh08 · piezas propias del short (todo vectorial, hecho aquí; nada bajado ni generado). Usa el elenco aprobado de sh03
 * (`sh03v3/personajes2/`) por su API, sin cambiarlo. Coordenadas de PANTALLA: lienzo de 1080 × 1920.
 *
 * - `Fig`: un personaje del elenco, entero o en SILUETA LLENA (Túpac Amaru II y los funcionarios con nombre: personas reales sin
 *   retrato que el canal pueda citar, así que no se les inventa cara) o APAGADO (contorno punteado: el ejecutado).
 * - `Mula`: la mula del reparto y de la arriería, de perfil, plana, con o sin carga.
 * - `Lista`: la hoja con las cuatro cargas (la constante del short): cuatro renglones con su fardo; cada nombre entra con su
 *   palabra; los tachados son rojos (corrector, §1.3); la palabra «corregidor» se reescribe «intendente» en el golpe.
 * - `Ficha`: lugar y fecha a máquina (gramática de la serie).
 */
import type React from 'react';
import { clamp, mix } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { figura2, rigDe2, type Opciones2, type Tipo2 } from '../sh03v3/personajes2/elenco';
import { espejar2, type Rig } from '../sh03v3/personajes2/figura';
import { FiguraPlana, FONDO2 } from '../sh03v3/personajes2/Personaje2';

export const W = 1080;
export const H = 1920;
export const OCRE = FONDO2.ocre;
export const ROJO = TINTA.rojo;

/* ───────────────────────── fondos ───────────────────────── */

/** papel liso: documentos y mapas */
export const Papel: React.FC = () => <rect x={0} y={0} width={W} height={H} fill={TINTA.papel} />;
/**
 * El altiplano LISO (regla 21: sin pueblos ni casitas): el ocre del canal y una línea de horizonte. Un cerro solo cuando la voz
 * nombra las minas (`cerro`).
 */
export const Altiplano: React.FC<{ horizonte?: number; cerro?: boolean }> = ({ horizonte = 1180, cerro }) => (
  <g>
    <rect x={0} y={0} width={W} height={H} fill={OCRE} />
    <rect x={0} y={horizonte} width={W} height={H - horizonte} fill="#B39A6C" />
    <line x1={0} y1={horizonte} x2={W} y2={horizonte} stroke={TINTA.tinta} strokeWidth={6} />
    {cerro ? (
      <g>
        <path d={`M ${W - 640} ${horizonte} C ${W - 520} ${horizonte - 260}, ${W - 300} ${horizonte - 430}, ${W - 120} ${horizonte - 470} L ${W} ${horizonte - 480} L ${W} ${horizonte} Z`}
          fill="#8E7754" stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
        {/* la bocamina: la entrada de la mina, un arco oscuro */}
        <path d={`M ${W - 330} ${horizonte} L ${W - 330} ${horizonte - 90} A 55 55 0 0 1 ${W - 220} ${horizonte - 90} L ${W - 220} ${horizonte} Z`} fill={TINTA.tinta} />
      </g>
    ) : null}
  </g>
);

/* ───────────────────────── personajes ───────────────────────── */

/** Un personaje del elenco con la base del cuello en (x, y). `k`: entra por opacidad (0 → 1), sin moverse. */
export const Fig: React.FC<{
  tipo: Tipo2; pose?: string | Rig; x: number; y: number; s?: number; mira?: 1 | -1; opciones?: Opciones2;
  silueta?: boolean; apagado?: boolean; fondo?: string; k?: number;
}> = ({ tipo, pose = 'quieto', x, y, s = 1, mira = 1, opciones, silueta, apagado, fondo, k = 1 }) => {
  if (k <= 0.002) return null;
  const rig = typeof pose === 'string' ? rigDe2(tipo, pose) : pose;
  const f0 = figura2(tipo, rig, opciones);
  const f = mira < 0 ? espejar2(f0) : f0;
  return (
    <g opacity={k < 0.999 ? k : undefined} transform={`translate(${x} ${y}) scale(${s})`}>
      <FiguraPlana fig={f} silueta={silueta} apagado={apagado} fondo={fondo} />
    </g>
  );
};

/* ───────────────────────── la mula ───────────────────────── */

const MULA = {
  cuerpo: 'M -120 -150 C -126 -186 -60 -192 0 -186 C 52 -182 96 -186 112 -160 C 120 -140 113 -110 96 -100 C 40 -91 -40 -91 -100 -100 C -123 -110 -123 -132 -120 -150 Z',
  cuello: 'M 80 -178 C 106 -206 128 -236 148 -258 L 166 -266 C 188 -262 208 -238 214 -216 C 216 -204 204 -198 192 -204 L 168 -214 C 152 -192 132 -160 108 -138 Z',
  orejaA: 'M 148 -256 L 134 -326 L 162 -262 Z',
  orejaB: 'M 162 -262 L 170 -330 L 180 -258 Z',
  patas: [[-98, 0], [-74, 0], [70, 0], [92, 0]] as [number, number][],
  cola: 'M -118 -148 C -144 -132 -150 -100 -142 -64',
};
/** La mula de perfil mirando a +x (`mira` −1 la da vuelta). Base de las patas en (x, y). `carga`: dos fardos sobre el lomo (arriería). */
export const Mula: React.FC<{ x: number; y: number; s?: number; mira?: 1 | -1; carga?: boolean; k?: number; tono?: string }> = ({ x, y, s = 1, mira = 1, carga, k = 1, tono = '#9C8466' }) => {
  if (k <= 0.002) return null;
  const T = TINTA.tinta;
  return (
    <g opacity={k < 0.999 ? k : undefined} transform={`translate(${x} ${y}) scale(${s * mira} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={MULA.cola} fill="none" stroke={T} strokeWidth={10} />
      {MULA.patas.map(([px], i) => (
        <path key={i} d={`M ${px - 9} -110 L ${px - 8} -10 L ${px + 10} -10 L ${px + 9} -110 Z`} fill={i % 2 ? tono : '#86704F'} stroke={T} strokeWidth={6} />
      ))}
      {MULA.patas.map(([px], i) => <rect key={`c${i}`} x={px - 11} y={-12} width={22} height={12} rx={3} fill={T} />)}
      <path d={MULA.orejaA} fill={tono} stroke={T} strokeWidth={6} />
      <path d={MULA.cuello} fill={tono} stroke={T} strokeWidth={6} />
      <path d={MULA.orejaB} fill={tono} stroke={T} strokeWidth={6} />
      <path d={MULA.cuerpo} fill={tono} stroke={T} strokeWidth={6} />
      <circle cx={184} cy={-232} r={5} fill={T} />
      <path d="M 206 -214 C 200 -210 196 -209 192 -210" fill="none" stroke={T} strokeWidth={4} />
      {carga ? (
        <g>
          <rect x={-70} y={-238} width={70} height={56} rx={12} fill={TINTA.luz} stroke={T} strokeWidth={6} />
          <rect x={6} y={-238} width={70} height={56} rx={12} fill={TINTA.luz} stroke={T} strokeWidth={6} />
          <line x1={-90} y1={-186} x2={96} y2={-186} stroke={T} strokeWidth={6} />
        </g>
      ) : null}
    </g>
  );
};

/* ───────────────────────── objetos chicos ───────────────────────── */

/** Un fardo: la «carga» (bulto amarrado). */
export const Fardo: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = TINTA.luz }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-26} width={68} height={52} rx={14} fill={color} stroke={TINTA.tinta} strokeWidth={5} />
    <path d="M -34 0 L 34 0 M 0 -26 L 0 26" stroke={TINTA.tinta} strokeWidth={4} />
  </g>
);

/** Rollo de ropa de la tierra y reja de arado (fierro): lo que también se repartía (C3 p. 86). */
export const Ropa: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0.002 ? null : (
  <g opacity={k} transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={40} fill="#5F7A52" stroke={TINTA.tinta} strokeWidth={6} />
    <ellipse cx={80} cy={0} rx={22} ry={40} fill="#7E9670" stroke={TINTA.tinta} strokeWidth={6} />
    <path d="M -50 -40 L -50 40 M -10 -40 L -10 40 M 30 -40 L 30 40" stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);
export const Fierro: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0.002 ? null : (
  <g opacity={k} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 20 L 40 20 L 90 -30 L 60 -30 L 30 0 L -90 0 Z" fill="#7A8A94" stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/** Bolsa de monedas (préstamo) */
export const Bolsa: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0.002 ? null : (
  <g opacity={k} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 -40 C -90 0 -80 60 0 60 C 80 60 90 0 50 -40 Z" fill="#5F7A52" stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -50 -40 L -30 -62 L 30 -62 L 50 -40" fill="#5F7A52" stroke={TINTA.tinta} strokeWidth={6} strokeLinejoin="round" />
    <line x1={-44} y1={-40} x2={44} y2={-40} stroke={TINTA.tinta} strokeWidth={6} />
  </g>
);

/** Corona simple (el rey) */
export const Corona: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0.002 ? null : (
  <g opacity={k} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 40 L -100 -40 L -50 0 L 0 -60 L 50 0 L 100 -40 L 90 40 Z" fill="#C9A24A" stroke={TINTA.tinta} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-92} y={40} width={184} height={30} fill="#C9A24A" stroke={TINTA.tinta} strokeWidth={7} />
  </g>
);

/** Una moneda (la tajada que sube): círculo plano de plata */
export const Moneda: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 22 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#7A8A94" stroke={TINTA.tinta} strokeWidth={5} /><circle cx={x} cy={y} r={r * 0.55} fill="none" stroke={TINTA.tinta} strokeWidth={3} /></g>
);

/** Flecha de tinta que se dibuja (k) */
export const Flecha: React.FC<{ x1: number; y1: number; x2: number; y2: number; k: number; color?: string; ancho?: number; guion?: string }> = ({ x1, y1, x2, y2, k, color = TINTA.tinta, ancho = 8, guion }) => {
  if (k <= 0.002) return null;
  const x = mix(x1, x2, clamp(k)), y = mix(y1, y2, clamp(k));
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number, da: number) => `${x - d * Math.cos(a + da)} ${y - d * Math.sin(a + da)}`;
  return (
    <g stroke={color} strokeWidth={ancho} strokeLinecap="round" fill="none" strokeDasharray={guion}>
      <line x1={x1} y1={y1} x2={x} y2={y} />
      {k > 0.6 ? <path d={`M ${p(34, 0.5)} L ${x} ${y} L ${p(34, -0.5)}`} strokeDasharray={undefined} /> : null}
    </g>
  );
};

/* ───────────────────────── texto ───────────────────────── */

/** Ficha a máquina (lugar · fecha), con el cuadrito rojo de la serie. Se escribe de izquierda a derecha con `k`. */
export const Ficha: React.FC<{ x: number; y: number; texto: string; k: number; cuerpo?: number }> = ({ x, y, texto, k, cuerpo = 54 }) => {
  if (k <= 0.002) return null;
  const w = texto.length * cuerpo * 0.6 + 90;
  const h = cuerpo * 1.7;
  const n = Math.ceil(texto.length * clamp(k));
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={5} />
      <rect x={x + 22} y={y + h / 2 - 11} width={22} height={22} fill={ROJO} />
      <text x={x + 62} y={y + h / 2 + cuerpo * 0.36} fontFamily={fuente.maquina} fontSize={cuerpo} fill={TINTA.tinta}>{texto.slice(0, n)}</text>
    </g>
  );
};

/** Etiqueta de precio colgada (cartón con un hilo) */
export const Precio: React.FC<{ x: number; y: number; arriba: string; abajo: string; k: number; rojo?: boolean }> = ({ x, y, arriba, abajo, k, rojo }) => {
  if (k <= 0.002) return null;
  const w = Math.max(arriba.length * 0.6 * 44, abajo.length * 0.6 * 66) + 60;
  return (
    <g opacity={clamp(k * 2)} transform={`translate(${x} ${y}) rotate(${mix(-8, -3, clamp(k))})`}>
      <rect x={-w / 2} y={0} width={w} height={150} rx={10} fill={TINTA.luz} stroke={rojo ? ROJO : TINTA.tinta} strokeWidth={6} />
      <circle cx={-w / 2 + 26} cy={26} r={9} fill="none" stroke={TINTA.tinta} strokeWidth={4} />
      <text x={0} y={52} textAnchor="middle" fontFamily={fuente.maquina} fontSize={44} fill={TINTA.tinta}>{arriba}</text>
      <text x={0} y={124} textAnchor="middle" fontFamily={fuente.mono} fontWeight={600} fontSize={66} fill={rojo ? ROJO : TINTA.tinta}>{abajo}</text>
    </g>
  );
};

/* ───────────────────────── la lista de las cuatro cargas ───────────────────────── */

export const CARGAS = ['corregidor', 'reparto', 'tributo', 'mita'] as const;
export type EstadoLista = {
  /** 0 → 1: el nombre de cada renglón se escribe (en el orden de CARGAS) */
  nombre: [number, number, number, number];
  /** 0 → 1: el tachado rojo de cada renglón */
  tacha: [number, number, number, number];
  /** el golpe: 0 → 1, «corregidor» se borra y se escribe «intendente» en rojo, en el mismo lugar */
  relevo?: number;
  /** año en la esquina (1780 o 1784) */
  anio?: string;
  /** encabezado (la voz: «pedía quitar») */
  titulo?: number;
  /** subraya (0 → 1) los renglones que se señalan (la paradoja) */
  subraya?: [number, number, number, number];
};
/** La hoja. (x, y) = esquina superior izquierda; ancho 840 a escala 1; alto 760. */
export const Lista: React.FC<{ x: number; y: number; s?: number; e: EstadoLista }> = ({ x, y, s = 1, e }) => {
  const T = TINTA.tinta;
  const filaY = (i: number) => 200 + i * 135;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={10} y={14} width={840} height={760} fill={TINTA.sombra} opacity={0.35} />
      <rect x={0} y={0} width={840} height={760} fill={TINTA.luz} stroke={T} strokeWidth={6} />
      {e.titulo && e.titulo > 0.002 ? (
        <text x={60} y={110} fontFamily={fuente.maquina} fontSize={60} fill={T}>{'pedía quitar:'.slice(0, Math.ceil(13 * clamp(e.titulo)))}</text>
      ) : null}
      {e.anio ? <text x={780} y={110} textAnchor="end" fontFamily={fuente.mono} fontWeight={600} fontSize={56} fill={T}>{e.anio}</text> : null}
      {CARGAS.map((c, i) => {
        const y0 = filaY(i);
        const kN = clamp(e.nombre[i]);
        const esRelevo = i === 0 && (e.relevo ?? 0) > 0.002;
        const borra = esRelevo ? clamp((e.relevo ?? 0) / 0.45) : 0; // primero se borra la palabra vieja
        const escribe = esRelevo ? clamp(((e.relevo ?? 0) - 0.5) / 0.5) : 0; // después se escribe la nueva
        const palabra = esRelevo && borra >= 0.999 ? 'intendente' : c;
        const n = esRelevo ? (borra < 0.999 ? Math.ceil(c.length * (1 - borra)) : Math.ceil(10 * escribe)) : Math.ceil(c.length * kN);
        const sub = e.subraya ? clamp(e.subraya[i]) : 0;
        return (
          <g key={c}>
            <text x={60} y={y0 + 22} fontFamily={fuente.mono} fontWeight={600} fontSize={48} fill={T}>{i + 1}</text>
            <Fardo x={150} y={y0} s={0.9} />
            <line x1={230} y1={y0 + 40} x2={790} y2={y0 + 40} stroke={T} strokeWidth={2} opacity={0.5} />
            <text x={240} y={y0 + 26} fontFamily={fuente.mono} fontWeight={600} fontSize={72}
              fill={esRelevo && borra >= 0.999 ? ROJO : T}>{palabra.slice(0, n)}</text>
            {sub > 0.002 ? <line x1={236} y1={y0 + 46} x2={mix(236, 760, sub)} y2={y0 + 46} stroke={T} strokeWidth={9} strokeLinecap="round" /> : null}
            {e.tacha[i] > 0.002 ? (
              <line x1={210} y1={y0 + 4} x2={mix(210, 800, clamp(e.tacha[i]))} y2={y0 - 10} stroke={ROJO} strokeWidth={14} strokeLinecap="round" />
            ) : null}
          </g>
        );
      })}
    </g>
  );
};
