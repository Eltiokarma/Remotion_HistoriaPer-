/**
 * sh05 · las piezas dibujadas del animatic (fidelidad de miniatura: tinta plana, un contorno, sin sombras). Coordenadas del lienzo
 * de 1080 × 1920; cada pieza se dibuja alrededor de su origen (0, 0) y se coloca con `<g transform>`.
 *
 * Las personas son las del elenco de sh03 (`sh03v3/personajes2`): negro quien manda o cobra, claro quien paga. El rey no se dibuja
 * nunca: es la corona (`corona2`). Ulloa es una silueta sin cara (regla de rigor: nada de caras inventadas de personas reales).
 */
import type React from 'react';
import { azar } from '../../../direction/azar';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { claveTipo, medidaRotulo, ROT } from '../sh03v3/personajes2/Rotulo2';

export const T = TINTA;
export const PLATA = '#C9CCC8';
export const LINEA = 6;

/* ───────────────────────── objetos del proceso ───────────────────────── */

/** La piña: cono de plata esponjosa (DLE: «masa esponjosa de plata, de forma cónica»). Origen: centro de la base. Alto ≈ 1,1 × ancho. */
export const Pina: React.FC<{ s?: number; semilla?: number }> = ({ s = 1, semilla = 5 }) => {
  const r = azar(semilla).n;
  const poros = Array.from({ length: 22 }, () => {
    const y = -20 - r() * 190;
    const media = 110 * (1 + y / 230);
    return { x: (r() * 2 - 1) * media * 0.8, y, rr: 4 + r() * 7 };
  });
  return (
    <g transform={`scale(${s})`}>
      <path d="M -120 0 Q -95 -110 -18 -222 Q 0 -238 18 -222 Q 95 -110 120 0 Q 0 22 -120 0 Z" fill={PLATA} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
      {poros.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.rr} fill={T.medio} stroke={T.tinta} strokeWidth={2} />)}
      <path d="M -70 -30 Q -40 -120 -12 -190" fill="none" stroke={T.luz} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    </g>
  );
};

/** La pella: la pasta de plata y mercurio, todavía húmeda (DLE *pella*). Origen: centro de la base. */
export const Pella: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 0 Q -170 -90 -80 -130 Q 0 -170 90 -130 Q 170 -90 150 0 Q 0 24 -150 0 Z" fill={PLATA} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    <path d="M -90 -60 Q -40 -110 30 -112" fill="none" stroke={T.luz} strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={60} cy={-50} rx={18} ry={10} fill={T.luz} />
  </g>
);

/** La barra fundida, vista de tres cuartos. Origen: centro. `sello` 0–1: el sello real ya puesto (crece al tocar). */
export const Barra: React.FC<{ s?: number; sello?: number }> = ({ s = 1, sello = 0 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -230 40 L -190 -40 L 230 -40 L 270 40 Z" fill={T.luz} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    <path d="M -230 40 L 270 40 L 250 100 L -210 100 Z" fill={PLATA} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    {sello > 0 ? <SelloReal x={20} y={0} k={sello} /> : null}
  </g>
);

/** El sello real estampado: anillo de tinta con una coronita (la marca, no su dibujo exacto: [VERIFICAR] forma de las marcas). */
export const SelloReal: React.FC<{ x: number; y: number; k?: number; r?: number }> = ({ x, y, k = 1, r = 34 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <ellipse rx={r * 1.25} ry={r} fill="none" stroke={T.tinta} strokeWidth={6} />
    <path d={`M ${-r * 0.6} ${r * 0.3} L ${-r * 0.7} ${-r * 0.35} L ${-r * 0.3} ${-r * 0.05} L 0 ${-r * 0.5} L ${r * 0.3} ${-r * 0.05} L ${r * 0.7} ${-r * 0.35} L ${r * 0.6} ${r * 0.3} Z`} fill={T.tinta} />
  </g>
);

/** El lugar vacío del sello: anillo rojo discontinuo (rojo de corrector: señala lo que falta). */
export const SelloVacio: React.FC<{ x: number; y: number; r?: number; k?: number }> = ({ x, y, r = 60, k = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <ellipse rx={r * 1.2} ry={r} fill="none" stroke={T.rojo} strokeWidth={8} strokeDasharray="20 14" />
  </g>
);

/** Montón de mineral molido. Origen: centro de la base. */
export const Mineral: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const r = azar(11).n;
  return (
    <g transform={`scale(${s})`}>
      <path d="M -220 0 Q -150 -120 -20 -150 Q 120 -140 220 0 Z" fill={T.medio} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
      {Array.from({ length: 40 }, (_, i) => {
        const x = (r() * 2 - 1) * 170;
        const y = -10 - r() * 100 * (1 - Math.abs(x) / 230);
        return <circle key={i} cx={x} cy={y} r={2 + r() * 3} fill={T.tinta} />;
      })}
    </g>
  );
};

/** Gota de mercurio (metal líquido: plata con brillo). Origen: centro. */
export const Gota: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -60 Q 40 -10 40 20 A 40 40 0 0 1 -40 20 Q -40 -10 0 -60 Z" fill={PLATA} stroke={T.tinta} strokeWidth={LINEA} />
    <ellipse cx={-14} cy={10} rx={8} ry={14} fill={T.luz} />
  </g>
);

/** El paño con la pasta, torcido por las dos puntas. `torsion` 0–1; gotas de mercurio que caen. Origen: centro. */
export const Pano: React.FC<{ torsion: number; t: number }> = ({ torsion, t }) => {
  const a = 60 * torsion;
  return (
    <g>
      <path d={`M -300 ${-20 - a * 0.3} Q -150 -60 0 -70 Q 150 -60 300 ${-20 - a * 0.3} L 300 ${20 + a * 0.3} Q 150 70 0 80 Q -150 70 -300 ${20 + a * 0.3} Z`}
        fill={T.luz} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
      {[-200, -100, 0, 100, 200].map((x, i) => (
        <path key={i} d={`M ${x - 30} ${-50 + i * 4} Q ${x} 0 ${x + 30} ${50 - i * 4}`} fill="none" stroke={T.tinta} strokeWidth={3} opacity={0.3 + 0.7 * torsion} />
      ))}
      {torsion > 0.2
        ? [-80, 30, 120].map((x, i) => {
          const ciclo = ((t * 1.4 + i * 0.37) % 1);
          return <g key={i} transform={`translate(${x} ${90 + ciclo * 260})`} opacity={1 - ciclo}><Gota s={0.35} /></g>;
        })
        : null}
    </g>
  );
};

/** El fuego bajo la campana de barro (Bakewell p. 116: el horno con campana). Origen: centro de la base. */
export const Horno: React.FC<{ t: number; fuego: number }> = ({ t, fuego }) => (
  <g>
    <path d="M -260 0 L -230 -120 L 230 -120 L 260 0 Z" fill={T.sombra} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    {fuego > 0
      ? [-120, -40, 40, 120].map((x, i) => {
        const h = (60 + 30 * Math.sin(t * 9 + i * 2)) * fuego;
        return <path key={i} d={`M ${x - 30} -120 Q ${x - 10} ${-120 - h} ${x} ${-120 - h * 1.4} Q ${x + 10} ${-120 - h} ${x + 30} -120 Z`} fill={T.rojo} opacity={0.75} stroke={T.tinta} strokeWidth={3} />;
      })
      : null}
  </g>
);

/** Vapor que sube y se va. `k` 0–1. Origen: base. */
export const Vapor: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g opacity={Math.sin(Math.PI * Math.min(k, 1))}>
    {[-90, 0, 90].map((x, i) => (
      <path key={i} d={`M ${x} 0 q 30 -60 0 -120 q -30 -60 0 -120 q 30 -60 0 -120`} fill="none" stroke={T.medio} strokeWidth={10} strokeLinecap="round"
        transform={`translate(${12 * Math.sin(t * 3 + i)} ${-k * 220})`} />
    ))}
  </g>
);

/** Saco de mercurio con su rótulo. Origen: centro de la base. */
export const SacoMercurio: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -90 0 Q -120 -100 -50 -170 L -30 -200 L 30 -200 L 50 -170 Q 120 -100 90 0 Z" fill={T.medio} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    <path d="M -40 -190 L 40 -190" stroke={T.tinta} strokeWidth={10} />
    <g transform="translate(0 -80)"><Gota s={0.7} /></g>
  </g>
);

/** Cofre de tres llaves (C p. 302: los fondos de la caja, «en una caja de tres llaves»). Origen: centro de la base. */
export const Cofre: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -200 0 L -200 -200 Q 0 -260 200 -200 L 200 0 Z" fill={T.sombra} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    <path d="M -200 -200 Q 0 -150 200 -200" fill="none" stroke={T.tinta} strokeWidth={LINEA} />
    {[-110, 0, 110].map((x) => (
      <g key={x} transform={`translate(${x} -90)`}>
        <circle r={22} fill={T.luz} stroke={T.tinta} strokeWidth={4} />
        <path d="M 0 -6 L 0 12" stroke={T.tinta} strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** Fardo de mercancía amarrado. Origen: centro. */
export const Fardo: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-60} width={160} height={120} rx={14} fill={T.luz} stroke={T.tinta} strokeWidth={LINEA} />
    <path d="M -80 0 L 80 0 M 0 -60 L 0 60" stroke={T.tinta} strokeWidth={5} />
  </g>
);

/** Barco de vela visto de costado, sin bandera (no hay fuente para dibujar una). Origen: línea de agua, al centro. */
export const Barco: React.FC<{ s?: number; mira?: 1 | -1 }> = ({ s = 1, mira = 1 }) => (
  <g transform={`scale(${s * mira} ${s})`}>
    <path d="M -200 -20 L 200 -20 L 160 40 L -170 40 Z" fill={T.tinta} stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    <path d="M -20 -20 L -20 -300 M 90 -20 L 90 -240" stroke={T.tinta} strokeWidth={8} />
    <path d="M -20 -280 Q -120 -200 -20 -60 Z" fill={T.luz} stroke={T.tinta} strokeWidth={5} />
    <path d="M 90 -220 Q 0 -150 90 -60 Z" fill={T.luz} stroke={T.tinta} strokeWidth={5} />
  </g>
);

/** Bolsa de pesos (pago, compra o soborno). Origen: centro de la base. */
export const Bolsa: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -70 0 Q -100 -80 -40 -130 L -24 -150 L 24 -150 L 40 -130 Q 100 -80 70 0 Z" fill="#8E6A46" stroke={T.tinta} strokeWidth={LINEA} strokeLinejoin="round" />
    <path d="M -34 -140 L 34 -140" stroke={T.tinta} strokeWidth={8} />
    <text x={0} y={-48} textAnchor="middle" fontSize={56} fontFamily={fuente.titulo} fill={T.luz}>$</text>
  </g>
);

/** Carta plegada con lacre. Origen: centro. */
export const Carta: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-170} y={-110} width={340} height={220} fill={T.luz} stroke={T.tinta} strokeWidth={LINEA} />
    <path d="M -170 -110 L 0 20 L 170 -110" fill="none" stroke={T.tinta} strokeWidth={4} />
    <circle cx={0} cy={20} r={26} fill={T.rojo} stroke={T.tinta} strokeWidth={4} />
  </g>
);

/** Mano que se cierra (el golpe): `cierra` 0 abierta → 1 puño. En tinta: la mano del que cobra. Origen: el centro de la palma. */
export const Mano: React.FC<{ cierra: number; s?: number }> = ({ cierra, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -120 60 L -120 260 L 120 260 L 120 60 Z" fill={T.tinta} />
    <rect x={-130} y={-80} width={260} height={170} rx={60} fill={T.tinta} />
    {[-90, -30, 30, 90].map((x, i) => (
      <g key={i} transform={`translate(${x} -60) rotate(${cierra * (165 - i * 4)})`}>
        <rect x={-26} y={-(150 - Math.abs(x) * 0.5)} width={52} height={150 - Math.abs(x) * 0.5} rx={26} fill={T.tinta} stroke={T.papel} strokeWidth={3} />
      </g>
    ))}
    <g transform={`translate(-120 20) rotate(${-50 + cierra * 110})`}>
      <rect x={-26} y={-120} width={52} height={120} rx={26} fill={T.tinta} stroke={T.papel} strokeWidth={3} />
    </g>
  </g>
);

/* ───────────────────────── texto ───────────────────────── */

/**
 * Ficha a máquina (gramática de la serie): tira de papel con borde de tinta y cuadrito rojo. `x, y` = esquina superior izquierda.
 * Dos líneas como máximo; el tiempo de lectura lo comprueba `planos.md` (17 caracteres/s).
 */
export const Ficha: React.FC<{ x: number; y: number; texto: string; linea2?: string; op?: number; invertida?: boolean; grande?: boolean }> = ({
  x, y, texto, linea2, op = 1, invertida = false, grande = false,
}) => {
  const g = grande ? 1.35 : 1;
  const { w, h } = medidaRotulo(texto, linea2);
  const W = w * g;
  const H = h * g;
  const fondo = invertida ? T.tinta : T.luz;
  const letra = invertida ? T.papel : T.tinta;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <rect width={W} height={H} fill={fondo} stroke={T.tinta} strokeWidth={4} />
      {!invertida ? <rect x={W - 26} y={10} width={14} height={14} fill={T.rojo} /> : null}
      <text x={ROT.padX * g} y={ROT.padY * g + ROT.grande * 0.8 * g} fontSize={ROT.grande * g} fill={letra} {...claveTipo(true)}>{texto}</text>
      {linea2 ? (
        <text x={ROT.padX * g} y={ROT.padY * g + (ROT.grande * 0.82 + 10 + ROT.chico * 0.8) * g} fontSize={ROT.chico * g} fill={letra}
          fontFamily={fuente.maquina}>{linea2}</text>
      ) : null}
    </g>
  );
};

/** Una cita textual con su fuente (regla 7 y `historia/CLAUDE.md` §1.1·2: entre comillas, copiada de la página). */
export const Cita: React.FC<{ x: number; y: number; ancho: number; lineas: string[]; fuenteTxt: string; op?: number; subraya?: number }> = ({
  x, y, ancho, lineas, fuenteTxt, op = 1, subraya = 0,
}) => {
  const alto = 70 + lineas.length * 66 + 70;
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <rect width={ancho} height={alto} fill={T.luz} stroke={T.tinta} strokeWidth={4} />
      {lineas.map((l, i) => (
        <text key={i} x={40} y={100 + i * 66} fontSize={50} fontFamily={fuente.libro} fontStyle="italic" fill={T.tinta}>{l}</text>
      ))}
      {subraya > 0 ? <path d={`M 40 ${114} L ${40 + 300 * subraya} ${114}`} stroke={T.rojo} strokeWidth={7} strokeLinecap="round" /> : null}
      <text x={40} y={alto - 34} fontSize={36} fontFamily={fuente.maquina} fill={T.sombra}>{fuenteTxt}</text>
    </g>
  );
};
