import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { tramo } from '../../direction/anim';
import { duracionAnimatic, type AnimaticData, type Capa, type CuadroAnimatic, type MovCapa, type Trazo } from './tipos';

/**
 * Animatic genérico de un short (FLUJO_SHORTS.md §3, V2; render a 540 × 960, §5.5). No es arte final: las miniaturas de V1
 * se cortan en los tiempos reales de la voz y solo se mueve lo que la miniatura pide (la regla que se dibuja, el trazo del
 * golpe, la pila que crece, el anillo del sello), cada cosa con su peso. Todo lo demás queda quieto.
 */
const LIENZO = 1080;

const ruta = (d: AnimaticData, archivo: string) => staticFile(`${d.carpeta}/${archivo}`);
const lin = (db: number) => Math.pow(10, db / 20);
const avance = (t: number, m?: MovCapa) => (m ? tramo(t, m.s, m.dura_s, m.peso) : 1);

const CapaAnimatic: React.FC<{ d: AnimaticData; c: Capa; t: number }> = ({ d, c, t }) => {
  const k = avance(t, c.entra);
  const fuera = c.sale ? tramo(t, c.sale.s, c.sale.dura_s, c.sale.peso) : 0;
  if (k <= 0 || fuera >= 1) return null;
  const e = d.ancho / LIENZO;
  const [x, y, w, h] = c.caja;
  const modo = c.entra?.modo ?? 'funde';
  // recorte en px de la composición: la caja entera, achicada desde el lado que todavía no se dibujó
  const arriba = modo === 'barre-arriba' ? y + h * (1 - k) : y;
  const der = modo === 'barre-der' ? x + w * k : x + w;
  const recorte = `inset(${arriba * e}px ${d.ancho - der * e}px ${d.alto - (y + h) * e}px ${x * e}px)`;
  const opacidad = (modo === 'funde' ? k : 1) * (1 - fuera);
  return (
    <AbsoluteFill style={{ clipPath: recorte, opacity: opacidad }}>
      <Img src={ruta(d, c.svg)} style={{ width: '100%', height: '100%' }} />
    </AbsoluteFill>
  );
};

const Trazos: React.FC<{ trazos: Trazo[]; t: number }> = ({ trazos, t }) => (
  <svg viewBox={`0 0 ${LIENZO} ${(LIENZO * 16) / 9}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
    {trazos.map((z, i) => {
      const k = tramo(t, z.s, z.dura_s, z.peso);
      if (k <= 0.001) return null;
      return (
        <path key={i} d={z.d} fill="none" stroke={z.color} strokeWidth={z.grosor} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray={k >= 1 ? undefined : '1 1'} strokeDashoffset={k >= 1 ? undefined : 1 - k} />
      );
    })}
  </svg>
);

const Cuadro: React.FC<{ d: AnimaticData; c: CuadroAnimatic; t: number }> = ({ d, c, t }) => (
  <AbsoluteFill>
    <Img src={ruta(d, c.svg)} style={{ width: '100%', height: '100%' }} />
    {(c.capas ?? []).map((capa) => <CapaAnimatic key={capa.svg} d={d} c={capa} t={t} />)}
    {c.trazos?.length ? <Trazos trazos={c.trazos} t={t} /> : null}
  </AbsoluteFill>
);

export const AnimaticShort: React.FC<{ data: AnimaticData }> = ({ data: d }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const total = duracionAnimatic(d);
  const inicios = d.cuadros.map((c) => Math.round(c.desde_s * fps));
  let i = 0;
  while (i + 1 < inicios.length && frame >= inicios[i + 1]) i++;
  const c = d.cuadros[i];
  // fundido de entrada (solo donde el JSON lo pide): el cuadro anterior queda debajo mientras el nuevo aparece
  const entra = c.entrada && i > 0 ? tramo(frame, inicios[i], c.entrada.cuadros, c.entrada.peso) : 1;
  // empalme con el cuadro 0: los últimos cuadros funden hacia él, para que el bucle no salte
  const empalme = tramo(frame, total - d.sello.empalme_c, d.sello.empalme_c, 'natural');

  return (
    <AbsoluteFill style={{ backgroundColor: '#15120F' }}>
      {entra < 1 ? <Cuadro d={d} c={d.cuadros[i - 1]} t={t} /> : null}
      <AbsoluteFill style={{ opacity: entra }}>
        <Cuadro d={d} c={c} t={t} />
      </AbsoluteFill>
      {empalme > 0 ? (
        <AbsoluteFill style={{ opacity: empalme }}>
          <Img src={ruta(d, d.empalme_svg)} style={{ width: '100%', height: '100%' }} />
        </AbsoluteFill>
      ) : null}
      {d.pistas.filter((p) => p.activa).map((p) => (
        <Audio key={`${p.tipo}-${p.src}`} src={ruta(d, p.src)} volume={lin(p.db)} />
      ))}
    </AbsoluteFill>
  );
};
