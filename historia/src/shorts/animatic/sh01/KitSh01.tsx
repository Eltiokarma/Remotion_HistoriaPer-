/**
 * sh01 · el ACABADO de la serie (METODO_SHORTS §2·P6, 2026-12-17), encima de los planos, en segundos REALES del video:
 *
 * 1. Marca de agua «Ni Medio Peso» arriba y abajo, todo el video (Karma, 17-dic). El logo de `marca/logo/` que pide la guía NO
 *    existe en ninguna rama: va una marca tipográfica provisional (la moneda partida y el nombre), dentro del área segura, en las
 *    franjas que los rótulos dejan libres (y 216–256 y 1460–1500; `SEGURA` en `comun.tsx`). Con halo de papel: se lee sobre el
 *    muro oscuro del golpe.
 * 2. Placa de la fuente principal al final (autor, obra, año, páginas): la misma letra y la misma caja de papel que la de sh03
 *    parte 2 (ronda 10), subida al área segura (allá iba en y 1774, bajo el límite de 1760). Entra con el sello (fin de la voz).
 * 3. Cartel «síguenos para más» en los últimos 2,5 s (`CARTEL_S`), en tinta como el de sh03, con el borde derecho de la placa.
 */
import { tramo } from '../../../direction/anim';
import { fuente } from '../../../estilo/fuentes';
import { TINTA } from '../../tinta/estilo';
import { SEGURA } from './comun';

/** la moneda partida: medio peso lleno, el otro medio vacío */
const Moneda: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <circle cx={x} cy={y} r={r + 4} fill={TINTA.luz} opacity={0.7} />
    <path d={`M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}Z`} fill={TINTA.tinta} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={TINTA.tinta} strokeWidth={3} />
  </g>
);

const Marca: React.FC<{ y: number }> = ({ y }) => (
  <g opacity={0.62}>
    <Moneda x={SEGURA.x0 + 15} y={y - 10} r={15} />
    <text x={SEGURA.x0 + 42} y={y} fontFamily={fuente.mono} fontWeight={600} fontSize={28} letterSpacing={3} fill={TINTA.tinta}
      stroke={TINTA.luz} strokeWidth={6} strokeLinejoin="round" paintOrder="stroke">NI MEDIO PESO</text>
  </g>
);

const PLACA = ['Alfonso W. Quiroz, Historia de la corrupción', 'en el Perú (2013), pp. 59 y 84-86'];

export const KitSh01: React.FC<{ s: number; sello: number; fin: number; cartel: number }> = ({ s, sello, fin, cartel }) => {
  const kPlaca = tramo(s, sello + 0.3, 0.4, 'natural');
  const kCartel = tramo(s, fin - cartel, 0.3, 'natural');
  const subeCartel = 40 * (1 - tramo(s, fin - cartel, 0.45, 'pesado'));
  return (
    <g>
      <Marca y={250} />
      <Marca y={1494} />
      {kPlaca > 0.002 ? (
        <g opacity={kPlaca} fontFamily={fuente.maquina} fontSize={30} fill={TINTA.tinta} textAnchor="end">
          <rect x={SEGURA.x1 - 800} y={1346} width={800} height={100} rx={6} fill={TINTA.luz} opacity={0.94} stroke={TINTA.tinta} strokeWidth={2} />
          <text x={SEGURA.x1 - 24} y={1384}>{PLACA[0]}</text>
          <text x={SEGURA.x1 - 24} y={1428}>{PLACA[1]}</text>
        </g>
      ) : null}
      {kCartel > 0.002 ? (
        <g opacity={kCartel} transform={`translate(0 ${subeCartel.toFixed(1)})`}>
          <rect x={SEGURA.x1 - 700} y={1150} width={700} height={160} rx={10} fill={TINTA.tinta} />
          <rect x={SEGURA.x1 - 686} y={1164} width={672} height={132} rx={6} fill="none" stroke={TINTA.luz} strokeWidth={3} opacity={0.55} />
          <text x={SEGURA.x1 - 350} y={1252} textAnchor="middle" fontFamily={fuente.maquina} fontSize={62} fill={TINTA.luz}>síguenos para más</text>
        </g>
      ) : null}
    </g>
  );
};
