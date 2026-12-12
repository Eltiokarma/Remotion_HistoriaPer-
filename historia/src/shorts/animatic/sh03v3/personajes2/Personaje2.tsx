/**
 * Pintura de la prueba de estilo (personajes2): ilustración plana. Cada pieza lleva UN valor (tinta o luz) y un contorno de
 * un solo grosor (`LINEA`), con extremos y uniones redondos, del mismo color tinta en todo. Truco de la unión: debajo, el
 * contorno de la pieza al doble de grosor; encima, su relleno. Queda la mitad exterior del trazo y las formas de una misma
 * pieza se funden (el brazo y el antebrazo, la palma). Las piezas posteriores tapan a las anteriores con su propio contorno:
 * así se leen los dedos, la manga sobre el cuerpo, el ala sobre la copa. Sin achurado, sin aguada, sin filtros.
 */
import { aD } from '../personajes/geometria';
import { TINTA } from '../../../tinta/estilo';
import { espejar2, figura2, LINEA, rigDe2, type Figura2, type Opciones2, type Rig, type Tipo2, type Valor } from './figura';

export const COLOR2: Record<Valor, string> = { tinta: TINTA.tinta, luz: TINTA.luz };

/** Fondos de tarjeta: papel de la serie y el ocre del canal (paleta de los episodios, `escenas.json`). */
export const FONDO2 = { papel: TINTA.papel, ocre: '#C2A878' } as const;

export const FiguraPlana: React.FC<{ fig: Figura2; silueta?: boolean }> = ({ fig, silueta }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {fig.piezas.map((p, i) => {
      const d = p.formas.map((f) => aD(f)).join('');
      return (
        <g key={i}>
          {d && !p.sinContorno ? <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={LINEA * 2} /> : null}
          {d ? <path d={d} fill={silueta ? TINTA.tinta : COLOR2[p.valor]} /> : null}
          {!silueta ? (p.lineas ?? []).map((l, j) => (l.lleno
            ? <path key={j} d={aD(l.segs, true)} fill={COLOR2[l.lleno]} />
            : <path key={j} d={aD(l.segs, !!l.cerrado)} fill="none" stroke={COLOR2[l.color ?? 'tinta']} strokeWidth={LINEA * (l.ancho ?? 1)} />)) : null}
        </g>
      );
    })}
  </g>
);

/** Un personaje colocado: la base del cuello en (x, y), escala `s`; `mira={-1}` lo refleja. */
export const Personaje2: React.FC<{ tipo: Tipo2; pose?: string | Rig; x: number; y: number; s?: number; mira?: 1 | -1; opciones?: Opciones2; silueta?: boolean }> = ({
  tipo, pose = 'quieto', x, y, s = 1, mira = 1, opciones, silueta,
}) => {
  const rig = typeof pose === 'string' ? rigDe2(tipo, pose) : pose;
  const f = figura2(tipo, rig, opciones);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <FiguraPlana fig={mira < 0 ? espejar2(f) : f} silueta={silueta} />
    </g>
  );
};
