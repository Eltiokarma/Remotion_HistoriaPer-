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
import { useContext } from 'react';
import { TINTA } from '../../../tinta/estilo';
import { VarianteSh03 } from '../variante';
import { espejar2, LINEA, VALOR_BASE, type Figura2, type Pieza, type Rig, type Valor } from './figura';
import { figura2, rigDe2, type Opciones2, type Tipo2 } from './elenco';

/** Fondos: el OCRE DEL CANAL (paleta de los episodios, `escenas.json`) y el papel de la serie. */
export const FONDO2 = { papel: TINTA.papel, ocre: '#C2A878' } as const;
/** El ocre de acento de la figura es el mismo del fondo (el ribete del chullo): lo separa el contorno. */
export const COLOR2: Record<Valor, string> = { tinta: TINTA.tinta, luz: TINTA.luz, ocre: FONDO2.ocre, cuero: TINTA.tinta, tejido: TINTA.luz, tela: TINTA.luz, plata: TINTA.luz, oro: FONDO2.ocre, unku: TINTA.luz };
/**
 * Ronda 2 (`pulido`, Karma: «el látigo y la chuspa parecen una extensión de la mano»): color propio de los OBJETOS, desaturado, de
 * papel y tinta. Contrastes WCAG medidos (parte gráfica ≥ 3:1 contra lo que tocan; el contorno de tinta cierra el resto contra el ocre):
 * cuero #8E6A46 (látigo, mango, vara, tapas del libro) 3,17 contra la manga de tinta y 4,05 contra la mano de luz;
 * tejido #3F6A72 (chuspa; azul pizarra, el complementario frío del ocre) 4,95 contra la luz y 2,61 contra el ocre;
 * tela #5F7A52 (bolsa de monedas; verde musgo) 3,96 contra la luz; plata #7A8A94 (monedas, pomo) 4,35 contra la tinta, 2,96 contra la luz.
 * Ninguno se acerca al rojo del canal (#B3261E: 1,3 como máximo en luminancia, y otro matiz). Sin la bandera, `VALOR_BASE`.
 * Ronda 7 (Karma: «criollos ricos, jueces, virreyes, hay que mejorar el atuendo»): oro #A8822E (galones, cadena, pomo del bastón
 * de mando), solo en el `atuendo`; va siempre con contorno de tinta o sobre tinta (4,5:1), nunca suelto sobre el fondo ocre.
 * Ronda 9 (Karma: «ropa más representativa a los caciques, ponerles color a esa prenda»): unku de añil #3E5A8A (el azul del tinte
 * andino, lejos del rojo del canal y del verde azulado de la chuspa por el matiz): 5,4 contra la luz de la piel y la banda de tocapu,
 * 3,0 contra el fondo ocre; su hilo va en luz, como el de lo tejido.
 */
export const COLOR_OBJETO: Record<'cuero' | 'tejido' | 'tela' | 'plata' | 'oro' | 'unku', string> = { cuero: '#8E6A46', tejido: '#3F6A72', tela: '#5F7A52', plata: '#7A8A94', oro: '#A8822E', unku: '#3E5A8A' };
const colorDe = (v: Valor, pulido: boolean): string => (pulido && v in COLOR_OBJETO ? COLOR_OBJETO[v as keyof typeof COLOR_OBJETO] : COLOR2[VALOR_BASE[v]]);

const PiezaSvg: React.FC<{ p: Pieza; silueta?: boolean; pulido: boolean }> = ({ p, silueta, pulido }) => {
  // el hilo de lo tejido y de la tela va en luz (rayas de la chuspa, pliegues de la bolsa): sobre el color propio la tinta no se lee
  const hilo = pulido && (p.valor === 'tejido' || p.valor === 'tela' || p.valor === 'unku');
  const d = p.formas.map((f) => aD(f)).join('');
  const g = p.grosor ?? 1;
  return (
    <g>
      {d && p.halo && !silueta ? <path d={d} fill="none" stroke={TINTA.luz} strokeWidth={LINEA * 3.4 * g} /> : null}
      {d && !p.sinContorno ? <path d={d} fill="none" stroke={TINTA.tinta} strokeWidth={LINEA * 2 * g} /> : null}
      {d ? <path d={d} fill={silueta ? TINTA.tinta : colorDe(p.valor, pulido)} /> : null}
      {!silueta ? (p.lineas ?? []).map((l, j) => (l.lleno
        ? <path key={j} d={aD(l.segs, true)} fill={colorDe(l.lleno, pulido)} />
        : <path key={j} d={aD(l.segs, !!l.cerrado)} fill="none" stroke={colorDe(l.color ?? (hilo ? 'luz' : 'tinta'), pulido)} strokeWidth={LINEA * (l.ancho ?? 1)} />)) : null}
    </g>
  );
};

export const FiguraPlana: React.FC<{ fig: Figura2; silueta?: boolean; apagado?: boolean; fondo?: string }> = ({ fig, silueta, apagado, fondo = FONDO2.ocre }) => {
  const { pulido } = useContext(VarianteSh03);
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
          {gr.ps.map((p, j) => <PiezaSvg key={j} p={p} silueta={silueta} pulido={pulido} />)}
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
