import { AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { asienta, clamp, impacto, mix, tramo } from '../../../direction/anim';
import { FiltroTinta } from '../../../components/graficos/svg';
import { Sfx } from '../../../components/audio/Sfx';
import { fuente } from '../../../estilo/fuentes';
import { textura } from '../../../estilo/recursos';
import { TINTA, PLUMA } from '../../tinta/estilo';
import { FlechaFlujo, puntosCurva } from '../../tinta/Flechas';
import { camaraEn, type Encuadre, type Pt } from '../../tinta/mundo/camara';
import { cerrada } from '../../tinta/Pluma';
import { LAVADO, Lima } from './Lima';
import { MapaVirreinato } from './MapaVirreinato';
import { B, ENCUADRES, FPS, MAPA, MOVIMIENTOS } from './beats';
import { Dibujo, Letrero, Trazo } from './Dibujo';
import {
  aMundo, BOLSA_CAJA, BOLSA_NUDO, bolsa, CANETE, CANETE_CAJA, canete, CONTORNO, corona, CORONA_CAJA, CORONA_EN, CORREGIDOR,
  CORREGIDOR_CAJA, corregidor, FIGURA_CAJA, figura, figuraColoca, FILA, filaX, hilo, NUDO, PAPEL_MANO, RAMA_CORONA,
  SILLON, SILLON_CAJA, SILLON_PANEL, SILLON_REFLEJO, sillon, TRONCO, VARA, variacion, type Colocacion,
} from './piezas';

/**
 * sh03 · animatic V3 con la voz final (plan_animacion_v3.md; bloques 1 y 2 en `videos/shorts/ep1/sh03/v3/b1b2.md`). Abre con el
 * mapa del virreinato que se acerca a Lima; el anillo de Lima se abre en medallón y deja ver el mundo: Lima de fines del XVII de
 * fondo y, encima, el árbol de tinta que se arma una vez con la voz (sillón, comerciante, corona, tronco, corregidor) y después
 * se enciende, se recorre y se marca. El papel y su grano quedan FIJOS en pantalla. Diseñado en 1080 × 1920 y escalado a la
 * composición (540 × 960).
 */
const W = 1080;
const H = 1920;
const MUNDO = { w: 1080, h: 2000 };
/** Centro de proyección local (540, 940), no el de `camara.ts` (880): el mundo ocupa todo el cuadro. */
export const CENTRO_SH = { x: 540, y: 940 };
const aPantalla = (p: Pt, c: Encuadre): Pt => ({ x: (p.x - c.cx) * c.s + CENTRO_SH.x, y: (p.y - c.cy) * c.s + CENTRO_SH.y });
/** de pantalla al mundo con un encuadre quieto (para anclar al mundo algo que se diseñó en un encuadre de pantalla) */
const aMundoDesde = (p: Pt, e: Encuadre): Pt => ({ x: (p.x - CENTRO_SH.x) / e.s + e.cx, y: (p.y - CENTRO_SH.y) / e.s + e.cy });

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mezcla = (a: string, b: string, k: number) => {
  const [p, q] = [hex(a), hex(b)];
  return `rgb(${p.map((v, i) => Math.round(mix(v, q[i], clamp(k)))).join(', ')})`;
};
const matriz = (c: Colocacion) => `matrix(${c.ex} 0 0 ${c.ey} ${c.tx} ${c.ty})`;
/** salida de un rótulo: `micro` (4 c, ligero) */
const sale = (f: number, desde: number) => tramo(f, desde, 4, 'ligero');

/* ───────────── etiqueta del precio (pantalla, colgada de la cresta del sillón) ───────────── */
/**
 * V3: el ojal va en el extremo derecho y el cuerpo cuelga hacia la izquierda, así el aire sobre la cresta queda libre para la
 * rama que baja de la corona (B2). Cuelga EN BLANCO desde que se ve (A5) y «250 000 pesos» se escribe con la voz (A7).
 */
const ETIQUETA = { ojal: { dx: -60, dy: -78 }, tam: 44, em: 6.895, ang: 4 };
const ETQ_ANCHO = 26 + ETIQUETA.em * ETIQUETA.tam + 34;
/** fracciones del ancho de «250 000 pesos» (fontTools sobre Special Elite): «250» 1,722 em · «250 000» 3,848 em · total 6,895 */
const escritoPrecio = (f: number) =>
  (1.722 / 6.895) * tramo(f, B.cifra250, 20, 'ligero')
  + ((3.848 - 1.722) / 6.895) * tramo(f, B.cifra000, 5, 'ligero')
  + ((6.895 - 3.848) / 6.895) * tramo(f, B.cifraPesos, 9, 'ligero');
/** la punta de la flecha de plata: el borde de abajo de la etiqueta, a la mitad (calculado en E1, quieto) */
const ojalEn = (cam: Encuadre) => {
  const cresta = aPantalla(aMundo(SILLON, 516, 524), cam);
  return { cresta, ojal: { x: cresta.x + ETIQUETA.ojal.dx, y: cresta.y + ETIQUETA.ojal.dy } };
};
const PLATA_DESTINO = (() => {
  const { ojal } = ojalEn(ENCUADRES.E1);
  const a = (ETIQUETA.ang * Math.PI) / 180, lx = -ETQ_ANCHO / 2, ly = 36 + 8;
  return aMundoDesde({ x: ojal.x + lx * Math.cos(a) - ly * Math.sin(a), y: ojal.y + lx * Math.sin(a) + ly * Math.cos(a) }, ENCUADRES.E1);
})();

const Etiqueta: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const { cresta, ojal } = ojalEn(cam);
  // se mece una vez cuando la bolsa se vacía («pesos»): amplitud chica, se apaga rápido
  const ang = ETIQUETA.ang + asienta(f / FPS, B.desinfla / FPS, 4, 9, 3.4);
  const w = ETQ_ANCHO;
  const k = escritoPrecio(f);
  // aparece cuando el medallón ya la contiene entera (antes la recortaba su borde)
  const aparece = tramo(f, B.etiqueta, 8, 'ligero');
  if (aparece <= 0.002) return null;
  return (
    <g opacity={aparece}>
      <path d={`M${cresta.x} ${cresta.y} Q${cresta.x - 8} ${ojal.y + 30} ${ojal.x} ${ojal.y}`} fill="none" stroke={TINTA.tinta} strokeWidth={3} />
      <g transform={`translate(${ojal.x} ${ojal.y}) rotate(${ang.toFixed(3)})`}>
        <path d={`M4 0 L-20 -36 L${-w} -36 L${-w} 36 L-20 36 Z`} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={-14} cy={0} r={6} fill={TINTA.papel} stroke={TINTA.tinta} strokeWidth={2.5} />
        {k > 0.002 ? (
          <g>
            <defs>
              <clipPath id="sh3v3-precio">
                <rect x={-w + 20} y={-40} width={(ETIQUETA.em * ETIQUETA.tam + 12) * k} height={80} />
              </clipPath>
            </defs>
            <text x={-w + 26} y={15} fontFamily={fuente.maquina} fontSize={ETIQUETA.tam} fill={TINTA.tinta} clipPath="url(#sh3v3-precio)">250 000 pesos</text>
          </g>
        ) : null}
      </g>
    </g>
  );
};

/* ───────────── las dos fichas del cargo de virrey (plan §2.1): diseñadas en E2, ancladas al mundo, a tamaño de pantalla ───────────── */
const FICHA = { w: 604, h: 140, tam: 44 };
const FICHAS = [
  { id: 1, x: 332, y: 224, rot: -1.5, l1: 'Comprado a la Corona', l2: '1696', cae: B.ficha1 },
  { id: 2, x: 332, y: 380, rot: 1, l1: 'Premio del rey', l2: 'Castelldosrius, 1702', cae: B.ficha2 },
].map((fi) => ({ ...fi, mundo: aMundoDesde({ x: fi.x, y: fi.y }, ENCUADRES.E2) }));

const Fichas: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const t = f / FPS;
  return (
    <g>
      {FICHAS.map((fi) => {
        const p = aPantalla(fi.mundo, cam);
        const chinche = { x: p.x + FICHA.w / 2, y: p.y + 22 };
        // la chinche entra con su ficha: se clava en el cuadro en que la ficha toca
        const kChinche = tramo(f, fi.cae - 2, 4, 'tenso');
        // cae desde 40 px arriba (tenso, 6 c) y toca en su beat; se aplasta como papel desde la chinche
        const cae = tramo(f, fi.cae - 6, 6, 'tenso');
        const g = impacto(t, fi.cae / FPS, 0.025);
        const visible = f >= fi.cae - 6;
        return (
          <g key={fi.id}>
            {visible ? (
              <g transform={`translate(${chinche.x} ${chinche.y - 40 * (1 - cae)}) rotate(${fi.rot}) scale(${g.sx.toFixed(4)} ${g.sy.toFixed(4)}) translate(${-FICHA.w / 2} -22)`}>
                <rect x={4} y={4} width={FICHA.w} height={FICHA.h} fill={TINTA.sombra} opacity={0.35} />
                <rect x={0} y={0} width={FICHA.w} height={FICHA.h} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={3} />
                <text x={24} y={74} fontFamily={fuente.maquina} fontSize={FICHA.tam} fill={TINTA.tinta}>{fi.l1}</text>
                <text x={24} y={122} fontFamily={fuente.maquina} fontSize={FICHA.tam} fill={TINTA.sombra}>{fi.l2}</text>
              </g>
            ) : null}
            {/* la chinche: se clava con la ficha y queda encima */}
            {kChinche > 0.002 ? (
              <g transform={`translate(${chinche.x} ${chinche.y}) scale(${mix(1.8, 1, kChinche).toFixed(3)})`} opacity={clamp(kChinche * 3)}>
                <circle cx={2} cy={3} r={8} fill={TINTA.sombra} opacity={0.4} />
                <circle cx={0} cy={0} r={8} fill={TINTA.tinta} />
                <circle cx={-2.5} cy={-2.5} r={2.5} fill={TINTA.medio} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/* ───────────── el mundo (bajo la cámara) ───────────── */
/** los hilos del cobro, el del centro primero y después hacia afuera (retrasos que se acortan) */
const HILOS = [
  { i: 3, r: 0 }, { i: 2, r: 3 }, { i: 4, r: 5 }, { i: 1, r: 7 }, { i: 5, r: 8 }, { i: 0, r: 10 }, { i: 6, r: 11 },
] as const;
/* ───────────── el puente (A9–A13): la plata sube, vuelve y crece; la ponen los de abajo ───────────── */
/** la bolsa que vuelve: sale del asiento del sillón (base en el borde del asiento) y baja al suelo, delante del comerciante */
const VUELVE_DE = { x: 600, y: 367 };
const VUELVE_A = { x: 360, y: 660 };
const VUELVE_SAGITA = -110;
const VUELVE_CAMINO = puntosCurva(VUELVE_DE, VUELVE_A, VUELVE_SAGITA);
/** la bolsa dibujada en su base (450, 1300) a escala de Cañete (0,52) */
const BOLSA_ESC = 0.52;
/** los funcionarios de abajo: el corregidor (reflejado) a escala 0,5, con el sombrero en y 880, fuera de la muralla */
const FUNC_X = [300, 600, 900] as const;
const FUNC_Y = 880;
const funcColoca = (x: number): Colocacion => ({ tx: x + 0.5 * 516, ty: FUNC_Y - 0.5 * 615, ex: -0.5, ey: 0.5 });
/** las flechas de plata: de encima de cada sombrero a debajo de «virrey» */
const SUBE = FUNC_X.map((x, i) => ({ desde: { x, y: FUNC_Y - 22 }, hasta: { x: 540 + 60 * i, y: 592 }, sagita: [24, 0, -24][i] }));

const Mundo: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const t = f / FPS;
  const s = cam.s;
  // A8 · sillón: en «virrey» el panel del respaldo sube de sombra a luz
  const luz = tramo(f, B.asiento, 10, 'natural');
  // A6 · Cañete y su bolsa (cae y se asienta)
  const kCanete = tramo(f, B.canete, B.caneteDura, 'natural');
  const kBolsa = tramo(f, B.bolsa, 10, 'natural');
  const bolsaY = -60 * (1 - tramo(f, B.bolsa, 8, 'tenso')) + asienta(t, (B.bolsa + 8) / FPS, -8, 22, 9);
  // A7 · en «pesos» la bolsa se desinfla (se aplasta hacia su base y se ensancha un poco: el área baja, es una bolsa que se vacía)
  const kVacia = tramo(f, B.desinfla, 10, 'natural');
  const bx = mix(1, 1.12, kVacia), by = mix(1, 0.62, kVacia);
  const nudoSrc = { x: BOLSA_NUDO.x, y: 1300 - (1300 - BOLSA_NUDO.y) * by };
  const nudo = aMundo(CANETE, nudoSrc.x, nudoSrc.y + bolsaY);
  const kPlata = tramo(f, B.plata, B.plataDura, 'pesado');
  // A10–A11 · la bolsa que espera recuperar: punteada en el asiento («esperaba»), baja al comerciante por su flecha
  // («recuperar», pesado 20 c) y crece ×1,8 en «más» (natural 12 c, se pasa y vuelve)
  const kVuelve = tramo(f, B.vuelve, 10, 'ligero');
  const kViaja = tramo(f, B.viaja, B.viajaDura, 'pesado');
  const enCamino = VUELVE_CAMINO[Math.round(kViaja * (VUELVE_CAMINO.length - 1))];
  const crece = 1 + 0.8 * tramo(f, B.mas, 12, 'natural') + asienta(t, (B.mas + 12) / FPS, 0.06, 18, 8) * tramo(f, B.mas, 12, 'natural');
  // A12 · los funcionarios y sus flechas; A13 · el puente se apaga mientras la cámara sube (M2)
  const kPuenteSale = tramo(f, B.puenteSale, 20, 'natural');
  // C1 · el tronco: del pie del sillón al corregidor, entero mientras la cámara baja (mismo peso que M3; la punta llega al frenar)
  const kTronco = tramo(f, B.tronco, B.troncoDura, 'solemne');
  // B2 · la corona y su rama
  const kCorona = tramo(f, B.corona, 12, 'natural');
  const kRama = tramo(f, B.rama, 10, 'ligero');
  // C1–C2 · corregidor: su contorno se anuncia punteado al final de M3; se dibuja con «corregidor»; la vara y el papel con él
  const kCorr = tramo(f, B.corregidor, 10, 'natural');
  const kDestino = tramo(f, B.destino, 14, 'ligero');
  const kVara = tramo(f, B.corregidor + 4, 8, 'ligero');
  const kCoronita = tramo(f, B.coronita, 6, 'ligero');
  const mano = aMundo(CORREGIDOR, PAPEL_MANO.x, PAPEL_MANO.y);
  const kTributo = tramo(f, B.tributo, 14, 'natural');
  // C4 · contorno de la provincia: dos plumas desde arriba que se encuentran abajo (sombra 5 px + cinta interior)
  const kCont = tramo(f, B.contorno, 20, 'ligero');
  const contorno = cerrada(CONTORNO, 1);
  const kNudo = tramo(f, B.hilos + 10, 6, 'ligero');
  const perilla = aMundo(CORREGIDOR, VARA.x, VARA.perilla);
  return (
    <g>
      {/* C4 · provincia (debajo de las figuras) */}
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

      {/* C1 · tronco (rama de arista) */}
      <Trazo d={TRONCO} k={kTronco} ancho={5 / s} />

      {/* B2 · la rama de la corona al respaldo y la corona */}
      <Trazo d={RAMA_CORONA} k={kRama} ancho={4 / s} />
      <g transform={`translate(${CORONA_EN.x} ${CORONA_EN.y})`}>
        <Dibujo id="sh3v3-corona" elems={corona} k={kCorona} esc={s} caja={CORONA_CAJA} />
      </g>

      {/* P8 · sillón */}
      <g transform={matriz(SILLON)}>
        <Dibujo id="sh3v3-sillon" elems={sillon} k={1} esc={s * SILLON.ey} caja={SILLON_CAJA}
          rellenos={{ [SILLON_PANEL]: mezcla(TINTA.sombra, TINTA.luz, luz) }} />
        <path d={SILLON_REFLEJO} fill={TINTA.medio} opacity={0.55 * (1 - luz)} />
      </g>

      {/* P4 · Cañete y su bolsa */}
      <g transform={matriz(CANETE)}>
        <Dibujo id="sh3v3-canete" elems={canete} k={kCanete} esc={s * CANETE.ey} caja={CANETE_CAJA} />
        <g transform={`translate(0 ${bolsaY}) translate(${BOLSA_NUDO.x} 1300) scale(${bx.toFixed(4)} ${by.toFixed(4)}) translate(${-BOLSA_NUDO.x} -1300)`}>
          <Dibujo id="sh3v3-bolsa" elems={bolsa} k={kBolsa} esc={s * CANETE.ey * Math.sqrt(bx * by)} caja={BOLSA_CAJA} />
        </g>
      </g>

      {/* A9–A13 · el puente: funcionarios, su plata que sube al virrey y la bolsa que vuelve al comerciante */}
      {kPuenteSale < 0.999 ? (
        <g opacity={1 - kPuenteSale}>
          {FUNC_X.map((x, i) => {
            const k = tramo(f, B.funcionarios + B.funcionariosRetrasos[i], 12, 'natural');
            const c = funcColoca(x);
            return (
              <g key={i} transform={matriz(c)}>
                <Dibujo id={`sh3v3-func-${i}`} elems={corregidor} k={k} esc={s * c.ey} caja={CORREGIDOR_CAJA} />
              </g>
            );
          })}
          {SUBE.map((a, i) => (
            <FlechaFlujo key={i} id={`sh3v3-sube-${i}`} desde={a.desde} hasta={a.hasta} sagita={a.sagita}
              k={tramo(f, B.subePlata + 3 * i, B.subePlataDura, 'pesado')} color={TINTA.tinta} relleno={TINTA.luz}
              contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
          ))}
          <FlechaFlujo id="sh3v3-vuelve" desde={{ x: VUELVE_DE.x, y: VUELVE_DE.y - 40 }} hasta={VUELVE_CAMINO[78]}
            sagita={VUELVE_SAGITA * 0.8} k={kViaja} color={TINTA.sombra} relleno={TINTA.papel} contorno={3} anchoCinta={12}
            escala={1 / s} lienzo={MUNDO} punteada />
        </g>
      ) : null}
      {kVuelve > 0.002 ? (
        <g transform={`translate(${enCamino.x.toFixed(2)} ${enCamino.y.toFixed(2)}) scale(${(BOLSA_ESC * crece).toFixed(4)}) translate(-450 -1300)`}
          opacity={clamp(kVuelve * 2)}>
          <path d={bolsa[1].d} fill={TINTA.luz} opacity={0.7} />
          <Trazo d={bolsa[1].d} k={kVuelve} ancho={4 / (s * BOLSA_ESC * crece)} color={TINTA.tinta}
            guion={`${12 / (s * BOLSA_ESC * crece)} ${9 / (s * BOLSA_ESC * crece)}`} />
          <Trazo d={bolsa[3].d} k={kVuelve} ancho={4 / (s * BOLSA_ESC * crece)} color={TINTA.tinta} />
        </g>
      ) : null}

      {/* C1–C3 · corregidor, vara y coronita */}
      <g transform={matriz(CORREGIDOR)}>
        {kDestino > 0.002 && kCorr < 0.999 ? (
          <g opacity={1 - kCorr}>
            {[corregidor[1].d, corregidor[4].d].map((d, i) => (
              <Trazo key={i} d={d} k={kDestino} ancho={3 / (s * CORREGIDOR.ey)} color={TINTA.medio}
                guion={`${10 / (s * CORREGIDOR.ey)} ${8 / (s * CORREGIDOR.ey)}`} />
            ))}
          </g>
        ) : null}
        <Dibujo id="sh3v3-corregidor" elems={corregidor} k={kCorr} esc={s * CORREGIDOR.ey} caja={CORREGIDOR_CAJA} />
        <Trazo d={`M${VARA.x} ${VARA.y0} L${VARA.x} ${VARA.y1}`} k={kVara} ancho={8 / (s * CORREGIDOR.ey)} />
        {kVara > 0.002 ? (
          <circle cx={VARA.x} cy={VARA.perilla} r={10.5} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4 / (s * CORREGIDOR.ey)}
            opacity={clamp(kVara * 4)} />
        ) : null}
      </g>
      {kCoronita > 0.002 ? (
        <g transform={`translate(${perilla.x} ${perilla.y - 9}) scale(0.18)`}>
          <Dibujo id="sh3v3-coronita" elems={corona} k={kCoronita} esc={s * 0.18} caja={CORONA_CAJA} />
        </g>
      ) : null}

      {/* C9 · la fila: 7 adultos que se dibujan y se asientan de izquierda a derecha */}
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

      {/* C14 · los hilos del cobro al nudo, y C10 · una sola flecha hueca del nudo al papel */}
      {HILOS.map((h) => (
        <Trazo key={h.i} d={hilo(h.i)} k={tramo(f, B.hilos + h.r, 10, 'ligero')} ancho={3 / s} color={TINTA.sombra} />
      ))}
      {kNudo > 0.002 ? <circle cx={NUDO.x} cy={NUDO.y} r={(8 * kNudo) / s} fill={TINTA.tinta} /> : null}
      {/* A7 · la plata de Cañete: de la bolsa a la etiqueta del precio */}
      <FlechaFlujo id="sh3v3-plata-canete" desde={nudo} hasta={PLATA_DESTINO} sagita={46} k={kPlata} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
      <FlechaFlujo id="sh3v3-plata-tributo" desde={NUDO} hasta={mano} sagita={-38} k={kTributo} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
    </g>
  );
};

/* ───────────── rótulos anclados al mundo (tamaño de pantalla constante; sin filtro de pluma) ───────────── */
/** tres cuerpos (plan §3): 64 cartela · 52 lugar y cargo nuevo · 44 dato y nota */
const LIMA_EN = aMundoDesde({ x: 790, y: 1090 }, ENCUADRES.E2);
const INVERSION_EN = aMundoDesde({ x: 40, y: 270 }, ENCUADRES.E1b);
const Rotulos: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const p = (x: number, y: number) => aPantalla({ x, y }, cam);
  const comerciante = p(150, 512);
  // «virrey»: centrado bajo el asiento; las flechas de plata de los funcionarios llegan justo debajo de la palabra
  const pie = p(600, 512);
  // «inversión»: sobre la cabeza del comerciante, a la izquierda de la flecha de plata que subió (diseñado en E1b)
  const inv = p(INVERSION_EN.x, INVERSION_EN.y);
  const func = p(600, 1097);
  const lima = p(LIMA_EN.x, LIMA_EN.y);
  const rey = p(CORONA_EN.x, CORONA_EN.y - 100);
  const corr = p(440, 1005);
  const trib = p(470, 1300);
  const kCifra = (0.612 / 8.868) * tramo(f, B.cifra4, 4, 'ligero')
    + ((2.348 - 0.612) / 8.868) * tramo(f, B.cifra9, 6, 'ligero')
    + ((8.868 - 2.348) / 8.868) * tramo(f, B.cifraPesosAnio, 15, 'natural');
  return (
    <g>
      <Letrero id="sh3v3-canete" texto="un comerciante" x={comerciante.x} y={comerciante.y + 64} tam={44} em={7.849} halo
        k={tramo(f, B.caneteRotulo, 12, 'ligero')} sale={sale(f, B.caneteSale)} />
      <Letrero id="sh3v3-virrey" texto="virrey" x={pie.x} y={pie.y + 64} tam={44} em={3.468} ancla="middle" halo
        k={tramo(f, B.virrey, 8, 'ligero')} sale={sale(f, B.debajo)} />
      <Letrero id="sh3v3-inversion" texto="inversión" x={inv.x} y={inv.y} tam={52} em={5.3} familia={fuente.imprentaItalica} halo
        k={tramo(f, B.inversion, 10, 'ligero')} sale={sale(f, B.puenteSale)} />
      <Letrero id="sh3v3-func" texto="funcionarios" x={func.x} y={func.y + 58} tam={44} em={6.9} ancla="middle" halo
        k={tramo(f, B.funcionarios + 6, 12, 'ligero')} sale={sale(f, B.puenteSale)} />
      <Letrero id="sh3v3-lima" texto="Lima" x={lima.x} y={lima.y} tam={52} em={2.068} familia={fuente.imprentaItalica} halo
        k={tramo(f, B.lima, 10, 'ligero')} sale={sale(f, B.chinches)} />
      <Letrero id="sh3v3-rey" texto="rey de España" x={rey.x} y={rey.y} tam={44} em={6.958} ancla="middle" halo
        k={tramo(f, B.reyRotulo, 10, 'ligero')} sale={sale(f, B.chinches)} />
      <Letrero id="sh3v3-corr" texto="corregidor" x={corr.x + 40} y={corr.y - 26} tam={52} em={5.75} halo k={tramo(f, B.corregidor, 10, 'ligero')} />
      <Letrero id="sh3v3-juez" texto="juez y autoridad del rey" x={corr.x + 40} y={corr.y + 30} tam={44} em={12.512} color={TINTA.sombra} halo
        k={tramo(f, B.juez, 14, 'ligero')} />
      <Letrero id="sh3v3-trib" texto="tributo" x={trib.x + 30} y={trib.y} tam={52} em={3.956} halo k={tramo(f, B.tributo, 8, 'ligero')} />
      <Letrero id="sh3v3-cifra" texto="4 a 9 pesos al año" x={trib.x + 30} y={trib.y + 60} tam={44} em={8.868} halo k={kCifra} />
    </g>
  );
};

/**
 * A5 · el medallón. Fase 1: el anillo de Lima se abre de r 22 a 600 alrededor de Lima (48 c, natural). Fase 2: sigue creciendo
 * hasta cubrir el cuadro y su centro va al centro de la escena de E1 (100 c, natural). Velocidades del borde: `b1b2.md` §3.
 */
export const irisEn = (f: number) => {
  const k1 = tramo(f, B.iris, B.irisDura, 'natural');
  const k2 = tramo(f, B.iris2, B.iris2Dura, 'natural');
  const r = k2 > 0 ? mix(MAPA.r1, MAPA.r2, k2) : mix(MAPA.anillo, MAPA.r1, k1);
  return { x: mix(MAPA.pantalla.x, MAPA.centro2.x, k2), y: mix(MAPA.pantalla.y, MAPA.centro2.y, k2), r };
};

/* ───────────── sonido (plan §1, columna «Sonido»; música temp: `b1b2.md` §2) ───────────── */
const VOZ = 'shorts/ep1/sh03/animatic_v3/sh03_v3_voz.mp3';
/** temp: 001/s05-aprender-a-medir (fa mayor, «calma, medida», −17,4 LUFS); la pista trae 0,45 s mudos al empezar */
const MUSICA = 'videos/001-el-hombre/musica/s05-aprender-a-medir.mp3';
const MUSICA_DESDE = 14;
/** −16 LUFS de la voz; «bajo» queda 22 dB debajo (−38 LUFS) y «presente», en las pausas sin voz, 17 dB debajo (−33 LUFS) */
const BAJO_DB = -20.6;
const PRESENTE_DB = -15.6;
const nivelMusica = (f: number): number => {
  const db = interpolate(f,
    [0, 443, 458, 486, 500, 714, 726, 760, 772, 2560, 2620],
    [BAJO_DB, BAJO_DB, PRESENTE_DB, PRESENTE_DB, BAJO_DB, BAJO_DB, PRESENTE_DB, PRESENTE_DB, BAJO_DB, BAJO_DB, -60],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return Math.pow(10, db / 20);
};

export const ArbolSh03: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = camaraEn(frame, ENCUADRES, MOVIMIENTOS, 'E1');
  const iris = irisEn(frame);
  const mapaOp = 1 - tramo(frame, B.mapaSale, B.mapaSaleDura, 'natural');
  const conMapa = mapaOp > 0.002;
  const conMundo = frame >= B.iris;
  const enIris = conMundo && frame < B.iris2 + B.iris2Dura;
  // el anillo de tinta del medallón queda mientras haya mapa afuera y se apaga con él: el borde es siempre tinta contra mapa
  const anilloOp = 1 - tramo(frame, B.mapaSale, B.mapaSaleDura, 'natural');
  const mundo = (
    <g>
      <g transform={`translate(${CENTRO_SH.x} ${CENTRO_SH.y}) scale(${cam.s.toFixed(5)}) translate(${(-cam.cx).toFixed(3)} ${(-cam.cy).toFixed(3)})`}>
        <Lima s={cam.s} />
        <g filter="url(#sh3v3-pluma)">
          <Mundo f={frame} cam={cam} />
        </g>
      </g>
      {/* lo que cuelga del mundo pero se lee a tamaño de pantalla */}
      <Etiqueta f={frame} cam={cam} />
      <Fichas f={frame} cam={cam} />
      <Rotulos f={frame} cam={cam} />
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
        {conMapa ? <MapaVirreinato f={frame} opacidad={mapaOp} /> : null}
        {conMundo ? (
          enIris ? (
            <g>
              <circle cx={iris.x} cy={iris.y} r={iris.r} fill={TINTA.papel} />
              <g clipPath="url(#sh3v3-iris)">{mundo}</g>
              {anilloOp > 0.002 ? (
                <g opacity={anilloOp}>
                  <circle cx={iris.x} cy={iris.y} r={iris.r - 10} fill="none" stroke={TINTA.medio} strokeWidth={2} />
                  <circle cx={iris.x} cy={iris.y} r={iris.r} fill="none" stroke={TINTA.tinta} strokeWidth={5} />
                </g>
              ) : null}
            </g>
          ) : mundo
        ) : null}
      </svg>
      <Audio src={staticFile(VOZ)} volume={1} />
      <Audio src={staticFile(MUSICA)} trimBefore={MUSICA_DESDE} volume={nivelMusica} />
      {/* A3 · tic del disco · A7 · bolsa sorda en «pesos» · B4–B5 · una chinche por ficha */}
      <Sfx nombre="tic" en={B.disco / FPS} fps={FPS} volumen={0.11} />
      <Sfx nombre="saco" en={B.desinfla / FPS} fps={FPS} volumen={0.45} />
      <Sfx nombre="higgsfield/34-chinche-a" en={B.ficha1 / FPS} fps={FPS} volumen={0.22} />
      <Sfx nombre="higgsfield/34-chinche-b" en={B.ficha2 / FPS} fps={FPS} volumen={0.22} dura={1.0} />
    </AbsoluteFill>
  );
};
