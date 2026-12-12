/**
 * Hojas de la prueba de estilo de los personajes de sh03 (personajes2): la hoja de tarjetas (como ref1), un cuadro real del
 * short a 540 × 960 y la comparación antes/después con las figuras de `../personajes/`. Se exportan a
 * `videos/shorts/ep1/sh03/v3/personajes2/`.
 */
import { AbsoluteFill } from 'remotion';
import { fuente } from '../../../../estilo/fuentes';
import { TINTA } from '../../../tinta/estilo';
import { FiguraSvg } from '../personajes/Personaje';
import { figuraDe, rigDe, type Opciones, type Tipo } from '../personajes/figuras';
import { entrePoses2, type Opciones2, type Tipo2 } from './figura';
import { FONDO2, Personaje2 } from './Personaje2';

/** Tarjeta: lienzo de diseño de 600 × 840 u (la figura con la base del cuello en `cuello`), dibujada a `w` px de ancho. */
const Tarjeta: React.FC<{
  id: string; x: number; y: number; w: number; fondo: string; tipo: Tipo2; pose: string; cuello?: [number, number]; o?: Opciones2; mira?: 1 | -1;
}> = ({ id, x, y, w, fondo, tipo, pose, cuello = [300, 470], o, mira = 1 }) => {
  const k = w / 600;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <defs><clipPath id={`${id}-clip`}><rect width={600} height={840} rx={8} /></clipPath></defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect width={600} height={840} fill={fondo} />
        <Personaje2 tipo={tipo} pose={pose} x={cuello[0]} y={cuello[1]} s={1.3} opciones={o} mira={mira} />
      </g>
    </g>
  );
};

const Rotulo: React.FC<{ x: number; y: number; w: number; a: string; b?: string }> = ({ x, y, w, a, b }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: fuente.libro, color: TINTA.tinta, lineHeight: 1.15 }}>
    <div style={{ fontSize: 26, fontWeight: 600 }}>{a}</div>
    {b ? <div style={{ fontSize: 21, color: TINTA.sombra }}>{b}</div> : null}
  </div>
);

type Celda = { tipo: Tipo2; pose: string; a: string; b: string; fondo: 'ocre' | 'papel'; cuello?: [number, number]; o?: Opciones2 };
const FILAS: Celda[][] = [
  [
    { tipo: 'comerciante', pose: 'quieto', a: 'comerciante · quieto', b: 'Lima, 1696', fondo: 'ocre', o: { bolsa: true } },
    { tipo: 'comerciante', pose: 'paga', a: 'paga', b: 'tiende la bolsa', fondo: 'ocre', cuello: [150, 470], o: { bolsa: true, brillo: true } },
    { tipo: 'comerciante', pose: 'paga', a: 'paga · sobre papel', b: 'la misma, sin acento', fondo: 'papel', cuello: [150, 470], o: { bolsa: true, brillo: true } },
  ],
  [
    { tipo: 'corregidor', pose: 'quieto', a: 'corregidor · quieto', b: 'vara de justicia', fondo: 'ocre', cuello: [330, 470] },
    { tipo: 'corregidor', pose: 'cobra', a: 'cobra', b: 'la palma tendida', fondo: 'ocre', cuello: [225, 470] },
    { tipo: 'corregidor', pose: 'cobra', a: 'cobra · sobre papel', b: 'la misma, sin acento', fondo: 'papel', cuello: [225, 470] },
  ],
  [
    { tipo: 'tributario', pose: 'quieto', a: 'tributario · quieto', b: 'unku, yacolla, chuspa', fondo: 'ocre', cuello: [300, 510] },
    { tipo: 'tributario', pose: 'entrega', a: 'entrega', b: 'las monedas en cuenco', fondo: 'ocre', o: { monedas: 4 } },
    { tipo: 'tributario', pose: 'noPuede', a: 'no puede pagar', b: 'las palmas vacías', fondo: 'ocre' },
  ],
];

const W = 320, X0 = 45, GAP = 30, Y0 = 190, PASO = 448 + 92;

const HojaTarjetas: React.FC = () => (
  <>
    <div style={{ position: 'absolute', left: 45, top: 44, right: 45 }}>
      <div style={{ fontFamily: fuente.libro, fontWeight: 600, fontSize: 50, color: TINTA.tinta }}>sh03 · prueba de estilo</div>
      <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 27, color: TINTA.sombra, marginTop: 4 }}>
        Plano: tinta y luz, un solo contorno, medio cuerpo, cara y manos · ocre del canal de fondo
      </div>
    </div>
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
      {FILAS.map((fila, r) => fila.map((c, i) => (
        <Tarjeta key={`${r}-${i}`} id={`t${r}${i}`} x={X0 + i * (W + GAP)} y={Y0 + r * PASO} w={W} fondo={FONDO2[c.fondo]} tipo={c.tipo} pose={c.pose} cuello={c.cuello} o={c.o} />
      )))}
    </svg>
    {FILAS.map((fila, r) => fila.map((c, i) => (
      <Rotulo key={`${r}-${i}`} x={X0 + i * (W + GAP)} y={Y0 + r * PASO + 456} w={W} a={c.a} b={c.b} />
    )))}
  </>
);

/** Un cuadro del short (540 × 960): el comerciante paga y el corregidor cobra, sobre el ocre del canal. */
export const CuadroSh03Estilo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: FONDO2.ocre }}>
    <svg width={540} height={960} viewBox="0 0 1080 1920">
      {/* el corregidor atrás, a la derecha, mira a la izquierda; el comerciante adelante, cortado por abajo */}
      <Personaje2 tipo="corregidor" pose="cobra" x={890} y={850} s={1.3} mira={-1} />
      <Personaje2 tipo="comerciante" pose="paga" x={200} y={1250} s={1.6} opciones={{ bolsa: true, brillo: true }} />
    </svg>
  </AbsoluteFill>
);

/** Antes (figuras de `../personajes/`, su hoja de poses) y después, lado a lado, al mismo alto de fila. */
const ANTES: { t: Tipo; pose: string; o?: Opciones }[] = [
  { t: 'comerciante', pose: 'paga', o: { bolsa: 'ofrece' } },
  { t: 'corregidor', pose: 'cobra', o: { libroAbierto: true } },
  { t: 'tributario', pose: 'noPuede', o: { palmas: true } },
];
const DESPUES: Celda[] = [
  { tipo: 'comerciante', pose: 'paga', a: '', b: '', fondo: 'ocre', cuello: [150, 470], o: { bolsa: true, brillo: true } },
  { tipo: 'corregidor', pose: 'cobra', a: '', b: '', fondo: 'ocre', cuello: [225, 470] },
  { tipo: 'tributario', pose: 'noPuede', a: '', b: '', fondo: 'ocre' },
];
const HojaComparacion: React.FC = () => (
  <>
    <div style={{ position: 'absolute', left: 45, top: 44, right: 45 }}>
      <div style={{ fontFamily: fuente.libro, fontWeight: 600, fontSize: 50, color: TINTA.tinta }}>sh03 · antes y después</div>
      <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 27, color: TINTA.sombra, marginTop: 4 }}>
        Izquierda: personajes (v3) · derecha: personajes2 (prueba) · las dos a 448 px de alto
      </div>
    </div>
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
      {ANTES.map((a, r) => (
        <g key={r}>
          <clipPath id={`antes${r}-clip`}><rect x={205} y={Y0 + r * PASO} width={320} height={448} rx={4} /></clipPath>
          <rect x={205} y={Y0 + r * PASO} width={320} height={448} fill={TINTA.papel} rx={4} />
          <g clipPath={`url(#antes${r}-clip)`}>
            <g transform={`translate(${320} ${Y0 + r * PASO + 425}) scale(2)`}>
              <FiguraSvg id={`antes${r}`} fig={figuraDe(a.t, rigDe(a.t, a.pose), a.o)} esc={2} />
            </g>
          </g>
        </g>
      ))}
      {DESPUES.map((c, r) => (
        <Tarjeta key={r} id={`d${r}`} x={555} y={Y0 + r * PASO} w={320} fondo={FONDO2[c.fondo]} tipo={c.tipo} pose={c.pose} cuello={c.cuello} o={c.o} />
      ))}
    </svg>
    {['comerciante · paga', 'corregidor · cobra', 'tributario · no puede pagar'].map((t, r) => (
      <Rotulo key={r} x={205} y={Y0 + r * PASO + 456} w={670} a={t} b="antes (v3, figura entera) · después (prueba, medio cuerpo)" />
    ))}
  </>
);

/** El rig entre dos poses: la misma figura con el esqueleto mezclado a 0 · 0,25 · 0,5 · 0,75 · 1 (lo que hará `tramo()`). */
const ENTRE: { tipo: Tipo2; a: string; b: string; o?: Opciones2; cuello: [number, number]; t: string }[] = [
  { tipo: 'comerciante', a: 'quieto', b: 'paga', o: { bolsa: true }, cuello: [230, 470], t: 'comerciante · quieto → paga' },
  { tipo: 'corregidor', a: 'quieto', b: 'cobra', cuello: [300, 470], t: 'corregidor · quieto → cobra' },
  { tipo: 'tributario', a: 'quieto', b: 'noPuede', cuello: [300, 470], t: 'tributario · quieto → no puede pagar' },
];
const HojaRig: React.FC = () => (
  <>
    <div style={{ position: 'absolute', left: 45, top: 44, right: 45 }}>
      <div style={{ fontFamily: fuente.libro, fontWeight: 600, fontSize: 50, color: TINTA.tinta }}>sh03 · el esqueleto entre poses</div>
      <div style={{ fontFamily: fuente.libro, fontStyle: 'italic', fontSize: 27, color: TINTA.sombra, marginTop: 4 }}>
        Se mezcla el rig, no el dibujo · k = 0 · 0,25 · 0,5 · 0,75 · 1
      </div>
    </div>
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
      {ENTRE.map((e, r) => [0, 0.25, 0.5, 0.75, 1].map((k, i) => (
        <g key={`${r}-${i}`} transform={`translate(${45 + i * 200} ${200 + r * 330}) scale(${180 / 600})`}>
          <defs><clipPath id={`rig${r}${i}`}><rect width={600} height={840} rx={8} /></clipPath></defs>
          <g clipPath={`url(#rig${r}${i})`}>
            <rect width={600} height={840} fill={FONDO2.ocre} />
            <Personaje2 tipo={e.tipo} pose={entrePoses2(e.tipo, e.a, e.b, k)} x={e.cuello[0]} y={e.cuello[1]} s={1.1} opciones={e.o} />
          </g>
        </g>
      )))}
    </svg>
    {ENTRE.map((e, r) => <Rotulo key={r} x={45} y={200 + r * 330 + 260} w={990} a={e.t} />)}
  </>
);

export const HojaEstilo2: React.FC<{ hoja: 'tarjetas' | 'comparacion' | 'rig' }> = ({ hoja }) => (
  <AbsoluteFill style={{ backgroundColor: TINTA.luz }}>
    {hoja === 'tarjetas' && <HojaTarjetas />}
    {hoja === 'comparacion' && <HojaComparacion />}
    {hoja === 'rig' && <HojaRig />}
  </AbsoluteFill>
);
