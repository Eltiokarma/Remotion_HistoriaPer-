import { Img } from 'remotion';
import { clamp, mix, tramo } from '../../direction/anim';
import { fuente } from '../../estilo/fuentes';

/**
 * «Dos varas de medir» (Ep. 1, ESC 9; laboratorio, muestra 23): columnas de LARGO sobre una base común y una regla visible
 * (una raya por unidad, con sus números). Cuando la vara cambia, cambia la regla: las rayas se aprietan y los números pasan de
 * 1, 2, 3 a 10, 20, 30; las columnas no cambian de lugar ni de ancho. Los datos no se deforman: en cada instante todas las
 * columnas usan la misma escala.
 *
 * Todo viene por `datos` (capa `varas` de la Mesa), en px de la caja de la capa (w × h, desde su esquina de arriba a la izquierda)
 * y en segundos de la escena:
 * - `unidad`: los renglones de la unidad de la regla, bajo el 0
 * - `base`: y de la base común · `xRegla`: x de los números de la regla (alineados a la derecha) · `xFin`: hasta dónde llegan las rayas
 * - `escalas`: [{ en, dura, px }] px por unidad; la primera vale desde el principio (su `en` y `dura` se ignoran)
 * - `columnas`: [{ x, ancho, valor, color, en, dura?, sale?, icono?: { src, w }, etiquetas?: [{ texto: [renglones], en, sale? }] }] (x = borde
 *   izquierdo). Las etiquetas son los rótulos de la columna, bajo la base: parte del gráfico, como los números de un eje (no cuentan como carteles)
 * - `partes`: { col, n, en, sobre?, hasta?, enSobre?, sale? } la columna `col` en n partes numeradas; sus rayas siguen punteadas
 *   sobre la columna `sobre` hasta la parte `hasta` («casi hasta»: la última va con el rótulo «casi N»)
 * - `apiladas`: [{ col, valor, color, en, n, paso?, apaga? }] dentro de la columna `col`, un bloque de `valor` que se copia hasta n
 *   veces (punteado); con `apaga`, se apaga a ese segundo
 * - `copias`: [{ sobre, valor, color, en, n, paso? }] el mismo bloque copiado n veces por la columna `sobre` (la primera, rellena)
 */
type Etiqueta = { texto: string[]; en: number; sale?: number };
type Col = { x: number; ancho: number; valor: number; color: string; en: number; dura?: number; sale?: number; icono?: { src: string; w: number }; etiquetas?: Etiqueta[] };
type Datos = {
  base: number;
  xRegla: number;
  xFin: number;
  tope?: number;
  escalas: { en: number; dura?: number; px: number }[];
  columnas: Col[];
  partes?: { col: number; n: number; en: number; sobre?: number; hasta?: number; enSobre?: number; sale?: number };
  apiladas?: { col: number; valor: number; color: string; en: number; n: number; paso?: number; apaga?: number }[];
  copias?: { sobre: number; valor: number; color: string; en: number; n: number; paso?: number; sale?: number }[];
  maxRaya?: number;
  /** La unidad de la regla, en renglones, bajo el 0 y alineada con sus números («MILLONES DE», «PESOS AL AÑO»). */
  unidad?: string[];
};

const PAPEL = '#ede4d3';
const REGLA = '#dccba6'; // los números de la regla: dentro de una ventana la pantalla baja al 83 % y el ocre se perdía
const TINTA = '#0e0c0a';
const trazo = { paintOrder: 'stroke' as const, stroke: TINTA, strokeWidth: 4, strokeOpacity: 0.6 };

export const DosVaras: React.FC<{ t: number; w: number; h: number; d: Datos; src: (r: string) => string }> = ({ t, w, h, d, src }) => {
  // la escala de este instante: cada cambio de vara interpola con peso solemne
  let S = d.escalas[0].px;
  for (const e of d.escalas.slice(1)) S = mix(S, e.px, tramo(t, e.en, e.dura ?? 2.2, 'solemne'));
  const y = (v: number) => d.base - v * S;
  const tope = d.tope ?? 150;
  const maxRaya = d.maxRaya ?? 60;
  const kUno = clamp((S - 50) / 40, 0, 1); // los números de a uno se apagan cuando las rayas se aprietan
  const alto = (c: Col) => c.valor * tramo(t, c.en, c.dura ?? 1.2, 'pesado');
  const vivo = (c: Col) => t >= c.en && (c.sale === undefined || t < c.sale + 0.4);
  const fuera = (c: Col) => (c.sale === undefined ? 1 : 1 - tramo(t, c.sale, 0.4));
  const P = d.partes;
  const kP = P ? tramo(t, P.en, 0.8) * (P.sale === undefined ? 1 : 1 - tramo(t, P.sale, 0.4)) : 0;
  const kS = P && P.enSobre !== undefined ? tramo(t, P.enSobre, 1.2) : 0;
  const rayas = Array.from({ length: maxRaya + 1 }, (_, m) => m);

  return (
    <svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
      {/* la regla */}
      {rayas.map((m) => {
        const yy = y(m);
        if (yy < tope) return null;
        const mayor = m % 10 === 0;
        const op = m === 0 ? 0.9 : mayor ? 0.38 : 0.2 * (0.35 + 0.65 * kUno);
        return <line key={`r${m}`} x1={d.xRegla + 14} x2={d.xFin} y1={yy} y2={yy} stroke={PAPEL} strokeWidth={m === 0 ? 2.5 : mayor ? 1.6 : 1} opacity={Math.min(1, op * 1.4)} />;
      })}
      {rayas.map((m) => {
        const yy = y(m);
        const op = m === 0 || m % 10 === 0 ? 1 : kUno;
        if (yy < tope + 8 || op <= 0.01) return null;
        return (
          <text key={`n${m}`} x={d.xRegla} y={yy + 8} fontSize={24} fill={REGLA} fontFamily={fuente.mono} textAnchor="end" opacity={op}>
            {m}
          </text>
        );
      })}

      {(d.unidad ?? []).map((u, i) => (
        <text key={`u${i}`} x={d.xRegla} y={d.base + 34 + i * 24} fontSize={20} fill={REGLA} fontFamily={fuente.mono} textAnchor="end">
          {u}
        </text>
      ))}
      {/* las columnas, con su objeto encima (la identidad de cada cantidad) */}
      {d.columnas.map((c, i) =>
        vivo(c) ? (
          <g key={`c${i}`} opacity={fuera(c)}>
            <rect x={c.x} y={y(alto(c))} width={c.ancho} height={alto(c) * S} fill={c.color} stroke={TINTA} strokeWidth={1.5} />
          </g>
        ) : null,
      )}

      {/* bloques que se apilan dentro de una columna (la plata × 10 = el PBI) */}
      {(d.apiladas ?? []).map((a, j) => {
        const c = d.columnas[a.col];
        if (t < a.en || (c.sale !== undefined && t >= c.sale + 0.4)) return null;
        const k = tramo(t, a.en, 0.6, 'pesado');
        const n = clamp(Math.floor((t - (a.en + 0.7)) / (a.paso ?? 0.14)) + 1, 0, a.n - 1);
        const ap = a.apaga === undefined ? 1 : 1 - 0.8 * tramo(t, a.apaga, 0.5);
        return (
          <g key={`a${j}`} opacity={fuera(c)}>
            <rect x={c.x} y={y(a.valor * k)} width={c.ancho} height={a.valor * k * S} fill={a.color} stroke={TINTA} strokeWidth={1.5} opacity={ap} />
            {Array.from({ length: n }, (_, i) => (
              <line key={i} x1={c.x} x2={c.x + c.ancho} y1={y(a.valor * (i + 1))} y2={y(a.valor * (i + 1))} stroke={a.color} strokeWidth={1.5} strokeDasharray="6 4" opacity={0.6 * ap} />
            ))}
          </g>
        );
      })}

      {/* las n partes de una columna y su continuación sobre otra («por cada diez… casi seis») */}
      {P && kP > 0 && (() => {
        const c = d.columnas[P.col];
        const o = P.sobre !== undefined ? d.columnas[P.sobre] : undefined;
        const paso = c.valor / P.n;
        const hasta = P.hasta ?? 0;
        const el: React.ReactNode[] = [];
        for (let i = 1; i < P.n; i++) {
          const yy = y(paso * i);
          const ki = clamp(kP * P.n - (i - 1), 0, 1);
          el.push(<line key={`p${i}`} x1={c.x} x2={c.x + c.ancho * ki} y1={yy} y2={yy} stroke={TINTA} strokeWidth={2} opacity={0.8 * kP} />);
          if (o && i <= hasta) {
            const ks = clamp(kS * hasta - (i - 1), 0, 1);
            if (ks > 0) el.push(<line key={`s${i}`} x1={c.x + c.ancho} x2={c.x + c.ancho + (o.x + o.ancho - c.x - c.ancho) * ks} y1={yy} y2={yy} stroke={PAPEL} strokeWidth={1.5} strokeDasharray="5 5" opacity={0.75 * kP} />);
          }
        }
        for (let i = 0; i < P.n; i++) {
          const ki = clamp(kP * P.n - i, 0, 1);
          el.push(
            <text key={`pn${i}`} x={c.x + c.ancho / 2} y={y(paso * (i + 0.5)) + 7} fontSize={20} fill={PAPEL} fontFamily={fuente.mono} textAnchor="middle" opacity={ki * kP} style={trazo}>
              {i + 1}
            </text>,
          );
        }
        if (o)
          for (let i = 0; i < hasta; i++) {
            const ks = clamp(kS * hasta - i, 0, 1);
            const top = Math.min(o.valor, paso * (i + 1));
            const ultimo = i === hasta - 1 && top < paso * (i + 1);
            el.push(
              <text key={`on${i}`} x={o.x + o.ancho / 2} y={y((paso * i + top) / 2) + 7} fontSize={ultimo ? 16 : 20} fill={PAPEL} fontFamily={fuente.mono} textAnchor="middle" opacity={ks * kP} style={trazo}>
                {ultimo ? `casi ${i + 1}` : i + 1}
              </text>,
            );
          }
        return <g>{el}</g>;
      })()}

      {/* el mismo bloque copiado por otra columna («cabe 24 veces») */}
      {(d.copias ?? []).map((cp, j) => {
        const c = d.columnas[cp.sobre];
        if (t < cp.en || !vivo(c)) return null;
        const n = clamp(Math.floor((t - cp.en) / (cp.paso ?? 0.07)) + 1, 0, cp.n);
        const k = cp.sale === undefined ? 1 : 1 - 0.55 * tramo(t, cp.sale, 0.6);
        return (
          <g key={`k${j}`} opacity={k * fuera(c)}>
            {Array.from({ length: n }, (_, i) => (
              <rect key={i} x={c.x + 8} y={y(cp.valor * (i + 1)) + 1.5} width={c.ancho - 16} height={Math.max(1, cp.valor * S - 3)} fill={i === 0 ? cp.color : 'none'} stroke={cp.color} strokeWidth={2} />
            ))}
          </g>
        );
      })}

      {/* los rótulos de cada columna, bajo la base, en su placa (el estilo de las cartelas del canal) */}
      {d.columnas.flatMap((c, i) =>
        (c.etiquetas ?? []).map((e, j) => {
          const k = tramo(t, e.en, 0.35) * (e.sale === undefined ? 1 : 1 - tramo(t, e.sale, 0.3)) * fuera(c);
          if (k <= 0) return null;
          const alto = 14 + e.texto.length * 30;
          const cx = c.x + c.ancho / 2;
          return (
            <g key={`e${i}-${j}`} opacity={k}>
              <rect x={cx - 112} y={d.base + 14} width={224} height={alto} rx={3} fill={TINTA} opacity={0.86} />
              {e.texto.map((r, n) => (
                <text key={n} x={cx} y={d.base + 14 + 32 + n * 30} fontSize={26} fill={PAPEL} fontFamily={fuente.libro} textAnchor="middle" style={{ fontVariantNumeric: 'lining-nums' }}>
                  {r}
                </text>
              ))}
            </g>
          );
        }),
      )}

      {/* el objeto de cada columna, apoyado en su borde de arriba (sigue a la columna cuando cambia la vara) */}
      {d.columnas.map((c, i) => {
        if (!c.icono || !vivo(c)) return null;
        const k = tramo(t, c.en + 0.4, 0.4);
        const top = y(alto(c));
        const lado = c.icono.w;
        return (
          <foreignObject key={`i${i}`} x={c.x + c.ancho / 2 - lado / 2} y={top - lado - 4} width={lado} height={lado} opacity={k * fuera(c)}>
            <Img src={src(c.icono.src)} style={{ width: lado, height: lado, objectFit: 'contain', filter: 'drop-shadow(3px 6px 5px rgba(0,0,0,.45))' }} />
          </foreignObject>
        );
      })}
    </svg>
  );
};
