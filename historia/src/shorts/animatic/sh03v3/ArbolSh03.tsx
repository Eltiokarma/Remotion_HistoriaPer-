import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { asienta, clamp, impacto, mix, tramo } from '../../../direction/anim';
import { Sfx } from './SfxV4';
import { CORTE, enVirrey, v3DeV4, v4DeV3 } from './retiempo';
import { PlanosVirreyV4e, SonidoVirreyV4e } from './planos/PlanosVirreyV4e';
import { PlanosB1B2, SonidoB1B2 } from './planos/PlanosB1B2';
import { FIN_B2, FIN_B4, FIN_PLANOS } from './planos/tiempos';
import { PlanosB3B4, SonidoB3B4 } from './planos/PlanosB3B4';
import { PlanosB5B6, SonidoB5B6 } from './planos/PlanosB5B6';
import { EfectosB11B12, INICIO_B11B12, PlanosB11B12, SonidoB11B12 } from './planos/PlanosB11B12'; // B11B12
import { FIN_B9B10, INICIO_B9B10, PlanosB9B10, SonidoB9B10 } from './planos/PlanosB9B10'; // B9B10
import { B7B8, PlanosB7B8, SonidoB7B8 } from './planos/PlanosB7B8'; // B7B8
import { fuente } from '../../../estilo/fuentes';
import { textura } from '../../../estilo/recursos';
import { TINTA } from '../../tinta/estilo';
import { FlechaFlujo } from '../../tinta/Flechas';
import { camaraEn, type Encuadre, type Pt } from '../../tinta/mundo/camara';
import { cerrada } from '../../tinta/Pluma';
import { FONDO3, LAVADO, Lima, LimaFrente, SOBRE_MURO } from './Lima';
import { MapaVirreinato } from './MapaVirreinato';
import { B, ENCUADRES, FPS, MAPA, MOVIMIENTOS } from './beats';
import { Dibujo, Letrero, Trazo } from './Dibujo';
import { anclasObjeto, armar, Plana, Rotulo3 } from './elenco3';
import {
  catmull, COMERCIANTE, CORONA, CORREGIDOR_EN, enPolilinea, HORQUETA, polilinea, PUERTA, RAMALES, SITIAL, SITIAL_ASIENTO, SITIAL_CRESTA,
} from './mundo3';
import { entrePoses2, rigDe2 } from './personajes2/elenco';
import { SUELO, type Rig } from './personajes2/figura';
import { bolsaObj, corona2, sitial2 } from './personajes2/objetos2';
import { FiguraPlana } from './personajes2/Personaje2';
import {
  CONTORNO, corona, CORONA_CAJA, FIGURA_CAJA, figura, figuraColoca, FILA, filaX, hilo, NUDO, variacion,
} from './piezas';

/**
 * sh03 · animatic V3 con la voz final (plan_animacion_v3.md). Bloques 1 y 2 (0–30 s) en la versión v3d
 * (`videos/shorts/ep1/sh03/v3/b1b2_v3d.md`): el elenco aprobado de `personajes2/` (plano, tinta y luz, un contorno; NEGRO quien
 * manda o cobra, CLARO quien paga) sobre Lima en el mismo estilo plano, con la auditoría `auditoria_b1b2.md` aplicada.
 * Abre con el mapa del virreinato que se acerca a Lima; el anillo de Lima se abre en medallón y deja ver el mundo; encima, el
 * árbol se arma con la voz (sitial, comerciante, camino real, funcionarios, corona, corregidor). El papel queda FIJO en pantalla.
 * Diseñado en 1080 × 1920 y escalado a la composición (540 × 960).
 */
const W = 1080;
const H = 1920;
const MUNDO = { w: 1080, h: 2000 };
/** Centro de proyección local (540, 940), no el de `camara.ts` (880): el mundo ocupa todo el cuadro. */
export const CENTRO_SH = { x: 540, y: 940 };
const aPantalla = (p: Pt, c: Encuadre): Pt => ({ x: (p.x - c.cx) * c.s + CENTRO_SH.x, y: (p.y - c.cy) * c.s + CENTRO_SH.y });
/** de pantalla al mundo con un encuadre quieto (para anclar al mundo algo que se diseñó en un encuadre de pantalla) */
const aMundoDesde = (p: Pt, e: Encuadre): Pt => ({ x: (p.x - CENTRO_SH.x) / e.s + e.cx, y: (p.y - CENTRO_SH.y) / e.s + e.cy });
/** salida de un rótulo: `micro` (4 c, ligero) */
const sale = (f: number, desde: number) => tramo(f, desde, 4, 'ligero');

/* ───────────── las figuras: rig por cuadro (poses del elenco mezcladas con `tramo` y los pesos del canal) ───────────── */
const RIG_C = {
  quieto: rigDe2('comerciante', 'quieto'),
  paga: rigDe2('comerciante', 'paga'),
  espera: rigDe2('comerciante', 'espera'),
};
/** comerciante: quieto (bolsa colgada) → paga en «paga» (pesado: la bolsa sube a la palma y se abre) → espera en «esperaba» */
const rigComerciante = (f: number): Rig => {
  const kPaga = tramo(f, B.paga, 14, 'pesado');
  const kEspera = tramo(f, B.vuelve, 14, 'natural');
  if (kEspera > 0) return entrePoses2('comerciante', 'paga', 'espera', kEspera);
  return entrePoses2('comerciante', 'quieto', 'paga', kPaga);
};
/** la bolsa del comerciante se vacía con la flecha de plata (M-2: arranca con la flecha, no en «pesos») */
const llenoBolsa = (f: number) => 1 - 0.85 * tramo(f, B.plata, B.plataDura, 'pesado');
const comerciante = (f: number) => armar('comerciante', rigComerciante(f), { bolsa: { abre: 'modo', lleno: llenoBolsa(f) } }, COMERCIANTE);
/** dónde queda la boca de la bolsa cuando la plata sale (pose «paga» quieta: la flecha no se despega al cambiar de pose) */
const BOCA_PAGA = (() => {
  const { anclas } = armar('comerciante', RIG_C.paga, { bolsa: { abre: 1, lleno: 1 } }, COMERCIANTE);
  return { x: anclas.bolsa.x, y: anclas.bolsa.y - 150 * COMERCIANTE.s };
})();
/** la mano abierta de «espera»: a dónde baja la bolsa punteada */
const MANO_ESPERA = (() => {
  const { anclas } = armar('comerciante', RIG_C.espera, { bolsa: { abre: 0, lleno: 0.15 } }, COMERCIANTE);
  return anclas.palmaI;
})();

/** funcionarios de cuerpo entero, uno por pueblo (en el orden de `RAMALES`): el del centro mira a la derecha, los otros al centro */
const FUNC = RAMALES.map((r, i) => {
  const mira: 1 | -1 = r.id === 'D' ? -1 : 1;
  const c = { x: r.func.x, y: r.func.y - SUELO * r.escala, s: r.escala, mira };
  return { r, c, i };
});
const rigFuncionario = (f: number, i: number): Rig => entrePoses2('funcionario', 'quieto', 'sube', tramo(f, B.subePlata + B.subeRetrasos[i], 12, 'pesado'));

/** el corregidor de cuerpo entero, delante de su pueblo (pose quieta: la vara de justicia hasta el suelo) */
const CORR_C = { x: CORREGIDOR_EN.x, y: CORREGIDOR_EN.y - SUELO * CORREGIDOR_EN.s, s: CORREGIDOR_EN.s, mira: 1 as const };
const CORR = armar('corregidor', rigDe2('corregidor', 'quieto'), { entero: true }, CORR_C);

/** el tronco (C1): del pie del sitial por la plaza, la puerta, la horqueta y el ramal del centro hasta el pomo de la vara (M-9) */
const TRONCO_PTS = catmull([
  { x: SITIAL.x, y: SITIAL.y + 6 }, { x: 640, y: 610 }, { x: PUERTA.x, y: PUERTA.y + 10 }, { x: 520, y: 780 },
  // pasada la puerta, el mando gira a la izquierda por encima de los pueblos y CAE sobre el pomo de la vara
  { x: 430, y: 800 }, { x: CORR.anclas.vara.x + 22, y: CORR.anclas.vara.y - 20 }, { x: CORR.anclas.vara.x, y: CORR.anclas.vara.y - 14 },
], 14);
const TRONCO_D = polilinea(TRONCO_PTS);

/* ───────────── etiqueta del precio (pantalla, colgada de la cresta del sitial) ───────────── */
/** El ojal va en el extremo derecho y el cuerpo cuelga hacia la izquierda. Cuelga EN BLANCO y «250 000 pesos» se escribe con la voz. */
const ETIQUETA = { ojal: { dx: -60, dy: -78 }, tam: 44, em: 6.895, ang: 4 };
const ETQ_ANCHO = 26 + ETIQUETA.em * ETIQUETA.tam + 34;
const escritoPrecio = (f: number) =>
  (1.722 / 6.895) * tramo(f, B.cifra250, 20, 'ligero')
  + ((3.848 - 1.722) / 6.895) * tramo(f, B.cifra000, 5, 'ligero')
  + ((6.895 - 3.848) / 6.895) * tramo(f, B.cifraPesos, 9, 'ligero');
const ojalEn = (cam: Encuadre) => {
  const cresta = aPantalla(SITIAL_CRESTA, cam);
  return { cresta, ojal: { x: cresta.x + ETIQUETA.ojal.dx, y: cresta.y + ETIQUETA.ojal.dy } };
};
const PLATA_DESTINO = (() => {
  const { ojal } = ojalEn(ENCUADRES.E1);
  const a = (ETIQUETA.ang * Math.PI) / 180, lx = -ETQ_ANCHO / 2, ly = 36 + 8;
  return aMundoDesde({ x: ojal.x + lx * Math.cos(a) - ly * Math.sin(a), y: ojal.y + lx * Math.sin(a) + ly * Math.cos(a) }, ENCUADRES.E1);
})();

const Etiqueta: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const { cresta, ojal } = ojalEn(cam);
  const ang = ETIQUETA.ang + asienta(f / FPS, B.desinfla / FPS, 4, 9, 3.4);
  const w = ETQ_ANCHO;
  const k = escritoPrecio(f);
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

/* ───────────── las dos fichas del cargo de virrey: cada una junto a lo que explica, con un filete (M-5) ───────────── */
const FICHA = { w: 604, h: 140, tam: 44 };
/** diseñadas en E2: la 1 encima de la etiqueta del precio (es su caso: «Comprado»), la 2 junto a la corona (el rey) */
const FICHAS = [
  { id: 1, x: 112, y: 410, rot: -1.5, l1: 'Comprado a la Corona', l2: '1696', cae: B.ficha1, ata: 'etiqueta' as const },
  { id: 2, x: 112, y: 214, rot: 1, l1: 'Premio del rey', l2: 'Castelldosrius, 1702', cae: B.ficha2, ata: 'corona' as const },
].map((fi) => ({ ...fi, mundo: aMundoDesde({ x: fi.x, y: fi.y }, ENCUADRES.E2) }));
const CORONA_FIG = corona2();
const CORONA_ANC = anclasObjeto(CORONA_FIG, CORONA);

const Fichas: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const t = f / FPS;
  return (
    <g>
      {FICHAS.map((fi) => {
        const p = aPantalla(fi.mundo, cam);
        const chinche = { x: p.x + FICHA.w / 2, y: p.y + 22 };
        const kChinche = tramo(f, fi.cae - 2, 4, 'tenso');
        const cae = tramo(f, fi.cae - 6, 6, 'tenso');
        const g = impacto(t, fi.cae / FPS, 0.025);
        const visible = f >= fi.cae - 6;
        // el filete: del borde derecho de la ficha a lo que explica (la etiqueta, o el aro de la corona)
        const destino = fi.ata === 'corona'
          ? aPantalla({ x: CORONA_ANC.aro.x - 84 * CORONA.s, y: CORONA_ANC.aro.y }, cam)
          : (() => { const { ojal } = ojalEn(cam); return { x: ojal.x - ETQ_ANCHO * 0.55, y: ojal.y - 36 }; })();
        const kFilete = tramo(f, fi.cae + 2, 6, 'ligero');
        const desde = { x: p.x + FICHA.w, y: p.y + FICHA.h / 2 };
        return (
          <g key={fi.id}>
            {visible && kFilete > 0.002 ? (
              <g>
                <line x1={desde.x} y1={desde.y} x2={mix(desde.x, destino.x, kFilete)} y2={mix(desde.y, destino.y, kFilete)} stroke={TINTA.tinta} strokeWidth={3} strokeLinecap="round" />
                {kFilete > 0.95 ? <circle cx={destino.x} cy={destino.y} r={6} fill={TINTA.tinta} /> : null}
              </g>
            ) : null}
            {visible ? (
              <g transform={`translate(${chinche.x} ${chinche.y - 40 * (1 - cae)}) rotate(${fi.rot}) scale(${g.sx.toFixed(4)} ${g.sy.toFixed(4)}) translate(${-FICHA.w / 2} -22)`}>
                <rect x={4} y={4} width={FICHA.w} height={FICHA.h} fill={TINTA.tinta} opacity={0.25} />
                <rect x={0} y={0} width={FICHA.w} height={FICHA.h} fill={TINTA.luz} stroke={TINTA.tinta} strokeWidth={4} />
                <text x={24} y={74} fontFamily={fuente.maquina} fontSize={FICHA.tam} fill={TINTA.tinta}>{fi.l1}</text>
                <text x={24} y={122} fontFamily={fuente.maquina} fontSize={FICHA.tam} fill={TINTA.sombra}>{fi.l2}</text>
              </g>
            ) : null}
            {kChinche > 0.002 ? (
              <g transform={`translate(${chinche.x} ${chinche.y}) scale(${mix(1.8, 1, kChinche).toFixed(3)})`} opacity={clamp(kChinche * 3)}>
                <circle cx={0} cy={0} r={8} fill={TINTA.tinta} />
                <circle cx={-2.5} cy={-2.5} r={2.5} fill={TINTA.luz} />
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/* ───────────── el mundo de las figuras (bajo la cámara) ───────────── */
const HILOS = [
  { i: 3, r: 0 }, { i: 2, r: 3 }, { i: 4, r: 5 }, { i: 1, r: 7 }, { i: 5, r: 8 }, { i: 0, r: 10 }, { i: 6, r: 11 },
] as const;
const SITIAL_APAGADO = sitial2(false);
const SITIAL_ENCENDIDO = sitial2(true);
const BOLSA_LLENA = bolsaObj('llena');
/** la bolsa que vuelve: baja del asiento a la mano abierta por una flecha hueca punteada */
const VUELVE_SAGITA = -70;
const vuelveCamino = (k: number) => {
  // cuadrática por un control a la izquierda y arriba (sagita en px de mundo)
  const a = SITIAL_ASIENTO, b = MANO_ESPERA;
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const c = { x: (a.x + b.x) / 2 + (dy / L) * 2 * VUELVE_SAGITA, y: (a.y + b.y) / 2 - (dx / L) * 2 * VUELVE_SAGITA };
  const m = 1 - k;
  return { x: m * m * a.x + 2 * m * k * c.x + k * k * b.x, y: m * m * a.y + 2 * m * k * c.y + k * k * b.y };
};

const Mundo: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const t = f / FPS;
  const s = cam.s;
  // A8 · el sitial se enciende en «virrey» (el tapiz pasa de tinta a luz)
  const luz = tramo(f, B.asiento, 10, 'natural');
  // A6 · el comerciante se dibuja (aguada que baja); C1 · se apaga en «Debajo»
  const kCom = tramo(f, B.canete, B.caneteDura, 'natural');
  const comSale = tramo(f, B.debajo, 8, 'ligero');
  const com = comerciante(f);
  // A7 · la plata: de la boca de la bolsa a la etiqueta del precio
  const kPlata = tramo(f, B.plata, B.plataDura, 'pesado');
  // A10–A11 · la bolsa que espera recuperar
  const kVuelve = tramo(f, B.vuelve, 10, 'ligero');
  const kViaja = tramo(f, B.viaja, B.viajaDura, 'pesado');
  const enCamino = vuelveCamino(kViaja);
  const crece = 1 + 0.8 * tramo(f, B.mas, 12, 'natural') + asienta(t, (B.mas + 12) / FPS, 0.06, 18, 8) * tramo(f, B.mas, 12, 'natural');
  // A12–A13 · el puente sale entero en 8 c (M-1)
  const kPuenteSale = tramo(f, B.puenteSale, 8, 'ligero');
  // C1 · el tronco baja con la cámara
  const kTronco = tramo(f, B.tronco, B.troncoDura, 'solemne');
  // B2 · la corona (tinta plena en su beat) y la rama que baja y toca la cresta; se apaga un paso en B3 (D5)
  const kCorona = tramo(f, B.corona, 12, 'natural');
  const kRama = tramo(f, B.rama, 10, 'ligero');
  const coronaApaga = 1 - 0.45 * tramo(f, B.chinches, 10, 'natural');
  // C1–C2 · el corregidor: su contorno se anuncia punteado al final de M3; se dibuja con «corregidor»
  const kCorr = tramo(f, B.corregidor, 12, 'natural');
  const kDestino = tramo(f, B.destino, 14, 'ligero');
  const kCoronita = tramo(f, B.coronita, 6, 'ligero');
  const mano = CORR.anclas.palmaD ?? CORR.anclas.puñoI;
  const kTributo = tramo(f, B.tributo, 14, 'natural');
  const kCont = tramo(f, B.contorno, 20, 'ligero');
  const contorno = cerrada(CONTORNO, 1);
  const kNudo = tramo(f, B.hilos + 10, 6, 'ligero');
  const perilla = CORR.anclas.vara;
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

      {/* B2 · la rama de la corona a la cresta y la corona */}
      <Trazo d={`M${CORONA.x} ${CORONA.y + 6} L${SITIAL_CRESTA.x} ${SITIAL_CRESTA.y - 8}`} k={kRama} ancho={5 / s} />
      <g opacity={coronaApaga < 0.999 ? coronaApaga : undefined}>
        <Plana id="sh3v3-corona" fig={CORONA_FIG} c={CORONA} k={kCorona} caja={[-240, 12]} />
      </g>

      {/* el sitial: apagado (tapiz en tinta) hasta «virrey»; el encendido entra encima */}
      <Plana id="sh3v3-sitial" fig={SITIAL_APAGADO} c={SITIAL} caja={[-570, 10]} />
      <Plana id="sh3v3-sitial-luz" fig={SITIAL_ENCENDIDO} c={SITIAL} caja={[-570, 10]} opacidad={luz} />

      {/* C1 · el tronco: el mando baja por el camino real (detrás del corregidor, delante del sitial) */}
      <Trazo d={TRONCO_D} k={kTronco} ancho={6 / s} />

      {/* A6 · el comerciante (la muralla le tapa la cadera) */}
      <Plana id="sh3v3-comerciante" fig={com.fig} c={COMERCIANTE} k={kCom} opacidad={1 - comSale} clipMundo="sh3v3-sobre-muro" />

      {/* A9–A13 · el puente */}
      {kPuenteSale < 0.999 ? (
        <g opacity={1 - kPuenteSale}>
          {FUNC.map(({ r, c, i }) => {
            const k = tramo(f, B.funcionarios + B.funcionariosRetrasos[i], 12, 'natural');
            const fa = armar('funcionario', rigFuncionario(f, i), { entero: true, bolsa: { abre: 0 } }, c);
            return <Plana key={r.id} id={`sh3v3-func-${r.id}`} fig={fa.fig} c={c} k={k} caja={[-300, 600]} />;
          })}
          {/* la plata de cada funcionario baja por su ramal a la horqueta (en contra del camino del mando) */}
          {FUNC.map(({ r, c, i }) => {
            const fa = armar('funcionario', rigDe2('funcionario', 'sube'), { entero: true, bolsa: { abre: 0 } }, c);
            const desde = { x: fa.anclas.bolsa.x, y: fa.anclas.bolsa.y - 140 * c.s };
            return (
              <FlechaFlujo key={`p${r.id}`} id={`sh3v3-sube-${r.id}`} desde={desde} hasta={{ x: HORQUETA.x, y: HORQUETA.y + 8 }} sagita={[-10, 22, -22][i]}
                k={tramo(f, B.subePlata + B.subeRetrasos[i] + 4, B.subePlataDura, 'pesado')} color={TINTA.tinta} relleno={TINTA.luz}
                contorno={4} anchoCinta={14} escala={1 / s} lienzo={MUNDO} />
            );
          })}
          {/* y sube junta por la puerta hasta el sitial */}
          <FlechaFlujo id="sh3v3-sube-tronco" desde={{ x: HORQUETA.x, y: HORQUETA.y - 6 }} hasta={{ x: SITIAL.x - 64, y: SITIAL.y + 4 }} sagita={-40}
            k={tramo(f, B.subeTronco, 16, 'pesado')} color={TINTA.tinta} relleno={TINTA.luz} contorno={4} anchoCinta={20} escala={1 / s} lienzo={MUNDO} />
          {/* A7 · la plata del comerciante a la etiqueta, y A10 · la flecha punteada de lo que espera recuperar */}
          <FlechaFlujo id="sh3v3-plata-canete" desde={BOCA_PAGA} hasta={PLATA_DESTINO} sagita={40} k={kPlata} color={TINTA.tinta} relleno={TINTA.luz}
            contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
          <FlechaFlujo id="sh3v3-vuelve" desde={{ x: SITIAL_ASIENTO.x - 30, y: SITIAL_ASIENTO.y }} hasta={{ x: MANO_ESPERA.x + 30, y: MANO_ESPERA.y - 70 }}
            sagita={VUELVE_SAGITA * 0.7} k={kViaja} color={TINTA.tinta} relleno={FONDO3.camino} contorno={3} anchoCinta={10}
            escala={1 / s} lienzo={MUNDO} punteada />
        </g>
      ) : null}
      {kVuelve > 0.002 && kPuenteSale < 0.999 ? (
        <g opacity={clamp(kVuelve * 2) * (1 - kPuenteSale)} transform={`translate(${enCamino.x.toFixed(2)} ${(enCamino.y + 40 * COMERCIANTE.s).toFixed(2)}) scale(${(0.6 * COMERCIANTE.s * crece).toFixed(4)})`}>
          <FiguraPlana fig={BOLSA_LLENA} apagado fondo={TINTA.luz} />
        </g>
      ) : null}

      {/* C1–C3 · el corregidor: contorno punteado (destino), después la figura; la coronita en el pomo de la vara */}
      {kDestino > 0.002 && kCorr < 0.999 ? (
        <g opacity={clamp(kDestino * 2) * (1 - kCorr)} transform={`translate(${CORR_C.x} ${CORR_C.y}) scale(${CORR_C.s})`}>
          <FiguraPlana fig={CORR.fig} apagado fondo={FONDO3.campo} />
        </g>
      ) : null}
      <Plana id="sh3v3-corregidor" fig={CORR.fig} c={CORR_C} k={kCorr} caja={[-300, 600]} />
      {kCoronita > 0.002 ? (
        <g transform={`translate(${perilla.x} ${perilla.y - 9}) scale(0.18)`}>
          <Dibujo id="sh3v3-coronita" elems={corona} k={kCoronita} esc={s * 0.18} caja={CORONA_CAJA} />
        </g>
      ) : null}

      {/* C9 · la fila (bloque siguiente: todavía las figuras de la v3) */}
      {B.filaRetrasos.map((r, i) => {
        const desde = B.fila + r;
        const k = tramo(f, desde, 10, 'natural');
        if (k <= 0.002) return null;
        const v = variacion(i);
        const caer = -26 * (1 - tramo(f, desde, 7, 'tenso')) + asienta(t, (desde + 7) / FPS, -4, 22, 10);
        const c = figuraColoca(i);
        return (
          <g key={i} transform={`translate(0 ${caer}) rotate(${v.inclina} ${filaX(i)} ${FILA.pie}) translate(${filaX(i)} 0) scale(${v.ancho} 1) translate(${-filaX(i)} 0)`}>
            <g transform={`matrix(${c.ex} 0 0 ${c.ey} ${c.tx} ${c.ty})`}>
              <Dibujo id={`sh3v3-fila-${i}`} elems={figura(TINTA.luz)} k={k} esc={s * c.ey} caja={FIGURA_CAJA} />
            </g>
          </g>
        );
      })}
      {HILOS.map((h) => (
        <Trazo key={h.i} d={hilo(h.i)} k={tramo(f, B.hilos + h.r, 10, 'ligero')} ancho={3 / s} color={TINTA.sombra} />
      ))}
      {kNudo > 0.002 ? <circle cx={NUDO.x} cy={NUDO.y} r={(8 * kNudo) / s} fill={TINTA.tinta} /> : null}
      <FlechaFlujo id="sh3v3-plata-tributo" desde={NUDO} hasta={mano} sagita={-38} k={kTributo} color={TINTA.tinta} relleno={TINTA.luz}
        contorno={4} anchoCinta={18} escala={1 / s} lienzo={MUNDO} />
    </g>
  );
};

/* ───────────── rótulos (pantalla): la tira con su filete al ancla, cuando la voz lo nombra ───────────── */
const Rotulos: React.FC<{ f: number; cam: Encuadre }> = ({ f, cam }) => {
  const p = (q: Pt) => aPantalla(q, cam);
  const com = comerciante(f);
  const sombrero = p({ x: com.anclas.cabeza.x, y: com.anclas.cabeza.y - 150 * COMERCIANTE.s });
  const pieSitial = p({ x: SITIAL.x, y: SITIAL.y + 4 });
  const plataMedio = p(enPolilinea([BOCA_PAGA, PLATA_DESTINO], 0.45));
  const funcC = FUNC[0];
  const pieFunc = p({ x: funcC.r.func.x, y: funcC.r.func.y + 4 });
  const palacio = p({ x: 560, y: 360 });
  const coronaIzq = p({ x: CORONA_ANC.aro.x - 84 * CORONA.s, y: CORONA_ANC.aro.y - 30 });
  const cabCorr = p({ x: CORR.anclas.cabeza.x + 20, y: CORR.anclas.cabeza.y - 40 });
  const corr = p({ x: 440, y: 1005 });
  const trib = p({ x: 470, y: 1300 });
  const kCifra = (0.612 / 8.868) * tramo(f, B.cifra4, 4, 'ligero')
    + ((2.348 - 0.612) / 8.868) * tramo(f, B.cifra9, 6, 'ligero')
    + ((8.868 - 2.348) / 8.868) * tramo(f, B.cifraPesosAnio, 15, 'natural');
  return (
    <g>
      <Rotulo3 id="r-com" texto="un comerciante" x={sombrero.x - 210} y={sombrero.y - 130} ancla={sombrero}
        k={tramo(f, B.caneteRotulo, 12, 'ligero')} sale={sale(f, B.caneteSale)} />
      <Rotulo3 id="r-virrey" texto="virrey" x={pieSitial.x - 60} y={pieSitial.y + 40} ancla={pieSitial}
        k={tramo(f, B.virrey, 10, 'ligero')} sale={sale(f, B.debajo)} />
      <Rotulo3 id="r-inversion" texto="inversión" x={plataMedio.x - 340} y={plataMedio.y - 120} ancla={plataMedio}
        k={tramo(f, B.inversion, 10, 'ligero')} sale={sale(f, B.camino)} />
      <Rotulo3 id="r-func" texto="funcionarios" linea2="de abajo" x={pieFunc.x - 200} y={pieFunc.y + 60} ancla={pieFunc}
        k={tramo(f, B.funcionarios + 4, 12, 'ligero')} sale={sale(f, B.puenteSale)} />
      <Rotulo3 id="r-lima" texto="Lima" x={palacio.x - 280} y={palacio.y - 150} ancla={palacio}
        k={tramo(f, B.lima, 10, 'ligero')} sale={sale(f, B.chinches)} />
      <Rotulo3 id="r-rey" texto="rey de España" x={coronaIzq.x - 560} y={coronaIzq.y - 36} ancla={coronaIzq}
        k={tramo(f, B.reyRotulo, 10, 'ligero')} sale={sale(f, B.chinches)} />
      <Rotulo3 id="r-corr" texto="corregidor" x={cabCorr.x + 90} y={cabCorr.y + 30} ancla={cabCorr}
        k={tramo(f, B.corregidor, 10, 'ligero')} />
      <Letrero id="sh3v3-juez" texto="juez y autoridad del rey" x={corr.x + 40} y={corr.y + 30} tam={44} em={12.512} color={TINTA.sombra} halo
        k={tramo(f, B.juez, 14, 'ligero')} />
      <Letrero id="sh3v3-trib" texto="tributo" x={trib.x + 30} y={trib.y} tam={52} em={3.956} halo k={tramo(f, B.tributo, 8, 'ligero')} />
      <Letrero id="sh3v3-cifra" texto="4 a 9 pesos al año" x={trib.x + 30} y={trib.y + 60} tam={44} em={8.868} halo k={kCifra} />
    </g>
  );
};

/**
 * A5 · el medallón. Fase 1: el anillo de Lima se abre alrededor de Lima (48 c, natural). Fase 2: sigue creciendo hasta cubrir el
 * cuadro y su centro va al centro de la escena de E1 (100 c, natural).
 */
export const irisEn = (f: number) => {
  const k1 = tramo(f, B.iris, B.irisDura, 'natural');
  const k2 = tramo(f, B.iris2, B.iris2Dura, 'natural');
  const r = k2 > 0 ? mix(MAPA.r1, MAPA.r2, k2) : mix(MAPA.anillo, MAPA.r1, k1);
  return { x: mix(MAPA.pantalla.x, MAPA.centro2.x, k2), y: mix(MAPA.pantalla.y, MAPA.centro2.y, k2), r };
};

/* ───────────── capas de pantalla sobre el fondo (nunca sobre las figuras) ───────────── */
/**
 * - el precio (M-7): el fondo sube un paso hacia la luz mientras «250 000 pesos» se escribe, y vuelve con «virrey»;
 * - los viajes de cámara (M-8): el fondo se atenúa un paso hacia el ocre liso mientras la cámara viaja (menos actividad que el beat);
 * - B (M-10): el tercio de abajo se funde al ocre: el ojo se queda arriba, que es lo que dice la voz.
 */
const capasFondo = (f: number, cam: { k: number; moviendo: boolean }) => {
  const precio = 0.34 * (tramo(f, B.plata, 8, 'ligero') - tramo(f, B.asiento, 12, 'natural'));
  const viaje = cam.moviendo ? 0.62 * Math.sin(Math.PI * clamp(cam.k)) : 0;
  const vineta = tramo(f, B.puenteSale, 40, 'solemne') - tramo(f, B.debajo, 30, 'natural');
  return { precio, viaje, vineta };
};

/* ───────────── sonido ───────────── */
/** V4 (Karma 12-12): la voz de `videos/shorts/ep1/sh03/v4/voz/`, mono a 80 kb/s (1,76 MB; Remotion no sigue enlaces simbólicos) */
const VOZ = 'shorts/ep1/sh03/animatic_v4/sh03_v4_voz.mp3';
const VOZ_GANANCIA = Math.pow(10, 0.5 / 20);
/** temp: 001/s05-aprender-a-medir (fa mayor, «calma, medida», −17,4 LUFS); la pista trae 0,45 s mudos al empezar */
const MUSICA = 'videos/001-el-hombre/musica/s05-aprender-a-medir.mp3';
const MUSICA_DESDE = 14;
const BAJO_DB = -20.6;
const PRESENTE_DB = -15.6;
/**
 * El nivel de la música temporal, en cuadros V4 (la pista corre a tiempo real desde el cuadro 0). Los puntos de V3 se llevan a V4
 * con `retiempo.ts`; el respiro de V3 tras «una forma.» (714–772) ya no existe: sube en la pausa nueva de 1,0 s tras «España.»
 * (V4 21,01–22,14 s, cuadros 631–664) y vuelve a bajar con «Debajo».
 */
const RESPIRO_ESPANA = { sube: Math.round(CORTE.v4Desde * FPS) + 2, baja: Math.round(CORTE.v4Hasta * FPS) - 6 };
/**
 * El relevo de la temporal a la pista del hueco (auditoría de sonido V4, 2026-12-12). Antes la temporal se apagaba en 2462–2522
 * (82,1–84,1 s, a mitad de «los mayores de 55») y no entraba nada hasta 4384: 62 s sin música. Ahora las dos se cruzan con un
 * fundido de potencia constante de 3,57 s (BIBLIOTECA §5: 3–7 s, empezando en pulso) que termina cuando la voz retoma «Al que no
 * podía pagar» (V3 2737 → 89,16 s con la voz de los silencios del 12-12, por `retiempo.ts`), con un compás de la pista nueva cayendo
 * justo ahí, y empieza 107 cuadros antes (85,60 s), en un pulso de la temporal (pista 86,07 s: la temporal corre a tiempo real desde el
 * cuadro 0 con 14 cuadros recortados; pulsos extrapolados de `musica/rejillas.json`, período 0,82 s). La temporal dura 90,98 s.
 * Si la voz se vuelve a mover, el pulso de partida puede quedar fuera de pulso (≤ 0,4 s): recalcular `PULSO_TEMPORAL_S` (abajo).
 */
/**
 * Apertura V4c (2026-12-13): la voz se corrió +2,100 s desde 3,8 s y la temporal no (corre a tiempo real). Con 107 cuadros el relevo
 * habría empezado fuera de pulso (pista 88,17 s) y terminado en la pista 91,74 s, DESPUÉS de que la temporal se acaba (90,98 s): se
 * cortaba a un 29 % de su nivel. Ahora el relevo va de un pulso de la temporal (pista 87,71 s = 86,07 + 2 × 0,82) a 2 cuadros antes de
 * su fin (3,2 s, dentro de BIBLIOTECA §5), (V4e: la chacona temporal ya no está; entra `sh03-dos-cuentas_v1`).
 */
const PULSO_TEMPORAL_S = 87.71;
const FIN_TEMPORAL_S = 90.98;
const RELEVO = { desde: Math.round(PULSO_TEMPORAL_S * FPS) - MUSICA_DESDE, hasta: Math.floor(FIN_TEMPORAL_S * FPS) - MUSICA_DESDE - 2 };
const MUSICA_PUNTOS: [number, number][] = [
  [0, BAJO_DB], [v4DeV3(443), BAJO_DB], [v4DeV3(458), PRESENTE_DB], [v4DeV3(486), PRESENTE_DB], [v4DeV3(500), BAJO_DB],
  [RESPIRO_ESPANA.sube, BAJO_DB], [RESPIRO_ESPANA.sube + 10, PRESENTE_DB], [RESPIRO_ESPANA.baja, PRESENTE_DB], [RESPIRO_ESPANA.baja + 12, BAJO_DB],
];
/** potencia constante: la que sale lleva cos, la que entra sen (la suma de potencias queda en 1) */
const cruce = (f: number, desde: number, hasta: number): number => Math.sin((Math.PI / 2) * interpolate(f, [desde, hasta], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
const nivelMusica = (f: number): number => {
  const db = interpolate(f, MUSICA_PUNTOS.map((p) => p[0]), MUSICA_PUNTOS.map((p) => p[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (f >= RELEVO.hasta) return 0;
  // la pista empieza a sonar en el cuadro 0: 3 cuadros de entrada para que el primer cuadro no arranque en seco
  const entrada = interpolate(f, [0, 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return entrada * Math.pow(10, db / 20) * Math.cos((Math.PI / 2) * interpolate(f, [RELEVO.desde, RELEVO.hasta], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
};

/**
 * EL HUECO DE MÚSICA · pista TEMPORAL hasta que llegue la de Suno que Karma va a encargar (auditoría de sonido V4, 2026-12-12).
 * Es `ep1-cierre_v1` (Suno de Gerson, «chacona cansada», do mayor, ≈ 58 BPM), leída del montaje ya hecho del Ep. 1
 * (`005…/musica/s10-m3a.mp3`, 128 kb/s, ya en git: no se agrega ningún MP3). En ese montaje la chacona sola va de 8,24 s a 104 s
 * (segundo de la pista original = segundo del montaje + 22,31, `005…/musica_v3.json`); se usa de 11,36 a ≈ 75 s, lejos del
 * cruce con aprender-a-medir (2,7–8,2 s) y de mascotas (114,9 s). Se eligió por familia: cierre ↔ aprender-a-medir 0,97 de croma
 * (BIBLIOTECA, «familia plana-sol/do», la misma de la cama s06-puente y del tema); `ep1-recorrido_v1` es de la familia de mi menor
 * y cruzaba dos veces de familia. El montaje ya trae el ducking del Ep. 1 (−36,8 LUFS en el tramo, medido): va a −2 dB → ≈ −38,8 LUFS,
 * como la temporal (−36,7) y la cama (−37,8); a −0,5 dB quedaba 18,8–19,7 dB bajo la voz en 80–100 s y 120–140 s (medido en el
 * render de audio), por debajo de los 20 dB de §6.
 * - Entra con el relevo (cuadros 2568–2675, potencia constante); el compás de la chacona (pista 37,23 s = montaje 14,92 s) cae en
 *   «Al que» (89,16 s): `trimBefore` = 14,92 s − 107 cuadros.
 * - EL SILENCIO DELIBERADO (§6): tras «la diferencia se la quedaba el corregidor» (el dato más fuerte, el único rojo) la voz para
 *   1,76 s (V3 3895–3948 → 128,29–130,05 s) con la imagen terminada y quieta. La música se RETIRA ahí (8 cuadros de salida que acaban con
 *   «corregidor») y vuelve con «La venta de cargos» (18 cuadros). Es el único tramo sin música del short.
 * - Sale cruzándose con la cama del cierre, que entra en V3 4500 (→ 4445, 148,15 s) con 18 cuadros: la chacona baja en 36 cuadros.
 */
/**
 * Virrey V4e (2026-12-13, arreglo mínimo; la música la monta otro paso): con el párrafo nuevo «Al que» cae 15,4 s más tarde y el
 * compás de V4c (montaje 14,92 s) pedía un `trimBefore` negativo (−4 s: Remotion no lo admite). La chacona entra igual con el relevo
 * (87,71 s) y su compás sigue cayendo en «Al que»: el de 24 pulsos después (pista 61,881 s = montaje 39,571 s; 24 es múltiplo de 3 y
 * de 4, sirve para el compás que sea), así la pista arranca en el montaje 20,6 s, dentro de la chacona sola (8,24–104 s) y lejos del
 * cruce con aprender-a-medir. Pulsos: `musica/rejillas.json` · `ep1-cierre_v1`. No se escuchó.
 */
/**
 * V4e (Karma 2026-12-13, «el audio está aprobado… con las nuevas canciones»): el hueco ya no lleva la temporal. Dos pistas de Suno
 * encargadas para este tramo (`videos/shorts/ep1/sh03/v4/musica_suno.md`, bajadas de Drive; BIBLIOTECA.md):
 * - `sh03-dos-cuentas_v1` desde el relevo (87,71 s) hasta que acaba «corregidor» (145,80 s): la fuerza, la revisita, las dos cuentas.
 *   La pista no adelgaza sola: el tramo MP3 (pista 0–58,3 s) ya trae el adelgazamiento hecho con ffmpeg: de 51,5 a 54,5 s pasa a la
 *   misma pista con paso bajo a 320 Hz (queda una nota grave) y de 56,4 a 58,3 s se apaga. Aquí encima, la salida de 8 cuadros.
 * - EL SILENCIO DELIBERADO (§6) sigue igual: 145,80–147,57 s sin música.
 * - `sh03-sillon-vacio_v1` desde «La venta de cargos» (147,57 s, 18 cuadros de entrada; pista desde 0,8 s, donde ya suena) hasta que
 *   se cruza con la cama del cierre (165,67 s, 36 cuadros).
 * Las dos a −22 dB sobre sus −16,1 LUFS ≈ −38 LUFS, como la temporal del comienzo (−38): 22 dB bajo la voz (§6: 20–24).
 */
const SILENCIO = { sale: v4DeV3(3895) - 8, calla: v4DeV3(3895), vuelve: v4DeV3(3948), llena: v4DeV3(3948) + 18 };
const SUNO_DB = -22;
export const HUECO = {
  desde: RELEVO.desde,
  hasta: v4DeV3(4500) + 36,
  dosCuentas: 'shorts/ep1/sh03/animatic_v4/sh03-dos-cuentas_v1_tramo.mp3',
  sillonVacio: 'shorts/ep1/sh03/animatic_v4/sh03-sillon-vacio_v1_tramo.mp3',
  db: SUNO_DB,
};
const rampa = (f: number, a: number, b: number): number => interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
const MusicaHueco: React.FC = () => {
  const cama = v4DeV3(4500);
  const g = Math.pow(10, HUECO.db / 20);
  return (
    <>
      <Sequence from={HUECO.desde} durationInFrames={SILENCIO.calla - HUECO.desde} layout="none" name="música · sh03-dos-cuentas_v1 (Suno)">
        <Audio src={staticFile(HUECO.dosCuentas)}
          volume={(fl) => {
            const f = fl + HUECO.desde;
            return g * cruce(f, RELEVO.desde, RELEVO.hasta) * (1 - rampa(f, SILENCIO.sale, SILENCIO.calla));
          }} />
      </Sequence>
      <Sequence from={SILENCIO.vuelve} durationInFrames={HUECO.hasta - SILENCIO.vuelve} layout="none" name="música · sh03-sillon-vacio_v1 (Suno)">
        <Audio src={staticFile(HUECO.sillonVacio)}
          volume={(fl) => {
            const f = fl + SILENCIO.vuelve;
            return g * rampa(f, SILENCIO.vuelve, SILENCIO.llena) * Math.cos((Math.PI / 2) * rampa(f, cama, HUECO.hasta));
          }} />
      </Sequence>
    </>
  );
};

/**
 * Lo visual de sh03 en un cuadro de la voz V4e (`f4`, puede ser fraccionario). Partido en dos (2026-12-16): las partes
 * (`partido/ParteSh03.tsx`) dibujan esto con su propio mapa de tiempos; `ArbolSh03` lo dibuja en el cuadro de la composición.
 */
export const ImagenSh03: React.FC<{ f4: number }> = ({ f4 }) => {
  // V4: TODO lo visual se dibuja en el cuadro V3 que corresponde a este cuadro de la voz V4 (retiempo.ts)
  const frame = v3DeV4(f4);
  // V4e: de «Así» a «Y el cargo» el texto no tiene cuadros V3; se dibujan los planos del virrey en segundos de la voz V4
  const virrey = enVirrey(f4);
  const { width, height } = useVideoConfig();
  const cam = camaraEn(frame, ENCUADRES, MOVIMIENTOS, 'E1');
  const iris = irisEn(frame);
  const mapaOp = 1 - tramo(frame, B.mapaSale, B.mapaSaleDura, 'natural');
  const conMapa = mapaOp > 0.002;
  const enB7B8 = frame >= B7B8[0] && frame < B7B8[1]; // B7B8: 90–120 s es montaje de planos; el mundo viejo se oculta
  const conMundo = frame >= B.iris && !enB7B8; // B7B8
  const enIris = conMundo && frame < B.iris2 + B.iris2Dura;
  const anilloOp = 1 - tramo(frame, B.mapaSale, B.mapaSaleDura, 'natural');
  const capas = capasFondo(frame, cam);
  const enB9B10 = frame >= INICIO_B9B10 && frame < FIN_B9B10; // B9B10
  const kCamino = tramo(frame, B.camino, B.caminoDura, 'natural');
  // cada pueblo entra cuando su ramal llega (el ramal empieza al 30 % del camino y llega al 100 %)
  const pueblos = RAMALES.map((_, i) => tramo(frame, B.camino + B.caminoDura * 0.85 + [0, 2, 3][i], 8, 'natural'));
  const transformMundo = `translate(${CENTRO_SH.x} ${CENTRO_SH.y}) scale(${cam.s.toFixed(5)}) translate(${(-cam.cx).toFixed(3)} ${(-cam.cy).toFixed(3)})`;
  const mundo = (
    <g>
      <g transform={transformMundo}>
        <Lima s={cam.s} />
        <LimaFrente s={cam.s} camino={kCamino} pueblos={pueblos} />
      </g>
      {capas.precio > 0.002 ? <rect x={0} y={0} width={W} height={H} fill={TINTA.luz} opacity={capas.precio} /> : null}
      {capas.viaje > 0.002 ? <rect x={0} y={0} width={W} height={H} fill={FONDO3.ocre} opacity={capas.viaje} /> : null}
      {capas.vineta > 0.002 ? <rect x={0} y={1080} width={W} height={840} fill="url(#sh3v3-vineta)" opacity={capas.vineta} /> : null}
      <g transform={transformMundo}>
        <Mundo f={frame} cam={cam} />
      </g>
      <Etiqueta f={frame} cam={cam} />
      <Fichas f={frame} cam={cam} />
      <Rotulos f={frame} cam={cam} />
    </g>
  );
  return (
    <>
      {/* el papel y su grano, fijos en pantalla: la cámara no los mueve */}
      <Img src={textura.papel} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.16, mixBlendMode: 'multiply' }} />
      <svg width={width} height={height} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <clipPath id="sh3v3-sobre-muro" clipPathUnits="userSpaceOnUse">
            <path d={SOBRE_MURO} />
          </clipPath>
          <linearGradient id="sh3v3-vineta" x1={0} y1={0} x2={0} y2={1}>
            <stop offset={0} stopColor={FONDO3.ocre} stopOpacity={0} />
            <stop offset={0.45} stopColor={FONDO3.ocre} stopOpacity={0.92} />
            <stop offset={1} stopColor={FONDO3.ocre} stopOpacity={1} />
          </linearGradient>
          {enIris ? (
            <clipPath id="sh3v3-iris">
              <circle cx={iris.x} cy={iris.y} r={iris.r} />
            </clipPath>
          ) : null}
        </defs>
        {/* v3e: 0–1799 es el montaje de planos (planos/PlanosB1B2.tsx hasta 906 y planos/PlanosB3B4.tsx de 907 a 1799, planos/PlanosB5B6.tsx de
            1800 a 2699); desde 2700, el mundo de la v3d sin cambios */}
        {frame < FIN_B2 ? <PlanosB1B2 f={frame} /> : null}
        {frame >= FIN_B2 && frame < FIN_B4 && !virrey ? <PlanosB3B4 f={frame} /> : null}
        {virrey ? <PlanosVirreyV4e f={f4} /> : null}
        {frame >= FIN_B4 && frame < FIN_PLANOS ? <PlanosB5B6 f={frame} /> : null}
        {enB7B8 ? <PlanosB7B8 f={frame} /> : null /* B7B8 */}
        {/* B11B12: desde 4500 no se dibujan el mapa ni el mundo viejo (lo reemplazan los planos del cierre) */}
        {frame >= FIN_PLANOS && frame < INICIO_B11B12 && conMapa && !enB9B10 && !enB7B8 ? <MapaVirreinato f={frame} opacidad={mapaOp} /> : null}
        {frame >= FIN_PLANOS && frame < INICIO_B11B12 && conMundo && !enB9B10 && !enB7B8 ? (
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
        {/* B9B10 · 120–150 s: montaje de planos (planos/PlanosB9B10.tsx) */}
        {enB9B10 ? <PlanosB9B10 f={frame} /> : null}
        {frame >= INICIO_B11B12 ? <PlanosB11B12 f={frame} /> : null}{/* B11B12 */}
      </svg>
      {/* el grano, encima de todo y fijo */}
      <Img src={textura.grano(0)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.05, mixBlendMode: 'multiply', pointerEvents: 'none' }} />
    </>
  );
};

/** Los efectos de sh03 (sin voz ni música), en segundos V4e: `SfxV4` los lleva a la salida de cada parte si hay un `MapaSonidoSh03`. */
export const EfectosSh03: React.FC = () => (
  <>
    {/* A3 · tic del disco · A7 · bolsa sorda en «pesos» · B4–B5 · una chinche por ficha */}
    <Sfx nombre="tic" en={B.disco / FPS} fps={FPS} volumen={0.11} />
    {/* v3e · 0–30 s: golpe del precio, bolsa solo cuando se mueve llena, monedas, chinches (planos/PlanosB1B2.tsx) */}
    <SonidoB1B2 />
    {/* v3e · 30–60 s: sello, monedas en la mano, pluma (planos/PlanosB3B4.tsx) */}
    <SonidoB3B4 />
    {/* V4e · 55,7–75,4 s V4: monedas en «cajas», saco, hoja del cargo, fardos, hoja de la cédula (planos/PlanosVirreyV4e.tsx) */}
    <SonidoVirreyV4e />
    {/* B7B8 · 90–120 s: tic de la regla, hojas del padrón, pluma, tapa del libro (planos/PlanosB7B8.tsx) */}
    <SonidoB7B8 />
    {/* B9B10 · 120–150 s: pluma, sello, roce del rojo, tic, bolsa, chinche (planos/PlanosB9B10.tsx) */}
    <SonidoB9B10 />
    {/* v3e · 60–90 s: la etiqueta en la vara, la bolsa que se vacía, monedas en las pausas (planos/PlanosB5B6.tsx) */}
    <SonidoB5B6 />
    <EfectosB11B12 />
  </>
);

export const ArbolSh03: React.FC = () => {
  const f4 = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: TINTA.papel }}>
      <ImagenSh03 f4={f4} />
      {/* +0,5 dB: la copia a 80 kb/s mide −16,5 LUFS (la segunda codificación baja 0,5 dB; medido con ebur128): vuelve a −16 */}
      <Audio src={staticFile(VOZ)} volume={VOZ_GANANCIA} />
      <Audio src={staticFile(MUSICA)} trimBefore={MUSICA_DESDE} volume={nivelMusica} />
      <MusicaHueco />
      {/* B11B12 · 150–179,3 s: cama y tema del canal propios, el papel del título (planos/PlanosB11B12.tsx) */}
      <SonidoB11B12 />
      <EfectosSh03 />
    </AbsoluteFill>
  );
};
