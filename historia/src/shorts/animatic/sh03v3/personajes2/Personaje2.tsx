/**
 * Pintura del estilo aprobado (personajes2): ilustración plana. Cada pieza lleva UN valor (tinta, luz u ocre de acento) y un
 * contorno de un solo grosor (`LINEA`), con extremos y uniones redondos, del mismo color tinta en todo. Truco de la unión:
 * debajo, el contorno de la pieza al doble de grosor; encima, su relleno. Queda la mitad exterior del trazo y las formas de una
 * misma pieza se funden. Las piezas posteriores tapan a las anteriores con su propio contorno. Sin achurado, sin filtros.
 *
 * `apagado` (Cañete al final, plan H12): solo la silueta exterior en trazo discontinuo, sin relleno de valor (el interior toma
 * el color del fondo). `opacidad` de las piezas: el cruce de manos al mezclar poses.
 */
import { aD } from '../personajes/geometria';
import { TINTA } from '../../../tinta/estilo';
import { espejar2, LINEA, type Figura2, type Pieza, type Rig, type Valor } from './figura';
import { figura2, rigDe2, type Opciones2, type Tipo2 } from './elenco';

/** Fondos: el OCRE DEL CANAL (paleta de los episodios, `escenas.json`) y el papel de la serie. */
export const FONDO2 = { papel: TINTA.papel, ocre: '#C2A878' } as const;
/** El ocre de acento de la figura es el mismo del fondo (el ribete del chullo): lo separa el contorno. */
export const COLOR2: Record<Valor, string> = { tinta: TINTA.tinta, luz: TINTA.luz, ocre: FONDO2.ocre };

const PiezaSvg: React.FC<{ p: Pieza; silueta?: boolean }> = ({ p, silueta }) => {
  const d = p.formas.map((f) => aD(f)).join('');
  const g = p.grosor ?? 1;
  return (
    <g>
      {d && p.halo && !silueta ? <path d={d} fill="none" stroke={TINTA.luz} strokeWidth={LINEA * 3.4 * g} /> : null}
      {d && !p.sinContorno ? <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={LINEA * 2 * g} /> : null}
      {d ? <path d={d} fill={silueta ? TINTA.tinta : COLOR2[p.valor]} /> : null}
      {!silueta ? (p.lineas ?? []).map((l, j) => (l.lleno
        ? <path key={j} d={aD(l.segs, true)} fill={COLOR2[l.lleno]} />
        : <path key={j} d={aD(l.segs, !!l.cerrado)} fill="none" stroke={COLOR2[l.color ?? 'tinta']} strokeWidth={LINEA * (l.ancho ?? 1)} />)) : null}
    </g>
  );
};

export const FiguraPlana: React.FC<{ fig: Figura2; silueta?: boolean; apagado?: boolean; fondo?: string }> = ({ fig, silueta, apagado, fondo = FONDO2.ocre }) => {
  if (apagado) {
    // la silueta exterior discontinua: todos los contornos dobles punteados y encima todos los rellenos del color del fondo
    const ds = fig.piezas.map((p) => p.formas.map((f) => aD(f)).join('')).filter(Boolean);
    return (
      <g strokeLinecap="round" strokeLinejoin="round">
        {ds.map((d, i) => <path key={`c${i}`} d={d} fill="none" stroke={TINTA.tinta} strokeWidth={LINEA * 2} strokeDasharray="7 11" />)}
        {ds.map((d, i) => <path key={`f${i}`} d={d} fill={fondo} />)}
      </g>
    );
  }
  // agrupa las piezas consecutivas con la misma opacidad (el cruce de manos se ve como dos manos enteras, no como piezas)
  const grupos: { op: number; ps: Pieza[] }[] = [];
  for (const p of fig.piezas) {
    const op = p.opacidad ?? 1;
    const ult = grupos[grupos.length - 1];
    if (ult && ult.op === op) ult.ps.push(p); else grupos.push({ op, ps: [p] });
  }
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {grupos.map((gr, i) => (
        <g key={i} opacity={gr.op < 1 ? gr.op : undefined}>
          {gr.ps.map((p, j) => <PiezaSvg key={j} p={p} silueta={silueta} />)}
        </g>
      ))}
    </g>
  );
};

/** Un personaje colocado: la base del cuello en (x, y), escala `s`; `mira={-1}` lo refleja. */
export const Personaje2: React.FC<{
  tipo: Tipo2; pose?: string | Rig; x: number; y: number; s?: number; mira?: 1 | -1; opciones?: Opciones2; silueta?: boolean; apagado?: boolean; fondo?: string;
}> = ({ tipo, pose = 'quieto', x, y, s = 1, mira = 1, opciones, silueta, apagado, fondo }) => {
  const rig = typeof pose === 'string' ? rigDe2(tipo, pose) : pose;
  const f = figura2(tipo, rig, opciones);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <FiguraPlana fig={mira < 0 ? espejar2(f) : f} silueta={silueta} apagado={apagado} fondo={fondo} />
    </g>
  );
};

/** Una figura ya armada (objetos de `objetos2.ts`) colocada en (x, y) con escala `s`. */
export const Colocada: React.FC<{ fig: Figura2; x: number; y: number; s?: number; mira?: 1 | -1; apagado?: boolean; fondo?: string }> = ({ fig, x, y, s = 1, mira = 1, apagado, fondo }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <FiguraPlana fig={mira < 0 ? espejar2(fig) : fig} apagado={apagado} fondo={fondo} />
  </g>
);
