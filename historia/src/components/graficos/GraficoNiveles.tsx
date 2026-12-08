import type { Paleta } from '../../esquema';
import { alfa, mezclar } from '../../estilo/color';
import { fuente } from '../../estilo/fuentes';

export type Nivel = 'baja' | 'moderada' | 'alta' | 'muy alta';

type Props = {
  paleta: Paleta;
  id: string;
  /** Un valor por década: el año en que empieza y el costo (en la unidad del eje). */
  serie: { desde: number; valor: number }[];
  /**
   * Bordes de los niveles: por debajo del primero es «baja»; hasta el segundo, «moderada»;
   * por debajo del tercero, «alta»; desde el tercero, «muy alta».
   */
  umbrales: [number, number, number];
  /** Rótulo del eje (qué se mide y de dónde sale). */
  eje: string;
  /** Sufijo de las marcas del eje (p. ej. " %"). */
  unidad?: string;
  /** 0–1: aparición de las bandas. */
  aparece: number;
  /** 0–1: se traza la línea, de izquierda a derecha. */
  linea: number;
  /** 0–1: la banda vacía parpadea (un solo parpadeo). */
  parpadeo?: number;
  /** 0–1: aparece la marca del punto más bajo. */
  minimo?: number;
  /**
   * Un tramo anterior sin bandas (la colonia: el autor no clasifica esas décadas con su escala): su
   * línea se dibuja a la izquierda, sobre un fondo neutro, y las bandas empiezan donde empieza `serie`.
   */
  colonia?: { desde: number; valor: number }[];
  /** 0–1 por banda (baja, moderada, alta, muy alta): su nombre y su color se encienden. Sin esto, todas encendidas. */
  realce?: [number, number, number, number];
  /** 0–1: la banda vacía («baja») aparece. Por defecto, ya está. */
  vacia?: number;
  /** Periodos que se encienden en ocre sobre la línea (años), cada uno con su 0–1. */
  picos?: { desde: number; hasta: number; k: number }[];
  /** Un corchete bajo las décadas de un periodo, con su rótulo (0–1). */
  corchete?: { desde: number; hasta: number; rotulo: string; k: number };
  /** 0–1: los bordes de la escala se encienden de izquierda a derecha: la misma vara para todas las décadas. */
  vara?: number;
  /** Cuánto rojo llevan las bandas (1 = como en el 000). Con un gráfico más alto, menos: el rojo no puede ser el fondo. */
  tinte?: number;
  /** Rotula las dos zonas (COLONIA / REPÚBLICA) cuando hay tramo colonial. Por defecto, sí. */
  zonas?: boolean;
};

/** Relleno del punto de cada década: el rojo de corrector, con trazo papel de 2 px para que pase sobre la zona roja. */
const PUNTO_ROJO = '#d8483a';
const NIVELES: Nivel[] = ['baja', 'moderada', 'alta', 'muy alta'];
const G = { x0: 330, x1: 1640, y0: 150, y1: 810 };

const coma = (n: number) => n.toFixed(1).replace('.', ',');

/**
 * Niveles de corrupción por década, con números: bandas de fondo en escala real (la de abajo,
 * «baja», rayada y vacía) y una línea escalonada, un escalón por década. El punto más bajo
 * puede marcarse para que se vea que llega al borde y no lo cruza.
 */
export const GraficoNiveles: React.FC<Props> = ({ paleta, id, serie, umbrales, eje, unidad = ' %', aparece, linea, parpadeo = 0, minimo = 0,
  colonia, realce, vacia = 1, picos = [], corchete, vara = 0, tinte = 1, zonas = true }) => {
  const todas = [...(colonia ?? []), ...serie];
  const desde = todas[0].desde;
  const hasta = serie[serie.length - 1].desde + 10;
  const tope = Math.ceil(Math.max(...todas.map((s) => s.valor)) + 0.5);
  const X = (a: number) => G.x0 + ((a - desde) / (hasta - desde)) * (G.x1 - G.x0);
  const Y = (v: number) => G.y1 - (v / tope) * (G.y1 - G.y0);
  const bordes = [0, ...umbrales, tope];
  // las bandas empiezan donde empieza la serie clasificada
  const xb = X(serie[0].desde);
  const escalones = (ss: { desde: number; valor: number }[]) =>
    ss.map((s, i) => `${i === 0 ? 'M' : 'L'}${X(s.desde)} ${Y(s.valor)} L${X(s.desde + 10)} ${Y(s.valor)} `).join('');
  const d = escalones(serie);
  const dColonia = colonia?.length ? escalones(colonia) : '';
  const luz = (i: number) => (realce ? realce[i] : 1);
  const parp = parpadeo > 0 && parpadeo < 1 ? Math.sin(parpadeo * Math.PI) : 0;
  const bajo = serie.reduce((m, s) => (s.valor < m.valor ? s : m), serie[0]);
  const anios: number[] = [];
  for (let a = Math.ceil(desde / 20) * 20; a <= hasta; a += 20) anios.push(a);
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: aparece }}>
      <defs>
        <pattern id={`${id}-vacia`} width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={10} stroke={alfa(paleta.papel, 0.18)} strokeWidth={1.2} />
        </pattern>
        <clipPath id={`${id}-traza`}><rect x={G.x0 - 10} y={0} width={(G.x1 - G.x0 + 20) * linea} height={1080} /></clipPath>
      </defs>
      {/* el tramo sin clasificar (la colonia): fondo neutro, sin bandas */}
      {colonia?.length ? <rect x={G.x0} y={G.y0} width={xb - G.x0 - 3} height={G.y1 - G.y0 - 3} fill={alfa(paleta.papel, 0.05)} stroke={alfa(paleta.papel, 0.14)} /> : null}
      {NIVELES.map((n, i) => {
        const yA = Y(bordes[i + 1]), yB = Y(bordes[i]);
        const k = luz(i);
        return (
          <g key={n} opacity={i === 0 ? vacia : 1}>
            <rect x={xb} y={yA} width={G.x1 - xb} height={yB - yA - 3}
              fill={i === 0 ? `url(#${id}-vacia)` : mezclar(paleta.fondo, paleta.rojo, (0.1 + i * 0.12) * tinte * (0.35 + 0.65 * k))} />
            {i === 0 ? <rect x={xb} y={yA} width={G.x1 - xb} height={yB - yA - 3} fill={alfa(paleta.papel, 0.22 * parp)} stroke={alfa(paleta.papel, 0.35)} strokeDasharray="6 6" /> : null}
            <text x={G.x0 - 24} y={(yA + yB) / 2 + 9} textAnchor="end" fill={i === 0 ? alfa(paleta.papel, 0.6 + 0.4 * parp) : alfa(paleta.papel, 0.3 + 0.55 * k)}
              fontFamily={fuente.mono} fontSize={26} letterSpacing={3}>{n.toUpperCase()}</text>
          </g>
        );
      })}
      {/* los dos regímenes, rotulados: la partición no puede depender solo del matiz */}
      {zonas && colonia?.length ? (
        <g fontFamily={fuente.mono} fontSize={26} letterSpacing={3} fill={alfa(paleta.papel, 0.8)}>
          <text x={G.x0 + 14} y={G.y0 + 30}>COLONIA</text>
          <text x={xb + 14} y={G.y0 + 30}>REPÚBLICA</text>
        </g>
      ) : null}
      {/* los bordes de cada nivel, con su número: la escala es la de Quiroz, no una impresión */}
      {umbrales.map((u) => (
        <g key={u}>
          <line x1={xb} x2={G.x1 + 10} y1={Y(u)} y2={Y(u)} stroke={alfa(paleta.papel, 0.3)} strokeDasharray="3 5" />
          {/* la misma vara: la regla se enciende de izquierda a derecha, igual para todas las décadas */}
          {vara > 0 ? <line x1={xb} x2={xb + (G.x1 + 10 - xb) * vara} y1={Y(u)} y2={Y(u)} stroke={alfa(paleta.ocre, 0.85)} strokeWidth={2.5} /> : null}
          <text x={G.x1 + 20} y={Y(u) + 8} fill={alfa(paleta.papel, 0.7)} fontFamily={fuente.mono} fontSize={22}>{`${u}${unidad}`}</text>
        </g>
      ))}
      {vara > 0 ? Array.from({ length: Math.floor((hasta - serie[0].desde) / 10) + 1 }, (_, i) => {
        const x = X(serie[0].desde + i * 10);
        return x <= xb + (G.x1 - xb) * vara ? <line key={`v${i}`} x1={x} x2={x} y1={Y(umbrales[2]) - 7} y2={Y(umbrales[2]) + 7} stroke={alfa(paleta.ocre, 0.8)} strokeWidth={2} /> : null;
      }) : null}
      {/* los periodos que se encienden: detrás de la línea, una franja ocre a lo alto del gráfico */}
      {picos.map((p, i) => (p.k > 0 ? (
        <rect key={`p${i}`} x={X(p.desde)} y={G.y0} width={Math.max(4, X(p.hasta) - X(p.desde))} height={G.y1 - G.y0 - 3} fill={alfa(paleta.ocre, 0.13 * p.k)} />
      ) : null))}
      {anios.map((a) => (
        <g key={a}>
          <line x1={X(a)} x2={X(a)} y1={G.y1} y2={G.y1 + 12} stroke={alfa(paleta.papel, 0.6)} />
          <text x={X(a)} y={G.y1 + 46} textAnchor="middle" fill={alfa(paleta.papel, 0.7)} fontFamily={fuente.mono} fontSize={24}>{a}</text>
        </g>
      ))}
      <text x={(G.x0 + G.x1) / 2} y={G.y1 + 96} textAnchor="middle" fill={alfa(paleta.papel, 0.55)} fontFamily={fuente.mono} fontSize={21} letterSpacing={3}>{eje}</text>
      <g clipPath={`url(#${id}-traza)`}>
        {dColonia ? <path d={dColonia} fill="none" stroke={alfa(paleta.papel, 0.75)} strokeWidth={4} strokeLinejoin="round" /> : null}
        {colonia?.map((s) => <circle key={`c${s.desde}`} cx={X(s.desde + 5)} cy={Y(s.valor)} r={5} fill={alfa(paleta.papel, 0.85)} />)}
        <path d={d} fill="none" stroke={paleta.papel} strokeWidth={5} strokeLinejoin="round" />
        {serie.map((s) => <circle key={s.desde} cx={X(s.desde + 5)} cy={Y(s.valor)} r={6} fill={PUNTO_ROJO} stroke={paleta.papel} strokeWidth={2} />)}
      </g>
      {/* sobre la línea, los escalones del periodo encendido en ocre */}
      {picos.map((p, i) => (p.k > 0 ? (
        <g key={`pl${i}`}>
          <clipPath id={`${id}-pico${i}`}><rect x={X(p.desde)} y={0} width={Math.max(4, X(p.hasta) - X(p.desde))} height={1080} /></clipPath>
          <path d={dColonia + d} clipPath={`url(#${id}-pico${i})`} fill="none" stroke={paleta.ocre} strokeWidth={9} strokeLinejoin="round" opacity={p.k} />
        </g>
      ) : null))}
      {corchete && corchete.k > 0 ? (
        <g opacity={corchete.k}>
          <path d={`M${X(corchete.desde)} ${G.y1 + 66} l0 -12 L${X(corchete.hasta)} ${G.y1 + 54} l0 12`} fill="none" stroke={paleta.papel} strokeWidth={2.5} />
          <text x={(X(corchete.desde) + X(corchete.hasta)) / 2} y={G.y1 + 100} textAnchor="middle" fill={paleta.papel} fontFamily={fuente.mono} fontWeight={600}
            fontSize={24} letterSpacing={2}>{corchete.rotulo}</text>
        </g>
      ) : null}
      {minimo > 0 ? (
        <g opacity={minimo}>
          {/* solo el número: la década ya la dice el eje, y así cabe dentro de su escalón */}
          <line x1={X(bajo.desde + 5)} x2={X(bajo.desde + 5)} y1={Y(bajo.valor) - 14} y2={Y(bajo.valor) - 44} stroke={paleta.rojo} strokeWidth={2} />
          <text x={X(bajo.desde + 5)} y={Y(bajo.valor) - 54} textAnchor="middle" fill={paleta.papel} fontFamily={fuente.mono} fontWeight={600} fontSize={24}>
            {`${coma(bajo.valor)}${unidad}`}
          </text>
        </g>
      ) : null}
    </svg>
  );
};
