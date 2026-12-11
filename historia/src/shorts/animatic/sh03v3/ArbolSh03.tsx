import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { asienta, clamp, mix, tramo } from '../../../direction/anim';
import { FiltroTinta } from '../../../components/graficos/svg';
import { textura } from '../../../estilo/recursos';
import { TINTA, PLUMA } from '../../tinta/estilo';
import { FlechaFlujo } from '../../tinta/Flechas';
import { camaraEn, type Encuadre, type Pt } from '../../tinta/mundo/camara';
import { cerrada } from '../../tinta/Pluma';
import { Lima, LAVADO } from './Lima';
import { MapaVirreinato } from './MapaVirreinato';
import type { AnimaticData } from '../tipos';
import { B, ENCUADRES, FPS, MAPA, MOVIMIENTOS } from './beats';
import { Dibujo, Letrero, Trazo } from './Dibujo';
import {
  aMundo, BOLSA_CAJA, BOLSA_NUDO, bolsa, CANETE, CANETE_CAJA, canete, CONTORNO, CORREGIDOR, CORREGIDOR_CAJA, corregidor,
  FIGURA_CAJA, figura, figuraColoca, FILA, filaX, hilo, NUDO, PAPEL_MANO, SILLON, SILLON_CAJA, SILLON_PANEL, SILLON_REFLEJO,
  sillon, TRONCO, VARA, variacion, type Colocacion,
} from './piezas';

/**
 * sh03 · animatic V3 (plan_animacion.md, silla CONSTRUCTOR), bloque 1 versión b (`bloque1_v2_diseno.md`). Abre con el mapa
 * del virreinato del Perú (pantalla) que se acerca a Lima; el anillo de Lima se abre en medallón y deja ver el mundo: Lima de
 * fines del XVII de fondo y, encima, el árbol de tinta que se dibuja con la voz mientras la cámara recorre el mundo. El papel y
 * su grano quedan FIJOS en pantalla. Diseñado en 1080 × 1920 y escalado a la composición (540 × 960). Después del cuadro 449
 * queda el estado final del bloque. Mismo audio que el animatic V2 (voz a −16 LUFS, música temp y sfx de `sh03.json`).
 */
const W = 1080;
const H = 1920;
const MUNDO = { w: 1080, h: 2000 };
/** Sin banda (punto 2: el borde de la banda cortaba a Cañete y al sillón): el mundo ocupa todo el cuadro. Centro de proyección
 * local (540, 940), no el de `camara.ts` (880). */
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

/* ───────────── etiqueta del precio (pantalla, colgada de la cresta del sillón) ───────────── */
const ETIQUETA = { ojal: { dx: -200, dy: -66 }, tam: 44, ancho: 40 + 6.895 * 44 + 26 };
const Etiqueta: React.FC<{ f: number; cam: Encuadre; sale: number }> = ({ f, cam, sale }) => {
  if (sale >= 0.999) return null;
  const cresta = aPantalla(aMundo(SILLON, 516, 524), cam);
  const ojal = { x: cresta.x + ETIQUETA.ojal.dx, y: cresta.y + ETIQUETA.ojal.dy };
  // se mece una vez cuando la plata llega (ligero: amplitud chica, se apaga rápido)
  const llega = (B.plata + B.plataDura) / FPS;
  const ang = -4 + asienta(f / FPS, llega, 5, 9, 3.2);
  const w = ETIQUETA.ancho;
  return (
    <g opacity={1 - sale}>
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
/** punto 3: los hilos del cobro, el del centro primero y después hacia afuera (retrasos que se acortan) */
const HILOS = [
  { i: 3, r: 0 }, { i: 2, r: 3 }, { i: 4, r: 5 }, { i: 1, r: 7 }, { i: 5, r: 8 }, { i: 0, r: 10 }, { i: 6, r: 11 },
] as const;

const Mundo: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const t = f / FPS;
  const s = cam.s;
  // P1 · sillón: en «virrey» el panel del respaldo sube de sombra a luz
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
  // P8 · corregidor (su contorno se anuncia en valor medio mientras baja el tronco), P9 · vara
  const kCorr = tramo(f, B.corregidor, 16, 'natural');
  const kDestino = tramo(f, B.destino, 14, 'ligero');
  const kVara = tramo(f, B.vara, 8, 'ligero');
  const mano = aMundo(CORREGIDOR, PAPEL_MANO.x, PAPEL_MANO.y);
  // la flecha del cobro: del nudo (abajo, donde se juntarán los hilos de la fila) al papel del corregidor
  const kTributo = tramo(f, B.tributo, 12, 'natural');
  // P10 · contorno de la provincia: dos plumas desde arriba que se encuentran abajo (punto 5: sombra 5 px + cinta interior)
  const kCont = tramo(f, B.contorno, 15, 'ligero');
  const contorno = cerrada(CONTORNO, 1);
  const kNudo = tramo(f, B.hilos + 10, 6, 'ligero');
  return (
    <g>
      {/* P10 · provincia (debajo de las figuras) */}
      {kCont > 0.002 ? (
        <g>
          <defs>
            <clipPath id="sh3v3-provincia-dentro">
              <path d={contorno} />
            </clipPath>
            {kCont < 0.999 ? (
              <mask id="sh3v3-provincia" maskUnits="userSpaceOnUse" x={-200} y={600} width={1500} height={1500}>
                <path d={contorno} fill="none" stroke="#fff" strokeWidth={80 / s} pathLength={1} strokeDasharray={`${kCont / 2} ${1 - kCont} ${kCont / 2} 1`} />
              </mask>
            ) : null}
          </defs>
          <g mask={kCont < 0.999 ? 'url(#sh3v3-provincia)' : undefined}>
            <path d={contorno} fill="none" stroke={LAVADO.l3} strokeWidth={28 / s} clipPath="url(#sh3v3-provincia-dentro)" />
            <path d={contorno} fill="none" stroke={TINTA.sombra} strokeWidth={5 / s} strokeDasharray={`${18 / s} ${12 / s}`} strokeLinecap="round" />
          </g>
        </g>
      ) : null}

      {/* P7 · tronco (rama de arista): baja por la plaza y sale por la puerta de la muralla */}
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

      {/* punto 3 · el cobro agrupado: hilos finos de cada cabeza a un nudo, y UNA sola flecha hueca del nudo al papel */}
      {HILOS.map((h) => (
        <Trazo key={h.i} d={hilo(h.i)} k={tramo(f, B.hilos + h.r, 12, 'ligero')} ancho={3 / s} color={TINTA.sombra} />
      ))}
      {kNudo > 0.002 ? <circle cx={NUDO.x} cy={NUDO.y} r={(8 * kNudo) / s} fill={TINTA.tinta} /> : null}
      <FlechaFlujo id="sh3v3-plata-canete" desde={nudo} hasta={destino} sagita={46} k={kPlata} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
      <FlechaFlujo id="sh3v3-plata-tributo" desde={NUDO} hasta={mano} sagita={-38} k={kTributo} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
    </g>
  );
};

/* ───────────── rótulos anclados al mundo (tamaño de pantalla constante) ───────────── */
/** tres tamaños (bloque1_v2_diseno.md §4): 64 título del mapa · 52 cargo · 44 dato y nota */
const Rotulos: React.FC<{ f: number; cam: Encuadre; arribaSale: number }> = ({ f, cam, arribaSale }) => {
  const p = (x: number, y: number) => aPantalla({ x, y }, cam);
  const comerciante = p(150, 512);
  const virrey = p(600, 512);
  const corr = p(440, 1005);
  const trib = p(470, 1300);
  // «4 a 9 pesos al año» se escribe con la voz: «4» · «a 9» · «pesos al año» (fracciones medidas con fontTools)
  const kCifra = (0.612 / 8.868) * tramo(f, B.cifra4, 4, 'ligero')
    + ((2.348 - 0.612) / 8.868) * tramo(f, B.cifra9, 6, 'ligero')
    + ((8.868 - 2.348) / 8.868) * tramo(f, B.cifraPesos, 15, 'natural');
  return (
    <g>
      <Letrero id="sh3v3-canete" texto="un comerciante" x={comerciante.x} y={comerciante.y + 64} tam={44} em={7.849} halo
        k={tramo(f, B.caneteRotulo, 12, 'ligero')} sale={arribaSale} />
      <Letrero id="sh3v3-virrey" texto="virrey" x={virrey.x} y={virrey.y + 64} tam={44} em={3.468} ancla="middle" halo
        k={tramo(f, B.virrey, 8, 'ligero')} sale={arribaSale} />
      <Letrero id="sh3v3-corr" texto="corregidor" x={corr.x + 40} y={corr.y - 26} tam={52} em={5.75} halo k={tramo(f, B.corregidorRotulo, 10, 'ligero')} />
      <Letrero id="sh3v3-gob1" texto="gobernaba" x={corr.x + 40} y={corr.y + 30} tam={44} em={5.184} color={TINTA.sombra} halo
        k={tramo(f, B.gobernaba, 8, 'ligero')} />
      <Letrero id="sh3v3-gob2" texto="una provincia" x={corr.x + 40} y={corr.y + 80} tam={44} em={7.366} color={TINTA.sombra} halo
        k={tramo(f, B.gobernaba + 6, 9, 'ligero')} />
      <Letrero id="sh3v3-trib" texto="tributo" x={trib.x + 30} y={trib.y} tam={52} em={3.956} halo k={tramo(f, B.tributoRotulo, 8, 'ligero')} />
      <Letrero id="sh3v3-cifra" texto="4 a 9 pesos al año" x={trib.x + 30} y={trib.y + 60} tam={44} em={8.868} halo k={kCifra} />
    </g>
  );
};

/** T · el medallón: el anillo de Lima se abre y crece hasta cubrir el cuadro; su centro viaja de Lima al sillón (en E1) */
const irisEn = (f: number) => {
  const k = tramo(f, B.iris, B.irisDura, 'solemne');
  const sillon = aPantalla({ x: 600, y: 320 }, ENCUADRES.E1);
  return { k, x: mix(MAPA.pantalla.x, sillon.x, k), y: mix(MAPA.pantalla.y, sillon.y, k), r: mix(MAPA.anillo, 1530, k) };
};

export const ArbolSh03: React.FC<{ data: AnimaticData }> = ({ data: d }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = camaraEn(frame, ENCUADRES, MOVIMIENTOS, 'E1');
  const lin = (db: number) => Math.pow(10, db / 20);
  const iris = irisEn(frame);
  const conMapa = frame < B.iris + B.irisDura;
  const conMundo = frame >= B.iris;
  const enIris = conMapa && conMundo;
  // los rótulos de arriba (y la etiqueta) se van cuando el tronco ya bajó un tramo
  const arribaSale = tramo(frame, B.tronco + 18, 22, 'natural');
  const mundo = (
    <g>
      <g transform={`translate(${CENTRO_SH.x} ${CENTRO_SH.y}) scale(${cam.s.toFixed(5)}) translate(${(-cam.cx).toFixed(3)} ${(-cam.cy).toFixed(3)})`}>
        <Lima s={cam.s} />
        <g filter="url(#sh3v3-pluma)">
          <Mundo f={frame} cam={cam} />
        </g>
      </g>
      {/* lo que cuelga del mundo pero se lee a tamaño de pantalla */}
      <Etiqueta f={frame} cam={cam} sale={arribaSale} />
      <Rotulos f={frame} cam={cam} arribaSale={arribaSale} />
    </g>
  );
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
          {enIris ? (
            <clipPath id="sh3v3-iris">
              <circle cx={iris.x} cy={iris.y} r={iris.r} />
            </clipPath>
          ) : null}
        </defs>
        {conMapa ? <MapaVirreinato f={frame} /> : null}
        {conMundo ? (
          enIris ? (
            <g>
              <circle cx={iris.x} cy={iris.y} r={iris.r} fill={TINTA.papel} />
              <g clipPath="url(#sh3v3-iris)">{mundo}</g>
              <circle cx={iris.x} cy={iris.y} r={iris.r - 10} fill="none" stroke={TINTA.medio} strokeWidth={2} />
              <circle cx={iris.x} cy={iris.y} r={iris.r} fill="none" stroke={TINTA.tinta} strokeWidth={5} />
            </g>
          ) : mundo
        ) : null}
      </svg>
      {d.pistas.filter((p) => p.activa).map((p) => (
        <Audio key={`${p.tipo}-${p.src}`} src={staticFile(`${d.carpeta}/${p.src}`)} volume={lin(p.db)} />
      ))}
    </AbsoluteFill>
  );
};
