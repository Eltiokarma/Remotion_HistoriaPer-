/**
 * Pintura de los personajes y objetos de sh03 v3 con el estilo de la hoja S (`tinta/estilo.ts`, `videos/shorts/ep1/S/`):
 *  - contorno exterior de 6 hacia la luz y 10 hacia la sombra (un trazo de 12 debajo de todas las masas y otro corrido hacia
 *    abajo a la derecha: la mitad de afuera es la silueta, como el `paint-order` del skill);
 *  - aristas de 4 en el borde de cada masa (las articulaciones se leen por superposición) y achurado de 2,5;
 *  - tres valores con AGUADA por volumen: la misma forma corrida hacia la luz, desenfocada, deja la sombra propia del lado
 *    contrario (la sombra sigue la forma, no es una elipse suelta);
 *  - sombra de contacto y pluma (`FiltroTinta` 2,2) sobre el grupo.
 * Los grosores van en px de PANTALLA: se dividen por `esc`. Todo es función del cuadro por props: sin hooks, así sirve igual
 * en Remotion (con `tramo()`) y para exportar los SVG de la hoja.
 */
import { clamp } from '../../../../direction/anim';
import { GROSOR, LUZ, TINTA } from '../../../tinta/estilo';
import { DefsPluma, SombraContacto } from '../../../tinta/Pluma';
import { aD } from './geometria';
import { figuraDe, mezclaRig, rigDe, espejar, type Figura, type Opciones, type Rig, type Tipo, type Valor } from './figuras';
import { corona, libroCuentas, padron, sitial } from './objetos';

/** Hex de cada valor (hoja S + lavados del plan §3). */
export const HEX: Record<Valor, string> = {
  papel: TINTA.papel, luz: TINTA.luz, medio: TINTA.medio, sombra: TINTA.sombra, tinta: TINTA.tinta,
  lavado1: '#D6CAB7', lavado2: '#CEBEA9', lavado3: '#C3B099',
};
/** Con qué valor se oscurece la cara en sombra de cada valor, y cuánto. */
const OSCURO: Record<Valor, [Valor, number] | null> = {
  papel: ['medio', 0.5], luz: ['medio', 0.62], lavado1: ['medio', 0.6], lavado2: ['medio', 0.7], lavado3: ['sombra', 0.42],
  medio: ['sombra', 0.6], sombra: ['tinta', 0.5], tinta: null,
};

/** Ventana del trazo i de n (con solape), como `Dibujo.tsx`. */
const ventana = (kT: number, i: number, n: number): number => {
  if (n <= 1) return clamp(kT);
  const w = Math.min(1, 2.5 / n);
  return clamp((kT - (i / (n - 1)) * (1 - w)) / w);
};

export type PropsFigura = {
  id: string;
  fig: Figura;
  /** 0–1: se dibuja (trazo de pluma y aguada que baja), como `Dibujo` */
  k?: number;
  /** px de pantalla por unidad de la figura (cámara × escala), para los grosores */
  esc?: number;
  /** 0–1: pasa a contorno discontinuo y se aclara (la muerte de Cañete, plan §2.12: no se borra, no cae) */
  apagado?: number;
  /** prueba de silueta: todo en tinta, sin líneas */
  silueta?: boolean;
  /** sin sombra de contacto (lo que cuelga o vuela: la corona) */
  sinContacto?: boolean;
  pluma?: boolean;
};

export const FiguraSvg: React.FC<PropsFigura> = ({ id, fig, k = 1, esc = 1, apagado = 0, silueta = false, sinContacto = false, pluma = true }) => {
  if (k <= 0.002) return null;
  const kT = clamp(k / 0.8), kF = clamp((k - 0.25) / 0.75);
  const lleno = kF >= 0.999;
  const [x0, y0, x1, y1] = fig.caja;
  const px = (n: number) => n / esc;
  const luz = LUZ.dir;
  const n = fig.capas.length;
  const dash = (kk: number) => (kk < 0.999 ? { pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - kk } : {});
  const ds = fig.capas.map((c) => c.formas.map((f) => aD(f)).join(''));
  const conLinea = fig.capas.map((c) => c.silueta !== false);
  const off = [px(2.4), px(3.2)];
  return (
    <g>
      <defs>
        <DefsPluma id={id} />
        <filter id={`${id}-agua`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={px(2.2)} /></filter>
        <pattern id={`${id}-ach`} width={px(7)} height={px(7)} patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <line x1={0} y1={px(3.5)} x2={px(7)} y2={px(3.5)} stroke={TINTA.tinta} strokeWidth={px(GROSOR.achurado)} opacity={0.55} />
        </pattern>
        {fig.capas.map((c, i) => (c.volumen > 0 || c.achurado ? (
          <clipPath key={i} id={`${id}-c${i}`}><path d={ds[i]} /></clipPath>
        ) : null))}
        {fig.capas.map((c, i) => (c.achurado ? (
          <mask key={i} id={`${id}-m${i}`} maskUnits="userSpaceOnUse" x={x0 - 40} y={y0 - 40} width={x1 - x0 + 80} height={y1 - y0 + 80}>
            <path d={ds[i]} fill="#fff" />
            <path d={ds[i]} fill="#000" transform={`translate(${luz[0] * c.volumen * 2.2} ${luz[1] * c.volumen * 2.2})`} filter={`url(#${id}-agua)`} />
          </mask>
        ) : null))}
        {!lleno ? (
          <clipPath id={`${id}-aguada`}><rect x={x0 - 40} y={y0 - 40} width={x1 - x0 + 80} height={(y1 - y0 + 80) * kF} /></clipPath>
        ) : null}
      </defs>
      {!sinContacto && fig.apoyo && !silueta ? (
        <g opacity={kF * (1 - 0.7 * apagado)}><SombraContacto id={id} x0={fig.apoyo[0]} x1={fig.apoyo[1]} y={0} /></g>
      ) : null}
      <g filter={pluma && !silueta ? `url(#${id}-pluma)` : undefined}>
        {/* silueta: el trazo grueso debajo de todas las masas; su mitad exterior es el contorno 6/10 */}
        <g opacity={1 - apagado} fill="none" stroke={TINTA.tinta} strokeLinejoin="round" strokeLinecap="round">
          {ds.map((d, i) => (conLinea[i] ? <path key={i} d={d} strokeWidth={px(GROSOR.siluetaLuz * 2)} {...dash(ventana(kT, i, n))} /> : null))}
          <g transform={`translate(${off[0]} ${off[1]})`}>
            {ds.map((d, i) => (conLinea[i] ? <path key={i} d={d} strokeWidth={px(GROSOR.siluetaLuz * 2)} {...dash(ventana(kT, i, n))} /> : null))}
          </g>
        </g>
        {/* apagado: el contorno exterior pasa a discontinuo (no se borra); va debajo, y las masas tapan su mitad de adentro */}
        {apagado > 0.002 ? (
          <g opacity={apagado} fill="none" stroke={TINTA.tinta} strokeWidth={px(GROSOR.siluetaLuz * 2)} strokeDasharray={`${px(10)} ${px(8)}`}>
            {ds.map((d, i) => (conLinea[i] ? <path key={i} d={d} /> : null))}
          </g>
        ) : null}
        {fig.capas.map((c, i) => {
          const kTi = ventana(kT, i, n);
          const base = silueta ? TINTA.tinta : HEX[c.valor];
          const osc = OSCURO[c.valor];
          return (
            <g key={i}>
              <g clipPath={lleno ? undefined : `url(#${id}-aguada)`} opacity={kF > 0.002 ? 1 : 0}>
                {/* apagado: debajo, papel opaco (tapa la mitad de adentro del contorno discontinuo) */}
                {apagado > 0.002 ? <path d={ds[i]} fill={TINTA.papel} /> : null}
                <g opacity={1 - 0.78 * apagado}>
                <path d={ds[i]} fill={base} />
                {!silueta && c.volumen > 0 && osc ? (
                  <g clipPath={`url(#${id}-c${i})`}>
                    <path d={ds[i]} fill={HEX[osc[0]]} opacity={osc[1]} />
                    <path d={ds[i]} fill={base} filter={`url(#${id}-agua)`} transform={`translate(${luz[0] * c.volumen} ${luz[1] * c.volumen})`} />
                  </g>
                ) : null}
                {!silueta && c.achurado ? (
                  <g clipPath={`url(#${id}-c${i})`}>
                    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}-ach)`} mask={`url(#${id}-m${i})`} />
                  </g>
                ) : null}
                </g>
              </g>
              {!silueta ? (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - 0.75 * apagado}>
                  <path d={ds[i]} stroke={TINTA.tinta} strokeWidth={px(GROSOR.arista)} {...dash(kTi)} />
                  {(c.lineas ?? []).map((l, j) => (
                    <path key={j} d={aD(l.segs, !!l.cerrado)} stroke={HEX[l.valor ?? 'tinta']}
                      strokeWidth={px(l.ancho === 'arista' ? GROSOR.arista : GROSOR.achurado)} {...dash(kTi)} />
                  ))}
                </g>
              ) : null}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ───────────────────────── componentes para el constructor ───────────────────────── */

type Colocar = {
  id: string;
  /** dónde van los pies (o la base del objeto), en las coordenadas del padre */
  x: number; y: number;
  /** escala de la figura en el padre (adulto = 196 u de alto × escala) */
  escala?: number;
  /** px de pantalla por unidad del PADRE (cámara); los grosores se dividen por escPadre × escala */
  escPadre?: number;
  /** −1 la refleja (mira hacia −x); la luz no se refleja */
  mira?: 1 | -1;
  k?: number; apagado?: number; silueta?: boolean; pluma?: boolean;
};

const Colocado: React.FC<Colocar & { fig: Figura; sinContacto?: boolean }> = ({ id, fig, x, y, escala = 1, escPadre = 1, mira = 1, sinContacto, ...r }) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <FiguraSvg id={id} fig={mira < 0 ? espejar(fig) : fig} esc={escPadre * escala} sinContacto={sinContacto} {...r} />
  </g>
);

/**
 * Un personaje con su pose. `pose` es un nombre de `POSES[tipo]` o un `Rig`; para animar entre dos poses:
 * `pose={mezclaRig(rigDe('corregidor', 'quieto'), rigDe('corregidor', 'golpea'), tramo(t, desde, dura, 'tenso'))}`.
 */
export const Personaje: React.FC<Colocar & { tipo: Tipo; pose?: string | Rig; opciones?: Opciones }> = ({ tipo, pose = 'quieto', opciones, ...c }) => {
  const rig = typeof pose === 'string' ? rigDe(tipo, pose) : pose;
  return <Colocado {...c} fig={figuraDe(tipo, rig, opciones)} />;
};

/** Mezcla de dos poses con nombre (atajo para `tramo()`). */
export const entrePoses = (tipo: Tipo, a: string, b: string, kk: number): Rig => mezclaRig(rigDe(tipo, a), rigDe(tipo, b), clamp(kk));

export const Sitial: React.FC<Colocar & { encendido?: boolean }> = ({ encendido, ...c }) => <Colocado {...c} fig={sitial(encendido)} />;
export const Corona: React.FC<Colocar & { encendida?: boolean; simple?: boolean }> = ({ encendida = true, simple, ...c }) =>
  <Colocado {...c} fig={corona(encendida, simple)} sinContacto />;
export const LibroCuentas: React.FC<Colocar & { abierto?: boolean; filas?: [number, number] }> = ({ abierto, filas, ...c }) =>
  <Colocado {...c} fig={libroCuentas(abierto, filas)} />;
export const Padron: React.FC<Colocar & { largo?: number; avance?: number }> = ({ largo, avance, ...c }) =>
  <Colocado {...c} fig={padron(largo, avance)} />;

/** Vista de auditoría: contornos finos, puntos (cuadrado = esquina, círculo = liso), manijas y el esqueleto. */
export const EsqueletoSvg: React.FC<{ fig: Figura; esc?: number }> = ({ fig, esc = 1 }) => {
  const px = (n: number) => n / esc;
  const segs = fig.capas.flatMap((c) => c.formas.flat());
  return (
    <g>
      {fig.capas.map((c, i) => <path key={i} d={c.formas.map((f) => aD(f)).join('')} fill="none" stroke={TINTA.medio} strokeWidth={px(1.2)} />)}
      {segs.map(([a, b, cc, d], i) => (
        <g key={i}>
          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={TINTA.rojo} strokeWidth={px(0.7)} />
          <line x1={d[0]} y1={d[1]} x2={cc[0]} y2={cc[1]} stroke={TINTA.rojo} strokeWidth={px(0.7)} />
          <circle cx={a[0]} cy={a[1]} r={px(1.6)} fill={TINTA.tinta} />
        </g>
      ))}
      {fig.huesos.map((h, i) => (
        <g key={i}>
          <polyline points={h.map((p) => p.join(',')).join(' ')} fill="none" stroke="#3E5C9E" strokeWidth={px(2.2)} />
          {h.map((p, j) => <circle key={j} cx={p[0]} cy={p[1]} r={px(3)} fill="#3E5C9E" />)}
        </g>
      ))}
    </g>
  );
};

