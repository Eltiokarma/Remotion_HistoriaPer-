import { AbsoluteFill } from 'remotion';
import { Pizarra } from '../atmosfera/Pizarra';
import { asienta, clamp, mix, tramo } from '../../direction/anim';
import type { Paleta } from '../../esquema';
import { alfa } from '../../estilo/color';
import { fuente } from '../../estilo/fuentes';
import { GotaMercurio } from './GotaMercurio';
import { IndiceSerie } from './IndiceSerie';
import { FiltroTiza, TextoTiza, TIZA } from '../texto/Tiza';

export type DatosPizarraSerie = {
  /** La pregunta de la serie, en tiza (una o dos líneas). */
  pregunta: string[];
  /** Años de la línea. */
  rango: [number, number];
  /** Un tramo por botín: sus años en la línea, su número, su nombre (si ya está leído), sus años escritos y su cuadro. */
  tramos: { desde: number; hasta: number; romano: string; nombre?: string; anios: string; cuadro?: string }[];
  /** La palabra que se escribe junto a la línea (p. ej. «el botín»). */
  botin: string;
  /** Un cuadrito de corrector por denunciante (año en la línea); solo el primero se nombra (lo nombra un rótulo). */
  denunciantes: number[];
  /** Las preguntas de cada episodio, en columna; la última se subraya en rojo. */
  preguntas: string[];
  /** Una gota de mercurio sobre el primer tramo (su objeto). */
  gota: boolean;
  /** El índice del final. */
  capitulos: { desde: number; hasta: number; titulo: string }[];
};

/** Segundos de cada paso (de la escena). */
export type TiemposPizarraSerie = {
  pregunta: number; sube: number; linea: number; marcas: number; botin: number; tramos: number[]; resto: number; casillas: number;
  denuncia: number; preguntas: number[]; columna: number; apaga: number; indice: number;
};

const X0 = 200, X1 = 1720, Y = 520;

/**
 * La pizarra de la serie por tramos (Prólogo, ESC 8): la pregunta escrita en tiza, la línea de 1750
 * a 2000 con el largo real de sus años, cortada en un tramo por botín (los leídos, con su nombre y sus
 * años; los demás, solo con su número), una casilla de cifra vacía por tramo leído, un cuadrito rojo
 * por denunciante y las preguntas de cada episodio. La pizarra acumula: al final del párrafo está todo.
 */
export const PizarraSerie: React.FC<{ id: string; paleta: Paleta; t: number; d: DatosPizarraSerie; s: TiemposPizarraSerie }> = ({ id, paleta, t, d, s }) => {
  const [a0, a1] = d.rango;
  const X = (a: number) => X0 + ((a - a0) / (a1 - a0)) * (X1 - X0);
  // la pregunta se escribe al centro y después sube y se achica: queda arriba toda la escena
  const sube = tramo(t, s.sube, 1.1, 'natural');
  const pregY = mix(430, 125, sube), pregS = mix(58, 42, sube);
  const linea = tramo(t, s.linea, 2.2, 'pesado');
  // con las preguntas, la línea se corre a la izquierda y se achica: la columna de la derecha queda libre
  const columna = tramo(t, s.columna, 1.0, 'natural');
  const apaga = tramo(t, s.apaga, 0.9, 'natural');
  const indice = tramo(t, s.indice, 1.0, 'solemne');
  const leidos = d.tramos.filter((tr) => tr.nombre).length;
  return (
    <AbsoluteFill>
      <Pizarra aparece={1 - indice}>
        <AbsoluteFill style={{ opacity: 1 - 0.85 * apaga }}>
          <svg width={1920} height={1080} style={{ position: 'absolute', left: -34, top: -30, overflow: 'visible' }}>
            <defs><FiltroTiza id={`${id}-f`} /></defs>
            {d.pregunta.map((l, i) => (
              <TextoTiza key={i} id={`${id}-pr${i}`} texto={l} x={960} y={pregY + i * pregS * 1.3} anchor="middle" size={pregS} ancho={0.47}
                k={tramo(t, s.pregunta + i * 1.6, 1.7, 'ligero')} fontFamily={fuente.imprentaItalica} />
            ))}
            <g style={{ transformOrigin: `${X0}px ${Y}px`, transform: `translate(${-60 * columna}px, ${30 * columna}px) scale(${1 - 0.36 * columna})` }}>
              {/* la línea, de 1750 a 2000 */}
              <line x1={X0} x2={X0 + (X1 - X0) * linea} y1={Y} y2={Y} stroke={TIZA} strokeWidth={4} filter={`url(#${id}-f)`} />
              {[a0, a1].map((a, i) => (
                <text key={a} x={X(a)} y={Y + 58} textAnchor="middle" fill={TIZA} fontFamily={fuente.mono} fontSize={26}
                  opacity={i === 0 ? linea : tramo(t, s.resto + 1.2, 0.6, 'natural')} filter={`url(#${id}-f)`}>{a}</text>
              ))}
              {/* los tramos: una marca en cada corte, en cascada; se encienden con su palabra */}
              {d.tramos.map((tr, i) => {
                const marca = tramo(t, s.marcas + i * 0.14, 0.25, 'ligero');
                const leido = i < s.tramos.length;
                const tOn = leido ? s.tramos[i] : s.resto + (i - leidos) * 0.22;
                const on = tramo(t, tOn, 0.5, 'natural');
                const xa = X(tr.desde), xb = X(Math.min(tr.hasta + 1, a1));
                const xm = (xa + xb) / 2;
                // los rótulos de tramos vecinos se alternan arriba y abajo: así no se pisan
                const fila = i % 2;
                return (
                  <g key={i}>
                    <line x1={xa} x2={xa} y1={Y - 20 * marca} y2={Y + 20 * marca} stroke={TIZA} strokeWidth={3} filter={`url(#${id}-f)`} />
                    {on > 0 ? <line x1={xa + 3} x2={xb - 3} y1={Y} y2={Y} stroke={leido ? paleta.ocre : alfa(paleta.ocre, 0.6)} strokeWidth={9} opacity={on} /> : null}
                    <text x={xm} y={Y - 34} textAnchor="middle" fill={TIZA} fontFamily={fuente.imprenta} fontSize={leido ? 28 : 22} opacity={on}>{tr.romano}</text>
                    <text x={xm} y={Y + 100 + fila * 76} textAnchor="middle" fill={alfa(TIZA, 0.85)} fontFamily={fuente.mono} fontSize={leido ? 22 : 17} opacity={on}>{tr.anios}</text>
                    {tr.nombre ? (
                      <TextoTiza id={`${id}-tn${i}`} texto={tr.nombre} x={xm} y={Y + 134 + fila * 76} anchor="middle" size={26} ancho={0.5} k={tramo(t, tOn + 0.15, 0.8, 'ligero')}
                        fontFamily={fuente.imprentaItalica} />
                    ) : null}
                    {/* la casilla de su cifra, vacía: la llena cada episodio */}
                    {tr.cuadro ? (
                      <g opacity={tramo(t, s.casillas + i * 0.25, 0.4, 'ligero')}>
                        <rect x={xm - 44} y={Y + 236} width={88} height={56} fill="none" stroke={TIZA} strokeWidth={2.5} strokeDasharray="7 5" filter={`url(#${id}-f)`} />
                        <text x={xm} y={Y + 276} textAnchor="middle" fill={TIZA} fontFamily={fuente.imprentaItalica} fontSize={34}>¿?</text>
                        <text x={xm} y={Y + 320} textAnchor="middle" fill={alfa(TIZA, 0.7)} fontFamily={fuente.mono} fontSize={15} letterSpacing={1}>{tr.cuadro}</text>
                      </g>
                    ) : null}
                  </g>
                );
              })}
              {/* un cuadrito de corrector por denunciante: señalan a quienes señalaron */}
              {d.denunciantes.map((a, i) => {
                const k = tramo(t, s.denuncia + i * 0.3, 0.25, 'ligero');
                return k > 0 ? <rect key={i} x={X(a) - 9} y={Y - 92 - 6 * (1 - k)} width={18} height={18} fill={paleta.rojo} opacity={k} /> : null;
              })}
              <TextoTiza id={`${id}-botin`} texto={d.botin} x={X0} y={Y + 410} size={44} ancho={0.48} k={tramo(t, s.botin, 0.8, 'ligero')} fontFamily={fuente.imprentaItalica} />
            </g>
            {/* las preguntas de cada episodio, en columna a la derecha */}
            {d.preguntas.map((p, i) => {
              const k = tramo(t, s.preguntas[i] ?? Infinity, 0.5, 'ligero');
              const ultima = i === d.preguntas.length - 1;
              return (
                <g key={i}>
                  <TextoTiza id={`${id}-q${i}`} texto={p} x={1240} y={330 + i * 92} size={48} ancho={0.66} k={k} fontFamily={fuente.imprenta} />
                  {ultima && k > 0 ? (
                    <line x1={1240} x2={1240 + p.length * 48 * 0.55 * tramo(t, (s.preguntas[i] ?? 0) + 0.6, 0.5, 'natural')} y1={330 + i * 92 + 16} y2={330 + i * 92 + 18}
                      stroke={paleta.rojo} strokeWidth={6} strokeLinecap="round" />
                  ) : null}
                </g>
              );
            })}
          </svg>
          {d.gota && d.tramos[0] ? (
            <div style={{ position: 'absolute', left: X((d.tramos[0].desde + d.tramos[0].hasta) / 2) - 34 - 34 - 60 * columna, top: Y - 30 - 170 + 30 * columna,
              opacity: tramo(t, s.tramos[0] ?? Infinity, 0.5, 'natural'), transform: `scale(${1 - 0.36 * columna})`, transformOrigin: '0 100%' }}>
              <GotaMercurio id={`${id}-gota`} size={68} caida={tramo(t, s.tramos[0] ?? Infinity, 0.6, 'tenso')} tras={t - (s.tramos[0] ?? 0) - 0.6}
                latido={t - (s.tramos[0] ?? 0) + asienta(t, (s.tramos[0] ?? 0) + 0.6, 0.05)} />
            </div>
          ) : null}
        </AbsoluteFill>
      </Pizarra>
      {indice > 0 ? (
        <AbsoluteFill style={{ opacity: indice }}>
          <IndiceSerie paleta={paleta} capitulos={d.capitulos} encabezado="Índice" aparece={indice}
            encendido={d.capitulos.map((_, i) => clamp(tramo(t, s.indice + 0.6 + i * 0.16, 0.45, 'natural')))} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
