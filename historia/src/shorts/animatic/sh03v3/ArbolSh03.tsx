import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { asienta, clamp, impacto, mix, tramo } from '../../../direction/anim';
import { FiltroTinta } from '../../../components/graficos/svg';
import { textura } from '../../../estilo/recursos';
import { TINTA, PLUMA } from '../../tinta/estilo';
import { FlechaFlujo } from '../../tinta/Flechas';
import { camaraEn, type Encuadre, type Pt } from '../../tinta/mundo/camara';
import { cerrada } from '../../tinta/Pluma';
import type { AnimaticData } from '../tipos';
import { B, ENCUADRES, FPS, MOVIMIENTOS } from './beats';
import { Dibujo, Letrero, Trazo } from './Dibujo';
import {
  aMundo, BOLSA_CAJA, BOLSA_NUDO, bolsa, CANETE, CANETE_CAJA, canete, cabezaFila, CONTORNO, CORREGIDOR, CORREGIDOR_CAJA,
  corregidor, FIGURA_CAJA, figura, figuraColoca, FILA, filaX, PAPEL_MANO, SILLON, SILLON_CAJA, SILLON_PANEL, SILLON_REFLEJO,
  sillon, TRONCO, VARA, variacion, type Colocacion,
} from './piezas';

/**
 * sh03 · animatic V3 (plan_animacion.md, silla CONSTRUCTOR). Un solo lienzo: el árbol de tinta se dibuja con la voz y la
 * cámara recorre el mundo; el papel y su grano quedan FIJOS en pantalla (solo se mueve la tinta). Diseñado en 1080 × 1920 y
 * escalado a la composición (540 × 960, FLUJO_SHORTS §5.5). Por ahora: bloque 1 (cuadros 0–449, beats 0–13); después del 449
 * queda el estado final del bloque. Mismo audio que el animatic V2 (voz a −16 LUFS, música temp y sfx de `sh03.json`).
 */
const W = 1080;
const H = 1920;
const MUNDO = { w: 1080, h: 2000 };
/**
 * Banda del mundo en pantalla, con 30 px de difuminado en cada borde. Más ancha que la del plan (420–1340 → 400–1480): con la
 * del plan el 40 % de abajo del teléfono quedaba vacío (render 1). Su centro (940) no es el de `camara.ts` (880): por eso la
 * proyección es local.
 */
const BANDA = { y0: 400, y1: 1480, borde: 30 };
const CENTRO_SH = { x: 540, y: 940 };
const aPantalla = (p: Pt, c: Encuadre): Pt => ({ x: (p.x - c.cx) * c.s + CENTRO_SH.x, y: (p.y - c.cy) * c.s + CENTRO_SH.y });

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mezcla = (a: string, b: string, k: number) => {
  const [p, q] = [hex(a), hex(b)];
  return `rgb(${p.map((v, i) => Math.round(mix(v, q[i], clamp(k)))).join(', ')})`;
};
const matriz = (c: Colocacion) => `matrix(${c.ex} 0 0 ${c.ey} ${c.tx} ${c.ty})`;
/** de pantalla al mundo con un encuadre quieto (para colocar en el mundo algo que se ancla a un rótulo de pantalla) */
const aMundoDesde = (p: Pt, e: Encuadre): Pt => ({ x: (p.x - CENTRO_SH.x) / e.s + e.cx, y: (p.y - CENTRO_SH.y) / e.s + e.cy });

/* ───────────── regla de tinta (capa de pantalla, arriba) ───────────── */
const Regla: React.FC<{ f: number }> = ({ f }) => {
  const sale = tramo(f, B.reglaSale, 18, 'natural');
  if (f < B.disco - 6 || sale >= 1) return null;
  const t = f / FPS;
  // el disco cae (tenso) y toca la línea en «1696» (c 29, el tic); se aplasta apenas, como papel
  const cae = tramo(f, B.disco - 6, 6, 'tenso');
  const golpe = impacto(t, B.disco / FPS, 0.06);
  const linea = tramo(f, B.regla + 2, 15, 'ligero');
  const tope = tramo(f, B.regla + 15, 4, 'ligero');
  const anillo = tramo(f, B.regla + 5, 9, 'ligero');
  return (
    <g opacity={1 - sale}>
      <Trazo d="M136 330 L896 330" k={linea} ancho={4} />
      <Trazo d="M896 316 L896 344" k={tope} ancho={4} />
      <g transform={`translate(136 ${mix(250, 330, cae) + 15}) scale(${golpe.sx} ${golpe.sy}) translate(-136 -15)`}>
        <circle cx={136} cy={0} r={15} fill={TINTA.tinta} />
      </g>
      <Trazo d="M166 330 A30 30 0 1 1 154.6 306.5" k={anillo} ancho={5} />
      <Letrero id="sh3v3-r1696" texto="1696 · Perú, virreinato" x={104} y={278} tam={44} em={11.83} k={tramo(f, B.reglaRotulo, 14, 'ligero')} />
    </g>
  );
};

/* ───────────── etiqueta del precio (pantalla, colgada de la cresta del sillón) ───────────── */
const ETIQUETA = { ojal: { dx: -200, dy: -66 }, tam: 42, ancho: 40 + 6.89 * 42 + 26 };
const Etiqueta: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const cresta = aPantalla(aMundo(SILLON, 516, 524), cam);
  const ojal = { x: cresta.x + ETIQUETA.ojal.dx, y: cresta.y + ETIQUETA.ojal.dy };
  // se mece una vez cuando la plata llega (ligero: amplitud chica, se apaga rápido)
  const llega = (B.plata + B.plataDura) / FPS;
  const ang = -4 + asienta(f / FPS, llega, 5, 9, 3.2);
  const w = ETIQUETA.ancho;
  return (
    <g>
      <path d={`M${cresta.x} ${cresta.y} Q${cresta.x - 40} ${ojal.y - 10} ${ojal.x} ${ojal.y}`} fill="none" stroke={TINTA.tinta} strokeWidth={3} />
      <g transform={`translate(${ojal.x} ${ojal.y}) rotate(${ang})`}>
        <path d={`M-4 0 L20 -36 L${w} -36 L${w} 36 L20 36 Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={14} cy={0} r={6} fill={TINTA.papel} stroke={TINTA.tinta} strokeWidth={2.5} />
        <text x={36} y={15} fontFamily='"HA Maquina", monospace' fontSize={ETIQUETA.tam} fill={TINTA.tinta}>250 000 pesos</text>
      </g>
    </g>
  );
};

/* ───────────── el mundo (bajo la cámara) ───────────── */
const Mundo: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const t = f / FPS;
  const s = cam.s;
  // P1 · sillón: dibujado desde el cuadro 0; en «virrey» el panel del respaldo sube de sombra a luz
  const luz = tramo(f, B.asiento, 10, 'natural');
  // P5 · Cañete y su bolsa
  const kCanete = tramo(f, B.canete, 18, 'natural');
  const kBolsa = tramo(f, B.bolsa, 10, 'natural');
  const bolsaY = -60 * (1 - tramo(f, B.bolsa, 8, 'tenso')) + asienta(t, (B.bolsa + 8) / FPS, -8, 22, 9);
  // P6 · la plata de Cañete: de la bolsa a la etiqueta del precio (el destino se calcula con E1 quieto, bajo el ojal)
  const nudo = aMundo(CANETE, BOLSA_NUDO.x, BOLSA_NUDO.y);
  const etiqueta = aPantalla(aMundo(SILLON, 516, 524), ENCUADRES.E1);
  const destino = aMundoDesde({ x: etiqueta.x - 20, y: etiqueta.y + ETIQUETA.ojal.dy + 52 }, ENCUADRES.E1);
  const kPlata = tramo(f, B.plata, B.plataDura, 'pesado');
  // P7 · el tronco baja con la cámara (mismo tramo y mismo peso que el movimiento E1 → E3)
  const kTronco = tramo(f, B.tronco, B.troncoDura, 'solemne');
  // P8 · corregidor, P9 · vara, y la primera plata del tributo (sale de donde va a estar la figura 6 de la fila)
  const kCorr = tramo(f, B.corregidor, 16, 'natural');
  // el destino se anuncia antes de llegar (CLAUDE §4): mientras baja el tronco, su contorno en valor medio; el dibujo lo tapa
  const kDestino = tramo(f, B.destino, 14, 'ligero');
  const kVara = tramo(f, B.vara, 8, 'ligero');
  const mano = aMundo(CORREGIDOR, PAPEL_MANO.x, PAPEL_MANO.y);
  const kTributo = tramo(f, B.tributo, 12, 'natural');
  // P10 · contorno de la provincia: dos plumas desde arriba que se encuentran abajo
  const kCont = tramo(f, B.contorno, 15, 'ligero');
  const contorno = cerrada(CONTORNO, 1);
  return (
    <g>
      {/* P10 · provincia (debajo de todo: es el campo, valor medio y discontinuo) */}
      {kCont > 0.002 ? (
        <g>
          {kCont < 0.999 ? (
            <defs>
              <mask id="sh3v3-provincia" maskUnits="userSpaceOnUse" x={-200} y={600} width={1500} height={1500}>
                <path d={contorno} fill="none" stroke="#fff" strokeWidth={40 / s} pathLength={1} strokeDasharray={`${kCont / 2} ${1 - kCont} ${kCont / 2} 1`} />
              </mask>
            </defs>
          ) : null}
          <path d={contorno} fill="none" stroke={TINTA.medio} strokeWidth={3 / s} strokeDasharray={`${16 / s} ${12 / s}`} strokeLinecap="round"
            mask={kCont < 0.999 ? 'url(#sh3v3-provincia)' : undefined} />
        </g>
      ) : null}

      {/* P7 · tronco (rama de arista) */}
      <Trazo d={TRONCO} k={kTronco} ancho={6 / s} />

      {/* P1 · sillón */}
      <g transform={matriz(SILLON)}>
        <Dibujo id="sh3v3-sillon" elems={sillon} k={1} esc={s * SILLON.ey} caja={SILLON_CAJA}
          rellenos={{ [SILLON_PANEL]: mezcla(TINTA.sombra, TINTA.luz, luz) }} />
        <path d={SILLON_REFLEJO} fill={TINTA.medio} opacity={0.55 * (1 - luz)} />
      </g>

      {/* P5 · Cañete y su bolsa */}
      <g transform={matriz(CANETE)}>
        <Dibujo id="sh3v3-canete" elems={canete} k={kCanete} esc={s * CANETE.ey} caja={CANETE_CAJA} />
        <g transform={`translate(0 ${bolsaY})`}>
          <Dibujo id="sh3v3-bolsa" elems={bolsa} k={kBolsa} esc={s * CANETE.ey} caja={BOLSA_CAJA} />
        </g>
      </g>

      {/* P8 · corregidor y P9 · vara */}
      <g transform={matriz(CORREGIDOR)}>
        {kDestino > 0.002 && kCorr < 0.999 ? (
          <g opacity={1 - kCorr}>
            {[corregidor[1].d, corregidor[4].d].map((d, i) => <Trazo key={i} d={d} k={kDestino} ancho={3 / (s * CORREGIDOR.ey)} color={TINTA.medio} />)}
          </g>
        ) : null}
        <Dibujo id="sh3v3-corregidor" elems={corregidor} k={kCorr} esc={s * CORREGIDOR.ey} caja={CORREGIDOR_CAJA} />
        <Trazo d={`M${VARA.x} ${VARA.y0} L${VARA.x} ${VARA.y1}`} k={kVara} ancho={8 / (s * CORREGIDOR.ey)} />
        {kVara > 0.002 ? (
          <circle cx={VARA.x} cy={VARA.perilla} r={10.5} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4 / (s * CORREGIDOR.ey)}
            opacity={clamp(kVara * 4)} />
        ) : null}
      </g>

      {/* P11 · la fila: 7 adultos que se dibujan y se asientan de izquierda a derecha */}
      {B.filaRetrasos.map((r, i) => {
        const desde = B.fila + r;
        const k = tramo(f, desde, 10, 'natural');
        if (k <= 0.002) return null;
        const v = variacion(i);
        const caer = -26 * (1 - tramo(f, desde, 7, 'tenso')) + asienta(t, (desde + 7) / FPS, -4, 22, 10);
        const c = figuraColoca(i);
        return (
          <g key={i} transform={`translate(0 ${caer}) rotate(${v.inclina} ${filaX(i)} ${FILA.pie}) translate(${filaX(i)} 0) scale(${v.ancho} 1) translate(${-filaX(i)} 0)`}>
            <g transform={matriz(c)}>
              <Dibujo id={`sh3v3-fila-${i}`} elems={figura(TINTA.medio)} k={k} esc={s * c.ey} caja={FIGURA_CAJA} />
            </g>
          </g>
        );
      })}

      {/* P6 · flechas de plata (huecas: luz con contorno de tinta). Todas suben. */}
      <FlechaFlujo id="sh3v3-plata-canete" desde={nudo} hasta={destino} sagita={46} k={kPlata} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
      <FlechaFlujo id="sh3v3-plata-tributo" desde={cabezaFila(5)} hasta={mano} sagita={-38} k={kTributo} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={16} escala={1 / s} lienzo={MUNDO} />
      {ABANICO.map((a) => (
        <FlechaFlujo key={a.i} id={`sh3v3-plata-fila-${a.i}`} desde={cabezaFila(a.i)} hasta={a.hasta} sagita={a.sagita}
          k={tramo(f, B.abanico + a.retraso, 10, 'ligero')} color={TINTA.tinta} relleno={TINTA.luz} contorno={3} anchoCinta={12}
          escala={1 / s} lienzo={MUNDO} />
      ))}
    </g>
  );
};

/** beat 12: la del centro primero, después hacia afuera (retrasos que se acortan); cada punta llega a un lugar distinto */
const ABANICO = [
  { i: 3, retraso: 0, hasta: { x: 322, y: 1262 }, sagita: 8 },
  { i: 2, retraso: 3, hasta: { x: 286, y: 1272 }, sagita: 20 },
  { i: 4, retraso: 5, hasta: { x: 358, y: 1270 }, sagita: -16 },
  { i: 1, retraso: 7, hasta: { x: 250, y: 1286 }, sagita: 28 },
  { i: 6, retraso: 9, hasta: { x: 396, y: 1282 }, sagita: -30 },
  { i: 0, retraso: 10, hasta: { x: 214, y: 1302 }, sagita: 36 },
]

/* ───────────── rótulos anclados al mundo (tamaño de pantalla constante) ───────────── */
const Rotulos: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const p = (x: number, y: number) => aPantalla({ x, y }, cam);
  const arribaSale = tramo(f, B.rotulosArribaSalen, 4, 'ligero');
  const canete = p(220, 512);
  const virrey = p(600, 512);
  const corr = p(440, 905);
  const trib = p(520, 1300);
  // «4 a 9 pesos al año» se escribe con la voz: «4» · «a 9» · «pesos al año» (fracciones medidas con fontTools)
  const kCifra = (0.612 / 8.868) * tramo(f, B.cifra4, 4, 'ligero')
    + ((2.348 - 0.612) / 8.868) * tramo(f, B.cifra9, 6, 'ligero')
    + ((8.868 - 2.348) / 8.868) * tramo(f, B.cifraPesos, 15, 'natural');
  return (
    <g>
      <Letrero id="sh3v3-canete" texto="el conde de Cañete" x={canete.x - 120} y={canete.y + 72} tam={42} em={9.4}
        k={tramo(f, B.caneteRotulo, 12, 'ligero')} sale={arribaSale} />
      <Letrero id="sh3v3-virrey" texto="virrey" x={virrey.x} y={virrey.y + 72} tam={44} em={3.47} ancla="middle"
        k={tramo(f, B.virrey, 8, 'ligero')} sale={arribaSale} />
      <Letrero id="sh3v3-corr" texto="corregidor" x={corr.x + 40} y={corr.y - 26} tam={52} em={5.75} k={tramo(f, B.corregidorRotulo, 10, 'ligero')} />
      <Letrero id="sh3v3-gob1" texto="gobernaba" x={corr.x + 40} y={corr.y + 24} tam={38} em={5.18} color={TINTA.sombra}
        k={tramo(f, B.gobernaba, 8, 'ligero')} />
      <Letrero id="sh3v3-gob2" texto="una provincia" x={corr.x + 40} y={corr.y + 66} tam={38} em={7.37} color={TINTA.sombra}
        k={tramo(f, B.gobernaba + 6, 9, 'ligero')} />
      <Letrero id="sh3v3-trib" texto="tributo" x={trib.x + 30} y={trib.y} tam={44} em={3.96} k={tramo(f, B.tributoRotulo, 8, 'ligero')} />
      <Letrero id="sh3v3-cifra" texto="4 a 9 pesos al año" x={trib.x + 30} y={trib.y + 54} tam={40} em={8.868} k={kCifra} />
    </g>
  );
};

export const ArbolSh03: React.FC<{ data: AnimaticData }> = ({ data: d }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = camaraEn(frame, ENCUADRES, MOVIMIENTOS, 'E0');
  const g0 = (BANDA.borde / (BANDA.y1 - BANDA.y0)).toFixed(4);
  const g1 = (1 - BANDA.borde / (BANDA.y1 - BANDA.y0)).toFixed(4);
  const lin = (db: number) => Math.pow(10, db / 20);
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      {/* el papel y su grano, fijos en pantalla: la cámara no los mueve */}
      <Img src={textura.papel} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.16, mixBlendMode: 'multiply' }} />
      <Img src={textura.grano(0)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.06, mixBlendMode: 'multiply' }} />
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <FiltroTinta id="sh3v3-pluma" fuerza={PLUMA.fuerza} />
          <filter id="sh3v3-contacto" x="-30%" y="-200%" width="160%" height="500%">
            <feGaussianBlur stdDeviation={9} />
          </filter>
          <linearGradient id="sh3v3-banda-g" gradientUnits="userSpaceOnUse" x1={0} y1={BANDA.y0} x2={0} y2={BANDA.y1}>
            <stop offset={0} stopColor="#fff" stopOpacity={0} />
            <stop offset={g0} stopColor="#fff" stopOpacity={1} />
            <stop offset={g1} stopColor="#fff" stopOpacity={1} />
            <stop offset={1} stopColor="#fff" stopOpacity={0} />
          </linearGradient>
          <mask id="sh3v3-banda" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={BANDA.y0} width={W} height={BANDA.y1 - BANDA.y0} fill="url(#sh3v3-banda-g)" />
          </mask>
        </defs>
        <g mask="url(#sh3v3-banda)">
          <g transform={`translate(${CENTRO_SH.x} ${CENTRO_SH.y}) scale(${cam.s.toFixed(5)}) translate(${(-cam.cx).toFixed(3)} ${(-cam.cy).toFixed(3)})`}>
            <g filter="url(#sh3v3-pluma)">
              <Mundo f={frame} cam={cam} />
            </g>
          </g>
          {/* lo que cuelga del mundo pero se lee a tamaño de pantalla */}
          <Etiqueta f={frame} cam={cam} />
          <Rotulos f={frame} cam={cam} />
        </g>
        <Regla f={frame} />
      </svg>
      {d.pistas.filter((p) => p.activa).map((p) => (
        <Audio key={`${p.tipo}-${p.src}`} src={staticFile(`${d.carpeta}/${p.src}`)} volume={lin(p.db)} />
      ))}
    </AbsoluteFill>
  );
};
